// Wersja dla innych (window.DLA_INNYCH, data/wersja.js): ukrywa części tylko dla Marcina (window.UKRYTE_DLA_INNYCH).
// Ładowany PO data/manifest.js + data/index-wyszukiwarki.js, PRZED js/loader.js i js/app.js.
// Co robi: usuwa ukryte hasła ze spisu (MANIFEST), z indeksu wyszukiwarki i z wektorów wyszukiwarki
// semantycznej (EMBEDDINGI — wczytywane później), a linki do nich w innych hasłach zamienia na zwykły tekst.
(function () {
  if (!window.DLA_INNYCH) return;
  const U = window.UKRYTE_DLA_INNYCH || {};
  const pliki = new Set(U.pliki || []);
  const ids = new Set(U.id || []);
  const M = window.MANIFEST;
  if (M && Array.isArray(M.pliki)) {
    M.pliki.forEach(p => { if (pliki.has(p.plik)) (p.komorki || []).forEach(k => k && k.id && ids.add(k.id)); });
    M.pliki = M.pliki.filter(p => !pliki.has(p.plik));
    M.ukryte = M.ukryte || [];
    M.pliki.forEach(p => {
      p.komorki = (p.komorki || []).filter(k => {
        if (!k || !ids.has(k.id)) return true;
        M.ukryte.push((k.tab || '') + '||' + k.id);   // pełna komórka z pliku też nie wejdzie (app.js: _ukryteCELLS)
        return false;
      });
    });
  }
  window.UKRYTE_ID = ids;
  const filtr = arr => Array.isArray(arr) ? arr.filter(x => !(x && ids.has(x.id))) : arr;
  if (Array.isArray(window.INDEKS_WYSZUKIWARKI)) window.INDEKS_WYSZUKIWARKI = filtr(window.INDEKS_WYSZUKIWARKI);
  // EMBEDDINGI przychodzą później (leniwie) — filtrujemy w chwili przypisania.
  let _emb = window.EMBEDDINGI;
  try {
    Object.defineProperty(window, 'EMBEDDINGI', {
      configurable: true,
      get() { return _emb; },
      set(v) { if (v && Array.isArray(v.items)) { v.items = filtr(v.items); v.liczba = v.items.length; } _emb = v; }
    });
    if (_emb) window.EMBEDDINGI = _emb;
  } catch (e) {}
  // Linki do ukrytych haseł → zwykły tekst; „Dalej:” → znika.
  if (ids.size) {
    const sel = [...ids].map(i => '[data-id="' + i.replace(/"/g, '') + '"]');
    const css = sel.map(s => 'a.analiza-xlink' + s).join(',') + '{pointer-events:none;cursor:text;color:inherit;border:0;text-decoration:none;background:none}'
      + sel.map(s => '.metoda-dalej a' + s).join(',') + '{display:none}';
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  }
})();
