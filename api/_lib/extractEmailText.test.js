const assert = require('assert');
const { extractEmailText } = require('./extractEmailText');

let passed = 0;
let failed = 0;

function test(name, fn) {
    try {
        fn();
        console.log(`✅ ${name}`);
        passed++;
    } catch (e) {
        console.log(`❌ ${name}`);
        console.log(`   ${e.message}`);
        failed++;
    }
}

// --- Prosta wiadomość tekstowa (bez multipart) ---
const simple = [
    'From: powiadomienia@buycoffee.to',
    'To: edubox.ai@gmail.com',
    'Subject: Nowe wsparcie!',
    'Content-Type: text/plain; charset=UTF-8',
    '',
    'Wspierający Jan Kowalski (jan@example.com)',
    'właśnie przekazał Ci wsparcie w wysokości 5,00 zł.'
].join('\r\n');

test('Prosta wiadomość text/plain - wyciąga treść', () => {
    const text = extractEmailText(simple);
    assert.ok(text.includes('Wspierający Jan Kowalski (jan@example.com)'));
    assert.ok(text.includes('5,00 zł'));
});

// --- Wieloczęściowa (multipart/alternative: text/plain + text/html), tak jak realnie wysyła Buycoffee ---
const multipart = [
    'From: powiadomienia@buycoffee.to',
    'To: edubox.ai@gmail.com',
    'Subject: Nowe wsparcie!',
    'Content-Type: multipart/alternative; boundary="BOUNDARY123"',
    '',
    '--BOUNDARY123',
    'Content-Type: text/plain; charset=UTF-8',
    '',
    'Wspierający Anna Nowak (anna@example.com)',
    'właśnie przekazał Ci wsparcie w wysokości 10,00 zł.',
    '',
    '--BOUNDARY123',
    'Content-Type: text/html; charset=UTF-8',
    '',
    '<html><body><p>Wspierający <b>Anna Nowak</b> (anna@example.com)</p><p>wsparcie 10,00 zł</p></body></html>',
    '',
    '--BOUNDARY123--'
].join('\r\n');

test('Wieloczęściowa wiadomość (plain + html) - preferuje text/plain', () => {
    const text = extractEmailText(multipart);
    assert.ok(text.includes('Wspierający Anna Nowak (anna@example.com)'));
    assert.ok(!text.includes('<html>'), 'Nie powinno zawierać znaczników HTML');
});

// --- Tylko HTML (bez text/plain) - fallback ze zdjętymi tagami ---
const htmlOnly = [
    'From: powiadomienia@buycoffee.to',
    'Content-Type: text/html; charset=UTF-8',
    '',
    '<html><body><p>Wspierający Piotr Zi&oacute;łkowski (piotr@example.com)</p><p>wysoko&#347;ci 7,00 z&#322;.</p></body></html>'
].join('\r\n');

test('Wiadomość tylko HTML - zdejmuje tagi jako fallback', () => {
    const text = extractEmailText(htmlOnly);
    assert.ok(text.includes('Wspierający Piotr'));
    assert.ok(!text.includes('<p>'), 'Nie powinno zawierać znaczników HTML');
});

// --- Base64 - dekodowanie ---
const base64Body = Buffer.from('Wspierający Ewa Test (ewa@example.com)\r\nwsparcie 3,00 zł.', 'utf-8').toString('base64');
const base64Msg = [
    'From: powiadomienia@buycoffee.to',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    '',
    base64Body
].join('\r\n');

test('Wiadomość zakodowana base64 - poprawnie dekoduje', () => {
    const text = extractEmailText(base64Msg);
    assert.ok(text.includes('Wspierający Ewa Test (ewa@example.com)'));
});

// --- Puste / brakujące dane ---
test('Pusty tekst wejściowy - nie wywala się', () => {
    assert.strictEqual(extractEmailText(''), '');
    assert.strictEqual(extractEmailText(null), '');
});

// --- Format Buycoffee od 12.2026: TYLKO text/html, quoted-printable, część liter jako encje HTML ---
// Odtworzone na podstawie prawdziwego maila z 1.12.2026 (dane wspierającego zmienione). Wcześniej
// "z&#322;" nie było dekodowane, a <title> z nagłówka trafiał do tekstu -> alert "Nierozpoznana wiadomość".
const { parseCoffeePayment } = require('./parseCoffeePayment');

function toQuotedPrintable(str) {
    const bytes = Buffer.from(str, 'utf-8');
    let encoded = '';
    for (const b of bytes) {
        if (b === 0x0a) encoded += '\n';
        else if (b === 0x3d || b > 0x7e || (b < 0x20 && b !== 0x09)) encoded += '=' + b.toString(16).toUpperCase().padStart(2, '0');
        else encoded += String.fromCharCode(b);
    }
    // miękkie złamania linii co 75 znaków, jak w prawdziwym mailu (nie rozcinamy sekwencji =XX)
    return encoded.split('\n').map(line => {
        const out = [];
        while (line.length > 75) {
            let cut = 75;
            const eq = line.lastIndexOf('=', cut);
            if (eq > cut - 3) cut = eq;
            out.push(line.slice(0, cut) + '=');
            line = line.slice(cut);
        }
        out.push(line);
        return out.join('\n');
    }).join('\n');
}

const buycoffeeHtml2026 = `<!doctype html><html lang="pl"><head><title>Kto&#347; w&#322;a&#347;nie doceni&#322; Twoj&#261; tw&#243;rczo&#347;&#263;</title><!--[if !mso]><!-->
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<!--<![endif]--><style type="text/css">p { display: block; margin: 13px 0; }</style><!--[if mso]>
<noscript><xml><o:OfficeDocumentSettings><o:AllowPNG/></o:OfficeDocumentSettings></xml></noscript>
<![endif]--></head><body style="background-color:#fafafa;"><div style="display:none;font-size:1px;">Nowa kawa od wspieraj&#261;cego Jan Testowy w&#322;a&#347;nie do Ciebie dotar&#322;a &zwnj; &zwnj; &zwnj; &zwnj;</div><div lang="pl"><!--[if mso | IE]><table align="center"><tr><td><![endif]--><div style="height:20px;">&#8202;</div><table><tbody><tr><td><div style="font-family:Nunito,sans-serif;">Mamy dla Ciebie dobrą wiadomość. Wspierający <strong>Jan Testowy</strong> (<strong>jan.testowy@example.com</strong>) właśnie przekazał Ci wsparcie w wysokości <strong>50,00 z&#322;</strong>.</div></td></tr><tr><td><div>Jesteś na fali, to dobry moment, żeby udostępnić publicznie Twój profil!</div></td></tr></tbody></table><div>Pozdrawiamy,<br/>
Zesp&#243;&#322; buycoffee.to</div><div><p style="font-weight: 600">Coffee Media Sp. z o.o.</p>
<p style="color: #737373">Al. D&#281;bowa 21</p></div></div></body></html>`;

const buycoffeeMsg2026 = [
    'Date: Tue, 01 Dec 2026 18:02:30 +0000',
    'Mime-Version: 1.0',
    'Subject: =?UTF-8?b?S3RvxZsgd8WCYcWbbmllIGRvY2VuacWCIFR3b2rEhSB0d8OzcmN6b8WbxIc=?=',
    'From: buycoffee.to <info@buycoffee.to>',
    'Content-Type: text/html; charset="utf-8"',
    'Content-Transfer-Encoding: quoted-printable',
    '',
    toQuotedPrintable(buycoffeeHtml2026)
].join('\r\n');

test('Buycoffee 12.2026 (HTML + encje) - dekoduje encje i pomija <head>', () => {
    const text = extractEmailText(buycoffeeMsg2026);
    assert.ok(text.includes('w wysokości 50,00 zł.'), `Brak kwoty z "zł" w tekście:\n${text}`);
    assert.ok(text.includes('Zespół buycoffee.to'));
    assert.ok(!/&#\d+;|&zwnj;/.test(text), 'Nie powinno zostać żadnych encji HTML');
    assert.ok(!text.includes('docenił Twoją twórczość'), 'Tytuł z <head> nie jest treścią maila');
    assert.ok(!text.includes('mso') && !text.includes('margin'), 'Komentarze Outlooka i style wycięte');
});

test('Buycoffee 12.2026 - cały łańcuch (mail -> parser) wyciąga dane wpłaty', () => {
    const parsed = parseCoffeePayment(extractEmailText(buycoffeeMsg2026));
    assert.strictEqual(parsed.ok, true, parsed.reason);
    assert.strictEqual(parsed.payerName, 'Jan Testowy');
    assert.strictEqual(parsed.payerEmail, 'jan.testowy@example.com');
    assert.strictEqual(parsed.amount, '50,00');
});

console.log(`\n${passed} zaliczone, ${failed} niezaliczone`);
if (failed > 0) process.exit(1);
