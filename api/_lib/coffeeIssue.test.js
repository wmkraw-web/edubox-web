// Testy wydawania kodu PRO (bez sieci). Uruchom: node api/_lib/coffeeIssue.test.js
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { isValidEmail, normalizeEmail, makeCode, parseSheetDate, recentCodeFor, codeEmail, DUPLICATE_HOURS, firstName, supportersFromRows, supporterEmail } = require('./coffeeIssue');
const { planForAmount } = require('./coffeePlan');

let passed = 0;
let failed = 0;
function test(name, fn) {
    try { fn(); console.log(`✅ ${name}`); passed++; }
    catch (err) { console.log(`❌ ${name}\n   ${err.message}`); failed++; }
}

const H = 60 * 60 * 1000;
const NOW = Date.parse('2026-12-15T14:00:00.000Z');

test('adres e-mail: poprawne i błędne', () => {
    assert.ok(isValidEmail('alicja@wp.pl'));
    assert.ok(isValidEmail('  Ala.Kot+x@Gmail.com '));
    assert.ok(!isValidEmail('alicja@wp'));
    assert.ok(!isValidEmail('ala kot@wp.pl'));
    assert.ok(!isValidEmail('<a@b.pl>'));
    assert.ok(!isValidEmail(''));
    assert.strictEqual(normalizeEmail(' Ala@WP.pl '), 'ala@wp.pl');
});

test('kod ma prefiks planu i 8 znaków jak z automatu (wzorzec ROK sprawdza verify-code)', () => {
    const { YEAR_CODE_PATTERN, BONUS_CODE_PATTERN } = require('./coffeePlan');
    const kawa = makeCode(planForAmount('10'));
    const rok = makeCode(planForAmount('49'));
    assert.ok(/^KAWA-[0-9A-F]{8}$/.test(kawa), kawa);
    assert.ok(BONUS_CODE_PATTERN.test(kawa));
    assert.ok(YEAR_CODE_PATTERN.test(rok), rok);
});

test('daty z arkusza: ISO z automatu i ręczne „YYYY-MM-DD HH:mm”', () => {
    assert.strictEqual(parseSheetDate('2026-12-02T11:20:23.949Z'), Date.parse('2026-12-02T11:20:23.949Z'));
    assert.ok(Number.isFinite(parseSheetDate('2026-11-27 18:50')));
    assert.ok(Number.isNaN(parseSheetDate('')));
    assert.ok(Number.isNaN(parseSheetDate('CreatedAt')));
});

test('bezpiecznik: ten sam e-mail w ostatnich 48 h = kod już wydany', () => {
    const rows = [
        ['Code', 'PayerEmail', 'PayerName', 'Amount', 'Status', 'CreatedAt'],
        ['KAWA-OLD00001', 'alicja@wp.pl', 'Ala', '5', 'used', '2026-11-01T10:00:00.000Z'],
        ['KAWA-9FC54D8F', 'Alicjasewlal@WP.pl', 'Alicja', '', 'unused', '2026-12-15T12:52:00.000Z'],
    ];
    assert.strictEqual(recentCodeFor(rows, 'alicjasewlal@wp.pl', NOW)[0], 'KAWA-9FC54D8F');
    assert.strictEqual(recentCodeFor(rows, 'alicja@wp.pl', NOW), null, 'stary kod nie blokuje nowej wpłaty');
    assert.strictEqual(recentCodeFor(rows, 'ktos@wp.pl', NOW), null);
    assert.strictEqual(recentCodeFor(rows, '', NOW), null);
    const poOknie = NOW + (DUPLICATE_HOURS + 1) * H;
    assert.strictEqual(recentCodeFor(rows, 'alicjasewlal@wp.pl', poOknie), null);
    assert.strictEqual(recentCodeFor(null, 'a@b.pl', NOW), null);
});

test('mail z kodem: 30 dni / 12 miesięcy, wersja z przeprosinami', () => {
    const kawa = codeEmail({ plan: planForAmount('10'), code: 'KAWA-12345678', name: 'alicja Kowalska' });
    assert.ok(kawa.text.includes('KAWA-12345678') && kawa.html.includes('KAWA-12345678'));
    assert.ok(kawa.text.includes('30 dni') && kawa.subject.includes('Alicja'));
    assert.ok(kawa.text.includes('styczniowe-okienka-komplet.pdf') && kawa.html.includes('Przyjaciel EduBoxa'));
    assert.ok(!/przeprasz/i.test(kawa.text));
    const rok = codeEmail({ plan: planForAmount('50'), code: 'ROK-12345678' });
    assert.ok(rok.subject.includes('12 miesięcy'));
    const sorry = codeEmail({ plan: planForAmount('10'), code: 'KAWA-12345678', apology: true });
    assert.ok(/przeprasz/i.test(sorry.subject) && /przeprasz/i.test(sorry.text));
    assert.ok(!/kup teraz/i.test(kawa.text + rok.text + sorry.text));
});

test('automat i ręczne wydanie korzystają z tego samego modułu', () => {
    const root = path.join(__dirname, '..');
    const check = fs.readFileSync(path.join(root, 'coffee-check.js'), 'utf8');
    const verify = fs.readFileSync(path.join(root, 'verify-code.js'), 'utf8');
    assert.ok(check.includes('issueCoffeeCode') && check.includes('recentCodeFor'));
    assert.ok(check.includes("specialUse === '\\\\All'") && check.includes("specialUse === '\\\\Junk'"), 'automat przegląda Wszystkie + Spam');
    assert.ok(/search\(\{[^}]*since/.test(check), 'przeglądanie ograniczone oknem dni');
    assert.ok(verify.includes("'coffee-manual'") && verify.includes('issueCoffeeCode'));
    const fn = verify.slice(verify.indexOf('async function handleCoffeeManual'));
    assert.ok(fn.slice(0, 400).includes('checkAdminBasicAuth(req)'), 'ręczne wydanie tylko po zalogowaniu');
});


test('imię z Buycoffee, lista wspierających i jednorazowa wiadomość', () => {
    assert.strictEqual(firstName('alicja SEWLAL'), 'Alicja');
    assert.strictEqual(firstName('x123'), '');
    assert.strictEqual(firstName(''), '');
    const rows = [['Code', 'PayerEmail', 'PayerName'], ['KAWA-1', 'A@wp.pl', 'Ala Nowak', '10', 'used', '2026-12-01'], ['KAWA-2', 'a@wp.pl', '', '5', 'unused', '2026-12-10'], ['KAWA-3', 'b@o2.pl', 'Basia', '10', 'unused', '2026-11-01']];
    const lista = supportersFromRows(rows);
    assert.deepStrictEqual(lista.map(x => [x.email, x.name, x.wplat]), [['a@wp.pl', 'Ala Nowak', 2], ['b@o2.pl', 'Basia', 1]]);
    const m = supporterEmail({ temat: 'Wesołych Świąt!', tekst: 'Dziękuję za wsparcie w tym roku.\n\nFilm: https://eduboxpro.pl/swieta.html', name: 'Ala Nowak' });
    assert.ok(m.text.startsWith('Dzień dobry, Ala!'));
    assert.ok(m.html.includes('<a href="https://eduboxpro.pl/swieta.html"'));
    assert.throws(() => supporterEmail({ temat: 'x', tekst: 'krótko', name: '' }));
    assert.ok(supporterEmail({ temat: 'Wesołych Świąt!', tekst: 'Dziękuję za wsparcie w tym roku, naprawdę.', name: '' }).text.startsWith('Dzień dobry!'));
});
console.log(`\n${passed} OK, ${failed} błędów`);
if (failed) process.exit(1);
