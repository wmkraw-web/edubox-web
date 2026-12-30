// Testy instrukcji EduOceny (blok OCENA_PROMPTS w eduocena.html – czysty JS, uruchamiany w vm).
// Pilnują: imię nie trafia do AI, właściwa podstawa programowa w danym roku szkolnym, przepisy w instrukcjach.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const html = fs.readFileSync(path.join(__dirname, '..', 'eduocena.html'), 'utf8').replace(/\r\n/g, '\n');
const start = html.indexOf('// ===== OCENA_PROMPTS_START');
const end = html.indexOf('// ===== OCENA_PROMPTS_END');
if (start < 0 || end < 0) { console.error('[EduOcena] Brak bloku OCENA_PROMPTS w eduocena.html'); process.exit(1); }
const code = html.slice(start, end);

// Ładuje blok z „dzisiejszą” datą ustawioną na podany dzień (rok szkolny liczony z daty).
function load(today) {
  const RealDate = Date;
  class FakeDate extends RealDate { constructor(...a) { super(...(a.length ? a : [today])); } static now() { return new RealDate(today).getTime(); } }
  const ctx = { Date: FakeDate };
  vm.createContext(ctx);
  vm.runInContext(code + '\nthis.api = { buildOcenaPrompts, cleanOcenaText, withStudentName, tekstBezImienia, scrubName, ocenaDocTitle, areasFor, isNewCurriculum, SCHOOL_YEAR, DEFAULT_PERIOD, AREA_DEFAULTS };', ctx);
  return ctx.api;
}

let ok = 0, fail = 0;
function check(name, cond) {
  if (cond) { ok++; console.log('✅ ' + name); } else { fail++; console.log('❌ ' + name); }
}

const api = load('2026-10-07T12:00:00');
const base = { ...api.AREA_DEFAULTS, kind: 'nauka', period: 'roczna', length: 'srednia', studentName: '', gender: 'Dziewczynka', classLevel: 'Klasa 2', notes: '', special: false };

// 1. Imię zostaje w przeglądarce
const named = { ...base, studentName: 'Kasia Nowak', notes: 'Kasia pięknie rysuje. Kasi pomaga praca w parze, a Kasię cieszą konkursy. Nowak – bez nazwiska.' };
const scrubbed = { ...named, notes: api.scrubName(named.notes, named.studentName) };
const pNamed = api.buildOcenaPrompts(scrubbed);
check('imię i nazwisko (także odmienione) nie trafiają do AI', !/Kas|Nowak/.test(pNamed.system + pNamed.prompt));
check('z imieniem: model wstawia [imię] w pierwszym zdaniu', pNamed.system.includes('[imię] w pierwszym zdaniu'));
check('imię wpisane małą literą też jest usuwane, zwykłe słowa zostają', api.scrubName('Ola ma olej i Olę.', 'ola') === '[imię] ma olej i [imię].');
check('bez imienia: model nie używa tokenu', api.buildOcenaPrompts(base).system.includes('Nie używaj imienia'));
check('[imię] → imię wpisane lokalnie', api.withStudentName('[imię] czyta. Potem [imię] pisze.', { ...base, studentName: 'Ola' }) === 'Ola czyta. Potem Ola pisze.');
check('[imię] bez imienia → Uczennica / uczennica', api.withStudentName('[imię] czyta, a [imię] pisze.', base) === 'Uczennica czyta, a uczennica pisze.');

// 2. Podstawa programowa według roku szkolnego (§ 4 Dz.U. 2026 poz. 378)
check('2026/2027: klasa 1 – nowa podstawa, klasy 2–3 – z 2017 r.', api.isNewCurriculum('Klasa 1') && !api.isNewCurriculum('Klasa 2') && !api.isNewCurriculum('Klasa 3'));
const next = load('2027-10-01T12:00:00');
check('2027/2028: klasy 1–2 – nowa podstawa, klasa 3 – z 2017 r.', next.isNewCurriculum('Klasa 2') && !next.isNewCurriculum('Klasa 3') && next.SCHOOL_YEAR === '2027/2028');
check('styczeń 2027 to nadal rok 2026/2027', load('2027-01-15T12:00:00').SCHOOL_YEAR === '2026/2027');
check('domyślny okres: październik → śródroczna, maj → roczna', api.DEFAULT_PERIOD === 'srodroczna' && load('2027-05-10T12:00:00').DEFAULT_PERIOD === 'roczna');
check('klasa 1: edukacja językowa i doświadczenia edukacyjne', api.areasFor({ ...base, classLevel: 'Klasa 1' }).some(a => a.key === 'experiences')
  && api.buildOcenaPrompts({ ...base, classLevel: 'Klasa 1' }).prompt.includes('edukacja językowa (polonistyczna)'));
check('klasa 2: bez doświadczeń edukacyjnych, nazwy ze starej podstawy', !api.areasFor(base).some(a => a.key === 'experiences')
  && api.buildOcenaPrompts(base).prompt.includes('edukacja polonistyczna') && api.buildOcenaPrompts(base).system.includes('podstawę programową z 2017 r.'));

// 3. Przepisy w instrukcjach
const yearly1 = api.buildOcenaPrompts({ ...base, classLevel: 'Klasa 1', experiences: 'Angażuje się aktywnie, często z własną inicjatywą' });
check('ocena z zajęć: art. 44i UoSO i § 8 (potrzeby rozwojowe i edukacyjne)', yearly1.system.includes('art. 44i ust. 1 pkt 2') && yearly1.system.includes('§ 8') && yearly1.system.includes('potrzeby rozwojowe i edukacyjne'));
check('klasa 1, ocena roczna: § 9 ust. 3 (doświadczenia edukacyjne)', yearly1.system.includes('§ 9 ust. 3'));
check('ocena śródroczna: bez § 9 ust. 3', !api.buildOcenaPrompts({ ...base, classLevel: 'Klasa 1', period: 'srodroczna', experiences: 'x' }).system.includes('§ 9 ust. 3'));
const beh = api.buildOcenaPrompts({ ...base, kind: 'zachowanie', special: true });
check('zachowanie: 9 obszarów z § 11 ust. 1 (Dz.U. 2026 poz. 1122)', beh.system.includes('§ 11 ust. 1') && beh.system.includes('Dz.U. 2026 poz. 1122') && beh.system.includes('wspólnoty lokalnej'));
check('zachowanie z orzeczeniem/opinią: § 11 ust. 3 bez wspominania dokumentu', beh.system.includes('§ 11 ust. 3') && beh.system.includes('NIE wspominaj o orzeczeniu'));
const pre = api.buildOcenaPrompts({ ...base, classLevel: 'Przedszkole', kind: 'zachowanie' });
check('przedszkole: informacja o rozwoju, nie ocena (także po wybraniu „zachowanie”)', pre.system.includes('nie wystawia się ocen') && api.ocenaDocTitle({ ...base, classLevel: 'Przedszkole', kind: 'zachowanie' }) === 'Informacja o rozwoju dziecka');
check('zasada: bez dopisywania faktów spoza danych', base && api.buildOcenaPrompts(base).system.includes('nie dodawaj nowych faktów'));

// 4. Porządkowanie odpowiedzi
check('usuwa tytuł i markdown z odpowiedzi', api.cleanOcenaText('**Roczna ocena opisowa**\n\nUczeń **czyta**.\n\n\n\nLiczy.', 'Roczna ocena opisowa') === 'Uczeń czyta.\n\nLiczy.');
check('tytuły dokumentów', api.ocenaDocTitle(base) === 'Roczna ocena opisowa' && api.ocenaDocTitle({ ...base, kind: 'zachowanie', period: 'srodroczna' }) === 'Śródroczna ocena zachowania');

// 5. Tryb „Wyklikaj zdania” (ocena-zdania.js) – bez AI
const Bank = require('../ocena-zdania.js');
const allAreas = ['Klasa 1', 'Klasa 2', 'Klasa 3', 'Przedszkole'].flatMap(classLevel => ['nauka', 'zachowanie'].flatMap(kind => api.areasFor({ ...base, classLevel, kind }).map(a => [a.key, classLevel])));
check('bank: każdy obszar w każdej klasie ma tematy po 3 zdania', allAreas.every(([k, c]) => Bank.tematy(k, c).length && Bank.tematy(k, c).every(t => t[1].length === 3)));
const zdania = Object.values(Bank.ZDANIA).flat().flatMap(t => t[1]);
check('bank: zdania bez powtórek, z kropką, bez resztek formy', new Set(zdania).size === zdania.length && zdania.every(z => /^[A-ZĄĆĘŁŃÓŚŹŻ].*\.$/.test(z) && !/[{}|]/.test(Bank.forma(z, true) + Bank.forma(z, false))));
check('bank: formy męskie nie zostają u dziewczynki', !zdania.map(z => Bank.forma(z, true)).some(z => /\b(sam|przygotowany|poproszony|niego)\b/.test(z)));
check('bank: bez etykiet, diagnoz i porównań', !zdania.concat(Object.values(Bank.WSKAZOWKI).flat()).some(z => /leniw|agresywn|niegrzeczn|orzeczen|diagnoz|autyzm|najlepiej w klasie|najsłabiej|nie potrafi|nie umie/i.test(z)));
const p2 = { ...base, classLevel: 'Klasa 2' };
const zl = Bank.zlozOcene({ p: p2, areas: api.areasFor(p2), wybor: { 'polish|Ortografia': 0, 'math|Liczenie': 1, 'polish|Litery': 0 }, wlasne: { math: 'lubi szachy' }, wskazowki: [Bank.WSKAZOWKI.nauka[0]], naglowki: true });
check('składanie: nagłówki, płeć, własne zdanie, wskazówka na końcu, temat z klasy 1 pominięty', zl === 'Edukacja polonistyczna: [imię] stosuje w praktyce poznane zasady ortograficzne i sama poprawia błędy.\n\nEdukacja matematyczna: Poprawnie liczy i zapisuje liczby, przy porównywaniu czasem się myli. Lubi szachy.\n\n' + Bank.WSKAZOWKI.nauka[0]);
check('składanie: imię podstawione lokalnie, bez imienia „Uczennica”', api.withStudentName(zl, { ...p2, studentName: 'Ola' }).includes(': Ola stosuje') && api.withStudentName(zl, p2).includes(': Uczennica stosuje'));
check('tryb zdań nie zużywa limitu i nie woła AI', !/executeWithLimitCheck|streamChat|fetch\(/.test(fs.readFileSync(path.join(__dirname, '..', 'ocena-zdania.js'), 'utf8')));

// 6. Przykłady po I półroczu (strony ocena-*-przyklady.html) i przejście do EduOceny
const Pol = require('./wzory-oceny-polroczne.js');
const przyklady = [1, 2, 3, 'zachowanie'].flatMap(k => Pol[k]);
const obie = przyklady.flatMap(e => [Pol.forma(e.text, 'm'), Pol.forma(e.text, 'k')]);
check('przykłady: po 8 dodatkowych na klasę i zachowanie, bez resztek zapisu form', [1, 2, 3, 'zachowanie'].every(k => Pol[k].length === 8) && !obie.some(t => /[{}|]/.test(t)));
check('przykłady: każdy ma obie formy i klasę', przyklady.every(e => /\{Uczeń\|Uczennica\}|\{ucznia\|uczennicy\}/.test(e.text) && [1, 2, 3].includes(e.klasa) && ['m', 'k'].includes(e.g)));
check('przykłady: w wersji dla dziewczynki nie zostają formy męskie', !przyklady.map(e => Pol.forma(e.text, 'k')).some(t => /(^|[^\p{L}])(Uczeń|uczeń|ucznia|sam|przygotowany|sprawny|życzliwy|lubiany|zrobił|opanował|potrafił|pełen|mu|niego)(?!\p{L})/u.test(t)));
check('przykłady: w wersji dla chłopca nie zostają formy żeńskie', !przyklady.map(e => Pol.forma(e.text, 'm')).some(t => /(^|[^\p{L}])(Uczennica|uczennica|uczennicy|sama|przygotowana|sprawna|życzliwa|lubiana|zrobiła|opanowała|pełna|niej)(?!\p{L})/u.test(t)));
check('przykłady: bez etykiet, diagnoz i spraw rodzinnych', !obie.some(t => /leniw|agresywn|niegrzeczn|orzeczen|diagnoz|autyzm|ADHD|dysleks|terapi|rozw[óo]d|najsłabiej/i.test(t)));
check('przykłady: krótkie do 450 znaków', przyklady.filter(e => e.krotka).every(e => Pol.forma(e.text, 'k').length <= 450));
check('tekst z przykładu: imię w obie strony', api.tekstBezImienia('Uczennica czyta. Potem uczennica pisze. Uczennicy pomaga praca.', '') === '[imię] czyta. Potem [imię] pisze. Uczennicy pomaga praca.'
  && api.tekstBezImienia('Ola czyta, Olaf słucha.', 'Ola') === '[imię] czyta, Olaf słucha.');

console.log(`\n[EduOcena] ${ok} OK, ${fail} błędów`);
if (fail) process.exit(1);
