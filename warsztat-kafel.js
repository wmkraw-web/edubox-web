// Duży kafel Warsztatu z NOVĄ (strona główna i warsztat.html). window.EduWarsztatKafel(el, { naglowek, onWyslij, onFoto }).
(function (global) {
  const ANIM = { idle: [0, 7, 5], waving: [3, 4, 7], failed: [5, 8, 7], waiting: [6, 6, 5], running: [7, 6, 9], review: [8, 6, 6] };
  const spokojnie = () => global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let duszek; // jeden obrazek dla wszystkich NOV na stronie
  function nova(canvas, stan) {
    canvas.width = 192; canvas.height = 208; canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', 'NOVA, asystentka AI');
    const c = canvas.getContext('2d'); let s = stan || 'idle', bylo = -1, zyje = true;
    if (!duszek) { duszek = new Image(); duszek.src = '/nova-spritesheet.webp'; }
    const rysuj = (t) => {
      if (!zyje) return; const [w, k, f] = ANIM[s] || ANIM.idle, kl = spokojnie() ? 0 : Math.floor((t || 0) / (1000 / f)) % k, id = w * 10 + kl;
      if (id !== bylo && duszek.naturalWidth) { bylo = id; c.clearRect(0, 0, 192, 208); c.drawImage(duszek, kl * 192, w * 208, 192, 208, 0, 0, 192, 208); }
      if (canvas.isConnected || !bylo || bylo === -1) requestAnimationFrame(rysuj); else zyje = false;
    };
    requestAnimationFrame(rysuj);
    return { stan(x) { s = x; } };
  }

  const PRZYKLADY = ['Za trzy tygodnie Dzień Babci, mam 5-latki i zero pomysłu…', 'Opis niedźwiedzia dla pięciolatków, ma być ciekawie', 'Gra na tablicę o zwierzętach dla 5-latków', 'Nowa gazetka na zimę, coś w klimacie lasu', 'IPET dla ucznia klasy 2, mam orzeczenie', 'Jutro zastępstwo w 5b, nic nie mam'];
  const TASMY = [
    ['Dzień Babci i Dziadka', 'Zbliża się Dzień Babci i Dziadka. Potrzebuję całego zestawu na uroczystość w grupie: ', '2027-01-22'],
    ['Bal karnawałowy', 'Organizuję bal karnawałowy dla dzieci w wieku ', '2027-02-09'],
    ['Dzień Matki lub Rodziny', 'Przygotowuję Dzień Matki dla ', '2027-06-20'],
    ['Oceny na półrocze', 'Muszę napisać oceny opisowe na półrocze dla klasy ', '2027-02-15'],
    ['Gra na tablicę', 'Zrób grę na tablicę interaktywną na temat '],
    ['Nowa gazetka', 'Chcę zrobić nową gazetkę na temat '],
    ['Opis lub ciekawostki', 'Napisz dla dzieci w wieku '],
    ['WOPFU i IPET', 'Muszę przygotować WOPFU i IPET dla ucznia '],
    ['Dla całej placówki', 'Dyrekcja prosi o przygotowanie dla całej placówki: '],
    ['Zebranie z rodzicami', 'Mam zebranie z rodzicami i potrzebuję '],
    ['Trudna sytuacja w grupie', 'Mam trudną sytuację: ']
  ];

  global.EduWarsztatNova = nova;
  global.EduWarsztatKafel = function (el, opcje) {
    const o = opcje || {}, H = o.naglowek === 'h1' ? 'h1' : 'h2', dzis = new Date().toLocaleDateString('sv');
    el.classList.add('wz');
    el.innerHTML = `<div class="wz-mata wz-kafel"><div class="wz-nova"><canvas></canvas></div><div class="wz-tresc">
<div class="wz-glowa"><${H} class="wz-tyt">Czego potrzebujesz?</${H}><p class="wz-lid">Napisz jednym zdaniem, a my to zrobimy: dokument, opis, gazetkę, scenariusz albo całą uroczystość. Niczego nie musisz szukać.</p></div>
<form class="wz-kartka"><label><span style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)">Czego potrzebujesz?</span><textarea class="wz-pole" maxlength="1500" rows="3"></textarea></label><div class="wz-foto" hidden></div>
<div class="wz-dol">${o.onFoto ? '<label class="wz-btn lekki" tabindex="0">Dodaj wzór albo pismo<input type="file" accept="image/*,.pdf,.docx,application/pdf" hidden></label>' : ''}<button class="wz-btn wz-wyslij" type="submit">Zrób to dla mnie</button></div></form>
<div class="wz-tasmy" aria-label="Podpowiedzi"></div><p class="wz-uwaga">Bez logowania. Nie wpisuj imion i nazwisk dzieci, NOVA ich nie potrzebuje.</p></div></div>`;
    const N = nova(el.querySelector('.wz-nova canvas'), 'waving'), pole = el.querySelector('.wz-pole'), form = el.querySelector('form');
    setTimeout(() => N.stan('idle'), 2600);
    for (const [t, tekst, do_] of TASMY) { if (do_ && dzis > do_) continue; if (t.startsWith('Dzień Matki') && dzis < '2027-04-01') continue; const b = document.createElement('button'); b.type = 'button'; b.className = 'wz-tasma'; b.textContent = t; b.onclick = () => { pole.value = tekst; pole.focus(); pole.setSelectionRange(tekst.length, tekst.length); }; el.querySelector('.wz-tasmy').append(b); }
    // Przykłady „piszą się” w pustym polu; przy ograniczonym ruchu stoi jeden.
    if (spokojnie()) pole.placeholder = 'np. ' + PRZYKLADY[0];
    else { let i = 0, k = 0, tyl = false; (function pisz() { if (!pole.isConnected && k) return; const p = PRZYKLADY[i]; k += tyl ? -3 : 1; if (k > p.length + 38) { tyl = true; k = p.length; } if (k <= 0) { tyl = false; k = 0; i = (i + 1) % PRZYKLADY.length; } pole.placeholder = p.slice(0, Math.max(0, k)) || ' '; setTimeout(pisz, tyl ? 22 : 55); })(); }
    pole.onkeydown = (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } };
    form.onsubmit = (e) => { e.preventDefault(); const t = pole.value.trim(); if (t.length < 3) { pole.focus(); return; } o.onWyslij(t); };
    const plik = el.querySelector('input[type=file]'), foto = el.querySelector('.wz-foto');
    if (plik) plik.onchange = () => { const f = plik.files[0]; plik.value = ''; if (f) o.onFoto(f, foto); };
    return { nova: N, pole, zajete(z) { form.querySelector('.wz-wyslij').disabled = z; form.querySelector('.wz-wyslij').textContent = z ? 'NOVA pracuje…' : 'Zrób to dla mnie'; } };
  };
})(window);
