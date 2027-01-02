'use strict';
// Pilnuje biblioteki gier: treść przechodzi przez silnik bez strat, strony zgadzają się z danymi, każda jest w seo.config.js.
const assert = require('assert'), fs = require('fs'), path = require('path');
const { GRY, surowa, gra, pliki, TEMATY, GRUPY, ROOT } = require('./generate-gry'), K = require('./generate-karty');
const seo = require('../seo.config.js').publicPages.map((p) => p.path);
const slugi = new Set(), nazwy = new Set();
for (const d of GRY) {
  const s = d.slug, r = surowa(d), g = gra(d), rowne = (a, b, co) => assert.strictEqual(a, b, `${s}: ${co}`);
  assert(/^[a-z0-9-]+$/.test(s) && !slugi.has(s) && !nazwy.has(d.nazwa), `${s}: adres albo nazwa się powtarza`); slugi.add(s); nazwy.add(d.nazwa);
  assert(TEMATY[d.temat] && d.dla.length && d.dla.every((x) => GRUPY[x]), `${s}: temat albo klasa`);
  for (const k of ['nazwa', 'tytul', 'polecenie', 'opis', 'jak', 'potem', 'pytania']) assert(d[k] && d[k].trim() === d[k], `${s}: brak pola ${k}`);
  assert(!/[—]|\*\*/.test(JSON.stringify(d)), `${s}: myślnik „—” albo gwiazdki`);
  const karty = []; // silnik nie może po cichu niczego wyrzucić ani skrócić
  if (r.typ === 'pary') { rowne(g.pary.length, r.pary.length, 'wypadła para'); r.pary.forEach((p, i) => p.forEach((x, j) => { rowne(g.pary[i][j].o + g.pary[i][j].t, x.o + x.t, 'zmieniona karta'); karty.push(x); })); }
  if (r.typ === 'quiz') { rowne(g.pytania.length, r.pytania.length, 'wypadło pytanie'); r.pytania.forEach((p, i) => { const q = g.pytania[i]; rowne(q.t, p.t, 'skrócone pytanie'); rowne(q.brawo, p.brawo, 'skrócone dopowiedzenie'); rowne(q.odp.length, p.zle.length + 1, 'powtórzona odpowiedź'); rowne(q.odp[q.dobra].t, p.dobra.t, 'dobra odpowiedź'); karty.push(p.dobra, ...p.zle); }); rowne(new Set(r.pytania.map((p) => p.t)).size, r.pytania.length, 'pytanie się powtarza'); }
  if (r.typ === 'sortowanie') { rowne(g.kosze.length, r.kosze.length, 'wypadł kosz'); r.kosze.forEach((k, i) => { rowne(g.kosze[i].rzeczy.length, k.rzeczy.length, 'wypadła rzecz'); karty.push(...k.rzeczy); }); const n = r.kosze.map((k) => k.rzeczy.length); assert(Math.max(...n) - Math.min(...n) <= 1, `${s}: kosze nierówne`); }
  // Działania w quizie: żadna zła odpowiedź nie może być prawdziwa.
  if (r.typ === 'quiz') for (const p of r.pytania) { const m = /(\d+) ([·:+-]) (\d+)/.exec(p.t); if (m) { const a = +m[1], b = +m[3], w = { '·': a * b, ':': a / b, '+': a + b, '-': a - b }[m[2]]; rowne(Number(p.dobra.t), w, p.t); assert(p.zle.every((x) => Number(x.t) !== w), `${s}: ${p.t} ma dwie dobre odpowiedzi`); } }
  if (d.nieczytaja) assert(karty.every((x) => x.o), `${s}: karta bez obrazka`);
  for (const x of karty) assert(!/[\u{1f94d}-\u{1f94f}\u{1f96c}-\u{1f97f}\u{1f998}-\u{1f9bf}\u{1f9c1}-\u{1f9cf}\u{1f9e7}-\u{1f9ff}\u{1f6f9}-\u{1f6ff}\u{1fa00}-\u{1faff}]/u.test(x.o), `${s}: za nowy obrazek ${x.o}`);
}
// Każda gra ma kartę pracy, a PDF pochodzi z obecnych danych.
const odc = JSON.parse(fs.readFileSync(K.ODCISKI, 'utf8'));
for (const d of GRY) {
  const f = path.join(K.OUT, `${d.slug}.pdf`), b = fs.existsSync(f) && fs.readFileSync(f);
  assert(b && b.length > 20000 && b.subarray(0, 5).toString() === '%PDF-' && /%%EOF\s*$/.test(b.subarray(-16).toString()), `${d.slug}: brak karty pracy PDF`);
  assert(fs.existsSync(path.join(K.OUT, 'podglad', `${d.slug}.jpg`)), `${d.slug}: brak podglądu karty`);
  assert.strictEqual(odc[d.slug], K.odcisk(d), `${d.slug}: karta nieaktualna, uruchom node scripts/generate-karty.js ${d.slug}`);
}
for (const f of fs.readdirSync(K.OUT)) assert(f === 'podglad' || slugi.has(f.replace(/\.pdf$/, '')), `karty/${f}: karta bez gry`);
const P = pliki();
for (const [f, h] of P) {
  const p = path.join(ROOT, f); assert(fs.existsSync(p) && fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n') === h, `${f} nieaktualny: uruchom node scripts/generate-gry.js`);
  assert(seo.includes(f), `${f}: brak w seo.config.js`);
  for (const m of h.matchAll(/<script>([\s\S]*?)<\/script>/g)) { new Function(m[1]); assert(!/=>|\?\.[a-z]|`/i.test(m[1]), `${f}: składnia za nowa dla starych tablic`); }
}
for (const f of fs.readdirSync(path.join(ROOT, 'gry'))) assert(P.has(`gry/${f}`), `gry/${f}: strona bez danych`);
assert(fs.existsSync(path.join(ROOT, 'gry-og.jpg')), 'brak gry-og.jpg');
console.log(`[Gry] OK – ${GRY.length} gier, ${P.size} stron`);
