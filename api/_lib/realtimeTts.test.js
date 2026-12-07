// Głos NOVY przez Realtime API – test na lokalnym serwerze WebSocket udającym OpenAI (bez sieci).
// Uruchom: node api/_lib/realtimeTts.test.js
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { WebSocketServer } = require('ws');
const t = require('./realtimeTts');

function tone(seconds) {
  const s = new Int16Array(t.SAMPLE_RATE * seconds);
  for (let i = 0; i < s.length; i++) s[i] = Math.round(Math.sin(i / 8) * 6000);
  return Buffer.from(s.buffer);
}

// Serwer zachowuje się jak Realtime: session.update → session.updated, response.create → delty audio + response.done.
function fakeOpenAI(behaviour) {
  return new Promise(resolve => {
    const wss = new WebSocketServer({ port: 0 }, () => resolve(wss));
    wss.seen = [];
    wss.on('connection', (ws, req) => {
      wss.auth = req.headers.authorization;
      ws.on('message', raw => {
        const ev = JSON.parse(raw.toString());
        wss.seen.push(ev);
        behaviour(ws, ev);
      });
    });
  });
}

const send = (ws, ev) => ws.send(JSON.stringify(ev));

function speakOk(pcm) {
  return (ws, ev) => {
    if (ev.type === 'session.update') send(ws, { type: 'session.updated', session: ev.session });
    if (ev.type === 'response.create') {
      for (let i = 0; i < pcm.length; i += 9600) {
        send(ws, { type: 'response.output_audio.delta', delta: pcm.subarray(i, i + 9600).toString('base64') });
      }
      send(ws, { type: 'response.done', response: { status: 'completed' } });
    }
  };
}

(async () => {
  // Kształt zdarzeń
  const su = t.buildSessionUpdate();
  assert.strictEqual(su.session.type, 'realtime');
  assert.strictEqual(su.session.model, 'gpt-realtime-2.1-mini');
  assert.deepStrictEqual(su.session.output_modalities, ['audio']);
  assert.strictEqual(su.session.audio.output.voice, 'marin', 'ten sam głos co dotąd');
  assert.deepStrictEqual(su.session.audio.output.format, { type: 'audio/pcm', rate: 24000 });
  assert.match(su.session.instructions, /słowo w słowo/);
  const rc = t.buildResponseCreate('Cześć, tu NOVA.');
  assert.strictEqual(rc.response.conversation, 'none', 'tekst poza rozmową – każda prośba osobno');
  assert.match(rc.response.input[0].content[0].text, /Cześć, tu NOVA\./);

  // MP3 mieści się z zapasem w limicie odpowiedzi Vercel (~4,5 MB): 2 minuty mowy
  const mp3Long = await t.pcmToMp3(tone(120));
  assert.ok(mp3Long.length < 1.5 * 1024 * 1024, `2 min MP3 = ${mp3Long.length} B`);
  assert.ok(mp3Long[0] === 0xff && (mp3Long[1] & 0xe0) === 0xe0, 'nagłówek ramki MP3');

  // Pełny przebieg
  const pcm = tone(2);
  let wss = await fakeOpenAI(speakOk(pcm));
  const url = `ws://127.0.0.1:${wss.address().port}`;
  const mp3 = await t.synthesizeMp3('Dzień dobry!', { apiKey: 'sk-test', url, timeoutMs: 5000 });
  assert.strictEqual(wss.auth, 'Bearer sk-test', 'klucz tylko w nagłówku po stronie serwera');
  assert.deepStrictEqual(wss.seen.map(e => e.type), ['session.update', 'response.create'], 'response.create dopiero po session.updated');
  assert.ok(mp3.length > 1000 && mp3[0] === 0xff, 'zwraca MP3');
  wss.close();

  // Błąd od OpenAI
  wss = await fakeOpenAI((ws, ev) => {
    if (ev.type === 'session.update') send(ws, { type: 'error', error: { code: 'invalid_api_key', message: 'zły klucz' } });
  });
  await assert.rejects(t.synthesizeMp3('x', { apiKey: 'k', url: `ws://127.0.0.1:${wss.address().port}`, timeoutMs: 5000 }), e => e.code === 'openai' && /invalid_api_key/.test(e.message));
  wss.close();

  // Odpowiedź przerwana (np. limit tokenów) nie udaje sukcesu
  wss = await fakeOpenAI((ws, ev) => {
    if (ev.type === 'session.update') send(ws, { type: 'session.updated' });
    if (ev.type === 'response.create') {
      send(ws, { type: 'response.output_audio.delta', delta: tone(1).toString('base64') });
      send(ws, { type: 'response.done', response: { status: 'incomplete', status_details: { reason: 'max_output_tokens' } } });
    }
  });
  await assert.rejects(t.synthesizeMp3('x', { apiKey: 'k', url: `ws://127.0.0.1:${wss.address().port}`, timeoutMs: 5000 }), e => e.code === 'openai' && /incomplete/.test(e.message));
  wss.close();

  // Serwer milczy → timeout
  wss = await fakeOpenAI(() => {});
  await assert.rejects(t.synthesizeMp3('x', { apiKey: 'k', url: `ws://127.0.0.1:${wss.address().port}`, timeoutMs: 300 }), e => e.code === 'timeout');
  wss.close();

  // Połączenie zerwane w połowie
  wss = await fakeOpenAI((ws, ev) => { if (ev.type === 'session.update') ws.close(); });
  await assert.rejects(t.synthesizeMp3('x', { apiKey: 'k', url: `ws://127.0.0.1:${wss.address().port}`, timeoutMs: 5000 }), e => e.code === 'closed');
  wss.close();

  // chat.js nie woła już wyłączanego /v1/audio/speech ani gpt-4o-mini-tts
  const chat = fs.readFileSync(path.join(__dirname, '..', 'chat.js'), 'utf8');
  assert.ok(!/audio\/speech|gpt-4o-mini-tts/.test(chat.replace(/\/\/.*$/gm, '')), 'TTS przez Realtime API');
  assert.match(chat, /synthesizeMp3\(/);

  console.log('[realtimeTts] OK – sesja, kolejność zdarzeń, MP3, błędy, timeout.');
})().catch(err => { console.error(err); process.exit(1); });
