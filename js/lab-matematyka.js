// LABORATORIUM → 📐 MATEMATYKA (19.10) — matematyka pod DA/ML na tym samym silniku co Żywe wzory (js/zywe-wzory.js):
//   pasek rozwijanych grup → pojęcie na całą szerokość (ZyweWzory.zbuduj). Kroki: Obraz → Słowami → To samo w NumPy →
//   Wzór i czysty Python → Co z tego wynika → Zadanie; pod spodem „🧰 Ćwicz w Piaskownicy (NumPy)” z aktualnymi liczbami.
// Pojęcia rejestrowane w window.ZYWE_WZORY pod kluczami „mat-…” (MODELE w ZyweWzory.MODELE); spec.piaskownica(w) →
// ustawienia Piaskownicy (LabPiaskownica.przygotuj). Hash: #laboratorium/matematyka[/mat-…].
// Liczby z „NumPy” i „czystego Pythona” sprawdzane w venv (numpy 1.26.4) dla siatki ustawień — jak Żywe wzory.
(function () {
  'use strict';
  const LK = window.LAB_KOLORY;   // wspólna paleta rysunków Laboratorium (js/lab-kolory.js)
  const Z = window.ZyweWzory; if (!Z || !Z.pom) return;
  const { el, pl, py, K, esc, sum } = Z.pom;
  const R = String.raw, M = Z.MODELE, REJ = window.ZYWE_WZORY = window.ZYWE_WZORY || {};
  // EN (runda 10): napisy składane w JS → _T / _F (słownik data/en/ui-lab-matematyka.js, EN_UI.teksty); treść pojęć → nakładka
  // window.EN_LAB_MAT[id] (ten sam plik) nakładana JEZYK.polacz jak nakładki haseł. Po polsku wszystko bez zmian.
  const EN = !!(window.JEZYK && window.JEZYK.en), _T = s => EN ? window.JEZYK.T(s) : s;
  const _F = (wzor, ...a) => _T(wzor).replace(/\{(\d)\}/g, (m, i) => a[+i]);   // szablon z {0}, {1}… — tłumaczony w całości
  const dodaj = (id, model, mdl, spec) => { M[model] = mdl; const n = EN && window.EN_LAB_MAT && window.EN_LAB_MAT[id]; REJ[id] = Object.assign({ model }, n ? window.JEZYK.polacz(spec, n) : spec); };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  // repr() liczby zmiennoprzecinkowej z Pythona (1.0, -0.0, 0.25) i np.round (rint: remis → parzysta)
  const pyR = v => Object.is(v, -0) ? '-0.0' : (Number.isInteger(v) && Math.abs(v) < 1e16 ? v.toFixed(1) : String(v));
  const rint = v => { const f = Math.floor(v), r = v - f; if (r === 0.5) return f % 2 === 0 ? f : f + 1; const m = Math.round(v); return m === 0 ? (v < 0 || Object.is(v, -0) ? -0 : 0) : m; };
  const npRound = (v, d) => { const s = Math.pow(10, d); return rint(v * s) / s; };
  const lst = a => '[' + a.join(', ') + ']';

  // ---------- płaszczyzna 2D (kratka co 1, osie, strzałki) ----------
  function plaszczyzna(svg, api, Rz, o) {
    o = o || {}; const W = api.W, S = Math.min(W - 16, o.S || 420), H = S + 8; api.rozmiar(W, H);
    const cx = W / 2, cy = H / 2, k = (S / 2 - 16) / Rz;
    const sx = v => cx + v * k, sy = v => cy - v * k, ix = X => (X - cx) / k, iy = Y => (cy - Y) / k;
    for (let v = -Rz; v <= Rz; v++) {
      svg.appendChild(el('line', { x1: sx(v), x2: sx(v), y1: sy(-Rz), y2: sy(Rz), stroke: v ? K.line : K.muted, 'stroke-width': v ? 0.6 : 1.4 }));
      svg.appendChild(el('line', { x1: sx(-Rz), x2: sx(Rz), y1: sy(v), y2: sy(v), stroke: v ? K.line : K.muted, 'stroke-width': v ? 0.6 : 1.4 }));
      if (v && (Rz <= 6 || v % 2 === 0)) { svg.appendChild(el('text', { x: sx(v), y: sy(0) + 14, 'text-anchor': 'middle', class: 'zw-tick' }, pl(v))); svg.appendChild(el('text', { x: sx(0) - 5, y: sy(v) + 4, 'text-anchor': 'end', class: 'zw-tick' }, pl(v))); }
    }
    const defs = el('defs'); svg.appendChild(defs); const markery = {};
    const grot = kol => { if (markery[kol]) return markery[kol]; const id = 'zwm' + Math.random().toString(36).slice(2, 8); const m = el('marker', { id, viewBox: '0 0 10 10', refX: 8.5, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' });
      m.appendChild(el('path', { d: 'M0 0L10 5L0 10z', fill: kol })); defs.appendChild(m); return (markery[kol] = id); };
    const strzalka = (x0, y0, x1, y1, kol, a) => svg.appendChild(el('line', Object.assign({ x1: sx(x0), y1: sy(y0), x2: sx(x1), y2: sy(y1), stroke: kol, 'stroke-width': 3, 'marker-end': Math.hypot(x1 - x0, y1 - y0) > 0.05 ? 'url(#' + grot(kol) + ')' : null }, a || {})));
    // uchwyt końca wektora (przeciąganie po kratce, strzałki klawiatury)
    const uchwyt = (x, y, kol, et, fokus, ustaw, cz, dopisek) => {
      const g = el('g', { tabindex: 0, role: 'button', class: 'zw-ciagnij', 'data-fokus': fokus, 'aria-label': et + ' = (' + x + ', ' + y + '); ' + _T('strzałki przesuwają') });
      g.appendChild(el('circle', { cx: sx(x), cy: sy(y), r: 11, fill: kol, 'fill-opacity': 0.25, stroke: kol, 'stroke-width': 2, 'data-cz': cz || '' }));
      // etykieta ZA końcem strzałki (w kierunku od początku układu) — nie wchodzi na strzałkę ani na linie od (0, 0)
      const dl = Math.hypot(x, y) || 1, ux = x / dl, uy = y / dl;
      g.appendChild(el('text', { x: sx(x) + ux * 19, y: sy(y) - uy * 19 + 5, 'text-anchor': ux > 0.35 ? 'start' : (ux < -0.35 ? 'end' : 'middle'), class: 'zw-et', fill: kol, 'data-cz': cz || '' }, et + (dopisek ? '  ' + dopisek : '')));
      api.przeciagaj(g, (X, Y) => ustaw(clamp(Math.round(ix(X)), -Rz, Rz), clamp(Math.round(iy(Y)), -Rz, Rz)));
      api.strzalki(g, (dx, dy) => ustaw(clamp(x + dx, -Rz, Rz), clamp(y + dy, -Rz, Rz)), true);
      svg.appendChild(g);
    };
    // etykieta odcinka: w połowie, odsunięta prostopadle o `od` px (strona: +1 / −1; domyślnie dalej od (0, 0)), z jasną obwódką (.zw-et)
    const etykietaOdcinka = (x0, y0, x1, y1, tekst, kol, cz, strona, od) => {
      const mx = (sx(x0) + sx(x1)) / 2, my = (sy(y0) + sy(y1)) / 2, dx = sx(x1) - sx(x0), dy = sy(y1) - sy(y0), dl = Math.hypot(dx, dy) || 1;
      let nx = -dy / dl, ny = dx / dl; if (strona === undefined) { if ((mx - cx) * nx + (my - cy) * ny < 0) { nx = -nx; ny = -ny; } } else if (strona < 0) { nx = -nx; ny = -ny; }
      od = od || 16;
      svg.appendChild(el('text', { x: mx + nx * od, y: my + ny * od + 4 + (ny > 0.5 ? 4 : 0), 'text-anchor': nx > 0.35 ? 'start' : (nx < -0.35 ? 'end' : 'middle'), class: 'zw-et', fill: kol, 'data-cz': cz || '' }, tekst));
    };
    // etykieta końca strzałki: za grotem, w kierunku od (0, 0)
    const etykietaKonca = (x, y, tekst, kol, cz, od) => { const dl = Math.hypot(x, y) || 1, ux = x / dl, uy = y / dl; od = od || 16;
      svg.appendChild(el('text', { x: sx(x) + ux * od, y: sy(y) - uy * od + 5, 'text-anchor': ux > 0.35 ? 'start' : (ux < -0.35 ? 'end' : 'middle'), class: 'zw-et', fill: kol, 'data-cz': cz || '' }, tekst)); };
    return { sx, sy, ix, iy, k, strzalka, uchwyt, etykietaOdcinka, etykietaKonca, W, H, cx, cy };
  }

  // ════════════════════ M1. WEKTOR I DŁUGOŚĆ (NORMA) ════════════════════
  dodaj('mat-wektor', 'm_wektor', {
    start: () => ({ x: 3, y: 4, ux: -2, uy: 1, pokazU: 1 }),
    akcje: { reset: st => { st.x = 3; st.y = 4; st.ux = -2; st.uy = 1; } },
    policz(st) {
      const x = st.x, y = st.y, ux = st.ux, uy = st.uy, n2 = Math.sqrt(x * x + y * y), n1 = Math.abs(x) + Math.abs(y), dx = x - ux, dy = y - uy, d = Math.sqrt(dx * dx + dy * dy);
      return { x, y, ux, uy, n2, n1, l1_minus: n1 - n2, d, d1: Math.abs(dx) + Math.abs(dy), dx, dy, kat: Math.atan2(y, x) * (180 / Math.PI), pokazU: +st.pokazU,
        jx: x / n2, jy: y / n2, jedn: lst([npRound(x / n2, 3), npRound(y / n2, 3)].map(pyR)), kw: x * x + y * y, na_osi: x === 0 || y === 0 ? 1 : 0, piaskownica_v: x + ', ' + y };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const P = plaszczyzna(svg, api, 6);
        // v90: jeden obiekt = jeden kolor. v (strzałka, kółko, litera, |v|) — czarny; u — fioletowy; odległość — czerwona kreskowana;
        // składowa x (niebieska) odsunięta 5 px od osi i pogrubiona, żeby nie znikała na osi; y — zielona.
        const odsun = w.y >= 0 ? 5 : -5;
        svg.appendChild(el('line', { x1: P.sx(0), y1: P.sy(0) + odsun, x2: P.sx(w.x), y2: P.sy(0) + odsun, stroke: K.blue, 'stroke-width': 3.5, 'stroke-dasharray': '7 4', 'stroke-linecap': 'round', 'data-cz': 'x' }));
        svg.appendChild(el('line', { x1: P.sx(w.x), y1: P.sy(0), x2: P.sx(w.x), y2: P.sy(w.y), stroke: K.moss, 'stroke-width': 3, 'stroke-dasharray': '7 4', 'data-cz': 'y' }));
        if (w.x) svg.appendChild(el('text', { x: P.sx(w.x / 2), y: P.sy(0) + (w.y >= 0 ? 30 : -22), 'text-anchor': 'middle', class: 'zw-et', fill: K.blue, 'data-cz': 'x' }, 'x = ' + w.x));
        if (w.y) svg.appendChild(el('text', { x: P.sx(w.x) + (w.x >= 0 ? 10 : -10), y: P.sy(w.y / 2) + 4, 'text-anchor': w.x >= 0 ? 'start' : 'end', class: 'zw-et', fill: K.moss, 'data-cz': 'y' }, 'y = ' + w.y));
        if (w.pokazU) {
          P.strzalka(0, 0, w.ux, w.uy, LK.fioletowy, { 'data-cz': 'u' });
          if (w.d > 0) {
            svg.appendChild(el('line', { x1: P.sx(w.ux), y1: P.sy(w.uy), x2: P.sx(w.x), y2: P.sy(w.y), stroke: LK.czerwony, 'stroke-width': 3, 'stroke-dasharray': '9 5', 'stroke-linecap': 'round', 'data-cz': 'd' }));
            P.etykietaOdcinka(w.ux, w.uy, w.x, w.y, _T('odległość') + ' ' + pl(w.d, 2), LK.czerwony, 'd', undefined, 18);
          }
          P.uchwyt(w.ux, w.uy, LK.fioletowy, 'u', 'u', (a, b) => { st.ux = a; st.uy = b; }, 'u');
        }
        P.strzalka(0, 0, w.x, w.y, K.ink, { 'data-cz': 'n2' });
        // |v| po stronie strzałki przeciwnej do schodka x–y (schodek leży „pod” v, napis — „nad”)
        // |v| przy literze v, za grotem — tam nie ma żadnych linii
        P.uchwyt(w.x, w.y, K.ink, 'v', 'v', (a, b) => { if (a === 0 && b === 0) a = 1; st.x = a; st.y = b; }, 'v', '|v| = ' + pl(w.n2, 2));
      },
    },
  }, {
    takze: ['pojecie-wektor', 'pojecie-odleglosc'],
    zajawka: 'strzałka na kratce: współrzędne, długość z Pitagorasa, odległość dwóch punktów (kNN, k-means)',
    lead: 'Wektor to strzałka: „idź 3 kratki w prawo i 4 w górę”. W ML każdy wiersz danych jest takim wektorem — klient = (wiek, wydatki, liczba wizyt). Długość strzałki (norma) i odległość między dwiema strzałkami to podstawa kNN, k-means i regularyzacji.',
    przewidz: { pytanie: 'Strzałka idzie 3 w prawo i 4 w górę. Jak jest długa?', opcje: ['7', '5', '12'], poprawna: 1, ustaw: { x: 3, y: 4 },
      wyjasnienie: 'Długość to przeciwprostokątna trójkąta o bokach 3 i 4: √(3² + 4²) = √25 = <b>5</b>. 7 to suma kroków „po kratkach” (norma L1) — też się przydaje, ale to nie długość strzałki.' },
    obraz_tytul: 'przeciągaj koniec wektora v (i drugiego wektora u)',
    obraz_opis: 'Wektor v na kratce ze składowymi x i y oraz drugi wektor u i odległość między ich końcami',
    podpis: '<b class="k-czarny">Czarna strzałka</b> = v (z czarnym kółkiem na końcu). <b class="k-niebieski">Niebieska</b> i <b class="k-zielony">zielona</b> przerywana = ile w prawo i ile w górę (składowe) — razem z v tworzą trójkąt prostokątny. <b class="k-fioletowy">Fioletowa strzałka</b> = drugi wektor u, <b class="k-czerwony">czerwona kreskowana linia</b> = odległość między końcami v i u. <b>Kółka na końcach strzałek przeciągasz myszką</b> (albo strzałkami na klawiaturze).',
    kontrolki: [
      { param: 'pokazU', typ: 'pole', wartosc: 1, etykieta: 'pokaż drugi wektor u i odległość' },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ v = (3, 4), u = (−2, 1)' },
    ],
    liczby: [
      { et: 'v', w: '({{x}}, {{y}})', pod: 'kąt z osią x: {{kat|1}}°', cz: 'x' },
      { et: 'długość |v| (L2)', w: '{{n2|3}}', pod: '√({{x}}² + {{y}}²) = √{{kw}}', cz: 'n2' },
      { et: 'suma kroków |x| + |y| (L1)', w: '{{n1}}', pod: 'zawsze ≥ długości', cz: 'n1' },
      { et: 'odległość v ↔ u', w: '{{d|3}}', pod: 'u = ({{ux}}, {{uy}})', cz: 'd' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'na_osi', rowne: 1 }, kolor: 'mid', tekst: '<b>v leży na osi</b> — długość i suma kroków są równe ({{n1}}): idziesz tylko w jednym kierunku, nie ma „skrótu na ukos”.' },
        { kolor: 'good', tekst: '<b>Skrót na ukos jest krótszy:</b> strzałka ma {{n2|2}}, a droga „po kratkach” {{n1}} (o {{l1_minus|2}} więcej).' },
      ],
      akapity: [
        '<b>Sens.</b> v = ({{x}}, {{y}}) to przepis na drogę: {{x}} w poziomie, {{y}} w pionie. Długość mierzymy jak przekątną prostokąta — z twierdzenia Pitagorasa: √({{x}}² + {{y}}²) = {{n2|3}}.',
        '<b>Odległość dwóch punktów</b> to długość wektora różnicy: v − u = ({{dx}}, {{dy}}), więc odległość = {{d|3}}. Tak kNN szuka „najbliższych sąsiadów”, a k-means — najbliższego środka grupy. Przy wielu cechach liczy się tak samo, tylko kwadratów jest więcej.',
        '<b>Dwie miary długości.</b> L2 (strzałka, „jak leci wrona”) i L1 (po kratkach, „jak jedzie taksówka po ulicach”). Ridge karze wagi za L2, Lasso za L1 — dlatego Lasso potrafi wyzerować wagę.',
        '<b>Uwaga na skale.</b> Jeśli jedna cecha to wiek (20–70), a druga dochód (2000–20000), odległość liczy prawie sam dochód. Dlatego przed kNN i k-means cechy się skaluje (StandardScaler).',
      ],
    },
    biblioteka: {
      tytul: 'To samo w NumPy',
      intro: 'W NumPy wektor to tablica 1D, a długość liczy <code>np.linalg.norm</code>:',
      kod: R`import numpy as np

v = np.array([{{x}}, {{y}}])  #@x y
print(f"długość |v| = {np.linalg.norm(v):.3f}")  #@n2
#> długość |v| = {{n2|3}}
print(f"suma kroków (L1) = {np.linalg.norm(v, 1):.3f}")  #@n1
#> suma kroków (L1) = {{n1|3}}
print("wektor jednostkowy:", (v / np.linalg.norm(v)).round(3).tolist())
#> wektor jednostkowy: {{jedn}}
u = np.array([{{ux}}, {{uy}}])  #@u
print(f"odległość |v − u| = {np.linalg.norm(v - u):.3f}")  #@d
#> odległość |v − u| = {{d|3}}`,
      opis: 'Wektor jednostkowy (v podzielone przez długość) ma długość 1 i ten sam kierunek — tak normalizuje <code>sklearn.preprocessing.normalize</code>. Odległości wielu punktów naraz: <code>from sklearn.metrics import pairwise_distances</code> albo <code>scipy.spatial.distance.cdist</code>.',
    },
    wzor: {
      tex: [R`\cz{n2}{\lVert v\rVert_2} = \sqrt{\cz{x}{x}^2 + \cz{y}{y}^2} \qquad \cz{n1}{\lVert v\rVert_1} = |x| + |y| \qquad \cz{d}{d(v, u)} = \lVert v - \cz{u}{u} \rVert_2`,
        R`\sqrt{ {{x}}^2 + {{y}}^2 } = \sqrt{ {{kw}} } = {{n2|3}} \qquad d = {{d|3}}`],
      legenda: [
        ['x', R`x`, 'ile w poziomie (niebieska przerywana)'], ['y', R`y`, 'ile w pionie (zielona przerywana)'],
        ['n2', R`\lVert v\rVert_2`, 'długość strzałki (norma L2)'], ['n1', R`\lVert v\rVert_1`, 'droga po kratkach (norma L1)'],
        ['u', R`u`, 'drugi wektor (fioletowy)'], ['d', R`d(v,u)`, 'odległość końców (czerwona kreska)'],
      ],
      python: R`import math

v = [{{x}}, {{y}}]  #@x y
dlugosc = math.sqrt(v[0] ** 2 + v[1] ** 2)     # Pitagoras  #@n2
u = [{{ux}}, {{uy}}]  #@u
odl = math.sqrt(sum((a - b) ** 2 for a, b in zip(v, u)))  #@d
print(f"{dlugosc:.3f} {odl:.3f}")
#> {{n2|3}} {{d|3}}`,
    },
    wynika: {
      strefy: [
        { kolor: 'good', html: '<b>Odległość</b> = podobieństwo: małe = podobne wiersze (kNN, k-means, rekomendacje „klienci podobni do Ciebie”).' },
        { kolor: 'mid', html: '<b>Długość wag</b> = „siła” modelu: Ridge karze Σw² (L2), Lasso Σ|w| (L1).' },
        { kolor: 'bad', html: '<b>Bez skalowania</b> odległość liczy prawie tylko cecha o największych liczbach.' },
      ],
      praktyka: '<b>W praktyce ML:</b> <code>KNeighborsClassifier</code> i <code>KMeans</code> liczą właśnie odległość L2 (parametr <code>metric</code> / <code>p=1</code> zmienia na L1); dlatego zawsze w Pipeline ze <code>StandardScaler</code>. Długość wektora wag pojawia się w regularyzacji (<code>Ridge(alpha)</code>, <code>Lasso(alpha)</code>), a wektor jednostkowy — przy podobieństwie tekstów (cosinus). <i>Dalej:</i> iloczyn skalarny i kąt między wektorami.',
    },
    zadania: [
      { tresc: '<b>A.</b> Ustaw v o długości DOKŁADNIE 5, z obiema współrzędnymi różnymi od zera — ale inny niż (3, 4).', warunek: [{ w: 'kw', rowne: 25 }, { w: 'na_osi', rowne: 0 }, { lub: [{ w: 'x', od: -10, do: 3 }, { w: 'x', od: 3.5 }, { w: 'y', od: -10, do: 4 }, { w: 'y', od: 4.5 }] }], stan: 'v = ({{x}}, {{y}}) · |v| = {{n2|3}}', ok: 'Ta sama długość, inny kierunek.', podpowiedz: 'Zamień miejscami 3 i 4 albo zmień znak.' },
      { tresc: '<b>B.</b> Ustaw v tak, żeby droga po kratkach (L1) była dłuższa od strzałki (L2) o co najmniej 2.', warunek: { w: 'l1_minus', od: 2 }, stan: 'L1 − L2 = {{l1_minus|2}}', ok: 'Największa różnica jest „na ukos” (pod 45°).', podpowiedz: 'Spróbuj (4, 4) albo (−5, 5).' },
      { tresc: '<b>C.</b> Ile wynosi długość wektora (6, 8)?', odpowiedz: 10, tolerancja: 0.001, wyjasnienie: '√(36 + 64) = √100 = 10 — to (3, 4) dwa razy dłuższe.', podpowiedz: 'Pitagoras: pierwiastek z sumy kwadratów.' },
    ],
    piaskownica: w => ({ tryb: 'kroki', zbiory: [{ nazwa: 'v', rodz: 'n', tekst: w.x + ', ' + w.y }], kroki: [{ op: 'n_linalg', p: { fn: 'norm' }, cel: 'v' }] }),
  });

  // ════════════════════ M1b. NORMY Lp I ODLEGŁOŚĆ MINKOWSKIEGO (v93: L1, L2, L3, L∞; parametr p w kNN) ════════════════════
  const LP_P = { 1: 1, 1.5: 1.5, 2: 2, 3: 3, 4: 4, inf: Infinity };
  const lpNorma = (x, y, p) => p === Infinity ? Math.max(Math.abs(x), Math.abs(y)) : (x === 0 && y === 0 ? 0 : Math.pow(Math.pow(Math.abs(x), p) + Math.pow(Math.abs(y), p), 1 / p));
  dodaj('mat-norma-lp', 'm_norma_lp', {
    start: () => ({ x: 4, y: 3, p: 3 }),
    akcje: { reset: st => { st.x = 4; st.y = 3; } },
    policz(st) {
      const x = st.x, y = st.y, pk = String(st.p), p = LP_P[pk] !== undefined ? LP_P[pk] : 2, n = lpNorma(x, y, p);
      const n1 = lpNorma(x, y, 1), n2 = lpNorma(x, y, 2), n3 = lpNorma(x, y, 3), ninf = lpNorma(x, y, Infinity);
      const ax = Math.abs(x), ay = Math.abs(y), mx = Math.max(ax, ay), mn = Math.min(ax, ay);
      return { x, y, p: pk, p_txt: pk === 'inf' ? '∞' : pl(p), p_py: pk === 'inf' ? 'np.inf' : py(p), p_pyc: pk === 'inf' ? 'float("inf")' : py(p), p_tex: pk === 'inf' ? R`\infty` : py(p), n, n1, n2, n3, ninf,
        inf: pk === 'inf' ? 1 : 0, na_osi: x === 0 || y === 0 ? 1 : 0, zero: x === 0 && y === 0 ? 1 : 0, udz_max: n > 0 ? mx / n : 1,
        rozpietosc: n1 - ninf, rowne_wsp: ax === ay && ax > 0 ? 1 : 0,
        kw: pk === 'inf' ? '' : pl(Math.pow(ax, p) + Math.pow(ay, p), 3), mx, mn };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const P = plaszczyzna(svg, api, 6);
        // „kule” jednostkowe o promieniu = norma v: wszystkie punkty o TEJ SAMEJ długości w danej normie
        const kontur = (p, r) => { const pts = []; for (let i = 0; i <= 160; i++) { const t = i / 160 * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t);
          if (p === Infinity) { const m = Math.max(Math.abs(c), Math.abs(s)); pts.push([r * c / m, r * s / m]); } else pts.push([r * Math.sign(c) * Math.pow(Math.abs(c), 2 / p), r * Math.sign(s) * Math.pow(Math.abs(s), 2 / p)]); }
          return 'M' + pts.map(q => P.sx(q[0]).toFixed(1) + ' ' + P.sy(q[1]).toFixed(1)).join('L') + 'Z'; };
        const r = w.n, p = LP_P[w.p] !== undefined ? LP_P[w.p] : 2;
        if (r > 0) {
          [[1, K.blue, 'n1'], [2, K.moss, 'n2'], [Infinity, LK.fioletowy, 'ninf']].forEach(([q, kol, cz]) => { if (q !== p) svg.appendChild(el('path', { d: kontur(q, lpNorma(w.x, w.y, q) > 0 ? r : 0), fill: 'none', stroke: kol, 'stroke-width': 1.2, 'stroke-dasharray': '4 4', opacity: 0.7, 'data-cz': cz })); });
          svg.appendChild(el('path', { d: kontur(p, r), fill: LK.a('zloty', 0.18), stroke: K.brassD, 'stroke-width': 2.5, 'data-cz': 'n' }));
        }
        // „schodek” po kratkach (L1) i największa różnica (L∞)
        svg.appendChild(el('line', { x1: P.sx(0), y1: P.sy(0), x2: P.sx(w.x), y2: P.sy(0), stroke: K.blue, 'stroke-width': 3, 'stroke-dasharray': '7 4', 'data-cz': 'x' }));
        svg.appendChild(el('line', { x1: P.sx(w.x), y1: P.sy(0), x2: P.sx(w.x), y2: P.sy(w.y), stroke: K.moss, 'stroke-width': 3, 'stroke-dasharray': '7 4', 'data-cz': 'y' }));
        P.strzalka(0, 0, w.x, w.y, K.ink, { 'data-cz': 'n' });
        P.uchwyt(w.x, w.y, K.ink, 'v', 'v', (a, b) => { st.x = a; st.y = b; }, 'n', '‖v‖' + (w.p === 'inf' ? '∞' : w.p_txt.replace(',', '.')) + ' = ' + pl(w.n, 2));
      },
    },
  }, {
    takze: ['pojecie-norma-lp', 'pojecie-odleglosc-minkowskiego', 'metoda-linalg-5', 'sp-p'],
    zajawka: 'jedna strzałka, różne „długości”: L1 (po kratkach), L2 (prosto), L3, L∞ — i parametr p w kNN',
    lead: 'Długość strzałki można mierzyć na kilka sposobów. Wszystkie mieszczą się w jednym przepisie — normie Lp: podnieś każdą współrzędną do potęgi p, dodaj, wyciągnij pierwiastek stopnia p. p = 1 to droga „po kratkach”, p = 2 — zwykła długość, p = 3 i więcej coraz mocniej „słucha” największej różnicy, a p = ∞ bierze już tylko ją. Ten sam parametr p ma kNN (odległość Minkowskiego).',
    przewidz: { pytanie: 'v = (4, 3). Która „długość” wyjdzie najmniejsza: L1, L2, L3 czy L∞?', opcje: ['L1 (7)', 'L2 (5)', 'L∞ (4)'], poprawna: 2, ustaw: { x: 4, y: 3, p: 'inf' },
      wyjasnienie: 'Im większe p, tym mniejsza norma: L1 = 7, L2 = 5, L3 = {{n3|3}}, a L∞ = <b>4</b> — sama największa współrzędna. Dla każdego wektora: L∞ ≤ … ≤ L3 ≤ L2 ≤ L1.' },
    obraz_tytul: 'przeciągnij koniec wektora v, zmieniaj p',
    obraz_opis: 'Wektor v na kratce oraz zbiory punktów o tej samej długości w normach L1, L2, Lp i L∞',
    podpis: '<b class="k-czarny">Czarna strzałka</b> = v. <b>Złoty kształt</b> = wszystkie punkty, które w wybranej normie są TAK SAMO daleko od (0, 0) jak v. Przerywane: <b class="k-niebieski">romb</b> = L1, <b class="k-zielony">koło</b> = L2, <b class="k-fioletowy">kwadrat</b> = L∞ (o tym samym „promieniu”, dla porównania kształtów).',
    kontrolki: [
      { param: 'p', typ: 'przelacznik', etykieta: 'p =', opcje: [['1', 1], ['1,5', 1.5], ['2', 2], ['3', 3], ['4', 4], ['∞', 'inf']], wartosc: 3 },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ v = (4, 3)' },
    ],
    liczby: [
      { et: 'L{{p_txt}} (wybrana)', w: '{{n|3}}', pod: 'v = ({{x}}, {{y}})', cz: 'n' },
      { et: 'L1 · L2', w: '{{n1|3}} · {{n2|3}}', pod: 'po kratkach · prosto', cz: 'n1' },
      { et: 'L3', w: '{{n3|3}}', pod: 'p = 3 (Minkowski)', cz: 'n' },
      { et: 'L∞', w: '{{ninf|3}}', pod: 'największa |współrzędna|', cz: 'ninf' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'zero', rowne: 1 }, kolor: 'mid', tekst: '<b>v = (0, 0)</b> — każda norma daje 0: zerowa strzałka nie ma długości w żadnym sensie.' },
        { gdy: { w: 'na_osi', rowne: 1 }, kolor: 'mid', tekst: '<b>v leży na osi</b> — wszystkie normy są równe ({{n|3}}): jest tylko jedna niezerowa współrzędna, więc nie ma czego „ważyć”.' },
        { gdy: { w: 'inf', rowne: 1 }, kolor: 'good', tekst: '<b>p = ∞:</b> liczy się wyłącznie największa różnica ({{ninf}}) — mniejsza współrzędna nic nie dokłada. Kształt „kuli” to kwadrat.' },
        { gdy: { w: 'p', rowne: 1 }, kolor: 'good', tekst: '<b>p = 1:</b> suma kroków po kratkach = {{n1}}. Każda współrzędna liczy się po równo — kształt „kuli” to romb.' },
        { kolor: 'good', tekst: '<b>p = {{p_txt}}:</b> długość {{n|3}}. Największa współrzędna ({{mx}}) daje już {{udz_max|2}} wyniku — im większe p, tym bardziej norma zbliża się do samej największej różnicy (L∞ = {{ninf}}).' },
      ],
      akapity: [
        '<b>Sens.</b> Norma Lp to przepis: weź |x| i |y|, podnieś do potęgi p, dodaj i wyciągnij pierwiastek stopnia p. Dla v = ({{x}}, {{y}}) i p = {{p_txt}} wychodzi {{n|3}}. Potęga p decyduje, jak bardzo duża różnica „zagłusza” małe: przy p = 1 każda kratka liczy się tak samo, przy p = 3 duża współrzędna waży dużo więcej, przy p = ∞ liczy się tylko ona.',
        '<b>Porządek.</b> Dla każdego wektora: L∞ ≤ L3 ≤ L2 ≤ L1 (tu: {{ninf|2}} ≤ {{n3|2}} ≤ {{n2|2}} ≤ {{n1|2}}). Różnica między L1 a L∞ jest największa, gdy obie współrzędne są podobne — przy wektorze „na ukos”.',
        '<b>Odległość Minkowskiego</b> to ta sama norma liczona dla różnicy dwóch punktów: d(a, b) = ‖a − b‖p. To jest parametr <code>p</code> w <code>KNeighborsClassifier(p=…)</code>: p = 1 Manhattan, p = 2 euklidesowa (domyślna), p = 3 — „L3”. Większe p sprawia, że sąsiad różniący się mocno w JEDNEJ cesze wydaje się dalszy niż sąsiad różniący się trochę we wszystkich.',
        '<b>Kształt „kuli”.</b> Złoty kształt pokazuje wszystkie punkty tak samo odległe od (0, 0): romb (p = 1), koło (p = 2), zaokrąglony kwadrat (p = 3, 4) i kwadrat (p = ∞). kNN szuka sąsiadów właśnie w takim kształcie wokół nowego punktu.',
      ],
    },
    biblioteka: {
      tytul: 'To samo w NumPy / SciPy',
      intro: 'W NumPy normę Lp liczy <code>np.linalg.norm(v, ord=p)</code>, a odległość Minkowskiego — <code>scipy.spatial.distance.minkowski</code>:',
      kod: R`import numpy as np
from scipy.spatial.distance import minkowski

v = np.array([{{x}}, {{y}}])  #@x y
print(f"L{{p_txt|txt}}: {np.linalg.norm(v, ord={{p_py}}):.3f}")  #@n
#> L{{p_txt|txt}}: {{n|3|py}}
print(f"Minkowski od (0, 0): {minkowski(v, [0, 0], p={{p_py}}):.3f}")  #@n
#> Minkowski od (0, 0): {{n|3|py}}
for p in [1, 2, 3, np.inf]:
    print(p, f"{np.linalg.norm(v, ord=p):.3f}")  #@n1 ninf
#> 1 {{n1|3|py}}
#> 2 {{n2|3|py}}
#> 3 {{n3|3|py}}
#> inf {{ninf|3|py}}`,
      opis: 'W kNN: <code>KNeighborsClassifier(n_neighbors=5, p=3)</code> (domyślnie p=2, <code>metric="minkowski"</code>). Odległości wielu punktów naraz: <code>scipy.spatial.distance.cdist(A, B, metric="minkowski", p=3)</code>. Normę wag Lasso i Ridge liczą jako L1 i L2.',
    },
    wzor: {
      tex: [R`\cz{n}{\lVert v\rVert_p} = \left(|\cz{x}{x}|^p + |\cz{y}{y}|^p\right)^{1/p} \qquad \cz{ninf}{\lVert v\rVert_\infty} = \max(|x|, |y|) \qquad d_p(a, b) = \lVert a - b\rVert_p`,
        R`p = {{p_tex}}:\quad \lVert ({{x}}, {{y}}) \rVert_{ {{p_tex}} } = {{n|3}}`],
      legenda: [
        ['x', R`x`, 'współrzędna pozioma (niebieska przerywana)'], ['y', R`y`, 'współrzędna pionowa (zielona przerywana)'],
        ['n', R`\lVert v\rVert_p`, 'norma Lp — złoty kształt'], ['n1', R`\lVert v\rVert_1`, 'L1 — romb'], ['ninf', R`\lVert v\rVert_\infty`, 'L∞ — kwadrat'],
      ],
      python: R`v = [{{x}}, {{y}}]  #@x y
p = {{p_pyc}}
if p == float("inf"):
    norma = max(abs(a) for a in v)          # L∞: największa różnica  #@ninf
else:
    norma = sum(abs(a) ** p for a in v) ** (1 / p)  #@n
print(f"{norma:.3f}")
#> {{n|3|py}}`,
    },
    wynika: {
      strefy: [
        { kolor: 'good', html: '<b>p = 2</b> (domyślne): zwykła odległość — dobry start dla kNN i k-means po <code>StandardScaler</code>.' },
        { kolor: 'mid', html: '<b>p = 1</b>: odporniejsze na jedną skrajną cechę (różnice się sumują, nie podnoszą do kwadratu); bywa lepsze przy wielu cechach.' },
        { kolor: 'mid', html: '<b>p = 3 i więcej</b>: o odległości decyduje głównie cecha, w której punkty różnią się najbardziej; p = ∞ — wyłącznie ona.' },
      ],
      praktyka: '<b>W praktyce ML:</b> parametr <code>p</code> w kNN dobiera się walidacją krzyżową jak <code>n_neighbors</code> (np. <code>GridSearchCV</code> z <code>{"n_neighbors": [3, 5, 11], "p": [1, 2, 3]}</code>). Przed każdym liczeniem odległości cechy skaluj — inaczej każda norma „słucha” głównie cechy o największych liczbach.',
    },
    zadania: [
      { tresc: '<b>A.</b> Ustaw v tak, żeby L1 było dokładnie 2 razy większe od L∞ (obie współrzędne różne od zera).', warunek: [{ w: 'na_osi', rowne: 0 }, { w: 'rowne_wsp', rowne: 1 }], stan: 'L1 = {{n1}} · L∞ = {{ninf}}', ok: 'Tak jest dla |x| = |y| — wtedy L1 = 2·L∞.', podpowiedz: 'Spróbuj wektora „na ukos”: (3, 3) albo (−2, 2).' },
      { tresc: '<b>B.</b> Przy p = 3 ustaw v tak, by wszystkie normy były równe.', warunek: [{ w: 'p', rowne: 3 }, { w: 'na_osi', rowne: 1 }, { w: 'zero', rowne: 0 }], stan: 'v = ({{x}}, {{y}}) · L3 = {{n3|2}}, L∞ = {{ninf}}', ok: 'Na osi jest tylko jedna współrzędna — każda norma daje tę samą liczbę.', podpowiedz: 'Jedna współrzędna = 0.' },
      { tresc: '<b>C.</b> Ile wynosi L∞ dla wektora (−5, 2)?', odpowiedz: 5, tolerancja: 0.001, wyjasnienie: 'L∞ = największa wartość bezwzględna współrzędnej: max(5, 2) = 5.', podpowiedz: 'Weź wartości bezwzględne i wybierz największą.' },
    ],
    piaskownica: w => ({ tryb: 'kroki', zbiory: [{ nazwa: 'v', rodz: 'n', tekst: w.x + ', ' + w.y }], kroki: [{ op: 'n_linalg', p: { fn: 'norm' }, cel: 'v' }] }),
  });

  // ════════════════════ M2. ILOCZYN SKALARNY (zgodność kierunków, rzut) ════════════════════
  dodaj('mat-skalarny', 'm_skalarny', {
    start: () => ({ ax: 4, ay: 1, bx: 2, by: 3 }),
    akcje: { reset: st => { st.ax = 4; st.ay = 1; st.bx = 2; st.by = 3; } },
    policz(st) {
      const { ax, ay, bx, by } = st, dot = ax * bx + ay * by, na = Math.sqrt(ax * ax + ay * ay), nb = Math.sqrt(bx * bx + by * by), cos = dot / (na * nb);
      const kat = Math.acos(clamp(cos, -1, 1)) * (180 / Math.PI), rzut = dot / na, s = dot / (na * na);
      return { ax, ay, bx, by, dot, na, nb, cos, kat, rzut, px: s * ax, py: s * ay, p1: ax * bx, p2: ay * by, znak: dot > 0 ? 1 : (dot < 0 ? -1 : 0), cos_abs: Math.abs(cos),
        kat_txt: _T(dot > 0 ? 'kąt ostry (< 90°): wektory „zgodne”' : (dot < 0 ? 'kąt rozwarty (> 90°): wektory „przeciwne”' : 'kąt prosty (90°): wektory „niezależne”')) };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const P = plaszczyzna(svg, api, 6);
        // prosta przez a i rzut b na nią
        const L = 7 / Math.max(1e-9, w.na);
        svg.appendChild(el('line', { x1: P.sx(-w.ax * L), y1: P.sy(-w.ay * L), x2: P.sx(w.ax * L), y2: P.sy(w.ay * L), stroke: K.blue, 'stroke-width': 1, 'stroke-dasharray': '2 5', opacity: 0.7 }));
        svg.appendChild(el('line', { x1: P.sx(w.bx), y1: P.sy(w.by), x2: P.sx(w.px), y2: P.sy(w.py), stroke: K.muted, 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }));
        svg.appendChild(el('line', { x1: P.sx(0), y1: P.sy(0), x2: P.sx(w.px), y2: P.sy(w.py), stroke: w.dot >= 0 ? K.moss : K.rust, 'stroke-width': 7, opacity: 0.55, 'stroke-linecap': 'round', 'data-cz': 'rzut' }));
        // łuk kąta
        const r = 1.1, a1 = Math.atan2(w.ay, w.ax), a2 = Math.atan2(w.by, w.bx); let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
        let pth = ''; for (let i = 0; i <= 24; i++) { const t = a1 + d * i / 24; pth += (i ? 'L' : 'M') + P.sx(r * Math.cos(t)).toFixed(1) + ' ' + P.sy(r * Math.sin(t)).toFixed(1); }
        svg.appendChild(el('path', { d: pth, fill: 'none', stroke: K.brassD, 'stroke-width': 2, 'data-cz': 'kat' }));
        const tm = a1 + d / 2; svg.appendChild(el('text', { x: P.sx(1.6 * Math.cos(tm)), y: P.sy(1.6 * Math.sin(tm)) + 4, 'text-anchor': 'middle', class: 'zw-et', fill: K.brassD, 'data-cz': 'kat' }, pl(w.kat, 0) + '°'));
        P.strzalka(0, 0, w.ax, w.ay, K.blue, { 'data-cz': 'a' }); P.strzalka(0, 0, w.bx, w.by, LK.pomaranczowy, { 'data-cz': 'b' });
        P.uchwyt(w.ax, w.ay, K.blue, 'a', 'a', (x, y) => { if (!x && !y) x = 1; st.ax = x; st.ay = y; }, 'a');
        P.uchwyt(w.bx, w.by, LK.pomaranczowy, 'b', 'b', (x, y) => { if (!x && !y) x = 1; st.bx = x; st.by = y; }, 'b');
      },
    },
  }, {
    zajawka: 'dwie strzałki: a · b = „ile b idzie w kierunku a” × długość a; cosinus podobieństwa',
    lead: 'Iloczyn skalarny odpowiada na pytanie: <i>na ile dwie strzałki patrzą w tę samą stronę?</i> Mnożysz pary współrzędnych i dodajesz. Wynik duży i dodatni = zgodne kierunki, zero = prostopadłe („nic wspólnego”), ujemny = przeciwne. W ML to serce każdej prognozy: wynik modelu liniowego to iloczyn skalarny cech i wag.',
    przewidz: { pytanie: 'a = (4, 1), b = (−1, 4). Ile wynosi a · b?', opcje: ['0', '17', '−4'], poprawna: 0, ustaw: { ax: 4, ay: 1, bx: -1, by: 4 },
      wyjasnienie: '4·(−1) + 1·4 = −4 + 4 = <b>{{dot}}</b>. Strzałki są prostopadłe (kąt {{kat|0}}°): b nie ma żadnej „części” w kierunku a.' },
    obraz_tytul: 'przeciągaj końce wektorów a i b',
    obraz_opis: 'Dwa wektory a i b z zaznaczonym kątem i rzutem wektora b na kierunek a',
    podpis: '<b class="k-niebieski">a</b> i <b class="k-pomaranczowy">b</b> — dwa wektory. <b class="k-zielony">Gruby pasek</b> na kierunku a = rzut b na a („cień” b, gdy światło pada prostopadle do a); czerwony, gdy cień wypada w przeciwną stronę. a · b = długość cienia × długość a.',
    kontrolki: [{ typ: 'przycisk', akcja: 'reset', etykieta: '↺ a = (4, 1), b = (2, 3)' }],
    liczby: [
      { et: 'a · b', w: '{{dot}}', pod: '{{ax}}·{{bx}} + {{ay}}·{{by}} = {{p1}} + {{p2}}', cz: 'dot' },
      { et: 'cos kąta', w: '{{cos|3}}', pod: 'kąt {{kat|1}}°', cz: 'kat' },
      { et: 'rzut b na a', w: '{{rzut|3}}', pod: 'długość „cienia”', cz: 'rzut' },
      { et: 'długości |a|, |b|', w: '{{na|2}} · {{nb|2}}', pod: 'a · b = |a|·|b|·cos', cz: 'a b' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'znak', rowne: 0 }, kolor: 'mid', tekst: '<b>a · b = 0 — wektory prostopadłe.</b> Zero „wspólnego kierunku”; w ML: cechy, które nic o sobie nie mówią (brak korelacji po wyśrodkowaniu).' },
        { gdy: { w: 'cos', od: 0.9 }, kolor: 'good', tekst: '<b>Prawie ten sam kierunek</b> (cos = {{cos|3}}, kąt {{kat|0}}°). Gdyby to były opisy dwóch tekstów albo dwóch klientów — bardzo podobne.' },
        { gdy: { w: 'cos', do: -0.9 }, kolor: 'bad', tekst: '<b>Prawie przeciwne kierunki</b> (cos = {{cos|3}}): b „ciągnie” w drugą stronę niż a.' },
        { kolor: 'mid', tekst: '<b>{{kat_txt}}</b> — a · b = {{dot}}, cos = {{cos|3}}.' },
      ],
      akapity: [
        '<b>Sens.</b> Pomnóż „w prawo” przez „w prawo” ({{ax}}·{{bx}} = {{p1}}) i „w górę” przez „w górę” ({{ay}}·{{by}} = {{p2}}), dodaj: a · b = {{dot}}. Ta jedna liczba mówi naraz o długościach i o kącie.',
        '<b>Rzut („cień”).</b> Podziel a · b przez długość a, a dostaniesz, ile b idzie w kierunku a: {{dot}} ÷ {{na|2}} = {{rzut|2}}. Ujemny cień = b idzie w przeciwną stronę.',
        '<b>Cosinus</b> = a · b ÷ (|a|·|b|) = {{cos|3}} — to samo co iloczyn skalarny, ale bez wpływu długości: tylko kierunek. 1 = ten sam kierunek, 0 = prostopadle, −1 = przeciwnie. Tak porównuje się teksty i rekomendacje (cosine similarity).',
        '<b>W modelu liniowym</b> prognoza to x · w + b: każda cecha razy jej waga, wszystko dodane. Cecha „zgodna” z wagą podnosi wynik, przeciwna — obniża.',
      ],
    },
    biblioteka: {
      tytul: 'To samo w NumPy',
      intro: 'W NumPy iloczyn skalarny to operator <code>@</code> (albo <code>np.dot</code>):',
      kod: R`import numpy as np

a = np.array([{{ax}}, {{ay}}])  #@a
b = np.array([{{bx}}, {{by}}])  #@b
print("a @ b =", a @ b)  #@dot
#> a @ b = {{dot}}
cos = (a @ b) / (np.linalg.norm(a) * np.linalg.norm(b))  #@kat
print(f"cos = {cos:.3f}, kąt = {np.degrees(np.arccos(np.clip(cos, -1, 1))):.1f}°")
#> cos = {{cos|3}}, kąt = {{kat|1}}°
print(f"rzut b na a = {(a @ b) / np.linalg.norm(a):.3f}")  #@rzut
#> rzut b na a = {{rzut|3}}`,
      opis: '<code>np.clip(cos, -1, 1)</code> chroni przed zaokrągleniem do 1,0000000000000002 (arccos dałby wtedy nan). Gotowy cosinus dla wielu wierszy: <code>sklearn.metrics.pairwise.cosine_similarity</code>. Prognoza modelu liniowego to dokładnie <code>X @ model.coef_ + model.intercept_</code>.',
    },
    wzor: {
      tex: [R`\cz{dot}{a\cdot b} = \cz{a}{a_1}\cz{b}{b_1} + \cz{a}{a_2}\cz{b}{b_2} = \lVert a\rVert\,\lVert b\rVert \cos\cz{kat}{\theta} \qquad \cz{rzut}{\text{rzut}_a b} = \frac{a\cdot b}{\lVert a\rVert}`,
        R`{{ax}}\cdot{{bx}} + {{ay}}\cdot{{by}} = {{dot}} \qquad \cos\theta = \frac{ {{dot}} }{ {{na|3}}\cdot{{nb|3}} } = {{cos|3}}`],
      legenda: [
        ['a', R`a`, 'pierwszy wektor (niebieski)'], ['b', R`b`, 'drugi wektor (pomarańczowy)'], ['dot', R`a\cdot b`, 'iloczyn skalarny: pary razy siebie, potem suma'],
        ['kat', R`\theta`, 'kąt między wektorami (złoty łuk)'], ['rzut', R`\text{rzut}`, 'długość cienia b na kierunku a (gruby pasek)'],
      ],
      python: R`import math

a = [{{ax}}, {{ay}}]  #@a
b = [{{bx}}, {{by}}]  #@b
iloczyn = sum(x * y for x, y in zip(a, b))       # pary razy siebie, potem suma  #@dot
dl_a = math.sqrt(sum(x * x for x in a))
dl_b = math.sqrt(sum(y * y for y in b))
cos = iloczyn / (dl_a * dl_b)  #@kat
print(iloczyn, f"{cos:.3f} {iloczyn / dl_a:.3f}")  #@rzut
#> {{dot}} {{cos|3}} {{rzut|3}}`,
    },
    wynika: {
      strefy: [
        { kolor: 'good', gdy: { w: 'cos', od: 0.7 }, html: '<b>cos bliski 1</b>: podobne kierunki — podobne teksty, podobni klienci, cechy niosące tę samą informację.' },
        { kolor: 'mid', gdy: [{ w: 'cos', od: -0.7 }, { w: 'cos', do: 0.7 }], html: '<b>cos bliski 0</b>: kierunki „niezależne” — wektory prawie nic o sobie nie mówią.' },
        { kolor: 'bad', gdy: { w: 'cos', do: -0.7 }, html: '<b>cos bliski −1</b>: przeciwne kierunki — np. waga ujemna przy cesze, która obniża wynik.' },
      ],
      praktyka: '<b>W praktyce ML:</b> każda prognoza modelu liniowego i każdy neuron to iloczyn skalarny <code>x @ w + b</code>; cała tabela naraz to <code>X @ w</code>. Podobieństwo cosinusowe porównuje teksty (TF-IDF, embeddingi) i produkty w rekomendacjach. Korelacja Pearsona to cosinus kąta między <i>wyśrodkowanymi</i> kolumnami. <i>Dalej:</i> macierz razy wektor — wiele iloczynów skalarnych naraz.',
    },
    zadania: [
      { tresc: '<b>A.</b> Przy a = (4, 1) ustaw b tak, żeby a · b = 0 (b nie może być zerem).', warunek: [{ w: 'ax', rowne: 4 }, { w: 'ay', rowne: 1 }, { w: 'dot', rowne: 0 }], stan: 'a · b = {{dot}}', ok: 'Prostopadle! Np. b = (−1, 4) albo (1, −4).', podpowiedz: 'Zamień współrzędne a miejscami i zmień jeden znak.' },
      { tresc: '<b>B.</b> Ustaw wektory prawie przeciwnie: cos &lt; −0,9.', warunek: { w: 'cos', do: -0.9 }, stan: 'cos = {{cos|3}}', ok: 'Kąt ponad 154°.', podpowiedz: 'Pociągnij b na drugą stronę środka, naprzeciw a.' },
      { tresc: '<b>C.</b> Policz w głowie: (1, 2) · (3, −1).', odpowiedz: 1, tolerancja: 0.001, wyjasnienie: '1·3 + 2·(−1) = 3 − 2 = 1.', podpowiedz: 'Pierwsza razy pierwsza plus druga razy druga.' },
    ],
    piaskownica: w => ({ tryb: 'kroki', zbiory: [{ nazwa: 'a', rodz: 'n', tekst: w.ax + ', ' + w.ay }, { nazwa: 'b', rodz: 'n', tekst: w.bx + ', ' + w.by }], kroki: [{ op: 'n_matmul', p: { druga: 'b' }, cel: 'a' }] }),
  });

  // ════════════════════ M3. MACIERZ × WEKTOR = PRZEKSZTAŁCENIE SIATKI ════════════════════
  const MAC_PRESETY = { jednostkowa: [1, 0, 0, 1], obrot: [0, -1, 1, 0], skala: [2, 0, 0, 0.5], sciecie: [1, 1, 0, 1], odbicie: [-1, 0, 0, 1], splaszcz: [1, 2, 0.5, 1] };
  const ustawMac = (st, k) => { const [a, b, c, d] = MAC_PRESETY[k]; Object.assign(st, { a, b, c, d }); };
  dodaj('mat-macierz', 'm_macierz', {
    start: () => ({ a: 1, b: 0.5, c: 0, d: 1, x1: 2, x2: 1 }),
    akcje: { jednostkowa: st => ustawMac(st, 'jednostkowa'), obrot: st => ustawMac(st, 'obrot'), skala: st => ustawMac(st, 'skala'), sciecie: st => ustawMac(st, 'sciecie'), odbicie: st => ustawMac(st, 'odbicie'), splaszcz: st => ustawMac(st, 'splaszcz') },
    policz(st) {
      const a = +st.a, b = +st.b, c = +st.c, d = +st.d, x1 = st.x1, x2 = st.x2, y1 = a * x1 + b * x2 + 0, y2 = c * x1 + d * x2 + 0, det = a * d - b * c + 0;
      const calk = [a, b, c, d].every(Number.isInteger), r = v => calk ? String(v) : pyR(v);
      return { a, b, c, d, x1, x2, y1, y2, det, det_abs: Math.abs(det), y_txt: lst([y1, y2].map(pyR)), k1: lst([a, c].map(r)), k2: lst([b, d].map(r)), zero: a === 0 && b === 0 && c === 0 && d === 0 ? 1 : 0,
        r1a: a * x1, r1b: b * x2, r2a: c * x1, r2b: d * x2,
        det_txt: det === 0 ? _T('pole znika — płaszczyzna spłaszcza się do prostej (albo punktu)') : (det < 0 ? _F('pole ×{0} i odbicie lustrzane (minus)', pl(Math.abs(det), 2)) : _F('pole ×{0}', pl(det, 2))) };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const P = plaszczyzna(svg, api, 5), T = (x, y) => [w.a * x + w.b * y, w.c * x + w.d * y];
        const cid = 'zwmc' + Math.random().toString(36).slice(2, 7), cp = el('clipPath', { id: cid }); cp.appendChild(el('rect', { x: P.sx(-5), y: P.sy(5), width: P.sx(5) - P.sx(-5), height: P.sy(-5) - P.sy(5) })); svg.appendChild(cp);
        const g = el('g', { 'clip-path': 'url(#' + cid + ')' }); svg.appendChild(g);
        // przekształcona siatka
        for (let v = -6; v <= 6; v++) {
          const p1 = T(v, -8), p2 = T(v, 8), q1 = T(-8, v), q2 = T(8, v);
          g.appendChild(el('line', { x1: P.sx(p1[0]), y1: P.sy(p1[1]), x2: P.sx(p2[0]), y2: P.sy(p2[1]), stroke: K.blue, 'stroke-width': v ? 0.8 : 1.6, opacity: 0.45 }));
          g.appendChild(el('line', { x1: P.sx(q1[0]), y1: P.sy(q1[1]), x2: P.sx(q2[0]), y2: P.sy(q2[1]), stroke: LK.pomaranczowy, 'stroke-width': v ? 0.8 : 1.6, opacity: 0.45 }));
        }
        // kwadrat jednostkowy przed i po (pole = |det|)
        g.appendChild(el('polygon', { points: [[0, 0], [1, 0], [1, 1], [0, 1]].map(p => P.sx(p[0]) + ',' + P.sy(p[1])).join(' '), fill: 'none', stroke: K.muted, 'stroke-width': 1.5, 'stroke-dasharray': '3 3' }));
        g.appendChild(el('polygon', { points: [[0, 0], [1, 0], [1, 1], [0, 1]].map(p => T(p[0], p[1])).map(p => P.sx(p[0]) + ',' + P.sy(p[1])).join(' '), fill: w.det < 0 ? LK.a('czerwony', .25) : LK.a('zloty', .35), stroke: K.brassD, 'stroke-width': 1.5, 'data-cz': 'det' }));
        P.strzalka(0, 0, w.a, w.c, K.blue, { 'data-cz': 'k1' }); P.strzalka(0, 0, w.b, w.d, LK.pomaranczowy, { 'data-cz': 'k2' });
        P.etykietaKonca(w.a, w.c, 'Ae₁', K.blue, 'k1'); P.etykietaKonca(w.b, w.d, 'Ae₂', LK.pomaranczowy, 'k2');
        // x i A·x
        P.strzalka(0, 0, w.x1, w.x2, K.muted, { 'stroke-dasharray': '5 4', 'data-cz': 'x' });
        if (Math.abs(w.y1) <= 5.5 && Math.abs(w.y2) <= 5.5) P.strzalka(0, 0, w.y1, w.y2, K.ink, { 'data-cz': 'y' });
        const prawo = P.sx(clamp(w.y1, -5, 5)) > P.W - 130;
        // gdy koniec A·x jest blisko końca x (tam stoi litera „x”), napis A·x idzie pod grot
        const blisko = Math.hypot(P.sx(clamp(w.y1, -5, 5)) - P.sx(w.x1), P.sy(clamp(w.y2, -5, 5)) - P.sy(w.x2)) < 46;
        svg.appendChild(el('text', { x: P.sx(clamp(w.y1, -5, 5)) + (prawo ? -8 : 8), y: P.sy(clamp(w.y2, -5, 5)) + (blisko ? 24 : -8), 'text-anchor': prawo ? 'end' : 'start', class: 'zw-et', fill: K.ink, 'data-cz': 'y' }, 'A·x = (' + pl(w.y1) + ', ' + pl(w.y2) + ')' + (Math.abs(w.y1) > 5.5 || Math.abs(w.y2) > 5.5 ? ' ↗ poza' : '')));
        P.uchwyt(w.x1, w.x2, K.muted, 'x', 'x', (p, q) => { if (!p && !q) p = 1; st.x1 = clamp(p, -4, 4); st.x2 = clamp(q, -4, 4); }, 'x');
      },
    },
  }, {
    takze: ['pojecie-macierz'],
    zajawka: 'macierz 2×2 przekształca całą siatkę: kolumny = gdzie lądują wektory bazowe, wyznacznik = zmiana pola',
    lead: 'Macierz to przepis na przekształcenie całej płaszczyzny: obróć, rozciągnij, pochyl, odbij. Wystarczy wiedzieć, gdzie trafiają dwie strzałki bazowe e₁ = (1, 0) i e₂ = (0, 1) — to są kolumny macierzy. Każdy inny punkt idzie „za nimi”. W ML tak działa każda warstwa sieci i każde X @ w.',
    przewidz: { pytanie: 'Macierz [[1, 2], [0,5, 1]] ma wyznacznik 1·1 − 2·0,5. Co zrobi z kwadratem jednostkowym?', opcje: ['spłaszczy go do odcinka (pole 0)', 'obróci go', 'powiększy 2 razy'], poprawna: 0, ustaw: { a: 1, b: 2, c: 0.5, d: 1 },
      wyjasnienie: 'Wyznacznik = {{det|2}}: obie kolumny (1; 0,5) i (2; 1) leżą na jednej prostej, więc cała płaszczyzna „spłaszcza się” do linii. Takiej macierzy nie da się odwrócić — informacja przepadła.' },
    obraz_tytul: 'suwaki elementów macierzy, gotowe przekształcenia, przeciągaj wektor x',
    obraz_opis: 'Siatka płaszczyzny po przekształceniu macierzą 2 na 2, obraz kwadratu jednostkowego, kolumny macierzy oraz wektor x i A razy x',
    podpis: '<b class="k-niebieski">Niebieskie</b> i <b class="k-pomaranczowy">pomarańczowe</b> linie = siatka po przekształceniu; strzałki Ae₁ i Ae₂ = kolumny macierzy. <b class="k-zloty-ciemny">Złoty równoległobok</b> = obraz kwadratu 1×1 — jego pole to |wyznacznik| (czerwony = odbicie). Szara przerywana = x, czarna = A·x.',
    kontrolki: [
      { param: 'a', typ: 'suwak', min: -2, max: 2, krok: 0.5, wartosc: 1, etykieta: 'a (lewy górny)' },
      { param: 'b', typ: 'suwak', min: -2, max: 2, krok: 0.5, wartosc: 0.5, etykieta: 'b (prawy górny)' },
      { param: 'c', typ: 'suwak', min: -2, max: 2, krok: 0.5, wartosc: 0, etykieta: 'c (lewy dolny)' },
      { param: 'd', typ: 'suwak', min: -2, max: 2, krok: 0.5, wartosc: 1, etykieta: 'd (prawy dolny)' },
      { typ: 'przycisk', akcja: 'jednostkowa', etykieta: 'jednostkowa' }, { typ: 'przycisk', akcja: 'obrot', etykieta: 'obrót 90°' }, { typ: 'przycisk', akcja: 'skala', etykieta: 'rozciągnij' },
      { typ: 'przycisk', akcja: 'sciecie', etykieta: 'pochyl' }, { typ: 'przycisk', akcja: 'odbicie', etykieta: 'odbij' }, { typ: 'przycisk', akcja: 'splaszcz', etykieta: 'spłaszcz (det 0)' },
    ],
    liczby: [
      { et: 'A', w: '[[{{a}}; {{b}}], [{{c}}; {{d}}]]', pod: 'kolumny: {{k1}} i {{k2}}', cz: 'k1 k2' },
      { et: 'x', w: '({{x1}}, {{x2}})', pod: 'przeciągnij szarą strzałkę', cz: 'x' },
      { et: 'A · x', w: '({{y1}}, {{y2}})', pod: '{{x1}}·Ae₁ + {{x2}}·Ae₂', cz: 'y' },
      { et: 'wyznacznik det A', w: '{{det|2}}', pod: '{{det_txt}}', cz: 'det' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'det', rowne: 0 }, kolor: 'bad', tekst: '<b>det = 0: płaszczyzna spłaszczona.</b> Różne punkty lądują w tym samym miejscu, więc przekształcenia nie da się cofnąć (brak macierzy odwrotnej). W danych: dwie kolumny mówią to samo (pełna współliniowość).' },
        { gdy: { w: 'det', do: 0 }, kolor: 'mid', tekst: '<b>det = {{det|2}} &lt; 0: odbicie lustrzane</b> — kolejność e₁ → e₂ zmienia się z „przeciwnie do zegara” na „zgodnie”. Pole ×{{det_abs|2}}.' },
        { kolor: 'good', tekst: '<b>det = {{det|2}}:</b> każdy kawałek płaszczyzny zmienia pole {{det|2}} razy, bez odbicia.' },
      ],
      akapity: [
        '<b>Sens.</b> A · x = {{x1}} × (pierwsza kolumna) + {{x2}} × (druga kolumna) = {{x1}}·{{k1}} + {{x2}}·{{k2}} = ({{y1}}, {{y2}}). Czyli: idź {{x1}} razy „nowym e₁” i {{x2}} razy „nowym e₂”.',
        '<b>To samo wierszami:</b> każda współrzędna wyniku to iloczyn skalarny wiersza macierzy i x: {{a}}·{{x1}} + {{b}}·{{x2}} = {{y1}} oraz {{c}}·{{x1}} + {{d}}·{{x2}} = {{y2}}. Tak liczy komputer.',
        '<b>Wyznacznik</b> ad − bc = {{a}}·{{d}} − {{b}}·{{c}} = {{det|2}} mówi, ile razy zmienia się pole (złoty równoległobok vs kwadrat 1×1). Zero = spłaszczenie, minus = odbicie.',
        '<b>Wypróbuj przyciski:</b> obrót 90° ([[0, −1], [1, 0]]) obraca bez zmiany pola (det 1), „rozciągnij” zmienia pole o 2 · 0,5 = 1, „pochyl” przesuwa górę w bok, a „spłaszcz” daje det 0.',
      ],
    },
    biblioteka: {
      tytul: 'To samo w NumPy',
      intro: 'W NumPy macierz to tablica 2D, a mnożenie przez wektor — operator <code>@</code>:',
      kod: R`import numpy as np

A = np.array([[{{a}}, {{b}}], [{{c}}, {{d}}]])  #@k1 k2
x = np.array([{{x1}}, {{x2}}])  #@x
y = A @ x + 0.0              # + 0.0 tylko po to, żeby nie wypisać „-0.0”
print("A @ x =", y.tolist())  #@y
#> A @ x = {{y_txt}}
det = round(float(np.linalg.det(A)), 6) + 0.0  #@det
print(f"wyznacznik = {det:.2f}")
#> wyznacznik = {{det|2}}
print("kolumny:", A[:, 0].tolist(), A[:, 1].tolist())  #@k1 k2
#> kolumny: {{k1}} {{k2}}`,
      opis: '<code>np.linalg.det</code> liczy wyznacznik metodą przybliżoną, więc zamiast 0 potrafi dać −1e-16 — stąd <code>round</code>. Cała tabela danych naraz: <code>X @ W</code> (każdy wiersz X razy macierz). Odwrotność: <code>np.linalg.inv(A)</code> — dla det = 0 rzuca <code>LinAlgError: Singular matrix</code>.',
    },
    wzor: {
      tex: [R`\cz{y}{A x} = \begin{bmatrix} \cz{k1}{a} & \cz{k2}{b} \\ \cz{k1}{c} & \cz{k2}{d} \end{bmatrix} \begin{bmatrix} \cz{x}{x_1} \\ \cz{x}{x_2} \end{bmatrix} = \begin{bmatrix} a x_1 + b x_2 \\ c x_1 + d x_2 \end{bmatrix} \qquad \cz{det}{\det A} = ad - bc`,
        R`\begin{bmatrix} {{a}}\cdot{{x1}} + {{b}}\cdot{{x2}} \\ {{c}}\cdot{{x1}} + {{d}}\cdot{{x2}} \end{bmatrix} = \begin{bmatrix} {{y1}} \\ {{y2}} \end{bmatrix} \qquad \det A = {{det|2}}`],
      legenda: [
        ['k1', R`(a, c)`, 'pierwsza kolumna = gdzie ląduje e₁ (niebieska strzałka)'], ['k2', R`(b, d)`, 'druga kolumna = gdzie ląduje e₂ (pomarańczowa)'],
        ['x', R`x`, 'wektor wejściowy (szary)'], ['y', R`Ax`, 'wynik (czarny)'], ['det', R`\det A`, 'zmiana pola (złoty równoległobok)'],
      ],
      python: R`A = [[{{a}}, {{b}}], [{{c}}, {{d}}]]  #@k1 k2
x = [{{x1}}, {{x2}}]  #@x
y = [A[0][0] * x[0] + A[0][1] * x[1],     # wiersz 1 · x  #@y
     A[1][0] * x[0] + A[1][1] * x[1]]     # wiersz 2 · x  #@y
det = A[0][0] * A[1][1] - A[0][1] * A[1][0]  #@det
print(f"{y[0]:.2f} {y[1]:.2f} {det:.2f}")
#> {{y1|2}} {{y2|2}} {{det|2}}`,
    },
    wynika: {
      strefy: [
        { kolor: 'bad', gdy: { w: 'det', rowne: 0 }, html: '<b>det = 0</b>: macierz nieodwracalna. W regresji: kolumny X liniowo zależne → <code>XᵀX</code> nie ma odwrotności, współczynniki nieokreślone (stąd Ridge, który „naprawia” det).' },
        { kolor: 'mid', gdy: [{ w: 'det_abs', od: 0.001 }, { w: 'det_abs', do: 0.6 }], html: '<b>|det| mały</b>: prawie spłaszczenie — odwrotność istnieje, ale jest niestabilna (małe zmiany danych → duże zmiany wyniku).' },
        { kolor: 'good', gdy: { w: 'det_abs', od: 0.6 }, html: '<b>|det| wyraźnie różny od 0</b>: przekształcenie odwracalne i stabilne.' },
      ],
      praktyka: '<b>W praktyce ML:</b> prognoza dla całej tabeli to <code>X @ w + b</code> (wiersze = obserwacje); warstwa sieci neuronowej to <code>X @ W + b</code>, a potem funkcja aktywacji. PCA szuka kierunków, które macierz kowariancji tylko rozciąga (wartości własne). Wyznacznik bliski zera w <code>XᵀX</code> = współliniowość cech (VIF). <i>Dalej:</i> mnożenie macierzy i pasujące kształty.',
    },
    zadania: [
      { tresc: '<b>A.</b> Ustaw macierz (nie samą zerową), która spłaszcza płaszczyznę: det = 0.', warunek: [{ w: 'det', rowne: 0 }, { w: 'zero', rowne: 0 }], stan: 'det = {{det|2}}', ok: 'Kolumny leżą na jednej prostej.', podpowiedz: 'Druga kolumna = pierwsza pomnożona przez liczbę, np. a = 1, c = 1, b = 2, d = 2.' },
      { tresc: '<b>B.</b> Samymi suwakami ustaw obrót o 90° przeciwnie do zegara (e₁ → (0, 1), e₂ → (−1, 0)).', warunek: [{ w: 'a', rowne: 0 }, { w: 'b', rowne: -1 }, { w: 'c', rowne: 1 }, { w: 'd', rowne: 0 }], stan: 'kolumny {{k1}} {{k2}}', ok: 'Obrót: det = 1, pole bez zmian.', podpowiedz: 'Pierwsza kolumna (a, c) = (0, 1), druga (b, d) = (−1, 0).' },
      { tresc: '<b>C.</b> Ile wynosi wyznacznik macierzy [[2, 1], [1, 3]]?', odpowiedz: 5, tolerancja: 0.001, wyjasnienie: 'ad − bc = 2·3 − 1·1 = 5: kwadrat 1×1 staje się równoległobokiem o polu 5.', podpowiedz: 'Przekątna minus druga przekątna.' },
    ],
    piaskownica: w => ({ tryb: 'kroki', zbiory: [{ nazwa: 'A', rodz: 'n', tekst: w.a + ', ' + w.b + '; ' + w.c + ', ' + w.d }, { nazwa: 'x', rodz: 'n', tekst: w.x1 + ', ' + w.x2 }], kroki: [{ op: 'n_matmul', p: { druga: 'x' }, cel: 'A' }] }),
  });

  // ════════════════════ M4. MNOŻENIE MACIERZY (kształty, które pasują) ════════════════════
  const mzA = (m, k) => [...Array(m)].map((_, i) => [...Array(k)].map((_, j) => i * k + j + 1));
  const mzKszt = (r, c) => '(' + r + ', ' + c + ')';
  dodaj('mat-mnozenie', 'm_mnozenie', {
    start: () => ({ m: 2, k: 3, k2: 3, n: 2, i: 0, j: 1 }),
    policz(st) {
      const m = +st.m, k = +st.k, k2 = +st.k2, n = +st.n, A = mzA(m, k), B = mzA(k2, n), ok = k === k2 ? 1 : 0, i = Math.min(+st.i, m - 1), j = Math.min(+st.j, n - 1);
      const C = ok ? A.map(r => [...Array(n)].map((_, c) => sum(r.map((v, t) => v * B[t][c])))) : null;
      const sklad = ok ? A[i].map((v, t) => v + '·' + B[t][j]).join(' + ') : '';
      const blad = 'matmul: Input operand 1 has a mismatch in its core dimension 0, with gufunc signature (n?,k),(k,m?)->(n?,m?) (size ' + k2 + ' is different from ' + k + ')';
      return { m, k, k2, n, A, B, C, ok, i, j, cij: ok ? C[i][j] : 0, sklad, blad, ka: mzKszt(m, k), kb: mzKszt(k2, n), kc: mzKszt(m, n), mk1: m * k + 1, kn1: k2 * n + 1, ile: m * n, mnozen: m * n * k,
        kc_txt: k === k2 ? mzKszt(m, n) : _T('— (błąd)'), ile_txt: k === k2 ? _F('{0} komórek', m * n) : _T('nie powstaje'), cij_txt: ok ? String(C[i][j]) : '—', sklad_txt: ok ? sklad : _T('brak — kształty nie pasują'),
        sens_txt: ok ? _F('Komórka C[{0}, {1}] = wiersz {0} macierzy A · kolumna {1} macierzy B = {2} = <b>{3}</b>. (Numeracja od 0, jak w NumPy.)', i, j, sklad, C[i][j]) : _F('Każda komórka wyniku to wiersz A · kolumna B — ale wiersz A ma {0} liczb(y), a kolumna B {1}, więc nie ma czego sparować i wynik w ogóle nie powstaje.', k, k2),
        ba_ok: n === m ? 1 : 0, A_txt: lst(A.map(r => lst(r))), B_txt: lst(B.map(r => lst(r))),
        wynik_txt: ok ? _T('wynik:') + ' ' + mzKszt(m, n) + '\n#> C[' + i + ', ' + j + '] = ' + C[i][j] : _T('błąd:') + ' ' + blad,
        wynik_py: ok ? String(C[i][j]) : _T('kształty nie pasują:') + ' ' + k + ' ≠ ' + k2 };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 520, c = mob ? 30 : 40, gap = 18, x0 = 16 + 8, wA = w.k * c, hB = w.k2 * c;
        const ox = Math.max(x0 + wA + gap, (W - (wA + gap + w.n * c)) / 2 + wA + gap), oy = 30 + hB + gap, H = oy + w.m * c + 46;
        api.rozmiar(W, H);
        const kom = (x, y, v, kl, cz, fokus) => { const r = el('rect', { x, y, width: c - 3, height: c - 3, rx: 4, fill: kl, stroke: K.line, 'data-cz': cz }); svg.appendChild(r);
          svg.appendChild(el('text', { x: x + (c - 3) / 2, y: y + c / 2 + 3, 'text-anchor': 'middle', class: 'zw-tick', fill: K.ink, 'data-cz': cz, style: 'font-weight:600' }, v)); return r; };
        const lA = ox - gap - wA;
        svg.appendChild(el('text', { x: lA, y: oy - 8, class: 'zw-et', fill: K.blue, 'data-cz': 'A' }, 'A ' + w.ka));
        svg.appendChild(el('text', { x: ox, y: 20, class: 'zw-et', fill: LK.pomaranczowy, 'data-cz': 'B' }, 'B ' + w.kb));
        w.A.forEach((r, a) => r.forEach((v, b) => kom(lA + b * c, oy + a * c, v, w.ok && a === w.i ? LK.a('niebieski', .30) : LK.a('niebieski', .08), a === w.i ? 'A wiersz' : 'A')));
        w.B.forEach((r, a) => r.forEach((v, b) => kom(ox + b * c, 30 + a * c, v, w.ok && b === w.j ? LK.a('pomaranczowy', .30) : LK.a('pomaranczowy', .08), b === w.j ? 'B kolumna' : 'B')));
        if (w.ok) {
          w.C.forEach((r, a) => r.forEach((v, b) => { const x = ox + b * c, y = oy + a * c, akt = a === w.i && b === w.j;
            const g = el('g', { tabindex: 0, role: 'button', class: 'zw-ciagnij', 'aria-label': _T('komórka wyniku') + ' ' + a + ', ' + b + ' = ' + v, 'data-fokus': 'c' + a + b });
            g.appendChild(el('rect', { x, y, width: c - 3, height: c - 3, rx: 4, fill: akt ? LK.a('zloty', .6) : LK.a('zloty', .15), stroke: akt ? K.brassD : K.line, 'stroke-width': akt ? 2.5 : 1, 'data-cz': akt ? 'C cij' : 'C' }));
            g.appendChild(el('text', { x: x + (c - 3) / 2, y: y + c / 2 + 3, 'text-anchor': 'middle', class: 'zw-tick', fill: K.ink, style: 'font-weight:700', 'pointer-events': 'none' }, v));
            api.przeciagaj(g, () => { st.i = a; st.j = b; });      // klik = wybór komórki
            api.strzalki(g, (dx, dy) => { st.i = clamp(a - dy, 0, w.m - 1); st.j = clamp(b + dx, 0, w.n - 1); }, true);
            svg.appendChild(g); }));
          svg.appendChild(el('text', { x: ox, y: oy + w.m * c + 20, class: 'zw-et', fill: K.brassD, 'data-cz': 'C' }, 'C = A @ B  ' + w.kc));
        } else {
          svg.appendChild(el('rect', { x: ox, y: oy, width: Math.max(c * 2, W - ox - 16), height: w.m * c, rx: 6, fill: LK.a('czerwony', .10), stroke: K.rust, 'stroke-dasharray': '5 4', 'data-cz': 'kk' }));
          svg.appendChild(el('text', { x: ox + 10, y: oy + 20, class: 'zw-et', fill: K.rust, 'data-cz': 'kk' }, _F('✗ {0} kolumn(y) A ≠ {1} wiersz(e) B', w.k, w.k2)));
        }
        // klamry wymiarów wewnętrznych
        svg.appendChild(el('text', { x: lA + wA / 2, y: oy + w.m * c + 20, 'text-anchor': 'middle', class: 'zw-tick', fill: w.ok ? K.moss : K.rust, 'data-cz': 'kk' }, _T('kolumn:') + ' ' + w.k));
        svg.appendChild(el('text', { x: ox - 8, y: 30 + hB / 2, 'text-anchor': 'end', class: 'zw-tick', fill: w.ok ? K.moss : K.rust, 'data-cz': 'kk' }, _T('wierszy:') + ' ' + w.k2));
      },
    },
  }, {
    takze: ['pojecie-mnozenie-macierzy', 'pojecie-transpozycja', 'pojecie-macierz'],
    zajawka: '(m, k) @ (k, n) → (m, n): wewnętrzne wymiary muszą być równe; każda komórka = wiersz · kolumna',
    lead: 'Mnożenie macierzy to wiele iloczynów skalarnych naraz: każda komórka wyniku = wiersz lewej macierzy · kolumna prawej. Żeby to miało sens, wiersz lewej musi mieć tyle liczb, ile kolumna prawej. Stąd złota zasada kształtów: <b>(m, k) @ (k, n) → (m, n)</b> — środkowe liczby muszą być równe i „znikają”.',
    przewidz: { pytanie: 'A ma kształt (2, 3), B ma (2, 2). Czy A @ B się policzy?', opcje: ['tak, wynik (2, 2)', 'nie — błąd kształtów', 'tak, wynik (3, 2)'], poprawna: 1, ustaw: { m: 2, k: 3, k2: 2, n: 2 },
      wyjasnienie: 'A ma 3 kolumny, a B tylko 2 wiersze — wiersz A (3 liczby) nie ma z czym się sparować. NumPy rzuci ValueError: „…size 2 is different from 3”.' },
    obraz_tytul: 'zmieniaj kształty; kliknij komórkę wyniku',
    obraz_opis: 'Macierz A po lewej, B u góry i wynik C na przecięciu; zaznaczony wiersz A i kolumna B dające wybraną komórkę',
    podpis: '<b class="k-niebieski">A</b> po lewej, <b class="k-pomaranczowy">B</b> u góry, <b class="k-zloty-ciemny">C</b> na przecięciu (jak w tabliczce mnożenia). Zaznaczona komórka C = podświetlony <b>wiersz A</b> · podświetlona <b>kolumna B</b>. Kliknij inną komórkę.',
    kontrolki: [
      { param: 'm', typ: 'suwak', min: 1, max: 4, krok: 1, wartosc: 2, etykieta: 'A: wiersze m' },
      { param: 'k', typ: 'suwak', min: 1, max: 4, krok: 1, wartosc: 3, etykieta: 'A: kolumny k' },
      { param: 'k2', typ: 'suwak', min: 1, max: 4, krok: 1, wartosc: 3, etykieta: 'B: wiersze' },
      { param: 'n', typ: 'suwak', min: 1, max: 4, krok: 1, wartosc: 2, etykieta: 'B: kolumny n' },
    ],
    liczby: [
      { et: 'kształty', w: '{{ka}} @ {{kb}}', pod: 'wewnętrzne: {{k}} i {{k2}}', cz: 'kk' },
      { et: 'wynik C', w: '{{kc_txt}}', pod: '{{ile_txt}}', cz: 'C' },
      { et: 'C[{{i}}, {{j}}]', w: '{{cij_txt}}', pod: '{{sklad_txt}}', cz: 'cij' },
      { et: 'mnożeń razem', w: '{{mnozen}}', pod: 'm · n · k', cz: 'C' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'ok', rowne: 0 }, kolor: 'bad', tekst: '<b>Nie pasuje: {{ka}} @ {{kb}}.</b> A ma {{k}} kolumn(y), a B {{k2}} wiersz(e) — wiersz A i kolumna B mają różne długości, więc nie da się ich pomnożyć parami. Popraw jeden kształt albo transponuj (.T).' },
        { gdy: { w: 'ba_ok', rowne: 0 }, kolor: 'mid', tekst: '<b>A @ B działa ({{kc}}), ale B @ A już nie</b> — kolejność ma znaczenie! B ma {{n}} kolumn(y), a A {{m}} wiersz(e).' },
        { kolor: 'good', tekst: '<b>Pasuje: {{ka}} @ {{kb}} → {{kc}}.</b> Tu również B @ A by się policzyło (wynik innego kształtu i inne liczby).' },
      ],
      akapity: [
        '<b>Sens.</b> {{sens_txt}}',
        '<b>Reguła kształtów.</b> (m, k) @ (k, n) → (m, n). Środek (k) musi się zgadzać, bo tyle jest par do pomnożenia; zostają brzegi: tyle wierszy, ile miała A, i tyle kolumn, ile miała B.',
        '<b>W ML:</b> X ma kształt (wiersze, cechy), wagi w — (cechy,). X @ w daje jedną prognozę na wiersz: (wiersze,). Gdy cech jest za mało albo za dużo, dostaniesz właśnie ten błąd kształtów — wtedy najpierw <code>print(X.shape, w.shape)</code>.',
      ],
    },
    biblioteka: {
      tytul: 'To samo w NumPy',
      intro: 'Kształty ustawiasz <code>reshape</code>, mnożysz <code>@</code>; przy złych kształtach NumPy rzuca ValueError:',
      kod: R`import numpy as np

A = np.arange(1, {{mk1}}).reshape({{m}}, {{k}})  #@A
B = np.arange(1, {{kn1}}).reshape({{k2}}, {{n}})  #@B
print(A.shape, "@", B.shape)  #@kk
#> {{ka}} @ {{kb}}
try:
    C = A @ B  #@C
    print("wynik:", C.shape)
    print(f"C[{{i}}, {{j}}] =", C[{{i}}, {{j}}])  #@cij
except ValueError as e:
    print("błąd:", e)
#> {{wynik_txt}}`,
      opis: 'Transpozycja <code>B.T</code> zamienia wiersze z kolumnami — częsty ratunek przy złych kształtach. <code>A * B</code> (gwiazdka) to coś innego: mnożenie element po elemencie, wymaga takich samych (albo broadcastowalnych) kształtów.',
    },
    wzor: {
      tex: [R`\cz{cij}{C_{ij}} = \sum_{t=1}^{\cz{kk}{k}} \cz{A}{A_{it}}\,\cz{B}{B_{tj}} \qquad (\cz{A}{m}\times\cz{kk}{k})\,@\,(\cz{kk}{k}\times\cz{B}{n}) \;\to\; (\cz{C}{m\times n})`,
        R`{{ka}} @ {{kb}} \;\to\; {{kc}}`],
      legenda: [
        ['A', R`A`, 'lewa macierz (niebieska), wiersze m'], ['B', R`B`, 'prawa macierz (pomarańczowa), kolumny n'],
        ['kk', R`k`, 'wymiar wewnętrzny — musi być równy w obu'], ['C', R`C`, 'wynik (złoty), kształt (m, n)'], ['cij', R`C_{ij}`, 'jedna komórka = wiersz · kolumna'],
      ],
      python: R`A = {{A_txt}}  #@A
B = {{B_txt}}  #@B
if len(A[0]) != len(B):  #@kk
    print("kształty nie pasują:", len(A[0]), "≠", len(B))
else:
    C = [[sum(A[r][t] * B[t][c] for t in range(len(B))) for c in range(len(B[0]))] for r in range(len(A))]  #@C
    print(C[{{i}}][{{j}}])  #@cij
#> {{wynik_py}}`,
    },
    wynika: {
      strefy: [
        { kolor: 'bad', gdy: { w: 'ok', rowne: 0 }, html: '<b>ValueError (matmul … mismatch)</b>: sprawdź <code>.shape</code> obu stron; zwykle brakuje <code>.T</code> albo <code>reshape(-1, 1)</code>.' },
        { kolor: 'good', gdy: { w: 'ok', rowne: 1 }, html: '<b>Pasuje</b>: wynik ma wiersze z lewej i kolumny z prawej. Kolejność czynników ma znaczenie (A @ B ≠ B @ A).' },
      ],
      praktyka: '<b>W praktyce ML:</b> <code>X @ w</code> (n, p) @ (p,) → (n,) to prognozy regresji liniowej; <code>X @ W</code> (n, p) @ (p, h) → (n, h) to warstwa sieci z h neuronami; <code>X.T @ X</code> (p, n) @ (n, p) → (p, p) to macierz, z której liczy się OLS i kowariancję. Najczęstszy błąd początkujących: jedna kolumna jako (n,) zamiast (n, 1) — <code>reshape(-1, 1)</code>. <i>Dalej:</i> odwrotność i układ równań (OLS wzorem), wartości własne → PCA.',
    },
    zadania: [
      { tresc: '<b>A.</b> Ustaw kształty tak, żeby wynik miał kształt (3, 1) — „jedna prognoza dla każdego z 3 wierszy”.', warunek: [{ w: 'ok', rowne: 1 }, { w: 'm', rowne: 3 }, { w: 'n', rowne: 1 }], stan: '{{ka}} @ {{kb}} → {{kc}}', ok: 'Tak wygląda X @ w z wagami jako kolumną.', podpowiedz: 'm = 3, n = 1, a k i wiersze B — równe.' },
      { tresc: '<b>B.</b> Ustaw tak, żeby A @ B działało, ale B @ A — NIE.', warunek: [{ w: 'ok', rowne: 1 }, { w: 'ba_ok', rowne: 0 }], stan: '{{ka}} @ {{kb}}', ok: 'Kolejność ma znaczenie.', podpowiedz: 'B @ A wymaga, żeby kolumn B było tyle, ile wierszy A.' },
      { tresc: '<b>C.</b> (2, 3) @ (3, 5) — ile liczb ma wynik?', odpowiedz: 10, tolerancja: 0.001, wyjasnienie: 'Wynik (2, 5): 2 · 5 = 10 komórek; każda to suma 3 iloczynów.', podpowiedz: 'Zostają zewnętrzne wymiary.' },
    ],
    piaskownica: w => ({ tryb: 'kroki', zbiory: [{ nazwa: 'A', rodz: 'n', tekst: w.A.map(r => r.join(', ')).join('; ') }, { nazwa: 'B', rodz: 'n', tekst: w.B.map(r => r.join(', ')).join('; ') }], kroki: [{ op: 'n_matmul', p: { druga: 'B' }, cel: 'A' }] }),
  });

  // ════════════════════ M5. FUNKCJE: liniowa · kwadratowa · wykładnicza · logarytm · sigmoid ════════════════════
  const FN = {
    lin: { n: 'liniowa', f: (x, a, b) => a * x + b, np: 'a * x + b', py: 'a * x + b', tex: R`y = \cz{a}{a}\,x + \cz{b}{b}`, opis: 'y = a·x + b' },
    kw: { n: 'kwadratowa', f: (x, a, b) => a * ((x - b) * (x - b)), np: 'a * (x - b) ** 2', py: 'a * (x - b) ** 2', tex: R`y = \cz{a}{a}\,(x - \cz{b}{b})^2`, opis: 'y = a·(x − b)²' },
    exp: { n: 'wykładnicza', f: (x, a, b) => Math.exp(a * x) + b, np: 'np.exp(a * x) + b', py: 'math.exp(a * x) + b', tex: R`y = e^{\cz{a}{a}\,x} + \cz{b}{b}`, opis: 'y = e^(a·x) + b' },
    log: { n: 'logarytm', f: (x, a, b) => a * Math.log(x) + b, np: 'a * np.log(x) + b', py: 'a * math.log(x) + b', tex: R`y = \cz{a}{a}\,\ln x + \cz{b}{b}`, opis: 'y = a·ln(x) + b' },
    sig: { n: 'sigmoid', f: (x, a, b) => 1 / (1 + Math.exp(-a * (x - b))), np: '1 / (1 + np.exp(-a * (x - b)))', py: '1 / (1 + math.exp(-a * (x - b)))', tex: R`y = \frac{1}{1 + e^{-\cz{a}{a}\,(x - \cz{b}{b})}}`, opis: 'y = 1 / (1 + e^(−a·(x − b)))' },
  };
  const FN_X = [-2, -1, 0, 1, 2], FN_XL = [0.5, 1, 2, 3, 4];
  dodaj('mat-funkcje', 'm_funkcje', {
    start: () => ({ typ: 'sig', a: 1, b: 0, x0: 1 }),
    policz(st) {
      const t = FN[st.typ] ? st.typ : 'lin', F = FN[t], a = +st.a, b = +st.b, x0 = t === 'log' ? Math.max(0.25, +st.x0) : +st.x0, xs = t === 'log' ? FN_XL : FN_X, ys = xs.map(x => F.f(x, a, b)), y0c = F.f(x0, a, b), y0 = (t === 'lin' || t === 'kw') && [a, b, x0].every(Number.isInteger) ? y0c + 0 : y0c;   // same int w Pythonie → bez „-0.0”
      return { typ: t, nazwa: _T(F.n), f_np: F.np, f_py: F.py, f_tex: F.tex, wzor_txt: F.opis, a, b, x0, y0, xs, ys, xs_txt: lst(xs.map(pyR)), ys_txt: lst(ys.map(v => pyR(npRound(v, 3)))),
        y_min: Math.min(...ys), y_max: Math.max(...ys), rosnie: ys[4] > ys[0] ? 1 : 0, y_srodek: t === 'sig' ? F.f(b, a, b) : 0, pol: t === 'log' ? Math.exp(-b / (a || 1e-300)) : 0, imp: t === 'exp' || t === 'log' || t === 'sig' ? 'import math\n\n' : '' };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 520, L = mob ? 34 : 44, Rr = W - 14, T = 14, H = 360, B = H - 34; api.rozmiar(W, H);
        const sig = w.typ === 'sig', xmin = -4, xmax = 4, ymin = sig ? -0.25 : -5, ymax = sig ? 1.25 : 5, yk = sig ? 0.25 : 1;
        const sx = v => L + (v - xmin) / (xmax - xmin) * (Rr - L), sy = v => B - (clamp(v, ymin - 1, ymax + 1) - ymin) / (ymax - ymin) * (B - T);
        for (let i = 0; i <= Math.round((ymax - ymin) / yk); i++) { const v = +(ymin + i * yk).toFixed(4); svg.appendChild(el('line', { x1: L, x2: Rr, y1: sy(v), y2: sy(v), stroke: v ? K.line : K.muted, 'stroke-width': v ? 0.5 : 1.3 })); if (!mob || i % 2 === 0) svg.appendChild(el('text', { x: L - 6, y: sy(v) + 4, 'text-anchor': 'end', class: 'zw-tick' }, pl(v))); }
        for (let v = xmin; v <= xmax; v++) { svg.appendChild(el('line', { x1: sx(v), x2: sx(v), y1: T, y2: B, stroke: v ? K.line : K.muted, 'stroke-width': v ? 0.5 : 1.3 })); svg.appendChild(el('text', { x: sx(v), y: B + 16, 'text-anchor': 'middle', class: 'zw-tick' }, pl(v))); }
        const cid = 'zwfn' + Math.random().toString(36).slice(2, 7), cp = el('clipPath', { id: cid }); cp.appendChild(el('rect', { x: L, y: T, width: Rr - L, height: B - T })); svg.appendChild(cp);
        const g = el('g', { 'clip-path': 'url(#' + cid + ')' }); svg.appendChild(g);
        if (w.typ === 'sig') [0, 1].forEach(v => g.appendChild(el('line', { x1: L, x2: Rr, y1: sy(v), y2: sy(v), stroke: K.moss, 'stroke-dasharray': '4 4', 'stroke-width': 1.4 })));
        const F = FN[w.typ]; let d = '', x = w.typ === 'log' ? 0.02 : xmin;
        for (; x <= xmax + 1e-9; x += 0.02) { const y = F.f(x, w.a, w.b); if (!isFinite(y)) continue; d += (d ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + sy(y).toFixed(1); }
        g.appendChild(el('path', { d, fill: 'none', stroke: K.ink, 'stroke-width': 2.6, 'data-cz': 'f a b' }));
        w.xs.forEach((xx, i) => { if (xx <= xmax) g.appendChild(el('circle', { cx: sx(xx), cy: sy(w.ys[i]), r: 4.5, fill: K.blue, 'data-cz': 'tab' })); });
        g.appendChild(el('line', { x1: sx(w.x0), x2: sx(w.x0), y1: sy(0), y2: sy(w.y0), stroke: K.brassD, 'stroke-dasharray': '4 3', 'stroke-width': 1.5 }));
        g.appendChild(el('circle', { cx: sx(w.x0), cy: sy(w.y0), r: 7, fill: K.brass, stroke: K.brassD, 'stroke-width': 2, 'data-cz': 'x0' }));
        svg.appendChild(el('text', { x: sx(w.x0) + (w.x0 > 2 ? -10 : 10), y: clamp(sy(w.y0) - 10, T + 12, B - 6), 'text-anchor': w.x0 > 2 ? 'end' : 'start', class: 'zw-et', fill: K.brassD, 'data-cz': 'x0' }, 'f(' + pl(w.x0) + ') = ' + pl(w.y0, 3)));
        svg.appendChild(el('text', { x: Rr - 4, y: T + 14, 'text-anchor': 'end', class: 'zw-et', fill: K.ink }, w.nazwa + ': ' + F.opis.replace(/a/g, pl(w.a)).replace(/\bb\b/g, pl(w.b))));
      },
    },
  }, {
    takze: ['pojecie-aktywacja', 'pojecie-regresja-logistyczna'],
    zajawka: 'pięć kształtów, które wracają w ML: prosta, parabola błędu, wzrost wykładniczy, logarytm i sigmoid',
    lead: 'Prawie każdy model ML składa się z kilku prostych funkcji. Prosta — regresja liniowa. Parabola — kształt błędu (MSE). Wykładnicza — wzrost „procent od procentu” i softmax. Logarytm — „ściskanie” dużych liczb i log-loss. Sigmoid — zamiana dowolnej liczby na prawdopodobieństwo w regresji logistycznej. Dwa pokrętła a i b zmieniają każdą z nich.',
    przewidz: { pytanie: 'Sigmoid: co się stanie, gdy zwiększysz a (stromość) z 1 do 3?', opcje: ['krzywa stanie się bardziej stroma — prawie schodek', 'przesunie się w prawo', 'przekroczy 1'], poprawna: 0, ustaw: { typ: 'sig', a: 3, b: 0 },
      wyjasnienie: 'Przy a = 3 krzywa przechodzi z ~0 do ~1 na krótkim odcinku: f(1) = {{y0|3}}. Nigdy nie wyjdzie poza (0, 1) — dlatego nadaje się na prawdopodobieństwo. Przesuwa ją b.' },
    obraz_tytul: 'wybierz funkcję, kręć a i b, przesuwaj punkt x',
    obraz_opis: 'Wykres wybranej funkcji z zaznaczonymi punktami tabeli i wartością w punkcie x',
    podpis: '<b>Czarna krzywa</b> = funkcja. <b class="k-niebieski">Niebieskie kropki</b> = tabela wartości (ta sama, co w NumPy). <b class="k-zloty-ciemny">Złoty punkt</b> = wartość w wybranym x. Przy sigmoidzie zielone linie 0 i 1 to granice, których krzywa nie przekracza.',
    kontrolki: [
      { param: 'typ', typ: 'przelacznik', etykieta: 'funkcja:', opcje: [['liniowa', 'lin'], ['kwadratowa', 'kw'], ['wykładnicza', 'exp'], ['logarytm', 'log'], ['sigmoid', 'sig']], wartosc: 'sig' },
      { param: 'a', typ: 'suwak', min: -3, max: 3, krok: 0.25, wartosc: 1, etykieta: 'a (nachylenie / stromość / tempo)' },
      { param: 'b', typ: 'suwak', min: -3, max: 3, krok: 0.25, wartosc: 0, etykieta: 'b (przesunięcie)' },
      { param: 'x0', typ: 'suwak', min: -4, max: 4, krok: 0.25, wartosc: 1, etykieta: 'punkt x' },
    ],
    liczby: [
      { et: 'funkcja', w: '{{nazwa}}', pod: '{{wzor_txt}}', cz: 'f' },
      { et: 'f({{x0}})', w: '{{y0|3}}', pod: 'a = {{a}}, b = {{b}}', cz: 'x0' },
      { et: 'tabela: x', w: '<span class="zw-male">{{xs_txt}}</span>', pod: '', cz: 'tab' },
      { et: 'tabela: y (≈ 3 miejsca)', w: '<span class="zw-male">{{ys_txt}}</span>', pod: '', cz: 'tab' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'typ', rowne: 'lin' }, kolor: 'good', tekst: '<b>Prosta: y = a·x + b.</b> a = {{a}} to nachylenie (o ile rośnie y, gdy x rośnie o 1), b = {{b}} to wartość przy x = 0. <b>W ML:</b> regresja liniowa — „cena = a · metraż + b”; w wielu cechach x · w + b.' },
        { gdy: { w: 'typ', rowne: 'kw' }, kolor: 'good', tekst: '<b>Parabola: y = a·(x − b)².</b> Dołek (a &gt; 0) albo górka (a &lt; 0) w x = b. <b>W ML:</b> tak wygląda błąd MSE w zależności od jednej wagi — spadek gradientu zjeżdża do dna takiej miski. Kwadrat karze duże pomyłki dużo mocniej niż małe.' },
        { gdy: { w: 'typ', rowne: 'exp' }, kolor: 'good', tekst: '<b>Wykładnicza: y = e^(a·x) + b.</b> Przy a &gt; 0 każdy krok w prawo MNOŻY wartość (procent od procentu), przy a &lt; 0 — szybko gaśnie. <b>W ML:</b> softmax (e^wynik), funkcja wewnątrz sigmoidu, wzrost użytkowników.' },
        { gdy: { w: 'typ', rowne: 'log' }, kolor: 'good', tekst: '<b>Logarytm: y = a·ln(x) + b.</b> Działa tylko dla x &gt; 0; każde podwojenie x dodaje tyle samo (a · 0,69). <b>W ML:</b> <code>np.log1p</code> na skośnych kwotach (ceny, sprzedaż), log-loss w klasyfikacji (−ln p karze pewne pomyłki), skale logarytmiczne na wykresach.' },
        { kolor: 'good', tekst: '<b>Sigmoid: y = 1 / (1 + e^(−a·(x − b))).</b> Każdą liczbę zamienia na wartość między 0 a 1; w x = b daje dokładnie 0,5. <b>W ML:</b> regresja logistyczna (wynik → prawdopodobieństwo klasy 1) i próg 0,5; a = stromość (pewność), b = gdzie „przełącza”.' },
      ],
      akapity: [
        '<b>Jak czytać.</b> Funkcja to maszynka: wkładasz x, wychodzi y. Teraz f({{x0}}) = {{y0|3}}. Pokrętło a zmienia „ostrość” kształtu, b przesuwa go w poziomie albo w pionie.',
        '<b>Tabela.</b> Dla x = {{xs_txt}} wychodzi y ≈ {{ys_txt}}. NumPy liczy całą tabelę naraz (wektorowo), jak w kroku obok.',
        '<b>Wniosek.</b> Rozpoznawaj kształty: prosta (stały przyrost), parabola (dołek), wykładnicza (mnożenie), logarytm (spowalnianie), sigmoid (schodek z miękkim przejściem). Każdy z nich ma swoje miejsce w modelach.',
      ],
    },
    biblioteka: {
      tytul: 'To samo w NumPy',
      intro: 'NumPy liczy funkcję dla całej tablicy x naraz — bez pętli:',
      kod: R`import numpy as np

a, b = {{a}}, {{b}}  #@a b
x = np.array({{xs_txt}})  #@tab
f = lambda x: {{f_np}}  #@f
print(np.round(f(x), 3).tolist())  #@tab
#> {{ys_txt}}
x0 = {{x0}}  #@x0
print(f"f({x0}) = {f(x0):.3f}")
#> f({{x0}}) = {{y0|3}}`,
      opis: 'Gotowe funkcje: <code>np.exp</code>, <code>np.log</code>, <code>np.log1p</code> (= ln(1 + x), bezpieczne dla 0), sigmoid w scipy: <code>scipy.special.expit(x)</code>. Regresja logistyczna w sklearn zwraca sigmoid wyniku: <code>model.predict_proba(X)[:, 1]</code>.',
    },
    wzor: {
      tex: [R`{{f_tex}}`, R`f({{x0}}) = {{y0|3}}`],
      legenda: [
        ['a', R`a`, 'pierwsze pokrętło: nachylenie / stromość / tempo'], ['b', R`b`, 'drugie pokrętło: przesunięcie'],
        ['f', R`f(x)`, 'czarna krzywa'], ['x0', R`x_0`, 'złoty punkt'], ['tab', R`x_i`, 'punkty tabeli (niebieskie)'],
      ],
      python: R`{{imp}}a, b = {{a}}, {{b}}  #@a b
def f(x):  #@f
    return {{f_py}}
print(f"{f({{x0}}):.3f}")  #@x0
#> {{y0|3}}`,
    },
    wynika: {
      strefy: [
        { kolor: 'good', gdy: { w: 'typ', rowne: 'lin' }, html: '<b>Liniowa</b> → <code>LinearRegression</code>, trend w czasie, przeliczanie jednostek.' },
        { kolor: 'good', gdy: { w: 'typ', rowne: 'kw' }, html: '<b>Kwadratowa</b> → MSE, wariancja (średni kwadrat odchylenia), <code>PolynomialFeatures</code>.' },
        { kolor: 'good', gdy: { w: 'typ', rowne: 'exp' }, html: '<b>Wykładnicza</b> → softmax w sieciach, odsetki składane, rozkład wykładniczy czasu czekania.' },
        { kolor: 'good', gdy: { w: 'typ', rowne: 'log' }, html: '<b>Logarytm</b> → <code>np.log1p</code> skośnego celu, log-loss, skala log na wykresach.' },
        { kolor: 'good', gdy: { w: 'typ', rowne: 'sig' }, html: '<b>Sigmoid</b> → regresja logistyczna, wyjście sieci w klasyfikacji binarnej, próg decyzji.' },
      ],
      praktyka: '<b>W praktyce DA/ML:</b> kolumnę skośną (ceny, dochody) logarytmuje się przed modelem: <code>y_log = np.log1p(y)</code>, a prognozę odwraca <code>np.expm1</code>. Model logistyczny to sigmoid z prostej: p = sigmoid(x · w + b). Funkcja błędu MSE to suma parabol. <i>Dalej:</i> pochodna — w którą stronę i jak szybko funkcja się zmienia.',
    },
    zadania: [
      { tresc: '<b>A.</b> Sigmoid: ustaw tak, żeby f(0) = 0,5, a f(1) było większe niż 0,9.', warunek: [{ w: 'typ', rowne: 'sig' }, { w: 'b', rowne: 0 }, { w: 'x0', rowne: 1 }, { w: 'y0', od: 0.9 }], stan: 'b = {{b}}, a = {{a}}, f({{x0}}) = {{y0|3}}', ok: 'Środek w 0, a krzywa stroma.', podpowiedz: 'b = 0 (środek), punkt x = 1, a zwiększaj stromość a.' },
      { tresc: '<b>B.</b> Liniowa: ustaw prostą, która przechodzi przez punkty (0, 1) i (2, 0).', warunek: [{ w: 'typ', rowne: 'lin' }, { w: 'a', rowne: -0.5 }, { w: 'b', rowne: 1 }], stan: 'y = {{a}}·x + {{b}}', ok: 'Nachylenie −0,5: dwa kroki w prawo = jeden w dół.', podpowiedz: 'b = wartość przy x = 0; a = zmiana y ÷ zmiana x.' },
      { tresc: '<b>C.</b> Ile wynosi sigmoid(0), czyli 1 / (1 + e⁰)?', odpowiedz: 0.5, tolerancja: 0.001, wyjasnienie: 'e⁰ = 1, więc 1 / (1 + 1) = 0,5 — środek, „pół na pół”.', podpowiedz: 'Dowolna liczba do potęgi 0 to 1.' },
    ],
    piaskownica: w => ({ tryb: 'kroki', zbiory: [{ nazwa: 'x', rodz: 'n', tekst: w.xs.join(', ') }], kroki: [{ op: 'n_fun', p: { fn: { lin: 'x ** 2', kw: 'x ** 2', exp: 'np.exp', log: 'np.log', sig: 'sigmoid' }[w.typ] }, cel: 'x' }] }),
  });

  // ════════════════════ M6. POCHODNA: STYCZNA I NACHYLENIE → SPADEK GRADIENTU ════════════════════
  const PO = {
    parabola: { n: '(x − 3)² + 1', f: x => (x - 3) * (x - 3) + 1, df: x => 2 * (x - 3), np: '(x - 3) ** 2 + 1', dnp: '2 * (x0 - 3)', tex: R`f(x) = (x-3)^2 + 1,\quad \cz{df}{f'(x) = 2(x-3)}`, x: [-1, 7], y: [-1, 17] },
    fala: { n: 'x³/3 − 2x + 3', f: x => x * x * x / 3 - 2 * x + 3, df: x => x * x - 2, np: 'x * x * x / 3 - 2 * x + 3', dnp: 'x0 * x0 - 2', tex: R`f(x) = \tfrac{x^3}{3} - 2x + 3,\quad \cz{df}{f'(x) = x^2 - 2}`, x: [-3.5, 3.5], y: [-3, 9] },
  };
  const PO_H = [1, 0.1, 0.01, 0.001];
  dodaj('mat-pochodna', 'm_pochodna', {
    start: () => ({ fn: 'parabola', x0: 5, h: 1 }),
    policz(st) {
      const t = PO[st.fn] ? st.fn : 'parabola', F = PO[t], x0 = clamp(+st.x0, F.x[0] + 0.5, F.x[1] - 0.5), h = +st.h, f0 = F.f(x0), f1 = F.f(x0 + h), siecz = (f1 - f0) / h, d = F.df(x0);
      const calk = Number.isInteger(x0), dpy = calk ? d + 0 : d, nowe = x0 - 0.1 * dpy, sie4 = PO_H.map(hh => pyR(npRound((F.f(x0 + hh) - f0) / hh, 4)));
      return { fn: t, f_n: F.n, f_np: F.np, df_np: F.dnp, f_tex: F.tex, x0, h, f0, f1, siecz, d: dpy, d_abs: Math.abs(dpy), blad: siecz - dpy, blad_abs: Math.abs(siecz - dpy), nowe, f_nowe: F.f(nowe), spadek: f0 - F.f(nowe),
        sieczne: lst(sie4), d_txt: calk ? String(dpy) : pyR(dpy), kier: _T(Math.abs(dpy) < 1e-12 ? 'płasko — tu jest dołek albo górka (pochodna 0)' : (dpy > 0 ? 'funkcja rośnie → żeby zejść w dół, idź w LEWO (zmniejsz x)' : 'funkcja maleje → żeby zejść w dół, idź w PRAWO (zwiększ x)')),
        znak: Math.abs(dpy) < 1e-12 ? 0 : (dpy > 0 ? 1 : -1), krok: -0.1 * dpy };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const F = PO[w.fn], W = api.W, mob = W < 520, L = mob ? 34 : 44, Rr = W - 14, T = 14, H = 380, B = H - 34; api.rozmiar(W, H);
        const [xmin, xmax] = F.x, [ymin, ymax] = F.y, sx = v => L + (v - xmin) / (xmax - xmin) * (Rr - L), sy = v => B - (clamp(v, ymin - 3, ymax + 3) - ymin) / (ymax - ymin) * (B - T);
        for (let v = Math.ceil(ymin); v <= ymax; v++) if (v % 2 === 0 || ymax - ymin < 13) { svg.appendChild(el('line', { x1: L, x2: Rr, y1: sy(v), y2: sy(v), stroke: v ? K.line : K.muted, 'stroke-width': v ? 0.5 : 1.3 })); svg.appendChild(el('text', { x: L - 6, y: sy(v) + 4, 'text-anchor': 'end', class: 'zw-tick' }, pl(v))); }
        for (let v = Math.ceil(xmin); v <= xmax; v++) svg.appendChild(el('text', { x: sx(v), y: B + 16, 'text-anchor': 'middle', class: 'zw-tick' }, pl(v)));
        svg.appendChild(el('line', { x1: L, x2: Rr, y1: B, y2: B, stroke: K.muted }));
        const cid = 'zwpo' + Math.random().toString(36).slice(2, 7), cp = el('clipPath', { id: cid }); cp.appendChild(el('rect', { x: L, y: T, width: Rr - L, height: B - T })); svg.appendChild(cp);
        const g = el('g', { 'clip-path': 'url(#' + cid + ')' }); svg.appendChild(g);
        let d = ''; for (let x = xmin; x <= xmax + 1e-9; x += 0.02) d += (d ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + sy(F.f(x)).toFixed(1);
        g.appendChild(el('path', { d, fill: 'none', stroke: K.ink, 'stroke-width': 2.4, 'data-cz': 'f' }));
        const prosta = (s, kol, cz, dash) => g.appendChild(el('line', { x1: sx(xmin), y1: sy(w.f0 + s * (xmin - w.x0)), x2: sx(xmax), y2: sy(w.f0 + s * (xmax - w.x0)), stroke: kol, 'stroke-width': 2.2, 'stroke-dasharray': dash || null, 'data-cz': cz }));
        prosta(w.siecz, LK.pomaranczowy, 'siecz h', '6 4');
        prosta(w.d, K.rust, 'df');
        g.appendChild(el('circle', { cx: sx(w.x0 + w.h), cy: sy(w.f1), r: 5.5, fill: LK.pomaranczowy, 'data-cz': 'h siecz' }));
        // krok spadku gradientu
        if (w.znak) { g.appendChild(el('line', { x1: sx(w.x0), y1: B - 14, x2: sx(w.nowe), y2: B - 14, stroke: K.moss, 'stroke-width': 3.5, 'data-cz': 'krok' }));
          g.appendChild(el('circle', { cx: sx(w.nowe), cy: sy(w.f_nowe), r: 6, fill: K.moss, stroke: K.paper, 'stroke-width': 2, 'data-cz': 'krok' })); }
        const pt = el('g', { tabindex: 0, role: 'slider', class: 'zw-ciagnij', 'data-fokus': 'x0', 'aria-label': _T('punkt x0 =') + ' ' + w.x0, 'aria-valuenow': w.x0 });
        pt.appendChild(el('circle', { cx: sx(w.x0), cy: sy(w.f0), r: 8.5, fill: K.brass, stroke: K.brassD, 'stroke-width': 2.5, 'data-cz': 'x0' }));
        api.przeciagaj(pt, X => { st.x0 = clamp(Math.round((xmin + (X - L) / (Rr - L) * (xmax - xmin)) * 4) / 4, F.x[0] + 0.5, F.x[1] - 0.5); });
        api.strzalki(pt, dd => { st.x0 = clamp(w.x0 + dd * 0.25, F.x[0] + 0.5, F.x[1] - 0.5); });
        svg.appendChild(pt);
        svg.appendChild(el('text', { x: Rr - 4, y: T + 14, 'text-anchor': 'end', class: 'zw-et', fill: K.rust, 'data-cz': 'df' }, _T('nachylenie stycznej') + ' f′(' + pl(w.x0) + ') = ' + pl(w.d, 3)));
        svg.appendChild(el('text', { x: Rr - 4, y: T + 32, 'text-anchor': 'end', class: 'zw-et', fill: LK.pomaranczowy, 'data-cz': 'siecz' }, _T('sieczna') + ' (h = ' + pl(w.h) + '): ' + pl(w.siecz, 3)));
      },
    },
  }, {
    zajawka: 'styczna = nachylenie w punkcie; sieczna z małym h → pochodna; znak mówi, w którą stronę jest „w dół”',
    lead: 'Pochodna mówi, jak stromo w danym miejscu idzie wykres: o ile zmieni się f, gdy x przesunie się odrobinkę. Przyłóż linijkę do krzywej tak, żeby tylko jej dotykała — to styczna; jej nachylenie to pochodna. W ML funkcja to błąd modelu, x to waga, a pochodna mówi, w którą stronę przesunąć wagę, żeby błąd zmalał.',
    przewidz: { pytanie: 'Błąd f(x) = (x − 3)² + 1, waga x = 5. Pochodna wynosi 2·(5 − 3) = 4 (dodatnia). W którą stronę przesunąć x, żeby błąd zmalał?', opcje: ['w lewo (zmniejszyć x)', 'w prawo (zwiększyć x)', 'obojętnie'], poprawna: 0, ustaw: { fn: 'parabola', x0: 5 },
      wyjasnienie: 'Dodatnia pochodna = funkcja rośnie w prawo, więc w dół jest w lewo. Krok spadku gradientu: x − 0,1 · {{d}} = <b>{{nowe|2}}</b>, błąd spada z {{f0|2}} do {{f_nowe|2}}.' },
    obraz_tytul: 'przeciągaj punkt po krzywej, zmniejszaj h',
    obraz_opis: 'Wykres funkcji ze styczną w wybranym punkcie, sieczną dla kroku h i jednym krokiem spadku gradientu',
    podpis: '<b class="k-czerwony">Czerwona prosta</b> = styczna, nachylenie = pochodna. <b class="k-pomaranczowy">Pomarańczowa przerywana</b> = sieczna przez punkt i drugi punkt odległy o h — im mniejsze h, tym bliżej stycznej. <b class="k-zielony">Zielony odcinek</b> na dole = jeden krok spadku gradientu (x − 0,1·f′(x)).',
    kontrolki: [
      { param: 'fn', typ: 'przelacznik', etykieta: 'funkcja:', opcje: [['(x − 3)² + 1 — miska błędu', 'parabola'], ['x³/3 − 2x + 3 — z górką i dołkiem', 'fala']], wartosc: 'parabola' },
      { param: 'x0', typ: 'suwak', min: -3, max: 6.5, krok: 0.25, wartosc: 5, etykieta: 'punkt x' },
      { param: 'h', typ: 'suwak', wartosci: [2, 1, 0.5, 0.1, 0.01, 0.001], wartosc: 1, etykieta: 'krok h sieczny' },
    ],
    liczby: [
      { et: 'f(x)', w: '{{f0|3}}', pod: 'w x = {{x0}}', cz: 'x0' },
      { et: 'pochodna f′(x)', w: '{{d|3}}', pod: 'nachylenie stycznej', cz: 'df' },
      { et: 'sieczna (h = {{h}})', w: '{{siecz|4}}', pod: 'różni się o {{blad|4}}', cz: 'siecz' },
      { et: 'krok w dół (lr = 0,1)', w: 'x → {{nowe|3}}', pod: 'f: {{f0|3}} → {{f_nowe|3}}', cz: 'krok' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'znak', rowne: 0 }, kolor: 'good', tekst: '<b>Pochodna = 0 — płasko.</b> Styczna jest pozioma: to dno dołka (albo szczyt górki). Spadek gradientu tu się zatrzymuje.' },
        { gdy: { w: 'znak', rowne: 1 }, kolor: 'mid', tekst: '<b>f′ = {{d|2}} &gt; 0:</b> {{kier}}. Krok −0,1·f′ = {{krok|2}}.' },
        { kolor: 'mid', tekst: '<b>f′ = {{d|2}} &lt; 0:</b> {{kier}}. Krok −0,1·f′ = +{{krok|2}}.' },
      ],
      akapity: [
        '<b>Sens.</b> Sieczna łączy dwa punkty: (x, f(x)) i (x + h, f(x + h)). Jej nachylenie to „przyrost f ÷ przyrost x” = ({{f1|3}} − {{f0|3}}) ÷ {{h}} = {{siecz|4}}. Gdy h maleje do zera, sieczna obraca się w styczną, a to nachylenie dąży do pochodnej {{d|4}}.',
        '<b>Znak mówi o kierunku, wartość — o stromości.</b> Pochodna dodatnia = pod górę w prawo, ujemna = w dół w prawo, zero = płasko. Duża |f′| = stromo (duży krok), mała = łagodnie (mały krok).',
        '<b>Spadek gradientu</b> robi dokładnie to: x_nowe = x − lr · f′(x). Tu: {{x0}} − 0,1 · {{d|3}} = {{nowe|3}}, a błąd spada o {{spadek|3}}. Gradient to ta sama pochodna, tylko dla wielu wag naraz (wektor pochodnych).',
      ],
    },
    biblioteka: {
      tytul: 'To samo w NumPy',
      intro: 'Pochodną można przybliżyć sieczną dla coraz mniejszych h — NumPy liczy kilka h naraz:',
      kod: R`import numpy as np

def f(x):
    return {{f_np}}  #@f
x0 = {{x0}}  #@x0
h = np.array([1, 0.1, 0.01, 0.001])  #@h
print(((f(x0 + h) - f(x0)) / h).round(4).tolist())   # sieczne → coraz bliżej pochodnej  #@siecz
#> {{sieczne}}
print("pochodna wzorem:", {{df_np}})  #@df
#> pochodna wzorem: {{d_txt}}`,
      opis: 'Wzór pochodnej (np. (x − 3)² → 2(x − 3)) wyprowadza się regułami albo liczy symbolicznie (<code>sympy.diff</code>). Biblioteki uczenia maszynowego (PyTorch, TensorFlow) liczą pochodne automatycznie (<i>autograd</i>) — dla milionów wag naraz. Pochodna z danych (tablicy): <code>np.gradient(y, x)</code>.',
    },
    wzor: {
      tex: [R`\cz{df}{f'(x)} = \lim_{\cz{h}{h}\to 0} \cz{siecz}{\frac{f(x+h) - f(x)}{h}} \qquad \cz{krok}{x_{\text{nowe}} = x - \eta\, f'(x)}`, R`{{f_tex}}`],
      legenda: [
        ['siecz', R`\frac{f(x+h)-f(x)}{h}`, 'nachylenie siecznej (pomarańczowa przerywana)'], ['h', R`h`, 'odległość drugiego punktu (suwak)'],
        ['df', R`f'(x)`, 'pochodna = nachylenie stycznej (czerwona)'], ['krok', R`x - \eta f'`, 'krok spadku gradientu, η = lr = 0,1 (zielony)'], ['x0', R`x`, 'punkt na krzywej (złoty)'], ['f', R`f`, 'funkcja (czarna)'],
      ],
      python: R`def f(x):
    return {{f_np}}  #@f
x0, h = {{x0}}, {{h}}  #@x0 h
sieczna = (f(x0 + h) - f(x0)) / h  #@siecz
pochodna = {{df_np}}                 # ze wzoru  #@df
x_nowe = x0 - 0.1 * pochodna         # krok spadku gradientu (lr = 0.1)  #@krok
print(f"{sieczna:.4f} {pochodna:.4f} {x_nowe:.4f} {f(x_nowe):.4f}")
#> {{siecz|4}} {{d|4}} {{nowe|4}} {{f_nowe|4}}`,
    },
    wynika: {
      strefy: [
        { kolor: 'good', gdy: { w: 'znak', rowne: 0 }, html: '<b>f′ = 0</b>: minimum (albo maksimum) — tu model przestaje się uczyć; przy „fali” uważaj: płasko jest też na szczycie górki.' },
        { kolor: 'mid', gdy: { w: 'd_abs', od: 1e-9, do: 2 }, html: '<b>Mała |f′|</b>: łagodny stok — kroki spadku gradientu są małe, uczenie zwalnia blisko dna.' },
        { kolor: 'bad', gdy: { w: 'd_abs', od: 2 }, html: '<b>Duża |f′|</b>: stromo — przy zbyt dużym lr krok może przeskoczyć dołek (zobacz Żywy wzór „Spadek gradientu”).' },
      ],
      praktyka: '<b>W praktyce ML:</b> każdy model uczony „krokami” (regresja logistyczna, <code>SGDRegressor</code>, sieci neuronowe) liczy pochodne błędu po wagach i przesuwa wagi w stronę przeciwną do gradientu. <code>learning_rate</code> (lr, η) to mnożnik kroku. Dokładne pochodne liczą biblioteki same (autograd). <i>Dalej:</i> <button type="button" class="lab-otworz-zw" data-zw="metoda-ml-funkcja-bledu-gradient-1">🔬 Żywy wzór: Spadek gradientu →</button> — wiele kroków po kolei i wpływ lr.',
    },
    zadania: [
      { tresc: '<b>A.</b> Miska błędu: przeciągnij punkt na samo dno — tam, gdzie pochodna = 0.', warunek: [{ w: 'fn', rowne: 'parabola' }, { w: 'znak', rowne: 0 }], stan: 'x = {{x0}} · f′ = {{d|3}}', ok: 'Dno w x = 3: styczna pozioma.', podpowiedz: 'f′ = 2·(x − 3) = 0, gdy x = …' },
      { tresc: '<b>B.</b> Funkcja „fala”: zmniejszaj h, aż sieczna różni się od pochodnej o mniej niż 0,01.', warunek: [{ w: 'fn', rowne: 'fala' }, { w: 'blad_abs', do: 0.01 }], stan: 'h = {{h}} · różnica {{blad|4}}', ok: 'Dla małego h sieczna ≈ styczna.', podpowiedz: 'Przesuń suwak h w prawo (0,1 → 0,01).' },
      { tresc: '<b>C.</b> Pochodna f(x) = x² to 2x. Ile wynosi nachylenie w x = 4?', odpowiedz: 8, tolerancja: 0.001, wyjasnienie: '2 · 4 = 8: w x = 4 parabola rośnie 8 razy szybciej niż x.', podpowiedz: 'Wstaw 4 do 2x.' },
    ],
    piaskownica: w => ({ tryb: 'kroki', zbiory: [{ nazwa: 'x', rodz: 'n', tekst: [w.x0 - 1, w.x0 - 0.5, w.x0, w.x0 + 0.5, w.x0 + 1].join(', ') }], kroki: [{ op: 'n_fun', p: { fn: 'x ** 2' }, cel: 'x' }] }),
  });

  // ---------- widok: pasek grup → pojęcie ----------
  const MAT_GRUPY = [
    { n: 'Algebra liniowa', poz: [{ n: 'Wektor i długość (norma)', id: 'mat-wektor' }, { n: 'Normy Lp i odległość Minkowskiego (L1, L2, L3, L∞)', id: 'mat-norma-lp' }, { n: 'Iloczyn skalarny', id: 'mat-skalarny' }, { n: 'Macierz × wektor = przekształcenie', id: 'mat-macierz' }, { n: 'Mnożenie macierzy (kształty)', id: 'mat-mnozenie' },
      { n: 'Odwrotność i układ równań' }, { n: 'Wartości własne → PCA' }] },
    { n: 'Funkcje', poz: [{ n: 'Liniowa · kwadratowa · wykładnicza · logarytm · sigmoid', id: 'mat-funkcje' }] },
    { n: 'Pochodna i gradient', poz: [{ n: 'Pochodna: styczna i nachylenie', id: 'mat-pochodna' }, { n: 'Gradient w 2D' }] },
    { n: 'Σ i notacja', poz: [{ n: 'Σ, Π i indeksy' }, { n: 'Notacja wektorowa w ML (Xw + b)' }] },
  ];
  let wybrane = null;
  const gotowe = id => !!(id && REJ[id] && REJ[id].model && M[REJ[id].model]);
  const pozycja = id => { for (const g of MAT_GRUPY) for (const p of g.poz) if (p.id === id) return { g, p }; return null; };

  function widok(w) {
    const poz = wybrane && pozycja(wybrane);
    if (poz) try { history.replaceState(null, '', '#laboratorium/matematyka/' + wybrane); } catch (_) { }
    w.innerHTML = '<h1 class="lab-h1">Matematyka</h1>'
      + '<p class="lab-pod">Matematyka, która naprawdę wraca w analizie danych i ML — na obrazku, z suwakami i tymi samymi liczbami w NumPy. Wybierz pojęcie z rozwijanych list; pod spodem przycisk przenosi przykład do Piaskownicy.' + (poz ? ' Teraz otwarte: <b>' + esc(_T(poz.p.n)) + '</b>.' : '') + '</p>'
      + '<div class="lab-menu" id="mat-menu">' + MAT_GRUPY.map(g => {
        const ile = g.poz.filter(p => gotowe(p.id)).length, akt = g.poz.some(p => p.id && p.id === wybrane);
        return '<div class="lab-m' + (akt ? ' wybr' : '') + '"><button type="button" class="lab-m-btn" aria-haspopup="true">' + esc(_T(g.n)) + (ile ? '' : ' <span class="lab-m-licz">wkrótce</span>') + ' ▾</button><div class="lab-rozw">'
          + g.poz.map(p => gotowe(p.id) ? '<button type="button" class="lab-poz-m' + (p.id === wybrane ? ' akt' : '') + '" data-mat-otworz="' + esc(p.id) + '">' + esc(_T(p.n)) + '</button>'
            : '<button type="button" class="lab-poz-m wyl" disabled>' + esc(_T(p.n)) + '<span class="lab-tag">wkrótce</span></button>').join('') + '</div></div>';
      }).join('') + '</div><div id="mat-miejsce"></div>';
    const m = w.querySelector('#mat-miejsce');
    if (!poz || !gotowe(wybrane)) {
      m.innerHTML = '<div class="lab-karta lab-start"><div class="lab-etyk">GOTOWE POJĘCIA</div><div class="zw-kafle">'
        + MAT_GRUPY.flatMap(g => g.poz.filter(p => gotowe(p.id)).map(p => '<button type="button" class="zw-kafel" data-mat-otworz="' + esc(p.id) + '"><b>' + esc(_T(p.n)) + '</b><span>' + esc(_T(g.n)) + '</span><i>' + esc(REJ[p.id].zajawka || '') + '</i></button>')).join('')
        + '</div><p class="lab-leg">Wyszarzone pozycje list dojdą w kolejnych partiach.</p></div>';
    } else {
      m.innerHTML = '<div class="zw zw-lab"><div class="zw-body"></div></div><div class="lab-karta mat-pias"><div><b>🧰 Ćwicz w Piaskownicy (NumPy)</b><span>te same liczby, co teraz na obrazku — dalej możesz dokładać własne kroki</span></div><button type="button" class="pz-btn" id="mat-pias">otwórz w Piaskownicy →</button></div>';
      Z.zbuduj(m.querySelector('.zw-body'), wybrane);
      m.querySelector('#mat-pias').addEventListener('click', () => {
        const body = m.querySelector('.zw-body'), spec = REJ[wybrane], cfg = spec.piaskownica && body._zw ? spec.piaskownica(body._zw.w) : null;
        if (cfg && window.LabPiaskownica) window.LabPiaskownica.przygotuj(cfg);
        if (window.Laboratorium) window.Laboratorium.wybierz('piaskownica');
      });
    }
    if (window.Laboratorium) window.Laboratorium.podepnijMenu(w.querySelector('#mat-menu'));
    w.querySelectorAll('[data-mat-otworz]').forEach(b => b.addEventListener('click', () => {
      wybrane = b.dataset.matOtworz; try { history.replaceState(null, '', '#laboratorium/matematyka/' + wybrane); } catch (_) { }
      widok(w); window.scrollTo(0, 0);
    }));
  }

  // dla testów (node): kody dla stanu — to samo co ZyweWzory.kodyTestowe
  window.LabMatematyka = { widok, ustaw: id => { if (gotowe(id)) wybrane = id; }, MAT_GRUPY, kodyTestowe: (id, u, a) => Z.kodyTestowe(id, u, a), pom: { pyR, rint, npRound, plaszczyzna } };
})();
