// ŻYWE WZORY — partia 2, agent 10 (17.12): optymalizatory (SGD / momentum / Adam), konwolucja (filtr + rozmiar wyjścia),
// uwaga softmax(Q·Kᵀ/√d_k)·V, IoU + NMS. Ten sam silnik (js/zywe-wzory.js) i format co js/zywe-wzory-6.js: MODEL (policz + rysunki) + SPEC.
// Liczby w „Bibliotece” i „czystym Pythonie” sprawdzane w Pythonie dla siatki ustawień (_dev/narzedzia/testy/zywe-p2-a4/).
(function () {
  'use strict';
  const LK = window.LAB_KOLORY;
  const Z = window.ZyweWzory; if (!Z || !Z.pom) return;
  const { el, pl, py, K, pysum } = Z.pom;
  const R = String.raw, M = Z.MODELE, REJ = window.ZYWE_WZORY = window.ZYWE_WZORY || {};
  // EN: napisy w rysunkach i w policz → _T (data/en/ui-zywe-wzory.js); _F = szablon z {0}, {1}…; EN = kropka itp. Po polsku bez zmian.
  const _T = Z.pom._T || (s => s), _F = (wzor, ...a) => _T(wzor).replace(/\{(\d)\}/g, (m, i) => a[+i]);
  const dodaj = (id, model, mdl, spec) => { M[model] = mdl; REJ[id] = Object.assign({ model }, spec); };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lista = a => '[' + a.join(', ') + ']';
  const txt = (svg, x, y, t, a = {}) => svg.appendChild(el('text', Object.assign({ x, y, class: 'zw-tick' }, a), t));
  const et = (svg, x, y, t, kol, a = {}) => svg.appendChild(el('text', Object.assign({ x, y, class: 'zw-et', fill: kol }, a), t));
  // etykiety bez nachodzenia: szerokość szacowana (.zw-et: 13 px, stała szerokość znaków, obwódka w kolorze tła), przy kolizji przesunięcie o dy
  const ulozEt = (svg, lista, xmin, xmax, zaj = []) => {   // zaj: zajęte miejsca [x, y dołu, szerokość] (np. uchwyty)
    lista.forEach(e => { const fs = e.fs || 13, wd = e.t.length * fs * 0.62; let x0 = e.an === 'end' ? e.x - wd : e.x, y = e.y;
      const x1 = Math.max(xmin, Math.min(x0, xmax - wd)); if (Math.abs(x1 - x0) > 4 && e.gora !== undefined) y = e.gora; x0 = x1;   // przy brzegu: nad punktem
      for (let k = 0; k < 6 && zaj.some(b => x0 < b[0] + b[2] && b[0] < x0 + wd && y - fs < b[1] && b[1] - fs < y); k++) y += e.dy || -14;
      zaj.push([x0, y, wd]);
      if (e.tlo) svg.appendChild(el('rect', { x: x0 - 2, y: y - fs + 1, width: wd + 4, height: fs + 3, rx: 2, fill: K.paper, opacity: 0.9, 'pointer-events': 'none' }));
      et(svg, x0, y, e.t, e.kol, Object.assign({ 'pointer-events': 'none' }, e.a || {})); }); };
  const klipId = p => p + Math.random().toString(36).slice(2, 7);
  // lista list → tekst Pythona w kilku liniach (wcięcie 4 spacje), np. obraz 6×6
  const listaWierszy = rows => '[\n' + rows.map(r => '    ' + lista(r) + ',').join('\n') + '\n]';

  // ════════════════════ 1. OPTYMALIZATORY — ta sama dolina straty f(x, y) = x² + 10·y², trzy sposoby schodzenia ════════════════════
  // Wzory jak w dokumentacji PyTorch: SGD w = w − lr·g; momentum v = μ·v + g, w = w − lr·v; Adam z poprawką (1 − β^t).
  const OP_START = [-4, 1.5], OP_B1 = 0.9, OP_B2 = 0.999, OP_EPS = 1e-8;
  const opF = (x, y) => x * x + 10 * (y * y);   // jak w[0] ** 2 + 10 * w[1] ** 2 w Pythonie
  // kolejność działań taka sama jak w kodzie NumPy / Pythona poniżej (wynik co do bitu)
  function opTrasa(rodzaj, x0, y0, lr, mu, N) {
    let x = x0, y = y0, vx = 0, vy = 0, mx = 0, my = 0, sx = 0, sy = 0;
    const P = [[x, y]];
    for (let t = 1; t <= N; t++) {
      const gx = 2 * x, gy = 20 * y;
      if (rodzaj === 'sgd') { x = x - lr * gx; y = y - lr * gy; }
      else if (rodzaj === 'momentum') { vx = mu * vx + gx; vy = mu * vy + gy; x = x - lr * vx; y = y - lr * vy; }
      else {
        mx = OP_B1 * mx + (1 - OP_B1) * gx; my = OP_B1 * my + (1 - OP_B1) * gy;
        sx = OP_B2 * sx + (1 - OP_B2) * gx * gx; sy = OP_B2 * sy + (1 - OP_B2) * gy * gy;
        const k1 = 1 - Math.pow(OP_B1, t), k2 = 1 - Math.pow(OP_B2, t);
        const mhx = mx / k1, mhy = my / k1, shx = sx / k2, shy = sy / k2;
        x = x - lr * mhx / (Math.sqrt(shx) + OP_EPS); y = y - lr * mhy / (Math.sqrt(shy) + OP_EPS);
      }
      P.push([x, y]);
    }
    return { P, f: P.map(p => opF(p[0], p[1])) };
  }
  const OP_NAZWY = { sgd: 'SGD', momentum: 'momentum', adam: 'Adam' };
  // ogromna strata (trasa wyleciała z doliny) → „≈ 8,6·10^17” zamiast 18 cyfr
  const duza = (v, d = 4) => (d === 4 && v > 0 && v < 5e-5 ? '< ' + pl(Math.pow(10, -d), d) : Math.abs(v) < 1e5 ? pl(v, d) : '≈ ' + pl(+v.toExponential(1).split('e')[0]) + '·10^' + Math.floor(Math.log10(Math.abs(v))));
  const punkt = p => '(' + duza(p[0], 3) + '; ' + duza(p[1], 3) + ')';

  dodaj('metoda-ml-uczenie-sieci-4', 'optymalizatory', {
    start: () => ({ start: OP_START.slice(), lr: 0.02, mu: 0.9, lra: 0.5, N: 40 }),
    akcje: { reset: st => { st.start = OP_START.slice(); st.lr = 0.02; st.mu = 0.9; st.lra = 0.5; st.N = 40; } },
    policz(st) {
      const x0 = +st.start[0], y0 = +st.start[1], lr = +st.lr, mu = +st.mu, lra = +st.lra, N = +st.N;
      const S = opTrasa('sgd', x0, y0, lr, mu, N), Mo = opTrasa('momentum', x0, y0, lr, mu, N), A = opTrasa('adam', x0, y0, lra, mu, N);
      const A3 = opTrasa('adam', x0, y0, lra, mu, 3);
      const f0 = opF(x0, y0), kon = { sgd: S.f[N], momentum: Mo.f[N], adam: A.f[N] };
      const best = ['sgd', 'momentum', 'adam'].reduce((a, b) => (kon[b] < kon[a] ? b : a));
      const mnoz_y = 1 - 20 * lr, mnoz_x = 1 - 2 * lr;
      return { x0, y0, lr, mu, lra, N, S, Mo, A, f0,
        sgd_x: S.P[N][0], sgd_y: S.P[N][1], sgd_f: S.f[N], mom_x: Mo.P[N][0], mom_y: Mo.P[N][1], mom_f: Mo.f[N], adam_x: A.P[N][0], adam_y: A.P[N][1], adam_f: A.f[N],
        a1x: A3.P[1][0], a1y: A3.P[1][1], a2x: A3.P[2][0], a2y: A3.P[2][1], a3x: A3.P[3][0], a3y: A3.P[3][1],
        a1_dx: Math.abs(A3.P[1][0] - x0), a1_dy: Math.abs(A3.P[1][1] - y0), g0x: 2 * x0, g0y: 20 * y0,
        s1_dx: Math.abs(2 * x0 * lr), s1_dy: Math.abs(20 * y0 * lr),
        mnoz_x, mnoz_y, mnoz_y_abs: Math.abs(mnoz_y),
        sgd_ok: lr < 0.1 ? 1 : 0, sgd_odbija: lr === 0.1 && y0 !== 0 ? 1 : 0, y0_abs: Math.abs(y0), sgd_podloga: 10 * y0 * y0, sgd_wylatuje: lr > 0.1 && y0 !== 0 ? 1 : 0, sgd_zygzak: mnoz_y < 0 ? 1 : 0,
        mom_granica: 2 * (1 + mu) / 20, mom_wylatuje: 20 * lr > 2 * (1 + mu) + 1e-9 && y0 !== 0 ? 1 : 0, mu0: mu === 0 ? 1 : 0, na_dnie: x0 === 0 && y0 === 0 ? 1 : 0,
        sgd_f_txt: duza(S.f[N]), mom_f_txt: duza(Mo.f[N]), sgd_w: punkt(S.P[N]), mom_w: punkt(Mo.P[N]), adam_w: punkt(A.P[N]), najlepszy: OP_NAZWY[best], best_f: kon[best], domyslny_start: x0 === OP_START[0] && y0 === OP_START[1] ? 1 : 0,
        mom_razy: Mo.f[N] > 0 ? S.f[N] / Mo.f[N] : 0, przyspieszenie: 1 / (1 - mu) };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560, L = mob ? 8 : 14, Rr = W - (mob ? 8 : 14), XM = 5, YM = 2.5;
        const sk = (Rr - L) / (2 * XM), T = 30, B = T + 2 * YM * sk, G0 = B + 34, GB = G0 + (mob ? 100 : 120), H = GB + 24;
        api.rozmiar(W, H);
        const sx = x => L + (x + XM) * sk, sy = y => T + (YM - y) * sk, ix = X => (X - L) / sk - XM, iy = Y => YM - (Y - T) / sk;
        const KOL = { sgd: K.blue, momentum: LK.pomaranczowy, adam: LK.fioletowy }, CZ = { sgd: 'sgd', momentum: 'mom', adam: 'adam' };
        // legenda nad doliną
        const leg = mob ? [['sgd', 'SGD'], ['momentum', 'momentum'], ['adam', 'Adam']] : [['sgd', 'SGD (lr ' + pl(w.lr) + ')'], ['momentum', 'momentum (μ ' + pl(w.mu) + ')'], ['adam', 'Adam (lr ' + pl(w.lra) + ')']];
        let lx = L; leg.forEach(([k, t]) => { svg.appendChild(el('line', { x1: lx, x2: lx + 16, y1: 14, y2: 14, stroke: KOL[k], 'stroke-width': 3, 'data-cz': CZ[k] })); et(svg, lx + 20, 18, t, KOL[k], { 'data-cz': CZ[k] }); lx += mob ? (W - 2 * L) / 3 : 170; });
        // poziomice straty (elipsy x² + 10y² = c) i dno
        const cid = klipId('zwop'), cp = el('clipPath', { id: cid }); cp.appendChild(el('rect', { x: L, y: T, width: Rr - L, height: B - T })); svg.appendChild(cp);
        svg.appendChild(el('rect', { x: L, y: T, width: Rr - L, height: B - T, fill: 'none', stroke: K.line }));
        const g = el('g', { 'clip-path': 'url(#' + cid + ')' }); svg.appendChild(g);
        [0.5, 2, 5, 10, 20, 35, 55].forEach(c => g.appendChild(el('ellipse', { cx: sx(0), cy: sy(0), rx: Math.sqrt(c) * sk, ry: Math.sqrt(c / 10) * sk, fill: 'none', stroke: K.line, 'stroke-width': 1.2, 'data-cz': 'f' })));
        g.appendChild(el('path', { d: 'M' + (sx(0) - 7) + ' ' + sy(0) + 'h14M' + sx(0) + ' ' + (sy(0) - 7) + 'v14', stroke: LK.zielony, 'stroke-width': 3, 'data-cz': 'f' }));
        // trasy (punkty daleko poza doliną przycięte, żeby SVG nie dostał ogromnych liczb)
        const pkt = p => [clamp(sx(p[0]), -2000, W + 2000), clamp(sy(p[1]), -2000, H + 2000)];
        ['sgd', 'momentum', 'adam'].forEach(k => {
          const P = (k === 'sgd' ? w.S : k === 'momentum' ? w.Mo : w.A).P;
          g.appendChild(el('polyline', { points: P.map(p => pkt(p).map(v => v.toFixed(1)).join(',')).join(' '), fill: 'none', stroke: KOL[k], 'stroke-width': 2, opacity: 0.85, 'stroke-linejoin': 'round', 'data-cz': CZ[k] }));
          P.forEach((p, i) => { if (i) g.appendChild(el('circle', { cx: pkt(p)[0], cy: pkt(p)[1], r: i === P.length - 1 ? 5 : 2.2, fill: KOL[k], 'data-cz': CZ[k] })); });
        });
        if (w.sgd_wylatuje) et(svg, sx(w.x0) + 8, T + 14, _T('↕ SGD wylatuje z doliny'), K.blue, { 'data-cz': 'sgd' });
        if (w.mom_wylatuje) et(svg, sx(w.x0) + 8, B - 8, _T('↕ momentum wylatuje'), LK.pomaranczowy, { 'data-cz': 'mom' });
        // start: przeciągany
        const gr = el('g', { class: 'zw-ciagnij', tabindex: 0, role: 'button', 'data-fokus': 'opstart', 'aria-label': _F('start ({0}, {1}) — przeciągnij albo strzałki', pl(w.x0), pl(w.y0)) });
        gr.appendChild(el('circle', { cx: sx(w.x0), cy: sy(w.y0), r: 9, fill: K.ink, stroke: K.paper, 'stroke-width': 2, 'data-cz': 'start' }));
        const ust = (x, y) => { st.start = [clamp(Math.round(x * 2) / 2, -4.5, 4.5), clamp(Math.round(y * 2) / 2, -2, 2)]; };
        api.przeciagaj(gr, (X, Y) => ust(ix(X), iy(Y)));
        api.strzalki(gr, (dx, dy) => ust(st.start[0] + dx / 2, st.start[1] + dy / 2), true);
        svg.appendChild(gr);
        et(svg, sx(w.x0) + (w.x0 > 2.5 ? -12 : 12), sy(w.y0) + (w.y0 > 1.5 ? 20 : -12), _T('start'), K.ink, { 'text-anchor': w.x0 > 2.5 ? 'end' : 'start', 'data-cz': 'start' });
        // krzywa uczenia: strata po krokach (skala logarytmiczna)
        const LO = -6, HI = 4, gx = i => L + 30 + i / w.N * (Rr - L - 30), gy = f => GB - (clamp(Math.log10(Math.max(f, 1e-12)), LO, HI) - LO) / (HI - LO) * (GB - G0);
        txt(svg, L, G0 - 8, _T(mob ? 'strata po krokach (skala log)' : 'strata po każdym kroku (skala logarytmiczna: 1 kreska = ×100)'));
        svg.appendChild(el('line', { x1: L + 30, x2: Rr, y1: GB, y2: GB, stroke: K.muted }));
        svg.appendChild(el('line', { x1: L + 30, x2: L + 30, y1: G0, y2: GB, stroke: K.muted }));
        [-6, -4, -2, 0, 2, 4].forEach(e => { svg.appendChild(el('line', { x1: L + 30, x2: Rr, y1: gy(Math.pow(10, e)), y2: gy(Math.pow(10, e)), stroke: K.line, 'stroke-dasharray': '2 4' })); txt(svg, L + 26, gy(Math.pow(10, e)) + 4, e === 0 ? '1' : '10' + (e < 0 ? '⁻' : '') + '⁰¹²³⁴⁵⁶'[Math.abs(e)], { 'text-anchor': 'end' }); });
        txt(svg, Rr, GB + 16, _F('krok {0}', w.N), { 'text-anchor': 'end' }); txt(svg, L + 30, GB + 16, '0', { 'text-anchor': 'middle' });
        ['sgd', 'momentum', 'adam'].forEach(k => {
          const f = (k === 'sgd' ? w.S : k === 'momentum' ? w.Mo : w.A).f;
          svg.appendChild(el('polyline', { points: f.map((v, i) => gx(i).toFixed(1) + ',' + gy(v).toFixed(1)).join(' '), fill: 'none', stroke: KOL[k], 'stroke-width': 2, 'data-cz': CZ[k] }));
        });
      },
    },
  }, {
    takze: ['metoda-ml-uczenie-sieci-5', 'metoda-slownik-idiomy-uczenie-sieci-1'],
    zajawka: 'ta sama wąska dolina straty i trzy optymalizatory: SGD skacze między zboczami, momentum się rozpędza, Adam robi równe kroki ≈ lr',
    lead: 'Model uczy się, schodząc w dół doliny błędu (straty). Ta dolina jest wąska i długa: stroma w pionie, prawie płaska w poziomie. Zwykły SGD skacze wtedy między zboczami i wolno pełznie po dnie. Momentum i Adam to dwa sposoby, żeby zejść szybciej.',
    przewidz: { pytanie: 'Ustawiasz lr = 0,12 i SGD wylatuje z doliny. Co zrobi momentum (μ = 0,9) z tym samym lr?', opcje: ['też wyleci', 'dojdzie blisko dna', 'stanie w miejscu'], poprawna: 1,
      ustaw: { start: [-4, 1.5], lr: 0.12, mu: 0.9, lra: 0.5, N: 40 },
      wyjasnienie: 'Momentum skończyło ze stratą {{mom_f|2}}, a SGD aż {{sgd_f_txt}}. Rozpęd to suma dawnych gradientów: skoki w górę i w dół się znoszą. Dzięki temu momentum znosi większe lr niż zwykły SGD (tu do lr ≈ {{mom_granica|2}}).' },
    obraz_tytul: 'zmieniaj lr, μ i liczbę kroków; przeciągnij start',
    obraz_opis: 'Wąska dolina straty narysowana poziomicami, z trzema trasami: SGD, momentum i Adam, a pod spodem strata po każdym kroku w skali logarytmicznej',
    podpis: 'Elipsy to poziomice straty f = x² + 10·y², <b class="k-zielony">zielony krzyżyk</b> to dno. <b class="k-niebieski">Niebieska</b> trasa = SGD, <b class="k-pomaranczowy">pomarańczowa</b> = momentum, <b class="k-fioletowy">fioletowa</b> = Adam. Czarna kropka to start — przeciągnij ją. Niżej strata po każdym kroku: im niżej linia, tym lepiej.',
    kontrolki: [
      { param: 'lr', typ: 'suwak', wartosci: [0.01, 0.02, 0.03, 0.05, 0.07, 0.09, 0.1, 0.11, 0.12], wartosc: 0.02, etykieta: 'lr (SGD i momentum)' },
      { param: 'mu', typ: 'suwak', min: 0, max: 0.95, krok: 0.05, wartosc: 0.9, etykieta: 'momentum μ' },
      { param: 'lra', typ: 'suwak', wartosci: [0.01, 0.03, 0.1, 0.2, 0.3, 0.5, 1], wartosc: 0.5, etykieta: 'lr Adama' },
      { param: 'N', typ: 'suwak', min: 5, max: 60, krok: 5, wartosc: 40, etykieta: 'liczba kroków' },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ wróć do początku' },
    ],
    liczby: [
      { et: 'strata po {{N}} krokach: SGD', w: '{{sgd_f_txt}}', pod: 'start: {{f0|2}} · w = {{sgd_w}}', cz: 'sgd' },
      { et: 'momentum', w: '{{mom_f_txt}}', pod: 'w = {{mom_w}}', cz: 'mom' },
      { et: 'Adam', w: '{{adam_f|4}}', pod: 'w = {{adam_w}}', cz: 'adam' },
      { et: 'pierwszy krok Adama', w: '{{a1_dx|3}} i {{a1_dy|3}}', pod: 'w poziomie i w pionie; gradient: {{g0x|0}} i {{g0y|0}}', cz: 'hat' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'na_dnie', rowne: 1 }, kolor: 'mid', tekst: '<b>Start leży na dnie doliny.</b> Gradient jest tu równy 0, więc żaden optymalizator się nie rusza. Przeciągnij czarną kropkę w inne miejsce.' },
        { gdy: { w: 'sgd_wylatuje', rowne: 1 }, kolor: 'bad', tekst: '<b>SGD wylatuje z doliny.</b> W pionie każdy krok mnoży y przez 1 − 20 · lr = {{mnoz_y|2}}. To więcej niż 1 co do wartości, więc skoki rosną. Momentum skończyło ze stratą {{mom_f_txt}}, Adam {{adam_f|4}}.' },
        { gdy: { w: 'sgd_odbija', rowne: 1 }, kolor: 'bad', tekst: '<b>lr = 0,1: SGD odbija się bez końca.</b> Mnożnik w pionie to 1 − 20 · 0,1 = −1, więc y skacze między {{y0_abs}} a −{{y0_abs}}. Strata SGD nie zejdzie niżej niż 10 · y² = {{sgd_podloga|2}}.' },
        { gdy: { w: 'mu0', rowne: 1 }, kolor: 'mid', tekst: '<b>μ = 0: momentum to zwykły SGD.</b> Bez rozpędu pomarańczowa trasa leży dokładnie na niebieskiej. Obie kończą ze stratą {{sgd_f|4}}.' },
        { gdy: { w: 'najlepszy', rowne: 'Adam' }, kolor: 'good', tekst: '<b>Najniżej zszedł Adam:</b> strata {{adam_f|4}}. Adam dzieli krok przez typową wielkość gradientu, więc w płaskim i w stromym kierunku idzie podobnie szybko.' },
        { kolor: 'good', tekst: '<b>Najniżej zszedł {{najlepszy}}:</b> strata {{best_f|4}} po {{N}} krokach. SGD: {{sgd_f_txt}}, momentum: {{mom_f_txt}}, Adam: {{adam_f|4}}.' },
      ],
      akapity: [
        '<b>SGD.</b> Robi krok w dół zbocza: w = w − lr · gradient. W pionie zbocze jest 10 razy bardziej strome niż w poziomie. Jedno lr musi pasować do obu kierunków. Duże lr daje zygzak w pionie, a małe lr — pełzanie w poziomie.',
        '<b>Momentum.</b> Pamięta poprzednie kroki: v = μ · v + gradient, a potem w = w − lr · v. Gdy gradient ciągle wskazuje w tę samą stronę, v rośnie. Przy μ = {{mu}} może urosnąć do {{przyspieszenie|1}} razy gradientu, bo 1/(1 − μ) = {{przyspieszenie|1}}. Gdy gradient zmienia znak, skoki się znoszą.',
        '<b>Adam.</b> Liczy średnią gradientu (m) i średnią jego kwadratu (s). Krok to lr · m / √s, więc wielkość gradientu się skraca. Pierwszy krok ma długość {{a1_dx|3}} w poziomie i {{a1_dy|3}} w pionie, choć gradienty to {{g0x|0}} i {{g0y|0}}.',
        '<b>Wniosek.</b> Żaden optymalizator nie wygrywa zawsze. Każdy ma swoje lr: Adam zwykle znosi większe niż SGD. Porównuj je na wykresie straty po krokach, jak na dole rysunku.',
      ],
    },
    biblioteka: {
      intro: 'W PyTorch i Keras optymalizator to gotowa klasa. W przeglądarce nie ma tych bibliotek, więc te same wzory liczy tu NumPy — tak samo jak <code>torch.optim</code>:',
      kod: R`import numpy as np

def gradient(w):  #@grad
    return np.array([2 * w[0], 20 * w[1]])

def strata(w):  #@f
    return w[0] ** 2 + 10 * w[1] ** 2

start = np.array([{{x0|py}}, {{y0|py}}], dtype=float)  #@start
lr, mu, lr_adam, N = {{lr}}, {{mu}}, {{lra}}, {{N}}  #@lr mu

w = start.copy()  # SGD  #@sgd
for t in range(N):
    w = w - lr * gradient(w)  #@sgd
print(f"SGD:      {strata(w):.4f}")  #@sgd
#> SGD:      {{sgd_f|4}}

w, v = start.copy(), np.zeros(2)  # momentum  #@mom
for t in range(N):
    v = mu * v + gradient(w)  #@mom mu
    w = w - lr * v  #@mom
print(f"momentum: {strata(w):.4f}")  #@mom
#> momentum: {{mom_f|4}}

b1, b2, eps = 0.9, 0.999, 1e-8  #@b
w, m, s = start.copy(), np.zeros(2), np.zeros(2)  # Adam  #@adam
for t in range(1, N + 1):
    g = gradient(w)  #@grad
    m = b1 * m + (1 - b1) * g  #@m
    s = b2 * s + (1 - b2) * g * g  #@s
    m_hat = m / (1 - b1 ** t)  #@hat
    s_hat = s / (1 - b2 ** t)  #@hat
    w = w - lr_adam * m_hat / (np.sqrt(s_hat) + eps)  #@adam
print(f"Adam:     {strata(w):.4f}")  #@adam
#> Adam:     {{adam_f|4}}`,
      opis: 'W PyTorch to jedna linijka: <code>torch.optim.SGD(model.parameters(), lr={{lr}}, momentum={{mu}})</code> albo <code>torch.optim.Adam(model.parameters(), lr={{lra}})</code>. Potem w pętli: <code>opt.zero_grad()</code>, <code>loss.backward()</code>, <code>opt.step()</code>. W Keras: <code>keras.optimizers.SGD(learning_rate={{lr}}, momentum={{mu}})</code> albo <code>keras.optimizers.Adam(learning_rate={{lra}})</code>. Keras zapisuje momentum trochę inaczej (v = μ·v − lr·g, w = w + v), ale przy stałym lr wychodzi to samo. Domyślne eps: 1e-8 w PyTorch, 1e-7 w Keras.',
    },
    wzor: {
      intro: 'Trzy przepisy na jeden krok. Litera g to gradient straty w obecnym punkcie, t to numer kroku (od 1):',
      tex: [R`\textbf{SGD:}\quad \cz{sgd}{w \leftarrow w - \cz{lr}{\eta}\,\cz{grad}{g}}`,
        R`\textbf{momentum:}\quad \cz{mom}{v \leftarrow \cz{mu}{\mu}\, v + \cz{grad}{g}, \qquad w \leftarrow w - \cz{lr}{\eta}\, v}`,
        R`\textbf{Adam:}\quad \cz{m}{m \leftarrow \beta_1 m + (1-\beta_1)\,g}, \quad \cz{s}{s \leftarrow \beta_2 s + (1-\beta_2)\,g^2}`,
        R`\cz{hat}{\hat m = \frac{m}{1-\beta_1^{\,t}},\quad \hat s = \frac{s}{1-\beta_2^{\,t}}}, \qquad \cz{adam}{w \leftarrow w - \eta\,\frac{\hat m}{\sqrt{\hat s}+\varepsilon}}`],
      legenda: [['grad', 'g', 'gradient: w którą stronę i jak stromo rośnie strata'], ['lr', R`\eta`, 'lr, długość kroku (osobne dla SGD i dla Adama)'],
        ['sgd', R`w - \eta g`, 'krok SGD (niebieska trasa)'], ['mu', R`\mu`, 'momentum: ile dawnego rozpędu zostaje (0 = brak)'], ['mom', 'v', 'rozpęd: suma dawnych gradientów (pomarańczowa trasa)'],
        ['m', 'm', 'średnia gradientu w Adamie (β₁ = 0,9)'], ['s', 's', 'średnia kwadratu gradientu (β₂ = 0,999)'], ['hat', R`\hat m, \hat s`, 'poprawka na start od zera (ważna w pierwszych krokach)'],
        ['adam', R`\hat m / \sqrt{\hat s}`, 'krok Adama: wielkość gradientu się skraca (fioletowa trasa)'], ['start', R`w_0`, 'punkt startu (czarna kropka)'], ['f', R`f`, 'strata f = x² + 10·y² (poziomice)']],
      python: R`import math

lr, b1, b2, eps = {{lra}}, 0.9, 0.999, 1e-8  #@lr
w = [{{x0|py}}, {{y0|py}}]  #@start
m = [0.0, 0.0]  #@m
s = [0.0, 0.0]  #@s
for t in range(1, 4):
    g = [2 * w[0], 20 * w[1]]  #@grad
    for i in range(2):
        m[i] = b1 * m[i] + (1 - b1) * g[i]  #@m
        s[i] = b2 * s[i] + (1 - b2) * g[i] * g[i]  #@s
        m_hat = m[i] / (1 - b1 ** t)  #@hat
        s_hat = s[i] / (1 - b2 ** t)  #@hat
        w[i] = w[i] - lr * m_hat / (math.sqrt(s_hat) + eps)  #@adam
    print(f"krok {t}: w = ({w[0]:.4f}, {w[1]:.4f})")  #@adam
#> krok 1: w = ({{a1x|4}}, {{a1y|4}})
#> krok 2: w = ({{a2x|4}}, {{a2y|4}})
#> krok 3: w = ({{a3x|4}}, {{a3y|4}})`,
      po: 'To trzy pierwsze kroki Adama. W pierwszym kroku m̂ = g i ŝ = g², więc krok to prawie dokładnie lr w każdym kierunku, w którym gradient nie jest 0. SGD i momentum w czystym Pythonie to po dwie linijki — są w „Bibliotece”.',
    },
    wynika: {
      strefy: [
        { kolor: 'mid', gdy: { w: 'lr', do: 0.05 }, html: '<b>Małe lr (poniżej 0,05):</b> SGD jest bezpieczny, ale pełznie po płaskim dnie. Tu momentum pomaga najbardziej: rozpęd mnoży krok nawet 1/(1 − μ) razy.' },
        { kolor: 'good', gdy: { w: 'lr', od: 0.05, do: 0.1 }, html: '<b>Średnie lr (0,05–0,09):</b> SGD schodzi szybciej. Powyżej 0,05 skacze już między zboczami (zygzak). Momentum przy dużym μ może się „przestrzelić” i zrobić pętlę wokół dna.' },
        { kolor: 'bad', gdy: { w: 'lr', od: 0.1 }, html: '<b>Za duże lr dla SGD (od 0,1):</b> mnożnik w pionie 1 − 20 · lr spada do −1 albo niżej. SGD odbija się wtedy między zboczami albo wylatuje z doliny. Zmniejsz lr albo dodaj momentum — ono znosi większe lr.' },
      ],
      praktyka: '<b>W praktyce ML:</b> dla sieci neuronowej zacznij od <code>Adam(lr=0.001)</code> — zwykle działa bez strojenia. <code>SGD(momentum=0.9)</code> z harmonogramem lr często daje trochę lepszy wynik na obrazach, ale wymaga dobrania lr. <code>AdamW</code> to Adam z poprawnym zanikiem wag (<code>weight_decay</code>). W <code>MLPClassifier</code> to samo wybierasz parametrem <code>solver="adam"</code> albo <code>"sgd"</code>.',
    },
    zadania: [
      { tresc: '<b>A.</b> Znajdź NAJMNIEJSZE lr, przy którym SGD przestaje schodzić do dna.', warunek: [{ w: 'sgd_odbija', rowne: 1 }], stan: 'lr {{lr}} · strata SGD {{sgd_f_txt}}', ok: 'Przy lr = 0,1 mnożnik w pionie to 1 − 20 · 0,1 = −1. SGD odbija się bez końca, a przy 0,11 już wylatuje.', podpowiedz: 'Przesuwaj lr w prawo i patrz na niebieską linię na dole.' },
      { tresc: '<b>B.</b> Ustaw lr = 0,12 (SGD wylatuje). Dobierz μ tak, żeby momentum po 40 krokach ze startu (−4; 1,5) miało stratę poniżej 0,01.', warunek: [{ w: 'lr', rowne: 0.12 }, { w: 'N', rowne: 40 }, { w: 'domyslny_start', rowne: 1 }, { w: 'mom_f', do: 0.01 }], stan: 'lr {{lr}} · μ {{mu}} · strata momentum {{mom_f_txt}}', ok: 'Rozpęd uśrednia skoki w pionie, więc to samo lr już nie wyrzuca kulki z doliny.', podpowiedz: 'Spróbuj μ między 0,5 a 0,8. Za duże μ kręci kulką wokół dna.' },
      { tresc: '<b>C.</b> Gradient jest cały czas równy 2, μ = 0,9, a v zaczyna od 0. Ile wynosi v po 3 krokach (v = μ · v + g)?', odpowiedz: 5.42, tolerancja: 0.001, wyjasnienie: 'Krok 1: v = 0,9 · 0 + 2 = 2. Krok 2: v = 0,9 · 2 + 2 = 3,8. Krok 3: v = 0,9 · 3,8 + 2 = 5,42. Rozpęd rośnie w stronę 2 / (1 − 0,9) = 20.', podpowiedz: 'Policz trzy razy v = 0,9 · v + 2.' },
    ],
  });
  // ════════════════════ 2. KONWOLUCJA — filtr przesuwany po obrazie 6×6, rozmiar wyjścia ⌊(H + 2p − k)/s⌋ + 1 ════════════════════
  const KN_H = 6;
  const KN_OBRAZ = [[0, 0, 0, 0, 0, 0], [0, 9, 9, 9, 9, 0], [0, 9, 9, 9, 9, 0], [0, 9, 9, 9, 9, 0], [0, 9, 9, 9, 9, 0], [0, 0, 0, 0, 0, 0]];
  // filtr k×k: krawędź pionowa (−1 | 0 | +1 po kolumnach), pozioma (to samo po wierszach) albo suma (same jedynki)
  function knFiltr(typ, k) {
    const zn = i => (i < (k - 1) / 2 ? -1 : i > (k - 1) / 2 ? 1 : 0);
    return Array.from({ length: k }, (_, a) => Array.from({ length: k }, (_, b) => (typ === 'suma' ? 1 : typ === 'poziom' ? zn(a) : zn(b))));
  }

  dodaj('metoda-ml-cnn-wprowadzenie-2', 'konwolucja', {
    start: () => ({ obraz: KN_OBRAZ.map(r => r.slice()), filtr: 'pion', k: 3, s: 1, p: 0, oi: 1, oj: 0 }),
    akcje: {
      reset: st => { st.obraz = KN_OBRAZ.map(r => r.slice()); st.filtr = 'pion'; st.k = 3; st.s = 1; st.p = 0; st.oi = 1; st.oj = 0; },
      odwroc: st => { st.obraz = st.obraz.map(r => r.map(v => 9 - v)); },
    },
    policz(st) {
      const H = KN_H, k = +st.k, s = +st.s, p = +st.p, X = st.obraz.map(r => r.slice()), F = knFiltr(String(st.filtr), k);
      const Hp = H + 2 * p, Hout = Math.floor((Hp - k) / s) + 1, reszta = (Hp - k) % s;
      const pik = (r, c) => (r >= 0 && r < H && c >= 0 && c < H ? X[r][c] : 0);
      const Y = Array.from({ length: Hout }, (_, i) => Array.from({ length: Hout }, (_, j) => {
        let sum = 0; for (let a = 0; a < k; a++) for (let b = 0; b < k; b++) sum += pik(i * s - p + a, j * s - p + b) * F[a][b]; return sum; }));
      const oi = clamp(+st.oi, 0, Hout - 1), oj = clamp(+st.oj, 0, Hout - 1);
      let iloczyny = [], zPadu = 0;
      for (let a = 0; a < k; a++) for (let b = 0; b < k; b++) { const r = oi * s - p + a, c = oj * s - p + b, v = pik(r, c);
        if (!(r >= 0 && r < H && c >= 0 && c < H)) zPadu++; if (v && F[a][b]) iloczyny.push(v + '·' + (F[a][b] < 0 ? '(' + F[a][b] + ')' : F[a][b])); }
      const plaskie = [].concat(...Y), maks = Math.max(...plaskie), min = Math.min(...plaskie);
      const zmienione = X.reduce((n, r, i) => n + r.filter((v, j) => v !== KN_OBRAZ[i][j]).length, 0);
      return { H, k, s, p, X, F, Hp, Hout, reszta, Y, oi, oj, wyn: Y[oi][oj], maks, min, zPadu, zmienione,
        licznik: H + 2 * p - k, ilosc: Hout * Hout, wejscie: H * H, wag: k * k, rach: iloczyny.length ? iloczyny.join(' + ').replace(/\(-/g, '(−') : '0',
        rozmiar_zachowany: Hout === H ? 1 : 0, wieksza: Hout > H ? 1 : 0, k1: k - 1, domyslny: zmienione === 0 ? 1 : 0, filtr: String(st.filtr),
        obraz_txt: listaWierszy(X), filtr_txt: listaWierszy(F),
        mapa_txt: Y.map(r => lista(r)).join('\n#> '), pad_same: (k - 1) / 2 };
    },
    zmiana(st) { const H = KN_H + 2 * +st.p, Hout = Math.floor((H - +st.k) / +st.s) + 1; st.oi = clamp(+st.oi, 0, Hout - 1); st.oj = clamp(+st.oj, 0, Hout - 1); },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560, k = w.k, s = w.s, p = w.p, Hp = w.Hp, Ho = w.Hout;
        // rozkład: obraz | filtr | mapa cech w jednym rzędzie; na wąskim ekranie obraz u góry, filtr i mapa niżej
        const cs = mob ? Math.min(30, Math.floor((W - 20) / Hp)) : Math.min(32, Math.floor((W - 40) / (Hp + Ho + 0.62 * 5 + 3)));
        const fs = Math.round(cs * 0.62), T = 34;
        const IX = mob ? Math.round((W - Hp * cs) / 2) : 14, IY = T;
        const FX = mob ? 14 : IX + Hp * cs + cs * 0.9, FY = mob ? IY + Hp * cs + 34 : T + (Hp * cs - k * fs) / 2;
        const OX = mob ? Math.max(FX + k * fs + 30, W - 14 - Ho * cs) : W - 14 - Ho * cs, OY = mob ? FY : T + Math.max(0, (Hp - Ho) * cs / 2);
        const H = Math.max(mob ? OY + Ho * cs : IY + Hp * cs, FY + k * fs, OY + Ho * cs) + 34; api.rozmiar(W, H);
        const szary = v => LK.a('czarny', 0.86 - v / 9 * 0.8);   // 0 = ciemno, 9 = jasno
        txt(svg, IX, IY - 10, p ? _F('obraz {0}×{0} + padding {1} = {2}×{2}', w.H, p, Hp) : _F('obraz {0}×{0} — maluj myszką', w.H), { 'data-cz': p ? 'p' : 'x' });
        // obraz z ramką zer (padding)
        const go = el('g', { class: 'zw-ciagnij', tabindex: 0, role: 'button', 'data-fokus': 'knobraz', 'aria-label': _T('obraz: przeciągnij, żeby malować; strzałki przesuwają okno filtra') });
        let tryb = null; go.addEventListener('pointerdown', () => { tryb = null; });
        for (let r = 0; r < Hp; r++) for (let c = 0; c < Hp; c++) {
          const wew = r >= p && r < p + w.H && c >= p && c < p + w.H, v = wew ? w.X[r - p][c - p] : 0, x = IX + c * cs, y = IY + r * cs;
          go.appendChild(el('rect', { x: x + 0.5, y: y + 0.5, width: cs - 1, height: cs - 1, fill: wew ? szary(v) : K.paper, stroke: wew ? K.paper : K.muted, 'stroke-dasharray': wew ? null : '3 3', 'data-cz': wew ? 'x' : 'p' }));
          go.appendChild(el('text', { x: x + cs / 2, y: y + cs / 2 + 4, 'text-anchor': 'middle', 'font-size': Math.max(9, cs * 0.4), fill: wew && v < 5 ? K.paper : K.muted, 'pointer-events': 'none', 'data-cz': wew ? 'x' : 'p' }, v));
        }
        api.przeciagaj(go, (X, Y) => {
          const c = Math.floor((X - IX) / cs) - p, r = Math.floor((Y - IY) / cs) - p; if (r < 0 || r >= w.H || c < 0 || c >= w.H) return;
          if (tryb === null) tryb = st.obraz[r][c] >= 5 ? 0 : 9;
          st.obraz = st.obraz.map(q => q.slice()); st.obraz[r][c] = tryb; });
        api.strzalki(go, (dx, dy) => { st.oj = clamp(w.oj + dx, 0, Ho - 1); st.oi = clamp(w.oi - dy, 0, Ho - 1); }, true);
        // początki wszystkich okien (co s pól) i okno wybranej komórki — w tej samej grupie, nad pikselami
        for (let i = 0; i < Ho; i++) for (let j = 0; j < Ho; j++) go.appendChild(el('circle', { cx: IX + j * s * cs + 5, cy: IY + i * s * cs + 5, r: 2.6, fill: LK.zlotyCiemny, 'pointer-events': 'none', 'data-cz': 's' }));
        go.appendChild(el('rect', { x: IX + w.oj * s * cs, y: IY + w.oi * s * cs, width: k * cs, height: k * cs, fill: LK.a('zloty', 0.18), stroke: LK.zloty, 'stroke-width': 3, 'pointer-events': 'none', 'data-cz': 'okno k' }));
        svg.appendChild(go);
        // filtr
        txt(svg, FX, FY - 10, _F('filtr {0}×{0}', k), { 'data-cz': 'k' });
        for (let a = 0; a < k; a++) for (let b = 0; b < k; b++) { const v = w.F[a][b], x = FX + b * fs, y = FY + a * fs;
          svg.appendChild(el('rect', { x: x + 0.5, y: y + 0.5, width: fs - 1, height: fs - 1, fill: v > 0 ? LK.a('pomaranczowy', 0.55) : v < 0 ? LK.a('niebieski', 0.5) : K.paper, stroke: K.muted, 'data-cz': 'k' }));
          svg.appendChild(el('text', { x: x + fs / 2, y: y + fs / 2 + 4, 'text-anchor': 'middle', 'font-size': Math.max(9, fs * 0.45), fill: K.ink, 'data-cz': 'k' }, v < 0 ? '−' + -v : v)); }
        if (!mob) et(svg, FX + k * fs / 2, FY + k * fs + 22, '→', K.muted, { 'text-anchor': 'middle', 'font-size': 20 });
        // mapa cech
        txt(svg, OX, OY - 10, _F('mapa cech {0}×{0}', Ho), { 'data-cz': 'hout' });
        const zakres = Math.max(1, Math.abs(w.maks), Math.abs(w.min));
        const gm = el('g', { class: 'zw-ciagnij', tabindex: 0, role: 'button', 'data-fokus': 'knmapa', 'aria-label': _F('mapa cech: wybrana komórka ({0}, {1}) = {2}; kliknij inną komórkę', w.oi, w.oj, w.wyn) });
        for (let i = 0; i < Ho; i++) for (let j = 0; j < Ho; j++) { const v = w.Y[i][j], x = OX + j * cs, y = OY + i * cs, al = 0.1 + 0.7 * Math.abs(v) / zakres;
          gm.appendChild(el('rect', { x: x + 0.5, y: y + 0.5, width: cs - 1, height: cs - 1, fill: v > 0 ? LK.a('pomaranczowy', al) : v < 0 ? LK.a('niebieski', al) : K.paper, stroke: K.line, 'data-cz': 'hout' }));
          gm.appendChild(el('text', { x: x + cs / 2, y: y + cs / 2 + 4, 'text-anchor': 'middle', 'font-size': Math.max(8, cs * (String(v).length > 3 ? 0.3 : 0.38)), fill: K.ink, 'pointer-events': 'none', 'data-cz': 'hout' }, v < 0 ? '−' + -v : v)); }
        gm.appendChild(el('rect', { x: OX + w.oj * cs, y: OY + w.oi * cs, width: cs, height: cs, fill: 'none', stroke: LK.zloty, 'stroke-width': 3, 'data-cz': 'y' }));
        api.przeciagaj(gm, (X, Y) => { st.oj = clamp(Math.floor((X - OX) / cs), 0, Ho - 1); st.oi = clamp(Math.floor((Y - OY) / cs), 0, Ho - 1); });
        api.strzalki(gm, (dx, dy) => { st.oj = clamp(w.oj + dx, 0, Ho - 1); st.oi = clamp(w.oi - dy, 0, Ho - 1); }, true);
        svg.appendChild(gm);
        et(svg, OX + Ho * cs / 2, OY + Ho * cs + 20, '(' + w.oi + ', ' + w.oj + ') = ' + pl(w.wyn), LK.zlotyCiemny, { 'text-anchor': 'middle', 'data-cz': 'y' });
        if (w.reszta) txt(svg, IX, IY + Hp * cs + 16, _F('ostatnie pola poza oknami: {0} (z prawej i z dołu)', w.reszta), { fill: LK.czerwony, 'data-cz': 's' });
      },
    },
  }, {
    takze: ['pojecie-konwolucja', 'metoda-ml-cnn-wprowadzenie-1', 'metoda-ml-nn-conv2d', 'metoda-slownik-idiomy-cnn-3'],
    zajawka: 'filtr k×k przesuwany po obrazie 6×6: mapa cech liczona na żywo i rozmiar wyjścia ⌊(H + 2·padding − kernel)/stride⌋ + 1',
    lead: 'Zdjęcie to dla komputera tabela liczb: 0 = ciemno, 9 = jasno. Warstwa konwolucyjna przykłada mały filtr do każdego kawałka zdjęcia. Mnoży liczby pod filtrem przez wagi filtra i dodaje. Tak powstaje mapa cech: duże liczby tam, gdzie filtr „znalazł” swój wzór, np. krawędź.',
    przewidz: { pytanie: 'Obraz ma 6×6 pikseli, filtr 3×3, krok (stride) 1, bez paddingu. Jaki rozmiar ma mapa cech?', opcje: ['6×6', '4×4', '3×3'], poprawna: 1,
      ustaw: { filtr: 'pion', k: 3, s: 1, p: 0 },
      wyjasnienie: 'Mapa ma {{Hout}}×{{Hout}}. Filtr 3×3 mieści się w 6 polach tylko na 4 sposoby: zaczyna w kolumnie 0, 1, 2 albo 3. Wzór: (6 + 2·0 − 3) / 1 + 1 = 4. Żeby zostało 6×6, trzeba dodać padding 1.' },
    obraz_tytul: 'zmieniaj filtr, kernel, stride i padding; maluj po obrazie',
    obraz_opis: 'Obraz 6 na 6 liczb z ramką zer (padding), złote okno filtra, sam filtr i mapa cech z liczbami w kolorach',
    podpis: 'Z lewej obraz: im jaśniej, tym większa liczba. Przerywane pola to padding (zera dookoła). <b class="k-zloty">Złote okno</b> to miejsce filtra dla wybranej komórki mapy, a złote kropki to początki wszystkich okien (co stride pól). Z prawej mapa cech: <b class="k-pomaranczowy">pomarańczowe</b> = wynik dodatni, <b class="k-niebieski">niebieskie</b> = ujemny. Kliknij komórkę mapy albo maluj po obrazie.',
    kontrolki: [
      { param: 'filtr', typ: 'przelacznik', etykieta: 'filtr', opcje: [['krawędź |', 'pion'], ['krawędź —', 'poziom'], ['suma (rozmycie)', 'suma']], wartosc: 'pion' },
      { param: 'k', typ: 'suwak', min: 2, max: 5, krok: 1, wartosc: 3, etykieta: 'kernel_size k' },
      { param: 's', typ: 'suwak', min: 1, max: 3, krok: 1, wartosc: 1, etykieta: 'stride s' },
      { param: 'p', typ: 'suwak', min: 0, max: 2, krok: 1, wartosc: 0, etykieta: 'padding p' },
      { typ: 'przycisk', akcja: 'odwroc', etykieta: '◐ odwróć jasność' },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ wróć do początku' },
    ],
    liczby: [
      { et: 'rozmiar wyjścia', w: '{{Hout}}×{{Hout}}', pod: '⌊({{H}} + 2·{{p}} − {{k}}) / {{s}}⌋ + 1 = ⌊{{licznik}} / {{s}}⌋ + 1', cz: 'hout' },
      { et: 'komórka ({{oi}}, {{oj}})', w: '{{wyn}}', pod: 'suma iloczynów pod złotym oknem', cz: 'y' },
      { et: 'wag w filtrze', w: '{{wag}}', pod: '{{k}}·{{k}} — te same wagi dla całego obrazu', cz: 'k' },
      { et: 'okno z paddingu', w: '{{zPadu}} z {{wag}} pól', pod: 'tyle pól okna to dodane zera', cz: 'p' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'reszta', od: 1 }, kolor: 'bad', tekst: '<b>Stride {{s}} nie pasuje równo:</b> ({{H}} + 2·{{p}} − {{k}}) = {{licznik}} nie dzieli się przez {{s}}. Dlatego we wzorze jest zaokrąglenie w dół (⌊ ⌋). Ostatnie pola ({{reszta}} z prawej i {{reszta}} z dołu, licząc z paddingiem) nie trafiają do żadnego okna.' },
        { gdy: { w: 'rozmiar_zachowany', rowne: 1 }, kolor: 'good', tekst: '<b>Mapa ma tyle samo pól co obraz ({{Hout}}×{{Hout}}).</b> Tak działa <code>padding="same"</code> w Keras: przy stride 1 i nieparzystym k trzeba dodać (k − 1)/2 zer z każdej strony.' },
        { gdy: { w: 's', od: 2 }, kolor: 'mid', tekst: '<b>Stride {{s}} zmniejsza mapę.</b> Filtr przeskakuje co {{s}} pola, więc mapa ma tylko {{Hout}}×{{Hout}} = {{ilosc}} komórek zamiast {{wejscie}}. Tak sieć zmniejsza obraz bez osobnej warstwy pooling.' },
        { gdy: { w: 'p', rowne: 0 }, kolor: 'mid', tekst: '<b>Bez paddingu mapa się kurczy:</b> z {{H}}×{{H}} zostaje {{Hout}}×{{Hout}}. Filtr {{k}}×{{k}} nie może wyjść poza obraz, więc bok mapy traci {{k1}} pól.' },
        { gdy: { w: 'wieksza', rowne: 1 }, kolor: 'bad', tekst: '<b>Mapa jest większa niż obraz:</b> {{Hout}}×{{Hout}} zamiast {{H}}×{{H}}. Padding {{p}} dodaje 2·{{p}} pól do boku, a filtr {{k}}×{{k}} zabiera tylko {{k1}}. Brzegi mapy liczą się wtedy głównie z zer.' },
        { kolor: 'mid', tekst: '<b>Padding {{p}} to za mało:</b> mapa ma {{Hout}}×{{Hout}} zamiast {{H}}×{{H}}. Padding dodaje 2·{{p}} pól do boku, a filtr {{k}}×{{k}} zabiera {{k1}}.' },
      ],
      akapity: [
        '<b>Jedna komórka mapy.</b> Kładziesz filtr na kawałek obrazu, mnożysz pary liczb i dodajesz. Dla komórki ({{oi}}, {{oj}}) niezerowe iloczyny to: {{rach}}. Razem {{wyn}}.',
        '<b>Co znajduje filtr.</b> Filtr „krawędź |” ma −1 z lewej i +1 z prawej. Na równym kolorze plusy i minusy się znoszą i wychodzi 0. Duża liczba dodatnia wychodzi tam, gdzie z lewej jest ciemno, a z prawej jasno — czyli na krawędzi. Przy odwrotnej krawędzi wynik jest ujemny.',
        '<b>Rozmiar wyjścia.</b> Filtr zaczyna co {{s}} pola i musi zmieścić się w obrazie z paddingiem ({{Hp}} pól). Stąd ⌊({{H}} + 2·{{p}} − {{k}}) / {{s}}⌋ + 1 = {{Hout}}. Padding dokłada zera dookoła, a stride przeskakuje pola.',
        '<b>Dzielenie wag.</b> Ten sam filtr ma tylko {{wag}} wag, a działa w każdym miejscu obrazu. Dlatego CNN ma mało parametrów i znajduje krawędź tak samo w rogu, jak na środku zdjęcia.',
      ],
    },
    biblioteka: {
      intro: 'W SciPy filtr przykłada <code>correlate2d</code> (tak liczy też warstwa <code>Conv2D</code>). Padding to <code>np.pad</code>, a stride to branie co s-tego wyniku:',
      kod: R`import numpy as np
from scipy.signal import correlate2d

obraz = np.array({{obraz_txt}})  #@x
filtr = np.array({{filtr_txt}})  #@k
k, s, p = {{k}}, {{s}}, {{p}}  #@k s p
z_ramka = np.pad(obraz, p)  # ramka z zer dookoła  #@p
mapa = correlate2d(z_ramka, filtr, mode="valid")[::s, ::s]  #@s hout
print("rozmiar:", mapa.shape)  #@hout
#> rozmiar: ({{Hout}}, {{Hout}})
for wiersz in mapa:
    print(wiersz.tolist())  #@hout
#> {{mapa_txt}}`,
      opis: 'W PyTorch to samo robi <code>torch.nn.functional.conv2d(x, w, stride={{s}}, padding={{p}})</code> (x i w mają wymiary [partia, kanały, wysokość, szerokość]), a warstwa to <code>nn.Conv2d(1, 1, kernel_size={{k}}, stride={{s}}, padding={{p}})</code>. W Keras: <code>layers.Conv2D(1, {{k}}, strides={{s}}, padding="valid")</code> albo <code>padding="same"</code>. Sieci liczą korelację (filtr nieodwrócony) i też nazywają ją konwolucją. Wagi filtra sieć ustala sama podczas uczenia.',
    },
    wzor: {
      intro: 'Rozmiar wyjścia i jedna komórka mapy cech (korelacja — tak liczą sieci):',
      tex: [R`\cz{hout}{H_{out}} = \left\lfloor \frac{\cz{x}{H} + 2\cdot\cz{p}{p} - \cz{k}{k}}{\cz{s}{s}} \right\rfloor + 1 = \left\lfloor \frac{ {{H}} + 2\cdot {{p}} - {{k}} }{ {{s}} } \right\rfloor + 1 = {{Hout}}`,
        R`\cz{y}{Y_{i,j}} = \sum_{a=0}^{k-1}\sum_{b=0}^{k-1} \cz{x}{X_{\,i\cdot s - p + a,\; j\cdot s - p + b}} \cdot \cz{k}{F_{a,b}} = {{wyn}}`],
      legenda: [['x', 'X', 'obraz (liczby pikseli); poza obrazem = 0'], ['p', 'p', 'padding: ile pól zer dodać z każdej strony'], ['k', R`F,\ k`, 'filtr k×k i jego wagi'],
        ['s', 's', 'stride: co ile pól przesuwa się filtr (złote kropki)'], ['hout', R`H_{out}`, 'rozmiar mapy cech'], ['y', R`Y_{i,j}`, 'jedna komórka mapy (złota ramka)'], ['okno', R`a,\ b`, 'pozycja w oknie filtra (złote okno)']],
      python: R`obraz = {{obraz_txt}}  #@x
filtr = {{filtr_txt}}  #@k
H, k, s, p = {{H}}, {{k}}, {{s}}, {{p}}  #@k s p
H_out = (H + 2 * p - k) // s + 1  #@hout
i, j = {{oi}}, {{oj}}  # komórka mapy cech  #@y
suma = 0
for a in range(k):
    for b in range(k):
        r = i * s - p + a  # wiersz w obrazie  #@okno
        c = j * s - p + b  # kolumna w obrazie  #@okno
        if 0 <= r < H and 0 <= c < H:  # poza obrazem = 0  #@p
            suma += obraz[r][c] * filtr[a][b]  #@y
print(f"H_out = {H_out}, komórka ({i}, {j}) = {suma}")  #@hout y
#> H_out = {{Hout}}, komórka ({{oi}}, {{oj}}) = {{wyn}}`,
      po: 'Operator <code>//</code> to dzielenie z zaokrągleniem w dół, czyli ⌊ ⌋ ze wzoru. Prawdziwa warstwa ma wiele filtrów naraz i każdy daje osobną mapę cech (kanał).',
    },
    wynika: {
      strefy: [
        { kolor: 'good', gdy: { w: 's', rowne: 1 }, html: '<b>Stride 1:</b> filtr odwiedza każde miejsce. Z <code>padding="same"</code> (p = (k − 1)/2) mapa ma rozmiar obrazu — tak buduje się większość warstw.' },
        { kolor: 'mid', gdy: { w: 's', rowne: 2 }, html: '<b>Stride 2:</b> mapa jest mniej więcej 2 razy mniejsza w każdym wymiarze. To częsty sposób zmniejszania obrazu zamiast <code>MaxPooling2D</code>.' },
        { kolor: 'bad', gdy: { w: 's', od: 3 }, html: '<b>Stride 3:</b> filtr robi duże skoki, więc mapa jest mała. Gdy stride jest większy niż k, część pikseli nie trafia do żadnego okna. Sieć może wtedy przegapić drobne szczegóły.' },
      ],
      praktyka: '<b>W praktyce CNN:</b> filtry 3×3, <code>padding="same"</code> i stride 1, a zmniejszanie przez <code>MaxPooling2D</code> albo stride 2. Kolejne warstwy: mapy coraz mniejsze, a filtrów (kanałów) coraz więcej. Rozmiar wyjścia sprawdzisz w <code>model.summary()</code>. Liczba wag jednej warstwy to k·k·kanały_wejścia·filtry + filtry (bias).',
    },
    zadania: [
      { tresc: '<b>A.</b> Ustaw filtr 5×5 i stride 1. Dobierz padding tak, żeby mapa cech miała rozmiar obrazu (6×6).', warunek: [{ w: 'k', rowne: 5 }, { w: 's', rowne: 1 }, { w: 'Hout', rowne: 6 }], stan: 'k {{k}} · s {{s}} · p {{p}} → {{Hout}}×{{Hout}}', ok: '(6 + 2·2 − 5) / 1 + 1 = 6. Dla nieparzystego k padding „same” to (k − 1)/2.', podpowiedz: 'Ze wzoru: 6 + 2p − 5 + 1 = 6.' },
      { tresc: '<b>B.</b> Na obrazie startowym, z filtrem „krawędź |” 3×3, stride 1 i bez paddingu, znajdź komórkę mapy z NAJWIĘKSZĄ liczbą.', warunek: [{ w: 'domyslny', rowne: 1 }, { w: 'filtr', rowne: 'pion' }, { w: 'k', rowne: 3 }, { w: 's', rowne: 1 }, { w: 'p', rowne: 0 }, { w: 'wyn', rowne: 27 }], stan: 'komórka ({{oi}}, {{oj}}) = {{wyn}}', ok: 'Lewa krawędź jasnego kwadratu: z lewej 0, z prawej 9, trzy wiersze → 3 · 9 = 27.', podpowiedz: 'Szukaj na lewym brzegu jasnego kwadratu, z dala od rogów.' },
      { tresc: '<b>C.</b> Obraz 28×28, filtr 3×3, stride 2, padding 1. Ile pól ma bok mapy cech?', odpowiedz: 14, tolerancja: 0.001, wyjasnienie: '⌊(28 + 2·1 − 3) / 2⌋ + 1 = ⌊27 / 2⌋ + 1 = 13 + 1 = 14.', podpowiedz: 'Wzór: ⌊(H + 2p − k) / s⌋ + 1.' },
    ],
  });
  // ════════════════════ 3. UWAGA (ATTENTION) — softmax(Q·Kᵀ/√d_k)·V na 4 słowach z wektorami 2D ════════════════════
  // Uproszczenie: Q = K = V = wektory słów (bez wag W_Q, W_K, W_V). Dłuższe wektory (d_k > 2) = te same 2 liczby powtórzone d_k/2 razy.
  const UW_X = [[2, 0.5], [0.5, 2], [-1.5, 1], [1, 1.5]];
  const UW_SLOWA = ['kucharz', 'kroi', 'chleb', 'nożem'];
  function uwLicz(X, dk, dziel) {
    const rep = dk / 2, dlugi = v => { const o = []; for (let r = 0; r < rep; r++) o.push(v[0], v[1]); return o; };
    const Q = X.map(dlugi), skala = dziel ? Math.sqrt(dk) : 1;
    const S = Q.map(q => Q.map(k => pysum(q.map((a, j) => a * k[j])) / skala));
    const Wg = S.map(r => { const m = Math.max(...r), e = r.map(v => Math.exp(v - m)), t = pysum(e); return e.map(v => v / t); });
    const O = Wg.map(r => [0, 1].map(d => pysum(r.map((a, j) => a * X[j][d]))));
    return { S, Wg, O, skala };
  }

  dodaj('metoda-ml-uwaga-recznie', 'uwaga', {
    start: () => ({ X: UW_X.map(v => v.slice()), dk: 2, dziel: 1, kto: 1 }),
    akcje: { reset: st => { st.X = UW_X.map(v => v.slice()); st.dk = 2; st.dziel = 1; st.kto = 1; } },
    policz(st) {
      const X = st.X.map(v => v.slice()), dk = +st.dk, dziel = +st.dziel ? 1 : 0, i = +st.kto, U = uwLicz(X, dk, dziel);
      const wiersz = U.Wg[i], maks = Math.max(...wiersz), jm = wiersz.indexOf(maks), sl = UW_SLOWA.map(t => _T(t));
      const U2 = uwLicz(X, dk, 1 - dziel), maks2 = Math.max(...U2.Wg[i]);
      const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
      return { X, dk, dziel, kto: i, S: U.S, Wg: U.Wg, O: U.O, skala: U.skala, wiersz, maks, maks_proc: maks * 100, slowo: sl[i], cel_slowo: sl[jm],
        ox: U.O[i][0], oy: U.O[i][1], sam: wiersz[i], cel: U.Wg[1][3], ile03: wiersz.filter(v => v > 0.3).length, ile01: wiersz.filter(v => v > 0.01).length,
        maks_inne: maks2, dziel_tekst: dziel ? ' / √d_k' : '', dot_max: Math.max(...X.map(k => dot(X[i], k))), powt: dk / 2, sqrt_dk: Math.sqrt(dk),
        dziel_py: dziel ? 'True' : 'False', domyslne: X.every((v, j) => v[0] === UW_X[j][0] && v[1] === UW_X[j][1]) ? 1 : 0,
        X_txt: lista(X.map(v => lista(v.map(a => py(a))))),
        wiersz_py: wiersz.map(v => py(v, 2)).join(' '), wiersz_txt: wiersz.map((v, j) => sl[j] + ' ' + pl(v, 2)).join(' · '),
        wyniki_txt: U.S[i].map(v => pl(v, 2)).join(' · '), macierz_py: U.Wg.map(r => r.map(v => py(v, 2)).join(' ')).join('\n#> ') };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560, ZM = 3.5, P = mob ? Math.min(W - 24, 330) : Math.min(340, Math.round(W * 0.5)), T = 26;
        const PX = mob ? Math.round((W - P) / 2) : 12, cs = mob ? Math.min(54, Math.floor((W - 110) / 4)) : Math.min(62, Math.floor((W - P - 150) / 4));
        const HX = mob ? Math.round((W - 4 * cs) / 2) + 34 : PX + P + 110, HY = mob ? T + P + 70 : T + 44, H = (mob ? HY + 4 * cs : Math.max(T + P, HY + 4 * cs)) + 44;
        api.rozmiar(W, H);
        const sx = x => PX + (x + ZM) / (2 * ZM) * P, sy = y => T + (ZM - y) / (2 * ZM) * P, ix = X => (X - PX) / P * 2 * ZM - ZM, iy = Y => ZM - (Y - T) / P * 2 * ZM;
        txt(svg, PX, T - 10, _T(mob ? 'wektory słów — przeciągnij grot' : 'wektory słów (Q = K = V) — przeciągnij grot strzałki'));
        svg.appendChild(el('rect', { x: PX, y: T, width: P, height: P, fill: 'none', stroke: K.line }));
        for (let v = -3; v <= 3; v++) { svg.appendChild(el('line', { x1: sx(v), x2: sx(v), y1: T, y2: T + P, stroke: K.line, 'stroke-width': v ? 0.6 : 1.4 })); svg.appendChild(el('line', { x1: PX, x2: PX + P, y1: sy(v), y2: sy(v), stroke: K.line, 'stroke-width': v ? 0.6 : 1.4 })); }
        const KOL = [K.blue, LK.pomaranczowy, LK.zielony, LK.fioletowy], sl = UW_SLOWA.map(t => _T(t));
        const strz = (x, y, kol, sz, cz, dash) => { const X1 = sx(x), Y1 = sy(y), X0 = sx(0), Y0 = sy(0), d = Math.hypot(X1 - X0, Y1 - Y0) || 1, ux = (X1 - X0) / d, uy = (Y1 - Y0) / d;
          svg.appendChild(el('line', { x1: X0, y1: Y0, x2: X1 - ux * 6, y2: Y1 - uy * 6, stroke: kol, 'stroke-width': sz, 'stroke-dasharray': dash || null, 'data-cz': cz }));
          svg.appendChild(el('path', { d: 'M' + X1 + ' ' + Y1 + 'L' + (X1 - ux * 12 - uy * 6) + ' ' + (Y1 - uy * 12 + ux * 6) + 'L' + (X1 - ux * 12 + uy * 6) + ' ' + (Y1 - uy * 12 - ux * 6) + 'Z', fill: kol, 'data-cz': cz })); };
        // wynik dla pytającego słowa: średnia wektorów ważona wagami uwagi
        strz(w.ox, w.oy, LK.zloty, 3, 'o', '6 4');
        const ety = [];
        w.X.forEach((v, j) => {
          const pyta = j === w.kto; strz(v[0], v[1], KOL[j], pyta ? 4 : 1.5 + 5 * w.wiersz[j], pyta ? 'q' : 'w');
          const g = el('g', { class: 'zw-ciagnij', tabindex: 0, role: 'button', 'data-fokus': 'uw' + j, 'aria-label': _F('słowo {0}: wektor ({1}, {2}) — przeciągnij albo strzałki', sl[j], pl(v[0]), pl(v[1])) });
          g.appendChild(el('circle', { cx: sx(v[0]), cy: sy(v[1]), r: 9, fill: KOL[j], 'fill-opacity': 0.25, stroke: KOL[j], 'stroke-width': 2, 'data-cz': 'x' }));
          const ust = (x, y) => { st.X = st.X.map(q => q.slice()); st.X[j] = [clamp(Math.round(x * 2) / 2, -3, 3), clamp(Math.round(y * 2) / 2, -3, 3)]; };
          api.przeciagaj(g, (X, Y) => ust(ix(X), iy(Y)));
          api.strzalki(g, (dx, dy) => ust(st.X[j][0] + dx / 2, st.X[j][1] + dy / 2), true);
          svg.appendChild(g);
          const d = Math.hypot(v[0], v[1]) || 1, ux = v[0] / d, uy = v[1] / d, lewo = ux < -0.2;
          ety.push({ x: sx(v[0]) + ux * 14 + (lewo ? -4 : 4), y: sy(v[1]) - uy * 14 + 5, an: lewo ? 'end' : 'start', t: sl[j] + (pyta ? ' (Q)' : ' ' + pl(w.wiersz[j], 2)), kol: KOL[j], gora: sy(v[1]) - 14, dy: uy < 0 ? 14 : -14, a: { 'data-cz': pyta ? 'q' : 'w' } });
        });
        // legenda złotej strzałki w lewym dolnym rogu (napis przy strzałce wchodził na inne strzałki)
        svg.appendChild(el('line', { x1: PX + 8, x2: PX + 30, y1: T + P - 12, y2: T + P - 12, stroke: LK.zloty, 'stroke-width': 3, 'stroke-dasharray': '6 4', 'data-cz': 'o' }));
        et(svg, PX + 36, T + P - 7, _F('nowy „{0}” = ({1}; {2})', w.slowo, pl(w.ox, 2), pl(w.oy, 2)), LK.zlotyCiemny, { 'data-cz': 'o' });
        ulozEt(svg, ety, PX + 2, PX + P - 2);
        // mapa ciepła wag: wiersz = kto pyta, kolumna = na kogo patrzy
        txt(svg, HX + 2 * cs, HY - 30, _T('wagi uwagi'), { 'text-anchor': 'middle', 'data-cz': 'w' });
        sl.forEach((t, j) => {
          txt(svg, HX + j * cs + cs / 2, HY - 8, mob ? t.slice(0, 4) + '.' : t, { 'text-anchor': 'middle', fill: KOL[j] });
          txt(svg, HX - 6, HY + j * cs + cs / 2 + 4, mob ? t.slice(0, 4) + '.' : t, { 'text-anchor': 'end', fill: KOL[j] });
        });
        w.Wg.forEach((r, a) => r.forEach((v, b) => {
          svg.appendChild(el('rect', { x: HX + b * cs + 0.5, y: HY + a * cs + 0.5, width: cs - 1, height: cs - 1, fill: LK.a('niebieski', 0.05 + 0.85 * v), stroke: K.paper, 'data-cz': 'w' }));
          svg.appendChild(el('text', { x: HX + b * cs + cs / 2, y: HY + a * cs + cs / 2 + 4, 'text-anchor': 'middle', 'font-size': Math.max(10, cs * 0.24), fill: v > 0.5 ? K.paper : K.ink, 'pointer-events': 'none', 'data-cz': 'w' }, pl(v, 2)));
        }));
        svg.appendChild(el('rect', { x: HX, y: HY + w.kto * cs, width: 4 * cs, height: cs, fill: 'none', stroke: LK.zloty, 'stroke-width': 3, 'data-cz': 'q' }));
        txt(svg, HX + 2 * cs, HY + 4 * cs + 18, _T('wiersz = kto pyta, kolumna = na kogo patrzy'), { 'text-anchor': 'middle' });
        txt(svg, HX + 2 * cs, HY + 4 * cs + 34, _T('każdy wiersz sumuje się do 1'), { 'text-anchor': 'middle' });
      },
    },
  }, {
    takze: ['metoda-ml-multiheadattention', 'pojecie-transformer', 'pojecie-uwaga-seq2seq'],
    zajawka: 'cztery słowa i ich wektory: podobieństwo Q·Kᵀ, softmax na wagi, nowy wektor jako średnia V; po co dzielić przez √d_k',
    lead: 'W zdaniu „kucharz kroi chleb nożem” słowo „kroi” chce wiedzieć, kto kroi, co i czym. Uwaga (attention) pozwala mu „popatrzeć” na inne słowa. Najpierw sprawdza, które słowa są do niego podobne, a potem bierze z nich najwięcej informacji.',
    przewidz: { pytanie: 'Wektory mają teraz d_k = 64 liczby, a dzielenie przez √d_k jest wyłączone. Co stanie się z wagami słowa „kroi”?', opcje: ['rozłożą się równo po 0,25', 'prawie cała waga trafi do jednego słowa', 'nic się nie zmieni'], poprawna: 1,
      ustaw: { X: [[2, 0.5], [0.5, 2], [-1.5, 1], [1, 1.5]], dk: 64, dziel: 0, kto: 1 },
      wyjasnienie: 'Największa waga to {{maks|2}} (słowo „{{cel_slowo}}”). Przy 64 liczbach iloczyny skalarne są ogromne: {{wyniki_txt}}. Softmax z tak dużych liczb daje prawie 0 albo 1. Z dzieleniem przez √d_k największa waga byłaby {{maks_inne|2}}.' },
    obraz_tytul: 'przeciągaj wektory, zmień słowo, d_k i dzielenie przez √d_k',
    obraz_opis: 'Płaszczyzna z czterema strzałkami słów i złotą strzałką nowego wektora, obok mapa ciepła wag uwagi 4 na 4',
    podpis: 'Z lewej wektory słów: im grubsza strzałka, tym większą wagę dostaje od słowa, które pyta (Q). <b class="k-zloty">Złota przerywana strzałka</b> to nowy wektor pytającego słowa: średnia wszystkich wektorów ważona wagami. Z prawej mapa ciepła: ciemniej = większa waga. Złota ramka = wiersz pytającego słowa.',
    kontrolki: [
      { param: 'kto', typ: 'przelacznik', etykieta: 'kto pyta (Q)', opcje: [['kucharz', 0], ['kroi', 1], ['chleb', 2], ['nożem', 3]], wartosc: 1 },
      { param: 'dk', typ: 'suwak', wartosci: [2, 4, 8, 16, 32, 64], wartosc: 2, etykieta: 'd_k (liczb w wektorze)' },
      { param: 'dziel', typ: 'pole', etykieta: 'dziel przez √d_k', wartosc: 1 },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ wróć do początku' },
    ],
    liczby: [
      { et: 'wagi słowa „{{slowo}}”', w: '<span class="zw-male">{{wiersz_txt}}</span>', pod: 'softmax z wyników; suma = 1', cz: 'w' },
      { et: 'wyniki Q·Kᵀ{{dziel_tekst}}', w: '<span class="zw-male">{{wyniki_txt}}</span>', pod: 'przed softmaxem', cz: 's' },
      { et: 'największa waga', w: '{{maks|2}}', pod: 'na słowo „{{cel_slowo}}”', cz: 'w' },
      { et: 'nowy wektor', w: '({{ox|2}}; {{oy|2}})', pod: 'średnia wektorów V ważona wagami', cz: 'o' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'maks', od: 0.95 }, kolor: 'bad', tekst: '<b>Softmax jest nasycony:</b> słowo „{{slowo}}” patrzy prawie tylko na „{{cel_slowo}}” (waga {{maks|2}}). Pozostałe wagi są bliskie 0, więc model prawie nie może się ich nauczyć — gradient przez nie prawie znika.' },
        { gdy: { w: 'maks', od: 0.5 }, kolor: 'good', tekst: '<b>Uwaga jest skupiona, ale nie ślepa:</b> „{{slowo}}” patrzy głównie na „{{cel_slowo}}” ({{maks|2}}), a reszta wag też coś znaczy. Tak zwykle wygląda dobrze działająca uwaga.' },
        { kolor: 'mid', tekst: '<b>Uwaga jest rozłożona:</b> największa waga to tylko {{maks|2}}. Nowy wektor słowa „{{slowo}}” to mieszanka kilku słów prawie po równo.' },
      ],
      akapity: [
        '<b>Podobieństwo.</b> Słowo, które pyta (Q), mnoży swój wektor przez wektor każdego słowa (K): iloczyn skalarny. Duży wynik = strzałki wskazują w podobną stronę i są długie. Wyniki dla „{{slowo}}”: {{wyniki_txt}}.',
        '<b>Softmax.</b> Zamienia wyniki na wagi od 0 do 1, które sumują się do 1. Większy wynik daje większą wagę, a różnice rosną wykładniczo. Wagi: {{wiersz_txt}}.',
        '<b>Nowy wektor.</b> Każde słowo dostaje nowy wektor: średnią wektorów V ważoną wagami. Dla „{{slowo}}” to ({{ox|2}}; {{oy|2}}) — złota strzałka. Tak słowo „zabiera” znaczenie od słów, na które patrzy.',
        '<b>Po co √d_k.</b> Udajemy dłuższe wektory: te same 2 liczby powtarzamy {{powt}} razy, więc d_k = {{dk}}. Iloczyny rosną razem z d_k, a softmax z dużych liczb robi się prawie 0/1. Dzielenie przez √d_k = {{sqrt_dk|2}} zmniejsza wyniki i wagi zostają łagodniejsze.',
      ],
    },
    biblioteka: {
      intro: 'W NumPy cała uwaga to trzy linijki: iloczyn macierzy, <code>softmax</code> ze SciPy i znowu iloczyn. Liczymy od razu wagi dla wszystkich słów:',
      kod: R`import numpy as np
from scipy.special import softmax

# 4 słowa, każde to wektor z 2 liczb
X = np.array({{X_txt}})  #@x
d_k = {{dk}}  #@dk
Q = K = V = np.tile(X, d_k // 2)  # każde słowo: d_k liczb  #@q
wyniki = Q @ K.T  # podobieństwo każdej pary słów  #@s
dziel = {{dziel_py}}  #@sk
if dziel:
    wyniki = wyniki / np.sqrt(d_k)  #@sk
wagi = softmax(wyniki, axis=1)  # każdy wiersz sumuje się do 1  #@w
nowe = wagi @ V  # nowe wektory słów  #@o
for wiersz in wagi:
    print(" ".join(f"{a:.2f}" for a in wiersz))  #@w
#> {{macierz_py}}
print(f"{nowe[{{kto}}, 0]:.2f} {nowe[{{kto}}, 1]:.2f}")  #@o
#> {{ox|2}} {{oy|2}}`,
      opis: 'W prawdziwym Transformerze Q, K i V to trzy RÓŻNE rzuty tych samych słów: <code>Q = X @ W_Q</code>, <code>K = X @ W_K</code>, <code>V = X @ W_V</code>, a macierze W sieć ustala podczas uczenia. Dzięki temu słowo nie musi patrzeć głównie na siebie. W Keras robi to warstwa <code>layers.MultiHeadAttention(num_heads=2, key_dim=64)</code>, w PyTorch <code>torch.nn.functional.scaled_dot_product_attention(Q, K, V)</code> — obie dzielą przez √d_k same.',
    },
    wzor: {
      intro: 'Uwaga w jednej linijce (scaled dot-product attention):',
      tex: [R`\mathrm{Attention}(Q, K, V) = \cz{w}{\mathrm{softmax}\!\left(\frac{\cz{s}{\cz{q}{Q}\,K^{\top}}}{\cz{sk}{\sqrt{d_k}}}\right)}\cz{o}{\,V}`,
        R`\cz{w}{a_j} = \frac{e^{\cz{s}{s_j}}}{\sum_{m} e^{s_m}}, \qquad \cz{s}{s_j} = \frac{\cz{q}{q}\cdot k_j}{\cz{sk}{\sqrt{ {{dk}} }}}, \qquad \cz{o}{\text{nowy}} = \sum_j a_j\, v_j = ({{ox|2}},\ {{oy|2}})`],
      legenda: [['x', 'X', 'wektory słów (grot strzałki)'], ['q', 'Q, q', 'zapytanie: wektor słowa, które pyta (złota ramka)'], ['s', R`QK^{\top}`, 'iloczyny skalarne: podobieństwo par słów'],
        ['sk', R`\sqrt{d_k}`, 'dzielnik, który nie pozwala wynikom urosnąć'], ['w', R`\mathrm{softmax}`, 'wagi uwagi od 0 do 1 (mapa ciepła)'], ['o', 'V', 'wartości: z nich składa się nowy wektor (złota strzałka)'], ['dk', R`d_k`, 'ile liczb ma wektor']],
      python: R`import math

X = {{X_txt}}  #@x
d_k = {{dk}}  #@dk
Q = K = V = [x * (d_k // 2) for x in X]  # lista powtórzona  #@q
q = Q[{{kto}}]  # słowo, które pyta  #@q
dziel = {{dziel_py}}  #@sk
skala = math.sqrt(d_k) if dziel else 1.0  #@sk
wyniki = [sum(a * b for a, b in zip(q, k)) / skala for k in K]  #@s
najwiekszy = max(wyniki)
e = [math.exp(s - najwiekszy) for s in wyniki]  #@w
suma_e = sum(e)
wagi = [a / suma_e for a in e]  #@w
nowy = [sum(a * v[d] for a, v in zip(wagi, V)) for d in range(2)]  #@o
print(" ".join(f"{a:.2f}" for a in wagi))  #@w
#> {{wiersz_py}}
print(f"{nowy[0]:.2f} {nowy[1]:.2f}")  #@o
#> {{ox|2}} {{oy|2}}`,
      po: 'Odejmowanie największego wyniku przed <code>exp</code> nie zmienia wag, a chroni przed zbyt dużymi liczbami. Tak samo robi <code>scipy.special.softmax</code>.',
    },
    wynika: {
      strefy: [
        { kolor: 'mid', gdy: { w: 'maks', do: 0.5 }, html: '<b>Wagi rozłożone:</b> słowo bierze po trochu od wszystkich. Tak bywa na początku uczenia, a nowy wektor jest wtedy „rozmyty”.' },
        { kolor: 'good', gdy: { w: 'maks', od: 0.5, do: 0.95 }, html: '<b>Wagi skupione:</b> jedno albo dwa słowa dominują, a reszta wciąż się liczy. Model może się uczyć, na kogo patrzeć.' },
        { kolor: 'bad', gdy: { w: 'maks', od: 0.95 }, html: '<b>Softmax nasycony:</b> prawie cała waga na jednym słowie. Gradient przez pozostałe słowa prawie znika — dlatego Transformer dzieli przez √d_k.' },
      ],
      praktyka: '<b>W praktyce NLP:</b> Transformer ma wiele „głów” uwagi naraz (<code>num_heads</code>), każda z własnymi W_Q, W_K, W_V, zwykle z d_k = 64. W modelach, które piszą tekst (GPT), dochodzi maska: słowo nie może patrzeć na słowa, które są dalej w zdaniu. Wagi uwagi z gotowego modelu zobaczysz przez <code>output_attentions=True</code> w bibliotece transformers.',
    },
    zadania: [
      { tresc: '<b>A.</b> Przy d_k = 2 z dzieleniem przeciągnij wektory tak, żeby słowo „kroi” dało słowu „nożem” wagę ponad 0,5.', warunek: [{ w: 'kto', rowne: 1 }, { w: 'dk', rowne: 2 }, { w: 'dziel', rowne: 1 }, { w: 'cel', od: 0.5 }], stan: '„kroi” → „nożem”: {{wiersz_txt}}', ok: 'Najprościej, gdy wektor „nożem” wskazuje w podobną stronę co „kroi” i jest od niego dłuższy. Wtedy wygrywa nawet z samym „kroi”.', podpowiedz: 'Wyciągnij grot „nożem” daleko w górę, w stronę strzałki „kroi”.' },
      { tresc: '<b>B.</b> Ustaw d_k = 64 bez dzielenia (wagi prawie 0/1). Przeciągnij jeden wektor tak, żeby „kroi” znowu patrzyło na DWA słowa, każde z wagą ponad 0,3.', warunek: [{ w: 'kto', rowne: 1 }, { w: 'dk', rowne: 64 }, { w: 'dziel', rowne: 0 }, { w: 'ile03', od: 2 }], stan: 'wagi „kroi”: {{wiersz_txt}}', ok: 'Przy nasyconym softmaxie wagę dzielą tylko słowa z prawie IDENTYCZNYM wynikiem. Wystarczy mała różnica i znów jedno słowo bierze wszystko.', podpowiedz: 'Postaw grot „nożem” dokładnie na grocie „kroi”.' },
      { tresc: '<b>C.</b> Dwa słowa mają wyniki 0 i ln 3 ≈ 1,0986. Ile wynosi waga drugiego słowa po softmaxie?', odpowiedz: 0.75, tolerancja: 0.002, wyjasnienie: 'e⁰ = 1 i e^(ln 3) = 3. Waga = 3 / (1 + 3) = 0,75.', podpowiedz: 'Softmax: e^s dla każdego słowa, potem podziel przez sumę.' },
    ],
  });
  // ════════════════════ 4. IoU + NMS — 5 ramek z detektora (3 na kota, 2 na kubek), usuwanie podwójnych ramek ════════════════════
  const NM_R = [[18, 12, 58, 52], [24, 18, 64, 56], [10, 16, 48, 58], [68, 26, 90, 58], [70, 30, 93, 60]];
  const NM_P = [0.92, 0.85, 0.7, 0.8, 0.6], NM_KL = ['kot', 'kot', 'kot', 'kubek', 'kubek'];
  const NM_PARY = [[0, 1], [0, 2], [3, 4], [0, 3]], NM_SZ = 100, NM_WY = 70;
  const nmIou = (a, b) => { const szer = Math.min(a[2], b[2]) - Math.max(a[0], b[0]), wys = Math.min(a[3], b[3]) - Math.max(a[1], b[1]);
    const wsp = Math.max(0, szer) * Math.max(0, wys), pa = (a[2] - a[0]) * (a[3] - a[1]), pb = (b[2] - b[0]) * (b[3] - b[1]), suma = pa + pb - wsp;
    return { wsp, pa, pb, suma, iou: wsp / suma, x1: Math.max(a[0], b[0]), y1: Math.max(a[1], b[1]), x2: Math.min(a[2], b[2]), y2: Math.min(a[3], b[3]) }; };
  // NMS jak torchvision.ops.nms: od najpewniejszej; ramka zostaje, jeśli z każdą zostawioną ma IoU ≤ próg
  function nmLicz(Rm, prog) {
    const kolejka = Rm.map((_, i) => i).sort((a, b) => NM_P[b] - NM_P[a]), zost = [], przez = {};
    kolejka.forEach(i => { const kto = zost.find(j => nmIou(Rm[i], Rm[j]).iou > prog); if (kto === undefined) zost.push(i); else przez[i] = kto; });
    return { kolejka, zost, przez };
  }

  dodaj('metoda-ml-nms', 'nms', {
    start: () => ({ R: NM_R.map(r => r.slice()), prog: 0.5, para: 0 }),
    akcje: { reset: st => { st.R = NM_R.map(r => r.slice()); st.prog = 0.5; st.para = 0; } },
    policz(st) {
      const Rm = st.R.map(r => r.slice()), prog = +st.prog, para = +st.para, [a, b] = NM_PARY[para], I = nmIou(Rm[a], Rm[b]), N = nmLicz(Rm, prog);
      const kl = NM_KL.map(t => _T(t));
      const usun = Object.keys(N.przez).map(Number).sort((x, y) => x - y);
      const kotow = N.zost.filter(i => NM_KL[i] === 'kot').length, kubkow = N.zost.filter(i => NM_KL[i] === 'kubek').length;
      return { Rm, prog, para, a, b, ...I, iou: I.iou, zost: N.zost, n_zost: N.zost.length, przez: N.przez, usun, n_usun: usun.length, kotow, kubkow,
        zost_txt: lista(N.zost), kolejka_txt: lista(N.kolejka), zost_opis: N.zost.map(i => '#' + i + ' ' + kl[i]).join(', '),
        usun_opis: usun.length ? usun.map(i => _F('#{0} (IoU z #{1} = {2})', i, N.przez[i], pl(nmIou(Rm[i], Rm[N.przez[i]]).iou, 3))).join(', ') : '—',
        jedna_na_obiekt: kotow === 1 && kubkow === 1 ? 1 : 0, b_zostaje: N.zost.indexOf(b) >= 0 ? 1 : 0, zero: I.wsp === 0 ? 1 : 0,
        domyslne: Rm.every((r, i) => r.join() === NM_R[i].join()) ? 1 : 0, dwa_zost: N.zost.indexOf(2) >= 0 ? 1 : 0,
        ramki_txt: listaWierszy(Rm), wyniki_txt: lista(NM_P.map(v => py(v))), prog_py: py(prog) };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560, L = 10, Rr = W - 10, sk = (Rr - L) / NM_SZ, T = 26, B = T + NM_WY * sk, H = B + (mob ? 44 : 26); api.rozmiar(W, H);
        const sx = x => L + x * sk, sy = y => T + y * sk;
        txt(svg, L, T - 10, _T(mob ? 'zdjęcie 100×70 — przeciągaj ramki' : 'zdjęcie 100×70: przeciągaj ramkę za środek, róg zmienia rozmiar'));
        svg.appendChild(el('rect', { x: L, y: T, width: Rr - L, height: B - T, fill: LK.a('szary', 0.06), stroke: K.line }));
        // obrazki w tle: kot (głowa z uszami) i kubek
        const sz = { fill: 'none', stroke: K.muted, 'stroke-width': 2, opacity: 0.6 };
        svg.appendChild(el('circle', Object.assign({ cx: sx(36), cy: sy(38), r: 14 * sk }, sz)));
        svg.appendChild(el('path', Object.assign({ d: 'M' + sx(25) + ' ' + sy(30) + 'L' + sx(26) + ' ' + sy(18) + 'L' + sx(33) + ' ' + sy(25) + 'M' + sx(39) + ' ' + sy(25) + 'L' + sx(46) + ' ' + sy(18) + 'L' + sx(47) + ' ' + sy(30) }, sz)));
        svg.appendChild(el('rect', Object.assign({ x: sx(72), y: sy(32), width: 15 * sk, height: 24 * sk, rx: 3 }, sz)));
        svg.appendChild(el('path', Object.assign({ d: 'M' + sx(87) + ' ' + sy(37) + 'q' + 6 * sk + ' 0 ' + 6 * sk + ' ' + 6 * sk + 'q0 ' + 6 * sk + ' ' + (-6 * sk) + ' ' + 6 * sk }, sz)));
        // para do IoU: suma (obie ramki) i część wspólna (złota)
        [w.a, w.b].forEach(i => { const r = w.Rm[i]; svg.appendChild(el('rect', { x: sx(r[0]), y: sy(r[1]), width: (r[2] - r[0]) * sk, height: (r[3] - r[1]) * sk, fill: LK.a('niebieski', 0.08), stroke: 'none', 'data-cz': 'suma' })); });
        if (w.wsp > 0) svg.appendChild(el('rect', { x: sx(w.x1), y: sy(w.y1), width: (w.x2 - w.x1) * sk, height: (w.y2 - w.y1) * sk, fill: LK.a('zloty', 0.45), stroke: LK.zloty, 'stroke-width': 1.5, 'data-cz': 'wsp' }));
        // ramki: zostawione (pełna linia), usunięte przez NMS (przerywana, szara)
        const kl = NM_KL.map(t => _T(t)), etZ = [], etU = [];
        w.Rm.forEach((r, i) => {
          const zost = w.zost.indexOf(i) >= 0, kol = zost ? (NM_KL[i] === 'kot' ? K.blue : LK.pomaranczowy) : K.muted, wPar = i === w.a || i === w.b;
          const g = el('g', { class: 'zw-ciagnij', tabindex: 0, role: 'button', 'data-fokus': 'nm' + i, 'aria-label': _F('ramka {0} ({1}): przeciągnij albo strzałki', i, kl[i]) });
          // widoczna ramka leży pod napisami; w grupie do przeciągania tylko przezroczysty prostokąt (silnik przenosi grupy na wierzch)
          svg.appendChild(el('rect', { x: sx(r[0]), y: sy(r[1]), width: (r[2] - r[0]) * sk, height: (r[3] - r[1]) * sk, fill: 'none', stroke: kol, 'stroke-width': zost ? 3 : 2, 'stroke-dasharray': zost ? null : '6 4', 'data-cz': zost ? 'zost' : 'usun' }));
          g.appendChild(el('rect', { x: sx(r[0]), y: sy(r[1]), width: (r[2] - r[0]) * sk, height: (r[3] - r[1]) * sk, fill: 'transparent', stroke: 'transparent', 'stroke-width': 3 }));
          let chwyt = null; g.addEventListener('pointerdown', () => { chwyt = null; });
          api.przeciagaj(g, (X, Y) => { const q = st.R[i], ux = (X - L) / sk, uy = (Y - T) / sk; if (chwyt === null) chwyt = [ux - q[0], uy - q[1]];
            const sz2 = q[2] - q[0], wy2 = q[3] - q[1], nx = clamp(Math.round(ux - chwyt[0]), 0, NM_SZ - sz2), ny = clamp(Math.round(uy - chwyt[1]), 0, NM_WY - wy2);
            st.R = st.R.map(z => z.slice()); st.R[i] = [nx, ny, nx + sz2, ny + wy2]; });
          api.strzalki(g, (dx, dy) => { const q = st.R[i], sz2 = q[2] - q[0], wy2 = q[3] - q[1], nx = clamp(q[0] + dx, 0, NM_SZ - sz2), ny = clamp(q[1] - dy, 0, NM_WY - wy2);
            st.R = st.R.map(z => z.slice()); st.R[i] = [nx, ny, nx + sz2, ny + wy2]; }, true);
          svg.appendChild(g);
          // róg: zmiana rozmiaru
          const rg = el('g', { class: 'zw-ciagnij', 'data-fokus': 'nmr' + i });
          rg.appendChild(el('rect', { x: sx(r[2]) - 5, y: sy(r[3]) - 5, width: 10, height: 10, fill: kol, stroke: K.paper, 'data-cz': zost ? 'zost' : 'usun' }));
          api.przeciagaj(rg, (X, Y) => { const q = st.R[i]; st.R = st.R.map(z => z.slice()); st.R[i] = [q[0], q[1], clamp(Math.round((X - L) / sk), q[0] + 5, NM_SZ), clamp(Math.round((Y - T) / sk), q[1] + 5, NM_WY)]; });
          svg.appendChild(rg);
          const nad = r[1] > 8, lab = '#' + i + ' ' + kl[i] + ' ' + pl(NM_P[i], 2) + (zost ? '' : ' ✗');
          if (zost) etZ.push({ x: sx(r[0]) + 3, y: nad ? sy(r[1]) - 4 : sy(r[1]) + 14, t: lab, kol, dy: nad ? -13 : 13, a: { 'data-cz': 'zost' } });
          else etU.push({ x: sx(r[2]) - 8, y: sy(r[3]) - 6, an: 'end', t: mob ? '#' + i + ' ✗' : lab, kol: K.muted, tlo: 1, dy: -13, a: { 'data-cz': 'usun', opacity: wPar ? 1 : 0.85 } });
        });
        ulozEt(svg, etZ.concat(etU), L + 2, Rr - 2, w.Rm.map(r => [sx(r[2]) - 7, sy(r[3]) + 6, 14]));
        txt(svg, Rr, mob ? H - 6 : H - 8, 'IoU(#' + w.a + ', #' + w.b + ') = ' + w.wsp + ' / ' + w.suma + ' = ' + pl(w.iou, 3), { 'text-anchor': 'end', fill: LK.zlotyCiemny, 'data-cz': 'iou' });
        txt(svg, L, mob ? B + 16 : H - 8, _F('zostaje {0} z 5 ramek', w.n_zost), { fill: LK.zielony, 'data-cz': 'zost' });
      },
    },
  }, {
    takze: ['metoda-ml-iou', 'pojecie-detekcja-obiektow'],
    zajawka: 'ramki z detektora: IoU = część wspólna / suma pól i NMS, który zostawia jedną ramkę na obiekt (próg iou_threshold)',
    lead: 'Detektor obiektów (np. YOLO) rysuje wokół jednego kota kilka podobnych ramek, każdą z pewnością od 0 do 1. Chcemy jednej ramki na obiekt. NMS zostawia najpewniejszą ramkę i usuwa te, które za bardzo na nią nachodzą. „Za bardzo” mierzy IoU.',
    przewidz: { pytanie: 'Ramki #0 i #1 pokrywają się w około 60% (IoU ≈ 0,59). Przy jakim progu iou_threshold NMS zostawi OBIE?', opcje: ['przy progu 0,5', 'przy progu 0,6', 'przy żadnym'], poprawna: 1,
      ustaw: { R: [[18, 12, 58, 52], [24, 18, 64, 56], [10, 16, 48, 58], [68, 26, 90, 58], [70, 30, 93, 60]], prog: 0.6, para: 0 },
      wyjasnienie: 'IoU(#0, #1) = {{iou|3}}. NMS usuwa ramkę, gdy IoU jest WIĘKSZE niż próg. Przy progu 0,6 ramka #1 zostaje, a przy 0,5 znika. Wyższy próg = więcej ramek zostaje.' },
    obraz_tytul: 'zmieniaj próg i parę ramek; przeciągaj ramki',
    obraz_opis: 'Zdjęcie z kotem i kubkiem, pięć ramek z detektora: pełne zostają po NMS, przerywane są usunięte; złoty prostokąt to część wspólna wybranej pary',
    podpis: '<b class="k-niebieski">Niebieskie</b> ramki to kot, <b class="k-pomaranczowy">pomarańczowe</b> to kubek. Pełna linia = ramka zostaje po NMS, szara przerywana = NMS ją usunął. <b class="k-zloty">Złote pole</b> to część wspólna wybranej pary, a jasnoniebieskie tło to ich suma. Przeciągnij ramkę za środek, a rozmiar zmień kwadracikiem w rogu.',
    kontrolki: [
      { param: 'prog', typ: 'suwak', min: 0.05, max: 0.95, krok: 0.05, wartosc: 0.5, etykieta: 'iou_threshold' },
      { param: 'para', typ: 'przelacznik', etykieta: 'IoU pary', opcje: [['#0 i #1', 0], ['#0 i #2', 1], ['#3 i #4', 2], ['#0 i #3', 3]], wartosc: 0 },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ wróć do początku' },
    ],
    liczby: [
      { et: 'IoU(#{{a}}, #{{b}})', w: '{{iou|3}}', pod: '{{wsp}} / {{suma}} (wspólne / suma pól)', cz: 'iou' },
      { et: 'pola ramek', w: '{{pa}} i {{pb}}', pod: 'część wspólna {{wsp}}', cz: 'wsp' },
      { et: 'zostają po NMS', w: '{{n_zost}} z 5', pod: '{{zost_opis}}', cz: 'zost' },
      { et: 'usunięte', w: '{{n_usun}}', pod: '<span class="zw-male">{{usun_opis}}</span>', cz: 'usun' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'jedna_na_obiekt', rowne: 1 }, kolor: 'good', tekst: '<b>Jedna ramka na obiekt:</b> zostały {{zost_opis}}. Przy progu {{prog}} NMS usunął wszystkie kopie.' },
        { gdy: { lub: [{ w: 'kotow', od: 2 }, { w: 'kubkow', od: 2 }] }, kolor: 'bad', tekst: '<b>Zostały kopie:</b> {{zost_opis}}. Ramki tego samego obiektu nachodzą na siebie mniej niż {{prog}}, więc NMS ich nie usunął.' },
        { kolor: 'mid', tekst: '<b>Zniknął cały obiekt:</b> zostały tylko {{zost_opis}}. Ramki różnych obiektów nachodzą na siebie bardziej niż próg {{prog}}, więc NMS uznał je za kopie.' },
      ],
      akapity: [
        '<b>IoU.</b> Bierzesz pole części wspólnej dwóch ramek i dzielisz przez pole ich sumy (wszystko, co zakrywają razem). Dla #{{a}} i #{{b}}: {{wsp}} / {{suma}} = {{iou|3}}. 1 = ramki identyczne, 0 = nie mają wspólnego pola.',
        '<b>Suma pól.</b> Pola ramek to {{pa}} i {{pb}}. Część wspólna liczyłaby się w nich dwa razy, więc odejmujesz ją raz: {{pa}} + {{pb}} − {{wsp}} = {{suma}}.',
        '<b>NMS krok po kroku.</b> Ustawiasz ramki od najpewniejszej: {{kolejka_txt}}. Bierzesz pierwszą i usuwasz te, które mają z nią IoU większe niż {{prog}}. Potem następną z pozostałych i tak dalej. Usunięte: {{usun_opis}}.',
        '<b>Próg.</b> Niski próg usuwa więcej, nawet ramki dwóch stojących blisko obiektów. Wysoki próg zostawia podwójne ramki. Typowo bierze się 0,45–0,7.',
      ],
    },
    biblioteka: {
      intro: 'W PyTorch NMS to jedna funkcja <code>torchvision.ops.nms</code>. W przeglądarce nie ma torcha, więc tu ten sam algorytm w NumPy — IoU jednej ramki z wieloma naraz:',
      kod: R`import numpy as np

ramki = np.array({{ramki_txt}})  # x1, y1, x2, y2  #@x
wyniki = np.array({{wyniki_txt}})  # pewność detektora
prog = {{prog_py}}  #@prog

def pole(r):
    return (r[..., 2] - r[..., 0]) * (r[..., 3] - r[..., 1])

def iou(a, reszta):  #@iou
    szer = np.minimum(a[2], reszta[:, 2]) - np.maximum(a[0], reszta[:, 0])
    wys = np.minimum(a[3], reszta[:, 3]) - np.maximum(a[1], reszta[:, 1])
    wspolne = np.clip(szer, 0, None) * np.clip(wys, 0, None)  #@wsp
    return wspolne / (pole(a) + pole(reszta) - wspolne)  #@suma iou

kolejka = np.argsort(-wyniki)  # od najpewniejszej  #@kol
zostaja = []
while kolejka.size > 0:
    najlepsza = kolejka[0]  #@zost
    zostaja.append(int(najlepsza))  #@zost
    reszta = kolejka[1:]
    kolejka = reszta[iou(ramki[najlepsza], ramki[reszta]) <= prog]  #@usun prog
print("zostają:", zostaja)  #@zost
#> zostają: {{zost_txt}}
print(f"IoU({{a}}, {{b}}) = {iou(ramki[{{a}}], ramki[[{{b}}]])[0]:.3f}")  #@iou
#> IoU({{a}}, {{b}}) = {{iou|3}}`,
      opis: 'W PyTorch: <code>torchvision.ops.nms(torch.tensor(ramki, dtype=torch.float), torch.tensor(wyniki), iou_threshold={{prog_py}})</code> zwraca numery ramek, które zostają, od najpewniejszej. Funkcja <code>torchvision.ops.box_iou(A, B)</code> daje od razu całą tabelę IoU. Dla kilku klas (kot osobno, kubek osobno) jest <code>batched_nms</code>. W YOLO z Ultralytics ten sam próg to <code>model.predict(zdjecie, iou=0.7)</code>.',
    },
    wzor: {
      intro: 'IoU dwóch ramek (x1, y1) – (x2, y2) i reguła NMS:',
      tex: [R`\cz{iou}{\mathrm{IoU}(A, B)} = \frac{\cz{wsp}{|A \cap B|}}{\cz{suma}{|A \cup B|}} = \frac{\cz{wsp}{|A \cap B|}}{|A| + |B| - |A \cap B|} = \frac{ {{wsp}} }{ {{pa}} + {{pb}} - {{wsp}} } = {{iou|3}}`,
        R`\cz{wsp}{|A \cap B|} = \max(0,\ \min(x_2) - \max(x_1)) \cdot \max(0,\ \min(y_2) - \max(y_1))`,
        R`\cz{usun}{\text{usuń } B}\ \text{ jeśli }\ \mathrm{IoU}(A, B) > \cz{prog}{\text{próg}} = {{prog}}\ \text{ i } A \text{ jest pewniejsza}`],
      legenda: [['x', R`x_1, y_1, x_2, y_2`, 'ramka: lewy górny i prawy dolny róg'], ['wsp', R`|A \cap B|`, 'pole części wspólnej (złote)'], ['suma', R`|A \cup B|`, 'pole sumy: wszystko, co zakrywają razem (jasnoniebieskie)'],
        ['iou', 'IoU', 'od 0 (osobno) do 1 (te same ramki)'], ['prog', 'próg', 'iou_threshold'], ['zost', R`A`, 'ramka, która zostaje (pełna linia)'], ['usun', R`B`, 'ramka usunięta (przerywana)'], ['kol', R`\downarrow`, 'kolejność: od najwyższej pewności']],
      python: R`def iou(a, b):  #@iou
    szer = min(a[2], b[2]) - max(a[0], b[0])  #@wsp
    wys = min(a[3], b[3]) - max(a[1], b[1])  #@wsp
    wspolne = max(0, szer) * max(0, wys)  #@wsp
    pole_a = (a[2] - a[0]) * (a[3] - a[1])
    pole_b = (b[2] - b[0]) * (b[3] - b[1])
    suma = pole_a + pole_b - wspolne  #@suma
    return wspolne / suma  #@iou

ramki = {{ramki_txt}}  #@x
wyniki = {{wyniki_txt}}
prog = {{prog_py}}  #@prog
kolejka = sorted(range(len(ramki)), key=lambda i: -wyniki[i])  #@kol
zostaja = []
for i in kolejka:
    if all(iou(ramki[i], ramki[j]) <= prog for j in zostaja):  #@usun prog
        zostaja.append(i)  #@zost
print(f"IoU({{a}}, {{b}}) = {iou(ramki[{{a}}], ramki[{{b}}]):.3f}")  #@iou
#> IoU({{a}}, {{b}}) = {{iou|3}}
print("zostają:", zostaja)  #@zost
#> zostają: {{zost_txt}}`,
      po: 'Ramka zostaje, gdy z KAŻDĄ już zostawioną ma IoU nie większe niż próg. Usunięte ramki nikogo nie usuwają. To ta sama reguła co w <code>torchvision.ops.nms</code>.',
    },
    wynika: {
      strefy: [
        { kolor: 'bad', gdy: { w: 'prog', do: 0.3 }, html: '<b>Niski próg (poniżej 0,3):</b> NMS usuwa nawet ramki, które tylko trochę na siebie nachodzą. Dwie osoby stojące obok siebie mogą skończyć z jedną ramką.' },
        { kolor: 'good', gdy: { w: 'prog', od: 0.3, do: 0.75 }, html: '<b>Średni próg (0,3–0,7):</b> zwykle kopie tego samego obiektu znikają, a sąsiednie obiekty zostają. Najczęściej bierze się 0,45–0,7. Domyślnie: 0,5 w Faster R-CNN (<code>box_nms_thresh</code>), 0,7 w YOLO z Ultralytics.' },
        { kolor: 'mid', gdy: { w: 'prog', od: 0.75 }, html: '<b>Wysoki próg (od 0,75):</b> NMS usuwa tylko prawie identyczne ramki. Na wyniku widać podwójne ramki wokół jednego obiektu.' },
      ],
      praktyka: '<b>W praktyce detekcji:</b> IoU służy też do oceny modelu: ramka jest trafiona, gdy IoU z prawdziwą ramką ≥ 0,5 (mAP@0.5). Ten sam wzór działa dla masek w segmentacji (piksele wspólne / piksele sumy). Przed NMS odrzuca się ramki z niską pewnością (<code>conf</code> albo <code>box_score_thresh</code>).',
    },
    zadania: [
      { tresc: '<b>A.</b> Na ramkach startowych znajdź NAJWIĘKSZY próg, przy którym zostaje dokładnie jedna ramka na kota i jedna na kubek.', warunek: [{ w: 'domyslne', rowne: 1 }, { w: 'jedna_na_obiekt', rowne: 1 }, { w: 'prog', rowne: 0.5 }], stan: 'próg {{prog}} · zostają: {{zost_opis}}', ok: 'Przy 0,5 wszystkie kopie mają IoU powyżej progu (najmniejsze: #0 i #2 = 0,510). Przy 0,55 wraca już ramka #2.', podpowiedz: 'Przesuwaj próg w górę od 0,3 i patrz, kiedy wraca pierwsza kopia.' },
      { tresc: '<b>B.</b> Przy progu 0,5 wybierz parę „#3 i #4” i przeciągnij ramkę kubka #4 tak, żeby NMS jej NIE usunął, ale żeby dalej nachodziła na ramkę #3.', warunek: [{ w: 'prog', rowne: 0.5 }, { w: 'para', rowne: 2 }, { w: 'b_zostaje', rowne: 1 }, { w: 'zero', rowne: 0 }], stan: 'IoU(#3, #4) = {{iou|3}} · zostają: {{zost_opis}}', ok: 'Ramka przeżywa, gdy jej IoU z każdą zostawioną jest najwyżej 0,5 — nachodzić może, byle nie za bardzo.', podpowiedz: 'Przesuwaj #4 w prawo lub w dół i patrz na IoU.' },
      { tresc: '<b>C.</b> Dwie ramki 10×10 nachodzą na siebie paskiem 5×10. Ile wynosi IoU?', odpowiedz: 0.333, tolerancja: 0.002, wyjasnienie: 'Część wspólna 5 · 10 = 50. Suma pól 100 + 100 − 50 = 150. IoU = 50 / 150 ≈ 0,333 — choć ramki pokrywają się w połowie!', podpowiedz: 'Najpierw część wspólna, potem pole1 + pole2 − wspólne.' },
    ],
  });
})();
