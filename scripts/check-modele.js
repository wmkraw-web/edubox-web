#!/usr/bin/env node
// Pilnuje, żeby w kodzie serwera nie został model AI, który dostawca już wyłączył.
// Lista wycofań (data wyłączenia + zamiennik) jest w scripts/model-deprecations.json – uzupełniana przy
// comiesięcznym przeglądzie ze strony https://developers.openai.com/api/docs/deprecations.
//
// Wynik:
//   BŁĄD  – model wyłączony (data minęła), a wciąż stoi w kodzie → czerwony test (zapas w łańcuchu by nie zadziałał).
//   UWAGA – do wyłączenia zostało mniej niż `warnDays` dni → tylko ostrzeżenie, test przechodzi.
// Szukamy dokładnych nazw w cudzysłowach ('gpt-4.1'), więc 'gpt-4.1-mini' nie myli się z 'gpt-4.1'.
// Komentarze i mapa RETIRED_MODELS (stare nazwy → następcy) celowo się nie liczą.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'model-deprecations.json'), 'utf8'));
const today = process.env.MODELE_TODAY || new Date().toISOString().slice(0, 10);
const warnDays = data.warnDays || 45;

function files(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(d => {
    const p = path.join(dir, d.name);
    if (d.isDirectory()) return files(p);
    return /\.(js|mjs)$/.test(d.name) && !/\.test\.js$/.test(d.name) ? [p] : [];
  });
}

function stripComments(src) {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:'"`])\/\/.*$/gm, '$1');
}

const days = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
let errors = 0, warnings = 0;
const lines = [];

for (const file of files(path.join(ROOT, 'api'))) {
  let src = stripComments(fs.readFileSync(file, 'utf8'));
  // Mapa starych nazw → następców to właśnie obsługa wycofania, nie użycie modelu.
  src = src.replace(/const RETIRED_MODELS\s*=\s*\{[\s\S]*?\};/, '');
  for (const m of data.models) {
    const re = new RegExp(`['"\`]${m.id.replace(/[.]/g, '\\.')}['"\`]`);
    if (!re.test(src)) continue;
    const rel = path.relative(ROOT, file);
    const left = days(today, m.shutdown);
    if (left <= 0) {
      errors++;
      lines.push(`BŁĄD   ${rel}: ${m.id} wyłączony od ${m.shutdown} (${m.provider}) – zamień na ${m.replacement}`);
    } else if (left <= warnDays) {
      warnings++;
      lines.push(`UWAGA  ${rel}: ${m.id} będzie wyłączony ${m.shutdown} (za ${left} dni) – zamiennik: ${m.replacement}`);
    }
  }
}

console.log(lines.join('\n') || 'Brak modeli z listy wycofań w kodzie serwera.');
console.log(`modele:check – błędów: ${errors}, ostrzeżeń: ${warnings} (lista z ${data.checked}, dziś ${today})`);
process.exit(errors ? 1 : 0);
