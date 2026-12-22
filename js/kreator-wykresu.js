// Pracownia → „📊 Kreator wykresu”.
// Przepływ: 1 Dane → 2 Pytanie → 3 Typ → 4 Kolumny (x / y / hue) → 5 Dodatki → 6 Kod na żywo (+ „Edytuj sam”).
// Kod rysuje TEN SAM mechanizm co komórki kompendium: edytor CodeMirror w editors['kw-kod'] + uruchomKomorke()
// (python-runtime.js) — dzięki temu dane (rejestr baz: sns.load_dataset / pd.read_csv) dociągają się same.
// Część „rdzeń” (analiza kolumn, generator kodu, ostrzeżenia) jest czysta — bez DOM — i da się ją
// przetestować w Node (module.exports na końcu pliku).
(function () {
  // EN (runda 10): napisy przez słownik data/en/ui-lab-parametry.js — tylko dokładne klucze; po polsku bez zmian.
  //   _T(napis) → EN; _F('… {0} …', x) → szablon tłumaczony, potem wstawione wartości; kod Pythona: komentarze przez _T,
  //   nazwy zmiennych → po angielsku (_kodEN). W Node (testy rdzenia) window nie ma → zawsze PL.
  const _EN = () => typeof window !== 'undefined' && !!(window.JEZYK && window.JEZYK.en);
  const _T = s => _EN() ? window.JEZYK.T(s, true) : s;
  const _F = (t, ...a) => _T(t).replace(/\{(\d)\}/g, (m, i) => a[+i]);
  const _NAZWY_EN = { srednia: 'mean_value', udzial: 'share', kolejnosc: 'group_order', inne: 'other', dane: 'subset', korelacje: 'corr', kolumny: 'columns', slupki: 'bars' };
  // zmienne Pythona → angielskie (poza napisami i komentarzami; w f-stringach tylko w {…})
  const _kodEN = kod => !_EN() ? kod : kod.replace(/(f?)"((?:[^"\\\n]|\\.)*)"|#[^\n]*|\b[A-Za-z_]\w*\b/g, (m, f, body) => {
    if (m[0] === '#') return m;
    if (body !== undefined) return f ? 'f"' + body.replace(/\{([A-Za-z_]\w*)/g, (x, id) => '{' + (_NAZWY_EN[id] || id)) + '"' : m;
    return _NAZWY_EN[m] || m;
  });
  const _LOC = () => _EN() ? 'en-US' : 'pl-PL';
  // ===================================================================== RDZEŃ (bez DOM)
  const ZBIORY = [
    { id: 'tips', pref: { x: 'total_bill', y: 'tip', grupa: 'day' }, label: 'tips — napiwki w restauracji', plik: 'data/bazy/zbiory-offline.js', csv: 'tips.csv', wczytaj: 'df = sns.load_dataset("tips")' },
    { id: 'penguins', pref: { x: 'flipper_length_mm', y: 'body_mass_g', grupa: 'species' }, label: 'penguins — pingwiny', plik: 'data/bazy/zbiory-offline.js', csv: 'penguins.csv', wczytaj: 'df = sns.load_dataset("penguins")' },
    { id: 'flights', pref: { czas: 'year', x: 'year', y: 'passengers', grupa: 'month' }, label: 'flights — pasażerowie linii lotniczych', plik: 'data/bazy/zbiory-offline.js', csv: 'flights.csv', wczytaj: 'df = sns.load_dataset("flights")' },
    { id: 'diamonds', pref: { x: 'carat', y: 'price', grupa: 'cut' }, label: 'diamonds — diamenty', plik: 'data/bazy/zbiory-offline.js', csv: 'diamonds.csv', wczytaj: 'df = sns.load_dataset("diamonds")' },
    { id: 'titanic', pref: { x: 'Age', y: 'Fare', grupa: 'Pclass' }, label: 'titanic — pasażerowie Titanica', plik: 'data/bazy/titanic.js', csv: 'titanic.csv', wczytaj: 'df = pd.read_csv("titanic.csv")' },
    { id: 'gry', pref: { czas: 'Year', x: 'Year', y: 'Global_Sales', grupa: 'Genre' }, label: 'game-sales — sprzedaż gier', plik: 'data/bazy/game-sales.js', csv: 'game-sales.csv', wczytaj: 'df = pd.read_csv("game-sales.csv")' },
    { id: 'paragony', pref: { czas: 'date', x: 'unit_price', y: 'total', grupa: 'product_line' }, label: 'shop-receipts — paragony sklepu', plik: 'data/bazy/shop-receipts.js', csv: 'shop-receipts.csv', wczytaj: 'df = pd.read_csv("shop-receipts.csv")' },
    { id: 'seoul', pref: { czas: 'Date', x: 'Temperature(°C)', y: 'Rented Bike Count', grupa: 'Seasons' }, label: 'SeoulBikeData — wypożyczenia rowerów', plik: 'data/bazy/seoul-bike.js', csv: 'SeoulBikeData.csv', wczytaj: 'df = pd.read_csv("SeoulBikeData.csv")' },
    { id: 'student', pref: { x: 'Hours_Studied', y: 'Exam_Score', grupa: 'Motivation_Level' }, label: 'student-performance — wyniki uczniów', plik: 'data/bazy/student-performance.js', csv: 'student-performance.csv', wczytaj: 'df = pd.read_csv("student-performance.csv")' },
    { id: 'domy', pref: { czas: 'date', x: 'area_m2', y: 'price', grupa: 'condition' }, label: 'house-sales — ceny domów', plik: 'data/bazy/house-sales.js', csv: 'house-sales.csv', wczytaj: 'df = pd.read_csv("house-sales.csv")' },
    { id: 'utwory', pref: { czas: 'release_year', x: 'energy', y: 'popularity', grupa: 'genre' }, label: 'songs-catalog — utwory muzyczne', plik: 'data/bazy/songs-catalog.js', csv: 'songs-catalog.csv', wczytaj: 'df = pd.read_csv("songs-catalog.csv")' },
    { id: 'cukrzyca', pref: { x: 'bmi', y: 'fasting_glucose', grupa: 'diabetes_risk' }, label: 'diabetes-survey — ryzyko cukrzycy', plik: 'data/bazy/diabetes-survey.js', csv: 'diabetes-survey.csv', wczytaj: 'df = pd.read_csv("diabetes-survey.csv")' },
  ];
  const PLIK_WLASNY = 'moje_dane.csv';

  const PYTANIA = [
    { id: 'rozklad', ikona: '📶', label: 'Rozkład jednej zmiennej', opis: 'jakie wartości są typowe, a jakie rzadkie' },
    { id: 'grupy', ikona: '⚖️', label: 'Porównanie grup', opis: 'czy liczba różni się między kategoriami' },
    { id: 'zaleznosc', ikona: '🔗', label: 'Zależność dwóch liczb', opis: 'czy gdy jedna rośnie, druga też' },
    { id: 'trend', ikona: '📈', label: 'Trend w czasie', opis: 'jak coś zmienia się z czasem' },
    { id: 'udzial', ikona: '🥧', label: 'Udział / części całości', opis: 'jaki kawałek całości ma każda kategoria' },
    { id: 'korelacje', ikona: '🔥', label: 'Korelacje wielu kolumn', opis: 'które kolumny liczbowe idą w parze' },
  ];

  const TYPY = {
    rozklad: [
      { id: 'histplot', label: 'histplot', kiedy: 'Pierwszy wybór: słupki pokazują, ile wierszy wpada w każdy przedział.' },
      { id: 'boxplot', label: 'boxplot', kiedy: 'Gdy chcesz szybko zobaczyć medianę, rozrzut i wartości odstające.' },
      { id: 'violinplot', label: 'violinplot', kiedy: 'Jak boxplot, ale widać też kształt — np. dwie „górki”.' },
      { id: 'kdeplot', label: 'kdeplot', kiedy: 'Gładka krzywa zamiast słupków — dobra do nakładania kilku grup.' },
    ],
    grupy: [
      { id: 'boxplot', label: 'boxplot', kiedy: 'Najlepszy start: mediana i rozrzut w każdej grupie obok siebie.' },
      { id: 'barplot', label: 'barplot', kiedy: 'Gdy liczy się tylko średnia w grupie (np. średni napiwek).' },
      { id: 'stripplot', label: 'stripplot', kiedy: 'Gdy danych jest mało i chcesz zobaczyć każdy punkt.' },
      { id: 'violinplot', label: 'violinplot', kiedy: 'Gdy grupy mogą mieć różny kształt rozkładu.' },
    ],
    zaleznosc: [
      { id: 'scatterplot', label: 'scatterplot', kiedy: 'Każdy wiersz to kropka — widać kształt zależności i odstające punkty.' },
      { id: 'regplot', label: 'regplot', kiedy: 'Kropki + dopasowana prosta: od razu widać kierunek i siłę trendu.' },
    ],
    trend: [
      { id: 'lineplot', label: 'lineplot', kiedy: 'Kolejne punkty w czasie połączone linią — widać wzrost, spadek, sezon.' },
    ],
    udzial: [
      { id: 'bar', label: 'słupki (%)', kiedy: 'Najczytelniej: długości słupków porównuje się łatwiej niż kąty.' },
      { id: 'pie', label: 'pie (koło)', kiedy: 'Tylko dla 2–5 kategorii, gdy chodzi o „kawałek całości”.' },
    ],
    korelacje: [
      { id: 'heatmap', label: 'heatmap', kiedy: 'Tabela korelacji w kolorach: od razu widać silne pary kolumn.' },
    ],
  };

  const PALETY = [['', 'domyślna'], ['Set2', 'Set2 (spokojna)'], ['pastel', 'pastel'], ['colorblind', 'colorblind (dla daltonistów)'], ['viridis', 'viridis'], ['rocket', 'rocket']];
  const CMAPY = [['', 'coolwarm (domyślna)'], ['vlag', 'vlag'], ['RdBu_r', 'RdBu_r']];
  const ROZMIARY = { maly: [6, 4], sredni: [8, 5], duzy: [11, 6] };
  const NA = new Set(['', '#N/A', '#N/A N/A', '#NA', '-1.#IND', '-1.#QNAN', '-NaN', '-nan', '1.#IND', '1.#QNAN', '<NA>', 'N/A', 'NA', 'NULL', 'NaN', 'None', 'n/a', 'nan', 'null']);
  const MIESIACE = [['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']];
  const DNI = [['Mon', 'Tue', 'Wed', 'Thu', 'Thur', 'Fri', 'Sat', 'Sun'], ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    ['Winter', 'Spring', 'Summer', 'Autumn'], ['Low', 'Medium', 'High']];
  const MAX_KAT = 60;      // kolumna tekstowa z większą liczbą różnych wartości = tekst/identyfikator (pomijamy)
  const DUZO_PUNKTOW = 1000;

  // --- CSV
  function wykryjSeparator(tekst) {
    const l = tekst.split(/\r?\n/)[0] || '';
    const ile = { ',': l.split(',').length, ';': l.split(';').length, '\t': l.split('\t').length };
    return Object.keys(ile).sort((a, b) => ile[b] - ile[a])[0];
  }
  function parsujCSV(tekst, sep) {
    sep = sep || ',';
    const wiersze = []; let w = [], pole = '', cudz = false, i = 0;
    const n = tekst.length;
    while (i < n) {
      const c = tekst[i];
      if (cudz) {
        if (c === '"') { if (tekst[i + 1] === '"') { pole += '"'; i += 2; continue; } cudz = false; i++; continue; }
        pole += c; i++; continue;
      }
      if (c === '"') { cudz = true; i++; continue; }
      if (c === sep) { w.push(pole); pole = ''; i++; continue; }
      if (c === '\r') { i++; continue; }
      if (c === '\n') { w.push(pole); wiersze.push(w); w = []; pole = ''; i++; continue; }
      pole += c; i++;
    }
    if (pole !== '' || w.length) { w.push(pole); wiersze.push(w); }
    return wiersze.filter(r => !(r.length === 1 && r[0] === ''));
  }

  const RE_LICZBA = /^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?$/;
  const RE_ISO = /^\d{4}-\d{1,2}-\d{1,2}([ T]\d{1,2}:\d{2}(:\d{2})?)?$/;
  const RE_DMY = /^(\d{1,2})([\/.\-])(\d{1,2})\2(\d{4})$/;

  // Analiza kolumn: typ liczbowa / kategoryczna / data / tekst (+ pomocnicze cechy).
  function analizuj(tekst, opcje) {
    opcje = opcje || {};
    const sep = opcje.sep || ',';
    const dziesietny = opcje.decimal || '.';
    const wiersze = parsujCSV(tekst, sep);
    if (wiersze.length < 2) return { blad: 'Za mało wierszy — potrzebny nagłówek i co najmniej jeden wiersz danych.' };
    const nag = wiersze[0].map(s => s.trim());
    const dane = wiersze.slice(1);
    const kolumny = nag.map((nazwa, j) => {
      const unik = new Set(); let braki = 0, liczb = 0, calk = true, min = Infinity, max = -Infinity, iso = 0, dmy = 0, p1 = 0, p2 = 0, rosnaca = true, poprz = -Infinity;
      let niepuste = 0; const probka = [];
      for (const r of dane) {
        let v = r[j] === undefined ? '' : r[j].trim();
        if (NA.has(v)) { braki++; continue; }
        niepuste++;
        unik.add(v);
        if (probka.length < 3 && probka.indexOf(v) < 0) probka.push(v);
        const vl = dziesietny === ',' ? v.replace(',', '.') : v;
        if (RE_LICZBA.test(vl)) {
          liczb++; const x = +vl;
          if (x < min) min = x; if (x > max) max = x;
          if (!Number.isInteger(x)) calk = false;
          if (x < poprz) rosnaca = false; poprz = x;
        } else if (RE_ISO.test(v)) iso++;
        else { const m = RE_DMY.exec(v); if (m) { dmy++; if (+m[1] > 12) p1++; if (+m[3] > 12) p2++; } }
      }
      const k = { nazwa, braki, unikalne: unik.size, niepuste, probka };
      if (niepuste && liczb === niepuste) {
        k.typ = 'liczbowa'; k.min = min; k.max = max; k.calkowita = calk;
        k.malo = unik.size <= 12 && unik.size <= niepuste / 2;   // mało różnych wartości → może służyć za grupę
        k.id = /(^|[_\s])id$/i.test(nazwa) || /^(id|passengerid|rank|index|unnamed: ?0)$/i.test(nazwa)
          || (calk && rosnaca && unik.size === niepuste && niepuste > 50);
      } else if (niepuste && iso === niepuste) {
        k.typ = 'data'; k.format = null;
      } else if (niepuste && dmy === niepuste) {
        k.typ = 'data'; const s = m => '%d' + m + '%m' + m + '%Y';
        const sepD = RE_DMY.exec([...unik][0])[2];
        k.format = (p2 && !p1) ? '%m' + sepD + '%d' + sepD + '%Y' : s(sepD);
      } else if (unik.size <= MAX_KAT) {
        k.typ = 'kategoryczna';
        k.wartosci = [...unik];
        k.porzadek = porzadekNazw(k.wartosci);
      } else {
        k.typ = 'tekst';
      }
      return k;
    });
    return { kolumny, wiersze: dane.length, sep, decimal: dziesietny };
  }
  function porzadekNazw(wartosci) {
    for (const lista of MIESIACE.concat(DNI)) {
      if (wartosci.length >= 2 && wartosci.every(v => lista.indexOf(v) >= 0)) return lista.filter(v => wartosci.indexOf(v) >= 0);
    }
    return null;
  }

  // --- Role kolumn
  const jestLiczba = k => k.typ === 'liczbowa' && !k.id;
  const jestGrupa = k => (k.typ === 'kategoryczna') || (k.typ === 'liczbowa' && k.malo && !k.id);
  const jestKategoria = k => k.typ === 'kategoryczna';
  const kol = (A, nazwa) => A.kolumny.find(k => k.nazwa === nazwa);

  // Zwraca { pasujace: [nazwy], niepasujace: [nazwy] } dla roli w danym pytaniu/typie.
  function kolumnyDla(rola, s, A) {
    const K = A.kolumny, P = [], N = [];
    const dodaj = (warunek, warunekN) => K.forEach(k => { if (warunek(k)) P.push(k.nazwa); else if (warunekN && warunekN(k)) N.push(k.nazwa); });
    const p = s.pytanie, t = s.typ;
    if (rola === 'x') {
      if (p === 'rozklad') dodaj(jestLiczba, t === 'histplot' ? jestKategoria : null);
      else if (p === 'grupy' || p === 'udzial') dodaj(jestGrupa);
      else if (p === 'zaleznosc') dodaj(jestLiczba, t === 'scatterplot' ? jestKategoria : null);
      else if (p === 'trend') dodaj(k => k.typ === 'data' || jestLiczba(k) || (jestKategoria(k) && k.porzadek), k => jestKategoria(k) && !k.porzadek);
    } else if (rola === 'y') {
      if (p === 'grupy' || p === 'trend') dodaj(jestLiczba);
      else if (p === 'zaleznosc') dodaj(jestLiczba, t === 'scatterplot' ? jestKategoria : null);
      else if (p === 'udzial') dodaj(jestLiczba);
    } else if (rola === 'hue') {
      dodaj(jestGrupa);
    } else if (rola === 'heat') {
      dodaj(jestLiczba, jestKategoria);
    }
    return { pasujace: P, niepasujace: N };
  }
  function maHue(s) { return ['rozklad', 'grupy', 'trend'].indexOf(s.pytanie) >= 0 || (s.pytanie === 'zaleznosc' && s.typ === 'scatterplot'); }
  function maY(s) { return ['grupy', 'zaleznosc', 'trend', 'udzial'].indexOf(s.pytanie) >= 0; }

  // Domyślny stan po zmianie zbioru / pytania / typu (zachowuje to, co nadal pasuje).
  function uzupelnij(s, A) {
    if (!TYPY[s.pytanie].some(t => t.id === s.typ)) s.typ = TYPY[s.pytanie][0].id;
    const wszystkie = r => { const o = kolumnyDla(r, s, A); return o.pasujace.concat(o.niepasujace); };
    const P = A.pref || {};
    const wybierz = (rola, obecna, unikaj, preferuj, ulubiona) => {
      const o = kolumnyDla(rola, s, A);
      const recznie = s._reczne && s._reczne[rola];   // niezalecaną kolumnę zostawiamy tylko, gdy użytkownik sam ją wybrał
      if (obecna && (o.pasujace.indexOf(obecna) >= 0 || (recznie && o.niepasujace.indexOf(obecna) >= 0)) && unikaj.indexOf(obecna) < 0) return obecna;
      const lista = o.pasujace.filter(n => unikaj.indexOf(n) < 0);
      if (ulubiona && lista.indexOf(ulubiona) >= 0) return ulubiona;
      const pref = preferuj ? lista.find(preferuj) : null;
      return pref || lista[0] || '';
    };
    if (s.pytanie === 'korelacje') {
      const o = kolumnyDla('heat', s, A);
      s.heat = (s.heat || []).filter(n => o.pasujace.indexOf(n) >= 0 || o.niepasujace.indexOf(n) >= 0);
      if (s.heat.length < 2) s.heat = o.pasujace.slice(0, 8);
      s.x = ''; s.y = ''; s.hue = '';
      return s;
    }
    if (s.pytanie === 'trend') {
      const o = kolumnyDla('x', s, A);
      const wazna = s.x && (o.pasujace.indexOf(s.x) >= 0 || o.niepasujace.indexOf(s.x) >= 0);
      if (!(s._xUser && wazna)) {
        s.x = (P.czas && o.pasujace.indexOf(P.czas) >= 0 ? P.czas : '')
          || o.pasujace.find(n => kol(A, n).typ === 'data')
          || o.pasujace.find(n => /year|rok|date|data|month|hour|time|czas/i.test(n))
          || o.pasujace[0] || '';
      }
    } else if (s.pytanie === 'grupy' || s.pytanie === 'udzial') {
      s.x = wybierz('x', s.x, [], n => { const k = kol(A, n); return k.unikalne >= 2 && k.unikalne <= 8; }, P.grupa);
    } else {
      s.x = wybierz('x', s.x, [], n => !kol(A, n).malo, s.pytanie === 'rozklad' ? P.y : P.x);
    }
    if (maY(s)) {
      if (s.pytanie === 'udzial') { if (s.y && kolumnyDla('y', s, A).pasujace.indexOf(s.y) < 0) s.y = ''; }
      else s.y = wybierz('y', s.y, [s.x], n => !kol(A, n).malo, P.y);
    } else s.y = '';
    if (maHue(s)) { if (s.hue && (wszystkie('hue').indexOf(s.hue) < 0 || s.hue === s.x || s.hue === s.y)) s.hue = ''; }
    else s.hue = '';
    // dużo kategorii na osi X → domyślnie tylko najczęstsze
    const kx = kol(A, s.x);
    if ((s.pytanie === 'grupy' || s.pytanie === 'udzial') && kx && s._topDla !== s.x) {
      s.topN = kx.unikalne > 15 ? (s.pytanie === 'udzial' ? 8 : 10) : 0;
      s._topDla = s.x;
    }
    if (kx && s._kolDla !== s.x) { if (kx.porzadek && s.kolejnosc === '') s.kolejnosc = 'naturalna'; s._kolDla = s.x; }
    if (!(kx && kx.porzadek) && s.kolejnosc === 'naturalna') s.kolejnosc = '';
    return s;
  }

  function stanPoczatkowy() {
    return { zbior: 'tips', pytanie: 'rozklad', typ: 'histplot', x: '', y: '', hue: '', heat: [],
      tytul: '', osX: '', osY: '', bins: '', kolejnosc: '', logX: false, logY: false, paleta: '', rozmiar: 'sredni',
      srednia: false, alpha: '', yOd: '', topN: 0, agregacja: 'srednia' };
  }

  // --- Generator kodu
  const q = t => '"' + String(t).replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"';
  function wywolanie(fn, args) {
    const jedno = fn + '(' + args.join(', ') + ')';
    if (jedno.length <= 79) return [jedno];
    return [fn + '('].concat(args.map(a => '    ' + a + ',')).concat([')']);
  }
  function tytulDomyslny(s) {
    switch (s.pytanie) {
      case 'rozklad': return _F('Rozkład: {0}', s.x);
      case 'grupy': return _F('{0} w grupach: {1}', s.y, s.x);
      case 'zaleznosc': return _F('{0} a {1}', s.y, s.x);
      case 'trend': return s.agregacja === 'suma' ? _F('{0} (suma) w czasie', s.y) : _F('{0} w czasie', s.y);
      case 'udzial': return s.y ? _F('Udział: {0} (suma {1})', s.x, s.y) : _F('Udział: {0}', s.x);
      case 'korelacje': return _T('Korelacje kolumn liczbowych');
    }
    return '';
  }
  const logMozliwy = (A, nazwa) => { const k = kol(A, nazwa); return !!(k && k.typ === 'liczbowa' && k.min > 0); };

  function generuj(s, A, Z) {
    const L = ['import pandas as pd', 'import seaborn as sns', 'import matplotlib.pyplot as plt', '', _T('# 1. Dane')];
    if (Z.id === 'wlasny') {
      const extra = (A.sep !== ',' ? ', sep=' + (A.sep === '\t' ? '"\\t"' : q(A.sep)) : '') + (A.decimal === ',' ? ', decimal=","' : '');
      L.push('df = pd.read_csv("' + PLIK_WLASNY + '"' + extra + ')');
    } else L.push(Z.wczytaj);
    const kx = kol(A, s.x), ky = kol(A, s.y), kh = kol(A, s.hue);
    [kx, ky].forEach(k => { if (k && k.typ === 'data') L.push('df[' + q(k.nazwa) + '] = pd.to_datetime(df[' + q(k.nazwa) + ']' + (k.format ? ', format=' + q(k.format) : '') + ')'); });
    const P = s.paleta;
    const pierwszyKolor = P ? 'color=sns.color_palette(' + q(P) + ')[0]' : null;
    const alfa = s.alpha !== '' && +s.alpha < 1 ? String(+s.alpha) : null;
    let dane = 'df';
    const [w, h] = ROZMIARY[s.rozmiar] || ROZMIARY.sredni;
    const opisTypu = (TYPY[s.pytanie].find(t => t.id === s.typ) || {}).label;
    const PYT = PYTANIA.find(p => p.id === s.pytanie);
    const wykres = [];
    let srednia = null;        // ['v' | 'h', wyrażenie]
    let obrotX = false;

    if (s.pytanie === 'rozklad') {
      const a = ['data=df', 'x=' + q(s.x)];
      if (s.hue) a.push('hue=' + q(s.hue));
      const log = s.logX && logMozliwy(A, s.x);
      if (s.typ === 'histplot') { if (s.bins && kx && kx.typ === 'liczbowa') a.push('bins=' + (+s.bins)); if (log) a.push('log_scale=True'); }
      if (s.typ === 'kdeplot') { a.push('fill=True'); if (log) a.push('log_scale=True'); if (s.hue) a.push('common_norm=False'); }
      if (s.hue && P) a.push('palette=' + q(P)); else if (pierwszyKolor) a.push(pierwszyKolor);
      a.push('ax=ax');
      wykres.push(...wywolanie('sns.' + s.typ, a));
      if (log && (s.typ === 'boxplot' || s.typ === 'violinplot')) wykres.push('ax.set_xscale("log")');
      if (s.srednia && kx && kx.typ === 'liczbowa') srednia = ['v', 'df[' + q(s.x) + '].mean()'];
      if (kx && kx.typ !== 'liczbowa' && kx.unikalne > 6) obrotX = true;
    } else if (s.pytanie === 'grupy') {
      if (s.topN > 0) {
        L.push('', _F('# tylko {0} najczęstszych grup (reszta zaciemniałaby wykres)', s.topN));
        L.push('top = df[' + q(s.x) + '].value_counts().head(' + s.topN + ').index');
        L.push('dane = df[df[' + q(s.x) + '].isin(top)]');
        dane = 'dane';
      }
      let order = null;
      if (s.kolejnosc === 'alfabet') order = 'sorted(' + dane + '[' + q(s.x) + '].dropna().unique())';
      if (s.kolejnosc === 'wartosc') {
        const f = s.typ === 'barplot' ? 'mean' : 'median';
        L.push('', _T('# kolejność grup: od największej ' + (f === 'mean' ? 'średniej' : 'mediany')));
        L.push('kolejnosc = ' + dane + '.groupby(' + q(s.x) + ')[' + q(s.y) + '].' + f + '().sort_values(ascending=False).index');
        order = 'kolejnosc';
      }
      if (s.kolejnosc === 'naturalna' && kx && kx.porzadek) {
        L.push('', _T('# naturalna kolejność (a nie alfabetyczna)'));
        L.push('kolejnosc = [' + kx.porzadek.map(q).join(', ') + ']');
        order = 'kolejnosc';
      } else if (s.kolejnosc === '' && s.topN > 0) order = 'top';
      const a = ['data=' + dane, 'x=' + q(s.x), 'y=' + q(s.y)];
      if (order) a.push('order=' + order);
      if (s.hue) { a.push('hue=' + q(s.hue)); if (P) a.push('palette=' + q(P)); if (s.typ === 'stripplot') a.push('dodge=True'); }
      else if (P) { a.push('hue=' + q(s.x), 'palette=' + q(P), 'legend=False'); }
      if (s.typ === 'stripplot' && alfa) a.push('alpha=' + alfa);
      a.push('ax=ax');
      wykres.push(...wywolanie('sns.' + s.typ, a));
      if (s.logY && logMozliwy(A, s.y)) wykres.push('ax.set_yscale("log")');
      if (s.srednia) srednia = ['h', dane + '[' + q(s.y) + '].mean()'];
      const ile = s.topN > 0 ? Math.min(s.topN, kx ? kx.unikalne : 0) : (kx ? kx.unikalne : 0);
      obrotX = ile > 6 || (kx && kx.wartosci && kx.wartosci.some(v => v.length > 10) && ile > 3);
    } else if (s.pytanie === 'zaleznosc') {
      if (s.typ === 'regplot') {
        const a = ['data=df', 'x=' + q(s.x), 'y=' + q(s.y)];
        const sk = []; if (alfa) sk.push('"alpha": ' + alfa);
        if (sk.length) a.push('scatter_kws={' + sk.join(', ') + '}');
        a.push('line_kws={"color": "red"}');
        if (pierwszyKolor) a.push(pierwszyKolor);
        a.push('ax=ax');
        wykres.push(...wywolanie('sns.regplot', a));
      } else {
        const a = ['data=df', 'x=' + q(s.x), 'y=' + q(s.y)];
        if (s.hue) { a.push('hue=' + q(s.hue)); if (P) a.push('palette=' + q(P)); }
        else if (pierwszyKolor) a.push(pierwszyKolor);
        if (alfa) a.push('alpha=' + alfa);
        a.push('ax=ax');
        wykres.push(...wywolanie('sns.scatterplot', a));
      }
      if (s.logX && logMozliwy(A, s.x)) wykres.push('ax.set_xscale("log")');
      if (s.logY && logMozliwy(A, s.y)) wykres.push('ax.set_yscale("log")');
      if (s.srednia && ky && ky.typ === 'liczbowa') srednia = ['h', 'df[' + q(s.y) + '].mean()'];
      if (kx && kx.typ !== 'liczbowa' && kx.unikalne > 6) obrotX = true;
    } else if (s.pytanie === 'trend') {
      let d = 'df';
      if (s.agregacja === 'suma') {
        const grp = s.hue ? '[' + q(s.x) + ', ' + q(s.hue) + ']' : q(s.x);
        L.push('', _T('# suma w każdym punkcie czasu (np. sprzedaż dzienna)'));
        L.push('trend = df.groupby(' + grp + ', as_index=False)[' + q(s.y) + '].sum()');
        d = 'trend';
      }
      const a = ['data=' + d, 'x=' + q(s.x), 'y=' + q(s.y)];
      if (s.hue) { a.push('hue=' + q(s.hue)); if (P) a.push('palette=' + q(P)); }
      else if (pierwszyKolor) a.push(pierwszyKolor);
      const bezPasma = d === 'df' && (A.wiersze > 5000 || (kx && kx.unikalne > 60));
      if (bezPasma) a.push('errorbar=None');
      if (s.agregacja === 'suma' && !s.hue && kx && (kx.unikalne <= 40)) a.push('marker="o"');
      a.push('ax=ax');
      if (bezPasma) wykres.push(_T('# pasmo niepewności wyłączone — przy tylu punktach liczyłoby się długo'));
      wykres.push(...wywolanie('sns.lineplot', a));
      if (s.logY && logMozliwy(A, s.y)) wykres.push('ax.set_yscale("log")');
      if (s.srednia) srednia = ['h', d + '[' + q(s.y) + '].mean()'];
      if (kx && kx.typ === 'data') wykres.push(_T('fig.autofmt_xdate()  # pochyl daty, żeby się nie nakładały'));
      else if (kx && kx.typ === 'kategoryczna' && kx.unikalne > 6) obrotX = true;
    } else if (s.pytanie === 'udzial') {
      L.push('');
      if (s.y) {
        L.push(_F('# suma {0} w każdej kategorii, od największej', s.y));
        L.push('udzial = df.groupby(' + q(s.x) + ')[' + q(s.y) + '].sum().sort_values(ascending=False)');
      } else {
        L.push(_T('# ile wierszy ma każda kategoria, od największej'));
        L.push('udzial = df[' + q(s.x) + '].value_counts()');
      }
      if (s.topN > 0) {
        L.push(_F('# {0} największych + reszta zebrana jako „Inne”', s.topN));
        L.push('inne = udzial.iloc[' + s.topN + ':].sum()');
        L.push('udzial = udzial.head(' + s.topN + ')');
        L.push('if inne > 0:');
        L.push('    udzial[' + q(_T('Inne')) + '] = inne');
      }
      if (s.typ === 'pie') {
        const a = ['udzial', 'labels=udzial.index', 'autopct="%1.0f%%"', 'startangle=90'];
        if (P) a.push('colors=sns.color_palette(' + q(P) + ', len(udzial))');
        wykres.push(...wywolanie('ax.pie', a));
        wykres.push(_T('ax.axis("equal")  # koło, a nie elipsa'));
      } else {
        const PROC = _EN() ? 'percent' : 'procent';
        L.push(PROC + ' = (udzial / udzial.sum() * 100).reset_index(name="' + PROC + '")');
        L.push(PROC + '[' + q(s.x) + '] = ' + PROC + '[' + q(s.x) + '].astype(str)');
        const a = ['data=' + PROC, 'x=' + q(s.x), 'y="' + PROC + '"'];
        if (P) a.push('hue=' + q(s.x), 'palette=' + q(P), 'legend=False');
        a.push('ax=ax');
        wykres.push(...wywolanie('sns.barplot', a));
        wykres.push('for slupki in ax.containers:', _T('    ax.bar_label(slupki, fmt="%.0f%%")  # procent nad słupkiem'));
        const ile = s.topN > 0 ? s.topN + 1 : (kx ? kx.unikalne : 0);
        obrotX = ile > 6 || (kx && kx.wartosci && kx.wartosci.some(v => v.length > 10) && ile > 3);
      }
    } else if (s.pytanie === 'korelacje') {
      const ok = s.heat.filter(n => { const k = kol(A, n); return k && k.typ === 'liczbowa'; });
      const zle = s.heat.filter(n => ok.indexOf(n) < 0);
      L.push('');
      if (zle.length) L.push(_F('# pominięte, bo to nie liczby: {0}', zle.join(', ')));
      const lista = 'kolumny = [' + ok.map(q).join(', ') + ']';
      if (lista.length <= 79) L.push(lista); else { L.push('kolumny = ['); ok.forEach(n => L.push('    ' + q(n) + ',')); L.push(']'); }
      L.push('korelacje = df[kolumny].corr()');
      const a = ['korelacje'];
      if (ok.length <= 10) a.push('annot=True', 'fmt=".2f"');
      a.push('cmap=' + q(s.paleta && CMAPY.some(c => c[0] === s.paleta) ? s.paleta : 'coolwarm'), 'vmin=-1', 'vmax=1', 'ax=ax');
      wykres.push(...wywolanie('sns.heatmap', a));
    }

    L.push('', _F('# 2. Wykres: {0} — {1}', _T(PYT.label).toLowerCase(), _T(opisTypu)));
    L.push('fig, ax = plt.subplots(figsize=(' + w + ', ' + h + '))');
    L.push(...wykres);
    L.push('', _T('# 3. Opis i dodatki'));
    if (srednia) {
      const os = srednia[0];
      L.push('srednia = ' + srednia[1]);
      L.push('ax.ax' + os + 'line(srednia, color="red", linestyle="--", linewidth=1.5)');
      if (os === 'v') L.push(_T('ax.text(srednia, 0.98, f" średnia = {srednia:.2f}", color="red", va="top",'), '        transform=ax.get_xaxis_transform())');
      else L.push(_T('ax.text(0.01, srednia, f"średnia = {srednia:.2f}", color="red", va="bottom",'), '        transform=ax.get_yaxis_transform())');
    }
    L.push('ax.set_title(' + q(s.tytul || tytulDomyslny(s)) + ')');
    if (s.pytanie !== 'korelacje' && !(s.pytanie === 'udzial' && s.typ === 'pie')) {
      const domX = s.x, domY = s.pytanie === 'rozklad' ? (s.typ === 'histplot' ? _T('liczba wierszy') : (s.typ === 'kdeplot' ? _T('gęstość') : '')) : (s.pytanie === 'udzial' ? _T('% całości') : s.y);
      L.push('ax.set_xlabel(' + q(s.osX || domX) + ')');
      if (s.osY || domY) L.push('ax.set_ylabel(' + q(s.osY || domY) + ')');
    }
    const logYjest = s.logY && dodatkiDla(s).logY && logMozliwy(A, s.y);
    if (yOdUstawione(s) && !(logYjest && +s.yOd <= 0)) L.push('ax.set_ylim(bottom=' + (+s.yOd) + ')');
    if (obrotX) L.push('ax.tick_params(axis="x", rotation=45)');
    L.push('plt.tight_layout()', 'plt.show()');
    return _kodEN(L.join('\n') + '\n');
  }

  const yOdUstawione = s => s.yOd !== '' && s.yOd !== null && s.yOd !== undefined && !isNaN(+s.yOd) && dodatkiDla(s).yOd;
  // Które dodatki mają sens dla danego wyboru (UI pokazuje tylko te).
  function dodatkiDla(s) {
    const p = s.pytanie, t = s.typ;
    return {
      osie: p !== 'korelacje' && !(p === 'udzial' && t === 'pie'),
      bins: p === 'rozklad' && t === 'histplot',
      kolejnosc: p === 'grupy',
      logX: p === 'rozklad' || p === 'zaleznosc',
      logY: p === 'grupy' || p === 'zaleznosc' || p === 'trend',
      paleta: true,
      srednia: p === 'rozklad' || p === 'grupy' || p === 'zaleznosc' || p === 'trend',
      alpha: p === 'zaleznosc' || (p === 'grupy' && t === 'stripplot'),
      yOd: p === 'grupy' || p === 'zaleznosc' || p === 'trend' || (p === 'udzial' && t === 'bar'),
      topN: p === 'grupy' || p === 'udzial',
      agregacja: p === 'trend',
    };
  }

  // --- Ostrzeżenia: { poziom: 'zle' | 'rada', tekst, akcja?: [etykieta, {zmiany}] }
  function ostrzezenia(s, A) {
    const W = [];
    const kx = kol(A, s.x), ky = kol(A, s.y), kh = kol(A, s.hue);
    const nX = kx ? (s.topN > 0 ? Math.min(kx.unikalne, s.topN) + (s.pytanie === 'udzial' && kx.unikalne > s.topN ? 1 : 0) : kx.unikalne) : 0;
    if (s.pytanie === 'udzial' && s.typ === 'pie' && nX > 5)
      W.push({ poziom: 'zle', tekst: _F('Koło ma {0} wycinków — przy więcej niż 5 oko nie odróżni, który jest większy. Lepiej słupki albo tylko 4 największe + „Inne”.', nX), akcja: ['Pokaż słupki', { typ: 'bar' }], akcja2: ['4 największe + Inne', { topN: 4 }] });
    if (s.pytanie === 'udzial' && s.typ === 'pie' && nX <= 5)
      W.push({ poziom: 'rada', tekst: 'Koło jest OK dla kilku kategorii, ale podobne wycinki (np. 22% i 25%) są nie do odróżnienia na oko — czytaj procenty z etykiet.' });
    if (s.pytanie === 'trend' && kx && kx.typ === 'kategoryczna' && !kx.porzadek)
      W.push({ poziom: 'zle', tekst: _F('„{0}” to kategorie bez naturalnej kolejności. Linia między nimi udaje ciągłość, której nie ma (co jest „między” dwiema kategoriami?). Do porównania kategorii użyj słupków/boxplotu.', s.x), akcja: ['Porównanie grup', { pytanie: 'grupy', typ: 'boxplot' }] });
    if (s.pytanie === 'zaleznosc' && ((kx && kx.typ !== 'liczbowa') || (ky && ky.typ !== 'liczbowa')))
      W.push({ poziom: 'zle', tekst: _F('Scatter z kolumną kategoryczną ({0}) daje kreski kropek jedna na drugiej — nie widać zależności. Do „liczba w kategoriach” lepszy boxplot.', [kx, ky].filter(k => k && k.typ !== 'liczbowa').map(k => '„' + k.nazwa + '”').join(', ')), akcja: ['Porównanie grup', { pytanie: 'grupy', typ: 'boxplot' }] });
    if (s.pytanie === 'rozklad' && kx && kx.typ !== 'liczbowa')
      W.push({ poziom: 'zle', tekst: _F('„{0}” to tekst, nie liczba — histogram nie ma tu przedziałów, wyjdzie po prostu liczba wierszy w każdej kategorii. To jest pytanie o udział: użyj słupków (%).', s.x), akcja: ['Udział — słupki', { pytanie: 'udzial', typ: 'bar' }] });
    if (s.pytanie === 'grupy' && s.typ === 'barplot')
      W.push({ poziom: 'rada', tekst: 'Barplot pokazuje tylko średnią — ukrywa rozrzut. Dwie grupy z tą samą średnią mogą wyglądać zupełnie inaczej (np. jeden duży rachunek „ciągnie” średnią). Sprawdź też boxplot.', akcja: ['Przełącz na boxplot', { typ: 'boxplot' }] });
    if (kh && kh.unikalne > 8)
      W.push({ poziom: 'zle', tekst: _F('hue „{0}” ma {1} kategorii — tyle kolorów nie da się odróżnić, legenda zasłoni wykres. Wybierz kolumnę z 2–6 wartościami.', s.hue, kh.unikalne), akcja: ['Usuń hue', { hue: '' }] });
    if (s.pytanie === 'korelacje') {
      const zle = s.heat.filter(n => { const k = kol(A, n); return !k || k.typ !== 'liczbowa'; });
      if (zle.length) W.push({ poziom: 'zle', tekst: _F('Korelacja działa tylko na liczbach — kolumny {0} to tekst i zostaną pominięte (w kodzie jest o tym komentarz).', zle.map(n => '„' + n + '”').join(', ')), akcja: ['Odznacz je', { heat: s.heat.filter(n => zle.indexOf(n) < 0) }] });
      const ok = s.heat.length - zle.length;
      if (ok < 2) W.push({ poziom: 'zle', tekst: 'Do korelacji potrzebne są co najmniej 2 kolumny liczbowe.' });
      if (ok > 10) W.push({ poziom: 'rada', tekst: _F('Przy {0} kolumnach liczby w polach się nie zmieszczą — kreator je wyłączył. Zostaw te kolumny, które naprawdę porównujesz.', ok) });
    }
    const bar = (s.pytanie === 'grupy' && s.typ === 'barplot') || (s.pytanie === 'udzial' && s.typ === 'bar');
    if (bar && s.yOd !== '' && +s.yOd > 0 && dodatkiDla(s).yOd)
      W.push({ poziom: 'zle', tekst: _F('Oś Y w słupkach zaczyna się od {0}, a nie od zera. Długość słupka to cała informacja — ucięta oś sprawia, że mała różnica wygląda na ogromną.', s.yOd), akcja: ['Oś od zera', { yOd: '' }] });
    if (bar && s.logY && s.pytanie === 'grupy')
      W.push({ poziom: 'zle', tekst: 'Log-skala w słupkach: słupek nie może zacząć się od zera (log 0 nie istnieje), więc jego długość nic nie znaczy. Do log-skali użyj boxplotu.', akcja: ['Wyłącz log', { logY: false }] });
    const punkty = (s.pytanie === 'zaleznosc') || (s.pytanie === 'grupy' && s.typ === 'stripplot');
    if (punkty && A.wiersze > DUZO_PUNKTOW && (s.alpha === '' || +s.alpha > 0.6))
      W.push({ poziom: 'zle', tekst: _F('Na wykresie jest {0} punktów — zlewają się w plamę i nie widać, gdzie jest ich najwięcej. Ustaw przezroczystość (alpha), wtedy gęste miejsca będą ciemniejsze.', A.wiersze.toLocaleString(_LOC())), akcja: ['Ustaw alpha = 0.3', { alpha: '0.3' }] });
    // log niemożliwy
    const logi = dodatkiDla(s);
    if (s.logX && logi.logX && kx && !logMozliwy(A, s.x)) W.push({ poziom: 'zle', tekst: _F('Log-skala na osi X niemożliwa: „{0}” ma wartości 0 lub ujemne (logarytm z nich nie istnieje). Kreator jej nie dodał.', s.x), akcja: ['Wyłącz', { logX: false }] });
    if (s.logY && logi.logY && ky && !logMozliwy(A, s.y)) W.push({ poziom: 'zle', tekst: _F('Log-skala na osi Y niemożliwa: „{0}” ma wartości 0 lub ujemne. Kreator jej nie dodał.', s.y), akcja: ['Wyłącz', { logY: false }] });
    if (s.pytanie === 'grupy' && kx && kx.unikalne > 15 && !(s.topN > 0))
      W.push({ poziom: 'zle', tekst: _F('„{0}” ma {1} grup — podpisy się nałożą, a pudełka będą cienkie jak zapałki. Pokaż tylko najczęstsze.', s.x, kx.unikalne), akcja: ['Tylko 10 najczęstszych', { topN: 10 }] });
    const bezCzasu = A.pref && !A.pref.czas && !A.kolumny.some(k => k.typ === 'data');
    if (s.pytanie === 'trend' && bezCzasu)
      W.push({ poziom: 'zle', tekst: 'W tym zbiorze nie ma kolumny z czasem (daty, roku, godziny) — „trend w czasie” nie ma tu sensu, linia połączy po prostu kolejne liczby. Wybierz zbiór z czasem (flights, game-sales, shop-receipts, SeoulBikeData, house-sales, songs-catalog) albo inne pytanie.', akcja: ['Zależność — scatter', { pytanie: 'zaleznosc', typ: 'scatterplot' }] });
    else if (s.pytanie === 'trend' && kx && kx.typ === 'liczbowa' && !/year|rok|month|mies|hour|godz|day|dzie|time|czas|date|data|week|tydz/i.test(s.x))
      W.push({ poziom: 'rada', tekst: _F('Oś X to „{0}” — upewnij się, że to naprawdę czas (rok, miesiąc, godzina). Jeśli to zwykła liczba, lepszy będzie scatter (zależność dwóch liczb).', s.x), akcja: ['Zależność — scatter', { pytanie: 'zaleznosc', typ: 'scatterplot' }] });
    if (kx && kx.braki && s.pytanie !== 'korelacje' && kx.braki / A.wiersze > 0.2)
      W.push({ poziom: 'rada', tekst: _F('„{0}” ma {1}% pustych wartości — seaborn je pomija, więc wykres pokazuje tylko część danych.', s.x, Math.round(100 * kx.braki / A.wiersze)) });
    if (yOdUstawione(s) && +s.yOd <= 0 && s.logY && logi.logY && logMozliwy(A, s.y))
      W.push({ poziom: 'rada', tekst: 'Przy log-skali oś Y nie może zacząć się od 0 ani niżej (logarytm z 0 nie istnieje) — kreator pominął „oś Y od”.', akcja: ['Wyłącz log', { logY: false }] });
    if (s.pytanie === 'zaleznosc' && s.typ === 'regplot' && s.hue)
      W.push({ poziom: 'rada', tekst: 'regplot nie umie hue (kolorów grup) — dla prostej w każdej grupie osobno użyj sns.lmplot(..., hue=...).' });
    return W;
  }

  // --- „Jak czytać” + odnośniki do kompendium (tylko istniejące id; sprawdzane jeszcze w UI z MANIFEST)
  function jakCzytac(s) {
    const T = {
      'rozklad/histplot': ['Każdy słupek to przedział wartości, a jego wysokość — ile wierszy w nim jest. Szukaj „górki” (typowe wartości) i sprawdź, czy jeden ogon jest dłuższy — to skośność.', 'lex-viz-rozklad'],
      'rozklad/boxplot': ['Pudełko to środkowe 50% danych, kreska w środku — mediana. Kropki za „wąsami” to wartości odstające (nietypowo duże lub małe).', 'lex-viz-rozklad'],
      'rozklad/violinplot': ['Szerokość „skrzypiec” mówi, ile danych jest przy danej wartości (to wygładzony histogram); w środku jest mały boxplot z medianą.', 'lex-viz-rozklad'],
      'rozklad/kdeplot': ['Gładka krzywa gęstości: gdzie wyżej, tam więcej danych. Patrz na kształt (ile górek, gdzie szczyt), a nie na liczby na osi Y.', 'lex-viz-rozklad'],
      'grupy/boxplot': ['Porównuj kreski median: wyżej = typowo większe wartości w tej grupie. Wyższe pudełko = większy rozrzut w grupie.', 'lex-viz-grupy'],
      'grupy/barplot': ['Słupek to średnia w grupie, czarna kreska — niepewność tej średniej (95% przedział ufności). Jeśli kreski dwóch grup mocno na siebie zachodzą, różnica może być przypadkiem.', 'lex-viz-grupy'],
      'grupy/stripplot': ['Każda kropka to jeden wiersz. Widzisz wszystkie wartości: gdzie się zagęszczają i czy jakaś grupa ma pojedyncze skrajne punkty.', 'lex-viz-grupy'],
      'grupy/violinplot': ['Każde „skrzypce” to kształt rozkładu w grupie: szersze miejsce = więcej wierszy z taką wartością. Porównuj położenie i kształt.', 'lex-viz-grupy'],
      'zaleznosc/scatterplot': ['Każda kropka to jeden wiersz (x, y). Kropki w skośnym pasie w górę = gdy x rośnie, y też; chmura bez kształtu = brak zależności liniowej.', 'lex-viz-zaleznosc'],
      'zaleznosc/regplot': ['Czerwona linia to najlepiej dopasowana prosta, pasmo wokół niej — niepewność. Nachylenie mówi, o ile średnio rośnie y, gdy x rośnie o 1. Pamiętaj: zależność to jeszcze nie przyczyna.', 'lex-viz-zaleznosc'],
      'trend/lineplot': ['Patrz na kierunek (rośnie / spada), powtarzające się górki (sezonowość) i nagłe skoki. Jeśli wokół linii jest jasne pasmo — to niepewność średniej w danym punkcie czasu.', 'lex-viz-zaleznosc'],
      'udzial/bar': ['Każdy słupek to procent całości — wszystkie razem dają 100%. Długości słupków porównuje się łatwo, więc od razu widać, która kategoria dominuje.', 'lex-viz-grupy'],
      'udzial/pie': ['Każdy wycinek to procent całości. Oko słabo porównuje kąty — przy podobnych wycinkach odczytuj procenty z etykiet.', 'metoda-viz-pie'],
      'korelacje/heatmap': ['Każde pole to korelacja dwóch kolumn: blisko +1 (czerwone) — rosną razem, blisko −1 (niebieskie) — jedna rośnie, druga maleje, około 0 — brak związku liniowego. Przekątna to zawsze 1 (kolumna sama ze sobą).', 'lex-st-korelacja'],
    };
    const r = T[s.pytanie + '/' + s.typ] || ['', 'lex-viz-dobor'];
    const linki = [[r[1], 'otwórz hasło w kompendium']];
    if (s.pytanie === 'zaleznosc' || s.pytanie === 'korelacje') linki.push(['pojecie-korelacja', 'korelacja to nie przyczyna']);
    if (s.pytanie === 'grupy' && s.typ === 'barplot') linki.push(['metoda-pd-median', 'mediana a średnia']);
    linki.push(['lex-viz-dobor', 'który wykres do jakiego pytania']);
    return { tekst: r[0], linki };
  }

  const RDZEN = { ZBIORY, PYTANIA, TYPY, analizuj, wykryjSeparator, parsujCSV, kolumnyDla, uzupelnij, stanPoczatkowy, generuj, ostrzezenia, jakCzytac, dodatkiDla };
  if (typeof module === 'object' && module.exports) module.exports = RDZEN;
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  window.KreatorWykresuRdzen = RDZEN;

  // ===================================================================== UI
  const EID = 'kw-kod';
  const esc = t => String(t === undefined || t === null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let S = stanPoczatkowy();
  let A = null;            // analiza aktualnego zbioru
  const analizy = {};      // cache analiz per zbiór
  let wlasny = { tekst: '', A: null };
  let reczny = false;      // tryb „Edytuj sam”
  let cont = null;
  let timer = null, biegnie = false, ponownie = false;
  let manifestTxt = null;

  function idIstnieje(id) {
    if (manifestTxt === null) { try { manifestTxt = JSON.stringify(window.MANIFEST || {}); } catch (e) { manifestTxt = ''; } }
    return !manifestTxt || manifestTxt.indexOf('"' + id + '"') >= 0;
  }
  const zbiorAkt = () => S.zbior === 'wlasny' ? { id: 'wlasny', label: 'Twój CSV' } : ZBIORY.find(z => z.id === S.zbior);

  async function wczytajZbior(id) {
    if (id === 'wlasny') return wlasny.A;
    if (analizy[id]) return analizy[id];
    const z = ZBIORY.find(x => x.id === id);
    if (!(window.BAZY_CSV && window.BAZY_CSV[z.csv])) {
      if (window.LOADER && LOADER.wczytajPlik) await LOADER.wczytajPlik(z.plik);
    }
    const tekst = window.BAZY_CSV && window.BAZY_CSV[z.csv];
    if (!tekst) throw new Error(_F('Brak danych {0}', z.csv));
    analizy[id] = analizuj(tekst, { sep: ',' });
    analizy[id].pref = z.pref;
    return analizy[id];
  }

  // Wejście z Laboratorium → Piaskownica („📊 Narysuj wynik w Kreatorze”): tabela wyniku jako „wklej swój CSV”.
  window.kreatorWczytajCSV = function (tekst) {
    reczny = false;
    wlasny.tekst = String(tekst || '');
    const sep = wykryjSeparator(wlasny.tekst);
    wlasny.A = analizuj(wlasny.tekst, { sep, decimal: '.' });
    S.zbior = 'wlasny'; S._reczne = {}; S._xUser = false; S.tytul = ''; S.osX = ''; S.osY = '';
    S.x = ''; S.y = ''; S.hue = ''; S.heat = []; S._topDla = null;
    if (!wlasny.A.blad) uzupelnij(S, wlasny.A);
  };

  window.widokKreatorWykresu = async function (c) {
    cont = c;
    if (editors[EID]) delete editors[EID];
    cont.innerHTML = '<div class="pracownia-tytul">📊 Kreator wykresu</div>'
      + '<div class="kw-intro">Wybierz dane i pytanie, na które szukasz odpowiedzi — kreator dobierze wykres, napisze kod i od razu go narysuje. Kod możesz potem zmienić sam.</div>'
      + '<div class="kw-uklad"><div class="kw-lewa" id="kw-lewa"></div>'
      + '<div class="kw-prawa">'
      + '<div id="kw-ostrzezenia" class="kw-ostrzezenia"></div>'
      + '<div class="kw-kod-pasek"><span class="kw-krok-tyt"><span class="kw-nr">6</span> Kod</span>'
      + '<span class="kw-tryb" id="kw-tryb">na żywo — zmienia się z każdym wyborem</span>'
      + '<span class="kw-przyciski"><button class="kw-btn" id="kw-edytuj">✎ Edytuj sam</button>'
      + '<button class="kw-btn kw-btn-run" id="kw-uruchom" hidden>▶ Uruchom</button>'
      + '<button class="kw-btn" id="kw-wroc" hidden>↺ Wróć do kreatora</button>'
      + '<button class="kw-btn" id="kw-kopiuj">⧉ Kopiuj</button></span></div>'
      + '<div class="kw-kod"><textarea id="kw-ta"></textarea></div>'
      + '<div class="kw-wynik-wrap"><div class="output show" id="kw-wynik"><i>Wykres pojawi się tutaj.</i></div></div>'
      + '<div id="kw-czytaj" class="kw-czytaj"></div>'
      + '</div></div>';
    const ta = cont.querySelector('#kw-ta');
    if (typeof CodeMirror !== 'undefined') {
      editors[EID] = CodeMirror.fromTextArea(ta, { mode: 'python', theme: 'monokai', lineNumbers: true, lineWrapping: true, indentUnit: 4, viewportMargin: Infinity, readOnly: reczny ? false : 'nocursor' });
    } else {
      editors[EID] = { _ta: ta, getValue() { return ta.value; }, setValue(v) { ta.value = v; }, setOption(k, v) { if (k === 'readOnly') ta.readOnly = !!v; }, refresh() {} };
    }
    podepnijZdarzenia();
    try { A = await wczytajZbior(S.zbior); } catch (e) { A = null; }
    if (!A && S.zbior === 'wlasny') { S.zbior = 'tips'; A = await wczytajZbior('tips'); }
    if (A && !A.blad) uzupelnij(S, A);
    rysujFormularz();
    odswiez(true);
    ustawTryb();
  };

  function opcjeSelect(lista, wybrana, pusta) {
    let h = pusta ? '<option value="">' + esc(pusta) + '</option>' : '';
    const opt = n => { const k = kol(A, n); return '<option value="' + esc(n) + '"' + (n === wybrana ? ' selected' : '') + '>' + esc(n) + (k ? ' · ' + opisTypuKol(k, true) : '') + '</option>'; };
    h += lista.pasujace.map(opt).join('');
    if (lista.niepasujace.length) h += '<optgroup label="⚠ niezalecane (kreator wyjaśni dlaczego)">' + lista.niepasujace.map(opt).join('') + '</optgroup>';
    return h;
  }
  function opisTypuKol(k, krotko) {
    if (k.typ === 'liczbowa') return k.id ? _T('identyfikator') : (k.malo ? _F('liczba ({0} wart.)', k.unikalne) : _T('liczba'));
    if (k.typ === 'kategoryczna') return krotko ? _F('{0} kat.', k.unikalne) : _F('kategoria ({0})', k.unikalne);
    if (k.typ === 'data') return _EN() ? 'date' : 'data';   // nie przez słownik: „data” to też angielskie słowo w innych napisach
    return _F('tekst ({0} różnych)', k.unikalne);
  }
  const IKONA = { liczbowa: '🔢', kategoryczna: '🏷', data: '📅', tekst: '🔤' };

  function rysujFormularz() {
    const L = cont.querySelector('#kw-lewa');
    if (!L) return;
    let h = '';
    // 1 Dane
    h += '<section class="kw-krok"><h4><span class="kw-nr">1</span> Dane</h4>'
      + '<select id="kw-zbior" class="kw-sel kw-sel-szer">' + ZBIORY.map(z => '<option value="' + z.id + '"' + (z.id === S.zbior ? ' selected' : '') + '>' + esc(z.label) + '</option>').join('')
      + '<option value="wlasny"' + (S.zbior === 'wlasny' ? ' selected' : '') + '>📋 wklej swój CSV…</option></select>';
    if (S.zbior === 'wlasny') {
      h += '<div class="kw-wklej"><textarea id="kw-csv" class="kw-csv" spellcheck="false" placeholder="' + esc(_T('Wklej tu dane z nagłówkiem w pierwszym wierszu, np.\nmiasto,miesiac,sprzedaz\nGdańsk,1,120\nPoznań,1,95')) + '">' + esc(wlasny.tekst) + '</textarea>'
        + '<button class="kw-btn kw-btn-run" id="kw-csv-ok">Wczytaj dane</button> <span class="kw-mini">separator (, ; tab) i przecinek dziesiętny wykryję sam</span></div>';
    }
    if (A && A.blad) h += '<div class="kw-blad">' + esc(A.blad) + '</div>';
    if (A && !A.blad) {
      h += '<div class="kw-mini">' + _F('{0} wierszy · {1} kolumn', A.wiersze.toLocaleString(_LOC()), A.kolumny.length) + (S.zbior === 'wlasny' ? ' · ' + _T('zapisane jako') + ' <code>' + PLIK_WLASNY + '</code>' : '') + '</div>'
        + '<div class="kw-kolumny">' + A.kolumny.map(k => '<span class="kw-kol kw-kol-' + (k.id ? 'tekst' : k.typ) + '" title="' + esc(_F('np. {0}', k.probka.join(', ')) + (k.braki ? _F(' · puste: {0}', k.braki) : '')) + '">' + IKONA[k.id ? 'tekst' : k.typ] + ' ' + esc(k.nazwa) + ' <i>' + esc(opisTypuKol(k)) + '</i></span>').join('') + '</div>'
        + '<div class="kw-legenda">🔢 liczbowa · 🏷 kategoryczna · 📅 data · 🔤 tekst / identyfikator (kreator go pomija)</div>';
    }
    h += '</section>';
    if (!A || A.blad) { L.innerHTML = h; return; }
    // 2 Pytanie
    h += '<section class="kw-krok"><h4><span class="kw-nr">2</span> Co chcesz zobaczyć?</h4><div class="kw-pytania">'
      + PYTANIA.map(p => '<button class="kw-pyt' + (p.id === S.pytanie ? ' on' : '') + '" data-pytanie="' + p.id + '"><span class="kw-ik">' + p.ikona + '</span><b>' + esc(p.label) + '</b><span>' + esc(p.opis) + '</span></button>').join('')
      + '</div></section>';
    // 3 Typ
    h += '<section class="kw-krok"><h4><span class="kw-nr">3</span> Typ wykresu</h4><div class="kw-typy">'
      + TYPY[S.pytanie].map(t => '<button class="kw-typ' + (t.id === S.typ ? ' on' : '') + '" data-typ="' + t.id + '"><b>' + esc(t.label) + '</b><span>' + esc(t.kiedy) + '</span></button>').join('')
      + '</div></section>';
    // 4 Kolumny
    h += '<section class="kw-krok"><h4><span class="kw-nr">4</span> Kolumny</h4>';
    if (S.pytanie === 'korelacje') {
      const o = kolumnyDla('heat', S, A);
      h += '<div class="kw-mini">Zaznacz kolumny liczbowe do porównania:</div><div class="kw-heat">'
        + o.pasujace.map(n => '<label><input type="checkbox" data-heat="' + esc(n) + '"' + (S.heat.indexOf(n) >= 0 ? ' checked' : '') + '> ' + esc(n) + '</label>').join('') + '</div>';
      if (o.niepasujace.length) h += '<details class="kw-niepas"' + (S.heat.some(n => o.niepasujace.indexOf(n) >= 0) ? ' open' : '') + '><summary>⚠ kolumny nieliczbowe (' + o.niepasujace.length + ')</summary><div class="kw-heat">'
        + o.niepasujace.map(n => '<label><input type="checkbox" data-heat="' + esc(n) + '"' + (S.heat.indexOf(n) >= 0 ? ' checked' : '') + '> ' + esc(n) + '</label>').join('') + '</div></details>';
    } else {
      const lx = { rozklad: 'x — kolumna, której rozkład oglądasz', grupy: 'x — grupy (kategorie)', zaleznosc: 'x — pierwsza liczba', trend: 'x — czas', udzial: 'kategorie (części całości)' }[S.pytanie];
      h += '<label class="kw-pole"><span>' + lx + '</span><select id="kw-x" class="kw-sel">' + opcjeSelect(kolumnyDla('x', S, A), S.x) + '</select></label>';
      if (maY(S)) {
        const ly = { grupy: 'y — liczba porównywana w grupach', zaleznosc: 'y — druga liczba', trend: 'y — co mierzysz w czasie', udzial: 'wielkość części' }[S.pytanie];
        h += '<label class="kw-pole"><span>' + ly + '</span><select id="kw-y" class="kw-sel">' + opcjeSelect(kolumnyDla('y', S, A), S.y, S.pytanie === 'udzial' ? 'liczba wierszy (ile razy)' : null) + '</select></label>';
      }
      if (maHue(S)) {
        const lh = kolumnyDla('hue', S, A); lh.pasujace = lh.pasujace.filter(n => n !== S.x && n !== S.y);
        h += '<label class="kw-pole"><span>hue — kolor wg grupy (opcjonalnie)</span><select id="kw-hue" class="kw-sel">' + opcjeSelect(lh, S.hue, '— bez podziału —') + '</select></label>';
      } else if (S.pytanie === 'zaleznosc') h += '<div class="kw-mini">regplot nie ma hue — do prostej w każdej grupie służy <code>sns.lmplot</code>.</div>';
    }
    h += '</section>';
    // 5 Dodatki
    const D = dodatkiDla(S);
    const pole = (id, etyk, val, ph, typ) => '<label class="kw-pole kw-pole-m"><span>' + etyk + '</span><input id="' + id + '" class="kw-in" type="' + (typ || 'text') + '" value="' + esc(val) + '" placeholder="' + esc(ph || '') + '"></label>';
    const chk = (id, etyk, on, dis) => '<label class="kw-chk' + (dis ? ' kw-dis' : '') + '"><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + '> ' + etyk + '</label>';
    h += '<section class="kw-krok"><details class="kw-dodatki" open><summary><h4><span class="kw-nr">5</span> Dodatki</h4></summary><div class="kw-dod-siatka">';
    h += pole('kw-tytul', 'tytuł', S.tytul, tytulDomyslny(S));
    if (D.osie) { h += pole('kw-osx', 'podpis osi X', S.osX, S.x); h += pole('kw-osy', 'podpis osi Y', S.osY, ''); }
    if (D.bins) h += pole('kw-bins', 'bins (liczba słupków)', S.bins, 'auto', 'number');
    if (D.kolejnosc) {
      const kx = kol(A, S.x);
      h += '<label class="kw-pole kw-pole-m"><span>kolejność kategorii</span><select id="kw-kolejnosc" class="kw-sel">'
        + [['', 'jak w danych'], ['alfabet', 'alfabetycznie'], ['wartosc', 'od największej ' + (S.typ === 'barplot' ? 'średniej' : 'mediany')]].concat(kx && kx.porzadek ? [['naturalna', _F('naturalna ({0}…)', kx.porzadek.slice(0, 3).join(', '))]] : [])
          .map(o => '<option value="' + o[0] + '"' + (o[0] === S.kolejnosc ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select></label>';
    }
    if (D.topN) {
      const kx = kol(A, S.x);
      if (kx && kx.unikalne > 5) h += '<label class="kw-pole kw-pole-m"><span>' + (S.pytanie === 'udzial' ? 'tylko N największych (+ „Inne”)' : 'tylko N najczęstszych grup') + '</span><select id="kw-topn" class="kw-sel">'
        + [0, 4, 5, 8, 10, 15].filter(n => n < kx.unikalne).map(n => '<option value="' + n + '"' + (n === +S.topN ? ' selected' : '') + '>' + (n ? n : _F('wszystkie ({0})', kx.unikalne)) + '</option>').join('') + '</select></label>';
    }
    if (D.agregacja) h += '<label class="kw-pole kw-pole-m"><span>kilka wierszy w tym samym czasie →</span><select id="kw-agregacja" class="kw-sel"><option value="srednia"' + (S.agregacja === 'srednia' ? ' selected' : '') + '>średnia (z pasmem niepewności)</option><option value="suma"' + (S.agregacja === 'suma' ? ' selected' : '') + '>suma (np. sprzedaż dzienna)</option></select></label>';
    if (D.paleta) {
      const lista = S.pytanie === 'korelacje' ? CMAPY : PALETY;
      h += '<label class="kw-pole kw-pole-m"><span>' + (S.pytanie === 'korelacje' ? 'mapa kolorów' : 'paleta kolorów') + '</span><select id="kw-paleta" class="kw-sel">' + lista.map(o => '<option value="' + o[0] + '"' + (o[0] === S.paleta ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select></label>';
    }
    h += '<label class="kw-pole kw-pole-m"><span>rozmiar</span><select id="kw-rozmiar" class="kw-sel">' + [['maly', 'mały (6×4)'], ['sredni', 'średni (8×5)'], ['duzy', 'duży (11×6)']].map(o => '<option value="' + o[0] + '"' + (o[0] === S.rozmiar ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select></label>';
    if (D.alpha) h += pole('kw-alpha', 'przezroczystość punktów (alpha 0–1)', S.alpha, '1 = pełne', 'number');
    if (D.yOd) h += pole('kw-yod', 'oś Y zaczyna się od', S.yOd, 'automatycznie', 'number');
    h += '</div><div class="kw-chki">';
    if (D.srednia) h += chk('kw-srednia', 'linia średniej', S.srednia);
    if (D.logX) h += chk('kw-logx', 'log-skala osi X', S.logX);
    if (D.logY) h += chk('kw-logy', 'log-skala osi Y', S.logY);
    h += '</div></details></section>';
    L.innerHTML = h;
  }

  function odswiez(natychmiast) {
    if (!cont || !A || A.blad) {
      const o = cont && cont.querySelector('#kw-ostrzezenia'); if (o) o.innerHTML = '';
      return;
    }
    // ostrzeżenia
    const W = ostrzezenia(S, A);
    const box = cont.querySelector('#kw-ostrzezenia');
    box.innerHTML = W.map((w, i) => '<div class="kw-ostrz kw-' + w.poziom + '"><span class="kw-ostrz-ik">' + (w.poziom === 'zle' ? '⚠' : '💡') + '</span><span>' + esc(w.tekst)
      + (w.akcja ? ' <button class="kw-akcja" data-w="' + i + '" data-a="1">' + esc(w.akcja[0]) + '</button>' : '')
      + (w.akcja2 ? ' <button class="kw-akcja" data-w="' + i + '" data-a="2">' + esc(w.akcja2[0]) + '</button>' : '') + '</span></div>').join('');
    box._W = W;
    // jak czytać
    const J = jakCzytac(S);
    const linki = J.linki.filter((l, i, t) => idIstnieje(l[0]) && t.findIndex(x => x[0] === l[0]) === i);
    cont.querySelector('#kw-czytaj').innerHTML = '<b>Jak czytać ten wykres?</b> ' + esc(J.tekst)
      + (linki.length ? '<div class="analiza-xlinki">' + linki.map(l => '<a class="analiza-xlink" data-id="' + esc(l[0]) + '">⟳ ' + esc(l[1]) + '</a>').join('') + '</div>' : '');
    if (reczny) return;
    editors[EID].setValue(generuj(S, A, zbiorAkt()));
    clearTimeout(timer);
    timer = setTimeout(uruchom, natychmiast ? 0 : 450);
  }

  async function uruchom() {
    if (biegnie) { ponownie = true; return; }
    const out = cont && cont.querySelector('#kw-wynik');
    if (!out) return;
    if (typeof pyodideReadyPromise === 'undefined' || typeof uruchomKomorke !== 'function') { out.innerHTML = '<i>Python nie jest dostępny na tej stronie.</i>'; return; }
    biegnie = true;
    try {
      let gotowy = false;
      pyodideReadyPromise.then(() => { gotowy = true; });
      await new Promise(r => setTimeout(r, 0));
      if (!gotowy) out.innerHTML = '<i>⏳ Python jeszcze się ładuje (pierwsze uruchomienie strony) — wykres narysuje się sam, gdy będzie gotowy.</i>';
      const py = await pyodideReadyPromise;
      if (!py || !document.body.contains(out)) return;
      if (S.zbior === 'wlasny' && wlasny.tekst) py.FS.writeFile(PLIK_WLASNY, wlasny.tekst);
      await uruchomKomorke(EID, 'kw-wynik');
    } finally {
      biegnie = false;
      if (ponownie) { ponownie = false; uruchom(); }
    }
  }

  function ustawTryb() {
    if (!cont) return;
    const $ = s => cont.querySelector(s);
    $('#kw-edytuj').hidden = reczny; $('#kw-uruchom').hidden = !reczny; $('#kw-wroc').hidden = !reczny;
    $('#kw-tryb').textContent = reczny ? 'edytujesz sam — zmiany w kreatorze nie nadpisują kodu' : 'na żywo — zmienia się z każdym wyborem';
    $('#kw-tryb').classList.toggle('kw-tryb-reczny', reczny);
    cont.querySelector('.kw-kod').classList.toggle('kw-kod-reczny', reczny);
    if (editors[EID]) editors[EID].setOption('readOnly', reczny ? false : 'nocursor');
  }

  function zmien(zmiany, przerysuj) {
    const strukt = ['zbior', 'pytanie', 'typ', 'x', 'y', 'hue', 'heat', 'topN'].some(k => k in zmiany);
    Object.assign(S, zmiany);
    if ('x' in zmiany) S._xUser = true;
    if ('pytanie' in zmiany || 'zbior' in zmiany) { S._xUser = false; S._reczne = {}; S.tytul = ''; S.osX = ''; S.osY = ''; }
    ['x', 'y'].forEach(r => { if (r in zmiany && !('pytanie' in zmiany)) (S._reczne = S._reczne || {})[r] = true; });
    if (strukt) uzupelnij(S, A);
    if (przerysuj !== false) rysujFormularz();
    odswiez(false);
  }

  function podepnijZdarzenia() {
    const TXT = { 'kw-tytul': 'tytul', 'kw-osx': 'osX', 'kw-osy': 'osY', 'kw-bins': 'bins', 'kw-alpha': 'alpha', 'kw-yod': 'yOd' };
    const SEL = { 'kw-x': 'x', 'kw-y': 'y', 'kw-hue': 'hue', 'kw-kolejnosc': 'kolejnosc', 'kw-paleta': 'paleta', 'kw-rozmiar': 'rozmiar', 'kw-agregacja': 'agregacja', 'kw-topn': 'topN' };
    const CHK = { 'kw-srednia': 'srednia', 'kw-logx': 'logX', 'kw-logy': 'logY' };
    cont.addEventListener('input', e => {
      const id = e.target.id;
      if (TXT[id]) { S[TXT[id]] = e.target.value; odswiez(false); }
      if (id === 'kw-csv') wlasny.tekst = e.target.value;
    });
    cont.addEventListener('change', async e => {
      const id = e.target.id;
      if (id === 'kw-zbior') {
        const v = e.target.value;
        S.zbior = v; S._reczne = {}; S._xUser = false; S.tytul = ''; S.osX = ''; S.osY = '';
        if (v === 'wlasny') { A = wlasny.A; rysujFormularz(); if (A && !A.blad) { uzupelnij(S, A); rysujFormularz(); odswiez(true); } return; }
        try { A = await wczytajZbior(v); } catch (err) { A = { blad: _F('Nie udało się wczytać zbioru: {0}', err.message) }; }
        if (!A.blad) uzupelnij(S, A);
        rysujFormularz(); odswiez(true); return;
      }
      if (SEL[id]) { zmien({ [SEL[id]]: id === 'kw-topn' ? +e.target.value : e.target.value }); return; }
      if (CHK[id]) { zmien({ [CHK[id]]: e.target.checked }); return; }
      if (e.target.dataset && e.target.dataset.heat !== undefined) {
        const n = e.target.dataset.heat;
        const h = S.heat.filter(x => x !== n); if (e.target.checked) h.push(n);
        const kolejn = A.kolumny.map(k => k.nazwa);
        h.sort((a, b) => kolejn.indexOf(a) - kolejn.indexOf(b));
        S.heat = h; rysujFormularz(); odswiez(false);
      }
    });
    cont.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b || !cont.contains(b)) return;
      if (b.dataset.pytanie) { zmien({ pytanie: b.dataset.pytanie }); return; }
      if (b.dataset.typ) { zmien({ typ: b.dataset.typ }); return; }
      if (b.classList.contains('kw-akcja')) {
        const w = cont.querySelector('#kw-ostrzezenia')._W[+b.dataset.w];
        const a = b.dataset.a === '2' ? w.akcja2 : w.akcja;
        if (a) zmien(Object.assign({}, a[1]));
        return;
      }
      if (b.id === 'kw-csv-ok') {
        const t = (cont.querySelector('#kw-csv') || {}).value || '';
        wlasny.tekst = t;
        const sep = wykryjSeparator(t);
        const probka = parsujCSV(t.split(/\r?\n/).slice(0, 30).join('\n'), sep);
        const przecinek = sep !== ',' && probka.slice(1).some(r => r.some(v => /^-?\d+,\d+$/.test(v.trim())));
        wlasny.A = analizuj(t, { sep, decimal: przecinek ? ',' : '.' });
        A = wlasny.A;
        if (!A.blad) { S.x = ''; S.y = ''; S.hue = ''; S.heat = []; S._topDla = null; uzupelnij(S, A); }
        rysujFormularz(); odswiez(true); return;
      }
      if (b.id === 'kw-edytuj') { reczny = true; ustawTryb(); if (editors[EID].focus) editors[EID].focus(); return; }
      if (b.id === 'kw-wroc') { reczny = false; ustawTryb(); odswiez(true); return; }
      if (b.id === 'kw-uruchom') { uruchom(); return; }
      if (b.id === 'kw-kopiuj') {
        const kod = editors[EID].getValue();
        const ok = () => { b.textContent = '✓ Skopiowano'; setTimeout(() => { b.textContent = '⧉ Kopiuj'; }, 1500); };
        if (navigator.clipboard) navigator.clipboard.writeText(kod).then(ok, () => {}); else ok();
      }
    });
  }
})();
