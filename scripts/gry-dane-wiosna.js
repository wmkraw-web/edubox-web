'use strict';
// Biblioteka gier, część 4: walentynki, wiosna, Wielkanoc i dalsze gry przedmiotowe. Zapis i zasady: gry-dane.js.

module.exports = [
  // ---------- walentynki ----------
  {
    slug: 'walentynki-memory-przedszkole', temat: 'okazje', dla: ['przedszkole', '1'], nieczytaja: true, nazwa: 'Walentynki: memory', tytul: 'Walentynkowe pary',
    polecenie: 'Znajdź dwa takie same obrazki.',
    pary: [['💌 list', '💌 list'], ['🌹 róża', '🌹 róża'], ['🍫 czekolada', '🍫 czekolada'], ['🎈 balon', '🎈 balon'], ['❤️ serce', '❤️ serce'], ['🍬 cukierek', '🍬 cukierek']],
    opis: 'Sześć par obrazków na 14 lutego. Spokojna gra o tym, że lubimy się nawzajem.',
    jak: 'Dziecko, które znajdzie parę, mówi coś miłego wybranej osobie z grupy. Dla najmłodszych włącz karty odkryte.',
    potem: 'Każdy rysuje serce dla osoby wylosowanej z koszyka, żeby nikt nie został bez walentynki.',
    pytania: 'walentynki gra przedszkole, memory walentynkowe na tablicę'
  },
  {
    slug: 'mile-slowa-klasa-1', temat: 'okazje', dla: ['1', '2', '3'], nazwa: 'Miłe i przykre słowa', tytul: 'Jakie to słowa?',
    polecenie: 'Przeczytaj i zdecyduj, czy to miłe, czy przykre słowa.',
    kosze: { '❤️ miłe': ['Lubię cię', 'Dziękuję', 'Pomogę ci', 'Świetny pomysł'], '💔 przykre': ['Nic nie umiesz', 'Nikt cię nie lubi', 'Ale z ciebie beksa', 'Nie baw się z nami'] },
    opis: 'Osiem krótkich zdań do rozdzielenia. Gra na walentynki, na Dzień Życzliwości i na trudniejszy dzień w klasie.',
    jak: 'Przy przykrych słowach zapytaj, jak czuje się ktoś, kto je słyszy, i co można powiedzieć zamiast nich.',
    potem: 'Każdy pisze na kartce jedno miłe zdanie. Zbierzcie je w słoiku i losujcie po jednym na początek dnia.',
    pytania: 'miłe słowa gra klasa 1, życzliwość lekcja wychowawcza'
  },
  // ---------- wiosna ----------
  {
    slug: 'oznaki-wiosny-klasa-1', temat: 'wiosna', dla: ['1', '2', '3'], nazwa: 'Oznaki wiosny', tytul: 'Idzie wiosna!',
    polecenie: 'Wybierz dobrą odpowiedź.',
    quiz: [
      ['Który kwiat wychyla się spod śniegu?', 'przebiśnieg', ['słonecznik', 'mak'], 'Jego nazwa sama o tym mówi.'], ['Jaki ptak wraca i buduje gniazdo na słupie?', 'bocian', ['wróbel', 'sowa'], 'Zimę spędził w Afryce.'],
      ['Jak nazywa się kukła żegnająca zimę?', 'Marzanna', ['Calineczka', 'Babajaga'], 'To bardzo stary zwyczaj.'], ['Kiedy zaczyna się wiosna w kalendarzu?', '21 marca', ['1 stycznia', '23 września'], 'Tego dnia bywa też Dzień Wagarowicza.'],
      ['Na którym drzewie szukamy bazi?', 'na wierzbie', ['na świerku', 'na sośnie'], 'Są szare i miękkie jak futerko.'], ['Co wyrasta wiosną z pąków na drzewach?', 'liście i kwiaty', ['korzenie', 'grzyby'], 'Pąki czekały na to całą zimę.'],
      ['Jak nazywają się jajeczka żaby?', 'skrzek', ['gniazdo', 'kokon'], 'Wyklują się z nich kijanki.']
    ],
    opis: 'Siedem pytań o kwiaty, ptaki i zwyczaje na przełom zimy i wiosny.',
    jak: 'Zagrajcie przed wiosennym spacerem. Po quizie zróbcie listę rzeczy, których będziecie szukać na dworze.',
    potem: 'Wstawcie do wazonu gałązkę z pąkami i codziennie rysujcie, co się zmienia.',
    pytania: 'oznaki wiosny quiz klasa 1, pierwszy dzień wiosny gra'
  },
  {
    slug: 'wielkanoc-memory-przedszkole', temat: 'wiosna', dla: ['przedszkole', '1'], nieczytaja: true, nazwa: 'Wielkanoc: memory', tytul: 'Wielkanocne pary',
    polecenie: 'Znajdź dwa takie same obrazki.',
    pary: [['🥚 jajko', '🥚 jajko'], ['🐰 zajączek', '🐰 zajączek'], ['🐑 baranek', '🐑 baranek'], ['🐣 kurczątko', '🐣 kurczątko'], ['🌷 tulipan', '🌷 tulipan'], ['🍞 chleb', '🍞 chleb']],
    opis: 'Sześć par obrazków związanych z Wielkanocą, ze zwierzętami i rzeczami z koszyczka.',
    jak: 'Po każdej parze zapytaj, czy tę rzecz wkładamy do koszyczka, czy spotykamy ją na podwórku.',
    potem: 'Schowaj w sali papierowe jajka i zróbcie poszukiwania na „ciepło, zimno”.',
    pytania: 'wielkanoc gra przedszkole, memory wielkanocne na tablicę'
  },
  {
    slug: 'wielkanoc-quiz-klasa-2', temat: 'wiosna', dla: ['2', '1', '3'], nazwa: 'Wielkanoc: quiz o zwyczajach', tytul: 'Wielkanocny quiz',
    polecenie: 'Wybierz dobrą odpowiedź.',
    quiz: [
      ['Jak nazywamy ozdobione jajko wielkanocne?', 'pisanka', ['bombka', 'piernik'], 'Dawniej wzory pisano na nim woskiem.'], ['Kiedy święcimy pokarmy w koszyczku?', 'w Wielką Sobotę', ['w tłusty czwartek', 'w Wigilię'], 'Dzień przed Wielkanocą.'],
      ['W jaki dzień tygodnia wypada Wielkanoc?', 'w niedzielę', ['w środę', 'w piątek'], 'Co roku ma jednak inną datę.'], ['Co robimy w śmigus-dyngus?', 'oblewamy się wodą', ['ubieramy choinkę', 'puszczamy latawce'], 'To poniedziałek po Wielkanocy.'],
      ['Jakie zwierzątko z cukru wkładamy do koszyczka?', 'baranka', ['słonika', 'kotka'], 'Bywa też z masła albo z ciasta.'], ['Co niesiemy w Niedzielę Palmową?', 'palmy', ['lampiony', 'dynie'], 'Robi się je z bazi i kolorowych kwiatów.'],
      ['Co często siejemy na wacie przed Wielkanocą?', 'rzeżuchę', ['ziemniaki', 'dynię'], 'Wyrasta w kilka dni.']
    ],
    opis: 'Siedem pytań o pisanki, koszyczek, palmy i śmigus-dyngus.',
    jak: 'Zacznij od pytania, kto maluje w domu pisanki i jakim sposobem. W wielu domach jest inaczej i każda opowieść pasuje.',
    potem: 'Posiejcie rzeżuchę i mierzcie ją linijką co dwa dni.',
    pytania: 'wielkanoc quiz klasa 2, zwyczaje wielkanocne gra na tablicę'
  },
  {
    slug: 'wiosenna-ortografia-klasa-3', temat: 'wiosna', dla: ['3', '2'], nazwa: 'Wiosenna ortografia: rz czy ż', tytul: 'Wiosenne rz i ż',
    polecenie: 'Zdecyduj, czego brakuje w wyrazie.',
    kosze: { 'rz': ['b_oza', 'wie_ba', 'ma_ec', 'b_eg', 'po_eczka'], 'ż': ['_onkil', '_uk', '_uraw', '_ółty', 'je_yna'] },
    opis: 'Dziesięć słów z wiosennego spaceru: od brzozy nad brzegiem po żuka i żurawia.',
    jak: 'Dziecko czyta całe słowo i dopiero wtedy wybiera kosz. Przy „brzoza” i „brzeg” przypomnijcie regułę o rz po spółgłosce b.',
    potem: 'Ułóżcie jedno zdanie, w którym zmieszczą się co najmniej trzy słowa z gry.',
    pytania: 'rz czy ż gra klasa 3, ortografia wiosna na tablicę'
  },
  {
    slug: 'dzien-ziemi-klasa-1', temat: 'wiosna', dla: ['1', '2', '3'], nazwa: 'Dzień Ziemi: co pomaga, co szkodzi', tytul: 'Dbamy o Ziemię',
    polecenie: 'Zdecyduj, czy to pomaga Ziemi, czy szkodzi.',
    kosze: { '🌍 pomaga': ['sadzenie drzew', 'gaszenie światła', 'zakręcanie kranu', 'torba z materiału'], '⛔ szkodzi': ['śmieci w lesie', 'łamanie gałęzi', 'palenie plastiku', 'niedokręcony kran'] },
    opis: 'Osiem codziennych sytuacji na Dzień Ziemi, który wypada 22 kwietnia.',
    jak: 'Przy każdej karcie pytajcie „dlaczego?”. Przy tych, które szkodzą, klasa wymyśla lepszy pomysł.',
    potem: 'Wybierzcie jedną rzecz z kosza „pomaga” i róbcie ją przez cały tydzień w klasie.',
    pytania: 'dzień ziemi gra klasa 1, ekologia sortowanie na tablicę'
  },
  // ---------- matematyka ----------
  {
    slug: 'porownywanie-liczb-klasa-1', temat: 'matematyka', dla: ['1'], nazwa: 'Mniej czy więcej niż 10', tytul: 'Mniej czy więcej?',
    polecenie: 'Porównaj liczbę z dziesiątką i przeciągnij ją do kosza.',
    kosze: { 'mniej niż 10': ['3', '9', '5', '7', '0'], 'więcej niż 10': ['11', '15', '18', '13', '20'] },
    opis: 'Dziesięć liczb do porównania z dziesiątką. Dobra gra na początek nauki o liczbach do 20.',
    jak: 'Zacznijcie od 9 i 11, sąsiadów dziesiątki. Dziecko mówi całe zdanie: „dziewięć to mniej niż dziesięć”.',
    potem: 'Nauczyciel mówi liczbę. Gdy jest większa od 10, dzieci wstają, gdy mniejsza, kucają.',
    pytania: 'porównywanie liczb gra klasa 1, mniejsze większe'
  },
  {
    slug: 'pieniadze-klasa-2', temat: 'matematyka', dla: ['2', '1', '3'], nazwa: 'Pieniądze: ile to razem', tytul: 'Ile tu złotych?',
    polecenie: 'Połącz monety i banknoty z sumą.',
    pary: [['2 zł i 2 zł', '4 zł'], ['5 zł i 2 zł', '7 zł'], ['5 zł i 1 zł', '6 zł'], ['5 zł i 5 zł', '10 zł'], ['10 zł i 5 zł', '15 zł'], ['10 zł i 2 zł', '12 zł'], ['20 zł i 10 zł', '30 zł'], ['50 zł i 20 zł', '70 zł']],
    opis: 'Osiem par z prawdziwymi nominałami, od monet po banknot 50 zł.',
    jak: 'Rozłóż na ławce monety i niech dziecko położy tę samą kwotę. Zapytaj, czy da się ją ułożyć jeszcze inaczej.',
    potem: 'Sklepik w klasie: każda rzecz ma cenę do 20 zł, a kupujący płaci odliczoną kwotą.',
    pytania: 'pieniądze gra klasa 2, obliczenia pieniężne na tablicę'
  },
  {
    slug: 'mnozenie-przez-3-i-4-klasa-3', temat: 'matematyka', dla: ['3', '2'], nazwa: 'Mnożenie przez 3 i 4', tytul: 'Razy trzy, razy cztery',
    polecenie: 'Połącz działanie z wynikiem.',
    pary: [['3 · 3', '9'], ['3 · 6', '18'], ['3 · 7', '21'], ['3 · 9', '27'], ['4 · 4', '16'], ['4 · 6', '24'], ['4 · 8', '32'], ['4 · 9', '36']],
    opis: 'Osiem działań, czyli środkowy krok między łatwą a trudną częścią tabliczki.',
    jak: 'Podpowiedz sposób: razy cztery to dwa razy po dwa. Żeby policzyć 4 · 8, podwajamy 8 i jeszcze raz podwajamy.',
    potem: 'Liczcie po kolei, a przy każdej liczbie z tabliczki trzech ktoś klaszcze zamiast mówić.',
    pytania: 'mnożenie przez 3 i 4 gra, tabliczka mnożenia klasa 3'
  },
  {
    slug: 'trudna-tabliczka-klasa-3', temat: 'matematyka', dla: ['3'], nazwa: 'Trudna tabliczka: od 6 do 9', tytul: 'Tabliczka dla odważnych',
    polecenie: 'Połącz działanie z wynikiem.',
    pary: [['6 · 7', '42'], ['6 · 8', '48'], ['6 · 9', '54'], ['7 · 7', '49'], ['7 · 8', '56'], ['7 · 9', '63'], ['8 · 8', '64'], ['8 · 9', '72']],
    opis: 'Osiem działań, które najdłużej wchodzą do głowy. Wyniki 48 i 49 oraz 63 i 64 są tu obok siebie specjalnie.',
    jak: 'Na początek karty odkryte i bez pośpiechu. Do 7 · 8 przyda się wierszyk z cyframi po kolei: 5, 6, 7, 8, bo 56 to 7 razy 8.',
    potem: 'Każdy wybiera jedno działanie, które mu uciekało, i nosi je dziś na karteczce.',
    pytania: 'trudna tabliczka mnożenia gra, mnożenie 6 7 8 9 klasa 3'
  },
  {
    slug: 'godziny-po-poludniu-klasa-3', temat: 'matematyka', dla: ['3', '2'], nazwa: 'Godziny po południu i wieczorem', tytul: 'Która to godzina?',
    polecenie: 'Połącz zapis na zegarze z nazwą.',
    pary: [['12:00', 'południe'], ['13:00', 'pierwsza po południu'], ['15:00', 'trzecia po południu'], ['17:00', 'piąta po południu'], ['20:00', 'ósma wieczorem'], ['22:00', 'dziesiąta wieczorem'], ['0:00', 'północ']],
    opis: 'Siedem godzin z rozkładu jazdy i programu telewizyjnego, czyli zegar 24-godzinny w praktyce.',
    jak: 'Podaj sposób: od godziny po południu odejmij 12. Dziecko liczy na głos: 17 odjąć 12 to 5, więc piąta.',
    potem: 'Zapiszcie plan popołudnia na dwa sposoby: cyframi i słowami.',
    pytania: 'zegar 24 godzinny gra klasa 3, godziny po południu'
  },
  {
    slug: 'obwody-figur-klasa-3', temat: 'matematyka', dla: ['3'], nazwa: 'Obwody figur', tytul: 'Policz obwód',
    polecenie: 'Policz i wybierz dobrą odpowiedź.',
    quiz: [
      ['Co to jest obwód?', 'suma długości boków', ['liczba boków', 'najdłuższy bok'], 'To droga dookoła figury.'], ['Kwadrat ma bok 5 cm. Jaki ma obwód?', '20 cm', ['10 cm', '25 cm'], 'Cztery boki po 5 cm.'],
      ['Prostokąt ma boki 4 cm i 2 cm. Jaki ma obwód?', '12 cm', ['6 cm', '8 cm'], 'Każdy bok występuje dwa razy.'], ['Trójkąt ma boki 3 cm, 4 cm i 5 cm. Jaki ma obwód?', '12 cm', ['11 cm', '60 cm'], 'Wystarczy dodać trzy liczby.'],
      ['Kwadrat ma obwód 12 cm. Jaki ma bok?', '3 cm', ['4 cm', '6 cm'], 'Dzielimy na cztery równe boki.'], ['Prostokąt ma boki 6 cm i 3 cm. Jaki ma obwód?', '18 cm', ['9 cm', '15 cm'], 'To dwa razy po 9 cm.'],
      ['Ogródek ma 10 m długości i 5 m szerokości. Ile metrów płotu potrzeba dookoła?', '30 m', ['15 m', '50 m'], 'Płot stoi z czterech stron.']
    ],
    opis: 'Siedem zadań od wyjaśnienia słowa „obwód” po płot wokół ogródka.',
    jak: 'Przy każdym zadaniu ktoś rysuje figurę na kartce i podpisuje wszystkie boki. Najczęstszy błąd to dodanie tylko dwóch.',
    potem: 'Zmierzcie obwód okładki zeszytu i blatu ławki.',
    pytania: 'obwód prostokąta i kwadratu quiz klasa 3'
  },
  {
    slug: 'zadania-z-trescia-klasa-3', temat: 'matematyka', dla: ['3'], nazwa: 'Zadania z treścią na mnożenie i dzielenie', tytul: 'Pomyśl i policz',
    polecenie: 'Przeczytaj zadanie i wybierz wynik.',
    quiz: [
      ['W 4 pudełkach jest po 6 pączków. Ile jest pączków?', '24', ['10', '20'], 'Cztery razy po sześć.'], ['28 uczniów stanęło w 4 równych grupach. Ile osób jest w grupie?', '7', ['24', '8'], 'Bo cztery razy siedem to 28.'],
      ['Książka ma 90 stron. Ala przeczytała 35. Ile jej zostało?', '55', ['65', '45'], 'Sprawdź: 55 i 35 to 90.'], ['Bilet kosztuje 8 zł. Ile kosztuje 5 biletów?', '40 zł', ['13 zł', '45 zł'], 'Pięć razy po 8 zł.'],
      ['Kuba ma 6 lat. Siostra jest dwa razy starsza. Ile ma lat?', '12', ['8', '3'], 'Dwa razy, a nie o dwa.'], ['Film zaczął się o 16:00 i trwał 2 godziny. Kiedy się skończył?', '18:00', ['17:00', '14:00'], 'To szósta wieczorem.'],
      ['Metr sznurka dzielimy na 4 równe części. Ile ma jedna?', '25 cm', ['40 cm', '4 cm'], 'Bo metr to 100 cm.'], ['Kupujesz 3 soki po 5 zł i płacisz 20 zł. Ile dostaniesz reszty?', '5 zł', ['15 zł', '12 zł'], 'Soki kosztują 15 zł.']
    ],
    opis: 'Osiem krótkich zadań. Ostatnie wymaga dwóch działań, a w jednym trzeba odróżnić „dwa razy” od „o dwa”.',
    jak: 'Umówcie się, że najpierw ktoś mówi, jakie działanie wybiera, a dopiero potem liczycie.',
    potem: 'Zamieńcie jedno zadanie tak, żeby wynik wyszedł dwa razy większy.',
    pytania: 'zadania z treścią klasa 3 quiz, mnożenie i dzielenie'
  },
  // ---------- polski ----------
  {
    slug: 's-czy-si-klasa-2', temat: 'polski', dla: ['2', '1', '3'], nazwa: 'Ś czy si', tytul: 'Ś czy si?',
    polecenie: 'Zdecyduj, czego brakuje w wyrazie.',
    kosze: { 'ś': ['_roda', '_limak', '_wiat', 'ko_ć', 'go_ć'], 'si': ['_ostra', '_edem', '_ano', '_odło', '_eć'] },
    opis: 'Dziesięć wyrazów na zmiękczenia: pięć z kreską i pięć z literą i.',
    jak: 'Dziecko mówi wyraz powoli i słucha, co jest dalej. Przed samogłoską piszemy si, przed spółgłoską ś.',
    potem: 'Poszukajcie w czytance po trzy słowa do każdego kosza.',
    pytania: 'ś czy si gra klasa 2, zmiękczenia na tablicę'
  },
  {
    slug: 'rz-po-spolgloskach-klasa-3', temat: 'polski', dla: ['3'], nazwa: 'Rz po spółgłosce i wyjątki z sz', tytul: 'Rz czy sz?',
    polecenie: 'Zdecyduj, czego brakuje w wyrazie.',
    kosze: { 'rz': ['p_yroda', 't_y', 'k_ew', 'b_uch', 'd_wi'], 'sz': ['p_czoła', 'p_enica', 'k_tałt', 'w_ystko', 'zaw_e'] },
    opis: 'Dziesięć wyrazów: pięć zgodnych z regułą o rz po spółgłosce i pięć słynnych wyjątków.',
    jak: 'Najpierw zagrajcie bez podpowiedzi. Potem przeczytajcie kosz z sz i powiedzcie razem: to wyjątki, te słowa trzeba pamiętać.',
    potem: 'Narysujcie wyjątki na jednym obrazku: pszczoła nad pszenicą, a wszystko w kształcie serca.',
    pytania: 'rz po spółgłoskach wyjątki gra klasa 3, ortografia rz sz'
  },
  {
    slug: 'alfabet-klasa-2', temat: 'polski', dla: ['2', '3'], nazwa: 'Alfabet i słownik', tytul: 'Po kolei, jak w słowniku',
    polecenie: 'Wybierz dobrą odpowiedź.',
    quiz: [
      ['Jaka litera jest pierwsza w alfabecie?', 'a', ['ą', 'b'], 'Zaraz po niej stoi ą.'], ['Jaka litera kończy polski alfabet?', 'ż', ['z', 'ź'], 'Kolejność to z, ź, ż.'],
      ['Jaka litera jest zaraz po h?', 'i', ['g', 'j'], 'Kolejność to g, h, i, j.'], ['Jaka litera jest zaraz po r?', 's', ['p', 't'], 'Kolejność to p, r, s.'],
      ['Które słowo jest w słowniku pierwsze?', 'arbuz', ['banan', 'cytryna'], 'Zaczyna się na a.'], ['Które słowo jest w słowniku ostatnie?', 'zegar', ['lampa', 'okno'], 'Litera z jest blisko końca.'],
      ['Dwa słowa zaczynają się tak samo. Co sprawdzasz?', 'drugą literę', ['ostatnią literę', 'długość słowa'], 'A jeśli i ona jest taka sama, to trzecią.'], ['Które słowo jest w słowniku pierwsze? Uwaga, są podobne!', 'kot', ['koza', 'kula'], 'Litera t stoi przed z.']
    ],
    opis: 'Osiem pytań o kolejność liter i szukanie słów w słowniku. Ostatnie słowa różnią się dopiero trzecią literą.',
    jak: 'Miej pod ręką prawdziwy słownik ortograficzny. Po quizie dzieci szukają w nim słowa „kot”.',
    potem: 'Ustawcie się w kolejności alfabetycznej imion, bez podpowiadania.',
    pytania: 'alfabet gra klasa 2, kolejność alfabetyczna quiz'
  },
  {
    slug: 'ten-ta-to-klasa-3', temat: 'polski', dla: ['3', '2'], nazwa: 'Ten, ta, to: rodzaje rzeczownika', tytul: 'Ten, ta czy to?',
    polecenie: 'Dopasuj rzeczownik do słowa na koszu.',
    kosze: { 'ten': ['stół', 'rower', 'zeszyt', 'niedźwiedź'], 'ta': ['lampa', 'noc', 'książka', 'kość'], 'to': ['okno', 'dziecko', 'imię', 'słońce'] },
    opis: 'Dwanaście rzeczowników. „Noc” i „kość” nie kończą się na a, więc trzeba posłuchać, a nie patrzeć na końcówkę.',
    jak: 'Dziecko mówi na głos „ten noc, ta noc, to noc” i wybiera to, co brzmi dobrze. Nazwy rodzajów dopowiedz na końcu.',
    potem: 'Każdy szuka w piórniku po jednej rzeczy na „ten”, „ta” i „to”.',
    pytania: 'rodzaje rzeczownika gra klasa 3, ten ta to'
  },
  {
    slug: 'basnie-klasa-2', temat: 'polski', dla: ['2', '1', '3'], nazwa: 'Znane baśnie', tytul: 'Z jakiej to baśni?',
    polecenie: 'Połącz bohatera z rzeczą z jego baśni.',
    pary: [['Kopciuszek', 'pantofelek'], ['Czerwony Kapturek', 'koszyk dla babci'], ['Jaś i Małgosia', 'chatka z piernika'], ['Śpiąca Królewna', 'wrzeciono'], ['Królewna Śnieżka', 'zatrute jabłko'], ['Calineczka', 'łupina orzecha'], ['Kot w butach', 'buty'], ['Brzydkie kaczątko', 'łabędzie pióra']],
    opis: 'Osiem baśni, które dzieci znają z domu i ze szkoły. Każda ma swój jeden przedmiot.',
    jak: 'Po każdej parze ktoś opowiada tę baśń w dwóch zdaniach. Reszta sprawdza, czy niczego nie pomylił.',
    potem: 'Narysujcie przedmiot z innej bajki, a klasa niech zgadnie, z której.',
    pytania: 'baśnie gra klasa 2, bohaterowie bajek na tablicę'
  },
  // ---------- świat ----------
  {
    slug: 'zawody-klasa-1', temat: 'przyroda', dla: ['1', '2'], nazwa: 'Zawody i narzędzia', tytul: 'Komu to potrzebne?',
    polecenie: 'Połącz zawód z tym, co jest w nim potrzebne.',
    pary: [['strażak', 'wóz strażacki'], ['lekarz', 'stetoskop'], ['fryzjer', 'nożyczki'], ['listonosz', 'torba z listami'], ['malarz', 'pędzel'], ['kucharz', 'patelnia'], ['rolnik', 'traktor'], ['krawiec', 'igła i nitka']],
    opis: 'Osiem zawodów, z którymi dzieci stykają się na co dzień.',
    jak: 'Przy każdym zawodzie dopowiedzcie żeńską nazwę: lekarka, fryzjerka, listonoszka. Kto zna kogoś, kto tak pracuje?',
    potem: 'Kalambury: jedna osoba pokazuje zawód bez słów, a klasa zgaduje.',
    pytania: 'zawody gra klasa 1, zawody i narzędzia na tablicę'
  },
  {
    slug: 'droga-do-szkoly-klasa-1', temat: 'przyroda', dla: ['1', '2', '3'], nazwa: 'Bezpieczna droga do szkoły', tytul: 'Bezpiecznie na drodze',
    polecenie: 'Wybierz, co robisz.',
    quiz: [
      ['Na przejściu świeci czerwone światło. Co robisz?', 'stoisz i czekasz', ['biegniesz', 'idziesz powoli'], 'Nawet gdy nic nie jedzie.'], ['Gdzie najlepiej przechodzić przez ulicę?', 'po pasach', ['zza autobusu', 'na zakręcie'], 'Kierowca patrzy tam uważniej.'],
      ['Gdzie patrzysz najpierw, zanim wejdziesz na pasy?', 'w lewo', ['w górę', 'w telefon'], 'Potem w prawo i jeszcze raz w lewo.'], ['Zielone światło zaczyna migać. Co robisz na chodniku?', 'czekasz na następne', ['biegniesz', 'skaczesz'], 'Zaraz zapali się czerwone.'],
      ['Co nosisz po zmroku, żeby było Cię widać?', 'odblask', ['ciemną czapkę', 'okulary'], 'Świeci, gdy padnie na niego światło auta.'], ['Nie ma chodnika. Którą stroną drogi idziesz?', 'lewą', ['prawą', 'środkiem'], 'Widzisz wtedy auta z naprzeciwka.'],
      ['Piłka wypadła na ulicę. Co robisz?', 'prosisz dorosłego', ['biegniesz po nią', 'czołgasz się'], 'Piłka może poczekać.']
    ],
    opis: 'Siedem sytuacji z drogi do szkoły, od świateł po odblask.',
    jak: 'Po każdej odpowiedzi zapytaj „dlaczego?”. Pytanie o lewą stronę drogi odegrajcie w sali.',
    potem: 'Rozłóżcie na podłodze pasy z papieru i przećwiczcie patrzenie w lewo, w prawo i w lewo.',
    pytania: 'bezpieczna droga do szkoły quiz klasa 1, zasady ruchu drogowego gra'
  },
  {
    slug: 'kontynenty-i-oceany-klasa-3', temat: 'przyroda', dla: ['3', '2'], nazwa: 'Kontynenty i oceany', tytul: 'Ląd czy ocean?',
    polecenie: 'Zdecyduj, czy to kontynent, czy ocean.',
    kosze: { '🌍 kontynent': ['Afryka', 'Europa', 'Azja', 'Australia'], '🌊 ocean': ['Spokojny', 'Atlantycki', 'Indyjski', 'Arktyczny'] },
    opis: 'Cztery kontynenty i cztery oceany z mapy świata.',
    jak: 'Miej obok globus. Dziecko najpierw znajduje nazwę na globusie, a potem przeciąga kartę.',
    potem: 'Zaplanujcie palcem po globusie podróż dookoła świata i zapiszcie wszystkie mijane oceany.',
    pytania: 'kontynenty i oceany gra klasa 3, mapa świata'
  },
  {
    slug: 'stolice-europy-klasa-3', temat: 'przyroda', dla: ['3'], nazwa: 'Stolice w Europie', tytul: 'Państwa i stolice',
    polecenie: 'Połącz państwo z jego stolicą.',
    pary: [['Niemcy', 'Berlin'], ['Czechy', 'Praga'], ['Słowacja', 'Bratysława'], ['Ukraina', 'Kijów'], ['Francja', 'Paryż'], ['Włochy', 'Rzym'], ['Hiszpania', 'Madryt'], ['Wielka Brytania', 'Londyn']],
    opis: 'Osiem stolic: czterech sąsiadów Polski i czterech państw, które dzieci znają z wakacji i piłki nożnej.',
    jak: 'Zagrajcie z mapą Europy na ścianie. Po każdej parze ktoś pokazuje państwo i mówi, czy sąsiaduje z Polską.',
    potem: 'Każda grupa losuje jedną stolicę i dowiaduje się o niej trzech ciekawostek.',
    pytania: 'stolice europy gra klasa 3, państwa i stolice na tablicę'
  },
  // ---------- angielski ----------
  {
    slug: 'ubrania-po-angielsku', temat: 'angielski', dla: ['2', '1', '3'], nazwa: 'Ubrania po angielsku', tytul: 'Clothes',
    polecenie: 'Połącz obrazek z angielskim słowem.',
    pary: [['👕', 'T-shirt'], ['👖', 'trousers'], ['👗', 'dress'], ['👟', 'shoe'], ['🧦', 'socks'], ['👒', 'hat'], ['🧥', 'coat'], ['🧣', 'scarf']],
    opis: 'Osiem ubrań z obrazkami, od skarpetek po płaszcz.',
    jak: 'Kto znajdzie parę, pokazuje to ubranie u siebie albo u kogoś w klasie: “I have got socks”.',
    potem: '“Stand up if you are wearing…”: nauczyciel mówi ubranie, a wstają ci, którzy je mają na sobie.',
    pytania: 'clothes game, ubrania po angielsku klasa 2'
  },
  {
    slug: 'dni-tygodnia-po-angielsku', temat: 'angielski', dla: ['2', '3'], nazwa: 'Dni tygodnia po angielsku', tytul: 'Days of the week',
    polecenie: 'Połącz angielski dzień z polskim.',
    pary: [['Monday', 'poniedziałek'], ['Tuesday', 'wtorek'], ['Wednesday', 'środa'], ['Thursday', 'czwartek'], ['Friday', 'piątek'], ['Saturday', 'sobota'], ['Sunday', 'niedziela']],
    opis: 'Siedem dni tygodnia. Tuesday i Thursday najłatwiej pomylić, więc tej parze dajcie więcej czasu.',
    jak: 'Zwróćcie uwagę, że po angielsku dni piszemy wielką literą, a po polsku małą.',
    potem: 'Na początku każdej lekcji ktoś mówi: “Today is Monday”.',
    pytania: 'days of the week game, dni tygodnia po angielsku'
  },
  {
    slug: 'twarz-po-angielsku', temat: 'angielski', dla: ['1', '2'], nazwa: 'Części ciała po angielsku', tytul: 'My body',
    polecenie: 'Połącz obrazek z angielskim słowem.',
    pary: [['👀', 'eyes'], ['👂', 'ear'], ['👃', 'nose'], ['👄', 'mouth'], ['✋', 'hand'], ['👅', 'tongue']],
    opis: 'Sześć części ciała z obrazkami, w sam raz na pierwszą lekcję o ciele.',
    jak: 'Dziecko dotyka u siebie tej części, zanim odkryje kartę ze słowem. Klasa powtarza: “This is my nose”.',
    potem: '“Simon says: touch your nose!”. Bez słów „Simon says” nikt nie może się ruszyć.',
    pytania: 'body parts game, części ciała po angielsku klasa 1'
  },
  // ---------- przedszkole ----------
  {
    slug: 'duze-i-male-przedszkole', temat: 'przedszkole', dla: ['przedszkole'], nieczytaja: true, nazwa: 'Duże i małe zwierzęta', tytul: 'Duże czy małe?',
    polecenie: 'Zdecyduj, czy zwierzę jest duże, czy małe.',
    kosze: { '🏠 duże': ['🐘 słoń', '🦒 żyrafa', '🐫 wielbłąd', '🐻 niedźwiedź'], '🍀 małe': ['🐜 mrówka', '🐝 pszczoła', '🐞 biedronka', '🐌 ślimak'] },
    opis: 'Osiem zwierząt do podziału: jedne są wielkie prawie jak dom, drugie schowają się za koniczynką.',
    jak: 'Na obrazkach wszystkie są podobnej wielkości, więc zapytaj, jak jest naprawdę. Dziecko pokazuje rękami.',
    potem: 'Chodźcie jak słonie, a na klaśnięcie jak mrówki.',
    pytania: 'duże i małe gra przedszkole, sortowanie zwierząt trzylatki'
  },
  {
    slug: 'woda-czy-lad-przedszkole', temat: 'przedszkole', dla: ['przedszkole', '1'], nieczytaja: true, nazwa: 'Kto żyje w wodzie, a kto na lądzie', tytul: 'Woda czy ląd?',
    polecenie: 'Zaprowadź zwierzę tam, gdzie żyje.',
    kosze: { '🌊 woda': ['🐟 ryba', '🐙 ośmiornica', '🐳 wieloryb', '🦈 rekin'], '🌳 ląd': ['🐰 królik', '🐱 kot', '🐴 koń', '🦁 lew'] },
    opis: 'Osiem zwierząt i dwa miejsca. Nie ma tu żaby ani kaczki, które lubią i wodę, i ląd.',
    jak: 'Dziecko przeciąga obrazek i pokazuje, jak to zwierzę się porusza: płynie, skacze czy biegnie.',
    potem: 'Połóżcie na podłodze niebieską chustę. Na hasło „ryba” wskakujecie do wody, a na „kot” wychodzicie na brzeg.',
    pytania: 'zwierzęta wodne i lądowe gra przedszkole'
  }
];
