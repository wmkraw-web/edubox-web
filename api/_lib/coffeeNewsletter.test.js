const assert = require('assert');
const { isBuycoffeeNewsletter } = require('./coffeeNewsletter');

let passed = 0;
let failed = 0;
function test(name, fn) {
    try { fn(); console.log(`✅ ${name}`); passed++; }
    catch (e) { console.log(`❌ ${name}`); console.log(`   ${e.message}`); failed++; }
}

// Newsletter z 11.12.2026 (skrócony) – linki GetResponse, bez wpłaty.
const newsletterText = 'buycoffee.to [https://app.getresponse.com/email_marketing_click.html?x=a62b] Cześć,. Widzimy, że nie masz ustawionego podziękowania z załącznikiem dla osób, które stawiają Ci wirtualną kawę.';
const newsletterRaw = 'From: Zespół buycoffee.to <newsletter@buycoffee.to>\r\nSubject: Liczby nie kłamią\r\n\r\nPGh0bWw+';

test('newsletter GetResponse (link w treści) = pomijany', () => {
    assert.strictEqual(isBuycoffeeNewsletter(newsletterRaw, newsletterText), true);
});

test('newsletter rozpoznany po nagłówku List-Unsubscribe', () => {
    const raw = 'From: buycoffee.to <info@buycoffee.to>\r\nList-Unsubscribe: <mailto:unsub@example.com>\r\n\r\nTreść';
    assert.strictEqual(isBuycoffeeNewsletter(raw, 'Zmiany w regulaminie serwisu buycoffee.to'), true);
});

test('newsletter rozpoznany po nagłówku X-GetResponse (Buffer)', () => {
    const raw = Buffer.from('From: a@buycoffee.to\r\nX-Mailer: GetResponse 360\r\n\r\nTreść', 'latin1');
    assert.strictEqual(isBuycoffeeNewsletter(raw, 'Nowości w panelu'), true);
});

test('zwykłe powiadomienie o wpłacie (bez GetResponse) = NIE pomijane', () => {
    const raw = 'From: buycoffee.to <noreply@buycoffee.to>\r\nSubject: Nowa kawa\r\n\r\n...';
    const text = 'Wspierający Jan Testowy (jan@example.com) właśnie przekazał Ci wsparcie w wysokości 50,00 zł.';
    assert.strictEqual(isBuycoffeeNewsletter(raw, text), false);
});

test('wpłata wysłana przez GetResponse w zmienionym formacie = NIE pomijana (alert zostaje)', () => {
    const raw = 'From: buycoffee.to\r\nList-Unsubscribe: <https://app.getresponse.com/x>\r\n\r\n...';
    assert.strictEqual(isBuycoffeeNewsletter(raw, 'Anna Nowak postawiła Ci kawę za 15,00 zł!'), false);
    assert.strictEqual(isBuycoffeeNewsletter(raw, 'Wspierająca Anna przesłała wsparcie'), false);
});

test('mail bez znamion masowej wysyłki i bez wpłaty = NIE pomijany (nieznany typ → alert)', () => {
    const raw = 'From: buycoffee.to\r\nSubject: Weryfikacja konta\r\n\r\n...';
    assert.strictEqual(isBuycoffeeNewsletter(raw, 'Potwierdź swoje konto wypłat'), false);
});

test('słowo getresponse tylko w treści nagłówka List-Unsubscribe w BODY nie myli (body ≠ nagłówki)', () => {
    const raw = 'From: buycoffee.to\r\n\r\nList-Unsubscribe: tekst w treści';
    assert.strictEqual(isBuycoffeeNewsletter(raw, 'jakiś tekst'), false);
});

console.log(`\n${passed} OK, ${failed} błędów`);
if (failed > 0) process.exit(1);
