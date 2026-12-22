// ŻYWE WZORY (15.10) — „🔬 Żywy wzór” we wpisie Leksykonu: pełne zrozumienie wzoru krok po kroku.
//   1 Obraz (rysunek + suwaki, liczone na żywo w JS) → 2 Słowa (ocena zmienia się z sytuacją) →
//   3 Biblioteka (kod z AKTUALNYMI liczbami i wynikiem) → 4 Wzór + czysty Python (najechanie na część wzoru
//   podświetla rysunek, liczby i linie kodu) → [kroki dodatkowe] → 5 Co z tego wynika → 6 Zadanie.
//   „▶ Uruchom w Pythonie” wykonuje pokazany kod w Pyodide i porównuje wydruk z tym, co policzył JS.
//
// Dane: rejestr window.ZYWE_WZORY = { id_wpisu: spec } w js/zywe-wzory-rejestr.js (deklaratywny: teksty, suwaki,
// szablony kodu, wzór TeX). Obliczenia i rysunki: MODELE poniżej (policz(st) → w; rysunki[nazwa](svg, st, w, api)).
// Szablony: {{nazwa}}, {{nazwa|2}} (2 miejsca po przecinku), {{nazwa|2|py}} / {{nazwa|2|txt}} (wymuś kropkę / przecinek).
//   W tekstach liczby z przecinkiem i „−”, w kodzie z kropką. Tablica → elementy po przecinku.
// Kod: linia „#> …” = oczekiwany wydruk (zielony, nie wykonuje się); „  #@a b” na końcu linii = części wzoru (podświetlanie).
// TeX: \cz{czesc}{…} = część wzoru (KaTeX \htmlData, trust tylko dla \htmlData).
(function () {
  'use strict';
  // EN (runda 11): napisy silnika przez _T (data/en/ui-zywe-wzory.js → EN_UI.teksty); treść pojęć = nakładka window.EN_ZYWE_WZORY[id]
  // (JEZYK.polacz, tablice po indeksie, null = polskie) nakładana raz w REJ(). Po polsku wszystko bez zmian.
  const EN = !!(typeof window !== 'undefined' && window.JEZYK && window.JEZYK.en), _T = s => EN ? window.JEZYK.T(s) : s;
  const _F = (wzor, ...a) => _T(wzor).replace(/\{(\d)\}/g, (m, i) => a[+i]);   // szablon z {0}, {1}… tłumaczony w całości
  const LK = window.LAB_KOLORY;   // wspólna paleta rysunków Laboratorium (js/lab-kolory.js)
  const NS = 'http://www.w3.org/2000/svg';
  const el = (t, a = {}, tx) => { const e = document.createElementNS(NS, t); for (const k in a) if (a[k] !== undefined && a[k] !== null) e.setAttribute(k, t === 'text' && k === 'fill' ? LK.tekst(a[k]) : a[k]); if (tx !== undefined) e.textContent = tx; return e; };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const K = { brass: LK.zloty, brassD: LK.zlotyCiemny, moss: LK.zielony, rust: LK.czerwony, blue: LK.niebieski, ink: LK.czarny, muted: LK.szary, line: LK.siatka, paper: LK.papier,
    p: [LK.niebieski, LK.pomaranczowy, LK.zielony, LK.fioletowy, LK.zloty, LK.turkusowy, LK.czerwony, LK.szary] };

  // ---------- liczby ----------
  // toFixed jak Python format(): przy DOKŁADNYM remisie (np. 0.125 → 2 miejsca) Python zaokrągla do parzystej, JS w górę
  const fix = (v, d) => {
    if (!(Math.abs(v) < 1e21)) return String(v);
    let s = v.toFixed(d); const pelny = Math.abs(v).toFixed(Math.min(100, d + 40)), ogon = pelny.slice(pelny.length - 40);
    if (/^50*$/.test(ogon)) { const obc = Math.abs(v).toFixed(Math.min(100, d + 40)).slice(0, pelny.length - 40 - (d ? 0 : 1)), ost = +obc.replace('.', '').slice(-1);
      if (ost % 2 === 0) s = (v < 0 ? '-' : '') + (d ? obc : obc.replace(/\.$/, '')); }
    return s;
  };
  // sum() z Pythona 3.12+ (kompensacja Neumaiera) — żeby „czysty Python” dawał co do bitu to samo
  const pysum = a => { let f = 0, c = 0; for (const x of a) { const t = f + x; c += Math.abs(f) >= Math.abs(x) ? (f - t) + x : (x - t) + f; f = t; } return c && isFinite(c) ? f + c : f; };
  const pl = (v, d) => { if (typeof v !== 'number') return String(v); if (!isFinite(v)) return v > 0 ? '∞' : (v < 0 ? '−∞' : '—'); let s = d === undefined ? String(+v.toPrecision(12)) : fix(v, d); if (/^-0[.,]?0*$/.test(s)) s = s.slice(1); s = s.replace('-', '−'); return EN ? s : s.replace('.', ','); };   // EN: kropka dziesiętna
  const py = (v, d) => { if (typeof v !== 'number') return String(v); const s = d === undefined ? String(+v.toPrecision(12)) : fix(v, d); return Object.is(v, -0) && s[0] !== '-' ? '-' + s : s; };
  const sum = a => a.reduce((s, v) => s + v, 0), mean = a => sum(a) / a.length;
  // rozkład t: regularyzowana niepełna funkcja beta (Numerical Recipes) → cdf i kwantyl (bisekcja)
  function lgam(x) { const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5]; let y = x, t = x + 5.5; t -= (x + 0.5) * Math.log(t); let s = 1.000000000190015; for (const ci of c) s += ci / ++y; return -t + Math.log(2.5066282746310005 * s / x); }
  function betacf(a, b, x) { const FP = 1e-300; let qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap; if (Math.abs(d) < FP) d = FP; d = 1 / d; let h = d;
    for (let m = 1; m <= 300; m++) { const m2 = 2 * m; let aa = m * (b - m) * x / ((qam + m2) * (a + m2)); d = 1 + aa * d; if (Math.abs(d) < FP) d = FP; c = 1 + aa / c; if (Math.abs(c) < FP) c = FP; d = 1 / d; h *= d * c;
      aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2)); d = 1 + aa * d; if (Math.abs(d) < FP) d = FP; c = 1 + aa / c; if (Math.abs(c) < FP) c = FP; d = 1 / d; const del = d * c; h *= del; if (Math.abs(del - 1) < 3e-16) break; }
    return h; }
  function ibeta(x, a, b) { if (x <= 0) return 0; if (x >= 1) return 1; const bt = Math.exp(lgam(a + b) - lgam(a) - lgam(b) + a * Math.log(x) + b * Math.log(1 - x)); return x < (a + 1) / (a + b + 2) ? bt * betacf(a, b, x) / a : 1 - bt * betacf(b, a, 1 - x) / b; }
  const tcdf = (t, df) => { if (!isFinite(t)) return t > 0 ? 1 : 0; const p = 0.5 * ibeta(df / (df + t * t), df / 2, 0.5); return t > 0 ? 1 - p : p; };
  const tppf = (q, df) => { let lo = -1e3, hi = 1e3; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (tcdf(m, df) < q) lo = m; else hi = m; } return (lo + hi) / 2; };
  const STAT = { sum, mean, tcdf, tppf, ibeta };

  // ---------- szablony ----------
  function wypelnij(tpl, w, tryb) {
    return String(tpl).replace(/\{\{(\w+)(?:\|(\d+))?(?:\|(py|txt))?\}\}/g, (m, k, d, t) => {
      const v = w[k], tr = t || tryb, dd = d === undefined ? undefined : +d;
      if (v === undefined) { console.warn('zywe-wzory: brak wartości', k); return '?'; }
      const f = x => typeof x === 'number' ? (tr === 'py' ? py(x, dd) : pl(x, dd)) : String(x);
      return Array.isArray(v) ? v.map(f).join(', ') : f(v);
    });
  }
  // warunek: {w, od, do, rowne} albo lista (wszystkie muszą być spełnione); od włącznie, do wyłącznie
  function spelnia(g, w) {
    if (!g) return true;
    return [].concat(g).every(c => { if (c.lub) return c.lub.some(x => spelnia(x, w)); const v = w[c.w]; if (typeof v === 'number' && isNaN(v)) return false;
      if (c.rowne !== undefined) return String(v) === String(c.rowne);
      return (c.od === undefined || v >= c.od) && (c.do === undefined || v < c.do); });
  }
  // kod: linie z tagami części (#@) i liniami wydruku (#>)
  function rozbierzKod(tekst) {
    return tekst.split('\n').map(l => {
      if (/^#> ?/.test(l)) return { t: l.replace(/^#> ?/, ''), wyj: true, cz: '' };
      const m = l.match(/\s+#@([\w ]+)$/);
      return m ? { t: l.slice(0, m.index), cz: m[1].trim(), wyj: false } : { t: l, cz: '', wyj: false };
    });
  }
  const KW = /\b(import|from|as|for|in|def|return|if|else|elif|not|and|or|is|None|True|False|lambda|while|print|range|len|sum|round|zip)\b/g;
  // v90: kolorowanie składni — wspólna funkcja Laboratorium (js/lab-kod.js); bez niej (node/testy) sam tekst
  const koloruj = t => (typeof window !== 'undefined' && window.LAB_KOD ? window.LAB_KOD.koloruj(t) : esc(t));
  const kodHtml = linie => linie.map(l => '<span class="ln' + (l.wyj ? ' o' : '') + '"' + (l.cz ? ' data-cz="' + esc(l.cz) + '"' : '') + '>' + (l.wyj ? esc(l.t) : koloruj(l.t)) + (l.t ? '' : ' ') + '</span>').join('');
  const kodWykonaj = linie => linie.filter(l => !l.wyj).map(l => l.t).join('\n');
  const kodOczekiwane = linie => linie.filter(l => l.wyj).map(l => l.t).join('\n');

  // ---------- KaTeX ----------
  function tex(t, display) {
    if (typeof katex === 'undefined') return '<code>' + esc(t) + '</code>';
    try {
      return katex.renderToString(t, { displayMode: !!display, throwOnError: false, strict: false,
        trust: ctx => ctx.command === '\\htmlData', macros: { '\\cz': '\\htmlData{czesc=#1}{#2}' } });
    } catch (e) { return '<code>' + esc(t) + '</code>'; }
  }

  // ---------- MODELE ----------
  // Każdy model: start(spec) → st; policz(st) → w (same liczby, bez DOM); rysunki{nazwa(svg, st, w, api)};
  // opcjonalnie: zmiana(st, param) po ruchu kontrolki, akcje{nazwa(st)}, dodatek(st, w) → HTML pod rysunkiem.
  const MODELE = {};

  // ===== 1. Wariancja / odchylenie (5 dni dojazdu) =====
  const W_START = [20, 22, 25, 28, 30], DNI = EN ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] : ['pon', 'wt', 'śr', 'czw', 'pt'];
  MODELE.wariancja = {
    start: () => ({ x: W_START.slice(), ddof: 0 }),
    akcje: { reset: st => { st.x = W_START.slice(); } },
    policz(st) {
      const x = st.x, n = x.length, ddof = +st.ddof, sr = mean(x), roz = x.map(v => v - sr), kw = roz.map(d => d * d), ss = sum(kw);
      const war = ss / (n - ddof), std = Math.sqrt(war), war0 = ss / n, war1 = ss / (n - 1);
      const imax = kw.indexOf(Math.max(...kw));
      return { x, n, ddof, sr, roz, kw, ss, war, std, war0, std0: Math.sqrt(war0), war1, std1: Math.sqrt(war1), dziel: n - ddof,
        dziel_kod: ddof ? '(n - 1)' : 'n', dziel_tex: ddof ? 'n-1' : 'n', biblioteka: ddof ? 'pandas' : 'NumPy',
        lo2: sr - 2 * std, hi2: sr + 2 * std, cv: sr ? std / sr : 0, razy_start: war0 / 13.6,
        dzien_max: DNI[imax], kw_max: kw[imax], udzial_max: ss ? kw[imax] / ss : 0, udzial_max_proc: ss ? kw[imax] / ss * 100 : 0,
        roz_max: Math.abs(roz[imax]), kw_ost: kw[n - 1], x_ost: x[n - 1], cv_proc: (sr ? std / sr : 0) * 100 };
    },
    dodatek(st, w) {
      const kol = i => K.p[i];
      const pasek = w.ss > 0 ? w.kw.map((k, i) => '<div style="width:' + (k / w.ss * 100) + '%;background:' + kol(i) + '">' + (k / w.ss > 0.09 ? Math.round(k) : '') + '</div>').join('')
        : '<div style="width:100%;background:#e2d6bd;color:var(--lab-czarny)">' + _T('wszystkie dni równe — suma 0') + '</div>';
      return '<div class="zw-pasek" data-cz="suma" aria-label="' + _T('pola kwadratów jedno za drugim') + '">' + pasek + '</div>'
        + '<p class="zw-pasek-opis">' + _F('Suma pól {0} ÷ {1} = <b>{2}</b> min² (przeciętne pole). Największy kawałek paska ma dzień najdalej od średniej.', pl(w.ss, 1), w.dziel, pl(w.war, 2)) + '</p>'
        + '<div class="zw-tab-wrap"><table class="zw-tab"><tr><th>' + _T('dzień') + '</th><th data-cz="xi">xᵢ (min)</th><th data-cz="roz">xᵢ − x̄</th><th data-cz="kw">(xᵢ − x̄)²</th></tr>'
        + w.x.map((v, i) => '<tr><td><span class="zw-kropka" style="background:' + kol(i) + '"></span>' + DNI[i] + '</td><td data-cz="xi">' + v + '</td><td data-cz="roz">' + (w.roz[i] > 0 ? '+' : '') + pl(w.roz[i], 1) + '</td><td data-cz="kw">' + pl(w.kw[i], 2) + '</td></tr>').join('')
        + '<tr class="zw-suma"><td>' + _T('razem') + '</td><td></td><td data-cz="roz">' + _T('0 (zawsze)') + '</td><td data-cz="suma">' + pl(w.ss, 2) + '</td></tr></table></div>';
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, MIN = 10, MAX = 45, X0 = 26, X1 = W - 18, S = (X1 - X0) / (MAX - MIN), px = v => X0 + (v - MIN) * S;
        const maxBok = Math.max(w.std * S, ...w.x.map(v => Math.abs(v - w.sr) * S));
        const H = Math.max(170, maxBok + 110), Y = H - 58;
        api.rozmiar(W, H);
        svg.appendChild(el('line', { x1: X0 - 8, x2: X1 + 8, y1: Y, y2: Y, stroke: K.muted }));
        const co = W < 520 ? 10 : 5;
        for (let t = MIN; t <= MAX; t += co) { svg.appendChild(el('line', { x1: px(t), x2: px(t), y1: Y, y2: Y + 5, stroke: K.muted })); svg.appendChild(el('text', { x: px(t), y: Y + 46, 'text-anchor': 'middle', class: 'zw-tick' }, t)); }
        svg.appendChild(el('text', { x: X1 + 6, y: Y - 6, 'text-anchor': 'end', class: 'zw-tick' }, 'min'));
        w.x.forEach((v, i) => { const bok = Math.abs(v - w.sr) * S; svg.appendChild(el('rect', { x: Math.min(px(v), px(w.sr)), y: Y - bok, width: bok, height: bok, fill: K.p[i], 'fill-opacity': 0.16, stroke: K.p[i], 'stroke-width': 1.5, 'data-cz': 'kw' })); });
        const b = w.std * S;
        svg.appendChild(el('rect', { x: px(w.sr) - b / 2, y: Y - b, width: b, height: b, fill: 'none', stroke: K.ink, 'stroke-width': 2, 'stroke-dasharray': '7 5', 'data-cz': 'n pierw' }));
        const lewo = px(w.sr) + b / 2 + 6 + 90 > W;
        if (b > 0) svg.appendChild(el('text', { x: lewo ? px(w.sr) - b / 2 - 6 : px(w.sr) + b / 2 + 6, y: Y - b + 14, 'text-anchor': lewo ? 'end' : 'start', class: 'zw-et', fill: K.ink, 'data-cz': 'pierw' }, _T('bok σ =') + ' ' + pl(w.std, 2)));
        const gora = Y - Math.max(maxBok, 40) - 14;
        svg.appendChild(el('line', { x1: px(w.sr), x2: px(w.sr), y1: Y + 4, y2: gora, stroke: K.brassD, 'stroke-width': 2.5, 'data-cz': 'sr' }));
        svg.appendChild(el('text', { x: px(w.sr), y: gora - 6, 'text-anchor': 'middle', class: 'zw-et', fill: K.brassD, 'data-cz': 'sr' }, _T('średnia =') + ' ' + pl(w.sr, 1)));
        w.x.forEach((v, i) => svg.appendChild(el('line', { x1: px(w.sr), x2: px(v), y1: Y, y2: Y, stroke: K.p[i], 'stroke-width': 2.5, 'stroke-dasharray': '5 4', 'data-cz': 'roz' })));
        // etykiety wartości pod kropkami: blisko siebie → niższy rząd
        const kol = w.x.map((v, i) => i).sort((a, c) => w.x[a] - w.x[c]); const rzad = []; let ost = [-1e9, -1e9];
        kol.forEach(i => { const xx = px(w.x[i]); const r = xx - ost[0] >= 24 ? 0 : (xx - ost[1] >= 24 ? 1 : 0); rzad[i] = r; ost[r] = xx; });
        w.x.forEach((v, i) => {
          const g = el('g', { tabindex: 0, role: 'slider', 'aria-label': DNI[i] + ': ' + v + ' min', 'aria-valuemin': MIN, 'aria-valuemax': MAX, 'aria-valuenow': v, 'data-fokus': 'p' + i, class: 'zw-ciagnij' });
          g.appendChild(el('circle', { cx: px(v), cy: Y, r: 10, fill: K.p[i], stroke: K.paper, 'stroke-width': 3, 'data-cz': 'xi' }));
          g.appendChild(el('text', { x: px(v), y: rzad[i] ? Y + 33 : Y + 22, 'text-anchor': 'middle', class: 'zw-et', fill: K.p[i], 'data-cz': 'xi' }, v));
          api.przeciagaj(g, (sx) => { st.x[i] = Math.round(Math.max(MIN, Math.min(MAX, MIN + (sx - X0) / S))); });
          api.strzalki(g, d => { st.x[i] = Math.max(MIN, Math.min(MAX, st.x[i] + d)); });
          svg.appendChild(g);
        });
      },
    },
  };

  // ===== 2. Przedziały ufności w regresji (8 mieszkań) =====
  const R_START = [[30, 148], [38, 147], [45, 192], [52, 200], [60, 246], [68, 248], [75, 285], [85, 303]];
  function ols(P) {
    const n = P.length, xb = mean(P.map(p => p[0])), yb = mean(P.map(p => p[1]));
    let sxx = 0, sxy = 0; P.forEach(p => { sxx += (p[0] - xb) ** 2; sxy += (p[0] - xb) * (p[1] - yb); });
    const b1 = sxx ? sxy / sxx : 0, b0 = yb - b1 * xb; let sse = 0; P.forEach(p => { sse += (p[1] - (b0 + b1 * p[0])) ** 2; });
    const df = n - 2, s = df > 0 ? Math.sqrt(sse / df) : 0, t = df > 0 ? tppf(0.975, df) : 0, se = sxx ? s / Math.sqrt(sxx) : 0;
    const polM = x => t * s * Math.sqrt(1 / n + (x - xb) ** 2 / sxx), polO = x => t * s * Math.sqrt(1 + 1 / n + (x - xb) ** 2 / sxx);
    return { n, xb, yb, sxx, sxy, b0, b1, sse, df, s, t, se, polM, polO };
  }
  function odwr3(A) {
    const [a, b, c] = A[0], [d, e, f] = A[1], [g, h, k] = A[2], det = a * (e * k - f * h) - b * (d * k - f * g) + c * (d * h - e * g);
    return [[(e * k - f * h) / det, (c * h - b * k) / det, (b * f - c * e) / det], [(f * g - d * k) / det, (a * k - c * g) / det, (c * d - a * f) / det], [(d * h - e * g) / det, (b * g - a * h) / det, (a * e - b * d) / det]];
  }
  const MET = R_START.map(p => p[0]), CENA = R_START.map(p => p[1]);
  const sdP = a => { const m = mean(a); return Math.sqrt(sum(a.map(v => (v - m) ** 2)) / (a.length - 1)); };
  const SZUM = (() => {   // stały „szum” pokoi: ziarno 2026, wyśrodkowany, prostopadły do metrażu, odchylenie 1
    let z = 2026; const los = () => { z = (z * 1103515245 + 12345) % 2147483648; return z / 2147483648; };
    const zm = MET.map(v => (v - mean(MET)) / sdP(MET)); let e = MET.map(() => los() - 0.5); const me = mean(e); e = e.map(v => v - me);
    const rz = sum(e.map((v, i) => v * zm[i])) / sum(zm.map(v => v * v)); e = e.map((v, i) => v - rz * zm[i]); const s = sdP(e); return e.map(v => v / s);
  })();
  function wiele(r) {
    const zm = MET.map(v => (v - mean(MET)) / sdP(MET)), P = zm.map((v, i) => Math.round((2.75 + r * v + Math.sqrt(Math.max(0, 1 - r * r)) * SZUM[i]) * 100) / 100);
    const X = MET.map((m, i) => [1, m, P[i]]), N = 8;
    const XtX = [0, 1, 2].map(i => [0, 1, 2].map(j => sum(X.map(w => w[i] * w[j])))), Xty = [0, 1, 2].map(i => sum(X.map((w, n) => w[i] * CENA[n])));
    const inv = odwr3(XtX), b = inv.map(w => sum(w.map((v, j) => v * Xty[j])));
    const sse = sum(X.map((w, n) => (CENA[n] - (b[0] + b[1] * w[1] + b[2] * w[2])) ** 2)), s2 = sse / (N - 3), se = [0, 1, 2].map(j => Math.sqrt(s2 * inv[j][j]));
    const T5 = tppf(0.975, 5), T6 = tppf(0.975, 6), ci = [0, 1, 2].map(j => [b[j] - T5 * se[j], b[j] + T5 * se[j]]);
    const m1 = ols(R_START), ci1 = [m1.b1 - T6 * m1.se, m1.b1 + T6 * m1.se];
    const mp = mean(P), rr = sum(MET.map((v, i) => (v - mean(MET)) * (P[i] - mp))) / Math.sqrt(sum(MET.map(v => (v - mean(MET)) ** 2)) * sum(P.map(v => (v - mp) ** 2)));
    return { P, b, se, ci, b1: m1.b1, se1: m1.se, ci1, r: rr, vif: 1 / (1 - rr * rr), sdM: sdP(MET), sdP: sdP(P), T5, T6 };
  }
  MODELE.przedzialy = {
    start: () => ({ P: R_START.map(p => p.slice()), x0: 60, wach: 1, pas1: 1, pas2: 1, r: 0.5, los: 11 }),
    akcje: {
      reset: st => { st.P = R_START.map(p => p.slice()); st.los = 11; },
      dodaj: st => { const los = () => { st.los = (st.los * 1103515245 + 12345) % 2147483648; return st.los / 2147483648; };
        const x = Math.round(25 + los() * 70), szum = (los() + los() + los() - 1.5) * 24; st.P.push([x, Math.round(Math.max(50, Math.min(400, 40 + 3.2 * x + szum)))]); },
      usun: st => { if (st.P.length > 3) st.P.pop(); },
    },
    policz(st) {
      const PP = st.P, pn = PP.length, pxs = pysum(PP.map(p => p[0])) / pn, pys = pysum(PP.map(p => p[1])) / pn;
      const psxx = pysum(PP.map(p => (p[0] - pxs) ** 2)), psxy = pysum(PP.map(p => (p[0] - pxs) * (p[1] - pys))), pb1 = psxy / psxx, pb0 = pys - pb1 * pxs;
      const psse = pysum(PP.map(p => (p[1] - (pb0 + pb1 * p[0])) ** 2)), ps = Math.pow(psse / (pn - 2), 0.5), pse = ps / Math.pow(psxx, 0.5), pt = pn > 2 ? tppf(0.975, pn - 2) : 0;
      const m = ols(st.P), x0 = +st.x0, yh = m.b0 + m.b1 * x0, lo = m.b1 - m.t * m.se, hi = m.b1 + m.t * m.se;
      const W2 = wiele(+st.r), f = v => v.toFixed(2);
      const wiersz = (n, j) => n.padEnd(7) + ' ' + f(W2.ci[j][0]).padStart(8) + ' ' + f(W2.ci[j][1]).padStart(8);
      const szS = W2.T6 * W2.se1 * W2.sdM, szW = W2.T5 * W2.se[1] * W2.sdM;
      return { ...m, polM: undefined, polO: undefined, x0, yh, lo, hi, pol: m.t * m.se, mlo: yh - m.polM(x0), mhi: yh + m.polM(x0), olo: yh - m.polO(x0), ohi: yh + m.polO(x0),
        mpol: m.polM(x0), opol: m.polO(x0), s_py: ps, se_py: pse, t_py: pt, lo_py: pb1 - pt * pse, hi_py: pb1 + pt * pse, szer_proc: m.b1 ? m.t * m.se / Math.abs(m.b1) * 100 : 0,
        wiele_ocena: W2.vif > 10 ? '⚠ <b>VIF &gt; 10</b>: ' + _T('cechy mówią prawie to samo, współczynniki są niewiarygodne') + ((W2.ci[1][0] <= 0 && W2.ci[1][1] >= 0) || (W2.ci[2][0] <= 0 && W2.ci[2][1] >= 0) ? ' (' + _T((W2.ci[1][0] <= 0 && W2.ci[1][1] >= 0) && (W2.ci[2][0] <= 0 && W2.ci[2][1] >= 0) ? 'przedział obu cech obejmuje 0' : (W2.ci[1][0] <= 0 && W2.ci[1][1] >= 0) ? 'przedział metrażu obejmuje 0' : 'przedział pokoi obejmuje 0') + ')' : '') + '.'
          : W2.vif > 5 ? '• <b>VIF 5–10</b>: ' + _T('wąsy wyraźnie puchną — ostrożnie z czytaniem współczynników.') : '✓ <b>VIF &lt; 5</b>: ' + _T('każda cecha wnosi coś swojego, przedziały prawie jak przy samym metrażu.'), pol_sr: m.df > 0 ? m.polM(m.xb) : 0, pol_20: m.df > 0 ? m.polM(20) : 0, pol_100: m.df > 0 ? m.polM(100) : 0,
        metraz: st.P.map(p => p[0]), cena: st.P.map(p => p[1]), obejmuje0: lo <= 0 && hi >= 0 ? 1 : 0, szer_wzgl: m.b1 ? m.t * m.se / Math.abs(m.b1) : 0,
        x_min: Math.min(...st.P.map(p => p[0])), x_max: Math.max(...st.P.map(p => p[0])), poza: x0 < Math.min(...st.P.map(p => p[0])) || x0 > Math.max(...st.P.map(p => p[0])) ? 1 : 0,
        _f: m, _w: W2, r_suwak: +st.r, pokoje: W2.P.map(v => v.toFixed(2)), wr: W2.r, vif: W2.vif, pvif: Math.sqrt(W2.vif), szS, szW, razy_wiele: szW / szS,
        ci_const: wiersz('const', 0), ci_metraz: wiersz(EN ? 'area' : 'metraz', 1), ci_pokoje: wiersz(EN ? 'rooms' : 'pokoje', 2),
        zeroM: W2.ci[1][0] <= 0 && W2.ci[1][1] >= 0 ? 1 : 0, zeroP: W2.ci[2][0] <= 0 && W2.ci[2][1] >= 0 ? 1 : 0 };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const m = w._f, W = api.W, mob = W < 520, XMIN = 20, XMAX = 100, YMIN = 50, YMAX = 400, L = mob ? 40 : 52, R = W - 14, T = 14, H = mob ? 330 : 400, B = H - 50;
        api.rozmiar(W, H);
        const sx = v => L + (v - XMIN) / (XMAX - XMIN) * (R - L), sy = v => B - (v - YMIN) / (YMAX - YMIN) * (B - T);
        const ix = p => XMIN + (p - L) / (R - L) * (XMAX - XMIN), iy = p => YMIN + (B - p) / (B - T) * (YMAX - YMIN);
        for (let v = 100; v < YMAX; v += 50) { svg.appendChild(el('line', { x1: L, x2: R, y1: sy(v), y2: sy(v), stroke: K.line })); svg.appendChild(el('text', { x: L - 6, y: sy(v) + 4, 'text-anchor': 'end', class: 'zw-tick' }, v)); }
        for (let v = XMIN; v <= XMAX; v += mob ? 20 : 10) svg.appendChild(el('text', { x: sx(v), y: B + 18, 'text-anchor': 'middle', class: 'zw-tick' }, v));
        svg.appendChild(el('line', { x1: L, x2: R, y1: B, y2: B, stroke: K.muted })); svg.appendChild(el('line', { x1: L, x2: L, y1: T, y2: B, stroke: K.muted }));
        svg.appendChild(el('text', { x: R, y: B + 44, 'text-anchor': 'end', class: 'zw-tick' }, _T('metraż (m²)')));
        svg.appendChild(el('text', { x: L + 6, y: T + 12, class: 'zw-tick' }, _T('cena (tys. zł)')));
        const cid = 'zwclip' + Math.random().toString(36).slice(2, 8), clip = el('clipPath', { id: cid }); clip.appendChild(el('rect', { x: L, y: T, width: R - L, height: B - T })); svg.appendChild(clip);
        const g = el('g', { 'clip-path': 'url(#' + cid + ')' }); svg.appendChild(g);
        if (m.df > 0) {
          const xs = []; for (let v = XMIN; v <= XMAX; v += 1) xs.push(v);
          const pas = (f, kol, cz) => g.appendChild(el('polygon', { points: xs.map(v => sx(v) + ',' + sy(m.b0 + m.b1 * v + f(v))).concat(xs.slice().reverse().map(v => sx(v) + ',' + sy(m.b0 + m.b1 * v - f(v)))).join(' '), fill: kol, 'data-cz': cz }));
          if (+st.pas2) pas(m.polO, LK.a('niebieski', .22), 'pas2');
          if (+st.pas1) pas(m.polM, LK.a('zloty', .5), 'se pas1');
          if (+st.wach) {   // „inne możliwe próbki”: te same metraże, pomyłki wylosowane od nowa (stałe ziarno)
            let z = 7; const los = () => { z = (z * 1103515245 + 12345) % 2147483648; return z / 2147483648; };
            const reszty = st.P.map(p => p[1] - (m.b0 + m.b1 * p[0]));
            for (let k = 0; k < 40; k++) { const nw = ols(st.P.map(p => [p[0], m.b0 + m.b1 * p[0] + reszty[Math.floor(los() * reszty.length)] * Math.sqrt(st.P.length / Math.max(1, m.df))]));
              g.appendChild(el('line', { x1: sx(XMIN), x2: sx(XMAX), y1: sy(nw.b0 + nw.b1 * XMIN), y2: sy(nw.b0 + nw.b1 * XMAX), stroke: LK.a('zlotyCiemny', .25), 'stroke-width': 1.2, 'data-cz': 'se' })); }
          }
        }
        st.P.forEach(p => g.appendChild(el('line', { x1: sx(p[0]), x2: sx(p[0]), y1: sy(p[1]), y2: sy(m.b0 + m.b1 * p[0]), stroke: K.rust, 'stroke-width': 2, 'data-cz': 's' })));
        g.appendChild(el('line', { x1: sx(XMIN), x2: sx(XMAX), y1: sy(m.b0 + m.b1 * XMIN), y2: sy(m.b0 + m.b1 * XMAX), stroke: K.ink, 'stroke-width': 2.5, 'data-cz': 'b1' }));
        const yh = w.yh; g.appendChild(el('line', { x1: sx(w.x0), x2: sx(w.x0), y1: T, y2: B, stroke: K.brassD, 'stroke-width': 1.5, 'stroke-dasharray': '6 4' }));
        if (m.df > 0) {
          g.appendChild(el('line', { x1: sx(w.x0) + 6, x2: sx(w.x0) + 6, y1: sy(w.olo), y2: sy(w.ohi), stroke: K.blue, 'stroke-width': 3, 'stroke-linecap': 'round', 'data-cz': 'pas2' }));
          g.appendChild(el('line', { x1: sx(w.x0), x2: sx(w.x0), y1: sy(w.mlo), y2: sy(w.mhi), stroke: K.brassD, 'stroke-width': 7, 'stroke-linecap': 'round', 'data-cz': 'se pas1' }));
        }
        svg.appendChild(el('line', { x1: sx(w.x_min), x2: sx(w.x_max), y1: B + 28, y2: B + 28, stroke: K.moss, 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0.8, 'data-cz': 'sxx' }));
        st.P.forEach((p, i) => {
          const c = el('circle', { cx: sx(p[0]), cy: sy(p[1]), r: 9, fill: K.blue, stroke: K.paper, 'stroke-width': 2.5, tabindex: 0, role: 'button', class: 'zw-ciagnij', 'data-fokus': 'm' + i, 'data-cz': 'n', 'aria-label': _F('mieszkanie {0} m², {1} tys. zł; strzałki przesuwają', p[0], p[1]) });
          api.przeciagaj(c, (X, Y) => { st.P[i] = [Math.round(Math.max(XMIN, Math.min(XMAX, ix(X)))), Math.round(Math.max(YMIN, Math.min(YMAX, iy(Y))))]; });
          api.strzalki(c, (dx, dy) => { st.P[i][0] = Math.max(XMIN, Math.min(XMAX, st.P[i][0] + dx)); st.P[i][1] = Math.max(YMIN, Math.min(YMAX, st.P[i][1] + 5 * dy)); }, true);
          svg.appendChild(c);
        });
      },
      wiele(svg, st, w, api) {
        const M = w._w, W = api.W, mob = W < 520;
        const rows = [[_T('metraż (sam)'), M.b1 * M.sdM, M.ci1.map(v => v * M.sdM), 'sam'], [_T('metraż (+ pokoje)'), M.b[1] * M.sdM, M.ci[1].map(v => v * M.sdM), 'met'], [_T('pokoje (+ metraż)'), M.b[2] * M.sdP, M.ci[2].map(v => v * M.sdP), 'pok']];
        const zas = Math.max(80, ...rows.flatMap(r => r[2].map(Math.abs))) * 1.08;
        const L = mob ? 14 : 150, R = W - (mob ? 14 : 96), rowH = mob ? 78 : 62, H = 30 + rows.length * rowH + 40;
        api.rozmiar(W, H);
        const sx = v => L + (v + zas) / (2 * zas) * (R - L), krok = [10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000].find(k => zas / k <= (mob ? 2 : 4)) || 5000;
        const yOs = 16 + rows.length * rowH;
        for (let v = -Math.floor(zas / krok) * krok; v <= zas; v += krok) { svg.appendChild(el('line', { x1: sx(v), x2: sx(v), y1: 10, y2: yOs, stroke: K.line })); svg.appendChild(el('text', { x: sx(v), y: yOs + 16, 'text-anchor': 'middle', class: 'zw-tick' }, pl(v))); }
        svg.appendChild(el('text', { x: R, y: yOs + 34, 'text-anchor': 'end', class: 'zw-tick' }, _T('tys. zł na typową zmianę cechy')));
        rows.forEach(([et, v, [lo, hi], cz], i) => {
          const y = (mob ? 44 : 34) + i * rowH, kol = v >= 0 ? K.moss : K.rust, zero = lo <= 0 && hi >= 0;
          const etx = mob ? L : L - 10, ety = mob ? y - 20 : y + 5;
          svg.appendChild(el('text', { x: etx, y: ety, 'text-anchor': mob ? 'start' : 'end', class: 'zw-et', fill: K.ink }, et + (mob ? ':  ' + pl(v, 1) + (zero ? ' (' + _T('obejmuje 0') + ')' : '') : '')));
          svg.appendChild(el('rect', { x: Math.min(sx(0), sx(v)), y: y - 12, width: Math.max(1, Math.abs(sx(v) - sx(0))), height: 24, rx: 3, fill: kol, opacity: 0.75, 'data-cz': 'wsp' }));
          svg.appendChild(el('line', { x1: sx(lo), x2: sx(hi), y1: y, y2: y, stroke: K.ink, 'stroke-width': 2, 'data-cz': 'wasy' }));
          [lo, hi].forEach(u => svg.appendChild(el('line', { x1: sx(u), x2: sx(u), y1: y - 9, y2: y + 9, stroke: K.ink, 'stroke-width': 2, 'data-cz': 'wasy' })));
          svg.appendChild(el('circle', { cx: sx(v), cy: y, r: 4.5, fill: K.ink }));
          if (!mob) { svg.appendChild(el('text', { x: R + 10, y: y - 3, class: 'zw-tick', fill: K.ink }, pl(v, 1))); svg.appendChild(el('text', { x: R + 10, y: y + 13, class: 'zw-tick', fill: zero ? K.rust : K.muted }, zero ? _T('obejmuje 0') : pl(lo, 0) + '…' + pl(hi, 0))); }
        });
        svg.appendChild(el('line', { x1: sx(0), x2: sx(0), y1: 8, y2: yOs, stroke: K.muted, 'stroke-width': 2 }));
      },
    },
  };

  // ===== 3. Korelacja Pearsona (reklama ↔ sprzedaż) =====
  const KX = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const KE = (() => { let z = 42; const los = () => { z = (z * 1103515245 + 12345) % 2147483648; return z / 2147483648; };
    const zx = KX.map(v => (v - 5.5) / Math.sqrt(sum(KX.map(u => (u - 5.5) ** 2)) / 10)); let e = KX.map(() => los() + los() + los() - 1.5); const me = mean(e); e = e.map(v => v - me);
    const rz = sum(e.map((v, i) => v * zx[i])) / sum(zx.map(v => v * v)); e = e.map((v, i) => v - rz * zx[i]); const s = Math.sqrt(sum(e.map(v => v * v)) / 10); return { zx, e: e.map(v => v / s) }; })();
  const pearson = (x, y) => { const n = x.length, xb = mean(x), yb = mean(y); let sxy = 0, sxx = 0, syy = 0; x.forEach((v, i) => { sxy += (v - xb) * (y[i] - yb); sxx += (v - xb) ** 2; syy += (y[i] - yb) ** 2; }); const r = sxx && syy ? sxy / Math.sqrt(sxx * syy) : NaN; return { n, xb, yb, sxy, sxx, syy, r }; };
  MODELE.korelacja = {
    start(spec) { const st = { s: 0.8, out: 0, oy: 10 }; MODELE.korelacja.zmiana(st, 's'); return st; },
    zmiana(st, p) { if (p === 's' || !st.y) { const s = +st.s; st.y = KE.zx.map((z, i) => Math.round((30 + 8 * (s * z + Math.sqrt(Math.max(0, 1 - s * s)) * KE.e[i])) * 10) / 10); } },
    akcje: { reset: st => { st.s = 0.8; st.out = 0; st.oy = 10; MODELE.korelacja.zmiana(st, 's'); } },
    policz(st) {
      const x = KX.slice(), y = st.y.slice(); if (+st.out) { x.push(11); y.push(+st.oy); }
      const p = pearson(x, y), b = pearson(KX, st.y), df = p.n - 2, r2 = p.r * p.r;
      const t = r2 >= 1 ? Infinity : p.r * Math.sqrt(df / (1 - r2)), pv = r2 >= 1 ? 0 : ibeta(df / (df + t * t), df / 2, 0.5);
      const pn = x.length, pxs = pysum(x) / pn, pys = pysum(y) / pn; let plicz = 0; x.forEach((v, i) => { plicz += (v - pxs) * (y[i] - pys); });
      const psxx = pysum(x.map(v => (v - pxs) ** 2)), psyy = pysum(y.map(v => (v - pys) ** 2)), pr = plicz / Math.pow(psxx * psyy, 0.5);
      const il = x.map((v, i) => (v - p.xb) * (y[i] - p.yb)), plus = sum(il.filter(v => v > 0)), minus = sum(il.filter(v => v < 0));
      return { x, y, y_txt: y.map(v => v.toFixed(1)), n: p.n, xb: p.xb, yb: p.yb, sxy: plicz, sxx: p.sxx, syy: p.syy, mian: Math.sqrt(p.sxx * p.syy), r: p.r, r_abs: Math.abs(p.r), r2, p: pv,
        p_maly: pv < 0.0001 ? 1 : 0, sxy_py: plicz, r_py: pr, r2_proc: r2 * 100, out_txt: +st.out ? (EN ? 'yes' : 'tak') : (EN ? 'no' : 'nie'), r_bez: b.r, roznica: Math.abs(p.r - b.r), plus, minus, minus_abs: -minus, il, out: +st.out, oy: +st.oy, s: +st.s,
        kierunek: p.r > 0 ? _T('dodatni (rosną razem)') : (p.r < 0 ? _T('ujemny (jedno rośnie, drugie maleje)') : (EN ? 'none' : 'brak')) };
    },
    dodatek(st, w) {
      const tot = w.plus + w.minus_abs || 1;
      return '<div class="zw-pasek zw-pasek2"><div data-cz="iloczyn" style="width:' + (w.plus / tot * 100) + '%;background:var(--lab-zielony)">' + (w.plus / tot > 0.12 ? '+' + pl(w.plus, 0) : '') + '</div>'
        + '<div data-cz="iloczyn" style="width:' + (w.minus_abs / tot * 100) + '%;background:var(--lab-czerwony)">' + (w.minus_abs / tot > 0.12 ? '−' + pl(w.minus_abs, 0) : '') + '</div></div>'
        + '<p class="zw-pasek-opis"><span data-cz="suma">' + _F('Σ iloczynów = zielone {0} − czerwone {1} =', pl(w.plus, 1), pl(w.minus_abs, 1)) + ' <b>' + pl(w.sxy, 1) + '</b></span>; '
        + '<span data-cz="mian">' + (EN ? 'denominator' : 'mianownik') + ' √(Σdx² · Σdy²) = ' + pl(w.mian, 1) + '</span>; <b>r = ' + pl(w.sxy, 1) + ' ÷ ' + pl(w.mian, 1) + ' = ' + pl(w.r, 3) + '</b></p>';
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 520, H = mob ? 330 : 360, L = mob ? 36 : 48, R = W - 14, T = 14, B = H - 44, XMIN = 0, XMAX = 12, YMIN = 0, YMAX = 60;
        api.rozmiar(W, H);
        const sx = v => L + (v - XMIN) / (XMAX - XMIN) * (R - L), sy = v => B - (Math.max(YMIN - 2, Math.min(YMAX + 2, v)) - YMIN) / (YMAX - YMIN) * (B - T);
        const ix = p => XMIN + (p - L) / (R - L) * (XMAX - XMIN), iy = p => YMIN + (B - p) / (B - T) * (YMAX - YMIN);
        // ćwiartki względem średnich
        const qx = sx(w.xb), qy = sy(w.yb);
        [[qx, T, R - qx, qy - T, 1], [L, qy, qx - L, B - qy, 1], [L, T, qx - L, qy - T, 0], [qx, qy, R - qx, B - qy, 0]].forEach(([x, y, ww, hh, plus]) =>
          svg.appendChild(el('rect', { x, y, width: Math.max(0, ww), height: Math.max(0, hh), fill: plus ? LK.a('zielony', .07) : LK.a('czerwony', .06), 'data-cz': 'znak' })));
        for (let v = 10; v <= YMAX; v += 10) { svg.appendChild(el('line', { x1: L, x2: R, y1: sy(v), y2: sy(v), stroke: K.line, 'stroke-width': 0.6 })); svg.appendChild(el('text', { x: L - 6, y: sy(v) + 4, 'text-anchor': 'end', class: 'zw-tick' }, v)); }
        for (let v = 1; v <= 11; v += mob ? 2 : 1) svg.appendChild(el('text', { x: sx(v), y: B + 16, 'text-anchor': 'middle', class: 'zw-tick' }, v));
        svg.appendChild(el('line', { x1: L, x2: R, y1: B, y2: B, stroke: K.muted })); svg.appendChild(el('line', { x1: L, x2: L, y1: T, y2: B, stroke: K.muted }));
        svg.appendChild(el('text', { x: R, y: B + 36, 'text-anchor': 'end', class: 'zw-tick' }, _T('reklama (tys. zł)')));
        svg.appendChild(el('text', { x: L + 6, y: T + 12, class: 'zw-tick' }, _T('sprzedaż (tys. zł)')));
        // prostokąty iloczynów (pole = (x−x̄)(y−ȳ)): zielone dodają, czerwone odejmują
        w.x.forEach((v, i) => { const plus = w.il[i] >= 0, x1 = sx(v), y1 = sy(w.y[i]);
          svg.appendChild(el('rect', { x: Math.min(x1, qx), y: Math.min(y1, qy), width: Math.abs(x1 - qx), height: Math.abs(y1 - qy), fill: plus ? K.moss : K.rust, 'fill-opacity': 0.14, stroke: plus ? K.moss : K.rust, 'stroke-opacity': 0.5, 'data-cz': 'iloczyn dx dy' })); });
        svg.appendChild(el('line', { x1: qx, x2: qx, y1: T, y2: B, stroke: K.brassD, 'stroke-width': 2, 'stroke-dasharray': '6 4', 'data-cz': 'sr dx' }));
        svg.appendChild(el('line', { x1: L, x2: R, y1: qy, y2: qy, stroke: K.brassD, 'stroke-width': 2, 'stroke-dasharray': '6 4', 'data-cz': 'sr dy' }));
        svg.appendChild(el('text', { x: qx + 5, y: T + 26, class: 'zw-et', fill: K.brassD, 'data-cz': 'sr' }, _T('średnia x =') + ' ' + pl(w.xb, 1)));
        svg.appendChild(el('text', { x: R - 4, y: qy - 6, 'text-anchor': 'end', class: 'zw-et', fill: K.brassD, 'data-cz': 'sr' }, _T('średnia y =') + ' ' + pl(w.yb, 1)));
        [['+', R - 14, T + 40], ['+', L + 14, B - 8], ['−', L + 14, T + 40], ['−', R - 14, B - 8]].forEach(([z, x, y]) => svg.appendChild(el('text', { x, y, 'text-anchor': 'middle', class: 'zw-znak', fill: z === '+' ? K.moss : K.rust, 'data-cz': 'znak' }, z)));
        w.x.forEach((v, i) => { const odst = i >= 10, c = el('circle', { cx: sx(v), cy: sy(w.y[i]), r: odst ? 9 : 7.5, fill: odst ? K.rust : K.blue, stroke: K.paper, 'stroke-width': 2.5, tabindex: 0, class: 'zw-ciagnij', role: 'button', 'data-fokus': 'k' + i, 'data-cz': 'xy', 'aria-label': (odst ? _T('punkt odstający') : _F('tydzień {0}', v)) + ': ' + _F('sprzedaż {0}; strzałki góra/dół przesuwają', w.y[i]) });
          api.przeciagaj(c, (X, Y) => { const nv = Math.round(Math.max(YMIN, Math.min(YMAX, iy(Y))) * 10) / 10; if (odst) st.oy = Math.round(nv); else st.y[i] = nv; });
          api.strzalki(c, (dx, dy) => { if (odst) st.oy = Math.max(YMIN, Math.min(YMAX, st.oy + dy)); else st.y[i] = Math.round(Math.max(YMIN, Math.min(YMAX, st.y[i] + dy)) * 10) / 10; }, true);
          svg.appendChild(c); });
      },
    },
  };

  // ===== 4. Spadek gradientu na f(x) = x² =====
  MODELE.gradient = {
    start: () => ({ x0: 5, eta: 0.1, N: 20 }),
    policz(st) {
      const x0 = +st.x0, eta = +st.eta, N = +st.N, h = [x0]; let x = x0;
      for (let k = 0; k < N; k++) { x = x - eta * (2 * x); h.push(x); }
      const m = 1 - 2 * eta, xN = x0 * Math.pow(m, N); let k01 = null; for (let k = 0; k < h.length; k++) if (Math.abs(h[k]) < 0.01) { k01 = k; break; }
      return { x0, eta, N, hist: h, x0_neg: -x0, krok1_abs: Math.abs(eta * 2 * x0), zmniejsza_proc: (1 - Math.abs(m)) * 100, xprev_abs: N ? Math.abs(h[N - 1]) : Math.abs(x0),
        m_ocena: _T(Math.abs(m) < 1 ? '< 1 → zbiega' : (Math.abs(m) === 1 ? '= 1 → nie schodzi niżej' : '> 1 → rozbiega się')), xN, fN: xN * xN, xN_petla: x, fN_petla: x * x, xN_abs: Math.abs(x), m, m_abs: Math.abs(m), grad0: 2 * x0, krok1: -eta * 2 * x0, x1: h[1], f0: x0 * x0,
        k01: k01 === null ? _F('nie dochodzi w {0} krokach', N) : k01 + (EN ? (k01 === 1 ? ' step' : ' steps') : (k01 === 1 ? ' krok' : (k01 % 10 >= 2 && k01 % 10 <= 4 && (k01 < 10 || k01 > 20) ? ' kroki' : ' kroków'))), k01_n: k01 === null ? 999 : k01 };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 520, H = mob ? 360 : 380, L = mob ? 34 : 44, R = W - 14, T = 16, B = H - 120, XM = 6.5, YMAX = 42;
        api.rozmiar(W, H);
        const sx = v => L + (v + XM) / (2 * XM) * (R - L), sy = v => B - Math.min(YMAX + 3, v) / YMAX * (B - T);
        for (let v = 10; v <= 40; v += 10) { svg.appendChild(el('line', { x1: L, x2: R, y1: sy(v), y2: sy(v), stroke: K.line, 'stroke-width': 0.6 })); svg.appendChild(el('text', { x: L - 6, y: sy(v) + 4, 'text-anchor': 'end', class: 'zw-tick' }, v)); }
        for (let v = -6; v <= 6; v += mob ? 2 : 1) svg.appendChild(el('text', { x: sx(v), y: B + 16, 'text-anchor': 'middle', class: 'zw-tick' }, pl(v)));
        svg.appendChild(el('line', { x1: L, x2: R, y1: B, y2: B, stroke: K.muted })); svg.appendChild(el('line', { x1: sx(0), x2: sx(0), y1: T, y2: B, stroke: K.line }));
        svg.appendChild(el('text', { x: R, y: B + 32, 'text-anchor': 'end', class: 'zw-tick' }, _T('x (waga modelu)')));
        svg.appendChild(el('text', { x: L + 6, y: T + 10, class: 'zw-tick' }, _T('f(x) = x² (błąd)')));
        let d = ''; for (let v = -XM; v <= XM + 1e-9; v += 0.1) d += (d ? 'L' : 'M') + sx(v).toFixed(1) + ' ' + sy(v * v).toFixed(1);
        svg.appendChild(el('path', { d, fill: 'none', stroke: K.ink, 'stroke-width': 2, 'data-cz': 'f' }));
        // styczna w punkcie startu: nachylenie f'(x0) = 2·x0
        const x0 = w.x0, a = 2 * x0, tl = 1.6; if (Math.abs(x0) <= XM) svg.appendChild(el('line', { x1: sx(x0 - tl), x2: sx(x0 + tl), y1: sy(x0 * x0 - a * tl), y2: sy(x0 * x0 + a * tl), stroke: K.rust, 'stroke-width': 2.5, 'data-cz': 'grad' }));
        // kroki: strzałki między kolejnymi punktami (widoczne tylko w zakresie wykresu)
        const h = w.hist, wid = v => Math.abs(v) <= XM && v * v <= YMAX + 3;
        const ma = 'zwgr' + Math.random().toString(36).slice(2, 7), defs = el('defs'), mk = el('marker', { id: ma, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' });
        mk.appendChild(el('path', { d: 'M0 0L10 5L0 10z', fill: K.brassD })); defs.appendChild(mk); svg.appendChild(defs);
        for (let k = 0; k < h.length - 1; k++) { if (!wid(h[k]) || !wid(h[k + 1]) || Math.abs(h[k + 1] - h[k]) < 0.05) continue;
          svg.appendChild(el('line', { x1: sx(h[k]), y1: sy(h[k] ** 2), x2: sx(h[k + 1]), y2: sy(h[k + 1] ** 2), stroke: K.brassD, 'stroke-width': 1.8, 'marker-end': 'url(#' + ma + ')', 'data-cz': 'krok lr', opacity: k < 12 ? 1 : 0.5 })); }
        h.forEach((v, k) => { if (!wid(v)) return; svg.appendChild(el('circle', { cx: sx(v), cy: sy(v * v), r: k === 0 ? 7 : (k === h.length - 1 ? 6 : 4), fill: k === 0 ? K.rust : (k === h.length - 1 ? K.moss : K.brass), stroke: K.paper, 'stroke-width': 1.5, 'data-cz': k === 0 ? 'x start' : 'x' })); });
        svg.appendChild(el('text', { x: sx(x0) + (x0 > 0 ? 12 : x0 < 0 ? -12 : 0), y: sy(x0 * x0) + 22, 'text-anchor': x0 > 0 ? 'start' : x0 < 0 ? 'end' : 'middle', class: 'zw-et', fill: K.rust, 'data-cz': 'start' }, 'start'));
        const poza = h.findIndex(v => !wid(v)); if (poza > 0) svg.appendChild(el('text', { x: (L + R) / 2, y: T + 26, 'text-anchor': 'middle', class: 'zw-et', fill: K.rust }, '↑ ' + _F('od kroku {0} kulka wylatuje poza wykres', poza)));
        // pasek błędu po krokach
        const Y2 = B + 50, HB = 50, n = h.length, bw = (R - L) / n, fmax = Math.max(...h.map(v => v * v), 1e-9);
        svg.appendChild(el('text', { x: L, y: Y2 - 6, class: 'zw-tick' }, _F('błąd f(x) po kolejnych krokach (0…{0})', n - 1)));
        h.forEach((v, k) => { const hh = Math.max(1, (v * v) / fmax * HB); svg.appendChild(el('rect', { x: L + k * bw + 1, y: Y2 + HB - hh, width: Math.max(1, bw - 2), height: hh, fill: k === 0 ? K.rust : K.brass, 'data-cz': 'f' })); });
        svg.appendChild(el('line', { x1: L, x2: R, y1: Y2 + HB, y2: Y2 + HB, stroke: K.muted }));
      },
    },
  };

  // ===== 5. Ridge — kurczenie wag (2 cechy-kopie) =====
  const RX = [[1, 1.2], [2, 1.8], [3, 3.1], [4, 4.2], [5, 4.8], [6, 6.1]], RY = [1.9, 4.2, 6.1, 7.8, 10.1, 12.1];
  function ridge(a, s) {   // s = pysum → dokładnie jak „czysty Python” (sum() z kompensacją)
    const S = s || sum, n = RX.length, m1 = S(RX.map(r => r[0])) / n, m2 = S(RX.map(r => r[1])) / n, my = S(RY) / n;
    let s11 = 0, s12 = 0, s22 = 0, s1y = 0, s2y = 0;
    if (s) { const u = RX.map(r => r[0] - m1), v = RX.map(r => r[1] - m2), z = RY.map(t => t - my); s11 = S(u.map(q => q * q)); s12 = S(u.map((q, i) => q * v[i])); s22 = S(v.map(q => q * q)); s1y = S(u.map((q, i) => q * z[i])); s2y = S(v.map((q, i) => q * z[i])); }
    else RX.forEach((r, i) => { const u = r[0] - m1, v = r[1] - m2, z = RY[i] - my; s11 += u * u; s12 += u * v; s22 += v * v; s1y += u * z; s2y += v * z; });
    const A = s11 + a, D = s22 + a, det = A * D - s12 * s12, w1 = (D * s1y - s12 * s2y) / det, w2 = (A * s2y - s12 * s1y) / det, b = my - w1 * m1 - w2 * m2;
    const pred = RX.map(r => b + w1 * r[0] + w2 * r[1]), sse = sum(RY.map((y, i) => (y - pred[i]) ** 2)), sst = sum(RY.map(y => (y - my) ** 2));
    return { w1, w2, b, sse, kara: a * (w1 * w1 + w2 * w2), r2: 1 - sse / sst };
  }
  MODELE.ridge = {
    start: () => ({ alpha: 1 }),
    policz(st) {
      const a = +st.alpha, r = ridge(a), lr = ridge(0), rp = ridge(a, pysum);
      return { alpha: a, w1: r.w1, w2: r.w2, b: r.b, sse: r.sse, kara: r.kara, strata: r.sse + r.kara, r2: r.r2, suma_w2: r.w1 ** 2 + r.w2 ** 2, roznica_w: Math.abs(r.w1 - r.w2),
        suma_w: r.w1 + r.w2, w1_py: rp.w1, w2_py: rp.w2, lr_w1: lr.w1, lr_w2: lr.w2, lr_sse: lr.sse, udzial_kary: r.kara / (r.sse + r.kara || 1) * 100 };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560, pathH = 230, L = mob ? 40 : 48, Rp = mob ? W - 14 : W * 0.6, T = 18, B = T + pathH;
        const H = mob ? B + 50 + 170 : B + 50;
        api.rozmiar(W, H);
        const LMIN = -3, LMAX = 4, sx = la => L + 44 + (la - LMIN) / (LMAX - LMIN) * (Rp - L - 44), YMIN = -1, YMAX = 3, sy = v => B - (v - YMIN) / (YMAX - YMIN) * (B - T);
        for (let v = -1; v <= 3; v += 1) { svg.appendChild(el('line', { x1: L, x2: Rp, y1: sy(v), y2: sy(v), stroke: v === 0 ? K.muted : K.line, 'stroke-width': v === 0 ? 1.2 : 0.6 })); svg.appendChild(el('text', { x: L - 6, y: sy(v) + 4, 'text-anchor': 'end', class: 'zw-tick' }, pl(v))); }
        for (let la = LMIN; la <= LMAX; la++) svg.appendChild(el('text', { x: sx(la), y: B + 16, 'text-anchor': la === LMAX ? 'end' : 'middle', class: 'zw-tick' }, mob && la % 2 ? '' : (la < 0 ? (EN ? '0.' : '0,') + '0'.repeat(-la - 1) + '1' : (la === 4 ? '10⁴' : String(10 ** la)))));
        svg.appendChild(el('text', { x: L + 4, y: B + 16, 'text-anchor': 'middle', class: 'zw-tick' }, '0'));
        svg.appendChild(el('text', { x: Rp, y: B + 34, 'text-anchor': 'end', class: 'zw-tick' }, _T('alpha (skala logarytmiczna)')));
        svg.appendChild(el('text', { x: L + 6, y: T - 4, class: 'zw-tick' }, EN ? 'weight' : 'waga'));
        const lw = [], ls = []; for (let la = LMIN; la <= LMAX + 1e-9; la += 0.05) { const r = ridge(10 ** la); lw.push([sx(la), sy(Math.max(YMIN, Math.min(YMAX, r.w1)))]); ls.push([sx(la), sy(Math.max(YMIN, Math.min(YMAX, r.w2)))]); }
        const r0 = ridge(0), path = (pts, x0y) => 'M' + (L + 4) + ' ' + x0y + pts.map(p => 'L' + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('');
        svg.appendChild(el('path', { d: path(lw, sy(r0.w1)), fill: 'none', stroke: K.blue, 'stroke-width': 2.2, 'data-cz': 'w' }));
        svg.appendChild(el('path', { d: path(ls, sy(r0.w2)), fill: 'none', stroke: LK.pomaranczowy, 'stroke-width': 2.2, 'data-cz': 'w' }));
        const xa = w.alpha > 0 ? sx(Math.log10(w.alpha)) : L + 4;
        svg.appendChild(el('line', { x1: xa, x2: xa, y1: T, y2: B, stroke: K.brassD, 'stroke-width': 2, 'stroke-dasharray': '5 4', 'data-cz': 'alpha' }));
        svg.appendChild(el('circle', { cx: xa, cy: sy(w.w1), r: 5.5, fill: K.blue, 'data-cz': 'w' })); svg.appendChild(el('circle', { cx: xa, cy: sy(w.w2), r: 5.5, fill: LK.pomaranczowy, 'data-cz': 'w' }));
        const lewo = xa > (L + Rp) / 2;
        svg.appendChild(el('text', { x: xa + (lewo ? -8 : 8), y: sy(Math.max(w.w1, w.w2)) - 10, 'text-anchor': lewo ? 'end' : 'start', class: 'zw-et', fill: K.blue }, 'w₁ = ' + pl(w.w1, 2)));
        svg.appendChild(el('text', { x: xa + (lewo ? -8 : 8), y: sy(Math.min(w.w1, w.w2)) + 18, 'text-anchor': lewo ? 'end' : 'start', class: 'zw-et', fill: LK.pomaranczowy }, 'w₂ = ' + pl(w.w2, 2)));
        // słupek straty = błąd + kara
        const sxL = mob ? L : Rp + 50, sxR = mob ? W - 14 : W - 14, sTop = mob ? B + 62 : T + 10, sH = mob ? 110 : pathH - 10;
        const strMax = Math.max(w.strata, 40), bw = Math.min(70, (sxR - sxL) / 3), bx = sxL + 20, sy2 = v => sTop + sH - v / strMax * sH;
        // 15.10: suma straty w nagłówku słupka (podpis nad słupkiem był ucinany na telefonie i wchodził na nagłówek / etykiety)
        const nag = el('text', { x: sxL, y: sTop - 6, class: 'zw-tick' }, _T('strata = błąd + kara =') + ' ');
        nag.appendChild(el('tspan', { class: 'zw-et', fill: K.ink }, pl(w.strata, 2))); svg.appendChild(nag);
        svg.appendChild(el('rect', { x: bx, y: sy2(w.sse), width: bw, height: sTop + sH - sy2(w.sse), fill: K.blue, opacity: 0.75, 'data-cz': 'mse' }));
        svg.appendChild(el('rect', { x: bx, y: sy2(w.strata), width: bw, height: sy2(w.sse) - sy2(w.strata), fill: K.brass, 'data-cz': 'kara alpha' }));
        svg.appendChild(el('line', { x1: sxL + 10, x2: bx + bw + 10, y1: sTop + sH, y2: sTop + sH, stroke: K.muted }));
        const ety = [[sy2(w.sse / 2), (EN ? 'error ' : 'błąd ') + pl(w.sse, 2), K.blue, 'mse'], [sy2(w.sse + w.kara / 2), (EN ? 'penalty ' : 'kara ') + pl(w.kara, 2), K.brassD, 'kara']];
        if (Math.abs(ety[0][0] - ety[1][0]) < 16) ety[1][0] = ety[0][0] - 16;
        ety.forEach(([y, t, c, cz]) => svg.appendChild(el('text', { x: bx + bw + 8, y: y + 4, class: 'zw-et', fill: c, 'data-cz': cz }, t)));
      },
    },
  };

  // ---------- PANEL ----------
  const _naloz = new Set();
  const REJ = () => { const R = window.ZYWE_WZORY || {}, N = EN && window.EN_ZYWE_WZORY;
    if (N) for (const id in N) if (R[id] && !_naloz.has(id)) { _naloz.add(id); R[id] = window.JEZYK.polacz(R[id], N[id]); }
    return R; };
  if (EN && typeof document !== 'undefined' && document) document.addEventListener('DOMContentLoaded', REJ);   // zajawki w menu Laboratorium / wyszukiwarce
  function specDla(id) { const R = REJ(); if (R[id]) return { id, spec: R[id] }; for (const k in R) if ((R[k].takze || []).includes(id)) return { id: k, spec: R[k] }; return null; }
  // v90: hasło może mieć KILKA żywych wzorów (np. funkcja straty → OLS i spadek gradientu) — wszystkie, w kolejności rejestru
  function specyDla(id) { const R = REJ(), w = []; if (R[id]) w.push({ id, spec: R[id] }); for (const k in R) if (k !== id && (R[k].takze || []).includes(id)) w.push({ id: k, spec: R[k] }); return w; }

  function htmlKontrolka(k, st) {
    const v = st[k.param];
    if (k.typ === 'suwak') {
      if (k.wartosci) { const i = Math.max(0, k.wartosci.findIndex(x => +x === +v)); return '<label class="zw-k">' + esc(k.etykieta) + ' <input type="range" data-p="' + k.param + '" data-lista="1" min="0" max="' + (k.wartosci.length - 1) + '" step="1" value="' + i + '"><span class="zw-w">' + pl(+k.wartosci[i]) + (k.jednostka || '') + '</span></label>'; }
      return '<label class="zw-k">' + esc(k.etykieta) + ' <input type="range" data-p="' + k.param + '" min="' + k.min + '" max="' + k.max + '" step="' + (k.krok || 1) + '" value="' + v + '"><span class="zw-w">' + pl(+v) + (k.jednostka || '') + '</span></label>';
    }
    if (k.typ === 'przelacznik') return '<span class="zw-k">' + esc(k.etykieta) + ' <span class="zw-seg" data-p="' + k.param + '">' + k.opcje.map(o => '<button type="button" data-v="' + esc(o[1]) + '" aria-pressed="' + (String(o[1]) === String(v)) + '">' + esc(o[0]) + '</button>').join('') + '</span></span>';
    if (k.typ === 'pole') return '<label class="zw-k zw-pole"><input type="checkbox" data-p="' + k.param + '"' + (+v ? ' checked' : '') + '> ' + esc(k.etykieta) + '</label>';
    if (k.typ === 'przycisk') return '<button type="button" class="zw-akcja" data-akcja="' + k.akcja + '">' + esc(k.etykieta) + '</button>';
    return '';
  }
  function htmlLiczby(lista) { return '<div class="zw-liczby">' + lista.map((l, i) => '<div class="zw-liczba"' + (l.cz ? ' data-cz="' + l.cz + '"' : '') + '><span data-t="et">' + l.et + '</span><b data-t="w"></b>' + (l.pod ? '<i data-t="pod"></i>' : '') + '</div>').join('') + '</div>'; }
  function htmlKod(nazwa, idx) {
    return '<pre class="zw-kod" data-kod="' + idx + '"></pre><div class="zw-uruchom"><button type="button" class="zw-py" data-kod="' + idx + '">' + _T('▶ Uruchom w Pythonie') + '</button><span class="zw-py-stan" data-kod="' + idx + '"></span></div><pre class="zw-py-out" data-kod="' + idx + '" hidden></pre>';
  }

  function zbuduj(box, id) {
    const zn = specDla(id); if (!zn) return; const spec = zn.spec, model = MODELE[spec.model];
    if (!model) { box.innerHTML = '<p>' + _T('Brak modelu') + ' ' + esc(spec.model) + '</p>'; return; }
    const st = model.start(spec), kontrolki = [].concat(spec.kontrolki || [], ...(spec.kroki_dodatkowe || []).map(k => k.kontrolki || []));
    kontrolki.forEach(k => { if (k.param && st[k.param] === undefined) st[k.param] = k.wartosc; });
    const ctx = { box, spec, model, st, hl: '', pin: false, kody: [], krok: 0 };
    // kody: biblioteka, wzór-python, kroki dodatkowe
    const kody = []; if (spec.biblioteka && spec.biblioteka.kod) kody.push(spec.biblioteka.kod); if (spec.wzor && spec.wzor.python) kody.push(spec.wzor.python);
    (spec.kroki_dodatkowe || []).forEach(k => { if (k.kod) kody.push(k.kod); }); ctx.kodyTpl = kody;
    let ki = 0; const kodIdx = {}; if (spec.biblioteka && spec.biblioteka.kod) kodIdx.bib = ki++; if (spec.wzor && spec.wzor.python) kodIdx.wz = ki++; (spec.kroki_dodatkowe || []).forEach((k, i) => { if (k.kod) kodIdx['d' + i] = ki++; });
    // kroki
    const kroki = [];
    kroki.push({ k: 'slowa', t: _T('Słowami') });
    if (spec.biblioteka) kroki.push({ k: 'bib', t: spec.biblioteka.tytul || _T('Biblioteka') });
    if (spec.wzor) kroki.push({ k: 'wzor', t: _T('Wzór i czysty Python') });
    (spec.kroki_dodatkowe || []).forEach((d, i) => kroki.push({ k: 'd' + i, t: d.tytul_krotki || d.tytul }));
    if (spec.wynika) kroki.push({ k: 'wynika', t: _T('Co z tego wynika') });
    if (spec.zadania) kroki.push({ k: 'zad', t: _T('Zadanie') });
    ctx.kroki = kroki;
    let h = '';
    if (spec.lead) h += '<p class="zw-lead">' + spec.lead + '</p>';
    if (spec.przewidz) h += '<div class="zw-przewidz"><div class="zw-h">' + _T('Najpierw zgadnij') + '</div><p>' + spec.przewidz.pytanie + '</p><div class="zw-opcje">' + spec.przewidz.opcje.map((o, i) => '<button type="button" data-zgad="' + i + '">' + esc(o) + '</button>').join('') + '</div><p class="zw-werdykt" aria-live="polite"></p></div>';
    h += '<div class="zw-h">1 · ' + _T('Obraz') + ' — ' + (spec.obraz_tytul || _T('zmieniaj i patrz')) + '</div>';
    // v90: rysunek + suwaki + liczby razem na górze (.zw-gora); panel suwaków (.zw-bok) przyklejony, gdy rysunek jest wysoki
    h += '<div class="zw-gora"><div class="zw-scena"><svg class="zw-svg" data-rys="glowny" role="img" aria-label="' + esc(spec.obraz_opis || _T('rysunek')) + '"></svg>' + (spec.podpis ? '<p class="zw-podpis">' + spec.podpis + '</p>' : '') + '</div>';
    h += '<div class="zw-bok">';
    if (spec.kontrolki && spec.kontrolki.length) h += '<div class="zw-ster">' + spec.kontrolki.map(k => htmlKontrolka(k, st)).join('') + '</div>';
    if (spec.liczby) h += '<div data-liczby="glowne">' + htmlLiczby(spec.liczby) + '</div>';
    if (model.dodatek) h += '<div class="zw-dodatek"></div>';
    h += '</div></div>';
    h += '<div class="zw-kroki" role="tablist">' + kroki.map((k, i) => '<button type="button" role="tab" data-krok="' + i + '" aria-selected="' + (i === 0) + '">' + (i + 2) + ' · ' + esc(k.t) + '</button>').join('') + '</div>';
    kroki.forEach((k, i) => {
      h += '<div class="zw-krok" data-krok="' + i + '"' + (i ? ' hidden' : '') + '>';
      if (k.k === 'slowa') h += '<div class="zw-ocena" aria-live="polite"></div>' + (spec.slowa.akapity || []).map((a, j) => '<p data-tpl="slowa-' + j + '"></p>').join('');
      if (k.k === 'bib') h += (spec.biblioteka.intro ? '<p data-tpl="bib-intro"></p>' : '') + htmlKod('bib', kodIdx.bib) + (spec.biblioteka.opis ? '<p class="zw-uwaga" data-tpl="bib-opis"></p>' : '');
      if (k.k === 'wzor') h += (spec.wzor.intro ? '<p>' + spec.wzor.intro + '</p>' : '') + '<div class="zw-wzor"></div>'
        + '<dl class="zw-legenda">' + (spec.wzor.legenda || []).map(l => '<dt data-czesc="' + l[0] + '">' + tex(l[1]) + '</dt><dd>' + l[2] + '</dd>').join('') + '</dl>'
        + '<p class="zw-uwaga">' + _T('Najedź na część wzoru (na telefonie: stuknij) — podświetli się na rysunku, w liczbach i w kodzie. Stuknięcie przypina podświetlenie.') + '</p>'
        + (spec.wzor.python ? '<div class="zw-h">' + _T('Ten sam rachunek w czystym Pythonie') + '</div>' + htmlKod('wz', kodIdx.wz) : '') + (spec.wzor.po ? '<p>' + spec.wzor.po + '</p>' : '');
      if (/^d\d+$/.test(k.k)) { const d = spec.kroki_dodatkowe[+k.k.slice(1)];
        // v90: najpierw rysunek + suwaki + liczby (razem), potem opis i kod
        const scena = d.rysunek ? '<div class="zw-scena"><svg class="zw-svg" data-rys="' + d.rysunek + '" role="img" aria-label="' + esc(d.tytul) + '"></svg>' + (d.podpis ? '<p class="zw-podpis">' + d.podpis + '</p>' : '') + '</div>' : '';
        const bok = (d.kontrolki ? '<div class="zw-ster">' + d.kontrolki.map(kk => htmlKontrolka(kk, st)).join('') + '</div>' : '') + (d.liczby ? '<div data-liczby="' + k.k + '">' + htmlLiczby(d.liczby) + '</div>' : '');
        h += (scena ? '<div class="zw-gora">' + scena + (bok ? '<div class="zw-bok">' + bok + '</div>' : '') + '</div>' : bok)
          + (d.intro ? '<p data-tpl="' + k.k + '-intro"></p>' : '') + (d.kod ? htmlKod(k.k, kodIdx[k.k]) : '') + (d.po ? '<p data-tpl="' + k.k + '-po"></p>' : ''); }
      if (k.k === 'wynika') h += '<div class="zw-strefy">' + spec.wynika.strefy.map((s, j) => '<div class="zw-strefa zw-' + (s.kolor || 'mid') + '" data-strefa="' + j + '"><i></i><p>' + s.html + '</p></div>').join('') + '</div>' + (spec.wynika.praktyka ? '<p>' + spec.wynika.praktyka + '</p>' : '');
      if (k.k === 'zad') h += spec.zadania.map((z, j) => '<div class="zw-zad" data-zad="' + j + '"><p>' + z.tresc + '</p>'
        + (z.odpowiedz !== undefined ? '<div class="zw-odp"><input type="text" inputmode="decimal" aria-label="' + _T('odpowiedź') + '" placeholder="' + _T('np. 2,5') + '"><button type="button" data-sprawdz="' + j + '">' + _T('Sprawdź') + '</button></div><p class="zw-stan" aria-live="polite"></p>' : '<p class="zw-stan" aria-live="polite"></p>')
        + (z.podpowiedz ? '<details class="zw-podp"><summary>' + _T('Podpowiedź') + '</summary><p>' + z.podpowiedz + '</p></details>' : '') + '</div>').join('');
      h += '<div class="zw-nawig">' + (i ? '<button type="button" data-idz="' + (i - 1) + '">← ' + esc(kroki[i - 1].t) + '</button>' : '<span></span>') + (i < kroki.length - 1 ? '<button type="button" data-idz="' + (i + 1) + '">' + esc(kroki[i + 1].t) + ' →</button>' : '') + '</div></div>';
    });
    box.innerHTML = h;
    ctx.kodIdx = kodIdx;
    podepnij(ctx);
    odswiez(ctx);
    box._zw = ctx;
  }

  function api(ctx, svg) {
    return {
      W: Math.max(320, Math.min(760, Math.round(svg.parentNode.clientWidth - 12 || 720))), K, el, pl,
      rozmiar(W, H) { svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('width', W); svg.setAttribute('height', H); svg.style.maxWidth = 'min(' + Math.round(W * 1.15) + 'px, ' + (65 * W / H).toFixed(1) + 'vh)'; },   // v91: najwyżej 1,15× i 65% wysokości okna
      przeciagaj(node, fn) {
        node.addEventListener('pointerdown', e0 => {
          e0.preventDefault(); const s = node.ownerSVGElement || svg;
          const ruch = e => { const r = s.getBoundingClientRect(), vb = s.viewBox.baseVal; fn((e.clientX - r.left) * vb.width / r.width, (e.clientY - r.top) * vb.height / r.height); odswiez(ctx, true); };
          const koniec = () => { window.removeEventListener('pointermove', ruch); window.removeEventListener('pointerup', koniec); window.removeEventListener('pointercancel', koniec); };
          window.addEventListener('pointermove', ruch); window.addEventListener('pointerup', koniec); window.addEventListener('pointercancel', koniec); ruch(e0);
        });
      },
      strzalki(node, fn, dwa) {
        node.addEventListener('keydown', e => {
          const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!d) return;
          e.preventDefault(); if (dwa) fn(d[0], d[1]); else fn(d[0] || d[1]); odswiez(ctx, true);
        });
      },
    };
  }

  // v90: żaden napis nie wychodzi poza rysunek — przesuń go do środka (zamiast ucinać „…lnia 4,86”)
  const wRamce = svg => { if (typeof window !== 'undefined' && window.LAB_RAMKA) window.LAB_RAMKA(svg); };   // js/lab-kolory.js
  function rysuj(ctx) {
    ctx.box.querySelectorAll('svg[data-rys]').forEach(svg => {
      if (!svg.parentNode.offsetParent && svg.parentNode.clientWidth === 0) { svg.dataset.brudny = '1'; return; }
      const f = ctx.model.rysunki[svg.dataset.rys]; if (!f) return;
      const a = document.activeElement, fk = a && svg.contains(a) ? a.getAttribute('data-fokus') : null;
      svg.textContent = ''; delete svg.dataset.brudny;
      try { f(svg, ctx.st, ctx.w, api(ctx, svg)); } catch (e) { console.error('zywe-wzory rysunek', e); }
      // v90: napisy leżące wprost w SVG przenosimy na wierzch — żadna linia nie przekreśla liczby ani etykiety (obwódka: CSS .zw-et/.zw-tick)
      [...svg.children].filter(t => t.tagName === 'text').forEach(t => svg.appendChild(t));
      [...svg.children].filter(g => g.tagName === 'g' && g.classList.contains('zw-ciagnij')).forEach(g => svg.appendChild(g));
      wRamce(svg);
      if (fk) { const n = svg.querySelector('[data-fokus="' + fk + '"]'); if (n) n.focus(); }
    });
  }

  function odswiez(ctx, zRysunku) {
    const { spec, model, st, box } = ctx;
    const w = ctx.w = model.policz(st);
    const T = (tpl, tryb) => wypelnij(tpl, w, tryb || 'txt');
    rysuj(ctx);
    const liczby = (sel, lista) => { const c = box.querySelector('[data-liczby="' + sel + '"]'); if (!c || !lista) return; c.querySelectorAll('.zw-liczba').forEach((d, i) => { d.querySelector('[data-t="et"]').innerHTML = T(lista[i].et); d.querySelector('[data-t="w"]').innerHTML = T(lista[i].w); const p = d.querySelector('[data-t="pod"]'); if (p) p.innerHTML = T(lista[i].pod); }); };
    liczby('glowne', spec.liczby);
    (spec.kroki_dodatkowe || []).forEach((d, i) => liczby('d' + i, d.liczby));
    const dod = box.querySelector('.zw-dodatek'); if (dod) dod.innerHTML = model.dodatek(st, w);
    // słowa: ocena (pierwsza pasująca) + akapity
    const oc = (spec.slowa.ocena || []).find(o => spelnia(o.gdy, w)), ocEl = box.querySelector('.zw-ocena');
    if (ocEl) { ocEl.className = 'zw-ocena zw-' + (oc ? oc.kolor || 'mid' : 'mid'); ocEl.innerHTML = oc ? T(oc.tekst) : ''; ocEl.hidden = !oc; }
    (spec.slowa.akapity || []).forEach((a, j) => { const p = box.querySelector('[data-tpl="slowa-' + j + '"]'); if (p) p.innerHTML = T(a); });
    const tp = (sel, tpl) => { const p = box.querySelector('[data-tpl="' + sel + '"]'); if (p && tpl) p.innerHTML = T(tpl); };
    if (spec.biblioteka) { tp('bib-intro', spec.biblioteka.intro); tp('bib-opis', spec.biblioteka.opis); }
    (spec.kroki_dodatkowe || []).forEach((d, i) => { tp('d' + i + '-intro', d.intro); tp('d' + i + '-po', d.po); });
    // kody
    ctx.kodyTpl.forEach((tpl, i) => { const linie = rozbierzKod(T(tpl, 'py')); ctx.kody[i] = linie; const pre = box.querySelector('pre.zw-kod[data-kod="' + i + '"]'); if (pre) pre.innerHTML = kodHtml(linie);
      const stan = box.querySelector('.zw-py-stan[data-kod="' + i + '"]'), out = box.querySelector('pre.zw-py-out[data-kod="' + i + '"]'); if (stan && stan.dataset.kodTxt && stan.dataset.kodTxt !== kodWykonaj(linie)) { stan.textContent = ''; stan.className = 'zw-py-stan'; out.hidden = true; delete stan.dataset.kodTxt; } });
    // wzór (TeX może zależeć od stanu, np. n albo n − 1)
    const wz = box.querySelector('.zw-wzor');
    if (wz && spec.wzor) { const t = [].concat(spec.wzor.tex).map(x => T(x, 'py')); const klucz = t.join('§'); if (wz.dataset.k !== klucz) { wz.dataset.k = klucz; wz.innerHTML = t.map(x => '<div class="zw-wzor-l">' + tex(x, true) + '</div>').join(''); } }
    // strefy „co z tego wynika”: zaznacz obecną sytuację
    if (spec.wynika) box.querySelectorAll('.zw-strefa').forEach((s, j) => { const g = spec.wynika.strefy[j].gdy; s.classList.toggle('teraz', !!g && spelnia(g, w)); });
    // zadania z warunkiem na stanie
    (spec.zadania || []).forEach((z, j) => { if (z.odpowiedz !== undefined) return; const d = box.querySelector('.zw-zad[data-zad="' + j + '"] .zw-stan'); if (!d) return;
      const ok = spelnia(z.warunek, w); d.innerHTML = (ok ? '✓ ' + T(z.ok || _T('Udało się!')) + ' ' : _T('teraz:') + ' ') + T(z.stan || ''); d.classList.toggle('ok', ok); if (ok) ctx.zrobione = (ctx.zrobione || new Set()).add(j); });
    zastosujHl(ctx);
  }

  function zastosujHl(ctx) {
    const box = ctx.box; box.querySelectorAll('.zw-on').forEach(e => e.classList.remove('zw-on'));
    if (!ctx.hl) return;
    box.querySelectorAll('[data-cz]').forEach(e => { if (e.getAttribute('data-cz').split(' ').includes(ctx.hl)) e.classList.add('zw-on'); });
    box.querySelectorAll('[data-czesc="' + ctx.hl + '"]').forEach(e => e.classList.add('zw-on'));
  }

  function synchronizuj(ctx) {   // kontrolki ← stan (po akcji, „zgadnij”, resecie)
    const kontrolki = [].concat(ctx.spec.kontrolki || [], ...(ctx.spec.kroki_dodatkowe || []).map(k => k.kontrolki || []));
    kontrolki.forEach(k => { if (!k.param) return; const v = ctx.st[k.param];
      ctx.box.querySelectorAll('[data-p="' + k.param + '"]').forEach(n => {
        if (n.type === 'range') { const i = k.wartosci ? Math.max(0, k.wartosci.findIndex(x => +x === +v)) : v; n.value = i; n.nextElementSibling.textContent = pl(k.wartosci ? +k.wartosci[i] : +v) + (k.jednostka || ''); }
        else if (n.type === 'checkbox') n.checked = !!+v;
        else n.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v) === String(v)));
      }); });
  }

  function idzDo(ctx, i) {
    ctx.box.querySelectorAll('.zw-kroki [data-krok]').forEach(b => b.setAttribute('aria-selected', String(+b.dataset.krok === i)));
    ctx.box.querySelectorAll('.zw-krok').forEach(d => { d.hidden = +d.dataset.krok !== i; });
    ctx.krok = i; rysuj(ctx); zastosujHl(ctx);
  }

  let pyFn = null;
  async function uruchomPy(kod) {
    const p = await (typeof pyodideReadyPromise !== 'undefined' ? pyodideReadyPromise : window.pyodideReadyPromise);
    if (!p) throw new Error(_T('Python nie wystartował'));
    if (typeof zapewnijPakietyDlaKodu === 'function') await zapewnijPakietyDlaKodu(p, kod);   // scikit-learn / statsmodels / zbiory — wspólne dla Laboratorium
    if (!pyFn) {
      await p.runPythonAsync('def _zw_uruchom(kod):\n    import io, contextlib, json\n    buf = io.StringIO(); blad = None\n    try:\n        with contextlib.redirect_stdout(buf):\n            exec(compile(kod, "<zywy-wzor>", "exec"), {"__name__": "__zw__"})\n    except Exception as e:\n        blad = type(e).__name__ + ": " + str(e)\n    return json.dumps({"out": buf.getvalue(), "blad": blad})\n');
      pyFn = p.globals.get('_zw_uruchom');
    }
    return JSON.parse(pyFn(kod));
  }
  const norm = s => String(s).split('\n').map(l => l.replace(/\s+$/, '').replace(/-(0\.0+)(?![\d.])/g, '$1')).join('\n').trim();   // 16.11: „-0.00” = „0.00” (znak zera z obliczeń)

  function podepnij(ctx) {
    const { box, st, model } = ctx;
    box.addEventListener('input', e => {
      const n = e.target; if (!n.dataset || !n.dataset.p) return; const p = n.dataset.p;
      const k = [].concat(ctx.spec.kontrolki || [], ...(ctx.spec.kroki_dodatkowe || []).map(x => x.kontrolki || [])).find(x => x.param === p);
      if (n.type === 'range') { const v = k && k.wartosci ? +k.wartosci[+n.value] : +n.value; st[p] = v; n.nextElementSibling.textContent = pl(v) + ((k && k.jednostka) || ''); }
      else if (n.type === 'checkbox') st[p] = n.checked ? 1 : 0;
      else return;
      if (model.zmiana) model.zmiana(st, p);
      odswiez(ctx);
    });
    box.addEventListener('click', e => {
      const t = e.target.closest ? e.target.closest('button, [data-czesc]') : null; if (!t || !box.contains(t)) return;
      if (t.dataset.czesc) { if (ctx.pin && ctx.hl === t.dataset.czesc) { ctx.pin = false; ctx.hl = ''; } else { ctx.pin = true; ctx.hl = t.dataset.czesc; } zastosujHl(ctx); return; }
      const seg = t.closest('.zw-seg');
      if (seg) { const p = seg.dataset.p, raw = t.dataset.v; st[p] = isNaN(+raw) ? raw : +raw; seg.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === t)); if (model.zmiana) model.zmiana(st, p); odswiez(ctx); return; }
      if (t.dataset.akcja) { const f = model.akcje && model.akcje[t.dataset.akcja]; if (f) { f(st); synchronizuj(ctx); odswiez(ctx); } return; }
      if (t.dataset.krok !== undefined && t.closest('.zw-kroki')) { idzDo(ctx, +t.dataset.krok); return; }
      if (t.dataset.idz !== undefined) { idzDo(ctx, +t.dataset.idz); const nav = box.querySelector('.zw-kroki'); if (nav && nav.getBoundingClientRect().top < 0) nav.scrollIntoView({ block: 'start', behavior: 'smooth' }); return; }
      if (t.dataset.zgad !== undefined) {
        const P = ctx.spec.przewidz, i = +t.dataset.zgad;
        if (P.ustaw) { const u = JSON.parse(JSON.stringify(P.ustaw)); Object.assign(st, u); Object.keys(u).forEach(p => model.zmiana && model.zmiana(st, p)); synchronizuj(ctx); odswiez(ctx); }
        box.querySelectorAll('[data-zgad]').forEach(b => { b.classList.toggle('zw-ok', +b.dataset.zgad === P.poprawna); b.classList.toggle('zw-zle', b === t && i !== P.poprawna); });
        box.querySelector('.zw-werdykt').innerHTML = (i === P.poprawna ? '✓ ' + _T('Dobrze.') + ' ' : _T('Nie tym razem.') + ' ') + wypelnij(P.wyjasnienie, ctx.w, 'txt'); return;
      }
      if (t.dataset.sprawdz !== undefined) {
        const j = +t.dataset.sprawdz, z = ctx.spec.zadania[j], zad = t.closest('.zw-zad'), inp = zad.querySelector('input'), stan = zad.querySelector('.zw-stan');
        const v = parseFloat(String(inp.value).replace(',', '.').replace('−', '-')), ok = !isNaN(v) && Math.abs(v - z.odpowiedz) <= (z.tolerancja || 0.01);
        stan.innerHTML = isNaN(v) ? _T('Wpisz liczbę (przecinek albo kropka).') : (ok ? '✓ ' + (z.ok || _T('Dobrze!')) + ' ' : '✗ ' + _T('Jeszcze nie.') + ' ') + (ok || z.pokaz_po_bledzie ? (z.wyjasnienie || '') : '');
        stan.classList.toggle('ok', ok); return;
      }
      if (t.classList.contains('zw-py')) {
        const i = +t.dataset.kod, linie = ctx.kody[i], kod = kodWykonaj(linie), ocz = kodOczekiwane(linie);
        const stan = box.querySelector('.zw-py-stan[data-kod="' + i + '"]'), out = box.querySelector('pre.zw-py-out[data-kod="' + i + '"]');
        stan.className = 'zw-py-stan'; stan.textContent = _T('Uruchamiam Pythona… (pierwszy raz może potrwać)'); stan.dataset.kodTxt = kod; t.disabled = true;
        uruchomPy(kod).then(r => {
          out.hidden = false; out.textContent = (r.out || '') + (r.blad ? '\n' + r.blad : '');
          const zgodne = !r.blad && norm(r.out) === norm(ocz);
          stan.className = 'zw-py-stan ' + (zgodne ? 'ok' : 'zle'); stan.textContent = r.blad ? '✗ ' + _T('błąd Pythona') : (zgodne ? '✓ ' + _T('Python wypisał dokładnie to samo, co policzyła strona') : '≠ ' + _T('wydruk różni się od podglądu (porównaj linie)'));
        }).catch(err => { stan.className = 'zw-py-stan zle'; stan.textContent = _T('Python niedostępny:') + ' ' + (err && err.message || err); }).finally(() => { t.disabled = false; });
      }
    });
    box.addEventListener('mouseover', e => { if (ctx.pin) return; const c = e.target.closest ? e.target.closest('[data-czesc]') : null; const n = c && box.contains(c) ? c.dataset.czesc : ''; if (n !== ctx.hl) { ctx.hl = n; zastosujHl(ctx); } });
    box.addEventListener('mouseleave', () => { if (!ctx.pin && ctx.hl) { ctx.hl = ''; zastosujHl(ctx); } });
    let tm; window.addEventListener('resize', () => { clearTimeout(tm); tm = setTimeout(() => { if (box.isConnected && box.offsetParent) rysuj(ctx); }, 150); });
  }

  // leniwe budowanie: przy pierwszym rozwinięciu <details class="zw">
  if (typeof document !== 'undefined') document.addEventListener('toggle', e => {
    const d = e.target; if (!d.classList || !d.classList.contains('zw') || !d.open) return;
    const body = d.querySelector('.zw-body'); if (!body) return;
    if (!body.dataset.gotowe) { body.dataset.gotowe = '1'; zbuduj(body, d.dataset.zw); } else if (body._zw) rysuj(body._zw);
  }, true);

  // 16.10: w haśle już nie rozwijany panel, tylko przycisk — symulacja otwiera się w Laboratorium → Żywe wzory
  // (klik obsługuje js/laboratorium.js: .lab-otworz-zw → otworzLaboratorium('zywe', klucz)).
  const przycisk = c => { const zz = c ? specyDla(c.id) : [];
    const kl = window.KLOCKARNIA && window.KLOCKARNIA.przycisk ? window.KLOCKARNIA.przycisk(c) : '';   // 18.12: „🧱 Ułóż w Klockarni” (js/klockarnia-tresc.js)
    if (!zz.length) return kl;
    return kl + zz.map(z => '<div class="lab-zw-wejscie"><button type="button" class="lab-otworz-zw" data-zw="' + esc(z.id) + '">' + _T('🔬 Otwórz w Laboratorium') + '</button>'
      + '<span>' + _T(/^mat-/.test(z.id) ? 'Matematyka' : 'Żywy wzór') + ' — ' + esc(z.spec.zajawka || _T('obraz → słowa → biblioteka → wzór → wniosek → zadanie')) + '</span></div>').join(''); };
  const html = c => przycisk(c);

  // dla testów (node / Playwright): kody z liczbami dla podanego stanu
  function kodyTestowe(id, ustaw, akcje) {
    const zn = specDla(id), spec = zn.spec, model = MODELE[spec.model], st = model.start(spec);
    [].concat(spec.kontrolki || [], ...(spec.kroki_dodatkowe || []).map(k => k.kontrolki || [])).forEach(k => { if (k.param && st[k.param] === undefined) st[k.param] = k.wartosc; });
    (akcje || []).forEach(a => model.akcje[a](st));
    if (ustaw) { Object.assign(st, JSON.parse(JSON.stringify(ustaw))); Object.keys(ustaw).forEach(p => model.zmiana && model.zmiana(st, p)); }
    const w = model.policz(st), kody = [];
    const dod = (nazwa, tpl) => { if (!tpl) return; const l = rozbierzKod(wypelnij(tpl, w, 'py')); kody.push({ nazwa, kod: kodWykonaj(l), oczekiwane: kodOczekiwane(l) }); };
    if (spec.biblioteka) dod('biblioteka', spec.biblioteka.kod); if (spec.wzor) dod('python', spec.wzor.python);
    (spec.kroki_dodatkowe || []).forEach((d, i) => dod('dodatkowy-' + i, d.kod));
    const teksty = [];
    (spec.slowa.akapity || []).forEach(a => teksty.push(wypelnij(a, w, 'txt'))); (spec.slowa.ocena || []).forEach(o => { if (spelnia(o.gdy, w)) teksty.push('[ocena] ' + wypelnij(o.tekst, w, 'txt')); });
    (spec.liczby || []).concat(...(spec.kroki_dodatkowe || []).map(d => d.liczby || [])).forEach(l => teksty.push('[liczba] ' + wypelnij(l.et + ' | ' + l.w + ' | ' + (l.pod || ''), w, 'txt')));
    [spec.przewidz && spec.przewidz.wyjasnienie, spec.biblioteka && spec.biblioteka.intro, spec.biblioteka && spec.biblioteka.opis, ...[].concat(spec.wzor ? spec.wzor.tex : []),
      ...(spec.kroki_dodatkowe || []).flatMap(d => [d.intro, d.po]), ...(spec.zadania || []).flatMap(z => [z.stan, z.ok])].filter(Boolean).forEach(t => teksty.push('[inne] ' + wypelnij(t, w, 'txt')));
    return { kody, w, teksty };
  }

  // zbuduj(box, id) — Laboratorium → Żywe wzory buduje symulację na całą szerokość (16.10)
  window.ZyweWzory = { html, przycisk, MODELE, STAT, wypelnij, spelnia, kodyTestowe, specDla, specyDla, zbuduj, rysuj,
    pom: { _T, _F, el, esc, pl, py, fix, K, pysum, sum, mean, lgam, ibeta, tcdf, tppf, tex } };   // pom: dla js/zywe-wzory-2.js i js/lab-matematyka.js
})();
