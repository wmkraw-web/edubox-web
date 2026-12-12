// Rozpoznaje maile MARKETINGOWE od Buycoffee (newslettery wysyłane przez GetResponse), żeby nie dawały
// alertu „Nierozpoznana wiadomość od Buycoffee”. Realny przypadek z 11.12.2026: newsletter „Liczby nie
// kłamią: podziękowania = więcej kaw!” (linki app.getresponse.com) wywołał alert, choć wpłaty nie było.
//
// Zasada bezpieczeństwa: wolimy fałszywy alarm niż przegapioną wpłatę. Dlatego mail jest uznawany za
// newsletter tylko wtedy, gdy:
//   1) ma znamiona masowej wysyłki (GetResponse w nagłówkach/treści albo nagłówek List-Unsubscribe), ORAZ
//   2) NIE ma w treści niczego, co wygląda na wpłatę („Wspierający”, „przekazał Ci wsparcie”,
//      „wysokości 5,00 zł”).
// Gdy Buycoffee kiedyś zacznie wysyłać powiadomienia o wpłacie przez GetResponse w nowym formacie,
// punkt 2 nadal przepuści je do alertu. Funkcja jest czysta (bez sieci) – testy w coffeeNewsletter.test.js.

const PAYMENT_HINTS = [
    /wspieraj[ąa]c/i,
    /przekaza[łl]\S*\s+ci\s+wsparcie/i,
    /wysoko[śs]ci\s*\d/i,
    /\d+(?:[.,]\d+)?\s*z[łl](?![\p{L}])/iu, // bez \b – \b nie zna polskiego „ł”
];

function headerBlock(raw) {
    const idx = raw.search(/\r?\n\r?\n/);
    return idx === -1 ? raw : raw.slice(0, idx);
}

function isBuycoffeeNewsletter(rawSource, text) {
    const raw = Buffer.isBuffer(rawSource) ? rawSource.toString('latin1') : String(rawSource || '');
    const body = String(text || '');

    const headers = headerBlock(raw);
    const bulk = /getresponse/i.test(raw) || /getresponse/i.test(body) || /^list-unsubscribe\s*:/im.test(headers);
    if (!bulk) return false;

    return !PAYMENT_HINTS.some(re => re.test(body));
}

module.exports = { isBuycoffeeNewsletter };
