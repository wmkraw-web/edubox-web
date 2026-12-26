// Bank zdań do trybu „Wyklikaj zdania” w EduOcenie (bez AI, bez limitu). Czysty JS: przeglądarka i Node (npm run ocena:check).
// Każdy temat: [nazwa, [zdanie – samodzielnie, zdanie – dobrze, zdanie – z pomocą], opcjonalnie klasy, np. [1] albo [2, 3]].
// Zasady: zdanie zaczyna się od orzeczenia lub okolicznika, żeby dało się postawić przed nim imię; formy zależne od płci
// zapisujemy {męska|żeńska}; bez etykiet, porównań z innymi dziećmi, diagnoz i sytuacji rodzinnej.
// WSKAZOWKI to osobne zdania na koniec oceny (§ 8 rozporządzenia o ocenianiu: co dalej rozwijać).
(function (root) {
    const ZDANIA = {
        // ---------- KLASY 1–3: zajęcia edukacyjne ----------
        polish: [
            ['Litery', ['Zna wszystkie wprowadzone litery i bezbłędnie je zapisuje.', 'Rozpoznaje większość poznanych liter, czasem myli litery o podobnym kształcie.', 'Utrwala poznane litery i z pomocą nauczyciela łączy je w sylaby.'], [1]],
            ['Czytanie – technika', ['Czyta płynnie, wyraźnie i z odpowiednią intonacją.', 'Czyta poprawnie, w wolniejszym tempie, trudniejsze wyrazy dzieli na sylaby.', 'Czyta krótkie wyrazy sylabami, przy dłuższych korzysta z pomocy nauczyciela.']],
            ['Czytanie ze zrozumieniem', ['Samodzielnie czyta ze zrozumieniem i trafnie odpowiada na pytania do tekstu.', 'Rozumie krótkie teksty i odpowiada na proste pytania, przy dłuższych potrzebuje wskazówek.', 'Rozumie teksty czytane przez nauczyciela, a przy samodzielnym czytaniu potrzebuje pytań pomocniczych.']],
            ['Pismo', ['Pisze starannie i czytelnie, zachowuje właściwy kształt liter.', 'Pisze czytelnie, choć nie zawsze mieści się w liniaturze.', 'Ćwiczy kształt liter i pisanie w liniaturze, potrzebuje na to więcej czasu.']],
            ['Pisanie zdań', ['Samodzielnie układa i zapisuje poprawne zdania.', 'Układa i zapisuje proste zdania, czasem prosi o podpowiedź.', 'Zapisuje krótkie zdania według wzoru i z pomocą nauczyciela.']],
            ['Krótkie teksty', ['Samodzielnie pisze krótkie, spójne wypowiedzi, takie jak opis, list czy zaproszenie.', 'Pisze kilkuzdaniowe wypowiedzi na podany temat, korzystając z planu lub słów pomocniczych.', 'Tworzy krótkie wypowiedzi pisemne wspólnie z nauczycielem.'], [2, 3]],
            ['Ortografia', ['Stosuje w praktyce poznane zasady ortograficzne i sam{|a} poprawia błędy.', 'Zna poznane zasady ortograficzne, w pisaniu z pamięci zdarzają się pomyłki.', 'Utrwala podstawowe zasady ortograficzne, bezbłędnie przepisuje krótkie teksty.'], [2, 3]],
            ['Przepisywanie i pisanie z pamięci', ['Bezbłędnie przepisuje wyrazy i zdania, poprawnie pisze ze słuchu.', 'Poprawnie przepisuje wyrazy i zdania, w pisaniu ze słuchu czasem opuszcza litery.', 'Przepisuje wyrazy i krótkie zdania, a pisanie ze słuchu ćwiczy z pomocą nauczyciela.'], [1]],
            ['Wypowiadanie się', ['Chętnie wypowiada się na różne tematy, buduje rozwinięte zdania i ma bogate słownictwo.', 'Wypowiada się na bliskie sobie tematy, zwykle prostymi zdaniami.', 'Odpowiada na pytania pojedynczymi słowami lub krótkimi zdaniami, ośmiela się do dłuższych wypowiedzi.']],
            ['Słuchanie', ['Uważnie słucha innych i dokładnie wykonuje polecenia.', 'Zwykle słucha uważnie, czasem potrzebuje powtórzenia polecenia.', 'Lepiej pracuje, gdy polecenie jest krótkie i skierowane bezpośrednio do {niego|niej}.']],
            ['Lektury i wiersze', ['Chętnie sięga po książki, ciekawie o nich opowiada i pięknie recytuje.', 'Poznaje lektury razem z klasą i recytuje krótkie wiersze z pamięci.', 'Z zainteresowaniem słucha czytanych książek, krótkich wierszy uczy się z pomocą.']]
        ],
        math: [
            ['Liczenie', ['Sprawnie liczy, porównuje i zapisuje liczby w poznanym zakresie.', 'Poprawnie liczy i zapisuje liczby, przy porównywaniu czasem się myli.', 'Liczy przedmioty i utrwala zapis poznanych liczb z pomocą nauczyciela.']],
            ['Dodawanie i odejmowanie', ['Biegle dodaje i odejmuje w pamięci w poznanym zakresie.', 'Poprawnie dodaje i odejmuje, przy trudniejszych przykładach potrzebuje więcej czasu.', 'Dodaje i odejmuje na konkretach, takich jak liczmany lub palce.']],
            ['Mnożenie i dzielenie', ['Biegle mnoży i dzieli w poznanym zakresie.', 'Mnoży i dzieli w poznanym zakresie, utrwala jeszcze część tabliczki mnożenia.', 'Poznaje mnożenie i dzielenie za pomocą rysunków i konkretów.'], [2, 3]],
            ['Zadania tekstowe', ['Samodzielnie rozwiązuje zadania tekstowe i potrafi wyjaśnić swój sposób.', 'Rozwiązuje proste zadania tekstowe, przy bardziej złożonych korzysta ze wskazówek.', 'Rozwiązuje proste zadania tekstowe z pomocą rysunku i pytań nauczyciela.']],
            ['Figury i pomiar', ['Rozpoznaje i nazywa figury geometryczne, dokładnie mierzy długość.', 'Rozpoznaje podstawowe figury geometryczne, przy mierzeniu czasem potrzebuje pomocy.', 'Rozpoznaje niektóre figury geometryczne i uczy się posługiwać linijką.']],
            ['Zegar i kalendarz', ['Swobodnie posługuje się zegarem i kalendarzem.', 'Odczytuje pełne godziny, zna dni tygodnia i nazwy miesięcy.', 'Utrwala nazwy dni tygodnia i miesięcy oraz odczytywanie pełnych godzin.']],
            ['Pieniądze', ['Sprawnie liczy pieniądze i oblicza resztę.', 'Rozpoznaje monety i banknoty, proste obliczenia pieniężne wykonuje poprawnie.', 'Rozpoznaje podstawowe monety i banknoty, obliczenia wykonuje z pomocą.']],
            ['Logiczne myślenie', ['Dostrzega zależności, lubi łamigłówki i szuka własnych rozwiązań.', 'Radzi sobie z typowymi zadaniami, nowych sposobów uczy się na przykładach.', 'Rozwiązuje zadania krok po kroku, według pokazanego wzoru.']]
        ],
        social: [
            ['Współpraca', ['Zgodnie współpracuje w grupie i chętnie pomaga innym.', 'Dobrze pracuje w parze i w grupie, czasem potrzebuje przypomnienia o wspólnym celu.', 'Uczy się współpracy, najlepiej pracuje w parze i przy wsparciu nauczyciela.']],
            ['Zasady', ['Zna zasady obowiązujące w klasie i ich przestrzega.', 'Zna zasady obowiązujące w klasie, czasem trzeba o nich przypomnieć.', 'Uczy się przestrzegania ustalonych zasad i potrzebuje przy tym wsparcia dorosłego.']],
            ['Emocje', ['Nazywa swoje emocje i spokojnie rozwiązuje nieporozumienia.', 'Rozpoznaje swoje emocje, w trudnych sytuacjach korzysta z pomocy nauczyciela.', 'Uczy się nazywać emocje i spokojnie reagować w trudnych sytuacjach.']],
            ['Aktywność na zajęciach', ['Aktywnie uczestniczy w zajęciach i dzieli się swoimi pomysłami.', 'Uczestniczy w zajęciach, zabiera głos po zachęcie nauczyciela.', 'Ośmiela się do zabierania głosu i potrzebuje zachęty do udziału w zajęciach.']],
            ['Samodzielność i skupienie', ['Pracuje w skupieniu, samodzielnie i kończy rozpoczęte zadania.', 'Pracuje samodzielnie, czasem potrzebuje przypomnienia, żeby dokończyć zadanie.', 'Potrzebuje krótkich zadań, przerw i obecności nauczyciela, żeby utrzymać uwagę.']],
            ['Wiedza o otoczeniu', ['Zna symbole narodowe oraz swoją najbliższą okolicę i ciekawie o nich opowiada.', 'Zna symbole narodowe i podstawowe informacje o swojej okolicy.', 'Rozpoznaje symbole narodowe i utrwala podstawowe informacje o swojej okolicy.']]
        ],
        nature: [
            ['Wiedza o przyrodzie', ['Ma dużą wiedzę o przyrodzie i chętnie się nią dzieli.', 'Zna poznane rośliny, zwierzęta i zjawiska przyrodnicze.', 'Rozpoznaje wybrane rośliny i zwierzęta, wiadomości utrwala z pomocą nauczyciela.']],
            ['Obserwacje i doświadczenia', ['Z zaciekawieniem prowadzi obserwacje i doświadczenia, samodzielnie wyciąga wnioski.', 'Chętnie bierze udział w obserwacjach i doświadczeniach, wnioski formułuje z podpowiedzią.', 'Uczestniczy w obserwacjach i doświadczeniach, opisuje je, odpowiadając na pytania.']],
            ['Pory roku i pogoda', ['Opisuje zmiany w przyrodzie w kolejnych porach roku i prowadzi kalendarz pogody.', 'Zna pory roku i ich cechy, określa pogodę.', 'Rozpoznaje pory roku i opisuje je z pomocą ilustracji.']],
            ['Ekologia i zdrowie', ['Wyjaśnia, jak dbać o środowisko i zdrowie, i stosuje to na co dzień.', 'Zna podstawowe zasady dbania o środowisko i zdrowie.', 'Poznaje zasady dbania o środowisko i zdrowie, stosuje je po przypomnieniu.']]
        ],
        arts: [
            ['Prace plastyczne', ['Wykonuje prace plastyczne z dużym zaangażowaniem, starannie i pomysłowo.', 'Wykonuje prace plastyczne zgodnie z tematem i stara się je kończyć.', 'Podejmuje prace plastyczne po zachęcie, potrzebuje pomocy przy ich dokończeniu.']],
            ['Techniki plastyczne', ['Śmiało łączy różne techniki i materiały plastyczne.', 'Stosuje poznane techniki plastyczne według wskazówek.', 'Poznaje techniki plastyczne i ćwiczy precyzję ruchów dłoni.']],
            ['Śpiew i muzyka', ['Chętnie śpiewa poznane piosenki i gra na instrumentach perkusyjnych.', 'Uczestniczy we wspólnym śpiewaniu i zabawach muzycznych.', 'Słucha muzyki i dołącza do wspólnego śpiewania po zachęcie.']],
            ['Rytm i taniec', ['Dokładnie odtwarza rytm i z radością tańczy.', 'Odtwarza proste rytmy i zna podstawowe kroki poznanych tańców.', 'Odtwarza proste rytmy, naśladując nauczyciela.']]
        ],
        tech: [
            ['Prace techniczne', ['Samodzielnie planuje i wykonuje prace techniczne, dba o ich estetykę.', 'Wykonuje prace techniczne według instrukcji, czasem prosi o pomoc.', 'Wykonuje proste prace techniczne krok po kroku z pomocą nauczyciela.']],
            ['Narzędzia i porządek', ['Bezpiecznie posługuje się narzędziami i utrzymuje porządek w miejscu pracy.', 'Bezpiecznie używa prostych narzędzi, o porządku czasem trzeba przypomnieć.', 'Uczy się bezpiecznego używania narzędzi pod opieką nauczyciela.']],
            ['Komputer', ['Sprawnie korzysta z komputera i samodzielnie wykonuje zadania w poznanych programach.', 'Korzysta z poznanych programów, przy nowych zadaniach potrzebuje wskazówek.', 'Wykonuje proste zadania na komputerze z pomocą nauczyciela.']],
            ['Kodowanie', ['Układa polecenia prowadzące do celu i sam{|a} znajduje błędy.', 'Układa proste sekwencje poleceń, przy dłuższych korzysta z podpowiedzi.', 'Układa krótkie sekwencje poleceń według wzoru.']],
            ['Bezpieczeństwo w sieci', ['Zna zasady bezpiecznego korzystania z internetu i potrafi je wyjaśnić.', 'Zna podstawowe zasady bezpiecznego korzystania z internetu.', 'Poznaje zasady bezpiecznego korzystania z urządzeń i internetu.']]
        ],
        pe: [
            ['Zaangażowanie', ['Z dużym zaangażowaniem uczestniczy w każdych zajęciach ruchowych.', 'Uczestniczy w zajęciach ruchowych i stara się dokładnie wykonywać ćwiczenia.', 'Dołącza do zajęć ruchowych po zachęcie, podejmuje próby wykonania ćwiczeń.']],
            ['Gry zespołowe', ['Przestrzega reguł gier zespołowych i potrafi pogodzić się z przegraną.', 'Zna reguły gier zespołowych, uczy się spokojnie przyjmować przegraną.', 'Poznaje reguły gier zespołowych i potrzebuje ich przypominania.']],
            ['Sprawność i systematyczność', ['Systematycznie ćwiczy i pokonuje kolejne trudności ruchowe.', 'Ćwiczy regularnie i robi postępy w ćwiczeniach z przyborami.', 'Ćwiczy koordynację i równowagę, z pomocą nauczyciela próbuje nowych zadań.']],
            ['Bezpieczeństwo i zdrowie', ['Dba o bezpieczeństwo swoje i innych oraz pamięta o stroju sportowym.', 'Zna zasady bezpieczeństwa, o stroju sportowym czasem trzeba przypomnieć.', 'Utrwala zasady bezpiecznej zabawy i ćwiczeń.']]
        ],
        lang: [
            ['Rozumienie', ['Rozumie polecenia i krótkie wypowiedzi w języku obcym.', 'Rozumie proste polecenia w języku obcym, wspierane gestem lub obrazkiem.', 'Rozumie wybrane polecenia w języku obcym, gdy są powtarzane i pokazywane.']],
            ['Mówienie', ['Chętnie mówi w języku obcym, zadaje pytania i odpowiada na nie.', 'Odpowiada w języku obcym na proste pytania, używając poznanych zwrotów.', 'Powtarza słowa i zwroty w języku obcym za nauczycielem.']],
            ['Słownictwo', ['Zapamiętuje nowe słowa i używa ich w odpowiednich sytuacjach.', 'Zna podstawowe słownictwo z poznanych tematów.', 'Utrwala podstawowe słownictwo za pomocą obrazków, piosenek i gier.']],
            ['Czytanie i pisanie', ['Czyta ze zrozumieniem i zapisuje poznane wyrazy w języku obcym.', 'Czyta poznane wyrazy w języku obcym i zapisuje je według wzoru.', 'Dopasowuje poznane wyrazy w języku obcym do ilustracji.']]
        ],
        experiences: [
            ['Projekty i prezentacje', ['Aktywnie uczestniczy w klasowych projektach i proponuje własne pomysły.', 'Chętnie uczestniczy w klasowych projektach i wykonuje przydzielone zadania.', 'Uczestniczy w klasowych projektach po zachęcie i ze wsparciem nauczyciela.']],
            ['Gry i wspólne działania', ['Sam{|a} zaprasza innych do gier planszowych i dba o przestrzeganie reguł.', 'Chętnie gra z innymi w gry planszowe i zna ich reguły.', 'Poznaje reguły gier planszowych i uczy się czekać na swoją kolej.']]
        ],

        // ---------- KLASY 1–3: zachowanie (§ 11 ust. 1 rozporządzenia o ocenianiu) ----------
        duties: [
            ['Przygotowanie', ['Jest zawsze przygotowan{y|a} do zajęć i pamięta o potrzebnych przyborach.', 'Zwykle jest przygotowan{y|a} do zajęć, czasem zapomina o przyborach.', 'Uczy się przygotowania do zajęć i potrzebuje przypominania o przyborach.']],
            ['Praca na zajęciach', ['Sumiennie wykonuje zadania i kończy rozpoczętą pracę.', 'Wykonuje powierzone zadania, czasem potrzebuje zachęty do ich dokończenia.', 'Podejmuje zadania po zachęcie i kończy je przy wsparciu nauczyciela.']],
            ['Punktualność i dyżury', ['Punktualnie przychodzi na zajęcia i rzetelnie pełni dyżury.', 'Pełni dyżury i zazwyczaj punktualnie przychodzi na zajęcia.', 'Pełni dyżury po przypomnieniu i uczy się punktualności.']]
        ],
        relations: [
            ['Szacunek', ['Z szacunkiem odnosi się do dorosłych i rówieśników.', 'Zwykle odnosi się z szacunkiem do dorosłych i rówieśników.', 'Uczy się okazywania szacunku w rozmowie i wspólnej zabawie.']],
            ['Pomoc innym', ['Dostrzega potrzeby innych i sam{|a} proponuje pomoc.', 'Pomaga innym, gdy zostanie o to poproszon{y|a}.', 'Uczy się zauważać potrzeby innych i dzielić się przyborami.']],
            ['Rozwiązywanie sporów', ['Spokojnie rozwiązuje spory i szuka porozumienia.', 'Stara się spokojnie rozwiązywać spory, czasem prosi o pomoc dorosłego.', 'W sytuacjach spornych potrzebuje wsparcia dorosłego i uczy się spokojnej rozmowy.']]
        ],
        conduct: [
            ['Zasady klasowe', ['Przestrzega zasad ustalonych w klasie i w szkole.', 'Zna zasady ustalone w klasie i zwykle ich przestrzega.', 'Zna zasady ustalone w klasie i potrzebuje przypominania o ich stosowaniu.']],
            ['Kultura osobista', ['Na co dzień używa zwrotów grzecznościowych i kulturalnie zachowuje się w szkole.', 'Zna zwroty grzecznościowe i zwykle ich używa.', 'Uczy się używania zwrotów grzecznościowych w codziennych sytuacjach.']],
            ['Bezpieczeństwo', ['Dba o bezpieczeństwo swoje i innych podczas zajęć, przerw i wycieczek.', 'Zna zasady bezpieczeństwa, podczas przerw czasem trzeba o nich przypomnieć.', 'Podczas przerw potrzebuje uwagi dorosłego i przypominania zasad bezpieczeństwa.']]
        ],
        development: [
            ['Wysiłek', ['Wkłada dużo wysiłku w naukę i chętnie podejmuje dodatkowe zadania.', 'Stara się pracować jak najlepiej i korzysta ze wskazówek nauczyciela.', 'Podejmuje wysiłek, gdy otrzyma zachętę i pochwałę.']],
            ['Błędy i trudności', ['Traktuje błędy jako naukę i samodzielnie je poprawia.', 'Poprawia błędy po wskazaniu ich przez nauczyciela.', 'Uczy się nie rezygnować przy trudnościach i prosić o pomoc.']]
        ],
        community: [
            ['Życie klasy', ['Aktywnie uczestniczy w życiu klasy i zgłasza własne pomysły.', 'Uczestniczy w życiu klasy i wykonuje powierzone zadania.', 'Włącza się w życie klasy po zachęcie nauczyciela.']],
            ['Akcje i uroczystości', ['Angażuje się w uroczystości i akcje szkolne.', 'Bierze udział w uroczystościach i akcjach szkolnych.', 'Oswaja się z udziałem w uroczystościach i akcjach szkolnych.']]
        ],
        language: [
            ['Kultura słowa', ['Wypowiada się kulturalnie i uważnie słucha innych.', 'Zwykle wypowiada się kulturalnie, czasem przerywa innym.', 'Uczy się wyrażać emocje spokojnymi, życzliwymi słowami.']]
        ],
        heritage: [
            ['Tradycje', ['Z szacunkiem odnosi się do symboli narodowych i interesuje się tradycjami.', 'Zachowuje się właściwie podczas uroczystości i zna symbole narodowe.', 'Uczy się właściwego zachowania podczas hymnu i uroczystości.']]
        ],

        // ---------- PRZEDSZKOLE: obszary rozwoju ----------
        p_lang: [
            ['Mowa', ['Mówi wyraźnie, pełnymi zdaniami i chętnie opowiada o swoich przeżyciach.', 'Mówi zrozumiale i buduje proste zdania.', 'Porozumiewa się krótkimi wypowiedziami, rozwija słownictwo i wymowę.']],
            ['Słuchanie', ['Uważnie słucha opowiadań i odpowiada na pytania do ich treści.', 'Słucha krótkich opowiadań i odpowiada na proste pytania.', 'Słucha krótkich opowiadań z pomocą ilustracji.']],
            ['Zabawy głoskami i sylabami', ['Dzieli słowa na sylaby i wyodrębnia głoski.', 'Dzieli słowa na sylaby, głoski na początku słowa wskazuje z podpowiedzią.', 'Uczy się dzielić słowa na sylaby, klaszcząc razem z nauczycielem.']],
            ['Litery', ['Rozpoznaje poznane litery i próbuje czytać proste wyrazy.', 'Interesuje się literami i rozpoznaje swoje imię.', 'Oswaja się z literami w zabawie, rozpoznaje swój znaczek.']]
        ],
        p_math: [
            ['Liczenie', ['Sprawnie liczy przedmioty i porównuje ich liczbę.', 'Liczy przedmioty, przy porównywaniu korzysta z pomocy.', 'Liczy kilka przedmiotów, dotykając ich razem z nauczycielem.']],
            ['Figury i rytmy', ['Rozpoznaje podstawowe figury i samodzielnie układa rytmy.', 'Rozpoznaje niektóre figury i kontynuuje proste rytmy.', 'Dopasowuje figury do wzoru i układa proste rytmy z pomocą.']],
            ['Porządkowanie', ['Porządkuje przedmioty według kilku cech, na przykład koloru i wielkości.', 'Porządkuje przedmioty według jednej cechy.', 'Uczy się dobierać takie same przedmioty.']],
            ['Kierunki i czas', ['Określa położenie przedmiotów oraz zna dni tygodnia i pory roku.', 'Określa położenie przedmiotów, używając prostych słów.', 'Uczy się określeń takich jak na, pod, obok.']]
        ],
        p_social: [
            ['Zabawa z innymi', ['Zgodnie bawi się z innymi i zaprasza ich do wspólnej zabawy.', 'Bawi się z innymi, czasem potrzebuje pomocy w porozumieniu się.', 'Najchętniej bawi się obok innych i stopniowo dołącza do wspólnej zabawy.']],
            ['Umowy w grupie', ['Zna umowy obowiązujące w grupie i ich przestrzega.', 'Zna umowy obowiązujące w grupie, czasem potrzebuje przypomnienia.', 'Poznaje umowy obowiązujące w grupie i stosuje je ze wsparciem dorosłego.']],
            ['Zwroty grzecznościowe', ['Na co dzień używa zwrotów grzecznościowych.', 'Używa zwrotów grzecznościowych po przypomnieniu.', 'Uczy się używać zwrotów grzecznościowych, naśladując dorosłych.']]
        ],
        p_personal: [
            ['Emocje', ['Nazywa swoje emocje i potrafi się wyciszyć.', 'Rozpoznaje podstawowe emocje, wycisza się z pomocą dorosłego.', 'Uczy się rozpoznawać emocje i korzysta ze wsparcia dorosłego, żeby się wyciszyć.']],
            ['Samodzielność i wytrwałość', ['Samodzielnie kończy rozpoczęte zadania i prosi o pomoc, gdy jej potrzebuje.', 'Kończy zadania po zachęcie nauczyciela.', 'Wykonuje krótkie zadania w obecności nauczyciela.']],
            ['Rozstania i nowe sytuacje', ['Pogodnie przychodzi do przedszkola i dobrze radzi sobie w nowych sytuacjach.', 'Dobrze czuje się w przedszkolu, w nowych sytuacjach potrzebuje chwili na oswojenie.', 'Oswaja się z codziennym rytmem przedszkola i szuka bliskości nauczyciela.']]
        ],
        p_nature: [
            ['Ciekawość przyrody', ['Z ciekawością obserwuje przyrodę i zadaje wiele pytań.', 'Chętnie uczestniczy w obserwacjach przyrody.', 'Przygląda się przyrodzie z zachętą nauczyciela.']],
            ['Wiedza o przyrodzie', ['Nazywa wiele roślin, zwierząt i zjawisk pogody.', 'Nazywa poznane rośliny i zwierzęta.', 'Rozpoznaje na ilustracjach wybrane rośliny i zwierzęta.']],
            ['Dbanie o przyrodę', ['Troszczy się o rośliny i zwierzęta oraz pamięta o segregowaniu śmieci.', 'Pomaga w opiece nad roślinami w sali.', 'Uczy się delikatnego obchodzenia z roślinami i zwierzętami.']]
        ],
        p_tech: [
            ['Konstruowanie', ['Buduje pomysłowe konstrukcje i opowiada, jak powstały.', 'Buduje proste konstrukcje z klocków i innych materiałów.', 'Buduje proste konstrukcje według wzoru lub z pomocą.']],
            ['Urządzenia', ['Zna zasady bezpiecznego korzystania z urządzeń i potrafi je wyjaśnić.', 'Zna podstawowe zasady bezpiecznego korzystania z urządzeń.', 'Poznaje zasady bezpiecznego korzystania z urządzeń.']]
        ],
        p_arts: [
            ['Rysowanie i prace plastyczne', ['Chętnie rysuje, maluje i lepi, a prace wzbogaca o szczegóły.', 'Uczestniczy w zajęciach plastycznych i kończy swoje prace.', 'Podejmuje działania plastyczne po zachęcie i z pomocą nauczyciela.']],
            ['Muzyka i taniec', ['Z radością śpiewa, tańczy i gra na prostych instrumentach.', 'Uczestniczy w zabawach muzycznych i zna poznane piosenki.', 'Słucha piosenek i dołącza do zabaw muzycznych w swoim tempie.']]
        ],
        p_motor: [
            ['Sprawność ruchowa', ['Sprawnie biega, skacze i utrzymuje równowagę.', 'Chętnie uczestniczy w zabawach ruchowych i ćwiczy równowagę.', 'Ćwiczy koordynację i równowagę ze wsparciem nauczyciela.']],
            ['Sprawność dłoni', ['Prawidłowo trzyma kredkę i sprawnie posługuje się nożyczkami.', 'Rysuje i wycina po linii prostej, ćwiczy prawidłowy chwyt kredki.', 'Ćwiczy chwyt kredki i cięcie nożyczkami z pomocą nauczyciela.']],
            ['Samoobsługa', ['Samodzielnie ubiera się, je i dba o higienę.', 'Radzi sobie w samoobsłudze, przy zapinaniu ubrań potrzebuje pomocy.', 'Uczy się samodzielnego ubierania i jedzenia przy wsparciu dorosłego.']]
        ]
    };

    // Zdania na koniec: co dalej rozwijać. Zwykłe zdania, bez imienia na początku.
    const WSKAZOWKI = {
        nauka: [
            'Warto codziennie przez kilka minut czytać na głos i rozmawiać o przeczytanym tekście.',
            'Warto ćwiczyć staranne pisanie podczas przepisywania krótkich zdań.',
            'Warto utrwalać zasady ortograficzne w grach i zabawach ze słowami.',
            'Warto liczyć przy codziennych czynnościach, na przykład podczas zakupów i gotowania.',
            'Warto rozwiązywać krótkie zadania tekstowe z pomocą rysunku.',
            'Warto utrwalać tabliczkę mnożenia w formie gier.',
            'Warto zachęcać do dłuższych wypowiedzi, na przykład opowiadania o minionym dniu.',
            'Warto ćwiczyć skupienie: jedno zadanie naraz i krótkie przerwy.',
            'Warto powierzać proste obowiązki, które wzmacniają samodzielność.',
            'Warto dbać o codzienny ruch na świeżym powietrzu.',
            'Warto dalej rozwijać zainteresowania, sięgając po książki, zagadki i gry logiczne.',
            'Warto chwalić za wysiłek i postępy, bo wzmacnia to wiarę we własne możliwości.'
        ],
        zachowanie: [
            'Warto rozmawiać o emocjach i wspólnie szukać spokojnych rozwiązań sporów.',
            'Warto wieczorem wspólnie pakować plecak i sprawdzać przybory.',
            'Warto przypominać o zasadach bezpieczeństwa podczas zabawy.',
            'Warto zachęcać do udziału w klasowych przedsięwzięciach.',
            'Warto powierzać proste obowiązki i doceniać ich wykonanie.',
            'Warto doceniać każdą próbę spokojnego rozwiązania trudnej sytuacji.',
            'Warto dalej wzmacniać życzliwość i gotowość do pomocy.'
        ],
        przedszkole: [
            'W domu warto codziennie czytać i rozmawiać o ilustracjach.',
            'W domu warto liczyć schody, sztućce czy klocki.',
            'W domu warto lepić, wycinać i nawlekać koraliki, bo to ćwiczy dłoń.',
            'W domu warto pozwalać na samodzielne ubieranie się, nawet gdy trwa to dłużej.',
            'W domu warto grać w proste gry planszowe, które uczą czekania na swoją kolej.',
            'W domu warto nazywać emocje, na przykład przy wspólnym czytaniu.',
            'W domu warto bawić się w rymy i dzielenie słów na sylaby.',
            'W domu warto dbać o codzienny ruch i zabawy na świeżym powietrzu.'
        ]
    };

    const POZIOMY = ['Samodzielnie', 'Dobrze', 'Z pomocą'];

    const forma = (s, kobieta) => String(s).replace(/\{([^|{}]*)\|([^|{}]*)\}/g, (m, on, ona) => kobieta ? ona : on);
    const klasa = (level) => parseInt(String(level).replace(/\D/g, ''), 10) || 0;
    const tematy = (areaKey, classLevel) => (ZDANIA[areaKey] || []).filter(t => !t[2] || t[2].includes(klasa(classLevel)));
    const wskazowkiDla = (p) => WSKAZOWKI[p.classLevel === 'Przedszkole' ? 'przedszkole' : p.kind === 'zachowanie' ? 'zachowanie' : 'nauka'];
    const kropka = (s) => { const t = String(s || '').trim().replace(/\s+/g, ' '); if (!t) return ''; const z = t.charAt(0).toUpperCase() + t.slice(1); return /[.!?…]$/.test(z) ? z : z + '.'; };
    // „Czyta płynnie.” → „[imię] czyta płynnie.”; imię podstawia przeglądarka (withStudentName).
    const zImieniem = (s) => '[imię] ' + s.charAt(0).toLowerCase() + s.slice(1);

    // p: { classLevel, kind, gender }; areas: areasFor(p); wybor: { 'polish|Litery': 0..2 };
    // wlasne: { polish: 'zdanie nauczyciela' }; wskazowki: [teksty]; naglowki: nazwy edukacji przed akapitem.
    function zlozOcene({ p, areas, wybor = {}, wlasne = {}, wskazowki = [], naglowki = false }) {
        const kobieta = p.gender === 'Dziewczynka';
        const akapity = [];
        let zPodmiotem = false;
        for (const a of areas) {
            const zdania = tematy(a.key, p.classLevel)
                .filter(t => Number.isInteger(wybor[a.key + '|' + t[0]]))
                .map(t => forma(t[1][wybor[a.key + '|' + t[0]]], kobieta));
            if (zdania.length && !zPodmiotem) { zdania[0] = zImieniem(zdania[0]); zPodmiotem = true; }
            const swoje = kropka(wlasne[a.key]);
            if (swoje) zdania.push(swoje);
            if (!zdania.length) continue;
            const nazwa = a.name(p.classLevel);
            akapity.push((naglowki ? nazwa.charAt(0).toUpperCase() + nazwa.slice(1) + ': ' : '') + zdania.join(' '));
        }
        const koniec = wskazowkiDla(p).filter(w => wskazowki.includes(w));
        if (koniec.length) akapity.push(koniec.join(' '));
        return akapity.join('\n\n');
    }

    const api = { ZDANIA, WSKAZOWKI, POZIOMY, tematy, wskazowkiDla, forma, zlozOcene };
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
    else root.EduOcenaZdania = api;
})(typeof window !== 'undefined' ? window : globalThis);
