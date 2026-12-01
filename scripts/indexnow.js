'use strict';

// IndexNow (od 1.12.2026): powiadamia Binga (i inne wyszukiwarki z IndexNow) o nowych i zmienionych
// stronach, zamiast czekać, aż robot sam je znajdzie. Bing daje ~2/3 wejść z wyszukiwarek.
// Klucz jest publiczny z założenia – leży w pliku /<klucz>.txt w katalogu głównym strony.
//
// Użycie: node scripts/indexnow.js            – adresy z sitemap.xml z lastmod z ostatnich 2 dni
//         node scripts/indexnow.js --days 30  – szerzej
//         node scripts/indexnow.js --all      – cała mapa strony
//         node scripts/indexnow.js --dry      – tylko wypisz, nic nie wysyłaj

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const HOST = 'eduboxpro.pl';
const KEY = '77631e5c3c164b0ca625523935763c04';
const ENDPOINT = 'https://api.indexnow.org/indexnow';

function urlsFromSitemap(xml, { all = false, days = 2, now = Date.now() } = {}) {
  const out = [];
  const re = /<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?/g;
  let m;
  const since = now - days * 24 * 60 * 60 * 1000;
  while ((m = re.exec(xml))) {
    const [, loc, lastmod] = m;
    if (!loc.startsWith(`https://${HOST}/`)) continue;
    if (all || (lastmod && Date.parse(lastmod) >= since)) out.push(loc);
  }
  return out;
}

async function main() {
  const args = process.argv.slice(2);
  const all = args.includes('--all');
  const dry = args.includes('--dry');
  const di = args.indexOf('--days');
  const days = di >= 0 ? Number(args[di + 1]) || 2 : 2;
  if (!fs.existsSync(path.join(ROOT, `${KEY}.txt`))) throw new Error('Brak pliku z kluczem IndexNow w katalogu głównym.');
  const urls = urlsFromSitemap(fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8'), { all, days });
  console.log(`[IndexNow] adresów do zgłoszenia: ${urls.length}`);
  urls.forEach(u => console.log('  ' + u));
  if (!urls.length || dry) return;
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls.slice(0, 10000) })
  });
  console.log(`[IndexNow] odpowiedź: ${res.status} ${res.statusText}`);
  // 200 = przyjęte, 202 = przyjęte, klucz w trakcie sprawdzania. Reszta to błąd (np. 403 – zły klucz).
  if (res.status !== 200 && res.status !== 202) process.exit(1);
}

if (require.main === module) main().catch(e => { console.error(e.message); process.exit(1); });
module.exports = { urlsFromSitemap, KEY, HOST };
