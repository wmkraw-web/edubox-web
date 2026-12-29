// Testy Teczki podopiecznych (bez sieci): szyfrowanie, terminy i – najważniejsze – że do AI nie trafia
// żadna dana identyfikująca dziecko. Uruchom: npm run podopieczni:check
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ROOT = path.join(__dirname, '..');
const P = require(path.join(ROOT, 'podopieczni-core.js'));

const sandbox = { window: {}, globalThis: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'asystent-dokumenty.js'), 'utf8'), sandbox, { filename: 'asystent-dokumenty.js' });
const AD = sandbox.window.EduAsystentDocs;
const sosSandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'sos-porady.js'), 'utf8'), sosSandbox, { filename: 'sos-porady.js' });
const SOS = sosSandbox.window.EduSosPrompts;

let ok = 0, fail = 0;
const tests = [];
const test = (name, fn) => tests.push([name, fn]);
const assert = (cond, msg) => { if (!cond) throw new Error(msg || 'warunek niespełniony'); };

const NOW = Date.parse('2026-10-21T10:00:00Z');
const kasia = Object.assign(P.newChild(), {
  imie: 'Katarzyna', nazwisko: 'Kowalska', zdrobnienie: 'Kasia, Kasieńka', plec: 'k', dataUr: '2021-03-15', grupa: 'Motylki',
  programy: ['ks', 'zazyciem'], orzeczenie: 'autyzm',
  rozpoznanie: 'Kasia ma orzeczenie ze względu na autyzm, nie mówi, komunikuje się gestem.',
  mocneStrony: 'Kasi bardzo pomaga plan dnia, lubi muzykę. PESEL 21231512345 w teczce.',
  trudnosci: 'Kasię niepokoją zmiany, przy hałasie Kowalska zatyka uszy.',
  zalecenia: 'Zalecenia z orzeczenia nr 123/2025 dla Katarzyny Kowalskiej ur. 15.03.2021: AAC, TUS.',
  dokumenty: [
    { id: 'd1', rodzaj: 'orzeczenie', numer: '123/2025', wydany: '2025-05-10', wazneDo: '2026-11-30', poradnia: 'PPP nr 3 w Łodzi' },
    { id: 'd2', rodzaj: 'opinia_wwrd', numer: 'W/45/2024', wydany: '2024-09-01', wazneDo: '2026-08-31', poradnia: 'PPP nr 3 w Łodzi' }
  ],
  terminy: [{ id: 't1', co: 'Ewaluacja IPET', data: '2027-03-01', zrobione: false }, { id: 't2', co: 'Zespół', data: '2026-10-01', zrobione: true }],
  notatki: [{ id: 'n1', data: '2026-10-20', tekst: 'Kasieńka sama pokazała obrazek „pić” przy śniadaniu.' }]
});

// ---------- szyfrowanie ----------
test('sejf: zapis i odczyt tym samym hasłem', async () => {
  const s = await P.createSession('dobre-haslo-123');
  const blob = await P.seal({ children: [kasia] }, s);
  const back = await P.open(blob, 'dobre-haslo-123');
  assert(back.data.children[0].imie === 'Katarzyna', 'dane po odszyfrowaniu się nie zgadzają');
});
test('sejf: złe hasło nie otwiera danych', async () => {
  const s = await P.createSession('dobre-haslo-123');
  const blob = await P.seal({ children: [kasia] }, s);
  let msg = '';
  try { await P.open(blob, 'zle-haslo-123'); } catch (e) { msg = e.message; }
  assert(msg === 'Nieprawidłowe hasło.', 'złe hasło powinno dać „Nieprawidłowe hasło.”, a dało: ' + msg);
});
test('sejf: w zapisanym pliku nie ma jawnego tekstu', async () => {
  const s = await P.createSession('dobre-haslo-123');
  const raw = JSON.stringify(await P.seal({ children: [kasia] }, s));
  ['Katarzyna', 'Kowalska', 'autyzm', '21231512345', 'Motylki'].forEach(w => assert(!raw.includes(w), 'jawny tekst w sejfie: ' + w));
});
test('sejf: każdy zapis ma nowy wektor IV (ta sama treść ≠ ten sam szyfrogram)', async () => {
  const s = await P.createSession('dobre-haslo-123');
  const a = await P.seal({ x: 1 }, s), b = await P.seal({ x: 1 }, s);
  assert(a.iv !== b.iv && a.ct !== b.ct, 'powtórzony IV');
});
test('sejf: za krótkie hasło odrzucone', async () => {
  let msg = '';
  try { await P.createSession('krotkie'); } catch (e) { msg = e.message; }
  assert(/8 znaków/.test(msg), 'brak odrzucenia krótkiego hasła');
});
test('sejf: plik obcej aplikacji odrzucony', async () => {
  let msg = '';
  try { await P.open({ foo: 1 }, 'dobre-haslo-123'); } catch (e) { msg = e.message; }
  assert(/nie jest plik/.test(msg), msg);
});
test('migrate uzupełnia brakujące pola starszych zapisów', () => {
  const m = P.migrate({ children: [{ id: 'x', imie: 'Ala' }] });
  assert(Array.isArray(m.children[0].notatki) && Array.isArray(m.children[0].dokumenty) && m.settings.oddzial === 'specjalny');
});

test('dwa hasła: każde otwiera te same dane, złe nie otwiera', async () => {
  let s = await P.createSession('haslo-zony-123', 'Ania');
  s = await P.addPassword(s, 'haslo-witolda-123', 'Witold');
  const blob = await P.seal({ children: [kasia] }, s);
  const a = await P.open(blob, 'haslo-zony-123');
  const w = await P.open(blob, 'haslo-witolda-123');
  assert(a.data.children[0].imie === 'Katarzyna' && w.data.children[0].imie === 'Katarzyna', 'dane różne po dwóch hasłach');
  assert(P.slotLabel(a.session) === 'Ania' && P.slotLabel(w.session) === 'Witold', 'zła etykieta hasła');
  let msg = ''; try { await P.open(blob, 'zupelnie-inne-1'); } catch (e) { msg = e.message; }
  assert(msg === 'Nieprawidłowe hasło.', msg);
});
test('zapomniane hasło: drugim otwieramy i ustawiamy nowe pierwsze', async () => {
  let s = await P.createSession('haslo-zony-123', 'Ania');
  s = await P.addPassword(s, 'haslo-witolda-123', 'Witold');
  const blob = await P.seal({ x: 1 }, s);
  const byW = await P.open(blob, 'haslo-witolda-123');
  const ania = byW.session.slots.find(x => x.label === 'Ania');
  const s2 = await P.changePassword(byW.session, ania.id, 'nowe-haslo-zony');
  const blob2 = await P.seal({ x: 2 }, s2);
  assert((await P.open(blob2, 'nowe-haslo-zony')).data.x === 2, 'nowe hasło nie działa');
  let msg = ''; try { await P.open(blob2, 'haslo-zony-123'); } catch (e) { msg = e.message; }
  assert(msg === 'Nieprawidłowe hasło.', 'stare hasło nadal działa');
  assert((await P.open(blob2, 'haslo-witolda-123')).data.x === 2, 'hasło zapasowe przestało działać');
});
test('usuwanie hasła: nie jedynego i nie tego, którym otwarto', async () => {
  let s = await P.createSession('haslo-zony-123', 'Ania');
  let msg = ''; try { P.removePassword(s, s.slots[0].id); } catch (e) { msg = e.message; }
  assert(/jedyne/.test(msg), msg);
  s = await P.addPassword(s, 'haslo-witolda-123', 'Witold');
  msg = ''; try { P.removePassword(s, s.openedWith); } catch (e) { msg = e.message; }
  assert(/właśnie otwarto/.test(msg), msg);
  const s2 = P.removePassword(s, s.slots[1].id);
  const blob = await P.seal({ x: 1 }, s2);
  msg = ''; try { await P.open(blob, 'haslo-witolda-123'); } catch (e) { msg = e.message; }
  assert(msg === 'Nieprawidłowe hasło.', 'usunięte hasło nadal otwiera');
});
test('sejf w wersji 1 (pierwsze wdrożenie) otwiera się i przechodzi na wersję 2', async () => {
  const subtle = globalThis.crypto.subtle;
  const salt = globalThis.crypto.getRandomValues(new Uint8Array(16)), iv = globalThis.crypto.getRandomValues(new Uint8Array(12));
  const base = await subtle.importKey('raw', new TextEncoder().encode('stare-haslo-1'), 'PBKDF2', false, ['deriveKey']);
  const key = await subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 1000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
  const ct = await subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify({ children: [{ imie: 'Ala' }] })));
  const v1 = { v: 1, app: 'edubox-podopieczni', iter: 1000, salt: P.toB64(salt), iv: P.toB64(iv), ct: P.toB64(new Uint8Array(ct)) };
  const r = await P.open(v1, 'stare-haslo-1');
  assert(r.migrated && r.data.children[0].imie === 'Ala', 'migracja v1 nie działa');
  const v2 = await P.seal(r.data, r.session);
  assert(v2.v === 2 && (await P.open(v2, 'stare-haslo-1')).data.children[0].imie === 'Ala', 'po migracji hasło nie działa');
});

// ---------- wczytane dokumenty ----------
const ORZ = `Poradnia Psychologiczno-Pedagogiczna nr 3 w Łodzi
ul. Piotrkowska 100, 90-001 Łódź, tel. 42 123 45 67
Łódź, dnia 10 maja 2025 r.

ORZECZENIE nr 123/2025
o potrzebie kształcenia specjalnego

Zespół Orzekający działający w Poradni Psychologiczno-Pedagogicznej nr 3 w Łodzi
Imię (imiona) i nazwisko dziecka: Katarzyna Anna Kowalska
Data i miejsce urodzenia: 15.03.2021 r., Łódź
Numer PESEL: 21231512348
Adres zamieszkania:
ul. Słoneczna 5/12, 91-200 Łódź
Imiona i nazwiska rodziców: Anna i Jan Kowalscy
e-mail: kowalscy@example.com

stwierdza potrzebę kształcenia specjalnego ze względu na autyzm, w tym zespół Aspergera
na okres wychowania przedszkolnego do 31.08.2027

UZASADNIENIE
Kasia komunikuje się gestem, nie używa mowy czynnej. Katarzyna dobrze reaguje na stały plan dnia.
Zalecenia: zajęcia rewalidacyjne 2 razy w tygodniu, AAC, terapia integracji sensorycznej, współpraca z rodzicami.`;

test('PESEL: suma kontrolna i data urodzenia (lata 2000+)', () => {
  assert(P.peselValid('21231512348') && !P.peselValid('21231512345'), 'walidacja PESEL');
  assert(P.birthFromPesel('21231512348') === '2021-03-15', P.birthFromPesel('21231512348'));
});
test('orzeczenie: rozpoznane dane z nagłówka (bez AI)', () => {
  const id = P.extractIdentity(ORZ);
  const exp = { imie: 'Katarzyna Anna', nazwisko: 'Kowalska', pesel: '21231512348', dataUr: '2021-03-15', numer: '123/2025', wydany: '2025-05-10', wazneDo: '2027-08-31', rodzaj: 'orzeczenie', orzeczenie: 'autyzm' };
  Object.entries(exp).forEach(([k, v]) => assert(id[k] === v, `${k}: „${id[k]}” zamiast „${v}”`));
  assert(/Poradnia Psychologiczno-Pedagogiczna nr 3/.test(id.poradnia), 'poradnia: ' + id.poradnia);
});
test('opinia WWRD i „nazwisko i imię” w odwrotnej kolejności', () => {
  const t = 'OPINIA nr W/45/2024\no potrzebie wczesnego wspomagania rozwoju dziecka\nNazwisko i imię dziecka: Nowak Ola\nna okres roku szkolnego 2025/2026';
  const id = P.extractIdentity(t);
  assert(id.rodzaj === 'opinia_wwrd' && id.imie === 'Ola' && id.nazwisko === 'Nowak' && id.wazneDo === '2026-08-31', JSON.stringify(id));
});
const docChild = Object.assign(P.newChild(), { imie: 'Katarzyna Anna', nazwisko: 'Kowalska', zdrobnienie: 'Kasia', dataUr: '2021-03-15', dokumenty: [{ numer: '123/2025', poradnia: 'Poradnia Psychologiczno-Pedagogiczna nr 3 w Łodzi', tekst: ORZ, rodzaj: 'orzeczenie' }] });
const DOC_SENSITIVE = ['Katarzyn', 'Kowalsk', 'Kasia', '21231512348', '15.03.2021', '123/2025', 'Piotrkowska', 'Słoneczna', '90-001', '91-200', '42 123', 'kowalscy@', 'Anna i Jan', 'Łodzi', 'Łódź'];
test('anonimizacja dokumentu: znikają imiona, PESEL, adresy, telefon, e-mail, rodzice, poradnia, miejscowość', () => {
  const t = P.anonymizeDocText(ORZ, docChild);
  DOC_SENSITIVE.forEach(w => assert(!t.includes(w), `zostało „${w}”:\n${t}`));
  ['autyzm', 'komunikuje się gestem', 'zajęcia rewalidacyjne 2 razy w tygodniu', 'AAC', 'współpraca z rodzicami'].forEach(w => assert(t.includes(w), `zniknęła treść merytoryczna „${w}”`));
});
test('zapytanie „wyciągnij opis do karty” bez danych osobowych', () => {
  const p = P.cardExtractionPrompts(P.anonymizeDocText(ORZ, docChild), 'orzeczenie', AD.ORZECZENIA);
  DOC_SENSITIVE.forEach(w => assert(!p.prompt.includes(w), 'wyciekło do AI: ' + w));
  assert(P.leaks(p.prompt, docChild).length === 0, 'leaks(): ' + P.leaks(p.prompt, docChild));
});
test('odpowiedź AI → pola karty (walidacja rodzaju i orzeczenia)', () => {
  const c = P.parseCardJson('Proszę: {"rodzaj":"orzeczenie","orzeczenie":"autyzm","funkcjonowanie":["komunikuje się gestem","nie mówi"],"mocneStrony":"plan dnia","trudnosci":"","zalecenia":"AAC\\nTUS","okresWaznosci":"do 31.08.2027"}', AD.ORZECZENIA);
  assert(c.rodzaj === 'orzeczenie' && c.orzeczenie === 'autyzm' && c.rozpoznanie === 'komunikuje się gestem\nnie mówi' && c.zalecenia === 'AAC\nTUS', JSON.stringify(c));
  const bad = P.parseCardJson('{"rodzaj":"cokolwiek","orzeczenie":"xyz"}', AD.ORZECZENIA);
  assert(bad.rodzaj === '' && bad.orzeczenie === '', 'nieznane wartości powinny być puste');
});
test('dopisywanie do karty: bez dubli, zastąp, pomiń', () => {
  assert(P.mergeField('AAC', 'TUS', 'dopisz') === 'AAC\nTUS');
  assert(P.mergeField('AAC, TUS', 'TUS', 'dopisz') === 'AAC, TUS');
  assert(P.mergeField('AAC', 'TUS', 'zastap') === 'TUS' && P.mergeField('AAC', 'TUS', 'pomin') === 'AAC' && P.mergeField('', 'TUS', 'pomin') === '');
});
test('dokumenty dziecka jako materiał do IPET – treść jest, danych osobowych nie ma', () => {
  const prompt = AD.buildUserPrompt(P.aiInput(docChild, { docType: 'ipet', now: NOW }));
  assert(prompt.includes('TREŚĆ DOKUMENTÓW DZIECKA') && prompt.includes('terapia integracji sensorycznej'), 'brak treści dokumentu w zapytaniu');
  DOC_SENSITIVE.forEach(w => assert(!prompt.includes(w), 'wyciekło do AI: ' + w));
  const without = AD.buildUserPrompt(P.aiInput(docChild, { docType: 'ipet', withDocs: false, now: NOW }));
  assert(!without.includes('TREŚĆ DOKUMENTÓW'), 'withDocs:false nie działa');
});

// ---------- wiek i terminy ----------
test('wiek liczony z daty urodzenia (przed i po urodzinach)', () => {
  assert(P.ageYears('2021-03-15', NOW) === 5, 'po urodzinach');
  assert(P.ageYears('2021-12-01', NOW) === 4, 'przed urodzinami');
  assert(P.ageYears('15.03.2021', NOW) === 5, 'format polski');
  assert(P.ageYears('', NOW) === '' && P.ageYears('bzdura', NOW) === '', 'brak daty');
});
test('terminy: orzeczenie za 40 dni = „wkrótce”, opinia po terminie, zrobione pominięte', () => {
  const d = P.deadlines(kasia, NOW);
  assert(d.length === 3, 'liczba terminów: ' + d.length);
  assert(d[0].status === 'po terminie' && /Opinia o potrzebie/.test(d[0].label), 'opinia WWRD powinna być po terminie');
  assert(d[1].status === 'wkrótce' && d[1].days === 40, 'orzeczenie: ' + JSON.stringify(d[1]));
  assert(d[2].status === 'ok', 'ewaluacja w marcu = ok');
});
test('alerty na ekranie głównym: tylko pilne, z imieniem (lokalnie)', () => {
  const a = P.alerts([kasia], NOW);
  assert(a.length === 2 && a[0].name === 'Katarzyna Kowalska');
});

// ---------- anonimizacja ----------
test('scrub: imię, zdrobnienie i nazwisko w odmianie → [imię]', () => {
  const t = P.scrub('Kasi, Kasię, Kasią, Kasieńka, Katarzyny, Kowalskiej, Kowalską pomaga plan.', kasia);
  assert(!/Kas|Katarzyn|Kowalsk/.test(t), t);
  assert(/pomaga plan/.test(t), 'zjadło zwykłe słowa: ' + t);
});
test('scrub: zwykłe słowa zostają (kasza, kot, kawa)', () => {
  const t = P.scrub('Je kaszę, głaszcze kota i pije kakao.', kasia);
  assert(t === 'Je kaszę, głaszcze kota i pije kakao.', t);
});
test('scrub: PESEL i data urodzenia znikają', () => {
  const t = P.scrub('PESEL 21231512345, ur. 15.03.2021 (2021-03-15).', kasia);
  assert(!/21231512345|15\.03\.2021|2021-03-15/.test(t), t);
});
test('scrub: numery dokumentów, poradnia i grupa z karty dziecka znikają', () => {
  const t = P.scrub('Wg orzeczenia nr 123/2025 z PPP nr 3 w Łodzi (opinia numer W/45/2024), grupa Motylki, sala nr 7.', kasia);
  assert(!/123\/2025|W\/45\/2024|PPP nr 3|Łodzi|Motylki/.test(t), t);
  assert(/sala nr \[numer\]/.test(t), 'zapis „nr 7” → „nr [numer]”: ' + t);
});
test('scrub: „Katarzyny Kowalskiej” → jedno [imię], nie dwa', () => {
  const t = P.scrub('dla Katarzyny Kowalskiej: AAC.', kasia);
  assert(t === 'dla [imię]: AAC.', t);
});
test('scrub: zwykłe liczby bez „nr” zostają (5 lat, 3 razy dziennie)', () => {
  const t = P.scrub('Ma 5 lat, ćwiczy 3 razy dziennie po 10 minut.', kasia);
  assert(t === 'Ma 5 lat, ćwiczy 3 razy dziennie po 10 minut.', t);
});
test('scrub: popularne zdrobnienia działają bez wpisywania (Katarzyna → Kasia, Jan → Jaś, Janek)', () => {
  const c = Object.assign(P.newChild(), { imie: 'Katarzyna', nazwisko: 'Kowalska' });
  const t = P.scrub('Kasia i Kasieńka; Kasi pomaga plan.', c);
  assert(!/Kas/.test(t), t);
  const j = Object.assign(P.newChild(), { imie: 'Jan', nazwisko: 'Wiśniewski' });
  const u = P.scrub('Jaś, Jasiowi, Janek, Jankiem; jabłko i jasno.', j);
  assert(!/Ja[sśn]/.test(u.replace('jasno', '')) && /jabłko i jasno/.test(u), u);
});
test('scrub: „Ala” nie zjada słowa „ale”', () => {
  const a = Object.assign(P.newChild(), { imie: 'Alicja', nazwisko: 'Nowak' });
  const t = P.scrub('Ala ma kota, ale Ali nie ma. Alusia lubi alejki.', a);
  assert(t === '[imię] ma kota, ale [imię] nie ma. [imię] lubi alejki.', t);
});
test('scrub: krótkie imiona (Ola → Oli, Olą)', () => {
  const ola = Object.assign(P.newChild(), { imie: 'Ola', nazwisko: 'Nowak' });
  const t = P.scrub('Oli pomaga, z Olą ćwiczymy, Nowakowie przyszli.', ola);
  assert(!/Ola|Oli|Olą|Nowak/.test(t), t);
});

const SENSITIVE = ['Katarzyn', 'Kowalsk', 'Kasi', 'Kasie', 'Kasię', 'Kasią', 'Motylki', '21231512345', '15.03.2021', '2021-03-15', '123/2025', 'W/45/2024', 'PPP nr 3', 'Łodzi'];
const noSensitive = (txt, where) => SENSITIVE.forEach(w => assert(!txt.includes(w), `${where}: wyciekło „${w}”`));

test('aiInput (IPET): bez tożsamości, numerów, poradni i grupy; wiek i płeć są', () => {
  const x = P.aiInput(kasia, { docType: 'ipet', now: NOW });
  noSensitive(JSON.stringify(x), 'aiInput');
  assert(x.etap === 'przedszkole' && x.oddzial === 'specjalny' && x.plec === 'uczennica' && x.orzeczenie === 'autyzm');
  assert(/Wiek: 5 lat/.test(x.diagnoza), x.diagnoza);
  assert(/pokazała obrazek/.test(x.files), 'notatki powinny trafić jako materiał źródłowy');
});
test('pełne zapytanie do AI (EduAsystentDocs.buildUserPrompt) – IPET, WOPFU, opinia', () => {
  ['ipet', 'wopfu', 'opinia', 'gotowosc', 'notatka'].forEach(docType => {
    const prompt = AD.buildUserPrompt(P.aiInput(kasia, { docType, now: NOW }));
    noSensitive(prompt, docType);
    assert(P.leaks(prompt, kasia).length === 0, docType + ': leaks() = ' + P.leaks(prompt, kasia));
  });
});
test('pełne zapytanie do AI – wszystkie dokumenty WWRD', () => {
  AD.WWRD_DOC_TYPES.forEach(t => {
    const prompt = AD.buildUserPrompt(P.aiInput(kasia, { module: 'wwrd', docType: t.id, cel: 'Kasia: wskazywanie obrazków', now: NOW }));
    noSensitive(prompt, t.id);
    assert(/WIEK DZIECKA: 5 lat/.test(prompt), t.id + ': brak wieku');
  });
});
test('pytanie o radę (EduSosPrompts) bez tożsamości', () => {
  const p = SOS.buildSosPrompts('zachowanie', P.adviceText(kasia, 'Co zrobić, gdy Kasia krzyczy przy myciu rąk?'), { place: 'przedszkole' });
  noSensitive(p.prompt + p.system, 'porada');
});
test('leaks() łapie pozostawione imię', () => {
  assert(P.leaks('Kasia płacze', kasia).length > 0 && P.leaks('[imię] płacze', kasia).length === 0);
});

// ---------- etap 1 (29.12.2026): inne osoby, zapis bez konfliktów, szkice, kopia ----------
const zosia = Object.assign(P.newChild(), { id: 'z', imie: 'Zofia', nazwisko: 'Testowa', dataUr: '2021-03-05' });
test('scrub: inne osoby (mama, kolega, specjalista) → [osoba], także w odmianie', () => {
  const t = P.scrub('Zosi pomógł kolega Tymek. Mama Marzena dzwoniła. Psycholog mgr Janina Wzorcowa. Bawi się z Anią i Pawłem Kowalskim. Pani Nowickiej nie było. dr J. Kos bada.', zosia);
  ['Tym', 'Marzen', 'Janin', 'Wzorc', 'Ani', 'Paw', 'Kowal', 'Nowic', 'Kos', 'Zosi'].forEach(w => assert(!t.includes(w), `zostało „${w}”: ${t}`));
  assert(P.leaks(t, zosia).length === 0, 'leaks: ' + P.leaks(t, zosia));
});
test('scrub: zwykłe zdania i nazwy metod zostają nietknięte', () => {
  ['Ani razu nie płakała. Idą na spacer. Martwi się hałasem. Misia przytula.', 'Metoda Weroniki Sherborne, zespół Aspergera, Dobry Start, Integracja Sensoryczna.',
    'Dzwoniła mama. Dziecko spało. Nauczyciel Przedszkola Miejskiego.', 'Układa 100 200 klocków, godz. 10:30, 3 razy dziennie.']
    .forEach(s => assert(P.scrub(s, zosia) === s, P.scrub(s, zosia)));
});
test('scrub: data urodzenia słownie i skrótem, miejscowość, ulica, telefon', () => {
  const t = P.scrub('Urodzona 5 marca 2021 r. w Zabrzu przy Szpitalnej 7. Ur. 5.3.21, w marcu 2021. Mieszka w Gliwicach, ul. Długa 5/2, tel. 600 700 800.', zosia);
  ['5 marca', 'marcu 2021', '5.3.21', 'Zabrz', 'Szpitalnej', 'Gliwic', 'Długa', '600 700'].forEach(w => assert(!t.includes(w), `zostało „${w}”: ${t}`));
  assert(P.leaks('ur. 5 marca 2021', zosia).length > 0, 'leaks() nie widzi daty słownie');
  assert(P.scrub('Obserwacja z 5 marca 2026.', zosia).includes('5 marca 2026'), 'zjadło zwykłą datę');
});
test('scrub: inne dzieci z Teczki i lista „Zawsze ukrywaj”', () => {
  const c = P.withContext(zosia, { children: [zosia, { id: 'b', imie: 'Bogna', nazwisko: 'Wronka' }], settings: { ukryj: 'Kosmalska\nPrzedszkole Słoneczko' } });
  const t = P.scrub('Bogna i Wronki w Przedszkolu Słoneczko, Kosmalskiej nie było.', c);
  assert(!/Bogn|Wronk|Słonecz|Kosmal/.test(t), t);
  assert(P.leaks('Kosmalską', c).length && P.leaks('Bognę', c).length, 'leaks() nie zna listy');
  assert(!JSON.stringify(P.aiInput(Object.assign({}, c, { szkice: { obserwacja: { tekst: 'SZKIC-X' } } }), { docType: 'ipet' })).includes('SZKIC-X'), 'szkic poszedł do AI');
});

// Najprostsza atrapa IndexedDB: jedna baza, transakcja zatwierdzana po zakończeniu żądań, abort = brak zmian.
function fakeIdb() {
  const stores = {};
  const later = (fn) => setTimeout(fn, 0);
  return { open: () => {
    const r = {};
    later(() => {
      r.result = { objectStoreNames: { contains: n => n in stores }, createObjectStore: (n) => { stores[n] = new Map(); }, close() {}, transaction: (names) => {
        const tx = {}, work = {}; let pending = 0, dead = false;
        [].concat(names).forEach(n => { work[n] = new Map(stores[n]); });
        const fin = () => later(() => { if (!pending && !dead) { dead = true; Object.assign(stores, work); tx.oncomplete(); } });
        const req = (get) => { const q = {}; pending++; later(() => { q.result = get(); q.onsuccess(); pending--; fin(); }); return q; };
        tx.abort = () => { dead = true; later(() => tx.onabort()); };
        tx.objectStore = (n) => ({ get: k => req(() => work[n].get(k)), getAllKeys: () => req(() => [...work[n].keys()]), put(v, k) { work[n].set(k, v); fin(); }, delete(k) { work[n].delete(k); fin(); }, clear() { work[n].clear(); fin(); } });
        fin();
        return tx;
      } };
      if (r.onupgradeneeded) r.onupgradeneeded();
      r.onsuccess();
    });
    return r;
  } };
}
const withBrowser = async (fn) => {
  const ls = new Map();
  globalThis.indexedDB = fakeIdb();
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: k => ls.has(k) ? ls.get(k) : null, setItem: (k, v) => ls.set(k, v), removeItem: k => ls.delete(k) } });
  try { await fn(ls); } finally { delete globalThis.indexedDB; delete globalThis.localStorage; }
};
test('zapis: druga karta nie nadpisze nowszej wersji', () => withBrowser(async () => {
  const s = await P.createSession('dobre-haslo-123');
  const rev = await P.store.save(await P.seal({ x: 1 }, s), 0);
  await P.store.save(await P.seal({ x: 'karta B' }, s), rev);
  let e = {}; try { await P.store.save(await P.seal({ x: 'karta A' }, s), rev); } catch (x) { e = x; }
  assert(e.name === 'KonfliktTeczki', 'brak konfliktu: ' + e.message);
  assert((await P.open(await P.store.load(), 'dobre-haslo-123')).data.x === 'karta B', 'nowszy wpis przepadł');
}));
test('zapis: stary sejf z localStorage przechodzi do IndexedDB, jawnych danych nie przyjmuje', () => withBrowser(async (ls) => {
  const s = await P.createSession('dobre-haslo-123');
  ls.set(P.VAULT_KEY, JSON.stringify(await P.seal({ x: 'stare' }, s)));
  assert((await P.open(await P.store.load(), 'dobre-haslo-123')).data.x === 'stare' && !ls.has(P.VAULT_KEY), 'przeniesienie nie działa');
  assert((await P.store.load()).rev === 1, 'drugi odczyt powinien iść z bazy');
  let msg = ''; try { await P.store.save({ children: [zosia] }, null); } catch (x) { msg = x.message; }
  assert(/niezaszyfrowanych/.test(msg), 'przyjęło jawne dane');
}));
test('kopia: przypomina, gdy jej nie ma albo po 7 dniach ze zmianami', () => {
  const v = (ostatniaKopia, zmieniono) => ({ children: [{ zmieniono }], settings: { ostatniaKopia } });
  assert(!P.backupStatus({ children: [], settings: {} }, NOW).potrzebna, 'pusta Teczka');
  assert(P.backupStatus(v('', '2026-10-01T10:00:00Z'), NOW).potrzebna, 'brak kopii');
  assert(P.backupStatus(v('2026-10-10T10:00:00Z', '2026-10-15T10:00:00Z'), NOW).potrzebna, '11 dni ze zmianami');
  assert(!P.backupStatus(v('2026-10-10T10:00:00Z', '2026-10-09T10:00:00Z'), NOW).potrzebna, 'bez zmian nie nudzimy');
  assert(!P.backupStatus(v('2026-10-18T10:00:00Z', '2026-10-20T10:00:00Z'), NOW).potrzebna, '3 dni');
});

// ---------- etap 2 (29.12.2026): dziennik, cele, oryginały ----------
const dz = Object.assign(P.newChild(), { id: 'dz', imie: 'Zofia', nazwisko: 'Testowa',
  notatki: [{ id: '1', data: '2026-10-05', kat: 'komunikacja', tekst: 'Zosia pokazała łyżkę przy śniadaniu.' }, { id: '2', data: '2026-10-07', kat: 'rodzic', tekst: 'Mama mówi o rozwodzie.' }, { id: '3', data: '2026-09-01', tekst: 'Stary wpis bez kategorii.' }],
  cele: [{ id: 'g', tekst: 'Zosia myje ręce', kat: 'samodzielnosc', status: 'aktywny', oceny: [{ id: 'o2', data: '2026-10-06', poziom: 3, tekst: 'Zosi pomogła Marzena' }, { id: 'o1', data: '2026-09-06', poziom: 1, tekst: '' }] }],
  dokumenty: [{ id: 'd', rodzaj: 'opinia', wydany: '2026-10-01' }], wygenerowane: [{ id: 'w', data: '2026-10-08', label: 'IPET' }], terminy: [{ id: 't', co: 'Zespół', data: '2026-10-02', zrobione: true }, { id: 't2', co: 'Przyszły', data: '2027-01-01' }] });
test('dziennik: oś czasu łączy wszystko, najnowsze najpierw', () => {
  assert(P.timeline(dz).map(e => e.id).join() === 'w,2,o2,1,t,d,o1,3', P.timeline(dz).map(e => e.id).join());
});
test('dziennik: szukanie bez polskich znaków, kategoria, zakres dat', () => {
  assert(P.timeline(dz, { q: 'sniadaniu LYZKE' }).map(e => e.id).join() === '1', 'szukanie');
  assert(P.timeline(dz, { kat: 'samodzielnosc' }).map(e => e.id).join() === 'o2,o1', 'kategoria');
  assert(P.timeline(dz, { typ: 'wpis', od: '2026-10-01', do: '2026-10-06' }).map(e => e.id).join() === '1', 'zakres');
});
test('cele: postęp od pierwszej do ostatniej oceny, wklejona lista bez numerów', () => {
  const p = P.goalProgress(dz.cele[0]);
  assert(p.pierwsza.id === 'o1' && p.ostatnia.id === 'o2' && p.zmiana === 2, JSON.stringify(p));
  assert(P.parseGoals('1. Myje ręce\n\n- Mówi „pić”\n• 3 razy klaszcze').join('|') === 'Myje ręce|Mówi „pić”|3 razy klaszcze', P.parseGoals('1. Myje ręce\n\n- Mówi „pić”\n• 3 razy klaszcze').join('|'));
});
test('do AI: cele i kategorie tak, „Kontakt z rodzicem” i imiona nigdy', () => {
  ['ipet', 'wopfu'].forEach(docType => {
    const t = AD.buildUserPrompt(P.aiInput(dz, { docType }));
    assert(/\(Komunikacja\): \[imię\] pokazała/.test(t) && /CELE I POSTĘPY/.test(t) && /z podpowiedzią/.test(t), t);
    assert(!/rozwodzie|Zosi|Marzen/.test(t), 'wyciek: ' + t);
  });
  assert(!/CELE I POSTĘPY/.test(P.aiInput(dz, { docType: 'ipet', withGoals: false }).files), 'withGoals:false');
  const tylkoRodzic = Object.assign({}, dz, { notatki: [dz.notatki[1]] });
  assert(!/NOTATKI/.test(P.aiInput(tylkoRodzic, { docType: 'ipet' }).files), 'pusty dział notatek');
});
test('wpis dla grupy: tylko zaznaczone dzieci, dopisek tylko u jednego', () => {
  const v = P.migrate({ children: [{ id: 'a' }, { id: 'b' }, { id: 'c' }] });
  const r = P.addGroupEntry(v, { data: '2026-10-10', kat: 'relacje', tekst: 'Zabawa w kole', dopiski: { b: 'Prowadziła' }, dzieci: ['a', 'b'] });
  assert(r.children[0].notatki[0].tekst === 'Zabawa w kole' && r.children[1].notatki[0].tekst === 'Zabawa w kole\nProwadziła' && r.children[2].notatki.length === 0 && r.children[0].notatki[0].id !== r.children[1].notatki[0].id, JSON.stringify(r));
});
test('oryginał: zaszyfrowany, otwiera się bez zmian, podmiana id wykryta', async () => {
  const s = await P.createSession('dobre-haslo-123');
  const rec = await P.sealFile(new Blob(['Katarzyna Kowalska PDF']), s, 'plik1');
  assert(!(await rec.ct.text()).includes('Kowalska') && !JSON.stringify(rec).includes('Kowalska'), 'jawna treść');
  const back = await P.openFile(rec, s, 'application/pdf');
  assert(await back.text() === 'Katarzyna Kowalska PDF' && back.type === 'application/pdf');
  let m = ''; try { await P.openFile(Object.assign({}, rec, { id: 'plik2' }), s); } catch (e) { m = e.message; }
  assert(/uszkodzony/.test(m), 'podmieniony plik otwarty');
});
test('kopia z oryginałami: zapis i odczyt, urwana odrzucona, stara .json działa', async () => {
  const s = await P.createSession('dobre-haslo-123');
  const sealed = await P.seal({ children: [dz] }, s);
  const f1 = await P.sealFile(new Blob(['pierwszy']), s, 'p1'), f2 = await P.sealFile(new Blob(['drugi plik']), s, 'p2');
  const kopia = P.packBackup(sealed, [f1, f2]);
  assert(!/Zofia|Testowa/.test(await kopia.text()), 'jawne dane w kopii');
  const u = await P.unpackBackup(kopia);
  const o = await P.open(u.sealed, 'dobre-haslo-123');
  assert(o.data.children[0].imie === 'Zofia' && await (await P.openFile(u.files[1], o.session)).text() === 'drugi plik', 'odczyt');
  let m = ''; try { await P.unpackBackup(kopia.slice(0, kopia.size - 3)); } catch (e) { m = e.message; }
  assert(/niepełna/.test(m), 'urwana kopia: ' + m);
  assert((await P.unpackBackup(new Blob([JSON.stringify(sealed)]))).sealed.ct === sealed.ct, 'stara kopia');
  m = ''; try { await P.unpackBackup(new Blob(['byle co'])); } catch (e) { m = e.message; }
  assert(/nie jest kopia/.test(m), m);
});
test('pliki w bazie: wczytanie kopii podmienia całość, sprzątanie usuwa tylko osierocone', () => withBrowser(async () => {
  const s = await P.createSession('dobre-haslo-123');
  const f = async (id) => P.sealFile(new Blob([id]), s, id);
  await P.store.save(await P.seal({ x: 1 }, s), 0);
  await P.store.putFile(await f('stary'));
  assert(await P.store.replaceAll(await P.seal({ x: 2 }, s), [await f('n1'), await f('n2')]) === 2, 'rev');
  assert(!(await P.store.getFile('stary')) && (await P.store.getFiles(['n1', 'n2', 'brak'])).length === 2, 'podmiana');
  assert(await P.store.cleanFiles(['n1']) === 1 && await P.store.getFile('n1') && !(await P.store.getFile('n2')), 'sprzątanie');
  let m = ''; try { await P.store.putFile({ id: 'x', ct: 'jawne' }); } catch (e) { m = e.message; }
  assert(/niezaszyfrowanego/.test(m), 'przyjęło jawny plik');
  await P.store.clear();
  assert(!(await P.store.load()) && !(await P.store.getFile('n1')), 'usuwanie wszystkiego');
}));

// ---------- etap 3 (29.12.2026): dwa komputery, wybór źródeł ----------
// Udaje dwa komputery i jeden plik na pendrivie – dokładnie w tej kolejności co strona.
const kopiaJson = (x) => JSON.parse(JSON.stringify(x));
const komputer = (v) => ({ v: P.migrate(kopiaJson(v)), baza: null });
const pendrive = () => ({ plik: null });
function sync(k, p) {
  const r = P.syncMerge(k.baza, k.v, p.plik && P.migrate(kopiaJson(p.plik)));
  k.v = r.vault; p.plik = kopiaJson(P.forSync(k.v)); k.baza = kopiaJson(p.plik);
  return r;
}
const zPliku = (p) => ({ v: P.migrate(kopiaJson(p.plik)), baza: kopiaJson(p.plik) });
const bezWersji = (k) => Object.assign(P.forSync(k.v), { wersje: null });
const tesame = (k, w) => P.same(bezWersji(k), bezWersji(w));
const teraz = (n) => new Date(Date.UTC(2026, 11, 29, 8, n)).toISOString();
const startV = () => ({ children: [{ id: 'a', imie: 'Ala', nazwisko: 'Nowa', rozpoznanie: 'opis', programy: ['ks'], zmieniono: teraz(0), notatki: [{ id: 'n1', data: '2026-12-01', tekst: 'pierwszy' }], dokumenty: [{ id: 'd1', rodzaj: 'opinia' }] }, { id: 'b', imie: 'Bartek', zmieniono: teraz(0) }] });
const para = () => { const p = pendrive(), k = komputer(startV()); sync(k, p); return [k, zPliku(p), p]; };

test('dwa komputery: wpisy z obu stron są u obojga, skasowany wpis nie wraca', () => {
  const [k, w, p] = para();
  k.v.children[0].notatki.unshift({ id: 'n2', data: '2026-12-02', tekst: 'od Kasi' });
  w.v.children[0].notatki = [{ id: 'n3', data: '2026-12-03', tekst: 'od drugiej osoby' }];
  w.v.children = w.v.children.filter(c => c.id !== 'b');
  sync(k, p); sync(w, p); sync(k, p);
  assert(k.v.children.length === 1 && k.v.children[0].notatki.map(n => n.id).join() === 'n3,n2', JSON.stringify(k.v.children));
  assert(tesame(k, w) && !(k.v.konflikty || []).length, 'różne Teczki albo fałszywy konflikt');
});
test('dwa komputery: to samo pole zmienione tu i tu – nowsze zostaje, starsze widać w konfliktach', () => {
  const [k, w, p] = para();
  Object.assign(k.v.children[0], { rozpoznanie: 'opis Kasi', zmieniono: teraz(5) });
  Object.assign(w.v.children[0], { rozpoznanie: 'opis drugi', trudnosci: 'hałas', zmieniono: teraz(9) });
  sync(k, p); const r = sync(w, p); sync(k, p);
  assert(r.konflikty === 1 && k.v.children[0].rozpoznanie === 'opis drugi' && k.v.children[0].trudnosci === 'hałas', JSON.stringify(k.v));
  assert(k.v.konflikty[0].tekst === 'opis Kasi' && /Ala/.test(k.v.konflikty[0].dziecko) && w.v.konflikty.length === 1, 'przegrana wersja zginęła');
});
test('dwa komputery: ten sam wpis i ten sam plik zmienione po obu stronach – zostają obie wersje', () => {
  const [k, w, p] = para();
  k.v.children[0].notatki[0].tekst = 'wersja A'; w.v.children[0].notatki[0].tekst = 'wersja B'; w.v.children[0].notatki[0].kat = 'rodzic';
  k.v.children[0].dokumenty[0].oryginal = { id: 'fA', nazwa: 'a.pdf' }; w.v.children[0].dokumenty[0].oryginal = { id: 'fB', nazwa: 'b.pdf' };
  sync(k, p); sync(w, p); sync(k, p);
  const c = k.v.children[0];
  assert(c.notatki.map(n => n.tekst).sort().join() === 'wersja A,wersja B' && c.notatki.every(n => n.kat === 'rodzic'), JSON.stringify(c.notatki));
  assert(P.fileIds([c]).sort().join() === 'fA,fB', 'zgubiony oryginał');
});
test('dwa komputery: skasowane tu, a zmienione tam → zostaje; szkice nie wychodzą z komputera', () => {
  const [k, w, p] = para();
  k.v.children = k.v.children.filter(c => c.id !== 'a');
  w.v.children[0].notatki.push({ id: 'n9', data: '2026-12-09', tekst: 'ważne' });
  w.v.children[0].szkice = { obserwacja: { tekst: 'niedokończone' } };
  sync(k, p); sync(w, p);
  assert(w.v.children.some(c => c.id === 'a') && !JSON.stringify(p.plik).includes('niedokończone'), 'skasowało zmienione dziecko albo wysłało szkic');
  assert(w.v.children.find(c => c.id === 'a').szkice.obserwacja.tekst === 'niedokończone', 'zgubiony szkic');
});
test('dwa komputery: stary albo obcy plik na pendrivie niczego nie kasuje', () => {
  const [k, w, p] = para();
  const stary = kopiaJson(p.plik);
  k.v.children[0].notatki.push({ id: 'n5', data: '2026-12-05', tekst: 'nowy' });
  sync(k, p);
  p.plik = stary; // ktoś wgrał stary plik
  sync(k, p);
  assert(k.v.children[0].notatki.some(n => n.id === 'n5') && k.v.children.length === 2 && !(k.v.konflikty || []).length, JSON.stringify(k.v));
  p.plik = null; sync(k, p);
  assert(p.plik.children[0].notatki.length === 2, 'nowy pendrive');
  sync(w, p); assert(w.v.children[0].notatki.length === 2);
});
test('dwa komputery: lista „zawsze ukrywaj przed AI” sumuje się, nigdy nie skraca przez konflikt', () => {
  const [k, w, p] = para();
  k.v.settings.ukryj = 'Nowicka'; w.v.settings.ukryj = 'Wzorcowa';
  sync(k, p); sync(w, p);
  assert(/Nowicka/.test(w.v.settings.ukryj) && /Wzorcowa/.test(w.v.settings.ukryj));
});
test('dwa komputery: 300 losowych przebiegów – zgodne Teczki, żaden nowy wpis nie ginie', () => {
  let seed = 7; const rnd = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor(seed / 65536) % n; };
  for (let t = 0; t < 300; t++) {
    const [k, w, p] = para();
    const zywe = new Set(['n1']); let nr = 0;
    for (let i = 0; i < 14; i++) {
      const m = rnd(2) ? k : w, c = m.v.children[0], x = rnd(5);
      if (x < 2) { const id = 't' + t + '-' + nr++; c.notatki.unshift({ id, data: '2026-12-1' + rnd(9), tekst: id }); zywe.add(id); c.zmieniono = teraz(i + 1); }
      else if (x === 2 && c.notatki.length) { const j = rnd(c.notatki.length); zywe.delete(c.notatki[j].id); c.notatki.splice(j, 1); c.zmieniono = teraz(i + 1); }
      else if (x === 3) { c.trudnosci = 'T' + i; c.zmieniono = teraz(i + 1); }
      else sync(m, p);
    }
    sync(k, p); sync(w, p); sync(k, p);
    assert(tesame(k, w), 'różne Teczki w przebiegu ' + t);
    assert(k.v.children[0].notatki.map(n => n.id).sort().join() === [...zywe].sort().join(), 'wpisy w przebiegu ' + t);
  }
});
test('plik z pendrive’a: otwiera go klucz tej samej Teczki, obcej – nie', async () => {
  const s = await P.createSession('dobre-haslo-123'), obca = await P.createSession('dobre-haslo-123');
  const plik = await P.seal({ syncPlik: true, children: [dz] }, s);
  assert((await P.openWith(plik, s)).children[0].imie === 'Zofia');
  let m = ''; try { await P.openWith(plik, obca); } catch (e) { m = e.message; }
  assert(/innej Teczki/.test(m), m);
});
test('do AI: okres, wskazane wpisy i wskazane dokumenty – „Kontakt z rodzicem” nawet wskazany nie idzie', () => {
  const t = (o) => P.aiInput(dz, Object.assign({ docType: 'ipet' }, o)).files;
  assert(!/05\.10\.2026/.test(t({ notes: { od: '2026-08-01', do: '2026-09-30' } })) && /01\.09\.2026/.test(t({ notes: { od: '2026-08-01', do: '2026-09-30' } })), 'okres');
  assert(!/rozwodzie/.test(t({ notes: { ids: ['1', '2'] } })) && /pokazała/.test(t({ notes: { ids: ['1', '2'] } })), 'wskazane');
  const c = Object.assign({}, dz, { dokumenty: [{ id: 'x', rodzaj: 'opinia', tekst: 'Treść pierwsza' }, { id: 'y', rodzaj: 'ipet', tekst: 'Treść druga' }] });
  const f = P.aiInput(c, { docType: 'ipet', docIds: ['y'] }).files;
  assert(/druga/.test(f) && !/pierwsza/.test(f), 'dokumenty');
});
test('do AI: dopisek nauczyciela nigdy nie wypada przez limit, nadmiar wpisów jest policzony', () => {
  const c = Object.assign({}, dz, { notatki: Array.from({ length: 300 }, (_, i) => ({ id: 'k' + i, data: '2026-10-01', tekst: 'obserwacja '.repeat(20) })), dokumenty: [1, 2, 3, 4].map(i => ({ id: 'q' + i, rodzaj: 'opinia', tekst: 'zalecenie '.repeat(900) })) });
  const inp = P.aiInput(c, { docType: 'ipet', notes: { od: '2026-01-01' }, extra: 'NAJWAZNIEJSZE' });
  assert(inp.files.length <= 24000 && /NAJWAZNIEJSZE/.test(AD.buildUserPrompt(inp)), 'długość ' + inp.files.length);
  const n = P.pickNotes(c, { od: '2026-01-01' });
  assert(n.uzyte < n.wszystkie && n.wszystkie === 300, JSON.stringify([n.uzyte, n.wszystkie]));
  assert(P.pickDocs(c, 9000).uciete.length + P.pickDocs(c, 9000).pominiete.length === 4 - 0, 'policzone dokumenty');
});
test('własny dokument: tytuł bez imienia, instrukcja bez danych; dziecko do ćwiczeń jest zmyślone i pełne', () => {
  const t = AD.buildUserPrompt(P.aiInput(dz, { docType: 'wlasny', tytul: 'Notatka o Zosi dla rodziców', extra: 'krótko' }));
  assert(/RODZAJ DOKUMENTU: Notatka o \[imię\] dla rodziców/.test(t), t.slice(0, 200));
  assert(/Państwo/.test(AD.buildFreeSystemPrompt({ length: 'zwiezle' })) && !/IPET – §/.test(AD.buildFreeSystemPrompt({})));
  const c = P.practiceChild('2026-12-29');
  assert(c.cwiczenie && c.notatki.length === 4 && c.notatki[0].data === '2026-12-27' && P.timeline(c).length === 6, JSON.stringify(c.notatki[0]));
});

// ---------- strona ----------
const page = fs.readFileSync(path.join(ROOT, 'podopieczni.html'), 'utf8');
test('strona: noindex i wykluczona z mapy strony', () => {
  assert(/<meta name="robots" content="noindex, nofollow, noarchive">/.test(page), 'brak noindex');
  const seo = require(path.join(ROOT, 'seo.config.js'));
  const cfg = seo.default || seo;
  assert(cfg.excludedPages.some(p => p.path === 'podopieczni.html') && cfg.robotsDisallow.includes('/podopieczni.html'), 'brak wykluczenia w seo.config.js');
});
test('strona: bez Firebase, Google Analytics i global-core (dane nie mogą wyjść w tle)', () => {
  assert(!/firebase|googletagmanager|gtag\(|global-core\.js|cookie-consent/i.test(page), 'strona ładuje coś, co wysyła dane');
});
test('strona: sejf tylko zaszyfrowany (baza dostaje wyłącznie wynik seal, localStorage – nic)', () => {
  const saves = [...page.matchAll(/P\.store\.(?:save|replaceAll)\((\w+)/g)].map(m => m[1]);
  assert(saves.length > 0 && saves.every(s => s === 'sealed'), 'niezaszyfrowany zapis: ' + saves.join(' | '));
  assert(!/(?:localStorage|sessionStorage)\.setItem|indexedDB/.test(page), 'strona zapisuje dane z pominięciem P.store');
  assert([...page.matchAll(/P\.store\.putFile\(([^;]{0,30})/g)].every(m => m[1].startsWith('await P.sealFile(') || m[1].startsWith('f)')) && /for \(const f of plik\.files\)/.test(page), 'plik zapisany bez szyfrowania');
});
test('strona: biblioteki z CDN w przypiętych wersjach (także czytniki PDF/Word/OCR)', () => {
  const srcs = [...page.matchAll(/https:\/\/(?:unpkg\.com|cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com)\/[^'"\s)]+/g)].map(m => m[0]);
  const unpinned = srcs.filter(u => !/@\d+\.\d+\.\d+|\/\d+\.\d+\.\d+[\w-]*(?:\/|$)/.test(u));
  assert(srcs.length >= 8 && unpinned.length === 0, 'bez wersji: ' + unpinned.join(', '));
});
test('vercel.json: własne CSP strony (OCR) bez luzowania reszty serwisu', () => {
  const v = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  const cspOf = (r) => ((r.headers || []).find(h => h.key === 'Content-Security-Policy') || {}).value || '';
  const global = v.headers.find(r => r.source.startsWith('/((?!podopieczni'));
  const own = v.headers.find(r => r.source === '/podopieczni.html');
  assert(global && own, 'brak reguł nagłówków');
  assert(!/wasm-unsafe-eval|worker-src/.test(cspOf(global)), 'luzowanie CSP całego serwisu');
  assert(/'wasm-unsafe-eval'/.test(cspOf(own)) && /worker-src 'self' blob:/.test(cspOf(own)), 'OCR nie zadziała bez wasm i worker-src');
  assert(!/googletagmanager|google-analytics|firebaseio|www\.gstatic\.com/.test(cspOf(own)), 'CSP strony dopuszcza analitykę lub Firebase');
  ['Strict-Transport-Security', 'X-Content-Type-Options', 'Referrer-Policy', 'Permissions-Policy'].forEach(k => assert(own.headers.some(h => h.key === k), 'brak nagłówka ' + k));
});
test('strona: każde zapytanie do AI przechodzi przez kontrolę leaks()', () => {
  assert((page.match(/streamChat\(/g) || []).length === 1, 'streamChat tylko wewnątrz askAi');
  const calls = (page.match(/askAi\(/g) || []).length;
  const guards = (page.match(/assertNoLeak\(/g) || []).length;
  assert(calls > 0 && guards >= calls, `askAi: ${calls}, kontrole: ${guards}`);
  assert(/cleanHeaders = P\.scrub\(headers, ctx\)/.test(page) && !/customHeaders: headers/.test(page), 'własne nagłówki idą do AI bez czyszczenia');
});
test('strona: własna ikona i manifest, wszystkie pliki istnieją', () => {
  const m = JSON.parse(fs.readFileSync(path.join(ROOT, 'podopieczni-manifest.json'), 'utf8'));
  assert(m.start_url === '/podopieczni.html' && m.scope === '/podopieczni.html' && m.icons.some(i => i.purpose === 'maskable'), 'manifest');
  const files = [...m.icons.map(i => i.src), ...[...page.matchAll(/(?:href|src)="(\/podopieczni-[^"]+)"/g)].map(x => x[1])];
  assert(files.length > 6 && files.every(f => fs.existsSync(path.join(ROOT, f))), 'brak pliku: ' + files.join(', '));
});

// ---------- PDF z uszkodzoną warstwą tekstową (ten sam błąd co w Moim Zdrowiu, 28.10.2026) ----------
const J = require(path.join(ROOT, 'tekst-jakosc.js'));
test('ocena tekstu: orzeczenie w PDF-ie z czcionką bez mapy znaków jest odrzucane', () => {
  const krzaki = '▌▌▌AA (▌▌▌▌ ▌▌▌ ▌▌@ ▌▌ ▌▌▌ DB▌▌&) ▌▌ ▌▌▌ / ▌▌@ ! BB▌▌ ▌.-▌▌ M ▌▌▌ '.repeat(40);
  const q = J.textQuality(krzaki);
  assert(!q.ok && q.powod === 'znaki-zastepcze', JSON.stringify(q));
  assert(krzaki.replace(/\s/g, '').length > 1000, 'test ma sens tylko dla długiego tekstu-krzaków');
  assert(J.textQuality(ORZ).ok, 'prawdziwe orzeczenie musi przechodzić: ' + JSON.stringify(J.textQuality(ORZ)));
});
test('strona: odczyt PDF sprawdza jakość tekstu, nie samą liczbę znaków', () => {
  const blok = page.slice(page.indexOf("const text = parts.join"), page.indexOf('const FIELD_LABELS'));
  assert(/EduTekstJakosc\.textQuality\(text\)/.test(blok), 'brak kontroli jakości odczytanego tekstu');
  assert(/dosc && jakosc\.ok/.test(blok), 'warunek musi łączyć ilość i jakość');
  assert(/textQuality\(rozpoznany\)/.test(blok), 'po rozpoznaniu obrazu też trzeba sprawdzić wynik');
  assert(/uszkodzoną warstwę tekstową/.test(blok), 'nauczycielka ma się dowiedzieć, co się stało z plikiem');
  assert(/<script src="\/tekst-jakosc\.js"><\/script>/.test(page), 'brak wspólnego pliku oceny tekstu');
});

(async () => {
  for (const [name, fn] of tests) {
    try { await fn(); ok++; console.log('✅ ' + name); }
    catch (e) { fail++; console.log('❌ ' + name + '\n   ' + e.message); }
  }
  console.log(`\n[Teczka podopiecznych] ${ok} OK, ${fail} błędów`);
  process.exit(fail ? 1 : 0);
})();
