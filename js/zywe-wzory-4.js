// ŻYWE WZORY — partia 1 brakujących (16.11): regresja logistyczna (sigmoida + log-loss + alpha).
// C9 (20.12): od sklearn 1.10 siłę kary ustawia alpha = 1 / C — przełącznik to alpha, a Newton liczy dalej z C = 1 / alpha.
// Ten sam silnik (js/zywe-wzory.js) i format co js/zywe-wzory-2.js / -3.js: MODEL (policz + rysunki) + SPEC (teksty, kod, wzór).
// Model sklearn liczony tu metodą Newtona na tej samej funkcji co LogisticRegression (0,5·w² + C·Σ kara; wyraz wolny bez kary).
// Liczby w „Bibliotece” i „czystym Pythonie” sprawdzane w venv dla siatki ustawień (_dev/narzedzia/testy/zywe-p1/).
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

  // ════════════════════ 1. REGRESJA LOGISTYCZNA — godziny nauki → zdał / nie zdał (dane jak w haśle LogisticRegression) ════════════════════
  const LR_X = [1, 2, 3, 4, 5, 6, 7, 8];
  const LR_Y = [0, 0, 0, 1, 0, 1, 1, 1];
  const LR_W0 = 0.5, LR_B0 = -2;
  const sig = z => z >= 0 ? 1 / (1 + Math.exp(-z)) : Math.exp(z) / (1 + Math.exp(z));
  const softplus = t => t > 0 ? t + Math.log1p(Math.exp(-t)) : Math.log1p(Math.exp(t));   // ln(1 + e^t) bez przepełnienia
  const kara = (z, y) => y ? softplus(-z) : softplus(z);                                      // −ln p (y = 1) albo −ln(1 − p) (y = 0)
  // LogisticRegression(C): minimum 0,5·w² + C·Σ kara(w·x + b) — Newton dla 2 liczb (w, b)
  function lrFit(y, C) {
    let w = 0, b = 0;
    for (let it = 0; it < 100; it++) {
      let gw = w, gb = 0, hww = 1, hwb = 0, hbb = 0;
      LR_X.forEach((x, i) => { const p = sig(w * x + b), r = C * (p - y[i]), s = C * p * (1 - p); gw += r * x; gb += r; hww += s * x * x; hwb += s * x; hbb += s; });
      const det = hww * hbb - hwb * hwb; if (!(det > 0)) break;
      const dw = (hbb * gw - hwb * gb) / det, db = (hww * gb - hwb * gw) / det; w -= dw; b -= db;
      if (Math.abs(dw) + Math.abs(db) < 1e-13) break;
    }
    return { w, b };
  }
  const srKara = (w, b, y) => LR_X.reduce((s, x, i) => s + kara(w * x + b, y[i]), 0) / LR_X.length;
  const LR_C = [0.1, 1, 10];

  dodaj('metoda-ml-breast-cancer-klasyfikacja-api-1', 'logreg', {
    start: () => ({ y: LR_Y.slice(), w: LR_W0, b: LR_B0, A: 1 }),
    akcje: {
      reset: st => { st.y = LR_Y.slice(); st.w = LR_W0; st.b = LR_B0; },
      sklearn: st => { const f = lrFit(st.y, 1 / +st.A); st.w = clamp(Math.round(f.w * 20) / 20, -1, 3); st.b = clamp(Math.round(f.b * 10) / 10, -13, 3); },
    },
    policz(st) {
      const y = st.y.slice(), w = +st.w, b = +st.b, A = +st.A, C = 1 / A, n = LR_X.length;
      const z = LR_X.map(x => w * x + b), p = z.map(sig), kary = z.map((zz, i) => kara(zz, y[i])), ll = kary.reduce((s, k) => s + k, 0) / n;
      const f0 = lrFit(y, C), f = { w: Math.abs(f0.w) < 0.005 ? 0 : f0.w, b: Math.abs(f0.b) < 0.005 ? 0 : f0.b }, sll = srKara(f.w, f.b, y), sp = LR_X.map(x => sig(f.w * x + f.b));
      const traf = p.reduce((s, v, i) => s + ((v >= 0.5 ? 1 : 0) === y[i] ? 1 : 0), 0);
      const imax = kary.reduce((a, k, i) => k > kary[a] ? i : a, 0), pPrawda = y[imax] ? p[imax] : 1 - p[imax];
      const ost0 = Math.max(...LR_X.filter((x, i) => !y[i])), pierw1 = Math.min(...LR_X.filter((x, i) => y[i]));
      const sk = LR_C.map(c => { const g = lrFit(y, c); return { c, w: g.w, ll: srKara(g.w, g.b, y) }; });
      const ll0 = srKara(w, b, LR_Y);
      const fx = v => (Math.round(v * 100) / 100).toFixed(2).replace(/\.?0+$/, '') || '0';
      return { y, w, b, A, C, n, z, p, kary, ll, sw: f.w, sb: f.b, sll, sp, traf, kara_max: kary[imax], reszta: kary.reduce((s, k, i) => i === imax ? s : s + k, 0), x_max: LR_X[imax], y_max: y[imax], p_max: pPrawda,
        p_max_txt: pl(pPrawda * 100, 0) + '%', wynik_max: EN ? (y[imax] ? 'passed' : 'failed') : (y[imax] ? 'zdał' : 'nie zdał'),
        p5: sig(5 * w + b), ujemna: w <= 0 ? 1 : 0, gr: w > 0 ? -b / w : NaN, gr_txt: w > 0 ? pl(-b / w, 2) + ' h' : _T('brak (w ≤ 0)'),
        sep: ost0 < pierw1 ? 1 : 0, ll0, lepsza: ll < sll - 0.005 ? 1 : 0, rowna: Math.abs(ll - sll) <= 0.005 ? 1 : 0, dalej: ll - sll,
        sw_c01: sk[0].w, sw_c10: sk[2].w,
        y_txt: lista(y), w_py: fx(w), b_py: fx(b), A_py: py(A),
        kary_txt: kary.map(k => py(k, 2)).join(' '), p_txt: p.map(v => py(v, 2)).join(' '), zdani: y.reduce((s, v) => s + v, 0) };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560, H1 = 250, H = H1 + 175; api.rozmiar(W, H);
        const L = mob ? 40 : 54, Rr = W - 14, T = 18, B = H1 - 34;
        const sx = v => L + v / 9 * (Rr - L), sy = v => B - v * (B - T), iy = Y => (B - Y) / (B - T);
        // siatka szansy
        [0, 0.5, 1].forEach(v => { svg.appendChild(el('line', { x1: L, x2: Rr, y1: sy(v), y2: sy(v), stroke: K.line, 'stroke-width': v === 0.5 ? 1 : 0.6, 'stroke-dasharray': v === 0.5 ? '4 4' : '' }));
          svg.appendChild(el('text', { x: L - 6, y: sy(v) + 4, 'text-anchor': 'end', class: 'zw-tick' }, pl(v))); });
        svg.appendChild(el('line', { x1: L, x2: Rr, y1: B, y2: B, stroke: K.muted }));
        for (let x = 0; x <= 9; x++) svg.appendChild(el('text', { x: sx(x), y: B + 16, 'text-anchor': 'middle', class: 'zw-tick' }, x));
        svg.appendChild(el('text', { x: Rr, y: B + 31, 'text-anchor': 'end', class: 'zw-tick' }, _T('godziny nauki')));
        svg.appendChild(el('text', { x: L + 6, y: T - 5, class: 'zw-tick' }, EN ? 'P(pass)' : 'P(zda)'));
        // krzywe: sklearn (przerywana) i Twoja (gruba)
        const krzywa = (ww, bb) => { let d = ''; for (let k = 0; k <= 180; k++) { const x = 9 * k / 180; d += (k ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + sy(sig(ww * x + bb)).toFixed(1); } return d; };
        svg.appendChild(el('path', { d: krzywa(w.sw, w.sb), fill: 'none', stroke: K.muted, 'stroke-width': 2, 'stroke-dasharray': '6 5', 'data-cz': 'll' }));
        svg.appendChild(el('path', { d: krzywa(w.w, w.b), fill: 'none', stroke: K.ink, 'stroke-width': 3, 'data-cz': 'p' }));
        if (w.w > 0 && w.gr >= 0 && w.gr <= 9) { svg.appendChild(el('line', { x1: sx(w.gr), x2: sx(w.gr), y1: T, y2: B, stroke: LK.zielony, 'stroke-width': 2, 'stroke-dasharray': '3 4', 'data-cz': 'gr' }));
          const prawo = w.gr < 4.5; svg.appendChild(el('text', { x: sx(w.gr) + (prawo ? 6 : -6), y: sy(0.3), 'text-anchor': prawo ? 'start' : 'end', class: 'zw-et', fill: LK.zielony, 'data-cz': 'gr' }, (EN ? 'boundary ' : 'granica ') + w.gr_txt)); }
        // uczniowie: kropka na 0 albo 1; czerwona kreska = jak daleko krzywa jest od prawdy (z niej bierze się kara)
        LR_X.forEach((x, i) => {
          const yi = w.y[i], pi = w.p[i];
          svg.appendChild(el('line', { x1: sx(x), x2: sx(x), y1: sy(yi), y2: sy(pi), stroke: K.rust, 'stroke-width': 2, opacity: 0.8, 'data-cz': 'kara' }));
          svg.appendChild(el('circle', { cx: sx(x), cy: sy(pi), r: 3.5, fill: K.ink, 'data-cz': 'p' }));
          const g = el('g', { class: 'zw-ciagnij', tabindex: 0, role: 'button', 'data-fokus': 'lr' + i, 'aria-label': EN ? 'student ' + x + ' h: ' + (yi ? 'passed' : 'failed') + ' (up / down arrow changes it)' : 'uczeń ' + x + ' h: ' + (yi ? 'zdał' : 'nie zdał') + ' (strzałka w górę / w dół zmienia)' });
          g.appendChild(el('circle', { cx: sx(x), cy: sy(yi), r: 9, fill: yi ? LK.pomaranczowy : K.blue, stroke: K.paper, 'stroke-width': 2, 'data-cz': 'y' }));
          const ustaw = v => { if (v === st.y[i]) return; const nowe = st.y.slice(); nowe[i] = v; const s = nowe.reduce((a, c) => a + c, 0); if (s > 0 && s < nowe.length) st.y = nowe; };   // zawsze obie klasy (inaczej sklearn nie ma czego uczyć)
          api.przeciagaj(g, (X, Y) => ustaw(iy(Y) >= 0.5 ? 1 : 0));
          api.strzalki(g, (dx, dy) => { if (dy) ustaw(dy > 0 ? 1 : 0); }, true);
          svg.appendChild(g);
        });
        if (!mob) { [[_T('● zdał (1)'), LK.pomaranczowy], [_T('● nie zdał (0)'), K.blue], [_T('— Twoja krzywa'), K.ink], ['- - sklearn (alpha = ' + pl(w.A) + ')', K.muted]].forEach(([t, kol], j) =>
          svg.appendChild(el('text', { x: L + 10, y: T + 26 + j * 17, class: 'zw-et', fill: kol }, t))); }
        // słupki kar: −ln(szansa prawdziwego wyniku); kreska = średnia = log-loss
        const G0 = H1 + 14, GB = H - 26, KM = clamp(Math.max(...w.kary) * 1.1, 1, 5), ky = v => GB - Math.min(v, KM) / KM * (GB - G0 - 34);
        svg.appendChild(el('text', { x: L, y: G0 + 4, class: 'zw-tick' }, _T(mob ? 'kara = −ln(szansa prawdy)' : 'kara każdego ucznia = −ln(szansa jego prawdziwego wyniku)')));
        svg.appendChild(el('text', { x: Rr, y: G0 + 21, 'text-anchor': 'end', class: 'zw-et', 'data-cz': 'll' }, _F('- - średnia = log-loss {0}', pl(w.ll, 3))));
        svg.appendChild(el('line', { x1: L, x2: Rr, y1: GB, y2: GB, stroke: K.muted }));
        const bw = Math.min(34, (Rr - L) / 9 * 0.55);
        LR_X.forEach((x, i) => { const k = w.kary[i], kol = k < 0.36 ? LK.zielony : k < 1.2 ? LK.zloty : K.rust;
          svg.appendChild(el('rect', { x: sx(x) - bw / 2, y: ky(k), width: bw, height: Math.max(1, GB - ky(k)), fill: kol, rx: 2, 'data-cz': 'kara' }));
          svg.appendChild(el('text', { x: sx(x), y: ky(k) - 4, 'text-anchor': 'middle', class: 'zw-tick' }, pl(k, 2) + (k > KM ? '↑' : '')));
          svg.appendChild(el('text', { x: sx(x), y: GB + 14, 'text-anchor': 'middle', class: 'zw-tick' }, x + ' h')); });
        svg.appendChild(el('line', { x1: L, x2: Rr, y1: ky(w.ll), y2: ky(w.ll), stroke: K.ink, 'stroke-width': 1.6, 'stroke-dasharray': '6 4', 'data-cz': 'll' }));
      },
    },
  }, {
    takze: ['pojecie-regresja-logistyczna', 'metoda-ml-blad-metryki-regresji-5', 'metoda-ml-klasyfikacja-poglebienie-1', 'metoda-slownik-idiomy-klasyfikacja-1'],
    zajawka: 'godziny nauki → zdał / nie zdał: sigmoida, waga i wyraz wolny, kara log-loss za każdego ucznia i alpha w sklearn',
    lead: 'Osiem osób uczyło się do egzaminu od 1 do 8 godzin; część zdała, część nie. Regresja logistyczna rysuje krzywą w kształcie litery S: dla każdej liczby godzin podaje szansę zdania (od 0 do 1). Ustaw krzywą suwakami i patrz, ile „kary” dostaje za każdego ucznia — model uczy się właśnie tak: szuka krzywej z najmniejszą średnią karą.',
    przewidz: { pytanie: 'Uczeń, który uczył się 8 godzin, jednak NIE zdał. Krzywa daje mu 98% szansy na zdanie. Co stanie się z log-lossem (średnią karą)?', opcje: ['wzrośnie trochę — to tylko 1 uczeń z 8', 'wzrośnie mocno — za pewną pomyłkę kara jest ogromna', 'nie zmieni się'], poprawna: 1,
      ustaw: { y: [0, 0, 0, 1, 0, 1, 1, 0], w: 1, b: -4 },
      wyjasnienie: 'Ustawiłem ucznia z 8 h na „nie zdał”. Krzywa dała mu {{p_max_txt}} szansy na to, co naprawdę się stało, więc jego kara to −ln = {{kara_max|2}} — więcej niż kary pozostałych siedmiu osób razem ({{reszta|2}}). Log-loss skoczył z {{ll0|3}} do {{ll|3}}. Log-loss karze najmocniej za PEWNE pomyłki.' },
    obraz_tytul: 'ruszaj suwakami w i b; przeciągnij kropkę w górę (zdał) albo w dół (nie zdał)',
    obraz_opis: 'Krzywa S szansy zdania w zależności od godzin nauki, punkty ośmiu uczniów, granica 50% i słupki kary log-loss dla każdego ucznia',
    podpis: 'Kropki na górze (<b class="k-pomaranczowy">pomarańczowe</b>) = zdał, na dole (<b class="k-niebieski">niebieskie</b>) = nie zdał. <b>Gruba krzywa</b> = Twoje w i b, przerywana szara = to, co znalazł sklearn. <b class="k-czerwony">Czerwona kreska</b> = odległość krzywej od prawdy. Na dole: kara za każdego ucznia i jej średnia — to jest log-loss.',
    kontrolki: [
      { param: 'w', typ: 'suwak', min: -1, max: 3, krok: 0.05, wartosc: LR_W0, etykieta: 'w — waga (stromość krzywej)' },
      { param: 'b', typ: 'suwak', min: -13, max: 3, krok: 0.1, wartosc: LR_B0, etykieta: 'b — wyraz wolny (przesunięcie)' },
      { param: 'A', typ: 'przelacznik', etykieta: 'alpha w sklearn:', opcje: [['10', 10], ['1', 1], ['0,1', 0.1]], wartosc: 1 },
      { typ: 'przycisk', akcja: 'sklearn', etykieta: '⤓ ustaw suwaki jak sklearn' },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ wróć do początku' },
    ],
    liczby: [
      { et: 'log-loss Twojej krzywej', w: '{{ll|3}}', pod: 'średnia kara z 8 uczniów', cz: 'll' },
      { et: 'log-loss sklearn (alpha = {{A}})', w: '{{sll|3}}', pod: 'w = {{sw|2}}, b = {{sb|2}}', cz: 'll' },
      { et: 'granica 50%', w: '{{gr_txt}}', pod: 'x = −b / w', cz: 'gr' },
      { et: 'P(zda) po 5 h', w: '{{p5|2}}', pod: 'trafnie: {{traf}} z 8 (próg 0,5)', cz: 'p' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'ujemna', rowne: 1 }, kolor: 'bad', tekst: '<b>Waga w ≤ 0:</b> krzywa nie rośnie z godzinami — model twierdzi, że nauka nie pomaga albo szkodzi. Dane mówią co innego, dlatego kara jest duża (log-loss {{ll|3}}). Ujemną wagę zobaczysz w praktyce przy cesze, która naprawdę zmniejsza szansę (np. liczba nieobecności).' },
        { gdy: { w: 'kara_max', od: 2.3 }, kolor: 'bad', tekst: '<b>Pewna pomyłka:</b> uczeń z {{x_max}} h {{wynik_max}}, a krzywa dała temu tylko {{p_max_txt}} szansy. Jego kara −ln = {{kara_max|2}} — jedna taka kropka podbija średnią najmocniej. Log-loss nie wybacza pewności siebie.' },
        { gdy: { w: 'lepsza', rowne: 1 }, kolor: 'good', tekst: '<b>Lepiej niż sklearn?</b> Twój log-loss {{ll|3}}, modelu {{sll|3}}. To nie błąd: przy alpha = {{A}} sklearn dolicza karę za dużą wagę (regularyzacja) i celowo nie dopasowuje się do końca. Ustaw alpha = 0,1, a różnica prawie zniknie.' },
        { gdy: { w: 'rowna', rowne: 1 }, kolor: 'good', tekst: '<b>Tak jak sklearn:</b> log-loss {{ll|3}}. Właśnie to robi <code>model.fit</code>: szuka w i b z najmniejszą średnią karą (plus mała kara za dużą wagę).' },
        { gdy: { w: 'll', od: 0.693 }, kolor: 'bad', tekst: '<b>Gorzej niż rzut monetą:</b> log-loss {{ll|3}}, a model, który każdemu daje 50%, ma 0,693. Przesuń b tak, żeby granica 50% wypadła między uczniami, którzy nie zdali, a tymi, którzy zdali.' },
        { kolor: 'mid', tekst: '<b>Da się lepiej:</b> log-loss {{ll|3}}, sklearn ma {{sll|3}}. Spróbuj większego w (krzywa bardziej stroma) i dobierz b tak, żeby granica była ok. 4,5 h — albo kliknij „ustaw suwaki jak sklearn”.' },
      ],
      akapity: [
        '<b>Sens.</b> Regresja logistyczna odpowiada na pytanie „tak czy nie?” (zda / nie zda, kupi / nie kupi, spam / nie spam). Najpierw liczy zwykłą liczbę z = w · godziny + b — jak regresja liniowa. Potem sigmoida „ściska” ją do przedziału 0–1 i z tego wychodzi szansa. Tu po 5 h szansa wynosi {{p5|2}}.',
        '<b>Suwaki.</b> <b>w</b> mówi, jak szybko szansa rośnie z każdą godziną: duże w = krzywa stroma (model pewny), małe = łagodna. <b>b</b> przesuwa krzywą w lewo lub w prawo. Szansa 50% wypada tam, gdzie z = 0, czyli przy godzinach = −b / w (teraz: {{gr_txt}}). Od tej granicy <code>predict</code> mówi „zda”.',
        '<b>Kara (log-loss).</b> Za każdego ucznia model dostaje karę −ln(szansa, którą dał temu, co naprawdę się stało): szansa 0,9 → kara 0,11; 0,5 → 0,69; 0,1 → 2,30; 0,01 → 4,61. Średnia kar to log-loss. „Uczenie” modelu = szukanie w i b z najmniejszym log-lossem (krokami, jak w spadku gradientu).',
        '<b>alpha w sklearn.</b> <code>LogisticRegression</code> dolicza też karę za dużą wagę (regularyzacja, jak w Ridge). Duże alpha = ostrożny model, łagodna krzywa (przy alpha = 10 waga to tylko {{sw_c01|2}}); małe alpha = model wierzy danym (alpha = 0,1: waga {{sw_c10|2}}). Bez tej kary przy idealnie rozdzielonych danych waga rosłaby bez końca. W sklearn starszym niż 1.10 tę samą siłę ustawia <code>C</code> = 1 / alpha.',
      ],
    },
    biblioteka: {
      intro: 'To samo w scikit-learn — model sam znajduje w i b, a <code>log_loss</code> liczy średnią karę (także dla Twoich suwaków):',
      kod: R`import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import log_loss

godziny = np.array([[1], [2], [3], [4], [5], [6], [7], [8]])
zdal = np.array({{y_txt}})  #@y

model = LogisticRegression(alpha={{A_py}}, tol=1e-8)   # tol: szukaj dokładniej niż domyślnie
model.fit(godziny, zdal)
print(f"w = {model.coef_[0][0]:.2f}, b = {model.intercept_[0]:.2f}")  #@z
#> w = {{sw|2}}, b = {{sb|2}}
p_model = model.predict_proba(godziny)[:, 1]  #@p
print(f"log-loss modelu: {log_loss(zdal, p_model):.3f}")  #@ll
#> log-loss modelu: {{sll|3}}

w, b = {{w_py}}, {{b_py}}
p_moje = 1 / (1 + np.exp(-(w * godziny.ravel() + b)))  #@p
print(f"log-loss Twojej krzywej: {log_loss(zdal, p_moje):.3f}")  #@ll
#> log-loss Twojej krzywej: {{ll|3}}`,
      opis: '<code>predict_proba(X)[:, 1]</code> = szansa klasy 1 (krzywa), <code>predict(X)</code> = decyzja z progiem 0,5 (granica). <code>coef_</code> to w (jedna liczba na kolumnę), <code>intercept_</code> to b. Przy wielu kolumnach w jest wiele, ale zasada ta sama: z = w₁·x₁ + w₂·x₂ + … + b. Kolumny o różnych skalach warto najpierw ustandaryzować (<code>StandardScaler</code>) — wtedy alpha działa na wszystkie wagi równo.',
    },
    wzor: {
      intro: 'Najpierw liczba z, potem sigmoida daje szansę p, potem kara za każdego ucznia i średnia:',
      tex: [R`\cz{z}{z = w \cdot x + b} \qquad \cz{p}{p = \frac{1}{1 + e^{-z}}} \qquad \cz{kara}{\text{kara} = -\left[\,\cz{y}{y}\ln p + (1 - y)\ln(1 - p)\,\right]} \qquad \cz{ll}{\text{log-loss} = \frac{1}{n}\sum_{i=1}^{n} \text{kara}_i}`,
        R`w = {{w_py}},\; b = {{b_py}}:\quad \text{log-loss} = {{ll|3}} \qquad \cz{gr}{p = 0{,}5 \iff x = -b / w}`],
      legenda: [['z', R`z`, 'zwykła liczba z wagi i wyrazu wolnego (jak w regresji liniowej)'], ['p', R`p`, 'szansa „zda” — sigmoida ściska z do przedziału 0–1'], ['y', R`y`, 'prawdziwy wynik: 1 = zdał, 0 = nie zdał'],
        ['kara', R`\text{kara}`, 'gdy zdał: −ln p; gdy nie zdał: −ln(1 − p)'], ['ll', R`\text{log-loss}`, 'średnia kara — to minimalizuje fit'], ['gr', R`x = -b/w`, 'granica: tu szansa = 0,5']],
      python: R`import math

godziny = [1, 2, 3, 4, 5, 6, 7, 8]
zdal = {{y_txt}}  #@y
w, b = {{w_py}}, {{b_py}}
kary = []
for x, y in zip(godziny, zdal):
    z = w * x + b  #@z
    p = 1 / (1 + math.exp(-z))  #@p
    kara = -math.log(p) if y == 1 else -math.log(1 - p)  #@kara
    kary.append(kara)
print(" ".join(f"{k:.2f}" for k in kary))  #@kara
#> {{kary_txt}}
print(f"log-loss = {sum(kary) / len(kary):.3f}")  #@ll
#> log-loss = {{ll|3}}`,
      po: 'sklearn nie zgaduje w i b suwakami: zaczyna od w = 0, b = 0 i robi kroki „w dół” po log-lossie (plus kara alpha / 2 · w²), aż dojdzie do dna — tak jak kulka w żywym wzorze spadku gradientu.',
    },
    wynika: {
      strefy: [
        { kolor: 'good', gdy: { w: 'll', do: 0.4 }, html: '<b>Dobre dopasowanie</b> (log-loss poniżej 0,4): krzywa daje wysokie szanse tym, którzy zdali, i niskie tym, którzy nie zdali.' },
        { kolor: 'mid', gdy: { w: 'll', od: 0.4, do: 0.693 }, html: '<b>Lepiej niż moneta, ale słabo:</b> krzywa jest za łagodna albo przesunięta.' },
        { kolor: 'bad', gdy: { w: 'll', od: 0.693 }, html: '<b>Gorzej niż 50% dla każdego</b> (0,693): model myli się pewnie siebie — taki model szkodzi.' },
      ],
      praktyka: '<b>W praktyce DA/ML:</b> pierwszy model do każdego pytania „tak/nie” — odejście klienta (churn), spam, spłata kredytu, kliknięcie w reklamę. Szybki, a wagi da się wytłumaczyć szefowi: dodatnia waga = cecha zwiększa szansę. Wynik oceniasz <code>log_loss</code> albo <code>roc_auc_score</code> na <code>predict_proba</code>, a próg 0,5 przesuwasz, gdy pomyłki kosztują różnie (żywy wzór „Macierz pomyłek i próg”). Przy rzadkiej klasie: <code>class_weight="balanced"</code>.',
    },
    zadania: [
      { tresc: '<b>A.</b> Na danych startowych ustaw suwaki tak, żeby log-loss Twojej krzywej spadł poniżej 0,35 (bez przycisku „ustaw jak sklearn”).', warunek: [{ w: 'll', do: 0.35 }, { w: 'zdani', rowne: 4 }], stan: 'w = {{w}}, b = {{b}} · log-loss {{ll|3}}', ok: 'Krzywa stroma, granica ok. 4,5 h — tam, gdzie kończą się „nie zdał” i zaczynają „zdał”.', podpowiedz: 'w ok. 1,2–1,3; b tak, żeby −b / w ≈ 4,5 (np. b ≈ −5,7).' },
      { tresc: '<b>B.</b> Przeciągnij uczniów tak, żeby wszyscy „nie zdał” byli na lewo od wszystkich „zdał” (dane idealnie rozdzielone), i wybierz alpha = 0,1. Ile wynosi waga sklearn?', warunek: [{ w: 'sep', rowne: 1 }, { w: 'A', rowne: 0.1 }], stan: 'rozdzielone · alpha = {{A}} · waga sklearn {{sw|2}}', ok: 'Przy rozdzielonych danych każda bardziej stroma krzywa ma mniejszy log-loss — waga rośnie i hamuje ją tylko kara z alpha. Bez kary (alpha = 0) rosłaby bez końca.', podpowiedz: 'Ucznia z 5 h przeciągnij w górę (zdał).' },
      { tresc: '<b>C.</b> Model dał uczniowi, który zdał, szansę p = 0,5. Ile wynosi jego kara −ln p? (3 miejsca po przecinku)', odpowiedz: 0.693, tolerancja: 0.002, wyjasnienie: '−ln 0,5 = ln 2 ≈ 0,693. Dlatego 0,693 to log-loss „rzutu monetą” — każdy model musi zejść poniżej.', podpowiedz: 'ln 2.' },
    ],
  });
})();
