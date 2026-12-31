const assert = require('assert');
const { nazwaBraku, braki } = require('./warsztat.js');
assert.strictEqual(nazwaBraku('grafik dyżurów nauczycieli'), 'Grafik dyżurów nauczycieli');
for (const zle of ['', 'ab', 'x'.repeat(61), 'jan@poczta.pl', 'IPET dla Jana Kowalskiego', 'Opinia Anna Nowak', 'tel 600700800', '<b>x</b>', 'http://a.pl']) assert.strictEqual(nazwaBraku(zle), null, zle);
const b = braki({ braki: ['Plan ewakuacji', 'plan  ewakuacji', 'Mapa klasy', 5, null] }, new Date(0));
assert.deepStrictEqual(b.map((x) => x.klucz), ['plan ewakuacji', 'mapa klasy']);
assert.deepStrictEqual(braki({}), []);
console.log('warsztat (braki): OK');
