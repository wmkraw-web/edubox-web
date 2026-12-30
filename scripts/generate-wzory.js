'use strict';

// Generator stron „wzory i przykłady” pod wyszukiwarkę (ruch z Google -> narzędzia EduBox).
// Uruchom: node scripts/generate-wzory.js  (nadpisuje pliki z listy PAGES)
// Nowa strona: dopisz obiekt do PAGES, uruchom generator, dodaj ścieżkę do publicPages
// w seo.config.js, potem `npm run seo:sitemap` i `npm test`.
//
// Zasady treści: przykłady to punkt wyjścia, nie gotowiec do masowego kopiowania; zawsze
// przypominamy o niewpisywaniu danych osobowych dzieci do narzędzi AI.

const fs = require('fs');
const path = require('path');
const POLROCZE = require('./wzory-oceny-polroczne.js'); // dodatkowe przykłady ocen i formy {męska|żeńska}
const { forma } = POLROCZE;

const ROOT = path.resolve(__dirname, '..');
const UPDATED = '6 października 2026';
const UPDATED_ISO = '2026-10-06';
const BASE = 'https://eduboxpro.pl';

const PAGES = [
  {
    slug: 'ocena-opisowa-przyklady.html',
    updated: '30 grudnia 2026', updatedIso: '2026-12-30', published: UPDATED_ISO,
    skroty: ['Piszesz teraz oceny po I półroczu? Tu masz po 11 przykładów dla każdej klasy:', [
      ['ocena-opisowa-srodroczna-klasa-1-przyklady.html', 'Klasa 1'], ['ocena-opisowa-srodroczna-klasa-2-przyklady.html', 'Klasa 2'],
      ['ocena-opisowa-srodroczna-klasa-3-przyklady.html', 'Klasa 3'], ['ocena-zachowania-przyklady.html', 'Zachowanie']]],
    title: 'Ocena opisowa – przykłady dla klas 1–3 | EduBox AI',
    description: 'Gotowe przykłady oceny opisowej śródrocznej i rocznej dla klas 1–3: uczeń z bardzo dobrymi wynikami, przeciętnymi i z trudnościami. Zwroty do skopiowania.',
    kicker: 'Wzory i przykłady · Klasy 1–3',
    h1: 'Ocena opisowa – przykłady dla klas 1–3',
    short: 'W klasach 1–3 szkoły podstawowej oceny śródroczne i roczne są ocenami opisowymi. Dobra ocena opisowa mówi, co dziecko już potrafi, jakie zrobiło postępy, nad czym jeszcze pracuje i jak można je wspierać – konkretnie, życzliwie i językiem zrozumiałym dla rodzica. Poniżej znajdziesz trzy pełne przykłady oraz bank zwrotów do skopiowania.',
    rulesTitle: 'Co powinna zawierać dobra ocena opisowa',
    rules: [
      'Osiągnięcia w poszczególnych edukacjach: polonistycznej, matematycznej, przyrodniczej, społecznej, plastycznej, technicznej, muzycznej, informatycznej, w wychowaniu fizycznym (oraz w języku obcym, jeśli opisujesz go Ty).',
      'Mocne strony i postępy dziecka – w odniesieniu do jego możliwości, a nie tylko do reszty klasy.',
      'Trudności opisane konkretnie i życzliwie, np. „jeszcze myli…”, „potrzebuje więcej czasu na…”.',
      'Wskazówki do dalszej pracy – co ćwiczyć w szkole i w domu (szczególnie w ocenie śródrocznej).',
      'Język zrozumiały dla rodzica i dziecka – bez etykiet („leniwy”, „słaby”) i bez żargonu.',
      'Zgodność z wymaganiami edukacyjnymi i zasadami oceniania zapisanymi w statucie Twojej szkoły.'
    ],
    examplesNote: 'Przykłady są punktem wyjścia – wybierz najbliższy, przełącz na chłopca albo dziewczynkę i popraw to, co się nie zgadza. Zostaw tylko to, co naprawdę widzisz u dziecka.',
    examples: [
      {
        label: 'bardzo dobre wyniki', g: 'k', klasa: 1,
        meta: 'Klasa 1 · ocena śródroczna',
        text: `Edukacja polonistyczna: {Uczeń|Uczennica} zna wszystkie wprowadzone litery, sprawnie łączy je w sylaby i wyrazy. Czyta krótkie teksty płynnie i ze zrozumieniem. Chętnie wypowiada się na temat wysłuchanych opowiadań i ilustracji, używając pełnych zdań. Pisze starannie i poprawnie odwzorowuje litery, wyrazy i krótkie zdania.
Edukacja matematyczna: Sprawnie dodaje i odejmuje w zakresie 10, porównuje liczby i poprawnie używa znaków >, <, =. Samodzielnie rozwiązuje proste zadania z treścią. Rozpoznaje i nazywa podstawowe figury geometryczne.
Edukacja przyrodnicza i społeczna: Zna charakterystyczne cechy pór roku, rozpoznaje wybrane rośliny i zwierzęta. Zna zasady bezpiecznego zachowania w szkole i na drodze. Chętnie i zgodnie współpracuje w grupie.
Edukacja plastyczna, techniczna i muzyczna: Prace plastyczne wykonuje starannie i z pomysłem. Sprawnie posługuje się nożyczkami i klejem. Chętnie śpiewa piosenki i rytmicznie porusza się przy muzyce.
Wychowanie fizyczne: Jest {sprawny|sprawna} ruchowo, chętnie uczestniczy w grach i zabawach, przestrzega ustalonych zasad.
Wskazówki do dalszej pracy: Warto rozwijać zainteresowania czytelnicze {ucznia|uczennicy} – codzienne czytanie książek dopasowanych do wieku pomoże {mu|jej} jeszcze swobodniej wypowiadać się na temat tekstów.`
      },
      {
        label: 'przeciętne wyniki, koniec roku', g: 'm', klasa: 2,
        meta: 'Klasa 2 · ocena roczna',
        text: `Edukacja polonistyczna: W ciągu roku {uczeń|uczennica} {zrobił|zrobiła} wyraźne postępy w czytaniu – czyta coraz płynniej, rozumie krótkie teksty i odpowiada na pytania do nich. Wypowiada się chętnie, choć często krótko. Pisze czytelnie; w pisaniu z pamięci i ze słuchu zdarzają się błędy ortograficzne, nad którymi pracuje.
Edukacja matematyczna: Dodaje i odejmuje w zakresie 100, mnoży i dzieli w poznanym zakresie. Zadania tekstowe rozwiązuje z niewielką pomocą. Mierzy długość, waży przedmioty i odczytuje pełne godziny na zegarze.
Edukacja przyrodnicza i społeczna: Zna wybrane rośliny i zwierzęta różnych środowisk i rozumie potrzebę dbania o przyrodę. Zna prawa i obowiązki {ucznia|uczennicy} oraz zasady obowiązujące w klasie.
Edukacja plastyczna, techniczna i muzyczna: Prace plastyczne wykonuje samodzielnie, czasem w pośpiechu. Chętnie uczestniczy w zajęciach muzycznych i technicznych.
Edukacja informatyczna: Posługuje się komputerem w podstawowym zakresie, korzysta z prostych programów edukacyjnych.
Wychowanie fizyczne: Jest {aktywny|aktywna} i {sprawny|sprawna} ruchowo, szczególnie lubi gry zespołowe.
Wskazówki do dalszej pracy: Warto ćwiczyć ortografię w formie krótkich gier słownych i dyktand oraz zachęcać {ucznia|uczennicy} do dłuższych wypowiedzi, np. opowiadania o przeczytanej książce.`
      },
      {
        label: 'trudności w nauce', g: 'm', klasa: 3,
        meta: 'Klasa 3 · ocena śródroczna',
        text: `Edukacja polonistyczna: {Uczeń|Uczennica} czyta wolniej niż większość rówieśników, ale systematycznie robi postępy – coraz rzadziej myli podobne litery i chętniej sięga po krótkie teksty. Rozumie polecenia, gdy są podawane krok po kroku. {Wspierany|Wspierana} pytaniami potrafi opowiedzieć przeczytany fragment. Pisanie wymaga od {niego|niej} więcej czasu; pracuje nad ortografią i starannością pisma.
Edukacja matematyczna: Dodaje i odejmuje w zakresie 100, korzystając z pomocy dydaktycznych. Tabliczkę mnożenia {opanował|opanowała} częściowo i systematycznie ją utrwala. Najlepiej radzi sobie z zadaniami praktycznymi, np. obliczeniami pieniężnymi i mierzeniem.
Edukacja przyrodnicza i społeczna: Interesuje się przyrodą i chętnie dzieli się swoimi obserwacjami. Jest {koleżeński|koleżeńska} i {pomocny|pomocna}.
Edukacja plastyczna, techniczna i muzyczna: Ma duże zdolności manualne – prace techniczne i plastyczne wykonuje starannie i z pomysłem.
Wychowanie fizyczne: Chętnie uczestniczy w zajęciach ruchowych i stara się przestrzegać zasad gier.
Wskazówki do dalszej pracy: Warto codziennie czytać z {uczniem|uczennicą} na głos przez 10–15 minut, utrwalać tabliczkę mnożenia w formie gier i chwalić {go|ją} za wysiłek – to buduje wiarę we własne możliwości. Pomocna będzie dalsza współpraca z wychowawcą i specjalistami w szkole.`
      }
    ],
    phrases: [
      ['Edukacja polonistyczna', [
        'Czyta płynnie, z właściwą intonacją, i rozumie czytany tekst.',
        'Czyta poprawnie, ale jeszcze wolno; systematycznie doskonali technikę czytania.',
        'Wypowiada się pełnymi zdaniami, logicznie i na temat.',
        'Ma bogate słownictwo i chętnie dzieli się swoimi przemyśleniami.',
        'Pisze starannie i poprawnie pod względem ortograficznym.',
        'Pracuje nad poprawnością ortograficzną i estetyką pisma.',
        'Z zainteresowaniem słucha czytanych tekstów i trafnie odpowiada na pytania.'
      ]],
      ['Edukacja matematyczna', [
        'Sprawnie dodaje i odejmuje w poznanym zakresie.',
        'Biegle zna tabliczkę mnożenia.',
        'Samodzielnie rozwiązuje zadania tekstowe, także złożone.',
        'Rozwiązuje zadania tekstowe z pomocą nauczyciela.',
        'Poprawnie odczytuje godziny na zegarze i posługuje się kalendarzem.',
        'Rozpoznaje i nazywa figury geometryczne, mierzy długość odcinków.'
      ]],
      ['Edukacja przyrodnicza i społeczna', [
        'Wykazuje duże zainteresowanie przyrodą i chętnie prowadzi obserwacje.',
        'Zna i nazywa rośliny i zwierzęta charakterystyczne dla różnych środowisk.',
        'Rozumie potrzebę ochrony przyrody i dba o środowisko.',
        'Zna i przestrzega zasad obowiązujących w klasie i szkole.',
        'Zgodnie współpracuje w grupie i potrafi słuchać innych.'
      ]],
      ['Edukacja plastyczna, techniczna, muzyczna i informatyczna', [
        'Prace plastyczne wykonuje starannie, z bogactwem szczegółów i pomysłowością.',
        'Sprawnie posługuje się prostymi narzędziami i przestrzega zasad bezpieczeństwa.',
        'Chętnie śpiewa piosenki i rozpoznaje poznane utwory.',
        'Sprawnie posługuje się komputerem i korzysta z programów edukacyjnych.',
        'Zna zasady bezpiecznego korzystania z internetu.'
      ]],
      ['Wychowanie fizyczne', [
        'Jest {sprawny|sprawna} ruchowo i chętnie uczestniczy w grach i zabawach.',
        'Przestrzega zasad fair play i bezpieczeństwa podczas zajęć ruchowych.'
      ]],
      ['Wskazówki do dalszej pracy', [
        'Warto codziennie czytać z dzieckiem na głos.',
        'Pomocne będzie utrwalanie tabliczki mnożenia w formie gier.',
        'Warto zachęcać dziecko do dłuższych wypowiedzi ustnych.',
        'Zachęcam do dalszego rozwijania zainteresowań i talentów.',
        'Warto chwalić za wysiłek, nie tylko za efekt.'
      ]]
    ],
    mistakes: [
      'Ta sama ocena dla wielu uczniów – rodzice szybko to zauważą.',
      'Etykiety i oceny charakteru („leniwy”, „słaby”) zamiast opisu umiejętności i zachowań.',
      'Ogólniki („dobrze czyta”) bez konkretu – co dokładnie dziecko potrafi?',
      'Same braki, bez mocnych stron i postępów.',
      'Brak wskazówek, jak pomóc dziecku w dalszej nauce.',
      'Trudne słowa i żargon, których rodzic nie zrozumie.'
    ],
    faq: [
      ['Czy w klasach 1–3 ocena klasyfikacyjna musi być opisowa?', 'Tak. W klasach I–III szkoły podstawowej śródroczne i roczne oceny klasyfikacyjne z obowiązkowych i dodatkowych zajęć edukacyjnych są ocenami opisowymi (art. 44i ust. 1 pkt 2 ustawy o systemie oświaty). Sposób ustalania ocen bieżących określa statut szkoły.'],
      ['Czym różni się ocena śródroczna od rocznej?', 'Ocena śródroczna podsumowuje pierwsze półrocze i zwykle zawiera więcej wskazówek do dalszej pracy. Ocena roczna podsumowuje cały rok szkolny i trafia na świadectwo.'],
      ['Czy w ocenie rocznej trzeba uwzględnić „doświadczenia edukacyjne”?', 'Od 1 września 2026 r. przy ustalaniu rocznej oceny klasyfikacyjnej z zajęć, dla których podstawa programowa przewiduje doświadczenia edukacyjne, bierze się pod uwagę także zaangażowanie ucznia w ich realizację (§ 9 ust. 3 rozporządzenia w sprawie oceniania, dodany rozporządzeniem z 20 sierpnia 2026 r., Dz.U. 2026 poz. 1122). Nowa podstawa programowa obowiązuje w roku szkolnym 2026/2027 w klasach I i IV.'],
      ['Czy mogę użyć AI do pisania ocen opisowych?', 'Tak, jako pomocy w redagowaniu tekstu – ale zawsze na podstawie własnych obserwacji, bez wpisywania danych osobowych dziecka (imię zostaw tylko u siebie – np. w EduOcena imię wpisane w polu nie trafia do AI) i z uważnym sprawdzeniem wyniku. Ocenę wystawia nauczyciel.'],
      ['Jak długa powinna być ocena opisowa?', 'Na tyle, by była konkretna – zwykle kilka zdań na każdą edukację. Ważniejsze od długości są trafność i wskazówki, z których rodzic może skorzystać.']
    ],
    legal: [
      ['Art. 44i ustawy o systemie oświaty (tekst jedn. Dz.U. 2025 poz. 881 ze zm.)', 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20250000881'],
      ['Rozporządzenie w sprawie oceniania, klasyfikowania i promowania uczniów i słuchaczy w szkołach publicznych (tekst jedn. Dz.U. 2023 poz. 2572 ze zm.)', 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20230002572'],
      ['Zmiana od 1.09.2026 – m.in. § 9 ust. 3 (doświadczenia edukacyjne): Dz.U. 2026 poz. 1122', 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260001122']
    ],
    tool: {
      name: 'EduOcena AI',
      url: 'eduocena.html',
      campaign: 'oceny-opisowe',
      text: 'Wybierz okres (śródroczna lub roczna) i z list poziom ucznia w edukacjach – polonistycznej, matematycznej, społecznej i, jeśli chcesz, pozostałych. Dopisz własne obserwacje, a AI złoży z tego spójny, życzliwy tekst: poziom i postępy oraz to, co dalej rozwijać (§ 8 rozporządzenia o ocenianiu). Tekst poprawisz na kartce i skopiujesz do dziennika. Za darmo, bez rejestracji; imię zostaje w Twojej przeglądarce.'
    }
  },
  {
    slug: 'ocena-zachowania-przyklady.html',
    updated: '30 grudnia 2026', updatedIso: '2026-12-30', published: UPDATED_ISO,
    title: 'Ocena opisowa zachowania klasy 1–3 – przykłady | EduBox AI',
    description: '11 przykładów opisowej oceny zachowania dla klas 1–3, w wersji dla chłopca i dziewczynki: wzorowe zachowanie, dziecko żywe, ciche, po poprawie. Zwroty do skopiowania.',
    kicker: 'Wzory i przykłady · Klasy 1–3',
    h1: 'Ocena opisowa zachowania w klasach 1–3 – przykłady',
    short: 'W klasach 1–3 śródroczna i roczna ocena zachowania jest oceną opisową. Od 1 września 2026 r. obowiązuje nowa lista podstawowych obszarów oceny zachowania – m.in. odpowiedzialność za własny rozwój, przestrzeganie norm społecznych i zaangażowanie w życie klasy, szkoły i wspólnoty lokalnej. Najważniejsza zasada się nie zmienia: opisuj zachowania, a nie oceniaj dziecka jako osoby.',
    rulesTitle: 'Obszary oceny zachowania od 1 września 2026 r. (§ 11 ust. 1)',
    rules: [
      'Wywiązywanie się z obowiązków ucznia.',
      'Okazywanie szacunku innym osobom, w tym nauczycielom, uczniom i pracownikom szkoły.',
      'Przejmowanie odpowiedzialności za własny rozwój i zaangażowanie w realizację celów rozwojowych.',
      'Przestrzeganie norm społecznych w szkole i poza nią.',
      'Dbałość o kulturę języka.',
      'Dbałość o bezpieczeństwo i zdrowie własne oraz innych osób.',
      'Współpraca oraz dbałość o dobre relacje z innymi.',
      'Zaangażowanie w życie klasy, szkoły i wspólnoty lokalnej.',
      'Wykazywanie się szacunkiem dla własnego narodu i ojczyzny oraz tradycji i kultury innych narodów.',
      'Szczegółowe kryteria i sposób oceniania określa statut szkoły – w klasach 1–3 opisz te obszary językiem zrozumiałym dla rodzica i odpowiednio do wieku dziecka.'
    ],
    examplesNote: 'Wybierz przykład, przełącz na chłopca albo dziewczynkę i popraw to, co się nie zgadza. Opisz konkretne zachowania konkretnego dziecka. Nie wpisuj informacji o diagnozach, zdrowiu ani sytuacji rodzinnej.',
    examples: [
      {
        label: 'wzorowe zachowanie', g: 'k', klasa: 1,
        meta: 'Klasa 1 · ocena śródroczna',
        text: '{Uczeń|Uczennica} bardzo sumiennie wywiązuje się z obowiązków ucznia – jest zawsze {przygotowany|przygotowana} do zajęć, starannie wykonuje zadania i dba o swoje przybory. Jest {koleżeński|koleżeńska}, {życzliwy|życzliwa} i chętnie pomaga innym. Zna i przestrzega zasad obowiązujących w klasie i szkole. Odnosi się z szacunkiem do dorosłych i rówieśników, używa zwrotów grzecznościowych. Dba o bezpieczeństwo swoje i innych. Chętnie angażuje się w życie klasy, np. w przygotowanie uroczystości.'
      },
      {
        label: 'trudności z przestrzeganiem zasad', g: 'm', klasa: 2,
        meta: 'Klasa 2 · ocena śródroczna',
        text: `{Uczeń|Uczennica} jest {pogodny|pogodna}, {pomysłowy|pomysłowa} i chętnie bawi się z rówieśnikami. Zna zasady obowiązujące w klasie, ale nie zawsze ich przestrzega – zdarza {mu się|jej się} przeszkadzać podczas zajęć i wchodzić innym w słowo. W sytuacjach konfliktowych reaguje impulsywnie; z pomocą nauczyciela potrafi przeprosić i naprawić sytuację. Coraz częściej sam{|a} pamięta o ustalonych umowach, co jest wyraźnym postępem.
Wskazówki: Warto chwalić {ucznia|uczennicy} za każdą sytuację, w której {zachował|zachowała} spokój i {zaczekał|zaczekała} na swoją kolej, oraz wspólnie z rodzicami ustalić proste, konsekwentne zasady.`
      },
      {
        label: 'dziecko nieśmiałe', g: 'k', klasa: 3,
        meta: 'Klasa 3 · ocena roczna',
        text: '{Uczeń|Uczennica} jest {spokojny|spokojna}, {kulturalny|kulturalna} i {życzliwy|życzliwa} wobec innych. Sumiennie wywiązuje się z obowiązków szkolnych i zawsze jest {przygotowany|przygotowana} do zajęć. Na forum klasy rzadko zabiera głos, ale w pracy w parach i w małych grupach chętnie współpracuje i dzieli się pomysłami. W ciągu roku {stał się|stała się} {odważniejszy|odważniejsza} w kontaktach z rówieśnikami. Przestrzega zasad bezpieczeństwa i dba o porządek wokół siebie.'
      }
    ],
    phrases: [
      ['Obowiązki ucznia', [
        'Sumiennie wywiązuje się z obowiązków ucznia.',
        'Jest zawsze {przygotowany|przygotowana} do zajęć i dba o swoje przybory.',
        'Potrzebuje przypominania o przygotowaniu do zajęć.',
        'Starannie i samodzielnie wykonuje powierzone zadania.'
      ]],
      ['Szacunek, współpraca i relacje', [
        'Jest {koleżeński|koleżeńska}, {życzliwy|życzliwa} i chętnie pomaga innym.',
        'Zgodnie współpracuje w grupie i szanuje zdanie innych.',
        'Uczy się rozwiązywać konflikty bez kłótni – z pomocą dorosłego.',
        'Odnosi się z szacunkiem do rówieśników, nauczycieli i pracowników szkoły.',
        'Coraz lepiej radzi sobie z emocjami w trudnych sytuacjach.'
      ]],
      ['Normy społeczne i kultura języka', [
        'Używa zwrotów grzecznościowych i dba o kulturę słowa.',
        'Przestrzega ustalonych zasad w szkole i poza nią, np. podczas wycieczek.',
        'Czasem potrzebuje przypomnienia o czekaniu na swoją kolej.'
      ]],
      ['Bezpieczeństwo i zdrowie', [
        'Przestrzega zasad bezpieczeństwa w klasie, na korytarzu i na boisku.',
        'Dba o bezpieczeństwo i zdrowie swoje oraz innych.',
        'Uczy się przewidywać skutki swoich działań.'
      ]],
      ['Odpowiedzialność za własny rozwój', [
        'Chętnie podejmuje nowe wyzwania i wytrwale pracuje nad trudniejszymi zadaniami.',
        'Z pomocą nauczyciela wyznacza sobie małe cele i cieszy się z postępów.',
        'Uczy się przyjmować informację zwrotną i poprawiać swoją pracę.'
      ]],
      ['Zaangażowanie i wspólnota', [
        'Chętnie angażuje się w życie klasy i szkoły, np. w przygotowanie uroczystości.',
        'Bierze udział w działaniach na rzecz innych i społeczności lokalnej.',
        'Z szacunkiem i ciekawością poznaje tradycje własnego kraju i innych kultur.'
      ]]
    ],
    mistakes: [
      'Ocenianie dziecka jako osoby („niegrzeczny”, „agresywny”) zamiast opisu zachowań.',
      'Porównywanie z innymi dziećmi.',
      'Opisywanie pojedynczego incydentu jak stałej cechy.',
      'Same problemy, bez mocnych stron i postępów.',
      'Wpisywanie informacji poufnych – diagnoz, zdrowia, sytuacji rodzinnej.'
    ],
    faq: [
      ['Czy ocena zachowania w klasach 1–3 jest opisowa?', 'Tak. W klasach I–III szkoły podstawowej śródroczne i roczne oceny klasyfikacyjne zachowania są ocenami opisowymi (art. 44i ust. 1 pkt 2 ustawy o systemie oświaty).'],
      ['Co zmieniło się w ocenie zachowania od 1 września 2026 r.?', 'Rozporządzenie z 20 sierpnia 2026 r. (Dz.U. 2026 poz. 1122) nadało nowe brzmienie § 11 ust. 1 rozporządzenia w sprawie oceniania, klasyfikowania i promowania. Ocena zachowania uwzględnia teraz 9 podstawowych obszarów – doszły m.in. odpowiedzialność za własny rozwój, przestrzeganie norm społecznych, zaangażowanie w życie klasy, szkoły i wspólnoty lokalnej oraz szacunek dla własnego narodu i innych kultur. Szczegółowe kryteria nadal określa statut szkoły.'],
      ['Czy ocena zachowania wpływa na oceny z zajęć edukacyjnych?', 'Nie. Ocena zachowania nie ma wpływu na oceny klasyfikacyjne z zajęć edukacyjnych ani na promocję (art. 44f ust. 9 ustawy o systemie oświaty).'],
      ['Jak opisać trudne zachowanie, żeby nie urazić rodziców?', 'Opisz konkretne sytuacje i ich częstotliwość, pokaż postępy i mocne strony dziecka oraz zaproponuj, jak wspólnie można mu pomóc. Spokojną wiadomość do rodzica pomoże też przygotować EduDialog.']
    ],
    legal: [
      ['Art. 44i ust. 1 pkt 2 i art. 44f ust. 9 ustawy o systemie oświaty (tekst jedn. Dz.U. 2025 poz. 881 ze zm.)', 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20250000881'],
      ['§ 11 ust. 1 rozporządzenia w sprawie oceniania, klasyfikowania i promowania – nowe brzmienie od 1.09.2026: Dz.U. 2026 poz. 1122', 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260001122'],
      ['Tekst jednolity rozporządzenia w sprawie oceniania (Dz.U. 2023 poz. 2572 ze zm.)', 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20230002572']
    ],
    tool: {
      name: 'EduOcena AI',
      url: 'eduocena.html?typ=zachowanie',
      campaign: 'ocena-zachowania',
      text: 'Otwiera się od razu w trybie oceny zachowania: wybierz poziom w trzech głównych obszarach (obowiązki, relacje, kultura i bezpieczeństwo) i – jeśli chcesz – w pozostałych z 9 obszarów obowiązujących od 1 września 2026 r., dopisz własne obserwacje, a AI zredaguje spójny, życzliwy opis. Za darmo, bez rejestracji; imię zostaje w Twojej przeglądarce.'
    },
    extraLink: { text: 'Trudna rozmowa z rodzicem? Zobacz przykłady spokojnych wiadomości →', url: 'wiadomosc-do-rodzica-przyklady.html' }
  },
  {
    slug: 'wpisy-do-dziennika-przyklady.html',
    title: 'Wpisy do dziennika – przykłady: przedszkole, świetlica, 1–3',
    description: 'Przykłady wpisów do dziennika dla przedszkola, świetlicy i klas 1–3 – także z indywidualizacją dla dzieci ze SPE. Gotowe zwroty i darmowy generator wpisów.',
    kicker: 'Wzory i przykłady · Przedszkole, świetlica, klasy 1–3',
    h1: 'Wpisy do dziennika – przykłady dla przedszkola, świetlicy i klas 1–3',
    short: 'Dobry wpis do dziennika jest krótki i konkretny: podaje temat, formy aktywności i umiejętności, które dzieci rozwijały. Nie musi być długi – ważne, żeby odzwierciedlał to, co naprawdę działo się na zajęciach. Poniżej znajdziesz przykłady dla różnych grup oraz bank zwrotów do skopiowania.',
    rulesTitle: 'Co powinien zawierać wpis do dziennika',
    rules: [
      'Temat dnia lub zajęć.',
      'Formy aktywności, np. rozmowa kierowana, zabawa ruchowa, praca plastyczna, karta pracy.',
      'Umiejętności i cele, które dzieci rozwijały (np. motoryka mała, przeliczanie, współpraca).',
      'Odniesienie do podstawy programowej – w formie przyjętej w Twojej placówce.',
      'Przy dzieciach ze SPE – ogólna informacja o indywidualizacji pracy, bez danych konkretnego dziecka.'
    ],
    examplesNote: 'Przykłady możesz kopiować i dopasowywać do swoich zajęć. Nie wpisuj do narzędzi AI imion ani danych dzieci.',
    examples: [
      {
        label: 'Przykład 1: przedszkole – starszaki',
        meta: 'Temat: Jesienne liście',
        text: 'Jesienne liście – zabawy badawcze i plastyczne. Rozmowa na temat zmian zachodzących w przyrodzie jesienią na podstawie ilustracji i przyniesionych okazów. Klasyfikowanie liści według kształtu i koloru – rozwijanie umiejętności przeliczania i porównywania. Wykonanie pracy plastycznej techniką odbijania liści – doskonalenie motoryki małej. Zabawa ruchowa przy muzyce „Tańczące liście”.'
      },
      {
        label: 'Przykład 2: przedszkole – młodsza grupa',
        meta: 'Temat: Poznajemy owoce',
        text: 'Poznajemy owoce – zabawy sensoryczne. Rozpoznawanie owoców za pomocą zmysłów wzroku, dotyku i smaku. Nazywanie owoców i ich kolorów – wzbogacanie słownictwa. Zabawa dydaktyczna „Co zniknęło z koszyka?” – ćwiczenie pamięci i uwagi. Wspólne przygotowanie sałatki owocowej – kształtowanie nawyków zdrowego odżywiania i samodzielności.'
      },
      {
        label: 'Przykład 3: świetlica szkolna',
        meta: 'Zajęcia popołudniowe',
        text: 'Zabawy integracyjne w kole – rozwijanie umiejętności współpracy i słuchania innych. Zajęcia plastyczne „Jesienne drzewo” – praca techniką wydzieranki. Gry planszowe w małych grupach – nauka przestrzegania zasad i radzenia sobie z przegraną. Odrabianie zadań domowych pod opieką nauczyciela.'
      },
      {
        label: 'Przykład 4: klasa 2 – zajęcia zintegrowane',
        meta: 'Temat: Bezpieczna droga do szkoły',
        text: 'Bezpieczna droga do szkoły. Rozmowa na temat zasad bezpiecznego poruszania się po drodze, poznanie wybranych znaków drogowych. Czytanie tekstu z podziałem na role. Pisanie zdań z wyrazami z „ó” wymiennym. Dodawanie i odejmowanie w zakresie 20. Praca plastyczna „Mój znak drogowy”.'
      },
      {
        label: 'Przykład 5: wpis z indywidualizacją (SPE)',
        meta: 'Dopisek do dowolnego wpisu',
        text: 'W trakcie zajęć stosowano indywidualizację pracy i dostosowanie wymagań do możliwości psychofizycznych dzieci, m.in. dzieląc polecenia na krótsze etapy, wspierając je instrukcją obrazkową i dając więcej czasu na wykonanie zadań.'
      }
    ],
    phrases: [
      ['Rozwój mowy i komunikacji', [
        'Wzbogacanie słownictwa czynnego i biernego.',
        'Rozwijanie umiejętności wypowiadania się pełnymi zdaniami.',
        'Ćwiczenia słuchu fonemowego – wyodrębnianie głosek w wyrazach.'
      ]],
      ['Myślenie matematyczne', [
        'Przeliczanie elementów w zakresie 10.',
        'Klasyfikowanie przedmiotów według wielkości, koloru i kształtu.',
        'Orientacja w przestrzeni – określanie położenia przedmiotów.'
      ]],
      ['Motoryka i ruch', [
        'Doskonalenie motoryki małej i koordynacji wzrokowo-ruchowej.',
        'Zabawy ruchowe rozwijające ogólną sprawność fizyczną.',
        'Ćwiczenia grafomotoryczne przygotowujące do nauki pisania.'
      ]],
      ['Kompetencje społeczne i emocje', [
        'Rozwijanie umiejętności współpracy w grupie.',
        'Kształtowanie umiejętności nazywania i wyrażania emocji.',
        'Nauka przestrzegania ustalonych zasad i czekania na swoją kolej.'
      ]],
      ['Formy pracy', [
        'Rozmowa kierowana na podstawie ilustracji.',
        'Zabawa dydaktyczna z elementami rywalizacji.',
        'Praca w małych grupach i w parach.',
        'Karta pracy utrwalająca poznane treści.'
      ]]
    ],
    mistakes: [
      'Zbyt ogólne wpisy („zajęcia plastyczne”) bez tematu i celu.',
      'Kopiowanie identycznego wpisu przez wiele dni.',
      'Wpisywanie danych konkretnych dzieci, np. imion czy diagnoz.',
      'Rozbudowane opisy metodyczne zamiast krótkiej, konkretnej informacji.'
    ],
    faq: [
      ['Jak długi powinien być wpis do dziennika?', 'Zwykle wystarczy kilka zdań: temat, najważniejsze aktywności i rozwijane umiejętności. Szczegóły formy (np. numery z podstawy programowej) zależą od zasad przyjętych w Twojej placówce.'],
      ['Czy we wpisie muszę podawać punkty podstawy programowej?', 'To zależy od wewnętrznych ustaleń placówki – w wielu przedszkolach i szkołach się to praktykuje. Sprawdź, jaka forma jest u Ciebie przyjęta.'],
      ['Jak zaznaczyć pracę z dzieckiem ze SPE?', 'Zwykle wystarczy ogólna informacja o indywidualizacji pracy i dostosowaniu wymagań, bez wskazywania konkretnego dziecka. Szczegółowe dostosowania opisuje się w dokumentacji ucznia (np. w IPET) – sprawdź też ustalenia swojej placówki.']
    ],
    tool: {
      name: 'EduWpisy',
      url: 'eduwpisy.html',
      campaign: 'wpisy-dziennik',
      text: 'Podaj temat i aktywności, wybierz grupę wiekową (żłobek, przedszkole, klasy 1–3, 4–8, świetlica) i ewentualne dostosowania SPE – dostaniesz 5 wariantów wpisu do wyboru.'
    }
  },
  {
    slug: 'sprawozdanie-wychowawcy-przyklady.html',
    title: 'Sprawozdanie wychowawcy za I półrocze – wzór i przykłady',
    description: 'Wzór sprawozdania wychowawcy klasy za I półrocze: co powinno zawierać, przykład dla klasy 2 i klasy 6, gotowe wnioski do dalszej pracy i zwroty do skopiowania.',
    kicker: 'Wzory i przykłady · Wychowawca klasy',
    h1: 'Sprawozdanie wychowawcy klasy za I półrocze – wzór i przykłady',
    short: 'Sprawozdanie wychowawcy za I półrocze podsumowuje pracę z klasą: wyniki i frekwencję, zachowanie, realizację programu wychowawczo-profilaktycznego, współpracę z rodzicami i specjalistami oraz wnioski na II półrocze. Nie ma jednego obowiązującego wzoru – zakres i formę ustala zwykle szkoła. Poniżej znajdziesz uniwersalny układ, dwa przykłady i bank zwrotów do skopiowania.',
    rulesTitle: 'Co zwykle zawiera sprawozdanie wychowawcy',
    rules: [
      'Informacje ogólne: klasa, liczba uczniów i okres, którego dotyczy sprawozdanie.',
      'Wyniki nauczania i frekwencję – w klasach 1–3 opisowo, w klasach 4–8 także średnią i rozkład ocen.',
      'Zachowanie uczniów, najważniejsze trudności wychowawcze i podjęte działania.',
      'Realizację programu wychowawczo-profilaktycznego i planu pracy wychowawcy klasy.',
      'Uroczystości, wycieczki, konkursy i osiągnięcia uczniów.',
      'Współpracę z rodzicami, pedagogiem, psychologiem i innymi specjalistami.',
      'Pomoc psychologiczno-pedagogiczną – liczbowo i ogólnie, bez danych wrażliwych.',
      'Wnioski do pracy w II półroczu, wynikające z opisanych problemów.'
    ],
    examplesNote: 'Dane w nawiasach kwadratowych zastąp danymi swojej klasy, a układ dopasuj do wzoru obowiązującego w Twojej szkole.',
    examples: [
      {
        label: 'Przykład 1: klasa 2 (edukacja wczesnoszkolna)',
        meta: 'I półrocze · sprawozdanie wychowawcy',
        text: `Sprawozdanie z pracy wychowawczej w klasie [2a] za I półrocze roku szkolnego [2026/2027]

1. Informacje ogólne
Klasa liczy [22] uczniów: [10] dziewczynek i [12] chłopców. Zespół klasowy jest zżyty – dzieci chętnie się ze sobą bawią i współpracują, choć zdarzają się drobne konflikty podczas przerw.

2. Wyniki nauczania i frekwencja
Wszyscy uczniowie otrzymali śródroczne oceny opisowe. Większość dzieci osiąga dobre i bardzo dobre wyniki. [4] uczniów potrzebuje wsparcia w czytaniu i pisaniu – zostali objęci zajęciami dydaktyczno-wyrównawczymi. Frekwencja w klasie wyniosła [93]%.

3. Zachowanie
Uczniowie znają zasady obowiązujące w klasie i w większości ich przestrzegają. Nad kulturą wypowiedzi i spokojnym rozwiązywaniem sporów pracowano podczas zajęć integracyjnych i rozmów w kręgu.

4. Realizacja programu wychowawczo-profilaktycznego
Zrealizowano zaplanowane działania, m.in. zajęcia o bezpiecznej drodze do szkoły, o emocjach i o zdrowym odżywianiu. Klasa wzięła udział w akcji „Sprzątanie świata” i w szkolnym konkursie plastycznym.

5. Uroczystości i wydarzenia
Uczniowie uczestniczyli w obchodach Dnia Edukacji Narodowej i Narodowego Święta Niepodległości. W klasie zorganizowano andrzejki i wigilię klasową, a także wyjście do [teatru].

6. Współpraca z rodzicami
Odbyły się [2] zebrania z rodzicami oraz konsultacje indywidualne. Rodzice pomagali w organizacji uroczystości klasowych. Kontakt z rodzicami odbywał się na bieżąco przez dziennik elektroniczny.

7. Pomoc psychologiczno-pedagogiczna
[3] uczniów korzysta z pomocy psychologiczno-pedagogicznej, m.in. z zajęć korekcyjno-kompensacyjnych i logopedycznych. Współpracowano z pedagogiem szkolnym.

8. Wnioski do pracy w II półroczu
– Kontynuować ćwiczenia w czytaniu ze zrozumieniem, szczególnie z uczniami objętymi wsparciem.
– Doskonalić umiejętność rozwiązywania konfliktów i pracy w grupie.
– Zachęcać rodziców do udziału w życiu klasy.`
      },
      {
        label: 'Przykład 2: klasa 6',
        meta: 'I półrocze · sprawozdanie wychowawcy',
        text: `Sprawozdanie z pracy wychowawczej w klasie [6b] za I półrocze roku szkolnego [2026/2027]

1. Informacje ogólne
Klasa liczy [26] uczniów: [12] dziewcząt i [14] chłopców. Zespół jest zróżnicowany pod względem możliwości edukacyjnych; w ciągu półrocza wyraźnie poprawiła się współpraca w grupie.

2. Wyniki nauczania
Średnia ocen klasy wynosi [4,12]. [3] uczniów uzyskało średnią co najmniej [4,75]. [2] uczniów otrzymało śródroczną ocenę niedostateczną z [matematyki] – zostali objęci zajęciami wyrównawczymi, a z rodzicami ustalono sposób uzupełnienia braków.

3. Frekwencja
Frekwencja w klasie wyniosła [91,5]%. U [2] uczniów odnotowano liczne nieusprawiedliwione nieobecności – przeprowadzono rozmowy z uczniami i rodzicami we współpracy z pedagogiem szkolnym.

4. Zachowanie
Śródroczne oceny zachowania: wzorowe – [4], bardzo dobre – [9], dobre – [8], poprawne – [4], nieodpowiednie – [1], naganne – [0]. Najczęstsze trudności to konflikty rówieśnicze i niewłaściwe słownictwo. Prowadzono rozmowy indywidualne i zajęcia integracyjne, współpracując z rodzicami.

5. Realizacja programu wychowawczo-profilaktycznego
Na godzinach wychowawczych realizowano tematy dotyczące bezpieczeństwa w sieci, asertywności, zdrowego stylu życia i przeciwdziałania przemocy rówieśniczej. Klasa uczestniczyła w spotkaniu z [dzielnicowym] i w programie profilaktycznym [nazwa programu].

6. Osiągnięcia i wydarzenia
Uczniowie brali udział w konkursach przedmiotowych i zawodach sportowych; [2] uczniów zakwalifikowało się do etapu rejonowego [konkursu]. Klasa przygotowała [apel z okazji Narodowego Święta Niepodległości] i uczestniczyła w wycieczce do [miejsce].

7. Współpraca z rodzicami i specjalistami
Odbyły się [2] zebrania z rodzicami oraz konsultacje indywidualne. Rodzice wspierali organizację wycieczki i imprez klasowych. [5] uczniów ma opinie poradni psychologiczno-pedagogicznej, [1] uczeń – orzeczenie o potrzebie kształcenia specjalnego; zalecenia są realizowane przez nauczycieli uczących w klasie.

8. Wnioski do pracy w II półroczu
– Systematycznie monitorować frekwencję i szybko reagować na nieusprawiedliwione nieobecności.
– Kontynuować działania integrujące zespół klasowy i uczące rozwiązywania konfliktów.
– Motywować uczniów z trudnościami do udziału w zajęciach wyrównawczych.
– Wzmacniać odpowiedzialne korzystanie z internetu i telefonów komórkowych.`
      }
    ],
    phrases: [
      ['Informacje ogólne i klimat klasy', [
        'Zespół klasowy jest zintegrowany, uczniowie chętnie ze sobą współpracują.',
        'W klasie panuje życzliwa atmosfera sprzyjająca nauce.',
        'Klasa jest zróżnicowana pod względem możliwości edukacyjnych i zainteresowań.',
        'W ciągu półrocza wyraźnie poprawiła się współpraca w grupie.'
      ]],
      ['Wyniki i frekwencja', [
        'Frekwencja w klasie wyniosła [ ]%.',
        'Uczniowie mający trudności w nauce zostali objęci zajęciami dydaktyczno-wyrównawczymi.',
        'Rodzice zostali poinformowani o przewidywanych ocenach zgodnie ze statutem szkoły.',
        'Uczniowie osiągający wysokie wyniki rozwijają zainteresowania w kołach i konkursach.'
      ]],
      ['Program wychowawczo-profilaktyczny', [
        'Tematy godzin wychowawczych zrealizowano zgodnie z planem pracy wychowawcy klasy.',
        'Przeprowadzono zajęcia dotyczące bezpieczeństwa w sieci i przeciwdziałania cyberprzemocy.',
        'Uczniowie uczestniczyli w spotkaniu z [policjantem / pielęgniarką szkolną].',
        'Realizowano działania promujące zdrowy styl życia i aktywność fizyczną.'
      ]],
      ['Współpraca z rodzicami', [
        'Odbyły się [ ] zebrania z rodzicami oraz konsultacje indywidualne.',
        'Rodzice aktywnie wspierali organizację uroczystości i wycieczek klasowych.',
        'Kontakt z rodzicami odbywał się na bieżąco przez dziennik elektroniczny.'
      ]],
      ['Pomoc psychologiczno-pedagogiczna', [
        'Realizowano zalecenia zawarte w opiniach i orzeczeniach poradni psychologiczno-pedagogicznej.',
        'Współpracowano z pedagogiem i psychologiem szkolnym.',
        'Wymagania edukacyjne dostosowano do indywidualnych potrzeb i możliwości uczniów.'
      ]],
      ['Wnioski do dalszej pracy', [
        'Kontynuować działania integrujące zespół klasowy.',
        'Systematycznie monitorować frekwencję i punktualność uczniów.',
        'Rozwijać umiejętność rozwiązywania konfliktów bez przemocy.',
        'Motywować uczniów do udziału w konkursach i zajęciach dodatkowych.',
        'Zacieśnić współpracę z rodzicami uczniów mających trudności.'
      ]]
    ],
    mistakes: [
      'Same ogólniki („klasa pracowała dobrze”) bez liczb i przykładów.',
      'Nazwiska uczniów przy informacjach o trudnościach, zdrowiu czy diagnozach – w sprawozdaniu wystarczą liczby i ogólne informacje.',
      'Wnioski niezwiązane z opisanymi problemami albo ich brak.',
      'Kopiowanie zeszłorocznego sprawozdania bez aktualizacji danych.',
      'Rozbudowane opisy zamiast krótkich, konkretnych punktów.'
    ],
    faq: [
      ['Czy istnieje jeden obowiązujący wzór sprawozdania wychowawcy?', 'Nie. Przepisy nie narzucają jednego wzoru – zakres i formę sprawozdania ustala zwykle dyrektor szkoły. Sprawdź, czy w Twojej szkole obowiązuje własny formularz; jeśli tak, wypełnij jego punkty.'],
      ['Kiedy przygotowuje się sprawozdanie za I półrocze?', 'Zwykle po klasyfikacji śródrocznej, na posiedzenie rady pedagogicznej podsumowujące I półrocze. Dokładny termin podaje dyrekcja.'],
      ['Czy mogę napisać sprawozdanie z pomocą AI?', 'Tak, jako pomoc w redagowaniu: podaj liczby i ogólne informacje o klasie, bez nazwisk i danych wrażliwych uczniów. Przeczytaj i popraw wynik – za treść sprawozdania odpowiada wychowawca.'],
      ['Czym różni się sprawozdanie półroczne od rocznego?', 'Półroczne podsumowuje I półrocze i kończy się wnioskami do pracy w II półroczu. Roczne obejmuje cały rok szkolny, a wnioski dotyczą kolejnego roku.']
    ],
    tool: {
      name: 'EduSprawozdawca',
      url: 'edusprawozdania.html',
      campaign: 'sprawozdanie-wychowawcy',
      text: 'Wybierz szkołę lub przedszkole, wklej nagłówki wymagane w Twojej placówce (jeśli są) i dopisz krótkie notatki – liczby, wydarzenia, problemy, bez nazwisk uczniów. AI ułoży z tego sprawozdanie półroczne lub roczne. Za darmo, bez rejestracji.'
    }
  },
  {
    slug: 'wiadomosc-do-rodzica-przyklady.html',
    updated: '1 grudnia 2026',
    updatedIso: '2026-12-01',
    title: 'Wiadomość do rodziców – 8 przykładów: szkoła i przedszkole',
    description: 'Gotowe wiadomości do rodziców do skopiowania: szkoła i przedszkole. Zachowanie, słabsze oceny, konflikt, nieobecności, pochwała, zaproszenie na rozmowę, adaptacja i gryzienie.',
    kicker: 'Wzory i przykłady · Kontakt z rodzicami',
    h1: 'Wiadomość do rodziców – gotowe przykłady dla szkoły i przedszkola',
    short: 'Trudną wiadomość do rodzica najłatwiej napisać według prostego schematu: zacznij od czegoś dobrego o dziecku, opisz konkretną sytuację (fakty, bez ocen), pokaż troskę i zaproponuj wspólny krok – rozmowę, spotkanie albo prostą umowę. Krótko i spokojnie. Poniżej znajdziesz przykłady na najczęstsze sytuacje oraz zwroty do skopiowania.',
    rulesTitle: 'Jak napisać trudną wiadomość do rodzica',
    rules: [
      'Zacznij od mocnej strony dziecka albo od czegoś, co ostatnio się udało.',
      'Opisz konkretną sytuację: co się stało, kiedy i jak często – bez etykiet („niegrzeczny”, „leniwy”).',
      'Pisz o trosce i o dobru dziecka, a nie o swoim zmęczeniu czy irytacji.',
      'Zaproponuj konkretny krok: rozmowę telefoniczną, spotkanie albo wspólną umowę.',
      'Pisz krótko – poważne sprawy lepiej omówić w rozmowie, a wiadomość niech do niej zaprasza.',
      'Przed wysłaniem przeczytaj tekst oczami rodzica: czy po lekturze będzie chciał współpracować?'
    ],
    examplesNote: 'W miejsce [imię] wpisz imię dziecka dopiero w dzienniku i dopasuj formy (on/ona). Do narzędzi AI nie wpisuj imion ani nazwisk.',
    examples: [
      {
        label: 'Przykład 1: przeszkadzanie na lekcjach',
        meta: 'Zachowanie',
        text: `Dzień dobry,
piszę w sprawie [imię]. Widzę, że [imię] jest bardzo pomysłowy i chętnie zabiera głos, co bardzo cenię. W ostatnim tygodniu kilka razy zdarzyło się jednak, że podczas lekcji rozmawiał z kolegami i wstawał z miejsca, co utrudniało pracę jemu i innym uczniom. Rozmawialiśmy o tym w klasie i [imię] obiecał się postarać.
Zależy mi, żeby dobrze wykorzystywał swój potencjał. Czy moglibyśmy porozmawiać telefonicznie w tym tygodniu? Chętnie wspólnie ustalimy, jak możemy mu pomóc – w szkole i w domu.
Pozdrawiam serdecznie
[podpis]`
      },
      {
        label: 'Przykład 2: słabsze wyniki w nauce',
        meta: 'Nauka',
        text: `Dzień dobry,
chciałabym podzielić się obserwacją dotyczącą [imię]. [Imię] świetnie radzi sobie w pracy w grupie i ma ciekawe pomysły. Zauważyłam jednak, że od kilku tygodni trudniej jej skupić się na lekcjach, często nie ma potrzebnych przyborów, a ostatnie sprawdziany z [przedmiotu] wypadły słabiej niż wcześniej.
Chciałabym zrozumieć, co może być przyczyną, i wspólnie z Państwem pomóc jej wrócić do wcześniejszych wyników. Proponuję krótkie spotkanie lub rozmowę telefoniczną – proszę o informację, jaki termin Państwu odpowiada.
Z pozdrowieniami
[podpis]`
      },
      {
        label: 'Przykład 3: konflikt z kolegą na przerwie',
        meta: 'Bezpieczeństwo i relacje',
        text: `Dzień dobry,
chcę poinformować Państwa o sytuacji z dzisiejszej przerwy. Doszło do sprzeczki między [imię] a kolegą z klasy, która zakończyła się popchnięciem. Nikomu nic poważnego się nie stało. Porozmawiałam z obydwoma chłopcami, wyjaśniliśmy sytuację i chłopcy się przeprosili.
Wiem, że [imię] na co dzień jest koleżeński, dlatego zależy mi, żeby takie sytuacje się nie powtarzały. Proszę o rozmowę z synem w domu – warto wspólnie zastanowić się, co może zrobić następnym razem, gdy poczuje złość. W razie pytań jestem do dyspozycji.
Pozdrawiam
[podpis]`
      },
      {
        label: 'Przykład 4: nieobecności i spóźnienia',
        meta: 'Frekwencja',
        text: `Dzień dobry,
zwracam się w sprawie frekwencji [imię]. W ostatnim miesiącu [imię] miała [5] nieusprawiedliwionych nieobecności i kilka spóźnień na pierwszą lekcję. Martwię się, bo omijają ją ważne treści, a w klasie brakuje jej pomysłów.
Proszę o usprawiedliwienie nieobecności zgodnie z zasadami szkoły i o kontakt, jeśli dzieje się coś, o czym powinnam wiedzieć – wspólnie poszukamy rozwiązania.
Z pozdrowieniami
[podpis]`
      },
      {
        label: 'Przykład 5: pochwała',
        meta: 'Dobra wiadomość',
        text: `Dzień dobry,
chcę podzielić się dobrą wiadomością: [imię] w tym tygodniu świetnie poradził sobie z [zadaniem / występem / pracą w grupie]. Widać, że włożył w to dużo pracy, a jego pomysł zainspirował całą klasę. Proszę przekazać mu ode mnie gratulacje – zasłużył na nie!
Pozdrawiam serdecznie
[podpis]`
      },
      {
        label: 'Przykład 6: zaproszenie na rozmowę',
        meta: 'Spotkanie',
        text: `Dzień dobry,
chciałabym porozmawiać z Państwem o tym, jak [imię] odnajduje się w klasie. Mam kilka obserwacji, którymi chcę się podzielić, i jestem ciekawa Państwa spojrzenia – razem łatwiej będzie nam wspierać [imię].
Czy pasowałoby Państwu spotkanie w [dzień] o [godzina] albo krótka rozmowa telefoniczna? Jeśli ten termin nie odpowiada, proszę zaproponować inny.
Z pozdrowieniami
[podpis]`
      },
      {
        label: 'Przykład 7: przedszkole – trudna adaptacja',
        meta: 'Przedszkole',
        text: `Dzień dobry,
chcę opowiedzieć, jak mija [imię] czas w przedszkolu. Poranne rozstania są wciąż trudne – [imię] płacze przez kilka minut po wyjściu rodzica, ale potem daje się zaprosić do zabawy klockami i chętnie siada przy stole do śniadania. Najlepiej czuje się przy spokojnych zabawach w małej grupie.
Z doświadczenia wiem, że pomaga krótkie, spokojne pożegnanie i ten sam rytuał każdego dnia (np. przytulenie i „widzimy się po obiedzie”). Jeśli chcą Państwo, możemy porozmawiać przy odbiorze dziecka, jak wygląda to w domu.
Pozdrawiam serdecznie
[podpis]`
      },
      {
        label: 'Przykład 8: przedszkole – gryzienie i popychanie w zabawie',
        meta: 'Przedszkole · Bezpieczeństwo',
        text: `Dzień dobry,
chcę poinformować Państwa o dzisiejszej sytuacji. Podczas zabawy w kąciku [imię] dwukrotnie ugryzł kolegę, gdy ten zabrał mu zabawkę. Dzieciom nic poważnego się nie stało. Zatrzymałam zabawę, nazwaliśmy razem emocje i ćwiczyliśmy, jak powiedzieć „to moje, oddaj”.
W tym wieku dzieci często reagują tak, gdy brakuje im słów. Zależy mi, żebyśmy uczyli [imię] tego samego w przedszkolu i w domu. Czy możemy krótko porozmawiać przy odbiorze?
Pozdrawiam
[podpis]`
      }
    ],
    phrases: [
      ['Na początek', [
        'Chcę podzielić się obserwacją dotyczącą [imię].',
        'Widzę, że [imię] chętnie… – bardzo to cenię.',
        'Piszę, bo zależy mi, żeby [imię] dobrze czuł się w klasie.'
      ]],
      ['Opis sytuacji', [
        'W ostatnim tygodniu kilka razy zdarzyło się, że…',
        'Podczas dzisiejszej przerwy doszło do…',
        'Zauważyłam, że od kilku tygodni…'
      ]],
      ['Troska i współpraca', [
        'Zależy mi, żeby [imię] dobrze wykorzystywał swój potencjał.',
        'Chciałabym zrozumieć, co może być przyczyną.',
        'Razem łatwiej będzie nam pomóc [imię].'
      ]],
      ['Propozycja', [
        'Czy moglibyśmy porozmawiać telefonicznie w tym tygodniu?',
        'Proponuję krótkie spotkanie – proszę o informację, jaki termin Państwu odpowiada.',
        'Proponuję prostą umowę, a za dwa tygodnie wspólnie sprawdzimy efekty.'
      ]],
      ['Zakończenie', [
        'W razie pytań jestem do dyspozycji.',
        'Dziękuję za współpracę.',
        'Pozdrawiam serdecznie'
      ]]
    ],
    mistakes: [
      'Etykiety i oceny dziecka („jest niegrzeczny”, „leniwy”) zamiast opisu sytuacji.',
      'Pisanie w emocjach – lepiej odczekać i przeczytać wiadomość jeszcze raz.',
      'Lista wszystkich przewinień z całego semestru w jednej wiadomości.',
      'Przerzucanie odpowiedzialności („proszę coś z tym zrobić”) bez propozycji współpracy.',
      'Wielkie litery, wykrzykniki i ironia – w piśmie brzmią ostrzej niż w rozmowie.',
      'Opisywanie innych dzieci z imienia i nazwiska.'
    ],
    faq: [
      ['Czy trudne sprawy omawiać przez e-dziennik?', 'Wiadomość dobrze sprawdza się do krótkiej informacji i umówienia rozmowy. Poważne sprawy – np. przemoc, zdrowie czy powtarzające się problemy – lepiej omówić osobiście lub telefonicznie, zgodnie z procedurami szkoły.'],
      ['Jak pisać, żeby rodzic nie poczuł się atakowany?', 'Zacznij od mocnej strony dziecka, opisz fakty bez ocen, pokaż troskę i zaproponuj konkretny wspólny krok. Krótka, spokojna wiadomość działa lepiej niż długa lista zarzutów.'],
      ['Co zrobić, gdy rodzic odpowiada nerwowo?', 'Odpowiedz krótko i spokojnie, podziękuj za odpowiedź i zaproponuj rozmowę – w razie potrzeby z udziałem pedagoga lub dyrekcji. Nie prowadź sporu w wiadomościach.'],
      ['Czym różni się wiadomość do rodziców w przedszkolu?', 'W przedszkolu częściej rozmawia się przy odbiorze dziecka, więc wiadomość bywa krótsza i zaprasza do rozmowy. Opisuj prosto, co się wydarzyło i co zrobiłaś, i pokaż, że to typowe dla wieku zachowanie, nad którym pracujecie razem.'],
      ['Czy mogę użyć AI do napisania wiadomości?', 'Tak – opisz sytuację bez imienia i nazwiska dziecka, a AI pomoże nadać jej spokojny ton. Gotowy tekst przeczytaj, uzupełnij i dopiero wtedy wyślij.']
    ],
    tool: {
      name: 'EduDialog',
      url: 'edudialog.html?mode=nvc',
      campaign: 'wiadomosc-do-rodzica',
      text: 'Wpisz, co się stało – nawet nerwowo, ale bez imienia dziecka – a EduDialog zamieni to w spokojną, profesjonalną wiadomość do rodzica: pozytyw, fakty i propozycja współpracy. Za darmo, bez rejestracji.'
    }
  },
  {
    slug: 'opinia-o-uczniu-do-poradni-przyklady.html',
    updated: '1 grudnia 2026',
    updatedIso: '2026-12-01',
    title: 'Opinia o uczniu do poradni – wypełniony przykład i wzór 2026',
    description: 'Przykład wypełnionej opinii o uczniu dla poradni i zespołu orzekającego (od 1.09.2026, obszary ICF), druga opinia przy diagnozie, zwroty do skopiowania i wzór Word.',
    kicker: 'Wzory i przykłady · Pomoc psychologiczno-pedagogiczna',
    h1: 'Opinia o uczniu do poradni psychologiczno-pedagogicznej – wzór i przykłady',
    short: 'Opinia przedszkola lub szkoły o funkcjonowaniu dziecka pomaga poradni zrozumieć, jak radzi sobie ono na co dzień. Gdy sprawa trafia do zespołu orzekającego (np. orzeczenie o potrzebie kształcenia specjalnego), dyrektor przekazuje opinię w ciągu 10 dni, a od 1 września 2026 r. jej treść określa § 7 ust. 6–7 rozporządzenia z 2 marca 2026 r. W innych sprawach, np. przy diagnozie trudności w nauce, przepisy nie narzucają treści – poradnie często mają własne formularze. W obu przypadkach liczą się konkretne obserwacje, mocne strony i efekty dotychczasowej pomocy, a nie stawianie diagnoz.',
    rulesTitle: 'Co musi zawierać opinia dla zespołu orzekającego (od 1 września 2026 r.)',
    rules: [
      'Datę wydania opinii oraz imię i nazwisko dziecka lub ucznia (§ 7 ust. 6 pkt 1–2).',
      'Informację o funkcjonowaniu w przedszkolu lub szkole – trudności, mocne strony i uzdolnienia rozpoznane przez nauczycieli i specjalistów (pkt 3).',
      'Opis funkcjonowania w obszarach aktywności i uczestniczenia według ICF: 5 obszarów u dziecka w wieku przedszkolnym, 7 u ucznia (§ 7 ust. 7) – oraz zakres i rodzaj trudności w realizacji programu.',
      'Aktualną WOPFU – u ucznia objętego kształceniem specjalnym (pkt 4); aktualną okresową ocenę funkcjonowania – przy zajęciach rewalidacyjno-wychowawczych (pkt 5).',
      'Działania nauczycieli i specjalistów, formy i zakres udzielonej pomocy, okres jej udzielania i efekty (pkt 6).',
      'Wnioski dotyczące dalszej pracy z dzieckiem lub uczniem (pkt 7).',
      'Termin: 10 dni od prośby przewodniczącego zespołu lub rodzica; kopię otrzymują rodzice (§ 7 ust. 3–5).'
    ],
    examplesNote: 'Dane w nawiasach kwadratowych uzupełnij dopiero w dokumencie szkoły. Do narzędzi AI wpisuj wyłącznie anonimowe obserwacje – bez imienia, nazwiska i diagnoz.',
    examples: [
      {
        label: 'Przykład 1: opinia dla zespołu orzekającego – uczeń klasy 4 z orzeczeniem',
        meta: 'Układ wg § 7 ust. 6–7 · od 1 września 2026 r.',
        text: `Opinia o funkcjonowaniu ucznia w szkole – dla zespołu orzekającego [nazwa poradni]
Data wydania opinii: [data]
Imię i nazwisko ucznia: [imię i nazwisko], klasa [4a], [nazwa szkoły]
Opinia przekazana na prośbę przewodniczącego zespołu orzekającego z dnia [data].

1. Mocne strony i uzdolnienia
Uczeń ma bardzo dobrą pamięć i szeroką wiedzę o przyrodzie i technice, chętnie pracuje z komputerem. Jest słowny i przestrzega zasad, gdy są zapisane i przewidywalne.

2. Funkcjonowanie w obszarach aktywności i uczestniczenia (ICF)
Uczenie się i stosowanie wiedzy: szybko zapamiętuje fakty i definicje; trudniej mu rozumieć teksty literackie i wnioskować o intencjach bohaterów. Najlepiej pracuje z instrukcją zapisaną krok po kroku.
Ogólne zadania i obowiązki: samodzielnie wykonuje zadania o jasnej strukturze; przy zmianie planu dnia potrzebuje wcześniejszej zapowiedzi i wsparcia nauczyciela.
Porozumiewanie się: wypowiada się poprawnie i chętnie na tematy swoich zainteresowań; ma trudność z rozmową na tematy proponowane przez innych i z rozumieniem żartów.
Motoryka, poruszanie się, w tym aktywność manualna: porusza się sprawnie; pismo jest mało czytelne, przy dłuższym pisaniu ręcznym szybko się męczy.
Dbanie o siebie, samoobsługa i samodzielność: jest samodzielny w czynnościach samoobsługowych; potrzebuje przypomnienia o przygotowaniu stroju na wychowanie fizyczne.
Życie domowe (według informacji od rodziców): pomaga w prostych obowiązkach domowych według stałego planu; źle znosi nieprzewidziane zmiany.
Wzajemne kontakty i związki międzyludzkie, życie w społeczności szkolnej i lokalnej: ma jednego bliskiego kolegę; w hałasie na przerwach szuka spokojnego miejsca; przy przeciążeniu wycofuje się lub płacze.

3. Zakres i rodzaj trudności w realizacji programu nauczania
Trudności dotyczą głównie języka polskiego (rozumienie tekstów literackich, dłuższe wypowiedzi pisemne) oraz zajęć wymagających pracy w dużej grupie.

4. Dokumenty stanowiące część opinii
Aktualna wielospecjalistyczna ocena poziomu funkcjonowania ucznia (WOPFU) z dnia [data].

5. Działania, formy pomocy, okres i efekty
Zajęcia rozwijające kompetencje emocjonalno-społeczne (1 godz. tygodniowo, od [września 2025 r.]) – uczeń częściej sygnalizuje potrzebę przerwy, zamiast wychodzić z sali. Zajęcia rewalidacyjne (2 godz. tygodniowo) – poprawa w organizowaniu własnej pracy. Dostosowania: zapowiadanie zmian w planie, wydłużony czas pracy pisemnej, możliwość pisania na komputerze – częściowe efekty.

6. Wnioski dotyczące dalszej pracy
Kontynuować zajęcia rozwijające kompetencje społeczne i rewalidację, utrzymać przewidywalny plan dnia i możliwość krótkich przerw, wykorzystywać zainteresowania przyrodnicze ucznia jako podstawę pracy w grupie.

[podpis dyrektora] – opinię przygotował zespół: [wychowawca, nauczyciel wspomagający, pedagog specjalny]`
      },
      {
        label: 'Przykład 2: informacja dla poradni przy diagnozie – uczeń klasy 2',
        meta: 'Treści nie określa przepis – uniwersalny układ',
        text: `Informacja o funkcjonowaniu ucznia [imię i nazwisko], klasa [2b], [nazwa szkoły]
Okres obserwacji: [wrzesień–listopad 2026]. Informacja przygotowana na prośbę rodziców w związku z diagnozą w poradni.

Funkcjonowanie w nauce
Uczeń czyta głoskując, wolno, często zgaduje końcówki wyrazów; myli litery o podobnym kształcie (b–d, p–g). Rozumie krótkie teksty czytane przez nauczyciela, gorzej – czytane samodzielnie. W pisaniu ze słuchu opuszcza i przestawia litery, pismo jest mało czytelne. Dobrze radzi sobie z liczeniem w zakresie 20 i z zadaniami praktycznymi.

Funkcjonowanie społeczno-emocjonalne
Jest koleżeński i lubiany. Gdy ma czytać na głos przy klasie, widoczne jest napięcie – czasem odmawia lub mówi, że „nie umie”.

Mocne strony
Bogate słownictwo w wypowiedziach ustnych, duża wiedza przyrodnicza, zdolności manualne. Najlepiej pracuje, gdy polecenia są podawane krok po kroku i wsparte obrazkiem.

Dotychczasowa pomoc
Od [października] uczestniczy w zajęciach korekcyjno-kompensacyjnych (1 godz. tygodniowo). Stosowane dostosowania: wydłużony czas pracy, czytanie poleceń przez nauczyciela, ocenianie przede wszystkim treści wypowiedzi pisemnej. Widoczne są niewielkie postępy w technice czytania.

Współpraca z rodzicami
Rodzice są zaangażowani i codziennie czytają z dzieckiem w domu.

Pytania do poradni
Prosimy o diagnozę przyczyn trudności w czytaniu i pisaniu oraz wskazanie form pomocy i dostosowań wymagań edukacyjnych.

[data] [podpis wychowawcy]`
      }
    ],
    phrases: [
      ['Uczenie się i stosowanie wiedzy', [
        'Czyta głoskując, wolno, często zgaduje końcówki wyrazów.',
        'Ma trudności z utrzymaniem uwagi na zadaniu dłużej niż kilka minut.',
        'Lepiej przyswaja treści podawane wizualnie niż słownie.',
        'Rozumie polecenia podawane krok po kroku.'
      ]],
      ['Ogólne zadania i obowiązki', [
        'Samodzielnie wykonuje zadania o jasnej strukturze.',
        'Pracuje w wolnym tempie i potrzebuje dodatkowego czasu na wykonanie poleceń.',
        'Przy zmianie planu dnia potrzebuje wcześniejszej zapowiedzi.'
      ]],
      ['Porozumiewanie się i kontakty z innymi', [
        'Wypowiada się chętnie na tematy swoich zainteresowań.',
        'Nawiązuje pozytywne relacje z rówieśnikami i chętnie pomaga innym.',
        'W większej grupie się wycofuje, lepiej czuje się w pracy w parach.',
        'W sytuacjach niepowodzenia reaguje silnymi emocjami; po wyciszeniu potrafi rozmawiać o sytuacji.'
      ]],
      ['Motoryka, samoobsługa, życie domowe', [
        'Porusza się sprawnie; przy dłuższym pisaniu ręcznym szybko się męczy.',
        'Jest samodzielny w czynnościach samoobsługowych.',
        'Według informacji od rodziców pomaga w prostych obowiązkach domowych według stałego planu.'
      ]],
      ['Pomoc, efekty i wnioski', [
        'Uczestniczy w zajęciach korekcyjno-kompensacyjnych (1 godz. tygodniowo).',
        'Stosowane są dostosowania: wydłużony czas pracy, polecenia dzielone na etapy, miejsce blisko nauczyciela.',
        'Zastosowane działania przynoszą częściowe efekty.',
        'Prosimy o wskazanie form pomocy i dostosowań wymagań edukacyjnych.'
      ]]
    ],
    mistakes: [
      'Stawianie diagnozy („ma ADHD”, „jest dyslektykiem”) zamiast opisu obserwacji – diagnozę stawiają specjaliści.',
      'Same trudności, bez mocnych stron, uzdolnień i warunków, w których uczeń radzi sobie dobrze.',
      'Pominięcie obszarów ICF albo aktualnej WOPFU w opinii dla zespołu orzekającego (od 1 września 2026 r.).',
      'Ogólniki bez przykładów – brak informacji, jak często i w jakich sytuacjach pojawiają się trudności.',
      'Brak informacji o dotychczasowej pomocy i jej efektach.',
      'Wpisywanie imienia, nazwiska lub diagnoz dziecka do narzędzi AI.'
    ],
    faq: [
      ['Kiedy szkoła przygotowuje opinię o funkcjonowaniu ucznia dla poradni?', 'Na prośbę przewodniczącego zespołu orzekającego albo wnioskodawcy (rodzica). Dyrektor przekazuje opinię w terminie 10 dni od otrzymania prośby, a kopię otrzymują rodzice (§ 7 ust. 2–5 rozporządzenia Ministra Edukacji z 2 marca 2026 r., Dz.U. 2026 poz. 428).'],
      ['Czy jest obowiązkowy wzór opinii?', 'Przepisy nie narzucają wzoru graficznego, ale od 1 września 2026 r. określają treść opinii dla zespołu orzekającego (§ 7 ust. 6–7): datę, imię i nazwisko, informację o funkcjonowaniu w obszarach ICF z trudnościami, mocnymi stronami i uzdolnieniami, aktualną WOPFU u ucznia objętego kształceniem specjalnym, podjęte działania z efektami oraz wnioski. W innych sprawach poradnie często mają własne formularze.'],
      ['Czy poradnia wyda opinię o dysleksji uczniowi klasy 2?', 'Opinię o specyficznych trudnościach w uczeniu się poradnia może wydać nie wcześniej niż po ukończeniu klasy III szkoły podstawowej (§ 3 ust. 1 rozporządzenia w sprawie oceniania, klasyfikowania i promowania uczniów). Wcześniej szkoła może opisać obserwacje i objąć dziecko pomocą psychologiczno-pedagogiczną.'],
      ['Czy w opinii mogę napisać, że podejrzewam np. ADHD?', 'Lepiej opisać obserwacje i sformułować pytania do poradni. Diagnozę stawiają specjaliści.'],
      ['Czy mogę użyć AI do napisania opinii?', 'Tak, do uporządkowania i zredagowania anonimowych notatek – bez imienia, nazwiska i diagnoz. Dane ucznia uzupełnij dopiero w dokumencie szkoły, a całość uważnie sprawdź: to szkoła odpowiada za treść opinii.']
    ],
    legal: [
      ['§ 7 rozporządzenia Ministra Edukacji z 2 marca 2026 r. w sprawie orzeczeń i opinii wydawanych przez zespoły orzekające (Dz.U. 2026 poz. 428) – obowiązuje od 14.04.2026, § 7 ust. 6–7 od 1.09.2026', 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260000428'],
      ['§ 3 ust. 1 rozporządzenia w sprawie oceniania, klasyfikowania i promowania uczniów i słuchaczy (tekst jedn. Dz.U. 2023 poz. 2572 ze zm.)', 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20230002572'],
      ['Gotowy wzór opinii do pobrania (Word) – układ wg § 7 ust. 6–7', 'edudruki.html']
    ],
    tool: {
      name: 'EduDialog',
      url: 'edudialog.html?mode=ppp',
      campaign: 'opinia-do-poradni',
      text: 'Otwiera się od razu w trybie „Opinia (PPP / IPET)”: wpisz potoczne, anonimowe notatki (bez imienia i nazwiska), a AI zamieni je w uporządkowany, profesjonalny fragment opinii – z mocnymi stronami ucznia i obszarami ICF. Za darmo, bez rejestracji.'
    }
  },
  {
    slug: 'opinia-wychowawcy-o-uczniu-przyklady.html',
    updated: '16 listopada 2026',
    updatedIso: '2026-11-16',
    title: 'Opinia wychowawcy o uczniu – przykłady i zwroty | EduBox AI',
    description: 'Opinia wychowawcy o uczniu: trzy gotowe przykłady (klasa 1, klasa 5, klasa 7), układ krok po kroku, zwroty do skopiowania i błędy, których warto unikać.',
    kicker: 'Wzory i przykłady · Opinie o uczniu',
    h1: 'Opinia wychowawcy o uczniu – przykłady dla klas 1–3 i 4–8',
    short: 'Opinia wychowawcy to krótki, rzeczowy opis tego, jak uczeń funkcjonuje w klasie: w nauce, w relacjach i w codziennych obowiązkach. Pisze się ją najczęściej dla poradni, na prośbę rodziców albo innej instytucji. Dobra opinia opiera się na konkretnych obserwacjach z podanym okresem, zaczyna od mocnych stron, opisuje trudności bez etykiet i mówi, jaka pomoc była już stosowana i z jakim skutkiem. Wychowawca opisuje, nie diagnozuje.',
    rulesTitle: 'Jak ułożyć opinię wychowawcy – krok po kroku',
    rules: [
      'Nagłówek: dla kogo i w jakim celu powstaje opinia, okres obserwacji, od kiedy znasz ucznia.',
      'Mocne strony i zainteresowania – co uczniowi wychodzi i w jakich warunkach pracuje najlepiej.',
      'Nauka: tempo pracy, koncentracja, samodzielność, czytanie, pisanie, liczenie – z przykładami sytuacji.',
      'Relacje i emocje: kontakty z rówieśnikami i dorosłymi, reakcje na trudność, porażkę i zmianę.',
      'Dotychczasowa pomoc: zajęcia, dostosowania, rozmowy – od kiedy i z jakim efektem.',
      'Współpraca z rodzicami – krótko i neutralnie, bez ocen rodziny.',
      'Wnioski albo pytania do adresata. Data i podpis; opinię szkoły podpisuje dyrektor, jeśli tak stanowią zasady placówki.'
    ],
    examplesNote: 'Dane w nawiasach kwadratowych uzupełnij dopiero w dokumencie szkoły. Do narzędzi AI wpisuj wyłącznie anonimowe obserwacje – bez imienia, nazwiska i diagnoz.',
    examples: [
      {
        label: 'Przykład 1: uczeń klasy 1 – trudności z koncentracją i adaptacją',
        meta: 'Edukacja wczesnoszkolna · dla poradni, na prośbę rodziców',
        text: `Opinia wychowawcy o uczniu [imię i nazwisko], klasa [1b], [nazwa szkoły]
Okres obserwacji: [wrzesień–listopad 2026]. Opinia przygotowana na prośbę rodziców w związku z wizytą w poradni.

Mocne strony
Uczeń jest ciekawy świata, zadaje dużo pytań i chętnie opowiada o swoich zainteresowaniach (zwierzęta, klocki konstrukcyjne). Dobrze liczy w zakresie 10 i szybko zapamiętuje wierszyki oraz piosenki.

Funkcjonowanie w nauce
Pracuje krótko: po kilku minutach odkłada przybory, wstaje z miejsca albo zagaduje kolegów. Zadanie kończy, gdy nauczyciel siedzi obok i dzieli polecenie na etapy. Rozpoznaje większość poznanych liter, ale myli te o podobnym kształcie. Pisze z dużym naciskiem, szybko się męczy i niechętnie podejmuje ćwiczenia grafomotoryczne.

Funkcjonowanie społeczne i emocjonalne
Chętnie bawi się z rówieśnikami, ma w klasie dwóch stałych kolegów. Trudno mu czekać na swoją kolej; gdy przegrywa w grze, reaguje płaczem lub odejściem od grupy. Uspokaja się po kilku minutach w spokojnym kącie sali.

Dotychczasowa pomoc
Miejsce w pierwszej ławce, krótkie przerwy ruchowe co kilkanaście minut, polecenia podawane pojedynczo, plan dnia w obrazkach. Po wprowadzeniu przerw ruchowych uczeń częściej kończy rozpoczętą pracę.

Współpraca z rodzicami
Rodzice są w stałym kontakcie z wychowawcą i stosują w domu te same zasady pracy.

Pytania do poradni
Prosimy o ocenę przyczyn trudności z koncentracją i grafomotoryką oraz o wskazanie form pomocy.

[data] [podpis wychowawcy]`
      },
      {
        label: 'Przykład 2: uczennica klasy 5 – trudności w relacjach z rówieśnikami',
        meta: 'Klasy 4–8 · dla poradni',
        text: `Opinia wychowawcy o uczennicy [imię i nazwisko], klasa [5a], [nazwa szkoły]
Okres obserwacji: [wrzesień 2025 – listopad 2026]. Wychowawcą klasy jestem od [września 2025 r.].

Mocne strony
Uczennica jest sumienna, starannie prowadzi zeszyty i terminowo oddaje prace. Ma zdolności plastyczne, chętnie przygotowuje dekoracje klasowe. Uzyskuje dobre i bardzo dobre oceny z większości przedmiotów.

Funkcjonowanie w nauce
Pracuje samodzielnie i w równym tempie. Rzadko zgłasza się do odpowiedzi; zapytana odpowiada poprawnie, ale cicho i krótko. Przed sprawdzianami zgłasza ból brzucha.

Funkcjonowanie społeczne i emocjonalne
Od początku roku szkolnego większość przerw spędza sama, najczęściej w bibliotece. W pracy w grupie wykonuje przydzielone zadanie, lecz nie proponuje własnych pomysłów. Dwukrotnie w tym semestrze zgłosiła wychowawcy, że koleżanki nie chcą z nią siedzieć. Na uwagi rówieśników reaguje wycofaniem, nie odpowiada na zaczepki.

Dotychczasowa pomoc
Rozmowy z wychowawcą i pedagogiem szkolnym, zajęcia integracyjne w klasie, praca w stałych małych zespołach dobieranych przez nauczyciela. Uczennica chętniej współpracuje w zespole, w którym jest koleżanka z koła plastycznego.

Współpraca z rodzicami
Rodzice uczestniczą w zebraniach i zgłaszają, że córka niechętnie mówi w domu o szkole.

Wnioski
Wskazane jest dalsze wsparcie w budowaniu relacji z rówieśnikami oraz konsultacja w zakresie radzenia sobie z napięciem przed sprawdzianami.

[data] [podpis wychowawcy]`
      },
      {
        label: 'Przykład 3: uczeń klasy 7 – spadek wyników i nieobecności',
        meta: 'Klasy 4–8 · na prośbę rodziców',
        text: `Opinia wychowawcy o uczniu [imię i nazwisko], klasa [7c], [nazwa szkoły]
Okres obserwacji: [wrzesień–listopad 2026], z odniesieniem do poprzedniego roku szkolnego.

Mocne strony
Uczeń ma dużą wiedzę z historii i informatyki, dobrze wypowiada się ustnie. W klasie jest lubiany, potrafi rozładować napięcie żartem.

Funkcjonowanie w nauce
W poprzednim roku szkolnym uzyskiwał oceny dobre. Od września oceny z matematyki, fizyki i języka polskiego obniżyły się do dopuszczających. Często nie ma zeszytu ani odrobionych zadań. Na lekcjach bywa senny. W tym semestrze ma [18] godzin nieobecności, w większości na pierwszych lekcjach.

Funkcjonowanie społeczne i emocjonalne
W kontaktach z dorosłymi jest uprzejmy. Zapytany o przyczyny trudności odpowiada krótko, że „nie ma siły”. Zrezygnował z zajęć koła informatycznego, w których wcześniej chętnie uczestniczył.

Dotychczasowa pomoc
Rozmowy z wychowawcą i pedagogiem, ustalenie terminów zaliczeń, zajęcia wyrównawcze z matematyki (uczeń był na dwóch z sześciu spotkań).

Współpraca z rodzicami
Rodzice zostali poinformowani o nieobecnościach i ocenach; potwierdzają, że syn późno zasypia i trudno go obudzić.

Wnioski
Zmiana w funkcjonowaniu ucznia jest wyraźna i utrzymuje się od około trzech miesięcy. Prosimy o konsultację i wskazanie, jak szkoła może go wspierać.

[data] [podpis wychowawcy]`
      }
    ],
    phrases: [
      ['Mocne strony', [
        'Jest sumienny i terminowo wykonuje powierzone zadania.',
        'Chętnie dzieli się wiedzą na tematy, które go interesują.',
        'Najlepiej pracuje, gdy zna plan zajęć i kolejne kroki.',
        'Jest lubiany przez rówieśników i chętnie pomaga innym.'
      ]],
      ['Nauka i praca na lekcji', [
        'Pracuje w wolnym tempie i potrzebuje dodatkowego czasu.',
        'Kończy zadanie, gdy polecenie jest podzielone na etapy.',
        'Rzadko zgłasza się do odpowiedzi; zapytany odpowiada poprawnie.',
        'Od początku semestru jego oceny z [przedmiotu] wyraźnie się obniżyły.'
      ]],
      ['Relacje i emocje', [
        'Większość przerw spędza w towarzystwie jednego kolegi.',
        'W sytuacji niepowodzenia wycofuje się i potrzebuje czasu na uspokojenie.',
        'Trudno mu czekać na swoją kolej w zabawie i rozmowie.',
        'W kontaktach z dorosłymi jest uprzejmy i otwarty.'
      ]],
      ['Pomoc i wnioski', [
        'Od [miesiąca] uczestniczy w zajęciach [nazwa] w wymiarze 1 godziny tygodniowo.',
        'Zastosowane dostosowania przynoszą częściowe efekty.',
        'Rodzice są w stałym kontakcie z wychowawcą.',
        'Prosimy o wskazanie form pomocy możliwych do realizacji w szkole.'
      ]]
    ],
    mistakes: [
      'Etykiety zamiast opisu („leniwy”, „agresywny”, „nadpobudliwy”) – napisz, co uczeń robi, kiedy i jak często.',
      'Stawianie diagnozy. Wychowawca opisuje obserwacje, rozpoznanie należy do specjalistów.',
      'Same trudności, bez mocnych stron i bez sytuacji, w których uczeń radzi sobie dobrze.',
      'Brak okresu obserwacji i informacji o tym, co szkoła już zrobiła.',
      'Oceny rodziny i informacje o sytuacji domowej, które nie pochodzą z własnej obserwacji.',
      'Opisywanie innych uczniów z imienia i nazwiska.'
    ],
    faq: [
      ['Kto podpisuje opinię o uczniu?', 'To zależy od adresata i zasad obowiązujących w szkole. Opinię szkoły przekazywaną na zewnątrz zwykle podpisuje dyrektor, a przygotowuje wychowawca, często razem z nauczycielami i specjalistami. Sprawdź, jak reguluje to Twoja placówka.'],
      ['Jak długa powinna być opinia wychowawcy?', 'Zwykle wystarcza jedna strona. Ważniejsze od długości są konkretne przykłady sytuacji, okres obserwacji i informacja o dotychczasowej pomocy.'],
      ['Czy rodzic może zobaczyć opinię?', 'Opinia dotyczy dziecka, więc rodzice powinni znać jej treść. Dlatego warto pisać ją tak, żeby rodzic po lekturze widział w szkole sojusznika.'],
      ['Czy mogę użyć AI do napisania opinii wychowawcy?', 'Tak, do uporządkowania i zredagowania anonimowych notatek – bez imienia, nazwiska i diagnoz. Dane ucznia uzupełnij dopiero w dokumencie szkoły, a całość uważnie sprawdź.']
    ],
    extraLink: { url: 'opinia-o-uczniu-do-poradni-przyklady.html', text: 'Opinia dla zespołu orzekającego ma treść określoną w przepisach – zobacz wzór z obszarami ICF →' },
    tool: {
      name: 'EduDialog',
      url: 'edudialog.html?mode=ppp',
      campaign: 'opinia-wychowawcy',
      text: 'Wpisz potoczne, anonimowe notatki o uczniu (bez imienia i nazwiska), a EduDialog zamieni je w uporządkowany, rzeczowy tekst opinii – z mocnymi stronami i opisem trudności bez etykiet. Za darmo, bez rejestracji.'
    }
  },
  {
    slug: 'opinia-nauczyciela-przedmiotu-o-uczniu-przyklady.html',
    updated: '16 listopada 2026',
    updatedIso: '2026-11-16',
    title: 'Opinia nauczyciela przedmiotu o uczniu – przykłady | EduBox AI',
    description: 'Opinia nauczyciela przedmiotu o uczniu do poradni: przykłady od polonisty, matematyka i nauczyciela języka obcego, zwroty do skopiowania i typowe błędy.',
    kicker: 'Wzory i przykłady · Opinie o uczniu',
    h1: 'Opinia nauczyciela przedmiotu o uczniu – przykłady (język polski, matematyka, język obcy)',
    short: 'Poradnia albo wychowawca często proszą nauczyciela przedmiotu o krótką opinię: jak uczeń radzi sobie właśnie na tych lekcjach. Taka opinia ma być konkretna i przedmiotowa. Opisuje, co uczeń umie, z czym ma trudność, jakie błędy popełnia najczęściej, w jakich warunkach pracuje lepiej i jakie dostosowania nauczyciel już stosuje. Wystarczy pół strony, jeśli zawiera przykłady z zeszytu, sprawdzianów i pracy na lekcji.',
    rulesTitle: 'Co napisać w opinii nauczyciela przedmiotu',
    rules: [
      'Przedmiot, klasa, okres obserwacji i liczba godzin tygodniowo – adresat wie wtedy, na czym opierasz opinię.',
      'Co uczeń opanował i co jest jego mocną stroną na Twoich lekcjach.',
      'Rodzaj trudności z przykładami: typowe błędy w pracach pisemnych, w odpowiedziach ustnych, w zadaniach.',
      'Sposób pracy: tempo, koncentracja, samodzielność, reakcja na pomoc i na ocenę.',
      'Stosowane dostosowania i ich skutek – co pomaga, a co nie przyniosło efektu.',
      'Bez diagnoz i bez porównywania z innymi uczniami z nazwiska.'
    ],
    examplesNote: 'Dane w nawiasach kwadratowych uzupełnij dopiero w dokumencie szkoły. Do narzędzi AI wpisuj wyłącznie anonimowe obserwacje – bez imienia, nazwiska i diagnoz.',
    examples: [
      {
        label: 'Przykład 1: opinia nauczyciela języka polskiego – klasa 5',
        meta: 'Język polski · dla poradni',
        text: `Opinia nauczyciela języka polskiego o uczniu [imię i nazwisko], klasa [5b], [nazwa szkoły]
Okres obserwacji: [wrzesień 2025 – listopad 2026], 5 godzin tygodniowo.

Mocne strony
Uczeń chętnie uczestniczy w rozmowach o lekturach, trafnie opisuje bohaterów i ich motywy. Ma bogate słownictwo w wypowiedziach ustnych i dobrą pamięć słuchową – szybko uczy się tekstów na pamięć.

Czytanie
Czyta wolno, sylabizując dłuższe wyrazy, przekręca końcówki i gubi się w tekście. Tekst przeczytany przez nauczyciela rozumie dobrze; po samodzielnym cichym czytaniu odpowiada na pytania wybiórczo.

Pisanie
W pracach pisemnych popełnia liczne błędy: opuszcza litery i końcówki, myli „b” i „d”, nie stosuje poznanych zasad pisowni „rz/ż” i „ó/u”, choć potrafi je ustnie przytoczyć. Pismo jest mało czytelne, tempo pisania wolne – często nie kończy notatki z tablicy. Treść wypracowań jest ciekawa i logiczna, znacznie lepsza niż ich zapis.

Praca na lekcji
Pracuje chętnie, gdy może odpowiadać ustnie. Przy dłuższym pisaniu zniechęca się i przerywa pracę.

Stosowane dostosowania
Wydłużony czas na prace pisemne, czytanie poleceń przez nauczyciela, ocenianie treści oddzielnie od poprawności zapisu, możliwość odpowiedzi ustnej zamiast części kartkówek. Po wprowadzeniu dostosowań uczeń częściej oddaje ukończone prace.

[data] [podpis nauczyciela]`
      },
      {
        label: 'Przykład 2: opinia nauczyciela matematyki – klasa 6',
        meta: 'Matematyka · dla poradni',
        text: `Opinia nauczyciela matematyki o uczennicy [imię i nazwisko], klasa [6a], [nazwa szkoły]
Okres obserwacji: [wrzesień–listopad 2026], 4 godziny tygodniowo.

Mocne strony
Uczennica jest pracowita, prowadzi staranny zeszyt i regularnie odrabia zadania. Dobrze radzi sobie z geometrią: rysuje dokładnie, rozpoznaje figury i ich własności.

Rodzaj trudności
Nie ma utrwalonej tabliczki mnożenia – wyniki oblicza przez wielokrotne dodawanie albo liczy na palcach. Myli kolejność cyfr przy zapisie liczb wielocyfrowych, w działaniach pisemnych przestawia kolumny. Zadania tekstowe rozwiązuje poprawnie, gdy treść zostanie odczytana na głos i rozrysowana; samodzielnie często nie wie, od czego zacząć. Ułamki rozumie na konkretach (koła, paski), ma trudność z zapisem symbolicznym.

Praca na lekcji i reakcja na ocenę
Pracuje wolno i bardzo się stara. Na sprawdzianach zwykle nie kończy wszystkich zadań. Po słabej ocenie płacze i mówi, że „nigdy tego nie zrozumie”.

Stosowane dostosowania
Wydłużony czas na sprawdzianach, możliwość korzystania z tabliczki mnożenia, zadania tekstowe dzielone na kroki, ocenianie toku rozumowania, a nie tylko wyniku. Efekt: lepsze wyniki w zadaniach wieloetapowych, trudności rachunkowe utrzymują się.

[data] [podpis nauczyciela]`
      },
      {
        label: 'Przykład 3: opinia nauczyciela języka angielskiego – klasa 4',
        meta: 'Język obcy · na prośbę wychowawcy',
        text: `Opinia nauczyciela języka angielskiego o uczniu [imię i nazwisko], klasa [4c], [nazwa szkoły]
Okres obserwacji: [wrzesień–listopad 2026], 3 godziny tygodniowo.

Mocne strony
Uczeń dobrze rozumie polecenia i krótkie nagrania, chętnie powtarza i śpiewa. Ma dobrą wymowę. Aktywnie uczestniczy w zabawach językowych.

Rodzaj trudności
Słówka zapamiętuje ze słuchu, ale ma dużą trudność z ich zapisem – pisze je tak, jak słyszy. Na kartkówkach ze słownictwa uzyskuje oceny niedostateczne, a te same słowa poprawnie wypowiada ustnie. Przepisując z tablicy, opuszcza litery. Czytając na głos, zgaduje wyrazy po pierwszych literach.

Stosowane dostosowania
Sprawdzanie słownictwa ustnie lub przez dopasowanie obrazka do wyrazu, krótsze partie materiału, karty ze słówkami z ilustracjami. Przy sprawdzaniu ustnym uczeń uzyskuje oceny dobre.

[data] [podpis nauczyciela]`
      }
    ],
    phrases: [
      ['Język polski', [
        'Czyta wolno, przekręca końcówki wyrazów i gubi się w tekście.',
        'Zna zasady pisowni, ale nie stosuje ich w pracach pisemnych.',
        'Treść wypracowań jest logiczna, znacznie lepsza niż ich zapis.',
        'Chętnie wypowiada się ustnie i trafnie argumentuje.'
      ]],
      ['Matematyka', [
        'Nie ma utrwalonej tabliczki mnożenia, liczy na konkretach.',
        'W działaniach pisemnych przestawia cyfry i kolumny.',
        'Zadanie tekstowe rozwiązuje po odczytaniu treści na głos i rozrysowaniu.',
        'Rozumuje poprawnie, popełnia błędy rachunkowe.'
      ]],
      ['Języki obce i inne przedmioty', [
        'Słownictwo zapamiętuje ze słuchu, ma trudność z jego zapisem.',
        'Lepiej wypada w odpowiedziach ustnych niż w pracach pisemnych.',
        'Sprawnie wykonuje zadania praktyczne i doświadczenia.',
        'Notatkę z tablicy przepisuje wolno i z błędami.'
      ]],
      ['Dostosowania i ich efekty', [
        'Wydłużony czas pracy pisemnej przynosi wyraźną poprawę.',
        'Polecenia czytane przez nauczyciela uczeń wykonuje poprawnie.',
        'Oceniana jest treść wypowiedzi, a poprawność zapisu osobno.',
        'Mimo dostosowań trudności w [zakres] się utrzymują.'
      ]]
    ],
    mistakes: [
      'Ogólniki („słabo czyta”, „nie radzi sobie z matematyką”) bez przykładów błędów.',
      'Podawanie samych ocen – ocena nie mówi, na czym polega trudność.',
      'Rozpoznania w rodzaju „dysleksja” czy „dyskalkulia”. Nauczyciel opisuje objawy, diagnozę stawia poradnia.',
      'Pominięcie tego, co uczeń umie i w jakich warunkach pracuje lepiej.',
      'Brak informacji o dostosowaniach, które już stosujesz.',
      'Wpisywanie imienia, nazwiska lub diagnoz ucznia do narzędzi AI.'
    ],
    faq: [
      ['Czy opinia nauczyciela przedmiotu jest obowiązkowa?', 'Zwykle jest częścią informacji, którą szkoła przekazuje poradni, albo załącznikiem, o który prosi wychowawca lub rodzice. O tym, kto i w jakiej formie ją przygotowuje, decydują zasady przyjęte w szkole.'],
      ['Co jest najważniejsze dla poradni w opinii polonisty?', 'Konkretne przykłady: jak uczeń czyta, jakie błędy popełnia w pisaniu, czym różni się jego wypowiedź ustna od pisemnej oraz jakie dostosowania już działają. Warto dołączyć kopie kilku prac, jeśli szkoła i rodzice się na to zgadzają.'],
      ['Jak długa powinna być taka opinia?', 'Pół strony do jednej strony. Lepiej krótko i z przykładami niż długo i ogólnie.'],
      ['Czy mogę użyć AI do zredagowania opinii?', 'Tak – wpisz anonimowe obserwacje, bez imienia, nazwiska i diagnoz. Gotowy tekst sprawdź i uzupełnij dane dopiero w dokumencie szkoły.']
    ],
    extraLink: { url: 'opinia-wychowawcy-o-uczniu-przyklady.html', text: 'Zobacz też: opinia wychowawcy o uczniu – przykłady dla klas 1–3 i 4–8 →' },
    tool: {
      name: 'EduDialog',
      url: 'edudialog.html?mode=ppp',
      campaign: 'opinia-nauczyciela-przedmiotu',
      text: 'Wpisz w punktach, co widzisz na swoich lekcjach (anonimowo, bez imienia i nazwiska), a EduDialog ułoży z tego rzeczowy fragment opinii: mocne strony, rodzaj trudności i stosowane dostosowania. Za darmo, bez rejestracji.'
    }
  },
  {
    slug: 'opinia-o-dziecku-przedszkolnym-do-poradni-przyklady.html',
    updated: '16 listopada 2026',
    updatedIso: '2026-11-16',
    title: 'Opinia o dziecku w przedszkolu do poradni – wzór | EduBox AI',
    description: 'Opinia przedszkola o dziecku do poradni: układ w 5 obszarach ICF dla zespołu orzekającego, dwa przykłady (4-latek i 6-latek), zwroty do skopiowania i najczęstsze błędy.',
    kicker: 'Wzory i przykłady · Przedszkole',
    h1: 'Opinia o dziecku przedszkolnym do poradni – wzór i przykłady',
    short: 'Opinia nauczyciela przedszkola pokazuje poradni to, czego nie widać w gabinecie: jak dziecko bawi się, mówi, radzi sobie z emocjami i samoobsługą w grupie. Gdy sprawa trafia do zespołu orzekającego, od 1 września 2026 r. opinia opisuje funkcjonowanie dziecka w pięciu obszarach aktywności i uczestniczenia według ICF. W pozostałych sprawach przepisy nie narzucają układu, ale te same obszary dobrze porządkują obserwacje. Opisuj konkretne sytuacje i mocne strony dziecka, nie stawiaj diagnoz.',
    rulesTitle: 'Pięć obszarów, w których opisuje się dziecko w wieku przedszkolnym (opinia dla zespołu orzekającego)',
    rules: [
      'Uczenie się i stosowanie wiedzy – zabawa, zainteresowania, rozumienie poleceń, uwaga, pamięć.',
      'Zachowania społeczne we wzajemnych kontaktach – przystosowanie społeczne i emocjonalne: relacje z dziećmi i dorosłymi, emocje, reakcje na zmianę i odmowę.',
      'Porozumiewanie się – mowa, rozumienie, inne sposoby komunikowania potrzeb.',
      'Aktywność ruchowa – poruszanie się: sprawność na sali i w ogrodzie, sprawność rąk.',
      'Dbanie o siebie – jedzenie, ubieranie, toaleta, zgłaszanie potrzeb.',
      'Do tego: mocne strony dziecka, udzielana pomoc z okresem i efektami oraz wnioski do dalszej pracy.',
      'Pełną listę wymaganych elementów i terminów znajdziesz we wzorze opinii dla zespołu orzekającego.'
    ],
    examplesNote: 'Dane w nawiasach kwadratowych uzupełnij dopiero w dokumencie przedszkola. Do narzędzi AI wpisuj wyłącznie anonimowe obserwacje – bez imienia, nazwiska i diagnoz.',
    examples: [
      {
        label: 'Przykład 1: opinia dla zespołu orzekającego – dziecko 4-letnie',
        meta: 'Układ w 5 obszarach ICF · od 1 września 2026 r.',
        text: `Opinia o funkcjonowaniu dziecka w przedszkolu – dla zespołu orzekającego [nazwa poradni]
Data wydania opinii: [data]
Imię i nazwisko dziecka: [imię i nazwisko], grupa [4-latków], [nazwa przedszkola]
Dziecko uczęszcza do przedszkola od [września 2025 r.].

1. Mocne strony i uzdolnienia
Dziecko jest pogodne, lubi muzykę i zabawy ruchowe. Długo i z uwagą układa układanki oraz buduje z klocków. Dobrze zapamiętuje stały rytm dnia.

2. Funkcjonowanie w obszarach aktywności i uczestniczenia (ICF)
Uczenie się i stosowanie wiedzy: wybiera stale te same zabawy (klocki, układanki, samochody ustawiane w szeregu). W zajęciach przy stoliku uczestniczy kilka minut, przy wsparciu nauczyciela. Rozumie proste, pojedyncze polecenia poparte gestem lub obrazkiem.
Zachowania społeczne we wzajemnych kontaktach – przystosowanie społeczne i emocjonalne: bawi się obok dzieci, rzadko włącza się do wspólnej zabawy. Na zmianę aktywności lub hałas reaguje płaczem, zasłania uszy; uspokaja się w cichym kąciku sali po kilku minutach. Dobrze reaguje na zapowiedź zmiany pokazaną na planie dnia.
Porozumiewanie się: mówi pojedyncze słowa, potrzeby sygnalizuje gestem lub prowadząc dorosłego za rękę. Reaguje na swoje imię nie za każdym razem. Korzysta z kilku obrazków do wyboru zabawy.
Aktywność ruchowa – poruszanie się: biega i wspina się sprawnie. Niechętnie rysuje, kredkę trzyma całą dłonią.
Dbanie o siebie: je samodzielnie wybrane potrawy, z ograniczoną liczbą produktów. Przy ubieraniu potrzebuje pomocy. Korzysta z toalety z przypomnieniem dorosłego.

3. Działania, formy pomocy, okres i efekty
Od [października 2025 r.]: plan dnia w obrazkach, cichy kącik, zapowiadanie zmian, zajęcia z logopedą (2 razy w tygodniu) i z psychologiem (1 raz w tygodniu). Efekty: dziecko krócej płacze przy zmianie aktywności i zaczęło wskazywać obrazki, by poprosić o zabawę.

4. Wnioski dotyczące dalszej pracy
Kontynuować pracę z planem obrazkowym i komunikacją wspomagającą, stopniowo wydłużać udział w zajęciach grupowych, utrzymać stałą współpracę z rodzicami.

[podpis dyrektora] – opinię przygotowali: [wychowawca grupy, logopeda, psycholog]`
      },
      {
        label: 'Przykład 2: informacja dla poradni – dziecko 6-letnie przed pójściem do szkoły',
        meta: 'Treści nie określa przepis – uniwersalny układ',
        text: `Informacja o funkcjonowaniu dziecka [imię i nazwisko], grupa [6-latków], [nazwa przedszkola]
Okres obserwacji: [wrzesień–listopad 2026]. Informacja przygotowana na prośbę rodziców.

Mocne strony
Dziecko jest towarzyskie, chętnie opowiada, ma bogate słownictwo i dużą wiedzę o świecie. Lubi zabawy tematyczne i konstrukcyjne, często jest ich pomysłodawcą.

Zabawa i uczenie się
W zabawie dowolnej skupia się długo. W zajęciach przy stoliku szybko się zniechęca, zwłaszcza gdy trzeba rysować lub pisać po śladzie. Rozpoznaje kilka liter, liczy do dziesięciu, ma trudność z dzieleniem wyrazów na głoski.

Sprawność rąk
Nieprawidłowo trzyma kredkę, rysuje słabą linią, unika wycinania. Rysunki są ubogie w szczegóły w porównaniu z tym, jak dużo potrafi o nich opowiedzieć.

Emocje i relacje
Jest lubiane przez dzieci. Gdy coś nie wychodzi, mówi „nie umiem” i odkłada pracę; przy zachęcie i podzieleniu zadania na części kończy je.

Samodzielność
W pełni samodzielne w jedzeniu, ubieraniu i toalecie.

Dotychczasowa pomoc
Ćwiczenia usprawniające dłoń w formie zabawy (plastelina, nawlekanie, spinacze) 3 razy w tygodniu, krótsze zadania graficzne. Widoczna niewielka poprawa chwytu.

Pytania do poradni
Prosimy o ocenę sprawności grafomotorycznej i słuchu fonematycznego oraz wskazówki do pracy przed rozpoczęciem nauki w szkole.

[data] [podpis nauczyciela]`
      }
    ],
    phrases: [
      ['Zabawa i uczenie się', [
        'Najchętniej wybiera zabawy konstrukcyjne i układanki.',
        'W zajęciach przy stoliku uczestniczy kilka minut, przy wsparciu nauczyciela.',
        'Rozumie proste polecenia poparte gestem lub obrazkiem.',
        'Długo skupia się na zabawie, którą samo wybrało.'
      ]],
      ['Relacje i emocje', [
        'Bawi się obok dzieci, rzadko włącza się do wspólnej zabawy.',
        'Na zmianę aktywności reaguje płaczem; uspokaja się w cichym kąciku.',
        'Chętnie nawiązuje kontakt z dorosłymi.',
        'Gdy coś się nie udaje, odkłada pracę i potrzebuje zachęty.'
      ]],
      ['Mowa i porozumiewanie się', [
        'Mówi pojedyncze słowa, potrzeby sygnalizuje gestem.',
        'Wypowiada się zdaniami, mowa jest zrozumiała dla otoczenia.',
        'Zniekształca głoski [sz, ż, cz, dż], co utrudnia zrozumienie wypowiedzi.',
        'Korzysta z obrazków, by wybrać zabawę lub poprosić o pomoc.'
      ]],
      ['Ruch, samoobsługa i pomoc', [
        'Sprawnie biega i wspina się; niechętnie rysuje i wycina.',
        'Je samodzielnie, przy ubieraniu potrzebuje pomocy.',
        'Korzysta z toalety z przypomnieniem dorosłego.',
        'Plan dnia w obrazkach wyraźnie ułatwia dziecku zmianę aktywności.'
      ]]
    ],
    mistakes: [
      'Nazwy rozpoznań („autyzm”, „ADHD”, „opóźnienie”) zamiast opisu zachowania – diagnozę stawiają specjaliści.',
      'Porównania do „normy” i do innych dzieci zamiast opisu tego, co dziecko robi samodzielnie, a co z pomocą.',
      'Pominięcie mocnych stron i ulubionych zabaw – to od nich zaczyna się dalsza praca.',
      'Brak informacji, co przedszkole już wprowadziło i z jakim skutkiem.',
      'W opinii dla zespołu orzekającego: pominięcie któregoś z pięciu obszarów.',
      'Wpisywanie imienia, nazwiska lub diagnoz dziecka do narzędzi AI.'
    ],
    faq: [
      ['Kto przygotowuje opinię o dziecku w przedszkolu?', 'Zwykle nauczyciele grupy razem ze specjalistami pracującymi z dzieckiem. Opinię dla zespołu orzekającego przekazuje dyrektor, na prośbę przewodniczącego zespołu albo rodzica.'],
      ['Czym różni się opinia o przedszkolaku od opinii o uczniu?', 'W opinii dla zespołu orzekającego dziecko w wieku przedszkolnym opisuje się w pięciu obszarach, a ucznia w siedmiu. U przedszkolaka więcej miejsca zajmują zabawa, mowa, emocje i samoobsługa.'],
      ['Czy mogę opisać, co mówią rodzice o zachowaniu dziecka w domu?', 'Tak, ale wyraźnie zaznacz, że to informacja od rodziców, a nie Twoja obserwacja.'],
      ['Czy mogę użyć AI do napisania opinii?', 'Tak, do uporządkowania anonimowych notatek – bez imienia, nazwiska i diagnoz. Dane dziecka uzupełnij dopiero w dokumencie przedszkola, a treść sprawdź: za opinię odpowiada placówka.']
    ],
    legal: [
      ['§ 7 rozporządzenia Ministra Edukacji z 2 marca 2026 r. w sprawie orzeczeń i opinii wydawanych przez zespoły orzekające (Dz.U. 2026 poz. 428) – obowiązuje od 14.04.2026, § 7 ust. 6–7 od 1.09.2026', 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260000428'],
      ['Pełny wzór opinii dla zespołu orzekającego z listą wymaganych elementów i terminami', 'opinia-o-uczniu-do-poradni-przyklady.html']
    ],
    tool: {
      name: 'Asystenta Pedagoga',
      url: 'asystent-pedagoga.html?doc=opinia',
      campaign: 'opinia-przedszkole',
      text: 'Wpisz anonimowe obserwacje z grupy (bez imienia i nazwiska), a Asystent Pedagoga ułoży z nich opinię w obszarach właściwych dla wieku dziecka – z mocnymi stronami, udzielaną pomocą i wnioskami. Za darmo, bez rejestracji.'
    }
  },
  {
    slug: 'opinia-o-uczniu-zdolnym-przyklady.html',
    updated: '16 listopada 2026',
    updatedIso: '2026-11-16',
    title: 'Opinia o uczniu zdolnym – przykłady i zwroty | EduBox AI',
    description: 'Opinia wychowawcy lub nauczyciela o uczniu zdolnym: przykłady do stypendium, konkursu i poradni, zwroty do skopiowania oraz błędy, przez które opinia brzmi pusto.',
    kicker: 'Wzory i przykłady · Opinie o uczniu',
    h1: 'Opinia o uczniu zdolnym – przykłady do stypendium, konkursu i poradni',
    short: 'Opinię o uczniu zdolnym pisze się najczęściej do wniosku o stypendium, do zgłoszenia na konkurs lub program dla uzdolnionych albo dla poradni, gdy rodzice i szkoła szukają dla ucznia odpowiedniej ścieżki. Przekonuje nie liczba przymiotników, tylko konkret: osiągnięcia z datą i szczeblem, przykłady samodzielnej pracy wykraczającej poza program i opis tego, jak uczeń się uczy. Wymagania co do treści i formy zawsze sprawdź w regulaminie, do którego opinia jest załącznikiem.',
    rulesTitle: 'Co powinna zawierać opinia o uczniu zdolnym',
    rules: [
      'Cel opinii i adresat, okres, w którym uczysz ucznia lub jesteś wychowawcą.',
      'Osiągnięcia: konkursy i olimpiady z nazwą, rokiem i szczeblem, średnia ocen, projekty – tylko potwierdzone fakty.',
      'Sposób uczenia się: samodzielność, dociekliwość, tempo, praca z materiałem spoza programu.',
      'Przykład jednej, dwóch sytuacji, które dobrze pokazują uzdolnienie.',
      'Funkcjonowanie w klasie: współpraca, pomoc innym, zaangażowanie w życie szkoły.',
      'Rzetelnie także o tym, co wymaga wsparcia (np. organizacja pracy, relacje) – szczególnie w opinii dla poradni.',
      'Jednoznaczna rekomendacja na końcu.'
    ],
    examplesNote: 'Dane w nawiasach kwadratowych uzupełnij dopiero w dokumencie szkoły. Do narzędzi AI wpisuj wyłącznie anonimowe opisy – bez imienia i nazwiska ucznia.',
    examples: [
      {
        label: 'Przykład 1: opinia wychowawcy do wniosku o stypendium – klasa 8',
        meta: 'Stypendium za wyniki i osiągnięcia',
        text: `Opinia wychowawcy o uczennicy [imię i nazwisko], klasa [8a], [nazwa szkoły]
Opinia do wniosku o [nazwa stypendium]. Wychowawcą klasy jestem od [września 2024 r.].

Uczennica od trzech lat uzyskuje bardzo wysokie wyniki w nauce; w roku szkolnym [2025/2026] jej średnia ocen wyniosła [5,4], a zachowanie oceniono jako wzorowe. Szczególne uzdolnienia przejawia w przedmiotach przyrodniczych. Jest [finalistką Wojewódzkiego Konkursu Biologicznego w roku szkolnym 2025/2026] oraz [laureatką szkolnego konkursu chemicznego].

Uczy się samodzielnie i systematycznie. Sięga po materiały wykraczające poza program – w tym roku przygotowała i przedstawiła klasie własną obserwację [rozwoju roślin w różnych warunkach oświetlenia], prowadzoną przez sześć tygodni z pełną dokumentacją. Potrafi stawiać pytania badawcze i krytycznie oceniać własne wyniki.

W klasie jest życzliwa i chętnie tłumaczy materiał kolegom; z własnej inicjatywy prowadzi cotygodniowe powtórki z biologii przed sprawdzianami. Działa w samorządzie uczniowskim.

Z pełnym przekonaniem popieram wniosek o przyznanie stypendium.

[data] [podpis wychowawcy]`
      },
      {
        label: 'Przykład 2: opinia nauczyciela matematyki – zgłoszenie do programu dla uzdolnionych',
        meta: 'Konkurs, program, zajęcia dla uzdolnionych',
        text: `Opinia nauczyciela matematyki o uczniu [imię i nazwisko], klasa [6b], [nazwa szkoły]
Opinia do zgłoszenia na [nazwa programu / zajęć]. Uczę ucznia od [września 2024 r.], 4 godziny tygodniowo.

Uczeń wyraźnie wyprzedza program klasy szóstej. Zadania typowe rozwiązuje w pamięci, a najwięcej satysfakcji dają mu zadania nietypowe, w których sam szuka metody. Często proponuje drugie, krótsze rozwiązanie i potrafi wyjaśnić, dlaczego jest poprawne. Samodzielnie poznał [równania z jedną niewiadomą i podstawy potęgowania].

W roku szkolnym [2025/2026] uzyskał [wyróżnienie w konkursie Kangur Matematyczny] i zajął [II miejsce w powiatowym konkursie matematycznym]. Uczestniczy w szkolnym kole matematycznym, gdzie pracuje z zadaniami dla klas starszych.

Na lekcjach, gdy skończy pracę przed innymi, otrzymuje zadania dodatkowe; chętnie pomaga kolegom, tłumacząc cierpliwie i bez podawania gotowego wyniku. Wymaga jeszcze pracy nad starannością zapisu rozwiązań – tok rozumowania często zostawia „w głowie”.

Udział w zajęciach o podwyższonym poziomie będzie dla niego właściwym wyzwaniem. Rekomenduję przyjęcie ucznia do programu.

[data] [podpis nauczyciela]`
      },
      {
        label: 'Przykład 3: opinia wychowawcy dla poradni – uczeń zdolny, klasa 3',
        meta: 'Dla poradni · szukanie form wsparcia',
        text: `Opinia wychowawcy o uczniu [imię i nazwisko], klasa [3a], [nazwa szkoły]
Okres obserwacji: [wrzesień 2024 – listopad 2026]. Opinia przygotowana na prośbę rodziców.

Mocne strony i uzdolnienia
Uczeń płynnie czyta ze zrozumieniem teksty przeznaczone dla starszych dzieci, samodzielnie korzysta z encyklopedii i atlasów. Liczy w pamięci w zakresie 1000, rozwiązuje zadania z treścią przewidziane dla klas starszych. Ma bardzo dobrą pamięć i szeroką wiedzę o kosmosie i historii.

Funkcjonowanie na lekcjach
Zadania wykonuje znacznie szybciej niż klasa. Gdy czeka na innych, zaczyna rozmawiać, rysować lub komentować głośno pracę kolegów. Przy zadaniach powtarzalnych mówi, że są „nudne”, i wykonuje je niestarannie. Przy zadaniach trudnych pracuje długo i w skupieniu.

Funkcjonowanie społeczne i emocjonalne
Chętniej rozmawia z dorosłymi niż z rówieśnikami. W zabawie chce ustalać zasady; gdy dzieci się nie zgadzają, odchodzi. Źle znosi własne błędy – potrafi podrzeć kartkę z pomyłką.

Dotychczasowe działania
Zadania dodatkowe o wyższym stopniu trudności, rola „asystenta” przy pracy w parach, udział w szkolnym kole szachowym. Zadania dodatkowe wyraźnie zmniejszyły liczbę sytuacji przeszkadzania na lekcji.

Pytania do poradni
Prosimy o ocenę możliwości ucznia oraz o wskazanie form pracy z uczniem zdolnym i sposobów wspierania go w relacjach z rówieśnikami.

[data] [podpis wychowawcy]`
      }
    ],
    phrases: [
      ['Uzdolnienia i sposób uczenia się', [
        'Wyraźnie wyprzedza program realizowany w klasie.',
        'Samodzielnie sięga po materiały wykraczające poza podręcznik.',
        'Stawia dociekliwe pytania i szuka własnych metod rozwiązania.',
        'Przy zadaniach trudnych pracuje długo i w skupieniu.'
      ]],
      ['Osiągnięcia', [
        'W roku szkolnym [rok] uzyskał tytuł [laureata / finalisty] konkursu [nazwa].',
        'Średnia ocen w roku szkolnym [rok] wyniosła [wartość].',
        'Przygotował i przedstawił projekt [temat].',
        'Reprezentował szkołę w [zawodach / konkursie] na szczeblu [szczebel].'
      ]],
      ['Postawa i współpraca', [
        'Chętnie tłumaczy materiał kolegom, cierpliwie i bez podawania gotowego wyniku.',
        'Angażuje się w życie klasy i szkoły.',
        'Jest odpowiedzialny i dotrzymuje terminów.',
        'Potrafi przyjąć uwagę i poprawić pracę.'
      ]],
      ['Rekomendacja', [
        'Z pełnym przekonaniem popieram wniosek o przyznanie stypendium.',
        'Rekomenduję przyjęcie ucznia do programu.',
        'Udział w zajęciach o podwyższonym poziomie będzie dla niego właściwym wyzwaniem.',
        'Prosimy o wskazanie form pracy z uczniem zdolnym.'
      ]]
    ],
    mistakes: [
      'Same przymiotniki („wybitny”, „wyjątkowy”, „niezwykle utalentowany”) bez jednego konkretnego przykładu.',
      'Osiągnięcia bez nazwy konkursu, roku i szczebla – komisja nie ma jak ich ocenić.',
      'Wpisywanie osiągnięć niepotwierdzonych dokumentem.',
      'Przemilczenie trudności w opinii dla poradni – uczeń zdolny też może potrzebować wsparcia.',
      'Pominięcie wymagań z regulaminu stypendium lub konkursu (forma, długość, załączniki).',
      'Brak jednoznacznej rekomendacji na końcu.'
    ],
    faq: [
      ['Kto pisze opinię o uczniu zdolnym?', 'Najczęściej wychowawca albo nauczyciel przedmiotu, w którym uczeń ma osiągnięcia. Kto ma ją podpisać i czy potrzebny jest podpis dyrektora, określa regulamin stypendium, konkursu lub programu.'],
      ['Jak długa powinna być opinia do stypendium?', 'Zwykle pół strony do jednej strony. Jeśli regulamin podaje limit albo formularz, trzymaj się go.'],
      ['Czy w opinii do stypendium pisać o słabszych stronach ucznia?', 'W opinii popierającej wniosek nie ma takiej potrzeby, o ile regulamin tego nie wymaga. W opinii dla poradni – tak, bo jej celem jest dobranie wsparcia.'],
      ['Czy mogę użyć AI do zredagowania opinii?', 'Tak – opisz anonimowo osiągnięcia i sposób pracy ucznia, bez imienia i nazwiska. AI nie zna faktów, więc każdą nazwę konkursu, datę i wynik wpisz i sprawdź samodzielnie.']
    ],
    extraLink: { url: 'opinia-wychowawcy-o-uczniu-przyklady.html', text: 'Zobacz też: opinia wychowawcy o uczniu – przykłady dla klas 1–3 i 4–8 →' },
    tool: {
      name: 'EduDialog',
      url: 'edudialog.html?mode=ppp',
      campaign: 'opinia-uczen-zdolny',
      text: 'Wpisz w punktach osiągnięcia i obserwacje (anonimowo, bez imienia i nazwiska), a EduDialog ułoży z nich rzeczową opinię z konkretami zamiast ogólników. Za darmo, bez rejestracji.'
    }
  }
];

// ---------------------------------------------------------------------------------------------
// Partia z 16.11.2026: oceny opisowe śródroczne (osobno klasa 1, 2, 3) i wpisy do dziennika
// w przedszkolu. Części wspólne trzech stron o ocenach są w OCENA_SR, żeby poprawka w jednym
// miejscu trafiała do wszystkich.
// ---------------------------------------------------------------------------------------------
const NOWE = { updated: '16 listopada 2026', updatedIso: '2026-11-16' };

const NOWE30 = { updated: '30 grudnia 2026', updatedIso: '2026-12-30' };

const OCENA_SR = {
  kicker: 'Wzory i przykłady · Klasy 1–3 · I półrocze',
  examplesNote: 'Wybierz przykład najbliższy Twojemu uczniowi, przełącz na chłopca albo dziewczynkę i popraw to, co się nie zgadza. Zostaw tylko to, co naprawdę widzisz u dziecka.',
  mistakes: [
    'Ta sama ocena dla kilkorga dzieci z podmienionym imieniem – rodzice porównują i szybko to widzą.',
    'Ocena roczna w przebraniu: po I półroczu opisz, gdzie dziecko jest teraz i nad czym pracować do czerwca.',
    'Etykiety („słaby”, „leniwy”, „niegrzeczny”) zamiast opisu tego, co dziecko robi.',
    'Same braki albo same pochwały – rodzic potrzebuje jednego i drugiego.',
    'Wskazówki nie do wykonania w domu („więcej pracować”) zamiast konkretu („10 minut głośnego czytania dziennie”).',
    'Żargon, którego rodzic nie zrozumie („analiza i synteza słuchowa”) bez wyjaśnienia.'
  ],
  faqWspolne: [
    ['Ile zdań powinna mieć ocena śródroczna?', 'Zwykle wystarcza kilka zdań na każdą edukację i dwie, trzy konkretne wskazówki na koniec. Jeśli dziennik elektroniczny ma limit znaków, sprawdź go przed pisaniem.'],
    ['Czy ocena śródroczna musi obejmować wszystkie edukacje?', 'O tym, co i w jakiej formie zawiera ocena, decydują zasady oceniania zapisane w statucie szkoły. Sprawdź je, zanim przyjmiesz układ dla całej klasy.'],
    ['Czy mogę użyć AI do pisania ocen opisowych?', 'Tak, jako pomocy w redagowaniu – zawsze na podstawie własnych obserwacji i bez wpisywania danych dziecka do narzędzia. W EduOcena imię wpisane w polu nie trafia do AI. Ocenę ustala nauczyciel.']
  ],
  legal: [
    ['Art. 44i ustawy o systemie oświaty (tekst jedn. Dz.U. 2025 poz. 881 ze zm.)', 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20250000881'],
    ['Rozporządzenie w sprawie oceniania, klasyfikowania i promowania uczniów i słuchaczy w szkołach publicznych (tekst jedn. Dz.U. 2023 poz. 2572 ze zm.)', 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20230002572']
  ],
  extraLink: { url: 'ocena-opisowa-przyklady.html', text: 'Zobacz też: ocena opisowa roczna i ogólne zasady dla klas 1–3 →' },
  tool: (campaign, klasa) => ({
    name: 'EduOcena AI',
    url: `eduocena.html?klasa=${klasa}&okres=srodroczna`,
    campaign,
    text: 'Wybierz klasę i ocenę śródroczną, zaznacz z list poziom ucznia w kolejnych edukacjach i dopisz własne obserwacje. AI złoży z tego spójny, życzliwy tekst, który poprawisz na kartce i skopiujesz do dziennika. Za darmo, bez rejestracji; imię zostaje w Twojej przeglądarce.'
  })
};

PAGES.push(
  {
    slug: 'ocena-opisowa-srodroczna-klasa-1-przyklady.html',
    ...NOWE30,
    published: NOWE.updatedIso,
    title: 'Ocena opisowa śródroczna klasa 1 – gotowe przykłady | EduBox AI',
    description: 'Ocena opisowa śródroczna w klasie 1: 11 gotowych przykładów w wersji dla chłopca i dziewczynki, także krótkie. Zwroty do skopiowania i wskazówki dla rodziców.',
    kicker: OCENA_SR.kicker,
    h1: 'Ocena opisowa śródroczna w klasie 1 – przykłady po I półroczu',
    short: 'Pierwsza ocena opisowa w życiu dziecka ma przede wszystkim uspokoić i ukierunkować: pokazać rodzicom, co dziecko już umie po kilku miesiącach szkoły, jak się w niej odnajduje i co ćwiczyć do czerwca. W klasie 1 ważne są nie tylko litery i liczenie, ale też to, jak dziecko pracuje: czy słucha poleceń, kończy zadania, współpracuje. W roku szkolnym 2026/2027 klasa 1 uczy się według nowej podstawy programowej, dlatego w przykładach używamy nazw: edukacja językowa, matematyczna, przyrodnicza, społeczna, artystyczna, techniczna i informatyczna oraz wychowanie fizyczne.',
    rulesTitle: 'Co opisać w ocenie śródrocznej w klasie 1',
    rules: [
      'Adaptacja do szkoły: jak dziecko odnajduje się w klasie, czy zna i stosuje zasady.',
      'Edukacja językowa: poznane litery, czytanie sylab i wyrazów, pisanie po śladzie i samodzielne, wypowiedzi ustne, słuchanie.',
      'Edukacja matematyczna: liczenie, dodawanie i odejmowanie w poznanym zakresie, porównywanie, proste zadania z treścią.',
      'Pozostałe edukacje – krótko, przez to, co dziecko lubi i co mu wychodzi.',
      'Sposób pracy: koncentracja, tempo, samodzielność, kończenie zadań.',
      'Dwie, trzy konkretne wskazówki do pracy w domu na II półrocze.'
    ],
    examplesNote: OCENA_SR.examplesNote,
    examples: [
      {
        label: 'bardzo dobre wyniki', g: 'k', klasa: 1,
        meta: 'Klasa 1 · ocena śródroczna',
        text: `{Uczeń|Uczennica} bardzo dobrze {odnalazł|odnalazła} się w szkole. Zna zasady obowiązujące w klasie i ich przestrzega, chętnie podejmuje nowe zadania.
Edukacja językowa: Zna wszystkie wprowadzone litery, czyta wyrazy i krótkie zdania płynnie i ze zrozumieniem. Uważnie słucha czytanych tekstów i trafnie odpowiada na pytania. Wypowiada się pełnymi zdaniami, ma bogate słownictwo. Pisze starannie, mieści się w liniaturze, poprawnie łączy litery.
Edukacja matematyczna: Sprawnie liczy, dodaje i odejmuje w zakresie 10, także w pamięci. Porównuje liczby i poprawnie stosuje znaki >, <, =. Samodzielnie rozwiązuje proste zadania z treścią i potrafi wyjaśnić swój sposób liczenia.
Edukacja przyrodnicza i społeczna: Z ciekawością obserwuje przyrodę, zna zmiany zachodzące jesienią i zimą. Zgodnie pracuje w parze i w grupie, pomaga innym.
Edukacja artystyczna, techniczna i informatyczna: Prace plastyczne wykonuje starannie i pomysłowo, chętnie śpiewa. Sprawnie posługuje się nożyczkami i klejem, bezpiecznie korzysta z urządzeń na zajęciach.
Wychowanie fizyczne: Jest {sprawny|sprawna} ruchowo, chętnie uczestniczy w zabawach i przestrzega ich zasad.
Wskazówki na II półrocze: Warto podsuwać {uczniowi|uczennicy} książki do samodzielnego czytania i zachęcać, by opowiadała, co {przeczytał|przeczytała}. Można też proponować {mu|jej} zagadki i gry logiczne.`
      },
      {
        label: 'przeciętne wyniki', g: 'm', klasa: 1,
        meta: 'Klasa 1 · ocena śródroczna',
        text: `{Uczeń|Uczennica} dobrze czuje się w klasie i ma kolegów. Zna zasady, czasem trzeba {mu o|jej o} nich przypomnieć.
Edukacja językowa: Rozpoznaje większość poznanych liter, czasem myli te o podobnym kształcie. Czyta sylabami krótkie wyrazy; dłuższe wyrazy i zdania czyta z pomocą. Chętnie opowiada o swoich przeżyciach, zwykle krótkimi zdaniami. Pisze po śladzie poprawnie, w samodzielnym pisaniu nie zawsze mieści się w liniaturze.
Edukacja matematyczna: Liczy do 10 i dodaje na konkretach (palce, liczmany). Odejmowanie sprawia {mu jeszcze|jej jeszcze} trudność. Proste zadania z treścią rozwiązuje z pomocą nauczyciela.
Edukacja przyrodnicza i społeczna: Interesuje się zwierzętami i chętnie o nich mówi. W zabawie jest zgodny, uczy się czekać na swoją kolej.
Edukacja artystyczna, techniczna i informatyczna: Lubi zajęcia plastyczne i muzyczne, prace wykonuje szybko, nie zawsze je kończy. Chętnie pracuje przy komputerze.
Wychowanie fizyczne: Jest {aktywny|aktywna} i {sprawny|sprawna}, szczególnie lubi gry z piłką.
Wskazówki na II półrocze: Warto codziennie przez 10 minut czytać z {uczniem|uczennicą} sylabami i wyrazami, utrwalać litery w zabawie (układanki, plastelina) oraz ćwiczyć odejmowanie na przedmiotach codziennego użytku.`
      },
      {
        label: 'trudności w nauce', g: 'm', klasa: 1,
        meta: 'Klasa 1 · ocena śródroczna',
        text: `{Uczeń|Uczennica} stopniowo przyzwyczaja się do szkolnego rytmu. Jest {pogodny|pogodna} i {lubiany|lubiana}. Najlepiej pracuje, gdy polecenie jest krótkie i pokazane na przykładzie.
Edukacja językowa: Rozpoznaje część poznanych liter i wciąż je utrwala. Z pomocą nauczyciela łączy litery w proste sylaby. Uważnie słucha czytanych bajek i potrafi powiedzieć, o kim była historia. Mówi chętnie, zwłaszcza o tym, co {go|ją} interesuje. Pisanie po śladzie wymaga jeszcze ćwiczeń – szybko męczy {mu się|jej się} ręka.
Edukacja matematyczna: Liczy przedmioty do 10. Dodaje w zakresie 5 z użyciem liczmanów. Rozpoznaje podstawowe figury geometryczne.
Edukacja przyrodnicza i społeczna: Lubi zajęcia w terenie i obserwacje przyrody. Uczy się pracy w grupie i przestrzegania ustalonych zasad.
Edukacja artystyczna, techniczna i informatyczna: Chętnie śpiewa i uczestniczy w zabawach przy muzyce. Prace plastyczne wykonuje po swojemu, z zaangażowaniem.
Wychowanie fizyczne: Jest {sprawny|sprawna} ruchowo i bardzo lubi zajęcia na sali.
Wskazówki na II półrocze: Warto codziennie, krótko i w formie zabawy, utrwalać litery (np. szukanie liter na szyldach i w książeczkach), ćwiczyć dłoń przez lepienie, wycinanie i rysowanie oraz liczyć z dzieckiem przy codziennych czynnościach. Chwalenie za wysiłek pomoże {mu uwierzyć|jej uwierzyć} we własne możliwości. Szkoła będzie nadal wspierać {ucznia|uczennicy} na zajęciach.`
      }
    ],
    phrases: [
      ['Adaptacja i sposób pracy', [
        'Bardzo dobrze {odnalazł|odnalazła} się w szkole i zna zasady obowiązujące w klasie.',
        'Stopniowo przyzwyczaja się do szkolnego rytmu dnia.',
        'Pracuje w skupieniu i kończy rozpoczęte zadania.',
        'Najlepiej pracuje, gdy polecenie jest krótkie i pokazane na przykładzie.'
      ]],
      ['Edukacja językowa', [
        'Zna wszystkie wprowadzone litery i czyta krótkie zdania.',
        'Czyta sylabami krótkie wyrazy.',
        'Rozpoznaje część poznanych liter i wciąż je utrwala.',
        'Pisze starannie i mieści się w liniaturze.',
        'Uważnie słucha czytanych tekstów i odpowiada na pytania.'
      ]],
      ['Edukacja matematyczna', [
        'Sprawnie dodaje i odejmuje w zakresie 10.',
        'Dodaje na konkretach, odejmowanie jeszcze utrwala.',
        'Poprawnie porównuje liczby i stosuje znaki >, <, =.',
        'Proste zadania z treścią rozwiązuje z pomocą nauczyciela.'
      ]],
      ['Wskazówki na II półrocze', [
        'Warto codziennie przez 10 minut czytać z dzieckiem na głos.',
        'Pomocne będzie utrwalanie liter w zabawie.',
        'Warto ćwiczyć dłoń przez lepienie, wycinanie i rysowanie.',
        'Zachęcam do liczenia przy codziennych czynnościach.'
      ]]
    ],
    mistakes: OCENA_SR.mistakes,
    faq: [
      ['Jakich nazw edukacji użyć w klasie 1 w roku szkolnym 2026/2027?', 'Nowa podstawa programowa obowiązuje w roku szkolnym 2026/2027 w klasach I i IV. W klasie 1 stosuje się nazwy: edukacja językowa, matematyczna, przyrodnicza, społeczna, artystyczna, techniczna i informatyczna oraz wychowanie fizyczne. Sprawdź też, jak edukacje nazywa Twój dziennik elektroniczny.'],
      ...OCENA_SR.faqWspolne
    ],
    legal: OCENA_SR.legal,
    extraLink: OCENA_SR.extraLink,
    tool: OCENA_SR.tool('ocena-srodroczna-klasa-1', 1)
  },
  {
    slug: 'ocena-opisowa-srodroczna-klasa-2-przyklady.html',
    ...NOWE30,
    published: NOWE.updatedIso,
    title: 'Ocena opisowa śródroczna klasa 2 – gotowe przykłady | EduBox AI',
    description: 'Ocena opisowa śródroczna w klasie 2: 11 gotowych przykładów w wersji dla chłopca i dziewczynki, także krótkie. Zwroty do skopiowania i wskazówki dla rodziców.',
    kicker: OCENA_SR.kicker,
    h1: 'Ocena opisowa śródroczna w klasie 2 – przykłady po I półroczu',
    short: 'W klasie 2 ocena śródroczna pokazuje, jak dziecko rozwinęło umiejętności z pierwszej klasy: czy czyta płynniej i ze zrozumieniem, jak radzi sobie z pisaniem z pamięci, liczeniem w zakresie 100 i początkami mnożenia. To także moment, w którym warto nazwać pierwsze utrwalone trudności i podać rodzicom proste sposoby pracy w domu. W roku szkolnym 2026/2027 klasa 2 uczy się jeszcze według dotychczasowej podstawy programowej, stąd nazwy edukacji: polonistyczna, matematyczna, przyrodnicza, społeczna, plastyczna, techniczna, muzyczna, informatyczna i wychowanie fizyczne.',
    rulesTitle: 'Co opisać w ocenie śródrocznej w klasie 2',
    rules: [
      'Czytanie: tempo, płynność i rozumienie krótkich tekstów.',
      'Pisanie: przepisywanie, pisanie z pamięci i ze słuchu, pierwsze zasady ortograficzne, staranność.',
      'Wypowiedzi ustne i pisemne: budowanie zdań, opowiadanie.',
      'Matematyka: dodawanie i odejmowanie w zakresie 100, początki mnożenia, zadania z treścią, zegar, kalendarz, pieniądze.',
      'Pozostałe edukacje – krótko, przez mocne strony dziecka.',
      'Postęp od września i konkretne wskazówki do pracy w domu.'
    ],
    examplesNote: OCENA_SR.examplesNote,
    examples: [
      {
        label: 'bardzo dobre wyniki', g: 'm', klasa: 2,
        meta: 'Klasa 2 · ocena śródroczna',
        text: `Edukacja polonistyczna: {Uczeń|Uczennica} czyta płynnie, z właściwą intonacją, i rozumie przeczytany tekst. Samodzielnie wyszukuje w nim potrzebne informacje. Wypowiada się rozwiniętymi zdaniami, logicznie i na temat. Pisze starannie; w pisaniu z pamięci i ze słuchu stosuje poznane zasady ortograficzne. Samodzielnie układa i zapisuje kilkuzdaniową wypowiedź.
Edukacja matematyczna: Sprawnie dodaje i odejmuje w zakresie 100, także z przekroczeniem progu dziesiątkowego. Rozumie mnożenie jako dodawanie jednakowych składników i mnoży w poznanym zakresie. Samodzielnie rozwiązuje zadania z treścią. Odczytuje godziny na zegarze i posługuje się kalendarzem.
Edukacja przyrodnicza i społeczna: Ma dużą wiedzę o roślinach i zwierzętach, chętnie dzieli się nią z klasą. Jest {koleżeński|koleżeńska}, potrafi współpracować i słuchać innych.
Edukacja plastyczna, techniczna i muzyczna: Prace wykonuje starannie, z dbałością o szczegóły. Chętnie śpiewa i gra na instrumentach perkusyjnych.
Edukacja informatyczna: Sprawnie posługuje się komputerem i zna zasady bezpiecznej pracy.
Wychowanie fizyczne: Jest {sprawny|sprawna} i {zaangażowany|zaangażowana}, przestrzega zasad gier.
Wskazówki na II półrocze: Warto zachęcać {ucznia|uczennicy} do czytania dłuższych książek i do zapisywania własnych opowiadań. Dobrym wyzwaniem będą zadania matematyczne wymagające kilku kroków.`
      },
      {
        label: 'przeciętne wyniki', g: 'k', klasa: 2,
        meta: 'Klasa 2 · ocena śródroczna',
        text: `Edukacja polonistyczna: {Uczeń|Uczennica} czyta poprawnie, w wolnym tempie; krótkie teksty rozumie i odpowiada na pytania do nich. Wypowiada się chętnie, najczęściej krótkimi zdaniami. Przepisuje bezbłędnie, w pisaniu z pamięci i ze słuchu popełnia błędy – pracuje nad zasadami pisowni „ó”, „rz” i wielkiej litery. Pismo jest czytelne.
Edukacja matematyczna: Dodaje i odejmuje w zakresie 100 bez przekroczenia progu; przy przekraczaniu progu dziesiątkowego korzysta z pomocy. Poznaje mnożenie i wykonuje je na konkretach. Proste zadania z treścią rozwiązuje samodzielnie, trudniejsze z pomocą. Odczytuje pełne godziny na zegarze.
Edukacja przyrodnicza i społeczna: Z zainteresowaniem uczestniczy w zajęciach o przyrodzie. Jest {życzliwy|życzliwa} wobec koleżanek i kolegów, chętnie pracuje w parze.
Edukacja plastyczna, techniczna i muzyczna: Lubi zajęcia plastyczne, prace wykonuje pomysłowo. Chętnie śpiewa w grupie.
Edukacja informatyczna: Posługuje się komputerem w podstawowym zakresie.
Wychowanie fizyczne: Chętnie uczestniczy w zajęciach ruchowych.
Wskazówki na II półrocze: Warto codziennie czytać na głos przez 10–15 minut, ćwiczyć ortografię w krótkich dyktandach i grach słownych oraz utrwalać liczenie z przekroczeniem progu dziesiątkowego, np. przy grach planszowych i zakupach.`
      },
      {
        label: 'trudności w nauce', g: 'm', klasa: 2,
        meta: 'Klasa 2 · ocena śródroczna',
        text: `Edukacja polonistyczna: {Uczeń|Uczennica} czyta sylabami, wolno; od września robi postępy – rzadziej myli litery i chętniej podejmuje próby czytania. Tekst czytany przez nauczyciela rozumie dobrze i potrafi go opowiedzieć z pomocą pytań. Przepisuje poprawnie krótkie zdania; pisanie z pamięci sprawia {mu trudność|jej trudność} – opuszcza litery i końcówki wyrazów. Potrzebuje więcej czasu na pracę pisemną.
Edukacja matematyczna: Dodaje i odejmuje w zakresie 20, w zakresie 100 liczy z użyciem pomocy (liczydło, oś liczbowa). Mnożenie poznaje na konkretach. Zadania z treścią rozwiązuje, gdy zostaną odczytane na głos i rozrysowane. Dobrze radzi sobie z mierzeniem i zadaniami praktycznymi.
Edukacja przyrodnicza i społeczna: Lubi zajęcia przyrodnicze i doświadczenia. Jest {uczynny|uczynna} i {lubiany|lubiana} w klasie.
Edukacja plastyczna, techniczna i muzyczna: Ma zdolności manualne, prace techniczne wykonuje starannie.
Edukacja informatyczna: Chętnie i sprawnie pracuje przy komputerze.
Wychowanie fizyczne: Jest bardzo {sprawny|sprawna} ruchowo, odnosi sukcesy w grach zespołowych.
Wskazówki na II półrocze: Warto codziennie czytać z {uczniem|uczennicą} na zmianę (zdanie dziecko, zdanie dorosły), układać wyrazy z rozsypanek literowych i liczyć na konkretach. Pomocne będzie chwalenie za każdy postęp. {Uczeń|Uczennica} nadal będzie {korzystał|korzystała} ze wsparcia w szkole.`
      }
    ],
    phrases: [
      ['Czytanie i wypowiedzi', [
        'Czyta płynnie, z właściwą intonacją, i rozumie czytany tekst.',
        'Czyta poprawnie, w wolnym tempie.',
        'Czyta sylabami; od września robi wyraźne postępy.',
        'Wypowiada się rozwiniętymi zdaniami, logicznie i na temat.'
      ]],
      ['Pisanie', [
        'W pisaniu z pamięci i ze słuchu stosuje poznane zasady ortograficzne.',
        'Przepisuje bezbłędnie; w pisaniu ze słuchu popełnia błędy.',
        'Pracuje nad pisownią „ó”, „rz” i wielkiej litery.',
        'Potrzebuje więcej czasu na pracę pisemną.'
      ]],
      ['Edukacja matematyczna', [
        'Sprawnie dodaje i odejmuje w zakresie 100, także z przekroczeniem progu.',
        'Przy przekraczaniu progu dziesiątkowego korzysta z pomocy.',
        'Rozumie mnożenie i wykonuje je w poznanym zakresie.',
        'Zadania z treścią rozwiązuje po odczytaniu ich na głos.'
      ]],
      ['Wskazówki na II półrocze', [
        'Warto codziennie czytać na głos przez 10–15 minut.',
        'Pomocne będą krótkie dyktanda i gry słowne.',
        'Warto utrwalać liczenie przy grach planszowych i zakupach.',
        'Zachęcam do zapisywania własnych krótkich opowiadań.'
      ]]
    ],
    mistakes: OCENA_SR.mistakes,
    faq: [
      ['Jakich nazw edukacji użyć w klasie 2 w roku szkolnym 2026/2027?', 'Nowa podstawa programowa obowiązuje w roku szkolnym 2026/2027 w klasach I i IV, więc klasa 2 pracuje jeszcze według dotychczasowej: edukacja polonistyczna, matematyczna, przyrodnicza, społeczna, plastyczna, techniczna, muzyczna, informatyczna i wychowanie fizyczne.'],
      ...OCENA_SR.faqWspolne
    ],
    legal: OCENA_SR.legal,
    extraLink: OCENA_SR.extraLink,
    tool: OCENA_SR.tool('ocena-srodroczna-klasa-2', 2)
  },
  {
    slug: 'ocena-opisowa-srodroczna-klasa-3-przyklady.html',
    ...NOWE30,
    published: NOWE.updatedIso,
    title: 'Ocena opisowa śródroczna klasa 3 – gotowe przykłady | EduBox AI',
    description: 'Ocena opisowa śródroczna w klasie 3: 11 gotowych przykładów w wersji dla chłopca i dziewczynki, także krótkie. Zwroty do skopiowania i wskazówki przed klasą 4.',
    kicker: OCENA_SR.kicker,
    h1: 'Ocena opisowa śródroczna w klasie 3 – przykłady po I półroczu',
    short: 'Ocena śródroczna w klasie 3 to ostatni moment, żeby spokojnie powiedzieć rodzicom, co warto dopracować przed klasą 4: czytanie ze zrozumieniem dłuższych tekstów, samodzielne pisanie, tabliczkę mnożenia, zadania złożone i organizację własnej pracy. Dobra ocena pokazuje postęp, nazywa trudności bez straszenia i daje konkretny plan na II półrocze. W roku szkolnym 2026/2027 klasa 3 uczy się według dotychczasowej podstawy programowej, stąd nazwy edukacji: polonistyczna, matematyczna, przyrodnicza, społeczna, plastyczna, techniczna, muzyczna, informatyczna i wychowanie fizyczne.',
    rulesTitle: 'Co opisać w ocenie śródrocznej w klasie 3',
    rules: [
      'Czytanie ze zrozumieniem dłuższych tekstów i wyszukiwanie informacji.',
      'Pisanie: samodzielne wypowiedzi (opis, opowiadanie, list), ortografia, interpunkcja, staranność.',
      'Matematyka: tabliczka mnożenia, dzielenie, działania w zakresie 100 i większym, zadania złożone, obliczenia praktyczne.',
      'Samodzielność i organizacja pracy: przygotowanie do lekcji, tempo, kończenie zadań.',
      'Pozostałe edukacje – przez mocne strony i zainteresowania.',
      'Plan na II półrocze: co dopracować przed klasą 4.'
    ],
    examplesNote: OCENA_SR.examplesNote,
    examples: [
      {
        label: 'bardzo dobre wyniki', g: 'k', klasa: 3,
        meta: 'Klasa 3 · ocena śródroczna',
        text: `Edukacja polonistyczna: {Uczeń|Uczennica} czyta płynnie i wyraziście, rozumie dłuższe teksty i samodzielnie wyszukuje w nich informacje. Chętnie czyta lektury i książki spoza listy. {Jego|Jej} wypowiedzi ustne są rozbudowane i uporządkowane. Samodzielnie pisze opowiadania, opisy i listy, dbając o poprawność ortograficzną i interpunkcyjną. Zna poznane części mowy.
Edukacja matematyczna: Biegle zna tabliczkę mnożenia i sprawnie dzieli. Wykonuje obliczenia w pamięci i pisemnie w poznanym zakresie. Samodzielnie rozwiązuje zadania złożone i potrafi ułożyć własne. Sprawnie wykonuje obliczenia zegarowe, kalendarzowe i pieniężne.
Edukacja przyrodnicza i społeczna: Ma szeroką wiedzę o przyrodzie, korzysta z atlasów i encyklopedii. Jest {odpowiedzialny|odpowiedzialna}, chętnie podejmuje dodatkowe zadania i pomaga innym.
Edukacja plastyczna, techniczna i muzyczna: Prace wykonuje starannie i twórczo. Chętnie śpiewa i gra na instrumentach.
Edukacja informatyczna: Sprawnie korzysta z poznanych programów i zna zasady bezpieczeństwa w internecie.
Wychowanie fizyczne: Jest {sprawny|sprawna}, {zaangażowany|zaangażowana} i przestrzega zasad fair play.
Wskazówki na II półrocze: Warto rozwijać zainteresowania {ucznia|uczennicy} przez udział w konkursach i samodzielne projekty. Dobrym przygotowaniem do klasy 4 będzie sporządzanie krótkich notatek z przeczytanych tekstów.`
      },
      {
        label: 'przeciętne wyniki', g: 'm', klasa: 3,
        meta: 'Klasa 3 · ocena śródroczna',
        text: `Edukacja polonistyczna: {Uczeń|Uczennica} czyta poprawnie i w dobrym tempie; krótsze teksty rozumie, w dłuższych potrzebuje pytań pomocniczych, by wskazać najważniejsze informacje. Wypowiada się chętnie. Samodzielne prace pisemne są krótkie; zna zasady ortograficzne, ale nie zawsze stosuje je w praktyce. Pismo jest czytelne.
Edukacja matematyczna: Zna większą część tabliczki mnożenia, trudniejsze przypadki jeszcze utrwala. Dodaje i odejmuje w zakresie 100 sprawnie, obliczenia pisemne wykonuje z drobnymi błędami. Zadania proste rozwiązuje samodzielnie, w złożonych potrzebuje naprowadzenia. Radzi sobie z obliczeniami pieniężnymi i zegarowymi.
Edukacja przyrodnicza i społeczna: Interesuje się przyrodą, aktywnie uczestniczy w doświadczeniach. Jest {koleżeński|koleżeńska} i zgodnie pracuje w grupie.
Edukacja plastyczna, techniczna i muzyczna: Chętnie wykonuje prace techniczne, lubi zajęcia muzyczne.
Edukacja informatyczna: Dobrze radzi sobie z pracą przy komputerze.
Wychowanie fizyczne: Jest {aktywny|aktywna}, lubi gry zespołowe.
Wskazówki na II półrocze: Warto utrwalić całą tabliczkę mnożenia (krótko, ale codziennie), czytać dłuższe teksty i po każdym rozdziale opowiadać, o czym był, oraz sprawdzać własne prace pisemne przed oddaniem. Przed klasą 4 pomocne będzie samodzielne pakowanie plecaka i pilnowanie terminów.`
      },
      {
        label: 'trudności w nauce', g: 'k', klasa: 3,
        meta: 'Klasa 3 · ocena śródroczna',
        text: `Edukacja polonistyczna: {Uczeń|Uczennica} czyta wolno, wyrazami; przy dłuższych tekstach szybko się męczy. Tekst wysłuchany rozumie dobrze i trafnie odpowiada na pytania. W pisaniu z pamięci i ze słuchu popełnia liczne błędy, mimo że zna zasady pisowni. Samodzielnie układa dwa, trzy zdania na podany temat. Od września widać postęp w staranności pisma.
Edukacja matematyczna: Tabliczkę mnożenia {opanował|opanowała} częściowo, liczy z pomocą tabliczki i liczmanów. Dodaje i odejmuje w zakresie 100 z użyciem pomocy. Zadania z treścią rozwiązuje po wspólnym omówieniu i narysowaniu. Dobrze radzi sobie z mierzeniem i ważeniem.
Edukacja przyrodnicza i społeczna: Chętnie uczestniczy w zajęciach przyrodniczych, ma dużą wiedzę o zwierzętach. Jest {życzliwy|życzliwa} i {opiekuńczy|opiekuńcza} wobec innych.
Edukacja plastyczna, techniczna i muzyczna: Ma zdolności plastyczne – {jego|jej} prace są barwne i pełne szczegółów. Pięknie śpiewa.
Edukacja informatyczna: Chętnie pracuje przy komputerze i korzysta z programów edukacyjnych.
Wychowanie fizyczne: Chętnie ćwiczy i przestrzega zasad.
Wskazówki na II półrocze: Warto codziennie czytać z {uczniem|uczennicą} przez 15 minut (na zmianę z dorosłym), utrwalać tabliczkę mnożenia w grach i piosenkach oraz ćwiczyć pisanie krótkich, kilkuzdaniowych tekstów. {Uczeń|Uczennica} nadal będzie korzystać ze wsparcia w szkole; warto wspólnie zaplanować, jak przygotować {go|ją} do wymagań klasy 4.`
      }
    ],
    phrases: [
      ['Czytanie i wypowiedzi', [
        'Rozumie dłuższe teksty i samodzielnie wyszukuje w nich informacje.',
        'W dłuższych tekstach potrzebuje pytań pomocniczych.',
        'Tekst wysłuchany rozumie dobrze i trafnie odpowiada na pytania.',
        '{Jego|Jej} wypowiedzi ustne są rozbudowane i uporządkowane.'
      ]],
      ['Pisanie', [
        'Samodzielnie pisze opowiadania, opisy i listy.',
        'Zna zasady ortograficzne, ale nie zawsze stosuje je w praktyce.',
        'Samodzielne prace pisemne są krótkie.',
        'Od września widać postęp w staranności pisma.'
      ]],
      ['Edukacja matematyczna', [
        'Biegle zna tabliczkę mnożenia i sprawnie dzieli.',
        'Zna większą część tabliczki mnożenia, trudniejsze przypadki utrwala.',
        'Samodzielnie rozwiązuje zadania złożone.',
        'W zadaniach złożonych potrzebuje naprowadzenia.'
      ]],
      ['Przed klasą 4', [
        'Warto ćwiczyć sporządzanie krótkich notatek z przeczytanych tekstów.',
        'Pomocne będzie samodzielne pakowanie plecaka i pilnowanie terminów.',
        'Warto sprawdzać własne prace pisemne przed oddaniem.',
        'Zachęcam do codziennego, krótkiego utrwalania tabliczki mnożenia.'
      ]]
    ],
    mistakes: OCENA_SR.mistakes,
    faq: [
      ['Jakich nazw edukacji użyć w klasie 3 w roku szkolnym 2026/2027?', 'Nowa podstawa programowa obowiązuje w roku szkolnym 2026/2027 w klasach I i IV, więc klasa 3 pracuje jeszcze według dotychczasowej: edukacja polonistyczna, matematyczna, przyrodnicza, społeczna, plastyczna, techniczna, muzyczna, informatyczna i wychowanie fizyczne.'],
      ...OCENA_SR.faqWspolne
    ],
    legal: OCENA_SR.legal,
    extraLink: OCENA_SR.extraLink,
    tool: OCENA_SR.tool('ocena-srodroczna-klasa-3', 3)
  },
  {
    slug: 'wpisy-do-dziennika-przedszkole-przyklady.html',
    ...NOWE,
    title: 'Wpisy do dziennika w przedszkolu – przykłady | EduBox AI',
    description: 'Przykładowe wpisy do dziennika zajęć przedszkola dla 3-, 4-, 5- i 6-latków: tematy zimowe i świąteczne, zajęcia ruchowe, spacer, indywidualizacja. Zwroty do skopiowania.',
    kicker: 'Wzory i przykłady · Przedszkole',
    h1: 'Wpisy do dziennika w przedszkolu – przykłady dla 3-, 4-, 5- i 6-latków',
    short: 'Wpis do dziennika zajęć przedszkola ma w kilku zdaniach oddać to, co naprawdę działo się w grupie: temat dnia, najważniejsze zabawy i zajęcia oraz to, co dzieci dzięki nim ćwiczyły. Nie musi być długi ani uczony. Łatwiej go napisać, gdy myślisz obszarami rozwoju dziecka z podstawy programowej wychowania przedszkolnego: społecznym, osobistym, językowym, matematycznym, przyrodniczym, technicznym, cyfrowym, artystycznym i ruchowym. Poniżej są przykłady dla różnych grup wiekowych i bank zwrotów ułożony według tych obszarów.',
    rulesTitle: 'Jak pisać wpisy w dzienniku przedszkola',
    rules: [
      'Zacznij od tematu dnia, potem wymień 3–4 najważniejsze aktywności.',
      'Przy aktywności dopisz, co dzieci ćwiczyły, np. „– rozwijanie sprawności dłoni”.',
      'Pisz to, co się odbyło, a nie to, co było w planie.',
      'Dopasuj język do wieku grupy: u 3-latków więcej samoobsługi i zabawy, u 6-latków przygotowanie do czytania i liczenia.',
      'Bez imion dzieci i bez informacji o diagnozach – dziennik widzą też inne osoby.',
      'Formę (np. czy podawać obszary podstawy programowej) ustala Twoja placówka – sprawdź, co jest u Was przyjęte.'
    ],
    examplesNote: 'Przykłady możesz kopiować i dopasowywać do swoich zajęć. Nie wpisuj do narzędzi AI imion ani danych dzieci.',
    examples: [
      {
        label: 'Przykład 1: 3-latki – adaptacja i samoobsługa',
        meta: 'Temat: Moja sala, moje przedszkole',
        text: 'Moja sala, moje przedszkole. Zabawa powitalna w kole z piosenką – oswajanie z grupą i nauczycielem. Zwiedzanie sali i łazienki, poznanie swojego znaczka w szatni. Ćwiczenie samodzielnego mycia rąk i korzystania z ręcznika. Zabawy dowolne w kącikach zainteresowań – nauka odkładania zabawek na miejsce. Zabawa ruchowa „Pociąg” – reagowanie na sygnał.'
      },
      {
        label: 'Przykład 2: 3-latki – zima',
        meta: 'Temat: Pada śnieg',
        text: 'Pada śnieg. Słuchanie krótkiego wiersza o zimie, rozmowa przy ilustracjach – nazywanie zimowych ubrań. Zabawa badawcza ze śniegiem przyniesionym do sali: dotykanie, obserwowanie topnienia. Praca plastyczna „Śnieżynki” – stemplowanie palcem białą farbą na niebieskiej kartce. Zabawa ruchowa „Płatki śniegu” przy muzyce. Ćwiczenie samodzielnego zakładania czapki i szalika.'
      },
      {
        label: 'Przykład 3: 4-latki – Mikołajki',
        meta: 'Temat: Czekamy na Mikołaja',
        text: 'Czekamy na Mikołaja. Rozmowa o zwyczaju obdarowywania się prezentami na podstawie opowiadania czytanego przez nauczyciela. Zabawa dydaktyczna „Worek Mikołaja” – rozpoznawanie przedmiotów dotykiem i przeliczanie ich w zakresie 5. Praca plastyczna „Czapka Mikołaja” – wyklejanie watą, ćwiczenie sprawności dłoni. Nauka piosenki z pokazywaniem. Zabawy ruchowe z elementem biegu i podskoku.'
      },
      {
        label: 'Przykład 4: 4-latki – zajęcia ruchowe i spacer',
        meta: 'Temat: Zimowe zabawy na powietrzu',
        text: 'Zimowe zabawy na powietrzu. Zestaw ćwiczeń gimnastycznych z woreczkami – ćwiczenia równowagi i celności. Rozmowa o bezpiecznej zabawie zimą. Spacer w okolicy przedszkola – obserwowanie śladów na śniegu, dokarmianie ptaków w karmniku. Po powrocie: porządkowanie ubrań w szatni – rozwijanie samodzielności. Rysowanie kredkami „Co widziałem na spacerze?”.'
      },
      {
        label: 'Przykład 5: 5-latki – Dzień Babci i Dziadka',
        meta: 'Temat: Niespodzianka dla babci i dziadka',
        text: 'Niespodzianka dla babci i dziadka. Rozmowa kierowana „Za co lubię moją babcię i mojego dziadka” – wypowiadanie się pełnymi zdaniami. Słuchanie wiersza i nauka fragmentu na pamięć. Wykonanie laurki: cięcie po linii, składanie, ozdabianie – doskonalenie sprawności manualnej. Próba piosenki i tańca na uroczystość. Zabawa matematyczna „Bukiet” – przeliczanie i porównywanie liczby elementów w zakresie 8.'
      },
      {
        label: 'Przykład 6: 6-latki – przygotowanie do czytania i liczenia',
        meta: 'Temat: Karnawał',
        text: 'Karnawał. Rozmowa o zwyczajach karnawałowych przy ilustracjach. Zabawy słuchowe: dzielenie wyrazów na sylaby i wyodrębnianie pierwszej głoski (maska, balon, korona). Wprowadzenie litery „k” – wyszukiwanie jej w wyrazach, ćwiczenia grafomotoryczne po śladzie. Zabawa matematyczna „Balony” – dodawanie na konkretach w zakresie 10. Wykonanie maski karnawałowej według własnego pomysłu. Tańce przy muzyce – reagowanie na zmianę tempa.'
      },
      {
        label: 'Przykład 7: grupa mieszana – zajęcia przyrodnicze i techniczne',
        meta: 'Temat: Pomagamy ptakom zimą',
        text: 'Pomagamy ptakom zimą. Oglądanie zdjęć ptaków zimujących w Polsce, nazywanie ich i porównywanie wyglądu. Rozmowa o tym, czym wolno dokarmiać ptaki. Wspólne przygotowanie karmy i napełnienie karmnika – praca w małych zespołach. Młodsze dzieci: kolorowanie sylwety ptaka; starsze: wycinanie i składanie papierowego ptaka według wzoru. Zabawa ruchowa „Wróbelki i kot”.'
      },
      {
        label: 'Przykład 8: dopisek o indywidualizacji',
        meta: 'Do dowolnego wpisu',
        text: 'W trakcie zajęć indywidualizowano pracę z dziećmi, dostosowując stopień trudności zadań i czas ich wykonania do możliwości dzieci, m.in. przez podział poleceń na etapy, pokaz i wsparcie obrazkiem.'
      }
    ],
    phrases: [
      ['Obszar społeczny i osobisty', [
        'Wdrażanie do przestrzegania zasad ustalonych w grupie.',
        'Rozwijanie umiejętności zgodnej zabawy i czekania na swoją kolej.',
        'Nazywanie i rozpoznawanie emocji własnych i innych osób.',
        'Doskonalenie czynności samoobsługowych: mycie rąk, ubieranie się.'
      ]],
      ['Obszar językowy', [
        'Wzbogacanie słownictwa związanego z tematem.',
        'Wypowiadanie się na temat ilustracji i wysłuchanego tekstu.',
        'Zabawy słuchowe: dzielenie wyrazów na sylaby, wyodrębnianie głosek.',
        'Ćwiczenia grafomotoryczne przygotowujące do pisania.'
      ]],
      ['Obszar matematyczny', [
        'Przeliczanie elementów w dostępnym zakresie.',
        'Klasyfikowanie przedmiotów według koloru, kształtu i wielkości.',
        'Porównywanie liczebności zbiorów: więcej, mniej, tyle samo.',
        'Określanie położenia przedmiotów w przestrzeni.'
      ]],
      ['Obszar przyrodniczy, techniczny i cyfrowy', [
        'Obserwowanie zmian zachodzących w przyrodzie.',
        'Zabawy badawcze – wyciąganie prostych wniosków.',
        'Konstruowanie z klocków i materiałów różnego rodzaju.',
        'Poznawanie zasad bezpiecznego korzystania z urządzeń.'
      ]],
      ['Obszar artystyczny i ruchowy', [
        'Wykonanie pracy plastycznej techniką [nazwa] – doskonalenie sprawności dłoni.',
        'Nauka piosenki, zabawy rytmiczne przy muzyce.',
        'Zestaw ćwiczeń gimnastycznych z przyborem.',
        'Zabawy ruchowe na powietrzu, spacer w okolicy przedszkola.'
      ]]
    ],
    mistakes: [
      'Sam temat bez aktywności („Zima”) albo same ogólniki („zajęcia dydaktyczne”).',
      'Przepisywanie planu zamiast tego, co faktycznie się odbyło.',
      'Ten sam wpis kopiowany przez kilka dni.',
      'Imiona dzieci i informacje o ich trudnościach lub diagnozach.',
      'Bardzo długie opisy metodyczne – szczegóły są w scenariuszu, nie w dzienniku.'
    ],
    faq: [
      ['Jak długi powinien być wpis w dzienniku przedszkola?', 'Zwykle wystarczy temat i trzy, cztery zdania o najważniejszych aktywnościach. Szczegółowe wymagania co do formy ustala placówka.'],
      ['Czy we wpisie trzeba podawać obszary podstawy programowej?', 'To zależy od ustaleń w Twoim przedszkolu. W wielu placówkach dopisuje się obszary lub numery z podstawy, w innych wystarcza opis aktywności. Zapytaj dyrektora, jaka forma jest przyjęta.'],
      ['Jak zapisać zajęcia w grupie mieszanej wiekowo?', 'Jednym wpisem ze wspólnym tematem, z krótkim zaznaczeniem, co robiły dzieci młodsze, a co starsze – jak w przykładzie 7.'],
      ['Czy mogę użyć AI do pisania wpisów?', 'Tak – podaj temat i to, co faktycznie robiliście, bez imion i danych dzieci. Gotowy wpis przeczytaj i popraw tak, żeby zgadzał się z przebiegiem dnia.']
    ],
    extraLink: { url: 'wpisy-do-dziennika-przyklady.html', text: 'Zobacz też: wpisy do dziennika dla świetlicy i klas 1–3 →' },
    tool: {
      name: 'EduWpisy',
      url: 'eduwpisy.html',
      campaign: 'wpisy-przedszkole',
      text: 'Podaj temat i aktywności, wybierz grupę przedszkolną – dostaniesz 5 wariantów wpisu do wyboru, z nazwami obszarów rozwoju z podstawy programowej. Za darmo, bez rejestracji.'
    }
  }
);

// ---------------------------------------------------------------------------------------------
// Partia z 17.11.2026: strony sezonowe (grudzień) i podziękowania. Bez przepisów – to teksty
// okolicznościowe. Zasada: życzenia do wszystkich rodzin także w wersji bez odniesień religijnych,
// tradycje bez narzucania wiary, przy wigilii bezpieczeństwo (ogień tylko u dorosłego) i alergie.
// ---------------------------------------------------------------------------------------------
const NOWE17 = { updated: '17 listopada 2026', updatedIso: '2026-11-17' };

PAGES.push(
  {
    slug: 'zyczenia-swiateczne-od-nauczyciela-przyklady.html',
    ...NOWE17,
    title: 'Życzenia świąteczne od nauczyciela – przykłady | EduBox AI',
    description: 'Gotowe życzenia świąteczne od wychowawcy: dla rodziców przez e-dziennik, dla uczniów, dla grona pedagogicznego i noworoczne. Także wersje bez odniesień religijnych.',
    kicker: 'Wzory i przykłady · Grudzień',
    h1: 'Życzenia świąteczne od nauczyciela – gotowe przykłady do skopiowania',
    short: 'Przed przerwą świąteczną wychowawca zwykle wysyła krótkie życzenia rodzicom przez e-dziennik, składa je uczniom na ostatniej lekcji i dopisuje kilka słów na kartce dla grona. Dobre życzenia od nauczyciela są krótkie, ciepłe i dotyczą wszystkich – w klasie bywają rodziny różnych wyznań albo niewierzące, dlatego przy wiadomości do całej klasy warto mieć pod ręką wersję bez odniesień religijnych. Poniżej znajdziesz przykłady na każdą z tych sytuacji i bank zwrotów do własnych życzeń.',
    rulesTitle: 'Jak napisać życzenia od nauczyciela',
    rules: [
      'Krótko: 3–5 zdań wystarczy, w e-dzienniku rodzic czyta je na telefonie.',
      'Jedna wiadomość do wszystkich rodziców, bez imion dzieci i bez wyróżniania kogokolwiek.',
      'Do całej klasy wybierz życzenia, w których odnajdzie się każda rodzina; wersję religijną zostaw na kartki dla osób, o których wiesz, że ją docenią.',
      'Dodaj jedno zdanie o tym, co udało się razem w tym półroczu – to odróżnia życzenia od szablonu.',
      'Nie dopisuj spraw organizacyjnych (zebrania, oceny, wpłaty) – na to jest osobna wiadomość.',
      'Wyślij przed ostatnim dniem zajęć albo w ostatni dzień po lekcjach, nie w Wigilię wieczorem.'
    ],
    examplesNote: 'Przykłady możesz kopiować i dopasowywać – zmień formy (Pani/Pan, wychowawczyni/wychowawca) i dopisz coś od siebie.',
    examples: [
      {
        label: 'Przykład 1: do rodziców przez e-dziennik – ciepło, bez odniesień religijnych',
        meta: 'Wiadomość do wszystkich rodziców klasy',
        text: `Szanowni Państwo,
dziękuję za współpracę w tym półroczu – za wspólne wyjścia, pomoc przy klasowych wydarzeniach i każdą rozmowę o Państwa dzieciach. Na nadchodzące święta i przerwę życzę spokoju, odpoczynku i czasu dla siebie nawzajem, a w Nowym Roku – zdrowia i wielu powodów do radości.
Z serdecznymi pozdrowieniami
[imię i nazwisko], wychowawczyni klasy [klasa]`
      },
      {
        label: 'Przykład 2: do rodziców – tradycyjnie',
        meta: 'Gdy wiesz, że taka forma pasuje do klasy',
        text: `Szanowni Rodzice,
z okazji Świąt Bożego Narodzenia życzę Państwu i Państwa bliskim radosnych, spokojnych dni w rodzinnym gronie, a w Nowym Roku – zdrowia, życzliwości i spełnienia planów. Dziękuję za zaufanie i dobrą współpracę w tym półroczu.
[imię i nazwisko], wychowawca klasy [klasa]`
      },
      {
        label: 'Przykład 3: dla uczniów klas 1–3 – na ostatniej lekcji albo na kartce',
        meta: 'Proste słowa, które dzieci zrozumieją',
        text: `Kochani!
Życzę Wam wesołych świąt, pełnych uśmiechu, ciepłego kakao i wspólnych zabaw z bliskimi. Odpocznijcie, wyśpijcie się i wróćcie do szkoły z nowymi pomysłami – będę na Was czekać!
Wasza Pani [imię]`
      },
      {
        label: 'Przykład 4: dla uczniów klas 4–8',
        meta: 'Na koniec ostatniej lekcji przed przerwą',
        text: `Na koniec tego półrocza chcę Wam podziękować: za dobre pomysły, za pomoc, którą dajecie sobie nawzajem, i za to, że coraz lepiej umiecie pracować razem. Życzę Wam świąt bez pośpiechu i przerwy, w czasie której naprawdę odpoczniecie. Do zobaczenia w Nowym Roku!`
      },
      {
        label: 'Przykład 5: dla grona pedagogicznego i pracowników szkoły',
        meta: 'Na kartkę w pokoju nauczycielskim albo wiadomość do zespołu',
        text: `Drogie Koleżanki i Koledzy,
dziękuję za wspólną pracę w tym półroczu – za pomoc w zastępstwach, dobre rady i każdą kawę wypitą w biegu. Życzę Wam świąt pełnych spokoju i odpoczynku, a w Nowym Roku – sił, zdrowia i uczniów, którzy zaskakują nas pozytywnie.
[imię]`
      },
      {
        label: 'Przykład 6: dla dyrekcji – oficjalnie',
        meta: 'Kartka albo krótki list',
        text: `Szanowna Pani Dyrektor,
z okazji nadchodzących świąt i Nowego Roku składam serdeczne życzenia zdrowia, pogody ducha oraz satysfakcji z pracy. Dziękuję za wsparcie i dobrą współpracę w mijającym roku.
Z wyrazami szacunku
[imię i nazwisko]`
      },
      {
        label: 'Przykład 7: noworoczne – do rodziców po przerwie',
        meta: 'Pierwsza wiadomość w styczniu',
        text: `Szanowni Państwo,
witam wszystkich po przerwie świątecznej i życzę udanego Nowego Roku. Przed nami drugie półrocze – liczę na tak dobrą współpracę jak dotąd. Gdyby mieli Państwo pytania dotyczące najbliższych tygodni, jestem do dyspozycji.
[imię i nazwisko]`
      }
    ],
    phrases: [
      ['Początek', [
        'Z okazji nadchodzących świąt…',
        'Na nadchodzący czas świąt i przerwy…',
        'Z okazji Świąt Bożego Narodzenia…',
        'Na zakończenie tego półrocza…'
      ]],
      ['Życzenia', [
        'życzę spokoju, odpoczynku i czasu dla bliskich',
        'życzę radosnych dni w rodzinnym gronie',
        'życzę świąt bez pośpiechu i pełnych ciepła',
        'życzę zdrowia, życzliwości i wielu powodów do uśmiechu',
        'niech ten czas przyniesie odpoczynek i dobre chwile'
      ]],
      ['Podziękowanie za półrocze', [
        'Dziękuję za współpracę i zaufanie w tym półroczu.',
        'Dziękuję za pomoc przy klasowych wydarzeniach.',
        'Dziękuję za każdą rozmowę o Państwa dzieciach.',
        'Dziękuję Wam za dobre pomysły i pomoc, którą dajecie sobie nawzajem.'
      ]],
      ['Nowy Rok', [
        'a w Nowym Roku – zdrowia i spełnienia planów',
        'niech Nowy Rok przyniesie wiele powodów do radości',
        'do zobaczenia w Nowym Roku!',
        'liczę na równie dobrą współpracę w drugim półroczu'
      ]]
    ],
    mistakes: [
      'Imiona dzieci albo wyróżnianie pojedynczych uczniów w wiadomości do wszystkich rodziców.',
      'Życzenia religijne wysłane do całej klasy, w której są rodziny różnych wyznań lub niewierzące.',
      'Dopisane sprawy organizacyjne („przypominam o wpłatach”) – psują ciepły ton.',
      'Bardzo długi tekst albo wiersz na pół ekranu telefonu.',
      'Wysyłka w Wigilię wieczorem – lepiej dzień lub dwa wcześniej.'
    ],
    faq: [
      ['Czy wychowawca powinien wysyłać życzenia rodzicom?', 'Nie ma takiego obowiązku – to gest uprzejmości. Wielu rodziców dobrze go przyjmuje, zwłaszcza gdy w życzeniach jest jedno zdanie o tym, co udało się w klasie.'],
      ['Jak złożyć życzenia, gdy w klasie są rodziny różnych wyznań?', 'Do całej klasy najbezpieczniej wysłać życzenia świąteczne i noworoczne bez odniesień religijnych (przykład 1). Wersję tradycyjną możesz wpisać na kartkę dla osób, o których wiesz, że ją docenią.'],
      ['Czy mogę wysłać życzenia przez e-dziennik?', 'Tak, to najprostsza droga do wszystkich rodziców naraz. Wyślij jedną wiadomość zbiorczą, bez imion dzieci.'],
      ['Czy mogę wygenerować życzenia przez AI?', 'Tak – nie wpisuj tylko danych dzieci ani rodziców. Gotowy tekst przeczytaj i dopisz coś od siebie, wtedy nie brzmi jak szablon.']
    ],
    extraLink: { url: 'wigilia-klasowa-przyklady.html', text: 'Zobacz też: wigilia klasowa – przebieg, zabawy i wiadomość do rodziców →' },
    sklep: 'zyczenia-swiateczne',
    tool: {
      name: 'EduGenerator PRO',
      url: 'edugenerator.html',
      campaign: 'zyczenia-swiateczne',
      text: 'Chcesz dać dzieciom coś na pamiątkę? W EduGeneratorze wybierasz okazję „Mikołajki / Święta”, wklejasz listę imion i drukujesz dyplomy dla całej klasy naraz. Za darmo, bez rejestracji; lista imion zostaje w Twojej przeglądarce.'
    }
  },
  {
    slug: 'wigilia-klasowa-przyklady.html',
    ...NOWE17,
    title: 'Wigilia klasowa – scenariusz, zabawy i list | EduBox AI',
    description: 'Wigilia klasowa krok po kroku: przebieg dla przedszkola, klas 1–3 i 4–8, zabawy bez przygotowań, wiadomość do rodziców o organizacji i podziękowanie po spotkaniu.',
    kicker: 'Wzory i przykłady · Grudzień',
    h1: 'Wigilia klasowa – przebieg, zabawy i wiadomość do rodziców',
    short: 'Klasowa wigilia to dla dzieci jedno z najważniejszych spotkań roku, a dla wychowawcy – sporo organizacji w najbardziej zabieganym tygodniu. Najlepiej sprawdzają się proste plany: krótki program, wspólny poczęstunek, jedna albo dwie zabawy i czas na rozmowę. Poniżej znajdziesz przykładowy przebieg dla różnych grup wiekowych, gotową wiadomość do rodziców i pomysły na zabawy, które nie wymagają przygotowań. Tradycje pokazujemy tak, żeby każde dziecko czuło się zaproszone – niezależnie od tego, czy i jak jego rodzina obchodzi święta.',
    rulesTitle: 'Na co zwrócić uwagę przy organizacji',
    rules: [
      'Zapytaj rodziców o alergie i diety, zanim ustalicie poczęstunek – i powiedz o nich osobom, które przynoszą jedzenie.',
      'Świece tylko elektryczne; jeśli prawdziwa świeca, to wyłącznie u dorosłego, z dala od dzieci i dekoracji.',
      'Prezenty: losowanie z kwotą ustaloną z rodzicami albo wspólny prezent dla klasy – żeby nikt nie czuł się gorzej.',
      'Udział w zwyczajach religijnych (opłatek, kolędy) zostaw jako możliwość, nie obowiązek – zawsze z alternatywą.',
      'Plan zmieść w czasie lekcji: dzieci są zmęczone, krótszy program to lepszy program.',
      'Zapytaj, kto z rodziców chce pomóc – i podziękuj potem konkretnie.'
    ],
    examplesNote: 'Przebieg dopasuj do swojej grupy i czasu, który masz. Godziny są orientacyjne.',
    examples: [
      {
        label: 'Przykład 1: przedszkole – ok. 45 minut',
        meta: 'Grupa 4–6-latków, z rodzicami albo bez',
        text: `1. Powitanie w kole i krótka rozmowa: „Jak u Was w domu wygląda czas świąt?” (5 min).
2. Piosenka zimowa albo świąteczna z pokazywaniem (5 min).
3. Wspólne ubieranie małej choinki albo dekorowanie okna papierowymi gwiazdkami zrobionymi wcześniej przez dzieci (10 min).
4. Poczęstunek przy wspólnym stole – pierniczki, owoce, sok; przy stole każde dziecko mówi, czego życzy kolegom (15 min).
5. Rozdanie drobnych upominków albo wspólnego prezentu dla grupy (5 min).
6. Pożegnanie i zdjęcie grupowe – tylko za zgodą rodziców (5 min).`
      },
      {
        label: 'Przykład 2: klasy 1–3 – 1–2 godziny lekcyjne',
        meta: 'W klasie, z wychowawcą',
        text: `1. Uczniowie nakrywają stół: obrus, serwetki, talerzyki – każdy ma zadanie (10 min).
2. Krótki program przygotowany przez dzieci: wiersz, piosenka albo scenka (10–15 min).
3. Życzenia – w kręgu każde dziecko mówi jedno życzenie dla osoby siedzącej obok; kto chce, może podzielić się opłatkiem (10 min).
4. Poczęstunek i rozmowa: „Moja ulubiona świąteczna albo zimowa tradycja” (20 min).
5. Losowanie prezentów albo otwieranie wspólnego prezentu dla klasy (10 min).
6. Zabawa na koniec: kalambury świąteczno-zimowe (10 min).
7. Wspólne sprzątanie – lista zadań na tablicy (5 min).`
      },
      {
        label: 'Przykład 3: klasy 4–8 – 1 godzina lekcyjna',
        meta: 'Starsi uczniowie współorganizują',
        text: `1. Samorząd klasowy przygotowuje salę i plan (przed lekcją).
2. Krótkie słowo wychowawcy: podsumowanie półrocza – jedna rzecz, z której klasa może być dumna (3 min).
3. Życzenia w parach wylosowanych na tablicy; dla chętnych opłatek (7 min).
4. Poczęstunek przygotowany przez zespoły (20 min).
5. Quiz „Zimowe tradycje w różnych krajach” w drużynach (10 min).
6. „Słoik dobrych słów”: każdy pisze anonimowo jedno miłe zdanie o klasie, wychowawca czyta kilka na głos (5 min).
7. Sprzątanie według podziału zadań (5 min).`
      },
      {
        label: 'Przykład 4: wiadomość do rodziców o organizacji',
        meta: 'Przez e-dziennik, ok. 2 tygodnie wcześniej',
        text: `Szanowni Państwo,
klasowa wigilia odbędzie się [data] w godzinach [godziny]. Planujemy wspólny poczęstunek, krótki program przygotowany przez dzieci i drobne upominki.
Prośby:
– do [data] proszę o informację o alergiach i dietach dziecka (wiadomością prywatną),
– prezenty losujemy w klasie; proponowana kwota to [kwota] zł – jeśli wolą Państwo inną formę, proszę o sygnał,
– osoby, które mogą przynieść poczęstunek albo pomóc w dekoracji, proszę o krótką odpowiedź.
Dziękuję i pozdrawiam,
[imię i nazwisko]`
      },
      {
        label: 'Przykład 5: podziękowanie dla rodziców po wigilii',
        meta: 'Krótka wiadomość następnego dnia',
        text: `Szanowni Państwo,
dziękuję wszystkim, którzy pomogli przy naszej klasowej wigilii – za poczęstunek, dekoracje i pomoc przy sprzątaniu. Dzieci były bardzo zadowolone, a spotkanie było naprawdę ciepłe. Życzę Państwu spokojnych świąt i odpoczynku.
[imię i nazwisko]`
      }
    ],
    phrases: [
      ['Zabawy bez przygotowań', [
        'Kalambury świąteczno-zimowe – hasła na karteczkach w pudełku.',
        'Głuchy telefon z życzeniami przekazywanymi szeptem.',
        'Bingo zimowych słów – uczniowie rysują planszę 3 × 3 sami.',
        '„Kto to powiedział?” – zgadywanie autorów miłych zdań o klasie.',
        'Wspólny rysunek „Nasza klasa zimą” na dużym arkuszu.'
      ]],
      ['Zadania dla uczniów', [
        'Nakrycie stołu i obrus.',
        'Dekoracja sali i okien.',
        'Prowadzenie programu i zapowiedzi.',
        'Muzyka w tle (playlista sprawdzona wcześniej przez nauczyciela).',
        'Sprzątanie według listy na tablicy.'
      ]],
      ['Bez wykluczania', [
        'Opłatek i kolędy dla chętnych – reszta śpiewa piosenkę zimową albo składa życzenia słowami.',
        'Rozmowa o różnych sposobach świętowania w różnych domach.',
        'Prezenty losowane z ustaloną kwotą albo jeden wspólny prezent dla klasy.',
        'Poczęstunek z oznaczeniem, co zawiera orzechy, mleko lub gluten.'
      ]]
    ],
    mistakes: [
      'Prawdziwe świece na stole wśród dzieci i papierowych dekoracji.',
      'Brak pytania o alergie przed ustaleniem poczęstunku.',
      'Prezenty bez ustalonej kwoty – dzieci porównują, ktoś czuje się gorzej.',
      'Obowiązkowy udział w zwyczajach religijnych bez alternatywy.',
      'Zbyt długi program – po godzinie uwaga dzieci się kończy.',
      'Publikowanie zdjęć dzieci bez zgody rodziców.'
    ],
    faq: [
      ['Ile powinna trwać wigilia klasowa?', 'W przedszkolu i klasach 1–3 zwykle 45–90 minut, w klasach 4–8 jedna godzina lekcyjna. Lepiej krócej i spokojnie niż długo i w pośpiechu.'],
      ['Czy dziecko z rodziny innego wyznania może wziąć udział?', 'Tak – spotkanie klasowe jest dla wszystkich. Zwyczaje religijne zaproponuj jako możliwość, a dla reszty miej alternatywę, np. życzenia słowami albo piosenkę zimową. W razie wątpliwości porozmawiaj z rodzicami.'],
      ['Jak ustalić prezenty, żeby nikt nie czuł się gorzej?', 'Najprościej przez losowanie z kwotą ustaloną razem z rodzicami albo jeden wspólny prezent dla klasy (gra, książki do biblioteczki klasowej).'],
      ['Czy mogę zrobić zdjęcia na wigilii?', 'Tak, ale publikować je (np. na stronie szkoły) można tylko zgodnie ze zgodami rodziców obowiązującymi w Twojej szkole.']
    ],
    extraLink: { url: 'zyczenia-swiateczne-od-nauczyciela-przyklady.html', text: 'Zobacz też: życzenia świąteczne od nauczyciela – gotowe przykłady →' },
    sklep: 'wigilia-klasowa',
    tool: {
      name: 'EduKalendarz',
      url: 'edukalendarz.html?m=12&swieto=Wigilia%20i%20Bo%C5%BCe%20Narodzenie',
      campaign: 'wigilia-klasowa',
      text: 'Potrzebujesz gotowych zajęć przed przerwą świąteczną? EduKalendarz przygotuje plan zajęć na Wigilię i Boże Narodzenie, mikołajki albo zimę – z czasem trwania części, materiałami z sali i uwagą o alergiach. Za darmo, bez rejestracji.'
    }
  },
  {
    slug: 'podziekowania-dla-rodzicow-przyklady.html',
    ...NOWE17,
    title: 'Podziękowania dla rodziców – gotowe przykłady | EduBox AI',
    description: 'Gotowe podziękowania od wychowawcy: dla rodziców na koniec roku, dla trójki klasowej, za pomoc przy wycieczce i wigilii, dla sponsora. Teksty do dyplomów i kartek.',
    kicker: 'Wzory i przykłady · Podziękowania',
    h1: 'Podziękowania dla rodziców – przykłady od wychowawcy i szkoły',
    short: 'Podziękowanie to drobiazg, który rodzice zapamiętują na długo – zwłaszcza gdy jest konkretne. Zamiast ogólnego „dziękuję za współpracę” lepiej napisać, za co dokładnie: za pomoc przy wycieczce, upieczone ciasta na kiermasz albo prowadzenie klasowej zbiórki. Poniżej znajdziesz gotowe teksty na dyplom, kartkę i wiadomość w e-dzienniku – na koniec roku szkolnego, po klasowej uroczystości i dla osób spoza szkoły.',
    rulesTitle: 'Jak napisać dobre podziękowanie',
    rules: [
      'Napisz, za co konkretnie dziękujesz – jedna rzecz zapamiętana jest lepsza niż ogólnik.',
      'Dodaj, co to dało dzieciom albo klasie („dzięki temu wycieczka mogła się odbyć”).',
      'Na dyplom: krótko i uroczyście; w wiadomości: cieplej i bardziej osobiście.',
      'Podpisz się imieniem i nazwiskiem, a przy podziękowaniu od szkoły – także dyrektor.',
      'Dziękuj wszystkim, którzy pomogli – pominięcie kogoś boli bardziej niż brak podziękowań.'
    ],
    examplesNote: 'Teksty możesz wpisać na dyplom, kartkę albo wiadomość. W miejsca w nawiasach kwadratowych wpisz swoje dane.',
    examples: [
      {
        label: 'Przykład 1: dla rodziców na koniec roku szkolnego – na dyplom',
        meta: 'Dla rodzica szczególnie zaangażowanego w życie klasy',
        text: `Serdecznie dziękujemy Pani [imię i nazwisko] za zaangażowanie w życie klasy [klasa] w roku szkolnym [rok], za pomoc w organizacji wycieczek i uroczystości oraz za życzliwość, z jaką zawsze wspierała Pani nasze działania.
Wychowawczyni [imię i nazwisko]          Dyrektor szkoły [imię i nazwisko]`
      },
      {
        label: 'Przykład 2: dla wszystkich rodziców – wiadomość na koniec roku',
        meta: 'Przez e-dziennik, ostatni tydzień czerwca',
        text: `Szanowni Państwo,
dziękuję za ten rok – za zaufanie, za pomoc przy wycieczkach i uroczystościach, za każdą rozmowę i każde „w czym możemy pomóc?”. To był dobry rok dla naszej klasy, także dzięki Państwu. Życzę udanych wakacji i do zobaczenia we wrześniu.
[imię i nazwisko], wychowawczyni klasy [klasa]`
      },
      {
        label: 'Przykład 3: dla trójki klasowej (rady oddziałowej)',
        meta: 'Dyplom albo kartka',
        text: `Dziękujemy Radzie Oddziałowej klasy [klasa] – [imiona i nazwiska] – za całoroczną pracę na rzecz klasy: prowadzenie zbiórek, organizację klasowych wydarzeń i sprawny kontakt z rodzicami. Państwa pomoc była dla nas nieoceniona.`
      },
      {
        label: 'Przykład 4: za pomoc przy wycieczce',
        meta: 'Wiadomość po powrocie',
        text: `Szanowna Pani,
bardzo dziękuję za pomoc jako opiekunka podczas naszej wycieczki do [miejsce]. Dzięki Pani obecności mogliśmy zorganizować wyjazd dla całej klasy, a dzieci były bezpieczne i zadowolone. To był świetny dzień!
[imię i nazwisko]`
      },
      {
        label: 'Przykład 5: za pomoc przy klasowej uroczystości (wigilia, Dzień Babci i Dziadka, festyn)',
        meta: 'Krótka wiadomość do pomagających rodziców',
        text: `Szanowni Państwo,
dziękuję wszystkim, którzy pomogli przy [nazwa uroczystości] – za poczęstunek, dekoracje, stroje i pomoc przy sprzątaniu. Dzięki Państwu dzieci miały piękne święto, a goście wyszli zachwyceni.
[imię i nazwisko]`
      },
      {
        label: 'Przykład 6: dla sponsora lub instytucji – oficjalnie',
        meta: 'Podziękowanie od dyrekcji i grona',
        text: `Dyrekcja, nauczyciele i uczniowie [nazwa szkoły] składają serdeczne podziękowania [nazwa firmy lub instytucji] za [czego dotyczyło wsparcie, np. przekazanie książek do biblioteki szkolnej]. Dzięki Państwa życzliwości nasi uczniowie [co to dało]. Wyrażamy nadzieję na dalszą współpracę.
[miejscowość, data]          Dyrektor szkoły [imię i nazwisko]`
      }
    ],
    phrases: [
      ['Za co dziękujemy', [
        'za zaangażowanie w życie klasy',
        'za pomoc w organizacji wycieczek i uroczystości',
        'za życzliwość i dobrą współpracę',
        'za całoroczną pracę na rzecz klasy',
        'za pomoc jako opiekun podczas wycieczki',
        'za przygotowanie poczęstunku i dekoracji'
      ]],
      ['Co to dało', [
        'Dzięki Państwa pomocy wycieczka mogła się odbyć.',
        'Dzięki Państwu dzieci miały piękne święto.',
        'Państwa wsparcie było dla nas nieocenione.',
        'To był dobry rok dla naszej klasy, także dzięki Państwu.'
      ]],
      ['Zakończenie', [
        'Życzę udanych wakacji i do zobaczenia we wrześniu.',
        'Z wyrazami wdzięczności',
        'Z serdecznymi pozdrowieniami',
        'Wyrażamy nadzieję na dalszą współpracę.'
      ]]
    ],
    mistakes: [
      'Ogólnik („dziękujemy za wszystko”) zamiast jednej konkretnej rzeczy.',
      'Pominięcie części osób, które pomagały.',
      'Imiona dzieci w wiadomości do wszystkich rodziców.',
      'Podziękowanie wysłane kilka tygodni po wydarzeniu – najlepiej w ciągu paru dni.',
      'Błędy w imieniu lub nazwisku na dyplomie – sprawdź pisownię przed drukiem.'
    ],
    faq: [
      ['Komu wręczyć podziękowanie na koniec roku?', 'Najczęściej rodzicom szczególnie zaangażowanym (trójka klasowa, opiekunowie na wycieczkach, pomoc przy uroczystościach). Wszystkim rodzicom warto wysłać krótką wiadomość z podziękowaniem za cały rok.'],
      ['Czy podziękowanie dla rodzica podpisuje dyrektor?', 'Na dyplomie od szkoły – zwykle wychowawca i dyrektor. Wiadomość w e-dzienniku podpisuje sam wychowawca.'],
      ['Gdzie zrobić ładny dyplom z podziękowaniem?', 'W EduGeneratorze wybierasz okazję i wygląd, wpisujesz treść i drukujesz – dla jednej osoby albo dla całej listy naraz. Narzędzie jest darmowe.'],
      ['Czy mogę napisać podziękowanie przez AI?', 'Tak, w EduDyplomach jest tryb oficjalnych podziękowań: podajesz, dla kogo i za co, a AI pisze tekst. Nie wpisuj danych wrażliwych; gotowy tekst przeczytaj i popraw.']
    ],
    extraLink: { url: 'edugenerator.html', text: 'Dyplom z podziękowaniem do druku – EduGenerator (za darmo) →' },
    tool: {
      name: 'EduDyplomy AI',
      url: 'edudyplomy.html',
      campaign: 'podziekowania-rodzice',
      text: 'Podaj, dla kogo i za co dziękujesz – EduDyplomy napiszą eleganckie podziękowanie dla rodzica, sponsora albo instytucji, a dla uczniów wesołe, rymowane dyplomy z przymrużeniem oka. Za darmo, bez rejestracji.'
    }
  }
);

// ---------------------------------------------------------------------------------------------
// Partia z 1.12.2026 (dane z Search Console: zapytania „opinia o uczniu do sądu przykład”).
// Bez numerów przepisów – nie sprawdzaliśmy ich w ISAP. Zasady: fakty z obserwacji szkoły,
// neutralność wobec rodziców w sporze, dane z pisma sądu tylko do sporządzenia opinii.
// ---------------------------------------------------------------------------------------------
PAGES.push({
  slug: 'opinia-o-uczniu-do-sadu-przyklady.html',
  updated: '1 grudnia 2026',
  updatedIso: '2026-12-01',
  title: 'Opinia o uczniu do sądu – przykład i wzór dla szkoły | EduBox AI',
  description: 'Jak napisać opinię o uczniu na prośbę sądu rodzinnego: układ, dwa przykłady (sprawa rodzinna i zachowanie ucznia), zwroty, błędy oraz zasady neutralności i RODO.',
  kicker: 'Wzory i przykłady · Opinie o uczniu',
  h1: 'Opinia o uczniu do sądu – przykład i wzór dla wychowawcy',
  short: 'Sąd rodzinny albo kurator może poprosić szkołę o informację o uczniu – np. w sprawie o kontakty z dzieckiem, o władzę rodzicielską albo w sprawie dotyczącej zachowania ucznia. Taka opinia opisuje to, co szkoła rzeczywiście widzi: frekwencję, naukę, zachowanie, relacje i kontakt z rodzicami. Nie ocenia, który rodzic jest lepszy, i nie powtarza zasłyszanych informacji. Odpowiada szkoła, zwykle pismem podpisanym przez dyrektora – sprawdź procedurę swojej placówki.',
  rulesTitle: 'Jak ułożyć opinię dla sądu',
  rules: [
    'Nagłówek: znak sprawy i data pisma sądu, imię i nazwisko ucznia, klasa, od kiedy uczy się w szkole i od kiedy znasz ucznia.',
    'Odpowiedz na pytania z pisma sądu – po kolei i tylko na nie. Jeśli sąd pyta o konkretny okres, trzymaj się go.',
    'Frekwencja i nauka: liczby z dziennika (nieobecności, spóźnienia, oceny lub poziom osiągnięć), bez ocen moralnych.',
    'Zachowanie i relacje: konkretne sytuacje z datami lub okresem, w tym mocne strony ucznia.',
    'Kontakt z rodzicami: kto przychodzi na zebrania, kto odbiera dziecko, kto kontaktuje się ze szkołą – opis faktów, bez ocen rodziców.',
    'Dotychczasowa pomoc szkoły: rozmowy, zajęcia, pomoc psychologiczno-pedagogiczna i jej efekty.',
    'Rozróżnij własną obserwację od informacji przekazanej przez kogoś innego („według relacji ucznia…”).',
    'Data, podpis wychowawcy i dyrektora zgodnie z procedurą szkoły; wysyłka oficjalną drogą, nie telefonicznie.'
  ],
  examplesNote: 'Dane w nawiasach kwadratowych uzupełnij dopiero w dokumencie szkoły. Do narzędzi AI wpisuj wyłącznie anonimowe obserwacje – bez imienia, nazwiska, sygnatury sprawy i danych rodziców.',
  examples: [
    {
      label: 'Przykład 1: sprawa rodzinna (kontakty z dzieckiem) – uczeń klasy 3',
      meta: 'Na prośbę sądu rodzinnego · neutralnie wobec obojga rodziców',
      text: `[nazwa szkoły], [miejscowość], [data]
[Sąd Rejonowy w …, Wydział Rodzinny i Nieletnich]
Sygn. akt [sygnatura]

Opinia o uczniu [imię i nazwisko], klasa [3b]
W odpowiedzi na pismo z dnia [data] przekazujemy informację o funkcjonowaniu ucznia w szkole. Uczeń uczęszcza do naszej szkoły od [września 2024 r.]; wychowawczynią klasy jestem od początku jego nauki.

Frekwencja
W bieżącym roku szkolnym (do [data]) uczeń ma [12] godzin nieobecności, wszystkie usprawiedliwione, i [2] spóźnienia.

Nauka
Osiąga wyniki dobre i bardzo dobre. Bardzo dobrze czyta i chętnie wypowiada się na lekcjach. Prace domowe są zwykle odrobione; w [październiku] kilkakrotnie nie miał przyborów i zeszytów.

Zachowanie i relacje
Jest koleżeński, ma w klasie stałą grupę kolegów, przestrzega zasad. W ostatnich tygodniach kilka razy był wyraźnie zmęczony i płaczliwy na pierwszych lekcjach; zapytany, mówił, że „źle spał”.

Kontakt z rodzicami
Na zebrania przychodzi zazwyczaj matka, ojciec był na [2] z [5] zebrań. Oboje rodzice kontaktują się z wychowawczynią przez dziennik elektroniczny i odpowiadają na wiadomości. Ucznia odbierają ze szkoły oboje rodzice, zgodnie z ustaleniami przekazanymi szkole na piśmie.

Pomoc szkoły
Uczeń nie korzysta z pomocy psychologiczno-pedagogicznej. Pedagog szkolny przeprowadził z nim [1] rozmowę wspierającą w [listopadzie].

Opinia dotyczy wyłącznie funkcjonowania ucznia w szkole i obejmuje okres od [września 2024 r.] do dnia jej sporządzenia.

[podpis wychowawcy]        [podpis i pieczęć dyrektora]`
    },
    {
      label: 'Przykład 2: sprawa dotycząca zachowania ucznia – klasa 7',
      meta: 'Na prośbę sądu rodzinnego lub kuratora',
      text: `[nazwa szkoły], [miejscowość], [data]
[Sąd Rejonowy w …, Wydział Rodzinny i Nieletnich]
Sygn. akt [sygnatura]

Opinia o uczniu [imię i nazwisko], klasa [7a]
W odpowiedzi na pismo z dnia [data]. Uczeń uczy się w naszej szkole od klasy 4; wychowawcą klasy jestem od [września 2025 r.].

Frekwencja
Od początku roku szkolnego uczeń ma [64] godziny nieobecności, w tym [41] nieusprawiedliwionych, głównie na pierwszych i ostatnich lekcjach. Rodzice są informowani o nieobecnościach przez dziennik elektroniczny raz w tygodniu.

Nauka
W poprzednim roku szkolnym uzyskał promocję z ocenami dostatecznymi i dobrymi. Obecnie jest zagrożony oceną niedostateczną z [matematyki i języka angielskiego]. Na lekcjach rzadko pracuje samodzielnie; dobrze radzi sobie w zadaniach praktycznych i na zajęciach technicznych.

Zachowanie
W tym semestrze odnotowano [5] uwag: wychodzenie z lekcji bez pozwolenia, wulgarne słownictwo wobec kolegów, [1] udział w bójce na przerwie dnia [data] (sporządzono notatkę służbową). Wobec dorosłych w rozmowie indywidualnej jest spokojny i przyznaje się do swoich zachowań.

Mocne strony
Ma zdolności manualne, pomaga przy przygotowaniu dekoracji i sprzętu na uroczystości szkolne. Chętnie podejmuje się zadań, w których może coś zrobić własnymi rękami.

Działania szkoły
Rozmowy z wychowawcą i pedagogiem ([data, data]), kontrakt dotyczący frekwencji (od [data]) – przez pierwsze dwa tygodnie przestrzegany, potem nie. Zajęcia wyrównawcze z matematyki – uczeń był na [2] z [8] spotkań. Rodzice zostali zaproszeni na rozmowę dwukrotnie; przyszła matka ([data]).

Opinia opisuje funkcjonowanie ucznia w szkole od [września 2025 r.] do dnia jej sporządzenia.

[podpis wychowawcy]        [podpis pedagoga]        [podpis i pieczęć dyrektora]`
    }
  ],
  phrases: [
    ['Wstęp', [
      'W odpowiedzi na pismo z dnia [data] przekazujemy informację o funkcjonowaniu ucznia w szkole.',
      'Uczeń uczęszcza do naszej szkoły od [data]; wychowawcą klasy jestem od [data].',
      'Opinia obejmuje okres od [data] do dnia jej sporządzenia.'
    ]],
    ['Frekwencja i nauka', [
      'W bieżącym roku szkolnym uczeń ma [liczba] godzin nieobecności, w tym [liczba] nieusprawiedliwionych.',
      'Osiąga wyniki [dobre / dostateczne]; najlepiej radzi sobie z [przedmiot].',
      'Od [miesiąca] wyniki z [przedmiotu] wyraźnie się obniżyły.'
    ]],
    ['Zachowanie i relacje', [
      'Jest koleżeński i ma w klasie stałą grupę kolegów.',
      'W tym semestrze odnotowano [liczba] uwag dotyczących [opis].',
      'W rozmowie indywidualnej jest spokojny i przyznaje się do swoich zachowań.',
      'Według relacji ucznia [opis] – szkoła nie ma informacji, które by to potwierdzały.'
    ]],
    ['Kontakt z rodzicami', [
      'Na zebrania przychodzi zazwyczaj [matka / ojciec / oboje rodzice].',
      'Oboje rodzice kontaktują się z wychowawcą przez dziennik elektroniczny.',
      'Ucznia odbierają ze szkoły [osoby upoważnione na piśmie].'
    ]],
    ['Działania szkoły', [
      'Pedagog szkolny przeprowadził z uczniem [liczba] rozmów wspierających.',
      'Uczeń uczestniczy w zajęciach [nazwa] w wymiarze [liczba] godz. tygodniowo.',
      'Rodzice zostali zaproszeni na rozmowę w dniach [daty].'
    ]]
  ],
  mistakes: [
    'Ocenianie rodziców („matka bardziej dba o dziecko”) zamiast opisu faktów – sąd sam ocenia, szkoła opisuje to, co widzi.',
    'Powtarzanie informacji od innych osób jak własnych obserwacji – zawsze zaznacz źródło.',
    'Stawianie diagnoz i domysłów („prawdopodobnie przeżywa rozwód”) zamiast opisu zachowań.',
    'Pisanie o innych uczniach z imienia i nazwiska.',
    'Przekazywanie opinii jednemu z rodziców „na sprawę” bez wiedzy dyrektora i bez zachowania tej samej treści, jaką dostałby sąd.',
    'Rozpowiadanie, o co pyta sąd – treść pisma służy wyłącznie do przygotowania opinii.'
  ],
  faq: [
    ['Kto podpisuje opinię o uczniu dla sądu?', 'Opinię przygotowuje zwykle wychowawca, czasem z pedagogiem i nauczycielami, a szkoła przekazuje ją pismem podpisanym przez dyrektora. Szczegóły określa procedura Twojej placówki – sprawdź ją przed wysłaniem.'],
    ['Czy w opinii mogę napisać, z którym rodzicem dziecku jest lepiej?', 'Nie. Szkoła opisuje funkcjonowanie ucznia i fakty, które sama obserwuje: frekwencję, naukę, zachowanie, kontakt rodziców ze szkołą. Ocena sytuacji rodzinnej należy do sądu.'],
    ['Co zrobić, gdy o opinię prosi jeden z rodziców, a nie sąd?', 'Zgłoś to dyrektorowi i postępuj według procedury szkoły. Jeśli szkoła wydaje informację, powinna mieć tę samą, neutralną treść, jaką otrzymałby sąd – bez stawania po stronie żadnego z rodziców.'],
    ['Czy mogę powiedzieć rodzicom, o co pytał sąd?', 'Ostrożnie. Prezes UODO upomniał szkołę, która ujawniła treść pisma z sądu rodzinnego (biuletyn UODO, 30.09.2024): dane z takiego pisma szkoła może wykorzystać tylko do przygotowania opinii. W razie wątpliwości zapytaj inspektora ochrony danych.'],
    ['Czy mogę użyć AI do napisania opinii dla sądu?', 'Tylko do uporządkowania anonimowych notatek – bez imienia, nazwiska, sygnatury i danych rodziców. Dane uzupełnij w dokumencie szkoły, a całość dokładnie sprawdź: za każde zdanie odpowiada szkoła.']
  ],
  extraLink: { url: 'opinia-wychowawcy-o-uczniu-przyklady.html', text: 'Zobacz też: opinia wychowawcy o uczniu dla poradni i na prośbę rodziców →' },
  tool: {
    name: 'EduDialog',
    url: 'edudialog.html?mode=ppp',
    campaign: 'opinia-do-sadu',
    text: 'Wpisz potoczne, anonimowe notatki o uczniu (bez imienia, nazwiska i sygnatury sprawy), a EduDialog zamieni je w rzeczowy, neutralny tekst – fakty zamiast ocen. Dane ucznia dopiszesz dopiero w dokumencie szkoły. Za darmo, bez rejestracji.'
  }
});

// ---------------------------------------------------------------------------------------------
// Partia z 12.12.2026: sprawozdania i wnioski za I półrocze (szczyt zapytań w styczniu, a nowa
// strona potrzebuje kilku tygodni na zaindeksowanie). Bez numerów przepisów – nie sprawdzaliśmy
// ich w ISAP; o układzie sprawozdania decyduje placówka. Pomoc pp tylko liczbowo i ogólnie,
// bez diagnoz i danych dzieci (sprawozdanie czyta cała rada pedagogiczna).
// ---------------------------------------------------------------------------------------------
const NOWE12 = { updated: '12 grudnia 2026', updatedIso: '2026-12-12' };
const SPR_TOOL = (campaign, text) => ({ name: 'EduSprawozdawca', url: 'edusprawozdania.html', campaign, text });
const SPR_FAQ_AI = ['Czy mogę napisać sprawozdanie z pomocą AI?', 'Tak, jako pomoc w redagowaniu: podaj liczby i ogólne informacje, bez imion, nazwisk i diagnoz dzieci. Przeczytaj i popraw wynik – za treść sprawozdania odpowiadasz Ty.'];

PAGES.push(
  {
    slug: 'sprawozdanie-nauczyciela-przedszkola-przyklady.html',
    ...NOWE12,
    title: 'Sprawozdanie nauczyciela przedszkola za I półrocze – wzór',
    description: 'Wzór sprawozdania z pracy wychowawczo-dydaktycznej w przedszkolu za I półrocze: układ, dwa przykłady (grupa 3–4-latków i 5–6-latków), wnioski na II półrocze i zwroty.',
    kicker: 'Wzory i przykłady · Przedszkole · I półrocze',
    h1: 'Sprawozdanie nauczyciela przedszkola za I półrocze – wzór i przykłady',
    short: 'Sprawozdanie z pracy wychowawczo-dydaktycznej za I półrocze podsumowuje, co działo się w grupie od września: jak dzieci się zaadaptowały, co udało się zrealizować z podstawy programowej, jak dzieci rozwijają się w poszczególnych obszarach, jaką pomoc otrzymały, jak układała się współpraca z rodzicami i co z tego wynika na drugie półrocze. Wzór ustala przedszkole – poniżej jest uniwersalny układ, dwa przykłady i bank zwrotów.',
    rulesTitle: 'Co zwykle zawiera sprawozdanie nauczyciela przedszkola',
    rules: [
      'Informacje o grupie: wiek dzieci, liczba, frekwencja i to, jak przebiegła adaptacja.',
      'Realizację podstawy programowej i planu pracy – tematy kompleksowe, projekty, programy własne.',
      'Rozwój dzieci w obszarach: samodzielność, relacje, mowa, myślenie matematyczne, ruch, twórczość.',
      'W grupie najstarszej: wnioski z obserwacji i diagnozy dojrzałości szkolnej – ogólnie, bez wyników konkretnych dzieci.',
      'Pomoc psychologiczno-pedagogiczną – formy i liczbę dzieci, bez diagnoz.',
      'Współpracę z rodzicami i specjalistami oraz uroczystości, wycieczki i konkursy.',
      'Wnioski do pracy w II półroczu wynikające z tego, co opisujesz wyżej.'
    ],
    examplesNote: 'Dane w nawiasach kwadratowych zastąp danymi swojej grupy, a punkty ułóż według wzoru obowiązującego w Twoim przedszkolu.',
    examples: [
      {
        label: 'Przykład 1: grupa 3–4-latków',
        meta: 'I półrocze · sprawozdanie nauczyciela przedszkola',
        text: `Sprawozdanie z pracy wychowawczo-dydaktycznej w grupie [Biedronki] (3–4-latki) za I półrocze roku szkolnego [2026/2027]

1. Informacje o grupie
Grupa liczy [23] dzieci: [11] dziewczynek i [12] chłopców, w tym [15] dzieci rozpoczęło edukację przedszkolną we wrześniu. Średnia frekwencja wyniosła [74]%; najwięcej nieobecności przypadło na listopad, w okresie infekcji.

2. Adaptacja
Większość dzieci zaadaptowała się w ciągu pierwszych tygodni. [3] dzieci długo przeżywało rozstanie z rodzicem – pomogły krótsze pobyty na początku, stały rytuał pożegnania i ulubiona przytulanka z domu. Obecnie wszystkie dzieci chętnie przychodzą do przedszkola.

3. Realizacja podstawy programowej
Zrealizowano zaplanowane tematy kompleksowe, m.in. „Moje przedszkole”, „Jesień w lesie”, „Moje ciało”, „Zwierzęta przygotowują się do zimy” i „Święta tuż-tuż”. Szczególny nacisk położono na samoobsługę, zabawy ruchowe i rozwój mowy. Prowadzono codzienne zabawy paluszkowe i ćwiczenia oddechowe.

4. Rozwój dzieci
Dzieci coraz sprawniej samodzielnie jedzą, myją ręce i korzystają z toalety; zakładanie butów i kurtki wymaga jeszcze pomocy u około połowy grupy. Większość dzieci zna zasady obowiązujące w sali i stara się ich przestrzegać, choć zdarzają się spory o zabawki. Dzieci chętnie śpiewają, recytują krótkie wierszyki i uczestniczą w zabawach ruchowych. U [5] dzieci obserwuje się trudności w wymowie – zostały skierowane na badanie logopedyczne.

5. Pomoc psychologiczno-pedagogiczna
[4] dzieci korzysta z zajęć logopedycznych, [1] dziecko – z zajęć rewalidacyjnych. Na bieżąco współpracowano z logopedą i psychologiem przedszkola.

6. Współpraca z rodzicami
Odbyły się [2] zebrania z rodzicami i konsultacje indywidualne. Rodzice otrzymywali informacje o realizowanych tematach i piosenkach na tablicy w szatni. Pomagali w organizacji pasowania na przedszkolaka i spotkania świątecznego.

7. Uroczystości i wydarzenia
Pasowanie na przedszkolaka, Dzień Pluszowego Misia, andrzejki, spotkanie z Mikołajem, spotkanie świąteczne z rodzicami, teatrzyk [nazwa].

8. Wnioski do pracy w II półroczu
– Kontynuować ćwiczenia samoobsługowe, zwłaszcza ubieranie się i zapinanie.
– Wprowadzić więcej zabaw uczących czekania na swoją kolej i dzielenia się zabawkami.
– Codziennie prowadzić ćwiczenia artykulacyjne i oddechowe w formie zabawy.
– Zachęcać rodziców do wspólnego czytania z dziećmi w domu.`
      },
      {
        label: 'Przykład 2: grupa 5–6-latków (przed pójściem do szkoły)',
        meta: 'I półrocze · sprawozdanie nauczyciela przedszkola',
        text: `Sprawozdanie z pracy wychowawczo-dydaktycznej w grupie [Sowy] (5–6-latki) za I półrocze roku szkolnego [2026/2027]

1. Informacje o grupie
Grupa liczy [25] dzieci, w tym [17] sześciolatków, które we wrześniu rozpoczną naukę w szkole. Średnia frekwencja wyniosła [81]%. Grupa jest zżyta, dzieci chętnie współpracują w zespołach.

2. Realizacja podstawy programowej
Zrealizowano tematy kompleksowe zgodne z planem pracy, m.in. „Bezpieczna droga”, „Polska – mój kraj”, „Kosmos”, „Zdrowo jem, zdrowo rosnę” i „Zimowe święta”. Realizowano program własny [nazwa programu, np. „Mały badacz”] – dzieci przeprowadziły [6] prostych doświadczeń przyrodniczych. Raz w tygodniu odbywały się zajęcia z kodowania na macie.

3. Rozwój dzieci i przygotowanie do szkoły
Przeprowadzono obserwację na początku roku i zebrano wnioski do pracy z grupą. Większość dzieci prawidłowo przelicza w zakresie 10, rozpoznaje litery poznane na zajęciach i podejmuje próby czytania prostych wyrazów. Mocną stroną grupy jest wiedza o świecie i chęć zadawania pytań. Do pracy pozostaje: chwyt narzędzia pisarskiego i precyzja ruchów dłoni u [7] dzieci, koncentracja uwagi podczas dłuższych zadań oraz radzenie sobie z przegraną w grach.

4. Pomoc psychologiczno-pedagogiczna
[6] dzieci korzysta z zajęć logopedycznych, [3] – z zajęć rozwijających umiejętności społeczno-emocjonalne, [2] dzieci uczestniczy w zajęciach korekcyjno-kompensacyjnych. Rodzicom [4] dzieci zaproponowano konsultację w poradni psychologiczno-pedagogicznej.

5. Współpraca z rodzicami i środowiskiem
Odbyły się [2] zebrania, w tym spotkanie o przygotowaniu do szkoły, oraz konsultacje indywidualne. Rodzice prowadzili w grupie zajęcia o swoich zawodach ([4] spotkania). Grupa odwiedziła [bibliotekę miejską] i [szkołę podstawową nr …].

6. Uroczystości, konkursy, wycieczki
Dzień Przedszkolaka, Święto Niepodległości (wspólne śpiewanie hymnu), andrzejki, mikołajki, jasełka dla rodziców. [5] dzieci wzięło udział w konkursie plastycznym [nazwa]; [1] praca została wyróżniona.

7. Wnioski do pracy w II półroczu
– Codziennie wprowadzać ćwiczenia usprawniające dłoń i chwyt (lepienie, wycinanie, rysowanie po śladzie).
– Wydłużać stopniowo czas pracy nad jednym zadaniem, nagradzając wytrwałość.
– Organizować gry z zasadami i rozmawiać o emocjach po przegranej.
– Przekazać rodzicom informację o gotowości dziecka do podjęcia nauki w szkole w terminie ustalonym w przedszkolu.`
      }
    ],
    phrases: [
      ['Grupa i adaptacja', [
        'Większość dzieci zaadaptowała się do warunków przedszkolnych w ciągu pierwszych tygodni.',
        'Dzieci chętnie przychodzą do przedszkola i znają rytm dnia.',
        'Grupa jest zżyta, dzieci chętnie bawią się razem i pomagają sobie nawzajem.',
        'Średnia frekwencja w I półroczu wyniosła [ ]%.'
      ]],
      ['Realizacja podstawy programowej', [
        'Zrealizowano zaplanowane tematy kompleksowe zgodnie z miesięcznymi planami pracy.',
        'Treści podstawy programowej realizowano głównie przez zabawę, doświadczanie i działanie.',
        'Codziennie organizowano zabawy ruchowe w sali i na świeżym powietrzu.',
        'Realizowano program własny [nazwa], rozwijający zainteresowania przyrodnicze dzieci.'
      ]],
      ['Rozwój dzieci', [
        'Dzieci coraz sprawniej wykonują czynności samoobsługowe.',
        'Większość dzieci zna i przestrzega zasad obowiązujących w grupie.',
        'Dzieci chętnie wypowiadają się na forum grupy i odpowiadają na pytania.',
        'Większość dzieci przelicza przedmioty w zakresie [ ] i porównuje liczebność zbiorów.',
        'Do dalszej pracy pozostaje sprawność dłoni i precyzja ruchów.'
      ]],
      ['Pomoc psychologiczno-pedagogiczna', [
        '[ ] dzieci korzysta z zajęć logopedycznych.',
        'Na bieżąco współpracowano z logopedą i psychologiem przedszkola.',
        'Rodzicom części dzieci zaproponowano konsultację w poradni psychologiczno-pedagogicznej.'
      ]],
      ['Współpraca z rodzicami', [
        'Odbyły się [ ] zebrania z rodzicami oraz konsultacje indywidualne.',
        'Rodzice aktywnie włączali się w organizację uroczystości przedszkolnych.',
        'Rodzice na bieżąco otrzymywali informacje o realizowanych tematach i osiągnięciach dzieci.'
      ]],
      ['Wnioski na II półrocze', [
        'Kontynuować ćwiczenia samoobsługowe i rozwijające samodzielność.',
        'Wprowadzać więcej zabaw rozwijających koncentrację uwagi.',
        'Codziennie prowadzić ćwiczenia artykulacyjne i oddechowe w formie zabawy.',
        'Zachęcać rodziców do wspólnego czytania z dziećmi.'
      ]]
    ],
    mistakes: [
      'Lista tematów z planu bez słowa o tym, co dzieci z nich wyniosły.',
      'Imiona dzieci przy trudnościach, wynikach diagnozy czy pomocy pp – wystarczą liczby.',
      'Wnioski oderwane od opisu („rozwijać kreatywność”) zamiast odpowiedzi na wskazane trudności.',
      'Język diagnostyczny o konkretnych dzieciach („dziecko ma ADHD”) – sprawozdanie czyta cała rada.',
      'Zeszłoroczne sprawozdanie z podmienioną nazwą grupy.'
    ],
    faq: [
      ['Czy jest jeden obowiązujący wzór sprawozdania w przedszkolu?', 'Nie. Zakres i formę sprawozdania ustala zwykle dyrektor przedszkola. Jeśli macie własny formularz, wypełnij jego punkty – układ z tej strony może pomóc je uzupełnić.'],
      ['Kiedy składa się sprawozdanie za I półrocze?', 'Zwykle na posiedzenie rady pedagogicznej podsumowujące pierwsze półrocze, czyli w styczniu lub na początku lutego. Termin podaje dyrekcja.'],
      ['Czy w sprawozdaniu podawać wyniki diagnozy dojrzałości szkolnej?', 'Tylko ogólnie, dla całej grupy: co jest mocną stroną dzieci, nad czym trzeba popracować. Wyniki konkretnych dzieci przekazuje się rodzicom, a nie w sprawozdaniu dla rady.'],
      SPR_FAQ_AI
    ],
    extraLink: { url: 'wnioski-do-dalszej-pracy-przyklady.html', text: 'Zobacz też: gotowe wnioski do pracy w II półroczu →' },
    tool: SPR_TOOL('sprawozdanie-przedszkole', 'Wybierz „Przedszkole”, wklej nagłówki wymagane w Twojej placówce (jeśli są) i dopisz krótkie notatki – liczby, tematy, wydarzenia, bez imion dzieci. AI ułoży z tego sprawozdanie półroczne, które poprawisz na kartce i pobierzesz do Worda. Za darmo, bez rejestracji.')
  },
  {
    slug: 'sprawozdanie-pedagoga-szkolnego-przyklady.html',
    ...NOWE12,
    title: 'Sprawozdanie pedagoga szkolnego za I półrocze – wzór',
    description: 'Wzór sprawozdania z pracy pedagoga (także psychologa i pedagoga specjalnego) za I półrocze: układ, dwa przykłady – szkoła podstawowa i przedszkole – oraz wnioski i zwroty.',
    kicker: 'Wzory i przykłady · Specjaliści · I półrocze',
    h1: 'Sprawozdanie z pracy pedagoga szkolnego za I półrocze – wzór i przykłady',
    short: 'Sprawozdanie pedagoga za I półrocze pokazuje radzie pedagogicznej, jak wyglądała pomoc psychologiczno-pedagogiczna w szkole: ile uczniów objęto wsparciem i w jakich formach, jakie działania profilaktyczne przeprowadzono, jak układała się współpraca z wychowawcami, rodzicami, poradnią i innymi instytucjami oraz co z tego wynika na drugie półrocze. Ten sam układ sprawdzi się u psychologa i pedagoga specjalnego. Pisz liczbami i ogólnie – bez nazwisk i diagnoz.',
    rulesTitle: 'Co zwykle zawiera sprawozdanie pedagoga',
    rules: [
      'Diagnozę potrzeb – co pokazały obserwacje, ankiety i rozmowy z wychowawcami na początku roku.',
      'Pomoc psychologiczno-pedagogiczną w liczbach: formy zajęć, liczba uczniów, liczba konsultacji.',
      'Działania profilaktyczne i wychowawcze: zajęcia w klasach, programy, akcje szkolne.',
      'Interwencje w sytuacjach kryzysowych – ogólnie, bez szczegółów pozwalających rozpoznać ucznia.',
      'Współpracę z wychowawcami, rodzicami, poradnią i instytucjami (np. MOPS, policja, sąd rodzinny).',
      'Pracę w zespołach i własny rozwój zawodowy (szkolenia, sieci współpracy).',
      'Wnioski i plan działań na II półrocze.'
    ],
    examplesNote: 'Liczby w nawiasach kwadratowych zastąp danymi swojej placówki. Nazwy programów i instytucji wpisz tylko wtedy, gdy rzeczywiście z nich korzystaliście.',
    examples: [
      {
        label: 'Przykład 1: pedagog w szkole podstawowej',
        meta: 'I półrocze · sprawozdanie pedagoga szkolnego',
        text: `Sprawozdanie z pracy pedagoga szkolnego za I półrocze roku szkolnego [2026/2027]

1. Rozpoznanie potrzeb
Na początku roku przeprowadzono rozmowy z wychowawcami wszystkich klas, przeanalizowano opinie i orzeczenia poradni oraz ankietę dotyczącą samopoczucia uczniów w klasach [4–8]. Najczęściej wskazywane potrzeby: trudności w relacjach rówieśniczych, nadmierne korzystanie z telefonów i sieci, obniżony nastrój i trudności z motywacją do nauki.

2. Pomoc psychologiczno-pedagogiczna
– W szkole uczy się [48] uczniów z opiniami poradni i [9] uczniów z orzeczeniami o potrzebie kształcenia specjalnego.
– Zajęcia rozwijające kompetencje emocjonalno-społeczne: [3] grupy, łącznie [21] uczniów.
– Konsultacje indywidualne z uczniami: [86], z rodzicami: [54], z nauczycielami: [62].
– Udział w opracowaniu i ocenie [9] IPET oraz w spotkaniach zespołów.

3. Profilaktyka i wychowanie
Przeprowadzono zajęcia w klasach o bezpieczeństwie w sieci i cyberprzemocy ([14] godzin), o emocjach i radzeniu sobie ze stresem ([10] godzin) oraz warsztaty integracyjne w klasach [4]. Zorganizowano Dzień Życzliwości i szkolną akcję [nazwa]. Współorganizowano spotkanie uczniów klas [7–8] z [dzielnicowym].

4. Sytuacje kryzysowe
Podjęto [5] interwencji w sytuacjach przemocy rówieśniczej i [2] w sytuacjach zagrażających zdrowiu uczniów – zgodnie z procedurami szkoły i standardami ochrony małoletnich. W [1] przypadku wszczęto procedurę „Niebieskie Karty”.

5. Współpraca
Współpracowano z poradnią psychologiczno-pedagogiczną, ośrodkiem pomocy społecznej, kuratorami sądowymi i policją. Przygotowano [6] opinii o uczniach na prośbę instytucji. Prowadzono stały kontakt z wychowawcami w sprawie frekwencji – [7] uczniów objęto szczególnym monitorowaniem nieobecności.

6. Rozwój zawodowy
Udział w szkoleniu [temat] i w sieci współpracy pedagogów szkolnych [organizator].

7. Wnioski i plan na II półrocze
– Kontynuować zajęcia rozwijające kompetencje emocjonalno-społeczne; utworzyć dodatkową grupę dla klas [6–7].
– Przeprowadzić warsztaty dla rodziców o higienie cyfrowej dzieci.
– Wzmocnić współpracę z wychowawcami w szybkim reagowaniu na nieobecności.
– Zaktualizować wspólnie z zespołem diagnozę czynników chroniących i czynników ryzyka.`
      },
      {
        label: 'Przykład 2: pedagog specjalny w przedszkolu',
        meta: 'I półrocze · sprawozdanie specjalisty',
        text: `Sprawozdanie z pracy pedagoga specjalnego za I półrocze roku szkolnego [2026/2027]

1. Rozpoznanie potrzeb
We wrześniu i październiku przeprowadzono obserwacje dzieci we wszystkich grupach we współpracy z nauczycielami. Na tej podstawie wskazano dzieci wymagające wsparcia w rozwoju mowy, koncentracji uwagi, sprawności ruchowej i funkcjonowaniu społecznym.

2. Pomoc psychologiczno-pedagogiczna
– W przedszkolu jest [6] dzieci z orzeczeniami o potrzebie kształcenia specjalnego i [3] dzieci z opiniami o potrzebie wczesnego wspomagania rozwoju.
– Zajęcia rewalidacyjne prowadzone z [4] dzieci zgodnie z zaleceniami orzeczeń.
– Zajęcia korekcyjno-kompensacyjne: [2] grupy, łącznie [9] dzieci.
– Udział w opracowaniu [6] IPET i [6] WOPFU.

3. Wsparcie nauczycieli i rodziców
Prowadzono konsultacje z nauczycielami ([38]) dotyczące dostosowań i organizacji pracy w grupie, przygotowano pomoce wizualne (plany dnia, karty „najpierw–potem”). Odbyło się [31] konsultacji z rodzicami; rodzicom [5] dzieci zaproponowano diagnozę w poradni.

4. Współpraca z instytucjami
Współpracowano z poradnią psychologiczno-pedagogiczną i z zespołem wczesnego wspomagania rozwoju.

5. Wnioski i plan na II półrocze
– Wprowadzić we wszystkich grupach stały, ilustrowany plan dnia.
– Zorganizować spotkanie dla rodziców o wspieraniu samodzielności dziecka w domu.
– Kontynuować zajęcia korekcyjno-kompensacyjne; po marcowej ocenie efektywności zmodyfikować skład grup.`
      }
    ],
    phrases: [
      ['Rozpoznanie potrzeb', [
        'Na początku roku przeprowadzono rozmowy z wychowawcami i analizę dokumentacji uczniów.',
        'Najczęściej wskazywane potrzeby dotyczyły relacji rówieśniczych i radzenia sobie z emocjami.',
        'Wyniki ankiety posłużyły do zaplanowania działań profilaktycznych w klasach.'
      ]],
      ['Pomoc psychologiczno-pedagogiczna', [
        'Pomocą psychologiczno-pedagogiczną objęto [ ] uczniów.',
        'Przeprowadzono [ ] konsultacji z uczniami, [ ] z rodzicami i [ ] z nauczycielami.',
        'Uczestniczono w pracach zespołów opracowujących IPET.',
        'Na bieżąco monitorowano realizację zaleceń z opinii i orzeczeń poradni.'
      ]],
      ['Profilaktyka', [
        'Przeprowadzono zajęcia profilaktyczne w klasach [ ] dotyczące bezpieczeństwa w sieci.',
        'Zorganizowano warsztaty integracyjne dla klas rozpoczynających nowy etap edukacji.',
        'Działania profilaktyczne realizowano zgodnie z programem wychowawczo-profilaktycznym szkoły.'
      ]],
      ['Współpraca', [
        'Współpracowano z poradnią psychologiczno-pedagogiczną oraz ośrodkiem pomocy społecznej.',
        'Przygotowano [ ] opinii o uczniach na prośbę instytucji.',
        'Prowadzono stały kontakt z wychowawcami w sprawie frekwencji i zachowania uczniów.'
      ]],
      ['Wnioski', [
        'Kontynuować zajęcia rozwijające kompetencje emocjonalno-społeczne.',
        'Zorganizować spotkanie dla rodziców na temat [ ].',
        'Wzmocnić współpracę z wychowawcami w szybkim reagowaniu na trudności uczniów.'
      ]]
    ],
    mistakes: [
      'Opisy przypadków, z których da się rozpoznać ucznia („uczeń klasy 5b, którego rodzice się rozwodzą…”).',
      'Lista zadań z przepisów zamiast tego, co faktycznie zrobiono w tym półroczu.',
      'Same liczby bez wniosków – rada potrzebuje wiedzieć, co z nich wynika.',
      'Szczegóły interwencji i procedur w dokumencie, który czytają wszyscy nauczyciele.',
      'Wnioski, których pedagog nie może zrealizować sam (np. „zmniejszyć liczebność klas”), bez wskazania, kto ma działać.'
    ],
    faq: [
      ['Czy sprawozdanie pedagoga ma obowiązujący wzór?', 'Nie ma jednego wzoru. Zakres sprawozdania ustala zwykle dyrektor, często w oparciu o plan pracy pedagoga i program wychowawczo-profilaktyczny szkoły. Najprościej ułożyć je według punktów własnego planu pracy.'],
      ['Czy w sprawozdaniu można opisywać konkretne interwencje?', 'Tylko ogólnie i liczbowo: rodzaj sytuacji i podjęte kroki, bez szczegółów pozwalających rozpoznać ucznia lub rodzinę. Pełna dokumentacja interwencji zostaje w dokumentacji pedagoga.'],
      ['Czy ten wzór pasuje do sprawozdania psychologa lub pedagoga specjalnego?', 'Tak. Układ jest ten sam – zmieniają się formy zajęć i akcenty. Pedagog specjalny opisze więcej wsparcia nauczycieli w dostosowaniach i pracę zespołów IPET, psycholog – konsultacje, diagnozę i wsparcie w kryzysie.'],
      SPR_FAQ_AI
    ],
    extraLink: { url: 'sprawozdanie-logopedy-przyklady.html', text: 'Zobacz też: sprawozdanie logopedy za I półrocze →' },
    tool: SPR_TOOL('sprawozdanie-pedagoga', 'Wklej punkty swojego planu pracy albo wzór sprawozdania obowiązujący w szkole i dopisz krótkie notatki z liczbami – bez nazwisk i opisów przypadków. AI ułoży z tego czytelne sprawozdanie, które poprawisz na kartce i pobierzesz do Worda. Za darmo, bez rejestracji.')
  },
  {
    slug: 'sprawozdanie-logopedy-przyklady.html',
    ...NOWE12,
    title: 'Sprawozdanie logopedy za I półrocze – wzór i przykłady',
    description: 'Wzór sprawozdania z pracy logopedy w przedszkolu i szkole za I półrocze: badania przesiewowe, terapia w liczbach, efekty, współpraca z rodzicami, wnioski i zwroty.',
    kicker: 'Wzory i przykłady · Specjaliści · I półrocze',
    h1: 'Sprawozdanie logopedy za I półrocze – wzór i przykłady',
    short: 'Sprawozdanie logopedy za I półrocze zbiera w jednym miejscu to, co działo się w gabinecie i poza nim: wyniki badań przesiewowych, liczbę dzieci objętych terapią, najczęstsze rodzaje zaburzeń mowy (zbiorczo), efekty pracy, współpracę z rodzicami i nauczycielami oraz plan na drugie półrocze. Podajesz liczby i tendencje – nigdy nazwiska przy diagnozach.',
    rulesTitle: 'Co zwykle zawiera sprawozdanie logopedy',
    rules: [
      'Badania przesiewowe: ile dzieci przebadano, u ilu stwierdzono potrzebę terapii.',
      'Terapię w liczbach: liczba dzieci, liczba grup lub zajęć w tygodniu, lista oczekujących.',
      'Rodzaje zaburzeń zbiorczo (np. „najczęściej seplenienie i rotacyzm”), bez danych konkretnych dzieci.',
      'Efekty: ilu dzieciom zakończono terapię, u ilu widać postęp, co utrudniało pracę (np. frekwencja).',
      'Współpracę z rodzicami (zeszyty, konsultacje, ćwiczenia domowe) i nauczycielami.',
      'Działania profilaktyczne: zajęcia w grupach, porady dla rodziców, akcje.',
      'Wnioski i plan na II półrocze.'
    ],
    examplesNote: 'Liczby w nawiasach kwadratowych zastąp swoimi danymi. Rodzaje zaburzeń podawaj zbiorczo, dla całej grupy dzieci objętych terapią.',
    examples: [
      {
        label: 'Przykład 1: logopeda w przedszkolu',
        meta: 'I półrocze · sprawozdanie logopedy',
        text: `Sprawozdanie z pracy logopedy za I półrocze roku szkolnego [2026/2027]

1. Badania przesiewowe
We wrześniu i październiku przeprowadzono przesiewowe badanie mowy [118] dzieci ze wszystkich grup. Potrzebę terapii logopedycznej stwierdzono u [41] dzieci, u [12] kolejnych zalecono obserwację i ponowne badanie w II półroczu.

2. Terapia logopedyczna
Terapią objęto [32] dzieci (zajęcia indywidualne lub w parach, [1–2] razy w tygodniu). [9] dzieci czeka na miejsce – w pierwszej kolejności przyjmowane są dzieci najstarsze. Najczęstsze zaburzenia to seplenienie, nieprawidłowa realizacja głoski r oraz opóźniony rozwój mowy u dzieci najmłodszych. U wielu dzieci pracowano także nad prawidłowym oddychaniem i połykaniem.

3. Efekty
Terapię zakończono u [6] dzieci. U [19] dzieci widoczny jest wyraźny postęp – prawidłowo wywołane głoski są utrwalane w wyrazach i zdaniach. Postęp utrudniały częste nieobecności w okresie jesiennym i nieregularne wykonywanie ćwiczeń w domu.

4. Współpraca z rodzicami i nauczycielami
Każde dziecko ma zeszyt z ćwiczeniami do domu. Przeprowadzono [27] konsultacji z rodzicami i przygotowano w szatni gazetkę „Ćwiczymy buzię i język”. Nauczycielom przekazano propozycje zabaw oddechowych i artykulacyjnych do codziennej pracy w grupie. Rodzicom [5] dzieci zaproponowano konsultację laryngologiczną lub ortodontyczną.

5. Profilaktyka
W grupach najmłodszych przeprowadzono [8] zajęć logopedycznych w formie zabawy. Zorganizowano Dzień Logopedy z konkursem rymowanek.

6. Wnioski i plan na II półrocze
– Ponownie zbadać dzieci objęte obserwacją i uzupełnić grupy terapeutyczne.
– Zorganizować spotkanie dla rodziców o tym, jak ćwiczyć w domu w 5 minut dziennie.
– Kontynuować współpracę z nauczycielami w codziennych ćwiczeniach w grupach.`
      },
      {
        label: 'Przykład 2: logopeda w szkole podstawowej',
        meta: 'I półrocze · sprawozdanie logopedy',
        text: `Sprawozdanie z pracy logopedy szkolnego za I półrocze roku szkolnego [2026/2027]

1. Badania przesiewowe
Przebadano [64] uczniów klas [1] oraz uczniów nowo przyjętych do szkoły. Potrzebę terapii stwierdzono u [17] uczniów.

2. Terapia logopedyczna
Zajęciami objęto [24] uczniów, w tym [5] uczniów z orzeczeniami o potrzebie kształcenia specjalnego (zajęcia zgodnie z zaleceniami). Zajęcia odbywały się indywidualnie lub w grupach [2–3]-osobowych. Najczęstsze trudności: wady wymowy, trudności w różnicowaniu głosek podobnych, które przekładają się na błędy w pisaniu, oraz ubogie słownictwo.

3. Efekty
Terapię zakończono u [4] uczniów. U większości pozostałych widoczny jest postęp w poprawnej wymowie i w czytaniu na głos. U [3] uczniów brak postępów – zaproponowano rodzicom pogłębioną diagnozę w poradni.

4. Współpraca
Współpracowano z wychowawcami klas [1–3] w zakresie ćwiczeń słuchu fonemowego podczas zajęć oraz z pedagogiem specjalnym. Odbyło się [19] konsultacji z rodzicami.

5. Wnioski i plan na II półrocze
– Kontynuować terapię; włączyć ćwiczenia słuchu fonemowego wspierające naukę pisania.
– Przekazać wychowawcom klas 1 zestaw krótkich ćwiczeń do wykorzystania na zajęciach.
– Zaprosić rodziców uczniów nieregularnie uczęszczających na zajęcia na rozmowę.`
      }
    ],
    phrases: [
      ['Badania przesiewowe', [
        'Przeprowadzono przesiewowe badanie mowy [ ] dzieci.',
        'Potrzebę terapii logopedycznej stwierdzono u [ ] dzieci.',
        'U [ ] dzieci zalecono obserwację i ponowne badanie w II półroczu.'
      ]],
      ['Terapia', [
        'Terapią logopedyczną objęto [ ] dzieci.',
        'Zajęcia prowadzono indywidualnie lub w małych grupach, [ ] razy w tygodniu.',
        'Najczęstsze zaburzenia to seplenienie i nieprawidłowa realizacja głoski r.',
        'Pracowano także nad prawidłowym oddychaniem, połykaniem i słuchem fonemowym.'
      ]],
      ['Efekty', [
        'Terapię zakończono u [ ] dzieci.',
        'U większości dzieci widoczny jest postęp w utrwalaniu prawidłowej wymowy.',
        'Postęp utrudniała nieregularna frekwencja na zajęciach.'
      ]],
      ['Współpraca z rodzicami', [
        'Każde dziecko ma zeszyt z ćwiczeniami do wykonywania w domu.',
        'Przeprowadzono [ ] konsultacji z rodzicami.',
        'Rodzicom części dzieci zaproponowano konsultację u specjalisty (np. laryngologa, ortodonty).'
      ]],
      ['Wnioski', [
        'Kontynuować terapię z dziećmi, które nie zakończyły jej w I półroczu.',
        'Zachęcać rodziców do codziennych, krótkich ćwiczeń w domu.',
        'Kontynuować współpracę z nauczycielami w zakresie ćwiczeń w grupach i klasach.'
      ]]
    ],
    mistakes: [
      'Lista dzieci z rozpoznaniami – sprawozdanie czyta cała rada, wystarczą liczby i tendencje.',
      'Opis technik terapii zamiast efektów i wniosków.',
      'Brak informacji o liście oczekujących – to ważna wskazówka dla dyrektora.',
      'Wnioski bez związku z tym, co utrudniało pracę (np. frekwencja, brak ćwiczeń w domu).'
    ],
    faq: [
      ['Czy logopeda musi pisać sprawozdanie za I półrocze?', 'O tym, czy i w jakiej formie specjaliści składają sprawozdania półroczne, decyduje dyrektor placówki. W wielu szkołach i przedszkolach jest to stała praktyka przed radą podsumowującą półrocze.'],
      ['Czy w sprawozdaniu wymieniać dzieci z wadami wymowy?', 'Nie. Podaj liczby i najczęstsze rodzaje zaburzeń zbiorczo. Informacje o konkretnym dziecku zostają w dokumentacji logopedy i w rozmowie z jego rodzicami.'],
      ['Jak opisać efekty terapii, skoro trwa ona dłużej niż półrocze?', 'Podaj, ilu dzieciom terapię zakończono, u ilu widać postęp i na jakim etapie (wywołanie, utrwalanie głoski) jest większość, a także co utrudniało pracę.'],
      SPR_FAQ_AI
    ],
    extraLink: { url: 'sprawozdanie-pedagoga-szkolnego-przyklady.html', text: 'Zobacz też: sprawozdanie pedagoga i psychologa za I półrocze →' },
    tool: SPR_TOOL('sprawozdanie-logopedy', 'Wklej punkty wymagane w Twojej placówce i dopisz krótkie notatki: liczba przebadanych dzieci, liczba w terapii, zakończone terapie, współpraca – bez imion i diagnoz. AI ułoży z tego sprawozdanie do poprawienia na kartce i pobrania do Worda. Za darmo, bez rejestracji.')
  },
  {
    slug: 'wnioski-do-dalszej-pracy-przyklady.html',
    ...NOWE12,
    title: 'Wnioski do dalszej pracy na II półrocze – przykłady',
    description: 'Gotowe wnioski do dalszej pracy na II półrocze dla wychowawcy, nauczyciela przedmiotu, przedszkola i specjalistów – plus wzór: problem z I półrocza → konkretne działanie.',
    kicker: 'Wzory i przykłady · I półrocze',
    h1: 'Wnioski do dalszej pracy na II półrocze – przykłady dla szkoły i przedszkola',
    short: 'Wnioski do dalszej pracy zamykają każde sprawozdanie półroczne i są czytane najuważniej – na ich podstawie rada pedagogiczna planuje drugie półrocze. Dobry wniosek wynika z czegoś, co opisujesz wyżej (problemu albo sukcesu), i mówi, co konkretnie zrobisz. Poniżej jest prosty wzór budowania wniosku, przykłady pogrupowane według roli i błędy, których łatwo uniknąć.',
    rulesTitle: 'Jak napisać dobry wniosek do dalszej pracy',
    rules: [
      'Każdy wniosek wynika z czegoś, co opisujesz w sprawozdaniu: trudności, wyniku, obserwacji.',
      'Zaczynaj od czasownika: kontynuować, wprowadzić, zorganizować, monitorować, zachęcać.',
      'Pisz, co zrobisz, a nie co „powinno się poprawić” – „zorganizować warsztaty”, a nie „poprawić relacje”.',
      'Jeśli się da, dodaj termin albo częstotliwość („raz w tygodniu”, „do końca marca”).',
      'Wystarczą 3–5 wniosków. Lepiej mniej i do wykonania niż dziesięć ogólników.',
      'Wnioski dotyczące innych osób (dyrektora, rodziców) formułuj jako propozycje.'
    ],
    examplesNote: 'Wzór: co zaobserwowano w I półroczu → co robimy w II półroczu. Przykłady możesz kopiować i dopasować do swoich danych.',
    examples: [
      {
        label: 'Przykład 1: wychowawca klasy 1–3',
        meta: 'problem → wniosek',
        text: `Obserwacja: [5] uczniów czyta wolno i z trudem rozumie przeczytany tekst.
Wniosek: Prowadzić codzienne 10-minutowe ćwiczenia w czytaniu ze zrozumieniem; z uczniami z trudnościami pracować w małej grupie raz w tygodniu, a rodzicom przekazać propozycje ćwiczeń do domu.

Obserwacja: Na przerwach często dochodzi do sporów o zasady zabaw.
Wniosek: Ustalić z uczniami kodeks przerwy i raz w tygodniu prowadzić zajęcia z rozwiązywania konfliktów (krąg, scenki).

Obserwacja: Niska frekwencja rodziców na zebraniach.
Wniosek: Zaproponować rodzicom krótkie konsultacje w dogodnych godzinach i informować o postępach dzieci na bieżąco przez dziennik.`
      },
      {
        label: 'Przykład 2: wychowawca klasy 4–8',
        meta: 'problem → wniosek',
        text: `Obserwacja: Frekwencja w klasie spadła do [89]%, u [3] uczniów są liczne nieusprawiedliwione nieobecności.
Wniosek: Co tydzień analizować frekwencję, kontaktować się z rodzicami po trzecim dniu nieusprawiedliwionej nieobecności i współpracować z pedagogiem szkolnym.

Obserwacja: [4] uczniów ma ocenę niedostateczną z [matematyki].
Wniosek: Zachęcić uczniów do udziału w zajęciach wyrównawczych i ustalić z nauczycielem przedmiotu i rodzicami sposób uzupełnienia braków do [końca marca].

Obserwacja: Uczniowie zgłaszają nieprzyjemne komentarze w klasowej grupie w komunikatorze.
Wniosek: Przeprowadzić godzinę wychowawczą o kulturze w sieci i reagowaniu na cyberprzemoc; poinformować rodziców na zebraniu.`
      },
      {
        label: 'Przykład 3: przedszkole',
        meta: 'problem → wniosek',
        text: `Obserwacja: Około połowy dzieci potrzebuje pomocy przy ubieraniu się.
Wniosek: Codziennie przed wyjściem na dwór ćwiczyć samodzielne ubieranie się, z czasem na spokojne próby; poprosić rodziców o ćwiczenie zapinania w domu.

Obserwacja: Dzieci mają trudność z czekaniem na swoją kolej.
Wniosek: Wprowadzić gry z zasadami i rytuał „mówi ten, kto trzyma maskotkę” podczas zajęć w kręgu.

Obserwacja: U części sześciolatków nieprawidłowy chwyt kredki.
Wniosek: Codziennie prowadzić ćwiczenia sprawności dłoni (lepienie, wydzieranie, rysowanie po śladzie) i pokazać rodzicom, jak wspierać prawidłowy chwyt.`
      }
    ],
    phrases: [
      ['Wychowawca – nauka i frekwencja', [
        'Systematycznie monitorować frekwencję i szybko reagować na nieusprawiedliwione nieobecności.',
        'Motywować uczniów z trudnościami do udziału w zajęciach wyrównawczych.',
        'Kontynuować ćwiczenia w czytaniu ze zrozumieniem.',
        'Docenić postępy uczniów na forum klasy i w kontakcie z rodzicami.',
        'Zachęcać uczniów osiągających wysokie wyniki do udziału w konkursach.'
      ]],
      ['Wychowawca – zachowanie i relacje', [
        'Kontynuować działania integrujące zespół klasowy.',
        'Prowadzić zajęcia uczące rozwiązywania konfliktów bez przemocy.',
        'Przeprowadzić godzinę wychowawczą o bezpieczeństwie i kulturze w sieci.',
        'Ustalić z uczniami zasady zachowania na przerwach i konsekwentnie ich przestrzegać.',
        'Wzmacniać pozytywne zachowania pochwałą i informacją dla rodziców.'
      ]],
      ['Nauczyciel przedmiotu', [
        'Częściej stosować ocenianie kształtujące i informację zwrotną do prac uczniów.',
        'Zorganizować powtórzenie materiału z I półrocza przed sprawdzianem [ ].',
        'Dostosować wymagania do zaleceń z opinii i orzeczeń poradni.',
        'Wprowadzić więcej pracy w parach i grupach.',
        'Systematycznie sprawdzać prace domowe i omawiać najczęstsze błędy.'
      ]],
      ['Przedszkole', [
        'Kontynuować ćwiczenia samoobsługowe i rozwijające samodzielność.',
        'Codziennie prowadzić ćwiczenia artykulacyjne i oddechowe w formie zabawy.',
        'Wprowadzać więcej zabaw rozwijających koncentrację uwagi.',
        'Organizować codzienne zabawy ruchowe na świeżym powietrzu.',
        'Kontynuować ćwiczenia przygotowujące do nauki czytania i pisania w grupie najstarszej.',
        'Zachęcać rodziców do wspólnego czytania z dziećmi.'
      ]],
      ['Specjaliści i pomoc pp', [
        'Kontynuować zajęcia rozwijające kompetencje emocjonalno-społeczne.',
        'Ponownie zbadać dzieci objęte obserwacją i uzupełnić grupy terapeutyczne.',
        'Zorganizować spotkanie dla rodziców na temat [ ].',
        'Przekazać nauczycielom propozycje ćwiczeń do codziennej pracy z grupą.',
        'Ocenić efektywność udzielanej pomocy i w razie potrzeby zmienić formy wsparcia.'
      ]],
      ['Współpraca z rodzicami', [
        'Zaproponować rodzicom konsultacje indywidualne w dogodnych godzinach.',
        'Informować rodziców na bieżąco o postępach i trudnościach dzieci.',
        'Zaprosić rodziców do współorganizacji uroczystości i wycieczek.',
        'Przygotować dla rodziców krótkie propozycje ćwiczeń do wykonania w domu.'
      ]]
    ],
    mistakes: [
      'Wnioski, które nic nie mówią: „pracować dalej”, „kontynuować dotychczasowe działania”.',
      'Wnioski niezwiązane z opisem – w sprawozdaniu nie ma słowa o frekwencji, a wniosek dotyczy frekwencji.',
      'Lista życzeń wobec innych („rodzice powinni bardziej dbać…”) zamiast własnych działań.',
      'Dziesięć wniosków, z których żadnego nie da się sprawdzić w czerwcu.',
      'Te same wnioski co rok temu – rada to pamięta.'
    ],
    faq: [
      ['Ile wniosków napisać w sprawozdaniu półrocznym?', 'Zwykle 3–5. Ważniejsze od liczby jest to, żeby każdy wniosek wynikał z opisanych problemów i dało się w czerwcu sprawdzić, czy został zrealizowany.'],
      ['Czym różni się wniosek od zalecenia?', 'Wniosek to Twoje działanie wynikające z analizy („zorganizować zajęcia wyrównawcze”). Zalecenie częściej formułuje ktoś z zewnątrz – poradnia, dyrektor, nadzór. W sprawozdaniu nauczyciela piszemy wnioski.'],
      ['Jak napisać wnioski, gdy w klasie nie było większych problemów?', 'Oprzyj je na mocnych stronach: jak rozwijać to, co działa (np. zaangażowanie w projekty, wyniki w konkursach), i jak utrzymać dobrą atmosferę.'],
      ['Czy mogę użyć AI do sformułowania wniosków?', 'Tak – opisz anonimowo, co zaobserwowałeś w I półroczu, a AI zaproponuje wnioski. Wybierz te, które naprawdę zrealizujesz.']
    ],
    extraLink: { url: 'sprawozdanie-wychowawcy-przyklady.html', text: 'Zobacz też: pełne sprawozdanie wychowawcy za I półrocze →' },
    tool: SPR_TOOL('wnioski-polrocze', 'Dopisz w notatkach, co zaobserwowałeś w I półroczu (liczby, trudności, sukcesy – bez nazwisk), a EduSprawozdawca ułoży całe sprawozdanie zakończone wnioskami, które wynikają z Twoich danych. Za darmo, bez rejestracji.')
  }
);

// Płatne pakiety grudniowe w sklepie naffy.io/edubox (od 17.11.2026). Strona z przykładami może mieć pole
// `sklep: 'nazwa-kampanii'` – wtedy pod przykładami pokazuje się spokojna ramka „zobacz pakiet”, nie „kup teraz”.
// Oceny po I półroczu: dokładamy przykłady z wzory-oceny-polroczne.js i numerujemy je po kolei.
for (const [slug, klucz] of [
  ['ocena-opisowa-przyklady.html', 'ogolne'],
  ['ocena-opisowa-srodroczna-klasa-1-przyklady.html', 1], ['ocena-opisowa-srodroczna-klasa-2-przyklady.html', 2],
  ['ocena-opisowa-srodroczna-klasa-3-przyklady.html', 3], ['ocena-zachowania-przyklady.html', 'zachowanie']
]) {
  const p = PAGES.find(x => x.slug === slug);
  p.ocena = klucz === 'zachowanie' ? 'zachowanie' : 'nauka'; // włącza przełącznik form i przycisk „Popraw w EduOcenie”
  p.examples = [...p.examples, ...(POLROCZE[klucz] || [])].map((e, i) => ({ ...e, label: `Przykład ${i + 1}: ${e.label}` }));
}

const SKLEP = [
  ['https://naffy.io/edubox/grudzien-w-przedszkolu', 'Przedszkole – 19 zł', 'przedszkole'],
  ['https://naffy.io/edubox/grudzien-w-klasach-1-3', 'Klasy 1–3 – 19 zł', 'klasy-1-3'],
  ['https://naffy.io/edubox/zestaw-grudniowy', 'Oba pakiety – 29 zł', 'zestaw'],
];
function sklepBox(campaign) {
  const links = SKLEP.map(([url, label, id]) => `<a href="${url}?utm_source=eduboxpro&amp;utm_medium=wzor&amp;utm_campaign=${campaign}" target="_blank" rel="noopener" onclick="try{gtag('event','sklep_click',{produkt:'${id}',miejsce:'${campaign}'})}catch(e){}" class="inline-block bg-white border border-rose-300 text-rose-800 font-bold px-4 py-2.5 rounded-xl text-sm hover:bg-rose-100 transition">${label} ↗</a>`).join('\n        ');
  return `
    <section class="mb-10 bg-rose-50 border border-rose-200 rounded-2xl p-5 flex flex-col sm:flex-row gap-5 sm:items-center">
      <img src="/sklep-grudzien.webp" alt="Okładki pakietów grudniowych dla przedszkola i klas 1–3" width="720" height="378" loading="lazy" class="w-full sm:w-56 rounded-xl shadow-sm">
      <div>
        <p class="text-xs font-extrabold uppercase tracking-widest text-rose-700 mb-1">Pakiet na grudzień</p>
        <h2 class="text-lg font-extrabold text-slate-900 mb-2">Gotowe przedstawienie świąteczne z piosenkami i teledyskami</h2>
        <p class="text-sm text-slate-700 mb-3">Scenariusz z rolami dla 15–25 dzieci, 3 piosenki MP3, 2 teledyski z tekstem na ekranie, kalendarz adwentowy, gry i karty pracy. Osobno dla przedszkola i klas 1–3. Pakiety są płatne – dzięki nim reszta EduBoxa zostaje darmowa.</p>
        <div class="flex flex-wrap gap-2">
        ${links}
        </div>
      </div>
    </section>`;
}

const BANK_PDF = 'pobierz/bank-zwrotow-nauczyciela.pdf'; // generuje scripts/generate-bank-zwrotow.py
// Prezent za zapis zależy od strony (od 1.12.2026). Strony opinia-* dostają PDF tylko ze zwrotami do opinii
// i ramkę zaraz pod przykładami – przychodzi na nie ponad 1/3 ruchu z wyszukiwarek, a ogólny bank na dole
// strony dał przez 2 tygodnie jeden zapis. Ramka stoi zaraz po PIERWSZYM przykładzie – przykłady są długie
// i na telefonie ramka „pod przykładami” wypadała ponad 5000 px od góry strony. Oba pliki buduje scripts/generate-bank-zwrotow.py.
const PREZENTY = {
  ogolny: {
    pdf: BANK_PDF, zrodlo: 'wzory', miejsce: 'bottom',
    kicker: 'Prezent na start · PDF',
    title: 'Bank zwrotów nauczyciela – ponad 250 sformułowań w jednym pliku',
    text: 'Opinie, oceny opisowe, wiadomości do rodziców, sprawozdania i wpisy do dziennika. Zostaw e-mail, a plik pobierzesz od razu.',
    link: 'Pobierz Bank zwrotów (PDF) ↓'
  },
  opinie: {
    pdf: 'pobierz/zwroty-do-opinii-o-uczniu.pdf', zrodlo: 'wzory-opinie', miejsce: 'top',
    kicker: 'Za darmo · PDF + wzór w Wordzie',
    title: 'Zwroty do opinii o uczniu – wszystkie w jednym pliku do wydruku',
    text: 'Ponad 90 sformułowań: mocne strony, trudności bez etykiet, dotychczasowa pomoc i wnioski – do opinii dla poradni, zespołu orzekającego, wychowawcy i sądu. W pliku link do wzoru opinii w Wordzie (układ z obszarami ICF). Zostaw e-mail, a plik pobierzesz od razu.',
    link: 'Pobierz zwroty do opinii (PDF) ↓'
  }
};
const prezentDla = p => PREZENTY[p.slug.startsWith('opinia-') ? 'opinie' : 'ogolny'];
function prezentBox(p) {
  const g = prezentDla(p);
  return `
    <section class="mb-10 bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-2xl p-6" id="bank-zwrotow">
      <p class="text-xs font-extrabold uppercase tracking-widest text-indigo-100 mb-2">${esc(g.kicker)}</p>
      <h2 class="text-xl font-extrabold mb-2">${esc(g.title)}</h2>
      <p class="text-sm text-indigo-100 mb-4">${esc(g.text)} Potem dostaniesz tylko krótką wiadomość, gdy pojawi się nowe narzędzie albo nowy zestaw przykładów.</p>
      <form id="nl-form" data-zrodlo="${g.zrodlo}" class="flex flex-col sm:flex-row gap-2">
        <label class="sr-only" for="nl-email">Adres e-mail</label>
        <input id="nl-email" type="email" required autocomplete="email" placeholder="twoj@email.pl" class="flex-1 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none">
        <button type="submit" id="nl-btn" class="bg-slate-900 hover:bg-slate-800 text-white font-bold px-5 py-3 rounded-xl text-sm transition">Zapisz mnie i pobierz PDF</button>
      </form>
      <p id="nl-msg" class="text-sm font-bold mt-3 hidden" role="status"></p>
      <a id="nl-pdf" href="/${g.pdf}" download class="hidden mt-3 inline-block bg-white text-indigo-700 font-extrabold px-5 py-3 rounded-xl text-sm hover:bg-indigo-50 transition">${esc(g.link)}</a>
      <p class="text-xs text-indigo-100 mt-3">Zapis jest dobrowolny, bez zakładania konta. Wypiszesz się, odpowiadając na dowolną wiadomość. <a href="polityka-prywatnosci.html" class="underline">Polityka prywatności</a></p>
    </section>
`;
}

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Tekst z formami {męska|żeńska} → HTML: każda forma w <span>, przełącznik podmienia ją w przeglądarce.
const escFormy = (t, g) => esc(t).replace(/\{([^{}|]*)\|([^{}|]*)\}/g, (m, a, b) => `<span data-m="${a}" data-k="${b}">${g === 'k' ? b : a}</span>`);
const maFormy = t => /\{[^{}|]*\|[^{}|]*\}/.test(t);
const wybierzPlec = (g, opis) => `<div class="plec inline-flex rounded-lg border border-slate-300 overflow-hidden" role="group" aria-label="${opis}">${[['m', 'Chłopiec'], ['k', 'Dziewczynka']].map(([k, n]) => `<button type="button" data-plec="${k}" aria-pressed="${k === g}" class="px-3 py-2.5 text-sm font-bold text-slate-600">${n}</button>`).join('')}</div>`;
const ocenaUrl = (p, ex) => `eduocena.html?klasa=${ex.klasa}&amp;okres=${/roczna/.test(ex.meta) && !/śródroczna/.test(ex.meta) ? 'roczna' : 'srodroczna'}${p.ocena === 'zachowanie' ? '&amp;typ=zachowanie' : ''}&amp;utm_source=eduboxpro&amp;utm_medium=wzor&amp;utm_campaign=${p.tool.campaign}-popraw`;
function kartaOceny(p, ex, i) {
  const znaki = Math.round(forma(ex.text, ex.g).length / 10) * 10;
  return `        <article id="przyklad-${i + 1}" data-formy="${ex.g}" class="scroll-mt-4 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <h3 class="font-extrabold text-slate-900">${esc(ex.label)}</h3>
          <p class="text-sm text-slate-500 mt-1 mb-3">${esc(ex.meta)} · ok. ${znaki} znaków</p>
          <div class="mb-4">${wybierzPlec(ex.g, 'Tekst dla chłopca albo dziewczynki')}</div>
          <p id="ex${i}" class="ex-text text-[15px] leading-relaxed text-slate-700">${escFormy(ex.text, ex.g).replace(/^((?:Edukacja|Wychowanie|Wskazówki)[^:<\n]{0,60}:)/gm, '<strong class="text-slate-900">$1</strong>')}</p>
          <div class="flex flex-col sm:flex-row gap-2 mt-4">
            <button type="button" data-copy="ex${i}" class="copy-btn font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 px-5 py-3 rounded-xl transition">Kopiuj</button>
            <a href="${ocenaUrl(p, ex)}" data-popraw="ex${i}" class="text-center font-bold bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl transition">Popraw pod swojego ucznia</a>
          </div>
        </article>`;
}
const bySlug = slug => PAGES.find(p => p.slug === slug);
// Zakresy typu „1–3” w nagłówkach nie łamią się między liniami (span nie zmienia kopiowanego tekstu).
const nowrap = html => html.replace(/(\d+–\d+)/g,'<span class="whitespace-nowrap">$1</span>');

function render(p) {
  const zwrotyFormy = p.phrases.some(([, l]) => l.some(maFormy));
  const url = `${BASE}/${p.slug}`;
  const toolUrl = `${p.tool.url.replace(/&/g, '&amp;')}${p.tool.url.includes('?') ? '&amp;' : '?'}utm_source=eduboxpro&amp;utm_medium=wzor&amp;utm_campaign=${p.tool.campaign}`;
  const ld = [
    { '@context': 'https://schema.org', '@type': 'Article', headline: p.h1, description: p.description, inLanguage: 'pl-PL', datePublished: p.published || p.updatedIso || UPDATED_ISO, dateModified: p.updatedIso || UPDATED_ISO, mainEntityOfPage: url, publisher: { '@type': 'Organization', name: 'EduBox AI', url: `${BASE}/` } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
  ];
  const ctaBox = (variant) => `
    <section class="rounded-2xl p-6 ${variant === 'top' ? 'mb-8' : 'my-10'} text-white" style="background:linear-gradient(135deg,#1e3a8a,#4f46e5 55%,#059669)">
      <h2 class="text-xl font-extrabold mb-2">${variant === 'top' ? 'Wolisz nie pisać od zera?' : 'Przygotuj swój tekst w 2 minuty'}</h2>
      <p class="text-indigo-100 mb-4 leading-relaxed">${esc(p.tool.text)}</p>
      <a href="${toolUrl}" class="inline-block bg-white text-indigo-700 font-extrabold px-5 py-3 rounded-xl hover:bg-indigo-50">Otwórz ${esc(p.tool.name)} →</a>${p.ocena ? `
      <a href="${toolUrl.replace('?', '?tryb=zdania&amp;')}" class="inline-block mt-3 sm:mt-0 sm:ml-3 border border-white/60 text-white font-bold px-5 py-3 rounded-xl hover:bg-white/10">Wyklikaj zdania bez AI</a>
      <p class="text-indigo-100 text-sm mt-4">Wyklikiwanie działa bez limitu, więc opiszesz tak całą klasę.</p>` : ''}
    </section>`;
  return `<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(p.title)}</title>
  <meta name="description" content="${esc(p.description)}">
  <link rel="canonical" href="${url}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${esc(p.title)}">
  <meta property="og:description" content="${esc(p.description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${BASE}/okladka.jpg">
  <meta property="og:locale" content="pl_PL">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(p.title)}">
  <meta name="twitter:description" content="${esc(p.description)}">
  <meta name="twitter:image" content="${BASE}/okladka.jpg">
  <link rel="icon" href="/icon-96.png" type="image/png">
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&amp;display=swap" rel="stylesheet">
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-CL194R0J5H"></script>
  <script src="/cookie-consent.js" defer></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    // Google Consent Mode v2 - domyslnie WYLACZONE, dopoki uzytkownik nie zgodzi sie w banerze cookies.
    gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied' });
    if (localStorage.getItem('eduboxCookieConsent') === 'granted') {
      gtag('consent', 'update', { analytics_storage: 'granted' });
    }
    gtag('js', new Date());
    gtag('config', 'G-CL194R0J5H');
  </script>
  <script type="application/ld+json">${JSON.stringify(ld)}</script>
  <style>body{font-family:'Plus Jakarta Sans',system-ui,sans-serif}.ex-text{white-space:pre-line}${p.ocena ? '.plec button[aria-pressed=true]{background:#312e81;color:#fff}' : ''}</style>
</head>
<body class="min-h-screen bg-slate-50 text-slate-800 antialiased">
  <header class="bg-slate-950">
    <div class="max-w-3xl mx-auto px-5 py-5 flex items-center justify-between gap-4">
      <a href="/index.html" class="text-white font-extrabold text-lg">Edu<span class="text-emerald-400">Box</span> AI</a>
      <a href="${toolUrl}" class="text-sm font-bold text-emerald-300 hover:text-emerald-200">${esc(p.tool.name)} →</a>
    </div>
  </header>

  <main class="max-w-3xl mx-auto px-5 py-10">
    <p class="text-xs font-extrabold uppercase tracking-widest text-indigo-600 mb-3">${esc(p.kicker)}</p>
    <h1 class="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight mb-3">${nowrap(esc(p.h1))}</h1>
    <p class="text-sm text-slate-500 mb-8">Ostatnia aktualizacja: ${p.updated || UPDATED}</p>

    <section class="bg-indigo-50 border border-indigo-200 rounded-2xl p-5 mb-8">
      <h2 class="text-lg font-extrabold text-indigo-900 mb-2">Krótko</h2>
      <p class="leading-relaxed text-indigo-950">${esc(p.short)}</p>
    </section>
${p.skroty ? `
    <nav class="mb-8" aria-label="Przykłady po I półroczu">
      <p class="font-bold text-slate-900 mb-3">${esc(p.skroty[0])}</p>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
${p.skroty[1].map(([u, t]) => `        <a href="${u}" class="text-center bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-3 rounded-xl">${esc(t)}</a>`).join('\n')}
      </div>
    </nav>
` : ''}
    <section class="mb-8">
      <h2 class="text-xl font-extrabold text-slate-900 mb-3">${esc(p.rulesTitle)}</h2>
      <ul class="space-y-2">
${p.rules.map(r => `        <li class="flex gap-3"><span class="text-emerald-600 font-bold">✓</span><span>${esc(r)}</span></li>`).join('\n')}
      </ul>
    </section>
${ctaBox('top')}
    <section class="mb-8">
      <h2 class="text-xl font-extrabold text-slate-900 mb-2">Przykłady</h2>
      <p class="text-sm text-slate-500 mb-4">${esc(p.examplesNote)}</p>
${p.ocena ? `      <ul class="grid sm:grid-cols-2 gap-2 mb-6">
${p.examples.map((ex, i) => `        <li><a href="#przyklad-${i + 1}" class="block bg-white border border-slate-200 hover:border-indigo-400 rounded-xl px-4 py-3 text-sm font-semibold text-indigo-700">${esc(ex.label.replace(/^Przykład \d+: /, '').replace(/^./, c => c.toUpperCase()))}</a></li>`).join('\n')}
      </ul>
` : ''}      <div class="space-y-4">
${p.examples.map((ex, i) => p.ocena ? kartaOceny(p, ex, i) : `        <article class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <div class="flex items-start justify-between gap-3 mb-3">
            <div><h3 class="font-extrabold text-slate-900">${esc(ex.label)}</h3><p class="text-xs font-bold uppercase tracking-widest text-slate-400 mt-1">${esc(ex.meta)}</p></div>
            <button type="button" data-copy="ex${i}" class="copy-btn shrink-0 text-sm font-bold bg-slate-100 hover:bg-indigo-600 hover:text-white text-slate-700 px-3 py-2 rounded-lg transition">Kopiuj</button>
          </div>
          <p id="ex${i}" class="ex-text text-[15px] leading-relaxed text-slate-700">${esc(ex.text)}</p>
        </article>${i === 0 && prezentDla(p).miejsce === 'top' ? prezentBox(p) : ''}`).join('\n')}
      </div>
    </section>
${p.sklep ? sklepBox(p.sklep) : ''}
    <section class="mb-8">
      <h2 class="text-xl font-extrabold text-slate-900 mb-2">Bank zwrotów</h2>
      <p class="text-sm text-slate-500 mb-4">Kliknij zwrot, żeby go skopiować.</p>
${zwrotyFormy ? `      <div data-formy="m"><div class="mb-4">${wybierzPlec('m', 'Zwroty dla chłopca albo dziewczynki')}</div>
` : ''}      <div class="grid sm:grid-cols-2 gap-4">
${p.phrases.map(([group, items]) => `        <div class="bg-white border border-slate-200 rounded-2xl p-4">
          <h3 class="font-extrabold text-slate-900 mb-2 text-sm">${esc(group)}</h3>
          <ul class="space-y-1.5">
${items.map(it => `            <li><button type="button" class="phrase text-left text-sm text-slate-700 hover:text-indigo-700 hover:bg-indigo-50 rounded px-1 -mx-1 transition">${escFormy(it, 'm')}</button></li>`).join('\n')}
          </ul>
        </div>`).join('\n')}
      </div>${zwrotyFormy ? `
      </div>` : ''}
    </section>

${prezentDla(p).miejsce === 'bottom' ? prezentBox(p) : ''}
    <section class="mb-8">
      <h2 class="text-xl font-extrabold text-slate-900 mb-3">Najczęstsze błędy</h2>
      <ul class="space-y-2">
${p.mistakes.map(m => `        <li class="flex gap-3"><span class="text-rose-500 font-bold">✗</span><span>${esc(m)}</span></li>`).join('\n')}
      </ul>
    </section>
${ctaBox('bottom')}${p.extraLink ? `
    <p class="-mt-6 mb-10 text-sm"><a href="${p.extraLink.url}" class="text-indigo-700 font-semibold hover:underline">${esc(p.extraLink.text)}</a></p>` : ''}
${p.legal ? `    <section class="mb-8 bg-white border border-slate-200 rounded-2xl p-5">
      <h2 class="text-sm font-extrabold uppercase tracking-widest text-slate-500 mb-3">Podstawa prawna · sprawdzone w ISAP ${UPDATED}</h2>
      <ul class="space-y-2 text-sm">
${p.legal.map(([t, u]) => `        <li class="flex gap-2"><span class="text-indigo-500">§</span><a href="${u}"${/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ''} class="text-indigo-700 hover:underline">${esc(t)}</a></li>`).join('\n')}
      </ul>
      <p class="text-xs text-slate-500 mt-3">Jak sprawdzamy aktualność przepisów: <a href="przepisy-i-rodo.html" class="text-indigo-700 font-semibold hover:underline">Przepisy i RODO w EduBox</a></p>
    </section>
` : ''}    <section class="mb-10">
      <h2 class="text-xl font-extrabold text-slate-900 mb-3">Najczęstsze pytania</h2>
      <div class="space-y-3">
${p.faq.map(([q, a]) => `        <details class="bg-white border border-slate-200 rounded-xl p-4"><summary class="font-bold text-slate-900 cursor-pointer">${esc(q)}</summary><p class="text-sm leading-relaxed mt-2">${esc(a)}</p></details>`).join('\n')}
      </div>
    </section>

    <section class="border-t border-slate-200 pt-6">
      <h2 class="text-sm font-extrabold uppercase tracking-widest text-slate-500 mb-3">Inne wzory i przykłady</h2>
      <ul class="space-y-2">
${PAGES.filter(o => o.slug !== p.slug).map(o => `        <li><a href="${o.slug}" class="text-indigo-700 font-semibold hover:underline">${nowrap(esc(o.h1))}</a></li>`).join('\n')}
        <li><a href="/index.html" class="text-indigo-700 font-semibold hover:underline">Wszystkie darmowe narzędzia EduBox AI</a></li>
      </ul>
      <p class="text-xs text-slate-500 mt-6 leading-relaxed">Przykłady mają charakter pomocniczy. Ocenę i dokumentację zawsze przygotowuje i zatwierdza nauczyciel, zgodnie ze statutem i zasadami swojej placówki. EduBox AI – darmowe narzędzia, które pomagają nauczycielom na co dzień.</p>
    </section>
  </main>

  <div id="toast" class="fixed bottom-6 left-1/2 -translate-x-1/2 bg-emerald-600 text-white font-bold text-sm px-5 py-3 rounded-xl shadow-lg hidden">Skopiowano ✓</div>
  <script>
    (function () {
      var toast = document.getElementById('toast');
      function copied(kind) {
        toast.classList.remove('hidden');
        setTimeout(function () { toast.classList.add('hidden'); }, 1400);
        try { if (window.gtag) gtag('event', 'wzor_copy', { copy_type: kind }); } catch (e) {}
      }
      function copy(text, kind) {
        if (navigator.clipboard) { navigator.clipboard.writeText(text).then(function () { copied(kind); }); }
      }
      document.querySelectorAll('.copy-btn').forEach(function (btn) {
        btn.addEventListener('click', function () { copy(document.getElementById(btn.dataset.copy).innerText, 'przyklad'); });
      });
      document.querySelectorAll('.phrase').forEach(function (btn) {
        btn.addEventListener('click', function () { copy(btn.innerText, 'zwrot'); });
      });

${p.ocena ? `      // Chłopiec / dziewczynka: podmiana form w karcie albo w banku zwrotów.
      document.querySelectorAll('[data-formy]').forEach(function (box) {
        box.querySelectorAll('[data-plec]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var g = btn.dataset.plec;
            box.dataset.formy = g;
            box.querySelectorAll('[data-plec]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
            box.querySelectorAll('span[data-m]').forEach(function (s) { s.textContent = s.getAttribute('data-' + g); });
          });
        });
      });
      // „Popraw pod swojego ucznia”: tekst przechodzi do EduOceny w pamięci tej karty (nic nie wychodzi na serwer).
      document.querySelectorAll('[data-popraw]').forEach(function (a) {
        a.addEventListener('click', function () {
          var g = a.closest('[data-formy]').dataset.formy;
          var tekst = document.getElementById(a.dataset.popraw).textContent.replace(/(^|[^\\p{L}])(Uczeń|Uczennica|uczeń|uczennica)(?!\\p{L})/gu, '$1[imię]');
          try { sessionStorage.setItem('eduboxWzorOceny', JSON.stringify({ tekst: tekst, plec: g })); } catch (e) {}
          a.href = a.getAttribute('href').replace(/&(wzor|plec)=[^&]*/g, '') + '&wzor=1&plec=' + g;
          try { if (window.gtag) gtag('event', 'wzor_popraw', { page: location.pathname }); } catch (e) {}
        });
      });

` : ''}      // Zapis na listę: adres idzie do naszego serwera (api/verify-code, akcja newsletter-zapisz), plik jest od razu.
      var form = document.getElementById('nl-form');
      if (form) form.addEventListener('submit', function (event) {
        event.preventDefault();
        var msg = document.getElementById('nl-msg');
        var btn = document.getElementById('nl-btn');
        var params = new URLSearchParams(location.search);
        btn.disabled = true; btn.textContent = 'Zapisuję…';
        fetch('/api/verify-code', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'newsletter-zapisz', email: document.getElementById('nl-email').value, page: location.pathname, zrodlo: form.getAttribute('data-zrodlo') || 'wzory',
            utmSource: params.get('utm_source'), utmMedium: params.get('utm_medium'), utmCampaign: params.get('utm_campaign') })
        }).then(function (res) { return res.json().catch(function () { return {}; }).then(function (data) { return { ok: res.ok, data: data }; }); })
          .then(function (r) {
            msg.classList.remove('hidden');
            if (!r.ok) { msg.textContent = r.data.error || 'Nie udało się zapisać. Spróbuj ponownie za chwilę.'; btn.disabled = false; btn.textContent = 'Zapisz mnie i pobierz PDF'; return; }
            msg.textContent = 'Zapisano! Plik jest gotowy:';
            form.classList.add('hidden');
            document.getElementById('nl-pdf').classList.remove('hidden');
            try { if (window.gtag) gtag('event', 'newsletter_signup', { signup_place: form.getAttribute('data-zrodlo') || 'wzory' }); } catch (e) {}
          })
          .catch(function () { msg.classList.remove('hidden'); msg.textContent = 'Brak połączenia. Spróbuj ponownie za chwilę.'; btn.disabled = false; btn.textContent = 'Zapisz mnie i pobierz PDF'; });
      });
    })();
  </script>
</body>
</html>
`;
}

for (const p of PAGES) {
  if (p.description.length < 70 || p.description.length > 180) throw new Error(`Opis ${p.slug}: ${p.description.length} znaków (zalecane 70-180)`);
  if (p.title.length > 65) throw new Error(`Tytuł ${p.slug}: ${p.title.length} znaków (zalecane do 65)`);
  fs.writeFileSync(path.join(ROOT, p.slug), render(p));
}
console.log(`[Wzory] Wygenerowano stron: ${PAGES.length} (${PAGES.map(p => p.slug).join(', ')})`);

module.exports = { PAGES };
