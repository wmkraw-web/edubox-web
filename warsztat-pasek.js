// Pasek w narzędziu otwartym z Warsztatu: „co wpisać” + powrót do zestawu. Ładuje go global-core.js tylko przy ?z=warsztat.
(function () {
  let d; try { d = JSON.parse(sessionStorage.getItem('eduboxWarsztatTeraz')); } catch (e) {}
  if (!d || !d.co || document.getElementById('wz-pasek')) return;
  const p = document.createElement('div'); p.id = 'wz-pasek'; p.setAttribute('role', 'region'); p.setAttribute('aria-label', 'Warsztat NOVY');
  p.innerHTML = `<style>a[href="index.html"][title^="Strona główna"]{display:none!important}#wz-pasek{position:fixed;z-index:95;left:12px;bottom:12px;width:min(430px,calc(100vw - 24px));background:#fffdf6;color:#1b2a28;border-radius:14px;box-shadow:0 14px 40px rgba(0,0,0,.35);border-top:8px solid #14665a;font:16px/1.45 'Plus Jakarta Sans',system-ui,sans-serif;padding:12px 14px}#wz-pasek b{display:block;font-size:17px;padding-right:44px}#wz-pasek p{margin:8px 0;max-height:112px;overflow:auto;background:#fff3c4;border-radius:6px;padding:8px 10px;white-space:pre-line}#wz-pasek div{display:flex;gap:8px;flex-wrap:wrap}#wz-pasek button,#wz-pasek a{min-height:44px;border-radius:10px;border:0;padding:0 14px;font:800 15px 'Plus Jakarta Sans',system-ui,sans-serif;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none;background:#e6eeeb;color:#1b2a28}#wz-pasek .g{background:#ffd23f}#wz-pasek .z{position:absolute;right:6px;top:6px;width:44px;padding:0;justify-content:center;background:transparent;font-size:20px}@media print{#wz-pasek{display:none!important}}</style><b></b><p></p><div><button class="g" type="button">Wstaw do pola</button><button class="k" type="button">Kopiuj</button><a href="/warsztat.html?wroc=1">Wróć do zestawu</a></div><button class="z" type="button" aria-label="Schowaj">✕</button>`;
  const q = (s) => p.querySelector(s); q('b').textContent = d.co; q('p').textContent = d.wpisz || ''; if (!d.wpisz) { q('p').remove(); q('.g').remove(); q('.k').remove(); }
  document.body.append(p);
  // Baner cookies stoi na dole strony – pasek czeka nad nim, aż zniknie.
  const nadBanerem = () => { if (!p.isConnected) return; const c = document.getElementById('edubox-cookie-banner'); p.style.bottom = (c && c.offsetHeight ? c.offsetHeight : 0) + 12 + 'px'; setTimeout(nadBanerem, 700); }; nadBanerem();
  let ostatnie = null; document.addEventListener('focusin', (e) => { if (!p.contains(e.target) && e.target.matches('textarea,input[type=text],input:not([type])')) ostatnie = e.target; });
  const widac = (x) => x.offsetParent !== null && !x.disabled && !x.readOnly && !p.contains(x) && !x.closest('nav,header,#edubox-menu,[role=dialog]') && !/kod|pro\b|mail|szukaj|imi/i.test(x.placeholder + ' ' + (x.name || '') + ' ' + (x.type || ''));
  const pole = () => { if (ostatnie && ostatnie.isConnected && widac(ostatnie)) return ostatnie; const t = [...document.querySelectorAll('textarea')].filter(widac), i = [...document.querySelectorAll('input[type=text],input:not([type])')].filter(widac); return t.find((x) => !x.value.trim()) || i.find((x) => !x.value.trim()) || t[0] || i[0]; };
  const kopiuj = async (b) => { try { await navigator.clipboard.writeText(d.wpisz); b.textContent = 'Skopiowane'; } catch (e) { b.textContent = 'Zaznacz i skopiuj'; } setTimeout(() => { b.textContent = 'Kopiuj'; }, 2500); };
  if (q('.k')) q('.k').onclick = () => kopiuj(q('.k'));
  if (q('.g')) q('.g').onclick = () => {
    const x = pole(); if (!x) { kopiuj(q('.k')); return; }
    const wart = x.maxLength > 0 ? d.wpisz.slice(0, x.maxLength) : d.wpisz;
    Object.getOwnPropertyDescriptor(x.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype, 'value').set.call(x, wart);
    x.dispatchEvent(new Event('input', { bubbles: true })); x.focus(); x.scrollIntoView({ block: 'center', behavior: 'smooth' }); q('.g').textContent = 'Wstawione, popraw po swojemu';
  };
  q('.z').onclick = () => p.remove();
})();
