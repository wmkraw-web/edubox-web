'use strict';
// Biblioteka gier, część 3: matematyka, polski, przyroda, angielski i przedszkole. Zapis i zasady: gry-dane.js.

module.exports = [
  // ---------- matematyka ----------
  {
    slug: 'dopelnianie-do-10-klasa-1', temat: 'matematyka', dla: ['1'], nazwa: 'Dopełnianie do 10', tytul: 'Razem dziesięć',
    polecenie: 'Znajdź dwie liczby, które razem dają 10.',
    pary: [['1', '9'], ['2', '8'], ['3', '7'], ['4', '6'], ['10', '0'], ['5', '5']],
    opis: 'Sześć par liczb, które razem dają dziesięć. Bez tej umiejętności trudno o sprawne dodawanie do 20.',
    jak: 'Dziecko odkrywa pierwszą kartę i zanim wybierze drugą, pokazuje brakującą liczbę na palcach.',
    potem: 'Zabawa w parach: jedna osoba pokazuje kilka palców, druga dokłada tyle, żeby było dziesięć.',
    pytania: 'dopełnianie do 10 gra, klasa 1 liczby do 10'
  },
  {
    slug: 'liczby-do-20-klasa-1', temat: 'matematyka', dla: ['1'], nazwa: 'Liczby do 20: sąsiedzi i porównywanie', tytul: 'Jaka to liczba?',
    polecenie: 'Wybierz dobrą liczbę.',
    quiz: [
      ['Jaka liczba jest zaraz po 9?', '10', ['8', '11'], 'To pierwsza liczba z dwóch cyfr.'], ['Jaka liczba stoi między 14 a 16?', '15', ['13', '17'], '14, 15, 16.'],
      ['Jaka liczba jest tuż przed 12?', '11', ['13', '10'], 'Licząc wstecz: 12, 11.'], ['Która liczba jest największa?', '19', ['9', '16'], 'Ma jedną dziesiątkę i 9 jedności.'],
      ['Która liczba jest najmniejsza?', '7', ['17', '10'], 'Nie ma ani jednej dziesiątki.'], ['Jedna dziesiątka i 3 jedności to…', '13', ['31', '4'], 'Najpierw piszemy dziesiątki.'],
      ['Liczysz co dwa: 2, 4, 6… Co dalej?', '8', ['7', '9'], 'To liczby parzyste.'], ['Dwie dziesiątki to…', '20', ['12', '2'], 'Dziesięć i dziesięć.']
    ],
    opis: 'Osiem pytań o kolejność liczb, porównywanie, dziesiątki i jedności.',
    jak: 'Powieś obok oś liczbową. Kto odpowie, pokazuje na niej swoją liczbę i obu sąsiadów.',
    potem: 'Żywa oś: dzieci dostają kartki z liczbami i ustawiają się w kolejności bez mówienia.',
    pytania: 'liczby do 20 quiz klasa 1, sąsiedzi liczby'
  },
  {
    slug: 'zadania-z-trescia-klasa-1', temat: 'matematyka', dla: ['1'], nazwa: 'Zadania z treścią do 20', tytul: 'Policz i powiedz',
    polecenie: 'Posłuchaj zadania i wybierz wynik.',
    quiz: [
      ['Ola ma 6 kredek. Dostała jeszcze 3. Ile ma teraz?', '9', ['3', '8'], 'Dostała, więc dodajemy.'], ['Na gałęzi było 8 ptaków. 2 odleciały. Ile zostało?', '6', ['10', '5'], 'Odleciały, więc odejmujemy.'],
      ['Jaś ma 5 autek, a Zosia o 2 więcej. Ile ma Zosia?', '7', ['3', '5'], 'O 2 więcej, czyli 5 i jeszcze 2.'], ['W koszu jest 10 jabłek. Zjedliśmy 4. Ile zostało?', '6', ['14', '5'], 'Bo 6 i 4 to 10.'],
      ['Ile łap mają razem 2 koty?', '8', ['4', '6'], 'Cztery i cztery.'], ['Mama upiekła 12 babeczek, a tata 5. Ile razem?', '17', ['7', '16'], 'Razem, więc dodajemy.'],
      ['Ela ma 9 lat, a jej brat o 3 mniej. Ile lat ma brat?', '6', ['12', '5'], 'O 3 mniej, więc odejmujemy.']
    ],
    opis: 'Siedem krótkich historyjek na dodawanie i odejmowanie. Polecenie i pytania może przeczytać głos z tablicy.',
    jak: 'Przy pierwszym czytaniu dzieci tylko słuchają, przy drugim pokazują rękami plus albo minus. Dopiero potem liczą.',
    potem: 'Każda para układa własne zadanie o klasie i zadaje je sąsiadom.',
    pytania: 'zadania z treścią klasa 1 quiz, dodawanie i odejmowanie do 20'
  },
  {
    slug: 'tabliczka-mnozenia-klasa-2', temat: 'matematyka', dla: ['2', '3'], nazwa: 'Mnożenie przez 2, 5 i 10', tytul: 'Mnożenie w parach',
    polecenie: 'Połącz działanie z wynikiem.',
    pary: [['2 · 3', '6'], ['2 · 7', '14'], ['5 · 3', '15'], ['2 · 9', '18'], ['10 · 2', '20'], ['5 · 5', '25'], ['5 · 7', '35'], ['10 · 4', '40']],
    opis: 'Osiem najłatwiejszych działań z tabliczki. Od nich najlepiej zacząć naukę mnożenia.',
    jak: 'Zapytaj, po czym poznać wynik mnożenia przez 5 i przez 10. Dzieci szybko zauważą, że chodzi o ostatnią cyfrę.',
    potem: 'Liczcie chórem co 2, co 5 i co 10, klaszcząc w rytm.',
    pytania: 'mnożenie przez 2 5 10 gra, tabliczka mnożenia klasa 2'
  },
  {
    slug: 'dodawanie-do-100-klasa-2', temat: 'matematyka', dla: ['2'], nazwa: 'Dodawanie do 100', tytul: 'Dodawanie do stu',
    polecenie: 'Policz w pamięci i wybierz wynik.',
    quiz: [
      ['Ile to jest 30 + 40?', '70', ['60', '34'], 'Bo 3 dziesiątki i 4 dziesiątki.'], ['Ile to jest 25 + 4?', '29', ['65', '28'], 'Zmieniają się tylko jedności.'],
      ['Ile to jest 42 + 20?', '62', ['44', '52'], 'Zmieniają się tylko dziesiątki.'], ['Ile to jest 36 + 13?', '49', ['59', '48'], 'Najpierw 46, potem jeszcze 3.'],
      ['Ile to jest 28 + 5?', '33', ['23', '32'], 'Najpierw do 30, potem jeszcze 3.'], ['Ile to jest 47 + 26?', '73', ['63', '71'], 'Bo 47 i 20 to 67, a potem 6.'],
      ['Ile to jest 55 + 45?', '100', ['90', '110'], 'Pełna setka.'], ['Ile to jest 19 + 19?', '38', ['28', '39'], 'Policz 20 i 20, a potem odejmij 2.']
    ],
    opis: 'Osiem dodawań, od pełnych dziesiątek po przekraczanie progu. Po każdym jest podpowiedź, jak liczyć sprytniej.',
    jak: 'Pytaj o drogę, nie tylko o wynik. Do 47 + 26 da się dojść na trzy sposoby i każdy jest dobry.',
    potem: 'Rzut dwiema kostkami daje liczbę dwucyfrową. Dodajcie dwa takie rzuty i sprawdźcie, kto jest najbliżej setki.',
    pytania: 'dodawanie do 100 quiz klasa 2'
  },
  {
    slug: 'odejmowanie-do-100-klasa-2', temat: 'matematyka', dla: ['2', '3'], nazwa: 'Odejmowanie do 100', tytul: 'Odejmowanie od stu',
    polecenie: 'Policz w pamięci i wybierz wynik.',
    quiz: [
      ['Ile to jest 80 - 30?', '50', ['40', '77'], 'Bo 50 i 30 to 80.'], ['Ile to jest 47 - 5?', '42', ['52', '41'], 'Zmieniają się tylko jedności.'],
      ['Ile to jest 65 - 20?', '45', ['63', '55'], 'Zmieniają się tylko dziesiątki.'], ['Ile to jest 58 - 24?', '34', ['32', '44'], 'Sprawdź: 34 i 24 to 58.'],
      ['Ile to jest 32 - 6?', '26', ['36', '24'], 'Najpierw do 30, potem jeszcze 4.'], ['Ile to jest 100 - 40?', '60', ['50', '70'], 'Bo 60 i 40 to setka.'],
      ['Ile to jest 73 - 28?', '45', ['55', '51'], 'Odejmij 30 i oddaj 2.'], ['Ile to jest 100 - 1?', '99', ['90', '101'], 'Największa liczba z dwóch cyfr.']
    ],
    opis: 'Osiem odejmowań z rosnącą trudnością. Wśród złych odpowiedzi są te, które wychodzą przy typowych pomyłkach.',
    jak: 'Przy 73 - 28 zatrzymajcie się na dłużej. Wynik 55 bierze się z odjęcia 3 od 8 zamiast odwrotnie i warto to pokazać na klockach.',
    potem: 'Odliczanie od 100 w dół co 10, a potem od 97 co 10.',
    pytania: 'odejmowanie do 100 quiz klasa 2'
  },
  {
    slug: 'parzyste-nieparzyste-klasa-2', temat: 'matematyka', dla: ['2', '1', '3'], nazwa: 'Liczby parzyste i nieparzyste', tytul: 'Parzysta czy nieparzysta?',
    polecenie: 'Przeciągnij liczbę do dobrego kosza.',
    kosze: { 'parzyste': ['8', '12', '30', '46', '74', '100'], 'nieparzyste': ['7', '15', '21', '39', '53', '97'] },
    opis: 'Dwanaście liczb do 100. Są tak dobrane, żeby dzieci odkryły, że liczy się tylko ostatnia cyfra.',
    jak: 'Zacznijcie od 8 i 7 na klockach: czy da się je ustawić parami? Potem zapytaj, czy przy 74 naprawdę trzeba układać klocki.',
    potem: 'Nauczyciel mówi liczbę. Przy parzystej wszyscy łapią się w pary, przy nieparzystej stoją sami.',
    pytania: 'liczby parzyste i nieparzyste gra klasa 2'
  },
  {
    slug: 'jednostki-klasa-3', temat: 'matematyka', dla: ['3', '2'], nazwa: 'Jednostki: długość, masa, czas', tytul: 'Co tym mierzymy?',
    polecenie: 'Przeciągnij jednostkę do dobrego kosza.',
    kosze: { 'długość': ['metr', 'centymetr', 'kilometr', 'milimetr'], 'masa': ['kilogram', 'gram', 'dekagram', 'tona'], 'czas': ['minuta', 'godzina', 'doba', 'sekunda'] },
    opis: 'Dwanaście jednostek w trzech koszach. Kilometr i kilogram są tu razem specjalnie, bo łatwo je pomylić.',
    jak: 'Przy każdej jednostce niech ktoś poda przykład: co ma około metra, co waży kilogram, co trwa minutę.',
    potem: 'Zgadnijcie, ile trwa minuta: wszyscy zamykają oczy i siadają, gdy myślą, że minęła.',
    pytania: 'jednostki miary gra klasa 3, metr kilogram godzina sortowanie'
  },
  {
    slug: 'zamiana-jednostek-klasa-3', temat: 'matematyka', dla: ['3'], nazwa: 'Zamiana jednostek', tytul: 'Ile to jest?',
    polecenie: 'Połącz to, co znaczy tyle samo.',
    pary: [['1 metr', '100 cm'], ['1 kilometr', '1000 m'], ['1 kilogram', '1000 g'], ['1 centymetr', '10 mm'], ['1 godzina', '60 minut'], ['1 doba', '24 godziny'], ['1 tydzień', '7 dni'], ['1 złoty', '100 groszy']],
    opis: 'Osiem par, które trzeba znać na pamięć: długość, masa, czas i pieniądze.',
    jak: 'Zagrajcie z kartami odkrytymi. Przy metrze i centymetrze rozwińcie prawdziwą miarkę, wtedy sto przestaje być tylko liczbą.',
    potem: 'Zmierzcie ławkę i zapiszcie wynik na dwa sposoby: w centymetrach oraz w metrach i centymetrach.',
    pytania: 'zamiana jednostek gra klasa 3, metry centymetry kilogramy gramy'
  },
  {
    slug: 'cyfry-rzymskie-klasa-3', temat: 'matematyka', dla: ['3', '2'], nazwa: 'Cyfry rzymskie do 12', tytul: 'Rzymskie cyfry',
    polecenie: 'Połącz zapis rzymski ze zwykłą liczbą.',
    pary: [['III', '3'], ['IV', '4'], ['V', '5'], ['VI', '6'], ['VIII', '8'], ['IX', '9'], ['XI', '11'], ['XII', '12']],
    opis: 'Osiem liczb, w tym najczęściej mylone pary: IV i VI oraz IX i XI.',
    jak: 'Umówcie się na zasadę: mniejszy znak z lewej odejmujemy, z prawej dodajemy. Dziecko mówi ją przy każdej parze.',
    potem: 'Ułóżcie liczby z patyczków albo ołówków i zapiszcie rzymskimi cyframi dzisiejszy miesiąc.',
    pytania: 'cyfry rzymskie gra klasa 3, liczby rzymskie do 12'
  },
  // ---------- polski ----------
  {
    slug: 'sylaby-klasa-1', temat: 'polski', dla: ['1'], nazwa: 'Ile sylab ma wyraz', tytul: 'Ile tu sylab?',
    polecenie: 'Wyklaszcz wyraz i przeciągnij go do kosza.',
    kosze: { 'jedna': ['kot', 'dom', 'las', 'nos'], 'dwie': ['mama', 'rower', 'szkoła', 'okno'], 'trzy': ['samolot', 'kanapa', 'zabawa', 'malina'] },
    opis: 'Dwanaście prostych wyrazów do wyklaskania: po cztery z jedną, dwiema i trzema sylabami.',
    jak: 'Cała klasa klaszcze razem z dzieckiem przy tablicy. Kto nie jest pewien, kładzie dłoń pod brodą i liczy, ile razy opadnie.',
    potem: 'Ustawcie się w grupach według liczby sylab we własnym imieniu.',
    pytania: 'sylaby gra klasa 1, podział na sylaby na tablicę'
  },
  {
    slug: 'przeciwienstwa-klasa-1', temat: 'polski', dla: ['1', '2'], nazwa: 'Przeciwieństwa', tytul: 'Znajdź przeciwieństwo',
    polecenie: 'Połącz dwa wyrazy o przeciwnym znaczeniu.',
    pary: [['duży', 'mały'], ['wysoki', 'niski'], ['ciepły', 'zimny'], ['jasny', 'ciemny'], ['szybki', 'powolny'], ['wesoły', 'smutny'], ['mokry', 'suchy'], ['pełny', 'pusty']],
    opis: 'Osiem par przymiotników, które przydają się w każdym opisie postaci i przedmiotu.',
    jak: 'Po każdej parze poproś o dwie rzeczy z sali, które do niej pasują: coś dużego i coś małego.',
    potem: 'Nauczyciel mówi „idę powoli”, a dzieci robią odwrotnie. Zmieniajcie polecenia coraz szybciej.',
    pytania: 'przeciwieństwa gra klasa 1, wyrazy przeciwstawne'
  },
  {
    slug: 'wyrazy-bliskoznaczne-klasa-3', temat: 'polski', dla: ['3', '2'], nazwa: 'Wyrazy bliskoznaczne', tytul: 'To prawie to samo',
    polecenie: 'Połącz wyrazy o podobnym znaczeniu.',
    pary: [['ładny', 'śliczny'], ['biec', 'pędzić'], ['odważny', 'dzielny'], ['patrzeć', 'spoglądać'], ['auto', 'samochód'], ['prezent', 'podarunek'], ['lekarz', 'doktor'], ['smutny', 'zmartwiony']],
    opis: 'Osiem par synonimów. Przydadzą się, gdy w opowiadaniu piąty raz pojawia się to samo słowo.',
    jak: 'Przy każdej parze zapytajcie, czy te słowa naprawdę znaczą to samo. Czy „pędzić” to nie szybciej niż „biec”?',
    potem: 'Szukajcie jak największej liczby słów zamiast „powiedział”: szepnął, zawołał, mruknął…',
    pytania: 'wyrazy bliskoznaczne gra klasa 3, synonimy na tablicę'
  },
  {
    slug: 'liczba-mnoga-klasa-2', temat: 'polski', dla: ['2', '1', '3'], nazwa: 'Liczba pojedyncza i mnoga', tytul: 'Jeden i wiele',
    polecenie: 'Połącz liczbę pojedynczą z mnogą.',
    pary: [['człowiek', 'ludzie'], ['dziecko', 'dzieci'], ['oko', 'oczy'], ['ucho', 'uszy'], ['ręka', 'ręce'], ['pies', 'psy'], ['rok', 'lata'], ['brat', 'bracia']],
    opis: 'Osiem rzeczowników, które w liczbie mnogiej mocno się zmieniają: od „oko, oczy” po „rok, lata”.',
    jak: 'Zacznij od łatwego „pies, psy” i zapytaj o zasadę. Potem „człowiek” i „rok” pokażą, że język lubi niespodzianki.',
    potem: 'Dzieci wymyślają zdania z obiema formami: „Mam jedno ucho lewe, a razem dwoje uszu”.',
    pytania: 'liczba pojedyncza i mnoga gra klasa 2'
  },
  {
    slug: 'wielka-litera-klasa-2', temat: 'polski', dla: ['2', '3'], nazwa: 'Wielka czy mała litera', tytul: 'Wielka czy mała litera?',
    polecenie: 'Zdecyduj, jaką literą zaczyna się wyraz.',
    kosze: { 'wielką literą': ['warszawa', 'wisła', 'polska', 'tatry', 'bałtyk'], 'małą literą': ['rzeka', 'miasto', 'styczeń', 'piątek', 'góra'] },
    opis: 'Dziesięć wyrazów, wszystkie specjalnie zapisane małą literą. Nazwy miesięcy i dni tygodnia piszemy po polsku małą, inaczej niż po angielsku.',
    jak: 'Zapytaj: czy to nazwa jednego jedynego miejsca, czy słowo, które pasuje do wielu? Wisła jest jedna, rzek jest wiele.',
    potem: 'Każdy pisze zdanie o sobie, w którym są imię, miasto i miesiąc urodzin.',
    pytania: 'wielka litera gra klasa 2, pisownia wielką i małą literą'
  },
  {
    slug: 'znaki-na-koncu-zdania-klasa-2', temat: 'polski', dla: ['2', '1', '3'], nazwa: 'Kropka, pytajnik, wykrzyknik', tytul: 'Jaki znak na końcu?',
    polecenie: 'Wybierz znak, którym skończysz zdanie.',
    quiz: [
      ['Która jest godzina', 'pytajnik', ['kropka', 'przecinek'], 'Pytamy, więc pytajnik.'], ['Mama czyta gazetę', 'kropka', ['pytajnik', 'przecinek'], 'Zwykła informacja.'],
      ['Uwaga, samochód', 'wykrzyknik', ['pytajnik', 'przecinek'], 'Ostrzegamy głośno.'], ['Gdzie leży moja czapka', 'pytajnik', ['kropka', 'wykrzyknik'], 'Zaczyna się od słowa „gdzie”.'],
      ['Jutro mamy basen o dziewiątej', 'kropka', ['pytajnik', 'przecinek'], 'Mówimy, co będzie.'], ['Sto lat, sto lat', 'wykrzyknik', ['pytajnik', 'przecinek'], 'To radosny okrzyk.'],
      ['Czy lubisz zupę pomidorową', 'pytajnik', ['kropka', 'wykrzyknik'], 'Słowo „czy” zapowiada pytanie.']
    ],
    opis: 'Siedem zdań bez znaku na końcu. Dzieci słyszą intonację i dobierają do niej znak.',
    jak: 'Przeczytaj zdanie tak, jak się je mówi, a dzieci rysują znak w powietrzu. Dopiero potem ktoś dotyka odpowiedzi.',
    potem: 'Powiedzcie jedno zdanie na trzy sposoby: „Idziemy na lody.”, „Idziemy na lody?”, „Idziemy na lody!”.',
    pytania: 'kropka pytajnik wykrzyknik gra klasa 2, znaki interpunkcyjne'
  },
  {
    slug: 'pisownia-nie-klasa-3', temat: 'polski', dla: ['3'], nazwa: 'Pisownia „nie”: razem czy osobno', tytul: 'Razem czy osobno?',
    polecenie: 'Zdecyduj, jak napiszesz wyraz z „nie”.',
    kosze: { 'razem': ['nie + miły', 'nie + ładny', 'nie + duży', 'nie + grzeczny'], 'osobno': ['nie + wiem', 'nie + biega', 'nie + czyta', 'nie + lubię'] },
    opis: 'Osiem wyrazów z „nie”: cztery przymiotniki i cztery czasowniki. Po zagraniu reguła układa się sama.',
    jak: 'Przy każdej karcie pytajcie: jaki? czy co robi? Gdy oba kosze są pełne, niech klasa sama powie, od czego zależy pisownia.',
    potem: 'Każdy pisze jedno zdanie, w którym „nie” jest raz razem, a raz osobno: „Niemiły pies nie szczeka”.',
    pytania: 'nie z czasownikami i przymiotnikami gra klasa 3'
  },
  // ---------- przyroda i świat ----------
  {
    slug: 'zmysly-klasa-1', temat: 'przyroda', dla: ['1', '2'], nazwa: 'Pięć zmysłów', tytul: 'Pięć zmysłów',
    polecenie: 'Połącz część ciała ze zmysłem.',
    pary: [['👀 oczy', 'wzrok'], ['👂 ucho', 'słuch'], ['👃 nos', 'węch'], ['👅 język', 'smak'], ['✋ skóra', 'dotyk']],
    opis: 'Pięć par: część ciała i zmysł. Krótka gra, w sam raz na początek lekcji.',
    jak: 'Po każdej parze zapytaj, co teraz czujemy tym zmysłem w sali: co słychać, co widać, czym pachnie.',
    potem: 'Pudełko zagadek: włóżcie rękę i zgadnijcie przedmiot tylko dotykiem.',
    pytania: 'zmysły gra klasa 1, pięć zmysłów na tablicę'
  },
  {
    slug: 'czesci-rosliny-klasa-2', temat: 'przyroda', dla: ['2', '1', '3'], nazwa: 'Części rośliny', tytul: 'Co wiesz o roślinach?',
    polecenie: 'Wybierz dobrą odpowiedź.',
    quiz: [
      ['Która część rośliny pobiera wodę z ziemi?', 'korzeń', ['kwiat', 'owoc'], 'Trzyma też roślinę w ziemi.'], ['Co łączy korzeń z liśćmi?', 'łodyga', ['nasiono', 'płatek'], 'U drzewa jest to pień.'],
      ['Z czego wyrasta nowa roślina?', 'z nasiona', ['z kamienia', 'z płatka'], 'Fasola to też nasiono.'], ['Czego roślina potrzebuje do życia?', 'wody i światła', ['cukru i soli', 'ciemności'], 'I jeszcze powietrza.'],
      ['Którą część marchewki jemy najczęściej?', 'korzeń', ['kwiat', 'liść'], 'Tak samo jest z burakiem.'], ['Co rośnie z kwiatu jabłoni?', 'jabłko', ['szyszka', 'żołądź'], 'Ale najpierw musi go odwiedzić pszczoła.'],
      ['Jaki kolor ma większość liści wiosną i latem?', 'zielony', ['niebieski', 'biały'], 'Jesienią wiele z nich żółknie.']
    ],
    opis: 'Siedem pytań o korzeń, łodygę, liście, kwiat i nasiono.',
    jak: 'Przynieś jedną roślinę w doniczce albo pęczek marchewki z nacią. Po każdym pytaniu pokazujcie tę część na prawdziwym okazie.',
    potem: 'Posadźcie fasolę na wacie i co dwa dni rysujcie, co się zmieniło.',
    pytania: 'części rośliny quiz klasa 2, budowa rośliny gra'
  },
  {
    slug: 'drzewa-i-owoce-klasa-2', temat: 'przyroda', dla: ['2', '3'], nazwa: 'Drzewa i ich owoce', tytul: 'Co spadło z drzewa?',
    polecenie: 'Połącz drzewo z tym, co na nim rośnie.',
    pary: [['dąb', 'żołądź'], ['kasztanowiec', 'kasztan'], ['sosna', 'szyszka'], ['jabłoń', 'jabłko'], ['grusza', 'gruszka'], ['leszczyna', 'orzech laskowy'], ['śliwa', 'śliwka'], ['klon', 'noski']],
    opis: 'Osiem par z parku, lasu i sadu. Leszczyna jest właściwie krzewem, ale łatwo ją spotkać na spacerze.',
    jak: 'Jeśli masz w sali żołędzie, kasztany albo szyszki, rozłóż je obok tablicy. Dziecko pokazuje prawdziwy okaz i dopiero odkrywa kartę.',
    potem: 'Na najbliższym spacerze znajdźcie trzy drzewa z gry i zróbcie odcisk kory kredką przez papier.',
    pytania: 'drzewa i ich owoce gra klasa 2, żołądź kasztan szyszka'
  },
  {
    slug: 'uklad-sloneczny-klasa-3', temat: 'przyroda', dla: ['3', '2'], nazwa: 'Układ Słoneczny', tytul: 'Kosmiczny quiz',
    polecenie: 'Wybierz dobrą odpowiedź.',
    quiz: [
      ['Czym jest Słońce?', 'gwiazdą', ['planetą', 'kometą'], 'Najbliższą Ziemi ze wszystkich gwiazd.'], ['Ile planet krąży wokół Słońca?', 'osiem', ['pięć', 'dwanaście'], 'Ziemia jest trzecia od Słońca.'],
      ['Która planeta jest największa?', 'Jowisz', ['Mars', 'Ziemia'], 'W środku zmieściłoby się ponad tysiąc Ziem.'], ['Która planeta jest najbliżej Słońca?', 'Merkury', ['Saturn', 'Neptun'], 'Jest też najmniejsza.'],
      ['Co krąży wokół Ziemi?', 'Księżyc', ['Słońce', 'Mars'], 'Okrąża nas mniej więcej w miesiąc.'], ['Którą planetę nazywamy czerwoną?', 'Marsa', ['Neptuna', 'Urana'], 'Kolor daje jej rdza w skałach.'],
      ['Która planeta słynie z wielkich pierścieni?', 'Saturn', ['Merkury', 'Wenus'], 'Są z lodu i skał.'], ['Dlaczego mamy dzień i noc?', 'bo Ziemia się obraca', ['bo Słońce gaśnie', 'bo są chmury'], 'Pełny obrót trwa dobę.']
    ],
    opis: 'Osiem pytań o planety, Słońce i Księżyc. Po każdym jest jedno zdanie, które dzieci lubią powtarzać w domu.',
    jak: 'Zagrajcie drużynami z nazwami planet. Przy pytaniu o dzień i noc poświećcie latarką na globus.',
    potem: 'Ustawcie na boisku osiem osób w kolejności planet i niech każda powoli okrąży Słońce.',
    pytania: 'układ słoneczny quiz klasa 3, planety gra dla dzieci'
  },
  {
    slug: 'polska-quiz-klasa-3', temat: 'przyroda', dla: ['3', '2'], nazwa: 'Polska: co o niej wiesz', tytul: 'Quiz o Polsce',
    polecenie: 'Wybierz dobrą odpowiedź.',
    quiz: [
      ['Które miasto jest stolicą Polski?', 'Warszawa', ['Kraków', 'Gdańsk'], 'Dawniej stolicą był Kraków.'], ['Jaka rzeka jest najdłuższa w Polsce?', 'Wisła', ['Odra', 'Warta'], 'Płynie od gór aż do morza.'],
      ['Jakie kolory ma flaga Polski?', 'biały i czerwony', ['biały i niebieski', 'żółty i czerwony'], 'Biały jest na górze.'], ['Co jest w godle Polski?', 'biały orzeł', ['czarny niedźwiedź', 'złoty lew'], 'Na głowie ma złotą koronę.'],
      ['Nad jakim morzem leży Polska?', 'nad Bałtyckim', ['nad Czarnym', 'nad Śródziemnym'], 'Mówimy na nie po prostu Bałtyk.'], ['Jak zaczyna się nasz hymn?', 'Jeszcze Polska nie zginęła', ['Sto lat, sto lat', 'Płynie Wisła, płynie'], 'Słuchamy go na stojąco.'],
      ['W jakich górach są Rysy?', 'w Tatrach', ['w Bieszczadach', 'w Sudetach'], 'To najwyższy szczyt w Polsce.']
    ],
    opis: 'Siedem pytań o stolicę, symbole i mapę Polski. Przydaje się przed 11 listopada i 3 maja, ale też na zwykłej lekcji.',
    jak: 'Miej obok mapę. Po każdej odpowiedzi ktoś pokazuje to miejsce albo symbol.',
    potem: 'Dopiszcie trzy pytania o swojej okolicy i zadajcie je innej klasie.',
    pytania: 'quiz o Polsce klasa 3, symbole narodowe gra'
  },
  {
    slug: 'numery-alarmowe-klasa-1', temat: 'przyroda', dla: ['1', '2', '3'], nazwa: 'Numery alarmowe', tytul: 'Gdzie zadzwonisz?',
    polecenie: 'Wybierz dobrą odpowiedź.',
    quiz: [
      ['Który numer działa w całej Unii Europejskiej?', '112', ['123', '100'], 'Zadzwonisz za darmo z każdego telefonu.'], ['Jaki numer ma straż pożarna?', '998', ['997', '999'], 'Strażacy pomagają też po burzach.'],
      ['Jaki numer ma policja?', '997', ['998', '999'], 'Możesz też zadzwonić pod 112.'], ['Jaki numer ma pogotowie ratunkowe?', '999', ['997', '998'], 'Karetka jedzie do chorych i rannych.'],
      ['Co mówisz na początku rozmowy?', 'co się stało i gdzie', ['co jadłeś', 'jaką masz ocenę'], 'Adres jest najważniejszy.'], ['Kiedy można się rozłączyć?', 'gdy pozwoli ratownik', ['od razu', 'po trzech słowach'], 'Może mieć jeszcze pytania.'],
      ['Czy wolno dzwonić dla żartu?', 'nie, nigdy', ['tak, raz', 'tak, w niedzielę'], 'Ktoś inny może wtedy nie dostać pomocy.']
    ],
    opis: 'Siedem pytań: cztery numery i trzy zasady rozmowy z dyspozytorem.',
    jak: 'Po quizie odegrajcie rozmowę na niby. Jedna osoba jest dyspozytorem, druga mówi, co się stało, gdzie i jak się nazywa.',
    potem: 'Każdy uczy się na pamięć swojego adresu i imienia oraz numeru telefonu jednego dorosłego.',
    pytania: 'numery alarmowe gra klasa 1, 112 998 999 997 quiz'
  },
  // ---------- angielski ----------
  {
    slug: 'rodzina-po-angielsku', temat: 'angielski', dla: ['2', '1', '3'], nazwa: 'Rodzina po angielsku', tytul: 'My family',
    polecenie: 'Połącz angielskie słowo z polskim.',
    pary: [['mother', 'mama'], ['father', 'tata'], ['sister', 'siostra'], ['brother', 'brat'], ['grandmother', 'babcia'], ['grandfather', 'dziadek'], ['aunt', 'ciocia'], ['uncle', 'wujek']],
    opis: 'Osiem słów o rodzinie. Pasuje też na Dzień Babci i Dziadka.',
    jak: 'Dopowiedz krótsze formy, które dzieci usłyszą w bajkach: mum, dad, grandma, grandpa.',
    potem: 'Pokażcie rysunek rodziny i przedstawcie dwie osoby: “This is my grandma”.',
    pytania: 'family game, rodzina po angielsku klasa 2'
  },
  {
    slug: 'kolory-po-angielsku', temat: 'angielski', dla: ['1', '2'], nazwa: 'Kolory po angielsku', tytul: 'Colours',
    polecenie: 'Połącz serce z nazwą jego koloru.',
    pary: [['❤️', 'red'], ['💛', 'yellow'], ['💚', 'green'], ['💙', 'blue'], ['💜', 'purple'], ['🖤', 'black']],
    opis: 'Sześć kolorowych serc i sześć angielskich słów, bez polskich podpisów.',
    jak: 'Po każdej parze klasa szuka w sali czegoś w tym kolorze i mówi: “It is red”.',
    potem: '“Touch something blue!”. Kto pierwszy dotknie, podaje następny kolor.',
    pytania: 'colours game, kolory po angielsku klasa 1'
  },
  {
    slug: 'liczby-po-angielsku', temat: 'angielski', dla: ['2', '1', '3'], nazwa: 'Liczby po angielsku', tytul: 'Numbers',
    polecenie: 'Połącz liczbę z angielską nazwą.',
    pary: [['3', 'three'], ['5', 'five'], ['8', 'eight'], ['11', 'eleven'], ['12', 'twelve'], ['13', 'thirteen'], ['15', 'fifteen'], ['20', 'twenty']],
    opis: 'Osiem liczb do 20, w tym te, które najtrudniej zapamiętać: eleven, twelve, thirteen i fifteen.',
    jak: 'Zestawcie obok siebie three i thirteen oraz five i fifteen. Dzieci same zauważą końcówkę „teen”.',
    potem: 'Liczenie po kolei w kole. Kto trafi na liczbę z piątką, mówi „buzz” zamiast niej.',
    pytania: 'numbers game, liczby po angielsku do 20'
  },
  {
    slug: 'jedzenie-po-angielsku', temat: 'angielski', dla: ['2', '1', '3'], nazwa: 'Jedzenie po angielsku', tytul: 'Food',
    polecenie: 'Połącz obrazek z angielskim słowem.',
    pary: [['🍎', 'apple'], ['🍌', 'banana'], ['🍞', 'bread'], ['🧀', 'cheese'], ['🥚', 'egg'], ['🍰', 'cake'], ['🍓', 'strawberry'], ['🥕', 'carrot']],
    opis: 'Osiem rzeczy do jedzenia z obrazkami, od śniadania po deser.',
    jak: 'Każda para to jedno zdanie: “I like cheese” albo “I don’t like cheese”. Klasa głosuje kciukami.',
    potem: 'Zaprojektujcie menu po angielsku: jedno danie i jeden deser.',
    pytania: 'food game, jedzenie po angielsku klasa 2'
  },
  {
    slug: 'przybory-szkolne-po-angielsku', temat: 'angielski', dla: ['1', '2', '3'], nazwa: 'W klasie po angielsku', tytul: 'In the classroom',
    polecenie: 'Połącz obrazek z angielskim słowem.',
    pary: [['✏️', 'pencil'], ['🖊️', 'pen'], ['📖', 'book'], ['✂️', 'scissors'], ['📏', 'ruler'], ['🎒', 'schoolbag'], ['⏰', 'clock'], ['🚪', 'door']],
    opis: 'Osiem rzeczy, które są w każdej klasie.',
    jak: 'Zanim ktoś odkryje kartę, niech pokaże prawdziwy przedmiot. “Show me a ruler!” działa lepiej niż tłumaczenie.',
    potem: 'Schowaj jeden przedmiot z ławki i zapytaj: “What is missing?”.',
    pytania: 'classroom objects game, przybory szkolne po angielsku'
  },
  {
    slug: 'emocje-po-angielsku', temat: 'angielski', dla: ['2', '3', '1'], nazwa: 'Emocje po angielsku', tytul: 'Feelings',
    polecenie: 'Połącz minę z angielskim słowem.',
    pary: [['😀', 'happy'], ['😢', 'sad'], ['😡', 'angry'], ['😱', 'scared'], ['😴', 'sleepy'], ['😮', 'surprised']],
    opis: 'Sześć min i sześć słów, którymi można odpowiedzieć na “How are you?” ciekawiej niż “I’m fine”.',
    jak: 'Dziecko, które znajdzie parę, robi tę minę, a klasa woła: “You are angry!”.',
    potem: 'Na powitanie każdy mówi, jak się dziś czuje: “I’m sleepy”.',
    pytania: 'feelings game, emocje po angielsku klasa 2'
  },
  // ---------- przedszkole ----------
  {
    slug: 'owoce-i-warzywa-przedszkole', temat: 'przedszkole', dla: ['przedszkole', '1'], nieczytaja: true, nazwa: 'Owoce i warzywa', tytul: 'Owoc czy warzywo?',
    polecenie: 'Przeciągnij obrazek do dobrego koszyka.',
    kosze: { '🍎 owoce': ['🍐 gruszka', '🍌 banan', '🍇 winogrona', '🍓 truskawka'], '🥕 warzywa': ['🥔 ziemniak', '🥦 brokuł', '🥒 ogórek', '🍆 bakłażan'] },
    opis: 'Osiem obrazków i dwa koszyki, tak jak na targu: owoce osobno, warzywa osobno.',
    jak: 'Przy każdym obrazku zapytaj, kto to jadł i jak smakuje: słodko, kwaśno, a może chrupie?',
    potem: 'Kolorowa sałatka na niby: każde dziecko wrzuca do miski jeden produkt i mówi, jaki ma kolor.',
    pytania: 'owoce i warzywa gra przedszkole, sortowanie na tablicę'
  },
  {
    slug: 'wies-czy-las-przedszkole', temat: 'przedszkole', dla: ['przedszkole', '1'], nieczytaja: true, nazwa: 'Zwierzęta ze wsi i z lasu', tytul: 'Wieś czy las?',
    polecenie: 'Zaprowadź zwierzę do jego domu.',
    kosze: { '🏡 wieś': ['🐄 krowa', '🐷 świnka', '🐔 kura', '🐑 owca'], '🌲 las': ['🦊 lis', '🐻 niedźwiedź', '🐿️ wiewiórka', '🦉 sowa'] },
    opis: 'Osiem zwierząt do zaprowadzenia do domu: na wiejskie podwórko albo do lasu.',
    jak: 'Dziecko przeciąga obrazek i naśladuje głos albo ruch zwierzęcia. Przy lisie dopytaj, po co czasem zagląda do kurnika.',
    potem: 'Podzielcie salę na las i wieś. Na hasło z nazwą zwierzęcia wszyscy biegną w dobrą stronę.',
    pytania: 'zwierzęta wiejskie i leśne gra przedszkole'
  },
  {
    slug: 'pojazdy-przedszkole', temat: 'przedszkole', dla: ['przedszkole', '1'], nieczytaja: true, nazwa: 'Pojazdy: ziemia, woda, powietrze', tytul: 'Ziemia, woda, powietrze',
    polecenie: 'Przeciągnij pojazd tam, gdzie się porusza.',
    kosze: { '🛣️ ziemia': ['🚗 auto', '🚲 rower', '🚌 autobus'], '🌊 woda': ['⛵ żaglówka', '🚢 statek', '🛶 kajak'], '☁️ powietrze': ['✈️ samolot', '🚁 helikopter', '🚀 rakieta'] },
    opis: 'Dziewięć pojazdów i trzy drogi: po ziemi, po wodzie i w powietrzu.',
    jak: 'Zapytaj, kto czym już jechał, pływał albo leciał. Dziecko naśladuje dźwięk pojazdu i przeciąga obrazek.',
    potem: 'Zabawa ruchowa z trzema hasłami: ziemia, woda, powietrze. Na każde dzieci poruszają się inaczej.',
    pytania: 'pojazdy gra przedszkole, środki transportu sortowanie'
  },
  {
    slug: 'kolory-przedszkole', temat: 'przedszkole', dla: ['przedszkole'], nieczytaja: true, nazwa: 'Kolory: czerwone czy żółte', tytul: 'Czerwone czy żółte?',
    polecenie: 'Przeciągnij obrazek do jego koloru.',
    kosze: { '❤️ czerwone': ['🍓 truskawka', '🍅 pomidor', '🍒 wiśnie', '🚒 wóz strażacki'], '💛 żółte': ['🍌 banan', '🍋 cytryna', '⭐ gwiazdka', '🌻 słonecznik'] },
    opis: 'Osiem obrazków i dwa kolory. Spokojna gra dla trzylatków i czterolatków.',
    jak: 'Nazywajcie całe wyrażenie: „żółty banan”, „czerwony pomidor”. Kto przeciągnie obrazek, szuka w sali czegoś w tym samym kolorze.',
    potem: 'Rozsypcie klocki i posprzątajcie je kolorami do dwóch pudełek.',
    pytania: 'kolory gra przedszkole, sortowanie kolorów trzylatki'
  },
  {
    slug: 'liczenie-do-6-przedszkole', temat: 'przedszkole', dla: ['przedszkole', '1'], nazwa: 'Liczenie do 6', tytul: 'Ile ich jest?',
    polecenie: 'Policz obrazki i dotknij dobrej liczby.',
    quiz: [
      ['Ile jest jabłek? 🍎🍎', '2', ['1', '3'], 'Jeden, dwa.'], ['Ile jest kotów? 🐱🐱🐱', '3', ['2', '4'], 'Jeden, dwa, trzy.'],
      ['Ile jest słońc? ☀️', '1', ['2', '3'], 'Jest tylko jedno.'], ['Ile jest ryb? 🐟🐟🐟🐟🐟', '5', ['4', '6'], 'Tyle, ile palców u jednej ręki.'],
      ['Ile jest kwiatów? 🌷🌷🌷🌷', '4', ['3', '5'], 'Dwa i jeszcze dwa.'], ['Ile jest gwiazdek? ⭐⭐⭐⭐⭐⭐', '6', ['5', '4'], 'Trzy i jeszcze trzy.']
    ],
    opis: 'Sześć krótkich pytań do liczenia na głos. Cyfry są duże, a pytanie może przeczytać głos z tablicy.',
    jak: 'Dziecko dotyka kolejno obrazków i liczy, a grupa liczy razem z nim. Ostatnia liczba mówi, ile ich jest.',
    potem: 'Rzut kostką: ile oczek, tyle podskoków.',
    pytania: 'liczenie do 6 gra przedszkole, liczenie obrazków pięciolatki'
  }
];
