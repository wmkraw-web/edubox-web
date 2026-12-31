// Warsztat Nauczyciela: wiedza NOVY zgodna z katalogiem, czytanie odpowiedzi, wycena, prywatność.
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const R = path.join(__dirname, '..'), czytaj = (f) => fs.readFileSync(path.join(R, f), 'utf8');
const g = { console, TextEncoder, btoa, fetch: () => { throw new Error('bez sieci'); }, TextDecoder }; g.window = g; vm.createContext(g);
for (const f of ['apps.js', 'kalendarz-dane.js', 'warsztat.js']) vm.runInContext(czytaj(f), g);
const W = g.EduWarsztat, APPS = g.EduBoxData.APPS, now = new Date(2027, 0, 5);
const B = W.wiedza(APPS, [{ id: 'abc', title: 'Dzień Kundelka', opis: 'x', kategoria: 'Przedszkole' }], now);

// 1. NOVA zna każde narzędzie z katalogu, a opisy UMIE i materiały wskazują na istniejące strony
for (const a of APPS) assert(B.some((b) => b.id === 'n:' + a.url || b.id.startsWith('n:' + a.url.split('?')[0] + '?')), 'NOVA nie zna: ' + a.url);
// Wejścia prosto do dokumentu: parametr musi być znany stronie, a przepis – pilnowany przez legal-acts.json
const AKTY = JSON.parse(czytaj('scripts/legal-acts.json')).acts;
for (const x of W.WEJSCIA) { const [plik, par] = x.url.split('?'), wart = par.split('=')[1], zrodlo = czytaj(plik) + (plik === 'asystent-pedagoga.html' ? czytaj('asystent-dokumenty.js') : ''); assert(zrodlo.includes(`'${wart}'`), `${x.url}: strona nie zna tego parametru`); }
for (const [k, p] of Object.entries(W.PRAWO)) { const a = AKTY.find((y) => y.eli === p.eli); assert(a && a.usedIn.includes(p.plik), `PRAWO.${k}: akt ${p.eli} nie jest pilnowany dla ${p.plik}`); }
for (const b of B) if (b.prawo) assert(W.PRAWO[b.prawo], 'nieznany przepis: ' + b.prawo);
assert(/n:asystent-pedagoga\.html\?doc=wopfu \| WOPFU/.test(W.instrukcja(B, now, '')));
for (const u of Object.keys(W.UMIE)) assert(APPS.some((a) => a.url === u), 'UMIE: nie ma w katalogu ' + u);
for (const m of W.MATERIALY) assert(fs.existsSync(path.join(R, m.url)), 'Materiał bez pliku: ' + m.url);
assert.strictEqual(new Set(B.map((b) => b.id)).size, B.length, 'powtórzone id');
assert(/edugazetka\.html \|.*KRÓTKIE POLE/.test(W.instrukcja(B, now, '')));
// 2. Rzeczy sezonowe znikają same
assert(B.some((b) => b.id === 'p:babcia')); assert(!W.wiedza(APPS, [], new Date(2027, 1, 1)).some((b) => b.id === 'p:babcia' || b.id === 'm:okienka'));
// 3. Instrukcja: bez przepisów od AI, bez kopiowania wzorów, zagrożenie, braki
const I = W.instrukcja(B, now, W.swietaBlisko(now));
for (const w of ['Nie podawaj numerów ustaw', 'bez kopiowania układu', 'Nie powtarzaj imion', 'ZAGROŻENIE', '„braki”'.replace(/[„”]/g, '').slice(0, 4)]) assert(I.includes(w), 'instrukcja: ' + w);
assert(/2027-01-05/.test(I) && /Dzień Babci/.test(I)); assert(!/Dz\.U\. ?\d|art\. ?\d/.test(I));
// 4. Czytanie strumienia pociętego w dowolnym miejscu; zmyślone id → brak
const tekst = ['{"t":"start","odpowiedz":"Jasne.","tytul":"Bal","pilne":false}', '{"t":"rzecz","co":"plakat","po_co":"na drzwi","id":"n:eduplakat.html","wpisz":"Plakat"}', '{"t":"rzecz","co":"gazetka","po_co":"x","id":"edugazetka.html","wpisz":"G"}', 'śmieci', '{"t":"rzecz","co":"robot","po_co":"","id":"n:nieistnieje.html","wpisz":""}', '{"t":"rzecz","co":"IPET","po_co":"","id":"n:asystent-pedagoga.html?doc=ipet","wpisz":""}', '{"t":"brak","co":"grafik dyżurów","zamiast":""}', '{"t":"pytanie","pytanie":"Wiek?","odpowiedzi":["3","4"]}'].join('\n');
for (const krok of [1, 7, 5000]) { let zmian = 0; const c = W.czytnik(B, () => zmian++); for (let i = 0; i < tekst.length; i += krok) c.dodaj(tekst.slice(i, i + krok)); const p = c.koniec(); assert.strictEqual(p.pozycje.length, 3); assert.deepStrictEqual(Array.from(p.braki, (b) => b.co), ['Robot', 'Grafik dyżurów']); assert.strictEqual(p.pytania.length, 1); assert(zmian >= 1); }
assert.strictEqual(W.plan('{"t":"start","odpowiedz":"To nier漫owane teksty.","tytul":"X"}', B).odpowiedz, 'To teksty.');
// 5. Wycena: dokumenty o dzieciach nigdy nie wchodzą do „zrobimy za Ciebie”; ceny stałe
const P = W.plan(tekst, B), w = W.wycena(P.pozycje);
assert.strictEqual(w.zestaw.cena, 19); assert.strictEqual(w.zestaw.sztuk, 2); assert.strictEqual(w.sama, 3);
const n = (u) => ({ zrodlo: B.find((b) => b.id === 'n:' + u) });
assert.strictEqual(W.wycena([n('asystent-pedagoga.html?doc=wopfu'), n('eduocena.html?okres=roczna'), n('edusos.html')]).zestaw, null);
assert.strictEqual(W.wycena(['eduplakat.html', 'edugazetka.html', 'edukalendarz.html', 'edugenerator.html', 'magicletters.html'].map(n)).zestaw.cena, 29);
// Skala: jedna grupa ma stałą cenę, cała placówka – wycenę po opisie
for (const s of ['cała placówka', '120 dzieci', '4 grupy', 'kilka grup', 'całe przedszkole']) assert(W.duzaSkala(s), s);
for (const s of ['', '5 dzieci', '20 dzieci z grupy', 'cała grupa', '16–25', 'klasa 2']) assert(!W.duzaSkala(s), s);
assert.strictEqual(W.wycena(P.pozycje, 'cała placówka').zestaw.cena, null);
// Zamówienie: formularz na zyczeniazimieniem.pl dostaje dane tylko za znakiem #
const ad = W.zamowienie('Zestaw do sali, mały (19 zł)', { okazja: 'Dzień Matki', dzieci: '20 dzieci', wiek: '5 lat' }, ['Plakat']);
const od = JSON.parse(Buffer.from(ad.split('#zamow=')[1], 'base64url').toString()); assert.strictEqual(od.dla, '20 dzieci, 5 lat'); assert(!ad.split('#')[0].includes('Matki'));
// 6. Strona: do serwera idzie tylko nazwa braku; nic w localStorage
const S = czytaj('warsztat-strona.js');
assert(/querySelector\('\.wz-akcje a'\)\.onclick/.test(S), 'klik „Zrób teraz” musi trafiać w przycisk, nie w link do przepisów');
assert(/braki: b\.map\(\(x\) => x\.co\)/.test(S)); assert(!/localStorage/.test(S)); assert(!/noindex/.test(czytaj('warsztat.html')));
for (const t of ['112', '116 111', '800 12 12 12']) assert(S.includes(t));
console.log(`[Warsztat] OK – NOVA zna ${APPS.length} narzędzi, instrukcja ${I.length} znaków`);
