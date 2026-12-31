// Warsztat Nauczyciela: wiedza NOVY zgodna z katalogiem, czytanie odpowiedzi, wycena, prywatność.
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const R = path.join(__dirname, '..'), czytaj = (f) => fs.readFileSync(path.join(R, f), 'utf8');
const g = { console, TextEncoder, btoa, atob, escape, unescape, encodeURIComponent, decodeURIComponent, fetch: () => { throw new Error('bez sieci'); }, TextDecoder }; g.window = g; vm.createContext(g);
for (const f of ['apps.js', 'kalendarz-dane.js', 'asystent-dokumenty.js', 'warsztat.js', 'warsztat-gra.js', 'warsztat-robota.js']) vm.runInContext(czytaj(f), g);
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
// 7. Robota na miejscu: każdy dokument, tekst i plansza ma wykonawcę; narzędzia na żywo i płatne zostają linkiem
const Rb = g.EduWarsztatRobota, z = (id) => B.find((b) => b.id === id), jak = (id) => { assert(z(id), 'nie ma ' + id); return Rb.sposob(z(id)); };
for (const b of B.filter((x) => /asystent-pedagoga\.html\?doc=/.test(x.id))) assert.strictEqual(Rb.sposob(b), 'dokument', b.id);
assert.deepStrictEqual(['r:tekst', 'n:eduscenariusz.html', 'n:eduocena.html?okres=srodroczna', 'n:edutik.html'].map(jak), Array(4).fill('tekst'));
assert.deepStrictEqual(['r:obraz', 'n:edugazetka.html', 'n:edugenerator.html', 'n:magiccolor.html'].map(jak), Array(4).fill('plansze'));
assert.strictEqual(jak('n:eduwizualizator.html?mode=steps'), 'plansze'); assert.strictEqual(jak('n:eduwizualizator.html?mode=tokens'), null);
{ const k = Rb.projekt(JSON.stringify({ plansze: [...Array(8)].map((_, i) => ({ uklad: 'karta', tytul: `${i + 1}. Krok`, rysunek: 'x' })) })); assert.strictEqual(Rb.planszeHtml(k).split('page-break').length, 2); assert(/<div><b>D<\/b><b>Z<\/b><b>I<\/b><b>E<\/b><b>Ń<\/b><\/div>/.test(Rb.planszaHtml({ uklad: 'litery', tytul: 'Dzień Babci' }, k.kolory))); }
assert.deepStrictEqual(['n:edustoper.html', 'n:edupdf.html', 'n:eduprawo.html', 'p:babcia', 'f:mp3', 'k:abc'].map(jak), Array(6).fill(null));
for (const b of B) if (!Rb.sposob(b)) assert(b.url, 'rzecz bez wykonawcy i bez adresu: ' + b.id);
assert(/n:.*\n|r:tekst \| Dowolny tekst/.test(I) && I.includes('r:obraz'));
// Dokument o dziecku korzysta z instrukcji z przepisami, a odpowiedzi nauczyciela trafiają do danych
const zl = { opis: 'IPET dla ucznia klasy 2', odpowiedzi: [{ pytanie: 'Z czym ma trudność?', odpowiedz: 'hałas na przerwach' }], fakty: { wiek: 'klasa 2' }, klasa: 'etap=sp1&klasa=2&' };
g.URLSearchParams = URLSearchParams;
assert(/PEŁNE treści/.test(Rb.zapytanieTekst({ co: 'Scenariusz', zrodlo: z('n:edukalendarz.html') }, zl).system));
const di = Rb.zapytanieDokument({ co: 'IPET', wpisz: '', zrodlo: z('n:asystent-pedagoga.html?doc=ipet') }, zl);
assert(/§ 6 ust\. 1/.test(di.system) && /hałas na przerwach/.test(di.prompt) && /klasy I–III/.test(di.prompt) && di.model === 'strong');
const dw = Rb.zapytanieDokument({ co: 'IPWW', wpisz: '', zrodlo: z('n:asystent-pedagoga.html?doc=ipww') }, { opis: 'x', fakty: { wiek: '4 lata' } });
assert(/INDYWIDUALNY PROGRAM WCZESNEGO/.test(dw.system));
assert(/wymagań podstawy programowej/.test(Rb.zapytanieTekst({ co: 'Ocena', zrodlo: z('n:eduocena.html?okres=roczna') }, zl).system));
for (const q of [Rb.zapytanieTekst({ co: 'Opis', zrodlo: z('r:tekst') }, zl), Rb.zapytaniePlansze({ co: 'Plakat', zrodlo: z('r:obraz') }, zl)]) assert(/Nie kopiuj układu/.test(q.system) && !/undefined/.test(q.system + q.prompt));
// Projekt plansz: złe kolory i układy są zastępowane, tekst nie wstrzyknie znaczników, obrazek tylko z https
const pr = Rb.projekt('{"opis_stylu":"snowy","kolory":["red","#112233"],"plansze":[{"uklad":"inny","tytul":"Miś <img onerror=x>","tekst":"a","rysunek":"bear"}]}');
assert.strictEqual(pr.plansze[0].uklad, 'plakat'); assert.strictEqual(pr.kolory[1], '#112233'); assert(/^#/.test(pr.kolory[0]));
pr.plansze[0].url = 'javascript:alert(1)'; const ph = Rb.planszeHtml(pr); assert(!/<img/.test(ph) && !/javascript/.test(ph)); assert.throws(() => Rb.projekt('nic'));
// Pytania: otwarte (bez gotowych odpowiedzi) przechodzą, najwyżej cztery
const py = W.plan(['{"t":"start","odpowiedz":"x","tytul":"y"}', ...Array(6).fill(0).map((_, i) => `{"t":"pytanie","pytanie":"P${i}?","odpowiedzi":[]}`)].join('\n'), B); assert.strictEqual(py.pytania.length, 4);
// Zlecenie nigdy nie utyka: samo pytanie jest pokazywane, a bez wyniku zostaje pole na e-mail
assert(/function nieMa\(/.test(S) && /d\.open = pusto/.test(S) && /samo pytanie bez rzeczy/.test(S)); assert(czytaj('warsztat.html').includes('id="nieMa"')); assert(/od razu zwróć linię „brak”/.test(I));
// Gra na tablicę: ma wykonawcę, nie wchodzi do płatnych zestawów, a złe dane nie psują rozgrywki
{ const Gr = g.EduWarsztatGra, z0 = (o, t) => ({ o, t }), js = (x) => JSON.parse(JSON.stringify(x)); assert.strictEqual(jak('r:gra'), 'gra'); assert(!W.zaCiebie({ zrodlo: z('r:gra') })); assert(I.includes('r:gra') && !/internetowa, gra na tablicę/.test(I));
  const q = Gr.czytaj('x {"typ":"quiz","tytul":"Miś <b>","pytania":[' + [0, 1, 2].map((i) => `{"o":"🐻","t":"P${i}?","odp":[{"t":"a"},{"t":"b"},{"t":"b"}],"dobra":1}`).join(',') + ',{"t":"zła","odp":[{"t":"a"}],"dobra":4}]} y');
  assert.strictEqual(q.pytania.length, 3); assert.strictEqual(q.pytania[0].odp[q.pytania[0].dobra].t, 'b'); assert.strictEqual(q.pytania[0].odp.length, 2); assert(!/[<>]/.test(q.tytul));
  assert.deepStrictEqual(js(Gr.odkoduj('#' + Gr.koduj(q))), js(q)); assert(!Gr.link(q).split('#')[0].includes('?'));
  const pa = Gr.czytaj({ typ: 'pary', pary: [[z0('🐄', 'krowa'), z0('🥛', 'mleko')], [z0('🐐', 'koza'), z0('🥛', 'mleko')], [z0('🐝', 'pszczoła'), z0('🍯', 'miód')], [z0('javascript:1', 'kura'), z0('🥚', 'jajko')]] }); assert.strictEqual(pa.pary.length, 3); assert.strictEqual(pa.pary[2][0].o, '');
  const so = Gr.czytaj({ typ: 'sortowanie', kosze: [{ t: 'las', rzeczy: [z0('🦊', 'lis')] }, { t: 'dom', rzeczy: [z0('🐱', 'kot'), z0('🦊', 'lis')] }] }); assert.strictEqual(so.kosze[1].rzeczy.length, 1);
  const mn = (t, dobra, zle) => ({ t, dobra: { t: dobra }, zle: zle.map((x) => ({ t: x })) }), li = Gr.czytaj({ typ: 'quiz', pytania: [mn('Ile to 9 × 5?', '40', ['45']), mn('Ile to 6 x 7?', '42', ['36']), mn('2 + 3 × 4 = ?', '14', ['20']), mn('56 : 8', '7', ['8']), mn('20 - 5', '16', ['15']), mn('W którym roku? 1939–1945', '6', ['7']), mn('Ile nóg ma pająk?', '8', ['6'])] });
  assert.deepStrictEqual(js(li.pytania.map((x) => x.odp[x.dobra].t)), ['42', '14', '7', '6', '8'], 'działania z błędnym wynikiem mają wypaść');
  assert.strictEqual(Gr.czytaj({ typ: 'pary', pary: [['7 + 5', '13'], ['7 + 6', '13'], ['4 · 2', '8'], ['9 : 3', '3']] }).pary.length, 3);
  const po = Gr.czytaj({ typ: 'quiz', pytania: [0, 1, 2].map((i) => ({ t: 'Kto ' + i, dobra: z0('🐦', 'bocian'), zle: [z0(i ? '' : '🦊', 'lis')] })) }); assert.deepStrictEqual(js(po.pytania.map((x) => x.odp.map((y) => y.o).join(''))), ['🐦🦊', '', ''], 'obrazek nie może zdradzać odpowiedzi');
  const nc = { typ: 'sortowanie', nieczytaja: true, kosze: [{ t: 'śpi', rzeczy: [z0('🦔', 'jeż'), z0('', 'świstak')] }, { t: 'nie śpi', rzeczy: [z0('🦊', 'lis')] }] }; assert.strictEqual(Gr.czytaj(nc).kosze[0].rzeczy.length, 1, 'dla nieczytających każda karta ma obrazek'); assert.strictEqual(Gr.czytaj({ ...nc, nieczytaja: false }).kosze[0].rzeczy.length, 2);
  for (const zle of ['nic', '{"typ":"inna"}', '{"typ":"pary","pary":[]}']) assert.throws(() => Gr.czytaj(zle));
  const zlosc = Gr.czytaj({ typ: 'pary', tytul: '</script><img src=x>', pary: [['1', 'a'], ['2', 'b'], ['3', 'c']] }), pl = Gr.plik(zlosc, czytaj('warsztat-gra.js')); assert.strictEqual(pl.split('</script>').length, 3); assert(!/<img/.test(pl) && !/<img/.test(Gr.podglad(zlosc)));
  const kod = czytaj('warsztat-gra.js').replace(/\/\/.*/g, ''); assert(!/\?\.[a-z(\[]|\?\?|=>|\`/i.test(kod), 'warsztat-gra.js: składnia za nowa dla starych tablic'); assert(/noindex/.test(czytaj('gra.html')));
  const wer = /warsztat-gra\.js\?v=(\d+)/; assert.strictEqual(wer.exec(czytaj('gra.html'))[1], wer.exec(czytaj('warsztat.html'))[1]); }
// Pismo nauczyciela nie jest zapamiętywane, a skrypty strony są wczytane przed użyciem
assert(/delete w\.zl\.pismo/.test(S)); const H = czytaj('warsztat.html');
for (const [a, b] of [['/asystent-dokumenty.js', '/warsztat-robota.js'], ['/doc-tools.js', '/warsztat-robota.js'], ['/warsztat-robota.js', '/warsztat-strona.js']]) assert(H.includes(a) && H.indexOf(a) < H.indexOf(b), a);
console.log(`[Warsztat] OK – NOVA zna ${APPS.length} narzędzi, instrukcja ${I.length} znaków`);
