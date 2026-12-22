// „🔗 ZOBACZ TEŻ” przy KAŻDYM haśle Słownika pojęć (2.10).
// Po rozwinięciu liczy podobieństwo znaczeniowe hasła do wpisów Leksykonu i Trików z tych samych wektorów, co Szukaj semantyczny
// (data/embeddingi.js). Gdy wektorów brak (inny komputer) — zapasowa lista z data/zobacz-tez.js (dopasowanie po słowach).
(function () {
  let emb = null;
  function laduj() {
    if (emb) return emb;
    emb = new Promise(res => {
      if (window.EMBEDDINGI && window.EMBEDDINGI.items) return res(window.EMBEDDINGI);
      const s = document.createElement('script');
      s.src = 'data/embeddingi.js' + (window.BUILD_V ? '?v=' + window.BUILD_V : '');
      s.onload = () => res(window.EMBEDDINGI && window.EMBEDDINGI.items ? window.EMBEDDINGI : null);
      s.onerror = () => res(null);
      document.head.appendChild(s);
    });
    return emb;
  }
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  // EN (runda 16): tytuły z EN_INDEKS.tytuly (nazwa / title z nakładek), rodzaj i stopki po angielsku; klasa CSS z polskiej nazwy
  const EN = () => !!(window.JEZYK && window.JEZYK.en);
  const _L = (pl, en) => EN() ? en : pl;
  const RODZAJ_EN = { Leksykon: 'Lexicon', Drzewko: 'Decision tree', Trik: 'Trick' };
  const tyt = (id, t) => { if (!EN()) return t; const x = ((window.EN_INDEKS || {}).tytuly || {})[id] || {}; return x.nazwa || x.title || t; };
  const linia = (id, t, rodzaj, proc) => '<li><span class="zt-rodzaj zt-' + rodzaj.toLowerCase() + '">' + _L(rodzaj, RODZAJ_EN[rodzaj] || rodzaj) + '</span> <a class="analiza-xlink" data-id="' + id + '">' + esc(tyt(id, t)) + '</a>' + (proc ? ' <span class="zt-proc">' + proc + '%</span>' : '') + '</li>';

  async function wypelnij(box) {
    const lista = box.querySelector('.zt-lista');
    if (lista.dataset.gotowe) return;
    lista.dataset.gotowe = '1';
    const id = box.dataset.zt;
    const juz = new Set(Array.from(box.closest('.koncept').querySelectorAll('.koncept-intro [data-id]')).map(a => a.dataset.id));
    const E = await laduj();
    const ja = E && E.items.find(it => it.tab === 'kompendium' && it.id === id);
    if (ja) {
      const v = ja.vec, wyn = [];
      E.items.forEach(it => {
        if (it.id === id || juz.has(it.id)) return;
        const lex = it.tab === 'leksykon' && it.id.startsWith('metoda-');
        const trik = /^drzewko-/.test(it.id) || (it.tab === 'kompendium' && /^trik-/.test(it.id));   // 3g-T: drzewka są w Leksykonie
        if (!lex && !trik) return;
        let s = 0; for (let i = 0; i < v.length; i++) s += v[i] * it.vec[i];
        wyn.push([s, it, lex ? 'Leksykon' : (it.id.startsWith('drzewko-') ? 'Drzewko' : 'Trik')]);
      });
      wyn.sort((a, b) => b[0] - a[0]);
      const L = wyn.filter(w => w[2] === 'Leksykon').slice(0, 6), T = wyn.filter(w => w[2] !== 'Leksykon').slice(0, 3);
      lista.innerHTML = '<ul>' + L.concat(T).map(([s, it, r]) => linia(it.id, it.tytul || it.id, r, Math.round(s * 100))).join('') + '</ul><div class="zt-zrodlo">' + _L('dobrane wg znaczenia (te same wektory co Szukaj semantyczny)', 'chosen by meaning (the same vectors as the semantic Search)') + '</div>';
      return;
    }
    const zap = (window.ZOBACZ || {})[id] || [];
    lista.innerHTML = zap.length
      ? '<ul>' + zap.map(z => linia(z[0], z[1], z[2])).join('') + '</ul><div class="zt-zrodlo">' + _L('dopasowanie po słowach (brak wektorów — po START przeliczą się dokładniejsze)', 'matched by words (no vectors — more accurate ones are computed after START)') + '</div>'
      : '<div class="zt-zrodlo">' + _L('brak powiązań', 'no links') + '</div>';
  }
  document.addEventListener('toggle', e => {
    const d = e.target;
    if (d.classList && d.classList.contains('zobacz-tez') && d.open) wypelnij(d);
  }, true);
})();
