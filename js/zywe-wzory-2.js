// ŻYWE WZORY — partia 3C (16.10): kolejne pojęcia na tym samym silniku (js/zywe-wzory.js).
// Każde pojęcie = MODEL (policz + rysunki, dopisany do ZyweWzory.MODELE) + SPEC (dopisany do window.ZYWE_WZORY,
// klucz = id hasła, `takze` = inne hasła z tym samym żywym wzorem). Format spec: opis w js/zywe-wzory-rejestr.js.
// Liczby w „Bibliotece” i „czystym Pythonie” są sprawdzane w venv (ten sam numpy/scipy/sklearn) dla siatki ustawień.
(function () {
  'use strict';
  const LK = window.LAB_KOLORY;   // wspólna paleta rysunków Laboratorium (js/lab-kolory.js)
  const Z = window.ZyweWzory; if (!Z || !Z.pom) return;
  const { el, pl, py, K, sum, mean, pysum, ibeta, tcdf, tppf, lgam } = Z.pom;
  const R = String.raw, M = Z.MODELE, REJ = window.ZYWE_WZORY = window.ZYWE_WZORY || {};
  // EN (runda 11): napisy w rysunkach i w policz → _T (data/en/ui-zywe-wzory.js); _F = szablon z {0}, {1}…; EN = kropka itp. Po polsku bez zmian.
  const _T = Z.pom._T || (s => s), _F = (wzor, ...a) => _T(wzor).replace(/\{(\d)\}/g, (m, i) => a[+i]), EN = !!(window.JEZYK && window.JEZYK.en);
  const dodaj = (id, model, mdl, spec) => { M[model] = mdl; REJ[id] = Object.assign({ model }, spec); };

  // ---------- wspólne: osie, liczby ----------
  function uklad(svg, api, o) {
    const W = api.W, mob = W < 520, L = o.L !== undefined ? o.L : (mob ? 38 : 50), Rr = W - (o.Rm || 14), T = o.T || 16, H = o.H, B = H - (o.Bm || 44);
    api.rozmiar(W, H);
    const sx = v => L + (v - o.xmin) / (o.xmax - o.xmin) * (Rr - L), sy = v => B - (v - o.ymin) / (o.ymax - o.ymin) * (B - T);
    const ix = p => o.xmin + (p - L) / (Rr - L) * (o.xmax - o.xmin), iy = p => o.ymin + (B - p) / (B - T) * (o.ymax - o.ymin);
    const kroki = (a, b, k) => { const w = []; const n = Math.round((b - a) / k); for (let i = 0; i <= n + 1e-9; i++) w.push(+(a + i * k).toFixed(10)); return w; };
    if (o.yt) kroki(Math.ceil(o.ymin / o.yt) * o.yt, Math.floor(o.ymax / o.yt) * o.yt, o.yt).forEach(v => {
      svg.appendChild(el('line', { x1: L, x2: Rr, y1: sy(v), y2: sy(v), stroke: K.line, 'stroke-width': 0.6 }));
      svg.appendChild(el('text', { x: L - 6, y: sy(v) + 4, 'text-anchor': 'end', class: 'zw-tick' }, o.yfmt ? o.yfmt(v) : pl(v))); });
    if (o.xt) { const k = mob && o.xtMob ? o.xtMob : o.xt; kroki(Math.ceil(o.xmin / k) * k, Math.floor(o.xmax / k) * k, k).forEach(v =>
      svg.appendChild(el('text', { x: sx(v), y: B + 17, 'text-anchor': 'middle', class: 'zw-tick' }, o.xfmt ? o.xfmt(v) : pl(v)))); }
    svg.appendChild(el('line', { x1: L, x2: Rr, y1: B, y2: B, stroke: K.muted }));
    if (!o.bezY) svg.appendChild(el('line', { x1: L, x2: L, y1: T, y2: B, stroke: K.muted }));
    if (o.xl) svg.appendChild(el('text', { x: Rr, y: B + 36, 'text-anchor': 'end', class: 'zw-tick' }, o.xl));
    if (o.yl) svg.appendChild(el('text', { x: L + 6, y: T + 10, class: 'zw-tick' }, o.yl));
    return { sx, sy, ix, iy, L, R: Rr, T, B, W, H, mob };
  }
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  // percentyl jak np.percentile (metoda „linear”, z tym samym _lerp co NumPy)
  function percentyl(s, q) {
    const poz = (s.length - 1) * q / 100, i = Math.floor(poz), t = poz - i, a = s[i], b = s[Math.min(i + 1, s.length - 1)], d = b - a;
    return t >= 0.5 ? b - d * (1 - t) : a + d * t;
  }
  // rozkład normalny: Φ(x) szeregiem (|x| < 3) i ułamkiem łańcuchowym erfc (ogony) — dokładność ~1e-15
  function erfc(x) {
    if (x < 0) return 2 - erfc(-x);
    if (x < 2.5) { let s = x, t = x, n = 0; const x2 = x * x; while (Math.abs(t) > 1e-17 * Math.abs(s) && n < 200) { n++; t *= x2 / (n + 0.5); s += t; } return 1 - 2 / Math.sqrt(Math.PI) * Math.exp(-x2) * s; }
    let f = x; for (let k = 120; k >= 1; k--) f = x + (k / 2) / f; return Math.exp(-x * x) / Math.sqrt(Math.PI) / f;
  }
  const Phi = z => 0.5 * erfc(-z / Math.SQRT2), PhiSf = z => 0.5 * erfc(z / Math.SQRT2);
  const npdf = (x, m, s) => Math.exp(-0.5 * ((x - m) / s) ** 2) / (s * Math.sqrt(2 * Math.PI));
  const nppf = q => { let lo = -40, hi = 40; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (Phi(m) < q) lo = m; else hi = m; } return (lo + hi) / 2; };
  const STAT2 = { percentyl, erfc, Phi, PhiSf, npdf, nppf };
  Z.STAT2 = STAT2;
  const lista = a => '[' + a.join(', ') + ']';
  // kropki na osi: te same wartości jedna nad drugą
  function stos(x) { const ile = {}; return x.map(v => { const k = String(v); ile[k] = (ile[k] || 0) + 1; return ile[k] - 1; }); }

  // ════════════════════ 1. ŚREDNIA vs MEDIANA (pensje w małej firmie) ════════════════════
  const SM_START = [3, 4, 4, 5, 5, 6, 7];
  dodaj('metoda-pd-median', 'srednia_mediana', {
    start: () => ({ x: SM_START.slice(), prezes: 0, P: 25 }),
    akcje: { reset: st => { st.x = SM_START.slice(); st.prezes = 0; } },
    policz(st) {
      const x = st.x.concat(+st.prezes ? [+st.P] : []), n = x.length, s = x.slice().sort((a, b) => a - b);
      const sr = sum(x) / n, med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2, diff = sr - med, ponizej = x.filter(v => v < sr).length;
      return { dane: x, n, s, sr, med, diff, diff_abs: Math.abs(diff), rel_proc: med ? diff / med * 100 : 0, rel_abs: med ? Math.abs(diff / med) : 0, ponizej, ponizej_proc: ponizej / n * 100,
        rozrzut: s[n - 1] - s[0], prezes: +st.prezes, P: +st.P, srodek_txt: n % 2 ? _F('środkowa ({0}. z {1})', (n + 1) / 2, n) : _F('średnia dwóch środkowych ({0}. i {1}. z {2})', n / 2, n / 2 + 1, n),
        sr_bez: sum(st.x) / st.x.length };
    },
    dodatek(st, w) {
      const n = w.n, sr = n % 2 ? [(n - 1) / 2] : [n / 2 - 1, n / 2];
      return '<div class="zw-sort" data-cz="sort"><span class="zw-sort-et">' + _T('posortowane:') + '</span>' + w.s.map((v, i) => '<span class="' + (sr.includes(i) ? 'zw-sr' : '') + '">' + pl(v) + '</span>').join('') + '</div>'
        + '<p class="zw-pasek-opis">' + _F('Mediana = {0} = <b>{1}</b>. Średnia = suma {2} ÷ {3} = <b>{4}</b>.', w.srodek_txt, pl(w.med, 2), pl(sum(w.dane)), n, pl(w.sr, 2)) + '</p>';
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const xmax = Math.max(20, Math.ceil((Math.max(...w.dane) + 2) / 10) * 10), mx = stos(w.dane).reduce((a, b) => Math.max(a, b), 0);
        const U = uklad(svg, api, { H: Math.max(200, 150 + mx * 22), xmin: 0, xmax, xt: xmax > 30 ? 10 : 2, xtMob: xmax > 30 ? 20 : 4, xl: _T('pensja (tys. zł)'), bezY: true, Bm: 60 });
        const Y = U.B, ss = stos(w.dane);
        // mediana: połowa ludzi po lewej, połowa po prawej
        svg.appendChild(el('rect', { x: U.L, y: U.T, width: Math.max(0, U.sx(w.med) - U.L), height: Y - U.T, fill: LK.a('niebieski', .06), 'data-cz': 'med' }));
        svg.appendChild(el('line', { x1: U.sx(w.med), x2: U.sx(w.med), y1: U.T + 14, y2: Y, stroke: K.blue, 'stroke-width': 2.5, 'stroke-dasharray': '6 4', 'data-cz': 'med' }));
        const lewo = U.sx(w.med) > U.sx(w.sr);
        svg.appendChild(el('text', { x: U.sx(w.med) + (lewo ? 6 : -6), y: U.T + 12, 'text-anchor': lewo ? 'start' : 'end', class: 'zw-et', fill: K.blue, 'data-cz': 'med' }, _F('mediana {0}', pl(w.med, 1))));
        // średnia: punkt równowagi (trójkąt pod osią)
        const xs = U.sx(w.sr);
        svg.appendChild(el('polygon', { points: xs + ',' + (Y + 3) + ' ' + (xs - 11) + ',' + (Y + 22) + ' ' + (xs + 11) + ',' + (Y + 22), fill: K.brass, stroke: K.brassD, 'data-cz': 'sr' }));
        svg.appendChild(el('text', { x: xs + (lewo ? -14 : 14), y: Y + 40, 'text-anchor': lewo ? 'end' : 'start', class: 'zw-et', fill: K.brassD, 'data-cz': 'sr' }, _F('średnia {0} (punkt równowagi)', pl(w.sr, 2))));
        w.dane.forEach((v, i) => {
          const prez = w.prezes && i === w.dane.length - 1, cy = Y - 12 - ss[i] * 22;
          const g = el('g', { tabindex: 0, role: 'slider', class: 'zw-ciagnij', 'data-fokus': 'p' + i, 'aria-label': (prez ? _T('prezes') : _F('pracownik {0}', i + 1)) + ': ' + _F('{0} tys. zł', v), 'aria-valuenow': v });
          g.appendChild(el('circle', { cx: U.sx(v), cy, r: prez ? 11 : 9, fill: prez ? K.rust : K.ink, stroke: K.paper, 'stroke-width': 2.5, 'data-cz': 'xi' }));
          if (prez) g.appendChild(el('text', { x: U.sx(v), y: cy - 16, 'text-anchor': 'middle', class: 'zw-et', fill: K.rust }, _T('prezes')));
          api.przeciagaj(g, sx => { const nv = Math.round(clamp(U.ix(sx), 1, prez ? 60 : 20)); if (prez) st.P = Math.max(8, nv); else st.x[i] = nv; });
          api.strzalki(g, d => { if (prez) st.P = clamp(st.P + d, 8, 60); else st.x[i] = clamp(st.x[i] + d, 1, 20); });
          svg.appendChild(g);
        });
      },
    },
  }, {
    takze: ['metoda-pd-median', 'metoda-pd-median', 'pojecie-mediana', 'metoda-pd-median', 'pojecie-srednia', 'pojecie-outlier'],
    zajawka: 'pensje w małej firmie i prezes: średnia to punkt równowagi, mediana to środek kolejki',
    lead: 'Siedmioro pracowników małej firmy zarabia od 3 do 7 tys. zł. „Przeciętna pensja” — ale którą liczbą ją opisać? Średnia to punkt, w którym huśtawka z ludźmi byłaby w równowadze. Mediana to osoba stojąca w środku kolejki ustawionej od najbiedniejszego do najbogatszego.',
    przewidz: { pytanie: 'Do firmy dochodzi prezes z pensją 60 tys. zł. Co zmieni się bardziej?', opcje: ['średnia', 'mediana', 'obie tak samo'], poprawna: 0, ustaw: { prezes: 1, P: 60 },
      wyjasnienie: 'Średnia skoczyła z 4,86 do <b>{{sr|2}}</b> tys. zł, a mediana prawie stoi: 5 → <b>{{med|1}}</b>. Teraz {{ponizej}} z {{n}} osób zarabia mniej niż „średnia”.' },
    obraz_tytul: 'przeciągaj pensje (kropki), dołóż prezesa',
    obraz_opis: 'Pensje na osi, mediana jako przerywana linia i średnia jako trójkąt — punkt równowagi',
    podpis: '<b class="k-czarny">Czarne kropki</b> = pensje pracowników (przeciągasz je myszką), <b class="k-czerwony">czerwona</b> (po zaznaczeniu „dołóż prezesa”) = prezes. <b class="k-zloty-ciemny">Złoty trójkąt</b> = średnia, punkt podparcia huśtawki: daleka kropka „przeważa” jak ciężki człowiek na końcu deski. <b class="k-niebieski">Niebieska linia</b> = mediana: tyle samo kropek po lewej co po prawej, niezależnie od tego, jak daleko są.',
    kontrolki: [
      { param: 'prezes', typ: 'pole', wartosc: 0, etykieta: 'dołóż prezesa' },
      { param: 'P', typ: 'suwak', min: 8, max: 60, krok: 1, wartosc: 25, etykieta: 'pensja prezesa', jednostka: ' tys.' },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ 3, 4, 4, 5, 5, 6, 7' },
    ],
    liczby: [
      { et: 'średnia x̄', w: '{{sr|2}}', pod: 'tys. zł', cz: 'sr' },
      { et: 'mediana', w: '{{med|2}}', pod: 'tys. zł', cz: 'med' },
      { et: 'średnia − mediana', w: '{{diff|2}}', pod: '{{rel_proc|0}}% mediany', cz: 'roz' },
      { et: 'mniej niż średnia zarabia', w: '{{ponizej}} z {{n}}', pod: '{{ponizej_proc|0}}% osób', cz: 'xi' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'rel_abs', do: 0.05 }, kolor: 'good', tekst: '<b>Średnia ≈ mediana</b> ({{sr|2}} i {{med|2}}). Pensje układają się mniej więcej symetrycznie — obie liczby mówią to samo, możesz podać średnią.' },
        { gdy: { w: 'rel_proc', od: 25 }, kolor: 'bad', tekst: '<b>Średnia oszukuje.</b> Jest o {{diff|2}} tys. zł ({{rel_proc|0}}%) wyżej niż mediana, bo ciągnie ją kilka dużych wartości. {{ponizej}} z {{n}} osób zarabia mniej niż „średnia” — typową pensję lepiej opisze mediana {{med|2}}.' },
        { gdy: { w: 'rel_proc', do: -25 }, kolor: 'bad', tekst: '<b>Średnia zaniżona.</b> Jest o {{diff_abs|2}} tys. zł niżej niż mediana, bo ciągnie ją w dół kilka bardzo małych wartości. Typowy przypadek lepiej opisze mediana {{med|2}}.' },
        { gdy: { w: 'diff', od: 0 }, kolor: 'mid', tekst: '<b>Lekki skos w prawo.</b> Średnia ({{sr|2}}) jest wyżej niż mediana ({{med|2}}) — kilka większych pensji podciąga ją w górę.' },
        { kolor: 'mid', tekst: '<b>Skos w lewo.</b> Średnia ({{sr|2}}) jest niżej niż mediana ({{med|2}}) — kilka bardzo małych wartości ciągnie ją w dół.' },
      ],
      akapity: [
        '<b>Sens.</b> Średnia dzieli <i>sumę</i> po równo: gdyby wszyscy oddali pensje do wspólnej puli i podzielili ją na {{n}} osób, każdy dostałby {{sr|2}} tys. zł. Mediana to pensja osoby ze środka kolejki ({{srodek_txt}}): połowa zarabia tyle albo mniej, połowa tyle albo więcej.',
        '<b>Dlaczego jedna duża wartość tak miesza w średniej?</b> Bo do sumy wchodzi cała jej wielkość. Dla mediany liczy się tylko <i>miejsce w kolejce</i>: prezes z 25 tys. i z 60 tys. stoi tak samo na końcu — mediana się nie rusza. Mówimy, że mediana jest <b>odporna</b> na wartości odstające.',
        '<b>Jak czytać.</b> Średnia wyraźnie wyżej niż mediana = rozkład „z długim prawym ogonem” (pensje, ceny mieszkań, sprzedaż gier, czas na stronie). Wtedy „przeciętny” człowiek zarabia raczej medianę niż średnią. Teraz różnica to {{diff|2}} tys. zł.',
        '<b>Wniosek.</b> Zawsze patrz na obie liczby. Gdy są blisko — dane są symetryczne. Gdy średnia ucieka — podawaj medianę (i sprawdź, kto ją ciągnie).',
      ],
    },
    biblioteka: {
      intro: 'W NumPy i pandas to dwie krótkie funkcje — liczby zmieniają się razem z kropkami:',
      kod: R`import numpy as np

pensje = [{{dane}}]  #@xi
print(f"średnia: {np.mean(pensje):.2f}")  #@sr
#> średnia: {{sr|2}}
print(f"mediana: {np.median(pensje):.2f}")  #@med
#> mediana: {{med|2}}
print("mniej niż średnia:", sum(p < np.mean(pensje) for p in pensje), "z", len(pensje))
#> mniej niż średnia: {{ponizej}} z {{n}}`,
      opis: 'W pandas to samo: <code>df["pensja"].mean()</code> i <code>df["pensja"].median()</code>; w <code>df.describe()</code> mediana to wiersz <code>50%</code> — porównaj go z <code>mean</code>.',
    },
    wzor: {
      tex: [R`\cz{sr}{\bar{x}} = \frac{1}{\cz{n}{n}}\sum_{i=1}^{n} \cz{xi}{x_i} \qquad \cz{med}{\text{mediana}} = \begin{cases} \cz{sort}{x_{((n+1)/2)}} & n \text{ nieparzyste} \\ \tfrac{1}{2}\left(\cz{sort}{x_{(n/2)} + x_{(n/2+1)}}\right) & n \text{ parzyste} \end{cases}`,
        R`\bar{x} = \frac{ {{sumtxt}} }{ {{n}} } = {{sr|2}} \qquad \text{mediana} = {{med|2}}`],
      legenda: [
        ['xi', 'x_i', 'pensja jednej osoby (kropka)'],
        ['n', 'n', 'liczba osób'],
        ['sr', R`\bar{x}`, 'średnia — punkt równowagi (trójkąt)'],
        ['sort', R`x_{(k)}`, 'k-ta wartość PO POSORTOWANIU (pasek „posortowane”)'],
        ['med', R`\text{mediana}`, 'wartość ze środka kolejki (niebieska linia)'],
      ],
      python: R`pensje = [{{dane}}]  #@xi
n = len(pensje)  #@n
srednia = sum(pensje) / n  #@sr
s = sorted(pensje)                        # kolejka od najmniejszej  #@sort
if n % 2 == 1:
    mediana = s[n // 2]                   # dokładnie środkowa  #@med
else:
    mediana = (s[n // 2 - 1] + s[n // 2]) / 2   # średnia dwóch środkowych  #@med
print(f"{srednia:.2f} {mediana:.2f}")
#> {{sr|2}} {{med|2}}`,
    },
    wynika: {
      strefy: [
        { kolor: 'good', gdy: { w: 'rel_abs', do: 0.05 }, html: '<b>Średnia ≈ mediana</b>: dane symetryczne. Podawaj średnią z odchyleniem standardowym.' },
        { kolor: 'mid', gdy: [{ w: 'rel_abs', od: 0.05 }, { w: 'rel_abs', do: 0.25 }], html: '<b>Różnica 5–25%</b>: wyraźny skos. Podaj obie liczby i obejrzyj histogram albo boxplot.' },
        { kolor: 'bad', gdy: { w: 'rel_abs', od: 0.25 }, html: '<b>Różnica &gt; 25%</b>: średnia nie opisuje typowego przypadku. Raportuj medianę i rozstęp międzykwartylowy (IQR), szukaj wartości odstających.' },
      ],
      praktyka: '<b>W praktyce DA:</b> pierwszy rzut oka na kolumnę to <code>df.describe()</code> — porównaj <code>mean</code> z <code>50%</code>. Braki w skośnej kolumnie uzupełnia się zwykle medianą (<code>fillna(df[k].median())</code>, <code>SimpleImputer(strategy="median")</code>), bo średnia byłaby zawyżona. <b>W ML</b> skośny cel (ceny, sprzedaż) często logarytmuje się przed uczeniem (<code>np.log1p</code>), żeby kilka ogromnych wartości nie rządziło modelem. Ciekawostka na później: średnia to liczba, która daje najmniejszy błąd kwadratowy (MSE), a mediana — najmniejszy błąd bezwzględny (MAE). <i>Dalej:</i> boxplot i IQR, odchylenie standardowe, rozkład normalny.',
    },
    zadania: [
      { tresc: '<b>A.</b> Dołóż prezesa i ustaw jego pensję tak, żeby średnia była o co najmniej 5 tys. zł większa od mediany.', warunek: [{ w: 'prezes', rowne: 1 }, { w: 'diff', od: 5 }], stan: 'średnia {{sr|2}} · mediana {{med|2}} · różnica {{diff|2}}', ok: 'Jeden człowiek przestawił średnią!', podpowiedz: 'Zaznacz „dołóż prezesa” i przesuń suwak jego pensji w prawo.' },
      { tresc: '<b>B.</b> Bez prezesa ustaw pensje tak, żeby średnia była DOKŁADNIE równa medianie, ale nie wszystkie pensje takie same.', warunek: [{ w: 'prezes', rowne: 0 }, { w: 'diff_abs', do: 1e-9 }, { w: 'rozrzut', od: 1 }], stan: 'średnia {{sr|2}} · mediana {{med|2}}', ok: 'Symetria = średnia i mediana razem.', podpowiedz: 'Ustaw kropki symetrycznie wokół środkowej, np. 3, 4, 5, 5, 5, 6, 7.' },
      { tresc: '<b>C.</b> Policz w głowie medianę liczb 2, 9, 4, 7.', odpowiedz: 5.5, tolerancja: 0.001, wyjasnienie: 'Po posortowaniu: 2, 4, 7, 9. Liczb jest 4 (parzyście), więc mediana to średnia dwóch środkowych: (4 + 7) ÷ 2 = 5,5. Średnia wynosi tu 22 ÷ 4 = 5,5 — przypadkiem tyle samo.', podpowiedz: 'Najpierw posortuj. Przy parzystej liczbie weź dwie środkowe.' },
    ],
  });
  // suma do wzoru (tekst „3 + 4 + …”)
  const _smp = M.srednia_mediana.policz; M.srednia_mediana.policz = st => { const w = _smp(st); w.sumtxt = w.dane.length <= 9 ? w.dane.join(' + ') : String(sum(w.dane)); return w; };

  // ════════════════════ 2. BOXPLOT I IQR (czas dostawy paczek) ════════════════════
  const BX_START = [2, 3, 3, 4, 4, 5, 5, 6, 7, 9, 18];
  dodaj('metoda-viz-plt-boxplot', 'boxplot', {
    start: () => ({ x: BX_START.slice(), whis: 1.5 }),
    akcje: { reset: st => { st.x = BX_START.slice(); st.whis = 1.5; } },
    policz(st) {
      const x = st.x.slice(), s = x.slice().sort((a, b) => a - b), n = s.length, k = +st.whis;
      const q1 = percentyl(s, 25), med = percentyl(s, 50), q3 = percentyl(s, 75), iqr = q3 - q1, dol = q1 - k * iqr, gora = q3 + k * iqr;
      const wew = s.filter(v => v >= dol && v <= gora), out = x.filter(v => v < dol || v > gora);
      const lewe = med - q1, prawe = q3 - med;
      return { dane: x, s, n, whis: k, q1, med, q3, iqr, dol, gora, lo_w: wew.length ? wew[0] : med, hi_w: wew.length ? wew[wew.length - 1] : med, out, n_out: out.length, out_txt: lista(out),
        out_pl: out.length ? out.map(v => pl(v)).join(', ') : _T('brak'), ramie: k * iqr, skos: prawe > lewe * 1.5 + 1e-9 ? _T('prawa połowa pudełka dłuższa — dane rozciągnięte w górę') : (lewe > prawe * 1.5 + 1e-9 ? _T('lewa połowa pudełka dłuższa — dane rozciągnięte w dół') : _T('mediana mniej więcej w środku pudełka — rozkład w miarę symetryczny')),
        poz1: (n - 1) * 0.25 + 1, poz3: (n - 1) * 0.75 + 1, pozm: (n + 1) / 2, domyslne: x.join() === BX_START.join() ? 1 : 0 };
    },
    dodatek(st, w) {
      return '<div class="zw-sort" data-cz="q"><span class="zw-sort-et">' + _T('posortowane:') + '</span>' + w.s.map((v, i) => { const c = Math.abs(i + 1 - w.poz1) < 1 || Math.abs(i + 1 - w.poz3) < 1 ? 'zw-q' : (Math.abs(i + 1 - w.pozm) < 1 ? 'zw-sr' : ''); return '<span class="' + c + (v < w.dol || v > w.gora ? ' zw-out' : '') + '">' + pl(v) + '</span>'; }).join('') + '</div>'
        + '<p class="zw-pasek-opis">' + _F('Q1 leży na pozycji {0} (¼ drogi), mediana na {1}, Q3 na {2} (¾ drogi); „pół pozycji” = średnia dwóch sąsiadów. Czerwone = poza granicami {3} … {4}.', pl(w.poz1, 1), pl(w.pozm), pl(w.poz3, 1), pl(w.dol, 2), pl(w.gora, 2)) + '</p>';
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const ss = stos(w.dane), mx = ss.reduce((a, b) => Math.max(a, b), 0);
        const U = uklad(svg, api, { H: 250 + mx * 16, xmin: Math.max(-14, Math.min(-2, Math.floor(w.dol / 2) * 2 - 2)), xmax: 32, xt: 2, xtMob: 4, xl: _T('czas dostawy (dni)'), bezY: true, Bm: 46 });
        const Y = U.B, yb = U.T + 46, hb = 46;   // pudełko
        const clip = 'zwbx' + Math.random().toString(36).slice(2, 7), cp = el('clipPath', { id: clip }); cp.appendChild(el('rect', { x: U.L, y: 0, width: U.R - U.L, height: U.H })); svg.appendChild(cp);
        const g0 = el('g', { 'clip-path': 'url(#' + clip + ')' }); svg.appendChild(g0);
        // granice (płoty) i ramiona k·IQR
        [w.dol, w.gora].forEach(v => g0.appendChild(el('line', { x1: U.sx(v), x2: U.sx(v), y1: U.T + 14, y2: Y, stroke: K.rust, 'stroke-width': 1.5, 'stroke-dasharray': '4 4', 'data-cz': 'gr' })));
        g0.appendChild(el('text', { x: U.sx(w.gora) + 4, y: U.T + 12, class: 'zw-tick', fill: K.rust, 'data-cz': 'gr' }, 'Q3 + ' + pl(w.whis) + '·IQR = ' + pl(w.gora, 2)));
        g0.appendChild(el('text', { x: U.sx(w.dol) - 4, y: U.T + 12, 'text-anchor': 'end', class: 'zw-tick', fill: K.rust, 'data-cz': 'gr' }, pl(w.dol, 2)));
        // wąsy
        const ym = yb + hb / 2;
        [[w.lo_w, w.q1], [w.q3, w.hi_w]].forEach(([a, b]) => { g0.appendChild(el('line', { x1: U.sx(a), x2: U.sx(b), y1: ym, y2: ym, stroke: K.ink, 'stroke-width': 2, 'data-cz': 'wasy' })); });
        [w.lo_w, w.hi_w].forEach(v => g0.appendChild(el('line', { x1: U.sx(v), x2: U.sx(v), y1: ym - 12, y2: ym + 12, stroke: K.ink, 'stroke-width': 2, 'data-cz': 'wasy' })));
        g0.appendChild(el('rect', { x: U.sx(w.q1), y: yb, width: Math.max(1, U.sx(w.q3) - U.sx(w.q1)), height: hb, fill: LK.a('zloty', .28), stroke: K.brassD, 'stroke-width': 2, 'data-cz': 'iqr q' }));
        g0.appendChild(el('line', { x1: U.sx(w.med), x2: U.sx(w.med), y1: yb, y2: yb + hb, stroke: K.blue, 'stroke-width': 3.5, 'data-cz': 'med' }));
        // klamra IQR
        g0.appendChild(el('path', { d: 'M' + U.sx(w.q1) + ' ' + (yb - 6) + 'v-6H' + U.sx(w.q3) + 'v6', fill: 'none', stroke: K.brassD, 'stroke-width': 1.5, 'data-cz': 'iqr' }));
        g0.appendChild(el('text', { x: (U.sx(w.q1) + U.sx(w.q3)) / 2, y: yb - 16, 'text-anchor': 'middle', class: 'zw-et', fill: K.brassD, 'data-cz': 'iqr' }, 'IQR = ' + pl(w.iqr, 2)));
        [['Q1', w.q1], ['Q3', w.q3]].forEach(([t, v]) => g0.appendChild(el('text', { x: U.sx(v), y: yb + hb + 15, 'text-anchor': 'middle', class: 'zw-tick', fill: K.brassD, 'data-cz': 'q' }, t)));
        // odstające na wysokości pudełka
        w.out.forEach(v => g0.appendChild(el('circle', { cx: U.sx(v), cy: ym, r: 6, fill: 'none', stroke: K.rust, 'stroke-width': 2.2, 'data-cz': 'out' })));
        // dane: kropki pod spodem (przeciągane)
        w.dane.forEach((v, i) => {
          const o = v < w.dol || v > w.gora, cy = Y - 10 - ss[i] * 16;
          const c = el('circle', { cx: U.sx(v), cy, r: 7, fill: o ? K.rust : K.blue, stroke: K.paper, 'stroke-width': 2, tabindex: 0, role: 'slider', class: 'zw-ciagnij', 'data-fokus': 'b' + i, 'data-cz': o ? 'xi out' : 'xi', 'aria-label': _F('paczka {0}: {1} dni', i + 1, v), 'aria-valuenow': v });
          api.przeciagaj(c, sx => { st.x[i] = Math.round(clamp(U.ix(sx), 0, 30)); });
          api.strzalki(c, d => { st.x[i] = clamp(st.x[i] + d, 0, 30); });
          svg.appendChild(c);
        });
      },
    },
  }, {
    takze: ['metoda-viz-plt-boxplot', 'pojecie-boxplot', 'metoda-wizualizacja-boxplot-viz-1', 'metoda-wizualizacja-boxplot-viz-1', 'pojecie-outlier', 'metoda-wizualizacja-boxplot-viz-1', 'metoda-wizualizacja-boxplot-viz-1', 'metoda-agregacje-statystyczne-i-parametr-axis-3', 'pojecie-percentyl', 'pojecie-outlier'],
    zajawka: '11 paczek: kwartyle, pudełko, wąsy i reguła 1,5·IQR — przeciągnij spóźnioną paczkę',
    lead: 'Jedenaście paczek szło od 2 do 18 dni. Boxplot streszcza je w jednym obrazku: pudełko to „środkowa połowa” paczek, kreska w środku to mediana, a wąsy sięgają do najdalszych paczek, które jeszcze nie są „podejrzane”. Wszystko, co dalej — to kropki odstające.',
    przewidz: { pytanie: 'Jedna paczka szła 18 dni, typowo 3–7. Gdzie będzie na boxplocie?', opcje: ['na końcu wąsa', 'jako osobna kropka za wąsem', 'w pudełku'], poprawna: 1,
      wyjasnienie: 'Granica wąsa to Q3 + 1,5 · IQR = {{q3|2}} + 1,5 · {{iqr|2}} = {{gora|2}} dni. Paczka z 18 dniami jest dalej, więc wąs kończy się na {{hi_w}}, a ona sama jest kropką odstającą.' },
    obraz_tytul: 'przeciągaj paczki (kropki na dole), zmieniaj długość wąsa',
    obraz_opis: 'Boxplot czasów dostawy z kwartylami, wąsami, granicami 1,5·IQR i kropkami danych pod spodem',
    podpis: '<b>Pudełko</b> od Q1 do Q3 = środkowe 50% paczek (jego szerokość to IQR). <b class="k-niebieski">Niebieska kreska</b> = mediana. <b>Wąsy</b> — do ostatniej paczki w granicach (czerwone przerywane linie). <b class="k-czerwony">Czerwone kółka</b> = odstające. Na dole te same paczki jako kropki.',
    kontrolki: [
      { param: 'whis', typ: 'suwak', wartosci: [1, 1.5, 2, 3, 4], wartosc: 1.5, etykieta: 'długość wąsa (× IQR)' },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ wróć do 11 paczek' },
    ],
    liczby: [
      { et: 'Q1 · mediana · Q3', w: '{{q1|1}} · {{med|1}} · {{q3|1}}', pod: 'dni', cz: 'q' },
      { et: 'IQR = Q3 − Q1', w: '{{iqr|2}}', pod: 'środkowa połowa paczek', cz: 'iqr' },
      { et: 'granice ({{whis}} · IQR)', w: '{{dol|1}} … {{gora|1}}', pod: 'wąsy: {{lo_w}} … {{hi_w}} dni', cz: 'gr' },
      { et: 'odstające', w: '{{n_out}}', pod: '{{out_pl}}', cz: 'out' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'n_out', rowne: 0 }, kolor: 'good', tekst: '<b>Brak wartości odstających.</b> Wszystkie paczki mieszczą się w granicach {{dol|1}} … {{gora|1}} dni — wąsy sięgają skrajnych paczek ({{lo_w}} i {{hi_w}}).' },
        { gdy: { w: 'n_out', od: 3 }, kolor: 'bad', tekst: '<b>Dużo odstających ({{n_out}}): {{out_pl}}.</b> Przy tylu „podejrzanych” to już raczej druga grupa danych niż pojedyncze błędy (np. inny przewoźnik) — rozbij dane na grupy.' },
        { kolor: 'mid', tekst: '<b>Odstające: {{out_pl}}.</b> Leżą poza granicą {{gora|1}} (lub poniżej {{dol|1}}) dni. Sprawdź, co się z nimi stało: błąd w danych czy prawdziwe opóźnienie?' },
      ],
      akapity: [
        '<b>Sens.</b> Kwartyle dzielą posortowane paczki na cztery równe części: ¼ szła nie dłużej niż Q1 = {{q1|1}} dnia, połowa — nie dłużej niż mediana {{med|1}}, ¾ — nie dłużej niż Q3 = {{q3|1}}. Pudełko to środkowa połowa: <b>IQR = {{iqr|2}}</b> dnia. Im węższe pudełko, tym bardziej przewidywalna dostawa.',
        '<b>Skąd granica?</b> Od brzegu pudełka odmierzamy {{whis}} × IQR = {{ramie|2}} dnia w obie strony: {{q1|1}} − {{ramie|2}} = {{dol|2}} i {{q3|1}} + {{ramie|2}} = {{gora|2}}. Wąs nie kończy się na granicy, tylko na <i>ostatniej paczce</i>, która się w niej mieści ({{lo_w}} i {{hi_w}} dni).',
        '<b>Dlaczego kwartyle, a nie odchylenie?</b> Paczka z 18 dniami podbija średnią i odchylenie, ale kwartyli prawie nie rusza — liczy się tylko jej miejsce w kolejce. Dlatego reguła IQR dobrze wyłapuje odstające nawet wtedy, gdy same odstające „psują” średnią.',
        '<b>Kształt.</b> Teraz: {{skos}}.',
      ],
    },
    biblioteka: {
      intro: 'Kwartyle liczy <code>np.percentile</code> (albo <code>df[k].quantile</code> w pandas — ta sama metoda):',
      kod: R`import numpy as np

dni = np.array([{{dane}}])  #@xi
q1, mediana, q3 = np.percentile(dni, [25, 50, 75])  #@q med
iqr = q3 - q1  #@iqr
dol, gora = q1 - {{whis}} * iqr, q3 + {{whis}} * iqr  #@gr
print(f"Q1={q1:.2f} mediana={mediana:.2f} Q3={q3:.2f} IQR={iqr:.2f}")
#> Q1={{q1|2}} mediana={{med|2}} Q3={{q3|2}} IQR={{iqr|2}}
print(f"granice: {dol:.2f} … {gora:.2f}")  #@gr
#> granice: {{dol|2}} … {{gora|2}}
print("odstające:", dni[(dni < dol) | (dni > gora)].tolist())  #@out
#> odstające: {{out_txt}}`,
      opis: 'Sam wykres: <code>plt.boxplot(dni, whis={{whis}})</code> albo <code>sns.boxplot(x=dni, whis={{whis}})</code> — <code>whis</code> to właśnie suwak „długość wąsa” (domyślnie 1,5). W pandas: <code>q1, q3 = df["dni"].quantile([0.25, 0.75])</code>.',
    },
    wzor: {
      tex: [R`\cz{iqr}{\mathrm{IQR}} = \cz{q}{Q_3 - Q_1}\qquad \cz{gr}{\text{granice}} = \left[\,Q_1 - \cz{k}{ {{whis}} }\cdot\mathrm{IQR},\;\; Q_3 + \cz{k}{ {{whis}} }\cdot\mathrm{IQR}\,\right]`,
        R`\mathrm{IQR} = {{q3|2}} - {{q1|2}} = {{iqr|2}}\qquad \left[\,{{dol|2}},\; {{gora|2}}\,\right]`],
      legenda: [
        ['q', R`Q_1, Q_3`, 'kwartyle: ¼ i ¾ drogi po posortowanej liście (brzegi pudełka)'],
        ['iqr', R`\mathrm{IQR}`, 'rozstęp międzykwartylowy = szerokość pudełka'],
        ['k', R`1{,}5`, 'mnożnik wąsa (suwak); 1,5 to umowa Tukeya, 3 = tylko „skrajnie” odstające'],
        ['gr', R`[\dots]`, 'granice (czerwone linie); poza nimi = wartość odstająca'],
        ['med', R`\text{mediana}`, 'kreska w pudełku'],
      ],
      python: R`dni = [{{dane}}]  #@xi
s = sorted(dni)
def percentyl(s, q):
    poz = (len(s) - 1) * q / 100          # miejsce na posortowanej liście  #@q
    i = int(poz)
    if i + 1 == len(s):
        return s[i]
    return s[i] + (s[i + 1] - s[i]) * (poz - i)   # między dwoma sąsiadami  #@q
q1, q3 = percentyl(s, 25), percentyl(s, 75)  #@q
iqr = q3 - q1  #@iqr
dol, gora = q1 - {{whis}} * iqr, q3 + {{whis}} * iqr  #@gr
print(f"{q1:.2f} {q3:.2f} {iqr:.2f} {dol:.2f} {gora:.2f}")
#> {{q1|2}} {{q3|2}} {{iqr|2}} {{dol|2}} {{gora|2}}
print([x for x in dni if x < dol or x > gora])  #@out
#> {{out_txt}}`,
    },
    wynika: {
      strefy: [
        { kolor: 'good', gdy: { w: 'n_out', rowne: 0 }, html: '<b>Brak odstających</b>: dane „grzeczne” — możesz dalej opisywać je medianą i IQR albo średnią i odchyleniem.' },
        { kolor: 'mid', gdy: [{ w: 'n_out', od: 1 }, { w: 'n_out', do: 3 }], html: '<b>1–2 odstające</b>: sprawdź każdą. Błąd zapisu (np. 180 zamiast 18) — popraw lub usuń; prawdziwy przypadek — zostaw, ale raportuj medianę zamiast średniej.' },
        { kolor: 'bad', gdy: { w: 'n_out', od: 3 }, html: '<b>Wiele odstających</b>: to raczej osobna grupa (inny przewoźnik, inny region) — rozbij dane na grupy (<code>sns.boxplot(x="przewoznik", y="dni")</code>) albo użyj skali logarytmicznej.' },
      ],
      praktyka: '<b>W praktyce DA:</b> boxploty po kategoriach (<code>sns.boxplot(data=df, x="kategoria", y="wartosc")</code>) to najszybszy sposób porównania wielu grup naraz, a reguła IQR (<code>df[(df.x &lt; dol) | (df.x &gt; gora)]</code>) to standardowy filtr odstających w EDA. <b>W ML:</b> odstające potrafią przekrzywić regresję liniową i skalowanie — wtedy <code>RobustScaler</code> (skaluje medianą i IQR zamiast średniej i odchylenia) albo przycinanie <code>np.clip(x, dol, gora)</code>. <i>Dalej:</i> percentyle i kwantyle (<code>pd.qcut</code>), z-score jako druga reguła odstających.',
    },
    zadania: [
      { tresc: '<b>A.</b> Przy wąsie 1,5 · IQR ustaw paczki tak, żeby były DOKŁADNIE 2 wartości odstające.', warunek: [{ w: 'whis', rowne: 1.5 }, { w: 'n_out', rowne: 2 }], stan: 'odstające: {{n_out}} ({{out_pl}})', ok: 'Dwie kropki za wąsem!', podpowiedz: 'Przeciągnij jeszcze jedną paczkę daleko w prawo (np. na 25 dni) albo w lewo.' },
      { tresc: '<b>B.</b> Nie ruszając paczek (↺), znajdź najkrótszy wąs, przy którym paczka z 18 dniami przestaje być odstająca.', warunek: [{ w: 'domyslne', rowne: 1 }, { w: 'n_out', rowne: 0 }, { w: 'whis', do: 4.5 }], stan: 'wąs {{whis}} · IQR, granica {{gora|1}}, odstające: {{n_out}}', ok: 'Dopiero 4 · IQR: granica 6,5 + 4 · 3 = 18,5 dnia sięga za paczkę z 18 dniami. Przy 3 · IQR (granica 15,5) jeszcze odstaje — to naprawdę daleka paczka.', podpowiedz: 'Przesuwaj suwak „długość wąsa” w prawo i patrz, kiedy czerwona linia przejdzie za kropkę 18.' },
      { tresc: '<b>C.</b> Policz w głowie: liczby 1, 2, 3, 4, 5, 6, 7, 8, 9. Ile wynosi IQR?', odpowiedz: 4, tolerancja: 0.001, wyjasnienie: '9 liczb: Q1 na pozycji (9 − 1) · ¼ + 1 = 3 → wartość 3; Q3 na pozycji 7 → wartość 7. IQR = 7 − 3 = 4. Granice: 3 − 6 = −3 i 7 + 6 = 13 — nic nie odstaje.', podpowiedz: 'Q1 = ¼ drogi po posortowanej liście, Q3 = ¾ drogi.' },
    ],
  });

  // ════════════════════ 3. ROZKŁAD NORMALNY (waga paczek kawy) ════════════════════
  dodaj('metoda-28-rozklad-normalny-i-ciaglosc-1', 'normalny', {
    start: () => ({ mu: 250, sigma: 5, a: 245, b: 255, reg: 0 }),
    akcje: { reset: st => { st.mu = 250; st.sigma = 5; st.a = 245; st.b = 255; } },
    policz(st) {
      const mu = +st.mu, s = +st.sigma, a = Math.min(+st.a, +st.b), b = Math.max(+st.a, +st.b), za = (a - mu) / s, zb = (b - mu) / s;
      const p_lo = Phi(za), p_hi = PhiSf(zb), p_mid = Phi(zb) - Phi(za), q05 = mu + s * nppf(0.05);
      return { mu, sigma: s, a, b, za, zb, za_abs: Math.abs(za), p_lo, p_hi, p_mid, p_lo_proc: p_lo * 100, p_hi_proc: p_hi * 100, p_mid_proc: p_mid * 100,
        na1000_lo: Math.round(p_lo * 1000), na1000_hi: Math.round(p_hi * 1000), q05, f_mu: npdf(mu, mu, s), reg: +st.reg,
        lo1: mu - s, hi1: mu + s, lo2: mu - 2 * s, hi2: mu + 2 * s, lo3: mu - 3 * s, hi3: mu + 3 * s,
        za_txt: za < 0 ? _F('{0} σ poniżej średniej', pl(Math.abs(za), 2)) : (za > 0 ? _F('{0} σ powyżej średniej', pl(za, 2)) : _T('dokładnie na średniej')),
        zb_txt: zb < 0 ? _F('{0} σ poniżej średniej', pl(Math.abs(zb), 2)) : (zb > 0 ? _F('{0} σ powyżej średniej', pl(zb, 2)) : _T('dokładnie na średniej')) };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const fmax = npdf(w.mu, w.mu, Math.max(w.sigma, 1.6)) * 1.12;
        const U = uklad(svg, api, { H: api.W < 520 ? 300 : 330, xmin: 220, xmax: 280, xt: 5, xtMob: 10, ymin: 0, ymax: fmax, xl: _T('waga paczki (g)'), bezY: true, Bm: 46, T: 26 });
        const krzywa = (x0, x1) => { const p = []; for (let x = x0; x <= x1 + 1e-9; x += 0.25) p.push([U.sx(x), U.sy(Math.min(fmax, npdf(x, w.mu, w.sigma)))]); return p; };
        const pole = (x0, x1, kol, cz) => { if (x1 <= x0) return; const p = krzywa(x0, x1); svg.appendChild(el('polygon', { points: [[U.sx(x0), U.B]].concat(p, [[U.sx(x1), U.B]]).map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' '), fill: kol, 'data-cz': cz })); };
        pole(220, w.a, LK.a('czerwony', .35), 'plo cdf');
        pole(w.a, w.b, LK.a('niebieski', .30), 'pmid cdf');
        pole(w.b, 280, LK.a('zloty', .38), 'phi');
        if (w.reg) [[3, 0.18], [2, 0.3], [1, 0.45]].forEach(([k, op], j) => {
          const y = U.T - 14 + j * 9 + 4; svg.appendChild(el('line', { x1: U.sx(Math.max(220, w.mu - k * w.sigma)), x2: U.sx(Math.min(280, w.mu + k * w.sigma)), y1: y + 40, y2: y + 40, stroke: K.ink, 'stroke-opacity': 0.4 + op, 'stroke-width': 3, 'data-cz': 'sigma' }));
          svg.appendChild(el('text', { x: U.sx(Math.min(278, w.mu + k * w.sigma)) + 4, y: y + 44, class: 'zw-tick', fill: K.ink }, '±' + k + 'σ: ' + ['68', '95', EN ? '99.7' : '99,7'][k - 1] + '%')); });
        const d = krzywa(220, 280).map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('');
        svg.appendChild(el('path', { d, fill: 'none', stroke: K.ink, 'stroke-width': 2.2, 'data-cz': 'f' }));
        svg.appendChild(el('line', { x1: U.sx(w.mu), x2: U.sx(w.mu), y1: U.sy(npdf(w.mu, w.mu, w.sigma) > fmax ? fmax : npdf(w.mu, w.mu, w.sigma)), y2: U.B, stroke: K.brassD, 'stroke-width': 2, 'stroke-dasharray': '5 4', 'data-cz': 'mu' }));
        svg.appendChild(el('text', { x: U.sx(w.mu), y: U.T - 10, 'text-anchor': 'middle', class: 'zw-et', fill: K.brassD, 'data-cz': 'mu' }, 'μ = ' + pl(w.mu)));
        // σ: odcinek od μ do μ + σ (punkt przegięcia krzywej)
        const ys = U.sy(Math.min(fmax, npdf(w.mu + w.sigma, w.mu, w.sigma)));
        svg.appendChild(el('line', { x1: U.sx(w.mu), x2: U.sx(w.mu + w.sigma), y1: ys, y2: ys, stroke: K.moss, 'stroke-width': 3, 'data-cz': 'sigma' }));
        svg.appendChild(el('text', { x: U.sx(w.mu + w.sigma) + 5, y: ys + 4, class: 'zw-et', fill: K.moss, 'data-cz': 'sigma' }, 'σ = ' + pl(w.sigma)));
        // uchwyty a i b
        [['a', w.a, K.rust, 'za'], ['b', w.b, LK.zlotyCiemny, 'zb']].forEach(([n, v, kol, cz]) => {
          const g = el('g', { tabindex: 0, role: 'slider', class: 'zw-ciagnij', 'data-fokus': n, 'aria-label': _F('granica {0}: {1} g', n, v), 'aria-valuenow': v });
          g.appendChild(el('line', { x1: U.sx(v), x2: U.sx(v), y1: U.T + 8, y2: U.B, stroke: kol, 'stroke-width': 2.5, 'data-cz': cz }));
          g.appendChild(el('rect', { x: U.sx(v) - 9, y: U.B - 8, width: 18, height: 16, rx: 4, fill: kol, 'data-cz': cz }));
          g.appendChild(el('text', { x: U.sx(v), y: U.T + 4, 'text-anchor': 'middle', class: 'zw-et', fill: kol, 'data-cz': cz }, n + ' = ' + v));
          api.przeciagaj(g, sx => { st[n] = Math.round(clamp(U.ix(sx), 220, 280)); });
          api.strzalki(g, dd => { st[n] = clamp(st[n] + dd, 220, 280); });
          svg.appendChild(g);
        });
        const pr = v => pl(v * 100, 1) + '%';
        svg.appendChild(el('text', { x: U.sx(Math.max(222, (220 + w.a) / 2)), y: U.B - 14, 'text-anchor': 'middle', class: 'zw-et', fill: K.rust, 'data-cz': 'plo' }, w.a > 224 ? pr(w.p_lo) : ''));
        const sMid = U.sx((w.a + w.b) / 2), blMu = Math.abs(sMid - U.sx(w.mu)) < 34;
        svg.appendChild(el('text', { x: blMu ? U.sx(w.mu) + 7 : sMid, y: U.B - 30, 'text-anchor': blMu ? 'start' : 'middle', class: 'zw-et', fill: K.blue, 'data-cz': 'pmid' }, w.b - w.a >= 4 ? pr(w.p_mid) : ''));
        svg.appendChild(el('text', { x: U.sx(Math.min(278, (280 + w.b) / 2)), y: U.B - 14, 'text-anchor': 'middle', class: 'zw-et', fill: LK.zlotyCiemny, 'data-cz': 'phi' }, w.b < 276 ? pr(w.p_hi) : ''));
      },
    },
  }, {
    takze: ['metoda-28-rozklad-normalny-i-ciaglosc-2', 'pojecie-rozklad-normalny'],
    zajawka: 'waga paczek kawy: dzwon, μ i σ, pole pod krzywą = odsetek paczek (cdf), z-score',
    lead: 'Maszyna pakuje kawę: średnio 250 g, ale każda paczka waży trochę inaczej — raz 247, raz 253. Gdy waży je tysiące, wychodzi „dzwon”: najwięcej paczek koło średniej, coraz mniej im dalej. Ten kształt to rozkład normalny. Ma tylko dwa pokrętła: μ (gdzie jest środek) i σ (jak szeroki jest dzwon).',
    przewidz: { pytanie: 'Średnia 250 g, σ = 5 g. Jaka część paczek waży mniej niż 245 g (czyli o jedno σ mniej)?', opcje: ['ok. 5%', 'ok. 16%', 'ok. 32%'], poprawna: 1, ustaw: { mu: 250, sigma: 5, a: 245, b: 255 },
      wyjasnienie: 'Pole czerwonego ogona to <b>{{p_lo_proc|1}}%</b>. Między μ − σ a μ + σ leży ok. 68% paczek, więc na dwa ogony zostaje 32% — po 16% na każdy.' },
    obraz_tytul: 'przeciągaj granice a i b, zmieniaj μ i σ',
    obraz_opis: 'Krzywa dzwonowa wagi paczek z zacieniowanym polem poniżej a, między a i b oraz powyżej b',
    podpis: 'Pole pod krzywą = <b>odsetek paczek</b> (całe pole = 100%). <b class="k-czerwony">Czerwone</b> — lżejsze niż a, <b class="k-niebieski">niebieskie</b> — między a i b, <b class="k-zloty-ciemny">złote</b> — cięższe niż b. <b class="k-zielony">Zielony odcinek</b> = σ: w tym miejscu krzywa zmienia wygięcie.',
    kontrolki: [
      { param: 'mu', typ: 'suwak', min: 240, max: 260, krok: 0.5, wartosc: 250, etykieta: 'średnia μ', jednostka: ' g' },
      { param: 'sigma', typ: 'suwak', min: 1, max: 15, krok: 0.5, wartosc: 5, etykieta: 'odchylenie σ', jednostka: ' g' },
      { param: 'reg', typ: 'pole', wartosc: 0, etykieta: 'pokaż regułę 68–95–99,7' },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ μ = 250, σ = 5, a = 245, b = 255' },
    ],
    liczby: [
      { et: 'lżejsze niż a = {{a}} g', w: '{{p_lo_proc|2}}%', pod: '≈ {{na1000_lo}} na 1000 paczek', cz: 'plo' },
      { et: 'między a i b', w: '{{p_mid_proc|2}}%', pod: 'od {{a}} do {{b}} g', cz: 'pmid' },
      { et: 'cięższe niż b = {{b}} g', w: '{{p_hi_proc|2}}%', pod: '≈ {{na1000_hi}} na 1000 paczek', cz: 'phi' },
      { et: 'z-score granic', w: '{{za|2}} · {{zb|2}}', pod: 'ile σ od średniej', cz: 'za' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'p_lo', od: 0.05 }, kolor: 'bad', tekst: '<b>Za dużo za lekkich paczek: {{p_lo_proc|1}}%.</b> Granica a = {{a}} g leży tylko {{za_abs|2}} σ od średniej. Żeby rzadziej „oszukiwać” klienta, trzeba podnieść średnią μ albo zmniejszyć rozrzut σ (lepsza maszyna).' },
        { gdy: { w: 'p_lo', od: 0.01 }, kolor: 'mid', tekst: '<b>Lżejszych niż {{a}} g jest {{p_lo_proc|2}}%</b> — co setna lub kilka na sto paczek. Do przyjęcia albo nie: zależy od tego, ile kosztuje reklamacja.' },
        { kolor: 'good', tekst: '<b>Za lekkich paczek prawie nie ma: {{p_lo_proc|2}}%</b> (≈ {{na1000_lo}} na 1000). Granica a jest {{za_abs|2}} σ pod średnią — tak daleko w ogonie dzwonu prawie nic nie leży.' },
      ],
      akapity: [
        '<b>Sens.</b> Dzwon mówi, <i>jak często</i> zdarza się każda waga. Wysokość krzywej to „gęstość” — nie odsetek! Odsetek paczek w jakimś przedziale to dopiero <b>pole pod krzywą</b> nad tym przedziałem. Teraz między {{a}} a {{b}} g mieści się {{p_mid_proc|1}}% paczek.',
        '<b>μ przesuwa, σ rozciąga.</b> Zmiana μ przesuwa cały dzwon w prawo lub w lewo, kształt zostaje. Większe σ = szerszy i niższy dzwon (pole musi zostać 100%), więc więcej paczek ucieka w ogony.',
        '<b>z-score — wspólna miarka.</b> z = (x − μ) ÷ σ mówi, ile odchyleń standardowych dana waga leży od średniej. Granica a: {{za_txt}}; granica b: {{zb_txt}}. Dla każdego rozkładu normalnego te same z dają te same pola: |z| = 1 → 68% w środku, |z| = 2 → 95%, |z| = 3 → 99,7%.',
        '<b>Wniosek.</b> Znając tylko μ i σ, policzysz odsetek czegokolwiek: ile paczek za lekkich, ilu klientów czeka dłużej niż 10 minut. Pod warunkiem, że dane naprawdę mają kształt dzwonu — sprawdź histogramem.',
      ],
    },
    biblioteka: {
      intro: 'Pole pod krzywą liczy <code>stats.norm.cdf</code> (cdf = „ile jest na lewo od x”). Liczby zmieniają się z suwakami:',
      kod: R`from scipy import stats

mu, sigma = {{mu}}, {{sigma}}  #@mu sigma
a, b = {{a}}, {{b}}  #@za zb
p_mniej = stats.norm.cdf(a, loc=mu, scale=sigma)  #@plo cdf
p_pomiedzy = stats.norm.cdf(b, mu, sigma) - stats.norm.cdf(a, mu, sigma)  #@pmid cdf
p_wiecej = stats.norm.sf(b, mu, sigma)    # sf = 1 − cdf (prawy ogon)  #@phi
print(f"P(X < a) = {p_mniej:.4f}")
#> P(X < a) = {{p_lo|4}}
print(f"P(a < X < b) = {p_pomiedzy:.4f}")
#> P(a < X < b) = {{p_mid|4}}
print(f"P(X > b) = {p_wiecej:.4f}")
#> P(X > b) = {{p_hi|4}}
print(f"5% paczek waży mniej niż {stats.norm.ppf(0.05, mu, sigma):.2f} g")
#> 5% paczek waży mniej niż {{q05|2}} g`,
      opis: '<code>stats.norm.ppf</code> działa odwrotnie niż cdf: podajesz odsetek, dostajesz wagę. <code>stats.norm.pdf(x, mu, sigma)</code> to wysokość krzywej (gęstość), a <code>np.random.default_rng(0).normal(mu, sigma, 1000)</code> losuje 1000 takich paczek.',
    },
    wzor: {
      tex: [R`\cz{z}{z = \frac{x-\cz{mu}{\mu}}{\cz{sigma}{\sigma}}} \qquad \cz{f}{f(x)} = \frac{1}{\cz{sigma}{\sigma}\sqrt{2\pi}}\,e^{-z^2/2} \qquad \cz{cdf}{P(a<X<b)} = \Phi(\cz{zb}{z_b}) - \Phi(\cz{za}{z_a})`,
        R`z_a = \frac{ {{a}} - {{mu}} }{ {{sigma}} } = {{za|2}},\quad z_b = {{zb|2}} \qquad P = {{p_mid|4}}`],
      legenda: [
        ['mu', R`\mu`, 'średnia — środek dzwonu (przerywana linia)'],
        ['sigma', R`\sigma`, 'odchylenie standardowe — szerokość dzwonu (zielony odcinek)'],
        ['z', R`z`, 'z-score: ile σ od średniej'],
        ['f', R`f(x)`, 'wysokość krzywej (gęstość), nie odsetek'],
        ['cdf', R`\Phi`, 'pole na lewo od z — to liczy norm.cdf'],
        ['za', R`z_a`, 'z-score granicy a (czerwona)'],
        ['zb', R`z_b`, 'z-score granicy b (złota)'],
      ],
      python: R`from math import erf, sqrt

mu, sigma, a, b = {{mu}}, {{sigma}}, {{a}}, {{b}}  #@mu sigma
def Phi(z):                       # pole na lewo od z (wzór przez funkcję erf)  #@cdf
    return 0.5 * (1 + erf(z / sqrt(2)))
za = (a - mu) / sigma  #@za z
zb = (b - mu) / sigma  #@zb z
print(f"{za:.2f} {zb:.2f}")
#> {{za|2}} {{zb|2}}
print(f"{Phi(za):.4f} {Phi(zb) - Phi(za):.4f}")  #@plo pmid
#> {{p_lo|4}} {{p_mid|4}}`,
    },
    wynika: {
      strefy: [
        { kolor: 'good', gdy: { w: 'za_abs', od: 2.5 }, html: '<b>|z| ≥ 2,5</b>: poza granicą zostaje poniżej 1% — w praktyce „prawie nigdy”.' },
        { kolor: 'mid', gdy: [{ w: 'za_abs', od: 1.5 }, { w: 'za_abs', do: 2.5 }], html: '<b>|z| od 1,5 do 2,5</b>: poza granicą kilka procent. Reguła kciuka: |z| &gt; 2 to wartość „nietypowa” (ok. 2,3% w jednym ogonie).' },
        { kolor: 'bad', gdy: { w: 'za_abs', do: 1.5 }, html: '<b>|z| &lt; 1,5</b>: granica blisko środka — poza nią ląduje co najmniej kilkanaście procent przypadków.' },
      ],
      praktyka: '<b>W praktyce DA:</b> z-score to standardowy sposób wyłapywania odstających (<code>z = (df.x - df.x.mean()) / df.x.std()</code>, podejrzane |z| &gt; 3) i porównywania kolumn w różnych jednostkach. Zanim użyjesz rozkładu normalnego, sprawdź kształt: histogram, wykres Q–Q (<code>stats.probplot</code>) albo test <code>stats.shapiro</code>. <b>W ML:</b> <code>StandardScaler</code> zamienia każdą cechę właśnie na z-score (średnia 0, σ = 1); wiele testów i przedziałów ufności zakłada normalność — często dzięki centralnemu twierdzeniu granicznemu. <i>Dalej:</i> centralne twierdzenie graniczne, przedział ufności średniej, p-value.',
    },
    zadania: [
      { tresc: '<b>A.</b> Przy μ = 250 i a = 245 g zmniejsz σ tak, żeby za lekkich paczek było mniej niż 2,5%.', warunek: [{ w: 'mu', rowne: 250 }, { w: 'a', rowne: 245 }, { w: 'p_lo', do: 0.025 }], stan: 'σ = {{sigma}} · za lekkich {{p_lo_proc|2}}%', ok: 'Węższy dzwon = mniej paczek w ogonie.', podpowiedz: 'Granica musi leżeć co najmniej ok. 2 σ pod średnią: 5 g ÷ 2 = 2,5 g.' },
      { tresc: '<b>B.</b> Maszyna ma σ = 5 g. Ustaw średnią μ tak, żeby lżejszych niż 245 g było najwyżej 1%.', warunek: [{ w: 'sigma', rowne: 5 }, { w: 'a', rowne: 245 }, { w: 'p_lo', do: 0.01 }], stan: 'μ = {{mu}} · za lekkich {{p_lo_proc|2}}%', ok: 'Tak producenci „dosypują” kawy: lepiej dać więcej, niż płacić reklamacje.', podpowiedz: '1% w lewym ogonie to z ≈ −2,33, czyli μ ≈ 245 + 2,33 · 5.' },
      { tresc: '<b>C.</b> Wzrost dorosłych: μ = 170 cm, σ = 10 cm. Z reguły 68–95–99,7: jaki procent ludzi ma ponad 190 cm?', odpowiedz: 2.5, tolerancja: 0.3, wyjasnienie: '190 cm to μ + 2σ. Między μ − 2σ a μ + 2σ jest ok. 95%, na dwa ogony zostaje 5%, na prawy — ok. 2,5%. (Dokładnie <code>stats.norm.sf(190, 170, 10)</code> = 0,0228, czyli 2,3%.)', podpowiedz: 'Ile σ od średniej leży 190 cm?' },
    ],
  });

  // ════════════════════ 4. CENTRALNE TWIERDZENIE GRANICZNE (średnie z prób) ════════════════════
  // losowanie: MINSTD (z · 48271 mod 2³¹−1) — dokładne w JS (iloczyn < 2⁵³) i identyczne w czystym Pythonie
  const CLT_POP = { kostka: { w: [1, 2, 3, 4, 5, 6], ile: [1, 1, 1, 1, 1, 1], n: _T('rzut kostką') },
    skos: { w: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], ile: [30, 22, 16, 11, 8, 5, 3, 2, 2, 1], n: _T('czas czekania (min)') },
    garby: { w: [1, 2, 3, 4, 5, 6], ile: [10, 6, 1, 1, 6, 10], n: _T('oceny „1 albo 6”') } };
  const CLT_M = 300;
  dodaj('pojecie-clt', 'clt', {
    start: () => ({ pop: 'skos', n: 1 }),
    policz(st) {
      const P = CLT_POP[st.pop] || CLT_POP.skos, n = +st.n, pop = []; P.w.forEach((v, i) => { for (let k = 0; k < P.ile[i]; k++) pop.push(v); });
      const N = pop.length, mu = sum(pop) / N, sigma = Math.sqrt(sum(pop.map(v => (v - mu) * (v - mu))) / N), se = sigma / Math.sqrt(n);
      let z = 2026; const los = () => { z = z * 48271 % 2147483647; return z / 2147483647; };
      const sr = []; for (let j = 0; j < CLT_M; j++) { let s = 0; for (let k = 0; k < n; k++) s += pop[Math.floor(los() * N)]; sr.push(s / n); }
      const m = pysum(sr) / CLT_M, sd = Math.sqrt(pysum(sr.map(v => (v - m) * (v - m))) / CLT_M), sk = pysum(sr.map(v => (v - m) * (v - m) * (v - m))) / CLT_M / (sd * sd * sd);
      const w2 = sr.filter(v => Math.abs(v - mu) <= 2 * se).length, skP = sum(pop.map(v => (v - mu) ** 3)) / N / sigma ** 3;
      return { pop: st.pop, pop_n: P.n, wart: P.w, ile: P.ile, N, n, mu, sigma, se, sr, m, sd, sk: sd ? sk : 0, sk_abs: sd ? Math.abs(sk) : 0, sk_pop: skP, w2, w2_proc: w2 / CLT_M * 100,
        sd_wzgl: sd / sigma, razy: sigma / sd, M: CLT_M, n_kw: Math.sqrt(n), min_sr: Math.min(...sr), max_sr: Math.max(...sr) };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 520, L = mob ? 14 : 20, R = W - 14, xmin = 0.5, xmax = w.wart[w.wart.length - 1] + 0.5, H = 380;
        api.rozmiar(W, H);
        const sx = v => L + (v - xmin) / (xmax - xmin) * (R - L);
        // góra: populacja
        const T1 = 22, B1 = 120, imax = Math.max(...w.ile);
        svg.appendChild(el('text', { x: L, y: 14, class: 'zw-tick' }, _F('populacja: {0} — μ = {1}, σ = {2}', w.pop_n, pl(w.mu, 2), pl(w.sigma, 2))));
        w.wart.forEach((v, i) => { const h = w.ile[i] / imax * (B1 - T1), bw = (sx(1.5) - sx(0.5)) * 0.7;
          svg.appendChild(el('rect', { x: sx(v) - bw / 2, y: B1 - h, width: bw, height: h, fill: K.muted, opacity: 0.45, 'data-cz': 'sigma' })); });
        svg.appendChild(el('line', { x1: L, x2: R, y1: B1, y2: B1, stroke: K.muted }));
        svg.appendChild(el('line', { x1: sx(w.mu), x2: sx(w.mu), y1: T1, y2: B1, stroke: K.brassD, 'stroke-width': 2, 'stroke-dasharray': '5 4', 'data-cz': 'mu' }));
        // dół: histogram średnich
        const T2 = 160, B2 = H - 40, nb = 45, bwv = (xmax - xmin) / nb, cnt = new Array(nb).fill(0);
        w.sr.forEach(v => { cnt[Math.min(nb - 1, Math.floor((v - xmin) / bwv))]++; });
        const krz = x => w.M * bwv * npdf(x, w.mu, w.se), ymax = Math.max(...cnt, w.n > 1 ? krz(w.mu) : 0, 5) * 1.08, sy = v => B2 - v / ymax * (B2 - T2);
        svg.appendChild(el('text', { x: L, y: T2 - 12, class: 'zw-tick' }, _F('{0} średnich z prób po n = {1} — ich rozrzut {2}', w.M, w.n, pl(w.sd, 3))));
        cnt.forEach((c, i) => { if (!c) return; svg.appendChild(el('rect', { x: sx(xmin + i * bwv) + 0.5, y: sy(c), width: Math.max(1, sx(xmin + bwv) - sx(xmin) - 1), height: B2 - sy(c), fill: K.blue, opacity: 0.75, 'data-cz': 'xbar' })); });
        // pas μ ± 2·SE
        svg.appendChild(el('rect', { x: sx(Math.max(xmin, w.mu - 2 * w.se)), y: B2 + 4, width: Math.max(0, sx(Math.min(xmax, w.mu + 2 * w.se)) - sx(Math.max(xmin, w.mu - 2 * w.se))), height: 7, rx: 3, fill: K.moss, opacity: 0.7, 'data-cz': 'se' }));
        if (w.n > 1) { let d = ''; for (let x = xmin; x <= xmax + 1e-9; x += (xmax - xmin) / 200) d += (d ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + sy(Math.min(ymax, krz(x))).toFixed(1);
          svg.appendChild(el('path', { d, fill: 'none', stroke: K.rust, 'stroke-width': 2.2, 'data-cz': 'se norm' })); }
        svg.appendChild(el('line', { x1: L, x2: R, y1: B2, y2: B2, stroke: K.muted }));
        svg.appendChild(el('line', { x1: sx(w.mu), x2: sx(w.mu), y1: T2, y2: B2, stroke: K.brassD, 'stroke-width': 2, 'stroke-dasharray': '5 4', 'data-cz': 'mu' }));
        w.wart.forEach(v => svg.appendChild(el('text', { x: sx(v), y: B2 + 26, 'text-anchor': 'middle', class: 'zw-tick' }, v)));
      },
    },
  }, {
    takze: ['pojecie-populacja-proba', 'pojecie-prawo-wielkich-liczb'],
    zajawka: 'średnie z prób układają się w dzwon — nawet gdy dane wcale nie są dzwonem; rozrzut średnich = σ/√n',
    lead: 'Czas czekania na infolinii jest bardzo skośny: zwykle minuta–dwie, czasem 10. Ale gdy weźmiesz 20 rozmów i policzysz ich <i>średnią</i>, a potem powtórzysz to 300 razy — te 300 średnich ułoży się w ładny, symetryczny dzwon. To jest centralne twierdzenie graniczne (CTG, ang. CLT).',
    przewidz: { pytanie: 'Bierzemy próby po n = 30 rozmów ze skośnego czasu czekania. Jaki kształt będzie miał histogram średnich?', opcje: ['tak samo skośny jak dane', 'prawie symetryczny dzwon', 'płaski'], poprawna: 1, ustaw: { pop: 'skos', n: 30 },
      wyjasnienie: 'Średnie z prób po 30 to prawie dzwon (skośność {{sk|2}}, dane miały {{sk_pop|2}}). Do tego są dużo ciaśniej: rozrzut {{sd|3}} zamiast {{sigma|2}} — ok. √30 ≈ 5,5 raza mniej.' },
    obraz_tytul: 'wybierz populację i wielkość próby n',
    obraz_opis: 'U góry rozkład populacji, na dole histogram 300 średnich z prób z nałożoną krzywą normalną',
    podpis: '<b>U góry</b> — dane (populacja). <b class="k-niebieski">Na dole</b> — histogram 300 średnich, każda z n losowych wartości. <b class="k-czerwony">Czerwona krzywa</b> (od n = 2) = to, co przewiduje CTG: dzwon o środku μ i szerokości σ/√n. <b class="k-zielony">Zielony pasek</b> = μ ± 2·σ/√n (powinno w nim leżeć ok. 95% średnich).',
    kontrolki: [
      { param: 'pop', typ: 'przelacznik', etykieta: 'populacja:', opcje: [['czas czekania (skośny)', 'skos'], ['kostka (płaski)', 'kostka'], ['„1 albo 6” (dwa garby)', 'garby']], wartosc: 'skos' },
      { param: 'n', typ: 'suwak', wartosci: [1, 2, 3, 5, 10, 20, 30, 50], wartosc: 1, etykieta: 'wielkość próby n' },
    ],
    liczby: [
      { et: 'średnia średnich', w: '{{m|3}}', pod: 'populacja μ = {{mu|3}}', cz: 'mu' },
      { et: 'rozrzut średnich (sym.)', w: '{{sd|3}}', pod: 'teoria σ/√n = {{se|3}}', cz: 'se' },
      { et: 'w pasie μ ± 2·σ/√n', w: '{{w2_proc|1}}%', pod: 'teoria: ok. 95%', cz: 'se' },
      { et: 'skośność średnich', w: '{{sk|2}}', pod: 'dane: {{sk_pop|2}} (0 = symetria)', cz: 'norm' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'n', rowne: 1 }, kolor: 'mid', tekst: '<b>n = 1: „średnia” z jednej wartości to ta wartość.</b> Histogram średnich wygląda jak sama populacja (skośność {{sk|2}}). Zwiększ n i patrz, co się dzieje.' },
        { gdy: { w: 'sk_abs', od: 0.4 }, kolor: 'mid', tekst: '<b>Średnie wciąż trochę skośne ({{sk|2}}).</b> Dla mocno skośnych danych n = {{n}} to jeszcze mało — dzwon pojawia się zwykle od kilkudziesięciu.' },
        { kolor: 'good', tekst: '<b>Średnie układają się w dzwon</b> (skośność {{sk|2}}), chociaż dane mają skośność {{sk_pop|2}}. Rozrzut średnich {{sd|3}} ≈ σ/√n = {{se|3}} — {{razy|1}} raza mniej niż rozrzut pojedynczych wartości.' },
      ],
      akapity: [
        '<b>Sens.</b> Jedna wartość może być nietypowa. Ale w średniej z {{n}} wartości duże i małe się wzajemnie znoszą — dlatego średnie są „spokojniejsze” od pojedynczych danych i skupiają się koło prawdziwej średniej μ = {{mu|2}}.',
        '<b>Dwie rzeczy naraz.</b> (1) <i>Kształt</i>: przy dużym n histogram średnich robi się dzwonem, niezależnie od kształtu danych. (2) <i>Szerokość</i>: rozrzut średnich maleje jak σ/√n — 4 razy większa próba daje 2 razy węższy dzwon. Teraz: σ = {{sigma|2}}, √n = {{n_kw|2}}, σ/√n = {{se|3}}.',
        '<b>Jak czytać.</b> Zielony pasek μ ± 2·σ/√n powinien zawierać ok. 95% średnich — tu {{w2_proc|1}}%. To jest podstawa przedziału ufności: „średnia z mojej próby prawie na pewno leży nie dalej niż 2 σ/√n od prawdziwej”.',
        '<b>Wniosek.</b> Dzięki CTG możesz używać rozkładu normalnego (testy t, przedziały ufności) dla średnich — nawet gdy same dane nie są normalne. Warunek: próba niezbyt mała i wartości niezależne.',
      ],
    },
    biblioteka: {
      intro: 'W NumPy populację zbudujesz z <code>np.repeat</code>, a teorię CTG policzysz jedną linijką:',
      kod: R`import numpy as np

wartosci = np.array([{{wart}}])
ile = np.array([{{ile}}])            # ile razy każda wartość występuje
populacja = np.repeat(wartosci, ile)
mu, sigma = populacja.mean(), populacja.std()  #@mu
print(f"μ = {mu:.3f}, σ = {sigma:.3f}")
#> μ = {{mu|3}}, σ = {{sigma|3}}
n = {{n}}  #@n
print(f"średnie z prób po {n}: rozrzut σ/√n = {sigma / np.sqrt(n):.3f}")  #@se
#> średnie z prób po {{n}}: rozrzut σ/√n = {{se|3}}
rng = np.random.default_rng(0)
srednie = rng.choice(populacja, size=({{M}}, n)).mean(axis=1)   # {{M}} prób po n naraz  #@xbar
print(len(srednie), "średnich, każda z", n, "wartości")
#> {{M}} średnich, każda z {{n}} wartości`,
      opis: '<code>rng.choice(…, size=(300, n)).mean(axis=1)</code> losuje 300 prób i liczy średnią każdego wiersza. NumPy losuje inaczej niż strona, więc konkretne średnie wyjdą trochę inne — ale ich rozrzut też będzie bliski σ/√n. Błąd standardowy średniej z jednej próby: <code>stats.sem(proba)</code> = s/√n.',
    },
    wzor: {
      tex: [R`\cz{xbar}{\bar{X}_n} \;\approx\; \mathcal{N}\!\left(\cz{mu}{\mu},\; \cz{se}{\frac{\sigma}{\sqrt{\cz{n}{n}}}}\right) \quad\text{dla dużego } n`,
        R`\frac{\sigma}{\sqrt{n}} = \frac{ {{sigma|3}} }{ \sqrt{ {{n}} } } = {{se|3}} \qquad \text{z symulacji: } {{sd|3}}`],
      legenda: [
        ['xbar', R`\bar{X}_n`, 'średnia z próby n wartości (jeden słupek histogramu na dole)'],
        ['mu', R`\mu`, 'prawdziwa średnia populacji (przerywana linia)'],
        ['se', R`\sigma/\sqrt{n}`, 'błąd standardowy — szerokość dzwonu średnich'],
        ['n', R`n`, 'wielkość jednej próby (suwak)'],
        ['norm', R`\mathcal{N}`, 'rozkład normalny — czerwona krzywa'],
      ],
      python: R`import math

wartosci, ile = [{{wart}}], [{{ile}}]
populacja = [v for v, k in zip(wartosci, ile) for _ in range(k)]
n = {{n}}  #@n
z = 2026
def los():                    # prosty generator losowy — ten sam co na stronie
    global z
    z = z * 48271 % 2147483647
    return z / 2147483647
srednie = []
for _ in range({{M}}):
    proba = [populacja[int(los() * len(populacja))] for _ in range(n)]
    srednie.append(sum(proba) / n)          # średnia jednej próby  #@xbar
sr = sum(srednie) / len(srednie)  #@mu
sd = math.sqrt(sum((s - sr) ** 2 for s in srednie) / len(srednie))  #@se
print(f"{sr:.3f} {sd:.3f}")
#> {{m|3}} {{sd|3}}`,
    },
    wynika: {
      strefy: [
        { kolor: 'bad', gdy: { w: 'n', do: 5 }, html: '<b>Bardzo małe próby (n &lt; 5)</b>: średnie mają jeszcze kształt danych — testy oparte na rozkładzie normalnym mogą się mylić.' },
        { kolor: 'mid', gdy: [{ w: 'n', od: 5 }, { w: 'n', do: 30 }], html: '<b>n od 5 do 30</b>: dla danych mniej więcej symetrycznych wystarczy; dla mocno skośnych (czasy, kwoty) jeszcze ostrożnie — użyj testu t albo bootstrapu.' },
        { kolor: 'good', gdy: { w: 'n', od: 30 }, html: '<b>n ≥ 30</b> (reguła kciuka): średnie są w przybliżeniu normalne, przedziały ufności i testy t działają dobrze.' },
      ],
      praktyka: '<b>W praktyce DA:</b> CTG stoi za każdym „±” przy średniej: błąd standardowy <code>stats.sem(x)</code> = s/√n, przedział ufności, test t i testy A/B na średnich (np. średnia wartość koszyka). Dlatego większa próba daje dokładniejszy wynik — ale 4 razy więcej danych to tylko 2 razy węższy przedział. <b>W ML:</b> wynik walidacji krzyżowej to średnia z kilku foldów; jej niepewność też maleje jak 1/√k, a <code>scores.std()</code> mówi, jak bardzo ufać różnicy między modelami. <i>Dalej:</i> przedział ufności średniej, p-value i test t, bootstrap (<code>stats.bootstrap</code>) — gdy dane są dziwne.',
    },
    zadania: [
      { tresc: '<b>A.</b> Dla skośnego czasu czekania dobierz n tak, żeby skośność średnich spadła poniżej 0,3.', warunek: [{ w: 'pop', rowne: 'skos' }, { w: 'sk_abs', do: 0.3 }], stan: 'n = {{n}} · skośność średnich {{sk|2}}', ok: 'Dzwon z krzywych danych!', podpowiedz: 'Skośność maleje mniej więcej jak 1/√n — potrzeba kilkudziesięciu.' },
      { tresc: '<b>B.</b> Rzut kostką: dobierz najmniejsze n, przy którym 95% średnich mieści się w μ ± 1 oczko (czyli 2·σ/√n ≤ 1).', warunek: [{ w: 'pop', rowne: 'kostka' }, { w: 'se', do: 0.5 }], stan: 'n = {{n}} · 2·σ/√n = {{se|3}} × 2', ok: 'Przy n = 20: 2 · 1,708 / √20 = 0,76 — mieści się.', podpowiedz: 'σ kostki = 1,708. Szukasz √n ≥ 3,42, czyli n ≥ 12 — najbliższa wartość suwaka to 20.' },
      { tresc: '<b>C.</b> Pojedyncze zamówienie ma σ = 12 zł. Ile wynosi rozrzut (σ/√n) średniej z 36 zamówień?', odpowiedz: 2, tolerancja: 0.001, wyjasnienie: '√36 = 6, więc 12 ÷ 6 = 2 zł. Średnia z 36 zamówień „skacze” 6 razy mniej niż pojedyncze zamówienie.', podpowiedz: 'Podziel σ przez pierwiastek z n.' },
    ],
  });

  // ════════════════════ 5. PRZEDZIAŁ UFNOŚCI ŚREDNIEJ (czas dostawy pizzy) ════════════════════
  const CI_X = [31, 27, 38, 29, 35, 24, 33, 41, 30, 28, 36, 26, 34, 39, 22, 32, 30, 37, 25, 33, 29, 44, 31, 27, 35, 30, 23, 36, 32, 28];
  const CI_POZ = [80, 90, 95, 99];
  function ciLicz(x, poz) {
    const n = x.length, sr = sum(x) / n, s = Math.sqrt(pysum(x.map(v => (v - sr) * (v - sr))) / (n - 1)), se = s / Math.sqrt(n), df = n - 1;
    const t = tppf((1 + poz / 100) / 2, df), z = nppf((1 + poz / 100) / 2);
    return { n, sr, s, se, df, t, z, m: t * se, lo: sr - t * se, hi: sr + t * se, mz: z * se };
  }
  dodaj('metoda-st-t-interval', 'przedzial_sr', {
    start: () => ({ x: CI_X.slice(), n: 10, poz: 95 }),
    akcje: { reset: st => { st.x = CI_X.slice(); } },
    policz(st) {
      const n = +st.n, x = st.x.slice(0, n), c = ciLicz(x, +st.poz), t4 = Math.round(c.t * 1e4) / 1e4;
      const inne = CI_POZ.map(p => { const r = ciLicz(x, p); return { p, lo: r.lo, hi: r.hi, t: r.t }; });
      return { dane: x, ...c, poz: +st.poz, ufn: +st.poz / 100, t4, lo4: c.sr - t4 * c.se, hi4: c.sr + t4 * c.se, szer: 2 * c.m, inne, t_z: c.t / c.z, t_z_proc: (c.t / c.z - 1) * 100,
        m30: ciLicz(st.x.slice(0, 30), +st.poz).m, cztery: c.m / 2, n4: 4 * n, nie_poz: 100 - +st.poz };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const ss = stos(w.dane), mx = ss.reduce((a, b) => Math.max(a, b), 0);
        const U = uklad(svg, api, { H: 220 + mx * 15, xmin: 15, xmax: 50, xt: 5, xl: _T('czas dostawy (min)'), bezY: true, Bm: 46, T: 18 });
        const Y = U.B;
        // przedziały dla 4 poziomów (od najszerszego)
        w.inne.slice().reverse().forEach((r, j) => { const y = U.T + 12 + j * 20, akt = r.p === w.poz;
          svg.appendChild(el('line', { x1: U.sx(r.lo), x2: U.sx(r.hi), y1: y, y2: y, stroke: akt ? K.brassD : K.muted, 'stroke-width': akt ? 6 : 3, 'stroke-linecap': 'round', opacity: akt ? 1 : 0.45, 'data-cz': akt ? 'm t' : '' }));
          svg.appendChild(el('text', { x: U.sx(r.hi) + 8, y: y + 4, class: akt ? 'zw-et' : 'zw-tick', fill: akt ? K.brassD : K.muted }, r.p + '%: ' + pl(r.lo, 1) + ' … ' + pl(r.hi, 1))); });
        const yc = U.T + 12 + 4 * 20 + 6;
        svg.appendChild(el('line', { x1: U.sx(w.sr), x2: U.sx(w.sr), y1: U.T + 4, y2: Y, stroke: K.brassD, 'stroke-width': 2, 'stroke-dasharray': '5 4', 'data-cz': 'sr' }));
        svg.appendChild(el('text', { x: U.sx(w.sr) + 7, y: yc + 6, 'text-anchor': 'start', class: 'zw-et', fill: K.brassD, 'data-cz': 'sr' }, _F('średnia = {0}', pl(w.sr, 2))));
        // ±1 SE
        svg.appendChild(el('rect', { x: U.sx(w.sr - w.se), y: yc + 14, width: U.sx(w.sr + w.se) - U.sx(w.sr - w.se), height: 8, rx: 3, fill: K.moss, opacity: 0.75, 'data-cz': 'se' }));
        svg.appendChild(el('text', { x: U.sx(w.sr + w.se) + 6, y: yc + 22, class: 'zw-tick', fill: K.moss, 'data-cz': 'se' }, '±1 SE'));
        w.dane.forEach((v, i) => {
          const c = el('circle', { cx: U.sx(v), cy: Y - 9 - ss[i] * 15, r: 6.5, fill: K.blue, stroke: K.paper, 'stroke-width': 2, tabindex: 0, role: 'slider', class: 'zw-ciagnij', 'data-fokus': 'c' + i, 'data-cz': 'xi s', 'aria-label': _F('dostawa {0}: {1} min', i + 1, v), 'aria-valuenow': v });
          api.przeciagaj(c, sx => { st.x[i] = Math.round(clamp(U.ix(sx), 15, 50)); });
          api.strzalki(c, d => { st.x[i] = clamp(st.x[i] + d, 15, 50); });
          svg.appendChild(c);
        });
      },
    },
  }, {
    takze: ['pojecie-przedzial-ufnosci', 'metoda-st-sem', 'metoda-st-t-interval'],
    zajawka: 'czas dostawy pizzy: średnia ± margines; jak n i poziom ufności zmieniają szerokość (t, SE = s/√n)',
    lead: 'Zamówiłeś pizzę 10 razy i średnio czekałeś ok. 32 minut. Ale gdybyś zamówił kolejne 10 razy, średnia wyszłaby trochę inna. Przedział ufności mówi, w jakim zakresie <i>prawdopodobnie</i> leży prawdziwa średnia pizzerii — nie tylko Twoich 10 zamówień.',
    przewidz: { pytanie: 'Zamiast 10 zamówień masz 30 (3 razy więcej). Ile razy węższy będzie 95% przedział?', opcje: ['3 razy', 'ok. 1,7 raza (√3)', 'tak samo szeroki'], poprawna: 1, ustaw: { n: 30, poz: 95 },
      wyjasnienie: 'Teraz margines to ±{{m|2}} min. Szerokość maleje jak 1/√n, więc 3 razy więcej danych daje ok. √3 ≈ 1,7 raza węższy przedział (trochę więcej, bo przy większym n mniejsze jest też t).' },
    obraz_tytul: 'zmieniaj n i poziom ufności, przeciągaj kropki',
    obraz_opis: 'Czasy dostawy jako kropki na osi, średnia i przedziały ufności dla 80, 90, 95 i 99 procent',
    podpis: '<b>Kropki</b> = Twoje zamówienia (pierwsze n z 30). <b class="k-zloty-ciemny">Gruba belka</b> = przedział dla wybranego poziomu, szare — dla pozostałych (99% najszerszy). <b class="k-zielony">Zielony pasek</b> = ±1 błąd standardowy SE = s/√n.',
    kontrolki: [
      { param: 'n', typ: 'suwak', wartosci: [3, 5, 8, 10, 15, 20, 30], wartosc: 10, etykieta: 'ile zamówień n' },
      { param: 'poz', typ: 'przelacznik', etykieta: 'poziom ufności:', opcje: [['80%', 80], ['90%', 90], ['95%', 95], ['99%', 99]], wartosc: 95 },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ wróć do danych' },
    ],
    liczby: [
      { et: 'średnia x̄', w: '{{sr|2}}', pod: 'min, z n = {{n}}', cz: 'sr' },
      { et: 'błąd standardowy SE', w: '{{se|3}}', pod: 's = {{s|2}}, SE = s/√n', cz: 'se' },
      { et: 'mnożnik t (df = {{df}})', w: '{{t|3}}', pod: 'z dałoby {{z|3}}', cz: 't' },
      { et: '{{poz}}% przedział', w: '{{lo|1}} … {{hi|1}}', pod: 'x̄ ± {{m|2}} min', cz: 'm' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'n', do: 6 }, kolor: 'bad', tekst: '<b>Bardzo mała próba (n = {{n}}).</b> Przedział jest szeroki (±{{m|1}} min), a mnożnik t = {{t|2}} dużo większy niż 1,96 — przy tak małym n łatwo o przypadkową średnią.' },
        { gdy: { w: 'm', do: 2 }, kolor: 'good', tekst: '<b>Wąski przedział: ±{{m|2}} min.</b> Prawdziwa średnia pizzerii to z dużą pewnością {{lo|1}}–{{hi|1}} min.' },
        { kolor: 'mid', tekst: '<b>Średnia {{sr|1}} min, ale z marginesem ±{{m|1}} min.</b> Prawdziwa średnia może być gdziekolwiek od {{lo|1}} do {{hi|1}} min. Węższy przedział da większa próba (4 razy więcej zamówień → mniej więcej 2 razy węższy).' },
      ],
      akapity: [
        '<b>Sens.</b> Przedział = średnia ± margines. Margines = t × SE. SE (błąd standardowy) mówi, jak bardzo średnia z {{n}} zamówień „skacze” od próby do próby: SE = s/√n = {{s|2}} ÷ √{{n}} = {{se|3}} min.',
        '<b>Jak czytać „{{poz}}%”.</b> Gdybyś wiele razy zbierał nowe {{n}} zamówień i za każdym razem liczył taki przedział, to mniej więcej {{poz}} na 100 tych przedziałów złapałoby prawdziwą średnią. To NIE znaczy, że {{poz}}% zamówień mieści się w przedziale — pojedyncze dostawy rozrzucają się dużo szerzej (s = {{s|1}} min).',
        '<b>Dlaczego t, a nie 1,96?</b> Nie znamy prawdziwego σ, tylko s z próby — przy małym n to niepewne, więc t jest większe niż z: teraz t = {{t|3}}, z = {{z|3}} (o {{t_z_proc|0}}% więcej). Przy n ≥ 30 różnica jest już mała.',
        '<b>Wniosek.</b> Wyższy poziom ufności = szerszy przedział (więcej pewności kosztuje dokładność). Więcej danych = węższy. Przy 30 zamówieniach margines byłby ±{{m30|2}} min.',
      ],
    },
    biblioteka: {
      intro: 'W scipy to jedna linijka: <code>stats.t.interval</code>, z błędem standardowym z <code>stats.sem</code>:',
      kod: R`import numpy as np
from scipy import stats

czasy = np.array([{{dane}}])  #@xi
sr = czasy.mean()  #@sr
se = stats.sem(czasy)              # s / √n (s z ddof=1)  #@se
lo, hi = stats.t.interval({{ufn}}, df=len(czasy) - 1, loc=sr, scale=se)  #@t m
print(f"średnia {sr:.2f}, SE {se:.3f}")
#> średnia {{sr|2}}, SE {{se|3}}
print(f"{{poz}}% przedział: {lo:.2f} … {hi:.2f}")
#> {{poz}}% przedział: {{lo|2}} … {{hi|2}}`,
      opis: 'Mnożnik t osobno: <code>stats.t.ppf({{ufn}} + (1 - {{ufn}}) / 2, df={{df}})</code> = {{t|4}}. Wersja z rozkładem normalnym (gdy znasz σ albo n jest duże): <code>stats.norm.interval({{ufn}}, loc=sr, scale=se)</code>. Bootstrap (bez założeń o kształcie): <code>stats.bootstrap((czasy,), np.mean)</code>.',
    },
    wzor: {
      tex: [R`\cz{sr}{\bar{x}} \;\pm\; \cz{m}{\cz{t}{t_{\alpha/2,\;n-1}} \cdot \cz{se}{\frac{\cz{s}{s}}{\sqrt{n}}}}`,
        R`{{sr|2}} \pm {{t|3}} \cdot \frac{ {{s|3}} }{ \sqrt{ {{n}} } } = {{sr|2}} \pm {{m|2}} = [\,{{lo|2}};\; {{hi|2}}\,]`],
      legenda: [
        ['sr', R`\bar{x}`, 'średnia z próby (przerywana linia)'],
        ['s', R`s`, 'odchylenie standardowe próby (ddof = 1)'],
        ['se', R`s/\sqrt{n}`, 'błąd standardowy SE — zielony pasek'],
        ['t', R`t`, 'mnożnik z rozkładu t-Studenta: zależy od poziomu ufności i n − 1'],
        ['m', R`t \cdot SE`, 'margines błędu — połowa szerokości belki'],
      ],
      python: R`import math

czasy = [{{dane}}]  #@xi
n = len(czasy)
sr = sum(czasy) / n  #@sr
s = math.sqrt(sum((x - sr) ** 2 for x in czasy) / (n - 1))   # ddof = 1  #@s
se = s / math.sqrt(n)  #@se
t = {{t4}}            # z tablicy t-Studenta: {{poz}}%, df = {{df}}  #@t
print(f"{sr - t * se:.2f} … {sr + t * se:.2f}")  #@m
#> {{lo4|2}} … {{hi4|2}}`,
    },
    wynika: {
      strefy: [
        { kolor: 'bad', gdy: { w: 'n', do: 6 }, html: '<b>n &lt; 6</b>: przedział bardzo szeroki i wrażliwy na każdą kropkę — wnioski tylko orientacyjne.' },
        { kolor: 'mid', gdy: [{ w: 'n', od: 6 }, { w: 'n', do: 30 }], html: '<b>n od 6 do 30</b>: używaj <b>t</b>, nie 1,96; sprawdź, czy nie ma mocno odstających kropek (przesuwają średnią i s).' },
        { kolor: 'good', gdy: { w: 'n', od: 30 }, html: '<b>n ≥ 30</b>: t ≈ z, przedział stabilny. Żeby zawęzić go 2 razy, potrzeba 4 razy więcej danych.' },
      ],
      praktyka: '<b>W praktyce DA:</b> raportuj średnią z przedziałem („31,2 min, 95% CI 28,6–33,8”) zamiast gołej liczby — od razu widać, czy różnica między dwoma grupami może być przypadkiem. Gdy przedziały dwóch grup mocno na siebie nachodzą, różnica raczej nie jest istotna (dokładnie sprawdza to test t). Na wykresach: słupki błędów (<code>sns.barplot</code> rysuje 95% CI domyślnie, <code>errorbar=("ci", 95)</code>). <b>W ML:</b> wynik walidacji krzyżowej też podawaj z rozrzutem (<code>scores.mean() ± scores.std()</code>). Planowanie próby: ile danych zebrać, żeby margines był ≤ E → n ≈ (z·σ/E)². <i>Dalej:</i> p-value i test t, przedział dla proporcji (test A/B), bootstrap.',
    },
    zadania: [
      { tresc: '<b>A.</b> Przy 95% uzyskaj margines mniejszy niż 2,5 minuty.', warunek: [{ w: 'poz', rowne: 95 }, { w: 'm', do: 2.5 }], stan: 'n = {{n}} · ±{{m|2}} min', ok: 'Więcej zamówień = dokładniejsza średnia.', podpowiedz: 'Zwiększaj n.' },
      { tresc: '<b>B.</b> Mając tylko n = 5 zamówień, wybierz poziom ufności, przy którym margines jest mniejszy niż 4 minuty. Jaką cenę za to płacisz?', warunek: [{ w: 'n', rowne: 5 }, { w: 'm', do: 4 }], stan: '{{poz}}% · ±{{m|2}} min', ok: 'Węższy przedział, ale za to myli się średnio w {{nie_poz}} próbach na 100.', podpowiedz: 'Niższy poziom ufności = węższa belka.' },
      { tresc: '<b>C.</b> s = 10 min, n = 25. Ile wynosi błąd standardowy SE?', odpowiedz: 2, tolerancja: 0.001, wyjasnienie: 'SE = s/√n = 10 ÷ 5 = 2 min. 95% przedział to mniej więcej średnia ± 2·SE = ± 4 min (dokładnie t = 2,064 przy df = 24, więc ± 4,13).', podpowiedz: 'Podziel s przez pierwiastek z n.' },
    ],
  });

  // ════════════════════ 6. p-VALUE I ISTOTNOŚĆ (test t: czy batonik waży 50 g?) ════════════════════
  const PV_X = [49.1, 50.3, 48.2, 49.8, 47.9, 50.6, 48.8, 49.5, 51.0, 48.4, 49.9, 47.6, 50.2, 49.0, 48.7, 50.8, 49.3, 48.1, 49.6, 50.1, 48.9, 47.8, 49.4, 50.5, 48.6, 49.2, 50.0, 48.3, 49.7, 51.2];
  const tpdf = (x, df) => Math.exp(lgam((df + 1) / 2) - lgam(df / 2) - 0.5 * Math.log(df * Math.PI) - (df + 1) / 2 * Math.log(1 + x * x / df));
  dodaj('metoda-30-testowanie-hipotez-testy-ab-6', 'pvalue', {
    start: () => ({ x: PV_X.slice(), n: 10, mu0: 50, alfa: 0.05 }),
    akcje: { reset: st => { st.x = PV_X.slice(); } },
    policz(st) {
      const n = +st.n, x = st.x.slice(0, n), mu0 = +st.mu0, a = +st.alfa, sr = pysum(x) / n, s = Math.sqrt(pysum(x.map(v => (v - sr) * (v - sr))) / (n - 1)), se = s / Math.sqrt(n), df = n - 1;
      const t = se ? (sr - mu0) / se : 0, p = ibeta(df / (df + t * t), df / 2, 0.5), tk = tppf(1 - a / 2, df), odrz = p < a ? 1 : 0;
      return { dane: x, n, mu0, alfa: a, sr, s, se, df, t, t_abs: Math.abs(t), p, p_proc: p * 100, tk, odrz, roz: sr - mu0, roz_abs: Math.abs(sr - mu0), ci_lo: sr - tk * se, ci_hi: sr + tk * se,
        decyzja: odrz ? _T('odrzucamy H0') : _T('brak podstaw do odrzucenia H0'), na1000: Math.round(p * 1000), na1000_txt: p < 0.0005 ? _T('mniej niż 1') : String(Math.round(p * 1000)), p_maly: p < 0.0001 ? 1 : 0, kier: sr < mu0 ? _T('lżejsze') : _T('cięższe') };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 520, L = mob ? 14 : 24, R = W - 14, H = 360; api.rozmiar(W, H);
        // góra: dane
        const xmn = 46, xmx = 53, sx = v => L + (v - xmn) / (xmx - xmn) * (R - L), Y1 = 70, ss = stos(w.dane.map(v => Math.round(v * 5) / 5));
        svg.appendChild(el('text', { x: L, y: 14, class: 'zw-tick' }, _F('waga batoników (g) — przerywana: deklarowane μ₀ = {0}, trójkąt: średnia', pl(w.mu0))));
        svg.appendChild(el('line', { x1: L, x2: R, y1: Y1, y2: Y1, stroke: K.muted }));
        for (let v = 46; v <= 53; v++) svg.appendChild(el('text', { x: sx(v), y: Y1 + 16, 'text-anchor': 'middle', class: 'zw-tick' }, v));
        svg.appendChild(el('line', { x1: sx(w.mu0), x2: sx(w.mu0), y1: 22, y2: Y1, stroke: K.rust, 'stroke-width': 2, 'stroke-dasharray': '5 4', 'data-cz': 'mu0' }));
        svg.appendChild(el('polygon', { points: sx(w.sr) + ',' + (Y1 + 2) + ' ' + (sx(w.sr) - 8) + ',' + (Y1 + 16) + ' ' + (sx(w.sr) + 8) + ',' + (Y1 + 16), fill: K.brass, stroke: K.brassD, 'data-cz': 'sr' }));
        svg.appendChild(el('rect', { x: sx(Math.max(xmn, w.ci_lo)), y: Y1 + 22, width: Math.max(1, sx(Math.min(xmx, w.ci_hi)) - sx(Math.max(xmn, w.ci_lo))), height: 6, rx: 3, fill: K.brassD, opacity: 0.6, 'data-cz': 'se' }));
        w.dane.forEach((v, i) => {
          const c = el('circle', { cx: sx(v), cy: Y1 - 6 - ss[i] * 9, r: 5, fill: K.blue, stroke: K.paper, 'stroke-width': 1.5, tabindex: 0, role: 'slider', class: 'zw-ciagnij', 'data-fokus': 'p' + i, 'data-cz': 'xi', 'aria-label': _F('batonik {0}: {1} g', i + 1, v), 'aria-valuenow': v });
          api.przeciagaj(c, X => { st.x[i] = Math.round(clamp(xmn + (X - L) / (R - L) * (xmx - xmn), 46, 53) * 10) / 10; });
          api.strzalki(c, d => { st.x[i] = Math.round(clamp(st.x[i] + d / 10, 46, 53) * 10) / 10; });
          svg.appendChild(c);
        });
        // dół: rozkład t przy założeniu H0
        const T2 = 130, B2 = H - 40, tm = 5, tx = v => L + (v + tm) / (2 * tm) * (R - L), ymax = tpdf(0, w.df) * 1.1, ty = v => B2 - v / ymax * (B2 - T2);
        svg.appendChild(el('text', { x: L, y: T2 - 14, class: 'zw-tick' }, _F('gdyby H0 była prawdą: rozkład t (df = {0}) — gdzie wypada nasze t?', w.df)));
        const ogon = (a, b) => { const p = []; for (let v = a; v <= b + 1e-9; v += 0.05) p.push(tx(v).toFixed(1) + ',' + ty(tpdf(v, w.df)).toFixed(1)); return tx(a).toFixed(1) + ',' + B2 + ' ' + p.join(' ') + ' ' + tx(b).toFixed(1) + ',' + B2; };
        const ta = Math.min(w.t_abs, tm);
        if (ta < tm) { svg.appendChild(el('polygon', { points: ogon(ta, tm), fill: LK.a('czerwony', .45), 'data-cz': 'p' })); svg.appendChild(el('polygon', { points: ogon(-tm, -ta), fill: LK.a('czerwony', .45), 'data-cz': 'p' })); }
        let d = ''; for (let v = -tm; v <= tm + 1e-9; v += 0.05) d += (d ? 'L' : 'M') + tx(v).toFixed(1) + ' ' + ty(tpdf(v, w.df)).toFixed(1);
        svg.appendChild(el('path', { d, fill: 'none', stroke: K.ink, 'stroke-width': 2 }));
        [-w.tk, w.tk].forEach(v => { if (Math.abs(v) < tm) svg.appendChild(el('line', { x1: tx(v), x2: tx(v), y1: T2 + 10, y2: B2, stroke: K.brassD, 'stroke-width': 1.5, 'stroke-dasharray': '4 4', 'data-cz': 'alfa' })); });
        if (w.tk < tm) svg.appendChild(el('text', { x: tx(w.tk) + 4, y: T2 + 20, class: 'zw-tick', fill: K.brassD, 'data-cz': 'alfa' }, _F('granica α = {0}: ±{1}', pl(w.alfa), pl(w.tk, 2))));
        svg.appendChild(el('line', { x1: L, x2: R, y1: B2, y2: B2, stroke: K.muted }));
        for (let v = -tm; v <= tm; v++) svg.appendChild(el('text', { x: tx(v), y: B2 + 16, 'text-anchor': 'middle', class: 'zw-tick' }, pl(v)));
        const xt = tx(clamp(w.t, -tm, tm));
        svg.appendChild(el('line', { x1: xt, x2: xt, y1: T2 + 30, y2: B2 + 4, stroke: K.rust, 'stroke-width': 3, 'data-cz': 't' }));
        svg.appendChild(el('text', { x: xt + (w.t > 2.5 ? -6 : 6), y: T2 + 44, 'text-anchor': w.t > 2.5 ? 'end' : 'start', class: 'zw-et', fill: K.rust, 'data-cz': 't' }, (Math.abs(w.t) > tm ? (w.t > 0 ? '→ ' : '← ') : '') + 't = ' + pl(w.t, 2) + ', p = ' + (w.p < 0.0001 ? (EN ? '< 0.0001' : '< 0,0001') : pl(w.p, 4))));
        svg.appendChild(el('text', { x: R, y: B2 + 32, 'text-anchor': 'end', class: 'zw-tick' }, _T('statystyka t')));
      },
    },
  }, {
    takze: ['pojecie-hipoteza-zerowa', 'pojecie-test-t-jednej-proby', 'pojecie-test-t'],
    zajawka: 'czy batonik waży deklarowane 50 g? test t, p-value jako pole ogonów, α i decyzja',
    lead: 'Na opakowaniu: „50 g”. Ważysz 10 batoników — średnio wychodzi 49,36 g. Producent oszukuje czy to przypadek (każdy batonik waży trochę inaczej)? Test t odpowiada pytaniem odwrotnym: <i>gdyby</i> naprawdę było średnio 50 g, jak często dostałbyś tak dużą różnicę przez czysty przypadek? Ta częstość to <b>p-value</b>.',
    przewidz: { pytanie: 'Ważysz nie 10, a 30 batoników — średnia podobna (ok. 49,35 g). Co stanie się z p-value?', opcje: ['wzrośnie', 'spadnie', 'nie zmieni się'], poprawna: 1, ustaw: { n: 30, mu0: 50 },
      wyjasnienie: 'p = {{p|4}} (wcześniej przy n = 10 było ok. 0,09). Ta sama różnica przy większej próbie jest dużo mniej prawdopodobna „przez przypadek”, bo SE = s/√n maleje, a t = różnica ÷ SE rośnie (teraz {{t|2}}).' },
    obraz_tytul: 'zmieniaj n, deklarowaną wagę μ₀ i próg α; przeciągaj batoniki',
    obraz_opis: 'U góry wagi batoników z deklarowaną wagą i średnią, na dole rozkład t z zacieniowanymi ogonami równymi p-value',
    podpis: '<b>U góry</b> — Twoje batoniki, <b class="k-czerwony">przerywana linia</b> = deklarowane μ₀, <b class="k-zloty-ciemny">trójkąt</b> = średnia, belka pod nim = przedział ufności. <b>Na dole</b> — jak rozkładałoby się t, gdyby H0 była prawdą. <b class="k-czerwony">Czerwone ogony</b> = p-value (pole „równie albo bardziej skrajnych” wyników). Przerywane pionowe = granice dla α.',
    kontrolki: [
      { param: 'n', typ: 'suwak', wartosci: [5, 10, 15, 20, 30], wartosc: 10, etykieta: 'ile batoników n' },
      { param: 'mu0', typ: 'suwak', min: 47, max: 52, krok: 0.5, wartosc: 50, etykieta: 'deklarowane μ₀', jednostka: ' g' },
      { param: 'alfa', typ: 'przelacznik', etykieta: 'próg α:', opcje: [['0,01', 0.01], ['0,05', 0.05], ['0,10', 0.1]], wartosc: 0.05 },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ wróć do danych' },
    ],
    liczby: [
      { et: 'średnia − μ₀', w: '{{roz|3}}', pod: 'x̄ = {{sr|3}} g', cz: 'sr' },
      { et: 'błąd standardowy SE', w: '{{se|3}}', pod: 's = {{s|3}}, n = {{n}}', cz: 'se' },
      { et: 't = różnica ÷ SE', w: '{{t|3}}', pod: 'df = {{df}}', cz: 't' },
      { et: 'p-value', w: '{{p|4}}', pod: '{{decyzja}} (α = {{alfa}})', cz: 'p' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'odrz', rowne: 1 }, kolor: 'bad', tekst: '<b>p = {{p|4}} &lt; α = {{alfa}} → odrzucamy H0.</b> Gdyby batoniki naprawdę ważyły średnio {{mu0}} g, tak dużą różnicę ({{roz_abs|2}} g) dostałbyś przypadkiem średnio w {{na1000_txt}} na 1000 prób. To za rzadko, żeby wierzyć w przypadek — batoniki są {{kier}} niż deklaracja.' },
        { kolor: 'mid', tekst: '<b>p = {{p|4}} ≥ α = {{alfa}} → brak podstaw do odrzucenia H0.</b> Różnicę {{roz_abs|2}} g przy n = {{n}} łatwo dostać przypadkiem (ok. {{na1000_txt}} razy na 1000). To NIE dowodzi, że jest dokładnie {{mu0}} g — może po prostu za mało ważyłeś.' },
      ],
      akapity: [
        '<b>Sens.</b> Zaczynamy od „nudnej” hipotezy H0: <i>średnia = {{mu0}} g, różnica to przypadek</i>. Liczymy, jak daleko od niej jest nasz wynik w jednostkach niepewności: t = (x̄ − μ₀) ÷ SE = {{roz|3}} ÷ {{se|3}} = <b>{{t|2}}</b>. Im dalej od zera, tym mniej pasuje do H0.',
        '<b>p-value</b> = pole czerwonych ogonów: jaka część wyników „gdyby H0 była prawdą” jest równie albo bardziej skrajna niż nasze t. Teraz {{p_proc|2}}%. Małe p = nasz wynik byłby bardzo dziwny przy H0.',
        '<b>α to umowa z góry</b> (najczęściej 0,05): jeśli p &lt; α, odrzucamy H0. Uwaga: przy α = 0,05 co 20. test „znajdzie” różnicę, której nie ma (błąd I rodzaju). Mniejsze α = rzadziej fałszywy alarm, ale łatwiej przegapić prawdziwą różnicę.',
        '<b>Wniosek.</b> p-value NIE jest „szansą, że H0 jest prawdziwa” ani miarą, jak duża jest różnica. Zawsze podawaj też samą różnicę z przedziałem ufności: tu {{ci_lo|2}} … {{ci_hi|2}} g.',
      ],
    },
    biblioteka: {
      intro: 'Test t dla jednej próby to <code>stats.ttest_1samp</code> — zwraca t i p naraz:',
      kod: R`import numpy as np
from scipy import stats

waga = np.array([{{dane}}])  #@xi
wynik = stats.ttest_1samp(waga, popmean={{mu0}})  #@mu0 t p
print(f"t = {wynik.statistic:.3f}, p = {wynik.pvalue:.4f}")
#> t = {{t|3}}, p = {{p|4}}
print("odrzucamy H0" if wynik.pvalue < {{alfa}} else "brak podstaw do odrzucenia H0")  #@alfa
#> {{decyzja}}`,
      opis: 'Test jednostronny („czy LŻEJSZE niż 50 g?”): <code>alternative="less"</code> — p wtedy liczy tylko jeden ogon. Dwie grupy (A/B): <code>stats.ttest_ind(a, b, equal_var=False)</code>. Przedział ufności średniej: <code>wynik.confidence_interval(0.95)</code>.',
    },
    wzor: {
      tex: [R`\cz{t}{t} = \frac{\cz{sr}{\bar{x}} - \cz{mu0}{\mu_0}}{\cz{se}{s/\sqrt{n}}} \qquad \cz{p}{p} = P\big(|T_{n-1}| \ge |t|\big) \qquad \text{odrzuć } H_0 \iff p < \cz{alfa}{\alpha}`,
        R`t = \frac{ {{sr|3}} - {{mu0}} }{ {{se|3}} } = {{t|3}} \qquad p = {{p|4}}`],
      legenda: [
        ['sr', R`\bar{x}`, 'średnia z próby (trójkąt)'],
        ['mu0', R`\mu_0`, 'wartość z hipotezy zerowej — deklaracja producenta'],
        ['se', R`s/\sqrt{n}`, 'błąd standardowy średniej'],
        ['t', R`t`, 'statystyka testowa — czerwona kreska na dole'],
        ['p', R`p`, 'p-value: pole obu ogonów za ±|t|'],
        ['alfa', R`\alpha`, 'próg istotności (przerywane granice)'],
      ],
      python: R`import math

waga = [{{dane}}]  #@xi
n = len(waga)
sr = sum(waga) / n  #@sr
s = math.sqrt(sum((x - sr) ** 2 for x in waga) / (n - 1))
t = (sr - {{mu0}}) / (s / math.sqrt(n))  #@t se mu0
df = n - 1
def gestosc(x):                   # krzywa rozkładu t (df stopni swobody)
    c = math.gamma((df + 1) / 2) / (math.sqrt(df * math.pi) * math.gamma(df / 2))
    return c * (1 + x * x / df) ** (-(df + 1) / 2)
k = 2000; h = abs(t) / k          # pole od 0 do |t| metodą Simpsona (paseczki)
pole = h / 3 * sum((1 if i in (0, k) else 4 if i % 2 else 2) * gestosc(i * h) for i in range(k + 1))
p = 1 - 2 * pole                  # oba ogony za ±|t|  #@p
print(f"{t:.3f} {p:.4f}")
#> {{t|3}} {{p|4}}`,
    },
    wynika: {
      strefy: [
        { kolor: 'bad', gdy: { w: 'p', do: 0.01 }, html: '<b>p &lt; 0,01</b>: bardzo mocny sygnał przeciw H0. Sprawdź jeszcze, czy różnica jest <i>duża w praktyce</i> (0,3 g na batoniku to może być nic).' },
        { kolor: 'mid', gdy: [{ w: 'p', od: 0.01 }, { w: 'p', do: 0.1 }], html: '<b>p od 0,01 do 0,1</b>: strefa szara — wynik zależy od przyjętego α. Nie ogłaszaj sukcesu przy p = 0,049 i porażki przy 0,051; zbierz więcej danych.' },
        { kolor: 'good', gdy: { w: 'p', od: 0.1 }, html: '<b>p ≥ 0,1</b>: dane dobrze pasują do H0. „Brak dowodu różnicy” to nie „dowód braku różnicy” — przy małym n test ma małą moc.' },
      ],
      praktyka: '<b>W praktyce DA:</b> p-value pojawia się w testach A/B (<code>ttest_ind</code>, chi-kwadrat), w tabelach regresji (kolumna <code>P&gt;|t|</code> w statsmodels) i przy korelacji (<code>stats.pearsonr</code>). Trzy pułapki: (1) wiele testów naraz → fałszywe odkrycia (korekta Bonferroniego: α ÷ liczba testów), (2) ogromne n → nawet malutka różnica wychodzi „istotna”, (3) zaglądanie w wynik co dzień i zatrzymanie testu, gdy p spadnie poniżej 0,05. <b>W ML:</b> porównując dwa modele na tych samych foldach, możesz użyć testu t dla par (<code>stats.ttest_rel</code>) na wynikach CV. <i>Dalej:</i> test t dla dwóch grup, test A/B (chi-kwadrat), moc testu i wielkość próby.',
    },
    zadania: [
      { tresc: '<b>A.</b> Przy n = 30 i α = 0,05 ustaw deklarację μ₀ tak, żeby test NIE odrzucał H0.', warunek: [{ w: 'n', rowne: 30 }, { w: 'alfa', rowne: 0.05 }, { w: 'odrz', rowne: 0 }], stan: 'μ₀ = {{mu0}} · p = {{p|4}}', ok: 'Takie μ₀ leży w 95% przedziale ufności ({{ci_lo|2}} … {{ci_hi|2}}) — test i przedział mówią to samo.', podpowiedz: 'Ustaw μ₀ blisko średniej z 30 batoników.' },
      { tresc: '<b>B.</b> Przy μ₀ = 50 i α = 0,05 znajdź najmniejsze n, przy którym test odrzuca H0.', warunek: [{ w: 'mu0', rowne: 50 }, { w: 'alfa', rowne: 0.05 }, { w: 'odrz', rowne: 1 }, { w: 'n', do: 16 }], stan: 'n = {{n}} · p = {{p|4}}', ok: 'Ta sama mała różnica staje się „istotna”, gdy masz dość danych.', podpowiedz: 'Zwiększaj n o jeden krok i patrz na p.' },
      { tresc: '<b>C.</b> x̄ = 48 g, μ₀ = 50 g, SE = 0,5 g. Ile wynosi t?', odpowiedz: -4, tolerancja: 0.001, wyjasnienie: 't = (48 − 50) ÷ 0,5 = −4. Cztery błędy standardowe od H0 — p wyjdzie bardzo małe.', podpowiedz: 'Różnica podzielona przez SE (zwróć uwagę na znak).' },
    ],
  });

  // ════════════════════ 7. MACIERZ POMYŁEK I PRÓG (filtr spamu, 20 maili) ════════════════════
  const PR_Y = [1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0];
  const PR_P = [0.97, 0.88, 0.04, 0.84, 0.47, 0.42, 0.13, 0.62, 0.77, 0.22, 0.58, 0.09, 0.38, 0.33, 0.02, 0.18, 0.91, 0.29, 0.68, 0.07];
  const PROGI = [0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95];
  function macierz(y, p, prog) {
    let tp = 0, fp = 0, fn = 0, tn = 0; y.forEach((t, i) => { const d = p[i] >= prog ? 1 : 0; if (t && d) tp++; else if (!t && d) fp++; else if (t) fn++; else tn++; });
    const prec = tp + fp ? tp / (tp + fp) : 0, rec = tp + fn ? tp / (tp + fn) : 0, f1 = prec + rec ? 2 * prec * rec / (prec + rec) : 0;
    return { tp, fp, fn, tn, prec, rec, f1, acc: (tp + tn) / y.length, fpr: fp + tn ? fp / (fp + tn) : 0 };
  }
  // wydruk tablicy 2D jak NumPy (wyrównanie do najszerszej liczby)
  const npMat = M => { const s = Math.max(...M.flat().map(v => String(v).length)); return M.map((r, i) => (i ? ' [' : '[[') + r.map(v => String(v).padStart(s)).join(' ') + ']').join('\n') + ']'; };
  dodaj('metoda-ml-klasyfikacja-poglebienie-2', 'prog', {
    start: () => ({ p: PR_P.slice(), prog: 0.5 }),
    akcje: { reset: st => { st.p = PR_P.slice(); st.prog = 0.5; } },
    policz(st) {
      const prog = +st.prog, m = macierz(PR_Y, st.p, prog), krzywa = PROGI.map(t => ({ t, ...macierz(PR_Y, st.p, t) }));
      const najF1 = krzywa.reduce((a, b) => b.f1 > a.f1 + 1e-12 ? b : a);
      return { y: PR_Y, proba: st.p, prog, ...m, krzywa, cm_txt: npMat([[m.tn, m.fp], [m.fn, m.tp]]).split('\n').join('\n#> '),   // wiele linii wydruku → każda z „#> ”
        pred: st.p.map(v => v >= prog ? 1 : 0), n_spam: PR_Y.filter(v => v).length, n_ok: PR_Y.filter(v => !v).length,
        prec_proc: m.prec * 100, rec_proc: m.rec * 100, acc_proc: m.acc * 100, naj_prog: najF1.t, naj_f1: najF1.f1, zgl: m.tp + m.fp };
    },
    dodatek(st, w) {
      const k = (v, et, kol, cz) => '<td data-cz="' + cz + '" style="background:' + kol + ';color:var(--lab-papier);font-weight:700;text-align:center">' + v + '<br><small style="font-weight:400">' + et + '</small></td>';
      return '<div class="zw-tab-wrap"><table class="zw-tab" style="min-width:260px"><tr><th>' + _T('prawda ↓ / model →') + '</th><th style="text-align:center">' + _T('0 (zwykły)') + '</th><th style="text-align:center">1 (spam)</th></tr>'
        + '<tr><td>' + _T('0 (zwykły)') + '</td>' + k(w.tn, _T('TN — dobrze przepuszczony'), LK.szary, 'tn') + k(w.fp, _T('FP — fałszywy alarm'), LK.pomaranczowy, 'fp prec') + '</tr>'
        + '<tr><td>1 (spam)</td>' + k(w.fn, _T('FN — przegapiony spam'), LK.czerwony, 'fn rec') + k(w.tp, _T('TP — złapany spam'), LK.zielony, 'tp prec rec') + '</tr></table></div>'
        + '<p class="zw-pasek-opis">' + _T('Tak samo układa liczby <code>confusion_matrix(y, y_pred)</code>: wiersz = prawda, kolumna = odpowiedź modelu.') + '</p>';
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 520, L = mob ? 20 : 92, R = W - 16, H = 352; api.rozmiar(W, H);
        const sx = v => L + v * (R - L), ix = X => clamp((X - L) / (R - L), 0, 1), Y1 = 62, Y0 = 124, BOT = 152;
        svg.appendChild(el('rect', { x: sx(w.prog), y: 24, width: R - sx(w.prog), height: BOT - 24, fill: LK.a('czerwony', .07) }));
        svg.appendChild(el('text', { x: R - 4, y: 36, 'text-anchor': 'end', class: 'zw-tick', fill: K.rust }, _T('model mówi: SPAM →')));
        svg.appendChild(el('text', { x: sx(w.prog) - 6, y: 36, 'text-anchor': 'end', class: 'zw-tick' }, mob ? '' : _T('← model mówi: zwykły')));
        [[Y1, 'spam (1)'], [Y0, _T('zwykły (0)')]].forEach(([y, t]) => { svg.appendChild(el('line', { x1: L, x2: R, y1: y, y2: y, stroke: K.line })); if (!mob) svg.appendChild(el('text', { x: L - 8, y: y + 4, 'text-anchor': 'end', class: 'zw-tick' }, t)); });
        svg.appendChild(el('line', { x1: L, x2: R, y1: BOT, y2: BOT, stroke: K.muted }));
        for (let v = 0; v <= 10; v += mob ? 2 : 1) svg.appendChild(el('text', { x: sx(v / 10), y: BOT + 15, 'text-anchor': 'middle', class: 'zw-tick' }, pl(v / 10)));
        svg.appendChild(el('text', { x: R, y: BOT + 30, 'text-anchor': 'end', class: 'zw-tick' }, _T('prawdopodobieństwo spamu wg modelu (predict_proba)')));
        const kol = { tp: K.moss, fn: K.rust, fp: LK.pomaranczowy, tn: K.muted };
        w.proba.forEach((v, i) => {
          const t = w.y[i], d = w.pred[i], typ = t && d ? 'tp' : (!t && d ? 'fp' : (t ? 'fn' : 'tn')), y = t ? Y1 : Y0;
          const g = el('g', { tabindex: 0, role: 'slider', class: 'zw-ciagnij', 'data-fokus': 'm' + i, 'aria-label': (t ? 'spam' : _T('zwykły mail')) + ': ' + v, 'aria-valuenow': v });
          g.appendChild(el('circle', { cx: sx(v), cy: y + ((i % 3) - 1) * 9, r: 7.5, fill: kol[typ], stroke: K.paper, 'stroke-width': 2, 'data-cz': typ + (typ === 'tp' ? ' prec rec' : typ === 'fp' ? ' prec' : typ === 'fn' ? ' rec' : '') }));
          if (typ === 'fp' || typ === 'fn') g.appendChild(el('text', { x: sx(v), y: y + ((i % 3) - 1) * 9 + 4, 'text-anchor': 'middle', style: 'font-size:10px;font-weight:700', fill: K.paper, 'pointer-events': 'none' }, '!'));
          api.przeciagaj(g, X => { st.p[i] = Math.round(ix(X) * 100) / 100; });
          api.strzalki(g, dd => { st.p[i] = Math.round(clamp(st.p[i] + dd / 100, 0, 1) * 100) / 100; });
          svg.appendChild(g);
        });
        svg.appendChild(el('line', { x1: sx(w.prog), x2: sx(w.prog), y1: 20, y2: BOT + 4, stroke: K.ink, 'stroke-width': 2.5, 'data-cz': 'prog' }));
        svg.appendChild(el('text', { x: sx(w.prog), y: 14, 'text-anchor': 'middle', class: 'zw-et', fill: K.ink, 'data-cz': 'prog' }, _F('próg {0}', pl(w.prog, 2))));
        // precision i recall dla wszystkich progów
        const T2 = 214, B2 = H - 14, sy = v => B2 - v * (B2 - T2);
        svg.appendChild(el('text', { x: L, y: T2 - 8, class: 'zw-tick' }, _T('precision (niebieska) i recall (zielona) przy każdym progu')));
        [0, 0.5, 1].forEach(v => { svg.appendChild(el('line', { x1: L, x2: R, y1: sy(v), y2: sy(v), stroke: K.line, 'stroke-width': 0.6 })); svg.appendChild(el('text', { x: L - 6, y: sy(v) + 4, 'text-anchor': 'end', class: 'zw-tick' }, pl(v))); });
        [['prec', K.blue], ['rec', K.moss]].forEach(([k, c]) => svg.appendChild(el('path', { d: w.krzywa.map((r, i) => (i ? 'L' : 'M') + sx(r.t).toFixed(1) + ' ' + sy(r[k]).toFixed(1)).join(''), fill: 'none', stroke: c, 'stroke-width': 2.2, 'data-cz': k })));
        svg.appendChild(el('line', { x1: sx(w.prog), x2: sx(w.prog), y1: T2, y2: B2, stroke: K.ink, 'stroke-width': 1.5, 'stroke-dasharray': '4 3', 'data-cz': 'prog' }));
        svg.appendChild(el('circle', { cx: sx(w.prog), cy: sy(w.prec), r: 5, fill: K.blue, 'data-cz': 'prec' })); svg.appendChild(el('circle', { cx: sx(w.prog), cy: sy(w.rec), r: 5, fill: K.moss, 'data-cz': 'rec' }));
      },
    },
  }, {
    takze: ['metoda-ml-confusion-matrix-fn', 'pojecie-macierz-pomylek', 'pojecie-prog-decyzyjny', 'metoda-slownik-idiomy-klasyfikacja-3', 'metoda-ml-confusion-matrix-fn', 'metoda-ml-confusion-matrix-fn', 'metoda-ml-klasyfikacja-poglebienie-5', 'pojecie-precyzja-czulosc', 'pojecie-dokladnosc'],
    zajawka: 'filtr spamu: przesuwasz próg i patrzysz, jak przesypują się TP, FP, FN, TN oraz precision i recall',
    lead: 'Model nie mówi „spam” albo „nie spam” — mówi „to jest spam na 0,62”. Decyzję podejmujesz Ty, wybierając <b>próg</b>: wszystko od progu w górę idzie do folderu spam. Niski próg łapie więcej spamu, ale wrzuca tam też ważne maile. Wysoki — odwrotnie. Macierz pomyłek pokazuje dokładnie, ile czego się pomyliło.',
    przewidz: { pytanie: 'Obniżasz próg z 0,5 do 0,3. Co się stanie?', opcje: ['złapiesz więcej spamu, ale będzie więcej fałszywych alarmów', 'mniej fałszywych alarmów', 'nic się nie zmieni'], poprawna: 0, ustaw: { prog: 0.3 },
      wyjasnienie: 'Przy progu 0,3: złapany spam (TP) {{tp}} z {{n_spam}}, recall {{rec|3}}; ale fałszywych alarmów (FP) jest już {{fp}}, a precision spadła do {{prec|3}}. Obie miary ciągną w przeciwne strony.' },
    obraz_tytul: 'przesuwaj próg (suwak), przeciągaj maile po osi',
    obraz_opis: 'Maile na osi prawdopodobieństwa spamu, w dwóch rzędach według prawdziwej klasy, z linią progu i wykresem precision i recall',
    podpis: '<b>Górny rząd</b> — prawdziwy spam, <b>dolny</b> — zwykłe maile. Wszystko na prawo od kreski model wrzuca do spamu. <b class="k-zielony">Zielone</b> = złapany spam (TP), <b class="k-czerwony">czerwone „!”</b> = przegapiony spam (FN), <b class="k-pomaranczowy">pomarańczowe „!”</b> = zwykły mail w spamie (FP), szare = dobrze przepuszczone (TN). Na dole: precision i recall dla każdego progu.',
    kontrolki: [
      { param: 'prog', typ: 'suwak', wartosci: PROGI, wartosc: 0.5, etykieta: 'próg decyzji' },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ próg 0,5 i pierwotne maile' },
    ],
    liczby: [
      { et: 'precision', w: '{{prec|3}}', pod: 'z {{zgl}} w spamie — {{tp}} to spam', cz: 'prec' },
      { et: 'recall', w: '{{rec|3}}', pod: 'złapane {{tp}} z {{n_spam}} spamów', cz: 'rec' },
      { et: 'F1', w: '{{f1|3}}', pod: 'najlepsze F1 przy progu {{naj_prog}}', cz: 'prec rec' },
      { et: 'accuracy', w: '{{acc|3}}', pod: 'trafione {{acc_proc|0}}% maili', cz: 'tp tn' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'fn', od: 4 }, kolor: 'bad', tekst: '<b>Za dużo przegapionego spamu: {{fn}} z {{n_spam}}</b> (recall {{rec|2}}). Próg {{prog}} jest wysoki — model wrzuca do spamu tylko maile, których jest bardzo pewny.' },
        { gdy: { w: 'fp', od: 3 }, kolor: 'bad', tekst: '<b>Zwykłych maili w spamie: {{fp}}</b> (precision {{prec|2}}). Próg {{prog}} jest niski: łapiesz {{tp}} z {{n_spam}} spamów, ale kosztem ważnych wiadomości.' },
        { kolor: 'good', tekst: '<b>Rozsądny kompromis:</b> {{tp}} z {{n_spam}} spamów złapanych, {{fp}} fałszywych alarmów, F1 = {{f1|3}}.' },
      ],
      akapity: [
        '<b>Sens.</b> Cztery pola macierzy to cztery możliwe historie maila: złapany spam (TP = {{tp}}), przegapiony spam (FN = {{fn}}), zwykły mail w spamie (FP = {{fp}}) i zwykły mail w skrzynce (TN = {{tn}}). Z tych liczb liczy się prawie każdą miarę.',
        '<b>Precision</b> = TP ÷ (TP + FP) = „z tego, co trafiło do spamu, ile to spam” = {{tp}} ÷ {{zgl}} = {{prec|3}}. <b>Recall</b> = TP ÷ (TP + FN) = „z całego spamu, ile złapaliśmy” = {{tp}} ÷ {{n_spam}} = {{rec|3}}. Przesuwając próg, wymieniasz jedno na drugie.',
        '<b>Accuracy myli przy niezbalansowanych klasach.</b> Model, który nic nie uznaje za spam, ma tu accuracy {{n_ok}}/20 = 0,6 — a nie złapał nic. Dlatego patrz na precision, recall i F1 (średnią harmoniczną obu).',
        '<b>Wniosek.</b> Próg 0,5 to tylko domyślna umowa. Wybierz go według kosztów: w filtrze spamu gorszy jest FP (zgubiony ważny mail) → próg wyżej; w badaniu na chorobę gorszy jest FN → próg niżej.',
      ],
    },
    biblioteka: {
      intro: 'W sklearn próg stosujesz sam na <code>predict_proba</code> (samo <code>predict</code> zawsze używa 0,5):',
      kod: R`import numpy as np
from sklearn.metrics import confusion_matrix, precision_score, recall_score, f1_score

y = np.array([{{y}}])               # prawda: 1 = spam
proba = np.array([{{proba}}])        # model.predict_proba(X)[:, 1]  #@prog
y_pred = (proba >= {{prog}}).astype(int)  #@prog
print(confusion_matrix(y, y_pred))  #@tp fp fn tn
#> {{cm_txt}}
print(f"precision {precision_score(y, y_pred, zero_division=0):.3f}")  #@prec
#> precision {{prec|3}}
print(f"recall {recall_score(y, y_pred):.3f}")  #@rec
#> recall {{rec|3}}
print(f"F1 {f1_score(y, y_pred, zero_division=0):.3f}")
#> F1 {{f1|3}}`,
      opis: 'Wszystkie miary naraz: <code>classification_report(y, y_pred)</code>. Wykres macierzy: <code>ConfusionMatrixDisplay.from_predictions(y, y_pred)</code>. Próg dla wielu wartości naraz: <code>precision_recall_curve(y, proba)</code> — to dolny wykres.',
    },
    wzor: {
      tex: [R`\cz{prec}{\text{precision}} = \frac{\cz{tp}{TP}}{\cz{tp}{TP} + \cz{fp}{FP}} \qquad \cz{rec}{\text{recall}} = \frac{\cz{tp}{TP}}{\cz{tp}{TP} + \cz{fn}{FN}} \qquad F_1 = \frac{2\cdot P\cdot R}{P + R} \qquad \hat{y} = [\,p \ge \cz{prog}{\text{próg}}\,]`,
        R`P = \frac{ {{tp}} }{ {{tp}} + {{fp}} } = {{prec|3}} \qquad R = \frac{ {{tp}} }{ {{tp}} + {{fn}} } = {{rec|3}} \qquad F_1 = {{f1|3}}`],
      legenda: [
        ['tp', R`TP`, 'złapany spam (zielone kropki)'],
        ['fp', R`FP`, 'fałszywy alarm — zwykły mail w spamie'],
        ['fn', R`FN`, 'przegapiony spam'],
        ['tn', R`TN`, 'zwykły mail dobrze przepuszczony'],
        ['prog', R`\text{próg}`, 'od tej wartości predict_proba model mówi „1”'],
        ['prec', R`P`, 'precision — czystość folderu spam'],
        ['rec', R`R`, 'recall — kompletność: ile spamu złapano'],
      ],
      python: R`y = [{{y}}]
proba = [{{proba}}]
prog = {{prog}}  #@prog
tp = fp = fn = tn = 0
for prawda, p in zip(y, proba):
    decyzja = 1 if p >= prog else 0
    if prawda == 1 and decyzja == 1: tp += 1  #@tp
    elif prawda == 0 and decyzja == 1: fp += 1  #@fp
    elif prawda == 1: fn += 1  #@fn
    else: tn += 1  #@tn
precision = tp / (tp + fp) if tp + fp else 0  #@prec
recall = tp / (tp + fn)  #@rec
print(tp, fp, fn, tn, f"{precision:.3f} {recall:.3f}")
#> {{tp}} {{fp}} {{fn}} {{tn}} {{prec|3}} {{rec|3}}`,
    },
    wynika: {
      strefy: [
        { kolor: 'mid', gdy: { w: 'prog', do: 0.35 }, html: '<b>Niski próg</b>: wysoki recall, niska precision — dobre, gdy przegapienie jest drogie (choroba, oszustwo kartą, awaria).' },
        { kolor: 'good', gdy: [{ w: 'prog', od: 0.35 }, { w: 'prog', do: 0.65 }], html: '<b>Próg w okolicy 0,5</b>: kompromis. Wybierz konkretną wartość, maksymalizując F1 albo licząc koszt błędów.' },
        { kolor: 'mid', gdy: { w: 'prog', od: 0.65 }, html: '<b>Wysoki próg</b>: wysoka precision, niski recall — dobre, gdy fałszywy alarm jest drogi (filtr spamu, blokada konta, drogi telefon do klienta).' },
      ],
      praktyka: '<b>W praktyce ML:</b> próg dobiera się na zbiorze walidacyjnym (nie testowym!) — np. <code>precision_recall_curve</code> i wybór progu z najlepszym F1 albo z recall ≥ 0,9. Potem: <code>y_pred = (model.predict_proba(X_test)[:, 1] &gt;= prog).astype(int)</code>. Dla miary niezależnej od progu: ROC AUC (<code>roc_auc_score(y, proba)</code>) i average precision. Przy niezbalansowanych klasach pomagają też <code>class_weight="balanced"</code> i <code>stratify=y</code> w podziale. <i>Dalej:</i> krzywe ROC i PR, kalibracja prawdopodobieństw, macierz dla wielu klas.',
    },
    zadania: [
      { tresc: '<b>A.</b> Ustaw próg tak, żeby złapać CAŁY spam (recall = 1) przy jak najmniejszej liczbie fałszywych alarmów.', warunek: [{ w: 'rec', od: 1 }, { w: 'fp', do: 5 }], stan: 'próg {{prog}} · recall {{rec|3}} · FP = {{fp}}', ok: 'Cały spam złapany — ale w spamie są też zwykłe maile: {{fp}}.', podpowiedz: 'Najsłabiej oceniony spam ma 0,33 — próg musi być nie wyżej.' },
      { tresc: '<b>B.</b> Znajdź próg, przy którym w spamie nie ma ANI JEDNEGO zwykłego maila (precision = 1), a złapany jest jak najwięcej spamu.', warunek: [{ w: 'prec', od: 1 }, { w: 'tp', od: 2 }], stan: 'próg {{prog}} · precision {{prec|3}} · złapane {{tp}} z {{n_spam}}', ok: 'Czysty folder spam, ale część spamu przeszła.', podpowiedz: 'Najwyżej oceniony zwykły mail ma 0,88.' },
      { tresc: '<b>C.</b> TP = 6, FP = 2, FN = 4. Ile wynosi precision?', odpowiedz: 0.75, tolerancja: 0.001, wyjasnienie: 'precision = TP ÷ (TP + FP) = 6 ÷ 8 = 0,75. Recall = 6 ÷ (6 + 4) = 0,6.', podpowiedz: 'Z tego, co model nazwał „1”, ile było naprawdę „1”.' },
    ],
  });

  // ════════════════════ 8. PRZEUCZENIE (bias–wariancja, wielomian stopnia d) ════════════════════
  const PU_X = [0.03, 0.12, 0.21, 0.33, 0.42, 0.52, 0.61, 0.72, 0.83, 0.96];
  const PU_Y = { A: [0.23, 0.55, 0.87, 0.27, 0.93, 0.16, -0.72, -0.79, -0.81, -0.39], B: [0.43, 0.61, 0.89, 0.68, 0.6, -0.15, -0.5, -1.13, -0.84, -0.47] };
  const PU_XT = [0.05, 0.12, 0.18, 0.25, 0.31, 0.38, 0.44, 0.51, 0.58, 0.64, 0.71, 0.77, 0.84, 0.9, 0.97];
  const PU_YT = [0.52, 0.73, 0.99, 1.1, 0.68, 0.88, 0.88, -0.47, -0.91, -1.15, -0.76, -0.96, -0.57, -0.41, -0.13];
  // dokładnie ten sam rachunek co „czysty Python”: cechy 1, t, t², … (t = 2x − 1), równania normalne, eliminacja Gaussa
  const puCechy = (x, d) => { const t = 2 * x - 1, r = []; let p = 1.0; for (let k = 0; k <= d; k++) { r.push(p); p *= t; } return r; };
  function puFit(xs, ys, d, xt = PU_XT, yt = PU_YT) {
    const X = xs.map(x => puCechy(x, d)), k = d + 1;
    let A = [...Array(k)].map((_, i) => [...Array(k)].map((_, j) => pysum(X.map(r => r[i] * r[j]))).concat([pysum(X.map((r, n) => r[i] * ys[n]))]));
    for (let c = 0; c < k; c++) {
      let m = c; for (let i = c + 1; i < k; i++) if (Math.abs(A[i][c]) > Math.abs(A[m][c])) m = i;
      const tmp = A[c]; A[c] = A[m]; A[m] = tmp;
      for (let i = c + 1; i < k; i++) { const f = A[i][c] / A[c][c]; A[i] = A[i].map((a, j) => a - f * A[c][j]); }
    }
    const w = new Array(k).fill(0);
    for (let i = k - 1; i >= 0; i--) { const s = []; for (let j = i + 1; j < k; j++) s.push(A[i][j] * w[j]); w[i] = (A[i][k] - pysum(s)) / A[i][i]; }
    const f = x => pysum(w.map((a, j) => a * puCechy(x, d)[j]));
    const mse = (xx, yy) => pysum(xx.map((x, n) => { const e = f(x) - yy[n]; return e * e; })) / xx.length;
    return { w, f, tr: mse(xs, ys), te: mse(xt, yt) };
  }
  const PU_ST = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  dodaj('metoda-ml-generalizacja-cv-leakage-4', 'przeuczenie', {
    start: () => ({ d: 1, proba: 'A', druga: 1 }),
    policz(st) {
      const d = +st.d, P = st.proba === 'B' ? 'B' : 'A', Q = P === 'A' ? 'B' : 'A', wszystkie = PU_ST.map(k => ({ k, a: puFit(PU_X, PU_Y[P], k), b: puFit(PU_X, PU_Y[Q], k) }));
      const m = wszystkie[d - 1], siatka = []; for (let x = 0; x <= 1.0001; x += 0.02) siatka.push(x);
      const rozjazd = mean(siatka.map(x => (m.a.f(x) - m.b.f(x)) ** 2)), najl = wszystkie.reduce((a, b) => b.a.te < a.a.te ? b : a);
      return { d, proba: P, druga: +st.druga, x_tr: PU_X, y_tr: PU_Y[P], x_te: PU_XT, y_te: PU_YT, wsz: wszystkie, fA: m.a.f, fB: m.b.f, tr: m.a.tr, te: m.a.te, roznica: m.a.te - m.a.tr,
        iloraz_txt: m.a.tr > 1e-6 ? _F('{0} razy', pl(m.a.te / m.a.tr, 0)) : _T('wielokrotnie'), rozjazd, naj_k: najl.k, naj_te: najl.a.te, n_w: d + 1, n_tr: PU_X.length, tr_b: m.b.tr, te_b: m.b.te,
        stan_txt: m.a.te > 0.2 && m.a.tr > 0.1 ? _T('niedouczenie (za prosty)') : (m.a.tr < 0.01 && m.a.te > 0.3 ? _T('przeuczenie (wykuł na pamięć)') : _T('w sam raz')) };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 520, L = mob ? 34 : 44, R = W - 14, H = 420; api.rozmiar(W, H);
        const T = 16, B = 250, sx = v => L + v * (R - L), sy = v => B - (clamp(v, -2.2, 2.2) + 2.2) / 4.4 * (B - T);
        [-2, -1, 0, 1, 2].forEach(v => { svg.appendChild(el('line', { x1: L, x2: R, y1: sy(v), y2: sy(v), stroke: v ? K.line : K.muted, 'stroke-width': 0.6 })); svg.appendChild(el('text', { x: L - 6, y: sy(v) + 4, 'text-anchor': 'end', class: 'zw-tick' }, pl(v))); });
        for (let v = 0; v <= 10; v += mob ? 2 : 1) svg.appendChild(el('text', { x: sx(v / 10), y: B + 15, 'text-anchor': 'middle', class: 'zw-tick' }, pl(v / 10)));
        const cid = 'zwpu' + Math.random().toString(36).slice(2, 7), cp = el('clipPath', { id: cid }); cp.appendChild(el('rect', { x: L, y: T, width: R - L, height: B - T })); svg.appendChild(cp);
        const g = el('g', { 'clip-path': 'url(#' + cid + ')' }); svg.appendChild(g);
        const sciezka = f => { let d = ''; for (let x = 0; x <= 1.0001; x += 0.005) d += (d ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + sy(f(x)).toFixed(1); return d; };
        let pr = ''; for (let x = 0; x <= 1.0001; x += 0.01) pr += (pr ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + sy(Math.sin(2 * Math.PI * x)).toFixed(1);
        g.appendChild(el('path', { d: pr, fill: 'none', stroke: K.moss, 'stroke-width': 1.5, 'stroke-dasharray': '3 4', opacity: 0.8 }));
        if (w.druga) g.appendChild(el('path', { d: sciezka(w.fB), fill: 'none', stroke: LK.fioletowy, 'stroke-width': 2, opacity: 0.55, 'data-cz': 'war' }));
        g.appendChild(el('path', { d: sciezka(w.fA), fill: 'none', stroke: K.ink, 'stroke-width': 2.6, 'data-cz': 'f d' }));
        w.x_te.forEach((x, i) => { g.appendChild(el('line', { x1: sx(x), x2: sx(x), y1: sy(w.y_te[i]), y2: sy(w.fA(x)), stroke: LK.pomaranczowy, 'stroke-width': 1.2, 'stroke-dasharray': '2 2', 'data-cz': 'te' }));
          g.appendChild(el('circle', { cx: sx(x), cy: sy(w.y_te[i]), r: 5, fill: K.paper, stroke: LK.pomaranczowy, 'stroke-width': 2, 'data-cz': 'te' })); });
        w.x_tr.forEach((x, i) => g.appendChild(el('circle', { cx: sx(x), cy: sy(w.y_tr[i]), r: 6.5, fill: K.blue, stroke: K.paper, 'stroke-width': 2, 'data-cz': 'tr' })));
        // błąd na treningu i teście dla wszystkich stopni
        const T2 = B + 50, B2 = H - 26, ym = 1.2, sy2 = v => B2 - Math.min(v, ym) / ym * (B2 - T2), sx2 = k => L + (k - 1) / 8 * (R - L);
        svg.appendChild(el('text', { x: L, y: T2 - 10, class: 'zw-tick' }, _T('MSE: trening (niebieski) i test (pomarańczowy) dla stopni 1…9')));
        [0, 0.5, 1].forEach(v => { svg.appendChild(el('line', { x1: L, x2: R, y1: sy2(v), y2: sy2(v), stroke: K.line, 'stroke-width': 0.6 })); svg.appendChild(el('text', { x: L - 6, y: sy2(v) + 4, 'text-anchor': 'end', class: 'zw-tick' }, pl(v))); });
        [['tr', K.blue], ['te', LK.pomaranczowy]].forEach(([k, c]) => svg.appendChild(el('path', { d: w.wsz.map((r, i) => (i ? 'L' : 'M') + sx2(r.k).toFixed(1) + ' ' + sy2(r.a[k]).toFixed(1)).join(''), fill: 'none', stroke: c, 'stroke-width': 2.2, 'data-cz': k })));
        w.wsz.forEach(r => { svg.appendChild(el('text', { x: sx2(r.k), y: B2 + 15, 'text-anchor': 'middle', class: 'zw-tick', fill: r.k === w.d ? K.ink : K.muted }, r.k));
          if (r.a.te > ym) svg.appendChild(el('text', { x: sx2(r.k), y: T2 + 2, 'text-anchor': 'middle', class: 'zw-tick', fill: LK.pomaranczowy }, '↑' + pl(r.a.te, 1))); });
        svg.appendChild(el('line', { x1: sx2(w.d), x2: sx2(w.d), y1: T2, y2: B2, stroke: K.ink, 'stroke-width': 1.5, 'stroke-dasharray': '4 3', 'data-cz': 'd' }));
        svg.appendChild(el('circle', { cx: sx2(w.d), cy: sy2(w.tr), r: 5, fill: K.blue })); svg.appendChild(el('circle', { cx: sx2(w.d), cy: sy2(w.te), r: 5, fill: LK.pomaranczowy }));
      },
    },
  }, {
    takze: ['pojecie-overfitting', 'pojecie-bias-wariancja', 'pojecie-trening-test'],
    zajawka: 'wielomian stopnia 1…9 na 10 punktach: niedouczenie, „w sam raz” i wykuwanie na pamięć (trening vs test)',
    lead: 'Uczeń, który wykuł odpowiedzi do 10 zadań z zeszytu, dostanie 100% z tych zadań — i oblewa sprawdzian z nowymi. Model robi to samo: zbyt elastyczny przechodzi przez każdy punkt treningowy (błąd ≈ 0), ale na nowych danych myli się mocno. To przeuczenie. Zbyt sztywny model myli się wszędzie — to niedouczenie.',
    przewidz: { pytanie: 'Wielomian stopnia 9 ma 10 współczynników, a punktów treningowych jest 10. Jaki będzie błąd na treningu?', opcje: ['prawie zero', 'taki sam jak na teście', 'największy ze wszystkich stopni'], poprawna: 0, ustaw: { d: 9 },
      wyjasnienie: 'Trening: MSE = {{tr|4}} — krzywa przechodzi DOKŁADNIE przez każdy niebieski punkt. Ale test: MSE = {{te|4}}, najgorszy wynik ze wszystkich stopni. Model „wykuł” szum, zamiast nauczyć się kształtu.' },
    obraz_tytul: 'zmieniaj stopień wielomianu, porównaj dwie próbki treningowe',
    obraz_opis: 'Punkty treningowe i testowe, krzywa modelu dla wybranego stopnia oraz wykres błędu treningu i testu dla stopni od 1 do 9',
    podpis: '<b class="k-niebieski">Niebieskie</b> = 10 punktów treningowych, <b class="k-pomaranczowy">pomarańczowe kółka</b> = 15 nowych (test), przerywane kreski = błąd na teście. <b>Czarna krzywa</b> = model. <b class="k-zielony">Zielona przerywana</b> = prawdziwy kształt (sinus). <b class="k-fioletowy">Fioletowa</b> = ten sam model wyuczony na INNEJ próbce z tego samego źródła — jak bardzo się różnią, to „wariancja”.',
    kontrolki: [
      { param: 'd', typ: 'suwak', wartosci: PU_ST, wartosc: 1, etykieta: 'stopień wielomianu' },
      { param: 'proba', typ: 'przelacznik', etykieta: 'próbka treningowa:', opcje: [['A', 'A'], ['B', 'B']], wartosc: 'A' },
      { param: 'druga', typ: 'pole', wartosc: 1, etykieta: 'pokaż model z drugiej próbki' },
    ],
    liczby: [
      { et: 'MSE trening', w: '{{tr|4}}', pod: 'na {{n_tr}} punktach, które model widział', cz: 'tr' },
      { et: 'MSE test', w: '{{te|4}}', pod: 'na 15 nowych punktach', cz: 'te' },
      { et: 'test − trening', w: '{{roznica|4}}', pod: 'diagnoza: {{stan_txt}}', cz: 'te tr' },
      { et: 'rozjazd modeli A i B', w: '{{rozjazd|3}}', pod: 'średni kwadrat różnicy krzywych', cz: 'war' },
    ],
    slowa: {
      ocena: [
        { gdy: [{ w: 'tr', od: 0.1 }, { w: 'te', od: 0.2 }], kolor: 'bad', tekst: '<b>Niedouczenie.</b> Stopień {{d}} to za sztywna krzywa: myli się i na treningu ({{tr|3}}), i na teście ({{te|3}}). Oba błędy duże i podobne — model nie złapał kształtu danych (duży <i>bias</i>).' },
        { gdy: [{ w: 'tr', do: 0.01 }, { w: 'te', od: 0.3 }], kolor: 'bad', tekst: '<b>Przeuczenie.</b> Trening prawie bez błędu ({{tr|4}}), a test {{te|3}} — {{iloraz_txt}} gorzej. Krzywa wygina się, żeby trafić w szum każdego punktu, a modele z dwóch próbek wyglądają zupełnie inaczej (rozjazd {{rozjazd|2}}) — duża <i>wariancja</i>.' },
        { kolor: 'good', tekst: '<b>W sam raz.</b> Stopień {{d}}: trening {{tr|3}}, test {{te|3}} — model złapał kształt, a nie szum. Modele z obu próbek są podobne (rozjazd {{rozjazd|3}}).' },
      ],
      akapity: [
        '<b>Sens.</b> Błąd na treningu zawsze maleje, gdy model jest bardziej elastyczny — więcej współczynników ({{n_w}} przy stopniu {{d}}) = łatwiej dopasować się do punktów. Ale to, co nas obchodzi, to błąd na <i>nowych</i> danych (test).',
        '<b>Bias i wariancja.</b> Za prosty model myli się „systematycznie” — zawsze tak samo, niezależnie od próbki (bias). Za elastyczny myli się „losowo” — z każdej próbki wychodzi inna krzywa (wariancja). Włącz drugą próbkę: przy stopniu 1–3 krzywe prawie się pokrywają, przy 9 — rozjeżdżają się.',
        '<b>Jak czytać dolny wykres.</b> Niebieska linia (trening) spada stale. Pomarańczowa (test) najpierw spada, potem leży płasko, a na końcu wystrzeliwuje w górę. Dla próbki {{proba}} najniższy błąd testu ma stopień {{naj_k}} ({{naj_te|3}}), ale stopnie 3–7 są bardzo blisko — wtedy wybiera się <b>prostszy</b> model.',
        '<b>Wniosek.</b> Nigdy nie oceniaj modelu na danych, na których się uczył. Duża różnica test − trening = przeuczenie; oba błędy duże = niedouczenie.',
      ],
    },
    biblioteka: {
      intro: 'W sklearn wielomian to <code>PolynomialFeatures</code> + <code>LinearRegression</code> w jednym <code>Pipeline</code>:',
      kod: R`import numpy as np
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error

x_tr = np.array([{{x_tr}}]).reshape(-1, 1)  #@tr
y_tr = np.array([{{y_tr}}])
x_te = np.array([{{x_te}}]).reshape(-1, 1)  #@te
y_te = np.array([{{y_te}}])
model = make_pipeline(PolynomialFeatures(degree={{d}}), LinearRegression())  #@d
model.fit(x_tr, y_tr)
print(f"MSE trening: {mean_squared_error(y_tr, model.predict(x_tr)):.4f}")  #@tr
#> MSE trening: {{tr|4}}
print(f"MSE test:    {mean_squared_error(y_te, model.predict(x_te)):.4f}")  #@te
#> MSE test:    {{te|4}}`,
      opis: 'Zamiast jednego podziału lepiej użyć walidacji krzyżowej: <code>cross_val_score(model, X, y, cv=5, scoring="neg_mean_squared_error")</code>, a cały wykres „błąd vs stopień” rysuje <code>validation_curve(model, X, y, param_name="polynomialfeatures__degree", param_range=range(1, 10))</code>.',
    },
    wzor: {
      tex: [R`\cz{f}{\hat{y}(x)} = w_0 + w_1 x + w_2 x^2 + \dots + w_{\cz{d}{d}}\, x^{\cz{d}{d}} \qquad \cz{tr}{\text{MSE}_{\text{tr}}} = \frac{1}{n}\sum_{\text{trening}} (\hat{y}_i - y_i)^2 \qquad \cz{te}{\text{MSE}_{\text{test}}} = \frac{1}{m}\sum_{\text{test}} (\hat{y}_j - y_j)^2`,
        R`d = {{d}}:\quad \text{MSE}_{\text{tr}} = {{tr|4}},\quad \text{MSE}_{\text{test}} = {{te|4}}`],
      legenda: [
        ['d', R`d`, 'stopień wielomianu — elastyczność modelu (suwak)'],
        ['f', R`\hat{y}(x)`, 'krzywa modelu (czarna); d + 1 współczynników'],
        ['tr', R`\text{MSE}_{tr}`, 'błąd na punktach, które model widział (niebieskie)'],
        ['te', R`\text{MSE}_{test}`, 'błąd na nowych punktach (pomarańczowe kreski)'],
        ['war', R`\text{wariancja}`, 'jak bardzo model zmienia się z próbką (fioletowa krzywa)'],
      ],
      intro: 'W czystym Pythonie: zamieniamy x na „cechy” 1, t, t², …, układamy równania najmniejszych kwadratów (XᵀX · w = Xᵀy) i rozwiązujemy je eliminacją Gaussa. To samo robi LinearRegression (innym, stabilniejszym sposobem — wynik ten sam).',
      python: R`x_tr = [{{x_tr}}]
y_tr = [{{y_tr}}]
x_te = [{{x_te}}]
y_te = [{{y_te}}]
st = {{d}}  #@d
def cechy(x):                       # 1, t, t², … (t = 2x − 1: potęgi nie uciekają)
    t, r, p = 2 * x - 1, [], 1.0
    for _ in range(st + 1):
        r.append(p); p *= t
    return r
X = [cechy(x) for x in x_tr]
k = st + 1
A = [[sum(r[i] * r[j] for r in X) for j in range(k)] + [sum(r[i] * y for r, y in zip(X, y_tr))] for i in range(k)]
for c in range(k):                  # eliminacja Gaussa
    m = max(range(c, k), key=lambda i: abs(A[i][c]))
    A[c], A[m] = A[m], A[c]
    for i in range(c + 1, k):
        f = A[i][c] / A[c][c]
        A[i] = [a - f * b for a, b in zip(A[i], A[c])]
w = [0.0] * k
for i in reversed(range(k)):
    w[i] = (A[i][k] - sum(A[i][j] * w[j] for j in range(i + 1, k))) / A[i][i]
def model(x):  #@f
    return sum(a * b for a, b in zip(w, cechy(x)))
mse_tr = sum((model(x) - y) ** 2 for x, y in zip(x_tr, y_tr)) / len(x_tr)  #@tr
mse_te = sum((model(x) - y) ** 2 for x, y in zip(x_te, y_te)) / len(x_te)  #@te
print(f"{mse_tr:.4f} {mse_te:.4f}")
#> {{tr|4}} {{te|4}}`,
    },
    wynika: {
      strefy: [
        { kolor: 'bad', gdy: [{ w: 'tr', od: 0.1 }, { w: 'te', od: 0.2 }], html: '<b>Oba błędy duże</b> → niedouczenie: bardziej elastyczny model, więcej / lepsze cechy, słabsza regularyzacja.' },
        { kolor: 'good', gdy: [{ w: 'tr', do: 0.1 }, { w: 'te', do: 0.2 }], html: '<b>Oba małe i bliskie</b> → w sam raz. Przy podobnym wyniku wybierz prostszy model.' },
        { kolor: 'bad', gdy: [{ w: 'tr', do: 0.1 }, { w: 'te', od: 0.2 }], html: '<b>Trening ≪ test</b> → przeuczenie: prostszy model, regularyzacja (Ridge/Lasso, <code>max_depth</code>, <code>min_samples_leaf</code>), więcej danych, mniej cech.' },
      ],
      praktyka: '<b>W praktyce ML:</b> zawsze porównuj wynik treningu z walidacją/testem (<code>model.score(X_train, y_train)</code> vs <code>model.score(X_test, y_test)</code>). Ten sam schemat „elastyczność ↔ błąd” ma każdy model: <code>max_depth</code> drzewa, <code>n_neighbors</code> w kNN (małe k = przeuczenie), <code>C</code> w SVM i regresji logistycznej, liczba epok w sieci. Hiperparametr dobiera się walidacją krzyżową (<code>GridSearchCV</code>), a test zostawia na sam koniec. <i>Dalej:</i> krzywa uczenia (czy pomoże więcej danych?), regularyzacja Ridge, walidacja krzyżowa.',
    },
    zadania: [
      { tresc: '<b>A.</b> Znajdź NAJMNIEJSZY stopień, przy którym model przestaje być niedouczony (błąd testu poniżej 0,15).', warunek: [{ w: 'proba', rowne: 'A' }, { w: 'te', do: 0.15 }, { w: 'd', do: 4 }], stan: 'stopień {{d}} · test {{te|3}}', ok: 'Stopień 3 wystarcza, żeby złapać „falę”.', podpowiedz: 'Proste (1) i parabola (2) nie umieją zrobić „góry i doliny”.' },
      { tresc: '<b>B.</b> Na próbce A ustaw stopień, przy którym trening ma błąd poniżej 0,01, a test powyżej 0,5 — klasyczne przeuczenie.', warunek: [{ w: 'proba', rowne: 'A' }, { w: 'tr', do: 0.01 }, { w: 'te', od: 0.5 }], stan: 'stopień {{d}} · trening {{tr|4}} · test {{te|3}}', ok: 'Model zna trening na pamięć i nic nie umie poza nim.', podpowiedz: 'Patrz na koniec dolnego wykresu.' },
      { tresc: '<b>C.</b> Ile współczynników (razem z wyrazem wolnym) ma wielomian stopnia 4?', odpowiedz: 5, tolerancja: 0.001, wyjasnienie: 'w₀ + w₁x + w₂x² + w₃x³ + w₄x⁴ — pięć liczb do nauczenia. Przy 5 punktach treningowych taki wielomian przejdzie dokładnie przez każdy (błąd treningu 0).', podpowiedz: 'Stopień + 1.' },
    ],
  });

  // ════════════════════ 9. REGRESJA — NAJMNIEJSZE KWADRATY (6 tygodni reklamy) ════════════════════
  const OLS_X = [1, 2, 3, 4, 5, 6], OLS_Y = [2, 4, 3.5, 5, 6.5, 6];
  function olsLicz(x, y) {
    const n = x.length, xb = pysum(x) / n, yb = pysum(y) / n, sxy = pysum(x.map((v, i) => (v - xb) * (y[i] - yb))), sxx = pysum(x.map(v => (v - xb) * (v - xb)));
    const b1 = sxy / sxx, b0 = yb - b1 * xb, sse = pysum(x.map((v, i) => { const e = y[i] - (b0 + b1 * v); return e * e; })), sst = pysum(y.map(v => (v - yb) * (v - yb)));
    return { n, xb, yb, sxy, sxx, b1, b0, sse, sst, r2: sst ? 1 - sse / sst : (sse ? 0 : 1) };   // jak sklearn r2_score: stałe y i zero błędu → 1
  }
  dodaj('pojecie-ols', 'ols', {
    start: () => ({ y: OLS_Y.slice(), a: 0.5, b: 2, naj: 0 }),
    akcje: { reset: st => { st.y = OLS_Y.slice(); st.a = 0.5; st.b = 2; }, dopasuj: st => { const m = olsLicz(OLS_X, st.y); st.a = Math.round(m.b1 * 10) / 10; st.b = Math.round(m.b0 * 10) / 10; } },
    policz(st) {
      const x = OLS_X, y = st.y, a = +st.a, b = +st.b, m = olsLicz(x, y), res = x.map((v, i) => y[i] - (a * v + b)), sseU = pysum(res.map(e => e * e));
      return { x, y, a, b, ...m, res, sseU, mseU: sseU / x.length, mse: m.sse / x.length, ile_wiecej: m.sse ? (sseU / m.sse - 1) * 100 : 0, naj: +st.naj, wzrost: _T(m.b1 > 0 ? 'rośnie' : (m.b1 < 0 ? 'spada' : 'stoi')),
        kw_max: Math.max(...res.map(e => e * e)), i_max: res.map(e => e * e).indexOf(Math.max(...res.map(e => e * e))) + 1, pred7: m.b0 + m.b1 * 7 };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const U = uklad(svg, api, { H: api.W < 520 ? 320 : 360, xmin: 0, xmax: 7, ymin: 0, ymax: 10, xt: 1, yt: 2, xl: _T('tydzień (tys. zł na reklamę)'), yl: _T('sprzedaż (tys. szt.)') });
        const cid = 'zwol' + Math.random().toString(36).slice(2, 7), cp = el('clipPath', { id: cid }); cp.appendChild(el('rect', { x: U.L, y: U.T, width: U.R - U.L, height: U.B - U.T })); svg.appendChild(cp);
        const g = el('g', { 'clip-path': 'url(#' + cid + ')' }); svg.appendChild(g);
        w.x.forEach((v, i) => { const yh = w.a * v + w.b, bok = Math.abs(U.sy(yh) - U.sy(w.y[i]));
          g.appendChild(el('rect', { x: U.sx(v), y: Math.min(U.sy(yh), U.sy(w.y[i])), width: bok, height: bok, fill: LK.a('czerwony', .16), stroke: K.rust, 'stroke-width': 1, 'data-cz': 'kw' }));
          g.appendChild(el('line', { x1: U.sx(v), x2: U.sx(v), y1: U.sy(yh), y2: U.sy(w.y[i]), stroke: K.rust, 'stroke-width': 2, 'data-cz': 'e' })); });
        if (w.naj) g.appendChild(el('line', { x1: U.sx(0), x2: U.sx(7), y1: U.sy(w.b0), y2: U.sy(w.b0 + 7 * w.b1), stroke: K.moss, 'stroke-width': 2.5, 'stroke-dasharray': '7 4', 'data-cz': 'b1 b0' }));
        g.appendChild(el('line', { x1: U.sx(0), x2: U.sx(7), y1: U.sy(w.b), y2: U.sy(w.b + 7 * w.a), stroke: K.ink, 'stroke-width': 2.5, 'data-cz': 'linia' }));
        w.x.forEach((v, i) => { const c = el('circle', { cx: U.sx(v), cy: U.sy(w.y[i]), r: 8, fill: K.blue, stroke: K.paper, 'stroke-width': 2.5, tabindex: 0, role: 'slider', class: 'zw-ciagnij', 'data-fokus': 'o' + i, 'data-cz': 'xy', 'aria-label': _F('tydzień {0}: sprzedaż {1}', v, w.y[i]), 'aria-valuenow': w.y[i] });
          api.przeciagaj(c, (X, Y) => { st.y[i] = clamp(Math.round(U.iy(Y) * 2) / 2, 0, 10); });
          api.strzalki(c, (dx, dy) => { st.y[i] = clamp(st.y[i] + dy / 2, 0, 10); }, true);
          svg.appendChild(c); });
      },
    },
  }, {
    takze: ['metoda-slownik-idiomy-regresja-1', 'metoda-numpy-dodatkowe-funkcje-9', 'metoda-viz-plt-scatter', 'metoda-ml-regresja-liniowa-baseline-api-1', 'pojecie-regresja', 'metoda-ml-regresja-liniowa-baseline-api-1', 'pojecie-funkcja-straty'],
    zajawka: 'prosta przez 6 punktów: kwadraty błędów na rysunku — najlepsza prosta ma najmniejszą ich sumę',
    lead: 'Przez chmurę punktów da się przeprowadzić nieskończenie wiele prostych. Która jest „najlepsza”? Ta, dla której suma <b>kwadratów</b> pionowych błędów jest najmniejsza — stąd nazwa: metoda najmniejszych kwadratów (OLS). Tak uczy się <code>LinearRegression</code> i <code>np.polyfit</code>.',
    przewidz: { pytanie: 'Pokazuję najlepszą prostą (zieloną). Czy jakaś inna prosta może mieć jeszcze mniejszą sumę kwadratów błędów?', opcje: ['tak, zawsze da się lepiej', 'nie — najlepsza prosta ma najmniejszą możliwą sumę', 'zależy od koloru'], poprawna: 1, ustaw: { naj: 1 },
      wyjasnienie: 'Najlepsza prosta (zielona) ma SSE = {{sse|3}} — mniejszej nie ma żadna prosta. Twoja ma {{sseU|3}} (o {{ile_wiecej|1}}% więcej). Kliknij „dopasuj”, a zbliżysz się do minimum.' },
    obraz_tytul: 'kręć nachyleniem i wyrazem wolnym, przeciągaj punkty',
    obraz_opis: 'Punkty sprzedaży, Twoja prosta z kwadratami błędów i najlepsza prosta najmniejszych kwadratów',
    podpis: '<b>Czarna prosta</b> = Twoja (suwaki). <b class="k-czerwony">Czerwone kreski</b> = błędy (reszty), <b class="k-czerwony">czerwone kwadraty</b> = ich kwadraty — suma ich pól to SSE. <b class="k-zielony">Zielona przerywana</b> (po zaznaczeniu „pokaż najlepszą prostą”) = najlepsza prosta (najmniejsza możliwa suma pól).',
    kontrolki: [
      { param: 'a', typ: 'suwak', min: -1, max: 2, krok: 0.1, wartosc: 0.5, etykieta: 'nachylenie a' },
      { param: 'b', typ: 'suwak', min: -2, max: 6, krok: 0.1, wartosc: 2, etykieta: 'wyraz wolny b' },
      { param: 'naj', typ: 'pole', wartosc: 0, etykieta: 'pokaż najlepszą prostą' },
      { typ: 'przycisk', akcja: 'dopasuj', etykieta: '✓ dopasuj (OLS)' }, { typ: 'przycisk', akcja: 'reset', etykieta: '↺ punkty i prosta' },
    ],
    liczby: [
      { et: 'Twoja prosta: SSE', w: '{{sseU|3}}', pod: 'y = {{a}}·x + {{b}}', cz: 'kw' },
      { et: 'najlepsza: SSE', w: '{{sse|3}}', pod: 'y = {{b1|3}}·x + {{b0|3}}', cz: 'b1' },
      { et: 'Twoja gorsza o', w: '{{ile_wiecej|1}}%', pod: 'MSE {{mseU|3}} vs {{mse|3}}', cz: 'kw' },
      { et: 'R² najlepszej', w: '{{r2|3}}', pod: 'część zmienności wyjaśniona', cz: 'b1' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'ile_wiecej', do: 5 }, kolor: 'good', tekst: '<b>Prawie optimum!</b> Twoja suma kwadratów ({{sseU|2}}) jest tylko {{ile_wiecej|1}}% większa od najmniejszej możliwej ({{sse|2}}).' },
        { gdy: { w: 'ile_wiecej', do: 50 }, kolor: 'mid', tekst: '<b>Blisko, ale nie najlepiej:</b> SSE {{sseU|2}} zamiast {{sse|2}} (+{{ile_wiecej|0}}%). Spróbuj zmieniać a i b na zmianę — patrz, czy pola kwadratów maleją.' },
        { kolor: 'bad', tekst: '<b>Prosta daleko od punktów:</b> SSE {{sseU|1}} — {{ile_wiecej|0}}% więcej niż najlepsza ({{sse|2}}). Największy kwadrat ma tydzień {{i_max}} (pole {{kw_max|2}}).' },
      ],
      akapity: [
        '<b>Sens.</b> Błąd (reszta) w każdym tygodniu = prawdziwa sprzedaż − to, co mówi prosta. Podnosimy go do kwadratu (żeby minus nie znosił plusa i żeby duże pomyłki bolały bardziej) i sumujemy: SSE = {{sseU|3}} dla Twojej prostej.',
        '<b>Najlepsza prosta ma wzór.</b> Nachylenie b₁ = Σ(x − x̄)(y − ȳ) ÷ Σ(x − x̄)² = {{sxy|3}} ÷ {{sxx|3}} = {{b1|3}}; wyraz wolny b₀ = ȳ − b₁·x̄ = {{yb|3}} − {{b1|3}}·{{xb|1}} = {{b0|3}}. Najlepsza prosta zawsze przechodzi przez punkt średnich (x̄, ȳ).',
        '<b>Jak czytać.</b> b₁ = {{b1|2}}: każdy dodatkowy tysiąc zł na reklamę to średnio {{b1|2}} tys. sztuk więcej. R² = {{r2|3}}: tyle zmienności sprzedaży „tłumaczy” prosta. Prognoza na tydzień z reklamą 7: {{pred7|2}}.',
        '<b>Uwaga na odstające.</b> Przeciągnij jeden punkt wysoko — kwadrat jego błędu jest ogromny, więc cała prosta przechyla się w jego stronę. OLS jest wrażliwy na odstające.',
      ],
    },
    biblioteka: {
      intro: 'Najlepszą prostą liczy <code>np.polyfit</code> albo <code>LinearRegression</code> — to ten sam wynik:',
      kod: R`import numpy as np
from sklearn.linear_model import LinearRegression

x = np.array([{{x}}])  #@xy
y = np.array([{{y}}])
b1, b0 = np.polyfit(x, y, 1)  #@b1 b0
print(f"polyfit: b1 = {b1:.3f}, b0 = {b0:.3f}")
#> polyfit: b1 = {{b1|3}}, b0 = {{b0|3}}
model = LinearRegression().fit(x.reshape(-1, 1), y)
print(f"sklearn: b1 = {model.coef_[0]:.3f}, b0 = {model.intercept_:.3f}, R² = {model.score(x.reshape(-1, 1), y):.3f}")
#> sklearn: b1 = {{b1|3}}, b0 = {{b0|3}}, R² = {{r2|3}}
sse = np.sum((y - (b0 + b1 * x)) ** 2)  #@kw
print(f"najmniejsza suma kwadratów = {sse:.3f}")
#> najmniejsza suma kwadratów = {{sse|3}}`,
      opis: 'sklearn chce X jako tabelę 2D (stąd <code>reshape(-1, 1)</code>), a y jako 1D. Pełna tabela statystyk (błędy standardowe, p-value): <code>statsmodels.api.OLS(y, sm.add_constant(x)).fit().summary()</code>.',
    },
    wzor: {
      tex: [R`\min_{b_0, b_1}\; \cz{kw}{\sum_i \big(\cz{xy}{y_i} - (b_0 + b_1 x_i)\big)^2} \quad\Rightarrow\quad \cz{b1}{b_1} = \frac{\sum (x_i-\bar{x})(y_i-\bar{y})}{\sum (x_i-\bar{x})^2},\quad \cz{b0}{b_0} = \bar{y} - b_1\bar{x}`,
        R`b_1 = \frac{ {{sxy|3}} }{ {{sxx|3}} } = {{b1|3}},\quad b_0 = {{yb|3}} - {{b1|3}}\cdot{{xb|1}} = {{b0|3}},\quad \text{SSE} = {{sse|3}}`],
      legenda: [
        ['xy', R`(x_i, y_i)`, 'punkty (tygodnie)'], ['kw', R`\sum(\dots)^2`, 'suma kwadratów błędów — pola czerwonych kwadratów'],
        ['b1', R`b_1`, 'nachylenie najlepszej prostej'], ['b0', R`b_0`, 'wyraz wolny (wartość przy x = 0)'], ['linia', R`a, b`, 'Twoja prosta z suwaków'],
      ],
      python: R`x = [{{x}}]  #@xy
y = [{{y}}]
n = len(x)
xs, ys = sum(x) / n, sum(y) / n
sxy = sum((a - xs) * (b - ys) for a, b in zip(x, y))
sxx = sum((a - xs) * (a - xs) for a in x)
b1 = sxy / sxx  #@b1
b0 = ys - b1 * xs  #@b0
sse = sum((b - (b0 + b1 * a)) ** 2 for a, b in zip(x, y))  #@kw
moja = sum((b - ({{a}} * a + {{b}})) ** 2 for a, b in zip(x, y))  #@linia
print(f"{b1:.3f} {b0:.3f} {sse:.3f} {moja:.3f}")
#> {{b1|3}} {{b0|3}} {{sse|3}} {{sseU|3}}`,
    },
    wynika: {
      strefy: [
        { kolor: 'good', gdy: { w: 'r2', od: 0.7 }, html: '<b>R² ≥ 0,7</b>: prosta dobrze opisuje punkty — można prognozować (w zakresie danych!).' },
        { kolor: 'mid', gdy: [{ w: 'r2', od: 0.3 }, { w: 'r2', do: 0.7 }], html: '<b>R² 0,3–0,7</b>: trend jest, ale dużo zostaje niewyjaśnione — szukaj dodatkowych cech.' },
        { kolor: 'bad', gdy: { w: 'r2', do: 0.3 }, html: '<b>R² &lt; 0,3</b>: prosta słabo pasuje — zależność może być krzywa albo jej nie ma. Obejrzyj wykres reszt.' },
      ],
      praktyka: '<b>W praktyce DA/ML:</b> <code>LinearRegression</code> to punkt wyjścia (baseline) każdej regresji; <code>sns.regplot</code> rysuje tę samą prostą z pasem ufności. Po dopasowaniu sprawdź reszty: brak wzoru = dobrze, łuk = brakuje krzywizny (<code>PolynomialFeatures</code>), lejek = rosnący rozrzut (logarytm celu). Odstające przechylają prostą — rozważ <code>HuberRegressor</code> albo ich usunięcie. Wiele cech naraz: ten sam wzór w postaci macierzowej β = (XᵀX)⁻¹Xᵀy. <i>Dalej:</i> przedziały ufności w regresji, Ridge, przeuczenie.',
    },
    zadania: [
      { tresc: '<b>A.</b> Samymi suwakami (bez „dopasuj”) ustaw prostą o SSE najwyżej 10% większym niż najlepsza.', warunek: { w: 'ile_wiecej', do: 10 }, stan: 'Twoje SSE {{sseU|3}} · najlepsze {{sse|3}} · +{{ile_wiecej|1}}%', ok: 'Prawie najmniejsze kwadraty!', podpowiedz: 'Włącz „pokaż najlepszą prostą” i nakładaj na nią czarną.' },
      { tresc: '<b>B.</b> Przeciągnij punkty tak, żeby najlepsza prosta OPADAŁA (b₁ &lt; 0).', warunek: { w: 'b1', do: 0 }, stan: 'b₁ = {{b1|3}}', ok: 'Sprzedaż maleje z tygodniami — b₁ ujemne.', podpowiedz: 'Podnieś pierwsze tygodnie, opuść ostatnie.' },
      { tresc: '<b>C.</b> Punkty (1, 2), (2, 4), (3, 6). Ile wynosi nachylenie b₁ najlepszej prostej?', odpowiedz: 2, tolerancja: 0.001, wyjasnienie: 'Punkty leżą idealnie na prostej y = 2x: b₁ = 2, b₀ = 0, SSE = 0.', podpowiedz: 'O ile rośnie y, gdy x rośnie o 1?' },
    ],
  });

  // ════════════════════ 10. KRZYWA UCZENIA (czy pomoże więcej danych?) ════════════════════
  const KU_X = [0.13, 0.5, 0.6, 0.03, 0.15, 0.93, 0.07, 0.13, 0.95, 0.62, 0.37, 0.51, 0.66, 0.28, 0.14, 0.79, 0.67, 0.51, 0.82, 0.55, 0.98, 0.2, 0.55, 0.48, 0.35, 0.59, 0.24, 0.8, 0.87, 0.13, 0.47, 0.28, 0.08, 0.9, 0.43, 0.15, 0.67, 0.2, 0.9, 0.22];
  const KU_Y = [0.83, 0.07, -0.26, -0.2, 0.61, -0.68, -0.09, 0.77, -0.15, -0.91, 1.14, 0.18, -0.66, 1.1, 1.06, -1.37, -0.69, 0.12, -1.44, -0.2, -0.2, 1.19, -0.44, 0.12, 0.91, -0.8, 1.18, -0.98, -0.58, 0.57, 0.51, 1.16, 0.43, -0.4, 0.8, 1.35, -1.35, 1.22, -0.45, 0.95];
  const KU_XV = [0.02, 0.06, 0.1, 0.14, 0.18, 0.22, 0.26, 0.3, 0.34, 0.38, 0.42, 0.46, 0.5, 0.54, 0.58, 0.62, 0.66, 0.7, 0.74, 0.78, 0.82, 0.86, 0.9, 0.94, 0.98];
  const KU_YV = [-0.18, 0.75, 0.21, 0.94, 1.3, 0.5, 0.91, 0.56, 0.92, 1.14, 1.09, -0.28, -0.17, -0.04, -0.01, -0.56, -1.07, -0.86, -1.0, -1.04, -1.13, -0.65, -0.5, -0.4, -0.19];
  const KU_M = [12, 16, 20, 25, 30, 40];
  dodaj('metoda-sklearn-narzedzia-leksykon-4', 'krzywa_uczenia', {
    start: () => ({ d: 9, m: 12 }),
    policz(st) {
      const d = +st.d, m = +st.m, kr = KU_M.map(mm => { const r = puFit(KU_X.slice(0, mm), KU_Y.slice(0, mm), d, KU_XV, KU_YV); return { m: mm, tr: r.tr, va: r.te, f: r.f }; });
      const t = kr.find(r => r.m === m) || kr[0], ost = kr[kr.length - 1], luka = t.va - t.tr, lukaO = ost.va - ost.tr;
      const lista_txt = kr.map(r => r.m + ' ' + py(r.tr, 4) + ' ' + py(r.va, 4)).join('\n#> ');
      return { d, m, kr, f: t.f, tr: t.tr, va: t.va, luka, luka_ost: lukaO, va_ost: ost.va, tr_ost: ost.tr, lista_txt, x_tr: KU_X.slice(0, m), y_tr: KU_Y.slice(0, m), wszx: KU_X, wszy: KU_Y, xv: KU_XV, yv: KU_YV, msz: KU_M,
        spadek: kr[0].va - ost.va, va12: kr[0].va, diag: ost.va > 0.25 && lukaO < 0.08 ? 'bias' : (luka > 0.15 ? 'war' : 'ok') };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560, H = mob ? 560 : 300; api.rozmiar(W, H);
        // lewo (albo góra): model na pierwszych m punktach
        const L1 = mob ? 34 : 40, R1 = mob ? W - 12 : W * 0.48, T1 = 18, B1 = mob ? 250 : H - 30, sx = v => L1 + v * (R1 - L1), sy = v => B1 - (clamp(v, -2.2, 2.2) + 2.2) / 4.4 * (B1 - T1);
        [-2, -1, 0, 1, 2].forEach(v => { svg.appendChild(el('line', { x1: L1, x2: R1, y1: sy(v), y2: sy(v), stroke: v ? K.line : K.muted, 'stroke-width': 0.6 })); svg.appendChild(el('text', { x: L1 - 5, y: sy(v) + 4, 'text-anchor': 'end', class: 'zw-tick' }, pl(v))); });
        svg.appendChild(el('text', { x: L1, y: T1 - 6, class: 'zw-tick' }, _F('model stopnia {0} na {1} punktach', w.d, w.m)));
        const cid = 'zwku' + Math.random().toString(36).slice(2, 7), cp = el('clipPath', { id: cid }); cp.appendChild(el('rect', { x: L1, y: T1, width: R1 - L1, height: B1 - T1 })); svg.appendChild(cp);
        const g = el('g', { 'clip-path': 'url(#' + cid + ')' }); svg.appendChild(g);
        w.xv.forEach((x, i) => g.appendChild(el('circle', { cx: sx(x), cy: sy(w.yv[i]), r: 3.5, fill: 'none', stroke: LK.pomaranczowy, 'stroke-width': 1.5, 'data-cz': 'va' })));
        w.wszx.forEach((x, i) => { const uz = i < w.m; g.appendChild(el('circle', { cx: sx(x), cy: sy(w.wszy[i]), r: uz ? 5 : 3, fill: uz ? K.blue : K.line, 'data-cz': uz ? 'tr m' : '' })); });
        let dd = ''; for (let x = 0; x <= 1.0001; x += 0.005) dd += (dd ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + sy(w.f(x)).toFixed(1);
        g.appendChild(el('path', { d: dd, fill: 'none', stroke: K.ink, 'stroke-width': 2.4, 'data-cz': 'd' }));
        // prawo (albo dół): krzywa uczenia
        const L2 = mob ? 34 : W * 0.56, R2 = W - 14, T2 = mob ? 300 : 18, B2 = H - 30, ym = 0.6, sx2 = m => L2 + (m - 10) / 30 * (R2 - L2), sy2 = v => B2 - Math.min(v, ym) / ym * (B2 - T2);
        svg.appendChild(el('text', { x: L2, y: T2 - 6, class: 'zw-tick' }, _T('krzywa uczenia: MSE vs liczba danych')));
        [0, 0.2, 0.4, 0.6].forEach(v => { svg.appendChild(el('line', { x1: L2, x2: R2, y1: sy2(v), y2: sy2(v), stroke: K.line, 'stroke-width': 0.6 })); svg.appendChild(el('text', { x: L2 - 5, y: sy2(v) + 4, 'text-anchor': 'end', class: 'zw-tick' }, pl(v))); });
        w.msz.forEach(m => svg.appendChild(el('text', { x: sx2(m), y: B2 + 15, 'text-anchor': 'middle', class: 'zw-tick', fill: m === w.m ? K.ink : K.muted }, m)));
        [['tr', K.blue], ['va', LK.pomaranczowy]].forEach(([k, c]) => { svg.appendChild(el('path', { d: w.kr.map((r, i) => (i ? 'L' : 'M') + sx2(r.m).toFixed(1) + ' ' + sy2(r[k]).toFixed(1)).join(''), fill: 'none', stroke: c, 'stroke-width': 2.4, 'data-cz': k }));
          w.kr.forEach(r => { svg.appendChild(el('circle', { cx: sx2(r.m), cy: sy2(r[k]), r: r.m === w.m ? 5.5 : 3, fill: c, 'data-cz': k })); if (r[k] > ym) svg.appendChild(el('text', { x: sx2(r.m) + 4, y: T2 + 10, class: 'zw-tick', fill: c }, '↑' + pl(r[k], 1))); }); });
        svg.appendChild(el('rect', { x: sx2(w.m) - 3, y: sy2(Math.min(ym, w.va)), width: 6, height: Math.max(0, sy2(w.tr) - sy2(Math.min(ym, w.va))), fill: K.brass, opacity: 0.55, 'data-cz': 'luka' }));
      },
    },
  }, {
    takze: ['pojecie-krzywa-uczenia', 'metoda-sklearn-narzedzia-leksykon-4'],
    zajawka: 'ten sam model na 12…40 punktach: czy błąd walidacji spada i czy więcej danych w ogóle pomoże',
    lead: 'Masz słaby model i zastanawiasz się: zebrać więcej danych czy zmienić model? Krzywa uczenia odpowiada: uczysz ten sam model na coraz większej części danych i patrzysz na dwa błędy — na danych treningowych i na walidacji. Ich kształt mówi, co jest problemem.',
    przewidz: { pytanie: 'Bardzo elastyczny model (stopień 9) na 12 punktach przeuczył się. Co się stanie z błędem walidacji, gdy dasz mu 40 punktów?', opcje: ['wyraźnie spadnie', 'wzrośnie', 'nie zmieni się'], poprawna: 0, ustaw: { d: 9, m: 40 },
      wyjasnienie: 'Przy 12 punktach walidacja miała ogromny błąd (krzywa wariowała między punktami), przy 40 już tylko {{va|3}}. Elastycznemu modelowi więcej danych bardzo pomaga — „wykuwanie” szumu przestaje się opłacać.' },
    obraz_tytul: 'zmieniaj elastyczność modelu i liczbę danych treningowych',
    obraz_opis: 'Model dopasowany do pierwszych m punktów oraz krzywe błędu treningu i walidacji w zależności od liczby danych',
    podpis: '<b>Lewo:</b> <b class="k-niebieski">niebieskie</b> = punkty użyte do nauki (pierwsze m), szare = jeszcze nieużyte, <b class="k-pomaranczowy">pomarańczowe kółka</b> = walidacja. <b>Prawo:</b> błąd treningu (niebieski) i walidacji (pomarańczowy) dla m = 12…40; złoty pasek = luka między nimi przy wybranym m.',
    kontrolki: [
      { param: 'd', typ: 'przelacznik', etykieta: 'model:', opcje: [['prosty (stopień 1)', 1], ['średni (stopień 3)', 3], ['elastyczny (stopień 9)', 9]], wartosc: 9 },
      { param: 'm', typ: 'suwak', wartosci: KU_M, wartosc: 12, etykieta: 'danych treningowych m' },
    ],
    liczby: [
      { et: 'MSE trening', w: '{{tr|4}}', pod: 'na {{m}} punktach nauki', cz: 'tr' },
      { et: 'MSE walidacja', w: '{{va|4}}', pod: 'na 25 nowych punktach', cz: 'va' },
      { et: 'luka walidacja − trening', w: '{{luka|4}}', pod: 'przy m = 40: {{luka_ost|4}}', cz: 'luka' },
      { et: 'walidacja przy 12 → 40 punktach', w: '<span class="zw-male">{{va12|3}} → {{va_ost|3}}</span>', pod: 'czy więcej danych pomaga?', cz: 'va' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'diag', rowne: 'bias' }, kolor: 'bad', tekst: '<b>Wysoki bias (niedouczenie).</b> Obie krzywe zbiegły się wysoko (walidacja przy 40 punktach: {{va_ost|3}}, trening {{tr_ost|3}}). Więcej danych NIE pomoże — model jest za prosty. Zmień model albo dodaj cechy.' },
        { gdy: { w: 'diag', rowne: 'war' }, kolor: 'bad', tekst: '<b>Wysoka wariancja (przeuczenie).</b> Przy {{m}} punktach trening {{tr|3}}, walidacja {{va|3}} — duża luka. Krzywa walidacji spada z m, więc <b>więcej danych pomoże</b> (albo regularyzacja / prostszy model).' },
        { kolor: 'good', tekst: '<b>Dobrze dobrany model.</b> Walidacja {{va|3}} blisko treningu {{tr|3}} i obie niskie — przy tym modelu dokładanie danych da już niewiele.' },
      ],
      akapity: [
        '<b>Sens.</b> Na małych danych łatwo nauczyć się „na pamięć” — trening jest dobry, walidacja zła. Z każdym nowym punktem trudniej dopasować się do szumu: błąd treningu rośnie, błąd walidacji maleje, i krzywe zbliżają się do siebie.',
        '<b>Dwa typowe kształty.</b> (1) Obie krzywe szybko się spotykają i stoją wysoko → model za prosty (bias): więcej danych nie pomoże. (2) Między krzywymi duża luka, a walidacja wciąż spada → model za elastyczny (wariancja): pomoże więcej danych lub regularyzacja.',
        '<b>Jak czytać ten przykład.</b> Stopień 1: błąd ok. 0,29 bez względu na liczbę danych (prosta nie zrobi fali). Stopień 3: dobry już od 12 punktów. Stopień 9: katastrofa przy 12, a przy 40 prawie tak dobry jak stopień 3.',
      ],
    },
    biblioteka: {
      intro: 'Pętla po rozmiarach treningu (dokładnie to robi <code>learning_curve</code>, tylko z walidacją krzyżową):',
      kod: R`import numpy as np
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error

x = np.array([{{wszx}}]).reshape(-1, 1)
y = np.array([{{wszy}}])
x_val = np.array([{{xv}}]).reshape(-1, 1)  #@va
y_val = np.array([{{yv}}])
for m in [{{msz}}]:  #@m
    model = make_pipeline(PolynomialFeatures(degree={{d}}), LinearRegression()).fit(x[:m], y[:m])  #@d
    tr = mean_squared_error(y[:m], model.predict(x[:m]))  #@tr
    va = mean_squared_error(y_val, model.predict(x_val))  #@va
    print(m, f"{tr:.4f} {va:.4f}")
#> {{lista_txt}}`,
      opis: 'Gotowa funkcja: <code>sizes, tr, va = learning_curve(model, X, y, train_sizes=np.linspace(0.1, 1, 6), cv=5, scoring="neg_mean_squared_error")</code> — zwraca wyniki dla każdego rozmiaru i każdego folda (uśrednij <code>-tr.mean(axis=1)</code>, <code>-va.mean(axis=1)</code>).',
    },
    wzor: {
      tex: [R`\cz{tr}{E_{tr}(m)} = \frac{1}{m}\sum_{i \le m} (\hat{y}_m(x_i) - y_i)^2 \qquad \cz{va}{E_{val}(m)} = \frac{1}{n_{val}}\sum_{j} (\hat{y}_m(x_j) - y_j)^2 \qquad \cz{luka}{\text{luka}} = E_{val} - E_{tr}`,
        R`m = {{m}}:\quad E_{tr} = {{tr|4}},\quad E_{val} = {{va|4}}`],
      legenda: [
        ['m', R`m`, 'liczba danych treningowych (suwak)'], ['d', R`\hat{y}_m`, 'model wyuczony na pierwszych m punktach'],
        ['tr', R`E_{tr}`, 'błąd treningu (niebieska krzywa)'], ['va', R`E_{val}`, 'błąd walidacji (pomarańczowa)'], ['luka', R`\text{luka}`, 'odstęp między krzywymi (złoty pasek)'],
      ],
      intro: 'Czysty Python: ten sam wielomian co w Żywym wzorze „Przeuczenie” (cechy 1, t, t², …; równania normalne; eliminacja Gaussa) — tylko dla wybranego m.',
      python: R`x = [{{x_tr}}]  #@m
y = [{{y_tr}}]
x_val = [{{xv}}]  #@va
y_val = [{{yv}}]
st = {{d}}  #@d
def cechy(x):
    t, r, p = 2 * x - 1, [], 1.0
    for _ in range(st + 1):
        r.append(p); p *= t
    return r
X = [cechy(v) for v in x]
k = st + 1
A = [[sum(r[i] * r[j] for r in X) for j in range(k)] + [sum(r[i] * t for r, t in zip(X, y))] for i in range(k)]
for c in range(k):
    m = max(range(c, k), key=lambda i: abs(A[i][c]))
    A[c], A[m] = A[m], A[c]
    for i in range(c + 1, k):
        f = A[i][c] / A[c][c]
        A[i] = [a - f * b for a, b in zip(A[i], A[c])]
w = [0.0] * k
for i in reversed(range(k)):
    w[i] = (A[i][k] - sum(A[i][j] * w[j] for j in range(i + 1, k))) / A[i][i]
model = lambda v: sum(a * b for a, b in zip(w, cechy(v)))
tr = sum((model(a) - b) ** 2 for a, b in zip(x, y)) / len(x)  #@tr
va = sum((model(a) - b) ** 2 for a, b in zip(x_val, y_val)) / len(x_val)  #@va
print(f"{tr:.4f} {va:.4f}")
#> {{tr|4}} {{va|4}}`,
    },
    wynika: {
      strefy: [
        { kolor: 'bad', gdy: { w: 'diag', rowne: 'bias' }, html: '<b>Krzywe zbiegły się wysoko</b> → bias: lepszy model, więcej / lepsze cechy, słabsza regularyzacja. Zbieranie danych to strata czasu.' },
        { kolor: 'mid', gdy: { w: 'diag', rowne: 'war' }, html: '<b>Duża luka, walidacja spada</b> → wariancja: więcej danych, regularyzacja (Ridge, <code>max_depth</code>), prostszy model, mniej cech.' },
        { kolor: 'good', gdy: { w: 'diag', rowne: 'ok' }, html: '<b>Obie niskie i blisko</b> → model dobrany; kolejne dane dadzą niewiele.' },
      ],
      praktyka: '<b>W praktyce ML:</b> <code>learning_curve</code> (sklearn) albo <code>LearningCurveDisplay.from_estimator(model, X, y)</code> rysuje to w jednej linijce; zawsze z walidacją krzyżową i <code>shuffle=True</code>, gdy dane są uporządkowane. To jedno z pierwszych narzędzi diagnozy, zanim zaczniesz stroić hiperparametry — mówi, czy problem leży w danych, czy w modelu. Pokrewna jest <code>validation_curve</code> (błąd vs wartość parametru) — zobacz Żywy wzór „Przeuczenie”. <i>Dalej:</i> walidacja krzyżowa, regularyzacja, GridSearchCV.',
    },
    zadania: [
      { tresc: '<b>A.</b> Znajdź model, któremu więcej danych NIE pomaga (walidacja przy 12 i przy 40 punktach prawie taka sama, ale wysoka).', warunek: { w: 'diag', rowne: 'bias' }, stan: 'stopień {{d}} · walidacja przy 40: {{va_ost|3}} · luka {{luka_ost|3}}', ok: 'Bias: prosta nie zrobi fali, ile byś jej nie dał danych.', podpowiedz: 'Najprostszy model.' },
      { tresc: '<b>B.</b> Dla elastycznego modelu (stopień 9) znajdź najmniejsze m, przy którym walidacja spada poniżej 0,2.', warunek: [{ w: 'd', rowne: 9 }, { w: 'va', do: 0.2 }, { w: 'm', do: 21 }], stan: 'm = {{m}} · walidacja {{va|3}}', ok: 'Już 20 punktów wystarczyło, żeby wielomian przestał wariować.', podpowiedz: 'Przesuwaj m od lewej i patrz na pomarańczową liczbę.' },
      { tresc: '<b>C.</b> Trening ma MSE 0,05, walidacja 0,45, a walidacja wciąż wyraźnie spada z liczbą danych. Co zrobić: (1) zebrać więcej danych, (2) wziąć prostszy model z mniejszą liczbą cech… Wpisz numer odpowiedzi, która NIE pomoże: (3) zmniejszyć zbiór treningowy.', odpowiedz: 3, tolerancja: 0.001, wyjasnienie: 'Duża luka + spadająca walidacja = wariancja. Pomagają więcej danych (1) i prostszy model / regularyzacja (2). Mniej danych (3) tylko pogorszy sprawę.', podpowiedz: 'Która z trzech rzeczy zwiększa przeuczenie?' },
    ],
  });

  // ════════════════════ 11. ROZKŁAD DWUMIANOWY (ilu z n klientów kupi) ════════════════════
  const binPmf = (n, p) => { const w = []; let c = 1; for (let i = 0; i <= n; i++) { if (i) c = c * (n - i + 1) / i; w.push(c * Math.pow(p, i) * Math.pow(1 - p, n - i)); } return w; };
  dodaj('metoda-27-rozklady-zmiennych-dyskretnych-1', 'binom', {
    start: () => ({ n: 20, p: 0.3, k: 6, tryb: 'najwyzej', norm: 0 }),
    policz(st) {
      const n = +st.n, p = +st.p, k = Math.min(+st.k, n), tryb = st.tryb, f = binPmf(n, p), idx = f.map((_, i) => i).filter(i => tryb === 'rowne' ? i === k : (tryb === 'najwyzej' ? i <= k : i >= k));
      const P = pysum(idx.map(i => f[i])), mu = n * p, sd = Math.sqrt(n * p * (1 - p)), moda = f.indexOf(Math.max(...f));
      const z = tryb === 'rowne' ? null : (tryb === 'najwyzej' ? (k + 0.5 - mu) / sd : (k - 0.5 - mu) / sd), Pn = z === null ? npdf(k, mu, sd) : (tryb === 'najwyzej' ? Phi(z) : PhiSf(z));
      return { n, p, k, tryb, f, idx, P, P_proc: P * 100, pmf_k: f[k], mu, sd, moda, Pn, roznica_n: Math.abs(P - Pn), norm: +st.norm, q: 1 - p,
        zapis: tryb === 'rowne' ? 'P(X = ' + k + ')' : (tryb === 'najwyzej' ? 'P(X ≤ ' + k + ')' : 'P(X ≥ ' + k + ')'), rng: tryb === 'rowne' ? 'range(' + k + ', ' + (k + 1) + ')' : (tryb === 'najwyzej' ? 'range(0, ' + (k + 1) + ')' : 'range(' + k + ', n + 1)'),
        scipy: tryb === 'rowne' ? 'stats.binom.pmf(' + k + ', n, p)' : (tryb === 'najwyzej' ? 'stats.binom.cdf(' + k + ', n, p)' : 'stats.binom.sf(' + (k - 1) + ', n, p)'),
        na100: Math.round(P * 100), pojed: tryb === 'rowne' ? _F('dokładnie {0}', k) : (tryb === 'najwyzej' ? _F('najwyżej {0}', k) : _F('co najmniej {0}', k)) };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const fm = Math.max(...w.f, w.norm ? npdf(w.mu, w.mu, w.sd) : 0) * 1.12;
        const U = uklad(svg, api, { H: 320, xmin: -0.7, xmax: w.n + 0.7, ymin: 0, ymax: fm, xt: w.n > 20 ? 5 : (w.n > 10 ? 2 : 1), xtMob: w.n > 20 ? 10 : 5, xl: _T('X = ilu klientów kupi'), yt: fm > 0.3 ? 0.1 : (fm > 0.12 ? 0.05 : 0.02), yfmt: v => pl(v, 2), Bm: 40, T: 26 });
        const bw = Math.max(1.5, (U.sx(1) - U.sx(0)) * 0.8);
        w.f.forEach((v, i) => { const on = w.idx.includes(i);
          svg.appendChild(el('rect', { x: U.sx(i) - bw / 2, y: U.sy(v), width: bw, height: Math.max(0, U.B - U.sy(v)), fill: on ? K.brass : K.blue, opacity: on ? 0.95 : 0.45, 'data-cz': on ? 'P pmf' : 'pmf' })); });
        if (w.norm) { let d = ''; for (let x = -0.5; x <= w.n + 0.5; x += 0.05) d += (d ? 'L' : 'M') + U.sx(x).toFixed(1) + ' ' + U.sy(npdf(x, w.mu, w.sd)).toFixed(1); svg.appendChild(el('path', { d, fill: 'none', stroke: K.rust, 'stroke-width': 2, 'data-cz': 'norm' })); }
        svg.appendChild(el('line', { x1: U.sx(w.mu), x2: U.sx(w.mu), y1: U.T - 4, y2: U.B, stroke: K.ink, 'stroke-width': 1.5, 'stroke-dasharray': '5 4', 'data-cz': 'mu' }));
        svg.appendChild(el('text', { x: U.sx(w.mu), y: U.T - 10, 'text-anchor': 'middle', class: 'zw-et', fill: K.ink, 'data-cz': 'mu' }, _T('średnio n·p =') + ' ' + pl(w.mu, 1)));
        const g = el('g', { tabindex: 0, role: 'slider', class: 'zw-ciagnij', 'data-fokus': 'k', 'aria-label': 'k = ' + w.k, 'aria-valuenow': w.k });
        g.appendChild(el('polygon', { points: U.sx(w.k) + ',' + (U.B + 2) + ' ' + (U.sx(w.k) - 8) + ',' + (U.B + 16) + ' ' + (U.sx(w.k) + 8) + ',' + (U.B + 16), fill: K.brassD, 'data-cz': 'k' }));
        api.przeciagaj(g, X => { st.k = clamp(Math.round(U.ix(X)), 0, w.n); }); api.strzalki(g, d => { st.k = clamp(w.k + d, 0, w.n); }); svg.appendChild(g);
        svg.appendChild(el('text', { x: U.R - 4, y: U.T + 8, 'text-anchor': 'end', class: 'zw-et', fill: K.brassD, 'data-cz': 'P' }, w.zapis + ' = ' + pl(w.P, 4)));
      },
    },
  }, {
    takze: ['pojecie-rozklad-dwumianowy', 'metoda-numpy-liczby-losowe-9'],
    zajawka: 'ilu z n klientów kupi, gdy każdy kupuje z szansą p: słupki P(X = k), suma słupków = P(X ≤ k)',
    lead: 'Do sklepu wchodzi 20 klientów, każdy kupuje z szansą 30% — niezależnie od innych. Ilu kupi? Raz 4, raz 8, najczęściej około 6. Rozkład dwumianowy mówi, jak często zdarza się każda liczba: wystarczą dwie liczby — n (ile prób) i p (szansa sukcesu w jednej).',
    przewidz: { pytanie: '20 klientów, każdy kupuje z p = 0,3. Która liczba kupujących jest NAJBARDZIEJ prawdopodobna?', opcje: ['3', '6', '10'], poprawna: 1, ustaw: { n: 20, p: 0.3, k: 6, tryb: 'rowne' },
      wyjasnienie: 'Najwyższy słupek to k = {{moda}}: P(X = 6) = {{pmf_k|4}} — ok. {{na100}}%. To blisko średniej n·p = {{mu|1}}. Ale i tak w ponad 80% przypadków wyjdzie inna liczba niż 6!' },
    obraz_tytul: 'zmieniaj n i p, przesuwaj k (trójkąt pod osią)',
    obraz_opis: 'Słupki prawdopodobieństw rozkładu dwumianowego z zaznaczonym zakresem i średnią',
    podpis: '<b>Słupek nad k</b> = P(X = k): szansa, że kupi dokładnie k osób. <b class="k-zloty-ciemny">Złote słupki</b> = wybrany zakres; ich suma to wynik u góry. Przerywana = średnia n·p. <b class="k-czerwony">Czerwona krzywa</b> (po zaznaczeniu „pokaż przybliżenie normalne”) = przybliżenie rozkładem normalnym.',
    kontrolki: [
      { param: 'n', typ: 'suwak', min: 1, max: 40, krok: 1, wartosc: 20, etykieta: 'ilu klientów n' },
      { param: 'p', typ: 'suwak', min: 0.05, max: 0.95, krok: 0.05, wartosc: 0.3, etykieta: 'szansa zakupu p' },
      { param: 'k', typ: 'suwak', min: 0, max: 40, krok: 1, wartosc: 6, etykieta: 'k' },
      { param: 'tryb', typ: 'przelacznik', etykieta: 'licz:', opcje: [['P(X = k)', 'rowne'], ['P(X ≤ k)', 'najwyzej'], ['P(X ≥ k)', 'conajmniej']], wartosc: 'najwyzej' },
      { param: 'norm', typ: 'pole', wartosc: 0, etykieta: 'pokaż przybliżenie normalne' },
    ],
    liczby: [
      { et: '{{zapis}}', w: '{{P|4}}', pod: '≈ {{na100}} na 100 dni', cz: 'P' },
      { et: 'P(X = {{k}})', w: '{{pmf_k|4}}', pod: 'jeden słupek', cz: 'pmf' },
      { et: 'średnia n·p · odchylenie', w: '{{mu|2}} · {{sd|2}}', pod: '√(n·p·(1 − p))', cz: 'mu' },
      { et: 'przybliżenie normalne', w: '{{Pn|4}}', pod: 'różnica {{roznica_n|4}}', cz: 'norm' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'P', od: 0.95 }, kolor: 'good', tekst: '<b>{{zapis}} = {{P|3}} — prawie pewne.</b> W ok. {{na100}} dniach na 100 kupi {{pojed}} osób.' },
        { gdy: { w: 'P', do: 0.05 }, kolor: 'bad', tekst: '<b>{{zapis}} = {{P|4}} — rzadkość.</b> Gdyby tak się stało, warto sprawdzić, czy p naprawdę wynosi {{p}} (to już myślenie jak w teście statystycznym).' },
        { kolor: 'mid', tekst: '<b>{{zapis}} = {{P|3}}</b> — mniej więcej w {{na100}} dniach na 100 kupi {{pojed}} osób.' },
      ],
      akapity: [
        '<b>Sens.</b> Każdy klient to „rzut monetą” z szansą p = {{p}} na sukces. X liczy sukcesy w n = {{n}} rzutach. Najczęściej wychodzi koło średniej n·p = {{mu|1}}, a typowy rozrzut to √(n·p·(1 − p)) = {{sd|2}}.',
        '<b>Skąd słupek?</b> P(X = k) = (liczba sposobów wyboru k kupujących z n) × p^k × (1 − p)^(n − k). Np. dla k = {{k}}: C({{n}}, {{k}}) · {{p}}^{{k}} · {{q}}^(n − k) = {{pmf_k|4}}.',
        '<b>„Najwyżej” i „co najmniej”</b> to sumy słupków. P(X ≤ k) liczy <code>cdf</code>, a P(X ≥ k) = 1 − P(X ≤ k − 1) — w scipy <code>sf(k − 1)</code>. Uwaga na „− 1”: to najczęstszy błąd.',
        '<b>Przybliżenie normalne</b> (z poprawką ±0,5) działa, gdy n·p i n·(1 − p) są większe niż ok. 5. Teraz różnica to {{roznica_n|4}}.',
      ],
    },
    biblioteka: {
      intro: 'W scipy cały rozkład siedzi w <code>stats.binom</code>:',
      kod: R`from scipy import stats

n, p = {{n}}, {{p}}  #@n p
print(f"P(X = {{k}}) = {stats.binom.pmf({{k}}, n, p):.4f}")  #@pmf
#> P(X = {{k}}) = {{pmf_k|4}}
print(f"{{zapis}} = {{{scipy}}:.4f}")  #@P
#> {{zapis}} = {{P|4}}
print(f"średnia {stats.binom.mean(n, p):.2f}, odchylenie {stats.binom.std(n, p):.2f}")  #@mu
#> średnia {{mu|2}}, odchylenie {{sd|2}}`,
      opis: 'Losowanie: <code>np.random.default_rng(0).binomial(n, p, size=1000)</code> — 1000 symulowanych dni; ich histogram wygląda jak te słupki. Rozkład liczby prób do pierwszego sukcesu to <code>stats.geom</code>, a zdarzeń w czasie — <code>stats.poisson</code>.',
    },
    wzor: {
      tex: [R`\cz{pmf}{P(X = k)} = \binom{\cz{n}{n}}{k}\, \cz{p}{p}^k (1-p)^{n-k} \qquad \cz{P}{P(X \le k)} = \sum_{i=0}^{k} P(X = i) \qquad \cz{mu}{\mathbb{E}X = np}`,
        R`P(X = {{k}}) = \binom{ {{n}} }{ {{k}} } \cdot {{p}}^{ {{k}} } \cdot {{q}}^{ {{n}} - {{k}} } = {{pmf_k|4}}`],
      legenda: [
        ['n', R`n`, 'liczba prób (klientów)'], ['p', R`p`, 'szansa sukcesu w jednej próbie'], ['pmf', R`P(X=k)`, 'jeden słupek'],
        ['P', R`\sum`, 'suma złotych słupków'], ['mu', R`np`, 'średnia (przerywana)'], ['norm', R`\mathcal{N}`, 'przybliżenie normalne (czerwone)'],
      ],
      python: R`import math

n, p = {{n}}, {{p}}  #@n p
def pmf(k):  #@pmf
    return math.comb(n, k) * p ** k * (1 - p) ** (n - k)
wynik = sum(pmf(i) for i in {{rng}})  #@P
print(f"{pmf({{k}}):.4f} {wynik:.4f}")
#> {{pmf_k|4}} {{P|4}}`,
    },
    wynika: {
      strefy: [
        { kolor: 'good', gdy: { w: 'P', od: 0.95 }, html: '<b>P ≥ 0,95</b>: tak będzie prawie zawsze — można planować (np. zapas towaru na „co najwyżej k”).' },
        { kolor: 'mid', gdy: [{ w: 'P', od: 0.05 }, { w: 'P', do: 0.95 }], html: '<b>P od 0,05 do 0,95</b>: zwykła niepewność — podawaj wynik jako szansę, nie pewnik.' },
        { kolor: 'bad', gdy: { w: 'P', do: 0.05 }, html: '<b>P &lt; 0,05</b>: rzadkie zdarzenie. Gdy jednak się zdarzy, podejrzewaj, że p jest inne — to logika testu dwumianowego (<code>stats.binomtest</code>).' },
      ],
      praktyka: '<b>W praktyce DA:</b> dwumianowy opisuje każdą liczbę „sukcesów z n”: konwersje w teście A/B, wadliwe sztuki w partii, odpowiedzi „tak” w ankiecie. Proporcja sukcesów k/n ma błąd standardowy √(p(1 − p)/n) — stąd przedziały ufności dla procentów i test A/B. <b>W ML:</b> accuracy na teście z n przykładów to też „sukcesy z n” — przy 100 przykładach różnica 0,85 vs 0,88 łatwo może być przypadkiem. <i>Dalej:</i> test A/B (chi-kwadrat), rozkład Poissona, przybliżenie normalne.',
    },
    zadania: [
      { tresc: '<b>A.</b> Przy n = 20 ustaw p tak, żeby najbardziej prawdopodobne było dokładnie 10 kupujących.', warunek: [{ w: 'n', rowne: 20 }, { w: 'moda', rowne: 10 }], stan: 'p = {{p}} · najwyższy słupek: {{moda}}', ok: 'p = 0,5 — symetryczne słupki wokół 10.', podpowiedz: 'Średnia n·p ma wynosić 10.' },
      { tresc: '<b>B.</b> Szansa zakupu p = 0,1. Ilu klientów n potrzeba, żeby z szansą co najmniej 90% kupił choć jeden? (ustaw P(X ≥ 1))', warunek: [{ w: 'p', rowne: 0.1 }, { w: 'tryb', rowne: 'conajmniej' }, { w: 'k', rowne: 1 }, { w: 'P', od: 0.9 }, { w: 'n', do: 23 }], stan: 'n = {{n}} · P(X ≥ 1) = {{P|4}}', ok: 'n = 22: 1 − 0,9²² = 0,902.', podpowiedz: 'P(X ≥ 1) = 1 − P(nikt) = 1 − 0,9ⁿ. Zwiększaj n.' },
      { tresc: '<b>C.</b> 50 klientów, każdy kupuje z p = 0,2. Ilu kupi średnio?', odpowiedz: 10, tolerancja: 0.001, wyjasnienie: 'n·p = 50 · 0,2 = 10. Rozrzut: √(50 · 0,2 · 0,8) = √8 ≈ 2,83.', podpowiedz: 'Średnia dwumianowego to n·p.' },
    ],
  });

  // ════════════════════ 12. TEST A/B (chi-kwadrat 2×2: konwersje dwóch wersji strony) ════════════════════
  function chiAB(kA, nA, kB, nB, kor) {
    const O = [[kA, nA - kA], [kB, nB - kB]], N = nA + nB, rz = [nA, nB], ko = [kA + kB, N - kA - kB];
    const E = rz.map(r => ko.map(c => r * c / N)), Oc = O.map((w, i) => w.map((o, j) => { if (!kor) return o; const d = E[i][j] - o; return o + Math.min(0.5, Math.abs(d)) * Math.sign(d); }));
    let chi = 0; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const d = Oc[i][j] - E[i][j]; chi += d * d / E[i][j]; }
    return { O, E, chi, p: ko[0] && ko[1] ? erfc(Math.sqrt(chi / 2)) : 1 };
  }
  dodaj('metoda-33-test-chi-kwadrat-1', 'ab', {
    start: () => ({ n: 1000, pA: 5, pB: 6.5, kor: 1, alfa: 0.05 }),
    policz(st) {
      const n = +st.n, kA = Math.round(n * st.pA / 100), kB = Math.round(n * st.pB / 100), kor = +st.kor, r = chiAB(kA, n, kB, n, kor), r0 = chiAB(kA, n, kB, n, 0), r1 = chiAB(kA, n, kB, n, 1);
      const a = kA / n, b = kB / n, se = v => Math.sqrt(v * (1 - v) / n), odrz = r.p < +st.alfa ? 1 : 0;
      const pyl = M => '[' + M.map(w => '[' + w.map(v => py(v, 1)).join(', ') + ']').join(', ') + ']';
      return { n, kA, kB, a, b, a_proc: a * 100, b_proc: b * 100, roz_pp: (b - a) * 100, roz_abs_pp: Math.abs(b - a) * 100, lift: a ? (b / a - 1) * 100 : 0, kor, chi: r.chi, p: r.p, O: r.O, E: r.E, odrz, alfa: +st.alfa,
        p_bez: r0.p, p_z: r1.p, E_txt: pyl(r.E), seA: se(a), seB: se(b), loA: a - 1.96 * se(a), hiA: a + 1.96 * se(a), loB: b - 1.96 * se(b), hiB: b + 1.96 * se(b), nieA: n - kA, nieB: n - kB,
        decyzja: odrz ? _T('różnica istotna') : _T('brak podstaw (może być przypadek)'), kor_txt: kor ? 'True' : 'False', na1000: r.p < 0.0005 ? _T('mniej niż 1') : String(Math.round(r.p * 1000)), E11: r.E[0][0] };
    },
    dodatek(st, w) {
      const k = (v, e, cz) => '<td data-cz="' + cz + '">' + v + '<br><small class="k-szary">' + _T('oczek.') + ' ' + pl(e, 1) + '</small></td>';
      return '<div class="zw-tab-wrap"><table class="zw-tab"><tr><th>' + _T('wersja') + '</th><th data-cz="O">' + _T('kupił') + '</th><th data-cz="O">' + _T('nie kupił') + '</th><th>' + _T('razem') + '</th></tr>'
        + '<tr><td>A</td>' + k(w.kA, w.E[0][0], 'O E') + k(w.nieA, w.E[0][1], 'O E') + '<td>' + w.n + '</td></tr>'
        + '<tr><td>B</td>' + k(w.kB, w.E[1][0], 'O E') + k(w.nieB, w.E[1][1], 'O E') + '<td>' + w.n + '</td></tr></table></div>'
        + '<p class="zw-pasek-opis">' + _T('„Oczekiwane” = ile byłoby w każdej kratce, gdyby wersja NIE miała wpływu (ta sama konwersja w A i B). χ² mierzy, jak daleko obserwacje są od oczekiwanych.') + '</p>';
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const mx = Math.max(w.hiA, w.hiB, 0.05) * 1.15;
        const U = uklad(svg, api, { H: 200, xmin: 0, xmax: mx * 100, ymin: 0, ymax: 2, xt: mx > 0.3 ? 5 : (mx > 0.12 ? 2 : 1), xtMob: mx > 0.12 ? 5 : 2, xl: _T('konwersja (%) z 95% przedziałem'), bezY: true, L: 40, T: 10 });
        [['A', w.a, w.loA, w.hiA, K.blue, 1.4], ['B', w.b, w.loB, w.hiB, LK.pomaranczowy, 0.6]].forEach(([n, v, lo, hi, kol, y]) => {
          svg.appendChild(el('rect', { x: U.sx(0), y: U.sy(y) - 16, width: Math.max(1, U.sx(v * 100) - U.sx(0)), height: 32, rx: 4, fill: kol, opacity: 0.75, 'data-cz': 'O' }));
          svg.appendChild(el('line', { x1: U.sx(Math.max(0, lo) * 100), x2: U.sx(hi * 100), y1: U.sy(y), y2: U.sy(y), stroke: K.ink, 'stroke-width': 2, 'data-cz': 'se' }));
          [Math.max(0, lo), hi].forEach(u => svg.appendChild(el('line', { x1: U.sx(u * 100), x2: U.sx(u * 100), y1: U.sy(y) - 9, y2: U.sy(y) + 9, stroke: K.ink, 'stroke-width': 2, 'data-cz': 'se' })));
          svg.appendChild(el('text', { x: U.L - 8, y: U.sy(y) + 5, 'text-anchor': 'end', class: 'zw-et', fill: kol }, n));
          svg.appendChild(el('text', { x: U.sx(hi * 100) + 8, y: U.sy(y) + 5, class: 'zw-et', fill: kol }, pl(v * 100, 2) + '%'));
        });
      },
    },
  }, {
    takze: ['pojecie-test-chi-kwadrat', 'metoda-33-test-chi-kwadrat-1', 'metoda-st-chi2'],
    zajawka: 'dwie wersje strony, konwersja 5% vs 6,5%: tabela 2×2, oczekiwane liczności, χ², p-value — i ile osób trzeba',
    lead: 'Wersja A strony sprzedaje 5% odwiedzającym, wersja B — 6,5%. Czy B jest naprawdę lepsza, czy to szczęście? Test chi-kwadrat porównuje to, co widzimy w tabeli „kupił / nie kupił”, z tym, czego byśmy oczekiwali, gdyby wersja nie miała żadnego znaczenia.',
    przewidz: { pytanie: 'Ta sama różnica 5% vs 6,5%, ale tylko po 200 osób na wersję. Czy test uzna ją za istotną?', opcje: ['tak', 'nie — przy 200 osobach to może być przypadek'], poprawna: 1, ustaw: { n: 200, pA: 5, pB: 6.5 },
      wyjasnienie: 'Przy n = 200: {{kA}} vs {{kB}} kupujących, p = {{p|3}} — daleko od istotności. Ta sama różnica przy 1000 osób na wersję daje p ok. 0,18, a przy 5000 — wyraźnie poniżej 0,05. Małe różnice wymagają dużych prób.' },
    obraz_tytul: 'zmieniaj liczbę odwiedzających i konwersje obu wersji',
    obraz_opis: 'Słupki konwersji wersji A i B z 95-procentowymi przedziałami ufności',
    podpis: '<b>Słupki</b> = konwersja każdej wersji, <b>wąsy</b> = 95% przedział ufności (p ± 1,96·√(p(1 − p)/n)). Gdy wąsy mocno na siebie nachodzą, różnica łatwo może być przypadkiem. Pod spodem: tabela obserwowanych i oczekiwanych liczności.',
    kontrolki: [
      { param: 'n', typ: 'suwak', wartosci: [100, 200, 500, 1000, 2000, 5000, 10000], wartosc: 1000, etykieta: 'osób na wersję n' },
      { param: 'pA', typ: 'suwak', min: 0.5, max: 20, krok: 0.5, wartosc: 5, etykieta: 'konwersja A', jednostka: '%' },
      { param: 'pB', typ: 'suwak', min: 0.5, max: 20, krok: 0.5, wartosc: 6.5, etykieta: 'konwersja B', jednostka: '%' },
      { param: 'kor', typ: 'pole', wartosc: 1, etykieta: 'poprawka Yatesa (domyślna w scipy)' },
      { param: 'alfa', typ: 'przelacznik', etykieta: 'α:', opcje: [['0,01', 0.01], ['0,05', 0.05]], wartosc: 0.05 },
    ],
    liczby: [
      { et: 'kupiło A · B', w: '{{kA}} · {{kB}}', pod: 'z {{n}} na wersję', cz: 'O' },
      { et: 'różnica', w: '{{roz_pp|2}} pp', pod: 'B względem A: {{lift|1}}%', cz: 'O' },
      { et: 'χ² (df = 1)', w: '{{chi|3}}', pod: 'poprawka: {{kor_txt}}', cz: 'chi' },
      { et: 'p-value', w: '{{p|4}}', pod: '{{decyzja}}', cz: 'p' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'odrz', rowne: 1 }, kolor: 'good', tekst: '<b>p = {{p|4}} &lt; {{alfa}}: różnica istotna.</b> Gdyby wersja nie miała znaczenia, tak dużą różnicę ({{roz_abs_pp|2}} pp) przy {{n}} osobach na wersję widzielibyśmy w ok. {{na1000}} testach na 1000. Wdrażamy lepszą wersję — ale sprawdź, czy {{roz_abs_pp|2}} pp jest warte zmiany.' },
        { kolor: 'mid', tekst: '<b>p = {{p|4}} ≥ {{alfa}}: nie możemy stwierdzić różnicy.</b> {{roz_abs_pp|2}} pp przy {{n}} osobach na wersję to wynik, który przypadek daje w ok. {{na1000}} testach na 1000. Może różnica jest, ale próba za mała — zbierz więcej danych (zaplanuj n z góry).' },
      ],
      akapity: [
        '<b>Sens.</b> Gdyby obie wersje sprzedawały tak samo, oczekiwalibyśmy po {{E11|1}} kupujących w każdej (średnia z obu). Widzimy {{kA}} i {{kB}}. χ² sumuje „(obserwowane − oczekiwane)² ÷ oczekiwane” po czterech kratkach tabeli: {{chi|3}}.',
        '<b>p-value</b> = jak często przypadek dałby χ² co najmniej {{chi|2}}, gdyby wersje były takie same: {{p|4}}. Z poprawką Yatesa (scipy robi ją domyślnie przy 2×2) p = {{p_z|4}}, bez niej {{p_bez|4}} — poprawka jest ostrożniejsza.',
        '<b>Wielkość próby.</b> Przy tej samej różnicy p-value spada, gdy rośnie n: wąsy się kurczą jak 1/√n. Małe różnice (1–2 pp przy konwersji 5%) wymagają tysięcy osób na wersję.',
        '<b>Wniosek.</b> Istotność ≠ ważność: przy milionie osób nawet 0,1 pp będzie „istotne”. Zawsze podawaj różnicę z przedziałem ufności i ustal n oraz α PRZED startem testu (bez podglądania w trakcie).',
      ],
    },
    biblioteka: {
      intro: 'W scipy: <code>stats.chi2_contingency</code> na tabeli 2×2 (wiersze = wersje, kolumny = kupił / nie):',
      kod: R`from scipy import stats

tabela = [[{{kA}}, {{nieA}}],     # A: kupił, nie kupił  #@O
          [{{kB}}, {{nieB}}]]     # B
chi2, p, dof, oczekiwane = stats.chi2_contingency(tabela, correction={{kor_txt}})  #@chi p E
print(f"chi2 = {chi2:.3f}, p = {p:.4f}, df = {dof}")
#> chi2 = {{chi|3}}, p = {{p|4}}, df = 1
print("oczekiwane:", oczekiwane.round(1).tolist())  #@E
#> oczekiwane: {{E_txt}}
print("różnica istotna" if p < {{alfa}} else "brak podstaw (może być przypadek)")
#> {{decyzja}}`,
      opis: 'To samo testem dla proporcji: <code>statsmodels.stats.proportion.proportions_ztest([{{kA}}, {{kB}}], [{{n}}, {{n}}])</code> (bez poprawki daje to samo p co chi2 z <code>correction=False</code>). Ile osób potrzeba: <code>statsmodels.stats.power.NormalIndPower().solve_power(…)</code>.',
    },
    wzor: {
      tex: [R`\cz{chi}{\chi^2} = \sum_{\text{4 kratki}} \frac{(\cz{O}{O} - \cz{E}{E})^2}{\cz{E}{E}} \qquad \cz{E}{E_{ij}} = \frac{\text{suma wiersza}_i \cdot \text{suma kolumny}_j}{N} \qquad \cz{p}{p} = P(\chi^2_1 \ge \chi^2)`,
        R`E_{A,\text{kupił}} = \frac{ {{n}} \cdot ({{kA}} + {{kB}}) }{ 2\cdot{{n}} } = {{E11|1}} \qquad \chi^2 = {{chi|3}},\; p = {{p|4}}`],
      legenda: [
        ['O', R`O`, 'obserwowane liczności (tabela)'], ['E', R`E`, 'oczekiwane, gdyby wersja nie miała wpływu'],
        ['chi', R`\chi^2`, 'statystyka: suma „odległości” obserwacji od oczekiwań'], ['p', R`p`, 'p-value z rozkładu χ² o 1 stopniu swobody'], ['se', R`\pm 1{,}96\,SE`, 'wąsy na rysunku'],
      ],
      python: R`import math

O = [[{{kA}}, {{nieA}}], [{{kB}}, {{nieB}}]]  #@O
N = sum(map(sum, O))
wiersze = [sum(w) for w in O]
kolumny = [O[0][j] + O[1][j] for j in range(2)]
chi2 = 0
for i in range(2):
    for j in range(2):
        E = wiersze[i] * kolumny[j] / N  #@E
        o = O[i][j]
        if {{kor_txt}}:                     # poprawka Yatesa: obserwacja o 0,5 bliżej oczekiwanej
            o += min(0.5, abs(E - o)) * (1 if E > o else -1 if E < o else 0)
        chi2 += (o - E) ** 2 / E  #@chi
p = math.erfc(math.sqrt(chi2 / 2))       # ogon χ² z 1 stopniem swobody  #@p
print(f"{chi2:.3f} {p:.4f}")
#> {{chi|3}} {{p|4}}`,
    },
    wynika: {
      strefy: [
        { kolor: 'good', gdy: { w: 'odrz', rowne: 1 }, html: '<b>Istotne</b>: różnica raczej nie jest przypadkiem. Oceń jeszcze, czy jest opłacalna (przedział ufności różnicy, koszt wdrożenia).' },
        { kolor: 'mid', gdy: [{ w: 'odrz', rowne: 0 }, { w: 'roz_abs_pp', od: 1 }], html: '<b>Nieistotne, ale różnica spora</b>: prawdopodobnie za mała próba — test ma małą moc. Zaplanuj większe n.' },
        { kolor: 'bad', gdy: [{ w: 'odrz', rowne: 0 }, { w: 'roz_abs_pp', do: 1 }], html: '<b>Nieistotne i różnica mała</b>: wersje praktycznie równe — wybierz tańszą w utrzymaniu.' },
      ],
      praktyka: '<b>W praktyce DA:</b> testy A/B na konwersjach, kliknięciach, rezygnacjach — tabela 2×2 i <code>chi2_contingency</code> albo test proporcji. Przy wielu wariantach naraz (A/B/C/D) rośnie ryzyko fałszywego odkrycia → korekta Bonferroniego. Ten sam test sprawdza zależność dwóch cech kategorycznych (płeć × przeżycie na Titanicu: <code>pd.crosstab</code> → <code>chi2_contingency</code>). Warunek: oczekiwane liczności ≥ 5 w każdej kratce (inaczej <code>stats.fisher_exact</code>). <i>Dalej:</i> moc testu i planowanie n, test t dla średnich (np. wartość koszyka), przedział ufności różnicy proporcji.',
    },
    zadania: [
      { tresc: '<b>A.</b> Konwersje 5% vs 6% (różnica 1 pp). Znajdź najmniejsze n z listy, przy którym test (z poprawką, α = 0,05) uznaje różnicę za istotną.', warunek: [{ w: 'roz_pp', od: 0.999, do: 1.001 }, { w: 'a_proc', od: 4.999, do: 5.001 }, { w: 'kor', rowne: 1 }, { w: 'alfa', rowne: 0.05 }, { w: 'odrz', rowne: 1 }, { w: 'n', do: 6000 }], stan: 'n = {{n}} · p = {{p|4}}', ok: 'Dopiero kilka tysięcy osób na wersję wykrywa różnicę 1 pp.', podpowiedz: 'Ustaw A = 5%, B = 6% i zwiększaj n.' },
      { tresc: '<b>B.</b> Ustaw dużą różnicę (co najmniej 3 pp), która mimo to wychodzi NIEISTOTNA.', warunek: [{ w: 'roz_abs_pp', od: 2.999 }, { w: 'odrz', rowne: 0 }], stan: 'różnica {{roz_abs_pp|2}} pp · n = {{n}} · p = {{p|4}}', ok: 'Mała próba = duża niepewność, nawet przy dużej różnicy.', podpowiedz: 'Zmniejsz n do 100.' },
      { tresc: '<b>C.</b> Po 100 osób na wersję: A kupiło 10, B kupiło 20. Ile kupujących OCZEKUJEMY w wersji A, gdyby wersja nie miała wpływu?', odpowiedz: 15, tolerancja: 0.001, wyjasnienie: 'Razem kupiło 30 z 200 (15%). Przy braku różnicy w każdej wersji oczekujemy 15% · 100 = 15 kupujących.', podpowiedz: 'Wspólna konwersja razy liczba osób w wersji.' },
    ],
  });

  // ════════════════════ 13. k-MEANS (Lloyd krok po kroku, 12 klientów na mapie) ════════════════════
  const KM_X = [[1.2, 2.1], [2.4, 1.3], [7.6, 1.9], [1.8, 3.2], [6.3, 2.8], [3.1, 2.4], [5.5, 8.8], [8.2, 3.4], [4.2, 7.9], [7.1, 4.0], [6.1, 7.4], [4.9, 6.6]];
  const KM_STARTY = { roz: [5, 4, 11, 7], blisko: [0, 3, 4, 9], pierwsze: [0, 1, 2, 3] };   // rozrzucony · dwa środki obok siebie · pierwsze k punktów
  const kmStart = (s, k) => (KM_STARTY[s] || KM_STARTY.roz).slice(0, k);
  const kmRint = v => { const f = Math.floor(v), r = v - f; if (r === 0.5) return f % 2 === 0 ? f : f + 1; return Math.round(v); };
  const kmR = v => { const x = kmRint(v * 1e4) / 1e4; return Number.isInteger(x) ? x.toFixed(1) : String(x); };   // np.round(…, 4): średnie z liczb o 1 miejscu po przecinku nie mają remisu na 5. miejscu
  function kmLloyd(X, start, k, maxIt) {
    let C = start.map(i => X[i].slice()), et = null, remis = false; const hist = [{ C: C.map(c => c.slice()), et: null }]; let krok = 0;
    for (krok = 1; krok <= 100; krok++) {
      const nowe = X.map(x => { let b = 0, bd = Infinity; C.forEach((c, j) => { const a = x[0] - c[0], e = x[1] - c[1], d = a * a + e * e; if (Math.abs(d - bd) < 1e-9) remis = true; if (d < bd) { if (bd - d < 1e-9) remis = true; bd = d; b = j; } }); return b; });
      const stab = et && nowe.every((v, i) => v === et[i]); hist[hist.length - 1].et = nowe;
      if (stab) break;
      et = nowe;
      C = C.map((c, j) => { const P = X.filter((_, i) => et[i] === j); return P.length ? [0, 1].map(d => pysum(P.map(p => p[d])) / P.length) : c; });
      hist.push({ C: C.map(c => c.slice()), et: null });
    }
    const inertia = pysum(X.map((x, i) => { const c = C[et[i]], a = x[0] - c[0], e = x[1] - c[1]; return a * a + e * e; }));
    return { C, et, krok, inertia, hist, remis };
  }
  // to samo, co robi sklearn (_kmeans_single_lloyd): stop przy tych samych etykietach ALBO gdy środki przesunęły się o ≤ tol
  // (tol = 1e-4 · średnia wariancja kolumn); po stopie „tol” — ponowne przypisanie. Daje te same n_iter_ i inertia_.
  function kmSklearn(X, start, k) {
    const n = X.length, war = [0, 1].map(d => { const m = mean(X.map(p => p[d])); return mean(X.map(p => (p[d] - m) ** 2)); }), tol = (war[0] + war[1]) / 2 * 1e-4;
    let C = start.map(i => X[i].slice()), old = X.map(() => -1), et = null, i = 0, scisle = false;
    const przypisz = Cc => X.map(x => { let b = 0, bd = Infinity; Cc.forEach((c, j) => { const a = x[0] - c[0], e = x[1] - c[1], d = a * a + e * e; if (d < bd) { bd = d; b = j; } }); return b; });
    for (i = 0; i < 300; i++) {
      et = przypisz(C);
      const Cn = C.map((c, j) => { const P = X.filter((_, q) => et[q] === j); return P.length ? [0, 1].map(d => pysum(P.map(p => p[d])) / P.length) : c; });
      const shift = sum(C.map((c, j) => (Cn[j][0] - c[0]) ** 2 + (Cn[j][1] - c[1]) ** 2)); C = Cn;
      if (et.every((v, q) => v === old[q])) { scisle = true; break; }
      if (shift <= tol) break;
      old = et.slice();
    }
    if (!scisle) et = przypisz(C);
    const inertia = pysum(X.map((x, q) => { const c = C[et[q]], a = x[0] - c[0], e = x[1] - c[1]; return a * a + e * e; }));
    return { C, et, n_iter: i + 1, inertia };
  }
  dodaj('metoda-ml-kmeans-klaster-nie-jest-klasa-api-1', 'kmeans', {
    start: () => ({ X: KM_X.map(p => p.slice()), k: 3, start: 'blisko', it: 0 }),
    akcje: { reset: st => { st.X = KM_X.map(p => p.slice()); } },
    policz(st) {
      const X = st.X, k = +st.k, startI = kmStart(st.start, k), r = kmLloyd(X, startI, k), it = Math.min(+st.it, r.hist.length - 1), H = r.hist[it];
      const etH = H.et || r.et, inH = pysum(X.map((x, i) => { const c = H.C[etH[i]], a = x[0] - c[0], e = x[1] - c[1]; return a * a + e * e; }));
      const lokiec = [1, 2, 3, 4].map(kk => kmLloyd(X, kmStart(st.start, kk), kk).inertia);
      const rozm = [...Array(k).keys()].map(j => r.et.filter(e => e === j).length);
      const sk = kmSklearn(X, startI, k), najl = Math.min(...['roz', 'blisko', 'pierwsze'].map(s0 => kmLloyd(X, kmStart(s0, k), k).inertia));
      return { X, k, start: EN ? ({ blisko: 'two side by side', roz: 'spread out', pierwsze: 'first k points' }[st.start] || st.start) : st.start, startI, C: r.C, et: r.et, krok: r.krok, inertia: r.inertia, hist: r.hist, it, H, etH, inH, gotowe: it >= r.hist.length - 1 ? 1 : 0, lokiec, rozm, rozm_txt: rozm.join(', '),
        X_txt: '[' + X.map(p => '[' + p.join(', ') + ']').join(', ') + ']', start_txt: '[' + startI.join(', ') + ']', C_txt: '[' + sk.C.map(c => '[' + c.map(kmR).join(', ') + ']').join(', ') + ']', et_txt: '[' + r.et.join(', ') + ']',
        sk_et_txt: '[' + sk.et.join(', ') + ']', sk_inertia: sk.inertia, sk_iter: sk.n_iter, remis: r.remis ? 1 : 0, najl, utknal: r.inertia > najl * 1.3 + 1e-9 ? 1 : 0,
        remis_txt: r.remis ? _T('<b>⚠ Teraz jakiś punkt leży dokładnie w tej samej odległości od dwóch środków (remis).</b> Strona wybiera wtedy pierwszy środek, a sklearn (liczy na danych przesuniętych o średnią, z innymi zaokrągleniami) może wybrać drugi — wtedy wydruk z Pythona różni się od podglądu. Przesuń punkt o kratkę. ') : '',
        lok_txt: lokiec.map(v => pl(v, 1)).join(' · '), spadek_k: k > 1 ? lokiec[k - 2] - lokiec[k - 1] : 0, nast: k < 4 ? lokiec[k - 1] - lokiec[k] : 0, n_krokow: r.hist.length - 1 };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560, S = Math.min(mob ? W - 20 : W * 0.62, 430), H = mob ? S + 190 : S + 20; api.rozmiar(W, H);
        const L = 28, T = 10, k = (S - 40) / 10, sx = v => L + v * k, sy = v => T + (10 - v) * k, ix = X => (X - L) / k, iy = Y => 10 - (Y - T) / k;
        for (let v = 0; v <= 10; v++) { svg.appendChild(el('line', { x1: sx(v), x2: sx(v), y1: sy(0), y2: sy(10), stroke: K.line, 'stroke-width': 0.5 })); svg.appendChild(el('line', { x1: sx(0), x2: sx(10), y1: sy(v), y2: sy(v), stroke: K.line, 'stroke-width': 0.5 }));
          if (v % 2 === 0) { svg.appendChild(el('text', { x: sx(v), y: sy(0) + 14, 'text-anchor': 'middle', class: 'zw-tick' }, v)); svg.appendChild(el('text', { x: sx(0) - 6, y: sy(v) + 4, 'text-anchor': 'end', class: 'zw-tick' }, v)); } }
        const kol = j => [K.blue, LK.pomaranczowy, K.moss, LK.fioletowy, K.rust][j];
        // ślady środków do bieżącego kroku
        for (let j = 0; j < w.k; j++) { const d = w.hist.slice(0, w.it + 1).map((h, i) => (i ? 'L' : 'M') + sx(h.C[j][0]).toFixed(1) + ' ' + sy(h.C[j][1]).toFixed(1)).join(''); svg.appendChild(el('path', { d, fill: 'none', stroke: kol(j), 'stroke-width': 2, 'stroke-dasharray': '4 3', opacity: 0.7, 'data-cz': 'c' })); }
        w.X.forEach((x, i) => { const j = w.etH[i], c = w.H.C[j]; svg.appendChild(el('line', { x1: sx(x[0]), y1: sy(x[1]), x2: sx(c[0]), y2: sy(c[1]), stroke: kol(j), 'stroke-width': 1, opacity: 0.45, 'data-cz': 'd' })); });
        w.X.forEach((x, i) => { const j = w.etH[i], st0 = w.startI.includes(i);
          const g = el('circle', { cx: sx(x[0]), cy: sy(x[1]), r: 8, fill: kol(j), stroke: st0 ? K.ink : K.paper, 'stroke-width': st0 ? 2.5 : 2, tabindex: 0, role: 'button', class: 'zw-ciagnij', 'data-fokus': 'km' + i, 'data-cz': 'x', 'aria-label': _F('klient {0}: ({1}, {2}) — grupa {3}; strzałki przesuwają o 0,1', i + 1, x[0], x[1], j) });
          api.przeciagaj(g, (X, Y) => { st.X[i] = [clamp(Math.round(ix(X) * 10) / 10, 0, 10), clamp(Math.round(iy(Y) * 10) / 10, 0, 10)]; });
          api.strzalki(g, (dx, dy) => { st.X[i] = [clamp(Math.round((x[0] + dx / 10) * 10) / 10, 0, 10), clamp(Math.round((x[1] + dy / 10) * 10) / 10, 0, 10)]; }, true);
          svg.appendChild(g); });
        w.H.C.forEach((c, j) => { const X0 = sx(c[0]), Y0 = sy(c[1]);
          svg.appendChild(el('path', { d: 'M' + (X0 - 9) + ' ' + (Y0 - 9) + 'L' + (X0 + 9) + ' ' + (Y0 + 9) + 'M' + (X0 + 9) + ' ' + (Y0 - 9) + 'L' + (X0 - 9) + ' ' + (Y0 + 9), stroke: K.paper, 'stroke-width': 7, 'stroke-linecap': 'round' }));
          svg.appendChild(el('path', { d: 'M' + (X0 - 9) + ' ' + (Y0 - 9) + 'L' + (X0 + 9) + ' ' + (Y0 + 9) + 'M' + (X0 + 9) + ' ' + (Y0 - 9) + 'L' + (X0 - 9) + ' ' + (Y0 + 9), stroke: kol(j), 'stroke-width': 4, 'stroke-linecap': 'round', 'data-cz': 'c' })); });
        // łokieć: inertia dla k = 1…4
        const L2 = mob ? 40 : S + 50, R2 = W - 14, T2 = mob ? S + 30 : 30, B2 = mob ? H - 30 : S - 30, mx = Math.max(...w.lokiec) * 1.05, sx2 = kk => L2 + (kk - 1) / 3 * (R2 - L2), sy2 = v => B2 - v / mx * (B2 - T2);
        svg.appendChild(el('text', { x: L2, y: T2 - 12, class: 'zw-tick' }, _T('inertia dla k = 1…4 („łokieć”)')));
        svg.appendChild(el('line', { x1: L2, x2: R2, y1: B2, y2: B2, stroke: K.muted }));
        svg.appendChild(el('path', { d: w.lokiec.map((v, i) => (i ? 'L' : 'M') + sx2(i + 1).toFixed(1) + ' ' + sy2(v).toFixed(1)).join(''), fill: 'none', stroke: K.ink, 'stroke-width': 2, 'data-cz': 'in' }));
        w.lokiec.forEach((v, i) => { svg.appendChild(el('circle', { cx: sx2(i + 1), cy: sy2(v), r: i + 1 === w.k ? 6 : 4, fill: i + 1 === w.k ? K.brass : K.ink, 'data-cz': 'in' }));
          svg.appendChild(el('text', { x: sx2(i + 1), y: B2 + 15, 'text-anchor': 'middle', class: 'zw-tick' }, i + 1)); svg.appendChild(el('text', { x: sx2(i + 1) + (i === 3 ? -6 : 6), y: sy2(v) - 6, 'text-anchor': i === 3 ? 'end' : 'start', class: 'zw-tick' }, pl(v, 0))); });
      },
    },
  }, {
    takze: ['pojecie-klasteryzacja', 'metoda-ml-kmeans-klaster-nie-jest-klasa-api-1', 'metoda-ml-kmeans-klaster-nie-jest-klasa-api-1', 'pojecie-metoda-lokcia', 'pojecie-centroid', 'pojecie-metoda-lokcia'],
    zajawka: '12 klientów na mapie: przypisz do najbliższego środka → przesuń środek na średnią → powtórz; inertia i „łokieć”',
    lead: 'k-means dzieli punkty na k grup bez żadnych etykiet. Przepis jest prosty: postaw k „środków”, każdy punkt przypisz do najbliższego środka, przesuń każdy środek na średnią swoich punktów — i powtarzaj, aż nic się nie zmienia. Zobacz to krok po kroku.',
    przewidz: { pytanie: 'Startujesz z trzema środkami, z których dwa stoją w tej samej grupie (lewy dół). Czy k-means zawsze znajdzie 3 „naturalne” grupy?', opcje: ['tak, zawsze', 'nie — wynik zależy od startu'], poprawna: 1, ustaw: { start: 'pierwsze', k: 3, it: 6 },
      wyjasnienie: 'Ze startu „pierwsze 3 punkty” algorytm utyka: inertia {{inertia|1}}, grupy {{rozm_txt}} — dwa środki dzielą lewą dolną grupę, a dwie pozostałe dostały jeden wspólny. Ze startu „rozrzucony” wychodzi 12,7. Dlatego sklearn wybiera start sprytniej („k-means++”), a z <code>n_init=10</code> startuje 10 razy i bierze najlepszy wynik.' },
    obraz_tytul: 'zmieniaj k i krok algorytmu, przeciągaj klientów',
    obraz_opis: 'Punkty na płaszczyźnie pokolorowane według grupy, środki grup ze śladem ruchu oraz wykres inertia dla k od 1 do 4',
    podpis: '<b>Kropki</b> = klienci (kolor = grupa w tym kroku; z czarną obwódką = punkty startowe środków). <b>×</b> = środki grup, przerywane ślady = jak się przesuwały. Cienkie linie = „do którego środka mam najbliżej”. <b>Prawo:</b> inertia (suma kwadratów odległości do środków) dla k = 1…4.',
    kontrolki: [
      { param: 'k', typ: 'suwak', min: 1, max: 4, krok: 1, wartosc: 3, etykieta: 'liczba grup k' },
      { param: 'it', typ: 'suwak', min: 0, max: 6, krok: 1, wartosc: 0, etykieta: 'krok algorytmu' },
      { param: 'start', typ: 'przelacznik', etykieta: 'start środków:', opcje: [['dwa obok siebie', 'blisko'], ['rozrzucony', 'roz'], ['pierwsze k punktów', 'pierwsze']], wartosc: 'blisko' },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ klienci' },
    ],
    liczby: [
      { et: 'inertia w kroku {{it}}', w: '{{inH|2}}', pod: 'na końcu: {{inertia|2}}', cz: 'in' },
      { et: 'kroków do końca', w: '{{n_krokow}}', pod: 'potem nic się nie zmienia', cz: 'c' },
      { et: 'rozmiary grup', w: '{{rozm_txt}}', pod: 'po zakończeniu', cz: 'x' },
      { et: 'inertia k = 1…4', w: '<span class="zw-male">{{lok_txt}}</span>', pod: 'szukaj „łokcia”', cz: 'in' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'gotowe', rowne: 0 }, kolor: 'mid', tekst: '<b>Krok {{it}} z {{n_krokow}}:</b> środki jeszcze się przesuwają, inertia {{inH|2}} (na końcu będzie {{inertia|2}}). Przesuń suwak „krok” dalej.' },
        { gdy: [{ w: 'gotowe', rowne: 1 }, { w: 'utknal', rowne: 1 }], kolor: 'bad', tekst: '<b>Algorytm utknął w gorszym rozwiązaniu:</b> inertia {{inertia|2}}, a z innego startu da się zejść do {{najl|2}}. Każdy krok tylko poprawia to, co jest — nie „przeskoczy” do lepszego układu grup. Zmień start.' },
        { gdy: { w: 'k', rowne: 1 }, kolor: 'mid', tekst: '<b>k = 1:</b> jeden środek = średnia wszystkich punktów; inertia {{inertia|1}} to po prostu całkowity rozrzut danych.' },
        { kolor: 'good', tekst: '<b>Gotowe po {{n_krokow}} krokach:</b> grupy {{rozm_txt}}, inertia {{inertia|2}}. Kolejny krok niczego już nie zmienia — algorytm się zatrzymuje.' },
      ],
      akapity: [
        '<b>Sens.</b> Dwa ruchy na zmianę: (1) <i>przypisz</i> — każdy punkt idzie do najbliższego ×; (2) <i>przesuń</i> — każdy × staje w średniej swoich punktów. Każdy krok zmniejsza (albo zostawia) inertię, więc algorytm zawsze się kończy.',
        '<b>Inertia</b> = suma kwadratów odległości punktów od ich środków: im mniejsza, tym ciaśniejsze grupy. Ale rośnie liczba grup → inertia zawsze spada (przy k = 12 byłaby 0). Dlatego szuka się „łokcia”: k, po którym zysk wyraźnie maleje. Tu: {{lok_txt}}.',
        '<b>Start ma znaczenie.</b> Złe położenie startowych środków może zostawić dwa × w jednej grupie — algorytm utknie w gorszym rozwiązaniu. Porównaj trzy starty: „dwa obok siebie” sam się rozplątuje w kilku krokach, „rozrzucony” kończy prawie od razu, a „pierwsze k punktów” przy k = 3 utyka.',
        '<b>Grupa ≠ klasa.</b> Numery grup (0, 1, 2) nic nie znaczą — to tylko kolejność środków. Co grupa oznacza, musisz odczytać sam (np. „klienci z centrum, kupujący dużo”).',
      ],
    },
    biblioteka: {
      intro: 'W sklearn ten sam algorytm (Lloyd) z podanym startem środków:',
      kod: R`import numpy as np
from sklearn.cluster import KMeans

X = np.array({{X_txt}})  #@x
start = X[{{start_txt}}]                  # punkty startowe środków  #@c
km = KMeans(n_clusters={{k}}, init=start, n_init=1).fit(X)
print("środki:", km.cluster_centers_.round(4).tolist())  #@c
#> środki: {{C_txt}}
print("grupy:", km.labels_.tolist())  #@x
#> grupy: {{sk_et_txt}}
print(f"inertia = {km.inertia_:.2f}, kroków: {km.n_iter_}")  #@in
#> inertia = {{sk_inertia|2}}, kroków: {{sk_iter}}`,
      opis: '{{remis_txt}}Domyślnie <code>KMeans(n_clusters=k, n_init="auto", random_state=0)</code> wybiera start metodą k-means++ i robi jedno uruchomienie. Kilka startów: <code>n_init=10</code>. Przed k-means skaluj cechy (<code>StandardScaler</code>) — algorytm liczy odległości. Łokieć: pętla po k i <code>km.inertia_</code>; lepsza miara jakości: <code>silhouette_score(X, km.labels_)</code>.',
    },
    wzor: {
      tex: [R`\cz{x}{\text{grupa}(x_i)} = \arg\min_j \lVert x_i - \cz{c}{c_j} \rVert^2 \qquad \cz{c}{c_j} = \frac{1}{|G_j|}\sum_{x_i \in G_j} x_i \qquad \cz{in}{\text{inertia}} = \sum_i \lVert x_i - c_{\text{grupa}(x_i)} \rVert^2`,
        R`k = {{k}}:\quad \text{inertia} = {{inertia|2}}\quad\text{po } {{n_krokow}} \text{ krokach}`],
      legenda: [
        ['x', R`x_i`, 'punkt (klient) — kolor = grupa'], ['c', R`c_j`, 'środek grupy (×) = średnia jej punktów'], ['d', R`\lVert x - c\rVert`, 'odległość do środka (cienkie linie)'], ['in', R`\text{inertia}`, 'suma kwadratów odległości (wykres łokcia)'],
      ],
      python: R`X = {{X_txt}}  #@x
k, start = {{k}}, {{start_txt}}
C = [[float(v) for v in X[i]] for i in start]  #@c
etyk = None
for krok in range(1, 101):
    # 1) przypisz: najbliższy środek  #@d
    nowe = [min(range(k), key=lambda j: (x[0] - C[j][0]) ** 2 + (x[1] - C[j][1]) ** 2) for x in X]
    if nowe == etyk:                 # nic się nie zmieniło → koniec
        break
    etyk = nowe
    # 2) przesuń: środek = średnia punktów grupy  #@c
    C = [[sum(x[d] for x, e in zip(X, etyk) if e == j) / etyk.count(j) if etyk.count(j) else C[j][d]   # pusta grupa: środek zostaje
          for d in range(2)] for j in range(k)]
inertia = sum((x[0] - C[e][0]) ** 2 + (x[1] - C[e][1]) ** 2 for x, e in zip(X, etyk))  #@in
print(etyk, f"{inertia:.2f}", krok)
#> {{et_txt}} {{inertia|2}} {{krok}}`,
    },
    wynika: {
      strefy: [
        { kolor: 'mid', gdy: { w: 'k', do: 3 }, html: '<b>Za mało grup</b> (gdy łokieć jest dalej): różne typy klientów wrzucone razem.' },
        { kolor: 'good', gdy: { w: 'k', rowne: 3 }, html: '<b>Na łokciu</b>: kolejna grupa zmniejsza inertię już niewiele — rozsądny wybór (sprawdź też silhouette).' },
        { kolor: 'bad', gdy: { w: 'k', od: 4 }, html: '<b>Za dużo grup</b>: naturalne grupy pocięte na kawałki — trudne do opisania i nietrwałe.' },
      ],
      praktyka: '<b>W praktyce DA/ML:</b> segmentacja klientów (RFM: recencja, częstotliwość, wartość), grupowanie produktów, kompresja kolorów obrazu. Schemat: <code>StandardScaler</code> → <code>KMeans(n_clusters=k, n_init="auto", random_state=0)</code> → wybór k (łokieć + <code>silhouette_score</code>) → opis grup (<code>df.groupby(km.labels_).mean()</code>). k-means lubi okrągłe grupy podobnej wielkości; dla dziwnych kształtów — DBSCAN. <i>Dalej:</i> silhouette, PCA do wizualizacji wielu cech.',
    },
    zadania: [
      { tresc: '<b>A.</b> Przy k = 3 porównaj trzy starty (krok do końca). Zostaw taki, który daje najmniejszą inertię, ale potrzebuje co najmniej 3 kroków.', warunek: [{ w: 'k', rowne: 3 }, { w: 'gotowe', rowne: 1 }, { w: 'inertia', do: 13 }, { w: 'n_krokow', od: 3 }], stan: 'start {{start}} · k = {{k}} · inertia {{inertia|2}}', ok: 'Dobry start = lepsze grupy. Stąd k-means++ i n_init.', podpowiedz: '„Dwa obok siebie” — algorytm sam rozsuwa środki.' },
      { tresc: '<b>B.</b> Przeciągnij klientów tak, żeby przy k = 2 obie grupy miały po 6 osób.', warunek: [{ w: 'k', rowne: 2 }, { w: 'rozm_txt', rowne: '6, 6' }], stan: 'rozmiary grup: {{rozm_txt}}', ok: 'Równe grupy.', podpowiedz: 'Przesuń dwie kropki z dolnej części bliżej górnej grupy.' },
      { tresc: '<b>C.</b> Grupa ma punkty (1, 2), (3, 2), (2, 5). Gdzie stanie jej środek? Podaj współrzędną y.', odpowiedz: 3, tolerancja: 0.001, wyjasnienie: 'Środek = średnia: x = (1 + 3 + 2) ÷ 3 = 2, y = (2 + 2 + 5) ÷ 3 = 3. Środek (2, 3).', podpowiedz: 'Średnia y-ów.' },
    ],
  });
})();
