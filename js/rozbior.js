// ROZBIÓR WYRAŻENIA (30.09) — „🔍 Rozbierz”: ostatnią linijkę przykładu czyta od środka na zewnątrz.
// Każdy krok łańcucha (wywołanie, wycinek, indeksowanie tablicami, działanie) jest liczony osobno
// na tych samych danych; obok: co to jest + link do wpisu Leksykonu. Działa dla dowolnego wariantu,
// także takiego, którego nikt wcześniej nie opisał (np.argsort(A[i, j])[::-1][:3]).
(function () {
  const PY = `
def _rozbior(kod):
    import ast, json, io, contextlib
    import numpy as np, pandas as pd
    drzewo = ast.parse(kod)
    if not drzewo.body: return json.dumps({'blad': 'pusty kod'})
    ost = drzewo.body[-1]
    cel = None
    if isinstance(ost, ast.Expr): cel = ost.value
    elif isinstance(ost, ast.Assign): cel = ost.value
    cele = [cel]
    if isinstance(cel, ast.Call) and isinstance(cel.func, ast.Name) and cel.func.id in ('print', 'display') and cel.args:
        cele = [a for a in cel.args if not isinstance(a, ast.Constant)] or cel.args[:1]
    if cel is None: return json.dumps({'blad': 'ostatnia linijka nie jest wyrażeniem'})
    ns = {k: v for k, v in globals().items() if not k.startswith('_')}   # zmienne z komórek uruchomionych wcześniej (np. df z komórki powyżej)
    ns.update({'np': np, 'pd': pd})
    przed = ast.Module(body=drzewo.body[:-1], type_ignores=[])
    with contextlib.redirect_stdout(io.StringIO()):
        exec(compile(przed, '<rozbior>', 'exec'), ns)
    wezly = []
    def odwiedz(w, rodzic_func=False):
        for pole, dziecko in ast.iter_fields(w):
            if isinstance(dziecko, ast.AST):
                odwiedz(dziecko, rodzic_func=(isinstance(w, ast.Call) and pole == 'func'))
            elif isinstance(dziecko, list):
                for d in dziecko:
                    if isinstance(d, ast.AST): odwiedz(d)
        stala = isinstance(w, ast.UnaryOp) and isinstance(w.operand, ast.Constant)
        if isinstance(w, (ast.Call, ast.Subscript, ast.BinOp, ast.Compare, ast.UnaryOp)) and not rodzic_func and not stala:
            wezly.append(w)
    for c in cele: odwiedz(c)
    def opis(w):
        if isinstance(w, ast.Call):
            f = w.func
            nazwa = f.attr if isinstance(f, ast.Attribute) else (f.id if isinstance(f, ast.Name) else '?')
            return 'wywołanie ' + nazwa + '()', nazwa
        if isinstance(w, ast.Subscript):
            s = w.slice
            if isinstance(s, ast.Slice):
                if s.step is not None and ast.unparse(s.step) == '-1' and s.lower is None and s.upper is None: return 'odwrócenie kolejności [::-1]', '[::-1]'
                return 'wycinek (zakres) [' + ast.unparse(s) + ']', '[:]'
            if isinstance(s, ast.Tuple):
                if any(isinstance(e, ast.Slice) for e in s.elts): return 'wycinek 2D [wiersze, kolumny]', '[:, :]'
                return 'indeksowanie tablicami — komórki PARAMI', '[i, j]'
            if isinstance(s, ast.Constant) and isinstance(s.value, str): return 'kolumna po nazwie', '["kol"]'
            return 'wybór po indeksie / masce', '[x]'
        if isinstance(w, ast.BinOp): return 'działanie ' + type(w.op).__name__, None
        if isinstance(w, ast.Compare): return 'porównanie (maska True/False)', None
        return 'działanie', None
    def pokaz(v):
        if isinstance(v, np.ndarray):
            with np.printoptions(precision=3, threshold=12, edgeitems=4, suppress=True):
                return 'tablica ' + str(v.shape) + '\\n' + np.array2string(v)
        if isinstance(v, (pd.DataFrame, pd.Series)):
            return type(v).__name__ + ' ' + str(v.shape) + '\\n' + v.head(6).to_string()[:600]
        if hasattr(v, 'ngroups') and hasattr(v, 'groups'):
            return 'grupy (' + str(v.ngroups) + '): ' + ', '.join(map(str, list(v.groups)[:8])) + '\\n— obiekt GroupBy czeka na funkcję (mean, sum, agg…)'
        r = repr(v)
        return r if len(r) < 300 else r[:300] + ' …'
    kroki, bylo = [], set()
    for w in wezly:
        src = ast.get_source_segment(kod, w) or ast.unparse(w)
        if src in bylo: continue
        bylo.add(src)
        try:
            v = eval(compile(ast.Expression(body=w), '<rozbior>', 'eval'), ns)
            wynik = pokaz(v)
        except Exception as e:
            wynik = type(e).__name__ + ': ' + str(e)
        co, klucz = opis(w)
        kroki.append({'src': src, 'co': co, 'klucz': klucz, 'wynik': wynik})
    if not kroki: return json.dumps({'blad': 'w ostatniej linijce nie ma kroków do rozebrania'})
    return json.dumps({'kroki': kroki})
`;
  let gotowe = null;
  async function python() {
    const p = await (typeof pyodideReadyPromise !== 'undefined' ? pyodideReadyPromise : window.pyodideReadyPromise);
    if (!gotowe) gotowe = p.runPythonAsync(PY);
    await gotowe;
    return p;
  }
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  // stałe linki dla składni (nie funkcji); funkcje szukamy po nazwie w indeksie Leksykonu
  const SKLADNIA = { '[::-1]': 'metoda-indeksowanie-i-wycinanie-slicing-3', '[:]': 'metoda-indeksowanie-i-slicing-tablic-1', '[:, :]': 'metoda-indeksowanie-i-slicing-tablic-1',
                     '[i, j]': 'metoda-np-fancy', '["kol"]': 'metoda-pd-kolumny', '[x]': 'metoda-np-fancy' };
  function wpisDla(klucz) {
    if (!klucz) return null;
    if (SKLADNIA[klucz]) return SKLADNIA[klucz];
    const I = window.INDEKS_WYSZUKIWARKI || [];
    const re = new RegExp('(^|[^A-Za-z0-9_])' + klucz.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^A-Za-z0-9_]|$)');
    const kand = I.filter(w => w.tab === 'leksykon' && re.test(w.tytul || ''));
    kand.sort((a, b) => (a.tytul.indexOf(klucz) - b.tytul.indexOf(klucz)) || (a.tytul.length - b.tytul.length));
    return kand.length ? kand[0].id : null;
  }

  // 3W2 czat 9 cz. 2 (14.11): przycisk TYLKO, gdy jest co rozebrać — ta sama zasada co _rozbior w Pythonie:
  // ostatnia instrukcja NA NAJWYŻSZYM poziomie (nie w pętli / if / def) jest wyrażeniem albo przypisaniem `x = …`,
  // a po zdjęciu print(...) ma co najmniej 2 „doczepione” kroki: )[  ).  ](  ][  ].
  function ostatniaInstrukcja(kod) {
    const linie = String(kod || '').replace(/\r/g, '').split('\n');
    let glebia = 0, start = -1, wNapisie = null;
    linie.forEach((l, i) => {
      if (glebia === 0 && !wNapisie && l.trim() && !l.trim().startsWith('#')) start = i;
      for (let j = 0; j < l.length; j++) {
        const z = l[j];
        if (wNapisie) {
          if (l.startsWith(wNapisie, j)) { j += wNapisie.length - 1; wNapisie = null; }
          else if (z === '\\') j++;
          continue;
        }
        if (z === '#') break;
        if (l.startsWith('"""', j) || l.startsWith("'''", j)) { wNapisie = l.substr(j, 3); j += 2; continue; }
        if (z === '"' || z === "'") { wNapisie = z; continue; }
        if ('([{'.includes(z)) glebia++;
        else if (')]}'.includes(z)) glebia = Math.max(0, glebia - 1);
      }
      if (wNapisie && wNapisie.length === 1) wNapisie = null;   // zwykły napis kończy się w linii
    });
    if (start < 0) return null;
    const pierwsza = linie[start];
    if (/^\s/.test(pierwsza)) return null;                                             // wcięta = wewnątrz pętli / if / def
    if (/^(for|while|if|elif|else|def|class|with|try|except|finally|import|from|return|async|@|assert|del|pass|raise)\b/.test(pierwsza)) return null;
    const tekst = linie.slice(start).filter(l => !l.trim().startsWith('#')).join(' ').trim();
    const przyp = tekst.match(/^[A-Za-z_][\w.]*(\s*,\s*[A-Za-z_][\w.]*)*\s*=(?!=)\s*(.*)$/s);   // x = … (nie +=, nie ==)
    if (/^[A-Za-z_][\w.\[\]"']*\s*(\+|-|\*|\/|%|\/\/|\*\*|&|\||\^|>>|<<|@)=/.test(tekst)) return null;   // x += … (AugAssign)
    return przyp ? przyp[2] : tekst;
  }
  window.rozbiorKrokow = function (kod) {
    const ost = ostatniaInstrukcja(kod);
    if (!ost) return 0;
    const bez = ost.trim().replace(/^(print|display)\(([\s\S]*)\)$/, '$2');
    return (bez.match(/\)\s*[\[.]|\]\s*[\[.(]/g) || []).length;
  };
  window.przyciskRozbior = function (cellId, kod) {
    return window.rozbiorKrokow(kod) >= 2 ? ' <button class="rozbior-btn" data-rozbior="' + esc(cellId) + '" title="rozbierz ostatnią linijkę od środka: wynik każdego kroku">🔍 Rozbierz</button>' : '';
  };

  document.addEventListener('click', async (e) => {
    const b = e.target.closest && e.target.closest('.rozbior-btn');
    if (!b) return;
    const id = b.dataset.rozbior;
    const ed = (typeof editors !== 'undefined') ? editors[id] : null;
    const ph = document.querySelector('[data-editor-for="' + id + '"] .cm-placeholder');
    const kod = ed ? ed.getValue() : (ph ? ph.textContent : '');
    const pasek = b.closest('.cell-toolbar');
    let box = pasek.nextElementSibling;
    if (!box || !box.classList.contains('rozbior-out')) { box = document.createElement('div'); box.className = 'rozbior-out'; pasek.after(box); }
    box.innerHTML = '<div class="rozbior-t">🔍 Czytaj od środka…</div>';
    try {
      const p = await python();
      const r = JSON.parse(p.globals.get('_rozbior')(kod));
      if (r.blad) { box.innerHTML = '<div class="rozbior-t">🔍 ' + esc(r.blad) + '</div>'; return; }
      let h = '<div class="rozbior-t">🔍 Czytaj od środka — każdy krok liczony osobno na tych samych danych</div><table class="rozbior-tab"><tr><th>#</th><th>fragment</th><th>co to jest</th><th>wynik</th></tr>';
      r.kroki.forEach((k, n) => {
        const w = wpisDla(k.klucz);
        const co = w ? '<a class="analiza-xlink" data-id="' + w + '">' + esc(k.co) + '</a>' : esc(k.co);
        h += '<tr><td class="rn">' + (n + 1) + '</td><td><code>' + esc(k.src) + '</code></td><td>' + co + '</td><td><pre>' + esc(k.wynik) + '</pre></td></tr>';
      });
      box.innerHTML = h + '</table>';
    } catch (err) {
      const m = String(err.message || err).trim().split('\n').pop();
      const rada = /NameError/.test(m) ? ' — ten kod korzysta z komórki powyżej: najpierw ją uruchom (▶), potem Rozbierz.' : '';
      box.innerHTML = '<div class="rozbior-t">🔍 Nie udało się rozebrać: ' + esc(m) + esc(rada) + '</div>';
    }
  });
})();
