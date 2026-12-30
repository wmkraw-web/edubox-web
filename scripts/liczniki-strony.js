// Lista publicznych stron dla liczników bez ciasteczek (api/_lib/liczniki.js). Uruchom po zmianie publicPages.
const fs = require('fs');
const path = require('path');
const strony = require('../seo.config.js').publicPages.map((p) => p.path.replace(/\.html$/, '')).sort();
fs.writeFileSync(path.join(__dirname, '../api/_lib/licznikiStrony.json'), JSON.stringify(strony, null, 1) + '\n');
console.log(`liczniki: ${strony.length} stron`);
