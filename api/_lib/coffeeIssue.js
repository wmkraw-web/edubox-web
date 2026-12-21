// Wydawanie kodu PRO za wsparcie z Buycoffee.to – jedno miejsce dla automatu (api/coffee-check.js)
// i dla ręcznego wydania z panelu (api/verify-code.js, akcja `coffee-manual`, od 15.12.2026).
//
// Dlaczego ręczne wydanie: 15.12.2026 wpłata Alicji nie została obsłużona (mail z Buycoffee nie był
// nieprzeczytany w Odebranych), a jedyną drogą wydania kodu było ręczne dopisywanie wiersza w arkuszu
// przez pomocnika w Make. Teraz właściciel wpisuje e-mail i kwotę w panelu, a reszta dzieje się sama.
//
// Czyste funkcje (testy w coffeeIssue.test.js) + dwie funkcje sieciowe (arkusz, mail).

const crypto = require('crypto');
const { planForAmount } = require('./coffeePlan');

const HOUR_MS = 60 * 60 * 1000;
const DUPLICATE_HOURS = 48;
const EMAIL_RE = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[a-z]{2,}$/i;

function normalizeEmail(email) {
    return String(email || '').trim().toLowerCase();
}

function isValidEmail(email) {
    return EMAIL_RE.test(normalizeEmail(email));
}

function makeCode(plan, random = () => crypto.randomUUID()) {
    return `${plan.prefix}-${random().replace(/-/g, '').slice(0, 8).toUpperCase()}`;
}

// Data z kolumny F arkusza: ISO z automatu („2026-12-02T11:20:23.949Z”) albo ręczna „2026-11-27 18:50”.
function parseSheetDate(value) {
    const s = String(value || '').trim();
    if (!s) return NaN;
    const t = Date.parse(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}/.test(s) ? s.replace(' ', 'T') : s);
    return Number.isFinite(t) ? t : NaN;
}

// Czy ta osoba dostała już kod w ostatnich `hours` godzinach? Zwraca wiersz albo null.
// Wiersze to wynik values.get dla Coffee_Codes!A:F (A kod, B e-mail, F data wygenerowania).
// Bezpiecznik przed podwójnym kodem: automat przegląda teraz także zarchiwizowane maile,
// więc wpłata obsłużona wcześniej ręcznie nie może dostać drugiego kodu.
function recentCodeFor(rows, email, now = Date.now(), hours = DUPLICATE_HOURS) {
    const wanted = normalizeEmail(email);
    if (!wanted) return null;
    for (let i = (rows || []).length - 1; i >= 0; i--) {
        const r = rows[i] || [];
        if (normalizeEmail(r[1]) !== wanted) continue;
        const t = parseSheetDate(r[5]);
        if (Number.isFinite(t) && now - t >= 0 && now - t < hours * HOUR_MS) return r;
    }
    return null;
}

const esc = (x) => String(x == null ? '' : x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Imię do powitania z pola „imię i nazwisko” z Buycoffee: pierwszy wyraz, z wielkiej litery.
// Pseudonimy, adresy i śmieci (cyfry, @) dają pusty wynik – wtedy powitanie bez imienia.
function firstName(name) {
    const w = String(name || '').trim().split(/\s+/)[0] || '';
    if (!/^[\p{L}][\p{L}'-]{1,24}$/u.test(w)) return '';
    return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
}

// Prezenty dla wspierających – linki do darmowych materiałów (bez zapisu na listę).
const PREZENTY = [
    ['❄️ Styczniowe okienka – komplet 19 kart pracy na styczeń', 'https://eduboxpro.pl/pobierz/okienka/styczniowe-okienka-komplet.pdf'],
    ['📘 Bank zwrotów nauczyciela – ponad 250 gotowych sformułowań', 'https://eduboxpro.pl/pobierz/bank-zwrotow-nauczyciela.pdf'],
];

// Mail z kodem (od 21.12.2026 z imieniem, kartką „Przyjaciel EduBoxa” w HTML i prezentami).
function codeEmail({ plan, code, apology = false, name = '' }) {
    const yearly = plan.days === 365;
    const imie = firstName(name);
    const subject = apology
        ? 'Twój kod PRO do EduBox AI – przepraszamy za opóźnienie ☕'
        : (yearly
            ? `Dziękuję za roczne wsparcie! Twój kod PRO na 12 miesięcy ☕`
            : `Dziękuję za kawę${imie ? `, ${imie}` : ''}! Twój kod PRO na ${plan.label} ☕`);
    const hello = imie ? `Dzień dobry, ${imie}!` : 'Dzień dobry!';
    const thanks = yearly
        ? 'Dziękuję za roczne wsparcie EduBox AI. To dzięki takim osobom darmowe narzędzia dla nauczycieli mogą działać dalej.'
        : 'Dziękuję za postawioną kawę dla EduBox AI. To dzięki takim osobom darmowe narzędzia dla nauczycieli mogą działać dalej.';
    const sorry = apology
        ? 'Przepraszam, że kod nie dotarł od razu – automatyczna wysyłka miała usterkę, a Twoja wpłata utknęła po drodze.'
        : '';
    const jak = 'Jak użyć kodu: 1) wejdź na eduboxpro.pl, 2) kliknij „Mam kod PRO” w menu (albo przycisk odblokowania w dowolnym narzędziu), 3) wklej kod.';
    const okres = `${plan.label} pełnego dostępu PRO${yearly ? ', liczone od dziś' : ', liczone od wpisania kodu'}`;
    const text = [
        hello, '', thanks, sorry ? `\n${sorry}` : '', '',
        'Twój kod PRO:', '', code, '', `Daje ${okres}.`, jak, '',
        'Mały prezent na dobry początek roku (bez zapisywania się):',
        ...PREZENTY.map(([t, u]) => `• ${t}: ${u}`), '',
        'Gdyby coś nie działało, po prostu odpisz na tego maila – odpowiadam sam.', '',
        'Dziękuję, że jesteś z nami!', 'Witold z EduBox AI', 'eduboxpro.pl',
    ].filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n');
    const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:#1e293b;max-width:560px">
<div style="background:linear-gradient(135deg,#f59e0b,#db2777);border-radius:18px;padding:24px;color:#fff;text-align:center;margin-bottom:20px">
<div style="font-size:40px;line-height:1">☕💛</div>
<div style="font-size:13px;font-weight:bold;letter-spacing:2px;margin-top:8px">${yearly ? 'ROCZNE WSPARCIE' : 'POSTAWIONA KAWA'}</div>
<div style="font-size:26px;font-weight:bold;margin-top:4px">Przyjaciel EduBoxa</div>
${imie ? `<div style="font-size:18px;margin-top:2px">${esc(imie)}</div>` : ''}
</div>
<p>${esc(hello)}</p>
<p>${esc(thanks)}</p>
${sorry ? `<p>${esc(sorry)}</p>` : ''}
<div style="border:2px dashed #db2777;border-radius:14px;padding:16px;text-align:center;margin:18px 0">
<div style="font-size:13px;color:#64748b">Twój kod PRO</div>
<div style="font-size:26px;font-weight:bold;letter-spacing:2px;color:#9d174d;font-family:Consolas,monospace">${esc(code)}</div>
<div style="font-size:14px;color:#334155">${esc(okres)}</div>
</div>
<p style="font-size:14px">${esc(jak)}</p>
<p><a href="https://eduboxpro.pl/?utm_source=email&amp;utm_medium=kawa" style="display:inline-block;background:#db2777;color:#fff;text-decoration:none;font-weight:bold;padding:12px 20px;border-radius:12px">Otwórz EduBox i wpisz kod</a></p>
<p style="margin-top:22px"><b>🎁 Mały prezent na dobry początek roku</b> (bez zapisywania się):</p>
<ul style="padding-left:20px">${PREZENTY.map(([t, u]) => `<li><a href="${esc(u)}" style="color:#7c3aed">${esc(t)}</a></li>`).join('')}</ul>
<p>Gdyby coś nie działało, po prostu odpisz na tego maila – odpowiadam sam.</p>
<p>Dziękuję, że jesteś z nami!<br>Witold z EduBox AI<br><a href="https://eduboxpro.pl" style="color:#7c3aed">eduboxpro.pl</a></p>
</div>`;
    return { subject, text, html };
}

// Lista wspierających z arkusza Coffee_Codes (A kod, B e-mail, C imię, D kwota, F data): jeden wpis na adres,
// z ostatnim niepustym imieniem. Do jednorazowych podziękowań/życzeń z panelu – NIE jest to lista mailingowa.
function supportersFromRows(rows) {
    const m = new Map();
    for (const r of rows || []) {
        const email = normalizeEmail(r && r[1]);
        if (!isValidEmail(email)) continue;
        const prev = m.get(email) || { email, name: '', wplat: 0, ostatnio: '' };
        prev.wplat += 1;
        if (String(r[2] || '').trim()) prev.name = String(r[2]).trim();
        if (String(r[5] || '') > prev.ostatnio) prev.ostatnio = String(r[5] || '');
        m.set(email, prev);
    }
    return [...m.values()].sort((a, b) => b.ostatnio.localeCompare(a.ostatnio));
}

// Jednorazowa wiadomość do wspierającego (np. życzenia): powitanie z imieniem dokleja się samo,
// `tekst` to treść bez powitania (akapity oddzielone pustą linią, linki https:// klikalne).
function supporterEmail({ temat, tekst, name }) {
    const t = String(temat || '').trim();
    const body = String(tekst || '').trim();
    if (t.length < 5 || t.length > 120) throw new Error('Temat: 5–120 znaków.');
    if (body.length < 30 || body.length > 6000) throw new Error('Treść: 30–6000 znaków.');
    const imie = firstName(name);
    const hello = imie ? `Dzień dobry, ${imie}!` : 'Dzień dobry!';
    const text = `${hello}\n\n${body}\n\n—\nTa wiadomość jest jednorazowa – to podziękowanie za wsparcie EduBox AI przez buycoffee.to. Nie dopisuję tego adresu do żadnej listy.`;
    const akapit = (a) => `<p>${esc(a).replace(/\n/g, '<br>').replace(/(https:\/\/[^\s<]+)/g, '<a href="$1" style="color:#7c3aed">$1</a>')}</p>`;
    const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:#1e293b;max-width:560px">
<p>${esc(hello)}</p>
${body.split(/\n\s*\n/).map(akapit).join('\n')}
<p style="font-size:12px;color:#64748b;margin-top:24px">Ta wiadomość jest jednorazowa – to podziękowanie za wsparcie EduBox AI przez buycoffee.to. Nie dopisuję tego adresu do żadnej listy.</p></div>`;
    return { subject: t, text, html };
}

async function readCoffeeRows(accessToken, spreadsheetId) {
    const res = await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/Coffee_Codes!A:F`,
        { headers: { Authorization: `Bearer ${accessToken}` } }
    );
    if (!res.ok) throw new Error(`Błąd odczytu arkusza: HTTP ${res.status}`);
    return (await res.json()).values || [];
}

async function appendCoffeeRow(accessToken, spreadsheetId, values) {
    const res = await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/Coffee_Codes!A:F:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
        {
            method: 'POST',
            headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ values: [values] })
        }
    );
    if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(`Błąd zapisu do arkusza: ${(data.error && data.error.message) || res.status}`);
    }
}

// Zapisuje kod w arkuszu (najpierw!), wysyła go wspierającemu i potwierdzenie właścicielowi.
// Kolejność jest celowa: kod wysłany bez wiersza w arkuszu dawałby klientowi „nieprawidłowy kod”.
async function issueCoffeeCode({ transporter, accessToken, spreadsheetId, ownerEmail, payerEmail, payerName, amount, apology = false, source = 'automat' }) {
    const plan = planForAmount(amount);
    const code = makeCode(plan);
    const email = normalizeEmail(payerEmail);
    await appendCoffeeRow(accessToken, spreadsheetId, [
        code, email, payerName || '', amount == null ? '' : amount, 'unused', new Date().toISOString()
    ]);
    const mail = codeEmail({ plan, code, apology, name: payerName });
    await transporter.sendMail({ from: `"EduBox AI" <${ownerEmail}>`, to: email, subject: mail.subject, text: mail.text, html: mail.html });
    let confirmError = null;
    try {
        await transporter.sendMail({
            from: ownerEmail,
            to: ownerEmail,
            subject: `✅ Kawa obsłużona (${source}): ${amount || '?'} zł → ${code}`,
            text: `Wpłata z Buycoffee obsłużona (${source}).\n\nWspierający: ${payerName || '-'} (${email})\nKwota: ${amount || '-'} zł\nKod: ${code} (${plan.label})\n\nKod zapisany w arkuszu Coffee_Codes i wysłany wspierającemu.`
        });
    } catch (e) {
        confirmError = e.message;
    }
    return { code, plan, confirmError };
}

module.exports = {
    DUPLICATE_HOURS, normalizeEmail, isValidEmail, makeCode, parseSheetDate, recentCodeFor, codeEmail,
    firstName, supportersFromRows, supporterEmail, PREZENTY,
    readCoffeeRows, appendCoffeeRow, issueCoffeeCode,
};
