// Pracownia → „📈 Stan standardu”.
// Ile wpisów kompendium jest już w „złotym standardzie” (stopnie A/B/C), ile „prawie” (ma na5 + czytanie + sterowanie,
// brak tylko oznaczenia) i ile zostało do zrobienia — per grupa i Część (jak w lewym panelu), z listą wpisów do zrobienia.
// Dane liczy _radar/stan_standardu.py (woła go generuj_manifest.py) → data/stan-standardu.js (window.STAN_STANDARDU).
// Plik danych dociągany dopiero przy wejściu w widok (z BUILD_V, żeby nie brać starej wersji z pamięci przeglądarki).
(function () {
  const esc = t => String(t === undefined || t === null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const proc = (a, b) => b ? Math.round(100 * a / b) : 0;
  const _L = (pl, en) => (window.JEZYK && window.JEZYK.en) ? en : pl;   // EN (runda 16) — po polsku bez zmian
  // nazwy braków z _radar/stan_standardu.py (pola hasła) i tytuły Części / grup / haseł (dane po polsku) → EN
  const BRAKI_EN = { 'oznaczenie standard': 'standard mark', 'pułapka': 'pitfall', 'pulapki': 'pitfalls', 'czytanie': 'how to read', 'na5': 'on 5 numbers', 'przyklad': 'example', 'sterowanie': 'what-if panel', 'opis': 'description', 'wynik': 'output', 'regula': 'rule' };
  const _B = l => (window.JEZYK && window.JEZYK.en) ? l.map(b => BRAKI_EN[b] || b) : l;
  const _N = (id, pl) => { const t = (window.JEZYK && window.JEZYK.en && window.EN_INDEKS && window.EN_INDEKS.tytuly[id]) || null; return t && (t.nazwa || t.title) ? (t.nazwa || t.title) : (window.JEZYK ? window.JEZYK.T(pl) : pl); };
  const TAB = { leksykon: _L('Leksykon', 'Lexicon'), kompendium: _L('Kompendium', 'Compendium'), analiza: _L('Analiza', 'Analysis') };
  const otwarte = new Set();   // które Części / grupy rozwinięte (przetrwa ponowne wejście w widok)

  function wczytaj() {
    return new Promise(resolve => {
      const s = document.createElement('script');
      s.src = 'data/stan-standardu.js?v=' + (window.BUILD_V || '') + '-' + Date.now();   // zawsze świeży (liczony przy każdym generowaniu)
      s.onload = () => { s.remove(); resolve(window.STAN_STANDARDU || null); };
      s.onerror = () => { s.remove(); resolve(window.STAN_STANDARDU || null); };
      document.head.appendChild(s);
    });
  }

  // pasek: A | B | C | Słownik parametrów (zielenie) · prawie (bursztyn) · reszta (tło)
  function pasek(x) {
    const n = x.wpisow || 0;
    const seg = (ile, kl, tyt) => ile ? '<span class="st-seg ' + kl + '" style="width:' + (100 * ile / n) + '%" title="' + tyt + ': ' + ile + '"></span>' : '';
    return '<span class="st-pasek">' + seg(x.A, 'st-a', 'A') + seg(x.B, 'st-b', 'B') + seg(x.C, 'st-c', 'C') + seg(x.S, 'st-s', _L('Słownik parametrów', 'Parameter glossary'))
      + seg(x.prawie, 'st-p', _L('prawie gotowe (brak oznaczenia)', 'almost done (no grade mark)')) + '</span>';
  }

  function stopnie(x) {
    const t = [];
    if (x.A) t.push('A ' + x.A); if (x.B) t.push('B ' + x.B); if (x.C) t.push('C ' + x.C); if (x.S) t.push('✓ ' + x.S); if (x.N) t.push(_L('nowy ', 'new ') + x.N);
    return t.length ? t.join(' · ') : '—';
  }

  function opisStanu(w) {
    if (w.stan === 'prawie') return _L('<span class="st-tag st-tag-p">prawie — brak oznaczenia</span>', '<span class="st-tag st-tag-p">almost — no grade mark</span>');
    if (w.stan === 'braki') return '<span class="st-tag st-tag-b">' + esc(w.stopien) + _L(' — brakuje: ', ' — missing: ') + esc(_B(w.braki).join(', ')) + '</span>';
    return w.braki && w.braki.length ? _L('<span class="st-tag">brak: ', '<span class="st-tag">missing: ') + esc(_B(w.braki).join(', ')) + '</span>' : '';
  }

  function czesc(cz, kl) {
    const lista = cz.lista || [];
    // najpierw „prawie” i „z brakami” — najbliżej do zamknięcia
    const kol = { prawie: 0, braki: 1, brak: 2 };
    const pos = [...lista].sort((a, b) => (kol[a.stan] - kol[b.stan]));
    return '<details class="st-cz" data-k="' + esc(kl) + '"' + (otwarte.has(kl) ? ' open' : '') + '><summary class="st-wiersz">'
      + '<span class="st-nazwa">' + esc(_N('', cz.tytul)) + (cz.tab && TAB[cz.tab] ? ' <span class="st-zakl">' + TAB[cz.tab] + '</span>' : '') + '</span>'
      + '<span class="st-l">' + cz.wpisow + '</span>'
      + '<span class="st-l st-ok">' + cz.standard + '<small> ' + stopnie(cz) + '</small></span>'
      + '<span class="st-l">' + cz.do_zrobienia + (cz.prawie ? _L('<small> (prawie ', '<small> (almost ') + cz.prawie + ')</small>' : '') + '</span>'
      + '<span class="st-pas">' + pasek(cz) + '<b>' + proc(cz.standard, cz.wpisow) + '%</b></span>'
      + '</summary>'
      + (pos.length
        ? '<ul class="st-lista">' + pos.map(w => '<li><button class="st-wpis" data-id="' + esc(w.id) + '" data-tab="' + esc(w.tab) + '">' + esc(_N(w.id, w.nazwa)) + '</button> <code>' + esc(w.id) + '</code> ' + opisStanu(w) + '</li>').join('') + '</ul>'
        : _L('<div class="st-pusto">✓ Wszystko w standardzie.</div>', '<div class="st-pusto">✓ Everything meets the standard.</div>'))
      + '</details>';
  }

  function grupa(g, gi) {
    const kl = 'g' + gi;
    return '<details class="st-gr" data-k="' + kl + '"' + (otwarte.has(kl) ? ' open' : '') + '><summary class="st-wiersz st-gr-wiersz">'
      + '<span class="st-nazwa">' + esc(_N('', g.etykieta)) + '</span>'
      + '<span class="st-l">' + g.wpisow + '</span>'
      + '<span class="st-l st-ok">' + g.standard + '<small> ' + stopnie(g) + '</small></span>'
      + '<span class="st-l">' + g.do_zrobienia + (g.prawie ? _L('<small> (prawie ', '<small> (almost ') + g.prawie + ')</small>' : '') + '</span>'
      + '<span class="st-pas">' + pasek(g) + '<b>' + proc(g.standard, g.wpisow) + '%</b></span>'
      + '</summary><div class="st-czesci">' + g.czesci.map((c, ci) => czesc(c, kl + '-' + ci)).join('') + '</div></details>';
  }

  window.widokStan = async function (cont) {
    cont.innerHTML = _L('<div class="pracownia-tytul">📈 Stan standardu</div><div class="rap-mini">Wczytuję…</div>', '<div class="pracownia-tytul">📈 Standard status</div><div class="rap-mini">Loading…</div>');
    const D = await wczytaj();
    if (!D) {
      cont.innerHTML = _L('<div class="pracownia-tytul">📈 Stan standardu</div><div class="rap-intro">Brak pliku <code>data/stan-standardu.js</code>. ', '<div class="pracownia-tytul">📈 Standard status</div><div class="rap-intro">No file <code>data/stan-standardu.js</code>. ')
        + _L('Powstaje przy odświeżaniu spisu treści (<code>generuj_manifest.py</code> — robi to START-Kompendium po nowej paczce).</div>', 'It is created when the table of contents is refreshed (<code>generuj_manifest.py</code> — START-Kompendium does this after a new package).</div>');
      return;
    }
    const S = D.suma;
    cont.innerHTML = _L('<div class="pracownia-tytul">📈 Stan standardu</div>', '<div class="pracownia-tytul">📈 Standard status</div>')
      + _L('<div class="rap-intro">Ile haseł jest już przerobionych na „złoty standard”. Stopnie: <b>A</b> — kluczowe (reguła, opis, przykład z wynikiem, „Na 5 liczbach”, „Jak czytać”, „Co jeśli…”), ', '<div class="rap-intro">How many entries have already been reworked to the “gold standard”. Grades: <b>A</b> — key ones (rule, description, example with output, “On 5 numbers”, “How to read”, “What if…”), ')
      + _L('<b>B</b> — zwykłe metody (bez obowiązkowego „Jak czytać” i „Co jeśli…”), <b>C</b> — proste (reguła, opis, przykład). ', '<b>B</b> — ordinary methods (no mandatory “How to read” and “What if…”), <b>C</b> — simple ones (rule, description, example). ')
      + _L('<b>Prawie</b> = wpis ma już „Na 5”, „Jak czytać” i „Co jeśli…”, brakuje tylko oznaczenia stopnia. ', '<b>Almost</b> = the entry already has “On 5”, “How to read” and “What if…”; only the grade mark is missing. ')
      + _L('Słownik parametrów: hasło gotowe, gdy ma opis, tabelę wartości i pułapkę (atrybut: opis i pułapkę).', 'Parameter glossary: an entry is done when it has a description, a table of values and a pitfall (attribute: description and pitfall).')
      + _L('<div class="rap-mini" style="color:var(--text-muted)">Policzone: ', '<div class="rap-mini" style="color:var(--text-muted)">Computed: ') + esc(D.wygenerowano) + _L(' (przy odświeżeniu spisu treści).</div></div>', ' (when the table of contents was refreshed).</div></div>')
      + '<div class="st-suma"><div class="st-duza"><b>' + S.standard + '</b> / ' + S.wpisow + _L('<span>wpisów w standardzie (', '<span>entries meeting the standard (') + proc(S.standard, S.wpisow) + '%)</span></div>'
      + '<div class="st-duza-pas">' + pasek(S) + '</div>'
      + '<div class="st-leg"><span><i class="st-a"></i>A ' + S.A + '</span><span><i class="st-b"></i>B ' + S.B + '</span><span><i class="st-c"></i>C ' + S.C + '</span>'
      + _L('<span><i class="st-s"></i>Słownik parametrów ', '<span><i class="st-s"></i>Parameter glossary ') + S.S + '</span>' + (S.N ? _L('<span>✂ nowy (odchudzony) standard ', '<span>✂ new (slimmed-down) standard ') + S.N + '</span>' : '') + _L('<span><i class="st-p"></i>prawie ', '<span><i class="st-p"></i>almost ') + S.prawie + '</span>'
      + _L('<span><i class="st-r"></i>do zrobienia ', '<span><i class="st-r"></i>to do ') + S.do_zrobienia + (S.braki ? _L(' (w tym oznaczone z brakami ', ' (including marked with gaps ') + S.braki + ')' : '') + '</span></div></div>'
      + _L('<div class="st-tabela"><div class="st-wiersz st-nag"><span class="st-nazwa">Grupa / Część</span><span class="st-l">wpisów</span><span class="st-l">w standardzie</span><span class="st-l">do zrobienia</span><span class="st-pas">postęp</span></div>', '<div class="st-tabela"><div class="st-wiersz st-nag"><span class="st-nazwa">Group / Part</span><span class="st-l">entries</span><span class="st-l">meeting standard</span><span class="st-l">to do</span><span class="st-pas">progress</span></div>')
      + D.grupy.map(grupa).join('') + '</div>'
      + ((D.bledy || []).length ? _L('<div class="ws-blad">Nie wczytano: ', '<div class="ws-blad">Not loaded: ') + D.bledy.map(b => esc(b.plik) + ' (' + esc(b.blad) + ')').join('; ') + '</div>' : '');

    cont.querySelectorAll('details[data-k]').forEach(d => d.addEventListener('toggle', e => {
      e.stopPropagation(); d.open ? otwarte.add(d.dataset.k) : otwarte.delete(d.dataset.k);
    }));
    cont.querySelectorAll('.st-wpis').forEach(b => b.addEventListener('click', e => {
      e.preventDefault();
      if (typeof nawigujDoKomorki === 'function') nawigujDoKomorki(b.dataset.id, b.dataset.tab || undefined);
    }));
  };
})();
