// Warsztat Nauczyciela: wiedza NOVY zgodna z katalogiem, czytanie odpowiedzi, wycena, prywatność.
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const R = path.join(__dirname, '..'), czytaj = (f) => fs.readFileSync(path.join(R, f), 'utf8');
const g = { console, fetch: () => { throw new Error('bez sieci'); }, TextDecoder }; g.window = g; vm.createContext(g);
for (const f of ['apps.js', 'kalendarz-dane.js', 'warsztat.js']) vm.runInContext(czytaj(f), g);
const W = g.EduWarsztat, APPS = g.EduBoxData.APPS, now = new Date(2027, 0, 5);
const B = W.wiedza(APPS, [{ id: 'abc', title: 'Dzień Kundelka', opis: 'x', kategoria: 'Przedszkole' }], now);

// 1. NOVA zna każde narzędzie z katalogu, a opisy UMIE i materiały wskazują na istniejące strony
for (const a of APPS) assert(B.some((b) => b.id === 'n:' + a.url), 'NOVA nie zna: ' + a.url);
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
const tekst = ['{"t":"start","odpowiedz":"Jasne.","tytul":"Bal","pilne":false}', '{"t":"rzecz","co":"plakat","po_co":"na drzwi","id":"n:eduplakat.html","wpisz":"Plakat"}', '{"t":"rzecz","co":"gazetka","po_co":"x","id":"edugazetka.html","wpisz":"G"}', 'śmieci', '{"t":"rzecz","co":"robot","po_co":"","id":"n:nieistnieje.html","wpisz":""}', '{"t":"rzecz","co":"IPET","po_co":"","id":"n:asystent-pedagoga.html","wpisz":""}', '{"t":"brak","co":"grafik dyżurów","zamiast":""}', '{"t":"pytanie","pytanie":"Wiek?","odpowiedzi":["3","4"]}'].join('\n');
for (const krok of [1, 7, 5000]) { let zmian = 0; const c = W.czytnik(B, () => zmian++); for (let i = 0; i < tekst.length; i += krok) c.dodaj(tekst.slice(i, i + krok)); const p = c.koniec(); assert.strictEqual(p.pozycje.length, 3); assert.deepStrictEqual(Array.from(p.braki, (b) => b.co), ['Robot', 'Grafik dyżurów']); assert.strictEqual(p.pytania.length, 1); assert(zmian >= 1); }
// 5. Wycena: dokumenty o dzieciach nigdy nie wchodzą do „zrobimy za Ciebie”; ceny stałe
const P = W.plan(tekst, B), w = W.wycena(P.pozycje);
assert.strictEqual(w.zestaw.cena, 19); assert.strictEqual(w.zestaw.sztuk, 2); assert.strictEqual(w.sama, 3);
const n = (u) => ({ zrodlo: B.find((b) => b.id === 'n:' + u) });
assert.strictEqual(W.wycena([n('asystent-pedagoga.html'), n('eduocena.html'), n('edusos.html')]).zestaw, null);
assert.strictEqual(W.wycena(['eduplakat.html', 'edugazetka.html', 'edukalendarz.html', 'edugenerator.html', 'magicletters.html'].map(n)).zestaw.cena, 29);
// 6. Strona: do serwera idzie tylko nazwa braku; nic w localStorage; noindex do startu
const S = czytaj('warsztat-strona.js');
assert(/braki: b\.map\(\(x\) => x\.co\)/.test(S)); assert(!/localStorage/.test(S)); assert(/noindex/.test(czytaj('warsztat.html')));
for (const t of ['112', '116 111', '800 12 12 12']) assert(S.includes(t));
console.log(`[Warsztat] OK – NOVA zna ${APPS.length} narzędzi, instrukcja ${I.length} znaków`);
