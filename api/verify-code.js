import { getServiceAccountAccessToken } from './_lib/googleServiceAccountAuth.js';
import { isRateLimited } from './_lib/rateLimit.js';
import nodemailer from 'nodemailer';
import { isValidEmail, normalizeEmail, readCoffeeRows, recentCodeFor, issueCoffeeCode, supportersFromRows, supporterEmail } from './_lib/coffeeIssue.js';
import { YEAR_CODE_PATTERN, yearCodeUntil, BONUS_CODE_PATTERN, BONUS_SHEETS, bonusUntilFromRows } from './_lib/coffeePlan.js';
import { KOLEKCJA as LICZNIKI_KOLEKCJA, poprawnyKlucz, commitBody as licznikCommit, zDokumentu as licznikZDokumentu } from './_lib/liczniki.js';
import { sekret as newsletterSekret, tokenOk as newsletterTokenOk, sprawdzTresc as newsletterSprawdz, zbudujMail as newsletterMail } from './_lib/newsletterMail.js';
import { KOLEKCJA as HYMN_KOLEKCJA, zgloszenie as hymnZgloszenie, zDokumentu as hymnZDokumentu, pogrupuj as hymnPogrupuj, klucz as hymnKlucz, nazwaGrupy as hymnNazwa, mailGotowe as hymnMail } from './_lib/hymny.js';
import { KOLEKCJA as BRAKI_KOLEKCJA, braki as warsztatBraki, nazwaBraku as warsztatNazwa, mailGotowe as warsztatMail } from './_lib/warsztat.js';
import { KOLEKCJA as NEWSLETTER_KOLEKCJA, STARA_KOLEKCJA as NEWSLETTER_STARA, docId as newsletterDocId, signupData, fromDocument as newsletterFromDocument } from './_lib/newsletter.js';
import { signedGetUrl, allowedOrigin, isPreviewPath, isUploadPath, sanitizePakiet, toFields, FIRESTORE_DOCS, KATALOG_PATH, DOC_ID } from './_lib/materialy.js';

// UWAGA: ten plik obsługuje TERAZ dwie sprawy pod jednym endpointem, celowo -
// dokładnie ten sam kompromis co api/ewa-generate.js (obrazy fal.ai + wideo D-ID
// pod wspólnym endpointem przez pole "type"/"action" w body), bo limit 12 funkcji
// na planie Vercel Hobby jest już prawie wyczerpany (11/12 przed tą zmianą).
// Domyślne zachowanie (brak pola "action" w body) to prosty "czy ten kod jest ważny"
// używany przez menu.html i narzędzia (od 21.10.2026 kod idzie do Make tylko z prefiksem EDU-/KAWA-).
// Nowe akcje "materialy-download" / "materialy-upload" / "materialy-delete" obsługują
// Bazę Materiałów (materialy.html + panel-materialy.html) - jedyne miejsce w EduBox,
// gdzie plik do pobrania jest naprawdę zablokowany po stronie serwera, a nie tylko
// honorowym sprawdzeniem flagi w przeglądarce.
// GET ?podglad=podglady/… (od 10.2026) oddaje publiczny obrazek podglądu pakietu (strony PDF ze
// znakiem wodnym, generowane w panelu). Odpowiedź ma długi Cache-Control, więc Vercel trzyma ją
// w CDN i funkcja uruchamia się tylko przy pierwszym wyświetleniu danego obrazka.

const STORAGE_BUCKET = 'edubox-pro.firebasestorage.app';
const STORAGE_SCOPE = 'https://www.googleapis.com/auth/devstorage.read_write';

async function checkWebhook(webhookUrl, normalizedCode) {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    const makeRes = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: normalizedCode }),
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (!makeRes.ok) return null;

    const data = await makeRes.json();
    if (data && data.valid === true) return data;
    return null;
  } catch (e) {
    return null;
  }
}

// Roczny kod PRO (wsparcie od 49 zł, generowany przez api/coffee-check.js) - sprawdzany bezpośrednio
// w arkuszu Coffee_Codes (kolumna A kod, F data wygenerowania), ważny 365 dni od wygenerowania.
// Zwraca datę wygaśnięcia (ISO), gdy kod istnieje i nie wygasł; w każdym innym przypadku null.
async function checkYearCode(normalizedCode) {
  try {
    if (!YEAR_CODE_PATTERN.test(normalizedCode)) return null;
    if (!process.env.GOOGLE_SERVICE_ACCOUNT_KEY || !process.env.SHEETS_SPREADSHEET_ID) return null;
    const token = await getServiceAccountAccessToken(
      JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_KEY),
      'https://www.googleapis.com/auth/spreadsheets.readonly'
    );
    const sheetRes = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${process.env.SHEETS_SPREADSHEET_ID}/values/Coffee_Codes!A:F`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    if (!sheetRes.ok) return null;
    const rows = (await sheetRes.json()).values || [];
    const row = rows.find(r => String(r[0] || '').trim().toUpperCase() === normalizedCode);
    const until = row ? yearCodeUntil(row[5]) : null;
    return until && Date.parse(until) > Date.now() ? until : null;
  } catch (e) {
    return null;
  }
}

// Kod 7-dniowy (KAWA-/EDU-) już AKTYWOWANY - tylko odczyt arkusza, bez Make i bez żadnego zapisu.
// Używane wyłącznie przy pobieraniu z Bazy Materiałów: Make przy każdym sprawdzeniu oznacza kod jako
// „used”, więc drugi raz odpowiada „nieważny” - do 21.10.2026 przez to osoby z kodem z kawy albo
// polecenia nie mogły pobrać żadnego pakietu. Nieaktywowany kod pobierania nie daje (najpierw aktywacja).
async function checkActivatedBonusCode(normalizedCode) {
  try {
    if (!BONUS_CODE_PATTERN.test(normalizedCode)) return null;
    if (!process.env.GOOGLE_SERVICE_ACCOUNT_KEY || !process.env.SHEETS_SPREADSHEET_ID) return null;
    const sheet = BONUS_SHEETS[normalizedCode.split('-')[0]];
    const token = await getServiceAccountAccessToken(
      JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_KEY),
      'https://www.googleapis.com/auth/spreadsheets.readonly'
    );
    const sheetRes = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${process.env.SHEETS_SPREADSHEET_ID}/values/${encodeURIComponent(sheet.range)}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    if (!sheetRes.ok) return null;
    return bonusUntilFromRows((await sheetRes.json()).values || [], normalizedCode);
  } catch (e) {
    return null;
  }
}

// Sprawdzenie kodu przy pobieraniu pliku z Bazy Materiałów - TYLKO odczyt, nigdy Make: pobieranie
// nie może zużywać kodu ani wysyłać maili z nagrodą za polecenie przy każdym kliknięciu.
async function isCodeCurrentlyValid(code) {
  if (!code || typeof code !== 'string') return false;
  const normalized = code.trim().toUpperCase();

  if (normalized === process.env.PREMIUM_CODE) return true;

  if (YEAR_CODE_PATTERN.test(normalized)) return Boolean(await checkYearCode(normalized));

  if (BONUS_CODE_PATTERN.test(normalized)) return Boolean(await checkActivatedBonusCode(normalized));

  return false;
}

function checkAdminBasicAuth(req) {
  const authHeader = req.headers.authorization || req.headers.Authorization;
  if (!authHeader) return false;
  const [scheme, encoded] = String(authHeader).split(' ');
  if (scheme !== 'Basic' || !encoded) return false;
  try {
    const decoded = Buffer.from(encoded, 'base64').toString('utf8');
    const separatorIndex = decoded.indexOf(':');
    const user = decoded.slice(0, separatorIndex);
    const pass = decoded.slice(separatorIndex + 1);
    return user === process.env.EWA_AUTH_USER && pass === process.env.EWA_AUTH_PASS;
  } catch (e) {
    return false;
  }
}

async function getStorageAccessToken() {
  if (!process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
    throw new Error('Brak FIREBASE_SERVICE_ACCOUNT_KEY w zmiennych środowiskowych.');
  }
  let credentials;
  try {
    credentials = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
  } catch (e) {
    throw new Error(`FIREBASE_SERVICE_ACCOUNT_KEY nie jest poprawnym JSON-em (${e.message}). Sprawdź, czy cała zawartość pliku .json została wklejona bez zmian.`);
  }
  return getServiceAccountAccessToken(credentials, STORAGE_SCOPE);
}

// Pobranie pliku z Google Cloud Storage bezpośrednio przez REST JSON API z tokenem
// konta usługi (Bearer) - świadomie NIE przez pakiet "firebase-admin" (ten sam powód
// co w api/_lib/googleServiceAccountAuth.js: ciężkie SDK-i już raz wywaliły wdrożenie
// funkcji na Vercelu przez rozmiar paczki, patrz komentarz w tamtym pliku).
async function handleMaterialyDownload(req, res) {
  const { path: objectPath, code } = req.body || {};
  if (!objectPath || typeof objectPath !== 'string') {
    return res.status(400).json({ error: 'Brak ścieżki pliku.' });
  }
  // Panel (Basic Auth) też pobiera pliki – żeby utworzyć podgląd dla pakietu dodanego wcześniej.
  const valid = checkAdminBasicAuth(req) || await isCodeCurrentlyValid(code);
  if (!valid) {
    return res.status(403).json({ error: 'Nieprawidłowy lub wygasły kod PRO. Wesprzyj kawą (górne menu) i wpisz otrzymany kod.' });
  }

  // Tryb „link” (od 16.10.2026): krótko ważny podpisany link – przeglądarka pobiera plik bezpośrednio
  // z Cloud Storage, więc rozmiar pliku nie jest ograniczony limitem odpowiedzi Vercela (~4,5 MB).
  if (req.body.mode === 'link') {
    if (!isUploadPath(objectPath) || !objectPath.startsWith('materialy/')) {
      return res.status(400).json({ error: 'Niedozwolona ścieżka pliku.' });
    }
    try {
      const sa = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY || '{}');
      if (!sa.client_email || !sa.private_key) throw new Error('Brak klucza konta usługi.');
      const fileName = String(req.body.name || objectPath.split('/').pop()).slice(0, 200);
      const url = signedGetUrl({ bucket: STORAGE_BUCKET, path: objectPath, clientEmail: sa.client_email, privateKey: String(sa.private_key).replace(/\\n/g, '\n'), fileName });
      res.setHeader('Cache-Control', 'no-store');
      return res.status(200).json({ url });
    } catch (e) {
      console.error('materialy-download link error', e);
      return res.status(500).json({ error: 'Błąd konfiguracji serwera (dostęp do plików).' });
    }
  }

  let token;
  try {
    token = await getStorageAccessToken();
  } catch (e) {
    console.error('materialy-download token error', e);
    return res.status(500).json({ error: 'Błąd konfiguracji serwera (dostęp do plików).' });
  }

  const encodedPath = encodeURIComponent(objectPath);
  const gcsRes = await fetch(
    `https://storage.googleapis.com/storage/v1/b/${STORAGE_BUCKET}/o/${encodedPath}?alt=media`,
    { headers: { Authorization: `Bearer ${token}` } }
  );

  if (!gcsRes.ok) {
    return res.status(gcsRes.status === 404 ? 404 : 502).json({ error: 'Nie udało się pobrać pliku ze storage.' });
  }

  const contentType = gcsRes.headers.get('content-type') || 'application/octet-stream';
  const arrayBuffer = await gcsRes.arrayBuffer();
  const fileName = objectPath.split('/').pop();

  res.setHeader('Content-Type', contentType);
  res.setHeader('Content-Disposition', `attachment; filename="${fileName.replace(/"/g, '')}"`);
  res.setHeader('Cache-Control', 'no-store');
  return res.status(200).send(Buffer.from(arrayBuffer));
}

async function handleMaterialyUpload(req, res) {
  if (!checkAdminBasicAuth(req)) {
    res.setHeader('WWW-Authenticate', 'Basic realm="Prywatna aplikacja EduBox"');
    return res.status(401).json({ error: 'Niepoprawny login lub hasło.' });
  }
  const { path: objectPath, contentType, dataBase64 } = req.body || {};
  if (!objectPath || typeof objectPath !== 'string' || !dataBase64) {
    return res.status(400).json({ error: 'Brak danych pliku.' });
  }
  if (!isUploadPath(objectPath)) {
    return res.status(400).json({ error: 'Niedozwolona ścieżka pliku.' });
  }

  let token;
  try {
    token = await getStorageAccessToken();
  } catch (e) {
    console.error('materialy-upload token error', e);
    return res.status(500).json({ error: 'Błąd konfiguracji serwera (dostęp do plików).' });
  }

  const buffer = Buffer.from(dataBase64, 'base64');
  const encodedPath = encodeURIComponent(objectPath);
  const gcsRes = await fetch(
    `https://storage.googleapis.com/upload/storage/v1/b/${STORAGE_BUCKET}/o?uploadType=media&name=${encodedPath}`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': contentType || 'application/octet-stream' },
      body: buffer,
    }
  );

  if (!gcsRes.ok) {
    const details = await gcsRes.text().catch(() => '');
    console.error('materialy-upload gcs error', gcsRes.status, details);
    let szczegol = '';
    try { szczegol = JSON.parse(details)?.error?.message || ''; } catch (e) { szczegol = details.slice(0, 200); }
    return res.status(502).json({ error: `Nie udało się wgrać pliku (HTTP ${gcsRes.status})${szczegol ? ': ' + szczegol : ''}.` });
  }

  return res.status(200).json({ ok: true, path: objectPath });
}

// Otwiera sesję wgrywania „resumable” w Cloud Storage – przeglądarka wysyła do niej plik sama (PUT), więc
// duże pakiety nie przechodzą przez funkcję Vercela (limit ~4,5 MB = HTTP 413). Tylko panel (Basic Auth).
async function handleMaterialyUploadStart(req, res) {
  if (!checkAdminBasicAuth(req)) {
    res.setHeader('WWW-Authenticate', 'Basic realm="Prywatna aplikacja EduBox"');
    return res.status(401).json({ error: 'Niepoprawny login lub hasło.' });
  }
  const { path: objectPath, contentType, size } = req.body || {};
  if (!isUploadPath(objectPath) || !String(objectPath).startsWith('materialy/')) {
    return res.status(400).json({ error: 'Niedozwolona ścieżka pliku.' });
  }
  let token;
  try {
    token = await getStorageAccessToken();
  } catch (e) {
    console.error('materialy-upload-start token error', e);
    return res.status(500).json({ error: 'Błąd konfiguracji serwera (dostęp do plików).' });
  }
  const typ = typeof contentType === 'string' && contentType ? contentType : 'application/octet-stream';
  const headers = {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json; charset=UTF-8',
    'X-Upload-Content-Type': typ,
    Origin: allowedOrigin(req.headers.origin),
  };
  if (Number.isFinite(Number(size)) && Number(size) > 0) headers['X-Upload-Content-Length'] = String(Math.round(Number(size)));
  const gcsRes = await fetch(
    `https://storage.googleapis.com/upload/storage/v1/b/${STORAGE_BUCKET}/o?uploadType=resumable&name=${encodeURIComponent(objectPath)}`,
    { method: 'POST', headers, body: JSON.stringify({ name: objectPath, contentType: typ }) }
  );
  const uploadUrl = gcsRes.headers.get('location');
  if (!gcsRes.ok || !uploadUrl) {
    const details = await gcsRes.text().catch(() => '');
    console.error('materialy-upload-start gcs error', gcsRes.status, details.slice(0, 300));
    return res.status(502).json({ error: `Nie udało się rozpocząć wgrywania (HTTP ${gcsRes.status}).` });
  }
  return res.status(200).json({ uploadUrl });
}

async function handleMaterialyDelete(req, res) {
  if (!checkAdminBasicAuth(req)) {
    res.setHeader('WWW-Authenticate', 'Basic realm="Prywatna aplikacja EduBox"');
    return res.status(401).json({ error: 'Niepoprawny login lub hasło.' });
  }
  const { path: objectPath } = req.body || {};
  if (!objectPath || typeof objectPath !== 'string') {
    return res.status(400).json({ error: 'Brak ścieżki pliku.' });
  }

  let token;
  try {
    token = await getStorageAccessToken();
  } catch (e) {
    console.error('materialy-delete token error', e);
    return res.status(500).json({ error: 'Błąd konfiguracji serwera (dostęp do plików).' });
  }

  const encodedPath = encodeURIComponent(objectPath);
  const gcsRes = await fetch(`https://storage.googleapis.com/storage/v1/b/${STORAGE_BUCKET}/o/${encodedPath}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!gcsRes.ok && gcsRes.status !== 404) {
    const details = await gcsRes.text().catch(() => '');
    console.error('materialy-delete gcs error', gcsRes.status, details);
    return res.status(502).json({ error: 'Nie udało się usunąć pliku.' });
  }

  return res.status(200).json({ ok: true });
}

// Zapis katalogu (dodanie, zmiana, usunięcie pakietu) kontem usługi przez REST Firestore – reguły bazy
// blokują zapis anonimowym użytkownikom przeglądarki („Missing or insufficient permissions”), więc panel
// nie pisze już do Firestore sam. Tylko z Basic Auth panelu; pola z białej listy (sanitizePakiet).
async function handleMaterialyZapisz(req, res) {
  if (!checkAdminBasicAuth(req)) {
    res.setHeader('WWW-Authenticate', 'Basic realm="Prywatna aplikacja EduBox"');
    return res.status(401).json({ error: 'Niepoprawny login lub hasło.' });
  }
  const { op, id } = req.body || {};
  if (!['create', 'update', 'delete'].includes(op)) return res.status(400).json({ error: 'Nieznana operacja.' });
  if (op !== 'create' && (typeof id !== 'string' || !DOC_ID.test(id))) return res.status(400).json({ error: 'Brak identyfikatora pakietu.' });

  let dane = {};
  try {
    dane = op === 'delete' ? {} : sanitizePakiet(req.body.data);
  } catch (e) {
    return res.status(400).json({ error: e.message });
  }
  const teraz = new Date();
  if (op === 'create') {
    if (!dane.title || !dane.kategoria || !dane.sekcja) return res.status(400).json({ error: 'Brak tytułu, sekcji albo katalogu.' });
    dane.createdAt = teraz;
  } else if (op === 'update') {
    dane.updatedAt = teraz;
  }

  let token;
  try {
    if (!process.env.FIREBASE_SERVICE_ACCOUNT_KEY) throw new Error('Brak FIREBASE_SERVICE_ACCOUNT_KEY.');
    token = await getServiceAccountAccessToken(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY), 'https://www.googleapis.com/auth/datastore');
  } catch (e) {
    console.error('materialy-zapisz token error', e);
    return res.status(500).json({ error: 'Błąd konfiguracji serwera (dostęp do bazy).' });
  }

  const kolekcja = `${FIRESTORE_DOCS}/${KATALOG_PATH}`;
  let url = `${kolekcja}/${id}`;
  let method = 'DELETE';
  if (op === 'create') {
    url = kolekcja;
    method = 'POST';
  } else if (op === 'update') {
    const maska = Object.keys(dane).map((k) => `updateMask.fieldPaths=${encodeURIComponent(k)}`).join('&');
    url = `${kolekcja}/${id}?${maska}&currentDocument.exists=true`;
    method = 'PATCH';
  }
  const fsRes = await fetch(url, {
    method,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: method === 'DELETE' ? undefined : JSON.stringify({ fields: toFields(dane) }),
  });
  if (!fsRes.ok && !(method === 'DELETE' && fsRes.status === 404)) {
    const details = await fsRes.text().catch(() => '');
    console.error('materialy-zapisz firestore error', fsRes.status, details.slice(0, 300));
    let szczegol = '';
    try { szczegol = JSON.parse(details)?.error?.message || ''; } catch (e) { szczegol = ''; }
    return res.status(502).json({ error: `Nie udało się zapisać w bazie (HTTP ${fsRes.status})${szczegol ? ': ' + szczegol : ''}.` });
  }
  const wynik = method === 'DELETE' ? {} : await fsRes.json().catch(() => ({}));
  return res.status(200).json({ ok: true, id: op === 'create' ? String(wynik.name || '').split('/').pop() : id });
}

async function handleMaterialyPreview(req, res) {
  const objectPath = String(req.query.podglad || '');
  if (!isPreviewPath(objectPath)) {
    return res.status(400).json({ error: 'Nieprawidłowa ścieżka podglądu.' });
  }
  let token;
  try {
    token = await getStorageAccessToken();
  } catch (e) {
    console.error('materialy-preview token error', e);
    return res.status(500).json({ error: 'Błąd konfiguracji serwera (dostęp do plików).' });
  }
  const gcsRes = await fetch(
    `https://storage.googleapis.com/storage/v1/b/${STORAGE_BUCKET}/o/${encodeURIComponent(objectPath)}?alt=media`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  if (!gcsRes.ok) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(gcsRes.status === 404 ? 404 : 502).json({ error: 'Brak podglądu.' });
  }
  const buffer = Buffer.from(await gcsRes.arrayBuffer());
  res.setHeader('Content-Type', 'image/jpeg');
  // Nazwa pliku jest unikalna (znacznik czasu), więc obrazek nigdy się nie zmienia pod tym adresem.
  res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=31536000, immutable');
  return res.status(200).send(buffer);
}

// ---- Lista mailingowa (od 16.11.2026) – opis w api/_lib/newsletter.js ----
async function firestoreToken() {
  if (!process.env.FIREBASE_SERVICE_ACCOUNT_KEY) throw new Error('Brak FIREBASE_SERVICE_ACCOUNT_KEY.');
  return getServiceAccountAccessToken(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY), 'https://www.googleapis.com/auth/datastore');
}

async function zapiszZapis(token, dane) {
  return fetch(`${FIRESTORE_DOCS}/${NEWSLETTER_KOLEKCJA}/${newsletterDocId(dane.email)}`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields: toFields(dane) }),
  });
}

// Publiczny zapis adresu. Adresu nie logujemy; odpowiedź jest taka sama dla nowego i ponownego zapisu.
async function handleNewsletterZapisz(req, res) {
  if (isRateLimited(req, { name: 'newsletter', windowMs: 60 * 60 * 1000, max: 6 })) {
    return res.status(429).json({ error: 'Zbyt wiele zapisów z tego adresu sieci. Spróbuj ponownie później.' });
  }
  const dane = signupData(req.body, new Date());
  if (!dane) return res.status(400).json({ error: 'Podaj poprawny adres e-mail.' });
  try {
    const fsRes = await zapiszZapis(await firestoreToken(), dane);
    if (!fsRes.ok) {
      console.error('newsletter-zapisz firestore error', fsRes.status);
      return res.status(502).json({ error: 'Nie udało się zapisać. Spróbuj ponownie za chwilę.' });
    }
  } catch (e) {
    console.error('newsletter-zapisz error', e && e.message);
    return res.status(500).json({ error: 'Nie udało się zapisać. Spróbuj ponownie za chwilę.' });
  }
  return res.status(200).json({ ok: true });
}

// Panel (Basic Auth): lista zapisanych + jednorazowe przeniesienie starych wpisów z miejsca publicznego.
async function handleNewsletterLista(req, res) {
  if (!checkAdminBasicAuth(req)) {
    res.setHeader('WWW-Authenticate', 'Basic realm="Prywatna aplikacja EduBox"');
    return res.status(401).json({ error: 'Niepoprawny login lub hasło.' });
  }
  try {
    const token = await firestoreToken();
    const naglowki = { Authorization: `Bearer ${token}` };
    const wszystkie = async (kolekcja) => {
      const out = [];
      let pageToken = '';
      for (let i = 0; i < 20; i += 1) {
        const r = await fetch(`${FIRESTORE_DOCS}/${kolekcja}?pageSize=300${pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : ''}`, { headers: naglowki });
        if (!r.ok) throw new Error(`Odczyt ${kolekcja}: HTTP ${r.status}`);
        const d = await r.json();
        out.push(...(d.documents || []));
        pageToken = d.nextPageToken || '';
        if (!pageToken) break;
      }
      return out;
    };

    let przeniesiono = 0;
    for (const doc of await wszystkie(NEWSLETTER_STARA)) {
      const stary = newsletterFromDocument(doc);
      const dane = signupData({ email: stary.email, page: stary.page, utmSource: stary.utmSource, zrodlo: 'przeniesione' }, stary.createdAt ? new Date(stary.createdAt) : new Date());
      if (dane) {
        const zapis = await zapiszZapis(token, dane);
        if (!zapis.ok) throw new Error(`Przeniesienie wpisu: HTTP ${zapis.status}`);
      }
      // Usuwamy z miejsca publicznego dopiero po udanym zapisie w prywatnym (albo gdy wpis nie ma poprawnego adresu).
      const usun = await fetch(`https://firestore.googleapis.com/v1/${doc.name}`, { method: 'DELETE', headers: naglowki });
      if (!usun.ok) throw new Error(`Usunięcie starego wpisu: HTTP ${usun.status}`);
      przeniesiono += 1;
    }

    const lista = (await wszystkie(NEWSLETTER_KOLEKCJA)).map(newsletterFromDocument).filter((x) => x.email)
      .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
    return res.status(200).json({ ok: true, liczba: lista.length, przeniesiono, lista });
  } catch (e) {
    console.error('newsletter-lista error', e && e.message);
    return res.status(502).json({ error: `Nie udało się odczytać listy: ${e.message}` });
  }
}

// ---- Liczniki bez ciasteczek (od 18.12.2026) – opis w api/_lib/liczniki.js ----
// Publiczne +1 (wejście / pobranie). Odpowiedź zawsze 204 – strona nie czeka na wynik i nic nie pokazuje.
async function handleLicznik(req, res) {
  const klucz = poprawnyKlucz(req.body && req.body.klucz);
  if (!klucz) return res.status(400).json({ error: 'Nieznany licznik.' });
  if (isRateLimited(req, { name: 'licznik', windowMs: 10 * 60 * 1000, max: 90 })) return res.status(204).end();
  try {
    const docs = FIRESTORE_DOCS.replace('https://firestore.googleapis.com/v1/', '');
    const r = await fetch(`${FIRESTORE_DOCS}:commit`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${await firestoreToken()}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(licznikCommit(docs, klucz, new Date())),
    });
    if (!r.ok) console.error('licznik firestore error', r.status);
  } catch (e) {
    console.error('licznik error', e && e.message);
  }
  return res.status(204).end();
}

// Panel (Basic Auth): stan wszystkich liczników.
async function handleLicznikiLista(req, res) {
  if (!checkAdminBasicAuth(req)) return res.status(401).json({ error: 'Niepoprawny login lub hasło.' });
  try {
    // Stron i narzędzi jest ponad 100 (po dwa liczniki na narzędzie), więc czytamy po 300 aż do końca.
    const token = await firestoreToken();
    const dokumenty = [];
    let strona = '';
    do {
      const r = await fetch(`${FIRESTORE_DOCS}/${LICZNIKI_KOLEKCJA}?pageSize=300${strona ? `&pageToken=${encodeURIComponent(strona)}` : ''}`, { headers: { Authorization: `Bearer ${token}` } });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const d = await r.json();
      dokumenty.push(...(d.documents || []));
      strona = d.nextPageToken || '';
    } while (strona && dokumenty.length < 3000);
    return res.status(200).json({ ok: true, liczniki: dokumenty.map(licznikZDokumentu) });
  } catch (e) {
    console.error('liczniki-lista error', e && e.message);
    return res.status(502).json({ error: `Nie udało się odczytać liczników: ${e.message}` });
  }
}

// ---- Wysyłka do listy (od 18.12.2026) – opis w api/_lib/newsletterMail.js ----
function strona(tytul, tresc) {
  return `<!doctype html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${tytul}</title></head>` +
    `<body style="font-family:Arial,sans-serif;background:#f5f6fb;color:#1f2937;padding:40px 16px"><div style="max-width:480px;margin:0 auto;background:#fff;border-radius:14px;padding:28px;text-align:center">` +
    `<h1 style="font-size:20px">${tytul}</h1><p style="line-height:1.5">${tresc}</p><p><a href="https://eduboxpro.pl/" style="color:#4f46e5">eduboxpro.pl</a></p></div></body></html>`;
}

// GET ?wypisz=<docId>&t=<token> – jedno kliknięcie z maila, bez logowania.
async function handleNewsletterWypisz(req, res) {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  const id = String(req.query.wypisz || ''), t = String(req.query.t || '');
  try {
    if (!newsletterTokenOk(id, t, newsletterSekret(process.env.FIREBASE_SERVICE_ACCOUNT_KEY))) {
      return res.status(400).send(strona('Nieprawidłowy link', 'Ten link do wypisania jest niepełny albo uszkodzony. Odpisz na dowolną naszą wiadomość słowem „wypisz” – usuniemy adres ręcznie.'));
    }
    const r = await fetch(`${FIRESTORE_DOCS}/${NEWSLETTER_KOLEKCJA}/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${await firestoreToken()}` } });
    if (!r.ok && r.status !== 404) throw new Error(`HTTP ${r.status}`);
    return res.status(200).send(strona('Wypisano z listy', 'Twój adres został usunięty z listy EduBox AI. Nie dostaniesz od nas więcej wiadomości. Dziękujemy, że byłaś / byłeś z nami!'));
  } catch (e) {
    console.error('newsletter-wypisz error', e && e.message);
    return res.status(500).send(strona('Coś poszło nie tak', 'Nie udało się wypisać. Spróbuj jeszcze raz za chwilę albo odpisz na naszą wiadomość słowem „wypisz”.'));
  }
}

// Panel: usunięcie jednego adresu (np. własnych adresów testowych).
async function handleNewsletterUsun(req, res) {
  if (!checkAdminBasicAuth(req)) return res.status(401).json({ error: 'Niepoprawny login lub hasło.' });
  const dane = signupData({ email: req.body && req.body.email }, new Date());
  if (!dane) return res.status(400).json({ error: 'Niepoprawny adres.' });
  try {
    const r = await fetch(`${FIRESTORE_DOCS}/${NEWSLETTER_KOLEKCJA}/${newsletterDocId(dane.email)}`, { method: 'DELETE', headers: { Authorization: `Bearer ${await firestoreToken()}` } });
    if (!r.ok && r.status !== 404) throw new Error(`HTTP ${r.status}`);
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(502).json({ error: `Nie udało się usunąć: ${e.message}` });
  }
}

// Panel: wysyłka. `test: true` = tylko do właściciela. Inaczej najwyżej 5 adresów na zapytanie
// (panel wysyła paczkami), każdy adres musi być na liście – panel nie może wysłać do obcych.
async function handleNewsletterWyslij(req, res) {
  if (!checkAdminBasicAuth(req)) return res.status(401).json({ error: 'Niepoprawny login lub hasło.' });
  const { temat, tekst, test } = req.body || {};
  const blad = newsletterSprawdz(temat, tekst);
  if (blad) return res.status(400).json({ error: blad });
  for (const key of ['GMAIL_ADDRESS', 'GMAIL_APP_PASSWORD', 'FIREBASE_SERVICE_ACCOUNT_KEY']) {
    if (!process.env[key]) return res.status(500).json({ error: `Brak zmiennej środowiskowej ${key} na Vercelu.` });
  }
  const secret = newsletterSekret(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
  const transporter = nodemailer.createTransport({ service: 'gmail', auth: { user: process.env.GMAIL_ADDRESS, pass: process.env.GMAIL_APP_PASSWORD } });
  const from = `"EduBox AI" <${process.env.GMAIL_ADDRESS}>`;
  const wyslij = async (email) => {
    const m = newsletterMail({ temat, tekst, docId: newsletterDocId(email), secret });
    await transporter.sendMail({ from, to: email, subject: m.subject, text: m.text, html: m.html, headers: m.headers });
  };
  if (test) {
    try { await wyslij(process.env.GMAIL_ADDRESS); return res.status(200).json({ ok: true, wyslano: 1, do: process.env.GMAIL_ADDRESS }); }
    catch (e) { return res.status(502).json({ error: `Nie udało się wysłać testu: ${e.message}` }); }
  }
  const adresy = Array.isArray(req.body.emails) ? req.body.emails.slice(0, 5) : [];
  const token = await firestoreToken();
  const wynik = [];
  for (const surowy of adresy) {
    const dane = signupData({ email: surowy }, new Date());
    if (!dane) { wynik.push({ email: String(surowy).slice(0, 80), ok: false, blad: 'zły adres' }); continue; }
    const jest = await fetch(`${FIRESTORE_DOCS}/${NEWSLETTER_KOLEKCJA}/${newsletterDocId(dane.email)}`, { headers: { Authorization: `Bearer ${token}` } });
    if (!jest.ok) { wynik.push({ email: dane.email, ok: false, blad: 'nie ma na liście' }); continue; }
    try { await wyslij(dane.email); wynik.push({ email: dane.email, ok: true }); }
    catch (e) { wynik.push({ email: dane.email, ok: false, blad: e.message }); }
  }
  return res.status(200).json({ ok: true, wynik });
}

// Ręczne wydanie kodu PRO za kawę z panelu (od 15.12.2026) – gdy automat (api/coffee-check.js) nie
// obsłużył wpłaty. Tylko po zalogowaniu (Basic Auth panelu). Bez `force` nie wydaje drugiego kodu osobie,
// która dostała kod w ostatnich 48 h – zwraca wtedy istniejący kod (409), żeby nie mnożyć kodów.
async function handleCoffeeManual(req, res) {
  if (!checkAdminBasicAuth(req)) return res.status(401).json({ error: 'Brak autoryzacji.' });
  const { email, name, amount, apology, force } = req.body || {};
  if (!isValidEmail(email)) return res.status(400).json({ error: 'Wpisz poprawny adres e-mail wspierającego.' });
  const kwota = String(amount == null ? '' : amount).trim();
  if (!/^\d{1,5}([.,]\d{1,2})?$/.test(kwota)) return res.status(400).json({ error: 'Wpisz kwotę wpłaty w złotych, np. 10 albo 49,00.' });
  for (const key of ['GMAIL_ADDRESS', 'GMAIL_APP_PASSWORD', 'GOOGLE_SERVICE_ACCOUNT_KEY', 'SHEETS_SPREADSHEET_ID']) {
    if (!process.env[key]) return res.status(500).json({ error: `Brak zmiennej środowiskowej ${key} na Vercelu.` });
  }
  try {
    const token = await getServiceAccountAccessToken(
      JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_KEY),
      'https://www.googleapis.com/auth/spreadsheets'
    );
    const rows = await readCoffeeRows(token, process.env.SHEETS_SPREADSHEET_ID);
    const dup = recentCodeFor(rows, email);
    if (dup && !force) {
      return res.status(409).json({ error: `Ta osoba dostała już kod ${dup[0]} (${dup[5]}). Jeśli to naprawdę druga wpłata, zaznacz „Wydaj mimo to”.`, istniejacyKod: dup[0] });
    }
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: process.env.GMAIL_ADDRESS, pass: process.env.GMAIL_APP_PASSWORD }
    });
    const wynik = await issueCoffeeCode({
      transporter,
      accessToken: token,
      spreadsheetId: process.env.SHEETS_SPREADSHEET_ID,
      ownerEmail: process.env.GMAIL_ADDRESS,
      payerEmail: normalizeEmail(email),
      payerName: String(name || '').trim().slice(0, 80),
      amount: kwota,
      apology: Boolean(apology),
      source: 'ręcznie z panelu'
    });
    return res.status(200).json({ ok: true, code: wynik.code, plan: wynik.plan.label, uwaga: wynik.confirmError || '' });
  } catch (e) {
    console.error('coffee-manual error', e && e.message);
    return res.status(502).json({ error: `Nie udało się wydać kodu: ${e.message}` });
  }
}

// ---- Hymny grup (od 18.12.2026) – opis w api/_lib/hymny.js ----
async function hymnWszystkie(token, kolekcja = HYMN_KOLEKCJA) {
  const out = [];
  let pageToken = '';
  for (let i = 0; i < 20; i += 1) {
    const r = await fetch(`${FIRESTORE_DOCS}/${kolekcja}?pageSize=300${pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : ''}`, { headers: { Authorization: `Bearer ${token}` } });
    if (!r.ok) throw new Error(`Odczyt zgłoszeń: HTTP ${r.status}`);
    const d = await r.json();
    out.push(...(d.documents || []).map(hymnZDokumentu));
    pageToken = d.nextPageToken || '';
    if (!pageToken) break;
  }
  return out;
}

// Publiczne: „powiadom mnie / zróbcie hymn dla naszej grupy”. Zapis na listę tylko z osobną zgodą (`lista: true`).
async function handleHymnZglos(req, res) {
  if (isRateLimited(req, { name: 'hymn', windowMs: 60 * 60 * 1000, max: 8 })) {
    return res.status(429).json({ error: 'Za dużo zgłoszeń z tej sieci. Spróbuj ponownie za godzinę.' });
  }
  const { dane, blad } = hymnZgloszenie(req.body, new Date());
  if (blad) return res.status(400).json({ error: blad });
  try {
    const token = await firestoreToken();
    const r = await fetch(`${FIRESTORE_DOCS}/${HYMN_KOLEKCJA}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ fields: toFields(dane) }),
    });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    if (dane.email && req.body.lista === true) {
      const zapis = signupData({ email: dane.email, page: 'hymny-grup.html', zrodlo: 'hymn' }, new Date());
      if (zapis) await zapiszZapis(token, zapis);
    }
  } catch (e) {
    console.error('hymn-zglos error', e && e.message);
    return res.status(502).json({ error: 'Nie udało się zapisać zgłoszenia. Spróbuj za chwilę.' });
  }
  return res.status(200).json({ ok: true });
}

// Panel: zgłoszenia pogrupowane po nazwie grupy (bez adresów – tylko ich liczba).
async function handleHymnZgloszenia(req, res) {
  if (!checkAdminBasicAuth(req)) return res.status(401).json({ error: 'Niepoprawny login lub hasło.' });
  try {
    return res.status(200).json({ ok: true, grupy: hymnPogrupuj(await hymnWszystkie(await firestoreToken())) });
  } catch (e) {
    return res.status(502).json({ error: e.message });
  }
}

// Jeden mail pod każdy adres i usunięcie zgłoszeń (hymny i Warsztat). Nieudana wysyłka zostawia wpis na później.
async function wyslijIUsun(token, wpisy, m) {
  const transporter = nodemailer.createTransport({ service: 'gmail', auth: { user: process.env.GMAIL_ADDRESS, pass: process.env.GMAIL_APP_PASSWORD } });
  const wyslane = new Set();
  let ok = 0; const bledy = [];
  for (const w of wpisy.slice(0, 40)) {
    if (w.email && !wyslane.has(w.email)) {
      wyslane.add(w.email);
      try { await transporter.sendMail({ from: `"EduBox AI" <${process.env.GMAIL_ADDRESS}>`, to: w.email, subject: m.subject, text: m.text, html: m.html }); ok += 1; }
      catch (e) { bledy.push(e.message); continue; }
    }
    await fetch(`https://firestore.googleapis.com/v1/${w.name}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
  }
  return { ok, bledy };
}

// Panel: hymn nagrany → jeden mail do każdego, kto zostawił adres przy tej nazwie, i usunięcie zgłoszeń.
async function handleHymnGotowe(req, res) {
  if (!checkAdminBasicAuth(req)) return res.status(401).json({ error: 'Niepoprawny login lub hasło.' });
  const nazwa = hymnNazwa(req.body && req.body.nazwa);
  const slug = String((req.body && req.body.slug) || '').trim();
  if (!nazwa || !/^[a-z]{2,40}$/.test(slug)) return res.status(400).json({ error: 'Podaj nazwę grupy i slug (małe litery bez ogonków).' });
  const k = hymnKlucz(req.body.klucz || nazwa);
  for (const key of ['GMAIL_ADDRESS', 'GMAIL_APP_PASSWORD']) {
    if (!process.env[key]) return res.status(500).json({ error: `Brak zmiennej ${key} na Vercelu.` });
  }
  try {
    const token = await firestoreToken();
    const wpisy = (await hymnWszystkie(token)).filter((w) => w.klucz === k);
    const link = `https://eduboxpro.pl/hymny-grup.html?grupa=${slug}&utm_source=email&utm_medium=hymn-gotowy`;
    const m = hymnMail(nazwa, link);
    const { ok, bledy } = await wyslijIUsun(token, wpisy, m);
    return res.status(200).json({ ok: true, wyslano: ok, zgloszen: wpisy.length, bledy });
  } catch (e) {
    return res.status(502).json({ error: e.message });
  }
}

// ---- Warsztat Nauczyciela (od 31.12.2026) – opis w api/_lib/warsztat.js ----
async function handleWarsztatBrak(req, res) {
  if (isRateLimited(req, { name: 'warsztat-brak', windowMs: 60 * 60 * 1000, max: 40 })) return res.status(429).json({ error: 'Za dużo zgłoszeń.' });
  const lista = warsztatBraki(req.body, new Date());
  if (!lista.length) return res.status(200).json({ ok: true, zapisano: 0 });
  try {
    const token = await firestoreToken();
    for (const b of lista) {
      const r = await fetch(`${FIRESTORE_DOCS}/${BRAKI_KOLEKCJA}`, { method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ fields: toFields(b) }) });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
    }
  } catch (e) {
    console.error('warsztat-brak error', e && e.message);
    return res.status(502).json({ error: 'Nie udało się zapisać.' });
  }
  return res.status(200).json({ ok: true, zapisano: lista.length });
}
async function handleWarsztatBraki(req, res) {
  if (!checkAdminBasicAuth(req)) return res.status(401).json({ error: 'Niepoprawny login lub hasło.' });
  try {
    return res.status(200).json({ ok: true, braki: hymnPogrupuj(await hymnWszystkie(await firestoreToken(), BRAKI_KOLEKCJA)).slice(0, 100) });
  } catch (e) { return res.status(502).json({ error: e.message }); }
}

// Panel: dobudowaliśmy brakującą rzecz → jeden mail do tych, którzy zostawili adres, i usunięcie zgłoszeń.
async function handleWarsztatGotowe(req, res) {
  if (!checkAdminBasicAuth(req)) return res.status(401).json({ error: 'Niepoprawny login lub hasło.' });
  const nazwa = warsztatNazwa(req.body && req.body.nazwa), k = String((req.body && req.body.klucz) || '');
  if (!nazwa || !k) return res.status(400).json({ error: 'Brak nazwy.' });
  for (const key of ['GMAIL_ADDRESS', 'GMAIL_APP_PASSWORD']) {
    if (!process.env[key]) return res.status(500).json({ error: `Brak zmiennej ${key} na Vercelu.` });
  }
  try {
    const token = await firestoreToken();
    const wpisy = (await hymnWszystkie(token, BRAKI_KOLEKCJA)).filter((w) => w.klucz === k);
    const { ok, bledy } = await wyslijIUsun(token, wpisy, warsztatMail(nazwa));
    return res.status(200).json({ ok: true, wyslano: ok, zgloszen: wpisy.length, bledy });
  } catch (e) { return res.status(502).json({ error: e.message }); }
}

// ---- Wspierający z buycoffee.to: jednorazowa wiadomość (np. życzenia), od 21.12.2026 ----
// Adresy z arkusza Coffee_Codes – osoby podały je przy płatności, więc piszemy do nich tylko pojedyncze
// podziękowania z panelu, nigdy nie dopisujemy ich do listy mailingowej.
async function wspierajacyLista() {
  for (const key of ['GOOGLE_SERVICE_ACCOUNT_KEY', 'SHEETS_SPREADSHEET_ID']) {
    if (!process.env[key]) throw new Error(`Brak zmiennej ${key} na Vercelu.`);
  }
  const token = await getServiceAccountAccessToken(JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_KEY), 'https://www.googleapis.com/auth/spreadsheets');
  return supportersFromRows(await readCoffeeRows(token, process.env.SHEETS_SPREADSHEET_ID));
}

async function handleKawaLista(req, res) {
  if (!checkAdminBasicAuth(req)) return res.status(401).json({ error: 'Niepoprawny login lub hasło.' });
  try { return res.status(200).json({ ok: true, lista: await wspierajacyLista() }); }
  catch (e) { return res.status(502).json({ error: e.message }); }
}

async function handleKawaWyslij(req, res) {
  if (!checkAdminBasicAuth(req)) return res.status(401).json({ error: 'Niepoprawny login lub hasło.' });
  const { temat, tekst, test, emails } = req.body || {};
  for (const key of ['GMAIL_ADDRESS', 'GMAIL_APP_PASSWORD']) {
    if (!process.env[key]) return res.status(500).json({ error: `Brak zmiennej ${key} na Vercelu.` });
  }
  try {
    supporterEmail({ temat, tekst, name: '' }); // walidacja przed jakąkolwiek wysyłką
    const transporter = nodemailer.createTransport({ service: 'gmail', auth: { user: process.env.GMAIL_ADDRESS, pass: process.env.GMAIL_APP_PASSWORD } });
    const from = `"EduBox AI" <${process.env.GMAIL_ADDRESS}>`;
    if (test) {
      const m = supporterEmail({ temat: `[TEST] ${temat}`, tekst, name: 'Alicja Przykładowa' });
      await transporter.sendMail({ from, to: process.env.GMAIL_ADDRESS, subject: m.subject, text: m.text, html: m.html });
      return res.status(200).json({ ok: true, do: process.env.GMAIL_ADDRESS });
    }
    if (!Array.isArray(emails) || !emails.length) return res.status(400).json({ error: 'Brak adresów.' });
    const znani = new Map((await wspierajacyLista()).map(x => [x.email, x]));
    const wynik = [];
    for (const raw of emails.slice(0, 5)) {
      const email = normalizeEmail(raw);
      const osoba = znani.get(email);
      if (!osoba) { wynik.push({ email, ok: false, blad: 'adresu nie ma w arkuszu wpłat' }); continue; }
      try {
        const m = supporterEmail({ temat, tekst, name: osoba.name });
        await transporter.sendMail({ from, to: email, subject: m.subject, text: m.text, html: m.html });
        wynik.push({ email, ok: true });
      } catch (e) { wynik.push({ email, ok: false, blad: e.message }); }
    }
    return res.status(200).json({ ok: true, wynik });
  } catch (e) {
    return res.status(400).json({ error: e.message });
  }
}

export default async function handler(req, res) {
  if (req.method === 'GET' && req.query && req.query.podglad) {
    return handleMaterialyPreview(req, res);
  }
  if (req.method === 'GET' && req.query && req.query.wypisz) {
    return handleNewsletterWypisz(req, res);
  }
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Metoda niedozwolona' });
  }
  // Licznik ma własny, luźniejszy limit – wspólny limit kodów (20 / 10 min) blokowałby całą szkołę za jednym IP.
  if (req.body && req.body.action === 'licznik') return handleLicznik(req, res);
  if (req.body && req.body.action === 'hymn-zglos') return handleHymnZglos(req, res);
  if (req.body && req.body.action === 'warsztat-brak') return handleWarsztatBrak(req, res);

  // Endpoint sprawdza kody PRO (i, dla akcji materialy-*, chroni pliki płatne) - bez limitu
  // zapytań ktoś mógłby próbować "zgadnąć" PREMIUM_CODE skryptem wysyłającym tysiące prób.
  // 20 prób / 10 min / IP to sporo dla kogoś, kto się pomylił przy przepisywaniu kodu,
  // a praktycznie uniemożliwia brute-force (ten sam mechanizm co w chat.js/generate.js).
  // Zalogowany panel (wgrywanie pakietu z podglądem to kilkanaście zapytań naraz) omija limit;
  // nieudane logowania nadal się do niego liczą.
  if (!checkAdminBasicAuth(req) && isRateLimited(req, { name: 'verify-code', windowMs: 10 * 60 * 1000, max: 20 })) {
    return res.status(429).json({ valid: false, error: 'Zbyt wiele prób w krótkim czasie. Spróbuj ponownie za kilka minut.' });
  }

  const action = req.body && req.body.action;

  if (action === 'materialy-download') return handleMaterialyDownload(req, res);
  if (action === 'materialy-upload') return handleMaterialyUpload(req, res);
  if (action === 'materialy-delete') return handleMaterialyDelete(req, res);
  if (action === 'materialy-zapisz') return handleMaterialyZapisz(req, res);
  if (action === 'materialy-upload-start') return handleMaterialyUploadStart(req, res);
  if (action === 'newsletter-zapisz') return handleNewsletterZapisz(req, res);
  if (action === 'newsletter-lista') return handleNewsletterLista(req, res);
  if (action === 'coffee-manual') return handleCoffeeManual(req, res);
  if (action === 'liczniki-lista') return handleLicznikiLista(req, res);
  if (action === 'newsletter-usun') return handleNewsletterUsun(req, res);
  if (action === 'newsletter-wyslij') return handleNewsletterWyslij(req, res);
  if (action === 'hymn-zgloszenia') return handleHymnZgloszenia(req, res);
  if (action === 'warsztat-braki') return handleWarsztatBraki(req, res);
  if (action === 'warsztat-gotowe') return handleWarsztatGotowe(req, res);
  if (action === 'kawa-lista') return handleKawaLista(req, res);
  if (action === 'kawa-wyslij') return handleKawaWyslij(req, res);
  if (action === 'hymn-gotowe') return handleHymnGotowe(req, res);

  // --- Zachowanie domyślne, dokładnie jak dotychczas (menu.html, activatePro) ---
  const { code } = req.body;

  if (!code || typeof code !== 'string') {
    return res.status(400).json({ valid: false });
  }

  const normalized = code.trim().toUpperCase();

  // 1. Stały kod (bezpośredni zakup) — szybka ścieżka, działa jak dotychczas.
  if (normalized === process.env.PREMIUM_CODE) {
    return res.status(200).json({ valid: true });
  }

  // 1a. Roczny kod PRO (wsparcie od 49 zł) — sprawdzany bezpośrednio w arkuszu, bez Make.
  if (YEAR_CODE_PATTERN.test(normalized)) {
    const until = await checkYearCode(normalized);
    return res.status(200).json(until ? { valid: true, bonus: true, until } : { valid: false });
  }

  // Do Make trafia tylko kod z pasującym prefiksem (EDU- → polecenia, KAWA- → kawa). Wcześniej każdy
  // błędny kod (np. literówka w kodzie uniwersalnym) szedł do OBU scenariuszy: podwójne operacje Make
  // i ostrzeżenia w skrzynce przy zwykłej pomyłce.
  // 2. Kod bonusowy z programu poleceń — sprawdzany w Make (rejestr w Google Sheets).
  if (process.env.REFERRAL_WEBHOOK_URL && normalized.startsWith('EDU-')) {
    const referralResult = await checkWebhook(process.env.REFERRAL_WEBHOOK_URL, normalized);
    if (referralResult) {
      return res.status(200).json({ valid: true, bonus: true, until: referralResult.until });
    }
  }

  // 3. Kod z podziękowania za kawę (Buycoffee.to) — czasowy dostęp PRO, sprawdzany w Make.
  if (process.env.COFFEE_WEBHOOK_URL && normalized.startsWith('KAWA-')) {
    const coffeeResult = await checkWebhook(process.env.COFFEE_WEBHOOK_URL, normalized);
    if (coffeeResult) {
      return res.status(200).json({ valid: true, bonus: true, until: coffeeResult.until });
    }
  }

  return res.status(200).json({ valid: false });
}
