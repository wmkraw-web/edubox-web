import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js';
import { getAuth, signInAnonymously, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js';
import { getFirestore, collection, addDoc, onSnapshot, serverTimestamp, doc, setDoc, increment } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js';
import DOMPurify from 'https://cdn.jsdelivr.net/npm/dompurify@3.2.7/dist/purify.es.mjs';

// 1. WSPÓLNA KONFIGURACJA FIREBASE
const FIREBASE_CONFIG = {
    apiKey: "AIzaSyDL_mvepNJjMmZYQzifN2cXzoKwCE8jNd0",
    authDomain: "edubox-pro.firebaseapp.com",
    projectId: "edubox-pro",
    storageBucket: "edubox-pro.firebasestorage.app",
    messagingSenderId: "570263845714",
    appId: "1:570263845714:web:0b029211f7af071b66988b"
};

const APP_ID = "eduboxpro";
// Teksty: 5 darmowych generowań DZIENNIE, wspólnie dla całego EduBox (od 10.2026; wcześniej
// jednorazowa pula 3, która zniechęcała nowych użytkowników). Grafiki: jednorazowa pula 1
// (najdroższe w dobrej jakości). Nowy klucz = każdy dostaje świeży start po zmianie modelu.
const TEXT_TRIAL_LIMIT = 5;
const IMAGE_TRIAL_LIMIT = 1;
const TEXT_TRIAL_KEY = 'eduboxDailyTextV2';
const IMAGE_TRIAL_KEY = 'eduboxTrialImageV1';

// Data lokalna (nie UTC), żeby pula odnawiała się o północy czasu polskiego.
const localDate = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const readTrialCount = (key) => {
    try {
        const stored = localStorage.getItem(key);
        if (!stored) return 0;
        const parsed = JSON.parse(stored);
        // Pula tekstowa jest dzienna: licznik z innego dnia = 0.
        if (key === TEXT_TRIAL_KEY && (!parsed || parsed.date !== localDate())) return 0;
        const count = Number(typeof parsed === 'number' ? parsed : parsed.count);
        return Number.isFinite(count) && count > 0 ? Math.floor(count) : 0;
    } catch (e) {
        return 0;
    }
};

const saveTrialCount = (key, count) => {
    const value = key === TEXT_TRIAL_KEY ? { date: localDate(), count } : { count };
    localStorage.setItem(key, JSON.stringify(value));
};

// Zwrot darmowego użycia, gdy zapytanie do AI się nie udało (awaria serwera, brak internetu, 429).
// Narzędzia zdejmują użycie PRZED wysłaniem zapytania, więc bez tego błąd serwera zabierał nauczycielowi
// 1 z 5 dziennych generowań (albo jedyną darmową grafikę). Zwracamy tylko, gdy nieudane zapytanie ruszyło
// tuż po zdjęciu użycia; jeśli ponowiona próba tego samego generowania się uda, użycie wraca na licznik.
const CHARGE_WINDOW_MS = 8000;
const lastCharge = { [TEXT_TRIAL_KEY]: null, [IMAGE_TRIAL_KEY]: null };
const noteCharge = (key) => { lastCharge[key] = { at: Date.now(), done: false, refunded: false }; };
const chargeForRequest = (path) => {
    const key = path === '/api/chat' ? TEXT_TRIAL_KEY : (path === '/api/generate' || path === '/api/malarz') ? IMAGE_TRIAL_KEY : null;
    const charge = key && lastCharge[key];
    return charge && !charge.done && Date.now() - charge.at <= CHARGE_WINDOW_MS ? { key, charge } : null;
};
const settleCharge = (entry, ok) => {
    if (!entry) return;
    const { key, charge } = entry;
    if (charge !== lastCharge[key]) return;
    if (ok) {
        if (charge.refunded) saveTrialCount(key, readTrialCount(key) + 1);
        charge.done = true;
    } else if (!charge.done && !charge.refunded) {
        charge.refunded = true;
        charge.at = Date.now(); // ponowna próba w tym samym generowaniu nadal należy do tego użycia
        saveTrialCount(key, Math.max(0, readTrialCount(key) - 1));
    } else return;
    try { if (typeof window.updateGlobalLimitDisplay === 'function') window.updateGlobalLimitDisplay(); } catch (e) {}
};

// Starsze aplikacje zapisują liczniki pod własnymi nazwami albo w formacie
// { date, count }. Mostek poniżej kieruje je do tej samej, wspólnej puli.
// Dzięki temu nie trzeba ryzykownie przebudowywać działających generatorów.
// Przesunięcie = (limit zapisany w aplikacji) - (limit puli). Od 10.2026 wszystkie aplikacje
// tekstowe mają limit 5 = limit puli, więc przesunięcia tekstowe są zerowe.
const LEGACY_TEXT_COUNTER_OFFSETS = new Map([
    ['edubox_edudetox_ai', 0],
    ['edubox_edukalendarz_ai', 0],
    ['edubox_edunotariusz_ai', 0],
    ['edubox_eduraport_ai', 0],
    ['edubox_eduwakacje_ai', 0],
    ['edubox_eduwpisy_ai', 0]
]);
const LEGACY_IMAGE_COUNTER_OFFSETS = new Map([
    ['edubox_edubajka_ai', 1],
    ['edubox_eduwystroj_ai', 2],
    ['edubox_edumalarz_ai', 2]
]);
// (Usunięto LEGACY_DAILY_TEXT_PAGES - od 10.2026 aplikacje dzienne nie potrzebują przesunięcia.)
const LEGACY_IMAGE_DATE_PAGES = new Set([
    'asystent-pedagoga.html', 'edubajka.html', 'edugazetka.html'
]);
const LEGACY_IMAGE_CORE_LIMIT_2_PAGES = new Set([
    'edudekorator.html', 'edugenerator.html', 'edumalarz.html',
    'eduprezentacja.html', 'eduterapia.html'
]);

const installLegacyTrialBridge = () => {
    try {
        if (typeof Storage === 'undefined') return;
        const storagePrototype = Storage.prototype;
        if (storagePrototype.__eduboxTrialBridgeV1) return;

        const nativeGetItem = storagePrototype.getItem;
        const nativeSetItem = storagePrototype.setItem;
        // Aplikacje „dzienne” porównują datę z new Date().toISOString() - podajemy ją w tym samym formacie.
        const currentDate = () => new Date().toISOString().split('T')[0];
        const currentPage = () => (typeof location === 'undefined' ? '' : location.pathname.split('/').pop());

        storagePrototype.getItem = function(key) {
            if (key === 'eduboxUsage') {
                return JSON.stringify({ date: currentDate(), count: Math.min(TEXT_TRIAL_LIMIT, readTrialCount(TEXT_TRIAL_KEY)) });
            }
            if (key === 'eduboxImageUsage') {
                return JSON.stringify({ date: currentDate(), count: Math.min(2, readTrialCount(IMAGE_TRIAL_KEY) + 1) });
            }
            if (LEGACY_TEXT_COUNTER_OFFSETS.has(key)) {
                return String(readTrialCount(TEXT_TRIAL_KEY) + LEGACY_TEXT_COUNTER_OFFSETS.get(key));
            }
            if (LEGACY_IMAGE_COUNTER_OFFSETS.has(key)) {
                return String(readTrialCount(IMAGE_TRIAL_KEY) + LEGACY_IMAGE_COUNTER_OFFSETS.get(key));
            }
            return nativeGetItem.call(this, key);
        };

        storagePrototype.setItem = function(key, value) {
            let trialKey = null;
            let count = null;

            if (key === 'eduboxUsage' || key === 'eduboxImageUsage') {
                const parsed = JSON.parse(value || '{}');
                count = Number(parsed.count);
                trialKey = key === 'eduboxUsage' ? TEXT_TRIAL_KEY : IMAGE_TRIAL_KEY;
                // Aplikacje z kluczem 'eduboxUsage' mają DAILY_LIMIT = 5 = limit puli, więc bez przesunięcia.
                if (key === 'eduboxImageUsage' && LEGACY_IMAGE_DATE_PAGES.has(currentPage())) {
                    count -= 1;
                }
            } else if (LEGACY_TEXT_COUNTER_OFFSETS.has(key) || LEGACY_IMAGE_COUNTER_OFFSETS.has(key)) {
                count = Number(value);
                if (LEGACY_TEXT_COUNTER_OFFSETS.has(key)) {
                    count -= LEGACY_TEXT_COUNTER_OFFSETS.get(key);
                    trialKey = TEXT_TRIAL_KEY;
                } else {
                    count -= LEGACY_IMAGE_COUNTER_OFFSETS.get(key);
                    trialKey = IMAGE_TRIAL_KEY;
                }
            }

            if (trialKey && Number.isFinite(count)) {
                const safeCount = Math.max(0, Math.floor(count));
                if (safeCount > readTrialCount(trialKey)) noteCharge(trialKey); // zwrot przy nieudanym zapytaniu
                const stored = trialKey === TEXT_TRIAL_KEY ? { date: localDate(), count: safeCount } : { count: safeCount };
                nativeSetItem.call(this, trialKey, JSON.stringify(stored));
                // Licznik w menu od razu po zapisie – inaczej pokazywał „1 / 1”, choć grafika była już wykorzystana.
                setTimeout(() => { try { if (typeof window.updateGlobalLimitDisplay === 'function') window.updateGlobalLimitDisplay(); } catch (e) {} }, 0);
            }
            return nativeSetItem.call(this, key, value);
        };

        Object.defineProperty(storagePrototype, '__eduboxTrialBridgeV1', { value: true });
    } catch (error) {
        console.warn('Nie udało się uruchomić mostka limitów EduBox.', error);
    }
};

installLegacyTrialBridge();

// Wyznacza klucz aktualnego tygodnia (np. "2026-W33") - do statystyk "najpopularniejsze w tym tygodniu"
const getWeekKey = () => {
    const d = new Date();
    const oneJan = new Date(d.getFullYear(), 0, 1);
    const week = Math.ceil((((d - oneJan) / 86400000) + oneJan.getDay() + 1) / 7);
    return `${d.getFullYear()}-W${week}`;
};

// Zmienne wewnętrzne
let app, auth, db, currentUser = null;
let isInitialized = false;
let pendingGlobalCounterIncrement = 0;
let isFlushingGlobalCounter = false;

// --- Bot błędów: łapanie nieobsłużonych błędów JS na żywo, do szybszej diagnozy ---
// Zbiera WYŁĄCZNIE dane techniczne (treść błędu, plik, linijka, adres strony) - żadnego
// e-maila, IP ani treści, którą użytkownik wpisał w formularzu. Zapisuje do tej samej
// publicznej kolekcji co Giełda Wzorów (artifacts/eduboxpro/public/data/...), a
// .github/workflows/health-check.yml robi z tego okresowe podsumowanie mailem.
let pendingErrorReports = [];
let isFlushingErrorReports = false;
const seenErrorSignatures = new Set();
const MAX_ERROR_REPORTS_PER_LOAD = 5; // bezpiecznik na pętlę błędów (np. render w kółko)

const TRACKED_AI_ENDPOINTS = new Set([
    '/api/chat',
    '/api/generate',
    '/api/malarz',
    '/api/upscale',
    '/api/describe-image',
    '/api/ewa-generate'
]);

const parseRequestBody = (body) => {
    if (typeof body !== 'string') return null;
    try { return JSON.parse(body); } catch (error) { return null; }
};

const shouldTrackSuccessfulAiRequest = (input, init = {}) => {
    try {
        const rawUrl = typeof input === 'string' || input instanceof URL ? String(input) : input?.url;
        if (!rawUrl) return false;
        const url = new URL(rawUrl, window.location.origin);
        if (url.origin !== window.location.origin || !TRACKED_AI_ENDPOINTS.has(url.pathname)) return false;

        const method = String(init.method || input?.method || 'GET').toUpperCase();
        if (method !== 'POST') return false;

        const body = parseRequestBody(init.body);
        if (url.pathname === '/api/chat' && (body?.mode === 'tts' || body?.mode === 'verify')) return false;
        if (url.pathname === '/api/ewa-generate' && body?.type === 'video-status') return false;
        return true;
    } catch (error) {
        return false;
    }
};

const flushGlobalCounter = async () => {
    if (!db || !currentUser || isFlushingGlobalCounter || pendingGlobalCounterIncrement < 1) return;

    const amount = pendingGlobalCounterIncrement;
    pendingGlobalCounterIncrement = 0;
    isFlushingGlobalCounter = true;
    const statsRef = doc(db, 'artifacts', APP_ID, 'public', 'data', 'stats', 'global_counter');

    try {
        await setDoc(statsRef, { total: increment(amount) }, { merge: true });
    } catch (error) {
        pendingGlobalCounterIncrement += amount;
        console.warn('Nie udało się zapisać statystyki wygenerowanych materiałów.', error);
    } finally {
        isFlushingGlobalCounter = false;
    }
};

const BOT_ERROR = /Object Not Found Matching Id:\d+, MethodName:\w+, ParamCount:\d+/;
const buildErrorSignature = (message, source, lineno) => `${message}|${source}|${lineno}`;

// Odkłada błąd do wysłania (jeśli Firebase jeszcze nie gotowe, poczeka do zalogowania
// anonimowego - patrz onAuthStateChanged w EduBoxCore.init). Nigdy nie rzuca dalej -
// błąd w samym łapaczu błędów nie może wywrócić strony.
const queueClientError = (message, source, lineno, colno, stack) => {
    try {
        if (!message) return;
        // Boty na silniku CefSharp (np. skaner linków w Outlooku) sypią tym komunikatem na każdej
        // stronie, którą prześwietlają. To nie błąd EduBoxa ani nauczyciela, więc nie trafia do raportu.
        if (BOT_ERROR.test(message)) return;
        const signature = buildErrorSignature(message, source, lineno);
        if (seenErrorSignatures.has(signature)) return; // ten sam błąd nie zasypuje bazy wielokrotnie
        if (seenErrorSignatures.size >= MAX_ERROR_REPORTS_PER_LOAD) return;
        seenErrorSignatures.add(signature);

        // Tylko ścieżka pliku (bez domeny) i krótki stos wywołań - to informacje o KODZIE,
        // nie o użytkowniku ani o tym, co wpisał w formularzu.
        // Bez parametrów adresu (fbclid i inne identyfikatory kliknięć) – w pliku i w stosie wywołań.
        const bezParametrow = (t) => t.replace(/(https?:\/\/[^\s?#)]+)[?#][^\s)]*?(:\d+:\d+)?(?=[\s)]|$)/g, '$1$2');
        const relativeSource = typeof source === 'string' ? source.replace(window.location.origin, '').split(/[?#]/)[0] : '';
        pendingErrorReports.push({
            message: String(message).slice(0, 500),
            source: relativeSource.slice(0, 200),
            lineno: Number(lineno) || 0,
            colno: Number(colno) || 0,
            stack: typeof stack === 'string' ? bezParametrow(stack).slice(0, 500) : '',
            page: window.location.pathname,
            createdAt: serverTimestamp()
        });
        flushErrorReports();
    } catch (e) { /* patrz komentarz wyżej - celowo bez rzucania dalej */ }
};

const flushErrorReports = async () => {
    if (!db || !currentUser || isFlushingErrorReports || pendingErrorReports.length === 0) return;
    isFlushingErrorReports = true;
    const batch = pendingErrorReports;
    pendingErrorReports = [];
    try {
        const errorsRef = collection(db, 'artifacts', APP_ID, 'public', 'data', 'error_reports');
        await Promise.all(batch.map(report => addDoc(errorsRef, report).catch(() => {})));
    } finally {
        isFlushingErrorReports = false;
        if (pendingErrorReports.length > 0) flushErrorReports();
    }
};

if (typeof window !== 'undefined') {
    window.addEventListener('error', (event) => {
        // "Script error." bez szczegółów = błąd ze skryptu spoza naszej domeny (np. rozszerzenie
        // przeglądarki użytkownika) - przeglądarka celowo chowa detale, więc taki wpis i tak
        // niczego by nie powiedział.
        if (!event.message || event.message === 'Script error.') return;
        queueClientError(event.message, event.filename, event.lineno, event.colno, event.error?.stack);
    });
    window.addEventListener('unhandledrejection', (event) => {
        const reason = event.reason;
        const message = reason instanceof Error ? reason.message : String(reason);
        queueClientError(`Unhandled promise rejection: ${message}`, window.location.pathname, 0, 0, reason?.stack);
    });
}

// Sprawdza i czyści wygasły bonusowy dostęp PRO (np. nagroda za polecenie znajomego).
// Dotyczy WYŁĄCZNIE kont, które dostały czasowy bonus (eduboxBonusUntil ustawione) —
// nigdy nie rusza stałego, jednorazowo wykupionego dostępu PRO (ten nie ma tego klucza).
const checkAndExpireBonusPro = () => {
    try {
        const bonusUntil = localStorage.getItem('eduboxBonusUntil');
        if (!bonusUntil) return;
        if (new Date(bonusUntil).getTime() < Date.now()) {
            localStorage.removeItem('eduboxBonusUntil');
            localStorage.removeItem('eduboxProStatus');
            localStorage.removeItem('eduboxProCode');
        }
    } catch (e) {}
};

// Ucieczka znaków specjalnych HTML - pierwszy i obowiązkowy krok przed jakimkolwiek
// wstawieniem tekstu z AI/użytkownika do DOM przez innerHTML/dangerouslySetInnerHTML.
// Bez tego kroku znaczniki takie jak <img onerror=...> wykonują się w kontekście strony
// (patrz audyt bezpieczeństwa - sekcja "DOM-based XSS").
const escapeHtml = (value) => {
    return String(value ?? '').replace(/[&<>"']/g, (char) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[char]));
};

// Wiele narzędzi każe AI zwracać treść z gotowymi, prostymi znacznikami HTML
// (np. "content": "...używaj <strong>, <br/>, <ul>..."). W takich przypadkach zwykła
// ucieczka HTML zepsułaby zamierzone formatowanie - potrzebny jest prawdziwy sanitizer
// z białą listą tagów/atrybutów (DOMPurify), a nie własny regex. Usuwa <script>,
// onerror/onload i inne wektory DOM-based XSS, zostawiając wyłącznie dozwolone tagi.
const sanitizeHtml = (rawHtml) => DOMPurify.sanitize(String(rawHtml ?? ''), {
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'u', 'p', 'br', 'ul', 'ol', 'li',
        'h1', 'h2', 'h3', 'h4', 'span', 'div', 'blockquote', 'table', 'thead',
        'tbody', 'tr', 'td', 'th', 'small', 'mark', 'sup', 'sub'],
    ALLOWED_ATTR: ['class']
});

const loadToCanvas = (src, maxPx = 0, tlo = '') => new Promise((resolve, reject) => {
    const img = new Image();
    if (/^https?:/.test(src)) img.crossOrigin = 'anonymous';
    img.onload = () => {
        const skala = maxPx ? Math.min(1, maxPx / Math.max(img.naturalWidth, img.naturalHeight)) : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.naturalWidth * skala));
        canvas.height = Math.max(1, Math.round(img.naturalHeight * skala));
        const ctx = canvas.getContext('2d');
        if (tlo) { ctx.fillStyle = tlo; ctx.fillRect(0, 0, canvas.width, canvas.height); }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas);
    };
    img.onerror = () => reject(new Error('Nie udało się wczytać obrazka.'));
    img.src = src;
});

// „Kopiuj” w przeglądarce Facebooka i na starszych telefonach: writeText bywa zablokowane i przycisk milczał.
// Zapas przez ukryte pole tekstowe; dopiero gdy i to zawiedzie, narzędzie dostaje błąd jak dotąd.
if (typeof navigator !== 'undefined' && typeof document !== 'undefined') {
    const kopiujZapasem = (tekst) => {
        const pole = document.createElement('textarea');
        pole.value = String(tekst);
        pole.setAttribute('readonly', '');
        pole.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
        document.body.appendChild(pole);
        pole.select();
        pole.setSelectionRange(0, pole.value.length);
        let ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        pole.remove();
        return ok;
    };
    try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            const oryginal = navigator.clipboard.writeText.bind(navigator.clipboard);
            navigator.clipboard.writeText = (tekst) => oryginal(tekst).catch((err) => { if (!kopiujZapasem(tekst)) throw err; });
        } else {
            Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (tekst) => { if (!kopiujZapasem(tekst)) throw new Error('Nie udało się skopiować'); } } });
        }
    } catch (e) { /* przeglądarka nie pozwala podmienić – zostaje jak było */ }
}

// Telefon: ramka „Jak to działa” zwinięta do dwóch linijek (style .eb-zwin w edubox-ui.css), dotknięcie rozwija.
// Szukamy po treści, bo narzędzia mają tę ramkę w kilku wersjach klas. Raz rozwinięta zostaje rozwinięta.
if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(max-width: 640px)').matches) {
    const zwin = () => document.querySelectorAll('#root strong, #root b').forEach((el) => {
        if (el.dataset.ebZwin || !/^\s*(ℹ️\s*)?Jak to działa/.test(el.textContent || '')) return;
        el.dataset.ebZwin = '1';
        const tekst = el.parentElement;
        const ramka = tekst && tekst.parentElement;
        if (!ramka || (tekst.textContent || '').length < 140) return;
        // ramka z samym opisem (i ewentualnie ikoną) – większych paneli nie ruszamy
        const box = ramka.textContent.length - tekst.textContent.length < 12 ? ramka : tekst;
        tekst.classList.add('eb-zwin');
        box.classList.add('eb-zwin-ramka');
        box.addEventListener('click', (e) => {
            if (e.target.closest('a')) return;
            tekst.classList.remove('eb-zwin');
            box.classList.remove('eb-zwin-ramka');
        }, { once: true });
    });
    let plan = 0;
    const uruchom = () => {
        const root = document.getElementById('root');
        if (!root) return;
        new MutationObserver(() => { if (!plan) plan = setTimeout(() => { plan = 0; zwin(); }, 250); }).observe(root, { childList: true, subtree: true });
        zwin();
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', uruchom); else uruchom();
}

// Bezpiecznik białego ekranu: gdy błąd wywróci Reacta (np. niepełna odpowiedź AI), #root zostaje pusty.
// Zamiast pustej strony pokazujemy, co zrobić – błąd i tak trafia do raportu.
if (typeof window !== 'undefined') {
    window.addEventListener('error', () => setTimeout(() => {
        const root = document.getElementById('root');
        if (!root || root.childElementCount > 0 || document.getElementById('edubox-awaria')) return;
        const box = document.createElement('div');
        box.id = 'edubox-awaria';
        box.setAttribute('role', 'alert');
        box.style.cssText = 'max-width:520px;margin:96px auto;padding:28px;border-radius:20px;background:#0f172a;color:#e2e8f0;border:1px solid #334155;font:16px/1.6 system-ui,sans-serif;text-align:center';
        box.innerHTML = '<div style="font-size:34px">🔧</div><p style="font-weight:800;font-size:20px;color:#fff;margin:6px 0">Coś się zacięło</p><p style="margin:0 0 18px">To nie Twoja wina. Odśwież stronę i spróbuj jeszcze raz – błąd zapisał się już u nas do naprawy.</p>';
        const btn = document.createElement('button');
        btn.textContent = 'Odśwież stronę';
        btn.style.cssText = 'background:#2563eb;color:#fff;border:0;border-radius:12px;padding:12px 22px;font-weight:800;font-size:16px;cursor:pointer';
        btn.onclick = () => window.location.reload();
        box.appendChild(btn);
        root.parentNode.insertBefore(box, root);
    }, 400));
}

// 2. GŁÓWNY OBIEKT EDUBOX CORE
export const EduBoxCore = {
    TEXT_TRIAL_LIMIT,
    IMAGE_TRIAL_LIMIT,
    escapeHtml,
    sanitizeHtml,
    
    // Inicjalizacja (logowanie + pobranie menu)
    init: (onUserLoad) => {
        checkAndExpireBonusPro();
        if (!isInitialized) {
            app = initializeApp(FIREBASE_CONFIG);
            auth = getAuth(app);
            db = getFirestore(app);
            signInAnonymously(auth).catch(e => console.error("Firebase Auth Error:", e));
            isInitialized = true;
            
            // Auto-pobieranie menu do wskazanego kontenera!
            EduBoxCore.loadMenu();
        }
        
        onAuthStateChanged(auth, (user) => {
            currentUser = user;
            if (user) { flushGlobalCounter(); flushErrorReports(); }
            if(onUserLoad) onUserLoad(user);
        });
    },

    // Pobieranie menu
    loadMenu: () => {
        const container = document.getElementById('wspolne-menu-kontener');
        // Menu wczytujemy najwyżej raz na stronę. Drugie wczytanie (np. w przeglądarce
        // wbudowanej w Facebooka) ponownie uruchamiało skrypty menu i kończyło się błędem
        // „Identifier 'pendingFolderSourceUrl' has already been declared” w raporcie błędów.
        if (container && container.dataset.menuLoaded !== '1') {
            container.dataset.menuLoaded = '1';
            fetch('/menu.html')
                .then(r => r.text())
                .then(html => {
                    container.innerHTML = html;
                    // innerHTML nie wykonuje tagów <script> - trzeba je ręcznie odtworzyć
                    container.querySelectorAll('script').forEach(oldScript => {
                        const newScript = document.createElement('script');
                        if (oldScript.src) newScript.src = oldScript.src;
                        newScript.textContent = oldScript.textContent;
                        oldScript.parentNode.replaceChild(newScript, oldScript);
                    });
                })
                .catch(err => console.log('Brak pliku menu lokalnie.', err));
        }
    },

    // Wspólna, DZIENNA pula darmowych generowań tekstu dla wszystkich aplikacji EduBox (5 dziennie).
    getUsageCount: () => readTrialCount(TEXT_TRIAL_KEY),

    // Mechanizm blokady limitów (do użycia pod przyciskiem 'Drukuj' itp.)
    executeWithLimitCheck: (isPremium, onSuccess, onLimitReached, onToastUpdate) => {
        const status = localStorage.getItem('eduboxProStatus');
        if (status === 'PRO' || status === 'active' || isPremium) {
            // Statystyka jest zwiększana dopiero po udanej odpowiedzi API.
            onSuccess(EduBoxCore.getUsageCount());
            return;
        }
        
        let currentCount = EduBoxCore.getUsageCount();
        if (currentCount >= TEXT_TRIAL_LIMIT) {
            onLimitReached(`⚠️ Dzisiejsze ${TEXT_TRIAL_LIMIT} darmowych generowań zostało wykorzystane. Wróć jutro albo odblokuj PRO (bez limitów) – „kawa” pomaga utrzymać EduBox.`);
            return;
        }

        const newCount = currentCount + 1;
        saveTrialCount(TEXT_TRIAL_KEY, newCount);
        noteCharge(TEXT_TRIAL_KEY);

        onToastUpdate(`Dziś za darmo: wykorzystano ${newCount}/${TEXT_TRIAL_LIMIT} generowań tekstowych`);
        onSuccess(newCount);
    },

    // Osobna, jednorazowa pula próbna dla kosztownego generowania obrazków AI.
    getImageUsageCount: () => {
        const actualCount = readTrialCount(IMAGE_TRIAL_KEY);
        const page = typeof location === 'undefined' ? '' : location.pathname.split('/').pop();
        return LEGACY_IMAGE_CORE_LIMIT_2_PAGES.has(page) && actualCount >= IMAGE_TRIAL_LIMIT
            ? 2
            : actualCount;
    },

    executeImageLimitCheck: (isPremium, onSuccess, onLimitReached, onToastUpdate) => {
        const status = localStorage.getItem('eduboxProStatus');
        if (status === 'PRO' || status === 'active' || isPremium) {
            onSuccess(readTrialCount(IMAGE_TRIAL_KEY));
            return;
        }

        let currentCount = readTrialCount(IMAGE_TRIAL_KEY);
        if (currentCount >= IMAGE_TRIAL_LIMIT) {
            onLimitReached(`⚠️ Darmowa grafika na start (${IMAGE_TRIAL_LIMIT}/${IMAGE_TRIAL_LIMIT}) została wykorzystana. Odblokuj PRO, aby tworzyć kolejne.`);
            return;
        }

        const newCount = currentCount + 1;
        saveTrialCount(IMAGE_TRIAL_KEY, newCount);
        noteCharge(IMAGE_TRIAL_KEY);

        onToastUpdate(`Darmowy start: wykorzystano ${newCount}/${IMAGE_TRIAL_LIMIT} grafiki AI`);
        onSuccess(newCount);
    },

    // Weryfikacja kodu premium (stały kod PREMIUM_CODE ORAZ czasowe kody bonusowe z polecenia)
    verifyPremiumCode: async (code) => {
        try {
            const res = await fetch('/api/verify-code', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code })
            });
            const data = await res.json();
            if (data.valid === true) {
                if (data.bonus === true && data.until) {
                    // Kod bonusowy (z polecenia) — czasowy dostęp, wygasa samoczynnie.
                    localStorage.setItem('eduboxBonusUntil', data.until);
                } else {
                    // Zwykły, stały kod (bezpośredni zakup) — usuwamy ewentualny stary
                    // licznik bonusu, żeby nie wygasił w przyszłości permanentnego dostępu.
                    localStorage.removeItem('eduboxBonusUntil');
                }
                // Baza Materiałów wysyła ten kod przy każdym pobraniu (sprawdzanie po stronie serwera).
                // Wcześniej zapamiętywało go tylko menu, więc PRO odblokowane w narzędziu nie pobierało nic.
                localStorage.setItem('eduboxProCode', String(code || '').trim().toUpperCase());
            }
            return data.valid === true;
        } catch (e) {
            return false;
        }
    },

    // Zapis na powiadomienia o nowościach - jeden e-mail, bez zakładania konta. Zero nowej
    // funkcji Vercel (i tak mamy 12/12) - zapis idzie WPROST do Firestore, tym samym torem
    // co Giełda Wzorów/liczniki poniżej. Dokument ID = e-mail, więc drugi zapis tego samego
    // adresu tylko nadpisuje (merge) zamiast tworzyć duplikat.
    // Dodatkowo łapie utm_source/utm_medium/utm_campaign z adresu strony w momencie zapisu -
    // dzięki temu widać w Firestore/Analytics, KTÓRA kampania faktycznie przynosi zapisy,
    // nie tylko kliknięcia.
    subscribeNewsletter: async (email) => {
        const trimmed = String(email || '').trim().toLowerCase();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) throw new Error('Podaj poprawny adres e-mail.');
        // Od 16.11.2026 adres idzie przez serwer do kolekcji niedostępnej z przeglądarki
        // (api/_lib/newsletter.js). Wcześniej zapis szedł do gałęzi public/data, czytelnej dla każdego.
        const params = typeof location !== 'undefined' ? new URLSearchParams(location.search) : new URLSearchParams();
        const res = await fetch('/api/verify-code', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                action: 'newsletter-zapisz',
                email: trimmed,
                page: typeof location !== 'undefined' ? location.pathname : '',
                utmSource: params.get('utm_source') || null,
                utmMedium: params.get('utm_medium') || null,
                utmCampaign: params.get('utm_campaign') || null
            })
        });
        if (!res.ok) {
            const data = await res.json().catch(() => ({}));
            throw new Error(data.error || 'Nie udało się zapisać. Spróbuj ponownie za chwilę.');
        }
    },

    // Zapis obrazka na dysk. Zwykły link z atrybutem download nie działa dla obrazków z fal.media (inna domena) –
    // przeglądarka zamiast zapisać plik otwierała obrazek w miejsce narzędzia. fetch() blokuje CSP, stąd <img> + canvas.
    downloadImage: async (src, fileName) => {
        const zapisz = (href) => {
            const a = document.createElement('a');
            a.href = href; a.download = fileName;
            document.body.appendChild(a); a.click(); a.remove();
        };
        if (/^(data|blob):/.test(src)) { zapisz(src); return true; }
        try {
            const canvas = await loadToCanvas(src);
            const blob = await new Promise((ok) => canvas.toBlob(ok, 'image/png'));
            const url = URL.createObjectURL(blob);
            zapisz(url);
            setTimeout(() => URL.revokeObjectURL(url), 30000);
            return true;
        } catch (e) {
            window.open(src, '_blank', 'noopener'); // awaryjnie: nowa karta, narzędzie zostaje otwarte
            return false;
        }
    },

    // Zdjęcie z dysku → zmniejszony JPEG (data:). Zapytanie do serwera może mieć ok. 4,5 MB, a zdjęcie z telefonu
    // po zakodowaniu bywa większe – serwer odrzucał je bez jasnego powodu.
    shrinkImage: async (file, maxPx = 1600) => {
        const url = URL.createObjectURL(file);
        try { return (await loadToCanvas(url, maxPx, '#ffffff')).toDataURL('image/jpeg', 0.88); }
        finally { URL.revokeObjectURL(url); }
    },

    // Giełda Wzorów - ZAPIS
    saveToGielda: async (collectionName, appType, itemName, config) => {
        if (!currentUser) throw new Error("Brak połączenia z chmurą. Odśwież stronę.");
        
        const publicRef = collection(db, 'artifacts', APP_ID, 'public', 'data', collectionName);
        const payload = {
            userId: currentUser.uid,
            createdAt: serverTimestamp(),
            type: appType,
            name: itemName,
            config: config
        };

        // Zabezpieczenie przed za dużymi plikami (b64 obrazki)
        if (JSON.stringify(payload).length > 950000) {
            throw new Error("🚨 Użyta grafika jest za duża by zapisać ją w chmurze (Max ~1MB)!");
        }

        await addDoc(publicRef, payload);
    },

    // Giełda Wzorów - ODCZYT W CZASIE RZECZYWISTYM
    subscribeToGielda: (collectionName, onDataLoaded, onError) => {
        if (!db) return () => {};
        
        const publicRef = collection(db, 'artifacts', APP_ID, 'public', 'data', collectionName);
        return onSnapshot(publicRef, (snapshot) => {
            const loaded = [];
            snapshot.forEach(doc => loaded.push({ id: doc.id, ...doc.data() }));
            loaded.sort((a, b) => (b.createdAt?.toMillis() || 0) - (a.createdAt?.toMillis() || 0));
            onDataLoaded(loaded);
        }, onError);
    },

    // STATYSTYKI - prawdziwy, globalny licznik udanych odpowiedzi API AI.
    bumpGlobalCounter: () => {
        pendingGlobalCounterIncrement += 1;
        flushGlobalCounter();
    },

    subscribeGlobalCounter: (callback) => {
        if (!db) return () => {};
        const statsRef = doc(db, 'artifacts', APP_ID, 'public', 'data', 'stats', 'global_counter');
        return onSnapshot(statsRef, (snap) => {
            callback(snap.exists() ? (snap.data().total || 0) : 0);
        }, () => {});
    },

    // STATYSTYKI - popularność narzędzi w bieżącym tygodniu (na podstawie kliknięć na stronie głównej)
    trackAppClick: (appUrl) => {
        if (!db) return;
        const safeKey = appUrl.replace(/[.\/]/g, '_');
        const clickRef = doc(db, 'artifacts', APP_ID, 'public', 'data', 'stats', `clicks_${getWeekKey()}`);
        setDoc(clickRef, { [safeKey]: increment(1) }, { merge: true }).catch(() => {});
    },

    subscribeWeeklyPopular: (callback, topN = 5) => {
        if (!db) return () => {};
        const clickRef = doc(db, 'artifacts', APP_ID, 'public', 'data', 'stats', `clicks_${getWeekKey()}`);
        return onSnapshot(clickRef, (snap) => {
            if (!snap.exists()) { callback([]); return; }
            const data = snap.data();
            const sorted = Object.entries(data)
                .map(([safeKey, count]) => ({ url: safeKey.replace(/_/g, '.'), count }))
                .sort((a, b) => b.count - a.count)
                .slice(0, topN);
            callback(sorted);
        }, () => callback([]));
    }
};

const showPiiNotice = () => {
    if (typeof document === 'undefined' || document.getElementById('edubox-pii-notice')) return;
    const box = document.createElement('div');
    box.id = 'edubox-pii-notice';
    box.setAttribute('role', 'status');
    box.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:99999;max-width:92vw;width:440px;background:#0f172a;color:#fff;border:1px solid #10b981;border-radius:14px;padding:12px 16px;font:600 14px/1.45 system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.35)';
    box.textContent = '🔒 Dla ochrony danych usunęliśmy z tekstu numer PESEL, zanim trafił do AI. Nie wpisuj danych osobowych dziecka – wystarczy inicjał.';
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 7000);
};

// Jedno miejsce zliczania dla wszystkich narzędzi korzystających ze wspólnego API.
// Nie liczymy rozpoczętych ani nieudanych prób, odczytów statusu wideo i syntezy głosu.
if (typeof window !== 'undefined' && !window.__eduboxGenerationFetchTrackerV1) {
    const nativeFetch = window.fetch.bind(window);
    // Telefon, narzędzia z panelem nad podglądem (layout-mobile.css): po kliknięciu „Generuj” wynik pisał się poniżej
    // ekranu i wyglądało to, jakby nic się nie działo. Przewijamy do podglądu – raz, tylko tuż po kliknięciu.
    let ostatniKlik = 0;
    document.addEventListener('click', () => { ostatniKlik = Date.now(); }, true);
    const pokazPodglad = (path) => {
        if (!['/api/chat', '/api/generate', '/api/malarz'].includes(path) || Date.now() - ostatniKlik > 1500 || window.innerWidth >= 1024) return;
        const podglad = document.querySelector('#root > div > aside ~ main');
        if (!podglad) return;
        ostatniKlik = 0;
        setTimeout(() => window.scrollTo({ top: Math.max(0, podglad.getBoundingClientRect().top + window.scrollY - 64), behavior: 'smooth' }), 150);
    };
    window.fetch = async (input, init) => {
        let charge = null;
        try {
            const url = new URL(typeof input === 'string' || input instanceof URL ? String(input) : input?.url, window.location.origin);
            if (url.origin === window.location.origin) { charge = chargeForRequest(url.pathname); pokazPodglad(url.pathname); }
        } catch (e) {}
        let response;
        try {
            response = await nativeFetch(input, init);
        } catch (error) {
            // Przerwanie przez użytkownika to nie awaria – zapytanie mogło już kosztować.
            if (error?.name !== 'AbortError') settleCharge(charge, false);
            throw error;
        }
        settleCharge(charge, response.ok);
        if (response.ok && shouldTrackSuccessfulAiRequest(input, init)) {
            EduBoxCore.bumpGlobalCounter();
            // Ten sam licznik w Google Analytics (zdarzenie niesie adres strony = narzędzie). Licznik
            // w Firestore bywa blokowany regułami bazy, a GA zasila poniedziałkowy raport z Make.
            try { if (typeof window.gtag === 'function') window.gtag('event', 'ai_generation'); } catch (e) {}
            // I licznik bez ciasteczek (cookie-consent.js → api/_lib/liczniki.js) – widzi też osoby bez zgody na GA.
            try { if (window.EduBoxLicznik) window.EduBoxLicznik.ai(); } catch (e) {}
        }
        // Serwer usunął z tekstu numer PESEL przed wysłaniem do AI (api/_lib/pii.js) - krótka informacja.
        try {
            if (Number(response.headers.get('X-EduBox-PII-Removed') || 0) > 0) showPiiNotice();
        } catch (e) {}
        return response;
    };
    Object.defineProperty(window, '__eduboxGenerationFetchTrackerV1', { value: true });
}


// Narzędzie otwarte z Warsztatu Nauczyciela (warsztat.html): pasek „co wpisać” i powrót do zestawu.
if (new URLSearchParams(window.location.search).get('z') === 'warsztat') {
    const s = document.createElement('script'); s.src = '/warsztat-pasek.js?v=2'; document.head.appendChild(s);
}
