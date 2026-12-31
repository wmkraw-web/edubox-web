'use strict';

// Warsztat Nauczyciela – „tego jeszcze nie mamy”. NOVA dla każdej prośby, której nie umiemy spełnić, zwraca OGÓLNĄ
// nazwę rzeczy („grafik dyżurów”). Tylko ta nazwa trafia tutaj (nigdy opis nauczyciela), do prywatnej kolekcji
// Firestore `warsztat_braki`; panel pokazuje, o co proszą najczęściej. Publiczna akcja `warsztat-brak`, odczyt za Basic Auth.
const { bezOgonkow } = require('./hymny.js');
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
  const out = [], byly = new Set();
  for (const b of (Array.isArray(body && body.braki) ? body.braki : []).slice(0, 4)) {
    const nazwa = nazwaBraku(b), k = nazwa && klucz(nazwa);
    if (k && !byly.has(k)) { byly.add(k); out.push({ nazwa, klucz: k, createdAt: now || new Date() }); }
  }
  return out;
}

module.exports = { KOLEKCJA, nazwaBraku, klucz, braki };
