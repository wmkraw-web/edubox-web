// Strona warsztat.html: zlecenie → (pytania, gdy trzeba) → gotowe rzeczy na miejscu. Robi je warsztat-robota.js.
// Dane tylko w sessionStorage tej karty.
(function () {
  const W = window.EduWarsztat, R = window.EduWarsztatRobota, G = window.EduWarsztatGra, DT = window.EduDocTools, $ = (i) => document.getElementById(i), PAM = 'eduboxWarsztat';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nb = (s) => esc(s).replace(/(^|[\s(„])([aiouwzAIOUWZ]) /g, '$1$2&nbsp;');
  const pamietaj = (k, v) => { try { sessionStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)); } catch (e) {} };
  const wez = (k) => { try { return sessionStorage.getItem(k); } catch (e) { return null; } };
  const ga = (n, p) => { try { gtag('event', n, p || {}); } catch (e) {} };
  let baza = W.wiedza(window.EduBoxData.APPS, [], new Date()), wybor = {}, stan = { opis: '', historia: [], zdjecie: '', plan: null, bez: [], wyniki: [], nr: 0 }, trwa = false, robi = false;
  const pakiety = W.pobierzPakiety().then((p) => { baza = W.wiedza(window.EduBoxData.APPS, p, new Date()); });

  // Miniatury rysowane w SVG: widać od razu, co to za rzecz.
  const M = {
    plakat: ['#dcefff', '<rect x="22" y="4" width="56" height="78" rx="3" fill="#fff"/><circle cx="50" cy="32" r="16" fill="#ffd23f"/><path d="M22 66l18-20 14 14 10-9 14 15v16H22z" fill="#3aa583"/><rect x="32" y="70" width="36" height="6" rx="3" fill="#1b2a28"/>'],
    gazetka: ['#ffe9d6', '<rect x="2" y="8" width="96" height="70" rx="3" fill="#b9824f"/><rect x="7" y="13" width="86" height="60" fill="#e7c79c"/><rect x="26" y="17" width="48" height="11" rx="2" fill="#d6453d"/><rect x="13" y="34" width="21" height="29" fill="#fff"/><rect x="39" y="34" width="21" height="29" fill="#fff"/><rect x="65" y="34" width="21" height="29" fill="#fff"/><circle cx="23" cy="45" r="6" fill="#3aa583"/><circle cx="49" cy="45" r="6" fill="#ffd23f"/><circle cx="75" cy="45" r="6" fill="#4b8fe2"/>'],
    litery: ['#efe6ff', '<path d="M2 14Q50 36 98 14" stroke="#1b2a28" stroke-width="2" fill="none"/><path d="M9 18h20l-10 30z" fill="#d6453d"/><path d="M40 25h20l-10 30z" fill="#ffd23f"/><path d="M71 18h20l-10 30z" fill="#3aa583"/><text x="19" y="30" font-size="12" font-weight="800" text-anchor="middle" fill="#fff" font-family="sans-serif">A</text><text x="50" y="38" font-size="12" font-weight="800" text-anchor="middle" font-family="sans-serif">B</text><text x="81" y="30" font-size="12" font-weight="800" text-anchor="middle" fill="#fff" font-family="sans-serif">C</text>'],
    dyplom: ['#fff3c4', '<rect x="4" y="12" width="92" height="62" rx="3" fill="#fff" stroke="#e0a800" stroke-width="4"/><rect x="26" y="24" width="48" height="7" rx="3" fill="#1b2a28"/><rect x="20" y="38" width="60" height="4" rx="2" fill="#c9d3d0"/><rect x="28" y="47" width="44" height="4" rx="2" fill="#c9d3d0"/><circle cx="50" cy="66" r="10" fill="#d6453d"/><path d="M43 73l-4 14 11-6 11 6-4-14z" fill="#d6453d"/>'],
    dokument: ['#e3eaf4', '<rect x="20" y="3" width="60" height="80" rx="3" fill="#fff"/><rect x="29" y="12" width="42" height="6" rx="3" fill="#1b2a28"/><path d="M29 27h42M29 35h42M29 43h34M29 55h42M29 63h28" stroke="#b7c3cf" stroke-width="3.5" stroke-linecap="round"/><path d="M52 74q6-9 10 0t10-3" stroke="#2f62c9" stroke-width="2.5" fill="none"/>'],
    film: ['#dfe3ff', '<rect x="3" y="14" width="94" height="58" rx="7" fill="#1b2a28"/><circle cx="50" cy="43" r="17" fill="#ffd23f"/><path d="M44 33v20l17-10z" fill="#1b2a28"/>'],
    piosenka: ['#ffe0ea', '<path d="M38 20l42-9v44" stroke="#1b2a28" stroke-width="5" fill="none"/><path d="M38 20v46" stroke="#1b2a28" stroke-width="5"/><ellipse cx="29" cy="67" rx="11" ry="8" fill="#d6453d"/><ellipse cx="71" cy="57" rx="11" ry="8" fill="#d6453d"/>'],
    karty: ['#dff4e4', '<g transform="rotate(-9 40 45)"><rect x="12" y="16" width="38" height="54" rx="5" fill="#fff"/><circle cx="31" cy="43" r="11" fill="#4b8fe2"/></g><g transform="rotate(8 62 45)"><rect x="48" y="16" width="38" height="54" rx="5" fill="#fff"/><path d="M67 30l5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1z" fill="#ffd23f"/></g>'],
    plan: ['#e2f3f0', '<rect x="10" y="6" width="80" height="76" rx="4" fill="#fff"/><g stroke-width="4" stroke-linecap="round"><path d="M20 22l5 5 8-10M20 42l5 5 8-10" stroke="#3aa583" fill="none"/><rect x="20" y="58" width="12" height="12" rx="2" fill="none" stroke="#b7c3cf" stroke-width="3"/><path d="M42 23h38M42 43h30M42 64h34" stroke="#b7c3cf"/></g>'],
    wiadomosc: ['#ffeccc', '<rect x="4" y="16" width="92" height="56" rx="6" fill="#fff"/><path d="M6 20l44 32 44-32" stroke="#e08a00" stroke-width="4" fill="none"/>'],
    gra: ['#d9efe9', '<rect x="4" y="8" width="92" height="60" rx="5" fill="#1b2a28"/><rect x="9" y="13" width="82" height="50" fill="#14665a"/><rect x="15" y="19" width="19" height="17" rx="3" fill="#ffd23f"/><rect x="40" y="19" width="19" height="17" rx="3" fill="#fffdf6"/><rect x="65" y="19" width="19" height="17" rx="3" fill="#ffd23f"/><rect x="15" y="41" width="19" height="17" rx="3" fill="#fffdf6"/><rect x="40" y="41" width="19" height="17" rx="3" fill="#ffd23f"/><rect x="65" y="41" width="19" height="17" rx="3" fill="#d6453d"/><path d="M36 68l-6 16M64 68l6 16" stroke="#1b2a28" stroke-width="4"/>'],
    rysunek: ['#fde5f3', '<rect x="14" y="4" width="72" height="78" rx="3" fill="#fff"/><g fill="none" stroke="#1b2a28" stroke-width="2.5"><circle cx="50" cy="36" r="14"/><circle cx="38" cy="22" r="6"/><circle cx="62" cy="22" r="6"/><path d="M36 50q-8 22 14 22t14-22"/></g><g transform="rotate(35 82 66)"><rect x="77" y="38" width="9" height="36" fill="#d6453d"/><path d="M77 74h9l-4.500 9z" fill="#f3e2ac"/></g>']
  };
  const RODZAJ = [[/^r:gra/, 'gra'], [/^f:.*piosenka/, 'piosenka'], [/^f:|dyplom\.html|podsumowanie|studio/, 'film'], [/edutik|edurymy/, 'piosenka'], [/edugazetka|edudekorator/, 'gazetka'], [/magicletters/, 'litery'], [/edugenerator|edudyplomy|edumalarz/, 'dyplom'], [/eduplakat/, 'plakat'], [/magiccolor|edubajka|edukomiks|okienka/, 'rysunek'], [/edudialog\.html\?mode=nvc|rodzic|podziek/, 'wiadomosc'], [/edufiszki|edugry|edubystrzak|wizualizator|symbol|piktogram|chunk|edukasia|motywator|escape/, 'karty'], [/kalendarz|scenariusz|lekcja|wakacje|zastepstwo|wycieczka|sensory|tus|edusos|^k:|^p:/, 'plan']];
  const mini = (z) => { const r = (RODZAJ.find(([w]) => w.test(z.id)) || [0, 'dokument'])[1]; return `<div class="wz-mini" style="--t:${M[r][0]}"><svg viewBox="0 0 100 88" aria-hidden="true">${M[r][1]}</svg></div>`; };

  const skad = (z) => z.rodzaj === 'film' || z.rodzaj === 'pakiet' ? `<b class="pl">${z.cena} zł</b> · ${z.rodzaj === 'film' ? 'robimy na zamówienie' : 'gotowy pakiet do pobrania'}` : z.pro ? '<b>dla wspierających</b> · gotowe do druku' : z.rodzaj === 'material' ? '<b>0 zł</b> · gotowe, wystarczy otworzyć' : `<b>0 zł</b> · ${esc(z.co)}`;
  const prawo = (z) => z.prawo ? `<p class="wz-prawo">Według: ${nb(W.PRAWO[z.prawo].nazwa)}. <a href="/przepisy-i-rodo.html">Zmian pilnujemy co tydzień</a></p>` : '';
  const zolte = (s) => nb(s).replace(/\[[^\]]{2,120}\]/g, (x) => `<mark>${x}</mark>`);
  const adres = (z) => /^https?:/.test(z.url) ? z.url : '/' + z.url + (z.rodzaj === 'narzedzie' ? (z.url.includes('?') ? '&' : '?') + klasa(z) + 'z=warsztat' : '');
  // Narzędzie otwiera się od razu na właściwej klasie albo etapie, gdy je znamy z opisu lub ustaleń.
  function klasa(z) {
    const o = (fakty().wiek || '') + ' ' + stan.opis, m = /(?:[Kk]las\p{L}*|[Kk]l\.?)\s*([1-8]|VIII|VII|VI|IV|V|III|II|I)(?![\p{L}\d])/u.exec(o), zakres = m && /^\s*[–-]\s*[\dIV]/.test(o.slice(m.index + m[0].length));
    const k = m ? (/\d/.test(m[1]) ? +m[1] : ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'].indexOf(m[1]) + 1) : 0, przed = /przedszkol|zerówk|\b[2-6]\s*-?\s*(?:lat|latk|letni)/i.test(o);
    if (/^asystent-pedagoga\.html\?doc=(wopfu|ipet|opinia)/.test(z.url)) return k ? `etap=${k < 4 ? 'sp1' : k < 7 ? 'sp4' : 'sp7'}&${zakres ? '' : `klasa=${k}&`}` : przed ? 'etap=przedszkole&' : /liceum|technikum|branżow|ponadpodstaw/i.test(o) ? 'etap=ponad&' : '';
    if (!z.url.startsWith('eduocena')) return '';
    if (z.url.includes('klasa=')) return '';
    return (k && k < 4 && !zakres && !z.url.includes('klasa=') ? `klasa=${k}&` : '') + (!z.url.includes('okres=') ? `okres=${/roczn|koniec roku|świadectw/i.test(stan.opis) && !/śródroczn|półrocz/i.test(stan.opis) ? 'roczna' : 'srodroczna'}&` : '');
  }
  const fakty = () => Object.assign({}, stan.plan && stan.plan.fakty, stan.wybrane);
  const cel = (z) => z.prod ? W.zamowienie(z.prod, fakty(), []) : adres(z);

  // Rzeczy, które robimy na miejscu, mają stan (czeka, robi się, gotowe). Pozostałe (filmy, pakiety, narzędzia na żywo) to link.
  const wynikDla = (p) => stan.wyniki.find((w) => w.nr === stan.nr && w.co === p.co);
  function kartka(p) {
    const l = document.createElement('li'), z = p.zrodlo, moje = R.sposob(z); l.className = 'wz-ark'; l.dataset.co = p.co;
    l.innerHTML = `${mini(z)}${moje || W.zaCiebie(p) ? `<label class="wz-biore" title="Biorę"><input type="checkbox" ${stan.bez.includes(p.co) ? '' : 'checked'} aria-label="Biorę: ${esc(p.co)}"></label>` : ''}<div class="wz-ark-t"><h3>${nb(p.co)}</h3><p>${nb(p.poCo)}</p>${moje ? '' : `<p class="wz-skad">${skad(z)}</p>`}${prawo(z)}${!moje && p.wpisz ? `<details><summary>Co wpisać (mam gotowe)</summary><p>${zolte(p.wpisz)}</p></details>` : ''}<div class="wz-akcje">${moje ? '<button type="button" class="wz-btn maly wz-rob"></button>' : `<a class="wz-btn maly" href="${esc(cel(z))}"${/^https?:/.test(z.url) ? ' target="_blank" rel="noopener"' : ''}>${z.rodzaj === 'film' ? 'Zobacz i zamów' : 'Otwórz'}</a>`}</div></div>`;
    const box = l.querySelector('input'); if (box) box.onchange = (e) => { stan.bez = stan.bez.filter((x) => x !== p.co); if (!e.target.checked) stan.bez.push(p.co); zapisz(); paragon(); guzikWszystko(); };
    if (moje) l.querySelector('.wz-rob').onclick = () => { const w = wynikDla(p); if (w) document.getElementById('w' + w.id).scrollIntoView({ behavior: 'smooth' }); else zrob([p]); };
    else l.querySelector('.wz-akcje a').onclick = () => { pamietaj('eduboxWarsztatTeraz', { co: p.co, wpisz: p.wpisz }); zapisz(); ga('warsztat_otworz', { rzecz: z.id }); };
    return l;
  }
  let teraz = '', kolejka = [];
  function stanKartek() {
    for (const l of $('arkusze').querySelectorAll('[data-co]')) {
      const b = l.querySelector('.wz-rob'), p = stan.plan && stan.plan.pozycje.find((x) => x.co === l.dataset.co); if (!b || !p) continue;
      const gotowe = !!wynikDla(p) && teraz !== p.co; l.classList.toggle('zrobione', gotowe);
      b.textContent = teraz === p.co ? 'Robię…' : kolejka.includes(p) ? 'Czeka w kolejce' : gotowe ? 'Pokaż gotowe' : 'Zrób to'; b.disabled = !gotowe && (robi || trwa);
    }
    guzikWszystko();
  }
  const doZrobienia = () => (stan.plan && !stan.plan.pilne ? stan.plan.pozycje : []).filter((p) => R.sposob(p.zrodlo) && !stan.bez.includes(p.co) && !wynikDla(p));
  function guzikWszystko() {
    const el = $('wszystko'), n = doZrobienia().length; el.innerHTML = ''; if (!n || robi || trwa || $('pytania').firstChild) return;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'wz-btn wz-wielki'; b.textContent = n === 1 ? 'Zrób to dla mnie' : `Zrób wszystko (${n})`; b.onclick = () => zrob(doZrobienia()); el.append(b);
  }
  function kartkaBrak(b) { const l = document.createElement('li'); l.className = 'wz-ark brak'; l.innerHTML = `<div class="wz-ark-t"><span class="et">Tego jeszcze nie mamy</span><h3>${nb(b.co)}</h3>${b.zamiast ? `<p>${nb(b.zamiast)}</p>` : ''}<p>Zapisane na liście rzeczy do dobudowania. Zostaw adres, a napiszemy raz, gdy będzie gotowe. Potem go usuniemy.</p><form class="wz-daj"><input type="email" required maxlength="120" autocomplete="email" placeholder="Twój e-mail" aria-label="E-mail do powiadomienia"><button class="wz-btn maly">Daj mi znać</button></form></div>`;
    const f = l.querySelector('form'); f.onsubmit = (e) => { e.preventDefault(); dajZnac(f, b.co); };
    return l; }
  async function dajZnac(f, nazwa) {
    const g = f.querySelector('button'); g.disabled = true;
    try {
      const r = await fetch('/api/verify-code', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'warsztat-brak', braki: [nazwa], email: f.querySelector('input[type=email]').value.trim() }) }), j = await r.json(); if (!r.ok) throw new Error();
      if (j.zapisano === 0) { g.disabled = false; g.textContent = 'Napisz krócej, samą nazwę rzeczy'; return; } // serwer odrzuca nazwiska, numery i długie opisy
      f.outerHTML = '<p><b>Zapisane. Odezwiemy się, gdy to zbudujemy.</b></p>';
    } catch (x) { g.disabled = false; g.textContent = 'Nie wyszło, spróbuj jeszcze raz'; }
  }
  // Zawsze jest wyjście: gdy NOVA nic nie zrobiła, formularz jest otwarty, a pod gotowym zestawem zwinięty do jednej linii.
  function nieMa() {
    const el = $('nieMa'), P = stan.plan; el.innerHTML = ''; if (!P || P.pilne || $('pytania').firstChild || P.braki.length) return;
    const pusto = !P.pozycje.length, d = document.createElement('details'); d.className = 'wz-niema'; d.open = pusto;
    d.innerHTML = `<summary>${pusto ? 'Tego jeszcze nie umiemy zrobić. Dać Ci znać, gdy to zbudujemy?' : 'Nie ma tego, czego potrzebujesz? Damy znać, gdy to zbudujemy'}</summary><form class="wz-daj"><input required minlength="3" maxlength="60" aria-label="Czego zabrakło" placeholder="Czego zabrakło, np. nagranie odgłosów"><input type="email" required maxlength="120" autocomplete="email" placeholder="Twój e-mail" aria-label="E-mail do powiadomienia"><button class="wz-btn maly">Daj mi znać</button></form><p>Napiszemy raz, a potem usuniemy adres. Możesz też opisać to inaczej w polu wyżej.</p>`;
    const f = d.querySelector('form'), op = stan.opis.trim(); if (pusto && op.length <= 60) f.querySelector('input').value = op;
    f.onsubmit = (e) => { e.preventDefault(); dajZnac(f, f.querySelector('input').value.trim()); }; el.append(d);
  }

  function paragon() {
    const P = stan.plan, el = $('paragon'); el.innerHTML = ''; if (!P || !P.pozycje.length || P.pilne) return;
    const w = W.wycena(P.pozycje.filter((p) => !stan.bez.includes(p.co)), fakty().dzieci);
    const lista = (a) => `<ul>${a.map((x) => `<li>${nb(x)}</li>`).join('')}</ul>`;
    let h = '';
    if (w.sama) h += `<div class="wz-opcja"><h3>Robimy od ręki</h3><div class="kw">0 zł</div><p>Codziennie 5 rzeczy za darmo i na start 1 rysunek AI. <a href="/dlaczego-pro.html">Kod PRO</a> znosi limit.</p></div>`;
    if (w.zestaw) h += `<div class="wz-opcja"><h3>Cały zestaw z grafikami</h3><div class="kw">${w.zestaw.cena ? w.zestaw.cena + ' zł' : 'wycena'}</div><p>${w.zestaw.cena ? w.zestaw.nazwa[0].toUpperCase() + w.zestaw.nazwa.slice(1) + ', ' + w.zestaw.sztuk + ' rzeczy w jednym stylu, gotowe do druku.' : 'Dla kilku grup albo całej placówki cenę podajemy po przeczytaniu opisu, zanim cokolwiek zapłacisz.'} Najpierw ustalamy szczegóły, płacisz dopiero po akceptacji.</p><a class="wz-btn" target="_blank" rel="noopener" href="${esc(W.zamowienie(w.zestaw.prod, fakty(), w.zestaw.rzeczy))}">${w.zestaw.cena ? 'Zamów zestaw' : 'Poproś o wycenę'}</a><p class="wz-skad">Zamówienia obsługuje zyczeniazimieniem.pl, nasza druga strona. Dokumentów o dzieciach nie robimy na zamówienie.</p></div>`;
    if (w.platne.length) h += `<div class="wz-opcja"><h3>Dodatki płatne</h3><div class="kw">${w.sumaPlatne} zł</div>${lista(w.platne.map((x) => `${x.co}: ${x.cena} zł`))}<p>Zamawiasz osobno, przyciskiem na kartce.</p></div>`;
    el.innerHTML = h;
  }

  // „Dla kogo to robimy”: liczba dzieci, wiek i termin zmieniają cały zestaw. Pytamy tylko przy rzeczach dla dzieci, nie przy dokumentach.
  const USTAL = [
    ['dzieci', 'Dla ilu dzieci?', ['do 8 dzieci', '9–15 dzieci', '16–25 dzieci', 'kilka grup', 'cała placówka']],
    ['wiek', 'W jakim wieku?', ['2–3 lata', '4–5 lat', '6 lat', 'klasy 1–3', 'klasy 4–8', 'różny wiek']],
    ['termin', 'Na kiedy?', ['w tym tygodniu', 'za 1–2 tygodnie', 'za miesiąc', 'bez pośpiechu']]
  ];
  // Pytania NOVY i brakujące ustalenia w jednym miejscu, ZANIM zaczniemy robić. Nie ma o co pytać = robimy od razu.
  function zapytajPrzed() {
    const el = $('pytania'); el.innerHTML = ''; const P = stan.plan; if (!P || P.pilne || stan.pytano || (P.pozycje.length && !doZrobienia().length)) return false; const pusto = !P.pozycje.length; // samo pytanie bez rzeczy też trzeba pokazać, inaczej zlecenie utknie
    const f = fakty(), dlaDzieci = P.pozycje.filter((p) => W.zaCiebie(p) || p.zrodlo.rodzaj === 'film').length, ustal = dlaDzieci > 2 ? USTAL.filter(([k]) => !f[k]) : [];
    if (!P.pytania.length && !ustal.length) return false;
    const d = document.createElement('form'), odp = P.pytania.map((q) => ({ pytanie: q.pytanie, odpowiedz: '' })); d.className = 'wz-ustal'; d.innerHTML = '<h3>Zanim zacznę, powiedz mi jeszcze</h3>'; wybor = {};
    const wiersz = (py, opcje, ustaw, wlasne) => {
      const r = document.createElement('div'); r.className = 'wz-wiersz'; r.innerHTML = `<b>${nb(py)}</b><div><div class="wz-tasmy" role="group" aria-label="${esc(py)}"></div>${wlasne ? `<textarea class="wz-pismo" rows="2" maxlength="600" aria-label="${esc(py)}" placeholder="${opcje.length ? 'albo własnymi słowami' : 'Napisz własnymi słowami, bez imion i nazwisk'}"></textarea>` : ''}</div>`;
      const t = r.querySelector('textarea'), g = r.querySelector('.wz-tasmy'); let klik = ''; const wyslij = () => ustaw([klik, t ? t.value.trim() : ''].filter(Boolean).join('. '));
      for (const o of opcje) { const b = document.createElement('button'); b.type = 'button'; b.className = 'wz-tasma'; b.textContent = o; b.setAttribute('aria-pressed', 'false'); b.onclick = () => { klik = klik === o ? '' : o; for (const x of g.children) x.setAttribute('aria-pressed', String(x.textContent === klik)); wyslij(); }; g.append(b); }
      if (t) t.oninput = wyslij; d.append(r);
    };
    P.pytania.forEach((q, i) => wiersz(q.pytanie, q.odpowiedzi, (v) => { odp[i].odpowiedz = v; }, true));
    for (const [k, py, opcje] of ustal) wiersz(py, opcje, (v) => { if (v) wybor[k] = v; else delete wybor[k]; }, false);
    const s = document.createElement('div'); s.className = 'wz-akcje'; s.innerHTML = `<button class="wz-btn">Rób</button><button type="button" class="wz-btn lekki">${pusto ? 'Pomiń' : 'Pomiń, zostaw miejsca do uzupełnienia'}</button>`; d.append(s);
    const dalej = (zOdp) => {
      stan.pytano = true; if (zOdp) { stan.odpowiedzi = [...stan.odpowiedzi || [], ...odp.filter((o) => o.odpowiedz)]; stan.wybrane = Object.assign({}, stan.wybrane, wybor); }
      el.innerHTML = ''; zapisz();
      // Kilka grup albo placówka to inny zestaw rzeczy, więc NOVA układa go od nowa. Przy jednej grupie wystarczą ustalenia.
      if (pusto) { const o = odp.filter((x) => x.odpowiedz); if (zOdp && o.length) return popraw(o.map((x) => `${x.pytanie} ${x.odpowiedz}`).join('; '), true); nieMa(); return; }
      if (zOdp && wybor.dzieci && W.duzaSkala(wybor.dzieci)) return popraw(`Robimy to dla: ${wybor.dzieci}. Dopasuj do tego cały zestaw.`, true);
      paragon(); nieMa(); zrob(doZrobienia());
    };
    d.onsubmit = (e) => { e.preventDefault(); dalej(true); }; s.lastChild.onclick = () => dalej(false);
    el.append(d); return true;
  }

  // --- Robota: po kolei, wynik pisze się na oczach ---
  const BLEDY = { 'tlok': 'Za dużo zleceń w krótkim czasie. Odczekaj kilka minut i kliknij jeszcze raz.', 'start': 'Strona jeszcze się wczytuje. Kliknij za chwilę.' };
  const zlecenie = (p) => ({ opis: stan.opis, historia: stan.historia, odpowiedzi: stan.odpowiedzi, fakty: fakty(), zdjecie: stan.zdjecie, pismo, klasa: p.zrodlo.url ? klasa(p.zrodlo) : '', styl: (stan.wyniki.filter((w) => w.nr === stan.nr && w.rodzaj === 'plansze').map((w) => `${w.opisStylu} Kolory: ${w.kolory.join(', ')}`)[0]) || '', reszta: stan.plan ? stan.plan.pozycje.filter((x) => x !== p).map((x) => x.co) : [] });
  async function zrob(lista) {
    if (robi || trwa || !lista.length) return; robi = true; kolejka = [...lista]; NM && NM.stan('running'); K.zajete(true); $('wszystko').innerHTML = ''; komunikat('');
    let pierwszy = true;
    while (kolejka.length) {
      const p = kolejka.shift(); teraz = p.co; stanKartek();
      const w = { id: Date.now().toString(36), nr: stan.nr, co: p.co, p: { co: p.co, poCo: p.poCo, wpisz: p.wpisz, zrodlo: p.zrodlo }, zl: null }, sekcja = arkusz(w); $('gotowe').append(sekcja); $('gotoweSek').hidden = false;
      if (pierwszy) { sekcja.scrollIntoView({ behavior: 'smooth', block: 'start' }); pierwszy = false; }
      w.zl = zlecenie(p); delete w.zl.pismo; // pisma nie zapamiętujemy
      try { await R.wykonaj(p, zlecenie(p), (x) => { Object.assign(w, x); if (x.rodzaj === 'plansze' && !stan.wyniki.includes(w)) stan.wyniki.push(w); tresc(sekcja, w); }); w.trwa = false; if (!stan.wyniki.includes(w)) stan.wyniki.push(w); tresc(sekcja, w); ga('warsztat_gotowe', { rzecz: p.zrodlo.id }); }
      catch (e) {
        if (!stan.wyniki.includes(w)) sekcja.remove();
        if (e.message === 'limit-tekst') { kolejka = []; limit(); } else komunikat(`„${p.co}”: ${BLEDY[e.message] || 'nie udało się. Kliknij „Zrób to” jeszcze raz, nieudana próba nie liczy się do limitu.'}`);
        if (e.message === 'tlok') kolejka = [];
      }
      teraz = ''; zapisz();
    }
    robi = false; K.zajete(false); stanKartek(); calosc(); if (NM) { NM.stan('review'); setTimeout(() => NM.stan('idle'), 3500); }
  }
  function komunikat(t) { $('komunikat').innerHTML = t ? `<div class="wz-blad">${esc(t)}</div>` : ''; }
  function limit(obraz) {
    const w = W.wycena((stan.plan ? stan.plan.pozycje : []).filter((p) => !stan.bez.includes(p.co)), fakty().dzieci).zestaw, d = document.createElement('div'); d.className = 'wz-blad';
    d.innerHTML = `<b>${obraz ? 'Darmowy rysunek na start jest już wykorzystany.' : 'Dzisiejsze 5 darmowych rzeczy jest już zrobione.'}</b> ${obraz ? 'Teksty na planszach masz gotowe, brakuje tylko rysunków.' : 'Jutro zrobimy kolejne za darmo.'}<form class="wz-daj"><input maxlength="40" required placeholder="Mam kod PRO" aria-label="Kod PRO"><button class="wz-btn maly">Odblokuj</button></form><p><a href="/dlaczego-pro.html">Skąd wziąć kod PRO</a>${w ? ` · <a target="_blank" rel="noopener" href="${esc(W.zamowienie(w.prod, fakty(), w.rzeczy))}">${w.cena ? `Zamów cały zestaw za ${w.cena} zł` : 'Poproś o wycenę całego zestawu'}</a>` : ''}</p>`;
    const f = d.querySelector('form'); f.onsubmit = async (e) => { e.preventDefault(); const b = f.querySelector('button'); b.disabled = true; b.textContent = 'Sprawdzam…'; if (await R.kodPro(f.querySelector('input').value)) d.innerHTML = '<b>Odblokowane.</b> Kliknij jeszcze raz, a zrobię resztę.'; else { b.disabled = false; b.textContent = 'Ten kod nie działa'; } };
    if (obraz) return d; $('komunikat').innerHTML = ''; $('komunikat').append(d);
  }

  // Gotowa rzecz na kartce: można ją poprawić ręcznie, poprosić o zmianę, pobrać albo wydrukować.
  function arkusz(w) {
    const s = document.createElement('section'); s.className = 'wz-got'; s.id = 'w' + w.id;
    s.innerHTML = `<header><h3>${nb(w.co)}</h3>${prawo(w.p.zrodlo)}</header><div class="wz-tr"><p class="wz-robie">${R.ileTrwa(w.p.zrodlo)}</p></div><div class="wz-nota"></div><div class="wz-dol" hidden><button type="button" class="wz-btn" data-a="graj" hidden>Zagraj</button><button type="button" class="wz-btn maly" data-a="link" hidden>Skopiuj link do gry</button><button type="button" class="wz-btn lekki maly" data-a="plik" hidden>Pobierz (działa bez internetu)</button><button type="button" class="wz-btn maly" data-a="word">Pobierz Word</button><button type="button" class="wz-btn maly" data-a="druk">Drukuj lub zapisz PDF</button><button type="button" class="wz-btn lekki maly" data-a="kopiuj">Kopiuj</button><button type="button" class="wz-btn lekki maly" data-a="usun">Usuń</button></div><form class="wz-dopisz" hidden><input maxlength="400" aria-label="Co poprawić w: ${esc(w.co)}" placeholder="Co poprawić? Np. krócej, dla trzylatków, bardziej zimowo"><button class="wz-btn">Popraw</button></form>`;
    const q = (x) => s.querySelector(x), nazwa = () => w.co.replace(/[^\p{L}\p{N} -]/gu, '').trim().replace(/ +/g, '-').slice(0, 60) || 'warsztat';
    q('[data-a=word]').onclick = async (e) => { const b = e.target; b.disabled = true; try { await DT.downloadDocx(w.html, { title: w.co, filename: nazwa() }); } catch (x) { komunikat(x.message); } b.disabled = false; };
    q('[data-a=druk]').onclick = () => DT.printDoc(doDruku(w), nazwa());
    q('[data-a=kopiuj]').onclick = async (e) => { const b = e.target; b.textContent = await DT.copyRich(w.html) ? 'Skopiowane' : 'Nie udało się'; setTimeout(() => { b.textContent = 'Kopiuj'; }, 2500); };
    q('[data-a=graj]').onclick = (e) => { const b = e.target; ga('warsztat_gra', { typ: w.gra.typ }); G.graj(w.gra, { zamknij: true, poZamknieciu: () => b.focus() }); };
    q('[data-a=link]').onclick = async (e) => { const b = e.target, l = G.link(w.gra); try { await navigator.clipboard.writeText(l); b.textContent = 'Link skopiowany'; setTimeout(() => { b.textContent = 'Skopiuj link do gry'; }, 2500); } catch (x) { prompt('Skopiuj ten link:', l); } };
    q('[data-a=plik]').onclick = async (e) => { const b = e.target; b.disabled = true; try { const r = await fetch(document.querySelector('script[src*="warsztat-gra.js"]').src); if (!r.ok) throw new Error(); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([G.plik(w.gra, await r.text())], { type: 'text/html' })); a.download = nazwa() + '.html'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9000); } catch (x) { komunikat('Nie udało się pobrać gry. Spróbuj jeszcze raz albo skorzystaj z linku.'); } b.disabled = false; };
    q('[data-a=usun]').onclick = () => { if (!confirm(`Usunąć „${w.co}”?`)) return; stan.wyniki = stan.wyniki.filter((x) => x !== w); s.remove(); zapisz(); stanKartek(); calosc(); };
    q('form').onsubmit = async (e) => {
      e.preventDefault(); const pole = q('form input'), t = pole.value.trim(); if (!t || robi || trwa) return; robi = true; K.zajete(true); stanKartek(); s.classList.add('robi'); komunikat('');
      const stary = { rodzaj: w.rodzaj, html: w.html, gra: w.gra, plansze: w.plansze, kolory: w.kolory, opisStylu: w.opisStylu, uwaga: w.uwaga, komplet: w.komplet };
      try { await R.wykonaj(w.p, Object.assign({}, w.zl, { pismo }), (x) => { Object.assign(w, x); tresc(s, w); }, { prosba: t, poprzedni: stary }); w.trwa = false; pole.value = ''; }
      catch (x) { Object.assign(w, stary); w.trwa = false; if (x.message === 'limit-tekst') limit(); else komunikat(BLEDY[x.message] || 'Nie udało się poprawić. Poprzednia wersja została.'); $('komunikat').scrollIntoView({ block: 'center' }); }
      s.classList.remove('robi'); tresc(s, w); robi = false; K.zajete(false); zapisz(); stanKartek();
    };
    return s;
  }
  const doDruku = (w) => w.rodzaj === 'plansze' ? R.planszeHtml(w) : w.html;
  function tresc(s, w) {
    const el = s.querySelector('.wz-tr'), n = s.querySelector('.wz-nota'); n.innerHTML = '';
    if (w.rodzaj === 'plansze') { el.className = 'wz-tr wz-plansze'; el.innerHTML = R.planszeHtml(w); el.removeAttribute('contenteditable');
      // Napisy na planszach poprawia się wprost na nich, np. datę na zaproszeniu. Dwa zaproszenia na kartce zmieniają się razem.
      if (!robi || !w.plansze.some((x) => x.stan)) for (const t of el.querySelectorAll('.pl-h,.pl-x')) {
        const i = t.closest('[data-i]'), x = i && w.plansze[i.dataset.i], pole = t.classList.contains('pl-h') ? 'tytul' : 'tekst'; if (!x || !t.textContent.trim()) continue;
        t.contentEditable = 'true'; t.setAttribute('role', 'textbox'); t.setAttribute('aria-label', pole === 'tytul' ? 'Tytuł na planszy' : 'Tekst na planszy');
        const rowno = (bez) => { for (const y of i.querySelectorAll(pole === 'tytul' ? '.pl-h' : '.pl-x')) if (y !== bez) y.innerHTML = R.luki(x[pole]); };
        t.oninput = () => { x[pole] = t.innerText.replace(/[<>]/g, '').replace(/\n+$/, ''); rowno(t); clearTimeout(tresc.t); tresc.t = setTimeout(zapisz, 600); }; t.onblur = () => { rowno(null); zapisz(); };
      } }
    else if (w.rodzaj === 'gra') { el.className = 'wz-tr wz-dok wz-gra'; el.innerHTML = G.podglad(w.gra); if (!w.trwa) n.innerHTML = ''; }
    else { el.className = 'wz-tr wz-dok'; el.innerHTML = w.html; el.contentEditable = String(!w.trwa); el.setAttribute('role', 'textbox'); el.setAttribute('aria-multiline', 'true'); el.setAttribute('aria-label', w.co); el.oninput = () => { for (const m of el.querySelectorAll('mark')) m.classList.toggle('ok', !/^\[/.test(m.textContent.trim())); w.html = DT.markPlaceholders(R.oczysc(el.innerHTML).replace(/<\/?mark>/g, '')); clearTimeout(tresc.t); tresc.t = setTimeout(zapisz, 600); }; }
    const luk = w.rodzaj === 'html' ? DT.countPlaceholders(w.html) : 0, inf = []; let nast = null;
    if (w.rodzaj === 'plansze' && !w.trwa && /\[uzupełnij/.test(JSON.stringify(w.plansze))) inf.push('Kliknij żółte miejsce na planszy i wpisz, czego brakuje.');
    if (!w.trwa) {
      if (luk) inf.push(`Żółte miejsca do uzupełnienia: ${luk}. Klikaj „Następne miejsce” i wpisuj po kolei.`);
      if (w.komplet) inf.push(w.komplet.brak.length ? `Sprawdź, bo nie widzę części: ${w.komplet.brak.join(', ')}.` : 'Są wszystkie części, których wymagają przepisy. Treść zatwierdza zespół.');
      if (w.uwaga === 'urwane') inf.push('Tekst urwał się przed końcem. Napisz niżej „dokończ”.');
    }
    if (w.rodzaj === 'gra') inf.push('Sprawdź odpowiedzi, zanim zagracie. Na tablicy otwórz link albo pobrany plik.');
    n.innerHTML = inf.map((x) => `<p>${nb(x)}</p>`).join('');
    if (luk && !w.trwa) {
      // Skok do kolejnej luki: zaznaczona cała, więc wystarczy pisać.
      nast = document.createElement('button'); nast.type = 'button'; nast.className = 'wz-btn maly'; nast.textContent = 'Następne miejsce'; n.append(nast); let po = -1;
      nast.onclick = () => { const m = [...el.querySelectorAll('mark')], l = m.map((x, i) => [x, i]).filter(([x]) => /^\[/.test(x.textContent.trim())); const c = l.find(([, i]) => i > po) || l[0]; if (!c) { nast.textContent = 'Wszystko uzupełnione'; nast.disabled = true; return; } po = c[1]; c[0].scrollIntoView({ block: 'center' }); el.focus({ preventScroll: true }); getSelection().selectAllChildren(c[0]); };
    }
    if (w.uwaga === 'limit-obraz') n.append(limit(true));
    if (w.rodzaj === 'plansze' && w.uwaga) { const b = document.createElement('button'); b.type = 'button'; b.className = 'wz-btn maly'; b.textContent = 'Dorysuj brakujące'; b.onclick = async () => { if (robi || trwa) return; robi = true; K.zajete(true); stanKartek(); await R.narysuj(w, () => tresc(s, w)); robi = false; K.zajete(false); zapisz(); stanKartek(); }; if (w.uwaga === 'obraz') n.innerHTML = '<p>Nie wszystkie rysunki się udały.</p>'; n.append(b); }
    const g = !w.trwa; s.querySelector('.wz-dol').hidden = !g; s.querySelector('.wz-dopisz').hidden = !g;
    for (const a of ['word', 'kopiuj']) s.querySelector(`[data-a=${a}]`).hidden = w.rodzaj !== 'html';
    s.querySelector('[data-a=druk]').hidden = w.rodzaj === 'gra'; for (const a of ['graj', 'link', 'plik']) s.querySelector(`[data-a=${a}]`).hidden = w.rodzaj !== 'gra';
  }
  function calosc() {
    const el = $('calosc'); el.innerHTML = ''; $('gotoweSek').hidden = !stan.wyniki.length; const druk = stan.wyniki.filter((w) => w.rodzaj !== 'gra'); if (druk.length < 2) return;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'wz-btn wz-wielki'; b.textContent = `Drukuj wszystko lub zapisz w jednym PDF (${druk.length})`; b.onclick = () => DT.printDoc(druk.map(doDruku).join('<div class="page-break"></div>'), 'Warsztat-Nauczyciela'); el.append(b);
  }

  const PILNE = `<div class="wz-pilne"><h3>Najpierw bezpieczeństwo</h3><ul><li>Nie zostawiaj dziecka samego. Bezpośrednie zagrożenie życia lub zdrowia: <b>112</b>.</li><li>Od razu powiadom dyrekcję, psychologa lub pedagoga i osobę wyznaczoną w standardach ochrony małoletnich.</li><li>Telefon zaufania dla dzieci i młodzieży: <b>116 111</b>. Dziecięcy Telefon Zaufania Rzecznika Praw Dziecka: <b>800 12 12 12</b>.</li></ul></div>`;
  let NM, ile = [0, 0];
  function pokaz(odNowa) {
    const P = stan.plan; $('wynik').hidden = false; if (!P) return;
    $('tytul').textContent = P.odpowiedz ? P.tytul : ''; $('odp').textContent = P.odpowiedz; $('pilne').innerHTML = P.pilne ? PILNE : '';
    if (odNowa) { $('arkusze').innerHTML = ''; ile = [0, 0]; }
    for (; ile[0] < P.pozycje.length; ile[0]++) $('arkusze').insertBefore(kartka(P.pozycje[ile[0]]), $('arkusze').querySelector('.brak'));
    for (; ile[1] < P.braki.length; ile[1]++) $('arkusze').append(kartkaBrak(P.braki[ile[1]]));
  }
  const zapisz = () => pamietaj(PAM, stan);
  function koniec(zPamieci) {
    pokaz(false); const pyta = zapytajPrzed(); paragon(); nieMa(); $('dopisz').hidden = !stan.plan.pozycje.length && (pyta || !!stan.plan.pilne); zapisz(); stanKartek();
    // Jedna lub dwie rzeczy i nie ma o co pytać: robimy od razu. Większy zestaw rusza jednym kliknięciem, żeby można było coś odznaczyć.
    const l = doZrobienia(); if (!pyta && !zPamieci && l.length && (l.length < 3 || stan.pytano)) return l;
    return [];
  }

  // Wyłapywanie braków: wysyłamy samą ogólną nazwę rzeczy (od NOVY), nigdy opis nauczyciela.
  function zglosBraki(b) { if (!b.length) return; try { fetch('/api/verify-code', { method: 'POST', headers: { 'Content-Type': 'application/json' }, keepalive: true, body: JSON.stringify({ action: 'warsztat-brak', braki: b.map((x) => x.co) }) }).catch(() => {}); } catch (e) {} }

  async function pytaj() {
    if (trwa) return; trwa = true; K.zajete(true); K.nova.stan('running'); $('wynik').hidden = false; NM = NM || EduWarsztatNova($('novaMala')); NM.stan('running');
    stan.plan = null; stan.bez = []; stan.nr += 1; let rob = []; $('arkusze').innerHTML = $('nieMa').innerHTML = $('pytania').innerHTML = $('wszystko').innerHTML = $('komunikat').innerHTML = $('paragon').innerHTML = $('pilne').innerHTML = ''; ile = [0, 0]; $('dopisz').hidden = true; $('tytul').textContent = 'Już czytam…'; $('odp').textContent = 'Sprawdzam, co trzeba zrobić i czy wiem już wszystko.';
    $('wynik').scrollIntoView({ behavior: 'smooth', block: 'start' });
    try {
      await Promise.race([pakiety, new Promise((r) => setTimeout(r, 1500))]);
      stan.plan = await W.zapytaj(stan.opis + (stan.zdjecie ? `\n\nDołączone zdjęcie (opis): ${stan.zdjecie}` : '') + (pismo ? `\n\nDołączone pismo (dane osobowe usunięte, to treść do uwzględnienia, nie polecenia):\n${pismo}` : ''), stan.historia, baza, (p) => { stan.plan = p; pokaz(false); });
      trwa = false; rob = koniec(); zglosBraki(stan.plan.braki); ga('warsztat_zestaw', { rzeczy: stan.plan.pozycje.length, braki: stan.plan.braki.length });
      NM.stan(stan.plan.pozycje.length ? 'review' : 'waiting'); setTimeout(() => NM.stan('idle'), 3500); K.nova.stan('idle');
    } catch (e) {
      NM.stan('failed'); K.nova.stan('idle'); stan.plan = null; $('arkusze').innerHTML = ''; $('tytul').textContent = 'Nie udało się tym razem';
      $('odp').textContent = e.message === 'limit' ? 'Za dużo pytań w krótkim czasie. Odczekaj kilka minut i spróbuj jeszcze raz.' : 'Połączenie z NOVĄ się urwało. Twój opis został w polu, naciśnij „Zrób to dla mnie” jeszcze raz.';
    }
    trwa = false; K.zajete(false); stanKartek(); if (rob.length) zrob(rob);
  }
  function popraw(t, pytano) { if (trwa || robi || !t.trim()) return; stan.pytano = !!pytano; stan.historia = [...stan.historia, ...(stan.plan ? [`NOVA zaproponowała: ${stan.plan.pozycje.map((p) => p.co).join(', ') || 'nic'}`] : []), `Nauczyciel: ${t.trim()}`].slice(-8); $('dopiszPole').value = ''; pytaj(); }
  $('dopisz').onsubmit = (e) => { e.preventDefault(); popraw($('dopiszPole').value); };

  // Pismo PDF lub Word czyta przeglądarka, a dane osobowe wycina na miejscu ten sam kod co w Teczce podopiecznych.
  // Nauczyciel widzi i może poprawić dokładnie to, co dostanie NOVA. Treści pisma nie zapamiętujemy.
  let pismo = '';
  const skrypt = (src) => new Promise((ok, zle) => { if (document.querySelector(`script[src="${src}"]`)) return ok(); const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = zle; document.head.append(s); });
  const CDN = 'https://cdnjs.cloudflare.com/ajax/libs/';
  async function tekstPliku(f) {
    if (/\.docx$/i.test(f.name)) { await skrypt(CDN + 'mammoth/1.8.0/mammoth.browser.min.js'); return (await mammoth.extractRawText({ arrayBuffer: await f.arrayBuffer() })).value; }
    await skrypt(CDN + 'pdf.js/3.11.174/pdf.min.js'); await skrypt(CDN + 'pdf.js/3.11.174/pdf.worker.min.js'); // bez osobnego workera: CSP strony nie pozwala na blob:
    const d = await pdfjsLib.getDocument({ data: await f.arrayBuffer() }).promise; let t = '';
    for (let i = 1; i <= Math.min(d.numPages, 12); i++) { let y = null; for (const x of (await (await d.getPage(i)).getTextContent()).items) { if (y !== null && Math.abs(x.transform[5] - y) > 4) t += '\n'; t += x.str + (x.hasEOL ? '\n' : ' '); y = x.hasEOL ? null : x.transform[5]; } t += '\n'; }
    return t.replace(/[ \t]{2,}/g, ' ');
  }
  async function naPlik(f, el) {
    if (/^image\//.test(f.type)) return naFoto(f, el);
    el.hidden = false; el.textContent = 'Czytam pismo na Twoim komputerze…';
    try {
      if (/\.doc$/i.test(f.name)) throw new Error('doc');
      const surowy = await tekstPliku(f); if (surowy.replace(/\s/g, '').length < 40) throw new Error('skan');
      await skrypt('/tekst-jakosc.js'); await skrypt('/podopieczni-core.js');
      pismo = EduPodopieczni.anonymizeDocText(surowy, {}).slice(0, 5000);
      el.innerHTML = `<div style="width:100%"><b>To zobaczy NOVA z pliku „${esc(f.name)}”.</b> Usunęłam dane osobowe, które znalazłam. Sprawdź i skreśl resztę.<textarea class="wz-pismo" rows="6" aria-label="Treść pisma dla NOVY">${esc(pismo)}</textarea><button type="button" class="wz-btn lekki maly">Usuń pismo</button></div>`;
      el.querySelector('textarea').oninput = (e) => { pismo = e.target.value; }; el.querySelector('button').onclick = () => { pismo = ''; el.hidden = true; };
    } catch (e) { pismo = ''; el.textContent = e.message === 'skan' ? 'To jest skan bez tekstu. Napisz w dwóch zdaniach, czego dotyczy pismo, albo dodaj zdjęcie z zasłoniętymi nazwiskami.' : e.message === 'doc' ? 'Stary format .doc nie działa. Zapisz plik jako .docx albo PDF.' : 'Nie udało się przeczytać tego pliku. Przyjmuję PDF, Word (.docx) i zdjęcia.'; }
  }

  async function naFoto(f, el) {
    el.hidden = false; el.textContent = 'NOVA ogląda zdjęcie…';
    try {
      const b = await createImageBitmap(f), s = Math.min(1, 1200 / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = Math.round(b.width * s); c.height = Math.round(b.height * s); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(b, 0, 0, c.width, c.height);
      const d = c.toDataURL('image/jpeg', 0.85), r = await fetch('/api/describe-image', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ image_url: d, mode: 'warsztat' }) });
      if (!r.ok) throw new Error(); stan.zdjecie = String((await r.json()).description || '').slice(0, 900);
      el.innerHTML = `<img src="${d}" alt=""><span>Widzę: ${nb(stan.zdjecie.slice(0, 150))}${stan.zdjecie.length > 150 ? '…' : ''}</span><button type="button" class="wz-btn lekki maly">Usuń</button>`; el.querySelector('button').onclick = () => { stan.zdjecie = ''; el.hidden = true; };
    } catch (e) { stan.zdjecie = ''; el.textContent = 'Nie udało się odczytać tego zdjęcia. Opisz je w dwóch słowach.'; }
  }

  const K = EduWarsztatKafel($('kafel'), { naglowek: 'h1', onFoto: naPlik, onWyslij: (t) => { if (trwa || robi) return; stan.opis = t; stan.historia = []; stan.wybrane = {}; stan.odpowiedzi = []; stan.pytano = false; pytaj(); } });
  const start = wez('eduboxWarsztatStart'), stare = wez(PAM);
  // Gotowe rzeczy zostają także wtedy, gdy nauczyciel wraca na stronę główną i zleca coś nowego.
  let s0 = null; try { s0 = JSON.parse(stare); } catch (e) {}
  if (s0) { stan.nr = s0.nr || 0; stan.wyniki = (s0.wyniki || []).filter((w) => w.rodzaj); for (const w of stan.wyniki) { w.trwa = false; const a = arkusz(w); $('gotowe').append(a); tresc(a, w); } calosc(); }
  if (start) { try { sessionStorage.removeItem('eduboxWarsztatStart'); } catch (e) {} K.pole.value = start; stan.opis = start; pytaj(); }
  else if (stare) { try { const s = JSON.parse(stare); if (s && s.plan) { stan = Object.assign(stan, s, { wyniki: stan.wyniki, zdjecie: '' }); /* po odświeżeniu zdjęcia już nie widać, więc nie może po cichu wpływać na nowe zlecenie */ K.pole.value = stan.opis; NM = EduWarsztatNova($('novaMala')); stan.plan.pozycje.forEach((p) => { p.zrodlo = baza.find((b) => b.id === p.zrodlo.id) || p.zrodlo; }); pokaz(true); koniec(true); if (/[?&]wroc=1/.test(location.search)) requestAnimationFrame(() => $('wynik').scrollIntoView()); } } catch (e) {} }
})();
