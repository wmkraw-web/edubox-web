'use strict';
const assert = require('assert');
const { sekret, unsubToken, tokenOk, tekstNaHtml, sprawdzTresc, zbudujMail } = require('./newsletterMail');
const { docId } = require('./newsletter');

const s = sekret(JSON.stringify({ private_key: 'x'.repeat(100) }));
const id = docId('ala@example.com');
const t = unsubToken(id, s);
assert.ok(tokenOk(id, t, s));
assert.ok(!tokenOk(id, t.replace(/.$/, t.endsWith('0') ? '1' : '0'), s));
assert.ok(!tokenOk(docId('ola@example.com'), t, s));
assert.ok(!tokenOk('../x', t, s));
assert.ok(!tokenOk(id, t, sekret(JSON.stringify({ private_key: 'y'.repeat(100) }))));
assert.throws(() => sekret(''));

const html = tekstNaHtml('Cześć <b>!\n\nZobacz https://eduboxpro.pl/materialy.html.');
assert.ok(html.includes('&lt;b&gt;'));
assert.ok(html.includes('href="https://eduboxpro.pl/materialy.html"'));
assert.strictEqual((html.match(/<p /g) || []).length, 2);

assert.ok(sprawdzTresc('Hej', 'x'.repeat(100)));
assert.strictEqual(sprawdzTresc('Nowości w EduBox', 'x'.repeat(100)), null);

const m = zbudujMail({ temat: ' Nowości ', tekst: 'Treść maila dla nauczycieli, wystarczająco długa.', docId: id, secret: s });
assert.strictEqual(m.subject, 'Nowości');
assert.ok(m.text.includes(`wypisz=${id}&t=${t}`));
assert.ok(m.html.includes('Wypisz mnie'));
assert.ok(m.headers['List-Unsubscribe'].includes(id));
assert.ok(!m.text.includes('ala@example.com') && !m.html.includes('ala@example.com'));
console.log('newsletterMail.test.js: OK');
