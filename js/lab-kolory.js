// WSPÓLNA PALETA RYSUNKÓW LABORATORIUM (v90) — jedno źródło kolorów dla: Żywe wzory (zywe-wzory*.js), Matematyka
// (lab-matematyka.js), panele „Co jeśli…” (co-jesli.js), Przewodnik ML / Metryki (ml-przewodnik*.js), Warsztat ML.
// Nazwy = słowa z podpisów pod rysunkami („czerwona kreska” → LAB_KOLORY.czerwony), żeby opis zawsze zgadzał się z rysunkiem.
// Te same wartości jako zmienne CSS: --lab-<nazwa> w css/theme.css (podpisy używają klas .k-<nazwa>).
// Zasady: jeden obiekt na rysunku = jeden kolor (strzałka, jej uchwyt i etykieta); czerwony tylko dla „błąd / odległość /
// ostrzeżenie”, złoty dla „wybrane / wynik”, szary dla tła i elementów pomocniczych. Napisy na kremowym tle: wersje ciemne.
(function (g) {
  const K = {
    czarny: '#23262f', szary: '#6b6558', szaryJasny: '#9a907c', siatka: '#d9cfbb', papier: '#fbf8f1',
    niebieski: '#3d6a8a', zielony: '#3f7a52', czerwony: '#c62f22', pomaranczowy: '#dd7826',
    zloty: '#c9a15a', zlotyCiemny: '#8a6d2f', fioletowy: '#7b4fa0', turkusowy: '#2a7575',
    pomaranczowyTekst: '#b0570f',   // ta sama barwa co pomaranczowy, ciemniejsza — do napisów (kontrast ≥ 4.5:1 na kremowym tle)
  };
  const rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
  // LAB_KOLORY.a('czerwony', .2) → 'rgba(198,47,34,0.2)' (półprzezroczyste tło w kolorze z palety)
  Object.defineProperty(K, 'a', { value: (n, a) => 'rgba(' + rgb(K[n]).join(',') + ',' + a + ')', enumerable: false });
  // kolejne kolory dla grup/serii (kategorie): różne rodziny, bez czerwieni na początku (czerwony = błąd)
  Object.defineProperty(K, 'serie', { value: ['niebieski', 'pomaranczowy', 'zielony', 'fioletowy', 'zloty', 'turkusowy', 'czerwony', 'szary'].map(n => K[n]), enumerable: false });
  // stare odcienie (zapisane w danych paneli „Co jeśli…”, np. 'kolor': '#a8442f') → kolor z palety o tej samej nazwie
  const STARE = { '#a8442f': 'czerwony', 'red': 'czerwony', '#4a7a96': 'niebieski', '#3d6a8a': 'niebieski', '#4f7a5c': 'zielony', '#5f8a4e': 'zielony', 'green': 'zielony', 'blue': 'niebieski',
    '#8a6d2f': 'zlotyCiemny', '#c9a15a': 'zloty', '#b8902f': 'zloty', '#b5652f': 'pomaranczowy', 'orange': 'pomaranczowy', '#8a5a9c': 'fioletowy', '#6b6558': 'szary', '#23262f': 'czarny', '#2a2a26': 'czarny', 'black': 'czarny' };
  Object.defineProperty(K, 'z', { value: c => (typeof c === 'string' && STARE[c.toLowerCase()] ? K[STARE[c.toLowerCase()]] : c), enumerable: false });
  // napis w kolorze z palety: jasne barwy (złoty, pomarańczowy) → ich ciemna wersja, żeby tekst był czytelny na kremowym tle
  Object.defineProperty(K, 'tekst', { value: c => c === K.zloty ? K.zlotyCiemny : c === K.pomaranczowy ? K.pomaranczowyTekst : c === K.szaryJasny ? K.szary : c, enumerable: false });
  g.LAB_KOLORY = K;
  // v90: żaden napis nie wychodzi poza rysunek SVG — przesuń go do środka (zamiast ucinać, np. „…lnia 4,86”).
  // Wspólne dla Żywych wzorów, Matematyki i paneli „Co jeśli…”. Wołać po narysowaniu (SVG musi być w dokumencie).
  g.LAB_RAMKA = function (svg) {
    if (!svg || !svg.querySelectorAll) return;
    const vb = svg.viewBox && svg.viewBox.baseVal, VW = vb && vb.width ? vb.width : svg.clientWidth, VH = vb && vb.height ? vb.height : svg.clientHeight;
    if (!VW) return;
    svg.querySelectorAll('text').forEach(t => {
      if (t.closest('[transform]') || !t.hasAttribute('x')) return;
      let b; try { b = t.getBBox(); } catch (_) { return; } if (!b || !b.width) return;
      const dx = b.x < 2 ? 2 - b.x : (b.x + b.width > VW - 2 ? VW - 2 - b.x - b.width : 0);
      const dy = VH && b.y < 1 ? 1 - b.y : (VH && b.y + b.height > VH - 1 ? VH - 1 - b.y - b.height : 0);
      if (dx) t.setAttribute('x', (parseFloat(t.getAttribute('x')) || 0) + dx);
      if (dy && t.hasAttribute('y')) t.setAttribute('y', (parseFloat(t.getAttribute('y')) || 0) + dy);
    });
  };
})(typeof window !== 'undefined' ? window : globalThis);
