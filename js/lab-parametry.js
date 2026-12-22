// LABORATORIUM → 🎚 PARAMETRY I ATRYBUTY (19.10) — jeden parametr, WSZYSTKIE jego wartości obok siebie, na Twoich danych.
//   Pasek grup: Wspólne · Statystyka · Losowość · Modele · Atrybuty → parametr na całą szerokość.
//   Każdy wariant to osobny, krótki kod (widać go w karcie) liczony prawdziwym Pythonem (Pyodide, ten sam silnik co Piaskownica:
//   LabPiaskownica.silnik.uruchomPy) — każdy na świeżej kopii danych. Treść „co to / kiedy który / pułapka” — z js/lab-parametry-dane.js
//   (AUTOGENEROWANE z _radar/parametry_opisy.py, to samo źródło co Słownik parametrów). Hash: #laboratorium/parametry[/<klucz>].
//   Słownik parametrów ma przy tych hasłach przycisk „🔬 Porównaj na żywo” (.lab-otworz-par), Piaskownica/Warsztat przy „⇄ porównaj”
//   link „więcej o parametrze” (LabParametry.link).
(function () {
  'use strict';
  const esc = s => String(s === undefined || s === null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const Q = s => JSON.stringify(String(s));
  // EN (runda 10): napisy przez słownik data/en/ui-lab-parametry.js (dokładne klucze), po polsku bez zmian.
  //   _T — opisy z lab-parametry-dane.js, etykiety kart, grupy; _F — szablon z {0}; _kodEN — napisy w kodzie kart (KOD_EN).
  const _EN = () => !!(window.JEZYK && window.JEZYK.en);
  const _T = s => _EN() ? window.JEZYK.T(s, true) : s;
  const _F = (t, ...a) => _T(t).replace(/\{(\d)\}/g, (m, i) => a[+i]);
  const KOD_EN = [['"zwróciło:"', '"returned:"'], ['"df ma nadal:"', '"df still has:"'], ['"df ma teraz:"', '"df now has:"'], ['"df to teraz:"', '"df is now:"'],
    ['"dzielone przez"', '"divided by"'], ['"ile w kubełkach:"', '"count per bin:"'], ['"granice:"', '"edges:"'], ['"liści:"', '"leaves:"'], ['"wektorów nośnych:"', '"support vectors:"'], ['suma |wag| =', 'sum |weights| ='],
    ['"udział klas — cały y: "', '"class shares — whole y:"'], ['"udział klas — trening:"', '"class shares — train:  "'], ['"udział klas — test:   "', '"class shares — test:   "'],
    ['"wierszy:"', '"rows:"'], ['"· kolumn:"', '"· columns:"'], ['"tyle wag, ile cech:"', '"as many weights as features:"'],
    ['"predict_proba (1. wiersz testu):"', '"predict_proba (1st test row):"'], ['suma = {', 'sum = {'], ['niezerowych: {', 'non-zero: {'], ['} z {imp.size}', '} of {imp.size}'],
    ['"top 3 cechy (nr):"', '"top 3 features (no.):"'], ['f"trening {', 'f"train {'], ['f"R² trening {', 'f"R² train {']];
  const KOD_NAZWY_EN = [[/\bwynik\b/g, 'result'], [/\boceny\b/g, 'grades']];
  const _kodEN = kod => { KOD_EN.forEach(([a, b]) => { kod = kod.split(a).join(b); }); KOD_NAZWY_EN.forEach(([a, b]) => { kod = kod.replace(a, b); }); return kod; };

  // ---------- dane ----------
  const PRZ_CSV = 'klient,miasto,sty,lut,mar\nAnia,Kraków,120,135,\nBartek,Gdańsk,80,,95\nAnia,Kraków,120,135,\nCelina,Kraków,,,\nDarek,Gdańsk,150,160,170\nAnia,Gdańsk,90,100,110';
  const PRZ_LISTA = '2, 3, 3, 4, 5, 5, 5, 6, 7, 8, 9, 12, 15, 21';
  const ZBIORY = { breast_cancer: 'load_breast_cancer', wine: 'load_wine', iris: 'load_iris', diabetes: 'load_diabetes' };
  const stan = { csv: PRZ_CSV, lista: PRZ_LISTA, klas: 'breast_cancer' };
  // proste rozpoznanie kolumn (tylko do wyboru nazw w kodzie; liczy Python)
  function kolumny(csv) {
    const L = String(csv).trim().split(/\r?\n/).filter(l => l.trim()), nag = (L[0] || '').split(',').map(s => s.trim());
    const wiersze = L.slice(1).map(l => l.split(','));
    const liczb = nag.map((_, j) => wiersze.every(r => r[j] === undefined || r[j].trim() === '' || !isNaN(+r[j])) && wiersze.some(r => r[j] && r[j].trim() !== ''));
    return { nag, num: nag.filter((_, j) => liczb[j]), txt: nag.filter((_, j) => !liczb[j]) };
  }
  const kodTabeli = () => 'import io\nimport pandas as pd\n\ndf = pd.read_csv(io.StringIO("""' + stan.csv.replace(/"""/g, '"').trim() + '"""))';
  const kodListy = () => 'import numpy as np\nimport pandas as pd\n\nx = np.array([' + stan.lista.split(',').map(s => s.trim()).filter(s => s !== '' && !isNaN(+s)).join(', ') + '])';
  const kodKlas = (podzial) => 'import numpy as np\nfrom sklearn.datasets import ' + ZBIORY[stan.klas] + '\nfrom sklearn.model_selection import train_test_split\n\nX, y = ' + ZBIORY[stan.klas] + '(return_X_y=True)'
    + (podzial ? '\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)' : '');
  const kodRegr = () => 'import numpy as np\nfrom sklearn.datasets import load_diabetes\nfrom sklearn.model_selection import train_test_split\n\nX, y = load_diabetes(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)';
  const DANE = { tabela: kodTabeli, lista: kodListy, klas: () => kodKlas(true), klas0: () => kodKlas(false), regr: kodRegr };
  const wynikTT = 'print(f"trening {model.score(X_train, y_train):.3f} · test {model.score(X_test, y_test):.3f}")';

  // ---------- parametry ----------
  // dane: tabela | lista | klas (z podziałem) | klas0 (bez podziału) | regr;  war(K) → [{et, kod}] (K = kolumny tabeli)
  const PAR = {
    axis: { g: 'Wspólne', f: 'df.mean(axis=…)', dane: 'tabela', sp: 'sp-axis',
      war: K => ['0', '1'].map(v => ({ et: 'axis=' + v, kod: 'print(df.mean(axis=' + v + ', numeric_only=True).round(1))' })) },
    how: { g: 'Wspólne', f: 'df.dropna(how=…)', dane: 'tabela', sp: 'sp-how',
      war: K => ['"any"', '"all"'].map(v => ({ et: 'how=' + v, kod: 'print(df.dropna(how=' + v + '))' })).concat([{ et: 'how="all" tylko w kolumnach liczb', kod: 'print(df.dropna(how="all", subset=' + JSON.stringify(K.num) + '))' }]) },
    subset: { g: 'Wspólne', f: 'df.drop_duplicates(subset=…)', dane: 'tabela', sp: 'sp-subset',
      war: K => [{ et: 'bez subset (wszystkie kolumny)', kod: 'print(df.drop_duplicates())' }].concat(K.txt.slice(0, 2).map(c => ({ et: 'subset=["' + c + '"]', kod: 'print(df.drop_duplicates(subset=["' + c + '"]))' })), K.txt.length > 1 ? [{ et: 'subset=' + JSON.stringify(K.txt.slice(0, 2)).replace(/,/g, ', '), kod: 'print(df.drop_duplicates(subset=' + JSON.stringify(K.txt.slice(0, 2)).replace(/,/g, ', ') + '))' }] : []) },
    keep: { g: 'Wspólne', f: 'df.drop_duplicates(keep=…)', dane: 'tabela', sp: 'sp-keep',
      war: K => ['"first"', '"last"', 'False'].map(v => ({ et: 'keep=' + v + ' (subset=["' + (K.txt[0] || K.nag[0]) + '"])', kod: 'print(df.drop_duplicates(subset=["' + (K.txt[0] || K.nag[0]) + '"], keep=' + v + '))' })) },
    inplace: { g: 'Wspólne', f: 'df.dropna(inplace=…)', dane: 'tabela', sp: 'sp-inplace',
      war: K => [{ et: 'inplace=False (domyślnie)', kod: 'wynik = df.dropna()\nprint("zwróciło:", type(wynik).__name__, wynik.shape)\nprint("df ma nadal:", df.shape)' },
        { et: 'inplace=True', kod: 'wynik = df.dropna(inplace=True)\nprint("zwróciło:", wynik)\nprint("df ma teraz:", df.shape)' },
        { et: 'pułapka: przypisanie + inplace=True', kod: 'df = df.dropna(inplace=True)\nprint("df to teraz:", df)' }] },
    ascending: { g: 'Wspólne', f: 'df.sort_values(…, ascending=…)', dane: 'tabela', sp: 'sp-ascending',
      war: K => { const n = K.num[0] || K.nag[0], t = K.txt[0] || K.nag[0];
        return [{ et: 'ascending=True', kod: 'print(df.sort_values("' + n + '", ascending=True))' }, { et: 'ascending=False', kod: 'print(df.sort_values("' + n + '", ascending=False))' },
          { et: 'ascending=[True, False]', kod: 'print(df.sort_values(["' + t + '", "' + n + '"], ascending=[True, False]))' }]; } },
    ddof: { g: 'Statystyka', f: 'np.std(x, ddof=…) · Series.std(ddof=…)', dane: 'lista', sp: 'sp-ddof',
      war: () => ['0', '1'].map(v => ({ et: 'ddof=' + v, kod: 'print(f"np.std:       {np.std(x, ddof=' + v + '):.3f}")\nprint(f"Series.std:   {pd.Series(x).std(ddof=' + v + '):.3f}")\nprint("dzielone przez", len(x) - ' + v + ')' })).concat([{ et: 'bez ddof (domyślne)', kod: 'print(f"np.std(x)          = {np.std(x):.3f}   (ddof=0)")\nprint(f"pd.Series(x).std() = {pd.Series(x).std():.3f}   (ddof=1)")' }]) },
    bins: { g: 'Statystyka', f: 'np.histogram(x, bins=…)', dane: 'lista', sp: 'sp-bins',
      war: () => ['3', '5', '10', '"auto"'].map(v => ({ et: 'bins=' + v, kod: 'ile, granice = np.histogram(x, bins=' + v + ')\nprint("ile w kubełkach:", ile.tolist())\nprint("granice:", granice.round(1).tolist())' })) },
    q: { g: 'Statystyka', f: 'pd.qcut(x, q=…)', dane: 'lista', sp: 'sp-q',
      war: () => ['2', '4', '[0, 0.5, 0.9, 1]'].map(v => ({ et: 'q=' + v, kod: 'print(pd.qcut(pd.Series(x), q=' + v + ').value_counts(sort=False))' })).concat([{ et: 'q=10 (decyle)', kod: 'print(pd.qcut(pd.Series(x), q=10).value_counts(sort=False))' },
        { et: 'q=4 na danych z powtórzeniami', kod: 'oceny = pd.Series([3, 3, 3, 3, 3, 4, 5])\nprint(pd.qcut(oceny, q=4).value_counts(sort=False))' },
        { et: 'to samo + duplicates="drop"', kod: 'oceny = pd.Series([3, 3, 3, 3, 3, 4, 5])\nprint(pd.qcut(oceny, q=4, duplicates="drop").value_counts(sort=False))' }]) },
    random_state: { g: 'Losowość', f: 'train_test_split(…, random_state=…)', dane: 'klas0', sp: 'sp-random-state',
      war: () => [['None', 'None — 1. uruchomienie'], ['None', 'None — 2. uruchomienie'], ['0', '0 — 1. uruchomienie'], ['0', '0 — 2. uruchomienie'], ['42', '42']].map(([v, et]) => ({ et: 'random_state=' + et,
        kod: 'from sklearn.tree import DecisionTreeClassifier\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=' + v + ')\nmodel = DecisionTreeClassifier(random_state=0).fit(X_tr, y_tr)\nprint("y_te[:10]:", y_te[:10].tolist())\nprint(f"test {model.score(X_te, y_te):.3f}")' })) },
    max_depth: { g: 'Modele', f: 'DecisionTreeClassifier(max_depth=…)', dane: 'klas', sp: 'sp-max-depth',
      war: () => ['1', '2', '3', '5', 'None'].map(v => ({ et: 'max_depth=' + v, kod: 'from sklearn.tree import DecisionTreeClassifier\nmodel = DecisionTreeClassifier(max_depth=' + v + ', random_state=0).fit(X_train, y_train)\n' + wynikTT + '\nprint("liści:", model.get_n_leaves())' })) },
    alpha: { g: 'Modele', f: 'Ridge(alpha=…)', dane: 'regr', sp: 'sp-alpha',
      war: () => ['0.001', '0.1', '1', '10', '100'].map(v => ({ et: 'alpha=' + v, kod: 'from sklearn.linear_model import Ridge\nmodel = Ridge(alpha=' + v + ').fit(X_train, y_train)\nprint(f"R² trening {model.score(X_train, y_train):.3f} · test {model.score(X_test, y_test):.3f}")\nprint(f"suma |wag| = {np.abs(model.coef_).sum():.0f}")' })) },
    // C9 (20.12): w LogisticRegression od sklearn 1.10 C jest wycofywane (siłę kary ustawia alpha) — C pokazujemy na SVC
    C: { g: 'Modele', f: 'SVC(C=…)', dane: 'klas', sp: 'sp-c',
      war: () => ['0.01', '0.1', '1', '100'].map(v => ({ et: 'C=' + v, kod: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC\nmodel = make_pipeline(StandardScaler(), SVC(C=' + v + ')).fit(X_train, y_train)\n' + wynikTT + '\nprint("wektorów nośnych:", model[-1].n_support_.sum())' })) },
    n_neighbors: { g: 'Modele', f: 'KNeighborsClassifier(n_neighbors=…)', dane: 'klas', sp: 'sp-n-neighbors',
      war: () => ['1', '5', '15', '51'].map(v => ({ et: 'n_neighbors=' + v, kod: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\nmodel = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=' + v + ')).fit(X_train, y_train)\n' + wynikTT })) },
    learning_rate: { g: 'Modele', f: 'GradientBoostingClassifier(learning_rate=…)', dane: 'klas', sp: 'sp-learning-rate',
      war: () => ['0.01', '0.1', '0.5', '1.0'].map(v => ({ et: 'learning_rate=' + v, kod: 'from sklearn.ensemble import GradientBoostingClassifier\nmodel = GradientBoostingClassifier(learning_rate=' + v + ', n_estimators=50, max_depth=2, random_state=0).fit(X_train, y_train)\n' + wynikTT })) },
    stratify: { g: 'Modele', f: 'train_test_split(…, stratify=…)', dane: 'klas0', sp: 'sp-stratify',
      war: () => ['None', 'y'].map(v => ({ et: 'stratify=' + v, kod: 'X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=1, stratify=' + v + ')\nprint("udział klas — cały y: ", (np.bincount(y) / len(y)).round(3).tolist())\nprint("udział klas — trening:", (np.bincount(y_tr) / len(y_tr)).round(3).tolist())\nprint("udział klas — test:   ", (np.bincount(y_te) / len(y_te)).round(3).tolist())' })) },
    atrybuty_tabeli: { g: 'Atrybuty', n: 'shape · dtypes · columns · index', f: 'df.shape, df.dtypes, df.columns, df.index', dane: 'tabela', sp: 'sa-shape', atr: true,
      war: () => [{ et: 'df.shape', kod: 'print(df.shape)\nprint("wierszy:", df.shape[0], "· kolumn:", df.shape[1])' }, { et: 'df.dtypes', kod: 'print(df.dtypes)' }, { et: 'df.columns', kod: 'print(df.columns)\nprint(df.columns.tolist())' },
        { et: 'df.index', kod: 'print(df.index)' }, { et: 'pułapka: df.shape()', kod: 'print(df.shape())' }] },
    coef_: { g: 'Atrybuty', n: 'coef_ (po fit)', f: 'LinearRegression().coef_', dane: 'regr', sp: 'sa-coef', atr: true,
      war: () => [{ et: 'PRZED fit', kod: 'from sklearn.linear_model import LinearRegression\nmodel = LinearRegression()\nprint(model.coef_)' }, { et: 'po fit', kod: 'from sklearn.linear_model import LinearRegression\nmodel = LinearRegression().fit(X_train, y_train)\nprint(model.coef_.round(1))\nprint("tyle wag, ile cech:", model.coef_.shape)' }] },
    intercept_: { g: 'Atrybuty', n: 'intercept_ (po fit)', f: 'LinearRegression().intercept_', dane: 'regr', sp: 'sa-intercept', atr: true,
      war: () => [{ et: 'PRZED fit', kod: 'from sklearn.linear_model import LinearRegression\nmodel = LinearRegression()\nprint(model.intercept_)' }, { et: 'po fit', kod: 'from sklearn.linear_model import LinearRegression\nmodel = LinearRegression().fit(X_train, y_train)\nprint(f"{model.intercept_:.2f}")' },
        { et: 'po fit, fit_intercept=False', kod: 'from sklearn.linear_model import LinearRegression\nmodel = LinearRegression(fit_intercept=False).fit(X_train, y_train)\nprint(model.intercept_)\nprint(f"R² test {model.score(X_test, y_test):.3f}")' }] },
    classes_: { g: 'Atrybuty', n: 'classes_ (po fit)', f: 'LogisticRegression().classes_', dane: 'klas', sp: 'sa-classes', atr: true,
      war: () => [{ et: 'PRZED fit', kod: 'from sklearn.linear_model import LogisticRegression\nmodel = LogisticRegression(max_iter=5000)\nprint(model.classes_)' },
        { et: 'po fit', kod: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nmodel = make_pipeline(StandardScaler(), LogisticRegression(max_iter=5000)).fit(X_train, y_train)\nprint("classes_:", model.classes_)\nprint("predict_proba (1. wiersz testu):", model.predict_proba(X_test[:1]).round(3))' }] },
    feature_importances_: { g: 'Atrybuty', n: 'feature_importances_ (po fit)', f: 'DecisionTreeClassifier().feature_importances_', dane: 'klas', sp: 'sa-feature-importances', atr: true,
      war: () => [{ et: 'PRZED fit', kod: 'from sklearn.tree import DecisionTreeClassifier\nmodel = DecisionTreeClassifier(max_depth=3, random_state=0)\nprint(model.feature_importances_)' },
        { et: 'po fit', kod: 'from sklearn.tree import DecisionTreeClassifier\nmodel = DecisionTreeClassifier(max_depth=3, random_state=0).fit(X_train, y_train)\nimp = model.feature_importances_\nprint(f"suma = {imp.sum():.3f}, niezerowych: {(imp > 0).sum()} z {imp.size}")\ntop = np.argsort(imp)[::-1][:3]\nprint("top 3 cechy (nr):", top.tolist(), "→", imp[top].round(3).tolist())' }] },
  };
  const GRUPY = ['Wspólne', 'Statystyka', 'Losowość', 'Modele', 'Atrybuty'];
  const nazwa = k => _T((PAR[k] && PAR[k].n) || k);
  let wybrany = null;
  const OP = () => window.LAB_PARAMETRY_OPISY || {};

  // ---------- skrypt: każdy wariant osobno, na świeżych danych ----------
  function warianty(k) { const P = PAR[k]; return P.war(kolumny(stan.csv)).map(w => _EN() ? { et: w.et, kod: _kodEN(w.kod) } : w); }
  function skrypt(k) {
    const P = PAR[k], dane = DANE[P.dane](), W = warianty(k);
    return ['# _LAB_PIASKOWNICA · _LAB_PARAMETRY — każdy wariant liczony osobno, na świeżej kopii danych, dokładnie tym kodem, który widać',
      'import json as _lj, io as _lio, contextlib as _lcl, warnings as _lw',
      '_dane = ' + Q(dane), '_wyn = []',
      'for _kod in ' + JSON.stringify(W.map(w => w.kod)) + ':',
      '    _buf = _lio.StringIO(); _bl = None',
      '    with _lw.catch_warnings(record=True) as _ost:',
      '        _lw.simplefilter("always")',
      '        try:',
      '            with _lcl.redirect_stdout(_buf):',
      '                exec(compile(_dane + "\\n" + _kod, "<wariant>", "exec"), {"__name__": "__lab__"})',
      '        except Exception as _e:',
      '            _bl = type(_e).__name__ + ": " + str(_e)',
      '    _wyn.append({"wydruk": _buf.getvalue(), "blad": _bl, "ostrz": list(dict.fromkeys(type(_x.message).__name__ + ": " + str(_x.message).split("\\n")[0] for _x in _ost if not issubclass(_x.category, DeprecationWarning)))[:3]})',
      '_lj.dumps(_wyn)'].join('\n');
  }

  // ---------- widok ----------
  let root = null, sekw = 0; const pamiec = {};
  function widok(w) {
    root = w;
    if (wybrany) try { history.replaceState(null, '', '#laboratorium/parametry/' + wybrany); } catch (_) { }
    const op = wybrany && OP()[wybrany];
    w.innerHTML = '<h1 class="lab-h1">Parametry i atrybuty</h1>'
      + '<p class="lab-pod">Jeden parametr — wszystkie jego typowe wartości obok siebie, policzone prawdziwym Pythonem na tych samych danych (możesz wkleić własne). Opisy są te same co w Słowniku parametrów.</p>'
      + '<div class="lab-menu" id="par-menu">' + GRUPY.map(g => '<div class="lab-m' + (wybrany && PAR[wybrany].g === g ? ' wybr' : '') + '"><button type="button" class="lab-m-btn" aria-haspopup="true">' + esc(_T(g)) + ' ▾</button><div class="lab-rozw">'
        + Object.keys(PAR).filter(k => PAR[k].g === g).map(k => '<button type="button" class="lab-poz-m' + (k === wybrany ? ' akt' : '') + '" data-par-otworz="' + esc(k) + '"><code>' + esc(nazwa(k)) + '</code><small>' + esc(PAR[k].f) + '</small></button>').join('')
        + '</div></div>').join('') + '</div><div id="par-miejsce"></div>';
    const m = w.querySelector('#par-miejsce');
    if (!wybrany) {
      m.innerHTML = '<div class="lab-karta lab-start"><div class="lab-etyk">WYBIERZ PARAMETR</div><div class="zw-kafle">'
        + Object.keys(PAR).map(k => '<button type="button" class="zw-kafel" data-par-otworz="' + esc(k) + '"><b><code>' + esc(nazwa(k)) + '</code></b><span>' + esc(_T(PAR[k].g)) + ' · ' + esc(PAR[k].f) + '</span><i>' + esc(_T((OP()[k] || {}).co || ((OP()[k] || {}).atrybuty || [{}])[0].co || '').slice(0, 120)) + '</i></button>').join('')
        + '</div></div>';
    } else rysujParametr(m);
    if (window.Laboratorium) window.Laboratorium.podepnijMenu(w.querySelector('#par-menu'));
    w.querySelectorAll('[data-par-otworz]').forEach(b => b.addEventListener('click', () => { ustaw(b.dataset.parOtworz); try { history.replaceState(null, '', '#laboratorium/parametry/' + wybrany); } catch (_) { } widok(w); window.scrollTo(0, 0); }));
  }

  function htmlOpisu(k) {
    const o = OP()[k] || {}, P = PAR[k];
    if (o.atrybuty) return o.atrybuty.map(a => '<p><code>' + esc(_T(a.n)) + '</code> — ' + esc(_T(a.co)) + ' <span class="par-meta">' + esc(_T('dostępny:')) + ' ' + esc(_T(a.kiedy)) + ' · ' + esc(_T('ma go:')) + ' ' + esc(_T(a.ma)) + '</span></p>' + (a.pulapka ? '<p class="par-pul">⚠️ <b>Pułapka:</b> ' + esc(_T(a.pulapka)) + '</p>' : '')).join('');
    return '<p>' + esc(_T(o.co || '')) + '</p>' + (o.tabela && o.tabela.length ? '<div class="lab-etyk">KIEDY KTÓRY</div><ul class="par-kiedy">' + o.tabela.map(r => '<li><code>' + esc(_T(r[0])) + '</code> → ' + esc(_T(r[1])) + (r[2] ? ' <i>(' + esc(_T(r[2])) + ')</i>' : '') + '</li>').join('') + '</ul>' : '')
      + (o.pulapka ? '<p class="par-pul">⚠️ <b>Pułapka:</b> ' + esc(_T(o.pulapka)) + '</p>' : '');
  }
  function htmlDanych(k) {
    const d = PAR[k].dane;
    if (d === 'tabela') return '<textarea id="par-csv" class="par-dane" spellcheck="false" aria-label="dane CSV">' + esc(stan.csv) + '</textarea>';
    if (d === 'lista') return '<input type="text" id="par-lista" class="par-dane" aria-label="lista liczb" value="' + esc(stan.lista) + '">';
    if (d === 'regr') return '<p class="lab-leg">Zbiór <code>load_diabetes</code> (regresja: postęp choroby, 442 pacjentów, 10 cech), podział 75/25, <code>random_state=42</code>.</p>';
    return '<label class="par-sel">zbiór: <select id="par-zbior">' + ['breast_cancer', 'wine', 'iris'].map(z => '<option value="' + z + '"' + (z === stan.klas ? ' selected' : '') + '>' + z + '</option>').join('') + '</select></label>'
      + '<span class="lab-leg"> ' + (d === 'klas' ? 'podział 75/25 ze <code>stratify=y</code>, <code>random_state=42</code> — ten sam dla każdej wartości' : 'X, y bez podziału — podział robi każdy wariant') + '</span>';
  }
  function rysujParametr(m) {
    const k = wybrany, P = PAR[k];
    m.innerHTML = '<div class="lab-karta"><div class="par-nag"><div><div class="lab-etyk">' + esc(_T(P.g).toUpperCase()) + ' · ' + esc(P.f) + '</div><h2 class="par-h"><code>' + esc(nazwa(k)) + '</code></h2></div>'
      + '<a class="analiza-xlink par-sl" data-id="' + esc(P.sp) + '">📖 hasło w Słowniku parametrów →</a></div>' + htmlOpisu(k) + '</div>'
      + '<div class="lab-karta"><div class="lab-etyk">TWOJE DANE</div>' + htmlDanych(k)
      + '<div class="pz-btns">' + (P.dane === 'tabela' || P.dane === 'lista' ? '<button type="button" class="pz-btn" id="par-prz">↺ przykład</button>' : '') + '<button type="button" class="pz-btn" id="par-licz">▶ przelicz</button><span class="pz-info" id="par-info"></span></div>'
      + '<details class="par-kod-dane"><summary>kod danych (wspólny dla wszystkich wariantów)</summary><pre class="par-pre">' + esc(DANE[P.dane]()) + '</pre></details></div>'
      + '<div class="lab-karta"><div class="lab-etyk">' + (P.atr ? 'PRZED I PO — OBOK SIEBIE' : 'WSZYSTKIE WARTOŚCI OBOK SIEBIE') + ' (liczy Python)</div><div class="par-siatka" id="par-siatka"></div>'
      + '<p class="lab-leg">Każda karta to osobne uruchomienie: kod danych + kod z karty. Czerwone = błąd Pythona (też czegoś uczy), żółte = ostrzeżenie.</p></div>';
    const zm = () => { const t = m.querySelector('#par-csv'), l = m.querySelector('#par-lista'), z = m.querySelector('#par-zbior'); if (t) stan.csv = t.value; if (l) stan.lista = l.value; if (z) stan.klas = z.value; rysujParametr(m); };
    const prz = m.querySelector('#par-prz'); if (prz) prz.addEventListener('click', () => { if (P.dane === 'tabela') stan.csv = PRZ_CSV; else stan.lista = PRZ_LISTA; rysujParametr(m); });
    m.querySelector('#par-licz').addEventListener('click', zm);
    const z = m.querySelector('#par-zbior'); if (z) z.addEventListener('change', zm);
    licz(m);
  }

  function karty(m, W, R) {
    const s = m.querySelector('#par-siatka'); if (!s) return;
    s.innerHTML = W.map((w, i) => { const r = R && R[i];
      return '<div class="par-karta' + (r && r.blad ? ' blad' : '') + '"><div class="par-et"><code>' + esc(_T(w.et)) + '</code></div>'
        + (r ? (r.wydruk ? '<pre class="par-pre par-out">' + esc(r.wydruk.replace(/\s+$/, '')) + '</pre>' : '') + (r.blad ? '<pre class="par-pre par-err">' + esc(r.blad) + '</pre>' : '') + (r.ostrz || []).map(o => '<p class="par-ost">⚠ ' + esc(o) + '</p>').join('')
          : '<p class="lab-leg">liczę…</p>') + '<details class="par-kod-d"><summary>kod tej karty</summary><pre class="par-pre par-kod">' + esc(w.kod) + '</pre></details></div>'; }).join('');
  }
  async function licz(m) {
    const k = wybrany, W = warianty(k), kod = skrypt(k), nr = ++sekw, info = m.querySelector('#par-info');
    if (pamiec[kod]) { karty(m, W, pamiec[kod]); if (info) info.textContent = '✓ policzone'; return; }
    karty(m, W, null); if (info) info.textContent = _F('Python liczy {0} wariant(y)… (pierwsze uruchomienie Pythona może potrwać)', W.length);
    try {
      const S = window.LabPiaskownica && window.LabPiaskownica.silnik; if (!S) throw new Error(_T('brak silnika Piaskownicy'));
      const R = await S.uruchomPy(kod); if (nr !== sekw) return;
      pamiec[kod] = R; karty(m, W, R); if (info) info.textContent = '✓ policzone';
    } catch (e) { if (nr !== sekw) return; if (info) info.textContent = _F('✗ Python niedostępny: {0}', (e && e.message || e)); }
  }

  function ustaw(k) { if (PAR[k]) wybrany = k; }
  // link „więcej o parametrze” (Piaskownica / Warsztat przy „⇄ porównaj”): Laboratorium, gdy jest tu porównanie; inaczej hasło Słownika
  function link(nazwaPar) {
    const k = PAR[nazwaPar] ? nazwaPar : null, sp = 'sp-' + String(nazwaPar).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (k) return '<button type="button" class="lab-otworz-par par-link" data-par="' + esc(k) + '">🎚 więcej o <code>' + esc(nazwaPar) + '</code> — wszystkie wartości obok siebie →</button>';
    const jest = (typeof CELLS !== 'undefined' && CELLS.some(c => c.id === sp)) || (window.MANIFEST && Array.isArray(window.MANIFEST.pliki) && window.MANIFEST.pliki.some(p => (p.komorki || []).some(c => c && c.id === sp)));
    return jest ? '<a class="analiza-xlink par-link" data-id="' + esc(sp) + '">📖 więcej o <code>' + esc(nazwaPar) + '</code> w Słowniku parametrów →</a>' : '';
  }
  document.addEventListener('click', e => { const b = e.target.closest ? e.target.closest('.lab-otworz-par') : null; if (b && typeof window.otworzLaboratorium === 'function') { e.preventDefault(); window.otworzLaboratorium('parametry', b.dataset.par); } });

  window.LabParametry = { widok, ustaw, link, PAR, test: { skrypt, warianty, stan, DANE, PRZ_CSV, PRZ_LISTA } };
})();
