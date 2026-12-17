// Hymny grup przedszkolnych (od 18.12.2026) – dane dla hymny-grup.html.
// Teksty piosenek napisane dla EduBox (oryginalne). Nagrania robi właściciel w SUNO, teledyski w swojej aplikacji.
// Hymn pojawia się na stronie dopiero, gdy ma `mp3` (ścieżka w /hymny/). Bez nagrania nazwa grupy prowadzi
// do formularza „powiadom mnie, gdy będzie gotowy”. Nowa grupa = dopisz wpis (slug: małe litery, bez ogonków).
(function () {
  var LISTA = [
    { slug: 'biedronki', nazwa: 'Biedronki', dop: 'Biedronek', emoji: '🐞', odmiany: ['biedronka', 'biedroneczki'],
      z1: ['Mamy kropki na sukienkach,', 'uśmiech w oczach i w piosenkach.', 'Rano wszystkich pozdrawiamy', 'i do zabawy zapraszamy.'],
      ref: ['Hej, Biedronki, my Biedronki,', 'czerwone jak maki z łąki!', 'Razem śpiewać, razem się śmiać,', 'w naszej grupie nikt nie musi się bać.'],
      z2: ['Gdy ktoś smutny – pocieszymy,', 'wszystkie kropki policzymy.', 'Raz i dwa, i trzy, i cztery,', 'każda kropka – uśmiech szczery!'] },
    { slug: 'motylki', nazwa: 'Motylki', dop: 'Motylków', emoji: '🦋', odmiany: ['motyle', 'motylek'],
      z1: ['Skrzydła mamy kolorowe,', 'każde rano – piękne, nowe.', 'Z kwiatka na kwiatek fruwamy,', 'wszystkich mocno przytulamy.'],
      ref: ['Hej, Motylki, my Motylki,', 'wesołe są nasze chwilki!', 'Lekko, lekko w górę lecimy,', 'kolorami się dzielimy!'],
      z2: ['Gdy na dworze deszczyk pada,', 'każdy motyl coś opowiada.', 'Gdy wyjrzy słonko zza chmury,', 'fruwamy aż pod same góry!'] },
    { slug: 'pszczolki', nazwa: 'Pszczółki', dop: 'Pszczółek', emoji: '🐝', odmiany: ['pszczoly', 'pszczolka', 'pszczółka', 'pszczoły'],
      z1: ['Bzy, bzy, bzy, od rana do zmroku', 'brzęczymy wesoło w podskoku.', 'Każda pszczółka ma swój kwiatek,', 'każdy kwiatek – mały światek.'],
      ref: ['Hej, Pszczółki, my Pszczółki,', 'w ulu tańczymy w wesołe kółki!', 'Bzy, bzy, bzy, i słodko, i miło,', 'w naszej grupie zawsze tak było!'],
      z2: ['Gdy coś trudne – pomagamy,', 'razem miodek zbieramy.', 'Wspólna praca, wspólne granie –', 'takie jest nasze zadanie!'] },
    { slug: 'krasnoludki', nazwa: 'Krasnoludki', dop: 'Krasnoludków', emoji: '🧢', odmiany: ['krasnale', 'krasnoludek', 'krasnalki'],
      z1: ['Czerwone czapki mamy na głowie,', 'każdy coś miłego powie.', 'Choć jesteśmy jeszcze mali,', 'dzielni z nas są jak ze stali!'],
      ref: ['Hej, Krasnoludki, wesołe ludki,', 'przegonimy wszystkie smutki!', 'Hop-sa-sa i hop-sa-sa,', 'najlepsza grupa – to my, ha-ha!'],
      z2: ['Znamy w lesie każdą dróżkę,', 'każdy kamyk i jagódkę.', 'Każdy z nas jest pomocny i miły,', 'razem mamy wielkie siły!'] },
    { slug: 'misie', nazwa: 'Misie', dop: 'Misiów', emoji: '🧸', odmiany: ['misiaki', 'misiaczki', 'mis', 'miś', 'misio'],
      z1: ['Mamy brzuszki okrąglutkie', 'i uszka bardzo malutkie.', 'Gdy ktoś płacze – przytulimy', 'i do zabawy zaprosimy.'],
      ref: ['Hej, Misie, mięciutkie Misie,', 'chodź tu bliżej, przytul się!', 'Mrumru, mrumru, cicho sza,', 'misiowy uścisk – ty i ja!'],
      z2: ['Kiedy przyjdzie czas na drzemkę,', 'zanucimy ci piosenkę.', 'A gdy już się obudzimy,', 'znowu razem zatańczymy!'] },
    { slug: 'sloneczka', nazwa: 'Słoneczka', dop: 'Słoneczek', emoji: '☀️', odmiany: ['sloneczko', 'słoneczko', 'slonca'],
      z1: ['Zanim ranek się obudzi,', 'już świecimy dla wszystkich ludzi.', 'Ciepły uśmiech każdy ma,', 'jak promyczek – raz i dwa!'],
      ref: ['Hej, Słoneczka, my Słoneczka,', 'świecimy do każdego okieneczka!', 'Gdzie jesteśmy, tam jest jasno,', 'nawet gdy chmury nad nami zasną.'],
      z2: ['Gdy na dworze szaro, ciemno,', 'z nami zawsze jest przyjemnie.', 'Ciepło dajemy wszystkim wkoło,', 'żeby było wszystkim wesoło!'] },
    { slug: 'zabki', nazwa: 'Żabki', dop: 'Żabek', emoji: '🐸', odmiany: ['zaby', 'żaby', 'zabka', 'żabka'],
      z1: ['Kum, kum, kum, i hop do góry,', 'skaczemy wyżej niż chmury!', 'Przez kałuże, przez strumyki –', 'mamy swoje żabie triki!'],
      ref: ['Hej, Żabki, wesołe Żabki,', 'kumkamy, klaszczemy w łapki!', 'Hop, hop, hop i jeszcze raz,', 'najweselej jest u nas!'],
      z2: ['Kiedy ktoś się przewróci,', 'każda żabka do niego wróci.', 'Razem łapki podamy', 'i dalej skakać zaczynamy!'] },
    { slug: 'jezyki', nazwa: 'Jeżyki', dop: 'Jeżyków', emoji: '🦔', odmiany: ['jeze', 'jeże', 'jezyk', 'jeżyk', 'jezyki'],
      z1: ['Tup, tup, tup, przez liście w lesie', 'każdy jeżyk jabłko niesie.', 'Mamy kolce, ale za to', 'jesteśmy ciepli jak lato!'],
      ref: ['Hej, Jeżyki, my Jeżyki,', 'śpiewamy wesołe wierszyki!', 'Choć mamy kolce na grzbiecie,', 'jesteśmy najmilsi na świecie!'],
      z2: ['Kiedy coś nas przestraszy,', 'w kulkę – hop! – i już nie straszy!', 'Potem znowu się rozwijamy', 'i do zabawy wracamy.'] },
    { slug: 'sowki', nazwa: 'Sówki', dop: 'Sówek', emoji: '🦉', odmiany: ['sowy', 'sowka', 'sówka', 'sowki'],
      z1: ['Uhu, uhu, wielkie oczy –', 'sówka wszystko wnet zobaczy.', 'Liczymy, rysujemy, czytamy,', 'na wszystko odpowiedź znamy!'],
      ref: ['Hej, Sówki, mądre Sówki,', 'ciekawości pełne główki!', 'Uhu, uhu, hej i hop,', 'każdy pomysł – wielki skok!'],
      z2: ['Gdy coś trudne – nie szkodzi,', 'mądra sówka sobie poradzi.', 'Pytamy: Jak? Dlaczego? Gdzie?', 'Każdy z nas wszystko poznać chce!'] },
    { slug: 'wiewiorki', nazwa: 'Wiewiórki', dop: 'Wiewiórek', emoji: '🐿️', odmiany: ['wiewiorka', 'wiewiórka', 'wiewiorki'],
      z1: ['Rude kitki, zwinne łapki,', 'zbieramy orzechy do czapki!', 'Skok na drzewo, skok na płot,', 'szybcy jesteśmy jak kot!'],
      ref: ['Hej, Wiewiórki, my Wiewiórki,', 'skaczemy wyżej niż chmurki!', 'Hop na gałąź, hop na pień,', 'wesoły z nami każdy dzień!'],
      z2: ['Orzeszkami się dzielimy,', 'nikogo nie zostawimy.', 'Gdy zimą śnieg spada z nieba,', 'mamy wszystko, czego trzeba!'] },
    { slug: 'tygryski', nazwa: 'Tygryski', dop: 'Tygrysków', emoji: '🐯', odmiany: ['tygrysy', 'tygrysek', 'tygryski'],
      z1: ['Mamy paski na ubranku', 'i ryczymy już od ranka!', 'Wrrr! – nie bój się nas wcale,', 'bawimy się wspaniale!'],
      ref: ['Hej, Tygryski, my Tygryski,', 'w oczach mamy wesołe błyski!', 'Skok i sus, i jeszcze raz,', 'najodważniej jest u nas!'],
      z2: ['Kiedy ktoś się czegoś boi,', 'obok niego tygrys stoi.', 'Bo tygryski mają w sobie', 'wielkie serca – mówię tobie!'] },
    { slug: 'kotki', nazwa: 'Kotki', dop: 'Kotków', emoji: '🐱', odmiany: ['koty', 'kotek', 'kociaki', 'kociaczki'],
      z1: ['Miau, miau, miau, o poranku', 'przeciągamy się na dywanku.', 'Potem kłębek gonimy', 'i cichutko mruczymy.'],
      ref: ['Hej, Kotki, wesołe Kotki,', 'mruczymy, robimy psotki!', 'Mrrr, mrrr, łapki w górę,', 'kotki przeganiają chmurę!'],
      z2: ['Na parapecie w słońcu leżymy,', 'ciepełkiem się dzielimy.', 'Gdy coś spadnie – ojej, bęc!', 'Kotek mówi: przepraszam więc!'] },
    { slug: 'muchomorki', nazwa: 'Muchomorki', dop: 'Muchomorków', emoji: '🍄', odmiany: ['muchomory', 'muchomorek', 'grzybki'],
      z1: ['Czapki w kropki, nóżki białe –', 'grzybki z nas są doskonałe!', 'Gdy deszczyk zrosi trawę,', 'rośniemy do nieba prawie!'],
      ref: ['Hej, Muchomorki, my Muchomorki,', 'z lasu biegniemy na wszystkie górki!', 'Kropka tu i kropka tam,', 'najweselej jest tu nam!'],
      z2: ['Przychodzą do nas zwierzątka,', 'chcą się bawić od początku.', 'Jeż, wiewiórka, sarna, lis –', 'wszyscy tańczą z nami dziś!'] },
    { slug: 'stokrotki', nazwa: 'Stokrotki', dop: 'Stokrotek', emoji: '🌼', odmiany: ['stokrotka', 'stokrotki'],
      z1: ['Rano płatki otwieramy,', 'słońcu buzie nadstawiamy.', 'Na łące rośniemy razem,', 'każda z nas jest jak obrazek.'],
      ref: ['Hej, Stokrotki, my Stokrotki,', 'białe płatki, środek słodki!', 'Lekki wietrzyk nas kołysze,', 'każdy nasze śmiechy słyszy!'],
      z2: ['Wieczorem płatki chowamy,', 'dobranoc łące śpiewamy.', 'A gdy rano słonko wstanie,', 'znowu zacznie się śpiewanie!'] },
    { slug: 'delfinki', nazwa: 'Delfinki', dop: 'Delfinków', emoji: '🐬', odmiany: ['delfiny', 'delfinek'],
      z1: ['Plum! – do wody, plum! – do fali,', 'pływamy hen, w niebieskiej dali!', 'Słońce na nas mruga z góry,', 'a my skaczemy aż pod chmury!'],
      ref: ['Hej, Delfinki, my Delfinki,', 'skaczemy wesoło jak sprężynki!', 'Fala w lewo, fala w prawo,', 'każdy delfin klaszcze: brawo!'],
      z2: ['Zawsze płyniemy całą gromadą,', 'to jest delfinów zasada.', 'Nikt nie zostaje z tyłu sam,', 'bo dobrze razem jest nam!'] },
    { slug: 'pajacyki', nazwa: 'Pajacyki', dop: 'Pajacyków', emoji: '🤸', odmiany: ['pajace', 'pajacyk'],
      z1: ['Ręce w górę, nogi w bok,', 'jeden, dwa – i jeszcze skok!', 'Kolorowe mamy stroje', 'i wesołe miny swoje.'],
      ref: ['Hej, Pajacyki, my Pajacyki,', 'robimy śmieszne fiki-miki!', 'Hop i hop, i znów do góry,', 'śmiechu mamy pełne wory!'],
      z2: ['Gdy ktoś smutny – fiku-miku,', 'już się śmieje do rozpuku!', 'Podskakujemy, machamy', 'i wszystkich do tańca zapraszamy!'] },
    { slug: 'skrzaty', nazwa: 'Skrzaty', dop: 'Skrzatów', emoji: '🌲', odmiany: ['skrzat', 'skrzaciki', 'lesne skrzaty', 'leśne skrzaty'],
      z1: ['W lesie mamy małe chatki,', 'wokół rosną piękne kwiatki.', 'Każdy skrzat ma swoją czapkę', 'i pomocną małą łapkę.'],
      ref: ['Hej, Skrzaty, leśne Skrzaty,', 'wesołe jak polne kwiaty!', 'Tupu-tupu, raz i dwa,', 'każdy skrzat swój domek ma!'],
      z2: ['Gdy ktoś zgubi swoją drogę,', 'skrzaty zawsze mu pomogą.', 'Latarenką poświecimy', 'i do domu odprowadzimy.'] },
    { slug: 'zajaczki', nazwa: 'Zajączki', dop: 'Zajączków', emoji: '🐰', odmiany: ['zajace', 'zające', 'zajaczek', 'zajączek', 'kroliczki', 'króliczki'],
      z1: ['Długie uszka, ogon mały,', 'skaczemy przez las cały.', 'Marchewkę lubimy chrupać', 'i wesoło w miejscu tupać!'],
      ref: ['Hej, Zajączki, my Zajączki,', 'skaczemy przez wszystkie łączki!', 'Hop, hop, w górę rączki,', 'tak się bawią nasze Zajączki!'],
      z2: ['Kiedy razem się trzymamy,', 'to ze wszystkim radę damy!', 'Słabszym łapkę podajemy,', 'razem dalej wnet skaczemy.'] },
    { slug: 'kaczuszki', nazwa: 'Kaczuszki', dop: 'Kaczuszek', emoji: '🦆', odmiany: ['kaczki', 'kaczuszka'],
      z1: ['Kwa, kwa, kwa – idziemy w rzędzie,', 'zawsze razem, zawsze wszędzie!', 'Pluskamy się w stawie z rana,', 'każda kaczka roześmiana!'],
      ref: ['Hej, Kaczuszki, my Kaczuszki,', 'mamy żółte, śmieszne nóżki!', 'Człap i człap, i kwa, kwa, kwa,', 'najweselsza grupa – ta!'],
      z2: ['Deszczyk pada? Nic nie szkodzi!', 'Kaczka w deszczu sobie chodzi.', 'Otrzepiemy piórka – trzep!', 'I do tańca – hop i hep!'] },
    { slug: 'rybki', nazwa: 'Rybki', dop: 'Rybek', emoji: '🐠', odmiany: ['ryby', 'rybka', 'zlote rybki', 'złote rybki'],
      z1: ['Kolorowe łuski mamy,', 'w wodzie wesoło pływamy.', 'Bul, bul, bul – bąbelki lecą,', 'a w nich małe słonka świecą.'],
      ref: ['Hej, Rybki, kolorowe Rybki,', 'machamy płetwą zza szybki!', 'Bul, bul w lewo, bul, bul w prawo,', 'cała grupa pływa żwawo!'],
      z2: ['Choć my rybki mówić nie umiemy,', 'uśmiechem wszystko powiemy!', 'Płyniemy razem – raz i dwa,', 'każda rybka przyjaciela ma!'] },
    { slug: 'gwiazdeczki', nazwa: 'Gwiazdeczki', dop: 'Gwiazdeczek', emoji: '⭐', odmiany: ['gwiazdki', 'gwiazdy', 'gwiazdka'],
      z1: ['Gdy wieczorem niebo ciemne,', 'świecimy – jest przyjemnie!', 'Mrugamy do wszystkich z góry', 'zza najmniejszej nawet chmury.'],
      ref: ['Hej, Gwiazdeczki, my Gwiazdeczki,', 'świecimy jak małe lampeczki!', 'Mrug, mrug, mrug – i świecimy,', 'wszystkim drogę rozjaśnimy!'],
      z2: ['Każda z nas jest trochę inna', 'i każda świecić tu powinna!', 'Razem tworzymy niebo całe,', 'jasne, piękne, doskonałe!'] },
    { slug: 'promyczki', nazwa: 'Promyczki', dop: 'Promyczków', emoji: '✨', odmiany: ['promyki', 'promyczek', 'promienie'],
      z1: ['Rano przez okno wpadamy,', 'wszystkich ciepło witamy.', 'Kto zaspany – obudzimy', 'i do zabawy zachęcimy!'],
      ref: ['Hej, Promyczki, my Promyczki,', 'mamy rumiane policzki!', 'Blask i ciepło, śmiech i śpiew –', 'to jest nasz wesoły zew!'],
      z2: ['Gdy deszczyk kapie z chmurki,', 'tęczą zdobimy podwórki!', 'Siedem kolorów mamy,', 'wszystkim je rozdajemy!'] },
    { slug: 'jagodki', nazwa: 'Jagódki', dop: 'Jagódek', emoji: '🫐', odmiany: ['jagody', 'jagodka', 'jagódka'],
      z1: ['Granatowe, okrąglutkie,', 'jesteśmy słodkie i malutkie.', 'W lesie razem wyrastamy,', 'ciepłe słonko uwielbiamy.'],
      ref: ['Hej, Jagódki, my Jagódki,', 'słodkie są nasze przygódki!', 'Jedna, druga, trzecia, czwarta –', 'każda jagódka coś warta!'],
      z2: ['Kiedy ktoś nas spróbuje,', 'od razu uśmiech poczuje.', 'Słodycz dajemy każdemu,', 'bo tak już jest – po jagodowemu!'] },
    { slug: 'mrowki', nazwa: 'Mrówki', dop: 'Mrówek', emoji: '🐜', odmiany: ['mrowka', 'mrówka', 'mróweczki', 'mroweczki'],
      z1: ['Raz, dwa, raz, dwa – maszerujemy,', 'wszystko razem udźwigniemy!', 'Każdą rzecz na miejsce odniesiemy,', 'porządek lubimy – to wiemy!'],
      ref: ['Hej, Mrówki, my Mrówki,', 'zwinne łapki, sprytne główki!', 'Jedna mała, druga mała,', 'razem – siła doskonała!'],
      z2: ['Gdy coś ciężkie – pomożemy,', 'razem wszystko przeniesiemy.', 'Bo w mrowisku tak się dzieje:', 'każdy z każdym się śmieje!'] },
    { slug: 'pingwinki', nazwa: 'Pingwinki', dop: 'Pingwinków', emoji: '🐧', odmiany: ['pingwiny', 'pingwinek'],
      z1: ['Czarne fraczki, białe brzuszki,', 'tupią nasze małe nóżki!', 'Na brzuszkach po lodzie – szuuu!', 'Pingwinki zjeżdżają w dół!'],
      ref: ['Hej, Pingwinki, my Pingwinki,', 'drepczemy, robimy śmieszne minki!', 'Kiwu, kiwu, tup i tup,', 'pingwinkowy mamy klub!'],
      z2: ['Kiedy wieje mroźny wiatr,', 'ciepło w gromadce – to nasz świat!', 'Blisko siebie się trzymamy', 'i nikomu zmarznąć nie damy!'] },
    { slug: 'sloniki', nazwa: 'Słoniki', dop: 'Słoników', emoji: '🐘', odmiany: ['slonie', 'słonie', 'slonik', 'słonik'],
      z1: ['Tupu-tup – to my idziemy,', 'całą ziemię rozbujemy!', 'Wodą z trąbki się pryskamy,', 'w kałużach tańce zaczynamy!'],
      ref: ['Hej, Słoniki, my Słoniki,', 'trąbimy głośne okrzyki!', 'Tu-tu-ru-tu, trąbka gra,', 'wielka przyjaźń – ty i ja!'],
      z2: ['Słoń pamięta wszystko, wiesz?', 'Każde imię, każdy wiersz!', 'Pamiętamy też, że trzeba', 'dzielić się kawałkiem chleba.'] },
    { slug: 'lwiatka', nazwa: 'Lwiątka', dop: 'Lwiątek', emoji: '🦁', odmiany: ['lwy', 'lwiatko', 'lwiątko', 'lewki', 'lwiatka'],
      z1: ['Złote grzywki, bystre oczy,', 'każde lwiątko w górę skoczy!', 'Ryczymy: wrrr! – z całych sił,', 'żeby każdy dzielny był.'],
      ref: ['Hej, Lwiątka, my Lwiątka,', 'najodważniejsze zwierzątka!', 'Wrrr i hop, i susem w przód,', 'z nami każdy dzień to cud!'],
      z2: ['Lew to król – lecz dobry król,', 'z każdym dzieli chleb i stół.', 'Nikogo nie zostawiamy,', 'wszystkich w kręgu zapraszamy!'] },
    { slug: 'truskawki', nazwa: 'Truskawki', dop: 'Truskawek', emoji: '🍓', odmiany: ['truskawka', 'truskaweczki', 'poziomki'],
      z1: ['Czerwone, słodkie, pachnące,', 'rośniemy w ogródku na słońcu.', 'Ziarenka mamy jak kropeczki,', 'dla wszystkich mamy uśmieszki.'],
      ref: ['Hej, Truskawki, my Truskawki,', 'kochamy wszystkie zabawki!', 'Mniam i mniam, i jeszcze mniam,', 'słodki uśmiech daję wam!'],
      z2: ['Kiedy lato się zaczyna,', 'zbiera się cała rodzina.', 'W koszyczku razem siedzimy,', 'słodkie uściski dzielimy!'] },
    { slug: 'wisienki', nazwa: 'Wisienki', dop: 'Wisienek', emoji: '🍒', odmiany: ['wisnie', 'wiśnie', 'wisienka', 'czeresienki', 'czereśnie'],
      z1: ['Rośniemy parami na gałązce,', 'trzymając się mocno za rączki.', 'Czerwone buzie, błysk w oku –', 'wisienki skaczą w podskoku!'],
      ref: ['Hej, Wisienki, my Wisienki,', 'śpiewamy najsłodsze piosenki!', 'Czerwone, okrągłe i lśniące,', 'jak małe, wesołe słońce!'],
      z2: ['Gdy wiatr gałązką zakręci,', 'huśtamy się – wszyscy uśmiechnięci!', 'Hop do góry, hop do dołu,', 'bawimy się wszyscy pospołu!'] },
    { slug: 'kasztanki', nazwa: 'Kasztanki', dop: 'Kasztanków', emoji: '🌰', odmiany: ['kasztany', 'kasztanek', 'kasztaniaki'],
      z1: ['Bęc! – jesienią z drzewa spadamy,', 'błyszczące brązowe ubranka mamy.', 'Z kasztanów robimy ludziki,', 'ślimaki, jeże i koniki!'],
      ref: ['Hej, Kasztanki, my Kasztanki,', 'zjeżdżamy z górki jak sanki!', 'Turlu-turlu, bęc i bęc,', 'kto się z nami bawić chce?'],
      z2: ['Kolczasty płaszczyk zdejmujemy', 'i – hop! – na świat wyskakujemy!', 'Każdy kasztanek inny ma kształt,', 'a razem tańczymy wesoły walc!'] }
  ];

  // Jak brzmi piosenka w SUNO (pole „Style of Music”). Wspólne dla serii, żeby hymny brzmiały jak jedna rodzina.
  var STYL_SUNO = "happy children's song, Polish lyrics, cheerful female lead vocal with kids choir on chorus, bright acoustic pop, ukulele, glockenspiel, hand claps, 112 bpm, simple catchy melody for preschool, clear diction";

  function bezOgonkow(s) {
    return String(s || '').toLowerCase().trim()
      .replace(/[ąàá]/g, 'a').replace(/ć/g, 'c').replace(/ę/g, 'e').replace(/ł/g, 'l').replace(/ń/g, 'n')
      .replace(/[óò]/g, 'o').replace(/ś/g, 's').replace(/[źż]/g, 'z').replace(/\s+/g, ' ');
  }

  function znajdz(tekst) {
    var k = bezOgonkow(tekst).replace(/^(grupa|grupy|hymn|piosenka)\s+/, '');
    if (!k) return null;
    for (var i = 0; i < LISTA.length; i++) {
      var h = LISTA[i];
      if (h.slug === k || bezOgonkow(h.nazwa) === k || bezOgonkow(h.dop) === k) return h;
      for (var j = 0; j < h.odmiany.length; j++) if (bezOgonkow(h.odmiany[j]) === k) return h;
    }
    return null;
  }

  // Tekst z tagami SUNO ([Verse], [Chorus]) – do wklejenia w „Lyrics”.
  function tekstSuno(h) {
    return ['[Verse 1]'].concat(h.z1, ['', '[Chorus]'], h.ref, ['', '[Verse 2]'], h.z2, ['', '[Chorus]'], h.ref,
      ['', '[Outro]', 'To my – ' + h.nazwa + '! Hej!']).join('\n');
  }

  var api = { LISTA: LISTA, STYL_SUNO: STYL_SUNO, znajdz: znajdz, bezOgonkow: bezOgonkow, tekstSuno: tekstSuno };
  if (typeof window !== 'undefined') window.EduHymny = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
