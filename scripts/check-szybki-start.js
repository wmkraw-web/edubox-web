// Testy zamiany JSX przy publikacji (scripts/build-szybki-start.js) na plikach z repo – bez zapisywania czegokolwiek.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { przerobStrone, POMIJANE, WERSJE, NIEPUBLICZNE, WYJSCIE } = require('./build-szybki-start.js');
const ROOT = path.join(__dirname, '..');
let ok = 0, fail = 0;
const check = (n, c) => { if (c) { ok++; console.log('✅ ' + n); } else { fail++; console.log('❌ ' + n); } };

const strony = [...fs.readdirSync(ROOT), ...fs.readdirSync(path.join(ROOT, 'blog-wpisy')).map(f => 'blog-wpisy/' + f)]
  .filter(f => f.endsWith('.html') && !POMIJANE.includes(f) && fs.readFileSync(path.join(ROOT, f), 'utf8').includes('text/babel"'));
const bledy = [], zostalBabel = [], zmienionaReszta = [];
for (const f of strony) {
  try {
    const html = fs.readFileSync(path.join(ROOT, f), 'utf8');
    const r = przerobStrone(html, 'szybki--x.js', require);
    if (!r) { bledy.push(f + ' (brak JSX)'); continue; }
    if (/@babel\/standalone|<script[^>]*text\/babel/.test(r.html)) zostalBabel.push(f);
    // Poza skryptem i znacznikiem biblioteki strona ma być nietknięta (tytuł, opis, treść dla wyszukiwarek).
    const bezSkryptow = s => s.replace(/[ \t]*<script\b[^>]*@babel\/standalone[^>]*><\/script>\n?/g, '').replace(/<script[^>]*text\/babel[^>]*>[\s\S]*?<\/script>|<script (?:defer|type="module") src="\/szybki--x\.js[^>]*><\/script>/, '@');
    if (bezSkryptow(html) !== bezSkryptow(r.html)) zmienionaReszta.push(f);
    if (!/^\s*(import|export)\s/m.test(r.js)) new vm.Script(r.js, { filename: f });
  } catch (e) { bledy.push(`${f}: ${e.message}`); }
}
check(`każda strona z JSX da się przygotować wcześniej (${strony.length})${bledy.length ? ' – ' + bledy.join('; ') : ''}`, strony.length > 60 && !bledy.length);
check('gotowe strony nie wczytują już Babel' + (zostalBabel.length ? ' – ' + zostalBabel : ''), !zostalBabel.length);
check('reszta strony bez zmian' + (zmienionaReszta.length ? ' – ' + zmienionaReszta : ''), !zmienionaReszta.length);
check('strony prywatne są pomijane', ['podopieczni.html', 'zdrowie.html'].every(f => POMIJANE.includes(f)));
const vercel = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
check('Vercel uruchamia ten skrypt i bierze gotowy folder', vercel.buildCommand === 'node scripts/build-szybki-start.js' && vercel.outputDirectory === WYJSCIE);
check('kod serwera, notatki i konfiguracja nie trafiają na stronę', ['api', 'middleware.js', 'node_modules', '.git', '.env', '.env.local', 'CLAUDE.md', 'docs', 'scripts'].every(f => NIEPUBLICZNE.has(f)));
check('zainstalowane wersje Babel zgadzają się z adresami na stronach', Object.entries(WERSJE).every(([w, p]) => require(p + '/package.json').version === w));
console.log(`\n[Szybki start] ${ok} OK, ${fail} błędów`);
if (fail) process.exit(1);
