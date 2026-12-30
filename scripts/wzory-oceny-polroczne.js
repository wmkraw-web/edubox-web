#!/usr/bin/env node
'use strict';
// Dodatkowe przykłady ocen po I półroczu (30.12.2026) dla generate-wzory.js.
// Zapis {męska|żeńska} = forma zależna od płci; przełącznik na stronie podmienia ją w przeglądarce.
// g: forma pokazywana na start (m/k). label bez płci, bo tekst działa w obu wersjach.
// Treść: stan po I półroczu, bez diagnoz, etykiet i informacji o zdrowiu lub rodzinie.

const klasa1 = [
  {
    label: 'dobrze czyta, liczenie idzie trudniej', g: 'k',
    text: `{Uczeń|Uczennica} lubi szkołę i szybko {nauczył|nauczyła} się klasowych zasad. Chętnie zgłasza się do odpowiedzi.
Edukacja językowa: Czyta płynnie krótkie teksty i sam{|a} sięga po książeczki z kącika czytelniczego. Opowiada ciekawie, pełnymi zdaniami. Pisze starannie, w liniaturze.
Edukacja matematyczna: Liczy przedmioty do 10 i zna zapis cyfr. Dodaje na liczmanach, przy odejmowaniu potrzebuje pomocy. W zadaniach z treścią rozumie opowiedzianą historię, ale trudno {mu|jej} jeszcze wybrać działanie.
Edukacja przyrodnicza i społeczna: Zapamiętuje dużo ciekawostek o zwierzętach. Zgodnie pracuje w parze i dzieli się przyborami.
Edukacja artystyczna, techniczna i informatyczna: Prace są barwne i dopracowane. Chętnie śpiewa.
Wychowanie fizyczne: Uczestniczy we wszystkich zabawach i przestrzega zasad.
Wskazówki na II półrocze: Warto liczyć przy okazji: talerze na stół, schody, klocki. Dobrze działa pytanie „ile zostanie, gdy zabiorę dwa?”, zadane na prawdziwych przedmiotach.`
  },
  {
    label: 'świetnie liczy, czytanie idzie trudniej', g: 'm',
    text: `{Uczeń|Uczennica} jest {ciekawy|ciekawa} świata i zadaje dużo pytań. Zna zasady obowiązujące w klasie.
Edukacja językowa: Zna większość wprowadzonych liter. Czyta sylabami, powoli, i zdarza {mu|jej} się zgadywać końcówki wyrazów. Z uwagą słucha czytanych historii i dobrze je rozumie. Litery pisze czytelnie, w wyrazach czasem którąś pomija.
Edukacja matematyczna: Dodaje i odejmuje w pamięci w zakresie 10. Szybko dostrzega zależności, lubi zagadki i układa własne zadania. Potrafi pokazać, jak {doszedł|doszła} do wyniku.
Edukacja przyrodnicza i społeczna: Chętnie wykonuje doświadczenia i mówi, co {zaobserwował|zaobserwowała}. Uczy się słuchać pomysłów innych.
Edukacja artystyczna, techniczna i informatyczna: Najchętniej buduje i konstruuje. Prace plastyczne wykonuje po zachęcie.
Wychowanie fizyczne: Jest {sprawny|sprawna}, lubi tory przeszkód.
Wskazówki na II półrocze: Warto czytać razem codziennie po kilka minut, najlepiej teksty o tym, co {go|ją} ciekawi. Pomaga czytanie na zmianę: jedno zdanie dorosły, jedno dziecko.`
  },
  {
    label: 'dziecko ciche i nieśmiałe', g: 'k',
    text: `{Uczeń|Uczennica} spokojnie {oswoił|oswoiła} się ze szkołą. Na początku roku głównie {obserwował|obserwowała}, teraz ma w klasie stałe grono kolegów i koleżanek.
Edukacja językowa: Zna wprowadzone litery i czyta krótkie wyrazy. Cicho, ale poprawnie odpowiada na pytania, gdy zwracam się bezpośrednio do {niego|niej}. Pisze bardzo starannie.
Edukacja matematyczna: Dodaje i odejmuje w zakresie 10. Zadania rozwiązuje samodzielnie i dokładnie, rzadko mówi na głos, że już {skończył|skończyła}.
Edukacja przyrodnicza i społeczna: Zna zmiany zachodzące w przyrodzie jesienią i zimą. W parze pracuje chętnie, w większej grupie częściej słucha, niż mówi.
Edukacja artystyczna, techniczna i informatyczna: Rysuje z dużą dbałością o szczegóły. Podczas wspólnego śpiewania czuje się coraz pewniej.
Wychowanie fizyczne: Dokładnie wykonuje ćwiczenia i pamięta o bezpieczeństwie.
Wskazówki na II półrocze: Warto prosić dziecko, by opowiadało w domu o jednej rzeczy z całego dnia, i spokojnie poczekać na odpowiedź. Na zajęciach będę zachęcać do krótkich wypowiedzi w małej grupie.`
  },
  {
    label: 'dziecko żywe, któremu trudno się skupić', g: 'm',
    text: `{Uczeń|Uczennica} ma mnóstwo energii i pomysłów. Zna zasady, ale w emocjach o nich zapomina i potrzebuje spokojnego przypomnienia.
Edukacja językowa: Rozpoznaje poznane litery i czyta sylabami. Najlepiej czyta na początku dnia, kiedy jest {wypoczęty|wypoczęta}. Mówi dużo i ciekawie. Pisze szybko, dlatego nie zawsze mieści się w liniaturze.
Edukacja matematyczna: Dobrze rozumie dodawanie i odejmowanie w zakresie 10. Błędy pojawiają się z pośpiechu, a po zachęcie {uczeń|uczennica} sam{|a} je znajduje.
Edukacja przyrodnicza i społeczna: Uwielbia doświadczenia i zajęcia w terenie. Uczy się czekać na swoją kolej i kończyć jedno zadanie przed rozpoczęciem drugiego.
Edukacja artystyczna, techniczna i informatyczna: Ma oryginalne pomysły. Prace kończy, gdy są podzielone na krótkie etapy.
Wychowanie fizyczne: To {jego|jej} mocna strona: jest {szybki|szybka}, {zwinny|zwinna} i chętnie pomaga przy sprzęcie.
Wskazówki na II półrocze: W domu pomoże stałe miejsce do pracy, krótkie zadania i przerwa na ruch między nimi. Warto chwalić za każdą rzecz doprowadzoną do końca.`
  },
  {
    label: 'dziecko, które pracuje wolno, ale dokładnie', g: 'k',
    text: `{Uczeń|Uczennica} dobrze czuje się w klasie i sumiennie podchodzi do każdego zadania. Lubi wiedzieć, co będzie dalej.
Edukacja językowa: Zna wprowadzone litery. Czyta powoli i poprawnie, a po przeczytaniu wie, o czym był tekst. Pisze bardzo ładnie, potrzebuje na to więcej czasu niż większość klasy.
Edukacja matematyczna: Poprawnie dodaje i odejmuje w zakresie 10, zwykle sprawdza wynik. Przy zadaniach na czas traci pewność siebie, dlatego dostaje mniej przykładów i robi je spokojnie.
Edukacja przyrodnicza i społeczna: Uważnie obserwuje i zauważa szczegóły, które innym umykają. Jest {życzliwy|życzliwa} i {pomocny|pomocna}.
Edukacja artystyczna, techniczna i informatyczna: Prace wykonuje starannie. Czasem kończy je następnego dnia i zawsze o tym pamięta.
Wychowanie fizyczne: Chętnie ćwiczy, w nowych zabawach najpierw przygląda się innym.
Wskazówki na II półrocze: Warto ćwiczyć krótkie czynności na czas w formie zabawy, np. pakowanie plecaka przed końcem piosenki, i nie poganiać przy pisaniu. Dokładność jest {jego|jej} dużą zaletą.`
  },
  {
    label: 'dziecko, które uczy się języka polskiego', g: 'm',
    text: `{Uczeń|Uczennica} z każdym miesiącem czuje się w klasie pewniej. Zna plan dnia i zasady, ma kolegów, z którymi bawi się na przerwach.
Edukacja językowa: Rozumie codzienne polecenia i coraz więcej słów. Mówi pojedynczymi wyrazami i krótkimi zdaniami, chętnie powtarza nowe słowa. Rozpoznaje poznane litery i czyta proste sylaby. Starannie przepisuje wyrazy.
Edukacja matematyczna: Liczy, dodaje i odejmuje w zakresie 10. Dobrze radzi sobie z przykładami, a zadania z treścią rozwiązuje, gdy pokażę je na obrazku.
Edukacja przyrodnicza i społeczna: Nazywa po polsku poznane zwierzęta, owoce i zjawiska pogody. Chętnie opowiada o swoich zwyczajach świątecznych.
Edukacja artystyczna, techniczna i informatyczna: Rysuje chętnie, a rysunek często pomaga {mu|jej} opowiedzieć, co ma na myśli.
Wychowanie fizyczne: Szybko uczy się zasad, obserwując innych, i z radością gra w drużynie.
Wskazówki na II półrocze: Pomogą wspólne oglądanie polskich książeczek obrazkowych, nazywanie przedmiotów w domu i spotkania z kolegami z klasy. Rozmowy w języku domowym też są potrzebne, bo ułatwiają naukę kolejnego.`
  },
  {
    label: 'krótka wersja, bardzo dobre wyniki', g: 'k', krotka: true,
    text: `{Uczeń|Uczennica} zna wprowadzone litery, czyta krótkie zdania ze zrozumieniem i starannie pisze. Sprawnie dodaje i odejmuje w zakresie 10, samodzielnie rozwiązuje proste zadania z treścią. Z ciekawością poznaje przyrodę, zgodnie pracuje w grupie. Chętnie śpiewa, rysuje i ćwiczy. W II półroczu warto rozwijać samodzielne czytanie i opowiadanie o przeczytanych książkach.`
  },
  {
    label: 'krótka wersja, dziecko potrzebuje wsparcia', g: 'm', krotka: true,
    text: `{Uczeń|Uczennica} rozpoznaje część poznanych liter i z pomocą łączy je w sylaby. Uważnie słucha czytanych tekstów i chętnie o nich opowiada. Liczy do 10, dodaje na liczmanach. Lubi zajęcia plastyczne i ruchowe, jest {życzliwy|życzliwa} wobec innych. W II półroczu będziemy utrwalać litery i liczenie na przedmiotach. W domu wystarczy 10 minut wspólnego czytania dziennie.`
  }
];

const klasa2 = [
  {
    label: 'dużo czyta, matematyka idzie trudniej', g: 'k',
    text: `Edukacja polonistyczna: {Uczeń|Uczennica} czyta płynnie i wyraziście, często sięga po książki z biblioteki. Układa kilkuzdaniowe opowiadania z ciekawym słownictwem. Pisze poprawnie, w pisaniu ze słuchu popełnia pojedyncze błędy.
Edukacja matematyczna: Dodaje i odejmuje w zakresie 100 bez przekraczania progu. Przy przekraczaniu progu dziesiątkowego gubi się i korzysta z liczydła. Mnożenie rozumie na obrazkach. W zadaniach z treścią potrzebuje pomocy przy wyborze działania.
Edukacja przyrodnicza i społeczna: Chętnie wyszukuje informacje o zwierzętach i przedstawia je klasie. Potrafi słuchać innych.
Edukacja plastyczna, techniczna i muzyczna: Z pomysłem ilustruje przeczytane historie. Śpiewa w klasowym zespole.
Edukacja informatyczna: Samodzielnie zapisuje i ilustruje krótki tekst w poznanym programie.
Wychowanie fizyczne: Bierze udział w zajęciach i stara się poprawiać swoje wyniki.
Wskazówki na II półrocze: Warto liczyć na pieniądzach i na osi liczbowej, a zadania z treścią najpierw rysować. Wystarczą dwa, trzy przykłady dziennie.`
  },
  {
    label: 'świetnie liczy, ma kłopot z pisownią', g: 'm',
    text: `Edukacja polonistyczna: {Uczeń|Uczennica} czyta poprawnie i rozumie tekst. Wypowiada się krótko, na temat. W pisaniu ze słuchu myli „ó” z „u” i „rz” z „ż”, choć potrafi podać zasadę. Pismo jest czytelne, gdy pracuje bez pośpiechu.
Edukacja matematyczna: Sprawnie liczy w pamięci w zakresie 100. Rozumie mnożenie i dzielenie w poznanym zakresie, lubi zadania nietypowe. Potrafi wyjaśnić koledze swój sposób liczenia.
Edukacja przyrodnicza i społeczna: Interesuje się zjawiskami przyrody i zadaje dociekliwe pytania. Dobrze pracuje w zespole, gdy ma jasno określone zadanie.
Edukacja plastyczna, techniczna i muzyczna: Najchętniej wykonuje prace techniczne według instrukcji.
Edukacja informatyczna: Szybko opanowuje nowe narzędzia i pomaga innym.
Wychowanie fizyczne: Aktywnie uczestniczy w grach, uczy się godzić z przegraną.
Wskazówki na II półrocze: Warto prowadzić mały słowniczek trudnych wyrazów i codziennie zapisywać z pamięci dwa, trzy z nich. Po napisaniu tekstu dobrze jest przeczytać go jeszcze raz z ołówkiem w ręku.`
  },
  {
    label: 'dziecko ciche i nieśmiałe', g: 'm',
    text: `Edukacja polonistyczna: {Uczeń|Uczennica} czyta poprawnie i ze zrozumieniem, na forum klasy bardzo cicho. W zeszycie pisze ładnie i układa rozwinięte zdania, często bogatsze niż to, co mówi na głos. Z pamięci pisze z nielicznymi błędami.
Edukacja matematyczna: Dodaje i odejmuje w zakresie 100, poznaje mnożenie. Gdy czegoś nie rozumie, rzadko o tym mówi, dlatego częściej podchodzę i sprawdzam.
Edukacja przyrodnicza i społeczna: Zna omawiane rośliny i zwierzęta. Ma {zaufanego kolegę|zaufaną koleżankę} w klasie, w parze pracuje swobodnie i z uśmiechem.
Edukacja plastyczna, techniczna i muzyczna: Prace są staranne i pomysłowe. W grudniu {zgodził|zgodziła} się pokazać je na klasowej wystawie.
Edukacja informatyczna: Samodzielnie wykonuje zadania na komputerze.
Wychowanie fizyczne: Dokładnie wykonuje ćwiczenia, w grach zespołowych nabiera odwagi.
Wskazówki na II półrocze: Warto zachęcać do małych, codziennych wyzwań: zapytania o coś w sklepie, zadzwonienia do babci. W szkole będę dawać okazję do krótkich wystąpień w parze.`
  },
  {
    label: 'dziecko żywe, któremu trudno się skupić', g: 'k',
    text: `Edukacja polonistyczna: {Uczeń|Uczennica} czyta coraz płynniej. Krótkie teksty rozumie dobrze, przy dłuższych traci wątek. Opowiada barwnie. Przepisywanie i pisanie z pamięci wychodzą {mu|jej} lepiej, gdy zadanie jest podzielone na części.
Edukacja matematyczna: Rozumie działania w zakresie 100 i szybko podaje odpowiedzi. Zdarza się, że przepisuje liczby z błędem. Po zachęcie sprawdza swoją pracę.
Edukacja przyrodnicza i społeczna: Pierwsz{y|a} zgłasza się do doświadczeń. Uczy się nie przerywać innym i w tym półroczu {zrobił|zrobiła} tu wyraźny postęp.
Edukacja plastyczna, techniczna i muzyczna: Lubi pracować rękami, zwłaszcza w większych formach. Chętnie gra na instrumentach.
Edukacja informatyczna: Chętnie pracuje przy komputerze, przestrzega umówionego czasu.
Wychowanie fizyczne: Jest bardzo {sprawny|sprawna}, zachęca innych do gry.
Wskazówki na II półrocze: W domu pomogą praca w krótkich odcinkach, odłożony telefon i lista trzech rzeczy do zrobienia, które można odhaczyć.`
  },
  {
    label: 'dziecko nowe w klasie', g: 'k',
    text: `{Uczeń|Uczennica} {dołączył|dołączyła} do klasy w tym roku szkolnym. {Poznał|Poznała} już zasady i plan dnia, ma pierwsze przyjaźnie.
Edukacja polonistyczna: Czyta poprawnie, w spokojnym tempie, i rozumie krótkie teksty. Wypowiada się coraz swobodniej. Pisze czytelnie, utrwala pisownię wyrazów z „rz” i „ó”.
Edukacja matematyczna: Dodaje i odejmuje w zakresie 100, przy przekraczaniu progu korzysta z osi liczbowej. {Uzupełnił|Uzupełniła} już część materiału, który klasa poznała wcześniej.
Edukacja przyrodnicza i społeczna: Z zainteresowaniem poznaje okolicę szkoły. Jest {uprzejmy|uprzejma} i chętnie przyjmuje propozycje wspólnej zabawy.
Edukacja plastyczna, techniczna i muzyczna: Chętnie wykonuje prace i dzieli się pomysłami z sąsiadem z ławki.
Edukacja informatyczna: Zna podstawy pracy przy komputerze.
Wychowanie fizyczne: Dobrze odnajduje się w zabawach i grach zespołowych.
Wskazówki na II półrocze: Warto wspierać nowe znajomości, np. zapraszać kolegów i koleżanki z klasy, oraz przez kilka minut dziennie liczyć z przekroczeniem progu dziesiątkowego.`
  },
  {
    label: 'dziecko, które uczy się języka polskiego', g: 'm',
    text: `Edukacja polonistyczna: {Uczeń|Uczennica} od września {zrobił|zrobiła} duży postęp w mówieniu po polsku. Rozumie polecenia i buduje proste zdania, czasem prosi o wyjaśnienie słowa. Czyta sylabami i całymi krótkimi wyrazami. Przepisuje poprawnie, w pisaniu ze słuchu utrwala polskie znaki.
Edukacja matematyczna: Sprawnie dodaje i odejmuje w zakresie 100. Zadania z treścią rozwiązuje, gdy najpierw omówimy trudniejsze słowa.
Edukacja przyrodnicza i społeczna: Zna polskie nazwy wielu roślin i zwierząt. {Opowiedział|Opowiedziała} klasie o zwyczajach ze swojego domu. Jest {lubiany|lubiana} i {życzliwy|życzliwa}.
Edukacja plastyczna, techniczna i muzyczna: Szybko uczy się polskich piosenek. Prace wykonuje starannie.
Edukacja informatyczna: Dobrze radzi sobie z poznanymi programami.
Wychowanie fizyczne: Chętnie gra w drużynie, zna zasady gier.
Wskazówki na II półrocze: Warto razem czytać krótkie, ilustrowane książki po polsku i zapisywać nowe słowa w zeszycie z obrazkami. Szkoła nadal będzie pomagać w nauce języka.`
  },
  {
    label: 'krótka wersja, bardzo dobre wyniki', g: 'm', krotka: true,
    text: `{Uczeń|Uczennica} czyta płynnie i ze zrozumieniem, pisze starannie i poprawnie. Sprawnie liczy w zakresie 100, rozumie mnożenie, samodzielnie rozwiązuje zadania z treścią. Ma dużą wiedzę o przyrodzie i chętnie się nią dzieli. Twórczo wykonuje prace plastyczne, sprawnie korzysta z komputera, aktywnie ćwiczy. W II półroczu warto sięgać po dłuższe książki i zadania wymagające kilku kroków.`
  },
  {
    label: 'krótka wersja, dziecko potrzebuje wsparcia', g: 'k', krotka: true,
    text: `{Uczeń|Uczennica} czyta sylabami, coraz pewniej. Dobrze rozumie teksty czytane na głos. Pracuje nad pisaniem ze słuchu. Dodaje i odejmuje w zakresie 100 z użyciem pomocy, mnożenie poznaje na przedmiotach. Lubi zajęcia przyrodnicze, techniczne i ruchowe, chętnie pomaga innym. W II półroczu będziemy ćwiczyć płynne czytanie i liczenie z przekroczeniem progu. W domu warto codziennie czytać na zmianę z dorosłym.`
  }
];

const klasa3 = [
  {
    label: 'świetnie pisze, matematyka idzie trudniej', g: 'k',
    text: `Edukacja polonistyczna: {Uczeń|Uczennica} dużo czyta i trafnie mówi o bohaterach oraz ich decyzjach. Pisze opowiadania z ciekawą akcją, dba o ortografię i interpunkcję.
Edukacja matematyczna: Zna część tabliczki mnożenia, dzielenie wykonuje z pomocą. Dodaje i odejmuje w zakresie 100. Zadania złożone rozwiązuje, gdy podzielimy je na pytania pomocnicze. Czasem zbyt szybko mówi „nie umiem”, choć zna sposób.
Edukacja przyrodnicza i społeczna: Korzysta z książek i {przygotował|przygotowała} dla klasy ciekawą prezentację. Dba o dobrą atmosferę w grupie.
Edukacja plastyczna, techniczna i muzyczna: Prace są przemyślane. Chętnie występuje na uroczystościach.
Edukacja informatyczna: Pisze i formatuje krótkie teksty, zna zasady bezpieczeństwa w internecie.
Wychowanie fizyczne: Uczestniczy w zajęciach, najbardziej lubi zabawy przy muzyce.
Wskazówki na II półrocze: Przed klasą 4 najważniejsza jest tabliczka mnożenia: pięć minut dziennie, najlepiej w grze karcianej. Zadania z treścią warto najpierw opowiedzieć własnymi słowami.`
  },
  {
    label: 'świetnie liczy, pisze niechętnie', g: 'm',
    text: `Edukacja polonistyczna: {Uczeń|Uczennica} czyta sprawnie i rozumie teksty, szczególnie popularnonaukowe. Wypracowania są krótkie, jakby w punktach, i brakuje w nich rozwinięcia. Zna zasady ortograficzne i stosuje je, gdy poświęci czas na sprawdzenie pracy.
Edukacja matematyczna: Biegle mnoży i dzieli w poznanym zakresie. Samodzielnie rozwiązuje zadania złożone, często własnym sposobem. {Wziął|Wzięła} udział w szkolnym konkursie matematycznym.
Edukacja przyrodnicza i społeczna: Ma szeroką wiedzę i lubi się nią dzielić. Uczy się dopuszczać do głosu innych.
Edukacja plastyczna, techniczna i muzyczna: Dokładnie wykonuje modele według instrukcji.
Edukacja informatyczna: Układa proste programy i wyjaśnia, jak działają.
Wychowanie fizyczne: Jest {zaangażowany|zaangażowana}, przestrzega zasad gier.
Wskazówki na II półrocze: Warto ćwiczyć dłuższe wypowiedzi na tematy, które {go|ją} interesują, np. opis własnej budowli z klocków. Pomaga plan w trzech punktach: początek, środek, zakończenie.`
  },
  {
    label: 'duże możliwości, mało staranności', g: 'm',
    text: `Edukacja polonistyczna: {Uczeń|Uczennica} czyta płynnie i trafnie wyciąga wnioski z tekstu. W rozmowie używa bogatego słownictwa, a prace pisemne często oddaje niedokończone. Kiedy {pracował|pracowała} nad opowiadaniem etapami, {napisał|napisała} bardzo dobry tekst.
Edukacja matematyczna: Szybko rozumie nowe zagadnienia i zna tabliczkę mnożenia. Błędy wynikają z pośpiechu i pomijania zapisu.
Edukacja przyrodnicza i społeczna: Interesuje się wieloma tematami. W grupie ma dobre pomysły, uczy się doprowadzać je do końca.
Edukacja plastyczna, techniczna i muzyczna: Prace są oryginalne, wykończenie bywa pospieszne.
Edukacja informatyczna: Sprawnie korzysta z poznanych programów.
Wychowanie fizyczne: Jest {sprawny|sprawna} i lubi rywalizację.
Wskazówki na II półrocze: Przed klasą 4 warto wyrobić dwa nawyki: sprawdzanie pracy przed oddaniem i pakowanie plecaka wieczorem według planu. Lepiej zrobić mniej, ale do końca.`
  },
  {
    label: 'dziecko, które szybko się zniechęca', g: 'k',
    text: `Edukacja polonistyczna: {Uczeń|Uczennica} czyta poprawnie i rozumie krótsze teksty. Dłuższe zaczyna z obawą, a po podzieleniu na fragmenty radzi sobie dobrze. Pisze czytelnie, układa kilka zdań na podany temat. Coraz rzadziej wymazuje i zaczyna od nowa.
Edukacja matematyczna: Dodaje i odejmuje w zakresie 100, utrwala tabliczkę mnożenia. Gdy pojawia się błąd, potrzebuje zachęty, by spróbować jeszcze raz. W grudniu po raz pierwszy sam{|a} {poprosił|poprosiła} o trudniejsze zadanie.
Edukacja przyrodnicza i społeczna: Uważnie obserwuje przyrodę. Jest {wrażliwy|wrażliwa} na potrzeby innych i umie pocieszyć.
Edukacja plastyczna, techniczna i muzyczna: W pracach plastycznych czuje się pewnie i chętnie pokazuje efekty.
Edukacja informatyczna: Wykonuje zadania samodzielnie.
Wychowanie fizyczne: Chętnie ćwiczy, gdy liczy się zabawa, a nie wynik.
Wskazówki na II półrocze: Warto chwalić za próbę i sposób pracy, a nie tylko za wynik, i zaczynać od zadań, które wychodzą. Błąd dobrze jest nazywać po prostu kolejnym krokiem.`
  },
  {
    label: 'dziecko, które pracuje wolno, ale dokładnie', g: 'm',
    text: `Edukacja polonistyczna: {Uczeń|Uczennica} czyta w wolnym tempie, dokładnie, i dobrze rozumie tekst. Wypowiedzi pisemne są poprawne i uporządkowane, powstają jednak dłużej niż u większości klasy.
Edukacja matematyczna: Zna tabliczkę mnożenia, obliczenia wykonuje bezbłędnie, gdy ma dość czasu. Zadania złożone rozwiązuje krok po kroku i zapisuje każdy etap.
Edukacja przyrodnicza i społeczna: Starannie prowadzi zeszyt obserwacji. Jest {odpowiedzialny|odpowiedzialna}, można na {nim|niej} polegać.
Edukacja plastyczna, techniczna i muzyczna: Prace wyróżniają się precyzją.
Edukacja informatyczna: Dokładnie wykonuje polecenia, ćwiczy szybsze pisanie na klawiaturze.
Wychowanie fizyczne: Systematycznie ćwiczy i pamięta o stroju.
Wskazówki na II półrocze: W klasie 4 tempo lekcji będzie szybsze, dlatego warto ćwiczyć krótkie notatki: najważniejsze słowa zamiast całych zdań. Pomoże też wybieranie, od którego zadania zacząć.`
  },
  {
    label: 'dziecko, które uczy się języka polskiego', g: 'k',
    text: `Edukacja polonistyczna: {Uczeń|Uczennica} swobodnie rozmawia z rówieśnikami po polsku, na lekcjach mówi coraz śmielej. Czyta poprawnie krótsze teksty, w dłuższych pyta o nieznane słowa. Pisze proste zdania, utrwala końcówki wyrazów i pisownię „ą” oraz „ę”.
Edukacja matematyczna: Zna większość tabliczki mnożenia i sprawnie liczy. Zadania z treścią rozwiązuje samodzielnie, gdy język jest prosty.
Edukacja przyrodnicza i społeczna: Poznaje polskie krajobrazy i zwyczaje, chętnie porównuje je ze swoimi. Ma w klasie bliskich przyjaciół.
Edukacja plastyczna, techniczna i muzyczna: Wykonuje pomysłowe prace, zna już wiele polskich piosenek.
Edukacja informatyczna: Dobrze korzysta ze słownika i tłumacza na zajęciach.
Wychowanie fizyczne: Jest {aktywny|aktywna}, dobrze współpracuje w drużynie.
Wskazówki na II półrocze: Przed klasą 4 warto poznawać słowa z różnych przedmiotów, np. z historii i przyrody, i zapisywać je z krótkim wyjaśnieniem. Pomoże codzienne czytanie krótkich tekstów na głos.`
  },
  {
    label: 'krótka wersja, bardzo dobre wyniki', g: 'k', krotka: true,
    text: `{Uczeń|Uczennica} czyta płynnie i rozumie dłuższe teksty. Samodzielnie pisze opowiadania i opisy, dba o poprawność. Biegle mnoży i dzieli w poznanym zakresie, rozwiązuje zadania złożone. Ma szeroką wiedzę o przyrodzie, odpowiedzialnie pracuje w grupie. Twórczo podchodzi do zajęć plastycznych i technicznych, bezpiecznie korzysta z internetu. W II półroczu warto ćwiczyć krótkie notatki z przeczytanych tekstów.`
  },
  {
    label: 'krótka wersja, dziecko potrzebuje wsparcia', g: 'm', krotka: true,
    text: `{Uczeń|Uczennica} czyta wolno, dobrze rozumie teksty wysłuchane. Układa krótkie wypowiedzi pisemne, pracuje nad ortografią. Dodaje i odejmuje w zakresie 100, tabliczkę mnożenia {opanował|opanowała} częściowo. Zadania z treścią rozwiązuje po wspólnym omówieniu. Ma zdolności manualne, lubi przyrodę i zajęcia ruchowe. W II półroczu najważniejsze będą codzienne czytanie i tabliczka mnożenia, krótko, ale regularnie. Szkoła nadal będzie {go|ją} wspierać.`
  }
];

const Z = 'ocena śródroczna';
const zachowanie = [
  {
    label: 'dobry start w pierwszej klasie', klasa: 1, meta: `Klasa 1 · ${Z}`, g: 'm',
    text: `{Uczeń|Uczennica} szybko {poznał|poznała} szkolne zasady i na ogół ich przestrzega. Pamięta o przyborach, czasem z pomocą dorosłych. Chętnie bawi się z innymi dziećmi i dzieli zabawkami. Używa słów „proszę”, „dziękuję” i „przepraszam”. Bezpiecznie porusza się po szkole. Z radością bierze udział w klasowych uroczystościach.
Wskazówki: W II półroczu będziemy ćwiczyć samodzielne pakowanie plecaka i dbanie o porządek na ławce.`
  },
  {
    label: 'dziecko żywe, które działa pod wpływem emocji', klasa: 1, meta: `Klasa 1 · ${Z}`, g: 'k',
    text: `{Uczeń|Uczennica} jest {wesoły|wesoła}, {otwarty|otwarta} i {pełen|pełna} pomysłów. Lubi pomagać przy rozdawaniu materiałów i robi to sumiennie. Zna zasady, lecz gdy bardzo się ucieszy lub zdenerwuje, zapomina o nich: woła bez podniesienia ręki albo biega po korytarzu. Po spokojnej rozmowie rozumie, co się stało, i potrafi przeprosić. Od listopada częściej prosi o pomoc, zamiast się złościć.
Wskazówki: Pomaga umówiony znak „stop” i krótka przerwa. Warto używać tego samego znaku w domu i w szkole.`
  },
  {
    label: 'dziecko ciche, które trzyma się z boku', klasa: 2, meta: `Klasa 2 · ${Z}`, g: 'k',
    text: `{Uczeń|Uczennica} jest {uprzejmy|uprzejma}, {spokojny|spokojna} i {obowiązkowy|obowiązkowa}. Przychodzi {przygotowany|przygotowana} do zajęć i dba o swoje rzeczy. Z szacunkiem odnosi się do dorosłych i rówieśników. Na przerwach często wybiera towarzystwo jednej osoby, a zaproszon{y|a} do wspólnej zabawy, chętnie dołącza. Przestrzega zasad bezpieczeństwa.
Wskazówki: Warto zachęcać do małych zadań na rzecz klasy, np. dyżuru z kolegą lub koleżanką. Dają okazję do rozmowy i wzmacniają pewność siebie.`
  },
  {
    label: 'dziecko, które często zapomina o obowiązkach', klasa: 2, meta: `Klasa 2 · ${Z}`, g: 'm',
    text: `{Uczeń|Uczennica} jest {koleżeński|koleżeńska} i ma dobre relacje w klasie. Kulturalnie zwraca się do innych i chętnie pomaga, gdy ktoś {go|ją} poprosi. Zdarza się, że nie ma zeszytu lub przyborów i nie kończy rozpoczętej pracy. Po przypomnieniu bierze się do zadania i potrafi je wykonać dobrze. Bezpiecznie zachowuje się na przerwach i wycieczkach.
Wskazówki: Pomoże wspólne pakowanie plecaka wieczorem według krótkiej listy. Po kilku tygodniach warto, by {uczeń|uczennica} {sprawdzał|sprawdzała} listę sam{|a}.`
  },
  {
    label: 'dziecko, które lubi rządzić w grupie', klasa: 3, meta: `Klasa 3 · ${Z}`, g: 'k',
    text: `{Uczeń|Uczennica} jest {aktywny|aktywna}, {odważny|odważna} i ma wiele pomysłów na wspólne działania. Sumiennie wywiązuje się z obowiązków i chętnie organizuje klasowe zabawy. W pracy zespołowej zdarza {mu|jej} się decydować za innych i trudno {mu|jej} przyjąć odmienne zdanie. W tym półroczu coraz częściej pyta kolegów i koleżanki o opinię. Dba o kulturę słowa i bezpieczeństwo młodszych dzieci na korytarzu.
Wskazówki: Warto rozmawiać o tym, że dobry lider także słucha, i chwalić za sytuacje, w których oddaje innym głos.`
  },
  {
    label: 'wyraźna poprawa od września', klasa: 3, meta: `Klasa 3 · ${Z}`, g: 'm',
    text: `W I półroczu zachowanie {ucznia|uczennicy} wyraźnie się poprawiło. We wrześniu często {wdawał|wdawała} się w sprzeczki, teraz zwykle próbuje się dogadać albo prosi o pomoc nauczyciela. Przestrzega większości klasowych umów, przypomnienia potrzebuje głównie na przerwach. Jest {przygotowany|przygotowana} do zajęć i chętnie pełni dyżury. Umie przyznać się do błędu.
Wskazówki: Ta zmiana kosztowała {go|ją} dużo pracy i warto to głośno docenić. W II półroczu będziemy ćwiczyć spokojne zachowanie podczas gier na przerwie.`
  },
  {
    label: 'krótka wersja, wzorowe zachowanie', klasa: 2, meta: `Klasy 1–3 · ${Z}`, g: 'k', krotka: true,
    text: `{Uczeń|Uczennica} sumiennie wypełnia obowiązki i jest zawsze {przygotowany|przygotowana} do zajęć. Odnosi się do innych z szacunkiem, chętnie pomaga i zgodnie współpracuje. Przestrzega zasad, dba o kulturę słowa i bezpieczeństwo. Aktywnie uczestniczy w życiu klasy.`
  },
  {
    label: 'krótka wersja, zachowanie do poprawy', klasa: 2, meta: `Klasy 1–3 · ${Z}`, g: 'm', krotka: true,
    text: `{Uczeń|Uczennica} jest {pogodny|pogodna} i lubi wspólne zabawy. Zna zasady obowiązujące w klasie, ale potrzebuje przypominania o nich, zwłaszcza na przerwach. Uczy się rozwiązywać spory bez kłótni i coraz częściej potrafi przeprosić. W II półroczu będziemy pracować nad spokojnym czekaniem na swoją kolej i przygotowaniem do zajęć.`
  }
];

// {męska|żeńska} → wybrana forma
const forma = (t, k) => String(t).replace(/\{([^{}|]*)\|([^{}|]*)\}/g, (m, a, b) => k === 'k' ? b : a);
const doKlasy = (n, lista) => lista.map((e) => ({ klasa: n, meta: `Klasa ${n} · ${Z}`, ...e }));

module.exports = { 1: doKlasy(1, klasa1), 2: doKlasy(2, klasa2), 3: doKlasy(3, klasa3), zachowanie, forma };
