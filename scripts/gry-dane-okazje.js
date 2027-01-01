'use strict';
// Biblioteka gier, część 2: Dzień Babci i Dziadka, zima i ferie, karnawał i muzyka. Zapis i zasady: gry-dane.js.

module.exports = [
  // ---------- Dzień Babci i Dziadka ----------
  {
    slug: 'dzien-babci-memory-przedszkole', temat: 'okazje', dla: ['przedszkole', '1'], nieczytaja: true, nazwa: 'Dzień Babci i Dziadka: memory', tytul: 'U babci i dziadka',
    polecenie: 'Znajdź dwa takie same obrazki.',
    pary: [['🍰 ciasto', '🍰 ciasto'], ['💐 kwiaty', '💐 kwiaty'], ['🎁 prezent', '🎁 prezent'], ['👓 okulary', '👓 okulary'], ['📷 zdjęcie', '📷 zdjęcie'], ['❤️ serce', '❤️ serce']],
    opis: 'Sześć par obrazków, które kojarzą się z wizytą u dziadków. Nie trzeba umieć czytać, więc na uroczystości zagrają też najmłodsi.',
    jak: 'Na uroczystości do tablicy podchodzi dziecko z babcią, dziadkiem albo innym bliskim dorosłym. Jedna osoba odkrywa pierwszą kartę, druga szuka pary.',
    potem: 'Każde dziecko kończy zdanie: „Z babcią albo dziadkiem najbardziej lubię…” i rysuje to na kartce.',
    pytania: 'dzień babci gra przedszkole, memory dzień babci i dziadka'
  },
  {
    slug: 'dzien-babci-rymy-klasa-1', temat: 'okazje', dla: ['1', '2'], nazwa: 'Dzień Babci i Dziadka: rymy do laurki', tytul: 'Znajdź rym',
    polecenie: 'Połącz dwa wyrazy, które się rymują.',
    pary: [['dziadek', 'obiadek'], ['laurka', 'chmurka'], ['wnuczek', 'kluczek'], ['herbatka', 'sałatka'], ['zabawa', 'kawa'], ['ciasteczko', 'słoneczko'], ['czapka', 'kanapka'], ['kotek', 'płotek']],
    opis: 'Osiem par rymów, z których da się ułożyć wierszyk do laurki dla babci albo dziadka.',
    jak: 'Czytajcie obie karty na głos, przeciągając końcówkę: „dziadeeek, obiadeeek”. Para zalicza się dopiero, gdy klasa usłyszy rym.',
    potem: 'Wybierzcie jedną parę i ułóżcie dwa wersy, na przykład: „Robi dziadek nam obiadek”. Gotowe wersy trafiają do laurek.',
    pytania: 'rymy na dzień babci, rymy gra klasa 1'
  },
  {
    slug: 'dawniej-i-dzis-klasa-2', temat: 'okazje', dla: ['2', '3'], nazwa: 'Dawniej i dziś: rzeczy w domu', tytul: 'Dawniej i dziś',
    polecenie: 'Połącz dawną rzecz z tą, której używamy dziś.',
    pary: [['tara', 'pralka'], ['kałamarz', 'długopis'], ['liczydło', 'kalkulator'], ['lampa naftowa', 'żarówka'], ['bryczka', 'samochód'], ['telegram', 'SMS'], ['trzepaczka', 'odkurzacz'], ['maszyna do pisania', 'komputer']],
    opis: 'Osiem par: po jednej stronie przedmioty z czasów pradziadków, po drugiej te, które znamy z domu.',
    jak: 'Przed grą pokaż zdjęcie tary i kałamarza, bo mało kto je dziś widział. Przy każdej parze zapytaj, co z nowszą rzeczą robi się szybciej.',
    potem: 'Zadanie domowe na Dzień Babci i Dziadka: zapytaj kogoś starszego, czym się bawił, i przynieś jedną opowieść.',
    pytania: 'dawniej i dziś gra, dawne przedmioty klasa 2'
  },
  {
    slug: 'zyczenia-bez-bledow-klasa-3', temat: 'okazje', dla: ['3', '2'], nazwa: 'Dzień Babci i Dziadka: życzenia bez błędów', tytul: 'Laurka bez błędów',
    polecenie: 'Wybierz zapis bez błędu.',
    quiz: [
      ['Jak zaczniesz laurkę?', 'Kochana Babciu!', ['Kohana Babciu!', 'Kochana Bapciu!'], 'W liście „Babciu” piszemy wielką literą.'], ['Czego życzymy dziadkowi?', 'dużo zdrowia', ['durzo zdrowia', 'dużo zdrowja'], 'Bo „duży” ma ż.'],
      ['Jaki kwiatek narysujesz?', 'różę', ['rużę', 'rórzę'], 'Jedna róża, a w niej ó i ż.'], ['Kto daje laurkę?', 'wnuczka', ['wnóczka', 'fnuczka'], 'Tak samo piszemy „wnuk”.'],
      ['Co upiekła babcia?', 'ciasto z jabłkami', ['ciasto z japkami', 'ciasto s jabłkami'], 'Bo jabłoń, słychać b.'], ['Jaki jest Twój dziadek?', 'najukochańszy', ['najókochańszy', 'najukohańszy'], 'Od słowa „kochać”.'],
      ['Jak skończysz życzenia?', 'Z całego serca', ['S całego serca', 'Z cauego serca'], 'I można się podpisać.']
    ],
    opis: 'Siedem zwrotów, które naprawdę trafiają do laurek, każdy z dwiema typowymi pomyłkami. Po zagraniu łatwiej napisać życzenia bez poprawiania.',
    jak: 'Zagrajcie tuż przed pisaniem laurek. Dobre odpowiedzi zapisuj obok na tablicy, wtedy klasa ma gotową ściągę.',
    potem: 'Każdy układa życzenia z co najmniej trzech zwrotów z gry i dodaje jedno zdanie tylko od siebie.',
    pytania: 'życzenia na dzień babci ortografia, dzień babci klasa 3'
  },
  // ---------- zima i ferie ----------
  {
    slug: 'zimowe-memory-przedszkole', temat: 'zima', dla: ['przedszkole', '1'], nieczytaja: true, nazwa: 'Zimowe memory', tytul: 'Zimowe memory',
    polecenie: 'Znajdź dwa takie same obrazki.',
    pary: [['⛄ bałwan', '⛄ bałwan'], ['❄️ śnieżynka', '❄️ śnieżynka'], ['🧣 szalik', '🧣 szalik'], ['🧤 rękawiczki', '🧤 rękawiczki'], ['⛸️ łyżwy', '⛸️ łyżwy'], ['🛷 sanki', '🛷 sanki']],
    opis: 'Sześć par zimowych obrazków na rozgrzewkę po powrocie ze spaceru.',
    jak: 'Grupa liczy na głos, ile kart zostało. Przy młodszych dzieciach włącz karty odkryte i szukajcie par bez pośpiechu.',
    potem: 'Zabawa ruchowa: nauczyciel mówi słowo z karty, a dzieci pokazują je całym ciałem, na przykład jazdę na łyżwach.',
    pytania: 'zimowe memory przedszkole, zima gra dla przedszkolaków'
  },
  {
    slug: 'zimowa-ortografia-klasa-2', temat: 'zima', dla: ['2', '3'], nazwa: 'Zimowa ortografia: ó czy u', tytul: 'Zimowe Ó i U',
    polecenie: 'Przeciągnij zimowe słowo do brakującej litery.',
    kosze: { 'ó': ['mr_z', 'g_ry', 'p_łnoc', 'wr_bel', 'kr_lowa'], 'u': ['k_lig', 'k_rtka', 'b_ty', 'sz_fla', 'gr_dzień'] },
    opis: 'Dziesięć słów z zimowych opowieści: od mrozu i kuligu po wróbla przy karmniku.',
    jak: 'Przy słowie „mróz” pomaga wymiana: mrozy, mroźny. „Góry” i „królowa” trzeba zapamiętać, więc warto te słowa narysować.',
    potem: 'Ułóżcie krótką bajkę o królowej śniegu, w której pojawi się co najmniej sześć słów z gry.',
    pytania: 'zimowe dyktando ó u klasa 2, ortografia zima'
  },
  {
    slug: 'lod-snieg-mroz-klasa-3', temat: 'zima', dla: ['3', '2'], nazwa: 'Lód, śnieg i mróz', tytul: 'Zimowe zagadki',
    polecenie: 'Wybierz dobrą odpowiedź.',
    quiz: [
      ['W jakiej temperaturze zamarza woda?', '0 stopni', ['10 stopni', '100 stopni'], 'Przy 100 stopniach woda wrze.'], ['Co robi lód wrzucony do wody?', 'pływa', ['tonie', 'znika od razu'], 'Dlatego na jeziorze lód jest na wierzchu.'],
      ['Jak powstaje sopel?', 'z kapiącej wody, która zamarza', ['z piasku', 'z sypkiego śniegu'], 'Rośnie od góry w dół.'], ['Po co zimą sypie się drogi solą?', 'żeby lód się topił', ['żeby było biało', 'żeby śnieg rósł'], 'Psie łapy warto po takim spacerze opłukać.'],
      ['Co pokazuje termometr zaokienny?', 'temperaturę', ['godzinę', 'siłę wiatru'], 'Zimą często poniżej zera.'], ['Jak nazywa się biały osad na trawie w mroźny ranek?', 'szron', ['rosa', 'mgła'], 'To maleńkie kryształki lodu.'],
      ['Co stanie się ze śniegiem w ciepłej sali?', 'zmieni się w wodę', ['zamarznie', 'zmieni się w piasek'], 'Z pełnego kubka śniegu zostaje trochę wody na dnie.']
    ],
    opis: 'Siedem pytań o to, co dzieje się z wodą zimą. Prawie każde da się sprawdzić prostym doświadczeniem.',
    jak: 'Przy pytaniu o lód i wodę wrzućcie kostkę lodu do szklanki, zanim ktoś wybierze odpowiedź. Przewidywanie, a potem sprawdzenie robi największe wrażenie.',
    potem: 'Postawcie kubek śniegu na parapecie. Zaznaczcie poziom na początku i po roztopieniu i porównajcie.',
    pytania: 'lód i śnieg quiz, stany skupienia wody klasa 3'
  },
  {
    slug: 'sporty-zimowe-klasa-2', temat: 'zima', dla: ['2', '3', '1'], nazwa: 'Sporty zimowe', tytul: 'Sporty zimowe',
    polecenie: 'Połącz sport z tym, co do niego należy.',
    pary: [['hokej', 'krążek'], ['skoki narciarskie', 'skocznia'], ['slalom', 'tyczki'], ['curling', 'szczotka'], ['snowboard', 'deska'], ['biathlon', 'strzelnica'], ['saneczkarstwo', 'sanki'], ['jazda figurowa', 'piruet']],
    opis: 'Osiem zimowych dyscyplin. Każda ma tylko jedną pasującą kartę, a curling i biathlon zwykle są nowością.',
    jak: 'Zapytaj najpierw, kto widział te sporty w telewizji. Przy curlingu niech ktoś pokaże, po co zawodnicy szczotkują lód.',
    potem: 'Kalambury: jedna osoba pokazuje sport bez słów, reszta zgaduje.',
    pytania: 'sporty zimowe gra klasa 2, dyscypliny zimowe'
  },
  {
    slug: 'bezpieczne-ferie-klasa-1', temat: 'zima', dla: ['1', '2', '3'], nazwa: 'Bezpieczne ferie', tytul: 'Bezpieczne ferie',
    polecenie: 'Przeciągnij zachowanie do dobrego kosza.',
    kosze: { '👍 bezpiecznie': ['kask na stoku', 'łyżwy na lodowisku', 'odblask po zmroku', 'sanki w parku'], '⛔ niebezpiecznie': ['lód na stawie', 'sanki za autem', 'rzucanie lodem', 'zjazd na ulicę'] },
    opis: 'Osiem zimowych sytuacji do omówienia przed feriami. Nie ma tu pułapek, chodzi o rozmowę.',
    jak: 'Po każdej karcie z kosza „niebezpiecznie” zapytaj: „Co można zrobić zamiast tego?”. Zamiast stawu lodowisko, zamiast ulicy górka w parku.',
    potem: 'Ułóżcie klasowy kodeks ferii z pięciu zdań, które zaczynają się od „Mogę…”, a nie od „Nie wolno…”.',
    pytania: 'bezpieczne ferie gra, bezpieczeństwo zimą klasa 1'
  },
  {
    slug: 'ptaki-w-karmniku-klasa-2', temat: 'zima', dla: ['2', '3', '1'], nazwa: 'Ptaki w karmniku', tytul: 'Kto przyleciał do karmnika?',
    polecenie: 'Posłuchaj opisu i wybierz ptaka.',
    quiz: [
      ['Mam żółty brzuch i czarną głowę. Kim jestem?', 'sikorka bogatka', ['gołąb', 'sroka'], 'Najchętniej jem słonecznik.'], ['Samiec ma czerwony brzuch i czarną czapeczkę. Kto to?', 'gil', ['wróbel', 'gawron'], 'Przylatuje do nas głównie zimą.'],
      ['Jestem czarno-biała i mam długi ogon. Kim jestem?', 'sroka', ['sikorka', 'kos'], 'Podobno lubię błyskotki, ale to tylko bajka.'], ['Kto stuka dziobem w pień?', 'dzięcioł', ['gołąb', 'kaczka'], 'Szuka owadów pod korą.'],
      ['Kiedy warto dokarmiać ptaki?', 'w mróz i gdy leży śnieg', ['latem', 'przez cały maj'], 'Jak już zaczniemy, robimy to regularnie.'], ['Czego nie wsypujemy do karmnika?', 'solonych orzeszków', ['słonecznika', 'prosa'], 'Sól jest dla ptaków szkodliwa.'],
      ['Co warto robić z karmnikiem?', 'regularnie czyścić', ['malować co dzień', 'chować na noc'], 'Czysty karmnik to zdrowe ptaki.']
    ],
    opis: 'Cztery zagadki o ptakach i trzy pytania o mądre dokarmianie.',
    jak: 'Czytaj zagadkę powoli i niech klasa najpierw narysuje ptaka palcem w powietrzu. Odpowiedzi na tablicy odsłaniają się od razu, więc poproś o chwilę ciszy na myślenie.',
    potem: 'Powieście karmnik za oknem i przez tydzień stawiajcie kreskę przy każdym rozpoznanym gatunku.',
    pytania: 'ptaki w karmniku quiz, dokarmianie ptaków klasa 2'
  },
  {
    slug: 'zimowe-slowa-po-angielsku', temat: 'zima', dla: ['2', '1', '3'], nazwa: 'Zima po angielsku', tytul: 'Winter words',
    polecenie: 'Połącz obrazek z angielskim słowem.',
    pary: [['⛄', 'snowman'], ['❄️', 'snowflake'], ['🧣', 'scarf'], ['🧤', 'gloves'], ['🛷', 'sledge'], ['⛸️', 'ice skate']],
    opis: 'Sześć zimowych słów z obrazkami, bez polskich podpisów.',
    jak: 'Przy każdej parze klasa powtarza całe zdanie: “I can see a snowman”. Przy rękawiczkach przypomnij, że gloves to liczba mnoga.',
    potem: 'Ubieranie na niby: “Put on your scarf! Put on your gloves!”. Kto się pomyli, prowadzi dalej.',
    pytania: 'winter words game, zima po angielsku klasa 2'
  },
  // ---------- karnawał i muzyka ----------
  {
    slug: 'karnawalowe-stroje-przedszkole', temat: 'okazje', dla: ['przedszkole', '1'], nieczytaja: true, nazwa: 'Karnawał: kto się za kogo przebrał', tytul: 'Bal przebierańców',
    polecenie: 'Połącz postać z tym, co do niej pasuje.',
    pary: [['👸 księżniczka', '👑 korona'], ['🤠 kowboj', '🐴 koń'], ['👽 kosmita', '🚀 rakieta'], ['🤡 klaun', '🎪 cyrk'], ['🤖 robot', '🔋 bateria'], ['🧛 wampir', '🦇 nietoperz']],
    opis: 'Sześć bajkowych i zwyczajnych przebrań z balu i sześć rzeczy, które do nich pasują.',
    jak: 'Dziecko, które znajdzie parę, przez chwilę porusza się jak ta postać: robot sztywno, kowboj na koniu.',
    potem: 'Każdy mówi, za kogo się przebierze i jaką jedną rzecz ta postać nosi przy sobie.',
    pytania: 'karnawał gra przedszkole, bal przebierańców zabawa na tablicę'
  },
  {
    slug: 'karnawalowe-zakupy-klasa-2', temat: 'okazje', dla: ['2', '3'], nazwa: 'Karnawałowe zakupy: zadania z pieniędzmi', tytul: 'Zakupy na bal',
    polecenie: 'Policz i wybierz dobrą kwotę.',
    quiz: [
      ['Czapeczka kosztuje 4 zł. Ile zapłacisz za trzy?', '12 zł', ['7 zł', '16 zł'], 'Bo 3 razy 4 to 12.'], ['Masz 20 zł i kupujesz maskę za 8 zł. Ile reszty?', '12 zł', ['10 zł', '28 zł'], 'Sprawdzenie: 8 i 12 to 20.'],
      ['Balony kosztują 6 zł, a serpentyny 7 zł. Ile razem?', '13 zł', ['12 zł', '1 zł'], 'Kupujemy obie rzeczy, więc dodajemy.'], ['Cztery osoby dzielą po równo 20 zł. Ile dostanie każda?', '5 zł', ['4 zł', '16 zł'], 'Bo 4 razy 5 to 20.'],
      ['Pączek kosztuje 3 zł. Ile pączków kupisz za 15 zł?', '5', ['4', '12'], 'Bo 5 razy 3 to 15.'], ['Peruka kosztuje 25 zł, a kapelusz jest o 10 zł tańszy. Ile kosztuje kapelusz?', '15 zł', ['35 zł', '10 zł'], 'Tańszy, więc odejmujemy.'],
      ['Masz monety: 5 zł, 2 zł i 2 zł. Ile to razem?', '9 zł', ['7 zł', '10 zł'], 'Najłatwiej zacząć od największej.']
    ],
    opis: 'Siedem krótkich zadań z treścią o zakupach na bal. Są wszystkie cztery działania, liczby mieszczą się w 30.',
    jak: 'Zanim ktoś wybierze kwotę, niech powie, jakie to działanie i skąd to wie. Słowa „razem”, „reszta” i „po równo” zapisz z boku.',
    potem: 'Zróbcie klasowy sklepik z cenami na karteczkach. Budżet na przebranie: 30 zł.',
    pytania: 'zadania z treścią pieniądze klasa 2, karnawał matematyka'
  },
  {
    slug: 'tance-swiata-klasa-3', temat: 'muzyka', dla: ['3', '2'], nazwa: 'Tańce z różnych stron świata', tytul: 'Skąd jest ten taniec?',
    polecenie: 'Połącz taniec z miejscem, z którego pochodzi.',
    pary: [['samba', 'Brazylia'], ['flamenco', 'Hiszpania'], ['tango', 'Argentyna'], ['krakowiak', 'Polska'], ['walc wiedeński', 'Austria'], ['kankan', 'Francja'], ['hula', 'Hawaje'], ['czardasz', 'Węgry']],
    opis: 'Osiem tańców na karnawał. Przy okazji wychodzi mała lekcja geografii.',
    jak: 'Przy każdej parze włącz kilkanaście sekund muzyki i pokażcie miejsce na mapie albo globusie.',
    potem: 'Podzielcie się na grupy. Każda wybiera taniec i wymyśla do niego cztery proste kroki.',
    pytania: 'tańce świata gra, karnawał muzyka klasa 3'
  },
  {
    slug: 'instrumenty-klasa-3', temat: 'muzyka', dla: ['3', '2'], nazwa: 'Instrumenty: strunowe, dęte, perkusyjne', tytul: 'Co to za instrument?',
    polecenie: 'Przeciągnij instrument do jego grupy.',
    kosze: { 'strunowe': ['gitara', 'skrzypce', 'harfa', 'wiolonczela'], 'dęte': ['trąbka', 'flet', 'klarnet', 'puzon'], 'perkusyjne': ['bęben', 'trójkąt', 'tamburyn', 'talerze'] },
    opis: 'Dwanaście instrumentów w trzech grupach. Pianino celowo pominięte, bo ma struny, a gra się na klawiszach, i to temat na osobną rozmowę.',
    jak: 'Zapytaj, skąd bierze się dźwięk: drga struna, drga powietrze w środku czy uderzamy w instrument? Dziecko pokazuje, jak się na nim gra, i dopiero przeciąga.',
    potem: 'Zbudujcie własne instrumenty: gumki na pudełku, butelka z wodą, puszka z ryżem. Do której grupy należy każdy?',
    pytania: 'instrumenty muzyczne podział gra klasa 3'
  },
  {
    slug: 'instrumenty-memory-przedszkole', temat: 'muzyka', dla: ['przedszkole', '1'], nieczytaja: true, nazwa: 'Instrumenty: memory', tytul: 'Muzyczne memory',
    polecenie: 'Znajdź dwa takie same instrumenty.',
    pary: [['🎸 gitara', '🎸 gitara'], ['🎹 pianino', '🎹 pianino'], ['🎺 trąbka', '🎺 trąbka'], ['🎻 skrzypce', '🎻 skrzypce'], ['🥁 bębenek', '🥁 bębenek'], ['🔔 dzwonek', '🔔 dzwonek']],
    opis: 'Sześć par instrumentów dla przedszkolaków, z podpisami do wspólnego nazywania.',
    jak: 'Po znalezieniu pary wszyscy udają, że grają na tym instrumencie, i naśladują jego dźwięk.',
    potem: 'Orkiestra: każda grupka dostaje jeden instrument na niby, a dyrygent pokazuje, kto teraz gra.',
    pytania: 'instrumenty memory przedszkole, instrumenty muzyczne dla dzieci'
  }
];
