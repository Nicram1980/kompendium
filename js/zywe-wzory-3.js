// ŻYWE WZORY — partia v93 (24.10): walidacja danych w czasie (KFold vs TimeSeriesSplit) i SVM (margines, wektory nośne, C, jądro).
// Ten sam silnik (js/zywe-wzory.js) i format co js/zywe-wzory-2.js: MODEL (policz + rysunki) + SPEC (teksty, kod, wzór).
// Liczby w „Bibliotece” i „czystym Pythonie” sprawdzane w venv (numpy 1.26.4, scikit-learn 1.4.2) dla siatki ustawień.
(function () {
  'use strict';
  const LK = window.LAB_KOLORY;
  const Z = window.ZyweWzory; if (!Z || !Z.pom) return;
  const { el, pl, py, K } = Z.pom;
  const R = String.raw, M = Z.MODELE, REJ = window.ZYWE_WZORY = window.ZYWE_WZORY || {};
  // EN (runda 11): napisy w rysunkach i w policz → _T (data/en/ui-zywe-wzory.js); _F = szablon z {0}, {1}…; EN = kropka itp. Po polsku bez zmian.
  const _T = Z.pom._T || (s => s), _F = (wzor, ...a) => _T(wzor).replace(/\{(\d)\}/g, (m, i) => a[+i]), EN = !!(window.JEZYK && window.JEZYK.en);
  const dodaj = (id, model, mdl, spec) => { M[model] = mdl; REJ[id] = Object.assign({ model }, spec); };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lista = a => '[' + a.join(', ') + ']';
  const odm = (n, a1, a2, a5) => n + ' ' + (n === 1 ? a1 : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? a2 : a5));

  // ════════════════════ 1. WALIDACJA DANYCH W CZASIE: KFold vs TimeSeriesSplit (24 miesiące sprzedaży) ════════════════════
  const WC_N = 24;
  const WC_SZUM = [3, -4, 2, -2, -2, -1, -3, -1, -3, 4, 1, -1, -1, -3, -4, -2, 2, -1, 4, -1, 0, 3, 2, -2];
  // tak tasuje KFold(shuffle=True, random_state=0) indeksy 0…23 (np.random.RandomState(0).shuffle)
  const WC_PERM = [11, 10, 22, 14, 20, 1, 13, 23, 16, 8, 6, 17, 4, 2, 5, 18, 9, 7, 19, 3, 0, 21, 15, 12];
  function wcPodzialy(sch, k, gap) {
    const n = WC_N, idx = [...Array(n).keys()], F = [];
    if (sch === 'tss') {
      const t = Math.floor(n / (k + 1));
      for (let s = n - k * t; s < n; s += t) F.push({ tr: idx.filter(i => i < s - gap), te: idx.filter(i => i >= s && i < s + t) });
    } else {
      const kol = sch === 'kfold_tas' ? WC_PERM : idx, roz = idx.map((_, j) => j).slice(0, k).map(j => Math.floor(n / k) + (j < n % k ? 1 : 0));
      let a = 0;
      roz.forEach(r => { const te = kol.slice(a, a + r).slice().sort((x, y) => x - y), s = new Set(te); F.push({ tr: idx.filter(i => !s.has(i)), te }); a += r; });
    }
    return F;
  }
  // KNeighborsRegressor(n_neighbors=2): średnia y dwóch najbliższych miesięcy treningu (remis odległości → wcześniejszy miesiąc)
  function wcKnn(tr, y, m) {
    const o = tr.slice().sort((a, b) => Math.abs(a - m) - Math.abs(b - m) || a - b).slice(0, 2);
    return { pred: (y[o[0]] + y[o[1]]) / 2, sas: o };
  }
  function wcLicz(sch, k, gap, y) {
    return wcPodzialy(sch, k, gap).map(f => { const P = f.te.map(m => wcKnn(f.tr, y, m)), bl = f.te.map((m, i) => Math.abs(y[m] - P[i].pred));
      return Object.assign(f, { pred: P.map(p => p.pred), sas: P.map(p => p.sas), mae: bl.reduce((a, b) => a + b, 0) / bl.length, przysz: f.tr.some(i => i > Math.min(...f.te)) ? 1 : 0 }); });
  }
  const WC_NAZWY = { kfold_tas: 'KFold — potasowane', kfold: 'KFold — bez tasowania', tss: 'TimeSeriesSplit' };
  dodaj('metoda-ml-time-series-split', 'walidacja_czas', {
    start: () => ({ sch: 'kfold_tas', k: 4, gap: 0, T: 5, cz: 1 }),
    zmiana(st, p) { if (p === 'k' || p === 'sch') st.cz = clamp(+st.cz, 1, +st.k); },
    policz(st) {
      const k = +st.k, gap = st.sch === 'tss' ? +st.gap : 0, T = +st.T, y = WC_SZUM.map((s, m) => 100 + T * m + s);
      const F = wcLicz(st.sch, k, gap, y), cz = clamp(+st.cz, 1, k), f = F[cz - 1];
      const mae = F.reduce((a, b) => a + b.mae, 0) / F.length;
      const tss = wcLicz('tss', k, 0, y), mae_tss = tss.reduce((a, b) => a + b.mae, 0) / tss.length;
      const tas = wcLicz('kfold_tas', k, 0, y), mae_tas = tas.reduce((a, b) => a + b.mae, 0) / tas.length;
      const pod = st.sch === 'tss' ? 'TimeSeriesSplit(n_splits=' + k + (gap ? ', gap=' + gap : '') + ')' : st.sch === 'kfold' ? 'KFold(n_splits=' + k + ')' : 'KFold(n_splits=' + k + ', shuffle=True, random_state=0)';
      const pyl = F.map(x => "'" + py(x.mae, 2) + "'");
      // czysty Python: podziały liczone ręcznie (KFold z tasowaniem — kolejność skopiowana z sklearn)
      const kodPodzial = EN ? (st.sch === 'tss'
        ? 't = n // (k + 1)                       # size of the test part\nsplits = [(list(range(0, s - gap)), list(range(s, s + t))) for s in range(n - k * t, n, t)]  #@te'
        : (st.sch === 'kfold_tas' ? 'order = ' + lista(WC_PERM) + '   # this is how KFold(random_state=0) shuffles\n' : 'order = list(range(n))\n')
          + 'sizes = [n // k + (1 if j < n % k else 0) for j in range(k)]\nsplits, a = [], 0\nfor r in sizes:\n    te = sorted(order[a:a + r]); a += r  #@te\n    splits.append(([i for i in range(n) if i not in te], te))')
        : st.sch === 'tss'
        ? 't = n // (k + 1)                       # wielkość części testowej\npodzialy = [(list(range(0, s - gap)), list(range(s, s + t))) for s in range(n - k * t, n, t)]  #@te'
        : (st.sch === 'kfold_tas' ? 'kolejnosc = ' + lista(WC_PERM) + '   # tak tasuje KFold(random_state=0)\n' : 'kolejnosc = list(range(n))\n')
          + 'rozmiary = [n // k + (1 if j < n % k else 0) for j in range(k)]\npodzialy, a = [], 0\nfor r in rozmiary:\n    te = sorted(kolejnosc[a:a + r]); a += r  #@te\n    podzialy.append(([i for i in range(n) if i not in te], te))';
      return { sch: st.sch, k, gap, gap_ust: +st.gap, T, y, F, f, cz, mae, mae_tss, mae_tas, razy: mae_tas > 0 ? mae_tss / mae_tas : 0, pod, nazwa: _T(WC_NAZWY[st.sch]),
        tss: st.sch === 'tss' ? 1 : 0, tas: st.sch === 'kfold_tas' ? 1 : 0, przysz: F.some(x => x.przysz) ? 1 : 0, klasa: st.sch === 'tss' ? 'TimeSeriesSplit' : 'KFold',
        szum_txt: lista(WC_SZUM), bledy_txt: '[' + pyl.join(', ') + ']', f_tr: f.tr.length, f_te_txt: f.te.join(', '), f_mae: f.mae, f_naj: Math.max(...f.te), f_min: Math.min(...f.te),
        kod_podzial: kodPodzial, k_tr_min: Math.min(...F.map(x => x.tr.length)), k_tr_pl: EN ? (n => n + (n === 1 ? ' month' : ' months'))(Math.min(...F.map(x => x.tr.length))) : odm(Math.min(...F.map(x => x.tr.length)), 'miesiąc', 'miesiące', 'miesięcy'), bez_gap: st.sch !== 'tss' && +st.gap > 0 ? 1 : 0 };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560, H = 250 + w.k * 22 + 40; api.rozmiar(W, H);
        const L = mob ? 40 : 52, Rr = W - 14, T0 = 18, B = 210, ymin = 80, ymax = Math.max(140, 100 + 8 * 23 + 10);
        const sx = m => L + (m + 0.5) / WC_N * (Rr - L), sy = v => B - (v - ymin) / (ymax - ymin) * (B - T0);
        for (let v = 80; v <= ymax; v += 40) { svg.appendChild(el('line', { x1: L, x2: Rr, y1: sy(v), y2: sy(v), stroke: K.line, 'stroke-width': 0.6 })); svg.appendChild(el('text', { x: L - 6, y: sy(v) + 4, 'text-anchor': 'end', class: 'zw-tick' }, v)); }
        svg.appendChild(el('line', { x1: L, x2: Rr, y1: B, y2: B, stroke: K.muted }));
        for (let m = 0; m < WC_N; m += mob ? 4 : 2) svg.appendChild(el('text', { x: sx(m), y: B + 15, 'text-anchor': 'middle', class: 'zw-tick' }, m));
        svg.appendChild(el('text', { x: Rr, y: B + 30, 'text-anchor': 'end', class: 'zw-tick' }, _T('miesiąc')));
        svg.appendChild(el('text', { x: L + 4, y: T0 - 4, class: 'zw-tick' }, _F('sprzedaż — część {0} z {1}', w.cz, w.k)));
        const f = w.f, tr = new Set(f.tr), te = new Set(f.te);
        // błędy przewidywań (test): pionowe kreski od prognozy do prawdy
        f.te.forEach((m, i) => { svg.appendChild(el('line', { x1: sx(m), x2: sx(m), y1: sy(w.y[m]), y2: sy(f.pred[i]), stroke: K.rust, 'stroke-width': 2, 'data-cz': 'mae' }));
          svg.appendChild(el('circle', { cx: sx(m), cy: sy(f.pred[i]), r: 5, fill: K.paper, stroke: K.rust, 'stroke-width': 2, 'data-cz': 'knn' })); });
        w.y.forEach((v, m) => svg.appendChild(el('circle', { cx: sx(m), cy: sy(v), r: 5, fill: te.has(m) ? LK.pomaranczowy : tr.has(m) ? K.blue : K.line, stroke: K.paper, 'stroke-width': 1.5, 'data-cz': te.has(m) ? 'te' : 'tr' })));
        // tabela części: wiersz = jedna próba walidacji
        const G0 = B + 46, h = 20, cw = (Rr - L) / WC_N;
        w.F.forEach((x, j) => { const yy = G0 + j * (h + 2), trS = new Set(x.tr), teS = new Set(x.te);
          const g = el('g', { class: 'zw-ciagnij', tabindex: 0, role: 'button', 'aria-label': _F('pokaż część {0}', j + 1), 'data-fokus': 'wc' + j });
          g.appendChild(el('text', { x: L - 6, y: yy + 14, 'text-anchor': 'end', class: 'zw-tick' }, (j + 1) + '.'));
          for (let m = 0; m < WC_N; m++) g.appendChild(el('rect', { x: L + m * cw + 0.5, y: yy, width: cw - 1, height: h, rx: 2, fill: teS.has(m) ? LK.pomaranczowy : trS.has(m) ? K.blue : K.line, opacity: j + 1 === w.cz ? 1 : 0.45, 'data-cz': teS.has(m) ? 'te' : 'tr' }));
          if (j + 1 === w.cz) g.appendChild(el('rect', { x: L - 1, y: yy - 1, width: Rr - L + 2, height: h + 2, fill: 'none', stroke: K.ink, 'stroke-width': 1.5, rx: 3 }));
          api.przeciagaj(g, () => { st.cz = j + 1; });
          svg.appendChild(g); });
        svg.appendChild(el('text', { x: L, y: G0 + w.k * (h + 2) + 16, class: 'zw-tick' }, _T('niebieskie = trening · pomarańczowe = test · szare = nieużywane (kliknij wiersz)')));
      },
    },
  }, {
    takze: ['metoda-sklearn-narzedzia-leksykon-12', 'pojecie-walidacja-krzyzowa', 'pojecie-szereg-czasowy'],
    zajawka: '24 miesiące sprzedaży: KFold z tasowaniem vs TimeSeriesSplit — dlaczego przy danych w czasie test musi leżeć PÓŹNIEJ',
    lead: 'Sprzedaż rośnie z miesiąca na miesiąc. Chcesz sprawdzić, jak dobrze model przewiduje sprzedaż — walidacją krzyżową. Ale jest haczyk: jeśli test to miesiące wymieszane z treningowymi, model zagląda w przyszłość i wynik jest zbyt piękny. Zobacz, jak różne podziały oceniają ten sam model (k najbliższych sąsiadów, k = 2).',
    przewidz: { pytanie: 'Ten sam model, te same dane. Przy którym podziale średni błąd wyjdzie WIĘKSZY?', opcje: ['KFold z tasowaniem', 'TimeSeriesSplit', 'tak samo'], poprawna: 1, ustaw: { sch: 'tss', k: 4, cz: 4 },
      wyjasnienie: 'TimeSeriesSplit daje {{mae_tss|2}}, a potasowany KFold tylko {{mae_tas|2}} — {{razy|1}} razy mniej. Przy tasowaniu każdy miesiąc testowy ma sąsiadów z obu stron, więc model tylko „wpasowuje się” między znane punkty. TimeSeriesSplit każe przewidywać miesiące PO treningu — tak jak w prawdziwej prognozie.' },
    obraz_tytul: 'zmieniaj podział i trend; kliknij wiersz w tabeli części',
    obraz_opis: 'Wykres sprzedaży w 24 miesiącach z zaznaczonym treningiem i testem wybranej części oraz tabela wszystkich części walidacji',
    podpis: '<b class="k-niebieski">Niebieskie</b> kropki = miesiące treningu, <b class="k-pomaranczowy">pomarańczowe</b> = test, szare = nieużywane. Puste czerwone kółka = prognoza modelu (średnia 2 najbliższych miesięcy treningu), czerwone kreski = błąd. Pod wykresem: wszystkie części walidacji.',
    kontrolki: [
      { param: 'sch', typ: 'przelacznik', etykieta: 'podział:', opcje: [['KFold — potasowane', 'kfold_tas'], ['KFold — bez tasowania', 'kfold'], ['TimeSeriesSplit', 'tss']], wartosc: 'kfold_tas' },
      { param: 'k', typ: 'przelacznik', etykieta: 'n_splits:', opcje: [['3', 3], ['4', 4], ['6', 6]], wartosc: 4 },
      { param: 'gap', typ: 'przelacznik', etykieta: 'gap (tylko TimeSeriesSplit):', opcje: [['0', 0], ['2', 2]], wartosc: 0 },
      { param: 'T', typ: 'suwak', min: 0, max: 8, krok: 1, wartosc: 5, etykieta: 'trend (wzrost na miesiąc)' },
      { param: 'cz', typ: 'suwak', min: 1, max: 6, krok: 1, wartosc: 1, etykieta: 'pokaż część' },
    ],
    liczby: [
      { et: 'średni błąd (MAE)', w: '{{mae|2}}', pod: '{{nazwa}}', cz: 'mae' },
      { et: 'część {{cz}}: błąd', w: '{{f_mae|2}}', pod: 'test: miesiące {{f_te_txt}}', cz: 'te' },
      { et: 'TimeSeriesSplit', w: '{{mae_tss|2}}', pod: 'ten sam model, n_splits = {{k}}', cz: 'mae' },
      { et: 'KFold potasowany', w: '{{mae_tas|2}}', pod: 'zbyt optymistyczny', cz: 'mae' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'T', rowne: 0 }, kolor: 'mid', tekst: '<b>Bez trendu</b> (sprzedaż tylko waha się wokół 100) przeszłość i przyszłość wyglądają podobnie — podziały dają zbliżone błędy ({{mae_tas|2}} vs {{mae_tss|2}}). Kłopot z tasowaniem pojawia się, gdy dane zmieniają się w czasie.' },
        { gdy: { w: 'tas', rowne: 1 }, kolor: 'bad', tekst: '<b>Zbyt piękny wynik:</b> średni błąd {{mae|2}}. Miesiące testowe są wymieszane z treningowymi, więc model zna miesiąc przed i po — w prawdziwej prognozie tak nie będzie. Uczciwy wynik (TimeSeriesSplit): {{mae_tss|2}}.' },
        { gdy: { w: 'tss', rowne: 0 }, kolor: 'bad', tekst: '<b>Uczy się z przyszłości:</b> KFold bez tasowania w części 1. testuje NAJSTARSZE miesiące, a uczy się na późniejszych. Średni błąd {{mae|2}} ocenia „przewidywanie wstecz”, którego nikt nie potrzebuje.' },
        { gdy: { w: 'gap', od: 1 }, kolor: 'good', tekst: '<b>TimeSeriesSplit z przerwą:</b> między treningiem a testem pominięte {{gap}} miesiące — jak prognoza robiona z wyprzedzeniem. Błąd {{mae|2}} (bez przerwy {{mae_tss|2}}): im dalej w przyszłość, tym trudniej.' },
        { kolor: 'good', tekst: '<b>Uczciwie:</b> każdy test leży PO treningu, jak w prawdziwej prognozie. Średni błąd {{mae|2}} — wyższy niż przy tasowaniu ({{mae_tas|2}}), ale to jest prawdziwy obraz.' },
      ],
      akapity: [
        '<b>Sens.</b> Walidacja krzyżowa dzieli dane na części: model uczy się na części z nich, a sprawdza na pozostałych. Przy zwykłej tabeli kolejność wierszy nie ma znaczenia. Przy danych w czasie ma: model, który widział marzec i maj, łatwo „zgadnie” kwiecień — ale w prawdziwym życiu prognozujesz miesiące, których jeszcze nie było.',
        '<b>TimeSeriesSplit</b> robi to tak, jak wygląda prawdziwa praca: część 1 uczy się na pierwszych miesiącach i sprawdza kolejne, część 2 ma trening dłuższy o jeden kawałek itd. Trening zawsze kończy się PRZED testem. Najkrótszy trening ma tu {{k_tr_pl}}.',
        '<b>Model</b> to k najbliższych sąsiadów (k = 2): prognoza = średnia sprzedaży z 2 najbliższych miesięcy treningu. Taki model (jak drzewa i lasy) nie umie przedłużyć trendu — dlatego przy TimeSeriesSplit myli się coraz bardziej w kolejnych częściach, a przy tasowaniu tego nie widać.',
        '<b>gap</b> pomija kilka wierszy między treningiem a testem — gdy prognozę robisz z wyprzedzeniem (np. dane z ostatniego miesiąca nie są jeszcze gotowe). W KFold tego parametru nie ma.',
      ],
    },
    biblioteka: {
      intro: 'W scikit-learn podział podajesz do <code>cross_val_score</code> przez <code>cv=</code>:',
      kod: R`import numpy as np
from sklearn.model_selection import {{klasa}}, cross_val_score
from sklearn.neighbors import KNeighborsRegressor

miesiac = np.arange(24).reshape(-1, 1)
sprzedaz = 100 + {{T}} * miesiac.ravel() + np.array({{szum_txt}})  #@tr
podzial = {{pod}}  #@te
bledy = -cross_val_score(KNeighborsRegressor(n_neighbors=2), miesiac, sprzedaz,
                         cv=podzial, scoring="neg_mean_absolute_error")  #@knn
print([f"{b:.2f}" for b in bledy])  #@mae
#> {{bledy_txt}}
print(f"średnio {bledy.mean():.2f}")  #@mae
#> średnio {{mae|2}}`,
      opis: 'Wiersze muszą być posortowane po czasie (<code>df.sort_values("data")</code>). Te same podziały działają w <code>GridSearchCV(…, cv=TimeSeriesSplit(5))</code>. Przy podziale na trening i test: <code>train_test_split(X, y, shuffle=False)</code> — test to ostatnie wiersze. Minus przed <code>cross_val_score</code>: sklearn zwraca błędy ze znakiem „−” (większy = lepszy).',
    },
    wzor: {
      intro: 'TimeSeriesSplit przy n wierszach i k częściach: test ma t = n // (k + 1) wierszy, a kolejne testy zaczynają się w n − k·t, n − (k − 1)·t, …; trening to wszystko przed testem (minus gap).',
      tex: [R`t = \left\lfloor \frac{n}{k+1} \right\rfloor \qquad \cz{te}{\text{test}_j} = [\,s_j,\; s_j + t\,) \qquad \cz{tr}{\text{trening}_j} = [\,0,\; s_j - \text{gap}\,) \qquad \cz{mae}{\text{MAE}} = \frac{1}{m}\sum_{i=1}^{m} |y_i - \cz{knn}{\hat y_i}|`,
        R`n = 24,\; k = {{k}}:\quad \text{MAE} = {{mae|2}}`],
      legenda: [['tr', R`\text{trening}`, 'miesiące, na których model się uczy (niebieskie)'], ['te', R`\text{test}`, 'miesiące do sprawdzenia (pomarańczowe)'], ['knn', R`\hat y`, 'prognoza: średnia 2 najbliższych miesięcy treningu'], ['mae', R`\text{MAE}`, 'średni błąd bezwzględny']],
      python: R`n, k, gap = 24, {{k}}, {{gap}}
szum = {{szum_txt}}
y = [100 + {{T}} * m + szum[m] for m in range(n)]  #@tr
{{kod_podzial}}
bledy = []
for trening, test in podzialy:
    suma = 0
    for m in test:
        sasiedzi = sorted(trening, key=lambda i: (abs(i - m), i))[:2]   # 2 najbliższe miesiące  #@knn
        prognoza = (y[sasiedzi[0]] + y[sasiedzi[1]]) / 2
        suma += abs(y[m] - prognoza)  #@mae
    bledy.append(suma / len(test))
print([f"{b:.2f}" for b in bledy], f"{sum(bledy) / len(bledy):.2f}")
#> {{bledy_txt}} {{mae|2}}`,
    },
    wynika: {
      strefy: [
        { kolor: 'bad', gdy: { w: 'tas', rowne: 1 }, html: '<b>Tasowanie przy danych w czasie</b> zawyża wynik — model „zna” sąsiednie dni. Taki wynik nie przetrwa wdrożenia.' },
        { kolor: 'mid', gdy: { lub: [{ w: 'sch', rowne: 'kfold' }, { w: 'T', rowne: 0 }] }, html: '<b>KFold bez tasowania</b> albo dane bez trendu — mniej złudne, ale nadal część testów leży PRZED treningiem.' },
        { kolor: 'good', gdy: { w: 'tss', rowne: 1 }, html: '<b>TimeSeriesSplit</b> — test zawsze po treningu: wynik bliski temu, co zobaczysz w prawdziwej prognozie.' },
      ],
      praktyka: '<b>W praktyce DA/ML:</b> prognoza sprzedaży, popytu, ruchu na stronie, cen — wszędzie, gdzie wiersze to kolejne dni czy miesiące: <code>cv=TimeSeriesSplit(n_splits=5)</code> w <code>cross_val_score</code> i <code>GridSearchCV</code>, a ostateczny test na NAJNOWSZYCH danych (<code>shuffle=False</code>). Cechy z przeszłości (np. sprzedaż sprzed tygodnia, <code>df["y"].shift(7)</code>) licz tak, żeby nie sięgały w przyszłość — to też wyciek.',
    },
    zadania: [
      { tresc: '<b>A.</b> Ustaw podział, przy którym ŻADNA część nie uczy się na miesiącach późniejszych niż jej test, a test leży co najmniej 2 miesiące po treningu.', warunek: [{ w: 'tss', rowne: 1 }, { w: 'gap', od: 2 }], stan: '{{nazwa}} · gap {{gap}}', ok: 'TimeSeriesSplit z gap = 2: prognoza z wyprzedzeniem, bez zaglądania w przyszłość.', podpowiedz: 'Wybierz TimeSeriesSplit i gap = 2.' },
      { tresc: '<b>B.</b> Znajdź trend, przy którym potasowany KFold i TimeSeriesSplit (n_splits = 4) dają prawie ten sam błąd (różnica mniejsza niż 1).', warunek: [{ w: 'k', rowne: 4 }, { w: 'T', do: 1 }], stan: 'trend {{T}} · KFold {{mae_tas|2}} · TSS {{mae_tss|2}}', ok: 'Bez trendu przeszłość i przyszłość są podobne — tasowanie nie oszukuje.', podpowiedz: 'Zmniejsz trend do zera.' },
      { tresc: '<b>C.</b> 24 miesiące, TimeSeriesSplit(n_splits=5). Ile miesięcy ma każda część testowa?', odpowiedz: 4, tolerancja: 0, wyjasnienie: 't = 24 // (5 + 1) = 4. Testy: 4–7, 8–11, 12–15, 16–19, 20–23.', podpowiedz: 'n // (k + 1).' },
    ],
  });

  // ════════════════════ 2. SVM — margines, wektory nośne, C, jądro (14 punktów na kratce 0–10) ════════════════════
  const SV_X = [[1, 2], [2, 4], [3, 1], [3, 3], [1, 6], [4, 2], [2, 7], [7, 7], [6, 9], [8, 5], [9, 8], [7, 4], [5, 7], [9, 2]];
  const SV_Y = [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1];
  const SV_ODST = [8, 7];   // „odstający” punkt klasy 0 w środku klasy 1
  const kernelF = (kern, g) => kern === 'linear' ? (a, b) => a[0] * b[0] + a[1] * b[1] : (a, b) => Math.exp(-g * ((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2));
  // C-SVC: dual rozwiązywany jak w libsvm (para maksymalnie łamiąca warunki KKT, aktualizacja analityczna), dokładność 1e-12
  function svmFit(X, y01, C, Kf) {
    const n = X.length, y = y01.map(v => v ? 1 : -1), Q = X.map((a, i) => X.map((b, j) => y[i] * y[j] * Kf(a, b)));
    const a = new Array(n).fill(0), G = new Array(n).fill(-1);
    for (let it = 0; it < 100000; it++) {
      let Gm = -Infinity, Gm2 = -Infinity, i = -1, j = -1;
      for (let t = 0; t < n; t++) { if (y[t] === 1) { if (a[t] < C && -G[t] >= Gm) { Gm = -G[t]; i = t; } } else if (a[t] > 0 && G[t] >= Gm) { Gm = G[t]; i = t; } }
      for (let t = 0; t < n; t++) { if (y[t] === 1) { if (a[t] > 0 && G[t] >= Gm2) { Gm2 = G[t]; j = t; } } else if (a[t] < C && -G[t] >= Gm2) { Gm2 = -G[t]; j = t; } }
      if (i < 0 || j < 0 || Gm + Gm2 < 1e-12) break;
      const oi = a[i], oj = a[j];
      if (y[i] !== y[j]) {
        let q = Q[i][i] + Q[j][j] + 2 * Q[i][j]; if (q <= 0) q = 1e-12;
        const d = (-G[i] - G[j]) / q, diff = a[i] - a[j]; a[i] += d; a[j] += d;
        if (diff > 0) { if (a[j] < 0) { a[j] = 0; a[i] = diff; } } else if (a[i] < 0) { a[i] = 0; a[j] = -diff; }
        if (diff > 0) { if (a[i] > C) { a[i] = C; a[j] = C - diff; } } else if (a[j] > C) { a[j] = C; a[i] = C + diff; }
      } else {
        let q = Q[i][i] + Q[j][j] - 2 * Q[i][j]; if (q <= 0) q = 1e-12;
        const d = (G[i] - G[j]) / q, s = a[i] + a[j]; a[i] -= d; a[j] += d;
        if (s > C) { if (a[i] > C) { a[i] = C; a[j] = s - C; } } else if (a[j] < 0) { a[j] = 0; a[i] = s; }
        if (s > C) { if (a[j] > C) { a[j] = C; a[i] = s - C; } } else if (a[i] < 0) { a[i] = 0; a[j] = s; }
      }
      const di = a[i] - oi, dj = a[j] - oj;
      for (let t = 0; t < n; t++) G[t] += Q[t][i] * di + Q[t][j] * dj;
    }
    let ub = Infinity, lb = -Infinity, sm = 0, nf = 0;
    for (let t = 0; t < n; t++) { const yG = y[t] * G[t], gora = a[t] >= C - 1e-12 * C, dol = a[t] <= 1e-12 * C;
      if (gora) { if (y[t] === -1) ub = Math.min(ub, yG); else lb = Math.max(lb, yG); } else if (dol) { if (y[t] === 1) ub = Math.min(ub, yG); else lb = Math.max(lb, yG); } else { nf++; sm += yG; } }
    const rho = nf ? sm / nf : (ub + lb) / 2;
    const f = x => X.reduce((s, xi, t) => s + (a[t] > 0 ? a[t] * y[t] * Kf(xi, x) : 0), 0) - rho;
    return { a, y, rho, f };
  }
  dodaj('metoda-ml-przeglad-algorytmow-2', 'svm2d', {
    start: () => ({ X: SV_X.map(p => p.slice()), kern: 'linear', C: 1, g: 0.2, odst: 0 }),
    akcje: { reset: st => { st.X = SV_X.map(p => p.slice()); } },
    policz(st) {
      const X = st.X.map(p => p.slice()).concat(+st.odst ? [SV_ODST.slice()] : []), y = SV_Y.concat(+st.odst ? [0] : []), n = X.length;
      const C = +st.C, g = +st.g, kern = st.kern, Kf = kernelF(kern, g), m = svmFit(X, y, C, Kf);
      const prog = 1e-8 * Math.max(1, C), sv = [...Array(n).keys()].filter(i => m.a[i] > prog);
      const svS = sv.slice().sort((i, j) => y[i] - y[j] || i - j), nsv = [0, 1].map(c => sv.filter(i => y[i] === c).length);
      const fx = X.map(x => m.f(x)), zle = X.map((x, i) => (fx[i] > 0 ? 1 : 0) !== y[i] ? 1 : 0), wpasie = X.map((x, i) => Math.abs(fx[i]) < 1 - 1e-9 ? 1 : 0);
      const f55 = m.f([5, 5]), w = kern === 'linear' ? [0, 1].map(d => X.reduce((s, x, t) => s + m.a[t] * m.y[t] * x[d], 0)) : null;
      const wn = w ? Math.hypot(w[0], w[1]) : 0, szer = w && wn > 0 ? 2 / wn : 0;
      const nag = sv.filter(i => m.a[i] >= C * (1 - 1e-9)).length;
      const lin = kern === 'linear';
      const szerNapis = EN ? 'margin width' : 'szerokość pasa';
      const linKod = lin ? '\nw, b = model.coef_[0], model.intercept_[0]\nprint(f"w = ({w[0]:.1f}, {w[1]:.1f}), b = {b:.1f}, ' + szerNapis + ' = {2 / np.linalg.norm(w):.1f}")  #@pas\n#> w = (' + py(w[0], 1) + ', ' + py(w[1], 1) + '), b = ' + py(-m.rho, 1) + ', ' + szerNapis + ' = ' + py(szer, 1) : '';
      const odmEN = (n, a1, a5) => n + ' ' + (n === 1 ? a1 : a5);
      return { X, y, n, C, g, kern, m, sv, nsv, fx, zle, wpasie, lin: lin ? 1 : 0, nsv_all: sv.length, nsv0: nsv[0], nsv1: nsv[1], nsv_pl: EN ? odmEN(sv.length, 'support vector', 'support vectors') : odm(sv.length, 'wektor nośny', 'wektory nośne', 'wektorów nośnych'), nzle: zle.reduce((a, b) => a + b, 0), nwpasie: wpasie.reduce((a, b) => a + b, 0), nzle_pl: EN ? odmEN(zle.reduce((a, b) => a + b, 0), 'point', 'points') : odm(zle.reduce((a, b) => a + b, 0), 'punkt', 'punkty', 'punktów'), nwpasie_pl: EN ? odmEN(wpasie.reduce((a, b) => a + b, 0), 'point', 'points') : odm(wpasie.reduce((a, b) => a + b, 0), 'punkt', 'punkty', 'punktów'), nag,
        f55, kl55: f55 > 0 ? 1 : 0, w, b: -m.rho, szer, odst: +st.odst,
        X_txt: lista(X.map(p => lista(p))), y_txt: lista(y), sv_txt: lista(svS), nsv_txt: lista(nsv), C_py: py(C), g_arg: lin ? '' : ', gamma=' + py(g), kern_txt: kern, lin_kod: linKod,
        gtex: lin ? R`K(x, x') = x \cdot x'` : R`K(x, x') = e^{-\gamma \lVert x - x' \rVert^2},\ \gamma = ` + py(g) };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560, S = Math.min(mob ? W - 20 : W * 0.62, 440), H = S + 10; api.rozmiar(W, H);
        const L = 26, T = 6, k = (S - 34) / 10, sx = v => L + v * k, sy = v => T + (10 - v) * k, ix = X => (X - L) / k, iy = Y => 10 - (Y - T) / k;
        // tło: znak f(x) (kolor klasy), pas |f| < 1 jaśniej
        const N = mob ? 30 : 44, d = 10 / N;
        for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) { const x = [(a + 0.5) * d, (b + 0.5) * d], v = w.m.f(x);
          svg.appendChild(el('rect', { x: sx(a * d), y: sy((b + 1) * d), width: k * d + 0.6, height: k * d + 0.6, fill: v > 0 ? LK.pomaranczowy : K.blue, opacity: Math.abs(v) < 1 ? 0.10 : 0.24, 'data-cz': Math.abs(v) < 1 ? 'pas' : 'f' })); }
        // granica f = 0 i brzegi pasa f = ±1 — „marching squares” po siatce
        const siatka = 60, dd = 10 / siatka, Fv = []; for (let a = 0; a <= siatka; a++) { Fv.push([]); for (let b = 0; b <= siatka; b++) Fv[a].push(w.m.f([a * dd, b * dd])); }
        const kontur = (poz, kol, szer, kreski, cz) => { const P = [];
          for (let a = 0; a < siatka; a++) for (let b = 0; b < siatka; b++) {
            const c = [[a, b], [a + 1, b], [a + 1, b + 1], [a, b + 1]], v = c.map(([i, j]) => Fv[i][j] - poz), pts = [];
            for (let e = 0; e < 4; e++) { const [i1, j1] = c[e], [i2, j2] = c[(e + 1) % 4], v1 = v[e], v2 = v[(e + 1) % 4];
              if ((v1 > 0) !== (v2 > 0)) { const t = v1 / (v1 - v2); pts.push([(i1 + t * (i2 - i1)) * dd, (j1 + t * (j2 - j1)) * dd]); } }
            if (pts.length >= 2) P.push('M' + sx(pts[0][0]).toFixed(1) + ' ' + sy(pts[0][1]).toFixed(1) + 'L' + sx(pts[1][0]).toFixed(1) + ' ' + sy(pts[1][1]).toFixed(1));
            if (pts.length === 4) P.push('M' + sx(pts[2][0]).toFixed(1) + ' ' + sy(pts[2][1]).toFixed(1) + 'L' + sx(pts[3][0]).toFixed(1) + ' ' + sy(pts[3][1]).toFixed(1)); }
          if (P.length) svg.appendChild(el('path', { d: P.join(''), fill: 'none', stroke: kol, 'stroke-width': szer, 'stroke-dasharray': kreski || '', 'stroke-linecap': 'round', 'data-cz': cz })); };
        kontur(1, K.ink, 1.4, '5 4', 'pas'); kontur(-1, K.ink, 1.4, '5 4', 'pas'); kontur(0, K.ink, 2.6, '', 'f');
        for (let v = 0; v <= 10; v += 2) { svg.appendChild(el('text', { x: sx(v), y: sy(0) + 14, 'text-anchor': 'middle', class: 'zw-tick' }, v)); svg.appendChild(el('text', { x: sx(0) - 6, y: sy(v) + 4, 'text-anchor': 'end', class: 'zw-tick' }, v)); }
        svg.appendChild(el('rect', { x: sx(0), y: sy(10), width: 10 * k, height: 10 * k, fill: 'none', stroke: K.muted }));
        // punkty: kolor = klasa; wektory nośne — gruba czarna obwódka; pomyłki — krzyżyk
        w.X.forEach((x, i) => { const svw = w.sv.includes(i), odst = w.odst && i === w.n - 1;
          const g = el('g', odst ? {} : { tabindex: 0, role: 'button', class: 'zw-ciagnij', 'data-fokus': 'sv' + i, 'aria-label': _F('punkt {0} ({1}, {2}), klasa {3}', i + 1, x[0], x[1], w.y[i]) + (svw ? _T(', wektor nośny') : '') });
          g.appendChild(el('circle', { cx: sx(x[0]), cy: sy(x[1]), r: svw ? 9 : 7, fill: w.y[i] ? LK.pomaranczowy : K.blue, stroke: svw ? K.ink : K.paper, 'stroke-width': svw ? 3 : 1.5, 'data-cz': svw ? 'sv' : 'x' }));
          if (w.zle[i]) g.appendChild(el('path', { d: 'M' + (sx(x[0]) - 4) + ' ' + (sy(x[1]) - 4) + 'L' + (sx(x[0]) + 4) + ' ' + (sy(x[1]) + 4) + 'M' + (sx(x[0]) + 4) + ' ' + (sy(x[1]) - 4) + 'L' + (sx(x[0]) - 4) + ' ' + (sy(x[1]) + 4), stroke: K.paper, 'stroke-width': 2.2 }));
          if (!odst) { api.przeciagaj(g, (Xp, Yp) => { st.X[i] = [clamp(Math.round(ix(Xp)), 0, 10), clamp(Math.round(iy(Yp)), 0, 10)]; });
            api.strzalki(g, (dx, dy) => { st.X[i] = [clamp(x[0] + dx, 0, 10), clamp(x[1] + dy, 0, 10)]; }, true); }
          svg.appendChild(g); });
        svg.appendChild(el('path', { d: 'M' + (sx(5) - 6) + ' ' + sy(5) + 'L' + (sx(5) + 6) + ' ' + sy(5) + 'M' + sx(5) + ' ' + (sy(5) - 6) + 'L' + sx(5) + ' ' + (sy(5) + 6), stroke: K.ink, 'stroke-width': 2, 'data-cz': 'f' }));
        // legenda z boku (desktop)
        if (!mob) { const x0 = S + 14; [['● klasa 0', K.blue], ['● klasa 1', LK.pomaranczowy], ['◯ gruba obwódka = wektor nośny', K.ink], ['— granica f(x) = 0', K.ink], ['- - brzegi pasa f(x) = ±1', K.ink], ['+ punkt (5, 5)', K.ink]].map(([t, kol]) => [_T(t), kol]).forEach(([t, kol], j) =>
          svg.appendChild(el('text', { x: x0, y: 24 + j * 20, class: 'zw-et', fill: kol }, t))); }
      },
    },
  }, {
    takze: ['pojecie-svm', 'metoda-ml-svm'],
    zajawka: '14 punktów na kratce: granica z najszerszym pasem, wektory nośne, kara C i jądro rbf (gamma)',
    lead: 'SVM szuka granicy między klasami, która zostawia JAK NAJSZERSZY pas bezpieczeństwa po obu stronach. Granicę wyznacza tylko kilka punktów leżących na brzegu pasa — to wektory nośne. Pozostałe punkty możesz przesuwać, ile chcesz: dopóki nie wejdą do pasa, granica się nie ruszy.',
    przewidz: { pytanie: 'Przesuwasz punkt, który leży DALEKO od granicy (nie jest wektorem nośnym). Co się stanie z granicą?', opcje: ['przesunie się', 'nic — granica stoi', 'zniknie pas'], poprawna: 1, ustaw: { kern: 'linear', C: 1 },
      wyjasnienie: 'Nic — granicę wyznaczają tylko wektory nośne (tu {{nsv_pl}} — punkty z grubą obwódką). Spróbuj przeciągnąć punkt (1, 2) albo (9, 8): granica stoi w miejscu, dopóki punkt nie wejdzie do pasa.' },
    obraz_tytul: 'przeciągaj punkty; zmieniaj C, jądro i gammę; dołóż punkt odstający',
    obraz_opis: 'Punkty dwóch klas na kratce, granica decyzyjna SVM, brzegi pasa i wyróżnione wektory nośne',
    podpis: 'Kolor tła = klasa, którą przewiduje model; jaśniejsze pole = wnętrze pasa (|f(x)| &lt; 1). <b>Ciągła linia</b> = granica f(x) = 0, <b>przerywane</b> = brzegi pasa f(x) = ±1. Punkty z <b>grubą czarną obwódką</b> = wektory nośne; biały krzyżyk = punkt po złej stronie granicy.',
    kontrolki: [
      { param: 'kern', typ: 'przelacznik', etykieta: 'kernel:', opcje: [['linear', 'linear'], ['rbf', 'rbf']], wartosc: 'linear' },
      { param: 'C', typ: 'przelacznik', etykieta: 'C:', opcje: [['0,01', 0.01], ['0,1', 0.1], ['1', 1], ['10', 10], ['1000', 1000]], wartosc: 1 },
      { param: 'g', typ: 'przelacznik', etykieta: 'gamma (rbf):', opcje: [['0,05', 0.05], ['0,2', 0.2], ['1', 1], ['5', 5]], wartosc: 0.2 },
      { param: 'odst', typ: 'pole', wartosc: 0, etykieta: 'dołóż odstający punkt klasy 0 w (8, 7)' },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ punkty' },
    ],
    liczby: [
      { et: 'wektory nośne', w: '{{nsv_all}}', pod: 'klasa 0: {{nsv0}} · klasa 1: {{nsv1}}', cz: 'sv' },
      { et: 'szerokość pasa', w: '{{szer_txt}}', pod: '2 / ‖w‖ (jądro liniowe)', cz: 'pas' },
      { et: 'punkty w pasie / po złej stronie', w: '{{nwpasie}} / {{nzle}}', pod: 'tolerowane dzięki C', cz: 'pas' },
      { et: 'f(5, 5)', w: '{{f55|2}}', pod: '→ klasa {{kl55}}', cz: 'f' },
    ],
    slowa: {
      ocena: [
        { gdy: [{ w: 'odst', rowne: 1 }, { w: 'C', od: 100 }, { w: 'lin', rowne: 0 }], kolor: 'bad', tekst: '<b>Duże C + rbf:</b> model za wszelką cenę dopasowuje punkt odstający — granica owija się wokół niego wyspą. Na nowych danych to zwykle błąd (przeuczenie).' },
        { gdy: [{ w: 'lin', rowne: 0 }, { w: 'g', od: 5 }], kolor: 'bad', tekst: '<b>Ogromna gamma:</b> każdy punkt ma maleńki zasięg — granica to „bańki” wokół punktów treningowych. Wszystko poza nimi model przypisuje mniej więcej losowo (przeuczenie).' },
        { gdy: { w: 'C', do: 0.05 }, kolor: 'mid', tekst: '<b>Bardzo małe C:</b> błędy prawie nic nie kosztują, więc pas jest bardzo szeroki i wpada w niego {{nwpasie_pl}} — aż {{nsv_pl}}. Model „ostrożny”, czasem za prosty.' },
        { gdy: { w: 'nzle', od: 1 }, kolor: 'mid', tekst: '<b>Miękki margines:</b> po złej stronie granicy: {{nzle_pl}} — przy C = {{C}} taniej jest je zignorować niż zwęzić pas. Zwiększ C, a model spróbuje go dopasować.' },
        { kolor: 'good', tekst: '<b>Granica z szerokim pasem:</b> wyznaczają ją {{nsv_pl}} (gruba obwódka). Przesuń dowolny inny punkt poza pasem — granica się nie ruszy.' },
      ],
      akapity: [
        '<b>Sens.</b> Między dwiema grupami punktów da się poprowadzić wiele granic. SVM wybiera tę, od której najbliższe punkty obu klas są jak najdalej — granicę z najszerszym „pasem bezpieczeństwa”. Dzięki temu nowe punkty, trochę inne niż treningowe, nadal trafiają na dobrą stronę.',
        '<b>Wektory nośne</b> to punkty na brzegu pasa (i w jego środku, gdy pas jest „miękki”). Tylko one mają wpływ na granicę — model zapamiętuje właśnie je (<code>support_vectors_</code>). Teraz jest ich {{nsv_all}} z {{n}}.',
        '<b>C</b> to kara za punkty w pasie albo po złej stronie. Małe C: „pas ma być szeroki, kilka błędów trudno” (gładka granica). Duże C: „żadnych błędów” (wąski pas, granica nagina się do pojedynczych punktów). Zaznacz punkt odstający i porównaj C = 0,1 z C = 1000.',
        '<b>Jądro rbf</b> pozwala granicy się wyginać: każdy punkt „promieniuje” wpływem na okolicę, a <b>gamma</b> mówi, jak daleko ten wpływ sięga. Mała gamma — szerokie wpływy, granica gładka; duża gamma — wpływ tylko tuż przy punkcie, granica owija pojedyncze punkty.',
      ],
    },
    biblioteka: {
      intro: 'W scikit-learn to <code>SVC</code>; wektory nośne i wartość f(x) odczytasz z modelu:',
      kod: R`import numpy as np
from sklearn.svm import SVC

X = np.array({{X_txt}})  #@x
y = np.array({{y_txt}})
model = SVC(kernel="{{kern_txt}}", C={{C_py}}{{g_arg}}).fit(X, y)  #@pas
print("wektory nośne (indeksy):", model.support_.tolist())  #@sv
#> wektory nośne (indeksy): {{sv_txt}}
print("ile w każdej klasie:", model.n_support_.tolist())  #@sv
#> ile w każdej klasie: {{nsv_txt}}
print(f"f(5, 5) = {model.decision_function([[5, 5]])[0]:.2f} → klasa {model.predict([[5, 5]])[0]}")  #@f
#> f(5, 5) = {{f55|2|py}} → klasa {{kl55}}{{lin_kod}}`,
      opis: 'SVC liczy z dokładnością <code>tol=0.001</code> — przy punktach mocno przemieszanych albo leżących dokładnie na brzegu pasa ostatnia cyfra (a nawet lista wektorów nośnych) może wyjść trochę inaczej niż na rysunku, który liczy dokładniej. Przed SVM skaluj cechy (<code>make_pipeline(StandardScaler(), SVC())</code>) — granica zależy od odległości. Szansę klasy da <code>SVC(probability=True)</code> (wolniej, liczona dodatkowo), w nowym sklearn <code>CalibratedClassifierCV(SVC(), ensemble=False)</code> — probability znika w 1.11. C i gammę dobiera się razem w <code>GridSearchCV</code> (np. C: 0,1…100, gamma: 0,01…1). Przy bardzo dużych danych: <code>LinearSVC</code>.',
    },
    wzor: {
      intro: 'SVM szuka wag tak, by pas był najszerszy, a kara za punkty w pasie (C · ξ) — najmniejsza. Decyzja to znak funkcji f(x), liczonej tylko z wektorów nośnych.',
      tex: [R`\min_{w, b}\ \tfrac12 \lVert w\rVert^2 + \cz{pas}{C}\sum_i \xi_i \quad\text{gdy}\quad y_i\,f(x_i) \ge 1 - \xi_i \qquad \cz{f}{f(x)} = \sum_{i \in \cz{sv}{SV}} \alpha_i\, y_i\, K(x_i, x) + b`,
        '{{gtex}}' + R`\qquad \text{szerokość pasa} = \frac{2}{\lVert w\rVert}`],
      legenda: [['sv', R`SV`, 'wektory nośne (gruba obwódka)'], ['pas', R`C`, 'kara za punkty w pasie / po złej stronie'], ['f', R`f(x)`, 'f > 0 → klasa 1, f < 0 → klasa 0; |f| < 1 — wnętrze pasa'], ['x', R`x_i`, 'punkty treningowe']],
      python: R`X = {{X_txt}}  #@x
y = {{y_txt}}
# do f(x) potrzebne są tylko wektory nośne: indeksy, współczynniki α·y i b — wzięte z modelu
from sklearn.svm import SVC
import math
m = SVC(kernel="{{kern_txt}}", C={{C_py}}{{g_arg}}).fit(X, y)
wsp, b = m.dual_coef_[0], m.intercept_[0]  #@sv
def K(a, c):
    {{k_py}}
def f(x):
    return sum(w * K(X[i], x) for w, i in zip(wsp, m.support_)) + b  #@f
print(f"{f([5, 5]):.2f}", 1 if f([5, 5]) > 0 else 0)
#> {{f55|2|py}} {{kl55}}`,
    },
    wynika: {
      strefy: [
        { kolor: 'mid', gdy: { w: 'C', do: 0.05 }, html: '<b>Małe C</b>: szeroki pas, wiele wektorów nośnych — model prosty, odporny na pojedyncze punkty; czasem za prosty.' },
        { kolor: 'good', gdy: { w: 'C', od: 0.05, do: 100 }, html: '<b>Średnie C</b>: pas szeroki, pojedyncze punkty odstające zignorowane — zwykle najlepiej na nowych danych.' },
        { kolor: 'bad', gdy: { w: 'C', od: 100 }, html: '<b>Duże C</b>: „żadnych błędów na treningu” — wąski pas, granica nagina się do szumu.' },
      ],
      praktyka: '<b>W praktyce ML:</b> <code>make_pipeline(StandardScaler(), SVC(kernel="rbf"))</code> + <code>GridSearchCV</code> po <code>C</code> i <code>gamma</code>. SVM dobrze działa przy średnich danych (setki–dziesiątki tysięcy wierszy) i wielu cechach (np. tekst). Przy milionach wierszy jest wolny — wtedy <code>LinearSVC</code> albo modele drzewiaste.',
    },
    zadania: [
      { tresc: '<b>A.</b> Jądro liniowe, C = 1: przeciągnij punkty tak, żeby wektorów nośnych były dokładnie 2.', warunek: [{ w: 'lin', rowne: 1 }, { w: 'C', rowne: 1 }, { w: 'nsv_all', rowne: 2 }, { w: 'odst', rowne: 0 }], stan: 'wektorów nośnych: {{nsv_all}}', ok: 'Dwa punkty (po jednym z każdej klasy) wystarczą, by wyznaczyć granicę z najszerszym pasem.', podpowiedz: 'Odsuń od granicy punkty, które leżą w pasie albo na jego brzegu, zostawiając po jednym najbliższym z każdej klasy.' },
      { tresc: '<b>B.</b> Zaznacz punkt odstający. Ustaw jądro i C tak, żeby model go dopasował (punkt odstający po dobrej stronie).', warunek: [{ w: 'odst', rowne: 1 }, { w: 'nzle', rowne: 0 }], stan: 'po złej stronie: {{nzle}} · kernel {{kern_txt}} · C = {{C}}', ok: 'Udało się — ale zobacz, jak pokrętna jest granica: na nowych danych to raczej szkodzi.', podpowiedz: 'Jądro rbf i duże C.' },
      { tresc: '<b>C.</b> Szerokość pasa liniowego SVM to 2 / ‖w‖. Ile wynosi, gdy w = (0,6; 0,8)?', odpowiedz: 2, tolerancja: 0.001, wyjasnienie: '‖w‖ = √(0,36 + 0,64) = 1, więc szerokość = 2 / 1 = 2.', podpowiedz: 'Najpierw długość w (Pitagoras).' },
    ],
  });
  // pola liczone po policz (szerokość tylko dla liniowego, jądro w czystym Pythonie)
  const _p = M.svm2d.policz;
  M.svm2d.policz = st => { const w = _p(st); w.szer_txt = w.lin ? pl(w.szer, 2) : '— (rbf)';
    w.k_py = w.lin ? 'return a[0] * c[0] + a[1] * c[1]' : 'return math.exp(-' + py(w.g) + ' * ((a[0] - c[0]) ** 2 + (a[1] - c[1]) ** 2))'; return w; };
})();
