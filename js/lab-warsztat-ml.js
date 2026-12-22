// Laboratorium → „🤖 Warsztat ML” (16.10, partia 3B). Ten sam silnik i układ co Piaskownica (js/lab-piaskownica.js):
//   dane na górze → pasek rozwijanych list w kolejności MAPY PRACY (Podział → Przygotowanie → Model → Ocena → Strojenie)
//   → „Zastosowane kroki” → 🎚 Parametry z „+” i „⇄ porównaj” → zakładki Wynik | ⇄ Porównaj | Kod, ostrzeżenia zwinięte.
//   • WYNIKI LICZY PRAWDZIWY PYTHON (Pyodide + scikit-learn; ten sam uruchomPy co Piaskownica): KOD POKAZANY = KOD
//     WYKONYWANY — każdy krok to dokładnie ten tekst, który widać w zakładce „Kod” (exec tego samego napisu);
//     krok wyłączony / niepasujący jest w kodzie zakomentowany i się nie wykonuje;
//   • importy dopisują się same na górze kodu (skan nazw w kodzie kroków, bez powtórek, pogrupowane wg modułów sklearn);
//   • każdy krok w osobnym try/except, ostrzeżenia Pythona (warnings) zapisywane osobno dla każdego kroku;
//     błędy i ostrzeżenia tłumaczymy na polski z podpowiedzią (+ oryginał);
//   • liczby w opisach pochodzą z małych pomiarów Pythona na zmiennych z pokazanego kodu (np. model.score);
//   • „⇄ porównaj” przy parametrze modelu: ten sam podział, każdy wariant modelu uczony osobno → trening vs test.
// Dane: gotowe zbiory sklearn (load_breast_cancer, load_iris, load_wine, load_diabetes, load_digits — w pakiecie,
// działają offline) albo tabela z Piaskownicy (przycisk „🤖 Ucz model na tym” → LabWarsztatML.wczytajTabele).
// Wejście: window.LabWarsztatML.widok(kontener). Test: window.LabWarsztatML.test.
(function () {
  'use strict';
  const LK = window.LAB_KOLORY;   // wspólna paleta rysunków Laboratorium (js/lab-kolory.js)
  const esc = s => String(s === undefined || s === null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const Q = s => JSON.stringify(String(s));
  const pyLit = v => v === null || v === undefined ? 'None' : Array.isArray(v) ? '[' + v.map(pyLit).join(', ') + ']'
    : typeof v === 'boolean' ? (v ? 'True' : 'False') : typeof v === 'number' ? (Number.isFinite(v) ? String(v) : 'np.nan') : JSON.stringify(String(v));
  const litNan = v => v === null || v === undefined ? 'np.nan' : pyLit(v);
  const f3 = v => typeof v === 'number' && Number.isFinite(v) ? String(+v.toFixed(3)).replace('-', '−').replace('.', EN() ? '.' : ',') : (v === null || v === undefined ? '—' : String(v));
  const fx = (v, d) => typeof v === 'number' && Number.isFinite(v) ? String(+v.toFixed(d)).replace('-', '−').replace('.', EN() ? '.' : ',') : '—';
  const sil = () => (window.LabPiaskownica && window.LabPiaskownica.silnik) || null;
  // EN (runda 10): napisy przez słownik data/en/ui-lab-warsztat-ml.js; po polsku bez zmian
  const EN = () => !!(window.JEZYK && window.JEZYK.en);
  const _T = s => EN() ? window.JEZYK.T(s) : s;
  // kod Pythona po EN: komentarze i napisy w print(...) przez słownik (nazwy zmiennych zostają — czyta je pomiar)
  function _K(kod) {
    if (!EN() || !kod) return kod;
    return String(kod).split('\n').map(l => {
      let q = null, i = 0;
      for (; i < l.length; i++) { const c = l[i]; if (q) { if (c === '\\') i++; else if (c === q) q = null; } else if (c === '"' || c === "'") q = c; else if (c === '#') break; }
      let kod1 = l.slice(0, i), kom = l.slice(i);
      if (/\bprint\(/.test(kod1)) kod1 = kod1.replace(/"((?:[^"\\]|\\.)*)"/g, (m, t) => {
        const w = /^(\s*)([\s\S]*?)(\s*)$/.exec(t);
        return w[2] && /[a-ząćęłńóśźż]{2}/i.test(w[2]) ? '"' + w[1] + _T(w[2]) + w[3] + '"' : m;
      });
      if (kom) { const m = /^(#\s*)(.*?)(\s*)$/.exec(kom); if (m && m[2]) kom = m[1] + _T(m[2]) + m[3]; }
      return kod1 + kom;
    }).join('\n');
  }
  const chipy = s => window.MLPrzewodnik && window.MLPrzewodnik.chipy ? window.MLPrzewodnik.chipy(s) : '';

  // ---------------------------------------------------------------- dane
  const ZBIORY = [
    { id: 'breast_cancer', f: 'load_breast_cancer', n: 'breast_cancer', o: 'guz: złośliwy (0) / łagodny (1) · 569 × 30', typ: 'klas', klasy: [0, 1], k0: 'mean radius' },
    { id: 'iris', f: 'load_iris', n: 'iris', o: 'gatunek irysa (3 klasy) · 150 × 4', typ: 'klas', klasy: [0, 1, 2], k0: 'sepal length (cm)' },
    { id: 'wine', f: 'load_wine', n: 'wine', o: 'odmiana wina (3 klasy) · 178 × 13', typ: 'klas', klasy: [0, 1, 2], k0: 'alcohol' },
    { id: 'diabetes', f: 'load_diabetes', n: 'diabetes', o: 'postęp cukrzycy za rok (liczba) · 442 × 10', typ: 'reg', klasy: null, k0: 'age' },
    { id: 'digits', f: 'load_digits', n: 'digits', o: 'cyfra 0–9 z obrazka 8×8 · 1797 × 64', typ: 'klas', klasy: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], k0: 'pixel_0_0' },
    // v93: dane w czasie — generowane w kodzie (bez pliku), wiersze po kolei w czasie; podział bez tasowania, walidacja TimeSeriesSplit
    { id: 'czas', f: null, czas: true, n: '📅 sprzedaż w czasie', o: 'sprzedaż dzienna sklepu — 2 lata, wiersze po kolei w czasie (y = liczba) · 730 × 3', typ: 'reg', klasy: null, k0: 'dzien' },
  ];
  const zbior = id => ZBIORY.find(z => z.id === id);
  const MAX_TAB = 300;

  // ---------------------------------------------------------------- modele (11 kart przewodnika ML; Ridge i Lasso na jednej karcie)
  // klas/reg: klasa sklearn dla klasyfikacji / regresji (null = nie dla tego rodzaju); nz: 'grupy' | 'pca' = bez y.
  // par: {k, o (wartości — literały Pythona), dom, pok (pokazany zawsze), s (domyślna siatka GridSearch)}; st: stałe argumenty
  const MODELE = [
    { id: 'reglin', karta: 'reglin', n: 'Regresja liniowa', reg: 'LinearRegression', mod: 'linear_model',
      par: [{ k: 'fit_intercept', o: ['True', 'False'], dom: 'True', op: 'czy prosta ma wyraz wolny b' }] },
    { id: 'ridge', karta: 'ridge', n: 'Ridge (L2)', reg: 'Ridge', mod: 'linear_model',
      par: [{ k: 'alpha', o: ['0.01', '0.1', '1.0', '10.0', '100.0'], dom: '1.0', pok: 1, s: '0.1, 1.0, 10.0, 100.0', op: 'siła kary: więcej = mniejsze współczynniki' }] },
    { id: 'lasso', karta: 'ridge', n: 'Lasso (L1)', reg: 'Lasso', mod: 'linear_model',
      par: [{ k: 'alpha', o: ['0.01', '0.1', '1.0', '10.0'], dom: '1.0', pok: 1, s: '0.01, 0.1, 1.0, 10.0', op: 'siła kary: więcej = więcej współczynników równych 0' }] },
    { id: 'logreg', karta: 'logreg', n: 'Regresja logistyczna', klas: 'LogisticRegression', mod: 'linear_model',
      par: [{ k: 'C', o: ['0.01', '0.1', '1.0', '10.0', '100.0'], dom: '1.0', pok: 1, s: '0.01, 0.1, 1.0, 10.0', op: 'odwrotność kary: mniej = prostszy model' },
        { k: 'max_iter', o: ['100', '1000'], dom: '100', op: 'ile kroków nauki (gradient) najwyżej' },
        { k: 'class_weight', o: ['None', '"balanced"'], dom: 'None', op: '"balanced" = rzadka klasa waży więcej' }] },
    { id: 'knn', karta: 'knn', n: 'kNN — k najbliższych sąsiadów', klas: 'KNeighborsClassifier', reg: 'KNeighborsRegressor', mod: 'neighbors',
      par: [{ k: 'n_neighbors', o: ['1', '3', '5', '11', '21'], dom: '5', pok: 1, s: '1, 5, 11, 21', op: 'ilu sąsiadów głosuje: mało = nerwowo, dużo = gładko' },
        { k: 'weights', o: ['"uniform"', '"distance"'], dom: '"uniform"', op: 'bliżsi sąsiedzi ważą więcej?' }] },
    { id: 'drzewo', karta: 'drzewo', n: 'Drzewo decyzyjne', klas: 'DecisionTreeClassifier', reg: 'DecisionTreeRegressor', mod: 'tree', st: ['random_state=42'],
      par: [{ k: 'max_depth', o: ['1', '2', '3', '5', '10', 'None'], dom: 'None', pok: 1, s: '2, 3, 5, None', op: 'ile pięter pytań: None = bez limitu (przeuczenie!)' },
        { k: 'min_samples_leaf', o: ['1', '5', '20'], dom: '1', op: 'najmniej przykładów w liściu' }] },
    { id: 'las', karta: 'las', n: 'Las losowy', klas: 'RandomForestClassifier', reg: 'RandomForestRegressor', mod: 'ensemble', st: ['random_state=42'],
      par: [{ k: 'n_estimators', o: ['10', '50', '100'], dom: '100', pok: 1, s: '10, 50, 100', op: 'ile drzew głosuje' },
        { k: 'max_depth', o: ['2', '5', 'None'], dom: 'None', op: 'głębokość każdego drzewa' }] },
    { id: 'gb', karta: 'gb', n: 'Gradient Boosting', klas: 'GradientBoostingClassifier', reg: 'GradientBoostingRegressor', mod: 'ensemble', st: ['random_state=42'],
      par: [{ k: 'n_estimators', o: ['20', '50', '100'], dom: '50', pok: 1, s: '20, 50, 100', op: 'ile drzewek poprawia poprzednie (ograniczone do 50 — szybciej w przeglądarce)' },
        { k: 'learning_rate', o: ['0.01', '0.1', '1.0'], dom: '0.1', op: 'jak mocno każde drzewko poprawia' },
        { k: 'max_depth', o: ['1', '2', '3'], dom: '3', op: 'głębokość drzewek' }] },
    { id: 'svm', karta: 'svm', n: 'SVM', klas: 'SVC', reg: 'SVR', mod: 'svm',
      par: [{ k: 'C', o: ['0.1', '1.0', '10.0', '100.0'], dom: '1.0', pok: 1, s: '0.1, 1.0, 10.0', op: 'kara za błędy: więcej = ciaśniej do treningu' },
        { k: 'kernel', o: ['"rbf"', '"linear"', '"poly"'], dom: '"rbf"', op: 'kształt granicy' }] },
    { id: 'kmeans', karta: 'kmeans', n: 'k-means (grupy)', nz: 'grupy', grupy: 'KMeans', mod: 'cluster', st: ['random_state=42'],
      par: [{ k: 'n_clusters', o: ['2', '3', '4', '5', '6', '8', '10'], dom: '3', pok: 1, op: 'na ile grup podzielić' }] },
    { id: 'pca', karta: 'pca', n: 'PCA (mniej kolumn)', nz: 'pca', pca: 'PCA', mod: 'decomposition', st: ['random_state=42'],
      par: [{ k: 'n_components', o: ['1', '2', '3', '5', '10'], dom: '2', pok: 1, op: 'ile nowych kolumn (składowych) zostawić' }] },
    { id: 'mlp', karta: 'mlp', n: 'Sieć MLP', klas: 'MLPClassifier', reg: 'MLPRegressor', mod: 'neural_network', st: ['random_state=42'],
      par: [{ k: 'hidden_layer_sizes', o: ['(10,)', '(50,)', '(50, 50)'], dom: '(50,)', pok: 1, s: '(10,), (50,)', op: 'neurony w warstwach ukrytych' },
        { k: 'max_iter', o: ['100', '300', '1000'], dom: '300', pok: 1, op: 'ile epok najwyżej (ograniczone — szybciej w przeglądarce)' },
        { k: 'alpha', o: ['0.0001', '0.01', '1.0'], dom: '0.0001', op: 'kara L2 na wagi' }] },
  ];
  const modelDef = id => MODELE.find(m => m.id === id);
  const KARTA_HASLO = id => { const D = window.ML_PRZEWODNIK; const k = D && D.karty.find(x => x.id === id); return k ? k : null; };

  // ---------------------------------------------------------------- importy (nazwa → moduł), kolejność grup = mapa pracy
  const MODULY = ['numpy', 'pandas', 'sklearn.datasets', 'sklearn.model_selection', 'sklearn.compose', 'sklearn.impute', 'sklearn.preprocessing', 'sklearn.pipeline',
    'sklearn.linear_model', 'sklearn.neighbors', 'sklearn.tree', 'sklearn.ensemble', 'sklearn.svm', 'sklearn.cluster', 'sklearn.decomposition', 'sklearn.neural_network', 'sklearn.dummy', 'sklearn.metrics'];
  const IMPORTY = { np: 'numpy', pd: 'pandas' };
  ZBIORY.forEach(z => { if (z.f) IMPORTY[z.f] = 'sklearn.datasets'; });
  ['train_test_split', 'cross_val_score', 'GridSearchCV', 'validation_curve', 'KFold', 'TimeSeriesSplit'].forEach(n => { IMPORTY[n] = 'sklearn.model_selection'; });
  IMPORTY.make_column_transformer = 'sklearn.compose'; IMPORTY.SimpleImputer = 'sklearn.impute';
  ['StandardScaler', 'MinMaxScaler', 'OneHotEncoder'].forEach(n => { IMPORTY[n] = 'sklearn.preprocessing'; });
  IMPORTY.make_pipeline = 'sklearn.pipeline';
  MODELE.forEach(m => ['klas', 'reg', 'grupy', 'pca'].forEach(t => { if (m[t]) IMPORTY[m[t]] = 'sklearn.' + m.mod; }));
  IMPORTY.DummyClassifier = IMPORTY.DummyRegressor = 'sklearn.dummy';
  ['accuracy_score', 'precision_score', 'recall_score', 'f1_score', 'confusion_matrix', 'mean_absolute_error', 'mean_squared_error', 'r2_score',
    'mean_absolute_percentage_error', 'silhouette_score', 'adjusted_rand_score'].forEach(n => { IMPORTY[n] = 'sklearn.metrics'; });
  function kodImportow(body) {
    const bez = body.split('\n').map(l => l.replace(/#.*$/, '')).join('\n');
    const uzyte = {};
    Object.keys(IMPORTY).forEach(n => { if (new RegExp('(^|[^\\w.])' + n + '(?!\\w)').test(bez)) (uzyte[IMPORTY[n]] = uzyte[IMPORTY[n]] || []).push(n); });
    const L = [];
    MODULY.forEach(m => { if (!uzyte[m]) return;
      if (m === 'numpy') L.push('import numpy as np'); else if (m === 'pandas') L.push('import pandas as pd');
      else L.push('from ' + m + ' import ' + uzyte[m].slice().sort().join(', ')); });
    return L.join('\n');
  }

  // ---------------------------------------------------------------- stan
  const S = { zr: 'breast_cancer', tab: null, y: '', cechy: 'wszystkie', kolX: '', drop: '(żadna)', rodzaj: 'auto',
    kroki: [], wyb: -1, porK: null, zakl: 'wynik', uwagi: false, reczny: false, kodReczny: '', wynikReczny: null, szuflady: false };
  const nowyKrok = (op, p, dod) => ({ op, on: true, p: Object.assign({}, p || {}), dod: new Set(dod || []) });
  function krokiStart(rodz) {
    const k = [nowyKrok('podzial', { test_size: '0.25', random_state: '42', stratify: 'y' }, rodz === 'klas' ? ['stratify'] : []), nowyKrok('std'),
      nowyKrok('model', { m: rodz === 'reg' ? 'reglin' : 'logreg' }), nowyKrok('fit')];
    (rodz === 'reg' ? ['r2', 'mae'] : ['acc']).forEach(o => k.push(nowyKrok(o)));
    return k;
  }
  S.kroki = krokiStart('klas'); S.wyb = 2;

  // ---------------------------------------------------------------- informacje o danych (z Pythona, a zanim policzy — z JS)
  function tabKolumna(T, k) { const i = T.kol.indexOf(k); return i < 0 ? [] : T.wier.map(r => r[i]); }
  const liczbowa = (T, k) => /int|float/.test((T.dt || {})[k] || '');
  function rodzajY(y) {   // y: {dtype, nuniq, n}
    if (!y) return 'klas';
    if (!/int|float/.test(y.dtype) || /bool/.test(y.dtype)) return 'klas';
    if (/int/.test(y.dtype)) return y.nuniq <= 10 && y.nuniq * 2 <= y.n ? 'klas' : 'reg';
    return 'reg';
  }
  const sortPy = a => a.slice().sort((x, y) => typeof x === 'number' && typeof y === 'number' ? x - y : String(x) < String(y) ? -1 : String(x) > String(y) ? 1 : 0);
  function infoJS() {
    if (S.zr === 'tab') {
      const T = S.tab; if (!T) return { blad: 'brak tabeli' };
      const yv = tabKolumna(T, S.y), ok = yv.filter(v => v !== null);
      const uniq = sortPy([...new Set(ok)]);
      const y = { dtype: T.dt[S.y] && !(ok.length < yv.length && /int/.test(T.dt[S.y])) ? T.dt[S.y] : 'float64', nuniq: uniq.length, n: ok.length, nan: yv.length - ok.length };
      const wsz = T.kol.slice(), xk = xKolumny(wsz);
      return { wsz, kol: xk, tekst: xk.filter(c => !liczbowa(T, c)), liczb: xk.filter(c => liczbowa(T, c)), klasy: uniq.length <= 30 ? uniq : null, y, yNan: y.nan, auto: rodzajY(y), zJS: true };
    }
    const Z = zbior(S.zr);
    return { wsz: null, kol: null, tekst: [], liczb: null, klasy: Z.klasy, y: { dtype: Z.typ === 'reg' ? 'float64' : 'int64', nuniq: Z.klasy ? Z.klasy.length : 200, n: 400 }, yNan: 0, auto: Z.typ, zJS: true };
  }
  function xKolumny(wsz) {
    if (S.cechy !== 'wszystkie') return [S.kolX];
    return wsz.filter(c => c !== (S.zr === 'tab' ? S.y : null) && c !== S.drop);
  }
  function info() {
    const I = infoJS();
    const p0 = R && Rplan && Rplan.kd === kodDanych(I) && R.kroki[0] && R.kroki[0].p;
    if (p0 && p0.X && p0.y) {
      const X = p0.X, y = p0.y;
      const kol = X.t === 'df' ? X.kol : I.kol;
      return Object.assign({}, I, { wsz: p0.wsz || I.wsz, kol, tekst: X.t === 'df' ? X.tekst : I.tekst, liczb: X.t === 'df' ? X.kol.filter(c => X.tekst.indexOf(c) < 0) : I.liczb,
        klasy: y.klasy ? y.klasy.map(k => k[0]) : null, y, auto: rodzajY(y), zJS: false, X });
    }
    return I;
  }
  const rodzaj = I => S.rodzaj === 'klasyfikacja' ? 'klas' : S.rodzaj === 'regresja' ? 'reg' : I.auto;

  // ---------------------------------------------------------------- kod danych
  function kodDanych(I) {
    const L = [];
    if (S.zr === 'tab') {
      const T = S.tab; if (!T) return '# brak tabeli z Piaskownicy';
      L.push('# tabela z Piaskownicy (' + esc0(T.opis || 'wynik kroków') + ')');
      L.push('df = pd.DataFrame({\n' + T.kol.map((c, j) => '    ' + Q(c) + ': [' + T.wier.map(r => { const v = r[j]; return typeof v === 'number' && Number.isInteger(v) && /float/.test(T.dt[c] || '') ? v + '.0' : litNan(v); }).join(', ') + '],').join('\n') + '\n})');
      if (I.yNan) L.push('df = df.dropna(subset=[' + Q(S.y) + '])   # wiersze bez y (celu) nie nadają się do nauki');
      if (S.cechy === 'wszystkie') L.push('X = df.drop(columns=[' + [S.y].concat(S.drop !== '(żadna)' && S.drop !== S.y ? [S.drop] : []).map(Q).join(', ') + '])');
      else if (S.cechy === 'jedna2') L.push('X = df[[' + Q(S.kolX) + ']]   # jedna kolumna, ale nadal tabela (2D)');
      else L.push('X = df[' + Q(S.kolX) + ']   # jedna kolumna jako Series (1D)');
      L.push('y = df[' + Q(S.y) + ']');
    } else if (zbior(S.zr).czas) {
      L.push('# dane w czasie: 2 lata sprzedaży dziennej — wiersze ułożone po kolei (dzień 0, 1, 2, …)');
      L.push('rng = np.random.default_rng(0)\ndzien = np.arange(730)\ndf = pd.DataFrame({"dzien": dzien, "dzien_tyg": dzien % 7,\n                   "temperatura": (12 + 10 * np.sin(2 * np.pi * (dzien - 110) / 365) + rng.normal(0, 2, 730)).round(1)})');
      L.push('df["sprzedaz"] = (200 + 0.3 * dzien + 30 * (df["dzien_tyg"] >= 5) + 2 * df["temperatura"] + rng.normal(0, 8, 730)).round(1)   # trend + weekend + pogoda');
      if (S.cechy === 'wszystkie') L.push('X = df.drop(columns=[' + ['sprzedaz'].concat(S.drop !== '(żadna)' ? [S.drop] : []).map(Q).join(', ') + '])');
      else if (S.cechy === 'jedna2') L.push('X = df[[' + Q(S.kolX) + ']]   # jedna kolumna, ale nadal tabela (2D)');
      else L.push('X = df[' + Q(S.kolX) + ']   # jedna kolumna jako Series (1D)');
      L.push('y = df["sprzedaz"]');
    } else {
      const Z = zbior(S.zr);
      L.push('dane = ' + Z.f + '(as_frame=True)');
      if (S.cechy === 'wszystkie') L.push(S.drop !== '(żadna)' ? 'X = dane.data.drop(columns=[' + Q(S.drop) + '])\ny = dane.target' : 'X, y = dane.data, dane.target');
      else if (S.cechy === 'jedna2') L.push('X = dane.data[[' + Q(S.kolX) + ']]   # jedna kolumna, ale nadal tabela (2D)\ny = dane.target');
      else L.push('X = dane.data[' + Q(S.kolX) + ']   # jedna kolumna jako Series (1D)\ny = dane.target');
    }
    L.push('print("X:", X.shape, "| y:", y.shape)');
    return _K(L.join('\n'));
  }
  const esc0 = s => String(s).replace(/[\r\n]+/g, ' ').slice(0, 60);

  // ---------------------------------------------------------------- operacje (kroki)
  // etap: 1 podział · 2 przygotowanie · 3 model · 4 fit · 5 ocena · 6 strojenie; mapa = numer kroku mapy pracy przewodnika
  // dla(R) → null (pasuje) albo powód (krok pominięty); R = {rodz: 'klas'|'reg', nz: null|'grupy'|'pca', I}
  const nadz = R => !R.nz;
  const O = {
    podzial: { n: 'podział trening / test', f: 'train_test_split', gr: 'Podział', etap: 1, mapa: 3, haslo: 'metoda-ml-generalizacja-cv-leakage-api-1', jeden: 1,
      co: 'Odkładasz część danych na bok (test) — model ich nie zobaczy w nauce. Tylko wynik na teście mówi, jak model poradzi sobie z nowymi danymi. Dane w czasie (wiersze po kolei): nie tasuj — shuffle=False, test = najnowsze wiersze.',
      par: () => [{ k: 'test_size', o: ['0.2', '0.25', '0.3', '0.5'], op: 'jaka część danych idzie do testu' }, { k: 'random_state', o: ['42', '0', '7'], op: 'ziarno losowania — ten sam podział za każdym razem' },
        { k: 'stratify', o: ['y'], opc: 1, dom: 'y', op: 'te same proporcje klas w treningu i teście' },
        { k: 'shuffle', o: ['False', 'True'], opc: 1, dom: 'False', op: 'False = bez tasowania: test to OSTATNIE wiersze (dane w czasie — model nie podgląda przyszłości)' }],
      kod: (k) => k.dod.has('shuffle') && k.p.shuffle === 'False'
        ? 'X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=' + k.p.test_size + ', shuffle=False)   # bez tasowania: test = ostatnie (najnowsze) wiersze' + (k.dod.has('stratify') ? '\n# stratify nie działa razem z shuffle=False — pominięte' : '') + '\nprint("trening:", X_train.shape, "| test:", X_test.shape)'
        : 'X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=' + k.p.test_size + ', random_state=' + k.p.random_state + (k.dod.has('stratify') ? ', stratify=y' : '') + (k.dod.has('shuffle') ? ', shuffle=True' : '') + ')\nprint("trening:", X_train.shape, "| test:", X_test.shape)',
      pom: () => '{"tr": list(X_train.shape), "te": list(X_test.shape), "ytr": _ml_y(y_train), "yte": _ml_y(y_test)}' },
    std: { n: 'StandardScaler', f: 'StandardScaler()', gr: 'Przygotowanie', etap: 2, mapa: 4, haslo: 'metoda-ml-generalizacja-cv-leakage-api-2', prep: 'num',
      co: 'Skaluje każdą kolumnę: średnia 0, odchylenie 1. Dzięki temu kolumna w tysiącach nie „zagłusza” kolumny w ułamkach (ważne dla kNN, SVM, regresji logistycznej, sieci).',
      par: () => [], expr: () => 'StandardScaler()' },
    minmax: { n: 'MinMaxScaler', f: 'MinMaxScaler()', gr: 'Przygotowanie', etap: 2, mapa: 4, haslo: 'metoda-ml-minmax', prep: 'num',
      co: 'Ściska każdą kolumnę do przedziału 0–1 (najmniejsza = 0, największa = 1).',
      par: () => [], expr: () => 'MinMaxScaler()' },
    onehot: { n: 'OneHotEncoder (kolumny tekstowe)', f: 'OneHotEncoder()', gr: 'Przygotowanie', etap: 2, mapa: 4, haslo: 'metoda-ml-onehot', prep: 'txt',
      co: 'Zamienia kolumnę z tekstem na kilka kolumn 0/1 — po jednej na każdą wartość (np. miasto_Kraków = 1 albo 0). Model liczy tylko na liczbach.',
      par: () => [{ k: 'drop', o: ['None', '"first"'], opc: 1, dom: 'None', op: '"first" = bez pierwszej kolumny (dla regresji liniowej)' }],
      expr: k => 'OneHotEncoder(handle_unknown="ignore", sparse_output=False' + (k.dod.has('drop') && k.p.drop !== 'None' ? ', drop=' + k.p.drop : '') + ')',
      dla: R => R.I.tekst && R.I.tekst.length ? null : 'w X nie ma kolumn tekstowych — OneHotEncoder nie ma tu nic do roboty' },
    imputer: { n: 'SimpleImputer (braki)', f: 'SimpleImputer()', gr: 'Przygotowanie', etap: 2, mapa: 4, haslo: 'metoda-ml-imputer', prep: 'num',
      co: 'Uzupełnia braki (NaN) w kolumnach liczbowych — medianą, średnią albo najczęstszą wartością policzoną NA TRENINGU.',
      par: () => [{ k: 'strategy', o: ['"median"', '"mean"', '"most_frequent"'], op: 'czym uzupełnić braki' }],
      expr: k => 'SimpleImputer(strategy=' + k.p.strategy + ')' },
    model: { n: 'model', f: 'model', gr: 'Model', etap: 3, mapa: 5, jeden: 1, co: '' },
    fit: { n: 'ucz model (fit)', f: 'model.fit', gr: '', etap: 4, mapa: 5, haslo: 'metoda-ml-podstawowe-pojecia-api-1', jeden: 1,
      co: 'model.fit = nauka: model ogląda X_train i y_train i dopasowuje swoje liczby (współczynniki, progi drzewa, wagi sieci). Gradient i cała matematyka dzieją się tu, w środku fit.',
      par: () => [] },
    // ---- ocena: klasyfikacja
    acc: { n: 'accuracy', f: 'accuracy_score', gr: 'Ocena', etap: 5, mapa: 6, haslo: 'metoda-ml-confusion-matrix-metryki-2', dla: R => R.nz || R.rodz !== 'klas' ? 'accuracy jest dla klasyfikacji' : null, yp: 1,
      co: 'Jaka część przewidywań na teście jest trafna. Uwaga: przy rzadkiej klasie wysokie accuracy potrafi kłamać — porównaj z modelem bazowym.',
      par: () => [], kod: () => 'accuracy = accuracy_score(y_test, y_pred)\nprint("accuracy:", round(accuracy, 3))', pom: () => '{"v": float(accuracy)}' },
    prec: { n: 'precision', f: 'precision_score', gr: 'Ocena', etap: 5, mapa: 6, haslo: 'metoda-ml-confusion-matrix-metryki-3', dla: R => R.nz || R.rodz !== 'klas' ? 'precision jest dla klasyfikacji' : null, yp: 1, metr: 'precision',
      co: 'Z tych, które model nazwał „pozytywnymi”, ile naprawdę nimi jest. Ważne, gdy fałszywy alarm kosztuje.' },
    rec: { n: 'recall (czułość)', f: 'recall_score', gr: 'Ocena', etap: 5, mapa: 6, haslo: 'metoda-ml-confusion-matrix-metryki-4', dla: R => R.nz || R.rodz !== 'klas' ? 'recall jest dla klasyfikacji' : null, yp: 1, metr: 'recall',
      co: 'Z prawdziwych „pozytywnych” — ilu model wyłapał. Ważne, gdy przeoczenie kosztuje (choroba, oszustwo).' },
    f1: { n: 'F1', f: 'f1_score', gr: 'Ocena', etap: 5, mapa: 6, haslo: 'metoda-ml-f1', dla: R => R.nz || R.rodz !== 'klas' ? 'F1 jest dla klasyfikacji' : null, yp: 1, metr: 'f1',
      co: 'Jedna liczba łącząca precision i recall (średnia harmoniczna) — wysoka tylko wtedy, gdy obie są wysokie.' },
    spec: { n: 'specyficzność', f: 'recall_score(pos_label=negatywna)', gr: 'Ocena', etap: 5, mapa: 6, haslo: 'metoda-ml-specyficznosc', dla: R => R.nz || R.rodz !== 'klas' ? 'specyficzność jest dla klasyfikacji' : null, yp: 1,
      co: 'Z prawdziwych „negatywnych” — ilu model słusznie uznał za negatywne (recall klasy negatywnej).' },
    cm: { n: 'macierz pomyłek', f: 'confusion_matrix', gr: 'Ocena', etap: 5, mapa: 6, haslo: 'metoda-ml-confusion-matrix-fn', dla: R => R.nz || R.rodz !== 'klas' ? 'macierz pomyłek jest dla klasyfikacji' : null, yp: 1,
      co: 'Tabela: wiersz = prawdziwa klasa, kolumna = to, co powiedział model. Na przekątnej trafienia, poza nią — pomyłki (widać, KTÓRE klasy się mylą).',
      par: () => [], kod: () => 'macierz = confusion_matrix(y_test, y_pred)\nprint(macierz)', pom: () => '{"m": macierz.tolist(), "kl": _ml_wart(sorted(set(list(y_test)) | set(list(y_pred))))}' },
    // ---- ocena: regresja
    mae: { n: 'MAE', f: 'mean_absolute_error', gr: 'Ocena', etap: 5, mapa: 6, haslo: 'metoda-ml-blad-metryki-regresji-2', dla: R => R.nz || R.rodz !== 'reg' ? 'MAE jest dla regresji (y = liczba)' : null, yp: 1,
      co: 'Średnio o ile model się myli — w jednostkach y (np. punktów, złotych).',
      par: () => [], kod: () => 'mae = mean_absolute_error(y_test, y_pred)\nprint("MAE:", round(mae, 2))', pom: () => '{"v": float(mae), "sr": float(abs(y_test).mean())}' },
    rmse: { n: 'RMSE', f: 'np.sqrt(mean_squared_error)', gr: 'Ocena', etap: 5, mapa: 6, haslo: 'metoda-ml-blad-metryki-regresji-4', dla: R => R.nz || R.rodz !== 'reg' ? 'RMSE jest dla regresji' : null, yp: 1,
      co: 'Jak MAE, ale duże pomyłki kosztują więcej (błędy są podnoszone do kwadratu). RMSE ≥ MAE; duża różnica = kilka dużych pomyłek.',
      par: () => [], kod: () => 'rmse = np.sqrt(mean_squared_error(y_test, y_pred))\nprint("RMSE:", round(rmse, 2))', pom: () => '{"v": float(rmse)}' },
    r2: { n: 'R²', f: 'r2_score', gr: 'Ocena', etap: 5, mapa: 6, haslo: 'metoda-ml-r2', dla: R => R.nz || R.rodz !== 'reg' ? 'R² jest dla regresji' : null, yp: 1,
      co: 'Jaką część zmienności y model wyjaśnia: 1 = idealnie, 0 = nie lepiej niż średnia, poniżej 0 = gorzej niż średnia.',
      par: () => [], kod: () => 'r2 = r2_score(y_test, y_pred)\nprint("R²:", round(r2, 3))', pom: () => '{"v": float(r2)}' },
    mape: { n: 'MAPE', f: 'mean_absolute_percentage_error', gr: 'Ocena', etap: 5, mapa: 6, haslo: 'metoda-ml-mape', dla: R => R.nz || R.rodz !== 'reg' ? 'MAPE jest dla regresji' : null, yp: 1,
      co: 'Średni błąd w procentach prawdziwej wartości. Pułapka: gdy y bywa bliskie 0, MAPE wybucha.',
      par: () => [], kod: () => 'mape = mean_absolute_percentage_error(y_test, y_pred)\nprint("MAPE:", round(100 * mape, 1), "%")', pom: () => '{"v": float(mape), "zero": int((abs(y_test) < 1e-9).sum())}' },
    // ---- ocena: wspólne
    cv: { n: 'walidacja krzyżowa', f: 'cross_val_score', gr: 'Ocena', etap: 5, mapa: 6, haslo: 'metoda-ml-generalizacja-cv-leakage-api-3', dla: R => R.nz ? 'cross_val_score liczymy dla modeli z y' : null,
      co: 'Trening dzielony na cv części; model uczy się cv razy, za każdym razem sprawdzany na innej części. Średnia jest pewniejsza niż jeden podział, a rozrzut mówi, jak bardzo wynik zależy od losowania.',
      par: () => [{ k: 'cv', o: ['3', '5', '10'], op: 'na ile części podzielić trening' },
        { k: 'schemat', o: ['zwykłe części (domyślnie)', 'KFold(shuffle=True)', 'TimeSeriesSplit'], op: 'jak dzielić: kolejne części, potasowane, albo „po kolei w czasie” (walidacja zawsze PÓŹNIEJ niż nauka)' }],
      kod: k => { const sch = k.p.schemat === 'KFold(shuffle=True)' ? 'KFold(n_splits=' + k.p.cv + ', shuffle=True, random_state=42)' : k.p.schemat === 'TimeSeriesSplit' ? 'TimeSeriesSplit(n_splits=' + k.p.cv + ')' : k.p.cv;
        return 'wyniki_cv = cross_val_score(model, X_train, y_train, cv=' + sch + ')\nprint("cross_val_score:", wyniki_cv.round(3).tolist(), "→ średnio", round(wyniki_cv.mean(), 3))'; },
      pom: k => '{"w": wyniki_cv.tolist(), "sch": ' + Q(k.p.schemat || '') + '}' },
    dummy: { n: 'model bazowy (Dummy)', f: 'DummyClassifier / DummyRegressor', hl: 'DummyClassifier', gr: 'Ocena', etap: 5, mapa: 8, haslo: 'metoda-ml-dummy-classifier', dla: R => R.nz ? 'model bazowy porównujemy dla modeli z y' : null,
      co: 'Głupi model, który nie patrzy na X: zawsze najczęstsza klasa albo średnia. Twój model musi być od niego wyraźnie lepszy — inaczej niczego się nie nauczył.',
      par: R => [{ k: 'strategy', o: R.rodz === 'reg' ? ['"mean"', '"median"'] : ['"most_frequent"', '"stratified"'], op: 'jak zgaduje' }] },
    // ---- ocena: grupy (k-means)
    sil: { n: 'silhouette', f: 'silhouette_score', gr: 'Ocena', etap: 5, mapa: 6, haslo: 'pojecie-metoda-lokcia', dla: R => R.nz !== 'grupy' ? 'silhouette jest dla grup (k-means)' : null,
      co: 'Czy grupy są zwarte i od siebie oddalone: blisko 1 = wyraźne grupy, blisko 0 = grupy na siebie nachodzą.' },
    ari: { n: 'zgodność z prawdziwymi klasami (ARI)', f: 'adjusted_rand_score', gr: 'Ocena', etap: 5, mapa: 6, haslo: 'metoda-ml-kmeans-klaster-nie-jest-klasa-api-1', dla: R => R.nz !== 'grupy' ? 'ARI liczymy dla grup (k-means)' : R.rodz !== 'klas' ? 'ARI wymaga y z klasami' : null,
      co: 'Na ile grupy znalezione bez y pokrywają się z prawdziwymi klasami: 1 = idealnie, 0 = jak losowo. Numer grupy to NIE numer klasy.',
      par: () => [], kod: () => 'grupy_test = model.predict(X_test)\nari = adjusted_rand_score(y_test, grupy_test)\nprint("ARI (grupy vs prawdziwe klasy):", round(ari, 3))', pom: () => '{"v": float(ari)}' },
    grad: { n: 'gradient własnym wzorem', f: 'NumPy + mean_squared_error', hl: 'spadek gradientu (wzór + biblioteka)', gr: 'Ocena', etap: 5, mapa: 6, haslo: 'metoda-ml-funkcja-bledu-gradient-1', dla: R => R.nz || R.rodz !== 'reg' ? 'gradient MSE liczymy dla regresji (y = liczba)' : null,
      co: 'Spadek gradientu napisany samemu (NumPy): kilka kroków w dół „miski błędu” MSE. sklearn tylko MIERZY błąd (mean_squared_error) — liczby muszą wyjść te same. Gradient liczy wzór; modele sklearn liczą gradient same, w środku fit.',
      par: () => [{ k: 'eta', o: ['0.001', '0.01', '0.1', '0.3'], op: 'learning rate — długość kroku' }, { k: 'kroki', o: ['5', '10', '50'], op: 'ile kroków' }] },
    // ---- strojenie
    grid: { n: 'GridSearchCV (siatka)', f: 'GridSearchCV', gr: 'Strojenie', etap: 6, mapa: 7, haslo: 'metoda-sklearn-narzedzia-leksykon-11', dla: R => R.nz ? 'strojenie z cv liczymy dla modeli z y' : null,
      co: 'Sprawdza każdą kombinację wartości z siatki walidacją krzyżową NA TRENINGU i wybiera najlepszą. Test zostaje nietknięty do końca.' },
    vc: { n: 'validation curve', f: 'validation_curve', gr: 'Strojenie', etap: 6, mapa: 7, haslo: 'metoda-ml-validation-curve', dla: R => R.nz ? 'validation curve liczymy dla modeli z y' : null,
      co: 'Jeden parametr, kilka wartości: wynik na treningu i na walidacji. Gdzie trening rośnie, a walidacja spada — tam zaczyna się przeuczenie.' },
  };
  const ETAPY = [['Podział', 1], ['Przygotowanie', 2], ['Model', 3], ['Ocena', 5], ['Strojenie', 6]];
  const MENU = { Podział: ['podzial'], Przygotowanie: ['std', 'minmax', 'imputer', 'onehot'],
    Ocena: [['KLASYFIKACJA', ['acc', 'prec', 'rec', 'f1', 'spec', 'cm']], ['REGRESJA (y = liczba)', ['mae', 'rmse', 'r2', 'mape', 'grad']], ['DLA KAŻDEGO MODELU Z y', ['cv', 'dummy']], ['GRUPY (k-means)', ['sil', 'ari']]],
    Strojenie: ['grid', 'vc'] };

  // klasyfikacja: precision / recall / F1 z average i pos_label
  function parMetr(R) {
    const kl = R.I.klasy || [], bin = kl.length === 2;
    const p = [{ k: 'average', o: bin ? ['binary', '"macro"', '"weighted"'] : ['"macro"', '"weighted"'], op: 'binary = jedna klasa pozytywna; macro = średnia po klasach' }];
    if (bin) p.push({ k: 'pos_label', o: kl.map(pyLit), opc: 1, dom: pyLit(kl[1]), op: 'która klasa jest „pozytywna”' });
    return p;
  }
  const potrzebaPos = kl => kl && kl.length === 2 && !(kl[0] === 0 && kl[1] === 1) && !(kl[0] === false && kl[1] === true);
  function kodMetr(k, R, nazwa, fn) {
    const kl = R.I.klasy || [], bin = kl.length === 2;
    let av = k.p.average; if (!bin && (!av || av === 'binary')) av = '"macro"'; if (bin && !av) av = 'binary';
    const a = ['y_test', 'y_pred'];
    if (av !== 'binary') a.push('average=' + av);
    else if (k.dod.has('pos_label')) a.push('pos_label=' + k.p.pos_label);
    else if (potrzebaPos(kl)) a.push('pos_label=' + pyLit(kl[1]));
    return nazwa + ' = ' + fn + '(' + a.join(', ') + ')\nprint("' + nazwa + (av !== 'binary' ? ' (' + av.replace(/"/g, '') + ')' : '') + ':", round(' + nazwa + ', 3))';
  }
  ['prec', 'rec', 'f1'].forEach(o => { O[o].par = parMetr; O[o].kod = (k, R) => kodMetr(k, R, O[o].metr, O[o].f); O[o].pom = () => '{"v": float(' + O[o].metr + ')}'; });
  O.spec.par = R => { const kl = R.I.klasy || []; return kl.length === 2 ? [{ k: 'neg', o: kl.map(pyLit), opc: 1, dom: pyLit(kl[0]), op: 'która klasa jest „negatywna”' }] : []; };
  O.spec.kod = (k, R) => { const kl = R.I.klasy || [];
    if (kl.length === 2) return 'specyficznosc = recall_score(y_test, y_pred, pos_label=' + (k.dod.has('neg') ? k.p.neg : pyLit(kl[0])) + ')   # recall klasy NEGATYWNEJ\nprint("specyficzność:", round(specyficznosc, 3))';
    return '# przy wielu klasach: każda klasa „kontra reszta”, potem średnia\nmacierz = confusion_matrix(y_test, y_pred)\nfp = macierz.sum(axis=0) - np.diag(macierz)\ntn = macierz.sum() - macierz.sum(axis=0) - macierz.sum(axis=1) + np.diag(macierz)\nspecyficznosc = (tn / (tn + fp)).mean()\nprint("specyficzność (średnia po klasach):", round(specyficznosc, 3))'; };
  O.spec.pom = () => '{"v": float(specyficznosc)}';
  O.dummy.kod = (k, R) => { const kl = R.rodz === 'reg' ? 'DummyRegressor' : 'DummyClassifier', st = k.p.strategy || (R.rodz === 'reg' ? '"mean"' : '"most_frequent"');
    return 'bazowy = ' + kl + '(strategy=' + st + (st === '"stratified"' ? ', random_state=42' : '') + ').fit(X_train, y_train)\nprint("model bazowy (' + kl + ', ' + st.replace(/"/g, '') + ') na teście:", round(bazowy.score(X_test, y_test), 3))'; };
  O.dummy.pom = () => '{"v": float(bazowy.score(X_test, y_test))}';
  O.sil.par = () => []; O.sil.kod = (k, R) => (R.prep ? 'X_test_p = model[:-1].transform(X_test)   # test po przygotowaniu (jak widzi go k-means)\n' : 'X_test_p = X_test\n')
    + 'grupy_test = model.predict(X_test)\nsylwetka = silhouette_score(X_test_p, grupy_test)\nprint("silhouette (test):", round(sylwetka, 3))';
  O.sil.pom = () => '{"v": float(sylwetka), "n": _ml_wart(np.bincount(grupy_test).tolist())}';
  O.grad.kod = (k, R) => {
    const n = +k.p.kroki || 5;
    return '# sklearn tylko MIERZY błąd (mean_squared_error); gradient liczymy sami, wzorem.\n# (Modele sklearn liczą gradient same — w środku fit.)\n'
      + (R.prep ? 'Xg = np.asarray(model[:-1].transform(X_train), dtype=float)   # cechy po przygotowaniu\n' : 'Xg = np.asarray(X_train, dtype=float)\n')
      + 'yg = np.asarray(y_train, dtype=float)\nw, b, eta = np.zeros(Xg.shape[1]), 0.0, ' + k.p.eta + '\nhistoria = []\n'
      + 'for krok in range(1, ' + (n + 1) + '):\n    y_hat = Xg @ w + b\n    blad = y_hat - yg\n    mse_wzor = np.mean(blad ** 2)                 # błąd — własnym wzorem\n    mse_sklearn = mean_squared_error(yg, y_hat)   # ten sam błąd — z biblioteki\n'
      + '    historia.append([krok, mse_wzor, mse_sklearn])\n' + (n > 10 ? '    if krok <= 3 or krok % 10 == 0:\n        print(krok, "MSE wzorem:", round(mse_wzor, 2), "| sklearn:", round(mse_sklearn, 2))\n' : '    print(krok, "MSE wzorem:", round(mse_wzor, 2), "| sklearn:", round(mse_sklearn, 2))\n')
      + '    w = w - eta * 2 * Xg.T @ blad / len(yg)       # gradient MSE po w\n    b = b - eta * 2 * blad.mean()                 # gradient MSE po b\n'
      + 'mse_dno = mean_squared_error(yg, LinearRegression().fit(Xg, yg).predict(Xg))\nprint("dno „miski” (LinearRegression):", round(mse_dno, 2))';
  };
  O.grad.pom = () => '{"h": _ml_wart(historia), "dno": float(mse_dno)}';
  // strojenie: parametry z modelu
  function parModelu(R) { const M = R.M; return M ? M.par : []; }
  const nazwaKroku = R => (R.klasa || '').toLowerCase();
  O.grid.par = R => { const P = parModelu(R), p1 = P[0] || { k: '' }, p2 = P[1];
    const L = [{ k: 'par1', o: P.map(x => x.k), op: 'który parametr modelu stroić' }, { k: 'war1', t: 'txt', op: 'wartości po przecinku (tekst w cudzysłowie)' }];
    if (p2) L.push({ k: 'par2', o: P.map(x => x.k), opc: 1, dom: p2.k, op: 'drugi parametr (siatka = każda para)' }, { k: 'war2', t: 'txt', opc: 1, dom: siatkaDom(p2), op: 'wartości drugiego parametru' });
    L.push({ k: 'cv', o: ['3', '5'], op: 'ile części walidacji (3 = szybciej)' }, { k: 'klucz', o: ['nazwa_kroku__parametr', 'sam parametr'], opc: 1, dom: 'sam parametr', op: 'jak zapisać klucz siatki w Pipeline (sprawdź błąd)' });
    return L; };
  const siatkaDom = p => p ? (p.s || p.o.slice(0, 4).join(', ')) : '';
  const kluczSiatki = (k, R, par) => (k.dod.has('klucz') && k.p.klucz === 'sam parametr' ? '' : nazwaKroku(R) + '__') + par;
  O.grid.kod = (k, R) => {
    const s = ['    ' + Q(kluczSiatki(k, R, k.p.par1)) + ': [' + k.p.war1 + '],'];
    if (k.dod.has('par2') && k.p.par2 && k.p.par2 !== k.p.par1) s.push('    ' + Q(kluczSiatki(k, R, k.p.par2)) + ': [' + (k.p.war2 || '') + '],');
    return 'siatka = {\n' + s.join('\n') + '\n}\nszukaj = GridSearchCV(model, siatka, cv=' + k.p.cv + ')\nszukaj.fit(X_train, y_train)\nprint("najlepsze parametry:", szukaj.best_params_)\nprint("wynik walidacji (CV):", round(szukaj.best_score_, 3), "| test:", round(szukaj.score(X_test, y_test), 3))';
  };
  O.grid.pom = () => '{"par": [str(p) for p in szukaj.cv_results_["params"]], "sr": _ml_wart(szukaj.cv_results_["mean_test_score"].tolist()), "std": _ml_wart(szukaj.cv_results_["std_test_score"].tolist()), "rank": _ml_wart(szukaj.cv_results_["rank_test_score"].tolist()), "best": str(szukaj.best_params_), "bs": float(szukaj.best_score_), "test": float(szukaj.score(X_test, y_test))}';
  O.vc.par = R => { const P = parModelu(R); return [{ k: 'par1', o: P.map(x => x.k), op: 'który parametr' }, { k: 'war1', t: 'txt', op: 'wartości po przecinku' }, { k: 'cv', o: ['3', '5'], op: 'ile części walidacji' }]; };
  O.vc.kod = (k, R) => 'zakres = [' + k.p.war1 + ']\nwyniki_tr, wyniki_wal = validation_curve(model, X_train, y_train, param_name=' + Q(nazwaKroku(R) + '__' + k.p.par1) + ', param_range=zakres, cv=' + k.p.cv + ')\n'
    + 'for wartosc, tr, wal in zip(zakres, wyniki_tr.mean(axis=1), wyniki_wal.mean(axis=1)):\n    print(wartosc, "→ trening:", round(tr, 3), "| walidacja:", round(wal, 3))';
  O.vc.pom = () => '{"z": [str(v) for v in zakres], "tr": _ml_wart(wyniki_tr.mean(axis=1).tolist()), "wal": _ml_wart(wyniki_wal.mean(axis=1).tolist())}';

  // domyślne parametry kroku (przy dodawaniu i gdy czegoś brakuje)
  function uzupelnij(k, R) {
    const o = O[k.op];
    if (k.op === 'model') { const M = modelDef(k.p.m); (M ? M.par : []).forEach(d => { if (k.p[d.k] === undefined) k.p[d.k] = d.dom; }); return; }
    const P = o.par ? o.par(R) : [];
    P.forEach(d => { if (k.p[d.k] === undefined || (d.o && !d.opc && d.o.indexOf(k.p[d.k]) < 0 && d.t !== 'txt')) k.p[d.k] = d.dom !== undefined ? d.dom : d.o ? d.o[0] : ''; });
    if ((k.op === 'grid' || k.op === 'vc') && R.M) { const pd = R.M.par.find(x => x.k === k.p.par1) || R.M.par[0]; if (pd && k.p.par1 !== pd.k) k.p.par1 = pd.k; if (!k.p.war1 || k._wDla !== k.p.par1 + '|' + R.M.id) { k.p.war1 = siatkaDom(pd); k._wDla = k.p.par1 + '|' + R.M.id; } }
    if (k.op === 'grid' && R.M && k.dod.has('par2')) { const p2 = R.M.par.find(x => x.k === k.p.par2); if (!p2) { k.dod.delete('par2'); k.dod.delete('war2'); } else if (!k.p.war2 || k._w2Dla !== k.p.par2 + '|' + R.M.id) { k.p.war2 = siatkaDom(p2); k._w2Dla = k.p.par2 + '|' + R.M.id; } }
  }

  // ---------------------------------------------------------------- plan: kroki → bloki kodu
  function kontekst(I) {
    const rodz = rodzaj(I), mk = S.kroki.find(k => k.op === 'model'), M = mk ? modelDef(mk.p.m) : null;
    const nz = M ? M.nz || null : null;
    const klasa = M ? (nz ? M[nz] : M[rodz]) : null;
    return { I, rodz, mk, M, nz, klasa };
  }
  function modelExpr(mk, R) {
    const M = R.M, a = [];
    M.par.forEach(d => { if (d.pok || mk.dod.has(d.k)) a.push(d.k + '=' + mk.p[d.k]); });
    (M.st || []).forEach(s => a.push(s));
    return R.klasa + '(' + a.join(', ') + ')';
  }
  function kodPipeline(prep, R, mexpr) {
    const num = prep.filter(k => O[k.op].prep === 'num').map(k => O[k.op].expr(k)), oh = prep.find(k => k.op === 'onehot');
    if (!oh) return 'model = make_pipeline(' + num.concat([mexpr]).join(', ') + ')';
    const tx = R.I.tekst || [], lb = R.I.liczb || [], cz = [];
    if (num.length && lb.length) cz.push('(' + (num.length === 1 ? num[0] : 'make_pipeline(' + num.join(', ') + ')') + ', ' + pyLit(lb) + ')');
    cz.push('(' + O.onehot.expr(oh) + ', ' + pyLit(tx) + ')');
    const rem = !(num.length && lb.length) && lb.length ? '\n    remainder="passthrough",   # kolumny liczbowe przechodzą bez zmian' : '';
    return 'przygotowanie = make_column_transformer(\n    ' + cz.join(',\n    ') + ',' + rem + '\n)\nmodel = make_pipeline(przygotowanie, ' + mexpr + ')';
  }
  function plan() {
    const I = info(), R = kontekst(I);
    S.kroki.forEach(k => uzupelnij(k, R));
    const prepRun = [];
    const st = S.kroki.map(k => {
      const o = O[k.op];
      if (!k.on) return { stan: 'wyl' };
      if (k.op === 'model') {
        if (!R.M) return { stan: 'pom', pow: 'nieznany model' };
        if (!R.klasa) return { stan: 'pom', pow: R.M.n + ' ' + (R.rodz === 'reg' ? 'jest do klasyfikacji (kategorie), a y to liczba — wybierz model regresji albo zmień „rodzaj zadania”' : 'jest do regresji (liczba), a y to kategorie — wybierz model klasyfikacji') };
        return { stan: 'run' };
      }
      if (o.etap >= 4 && (!R.mk || !R.klasa)) return { stan: 'pom', pow: 'najpierw wybierz pasujący model (Model ▾)' };
      if (k.op === 'fit' && !R.mk.on) return { stan: 'pom', pow: 'krok Model jest wyłączony' };
      const pw = o.dla ? o.dla({ rodz: R.rodz, nz: R.nz, I }) : null;
      if (pw) return { stan: 'pom', pow: pw };
      if (o.prep) prepRun.push(k);
      return { stan: 'run' };
    });
    R.prep = prepRun.length > 0;
    const kd = kodDanych(I), kody = [], pom = [], pomk = [];
    let yp = false;
    S.kroki.forEach((k, i) => {
      const o = O[k.op], run = st[i].stan === 'run';
      let c;
      if (k.op === 'model') c = R.M && R.klasa ? kodPipeline(prepRun.filter(x => S.kroki.indexOf(x) < i), R, modelExpr(k, R)) : '# (brak pasującego modelu)';
      else if (o.prep) c = '# ' + o.expr(k) + ' — wchodzi do Pipeline w kroku „Model” (make_pipeline)';
      else if (k.op === 'fit') c = !R.M ? '# model.fit(X_train, y_train)' : R.nz === 'grupy' ? 'model.fit(X_train)   # bez y: k-means sam szuka grup\nprint("ile punktów w każdej grupie (trening):", np.bincount(model[-1].labels_).tolist())'
        : R.nz === 'pca' ? 'model.fit(X_train)   # bez y\nprint("ile zmienności zachowuje każda składowa:", model[-1].explained_variance_ratio_.round(3).tolist())'
          : 'model.fit(X_train, y_train)\nprint("model.score (' + (R.rodz === 'reg' ? 'R²' : 'accuracy') + ') — trening:", round(model.score(X_train, y_train), 3), "| test:", round(model.score(X_test, y_test), 3))';
      else c = o.kod ? o.kod(k, Object.assign({}, R)) : '';
      if (run && o.yp && !yp) { c = 'y_pred = model.predict(X_test)   # przewidywania na teście (raz, dalej korzystamy z y_pred)\n' + c; yp = true; }
      kody.push(run ? c : null); k._kod = c;
      let pm = null, pk = null;
      if (run) {
        if (o.pom) pm = o.pom(k);
        if (k.op === 'model') pm = '{"kroki": [n for n, _ in model.steps]}';
        if (k.op === 'fit') pk = R.nz === 'grupy' ? '{"grupy": _ml_wart(np.bincount(model[-1].labels_).tolist())}' : R.nz === 'pca' ? '{"evr": _ml_wart(model[-1].explained_variance_ratio_.tolist())}'
          : '{"tr": float(model.score(X_train, y_train)), "te": float(model.score(X_test, y_test)), "pred": _ml_wart(list(model.predict(X_test[:8]))), "praw": _ml_wart(list(y_test[:8]))}';
        if (o.prep) { const j = prepRun.indexOf(k); pk = '_ml_prep(model, X_train, ' + (prepRun.some(x => x.op === 'onehot') ? -1 : j + 1) + ')'; }
      }
      pom.push(pm); pomk.push(pk);
    });
    const blokiKod = [kd].concat(S.kroki.map((k, i) => blokKroku(k, i, st[i])));
    const body = blokiKod.join('\n\n');
    const imp = kodImportow(body);
    const naglowek = imp + '\n\n# ' + _T('dane: X = cechy (tabela), y = cel (to, co przewidujemy)') + '\n' + kd;
    const P = { st, R, kd, naglowek, kody: [naglowek].concat(S.kroki.map((k, i) => st[i].stan === 'run' ? blokKroku(k, i, st[i]) : null)),
      pom: ['{"X": _ml_X(X), "y": _ml_y(y), "wsz": ' + (S.zr === 'tab' ? '[str(c) for c in df.columns]' : zbior(S.zr).czas ? '[str(c) for c in df.columns if c != "sprzedaz"]' : '[str(c) for c in dane.data.columns], "nazwy": _ml_wart(list(getattr(dane, "target_names", [])))') + '}'].concat(pom),
      pomk: [null].concat(pomk) };
    P.klucz = JSON.stringify([P.kody, P.pom, P.pomk]);
    return P;
  }
  function blokKroku(k, i, s) {
    const o = O[k.op], pref = s.stan === 'run' ? '' : '# ';
    const t = '# ' + (i + 1) + '. ' + tytulKroku(k) + (s.stan === 'wyl' ? ' (' + _T('wyłączony') + ')' : s.stan === 'pom' ? ' (' + _T('pominięty') + ': ' + _T(s.pow) + ')' : '');
    return t + '\n' + _K(String(k._kod || '')).split('\n').map(l => pref + l).join('\n');
  }
  function tytulKroku(k) {
    const o = O[k.op];
    if (k.op === 'model') { const M = modelDef(k.p.m); return 'Model: ' + (M ? _T(M.n) : '?') + ' → Pipeline'; }
    return _T(o.gr || 'Model') + ': ' + _T(o.n);
  }
  function kodCalosci(P) { return P.naglowek + '\n' + S.kroki.map((k, i) => '\n' + blokKroku(k, i, P.st[i])).join('\n'); }

  // ---------------------------------------------------------------- Python (pomocnik — nie jest częścią pokazanego kodu)
  const PY = [
    '# _LAB_PIASKOWNICA · _LAB_ML — Warsztat ML: każdy krok wykonywany dokładnie tak, jak go widać w zakładce „Kod”',
    'import json as _mj, io as _mio, contextlib as _mcl, warnings as _mw, math as _mm',
    'def _ml_wart(x):',
    '    try:',
    '        import numpy as _np',
    '        if isinstance(x, _np.ndarray): x = x.tolist()',
    '        elif isinstance(x, _np.generic): x = x.item()',
    '    except Exception: pass',
    '    if isinstance(x, dict): return {str(k): _ml_wart(v) for k, v in x.items()}',
    '    if isinstance(x, (list, tuple)): return [_ml_wart(v) for v in x]',
    '    if isinstance(x, int) and not isinstance(x, bool) and abs(x) > 2**53: return str(x)',
    '    if x is None or isinstance(x, (bool, int, str)): return x',
    '    if isinstance(x, float): return x if _mm.isfinite(x) else (None if _mm.isnan(x) else str(x))',
    '    return str(x)',
    'def _ml_mig(o):',
    '    import pandas as _pd',
    '    if isinstance(o, _pd.Series): o = o.to_frame()',
    '    d = _mj.loads(o.to_json(orient="split", default_handler=str))',
    '    return {"t": "df", "kol": [str(c) for c in d["columns"]], "idx": d["index"], "wier": d["data"], "dt": {str(c): str(t) for c, t in zip(o.columns, o.dtypes)}, "in": None}',
    'def _ml_X(X):',
    '    import pandas as _pd, numpy as _np',
    '    if isinstance(X, _pd.DataFrame):',
    '        return {"t": "df", "shape": list(X.shape), "kol": [str(c) for c in X.columns], "dt": {str(c): str(t) for c, t in X.dtypes.items()}, "head": _ml_mig(X.head(5)),',
    '                "nan": {str(c): int(n) for c, n in X.isna().sum().items() if n}, "tekst": [str(c) for c in X.columns if not _pd.api.types.is_numeric_dtype(X[c])]}',
    '    if isinstance(X, _pd.Series): return {"t": "seria", "shape": list(X.shape), "name": str(X.name), "dt": str(X.dtype), "head": _ml_mig(X.head(5))}',
    '    return {"t": "np", "shape": list(_np.shape(X))}',
    'def _ml_y(y):',
    '    import pandas as _pd',
    '    s = _pd.Series(y)',
    '    r = {"n": int(len(s)), "dtype": str(s.dtype), "nuniq": int(s.nunique()), "nan": int(s.isna().sum())}',
    '    if _pd.api.types.is_numeric_dtype(s) and not _pd.api.types.is_bool_dtype(s) and s.notna().any():',
    '        r.update({"min": float(s.min()), "max": float(s.max()), "mean": float(s.mean()), "ulamki": bool(((s.dropna() % 1) != 0).any())})',
    '    if r["nuniq"] <= 30:',
    '        vc = s.value_counts()',
    '        try: vc = vc.sort_index()',
    '        except Exception: pass',
    '        r["klasy"] = [[_ml_wart(k), int(v)] for k, v in vc.items()]',
    '    return r',
    'def _ml_prep(model, X_train, j):',
    '    import numpy as _np, pandas as _pd',
    '    cz = model[:j]',
    '    Xt = cz.transform(X_train)',
    '    try: nz = [str(c) for c in cz.get_feature_names_out()]',
    '    except Exception: nz = ["kol%d" % i for i in range(_np.asarray(Xt).shape[1])]',
    '    A = _np.asarray(Xt)',
    '    r = {"shape": list(A.shape), "head": _ml_mig(_pd.DataFrame(A[:5], columns=nz).round(4))}',
    '    try:',
    '        F = A.astype(float); r["sr"] = _ml_wart(_np.nanmean(F, axis=0).round(4).tolist()); r["std"] = _ml_wart(_np.nanstd(F, axis=0).round(4).tolist()); r["nan"] = int(_np.isnan(F).sum())',
    '    except Exception: pass',
    '    return r',
    'def _ml_blad(e, nazwa):',
    '    import traceback as _tb',
    '    linia = None',
    '    for f in _tb.extract_tb(e.__traceback__):',
    '        if f.filename == nazwa: linia = f.lineno',
    '    if isinstance(e, SyntaxError) and e.filename == nazwa: linia = e.lineno',
    '    return {"typ": type(e).__name__, "msg": str(e), "linia": linia}',
    'def _ml_uruchom(kod, ns, nazwa):',
    '    buf = _mio.StringIO(); r = {}',
    '    with _mcl.redirect_stdout(buf), _mw.catch_warnings(record=True) as W:',
    '        _mw.simplefilter("always")',
    '        _mw.filterwarnings("ignore", category=DeprecationWarning)',
    '        _mw.filterwarnings("ignore", category=PendingDeprecationWarning)',
    '        try: exec(compile(kod, nazwa, "exec"), ns)',
    '        except Exception as e: r["blad"] = _ml_blad(e, nazwa)',
    '    ost, widz = [], {}',
    '    for w in W:',
    '        k = (w.category.__name__, str(w.message))',
    '        if k in widz: ost[widz[k]]["n"] += 1; continue',
    '        widz[k] = len(ost); ost.append({"typ": k[0], "msg": k[1], "n": 1})',
    '    r["out"] = buf.getvalue(); r["ost"] = ost',
    '    return r',
    'def _ml_pomiar(wyr, ns):',
    '    with _mcl.redirect_stdout(_mio.StringIO()), _mw.catch_warnings():',
    '        _mw.simplefilter("ignore")',
    '        try: return {"p": _ml_wart(eval(wyr, ns))}',
    '        except Exception as e: return {"p_blad": type(e).__name__ + ": " + str(e)}',
    'def _ml_go(kody, pom, pomk, war=None):',
    '    ns = {"__name__": "__lab__", "_ml_X": _ml_X, "_ml_y": _ml_y, "_ml_prep": _ml_prep, "_ml_wart": _ml_wart}',
    '    wyn, caly = [], _mio.StringIO()',
    '    for i, kod in enumerate(kody):',
    '        if kod is None:',
    '            wyn.append(None); continue',
    '        r = _ml_uruchom(kod, ns, "<krok %d>" % i)',
    '        caly.write(r["out"])',
    '        if pom[i] and "blad" not in r: r.update(_ml_pomiar(pom[i], ns))',
    '        wyn.append(r)',
    '        if i == 0 and "blad" in r: break',
    '    for i, w in enumerate(pomk):',
    '        if w and i < len(wyn) and wyn[i] is not None and "blad" not in wyn[i]:',
    '            q = _ml_pomiar(w, ns); wyn[i]["pk"] = q.get("p"); wyn[i]["pk_blad"] = q.get("p_blad")',
    '    por = None',
    '    if war is not None:',
    '        por = []',
    '        for j, kod in enumerate(war):',
    '            ns2 = dict(ns)',
    '            r = _ml_uruchom(kod, ns2, "<wariant %d>" % j)',
    '            if "blad" not in r: r["tr"] = _ml_wart(ns2.get("trening")); r["te"] = _ml_wart(ns2.get("test"))',
    '            por.append(r)',
    '    return _mj.dumps({"kroki": wyn, "wydruk": caly.getvalue(), "por": por}, default=str)',
    'def _ml_wolny(kod):',
    '    r = _ml_uruchom(kod, {"__name__": "__lab__"}, "<twoj kod>")',
    '    return _mj.dumps({"wydruk": r["out"], "blad": r.get("blad"), "ost": r["ost"]}, default=str)',
  ].join('\n');
  const skrypt = P => PY + '\n_ml_go(' + pyLit(P.kody) + ', ' + pyLit(P.pom) + ', ' + pyLit(P.pomk) + ')';

  // ⇄ porównaj (parametr modelu): ten sam podział, każdy wariant uczony osobno, trening vs test
  function wariantKod(P, v) {
    const R = P.R, mk = R.mk, k2 = { op: 'model', p: Object.assign({}, mk.p, { [S.porK]: v }), dod: new Set(mk.dod) }; k2.dod.add(S.porK);
    const i = S.kroki.indexOf(mk);
    const prep = S.kroki.filter((x, j) => j < i && P.st[j].stan === 'run' && O[x.op].prep);
    let c = kodPipeline(prep, R, modelExpr(k2, R)) + '\n';
    if (R.nz === 'grupy') c += 'model.fit(X_train)\n' + (prep.length ? 'trening = silhouette_score(model[:-1].transform(X_train), model.predict(X_train))\ntest = silhouette_score(model[:-1].transform(X_test), model.predict(X_test))'
      : 'trening = silhouette_score(X_train, model.predict(X_train))\ntest = silhouette_score(X_test, model.predict(X_test))');
    else if (R.nz === 'pca') c += 'model.fit(X_train)\ntrening = model[-1].explained_variance_ratio_.sum()   # ile zmienności zachowały składowe\ntest = None';
    else c += 'model.fit(X_train, y_train)\ntrening = model.score(X_train, y_train)\ntest = model.score(X_test, y_test)';
    return _K(c);
  }
  function skryptPor(P) {
    const R = P.R; if (!R.mk || !R.M || !S.porK) return null;
    const d = R.M.par.find(x => x.k === S.porK); if (!d) return null;
    const i = S.kroki.indexOf(R.mk);
    const kody = P.kody.slice(0, i + 1).map((c, j) => j === 0 ? c : (S.kroki[j - 1] && O[S.kroki[j - 1].op].etap <= 2 ? c : null));
    const war = d.o.map(v => wariantKod(P, v));
    // importy dla wariantów (np. silhouette_score) — nagłówek z importami całości + wariantów
    kody[0] = kodImportow([P.kd].concat(P.kody.slice(1).filter(Boolean), war).join('\n\n')) + '\n\n' + P.kd;
    return { kod: PY + '\n_ml_go(' + pyLit(kody) + ', ' + pyLit(kody.map(() => null)) + ', ' + pyLit(kody.map(() => null)) + ', ' + pyLit(war) + ')', wart: d.o, war, baza: kody };
  }

  // ---------------------------------------------------------------- liczenie
  let pyStan = 'czeka';
  function pyodide() {
    const s = sil(); if (s && s.pyodide) return s.pyodide().then(p => { pyStan = p ? 'gotowy' : 'brak'; return p; });
    if (typeof pyodideReadyPromise === 'undefined') { pyStan = 'brak'; return Promise.resolve(null); }
    return pyodideReadyPromise.then(p => { pyStan = p ? 'gotowy' : 'brak'; return p; });
  }
  async function uruchomPy(kod) {
    const py = await pyodide(); if (!py) throw new Error('Python (Pyodide) nie wystartował');
    if (typeof zapewnijSklearn === 'function') await zapewnijSklearn(py);   // scikit-learn ładowany raz, przy pierwszym użyciu
    if (typeof zapewnijPakietyDlaKodu === 'function') await zapewnijPakietyDlaKodu(py, kod);   // + statsmodels / zbiory, gdy kod ich używa
    const out = await py.runPythonAsync(kod);
    return JSON.parse(typeof out === 'string' ? out : String(out));
  }
  let R = null, Rklucz = '', Rplan = null, sekw = 0, tm = null, liczy = false, bladUruch = null;
  let POR = null, PORklucz = '', sekwPor = 0, liczyPor = false;
  async function licz() {
    const P = plan(), nr = ++sekw;
    if (P.klucz === Rklucz && R) { rysujWszystko(false); liczPor(); return; }
    liczy = true; rysujWynik(); rysujDane();
    try { const r = await uruchomPy(skrypt(P)); if (nr !== sekw) return; R = r; Rklucz = P.klucz; Rplan = P; bladUruch = null; }
    catch (e) { if (nr !== sekw) return; bladUruch = String(e && e.message || e); }
    liczy = false;
    if (!bladUruch && plan().klucz !== Rklucz) { rysujWszystko(true); zaplanuj(0); return; }   // dane z Pythona (kolumny, klasy) zmieniły plan
    rysujWszystko(true); liczPor();
  }
  async function liczPor() {
    if (!S.porK || !R || Rklucz !== plan().klucz) return;
    const sp = skryptPor(plan()); if (!sp) return;
    if (sp.kod === PORklucz && POR) { if (S.zakl === 'por') rysujWynik(); return; }
    const nr = ++sekwPor; liczyPor = true; if (S.zakl === 'por') rysujWynik();
    try { const r = await uruchomPy(sp.kod); if (nr !== sekwPor) return; POR = { r, wart: sp.wart, war: sp.war, baza: sp.baza, porK: S.porK }; PORklucz = sp.kod; }
    catch (e) { if (nr !== sekwPor) return; POR = { blad: String(e && e.message || e) }; PORklucz = sp.kod; }
    liczyPor = false;
    if (S.zakl === 'por') rysujWynik();
  }
  function zaplanuj(ms) { clearTimeout(tm); tm = setTimeout(licz, ms === undefined ? 0 : ms); }
  const swiezy = () => !!R && Rklucz === plan().klucz && !liczy;
  function wynikKroku(i) { if (!R || !Rplan || Rplan.st.length !== S.kroki.length) return null; return R.kroki[i + 1] || null; }

  // ---------------------------------------------------------------- błędy i ostrzeżenia po polsku
  const ZMIENNE_SKAD = { X_train: 'Podział', X_test: 'Podział', y_train: 'Podział', y_test: 'Podział', model: 'Model', y_pred: 'Ocena (pierwsza miara z y_pred)', X: 'dane', y: 'dane', df: 'dane', dane: 'dane' };
  function bladPL(b) {
    const m = b.msg || '', t = b.typ; let x;
    if (t === 'NotFittedError') return 'Model jeszcze się nie nauczył — przed predict / score / transform musi być model.fit(X_train, y_train). Czy krok „ucz model (fit)” jest wyłączony?';
    if (/Expected 2D array, got 1D array|Expected a 2-dimensional container/.test(m)) return 'sklearn chce TABELI cech (2D: wiersze × kolumny), a dostał jedną kolumnę jako Series / tablicę 1D. Użyj podwójnych nawiasów: df[["kolumna"]] (zostaje tabelą) albo tablica.reshape(-1, 1).';
    if ((x = /Invalid parameter '([^']+)' for estimator (\w+)/.exec(m))) return 'Nieznany klucz „' + x[1] + '” w siatce. W Pipeline parametr modelu zapisuje się z nazwą kroku i DWOMA podkreśleniami, np. „' + (Rplan && Rplan.R && Rplan.R.klasa ? Rplan.R.klasa.toLowerCase() : 'nazwakroku') + '__' + x[1] + '”. Wszystkie dozwolone klucze: model.get_params().keys().';
    if ((x = /could not convert string to float: (.*)/.exec(m))) return 'W cechach X jest tekst (' + x[1] + ') — model liczy tylko na liczbach. Dodaj Przygotowanie → OneHotEncoder (zamieni tekst na kolumny 0/1) albo usuń tę kolumnę z X.';
    if (/Input X contains NaN|Input contains NaN/.test(m)) return 'W cechach X są braki (NaN), a ten model ich nie przyjmuje. Dodaj Przygotowanie → SimpleImputer (uzupełni braki wartością policzoną na treningu) albo usuń wiersze z brakami.';
    if (/Input y contains NaN/.test(m)) return 'W y (celu) są braki — model nie nauczy się na wierszach bez odpowiedzi. Usuń je: df.dropna(subset=["y"]).';
    if (/Unknown label type: .?continuous/.test(m)) return 'Klasyfikator dostał y z ułamkami (liczba ciągła), a klasyfikacja przewiduje KATEGORIE. Wybierz model regresji (rodzaj zadania: regresja) albo zamień y na przedziały (pd.cut).';
    if ((x = /least populated class in y has only (\d+) member/.exec(m))) return 'stratify=y wymaga co najmniej 2 przykładów każdej klasy (jeden do treningu, jeden do testu), a najrzadsza klasa ma tylko ' + x[1] + '. Usuń stratify (w 🎚 Parametry), połącz rzadkie klasy albo dołóż danych.';
    if ((x = /n_splits=(\d+) cannot be greater than the number of members in each class/.exec(m))) return 'Walidacja krzyżowa cv=' + x[1] + ' chce w każdej części przykładów każdej klasy, a najrzadsza klasa ma ich mniej niż ' + x[1] + '. Zmniejsz cv albo dołóż danych.';
    if ((x = /Cannot have number of splits n_splits=(\d+) greater than the number of samples: n_samples=(\d+)/.exec(m))) return 'cv=' + x[1] + ' to więcej części, niż jest wierszy w treningu (' + x[2] + ') — każda część musi mieć choć jeden wiersz. Zmniejsz cv (np. 3) albo dołóż danych.';
    if (t === 'AttributeError' && (x = /object has no attribute '(\w+_)'/.exec(m))) return 'Model nie ma wyuczonych liczb (' + x[1] + ') — nauka (fit) zakończyła się błędem albo jej nie było. Najpierw popraw błąd w kroku „ucz model (fit)”.';
    if ((x = /pos_label=(.+?) is not a valid label/.exec(m))) return 'pos_label=' + x[1] + ' — takiej klasy nie ma w y. Wskaż, która klasa jest „pozytywna” (parametr pos_label).';
    if (t === 'NameError' && (x = /name '(\w+)' is not defined/.exec(m))) {
      if (IMPORTY[x[1]]) { const mod = IMPORTY[x[1]]; return 'Brakuje importu: ' + (mod === 'numpy' ? 'import numpy as np' : mod === 'pandas' ? 'import pandas as pd' : 'from ' + mod + ' import ' + x[1]) + ' — dopisz go na górze kodu.'; }
      if (ZMIENNE_SKAD[x[1]]) return 'Nie ma zmiennej ' + x[1] + ' — powstaje w kroku „' + _T(ZMIENNE_SKAD[x[1]]) + '”, który jest wyłączony albo zakończył się błędem.';
      return 'Nie ma zmiennej ' + x[1] + '.';
    }
    if (t === 'SyntaxError') return 'Błąd składni — sprawdź wartości wpisane w polu (np. siatka: liczby po przecinku, tekst w cudzysłowie, None wielką literą).';
    if (/n_samples=\d+ should be >= n_clusters=\d+/.test(m)) return 'Za mało przykładów na tyle grup — zmniejsz n_clusters.';
    if (/n_components=\d+ must be between/.test(m)) return 'n_components nie może być większe niż liczba kolumn X (ani liczba wierszy) — zmniejsz je.';
    if (/Number of labels is \d+\. Valid values are 2 to n_samples - 1/.test(m)) return 'silhouette potrzebuje co najmniej 2 różnych grup w danych testowych.';
    if (t === 'KeyError') return 'Nie ma kolumny (albo klucza) ' + m + '.';
    if (t === 'ValueError') return 'sklearn nie przyjął danych albo parametru (ValueError) — szczegóły w oryginalnym komunikacie.';
    return 'Python zgłosił błąd ' + t + '.';
  }
  function ostPL(w) {
    const m = w.msg || '', t = w.typ;
    if (t === 'ConvergenceWarning') return 'Model nie doszedł do końca nauki w max_iter krokach (ConvergenceWarning) — wynik może być słabszy, niż mógłby. Najczęściej pomaga skalowanie (Przygotowanie → StandardScaler), a gdy już jest — większe max_iter.';
    if (t === 'UndefinedMetricWarning') return 'Model ani razu nie przewidział którejś klasy (albo jej nie ma w teście) — miara dzieli 0 przez 0 i sklearn wpisał 0. Zobacz macierz pomyłek.';
    if (/least populated class in y has only \d+ members?, which is less than n_splits/.test(m)) return 'Najrzadsza klasa ma mniej przykładów niż części walidacji (cv) — w niektórych częściach jej zabraknie, wynik jest mniej pewny. Zmniejsz cv albo dołóż danych.';
    if (/The number of unique classes is greater than 50% of the number of samples/.test(m)) return 'Prawie każda wartość y jest inna — to raczej regresja (liczba), nie klasyfikacja.';
    if (t === 'FitFailedWarning') return 'Część uczeń w walidacji krzyżowej zakończyła się błędem — szczegóły w oryginale.';
    return 'Python ostrzega (' + t + ').';
  }
  const htmlBlad = (b, wstep) => '<div class="pz-blad">' + (wstep || '') + esc(bladPL(b)) + '<details><summary>oryginalny komunikat Pythona</summary><pre class="pz-wydruk">' + esc(b.typ + ': ' + b.msg) + (b.linia ? '\n(linia ' + b.linia + ' kroku)' : '') + '</pre></details></div>';
  function htmlOst(lista) {
    if (!lista || !lista.length) return '';
    return '<div class="pz-uwagi"><button type="button" data-ml="uwagi" aria-expanded="' + S.uwagi + '">⚠ ' + lista.length + ' ' + (lista.length === 1 ? 'ostrzeżenie' : lista.length < 5 ? 'ostrzeżenia' : 'ostrzeżeń') + ' Pythona ' + (S.uwagi ? '▴' : '▾') + '</button>'
      + (S.uwagi ? lista.map(w => '<div class="pz-ostrz">⚠ ' + esc(ostPL(w)) + (w.n > 1 ? ' <span class="lab-leg">(' + w.n + '×)</span>' : '') + '<details><summary>oryginał</summary><pre class="pz-wydruk">' + esc(w.typ + ': ' + w.msg) + '</pre></details></div>').join('') : '') + '</div>';
  }

  // ---------------------------------------------------------------- rysowanie
  let root = null;
  const $ = s => root && root.querySelector(s);
  const tabelaHtml = (T, opc) => { const s = sil(); return s && s.tabelaHtml ? s.tabelaHtml(T, null, opc || {}) : '<pre class="pz-wydruk">' + esc(JSON.stringify(T)) + '</pre>'; };
  function rysujWszystko(zParam) { if (!root || !root.isConnected) return; rysujDane(); rysujMenu(); rysujKroki(); if (zParam !== false) rysujParam(); rysujWynik(); }

  function rysujDane() {
    const I = info(), P = Rplan, r0 = R && P && P.kd === kodDanych(I) ? R.kroki[0] : null;
    const zr = '<div class="pz-przel" id="ml-zrodla">' + ZBIORY.map(z => '<button type="button" data-zr="' + z.id + '" class="' + (S.zr === z.id ? 'akt' : '') + '" title="' + esc(z.o) + '">' + esc(z.n) + '</button>').join('')
      + '<button type="button" data-zr="tab" class="' + (S.zr === 'tab' ? 'akt' : '') + '"' + (S.tab ? '' : ' disabled title="w Piaskownicy kliknij „🤖 Ucz model na tym”"') + '>▦ tabela z Piaskownicy</button></div>';
    let h = '<div class="pz-dg"><div class="lab-etyk">DANE — X (cechy) i y (cel)</div>' + zr + '</div>';
    const wsz = I.wsz || (r0 && r0.p && r0.p.wsz) || null;
    h += '<div class="pz-par ml-dpar">';
    if (S.zr === 'tab' && S.tab) h += '<label class="pp1">y = kolumna celu<select data-mld="y">' + S.tab.kol.map(c => '<option value="' + esc(c) + '"' + (c === S.y ? ' selected' : '') + '>' + esc(c) + '</option>').join('') + '</select></label>';
    h += '<label class="pp1">cechy X<select data-mld="cechy">' + [['wszystkie', S.zr === 'tab' ? 'wszystkie poza y' : 'wszystkie kolumny'], ['jedna2', 'jedna kolumna: df[["kol"]] (2D)'], ['jedna1', 'jedna kolumna: df["kol"] (1D)']].map(o => '<option value="' + o[0] + '"' + (S.cechy === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>').join('') + '</select></label>';
    const kolOp = (wsz || []).filter(c => S.zr !== 'tab' || c !== S.y);
    if (S.cechy !== 'wszystkie') h += '<label class="pp1">kolumna<select data-mld="kolX">' + (kolOp.includes(S.kolX) ? '' : '<option value="' + esc(S.kolX) + '" selected>' + esc(S.kolX) + '</option>') + kolOp.map(c => '<option value="' + esc(c) + '"' + (c === S.kolX ? ' selected' : '') + '>' + esc(c) + '</option>').join('') + '</select></label>';
    else h += '<label class="pp1">usuń z X kolumnę<select data-mld="drop"><option value="(żadna)">(żadna)</option>' + kolOp.map(c => '<option value="' + esc(c) + '"' + (c === S.drop ? ' selected' : '') + '>' + esc(c) + '</option>').join('') + '</select></label>';
    const rz = rodzaj(I);
    h += '<label class="pp1">rodzaj zadania<select data-mld="rodzaj">' + [['auto', 'auto: ' + (I.auto === 'reg' ? 'regresja' : 'klasyfikacja')], ['klasyfikacja', 'klasyfikacja (kategorie)'], ['regresja', 'regresja (liczba)']].map(o => '<option value="' + o[0] + '"' + (S.rodzaj === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>').join('') + '</select></label>';
    h += '<button type="button" class="pz-btn' + (S.szuflady ? ' pelny' : '') + '" data-ml="szuflady">🗄 Mapa szuflad sklearn</button></div>';
    // podgląd
    if (!r0) h += '<div class="pz-czekaj">⏳ ' + (pyStan === 'brak' ? 'Python niedostępny' : liczy || pyStan === 'czeka' ? 'wczytuję dane w Pythonie…' : '…') + '</div>';
    else if (r0.blad) h += htmlBlad(r0.blad, '<b>✗ Nie udało się zbudować X i y:</b> ');
    else if (r0.p) {
      const X = r0.p.X, y = r0.p.y;
      h += '<div class="ml-podglad"><div class="ml-pX"><div class="lab-etyk" style="margin:0 0 4px">X — ' + (X.t === 'seria' ? 'Series (1D!) · shape (' + X.shape[0] + ',)' : 'shape (' + X.shape.join(', ') + ')') + '</div>'
        + tabelaHtml(obetnij(X.head, 10), { bezWiecej: true }) + '<div class="lab-leg">pierwsze 5 wierszy' + (X.head.kol.length > 10 ? ' · pokazane 10 z ' + X.head.kol.length + ' kolumn' : '')
        + (X.t === 'df' && X.tekst.length ? ' · <b>tekst</b> w: ' + esc(X.tekst.join(', ')) : '') + (X.t === 'df' && Object.keys(X.nan).length ? ' · <b>braki (NaN)</b>: ' + esc(Object.entries(X.nan).map(e => e[0] + ' ' + e[1]).join(', ')) : '')
        + (X.t === 'seria' ? ' · <b>uwaga:</b> to jedna kolumna jako Series — sklearn chce tabeli 2D' : '') + '</div></div>'
        + '<div class="ml-py"><div class="lab-etyk" style="margin:0 0 4px">y — ' + esc(y.dtype) + ' · ' + y.n + ' wartości · ' + (rz === 'reg' ? 'regresja' : 'klasyfikacja') + (S.rodzaj === 'auto' ? ' (auto)' : ' (wybrane)') + '</div>' + htmlY(y, r0.p.nazwy, rz) + '</div></div>';
    }
    if (r0 && r0.ost) h += htmlOst(r0.ost);
    $('#ml-dane').innerHTML = h;
    $('#ml-szuflady').innerHTML = S.szuflady ? htmlSzuflady() : '';
  }
  const obetnij = (T, n) => T && T.kol && T.kol.length > n ? Object.assign({}, T, { kol: T.kol.slice(0, n), wier: T.wier.map(r => r.slice(0, n)) }) : T;
  function htmlY(y, nazwy, rz) {
    if (y.klasy && rz !== 'reg') {
      const mx = Math.max(...y.klasy.map(k => k[1]));
      return '<div class="ml-klasy">' + y.klasy.slice(0, 12).map(k => '<div class="ml-kl"><span>' + esc(String(k[0])) + (nazwy && nazwy[k[0]] !== undefined && typeof k[0] === 'number' ? ' <small>' + esc(nazwy[k[0]]) + '</small>' : '') + '</span><i style="width:' + Math.max(2, Math.round(100 * k[1] / mx)) + '%"></i><b>' + k[1] + ' (' + Math.round(100 * k[1] / y.n) + '%)</b></div>').join('') + '</div>'
        + (y.klasy.length > 12 ? '<div class="lab-leg">… i jeszcze ' + (y.klasy.length - 12) + ' klas</div>' : '') + '<div class="lab-leg">rozkład klas — ' + y.nuniq + ' różnych</div>';
    }
    return '<div class="ml-zakres">min <b>' + fx(y.min, 2) + '</b> · średnio <b>' + fx(y.mean, 2) + '</b> · max <b>' + fx(y.max, 2) + '</b></div><div class="lab-leg">' + y.nuniq + ' różnych wartości' + (y.ulamki ? ', z ułamkami' : '') + ' — liczba do przewidzenia</div>';
  }

  function rysujMenu() {
    const P = plan(), Rk = P.R;
    const dz = op => { const o = O[op]; if (!o.dla) return null; return o.dla({ rodz: Rk.rodz, nz: Rk.nz, I: Rk.I }); };
    const poz = op => { const o = O[op], pw = dz(op), juz = S.kroki.some(k => k.op === op);
      return '<button type="button" class="lab-poz-m' + (pw ? ' wyl' : '') + (juz ? ' akt' : '') + '" data-dodaj="' + op + '"' + (pw ? ' title="' + esc(pw) + '"' : '') + '>' + esc(o.n) + '<small>' + esc(o.f) + '</small>' + (juz ? '<span class="lab-tag py">jest</span>' : pw ? '<span class="lab-tag">' + esc(pw.length > 26 ? 'nie dla tych danych' : pw) + '</span>' : '') + '</button>'; };
    let h = ETAPY.map(([g]) => {
      let w = '';
      if (g === 'Model') {
        const grupy = [['UCZENIE Z y', MODELE.filter(m => !m.nz)], ['BEZ y (nienadzorowane)', MODELE.filter(m => m.nz)]];
        w = grupy.map(([n, L]) => '<div class="lab-naglm">' + n + '</div>' + L.map(m => { const kl = m.nz ? m[m.nz] : m[Rk.rodz], akt = Rk.mk && Rk.mk.p.m === m.id;
          return '<button type="button" class="lab-poz-m' + (kl ? '' : ' wyl') + (akt ? ' akt' : '') + '" data-model="' + m.id + '">' + esc(m.n) + '<small>' + esc(kl || (m.klas || m.reg)) + '</small>' + (kl ? '' : '<span class="lab-tag">' + (m.klas ? 'tylko klasyfikacja' : 'tylko regresja') + '</span>') + '</button>'; }).join('')).join('');
      } else if (g === 'Ocena') w = MENU.Ocena.map(([n, L]) => '<div class="lab-naglm">' + n + '</div>' + L.map(poz).join('')).join('');
      else w = MENU[g].map(poz).join('');
      const akt = S.kroki[S.wyb] && (O[S.kroki[S.wyb].op].gr === g || (g === 'Model' && S.kroki[S.wyb].op === 'fit'));
      return '<div class="lab-m' + (akt ? ' wybr' : '') + '"><button type="button" class="lab-m-btn">' + (ETAPY.findIndex(e => e[0] === g) + 1) + ' · ' + g + ' ▾</button><div class="lab-rozw">' + w + '</div></div>';
    }).join('<span class="ml-strz">→</span>');
    const k = S.kroki[S.wyb], defs = k ? parDefs(k, P.R) : [], opc = defs.filter(d => d.opc && d.k !== 'war2'), porow = k && k.op === 'model' ? defs.filter(d => d.o) : [];
    h += '<div class="lab-m param"><button type="button" class="lab-m-btn">🎚 Parametry ' + (k ? 'kroku ' + (S.wyb + 1) : '') + ' ▾</button><div class="lab-rozw">'
      + (!k ? '<div class="lab-naglm">Najpierw wybierz krok.</div>'
        : (opc.length ? '<div class="lab-naglm">DOŁÓŻ DO KROKU „' + esc(tytulKroku(k).toUpperCase()) + '”</div>' + opc.map(d => '<button type="button" class="lab-poz-m" data-par="' + d.k + '">' + (k.dod.has(d.k) ? '✓ ' : '+ ') + esc(d.k) + '<small>' + esc(d.op || '') + '</small></button>').join('') : '<div class="lab-naglm">Ten krok nie ma dodatkowych parametrów.</div>')
          + (porow.length ? '<div class="lab-naglm">⇄ PORÓWNAJ: TRENING vs TEST DLA KAŻDEJ WARTOŚCI</div>' + porow.map(d => '<button type="button" class="lab-poz-m" data-por="' + d.k + '">⇄ ' + esc(d.k) + '</button>').join('') : ''))
      + '</div></div>';
    $('#ml-menu').innerHTML = h;
    if (window.Laboratorium) window.Laboratorium.podepnijMenu($('#ml-menu'));
  }
  function parDefs(k, R) {
    if (k.op === 'model') { const M = modelDef(k.p.m); return M ? M.par.map(d => Object.assign({}, d, { opc: !d.pok })) : []; }
    const o = O[k.op]; return o.par ? o.par(R) : [];
  }
  function znak(k) { const o = O[k.op]; return o.etap === 2 ? 'prep' : o.etap >= 5 ? (o.etap === 6 ? 'stroj' : 'ocena') : 'model'; }

  function rysujKroki() {
    const P = plan(); let pierwszyBlad = -1;
    $('#ml-lista').innerHTML = S.kroki.length ? S.kroki.map((k, i) => {
      const s = P.st[i], r = swiezy() || (Rplan && Rplan.st.length === S.kroki.length) ? wynikKroku(i) : null, blad = s.stan === 'run' && r && r.blad;
      const pob = pierwszyBlad >= 0 && s.stan === 'run'; if (blad && pierwszyBlad < 0) pierwszyBlad = i;
      const d = k.op === 'model' ? [...k.dod].map(x => x + '=' + k.p[x]).join(', ') : [...k.dod].filter(x => x !== 'war2').map(x => x + (k.p[x] !== undefined ? '=' + k.p[x] : '')).join(', ');
      const ile = r && r.ost ? r.ost.length : 0;
      return '<li class="' + (i === S.wyb ? 'akt ' : '') + (k.on ? '' : 'off ') + (s.stan === 'pom' ? 'pom ' : '') + (blad ? 'blad' : '') + '" data-i="' + i + '"><input type="checkbox" ' + (k.on ? 'checked' : '') + ' data-on="' + i + '" aria-label="włącz krok ' + (i + 1) + '">'
        + '<span class="pz-kn">' + (i + 1) + '. ' + esc(_T(k.op === 'model' ? (modelDef(k.p.m) || {}).n || 'model' : O[k.op].n)) + '</span> <span class="lab-tag ml-' + znak(k) + '">' + { prep: 'przyg.', model: k.op === 'fit' ? 'fit' : k.op === 'podzial' ? 'podział' : 'model', ocena: 'ocena', stroj: 'strojenie' }[znak(k)] + '</span>'
        + (k.op === 'fit' ? '' : '<button type="button" class="x" data-del="' + i + '" aria-label="usuń krok">✕</button>')
        + (k.op === 'model' && P.R.klasa ? '<span class="dod">' + esc(P.R.klasa) + '</span>' : '')
        + (d ? '<span class="dod">+ ' + esc(d) + '</span>' : '')
        + (s.stan === 'pom' ? '<span class="dod zle">pominięty: ' + esc(s.pow) + '</span>' : '')
        + (blad ? '<span class="dod zle">✗ błąd Pythona: ' + esc(blad.typ) + '</span>' : '') + (ile && !blad ? '<span class="dod uw">⚠ ' + ile + ' ostrzeżenie(a)</span>' : '')
        + (pob ? '<span class="dod uw">po błędzie w kroku ' + (pierwszyBlad + 1) + '</span>' : '') + '</li>';
    }).join('') : '<li style="cursor:default">Wybierz kroki z rozwijanych list.</li>';
  }

  function rysujParam() {
    const k = S.kroki[S.wyb], P = plan();
    if (!k) { $('#ml-tyt').textContent = 'WYNIK'; $('#ml-param').innerHTML = ''; return; }
    $('#ml-tyt').innerHTML = 'KROK ' + (S.wyb + 1) + ': ' + esc(tytulKroku(k).toUpperCase()) + ' · <span style="font-weight:normal">' + esc(k.op === 'model' ? (P.R.klasa || '') : O[k.op].f) + '</span>';
    const defs = parDefs(k, P.R).filter(d => !d.opc || k.dod.has(d.k));
    let ph = '<div class="pz-par">';
    if (k.op === 'model') ph += '<label class="pp1">model<select data-mmodel="1">' + MODELE.map(m => { const kl = m.nz ? m[m.nz] : m[P.R.rodz]; return '<option value="' + m.id + '"' + (m.id === k.p.m ? ' selected' : '') + (kl ? '' : ' disabled') + '>' + esc(_T(m.n) + (kl ? ' — ' + kl : ' (' + _T('nie dla tego y') + ')')) + '</option>'; }).join('') + '</select></label>';
    defs.forEach(d => {
      const v = k.p[d.k], dod = d.opc;
      const ctl = d.t === 'txt' ? '<input type="text" data-pk="' + d.k + '" value="' + esc(v) + '" spellcheck="false" style="min-width:180px">'
        : '<select data-pk="' + d.k + '">' + (d.o.indexOf(v) < 0 ? '<option value="' + esc(v) + '" selected>' + esc(v) + '</option>' : '') + d.o.map(o => '<option value="' + esc(o) + '"' + (o === v ? ' selected' : '') + '>' + esc(o) + '</option>').join('') + '</select>';
      ph += '<label class="pp1' + (dod ? ' dodany' : '') + '">' + esc(d.k) + (dod && d.k !== 'war2' ? '<span class="usp" data-usp="' + d.k + '">✕ usuń parametr</span>' : '') + ctl
        + (k.op === 'model' && d.o ? '<button type="button" class="porbtn' + (S.porK === d.k && S.zakl === 'por' ? ' akt' : '') + '" data-por2="' + d.k + '">⇄ porównaj</button>' : '') + '</label>';
    });
    const opc = parDefs(k, P.R).filter(d => d.opc && !k.dod.has(d.k));
    if (opc.length) ph += '<span class="lab-leg">Dodatkowe parametry: ' + opc.map(d => esc(d.k)).join(', ') + ' — w liście „🎚 Parametry”.</span>';
    $('#ml-param').innerHTML = ph + '</div>';
  }

  function linkiKroku(k, R) {
    const o = O[k.op], L = [];
    L.push('{{w:mapa/' + o.mapa + '|🗺 ' + _T('mapa pracy: krok') + ' ' + o.mapa + '}}');
    if (k.op === 'model' && R.M) { const K = KARTA_HASLO(R.M.karta); L.push('{{w:karta/' + R.M.karta + '|🃏 ' + _T('karta') + ': ' + _T(K ? K.nazwa : R.M.n) + '}}'); if (K && K.haslo) L.push('{{' + K.haslo + '|' + _T('hasło') + ': ' + R.klasa + '}}'); }
    else if (o.haslo) L.push('{{' + o.haslo + '|' + _T('hasło') + ': ' + _T(o.hl || o.f) + '}}');
    return '<div class="ml-linki mlp">' + chipy(L.join(' ')) + '</div>';
  }
  function coRobi(k, R) {
    if (k.op === 'model') { const K = R.M && KARTA_HASLO(R.M.karta); return (K && K.lead ? _T(K.lead) + ' ' : '') + _T('Przygotowanie i model składają się w jeden Pipeline (make_pipeline): fit uczy po kolei każdy krok tylko na treningu, a predict przepuszcza nowe dane przez te same kroki — bez wycieku informacji z testu.'); }
    return O[k.op].co;
  }

  function rysujWynik() {
    if (!root || !root.isConnected) return;
    const k = S.kroki[S.wyb], P = plan(), porOk = k && k.op === 'model' && P.R.M && P.R.M.par.length;
    if (S.zakl === 'por' && !porOk) S.zakl = 'wynik';
    $('#ml-zakl').innerHTML = [['wynik', 'Wynik'], ['por', '⇄ Porównaj: trening vs test'], ['kod', 'Kod']].map(z => '<button type="button" role="tab" data-zakl="' + z[0] + '" class="' + (S.zakl === z[0] ? 'akt' : '') + '" aria-selected="' + (S.zakl === z[0]) + '"' + (z[0] === 'por' && !porOk ? ' disabled title="porównanie działa dla parametrów kroku Model"' : '') + '>' + z[1] + '</button>').join('');
    const py = $('#ml-py'); if (py) py.innerHTML = pyStan === 'czeka' ? '⏳ ładuję Pythona…' : pyStan === 'brak' ? '⚠ Python niedostępny' : liczy ? '⏳ liczę w Pythonie (scikit-learn)…' : '🐍 policzone w Pythonie';
    const t = $('#ml-tresc');
    if (S.zakl === 'kod') { t.innerHTML = htmlKod(P); return; }
    if (pyStan === 'brak' || bladUruch) { t.innerHTML = '<div class="pz-blad">Python (Pyodide) nie jest dostępny' + (bladUruch ? ': ' + esc(bladUruch) : '') + '. Kod w zakładce „Kod” możesz skopiować i uruchomić u siebie.</div>'; return; }
    if (!k) { t.innerHTML = '<div class="pz-co">Wybierz krok z listy po lewej albo dodaj nowy z rozwijanych list.</div>'; return; }
    if (S.zakl === 'por') { t.innerHTML = htmlPor(P); return; }
    t.innerHTML = htmlWynikKroku(P, k);
  }

  function htmlWynikKroku(P, k) {
    const i = S.kroki.indexOf(k), s = P.st[i], Rk = P.R;
    let h = '<div class="ml-co">' + esc(coRobi(k, Rk)) + linkiKroku(k, Rk) + '</div>';
    if (s.stan === 'wyl') return h + '<div class="pz-co">Krok wyłączony — w kodzie jest zakomentowany i się nie wykonuje. Zobacz, co dzieje się z kolejnymi krokami.</div>';
    if (s.stan === 'pom') return h + '<div class="pz-blad">Ten krok jest pominięty: ' + esc(s.pow) + '. W kodzie jest zakomentowany.</div>';
    const fresh = swiezy(), r = (fresh || (Rplan && Rplan.st.length === S.kroki.length)) ? wynikKroku(i) : null;
    if (!r && R && R.kroki[0] && R.kroki[0].blad) return h + '<div class="pz-blad">Ten krok się nie policzył, bo nie udało się zbudować X i y — zobacz błąd w karcie „Dane” na górze.</div>';
    if (!r) return h + '<div class="pz-czekaj">⏳ liczę w Pythonie…</div>';
    const styl = fresh ? '' : ' style="opacity:.55"';
    h += '<div' + styl + '>';
    if (r.blad) h += htmlBlad(r.blad, '<b>✗ Python przerwał ten krok:</b> ');
    const p = r.p || {}, pk = r.pk;
    try { h += htmlPomiaru(k, p, pk, r, Rk); } catch (e) { console.warn('warsztat ML', e); }
    if (r.out) h += '<div class="lab-etyk" style="margin:10px 0 2px">WYDRUK TEGO KROKU (print)</div><pre class="pz-wydruk">' + esc(r.out.replace(/\s+$/, '')) + '</pre>';
    h += htmlOst(r.ost);
    return h + '</div>';
  }
  const pasek = (v, kol) => '<span class="ml-bar"><i style="width:' + Math.max(0, Math.min(100, Math.round(100 * (v || 0)))) + '%;' + (kol ? 'background:' + kol : '') + '"></i></span>';
  function htmlPomiaru(k, p, pk, r, Rk) {
    const op = k.op; let h = '';
    if (r.blad) return '';
    if (op === 'podzial' && p.tr) {
      const roz = y => y.klasy ? y.klasy.map(x => esc(String(x[0])) + ': ' + Math.round(100 * x[1] / y.n) + '%').join(' · ') : 'średnio ' + fx(y.mean, 2) + ' (min ' + fx(y.min, 2) + ', max ' + fx(y.max, 2) + ')';
      h += '<div class="ml-duze"><div><b>' + p.tr[0] + '</b><span>wierszy w treningu</span></div><div><b>' + p.te[0] + '</b><span>wierszy w teście</span></div></div>'
        + '<div class="pz-tabela"><table class="ml-tab"><tr><th></th><th>y w treningu</th><th>y w teście</th></tr><tr><td>' + (p.ytr.klasy ? 'proporcje klas' : 'y') + '</td><td>' + roz(p.ytr) + '</td><td>' + roz(p.yte) + '</td></tr></table></div>'
        + '<div class="lab-leg">' + (k.dod.has('stratify') ? 'stratify=y: proporcje klas w obu częściach są (prawie) takie same.' : p.ytr.klasy ? 'Bez stratify proporcje klas w treningu i teście mogą się różnić — dodaj stratify (🎚 Parametry).' : '') + '</div>';
    }
    if (O[op].prep) {
      if (r.pk_blad) h += '<div class="pz-co">Podgląd danych po przygotowaniu pojawi się, gdy model się nauczy (fit) — przygotowanie uczy się razem z modelem, tylko na treningu.</div>';
      else if (pk) h += '<div class="lab-etyk" style="margin:4px 0">X_train PO PRZYGOTOWANIU' + (Rk.I.tekst && Rk.I.tekst.length && S.kroki.some(x => x.op === 'onehot' && x.on) ? ' (całe przygotowanie: ColumnTransformer)' : ' (do tego kroku włącznie)') + ' · shape (' + pk.shape.join(', ') + ')</div>' + tabelaHtml(obetnij(pk.head, 10), { bezWiecej: true })
        + (pk.sr ? '<div class="lab-leg">średnie kolumn: ' + pk.sr.slice(0, 8).map(v => fx(v, 2)).join(' · ') + (pk.sr.length > 8 ? ' …' : '') + ' · odchylenia: ' + pk.std.slice(0, 8).map(v => fx(v, 2)).join(' · ') + (pk.std.length > 8 ? ' …' : '') + (pk.nan ? ' · braków: ' + pk.nan : '') + '</div>' : '');
    }
    if (op === 'model' && p.kroki) h += '<div class="lab-etyk" style="margin:4px 0">PIPELINE = KROKI PO KOLEI</div><div class="ml-pipe">' + p.kroki.map(n => '<span>' + esc(n) + '</span>').join('<b>→</b>') + '</div><div class="lab-leg">Nazwy kroków (małymi literami) przydają się w siatce GridSearchCV: „' + esc(p.kroki[p.kroki.length - 1]) + '__parametr”.</div>';
    if (op === 'fit' && pk) {
      if (pk.tr !== undefined) { const luka = pk.tr - pk.te, m = Rk.rodz === 'reg' ? 'R²' : 'accuracy';
        h += '<div class="ml-duze"><div><b>' + f3(pk.tr) + '</b><span>' + m + ' na treningu</span>' + pasek(pk.tr) + '</div><div><b>' + f3(pk.te) + '</b><span>' + m + ' na teście</span>' + pasek(pk.te, LK.zielony) + '</div></div>'
          + '<div class="' + (luka > 0.1 ? 'pz-blad' : 'pz-co') + '">' + (luka > 0.1 ? '⚠ Trening wyraźnie lepszy od testu (różnica ' + f3(luka) + ') — model zapamiętał trening (przeuczenie). Uprość model (np. max_depth, większe alpha / mniejsze C) — sprawdź „⇄ porównaj” w kroku Model.' : 'Trening i test są blisko siebie (różnica ' + f3(luka) + ') — model nie „wkuł” treningu na pamięć.') + '</div>'
          + '<div class="pz-tabela"><table class="ml-tab"><tr><th>y_test (prawda)</th>' + pk.praw.map(v => '<td>' + esc(fmtV(v)) + '</td>').join('') + '</tr><tr><th>predict (model)</th>' + pk.pred.map((v, j) => '<td class="' + (Rk.rodz === 'klas' && String(v) !== String(pk.praw[j]) ? 'ml-zle' : '') + '">' + esc(fmtV(v)) + '</td>').join('') + '</tr></table></div><div class="lab-leg">pierwsze 8 przykładów z testu</div>'; }
      if (pk.grupy) h += '<div class="pz-co">k-means podzielił trening na ' + pk.grupy.length + ' grup(y): ' + pk.grupy.map((n, j) => 'grupa ' + j + ' — ' + n).join(', ') + '. Numer grupy to tylko etykieta (nie klasa).</div>';
      if (pk.evr) h += '<div class="pz-co">Składowe zachowują ' + pk.evr.map(v => Math.round(1000 * v) / 10 + '%').join(' + ') + ' = <b>' + Math.round(1000 * pk.evr.reduce((a, b) => a + b, 0)) / 10 + '%</b> zmienności X.</div>';
    }
    if (p.v !== undefined && !['dummy', 'grad'].includes(op)) {
      const proc = ['acc', 'prec', 'rec', 'f1', 'spec'].includes(op);
      h += '<div class="ml-duze"><div><b>' + (op === 'mape' ? fx(100 * p.v, 1) + '%' : op === 'mae' || op === 'rmse' ? fx(p.v, 2) : f3(p.v)) + '</b><span>' + esc(O[op].n) + '</span>' + (proc || op === 'r2' || op === 'sil' || op === 'ari' ? pasek(p.v) : '') + '</div></div>';
      h += '<div class="pz-co">' + esc(czytaj(op, p, Rk)) + '</div>';
    }
    if (op === 'cm' && p.m) {
      h += '<div class="pz-tabela"><table class="ml-tab ml-cm"><tr><th>prawda ↓ / model →</th>' + p.kl.map(c => '<th>' + esc(String(c)) + '</th>').join('') + '</tr>' + p.m.map((w, a) => '<tr><th>' + esc(String(p.kl[a])) + '</th>' + w.map((v, b) => '<td class="' + (a === b ? 'ml-ok' : v ? 'ml-zle' : '') + '">' + v + '</td>').join('') + '</tr>').join('') + '</table></div>'
        + '<div class="lab-leg">Na przekątnej (zielone) trafienia, poza nią (czerwone) pomyłki: wiersz = prawdziwa klasa, kolumna = odpowiedź modelu.</div>';
    }
    if (op === 'cv' && p.w) { const sr = p.w.reduce((a, b) => a + b, 0) / p.w.length, sd = Math.sqrt(p.w.reduce((a, b) => a + (b - sr) * (b - sr), 0) / p.w.length);
      h += '<div class="ml-cvw">' + p.w.map((v, j) => '<div><small>część ' + (j + 1) + '</small>' + pasek(v) + '<b>' + f3(v) + '</b></div>').join('') + '</div><div class="pz-co">Średnio <b>' + f3(sr) + '</b> ± ' + f3(sd) + ' (odchylenie). ' + (sd > 0.05 ? 'Duży rozrzut — wynik mocno zależy od tego, które wiersze trafią do walidacji.' : 'Mały rozrzut — wynik stabilny.') + '</div>'
        + (S.zr !== 'tab' && zbior(S.zr).czas ? (p.sch === 'TimeSeriesSplit' ? '<div class="pz-co">✓ TimeSeriesSplit: każda część walidacji leży PÓŹNIEJ niż dane, na których model się uczył — tak jak w prawdziwej prognozie. Wyniki kolejnych części pokazują, jak model radzi sobie coraz dalej w czasie.</div>'
          : '<div class="pz-blad">⚠ Dane w czasie, a ten podział sprawdza model także na dniach SPRZED tych, na których się uczył (uczy się z przyszłości). Wynik bywa zawyżony — wybierz schemat TimeSeriesSplit (🎚 Parametry) i porównaj.</div>') : ''); }
    if (op === 'dummy' && p.v !== undefined) { const fitK = S.kroki.findIndex(x => x.op === 'fit'), rf = fitK >= 0 ? wynikKroku(fitK) : null, te = rf && rf.pk ? rf.pk.te : null;
      h += '<div class="ml-duze"><div><b>' + f3(p.v) + '</b><span>model bazowy (test)</span>' + pasek(p.v, '#b0a68f') + '</div>' + (te !== null && te !== undefined ? '<div><b>' + f3(te) + '</b><span>Twój model (test)</span>' + pasek(te, LK.zielony) + '</div>' : '') + '</div>'
        + (te !== null && te !== undefined ? '<div class="' + (te - p.v < 0.05 ? 'pz-blad' : 'pz-co') + '">' + (te - p.v < 0.05 ? '⚠ Twój model jest prawie tak dobry jak zgadywanie bez patrzenia na X — niczego ważnego się nie nauczył.' : '✓ Twój model jest lepszy od modelu bazowego o ' + f3(te - p.v) + ' — nauczył się czegoś z X.') + '</div>' : ''); }
    if (op === 'grad' && p.h) {
      const zg = p.h.every(x => Math.abs(x[1] - x[2]) <= 1e-9 * Math.max(1, Math.abs(x[1]))), rosnie = p.h.length > 1 && p.h[p.h.length - 1][1] > p.h[0][1];
      h += '<div class="ml-grad"><div><div class="lab-etyk" style="margin:0 0 4px">WZÓR (NumPy) — gradient i błąd liczysz sam</div><pre class="pz-kod">mse_wzor = np.mean((y_hat - y) ** 2)\nw = w - eta * 2 * X.T @ (y_hat - y) / n\nb = b - eta * 2 * (y_hat - y).mean()</pre></div>'
        + '<div><div class="lab-etyk" style="margin:0 0 4px">BIBLIOTEKA (sklearn) — tylko mierzy błąd</div><pre class="pz-kod">' + esc(_K('mse_sklearn = mean_squared_error(y, y_hat)\n# gradientu sklearn tu nie liczy —\n# modele liczą go same w fit')) + '</pre></div></div>'
        + '<div class="pz-tabela"><table class="ml-tab"><tr><th>krok</th><th>MSE wzorem</th><th>MSE sklearn</th><th></th></tr>' + p.h.filter((x, j) => j < 5 || j === p.h.length - 1 || (j + 1) % 10 === 0).map(x => '<tr><td>' + x[0] + '</td><td>' + fx(x[1], 4) + '</td><td>' + fx(x[2], 4) + '</td><td>' + (Math.abs(x[1] - x[2]) <= 1e-9 * Math.max(1, Math.abs(x[1])) ? '✓ równe' : '✗') + '</td></tr>').join('') + '<tr><td>dno</td><td colspan="2">' + fx(p.dno, 4) + ' (LinearRegression)</td><td></td></tr></table></div>'
        + '<div class="' + (rosnie ? 'pz-blad' : 'pz-co') + '">' + (zg ? '✓ W każdym kroku wzór i sklearn dają TEN SAM błąd. ' : '') + (rosnie ? '⚠ Błąd ROŚNIE — krok (eta) jest za duży albo cechy nie są skalowane. Zmniejsz eta albo dodaj StandardScaler.' : 'Błąd maleje z kroku na krok — idziemy w dół „miski”. Im więcej kroków, tym bliżej dna (LinearRegression liczy dno od razu, wzorem).') + '</div>';
    }
    if (op === 'grid' && p.par) {
      const mx = Math.max(...p.sr.filter(v => v !== null));
      h += '<div class="ml-duze"><div><b>' + f3(p.bs) + '</b><span>najlepszy wynik walidacji (CV)</span></div><div><b>' + f3(p.test) + '</b><span>najlepszy model na teście</span></div></div><div class="pz-co">Najlepsze: <code>' + esc(p.best.replace(/'\w+?__/g, "'")) + '</code> <span class="lab-leg">(w siatce z nazwą kroku: ' + esc(p.best) + ')</span></div>'
        + '<div class="pz-tabela"><table class="ml-tab"><tr><th>kombinacja (bez nazwy kroku)</th><th>średnio (CV)</th><th>±</th><th>miejsce</th></tr>' + p.par.map((x, j) => '<tr class="' + (p.rank[j] === 1 ? 'ml-naj' : '') + '"><td><code>' + esc(x.replace(/'\w+?__/g, "'")) + '</code></td><td>' + pasek(p.sr[j]) + ' ' + f3(p.sr[j]) + '</td><td>' + f3(p.std[j]) + '</td><td>' + p.rank[j] + (p.rank[j] === 1 ? ' ★' : '') + '</td></tr>').join('') + '</table></div>'
        + '<div class="lab-leg">Każda kombinacja uczona cv razy na częściach treningu. ' + p.par.length + ' kombinacji × cv=' + k.p.cv + ' = ' + p.par.length * +k.p.cv + ' uczeń (plus jedno końcowe na całym treningu).' + (mx - p.sr.filter(v => v !== null).reduce((a, b) => Math.min(a, b), 1) < 0.01 ? ' Wyniki prawie równe — ten parametr niewiele tu zmienia.' : '') + '</div>';
    }
    if (op === 'vc' && p.z) h += htmlTT(p.z.map((z, j) => ({ w: z, tr: p.tr[j], te: p.wal[j] })), 'walidacja', k.p.par1);
    return h;
  }
  const fmtV = v => typeof v === 'number' ? (Number.isInteger(v) ? String(v) : fx(v, 2)) : String(v);
  function czytaj(op, p, Rk) {
    const v = p.v;
    if (op === 'acc') return 'Model trafia w ' + Math.round(100 * v) + '% przykładów testu. ' + (Rk.I.klasy && Rk.I.y && Rk.I.y.klasy ? 'Najczęstsza klasa to ' + Math.round(100 * Math.max(...Rk.I.y.klasy.map(x => x[1])) / Rk.I.y.n) + '% danych — tyle dałoby zgadywanie „zawsze ta sama” (dodaj „model bazowy”, żeby to sprawdzić).' : '');
    if (op === 'prec') return Math.round(100 * v) + '% alarmów modelu (przewidział „pozytywną”) było trafnych.';
    if (op === 'rec') return 'Model wyłapał ' + Math.round(100 * v) + '% prawdziwych „pozytywnych”.';
    if (op === 'f1') return 'F1 = ' + f3(v) + ' — ' + (v > 0.9 ? 'precision i recall są oba wysokie.' : v > 0.7 ? 'nieźle, ale jedna z miar (precision albo recall) odstaje — zobacz je osobno.' : 'słabo: model albo dużo przeocza, albo często fałszywie alarmuje.');
    if (op === 'spec') return 'Z prawdziwych „negatywnych” model słusznie rozpoznał ' + Math.round(100 * v) + '%.';
    if (op === 'mae') return 'Średnio model myli się o ' + fx(v, 2) + ' (w jednostkach y)' + (p.sr ? ' — przy średniej |y| = ' + fx(p.sr, 1) + ' to ok. ' + Math.round(100 * v / p.sr) + '%.' : '.');
    if (op === 'rmse') return 'Typowa pomyłka z „karą” za duże błędy: ' + fx(v, 2) + '. Porównaj z MAE: im większa różnica, tym więcej dużych pomyłek.';
    if (op === 'r2') return v >= 0.8 ? 'R² = ' + f3(v) + ': model wyjaśnia większość zmienności y.' : v >= 0.3 ? 'R² = ' + f3(v) + ': model coś łapie, ale dużo zmienności zostaje niewyjaśnione.' : v >= 0 ? 'R² = ' + f3(v) + ': niewiele lepiej niż przewidywanie zawsze średniej.' : 'R² < 0: model jest GORSZY niż przewidywanie zawsze średniej.';
    if (op === 'mape') return 'Średnio myli się o ' + fx(100 * v, 1) + '% prawdziwej wartości.' + (p.zero ? ' ⚠ W y_test są zera (' + p.zero + ') — MAPE jest wtedy bez sensu.' : '');
    if (op === 'sil') return v > 0.5 ? 'Grupy są wyraźne i dobrze oddzielone.' : v > 0.25 ? 'Grupy są, ale częściowo na siebie nachodzą.' : 'Grupy prawie się nie różnią — może zła liczba grup albo brak skalowania.';
    if (op === 'ari') return v > 0.7 ? 'Grupy znalezione bez y prawie pokrywają się z prawdziwymi klasami.' : v > 0.3 ? 'Częściowa zgodność z klasami.' : 'Grupy mają niewiele wspólnego z prawdziwymi klasami — k-means szuka podobieństwa w X, nie klas.';
    return '';
  }
  // tabelka + słupki trening vs test/walidacja, z oznaczeniem przeuczenia
  function htmlTT(L, nazwaTe, par) {
    const ok = L.filter(x => typeof x.te === 'number'), best = ok.length ? ok.reduce((a, b) => b.te > a.te ? b : a) : null;
    const maxTr = Math.max(...L.filter(x => typeof x.tr === 'number').map(x => x.tr));
    let h = '<div class="pz-tabela"><table class="ml-tab ml-tt"><tr><th>' + esc(par) + '</th><th>trening</th><th>' + nazwaTe + '</th><th>różnica</th><th>ocena</th></tr>';
    L.forEach(x => { const luka = typeof x.tr === 'number' && typeof x.te === 'number' ? x.tr - x.te : null;
      const ocena = x.blad ? '✗ błąd' : luka === null ? '' : luka > 0.1 ? '⚠ przeuczenie' : best && x.te < best.te - 0.1 && luka < 0.05 ? '⚠ niedouczenie' : '';
      h += '<tr class="' + (best && x === best ? 'ml-naj' : '') + '"><td><code>' + esc(x.w) + '</code></td><td>' + pasek(x.tr) + ' ' + f3(x.tr) + '</td><td>' + pasek(x.te, LK.zielony) + ' ' + f3(x.te) + '</td><td>' + (luka === null ? '—' : f3(luka)) + '</td><td>' + (best && x === best ? (nazwaTe === 'test' ? '★ najlepszy test ' : '★ najlepsza walidacja ') : '') + ocena + '</td></tr>'; });
    h += '</table></div><div class="lab-leg">★ = najwyższy wynik na ' + (nazwaTe === 'test' ? 'teście' : 'walidacji') + '. „⚠ przeuczenie” = trening lepszy od ' + (nazwaTe === 'test' ? 'testu' : 'walidacji') + ' o więcej niż 0,1 (reguła kciuka); „⚠ niedouczenie” = oba wyniki wyraźnie słabsze od najlepszego.'
      + (maxTr <= 1.0001 ? '' : '') + '</div>';
    return h;
  }
  function htmlPor(P) {
    const k = S.kroki[S.wyb], Rk = P.R, M = Rk.M;
    let h = '<div class="pz-por"><div class="lab-leg" style="margin:0">Ten sam podział i to samo przygotowanie — model uczony osobno dla każdej wartości parametru (liczy Python). ' + (Rk.nz === 'grupy' ? 'Miara: silhouette na treningu i teście.' : Rk.nz === 'pca' ? 'Miara: ile zmienności zachowały składowe (trening).' : 'Miara: model.score — ' + (Rk.rodz === 'reg' ? 'R²' : 'accuracy') + '.') + '</div><div class="pz-por-wybor">'
      + M.par.map(d => '<button type="button" class="pz-btn' + (S.porK === d.k ? ' pelny' : '') + '" data-por2="' + d.k + '">⇄ ' + esc(d.k) + '</button>').join('') + '</div>'
      + (S.porK && window.LabParametry ? window.LabParametry.link(S.porK) : '');   // 19.10: „więcej o parametrze”
    if (P.st[S.wyb].stan !== 'run') return h + '<div class="pz-co">Krok Model się nie wykonuje — nie ma czego porównać.</div></div>';
    if (!S.porK) return h + '<div class="pz-co">Wybierz parametr powyżej.</div></div>';
    const sp = skryptPor(P);
    if (!POR || !sp || PORklucz !== sp.kod) return h + '<div class="pz-czekaj">⏳ liczę warianty w Pythonie…' + (M.id === 'mlp' || M.id === 'gb' || M.id === 'las' ? ' (ten model uczy się dłużej)' : '') + '</div></div>';
    if (POR.blad) return h + '<div class="pz-blad">' + esc(POR.blad) + '</div></div>';
    const bazaBlad = POR.r.kroki.find(x => x && x.blad);
    if (bazaBlad) return h + htmlBlad(bazaBlad.blad, '<b>✗ Dane albo podział się nie udały:</b> ') + '</div>';
    const L = POR.wart.map((v, j) => { const x = POR.r.por[j]; return { w: v, tr: x.tr, te: x.te, blad: x.blad, ost: x.ost }; });
    h += htmlTT(L, Rk.nz === 'pca' ? '—' : 'test', S.porK);
    const bl = L.filter(x => x.blad); if (bl.length) h += bl.map(x => htmlBlad(x.blad, '<b>' + esc(S.porK) + ' = ' + esc(x.w) + ':</b> ')).join('');
    const ost = [].concat(...L.map(x => (x.ost || []).map(w => Object.assign({}, w, { msg: S.porK + '=' + x.w + ': ' + w.msg }))));
    h += htmlOst(ost);
    h += '<details class="ml-war"><summary>kod każdego wariantu (to wykonuje Python)</summary>' + POR.war.map((c, j) => '<div class="lab-leg" style="margin:6px 0 2px">' + esc(S.porK) + ' = ' + esc(POR.wart[j]) + '</div><pre class="pz-kod">' + esc(c) + '</pre>').join('') + '</details>';
    return h + '</div>';
  }
  function htmlKod(P) {
    let h = '<div class="lab-etyk" style="margin:0">KOD CAŁOŚCI — importy dopisują się same</div>';
    if (S.reczny) {
      h += '<textarea class="pz-edytor" id="ml-edytor" spellcheck="false" data-kolor="python">' + esc(S.kodReczny) + '</textarea>'
        + '<div class="pz-btns"><button type="button" class="pz-btn pelny" data-ml="uruchom">▶ Uruchom</button><button type="button" class="pz-btn" data-ml="wroc">↺ Wróć do kroków</button><button type="button" class="pz-btn" data-ml="kopiuj">⧉ Kopiuj</button></div>'
        + '<div class="lab-leg">Spróbuj np. usunąć jedną linię importu i uruchomić — zobaczysz, jak wygląda brakujący import.</div>';
      const w = S.wynikReczny;
      if (w) h += w.czeka ? '<div class="pz-czekaj">⏳ uruchamiam…</div>' : '<div class="lab-etyk" style="margin:10px 0 0">WYDRUK PYTHONA</div><pre class="pz-wydruk">' + esc(w.wydruk || '(brak wydruku)') + '</pre>'
        + (w.blad ? htmlBlad(w.blad, '<b>✗ Błąd:</b> ') : '') + htmlOst(w.ost);
      return h;
    }
    const kod = kodCalosci(P), wyb = S.kroki[S.wyb];
    let html = esc(kod);
    if (wyb) { const b = esc(blokKroku(wyb, S.wyb, P.st[S.wyb])); html = html.replace(b, '<span class="hl">' + b + '</span>'); }
    h += '<pre class="pz-kod" id="ml-kod">' + html + '</pre><div class="pz-btns"><button type="button" class="pz-btn" data-ml="edytuj">✎ Edytuj sam</button><button type="button" class="pz-btn" data-ml="kopiuj">⧉ Kopiuj</button><button type="button" class="pz-btn" data-ml="szuflady">🗄 Mapa szuflad sklearn</button></div>';
    if (swiezy() && R.wydruk) h += '<div class="lab-etyk" style="margin:12px 0 0">WYDRUK PYTHONA (print) — z Pythona</div><pre class="pz-wydruk">' + esc(R.wydruk.replace(/\s+$/, '')) + '</pre>';
    return h;
  }
  function htmlSzuflady() {
    const kod = kodCalosci(plan());
    const uzyte = new Set((kod.match(/^from (sklearn\.\w+) import/gm) || []).map(l => l.split(' ')[1]));
    const html = window.MLPrzewodnik && window.MLPrzewodnik.szufladyHtml ? window.MLPrzewodnik.szufladyHtml(uzyte) : '<p class="lab-leg">Mapa szuflad jest w przewodniku ML (Kompendium → Uczenie maszynowe).</p>';
    return '<div class="lab-karta ml-szuf"><div class="pz-dg"><div class="lab-etyk">🗄 MAPA SZUFLAD SKLEARN — gdzie co leży (podświetlone = używane w Twoim kodzie)</div><button type="button" class="pz-btn" data-ml="szuflady">✕ zamknij</button></div>' + html + '</div>';
  }

  // ---------------------------------------------------------------- zdarzenia
  function dodajKrok(op, P) {
    const o = O[op], R = P.R;
    if (o.dla) { const pw = o.dla({ rodz: R.rodz, nz: R.nz, I: R.I }); if (pw) return; }
    const juz = S.kroki.findIndex(k => k.op === op);
    if (juz >= 0) { S.wyb = juz; return; }
    if ((o.etap >= 5) && !S.kroki.some(k => k.op === 'model')) return;
    const k = nowyKrok(op);
    if (op === 'podzial') { k.p = { test_size: '0.25', random_state: '42', stratify: 'y' }; if (R.rodz === 'klas' && !R.nz) k.dod.add('stratify'); }
    uzupelnij(k, R);
    let poz = S.kroki.length; for (let i = 0; i < S.kroki.length; i++) if (O[S.kroki[i].op].etap > o.etap) { poz = i; break; }
    S.kroki.splice(poz, 0, k); S.wyb = poz;
  }
  function ustawModel(id) {
    const mk = S.kroki.find(k => k.op === 'model');
    if (mk) { mk.p = { m: id }; mk.dod = new Set(); S.wyb = S.kroki.indexOf(mk); }
    else { const k = nowyKrok('model', { m: id }); let poz = S.kroki.length; for (let i = 0; i < S.kroki.length; i++) if (O[S.kroki[i].op].etap > 3) { poz = i; break; } S.kroki.splice(poz, 0, k, nowyKrok('fit')); S.wyb = poz; }
    S.porK = null; if (S.zakl === 'por') S.zakl = 'wynik';
  }
  // po zmianie danych: dopasuj model i miary do nowego rodzaju y
  function poZmianieDanych(stary) {
    const I = infoJS(), nowy = rodzaj(I);
    const pod = S.kroki.find(k => k.op === 'podzial'); if (pod) { if (nowy === 'klas') pod.dod.add('stratify'); else pod.dod.delete('stratify');
      if (S.zr !== 'tab' && zbior(S.zr).czas) { pod.dod.add('shuffle'); pod.p.shuffle = 'False'; } else pod.dod.delete('shuffle'); }
    if (S.cechy !== 'wszystkie' && !(I.wsz || []).includes(S.kolX)) S.kolX = S.zr === 'tab' ? (I.wsz || []).find(c => c !== S.y) || '' : zbior(S.zr).k0;
    if (stary === nowy) return;
    const mk = S.kroki.find(k => k.op === 'model'), M = mk && modelDef(mk.p.m);
    if (M && !M.nz && !M[nowy]) { mk.p = { m: nowy === 'reg' ? 'reglin' : 'logreg' }; mk.dod = new Set(); }
    const Rk = { rodz: nowy, nz: M && M.nz, I };
    S.kroki = S.kroki.filter(k => O[k.op].etap < 5 || !O[k.op].dla || !O[k.op].dla(Rk));
    if (!S.kroki.some(k => O[k.op].etap === 5) && S.kroki.some(k => k.op === 'model')) S.kroki.push(nowyKrok(nowy === 'reg' ? 'r2' : 'acc'));
    S.wyb = Math.min(S.wyb, S.kroki.length - 1);
  }
  function zmienZrodlo(zr) {
    if (zr === S.zr || (zr === 'tab' && !S.tab)) return;
    const stary = rodzaj(infoJS());
    S.zr = zr; S.drop = '(żadna)'; S.cechy = 'wszystkie'; S.rodzaj = 'auto';
    if (zr !== 'tab') S.kolX = zbior(zr).k0;
    poZmianieDanych(stary); S.porK = null; zmiana();
  }
  function zmiana(opc) { opc = opc || {}; rysujWszystko(opc.param); zaplanuj(opc.ms); }
  function kopiuj(b, tekst) { const ok = () => { const t = b.textContent; b.textContent = '✓ Skopiowano'; setTimeout(() => { b.textContent = t; }, 1400); }; if (navigator.clipboard) navigator.clipboard.writeText(tekst).then(ok, ok); else ok(); }

  function podepnij() {
    root.addEventListener('click', e => {
      const u = e.target.closest && e.target.closest('[data-usp]');
      if (u && root.contains(u)) { e.preventDefault(); const k = S.kroki[S.wyb], d = u.dataset.usp; k.dod.delete(d); if (d === 'par2') k.dod.delete('war2'); if (k.op === 'model') { const M = modelDef(k.p.m), pd = M && M.par.find(x => x.k === d); if (pd) k.p[d] = pd.dom; } else { const pd = parDefs(k, plan().R).find(x => x.k === d); if (pd && pd.dom !== undefined) k.p[d] = pd.dom; } zmiana(); return; }
      const b = e.target.closest ? e.target.closest('button, li[data-i]') : null; if (!b || !root.contains(b)) return;
      const zamknij = () => document.querySelectorAll('.lab-m.otw').forEach(x => x.classList.remove('otw'));
      if (b.dataset.zr) { zmienZrodlo(b.dataset.zr); return; }
      if (b.dataset.dodaj) { if (b.classList.contains('wyl')) return; zamknij(); dodajKrok(b.dataset.dodaj, plan()); S.porK = null; if (S.zakl === 'por') S.zakl = 'wynik'; zmiana(); return; }
      if (b.dataset.model) { if (b.classList.contains('wyl')) return; zamknij(); ustawModel(b.dataset.model); zmiana(); return; }
      if (b.dataset.par) { const k = S.kroki[S.wyb], d = b.dataset.par; if (k.dod.has(d)) { k.dod.delete(d); if (d === 'par2') k.dod.delete('war2'); } else { k.dod.add(d); if (d === 'par2') k.dod.add('war2'); } zamknij(); zmiana(); return; }
      if (b.dataset.por || b.dataset.por2) { const d = b.dataset.por || b.dataset.por2; zamknij();
        if (b.dataset.por2 && S.porK === d && S.zakl === 'por' && b.classList.contains('porbtn')) S.zakl = 'wynik'; else { S.porK = d; S.zakl = 'por'; }
        rysujParam(); rysujWynik(); liczPor(); return; }
      if (b.dataset.del !== undefined) { e.stopPropagation(); const k = S.kroki[+b.dataset.del]; S.kroki.splice(+b.dataset.del, 1); if (k.op === 'model') S.kroki = S.kroki.filter(x => x.op !== 'fit'); S.wyb = Math.min(S.wyb, S.kroki.length - 1); S.porK = null; if (S.zakl === 'por') S.zakl = 'wynik'; zmiana(); return; }
      if (b.dataset.zakl) { if (b.disabled) return; S.zakl = b.dataset.zakl; rysujParam(); rysujWynik(); if (S.zakl === 'por') liczPor(); return; }
      if (b.dataset.ml === 'uwagi') { S.uwagi = !S.uwagi; rysujWynik(); rysujDane(); return; }
      if (b.dataset.ml === 'szuflady') { S.szuflady = !S.szuflady; rysujDane(); if (S.szuflady) { const el = $('#ml-szuflady'); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' }); } return; }
      if (b.dataset.ml === 'kopiuj') { kopiuj(b, S.reczny ? (($('#ml-edytor') || {}).value || '') : kodCalosci(plan())); return; }
      if (b.dataset.ml === 'edytuj') { S.reczny = true; S.kodReczny = kodCalosci(plan()); S.wynikReczny = null; rysujWynik(); return; }
      if (b.dataset.ml === 'wroc') { S.reczny = false; S.wynikReczny = null; rysujWynik(); return; }
      if (b.dataset.ml === 'uruchom') { S.kodReczny = ($('#ml-edytor') || {}).value || ''; S.wynikReczny = { czeka: true }; rysujWynik();
        uruchomPy(PY + '\n_ml_wolny(' + Q(S.kodReczny) + ')').then(r => { S.wynikReczny = r; }, err => { S.wynikReczny = { wydruk: '', blad: { typ: 'Błąd', msg: String(err && err.message || err) }, ost: [] }; }).then(() => { if (S.reczny) rysujWynik(); }); return; }
      if (b.tagName === 'LI' && b.dataset.i !== undefined) { if (e.target.dataset && e.target.dataset.on !== undefined) return; S.wyb = +b.dataset.i; S.porK = null; if (S.zakl === 'por') S.zakl = 'wynik'; S.uwagi = false; rysujWszystko(); }
    });
    root.addEventListener('change', e => {
      const n = e.target;
      if (n.dataset.on !== undefined) { S.kroki[+n.dataset.on].on = n.checked; zmiana(); return; }
      if (n.dataset.mld) { const stary = rodzaj(infoJS()); const k = n.dataset.mld; S[k] = n.value;
        if (k === 'cechy' && n.value !== 'wszystkie' && !S.kolX) S.kolX = S.zr === 'tab' ? S.tab.kol.find(c => c !== S.y) : zbior(S.zr).k0;
        if (k === 'y') { if (S.drop === S.y) S.drop = '(żadna)'; if (S.kolX === S.y) S.kolX = S.tab.kol.find(c => c !== S.y); }
        if (k === 'y' || k === 'rodzaj') poZmianieDanych(k === 'rodzaj' ? null : stary);
        zmiana(); return; }
      if (n.dataset.mmodel) { ustawModel(n.value); zmiana(); return; }
      if (n.dataset.pk && n.tagName === 'SELECT') { const k = S.kroki[S.wyb]; k.p[n.dataset.pk] = n.value; if (k.op === 'grid' || k.op === 'vc') { if (n.dataset.pk === 'par1') k._wDla = ''; if (n.dataset.pk === 'par2') k._w2Dla = ''; } zmiana(); }
    });
    root.addEventListener('input', e => {
      const n = e.target;
      if (n.id === 'ml-edytor') { S.kodReczny = n.value; return; }
      if (n.dataset.pk && n.tagName === 'INPUT') { const k = S.kroki[S.wyb]; k.p[n.dataset.pk] = n.value; if (n.dataset.pk === 'war1') k._wDla = k.p.par1 + '|' + k.p.m; zmiana({ ms: 600, param: false }); }
    });
  }

  // tabela z Piaskownicy → dane Warsztatu (T = migawka DataFrame: {kol, wier, dt})
  function wczytajTabele(T, opis) {
    if (!T || T.t !== 'df' || !T.kol || T.kol.length < 2) return false;
    const stary = rodzaj(infoJS());
    const wier = T.wier.slice(0, MAX_TAB);
    S.tab = { kol: T.kol.slice(), wier, dt: Object.assign({}, T.dt), opis: (opis || 'wynik kroków') + (T.wier.length > MAX_TAB ? ', pierwsze ' + MAX_TAB + ' wierszy' : '') };
    S.zr = 'tab'; S.y = T.kol[T.kol.length - 1]; S.cechy = 'wszystkie'; S.drop = '(żadna)'; S.rodzaj = 'auto'; S.kolX = T.kol[0];
    poZmianieDanych(stary); S.porK = null;
    if (root && root.isConnected) zmiana();
    return true;
  }
  function ustawKarte(arg) {   // #laboratorium/ml/<karta albo id modelu>
    const m = modelDef(arg) || MODELE.find(x => x.karta === arg); if (!m) return;
    const I = infoJS(), rz = rodzaj(I);
    if (!m.nz && !m[rz]) { const z = m.reg ? 'diabetes' : 'breast_cancer'; if (S.zr !== z) { const st = rz; S.zr = z; S.kolX = zbior(z).k0; S.cechy = 'wszystkie'; S.drop = '(żadna)'; S.rodzaj = 'auto'; poZmianieDanych(st); } }
    ustawModel(m.id);
  }

  window.LabWarsztatML = {
    widok(cont) {
      root = document.createElement('div'); root.className = 'pz ml'; cont.appendChild(root);
      root.innerHTML = '<h1 class="lab-h1">Warsztat ML</h1>'
        + '<p class="lab-pod">Cały projekt uczenia maszynowego krok po kroku, w kolejności <a href="#ml/mapa">mapy pracy</a>: dane → podział → przygotowanie → model → ocena → strojenie. Wybierasz z rozwijanych list, parametry dokładasz do kroku, a „⇄ porównaj” pokazuje trening vs test dla każdej wartości. Wyniki liczy prawdziwy Python (scikit-learn) — dokładnie ten kod, który widzisz w zakładce „Kod”. <span class="pz-info" id="ml-py"></span></p>'
        + '<div class="lab-karta" id="ml-dane"></div><div id="ml-szuflady"></div>'
        + '<div class="lab-menu ml-menu" id="ml-menu"></div>'
        + '<div class="pz-siatka"><div class="lab-karta pz-kroki"><div class="lab-etyk">ZASTOSOWANE KROKI</div><ol id="ml-lista"></ol><div class="lab-leg">Klik = pokaż krok · ☐ = wyłącz · ✕ = usuń. Kroki ustawiają się same w kolejności mapy pracy.</div></div>'
        + '<div class="lab-karta" id="ml-prawy"><div class="lab-etyk" id="ml-tyt">WYNIK</div><div id="ml-param"></div><div class="pz-zakl" id="ml-zakl" role="tablist"></div><div id="ml-tresc"></div></div></div>';
      podepnij();
      rysujWszystko(true);
      zaplanuj(0);
      pyodide().then(() => { if (root && root.isConnected) rysujWynik(); });
    },
    wczytajTabele, ustawKarte,
    test: { plan, stan: S, kod: () => kodCalosci(plan()), wynik: () => R, por: () => POR, skrypt: () => skrypt(plan()), skryptPor: () => { const s = skryptPor(plan()); return s ? s.kod : null; }, O, MODELE, IMPORTY,
      // ustaw({zr, tab:{kol, wier, dt}, y, cechy, kolX, drop, rodzaj, kroki:[{op, p, dod, on}], wyb, porK, zakl})
      ustaw(c) {
        if (c.tab) { S.tab = Object.assign({ opis: 'test' }, c.tab); }
        if (c.zr) S.zr = c.zr;
        S.y = c.y !== undefined ? c.y : (S.zr === 'tab' && S.tab ? S.tab.kol[S.tab.kol.length - 1] : '');
        S.cechy = c.cechy || 'wszystkie'; S.drop = c.drop || '(żadna)'; S.rodzaj = c.rodzaj || 'auto';
        S.kolX = c.kolX !== undefined ? c.kolX : S.zr === 'tab' && S.tab ? S.tab.kol[0] : zbior(S.zr).k0;
        if (c.kroki) { S.kroki = []; const R0 = plan().R; c.kroki.forEach(x => { const k = nowyKrok(x.op, x.p || {}, x.dod); if (x.on === false) k.on = false; S.kroki.push(k); }); S.kroki.forEach(k => uzupelnij(k, plan().R)); void R0; }
        S.wyb = c.wyb !== undefined ? c.wyb : S.kroki.length - 1; S.porK = c.porK || null; S.zakl = c.zakl || 'wynik'; S.uwagi = c.uwagi !== undefined ? c.uwagi : true;
        S.reczny = false; S.szuflady = !!c.szuflady;
        zmiana(); if (S.porK) liczPor();
      },
      swiezy, porGotowe: () => { if (!S.porK) return false; const sp = skryptPor(plan()); return !!POR && !!sp && PORklucz === sp.kod && !liczyPor; },
      bladPL, ostPL, wczytajTabele },
  };
})();
