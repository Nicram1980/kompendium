// ŻYWE WZORY — partia 2, agent 9 (17.12): norma Lp w kNN (odległość Minkowskiego), entropia a Gini (zysk informacji),
// softmax z temperaturą + entropia krzyżowa, TF-IDF + podobieństwo cosinusowe.
// Ten sam silnik (js/zywe-wzory.js) i format co js/zywe-wzory-6.js: MODEL (policz + rysunki) + SPEC (teksty, kod, wzór).
// Liczby w „Bibliotece” i „czystym Pythonie” sprawdzane w Pythonie dla siatki ustawień (_dev/narzedzia/testy/zywe-p2-a3/).
(function () {
  'use strict';
  const LK = window.LAB_KOLORY;
  const Z = window.ZyweWzory; if (!Z || !Z.pom) return;
  const { el, pl, py, K, pysum } = Z.pom;
  const R = String.raw, M = Z.MODELE, REJ = window.ZYWE_WZORY = window.ZYWE_WZORY || {};
  // EN: napisy w rysunkach i w policz → _T (data/en/ui-zywe-wzory.js); _F = szablon z {0}, {1}…; EN = kropka, angielskie dane. Po polsku bez zmian.
  const _T = Z.pom._T || (s => s), _F = (wzor, ...a) => _T(wzor).replace(/\{(\d)\}/g, (m, i) => a[+i]), EN = !!(window.JEZYK && window.JEZYK.en);
  const dodaj = (id, model, mdl, spec) => { M[model] = mdl; REJ[id] = Object.assign({ model }, spec); };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const txt = (svg, x, y, t, a = {}) => svg.appendChild(el('text', Object.assign({ x, y, class: 'zw-tick' }, a), t));
  const obw = { stroke: K.paper, 'stroke-width': 4, 'paint-order': 'stroke' };   // biała obwódka napisu na rysunku

  // ════════════════════ 1. ODLEGŁOŚĆ MINKOWSKIEGO W kNN — kto jest „najbliższy”, zależy od p ════════════════════
  // 8 zawodników: x = wytrzymałość, y = szybkość (0–10 pkt). Współrzędne dobrane tak, że dla każdego nowego punktu
  // z siatki 0–10 (co 1) i każdego p ∈ {1, 2, 3, ∞} sześć najbliższych odległości jest różnych (brak remisów → sklearn = JS).
  const MK_X = [[7.99, 7.64], [5.11, 1.34], [3.45, 9.02], [3.8, 9.27], [1.46, 4.41], [9.23, 3.08], [8.37, 0.53], [3.89, 0.69]];
  const MK_Y = [1, 0, 1, 1, 1, 0, 0, 0];
  const MK_L = 'ABCDEFGH', MK_P = ['1', '2', '3', 'inf'], MK_PV = { 1: 1, 2: 2, 3: 3, inf: Infinity };
  const MK_KL = EN ? ['marathoner', 'sprinter'] : ['maratończyk', 'sprinter'];
  // to samo co w „czystym Pythonie”: różnice → max (p = ∞) albo sum(r ** p) ** (1 / p)
  const mkOdl = (a, b, p) => { const r = [Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])]; return p === Infinity ? Math.max(...r) : Math.pow(pysum(r.map(v => Math.pow(v, p))), 1 / p); };
  const mkKolej = (q, p) => MK_X.map((x, i) => [mkOdl(x, q, p), i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const mkKol = c => c ? LK.pomaranczowy : K.blue;

  dodaj('metoda-ml-przeglad-algorytmow-1', 'minkowski', {
    start: () => ({ qx: 6, qy: 6, k: 3, p: 2 }),
    akcje: { reset: st => { st.qx = 6; st.qy = 6; st.k = 3; st.p = 2; } },
    policz(st) {
      const qx = +st.qx, qy = +st.qy, q = [qx, qy], k = +st.k, pk = String(st.p) === 'inf' ? 'inf' : String(+st.p), p = MK_PV[pk];
      const kol = mkKolej(q, p), sas = kol.slice(0, k).map(o => o[1]), odl_k = kol.slice(0, k).map(o => o[0]);
      const glosy = sas.reduce((s, i) => s + MK_Y[i], 0), klasa = glosy > k / 2 ? 1 : 0;
      const tab = MK_P.map(pp => MK_X.map(x => mkOdl(x, q, MK_PV[pp])));
      const nn = MK_P.map(pp => mkKolej(q, MK_PV[pp])[0][1]);
      const kl = MK_P.map(pp => mkKolej(q, MK_PV[pp]).slice(0, k).reduce((s, o) => s + MK_Y[o[1]], 0) > k / 2 ? 1 : 0);
      const rr = MK_X.map(x => [Math.abs(x[0] - qx), Math.abs(x[1] - qy)]), i0 = sas[0];
      return { qx, qy, k, p: pk, inf: pk === 'inf' ? 1 : 0, p_txt: pk === 'inf' ? '∞' : pk, p_py: pk === 'inf' ? 'np.inf' : pk, p_pyc: pk === 'inf' ? 'float("inf")' : pk,
        p_tex: pk === 'inf' ? R`\infty` : pk, sas, odl_k, R: odl_k[k - 1], glosy, klasa, klasa_txt: MK_KL[klasa], tab, nn, kl,
        sasiedzi: sas.map(i => MK_L[i]).join(' '), odl_txt: odl_k.map(v => py(v, 2)).join(' '),
        n_1: MK_L[nn[0]], n_2: MK_L[nn[1]], n_3: MK_L[nn[2]], n_inf: MK_L[nn[3]], kl_1: MK_KL[kl[0]], kl_2: MK_KL[kl[1]], kl_3: MK_KL[kl[2]], kl_inf: MK_KL[kl[3]],
        nn_rozne: new Set(nn).size > 1 ? 1 : 0, kl_rozne: new Set(kl).size > 1 ? 1 : 0, nn_1inf: nn[0] !== nn[3] ? 1 : 0, kl_12: kl[0] !== kl[1] ? 1 : 0,
        q55: qx === 5 && qy === 5 ? 1 : 0, n1: MK_L[i0], dx1: rr[i0][0], dy1: rr[i0][1], d1_l1: tab[0][i0], d1_l2: tab[1][i0], d1_inf: tab[3][i0],
        ukos: Math.min(rr[i0][0], rr[i0][1]) > 0.5 * Math.max(rr[i0][0], rr[i0][1]) ? 1 : 0 };
    },
    dodatek(st, w) {
      const naj = w.tab.map(c => c.indexOf(Math.min(...c))), pi = MK_P.indexOf(w.p);
      return '<div class="zw-tab-wrap"><table class="zw-tab"><tr><th>' + _T('punkt') + '</th>' + ['L1', 'L2', 'L3', 'L∞'].map((h, j) => '<th' + (j === pi ? ' data-cz="d" style="background:' + LK.a('zloty', 0.25) + '"' : '') + '>' + h + '</th>').join('') + '</tr>'
        + MK_X.map((x, i) => '<tr><td><span class="zw-kropka" style="background:' + mkKol(MK_Y[i]) + '"></span>' + MK_L[i] + '</td>'
          + w.tab.map((c, j) => '<td' + (j === pi && w.sas.includes(i) ? ' data-cz="sasiad" style="background:' + LK.a('zloty', 0.25) + '"' : '') + '>' + (naj[j] === i ? '<b>' + pl(c[i], 2) + '</b>' : pl(c[i], 2)) + '</td>').join('') + '</tr>').join('')
        + '</table></div><p class="zw-pasek-opis">' + _T('Pogrubione = najbliższy punkt w danej normie. Tło = k sąsiadów przy wybranym p.') + '</p>';
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560, L = mob ? 30 : 40, T = 26, S = mob ? W - L - 12 : Math.min(400, W - L - 200);
        const IH = mob ? 150 : 0, H = T + S + 34 + IH; api.rozmiar(W, H);
        const sx = v => L + v / 10 * S, sy = v => T + S - v / 10 * S, ix = X => (X - L) / S * 10, iy = Y => (T + S - Y) / S * 10;
        for (let v = 0; v <= 10; v++) {
          svg.appendChild(el('line', { x1: sx(v), x2: sx(v), y1: sy(0), y2: sy(10), stroke: K.line, 'stroke-width': v % 5 ? 0.6 : 1 }));
          svg.appendChild(el('line', { x1: sx(0), x2: sx(10), y1: sy(v), y2: sy(v), stroke: K.line, 'stroke-width': v % 5 ? 0.6 : 1 }));
          if (v % 2 === 0) { txt(svg, sx(v), sy(0) + 15, v, { 'text-anchor': 'middle' }); txt(svg, L - 6, sy(v) + 4, v, { 'text-anchor': 'end' }); }
        }
        txt(svg, sx(10), sy(0) + 30, _T('wytrzymałość →'), { 'text-anchor': 'end' });
        txt(svg, L, T - 10, _T('↑ szybkość'));
        // „koło” wokół nowego punktu: wszystkie miejsca tak daleko jak k-ty sąsiad (w normie p)
        const p = MK_PV[w.p], kontur = (cx, cy, r, pp, skx, sky) => { const pts = []; for (let i = 0; i <= 160; i++) { const t = i / 160 * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t);
          if (pp === Infinity) { const m = Math.max(Math.abs(c), Math.abs(s)); pts.push([r * c / m, r * s / m]); } else pts.push([r * Math.sign(c) * Math.pow(Math.abs(c), 2 / pp), r * Math.sign(s) * Math.pow(Math.abs(s), 2 / pp)]); }
          return 'M' + pts.map(q => skx(cx + q[0]).toFixed(1) + ' ' + sky(cy + q[1]).toFixed(1)).join('L') + 'Z'; };
        const cid = 'zwmk' + Math.random().toString(36).slice(2, 8), clip = el('clipPath', { id: cid }); clip.appendChild(el('rect', { x: sx(0), y: sy(10), width: S, height: S })); svg.appendChild(clip);
        const g = el('g', { 'clip-path': 'url(#' + cid + ')' }); svg.appendChild(g);
        g.appendChild(el('path', { d: kontur(w.qx, w.qy, w.R, p, sx, sy), fill: LK.a('zloty', 0.16), stroke: K.brassD, 'stroke-width': 2, 'stroke-dasharray': '6 4', 'data-cz': 'R' }));
        // drogi do k sąsiadów: p = 1 → „po kratkach” (schodek), inne → prosto
        const zajete = [];   // napisy odległości nie mogą na siebie wchodzić (np. C i D leżą obok siebie)
        w.sas.forEach((i, j) => { const x = MK_X[i];
          if (w.p === '1') g.appendChild(el('path', { d: 'M' + sx(w.qx) + ' ' + sy(w.qy) + 'L' + sx(x[0]) + ' ' + sy(w.qy) + 'L' + sx(x[0]) + ' ' + sy(x[1]), fill: 'none', stroke: K.ink, 'stroke-width': 2, 'data-cz': 'd' }));
          else g.appendChild(el('line', { x1: sx(w.qx), y1: sy(w.qy), x2: sx(x[0]), y2: sy(x[1]), stroke: K.ink, 'stroke-width': 2, 'stroke-dasharray': w.p === 'inf' ? '3 3' : '', 'data-cz': 'd' }));
          if (!mob || j === 0) { const mx = (sx(w.qx) + sx(x[0])) / 2; let my = (sy(w.qy) + sy(x[1])) / 2;
            while (zajete.some(([zx, zy]) => Math.abs(zx - mx) < 34 && Math.abs(zy - my) < 15)) my += 15;
            zajete.push([mx, my]); txt(svg, mx, my - 4, pl(w.odl_k[j], 2), Object.assign({ 'text-anchor': 'middle', class: 'zw-et', fill: K.ink, 'data-cz': 'd' }, obw)); }
        });
        MK_X.forEach((x, i) => { const sas = w.sas.includes(i);
          svg.appendChild(el('circle', { cx: sx(x[0]), cy: sy(x[1]), r: sas ? 10 : 8, fill: mkKol(MK_Y[i]), stroke: sas ? K.ink : K.paper, 'stroke-width': sas ? 2.5 : 1.5, 'data-cz': sas ? 'sasiad' : 'x' }));
          const lewo = i === 2;   // C ma sąsiada D tuż z prawej → litera po lewej
          txt(svg, sx(x[0]) + (lewo ? -12 : 12), sy(x[1]) - 8, MK_L[i], Object.assign({ class: 'zw-et', 'text-anchor': lewo ? 'end' : 'start', fill: sas ? K.ink : K.muted, 'data-cz': sas ? 'sasiad' : 'x' }, obw)); });
        // nowy zawodnik (przeciągany)
        const gq = el('g', { class: 'zw-ciagnij', tabindex: 0, role: 'button', 'data-fokus': 'mkq', 'aria-label': _F('nowy zawodnik ({0}, {1}); strzałki przesuwają', w.qx, w.qy) });
        gq.appendChild(el('rect', { x: sx(w.qx) - 9, y: sy(w.qy) - 9, width: 18, height: 18, transform: 'rotate(45 ' + sx(w.qx) + ' ' + sy(w.qy) + ')', fill: K.ink, stroke: K.paper, 'stroke-width': 2, 'data-cz': 'q' }));
        api.przeciagaj(gq, (X, Y) => { st.qx = clamp(Math.round(ix(X)), 0, 10); st.qy = clamp(Math.round(iy(Y)), 0, 10); });
        api.strzalki(gq, (dx, dy) => { st.qx = clamp(st.qx + dx, 0, 10); st.qy = clamp(st.qy + dy, 0, 10); }, true);
        svg.appendChild(gq);
        const wLewo = w.qx > (mob ? 4 : 7);   // napis „nowy → …” nie może wyjść poza prawy brzeg
        txt(svg, sx(w.qx) + (wLewo ? -14 : 14), sy(w.qy) + (w.qy < 1 ? -14 : 22), _F('nowy → {0}', w.klasa_txt), Object.assign({ class: 'zw-et', 'text-anchor': wLewo ? 'end' : 'start', fill: mkKol(w.klasa), 'data-cz': 'klasa' }, obw));
        // wstawka: „koła” o promieniu 1 w czterech normach + najbliższy sąsiad dla każdego p
        const ox = mob ? 16 : sx(10) + 34, oy = mob ? T + S + 46 : T + 8, R0 = mob ? 52 : 62, cx0 = ox + R0 + 4, cy0 = oy + R0 + 14;
        txt(svg, ox, oy + 2, _T('„koło” o promieniu 1'));
        const ksx = v => cx0 + v * R0, ksy = v => cy0 - v * R0;
        svg.appendChild(el('line', { x1: ksx(-1.1), x2: ksx(1.1), y1: cy0, y2: cy0, stroke: K.line })); svg.appendChild(el('line', { x1: cx0, x2: cx0, y1: ksy(1.1), y2: ksy(-1.1), stroke: K.line }));
        const KOL = { 1: K.blue, 2: K.moss, 3: LK.fioletowy, inf: K.rust };
        MK_P.forEach(pp => svg.appendChild(el('path', { d: kontur(0, 0, 1, MK_PV[pp], ksx, ksy), fill: pp === w.p ? LK.a('zloty', 0.22) : 'none', stroke: KOL[pp], 'stroke-width': pp === w.p ? 3 : 1.4, opacity: pp === w.p ? 1 : 0.75, 'data-cz': pp === w.p ? 'p' : 'norma' })));
        const lx = mob ? cx0 + R0 + 22 : ox, ly = mob ? oy + 18 : cy0 + R0 + 30;
        txt(svg, lx, ly, _F('najbliższy · klasa (k = {0})', w.k));
        MK_P.forEach((pp, j) => txt(svg, lx, ly + 20 + j * 19, 'p = ' + (pp === 'inf' ? '∞' : pp) + ':  ' + MK_L[w.nn[j]] + ' · ' + MK_KL[w.kl[j]],
          { class: 'zw-et', fill: KOL[pp], 'font-weight': pp === w.p ? 700 : 400, 'data-cz': pp === w.p ? 'p' : 'norma' }));
      },
    },
  }, {
    takze: ['pojecie-knn', 'sp-p', 'sp-metric', 'metoda-ml-nearest-neighbors', 'pojecie-odleglosc', 'normy-i-odleglosci'],
    zajawka: '8 zawodników i nowy punkt: odległość Minkowskiego dla p = 1, 2, 3, ∞ — „koło” w każdej normie i sąsiad, który wygrywa zależnie od p',
    lead: 'Model kNN daje nowemu punktowi klasę jego najbliższych sąsiadów. Ale co znaczy „najbliższy”? Parametr <code>p</code> wybiera miarę odległości. Przy p = 1 liczymy kroki po kratkach, przy p = 2 mierzymy linijką, a przy p = ∞ patrzymy tylko na największą różnicę. Przy różnych p wygrać może inny sąsiad — i wtedy model zmienia zdanie.',
    przewidz: { pytanie: 'Nowy zawodnik stoi w (5, 5). Przy p = 2 najbliższy jest E. Kto będzie najbliższy przy p = ∞, gdy liczy się tylko największa różnica?', opcje: ['dalej E', 'B', 'A — ten „na ukos”'], poprawna: 2,
      ustaw: { qx: 5, qy: 5, k: 1, p: 'inf' },
      wyjasnienie: 'Najbliższy jest {{n_inf}}. A różni się o 2,99 w jednej cesze i 2,64 w drugiej — obie różnice są średnie, więc największa to tylko 2,99. E ma różnice 3,54 i 0,59, a B 0,11 i 3,66. Przy p = 1 te same punkty ustawiają się inaczej: wygrywa {{n_1}}.' },
    obraz_tytul: 'przeciągnij nowego zawodnika (czarny romb); zmieniaj p i k',
    obraz_opis: 'Osiem punktów dwóch klas na kratce 0–10 i nowy punkt. Złoty kształt obejmuje miejsca tak samo odległe jak k-ty sąsiad, a linie prowadzą do sąsiadów. Z boku kształty „koła” o promieniu 1 w normach L1, L2, L3 i L∞.',
    podpis: '<b class="k-pomaranczowy">Pomarańczowe</b> = sprinterzy, <b class="k-niebieski">niebieskie</b> = maratończycy, <b>czarny romb</b> = nowy zawodnik. Czarne obwódki i linie = k najbliższych sąsiadów. <b class="k-zloty">Złoty kształt</b> = wszystkie miejsca tak samo daleko jak k-ty sąsiad. Przy p = 1 to romb, przy p = 2 koło, przy p = ∞ kwadrat. Na wstawce: te kształty o promieniu 1 i zwycięzcy dla każdego p.',
    kontrolki: [
      { param: 'p', typ: 'przelacznik', etykieta: 'p =', opcje: [['1', 1], ['2', 2], ['3', 3], ['∞', 'inf']], wartosc: 2 },
      { param: 'k', typ: 'przelacznik', etykieta: 'n_neighbors =', opcje: [['1', 1], ['3', 3], ['5', 5]], wartosc: 3 },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ wróć do początku' },
    ],
    liczby: [
      { et: 'klasa (k = {{k}}, p = {{p_txt}})', w: '{{klasa_txt}}', pod: 'sprinterów wśród sąsiadów: {{glosy}} z {{k}}', cz: 'klasa' },
      { et: 'sąsiedzi', w: '{{sasiedzi}}', pod: 'odległości: {{odl_k|2}}', cz: 'sasiad' },
      { et: 'najbliższy przy p = 1, 2, 3, ∞', w: '{{n_1}} {{n_2}} {{n_3}} {{n_inf}}', pod: 'nowy zawodnik: ({{qx}}, {{qy}})', cz: 'norma' },
      { et: 'promień złotego kształtu', w: '{{R|2}}', pod: 'odległość do {{k}}. sąsiada', cz: 'R' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'kl_rozne', rowne: 1 }, kolor: 'bad', tekst: '<b>Tu p zmienia decyzję modelu:</b> przy k = {{k}} wychodzi p = 1 → {{kl_1}}, p = 2 → {{kl_2}}, p = 3 → {{kl_3}}, p = ∞ → {{kl_inf}}. Wybór miary odległości to część modelu — dobiera się ją walidacją, jak k.' },
        { gdy: { w: 'nn_rozne', rowne: 1 }, kolor: 'mid', tekst: '<b>Najbliższy sąsiad zależy od p:</b> p = 1 → {{n_1}}, p = 2 → {{n_2}}, p = 3 → {{n_3}}, p = ∞ → {{n_inf}}. Klasa przy k = {{k}} na razie się nie zmienia, ale sąsiedzi już tak.' },
        { kolor: 'good', tekst: '<b>Tu każde p zgadza się:</b> najbliższy jest {{n_1}}, a klasa to {{klasa_txt}}. Różne miary dają różne liczby, ale tego samego zwycięzcę. Przesuń romb w okolice (5, 5) — tam p zaczyna mieć znaczenie.' },
      ],
      akapity: [
        '<b>Sens.</b> Odległość Minkowskiego łączy kilka miar w jednym przepisie. Weź różnicę w każdej cesze, podnieś do potęgi p, dodaj i wyciągnij pierwiastek stopnia p. Teraz p = {{p_txt}}, a najbliższy sąsiad to {{n1}}.',
        '<b>Różne p, różna kara.</b> Najbliższy sąsiad różni się o {{dx1|2}} w wytrzymałości i o {{dy1|2}} w szybkości. Po kratkach (p = 1) to {{d1_l1|2}}, linijką (p = 2) {{d1_l2|2}}, a przy p = ∞ tylko większa różnica: {{d1_inf|2}}. Im większe p, tym mniej liczy się mniejsza różnica.',
        '<b>Kto zyskuje?</b> Przy p = 1 wygrywa sąsiad, który różni się mocno w JEDNEJ cesze, a w drugiej prawie wcale. Przy p = ∞ wygrywa sąsiad „na ukos”: obie różnice średnie, ale żadna duża. Dlatego w (5, 5) zwycięża B przy p = 1, a A przy p = ∞.',
        '<b>W kNN.</b> <code>KNeighborsClassifier(p=…)</code> ma domyślnie <code>metric="minkowski"</code> i p = 2. Model bierze k = {{k}} najbliższych i głosuje: tu {{glosy}} z {{k}} to sprinterzy, więc wynik to {{klasa_txt}}.',
      ],
    },
    biblioteka: {
      intro: 'To samo w scikit-learn — <code>kneighbors</code> pokazuje sąsiadów i ich odległości, <code>predict</code> daje klasę z głosowania:',
      kod: R`import numpy as np
from sklearn.neighbors import KNeighborsClassifier

X = np.array([[7.99, 7.64], [5.11, 1.34], [3.45, 9.02], [3.8, 9.27],
              [1.46, 4.41], [9.23, 3.08], [8.37, 0.53], [3.89, 0.69]])  #@x
y = np.array([1, 0, 1, 1, 1, 0, 0, 0])   # 1 = sprinter, 0 = maratończyk
nowy = np.array([[{{qx}}, {{qy}}]])  #@q
model = KNeighborsClassifier(n_neighbors={{k}}, p={{p_py}})  #@p
model.fit(X, y)
odleglosci, numery = model.kneighbors(nowy)  #@d
print("sąsiedzi:", " ".join("ABCDEFGH"[i] for i in numery[0]))  #@sasiad
#> sąsiedzi: {{sasiedzi}}
print("odległości:", " ".join(f"{d:.2f}" for d in odleglosci[0]))  #@d
#> odległości: {{odl_txt}}
klasa = model.predict(nowy)[0]  #@klasa
print("klasa:", ["maratończyk", "sprinter"][klasa])  #@klasa
#> klasa: {{klasa_txt}}`,
      opis: 'Zamiast p można podać nazwę: <code>metric="manhattan"</code> (p = 1), <code>"euclidean"</code> (p = 2), <code>"chebyshev"</code> (p = ∞). Same odległości policzy <code>scipy.spatial.distance.minkowski(a, b, p=3)</code> albo <code>cdist(A, B, metric="minkowski", p=3)</code>. Cechy w różnych skalach najpierw ustandaryzuj — każda miara „słucha” cechy z największymi liczbami.',
    },
    wzor: {
      intro: 'Odległość między nowym punktem q a punktem x z danych, dla cech j = 1 … d (tu d = 2):',
      tex: [R`\cz{d}{d_p(x, q)} = \Big(\sum_{j=1}^{d} |\cz{x}{x_j} - \cz{q}{q_j}|^{\cz{p}{p}}\Big)^{1/p} \qquad \cz{inf}{d_\infty(x, q) = \max_j |x_j - q_j|}`,
        R`\cz{klasa}{\hat y} = \text{większość klas wśród } \cz{sasiad}{k = {{k}}} \text{ najbliższych}, \qquad p = {{p_tex}}`],
      legenda: [['x', R`x`, 'punkt z danych (zawodnik A … H)'], ['q', R`q`, 'nowy zawodnik (czarny romb)'], ['p', R`p`, 'rodzaj odległości: 1 = po kratkach, 2 = linijką, ∞ = największa różnica'],
        ['d', R`d_p`, 'odległość (linie na rysunku)'], ['inf', R`d_\infty`, 'p = ∞: sama największa różnica'], ['sasiad', R`k`, 'tylu najbliższych głosuje'],
        ['R', R`r`, 'promień złotego kształtu = odległość do k-tego sąsiada'], ['klasa', R`\hat y`, 'przewidziana klasa']],
      python: R`X = [[7.99, 7.64], [5.11, 1.34], [3.45, 9.02], [3.8, 9.27],
     [1.46, 4.41], [9.23, 3.08], [8.37, 0.53], [3.89, 0.69]]  #@x
y = [1, 0, 1, 1, 1, 0, 0, 0]
nowy = [{{qx}}, {{qy}}]  #@q
p = {{p_pyc}}  #@p
k = {{k}}  #@sasiad


def odleglosc(a, b, p):
    roznice = [abs(u - v) for u, v in zip(a, b)]  #@d
    if p == float("inf"):
        return max(roznice)  #@inf
    return sum(r ** p for r in roznice) ** (1 / p)  #@d


odleglosci = [odleglosc(x, nowy, p) for x in X]  #@d
kolejnosc = sorted(range(len(X)), key=lambda i: odleglosci[i])  #@sasiad
sasiedzi = kolejnosc[:k]  #@sasiad
glosy = sum(y[i] for i in sasiedzi)  #@klasa
print("sąsiedzi:", " ".join("ABCDEFGH"[i] for i in sasiedzi))  #@sasiad
#> sąsiedzi: {{sasiedzi}}
print("odległości:", " ".join(f"{odleglosci[i]:.2f}" for i in sasiedzi))  #@d
#> odległości: {{odl_txt}}
print("klasa:", "sprinter" if glosy > k / 2 else "maratończyk")  #@klasa
#> klasa: {{klasa_txt}}`,
      po: '<code>sorted(…, key=…)</code> ustawia punkty od najbliższego, a <code>[:k]</code> bierze pierwsze k. Scikit-learn robi to samo, tylko szybciej: przy dużych danych szuka sąsiadów w drzewie (<code>algorithm="kd_tree"</code> albo <code>"ball_tree"</code>), zamiast liczyć każdą odległość.',
    },
    wynika: {
      strefy: [
        { kolor: 'mid', gdy: { w: 'p', rowne: '1' }, html: '<b>p = 1 (Manhattan):</b> różnice się sumują. Jedna duża różnica nie „wybucha” od kwadratu, więc ta miara jest odporniejsza na pojedynczą dziwną cechę. Bywa lepsza przy wielu cechach.' },
        { kolor: 'good', gdy: { w: 'p', rowne: '2' }, html: '<b>p = 2 (euklidesowa, domyślna):</b> zwykła odległość „linijką”. Dobry start dla kNN, k-means i DBSCAN — po <code>StandardScaler</code>.' },
        { kolor: 'bad', gdy: { lub: [{ w: 'p', rowne: '3' }, { w: 'p', rowne: 'inf' }] }, html: '<b>p = 3 i więcej, p = ∞ (Czebyszew):</b> decyduje głównie cecha, w której punkty różnią się najbardziej. Przydaje się, gdy liczy się „najgorsza” różnica, np. tolerancje wymiarów w produkcji.' },
      ],
      praktyka: '<b>W praktyce DA/ML:</b> p dobiera się walidacją krzyżową razem z k: <code>GridSearchCV(KNeighborsClassifier(), {"n_neighbors": [3, 5, 11], "p": [1, 2]})</code>. Ta sama odległość działa w <code>NearestNeighbors</code> (rekomendacje „podobni klienci”), <code>DBSCAN</code> i <code>KNeighborsRegressor</code>. Dla tekstów i embeddingów zwykle lepsza jest <code>metric="cosine"</code>.',
    },
    zadania: [
      { tresc: '<b>A.</b> Ustaw k = 1 i znajdź INNE miejsce niż (5, 5), w którym najbliższy sąsiad przy p = 1 jest inny niż przy p = ∞.', warunek: [{ w: 'k', rowne: 1 }, { w: 'q55', rowne: 0 }, { w: 'nn_1inf', rowne: 1 }], stan: 'nowy ({{qx}}, {{qy}}) · p = 1 → {{n_1}}, p = ∞ → {{n_inf}}', ok: 'Takich miejsc jest sporo, zwykle między dwoma punktami: jeden leży prawie na tej samej linii poziomej lub pionowej, drugi „na ukos”.', podpowiedz: 'Spróbuj (4, 6), (7, 3) albo (2, 2) i patrz na wstawkę z kształtami „koła”.' },
      { tresc: '<b>B.</b> Ustaw k = 3 i znajdź miejsce inne niż (5, 5), w którym p = 1 i p = 2 dają RÓŻNE klasy.', warunek: [{ w: 'k', rowne: 3 }, { w: 'q55', rowne: 0 }, { w: 'kl_12', rowne: 1 }], stan: 'nowy ({{qx}}, {{qy}}) · p = 1 → {{kl_1}}, p = 2 → {{kl_2}}', ok: 'Tu trzeci sąsiad zmienia się z p, a z nim wynik głosowania. Takie punkty leżą blisko granicy klas — tam wybór miary ma największe znaczenie.', podpowiedz: 'Są tylko 4 takie miejsca na kratce: jedno tuż obok (5, 5), reszta po prawej, wyżej.' },
      { tresc: '<b>C.</b> Ile wynosi odległość Minkowskiego dla p = 3 między punktami (0, 0) i (3, 3)? (2 miejsca po przecinku)', odpowiedz: 3.78, tolerancja: 0.006, wyjasnienie: '(3³ + 3³)^(1/3) = 54^(1/3) ≈ 3,78. Dla porównania: p = 1 daje 6, p = 2 daje 4,24, a p = ∞ daje 3.', podpowiedz: 'Podnieś obie różnice do sześcianu, dodaj i wyciągnij pierwiastek trzeciego stopnia.' },
    ],
  });

  // ════════════════════ 2. ENTROPIA A GINI — nieczystość węzła i zysk informacji (criterion w drzewie) ════════════════════
  // 20 dni: czy graliśmy w tenisa? Pytanie w węźle: „czy wieje wiatr?” → lewa grupa (bez wiatru), prawa (wiatr).
  const NC_START = { lt: 8, ln: 2, rt: 3, rn: 7 }, NC_MAX = 15;
  const giniPy = (t, f) => { const n = t + f; return 1 - (t / n) * (t / n) - (f / n) * (f / n); };                     // jak w czystym Pythonie
  const entPy = (t, f) => { const n = t + f; return pysum([t, f].filter(c => c > 0).map(c => -c / n * Math.log2(c / n))); };
  const giniSk = (t, f) => { const n = t + f; return 1 - (f * f + t * t) / (n * n); };                                // jak w sklearn (_criterion.pyx)
  const entSk = (t, f) => { const n = t + f; let e = 0; [f, t].forEach(c => { if (c > 0) { const q = c / n; e -= q * (Math.log(q) / Math.log(2)); } }); return e; };
  const ncOk = s => s.lt + s.ln >= 1 && s.rt + s.rn >= 1 && s.lt + s.rt >= 1 && s.ln + s.rn >= 1;

  dodaj('sp-criterion', 'nieczystosc', {
    start: () => Object.assign({ kryt: 'gini' }, NC_START),
    akcje: {
      reset: st => Object.assign(st, NC_START),
      idealny: st => Object.assign(st, { lt: 11, ln: 0, rt: 0, rn: 9 }),
      bez_zysku: st => Object.assign(st, { lt: 6, ln: 4, rt: 3, rn: 2 }),
    },
    policz(st) {
      const lt = +st.lt, ln = +st.ln, rt = +st.rt, rn = +st.rn, kryt = String(st.kryt) === 'entropy' ? 'entropy' : 'gini', ent = kryt === 'entropy';
      const nl = lt + ln, nr = rt + rn, n = nl + nr, T = lt + rt, N = ln + rn;
      const g0 = giniPy(T, N), gl = giniPy(lt, ln), gr = giniPy(rt, rn), e0 = entPy(T, N), el_ = entPy(lt, ln), er = entPy(rt, rn);
      const gw = nl / n * gl + nr / n * gr, ew = nl / n * el_ + nr / n * er, zg = g0 - gw, ze = e0 - ew;
      const s0 = (ent ? entSk : giniSk)(T, N), s1 = (ent ? entSk : giniSk)(lt, ln), s2 = (ent ? entSk : giniSk)(rt, rn), szysk = s0 - (nl * s1 + nr * s2) / n;
      const I0 = ent ? e0 : g0, Il = ent ? el_ : gl, Ir = ent ? er : gr, Iw = ent ? ew : gw, zysk = ent ? ze : zg;
      const czyste = (lt === 0 || ln === 0) && (rt === 0 || rn === 0) ? 1 : 0;
      return { lt, ln, rt, rn, nl, nr, n, T, N, kryt, ent: ent ? 1 : 0, g0, gl, gr, e0, el: el_, er, gw, ew, zg, ze, I0, Il, Ir, Iw, zysk,
        s_txt: [s0, s1, s2].map(v => py(v, 3)).join(' '), szysk, czyste, zero: Math.abs(zg) < 1e-9 ? 1 : 0, rozne_n: nl !== nr ? 1 : 0,
        pr0: T / n, prl: nl ? lt / nl : 0, prr: nr ? rt / nr : 0, pr0_proc: T / n * 100, prl_proc: lt / nl * 100, prr_proc: rt / nr * 100,
        udz_zysk: I0 > 0 ? zysk / I0 * 100 : 0, miara: ent ? _T('entropia') : 'gini', max_txt: ent ? '1' : (EN ? '0.5' : '0,5') };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560, HT = 250, H = HT + (mob ? 230 : 250); api.rozmiar(W, H);
        const kT = LK.zielony, kN = LK.pomaranczowy, kryt = w.ent ? _T('entropia') : 'gini';
        // ── rodzic: pasek tak / nie
        const PW = mob ? 170 : 230, px0 = W / 2 - PW / 2;
        svg.appendChild(el('rect', { x: px0 - 8, y: 4, width: PW + 16, height: 62, rx: 8, fill: LK.a('zloty', 0.12), stroke: K.brassD, 'data-cz': 'rodzic' }));
        txt(svg, W / 2, 20, _F('{0} dni · gra: {1} tak / {2} nie', w.n, w.T, w.N), { 'text-anchor': 'middle', class: 'zw-et', fill: K.ink, 'data-cz': 'rodzic' });
        svg.appendChild(el('rect', { x: px0, y: 28, width: PW * w.T / w.n, height: 14, fill: kT, 'data-cz': 'rodzic' }));
        svg.appendChild(el('rect', { x: px0 + PW * w.T / w.n, y: 28, width: PW * w.N / w.n, height: 14, fill: kN, 'data-cz': 'rodzic' }));
        txt(svg, W / 2, 59, kryt + ' = ' + pl(w.I0, 3), { 'text-anchor': 'middle', class: 'zw-et', fill: K.brassD, 'data-cz': 'rodzic' });
        // ── dzieci: dwa przeciągane słupki (tak / nie) w każdej grupie
        const B0 = HT - 34, UH = (B0 - 132) / NC_MAX, bw = mob ? 24 : 30;
        [['l', W * 0.25, _T('nie (bez wiatru)'), 'lt', 'ln', w.Il], ['r', W * 0.75, _T('tak (wiatr)'), 'rt', 'rn', w.Ir]].forEach(([s, cx, et, kt, kn, I]) => {
          svg.appendChild(el('line', { x1: W / 2, y1: 66, x2: cx, y2: 100, stroke: K.muted, 'stroke-width': 1.5 }));
          txt(svg, cx, 112, et, { 'text-anchor': 'middle', class: 'zw-et', fill: K.ink, 'data-cz': s === 'l' ? 'lewa' : 'prawa' });
          svg.appendChild(el('line', { x1: cx - bw - 12, x2: cx + bw + 12, y1: B0, y2: B0, stroke: K.muted }));
          [[kt, kT, -1, _T('tak')], [kn, kN, 1, _T('nie')]].forEach(([key, kol, str, nazwa]) => {
            const v = w[key], x = cx + (str < 0 ? -bw - 4 : 4);
            const gb = el('g', { class: 'zw-ciagnij', tabindex: 0, role: 'button', 'data-fokus': 'nc' + key, 'aria-label': _F('{0}: {1} dni (strzałki w górę / w dół)', et + ' · ' + nazwa, v) });
            gb.appendChild(el('rect', { x, y: B0 - NC_MAX * UH, width: bw, height: NC_MAX * UH, fill: 'transparent' }));
            gb.appendChild(el('rect', { x, y: B0 - v * UH, width: bw, height: Math.max(1, v * UH), rx: 3, fill: kol, 'data-cz': s === 'l' ? 'lewa' : 'prawa' }));
            const ust = nv => { const c = Object.assign({}, { lt: st.lt, ln: st.ln, rt: st.rt, rn: st.rn }); c[key] = clamp(Math.round(nv), 0, NC_MAX); if (ncOk(c)) st[key] = c[key]; };
            api.przeciagaj(gb, (X, Y) => ust((B0 - Y) / UH));
            api.strzalki(gb, (dx, dy) => ust(st[key] + (dy || dx)), true);
            svg.appendChild(gb);
            txt(svg, x + bw / 2, B0 - v * UH - 5, v, { 'text-anchor': 'middle', class: 'zw-et', fill: kol });
          });
          txt(svg, cx, B0 + 16, kryt + ' = ' + pl(I, 3), { 'text-anchor': 'middle', class: 'zw-et', fill: K.brassD, 'data-cz': s === 'l' ? 'lewa' : 'prawa' });
        });
        txt(svg, W / 2, 86, _T('pytanie: czy wieje wiatr?'), Object.assign({ 'text-anchor': 'middle', fill: K.ink }, obw));   // na liniach, z obwódką
        // ── krzywe: nieczystość w zależności od udziału dni z grą; cięciwa lewa–prawa i zysk
        const L = mob ? 36 : 48, Rr = W - 14, G0 = HT + 24, GB = H - 30, gx = v => L + v * (Rr - L), gy = v => GB - v * (GB - G0);
        txt(svg, L, G0 - 8, (mob ? _T('nieczystość ↑ · udział dni z grą →') : _T('nieczystość grupy (↑) w zależności od udziału dni z grą (→)')));
        svg.appendChild(el('line', { x1: L, x2: Rr, y1: GB, y2: GB, stroke: K.muted })); svg.appendChild(el('line', { x1: L, x2: L, y1: G0, y2: GB, stroke: K.muted }));
        [0, 0.25, 0.5, 0.75, 1].forEach(v => { txt(svg, gx(v), GB + 15, pl(v), { 'text-anchor': 'middle' }); txt(svg, L - 5, gy(v) + 4, pl(v), { 'text-anchor': 'end' });
          svg.appendChild(el('line', { x1: L, x2: Rr, y1: gy(v), y2: gy(v), stroke: K.line, 'stroke-width': 0.6 })); });
        const krzywa = f => { let d = ''; for (let i = 0; i <= 200; i++) { const q = i / 200; d += (i ? 'L' : 'M') + gx(q).toFixed(1) + ' ' + gy(f(q)).toFixed(1); } return d; };
        const fG = q => 1 - q * q - (1 - q) * (1 - q), fE = q => (q <= 0 || q >= 1) ? 0 : -(q * Math.log2(q) + (1 - q) * Math.log2(1 - q)), f = w.ent ? fE : fG;
        svg.appendChild(el('path', { d: krzywa(fG), fill: 'none', stroke: K.blue, 'stroke-width': w.ent ? 1.3 : 3, 'stroke-dasharray': w.ent ? '5 4' : '', 'data-cz': 'gini' }));
        svg.appendChild(el('path', { d: krzywa(fE), fill: 'none', stroke: K.rust, 'stroke-width': w.ent ? 3 : 1.3, 'stroke-dasharray': w.ent ? '' : '5 4', 'data-cz': 'ent' }));
        txt(svg, gx(0.5), gy(fG(0.5)) - 6, 'gini', Object.assign({ 'text-anchor': 'middle', class: 'zw-et', fill: K.blue, 'data-cz': 'gini' }, obw));
        txt(svg, gx(0.5), gy(1) + 14, _T('entropia'), Object.assign({ 'text-anchor': 'middle', class: 'zw-et', fill: K.rust, 'data-cz': 'ent' }, obw));
        const pL = [gx(w.prl), gy(w.Il)], pR = [gx(w.prr), gy(w.Ir)], p0 = [gx(w.pr0), gy(w.I0)], pw = [gx(w.pr0), gy(w.Iw)];
        svg.appendChild(el('line', { x1: pL[0], y1: pL[1], x2: pR[0], y2: pR[1], stroke: K.ink, 'stroke-width': 1.5, 'stroke-dasharray': '4 3', 'data-cz': 'wazona' }));
        svg.appendChild(el('line', { x1: p0[0], y1: p0[1], x2: pw[0], y2: pw[1], stroke: K.moss, 'stroke-width': 5, 'data-cz': 'zysk' }));
        [[pL, 'L', 'lewa'], [pR, 'P', 'prawa']].forEach(([pt, et, cz]) => { svg.appendChild(el('circle', { cx: pt[0], cy: pt[1], r: 6, fill: K.paper, stroke: K.ink, 'stroke-width': 2, 'data-cz': cz }));
          txt(svg, pt[0], pt[1] - 10, EN ? (et === 'L' ? 'L' : 'R') : et, Object.assign({ 'text-anchor': 'middle', class: 'zw-et', fill: K.ink, 'data-cz': cz }, obw)); });
        svg.appendChild(el('circle', { cx: p0[0], cy: p0[1], r: 6.5, fill: K.brassD, 'data-cz': 'rodzic' }));
        svg.appendChild(el('circle', { cx: pw[0], cy: pw[1], r: 5, fill: K.ink, 'data-cz': 'wazona' }));
        const prawo = w.pr0 < 0.6;
        txt(svg, p0[0] + (prawo ? 10 : -10), (p0[1] + pw[1]) / 2 + 4, _F('zysk = {0}', pl(w.zysk, 3)), Object.assign({ 'text-anchor': prawo ? 'start' : 'end', class: 'zw-et', fill: K.moss, 'data-cz': 'zysk' }, obw));
      },
    },
  }, {
    zajawka: 'jedno pytanie w drzewie dzieli 20 dni na dwie grupy: gini i entropia mierzą „bałagan”, a zysk informacji mówi, ile pytanie go zmniejszyło',
    lead: 'Drzewo decyzyjne w każdym węźle wybiera pytanie, po którym grupy są najbardziej „czyste”, czyli mają przewagę jednej klasy. Do mierzenia bałaganu służy <code>criterion</code>: <code>"gini"</code> albo <code>"entropy"</code>. Zysk informacji = bałagan przed pytaniem minus średni bałagan po nim.',
    przewidz: { pytanie: 'Bez wiatru: 6 dni z grą i 4 bez gry. Z wiatrem: 3 z grą i 2 bez. Ile informacji daje pytanie „czy wieje wiatr?”', opcje: ['0 — nic nie wyjaśnia', 'trochę', 'dużo, bo grupy mają różną wielkość'], poprawna: 0,
      ustaw: { lt: 6, ln: 4, rt: 3, rn: 2 },
      wyjasnienie: 'Zysk = {{zysk|3}}. W obu grupach gra 60% dni — tyle samo co przed pytaniem. Średni bałagan po podziale ({{Iw|3}}) jest równy bałaganowi rodzica ({{I0|3}}). Liczy się zmiana PROPORCJI klas, a nie wielkość grup.' },
    obraz_tytul: 'przeciągaj słupki w górę i w dół; zmieniaj criterion',
    obraz_opis: 'U góry węzeł z 20 dniami i dwie grupy po pytaniu o wiatr, każda ze słupkami dni z grą i bez gry. Niżej krzywe gini i entropii w zależności od udziału dni z grą, punkty grup, cięciwa między nimi i zielony odcinek zysku.',
    podpis: '<b class="k-zielony">Zielone słupki</b> = dni z grą, <b class="k-pomaranczowy">pomarańczowe</b> = bez gry; przeciągnij je. Na dole <b class="k-niebieski">gini</b> i <b class="k-czerwony">entropia</b> dla każdego udziału dni z grą. Punkty L i P to grupy, złoty punkt to rodzic. Czarna kropka na cięciwie = średni bałagan po podziale. <b class="k-zielony">Zielony odcinek</b> = zysk.',
    kontrolki: [
      { param: 'kryt', typ: 'przelacznik', etykieta: 'criterion =', opcje: [['gini', 'gini'], ['entropy', 'entropy']], wartosc: 'gini' },
      { typ: 'przycisk', akcja: 'idealny', etykieta: '✓ idealny podział' },
      { typ: 'przycisk', akcja: 'bez_zysku', etykieta: '= podział bez zysku' },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ wróć do początku' },
    ],
    liczby: [
      { et: 'zysk informacji ({{kryt}})', w: '{{zysk|3}}', pod: 'rodzic {{I0|3}} − średnia po podziale {{Iw|3}}', cz: 'zysk' },
      { et: 'rodzic: {{n}} dni', w: '{{T}} tak / {{N}} nie', pod: 'gini {{g0|3}} · entropia {{e0|3}}', cz: 'rodzic' },
      { et: 'bez wiatru (lewa)', w: '{{lt}} tak / {{ln}} nie', pod: 'gini {{gl|3}} · entropia {{el|3}}', cz: 'lewa' },
      { et: 'wiatr (prawa)', w: '{{rt}} tak / {{rn}} nie', pod: 'gini {{gr|3}} · entropia {{er|3}}', cz: 'prawa' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'czyste', rowne: 1 }, kolor: 'good', tekst: '<b>Idealny podział:</b> w każdej grupie jest tylko jedna klasa, więc ich bałagan to 0. Zysk = cały bałagan rodzica ({{zysk|3}}). Lepszego pytania nie ma.' },
        { gdy: { w: 'zero', rowne: 1 }, kolor: 'bad', tekst: '<b>Zero zysku:</b> w obu grupach gra {{prl_proc|0}}% dni — tyle samo co przed pytaniem. Pytanie nic nie mówi o grze, więc drzewo go nie wybierze, jeśli ma lepsze.' },
        { gdy: { w: 'udz_zysk', do: 1 }, kolor: 'bad', tekst: '<b>Prawie zero zysku:</b> bałagan ({{miara}}) spadł tylko z {{I0|3}} do {{Iw|3}}. W grupach gra {{prl_proc|0}}% i {{prr_proc|0}}% dni, prawie tyle co przed pytaniem ({{pr0_proc|0}}%).' },
        { kolor: 'mid', tekst: '<b>Pytanie pomaga:</b> bez wiatru gra {{prl_proc|0}}% dni, z wiatrem {{prr_proc|0}}%, a przed pytaniem {{pr0_proc|0}}%. Bałagan ({{miara}}) spadł z {{I0|3}} do {{Iw|3}}, czyli o {{udz_zysk|0}}%.' },
      ],
      akapity: [
        '<b>Bałagan grupy.</b> Grupa jest „czysta”, gdy ma jedną klasę (tylko dni z grą albo tylko bez gry). Wtedy gini i entropia wynoszą 0. Najwięcej bałaganu jest przy pół na pół: gini 0,5, entropia 1.',
        '<b>Gini</b> = 1 − (udział „tak”)² − (udział „nie”)². To szansa, że dwa losowe dni z grupy mają różne klasy. <b>Entropia</b> = −Σ p · log₂ p, czyli ile bitów potrzeba, żeby powiedzieć, która klasa wypadła. U rodzica: gini {{g0|3}}, entropia {{e0|3}}.',
        '<b>Zysk informacji.</b> Po pytaniu liczymy średni bałagan grup, ważony ich wielkością: {{nl}}/{{n}} · lewa + {{nr}}/{{n}} · prawa = {{Iw|3}} ({{miara}}). Zysk = {{I0|3}} − {{Iw|3}} = {{zysk|3}}. Drzewo sprawdza wszystkie pytania i bierze to z największym zyskiem.',
        '<b>Gini czy entropia?</b> Krzywe mają prawie ten sam kształt, różnią się skalą. Zysk gini = {{zg|3}}, zysk entropii = {{ze|3}}. Zwykle oba kryteria wybierają to samo pytanie. Gini liczy się szybciej (bez logarytmu), dlatego jest domyślny.',
      ],
    },
    biblioteka: {
      intro: 'To samo w scikit-learn — drzewo z jednym pytaniem; <code>tree_.impurity</code> to bałagan węzłów: rodzic, lewa, prawa:',
      kod: R`import numpy as np
from sklearn.tree import DecisionTreeClassifier

wiatr = np.array([[0]] * {{nl}} + [[1]] * {{nr}})  #@x
gra = np.array([1] * {{lt}} + [0] * {{ln}} + [1] * {{rt}} + [0] * {{rn}})  #@lewa prawa
drzewo = DecisionTreeClassifier(criterion="{{kryt}}", max_depth=1)  #@I
drzewo.fit(wiatr, gra)
nieczystosc = drzewo.tree_.impurity  #@I
ile_dni = drzewo.tree_.n_node_samples
print(" ".join(f"{v:.3f}" for v in nieczystosc))  #@rodzic lewa prawa
#> {{s_txt}}
lewa, prawa = nieczystosc[1], nieczystosc[2]
srednia_po = (ile_dni[1] * lewa + ile_dni[2] * prawa) / ile_dni[0]  #@wazona
print(f"zysk = {nieczystosc[0] - srednia_po:.3f}")  #@zysk
#> zysk = {{szysk|3}}`,
      opis: 'Węzeł 1 to lewa grupa (<code>wiatr &lt;= 0,5</code>), węzeł 2 — prawa. Scikit-learn liczy entropię logarytmem o podstawie 2. Nazwa <code>"log_loss"</code> daje to samo co <code>"entropy"</code>. Zyski ze wszystkich pytań o daną cechę, ważone liczbą dni i zsumowane, dają <code>feature_importances_</code> (po przeskalowaniu do sumy 1).',
    },
    wzor: {
      intro: 'Udział klasy k w grupie to p_k. Nieczystość grupy i zysk pytania:',
      tex: [R`\cz{gini}{G = 1 - \sum_k p_k^2} \qquad \cz{ent}{H = -\sum_k p_k \log_2 p_k}`,
        R`\cz{zysk}{\text{zysk}} = \cz{rodzic}{I_{\text{rodzic}}} - \cz{wazona}{\Big(\tfrac{n_L}{n} \cz{lewa}{I_L} + \tfrac{n_P}{n} \cz{prawa}{I_P}\Big)} = {{I0|3}} - \Big(\tfrac{ {{nl}} }{ {{n}} } \cdot {{Il|3}} + \tfrac{ {{nr}} }{ {{n}} } \cdot {{Ir|3}}\Big) = {{zysk|3}}`],
      legenda: [['gini', R`G`, 'gini: 0 = czysta grupa, 0,5 = pół na pół'], ['ent', R`H`, 'entropia: 0 = czysta grupa, 1 bit = pół na pół'], ['rodzic', R`I_{\text{rodzic}}`, 'bałagan przed pytaniem (złoty punkt)'],
        ['lewa', R`I_L`, 'bałagan grupy bez wiatru (punkt L)'], ['prawa', R`I_P`, 'bałagan grupy z wiatrem (punkt P)'], ['wazona', R`\tfrac{n_L}{n} I_L + \tfrac{n_P}{n} I_P`, 'średni bałagan po pytaniu (czarna kropka na cięciwie)'],
        ['zysk', R`\text{zysk}`, 'o ile pytanie zmniejszyło bałagan (zielony odcinek)'], ['I', R`I`, 'wybrana miara: criterion']],
      python: R`import math


def gini(tak, nie):
    n = tak + nie
    return 1 - (tak / n) * (tak / n) - (nie / n) * (nie / n)  #@gini


def entropia(tak, nie):
    n = tak + nie
    return sum(-c / n * math.log2(c / n) for c in (tak, nie) if c > 0)  #@ent


for nazwa, miara in [("gini", gini), ("entropy", entropia)]:
    rodzic = miara({{T}}, {{N}})  #@rodzic
    lewa = miara({{lt}}, {{ln}})  #@lewa
    prawa = miara({{rt}}, {{rn}})  #@prawa
    srednia_po = {{nl}} / {{n}} * lewa + {{nr}} / {{n}} * prawa  #@wazona
    zysk = rodzic - srednia_po  #@zysk
    print(f"{nazwa}: {rodzic:.3f} → {srednia_po:.3f}, zysk {zysk:.3f}")  #@zysk
#> gini: {{g0|3}} → {{gw|3}}, zysk {{zg|3}}
#> entropy: {{e0|3}} → {{ew|3}}, zysk {{ze|3}}`,
      po: 'Warunek <code>if c &gt; 0</code> pomija pustą klasę: log₂ 0 nie istnieje, a w granicy p · log₂ p = 0. Zysk nigdy nie jest ujemny — krzywe są „wypukłe w górę”, więc cięciwa leży pod krzywą.',
    },
    wynika: {
      strefy: [
        { kolor: 'bad', gdy: { w: 'udz_zysk', do: 5 }, html: '<b>Zysk bliski 0 (poniżej 5% bałaganu rodzica):</b> pytanie prawie nie rozdziela klas. Drzewo wybierze je tylko wtedy, gdy nie ma lepszego. Gdy żadne pytanie nie daje zysku, węzeł zostaje liściem.' },
        { kolor: 'mid', gdy: { w: 'udz_zysk', od: 5, do: 35 }, html: '<b>Średni zysk (5–35% bałaganu rodzica):</b> grupy są trochę czystsze. Drzewo zada kolejne pytania głębiej — <code>max_depth</code> i <code>min_samples_leaf</code> mówią, kiedy przestać.' },
        { kolor: 'good', gdy: { w: 'udz_zysk', od: 35 }, html: '<b>Duży zysk (ponad 35% bałaganu rodzica):</b> po pytaniu grupy są prawie czyste. Taka cecha wysoko trafia w <code>feature_importances_</code>.' },
      ],
      praktyka: '<b>W praktyce DA/ML:</b> zostaw domyślne <code>criterion="gini"</code>, a czas przeznacz na <code>max_depth</code>, <code>min_samples_leaf</code> i <code>class_weight</code>. Entropię spotkasz też poza drzewami: log-loss i entropia krzyżowa to ta sama idea, tylko z logarytmem naturalnym. Parametr <code>min_impurity_decrease</code> każe drzewu pomijać pytania o zbyt małym zysku.',
    },
    zadania: [
      { tresc: '<b>A.</b> Przeciągnij słupki tak, żeby zysk był równy 0, a grupy miały RÓŻNĄ liczbę dni.', warunek: [{ w: 'zero', rowne: 1 }, { w: 'rozne_n', rowne: 1 }], stan: 'lewa {{nl}} dni ({{prl_proc|0}}% gry), prawa {{nr}} dni ({{prr_proc|0}}% gry) · zysk {{zg|3}}', ok: 'Zysk = 0 zawsze, gdy obie grupy mają te same proporcje klas — bez względu na ich wielkość.', podpowiedz: 'Np. lewa 4 tak / 2 nie, prawa 2 tak / 1 nie.' },
      { tresc: '<b>B.</b> Wybierz <code>criterion="entropy"</code> i ustaw podział, w którym zysk wynosi co najmniej 0,5.', warunek: [{ w: 'ent', rowne: 1 }, { w: 'ze', od: 0.5 }], stan: 'criterion {{kryt}} · zysk entropii {{ze|3}}', ok: 'Grupy są teraz prawie czyste. Ten sam podział ma zysk gini {{zg|3}} — liczby są mniejsze, ale kolejność pytań zwykle ta sama.', podpowiedz: 'Np. 9 tak / 1 nie bez wiatru i 1 tak / 9 nie z wiatrem.' },
      { tresc: '<b>C.</b> Grupa ma 3 dni z grą i 1 dzień bez gry. Ile wynosi jej gini?', odpowiedz: 0.375, tolerancja: 0.002, wyjasnienie: 'Udziały 0,75 i 0,25. Gini = 1 − 0,75² − 0,25² = 1 − 0,5625 − 0,0625 = 0,375.', podpowiedz: '1 minus suma kwadratów udziałów.' },
    ],
  });

  // ════════════════════ 3. SOFTMAX Z TEMPERATURĄ + ENTROPIA KRZYŻOWA (3+ klasy) ════════════════════
  // Model prognozy pogody na jutro daje 4 logity (surowe punkty); softmax(z / T) → szanse; kara = −ln p(prawdziwej klasy).
  const SM_Z = [2, 1, 0.5, -1], SM_T = [0.25, 0.5, 1, 2, 5];
  const SM_KL = EN ? ['sun', 'clouds', 'rain', 'snow'] : ['słońce', 'chmury', 'deszcz', 'śnieg'];
  const SM_ZMIN = -3, SM_ZMAX = 5;
  // scipy.special.softmax: przesunięcie o max, np.exp, dzielenie przez np.sum (dla < 8 liczb: dodawanie po kolei)
  const smNp = (z, T) => { const s = z.map(v => v / T), m = Math.max(...s), e = s.map(v => Math.exp(v - m)); let c = 0; e.forEach(v => { c += v; }); return e.map(v => v / c); };
  const smPy = (z, T) => { const s = z.map(v => v / T), m = Math.max(...s), e = s.map(v => Math.exp(v - m)), c = pysum(e); return e.map(v => v / c); };

  dodaj('metoda-ml-akt-softmax', 'softmax', {
    start: () => ({ z: SM_Z.slice(), T: 1, y: 2 }),
    akcje: {
      reset: st => { st.z = SM_Z.slice(); st.T = 1; st.y = 2; },
      rowne: st => { st.z = [1, 1, 1, 1]; },
    },
    policz(st) {
      const z = st.z.map(Number), T = +st.T, y = +st.y, p = smNp(z, T), pp = smPy(z, T), p1 = smNp(z, 1);
      const zmax = Math.max(...z), imax = z.indexOf(zmax), kara = -Math.log(pp[y]), kara_np = -Math.log(p[y]), kara_t1 = -Math.log(p1[y]);
      const H = -pysum(pp.map(v => v > 0 ? v * Math.log(v) : 0));
      const zs = z.slice().sort((a, b) => b - a);
      return { z, T, y, p, pp, p1, imax, kara, kara_np, kara_ll: kara_np, kara_t1, H, H_proc: H / Math.log(4) * 100,
        z_py: '[' + z.map(v => py(v)).join(', ') + ']', T_py: py(T), p_txt: p.map(v => py(v, 3)).join(' '), pp_txt: pp.map(v => py(v, 3)).join(' '),
        p_y: pp[y], p_y_proc: pp[y] * 100, p_max: pp[imax], p_max_proc: pp[imax] * 100, klasa_y: SM_KL[y], klasa_max: SM_KL[imax], trafiony: z[y] === zmax ? 1 : 0,
        remis: z[y] === zmax && z.filter(v => v === zmax).length > 1 ? 1 : 0,
        roznica: zs[0] - zs[1], z_txt_start: z.join() === SM_Z.join() ? 1 : 0, rowne: new Set(z).size === 1 ? 1 : 0, gorsza: kara > kara_t1 + 1e-12 ? 1 : 0,
        klasy_py: '[' + SM_KL.map(k => '"' + k + '"').join(', ') + ']', ezy: Math.exp(z[y] / T), z_y: z[y], zy_T: z[y] / T };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560, LW = mob ? W : Math.round(W * 0.6), H = mob ? 560 : 380; api.rozmiar(W, H);
        const L = mob ? 30 : 40, Rr = LW - 10, n = 4, slot = (Rr - L) / n, bw = Math.min(46, slot * 0.55), cx = i => L + slot * (i + 0.5);
        // ── logity (przeciągane słupki)
        const Z0 = 24, Z1 = mob ? 140 : 160, zy = v => Z1 - (v - SM_ZMIN) / (SM_ZMAX - SM_ZMIN) * (Z1 - Z0), iz = Y => SM_ZMIN + (Z1 - Y) / (Z1 - Z0) * (SM_ZMAX - SM_ZMIN);
        txt(svg, L, Z0 - 10, (mob ? _T('logity z (przeciągnij)') : _T('logity z — surowe punkty modelu (przeciągnij słupek)')));
        [-2, 0, 2, 4].forEach(v => { svg.appendChild(el('line', { x1: L, x2: Rr, y1: zy(v), y2: zy(v), stroke: v ? K.line : K.muted, 'stroke-width': v ? 0.6 : 1.2 })); txt(svg, L - 5, zy(v) + 4, v, { 'text-anchor': 'end' }); });
        w.z.forEach((v, i) => {
          const gb = el('g', { class: 'zw-ciagnij', tabindex: 0, role: 'button', 'data-fokus': 'sm' + i, 'aria-label': _F('logit klasy {0}: {1} (strzałki w górę / w dół)', SM_KL[i], pl(v, 1)) });
          gb.appendChild(el('rect', { x: cx(i) - bw / 2, y: Z0, width: bw, height: Z1 - Z0, fill: 'transparent' }));
          gb.appendChild(el('rect', { x: cx(i) - bw / 2, y: Math.min(zy(v), zy(0)), width: bw, height: Math.max(1, Math.abs(zy(v) - zy(0))), rx: 3, fill: K.p[i], opacity: 0.85, 'data-cz': 'z' }));
          const ust = nv => { st.z = st.z.slice(); st.z[i] = clamp(Math.round(nv * 10) / 10, SM_ZMIN, SM_ZMAX); };
          api.przeciagaj(gb, (X, Y) => ust(iz(Y)));
          api.strzalki(gb, (dx, dy) => ust(st.z[i] + 0.5 * (dy || dx)), true);
          svg.appendChild(gb);
          txt(svg, cx(i), v >= 0 ? zy(v) - 5 : zy(v) + 14, pl(v, 1), Object.assign({ 'text-anchor': 'middle', class: 'zw-et', fill: K.ink, 'data-cz': 'z' }, obw));
        });
        // ── szanse po softmax(z / T); cień = szanse przy T = 1
        const P0 = Z1 + 50, P1 = mob ? 292 : 340, sy = v => P1 - v * (P1 - P0);
        txt(svg, L, P0 - 22, (mob ? _F('p = softmax(z / {0})', pl(w.T)) : _F('szanse p = softmax(z / T), T = {0}', pl(w.T))), { 'data-cz': 'T' });
        [0, 0.5, 1].forEach(v => { svg.appendChild(el('line', { x1: L, x2: Rr, y1: sy(v), y2: sy(v), stroke: v ? K.line : K.muted, 'stroke-width': v ? 0.6 : 1.2 })); txt(svg, L - 5, sy(v) + 4, pl(v), { 'text-anchor': 'end' }); });
        w.pp.forEach((v, i) => {
          if (w.T !== 1) svg.appendChild(el('rect', { x: cx(i) - bw / 2 - 4, y: sy(w.p1[i]), width: bw + 8, height: Math.max(1, P1 - sy(w.p1[i])), fill: K.muted, opacity: 0.22 }));
          const prawda = i === w.y;
          svg.appendChild(el('rect', { x: cx(i) - bw / 2, y: sy(v), width: bw, height: Math.max(1, P1 - sy(v)), rx: 3, fill: K.p[i], stroke: prawda ? K.ink : 'none', 'stroke-width': prawda ? 3 : 0, 'data-cz': prawda ? 'py' : 'p' }));
          txt(svg, cx(i), sy(v) - 5, pl(v * 100, 1) + '%', Object.assign({ 'text-anchor': 'middle', class: 'zw-et', fill: K.ink, 'data-cz': prawda ? 'py' : 'p' }, obw));
          txt(svg, cx(i), P1 + 15, SM_KL[i], { 'text-anchor': 'middle', class: prawda ? 'zw-et' : 'zw-tick', fill: prawda ? K.ink : K.muted, 'data-cz': prawda ? 'y' : 'p' });
          if (prawda) txt(svg, cx(i), P1 + 30, _T('★ prawda'), { 'text-anchor': 'middle', class: 'zw-et', fill: K.ink, 'data-cz': 'y' });
        });
        // ── kara = −ln p (krzywa), punkt prawdziwej klasy
        const C = mob ? { L: 40, R: W - 14, T: 372, B: H - 40 } : { L: LW + 40, R: W - 14, T: 40, B: H - 40 };
        const kx = v => C.L + v * (C.R - C.L), KM = 5, ky = v => C.B - Math.min(v, KM) / KM * (C.B - C.T);
        txt(svg, C.L - (mob ? 0 : 30), C.T - 14, _T('kara = −ln p(prawdziwej klasy)'), { 'data-cz': 'kara' });
        svg.appendChild(el('line', { x1: C.L, x2: C.R, y1: C.B, y2: C.B, stroke: K.muted })); svg.appendChild(el('line', { x1: C.L, x2: C.L, y1: C.T, y2: C.B, stroke: K.muted }));
        [0, 0.5, 1].forEach(v => txt(svg, kx(v), C.B + 15, pl(v), { 'text-anchor': 'middle' }));
        [0, 1, 2, 3, 4, 5].forEach(v => txt(svg, C.L - 5, ky(v) + 4, v, { 'text-anchor': 'end' }));
        let d = ''; for (let i = 0; i <= 200; i++) { const q = 0.005 + i / 200 * 0.995; d += (i ? 'L' : 'M') + kx(q).toFixed(1) + ' ' + ky(-Math.log(q)).toFixed(1); }
        svg.appendChild(el('path', { d, fill: 'none', stroke: K.ink, 'stroke-width': 1.6, opacity: 0.7 }));
        const qx = kx(w.p_y), qy = ky(w.kara);
        svg.appendChild(el('line', { x1: qx, x2: qx, y1: C.B, y2: qy, stroke: K.rust, 'stroke-width': 2, 'stroke-dasharray': '4 3', 'data-cz': 'py' }));
        svg.appendChild(el('line', { x1: C.L, x2: qx, y1: qy, y2: qy, stroke: K.rust, 'stroke-width': 2, 'stroke-dasharray': '4 3', 'data-cz': 'kara' }));
        svg.appendChild(el('circle', { cx: qx, cy: qy, r: 6, fill: K.rust, 'data-cz': 'kara' }));
        const lewo = w.p_y > 0.55;
        txt(svg, qx + (lewo ? -8 : 8), Math.max(C.T + 12, qy - 10), _F('p = {0} → kara {1}', pl(w.p_y, 3), pl(w.kara, 3)), Object.assign({ 'text-anchor': lewo ? 'end' : 'start', class: 'zw-et', fill: K.rust, 'data-cz': 'kara' }, obw));
        txt(svg, C.R, C.B + 30, _T('p prawdziwej klasy →'), { 'text-anchor': 'end' });
      },
    },
  }, {
    takze: ['metoda-ml-nn-crossentropyloss', 'metoda-ml-logreg-wieloklasowa', 'metoda-ml-distillation', 'metoda-ml-nn-softmax'],
    zajawka: 'prognoza pogody z 4 klasami: logity → softmax(z / T) → szanse, a kara entropii krzyżowej = −ln p prawdziwej klasy',
    lead: 'Model, który wybiera jedną z kilku klas, najpierw daje każdej klasie „surowe punkty” — logity. Softmax zamienia je na szanse, które razem dają 100%. Temperatura T mówi, jak bardzo zdecydowane mają być te szanse. Entropia krzyżowa karze model za małą szansę dla klasy, która naprawdę wypadła.',
    przewidz: { pytanie: 'Logity [2, 1, 0,5, −1], a jutro naprawdę pada deszcz (logit 0,5). Co stanie się z karą, gdy zmniejszysz T z 1 do 0,25, żeby model był „pewniejszy”?', opcje: ['zmaleje', 'wzrośnie', 'nie zmieni się'], poprawna: 1,
      ustaw: { z: [2, 1, 0.5, -1], T: 0.25, y: 2 },
      wyjasnienie: 'Kara wzrosła z {{kara_t1|3}} do {{kara|3}}. Małe T wyostrza szanse: {{klasa_max}} dostaje {{p_max_proc|1}}%, a deszcz tylko {{p_y_proc|1}}%. Pewność pomaga tylko wtedy, gdy model ma rację.' },
    obraz_tytul: 'przeciągaj słupki logitów; zmieniaj T i prawdziwą klasę',
    obraz_opis: 'U góry cztery słupki logitów (słońce, chmury, deszcz, śnieg), pod nimi szanse po softmaxie z temperaturą T i cień szans przy T = 1. Z boku krzywa kary −ln p i punkt prawdziwej klasy.',
    podpis: 'U góry logity — przeciągnij słupek. Pod nimi szanse po softmaxie; <b>czarna ramka i ★</b> = klasa, która naprawdę wypadła. <b>Szary cień</b> = szanse przy T = 1. Krzywa <b class="k-czerwony">−ln p</b>: im mniejsza szansa prawdziwej klasy, tym kara rośnie szybciej.',
    kontrolki: [
      { param: 'T', typ: 'suwak', wartosci: SM_T, wartosc: 1, etykieta: 'temperatura T' },
      { param: 'y', typ: 'przelacznik', etykieta: 'naprawdę wypadło:', opcje: [['słońce', 0], ['chmury', 1], ['deszcz', 2], ['śnieg', 3]], wartosc: 2 },
      { typ: 'przycisk', akcja: 'rowne', etykieta: '= równe logity' },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ wróć do początku' },
    ],
    liczby: [
      { et: 'kara −ln p({{klasa_y}})', w: '{{kara|3}}', pod: 'przy T = 1 byłoby {{kara_t1|3}}', cz: 'kara' },
      { et: 'p({{klasa_y}})', w: '{{p_y_proc|1}}%', pod: 'szansa prawdziwej klasy', cz: 'py' },
      { et: 'przewidziana klasa', w: '{{klasa_max}}', pod: 'szansa {{p_max_proc|1}}% (argmax nie zależy od T)', cz: 'p' },
      { et: 'niepewność (entropia)', w: '{{H|3}}', pod: '{{H_proc|0}}% maksimum ln 4', cz: 'T' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'rowne', rowne: 1 }, kolor: 'mid', tekst: '<b>Równe logity:</b> każda klasa dostaje 25% przy każdym T, a kara to ln 4 = {{kara|3}}. Tak wygląda model, który nic nie wie — punkt startowy uczenia.' },
        { gdy: { w: 'remis', rowne: 1 }, kolor: 'mid', tekst: '<b>Remis na szczycie:</b> {{klasa_y}} ma największy logit razem z inną klasą, więc dzielą się szansą. Szansa {{klasa_y}} to {{p_y_proc|1}}%, kara {{kara|3}}. Przy remisie <code>argmax</code> bierze pierwszą klasę z listy: {{klasa_max}}.' },
        { gdy: [{ w: 'trafiony', rowne: 1 }, { w: 'p_y', od: 0.5 }], kolor: 'good', tekst: '<b>Model trafia:</b> największy logit ma {{klasa_y}}, a jego szansa to {{p_y_proc|1}}%. Kara jest mała ({{kara|3}}). Mniejsze T jeszcze ją zmniejszy, ale zbyt pewny model będzie drogo płacił za rzadkie pomyłki.' },
        { gdy: { w: 'trafiony', rowne: 1 }, kolor: 'mid', tekst: '<b>Trafia, ale niepewnie:</b> {{klasa_y}} wygrywa z szansą tylko {{p_y_proc|1}}%. Kara {{kara|3}}. Większa przewaga logitu albo mniejsze T podniosą szansę.' },
        { kolor: 'bad', tekst: '<b>Pomyłka:</b> model stawia na {{klasa_max}} ({{p_max_proc|1}}%), a wypadło {{klasa_y}} z szansą {{p_y_proc|1}}%. Kara {{kara|3}}. Gdy T maleje do zera, szansa prawdziwej klasy spada do 0, a kara rośnie bez końca.' },
      ],
      akapity: [
        '<b>Softmax.</b> Każdy logit dzielimy przez T i podnosimy e do tej potęgi: większy logit daje dużo większą liczbę. Potem dzielimy przez sumę, żeby wszystko dało 1. Dla {{klasa_y}}: e^({{z_y|1}} / {{T}}) = {{ezy|3}}, a po podzieleniu szansa = {{p_y|3}}.',
        '<b>Temperatura.</b> T &lt; 1 powiększa różnice między logitami — wygrywająca klasa dostaje prawie wszystko. T &gt; 1 je spłaszcza — szanse zbliżają się do 25%. Kolejność klas się nie zmienia, więc <code>argmax</code> (przewidziana klasa) zostaje ta sama: {{klasa_max}}.',
        '<b>Entropia krzyżowa.</b> Kara za jeden przykład to −ln(szansa prawdziwej klasy): p = 1 → 0, p = 0,5 → 0,69, p = 0,1 → 2,3. Teraz p = {{p_y|3}}, więc kara = {{kara|3}}. Przy wielu przykładach liczy się średnią — to jest <code>log_loss</code> i <code>CrossEntropyLoss</code>.',
        '<b>Niepewność.</b> Entropia szans mówi, jak bardzo model się waha: 0 = pewny jednej klasy, ln 4 ≈ 1,386 przy równych szansach. Teraz {{H|3}}. Przy dwóch klasach softmax to dokładnie sigmoida, a entropia krzyżowa — zwykły log-loss.',
      ],
    },
    biblioteka: {
      intro: 'To samo w SciPy i scikit-learn — <code>softmax</code> daje szanse, <code>log_loss</code> karę (tu dla jednego przykładu):',
      kod: R`import numpy as np
from scipy.special import softmax
from sklearn.metrics import log_loss

klasy = {{klasy_py}}  #@p
logity = np.array({{z_py}})  #@z
T = {{T_py}}  #@T
p = softmax(logity / T)  #@p
print(" ".join(f"{v:.3f}" for v in p))  #@p
#> {{p_txt}}
prawda = {{y}}  # {{klasa_y}}  #@y
print(f"kara = {-np.log(p[prawda]):.3f}")  #@kara
#> kara = {{kara_np|3}}
print(f"{log_loss([prawda], [p], labels=[0, 1, 2, 3]):.3f}")  #@kara
#> {{kara_ll|3}}
print("przewidziana klasa:", klasy[np.argmax(p)])  #@p
#> przewidziana klasa: {{klasa_max}}`,
      opis: '<code>labels=[0, 1, 2, 3]</code> mówi, ile jest klas, gdy w <code>y_true</code> jest tylko jedna. W sieciach: PyTorch <code>nn.CrossEntropyLoss()</code> dostaje logity i sam liczy softmax; Keras — <code>SparseCategoricalCrossentropy(from_logits=True)</code>. Temperaturę stosuje się przy destylacji wiedzy i przy generowaniu tekstu (<code>temperature</code> w modelach językowych).',
    },
    wzor: {
      intro: 'Dla klas k = 1 … K (tu K = 4), logitów z_k i temperatury T:',
      tex: [R`\cz{p}{p_k} = \frac{e^{\cz{z}{z_k} / \cz{T}{T}}}{\sum_{j=1}^{K} e^{z_j / T}} \qquad \cz{kara}{\text{kara} = -\ln p_{\cz{y}{y}}}`,
        R`\cz{py}{p_{\text{ {{klasa_y}} }}} = {{p_y|3}} \qquad -\ln {{p_y|3}} = {{kara|3}}`],
      legenda: [['z', R`z_k`, 'logit klasy k (wysokość słupka u góry)'], ['T', R`T`, 'temperatura: < 1 wyostrza, > 1 spłaszcza'], ['p', R`p_k`, 'szansa klasy k po softmaxie'],
        ['y', R`y`, 'klasa, która naprawdę wypadła (★)'], ['py', R`p_y`, 'szansa prawdziwej klasy'], ['kara', R`-\ln p_y`, 'entropia krzyżowa jednego przykładu']],
      python: R`import math

logity = {{z_py}}  #@z
T = {{T_py}}  #@T
prawda = {{y}}  #@y
skalowane = [z / T for z in logity]  #@T
najwiekszy = max(skalowane)
potegi = [math.exp(z - najwiekszy) for z in skalowane]   # bez przepełnienia  #@z
suma = sum(potegi)
p = [e / suma for e in potegi]  #@p
print(" ".join(f"{v:.3f}" for v in p))  #@p
#> {{pp_txt}}
print(f"kara = -ln({p[prawda]:.3f}) = {-math.log(p[prawda]):.3f}")  #@kara
#> kara = -ln({{p_y|3}}) = {{kara|3}}`,
      po: 'Odjęcie największego logitu nie zmienia wyniku (licznik i mianownik dzielą się przez tę samą liczbę). Chroni za to przed przepełnieniem: <code>math.exp(1000)</code> to błąd, a <code>math.exp(0)</code> = 1. Tak samo robi SciPy.',
    },
    wynika: {
      strefy: [
        { kolor: 'good', gdy: { w: 'T', do: 1 }, html: '<b>T &lt; 1 (wyostrzanie):</b> szanse bliżej 0 i 1. Tak generuje się „bezpieczny” tekst w modelach językowych. W klasyfikacji: mała kara przy trafieniach, ogromna przy pomyłkach.' },
        { kolor: 'mid', gdy: { w: 'T', od: 1, do: 1.5 }, html: '<b>T = 1:</b> zwykły softmax — tak liczą <code>predict_proba</code>, <code>nn.Softmax</code> i <code>Dense(…, activation="softmax")</code>.' },
        { kolor: 'bad', gdy: { w: 'T', od: 1.5 }, html: '<b>T &gt; 1 (spłaszczanie):</b> szanse bliżej równych. Przy destylacji wiedzy mała sieć uczy się z tych „miękkich” szans dużej sieci. Ten sam pomysł ma kalibracja temperaturą (temperature scaling): zbyt pewny model dostaje T &gt; 1.' },
      ],
      praktyka: '<b>W praktyce DA/ML:</b> klasyfikacja 3+ klas (gatunek, kategoria produktu, cyfra na zdjęciu) kończy się softmaxem, a uczy się na entropii krzyżowej. W PyTorch NIE dopisuj <code>nn.Softmax</code> przed <code>nn.CrossEntropyLoss</code> — strata liczy go sama. Ocena: <code>log_loss(y, model.predict_proba(X))</code>; im mniej, tym lepiej, a ln K to wynik modelu „na ślepo”.',
    },
    zadania: [
      { tresc: '<b>A.</b> Prawda = deszcz. Przeciągnij logity tak, żeby kara spadła poniżej 0,1 przy T = 1.', warunek: [{ w: 'y', rowne: 2 }, { w: 'T', rowne: 1 }, { w: 'kara', do: 0.1 }], stan: 'T = {{T}} · p(deszcz) = {{p_y|3}} · kara {{kara|3}}', ok: 'Kara poniżej 0,1 to szansa powyżej 90%. Logit deszczu musi wyraźnie wyprzedzać pozostałe, zwykle o 3 i więcej.', podpowiedz: 'Podnieś słupek deszczu do 4–5, a słońce opuść.' },
      { tresc: '<b>B.</b> Na logitach startowych z prawdą = deszcz znajdź T, przy którym kara jest NAJMNIEJSZA.', warunek: [{ w: 'z_txt_start', rowne: 1 }, { w: 'y', rowne: 2 }, { w: 'T', rowne: 5 }], stan: 'T = {{T}} · kara {{kara|3}}', ok: 'Model myli się (stawia na słońce), więc najlepiej, żeby był jak najmniej pewny: duże T spłaszcza szanse i deszcz dostaje więcej.', podpowiedz: 'Przesuwaj suwak T i patrz na karę.' },
      { tresc: '<b>C.</b> Wszystkie 4 logity są równe. Ile wynosi kara −ln p dla prawdziwej klasy? (3 miejsca po przecinku)', odpowiedz: 1.386, tolerancja: 0.002, wyjasnienie: 'Każda klasa ma p = 1/4, więc kara = −ln 0,25 = ln 4 ≈ 1,386. To log-loss modelu „na ślepo” przy 4 klasach.', podpowiedz: 'Równe logity → równe szanse.' },
    ],
  });

  // ════════════════════ 4. TF-IDF I PODOBIEŃSTWO COSINUSOWE — 4 krótkie zdania o sporcie i kuchni ════════════════════
  const TF_ZD = EN ? ['Saturday evening football match', 'Saturday evening I cook soup', 'I cook tomato basil soup', 'Saturday football training']
    : ['Mecz piłki nożnej w sobotę wieczorem', 'W sobotę wieczorem gotuję zupę', 'Gotuję zupę z pomidorów i bazylii', 'W sobotę trening piłki nożnej'];
  // jak TfidfVectorizer: małe litery, słowa z 2+ znaków (token_pattern r"(?u)\b\w\w+\b"), stop_words usuwane po podziale
  const tfTok = s => s.toLowerCase().match(/[\p{L}\p{N}_]{2,}/gu) || [];
  const TF_TOK = TF_ZD.map(tfTok), TF_SLOWNIK = [...new Set(TF_TOK.flat())].sort();
  const tfOk = stop => TF_TOK.every(d => d.some(s => !stop.includes(s)));
  // lista słów jako kod Pythona; za długa (z „stop = ” > 79 znaków) → po kilka słów w linii
  const pyLista = a => { const sl = a.map(s => '"' + s + '"'), jedna = '[' + sl.join(', ') + ']'; if (7 + jedna.length <= 79) return jedna;
    const linie = []; let l = '   '; sl.forEach(s => { if ((l + ' ' + s + ',').length > 79) { linie.push(l); l = '   '; } l += ' ' + s + ','; }); linie.push(l);
    return '[\n' + linie.join('\n') + '\n]'; };

  dodaj('metoda-ml-tfidf-vectorizer', 'tfidf', {
    start: () => ({ i: 0, idf: 1, smooth: 1, stop: [] }),
    akcje: { reset: st => { st.i = 0; st.idf = 1; st.smooth = 1; st.stop = []; } },
    policz(st) {
      const i = +st.i, useIdf = !!+st.idf, smooth = !!+st.smooth, stop = (st.stop || []).filter(s => TF_SLOWNIK.includes(s)).sort();
      const dok = TF_TOK.map(d => d.filter(s => !stop.includes(s))), sl = [...new Set(dok.flat())].sort(), n = dok.length;
      const df = sl.map(s => dok.filter(d => d.includes(s)).length);
      // sklearn: idf = ln((n + 1) / (df + 1)) + 1 (smooth) albo ln(n / df) + 1; czysty Python: ten sam wzór
      const idf = df.map(f => !useIdf ? 1 : smooth ? Math.log((1 + n) / (1 + f)) + 1 : Math.log(n / f) + 1);
      const tf = dok.map(d => sl.map(s => d.filter(x => x === s).length));
      const surowe = tf.map(r => r.map((c, j) => c * idf[j]));
      // sklearn: suma kwadratów po kolei (tylko niezerowe, w kolejności słownika), sqrt, dzielenie
      const X = surowe.map(r => { let s = 0; r.forEach(v => { if (v) s += v * v; }); const nr = Math.sqrt(s); return r.map(v => v / nr); });
      const Xn = X.map(r => { let s = 0; r.forEach(v => { if (v) s += v * v; }); const nr = Math.sqrt(s); return r.map(v => v / nr); });
      const cos = Xn.map(a => Xn.map(b => { let s = 0; a.forEach((v, j) => { s += v * b[j]; }); return s; }));
      // czysty Python: math.sqrt(sum(x * x)) i sum(x * y) (sum z kompensacją jak w Pythonie 3.12)
      const W = surowe.map(r => { const nr = Math.sqrt(pysum(r.map(v => v * v))); return r.map(v => v / nr); });
      const cosPy = W.map(a => pysum(a.map((v, j) => v * W[i][j])));
      const wiersz = X[i], inne = [0, 1, 2, 3].filter(j => j !== i), best = inne.reduce((a, j) => cos[i][j] > cos[i][a] ? j : a, inne[0]);
      const obecne = sl.map((s, j) => j).filter(j => tf[i][j] > 0);
      const jr = obecne.reduce((a, j) => idf[j] > idf[a] ? j : a, obecne[0]), reszta = obecne.length > 1 ? obecne.filter(j => j !== jr) : obecne;
      const jc = reszta.reduce((a, j) => idf[j] < idf[a] ? j : a, reszta[0]);
      const idf_zd = obecne.length === 1 ? _F('W zdaniu {0} zostało tylko słowo „{1}” (idf {2}).', i + 1, sl[jr], pl(idf[jr], 2))
        : _F('W zdaniu {0} największe idf ma „{1}” ({2}), a najmniejsze „{3}” ({4}).', i + 1, sl[jr], pl(idf[jr], 2), sl[jc], pl(idf[jc], 2));
      const idfWzor = !useIdf ? '1' : smooth ? 'math.log((1 + n) / (1 + df)) + 1' : 'math.log(n / df) + 1';
      return { i, nr: i + 1, idf: useIdf ? 1 : 0, smooth: smooth ? 1 : 0, stop, sl, dok, df, idfv: idf, tf, X, cos, cosPy, n,
        z0: TF_ZD[0], z1: TF_ZD[1], z2: TF_ZD[2], z3: TF_ZD[3], zd_i: TF_ZD[i],
        idf_py: useIdf ? 'True' : 'False', smooth_py: smooth ? 'True' : 'False', stop_py: stop.length ? pyLista(stop) : 'None', stop_lista: pyLista(stop), idf_wzor: idfWzor, idf_zd, jedno_idf: idf[jr] === idf[jc] ? 1 : 0,
        wagi_txt: sl.map((s, j) => wiersz[j] > 0 ? s + '=' + py(wiersz[j], 2) : null).filter(Boolean).join(' '),
        cos_txt: cos[i].map(v => py(v, 2)).join(' '), cospy_txt: cosPy.map(v => py(v, 2)).join(' '),
        idf_txt: sl.map((s, j) => s + '=' + py(idf[j], 2)).join(' '),
        best: best + 1, cos_best: cos[i][best], cos01: cos[0][1], cos03: cos[0][3], cos12: cos[1][2],
        s_rzadkie: sl[jr], w_rzadkie: wiersz[jr], idf_rzadkie: idf[jr], s_czeste: sl[jc], w_czeste: wiersz[jc], idf_czeste: idf[jc], df_czeste: df[jc],
        ile_stop: stop.length, ile_slow: sl.length, slowa_i: obecne.length };
    },
    dodatek(st, w) {
      return '<ol class="zw-zdania" style="margin:.4em 0 0 1.2em;padding:0">' + TF_ZD.map((z, j) => '<li style="' + (j === w.i ? 'font-weight:700' : 'color:var(--lab-szary,#777)') + '">'
        + z.split(' ').map(s => { const t = s.toLowerCase(); return w.stop.includes(t) ? '<s>' + s + '</s>' : (t.length < 2 ? '<span style="opacity:.5">' + s + '</span>' : s); }).join(' ')
        + ' <span data-cz="cos">· cos ' + pl(w.cos[w.i][j], 2) + '</span></li>').join('') + '</ol>'
        + '<p class="zw-pasek-opis">' + _T('Szare jednoliterowe słowa TfidfVectorizer pomija (token_pattern bierze słowa z 2+ znaków). Przekreślone = stop_words.') + '</p>';
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560, V = TF_SLOWNIK.length, LX = mob ? 24 : (EN ? 88 : 70),   // EN: „sentence 3” dłuższe niż „zdanie 3”
        HH = mob ? 78 : 92;
        const cw = mob ? Math.min(34, (W - LX - 8) / V) : Math.min(50, (W * 0.66 - LX) / V), rh = mob ? 28 : 32, X0 = LX, Y0 = HH;
        const yIdf = Y0 + 4 * rh + 12, CB = mob ? { L: 24, R: W - 50, T: yIdf + rh + 40 } : { L: X0 + V * cw + 40, R: W - 50, T: Y0 };
        const H = mob ? CB.T + 4 * 26 + 10 : Math.max(yIdf + rh + 26, CB.T + 4 * rh + 20); api.rozmiar(W, H);
        txt(svg, 4, 14, (mob ? _T('TF-IDF: kliknij słowo = stop word') : _T('wagi TF-IDF (wiersz = zdanie, kolumna = słowo); kliknij słowo, żeby je usunąć (stop_words)')));
        const maxW = Math.max(...w.X.flat(), 0.01);
        TF_SLOWNIK.forEach((s, c) => {
          const j = w.sl.indexOf(s), usun = j < 0, x = X0 + c * cw;
          // nagłówek kolumny = przycisk „usuń / przywróć” (gest: stan zapamiętany na początku przeciągania)
          const gs = el('g', { class: 'zw-ciagnij', tabindex: 0, role: 'button', 'data-fokus': 'tf' + c, 'aria-label': _F('słowo „{0}”: {1} (strzałka przełącza)', s, usun ? _T('usunięte') : _T('w słowniku')) });
          gs.appendChild(el('rect', { x, y: 18, width: cw, height: HH - 20, fill: 'transparent' }));
          const tt = el('text', { x: x + cw / 2 + 4, y: HH - 6, transform: 'rotate(-55 ' + (x + cw / 2 + 4) + ' ' + (HH - 6) + ')', class: 'zw-tick', fill: usun ? K.muted : K.ink, 'text-decoration': usun ? 'line-through' : '' }, s);
          gs.appendChild(tt);
          let poczatek = null;
          const przelacz = docelowo => { const nowe = docelowo ? st.stop.filter(x => x !== s).concat(s) : st.stop.filter(x => x !== s); if (tfOk(nowe)) st.stop = nowe; };
          gs.addEventListener('pointerdown', () => { poczatek = !st.stop.includes(s); });
          api.przeciagaj(gs, () => { if (poczatek !== null) przelacz(poczatek); });
          api.strzalki(gs, () => przelacz(!st.stop.includes(s)));
          svg.appendChild(gs);
          for (let r = 0; r < 4; r++) {
            const v = usun ? 0 : w.X[r][j], y = Y0 + r * rh;
            svg.appendChild(el('rect', { x: x + 1, y: y + 1, width: cw - 2, height: rh - 2, rx: 3, fill: usun ? LK.a('szary', 0.12) : (v > 0 ? LK.a('turkusowy', 0.15 + 0.8 * v / maxW) : K.paper), stroke: r === w.i ? K.ink : K.line, 'stroke-width': r === w.i ? 1.6 : 0.6, 'data-cz': v > 0 ? 'tf' : '' }));
            if (v > 0 && cw >= 36) txt(svg, x + cw / 2, y + rh / 2 + 4, pl(v, 2), { 'text-anchor': 'middle', fill: K.ink, 'data-cz': 'tf' });
          }
          if (!usun) { const v = w.idfv[j]; svg.appendChild(el('rect', { x: x + 1, y: yIdf, width: cw - 2, height: rh - 4, rx: 3, fill: LK.a('zloty', 0.15 + 0.5 * (v - 1) / 1.2), 'data-cz': 'idf' }));
            if (cw >= 36) txt(svg, x + cw / 2, yIdf + rh / 2 + 2, pl(v, 2), { 'text-anchor': 'middle', fill: K.ink, 'data-cz': 'idf' }); }
        });
        for (let r = 0; r < 4; r++) txt(svg, X0 - 6, Y0 + r * rh + rh / 2 + 4, mob ? String(r + 1) : _F('zdanie {0}', r + 1), { 'text-anchor': 'end', class: r === w.i ? 'zw-et' : 'zw-tick', fill: r === w.i ? K.ink : K.muted });
        txt(svg, X0 - 6, yIdf + rh / 2 + 2, 'idf', { 'text-anchor': 'end', class: 'zw-et', fill: K.brassD, 'data-cz': 'idf' });
        // podobieństwo cosinusowe wybranego zdania z każdym
        txt(svg, CB.L, CB.T - 10, _F('cos ze zdaniem {0}', w.nr), { class: 'zw-et', fill: K.ink, 'data-cz': 'cos' });
        const bh = mob ? 26 : rh;
        for (let r = 0; r < 4; r++) { const v = w.cos[w.i][r], y = CB.T + r * bh, len = Math.max(1, v * (CB.R - CB.L - (mob ? 20 : 0)));
          if (mob) txt(svg, CB.L - 6, y + bh / 2 + 4, String(r + 1), { 'text-anchor': 'end', fill: r === w.i ? K.ink : K.muted });
          svg.appendChild(el('rect', { x: CB.L, y: y + 4, width: len, height: bh - 8, rx: 3, fill: r === w.i ? K.muted : (r + 1 === w.best ? K.moss : K.blue), opacity: r === w.i ? 0.4 : 0.85, 'data-cz': 'cos' }));
          txt(svg, CB.L + len + 6, y + bh / 2 + 4, pl(v, 2), { class: 'zw-et', fill: K.ink, 'data-cz': 'cos' }); }
      },
    },
  }, {
    takze: ['metoda-ml-cosine-similarity', 'sp-norm', 'pojecie-wektoryzacja'],
    zajawka: '4 krótkie zdania o sporcie i kuchni: TF × IDF (z smooth_idf), długość 1 (norm="l2") i podobieństwo cosinusowe — kliknięte słowo staje się stop word',
    lead: 'Komputer nie rozumie zdań, więc zamieniamy je na liczby: każde słowo dostaje wagę. TF-IDF daje dużą wagę słowom częstym w zdaniu, ale rzadkim w całym zbiorze. Słowo obecne prawie wszędzie mało mówi o temacie. Potem podobieństwo cosinusowe mówi, które zdania mówią o tym samym.',
    przewidz: { pytanie: 'Słowo „sobotę” jest w 3 z 4 zdań, „trening” tylko w zdaniu 4. Które z nich dostanie większą wagę w zdaniu 4?', opcje: ['sobotę', 'trening', 'tyle samo — każde jest raz'], poprawna: 1,
      ustaw: { i: 3, idf: 1, smooth: 1, stop: [] },
      wyjasnienie: '„{{s_rzadkie}}” ma wagę {{w_rzadkie|2}}, a „{{s_czeste}}” tylko {{w_czeste|2}}. Oba słowa są w zdaniu raz (TF = 1), ale idf rzadkiego słowa to {{idf_rzadkie|2}}, a częstego {{idf_czeste|2}}. Słowo obecne prawie wszędzie mało mówi o temacie zdania.' },
    obraz_tytul: 'wybierz zdanie; kliknij słowo nad tabelą, żeby je usunąć',
    obraz_opis: 'Tabela wag TF-IDF: cztery zdania w wierszach, słowa w kolumnach, pod nią wiersz idf; obok słupki podobieństwa cosinusowego wybranego zdania z każdym zdaniem',
    podpis: 'Kolor komórki = waga słowa w zdaniu (po TF-IDF i wyrównaniu długości). <b class="k-zloty">Złoty wiersz idf</b> = jak rzadkie jest słowo. Słupki = podobieństwo cosinusowe wybranego zdania z każdym; <b class="k-zielony">zielony</b> = najbardziej podobne. Kliknięte słowo trafia do <code>stop_words</code> i znika z liczenia.',
    kontrolki: [
      { param: 'i', typ: 'przelacznik', etykieta: 'porównuj zdanie', opcje: [['1', 0], ['2', 1], ['3', 2], ['4', 3]], wartosc: 0 },
      { param: 'idf', typ: 'pole', wartosc: 1, etykieta: 'use_idf=True' },
      { param: 'smooth', typ: 'pole', wartosc: 1, etykieta: 'smooth_idf=True' },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ wróć do początku' },
    ],
    liczby: [
      { et: 'najbardziej podobne do zdania {{nr}}', w: 'zdanie {{best}}', pod: 'cos = {{cos_best|2}}', cz: 'cos' },
      { et: 'najrzadsze słowo zdania {{nr}}', w: '„{{s_rzadkie}}” {{w_rzadkie|2}}', pod: 'idf {{idf_rzadkie|2}}', cz: 'idf' },
      { et: 'najczęstsze słowo zdania {{nr}}', w: '„{{s_czeste}}” {{w_czeste|2}}', pod: 'idf {{idf_czeste|2}}, w {{df_czeste}} z {{n}} zdań', cz: 'idf' },
      { et: 'słownik', w: '{{ile_slow}} słów', pod: 'usunięte (stop_words): {{ile_stop}}', cz: 'tf' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'cos_best', do: 0.001 }, kolor: 'bad', tekst: '<b>Zdanie {{nr}} nie ma już wspólnych słów z żadnym innym:</b> wszystkie podobieństwa to 0. Usunięte słowa nie liczą się wcale.' },
        { gdy: { w: 'idf', rowne: 0 }, kolor: 'mid', tekst: '<b>Bez IDF</b> każde słowo zdania waży tyle samo. Wtedy wspólne, „nudne” słowa podnoszą podobieństwo tak samo jak słowa o temacie. Teraz zdanie {{nr}} najbardziej przypomina zdanie {{best}} (cos {{cos_best|2}}).' },
        { gdy: { w: 'jedno_idf', rowne: 1 }, kolor: 'good', tekst: '<b>Zdanie {{nr}} najbardziej przypomina zdanie {{best}}</b> (cos {{cos_best|2}}). Wszystkie słowa zdania {{nr}} mają to samo idf ({{idf_czeste|2}}), więc ważą tyle samo.' },
        { kolor: 'good', tekst: '<b>Zdanie {{nr}} najbardziej przypomina zdanie {{best}}</b> (cos {{cos_best|2}}). Najwięcej waży w nim „{{s_rzadkie}}” ({{w_rzadkie|2}}), a najmniej „{{s_czeste}}” ({{w_czeste|2}}), które jest w {{df_czeste}} z {{n}} zdań.' },
      ],
      akapity: [
        '<b>TF (term frequency)</b> = ile razy słowo jest w zdaniu. Tu każde słowo pojawia się raz. TfidfVectorizer bierze małe litery i słowa z co najmniej 2 znaków, więc „w”, „z” i „i” odpadają.',
        '<b>IDF</b> = jak rzadkie jest słowo w całym zbiorze. Ze <code>smooth_idf=True</code>: idf = ln((n + 1) / (df + 1)) + 1, gdzie n = {{n}} to liczba zdań, a df = w ilu zdaniach jest słowo. {{idf_zd}} „+1” na końcu sprawia, że nawet słowo obecne wszędzie ma wagę większą od 0.',
        '<b>Długość 1.</b> Waga = TF · IDF, a potem cały wiersz dzielimy przez jego długość (<code>norm="l2"</code>). Dzięki temu długie i krótkie zdania można porównać. Suma kwadratów wag w każdym wierszu to 1.',
        '<b>Podobieństwo cosinusowe</b> = suma iloczynów wag tych samych słów, gdy wiersze mają długość 1. 1 = te same słowa w tych samych proporcjach, 0 = żadnego wspólnego słowa. Zdanie {{nr}} najbardziej przypomina zdanie {{best}}: cos = {{cos_best|2}}.',
      ],
    },
    biblioteka: {
      intro: 'To samo w scikit-learn — <code>TfidfVectorizer</code> daje macierz wag, a <code>cosine_similarity</code> podobieństwa każdego zdania z każdym:',
      kod: R`from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

zdania = [
    "{{z0}}",
    "{{z1}}",
    "{{z2}}",
    "{{z3}}",
]
stop = {{stop_py}}
wektoryzator = TfidfVectorizer(use_idf={{idf_py}}, smooth_idf={{smooth_py}},
                               stop_words=stop)  #@idf
X = wektoryzator.fit_transform(zdania)  #@tf
slowa = wektoryzator.get_feature_names_out()
wiersz = X[{{i}}].toarray()[0]  #@tf
print(" ".join(f"{s}={v:.2f}" for s, v in zip(slowa, wiersz) if v > 0))  #@tf
#> {{wagi_txt}}
podobienstwo = cosine_similarity(X)  #@cos
print(" ".join(f"{v:.2f}" for v in podobienstwo[{{i}}]))  #@cos
#> {{cos_txt}}`,
      opis: 'Domyślnie <code>norm="l2"</code>, <code>use_idf=True</code>, <code>smooth_idf=True</code>, <code>sublinear_tf=False</code>. Atrybut <code>wektoryzator.idf_</code> to wiersz idf, a <code>vocabulary_</code> to numery kolumn. Na nowych tekstach tylko <code>transform</code> — słownik i idf zostają z treningu. Polskie słowa w różnych formach („zupa”, „zupę”) to dla TF-IDF różne słowa.',
    },
    wzor: {
      intro: 'Dla słowa t w zdaniu d (n zdań w zbiorze, df(t) = w ilu zdaniach jest t):',
      tex: [R`\cz{idf}{\text{idf}(t) = \ln\frac{1 + n}{1 + \text{df}(t)} + 1} \qquad \cz{tf}{w_{t,d} = \text{tf}(t, d)\cdot \text{idf}(t)} \qquad \cz{l2}{\hat w_{t,d} = \frac{w_{t,d}}{\sqrt{\sum_s w_{s,d}^2}}}`,
        R`\cz{cos}{\cos(a, b) = \sum_t \hat w_{t,a}\, \hat w_{t,b}} \qquad \cos(\text{zdanie } {{nr}}, \text{zdanie } {{best}}) = {{cos_best|2}}`],
      legenda: [['tf', R`\text{tf}`, 'ile razy słowo jest w zdaniu'], ['df', R`\text{df}`, 'w ilu zdaniach jest słowo'], ['idf', R`\text{idf}`, 'rzadkość słowa (złoty wiersz)'],
        ['l2', R`\hat w`, 'waga po wyrównaniu długości wiersza do 1 (kolor komórki)'], ['cos', R`\cos`, 'podobieństwo dwóch zdań (słupki)'], ['zd', R`d`, 'zdanie po podziale na słowa']],
      python: R`import math
import re

zdania = [
    "{{z0}}",
    "{{z1}}",
    "{{z2}}",
    "{{z3}}",
]
stop = {{stop_lista}}
dokumenty = []
for z in zdania:
    slowa_z = re.findall(r"\b\w\w+\b", z.lower())  #@zd
    dokumenty.append([s for s in slowa_z if s not in stop])  #@zd
slowa = sorted({s for d in dokumenty for s in d})
n = len(dokumenty)
idf = {}
for s in slowa:
    df = sum(s in d for d in dokumenty)  #@df
    idf[s] = {{idf_wzor}}  #@idf
print(" ".join(f"{s}={idf[s]:.2f}" for s in slowa))  #@idf
#> {{idf_txt}}
wektory = []
for d in dokumenty:
    wagi = [d.count(s) * idf[s] for s in slowa]  #@tf
    dlugosc = math.sqrt(sum(x * x for x in wagi))  #@l2
    wektory.append([x / dlugosc for x in wagi])  #@l2
wybrany = wektory[{{i}}]
cos = [sum(x * y for x, y in zip(wybrany, inny)) for inny in wektory]  #@cos
print(" ".join(f"{c:.2f}" for c in cos))  #@cos
#> {{cospy_txt}}`,
      po: 'Bez <code>smooth_idf</code> wzór to ln(n / df) + 1. „Wygładzenie” udaje, że istnieje jeszcze jedno zdanie z każdym słowem — dzięki temu nigdy nie dzielimy przez 0. Bez <code>use_idf</code> waga to samo TF.',
    },
    wynika: {
      strefy: [
        { kolor: 'good', gdy: { w: 'cos_best', od: 0.5 }, html: '<b>Wysokie podobieństwo (powyżej 0,5):</b> zdania mają dużo wspólnych, ważnych słów. Tak działa wyszukiwarka „podobnych dokumentów” i wykrywanie duplikatów.' },
        { kolor: 'mid', gdy: { w: 'cos_best', od: 0.001, do: 0.5 }, html: '<b>Średnie podobieństwo:</b> zdania mają kilka wspólnych słów, ale każde ma też swoje. Gdy wspólne są tylko słowa ogólne (np. dni tygodnia), usuń je przez <code>stop_words</code>.' },
        { kolor: 'bad', gdy: { w: 'cos_best', do: 0.001 }, html: '<b>Zero:</b> brak wspólnych słów. TF-IDF nie zna synonimów — „piłka” i „futbol” to dla niego różne słowa. Znaczenie łapią dopiero embeddingi.' },
      ],
      praktyka: '<b>W praktyce DA/ML:</b> <code>TfidfVectorizer</code> + <code>LogisticRegression</code> albo <code>LinearSVC</code> to mocny, szybki start w klasyfikacji tekstu (kategorie opinii, tematy zgłoszeń). Parametry warte sprawdzenia: <code>ngram_range=(1, 2)</code>, <code>min_df</code>, <code>max_df</code>, <code>sublinear_tf=True</code>. Funkcja <code>cosine_similarity</code> na tych wektorach daje prostą wyszukiwarkę i rekomendacje tekstów.',
    },
    zadania: [
      { tresc: '<b>A.</b> Kliknij słowa nad tabelą tak, żeby zdanie 1 i zdanie 2 miały podobieństwo 0, a zdanie 1 dalej przypominało zdanie 4.', warunek: [{ w: 'cos01', do: 0.001 }, { w: 'cos03', od: 0.3 }], stan: 'cos(1, 2) = {{cos01|2}} · cos(1, 4) = {{cos03|2}} · usunięte: {{ile_stop}}', ok: 'Zdania 1 i 2 łączyły tylko słowa o czasie, a nie o temacie. Po ich usunięciu zostaje to, co ważne: sport w 1 i 4, kuchnia w 2.', podpowiedz: 'Które słowa są i w zdaniu 1, i w zdaniu 2?' },
      { tresc: '<b>B.</b> Wyłącz <code>use_idf</code> (bez usuwania słów). Czy podobieństwo zdań 2 i 3 wzrośnie, czy spadnie?', warunek: [{ w: 'idf', rowne: 0 }, { w: 'ile_stop', rowne: 0 }], stan: 'use_idf {{idf_py}} · cos(2, 3) = {{cos12|2}}', ok: 'Wzrosło: z IDF było ok. 0,45, teraz {{cos12|2}}. Wspólne słowa zdań 2 i 3 są w dwóch zdaniach, a ich własne słowa tylko w jednym. IDF wzmacniał te własne słowa. Bez IDF wspólne ważą tyle samo i podobieństwo rośnie.', podpowiedz: 'Wybierz zdanie 2 i patrz na słupek zdania 3.' },
      { tresc: '<b>C.</b> Zbiór ma 4 zdania, a słowo jest tylko w jednym. Ile wynosi jego idf przy <code>smooth_idf=True</code>? (3 miejsca po przecinku)', odpowiedz: 1.916, tolerancja: 0.002, wyjasnienie: 'idf = ln((4 + 1) / (1 + 1)) + 1 = ln 2,5 + 1 ≈ 0,916 + 1 = 1,916.', podpowiedz: 'ln((n + 1) / (df + 1)) + 1.' },
    ],
  });
})();
