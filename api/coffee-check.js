// Sprawdza skrzynkę Gmail pod kątem nowych powiadomień o wpłatach z Buycoffee.to, generuje kod PRO,
// zapisuje go do arkusza Coffee_Codes i wysyła klientowi mailem. Zastępuje wcześniejszy scenariusz
// Make (zbyt kruchy - łatwo się psuł przy drobnych zmianach formatu maila, bez możliwości
// przetestowania zmian przed wdrożeniem).
//
// WYWOŁYWANE PRZEZ: harmonogram GitHub Actions co ok. 5 minut (POST z nagłówkiem autoryzacji) -
// NIE przez Vercel Cron, bo darmowy plan Vercela pozwala na max. 1 uruchomienie dziennie.
//
// CELOWO bez OAuth do Gmaila (refresh token w trybie testowym wygasałby po 7 dniach - sprawdzone
// na żywo). Zamiast tego: "Hasło aplikacji" Gmaila (IMAP/SMTP, nie wygasa) + konto usługi Google
// do Arkuszy (też nie wygasa) - żadne z nich nie wymaga procesu weryfikacji aplikacji przez Google.
//
// WYMAGANE ZMIENNE ŚRODOWISKOWE (Vercel → Settings → Environment Variables):
//   GMAIL_ADDRESS               - "edubox.ai@gmail.com"
//   GMAIL_APP_PASSWORD          - 16-znakowe hasło aplikacji z myaccount.google.com/apppasswords
//   GOOGLE_SERVICE_ACCOUNT_KEY  - pełna zawartość pliku JSON klucza konta usługi (jedna linia)
//   SHEETS_SPREADSHEET_ID       - "1qccAchzRDlcRPjsTINt8wEBW2WXWk6HXIb-7UyBei8s"
//   COFFEE_CHECK_SECRET         - dowolny losowy string, potwierdza że wywołanie przychodzi z GitHub Actions

import { ImapFlow } from 'imapflow';
import nodemailer from 'nodemailer';
import { parseCoffeePayment } from './_lib/parseCoffeePayment.js';
import { extractEmailText } from './_lib/extractEmailText.js';
import { isBuycoffeeNewsletter } from './_lib/coffeeNewsletter.js';
import { getServiceAccountAccessToken } from './_lib/googleServiceAccountAuth.js';
import { issueCoffeeCode, readCoffeeRows, recentCodeFor } from './_lib/coffeeIssue.js';

// Ile dni wstecz przeglądamy „Wszystkie wiadomości”. Starsze nieprzeczytane maile od Buycoffee nie są ruszane
// (żeby po zmianie z 15.12.2026 nie wydać kodów za dawne, dawno załatwione wpłaty).
const LOOKBACK_DAYS = 3;

async function sendEmail(transporter, { to, subject, text }) {
    await transporter.sendMail({ from: process.env.GMAIL_ADDRESS, to, subject, text });
}

export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

    // Prosta ochrona, żeby tylko nasz harmonogram GitHub Actions mógł to wywołać.
    if (req.headers.authorization !== `Bearer ${process.env.COFFEE_CHECK_SECRET}`) {
        return res.status(401).json({ error: 'Unauthorized' });
    }

    const results = { checked: 0, processed: 0, unrecognized: 0, newsletters: 0, errors: [] };
    let client;

    try {
        // WAŻNE: cała konfiguracja (nie tylko sama praca z pocztą/arkuszem) jest wewnątrz try/catch -
        // wcześniej JSON.parse klucza konta usługi był POZA blokiem try, więc zły/uszkodzony klucz
        // powodował twardą awarię funkcji (nieczytelne "FUNCTION_INVOCATION_FAILED" od Vercela)
        // zamiast zrozumiałego komunikatu błędu w odpowiedzi JSON.
        for (const key of ['GMAIL_ADDRESS', 'GMAIL_APP_PASSWORD', 'GOOGLE_SERVICE_ACCOUNT_KEY', 'SHEETS_SPREADSHEET_ID']) {
            if (!process.env[key]) throw new Error(`Brak zmiennej środowiskowej ${key} na Vercelu.`);
        }

        let serviceAccountCredentials;
        try {
            serviceAccountCredentials = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_KEY);
        } catch (e) {
            throw new Error(`GOOGLE_SERVICE_ACCOUNT_KEY nie jest poprawnym JSON-em (${e.message}). Sprawdź, czy cała zawartość pliku .json została wklejona bez zmian.`);
        }

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: { user: process.env.GMAIL_ADDRESS, pass: process.env.GMAIL_APP_PASSWORD }
        });

        const sheetsAccessToken = await getServiceAccountAccessToken(
            serviceAccountCredentials,
            'https://www.googleapis.com/auth/spreadsheets'
        );

        client = new ImapFlow({
            host: 'imap.gmail.com',
            port: 993,
            secure: true,
            auth: { user: process.env.GMAIL_ADDRESS, pass: process.env.GMAIL_APP_PASSWORD },
            logger: false
        });

        await client.connect();

        // WAŻNE: przeszukujemy ZARÓWNO Odebrane (\Inbox) JAK I Spam (\Junk), a nie samo INBOX.
        // Powód: prawdziwa awaria z 20.08.2026 - płatność przyszła, ale mail trafił do Spamu
        // (pierwsza wiadomość od tego nadawcy), więc INBOX-only wyszukiwanie zwracało "checked:0" bez
        // żadnego błędu - a mechanizm ratunkowy (alert mailowy) uruchamia się tylko gdy wiadomość
        // ZOSTANIE znaleziona, ale nie da się jej rozpoznać, więc ta luka przechodziła bezgłośnie.
        // „Wszystkie wiadomości” (\All) w Gmailu WYKLUCZA Spam i Kosz – sam by więc tej luki nie zamknął,
        // dlatego Spam (\Junk) przeglądamy zawsze osobno.
        //
        // Nazwy tych folderów po stronie IMAP bywają zależne od języka interfejsu konta Gmail (np.
        // polski: "[Gmail]/Spam" vs angielski: "[Gmail]/Spam" - zwykle to samo, ale dla pewności i
        // tak wyszukujemy po prawdziwej roli folderu (atrybuty specjalne \All / \Inbox i \Junk), nie po
        // nazwie, żeby nie zgadywać.
        // OD 15.12.2026: „Wszystkie wiadomości” (\All) zamiast samych Odebranych. Realny przypadek: wpłata Alicji
        // (15.12.2026) w ogóle nie trafiła do przetwarzania – mail nie leżał nieprzeczytany w Odebranych
        // (zarchiwizowany / pod etykietą), a „checked: 0” nie dawało żadnego alarmu. \All obejmuje Odebrane,
        // archiwum i etykiety, ale NIE obejmuje Spamu – dlatego dalej szukamy też w \Junk. Gdy konto nie ma
        // \All (inne ustawienia IMAP), wracamy do \Inbox. Okno LOOKBACK_DAYS + bezpiecznik recentCodeFor
        // pilnują, żeby nikt nie dostał kodu dwa razy.
        const mailboxes = await client.list();
        const allBox = mailboxes.find(mb => mb.specialUse === '\\All');
        const mainBox = allBox || mailboxes.find(mb => mb.specialUse === '\\Inbox');
        const targetBoxes = [mainBox, mailboxes.find(mb => mb.specialUse === '\\Junk')].filter(Boolean);
        if (!mainBox) {
            throw new Error('Nie znaleziono folderów Wszystkie/Odebrane (\\All, \\Inbox) na koncie Gmail - sprawdź konfigurację IMAP.');
        }
        const since = new Date(Date.now() - LOOKBACK_DAYS * 24 * 60 * 60 * 1000);
        let sheetRows = null; // wczytywane raz, dopiero przy pierwszej rozpoznanej wpłacie

        for (const box of targetBoxes) {
            const lock = await client.getMailboxLock(box.path);
            try {
                // Nieprzeczytane maile od Buycoffee - "nieprzeczytane" pełni tu rolę "jeszcze nieprzetworzone".
                const uids = await client.search({ seen: false, from: 'buycoffee.to', since });
                results.checked += uids.length;

                for (const uid of uids) {
                    try {
                        const message = await client.fetchOne(uid, { source: true });
                        const text = extractEmailText(message.source);
                        const parsed = parseCoffeePayment(text);

                        if (!parsed.ok && isBuycoffeeNewsletter(message.source, text)) {
                            // Newsletter/marketing Buycoffee (GetResponse) bez śladu wpłaty – bez alertu
                            // (od 12.12.2026; wcześniej każdy newsletter dawał „Nierozpoznaną wiadomość”).
                            results.newsletters++;
                        } else if (!parsed.ok) {
                            results.unrecognized++;
                            await sendEmail(transporter, {
                                to: process.env.GMAIL_ADDRESS,
                                subject: '⚠️ Nierozpoznana wiadomość od Buycoffee',
                                text: `Powód: ${parsed.reason}\nFolder: ${box.path}\n\nSUROWY TEKST (pierwsze 2000 znaków):\n${text.slice(0, 2000)}`
                            });
                        } else {
                            // Drobna kawa = 30 dni (kod KAWA-, weryfikacja w Make; do 21.12.2026 7 dni); od 49 zł = 12 miesięcy
                            // (kod ROK-, weryfikacja w api/verify-code.js bezpośrednio z arkusza).
                            if (!sheetRows) sheetRows = await readCoffeeRows(sheetsAccessToken, process.env.SHEETS_SPREADSHEET_ID);
                            const duplicate = recentCodeFor(sheetRows, parsed.payerEmail);
                            if (duplicate) {
                                // Ta osoba dostała już kod w ostatnich 48 h (np. wydany ręcznie z panelu) – nie wysyłamy drugiego.
                                results.duplicates = (results.duplicates || 0) + 1;
                                await sendEmail(transporter, {
                                    to: process.env.GMAIL_ADDRESS,
                                    subject: `ℹ️ Wpłata pominięta – kod już wydany (${duplicate[0]})`,
                                    text: `Mail z Buycoffee: ${parsed.payerName} (${parsed.payerEmail}), ${parsed.amount} zł.\n\nTa osoba ma już kod ${duplicate[0]} z ${duplicate[5]}, więc automat NIE wysłał drugiego.\nJeśli to naprawdę druga wpłata, wydaj kod ręcznie w panelu (eduboxpro.pl/panel-materialy.html → „Wydaj kod PRO ręcznie”).`
                                });
                            } else {
                                const issued = await issueCoffeeCode({
                                    transporter,
                                    accessToken: sheetsAccessToken,
                                    spreadsheetId: process.env.SHEETS_SPREADSHEET_ID,
                                    ownerEmail: process.env.GMAIL_ADDRESS,
                                    payerEmail: parsed.payerEmail,
                                    payerName: parsed.payerName,
                                    amount: parsed.amount,
                                    source: 'automat'
                                });
                                sheetRows.push([issued.code, parsed.payerEmail, parsed.payerName, parsed.amount, 'unused', new Date().toISOString()]);
                                results.processed++;
                                if (issued.confirmError) {
                                    results.errors.push({ uid, folder: box.path, message: `Kod wysłany, ale potwierdzenie dla właściciela nie wyszło: ${issued.confirmError}` });
                                }
                            }
                        }

                        // Oznacz jako przeczytane NIEZALEŻNIE od wyniku, żeby nie przetwarzać ponownie.
                        await client.messageFlagsAdd(uid, ['\\Seen']);
                    } catch (itemError) {
                        results.errors.push({ uid, folder: box.path, message: itemError.message });
                        // Alert o pojedynczym błędzie, żeby nie został niezauważony w logach.
                        try {
                            await sendEmail(transporter, {
                                to: process.env.GMAIL_ADDRESS,
                                subject: '🔴 Błąd przetwarzania wpłaty kawa',
                                text: `Nie udało się przetworzyć wiadomości (uid ${uid}, folder ${box.path}):\n${itemError.message}`
                            });
                        } catch (alertError) {
                            results.errors.push({ uid, folder: box.path, message: `Dodatkowo nie udało się wysłać alertu: ${alertError.message}` });
                        }
                    }
                }
            } finally {
                lock.release();
            }
        }

        await client.logout();
        res.status(200).json(results);
    } catch (error) {
        console.error('Błąd coffee-check:', error);
        // "client" może nie istnieć, jeśli błąd wystąpił wcześniej (np. brak zmiennej środowiskowej,
        // zanim zdążyliśmy w ogóle utworzyć połączenie IMAP).
        if (client) {
            try { await client.logout(); } catch (e) { /* połączenie mogło już nie istnieć */ }
        }
        res.status(500).json({ error: error.message, ...results });
    }
}
