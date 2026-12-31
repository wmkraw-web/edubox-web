'use strict';

// Warsztat Nauczyciela – „tego jeszcze nie mamy”. NOVA dla każdej prośby, której nie umiemy spełnić, zwraca OGÓLNĄ
// nazwę rzeczy („grafik dyżurów”). Tylko ta nazwa trafia tutaj (nigdy opis nauczyciela), do prywatnej kolekcji
// Firestore `warsztat_braki`; panel pokazuje, o co proszą najczęściej. Publiczna akcja `warsztat-brak`, odczyt za Basic Auth.
// Nauczyciel może zostawić e-mail: służy do JEDNEJ wiadomości „już to umiemy” (akcja panelu `warsztat-gotowe`), potem wpis jest usuwany.
const { bezOgonkow, emailOk } = require('./hymny.js');
const KOLEKCJA = 'warsztat_braki';

// Same litery, cyfry i zwykłe znaki, 3–60 znaków, bez maili, adresów, długich liczb i dwóch wyrazów z wielkiej litery obok siebie
// (to wygląda na imię i nazwisko).
function nazwaBraku(v) {
  const s = String(v == null ? '' : v).replace(/\s+/g, ' ').trim();
  if (s.length < 3 || s.length > 60) return null;
  if (!/^[\p{L}\p{N} ,.()/–-]+$/u.test(s) || /\d{4,}/.test(s) || /www|http/i.test(s)) return null;
  if (/\p{Lu}\p{Ll}+ \p{Lu}\p{Ll}+/u.test(s)) return null;
  return s.charAt(0).toUpperCase() + s.slice(1);
}
const klucz = (s) => bezOgonkow(s).replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();

function braki(body, now) {
  const out = [], byly = new Set(), email = emailOk(body && body.email) || '';
  for (const b of (Array.isArray(body && body.braki) ? body.braki : []).slice(0, 4)) {
    const nazwa = nazwaBraku(b), k = nazwa && klucz(nazwa);
    if (k && !byly.has(k)) { byly.add(k); out.push({ nazwa, klucz: k, email, createdAt: now || new Date() }); }
  }
  return out;
}

function mailGotowe(nazwa) {
  const link = 'https://eduboxpro.pl/warsztat.html?utm_source=email&utm_medium=warsztat-gotowe';
  const esc = (x) => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const stopka = 'To jedyna wiadomość w tej sprawie. Adres usunęliśmy już z naszej listy.';
  return {
    subject: `Już to robimy: ${nazwa}`,
    text: `Dzień dobry!\n\nW Warsztacie Nauczyciela brakowało rzeczy „${nazwa}”. Już ją mamy, wystarczy wpisać, czego potrzeba:\n\n${link}\n\nWitold z EduBox AI\neduboxpro.pl\n\n(${stopka})`,
    html: `<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.6;color:#1b2a28;max-width:560px"><p>Dzień dobry!</p><p>W Warsztacie Nauczyciela brakowało rzeczy <b>„${esc(nazwa)}”</b>. Już ją mamy, wystarczy wpisać, czego potrzeba.</p><p><a href="${esc(link)}" style="display:inline-block;background:#14665a;color:#fff;text-decoration:none;font-weight:bold;padding:12px 20px;border-radius:12px">Otwórz Warsztat</a></p><p>Witold z EduBox AI<br><a href="https://eduboxpro.pl">eduboxpro.pl</a></p><p style="font-size:12px;color:#50625f">${stopka}</p></div>`
  };
}

module.exports = { KOLEKCJA, nazwaBraku, klucz, braki, mailGotowe };
