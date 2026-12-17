'use strict';
const assert = require('assert');
const h = require('./hymny.js');
assert.strictEqual(h.nazwaGrupy('  kubusie '), 'Kubusie');
assert.strictEqual(h.nazwaGrupy('Leśne Skrzaty'), 'Leśne Skrzaty');
assert.strictEqual(h.nazwaGrupy('a'), null);
assert.strictEqual(h.nazwaGrupy('<script>'), null);
assert.strictEqual(h.nazwaGrupy('Grupa 3'), null);
assert.strictEqual(h.klucz('Grupa Żabki'), 'zabki');
assert.strictEqual(h.emailOk(''), '');
assert.strictEqual(h.emailOk('zly@'), null);
assert.strictEqual(h.emailOk(' Ala@Wp.PL '), 'ala@wp.pl');
assert.ok(h.zgloszenie({ nazwa: '' }).blad);
assert.ok(h.zgloszenie({ nazwa: 'Kubusie', email: 'x' }).blad);
const z = h.zgloszenie({ nazwa: 'kubusie', email: '' }).dane;
assert.strictEqual(z.klucz, 'kubusie');
assert.strictEqual(z.email, '');
const g = h.pogrupuj([{ klucz: 'a', nazwa: 'A', email: 'x@y.pl', createdAt: '1' }, { klucz: 'b', nazwa: 'B', email: '', createdAt: '2' }, { klucz: 'a', nazwa: 'A', email: '', createdAt: '3' }]);
assert.deepStrictEqual(g.map((x) => [x.klucz, x.liczba, x.adresy]), [['a', 2, 1], ['b', 1, 0]]);
const m = h.mailGotowe('Kubusie <b>', 'https://eduboxpro.pl/hymny-grup.html?grupa=kubusie');
assert.ok(m.html.includes('Kubusie &lt;b&gt;'));
assert.ok(m.text.includes('https://eduboxpro.pl/hymny-grup.html?grupa=kubusie'));
// Dane hymnów: unikalne slugi, cztery wersy w każdej części, wyszukiwanie po odmianie
const d = require('../../hymny-dane.js');
const slugi = new Set();
for (const x of d.LISTA) {
  assert.ok(/^[a-z]+$/.test(x.slug), x.slug);
  assert.ok(!slugi.has(x.slug)); slugi.add(x.slug);
  for (const k of ['z1', 'ref', 'z2']) assert.strictEqual(x[k].length, 4, `${x.slug} ${k}`);
  assert.ok(x.ref[0].includes(x.nazwa), `${x.slug}: refren zaczyna się nazwą grupy`);
}
assert.strictEqual(d.znajdz('grupa żaby').slug, 'zabki');
assert.strictEqual(d.znajdz('Kubusie'), null);
console.log('hymny.test.js: OK');
