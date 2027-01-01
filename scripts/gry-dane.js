'use strict';
// Biblioteka gotowych gier na tablicę. Strony robi z tego: node scripts/generate-gry.js (gry-na-tablice.html i gry/<slug>.html),
// potem npm run seo:sitemap. Pilnuje tego scripts/check-gry.js (npm run gry:check).
//
// Zapis: '🐄 krowa' = obrazek i podpis, '🐄' = sam obrazek, 'krowa' = sam tekst.
//   quiz: [pytanie, dobra, [złe…], co dopowiada „brawo”]     pary: [karta, karta]     kosze: { 'nazwa kosza': [rzeczy…] }
// dla: przedszkole | 1 | 2 | 3 (pierwsza wartość to główna klasa). nieczytaja: każda karta musi mieć obrazek.
// Obrazki tylko sprzed 2018 roku, bo tablice w szkołach są stare. W koszach i quizach zero spornych odpowiedzi.

// Dalsze gry: gry-dane-okazje.js (święta, zima, muzyka) i gry-dane-szkola.js (przedmioty i przedszkole).

module.exports = [
  ...require('./gry-dane-okazje'),
  // ---------- matematyka ----------
  {
    slug: 'tabliczka-mnozenia-klasa-3', temat: 'matematyka', dla: ['3', '2'], nazwa: 'Tabliczka mnożenia', tytul: 'Tabliczka mnożenia',
    polecenie: 'Podejdź do tablicy i wybierz dobry wynik.',
    quiz: [
      ['Ile to jest 3 · 4?', '12', ['7', '14', '16'], '4 · 3 to też 12.'], ['Ile to jest 5 · 6?', '30', ['11', '25', '35'], '6 · 5 to też 30.'],
      ['Ile to jest 4 · 7?', '28', ['24', '32', '21'], '7 · 4 to też 28.'], ['Ile to jest 6 · 3?', '18', ['9', '24', '15'], '3 · 6 to też 18.'],
      ['Ile to jest 8 · 5?', '40', ['45', '35', '13'], '5 · 8 to też 40.'], ['Ile to jest 7 · 6?', '42', ['36', '48', '49'], '6 · 7 to też 42.'],
      ['Ile to jest 9 · 4?', '36', ['32', '45', '13'], '4 · 9 to też 36.'], ['Ile to jest 8 · 7?', '56', ['54', '49', '63'], '7 · 8 to też 56.'],
      ['Ile to jest 6 · 8?', '48', ['42', '54', '56'], '8 · 6 to też 48.'], ['Ile to jest 9 · 7?', '63', ['56', '72', '64'], '7 · 9 to też 63.']
    ],
    opis: 'Dziesięć działań z tabliczki mnożenia do 100, od łatwych po te, które mylą się najczęściej: 7 · 6, 8 · 7 i 9 · 7.',
    jak: 'Złe odpowiedzi są dobrane z sąsiednich wyników, więc zgadywanie się nie opłaca. Dziecko, które podchodzi, mówi całe działanie na głos, a klasa pokazuje kciuk.',
    potem: 'Poproś o ułożenie zadania z treścią do jednego z działań, na przykład 6 pudełek po 8 kredek.',
    pytania: 'tabliczka mnożenia quiz online, mnożenie do 100 klasa 3'
  },
  {
    slug: 'dzielenie-klasa-3', temat: 'matematyka', dla: ['3'], nazwa: 'Dzielenie w zakresie 100', tytul: 'Dzielenie bez pudła',
    polecenie: 'Policz w pamięci i dotknij wyniku.',
    quiz: [
      ['Ile to jest 12 : 3?', '4', ['3', '6', '9'], 'Bo 4 · 3 to 12.'], ['Ile to jest 20 : 4?', '5', ['4', '6', '16'], 'Bo 5 · 4 to 20.'],
      ['Ile to jest 27 : 3?', '9', ['8', '7', '24'], 'Bo 9 · 3 to 27.'], ['Ile to jest 35 : 5?', '7', ['6', '8', '30'], 'Bo 7 · 5 to 35.'],
      ['Ile to jest 42 : 6?', '7', ['6', '8', '9'], 'Bo 7 · 6 to 42.'], ['Ile to jest 48 : 8?', '6', ['7', '5', '8'], 'Bo 6 · 8 to 48.'],
      ['Ile to jest 54 : 9?', '6', ['7', '5', '8'], 'Bo 6 · 9 to 54.'], ['Ile to jest 56 : 7?', '8', ['7', '9', '6'], 'Bo 8 · 7 to 56.'],
      ['Ile to jest 72 : 8?', '9', ['8', '7', '6'], 'Bo 9 · 8 to 72.']
    ],
    opis: 'Dziewięć dzieleń bez reszty. Po każdej dobrej odpowiedzi gra pokazuje mnożenie, którym można sprawdzić wynik.',
    jak: 'Zanim ktoś dotknie odpowiedzi, niech powie, jakim mnożeniem to sprawdzi. To ćwiczy związek mnożenia z dzieleniem, a nie samo zgadywanie.',
    potem: 'Rozdajcie 24 klocki na różne sposoby: po 2, po 3, po 4, po 6. Ile wyszło grup?',
    pytania: 'dzielenie quiz klasa 3, dzielenie do 100 gra'
  },
  {
    slug: 'dodawanie-do-20-klasa-1', temat: 'matematyka', dla: ['1'], nazwa: 'Dodawanie do 20', tytul: 'Dodawanie w parach',
    polecenie: 'Połącz działanie z wynikiem.',
    pary: [['6 + 5', '11'], ['7 + 5', '12'], ['9 + 4', '13'], ['8 + 6', '14'], ['8 + 7', '15'], ['9 + 7', '16'], ['10 + 7', '17'], ['9 + 9', '18']],
    opis: 'Osiem działań z przekroczeniem progu dziesiątkowego. Każdy wynik jest inny, więc do karty pasuje tylko jedna para.',
    jak: 'Na początek włącz „Łatwiej: karty odkryte”. Gdy klasa już liczy sprawnie, zagrajcie z kartami zakrytymi, wtedy dochodzi ćwiczenie pamięci.',
    potem: 'Niech dzieci ułożą drugie działanie z tym samym wynikiem, na przykład do 14: 7 + 7 albo 9 + 5.',
    pytania: 'dodawanie do 20 gra, klasa 1 dodawanie z przekroczeniem progu'
  },
  {
    slug: 'odejmowanie-do-20-klasa-1', temat: 'matematyka', dla: ['1'], nazwa: 'Odejmowanie do 20', tytul: 'Ile zostanie?',
    polecenie: 'Odejmij i dotknij dobrego wyniku.',
    quiz: [
      ['Ile to jest 10 - 4?', '6', ['5', '7'], 'Bo 6 + 4 to 10.'], ['Ile to jest 12 - 3?', '9', ['8', '10'], 'Bo 9 + 3 to 12.'],
      ['Ile to jest 15 - 5?', '10', ['5', '11'], 'Zostaje pełna dziesiątka.'], ['Ile to jest 13 - 6?', '7', ['6', '8'], 'Bo 7 + 6 to 13.'],
      ['Ile to jest 16 - 8?', '8', ['7', '9'], 'To połowa z 16.'], ['Ile to jest 14 - 9?', '5', ['4', '6'], 'Bo 5 + 9 to 14.'],
      ['Ile to jest 17 - 9?', '8', ['7', '9'], 'Bo 8 + 9 to 17.'], ['Ile to jest 20 - 7?', '13', ['12', '14'], 'Bo 13 + 7 to 20.']
    ],
    opis: 'Osiem odejmowań, z których większość przechodzi przez dziesiątkę. Po dobrej odpowiedzi gra pokazuje sprawdzenie dodawaniem.',
    jak: 'Dzieci, które jeszcze liczą na konkretach, niech mają pod ręką liczmany albo oś liczbową. Na tablicę idzie gotowa odpowiedź, a droga do niej może być różna.',
    potem: 'Opowiedzcie jedno z działań jak historyjkę: było 13 pierników, 6 zjedliśmy.',
    pytania: 'odejmowanie do 20 quiz klasa 1'
  },
  {
    slug: 'ktora-godzina-klasa-1', temat: 'matematyka', dla: ['1', '2'], nazwa: 'Która godzina? Pełne godziny', tytul: 'Która godzina?',
    polecenie: 'Połącz zegar z godziną, którą pokazuje.',
    pary: [['🕐', 'pierwsza'], ['🕒', 'trzecia'], ['🕓', 'czwarta'], ['🕕', 'szósta'], ['🕖', 'siódma'], ['🕘', 'dziewiąta'], ['🕙', 'dziesiąta'], ['🕛', 'dwunasta']],
    opis: 'Osiem zegarów wskazówkowych z pełnymi godzinami i osiem nazw. Dzieci ćwiczą krótką wskazówkę i czytanie liczebników porządkowych.',
    jak: 'Przy każdej parze zapytaj, co robimy o tej godzinie rano, a co po południu. Zegary widać lepiej z kartami odkrytymi i na całym ekranie.',
    potem: 'Dzieci pokazują godziny rękami: jedna ręka to krótka wskazówka, druga długa.',
    pytania: 'zegar gra klasa 1, pełne godziny ćwiczenia na tablicę'
  },
  {
    slug: 'figury-geometryczne-klasa-2', temat: 'matematyka', dla: ['2', '3'], nazwa: 'Figury geometryczne', tytul: 'Co wiesz o figurach?',
    polecenie: 'Wybierz dobrą odpowiedź.',
    quiz: [
      ['Ile boków ma trójkąt?', 'trzy', ['cztery', 'pięć'], 'I trzy wierzchołki.'], ['Która figura nie ma ani jednego boku?', 'koło', ['trójkąt', 'prostokąt'], 'Brzeg koła to okrąg.'],
      ['Jakie boki ma kwadrat?', 'wszystkie równe', ['każdy inny', 'tylko dwa równe'], 'I cztery kąty proste.'], ['Ile kątów prostych ma prostokąt?', 'cztery', ['dwa', 'jeden'], 'Sprawdzisz je rogiem kartki.'],
      ['Ile wierzchołków ma pięciokąt?', 'pięć', ['cztery', 'sześć'], 'Tyle samo, ile boków.'], ['Ile boków ma sześciokąt?', 'sześć', ['pięć', 'osiem'], 'Taki kształt mają komórki w plastrze miodu.'],
      ['Jaki obwód ma kwadrat o boku 3 cm?', '12 cm', ['6 cm', '9 cm'], 'Bo cztery boki po 3 cm.'], ['Każdy kwadrat jest też…', 'prostokątem', ['trójkątem', 'kołem'], 'Bo ma cztery kąty proste.']
    ],
    opis: 'Osiem pytań o boki, kąty, wierzchołki i obwód, od najprostszych po „każdy kwadrat jest też prostokątem”.',
    jak: 'Po każdym pytaniu poproś o pokazanie takiej figury w klasie. Ostatnie pytanie zwykle budzi spór i to dobrze: niech ktoś przekona resztę.',
    potem: 'Złóżcie kartkę tak, żeby powstał trójkąt, potem mniejszy trójkąt, a na końcu kwadrat.',
    pytania: 'figury geometryczne quiz klasa 2'
  },
  // ---------- polski ----------
  {
    slug: 'ortografia-o-u-klasa-2', temat: 'polski', dla: ['2', '3'], nazwa: 'Ortografia: ó czy u', tytul: 'Ó czy U?',
    polecenie: 'Przeciągnij wyraz do brakującej litery.',
    kosze: { 'ó': ['g_ra', 'kr_l', 'mr_wka', 'og_rek', 'wr_bel', 'c_rka'], 'u': ['k_ra', 'b_rza', 'chm_ra', 'b_da', 'p_dełko', 'p_stynia'] },
    opis: 'Dwanaście wyrazów z luką. Połowa z „ó”, połowa z „u”, same słowa z klas 1–3.',
    jak: 'Zanim wyraz trafi do kosza, dziecko mówi, skąd to wie: wymienia się (mrówka, mrowisko), albo trzeba zapamiętać (góra, król).',
    potem: 'Wybierzcie pięć wyrazów i ułóżcie jedno zdanie, w którym zmieszczą się wszystkie.',
    pytania: 'ortografia ó u gra klasa 2, dyktando ó czy u na tablicę'
  },
  {
    slug: 'ortografia-rz-z-klasa-3', temat: 'polski', dla: ['3', '2'], nazwa: 'Ortografia: rz czy ż', tytul: 'RZ czy Ż?',
    polecenie: 'Przeciągnij wyraz do brakującej litery.',
    kosze: { 'rz': ['_eka', 'g_yb', 'd_ewo', 'tale_', 'leka_', 'kalenda_'], 'ż': ['_aba', '_ółw', 'je_', 'pla_a', 'ró_a', 'wie_a'] },
    opis: 'Dwanaście wyrazów z „rz” i „ż”. Nie ma wśród nich takich, które z obiema pisowniami coś znaczą, jak morze i może.',
    jak: 'Poproś o regułę przy „rz” po spółgłosce (grzyb, drzewo) i o wymianę przy „lekarz, lekarski”. Przy „ż” często pomaga tylko pamięć, więc warto wyraz narysować.',
    potem: 'Dopiszcie „morze” i „może” i ułóżcie zdania, po których widać różnicę.',
    pytania: 'ortografia rz ż gra na tablicę klasa 3'
  },
  {
    slug: 'ortografia-h-ch-klasa-3', temat: 'polski', dla: ['3', '2'], nazwa: 'Ortografia: h czy ch', tytul: 'H czy CH?',
    polecenie: 'Przeciągnij wyraz do brakującej litery.',
    kosze: { 'ch': ['_leb', '_mura', '_oinka', 'mu_a', 'da_', 'orze_'], 'h': ['_amak', '_erbata', '_uśtawka', '_ak', 'wa_adło', 'bo_ater'] },
    opis: 'Sześć wyrazów z „ch” i sześć z „h”. Są wśród nich dwa z „ch” na końcu, więc da się odkryć regułę.',
    jak: 'Zatrzymajcie się przy „dach” i „orzech”. Zapytaj, co je łączy, zanim podasz regułę o końcu wyrazu.',
    potem: 'Każdy rysuje jeden wyraz z „h” tak, żeby litera H była częścią rysunku, na przykład huśtawka.',
    pytania: 'ortografia h ch gra, h czy ch ćwiczenia interaktywne'
  },
  {
    slug: 'czesci-mowy-klasa-3', temat: 'polski', dla: ['3'], nazwa: 'Rzeczownik, czasownik, przymiotnik', tytul: 'Jaka to część mowy?',
    polecenie: 'Przeciągnij wyraz do dobrego kosza.',
    kosze: { 'rzeczownik': ['słoń', 'książka', 'radość', 'szkoła'], 'czasownik': ['biega', 'czyta', 'śpiewa', 'rysuje'], 'przymiotnik': ['zielony', 'wesoły', 'szybka', 'duże'] },
    opis: 'Dwanaście wyrazów do trzech koszy. Jest wśród nich „radość”, czyli rzeczownik, którego nie da się dotknąć.',
    jak: 'Przy każdym wyrazie padają pytania: kto? co?, co robi?, jaki? jaka? jakie? Dziecko wybiera to, które pasuje, i dopiero wtedy przeciąga.',
    potem: 'Ułóżcie zdania z trzech wyrazów, po jednym z każdego kosza, na przykład: wesoły słoń śpiewa.',
    pytania: 'części mowy gra klasa 3, rzeczownik czasownik przymiotnik sortowanie'
  },
  {
    slug: 'samogloski-i-spolgloski-klasa-1', temat: 'polski', dla: ['1'], nazwa: 'Samogłoski i spółgłoski', tytul: 'Samogłoska czy spółgłoska?',
    polecenie: 'Przeciągnij literę do dobrego kosza.',
    kosze: { 'samogłoski': ['a', 'e', 'o', 'u', 'y', 'ą'], 'spółgłoski': ['b', 'k', 'm', 's', 't', 'l'] },
    opis: 'Dwanaście liter do dwóch koszy. Dobra na rozgrzewkę przed czytaniem sylab.',
    jak: 'Dziecko wymawia głoskę długo: „aaa” da się zaśpiewać, a „k” nie. To najprostszy sposób, żeby samo odkryło różnicę.',
    potem: 'Wyklaszczcie swoje imiona i policzcie, ile mają samogłosek. Tyle samo jest sylab.',
    pytania: 'samogłoski i spółgłoski gra klasa 1'
  },
  // ---------- przyroda i świat ----------
  {
    slug: 'zwierzeta-zima-klasa-2', temat: 'zima', dla: ['2', '1', '3'], nazwa: 'Zwierzęta zimą', tytul: 'Jak zwierzęta spędzają zimę?',
    polecenie: 'Wybierz dobrą odpowiedź.',
    quiz: [
      ['Który ptak odlatuje na zimę do Afryki?', 'bocian biały', ['wróbel', 'sroka'], 'Wraca do nas wiosną.'], ['Które zwierzę przesypia zimę?', 'jeż', ['sarna', 'zając'], 'Śpi w kopczyku z liści.'],
      ['Gdzie zimuje niedźwiedź brunatny?', 'w gawrze', ['w ulu', 'na drzewie'], 'Gawra bywa w jaskini albo pod korzeniami.'], ['Kto na zimę chowa orzechy?', 'wiewiórka', ['lis', 'bocian'], 'O części zapasów zapomina i wyrastają z nich drzewa.'],
      ['Co warto wsypać do karmnika?', 'ziarna słonecznika', ['solone chipsy', 'czekoladę'], 'Sól i słodycze szkodzą ptakom.'], ['Po co zwierzętom gęstsze futro zimą?', 'chroni przed mrozem', ['żeby pływać', 'żeby szybciej jeść'], 'Wiosną gubią tę grubą sierść.'],
      ['Gdzie zimuje biedronka?', 'pod liśćmi albo korą', ['w morzu', 'w Afryce'], 'Często siedzi tam w grupie.'], ['Ile ramion ma płatek śniegu?', 'sześć', ['cztery', 'dziesięć'], 'Sprawdzisz to na ciemnej rękawiczce.']
    ],
    opis: 'Osiem pytań o sen zimowy, odloty, zapasy i dokarmianie ptaków. Po każdej odpowiedzi jest jedna ciekawostka.',
    jak: 'Podziel klasę na dwie drużyny. Drużyna naradza się szeptem, a do tablicy podchodzi za każdym razem ktoś inny.',
    potem: 'Wyjdźcie poszukać śladów na śniegu albo powieście karmnik i przez tydzień zapisujcie, kto przylatuje.',
    pytania: 'zwierzęta zimą quiz klasa 2, sen zimowy gra'
  },
  {
    slug: 'ssaki-ptaki-ryby-klasa-3', temat: 'przyroda', dla: ['3', '2'], nazwa: 'Ssaki, ptaki, ryby', tytul: 'Ssak, ptak czy ryba?',
    polecenie: 'Przeciągnij zwierzę do jego grupy.',
    kosze: { 'ssaki': ['nietoperz', 'delfin', 'wieloryb', 'jeż'], 'ptaki': ['pingwin', 'struś', 'sowa', 'kura'], 'ryby': ['rekin', 'karp', 'szczupak', 'śledź'] },
    opis: 'Dwanaście zwierząt, a wśród nich podchwytliwe: nietoperz, który lata, pingwin, który pływa, i delfin, który nie jest rybą.',
    jak: 'Zapytaj najpierw o cechy: kto karmi młode mlekiem, kto ma pióra, kto oddycha skrzelami. Celowo nie ma obrazków, żeby decydowała wiedza.',
    potem: 'Niech każdy wymyśli jedno zwierzę do dołożenia i powie, do którego kosza by trafiło i dlaczego.',
    pytania: 'ssaki ptaki ryby gra sortowanie klasa 3'
  },
  {
    slug: 'pory-roku-i-miesiace-klasa-1', temat: 'przyroda', dla: ['1', '2'], nazwa: 'Pory roku i miesiące', tytul: 'Jaka to pora roku?',
    polecenie: 'Przeciągnij miesiąc do pory roku.',
    kosze: { '⛄ zima': ['styczeń', 'luty'], '🌷 wiosna': ['kwiecień', 'maj'], '🍉 lato': ['lipiec', 'sierpień'], '🍂 jesień': ['październik', 'listopad'] },
    opis: 'Osiem miesięcy i cztery pory roku. Pominęliśmy marzec, czerwiec, wrzesień i grudzień, bo w ich trakcie pora roku się zmienia.',
    jak: 'Na koniec zapytaj, których miesięcy zabrakło i dlaczego. To dobry moment na rozmowę o pierwszym dniu wiosny i zimy.',
    potem: 'Ustawcie się w kolejności urodzin: od stycznia do grudnia, bez mówienia, samymi gestami.',
    pytania: 'pory roku miesiące gra klasa 1'
  },
  {
    slug: 'segregacja-smieci-klasa-1', temat: 'przyroda', dla: ['1', '2', '3'], nazwa: 'Segregacja śmieci', tytul: 'Do którego pojemnika?',
    polecenie: 'Przeciągnij śmieć do dobrego pojemnika.',
    kosze: { 'niebieski: papier': ['stara gazeta', 'zapisany zeszyt', 'pudełko po butach'], 'żółty: plastik i metal': ['kubek po jogurcie', 'worek foliowy', 'puszka po groszku'], 'zielony: szkło': ['słoik po dżemie', 'butelka po oliwie'], 'brązowy: bio': ['obierki z jabłka', 'skórka banana', 'zwiędłe kwiaty'] },
    opis: 'Jedenaście odpadów i cztery kolory pojemników. Butelki i puszki po napojach celowo pominięte, bo te z kaucją oddaje się w sklepie.',
    jak: 'Przy każdej rzeczy zapytaj, co z niej może powstać. Warto dopytać, co z butelką po wodzie i gdzie jest znak kaucji.',
    potem: 'Zajrzyjcie do klasowego kosza i sprawdźcie, czy wszystko trafiło tam, gdzie powinno.',
    pytania: 'segregacja śmieci gra na tablicę, kolory pojemników klasa 1'
  },
  {
    slug: 'zwierzeta-i-ich-mlode-klasa-1', temat: 'przyroda', dla: ['1', '2'], nazwa: 'Zwierzęta i ich młode', tytul: 'Mama i dziecko',
    polecenie: 'Połącz zwierzę z jego dzieckiem.',
    pary: [['krowa', 'cielę'], ['kura', 'kurczę'], ['koń', 'źrebię'], ['owca', 'jagnię'], ['świnia', 'prosię'], ['pies', 'szczenię'], ['gęś', 'gąsię'], ['koza', 'koźlę']],
    opis: 'Osiem par z wiejskiego podwórka. Trudniejsze nazwy, takie jak źrebię i jagnię, warto wcześniej powiedzieć na głos.',
    jak: 'Zacznijcie od kart odkrytych. Dziecko, które znajdzie parę, mówi całe zdanie: „Dziecko owcy to jagnię”.',
    potem: 'Zagrajcie w odgłosy: jedna osoba naśladuje mamę, reszta zgaduje i podaje nazwę dziecka.',
    pytania: 'zwierzęta i ich młode gra, nazwy młodych zwierząt'
  },
  // ---------- angielski ----------
  {
    slug: 'zwierzeta-po-angielsku', temat: 'angielski', dla: ['1', '2', '3'], nazwa: 'Zwierzęta po angielsku', tytul: 'Animals',
    polecenie: 'Połącz obrazek z angielską nazwą.',
    pary: [['🐶', 'dog'], ['🐱', 'cat'], ['🐟', 'fish'], ['🐦', 'bird'], ['🐴', 'horse'], ['🐰', 'rabbit'], ['🐻', 'bear'], ['🐸', 'frog']],
    opis: 'Osiem obrazków i osiem angielskich słów. Na kartach nie ma polskich nazw, więc dziecko łączy słowo od razu z obrazkiem.',
    jak: 'Każda znaleziona para to jedno zdanie: “This is a frog”. W starszej klasie dorzućcie “It can jump”.',
    potem: 'Simon says w wersji zwierzęcej: “Simon says: jump like a frog”.',
    pytania: 'animals game, zwierzęta po angielsku gra klasa 1'
  },
  // ---------- święta i okazje ----------
  {
    slug: 'dzien-babci-i-dziadka-quiz', temat: 'okazje', dla: ['1', '2', '3'], nazwa: 'Dzień Babci i Dziadka: kto jest kim w rodzinie', tytul: 'Kto jest kim w rodzinie?',
    polecenie: 'Wybierz dobrą odpowiedź.',
    quiz: [
      ['Mama mojej mamy to moja…', 'babcia', ['ciocia', 'kuzynka'], 'Ma święto 21 stycznia.'], ['Tata mojego taty to mój…', 'dziadek', ['wujek', 'kuzyn'], 'Ma święto 22 stycznia.'],
      ['Kiedy jest Dzień Babci?', '21 stycznia', ['14 lutego', '26 maja'], 'Dzień później świętuje dziadek.'], ['Siostra mojej mamy to moja…', 'ciocia', ['babcia', 'prababcia'], 'Jej dzieci to moi kuzyni.'],
      ['Mama mojej babci to moja…', 'prababcia', ['ciocia', 'kuzynka'], 'Dla niej jestem prawnukiem albo prawnuczką.'], ['Syn mojej cioci to mój…', 'kuzyn', ['dziadek', 'wujek'], 'Mamy wspólnych dziadków.'],
      ['Kim jestem dla babci i dziadka?', 'wnukiem albo wnuczką', ['kuzynem albo kuzynką', 'ciocią albo wujkiem'], 'A dla pradziadków prawnukiem albo prawnuczką.']
    ],
    opis: 'Siedem pytań o rodzinę, na tydzień przed świętem albo na samą uroczystość. Goście mogą zagrać razem z dziećmi.',
    jak: 'Na uroczystości zaproście do tablicy parę: babcia i wnuk. Jeśli ktoś w klasie nie ma kontaktu z dziadkami, mówcie o bliskich dorosłych, a pytania o pokrewieństwo zostają zagadką logiczną.',
    potem: 'Narysujcie drzewo rodziny od siebie do pradziadków i podpiszcie, kto jest kim.',
    pytania: 'dzień babci i dziadka quiz, gra na dzień babci na tablicę'
  },
  {
    slug: 'karnawal-quiz-klasa-2', temat: 'okazje', dla: ['2', '3'], nazwa: 'Karnawał i tłusty czwartek', tytul: 'Karnawałowy quiz',
    polecenie: 'Wybierz dobrą odpowiedź.',
    quiz: [
      ['Co jemy w tłusty czwartek?', 'pączki i faworki', ['barszcz i uszka', 'mazurek'], 'To ostatni czwartek przed Wielkim Postem.'], ['Jak inaczej nazywamy faworki?', 'chrust', ['pierniki', 'kołacze'], 'Bo kruszą się i trzaskają jak suche gałązki.'],
      ['Które miasto słynie z karnawałowych masek?', 'Wenecja', ['Londyn', 'Berlin'], 'Leży we Włoszech, na wyspach.'], ['Z którego kraju pochodzi samba?', 'z Brazylii', ['z Norwegii', 'z Japonii'], 'Tańczy się ją na paradzie w Rio de Janeiro.'],
      ['Jak nazywają się ostatnie dni karnawału?', 'ostatki', ['andrzejki', 'dożynki'], 'Potem przychodzi Środa Popielcowa.'], ['Czym jeździło się kiedyś w karnawale od dworu do dworu?', 'saniami', ['rowerem', 'pociągiem'], 'Taka zabawa nazywała się kulig.']
    ],
    opis: 'Sześć pytań o polskie i zagraniczne zwyczaje karnawałowe. W sam raz na przerwę między tańcami.',
    jak: 'Zagrajcie w trakcie balu, gdy trzeba chwilę odsapnąć. Do tablicy podchodzi cały stolik albo para.',
    potem: 'Zaprojektujcie weneckie maski z papierowych talerzyków i zróbcie klasową paradę.',
    pytania: 'karnawał quiz dla dzieci, tłusty czwartek gra klasa 2'
  },
  // ---------- przedszkole ----------
  {
    slug: 'co-do-czego-pasuje-przedszkole', temat: 'przedszkole', dla: ['przedszkole'], nieczytaja: true, nazwa: 'Co do czego pasuje', tytul: 'Co do czego pasuje?',
    polecenie: 'Znajdź dwa obrazki, które do siebie pasują.',
    pary: [['🐝 pszczoła', '🍯 miód'], ['🐔 kura', '🥚 jajko'], ['🐰 królik', '🥕 marchewka'], ['🐭 mysz', '🧀 ser'], ['🔑 klucz', '🚪 drzwi'], ['🌧️ deszcz', '☂️ parasol'], ['🧦 skarpetka', '👟 but'], ['✏️ ołówek', '📓 zeszyt']],
    opis: 'Osiem par obrazków dla czterolatków i pięciolatków. Nie trzeba umieć czytać, a polecenie przeczyta głos z tablicy.',
    jak: 'Dla młodszych włącz karty odkryte. Zawsze dopytaj „dlaczego pasują?”, bo opowiadanie jest tu ważniejsze niż sama para.',
    potem: 'Zbierzcie w sali prawdziwe pary: kubek i łyżeczka, kartka i kredka, but i sznurówka.',
    pytania: 'gra na tablicę przedszkole, co do czego pasuje pięciolatki'
  },
  {
    slug: 'zima-czy-lato-przedszkole', temat: 'przedszkole', dla: ['przedszkole'], nieczytaja: true, nazwa: 'Zima czy lato', tytul: 'Zima czy lato?',
    polecenie: 'Przeciągnij obrazek tam, gdzie pasuje.',
    kosze: { '❄️ zima': ['⛄ bałwan', '🧣 szalik', '⛸️ łyżwy', '⛷️ narty'], '☀️ lato': ['🍉 arbuz', '🍓 truskawka', '🏖️ plaża', '🍒 czereśnie'] },
    opis: 'Osiem obrazków i dwa duże kosze. Przeciąganie ćwiczy rękę, a wybór uczy porównywania pór roku.',
    jak: 'Dziecko nazywa obrazek i dopiero potem go przeciąga. Jeśli puści za wcześnie, obrazek wraca i można próbować dalej.',
    potem: 'Dzieci dostają po jednym ubraniu z kącika przebrań i stają po stronie zimy albo lata.',
    pytania: 'zima czy lato gra przedszkole, pory roku sortowanie obrazki'
  },
  {
    slug: 'emocje-memory-przedszkole', temat: 'przedszkole', dla: ['przedszkole', '1'], nieczytaja: true, nazwa: 'Emocje: memory z buźkami', tytul: 'Takie same miny',
    polecenie: 'Znajdź dwie takie same buźki.',
    pary: [['😀 radość', '😀 radość'], ['😢 smutek', '😢 smutek'], ['😡 złość', '😡 złość'], ['😱 strach', '😱 strach'], ['😴 senność', '😴 senność'], ['😮 zdziwienie', '😮 zdziwienie']],
    opis: 'Klasyczne memory z sześcioma minami. Dobre na poranny krąg i na rozmowę o tym, co czujemy.',
    jak: 'Gdy para jest odkryta, wszyscy robią taką minę. Potem chętna osoba mówi, kiedy tak się czuła.',
    potem: 'Dzieci wybierają minę na dziś i przypinają ją przy swoim znaczku.',
    pytania: 'emocje gra dla przedszkolaków, memory emocje na tablicę'
  },
  ...require('./gry-dane-szkola'),
  ...require('./gry-dane-wiosna')
];
