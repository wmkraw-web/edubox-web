'use strict';
// Biblioteka darmowych gier na tablicę: z scripts/gry-dane.js robi gry-na-tablice.html i gry/<slug>.html.
// node scripts/generate-gry.js (potem npm run seo:sitemap); --check sprawdza, czy strony zgadzają się z danymi.
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), BASE = 'https://eduboxpro.pl';
const GRY = require('./gry-dane');
const okno = { btoa, atob, escape, unescape }; okno.window = okno; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'warsztat-gra.js'), 'utf8'), okno);
const Gr = okno.EduWarsztatGra, WER = /warsztat-gra\.js\?v=\d+/.exec(fs.readFileSync(path.join(ROOT, 'gra.html'), 'utf8'))[0];

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const json = (x) => JSON.stringify(x).replace(/</g, '\\u003c');
const TEMATY = { okazje: 'Święta i okazje', zima: 'Zima i ferie', wiosna: 'Wiosna i Wielkanoc', matematyka: 'Matematyka', polski: 'Język polski', przyroda: 'Przyroda i świat', angielski: 'Język angielski', muzyka: 'Muzyka', przedszkole: 'Dla przedszkolaków' };
const GRUPY = { przedszkole: 'przedszkole', 1: 'klasa 1', 2: 'klasa 2', 3: 'klasa 3' };
const TYPY = { pary: 'łączenie w pary', quiz: 'quiz', sortowanie: 'przeciąganie do koszy' };

// '🐄 krowa' → { o, t }
function karta(s) { const m = /^([^\p{L}\p{N}_]*\p{Extended_Pictographic}[^\p{L}\p{N}_\s]*)\s*(.*)$/u.exec(s); return m ? { o: m[1].trim(), t: m[2] } : { o: '', t: s }; }
function surowa(d) {
  const g = { tytul: d.tytul, polecenie: d.polecenie, nieczytaja: !!d.nieczytaja };
  if (d.quiz) return { ...g, typ: 'quiz', pytania: d.quiz.map(([t, dobra, zle, brawo]) => ({ t, dobra: karta(dobra), zle: zle.map(karta), brawo })) };
  if (d.pary) return { ...g, typ: 'pary', pary: d.pary.map((p) => p.map(karta)) };
  return { ...g, typ: 'sortowanie', kosze: Object.entries(d.kosze).map(([k, r]) => ({ ...karta(k), rzeczy: r.map(karta) })) };
}
const gra = (d) => Gr.czytaj(surowa(d));

const url = (d) => `/gry/${d.slug}.html`;
const klasy = (d) => { const k = d.dla.filter((x) => x !== 'przedszkole').sort(), p = d.dla.includes('przedszkole') ? 'przedszkole' : ''; return [p, k.length > 1 ? `klasy ${k.slice(0, -1).join(', ')} i ${k[k.length - 1]}` : k.length ? `klasa ${k[0]}` : ''].filter(Boolean).join(' i '); };
// Działanie nie może się złamać na końcu wiersza.
const zwarte = (h) => h.replace(/(\d) ([·:+-]) (?=\d)/g, '$1\u00a0$2\u00a0');
const ile = (g) => { const n = g.typ === 'quiz' ? g.pytania.length : g.typ === 'pary' ? g.pary.length : g.kosze.reduce((a, k) => a + k.rzeczy.length, 0), f = g.typ === 'quiz' ? ['pytania', 'pytań'] : g.typ === 'pary' ? ['pary', 'par'] : ['karty', 'kart']; return `${n} ${n < 5 || (n > 20 && n % 10 > 1 && n % 10 < 5) ? f[0] : f[1]}`; };
// Długi wyraz dostaje mniejsze litery, żeby na telefonie nie łamał się w środku („marchew-ka”).
const dlugi = (t) => String(t).split(/\s+/).some((w) => w.length > 7);
const bardzoDlugi = t => t.split(' ').some(s => s.length > 11);
const pole = (x, k) => `<span${k || dlugi(x.t) ? ` class="${k || (bardzoDlugi(x.t) ? 'dl bd' : 'dl')}"` : ''}>${x.o ? `<i>${esc(x.o)}</i>` : ''}${esc(x.t)}</span>`;
// Mała plansza z prawdziwej treści gry, ozdobna. Odpowiedzi w stałej, ale nie podpowiadającej kolejności.
function plansza(d, g) {
  let s;
  if (g.typ === 'pary') { const p = g.pary.slice(0, 3); s = [p[0][0], p[1][1], 0, p[2][0], p[2][1], 0, p[0][1], p[1][0]].map((x) => (x ? pole(x) : '<span class="tyl">?</span>')).join(''); }
  if (g.typ === 'quiz') { const p = g.pytania[0], o = p.odp.slice(0, 4), n = d.slug.length % o.length; s = `<span class="pyt">${esc(p.t)}</span>` + o.map((_, i) => pole(o[(i + n) % o.length], 'odp')).join(''); }
  if (g.typ === 'sortowanie') {
    const k = g.kosze, rz = k.length === 2 ? [k[1].rzeczy[0], k[0].rzeczy[1], k[0].rzeczy[0], k[1].rzeczy[1]] : k.length === 3 ? [k[2].rzeczy[0], k[0].rzeczy[0], k[1].rzeczy[1]] : [k[2].rzeczy[0], k[0].rzeczy[0], k[3].rzeczy[1], k[1].rzeczy[1]];
    s = k.map((x) => `<span class="kosz" style="grid-column:span ${k.length === 2 ? 2 : 1}">${esc(x.o ? x.o + ' ' + x.t : x.t)}</span>`).join('') + rz.map((x) => pole(x)).join('');
  }
  return `<div class="gr-plansza${g.typ === 'sortowanie' && g.kosze.length === 3 ? ' trzy' : ''}" aria-hidden="true">${s}</div>`;
}

// Karta pracy do gry: gotowy PDF z scripts/generate-karty.js.
const pdf = (d) => `/karty/${d.slug}.pdf`, podgladKarty = (d) => `<img src="/karty/podglad/${d.slug}.jpg" alt="Karta pracy: ${esc(d.nazwa)}" width="476" height="674" loading="lazy">`;
const SKRYPT_KARTY = `document.addEventListener('click',function(e){var a=e.target;while(a&&a.getAttribute&&!a.getAttribute('data-karta'))a=a.parentNode;if(a&&a.getAttribute)try{gtag('event','karta_pobrana',{gra:a.getAttribute('data-karta')});}catch(x){}});`;
const filtr = (n, slowo) => `<div class="gr-filtr" role="group" aria-label="Dla kogo"><button data-f="" aria-pressed="true">Wszystkie</button>${[['przedszkole', 'przedszkole'], ...Object.entries(GRUPY).filter(([k]) => k !== 'przedszkole')].map(([k, v]) => `<button data-f="${k}" aria-pressed="false">${v[0].toUpperCase() + v.slice(1)}</button>`).join('')}</div><p class="gr-ile" id="ile" aria-live="polite">${slowo}: ${n}</p>`;
const tematy = (kafel, klasa) => Object.entries(TEMATY).filter(([t]) => GRY.some((d) => d.temat === t)).map(([t, n]) => `<div data-temat id="${t}"><h2>${n}</h2><ul class="${klasa}">${GRY.filter((d) => d.temat === t).map(kafel).join('')}</ul></div>`).join('\n');
const skryptFiltra = (slowo) => `var g=document.querySelectorAll('.gr-filtr button'),i;
function pokaz(f){var n=0,j,k,l=document.querySelectorAll('[data-temat]');for(j=0;j<g.length;j++)g[j].setAttribute('aria-pressed',String(g[j].getAttribute('data-f')===f));
for(j=0;j<l.length;j++){var x=l[j].querySelectorAll('li'),w=0;for(k=0;k<x.length;k++){var t=!f||(' '+x[k].getAttribute('data-dla')+' ').indexOf(' '+f+' ')>=0;x[k].hidden=!t;if(t)w++;}l[j].hidden=!w;n+=w;}document.getElementById('ile').textContent='${slowo}: '+n;}
for(i=0;i<g.length;i++)g[i].onclick=function(){pokaz(this.getAttribute('data-f'));};
var m=/[?&]dla=(\\w+)/.exec(location.search);if(m)for(i=0;i<g.length;i++)if(g[i].getAttribute('data-f')===m[1])pokaz(m[1]);`;

function glowa({ title, description, adres, ld, ogType = 'website' }) {
  return `<!DOCTYPE html>
<html lang="pl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${BASE}${adres}">
<meta property="og:type" content="${ogType}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${BASE}${adres}">
<meta property="og:image" content="${BASE}/gry-og.jpg">
<meta property="og:locale" content="pl_PL">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${BASE}/gry-og.jpg">
<link rel="icon" href="/icon-96.png" type="image/png">
<link href="https://fonts.googleapis.com/css2?family=Patrick+Hand&amp;family=Plus+Jakarta+Sans:wght@400;600;700;800&amp;display=swap" rel="stylesheet">
<link rel="stylesheet" href="/warsztat.css?v=6">
<link rel="stylesheet" href="/gry.css?v=5">
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-CL194R0J5H"></script>
<script src="/cookie-consent.js" defer></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  // Google Consent Mode v2 - domyslnie WYLACZONE, dopoki uzytkownik nie zgodzi sie w banerze cookies.
  gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied' });
  if (localStorage.getItem('eduboxCookieConsent') === 'granted') {
    gtag('consent', 'update', { analytics_storage: 'granted' });
  }
  gtag('js', new Date());
  gtag('config', 'G-CL194R0J5H');
</script>
<script type="application/ld+json">${json(ld)}</script>
</head>
<body class="wz gry">
<header class="gr-gora"><div class="wz-w"><a href="/index.html">EduBox AI</a><nav aria-label="Gry i karty"><a href="/gry-na-tablice.html">Wszystkie gry</a><a href="/karty-pracy.html">Karty pracy</a></nav></div></header>
`;
}
const stopka = `<footer class="gr-stopka"><div class="wz-w">Gry i karty pracy są darmowe, bez logowania i bez reklam. Widzisz błąd? <a href="mailto:edubox.ai@gmail.com?subject=Gry%20na%20tablic%C4%99">Napisz na edubox.ai@gmail.com</a>. <a href="/polityka-prywatnosci.html">Prywatność</a></div></footer>
</body>
</html>
`;
// Pole, z którego zlecenie idzie prosto do Warsztatu (ten sam schowek co kafel na stronie głównej).
const zamow = (h, p, poczatek, przyklad) => `<section class="wz-mata gr-zmien gr-sek"><div class="wz-w"><h2>${h}</h2><p>${p}</p>
<form class="wz-kartka" id="zmien" data-poczatek="${esc(poczatek)}"><label for="zmienPole">Co ma być w grze?</label><textarea class="wz-pole" id="zmienPole" maxlength="600" required placeholder="${esc(przyklad)}"></textarea><div class="wz-dol"><button class="wz-btn wz-wyslij">Zrób moją grę</button></div></form></div></section>
`;
const SKRYPT_ZMIEN = `var f=document.getElementById('zmien');f.onsubmit=function(e){e.preventDefault();var t=document.getElementById('zmienPole').value.trim();if(!t)return;try{sessionStorage.setItem('eduboxWarsztatStart',f.getAttribute('data-poczatek')+t);}catch(x){}location.href='/warsztat.html?utm_source=eduboxpro&utm_medium=gry';};`;

const kafelek = (d) => { const g = gra(d); return `<li data-dla="${d.dla.join(' ')}"><a href="${url(d)}">${plansza(d, g)}<b>${esc(d.nazwa)}</b><small>${klasy(d)} · ${TYPY[g.typ]} · ${ile(g)}</small></a></li>`; };

function strona(d) {
  const g = gra(d), glowna = GRUPY[d.dla[0]];
  const title = [`${d.nazwa}: gra na tablicę, ${glowna}`, `${d.nazwa}: gra na tablicę`].find((t) => t.length <= 65) || d.nazwa;
  const start = `Darmowa gra na tablicę interaktywną, ${glowna}. `, zd = d.opis.split(/(?<=\.) /), description = [start + d.opis, start + zd[0], d.opis, zd[0]].find((t) => t.length <= 180) || start;
  const ld = [{ '@context': 'https://schema.org', '@type': 'LearningResource', name: d.nazwa, description: d.opis, url: BASE + url(d), inLanguage: 'pl-PL', learningResourceType: 'gra interaktywna', educationalLevel: klasy(d), keywords: d.pytania, isAccessibleForFree: true, interactivityType: 'active', audience: { '@type': 'EducationalAudience', educationalRole: 'teacher' }, publisher: { '@type': 'Organization', name: 'EduBox AI', url: BASE + '/' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Gry na tablicę', item: BASE + '/gry-na-tablice.html' }, { '@type': 'ListItem', position: 2, name: d.nazwa, item: BASE + url(d) }] }];
  const punkty = (x) => (x.temat === d.temat ? 2 : 0) + (x.dla[0] === d.dla[0] ? 2 : x.dla.includes(d.dla[0]) ? 1 : 0);
  const inne = GRY.filter((x) => x !== d).map((x, i) => [punkty(x), i, x]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).slice(0, 3).map((x) => x[2]);
  return glowa({ title, description, adres: url(d), ld }) + `<main>
<section class="wz-mata gr-czolo"><div class="wz-w gr-dwa"><div>
<p class="gr-okr">${klasy(d)} · ${TYPY[g.typ]} · ${ile(g)}</p>
<h1>${esc(d.nazwa)}</h1>
<p>${zwarte(esc(d.opis))}</p>
<div class="gr-akcje"><button class="wz-btn gr-graj" id="graj">Zagraj<span class="gr-szer"> na tablicy</span></button><a class="wz-btn lekki" href="${pdf(d)}" download data-karta="${d.slug}">Pobierz kartę pracy</a><button class="wz-btn lekki" id="pobierz">Pobierz na pendrive</button><button class="wz-btn lekki" id="link">Kopiuj link</button></div>
<p class="gr-drobne" id="stan" aria-live="polite">Za darmo i bez logowania. Działa na tablicy, komputerze, tablecie i telefonie.</p>
</div>${plansza(d, g)}</div></section>
<section class="gr-tresc gr-sek"><div class="wz-w gr-dwa" style="align-items:start"><div><h2>Jak poprowadzić</h2><p>${esc(d.jak)}</p><h3>Co dalej, bez tablicy</h3><p>${esc(d.potem)}</p></div>
<div><h2>Sprawdź przed lekcją</h2><details><summary>Cała treść z odpowiedziami</summary>${Gr.podglad(g).replace(/^<h1>.*?<\/h1>/, '')}</details></div></div></section>
<section class="gr-sek" id="karta"><div class="wz-w gr-zkarta"><a href="${pdf(d)}" target="_blank" rel="noopener" data-karta="${d.slug}">${podgladKarty(d)}</a><div><h2>Karta pracy do tej gry</h2><p>Wydrukuj dzieciom pierwszą stronę. Jest na niej kod: dziecko skanuje go w domu telefonem i gra jeszcze raz na ten sam temat.</p><p>Druga strona jest dla Ciebie, z odpowiedziami i pomysłem na zajęcia.</p><p><a class="wz-btn" href="${pdf(d)}" target="_blank" rel="noopener" data-karta="${d.slug}">Otwórz kartę do druku</a></p><p><a href="/karty-pracy.html">Wszystkie karty pracy</a></p></div></div></section>
${zamow('Zmień tę grę pod swoją klasę', 'Napisz, co ma być inaczej. Warsztat Nauczyciela ułoży nową grę na ten sam temat, a Ty sprawdzisz ją przed lekcją.', `Zrób grę na tablicę podobną do gry „${d.nazwa}” (${glowna}, ${TYPY[g.typ]}). Zmiana: `, d.zmiana || 'Np. trudniejsza, z innymi przykładami, dla 10 dzieci')}<section class="gr-sek"><div class="wz-w"><h2>Zagrajcie też w to</h2><ul class="gr-lista">${inne.map(kafelek).join('')}</ul></div></section>
</main>
<script src="/${WER}"></script>
<script>
(function(){var G=EduWarsztatGra.czytaj(${json(g)}),s=document.getElementById('stan'),b=document.getElementById('graj');
function graj(){EduWarsztatGra.graj(G,{zamknij:true,poZamknieciu:function(){b.focus();}});try{gtag('event','gra_start',{gra:'${d.slug}'});}catch(e){}}
b.onclick=graj;if(location.hash==='#graj')graj();
document.getElementById('link').onclick=function(){var a='${BASE}${url(d)}';try{navigator.clipboard.writeText(a).then(function(){s.textContent='Link skopiowany.';},function(){s.textContent=a;});}catch(e){s.textContent=a;}};
document.getElementById('pobierz').onclick=function(){var x=new XMLHttpRequest();x.open('GET','/${WER}');x.onload=function(){if(x.status!==200)return x.onerror();var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([EduWarsztatGra.plik(G,x.responseText)],{type:'text/html'}));a.download='${d.slug}.html';document.body.appendChild(a);a.click();a.remove();s.textContent='Plik jest w pobranych. Przenieś go na pendrive i otwórz na tablicy, internet nie jest potrzebny.';};x.onerror=function(){s.textContent='Nie udało się pobrać gry. Sprawdź internet i spróbuj jeszcze raz.';};x.send();};
${SKRYPT_KARTY}
${SKRYPT_ZMIEN}})();
</script>
` + stopka;
}

function lista() {
  const title = 'Darmowe gry na tablicę interaktywną, klasy 1–3 | EduBox AI', description = 'Gotowe gry na tablicę interaktywną dla przedszkola i klas 1–3: matematyka, ortografia, przyroda, angielski i święta. Za darmo, bez logowania i bez reklam.';
  const ld = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Gry na tablicę interaktywną', description, url: BASE + '/gry-na-tablice.html', inLanguage: 'pl-PL', mainEntity: { '@type': 'ItemList', numberOfItems: GRY.length, itemListElement: GRY.map((d, i) => ({ '@type': 'ListItem', position: i + 1, name: d.nazwa, url: BASE + url(d) })) } };
  return glowa({ title, description, adres: '/gry-na-tablice.html', ld }) + `<main>
<section class="wz-mata gr-czolo"><div class="wz-w"><h1>Gry na tablicę interaktywną</h1><p>Otwierasz, klikasz „Zagraj” i dzieci podchodzą do tablicy. Każdą grę możesz pobrać na pendrive, a jeśli nie pasuje do Twojej klasy, zmienić ją jednym zdaniem.</p><div class="gr-akcje"><a class="wz-btn lekki" href="/karty-pracy.html">Karty pracy do gier</a></div></div></section>
<section class="gr-sek"><div class="wz-w">${filtr(GRY.length, 'Gier')}
${tematy(kafelek, 'gr-lista')}</div></section>
${zamow('Nie ma Twojego tematu?', 'Napisz, czego potrzebujesz, a Warsztat Nauczyciela ułoży grę od razu. Bez logowania.', 'Zrób grę na tablicę. ', 'Np. klasa 2, części roślin, dzieci mają łączyć nazwy z opisem')}</main>
<script>
(function(){${skryptFiltra('Gier')}
${SKRYPT_ZMIEN}})();
</script>
` + stopka;
}

function listaKart() {
  const title = 'Karty pracy do druku z grą, klasy 1–3 i przedszkole | EduBox', description = 'Darmowe karty pracy PDF dla przedszkola i klas 1–3 z odpowiedziami. Na każdej jest kod: dziecko skanuje go w domu i gra na ten sam temat.', adresK = '/karty-pracy.html';
  const ld = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Karty pracy, które grają', description, url: BASE + adresK, inLanguage: 'pl-PL', mainEntity: { '@type': 'ItemList', numberOfItems: GRY.length, itemListElement: GRY.map((d, i) => ({ '@type': 'ListItem', position: i + 1, name: `Karta pracy: ${d.nazwa}`, url: BASE + pdf(d) })) } };
  const kafel = (d) => `<li data-dla="${d.dla.join(' ')}"><a class="gr-kartka" href="${pdf(d)}" target="_blank" rel="noopener" data-karta="${d.slug}">${podgladKarty(d)}<b>${esc(d.nazwa)}</b></a><small>${klasy(d)}</small><a class="gr-zagraj" href="${url(d)}">Zobacz grę<span class="gr-ukryj"> ${esc(d.nazwa)}</span></a></li>`;
  return glowa({ title, description, adres: adresK, ld }) + `<main>
<section class="wz-mata gr-czolo"><div class="wz-w"><h1>Karty pracy, które grają</h1><p>Drukujesz kartę na lekcję, a dziecko skanuje z niej kod i w domu gra na ten sam temat. Druga strona pliku jest dla Ciebie: odpowiedzi i pomysł na zajęcia.</p><p class="gr-drobne">Za darmo i bez logowania. Możesz kopiować karty dla swojej grupy i klasy.</p></div></section>
<section class="gr-sek"><div class="wz-w">${filtr(GRY.length, 'Kart')}
${tematy(kafel, 'gr-karty')}</div></section>
</main>
<script>
(function(){${skryptFiltra('Kart')}
${SKRYPT_KARTY}})();
</script>
` + stopka;
}

const pliki = () => new Map([['gry-na-tablice.html', lista()], ['karty-pracy.html', listaKart()], ...GRY.map((d) => [`gry/${d.slug}.html`, strona(d)])]);
module.exports = { GRY, karta, surowa, gra, pliki, TEMATY, GRUPY, ROOT };

if (require.main === module) {
  fs.mkdirSync(path.join(ROOT, 'gry'), { recursive: true });
  for (const [f, h] of pliki()) fs.writeFileSync(path.join(ROOT, f), h);
  console.log(`[Gry] Zapisane strony: ${pliki().size}`);
}
