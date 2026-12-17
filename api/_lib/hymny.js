'use strict';

// Hymny grup – zgłoszenia „powiadom mnie” i „zrób hymn dla naszej grupy” (od 18.12.2026).
// Publiczna akcja `hymn-zglos` (/api/verify-code) zapisuje nazwę grupy i (opcjonalnie) adres w prywatnej
// kolekcji Firestore `hymn_zgloszenia` (najwyższy poziom, niedostępna z przeglądarki). Adres służy TYLKO do
// jednego maila „hymn gotowy” – na listę mailingową trafia wyłącznie po zaznaczeniu osobnej zgody.
// Panel: `hymn-zgloszenia` (lista pogrupowana po nazwie) i `hymn-gotowe` (mail do zgłaszających + usunięcie wpisów).

const KOLEKCJA = 'hymn_zgloszenia';

function bezOgonkow(s) {
  return String(s == null ? '' : s).toLowerCase().trim()
    .replace(/[ąàá]/g, 'a').replace(/ć/g, 'c').replace(/ę/g, 'e').replace(/ł/g, 'l').replace(/ń/g, 'n')
    .replace(/[óò]/g, 'o').replace(/ś/g, 's').replace(/[źż]/g, 'z').replace(/\s+/g, ' ');
}

// Nazwa grupy: 2–40 znaków, litery (także polskie), spacje i myślnik. Wszystko inne = odrzucone.
function nazwaGrupy(v) {
  const s = String(v == null ? '' : v).replace(/\s+/g, ' ').trim();
  if (s.length < 2 || s.length > 40) return null;
  if (!/^[\p{L}][\p{L} \-]*$/u.test(s)) return null;
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function klucz(nazwa) {
  return bezOgonkow(nazwa).replace(/[^a-z \-]/g, '').replace(/^(grupa|grupy|hymn) /, '');
}

function emailOk(v) {
  const s = String(v == null ? '' : v).trim().toLowerCase();
  if (!s) return '';
  if (s.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)) return null;
  return s;
}

function zgloszenie(body, now) {
  const nazwa = nazwaGrupy(body && body.nazwa);
  if (!nazwa) return { blad: 'Wpisz nazwę grupy (same litery, 2–40 znaków).' };
  const email = emailOk(body && body.email);
  if (email === null) return { blad: 'Ten adres e-mail wygląda na niepoprawny.' };
  return { dane: { nazwa, klucz: klucz(nazwa), email, createdAt: now || new Date() } };
}

function zDokumentu(doc) {
  const f = (doc && doc.fields) || {};
  const s = (k) => (f[k] && (f[k].stringValue || f[k].timestampValue)) || '';
  return { name: doc.name, nazwa: s('nazwa'), klucz: s('klucz'), email: s('email'), createdAt: s('createdAt') };
}

// Pogrupowane po kluczu, najczęściej zgłaszane na górze.
function pogrupuj(wpisy) {
  const m = new Map();
  for (const w of wpisy) {
    if (!w.klucz) continue;
    const g = m.get(w.klucz) || { klucz: w.klucz, nazwa: w.nazwa, liczba: 0, adresy: 0, ostatnio: '' };
    g.liczba += 1;
    if (w.email) g.adresy += 1;
    if (String(w.createdAt) > g.ostatnio) g.ostatnio = String(w.createdAt);
    m.set(w.klucz, g);
  }
  return [...m.values()].sort((a, b) => b.liczba - a.liczba || b.ostatnio.localeCompare(a.ostatnio));
}

function mailGotowe(nazwa, link) {
  const subject = `Hymn grupy „${nazwa}” jest gotowy 🎵`;
  const text = `Dzień dobry!\n\nProsiła Pani / prosił Pan o powiadomienie – hymn grupy „${nazwa}” jest już gotowy. Można go posłuchać, pobrać jako MP3 i wydrukować tekst do nauki:\n\n${link}\n\nPiosenka jest za darmo. Miłego śpiewania!\n\nWitold z EduBox AI\neduboxpro.pl\n\n(Ten jeden mail wysłaliśmy, bo wpisała Pani / wpisał Pan adres przy zgłoszeniu grupy. Adres usunęliśmy już z naszej bazy zgłoszeń.)`;
  const esc = (x) => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const html = `<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.6;color:#1e293b;max-width:560px">
<p>Dzień dobry!</p>
<p>Prosiła Pani / prosił Pan o powiadomienie – <b>hymn grupy „${esc(nazwa)}” jest już gotowy</b>. Można go posłuchać, pobrać jako MP3 i wydrukować tekst do nauki.</p>
<p><a href="${esc(link)}" style="display:inline-block;background:#7c3aed;color:#fff;text-decoration:none;font-weight:bold;padding:12px 20px;border-radius:12px">🎵 Posłuchaj hymnu</a></p>
<p>Piosenka jest za darmo. Miłego śpiewania!</p>
<p>Witold z EduBox AI<br><a href="https://eduboxpro.pl">eduboxpro.pl</a></p>
<p style="font-size:12px;color:#64748b">Ten jeden mail wysłaliśmy, bo wpisała Pani / wpisał Pan adres przy zgłoszeniu grupy. Adres usunęliśmy już z naszej bazy zgłoszeń.</p></div>`;
  return { subject, text, html };
}

module.exports = { KOLEKCJA, bezOgonkow, nazwaGrupy, klucz, emailOk, zgloszenie, zDokumentu, pogrupuj, mailGotowe };
