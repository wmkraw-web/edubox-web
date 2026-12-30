#!/usr/bin/env node
'use strict';
// Budowanie na Vercelu (vercel.json → buildCommand): JSX zamieniamy na zwykły JS RAZ, przy publikacji,
// a nie w przeglądarce każdego użytkownika. Źródła w repo zostają bez zmian – dalej edytujemy *.html z <script type="text/babel">.
// Zamiana jest identyczna z tym, co robiła przeglądarka: ta sama biblioteka @babel/standalone w tej samej wersji i te same opcje
// (test: scripts/check-szybki-start.js). Każdy problem ze stroną = zostaje jej dotychczasowa wersja (Babel w przeglądarce);
// jedna strona nie przerywa publikacji.
// Źródła zostają nietknięte: gotowa strona powstaje w folderze „gotowe” (poza repo). Na próbę: node scripts/build-szybki-start.js
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

// Pliki leżą obok stron (katalog główny), bo moduły mają względne importy, np. './global-core.js'.
const PRZEDROSTEK = 'szybki--';
// Prywatne strony z danymi dzieci i zdrowia zostawiamy dokładnie takie, jakie są.
const POMIJANE = ['podopieczni.html', 'zdrowie.html'];
const WERSJE = { '8.1.9': 'babel-standalone-8', '7.23.6': 'babel-standalone-7-23', '7.26.10': 'babel-standalone-7-26' };

const SKRYPT_JSX = /<script type="text\/babel"( data-type="module")?>([\s\S]*?)<\/script>/g;
const TAG_BABEL = /[ \t]*<script\b[^>]*\bsrc="https:\/\/unpkg\.com\/@babel\/standalone@([\d.]+)\/babel\.min\.js"[^>]*><\/script>\n?/g;

// Opcje przepisane z buildBabelOptions w @babel/standalone (bez mapy źródeł).
function kompiluj(babel, kod, modul) {
  return babel.transform(kod, {
    filename: 'Inline Babel script',
    presets: modul ? [['react', { runtime: 'classic' }], ['env', { modules: false }]] : [['react', { runtime: 'classic' }], 'env'],
    targets: modul ? { browsers: undefined, esmodules: true } : { browsers: undefined },
    sourceMaps: false
  }).code;
}

// HTML strony → { html, js } albo null, gdy strony nie ruszamy.
function przerobStrone(html, nazwaJs, wczytajBabel) {
  const skrypty = [...html.matchAll(SKRYPT_JSX)];
  const tagi = [...html.matchAll(TAG_BABEL)];
  const wszystkie = (html.match(/<script\b[^>]*text\/babel/g) || []).length;
  if (!wszystkie) return null;
  if (skrypty.length !== 1 || wszystkie !== 1 || tagi.length !== 1) throw new Error(`nietypowy układ (JSX: ${wszystkie}, Babel: ${tagi.length})`);
  const pakiet = WERSJE[tagi[0][1]];
  if (!pakiet) throw new Error(`nieznana wersja Babel ${tagi[0][1]}`);
  const [caly, modul, kod] = skrypty[0];
  const js = kompiluj(wczytajBabel(pakiet), kod, !!modul);
  const wersja = crypto.createHash('sha256').update(js).digest('hex').slice(0, 10);
  const adres = `/${nazwaJs}?v=${wersja}`;
  // defer/module: kod rusza po wczytaniu całej strony i w kolejności, tak jak dotąd uruchamiał go Babel.
  const nowy = html
    .replace(caly, () => `<script ${modul ? 'type="module"' : 'defer'} src="${adres}"></script>`)
    .replace(tagi[0][0], () => '');
  return { html: nowy, js };
}

function zbuduj(root, log = console.log) {
  const strony = [
    ...fs.readdirSync(root).filter((f) => f.endsWith('.html')),
    ...(fs.existsSync(path.join(root, 'blog-wpisy')) ? fs.readdirSync(path.join(root, 'blog-wpisy')).filter((f) => f.endsWith('.html')).map((f) => 'blog-wpisy/' + f) : [])
  ].filter((f) => !POMIJANE.includes(f));
  const wczytaj = (p) => require(p);
  const wynik = { gotowe: [], pominiete: [] };
  for (const f of strony) {
    try {
      const nazwaJs = PRZEDROSTEK + f.replace(/\.html$/, '.js').replace('/', '--');
      const r = przerobStrone(fs.readFileSync(path.join(root, f), 'utf8'), nazwaJs, wczytaj);
      if (!r) continue;
      fs.writeFileSync(path.join(root, nazwaJs), r.js); // najpierw JS, potem strona, która go woła
      fs.writeFileSync(path.join(root, f), r.html);
      wynik.gotowe.push(f);
    } catch (e) { wynik.pominiete.push(f); log(`[Szybki start] ${f}: zostaje po staremu – ${e.message}`); }
  }
  log(`[Szybki start] Gotowe strony: ${wynik.gotowe.length}, po staremu: ${wynik.pominiete.length}`);
  return wynik;
}

// Do osobnego folderu trafia tylko to, co ma być publiczne. Bez tego Vercel (przy własnym buildCommand) wystawiał źródła
// z /api i middleware.js jako zwykłe pliki. Funkcje i middleware Vercel bierze dalej z repo.
const WYJSCIE = 'gotowe';
const NIEPUBLICZNE = new Set([WYJSCIE, 'node_modules', 'api', 'scripts', 'docs', 'seo-reports', '.git', '.github', '.vercel', '.gitignore', '.env', '.env.local',
  'middleware.js', 'package.json', 'package-lock.json', 'vercel.json', 'README.md', 'CLAUDE.md']);

function skopiuj(root) {
  const cel = path.join(root, WYJSCIE);
  fs.rmSync(cel, { recursive: true, force: true });
  fs.mkdirSync(cel);
  for (const f of fs.readdirSync(root)) if (!NIEPUBLICZNE.has(f)) fs.cpSync(path.join(root, f), path.join(cel, f), { recursive: true });
  return cel;
}

module.exports = { kompiluj, przerobStrone, zbuduj, skopiuj, WERSJE, POMIJANE, NIEPUBLICZNE, WYJSCIE, PRZEDROSTEK };

// Błąd kopiowania przerywa publikację (zostaje poprzednia, działająca wersja); błąd jednej strony – nie.
if (require.main === module) zbuduj(skopiuj(path.join(__dirname, '..')));
