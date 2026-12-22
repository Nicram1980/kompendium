// SILNIK WYSZUKIWANIA (14.11.2026) — jeden dla wszystkich miejsc: pasek u góry (gswSzukaj),
// Pracownia → 🔍 Szukaj, auto-autor / łańcuch (WyszSemantyczna.dopasuj). Działa też w Node (test).
//
// Dwie warstwy, które się sumują:
//   1) SŁOWA — zawsze, bez internetu: polskie znaki („srednia” = „średnia”), odmiana i ucięte słowa
//      („wycinki” → wycinek, „korel” → korelacja), literówki (trigramy + odległość edycyjna, „Czy chodziło Ci o…”),
//      waga słowa wg rzadkości (IDF — „funkcja” znaczy mniej niż „ewm”), wycinanie słów „od rozmowy”
//      („pokaż mi”, „jak”, „show me”…), mały słownik znaczeń PL ↔ EN (średnia ↔ mean, ruchoma ↔ rolling…).
//   2) ZNACZENIE — gdy jest wektor zapytania (serwer Python albo model w przeglądarce): cosinus z wektorem hasła.
// Tryby zapytania: zwykłe, „jak…”, „wszystkie sposoby…” (więcej wyników, pogrupowane wg narzędzia),
// wklejony kod (hasła funkcji z kodu), wklejony błąd (hasło o przyczynie).
(function (root) {
  'use strict';

  // ---------- tekst ----------
  function fold(s) {
    return String(s || '').toLowerCase().replace(/ł/g, 'l')
      .normalize('NFD').replace(/[̀-ͯ]/g, '');
  }
  function odkoduj(s) {
    return String(s || '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
  }
  // tokeny po złożeniu: „read_csv” daje też „read” i „csv”, „np.mean” → „np”, „mean”
  function tokenyZ(foldTekst, zCzesciami) {
    const out = [];
    for (const t of foldTekst.split(/[^a-z0-9_]+/)) {
      if (!t) continue;
      out.push(t);
      if (zCzesciami && t.indexOf('_') >= 0) for (const p of t.split('_')) if (p.length >= 2) out.push(p);
    }
    return out;
  }
  // części nazw z podkreśleniem („mean” z „mean_absolute_error”) — liczą się słabiej niż całe słowo
  function czesci(foldTekst) {
    const out = [];
    for (const t of foldTekst.split(/[^a-z0-9_]+/)) if (t.indexOf('_') >= 0) for (const p of t.split('_')) if (p.length >= 2) out.push(p);
    return out;
  }

  // Słowa „od rozmowy” — nie niosą tematu (wycinane z zapytania).
  const STOP = new Set(('jak jaki jaka jakie jakiej jakim czy sie nie dla lub oraz albo jest sa to co na do ze z w we o i a od po przy '
    + 'tak ten ta te tym tego tej mi mnie moge mozna mam chce chcialbym potrzebuje prosze pokaz pokazac wyswietl daj podaj '
    + 'wszystkie wszystkich wszelkie rozne roznych inne sposoby sposob sposobu sposobow sposobem sposobami metody metoda metod metodach metodami metode zrobic robi robic uzyc uzywac uzywajac '
    + 'policzyc obliczyc liczyc liczenia liczy obliczenia obliczanie znalezc gdzie kiedy aby zeby by bo ktory ktora ktore ktorych '
    + 'the a an of to in on for with how do does can i me my show all ways way what is are compute calculate get find make use using '
    + 'please give list napisac napisz stworzyc utworzyc').split(' '));
  // 14.11 (czat 4): w trybie „wszystkie” także „rodzaje / typy / kinds of” to słowa od rozmowy („rodzaje wykresów” ≠ „typy danych”)
  const STOP_WSZ = new Set('rodzaje rodzaj rodzajow rodzajach typy typ typow kinds kind types type'.split(' '));
  // Nazwy narzędzi — tylko kontekst (słabsza waga), żeby „pandas loc” nie wygrywało każdym hasłem z „pandas”.
  const KONTEKST = new Set('pandas numpy python sql scipy stats sklearn matplotlib seaborn ramka ramki ramce tablica tablicy dataframe series kolumna kolumny kolumnie tabela tabeli tabele tabelka df np pd plt sns'.split(' '));

  // Mały słownik znaczeń (PL ↔ EN, skróty). Klucz = słowo zapytania (po fold); wartości = słowa, które też liczymy.
  // Pełne synonimy PL + EN w hasłach dojdą w kroku „Wyszukiwarka semantyczna — czat 2”.
  const ZNACZENIA = {};
  [
    ['srednia', 'srednie', 'sredniej', 'srednio', 'mean', 'average', 'avg', 'nanmean'],
    ['suma', 'sumy', 'sume', 'sumowanie', 'sumowania', 'sumowac', 'zsumowac', 'sumuj', 'sum'],
    ['ruchoma', 'ruchomej', 'kroczaca', 'moving', 'rolling'],
    ['wykladnicza', 'wykladniczej', 'exponential', 'exp', 'ema', 'ewm'],
    ['mediana', 'median'],
    ['odchylenie', 'deviation', 'std', 'stdev'],
    ['wariancja', 'variance', 'var'],
    ['brak', 'braki', 'brakujace', 'brakujacych', 'missing', 'nan', 'null', 'isna', 'isnull', 'fillna', 'dropna'],
    ['duplikat', 'duplikaty', 'duplicate', 'duplicates', 'drop_duplicates', 'duplicated'],
    ['usun', 'usunac', 'usuwanie', 'remove', 'delete', 'drop'],
    ['sortowanie', 'sortowac', 'posortowac', 'sortuj', 'sort', 'sorting', 'sort_values', 'sorted'],
    ['korelacja', 'korelacji', 'correlation', 'corr', 'corrcoef'],
    ['macierz', 'matrix'],
    ['pomylek', 'confusion', 'confusion_matrix'],
    ['podzial', 'podzielic', 'split', 'train_test_split'],
    ['treningowe', 'treningowy', 'trening', 'train', 'training'],
    ['tempo', 'rate', 'learning_rate'],
    ['uczenia', 'learning'],
    ['wczytac', 'wczytaj', 'wczytywanie', 'read', 'load', 'read_csv'],
    ['plik', 'file'],
    ['polaczyc', 'laczenie', 'zlaczenie', 'merge', 'join', 'combine', 'concat'],
    ['wykres', 'plot', 'chart', 'graph'],
    ['slupkowy', 'slupki', 'bar', 'barplot', 'barh'],
    ['zaokraglanie', 'zaokraglic', 'zaokraglenie', 'round', 'rounding'],
    ['wycinek', 'wycinki', 'wycinanie', 'slice', 'slicing', 'fragment', 'kawalek', 'czesc'],
    ['zliczyc', 'zliczanie', 'count', 'value_counts', 'counts'],
    ['grupowanie', 'grupuj', 'pogrupowac', 'group', 'groupby'],
    ['odstajace', 'odstajaca', 'outlier', 'outliers'],
    ['przeuczenie', 'overfitting', 'overfit'],
    ['kopia', 'copy'],
    ['petla', 'petle', 'loop', 'for', 'while'],
    ['sigmoidalna', 'sigmoida', 'sigmoid', 'logistic', 'expit'],
    ['funkcja', 'funkcje', 'funkcje', 'function', 'def', 'zdefiniowac', 'definiowanie'],
    ['kolumna', 'column', 'columns'],
    ['wiersz', 'wiersze', 'row', 'rows'],
    ['standaryzacja', 'standardize', 'standardization', 'standardscaler', 'zscore'],
    ['normalizacja', 'normalize', 'normalization', 'minmaxscaler'],
    ['histogram', 'hist', 'histplot'],
    ['przestawna', 'pivot', 'pivot_table'],
  ].forEach(gr => gr.forEach(w => { ZNACZENIA[w] = (ZNACZENIA[w] || []).concat(gr.filter(x => x !== w)); }));

  // Tryb „wszystkie sposoby”: rodzina narzędzi do tej samej czynności (Python / NumPy / pandas / SQL…).
  const RODZINY = {};
  [
    [['srednia', 'srednie', 'sredniej', 'mean', 'average'], ['mean', 'average', 'avg', 'nanmean', 'rolling', 'ewm', 'expanding', 'sum', 'len', 'statistics', 'fmean']],
    [['suma', 'sumy', 'sum', 'sumowanie'], ['sum', 'cumsum', 'nansum', 'agg', 'add', 'einsum']],
    [['sortowanie', 'sortowac', 'posortowac', 'sort'], ['sort', 'sorted', 'sort_values', 'sort_index', 'order', 'argsort', 'nlargest', 'nsmallest']],
    [['braki', 'brak', 'brakujace', 'missing', 'nan'], ['isna', 'isnull', 'fillna', 'dropna', 'interpolate', 'ffill', 'bfill', 'simpleimputer', 'notna', 'isnan']],
    [['duplikaty', 'duplikat', 'duplicates', 'unikalne'], ['drop_duplicates', 'duplicated', 'unique', 'nunique', 'distinct', 'set']],
    [['laczenie', 'polaczyc', 'zlaczenie', 'join', 'merge'], ['merge', 'join', 'concat', 'union', 'hstack', 'vstack', 'concatenate']],
    [['zliczanie', 'zliczyc', 'count', 'policz'], ['count', 'value_counts', 'counter', 'size', 'bincount', 'nunique']],
    [['filtrowanie', 'filtrowac', 'filtr', 'filter'], ['query', 'loc', 'where', 'filter', 'mask', 'isin', 'between']],
    // 14.11 (czat 4): kolejne rodziny „wszystkie sposoby na …” / „rodzaje …”
    [['wykres', 'wykresy', 'wykresow', 'wykresu', 'chart', 'charts', 'plot', 'plots'], ['plot', 'bar', 'barh', 'hist', 'histplot', 'scatter', 'scatterplot', 'pie', 'boxplot', 'violinplot', 'heatmap', 'lineplot', 'kdeplot', 'countplot', 'barplot', 'hexbin', 'fill_between', 'regplot', 'stripplot', 'swarmplot', 'contour', 'imshow', 'scatter_matrix', 'pairplot']],
    [['mediana', 'mediane', 'mediany', 'median'], ['median', 'percentile', 'quantile', 'nanmedian', 'statistics']],
    [['odchylenie', 'rozrzut', 'std', 'wariancja', 'variance'], ['std', 'var', 'sem', 'nanstd', 'stdev', 'zscore']],
    [['zaokraglanie', 'zaokraglic', 'zaokraglenie', 'round', 'rounding'], ['round', 'ceil', 'floor', 'rint', 'trunc']],
    [['skalowanie', 'standaryzacja', 'normalizacja', 'scaling', 'scale'], ['standardscaler', 'minmaxscaler', 'robustscaler', 'zscore']],
    [['korelacja', 'korelacje', 'correlation'], ['corr', 'corrcoef', 'pearsonr', 'spearmanr', 'corrwith']],
    [['kodowanie', 'zakodowac', 'encoding', 'encode'], ['get_dummies', 'onehotencoder', 'labelencoder', 'factorize', 'targetencoder']],
    [['grupowanie', 'pogrupowac', 'grupuj', 'grouping'], ['groupby', 'pivot_table', 'crosstab', 'agg', 'transform']],
    [['wczytywanie', 'wczytac', 'wczytaj', 'read', 'load'], ['read_csv', 'read_sql', 'read_sql_query', 'open', 'reader', 'dictreader', 'load_dataset']],
  ].forEach(([klucze, rodz]) => klucze.forEach(k => { RODZINY[k] = rodz; }));
  // 14.11 (czat 3): narzędzia POMOCNICZE rodziny (np. średnia w czystym Pythonie = sum(x) / len(x)) — liczą się
  // tylko w swoim narzędziu i dostają opis „po co tu są”; poza nim (pandas .sum(), SQL SUM) spadają w dół.
  // wyk: tytuły, które łapią słowo przypadkiem (AveragePooling ≠ średnia z danych).
  const RODZINY_DOD = {};
  [
    [['srednia', 'srednie', 'sredniej', 'mean', 'average'], { pom: { sum: ['Python', (window.JEZYK && window.JEZYK.en) ? 'for the mean: sum(x) / len(x)' : 'do średniej: sum(x) / len(x)'], len: ['Python', (window.JEZYK && window.JEZYK.en) ? 'for the mean: sum(x) / len(x)' : 'do średniej: sum(x) / len(x)'] }, pomin: /pool|_error|percentage|absolute|squared|precision|recall|f1|prefiks|kodowanie|target|benchmark/ }],
    // 15.11 (przegląd wszystkich rodzin): wpisy, które mają słowo rodziny, ale nie są „sposobem na …”
    [['suma', 'sumy', 'sum', 'sumowanie'], { pomin: /^add\(\)|add_all|concatenate|orm|create|duplicated/ }],
    [['odchylenie', 'rozrzut', 'std', 'wariancja', 'variance'], { pomin: /benchmark/ }],
    [['sortowanie', 'sortowac', 'posortowac', 'sort'], { pomin: /classifierchain/ }],
    [['laczenie', 'polaczyc', 'zlaczenie', 'join', 'merge'], { pomin: /rezydualne|skip connection/ }],
    [['zliczanie', 'zliczyc', 'count', 'policz'], { pomin: /rng\.|random\.|split|summary|orm|read —/ }],
    [['filtrowanie', 'filtrowac', 'filtr', 'filter'], { pomin: /scale|explain|divide|step|fill_between|read_sql|orm|read —/ }],
    [['mediana', 'mediane', 'mediany', 'median'], { pomin: /strata|loss|iqr/ }],
    [['grupowanie', 'pogrupowac', 'grupuj', 'grouping'], { pomin: /fit_transform|estymator|set_output/ }],
  ].forEach(([klucze, d]) => klucze.forEach(k => { RODZINY_DOD[k] = d; }));

  // 21.12: samo jedno słowo, które znaczy kilka rzeczy → hasło o najczęstszym znaczeniu na górze („filtr” = wiersze tabeli jak w Excelu, dopiero potem filtr w sieci CNN)
  const GLOWNE_ZNACZENIE = { ...((typeof window !== 'undefined' && window.JEZYK && window.JEZYK.en) ? { filter: 'metoda-indeksowanie-i-selekcja-danych-loc-vs-iloc-3', filters: 'metoda-indeksowanie-i-selekcja-danych-loc-vs-iloc-3' } : {}), filtr: 'metoda-indeksowanie-i-selekcja-danych-loc-vs-iloc-3', filtry: 'metoda-indeksowanie-i-selekcja-danych-loc-vs-iloc-3' };

  // Komunikat błędu → hasła o przyczynie (sprawdzane w teście: każde id musi istnieć).
  const BLEDY = [
    [/could not convert string to float|invalid literal for int|unable to parse string/i, ['metoda-pandas-leksykon-dodatkowe-18', 'metoda-obsluga-brakow-danych-3']],
    [/input (x )?contains nan|contains nan/i, ['metoda-obsluga-brakow-danych-2', 'pojecie-brakujace-dane']],
    [/could not be broadcast|shapes? .*not aligned|operands could not/i, ['pojecie-broadcasting', 'metoda-zmiana-ksztaltu-tablicy-1']],
    [/failed to converge|convergencewarning/i, ['metoda-par-max-iter', 'sp-max-iter', 'pojecie-standaryzacja']],
    [/settingwithcopy/i, ['metoda-pandas-leksykon-dodatkowe-12', 'metoda-indeksowanie-i-selekcja-danych-loc-vs-iloc-2']],
    [/no module named|modulenotfounderror|importerror/i, ['metoda-moduly-i-importy-1', 'pojecie-modul-import']],
    [/keyerror/i, ['metoda-pd-kolumny', 'metoda-slowniki-dictionaries-mapowanie-klucz-wartosc-4', 'metoda-obsluga-bledow-2']],
    [/indexerror|index out of range|out of bounds/i, ['metoda-indeksowanie-i-wycinanie-slicing-1', 'metoda-obsluga-bledow-2']],
    [/zerodivisionerror|division by zero/i, ['metoda-obsluga-bledow-2', 'metoda-obsluga-bledow-1']],
    [/nameerror|is not defined/i, ['pojecie-zmienna', 'pojecie-modul-import']],
    [/unsupported operand|can only concatenate|typeerror/i, ['metoda-obsluga-bledow-2', 'metoda-obsluga-brakow-danych-3']],
  ];

  // ---------- rodzaj i narzędzie wpisu ----------
  function rodzaj(w) {
    const id = w.id;
    if (/^sp-/.test(id)) return 'parametr';
    if (/^sa-/.test(id)) return 'atrybut';
    if (/^pojecie-/.test(id)) return 'pojęcie';
    if (/slownik-idiomy/.test(id)) return 'idiom';
    if (/^drzewko-|przewodnik|-gdzie$/.test(id)) return 'przepis';
    if (w.tab === 'leksykon') return /^metoda-/.test(id) ? 'hasło' : 'grupa haseł';
    return 'teoria';
  }
  const NARZ_KOLEJNOSC = ['Python', 'NumPy', 'pandas', 'SQL', 'Statystyka', 'Wykresy', 'ML', 'Pojęcia i teoria'];
  function narzedzie(w) {
    const id = w.id, t = w.tytul || '';
    if (w.tab !== 'leksykon') return 'Pojęcia i teoria';
    if (/(^|-)(sql|orm)(-|$)/.test(id) || /\b(SELECT|AVG|COUNT|JOIN|GROUP BY|WHERE)\b/.test(t)) return 'SQL';
    if (/(^|-)(ml|sklearn|keras|torch|nn)(-|$)/.test(id) || /model\.|sklearn|keras|torch/i.test(t)) return 'ML';
    if (/viz|wizualiz|mpl|wykres|seaborn/.test(id) || /^(plt|sns|ax)\./.test(t)) return 'Wykresy';
    if (/(^|-)(st|stat|statystyk|testowanie|rozklad|korelacja-i|30|27|28|29|33)(-|$)/.test(id) || /^stats\./.test(t)) return 'Statystyka';
    if (/(^|-)(pd|pandas)(-|$)|grupowanie|laczenie-i-tabele|wczytywanie|eksploracja|audyt|obsluga-brakow|indeksowanie-i-selekcja|podstawowe-statystyki|tworzenie-nowych-cech/.test(id)
      || /^(df|seria|pd)\.|^\.[a-z_]+\(/.test(t)) return 'pandas';
    if (/(^|-)(np|numpy|linalg)(-|$)|agregacje-statystyczne|operacje-wektorowe|zmiana-ksztaltu|tablic/.test(id) || /^np\./.test(t)) return 'NumPy';
    return 'Python';
  }

  // ---------- odległość edycyjna (Damerau, z limitem) ----------
  function odleglosc(a, b, max) {
    const la = a.length, lb = b.length;
    if (Math.abs(la - lb) > max) return max + 1;
    let p2 = null, p1 = new Array(lb + 1), c;
    for (let j = 0; j <= lb; j++) p1[j] = j;
    for (let i = 1; i <= la; i++) {
      c = new Array(lb + 1); c[0] = i; let minW = c[0];
      for (let j = 1; j <= lb; j++) {
        const k = a[i - 1] === b[j - 1] ? 0 : 1;
        let v = Math.min(p1[j] + 1, c[j - 1] + 1, p1[j - 1] + k);
        if (p2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1);
        c[j] = v; if (v < minW) minW = v;
      }
      if (minW > max) return max + 1;
      p2 = p1; p1 = c;
    }
    return p1[lb];
  }
  function lcp(a, b) { let i = 0; const n = Math.min(a.length, b.length); while (i < n && a[i] === b[i]) i++; return i; }
  const PRZEDROSTKI = ['prze', 'roz', 'po', 'wy', 'za', 'ob', 'od'];   // bez jednoliterowych (u/z/s: „sumowania” → „umowa”)

  // ---------- budowa indeksu ----------
  function zbuduj(indeks, opcje) {
    opcje = opcje || {};
    const docs = [], df = new Map(), oryg = new Map();
    const pomin = opcje.pomin || null;   // Set kluczy tab|id do pominięcia
    const typy = opcje.typy || null;     // Map tab|id → section/subsection (nagłówki działów → rodzaj „dział”)
    const zw = opcje.zw || null;         // Set id wpisów z żywym wzorem w Laboratorium
    for (const poz of indeks || []) {
      const klucz = poz.tab + '|' + poz.id;
      if (pomin && pomin.has(klucz)) continue;
      const dz = (opcje.dzieci && opcje.dzieci.get(klucz)) || null;
      const tytul = odkoduj(poz.tytul || ''), syn = odkoduj(poz.synonimy || ''), kat = odkoduj(poz.kategoria || '');
      let tresc = odkoduj(poz.tresc || '');
      // pusty nagłówek działu / grupy → treść = tytuły haseł w środku (do szukania i do linijki fragmentu)
      if (!tresc.trim() && dz) tresc = 'W środku (' + dz.length + '): ' + dz.map(x => odkoduj(x.tytul)).join(' · ');
      const ft = fold(tytul), fs = fold(syn), fk = fold(kat), fc = fold(tresc);
      const pola = { t: new Set(tokenyZ(ft, false)), s: new Set(tokenyZ(fs, false)), k: new Set(tokenyZ(fk, false)), c: new Set(tokenyZ(fc, false)) };
      const czes = { t: new Set(czesci(ft)), s: new Set(czesci(fs)), k: new Set(czesci(fk)), c: new Set(czesci(fc)) };
      const wszystkie = new Set([...pola.t, ...pola.s, ...pola.k, ...pola.c, ...czes.t, ...czes.s, ...czes.k, ...czes.c]);
      for (const t of wszystkie) df.set(t, (df.get(t) || 0) + 1);
      // oryginalna pisownia (z ogonkami) do „Czy chodziło Ci o…”
      for (const t of (tytul + ' ' + syn + ' ' + tresc).toLowerCase().split(/[^a-ząćęłńóśźż0-9_]+/)) {
        if (t.length < 3) continue; const f = fold(t); const m = oryg.get(f) || {}; m[t] = (m[t] || 0) + 1; oryg.set(f, m);
      }
      const nTyt = new Set(tokenyZ(ft, false).filter(w => w.length >= 2)).size || 1;
      // 19.11 (pkt 5): cały synonim jako fraza („test t”, „t-test”) — bez znaków, do porównania z całym zapytaniem
      const synNorm = new Set(fs.split('|').map(x => x.replace(/[^a-z0-9]/g, '')).filter(Boolean));
      docs.push({ poz, klucz, tytul, tresc, syn, dzieci: dz, pola, czes, nTyt, tytulFold: fold(tytul), rodzaj: (typy && typy.has(klucz)) ? 'dział' : rodzaj(poz), narz: narzedzie({ id: poz.id, tab: poz.tab, tytul }), zw: !!(poz.zw || (zw && zw.has(poz.id))), synNorm, pow: poz.pow || null, gl: poz.gl || null });
    }
    const N = docs.length || 1;
    const idf = t => Math.log(1 + N / (df.get(t) || N));
    const slowa = Array.from(df.keys());
    const poDl = new Map();
    for (const w of slowa) { const l = w.length; if (!poDl.has(l)) poDl.set(l, []); poDl.get(l).push(w); }
    const pisownia = f => { const m = oryg.get(f); if (!m) return f; let best = f, n = -1; for (const k in m) if (m[k] > n) { n = m[k]; best = k; } return best; };
    const poId = new Map(docs.map(d => [d.poz.id, d]));
    return { docs, df, idf, slowa, poDl, pisownia, poId, N };
  }

  // Dopasowania jednego słowa zapytania do słownika: [[słowo, waga 0..1, rodzaj]]
  function dopasowania(S, q, tryb) {
    const out = new Map();
    const dodaj = (w, m, r) => { const o = out.get(w); if (!o || o[0] < m) out.set(w, [m, r]); };
    if (S.df.has(q)) dodaj(q, 1, 'dokładne');
    if (tryb === 'kod' && S.df.has(q)) return { lista: Array.from(out, ([w, [m, r]]) => [w, m, r]), poprawka: null };
    for (const z of (ZNACZENIA[q] || [])) if (S.df.has(z)) dodaj(z, 0.9, 'znaczenie');
    if (tryb === 'wszystkie') for (const z of (RODZINY[q] || [])) if (S.df.has(z)) dodaj(z, 0.8, 'rodzina');
    const formy = [q];
    if (q.length >= 6) for (const p of PRZEDROSTKI) if (q.startsWith(p) && q.length - p.length >= 4) formy.push(q.slice(p.length));
    for (const f of formy) {
      const lf = f.length;
      if (lf < 3) continue;
      for (const [l, lista] of S.poDl) {
        if (l < 3) continue;
        for (const w of lista) {
          if (w === f) { dodaj(w, f === q ? 1 : 0.85, 'odmiana'); continue; }
          if (l > lf && w.startsWith(f)) { dodaj(w, (lf >= 4 && !S.df.has(q)) ? 0.85 : 0.6, 'początek'); continue; }   // ucięte: „korel” → korelacja (gdy „korel” samo nie jest słowem)
          if (lf >= 4 && l >= 4) {
            const p = lcp(f, w);
            // 21.12 runda 3: końcówki najwyżej 2 litery („wycinki” ~ „wycinek”), dłuższa różnica tylko przy wspólnym rdzeniu do 2 liter od końca — „przeciek” ≠ „przecinka”
            if (p >= 4 && p >= Math.max(lf, l) - 3 && p >= 0.6 * Math.min(lf, l) && (Math.max(lf, l) - p <= 2 || p >= Math.max(lf, l) - 2)) dodaj(w, 0.75, 'odmiana');
          }
        }
      }
    }
    // literówki — TYLKO gdy słowo nie ma żadnego dopasowania (odmiana / początek / znaczenie wystarczą;
    // inaczej „sumowania” ciągnęło „hamowania”, „budowania”)
    let poprawka = null;
    let maxM = 0; for (const [, v] of out) maxM = Math.max(maxM, v[0]);
    if (!S.df.has(q) && q.length >= 4 && maxM < 0.85) {
      // brak dopasowania → odległość 1–2; jest tylko słaba odmiana → wyłącznie odległość 1 („sredina” → srednia, ale nie „sumowania” → hamowania)
      const lim = out.size === 0 ? (q.length >= 7 ? 2 : 1) : 1;
      let best = null;
      for (let l = q.length - lim; l <= q.length + lim; l++) for (const w of (S.poDl.get(l) || [])) {
        const d = odleglosc(q, w, lim);
        if (d <= lim) {
          const m = d === 1 ? 0.8 : 0.6;
          dodaj(w, m, 'literówka');
          const sc = m * 10 + Math.log(1 + (S.df.get(w) || 0));
          if (!best || sc > best[1]) best = [w, sc];
        }
      }
      if (best) poprawka = best[0];
    }
    return { lista: Array.from(out, ([w, [m, r]]) => [w, m, r]), poprawka };
  }

  // ---------- analiza zapytania ----------
  function analizuj(qRaw) {
    const q = String(qRaw || '').trim();
    const f = fold(q);
    let tryb = 'zwykłe';
    const blad = /\b\w*(error|exception|warning)\b|traceback/i.test(q) && /[A-Z][a-z]+(Error|Exception|Warning)|traceback|error:/i.test(q);
    if (blad) tryb = 'błąd';
    else if (/[a-z_]\w*\s*\(|\w\.\w+|\[['"]|==|=\s*\w|lambda\s/.test(q) && !/\s\w+\s\w+\s\w+\s\w+\s\w+/.test(q.replace(/\(.*\)/, ''))) tryb = 'kod';
    else if (/\b(wszystkie|wszelkie|rozne|inne)\b.*\b(sposob\w*|metod\w*|funkcj\w*|mozliwosc\w*)\b|\ball (the )?(ways|methods|functions)\b|\bways to\b|\bna ile sposobow\b|^(jakie )?(rodzaje|typy|rodzajow|typow)\b|^(jaki )?(rodzaj|typ) (wykres|model|test|blad|bledu|join|zlacz|wykresu|modelu|testu)|\b(kinds|types) of\b/.test(f)) tryb = 'wszystkie';
    else if (/^(jak|w jaki sposob|how)\b/.test(f)) tryb = 'jak';
    let slowa;
    if (tryb === 'kod') {
      const bezNapisow = q.replace(/(["'])(?:\\.|(?!\1).)*\1/g, ' ');
      const zbior = [];
      bezNapisow.replace(/(?:\.|\b)([A-Za-z_]\w*)\s*\(/g, (m, n) => { zbior.push(n); return m; });   // wywołania
      bezNapisow.replace(/\.([A-Za-z_]\w*)/g, (m, n) => { zbior.push(n); return m; });              // atrybuty
      bezNapisow.replace(/\b([A-Za-z_]\w*)\s*=(?!=)/g, (m, n) => { zbior.push(n); return m; });     // parametry key=
      bezNapisow.replace(/\b(lambda|for|while|if|def|class|with|try|except|import|yield|return)\b/g, (m) => { zbior.push(m); return m; });
      bezNapisow.replace(/\b(np|pd|plt|sns|stats|df)\b/g, (m) => { zbior.push(m); return m; });
      slowa = Array.from(new Set(zbior.map(fold))).filter(w => w.length >= 2);
      // pełne nazwy z kropką („np.where”, „df.groupby”) — premia, gdy stoją w tytule hasła
      var nazwy = [];
      bezNapisow.replace(/\b(np|pd|plt|sns|stats|df|seria|ax|model|torch|nn|keras|math|random|re|os|json)\.([A-Za-z_]\w*)/g, (m, a, b) => { nazwy.push(fold(a + '.' + b)); return m; });
    } else if (tryb === 'błąd') {
      const typ = (q.match(/([A-Z][A-Za-z]*(?:Error|Exception|Warning))/) || [])[1] || '';
      const wiad = q.replace(/^[\s\S]*?(?:Error|Exception|Warning)\s*:?/, '').replace(/(["'])(?:\\.|(?!\1).)*\1/g, ' ');
      slowa = [fold(typ)].concat(tokenyZ(fold(wiad), false).filter(w => w.length >= 3 && !STOP.has(w))).filter(Boolean);
    } else {
      slowa = tokenyZ(f, false).filter(w => !STOP.has(w) && !(tryb === 'wszystkie' && STOP_WSZ.has(w)) && (w.length >= 2 || /\d/.test(w)));
      if (!slowa.length) slowa = tokenyZ(f, false);   // samo „for”, „in”, „x” — słowo z listy „od rozmowy” albo jedna litera to też hasło
    }
    // fraza bez słów „od rozmowy” — do premii za całą frazę w tytule
    const fraza = tokenyZ(f, false).filter(w => !STOP.has(w) && !(tryb === 'wszystkie' && STOP_WSZ.has(w))).join(' ');
    return { q, f, tryb, slowa: Array.from(new Set(slowa)), fraza, nazwy: (typeof nazwy !== 'undefined' && nazwy) || [] };
  }

  // ---------- wyszukiwanie ----------
  const POLE_WAGA = { t: 3, s: 2.5, k: 1.5, c: 1 };
  const POLA = ['t', 's', 'k', 'c'];
  const PROZA_TYT = new Set(['pojęcie', 'teoria', 'idiom']);
  const WAGA_SLOW = 1.5;   // wynik = cosinus (znaczenie) + WAGA_SLOW × słowa (test 14.11: 0,7 → top1 35/45, 1,5 → 37/45; e5 15.11: 1,5 najlepsza)
  // 15.11 (e5): cosinusy e5 są „ściśnięte” (zapytanie ↔ dowolne hasło: mediana 0,800, najlepsze 0,873 — pomiar na przeliczonych wektorach 15.11;
  // MiniLM, do którego dobrano wszystkie progi: 0,22 / 0,73 — pomiar na 51 zapytaniach testu).
  // (1) Kolejność: od cosinusa odejmujemy (mediana modelu − mediana MiniLM) → to samo przesunięcie dla każdego hasła,
  //     więc kolejność bez zmian, a próg „razem <= 0.02” i wynik 0–100 % znaczą to samo co dotąd.
  // (2) „podob” — podobieństwo w skali MiniLM (mediana i góra dopasowane), tylko do progów
  //     („to już jest w kompendium” 0,72, łańcuch 0,45); na kolejność nie wpływa.
  const SKALA_REF = [0.222, 0.725];
  const SKALA_COS = { 'intfloat/multilingual-e5-small': [0.800, 0.873] };
  function skalaCos(opcje) {
    if (opcje.skalaCos) return opcje.skalaCos;
    const E = root.EMBEDDINGI;
    return (E && SKALA_COS[E.model]) || SKALA_REF;
  }
  function podobienstwo(surowy, sk) {
    return SKALA_REF[0] + (surowy - sk[0]) * (SKALA_REF[1] - SKALA_REF[0]) / (sk[1] - sk[0]);
  }
  function szukaj(S, qRaw, opcje) {
    opcje = opcje || {};
    const A = analizuj(qRaw);
    const wynik = { tryb: A.tryb, slowa: A.slowa, poprawka: null, wyniki: [], grupy: null, bezModelu: !opcje.wektor };
    const surowe = A.f.replace(/\s+/g, ' ').trim();
    const zeZnakami = /[^a-z0-9_\s]/.test(surowe) && surowe.length >= 1;   // „a & b”, „%”, „[a:b]” — szukamy też dosłownie w tytule
    if (!A.slowa.length && !opcje.wektor && !zeZnakami) return wynik;
    // dopasowania słów
    const qs = [];
    const poprawki = [];
    let jestPoprawka = false;
    for (const w of A.slowa) {
      const D = dopasowania(S, w, A.tryb);
      // słowa nie-dokładne (odmiana, ucięte, literówka) liczą się z „rzadkością” NAJCZĘSTSZEGO z nich —
      // rzadsza końcówka („standaryzowane”) nie może wygrać z częstszą („standaryzacja”) tylko dlatego, że jest rzadka
      let rodzIdf = Infinity;
      for (const [v, , r] of D.lista) if (r !== 'dokładne' && r !== 'znaczenie' && r !== 'rodzina') rodzIdf = Math.min(rodzIdf, S.idf(v));
      // słowo spoza słownika strony, ale ze znaczeniem („sumowania” → sum): rzadka odmiana („sumowanie” w jednym synonimie) nie waży więcej niż znaczenie
      let idfZn = Infinity;
      if (!S.df.has(w)) for (const [v, , r] of D.lista) if (r === 'znaczenie') idfZn = Math.min(idfZn, S.idf(v));
      rodzIdf = Math.min(rodzIdf, idfZn);
      // słowo znane: tłumaczenie / rodzina nie może ważyć więcej niż ono samo; nieznane — nie więcej niż jego najczęstsze znaczenie
      const idfQ = S.df.has(w) ? S.idf(w) : idfZn;
      D.lista = D.lista.map(([v, mm, r]) => {
        if (r === 'dokładne') return [v, mm, r];
        if (r === 'znaczenie' || r === 'rodzina') return [v, Math.min(mm, mm * idfQ / S.idf(v)), r];
        return [v, mm * Math.min(1, rodzIdf / S.idf(v), idfQ / S.idf(v)), r];
      });
      const ref = D.lista.reduce((m, [v, mm]) => Math.max(m, mm * S.idf(v)), 0);
      const waga = (KONTEKST.has(w) ? 0.3 : 1) * (A.tryb === 'kod' && /^(np|pd|plt|sns|df|stats)$/.test(w) ? 0.3 : 1);
      if (D.lista.length) qs.push({ w, D: D.lista, ref, waga });
      poprawki.push(D.poprawka ? S.pisownia(D.poprawka) : w);
      if (D.poprawka) jestPoprawka = true;
    }
    if (jestPoprawka) wynik.poprawka = poprawki.join(' ');
    const sumRef = qs.reduce((s, x) => s + x.waga * x.ref * POLE_WAGA.t, 0) || 1;
    const wagaC = A.tryb === 'kod' ? 0.3 : 1;   // wklejony kod: liczy się nazwa funkcji w tytule, nie wzmianka w treści
    // błąd → hasła o przyczynie
    const przyczyny = new Map();
    if (A.tryb === 'błąd') BLEDY.forEach(([re, ids]) => { if (re.test(A.q)) ids.forEach((id, i) => { if (!przyczyny.has(id)) przyczyny.set(id, 0.6 - 0.05 * i - 0.02 * przyczyny.size); }); });
    const wektor = opcje.wektor || null, wek = opcje.wektory || null;   // wek: Map klucz → Float32Array
    const sk = skalaCos(opcje), przes = sk[0] - SKALA_REF[0];
    let lista = [];
    // tryb „wszystkie”: rodzina zapytania z narzędziami pomocniczymi (sum/len przy średniej)
    let dod = null, rdzen = [];
    if (A.tryb === 'wszystkie') for (const w of A.slowa) if (RODZINY_DOD[w] && RODZINY_DOD[w].pom) {
      dod = RODZINY_DOD[w];
      rdzen = (RODZINY[w] || []).filter(x => !dod.pom[x]).concat(A.slowa, ZNACZENIA[w] || []);
      break;
    }
    // 14.11 (czat 4, uwaga Marcina): „wszystkie sposoby na medianę” / „rodzaje wykresów” — liczą się hasła z narzędziem rodziny w tytule
    const rodzWsz = A.tryb === 'wszystkie' ? [...new Set(A.slowa.flatMap(w => RODZINY[w] || []))] : [];
    let pominWsz = null;   // 15.11: tytuły łapiące słowo rodziny przypadkiem (loc w rozkładach, size w losowaniu…)
    if (A.tryb === 'wszystkie') for (const w of A.slowa) if (RODZINY_DOD[w] && RODZINY_DOD[w].pomin) { pominWsz = RODZINY_DOD[w].pomin; break; }
    for (const d of S.docs) {
      if (opcje.taby && !opcje.taby.has(d.poz.tab)) continue;
      let L = 0, pokryte = 0, trafTyt = 0, wTytule = 0;
      const trafione = [];
      for (const x of qs) {
        let best = 0, bestW = null, bestPole = null;
        for (const [v, m] of x.D) {
          for (const p of POLA) {
            let pole = 0;
            if (d.pola[p].has(v)) pole = POLE_WAGA[p]; else if (d.czes[p].has(v)) pole = POLE_WAGA[p] * 0.55;
            if (!pole) continue;
            if (p === 'c') pole *= wagaC;
            // 15.11 (uwaga Marcina, „srednia”): słowo zapytania w DŁUGIM tytule to wzmianka („Kodowanie średnią celu…”),
            // nie hasło o tym — przy zapytaniu z jednego słowa tytuł-zdanie pojęcia/teorii z 4+ słowami waży mniej (niżej niż synonim hasła);
            // tytuły-kod haseł („seria.ewm(span).mean()”) bez zmian
            if (p === 't' && qs.length === 1 && d.nTyt >= 4 && PROZA_TYT.has(d.rodzaj)) pole *= 0.6;
            const s = m * pole * S.idf(v);
            if (s > best) { best = s; bestW = v; bestPole = p; }
            break;
          }
        }
        if (best > 0) {
          L += x.waga * best; pokryte++; trafione.push(bestW);
          if (bestPole === 't' || bestPole === 's') trafTyt++;
          if (bestPole === 't' && d.pola.t.has(bestW)) wTytule++;
        }
      }
      L = L / sumRef;
      // 19.11 (pkt 5): zapytanie = cały synonim wpisu („test t” → ttest_ind) — jak całe zapytanie w tytule
      const frazaN = A.fraza.replace(/[^a-z0-9]/g, '');
      const synDokl = frazaN.length >= 3 && d.synNorm.has(frazaN);
      if (synDokl) L += 0.4;
      if (A.tryb === 'zwykłe' && GLOWNE_ZNACZENIE[A.fraza] === d.poz.id) L += 0.8;
      // tytuł „o tym”: ile słów tytułu pokrywa zapytanie (krótki tytuł = hasło główne, nie wzmianka)
      if (wTytule) L += 0.12 * Math.min(1, wTytule / d.nTyt);
      if (qs.length) {
        L += 0.15 * (pokryte / qs.length) * (pokryte === qs.length ? 1 : 0.5);
        for (const nz of A.nazwy) if (d.tytulFold.indexOf(nz) >= 0) L += 0.3 / A.nazwy.length;
        if (A.fraza.length >= 3 && d.tytulFold.indexOf(A.fraza) >= 0) {
          L += d.tytulFold.replace(/[^a-z0-9]/g, '') === A.fraza.replace(/[^a-z0-9]/g, '') ? 0.4 : 0.25;
          if (d.tytulFold.startsWith(A.fraza)) L += 0.08;
        }
      }
      if (zeZnakami && A.tryb !== 'błąd') {
        const tf = d.tytulFold, sf = fold(d.syn);
        if (tf.indexOf(surowe) >= 0) { L += tf.trim() === surowe ? 0.6 : 0.35; pokryte = Math.max(pokryte, 1); }
        else if (sf && sf.indexOf(surowe) >= 0) { L += 0.25; pokryte = Math.max(pokryte, 1); }
      }
      let cos = null, podob = null;
      if (wektor && wek) {
        const v = wek.get(d.klucz);
        if (v && v.length === wektor.length) { let s = 0; for (let i = 0; i < v.length; i++) s += wektor[i] * v[i]; cos = s - przes; podob = podobienstwo(s, sk); }
      }
      let razem = cos === null ? L : cos + (opcje.wagaSlow != null ? opcje.wagaSlow : WAGA_SLOW) * L;
      if (przyczyny.has(d.poz.id)) razem += przyczyny.get(d.poz.id) + 0.5;
      if (razem <= 0.02 && !przyczyny.has(d.poz.id)) continue;
      if (cos === null && pokryte === 0 && !przyczyny.has(d.poz.id)) continue;
      // rodzaj wpisu
      const r = d.rodzaj;
      let mn = 1;
      if (r === 'parametr' || r === 'atrybut') mn = A.tryb === 'kod' ? (trafTyt ? 1 : 0.8) : (trafTyt ? 0.85 : 0.75);
      if (r === 'idiom') mn = 0.85;
      if (r === 'grupa haseł' || r === 'dział') mn = 0.97;
      if (A.tryb === 'jak') mn *= (r === 'hasło' || r === 'przepis') ? 1.12 : (r === 'pojęcie' ? 0.92 : 1);
      if (A.tryb === 'kod') mn *= r === 'hasło' ? 1.15 : (r === 'pojęcie' || r === 'teoria' ? 0.8 : 1);
      if (A.tryb === 'wszystkie') mn *= r === 'hasło' ? 1.1 : (r === 'parametr' || r === 'atrybut' ? 0.5 : (r === 'pojęcie' || r === 'teoria' || r === 'idiom' ? 0.6 : 1));
      const pozR = rodzWsz.findIndex(x => d.pola.t.has(x));   // 15.11: całe słowo tytułu (nie część: add ≠ add_subplot, set ≠ set_title, count ≠ perf_counter)   // kolejność w rodzinie = od podstawowych (plot, bar, hist…)
      const wRodz = pozR >= 0;
      if (rodzWsz.length && (r === 'parametr' || r === 'atrybut')) continue;   // 15.11: parametr to nie „sposób na …”
      if (pominWsz && pominWsz.test(d.tytulFold)) continue;
      if (rodzWsz.length) mn *= wRodz ? 1 + 1.5 * (1 - pozR / rodzWsz.length) : 0.25;
      let uwaga = '';
      if (dod) {
        const tt = d.pola.t;
        if (dod.wyk && dod.wyk.test(d.tytulFold)) mn *= 0.2;
        else if (!rdzen.some(x => tt.has(x))) {
          const pom = Object.keys(dod.pom).find(x => tt.has(x));
          if (pom) { if (dod.pom[pom][0] === d.narz) uwaga = dod.pom[pom][1]; else continue; }   // 15.11: pandas .sum() / .str.len() nie są sposobem na średnią
        }
      }
      razem *= mn;
      // „naprawdę pasuje”: każde słowo zapytania w tytule / synonimie albo całe zapytanie = synonim
      const realne = synDokl || (qs.length > 0 && trafTyt === qs.length);
      lista.push({ d, wynik: razem, cos, podob, L, trafione, uwaga, wRodz, realne, pelne: qs.length > 0 && pokryte === qs.length });
    }
    lista.sort((a, b) => b.wynik - a.wynik);
    if (A.tryb === 'zwykłe' || A.tryb === 'jak') lista = paryHasloPojecie(lista);
    // „wszystkie sposoby” z rodziną: tylko hasła z narzędziem rodziny (gdy jest ich co najmniej 3) — bez „loc / scale” przy skalowaniu cech
    if (rodzWsz.length && lista.filter(x => x.wRodz).length >= 3) lista = lista.filter(x => x.wRodz);
    const ile = opcje.n || (A.tryb === 'wszystkie' ? 30 : 20);
    const top = lista.slice(0, ile);
    wynik.wyniki = top.map(x => ({
      tab: x.d.poz.tab, id: x.d.poz.id, tytul: x.d.tytul, rodzaj: x.d.rodzaj, narzedzie: x.d.narz, zw: x.d.zw,
      wynik: x.wynik, cos: x.cos, podob: x.podob, slowa: x.L, pelne: x.pelne, trafione: x.trafione, poz: x.d.poz, tresc: x.d.tresc, dzieci: x.d.dzieci,
      syn: x.d.syn, uwaga: x.uwaga, para: x.para || null,
    }));
    if (A.tryb === 'wszystkie') {
      const g = new Map();
      for (const w of wynik.wyniki) { if (!g.has(w.narzedzie)) g.set(w.narzedzie, []); g.get(w.narzedzie).push(w); }
      wynik.grupy = NARZ_KOLEJNOSC.filter(n => g.has(n)).map(n => ({ narzedzie: n, wyniki: g.get(n) }));
    }
    return wynik;
  }

  // 19.11 (pkt 5, Marcin): para „hasło + pojęcie”. Gdy pasuje i hasło Leksykonu, i pojęcie Słownika, które do tego hasła linkuje
  // (pole pow w indeksie) — hasło NA GÓRZE, pojęcie zaraz pod nim (para: id hasła; widok: „📖 w Słowniku: …”).
  // Hasło idzie w górę tylko, gdy naprawdę pasuje (tytuł / synonim); pojęcie bez takiego hasła („przeuczenie”) zostaje, gdzie było.
  // Teoria (stare bloki Kompendium) zawsze pod hasłami i pojęciami. Procent (wynik) nadal maleje od góry.
  function paryHasloPojecie(lista) {
    const poId = new Map(lista.map(x => [x.d.poz.id, x]));
    const uzyte = new Set(), out = [];
    const hasloDla = P => {
      // 19.11: najpierw hasło GŁÓWNE pojęcia (pole gl, _radar/glowne_hasla.py) — gdy naprawdę pasuje (tytuł / synonim)
      const G = P.d.gl && poId.get(P.d.gl);
      if (G && !uzyte.has(G) && G.d.rodzaj === 'hasło' && G.realne) return G;
      let best = null;   // inaczej najlepiej pasujące z haseł, do których linkuje pojęcie
      for (const id of P.d.pow || []) { const H = poId.get(id); if (H && !uzyte.has(H) && H.d.rodzaj === 'hasło' && H.realne && (!best || H.wynik > best.wynik)) best = H; }
      return best;
    };
    const naj = H => { let best = null; for (const x of lista) if (!uzyte.has(x) && x.d.rodzaj === 'pojęcie' && x.realne && (x.d.pow || []).includes(H.d.poz.id) && (!best || x.wynik > best.wynik)) best = x; return best; };
    const para = (H, P) => {
      uzyte.add(H); uzyte.add(P);
      H.wynik = Math.max(H.wynik, P.wynik);
      out.push(H, Object.assign(P, { wynik: H.wynik, para: H.d.poz.id }));
    };
    for (const x of lista) {
      if (uzyte.has(x)) continue;
      if (x.d.rodzaj === 'pojęcie' && x.realne) { const H = hasloDla(x); if (H) { para(H, x); continue; } }
      if (x.d.rodzaj === 'hasło' && x.realne) {
        const P = naj(x);
        if (P) {
          // 19.11: pojęcie ma INNE hasło główne, które też naprawdę pasuje → para z głównym (np.histogram ustępuje plt.hist)
          const G = P.d.gl && P.d.gl !== x.d.poz.id ? poId.get(P.d.gl) : null;
          if (G && !uzyte.has(G) && G.d.rodzaj === 'hasło' && G.realne) { para(G, P); uzyte.add(x); out.push(x); continue; }
          para(x, P); continue;
        }
      }
      uzyte.add(x); out.push(x);
    }
    const bezTeorii = out.filter(x => x.d.rodzaj !== 'teoria'), teoria = out.filter(x => x.d.rodzaj === 'teoria');
    let min = Infinity;
    for (const x of bezTeorii) min = Math.min(min, x.wynik);
    for (const x of teoria) { if (x.wynik > min) x.wynik = min * 0.999; min = Math.min(min, x.wynik); }
    return bezTeorii.concat(teoria);
  }

  // Fragment treści z podświetlonymi słowami (bezpieczny HTML).
  function esc(t) { return String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  function podswietl(tekst, trafione) {
    if (!tekst) return '';
    const f = fold(tekst);
    const zakresy = [];
    for (const t of (trafione || [])) {
      if (!t || t.length < 2) continue;
      const re = new RegExp('(^|[^a-z0-9_])(' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[a-z0-9_]*)', 'g');   // całe słowo („suma”, nie „sum|a”)
      let m; while ((m = re.exec(f))) zakresy.push([m.index + m[1].length, m.index + m[1].length + m[2].length]);
    }
    zakresy.sort((a, b) => a[0] - b[0]);
    let out = '', last = 0;
    for (const [a, b] of zakresy) { if (a < last) continue; out += esc(tekst.slice(last, a)) + '<mark>' + esc(tekst.slice(a, b)) + '</mark>'; last = b; }
    return out + esc(tekst.slice(last));
  }
  function fragment(w, dl) {
    dl = dl || 160;
    let tresc = w.tresc != null ? w.tresc : odkoduj((w.poz && w.poz.tresc) || '');
    if (!tresc) return '';
    // 21.12 runda 4: doklejone słowa kluczowe (ogon bez żadnego znaku zdania, ≥ 8 słów) nie trafiają do fragmentu
    const ogon = tresc.match(/^([\s\S]*[.!?)…])\s+([^.!?:;,—–()…]+)$/);
    if (ogon && ogon[1].length > 40 && ogon[2].trim().split(/\s+/).length >= 8) tresc = ogon[1];
    // 21.12 runda 5: ogon złożony ze słów synonimów hasła (WYSZUKAJ.PIONOWO, Soft-NMS, „fit on train only”) — odcinamy od końca,
    // dopóki kolejne słowo jest w synonimach; zostaje, gdy odcięłoby się < 3 słów albo przed ogonem nie ma końca zdania
    const syn = w.syn != null ? w.syn : odkoduj((w.poz && w.poz.synonimy) || '');
    if (syn) {
      const sl = new Set(fold(syn).split(/[\s|,;/]+/).filter(Boolean));
      const sl2 = tresc.split(/(\s+)/); let i = sl2.length - 1, n = 0;
      while (i >= 0) { const x = sl2[i]; if (/^\s*$/.test(x)) { i--; continue; } if (!sl.has(fold(x).replace(/^[("„]+|[)"”.,;:]+$/g, ''))) break; n++; i--; }
      const przed = sl2.slice(0, i + 1).join('');
      if (n >= 3 && przed.length > 40 && /[.!?)…]$/.test(przed.trim())) tresc = przed.trim();
    }
    const f = fold(tresc);
    let idx = -1;
    if (!(w.dzieci && !(w.poz && w.poz.tresc))) for (const t of (w.trafione || [])) { const p = f.search(new RegExp('(^|[^a-z0-9_])' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))); if (p >= 0 && (idx < 0 || p < idx)) idx = p; }
    let start = Math.max(0, (idx < 0 ? 0 : idx) - 50);
    if (start > 0) { const sp = tresc.indexOf(' ', start); if (sp >= 0 && sp < (idx < 0 ? start + 20 : idx)) start = sp + 1; }   // od początku słowa, nie „…acza wiersze”
    // 21.12 runda 3: trafienie w doklejonych słowach kluczowych (ciąg słów bez żadnego znaku zdania) — wtedy początek opisu
    const okno = tresc.slice(start, Math.min(tresc.length, start + dl));
    if (start > 0 && !/[.,:;!?—–()]/.test(okno) && okno.split(/\s+/).length >= 8) start = 0;
    const end = Math.min(tresc.length, start + dl);
    return (start > 0 ? '… ' : '') + podswietl(tresc.slice(start, end), w.trafione) + (end < tresc.length ? ' …' : '');
  }

  // 14.11 (czat 3): krótka „ludzka” nazwa przy wyniku: synonim, który pasuje do zapytania, a nie ma go w tytule
  // („średnia exp” → ≈ średnia wykładnicza); przy tytule-kodzie (seria.ewm(span).mean()) — pierwszy synonim.
  function synonimPrzy(w) {
    const syn = w.syn != null ? w.syn : odkoduj((w.poz && w.poz.synonimy) || '');
    if (!syn) return '';
    // EN: synonimy = najpierw angielskie, potem polskie (do szukania) — przy wyniku pokazujemy tylko angielskie
    const lista = syn.split('|').slice(0, (w.poz && w.poz.syn_ile_en != null) ? w.poz.syn_ile_en : undefined).map(x => x.trim()).filter(x => x && x.length <= 40 && !/[()=\[\]._±<>]/.test(x) && /[a-ząćęłńóśźż]{4,}/i.test(x));   // tylko „ludzkie” nazwy, nie kod
    if (!lista.length) return '';
    const ft = fold(w.tytul || ''), re = t => new RegExp('(^|[^a-z0-9_])' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const brak = (w.trafione || []).filter(t => t && !re(t).test(ft));
    if (brak.length) {
      let best = '', bs = 0;
      for (const x of lista) { const fx = fold(x); const n = brak.filter(t => re(t).test(fx)).length; if (n > bs) { bs = n; best = x; } }
      if (best && ft.indexOf(fold(best)) < 0) return best;
    }
    // tytuł-kod = żadne słowo tytułu nie jest zwykłym słowem (≥ 4 litery): „.mean()”, „np.average(x, weights)” — tak; „kilka seedów…”, „COUNT / SUM” — nie
    const kod = !(w.tytul || '').split(/\s+/).some(x => /^[a-ząćęłńóśźż–-]{4,}$/i.test(x));
    const pierwszy = lista.find(x => ft.indexOf(fold(x)) < 0);
    return kod && pierwszy ? pierwszy : '';
  }

  const RODZAJ_ETYKIETA = { 'dział': 'dział', 'hasło': 'hasło', 'grupa haseł': 'grupa', 'parametr': 'parametr', 'atrybut': 'atrybut', 'pojęcie': 'pojęcie', 'przepis': 'przepis', 'idiom': 'idiom', 'teoria': 'teoria' };

  const API = { fold, odkoduj, analizuj, zbuduj, szukaj, fragment, podswietl, synonimPrzy, rodzaj, narzedzie, RODZAJ_ETYKIETA, BLEDY, ZNACZENIA, STOP, NARZ_KOLEJNOSC, SKALA_COS, SKALA_REF, podobienstwo };
  // Silnik dla bieżącego indeksu strony (budowany raz, leniwie).
  let _S = null, _dla = null;
  API.typyZManifestu = function (M) {
    const typy = new Map();
    if (M && M.pliki) for (const p of M.pliki) for (const k of (p.komorki || []))
      if (k.type === 'section' || k.type === 'subsection') typy.set(k.tab + '|' + k.id, k.type);
    return typy;
  };
  // Zawartość działów / grup (kolejne komórki aż do następnego nagłówka tego samego lub wyższego poziomu):
  // klucz tab|id → [{ id, tab, tytul }]. Pusty nagłówek („Modele regresji”) dostaje dzięki temu treść = tytuły swoich haseł.
  API.dzieciZManifestu = function (M) {
    const out = new Map(), POZ = { section: 1, subsection: 2, koncept: 3 };
    if (!M || !M.pliki) return out;
    for (const p of M.pliki) {
      const K = p.komorki || [];
      for (let i = 0; i < K.length; i++) {
        const k = K[i], lv = POZ[k.type]; if (!lv) continue;
        const lista = [];
        for (let j = i + 1; j < K.length; j++) {
          const x = K[j]; if (x.tab !== k.tab) continue;
          const lx = POZ[x.type]; if (lx && lx <= lv) break;
          if (x.type === 'metoda' || (x.type === 'koncept' && lv < 3)) lista.push({ id: x.id, tab: x.tab, tytul: x.nazwa || x.title || x.id, typ: x.type });
        }
        if (lista.length) out.set(k.tab + '|' + k.id, lista);
      }
    }
    return out;
  };
  API.dlaStrony = function () {
    const I = root.INDEKS_WYSZUKIWARKI;
    if (_S && _dla === I) return _S;
    const zw = new Set(), R = root.ZYWE_WZORY || {};
    for (const k in R) { zw.add(k); for (const t of (R[k].takze || [])) zw.add(t); }
    _S = zbuduj(I || [], { typy: API.typyZManifestu(root.MANIFEST), dzieci: API.dzieciZManifestu(root.MANIFEST), zw }); _dla = I;
    return _S;
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  root.SzukajSilnik = API;
})(typeof window !== 'undefined' ? window : globalThis);
