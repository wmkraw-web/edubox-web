'use strict';

// Wysyłka do listy mailingowej (od 18.12.2026) – tylko z panelu, po kliknięciu właściciela.
// Zapisujący się na stronie czytają: „dostaniesz tylko krótką wiadomość, gdy pojawi się coś nowego”,
// więc: nowości EduBoxa, rzadko, zawsze z linkiem „wypisz mnie” (jedno kliknięcie, bez logowania).
// Link nie zawiera adresu: ?wypisz=<docId>&t=<HMAC(docId)>. Klucz HMAC wyprowadzamy z klucza konta usługi
// (FIREBASE_SERVICE_ACCOUNT_KEY) – bez nowej zmiennej na Vercelu; zmiana klucza unieważnia stare linki.

const crypto = require('crypto');

const BAZA = 'https://eduboxpro.pl';

function sekret(serviceAccountJson) {
  const key = String(serviceAccountJson || '');
  if (key.length < 40) throw new Error('Brak klucza do podpisywania linków wypisania.');
  return crypto.createHash('sha256').update(`edubox-newsletter-wypisz|${key}`).digest();
}

function unsubToken(docId, secret) {
  return crypto.createHmac('sha256', secret).update(String(docId)).digest('hex').slice(0, 32);
}

function tokenOk(docId, token, secret) {
  if (!/^[a-f0-9]{40}$/.test(String(docId)) || !/^[a-f0-9]{32}$/.test(String(token))) return false;
  const a = Buffer.from(unsubToken(docId, secret)), b = Buffer.from(String(token));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function unsubLink(docId, secret) {
  return `${BAZA}/api/verify-code?wypisz=${docId}&t=${unsubToken(docId, secret)}`;
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Treść pisana zwykłym tekstem: akapity oddziela pusta linia, linki https:// stają się klikalne.
function tekstNaHtml(tekst) {
  return String(tekst).trim().split(/\n\s*\n/).map((akapit) => {
    const bezpieczny = esc(akapit).replace(/\n/g, '<br>');
    const zLinkami = bezpieczny.replace(/https:\/\/[^\s<]+[^\s<.,;:!?)]/g, (u) => `<a href="${u}" style="color:#4f46e5">${u.replace(/^https:\/\//, '')}</a>`);
    return `<p style="margin:0 0 14px;line-height:1.55">${zLinkami}</p>`;
  }).join('');
}

function sprawdzTresc(temat, tekst) {
  const t = String(temat || '').trim(), b = String(tekst || '').trim();
  if (t.length < 5 || t.length > 120) return 'Temat musi mieć od 5 do 120 znaków.';
  if (b.length < 40 || b.length > 6000) return 'Treść musi mieć od 40 do 6000 znaków.';
  return null;
}

// Gotowy mail dla jednej osoby (tekst + HTML + nagłówki wypisania).
function zbudujMail({ temat, tekst, docId, secret }) {
  const link = unsubLink(docId, secret);
  const stopkaTxt = `—\nDostajesz tę wiadomość, bo zapisałaś się / zapisałeś się na eduboxpro.pl (Bank zwrotów nauczyciela).\nNie chcesz więcej wiadomości? Wypisz się jednym kliknięciem: ${link}`;
  const html = `<!doctype html><html><body style="margin:0;background:#f5f6fb;padding:24px 12px;font-family:Arial,Helvetica,sans-serif;color:#1f2937;font-size:15px">
<div style="max-width:560px;margin:0 auto;background:#fff;border-radius:14px;padding:26px 24px">
<div style="font-weight:bold;color:#4f46e5;font-size:13px;letter-spacing:1px;margin-bottom:16px">EDUBOX AI · eduboxpro.pl</div>
${tekstNaHtml(tekst)}
</div>
<p style="max-width:560px;margin:14px auto 0;font-size:12px;color:#6b7280;line-height:1.5;text-align:center">Dostajesz tę wiadomość, bo zapisałaś się / zapisałeś się na eduboxpro.pl (Bank zwrotów nauczyciela).<br><a href="${link}" style="color:#6b7280">Wypisz mnie z listy</a></p>
</body></html>`;
  return {
    subject: String(temat).trim(),
    text: `${String(tekst).trim()}\n\n${stopkaTxt}`,
    html,
    headers: { 'List-Unsubscribe': `<${link}>` },
  };
}

module.exports = { sekret, unsubToken, tokenOk, unsubLink, tekstNaHtml, sprawdzTresc, zbudujMail };
