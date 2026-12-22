// ŻYWE WZORY — partia 2, agent A1 (17.12): skośność i kurtoza, rozkład Poissona, twierdzenie Bayesa, moc testu (błędy I i II rodzaju).
// Ten sam silnik (js/zywe-wzory.js) i format co js/zywe-wzory-6.js: MODEL (policz + rysunki) + SPEC (teksty, kod, wzór).
// Liczby w „Bibliotece” i „czystym Pythonie” sprawdzane w Pythonie dla siatki ustawień (_dev/narzedzia/testy/zywe-p2-a1/).
(function () {
  'use strict';
  const LK = window.LAB_KOLORY;
  const Z = window.ZyweWzory; if (!Z || !Z.pom) return;
  const { el, pl, py, K, pysum } = Z.pom;
  const R = String.raw, M = Z.MODELE, REJ = window.ZYWE_WZORY = window.ZYWE_WZORY || {};
  // EN: napisy w rysunkach i w policz → _T (data/en/ui-zywe-wzory.js); _F = szablon z {0}, {1}…; po polsku bez zmian.
  const _T = Z.pom._T || (s => s), _F = (wzor, ...a) => _T(wzor).replace(/\{(\d)\}/g, (m, i) => a[+i]);
  const dodaj = (id, model, mdl, spec) => { M[model] = mdl; REJ[id] = Object.assign({ model }, spec); };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lista = a => '[' + a.join(', ') + ']';
  const txt = (svg, x, y, t, a = {}) => svg.appendChild(el('text', Object.assign({ x, y, class: 'zw-tick' }, a), t));
  const obw = { stroke: K.paper, 'stroke-width': 4, 'paint-order': 'stroke' };   // obwódka napisu na rysunku
  // rozkład normalny: Φ przez erfc (szereg dla małych x, ułamek łańcuchowy dla ogonów) — jak w js/zywe-wzory-2.js
  function erfc(x) {
    if (x < 0) return 2 - erfc(-x);
    if (x < 2.5) { let s = x, t = x, n = 0; const x2 = x * x; while (Math.abs(t) > 1e-17 * Math.abs(s) && n < 200) { n++; t *= x2 / (n + 0.5); s += t; } return 1 - 2 / Math.sqrt(Math.PI) * Math.exp(-x2) * s; }
    let f = x; for (let k = 120; k >= 1; k--) f = x + (k / 2) / f; return Math.exp(-x * x) / Math.sqrt(Math.PI) / f;
  }
  const Phi = z => 0.5 * erfc(-z / Math.SQRT2);
  const npdf = x => Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
  const nppf = q => { let lo = -40, hi = 40; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (Phi(m) < q) lo = m; else hi = m; } return (lo + hi) / 2; };

  // ════════════════════ 7. SKOŚNOŚĆ I KURTOZA — 10 dni dojazdu, w tym jeden z korkiem (dane jak w haśle stats.skew) ════════════════════
  const SK_X = [5, 5.5, 6, 6, 6.5, 7, 7, 7.5, 8, 30];
  dodaj('metoda-st-skew', 'skosnosc', {
    start: () => ({ x: SK_X.slice(), bias: 'True' }),
    akcje: { reset: st => { st.x = SK_X.slice(); }, bez_korka: st => { st.x = SK_X.slice(); st.x[9] = 8.5; } },
    policz(st) {
      const x = st.x.slice(), n = x.length, bias = String(st.bias) === 'True', s = x.slice().sort((a, b) => a - b);
      const sr = pysum(x) / n, odch = x.map(v => v - sr);
      const m2 = pysum(odch.map(d => d ** 2)) / n, m3 = pysum(odch.map(d => d ** 3)) / n, m4 = pysum(odch.map(d => d ** 4)) / n;
      const g1 = m3 / m2 ** 1.5, g2 = m4 / m2 ** 2 - 3;
      const G1 = g1 * Math.sqrt(n * (n - 1)) / (n - 2), G2 = ((n + 1) * g2 + 6) * (n - 1) / ((n - 2) * (n - 3));
      const skos = bias ? g1 : G1, kurt = bias ? g2 : G2, sd = Math.sqrt(m2), med = (s[4] + s[5]) / 2;
      const skos_r = Math.abs(+skos.toFixed(2));   // strefa jak na ekranie (2 miejsca), bez sprzeczności na granicy
      const zs = s.map(v => (v - sr) / sd), z3 = zs.map(z => z ** 3), z4 = zs.map(z => z ** 4);
      const abs3 = z3.map(Math.abs), sumAbs = pysum(abs3), iMax = abs3.indexOf(Math.max(...abs3));
      const i4 = z4.indexOf(Math.max(...z4)), sum4 = pysum(z4);
      return { x, s, n, bias: bias ? 'True' : 'False', sr, med, m2, m3, m4, sd, g1, g2, G1, G2, skos, kurt, zs, z3, z4,
        skos_abs: Math.abs(skos), roznica: sr - med, roznica_abs: Math.abs(sr - med),
        strefa: skos_r < 0.5 ? 'sym' : (skos_r < 1 ? 'umiark' : 'silna'), prawo: skos > 0 ? 1 : 0,
        ogony: kurt > 1 ? 'grube' : (kurt < -1 ? 'cienkie' : 'dzwon'),
        max_x: s[iMax], max_z: zs[iMax], max_z3: z3[iMax], udzial_proc: sumAbs ? abs3[iMax] / sumAbs * 100 : 0,
        max4_x: s[i4], udzial4_proc: sum4 ? z4[i4] / sum4 * 100 : 0, sr_z4: sum4 / n,
        granica: (n - 2) / Math.sqrt(n - 1), domyslne: x.join() === SK_X.join() ? 1 : 0, hi: s[n - 1], lo: s[0],
        x_txt: lista(x.map(v => py(v))) };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560, H1 = 104, HB = 126, H = H1 + 2 * HB + 22; api.rozmiar(W, H);
        const L = mob ? 30 : 46, Rr = W - 14, hi = clamp(Math.ceil(w.hi / 10) * 10, 40, 60);
        // ── oś minut z kropkami (przeciągane w lewo / w prawo), średnia i mediana
        const sx = v => L + v / hi * (Rr - L), ix = X => (X - L) / (Rr - L) * hi, OY = 80;
        txt(svg, L, 14, _T(mob ? 'dojazd do pracy (min) →' : 'dojazd do pracy w 10 dni (min) — przeciągnij kropkę'));
        svg.appendChild(el('line', { x1: L, x2: Rr, y1: OY, y2: OY, stroke: K.muted }));
        for (let v = 0; v <= hi; v += 10) txt(svg, sx(v), OY + 15, v, { 'text-anchor': 'middle' });
        const xs = sx(w.sr), xm = sx(w.med), srPrawo = w.sr >= w.med;
        svg.appendChild(el('line', { x1: xs, x2: xs, y1: 30, y2: OY, stroke: LK.czerwony, 'stroke-width': 2.5, 'data-cz': 'sr' }));
        svg.appendChild(el('line', { x1: xm, x2: xm, y1: 30, y2: OY, stroke: LK.zielony, 'stroke-width': 2.5, 'stroke-dasharray': '5 3', 'data-cz': 'med' }));
        // napis obok kreski (od strony ogona), ale zawsze w ramce rysunku (szerokość szacowana: ok. 7,9 px na znak)
        const obok = (x, y, t, wPrawo, kolor, cz) => { const wT = t.length * 7.9;
          txt(svg, wPrawo ? Math.min(x + 5, Rr - wT) : Math.max(x - 5, 2 + wT), y, t, Object.assign({ class: 'zw-et', fill: kolor, 'text-anchor': wPrawo ? 'start' : 'end', 'data-cz': cz }, obw)); };
        obok(xs, 30, _F('średnia {0}', pl(w.sr, 2)), srPrawo, LK.czerwony, 'sr');
        obok(xm, 44, _F('mediana {0}', pl(w.med, 2)), !srPrawo, LK.zielony, 'med');
        const zaj = {};
        w.x.forEach((v, k) => { const key = Math.round(sx(v) / 7), nn = zaj[key] = (zaj[key] || 0) + 1, cy = OY - 9 - (nn - 1) * 11;
          const gr = el('g', { class: 'zw-ciagnij', tabindex: 0, role: 'button', 'data-fokus': 'sk' + k, 'aria-label': _F('dzień {0}: {1} min (strzałki w lewo / w prawo)', k + 1, pl(v)) });
          gr.appendChild(el('circle', { cx: sx(v), cy, r: 6.5, fill: v > w.sr ? LK.pomaranczowy : K.blue, stroke: K.paper, 'stroke-width': 1.5, 'data-cz': 'x' }));
          const ust = nv => { st.x = st.x.slice(); st.x[k] = clamp(Math.round(nv * 2) / 2, 0, 60); };
          api.przeciagaj(gr, X => ust(ix(X)));
          api.strzalki(gr, d => ust(st.x[k] + d * 0.5));
          svg.appendChild(gr); });
        // ── dwa wykresy wkładów: z³ (skośność) i z⁴ (kurtoza), dni posortowane
        const cw = (Rr - L) / w.n, bw = Math.max(6, cw * 0.62), cx = k => L + (k + 0.5) * cw;
        const panel = (top, wart, cz, tytul, skala, zero, opis) => {
          const T0 = top + 22, B0 = top + HB - 24, mx = Math.max(skala, ...wart.map(Math.abs));
          const y0 = zero === 'srodek' ? (T0 + B0) / 2 : B0, sy = v => y0 - v / mx * (zero === 'srodek' ? (B0 - T0) / 2 : B0 - T0);
          txt(svg, L, top + 10, tytul, { 'data-cz': cz });
          svg.appendChild(el('line', { x1: L, x2: Rr, y1: y0, y2: y0, stroke: K.muted }));
          wart.forEach((v, k) => svg.appendChild(el('rect', { x: cx(k) - bw / 2, y: Math.min(sy(v), y0), width: bw, height: Math.max(0.8, Math.abs(sy(v) - y0)),
            fill: v >= 0 ? LK.pomaranczowy : K.blue, opacity: 0.85, 'data-cz': cz })));
          if (!mob || w.n <= 10) w.s.forEach((v, k) => txt(svg, cx(k), B0 + 13, pl(v), { 'text-anchor': 'middle', 'font-size': mob ? 9 : 10 }));
          txt(svg, Rr, top + 10, opis, { 'text-anchor': 'end', class: 'zw-et', fill: K.ink, 'data-cz': cz });
          return sy;
        };
        panel(H1 + 8, w.z3, 'z3', _T(mob ? 'z³ każdego dnia' : 'wkład dnia do skośności: z³ (z = odległość od średniej w σ)'), 1, 'srodek',
          _F('średnia z³ = {0}', pl(w.g1, 2)));
        const sy4 = panel(H1 + 8 + HB, w.z4, 'z4', _T(mob ? 'z⁴ każdego dnia' : 'wkład dnia do kurtozy: z⁴ (przerywana kreska 3 = dzwon)'), 3.5, 'dol',
          _F('średnia z⁴ − 3 = {0}', pl(w.g2, 2)));
        const y3 = sy4(3);
        svg.appendChild(el('line', { x1: L, x2: Rr, y1: y3, y2: y3, stroke: K.ink, 'stroke-dasharray': '4 4', opacity: 0.6, 'data-cz': 'z4' }));
        txt(svg, L - 4, y3 + 4, '3', { 'text-anchor': 'end', fill: K.ink, 'data-cz': 'z4' });   // jak podziałka: poziom dzwonu
      },
    },
  }, {
    takze: ['metoda-st-kurtosis', 'pojecie-skosnosc-kurtoza'],
    zajawka: '10 dni dojazdu i jeden korek: skośność = średnia z³ (w którą stronę ogon), kurtoza = średnia z⁴ − 3 (jak grube ogony)',
    lead: 'Dziewięć zwykłych dni jedziesz do pracy 5–8 minut, a raz stoisz w korku 30 minut. Średnia i odchylenie nie powiedzą, że problemem jest jeden długi ogon po prawej stronie. Mówi to skośność. Kurtoza mówi, jak często zdarzają się takie skrajne dni.',
    przewidz: { pytanie: 'Dzień z korkiem trwał 60 min zamiast 30. Co stanie się ze skośnością (teraz ok. 2,6)?', opcje: ['wzrośnie mniej więcej dwa razy', 'prawie się nie zmieni', 'spadnie do zera'], poprawna: 1,
      ustaw: { x: [5, 5.5, 6, 6, 6.5, 7, 7, 7.5, 8, 60], bias: 'True' },
      wyjasnienie: 'Skośność to teraz {{skos|2}}, czyli prawie tyle samo. Przy 10 liczbach jeden odstający dzień daje najwyżej (n − 2)/√(n − 1) = {{granica|2}}. Za to średnia skoczyła do {{sr|2}} min, a mediana stoi na {{med|2}}.' },
    obraz_tytul: 'przeciągnij kropki dni; przełącz bias=',
    obraz_opis: 'U góry czasy dojazdu z 10 dni na osi minut ze średnią i medianą; niżej dwa wykresy słupkowe: wkład każdego dnia do skośności (z do potęgi 3) i do kurtozy (z do potęgi 4)',
    podpis: 'U góry: kropka = jeden dzień. <b class="k-czerwony">Czerwona kreska</b> = średnia, <b class="k-zielony">zielona przerywana</b> = mediana. Niżej te same dni po kolei od najkrótszego. Słupek = wkład dnia: z mówi, o ile odchyleń standardowych dzień leży od średniej. <b class="k-pomaranczowy">Pomarańczowe</b> są nad średnią, <b class="k-niebieski">niebieskie</b> pod nią.',
    kontrolki: [
      { param: 'bias', typ: 'przelacznik', etykieta: 'bias=', opcje: [['True (scipy, domyślnie)', 'True'], ['False (jak pandas)', 'False']], wartosc: 'True' },
      { typ: 'przycisk', akcja: 'bez_korka', etykieta: 'korek → zwykły dzień 8,5 min' },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ wróć do początku' },
    ],
    liczby: [
      { et: 'skośność (bias={{bias}})', w: '{{skos|2}}', pod: 'pandas .skew(): {{G1|2}}', cz: 'skos' },
      { et: 'kurtoza (bias={{bias}})', w: '{{kurt|2}}', pod: 'pandas .kurt(): {{G2|2}}', cz: 'kurt' },
      { et: 'średnia i mediana', w: '{{sr|2}} i {{med|2}}', pod: 'różnica {{roznica|2}} min', cz: 'sr' },
      { et: 'największy wkład', w: '{{max_x}} min', pod: 'z = {{max_z|2}}, {{udzial_proc|0}}% sumy |z³|', cz: 'z3' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'strefa', rowne: 'sym' }, kolor: 'good', tekst: '<b>Prawie symetrycznie:</b> skośność {{skos|2}}, czyli |S| &lt; 0,5. Żaden ogon nie przeważa. Średnia ({{sr|2}}) i mediana ({{med|2}}) są wtedy zwykle blisko siebie.' },
        { gdy: [{ w: 'strefa', rowne: 'silna' }, { w: 'prawo', rowne: 1 }], kolor: 'bad', tekst: '<b>Silny ogon w prawo:</b> skośność {{skos|2}}, czyli S ≥ 1. Kilka bardzo długich dni odstaje od reszty. Średnia ({{sr|2}} min) mocno na nie reaguje, a mediana ({{med|2}}) prawie wcale. „Typowy dzień” lepiej opisuje mediana.' },
        { gdy: { w: 'strefa', rowne: 'silna' }, kolor: 'bad', tekst: '<b>Silny ogon w lewo:</b> skośność {{skos|2}}, czyli S ≤ −1. Kilka bardzo krótkich dni odstaje od reszty. Średnia ({{sr|2}} min) mocno na nie reaguje, a mediana ({{med|2}}) prawie wcale.' },
        { kolor: 'mid', tekst: '<b>Umiarkowana skośność:</b> {{skos|2}}, czyli |S| między 0,5 a 1. Ogon już widać — obok średniej ({{sr|2}}) podawaj też medianę ({{med|2}}).' },
      ],
      akapity: [
        '<b>Skośność.</b> Każdy dzień zamieniasz na z: o ile odchyleń standardowych leży od średniej. Potem podnosisz z do sześcianu i bierzesz średnią. Sześcian zachowuje znak, więc ogon w prawo daje plus, a w lewo minus. Teraz wychodzi {{g1|2}}.',
        '<b>Kto ciągnie wynik?</b> Największy słupek ma dzień {{max_x}} min: z = {{max_z|2}}, a z³ = {{max_z3|2}}. To {{udzial_proc|0}}% sumy wszystkich |z³|. Sześcian bardzo powiększa dalekie punkty, a bliskie prawie zeruje.',
        '<b>Kurtoza.</b> To samo, ale z czwartą potęgą: średnia z⁴ = {{sr_z4|2}}. Dla rozkładu normalnego (dzwonu) wynosi ona 3, dlatego scipy odejmuje 3. Wynik powyżej 0 znaczy: skrajne dni zdarzają się częściej niż w dzwonie. Wynik poniżej 0 znaczy: dane są płaskie, bez skrajności. Tu wychodzi {{g2|2}}.',
        '<b>bias=True czy False?</b> Biblioteka scipy domyślnie liczy wzór „na surowo” (bias=True): {{g1|2}} i {{g2|2}}. Biblioteka pandas poprawia wynik na małą próbę: {{G1|2}} i {{G2|2}}. Przy 10 liczbach różnica jest spora, przy tysiącach — znika.',
      ],
    },
    biblioteka: {
      intro: 'W scipy — <code>stats.skew</code> i <code>stats.kurtosis</code>, w pandas — <code>.skew()</code> i <code>.kurt()</code>:',
      kod: R`import numpy as np
import pandas as pd
from scipy import stats

czasy = np.array({{x_txt}})  #@x
skosnosc = stats.skew(czasy, bias={{bias}})  #@skos
kurtoza = stats.kurtosis(czasy, bias={{bias}})  #@kurt
print(f"skośność {skosnosc:.4f}, kurtoza {kurtoza:.4f}")  #@skos kurt
#> skośność {{skos|4}}, kurtoza {{kurt|4}}
seria = pd.Series(czasy)
print(f"pandas: {seria.skew():.4f}, {seria.kurt():.4f}")  #@skos kurt
#> pandas: {{G1|4}}, {{G2|4}}
print(f"średnia {czasy.mean():.2f}, mediana {np.median(czasy):.2f}")  #@sr med
#> średnia {{sr|2}}, mediana {{med|2}}`,
      opis: 'Kurtoza w scipy jest „nadwyżkowa”: dzwon = 0 (<code>fisher=True</code>). Z <code>fisher=False</code> dzwon = 3 — tak liczą niektóre podręczniki. Biblioteka pandas zawsze liczy z poprawką na małą próbę, czyli jak <code>bias=False</code>. Czy dane są dzwonem, sprawdza też test <code>stats.jarque_bera</code>, zbudowany właśnie ze skośności i kurtozy.',
    },
    wzor: {
      intro: 'Najpierw z = odległość od średniej w odchyleniach standardowych, potem średnia z³ i z⁴ (wersja bias=True):',
      tex: [R`\cz{z3}{S} = \frac{1}{n}\sum \cz{x}{z_i}^3 = \frac{ \cz{m3}{m_3} }{ \cz{m2}{m_2}^{3/2} } = {{g1|4}}, \qquad z_i = \frac{x_i - \cz{sr}{\bar{x}}}{\sigma}`,
        R`\cz{z4}{K} = \frac{1}{n}\sum z_i^4 - 3 = \frac{ \cz{m4}{m_4} }{ \cz{m2}{m_2}^{2} } - 3 = {{g2|4}}, \qquad m_r = \frac{1}{n}\sum (x_i - \bar{x})^r`],
      legenda: [['x', R`x_i`, 'czas jednego dnia (kropka)'], ['sr', R`\bar{x}`, 'średnia (czerwona kreska)'], ['m2', R`m_2`, 'średni kwadrat odchylenia = wariancja σ²'],
        ['m3', R`m_3`, 'średni sześcian odchylenia (ze znakiem)'], ['m4', R`m_4`, 'średnia czwarta potęga odchylenia'], ['z3', 'S', 'skośność = średnia wysokość słupków z³'],
        ['z4', 'K', 'kurtoza = średnia słupków z⁴ minus 3'], ['med', R`\tilde{x}`, 'mediana (zielona przerywana)']],
      python: R`czasy = {{x_txt}}  #@x
n = len(czasy)
srednia = sum(czasy) / n  #@sr
odchylenia = [x - srednia for x in czasy]
m2 = sum(d ** 2 for d in odchylenia) / n  #@m2
m3 = sum(d ** 3 for d in odchylenia) / n  #@m3
m4 = sum(d ** 4 for d in odchylenia) / n  #@m4
skosnosc = m3 / m2 ** 1.5  #@z3
kurtoza = m4 / m2 ** 2 - 3  #@z4
print(f"S = {skosnosc:.4f}, K = {kurtoza:.4f}")  #@z3 z4
#> S = {{g1|4}}, K = {{g2|4}}`,
      po: 'Tak liczy scipy z <code>bias=True</code>. Wersja z poprawką (<code>bias=False</code>, pandas) mnoży S przez √(n(n − 1))/(n − 2). Dla K wzór poprawki jest dłuższy, ale idea ta sama: przy małym n surowy wzór zaniża wynik.',
    },
    wynika: {
      strefy: [
        { kolor: 'good', gdy: { w: 'strefa', rowne: 'sym' }, html: '<b>|S| &lt; 0,5:</b> prawie symetrycznie. Średnia i mediana mówią to samo, metody zakładające dzwon (test t, regresja liniowa) zwykle działają.' },
        { kolor: 'mid', gdy: { w: 'strefa', rowne: 'umiark' }, html: '<b>0,5 ≤ |S| &lt; 1:</b> umiarkowany ogon. Podawaj medianę obok średniej i obejrzyj histogram.' },
        { kolor: 'bad', gdy: { w: 'strefa', rowne: 'silna' }, html: '<b>|S| ≥ 1:</b> silny ogon (ceny, zarobki, czasy). Raportuj medianę, rozważ <code>np.log1p(x)</code> przed regresją, a do porównań grup — test Manna-Whitneya.' },
      ],
      praktyka: '<b>W praktyce DA/ML:</b> <code>df.skew()</code> na wszystkich kolumnach pokazuje, które cechy mają długi ogon. Takie cechy często logarytmuje się (<code>np.log1p</code>) albo przekształca <code>PowerTransformer</code> przed modelem liniowym. Duża kurtoza zwrotów albo czasów to ostrzeżenie: skrajne wartości zdarzają się częściej, niż przewiduje dzwon. Przy małej próbie obie miary mocno skaczą, więc zawsze patrz też na histogram.',
    },
    zadania: [
      { tresc: '<b>A.</b> Przeciągnij kropki tak, żeby skośność była mniejsza niż −1 (długi ogon w LEWO).', warunek: { w: 'skos', do: -1 }, stan: 'skośność {{skos|2}} · średnia {{sr|2}} · mediana {{med|2}}', ok: 'Wystarczy jeden bardzo krótki dzień: przesuń korek na lewą stronę, blisko 0 min. Średnia spada wtedy zwykle poniżej mediany.', podpowiedz: 'Ogon w lewo robi jeden dzień dużo krótszy od reszty.' },
      { tresc: '<b>B.</b> Ułóż dane symetrycznie (|skośność| &lt; 0,2), ale z grubymi ogonami: kurtoza powyżej 1.', warunek: [{ w: 'skos_abs', do: 0.2 }, { w: 'kurt', od: 1 }], stan: 'skośność {{skos|2}} · kurtoza {{kurt|2}}', ok: 'Dwa skrajne dni po obu stronach (np. 0 i 13 min) znoszą się w z³, ale w z⁴ oba dają duże plusy.', podpowiedz: 'Daj jeden skrajny dzień z lewej i jeden tak samo daleko z prawej strony środka.' },
      { tresc: '<b>C.</b> Pięć dni zamieniono na z: −0,5, −0,5, −0,5, −0,5 i 2. Ile wynosi skośność (średnia z³)?', odpowiedz: 1.5, tolerancja: 0.001, wyjasnienie: 'z³: cztery razy −0,125 i raz 8. Suma = 7,5, a średnia = 7,5 / 5 = 1,5. Jeden daleki dzień przeważa cztery bliskie.', podpowiedz: 'Podnieś każde z do sześcianu, dodaj i podziel przez 5.' },
    ],
  });

  // ════════════════════ 8. ROZKŁAD POISSONA — klienci w sklepie, średnio 3 na godzinę (dane jak w pojęciu „Rozkład Poissona”) ════════════════════
  const silnia = k => { let f = 1; for (let i = 2; i <= k; i++) f *= i; return f; };
  const poisPmf = (k, mu) => mu ** k * Math.exp(-mu) / silnia(k);
  dodaj('metoda-27-rozklady-zmiennych-dyskretnych-2', 'poisson', {
    start: () => ({ mu: 3, k: 3, tryb: 'pmf' }),
    policz(st) {
      const mu = +st.mu, k = +st.k, tryb = String(st.tryb), kmax = Math.max(12, k + 2, Math.ceil(mu + 4 * Math.sqrt(mu)));
      const f = Array.from({ length: kmax + 1 }, (_, i) => poisPmf(i, mu)), doK = pysum(f.slice(0, k + 1));
      const P = tryb === 'pmf' ? f[k] : (tryb === 'cdf' ? doK : 1 - doK);
      const idx = f.map((_, i) => i).filter(i => tryb === 'pmf' ? i === k : (tryb === 'cdf' ? i <= k : i > k));
      const P_r = +P.toFixed(3);   // próg jak na ekranie (3 miejsca)
      const moda = Math.floor(mu), calk = mu === Math.floor(mu) ? 1 : 0;
      return { mu, k, tryb, kmax, f, idx, P, P_r, pmf_k: f[k], cdf_k: doK, sf_k: 1 - doK, p0: f[0], sd: Math.sqrt(mu), moda, moda2: moda - 1, calk,
        k1: k + 1, na100: Math.round(P * 100), P_proc: P * 100, mu8: mu * 8,
        zapis: tryb === 'pmf' ? 'P(X = ' + k + ')' : (tryb === 'cdf' ? 'P(X ≤ ' + k + ')' : 'P(X > ' + k + ')'),
        scipy: tryb === 'pmf' ? 'stats.poisson.pmf(' + k + ', mu)' : (tryb === 'cdf' ? 'stats.poisson.cdf(' + k + ', mu)' : 'stats.poisson.sf(' + k + ', mu)'),
        py_suma: (tryb === 'sf' ? '1 - ' : '') + (tryb === 'pmf' ? 'pmf(' + k + ')' : 'sum(pmf(i) for i in range(' + (k + 1) + '))') };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560, H = 330; api.rozmiar(W, H);
        const L = mob ? 40 : 50, Rr = W - 14, T = 48, B = H - 52, fm = Math.max(...w.f) * 1.15;
        const sx = v => L + (v + 0.7) / (w.kmax + 1.4) * (Rr - L), ix = X => (X - L) / (Rr - L) * (w.kmax + 1.4) - 0.7, sy = v => B - v / fm * (B - T);
        const krok = fm > 0.3 ? 0.1 : (fm > 0.12 ? 0.05 : 0.02);
        for (let v = krok; v < fm; v += krok) { svg.appendChild(el('line', { x1: L, x2: Rr, y1: sy(v), y2: sy(v), stroke: K.line, 'stroke-width': 0.6 })); txt(svg, L - 6, sy(v) + 4, pl(v, 2), { 'text-anchor': 'end' }); }
        svg.appendChild(el('line', { x1: L, x2: Rr, y1: B, y2: B, stroke: K.muted }));
        const co = mob ? (w.kmax > 14 ? 4 : 2) : (w.kmax > 16 ? 2 : 1);
        for (let i = 0; i <= w.kmax; i += co) txt(svg, sx(i), B + 30, i, { 'text-anchor': 'middle' });
        txt(svg, Rr, B + 46, _T('k = ilu klientów w godzinie'), { 'text-anchor': 'end' });
        txt(svg, L, 14, _T(mob ? 'szansa na dokładnie k' : 'słupek = szansa, że w godzinie przyjdzie dokładnie k klientów'));
        const bw = Math.max(2, (sx(1) - sx(0)) * 0.78);
        w.f.forEach((v, i) => { const on = w.idx.includes(i);
          svg.appendChild(el('rect', { x: sx(i) - bw / 2, y: sy(v), width: bw, height: Math.max(0, B - sy(v)), fill: on ? K.brass : K.blue, opacity: on ? 0.95 : 0.45, 'data-cz': on ? 'P pmf' : 'pmf' })); });
        // średnia = mu, rozrzut ±√mu
        const yM = T - 8;
        svg.appendChild(el('line', { x1: sx(w.mu), x2: sx(w.mu), y1: yM, y2: B, stroke: K.ink, 'stroke-width': 1.5, 'stroke-dasharray': '5 4', 'data-cz': 'mu' }));
        svg.appendChild(el('line', { x1: sx(Math.max(-0.5, w.mu - w.sd)), x2: sx(w.mu + w.sd), y1: yM, y2: yM, stroke: LK.fioletowy, 'stroke-width': 2.5, 'data-cz': 'sd' }));
        // napis nad odcinkiem, środkiem nad mu, ale zawsze w ramce rysunku (szerokość szacowana: ok. 7,9 px na znak)
        const etM = mob ? _F('±√mu = {0}', pl(w.sd, 2)) : _F('średnia {0}, ±√mu = {1}', pl(w.mu), pl(w.sd, 2)), wM = etM.length * 7.9;
        txt(svg, clamp(sx(w.mu) - wM / 2, L, Rr - wM), yM - 7, etM, Object.assign({ class: 'zw-et', fill: LK.fioletowy, 'data-cz': 'mu sd' }, obw));
        // trójkąt k pod osią (przeciągany)
        const g = el('g', { tabindex: 0, role: 'slider', class: 'zw-ciagnij', 'data-fokus': 'k', 'aria-label': 'k = ' + w.k, 'aria-valuenow': w.k });
        g.appendChild(el('polygon', { points: sx(w.k) + ',' + (B + 2) + ' ' + (sx(w.k) - 8) + ',' + (B + 16) + ' ' + (sx(w.k) + 8) + ',' + (B + 16), fill: K.brassD, 'data-cz': 'k' }));
        api.przeciagaj(g, X => { st.k = clamp(Math.round(ix(X)), 0, 20); }); api.strzalki(g, d => { st.k = clamp(w.k + d, 0, 20); }); svg.appendChild(g);
        txt(svg, Rr - 4, T + 12, w.zapis + ' = ' + pl(w.P, 4), Object.assign({ 'text-anchor': 'end', class: 'zw-et', fill: K.brassD, 'data-cz': 'P' }, obw));
      },
    },
  }, {
    takze: ['pojecie-rozklad-poissona'],
    zajawka: 'ilu klientów przyjdzie w godzinie, gdy średnio jest ich mu: słupki P(X = k) = mu^k · e^(−mu) / k!, sumy cdf i sf',
    lead: 'Do sklepu przychodzi średnio 3 klientów na godzinę. Klienci przychodzą niezależnie od siebie, raz więcej, raz mniej. Ile osób przyjdzie w najbliższej godzinie? Rozkład Poissona podaje szansę dla każdej liczby: 0, 1, 2, … Rozkład potrzebuje tylko jednej liczby: średniej mu.',
    przewidz: { pytanie: 'Średnio 3 klientów na godzinę. Jaka jest szansa, że w danej godzinie przyjdzie DOKŁADNIE 3?', opcje: ['ok. 22%', 'ok. 50%', 'prawie 100% — przecież średnio 3'], poprawna: 0, ustaw: { mu: 3, k: 3, tryb: 'pmf' },
      wyjasnienie: 'P(X = 3) = {{pmf_k|4}}, czyli ok. {{na100}}%. To najwyższy słupek (razem z k = 2), ale i tak w ponad 3 godzinach na 4 przyjdzie inna liczba klientów.' },
    obraz_tytul: 'zmień mu, przesuwaj k (trójkąt pod osią), wybierz pytanie',
    obraz_opis: 'Słupki prawdopodobieństw rozkładu Poissona od 0 do kilkunastu klientów, z zaznaczonymi wybranymi słupkami, średnią i rozrzutem',
    podpis: '<b>Słupek nad k</b> = szansa, że w godzinie przyjdzie dokładnie k klientów. <b class="k-zloty-ciemny">Złote słupki</b> = wybrane pytanie; ich suma to wynik w prawym górnym rogu. Przerywana kreska = średnia mu, <b class="k-fioletowy">fioletowy odcinek</b> = typowy rozrzut ±√mu.',
    kontrolki: [
      { param: 'mu', typ: 'suwak', min: 0.5, max: 10, krok: 0.5, wartosc: 3, etykieta: 'średnio na godzinę mu' },
      { param: 'k', typ: 'suwak', min: 0, max: 20, krok: 1, wartosc: 3, etykieta: 'k klientów' },
      { param: 'tryb', typ: 'przelacznik', etykieta: 'licz:', opcje: [['P(X = k) — pmf', 'pmf'], ['P(X ≤ k) — cdf', 'cdf'], ['P(X > k) — sf', 'sf']], wartosc: 'pmf' },
    ],
    liczby: [
      { et: '{{zapis}}', w: '{{P|4}}', pod: 'ok. {{P_proc|1}}% godzin', cz: 'P' },
      { et: 'P(X = {{k}})', w: '{{pmf_k|4}}', pod: 'jeden słupek', cz: 'pmf' },
      { et: 'P(X = 0)', w: '{{p0|4}}', pod: 'godzina bez klientów = e^(−mu)', cz: 'pmf' },
      { et: 'średnia = wariancja', w: '{{mu}}', pod: 'odchylenie √mu = {{sd|2}}', cz: 'mu' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'P_r', od: 0.95 }, kolor: 'good', tekst: '<b>{{zapis}} = {{P|3}} — prawie pewne.</b> Tak będzie w ok. {{na100}} godzinach na 100.' },
        { gdy: { w: 'P_r', do: 0.05 }, kolor: 'bad', tekst: '<b>{{zapis}} = {{P|4}} — rzadkość.</b> Tak będzie w mniej niż 5 godzinach na 100. Jeśli w danych zdarza się to częściej, mu jest inne albo klienci przychodzą grupami.' },
        { kolor: 'mid', tekst: '<b>{{zapis}} = {{P|3}}</b> — mniej więcej w {{na100}} godzinach na 100.' },
      ],
      akapity: [
        '<b>Sens.</b> Liczysz, ile zdarzeń wpadnie w stałe okno czasu: tu klientów w godzinie. Zdarzenia są niezależne, a średnie tempo stałe: mu = {{mu}} na godzinę. Wynik to 0, 1, 2, … bez górnej granicy.',
        '<b>Skąd słupek?</b> P(X = k) = mu^k · e^(−mu) / k!. Dla k = {{k}}: {{mu}}^{{k}} · e^(−{{mu}}) / {{k}}! = {{pmf_k|4}}. Godzina bez klientów to po prostu e^(−mu) = {{p0|4}}.',
        '<b>„Najwyżej” i „więcej niż”.</b> P(X ≤ k) to suma słupków od 0 do k — w scipy <code>cdf(k)</code>. P(X &gt; k) to reszta: 1 − cdf(k), w scipy <code>sf(k)</code>. Uwaga: „co najmniej {{k1}}” to też <code>sf({{k}})</code>, nie <code>sf({{k1}})</code>.',
        '<b>Podpis Poissona:</b> średnia = wariancja = mu, więc typowy rozrzut to √mu = {{sd|2}}. Okno musi być stałe: {{mu}} na godzinę to {{mu8}} na 8-godzinną zmianę.',
      ],
    },
    biblioteka: {
      intro: 'W scipy cały rozkład siedzi w <code>stats.poisson</code> (parametr nazywa się <code>mu</code>):',
      kod: R`from scipy import stats

mu = {{mu|py}}  #@mu
print(f"P(X = {{k}}) = {stats.poisson.pmf({{k}}, mu):.4f}")  #@pmf
#> P(X = {{k}}) = {{pmf_k|4}}
print(f"{{zapis}} = {{{scipy}}:.4f}")  #@P
#> {{zapis}} = {{P|4}}
srednia = stats.poisson.mean(mu)  #@mu
wariancja = stats.poisson.var(mu)  #@sd
print(f"średnia {srednia:.2f}, wariancja {wariancja:.2f}")  #@mu sd
#> średnia {{mu|2}}, wariancja {{mu|2}}`,
      opis: 'Trzy funkcje: <code>pmf(k)</code> — dokładnie k, <code>cdf(k)</code> — najwyżej k, <code>sf(k)</code> — więcej niż k. Losowanie: <code>np.random.default_rng(0).poisson(3, size=1000)</code> — 1000 symulowanych godzin. Czas MIĘDZY klientami ma rozkład wykładniczy: <code>stats.expon(scale=1/mu)</code>.',
    },
    wzor: {
      intro: 'Jeden wzór na słupek; sumy słupków dają cdf i sf:',
      tex: [R`\cz{pmf}{P(X = k)} = \frac{ \cz{mu}{\mu}^k \, e^{-\mu} }{k!}, \qquad \cz{P}{P(X \le k)} = \sum_{i=0}^{k} P(X = i), \qquad \cz{sd}{\operatorname{Var} X} = \mu`,
        R`P(X = {{k}}) = \frac{ {{mu}}^{ {{k}} } \cdot e^{-{{mu}} } }{ {{k}}! } = {{pmf_k|4}}`],
      legenda: [['mu', R`\mu`, 'średnia liczba klientów w godzinie (przerywana)'], ['k', 'k', 'liczba klientów, o którą pytasz (trójkąt)'], ['pmf', R`P(X=k)`, 'jeden słupek'],
        ['P', R`\sum`, 'suma złotych słupków'], ['sd', R`\sqrt{\mu}`, 'typowy rozrzut (fioletowy odcinek)']],
      python: R`import math

mu = {{mu|py}}  #@mu
def pmf(k):  #@pmf
    return mu ** k * math.exp(-mu) / math.factorial(k)
wynik = {{py_suma}}  #@P
print(f"P(X = {{k}}) = {pmf({{k}}):.4f}, {{zapis}} = {wynik:.4f}")  #@pmf P
#> P(X = {{k}}) = {{pmf_k|4}}, {{zapis}} = {{P|4}}`,
      po: 'P(X &gt; k) liczysz jako 1 − suma od 0 do k, bo słupków w prawo jest nieskończenie wiele. Przy rzadkim zdarzeniu w wielu próbach (n prób, mała szansa p) Poisson z mu = n·p daje prawie to samo co rozkład dwumianowy.',
    },
    wynika: {
      strefy: [
        { kolor: 'good', gdy: { w: 'P_r', od: 0.95 }, html: '<b>P ≥ 0,95:</b> prawie pewne. Z P(X ≤ k) tak planuje się zapas: „obsada na k klientów wystarczy w 95% godzin”.' },
        { kolor: 'mid', gdy: [{ w: 'P_r', od: 0.05 }, { w: 'P_r', do: 0.95 }], html: '<b>P od 0,05 do 0,95:</b> zwykła niepewność — podawaj szansę, nie pewnik.' },
        { kolor: 'bad', gdy: { w: 'P_r', do: 0.05 }, html: '<b>P &lt; 0,05:</b> rzadkie. Jeśli zdarza się często, sprawdź model: czy mu nie zmienia się w ciągu dnia i czy wariancja w danych nie jest dużo większa od średniej.' },
      ],
      praktyka: '<b>W praktyce DA/ML:</b> liczby zdarzeń w oknie czasu (zamówienia na godzinę, awarie na miesiąc, zgłoszenia na dzień) opisuje Poisson. Szybki test: porównaj średnią z wariancją w danych — iloraz bliski 1 pasuje. Do przewidywania liczby zdarzeń z cech służy regresja Poissona, np. <code>sm.GLM(y, X, family=sm.families.Poisson())</code> w statsmodels.',
    },
    zadania: [
      { tresc: '<b>A.</b> Przy mu = 3 znajdź NAJMNIEJSZE k, przy którym P(X ≤ k) ≥ 0,95. Tylu klientów obsłużysz bez kolejki w 95% godzin.', warunek: [{ w: 'mu', rowne: 3 }, { w: 'tryb', rowne: 'cdf' }, { w: 'P', od: 0.95 }, { w: 'k', do: 7 }], stan: 'mu = {{mu}} · {{zapis}} = {{P|4}}', ok: 'k = 6: P(X ≤ 5) = 0,916 to za mało, a P(X ≤ 6) = 0,966 już wystarcza.', podpowiedz: 'Ustaw „P(X ≤ k)” i przesuwaj trójkąt od 3 w prawo.' },
      { tresc: '<b>B.</b> Znajdź NAJMNIEJSZE mu, przy którym szansa na godzinę bez klientów spadnie poniżej 1%.', warunek: [{ w: 'k', rowne: 0 }, { w: 'tryb', rowne: 'pmf' }, { w: 'P', do: 0.01 }, { w: 'mu', do: 5.5 }], stan: 'mu = {{mu}} · P(X = 0) = {{p0|4}}', ok: 'mu = 5: e⁻⁵ = 0,0067. Przy mu = 4,5 jest jeszcze 0,0111.', podpowiedz: 'Ustaw k = 0 i „P(X = k)”, potem zwiększaj mu.' },
      { tresc: '<b>C.</b> Na infolinię dzwoni średnio 2 osoby na godzinę. Jaka jest szansa, że przez godzinę nie zadzwoni nikt? (do 4 miejsc)', odpowiedz: 0.1353, tolerancja: 0.001, wyjasnienie: 'P(X = 0) = e⁻² = 0,1353, czyli ok. 13,5% godzin.', podpowiedz: 'Dla k = 0 wzór skraca się do e^(−mu).' },
    ],
  });

  // ════════════════════ 9. TWIERDZENIE BAYESA — test na chorobę (dane jak w pojęciu „Twierdzenie Bayesa”) ════════════════════
  dodaj('pojecie-bayes', 'bayes', {
    start: () => ({ prior: 1, czul: 90, fp: 5 }),
    akcje: { reset: st => { st.prior = 1; st.czul = 90; st.fp = 5; } },
    policz(st) {
      const prior = +st.prior, czul = +st.czul, fp = +st.fp, p = prior / 100, s = czul / 100, f = fp / 100;
      const plus = s * p + f * (1 - p), post = s * p / plus;
      const plus2 = s * post + f * (1 - post), post2 = s * post / plus2;
      // numpy: prior = [p, 1 - p], licznik = prior · wiarygodność, posterior = licznik / suma (2 razy)
      const a0 = p * s, a1 = (1 - p) * f, sa = a0 + a1, q0 = a0 / sa, q1 = a1 / sa, b0 = q0 * s, b1 = q1 * f, sb = b0 + b1;
      const neg = (1 - s) * p / ((1 - s) * p + (1 - f) * (1 - p));
      const post_r = +post.toFixed(3);   // próg jak na ekranie (3 miejsca)
      const r1 = v => +v.toFixed(1);   // osoby na 1000: najwyżej 1 miejsce po przecinku, bez zbędnego „,0”
      const tp = 1000 * p * s, fpn = 1000 * (1 - p) * f, chorzy = 1000 * p;
      return { prior, czul, fp, p, s, f, plus, post, post_r, plus2, post2, np_post: q0, np_post2: b0 / sb, neg, post_proc: post * 100, post2_proc: post2 * 100,
        tp: r1(tp), fpn: r1(fpn), chorzy: r1(chorzy), zdrowi: r1(1000 - chorzy), fn: r1(chorzy - tp), pos: r1(tp + fpn), na_jednego: tp ? fpn / tp : 0, neg_proc: neg * 100,
        wiecej_zdrowych: fpn > tp ? 1 : 0, domyslne: prior === 1 && czul === 90 && fp === 5 ? 1 : 0, krotnosc: post / p };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560, L = 12, Rr = W - 14;
        // ── 1000 osób: kratki w kolumnach (najpierw chorzy z +, potem chorzy z −, zdrowi z +, reszta)
        const kol = 50, rz = 20, gw = mob ? Rr - L : Math.min(430, (Rr - L) * 0.58), c = gw / kol, G0 = 30;
        const nTP = Math.round(w.tp), nCh = Math.round(w.chorzy), nFP = Math.round(w.fpn);
        txt(svg, L, 14, _T(mob ? '1000 osób, kratka = 1 osoba' : '1000 badanych osób: jedna kratka = jedna osoba'));
        for (let i = 0; i < 1000; i++) {
          const x = L + Math.floor(i / rz) * c, y = G0 + (i % rz) * c;
          const typ = i < nTP ? 'tp' : (i < nCh ? 'fn' : (i < nCh + nFP ? 'fpos' : 'tn'));
          const kolor = { tp: LK.czerwony, fn: LK.czerwony, fpos: LK.pomaranczowy, tn: K.line }[typ];
          svg.appendChild(el('rect', { x: x + 0.5, y: y + 0.5, width: Math.max(1, c - 1), height: Math.max(1, c - 1), fill: kolor, opacity: typ === 'fn' ? 0.35 : (typ === 'tn' ? 0.55 : 0.95),
            'data-cz': { tp: 'licznik plus', fn: 'czul', fpos: 'fp plus', tn: 'prior' }[typ] }));
        }
        const GB = G0 + rz * c;
        txt(svg, L, GB + 16, _F('chorzy: {0} (z dodatnim wynikiem {1})', pl(w.chorzy), pl(w.tp)), { fill: LK.czerwony, 'data-cz': 'licznik' });
        txt(svg, L, GB + 31, _F('zdrowi z dodatnim wynikiem: {0}', pl(w.fpn)), { fill: LK.pomaranczowy, 'data-cz': 'fp' });
        // ── paski: przed testem → po 1. dodatnim → po 2. dodatnim (udział chorych)
        const P0 = mob ? GB + 66 : G0, X0 = mob ? L : L + gw + 26, PW = Rr - X0, ph = 22, odst = mob ? 50 : 62;
        const pasek = (y, udzial, tytul, cz, wartosc) => {
          txt(svg, X0, y - 6, tytul, { fill: K.ink, 'data-cz': cz });
          txt(svg, X0 + PW, y - 6, wartosc, { 'text-anchor': 'end', class: 'zw-et', fill: LK.czerwony, 'data-cz': cz });
          svg.appendChild(el('rect', { x: X0, y, width: PW, height: ph, fill: LK.pomaranczowy, opacity: 0.35, 'data-cz': cz }));
          svg.appendChild(el('rect', { x: X0, y, width: Math.max(1.5, PW * udzial), height: ph, fill: LK.czerwony, opacity: 0.9, 'data-cz': cz }));
        };
        txt(svg, X0, mob ? P0 - 10 : 14, _T('ilu chorych jest w grupie:'), { fill: K.ink });
        pasek(P0 + 18, w.p, _T('przed testem'), 'prior', pl(w.prior, 1) + '%');
        pasek(P0 + 18 + odst, w.post, _T('po 1. dodatnim teście'), 'post', pl(w.post_proc, 1) + '%');
        pasek(P0 + 18 + 2 * odst, w.post2, _T('po 2. dodatnim teście'), 'post2', pl(w.post2_proc, 1) + '%');
        const Hn = mob ? P0 + 18 + 2 * odst + ph + 14 : Math.max(GB + 40, P0 + 18 + 2 * odst + ph + 14);
        api.rozmiar(W, Hn);
      },
    },
  }, {
    takze: ['pojecie-prevalence'],
    zajawka: 'test wykrywa 90% chorych, a choruje 1 na 100: po dodatnim wyniku szansa choroby to tylko ok. 15% — 1000 osób w kratkach',
    lead: 'Test na rzadką chorobę wykrywa 90% chorych i myli się tylko u 5% zdrowych. Wynik wyszedł dodatni. Czy to znaczy „90% szans, że jestem chory”? Nie. Twierdzenie Bayesa łączy dokładność testu z tym, jak rzadka jest choroba.',
    przewidz: { pytanie: 'Choruje 1 osoba na 100. Test wykrywa 90% chorych i daje fałszywy alarm u 5% zdrowych. Wynik dodatni — jaka jest szansa, że osoba jest chora?', opcje: ['ok. 90%', 'ok. 50%', 'ok. 15%'], poprawna: 2,
      ustaw: { prior: 1, czul: 90, fp: 5 },
      wyjasnienie: 'Tylko {{post_proc|1}}%. Na 1000 osób chorych jest {{chorzy}}, a test złapie {{tp}} z nich. Ale zdrowych jest {{zdrowi}} i 5% z nich, czyli {{fpn}}, też dostanie „+”. Fałszywych alarmów jest więcej niż chorych!' },
    obraz_tytul: 'zmieniaj częstość choroby i jakość testu',
    obraz_opis: '1000 kratek, po jednej na osobę: chorzy z dodatnim i ujemnym wynikiem, zdrowi z fałszywym alarmem i reszta zdrowych; obok trzy paski z udziałem chorych przed testem, po jednym i po dwóch dodatnich testach',
    podpis: '<b class="k-czerwony">Czerwone kratki</b> = chorzy z dodatnim wynikiem, blade czerwone = chorzy, których test przegapił. <b class="k-pomaranczowy">Pomarańczowe</b> = zdrowi z fałszywym alarmem. Szare = zdrowi z wynikiem ujemnym. Paski: jaka część grupy jest naprawdę chora — przed testem, po jednym i po dwóch dodatnich wynikach.',
    kontrolki: [
      { param: 'prior', typ: 'suwak', min: 0.5, max: 30, krok: 0.5, wartosc: 1, etykieta: 'ilu choruje P(chory)', jednostka: '%' },
      { param: 'czul', typ: 'suwak', min: 50, max: 100, krok: 1, wartosc: 90, etykieta: 'czułość P(+ | chory)', jednostka: '%' },
      { param: 'fp', typ: 'suwak', min: 0, max: 20, krok: 0.5, wartosc: 5, etykieta: 'fałszywe alarmy P(+ | zdrowy)', jednostka: '%' },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ wróć do 1%, 90%, 5%' },
    ],
    liczby: [
      { et: 'P(chory | +)', w: '{{post|4}}', pod: 'ok. {{post_proc|1}}% osób z dodatnim wynikiem', cz: 'post' },
      { et: 'P(+)', w: '{{plus|4}}', pod: '{{pos}} osób na 1000 dostaje „+”', cz: 'plus' },
      { et: 'po drugim „+”', w: '{{post2|4}}', pod: 'nowy punkt startu = {{post|4}}', cz: 'post2' },
      { et: 'P(chory | −)', w: '{{neg|4}}', pod: 'szansa choroby mimo wyniku „−”', cz: 'czul' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'post_r', do: 0.5 }, kolor: 'bad', tekst: '<b>Dodatni wynik to częściej fałszywy alarm:</b> P(chory | +) = {{post|3}}. Na każdego chorego z „+” przypada {{na_jednego|1}} zdrowych z „+”. Zdrowych jest dużo więcej niż chorych, więc ich fałszywe alarmy przeważają.' },
        { gdy: { w: 'post_r', do: 0.9 }, kolor: 'mid', tekst: '<b>Dodatni wynik coś znaczy, ale nie przesądza:</b> P(chory | +) = {{post|3}}. Drugi niezależny test podnosi to do {{post2|3}}.' },
        { kolor: 'good', tekst: '<b>Dodatni wynik jest wiarygodny:</b> P(chory | +) = {{post|3}}. Choroba jest dość częsta albo test prawie nie daje fałszywych alarmów.' },
      ],
      akapity: [
        '<b>Policz na ludziach.</b> Weź 1000 osób. Chorych jest {{chorzy}}, a test złapie {{tp}} z nich. Zdrowych jest {{zdrowi}}, a fałszywy alarm dostanie {{fpn}}. Razem „+” ma {{pos}} osób. Chorzy to {{tp}} z {{pos}}, czyli {{post|4}}.',
        '<b>To samo wzorem.</b> P(+) = czułość · P(chory) + fałszywe alarmy · P(zdrowy) = {{plus|4}}. Potem P(chory | +) = czułość · P(chory) / P(+) = {{post|4}}. Bayes „odwraca” warunek: z P(+ | chory) robi P(chory | +).',
        '<b>Prior i posterior.</b> Przed testem szansa choroby to {{prior}}% (prior). Po dodatnim wyniku — {{post_proc|1}}% (posterior), czyli {{krotnosc|1}} razy więcej. Drugi dodatni test startuje już z {{post_proc|1}}% i kończy na {{post2_proc|1}}%.',
        '<b>Wynik ujemny</b> działa w drugą stronę: P(chory | −) = {{neg|4}}. Przy rzadkiej chorobie i dobrym teście ujemny wynik prawie ją wyklucza. Dodatni jest wtedy raczej powodem do kolejnego badania.',
      ],
    },
    biblioteka: {
      intro: 'Bayes na wektorach NumPy — tak samo liczy klasyfikator naiwny Bayes (prior × wiarygodność, potem dzielenie przez sumę):',
      kod: R`import numpy as np

prior = np.array([{{p|py}}, 1 - {{p|py}}])  # [chory, zdrowy]  #@prior
wiarygodnosc = np.array([{{s|py}}, {{f|py}}])  # P(+ | chory), P(+ | zdrowy)  #@czul fp
licznik = prior * wiarygodnosc  #@licznik
posterior = licznik / licznik.sum()  #@post plus
print(f"P(chory | +) = {posterior[0]:.4f}")  #@post
#> P(chory | +) = {{np_post|4}}
licznik2 = posterior * wiarygodnosc  #@licznik
posterior2 = licznik2 / licznik2.sum()  #@post2
print(f"po drugim teście: {posterior2[0]:.4f}")  #@post2
#> po drugim teście: {{np_post2|4}}`,
      opis: 'Suma <code>licznik.sum()</code> to P(+) — dzielenie przez nią sprawia, że posterior sumuje się do 1. Drugi test: wczorajszy posterior staje się dzisiejszym priorem. Tak działa <code>GaussianNB</code> i <code>MultinomialNB</code> w sklearn: <code>priors=</code> to prior, a cechy dają wiarygodność.',
    },
    wzor: {
      intro: 'Najpierw szansa wyniku dodatniego (wszystkie drogi do „+”), potem udział chorych w tej grupie:',
      tex: [R`\cz{plus}{P(+)} = \cz{czul}{P(+\mid C)}\cdot\cz{prior}{P(C)} + \cz{fp}{P(+\mid Z)}\cdot P(Z) = {{s|py}} \cdot {{p|py}} + {{f|py}} \cdot (1 - {{p|py}}) = {{plus|4}}`,
        R`\cz{post}{P(C\mid +)} = \frac{ \cz{licznik}{P(+\mid C)\, P(C)} }{ P(+) } = {{post|4}}`],
      legenda: [['prior', R`P(C)`, 'prior: część chorych przed testem'], ['czul', R`P(+\mid C)`, 'czułość: chorzy, których test łapie'], ['fp', R`P(+\mid Z)`, 'fałszywe alarmy u zdrowych (Z)'],
        ['licznik', R`P(+\mid C)P(C)`, 'chorzy z dodatnim wynikiem (czerwone kratki)'], ['plus', R`P(+)`, 'wszyscy z dodatnim wynikiem'], ['post', R`P(C\mid +)`, 'posterior: chorzy wśród „+”'], ['post2', R`P(C\mid ++)`, 'po drugim dodatnim teście']],
      python: R`p_chory = {{p|py}}  #@prior
czulosc = {{s|py}}  #@czul
falszywy_alarm = {{f|py}}  #@fp
p_plus = czulosc * p_chory + falszywy_alarm * (1 - p_chory)  #@plus
po_tescie = czulosc * p_chory / p_plus  #@post
print(f"P(+) = {p_plus:.4f}, P(chory | +) = {po_tescie:.4f}")  #@plus post
#> P(+) = {{plus|4}}, P(chory | +) = {{post|4}}
p_plus2 = czulosc * po_tescie + falszywy_alarm * (1 - po_tescie)
po_dwoch = czulosc * po_tescie / p_plus2  #@post2
print(f"po drugim teście: {po_dwoch:.4f}")  #@post2
#> po drugim teście: {{post2|4}}`,
      po: 'W mianowniku są wszystkie drogi do „+”: chorzy złapani przez test i zdrowi z fałszywym alarmem. Gdy choroba jest rzadka, drugi składnik wygrywa — nawet przy dobrym teście.',
    },
    wynika: {
      strefy: [
        { kolor: 'bad', gdy: { w: 'post_r', do: 0.5 }, html: '<b>P(C | +) &lt; 0,5:</b> większość „+” to fałszywe alarmy. Tak bywa przy badaniach przesiewowych i wykrywaniu rzadkich zdarzeń. Dodatni wynik = powód do drugiego badania, nie diagnoza.' },
        { kolor: 'mid', gdy: [{ w: 'post_r', od: 0.5 }, { w: 'post_r', do: 0.9 }], html: '<b>0,5–0,9:</b> wynik coś znaczy, ale przy kosztownej decyzji potwierdź go drugim niezależnym testem.' },
        { kolor: 'good', gdy: { w: 'post_r', od: 0.9 }, html: '<b>≥ 0,9:</b> dodatni wynik jest wiarygodny — choroba jest częsta albo fałszywych alarmów prawie nie ma.' },
      ],
      praktyka: '<b>W praktyce DA/ML:</b> to samo zjawisko widać w klasyfikacji rzadkiej klasy (oszustwa, awarie, wady). Model z dobrą czułością i niską liczbą fałszywych alarmów może mieć niską precyzję, bo klasa jest rzadka. Precyzja to właśnie P(klasa | „+”). Dlatego przy niezbalansowanych danych patrzy się na precyzję i czułość, a nie na accuracy. Naiwny Bayes (<code>GaussianNB</code>, <code>MultinomialNB</code>) liczy tym wzorem szansę każdej klasy.',
    },
    zadania: [
      { tresc: '<b>A.</b> Zostaw czułość 90% i fałszywe alarmy 5%. Przy jakiej NAJMNIEJSZEJ częstości choroby P(chory | +) przekracza 0,5?', warunek: [{ w: 'czul', rowne: 90 }, { w: 'fp', rowne: 5 }, { w: 'post', od: 0.5 }, { w: 'prior', do: 6 }], stan: 'P(chory) = {{prior}}% · P(chory | +) = {{post|4}}', ok: 'Przy 5,5%: 0,512. Przy 5% wychodzi jeszcze 0,486 — dopiero wtedy chorzy z „+” przeważają nad fałszywymi alarmami.', podpowiedz: 'Przesuwaj „ilu choruje” w prawo i patrz na P(chory | +).' },
      { tresc: '<b>B.</b> Częstość 1% i czułość 90%. Zmniejsz fałszywe alarmy tak, żeby co najmniej połowa osób z „+” była naprawdę chora.', warunek: [{ w: 'prior', rowne: 1 }, { w: 'czul', rowne: 90 }, { w: 'post', od: 0.5 }], stan: 'fałszywe alarmy {{fp}}% · P(chory | +) = {{post|4}}', ok: 'Dopiero 0,5% fałszywych alarmów daje 0,645. Przy 1% jest 0,476. Przy rzadkiej chorobie liczy się każdy ułamek procenta.', podpowiedz: 'Ile osób z 990 zdrowych może dostać „+”, żeby było ich mniej niż 9 złapanych chorych?' },
      { tresc: '<b>C.</b> Na 1000 osób (choruje 1%, czułość 90%, fałszywe alarmy 5%): ile osób dostanie wynik dodatni?', odpowiedz: 58.5, tolerancja: 0.5, wyjasnienie: 'Chorzy z „+”: 10 · 0,9 = 9. Zdrowi z „+”: 990 · 0,05 = 49,5. Razem 58,5, czyli P(+) = 0,0585.', podpowiedz: 'Dodaj chorych złapanych przez test i zdrowych z fałszywym alarmem.' },
    ],
  });

  // ════════════════════ 10. MOC TESTU — test A/B konwersji 10% vs p₂, błędy I i II rodzaju (jak w haśle „power analysis”) ════════════════════
  const MOC_P1 = 0.10;
  const mocLicz = (h, n, alfa) => { const zk = nppf(1 - alfa / 2), d = h * Math.sqrt(n / 2); return { zk, d, moc: Phi(d - zk) + Phi(-d - zk) }; };
  dodaj('metoda-34-ab-testing-i-przedzialy-ufnosci-3', 'moc', {
    start: () => ({ n: 1000, p2: 12, alfa: 0.05 }),
    policz(st) {
      const n = +st.n, p2_proc = +st.p2, p2 = p2_proc / 100, alfa = +st.alfa;
      const h = 2 * Math.asin(Math.sqrt(p2)) - 2 * Math.asin(Math.sqrt(MOC_P1)), r = mocLicz(h, n, alfa), z80 = nppf(0.8);
      const n80_wzor = 2 * ((r.zk + z80) / h) ** 2;
      // solve_power: n, przy którym PEŁNA moc (z drugim ogonem) = 0,8 — bisekcja (moc rośnie z n)
      let lo = 1, hi = 1e7; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (mocLicz(h, m, alfa).moc < 0.8) lo = m; else hi = m; }
      const n80_dokl = (lo + hi) / 2;
      return { n, p2, p2_proc, alfa, alfa_proc: alfa * 100, h, delta: r.d, zk: r.zk, moc: r.moc, moc_r: +r.moc.toFixed(2), beta: 1 - r.moc, moc_proc: r.moc * 100, beta_proc: (1 - r.moc) * 100,
        n80: Math.ceil(n80_dokl), n80_dokl, n80_wz: Math.ceil(n80_wzor), n80_wzor, z80, roz_pp: p2_proc - 10, alfa_txt: py(alfa), wystarczy: r.moc >= 0.8 ? 1 : 0,
        ile_razy: n80_dokl / n, przegapi10: Math.round((1 - r.moc) * 10) };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560, L = mob ? 36 : 48, Rr = W - 14, H1 = 230, H = H1 + 170; api.rozmiar(W, H);
        // ── górny panel: rozkład statystyki z, gdy różnicy nie ma (H₀) i gdy jest (H₁)
        const xmin = -4, xmax = clamp(w.delta + 3.6, 5, 12), T = 34, B = H1 - 34, ym = npdf(0) * 1.12;
        const sx = v => L + (v - xmin) / (xmax - xmin) * (Rr - L), ix = X => xmin + (X - L) / (Rr - L) * (xmax - xmin), sy = v => B - v / ym * (B - T);
        txt(svg, L, 14, _T(mob ? 'statystyka z: H₀ (brak różnicy) i H₁' : 'wynik testu z: szary = gdy różnicy NIE ma (H₀), zielony = gdy JEST (H₁)'));
        const obszar = (a, b, sr, kolor, cz, op) => { a = Math.max(a, xmin); b = Math.min(b, xmax); if (b <= a) return; let d = 'M' + sx(a).toFixed(1) + ' ' + B;
          for (let i = 0; i <= 80; i++) { const v = a + (b - a) * i / 80; d += 'L' + sx(v).toFixed(1) + ' ' + sy(npdf(v - sr)).toFixed(1); }
          svg.appendChild(el('path', { d: d + 'L' + sx(b).toFixed(1) + ' ' + B + 'Z', fill: kolor, opacity: op, 'data-cz': cz })); };
        obszar(w.zk, xmax, 0, LK.czerwony, 'alfa', 0.7); obszar(xmin, -w.zk, 0, LK.czerwony, 'alfa', 0.7);
        obszar(-w.zk, w.zk, w.delta, LK.pomaranczowy, 'beta', 0.45); obszar(w.zk, xmax, w.delta, LK.zielony, 'moc', 0.35);
        const krzywa = (sr, kolor, cz, sz) => { let d = ''; for (let i = 0; i <= 240; i++) { const v = xmin + (xmax - xmin) * i / 240; d += (i ? 'L' : 'M') + sx(v).toFixed(1) + ' ' + sy(npdf(v - sr)).toFixed(1); }
          svg.appendChild(el('path', { d, fill: 'none', stroke: kolor, 'stroke-width': sz, 'data-cz': cz })); };
        krzywa(0, K.muted, 'h0', 2); krzywa(w.delta, LK.zielony, 'delta', 2.5);
        if (w.delta + 2 > xmax) txt(svg, Rr - 4, T + 44, mob ? 'δ = ' + pl(w.delta, 1) + ' →' : _F('zielony dzwon dalej: δ = {0} →', pl(w.delta, 1)), Object.assign({ 'text-anchor': 'end', class: 'zw-et', fill: LK.zielony, 'data-cz': 'delta' }, obw));
        svg.appendChild(el('line', { x1: L, x2: Rr, y1: B, y2: B, stroke: K.muted }));
        for (let v = Math.ceil(xmin); v <= xmax; v += (xmax > 8 || mob ? 2 : 1)) txt(svg, sx(v), B + 15, v, { 'text-anchor': 'middle' });
        [w.zk, -w.zk].forEach(v => svg.appendChild(el('line', { x1: sx(v), x2: sx(v), y1: T - 6, y2: B, stroke: LK.czerwony, 'stroke-width': 1.5, 'stroke-dasharray': '5 4', 'data-cz': 'zk' })));
        txt(svg, sx(w.zk) + 4, T - 2, _F('próg ±{0}', pl(w.zk, 2)), Object.assign({ class: 'zw-et', fill: LK.czerwony, 'data-cz': 'zk' }, obw));
        // uchwyt: szczyt H₁ (przeciągnij w prawo / w lewo = większe / mniejsze n)
        const g = el('g', { tabindex: 0, role: 'slider', class: 'zw-ciagnij', 'data-fokus': 'h1', 'aria-label': _F('n = {0} w grupie (strzałki w lewo / w prawo)', w.n) });
        const ust = nv => { st.n = clamp(Math.round(nv / 100) * 100, 100, 8000); };
        g.appendChild(el('circle', { cx: sx(Math.min(w.delta, xmax)), cy: sy(npdf(0)), r: 8, fill: LK.zielony, stroke: K.paper, 'stroke-width': 2, 'data-cz': 'delta' }));
        api.przeciagaj(g, X => { const d = Math.max(0.01, ix(X)); ust(2 * (d / w.h) ** 2); }); api.strzalki(g, d => ust(st.n + 100 * d)); svg.appendChild(g);
        const yE = B + 30;
        // trzy napisy w rzędzie: każdy zaczyna się za poprzednim (szerokość szacowana: ok. 7,9 px na znak)
        let xE = L;
        [[_F('α = {0}', pl(w.alfa, 2)), LK.czerwony, 'alfa'], [_F('β = {0}', pl(w.beta, 3)), LK.pomaranczowy, 'beta'], [_F('moc = {0}', pl(w.moc, 3)), LK.zielony, 'moc']].forEach(([t, kolor, cz]) => {
          txt(svg, xE, yE, t, Object.assign({ class: 'zw-et', fill: kolor, 'data-cz': cz }, obw)); xE += t.length * 7.9 + (mob ? 14 : 28); });
        // ── dolny panel: moc w zależności od n (ta sama różnica i α)
        const T2 = H1 + 22, B2 = H - 30, nx = v => L + v / 8000 * (Rr - L), my = v => B2 - v * (B2 - T2);
        txt(svg, L, T2 - 8, _T(mob ? 'moc a liczba osób w grupie' : 'moc a liczba osób w grupie n (ta sama różnica i α)'), { 'data-cz': 'n' });
        [0, 0.5, 0.8, 1].forEach(v => { svg.appendChild(el('line', { x1: L, x2: Rr, y1: my(v), y2: my(v), stroke: v === 0.8 ? K.ink : K.line, 'stroke-width': v === 0.8 ? 1.2 : 0.6, 'stroke-dasharray': v === 0.8 ? '5 4' : null }));
          txt(svg, L - 5, my(v) + 4, pl(v, 1), { 'text-anchor': 'end' }); });
        for (let v = 0; v <= 8000; v += mob ? 4000 : 2000) txt(svg, nx(v), B2 + 15, v, { 'text-anchor': 'middle' });
        let d = ''; for (let i = 0; i <= 160; i++) { const nn = Math.max(1, 8000 * i / 160); d += (i ? 'L' : 'M') + nx(nn).toFixed(1) + ' ' + my(mocLicz(w.h, nn, w.alfa).moc).toFixed(1); }
        svg.appendChild(el('path', { d, fill: 'none', stroke: LK.zielony, 'stroke-width': 2, 'data-cz': 'moc' }));
        if (w.n80_dokl <= 8000) { svg.appendChild(el('line', { x1: nx(w.n80_dokl), x2: nx(w.n80_dokl), y1: my(0.8), y2: B2, stroke: K.ink, 'stroke-dasharray': '3 3', 'data-cz': 'n80' }));
          txt(svg, nx(w.n80_dokl) + (w.n80_dokl > 6000 ? -4 : 4), B2 - 6, _F('80% od n = {0}', w.n80), Object.assign({ fill: K.ink, 'text-anchor': w.n80_dokl > 6000 ? 'end' : 'start', 'data-cz': 'n80' }, obw)); }
        svg.appendChild(el('circle', { cx: nx(w.n), cy: my(w.moc), r: 5.5, fill: LK.zielony, stroke: K.paper, 'stroke-width': 1.5, 'data-cz': 'moc n' }));
      },
    },
  }, {
    takze: ['pojecie-moc-testu'],
    zajawka: 'test A/B 10% vs 12%: α = fałszywy alarm, β = przeoczenie, moc = 1 − β; ile osób w grupie, żeby moc wyniosła 80%',
    lead: 'Strona A sprzedaje 10% odwiedzającym. Nowa wersja B ma sprzedawać 12%. Robisz test A/B na 1000 osobach w każdej grupie. Test może się pomylić na dwa sposoby: ogłosić różnicę, której nie ma, albo przegapić prawdziwą. Moc testu to szansa, że prawdziwą różnicę zauważy.',
    przewidz: { pytanie: 'B naprawdę sprzedaje 12% zamiast 10%. Po 1000 osób w grupie, α = 0,05. Jaka jest szansa, że test wykryje różnicę?', opcje: ['ok. 95%', 'ok. 30%', 'ok. 80%'], poprawna: 1, ustaw: { n: 1000, p2: 12, alfa: 0.05 },
      wyjasnienie: 'Moc = {{moc|3}}, czyli ok. {{moc_proc|0}}%. W {{przegapi10}} testach na 10 różnica przejdzie niezauważona, choć istnieje. Żeby mieć 80%, trzeba ok. {{n80}} osób w każdej grupie.' },
    obraz_tytul: 'zmieniaj n, różnicę i α; przeciągnij zieloną kropkę',
    obraz_opis: 'Dwie krzywe dzwonowe wyniku testu: szara, gdy różnicy nie ma, i zielona, gdy jest; zaznaczone pola błędu I rodzaju, błędu II rodzaju i mocy; niżej krzywa mocy w zależności od liczby osób w grupie',
    podpis: '<b>Szary dzwon</b> = jak wychodzi wynik z, gdy różnicy NIE ma. <b class="k-zielony">Zielony</b> = gdy różnica JEST. Za <b class="k-czerwony">czerwonymi kreskami</b> test krzyczy „jest różnica”. <b class="k-czerwony">Czerwone pole</b> = α (fałszywy alarm), <b class="k-pomaranczowy">pomarańczowe</b> = β (przeoczenie), <b class="k-zielony">zielone</b> = moc. Niżej: jak moc rośnie z n.',
    kontrolki: [
      { param: 'n', typ: 'suwak', min: 100, max: 8000, krok: 100, wartosc: 1000, etykieta: 'osób w grupie n' },
      { param: 'p2', typ: 'suwak', min: 10.5, max: 20, krok: 0.5, wartosc: 12, etykieta: 'konwersja B (A = 10%)', jednostka: '%' },
      { param: 'alfa', typ: 'przelacznik', etykieta: 'α =', opcje: [['0,01', 0.01], ['0,05', 0.05], ['0,10', 0.1]], wartosc: 0.05 },
    ],
    liczby: [
      { et: 'moc = 1 − β', w: '{{moc|3}}', pod: 'szansa wykrycia różnicy {{roz_pp|1}} p.p.', cz: 'moc' },
      { et: 'β (przeoczenie)', w: '{{beta|3}}', pod: 'α (fałszywy alarm) = {{alfa|2}}', cz: 'beta' },
      { et: 'efekt h', w: '{{h|4}}', pod: 'δ = h·√(n/2) = {{delta|2}}', cz: 'h' },
      { et: 'n na moc 80%', w: '{{n80}}', pod: 'osób w KAŻDEJ grupie', cz: 'n80' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'moc_r', do: 0.5 }, kolor: 'bad', tekst: '<b>Za mała próba:</b> moc {{moc|2}}. Test częściej przegapi różnicę, niż ją wykryje. „Brak istotnej różnicy” znaczyłby tu tylko „za mało danych”.' },
        { gdy: { w: 'moc_r', do: 0.8 }, kolor: 'mid', tekst: '<b>Moc {{moc|2}} — poniżej zwykłego celu 0,8.</b> Na moc 80% potrzeba ok. {{n80}} osób w grupie, a jest {{n}}.' },
        { kolor: 'good', tekst: '<b>Moc {{moc|2}} ≥ 0,8:</b> jeśli różnica {{roz_pp|1}} p.p. naprawdę jest, test wykryje ją w ok. {{moc_proc|0}} przypadkach na 100.' },
      ],
      akapity: [
        '<b>Dwa błędy.</b> Błąd I rodzaju: różnicy nie ma, a test ją „widzi” (czerwone pole, szansa α = {{alfa|2}}). Błąd II rodzaju: różnica jest, a test jej nie widzi (pomarańczowe pole, β = {{beta|3}}). Moc = 1 − β = {{moc|3}}.',
        '<b>Skąd zielony dzwon?</b> Różnicę odsetków mierzy efekt h = 2·arcsin√p₂ − 2·arcsin√p₁ = {{h|4}}. Przy n osobach w grupie zielony dzwon stoi w δ = h·√(n/2) = {{delta|2}}. Więcej osób przesuwa go dalej od szarego.',
        '<b>Próg.</b> Test dwustronny krzyczy „jest różnica”, gdy |z| &gt; {{zk|2}}. Surowsze α przesuwa progi na boki: mniej fałszywych alarmów, ale więcej przeoczeń.',
        '<b>Ile osób?</b> Na moc 80% potrzeba ok. {{n80}} osób w każdej grupie. Dwa razy mniejsza różnica wymaga mniej więcej cztery razy więcej osób, bo n rośnie z kwadratem 1/h.',
      ],
    },
    biblioteka: {
      intro: 'W statsmodels: <code>proportion_effectsize</code> (efekt h dla odsetków) i <code>NormalIndPower</code> (moc i potrzebne n):',
      kod: R`import math
from statsmodels.stats.power import NormalIndPower
from statsmodels.stats.proportion import proportion_effectsize

h = proportion_effectsize({{p2|py}}, 0.10)  #@h
analiza = NormalIndPower()
moc = analiza.power(effect_size=h, nobs1={{n}}, alpha={{alfa_txt}})  #@moc
print(f"h = {h:.4f}, moc = {moc:.4f}")  #@h moc
#> h = {{h|4}}, moc = {{moc|4}}
n_80 = analiza.solve_power(effect_size=h, power=0.8, alpha={{alfa_txt}})  #@n80
print(f"na moc 80%: {math.ceil(n_80)} osób w grupie")  #@n80
#> na moc 80%: {{n80}} osób w grupie`,
      opis: 'Metoda <code>solve_power</code> wylicza ten parametr, który zostawisz pusty: n, moc, α albo efekt. Dla średnich (test t) jest <code>TTestIndPower</code> z efektem d Cohena. Domyślnie test jest dwustronny (<code>alternative="two-sided"</code>).',
    },
    wzor: {
      intro: 'Efekt h, przesunięcie zielonego dzwonu δ i pole za progami:',
      tex: [R`\cz{h}{h} = 2\arcsin\sqrt{p_2} - 2\arcsin\sqrt{p_1} = {{h|4}}, \qquad \cz{delta}{\delta} = h\sqrt{\cz{n}{n}/2} = {{delta|4}}`,
        R`\cz{moc}{1-\beta} = \Phi(\delta - \cz{zk}{z_{1-\alpha/2}}) + \Phi(-\delta - z_{1-\alpha/2}) = {{moc|4}}, \qquad \cz{n80}{n_{80\%}} = 2\left(\frac{z_{1-\alpha/2} + z_{0.8}}{h}\right)^2`],
      legenda: [['h0', R`H_0`, 'szary dzwon: różnicy nie ma'], ['alfa', R`\alpha`, 'błąd I rodzaju: fałszywy alarm (czerwone pole)'], ['beta', R`\beta`, 'błąd II rodzaju: przeoczenie (pomarańczowe pole)'],
        ['moc', R`1-\beta`, 'moc: szansa wykrycia (zielone pole)'], ['zk', R`z_{1-\alpha/2}`, 'próg testu (czerwone kreski)'], ['h', 'h', 'efekt: różnica odsetków w skali arcsin'],
        ['delta', R`\delta`, 'gdzie stoi zielony dzwon'], ['n', 'n', 'osób w każdej grupie'], ['n80', R`n_{80\%}`, 'n potrzebne na moc 80%']],
      python: R`from math import asin, sqrt, ceil
from statistics import NormalDist

rozklad = NormalDist()  # dzwon N(0, 1)
n, alfa = {{n}}, {{alfa_txt}}  #@n alfa
h = 2 * asin(sqrt({{p2|py}})) - 2 * asin(sqrt(0.10))  #@h
z_prog = rozklad.inv_cdf(1 - alfa / 2)  #@zk
delta = h * sqrt(n / 2)  #@delta
moc = rozklad.cdf(delta - z_prog) + rozklad.cdf(-delta - z_prog)  #@moc
n_80 = 2 * ((z_prog + rozklad.inv_cdf(0.8)) / h) ** 2  #@n80
print(f"próg {z_prog:.4f}, delta {delta:.4f}, moc {moc:.4f}")  #@zk delta moc
#> próg {{zk|4}}, delta {{delta|4}}, moc {{moc|4}}
print(f"na moc 80%: {ceil(n_80)} osób w grupie")  #@n80
#> na moc 80%: {{n80_wz}} osób w grupie`,
      po: 'Drugi składnik mocy (wynik daleko po złej stronie) jest zwykle maleńki. Wzór na n<sub>80%</sub> go pomija, a <code>solve_power</code> szuka n numerycznie razem z nim. Dlatego oba wyniki dzielą czasem 1–3 osoby, najczęściej przy α = 0,10 i małej różnicy.',
    },
    wynika: {
      strefy: [
        { kolor: 'bad', gdy: { w: 'moc_r', do: 0.5 }, html: '<b>Moc &lt; 0,5:</b> test „na ślepo”. Wynik nieistotny niczego nie dowodzi. Zbierz więcej danych albo testuj większą zmianę.' },
        { kolor: 'mid', gdy: [{ w: 'moc_r', od: 0.5 }, { w: 'moc_r', do: 0.8 }], html: '<b>0,5–0,8:</b> spora szansa przeoczenia. Policz n na 80% PRZED startem testu i nie kończ testu wcześniej.' },
        { kolor: 'good', gdy: { w: 'moc_r', od: 0.8 }, html: '<b>≥ 0,8:</b> zwykły standard. Przy drogiej pomyłce celuj w 0,9 — to kosztuje ok. 1/3 więcej danych.' },
      ],
      praktyka: '<b>W praktyce DA:</b> analizę mocy robi się PRZED testem A/B: ustalasz najmniejszą różnicę, która ma znaczenie dla biznesu, α i moc, a <code>solve_power</code> mówi, ile osób zebrać. Podglądanie wyników i kończenie testu, „gdy wyjdzie istotne”, psuje α. Przy wielu testach naraz (wiele metryk, wiele wersji) fałszywe alarmy się sumują — stąd poprawki Bonferroniego i Holma.',
    },
    zadania: [
      { tresc: '<b>A.</b> Przy 10% vs 12% i α = 0,05 znajdź NAJMNIEJSZE n (co 100), przy którym moc wynosi co najmniej 0,8.', warunek: [{ w: 'p2_proc', rowne: 12 }, { w: 'alfa', rowne: 0.05 }, { w: 'moc', od: 0.8 }, { w: 'n', do: 4000 }], stan: 'n = {{n}} · moc {{moc|3}}', ok: 'n = 3900: moc 0,807. Przy 3800 jest 0,796. Prawie 4 razy więcej niż 1000 osób z początku.', podpowiedz: 'Przesuwaj n albo zieloną kropkę w prawo i patrz na moc.' },
      { tresc: '<b>B.</b> Zostaw n = 1000 i α = 0,05. Jaką NAJMNIEJSZĄ konwersję B test wykryje z mocą co najmniej 0,8?', warunek: [{ w: 'n', rowne: 1000 }, { w: 'alfa', rowne: 0.05 }, { w: 'moc', od: 0.8 }, { w: 'p2_proc', do: 15 }], stan: 'B = {{p2_proc|1}}% · moc {{moc|3}}', ok: '14,5%: moc 0,869. Przy 14% jest 0,789. Na 1000 osobach wykryjesz pewnie dopiero różnicę ok. 4,5 p.p.', podpowiedz: 'Zwiększaj konwersję B od 12%.' },
      { tresc: '<b>C.</b> Robisz 20 testów z α = 0,05, a w żadnym nie ma prawdziwej różnicy. Ile fałszywych alarmów wyjdzie średnio?', odpowiedz: 1, tolerancja: 0.001, wyjasnienie: '20 · 0,05 = 1. Średnio jeden test „wykryje” różnicę, której nie ma — to błąd I rodzaju.', podpowiedz: 'Każdy test ma szansę α na fałszywy alarm.' },
    ],
  });
})();
