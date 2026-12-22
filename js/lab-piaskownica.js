// Laboratorium → „🧰 Piaskownica” (16.10; partia 3A: wiele zbiorów, Łączenie, NumPy, SQL). Wygląd wg makiety 4.
// Twoje dane = kilka zbiorów naraz (zakładki: tabele, listy, tablice NumPy, gotowe zbiory kompendium) → kroki
// z rozwijanych list → wynik + kod całości. WYNIKI LICZY PRAWDZIWY PYTHON (Pyodide: pandas, NumPy, sqlite3):
//   • z kroków budujemy skrypt; KOD POKAZANY = KOD WYKONYWANY: każdy krok to dokładnie ten tekst, który widać
//     w zakładce „Kod” (exec tego samego napisu), krok wyłączony / pominięty / bez kolumny / bez tabeli jest
//     w kodzie zakomentowany i się nie wykonuje; każdy krok ma swoją zmienną („na której tabeli”);
//   • po każdym kroku Python zapisuje migawkę zmiennej kroku (DataFrame/Series → to_json(orient="split"),
//     lista → json, ndarray → tolist + shape), każdy krok w osobnym try/except — błąd jednego kroku pokazujemy
//     przy nim (po polsku + oryginał), dane przechodzą wtedy bez zmian, dalsze kroki liczą się dalej;
//   • różnice przed/po liczy JS z migawek, a liczby w „Co się stało” i ostrzeżeniach pochodzą z migawek
//     i z małych pomiarów Pythona (ostrzeżenia tylko z tego, co Python faktycznie policzył);
//   • tryb „SQL na tabelach”: tabele trafiają do SQLite w pamięci (to_sql), kroki składają się w JEDNO zapytanie
//     (po każdym kroku Python wykonuje zapytanie do tego miejsca); „to samo w pandas” = kod pandas wykonany
//     na kopii danych i porównany z wynikiem SQL;
//   • „⇄ porównaj” też liczy Python (ten sam przedrostek kroków, potem każdy wariant na kopii danych).
// Wejście: window.LabPiaskownica.widok(kontener). Test: window.LabPiaskownica.test (skrypt, stan, ustaw…).
// Partia 3B: przycisk „🤖 Ucz model na tym” (tabela po krokach → Warsztat ML) i LabPiaskownica.silnik (wspólne uruchamianie Pythona).
(function () {
  'use strict';
  // EN (runda 10): w trybie EN napisy składane z liczb i nazw biorą wersję angielską (_L), stałe napisy — z data/en/ui-lab-piaskownica.js (DOM)
  const EN = !!(window.JEZYK && window.JEZYK.en);
  const _L = (pl, en) => EN ? en : pl;
  const esc = s => String(s === undefined || s === null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const Q = s => JSON.stringify(String(s));                     // literał napisu Pythona (JSON ⊂ Python dla napisów)
  const pyLit = v => v === null || v === undefined ? 'None' : Array.isArray(v) ? '[' + v.map(pyLit).join(', ') + ']'
    : typeof v === 'boolean' ? (v ? 'True' : 'False') : typeof v === 'number' ? String(v) : JSON.stringify(String(v));
  const fpl = v => typeof v === 'number' ? String(+v.toFixed(4)).replace('-', '−').replace('.', EN ? '.' : ',') : String(v);   // liczba w tekście (przecinek; EN — kropka)
  const kszt = sh => '(' + (sh || []).join(', ') + ((sh || []).length === 1 ? ',' : '') + ')';
  const qi = n => /^[A-Za-z_][A-Za-z0-9_]*$/.test(n) ? n : '"' + String(n).replace(/"/g, '""') + '"';   // nazwa w SQL
  const czyLiczba = s => /^\s*-?\d+(\.\d+)?\s*$/.test(String(s));

  const PRZ_CSV = 'imie,miasto,wiek,wydatki\nAnia,Kraków,28,120\nBartek, warszawa ,35,\nCelina,Gdańsk,,95\nDarek,Kraków,41,3000\nAnia,Kraków,28,120\nEwa,Poznań,23,80\nFranek,,30,110\nGosia,Warszawa,35,140';
  const PRZ_LISTA = '3, 8, None, 6, 8, 9, 2, 4';
  const PRZ_NP = '1, 2, 3; 4, 5, 6';
  const PRZ_T2 = 'miasto,wojewodztwo\nKraków,małopolskie\nWarszawa,mazowieckie\nGdańsk,pomorskie';
  const PRZ_KLIENCI = 'id_klienta,imie,miasto\n1,Ania,Kraków\n2,Bartek,Warszawa\n3,Celina,Gdańsk\n3,Celina,Sopot\n5,Ewa,Poznań';
  const PRZ_ZAMOWIENIA = 'nr,id_klienta,kwota\n101,1,120\n102,2,80\n103,3,45\n104,1,200\n105,4,60';
  const MAX_WIERSZY = 8, LIMIT = 200;
  const ZAJETE = new Set(['pd', 'np', 'sns', 'con', 'sqlite3', 'wynik', 'wiersz', 'kolumna', 'q1', 'q3', 'iqr', 'suma', 'wyniki', 'x', 'zapytanie', 'print', 'len', 'sum', 'max', 'min', 'list', 'dict', 'sorted', 'round', 'str', 'int', 'float', 'bool', 'type', 'range', 'input', 'id',
    'False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await', 'break', 'class', 'continue', 'def', 'del', 'elif', 'else', 'except', 'finally', 'for', 'from', 'global', 'if', 'import', 'in', 'is', 'lambda', 'nonlocal', 'not', 'or', 'pass', 'raise', 'return', 'try', 'while', 'with', 'yield']);
  const RODZ = { t: { n: 'tabela', ik: '▦', na: 'na tabeli' }, l: { n: 'lista', ik: '≡', na: 'na liście' }, n: { n: 'tablica NumPy', ik: '⊞', na: 'na tablicy' } };

  // ---------------------------------------------------------------- gotowe zbiory (te same pliki co Kreator / rejestr baz)
  const GOTOWE = [
    { id: 'tips', n: 'tips — napiwki w restauracji', plik: 'data/bazy/zbiory-offline.js', csv: 'tips.csv', sns: 1 },
    { id: 'penguins', n: 'penguins — pingwiny', plik: 'data/bazy/zbiory-offline.js', csv: 'penguins.csv', sns: 1 },
    { id: 'flights', n: 'flights — pasażerowie linii lotniczych', plik: 'data/bazy/zbiory-offline.js', csv: 'flights.csv', sns: 1 },
    { id: 'titanic', n: 'titanic — pasażerowie Titanica', plik: 'data/bazy/titanic.js', csv: 'titanic.csv' },
    { id: 'gry', n: 'game-sales — sprzedaż gier', plik: 'data/bazy/game-sales.js', csv: 'game-sales.csv' },
    { id: 'paragony', n: 'shop-receipts — paragony sklepu', plik: 'data/bazy/shop-receipts.js', csv: 'shop-receipts.csv' },
  ];
  const GOT = {};   // id → {kol, idx, wier, dt, nAll} (pierwsze LIMIT wierszy, sparsowane w JS tylko do list kolumn)
  const gotowyDef = id => GOTOWE.find(g => g.id === id);
  const kodWczytania = (g, v) => v + ' = ' + (g.sns ? 'sns.load_dataset(' + Q(g.id) + ')' : 'pd.read_csv(' + Q(g.csv) + ')') + '.head(' + LIMIT + ')';
  function csvParsuj(txt, max) {           // CSV z cudzysłowami; max = ile wierszy danych
    const w = []; let r = [], pole = '', q = false, i = 0;
    for (; i < txt.length; i++) {
      const c = txt[i];
      if (q) { if (c === '"') { if (txt[i + 1] === '"') { pole += '"'; i++; } else q = false; } else pole += c; continue; }
      if (c === '"') q = true; else if (c === ',') { r.push(pole); pole = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && txt[i + 1] === '\n') i++; r.push(pole); pole = ''; w.push(r); r = []; if (w.length > max) break; }
      else pole += c;
    }
    if (pole !== '' || r.length) { r.push(pole); w.push(r); }
    return w;
  }
  function tabelaZWierszy(kol, surowe) {
    const wier = surowe.map(p => kol.map((k, j) => { const v = p[j] === undefined ? '' : p[j]; return v.trim() === '' ? null : (!isNaN(+v) ? +v : v); }));
    const dt = {};
    kol.forEach((k, j) => { const w = wier.map(r => r[j]); const num = w.every(v => v === null || typeof v === 'number'); const pelne = w.filter(v => v !== null);
      dt[k] = !num || !pelne.length ? (pelne.length ? 'object' : 'float64') : (w.some(v => v === null) || pelne.some(v => !Number.isInteger(v)) ? 'float64' : 'int64'); });
    return { t: 'df', kol, idx: wier.map((r, i) => i), wier, dt, in: null };
  }
  function wczytajGotowy(id) {
    const g = gotowyDef(id); if (!g) return Promise.resolve(null);
    if (GOT[id]) return Promise.resolve(GOT[id]);
    const gotowe = () => { const t = window.BAZY_CSV && window.BAZY_CSV[g.csv]; if (!t) return null;
      const w = csvParsuj(t, LIMIT), kol = w[0].map((k, i) => k.trim() || 'Unnamed: ' + i), T = tabelaZWierszy(kol, w.slice(1, LIMIT + 1));
      T.nAll = t.replace(/\s+$/, '').split('\n').length - 1; GOT[id] = T; return T; };
    if (window.BAZY_CSV && window.BAZY_CSV[g.csv]) return Promise.resolve(gotowe());
    if (!(window.LOADER && LOADER.wczytajPlik)) return Promise.resolve(null);
    return LOADER.wczytajPlik(g.plik).then(gotowe, () => null);
  }

  // ---------------------------------------------------------------- migawki (format jak z Pythona)
  // tabela: {t:'df', kol, idx, wier, dt, in, seria?}; lista: {t:'lista', el}; NumPy: {t:'np', shape, dtype, el}; skalar: {t:'skalar', v}
  const ci = (T, k) => T.kol.indexOf(k);
  const kolumna = (T, k) => { const i = ci(T, k); return i < 0 ? [] : T.wier.map(r => r[i]); };
  const ileNaN = (T, k) => kolumna(T, k).filter(v => v === null).length;
  const liczbowa = (T, k) => /int|float/.test((T.dt || {})[k] || '');
  const kp = T => T && T.t === 'df' ? T.kol.filter(c => liczbowa(T, c)) : [];
  const kt = T => T && T.t === 'df' ? T.kol.filter(c => !liczbowa(T, c)) : [];
  const kl = l => JSON.stringify(l);
  const rozmiar = T => (T.shape || []).reduce((a, b) => a * b, 1);
  const dl = T => !T ? 0 : T.t === 'df' ? T.wier.length : T.t === 'lista' ? T.el.length : T.t === 'np' ? (T.shape.length ? T.shape[0] : 1) : 1;
  const plaskie = T => T.shape.length === 2 ? [].concat(...T.el) : T.el;

  // ---------------------------------------------------------------- definicje operacji
  // rodz: t (tabela) · l (lista) · n (NumPy) · s (SQL); j: znacznik pd / py / np / sql
  // par.t: koln (kolumna liczbowa), kolt (tekstowa), kol (dowolna), kolw (dowolna albo „(wszystkie)”), kolwsp (wspólna obu tabel),
  //        kolp (kolumna drugiej tabeli), tab (inna tabela), tabn (inna tablica NumPy), sel, num, txt; opc = opcjonalny („+”)
  //        SQL: skol (kolumna źródła), skolo (kolumna albo alias grupy), kolb (kolumna tabeli FROM), kolj (kolumna dołączanej)
  // kod(p, dod, v) → kod kroku (pokazany = wykonywany), v = nazwa zmiennej kroku; pom(p, dod, v) → wyrażenie Pythona (dict)
  // liczone po kroku (_przed = dane przed krokiem); opis(A, B, p, m, rz, C) → „Co się stało”; ost(...) → ostrzeżenia
  // (A/B = migawki przed/po, m = pomiar, C = {v, zb(nazwa) → migawka innego zbioru przed krokiem, k = krok})
  // --- fillna: opcje zależne od typu kolumny, kolumny kroku, wyrażenie wartości (jak w pandas)
  const FILL_WLASNE = ['własna wartość', 'stały tekst'];
  const fillOpcje = (T, kol) => T && T.t === 'df' && T.kol.includes(kol) && !liczbowa(T, kol) ? ['najczęstsza', 'stały tekst'] : ['mediana', 'średnia', '0', 'własna wartość'];
  const fillDomKol = (T, zajete) => { if (!T || T.t !== 'df') return ''; const wolne = T.kol.filter(c => !zajete.includes(c)); return wolne.find(c => ileNaN(T, c)) || wolne[wolne.length - 1] || T.kol[T.kol.length - 1] || ''; };
  const fillKolumny = (p, d) => [[p.kol, p.czym, p.wart]].concat(d.has('kol2') ? [[p.kol2, p.czym2, p.wart2]] : [], d.has('kol3') ? [[p.kol3, p.czym3, p.wart3]] : []);
  const fillWyr = (v, [kol, czym, wart]) => { const c = v + '[' + Q(kol) + ']';
    if (czym === 'mediana') return c + '.median()'; if (czym === 'średnia') return c + '.mean().round(2)'; if (czym === 'najczęstsza') return c + '.mode()[0]';
    if (czym === 'własna wartość') { const t = String(wart === undefined ? '' : wart).trim().replace(',', '.'); return t !== '' && !isNaN(+t) ? String(+t) : (t === '' ? '0' : Q(String(wart).trim())); }
    if (czym === 'stały tekst') { const t = String(wart === undefined ? '' : wart).trim(); return Q(t === '' ? _L('brak danych', 'no data') : t); }
    return '0'; };
  // parametr widoczny w kroku: opcjonalny tylko po dołożeniu; `gdy(p, dod)` = zależny od innych (np. pole „wpisz wartość”)
  const aktywnyPar = (d, k) => (!d.opc || k.dod.has(d.k)) && (!d.gdy || d.gdy(k.p, k.dod));
  const selO = (d, T, p) => typeof d.o === 'function' ? d.o(T, p || {}) : d.o;
  const O = {
    dropna: { n: 'usuń braki', f: 'dropna', gr: 'Czyszczenie', j: 'pd', rodz: 't',
      par: [{ k: 'subset', n: 'subset', t: 'kolw', opc: 1, dom: '(wszystkie)', op: 'tylko według tej kolumny' }, { k: 'how', n: 'how', t: 'sel', o: ['any', 'all'], opc: 1, dom: 'any', op: 'any = choć jeden brak, all = cały wiersz pusty' }],
      kod: (p, d, v) => { const a = []; if (d.has('subset') && p.subset !== '(wszystkie)') a.push('subset=[' + Q(p.subset) + ']'); if (d.has('how')) a.push('how=' + Q(p.how)); return v + ' = ' + v + '.dropna(' + a.join(', ') + ')'; },
      opis: (A, B, p) => 'Usunięto ' + (dl(A) - dl(B)) + ' z ' + dl(A) + ' wierszy, w których ' + (p.how === 'all' ? 'wszystkie pola są puste' : 'jest choć jeden brak') + (p.subset !== '(wszystkie)' ? ' (sprawdzana tylko kolumna ' + p.subset + ')' : '') + '.',
      ost: (A, B) => { const u = dl(A) - dl(B); return dl(A) && u / dl(A) > 0.25 ? ['Wyrzucasz ' + Math.round(100 * u / dl(A)) + '% danych. Rozważ uzupełnienie braków albo parametr subset (tylko ważna kolumna).'] : []; } },
    // v90: kolumny liczbowe (średnia / mediana / 0 / własna wartość) I tekstowe (najczęstsza = mode / stały tekst);
    // jeden krok może uzupełnić 1–3 kolumny naraz → df = df.fillna({'kol1': …, 'kol2': …}) z wartościami liczonymi jak w pandas.
    fillna: { n: 'uzupełnij braki', f: 'fillna', gr: 'Czyszczenie', j: 'pd', rodz: 't',
      par: [{ k: 'kol', n: 'kolumna', t: 'kol', domF: (T, p) => fillDomKol(T, []) }, { k: 'czym', n: 'czym', t: 'sel', o: (T, p) => fillOpcje(T, p.kol) },
        { k: 'wart', n: 'wpisz wartość', t: 'txt', dom: '', gdy: p => FILL_WLASNE.includes(p.czym) },
        { k: 'kol2', n: '+ 2. kolumna', t: 'kol', opc: 1, op: 'uzupełnij w tym samym kroku drugą kolumnę (fillna ze słownikiem)', domF: (T, p) => fillDomKol(T, [p.kol]) },
        { k: 'czym2', n: 'czym (2. kolumna)', t: 'sel', o: (T, p) => fillOpcje(T, p.kol2), gdy: (p, d) => d.has('kol2') },
        { k: 'wart2', n: 'wpisz wartość (2. kolumna)', t: 'txt', dom: '', gdy: (p, d) => d.has('kol2') && FILL_WLASNE.includes(p.czym2) },
        { k: 'kol3', n: '+ 3. kolumna', t: 'kol', opc: 1, op: 'i trzecią kolumnę w tym samym kroku', domF: (T, p) => fillDomKol(T, [p.kol, p.kol2]) },
        { k: 'czym3', n: 'czym (3. kolumna)', t: 'sel', o: (T, p) => fillOpcje(T, p.kol3), gdy: (p, d) => d.has('kol3') },
        { k: 'wart3', n: 'wpisz wartość (3. kolumna)', t: 'txt', dom: '', gdy: (p, d) => d.has('kol3') && FILL_WLASNE.includes(p.czym3) }],
      zmiana: (k, par, T) => {   // zmiana kolumny (liczbowa ↔ tekstowa) → „czym” z listy pasującej do jej typu
        [['kol', 'czym'], ['kol2', 'czym2'], ['kol3', 'czym3']].forEach(([kk, cz]) => { if (par !== kk) return; const o = fillOpcje(T, k.p[kk]); if (!o.includes(k.p[cz])) k.p[cz] = o[0]; }); },
      kod: (p, d, v) => {
        const K = fillKolumny(p, d);
        if (K.length === 1) { const c = v + '[' + Q(K[0][0]) + ']'; return c + ' = ' + c + '.fillna(' + fillWyr(v, K[0]) + ')'; }
        const pola = K.map(x => Q(x[0]) + ': ' + fillWyr(v, x)), jedna = v + ' = ' + v + '.fillna({' + pola.join(', ') + '})';
        return jedna.length <= 88 ? jedna : v + ' = ' + v + '.fillna({\n' + pola.map(x => '    ' + x + ',').join('\n') + '\n})';
      },
      pom: p => { const c = '_przed[' + Q(p.kol) + ']'; return '((lambda _s: {"mean": _s.mean(), "median": _s.median(), "q1": _s.quantile(0.25), "q3": _s.quantile(0.75), "max": _s.max(), "n": int(_s.notna().sum())}) if ' + c + '.dtype.kind in "iuf" else (lambda _s: {"n": int(_s.notna().sum()), "tekst": True}))(' + c + ')'; },
      opis: (A, B, p, m, rz, C) => {
        const K = fillKolumny(p, (C && C.k && C.k.dod) || new Set()), cz = [];
        K.forEach(([kol, czym]) => { const n = ileNaN(A, kol) - ileNaN(B, kol); let w = null; const ia = ci(A, kol), ib = ci(B, kol), pos = new Map(B.idx.map((l, i) => [kl(l), i]));
          if (ia >= 0 && ib >= 0) A.idx.forEach((l, r) => { if (w === null && A.wier[r][ia] === null && pos.has(kl(l))) w = B.wier[pos.get(kl(l))][ib]; });
          cz.push(n + ' brak(ów) w kolumnie ' + kol + (w !== null ? ' wartością ' + (typeof w === 'string' ? '„' + w + '”' : fpl(w)) : '') + (czym === '0' || FILL_WLASNE.includes(czym) ? '' : ' (' + czym + ')')); });
        return 'Uzupełniono ' + cz.join('; ') + '.'; },
      ost: (A, B, p, m, rz, C) => { const o = [], K = fillKolumny(p, (C && C.k && C.k.dod) || new Set());
        if (m && !m.tekst && p.czym === 'średnia' && m.n > 3 && m.max > m.q3 + 1.5 * (m.q3 - m.q1)) o.push('Średnia (' + fpl(+m.mean.toFixed(2)) + ') jest „pociągnięta” przez wartość odstającą (' + fpl(m.max) + '). Mediana (' + fpl(m.median) + ') da bardziej typową wartość.');
        K.forEach(([kol]) => { if (ci(A, kol) >= 0 && !ileNaN(A, kol)) o.push('W kolumnie ' + kol + ' nie ma braków — dla niej krok nic nie zmienia.'); });
        if (new Set(K.map(x => x[0])).size < K.length) o.push('Ta sama kolumna wybrana dwa razy — w słowniku fillna liczy się tylko ostatnia pozycja.');
        return o; } },
    dup: { n: 'usuń duplikaty', f: 'drop_duplicates', gr: 'Czyszczenie', j: 'pd', rodz: 't',
      par: [{ k: 'subset', n: 'subset', t: 'kolw', opc: 1, dom: '(wszystkie)', op: 'porównuj tylko tę kolumnę' }, { k: 'keep', n: 'keep', t: 'sel', o: ['first', 'last', 'False'], opc: 1, dom: 'first', op: 'który z powtórzeń zostaje' }],
      kod: (p, d, v) => { const a = []; if (d.has('subset') && p.subset !== '(wszystkie)') a.push('subset=[' + Q(p.subset) + ']'); if (d.has('keep')) a.push('keep=' + (p.keep === 'False' ? 'False' : Q(p.keep))); return v + ' = ' + v + '.drop_duplicates(' + a.join(', ') + ')'; },
      pom: p => { const s = p.subset !== '(wszystkie)' ? '_przed[[' + Q(p.subset) + ']]' : '_przed'; return '{"podobne": int(' + s + '.apply(lambda s: s.str.strip().str.lower() if s.dtype == object else s).duplicated(keep=False).sum() - ' + s + '.duplicated(keep=False).sum())}'; },
      opis: (A, B, p) => 'Usunięto ' + (dl(A) - dl(B)) + ' wiersz(y) — powtórzenia ' + (p.subset === '(wszystkie)' ? 'we wszystkich kolumnach' : 'w kolumnie ' + p.subset) + ', keep=' + p.keep + '.',
      ost: (A, B, p, m) => { const o = []; if (m && m.podobne > 0) o.push(m.podobne + ' wiersz(y) wyglądają na powtórzenia, ale różnią się wielkością liter albo spacjami („Kraków” i „kraków ” to dla pandas różne teksty). Najpierw „popraw tekst”.');
        else if (dl(A) === dl(B)) o.push('Brak powtórzeń — krok nic nie zmienia.'); return o; } },
    tekst: { n: 'popraw tekst', f: 'str.strip / lower', gr: 'Czyszczenie', j: 'pd', rodz: 't',
      par: [{ k: 'kol', n: 'kolumna', t: 'kolt' }, { k: 'co', n: 'co zrobić', t: 'sel', o: ['strip + capitalize', 'strip', 'lower'] }],
      kod: (p, d, v) => v + '[' + Q(p.kol) + '] = ' + v + '[' + Q(p.kol) + ']' + (p.co.includes('strip') ? '.str.strip()' : '') + (p.co === 'lower' ? '.str.lower()' : '') + (p.co.includes('capitalize') ? '.str.capitalize()' : ''),
      opis: (A, B, p, m, rz) => 'Zmieniono ' + (rz ? [...rz.zm.keys()].filter(k => k.endsWith('|' + p.kol)).length : 0) + ' tekst(ów) w kolumnie ' + p.kol + '. Braki zostają brakami.' },
    outlier: { n: 'usuń odstające', f: 'IQR', gr: 'Czyszczenie', j: 'pd', rodz: 't',
      par: [{ k: 'kol', n: 'kolumna', t: 'koln' }],
      kod: (p, d, v) => { const c = v + '[' + Q(p.kol) + ']'; return 'q1, q3 = ' + c + '.quantile([0.25, 0.75])\niqr = q3 - q1\n' + v + ' = ' + v + '[' + c + '.between(q1 - 1.5*iqr, q3 + 1.5*iqr) | ' + c + '.isna()]'; },
      pom: () => '{"q1": float(q1), "q3": float(q3), "lo": float(q1 - 1.5*iqr), "hi": float(q3 + 1.5*iqr)}',
      opis: (A, B, p, m) => (m ? 'Granice 1,5·IQR: ' + fpl(+m.lo.toFixed(2)) + ' … ' + fpl(+m.hi.toFixed(2)) + '. ' : '') + 'Usunięto ' + (dl(A) - dl(B)) + ' wiersz(y).',
      ost: (A, B) => dl(A) - dl(B) ? ['Sprawdź, czy to błąd, czy prawdziwy duży klient — prawdziwych dużych wartości często nie wolno wyrzucać.'] : [] },
    filtr: { n: 'filtr warunkiem', f: 'df[warunek]', gr: 'Wybieranie', j: 'pd', rodz: 't',
      par: [{ k: 'kol', n: 'kolumna', t: 'koln' }, { k: 'zn', n: 'warunek', t: 'sel', o: ['>', '<', '>=', '=='] }, { k: 'w', n: 'wartość', t: 'num', dom: 30 }],
      kod: (p, d, v) => v + ' = ' + v + '[' + v + '[' + Q(p.kol) + '] ' + p.zn + ' ' + p.w + ']',
      pom: p => '{"nbrak": int(_przed[' + Q(p.kol) + '].isna().sum())}',
      opis: (A, B, p) => 'Zostały wiersze, gdzie ' + p.kol + ' ' + p.zn + ' ' + p.w + ': ' + dl(B) + ' z ' + dl(A) + '.',
      ost: (A, B, p, m) => m && m.nbrak ? [m.nbrak + ' wiersz(y) z brakiem w ' + p.kol + ' wypadły po cichu — porównanie z NaN zawsze daje False.'] : [] },
    sort: { n: 'sortuj', f: 'sort_values', gr: 'Wybieranie', j: 'pd', rodz: 't',
      par: [{ k: 'kol', n: 'kolumna', t: 'kol' }, { k: 'ascending', n: 'ascending', t: 'sel', o: ['True', 'False'], opc: 1, dom: 'True', op: 'rosnąco / malejąco' }, { k: 'na_position', n: 'na_position', t: 'sel', o: ['last', 'first'], opc: 1, dom: 'last', op: 'gdzie trafiają braki' }],
      kod: (p, d, v) => { const a = [Q(p.kol)]; if (d.has('ascending')) a.push('ascending=' + p.ascending); if (d.has('na_position')) a.push('na_position=' + Q(p.na_position)); return v + ' = ' + v + '.sort_values(' + a.join(', ') + ')'; },
      opis: (A, B, p) => 'Posortowano po ' + p.kol + ' ' + (p.ascending === 'False' ? 'malejąco' : 'rosnąco') + '; braki ' + (p.na_position === 'first' ? 'na początku' : 'na końcu') + '. Numer wiersza (indeks) jedzie razem z wierszem.' },
    iloc: { n: 'wytnij wiersze (slicing)', f: 'df.iloc[a:b]', gr: 'Wybieranie', j: 'pd', rodz: 't',
      par: [{ k: 'start', n: 'start', t: 'num', dom: 1 }, { k: 'stop', n: 'stop', t: 'num', dom: 4 }, { k: 'krok', n: 'krok', t: 'num', opc: 1, dom: 1, op: 'co który wiersz' }],
      kod: (p, d, v) => v + ' = ' + v + '.iloc[' + p.start + ':' + p.stop + (d.has('krok') && String(p.krok) !== '1' ? ':' + p.krok : '') + ']',
      opis: (A, B) => { const pos = new Map(A.idx.map((l, i) => [kl(l), i])); const ix = B.idx.map(l => pos.get(kl(l)));
        return 'Wzięto wiersze na POZYCJACH ' + (ix.join(', ') || '—') + ' (liczone od 0 w obecnej tabeli; stop nie wchodzi). Numery wierszy (indeks) zostają stare.'; },
      ost: (A, B) => dl(B) ? [] : ['Pusty wynik — przy dodatnim kroku start musi być przed stop.'] },
    head: { n: 'pierwsze wiersze', f: 'head', gr: 'Wybieranie', j: 'pd', rodz: 't',
      par: [{ k: 'n', n: 'n', t: 'num', dom: 3 }],
      kod: (p, d, v) => v + ' = ' + v + '.head(' + p.n + ')',
      opis: (A, B, p, m, rz, C) => 'Pierwsze ' + dl(B) + ' wiersz(e). To samo co ' + C.v + '.iloc[:' + p.n + '].' },
    nowa: { n: 'nowa kolumna', f: 'df["x"] = …', gr: 'Dodawanie i zmiana', j: 'pd', rodz: 't', dodaje: p => [p.nazwa],
      par: [{ k: 'nazwa', n: 'nazwa', t: 'txt', dom: 'brutto' }, { k: 'kol', n: 'z kolumny', t: 'koln' }, { k: 'dz', n: 'działanie', t: 'sel', o: ['* 1.23', '// 10 * 10'] }],
      kod: (p, d, v) => p.dz === '* 1.23' ? v + '[' + Q(p.nazwa) + '] = (' + v + '[' + Q(p.kol) + '] * 1.23).round(2)' : v + '[' + Q(p.nazwa) + '] = ' + v + '[' + Q(p.kol) + '] // 10 * 10',
      opis: (A, B, p) => (A.kol.includes(p.nazwa) ? 'Nadpisano kolumnę ' : 'Nowa kolumna ') + p.nazwa + ' = ' + p.kol + ' ' + p.dz + '. Gdzie ' + p.kol + ' to NaN, wynik też jest NaN' + (ileNaN(B, p.nazwa) ? ' (' + ileNaN(B, p.nazwa) + ' raz(y))' : '') + '.' },
    petla: { n: 'pętla po kolumnie', f: 'for x in df[kol]', gr: 'Dodawanie i zmiana', j: 'py', rodz: 't', dodaje: () => ['suma_nar'],
      par: [{ k: 'kol', n: 'kolumna', t: 'koln' }],
      kod: (p, d, v) => '# czysty Python: pętla\nsuma = 0\nwyniki = []\nfor x in ' + v + '[' + Q(p.kol) + ']:\n    suma = suma + x\n    wyniki.append(suma)\n' + v + '["suma_nar"] = wyniki\n# to samo w pandas jedną linią: ' + v + '[' + Q(p.kol) + '].cumsum()',
      pom: p => '{"nan": bool(_przed[' + Q(p.kol) + '].isna().any())}',
      opis: (A, B) => 'Pętla przeszła po ' + dl(B) + ' wierszach i w każdym dopisała sumę do tej pory (kolumna suma_nar).',
      ost: (A, B, p, m) => m && m.nan ? ['Brak (NaN) w pętli „zaraża” sumę — od tego miejsca wszystko jest NaN. Gotowe df[kol].cumsum() pomija braki. Najpierw uzupełnij braki.'] : [] },
    merge: { n: 'złącz tabele po kluczu', f: 'merge', gr: 'Łączenie', j: 'pd', rodz: 't', zmKol: 1, nowaTab: 1,
      par: [{ k: 'prawa', n: 'z tabelą', t: 'tab' }, { k: 'on', n: 'on (wspólny klucz)', t: 'kolwsp' }, { k: 'how', n: 'how', t: 'sel', o: ['inner', 'left', 'right', 'outer'] },
        { k: 'left_on', n: 'left_on', t: 'kol', opc: 1, op: 'klucz w tej tabeli — gdy klucze mają różne nazwy' }, { k: 'right_on', n: 'right_on', t: 'kolp', opc: 1, op: 'klucz w drugiej tabeli' },
        { k: 'indicator', n: 'indicator', t: 'sel', o: ['True', 'False'], opc: 1, dom: 'True', op: 'kolumna _merge: skąd jest wiersz' }],
      kod: (p, d, v) => { const a = [p.prawa]; if (d.has('left_on') || d.has('right_on')) a.push('left_on=' + Q(kluczL(p, d)), 'right_on=' + Q(kluczR(p, d))); else a.push('on=' + Q(p.on));
        a.push('how=' + Q(p.how)); if (d.has('indicator') && p.indicator === 'True') a.push('indicator=True'); return v + ' = ' + v + '.merge(' + a.join(', ') + ')'; },
      pom: (p, d) => { const L = Q(kluczL(p, d)), Rk = Q(kluczR(p, d)), P = p.prawa;
        return '{"nR": len(' + P + '), "dupR": int(' + P + '[' + Rk + '].duplicated().sum()), "dupL": int(_przed[' + L + '].duplicated().sum()), "bezParyL": int((~_przed[' + L + '].isin(' + P + '[' + Rk + '])).sum()), "bezParyR": int((~' + P + '[' + Rk + '].isin(_przed[' + L + '])).sum()), '
          + '"bezDup": len(_przed.merge(' + P + '.drop_duplicates(' + Rk + '), left_on=' + L + ', right_on=' + Rk + ', how=' + Q(p.how) + ')), "dtR": {str(c): str(t) for c, t in ' + P + '.dtypes.items()}}'; },
      opis: (A, B, p, m, rz, C) => { const H = { inner: 'zostają tylko wiersze, które mają parę w obu tabelach', left: 'zostają wszystkie wiersze ' + C.v + ', z ' + p.prawa + ' dochodzi to, co pasuje', right: 'zostają wszystkie wiersze ' + p.prawa + ', z ' + C.v + ' dochodzi to, co pasuje', outer: 'zostają wszystkie wiersze z obu tabel' };
        return 'Złączono ' + C.v + ' (' + dl(A) + ' wierszy) z ' + p.prawa + (m ? ' (' + m.nR + ' wierszy)' : '') + ' po kluczu ' + (C.k.dod.has('left_on') || C.k.dod.has('right_on') ? kluczL(p, C.k.dod) + ' = ' + kluczR(p, C.k.dod) : p.on) + ', how="' + p.how + '": ' + H[p.how] + '. Wynik: ' + dl(B) + ' wierszy.'; },
      ost: (A, B, p, m, rz, C) => { const o = []; if (!m) return o;
        const extra = dl(B) - m.bezDup; if (m.dupR > 0 && extra > 0) o.push('Klucz ' + kluczR(p, C.k.dod) + ' powtarza się w tabeli ' + p.prawa + ' (' + m.dupR + ' powtórzenie(a)) — każdy pasujący wiersz ' + C.v + ' dostaje kopię na każde powtórzenie. Przez to przybyło ' + extra + ' wiersz(y): bez powtórzeń byłoby ' + m.bezDup + ', jest ' + dl(B) + '.');
        const nowe = B.kol.filter(c => !A.kol.includes(c) && c !== '_merge');
        if ((p.how === 'left' || p.how === 'outer') && m.bezParyL > 0) { const zf = nowe.filter(c => /int/.test((m.dtR || {})[c] || '') && /float/.test((B.dt || {})[c] || ''));
          o.push(m.bezParyL + ' wiersz(y) z ' + C.v + ' nie ma pary w ' + p.prawa + ' — w kolumnach z ' + p.prawa + ' (' + nowe.join(', ') + ') dostały NaN.' + (zf.length ? ' Przez NaN liczby całkowite w ' + zf.join(', ') + ' zamieniły się na float.' : '')); }
        if ((p.how === 'right' || p.how === 'outer') && m.bezParyR > 0) o.push(m.bezParyR + ' wiersz(y) z ' + p.prawa + ' nie ma pary w ' + C.v + ' — w kolumnach z ' + C.v + ' dostały NaN.');
        if (p.how === 'inner' && m.bezParyL > 0) o.push('how="inner": ' + m.bezParyL + ' wiersz(y) ' + C.v + ' bez pary w ' + p.prawa + ' wypadło po cichu. Jeśli mają zostać — how="left".');
        const suf = B.kol.filter(c => /_x$/.test(c) && B.kol.includes(c.slice(0, -2) + '_y')).map(c => c.slice(0, -2));
        if (suf.length) o.push('Kolumna ' + suf.join(', ') + ' jest w obu tabelach — pandas dodał końcówki _x (z ' + C.v + ') i _y (z ' + p.prawa + ').');
        return o; } },
    concat: { n: 'doklej tabelę', f: 'pd.concat', gr: 'Łączenie', j: 'pd', rodz: 't', zmKol: 1, nowaTab: 1,
      par: [{ k: 'druga', n: 'z tabelą', t: 'tab' }, { k: 'os', n: 'kierunek', t: 'sel', o: ['wiersze (axis=0)', 'kolumny (axis=1)'] }, { k: 'ignore_index', n: 'ignore_index', t: 'sel', o: ['True', 'False'], opc: 1, dom: 'True', op: 'nowa numeracja 0, 1, 2…' }],
      kod: (p, d, v) => v + ' = pd.concat([' + v + ', ' + p.druga + ']' + (/axis=1/.test(p.os) ? ', axis=1' : '') + (d.has('ignore_index') ? ', ignore_index=' + p.ignore_index : '') + ')',
      pom: p => '{"kolA": [str(c) for c in _przed.columns], "kolB": [str(c) for c in ' + p.druga + '.columns], "nA": len(_przed), "nB": len(' + p.druga + '), "idxRowne": bool(_przed.index.equals(' + p.druga + '.index))}',
      opis: (A, B, p, m, rz, C) => /axis=1/.test(p.os) ? 'Doklejono kolumny z ' + p.druga + ' obok kolumn ' + C.v + ' — wiersze dopasowane po indeksie (numerze wiersza). Wynik: ' + dl(B) + ' wierszy × ' + B.kol.length + ' kolumn.'
        : 'Doklejono ' + (m ? m.nB : '?') + ' wiersz(y) z ' + p.druga + ' pod ' + dl(A) + ' wierszy ' + C.v + '. Wynik: ' + dl(B) + ' wierszy.',
      ost: (A, B, p, m, rz, C) => { const o = []; if (!m) return o;
        if (/axis=1/.test(p.os)) {
          if (!m.idxRowne) o.push('Indeksy ' + C.v + ' i ' + p.druga + ' są różne — concat(axis=1) dopasowuje wiersze po indeksie, a nie po kolejności. Gdzie numer wiersza jest tylko w jednej tabeli, druga część ma NaN (wynik: ' + dl(B) + ' wierszy, było ' + m.nA + ' i ' + m.nB + ').');
          const pow = B.kol.filter((c, i) => B.kol.indexOf(c) !== i); if (pow.length) o.push('Nazwy kolumn ' + [...new Set(pow)].join(', ') + ' występują dwa razy — ' + C.v + '["' + pow[0] + '"] zwróci obie kolumny naraz.');
          if (C.k.dod.has('ignore_index') && p.ignore_index === 'True') o.push('Przy axis=1 ignore_index=True zamienia NAZWY KOLUMN na 0, 1, 2… (a nie numery wierszy).');
        } else {
          const brak = m.kolA.filter(c => !m.kolB.includes(c)).concat(m.kolB.filter(c => !m.kolA.includes(c)));
          if (brak.length) o.push('Tylko w jednej z tabel: ' + brak.join(', ') + ' — w wierszach z drugiej tabeli ta kolumna dostała NaN.');
          const pow = B.idx.filter((l, i) => B.idx.findIndex(x => kl(x) === kl(l)) !== i);
          if (pow.length) o.push('Numery wierszy (indeks) się powtarzają, np. ' + kl(pow[0]) + ' — ' + C.v + '.loc[' + kl(pow[0]) + '] zwróci kilka wierszy. Dodaj ignore_index=True.');
        }
        return o; } },
    group: { n: 'grupuj i policz', f: 'groupby', gr: 'Podsumowanie', j: 'pd', rodz: 't', kon: 1,
      par: [{ k: 'by', n: 'grupuj po', t: 'kolt' }, { k: 'kol', n: 'kolumna', t: 'koln' }, { k: 'agg', n: 'funkcja', t: 'sel', o: ['mean', 'sum', 'count', 'median'], opc: 1, dom: 'mean', op: 'co policzyć w grupie' }, { k: 'dropna', n: 'dropna', t: 'sel', o: ['True', 'False'], opc: 1, dom: 'True', op: 'czy pominąć grupę „brak”' }],
      kod: (p, d, v) => v + ' = ' + v + '.groupby(' + Q(p.by) + (d.has('dropna') ? ', dropna=' + p.dropna : '') + ')[' + Q(p.kol) + '].' + p.agg + '()' + (p.agg === 'mean' ? '.round(2)' : ''),
      pom: p => '{"nbrak": int(_przed[' + Q(p.by) + '].isna().sum()), "grupy": [str(x) for x in _przed[' + Q(p.by) + '].dropna().unique()]}',
      opis: (A, B, p, m) => 'Jedna linia na każdą wartość ' + p.by + ' (' + dl(B) + ' grup); policzono ' + p.agg + '(' + p.kol + ').' + (p.dropna !== 'False' && m && m.nbrak ? ' Wiersze bez ' + p.by + ' (' + m.nbrak + ') pominięto.' : ''),
      ost: (A, B, p, m) => { if (!m || !m.grupy) return []; const no = m.grupy.map(s => String(s).trim().toLowerCase()); return new Set(no).size < no.length ? ['Te same nazwy w różnej pisowni tworzą osobne grupy. Najpierw „popraw tekst” w kolumnie ' + p.by + '.'] : []; } },
    vc: { n: 'policz wystąpienia', f: 'value_counts', gr: 'Podsumowanie', j: 'pd', rodz: 't', kon: 1,
      par: [{ k: 'kol', n: 'kolumna', t: 'kol' }, { k: 'normalize', n: 'normalize', t: 'sel', o: ['False', 'True'], opc: 1, dom: 'False', op: 'ułamki zamiast liczb' }, { k: 'dropna', n: 'dropna', t: 'sel', o: ['True', 'False'], opc: 1, dom: 'True', op: 'czy liczyć braki' }],
      kod: (p, d, v) => { const a = []; if (d.has('normalize')) a.push('normalize=' + p.normalize); if (d.has('dropna')) a.push('dropna=' + p.dropna); return v + ' = ' + v + '[' + Q(p.kol) + '].value_counts(' + a.join(', ') + ')' + (d.has('normalize') && p.normalize === 'True' ? '.round(2)' : ''); },
      pom: p => '{"nbrak": int(_przed[' + Q(p.kol) + '].isna().sum())}',
      opis: (A, B, p, m) => 'Ile razy występuje każda wartość ' + p.kol + ' (od najczęstszej): ' + dl(B) + ' różnych.' + (p.dropna !== 'False' && m && m.nbrak ? ' Braków (' + m.nbrak + ') nie liczono.' : '') },
    // ---- lista ----
    l_brak: { n: 'usuń braki (None)', f: '[x for x in … if x is not None]', gr: 'Czyszczenie', j: 'py', rodz: 'l', par: [],
      kod: (p, d, v) => v + ' = [x for x in ' + v + ' if x is not None]', opis: (A, B) => 'Usunięto ' + (dl(A) - dl(B)) + ' brak(ów).' },
    l_dup: { n: 'usuń duplikaty', f: 'dict.fromkeys', gr: 'Czyszczenie', j: 'py', rodz: 'l', par: [],
      kod: (p, d, v) => v + ' = list(dict.fromkeys(' + v + '))   # bez powtórzeń, kolejność zostaje',
      opis: (A, B) => 'Usunięto ' + (dl(A) - dl(B)) + ' powtórzenie(a); kolejność zostaje.', ost: () => ['set(lista) też usuwa powtórzenia, ale gubi kolejność.'] },
    l_slice: { n: 'slicing', f: 'lista[start:stop:krok]', gr: 'Wybieranie', j: 'py', rodz: 'l',
      par: [{ k: 'start', n: 'start', t: 'num', dom: 1 }, { k: 'stop', n: 'stop', t: 'num', dom: 5 }, { k: 'krok', n: 'krok', t: 'num', opc: 1, dom: 1, op: 'co który; ujemny = od końca' }],
      kod: (p, d, v) => v + ' = ' + v + '[' + p.start + ':' + p.stop + (d.has('krok') && String(p.krok) !== '1' ? ':' + p.krok : '') + ']',
      opis: (A, B, p) => { const ix = pyslice(dl(A), +p.start, +p.stop, +p.krok || 1); return 'Wzięto pozycje ' + (ix.join(', ') || '—') + ' (od 0; stop nie wchodzi) — ' + dl(B) + ' element(y).'; },
      ost: (A, B) => dl(B) ? [] : ['Pusta lista — przy dodatnim kroku start musi być przed stop.'] },
    l_filtr: { n: 'zostaw spełniające warunek', f: '[x for x in … if …]', gr: 'Wybieranie', j: 'py', rodz: 'l',
      par: [{ k: 'zn', n: 'warunek', t: 'sel', o: ['>', '<', '>=', '=='] }, { k: 'w', n: 'wartość', t: 'num', dom: 4 }],
      kod: (p, d, v) => v + ' = [x for x in ' + v + ' if x ' + p.zn + ' ' + p.w + ']', opis: (A, B, p) => 'Zostały elementy x ' + p.zn + ' ' + p.w + ': ' + dl(B) + ' z ' + dl(A) + '.' },
    l_sort: { n: 'sortuj', f: 'sorted', gr: 'Wybieranie', j: 'py', rodz: 'l',
      par: [{ k: 'reverse', n: 'reverse', t: 'sel', o: ['False', 'True'], opc: 1, dom: 'False', op: 'malejąco' }],
      kod: (p, d, v) => v + ' = sorted(' + v + (d.has('reverse') ? ', reverse=' + p.reverse : '') + ')',
      opis: (A, B, p) => 'Posortowano ' + (p.reverse === 'True' ? 'malejąco' : 'rosnąco') + ' (' + dl(B) + ' elementów).', ost: () => ['lista.sort() sortuje w miejscu i zwraca None — „lista = lista.sort()” kasuje listę.'] },
    l_petla: { n: 'pętla for', f: 'for x in lista', gr: 'Pętle', j: 'py', rodz: 'l', nowa: 1,
      par: [{ k: 'co', n: 'co w pętli', t: 'sel', o: ['każdy × 2', 'suma narastająca'] }],
      kod: (p, d, v) => p.co === 'każdy × 2' ? 'wynik = []\nfor x in ' + v + ':\n    wynik.append(x * 2)\n' + v + ' = wynik            # krócej: [x * 2 for x in ' + v + ']' : 'wynik, suma = [], 0\nfor x in ' + v + ':\n    suma = suma + x\n    wynik.append(suma)\n' + v + ' = wynik',
      opis: (A) => 'Pętla zrobiła ' + dl(A) + ' obrotów; w każdym dopisała jeden element nowej listy.' },
    l_pod: { n: 'podsumuj', f: 'sum / len / max', gr: 'Podsumowanie', j: 'py', rodz: 'l', kon: 1, wynik: 1,
      par: [{ k: 'fn', n: 'funkcja', t: 'sel', o: ['sum', 'len', 'max', 'min', 'średnia'] }],
      kod: (p, d, v) => p.fn === 'średnia' ? 'wynik = round(sum(' + v + ') / len(' + v + '), 2)' : 'wynik = ' + p.fn + '(' + v + ')',
      opis: (A, B) => 'Wynik: ' + fpl(B.v) + '.' },
    // ---- NumPy ----
    n_shape: { n: 'kształt (shape)', f: '.shape · .ndim · .size', gr: 'Kształt', j: 'np', rodz: 'n', par: [],
      kod: (p, d, v) => 'print(' + v + '.shape, ' + v + '.ndim, ' + v + '.size)   # kształt, liczba wymiarów, liczba elementów',
      pom: (p, d, v) => '{"shape": list(' + v + '.shape), "ndim": int(' + v + '.ndim), "size": int(' + v + '.size)}',
      opis: (A, B, p, m, rz, C) => !m ? '' : C.v + '.shape = ' + kszt(m.shape) + (m.ndim === 2 ? ': ' + m.shape[0] + ' wiersz(e) × ' + m.shape[1] + ' kolumn(y)' : m.ndim === 1 ? ': jeden wymiar, ' + m.shape[0] + ' elementów' : '') + '; ndim = ' + m.ndim + ' (liczba wymiarów); size = ' + m.size + ' (wszystkich elementów). Tablica się nie zmienia — to tylko pytanie o kształt.' },
    n_reshape: { n: 'zmień kształt', f: 'reshape', gr: 'Kształt', j: 'np', rodz: 'n',
      par: [{ k: 'r', n: 'wiersze', t: 'num', dom: 3 }, { k: 'c', n: 'kolumny', t: 'num', dom: -1 }],
      kod: (p, d, v) => v + ' = ' + v + '.reshape(' + p.r + ', ' + p.c + ')' + (String(p.r) === '-1' || String(p.c) === '-1' ? '   # -1 = „policz sam”' : ''),
      opis: (A, B, p) => 'Te same ' + rozmiar(A) + ' liczb ułożone w kształt ' + kszt(B.shape) + ' (było ' + kszt(A.shape) + '). Elementy czytane są wierszami, od lewej do prawej.' + (String(p.r) === '-1' || String(p.c) === '-1' ? ' -1 kazało NumPy samemu policzyć ten wymiar.' : '') },
    n_T: { n: 'transpozycja', f: '.T', gr: 'Kształt', j: 'np', rodz: 'n', par: [],
      kod: (p, d, v) => v + ' = ' + v + '.T',
      opis: (A, B) => 'Wiersze stały się kolumnami: ' + kszt(A.shape) + ' → ' + kszt(B.shape) + '.',
      ost: (A, B) => A.shape.length === 1 && kl(A.shape) === kl(B.shape) ? ['Dla tablicy 1D .T nic nie zmienia (kształt nadal ' + kszt(A.shape) + '). Żeby zrobić kolumnę: reshape(-1, 1).'] : [] },
    n_idx: { n: 'element / wiersz', f: 'a[i] · a[i, j]', gr: 'Wybieranie', j: 'np', rodz: 'n',
      par: [{ k: 'w', n: 'indeks (wiersz)', t: 'num', dom: 0 }, { k: 'k', n: 'kolumna', t: 'num', opc: 1, dom: 1, op: 'drugi indeks — dla tablicy 2D' }],
      kod: (p, d, v) => v + ' = ' + v + '[' + p.w + (d.has('k') ? ', ' + p.k : '') + ']',
      opis: (A, B, p, m, rz, C) => B.t === 'skalar' ? 'Jeden element: ' + fpl(B.v) + ' (pozycje liczone od 0' + (A.shape.length === 2 ? ': wiersz ' + p.w + (C.k.dod.has('k') ? ', kolumna ' + p.k : '') : '') + ').' : 'Wiersz nr ' + p.w + ' (od 0) jako tablica ' + kszt(B.shape) + '.' },
    n_slice: { n: 'wycinek (slicing)', f: 'a[0:2, 1:3]', gr: 'Wybieranie', j: 'np', rodz: 'n',
      par: [{ k: 'wiersze', n: 'wiersze (start:stop)', t: 'txt', dom: '0:2' }, { k: 'kolumny', n: 'kolumny (start:stop)', t: 'txt', opc: 1, dom: '1:3', op: 'drugi wymiar — dla tablicy 2D' }],
      kod: (p, d, v) => v + ' = ' + v + '[' + p.wiersze + (d.has('kolumny') ? ', ' + p.kolumny : '') + ']',
      opis: (A, B) => 'Wycinek: kształt ' + kszt(A.shape) + ' → ' + (B.t === 'np' ? kszt(B.shape) : 'jedna liczba') + '. Stop nie wchodzi; „:” = cały wymiar.' },
    n_maska: { n: 'maska logiczna', f: 'a[a > 3]', gr: 'Wybieranie', j: 'np', rodz: 'n',
      par: [{ k: 'zn', n: 'warunek', t: 'sel', o: ['>', '<', '>=', '==', '!='] }, { k: 'w', n: 'wartość', t: 'num', dom: 3 }],
      kod: (p, d, v) => v + ' = ' + v + '[' + v + ' ' + p.zn + ' ' + p.w + ']',
      opis: (A, B, p, m, rz, C) => 'Maska ' + C.v + ' ' + p.zn + ' ' + p.w + ' (True/False dla każdego elementu) wybrała ' + dl(B) + ' z ' + rozmiar(A) + ' elementów.',
      ost: (A, B) => A.shape.length > 1 ? ['Po masce tablica ' + kszt(A.shape) + ' stała się płaska ' + kszt(B.shape) + ' — kształt znika. Żeby zachować kształt, użyj np.where.'] : [] },
    n_where: { n: 'zamień warunkiem', f: 'np.where', gr: 'Wybieranie', j: 'np', rodz: 'n',
      par: [{ k: 'zn', n: 'warunek', t: 'sel', o: ['>', '<', '>=', '=='] }, { k: 'w', n: 'wartość', t: 'num', dom: 3 }, { k: 'tak', n: 'gdy prawda', t: 'sel', o: ['element (bez zmian)', '1'] }, { k: 'nie', n: 'gdy fałsz', t: 'num', dom: 0 }],
      kod: (p, d, v) => v + ' = np.where(' + v + ' ' + p.zn + ' ' + p.w + ', ' + (p.tak === '1' ? '1' : v) + ', ' + p.nie + ')',
      opis: (A, B, p, m, rz, C) => 'np.where: gdzie ' + C.v + ' ' + p.zn + ' ' + p.w + ' → ' + (p.tak === '1' ? '1' : 'element zostaje') + ', gdzie nie → ' + p.nie + '. Zmieniono ' + (rz ? rz.zm.size : 0) + ' element(y); kształt zostaje ' + kszt(B.shape) + '.' },
    n_agg: { n: 'policz (sum, mean…)', f: 'sum / mean / std (axis)', gr: 'Liczenie po osi', j: 'np', rodz: 'n', kon: (p, d) => !d.has('axis') && !(d.has('keepdims') && p.keepdims === 'True'),
      par: [{ k: 'fn', n: 'funkcja', t: 'sel', o: ['sum', 'mean', 'std', 'min', 'max'] }, { k: 'axis', n: 'axis', t: 'sel', o: ['0', '1'], opc: 1, dom: '0', op: '0 = w dół kolumn, 1 = wzdłuż wierszy' }, { k: 'keepdims', n: 'keepdims', t: 'sel', o: ['True', 'False'], opc: 1, dom: 'True', op: 'zostaw wymiar (do broadcastingu)' }],
      kod: (p, d, v) => { const a = []; if (d.has('axis')) a.push('axis=' + p.axis); if (d.has('keepdims')) a.push('keepdims=' + p.keepdims); return v + ' = ' + v + '.' + p.fn + '(' + a.join(', ') + ')' + (p.fn === 'mean' || p.fn === 'std' ? '.round(2)' : ''); },
      pom: (p, d) => p.fn === 'std' ? '{"ddof1": _przed.std(ddof=1' + (d.has('axis') ? ', axis=' + p.axis : '') + ').round(2)}' : null,
      opis: (A, B, p, m, rz, C) => { const d = C.k.dod; let t = !d.has('axis') ? 'Bez axis: jedna liczba ze wszystkich ' + rozmiar(A) + ' elementów' + (B.t === 'skalar' ? ' = ' + fpl(B.v) : '') + '.'
        : p.axis === '0' ? 'axis=0 → liczy W DÓŁ każdej kolumny: wynik ma tyle liczb, ile kolumn' + (A.shape.length === 2 ? ' (' + A.shape[1] + ')' : '') + '.' : 'axis=1 → liczy WZDŁUŻ każdego wiersza: wynik ma tyle liczb, ile wierszy' + (A.shape.length === 2 ? ' (' + A.shape[0] + ')' : '') + '.';
        if (d.has('keepdims') && p.keepdims === 'True' && B.t === 'np') t += ' keepdims=True zostawia wymiar: kształt ' + kszt(B.shape) + ' zamiast płaskiego — taki wynik da się od razu odjąć od tablicy (broadcasting).';
        return t; },
      ost: (A, B, p, m) => m && m.ddof1 !== undefined ? ['np.std liczy domyślnie ddof=0 (odchylenie „populacji”). pandas .std() liczy ddof=1 („próbki”) — tu dałby ' + (Array.isArray(m.ddof1) ? '[' + [].concat(...[m.ddof1]).map(fpl).join('; ') + ']' : fpl(m.ddof1)) + '. Ta sama nazwa, inny wynik.'] : [] },
    n_bc: { n: 'działanie z liczbą / wierszem / kolumną', f: 'a + w (broadcasting)', gr: 'Broadcasting', j: 'np', rodz: 'n',
      par: [{ k: 'dz', n: 'działanie', t: 'sel', o: ['+', '-', '*'] }, { k: 'przez', n: 'przez', t: 'sel', o: ['liczbę', 'wiersz', 'kolumnę'] }, { k: 'wart', n: 'wartości (po przecinku)', t: 'txt', dom: '10' }],
      kod: (p, d, v) => p.przez === 'liczbę' ? v + ' = ' + v + ' ' + p.dz + ' ' + p.wart
        : p.przez === 'wiersz' ? 'wiersz = np.array([' + p.wart + '])                 # kształt (' + p.wart.split(',').length + ',) — pasuje do każdego wiersza\n' + v + ' = ' + v + ' ' + p.dz + ' wiersz'
          : 'kolumna = np.array([' + p.wart + ']).reshape(-1, 1)   # kształt (' + p.wart.split(',').length + ', 1) — pasuje do każdej kolumny\n' + v + ' = ' + v + ' ' + p.dz + ' kolumna',
      zmiana: (k, klucz, T) => { if (klucz !== 'przez' || !T || T.t !== 'np') return; const sh = T.shape, ile = k.p.przez === 'wiersz' ? sh[sh.length - 1] : sh[0];
        k.p.wart = k.p.przez === 'liczbę' ? '10' : Array.from({ length: Math.max(1, ile || 1) }, (x, j) => k.p.przez === 'wiersz' ? j + 1 : 10 * (j + 1)).join(', '); },
      opis: (A, B, p) => p.przez === 'liczbę' ? 'Liczba ' + p.wart + ' „rozciągnęła się” na każdy z ' + rozmiar(A) + ' elementów.'
        : p.przez === 'wiersz' ? 'Wiersz [' + p.wart + '] dopasował się do każdego wiersza tablicy ' + kszt(A.shape) + ' — wynik ' + kszt(B.shape) + '.' : 'Kolumna [' + p.wart + '] (kształt (n, 1)) dopasowała się do każdej kolumny tablicy ' + kszt(A.shape) + ' — wynik ' + kszt(B.shape) + '.',
      ost: (A, B, p) => { const o = []; if (B.t === 'np' && rozmiar(B) > rozmiar(A)) o.push('Wynik ma kształt ' + kszt(B.shape) + ' — więcej elementów niż tablica przed krokiem ' + kszt(A.shape) + '. Broadcasting „rozciągnął” obie strony naraz (tablica 1D + kolumna = cała siatka). Jeśli nie o to chodziło, dopasuj kształty.');
        if (A.shape.length === 2 && A.shape[0] === A.shape[1] && p.przez !== 'liczbę') o.push('Tablica jest kwadratowa ' + kszt(A.shape) + ' — wiersz i kolumna o tych samych liczbach OBA pasują, ale dają różne wyniki. Sprawdź, czy chodziło o „' + (p.przez === 'wiersz' ? 'kolumnę' : 'wiersz') + '”.');
        return o; } },
    n_round: { n: 'zaokrąglij', f: 'np.round', gr: 'Zmiana', j: 'np', rodz: 'n',
      par: [{ k: 'dec', n: 'miejsca po przecinku', t: 'num', dom: 0 }],
      kod: (p, d, v) => v + ' = np.round(' + v + ', ' + p.dec + ')',
      pom: p => '{"pol": int(np.sum(np.isclose(np.abs(_przed.astype(float) * 10**(' + p.dec + ')) % 1, 0.5)))}',
      opis: (A, B, p, m, rz) => 'Zaokrąglono do ' + p.dec + ' miejsc po przecinku; zmieniło się ' + (rz ? rz.zm.size : 0) + ' element(y).',
      ost: (A, B, p, m) => m && m.pol ? [m.pol + ' element(y) leżą dokładnie w połowie (…,5). np.round zaokrągla je do PARZYSTEJ: 2.5 → 2.0, 3.5 → 4.0 (inaczej niż „w szkole”).'] : [] },
    n_clip: { n: 'przytnij do zakresu', f: 'np.clip', gr: 'Zmiana', j: 'np', rodz: 'n',
      par: [{ k: 'lo', n: 'od', t: 'num', dom: 2 }, { k: 'hi', n: 'do', t: 'num', dom: 5 }],
      kod: (p, d, v) => v + ' = np.clip(' + v + ', ' + p.lo + ', ' + p.hi + ')',
      opis: (A, B, p, m, rz) => 'Wartości poniżej ' + p.lo + ' zamieniono na ' + p.lo + ', powyżej ' + p.hi + ' na ' + p.hi + '. Zmienione: ' + (rz ? rz.zm.size : 0) + '.' },
    n_astype: { n: 'zmień typ', f: 'astype', gr: 'Zmiana', j: 'np', rodz: 'n',
      par: [{ k: 'typ', n: 'typ', t: 'sel', o: ['int', 'float', 'bool', 'str'] }],
      kod: (p, d, v) => v + ' = ' + v + '.astype(' + p.typ + ')',
      pom: () => '{"ulamki": int(np.sum(_przed % 1 != 0)) if _przed.dtype.kind == "f" else 0, "nan": int(np.isnan(_przed).sum()) if _przed.dtype.kind == "f" else 0}',
      opis: (A, B) => 'Typ ' + A.dtype + ' → ' + B.dtype + '.',
      ost: (A, B, p, m) => { const o = []; if (!m || p.typ !== 'int') return o;
        if (m.ulamki - m.nan > 0) o.push('astype(int) OBCINA część ułamkową (2.7 → 2, −2.7 → −2), nie zaokrągla. Jeśli chcesz zaokrąglić — najpierw np.round.');
        if (m.nan) o.push('NaN nie da się zapisać jako liczby całkowitej — NumPy wstawił w ' + m.nan + ' miejsce(a) „śmieciową” liczbę bez błędu. Najpierw uzupełnij braki.');
        return o; } },
    n_concat: { n: 'doklej tablicę', f: 'np.concatenate', gr: 'Łączenie', j: 'np', rodz: 'n',
      par: [{ k: 'druga', n: 'z tablicą', t: 'tabn' }, { k: 'axis', n: 'axis', t: 'sel', o: ['0', '1'] }],
      kod: (p, d, v) => v + ' = np.concatenate([' + v + ', ' + p.druga + '], axis=' + p.axis + ')',
      opis: (A, B, p) => (p.axis === '0' ? 'Doklejono ' + p.druga + ' POD spodem (axis=0, wiersze)' : 'Doklejono ' + p.druga + ' z PRAWEJ (axis=1, kolumny)') + ': ' + kszt(A.shape) + ' → ' + kszt(B.shape) + '.' },
    n_stack: { n: 'ułóż jedna pod / obok drugiej', f: 'np.vstack · np.hstack', gr: 'Łączenie', j: 'np', rodz: 'n',
      par: [{ k: 'druga', n: 'z tablicą', t: 'tabn' }, { k: 'fn', n: 'funkcja', t: 'sel', o: ['vstack', 'hstack'] }],
      kod: (p, d, v) => v + ' = np.' + p.fn + '([' + v + ', ' + p.druga + '])',
      opis: (A, B, p) => (p.fn === 'vstack' ? 'vstack: jedna pod drugą (tablice 1D stają się wierszami)' : 'hstack: obok siebie (dla 1D — po prostu doklejenie na końcu)') + ': ' + kszt(A.shape) + ' → ' + kszt(B.shape) + '.' },
    // 19.10: algebra liniowa i funkcje (Laboratorium → 📐 Matematyka → „ćwicz w Piaskownicy”)
    n_matmul: { n: 'mnożenie macierzy  A @ B', f: '@ · np.dot', gr: 'Algebra liniowa', j: 'np', rodz: 'n',
      par: [{ k: 'druga', n: 'razy tablica', t: 'tabn' }],
      kod: (p, d, v) => v + ' = ' + v + ' @ ' + p.druga + '   # wiersze ' + v + ' × kolumny ' + p.druga,
      opis: (A, B, p, m, rz, C) => 'Mnożenie macierzy: ' + kszt(A.shape) + ' @ ' + (C.zb(p.druga) ? kszt(C.zb(p.druga).shape) : p.druga) + ' → ' + (B.t === 'np' ? kszt(B.shape) : 'jedna liczba ' + fpl(B.v)) + '. Każdy element wyniku = iloczyn skalarny wiersza lewej i kolumny prawej (pomnóż parami i dodaj). Wewnętrzne wymiary muszą być równe.' },
    n_linalg: { n: 'norma · wyznacznik · odwrotność', f: 'np.linalg.norm / det / inv', gr: 'Algebra liniowa', j: 'np', rodz: 'n',
      par: [{ k: 'fn', n: 'funkcja', t: 'sel', o: ['norm', 'det', 'inv'] }],
      kod: (p, d, v) => p.fn === 'norm' ? v + ' = np.linalg.norm(' + v + ')   # długość: √(suma kwadratów)' : p.fn === 'det' ? v + ' = round(float(np.linalg.det(' + v + ')), 6)   # o ile macierz zmienia pole' : v + ' = np.linalg.inv(' + v + ').round(4)   # A⁻¹: A @ A⁻¹ = I',
      opis: (A, B, p) => p.fn === 'norm' ? 'Norma = długość wektora (dla macierzy: pierwiastek z sumy kwadratów wszystkich elementów) = ' + fpl(B.v) + '.' : p.fn === 'det' ? 'Wyznacznik ' + fpl(B.v) + ': o tyle razy macierz zmienia pole figury' + (B.v < 0 ? ' (minus = odbicie lustrzane)' : '') + (Math.abs(B.v) < 1e-9 ? '. Zero = macierz „spłaszcza” płaszczyznę i nie ma odwrotności.' : '.') : 'Odwrotność ' + kszt(B.shape) + ': cofa przekształcenie — A @ A⁻¹ daje macierz jednostkową.' },
    n_fun: { n: 'funkcja każdego elementu', f: 'np.exp · np.log · sigmoid', gr: 'Algebra liniowa', j: 'np', rodz: 'n',
      par: [{ k: 'fn', n: 'funkcja', t: 'sel', o: ['np.exp', 'np.log', 'np.sqrt', 'sigmoid', 'x ** 2'] }],
      kod: (p, d, v) => p.fn === 'sigmoid' ? v + ' = 1 / (1 + np.exp(-' + v + '))   # sigmoid: każda liczba → (0, 1)' : p.fn === 'x ** 2' ? v + ' = ' + v + ' ** 2' : v + ' = ' + p.fn + '(' + v + ')',
      opis: (A, B, p) => p.fn === 'sigmoid' ? 'Sigmoid zamienił każdą liczbę na wartość między 0 a 1 (0 → 0,5; duże dodatnie → blisko 1; duże ujemne → blisko 0) — tak regresja logistyczna robi z wyniku prawdopodobieństwo.' : p.fn === 'np.log' ? 'Logarytm „ściska” duże liczby: każde ×10 to tylko +2,3. Dla 0 wychodzi −inf, dla ujemnych nan.' : p.fn === 'np.exp' ? 'e do potęgi każdego elementu — rośnie bardzo szybko (e¹⁰ ≈ 22 026).' : 'Funkcja zastosowana do każdego elementu osobno; kształt zostaje ' + kszt(B.shape) + '.',
      ost: (A, B, p) => p.fn === 'np.log' || p.fn === 'np.sqrt' ? ['Dla liczb ujemnych (a log także dla 0) wynik to nan / −inf — NumPy tylko ostrzega, nie przerywa.'] : [] },
    // ---- SQL (tryb „SQL na tabelach”) ----
    s_select: { n: 'wybierz kolumny', f: 'SELECT', gr: 'SELECT i WHERE', j: 'sql', rodz: 's',
      par: [{ k: 'kol', n: 'kolumny (po przecinku)', t: 'txt' }],
      opis: (A, B, p, m, rz, C) => 'SELECT ' + p.kol + ': zostało ' + B.kol.length + ' kolumn(y), wierszy dalej ' + dl(B) + '.' + (C.sq.group ? ' Uwaga: jest GROUP BY — to on decyduje o kolumnach wyniku, ten SELECT jest pominięty.' : '') },
    s_where: { n: 'warunek na wiersze', f: 'WHERE', gr: 'SELECT i WHERE', j: 'sql', rodz: 's',
      par: [{ k: 'kol', n: 'kolumna', t: 'skol' }, { k: 'zn', n: 'warunek', t: 'sel', o: ['>', '<', '>=', '<=', '=', '!=', 'LIKE', 'IS NULL', 'IS NOT NULL'] }, { k: 'w', n: 'wartość', t: 'txt', dom: '30' }],
      opis: (A, B, p) => 'WHERE ' + p.kol + ' ' + p.zn + (/NULL/.test(p.zn) ? '' : ' ' + p.w) + ': zostało ' + dl(B) + ' z ' + dl(A) + ' wierszy.' + (p.zn === 'LIKE' ? ' W LIKE: % = dowolny ciąg znaków, _ = jeden znak; w SQLite bez rozróżniania wielkości liter (dla liter bez ogonków).' : ''),
      ost: (A, B, p) => { if (/NULL/.test(p.zn)) return []; const c = bezTab(p.kol); if (!A || A.t !== 'df' || ci(A, c) < 0) return []; const n = ileNaN(A, c);
        return n ? [n + ' wiersz(y) z NULL (brakiem) w kolumnie ' + c + ' wypadło — porównanie z NULL nie jest ani prawdą, ani fałszem (także przy !=). Braki znajdziesz przez IS NULL.'] : []; } },
    s_order: { n: 'sortuj', f: 'ORDER BY', gr: 'ORDER BY i LIMIT', j: 'sql', rodz: 's',
      par: [{ k: 'kol', n: 'kolumna', t: 'skolo' }, { k: 'kier', n: 'kierunek', t: 'sel', o: ['ASC', 'DESC'] }],
      opis: (A, B, p) => 'ORDER BY ' + p.kol + ' ' + p.kier + ' (' + (p.kier === 'DESC' ? 'malejąco' : 'rosnąco') + '). W SQLite NULL jest „najmniejszy”: przy ASC na początku, przy DESC na końcu.' },
    s_limit: { n: 'pierwsze wiersze', f: 'LIMIT', gr: 'ORDER BY i LIMIT', j: 'sql', rodz: 's',
      par: [{ k: 'n', n: 'ile wierszy', t: 'num', dom: 3 }],
      opis: (A, B, p, m, rz, C) => 'LIMIT ' + p.n + ': ' + dl(B) + ' wiersz(e).' + (C.sq.orders.length ? '' : ' Bez ORDER BY to „pierwsze z brzegu” wiersze — SQL nie obiecuje żadnej kolejności. Do „top N” zawsze dodaj ORDER BY.') },
    s_group: { n: 'grupuj i policz', f: 'GROUP BY · HAVING', gr: 'GROUP BY', j: 'sql', rodz: 's',
      zmiana: (k, klucz, T) => { if (klucz === 'agg' && k.p.agg !== 'COUNT' && k.p.kol === '*') { const n = kp(T)[0]; if (n) k.p.kol = n; } },   // SUM(*) nie istnieje
      par: [{ k: 'by', n: 'grupuj po', t: 'skol' }, { k: 'agg', n: 'funkcja', t: 'sel', o: ['COUNT', 'SUM', 'AVG', 'MIN', 'MAX'] }, { k: 'kol', n: 'kolumna', t: 'skol' }, { k: 'having', n: 'HAVING', t: 'txt', opc: 1, dom: '> 1', op: 'warunek na wynik grupy (np. > 1)' }],
      opis: (A, B, p, m, rz, C) => 'Jedna linia na każdą wartość ' + p.by + ' (' + dl(B) + ' grup); policzono ' + aliasGr(p) + ' = ' + p.agg + '(' + p.kol + ').' + (C.k.dod.has('having') ? ' HAVING ' + p.having + ' zostawił tylko grupy spełniające warunek (WHERE filtruje wiersze PRZED grupowaniem, HAVING — grupy PO).' : ''),
      ost: (A, B, p) => { const o = [], c = bezTab(p.by); if (A && A.t === 'df' && ci(A, c) >= 0 && ileNaN(A, c)) o.push('W kolumnie ' + c + ' są braki (NULL) — SQL zrobił z nich OSOBNĄ grupę. pandas groupby domyślnie ją pomija (dlatego w kodzie pandas jest dropna=False).');
        const k = bezTab(p.kol); if (p.agg === 'COUNT' && p.kol !== '*' && A && A.t === 'df' && ci(A, k) >= 0 && ileNaN(A, k)) o.push('COUNT(' + k + ') nie liczy wierszy z NULL w ' + k + ' (' + ileNaN(A, k) + '). Wszystkie wiersze grupy liczy COUNT(*).');
        return o; } },
    s_join: { n: 'dołącz tabelę', f: 'JOIN … ON', gr: 'JOIN', j: 'sql', rodz: 's',
      par: [{ k: 'tab', n: 'tabela', t: 'tab' }, { k: 'typ', n: 'rodzaj', t: 'sel', o: ['INNER', 'LEFT'] }, { k: 'l', n: 'klucz w FROM', t: 'kolb' }, { k: 'r', n: 'klucz w dołączanej', t: 'kolj' }],
      opis: (A, B, p, m, rz, C) => p.typ + ' JOIN ' + p.tab + ' ON ' + C.sq.z + '.' + p.l + ' = ' + p.tab + '.' + p.r + ': ' + (p.typ === 'LEFT' ? 'zostają wszystkie wiersze ' + C.sq.z + ', z ' + p.tab + ' dochodzi to, co pasuje' : 'zostają tylko wiersze z parą w obu tabelach') + '. Wynik: ' + dl(B) + ' wierszy (było ' + dl(A) + ').',
      ost: (A, B, p, m, rz, C) => { const o = [], T = C.zb(p.tab); if (!T || T.t !== 'df' || !B || B.t !== 'df') return o;
        if (ci(A, p.l) < 0 || ci(T, p.r) < 0) return o;
        const ile = new Map(); kolumna(T, p.r).forEach(x => { if (x !== null) ile.set(kl(x), (ile.get(kl(x)) || 0) + 1); });
        let bez = 0, extra = 0; kolumna(A, p.l).forEach(x => { const m = x === null ? 0 : ile.get(kl(x)) || 0; if (!m) bez++; else extra += m - 1; });
        const pow = [...ile.values()].filter(m => m > 1).reduce((a, m) => a + m - 1, 0);
        if (extra > 0) o.push('Klucz ' + p.r + ' powtarza się w ' + p.tab + ' (' + pow + ' powtórzenie(a)) — każdy pasujący wiersz ' + C.sq.z + ' dostaje kopię na każde powtórzenie: przybyło ' + extra + ' wiersz(y).');
        if (p.typ === 'LEFT' && bez) o.push(bez + ' wiersz(y) z ' + C.sq.z + ' nie ma pary w ' + p.tab + ' — kolumny z ' + p.tab + ' mają tam NULL (w pandas: NaN).');
        if (p.typ === 'INNER' && bez) o.push('INNER JOIN: ' + bez + ' wiersz(y) ' + C.sq.z + ' bez pary w ' + p.tab + ' wypadło. Jeśli mają zostać — LEFT JOIN.');
        return o; } },
  };
  const kluczL = (p, d) => d.has('left_on') ? p.left_on : p.on;
  const kluczR = (p, d) => d.has('right_on') ? p.right_on : p.on;
  const bezTab = c => String(c || '').replace(/^[^.]*\./, '');
  function pyslice(n, a, b, k) { k = k || 1; const nor = (v, d) => v === null || v === '' || isNaN(v) ? d : (v < 0 ? Math.max(v + n, k < 0 ? -1 : 0) : Math.min(v, k < 0 ? n - 1 : n)); const st = k > 0 ? nor(a, 0) : nor(a, n - 1), sp = k > 0 ? nor(b, n) : nor(b, -1); const o = []; if (k > 0) for (let i = st; i < sp; i += k) o.push(i); else for (let i = st; i > sp; i += k) o.push(i); return o; }
  const GRUPY = { t: ['Czyszczenie', 'Wybieranie', 'Dodawanie i zmiana', 'Łączenie', 'Podsumowanie'], l: ['Czyszczenie', 'Wybieranie', 'Pętle', 'Podsumowanie'],
    n: ['Kształt', 'Wybieranie', 'Liczenie po osi', 'Broadcasting', 'Zmiana', 'Łączenie', 'Algebra liniowa'], s: ['SELECT i WHERE', 'ORDER BY i LIMIT', 'GROUP BY', 'JOIN'] };
  // ---------------------------------------------------------------- EN (runda 10): angielskie nazwy kroków, parametrów, „Co się stało” i uwagi
  // Tylko w trybie EN (window.JEZYK.en) — po polsku O zostaje bez zmian. Klucze logiki (op, k, wartości `o`, gr) się nie zmieniają.
  // par: k → [etykieta, podpowiedź]; opis/ost — te same argumenty co polskie.
  const O_EN = {
    dropna: { n: 'drop missing values', par: { subset: [null, 'only by this column'], how: [null, 'any = at least one missing, all = the whole row empty'] },
      opis: (A, B, p) => 'Removed ' + (dl(A) - dl(B)) + ' of ' + dl(A) + ' rows where ' + (p.how === 'all' ? 'all fields are empty' : 'at least one value is missing') + (p.subset !== '(wszystkie)' ? ' (only column ' + p.subset + ' checked)' : '') + '.',
      ost: (A, B) => { const u = dl(A) - dl(B); return dl(A) && u / dl(A) > 0.25 ? ['You are throwing away ' + Math.round(100 * u / dl(A)) + '% of the data. Consider filling the missing values or the subset parameter (only the important column).'] : []; } },
    fillna: { n: 'fill missing values', par: { kol: ['column'], czym: ['fill with'], wart: ['type a value'], kol2: ['+ 2nd column', 'fill a second column in the same step (fillna with a dictionary)'], czym2: ['fill with (2nd column)'], wart2: ['type a value (2nd column)'],
        kol3: ['+ 3rd column', 'and a third column in the same step'], czym3: ['fill with (3rd column)'], wart3: ['type a value (3rd column)'] },
      opis: (A, B, p, m, rz, C) => {
        const K = fillKolumny(p, (C && C.k && C.k.dod) || new Set()), cz = [];
        K.forEach(([kol, czym]) => { const n = ileNaN(A, kol) - ileNaN(B, kol); let w = null; const ia = ci(A, kol), ib = ci(B, kol), pos = new Map(B.idx.map((l, i) => [kl(l), i]));
          if (ia >= 0 && ib >= 0) A.idx.forEach((l, r) => { if (w === null && A.wier[r][ia] === null && pos.has(kl(l))) w = B.wier[pos.get(kl(l))][ib]; });
          cz.push(n + ' missing value(s) in column ' + kol + (w !== null ? ' with ' + (typeof w === 'string' ? '"' + w + '"' : fpl(w)) : '') + (czym === '0' || FILL_WLASNE.includes(czym) ? '' : ' (' + pokazW(czym) + ')')); });
        return 'Filled ' + cz.join('; ') + '.'; },
      ost: (A, B, p, m, rz, C) => { const o = [], K = fillKolumny(p, (C && C.k && C.k.dod) || new Set());
        if (m && !m.tekst && p.czym === 'średnia' && m.n > 3 && m.max > m.q3 + 1.5 * (m.q3 - m.q1)) o.push('The mean (' + fpl(+m.mean.toFixed(2)) + ') is "pulled" by an outlier (' + fpl(m.max) + '). The median (' + fpl(m.median) + ') gives a more typical value.');
        K.forEach(([kol]) => { if (ci(A, kol) >= 0 && !ileNaN(A, kol)) o.push('Column ' + kol + ' has no missing values — the step changes nothing there.'); });
        if (new Set(K.map(x => x[0])).size < K.length) o.push('The same column is chosen twice — in the fillna dictionary only the last entry counts.');
        return o; } },
    dup: { n: 'drop duplicates', par: { subset: [null, 'compare only this column'], keep: [null, 'which of the repeats stays'] },
      opis: (A, B, p) => 'Removed ' + (dl(A) - dl(B)) + ' row(s) — repeats ' + (p.subset === '(wszystkie)' ? 'across all columns' : 'in column ' + p.subset) + ', keep=' + p.keep + '.',
      ost: (A, B, p, m) => { const o = []; if (m && m.podobne > 0) o.push(m.podobne + ' row(s) look like repeats but differ in letter case or spaces ("Kraków" and "kraków " are different texts for pandas). First "fix text".');
        else if (dl(A) === dl(B)) o.push('No repeats — the step changes nothing.'); return o; } },
    tekst: { n: 'fix text', par: { kol: ['column'], co: ['what to do'] },
      opis: (A, B, p, m, rz) => 'Changed ' + (rz ? [...rz.zm.keys()].filter(k => k.endsWith('|' + p.kol)).length : 0) + ' text(s) in column ' + p.kol + '. Missing values stay missing.' },
    outlier: { n: 'drop outliers', par: { kol: ['column'] },
      opis: (A, B, p, m) => (m ? '1.5·IQR limits: ' + fpl(+m.lo.toFixed(2)) + ' … ' + fpl(+m.hi.toFixed(2)) + '. ' : '') + 'Removed ' + (dl(A) - dl(B)) + ' row(s).',
      ost: (A, B) => dl(A) - dl(B) ? ['Check whether it is an error or a real big customer — real large values often must not be thrown away.'] : [] },
    filtr: { n: 'filter by condition', f: 'df[condition]', par: { kol: ['column'], zn: ['condition'], w: ['value'] },
      opis: (A, B, p) => 'Rows kept where ' + p.kol + ' ' + p.zn + ' ' + p.w + ': ' + dl(B) + ' of ' + dl(A) + '.',
      ost: (A, B, p, m) => m && m.nbrak ? [m.nbrak + ' row(s) with a missing value in ' + p.kol + ' dropped out silently — a comparison with NaN is always False.'] : [] },
    sort: { n: 'sort', par: { kol: ['column'], ascending: [null, 'ascending / descending'], na_position: [null, 'where missing values go'] },
      opis: (A, B, p) => 'Sorted by ' + p.kol + ' ' + (p.ascending === 'False' ? 'descending' : 'ascending') + '; missing values ' + (p.na_position === 'first' ? 'at the start' : 'at the end') + '. The row number (index) travels with the row.' },
    iloc: { n: 'slice rows (slicing)', par: { krok: ['step', 'every n-th row'] },
      opis: (A, B) => { const pos = new Map(A.idx.map((l, i) => [kl(l), i])); const ix = B.idx.map(l => pos.get(kl(l)));
        return 'Took the rows at POSITIONS ' + (ix.join(', ') || '—') + ' (counted from 0 in the current table; stop is not included). The row numbers (index) stay the old ones.'; },
      ost: (A, B) => dl(B) ? [] : ['Empty result — with a positive step, start must come before stop.'] },
    head: { n: 'first rows',
      opis: (A, B, p, m, rz, C) => 'First ' + dl(B) + ' row(s). The same as ' + C.v + '.iloc[:' + p.n + '].' },
    nowa: { n: 'new column', par: { nazwa: ['name'], kol: ['from column'], dz: ['operation'] },
      opis: (A, B, p) => (A.kol.includes(p.nazwa) ? 'Overwrote column ' : 'New column ') + p.nazwa + ' = ' + p.kol + ' ' + p.dz + '. Where ' + p.kol + ' is NaN, the result is NaN too' + (ileNaN(B, p.nazwa) ? ' (' + ileNaN(B, p.nazwa) + ' time(s))' : '') + '.' },
    petla: { n: 'loop over a column', f: 'for x in df[col]', par: { kol: ['column'] },
      kod: (p, d, v) => '# plain Python: a loop\nsuma = 0\nwyniki = []\nfor x in ' + v + '[' + Q(p.kol) + ']:\n    suma = suma + x\n    wyniki.append(suma)\n' + v + '["suma_nar"] = wyniki\n# the same in pandas in one line: ' + v + '[' + Q(p.kol) + '].cumsum()',
      opis: (A, B) => 'The loop went over ' + dl(B) + ' rows and in each one added the sum so far (column suma_nar).',
      ost: (A, B, p, m) => m && m.nan ? ['A missing value (NaN) in the loop "infects" the sum — from that point on everything is NaN. The ready-made df[col].cumsum() skips missing values. Fill the missing values first.'] : [] },
    merge: { n: 'join tables on a key', par: { prawa: ['with table'], on: ['on (shared key)'], left_on: [null, 'key in this table — when the keys have different names'], right_on: [null, 'key in the other table'], indicator: [null, '_merge column: where the row comes from'] },
      opis: (A, B, p, m, rz, C) => { const H = { inner: 'only rows that have a match in both tables stay', left: 'all rows of ' + C.v + ' stay, from ' + p.prawa + ' comes what matches', right: 'all rows of ' + p.prawa + ' stay, from ' + C.v + ' comes what matches', outer: 'all rows from both tables stay' };
        return 'Joined ' + C.v + ' (' + dl(A) + ' rows) with ' + p.prawa + (m ? ' (' + m.nR + ' rows)' : '') + ' on key ' + (C.k.dod.has('left_on') || C.k.dod.has('right_on') ? kluczL(p, C.k.dod) + ' = ' + kluczR(p, C.k.dod) : p.on) + ', how="' + p.how + '": ' + H[p.how] + '. Result: ' + dl(B) + ' rows.'; },
      ost: (A, B, p, m, rz, C) => { const o = []; if (!m) return o;
        const extra = dl(B) - m.bezDup; if (m.dupR > 0 && extra > 0) o.push('Key ' + kluczR(p, C.k.dod) + ' repeats in table ' + p.prawa + ' (' + m.dupR + ' repeat(s)) — each matching row of ' + C.v + ' gets a copy for every repeat. That added ' + extra + ' row(s): without repeats there would be ' + m.bezDup + ', there are ' + dl(B) + '.');
        const nowe = B.kol.filter(c => !A.kol.includes(c) && c !== '_merge');
        if ((p.how === 'left' || p.how === 'outer') && m.bezParyL > 0) { const zf = nowe.filter(c => /int/.test((m.dtR || {})[c] || '') && /float/.test((B.dt || {})[c] || ''));
          o.push(m.bezParyL + ' row(s) of ' + C.v + ' have no match in ' + p.prawa + ' — the columns from ' + p.prawa + ' (' + nowe.join(', ') + ') got NaN.' + (zf.length ? ' Because of NaN, the whole numbers in ' + zf.join(', ') + ' turned into float.' : '')); }
        if ((p.how === 'right' || p.how === 'outer') && m.bezParyR > 0) o.push(m.bezParyR + ' row(s) of ' + p.prawa + ' have no match in ' + C.v + ' — the columns from ' + C.v + ' got NaN.');
        if (p.how === 'inner' && m.bezParyL > 0) o.push('how="inner": ' + m.bezParyL + ' row(s) of ' + C.v + ' without a match in ' + p.prawa + ' dropped out silently. If they should stay — how="left".');
        const suf = B.kol.filter(c => /_x$/.test(c) && B.kol.includes(c.slice(0, -2) + '_y')).map(c => c.slice(0, -2));
        if (suf.length) o.push('Column ' + suf.join(', ') + ' is in both tables — pandas added the suffixes _x (from ' + C.v + ') and _y (from ' + p.prawa + ').');
        return o; } },
    concat: { n: 'append a table', par: { druga: ['with table'], os: ['direction'], ignore_index: [null, 'new numbering 0, 1, 2…'] },
      opis: (A, B, p, m, rz, C) => /axis=1/.test(p.os) ? 'Appended the columns of ' + p.druga + ' next to the columns of ' + C.v + ' — rows matched by index (row number). Result: ' + dl(B) + ' rows × ' + B.kol.length + ' columns.'
        : 'Appended ' + (m ? m.nB : '?') + ' row(s) of ' + p.druga + ' below ' + dl(A) + ' rows of ' + C.v + '. Result: ' + dl(B) + ' rows.',
      ost: (A, B, p, m, rz, C) => { const o = []; if (!m) return o;
        if (/axis=1/.test(p.os)) {
          if (!m.idxRowne) o.push('The indexes of ' + C.v + ' and ' + p.druga + ' differ — concat(axis=1) matches rows by index, not by order. Where a row number exists in only one table, the other part has NaN (result: ' + dl(B) + ' rows, there were ' + m.nA + ' and ' + m.nB + ').');
          const pow = B.kol.filter((c, i) => B.kol.indexOf(c) !== i); if (pow.length) o.push('The column names ' + [...new Set(pow)].join(', ') + ' appear twice — ' + C.v + '["' + pow[0] + '"] returns both columns at once.');
          if (C.k.dod.has('ignore_index') && p.ignore_index === 'True') o.push('With axis=1, ignore_index=True turns the COLUMN NAMES into 0, 1, 2… (not the row numbers).');
        } else {
          const brak = m.kolA.filter(c => !m.kolB.includes(c)).concat(m.kolB.filter(c => !m.kolA.includes(c)));
          if (brak.length) o.push('Only in one of the tables: ' + brak.join(', ') + ' — in the rows from the other table this column got NaN.');
          const pow = B.idx.filter((l, i) => B.idx.findIndex(x => kl(x) === kl(l)) !== i);
          if (pow.length) o.push('The row numbers (index) repeat, e.g. ' + kl(pow[0]) + ' — ' + C.v + '.loc[' + kl(pow[0]) + '] returns several rows. Add ignore_index=True.');
        }
        return o; } },
    group: { n: 'group and count', par: { by: ['group by'], kol: ['column'], agg: ['function', 'what to compute in the group'], dropna: [null, 'whether to skip the "missing" group'] },
      opis: (A, B, p, m) => 'One line for each value of ' + p.by + ' (' + dl(B) + ' groups); computed ' + p.agg + '(' + p.kol + ').' + (p.dropna !== 'False' && m && m.nbrak ? ' Rows without ' + p.by + ' (' + m.nbrak + ') were skipped.' : ''),
      ost: (A, B, p, m) => { if (!m || !m.grupy) return []; const no = m.grupy.map(s => String(s).trim().toLowerCase()); return new Set(no).size < no.length ? ['The same names written differently make separate groups. First "fix text" in column ' + p.by + '.'] : []; } },
    vc: { n: 'count occurrences', par: { kol: ['column'], normalize: [null, 'fractions instead of counts'], dropna: [null, 'whether to count missing values'] },
      opis: (A, B, p, m) => 'How many times each value of ' + p.kol + ' appears (most frequent first): ' + dl(B) + ' different.' + (p.dropna !== 'False' && m && m.nbrak ? ' Missing values (' + m.nbrak + ') were not counted.' : '') },
    l_brak: { n: 'drop missing values (None)', opis: (A, B) => 'Removed ' + (dl(A) - dl(B)) + ' missing value(s).' },
    l_dup: { n: 'drop duplicates',
      kod: (p, d, v) => v + ' = list(dict.fromkeys(' + v + '))   # no repeats, order stays',
      opis: (A, B) => 'Removed ' + (dl(A) - dl(B)) + ' repeat(s); the order stays.', ost: () => ['set(list) also removes repeats, but loses the order.'] },
    l_slice: { n: 'slicing', f: 'list[start:stop:step]', par: { krok: ['step', 'every n-th; negative = from the end'] },
      opis: (A, B, p) => { const ix = pyslice(dl(A), +p.start, +p.stop, +p.krok || 1); return 'Took positions ' + (ix.join(', ') || '—') + ' (from 0; stop is not included) — ' + dl(B) + ' element(s).'; },
      ost: (A, B) => dl(B) ? [] : ['Empty list — with a positive step, start must come before stop.'] },
    l_filtr: { n: 'keep those meeting a condition', par: { zn: ['condition'], w: ['value'] },
      opis: (A, B, p) => 'Elements kept where x ' + p.zn + ' ' + p.w + ': ' + dl(B) + ' of ' + dl(A) + '.' },
    l_sort: { n: 'sort', par: { reverse: [null, 'descending'] },
      opis: (A, B, p) => 'Sorted ' + (p.reverse === 'True' ? 'descending' : 'ascending') + ' (' + dl(B) + ' elements).', ost: () => ['list.sort() sorts in place and returns None — "lista = lista.sort()" wipes the list.'] },
    l_petla: { n: 'for loop', par: { co: ['what in the loop'] },
      kod: (p, d, v) => p.co === 'każdy × 2' ? 'wynik = []\nfor x in ' + v + ':\n    wynik.append(x * 2)\n' + v + ' = wynik            # shorter: [x * 2 for x in ' + v + ']' : 'wynik, suma = [], 0\nfor x in ' + v + ':\n    suma = suma + x\n    wynik.append(suma)\n' + v + ' = wynik',
      opis: (A) => 'The loop made ' + dl(A) + ' turns; in each it appended one element to the new list.' },
    l_pod: { n: 'summarize', par: { fn: ['function'] },
      opis: (A, B) => 'Result: ' + fpl(B.v) + '.' },
    n_shape: { n: 'shape',
      kod: (p, d, v) => 'print(' + v + '.shape, ' + v + '.ndim, ' + v + '.size)   # shape, number of dimensions, number of elements',
      opis: (A, B, p, m, rz, C) => !m ? '' : C.v + '.shape = ' + kszt(m.shape) + (m.ndim === 2 ? ': ' + m.shape[0] + ' row(s) × ' + m.shape[1] + ' column(s)' : m.ndim === 1 ? ': one dimension, ' + m.shape[0] + ' elements' : '') + '; ndim = ' + m.ndim + ' (number of dimensions); size = ' + m.size + ' (all elements). The array does not change — this is only a question about the shape.' },
    n_reshape: { n: 'change shape', par: { r: ['rows'], c: ['columns'] },
      kod: (p, d, v) => v + ' = ' + v + '.reshape(' + p.r + ', ' + p.c + ')' + (String(p.r) === '-1' || String(p.c) === '-1' ? '   # -1 = "work it out yourself"' : ''),
      opis: (A, B, p) => 'The same ' + rozmiar(A) + ' numbers arranged into shape ' + kszt(B.shape) + ' (was ' + kszt(A.shape) + '). Elements are read row by row, left to right.' + (String(p.r) === '-1' || String(p.c) === '-1' ? ' -1 told NumPy to work out that dimension itself.' : '') },
    n_T: { n: 'transpose',
      opis: (A, B) => 'Rows became columns: ' + kszt(A.shape) + ' → ' + kszt(B.shape) + '.',
      ost: (A, B) => A.shape.length === 1 && kl(A.shape) === kl(B.shape) ? ['For a 1D array .T changes nothing (shape still ' + kszt(A.shape) + '). To make a column: reshape(-1, 1).'] : [] },
    n_idx: { n: 'element / row', par: { w: ['index (row)'], k: ['column', 'second index — for a 2D array'] },
      opis: (A, B, p, m, rz, C) => B.t === 'skalar' ? 'One element: ' + fpl(B.v) + ' (positions counted from 0' + (A.shape.length === 2 ? ': row ' + p.w + (C.k.dod.has('k') ? ', column ' + p.k : '') : '') + ').' : 'Row no. ' + p.w + ' (from 0) as an array ' + kszt(B.shape) + '.' },
    n_slice: { n: 'slice (slicing)', par: { wiersze: ['rows (start:stop)'], kolumny: ['columns (start:stop)', 'second dimension — for a 2D array'] },
      opis: (A, B) => 'Slice: shape ' + kszt(A.shape) + ' → ' + (B.t === 'np' ? kszt(B.shape) : 'one number') + '. Stop is not included; ":" = the whole dimension.' },
    n_maska: { n: 'boolean mask', par: { zn: ['condition'], w: ['value'] },
      opis: (A, B, p, m, rz, C) => 'The mask ' + C.v + ' ' + p.zn + ' ' + p.w + ' (True/False for each element) picked ' + dl(B) + ' of ' + rozmiar(A) + ' elements.',
      ost: (A, B) => A.shape.length > 1 ? ['After the mask the array ' + kszt(A.shape) + ' became flat ' + kszt(B.shape) + ' — the shape is gone. To keep the shape, use np.where.'] : [] },
    n_where: { n: 'replace by condition', par: { zn: ['condition'], w: ['value'], tak: ['if true'], nie: ['if false'] },
      opis: (A, B, p, m, rz, C) => 'np.where: where ' + C.v + ' ' + p.zn + ' ' + p.w + ' → ' + (p.tak === '1' ? '1' : 'the element stays') + ', elsewhere → ' + p.nie + '. Changed ' + (rz ? rz.zm.size : 0) + ' element(s); the shape stays ' + kszt(B.shape) + '.' },
    n_agg: { n: 'compute (sum, mean…)', par: { fn: ['function'], axis: [null, '0 = down the columns, 1 = along the rows'], keepdims: [null, 'keep the dimension (for broadcasting)'] },
      opis: (A, B, p, m, rz, C) => { const d = C.k.dod; let t = !d.has('axis') ? 'Without axis: one number from all ' + rozmiar(A) + ' elements' + (B.t === 'skalar' ? ' = ' + fpl(B.v) : '') + '.'
        : p.axis === '0' ? 'axis=0 → computes DOWN each column: the result has as many numbers as there are columns' + (A.shape.length === 2 ? ' (' + A.shape[1] + ')' : '') + '.' : 'axis=1 → computes ALONG each row: the result has as many numbers as there are rows' + (A.shape.length === 2 ? ' (' + A.shape[0] + ')' : '') + '.';
        if (d.has('keepdims') && p.keepdims === 'True' && B.t === 'np') t += ' keepdims=True keeps the dimension: shape ' + kszt(B.shape) + ' instead of a flat one — such a result can be subtracted from the array right away (broadcasting).';
        return t; },
      ost: (A, B, p, m) => m && m.ddof1 !== undefined ? ['np.std uses ddof=0 by default ("population" standard deviation). pandas .std() uses ddof=1 ("sample") — here it would give ' + (Array.isArray(m.ddof1) ? '[' + [].concat(...[m.ddof1]).map(fpl).join('; ') + ']' : fpl(m.ddof1)) + '. Same name, different result.'] : [] },
    n_bc: { n: 'operation with a number / row / column', par: { dz: ['operation'], przez: ['by'], wart: ['values (comma-separated)'] },
      kod: (p, d, v) => p.przez === 'liczbę' ? v + ' = ' + v + ' ' + p.dz + ' ' + p.wart
        : p.przez === 'wiersz' ? 'wiersz = np.array([' + p.wart + '])                 # shape (' + p.wart.split(',').length + ',) — fits every row\n' + v + ' = ' + v + ' ' + p.dz + ' wiersz'
          : 'kolumna = np.array([' + p.wart + ']).reshape(-1, 1)   # shape (' + p.wart.split(',').length + ', 1) — fits every column\n' + v + ' = ' + v + ' ' + p.dz + ' kolumna',
      opis: (A, B, p) => p.przez === 'liczbę' ? 'The number ' + p.wart + ' "stretched" over each of the ' + rozmiar(A) + ' elements.'
        : p.przez === 'wiersz' ? 'The row [' + p.wart + '] matched every row of the array ' + kszt(A.shape) + ' — result ' + kszt(B.shape) + '.' : 'The column [' + p.wart + '] (shape (n, 1)) matched every column of the array ' + kszt(A.shape) + ' — result ' + kszt(B.shape) + '.',
      ost: (A, B, p) => { const o = []; if (B.t === 'np' && rozmiar(B) > rozmiar(A)) o.push('The result has shape ' + kszt(B.shape) + ' — more elements than the array before the step ' + kszt(A.shape) + '. Broadcasting "stretched" both sides at once (1D array + column = the whole grid). If that was not the goal, match the shapes.');
        if (A.shape.length === 2 && A.shape[0] === A.shape[1] && p.przez !== 'liczbę') o.push('The array is square ' + kszt(A.shape) + ' — a row and a column with the same numbers BOTH fit, but give different results. Check whether you meant "' + (p.przez === 'wiersz' ? 'column' : 'row') + '".');
        return o; } },
    n_round: { n: 'round', par: { dec: ['decimal places'] },
      opis: (A, B, p, m, rz) => 'Rounded to ' + p.dec + ' decimal places; ' + (rz ? rz.zm.size : 0) + ' element(s) changed.',
      ost: (A, B, p, m) => m && m.pol ? [m.pol + ' element(s) lie exactly halfway (…,5). np.round rounds them to the EVEN number: 2.5 → 2.0, 3.5 → 4.0 (not like "at school").'] : [] },
    n_clip: { n: 'clip to a range', par: { lo: ['from'], hi: ['to'] },
      opis: (A, B, p, m, rz) => 'Values below ' + p.lo + ' were replaced with ' + p.lo + ', above ' + p.hi + ' with ' + p.hi + '. Changed: ' + (rz ? rz.zm.size : 0) + '.' },
    n_astype: { n: 'change type', par: { typ: ['type'] },
      opis: (A, B) => 'Type ' + A.dtype + ' → ' + B.dtype + '.',
      ost: (A, B, p, m) => { const o = []; if (!m || p.typ !== 'int') return o;
        if (m.ulamki - m.nan > 0) o.push('astype(int) CUTS OFF the fractional part (2.7 → 2, −2.7 → −2), it does not round. If you want to round — np.round first.');
        if (m.nan) o.push('NaN cannot be stored as a whole number — NumPy put a "garbage" number in ' + m.nan + ' place(s) without an error. Fill the missing values first.');
        return o; } },
    n_concat: { n: 'append an array', par: { druga: ['with array'] },
      opis: (A, B, p) => (p.axis === '0' ? 'Appended ' + p.druga + ' BELOW (axis=0, rows)' : 'Appended ' + p.druga + ' on the RIGHT (axis=1, columns)') + ': ' + kszt(A.shape) + ' → ' + kszt(B.shape) + '.' },
    n_stack: { n: 'stack one below / next to the other', par: { druga: ['with array'], fn: ['function'] },
      opis: (A, B, p) => (p.fn === 'vstack' ? 'vstack: one below the other (1D arrays become rows)' : 'hstack: side by side (for 1D — simply appended at the end)') + ': ' + kszt(A.shape) + ' → ' + kszt(B.shape) + '.' },
    n_matmul: { n: 'matrix multiplication  A @ B', par: { druga: ['times array'] },
      kod: (p, d, v) => v + ' = ' + v + ' @ ' + p.druga + '   # rows of ' + v + ' × columns of ' + p.druga,
      opis: (A, B, p, m, rz, C) => 'Matrix multiplication: ' + kszt(A.shape) + ' @ ' + (C.zb(p.druga) ? kszt(C.zb(p.druga).shape) : p.druga) + ' → ' + (B.t === 'np' ? kszt(B.shape) : 'one number ' + fpl(B.v)) + '. Each element of the result = dot product of a row of the left and a column of the right (multiply in pairs and add). The inner dimensions must be equal.' },
    n_linalg: { n: 'norm · determinant · inverse', par: { fn: ['function'] },
      kod: (p, d, v) => p.fn === 'norm' ? v + ' = np.linalg.norm(' + v + ')   # length: √(sum of squares)' : p.fn === 'det' ? v + ' = round(float(np.linalg.det(' + v + ')), 6)   # how much the matrix changes area' : v + ' = np.linalg.inv(' + v + ').round(4)   # A⁻¹: A @ A⁻¹ = I',
      opis: (A, B, p) => p.fn === 'norm' ? 'Norm = length of the vector (for a matrix: square root of the sum of squares of all elements) = ' + fpl(B.v) + '.' : p.fn === 'det' ? 'Determinant ' + fpl(B.v) + ': the matrix changes the area of a shape this many times' + (B.v < 0 ? ' (minus = mirror flip)' : '') + (Math.abs(B.v) < 1e-9 ? '. Zero = the matrix "flattens" the plane and has no inverse.' : '.') : 'Inverse ' + kszt(B.shape) + ': undoes the transformation — A @ A⁻¹ gives the identity matrix.' },
    n_fun: { n: 'function of each element', par: { fn: ['function'] },
      kod: (p, d, v) => p.fn === 'sigmoid' ? v + ' = 1 / (1 + np.exp(-' + v + '))   # sigmoid: every number → (0, 1)' : p.fn === 'x ** 2' ? v + ' = ' + v + ' ** 2' : v + ' = ' + p.fn + '(' + v + ')',
      opis: (A, B, p) => p.fn === 'sigmoid' ? 'Sigmoid turned every number into a value between 0 and 1 (0 → 0.5; large positive → close to 1; large negative → close to 0) — that is how logistic regression turns a score into a probability.' : p.fn === 'np.log' ? 'The logarithm "squeezes" large numbers: each ×10 is only +2.3. For 0 you get −inf, for negatives nan.' : p.fn === 'np.exp' ? 'e to the power of each element — grows very fast (e¹⁰ ≈ 22,026).' : 'The function applied to each element separately; the shape stays ' + kszt(B.shape) + '.',
      ost: (A, B, p) => p.fn === 'np.log' || p.fn === 'np.sqrt' ? ['For negative numbers (and for log also for 0) the result is nan / −inf — NumPy only warns, it does not stop.'] : [] },
    s_select: { n: 'select columns', par: { kol: ['columns (comma-separated)'] },
      opis: (A, B, p, m, rz, C) => 'SELECT ' + p.kol + ': ' + B.kol.length + ' column(s) left, still ' + dl(B) + ' rows.' + (C.sq.group ? ' Note: there is a GROUP BY — it decides the result columns, this SELECT is skipped.' : '') },
    s_where: { n: 'condition on rows', par: { kol: ['column'], zn: ['condition'], w: ['value'] },
      opis: (A, B, p) => 'WHERE ' + p.kol + ' ' + p.zn + (/NULL/.test(p.zn) ? '' : ' ' + p.w) + ': ' + dl(B) + ' of ' + dl(A) + ' rows left.' + (p.zn === 'LIKE' ? ' In LIKE: % = any string of characters, _ = one character; in SQLite case-insensitive (for letters without accents).' : ''),
      ost: (A, B, p) => { if (/NULL/.test(p.zn)) return []; const c = bezTab(p.kol); if (!A || A.t !== 'df' || ci(A, c) < 0) return []; const n = ileNaN(A, c);
        return n ? [n + ' row(s) with NULL (missing) in column ' + c + ' dropped out — a comparison with NULL is neither true nor false (also with !=). You find missing values with IS NULL.'] : []; } },
    s_order: { n: 'sort', par: { kol: ['column'], kier: ['direction'] },
      opis: (A, B, p) => 'ORDER BY ' + p.kol + ' ' + p.kier + ' (' + (p.kier === 'DESC' ? 'descending' : 'ascending') + '). In SQLite NULL is the "smallest": first with ASC, last with DESC.' },
    s_limit: { n: 'first rows', par: { n: ['how many rows'] },
      opis: (A, B, p, m, rz, C) => 'LIMIT ' + p.n + ': ' + dl(B) + ' row(s).' + (C.sq.orders.length ? '' : ' Without ORDER BY these are "any" rows — SQL promises no order. For a "top N" always add ORDER BY.') },
    s_group: { n: 'group and count', par: { by: ['group by'], agg: ['function'], kol: ['column'], having: [null, 'condition on the group result (e.g. > 1)'] },
      opis: (A, B, p, m, rz, C) => 'One line for each value of ' + p.by + ' (' + dl(B) + ' groups); computed ' + aliasGr(p) + ' = ' + p.agg + '(' + p.kol + ').' + (C.k.dod.has('having') ? ' HAVING ' + p.having + ' kept only the groups meeting the condition (WHERE filters rows BEFORE grouping, HAVING — groups AFTER).' : ''),
      ost: (A, B, p) => { const o = [], c = bezTab(p.by); if (A && A.t === 'df' && ci(A, c) >= 0 && ileNaN(A, c)) o.push('Column ' + c + ' has missing values (NULL) — SQL made a SEPARATE group out of them. pandas groupby skips it by default (that is why the pandas code has dropna=False).');
        const k = bezTab(p.kol); if (p.agg === 'COUNT' && p.kol !== '*' && A && A.t === 'df' && ci(A, k) >= 0 && ileNaN(A, k)) o.push('COUNT(' + k + ') does not count rows with NULL in ' + k + ' (' + ileNaN(A, k) + '). COUNT(*) counts all rows of the group.');
        return o; } },
    s_join: { n: 'join a table', par: { tab: ['table'], typ: ['kind'], l: ['key in FROM'], r: ['key in the joined table'] },
      opis: (A, B, p, m, rz, C) => p.typ + ' JOIN ' + p.tab + ' ON ' + C.sq.z + '.' + p.l + ' = ' + p.tab + '.' + p.r + ': ' + (p.typ === 'LEFT' ? 'all rows of ' + C.sq.z + ' stay, from ' + p.tab + ' comes what matches' : 'only rows with a match in both tables stay') + '. Result: ' + dl(B) + ' rows (was ' + dl(A) + ').',
      ost: (A, B, p, m, rz, C) => { const o = [], T = C.zb(p.tab); if (!T || T.t !== 'df' || !B || B.t !== 'df') return o;
        if (ci(A, p.l) < 0 || ci(T, p.r) < 0) return o;
        const ile = new Map(); kolumna(T, p.r).forEach(x => { if (x !== null) ile.set(kl(x), (ile.get(kl(x)) || 0) + 1); });
        let bez = 0, extra = 0; kolumna(A, p.l).forEach(x => { const m = x === null ? 0 : ile.get(kl(x)) || 0; if (!m) bez++; else extra += m - 1; });
        const pow = [...ile.values()].filter(m => m > 1).reduce((a, m) => a + m - 1, 0);
        if (extra > 0) o.push('Key ' + p.r + ' repeats in ' + p.tab + ' (' + pow + ' repeat(s)) — each matching row of ' + C.sq.z + ' gets a copy for every repeat: ' + extra + ' row(s) added.');
        if (p.typ === 'LEFT' && bez) o.push(bez + ' row(s) of ' + C.sq.z + ' have no match in ' + p.tab + ' — the columns from ' + p.tab + ' have NULL there (in pandas: NaN).');
        if (p.typ === 'INNER' && bez) o.push('INNER JOIN: ' + bez + ' row(s) of ' + C.sq.z + ' without a match in ' + p.tab + ' dropped out. If they should stay — LEFT JOIN.');
        return o; } },
  };
  // wartości z list (klucze logiki zostają po polsku) → napis na ekranie
  const OPC_EN = { 'mediana': 'median', 'średnia': 'mean', 'własna wartość': 'own value', 'najczęstsza': 'most frequent', 'stały tekst': 'fixed text', '(wszystkie)': '(all)',
    'wiersze (axis=0)': 'rows (axis=0)', 'kolumny (axis=1)': 'columns (axis=1)', 'każdy × 2': 'each × 2', 'suma narastająca': 'running total',
    'liczbę': 'a number', 'wiersz': 'a row', 'kolumnę': 'a column', 'element (bez zmian)': 'element (unchanged)' };
  const GR_EN = { 'Czyszczenie': 'Cleaning', 'Wybieranie': 'Selecting', 'Dodawanie i zmiana': 'Adding and changing', 'Łączenie': 'Combining', 'Podsumowanie': 'Summary', 'Pętle': 'Loops',
    'Kształt': 'Shape', 'Liczenie po osi': 'Computing along an axis', 'Broadcasting': 'Broadcasting', 'Zmiana': 'Changing', 'Algebra liniowa': 'Linear algebra',
    'SELECT i WHERE': 'SELECT and WHERE', 'ORDER BY i LIMIT': 'ORDER BY and LIMIT' };
  const pokazW = v => EN && Object.prototype.hasOwnProperty.call(OPC_EN, v) ? OPC_EN[v] : v;
  const pokazG = g => EN && GR_EN[g] ? GR_EN[g] : g;
  if (EN) {
    Object.keys(O_EN).forEach(k => { const e = O_EN[k], o = O[k];
      ['n', 'f', 'opis', 'ost', 'kod'].forEach(x => { if (e[x]) o[x] = e[x]; });
      if (e.par) (o.par || []).forEach(d => { const t = e.par[d.k]; if (t) { if (t[0]) d.n = t[0]; if (t[1]) d.op = t[1]; } }); });
    Object.assign(RODZ.t, { n: 'table', na: 'on table' }); Object.assign(RODZ.l, { n: 'list', na: 'on list' }); Object.assign(RODZ.n, { n: 'NumPy array', na: 'on array' });
    const GN = { tips: 'tips — restaurant tips', penguins: 'penguins — penguins', flights: 'flights — airline passengers', titanic: 'titanic — Titanic passengers', gry: 'game-sales — video game sales', paragony: 'shop-receipts — shop receipts' };
    GOTOWE.forEach(g => { if (GN[g.id]) g.n = GN[g.id]; });
  }
  const konOp = (o, k) => typeof o.kon === 'function' ? o.kon(k.p, k.dod) : !!o.kon;

  // ---------------------------------------------------------------- stan
  const zbStart = () => [{ nazwa: 'df', rodz: 't', tekst: PRZ_CSV, got: null }];
  const S = { tryb: 'kroki', zbiory: zbStart(), akt: 0, kroki: [], wyb: -1, sqlZ: 'df', pam: {}, porK: null, zakl: 'wynik', przed: false, wszystkie: false, uwagi: false, pdPokaz: false, reczny: false, kodReczny: '', wynikReczny: null, bladNazwy: '' };
  const nowyKrok = (op, p, dod, cel) => ({ op, on: true, p: Object.assign({}, p), dod: new Set(dod || []), cel: cel || null });
  const startT = () => [nowyKrok('tekst', { kol: 'miasto', co: 'strip + capitalize' }, [], 'df'), nowyKrok('dup', { subset: '(wszystkie)', keep: 'first' }, [], 'df'), nowyKrok('fillna', { kol: 'wydatki', czym: 'mediana' }, [], 'df')];
  const startL = () => [nowyKrok('l_brak', {}, [], 'lista'), nowyKrok('l_slice', { start: 1, stop: 5, krok: 1 }, [], 'lista')];
  S.kroki = startT(); S.wyb = 2;
  const zb = n => S.zbiory.find(z => z.nazwa === n) || null;
  const aktZb = () => S.zbiory[S.akt] || S.zbiory[0];
  const wszystkieKroki = () => S.kroki.concat(...Object.values(S.pam).map(x => x.kroki || []));

  // ---------------------------------------------------------------- dane wejściowe (JS tylko PARSUJE tekst; liczy Python)
  function parsujNp(t) {
    const w = String(t || '').split(';').map(r => r.split(',').map(s => s.trim()).filter(s => s !== '')).filter(r => r.length);
    const el = r => r.map(s => /^nan$/i.test(s) ? null : (isNaN(+s) ? s.replace(/^["']|["']$/g, '') : +s));
    const dwa = /;/.test(t) || w.length > 1;
    const E = dwa ? w.map(el) : el(w[0] || []);
    const pl = dwa ? [].concat(...E) : E;
    const dtype = pl.some(v => typeof v === 'string') ? '<U' : pl.some(v => v === null || !Number.isInteger(v)) ? 'float64' : 'int64';
    return { t: 'np', shape: dwa ? [E.length, Math.max(0, ...E.map(r => r.length))] : [E.length], dtype, el: E };
  }
  function parsujZbior(z) {
    if (!z) return null;
    if (z.got) { const G = GOT[z.got]; return G ? Object.assign({}, G) : { t: 'df', kol: [], idx: [], wier: [], dt: {}, in: null, czeka: true }; }
    if (z.rodz === 'l') return { t: 'lista', el: String(z.tekst).split(',').map(s => s.trim()).filter(s => s !== '').map(s => s === 'None' ? null : (isNaN(+s) ? s.replace(/^["']|["']$/g, '') : +s)) };
    if (z.rodz === 'n') return parsujNp(z.tekst);
    const L = String(z.tekst).replace(/\s+$/, '').split(/\r?\n/).filter(l => l.trim() !== '');
    if (!L.length) return { t: 'df', kol: [], idx: [], wier: [], dt: {}, in: null };
    const kol = L[0].split(',').map(s => s.trim()).map((k, i) => k || 'kol' + i).map((k, i, a) => a.indexOf(k) === i ? k : k + '_' + i);
    return tabelaZWierszy(kol, L.slice(1).map(l => l.split(',')));
  }
  const litPy = v => v === null ? 'np.nan' : typeof v === 'number' ? String(v) : JSON.stringify(v);
  function kodZbioru(z) {
    if (z.got) return kodWczytania(gotowyDef(z.got), z.nazwa);
    const T = parsujZbior(z);
    if (z.rodz === 'l') return z.nazwa + ' = [' + T.el.map(v => v === null ? 'None' : typeof v === 'number' ? String(v) : JSON.stringify(v)).join(', ') + ']';
    if (z.rodz === 'n') return z.nazwa + ' = np.array(' + (T.shape.length === 2 ? '[' + T.el.map(r => '[' + r.map(litPy).join(', ') + ']').join(', ') + ']' : '[' + T.el.map(litPy).join(', ') + ']') + ')';
    return z.nazwa + ' = pd.DataFrame({\n' + T.kol.map((c, j) => '    ' + Q(c) + ': [' + T.wier.map(r => litPy(r[j])).join(', ') + '],').join('\n') + '\n})';
  }
  function kodNaglowka(sql) {
    const Z = sql ? S.zbiory.filter(z => z.rodz === 't') : S.zbiory;
    const imp = [];
    if (Z.some(z => z.rodz !== 'l')) imp.push('import numpy as np', 'import pandas as pd');
    if (Z.some(z => z.got && gotowyDef(z.got).sns)) imp.push('import seaborn as sns');
    if (sql) imp.push('import sqlite3');
    let k = (imp.length ? imp.join('\n') + '\n\n' : '') + Z.map(kodZbioru).join('\n\n');
    if (sql) k += '\n\n# ' + _L('tabele do SQLite w pamięci (każda tabela = tabela SQL o tej samej nazwie)', 'tables into an in-memory SQLite (each table = an SQL table with the same name)') + '\ncon = sqlite3.connect(":memory:")\n' + Z.map(z => z.nazwa + '.to_sql(' + Q(z.nazwa) + ', con, index=False)').join('\n');
    return k;
  }

  // ---------------------------------------------------------------- plan: które kroki się wykonują (struktura, bez liczenia)
  function plan() { return S.tryb === 'sql' ? planSql() : planKroki(); }
  function planKroki() {
    const info = {};
    S.zbiory.forEach(z => { const T = parsujZbior(z); info[z.nazwa] = { rodz: z.rodz, kol: z.rodz === 't' && !T.czeka ? T.kol.slice() : null, kon: false }; });
    const st = S.kroki.map(k => {
      const o = O[k.op];
      if (!k.on) return { stan: 'wyl' };
      const I = info[k.cel];
      if (!I) return { stan: 'braktab', tab: k.cel };
      if (I.rodz !== o.rodz) return { stan: 'pom', pow: 'rodzaj' };
      if (I.kon) return { stan: 'pom', pow: 'kon' };
      const aktywne = (o.par || []).filter(d => aktywnyPar(d, k));
      for (const d of aktywne) if (d.t === 'tab' || d.t === 'tabn') { const n = k.p[d.k], J = info[n]; if (!n || !J || J.rodz !== (d.t === 'tab' ? 't' : 'n') || n === k.cel) return { stan: 'braktab', tab: n || '', druga: 1 }; }
      if (I.rodz === 't' && I.kol) {
        const drugaKol = () => { const d = aktywne.find(x => x.t === 'tab'); return d ? info[k.p[d.k]].kol : null; };
        for (const d of aktywne) {
          const w = k.p[d.k];
          if (['koln', 'kolt', 'kol'].includes(d.t) && !I.kol.includes(w)) return { stan: 'brakkol', kol: w };
          if (d.t === 'kolw' && w !== '(wszystkie)' && !I.kol.includes(w)) return { stan: 'brakkol', kol: w };
          if (d.t === 'kolwsp' && !(k.dod.has('left_on') && k.dod.has('right_on'))) { const K2 = drugaKol(); if (!I.kol.includes(w) || (K2 && !K2.includes(w))) return { stan: 'brakkol', kol: w }; }
          if (d.t === 'kolp') { const K2 = drugaKol(); if (K2 && !K2.includes(w)) return { stan: 'brakkol', kol: w }; }
        }
      }
      if (o.dodaje && I.kol) o.dodaje(k.p).forEach(c => { if (!I.kol.includes(c)) I.kol.push(c); });
      if (o.zmKol) I.kol = null;       // po złączeniu lista kolumn nieznana z góry — sprawdzi Python
      if (konOp(o, k)) I.kon = true;
      return { stan: 'run' };
    });
    const nazwy = S.zbiory.map(z => z.nazwa);
    const kody = [kodNaglowka(false)], zmienne = [aktZb().nazwa], pomiary = [null], wej = [null], spr = [null];
    let ost = null;
    S.kroki.forEach((k, i) => { const r = st[i].stan === 'run', o = O[k.op];
      kody.push(r ? o.kod(k.p, k.dod, k.cel) : null); const zm = r ? (o.wynik ? 'wynik' : k.cel) : null; zmienne.push(zm); if (r) ost = zm;
      pomiary.push(r && o.pom ? o.pom(k.p, k.dod, k.cel) : null); wej.push(r ? k.cel : null); spr.push(null); });
    const stopka = 'print(' + (ost || aktZb().nazwa) + ')';
    kody.push(stopka); zmienne.push(null); pomiary.push(null); wej.push(null); spr.push(null);
    return { tryb: 'kroki', st, kody, zmienne, pomiary, wej, spr, nazwy, stopka, klucz: JSON.stringify(['kroki', kody, pomiary, nazwy]) };
  }

  // ---------------------------------------------------------------- SQL: kroki → jedno zapytanie (+ to samo w pandas)
  const aliasGr = p => p.agg === 'COUNT' && p.kol === '*' ? 'liczba' : p.agg.toLowerCase() + '_' + bezTab(p.kol).replace(/\W+/g, '_');
  function kolumnyZbioru(n, W) { const m = W && W.R.kroki[0] && W.R.kroki[0].mm && W.R.kroki[0].mm[n]; if (m && m.t === 'df') return m; const z = zb(n); return z && z.rodz === 't' ? parsujZbior(z) : null; }
  function sqlStan(kroki, ileDo, nadpisz) {
    // zbiera kroki 0..ileDo (tylko działające) w stan zapytania; nadpisz = {i, p} (wariant „⇄ porównaj”)
    const sq = { z: S.sqlZ, joins: [], wheres: [], group: null, orders: [], limit: null, select: null };
    kroki.forEach((k, i) => { if (i > ileDo || !k.run) return; const p = nadpisz && nadpisz.i === i ? nadpisz.p : k.p;
      if (k.op === 's_join') sq.joins.push({ tab: p.tab, typ: p.typ, l: p.l, r: p.r, i });
      if (k.op === 's_where') sq.wheres.push({ c: p.kol, zn: p.zn, w: p.w, i });
      if (k.op === 's_group') sq.group = { by: p.by, agg: p.agg, kol: p.kol, having: k.dod.has('having') ? p.having : null, i };
      if (k.op === 's_order') sq.orders.push({ c: p.kol, kier: p.kier, i });
      if (k.op === 's_limit') sq.limit = { n: p.n, i };
      if (k.op === 's_select') sq.select = { kol: p.kol, i };
    });
    return sq;
  }
  function sqlZbuduj(sq, W) {
    // → {sql, pd: [{i, l}]} — pd = linie pandas (i = numer kroku, który je dodał)
    const z = sq.z, Tz = kolumnyZbioru(z, W), kolZ = Tz ? Tz.kol : null;
    const j1 = sq.joins[0], Tj = j1 ? kolumnyZbioru(j1.tab, W) : null, kolJ = Tj ? Tj.kol : null;
    const kolizja = c => !!(j1 && kolZ && kolJ && kolZ.includes(c) && kolJ.includes(c) && !(j1.l === j1.r && c === j1.l));
    const cSql = c => { const s = String(c).trim(); if (s === '*') return '*'; const m = /^([^.]+)\.(.+)$/.exec(s); return m ? qi(m[1]) + '.' + qi(m[2]) : qi(s); };
    const cPd = c => { const s = String(c).trim(); const m = /^([^.]+)\.(.+)$/.exec(s); if (!m) return s; return kolizja(m[2]) ? m[2] + (m[1] === z ? '_x' : '_y') : m[2]; };
    const dtKol = c => { const s = bezTab(c), m = /^([^.]+)\./.exec(String(c)); const T = m ? kolumnyZbioru(m[1], W) : [Tz].concat(sq.joins.map(j => kolumnyZbioru(j.tab, W))).find(T => T && T.kol.includes(s)); return T && T.dt ? T.dt[s] || '' : ''; };
    const lit = (c, w) => (czyLiczba(w) && /int|float/.test(dtKol(c))) ? { s: String(w).trim(), p: String(w).trim() } : { s: "'" + String(w).replace(/'/g, "''") + "'", p: Q(w) };
    const pd = [], sel = [];
    // SELECT
    if (sq.group) { const g = sq.group; sel.push(cSql(g.by), (g.agg === 'COUNT' && g.kol === '*' ? 'COUNT(*)' : g.agg + '(' + cSql(g.kol) + ')') + ' AS ' + qi(aliasGr(g))); }
    else if (sq.select) sel.push(...String(sq.select.kol).split(',').map(s => s.trim()).filter(Boolean).map(cSql));
    else if (sq.joins.length && kolZ && sq.joins.every(j => kolumnyZbioru(j.tab, W))) {
      kolZ.forEach(c => sel.push(qi(z) + '.' + qi(c) + (kolizja(c) ? ' AS ' + qi(c + '_x') : '')));
      sq.joins.forEach((j, ji) => kolumnyZbioru(j.tab, W).kol.forEach(c => { if (j.l === j.r && c === j.r) return; sel.push(qi(j.tab) + '.' + qi(c) + (ji === 0 && kolizja(c) ? ' AS ' + qi(c + '_y') : '')); }));
    } else sel.push('*');
    let sql = 'SELECT' + (sel.length > 3 ? '\n    ' + sel.join(',\n    ') : ' ' + sel.join(', ')) + '\nFROM ' + qi(z);
    pd.push({ i: -1, l: 'wynik = ' + z + '.copy()' });
    sq.joins.forEach(j => { sql += '\n' + j.typ + ' JOIN ' + qi(j.tab) + ' ON ' + qi(z) + '.' + qi(j.l) + ' = ' + qi(j.tab) + '.' + qi(j.r);
      pd.push({ i: j.i, l: 'wynik = wynik.merge(' + j.tab + ', ' + (j.l === j.r ? 'on=' + Q(j.l) : 'left_on=' + Q(j.l) + ', right_on=' + Q(j.r)) + ', how=' + Q(j.typ === 'LEFT' ? 'left' : 'inner') + ')' }); });
    sq.wheres.forEach((w, wi) => { const c = cSql(w.c), cp = 'wynik[' + Q(cPd(w.c)) + ']'; let s, p;
      if (w.zn === 'IS NULL') { s = c + ' IS NULL'; p = cp + '.isna()'; }
      else if (w.zn === 'IS NOT NULL') { s = c + ' IS NOT NULL'; p = cp + '.notna()'; }
      else if (w.zn === 'LIKE') { s = c + " LIKE '" + String(w.w).replace(/'/g, "''") + "'"; const re = '^' + String(w.w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*').replace(/_/g, '.') + '$'; p = cp + '.astype(str).str.match(' + Q(re) + ', case=False) & ' + cp + '.notna()'; }
      else { const L = lit(w.c, w.w); s = c + ' ' + w.zn + ' ' + L.s; p = w.zn === '!=' ? '(' + cp + ' != ' + L.p + ') & ' + cp + '.notna()' : cp + ' ' + (w.zn === '=' ? '==' : w.zn) + ' ' + L.p; }
      sql += (wi ? '\n  AND ' : '\nWHERE ') + s; pd.push({ i: w.i, l: 'wynik = wynik[' + p + ']' + (w.zn === '!=' ? _L('   # SQL pomija NULL także przy !=', '   # SQL skips NULL also with !=') : '') }); });
    if (sq.group) { const g = sq.group, a = aliasGr(g), fn = { COUNT: g.kol === '*' ? 'size' : 'count', SUM: 'sum', AVG: 'mean', MIN: 'min', MAX: 'max' }[g.agg];
      sql += '\nGROUP BY ' + cSql(g.by);
      pd.push({ i: g.i, l: 'wynik = wynik.groupby(' + Q(cPd(g.by)) + ', as_index=False, dropna=False).agg(' + (/^[A-Za-z_]\w*$/.test(a) ? a + '=(' : '**{' + Q(a) + ': (') + Q(g.kol === '*' ? cPd(g.by) : cPd(g.kol)) + ', ' + Q(fn) + ')' + (/^[A-Za-z_]\w*$/.test(a) ? '' : '}') + ')' });
      if (g.having) { sql += '\nHAVING ' + (g.agg === 'COUNT' && g.kol === '*' ? 'COUNT(*)' : g.agg + '(' + cSql(g.kol) + ')') + ' ' + g.having;
        const h = /^\s*(>=|<=|!=|<>|=|>|<)\s*(.+)$/.exec(g.having); pd.push({ i: g.i, l: 'wynik = wynik[wynik[' + Q(a) + '] ' + (h ? (h[1] === '=' ? '==' : h[1] === '<>' ? '!=' : h[1]) + ' ' + h[2] : g.having) + ']' }); } }
    if (sq.orders.length) { sql += '\nORDER BY ' + sq.orders.map(o => cSql(o.c) + ' ' + o.kier).join(', ');
      const o0 = sq.orders[0]; pd.push({ i: sq.orders[sq.orders.length - 1].i, l: 'wynik = wynik.sort_values([' + sq.orders.map(o => Q(cPd(o.c))).join(', ') + '], ascending=[' + sq.orders.map(o => o.kier === 'ASC' ? 'True' : 'False').join(', ') + '], na_position=' + Q(o0.kier === 'ASC' ? 'first' : 'last') + ', kind="stable")   # ' + _L('NULL jak w SQLite', 'NULL as in SQLite') }); }
    if (sq.select && !sq.group) { const k = String(sq.select.kol).split(',').map(s => s.trim()).filter(Boolean); if (!(k.length === 1 && k[0] === '*')) pd.push({ i: sq.select.i, l: 'wynik = wynik[[' + k.map(c => Q(cPd(c))).join(', ') + ']]' }); }
    if (sq.limit) { sql += '\nLIMIT ' + sq.limit.n; pd.push({ i: sq.limit.i, l: 'wynik = wynik.head(' + sq.limit.n + ')' }); }
    pd.push({ i: -2, l: 'wynik = wynik.reset_index(drop=True)' });
    return { sql, pd };
  }
  const kodSql = sql => 'wynik = pd.read_sql_query("""\n' + sql.replace(/\\/g, '\\\\').replace(/"""/g, '\\"\\"\\"') + '\n""", con)';
  // kolumny dostępne w kroku SQL i (do list w parametrach i do sprawdzania „brak kolumny”)
  function sqlKolumny(i, W, bezAliasow) {
    const z = S.sqlZ, Tz = kolumnyZbioru(z, W); if (!Tz) return null;
    const tabs = [[z, Tz]];
    S.kroki.slice(0, i).forEach(k => { if (k.on && k.op === 's_join' && zb(k.p.tab)) { const T = kolumnyZbioru(k.p.tab, W); if (T) tabs.push([k.p.tab, T]); } });
    const ile = {}; tabs.forEach(([, T]) => T.kol.forEach(c => { ile[c] = (ile[c] || 0) + 1; }));
    const o = []; tabs.forEach(([n, T]) => T.kol.forEach(c => { const w = ile[c] > 1 ? n + '.' + c : c; if (!o.includes(w)) o.push(w); }));
    if (!bezAliasow) S.kroki.slice(0, i).forEach(k => { if (k.on && k.op === 's_group') { if (!o.includes(k.p.by)) o.push(k.p.by); o.push(aliasGr(k.p)); } });
    return o;
  }
  function planSql() {
    const tabs = S.zbiory.filter(z => z.rodz === 't').map(z => z.nazwa), W = wynikDla(true);
    const kroki = S.kroki.map(k => ({ op: k.op, p: k.p, dod: k.dod, run: false }));
    const st = S.kroki.map((k, i) => {
      if (!k.on) return { stan: 'wyl' };
      if (!tabs.includes(S.sqlZ)) return { stan: 'braktab', tab: S.sqlZ };
      if (k.op === 's_join' && (!tabs.includes(k.p.tab) || k.p.tab === S.sqlZ)) return { stan: 'braktab', tab: k.p.tab || '', druga: 1 };
      const kol = sqlKolumny(i, W), kolB = sqlKolumny(i, W, true);
      if (kol) for (const d of O[k.op].par) {
        if (d.opc && !k.dod.has(d.k)) continue;
        const w = k.p[d.k];
        if (d.t === 'skol' && !(w === '*' && k.op === 's_group' && d.k === 'kol') && !kolB.includes(w)) return { stan: 'brakkol', kol: w };
        if (d.t === 'skolo' && !kol.includes(w)) return { stan: 'brakkol', kol: w };
        if (d.t === 'kolb') { const T = kolumnyZbioru(S.sqlZ, W); if (T && !T.kol.includes(w)) return { stan: 'brakkol', kol: w }; }
        if (d.t === 'kolj') { const T = kolumnyZbioru(k.p.tab, W); if (T && !T.kol.includes(w)) return { stan: 'brakkol', kol: w }; }
      }
      kroki[i].run = true;
      return { stan: 'run' };
    });
    const nazwy = S.zbiory.filter(z => z.rodz === 't').map(z => z.nazwa);
    const kody = [kodNaglowka(true)], zmienne = [tabs.includes(S.sqlZ) ? S.sqlZ : (nazwy[0] || 'df')], pomiary = [null], wej = [null], spr = [null], zap = [null];
    S.kroki.forEach((k, i) => { const r = st[i].stan === 'run';
      if (!r) { kody.push(null); zmienne.push(null); pomiary.push(null); wej.push(null); spr.push(null); zap.push(null); return; }
      const Z = sqlZbuduj(sqlStan(kroki, i), W);
      kody.push(kodSql(Z.sql)); zmienne.push('wynik'); pomiary.push(null); wej.push(null); spr.push(Z.pd.map(x => x.l).join('\n')); zap.push(Z); });
    const ileRun = st.filter(s => s.stan === 'run').length;
    const stopka = ileRun ? 'print(wynik)' : 'print(' + zmienne[0] + ')';
    kody.push(stopka); zmienne.push(null); pomiary.push(null); wej.push(null); spr.push(null); zap.push(null);
    return { tryb: 'sql', st, kody, zmienne, pomiary, wej, spr, zap, nazwy, stopka, sqKroki: kroki, klucz: JSON.stringify(['sql', kody, spr, nazwy]) };
  }

  // kod całości (to widzi użytkownik; te same napisy idą do exec)
  function kodCalosci(P, zaznacz) {
    if (P.tryb === 'sql') {
      let ost = -1; P.st.forEach((s, i) => { if (s.stan === 'run') ost = i; });
      let kod = P.kody[0] + '\n';
      if (ost >= 0) kod += '\n# ' + _L('zapytanie po wszystkich krokach (', 'query after all steps (') + P.st.map((s, i) => s.stan === 'run' ? i + 1 : null).filter(x => x).join(', ') + ')\n' + (zaznacz ? '\u0001' : '') + P.kody[ost + 1] + (zaznacz ? '\u0002' : '');
      const pom = S.kroki.map((k, i) => P.st[i].stan !== 'run' ? '# ' + (i + 1) + '. ' + O[k.op].f + ' — ' + (P.st[i].stan === 'wyl' ? _L('wyłączony', 'disabled') : P.st[i].stan === 'braktab' ? _L('brak tabeli ', 'no table ') + P.st[i].tab : _L('brak kolumny ', 'no column ') + P.st[i].kol) + _L(' (nie wchodzi do zapytania)', ' (not part of the query)') : null).filter(Boolean);
      return kod + (pom.length ? '\n' + pom.join('\n') : '') + '\n\n' + P.stopka;
    }
    let kod = P.kody[0] + '\n';
    const wiele = S.zbiory.length > 1;
    S.kroki.forEach((x, i) => {
      const s = P.st[i], c = O[x.op].kod(x.p, x.dod, x.cel || '?'), pref = s.stan === 'run' ? '' : '# ';
      const t = '# ' + (i + 1) + '. ' + O[x.op].n + (wiele ? ' (' + x.cel + ')' : '') + (s.stan === 'wyl' ? _L(' (wyłączony)', ' (disabled)') : s.stan === 'pom' ? _L(' (pominięty)', ' (skipped)') : s.stan === 'brakkol' ? _L(' (brak kolumny ', ' (no column ') + s.kol + ')' : s.stan === 'braktab' ? _L(' (brak tabeli ', ' (no table ') + (s.tab || '—') + ')' : '') + '\n' + c.split('\n').map(l => pref + l).join('\n');
      kod += '\n' + (zaznacz && i === S.wyb ? '\u0001' + t + '\u0002' : t);
    });
    return kod + '\n\n' + P.stopka;
  }

  // ---------------------------------------------------------------- Python
  const PY_HELP = [
    '# _LAB_PIASKOWNICA — migawki po każdym kroku (kod kroku wykonywany dokładnie tak, jak go widać)',
    'import json as _lj, io as _lio, contextlib as _lcl, warnings as _lw, copy as _lcp, math as _lm',
    'def _lab_wart(x):',
    '    try:',
    '        import numpy as _np',
    '        if isinstance(x, _np.ndarray): x = x.tolist()',
    '        elif isinstance(x, _np.generic): x = x.item()',
    '    except Exception: pass',
    '    if isinstance(x, dict): return {str(k): _lab_wart(v) for k, v in x.items()}',
    '    if isinstance(x, (list, tuple)): return [_lab_wart(v) for v in x]',
    '    if isinstance(x, int) and not isinstance(x, bool) and abs(x) > 2**53: return str(x)',
    '    if x is None or isinstance(x, (bool, int, str)): return x',
    '    if isinstance(x, float): return x if _lm.isfinite(x) else (None if _lm.isnan(x) else str(x))',
    '    return str(x)',
    'def _lab_mig(o):',
    '    import pandas as _pd, numpy as _np',
    '    if isinstance(o, _pd.Series):',
    '        r = _lab_mig(o.to_frame(name=o.name if o.name is not None else 0)); r["seria"] = True; return r',
    '    if isinstance(o, _pd.DataFrame):',
    '        d = _lj.loads(o.to_json(orient="split", date_format="iso", default_handler=str))',
    '        return {"t": "df", "kol": [str(c) for c in d["columns"]], "idx": d["index"], "wier": d["data"], "dt": {str(c): str(t) for c, t in zip(o.columns, o.dtypes)}, "in": None if o.index.name is None else str(o.index.name)}',
    '    if isinstance(o, _np.ndarray):',
    '        return {"t": "np", "shape": list(o.shape), "dtype": str(o.dtype), "el": _lab_wart(o.tolist())}',
    '    if isinstance(o, (list, tuple)): return {"t": "lista", "el": [_lab_wart(x) for x in o]}',
    '    return {"t": "skalar", "v": _lab_wart(o)}',
    'def _lab_blad(e, nazwa):',
    '    import traceback as _tb',
    '    linia = None',
    '    for f in _tb.extract_tb(e.__traceback__):',
    '        if f.filename == nazwa: linia = f.lineno',
    '    if isinstance(e, SyntaxError) and e.filename == nazwa: linia = e.lineno',
    '    return {"typ": type(e).__name__, "msg": str(e), "linia": linia}',
    'def _lab_kopia(ns, nazwy):',
    '    k = {}',
    '    for n in list(nazwy) + ["wynik"]:',
    '        if n in ns:',
    '            try: k[n] = ns[n].copy()',
    '            except Exception:',
    '                try: k[n] = _lcp.deepcopy(ns[n])',
    '                except Exception: k[n] = ns[n]',
    '    return k',
    'def _lab_rowne(a, b):',
    '    import pandas as _pd, numpy as _np',
    '    try:',
    '        a = a.reset_index(drop=True); b = b.reset_index(drop=True)',
    '        if [str(c) for c in a.columns] != [str(c) for c in b.columns]: return "kolumny"',
    '        if a.shape != b.shape: return "nie"',
    '        def rw(x, y):',
    '            for j in range(x.shape[1]):',
    '                u, w = x.iloc[:, j], y.iloc[:, j]',
    '                if _pd.api.types.is_numeric_dtype(u) and _pd.api.types.is_numeric_dtype(w) and not _pd.api.types.is_bool_dtype(u):',
    '                    if not _np.allclose(u.astype(float), w.astype(float), equal_nan=True, rtol=1e-9, atol=1e-9): return False',
    '                elif not ((u.astype(str) == w.astype(str)) | (u.isna() & w.isna())).all(): return False',
    '            return True',
    '        if rw(a, b): return "tak"',
    '        s = [str(c) for c in a.columns]',
    '        if rw(a.sort_values(s).reset_index(drop=True), b.sort_values(s).reset_index(drop=True)): return "kolejnosc"',
    '        return "nie"',
    '    except Exception:',
    '        return "nie"',
    'def _lab_go(kody, zm, pom, wej, nazwy, warianty=None, zmw=None, spr=None):',
    '    ns = {"__name__": "__lab__"}',
    '    wyn, buf = [], _lio.StringIO()',
    '    with _lcl.redirect_stdout(buf), _lw.catch_warnings():',
    '        _lw.simplefilter("ignore")',
    '        for i, kod in enumerate(kody):',
    '            if kod is None:',
    '                wyn.append(None); continue',
    '            kop = _lab_kopia(ns, nazwy)',
    '            if pom[i] and wej[i]:',
    '                ns["_przed"] = _lab_kopia(ns, nazwy).get(wej[i])',
    '            nazwa = "<krok %d>" % i',
    '            try:',
    '                exec(compile(kod, nazwa, "exec"), ns)',
    '                r = {"m": _lab_mig(ns.get(zm[i]))} if zm[i] else {}',
    '                if i == 0: r["mm"] = {n: _lab_mig(ns[n]) for n in nazwy if n in ns}',
    '                if pom[i]:',
    '                    try: r["p"] = _lab_wart(eval(pom[i], ns))',
    '                    except Exception as e2: r["p_blad"] = str(e2)',
    '                if spr and spr[i]:',
    '                    ns2 = dict(ns); ns2.update(_lab_kopia(ns, nazwy))',
    '                    try:',
    '                        exec(compile(spr[i], "<pandas %d>" % i, "exec"), ns2)',
    '                        r["spr"] = {"m": _lab_mig(ns2["wynik"]), "rowne": _lab_rowne(ns["wynik"], ns2["wynik"])}',
    '                    except Exception as e3:',
    '                        r["spr"] = {"blad": _lab_blad(e3, "<pandas %d>" % i)}',
    '            except Exception as e:',
    '                r = {"blad": _lab_blad(e, nazwa)}',
    '                for n in list(nazwy) + ["wynik"]: ns.pop(n, None)',
    '                ns.update(kop)',
    '            ns.pop("_przed", None)',
    '            wyn.append(r)',
    '            if i == 0 and "blad" in r: break',
    '        por = None',
    '        if warianty is not None:',
    '            baza, por = _lab_kopia(ns, nazwy), []',
    '            for j, kod in enumerate(warianty):',
    '                ns2 = dict(ns); ns2.update(_lab_kopia(baza, nazwy))',
    '                nazwa = "<wariant %d>" % j',
    '                try:',
    '                    exec(compile(kod, nazwa, "exec"), ns2)',
    '                    por.append({"m": _lab_mig(ns2.get(zmw))})',
    '                except Exception as e:',
    '                    por.append({"blad": _lab_blad(e, nazwa)})',
    '    return _lj.dumps({"kroki": wyn, "wydruk": buf.getvalue(), "por": por}, default=str)',
    'def _lab_wolny(kod):',
    '    buf = _lio.StringIO(); blad = None',
    '    with _lcl.redirect_stdout(buf), _lw.catch_warnings():',
    '        _lw.simplefilter("ignore")',
    '        try: exec(compile(kod, "<twoj kod>", "exec"), {"__name__": "__lab__"})',
    '        except Exception as e: blad = _lab_blad(e, "<twoj kod>")',
    '    return _lj.dumps({"wydruk": buf.getvalue(), "blad": blad}, default=str)',
  ].join('\n');

  function skrypt(P) { return PY_HELP + '\n_lab_go(' + pyLit(P.kody) + ', ' + pyLit(P.zmienne) + ', ' + pyLit(P.pomiary) + ', ' + pyLit(P.wej) + ', ' + pyLit(P.nazwy) + ', None, None, ' + pyLit(P.spr) + ')'; }
  function kodWariantu(P, i, porK, v) {
    const k = S.kroki[i];
    if (P.tryb === 'sql') { const p = Object.assign({}, k.p, { [porK]: v }); if (O[k.op].zmiana) O[k.op].zmiana({ op: k.op, p, dod: k.dod }, porK, przedKroku(i)); return kodSql(sqlZbuduj(sqlStan(P.sqKroki, i, { i, p }), wynikDla(true)).sql); }
    const dod = new Set(k.dod); dod.add(porK); const k2 = { op: k.op, p: Object.assign({}, k.p, { [porK]: v }), dod, cel: k.cel };
    if (O[k.op].zmiana) O[k.op].zmiana(k2, porK, przedKroku(i));
    return O[k.op].kod(k2.p, dod, k.cel);
  }
  function skryptPor(P, i, porK) {
    const k = S.kroki[i], d = O[k.op].par.find(x => x.k === porK), wart = wartosciPor(d, przedKroku(i) || null, k);
    const kody = P.kody.slice(0, i + 1), zm = P.zmienne.slice(0, i + 1);
    const war = wart.map(v => kodWariantu(P, i, porK, v));
    return { kod: PY_HELP + '\n_lab_go(' + pyLit(kody) + ', ' + pyLit(zm) + ', ' + pyLit(kody.map(() => null)) + ', ' + pyLit(kody.map(() => null)) + ', ' + pyLit(P.nazwy) + ', ' + pyLit(war) + ', ' + Q(P.zmienne[i + 1] || 'wynik') + ')', wart, war };
  }
  function wartosciPor(d, T, k) { return d.t === 'sel' ? selO(d, T, k && k.p) : ['(wszystkie)'].concat(T && T.t === 'df' ? T.kol : []); }

  let pyStan = 'czeka';      // czeka | gotowy | brak
  function pyodide() {
    if (typeof pyodideReadyPromise === 'undefined') { pyStan = 'brak'; return Promise.resolve(null); }
    return pyodideReadyPromise.then(p => { pyStan = p ? 'gotowy' : 'brak'; return p; });
  }
  async function uruchomPy(kod) {
    const py = await pyodide(); if (!py) throw new Error(_L('Python (Pyodide) nie wystartował', 'Python (Pyodide) did not start'));
    // gotowe zbiory (tips.csv, titanic.csv…) → pliki w Pyodide; ten sam rejestr baz co komórki kompendium
    // pakiety (scikit-learn, statsmodels…) + gotowe zbiory — wspólna funkcja Laboratorium (python-runtime.js).
    // Z kodu Piaskownicy bierzemy tylko część użytkownika (po pomocniku PY_HELP); Parametry wysyłają sam kod wariantów.
    const uz = kod.indexOf('\n_lab_') >= 0 ? kod.slice(kod.indexOf('\n_lab_')) : kod;
    if (typeof zapewnijPakietyDlaKodu === 'function') await zapewnijPakietyDlaKodu(py, uz);
    const out = await py.runPythonAsync(kod);
    return JSON.parse(typeof out === 'string' ? out : String(out));
  }

  let R = null, Rklucz = '', Rplan = null, sekw = 0, tm = null, liczy = false, bladUruch = null;
  let POR = null, PORklucz = '', sekwPor = 0;
  async function licz() {
    const P = plan(), nr = ++sekw;
    if (P.klucz === Rklucz && R) { rysujWynik(); liczPor(); return; }
    liczy = true; rysujWynik();
    try {
      const r = await uruchomPy(skrypt(P));
      if (nr !== sekw) return;
      R = r; Rklucz = P.klucz; Rplan = P; bladUruch = null;
    } catch (e) { if (nr !== sekw) return; bladUruch = String(e && e.message || e); }
    liczy = false;
    if (P.tryb === 'sql' && plan().klucz !== Rklucz) { rysujWszystko(false); zaplanuj(0); return; }   // SQL: lista kolumn z migawek mogła zmienić zapytanie
    rysujWszystko(false); liczPor();
  }
  async function liczPor() {
    if (!S.porK || S.wyb < 0 || !R || !Rplan || Rklucz !== plan().klucz) return;
    const k = S.kroki[S.wyb]; if (!k || Rplan.st[S.wyb].stan !== 'run') return;
    const sp = skryptPor(Rplan, S.wyb, S.porK), klucz = sp.kod;
    if (klucz === PORklucz && POR) { if (S.zakl === 'por') rysujWynik(); return; }
    const nr = ++sekwPor;
    try { const r = await uruchomPy(sp.kod); if (nr !== sekwPor) return; POR = { r, wart: sp.wart, war: sp.war, porK: S.porK, wyb: S.wyb }; PORklucz = klucz; }
    catch (e) { if (nr !== sekwPor) return; POR = { blad: String(e && e.message || e) }; PORklucz = klucz; }
    if (S.zakl === 'por') rysujWynik();
  }
  function zaplanuj(ms) { clearTimeout(tm); tm = setTimeout(licz, ms === undefined ? 0 : ms); }

  // migawki z wyniku Pythona (aktualnego albo — na czas liczenia — poprzedniego o tym samym układzie)
  function wynikDla(tylkoNaglowek) {
    if (!R || !Rplan) return null;
    if (tylkoNaglowek) return R.kroki[0] && R.kroki[0].mm && kl(Rplan.nazwy) === kl(S.zbiory.filter(z => S.tryb !== 'sql' || z.rodz === 't').map(z => z.nazwa)) && Rplan.kody[0] === kodNaglowka(S.tryb === 'sql') ? { R, P: Rplan } : null;
    const P = plan(); if (Rklucz === P.klucz) return { R, P: Rplan, swiezy: true };
    const ten = (a, b) => a.tryb === b.tryb && a.st.length === b.st.length && a.st.every((s, i) => s.stan === b.st[i].stan) && S.kroki.length === a.st.length; return ten(Rplan, P) ? { R, P: Rplan, swiezy: false } : null; }
  function migawka(W, j) { const r = W.R.kroki[j]; return r && r.m ? r.m : null; }
  // stan zmiennej v przed krokiem i (R.kroki[0] = dane, R.kroki[j] = po kroku j-1)
  function przedKroku(i, W, v) {
    W = W || wynikDla(); if (!W) return null;
    if (W.P.tryb === 'sql') { for (let j = i; j >= 1; j--) { const m = migawka(W, j); if (m) return m; } const mm = W.R.kroki[0] && W.R.kroki[0].mm; return mm ? mm[S.sqlZ] || null : null; }
    v = v || (S.kroki[i] && S.kroki[i].cel) || aktZb().nazwa;
    for (let j = i; j >= 1; j--) { if (W.P.zmienne[j] === v) { const m = migawka(W, j); if (m) return m; } }
    const mm = W.R.kroki[0] && W.R.kroki[0].mm; return mm ? mm[v] || null : null;
  }
  // tabela do Warsztatu ML: aktywna tabela po wszystkich swoich krokach (w trybie SQL — wynik zapytania)
  function tabelaDoML() {
    const W = wynikDla(); if (!W || !W.swiezy) return null;
    const T = S.tryb === 'sql' ? koncowa(W) : przedKroku(S.kroki.length, W, aktZb().nazwa);
    return T && T.t === 'df' && !T.seria && T.kol.length >= 2 && T.wier.length >= 4 ? T : null;
  }
  function koncowa(W) { W = W || wynikDla(); if (!W) return null; for (let j = S.kroki.length; j >= 1; j--) { const m = migawka(W, j); if (m) return m; } const mm = W.R.kroki[0] && W.R.kroki[0].mm; return mm ? mm[W.P.zmienne[0]] || null : null; }
  // przybliżony stan przed krokiem (do list kolumn) — gdy Python jeszcze nie policzył
  function stanDoParametrow(i, v) {
    if (S.tryb === 'sql') return przedKroku(i) || kolumnyZbioru(S.sqlZ, null);
    v = v || (S.kroki[i] && S.kroki[i].cel) || aktZb().nazwa;
    const m = przedKroku(i, null, v); if (m) return m;
    const T0 = parsujZbior(zb(v)); if (!T0 || T0.t !== 'df') return T0;
    const T = { t: 'df', kol: T0.kol.slice(), idx: T0.idx, wier: T0.wier.map(r => r.slice()), dt: Object.assign({}, T0.dt), in: null };
    S.kroki.slice(0, i).forEach(k => { const o = O[k.op]; if (k.on && k.cel === v && o.dodaje) o.dodaje(k.p).forEach(c => { if (!T.kol.includes(c)) { T.kol.push(c); T.dt[c] = 'float64'; T.wier.forEach(r => r.push(0)); } }); });
    return T;
  }

  // ---------------------------------------------------------------- błędy Pythona po polsku
  const TYPY_PL = { NoneType: 'None (brak)', int: 'liczba całkowita', float: 'liczba', str: 'tekst', list: 'lista', bool: 'True/False', int64: 'int64 (liczby)', float64: 'float64 (liczby)', object: 'object (tekst)' };
  const tp = t => TYPY_PL[t] || t;
  // EN: te same rozpoznawane błędy, wyjaśnienie po angielsku
  const TYPY_EN = { NoneType: 'None (missing)', int: 'whole number', float: 'number', str: 'text', list: 'list', bool: 'True/False', int64: 'int64 (numbers)', float64: 'float64 (numbers)', object: 'object (text)' };
  const tpe = t => TYPY_EN[t] || t;
  function poAngielsku(b) {
    const m = b.msg || '', t = b.typ; let x;
    if (t === 'KeyError') return 'There is no column (or key) ' + m + '. Check the name — letter case and spaces matter.';
    if (t === 'ValueError' && (x = /merge on (\w+) and (\w+) columns/.exec(m))) return 'The keys have different types: ' + tpe(x[1]) + ' and ' + tpe(x[2]) + ' — pandas will not join numbers with text. Make the type the same before joining, e.g. table["key"] = table["key"].astype(str) in both tables.';
    if (t === 'ValueError' && (x = /could not be broadcast together with shapes (\S+) (\S+)/.exec(m))) return 'The shapes ' + x[1] + ' and ' + x[2] + ' do not fit together. Broadcasting compares dimensions from the end: a row must have as many numbers as there are columns; a column (reshape(-1, 1)) — as many as there are rows.';
    if (t === 'ValueError' && /matmul: Input operand 1 has a mismatch in its core dimension/.test(m)) return 'The shapes do not fit for matrix multiplication: the number of COLUMNS of the left array must equal the number of ROWS of the right one, e.g. (2, 3) @ (3, 4) → (2, 4). Check .shape of both or transpose one (.T).';
    if (t === 'LinAlgError') return /Singular/.test(m) ? 'The matrix is singular (determinant = 0): it "flattens" the plane, so it cannot be inverted.' : 'Linear algebra error: ' + m + ' (inverse and determinant exist only for square matrices).';
    if (t === 'ValueError' && (x = /cannot reshape array of size (\d+) into shape (\S+)/.exec(m))) return 'You cannot arrange ' + x[1] + ' elements into shape ' + x[2] + ' — the product of the dimensions must equal the number of elements (or type -1 so NumPy works it out itself).';
    if (t === 'ValueError' && /all the input array dimensions/.test(m)) return 'The arrays have different sizes along the axis you are NOT appending along — they must match there (appending rows → the same number of columns; appending columns → the same number of rows).';
    if (t === 'ValueError' && /same number of dimensions/.test(m)) return 'The arrays have a different number of dimensions (e.g. 1D and 2D) — change the shape (reshape) before appending.';
    if (t === 'ValueError' && /inhomogeneous/.test(m)) return 'The rows of the array have different numbers of elements — a NumPy array must be "rectangular".';
    if (t === 'AxisError' || /out of bounds for array of dimension/.test(m)) return 'The array has no such axis (' + m + '). A 1D array has only axis=0.';
    if (t === 'IndexError' && /too many indices/.test(m)) return 'Too many indices — the array has fewer dimensions (e.g. 1D has only one index).';
    if (t === 'IndexError' && (x = /index (-?\d+) is out of bounds for axis (\d+) with size (\d+)/.exec(m))) return 'Index ' + x[1] + ' out of range: axis ' + x[2] + ' has only ' + x[3] + ' element(s) (numbers 0…' + (x[3] - 1) + ').';
    if (t === 'DatabaseError' || t === 'OperationalError') {
      if ((x = /no such column: ([^\s"]+)/.exec(m))) return 'SQL: there is no column ' + x[1] + ' (after a join the column may need the table name, e.g. table.column).';
      if ((x = /ambiguous column name: ([^\s"]+)/.exec(m))) return 'SQL: column ' + x[1] + ' is in two tables — choose the version with the table name (table.' + x[1] + ').';
      if ((x = /no such table: ([^\s"]+)/.exec(m))) return 'SQL: there is no table ' + x[1] + '.';
      if (/syntax error/.test(m)) return 'SQL: syntax error — check the value in the condition or in HAVING.';
      return 'SQLite did not accept the query.';
    }
    if (t === 'TypeError' && (x = /not supported between instances of '(\w+)' and '(\w+)'/.exec(m))) return 'Two different kinds of values cannot be compared: ' + tpe(x[1]) + ' and ' + tpe(x[2]) + '.' + (/NoneType/.test(m) ? ' The data contains None — first "drop missing values (None)".' : ' The column holds different kinds of values (e.g. text and numbers).');
    if (t === 'TypeError' && (x = /unsupported operand type\(s\) for (.+?): '(\w+)' and '(\w+)'/.exec(m))) return 'The operation "' + x[1] + '" does not work for: ' + tpe(x[2]) + ' and ' + tpe(x[3]) + '.' + (/NoneType/.test(m) ? ' The data contains None — first "drop missing values (None)".' : '');
    if (t === 'TypeError' && /can only concatenate str/.test(m)) return 'You cannot add text to a number.';
    if (t === 'TypeError' && /cannot concatenate object of type/.test(m)) return 'concat appends only tables (DataFrame/Series).';
    if (t === 'AttributeError' && /\.str accessor/.test(m)) return '.str works only on a column with text.';
    if (t === 'ValueError' && (x = /could not convert string to float: (.*)/.exec(m))) return 'The text ' + x[1] + ' cannot be turned into a number.';
    if (t === 'ValueError' && /invalid literal for int/.test(m)) return 'The text cannot be turned into a whole number.';
    if (t === 'ValueError' && /empty/.test(m) && /max|min/.test(m)) return 'The list is empty — there is nothing to pick the largest/smallest from.';
    if (t === 'ValueError' && /slice step cannot be zero/.test(m)) return 'The slicing step cannot be 0.';
    if (t === 'ZeroDivisionError') return 'Division by zero — the list is empty (len = 0).';
    if (t === 'SyntaxError') return 'Syntax error — a parameter field holds something that is not valid code (e.g. an empty number field).';
    if (t === 'NameError' && (x = /name '(\w+)' is not defined/.exec(m))) return 'There is no variable ' + x[1] + '.';
    if (t === 'IndexError') return 'Index out of range.';
    if (t === 'ValueError') return 'Python did not accept the value (ValueError).';
    return 'Python raised the error ' + t + '.';
  }
  function poPolsku(b) {
    if (EN) return poAngielsku(b);
    const m = b.msg || '', t = b.typ; let x;
    if (t === 'KeyError') return 'Nie ma kolumny (albo klucza) ' + m + '. Sprawdź nazwę — wielkość liter i spacje mają znaczenie.';
    if (t === 'ValueError' && (x = /merge on (\w+) and (\w+) columns/.exec(m))) return 'Klucze mają różne typy: ' + tp(x[1]) + ' i ' + tp(x[2]) + ' — pandas nie połączy liczb z tekstem. Ujednolić typ przed złączeniem, np. tabela["klucz"] = tabela["klucz"].astype(str) w obu tabelach.';
    if (t === 'ValueError' && (x = /could not be broadcast together with shapes (\S+) (\S+)/.exec(m))) return 'Kształty ' + x[1] + ' i ' + x[2] + ' do siebie nie pasują. Broadcasting porównuje wymiary od końca: wiersz musi mieć tyle liczb, ile kolumn; kolumna (reshape(-1, 1)) — tyle, ile wierszy.';
    if (t === 'ValueError' && /matmul: Input operand 1 has a mismatch in its core dimension/.test(m)) return 'Kształty nie pasują do mnożenia macierzy: liczba KOLUMN lewej tablicy musi być równa liczbie WIERSZY prawej, np. (2, 3) @ (3, 4) → (2, 4). Sprawdź .shape obu albo transponuj jedną (.T).';
    if (t === 'LinAlgError') return /Singular/.test(m) ? 'Macierz jest osobliwa (wyznacznik = 0): „spłaszcza” płaszczyznę, więc nie da się jej odwrócić.' : 'Błąd algebry liniowej: ' + m + ' (odwrotność i wyznacznik są tylko dla macierzy kwadratowych).';
    if (t === 'ValueError' && (x = /cannot reshape array of size (\d+) into shape (\S+)/.exec(m))) return 'Nie da się ułożyć ' + x[1] + ' elementów w kształt ' + x[2] + ' — iloczyn wymiarów musi być równy liczbie elementów (albo wpisz -1, żeby NumPy sam policzył).';
    if (t === 'ValueError' && /all the input array dimensions/.test(m)) return 'Tablice mają różne wymiary w osi, wzdłuż której NIE doklejasz — tam muszą się zgadzać (doklejasz wiersze → ta sama liczba kolumn; doklejasz kolumny → ta sama liczba wierszy).';
    if (t === 'ValueError' && /same number of dimensions/.test(m)) return 'Tablice mają różną liczbę wymiarów (np. 1D i 2D) — przed doklejeniem zmień kształt (reshape).';
    if (t === 'ValueError' && /inhomogeneous/.test(m)) return 'Wiersze tablicy mają różną liczbę elementów — tablica NumPy musi być „prostokątna”.';
    if (t === 'AxisError' || /out of bounds for array of dimension/.test(m)) return 'Tablica nie ma takiej osi (' + m + '). Tablica 1D ma tylko axis=0.';
    if (t === 'IndexError' && /too many indices/.test(m)) return 'Za dużo indeksów — tablica ma mniej wymiarów (np. 1D ma tylko jeden indeks).';
    if (t === 'IndexError' && (x = /index (-?\d+) is out of bounds for axis (\d+) with size (\d+)/.exec(m))) return 'Indeks ' + x[1] + ' poza zakresem: oś ' + x[2] + ' ma tylko ' + x[3] + ' element(y) (numery 0…' + (x[3] - 1) + ').';
    if (t === 'DatabaseError' || t === 'OperationalError') {
      if ((x = /no such column: ([^\s"]+)/.exec(m))) return 'SQL: nie ma kolumny ' + x[1] + ' (po złączeniu kolumna może wymagać nazwy tabeli, np. tabela.kolumna).';
      if ((x = /ambiguous column name: ([^\s"]+)/.exec(m))) return 'SQL: kolumna ' + x[1] + ' jest w dwóch tabelach — wybierz wersję z nazwą tabeli (tabela.' + x[1] + ').';
      if ((x = /no such table: ([^\s"]+)/.exec(m))) return 'SQL: nie ma tabeli ' + x[1] + '.';
      if (/syntax error/.test(m)) return 'SQL: błąd składni — sprawdź wartość w warunku albo w HAVING.';
      return 'SQLite nie przyjął zapytania.';
    }
    if (t === 'TypeError' && (x = /not supported between instances of '(\w+)' and '(\w+)'/.exec(m))) return 'Nie da się porównać dwóch różnych rodzajów wartości: ' + tp(x[1]) + ' i ' + tp(x[2]) + '.' + (/NoneType/.test(m) ? ' W danych jest None — najpierw „usuń braki (None)”.' : ' W kolumnie są różne rodzaje wartości (np. tekst i liczby).');
    if (t === 'TypeError' && (x = /unsupported operand type\(s\) for (.+?): '(\w+)' and '(\w+)'/.exec(m))) return 'Działanie „' + x[1] + '” nie działa dla: ' + tp(x[2]) + ' i ' + tp(x[3]) + '.' + (/NoneType/.test(m) ? ' W danych jest None — najpierw „usuń braki (None)”.' : '');
    if (t === 'TypeError' && /can only concatenate str/.test(m)) return 'Nie da się dodać tekstu do liczby.';
    if (t === 'TypeError' && /cannot concatenate object of type/.test(m)) return 'concat dokleja tylko tabele (DataFrame/Series).';
    if (t === 'AttributeError' && /\.str accessor/.test(m)) return '.str działa tylko na kolumnie z tekstem.';
    if (t === 'ValueError' && (x = /could not convert string to float: (.*)/.exec(m))) return 'Nie da się zamienić tekstu ' + x[1] + ' na liczbę.';
    if (t === 'ValueError' && /invalid literal for int/.test(m)) return 'Nie da się zamienić tekstu na liczbę całkowitą.';
    if (t === 'ValueError' && /empty/.test(m) && /max|min/.test(m)) return 'Lista jest pusta — nie ma z czego wybrać największej/najmniejszej.';
    if (t === 'ValueError' && /slice step cannot be zero/.test(m)) return 'Krok slicingu nie może być 0.';
    if (t === 'ZeroDivisionError') return 'Dzielenie przez zero — lista jest pusta (len = 0).';
    if (t === 'SyntaxError') return 'Błąd składni — w polu parametru jest coś, co nie jest poprawnym kodem (np. puste pole liczby).';
    if (t === 'NameError' && (x = /name '(\w+)' is not defined/.exec(m))) return 'Nie ma zmiennej ' + x[1] + '.';
    if (t === 'IndexError') return 'Indeks poza zakresem.';
    if (t === 'ValueError') return 'Python nie przyjął wartości (ValueError).';
    return 'Python zgłosił błąd ' + t + '.';
  }

  // ---------------------------------------------------------------- różnice i tabele
  function roznice(A, B, o) {
    const r = { usun: new Set(), zm: new Map(), nowe: [], typ: 'zwykly' };
    if (!A || !B) return r;
    if (B.t === 'skalar') { r.typ = 'skalar'; return r; }
    if (o && (o.nowaTab || o.rodz === 's')) { r.typ = 'nowa'; return r; }
    if (A.t === 'np' && B.t === 'np') {
      if (kl(A.shape) !== kl(B.shape)) { r.typ = 'ksztalt'; return r; }
      const a = plaskie(A), b = plaskie(B), c = A.shape.length === 2 ? A.shape[1] : 0;
      a.forEach((v, i) => { if (!(v === b[i] || (typeof v === 'number' && typeof b[i] === 'number' && Math.abs(v - b[i]) <= 1e-9 * Math.max(1, Math.abs(v))))) r.zm.set(c ? Math.floor(i / c) + '|' + (i % c) : String(i), v); });
      return r;
    }
    if (A.t === 'lista' && B.t === 'lista') {
      if (o && o.nowa) { r.typ = 'nowa'; return r; }
      let j = 0; const zost = [];                                 // czy B to podciąg A (filtr, slicing, braki, duplikaty)
      A.el.forEach((v, i) => { if (j < B.el.length && kl(B.el[j]) === kl(v)) { zost.push(i); j++; } });
      if (j === B.el.length) A.el.forEach((v, i) => { if (!zost.includes(i)) r.usun.add(i); }); else r.typ = 'kolejnosc';
      return r;
    }
    if (A.t !== 'df' || B.t !== 'df') { r.typ = 'nowa'; return r; }
    if (B.seria && !A.seria) { r.typ = 'podsum'; return r; }
    const pos = new Map(B.idx.map((l, i) => [kl(l), i]));
    A.idx.forEach(l => { if (!pos.has(kl(l))) r.usun.add(kl(l)); });
    r.nowe = B.kol.filter(c => !A.kol.includes(c));
    const wsp = B.kol.filter(c => A.kol.includes(c));
    A.idx.forEach((l, ra) => { if (!pos.has(kl(l))) return; const rb = pos.get(kl(l));
      wsp.forEach(c => { const a = A.wier[ra][ci(A, c)], b = B.wier[rb][ci(B, c)];
        const rowne = a === b || (typeof a === 'number' && typeof b === 'number' && Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a))); if (!rowne) r.zm.set(kl(l) + '|' + c, a); }); });
    return r;
  }
  function fmt(v, dt, lista) {
    if (v === null || v === undefined) return lista === 'np' ? 'nan' : lista ? 'None' : 'NaN';
    if (typeof v === 'boolean') return v ? 'True' : 'False';
    if (typeof v === 'string' && /^-?\d{16,}$/.test(v) && /int/.test(dt || '')) return v;   // duża liczba całkowita (przyszła z Pythona jako tekst)
    if (typeof v === 'string') return (lista === 'np' ? "'" + v + "'" : '"' + v + '"');
    if (typeof v === 'number') return /float/.test(dt || '') && Number.isInteger(v) ? v + '.0' : String(v);
    return String(v);
  }
  function npHtml(T, rz, opc) {
    const sh = T.shape, zm = rz ? rz.zm : new Map(), nw = opc.nowa ? ' nowa' : '';
    let h = '<div class="pz-npinfo">shape <b>' + esc(kszt(sh)) + '</b> · dtype ' + esc(T.dtype) + '</div>';
    if (sh.length === 1) {
      if (!sh[0]) return h + '<div class="pz-skalar" style="font-size:18px">[] <span class="lab-leg">' + _L('— pusta tablica', '— empty array') + '</span></div>';
      return h + '<div class="lpud">' + T.el.slice(0, opc.wszystkie ? Infinity : 60).map((v, i) => '<span class="' + (zm.has(String(i)) ? 'zm' : '') + (v === null ? ' nan' : '') + nw + '"' + (zm.has(String(i)) ? ' title="' + _L('było: ', 'was: ') + esc(fmt(zm.get(String(i)), T.dtype, 'np')) + '"' : '') + '>' + esc(fmt(v, T.dtype, 'np')) + '<small>[' + i + ']</small></span>').join('') + (T.el.length > 60 && !opc.wszystkie ? '<span>…</span>' : '') + '</div>';
    }
    if (sh.length === 2) {
      const lim = opc.wszystkie ? Infinity : 20;
      let t = '<div class="pz-tabela"><table class="pz-np"><tr><th></th>' + Array.from({ length: sh[1] }, (x, j) => '<th>[:, ' + j + ']</th>').join('') + '</tr>';
      T.el.slice(0, lim).forEach((r, i) => { t += '<tr><td class="idx">[' + i + ']</td>' + r.map((v, j) => { const kz = i + '|' + j, z = zm.has(kz); return '<td class="' + (v === null ? 'nan ' : '') + (z ? 'zm ' : '') + nw + '"' + (z ? ' title="' + _L('było: ', 'was: ') + esc(fmt(zm.get(kz), T.dtype, 'np')) + '"' : '') + '>' + esc(fmt(v, T.dtype, 'np')) + '</td>'; }).join('') + '</tr>'; });
      return h + t + '</table></div>' + (T.el.length > lim ? '<div class="lab-leg">' + _L('… i jeszcze ' + (T.el.length - lim) + ' wierszy', '… and ' + (T.el.length - lim) + ' more rows') + '</div>' : '');
    }
    return h + '<pre class="pz-wydruk">' + esc(JSON.stringify(T.el)) + '</pre>';
  }
  function tabelaHtml(T, rz, opc) {
    opc = opc || {}; rz = rz || { usun: new Set(), zm: new Map(), nowe: [] };
    if (!T) return '<div class="pz-czekaj">—</div>';
    if (T.t === 'skalar') return '<div class="pz-skalar">' + esc(fmt(T.v, typeof T.v === 'number' && !Number.isInteger(T.v) ? 'float' : '', true)) + '</div>';
    if (T.t === 'np') return npHtml(T, rz, opc);
    if (T.t === 'lista') {
      const lim = opc.wszystkie ? Infinity : 40;
      if (!T.el.length) return '<div class="pz-skalar" style="font-size:18px">[] <span class="lab-leg">' + _L('— pusta lista', '— empty list') + '</span></div>';
      return '<div class="lpud">' + T.el.slice(0, lim).map((v, i) => '<span class="' + (rz.usun.has(i) ? 'usun' : '') + (v === null ? ' nan' : '') + (opc.nowa ? ' nowa' : '') + '">' + esc(fmt(v, '', true)) + '<small>[' + i + ']</small></span>').join('') + (T.el.length > lim ? '<span>…</span>' : '') + '</div>';
    }
    // wiersze: wynik + usunięte (przekreślone) w miejscu, gdzie były
    let wiersze = T.idx.map((l, r) => ({ l, r, usun: false }));
    if (opc.przed && rz.usun.size) {
      const A = opc.przed, pos = new Map(T.idx.map((l, i) => [kl(l), i])), dolacz = new Map(), gora = [];
      let ost = null;
      A.idx.forEach((l, ra) => { if (pos.has(kl(l))) { ost = kl(l); return; } const w = { l, r: ra, usun: true }; if (ost === null) gora.push(w); else { if (!dolacz.has(ost)) dolacz.set(ost, []); dolacz.get(ost).push(w); } });
      const nowe = gora.slice(); wiersze.forEach(w => { nowe.push(w); (dolacz.get(kl(w.l)) || []).forEach(x => nowe.push(x)); }); wiersze = nowe;
    }
    const n = wiersze.length, lim = opc.wszystkie || n <= MAX_WIERSZY + 2 ? n : MAX_WIERSZY;
    let h = '<div class="pz-tabela"><table><tr><th>' + esc(T.in || '') + '</th>' + T.kol.map(k => '<th class="' + (rz.nowe.includes(k) ? 'nowa' : '') + '">' + esc(k) + '</th>').join('') + '</tr>';
    wiersze.slice(0, lim).forEach(w => {
      if (w.usun) { const A = opc.przed; h += '<tr class="usun" title="ten wiersz usunął krok"><td class="idx">' + esc(w.l === null ? 'NaN' : String(w.l)) + '</td>' + T.kol.map(k => { const j = ci(A, k); return '<td>' + (j < 0 ? '' : esc(fmt(A.wier[w.r][j], A.dt[k]))) + '</td>'; }).join('') + '</tr>'; return; }
      h += '<tr><td class="idx">' + esc(w.l === null ? 'NaN' : String(w.l)) + '</td>' + T.kol.map((k, j) => { const v = T.wier[w.r][j], kz = kl(w.l) + '|' + k, zm = rz.zm.has(kz);
        return '<td class="' + (v === null ? 'nan ' : '') + (zm ? 'zm ' : '') + (rz.nowe.includes(k) ? 'nowa' : '') + '"' + (zm ? ' title="' + _L('było: ', 'was: ') + esc(fmt(rz.zm.get(kz), (opc.przed && opc.przed.dt || {})[k])) + '"' : '') + '>' + esc(fmt(v, (T.dt || {})[k])) + '</td>'; }).join('') + '</tr>';
    });
    h += '</table></div>';
    if (n > MAX_WIERSZY + 2 && !opc.bezWiecej) h += '<div class="pz-wiecej"><button type="button" class="pz-btn" data-pz="wszystkie">' + (opc.wszystkie ? _L('pokaż mniej', 'show less') : _L('pokaż wszystkie (' + n + ' wierszy)', 'show all (' + n + ' rows)')) + '</button></div>';
    else if (n > lim) h += '<div class="lab-leg">' + _L('… i jeszcze ' + (n - lim) + ' wierszy', '… and ' + (n - lim) + ' more rows') + '</div>';
    return h;
  }

  // ---------------------------------------------------------------- rysowanie
  let root = null;
  const $ = s => root && root.querySelector(s);
  const TAGI = { pd: 'pandas', py: 'Python', np: 'NumPy', sql: 'SQL' };
  const tagH = j => '<span class="lab-tag ' + j + '">' + (TAGI[j] || j) + '</span>';

  window.LabPiaskownica = {
    // 19.10: Laboratorium → 📐 Matematyka / 🎚 Parametry: „ćwicz w Piaskownicy” — ustawienia (jak test.ustaw) zastosowane przy następnym widoku
    przygotuj(c) { window.LabPiaskownica._nast = c; },
    widok(cont) {
      root = document.createElement('div'); root.className = 'pz'; cont.appendChild(root);
      root.innerHTML = '<h1 class="lab-h1">Piaskownica</h1>'
        + '<p class="lab-pod">Twoje dane — jedna albo kilka tabel, list i tablic NumPy naraz. Wybierasz z rozwijanych list, co z nimi zrobić — każdy krok działa na wyniku poprzedniego kroku tej samej zmiennej. Parametry dokładasz do wybranego kroku. Wyniki liczy prawdziwy Python (pandas, NumPy, SQLite) — dokładnie ten kod, który widzisz w zakładce „Kod”.</p>'
        + '<div class="lab-karta"><div class="pz-dg"><div class="lab-etyk">TWOJE DANE</div><div class="pz-przel" id="pz-tryb"><button type="button" data-t="kroki">🐼 kroki: pandas · Python · NumPy</button><button type="button" data-t="sql">🗄 SQL na tabelach</button></div></div>'
        + '<div class="pz-zbiory" id="pz-zbiory"></div>'
        + '<div class="pz-zb-pasek" id="pz-zb-pasek"></div>'
        + '<textarea id="pz-csv" spellcheck="false" aria-label="dane CSV"></textarea><input type="text" id="pz-lista" aria-label="lista liczb"><textarea id="pz-np" spellcheck="false" aria-label="tablica NumPy"></textarea><div id="pz-got" class="pz-got"></div>'
        + '<div class="pz-btns"><button type="button" class="pz-btn" id="pz-przyklad">przykład (z „brudem”)</button><button type="button" class="pz-btn" data-pz="ml" id="pz-ml" title="tabela po wszystkich krokach → Laboratorium „Warsztat ML” (tam wybierzesz kolumnę celu y)">🤖 Ucz model na tym</button><span class="pz-info" id="pz-info"></span><span class="pz-info" id="pz-py"></span></div></div>'
        + '<div class="lab-menu" id="pz-menu"></div>'
        + '<div class="pz-siatka"><div class="lab-karta pz-kroki"><div class="lab-etyk">ZASTOSOWANE KROKI</div><div id="pz-sqlz"></div><ol id="pz-lista-krokow"></ol><div class="lab-leg">Klik = pokaż krok · ☐ = wyłącz · ✕ = usuń. Każdy krok pracuje na wyniku poprzedniego.</div></div>'
        + '<div class="lab-karta" id="pz-prawy"><div class="lab-etyk" id="pz-tyt">WYNIK</div><div id="pz-param"></div><div class="pz-zakl" id="pz-zakl" role="tablist"></div><div id="pz-tresc"></div></div></div>';
      podepnij();
      rysujWszystko(true);
      zaplanuj(0);
      pyodide().then(() => { if (root && root.isConnected) rysujWynik(); });
      S.zbiory.forEach(z => { if (z.got && !GOT[z.got]) wczytajGotowy(z.got).then(() => { rysujWszystko(true); }); });
      const nast = window.LabPiaskownica._nast; if (nast) { window.LabPiaskownica._nast = null; window.LabPiaskownica.test.ustaw(nast); }
    },
    // wspólny silnik dla Warsztatu ML (js/lab-warsztat-ml.js): to samo uruchamianie Pyodide i te same tabele
    silnik: { uruchomPy: kod => uruchomPy(kod), pyodide: () => pyodide(), tabelaHtml: (T, rz, opc) => tabelaHtml(T, rz, opc), esc },
    test: { plan, skrypt: () => skrypt(plan()), tabelaDoML: () => tabelaDoML(), skryptPor: () => S.porK ? skryptPor(plan(), S.wyb, S.porK).kod : null, kod: () => kodCalosci(plan(), false), stan: S, wynik: () => R, por: () => POR, licz, O, koncowa: () => koncowa(),
      // ustaw({tryb: 'tabela'|'lista'|'kroki'|'sql', csv, lista, zbiory:[{nazwa, rodz, tekst, got}], akt, sqlZ, kroki:[{op, p, dod:[…], on, cel}], wyb, porK, zakl})
      ustaw(c) {
        if (c.tryb === 'tabela') { S.tryb = 'kroki'; S.zbiory = [{ nazwa: 'df', rodz: 't', tekst: c.csv !== undefined ? c.csv : PRZ_CSV, got: null }]; S.akt = 0; }
        else if (c.tryb === 'lista') { S.tryb = 'kroki'; S.zbiory = [{ nazwa: 'lista', rodz: 'l', tekst: c.lista !== undefined ? c.lista : PRZ_LISTA, got: null }]; S.akt = 0; }
        else if (c.tryb) S.tryb = c.tryb;
        if (c.zbiory) { S.zbiory = c.zbiory.map(z => Object.assign({ got: null, tekst: '' }, z)); S.akt = 0; }
        if (c.akt !== undefined) S.akt = c.akt;
        if (c.sqlZ) S.sqlZ = c.sqlZ;
        if (c.kroki) { S.kroki = []; c.kroki.forEach(k => { const cel = k.cel || aktZb().nazwa; const st = stanDoParametrow(S.kroki.length, cel); const x = nowyKrok(k.op, Object.assign(domPar(k.op, st, cel), k.p || {}), k.dod, S.tryb === 'sql' ? null : cel); if (k.on === false) x.on = false; S.kroki.push(x); }); }
        S.wyb = c.wyb !== undefined ? c.wyb : S.kroki.length - 1; S.porK = c.porK || null; S.zakl = c.zakl || 'wynik'; S.pdPokaz = !!c.pd;
        zmiana(); if (S.porK) liczPor();
      },
      zmienNazwe: (i, n) => zmienNazwe(i, n), usunZbior: i => usunZbior(i), dodajGotowy: id => dodajGotowy(id),
      gotowyGotowy: id => !!GOT[id],
      swiezy: () => !!R && Rklucz === plan().klucz && !liczy,
      porGotowe: () => !!POR && S.porK && PORklucz === skryptPor(plan(), S.wyb, S.porK).kod },
  };

  function rysujWszystko(zParam) {
    if (!root || !root.isConnected) return;
    rysujDane(); rysujMenu(); rysujKroki();
    if (zParam !== false) rysujParam();
    rysujWynik();
  }
  function opisZbioru(z) {
    const T = parsujZbior(z);
    if (z.got) return T.czeka ? _L('⏳ wczytuję plik…', '⏳ loading the file…') : _L('pierwsze ' + T.wier.length + ' z ' + T.nAll + ' wierszy × ' + T.kol.length + ' kolumn', 'first ' + T.wier.length + ' of ' + T.nAll + ' rows × ' + T.kol.length + ' columns');
    return T.t === 'df' ? _L(T.wier.length + ' wierszy × ' + T.kol.length + ' kolumn', T.wier.length + ' rows × ' + T.kol.length + ' columns') : T.t === 'lista' ? _L(T.el.length + ' elementów', T.el.length + ' elements') : 'shape ' + kszt(T.shape);
  }
  function rysujDane() {
    root.querySelectorAll('#pz-tryb button').forEach(b => b.classList.toggle('akt', b.dataset.t === S.tryb));
    const z = aktZb(), sql = S.tryb === 'sql';
    $('#pz-zbiory').innerHTML = S.zbiory.map((x, i) => '<button type="button" class="pz-zb' + (i === S.akt ? ' akt' : '') + (sql && x.rodz !== 't' ? ' wyl' : '') + '" data-zb="' + i + '" title="' + esc(RODZ[x.rodz].n + (x.got ? ' · ' + x.got : '')) + '">' + RODZ[x.rodz].ik + ' ' + esc(x.nazwa) + '</button>').join('')
      + '<div class="lab-m pz-dodaj"><button type="button" class="lab-m-btn">+ dodaj tabelę / listę ▾</button><div class="lab-rozw">'
      + '<div class="lab-naglm">NOWE DANE</div><button type="button" class="lab-poz-m" data-nowy="t">▦ tabela (wpisz CSV)<small>pd.DataFrame</small></button><button type="button" class="lab-poz-m" data-nowy="l">≡ lista<small>[3, 8, 6]</small></button><button type="button" class="lab-poz-m" data-nowy="n">⊞ tablica NumPy<small>np.array — 1D albo 2D</small></button>'
      + '<button type="button" class="lab-poz-m" data-nowy="para">▦▦ przykład do łączenia<small>klienci + zamowienia</small></button>'
      + '<div class="lab-naglm">' + _L('GOTOWE ZBIORY KOMPENDIUM (PIERWSZE ' + LIMIT + ' WIERSZY)', 'READY-MADE COMPENDIUM DATASETS (FIRST ' + LIMIT + ' ROWS)') + '</div>' + GOTOWE.map(g => '<button type="button" class="lab-poz-m" data-got="' + g.id + '">' + esc(g.n) + '<small>' + esc(g.sns ? 'sns.load_dataset' : 'pd.read_csv') + '</small></button>').join('') + '</div></div>';
    $('#pz-zb-pasek').innerHTML = '<label>nazwa zmiennej: <input type="text" id="pz-nazwa" value="' + esc(z.nazwa) + '" spellcheck="false" aria-label="nazwa zmiennej"></label><span class="pz-rodz">' + RODZ[z.rodz].ik + ' ' + RODZ[z.rodz].n + (z.got ? _L(' · gotowy zbiór ', ' · ready-made dataset ') + esc(z.got) : '') + '</span>'
      + (S.zbiory.length > 1 ? '<button type="button" class="pz-btn pz-usun" data-pz="usun-zb">' + _L('🗑 usuń „' + esc(z.nazwa) + '”', '🗑 remove "' + esc(z.nazwa) + '"') + '</button>' : '') + (S.bladNazwy ? '<span class="pz-zle">' + esc(S.bladNazwy) + '</span>' : '')
      + (sql && z.rodz !== 't' ? '<span class="pz-zle">w trybie SQL do bazy trafiają tylko tabele</span>' : '');
    const ta = $('#pz-csv'), li = $('#pz-lista'), npt = $('#pz-np'), go = $('#pz-got');
    ta.style.display = z.rodz === 't' && !z.got ? '' : 'none'; li.style.display = z.rodz === 'l' ? '' : 'none'; npt.style.display = z.rodz === 'n' ? '' : 'none'; go.style.display = z.got ? '' : 'none';
    const ust = (el, v) => { if (document.activeElement !== el && el.value !== v) el.value = v; };
    if (z.rodz === 't' && !z.got) ust(ta, z.tekst); if (z.rodz === 'l') ust(li, z.tekst); if (z.rodz === 'n') ust(npt, z.tekst);
    if (z.got) { const g = gotowyDef(z.got), T = parsujZbior(z); go.innerHTML = '<code>' + esc(kodWczytania(g, z.nazwa)) + '</code><div class="lab-leg">' + (T.czeka ? _L('⏳ wczytuję ', '⏳ loading ') + esc(g.csv) + '…' : _L('Plik ' + esc(g.csv) + ' ma ' + T.nAll + ' wierszy — do Piaskownicy bierzemy pierwsze ' + T.wier.length + ' (.head(' + LIMIT + ')), żeby wszystko liczyło się szybko. Kolumny: ', 'The file ' + esc(g.csv) + ' has ' + T.nAll + ' rows — the Sandbox takes the first ' + T.wier.length + ' (.head(' + LIMIT + ')) so that everything computes quickly. Columns: ') + esc(T.kol.join(', '))) + '</div>'; }
    $('#pz-przyklad').style.display = z.got ? 'none' : '';
    $('#pz-info').textContent = opisZbioru(z);
    if (window.Laboratorium) window.Laboratorium.podepnijMenu($('#pz-zbiory'));
  }

  function rysujMenu() {
    const rodz = S.tryb === 'sql' ? 's' : aktZb().rodz, gr = GRUPY[rodz];
    let h = gr.map(g => {
      const ops = Object.entries(O).filter(([, o]) => o.gr === g && o.rodz === rodz);
      return '<div class="lab-m"><button type="button" class="lab-m-btn">' + pokazG(g) + ' ▾</button><div class="lab-rozw">' + ops.map(([k, o]) => '<button type="button" class="lab-poz-m' + (o.wkr ? ' wyl' : '') + '" data-dodaj="' + k + '"' + (o.wkr ? ' disabled' : '') + '>' + esc(o.n) + '<small>' + esc(o.f) + '</small>' + (o.wkr ? '<span class="lab-tag">wkrótce</span>' : tagH(o.j)) + '</button>').join('') + '</div></div>';
    }).join('');
    const k = S.kroki[S.wyb], opc = k ? (O[k.op].par || []).filter(d => d.opc && (!d.gdy || d.gdy(k.p, k.dod))) : [], sels = k ? (O[k.op].par || []).filter(d => (d.t === 'sel' || d.t === 'kolw') && aktywnyPar(d, k)) : [];
    h += '<div class="lab-m param"><button type="button" class="lab-m-btn">' + _L('🎚 Parametry ' + (k ? 'kroku ' + (S.wyb + 1) : '') + ' ▾', '🎚 Parameters ' + (k ? 'of step ' + (S.wyb + 1) : '') + ' ▾') + '</button><div class="lab-rozw">'
      + (!k ? '<div class="lab-naglm">Najpierw dodaj albo wybierz krok.</div>'
        : (opc.length ? '<div class="lab-naglm">' + _L('DOŁÓŻ DO KROKU „' + esc(O[k.op].n.toUpperCase()) + '”', 'ADD TO STEP "' + esc(O[k.op].n.toUpperCase()) + '"') + '</div>' + opc.map(d => '<button type="button" class="lab-poz-m" data-par="' + d.k + '">' + (k.dod.has(d.k) ? '✓ ' : '+ ') + esc(d.n) + '<small>' + esc(d.op || '') + '</small></button>').join('') : '<div class="lab-naglm">Ten krok nie ma dodatkowych parametrów.</div>')
          + (sels.length ? '<div class="lab-naglm">⇄ PORÓWNAJ WSZYSTKIE WARTOŚCI</div>' + sels.map(d => '<button type="button" class="lab-poz-m" data-por="' + d.k + '">⇄ ' + esc(d.n) + '</button>').join('') : ''))
      + '</div></div>';
    const m = $('#pz-menu'); m.innerHTML = h;
    if (window.Laboratorium) window.Laboratorium.podepnijMenu(m);
  }

  function infoKroku(i, W) {
    const P = W ? W.P : plan(), s = P.st[i]; if (!s) return {};
    const r = W && s.stan === 'run' ? W.R.kroki[i + 1] : null;
    return { s, r, blad: r && r.blad };
  }
  function rysujKroki() {
    const W = wynikDla(); let pierwszyBlad = -1;
    const wiele = S.zbiory.length > 1 && S.tryb !== 'sql';
    const tabs = S.zbiory.filter(z => z.rodz === 't');
    $('#pz-sqlz').innerHTML = S.tryb === 'sql' ? '<label class="pz-from">FROM <select id="pz-sqlz-sel">' + tabs.map(z => '<option value="' + esc(z.nazwa) + '"' + (z.nazwa === S.sqlZ ? ' selected' : '') + '>' + esc(z.nazwa) + '</option>').join('') + (zb(S.sqlZ) ? '' : '<option value="' + esc(S.sqlZ) + '" selected>' + esc(S.sqlZ) + '</option>') + '</select> <span class="lab-leg">tabela, od której zaczyna się zapytanie</span></label>' : '';
    $('#pz-lista-krokow').innerHTML = S.kroki.length ? S.kroki.map((k, i) => {
      const { s, blad } = infoKroku(i, W), d = [...k.dod].map(x => (EN ? ((O[k.op].par || []).find(y => y.k === x) || { n: x }).n.replace(/^\+ /, '') : x) + '=' + pokazW(k.p[x])).join(', ');
      const pob = pierwszyBlad >= 0 && s.stan === 'run'; if (blad && pierwszyBlad < 0) pierwszyBlad = i;
      return '<li class="' + (i === S.wyb ? 'akt ' : '') + (k.on ? '' : 'off ') + (s.stan === 'pom' ? 'pom ' : '') + (blad ? 'blad' : '') + '" data-i="' + i + '"><input type="checkbox" ' + (k.on ? 'checked' : '') + ' data-on="' + i + '" aria-label="' + _L('włącz krok ', 'turn on step ') + (i + 1) + '">'
        + '<span class="pz-kn">' + (i + 1) + '. ' + esc(S.tryb === 'sql' ? O[k.op].f : O[k.op].n) + '</span> ' + tagH(O[k.op].j) + (wiele ? '<span class="pz-cel">' + RODZ[O[k.op].rodz].ik + ' ' + esc(k.cel) + '</span>' : '') + '<button type="button" class="x" data-del="' + i + '" aria-label="usuń krok">✕</button>'
        + (d ? '<span class="dod">+ ' + esc(d) + '</span>' : '')
        + (s.stan === 'pom' ? '<span class="dod">' + _L('pominięty (' + (s.pow === 'rodzaj' ? 'inny rodzaj danych' : 'po podsumowaniu') + ')', 'skipped (' + (s.pow === 'rodzaj' ? 'a different kind of data' : 'after a summary') + ')') + '</span>' : '')
        + (s.stan === 'brakkol' ? '<span class="dod zle">' + _L('⚠ brak kolumny ', '⚠ no column ') + esc(s.kol) + '</span>' : '')
        + (s.stan === 'braktab' ? '<span class="dod zle">⚠ ' + (s.tab ? _L('brak tabeli ', 'no table ') + esc(s.tab) : _L('potrzebna druga tabela', 'a second table is needed')) + '</span>' : '')
        + (blad ? '<span class="dod zle">' + _L('✗ błąd Pythona: ', '✗ Python error: ') + esc(blad.typ) + '</span>' : '')
        + (pob ? '<span class="dod uw">' + _L('po błędzie w kroku ', 'after the error in step ') + (pierwszyBlad + 1) + '</span>' : '') + '</li>';
    }).join('') : '<li style="cursor:default">Wybierz operację z rozwijanych list nad wynikiem.</li>';
  }

  // opcje listy parametru d kroku k (i = numer kroku)
  function opcje(d, k, i, P) {
    const kol = P && P.t === 'df' ? P.kol : [];
    if (d.t === 'sel') return selO(d, P, k && k.p);
    if (d.t === 'koln') return kp(P);
    if (d.t === 'kolt') return kt(P);
    if (d.t === 'kol') return kol;
    if (d.t === 'kolw') return ['(wszystkie)'].concat(kol);
    if (d.t === 'tab') return S.zbiory.filter(z => z.rodz === 't' && z.nazwa !== (S.tryb === 'sql' ? S.sqlZ : k.cel)).map(z => z.nazwa);
    if (d.t === 'tabn') return S.zbiory.filter(z => z.rodz === 'n' && z.nazwa !== k.cel).map(z => z.nazwa);
    const K2 = n => { const T = S.tryb === 'sql' ? kolumnyZbioru(n, wynikDla(true)) : stanDoParametrow(i, n); return T && T.t === 'df' ? T.kol : []; };
    if (d.t === 'kolp') return K2(k.p.prawa);
    if (d.t === 'kolwsp') { const K = K2(k.p.prawa); return kol.filter(c => K.includes(c)); }
    if (d.t === 'skol') return (sqlKolumny(i, wynikDla(true), true) || []).concat(k.op === 's_group' && d.k === 'kol' ? ['*'] : []);
    if (d.t === 'skolo') return sqlKolumny(i, wynikDla(true)) || [];
    if (d.t === 'kolb') return K2(S.sqlZ);
    if (d.t === 'kolj') return K2(k.p.tab);
    return null;
  }
  function rysujParam() {
    const k = S.kroki[S.wyb];
    if (!k) { $('#pz-tyt').textContent = _L('TWOJE DANE · ', 'YOUR DATA · ') + aktZb().nazwa; $('#pz-param').innerHTML = ''; return; }
    $('#pz-tyt').innerHTML = _L('KROK ', 'STEP ') + (S.wyb + 1) + ': ' + esc(O[k.op].n.toUpperCase()) + ' · <span style="font-weight:normal">' + esc(O[k.op].f) + '</span>';
    const s = plan().st[S.wyb];
    let ph = '<div class="pz-par">';
    if (S.tryb !== 'sql') {   // „na której tabeli”
      const r = O[k.op].rodz, op = S.zbiory.filter(z => z.rodz === r).map(z => z.nazwa); if (!op.includes(k.cel)) op.push(k.cel);
      ph += '<label class="pp1 pz-celp">' + RODZ[r].na + '<select data-cel="1">' + op.map(n => '<option value="' + esc(n) + '"' + (n === k.cel ? ' selected' : '') + '>' + esc(n) + '</option>').join('') + '</select></label>';
    }
    if (!k.on || s.stan === 'pom') { $('#pz-param').innerHTML = ph + '</div>'; return; }
    const P = stanDoParametrow(S.wyb);
    (O[k.op].par || []).filter(d => aktywnyPar(d, k)).forEach(d => {
      let op = opcje(d, k, S.wyb, P);
      if (op && d.t !== 'sel' && !op.map(String).includes(String(k.p[d.k]))) op = op.concat([k.p[d.k]]);   // brakująca kolumna / tabela zostaje widoczna
      const ctl = op ? '<select data-pk="' + d.k + '">' + op.map(o => '<option value="' + esc(o) + '"' + (String(o) === String(k.p[d.k]) ? ' selected' : '') + '>' + esc(pokazW(o)) + '</option>').join('') + '</select>'
        : '<input type="' + (d.t === 'num' ? 'number' : 'text') + '" data-pk="' + d.k + '" value="' + esc(k.p[d.k]) + '">';
      ph += '<label class="pp1' + (d.opc ? ' dodany' : '') + '">' + esc(d.n) + (d.opc ? '<span class="usp" data-usp="' + d.k + '">✕ usuń parametr</span>' : '') + ctl
        + ((d.t === 'sel' || d.t === 'kolw') ? '<button type="button" class="porbtn' + (S.porK === d.k && S.zakl === 'por' ? ' akt' : '') + '" data-por2="' + d.k + '">⇄ porównaj</button>' : '') + '</label>';
    });
    const opc = (O[k.op].par || []).filter(d => d.opc && !k.dod.has(d.k));
    if (opc.length) ph += '<span class="lab-leg">' + _L('Dodatkowe parametry: ', 'Extra parameters: ') + opc.map(d => esc(d.n)).join(', ') + _L(' — w liście „🎚 Parametry”.', ' — in the "🎚 Parameters" list.') + '</span>';
    $('#pz-param').innerHTML = ph + '</div>';
  }

  function rysujWynik() {
    if (!root || !root.isConnected) return;
    const k = S.kroki[S.wyb], kn = k ? (O[k.op].par || []).filter(d => (d.t === 'sel' || d.t === 'kolw') && aktywnyPar(d, k)) : [];
    const zak = [['wynik', 'Wynik'], ['por', '⇄ Porównaj wartości'], ['kod', 'Kod']];
    if (S.zakl === 'por' && !kn.length) S.zakl = 'wynik';
    $('#pz-zakl').innerHTML = zak.map(z => '<button type="button" role="tab" data-zakl="' + z[0] + '" class="' + (S.zakl === z[0] ? 'akt' : '') + '" aria-selected="' + (S.zakl === z[0]) + '"' + (z[0] === 'por' && !kn.length ? ' disabled title="ten krok nie ma parametrów do porównania"' : '') + '>' + z[1] + '</button>').join('');
    const mlb = $('#pz-ml'); if (mlb) { const ok = !!tabelaDoML(); mlb.disabled = !ok; mlb.title = ok ? 'tabela po wszystkich krokach → Laboratorium „Warsztat ML” (tam wybierzesz kolumnę celu y)' : 'potrzebna tabela (co najmniej 2 kolumny i 4 wiersze) — po kroku, który daje tabelę'; }
    const py = $('#pz-py');
    if (py) py.innerHTML = pyStan === 'czeka' ? '· ⏳ ładuję Pythona…' : pyStan === 'brak' ? '· ⚠ Python niedostępny' : (liczy ? '· ⏳ liczę w Pythonie…' : '· 🐍 policzone w Pythonie');
    const t = $('#pz-tresc');
    if (S.zakl === 'kod') { t.innerHTML = htmlKod(); return; }
    if (pyStan === 'brak' || bladUruch) { t.innerHTML = '<div class="pz-blad">' + _L('Python (Pyodide) nie jest dostępny', 'Python (Pyodide) is not available') + (bladUruch ? ': ' + esc(bladUruch) : '') + _L('. Kod w zakładce „Kod” możesz skopiować i uruchomić u siebie.', '. You can copy the code from the "Code" tab and run it on your computer.') + '</div>'; return; }
    const W = wynikDla();
    if (!W) { t.innerHTML = '<div class="pz-czekaj">⏳ ' + (pyStan === 'czeka' ? 'ładuję Pythona… (pierwsze uruchomienie strony może potrwać)' : 'liczę w Pythonie…') + '</div>'; return; }
    const styl = W.swiezy ? '' : ' style="opacity:.55"';
    if (S.zakl === 'por') { t.innerHTML = '<div' + styl + '>' + htmlPor(W) + '</div>'; return; }
    t.innerHTML = '<div' + styl + '>' + htmlWynikKroku(W) + '</div>';
  }

  function htmlBlad(b, wstep) { return '<div class="pz-blad">' + (wstep || '') + esc(poPolsku(b)) + '<details><summary>oryginalny komunikat Pythona</summary><pre class="pz-wydruk">' + esc(b.typ + ': ' + b.msg) + (b.linia ? _L('\n(linia ' + b.linia + ' kroku)', '\n(line ' + b.linia + ' of the step)') : '') + '</pre></details></div>'; }
  function htmlWynikKroku(W) {
    const R0 = W.R.kroki[0];
    if (!R0 || R0.blad || !R0.mm) { const b = R0 && R0.blad; return '<div class="pz-blad">' + _L('Nie udało się zbudować danych', 'Could not build the data') + (b ? ': ' + esc(poPolsku(b)) + '<details><summary>oryginał</summary><pre class="pz-wydruk">' + esc(b.typ + ': ' + b.msg) + '</pre></details>' : '') + '</div>'; }
    const k = S.kroki[S.wyb];
    if (!k) { const z = aktZb(), T = R0.mm[z.nazwa]; return tabelaHtml(T, null, { wszystkie: S.wszystkie }) + '<div class="pz-co">' + (T ? _L('Zmienna <b>' + esc(z.nazwa) + '</b> — tak widzi ją Python.', 'Variable <b>' + esc(z.nazwa) + '</b> — this is how Python sees it.') : _L('Tej zmiennej nie ma w trybie SQL (do bazy trafiają tylko tabele).', 'This variable does not exist in SQL mode (only tables go into the database).')) + _L(' Wybierz z rozwijanych list, co z nią zrobić.', ' Choose from the drop-down lists what to do with it.') + '</div>'; }
    const { s, r } = infoKroku(S.wyb, W), A = przedKroku(S.wyb, W), sql = W.P.tryb === 'sql';
    const zap = sql && W.P.zap[S.wyb + 1];
    if (s.stan === 'braktab') return (A ? tabelaHtml(A, null, { wszystkie: S.wszystkie }) : '') + '<div class="pz-blad">' + _L((s.tab ? 'Tabeli <b>' + esc(s.tab) + '</b> już nie ma (usunięta albo przemianowana w „Twoje dane”) — wybierz inną w parametrach albo dodaj ją z powrotem.' : (sql ? 'JOIN potrzebuje drugiej tabeli' : 'Ten krok potrzebuje drugiej ' + (O[k.op].rodz === 'n' ? 'tablicy' : 'tabeli')) + ' — dodaj ją w „Twoje dane” (+ dodaj tabelę / listę).') + ' Ten krok ' + (sql ? 'nie wchodzi do zapytania.' : 'przepuszcza dane bez zmian (w kodzie jest zakomentowany).'),
        (s.tab ? 'Table <b>' + esc(s.tab) + '</b> is gone (removed or renamed in "Your data") — choose another one in the parameters or add it back.' : (sql ? 'JOIN needs a second table' : 'This step needs a second ' + (O[k.op].rodz === 'n' ? 'array' : 'table')) + ' — add it in "Your data" (+ add table / list).') + ' This step ' + (sql ? 'is not part of the query.' : 'passes the data through unchanged (it is commented out in the code).')) + '</div>';
    if (s.stan === 'brakkol') return tabelaHtml(A, null, { wszystkie: S.wszystkie }) + '<div class="pz-blad">' + _L('Kolumny <b>' + esc(s.kol) + '</b> już nie ma — powstawała we wcześniejszym kroku, który usunięto albo wyłączono (albo zmieniła się tabela). Wybierz inną kolumnę w parametrach albo przywróć tamten krok. Ten krok ' + (sql ? 'nie wchodzi do zapytania.' : 'przepuszcza dane bez zmian (w kodzie jest zakomentowany).'),
        'Column <b>' + esc(s.kol) + '</b> is gone — it was created in an earlier step that was removed or turned off (or the table changed). Choose another column in the parameters or bring that step back. This step ' + (sql ? 'is not part of the query.' : 'passes the data through unchanged (it is commented out in the code).')) + '</div>';
    if (s.stan === 'pom') return tabelaHtml(A, null, { wszystkie: S.wszystkie }) + '<div class="pz-blad">' + (s.pow === 'rodzaj' ? _L('Ten krok jest dla innego rodzaju danych niż ' + esc(k.cel) + ' — wybierz właściwą zmienną w „' + RODZ[O[k.op].rodz].na + '”.', 'This step is for a different kind of data than ' + esc(k.cel) + ' — choose the right variable in "' + RODZ[O[k.op].rodz].na + '".') : _L('Ten krok jest pominięty: po podsumowaniu ' + esc(k.cel) + ' ma już inny kształt. Przesuń podsumowanie na koniec — w kodzie ten krok jest zakomentowany.', 'This step is skipped: after the summary ' + esc(k.cel) + ' already has a different shape. Move the summary to the end — this step is commented out in the code.')) + '</div>';
    if (s.stan === 'wyl') return tabelaHtml(A, null, { wszystkie: S.wszystkie }) + '<div class="pz-co">' + _L('Krok wyłączony — ' + (sql ? 'nie wchodzi do zapytania.' : 'dane przechodzą bez zmian (w kodzie jest zakomentowany).') + ' Zobacz, jak zmieniają się kolejne kroki.', 'Step turned off — ' + (sql ? 'it is not part of the query.' : 'the data passes through unchanged (it is commented out in the code).') + ' See how the next steps change.') + '</div>';
    if (!r) return '<div class="pz-czekaj">⏳ liczę w Pythonie…</div>';
    const sqlH = zap ? '<div class="lab-etyk" style="margin:0 0 4px">' + _L('ZAPYTANIE PO TYM KROKU ', 'QUERY AFTER THIS STEP ') + tagH('sql') + '</div><pre class="pz-kod pz-sql">' + esc(zap.sql) + '</pre>' : '';
    if (r.blad) return sqlH + (A ? tabelaHtml(A, null, { wszystkie: S.wszystkie }) : '') + htmlBlad(r.blad, '<b>' + _L('✗ Python przerwał ten krok:', '✗ Python stopped this step:') + '</b> ') + (sql ? '' : '<div class="lab-leg">' + _L('Krok przepuszcza dane bez zmian, dalsze kroki liczą się dalej.', 'The step passes the data through unchanged; the next steps are still computed.') + '</div>');
    const B = r.m, o = O[k.op], rz = roznice(A, B, o);
    const C = { v: k.cel, k, zb: n => (sql ? null : przedKroku(S.wyb, W, n)) || (W.R.kroki[0].mm || {})[n], sq: sql ? sqlStan(W.P.sqKroki, S.wyb) : null };
    let opis = '', ost = [];
    try { opis = o.opis ? o.opis(A, B, k.p, r.p, rz, C) : ''; ost = o.ost ? o.ost(A, B, k.p, r.p, rz, C) : []; } catch (e) { console.warn('piaskownica opis', e); }
    let h = sqlH + '<div class="pz-tab-pasek">';
    const legenda = [];
    if (rz.usun.size) legenda.push('<span style="background:#f4d6cc;text-decoration:line-through">' + _L('usunięte: ', 'removed: ') + rz.usun.size + '</span>');
    if (rz.zm.size) legenda.push('<span style="background:#f3d48a">' + _L('zmienione: ' + rz.zm.size + ' (najedź = stara wartość)', 'changed: ' + rz.zm.size + ' (hover = old value)') + '</span>');
    if (rz.nowe.length) legenda.push('<span style="background:#d6e8d6">' + _L('nowe kolumny: ', 'new columns: ') + esc(rz.nowe.join(', ')) + '</span>');
    if (rz.typ === 'podsum') legenda.push('<span style="background:#e8eedd">nowa, mniejsza tabela (podsumowanie)</span>');
    if (rz.typ === 'nowa') legenda.push('<span style="background:#d6e8d6">' + (sql ? _L('wynik zapytania: ' + dl(B) + ' wierszy', 'query result: ' + dl(B) + ' rows') : B.t === 'df' ? _L('nowa tabela (złączenie)', 'new table (join)') : _L('nowa lista', 'new list')) + '</span>');
    if (rz.typ === 'ksztalt') legenda.push('<span style="background:#dde8f0">' + _L('nowy kształt: ', 'new shape: ') + esc(kszt(A.shape)) + ' → ' + esc(kszt(B.shape)) + '</span>');
    if (rz.typ === 'kolejnosc' || (rz.typ === 'zwykly' && A.t === 'df' && !rz.usun.size && !rz.zm.size && !rz.nowe.length && kl(A.idx) !== kl(B.idx))) legenda.push('<span style="background:#dde8f0">' + _L('inna kolejność' + (A.t === 'df' ? ' wierszy (indeks jedzie z wierszem)' : ''), 'different order' + (A.t === 'df' ? ' of rows (the index travels with the row)' : '')) + '</span>');
    h += '<span class="pz-legenda">' + (S.przed ? '<span style="background:#efe6d0">PRZED tym krokiem</span>' : (legenda.join('') || '<span>bez zmian w komórkach</span>')) + '</span>';
    h += '<button type="button" class="pz-btn" data-pz="przed" aria-pressed="' + S.przed + '">' + (S.przed ? '◑ pokaż wynik' : '◐ pokaż przed') + '</button>'
      + (sql ? '<button type="button" class="pz-btn' + (S.pdPokaz ? ' pelny' : '') + '" data-pz="pd" aria-pressed="' + S.pdPokaz + '">🐼 to samo w pandas</button>' : '') + '</div>';
    if (S.przed) h += tabelaHtml(A, null, { wszystkie: S.wszystkie });
    // lista po filtrze/slicingu/usuwaniu = podciąg listy przed → JEDNA lista: przed z przekreślonymi usuniętymi (numery [i] = pozycje przed)
    else if (A.t === 'lista' && B.t === 'lista' && rz.typ === 'zwykly' && rz.usun.size) h += tabelaHtml(A, rz, { wszystkie: S.wszystkie }) + '<div class="lab-leg">' + _L('Przekreślone = usunięte; numery [i] = pozycje przed krokiem. Po kroku zostaje ' + dl(B) + ' element(y).', 'Crossed out = removed; numbers [i] = positions before the step. After the step ' + dl(B) + ' element(s) remain.') + '</div>';
    else h += tabelaHtml(B, rz, { przed: A, wszystkie: S.wszystkie, nowa: rz.typ === 'nowa' && B.t === 'lista' });
    if (opis) h += '<div class="pz-co"><b>Co się stało:</b> ' + esc(opis) + '</div>';
    if (ost.length) h += '<div class="pz-uwagi"><button type="button" data-pz="uwagi" aria-expanded="' + S.uwagi + '">⚠ ' + ost.length + ' ' + (EN ? (ost.length === 1 ? 'note' : 'notes') : ost.length === 1 ? 'uwaga' : ost.length < 5 ? 'uwagi' : 'uwag') + ' ' + (S.uwagi ? '▴' : '▾') + '</button>' + (S.uwagi ? ost.map(x => '<div class="pz-ostrz">⚠ ' + esc(x) + '</div>').join('') : '') + '</div>';
    if (sql && S.pdPokaz) h += htmlPandas(zap, r);
    return h;
  }
  function htmlPandas(zap, r) {
    const tenKrok = zap.pd.filter(x => x.i === S.wyb).map(x => x.l);
    let h = '<div class="pz-pd"><div class="lab-etyk" style="margin:0 0 4px">' + _L('TO SAMO W PANDAS ', 'THE SAME IN PANDAS ') + tagH('pd') + '</div>'
      + (tenKrok.length ? '<div class="lab-leg" style="margin:0 0 4px">Ten krok w pandas:</div><pre class="pz-kod">' + esc(tenKrok.join('\n')) + '</pre>' : '<div class="lab-leg">Ten krok nie zmienia kodu pandas (np. SELECT przy GROUP BY).</div>')
      + '<div class="lab-leg" style="margin:8px 0 4px">Całość do tego miejsca (kolejność jak w SQL: JOIN → WHERE → GROUP BY → HAVING → ORDER BY → SELECT → LIMIT):</div><pre class="pz-kod">' + zap.pd.map(x => x.i === S.wyb ? '<span class="hl">' + esc(x.l) + '</span>' : esc(x.l) + '\n').join('').replace(/\n$/, '') + '</pre>';
    const s = r.spr;
    if (!s) h += '<div class="pz-czekaj">⏳ …</div>';
    else if (s.blad) h += htmlBlad(s.blad, '<b>pandas:</b> ');
    else h += (s.rowne === 'tak' ? _L('<div class="pz-co">✓ Python policzył oba: pandas daje <b>ten sam wynik</b> co SQL.</div>', '<div class="pz-co">✓ Python computed both: pandas gives <b>the same result</b> as SQL.</div>')
      : s.rowne === 'kolejnosc' ? '<div class="pz-co">≈ Te same wiersze, ale w innej kolejności — bez ORDER BY ani SQL, ani pandas nie obiecują kolejności.</div>'
        : '<div class="pz-blad">' + _L('✗ Wynik pandas różni się od SQL' + (s.rowne === 'kolumny' ? ' (inne nazwy kolumn)' : ''), '✗ The pandas result differs from SQL' + (s.rowne === 'kolumny' ? ' (different column names)' : '')) + ':</div>' + tabelaHtml(s.m, null, { bezWiecej: true }));
    return h + '</div>';
  }

  function htmlPor(W) {
    const k = S.kroki[S.wyb]; if (!k) return '';
    const sels = (O[k.op].par || []).filter(d => (d.t === 'sel' || d.t === 'kolw') && aktywnyPar(d, k));
    let h = '<div class="pz-por"><div class="lab-leg" style="margin:0">Te same dane, ten sam krok — każda wartość parametru osobno (każdy wariant liczy Python).</div><div class="pz-por-wybor">'
      + sels.map(d => '<button type="button" class="pz-btn' + (S.porK === d.k ? ' pelny' : '') + '" data-por2="' + d.k + '">⇄ ' + esc(d.n) + '</button>').join('') + '</div>'
      + (S.porK && window.LabParametry ? window.LabParametry.link(S.porK) : '');   // 19.10: „więcej o parametrze”
    const { s } = infoKroku(S.wyb, W);
    if (s.stan !== 'run') return h + '<div class="pz-co">Ten krok się nie wykonuje (wyłączony / pominięty / brak kolumny) — nie ma czego porównać.</div></div>';
    if (!S.porK) return h + '<div class="pz-co">Wybierz parametr powyżej.</div></div>';
    if (!POR || POR.wyb !== S.wyb || POR.porK !== S.porK || PORklucz !== skryptPor(plan(), S.wyb, S.porK).kod) return h + '<div class="pz-czekaj">⏳ liczę warianty w Pythonie…</div></div>';
    if (POR.blad) return h + '<div class="pz-blad">' + esc(POR.blad) + '</div></div>';
    const d = O[k.op].par.find(x => x.k === S.porK);
    h += '<div class="kol">' + POR.wart.map((v, j) => { const r = POR.r.por[j], T = r && r.m;
      return '<div class="' + (String(v) === String(k.p[S.porK]) ? 'wyb' : '') + '"><h5>' + esc(d.n) + ' = ' + esc(pokazW(v)) + (T ? ' · ' + (T.t === 'lista' ? dl(T) + ' el.' : T.t === 'skalar' ? _L('wynik', 'result') : T.t === 'np' ? 'shape ' + kszt(T.shape) : dl(T) + _L(' wierszy', ' rows')) : '') + '</h5><code>' + esc(POR.war[j]) + '</code>'
        + (r && r.blad ? '<div class="pz-blad" style="margin-top:4px">' + esc(poPolsku(r.blad)) + '<details><summary>oryginał</summary><pre class="pz-wydruk">' + esc(r.blad.typ + ': ' + r.blad.msg) + '</pre></details></div>' : tabelaHtml(T, null, { bezWiecej: true })) + '</div>'; }).join('') + '</div>';
    return h + '<div class="lab-leg">Obramowana = obecne ustawienie.</div></div>';
  }

  function htmlKod() {
    const P = plan(), j = new Set(S.kroki.filter((x, i) => P.st[i].stan === 'run').map(x => O[x.op].j));
    let h = '<div class="lab-etyk" style="margin:0">KOD CAŁOŚCI ' + [...j].map(tagH).join(' ') + '</div>';
    if (S.reczny) {
      h += '<textarea class="pz-edytor" id="pz-edytor" spellcheck="false" data-kolor="python">' + esc(S.kodReczny) + '</textarea>'
        + '<div class="pz-btns"><button type="button" class="pz-btn pelny" data-pz="uruchom">▶ Uruchom</button><button type="button" class="pz-btn" data-pz="wroc">↺ Wróć do kroków</button><button type="button" class="pz-btn" data-pz="kopiuj">⧉ Kopiuj</button></div>';
      const w = S.wynikReczny;
      if (w) h += w.czeka ? '<div class="pz-czekaj">⏳ uruchamiam…</div>' : '<div class="lab-etyk" style="margin:10px 0 0">WYDRUK PYTHONA</div><pre class="pz-wydruk">' + esc(w.wydruk || _L('(brak wydruku)', '(no output)')) + '</pre>'
        + (w.blad ? '<div class="pz-blad">' + esc(poPolsku(w.blad)) + '<details open><summary>oryginał</summary><pre class="pz-wydruk">' + esc(w.blad.typ + ': ' + w.blad.msg) + (w.blad.linia ? _L(' (linia ', ' (line ') + w.blad.linia + ')' : '') + '</pre></details></div>' : '');
      return h;
    }
    const kon = koncowa();
    h += '<pre class="pz-kod" id="pz-kod">' + esc(kodCalosci(P, true)).replace('\u0001', '<span class="hl">').replace('\u0002', '</span>') + '</pre>'
      + '<div class="pz-btns"><button type="button" class="pz-btn" data-pz="edytuj">✎ Edytuj sam</button><button type="button" class="pz-btn" data-pz="kopiuj">⧉ Kopiuj</button>'
      + '<button type="button" class="pz-btn pelny" data-pz="kreator"' + (kon && kon.t !== 'skalar' && !(kon.t === 'np' && kon.shape.length > 2) ? '' : ' disabled title="wynik to jedna liczba — nie ma czego rysować"') + '>📊 Narysuj wynik w Kreatorze</button></div>';
    if (P.tryb === 'sql') { let ost = -1; P.st.forEach((s, i) => { if (s.stan === 'run') ost = i; });
      if (ost >= 0) h += '<div class="lab-etyk" style="margin:12px 0 0">' + _L('TO SAMO W PANDAS ', 'THE SAME IN PANDAS ') + tagH('pd') + '</div><pre class="pz-kod pz-kod-pd">' + esc(P.spr[ost + 1]) + '\nprint(wynik)</pre>'; }
    const W = wynikDla(), bs = W && W.swiezy && W.R.kroki[W.R.kroki.length - 1];
    if (bs && bs.blad) h += '<div class="pz-blad"><b>' + esc(P.stopka) + '</b>' + _L(' — Python zgłosił błąd: ', ' — Python raised an error: ') + esc(poPolsku(bs.blad)) + (/wynik/.test(P.stopka) ? _L(' (zmienna wynik nie powstała, bo ostatni krok się nie udał).', ' (the variable wynik was not created because the last step failed).') : '') + '<details><summary>oryginał</summary><pre class="pz-wydruk">' + esc(bs.blad.typ + ': ' + bs.blad.msg) + '</pre></details></div>';
    if (W && W.swiezy && W.R.wydruk) h += '<div class="lab-etyk" style="margin:12px 0 0">WYDRUK PYTHONA (print) — z Pythona</div><pre class="pz-wydruk">' + esc(W.R.wydruk.replace(/\s+$/, '')) + '</pre>';
    return h;
  }

  // ---------------------------------------------------------------- zdarzenia
  function domPar(op, T, cel) {
    const p = {}, o = O[op];
    (o.par || []).forEach(d => { let v = d.domF ? d.domF(T, p) : d.dom;
      if (v === undefined) {
        if (d.t === 'koln') { const n = kp(T); v = n.find(c => ileNaN(T, c)) || n[n.length - 1] || ''; }
        else if (d.t === 'kolt') { const t = kt(T); v = t[1] || t[0] || ''; }
        else if (d.t === 'kol') v = T && T.t === 'df' ? (d.k === 'left_on' ? T.kol[0] : T.kol[T.kol.length - 1]) : '';
        else if (d.t === 'sel') v = selO(d, T, p)[0];
        else if (d.t === 'tab' || d.t === 'tabn') {
          const k0 = { cel, p }, kand = opcje(d, k0, S.kroki.length, T);
          const wsp = n => { const Z = parsujZbior(zb(n)); return T && T.t === 'df' && Z && Z.t === 'df' ? T.kol.filter(c => Z.kol.includes(c)).length : 0; };
          const ocena = n => { const w = wsp(n); return w ? 100 - w : 0; };   // klucz = zwykle JEDNA wspólna kolumna (kopia tej samej tabeli ma wspólne wszystkie)
          v = kand.slice().sort((a, b) => ocena(b) - ocena(a))[0] || '';
        }
        else if (d.t === 'kolwsp') { const K = opcje(d, { cel, p }, S.kroki.length, T) || []; v = K.find(c => /^id/i.test(c)) || K[0] || ''; }
        else if (d.t === 'kolp') { const K = opcje(d, { cel, p }, S.kroki.length, T) || []; v = K.find(c => /^id/i.test(c)) || K[0] || ''; }
        else if (d.t === 'skol' || d.t === 'skolo') { const K = opcje(d, { op, p }, S.kroki.length, T) || [];
          v = d.k === 'by' ? (kt(T).find(c => K.includes(c)) || K[0] || '') : d.k === 'kol' && op === 's_group' ? (kp(T).find(c => K.includes(c)) || '*') : op === 's_where' ? (kp(T).find(c => K.includes(c)) || K[0] || '') : (K[K.length - 1] || ''); }
        else if (d.t === 'kolb' || d.t === 'kolj') { const K = opcje(d, { op, p }, S.kroki.length, T) || []; const K2 = d.t === 'kolj' ? (opcje({ t: 'kolb' }, { op, p }, S.kroki.length, T) || []) : (p.tab ? opcje({ t: 'kolj' }, { op, p }, S.kroki.length, T) || [] : []);
          v = K.find(c => K2.includes(c) && /^id/i.test(c)) || K.find(c => K2.includes(c)) || K[0] || ''; }
        else if (d.t === 'txt' && op === 's_select') v = T && T.t === 'df' ? T.kol.slice(0, 2).join(', ') : '*';
      }
      p[d.k] = v; });
    return p;
  }
  function poDodaniu(k, T) {
    // merge bez wspólnej kolumny → od razu left_on / right_on
    if (k.op === 'merge' && !k.p.on && k.p.prawa) { const d = O.merge.par; k.dod.add('left_on'); k.dod.add('right_on'); k.p.left_on = T && T.t === 'df' ? T.kol[0] : ''; k.p.right_on = (opcje(d[4], k, S.kroki.length, T) || [])[0] || ''; }
  }
  function zmiana(opc) { opc = opc || {}; if (opc.reset !== false) { S.wszystkie = false; S.przed = false; } rysujWszystko(opc.param); zaplanuj(opc.ms); }
  function kopiuj(b, tekst) { const ok = () => { const t = b.textContent; b.textContent = '✓ Skopiowano'; setTimeout(() => { b.textContent = t; }, 1400); }; if (navigator.clipboard) navigator.clipboard.writeText(tekst).then(ok, ok); else ok(); }
  function csvZ(T) {
    const pole = v => { if (v === null || v === undefined) return ''; const s = String(v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    if (T.t === 'lista' || (T.t === 'np' && T.shape.length === 1)) return _L('pozycja,wartosc\n', 'position,value\n') + T.el.map((v, i) => i + ',' + pole(v)).join('\n');
    if (T.t === 'np') return T.el[0].map((x, j) => 'k' + j).join(',') + '\n' + T.el.map(r => r.map(pole).join(',')).join('\n');
    const zIdx = T.seria || T.in;
    const nag = (zIdx ? [T.in || _L('indeks', 'index')] : []).concat(T.kol);
    return nag.map(pole).join(',') + '\n' + T.wier.map((r, i) => (zIdx ? [T.idx[i]] : []).concat(r).map(pole).join(',')).join('\n');
  }
  function wolnaNazwa(baza) { if (!zb(baza) && !ZAJETE.has(baza)) return baza; for (let i = 2; ; i++) if (!zb(baza + i)) return baza + i; }
  function bladNazwy(n, i) {
    if (!/^[A-Za-z_ąćęłńóśźżĄĆĘŁŃÓŚŹŻ][A-Za-z0-9_ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]*$/.test(n)) return _L('Nazwa zmiennej: litery, cyfry i _, nie zaczyna się od cyfry, bez spacji.', 'Variable name: letters, digits and _, does not start with a digit, no spaces.');
    if (ZAJETE.has(n)) return _L('„' + n + '” jest zajęte w Pythonie albo w kodzie Piaskownicy — wybierz inną nazwę.', '"' + n + '" is taken in Python or in the Sandbox code — choose another name.');
    if (S.zbiory.some((z, j) => j !== i && z.nazwa === n)) return _L('Taka nazwa już jest.', 'This name already exists.');
    return '';
  }
  function zmienNazwe(i, n) {
    n = String(n).trim(); const z = S.zbiory[i]; if (!z || z.nazwa === n) { S.bladNazwy = ''; return true; }
    const b = bladNazwy(n, i); if (b) { S.bladNazwy = b; rysujDane(); return false; }
    const stara = z.nazwa; z.nazwa = n; S.bladNazwy = '';
    wszystkieKroki().forEach(k => { if (k.cel === stara) k.cel = n; Object.keys(k.p).forEach(x => { if (k.p[x] === stara && ['prawa', 'druga', 'tab'].includes(x)) k.p[x] = n; else if (typeof k.p[x] === 'string' && k.p[x].indexOf(stara + '.') === 0) k.p[x] = n + k.p[x].slice(stara.length); }); });
    if (S.sqlZ === stara) S.sqlZ = n;
    zmiana(); return true;
  }
  function usunZbior(i) { if (S.zbiory.length < 2) return; S.zbiory.splice(i, 1); S.akt = Math.min(S.akt, S.zbiory.length - 1); S.bladNazwy = ''; zmiana(); }
  function dodajZbior(z) { S.zbiory.push(z); S.akt = S.zbiory.length - 1; S.bladNazwy = ''; if (S.tryb !== 'sql') S.wyb = -1; zmiana(); }
  function dodajGotowy(id) {
    const z = { nazwa: wolnaNazwa(id), rodz: 't', tekst: '', got: id }; dodajZbior(z);
    return wczytajGotowy(id).then(() => { zmiana({ param: true }); });
  }
  function zmienTryb(t) {
    if (S.tryb === t) return;
    S.pam[S.tryb] = { kroki: S.kroki, wyb: S.wyb };
    S.tryb = t; const p = S.pam[t]; delete S.pam[t];
    S.kroki = p ? p.kroki : []; S.wyb = p ? p.wyb : -1;
    if (t === 'sql') { const tabs = S.zbiory.filter(z => z.rodz === 't'); if (!zb(S.sqlZ) && tabs.length) S.sqlZ = tabs[0].nazwa; const a = aktZb(); if (a.rodz === 't') S.sqlZ = a.nazwa; }
    S.porK = null; S.zakl = 'wynik'; zmiana();
  }

  function podepnij() {
    root.addEventListener('click', e => {
      const b = e.target.closest ? e.target.closest('button, li[data-i]') : null; if (!b || !root.contains(b)) return;
      const zamknij = () => document.querySelectorAll('.lab-m.otw').forEach(x => x.classList.remove('otw'));
      if (b.dataset.t) { zmienTryb(b.dataset.t); return; }
      if (b.dataset.zb !== undefined) { S.akt = +b.dataset.zb; S.bladNazwy = ''; const n = aktZb().nazwa;
        if (S.tryb === 'sql') { if (aktZb().rodz === 't' && !S.kroki.length) S.sqlZ = n; }
        else { let w = -1; S.kroki.forEach((k, i) => { if (k.cel === n) w = i; }); S.wyb = w; S.porK = null; if (S.zakl === 'por') S.zakl = 'wynik'; }
        zmiana(); return; }
      if (b.dataset.nowy) { zamknij(); const r = b.dataset.nowy;
        if (r === 'para') { S.zbiory.push({ nazwa: wolnaNazwa('klienci'), rodz: 't', tekst: PRZ_KLIENCI, got: null }); dodajZbior({ nazwa: wolnaNazwa('zamowienia'), rodz: 't', tekst: PRZ_ZAMOWIENIA, got: null }); return; }
        dodajZbior({ nazwa: wolnaNazwa(r === 't' ? 'tabela' : r === 'l' ? 'lista' : (zb('a') ? 'b' : 'a')), rodz: r, tekst: r === 't' ? PRZ_T2 : r === 'l' ? PRZ_LISTA : (S.zbiory.some(z => z.rodz === 'n') ? '10, 20, 30' : PRZ_NP), got: null }); return; }
      if (b.dataset.got) { zamknij(); dodajGotowy(b.dataset.got); return; }
      if (b.dataset.pz === 'usun-zb') { usunZbior(S.akt); return; }
      if (b.id === 'pz-przyklad') { const z = aktZb(); if (z.got) return; z.tekst = z.rodz === 't' ? (z.nazwa === 'df' || S.akt === 0 ? PRZ_CSV : PRZ_T2) : z.rodz === 'l' ? PRZ_LISTA : PRZ_NP; ['#pz-csv', '#pz-lista', '#pz-np'].forEach(s => { $(s).value = ''; }); zmiana(); return; }
      if (b.dataset.dodaj) { const op = b.dataset.dodaj; if (O[op].wkr) return; zamknij();
        const cel = S.tryb === 'sql' ? null : aktZb().nazwa, T = stanDoParametrow(S.kroki.length, cel);
        const k = nowyKrok(op, domPar(op, T, cel), [], cel); poDodaniu(k, T); S.kroki.push(k); S.wyb = S.kroki.length - 1; S.porK = null; if (S.zakl === 'por') S.zakl = 'wynik'; zmiana(); return; }
      if (b.dataset.par) { const k = S.kroki[S.wyb], d = b.dataset.par; if (k.dod.has(d)) { k.dod.delete(d); k.p[d] = O[k.op].par.find(x => x.k === d).dom; } else { k.dod.add(d); if (k.p[d] === undefined) Object.assign(k.p, { [d]: domPar(k.op, stanDoParametrow(S.wyb), k.cel)[d] }); } zmiana(); return; }
      if (b.dataset.por || b.dataset.por2) { const d = b.dataset.por || b.dataset.por2; zamknij();
        if (b.dataset.por2 && S.porK === d && S.zakl === 'por' && b.classList.contains('porbtn')) { S.zakl = 'wynik'; } else { S.porK = d; S.zakl = 'por'; }
        rysujParam(); rysujWynik(); liczPor(); return; }
      if (b.dataset.del !== undefined) { e.stopPropagation(); S.kroki.splice(+b.dataset.del, 1); S.wyb = Math.min(S.wyb, S.kroki.length - 1); S.porK = null; if (S.zakl === 'por') S.zakl = 'wynik'; zmiana(); return; }
      if (b.dataset.zakl) { if (b.disabled) return; S.zakl = b.dataset.zakl; rysujParam(); rysujWynik(); if (S.zakl === 'por') liczPor(); return; }
      if (b.dataset.pz === 'wszystkie') { S.wszystkie = !S.wszystkie; rysujWynik(); return; }
      if (b.dataset.pz === 'przed') { S.przed = !S.przed; rysujWynik(); return; }
      if (b.dataset.pz === 'uwagi') { S.uwagi = !S.uwagi; rysujWynik(); return; }
      if (b.dataset.pz === 'pd') { S.pdPokaz = !S.pdPokaz; rysujWynik(); return; }
      if (b.dataset.pz === 'kopiuj') { kopiuj(b, S.reczny ? (($('#pz-edytor') || {}).value || '') : kodCalosci(plan(), false)); return; }
      if (b.dataset.pz === 'edytuj') { S.reczny = true; S.kodReczny = kodCalosci(plan(), false); S.wynikReczny = null; rysujWynik(); return; }
      if (b.dataset.pz === 'wroc') { S.reczny = false; S.wynikReczny = null; rysujWynik(); return; }
      if (b.dataset.pz === 'uruchom') { S.kodReczny = ($('#pz-edytor') || {}).value || ''; S.wynikReczny = { czeka: true }; rysujWynik();
        uruchomPy(PY_HELP + '\n_lab_wolny(' + Q(S.kodReczny) + ')').then(r => { S.wynikReczny = r; }, err => { S.wynikReczny = { wydruk: '', blad: { typ: _L('Błąd', 'Error'), msg: String(err && err.message || err) } }; }).then(() => { if (S.reczny) rysujWynik(); }); return; }
      if (b.dataset.pz === 'ml') { const T = tabelaDoML(); if (!T || !window.LabWarsztatML) return;
        window.LabWarsztatML.wczytajTabele(T, S.tryb === 'sql' ? _L('wynik zapytania SQL', 'SQL query result') : aktZb().nazwa + _L(' po ', ' after ') + S.kroki.filter(k => k.cel === aktZb().nazwa && k.on).length + _L(' krokach', ' steps'));
        if (window.otworzLaboratorium) window.otworzLaboratorium('ml'); return; }
      if (b.dataset.pz === 'kreator') { const T = koncowa(); if (!T || T.t === 'skalar') return;
        if (window.kreatorWczytajCSV) window.kreatorWczytajCSV(csvZ(T), _L('Piaskownica — wynik kroków', 'Sandbox — result of the steps'));
        if (window.otworzLaboratorium) window.otworzLaboratorium('kreator'); return; }
      if (b.tagName === 'LI' && b.dataset.i !== undefined) { if (e.target.dataset && e.target.dataset.on !== undefined) return; S.wyb = +b.dataset.i; S.porK = null; if (S.zakl === 'por') S.zakl = 'wynik'; S.przed = false; S.wszystkie = false; S.uwagi = false;
        const k = S.kroki[S.wyb], j = k && k.cel ? S.zbiory.findIndex(z => z.nazwa === k.cel) : -1; if (j >= 0) S.akt = j; rysujWszystko(); liczPor(); }
    });
    root.addEventListener('change', e => {
      const n = e.target;
      if (n.dataset.on !== undefined) { S.kroki[+n.dataset.on].on = n.checked; zmiana(); return; }
      if (n.id === 'pz-nazwa') { zmienNazwe(S.akt, n.value); return; }
      if (n.id === 'pz-sqlz-sel') { S.sqlZ = n.value; zmiana(); return; }
      if (n.dataset.cel) { const k = S.kroki[S.wyb]; k.cel = n.value; const j = S.zbiory.findIndex(z => z.nazwa === k.cel); if (j >= 0) S.akt = j; zmiana(); return; }
      if (n.dataset.pk && n.tagName === 'SELECT') { const k = S.kroki[S.wyb]; k.p[n.dataset.pk] = n.value; if (O[k.op].zmiana) O[k.op].zmiana(k, n.dataset.pk, stanDoParametrow(S.wyb)); zmiana(); }
    });
    root.addEventListener('input', e => {
      const n = e.target, z = aktZb();
      if (n.id === 'pz-csv' || n.id === 'pz-lista' || n.id === 'pz-np') { z.tekst = n.value; zmiana({ ms: 400, param: true }); return; }
      if (n.id === 'pz-nazwa') { const b = bladNazwy(n.value.trim(), S.akt); const el = root.querySelector('#pz-zb-pasek .pz-zle'); if (b) { if (el) el.textContent = b; else n.insertAdjacentHTML('afterend', '<span class="pz-zle">' + esc(b) + '</span>'); } else if (el) el.remove(); return; }
      if (n.id === 'pz-edytor') { S.kodReczny = n.value; return; }
      if (n.dataset.pk && n.tagName === 'INPUT') { S.kroki[S.wyb].p[n.dataset.pk] = n.value; zmiana({ ms: 400, param: false }); }   // bez przerysowania pola, w którym piszesz
    });
    root.addEventListener('keydown', e => { if (e.target.id === 'pz-nazwa' && e.key === 'Enter') { e.preventDefault(); e.target.blur(); } });
    root.addEventListener('click', e => { const u = e.target.closest && e.target.closest('[data-usp]'); if (!u) return; e.preventDefault(); const k = S.kroki[S.wyb], d = u.dataset.usp; k.dod.delete(d); k.p[d] = O[k.op].par.find(x => x.k === d).dom; zmiana(); }, true);
  }
})();
