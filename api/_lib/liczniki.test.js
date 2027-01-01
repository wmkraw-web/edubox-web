'use strict';
const assert = require('assert');
const { KLUCZE, dzienPL, poprawnyKlucz, commitBody, zDokumentu } = require('./liczniki');

// strefa: 23:30 UTC 17.12 to już 18.12 w Polsce
assert.strictEqual(dzienPL(new Date('2026-12-17T23:30:00Z')), '20261218');
assert.strictEqual(dzienPL(new Date('2026-07-01T21:59:00Z')), '20260701');

assert.strictEqual(poprawnyKlucz('kartki-wejscie'), 'kartki-wejscie');
assert.strictEqual(poprawnyKlucz(' kartki-pobranie-klasy '), 'kartki-pobranie-klasy');
assert.strictEqual(poprawnyKlucz('../newsletter_signups/x'), null);
assert.strictEqual(poprawnyKlucz('constructor'), null);
assert.strictEqual(poprawnyKlucz(undefined), null);

const b = commitBody('projects/p/databases/(default)/documents', 'kartki-wejscie', new Date('2026-12-18T10:00:00Z'));
assert.strictEqual(b.writes[0].transform.document, 'projects/p/databases/(default)/documents/liczniki/kartki-wejscie');
assert.deepStrictEqual(b.writes[0].transform.fieldTransforms.map((t) => t.fieldPath), ['razem', 'd20261218']);
assert.strictEqual(JSON.stringify(b).includes('ip'), false);

const d = zDokumentu({ name: 'x/liczniki/kartki-wejscie', fields: { razem: { integerValue: '5' }, d20261217: { integerValue: '2' }, d20261218: { integerValue: '3' } } });
assert.strictEqual(d.razem, 5);
assert.strictEqual(d.opis, KLUCZE['kartki-wejscie']);
assert.deepStrictEqual(d.dni, [{ dzien: '2026-12-18', ile: 3 }, { dzien: '2026-12-17', ile: 2 }]);

// strony i narzędzia: tylko publiczne strony z seo.config.js (lista generowana: npm run liczniki:strony)
const { STRONY } = require('./liczniki');
const zConfigu = require('../../seo.config.js').publicPages.map((p) => p.path.replace(/\.html$/, '')).sort();
assert.deepStrictEqual(STRONY, zConfigu, 'Lista stron nieaktualna – uruchom: npm run liczniki:strony');
assert.strictEqual(poprawnyKlucz('s-eduocena'), 's-eduocena');
assert.strictEqual(poprawnyKlucz('ai-eduocena'), 'ai-eduocena');
assert.strictEqual(poprawnyKlucz('s-podopieczni'), null);
assert.strictEqual(poprawnyKlucz('s-zdrowie'), null);
assert.strictEqual(poprawnyKlucz('s-../x'), null);
assert.strictEqual(poprawnyKlucz('s-gry/nie-ma-takiej'), null);
assert.strictEqual(poprawnyKlucz('s-gry/a/b'), null);
// Każda strona z listy musi dać się policzyć, a klucz nie może mieć ukośnika (nazwa dokumentu).
for (const s of STRONY) assert.strictEqual(poprawnyKlucz('s-' + s), 's-' + s.replace('/', '-'), s);
assert.strictEqual(new Set(STRONY.map((s) => poprawnyKlucz('s-' + s))).size, STRONY.length);
assert.strictEqual(zDokumentu({ name: 'x/ai-eduocena', fields: {} }).opis, 'eduocena – generowania AI');

console.log('liczniki.test.js: OK');
