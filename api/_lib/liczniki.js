'use strict';

// Liczniki bez ciasteczek (od 18.12.2026).
//
// Google Analytics liczy tylko osoby, które zaakceptowały cookies – na telefonach z Facebooka to mała część,
// więc darmowe materiały wyglądały na „nikt nie pobiera”. Ten licznik zwiększa liczbę o 1 przy wejściu
// i przy kliknięciu „Pobierz” – bez ciasteczek, bez IP, bez identyfikatora osoby: tylko klucz i dzień.
// Zapis: /api/verify-code, akcja `licznik` (publiczna, własny limit na IP) → kolekcja Firestore `liczniki`
// (najwyższy poziom, niedostępna z przeglądarki). Odczyt: akcja `liczniki-lista` za Basic Auth (panel).

const KOLEKCJA = 'liczniki';

// Tylko te klucze – nikt z zewnątrz nie dopisze sobie dowolnych dokumentów.
const KLUCZE = {
  'kartki-wejscie': 'Kartki świąteczne – wejścia na stronę',
  'kartki-wejscie-facebook': 'Kartki świąteczne – wejścia z Facebooka',
  'kartki-pobranie-przedszkole': 'Kartki świąteczne – pobrania PDF (przedszkole)',
  'kartki-pobranie-klasy': 'Kartki świąteczne – pobrania PDF (klasy 1–3)',
  'kartki-sklep': 'Kartki świąteczne – kliknięcia w płatne pakiety',
  'kartki-laurka': 'Kartki świąteczne – kliknięcia w Laurkę od grupy',
};

function dzienPL(now) {
  // Dzień w strefie Europe/Warsaw jako YYYYMMDD.
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Warsaw', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
  return p.replace(/-/g, '');
}

function poprawnyKlucz(v) {
  const k = String(v == null ? '' : v).trim();
  return Object.prototype.hasOwnProperty.call(KLUCZE, k) ? k : null;
}

// Treść zapytania documents:commit – atomowe +1 w polu `razem` i w polu dnia (np. d20261218).
function commitBody(projektDocs, klucz, now) {
  return {
    writes: [{
      transform: {
        document: `${projektDocs}/${KOLEKCJA}/${klucz}`,
        fieldTransforms: [
          { fieldPath: 'razem', increment: { integerValue: '1' } },
          { fieldPath: `d${dzienPL(now)}`, increment: { integerValue: '1' } },
        ],
      },
    }],
  };
}

// Dokument Firestore → { klucz, opis, razem, dni: [{dzien, ile}] } (dni od najnowszego).
function zDokumentu(doc) {
  const klucz = String(doc.name || '').split('/').pop();
  const f = doc.fields || {};
  const liczba = (x) => Number((x && (x.integerValue || x.doubleValue)) || 0);
  const dni = Object.keys(f).filter((k) => /^d\d{8}$/.test(k))
    .map((k) => ({ dzien: `${k.slice(1, 5)}-${k.slice(5, 7)}-${k.slice(7, 9)}`, ile: liczba(f[k]) }))
    .sort((a, b) => b.dzien.localeCompare(a.dzien));
  return { klucz, opis: KLUCZE[klucz] || klucz, razem: liczba(f.razem), dni };
}

module.exports = { KOLEKCJA, KLUCZE, dzienPL, poprawnyKlucz, commitBody, zDokumentu };
