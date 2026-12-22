// SŁOWNIK — dwa widoki + filtr (1.10).
// Tematy: hasła w grupach (kolejność z pliku danych). A–Z: alfabetycznie, z paskiem liter (litery bez haseł wyszarzone).
// Filtr: zawęża listę na żywo w obu widokach (tytuł + treść, bez rozróżniania ogonków i wielkości liter).
(function () {
  const bezOgonkow = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l');
  const LITERY = 'AĄBCĆDEĘFGHIJKLŁMNŃOÓPRSŚTUWYZŹŻ'.split('');

  // Pierwsze zdanie hasła — kropka po skrócie (np., itp., tzn., m.in. …) nie kończy zdania.
  const SKROTY = /(?:^|[\s(„])(np|itp|itd|tzn|tj|m\.in|ok|wg|ang|por|zob|tzw|min|maks|max|mln|tys|r|godz|nr|pkt|ul|dr|prof|im|ew|jw|cd|wyd|str|s)\.$/i;
  function pierwszeZdanie(txt) {
    const re = /[.!?…](?=\s|$)/g; let m;
    while ((m = re.exec(txt))) {
      const kon = m.index + 1, kaw = txt.slice(0, kon);
      if (kon < 20 || SKROTY.test(kaw) || /\d\.$/.test(kaw) && /^\s\d/.test(txt.slice(kon))) continue;
      if (kon > 280) break;
      return kaw;
    }
    return txt.length > 240 ? txt.slice(0, 220).replace(/\s\S*$/, '') + '…' : txt;
  }
  function przygotuj(wrapper) {
    if (wrapper.dataset.slownikGotowy) return;
    wrapper.dataset.slownikGotowy = '1';
    const naglowek = wrapper.firstElementChild;            // <div id="slownik-pojec"><h1>…
    const elementy = Array.from(wrapper.children).slice(1);
    const hasla = elementy.filter(e => e.classList.contains('koncept'));
    // „🔗 Otwórz łańcuch” (.gr-blok) stoi ZA hasłem jako osobny element — należy do hasła (ukrywany i przenoszony razem z nim)
    hasla.forEach(e => { const n = e.nextElementSibling; if (n && n.classList.contains('gr-blok')) e._dodatki = [n]; else e._dodatki = []; });
    const grupy = elementy.filter(e => !e.classList.contains('cell') && !e.classList.contains('gr-blok'));   // nagłówki podsekcji
    hasla.forEach(e => {
      const t = e.querySelector('.koncept-naglowek');
      e.dataset.tytul = t ? t.textContent.trim() : '';
      e.dataset.szukaj = bezOgonkow(e.textContent);
    });

    // Hasła ZWIJANE (23.10): domyślnie widać nazwę + pierwsze zdanie; klik w nazwę rozwija/zwija.
    hasla.forEach(e => {
      const t = e.querySelector('.koncept-naglowek'); if (!t || e.classList.contains('haslo-zwin')) return;
      const intro = e.querySelector('.koncept-intro');
      // pierwszy akapit z treścią (pomija krótkie metki typu „parametr · NumPy”)
      const pierwszy = intro ? Array.from(intro.querySelectorAll('p')).find(x => x.textContent.trim().length >= 25) : null;
      const txt = (pierwszy || intro) ? (pierwszy || intro).textContent.replace(/\s+/g, ' ').trim() : '';
      const lead = document.createElement('div'); lead.className = 'haslo-lead';
      lead.textContent = pierwszeZdanie(txt);
      t.after(lead);
      e.classList.add('haslo-zwin', 'zwiniete');
      t.setAttribute('role', 'button'); t.tabIndex = 0; t.title = 'Kliknij, aby rozwinąć / zwinąć hasło';
      const przelacz = (ev) => { if (ev && ev.target && ev.target.closest && ev.target.closest('.metoda-link')) return;   // 21.12 runda 5: 🔗 w nagłówku nie zwija
        const z = e.classList.toggle('zwiniete'); (e._dodatki || []).forEach(d => d.classList.toggle('haslo-dodatek-ukryty', z)); };
      t.addEventListener('click', przelacz);
      t.addEventListener('keydown', ev => { if (ev.target === t && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); przelacz(); } });
      lead.addEventListener('click', przelacz);
      (e._dodatki || []).forEach(d => d.classList.add('haslo-dodatek-ukryty'));
    });
    const pasek = document.createElement('div');
    pasek.className = 'slownik-pasek';
    pasek.innerHTML =
      '<div class="slownik-widoki"><button data-w="tematy" aria-pressed="true">Tematy</button><button data-w="az" aria-pressed="false">A–Z</button></div>' +
      '<input class="slownik-filtr" type="search" placeholder="filtruj hasła… (np. kor)">' +
      '<span class="slownik-licznik"></span>' +
      '<div class="slownik-litery" hidden></div>';
    naglowek.after(pasek);
    const filtr = pasek.querySelector('.slownik-filtr'), licznik = pasek.querySelector('.slownik-licznik'), litery = pasek.querySelector('.slownik-litery');
    const kolejnoscTematy = elementy.slice();
    let widok = 'tematy';

    const klucz = e => (e.dataset.tytul || '').trim().replace(/^[._]+/, '');
    function pierwszaLitera(e) { const z = klucz(e)[0] || '?'; return z.toUpperCase(); }

    function ulozTematy() {
      wrapper.querySelectorAll('.slownik-litera').forEach(x => x.remove());
      let po = pasek;
      kolejnoscTematy.forEach(e => { po.after(e); po = e; });
      grupy.forEach(g => g.hidden = false);
      litery.hidden = true;
    }
    function ulozAZ() {
      wrapper.querySelectorAll('.slownik-litera').forEach(x => x.remove());
      grupy.forEach(g => g.hidden = true);
      const posort = hasla.slice().sort((a, b) => klucz(a).localeCompare(klucz(b), 'pl', { sensitivity: 'base' }));
      let po = pasek, biezaca = null;
      posort.forEach(e => {
        const l = pierwszaLitera(e);
        if (l !== biezaca) {
          biezaca = l;
          const h = document.createElement('div');
          h.className = 'slownik-litera'; h.id = 'slownik-lit-' + l; h.textContent = l;
          po.after(h); po = h;
        }
        po.after(e); po = e;
        (e._dodatki || []).forEach(d => { po.after(d); po = d; });
      });
      litery.hidden = false;
    }
    function filtruj() {
      const q = bezOgonkow(filtr.value.trim());
      let ile = 0;
      hasla.forEach(e => { const ok = !q || e.dataset.szukaj.includes(q); e.hidden = !ok; (e._dodatki || []).forEach(d => d.hidden = !ok); if (ok) ile++; });
      // ukryj puste grupy / litery
      const naglowki = widok === 'tematy' ? grupy : Array.from(wrapper.querySelectorAll('.slownik-litera'));
      naglowki.forEach(g => {
        let n = g.nextElementSibling, jest = false;
        const podgr = g.classList.contains('podgrupa-naglowek');   // cz. 6: nagłówek podsekcji przeskakuje nagłówki podgrup
        while (n && (n.classList.contains('koncept') || n.classList.contains('gr-blok') || (!podgr && n.classList.contains('podgrupa-naglowek')))) { if (n.classList.contains('koncept') && !n.hidden) { jest = true; break; } n = n.nextElementSibling; }
        g.hidden = !jest;
      });
      licznik.textContent = q ? ile + ' z ' + hasla.length + ' haseł' : hasla.length + ' haseł';
      // pasek liter: wyszarz litery bez widocznych haseł
      const widoczne = new Set(hasla.filter(e => !e.hidden).map(pierwszaLitera));
      litery.innerHTML = LITERY.map(l => widoczne.has(l) ? '<a href="#slownik-lit-' + l + '" data-l="' + l + '">' + l + '</a>' : '<span>' + l + '</span>').join('');
    }
    pasek.querySelectorAll('.slownik-widoki button').forEach(b => b.addEventListener('click', () => {
      widok = b.dataset.w;
      pasek.querySelectorAll('.slownik-widoki button').forEach(x => x.setAttribute('aria-pressed', x === b));
      if (widok === 'az') ulozAZ(); else ulozTematy();
      filtruj();
    }));
    litery.addEventListener('click', e => {
      const a = e.target.closest('a[data-l]'); if (!a) return;
      e.preventDefault();
      const cel = document.getElementById('slownik-lit-' + a.dataset.l);
      if (cel) cel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    filtr.addEventListener('input', filtruj);
    filtruj();
    // Przycisk powrotu do paska (pojawia się, gdy pasek zniknie z ekranu)
    const wroc = document.createElement('button');
    wroc.className = 'slownik-wroc'; wroc.textContent = wrapper.id.includes('parametrow') ? '⤒ Szukaj parametru' : '⤒ Szukaj w Słowniku'; wroc.hidden = true;
    document.body.appendChild(wroc);
    wroc.addEventListener('click', () => { pasek.scrollIntoView({ behavior: 'smooth', block: 'start' }); setTimeout(() => filtr.focus(), 400); });
    // przycisk tylko, gdy pasek TEGO działu zniknął u góry, a sam dział jest jeszcze na ekranie (23.10: nie pokazuj „Szukaj parametru” nad Słownikiem pojęć)
    const odswiezWroc = () => { const r = wrapper.getBoundingClientRect(), pr = pasek.getBoundingClientRect(); wroc.hidden = !wrapper.offsetParent || pr.bottom > 0 || r.bottom < 80 || r.top > innerHeight; };
    new IntersectionObserver(odswiezWroc).observe(pasek);
    addEventListener('scroll', odswiezWroc, { passive: true, capture: true });
    // Skok z lewego panelu / linku do hasła ukrytego przez filtr → wyczyść filtr i pokaż hasło
    wrapper._pokaz = (id) => {
      const el = document.getElementById(id);
      if (el && wrapper.contains(el)) window.rozwinHaslo(el);
      if (!el || !wrapper.contains(el) || !el.hidden) return false;
      filtr.value = ''; filtruj();
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
      return true;
    };
  }

  function poHashu() {
    const id = dekodujHash((location.hash || '').slice(1));
    ['czesc-wrapper-slownik-pojec', 'czesc-wrapper-slownik-parametrow'].forEach(wid => { const w = document.getElementById(wid); if (w && w._pokaz && id) setTimeout(() => w._pokaz(id), 120); });
  }
  window.addEventListener('hashchange', poHashu);
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('a[href^="#"], [data-target], .tree-item, .lp-item')) setTimeout(poHashu, 60); }, true);

  // Rozwija hasło (i hasło, w którym leży element) — używane przy skoku z linku / wyszukiwarki / spisu.
  window.rozwinHaslo = function (el) {
    const h = el && el.closest ? el.closest('.haslo-zwin') : null;
    if (h && h.classList.contains('zwiniete')) { h.classList.remove('zwiniete'); (h._dodatki || []).forEach(d => d.classList.remove('haslo-dodatek-ukryty')); }
  };
  window.slownikWidoki = function () {
    ['czesc-wrapper-slownik-pojec', 'czesc-wrapper-slownik-parametrow'].forEach(id => { const w = document.getElementById(id); if (w) przygotuj(w); });
  };
  // Kompendium renderuje się leniwie — sprawdzamy po zmianach w DOM.
  new MutationObserver(() => window.slownikWidoki()).observe(document.documentElement, { childList: true, subtree: true });
})();

// „🎛 Pokaż na suwaku” (Słownik parametrów): po przejściu do wpisu od razu przewiń do jego panelu „Co jeśli…”.
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a[data-do-panelu]');
  if (!a) return;
  const id = a.dataset.id, start = Date.now();
  (function szukaj() {
    const p = Array.from(document.querySelectorAll('.cj[data-cid="' + id + '"]')).find(x => x.offsetParent);
    if (p) { p.scrollIntoView({ behavior: 'smooth', block: 'start' }); p.classList.add('cj-podswietl'); setTimeout(() => p.classList.remove('cj-podswietl'), 2000); return; }
    if (Date.now() - start < 4000) setTimeout(szukaj, 150);
  })();
}, true);
