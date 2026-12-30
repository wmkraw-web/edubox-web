// Plik konfiguracyjny (Baza danych) EduBox AI
// Jeśli dodajesz nową aplikację, po prostu dopisz tu nowy obiekt!

window.EduBoxData = {
    RECOMMENDATIONS: [
        { name: 'Chmurka AI', url: 'https://chmurka.ai/', icon: '☁️', desc: 'Obrazy, wideo, muzyka w jednym miejscu.' },
        { name: 'ChatGPT', url: 'https://chat.openai.com/', icon: '🤖', desc: 'Najpotężniejszy model językowy.' },
        { name: 'Suno AI', url: 'https://suno.com/', icon: '🎵', desc: 'Twórz piosenki na zajęcia z AI.' }
    ],

    // Gotowe ścieżki NOVY. Każda prowadzi wyłącznie do narzędzi z katalogu,
    // dzięki czemu szybki wybór działa natychmiast i nie zużywa wywołania AI.
    JOURNEYS: [
        {
            id: 'lesson', icon: '🎓', label: 'Przygotować lekcję',
            prompt: 'Pomóż mi przygotować kompletną lekcję.',
            answer: 'Zacznij od planu całej lekcji, potem przygotuj zadania i na końcu szybkie sprawdzenie wiedzy. Klikaj kafelki po kolei — każdy otworzy właściwe narzędzie.',
            urls: ['edulekcja360.html', 'eduzadania.html', 'edusprawdzian.html']
        },
        {
            id: 'documents', icon: '📄', label: 'Przygotować dokument',
            prompt: 'Potrzebuję szkolnego dokumentu.',
            answer: 'Najpierw wybierz rodzaj dokumentu. Jeśli sprawa dotyczy IPET lub WOPFU, przejdź od razu do Asystenta Pedagoga; przy notatce lub protokole użyj właściwego skrótu EduBiurokraty.',
            urls: ['edubiurokrata.html?mode=protokol', 'asystent-pedagoga.html', 'edusprawozdania.html']
        },
        {
            id: 'parents', icon: '💬', label: 'Napisać do rodzica',
            prompt: 'Muszę napisać spokojną wiadomość do rodzica.',
            answer: 'Najpierw ułóż dyplomatyczną wiadomość w EduDialogu. Jeśli rozmowa wymaga później formalnej notatki, drugi kafelek otworzy od razu właściwy tryb.',
            urls: ['edudialog.html?mode=nvc', 'edubiurokrata.html?mode=notatka']
        },
        {
            id: 'spe', icon: '🧩', label: 'Pomóc uczniowi ze SPE',
            prompt: 'Potrzebuję materiałów lub wsparcia dla ucznia ze SPE.',
            answer: 'Zacznij od dostosowań, potem dobierz prostą wizualizację kroków. Jeśli potrzebujesz planu zajęć TUS, trzeci kafelek otworzy go bez szukania zakładki.',
            urls: ['edudostosowania.html', 'eduwizualizator.html?mode=steps', 'eduterapia.html?mode=tus']
        },
        {
            id: 'substitution', icon: '⚡', label: 'Mam nagłe zastępstwo',
            prompt: 'Mam zastępstwo i potrzebuję czegoś na już.',
            answer: 'Tu liczy się czas: pierwszy kafelek daje zabawy bez przygotowania, a kolejne pozwalają szybko zrobić BINGO lub fiszki do dowolnego tematu.',
            urls: ['eduzastepstwo.html', 'edugry.html?mode=bingo', 'edufiszki.html']
        },
        {
            id: 'behavior', icon: '🛟', label: 'Trudne zachowanie',
            prompt: 'Uczeń zachowuje się trudno i potrzebuję planu działania.',
            answer: 'Najpierw uporządkuj sytuację z EduSOS. Potem możesz przygotować tablicę Najpierw–Potem albo krótką historyjkę społeczną — odpowiednie tryby są już otwarte w kafelkach.',
            urls: ['edusos.html', 'eduwizualizator.html?mode=first_then', 'eduterapia.html?mode=story']
        }
    ],

    QUALITY: {
        catalogCheckedAt: '2026-12-30',
        verifiedSchoolYear: '2026/2027',
        verifiedLabel: 'Treść sprawdzona na rok szkolny 2026/2027',
        activeLabel: 'Aktywne narzędzie EduBox'
    },

    CENTERS: [
        { title: 'Centrum lekcji i zajęć', desc: 'Scenariusze, zadania, quizy i pomoce gotowe do użycia na lekcji.', url: 'centrum-lekcje.html', icon: 'ph-chalkboard-teacher', color: 'from-blue-600 to-cyan-500', category: 'zajecia' },
        { title: 'Centrum dokumentów', desc: 'Dokumentacja, opinie, sprawozdania i szkolna biurokracja w jednym miejscu.', url: 'centrum-dokumenty.html', icon: 'ph-files', color: 'from-indigo-600 to-violet-600', category: 'biurokracja' },
        { title: 'Centrum terapii i SPE', desc: 'Dostosowania, AAC, TUS i praktyczne wsparcie ucznia.', url: 'centrum-spe.html', icon: 'ph-heart', color: 'from-pink-600 to-rose-500', category: 'terapia' },
        { title: 'Centrum grafiki i materiałów', desc: 'Dyplomy, plakaty, prezentacje, obrazy i wideo dla szkoły.', url: 'centrum-grafika.html', icon: 'ph-palette', color: 'from-amber-500 to-orange-600', category: 'grafika' }
    ],

    APPS: [
        // --- GŁÓWNE CENTRUM DOWODZENIA ---
        { title: 'EduLekcja 360', desc: 'Centrum dowodzenia lekcją. Tworzy plan, zadania, quiz, notatkę, kartę wyjścia i dostosowania, a potem łączy z aplikacjami EduBox.', url: 'edulekcja360.html', badge: 'NOWOŚĆ 360°', badgeColor: 'bg-gradient-to-r from-indigo-600 to-cyan-500', icon: 'ph-chalkboard-teacher', color: 'text-indigo-500', category: 'zajecia', tags: ['lekcja', 'scenariusz', 'quiz', 'zadania', 'prezentacja', 'spe', 'kompletny pakiet'], featured: true },
        { title: 'ZanimKlikniesz', desc: 'Sprawdź link, SMS, numer telefonu, ofertę z Facebooka/OLX albo sklep, zanim klikniesz lub zapłacisz. Lista ostrzeżeń CERT Polska, wiek strony, podszywanie się pod marki i analiza AI - plus quiz „Oszustwo czy nie?” na lekcję. Dla każdego, za darmo.', url: 'zanimklikniesz.html', badge: 'NOWOŚĆ · DLA KAŻDEGO', badgeColor: 'bg-gradient-to-r from-indigo-600 to-emerald-500', icon: 'ph-shield-check', color: 'text-indigo-400', category: 'zajecia', tags: ['bezpieczeństwo', 'oszustwa', 'phishing', 'cyberbezpieczeństwo', 'edukacja medialna', 'fałszywe sklepy', 'sms', 'rodzice', 'seniorzy'], featured: true, freeForever: true },
        { title: 'Asystent Pedagoga (IPET/WWRD)', desc: 'IPET, WOPFU i opinia dla zespołu orzekającego (obszary ICF) zgodne z przepisami sprawdzonymi w ISAP, diagnoza dojrzałości szkolnej według podstawy 2026 oraz pełna dokumentacja WWRD. Dokument pisze się na bieżąco, eksport do Worda i PDF.', url: 'asystent-pedagoga.html', badge: 'SPE + WWRD', badgeColor: 'bg-gradient-to-r from-rose-600 to-fuchsia-500', icon: 'ph-file-text', color: 'text-rose-500', category: 'biurokracja', tags: ['ipet', 'wopfu', 'ocena funkcjonalna', 'specjalna', 'wwrd', 'wczesne wspomaganie', 'ipww'], featured: true, verified2026: true },
        { title: 'Baza Druków', desc: 'Katalog wzorów dokumentów urzędowych (IPET, WOPFU i inne) z podziałem na urzędowe/proponowane oraz możliwością dodania własnych druków placówki.', url: 'edudruki.html', icon: 'ph-file-arrow-down', color: 'text-amber-500', category: 'biurokracja', tags: ['druki', 'wzory', 'ipet', 'wopfu', 'urzędowe', 'formularze'], verified2026: true, freeForever: true },

        // --- TERAPIA I SPE ---
        { title: 'EduKasia PRO', desc: 'Asystent przedszkolny. Porady SOS, mówik AAC, dziennik sukcesów i bajki!', url: 'edukasia.html', badge: 'DLA KASI ❤️', badgeColor: 'bg-rose-600', icon: 'ph-heart', color: 'text-rose-500', category: 'terapia', tags: ['przedszkole', 'bajki', 'aac'] },
        { title: 'Asystent Dostosowań', desc: 'Dobiera formy dostosowania wymagań pod zadaną diagnozę ucznia.', url: 'edudostosowania.html', icon: 'ph-shield-check', color: 'text-blue-500', category: 'terapia', tags: ['dostosowania', 'wymagania', 'diagnoza'] , verified2026: true },
        { title: 'EduDialog AI (Tłumacz)', desc: 'Przetłumaczy Twój nerwowy tekst na dyplomatyczną wiadomość dla rodzica.', url: 'edudialog.html?mode=nvc', icon: 'ph-chats', color: 'text-violet-500', category: 'terapia', tags: ['rodzice', 'wiadomość', 'dyplomacja'] },
        { title: 'EduTerapia PRO (TUS)', desc: 'Kompletne plany zajęć Treningu Umiejętności Społecznych.', url: 'eduterapia.html?mode=tus', badge: 'TERAPIA', badgeColor: 'bg-pink-600', icon: 'ph-users-three', color: 'text-pink-500', category: 'terapia', tags: ['tus', 'terapia', 'społeczne'] },
        { title: 'Generator Historyjek 3D', desc: 'Układa spersonalizowaną historyjkę dla dziecka i rysuje ilustracje.', url: 'eduterapia.html?mode=story', badge: 'AI GRAFIKA', badgeColor: 'bg-pink-600', icon: 'ph-video-camera', color: 'text-pink-500', category: 'terapia', tags: ['bajki', 'historyjki', 'czytanie'] },
        { title: 'EduWizualizator (AAC)', desc: 'Dzieli trudną czynność na kroki z piktogramami (Najpierw-Potem).', url: 'eduwizualizator.html?mode=steps', badge: 'AAC', badgeColor: 'bg-yellow-500 text-yellow-950', icon: 'ph-stack', color: 'text-yellow-500', category: 'terapia', tags: ['aac', 'autism', 'wizualizacja'] },
        { title: 'Tablice Najpierw-Potem', desc: 'Przeciwdziałanie oporowi. Tablica "Zadanie - Nagroda" gotowa do druku.', url: 'eduwizualizator.html?mode=first_then', icon: 'ph-layout', color: 'text-orange-500', category: 'terapia', tags: ['aac', 'nagroda', 'motywacja'] },
        { title: 'EduChunk AI', desc: 'Dla uczniów z ADHD/Dysleksją. Dzieli trudny tekst na czytelne fiszki.', url: 'chunking.html', badge: 'INKLUZJA', badgeColor: 'bg-teal-600', icon: 'ph-brain', color: 'text-teal-500', category: 'terapia', tags: ['dysleksja', 'adhd', 'fiszki', 'chunking'] },
        { title: 'Asystent Sensoryki (SI)', desc: 'Baza tanich, szybkich zabaw sensorycznych celujących w układ proprioceptywny.', url: 'eduterapia.html?mode=sensory', icon: 'ph-hand-pointing', color: 'text-fuchsia-500', category: 'terapia', tags: ['si', 'sensoryka', 'zabawy'] },
        { title: "EduBajka PRO (Ilustrowana)", desc: "Generator bajek terapeutycznych. Podaj problem ucznia (np. strach, złość), a AI stworzy 4-stronicową, pięknie ilustrowaną książeczkę do druku.", url: "edubajka.html", badge: "HIT / SPE", badgeColor: "bg-purple-600", icon: "ph-book-bookmark", color: "text-purple-500", category: "terapia", tags: ["bajki", "terapia", "książki", "emocje"] },
        { title: 'EduSymbol AI', desc: 'Twórz grafiki do ksiąg komunikacyjnych w gotowej siatce do wydruku.', url: 'edusymbol.html', icon: 'ph-squares-four', color: 'text-fuchsia-500', category: 'terapia', tags: ['symbole', 'aac', 'karty'] },
        { title: 'EduSOS PRO', desc: 'Trudne zachowanie ucznia? AI podpowie metody i psychologiczne rady.', url: 'edusos.html', icon: 'ph-lifebuoy', color: 'text-fuchsia-500', category: 'terapia', tags: ['sos', 'pomoc', 'trudne zachowania'] },
        { title: 'EduPiktogram', desc: 'Kreator Planów Dnia AAC, gotowy do wydruku.', url: 'edupiktogram.html', icon: 'ph-image-square', color: 'text-emerald-500', category: 'terapia', tags: ['plan dnia', 'aac', 'piktogramy'] },

        // --- BIUROKRACJA I DOKUMENTY ---
        { title: 'EduOddech - Chwila dla Nauczyciela', desc: 'Krótkie, sprawdzone ćwiczenia oddechowe i relaksacyjne. 2, 5 albo 10 minut dla siebie między lekcjami.', url: 'eduoddech.html', badge: 'NOWOŚĆ', badgeColor: 'bg-teal-600', icon: 'ph-heart', color: 'text-teal-500', category: 'terapia', tags: ['dobrostan', 'stres', 'oddech', 'nauczyciel'], freeForever: true },
        { title: 'EduDyplom Wideo', desc: 'Animowany dyplom wideo dopasowany do okazji i wieku dziecka - unikalna grafika AI za każdym razem.', url: 'edudyplom.html', badge: 'NOWOŚĆ', badgeColor: 'bg-pink-600', icon: 'ph-confetti', color: 'text-pink-500', category: 'grafika', tags: ['dyplom', 'wideo', 'przedszkole', 'animacja'] },
        { title: 'EduPodsumowanie', desc: 'Efektowne wideo-podsumowanie dowolnego wydarzenia (rok, wycieczka, projekt, konkurs) w stylu "Wrapped" - z muzyką w tle, dopasowane do wieku dzieci.', url: 'edupodsumowanie.html', badge: 'NOWOŚĆ', badgeColor: 'bg-purple-600', icon: 'ph-film-strip', color: 'text-purple-400', category: 'grafika', tags: ['podsumowanie', 'wideo', 'wrapped', 'rok szkolny', 'wycieczka', 'projekt', 'konkurs', 'muzyka'] },
        { title: 'Asystent Wdrożenia Reformy 2026', desc: 'Sprawdź dokładnie, co zmienia się w Twojej klasie od 1 września 2026 r. i jak się przygotować.', url: 'edureforma.html', badge: 'NOWOŚĆ', badgeColor: 'bg-teal-600', icon: 'ph-compass', color: 'text-teal-500', category: 'biurokracja', tags: ['reforma', 'kompas jutra', 'podstawa programowa'] , verified2026: true },
        { title: 'Kreator Awansu AI', desc: 'Sprawozdanie z realizacji planu, ocena pracy i opinia mentora.', url: 'awans.html', badge: 'AWANS', badgeColor: 'bg-blue-600', icon: 'ph-briefcase', color: 'text-blue-500', category: 'biurokracja', tags: ['awans', 'dorobek', 'sprawozdanie'] , verified2026: true },
        { title: 'EduAwans', desc: 'Edytor sprawozdań awansowych. Składaj z fragmentów, pobieraj w Wordzie i PDF.', url: 'eduawans.html', badge: 'AWANS MAX', badgeColor: 'bg-blue-600', icon: 'ph-briefcase', color: 'text-blue-500', category: 'biurokracja', tags: ['awans', 'pdf', 'dokumenty'] , verified2026: true },
        { title: 'EduWycieczka Organizator', desc: 'Policzy składkę, napisze do rodziców, przygotuje kartę wycieczki, regulamin, zgody i grę terenową.', url: 'eduwycieczka.html', badge: 'NOWOŚĆ', badgeColor: 'bg-emerald-600', icon: 'ph-map-trifold', color: 'text-emerald-500', category: 'biurokracja', tags: ['wycieczka', 'rodo', 'librus'] },
        { title: 'EduPrawo AI', desc: 'Interpretacja Prawa Oświatowego i generowanie gotowych wniosków urzędowych.', url: 'eduprawo.html', badge: 'PRAWO', badgeColor: 'bg-red-600', icon: 'ph-scales', color: 'text-red-500', category: 'biurokracja', tags: ['prawo', 'ustawa', 'wniosek'] , verified2026: true },
        { title: 'EduBiurokrata AI', desc: 'Sformalizowane protokoły zebrań z rodzicami oraz zgody.', url: 'edubiurokrata.html?mode=protokol', icon: 'ph-file-doc', color: 'text-blue-500', category: 'biurokracja', tags: ['zebrania', 'protokół', 'zgody'] },
        { title: 'Kreator Opinii (PPP)', desc: 'Zamienia brudnopis w oficjalną Opinię do Poradni z żargonem PPP.', url: 'edudialog.html?mode=ppp', icon: 'ph-signature', color: 'text-rose-500', category: 'biurokracja', tags: ['ppp', 'opinia', 'poradnia'] },
        { title: 'EduSprawozdawca PRO', desc: 'AI analizuje notatki i pliki PDF, by wygenerować sprawozdanie roczne.', url: 'edusprawozdania.html', badge: 'NOWOŚĆ', badgeColor: 'bg-emerald-500', icon: 'ph-presentation-chart', color: 'text-emerald-500', category: 'biurokracja', tags: ['sprawozdanie', 'półrocze', 'rok'] },
        { title: 'Notatki Służbowe', desc: 'Zmienia emocjonalny opis zdarzenia w chłodną, urzędową notatkę.', url: 'edubiurokrata.html?mode=notatka', icon: 'ph-clipboard-text', color: 'text-slate-400', category: 'biurokracja', tags: ['notatka', 'dziennik', 'służbowa'] },
        { title: 'EduOcena AI', desc: 'Kreator Ocen Opisowych. Wyklikaj gotowe zdania bez limitu albo poproś AI o ułożenie tekstu.', url: 'eduocena.html', badge: 'OCENY', badgeColor: 'bg-violet-600', icon: 'ph-user-check', color: 'text-violet-500', category: 'biurokracja', tags: ['ocena', 'opisowa', 'świadectwo'] },
        { title: 'EduKorektor AI (NAZU)', desc: 'Sprawdza tekst ucznia, podając 2 jego mocne strony (zamiast jedynek).', url: 'edukorektor.html', icon: 'ph-target', color: 'text-violet-500', category: 'biurokracja', tags: ['korektor', 'sprawdzanie', 'ocenianie'] },
        { title: 'EduWpisy PRO (Dziennik)', desc: 'Koniec wymyślania! Układa rzeczowe tematy i wpisy do e-dziennika (Librus, Vulcan) z tego, co naprawdę było na zajęciach.', url: 'eduwpisy.html', badge: 'DZIENNIK', badgeColor: 'bg-indigo-600', icon: 'ph-pencil-line', color: 'text-indigo-500', category: 'biurokracja', tags: ['dziennik', 'librus', 'vulcan', 'spe', 'wpisy'] },
        { title: "EduPDF Edytor", desc: "Korektor i wypełniacz plików PDF. Zamazuj błędy, dodawaj własny tekst i twórz puste strony bez psucia oryginalnego układu.", url: "edupdf.html", badge: "NOWOŚĆ", badgeColor: "bg-blue-600", icon: "ph-file-pdf", color: "text-blue-500", category: "biurokracja", tags: ["pdf", "edytor", "dokumenty", "korektor", "wypełniacz"], freeForever: true },
        { title: "EduRaport AI", desc: "Sprawozdania z wycieczek, projektów, zajęć i akcji - z Twoich notatek, bez dopisywania celów i liczb.",url: "eduraport.html",icon: "ph-check-square-offset",color: "text-emerald-500",category: "biurokracja",tags: ["sprawozdanie", "ewaluacja", "wycieczka", "projekt", "innowacja", "dokumenty"],badge: "NOWOŚĆ",badgeColor: "bg-red-500"},
        { title: "EduNotariusz AI", desc: "Notatki służbowe i protokoły: rzeczowy zapis faktów z trudnej rozmowy lub zebrania.", url: "edunotariusz.html",icon: "ph-scales",color: "text-amber-500",category: "biurokracja",tags: ["notatka służbowa", "protokół", "trudne sytuacje", "rodzice", "dokumentacja", "urzędowe"],badge: "NOWOŚĆ",badgeColor: "bg-red-500"},

        // --- ZAJĘCIA I GRY ---
        { title: 'Scenariusz AI PRO', desc: 'Tworzy 45-minutowe konspekty ze skryptem dialogowym dla nauczyciela.', url: 'eduscenariusz.html', badge: 'HIT! PRO', badgeColor: 'bg-emerald-600', icon: 'ph-book-open', color: 'text-emerald-500', category: 'zajecia', tags: ['konspekt', 'scenariusz', 'lekcja'] },
        { title: 'Edukacja Obywatelska AI', desc: 'Debaty i symulacje pod Edukację Obywatelską i Zdrowotną.', url: 'edukacja2025.html?mode=civic', badge: 'ZAKTUALIZOWANE', badgeColor: 'bg-emerald-600', icon: 'ph-sparkle', color: 'text-emerald-500', category: 'zajecia', tags: ['obywatelska', 'zdrowotna', 'debaty'] , verified2026: true },
        { title: 'EduZadania AI', desc: 'Zadania tekstowe z matematyki w ulubionym świecie uczniów – karta A4 z miejscem na obliczenia i rozwiązania krok po kroku, wyniki sprawdzane drugi raz.', url: 'eduzadania.html', badge: 'GRYWALIZACJA', badgeColor: 'bg-sky-500', icon: 'ph-calculator', color: 'text-sky-500', category: 'zajecia', tags: ['matematyka', 'zadania', 'grywalizacja'] },
        { title: 'EduSprawdzian Maker', desc: 'Sprawdzian w grupach A i B z kluczem, przeliczeniem punktów na oceny (progi z WZO) i wersją dostosowaną – z notatki z lekcji. Word i wydruk.', url: 'edusprawdzian.html', icon: 'ph-exam', color: 'text-emerald-500', category: 'zajecia', tags: ['sprawdzian', 'test', 'kartkówka'] },
        { title: "EduKalendarz", desc: "Kalendarz świąt na cały rok szkolny – od Dnia Edukacji Narodowej i 11 listopada po Dzień Kundelka. Gotowe zajęcia „Zero-Prep” na każde święto albo własny temat.", url: "edukalendarz.html", badge: "NOWOŚĆ", badgeColor: "bg-violet-600", icon: "ph-calendar-star", color: "text-violet-500", category: "zajecia", tags: ["kalendarz", "święta nietypowe", "scenariusz", "zajęcia"] },
        { title: 'EduZastępstwo 999', desc: 'Nagłe zastępstwo? Baza kreatywnych gier słownych bez ksera (Zero-Prep).', url: 'eduzastepstwo.html', icon: 'ph-warning-circle', color: 'text-emerald-500', category: 'zajecia', tags: ['zastępstwo', 'gry', 'słowne'] },
        { title: 'EduTimer PRO', desc: 'Wizualny stoper i harmonogram etapów lekcji na tablicę interaktywną.', url: 'edustoper.html', badge: 'NOWOŚĆ', badgeColor: 'bg-amber-500 text-amber-950', icon: 'ph-hourglass', color: 'text-amber-500', category: 'zajecia', tags: ['stoper', 'czas', 'harmonogram'], freeForever: true },
        { title: 'EduTik PRO (Wierszyki i Piosenki)', desc: 'Wpisz temat, a AI ułoży rymujący się wierszyk, piosenkę albo wyliczankę z ilustracją, dopasowane do wieku i nastroju.', url: 'edutik.html', badge: 'GENERATOR', badgeColor: 'bg-fuchsia-600', icon: 'ph-lightbulb', color: 'text-fuchsia-500', category: 'zajecia', tags: ['wierszyki', 'piosenki', 'wyliczanki'] },
        { title: 'EduRymy AI', desc: 'Wpisz dowolne słowo, a AI znajdzie do niego prawdziwe polskie rymy - gotowe do gier, zagadek i ćwiczeń fonologicznych.', url: 'edurymy.html', badge: 'NOWOŚĆ', badgeColor: 'bg-emerald-600', icon: 'ph-text-aa', color: 'text-emerald-400', category: 'zajecia', tags: ['rymy', 'fonologia', 'zabawy językowe', 'wczesnoszkolne'] },
        { title: 'Łowca Fake Newsów', desc: 'Rozwija krytyczne myślenie. AI tworzy fałszywy artykuł do zdemaskowania.', url: 'edukacja2025.html?mode=fake-news', icon: 'ph-detective', color: 'text-emerald-500', category: 'zajecia', tags: ['fake news', 'dziennikarstwo', 'myślenie'] , verified2026: true },
        { title: 'EduPrezentacja PRO', desc: 'Generator prezentacji z eksportem do PPTX. AI układa plan i grafiki do slajdów.', url: 'eduprezentacja.html', badge: 'NOWOŚĆ', badgeColor: 'bg-blue-600', icon: 'ph-projector-screen-chart', color: 'text-blue-500', category: 'zajecia', tags: ['prezentacja', 'slajdy', 'powerpoint'] },
        { title: 'EduKomiks AI', desc: 'Wymyśla opowieść z morałem, rysuje kadry i nakłada komiksowe dymki.', url: 'edukomiks.html', badge: 'NOWOŚĆ', badgeColor: 'bg-yellow-400 text-black', icon: 'ph-chats-teardrop', color: 'text-yellow-500', category: 'zajecia', tags: ['komiks', 'obrazki', 'kreatywne'] },
        { title: 'EduMotywator AI', desc: 'Koniec zadań do domu! Generuje wciągające Karty Wyjścia (Exit Tickets).', url: 'edumotywator.html', badge: 'GRYWALIZACJA', badgeColor: 'bg-fuchsia-600', icon: 'ph-ticket', color: 'text-fuchsia-500', category: 'zajecia', tags: ['karty wyjścia', 'ewaluacja'] },
        { title: 'EduGrupy (Koło Fortuny)', desc: 'Animowane Koło Fortuny do losowania uczniów i dzielenia na równe grupy.', url: 'edugrupy.html', badge: 'GRYWALIZACJA', badgeColor: 'bg-pink-600', icon: 'ph-spinner-gap', color: 'text-pink-500', category: 'zajecia', tags: ['losowanie', 'koło fortuny', 'grupy'], freeForever: true },
        { title: 'EduFiszki i Memory AI', desc: 'Wyciąga słowa kluczowe z tekstu i układa dwustronne fiszki PDF gotowe do druku.', url: 'edufiszki.html', badge: 'HIT!', badgeColor: 'bg-fuchsia-600', icon: 'ph-cards', color: 'text-fuchsia-500', category: 'zajecia', tags: ['fiszki', 'memory', 'nauka'] },
        { title: 'EduGry (Ja Mam)', desc: 'Gra, która ożywi klasę. System łączy podane słowa w zamkniętą pętlę kart.', url: 'edugry.html?mode=jamam', badge: 'ROZRYWKA', badgeColor: 'bg-rose-600', icon: 'ph-game-controller', color: 'text-rose-500', category: 'zajecia', tags: ['ja mam', 'gry'], freeForever: true },
        { title: 'Kreator BINGO', desc: 'Wpisz słówka z lekcji, a system wygeneruje 30 unikalnych plansz BINGO!', url: 'edugry.html?mode=bingo', icon: 'ph-grid-four', color: 'text-indigo-500', category: 'zajecia', tags: ['bingo', 'plansze', 'gry'], freeForever: true },
        { title: 'EduBystrzak AI', desc: 'Wybierz temat. Dostaniesz gotowe karty Dobble (6 kółek na A4) do gry z klasą!', url: 'edubystrzak.html', badge: 'HIT!', badgeColor: 'bg-fuchsia-600', icon: 'ph-lightning', color: 'text-fuchsia-500', category: 'zajecia', tags: ['dobble', 'spostrzegawczość', 'karty'], freeForever: true },
        { title: 'EduEscape PRO', desc: 'Generator fabularnych Escape Roomów. Twórz angażujące karty zagadek i szyfry.', url: 'eduescape.html', icon: 'ph-key', color: 'text-violet-500', category: 'zajecia', tags: ['escape room', 'zagadki', 'szyfry'] },
        { title: 'EduBoxPro Studio', desc: 'Zaawansowany kombajn. Generuje scenariusze TikTok/Reels edukacyjnych.', url: 'studio.html', badge: 'STUDIO', badgeColor: 'bg-fuchsia-600', icon: 'ph-film-strip', color: 'text-fuchsia-500', category: 'zajecia', tags: ['tiktok', 'reels', 'wideo'] },
        { title: 'EduWakacje PRO', desc: 'Zero-Prep dla wychowawców. Generuje plany półkolonii, gry terenowe i ratunkowe zabawy (SOS). Wspiera grupy SPE.', url: 'eduwakacje.html', badge: 'WAKACJE', badgeColor: 'bg-amber-500 text-amber-950', icon: 'ph-sun', color: 'text-amber-500', category: 'zajecia', tags: ['wakacje', 'kolonie', 'półkolonie', 'gry', 'zabawy', 'lato', 'spe'] },
        { title: "EduWystrój AI",desc: "Kreator całych pakietów dekoracyjnych. Generuje gazetki, kodeksy, dekoracje na drzwi i szyldy gotowe do druku i wycięcia.",url: "edudekorator.html",icon: "ph-scissors",color: "text-emerald-600",category: "grafika",tags: ["dekoracje", "gazetki", "wystrój", "kodeks", "drzwi", "plakaty", "przedszkole"],badge: "HIT",badgeColor: "bg-red-500"},

        { title: 'EduKatalog (lista narzędzi do druku)', desc: 'Wszystkie narzędzia EduBox z krótkimi opisami na kilku stronach A4 – do wydruku albo PDF, np. na radę pedagogiczną.', url: 'edukatalog.html', badge: 'NOWOŚĆ', badgeColor: 'bg-emerald-600', icon: 'ph-briefcase', color: 'text-emerald-500', category: 'biurokracja', tags: ['oferta', 'katalog', 'marketing'], freeForever: true },

        // --- GRAFIKA I KREATYWNE ---
        { title: 'EduGenerator PRO', desc: 'Dyplomy w 4 krokach: 13 gotowych okazji (Dzień Chłopaka, Mamy, Pasowanie...), cała lista dzieci naraz, ozdobne tło od AI, druk i PDF.', url: 'edugenerator.html', badge: 'PREMIUM', badgeColor: 'bg-indigo-600', icon: 'ph-certificate', color: 'text-indigo-500', category: 'grafika', tags: ['dyplomy', 'dyplom dla klasy', 'dzień chłopaka', 'dzień mamy', 'pasowanie', 'motywy', 'pdf'] },
        { title: 'EduDyplomy AI', desc: 'Podziękowania dla rodziców, sponsorów i instytucji oraz rymowane dyplomy "z przymrużeniem oka" na koniec roku.', url: 'edudyplomy.html', badge: 'KONIEC ROKU', badgeColor: 'bg-rose-500', icon: 'ph-medal', color: 'text-rose-500', category: 'grafika', tags: ['dyplomy', 'wierszyki', 'zakończenie'] },
        { title: 'Magic Color AI', desc: 'Inteligentny rysownik. Wpisz dowolny pomysł, a AI narysuje go dla Twoich dzieci.', url: 'magiccolor.html', icon: 'ph-magic-wand', color: 'text-pink-500', category: 'grafika', tags: ['kolorowanki', 'rysunki', 'grafika'] },
        { title: 'EduPlakat AI', desc: 'Generator pięknych grafik i plakatów. Opisz scenę, a AI stworzy czystą ilustrację.', url: 'eduplakat.html', badge: 'NOWOŚĆ', badgeColor: 'bg-purple-600', icon: 'ph-image', color: 'text-purple-500', category: 'grafika', tags: ['plakat', 'ilustracja', 'grafika'] },
        { title: 'EduStudio AI', desc: 'Zaawansowane studio graficzne. Wybieraj oświetlenie, kadry i proporcje suwakami.', url: 'edustudio.html', badge: 'PRO', badgeColor: 'bg-indigo-600', icon: 'ph-sliders', color: 'text-indigo-500', category: 'grafika', tags: ['studio', 'grafika', 'kreator'] },
        { title: 'EduGazetka AI', desc: 'Generator wystroju klasy. Gigantyczne litery i 4 gotowe plakaty informacyjne (A4).', url: 'edugazetka.html', badge: 'HIT!', badgeColor: 'bg-teal-600', icon: 'ph-newspaper', color: 'text-teal-500', category: 'grafika', tags: ['gazetka', 'wystrój', 'plakaty'] },
        { title: 'EduBoxPro MagicLetters', desc: 'Profesjonalny generator girland ze wsparciem AI. Własne tła, kształty i tekstury.', url: 'magicletters.html', badge: 'NOWOŚĆ', badgeColor: 'bg-purple-600', icon: 'ph-text-aa', color: 'text-purple-500', category: 'grafika', tags: ['girlandy', 'litery', 'napisy'] },
        { title: 'Kreator Ikon PRO', desc: 'Własna ikona na pulpit, folder albo do aplikacji: z emoji albo narysowana przez AI. Pobierasz PNG lub plik Windows .ICO.', url: 'kreator-ikon.html', icon: 'ph-app-window', color: 'text-slate-400', category: 'grafika', tags: ['ikony', 'ico', 'pulpit'] },
        { title: "EduMalarz AI",desc: "Twój profesjonalny asystent graficzny. Generuje medale, ramki, zaproszenia i naklejki w formatach gotowych do wydruku.",url: "edumalarz.html",icon: "ph-palette",color: "text-pink-500",category: "grafika",tags: ["grafika", "medale", "zaproszenia", "naklejki", "rysunki", "dekoracje", "przedszkole"], badge: "PREMIUM",badgeColor: "bg-purple-600"},
        {  title: 'EduDetox AI', desc: 'Humorystyczny asystent wakacyjny. Wygeneruje dla Ciebie przezabawny autoresponder na Librusa i wystawi certyfikat za przetrwanie roku!',  url: 'edudetox.html',  badge: 'VIRAL', badgeColor: 'bg-teal-500 text-slate-900', icon: 'ph-plant', color: 'text-teal-400', category: 'zajecia', tags: ['wakacje', 'urlop', 'relaks', 'śmieszne', 'humor', 'detox'] }
    ]
};
