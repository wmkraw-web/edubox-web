// Wyciąga czysty tekst (plain text) z surowej wiadomości e-mail w formacie RFC822 (nagłówki + treść),
// takiej jaką zwraca IMAP przy pobieraniu pełnej wiadomości. Obsługuje zarówno proste wiadomości
// tekstowe, jak i wieloczęściowe (multipart) - w tym zagnieżdżone multipart/alternative.
// CZYSTA funkcja (brak zależności od sieci) - w pełni testowalna lokalnie, patrz
// extractEmailText.test.js.
function decodeQuotedPrintable(str) {
    return str
        .replace(/=\r?\n/g, '') // znak "miękkiego" złamania linii - usuwamy
        .replace(/=([0-9A-Fa-f]{2})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
}

function decodeBody(body, encoding) {
    const enc = (encoding || '').toLowerCase().trim();
    if (enc === 'base64') {
        try {
            return Buffer.from(body.replace(/\s/g, ''), 'base64').toString('utf-8');
        } catch (e) {
            return body;
        }
    }
    if (enc === 'quoted-printable') {
        return Buffer.from(decodeQuotedPrintable(body), 'latin1').toString('utf-8');
    }
    return body;
}

// Encje HTML: Buycoffee od 12.2026 wysyła maile TYLKO w HTML i część polskich liter koduje encjami
// (np. "z&#322;" zamiast "zł", "Kto&#347;" zamiast "Ktoś"). Bez dekodowania wzorzec kwoty
// "... zł" nie trafiał i wpłata kończyła się alertem "Nierozpoznana wiadomość" (2.12.2026).
const NAMED_ENTITIES = {
    nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'",
    zwnj: '', zwj: '', shy: '', thinsp: ' ', hairsp: ' ', ensp: ' ', emsp: ' ',
    ndash: '–', mdash: '—', hellip: '…', bdquo: '„', rdquo: '”', ldquo: '“', lsquo: '‘', rsquo: '’',
    oacute: 'ó', Oacute: 'Ó', euro: '€', copy: '©'
};

function decodeHtmlEntities(str) {
    return str.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, ent) => {
        if (ent[0] === '#') {
            const code = ent[1] === 'x' || ent[1] === 'X' ? parseInt(ent.slice(2), 16) : parseInt(ent.slice(1), 10);
            // Zero-width i inne niewidoczne znaki (preheader mailingów) wycinamy, zwykłe zamieniamy na znak.
            if (code === 0x200b || code === 0x200c || code === 0x200d || code === 0xfeff || code === 0xad) return '';
            try { return String.fromCodePoint(code); } catch (e) { return whole; }
        }
        return Object.prototype.hasOwnProperty.call(NAMED_ENTITIES, ent) ? NAMED_ENTITIES[ent] : whole;
    });
}

function stripHtml(html) {
    const text = html
        .replace(/<head[\s\S]*?<\/head>/gi, '') // <title> i style z nagłówka to nie treść maila
        .replace(/<!--[\s\S]*?-->/g, '') // komentarze, w tym warunkowe bloki Outlooka <!--[if mso]>
        .replace(/<style[\s\S]*?<\/style>/gi, '')
        .replace(/<script[\s\S]*?<\/script>/gi, '')
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/(p|div|tr|li|h[1-6])>/gi, '\n')
        .replace(/<[^>]+>/g, '');
    return decodeHtmlEntities(text)
        .replace(/[ \t\u00a0\u200a]+/g, ' ')
        .replace(/ *\r?\n */g, '\n')
        .replace(/\n{3,}/g, '\n\n');
}

function parseHeaders(block) {
    const headers = {};
    // Nagłówki mogą się zawijać na kolejne linie zaczynające się spacją/tabem - łączymy je z powrotem.
    const unfolded = block.replace(/\r?\n[ \t]+/g, ' ');
    unfolded.split(/\r?\n/).forEach(line => {
        const idx = line.indexOf(':');
        if (idx === -1) return;
        const name = line.slice(0, idx).trim().toLowerCase();
        const value = line.slice(idx + 1).trim();
        headers[name] = value;
    });
    return headers;
}

function splitHeadersAndBody(raw) {
    const idx = raw.search(/\r?\n\r?\n/);
    if (idx === -1) return { headers: parseHeaders(raw), body: '' };
    const headerBlock = raw.slice(0, idx);
    const body = raw.slice(idx).replace(/^\r?\n\r?\n/, '');
    return { headers: parseHeaders(headerBlock), body };
}

function getBoundary(contentType) {
    const match = /boundary="?([^";]+)"?/i.exec(contentType || '');
    return match ? match[1] : null;
}

// Rekurencyjnie przeszukuje część MIME (i jej pod-części, jeśli sama jest multipart) w poszukiwaniu
// najlepszego tekstu do wyciągnięcia: text/plain ma pierwszeństwo, text/html jako fallback.
function findBestText(headers, body) {
    const contentType = headers['content-type'] || 'text/plain';

    if (/multipart\//i.test(contentType)) {
        const boundary = getBoundary(contentType);
        if (!boundary) return null;
        const parts = body.split(`--${boundary}`).slice(1, -1); // pierwszy i ostatni fragment to preambuła/epilog
        let plainResult = null;
        let htmlResult = null;
        for (const part of parts) {
            const { headers: partHeaders, body: partBody } = splitHeadersAndBody(part);
            const result = findBestText(partHeaders, partBody);
            if (!result) continue;
            if (result.isHtml && !htmlResult) htmlResult = result;
            if (!result.isHtml && !plainResult) plainResult = result;
        }
        return plainResult || htmlResult;
    }

    if (/text\/plain/i.test(contentType)) {
        const encoding = headers['content-transfer-encoding'];
        return { text: decodeBody(body, encoding), isHtml: false };
    }
    if (/text\/html/i.test(contentType)) {
        const encoding = headers['content-transfer-encoding'];
        return { text: stripHtml(decodeBody(body, encoding)), isHtml: true };
    }
    return null;
}

function extractEmailText(rawSource) {
    if (!rawSource) return '';
    const raw = typeof rawSource === 'string' ? rawSource : rawSource.toString('utf-8');
    const { headers, body } = splitHeadersAndBody(raw);
    const result = findBestText(headers, body);
    return result ? result.text.trim() : '';
}

module.exports = { extractEmailText, decodeHtmlEntities };
