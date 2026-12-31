// Strona warsztat.html: rozmowa z NOVĄ, kartki zestawu, pytania, wycena, powrót z narzędzia. Dane tylko w sessionStorage tej karty.
(function () {
  const W = window.EduWarsztat, $ = (i) => document.getElementById(i), PAM = 'eduboxWarsztat';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nb = (s) => esc(s).replace(/(^|[\s(„])([aiouwzAIOUWZ]) /g, '$1$2&nbsp;');
  const pamietaj = (k, v) => { try { sessionStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)); } catch (e) {} };
  const wez = (k) => { try { return sessionStorage.getItem(k); } catch (e) { return null; } };
  const ga = (n, p) => { try { gtag('event', n, p || {}); } catch (e) {} };
  let baza = W.wiedza(window.EduBoxData.APPS, [], new Date()), stan = { opis: '', historia: [], zdjecie: '', plan: null, bez: [], zrobione: [] }, trwa = false;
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
    rysunek: ['#fde5f3', '<rect x="14" y="4" width="72" height="78" rx="3" fill="#fff"/><g fill="none" stroke="#1b2a28" stroke-width="2.5"><circle cx="50" cy="36" r="14"/><circle cx="38" cy="22" r="6"/><circle cx="62" cy="22" r="6"/><path d="M36 50q-8 22 14 22t14-22"/></g><g transform="rotate(35 82 66)"><rect x="77" y="38" width="9" height="36" fill="#d6453d"/><path d="M77 74h9l-4.500 9z" fill="#f3e2ac"/></g>']
  };
  const RODZAJ = [[/^f:.*piosenka/, 'piosenka'], [/^f:|dyplom\.html|podsumowanie|studio/, 'film'], [/edutik|edurymy/, 'piosenka'], [/edugazetka|edudekorator/, 'gazetka'], [/magicletters/, 'litery'], [/edugenerator|edudyplomy|edumalarz/, 'dyplom'], [/eduplakat/, 'plakat'], [/magiccolor|edubajka|edukomiks|okienka/, 'rysunek'], [/edudialog\.html\?mode=nvc|rodzic|podziek/, 'wiadomosc'], [/edufiszki|edugry|edubystrzak|wizualizator|symbol|piktogram|chunk|edukasia|motywator|escape/, 'karty'], [/kalendarz|scenariusz|lekcja|wakacje|zastepstwo|wycieczka|sensory|tus|edusos|^k:|^p:/, 'plan']];
  const mini = (z) => { const r = (RODZAJ.find(([w]) => w.test(z.id)) || [0, 'dokument'])[1]; return `<div class="wz-mini" style="--t:${M[r][0]}"><svg viewBox="0 0 100 88" aria-hidden="true">${M[r][1]}</svg></div>`; };

  const skad = (z) => z.rodzaj === 'film' || z.rodzaj === 'pakiet' ? `<b class="pl">${z.cena} zł</b> · ${z.rodzaj === 'film' ? 'robimy na zamówienie' : 'gotowy pakiet do pobrania'}` : z.pro ? '<b>dla wspierających</b> · gotowe do druku' : z.rodzaj === 'material' ? '<b>0 zł</b> · gotowe, wystarczy otworzyć' : `<b>0 zł</b> · ${esc(z.co)}${z.przepisy ? ' · przepisy sprawdzone' : ''}`;
  const zolte = (s) => nb(s).replace(/\[[^\]]{2,120}\]/g, (x) => `<mark>${x}</mark>`);
  const adres = (z) => /^https?:/.test(z.url) ? z.url : '/' + z.url + (z.rodzaj === 'narzedzie' ? (z.url.includes('?') ? '&' : '?') + 'z=warsztat' : '');

  function kartka(p, i) {
    const l = document.createElement('li'), z = p.zrodlo; l.className = 'wz-ark' + (stan.zrobione.includes(p.co) ? ' zrobione' : '');
    l.innerHTML = `${mini(z)}<label class="wz-biore" title="Biorę do zestawu"><input type="checkbox" ${stan.bez.includes(p.co) ? '' : 'checked'} aria-label="Biorę: ${esc(p.co)}"></label><div class="wz-ark-t"><h3>${nb(p.co)}</h3><p>${nb(p.poCo)}</p><p class="wz-skad">${skad(z)}</p>${p.wpisz ? `<details><summary>Co wpisać (mam gotowe)</summary><p>${zolte(p.wpisz)}</p></details>` : ''}<div class="wz-akcje"><a class="wz-btn maly" href="${esc(adres(z))}"${/^https?:/.test(z.url) ? ' target="_blank" rel="noopener"' : ''}>${z.rodzaj === 'narzedzie' ? 'Zrób teraz' : z.rodzaj === 'film' ? 'Zobacz i zamów' : 'Otwórz'}</a><button type="button" class="wz-btn lekki maly">${stan.zrobione.includes(p.co) ? 'Cofnij' : 'Zrobione'}</button></div></div>`;
    l.querySelector('input').onchange = (e) => { stan.bez = stan.bez.filter((x) => x !== p.co); if (!e.target.checked) stan.bez.push(p.co); zapisz(); paragon(); };
    l.querySelector('a').onclick = () => { pamietaj('eduboxWarsztatTeraz', { co: p.co, wpisz: p.wpisz }); zapisz(); ga('warsztat_otworz', { rzecz: z.id }); };
    l.querySelector('button').onclick = () => { const j = stan.zrobione.includes(p.co); stan.zrobione = j ? stan.zrobione.filter((x) => x !== p.co) : [...stan.zrobione, p.co]; l.classList.toggle('zrobione', !j); l.querySelector('button').textContent = j ? 'Zrobione' : 'Cofnij'; zapisz(); };
    return l;
  }
  function kartkaBrak(b) { const l = document.createElement('li'); l.className = 'wz-ark brak'; l.innerHTML = `<div class="wz-ark-t"><span class="et">Tego jeszcze nie mamy</span><h3>${nb(b.co)}</h3>${b.zamiast ? `<p>${nb(b.zamiast)}</p>` : ''}<p>Zapisane na liście rzeczy do zrobienia.</p></div>`; return l; }

  function paragon() {
    const P = stan.plan, el = $('paragon'); el.innerHTML = ''; if (!P || !P.pozycje.length || P.pilne) return;
    const w = W.wycena(P.pozycje.filter((p) => !stan.bez.includes(p.co)));
    const lista = (a) => `<ul>${a.map((x) => `<li>${nb(x)}</li>`).join('')}</ul>`;
    let h = '';
    if (w.sama) h += `<div class="wz-opcja"><h3>Robisz to tutaj</h3><div class="kw">0 zł</div><p>${w.sama === 1 ? 'Jedna rzecz' : w.sama < 5 ? `${w.sama} rzeczy` : `${w.sama} rzeczy`} w darmowych narzędziach. Codziennie masz 5 tekstów i na start 1 grafikę AI, a kod PRO znosi limit.</p></div>`;
    if (w.zestaw) h += `<div class="wz-opcja"><h3>Zrobimy to za Ciebie</h3><div class="kw">${w.zestaw.cena} zł</div><p>${w.zestaw.nazwa[0].toUpperCase() + w.zestaw.nazwa.slice(1)}: ${w.zestaw.sztuk} ${w.zestaw.sztuk < 5 ? 'rzeczy' : 'rzeczy'} do sali w jednym stylu, gotowe do druku. Dokumentów o dzieciach nie robimy na zamówienie.</p><button class="wz-btn" type="button" disabled>Zamawianie włączymy wkrótce</button></div>`;
    if (w.platne.length) h += `<div class="wz-opcja"><h3>Dodatki płatne</h3><div class="kw">${w.sumaPlatne} zł</div>${lista(w.platne.map((x) => `${x.co}: ${x.cena} zł`))}<p>Zamawiasz osobno, przyciskiem na kartce.</p></div>`;
    el.innerHTML = h;
  }

  function pytania() {
    const el = $('pytania'); el.innerHTML = ''; if (!stan.plan) return;
    for (const q of stan.plan.pytania) { const d = document.createElement('div'); d.innerHTML = `<p>${nb(q.pytanie)}</p><div class="wz-tasmy"></div>`; for (const o of q.odpowiedzi) { const b = document.createElement('button'); b.type = 'button'; b.className = 'wz-tasma'; b.textContent = o; b.onclick = () => popraw(`${q.pytanie} ${o}`); d.lastChild.append(b); } el.append(d); }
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
  function koniec() { pokaz(false); pytania(); paragon(); $('dopisz').hidden = false; zapisz(); }

  // Wyłapywanie braków: wysyłamy samą ogólną nazwę rzeczy (od NOVY), nigdy opis nauczyciela.
  function zglosBraki(b) { if (!b.length) return; try { fetch('/api/verify-code', { method: 'POST', headers: { 'Content-Type': 'application/json' }, keepalive: true, body: JSON.stringify({ action: 'warsztat-brak', braki: b.map((x) => x.co) }) }).catch(() => {}); } catch (e) {} }

  async function pytaj() {
    if (trwa) return; trwa = true; K.zajete(true); K.nova.stan('running'); $('wynik').hidden = false; NM = NM || EduWarsztatNova($('novaMala')); NM.stan('running');
    stan.plan = null; stan.bez = []; stan.zrobione = []; $('arkusze').innerHTML = $('pytania').innerHTML = $('paragon').innerHTML = $('pilne').innerHTML = ''; ile = [0, 0]; $('dopisz').hidden = true; $('tytul').textContent = 'Już czytam…'; $('odp').textContent = 'Przeglądam wszystko, co mamy, i układam zestaw.';
    $('wynik').scrollIntoView({ behavior: 'smooth', block: 'start' });
    try {
      await Promise.race([pakiety, new Promise((r) => setTimeout(r, 1500))]);
      stan.plan = await W.zapytaj(stan.opis + (stan.zdjecie ? `\n\nDołączone zdjęcie (opis): ${stan.zdjecie}` : ''), stan.historia, baza, (p) => { stan.plan = p; pokaz(false); });
      koniec(); zglosBraki(stan.plan.braki); ga('warsztat_zestaw', { rzeczy: stan.plan.pozycje.length, braki: stan.plan.braki.length });
      NM.stan(stan.plan.pozycje.length ? 'review' : 'waiting'); setTimeout(() => NM.stan('idle'), 3500); K.nova.stan('idle');
    } catch (e) {
      NM.stan('failed'); K.nova.stan('idle'); stan.plan = null; $('arkusze').innerHTML = ''; $('tytul').textContent = 'Nie udało się tym razem';
      $('odp').textContent = e.message === 'limit' ? 'Za dużo pytań w krótkim czasie. Odczekaj kilka minut i spróbuj jeszcze raz.' : 'Połączenie z NOVĄ się urwało. Twój opis został w polu, naciśnij „Ułóż mi zestaw” jeszcze raz.';
    }
    trwa = false; K.zajete(false);
  }
  function popraw(t) { if (trwa || !t.trim()) return; stan.historia = [...stan.historia, ...(stan.plan ? [`NOVA zaproponowała: ${stan.plan.pozycje.map((p) => p.co).join(', ') || 'nic'}`] : []), `Nauczyciel: ${t.trim()}`].slice(-8); $('dopiszPole').value = ''; pytaj(); }
  $('dopisz').onsubmit = (e) => { e.preventDefault(); popraw($('dopiszPole').value); };

  async function naFoto(f, el) {
    el.hidden = false; el.textContent = 'NOVA ogląda zdjęcie…';
    try {
      const b = await createImageBitmap(f), s = Math.min(1, 1200 / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = Math.round(b.width * s); c.height = Math.round(b.height * s); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(b, 0, 0, c.width, c.height);
      const d = c.toDataURL('image/jpeg', 0.85), r = await fetch('/api/describe-image', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ image_url: d, mode: 'warsztat' }) });
      if (!r.ok) throw new Error(); stan.zdjecie = String((await r.json()).description || '').slice(0, 900);
      el.innerHTML = `<img src="${d}" alt=""><span>Widzę: ${nb(stan.zdjecie.slice(0, 150))}${stan.zdjecie.length > 150 ? '…' : ''}</span><button type="button" class="wz-btn lekki maly">Usuń</button>`; el.querySelector('button').onclick = () => { stan.zdjecie = ''; el.hidden = true; };
    } catch (e) { stan.zdjecie = ''; el.textContent = 'Nie udało się odczytać tego zdjęcia. Opisz je w dwóch słowach.'; }
  }

  const K = EduWarsztatKafel($('kafel'), { naglowek: 'h1', onFoto: naFoto, onWyslij: (t) => { stan.opis = t; stan.historia = []; pytaj(); } });
  const start = wez('eduboxWarsztatStart'), stare = wez(PAM);
  if (start) { try { sessionStorage.removeItem('eduboxWarsztatStart'); } catch (e) {} K.pole.value = start; stan.opis = start; pytaj(); }
  else if (stare) { try { const s = JSON.parse(stare); if (s && s.plan) { stan = Object.assign(stan, s); K.pole.value = stan.opis; NM = EduWarsztatNova($('novaMala')); pokaz(true); koniec(); if (/[?&]wroc=1/.test(location.search)) requestAnimationFrame(() => $('wynik').scrollIntoView()); } } catch (e) {} }
})();
