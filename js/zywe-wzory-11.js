// ŻYWE WZORY — dział RL (18.12): równanie Bellmana V(s) = max_a [r + γ·V(s′)] liczone iteracją wartości na jeziorze 4×4
// (ta sama plansza co hasło Q-learning: FrozenLake, is_slippery=False). Silnik i format jak js/zywe-wzory-6.js: MODEL (policz + rysunki) + SPEC.
// Liczby w „Bibliotece” i „czystym Pythonie” sprawdzane w Pythonie dla siatki ustawień (_dev/narzedzia/testy/rl/a3/test_zw.py).
(function () {
  'use strict';
  const LK = window.LAB_KOLORY;
  const Z = window.ZyweWzory; if (!Z || !Z.pom) return;
  const { el, esc, pl, py, K } = Z.pom;
  const R = String.raw, M = Z.MODELE, REJ = window.ZYWE_WZORY = window.ZYWE_WZORY || {};
  // EN: napisy w rysunkach i w policz → _T (data/en/ui-zywe-wzory.js); _F = szablon z {0}, {1}…; EN = kropka itp. Po polsku bez zmian.
  const _T = Z.pom._T || (s => s), _F = (wzor, ...a) => _T(wzor).replace(/\{(\d)\}/g, (m, i) => a[+i]), EN = !!(window.JEZYK && window.JEZYK.en);
  const dodaj = (id, model, mdl, spec) => { M[model] = mdl; REJ[id] = Object.assign({ model }, spec); };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const txt = (svg, x, y, t, a = {}) => svg.appendChild(el('text', Object.assign({ x, y, class: 'zw-tick' }, a), t));

  // ════════════════════ RÓWNANIE BELLMANA — iteracja wartości na jeziorze 4×4 ════════════════════
  const BE_JEZ = 'SFFFFHFHFFFHHFFG';                       // wiersz po wierszu: S start, F lód, H przerębel, G skarb
  const BE_RUCHY = [[0, -1], [1, 0], [0, 1], [-1, 0]];      // lewo, dół, prawo, góra (jak w haśle Q-learning)
  const BE_STR = ['←', '↓', '→', '↑'];
  const BE_NAZWY = EN ? ['left', 'down', 'right', 'up'] : ['lewo', 'dół', 'prawo', 'góra'];
  const BE_KMAX = 20;
  const BE_KONIEC = BE_JEZ.split('').map(l => l === 'H' || l === 'G');
  // nastepne[pole][ruch] — ruch w ścianę zostawia robota na miejscu
  const BE_NAST = Array.from({ length: 16 }, (_, p) => BE_RUCHY.map(([dw, dk]) => {
    const w = clamp(Math.floor(p / 4) + dw, 0, 3), k = clamp(p % 4 + dk, 0, 3); return w * 4 + k; }));
  const beNagroda = (nowe, krok) => (BE_JEZ[nowe] === 'G' ? 1.0 : krok);
  // jeden przebieg: Q = r + γ·V(s′) dla każdego pola i ruchu, V = max po ruchach (pola końcowe: 0) — kolejność działań jak w NumPy
  const beQ = (V, g, krok) => BE_NAST.map(rz => rz.map(n => beNagroda(n, krok) + g * V[n]));
  const bePrzebieg = (V, g, krok) => beQ(V, g, krok).map((q, p) => (BE_KONIEC[p] ? 0.0 : Math.max(...q)));
  const argmax = a => a.indexOf(Math.max(...a));
  const f2 = v => py(v, 2), f62 = v => py(v, 2).padStart(6);

  dodaj('pojecie-rownanie-bellmana', 'bellman', {
    start: () => ({ gamma: 0.9, krok: 0, k: 20, pole: 10 }),
    akcje: { reset: st => { st.gamma = 0.9; st.krok = 0; st.k = 20; st.pole = 10; } },
    policz(st) {
      const g = +st.gamma, krok = +st.krok, k = clamp(Math.round(+st.k), 0, BE_KMAX), pole = clamp(Math.round(+st.pole), 0, 15);
      const hist = [new Array(16).fill(0)];
      for (let i = 1; i <= BE_KMAX; i++) hist.push(bePrzebieg(hist[i - 1], g, krok));
      const V = hist[k], Q = beQ(V, g, krok);
      let k_zb = -1; for (let i = 0; i < BE_KMAX; i++) if (hist[i + 1].every((v, j) => v === hist[i][j])) { k_zb = i; break; }
      // droga zachłanna od startu (np.argmax: przy remisie pierwszy ruch) — jak pętla while w kodzie
      const droga = [0]; let p = 0;
      while (!BE_KONIEC[p] && droga.length <= 16) { p = BE_NAST[p][argmax(Q[p])]; droga.push(p); }
      const wynik = BE_JEZ[p] === 'G' ? 'skarb' : BE_JEZ[p] === 'H' ? 'przerebel' : 'krazy';
      const pierwszyPowrot = droga.findIndex((x, i) => droga.indexOf(x) < i);
      const drogaRys = pierwszyPowrot > 0 ? droga.slice(0, pierwszyPowrot + 1) : droga;
      const strz = Q.map((q, i) => (BE_KONIEC[i] || Math.max(...q) === Math.min(...q) ? -1 : argmax(q)));
      const qp = Q[pole], koniecPola = BE_KONIEC[pole] ? 1 : 0, najlepszy = argmax(qp);
      const wartosci = V.filter((v, i) => !BE_KONIEC[i]);
      const zbiezne = k_zb >= 0 && k >= k_zb ? 1 : 0;
      const ruchyDoSkarbu = wynik === 'skarb' ? droga.length - 1 : 0;
      const nast = BE_NAST[pole];
      const kandydaci_txt = qp.map((q, a) => BE_NAZWY[a] + ' ' + pl(q, 2)).join(' · ');
      const w = { gamma: g, krok, k, pole, V, Q, hist, strz, droga, drogaRys, wynik, k_zb, zbiezne, koniec_pola: koniecPola,
        v_start: V[0], v_pole: V[pole], q_max: Math.max(...qp), ruch_naj: BE_NAZWY[najlepszy], ruch_naj_i: najlepszy,
        skarb: wynik === 'skarb' ? 1 : 0, przerebel: wynik === 'przerebel' ? 1 : 0, krazy: wynik === 'krazy' ? 1 : 0, ruchy: ruchyDoSkarbu,
        gamma_pot: ruchyDoSkarbu ? Math.pow(g, ruchyDoSkarbu - 1) : 0, potega: Math.max(0, ruchyDoSkarbu - 1),
        wszystkie_jedynki: wartosci.every(v => v === 1) ? 1 : 0, g0: g === 0 ? 1 : 0, kara: krok < 0 ? 1 : 0,
        v_min: Math.min(...wartosci), v_max: Math.max(...wartosci),
        k_zb_txt: k_zb >= 0 ? String(k_zb) : _T('ponad 20'), kandydaci_txt,
        droga_txt: '[' + droga.join(', ') + ']',
        // wydruki (te same w „Bibliotece” i w „czystym Pythonie”)
        v0: V.slice(0, 4).map(f62).join(' '), v1: V.slice(4, 8).map(f62).join(' '), v2: V.slice(8, 12).map(f62).join(' '), v3: V.slice(12).map(f62).join(' '),
        q_txt: qp.map(f2).join(' '), v_start_py: f2(V[0]),
        gamma_py: py(g), krok_py: py(krok) };
      // „czysty Python”: cztery kandydaty dla wybranego pola
      qp.forEach((q, a) => { w['k' + a] = BE_NAZWY[a].padEnd(5) + ' -> ' + String(nast[a]).padStart(2) + ': ' + f2(beNagroda(nast[a], krok)) + ' + ' + py(g) + ' * ' + f2(V[nast[a]]) + ' = ' + f2(q); });
      w.r_naj = beNagroda(nast[najlepszy], krok); w.vs_naj = V[nast[najlepszy]]; w.s_naj = nast[najlepszy];
      return w;
    },
    dodatek(st, w) {
      if (w.koniec_pola) return '<p class="zw-pasek-opis">' + _F('Pole {0} kończy grę (przerębel albo skarb) — jego wartość to zawsze 0. Kliknij pole z lodem.', w.pole) + '</p>';
      const nast = BE_NAST[w.pole];
      return '<div class="zw-tab-wrap"><table class="zw-tab"><tr><th>' + _T('ruch') + '</th><th>s′</th><th data-cz="r">r</th><th data-cz="gamma vs">γ·V(s′)</th><th data-cz="q">r + γ·V(s′)</th></tr>'
        + w.Q[w.pole].map((q, a) => { const naj = a === w.ruch_naj_i, b = s => (naj ? '<b>' + s + '</b>' : s);
          return '<tr><td>' + BE_STR[a] + ' ' + esc(BE_NAZWY[a]) + '</td><td>' + nast[a] + '</td><td data-cz="r">' + pl(beNagroda(nast[a], w.krok), 2) + '</td><td data-cz="gamma vs">'
            + pl(w.gamma * w.V[nast[a]], 2) + '</td><td data-cz="q">' + b(pl(q, 2)) + (naj ? ' ✓' : '') + '</td></tr>'; }).join('')
        + '</table></div><p class="zw-pasek-opis" data-cz="max">' + _F('Najlepszy ruch z pola {0}: <b>{1}</b>. Kolejny przebieg wpisze tu max = {2}.', w.pole, esc(w.ruch_naj), pl(w.q_max, 2)) + '</p>';
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560;
        const c = mob ? Math.floor((W - 24) / 4) : Math.min(92, Math.floor((W * 0.56 - 24) / 4));
        const OX = 12, OY = 26, G = 4 * c;
        const wykX = mob ? 40 : OX + G + 54, wykY = mob ? OY + G + 46 : OY + 26, wykW = mob ? W - 56 : W - wykX - 14, wykH = mob ? 150 : G - 58;
        const H = mob ? wykY + wykH + 40 : OY + G + 34;
        api.rozmiar(W, H);
        txt(svg, OX, 16, _T(mob ? 'kliknij pole: rozkład na 4 ruchy' : 'jezioro 4×4: V(s) i najlepszy ruch (kliknij pole)'));
        const mx = Math.max(1e-9, ...w.V.map(Math.abs));
        // pola: kolor = wartość (zielony > 0, czerwony < 0)
        for (let i = 0; i < 16; i++) {
          const x = OX + (i % 4) * c, y = OY + Math.floor(i / 4) * c, v = w.V[i], lit = BE_JEZ[i];
          const tlo = lit === 'H' ? LK.a('niebieski', 0.10) : lit === 'G' ? LK.a('zloty', 0.25) : v > 0 ? LK.a('zielony', 0.08 + 0.55 * v / mx) : v < 0 ? LK.a('czerwony', 0.08 + 0.45 * -v / mx) : K.paper;
          svg.appendChild(el('rect', { x, y, width: c, height: c, fill: tlo, stroke: K.line, 'stroke-width': 1.5, 'data-cz': BE_KONIEC[i] ? '' : 'V' }));
          if (lit === 'H') {
            svg.appendChild(el('ellipse', { cx: x + c / 2, cy: y + c / 2, rx: c * 0.32, ry: c * 0.2, fill: LK.a('niebieski', 0.55) }));
            txt(svg, x + c / 2, y + c - 6, _T('przerębel'), { 'text-anchor': 'middle', fill: K.blue });
          } else if (lit === 'G') {
            svg.appendChild(el('text', { x: x + c / 2, y: y + c / 2 + 10, 'text-anchor': 'middle', 'font-size': Math.round(c * 0.42), fill: K.brassD }, '★'));
            txt(svg, x + c / 2, y + c - 6, _T('skarb +1'), { 'text-anchor': 'middle', fill: K.brassD });
          } else {
            svg.appendChild(el('text', { x: x + c / 2, y: y + c / 2 + 6, 'text-anchor': 'middle', class: 'zw-et', fill: K.ink, 'data-cz': 'V' }, pl(v, 2)));
            if (w.strz[i] >= 0) txt(svg, x + c / 2, y + c / 2 - c * 0.18, BE_STR[w.strz[i]], { 'text-anchor': 'middle', fill: K.moss, 'font-size': Math.round(c * 0.24), 'data-cz': 'max' });
            if (i !== w.pole || c < 70) {   // wybrane pole: w rogach stoją kandydaci
              if (lit === 'S') txt(svg, x + 4, y + 13, _T('start'), { fill: K.muted });
              txt(svg, x + c - 4, y + c - 5, String(i), { 'text-anchor': 'end', fill: K.muted, 'font-size': 10 });
            }
          }
        }
        // droga zachłanna od startu (złota linia)
        if (w.drogaRys.length > 1) {
          const sr = i => [OX + (i % 4) * c + c / 2, OY + Math.floor(i / 4) * c + c / 2];
          const d = w.drogaRys.map((i, n) => (n ? 'L' : 'M') + sr(i).map(v => v.toFixed(1)).join(' ')).join('');
          svg.appendChild(el('path', { d, fill: 'none', stroke: K.brass, 'stroke-width': 4, opacity: 0.55, 'stroke-linejoin': 'round', 'stroke-dasharray': w.skarb ? '' : '7 5' }));
        }
        // wybrane pole: złota ramka + cztery kandydaty r + γ·V(s′) przy krawędziach
        const px = OX + (w.pole % 4) * c, pyy = OY + Math.floor(w.pole / 4) * c;
        svg.appendChild(el('rect', { x: px + 2, y: pyy + 2, width: c - 4, height: c - 4, fill: 'none', stroke: K.brassD, 'stroke-width': 3.5, 'data-cz': 'q max' }));
        if (!w.koniec_pola) {
          const pos = [[px + 6, pyy + c / 2 - 10, 'start'], [px + c / 2, pyy + c - 7, 'middle'], [px + c - 6, pyy + c / 2 - 10, 'end'], [px + c / 2, pyy + 16, 'middle']];   // lewo / prawo nad liczbą V, żeby na nią nie wchodziły
          if (c >= 70) w.Q[w.pole].forEach((q, a) => txt(svg, pos[a][0], pos[a][1], pl(q, 2), { 'text-anchor': pos[a][2], fill: a === w.ruch_naj_i ? K.brassD : K.muted, 'font-weight': a === w.ruch_naj_i ? 700 : 400, 'font-size': 10.5, 'data-cz': 'q' }));
        }
        // klik / strzałki: wybór pola
        const kl = el('g', { class: 'zw-ciagnij', tabindex: 0, role: 'button', 'data-fokus': 'be-pole', 'aria-label': _F('wybrane pole {0}; strzałki zmieniają pole', w.pole) });
        kl.appendChild(el('rect', { x: OX, y: OY, width: G, height: G, fill: 'transparent' }));
        api.przeciagaj(kl, (X, Y) => { const kx = Math.floor((X - OX) / c), wy = Math.floor((Y - OY) / c); if (kx >= 0 && kx < 4 && wy >= 0 && wy < 4) st.pole = wy * 4 + kx; });
        api.strzalki(kl, (dx, dy) => { const kx = clamp(st.pole % 4 + dx, 0, 3), wy = clamp(Math.floor(st.pole / 4) - dy, 0, 3); st.pole = wy * 4 + kx; }, true);
        svg.appendChild(kl);
        // wykres: V(start) po kolejnych przebiegach
        const hs = w.hist.map(h => h[0]), lo = Math.min(0, ...hs), hi = Math.max(0.1, ...hs), sx = i => wykX + i / BE_KMAX * wykW, sy = v => wykY + wykH - (v - lo) / (hi - lo) * wykH;
        txt(svg, wykX - (mob ? 30 : 40), wykY - 12, _T(mob ? 'V(start) po przebiegach' : 'wartość startu V(start) po kolejnych przebiegach'));
        svg.appendChild(el('line', { x1: wykX, x2: wykX + wykW, y1: sy(0), y2: sy(0), stroke: K.muted }));
        svg.appendChild(el('line', { x1: wykX, x2: wykX, y1: wykY, y2: wykY + wykH, stroke: K.muted }));
        [lo, hi].forEach(v => txt(svg, wykX - 5, sy(v) + 4, pl(v, 2), { 'text-anchor': 'end' }));
        for (let i = 0; i <= BE_KMAX; i += 5) txt(svg, sx(i), wykY + wykH + 16, String(i), { 'text-anchor': 'middle' });
        txt(svg, wykX + wykW, wykY + wykH + 30, _T('przebiegi'), { 'text-anchor': 'end' });
        if (w.k_zb >= 0) svg.appendChild(el('line', { x1: sx(w.k_zb), x2: sx(w.k_zb), y1: wykY, y2: wykY + wykH, stroke: K.moss, 'stroke-dasharray': '4 4', 'data-cz': 'iter' }));
        svg.appendChild(el('path', { d: hs.map((v, i) => (i ? 'L' : 'M') + sx(i).toFixed(1) + ' ' + sy(v).toFixed(1)).join(''), fill: 'none', stroke: K.blue, 'stroke-width': 2, 'data-cz': 'iter' }));
        hs.forEach((v, i) => svg.appendChild(el('circle', { cx: sx(i), cy: sy(v), r: i === w.k ? 6 : 2.5, fill: i === w.k ? K.brass : K.blue, 'data-cz': 'iter' })));
        const prawo = w.k > BE_KMAX * 0.6;
        txt(svg, sx(w.k) + (prawo ? -8 : 8), Math.max(wykY + 12, sy(hs[w.k]) - 10), _F('przebieg {0}: {1}', w.k, pl(hs[w.k], 2)), { 'text-anchor': prawo ? 'end' : 'start', class: 'zw-et', fill: K.brassD, stroke: K.paper, 'stroke-width': 4, 'paint-order': 'stroke' });
      },
    },
  }, {
    takze: ['metoda-ml-rl-q-learning', 'pojecie-funkcja-wartosci', 'pojecie-dyskonto'],
    zajawka: 'jezioro 4×4: wartość pola V(s) = max po ruchach [nagroda + γ·V(następnego pola)], liczona przebieg po przebiegu (iteracja wartości)',
    lead: 'Robot stoi na zamarzniętym jeziorze. W rogu jest skarb, po drodze przeręble. Ile jest warte każde pole? Tyle, ile robot zbierze, jeśli stąd zagra najlepiej. Równanie Bellmana liczy to od końca: pole obok skarbu jest warte prawie tyle co skarb, pole dalej — trochę mniej. Wystarczy patrzeć jeden ruch naprzód.',
    przewidz: { pytanie: 'Ustawiasz γ = 0 (liczy się tylko nagroda za ten jeden ruch). Ile wyniesie wartość startu?', opcje: ['0', '0,59', '1'], poprawna: 0,
      ustaw: { gamma: 0, krok: 0, k: 20 },
      wyjasnienie: 'Start ma {{v_start|2}}. Przy γ = 0 wartość dostaje tylko pole tuż obok skarbu (pole 14: 1,00). Reszta widzi tylko nagrodę za jeden ruch, a ta wynosi 0 — robot nie wie, dokąd iść.' },
    obraz_tytul: 'zmień γ i karę za krok, kliknij pole',
    obraz_opis: 'Jezioro 4 na 4 pola: w każdym polu jego wartość i strzałka najlepszego ruchu, złota droga od startu do skarbu; obok wykres wartości startu po kolejnych przebiegach',
    podpis: 'Liczba w polu = jego wartość V(s); im bardziej <b class="k-zielony">zielone</b>, tym więcej warte, <b class="k-czerwony">czerwone</b> = ujemne. Strzałka = najlepszy ruch. <b>Złota droga</b> = robot bez losowania od startu (przerywana, gdy nie dochodzi do skarbu). Złota ramka = wybrane pole, przy krawędziach cztery kandydaty r + γ·V(s′). Obok: <b class="k-niebieski">wartość startu</b> po kolejnych przebiegach.',
    kontrolki: [
      { param: 'gamma', typ: 'suwak', min: 0, max: 1, krok: 0.05, wartosc: 0.9, etykieta: 'γ (dyskonto)', jednostka: '' },
      { param: 'krok', typ: 'suwak', wartosci: [0, -0.01, -0.04, -0.1, -0.2, -0.3, -0.5, -1], wartosc: 0, etykieta: 'nagroda za krok', jednostka: '' },
      { param: 'k', typ: 'suwak', min: 0, max: 20, krok: 1, wartosc: 20, etykieta: 'przebiegi', jednostka: '' },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ wróć do początku' },
    ],
    liczby: [
      { et: 'V(start)', w: '{{v_start|2}}', pod: 'po {{k}} przebiegach; liczby stoją od przebiegu {{k_zb_txt}}', cz: 'iter' },
      { et: 'pole {{pole}}: V = max', w: '{{q_max|2}}', pod: 'najlepszy ruch: {{ruch_naj}}', cz: 'max' },
      { et: 'najlepszy ruch rozpisany', w: '{{r_naj|2}} + {{gamma}} · {{vs_naj|2}}', pod: 'r + γ·V(s′), s′ = pole {{s_naj}}', cz: 'q' },
      { et: 'robot bez losowania', w: '{{droga_txt}}', pod: 'pola od startu', cz: 'max' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'zbiezne', rowne: 0 }, kolor: 'mid', tekst: '<b>To jeszcze nie koniec.</b> Po {{k}} przebiegach wartość skarbu nie doszła do wszystkich pól. Liczby przestają się zmieniać dopiero po {{k_zb_txt}} przebiegach.' },
        { gdy: { w: 'g0', rowne: 1 }, kolor: 'bad', tekst: '<b>γ = 0: robot widzi tylko jeden ruch naprzód.</b> Wartość ma jedynie pole obok skarbu. Na reszcie wszystkie ruchy są równe, więc robot stoi przy ścianie.' },
        { gdy: { w: 'przerebel', rowne: 1 }, kolor: 'bad', tekst: '<b>Kara {{krok}} za krok jest za duża.</b> Długa droga do skarbu kosztuje więcej, niż daje skarb. Robot woli szybko skończyć grę w przeręblu — robi dokładnie to, za co płacisz.' },
        { gdy: { w: 'wszystkie_jedynki', rowne: 1 }, kolor: 'mid', tekst: '<b>Każde pole ma 1.</b> Przy γ = 1 i bez kary za krok skarb za 2 i za 200 ruchów jest wart tyle samo. Robot się nie spieszy — może nawet stać w miejscu.' },
        { gdy: { w: 'skarb', rowne: 1 }, kolor: 'good', tekst: '<b>Robot dochodzi do skarbu w {{ruchy}} ruchach.</b> Wartość startu {{v_start|2}} to nagroda za skarb pomniejszona przez γ na każdym kroku drogi (i przez karę za krok).' },
        { kolor: 'mid', tekst: '<b>Robot bez losowania nie dochodzi do skarbu.</b> Na jakimś polu kilka ruchów ma tę samą wartość, a pierwszy z nich prowadzi w ścianę.' },
      ],
      akapity: [
        '<b>Sens.</b> Wartość pola V(s) mówi, ile nagrody zbierze robot, jeśli zacznie tu i dalej zagra najlepiej. Tu start ma {{v_start|2}}, a pole {{pole}} ma {{v_pole|2}}.',
        '<b>Jeden ruch naprzód.</b> Dla każdego ruchu liczysz: nagroda teraz plus γ razy wartość pola, na które trafisz. Wartość pola to najlepszy z czterech wyników. Pole {{pole}}: {{kandydaci_txt}}.',
        '<b>Iteracja wartości.</b> Na starcie wszystkie pola mają 0. Każdy przebieg liczy wszystkie pola od nowa z liczb poprzedniego przebiegu. Wartość skarbu cofa się o jedno pole na przebieg — tu liczby stoją po {{k_zb_txt}} przebiegach.',
        '<b>Pokrętła.</b> γ = {{gamma}} mówi, ile znaczy nagroda, która przyjdzie później. Nagroda za krok ({{krok}}) dolicza się do każdego ruchu: ujemna pogania robota, ale za duża psuje cel.',
      ],
    },
    biblioteka: {
      tytul: 'NumPy',
      intro: 'Cała plansza naraz w NumPy: tabela przejść <code>nastepne</code> (pole × ruch), tabela nagród i jeden wiersz na przebieg — <code>Q = nagrody + gamma * V[nastepne]</code>, potem maksimum po ruchach:',
      kod: R`import numpy as np

jezioro = "SFFFFHFHFFFHHFFG"   # 4×4 wiersz po wierszu: S start, H przerębel, G skarb
ruchy = [(0, -1), (1, 0), (0, 1), (-1, 0)]   # lewo, dół, prawo, góra
gamma, krok = {{gamma_py}}, {{krok_py}}  #@gamma r

nastepne = np.zeros((16, 4), dtype=int)
nagrody = np.zeros((16, 4))
for pole in range(16):
    wiersz, kolumna = divmod(pole, 4)
    for ruch, (dw, dk) in enumerate(ruchy):
        nowy_wiersz = min(max(wiersz + dw, 0), 3)
        nowa_kolumna = min(max(kolumna + dk, 0), 3)
        nastepne[pole, ruch] = nowy_wiersz * 4 + nowa_kolumna  #@vs
        nagrody[pole, ruch] = 1.0 if jezioro[nastepne[pole, ruch]] == "G" else krok  #@r
koniec = np.array([litera in "HG" for litera in jezioro])

V = np.zeros(16)
for przebieg in range({{k}}):  #@iter
    Q = nagrody + gamma * V[nastepne]  #@q gamma vs r
    V = np.where(koniec, 0.0, Q.max(axis=1))  #@max V
for rzad in V.reshape(4, 4):  #@V
    print(" ".join(f"{v:6.2f}" for v in rzad))  #@V
#> {{v0}}
#> {{v1}}
#> {{v2}}
#> {{v3}}
Q = nagrody + gamma * V[nastepne]  #@q
print(f"Q[{{pole}}] =", " ".join(f"{q:.2f}" for q in Q[{{pole}}]))  #@q
#> Q[{{pole}}] = {{q_txt}}
pole, droga = 0, [0]
while not koniec[pole] and len(droga) <= 16:  #@max
    pole = int(nastepne[pole, Q[pole].argmax()])  #@max
    droga.append(pole)
print("droga:", droga)  #@max
#> droga: {{droga_txt}}`,
      opis: '<code>V[nastepne]</code> to sprytne indeksowanie: tablica 16 × 4 z wartościami pól, na które prowadzi każdy ruch. <code>Q.max(axis=1)</code> wybiera najlepszy ruch w każdym wierszu, a <code>np.where(koniec, 0.0, …)</code> zeruje przerębla i skarb. W bibliotece Gymnasium ta sama plansza ma tabelę przejść w <code>env.unwrapped.P</code>.',
    },
    wzor: {
      intro: 'Wartość pola to najlepszy z ruchów: nagroda teraz plus γ razy wartość pola, na które trafisz. Iteracja wartości powtarza to dla wszystkich pól, aż liczby przestaną się zmieniać:',
      tex: [R`\cz{V}{V(s)} = \cz{max}{\max_{a}}\Big[\, \cz{r}{r(s,a)} + \cz{gamma}{\gamma}\cdot \cz{vs}{V(s')} \,\Big]`,
        R`\cz{V}{V_{k+1}(s)} = \cz{max}{\max_a}\big[\cz{r}{r} + \cz{gamma}{\gamma}\cdot \cz{vs}{V_k(s')}\big], \qquad \cz{q}{Q({{pole}}, \text{ {{ruch_naj}} })} = {{r_naj|2}} + {{gamma}}\cdot {{vs_naj|2}} = {{q_max|2}}`],
      legenda: [['V', R`V(s)`, 'wartość pola: ile nagrody zbierzesz stąd, grając najlepiej'], ['max', R`\max_a`, 'najlepszy z czterech ruchów (strzałka na rysunku)'],
        ['r', R`r(s,a)`, 'nagroda za ruch: 1 za wejście na skarb, inaczej nagroda za krok'], ['gamma', R`\gamma`, 'dyskonto: ile znaczy nagroda o jeden ruch później'],
        ['vs', R`V(s')`, 'wartość pola, na które trafisz (przerębel i skarb: 0 — gra się kończy)'], ['q', R`Q(s,a)`, 'wynik jednego ruchu: r + γ·V(s′) — to samo, co liczy Q-learning'],
        ['iter', R`V_k`, 'wartości po k przebiegach (na starcie same zera)']],
      python: R`jezioro = "SFFFFHFHFFFHHFFG"
gamma, krok = {{gamma_py}}, {{krok_py}}  #@gamma r


def przejdz(pole, ruch):
    dw, dk = [(0, -1), (1, 0), (0, 1), (-1, 0)][ruch]
    nowy_wiersz = min(max(pole // 4 + dw, 0), 3)
    nowa_kolumna = min(max(pole % 4 + dk, 0), 3)
    nowe = nowy_wiersz * 4 + nowa_kolumna  #@vs
    nagroda = 1.0 if jezioro[nowe] == "G" else krok  #@r
    return nowe, nagroda


V = [0.0] * 16
for przebieg in range({{k}}):  #@iter
    stare = V[:]
    for pole in range(16):
        if jezioro[pole] in "HG":
            continue
        kandydaci = []
        for ruch in range(4):
            nowe, nagroda = przejdz(pole, ruch)
            kandydaci.append(nagroda + gamma * stare[nowe])  #@q r gamma vs
        V[pole] = max(kandydaci)  #@max V
pole = {{pole}}
for ruch, nazwa in enumerate(["lewo", "dół", "prawo", "góra"]):
    nowe, nagroda = przejdz(pole, ruch)
    wynik = nagroda + gamma * V[nowe]  #@q
    print(f"{nazwa:5} -> {nowe:2}: {nagroda:.2f} + {gamma} * {V[nowe]:.2f} = {wynik:.2f}")  #@q
#> {{k0}}
#> {{k1}}
#> {{k2}}
#> {{k3}}
print(f"V(start) = {V[0]:.2f}")  #@V
#> V(start) = {{v_start_py}}`,
      po: 'Gdy liczby przestają się zmieniać, lewa i prawa strona równania są równe — to jest „rozwiązanie” równania Bellmana. Q-learning robi to samo bez znajomości planszy: zamiast liczyć wszystkie ruchy naraz, poprawia jedną liczbę po każdym prawdziwym ruchu robota.',
    },
    wynika: {
      strefy: [
        { kolor: 'bad', gdy: { w: 'gamma', do: 0.5 }, html: '<b>Małe γ (poniżej 0,5):</b> robot jest „krótkowzroczny”. Nagroda za 5 ruchów jest warta mniej niż 0,06 nagrody teraz, więc odległy skarb prawie nic nie znaczy.' },
        { kolor: 'good', gdy: { w: 'gamma', od: 0.5, do: 0.995 }, html: '<b>γ od 0,5 do 0,99 (najczęściej 0,9–0,99):</b> typowe ustawienie. Liczy się cała droga, a krótsza droga i tak wygrywa, bo każdy krok zmniejsza nagrodę o γ.' },
        { kolor: 'mid', gdy: { w: 'gamma', od: 0.995 }, html: '<b>γ = 1:</b> nagroda za 200 ruchów jest warta tyle co teraz. Działa tylko, gdy gra na pewno się kończy, a pośpiech wymusza kara za krok.' },
      ],
      praktyka: '<b>W praktyce RL:</b> iteracja wartości wymaga znajomości planszy (dokąd prowadzi każdy ruch i jaka jest nagroda). Gdy jej nie znasz, ten sam wzór liczy się z prób: Q-learning i SARSA poprawiają tabelę po każdym ruchu, a DQN zastępuje tabelę siecią neuronową. Wszystkie mają w środku ten sam cel: r + γ·V(s′).',
    },
    zadania: [
      { tresc: '<b>A.</b> Przy γ = 0,9 znajdź najmocniejszą karę za krok, przy której robot jeszcze idzie do skarbu (a nie do przerębla).', warunek: [{ w: 'gamma', rowne: 0.9 }, { w: 'zbiezne', rowne: 1 }, { w: 'skarb', rowne: 1 }, { w: 'krok', rowne: -0.2 }],
        stan: 'γ {{gamma}} · kara {{krok}} · {{droga_txt}}', ok: 'Przy karze −0,2 robot jeszcze idzie do skarbu (start {{v_start|2}}). Przy −0,3 woli przerębel: 6 kroków kosztuje więcej, niż daje skarb za γ⁵.', podpowiedz: 'Zmniejszaj nagrodę za krok od 0 w dół i patrz na złotą drogę.' },
      { tresc: '<b>B.</b> Ustaw γ i nagrodę za krok tak, żeby każde pole z lodem miało wartość dokładnie 1.', warunek: [{ w: 'wszystkie_jedynki', rowne: 1 }],
        stan: 'najmniejsza wartość {{v_min|2}}, największa {{v_max|2}}', ok: 'γ = 1 i nagroda za krok 0: skarb jest wart 1 niezależnie od odległości. Strzałki nie pokazują już drogi — każda jest tak samo dobra.', podpowiedz: 'Ani dyskonto, ani kara nie mogą zmniejszać nagrody.' },
      { tresc: '<b>C.</b> γ = 0,5, nagroda za krok 0. Pole obok skarbu ma wartość 1. Start jest 6 ruchów od skarbu. Ile wynosi V(start)?', odpowiedz: 0.03125, tolerancja: 0.0005,
        wyjasnienie: 'Każdy ruch dalej od skarbu mnoży wartość przez γ: 1 → 0,5 → 0,25 → … Start jest 5 ruchów dalej niż pole obok skarbu, więc V = 0,5⁵ = 0,03125.', podpowiedz: 'Licz od pola obok skarbu: każde pole dalej to razy γ.' },
    ],
  });
})();
