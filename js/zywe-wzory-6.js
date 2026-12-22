// ŻYWE WZORY — partia 2 (17.12): percentyle i kwantyle (pozycja h = (n − 1)·q/100, interpolacja, method= w NumPy).
// Ten sam silnik (js/zywe-wzory.js) i format co js/zywe-wzory-4.js / -5.js: MODEL (policz + rysunki) + SPEC (teksty, kod, wzór).
// Liczby w „Bibliotece” i „czystym Pythonie” sprawdzane w Pythonie dla siatki ustawień (_dev/narzedzia/testy/zywe-p2/).
(function () {
  'use strict';
  const LK = window.LAB_KOLORY;
  const Z = window.ZyweWzory; if (!Z || !Z.pom) return;
  const { el, pl, py, K } = Z.pom;
  const R = String.raw, M = Z.MODELE, REJ = window.ZYWE_WZORY = window.ZYWE_WZORY || {};
  // EN: napisy w rysunkach i w policz → _T (data/en/ui-zywe-wzory.js); _F = szablon z {0}, {1}…; EN = kropka itp. Po polsku bez zmian.
  const _T = Z.pom._T || (s => s), _F = (wzor, ...a) => _T(wzor).replace(/\{(\d)\}/g, (m, i) => a[+i]), EN = !!(window.JEZYK && window.JEZYK.en);
  const dodaj = (id, model, mdl, spec) => { M[model] = mdl; REJ[id] = Object.assign({ model }, spec); };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lista = a => '[' + a.join(', ') + ']';
  const txt = (svg, x, y, t, a = {}) => svg.appendChild(el('text', Object.assign({ x, y, class: 'zw-tick' }, a), t));

  // ════════════════════ 6. PERCENTYLE I KWANTYLE — czasy dojazdu 10 kurierów (dane jak w pojęciu „Percentyl i kwartyl”) ════════════════════
  const PC_X = [10, 12, 13, 15, 16, 18, 20, 22, 25, 60];
  const PC_MET = ['linear', 'lower', 'higher', 'nearest', 'midpoint'];
  // np.percentile(x, q, method=…) dla posortowanego s — te same kroki co NumPy (indeks wirtualny (n − 1)·q/100, _lerp, reguły gamma)
  function pcLicz(s, q, met) {
    const n = s.length, h = (q / 100) * (n - 1), i = Math.min(Math.floor(h), n - 1), j = Math.min(i + 1, n - 1), t = h - i, a = s[i], b = s[j];
    if (met === 'lower') return a;
    if (met === 'higher') return t > 0 ? b : a;
    if (met === 'nearest') return t < 0.5 || (t === 0.5 && i % 2 === 0) ? a : b;
    if (met === 'midpoint') return t > 0 ? (a + b) / 2 : a;
    const d = b - a; return t >= 0.5 ? b - d * (1 - t) : a + d * t;
  }

  dodaj('metoda-agregacje-statystyczne-i-parametr-axis-3', 'percentyl', {
    start: () => ({ x: PC_X.slice(), q: 90, met: 'linear' }),
    akcje: { reset: st => { st.x = PC_X.slice(); st.q = 90; st.met = 'linear'; } },
    policz(st) {
      const x = st.x.slice(), s = x.slice().sort((a, b) => a - b), n = s.length, q = +st.q, met = String(st.met);
      const h = (n - 1) * q / 100, i = Math.min(Math.floor(h), n - 1), j = Math.min(i + 1, n - 1), ul = h - i;
      const wyn = pcLicz(s, q, met), lin = pcLicz(s, q, 'linear'), wszystkie = PC_MET.map(m => pcLicz(s, q, m));
      const pod = x.filter(v => v <= wyn).length, sr = x.reduce((a, v) => a + v, 0) / n;
      const p5 = pcLicz(s, 5, 'linear'), p50 = pcLicz(s, 50, 'linear'), p95 = pcLicz(s, 95, 'linear');
      const rozpietosc = Math.max(...wszystkie) - Math.min(...wszystkie);
      const domyslne = x.join() === PC_X.join() ? 1 : 0, zmienione = x.filter((v, k) => v !== PC_X[k]).length;
      return { x, s, n, q, met, h, i, j, ul, lo: s[i], hi: s[j], poz_lo: i + 1, poz_hi: j + 1, wyn, lin, wszystkie, pod, pod_proc: pod / n * 100, sr, p5, p50, p95,
        rozpietosc, zmienione, dokladnie: ul === 0 ? 1 : 0, liniowa: met === 'linear' ? 1 : 0, domyslne, qf: q / 100, max: s[n - 1],
        sr_wieksza: sr > p50 ? 1 : 0, w_danych: s.indexOf(wyn) >= 0 ? 1 : 0,
        x_txt: lista(x), wszystkie_txt: PC_MET.map((m, k) => m + ' ' + pl(wszystkie[k], 2)).join(' · ') };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560, H1 = 92, H = H1 + 250; api.rozmiar(W, H);
        const L = mob ? 34 : 56, Rr = W - 16, hi = Math.max(65, Math.ceil(w.max / 10) * 10 + 5);
        // ── pasek u góry: kropki na osi minut (przeciągane w lewo / w prawo)
        const sx = v => L + v / hi * (Rr - L), ix = X => (X - L) / (Rr - L) * hi, OY = 58;
        txt(svg, L, 14, _T(mob ? 'czas dojazdu (min) →' : 'czas dojazdu 10 kurierów (min) — przeciągnij kropkę'));
        svg.appendChild(el('line', { x1: L, x2: Rr, y1: OY, y2: OY, stroke: K.muted }));
        for (let v = 0; v <= hi; v += hi > 80 ? 20 : 10) txt(svg, sx(v), OY + 15, v, { 'text-anchor': 'middle' });
        const wx = sx(w.wyn);
        svg.appendChild(el('line', { x1: wx, x2: wx, y1: 22, y2: OY + 4, stroke: LK.zielony, 'stroke-width': 3, 'data-cz': 'wyn' }));
        const zaj = {};
        w.x.forEach((v, k) => { const key = Math.round(sx(v) / 7), nn = zaj[key] = (zaj[key] || 0) + 1, cy = OY - 14 - (nn - 1) * 12;
          const gr = el('g', { class: 'zw-ciagnij', tabindex: 0, role: 'button', 'data-fokus': 'pc' + k, 'aria-label': _F('kurier {0}: {1} min (strzałki w lewo / w prawo)', k + 1, v) });
          gr.appendChild(el('circle', { cx: sx(v), cy, r: 7, fill: v <= w.wyn ? K.blue : LK.pomaranczowy, stroke: K.paper, 'stroke-width': 1.5, 'data-cz': 'x' }));
          const ust = nv => { st.x = st.x.slice(); st.x[k] = clamp(Math.round(nv), 1, 120); };
          api.przeciagaj(gr, X => ust(ix(X)));
          api.strzalki(gr, d => ust(st.x[k] + d));
          svg.appendChild(gr); });
        txt(svg, clamp(wx + 6, L, Rr - 60), 30, 'p' + w.q + ' = ' + pl(w.wyn, 2), { class: 'zw-et', fill: LK.zielony, 'data-cz': 'wyn' });
        // ── wykres kwantyli: oś pozioma = miejsce w kolejce (0–100%), pionowa = czas; kropki = posortowane dane
        const G0 = H1 + 26, GB = H - 30, gx = p => L + p / 100 * (Rr - L), gy = v => GB - v / hi * (GB - G0);
        txt(svg, L, G0 - 10, _T(mob ? 'posortowane: miejsce w kolejce → czas' : 'posortowane czasy: miejsce w kolejce (0–100%) → czas; kreska = jak NumPy łączy sąsiadów'));
        svg.appendChild(el('line', { x1: L, x2: Rr, y1: GB, y2: GB, stroke: K.muted }));
        svg.appendChild(el('line', { x1: L, x2: L, y1: G0, y2: GB, stroke: K.muted }));
        for (let p = 0; p <= 100; p += mob ? 25 : 10) txt(svg, gx(p), GB + 15, p + '%', { 'text-anchor': 'middle' });
        for (let v = hi > 80 ? 20 : 10; v <= hi; v += hi > 80 ? 20 : 10) txt(svg, L - 5, gy(v) + 4, v, { 'text-anchor': 'end' });
        // linia metody (gęsto próbkowana: linear = odcinki, reszta = schodki)
        let d = ''; for (let k = 0; k <= 400; k++) { const p = k / 4, v = pcLicz(w.s, p, w.met); d += (k ? 'L' : 'M') + gx(p).toFixed(1) + ' ' + gy(v).toFixed(1); }
        svg.appendChild(el('path', { d, fill: 'none', stroke: K.ink, 'stroke-width': 1.6, opacity: 0.7, 'data-cz': 'met' }));
        const pk = k => (w.n > 1 ? k / (w.n - 1) * 100 : 0);
        w.s.forEach((v, k) => {
          const sas = k === w.i || k === w.j;
          svg.appendChild(el('circle', { cx: gx(pk(k)), cy: gy(v), r: sas ? 6.5 : 4.5, fill: sas ? K.brass : K.muted, stroke: K.paper, 'stroke-width': 1, 'data-cz': sas ? 'sasiad' : 'sort' }));
          if (!mob || sas) txt(svg, gx(pk(k)) + (k === w.n - 1 ? -10 : (k ? 0 : 6)), gy(v) - 10, (k + 1) + '.', { 'text-anchor': k === w.n - 1 ? 'end' : (k ? 'middle' : 'start'), fill: sas ? K.brassD : K.muted, 'data-cz': sas ? 'sasiad' : 'sort' });
        });
        // q: pionowa kreska do krzywej, potem w lewo do osi czasu
        const qx = gx(w.q), qy = gy(w.wyn);
        svg.appendChild(el('line', { x1: qx, x2: qx, y1: GB, y2: qy, stroke: LK.zielony, 'stroke-width': 2, 'stroke-dasharray': '5 4', 'data-cz': 'h' }));
        svg.appendChild(el('line', { x1: L, x2: qx, y1: qy, y2: qy, stroke: LK.zielony, 'stroke-width': 2, 'stroke-dasharray': '5 4', 'data-cz': 'wyn' }));
        svg.appendChild(el('circle', { cx: qx, cy: qy, r: 5.5, fill: LK.zielony, 'data-cz': 'wyn' }));
        const prawo = w.q > 60;
        txt(svg, qx + (prawo ? -8 : 8), Math.max(G0 + 12, qy - 34), (mob ? '' : 'q = ' + w.q + '% → ') + 'h = ' + pl(w.h, 2) + ' → ' + pl(w.wyn, 2) + ' min', { 'text-anchor': prawo ? 'end' : 'start', class: 'zw-et', fill: LK.zielony, stroke: K.paper, 'stroke-width': 4, 'paint-order': 'stroke', 'data-cz': 'h' });
      },
    },
  }, {
    takze: ['pojecie-percentyl', 'metoda-pandas-leksykon-dodatkowe-13'],
    zajawka: '10 kurierów: p90 = czas, w którym mieści się 90% dostaw; miejsce w kolejce h = (n − 1)·q/100 i interpolacja między sąsiadami',
    lead: 'Firma kurierska obiecuje klientom: „90% paczek dowozimy w X minut”. Skąd wziąć X? Z percentyla: ustawiasz czasy w kolejce od najkrótszego i sprawdzasz, który czas leży na 90% drogi. Średnia tu nie pomoże — jeden kurier, który utknął w korku na godzinę, przesuwa ją mocno w górę, a percentyle prawie nie drgną.',
    przewidz: { pytanie: 'Najwolniejszy kurier jechał 60 min. Ktoś poprawia błąd w danych: było 120 min, a nie 60. Co stanie się z medianą (p50)?', opcje: ['wzrośnie dwa razy', 'nie zmieni się', 'wzrośnie trochę'], poprawna: 1,
      ustaw: { x: [10, 12, 13, 15, 16, 18, 20, 22, 25, 120], q: 50, met: 'linear' },
      wyjasnienie: 'Mediana dalej wynosi {{wyn|2}} min. Liczy się tylko MIEJSCE w kolejce: środek leży między 5. a 6. kurierem, a ostatni kurier stoi na końcu kolejki tak samo przy 60, jak i przy 120 min. Średnia za to skoczyła do {{sr|2}} min.' },
    obraz_tytul: 'zmień q i metodę; przeciągnij kropkę kuriera',
    obraz_opis: 'U góry czasy 10 kurierów na osi minut z zieloną kreską percentyla; niżej te same czasy posortowane, ułożone według miejsca w kolejce od 0 do 100%, z linią łączenia sąsiadów i zaznaczoną drogą od q do wyniku',
    podpis: 'U góry: kropka = jeden kurier. <b class="k-niebieski">Niebieskie</b> mieszczą się w percentylu, <b class="k-pomaranczowy">pomarańczowe</b> są wolniejsze. Niżej te same czasy po posortowaniu: 1. kurier stoi na 0%, ostatni na 100%. <b class="k-zielony">Zielona droga</b>: od q w górę do linii, potem w lewo — to wynik. <b>Złote kropki</b> = dwaj sąsiedzi, między którymi NumPy wylicza wynik.',
    kontrolki: [
      { param: 'q', typ: 'suwak', min: 0, max: 100, krok: 5, wartosc: 90, etykieta: 'percentyl q', jednostka: '' },
      { param: 'met', typ: 'przelacznik', etykieta: 'method=', opcje: [['linear', 'linear'], ['lower', 'lower'], ['higher', 'higher'], ['nearest', 'nearest'], ['midpoint', 'midpoint']], wartosc: 'linear' },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ wróć do początku' },
    ],
    liczby: [
      { et: 'p{{q}} (method="{{met}}")', w: '{{wyn|2}} min', pod: '{{pod}} z {{n}} kurierów mieści się w tym czasie', cz: 'wyn' },
      { et: 'miejsce w kolejce h', w: '{{h|2}}', pod: '(n − 1)·q/100 = 9 · {{q}} / 100', cz: 'h' },
      { et: 'sąsiedzi', w: '{{lo}} i {{hi}} min', pod: '{{poz_lo}}. i {{poz_hi}}. w kolejce, ułamek {{ul|2}}', cz: 'sasiad' },
      { et: 'średnia', w: '{{sr|2}} min', pod: 'dla porównania: p50 = {{p50|2}}', cz: 'sr' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'dokladnie', rowne: 1 }, kolor: 'good', tekst: '<b>Trafiasz dokładnie w kuriera nr {{poz_lo}}:</b> h = {{h|2}} to liczba całkowita, więc p{{q}} = {{wyn|2}} min to prawdziwy czas z danych — każda metoda da to samo.' },
        { gdy: { w: 'liniowa', rowne: 1 }, kolor: 'mid', tekst: '<b>Wynik leży między dwoma kurierami:</b> h = {{h|2}}, czyli {{ul|2}} drogi od {{lo}} do {{hi}} min. Domyślna metoda <code>linear</code> bierze punkt na odcinku: {{lo}} + {{ul|2}} · ({{hi}} − {{lo}}) = {{wyn|2}} min. Takiego czasu nie ma w danych — i to jest w porządku.' },
        { kolor: 'bad', tekst: '<b>Metoda <code>{{met}}</code> daje {{wyn|2}} min, a domyślna <code>linear</code> {{lin|2}} min.</b> Przy 10 liczbach metody różnią się nawet o {{rozpietosc|2}} min. Raportując percentyl, trzymaj się jednej metody (zwykle domyślnej).' },
      ],
      akapity: [
        '<b>Sens.</b> Percentyl q to czas, w którym mieści się q% dostaw. p{{q}} = {{wyn|2}} min: tyle wpisałbyś w obietnicę „{{q}}% paczek w X minut”. Tu mieści się w nim {{pod}} z {{n}} kurierów.',
        '<b>Miejsce w kolejce.</b> Najpierw sortujesz czasy. Pierwszy kurier stoi na 0%, ostatni na 100%, a między nimi jest n − 1 = 9 kroków. q% drogi to krok h = 9 · {{q}} / 100 = {{h|2}}.',
        '<b>Interpolacja.</b> Gdy h nie jest liczbą całkowitą, wynik leży między {{poz_lo}}. a {{poz_hi}}. kurierem ({{lo}} i {{hi}} min). Parametr <code>method=</code> mówi, co wtedy zrobić. Wszystkie metody dla q = {{q}}: {{wszystkie_txt}}.',
        '<b>Odporność.</b> Percentyle patrzą na miejsce w kolejce, nie na odległość. Dlatego jeden bardzo wolny kurier podnosi średnią ({{sr|2}} min), a p50 = {{p50|2}} min ledwo drgnie. Za to p95 = {{p95|2}} min siedzi blisko najdłuższego czasu: wysokie percentyle zależą od kilku najgorszych przypadków.',
      ],
    },
    biblioteka: {
      intro: 'To samo w NumPy — <code>np.percentile</code> (q od 0 do 100) i w pandas — <code>seria.quantile</code> (q jako ułamek 0–1):',
      kod: R`import numpy as np
import pandas as pd

czasy = np.array({{x_txt}})  #@x
wynik = np.percentile(czasy, {{q}}, method="{{met}}")  #@wyn met
print(f"p{{q}} = {wynik:.2f}")  #@wyn
#> p{{q}} = {{wyn|2}}
seria = pd.Series(czasy)
print(f"{seria.quantile({{qf|py}}, interpolation='{{met}}'):.2f}")  #@wyn
#> {{wyn|2}}
p5, p50, p95 = np.percentile(czasy, [5, 50, 95])
print(f"p5 = {p5:.2f}, mediana = {p50:.2f}, p95 = {p95:.2f}")  #@sr
#> p5 = {{p5|2}}, mediana = {{p50|2}}, p95 = {{p95|2}}`,
      opis: '<code>np.quantile(czasy, 0.9)</code> to to samo co <code>np.percentile(czasy, 90)</code> — inna tylko skala q. Domyślnie <code>method="linear"</code>; pandas nazywa ten parametr <code>interpolation=</code>. Braki (nan) psują wynik — pomija je <code>np.nanpercentile</code>. W drugą stronę („który percentyl ma 20 min?”) działa <code>stats.percentileofscore(czasy, 20)</code> ze SciPy.',
    },
    wzor: {
      intro: 'Najpierw miejsce w posortowanej kolejce, potem punkt na odcinku między dwoma sąsiadami (metoda <code>linear</code>):',
      tex: [R`\cz{h}{h} = (n - 1)\cdot\frac{q}{100} = 9 \cdot \frac{ {{q}} }{100} = {{h|2}}, \qquad \cz{sasiad}{i = \lfloor h \rfloor = {{i}}}`,
        R`\cz{wyn}{P_{q}} = \cz{sasiad}{x_{(i)}} + \cz{ul}{(h - i)}\cdot\left(\cz{sasiad}{x_{(i+1)}} - x_{(i)}\right) = {{lo}} + {{ul|2}} \cdot ({{hi}} - {{lo}}) = {{lin|2}}`],
      legenda: [['sort', R`x_{(k)}`, 'k-ty czas PO POSORTOWANIU (liczone od 0)'], ['h', R`h`, 'miejsce w kolejce: 0 = pierwszy, n − 1 = ostatni'], ['sasiad', R`x_{(i)}, x_{(i+1)}`, 'dwaj sąsiedzi wokół h (złote kropki)'],
        ['ul', R`h - i`, 'ułamek drogi od lewego sąsiada do prawego'], ['wyn', R`P_q`, 'percentyl q (metoda linear)'], ['x', R`x`, 'pojedynczy czas kuriera'], ['met', 'method', 'co zrobić między sąsiadami']],
      python: R`czasy = {{x_txt}}  #@x
s = sorted(czasy)  #@sort
h = (len(s) - 1) * {{q}} / 100  #@h
i = int(h)  #@sasiad
ulamek = h - i  #@ul
nastepny = s[min(i + 1, len(s) - 1)]  #@sasiad
wynik = s[i] + ulamek * (nastepny - s[i])  #@wyn
print(f"h = {h:.2f}, między {s[i]} a {nastepny}, p{{q}} = {wynik:.2f}")  #@h sasiad wyn
#> h = {{h|2}}, między {{lo}} a {{hi}}, p{{q}} = {{lin|2}}`,
      po: 'To jest metoda <code>linear</code> (domyślna w NumPy, pandas i Excelu PERCENTYL.PRZEDZ.ZAMK). <code>lower</code> bierze lewego sąsiada, <code>higher</code> prawego, <code>nearest</code> bliższego, a <code>midpoint</code> średnią obu.',
    },
    wynika: {
      strefy: [
        { kolor: 'good', gdy: { w: 'q', do: 30 }, html: '<b>Niskie q (p5, p10, p25):</b> najszybsze dostawy, dolna granica „typowego” czasu. Przycinanie dolnego ogona: <code>np.clip(x, p1, p99)</code>.' },
        { kolor: 'mid', gdy: { w: 'q', od: 30, do: 75 }, html: '<b>Środek (p25–p75):</b> typowa dostawa. p50 to mediana, a p25 i p75 to kwartyle — z nich jest pudełko na boxplocie.' },
        { kolor: 'bad', gdy: { w: 'q', od: 75 }, html: '<b>Wysokie q (p90, p95, p99):</b> obietnice dla klientów i limity czasu („95% zapytań w 200 ms”). Przy małych danych zależą od 1–2 najgorszych przypadków, więc licz je na dużej próbie.' },
      ],
      praktyka: '<b>W praktyce DA/ML:</b> <code>df.describe()</code> pokazuje 25%, 50% i 75%; <code>pd.qcut</code> dzieli dane na grupy po równo według kwantyli; <code>RobustScaler</code> skaluje medianą i IQR; reguła IQR wyrzuca wartości odstające; a <code>QuantileRegressor</code> przewiduje percentyl zamiast średniej (np. „czas dostawy, który dotrzymasz w 90%”).',
    },
    zadania: [
      { tresc: '<b>A.</b> Na danych startowych z metodą <code>linear</code> znajdź NAJMNIEJSZE q, przy którym percentyl przekracza 20 min.', warunek: [{ w: 'domyslne', rowne: 1 }, { w: 'liniowa', rowne: 1 }, { w: 'q', rowne: 70 }], stan: 'q {{q}} · p{{q}} = {{wyn|2}} min', ok: 'Przy q = 65 wychodzi 19,7 min, a przy q = 70 już 20,6 min. 20 min to 7. kurier, który stoi na 6/9 drogi, czyli ok. 66,7%.', podpowiedz: 'Przesuwaj q w górę od 50 i patrz na wynik.' },
      { tresc: '<b>B.</b> Ustaw q = 50 (mediana) i przeciągnij JEDNEGO kuriera tak, żeby mediana wzrosła do co najmniej 18 min.', warunek: [{ w: 'q', rowne: 50 }, { w: 'liniowa', rowne: 1 }, { w: 'zmienione', rowne: 1 }, { w: 'wyn', od: 18 }], stan: 'zmienionych kurierów {{zmienione}} · mediana {{wyn|2}} min', ok: 'Pomaga tylko kurier z lewej połowy kolejki przestawiony na prawą stronę środka (np. 16 → 30 daje medianę 19). Najwolniejszy kurier nic nie zmieni — mediana patrzy tylko na środek kolejki.', podpowiedz: 'Mediana to średnia 5. i 6. kuriera w kolejce. Kto musi zmienić miejsce?' },
      { tresc: '<b>C.</b> Posortowane dane: 2, 4, 6, 8, 10. Ile wynosi 30. percentyl w NumPy (metoda linear)?', odpowiedz: 4.4, tolerancja: 0.001, wyjasnienie: 'h = (5 − 1) · 30 / 100 = 1,2. Sąsiedzi to x₍₁₎ = 4 i x₍₂₎ = 6 (liczone od 0). Wynik = 4 + 0,2 · (6 − 4) = 4,4.', podpowiedz: 'Najpierw h = (n − 1) · q / 100, potem punkt na odcinku.' },
    ],
  });
})();
