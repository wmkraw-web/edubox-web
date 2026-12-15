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

function codeEmail({ plan, code, apology = false }) {
    const yearly = plan.days === 365;
    const subject = apology
        ? 'Twój kod PRO do EduBox AI – przepraszamy za opóźnienie ☕'
        : (yearly
            ? 'Dziękujemy za roczne wsparcie! Twój kod PRO na 12 miesięcy ☕'
            : 'Dziękujemy za kawę! Twój kod PRO na 7 dni ☕');
    const thanks = yearly ? 'Dziękujemy za roczne wsparcie EduBox AI' : 'Dziękujemy za postawioną kawę dla EduBox AI';
    const sorry = apology
        ? '\n\nPrzepraszamy, że kod nie dotarł od razu – automatyczna wysyłka miała usterkę, a Twoja wpłata utknęła po drodze.'
        : '';
    const text = `Cześć!\n\n${thanks} — to naprawdę dużo dla nas znaczy!${sorry}\n\nOto Twój kod dostępu PRO:\n\n${code}\n\nWpisz go na eduboxpro.pl (przycisk odblokowania Premium w dowolnym narzędziu) — dostaniesz ${plan.label} pełnego dostępu PRO${yearly ? ', liczone od dziś' : ''}.\n\nGdyby coś nie działało, po prostu odpisz na tego maila.\n\nDzięki, że jesteś z nami!\nZespół EduBox AI`;
    return { subject, text };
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
    const mail = codeEmail({ plan, code, apology });
    await transporter.sendMail({ from: ownerEmail, to: email, subject: mail.subject, text: mail.text });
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
    readCoffeeRows, appendCoffeeRow, issueCoffeeCode,
};
