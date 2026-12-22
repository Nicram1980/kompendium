// ŻYWE WZORY — partia 2, agent 8 (17.12): współliniowość (VIF), Lasso L1 obok Ridge L2, rolling a EWMA, PCA (rzut na PC1).
// Ten sam silnik (js/zywe-wzory.js) i format co js/zywe-wzory-6.js: MODEL (policz + rysunki) + SPEC (teksty, kod, wzór).
// Liczby w „Bibliotece” i „czystym Pythonie” sprawdzane w Pythonie dla siatki ustawień (_dev/narzedzia/testy/zywe-p2-a2/).
(function () {
  'use strict';
  const LK = window.LAB_KOLORY;
  const Z = window.ZyweWzory; if (!Z || !Z.pom) return;
  const { el, pl, py, K, pysum } = Z.pom;
  const R = String.raw, M = Z.MODELE, REJ = window.ZYWE_WZORY = window.ZYWE_WZORY || {};
  // EN: napisy w rysunkach i w policz → _T (data/en/ui-zywe-wzory.js); _F = szablon z {0}, {1}…; EN = kropka itp. Po polsku bez zmian.
  const _T = Z.pom._T || (s => s), _F = (wzor, ...a) => _T(wzor).replace(/\{(\d)\}/g, (m, i) => a[+i]), EN = !!(window.JEZYK && window.JEZYK.en);
  const dodaj = (id, model, mdl, spec) => { M[model] = mdl; REJ[id] = Object.assign({ model }, spec); };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lista = a => '[' + a.join(', ') + ']';
  const txt = (svg, x, y, t, a = {}) => svg.appendChild(el('text', Object.assign({ x, y, class: 'zw-tick' }, a), t));
  const obw = { stroke: K.paper, 'stroke-width': 4, 'paint-order': 'stroke' };   // biała obwódka napisu na liniach
  // te same kroki co w „czystym Pythonie” (sum() z Pythona 3.12 = pysum), żeby liczby zgadzały się co do bitu
  const srodek = a => { const m = pysum(a) / a.length; return a.map(v => v - m); };
  const il = (a, b) => pysum(a.map((v, i) => v * b[i]));
  const bez = (a, k) => a.filter((_, i) => i !== k);

  // ════════════════════ 1. WSPÓŁLINIOWOŚĆ — VIF: 8 mieszkań (metraż, pokoje, odległość od centrum) → cena ════════════════════
  const VF_M = [32, 40, 45, 51, 58, 66, 74, 85], VF_O = [6, 2, 9, 4, 7, 3, 8, 5], VF_C = [310, 420, 350, 440, 450, 560, 500, 640];
  const VF_P = [1, 2, 2, 2, 3, 3, 3, 4], VF_LUZ = [2, 1, 3, 2, 1, 3, 2, 2], VF_BLIZ = [1, 1, 2, 2, 3, 3, 4, 4];
  const VF_N = EN ? ['area', 'rooms', 'distance'] : ['metraż', 'pokoje', 'odległość'];
  // R² cechy t odgadywanej z dwóch innych (a, b), regresja z wyrazem wolnym — jak funkcja vif() w „czystym Pythonie”
  function vfR2(t, a, b) {
    t = srodek(t); a = srodek(a); b = srodek(b);
    const aa = il(a, a), bb = il(b, b), ab = il(a, b), det = aa * bb - ab * ab, at = il(a, t), bt = il(b, t);
    const p = (at * bb - bt * ab) / det, q = (bt * aa - at * ab) / det, res = t.map((v, i) => v - p * a[i] - q * b[i]);
    return 1 - il(res, res) / il(t, t);
  }
  // regresja liniowa z 3 cechami (wyraz wolny przez środkowanie), eliminacja Gaussa
  function vfOls(cols, y) {
    const c = cols.map(srodek), yc = srodek(y), A = [0, 1, 2].map(i => [0, 1, 2].map(j => il(c[i], c[j])).concat(il(c[i], yc)));
    for (let k = 0; k < 3; k++) {
      let p = k; for (let r = k + 1; r < 3; r++) if (Math.abs(A[r][k]) > Math.abs(A[p][k])) p = r;
      [A[k], A[p]] = [A[p], A[k]];
      for (let r = 0; r < 3; r++) if (r !== k) { const f = A[r][k] / A[k][k]; for (let j = k; j < 4; j++) A[r][j] -= f * A[k][j]; }
    }
    return [0, 1, 2].map(i => A[i][3] / A[i][i]);
  }
  // wyznacznik macierzy korelacji: 0 = jedną cechę da się złożyć z pozostałych (wtedy VIF = ∞)
  function vfDet(cols) {
    const c = cols.map(srodek), s = c.map(v => Math.sqrt(il(v, v))); if (s.some(v => v < 1e-9)) return 0;
    const r = (i, j) => il(c[i], c[j]) / (s[i] * s[j]), a = r(0, 1), b = r(0, 2), d = r(1, 2);
    return 1 + 2 * a * b * d - a * a - b * b - d * d;
  }
  // dozwolone ustawienie pokoi: cała tabela i każda tabela bez jednego mieszkania bez pełnej współliniowości
  function vfDobre(p) {
    const cols = [VF_M, p, VF_O]; if (vfDet(cols) < 2e-3) return false;
    for (let k = 0; k < p.length; k++) if (vfDet(cols.map(c => bez(c, k))) < 2e-3) return false;
    return true;
  }

  dodaj('metoda-ml-regresja-poglebienie-4', 'vif', {
    start: () => ({ p: VF_P.slice() }),
    akcje: {
      reset: st => { st.p = VF_P.slice(); },
      luzno: st => { st.p = VF_LUZ.slice(); },
      blizniak: st => { st.p = VF_BLIZ.slice(); },
    },
    policz(st) {
      const p = st.p.slice(), cols = [VF_M, p, VF_O];
      const r2 = [0, 1, 2].map(j => vfR2(cols[j], ...cols.filter((_, i) => i !== j))), vif = r2.map(v => 1 / (1 - v));
      const wagi = vfOls(cols, VF_C), loo = VF_C.map((_, k) => vfOls(cols.map(c => bez(c, k)), bez(VF_C, k)));
      const lo = [0, 1, 2].map(j => Math.min(...loo.map(w => w[j]))), hi = [0, 1, 2].map(j => Math.max(...loo.map(w => w[j])));
      const cm = srodek(VF_M), cp = srodek(p), r_mp = il(cm, cp) / Math.sqrt(il(cm, cm) * il(cp, cp));
      const vmax = Math.max(...vif), jmax = vif.indexOf(vmax), zmienione = p.filter((v, i) => v !== VF_P[i]).length;
      const w = { p, p_txt: lista(p), vif, r2, wagi, loo, lo, hi, r_mp, vmax, nazwa_max: VF_N[jmax], zmienione,
        domyslne: zmienione ? 0 : 1, alarm: vmax > 10 ? 2 : (vmax > 5 ? 1 : 0), pierw1: Math.sqrt(vif[1]) };
      [0, 1, 2].forEach(j => { w['vif' + j] = vif[j]; w['r2_' + j] = r2[j]; w['w' + j] = wagi[j]; w['lo' + j] = lo[j]; w['hi' + j] = hi[j]; w['roz' + j] = hi[j] - lo[j]; });
      w.r2_proc1 = r2[1] * 100; w.nowe_proc1 = (1 - r2[1]) * 100;
      return w;
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560, PADL = mob ? 34 : 44;
        // ── lewy panel: metraż → pokoje (kropki przeciągane w górę / w dół)
        const SW = mob ? W - 16 : Math.round(W * 0.55), S0 = 30, SH = mob ? 190 : 210, SB = S0 + SH;
        const L = PADL, Rr = SW - 10, XMIN = 25, XMAX = 90, sx = v => L + (v - XMIN) / (XMAX - XMIN) * (Rr - L), sy = v => SB - (v - 0.5) / 5 * SH, iy = Y => 0.5 + (SB - Y) / SH * 5;
        txt(svg, L, 12, _T(mob ? 'metraż → pokoje (przeciągnij)' : 'metraż (m²) → pokoje · przeciągnij kropkę'));
        for (let k = 1; k <= 5; k++) { svg.appendChild(el('line', { x1: L, x2: Rr, y1: sy(k), y2: sy(k), stroke: K.line })); txt(svg, L - 6, sy(k) + 4, k, { 'text-anchor': 'end' }); }
        for (let v = 30; v <= 90; v += mob ? 20 : 10) txt(svg, sx(v), SB + 15, v, { 'text-anchor': 'middle' });
        svg.appendChild(el('line', { x1: L, x2: Rr, y1: SB, y2: SB, stroke: K.muted }));
        // prosta „pokoje z metrażu” (sama metraż) — im bliżej kropek, tym większy VIF
        const cm = srodek(VF_M), cp = srodek(w.p), b = il(cm, cp) / il(cm, cm), mp = pysum(w.p) / 8, mm = pysum(VF_M) / 8, f = v => mp + b * (v - mm);
        svg.appendChild(el('line', { x1: sx(XMIN), x2: sx(XMAX), y1: sy(clamp(f(XMIN), 0.5, 5.5)), y2: sy(clamp(f(XMAX), 0.5, 5.5)), stroke: w.alarm === 2 ? K.rust : K.brassD, 'stroke-width': 2, 'stroke-dasharray': '6 4', 'data-cz': 'r2' }));
        txt(svg, L + 6, S0 + 4, 'r = ' + pl(w.r_mp, 2), { 'text-anchor': 'start', class: 'zw-et', ...obw, fill: w.alarm === 2 ? K.rust : K.brassD, 'data-cz': 'r2' });
        w.p.forEach((v, k) => {
          const g = el('g', { class: 'zw-ciagnij', tabindex: 0, role: 'button', 'data-fokus': 'vf' + k, 'aria-label': _F('mieszkanie {0} m²: {1} pok. (strzałki w górę / w dół)', VF_M[k], v) });
          g.appendChild(el('circle', { cx: sx(VF_M[k]), cy: sy(v), r: 8, fill: K.blue, stroke: K.paper, 'stroke-width': 2, 'data-cz': 'p' }));
          const ust = nv => { const q = st.p.slice(); q[k] = clamp(Math.round(nv), 1, 5); if (q[k] !== st.p[k] && vfDobre(q)) st.p = q; };
          api.przeciagaj(g, (X, Y) => ust(iy(Y)));
          api.strzalki(g, d => ust(st.p[k] + d));
          svg.appendChild(g);
        });
        // ── prawy panel (na telefonie pod spodem): słupki VIF z progami 5 i 10
        const BX = mob ? L : SW + 34, BR = W - 12, BY0 = mob ? SB + 44 : 38, BH = mob ? 120 : SH - 8, BB = BY0 + BH;
        const vmaxOs = Math.max(15, Math.ceil(Math.min(w.vmax, 60) / 5) * 5), by = v => BB - Math.min(v, vmaxOs) / vmaxOs * BH;
        txt(svg, BX, BY0 - 12, _T('VIF każdej cechy'));
        [5, 10].forEach(t => { svg.appendChild(el('line', { x1: BX, x2: BR, y1: by(t), y2: by(t), stroke: t === 10 ? K.rust : K.brass, 'stroke-dasharray': '4 4' })); txt(svg, BR, by(t) - 3, t, { 'text-anchor': 'end', fill: t === 10 ? K.rust : K.brassD }); });
        svg.appendChild(el('line', { x1: BX, x2: BR, y1: BB, y2: BB, stroke: K.muted }));
        const bw = (BR - BX) / 3;
        w.vif.forEach((v, j) => {
          const kol = v > 10 ? K.rust : (v > 5 ? K.brass : K.moss), x0 = BX + j * bw + bw * 0.18;
          svg.appendChild(el('rect', { x: x0, y: by(v), width: bw * 0.64, height: BB - by(v), fill: kol, opacity: 0.8, 'data-cz': 'vif' }));
          txt(svg, x0 + bw * 0.32, by(v) - 5, pl(v, 1) + (v > vmaxOs ? '↑' : ''), { 'text-anchor': 'middle', class: 'zw-et', fill: kol === K.brass ? K.brassD : kol, 'data-cz': 'vif' });
          txt(svg, x0 + bw * 0.32, BB + 15, VF_N[j], { 'text-anchor': 'middle' });
        });
        // ── na dole: wagi z 8 wersji danych (za każdym razem bez jednego mieszkania)
        const D0 = (mob ? BB : SB) + 50, rowH = mob ? 48 : 34, ZAK = [[0, 12], [-80, 80], [-30, 0]], DL = mob ? L : 120, DR = W - 16;
        txt(svg, mob ? L : 8, D0 - 14, _T(mob ? 'wagi bez jednego mieszkania (8 razy)' : 'wagi regresji ceny, liczone 8 razy — za każdym razem bez jednego mieszkania'));
        [0, 1, 2].forEach(j => {
          const y = D0 + 12 + j * rowH, [a, c] = ZAK[j], gx = v => DL + (clamp(v, a, c) - a) / (c - a) * (DR - DL);
          svg.appendChild(el('line', { x1: DL, x2: DR, y1: y, y2: y, stroke: K.line, 'stroke-width': 1.5 }));
          if (a < 0 && c > 0) svg.appendChild(el('line', { x1: gx(0), x2: gx(0), y1: y - 9, y2: y + 9, stroke: K.muted }));
          txt(svg, DL, y + 17, pl(a), { 'text-anchor': 'start' }); txt(svg, DR, y + 17, pl(c), { 'text-anchor': 'end' });
          svg.appendChild(el('rect', { x: gx(w.lo[j]), y: y - 6, width: Math.max(2, gx(w.hi[j]) - gx(w.lo[j])), height: 12, rx: 3, fill: w.vif[j] > 10 ? LK.a('czerwony', 0.25) : LK.a('zielony', 0.22), 'data-cz': 'waga' }));
          w.loo.forEach(ww => svg.appendChild(el('circle', { cx: gx(ww[j]), cy: y, r: 3.5, fill: w.vif[j] > 10 ? K.rust : K.moss, opacity: 0.85, 'data-cz': 'waga' })));
          svg.appendChild(el('line', { x1: gx(w.wagi[j]), x2: gx(w.wagi[j]), y1: y - 10, y2: y + 10, stroke: K.ink, 'stroke-width': 2.5 }));
          txt(svg, mob ? DR : DL - 8, mob ? y - 10 : y + 4, VF_N[j] + ': ' + pl(w.lo[j], 1) + '…' + pl(w.hi[j], 1), { 'text-anchor': 'end', class: 'zw-et', fill: w.vif[j] > 10 ? K.rust : K.ink, 'data-cz': 'waga' });
        });
        api.rozmiar(W, D0 + 12 + 3 * rowH);
      },
    },
  }, {
    takze: [],
    zajawka: 'pokoje idą w parze z metrażem: VIF = 1 / (1 − R²) rośnie, a wagi regresji skaczą, gdy z danych wypadnie jedno mieszkanie',
    lead: 'Chcesz wiedzieć, ile do ceny mieszkania dokłada metraż, a ile liczba pokoi. Kłopot: duże mieszkania mają więcej pokoi. Obie cechy mówią prawie to samo, więc model nie wie, której przypisać zasługę. VIF mierzy, jak bardzo cecha powtarza pozostałe.',
    przewidz: { pytanie: 'Pokoje rosną razem z metrażem. Usuwamy z danych jedno mieszkanie i liczymy regresję od nowa. Co stanie się z wagą pokoi?', opcje: ['prawie nic', 'może zmienić się bardzo mocno', 'spadnie dokładnie do zera'], poprawna: 1,
      ustaw: { p: VF_P },
      wyjasnienie: 'VIF pokoi wynosi {{vif1|1}}. Zależnie od tego, które mieszkanie wypadnie, waga pokoi skacze od {{lo1|1}} do {{hi1|1}} tys. zł. Odległość od centrum ma VIF {{vif2|1}} i jej waga prawie stoi w miejscu.' },
    obraz_tytul: 'przeciągaj kropki pokoi; patrz na VIF i na wagi',
    obraz_opis: 'Po lewej metraż i liczba pokoi 8 mieszkań z prostą dopasowaną do kropek. Obok słupki VIF trzech cech z progami 5 i 10. Na dole wagi regresji ceny policzone 8 razy, za każdym razem bez jednego mieszkania',
    podpis: '<b class="k-niebieski">Niebieska kropka</b> = jedno mieszkanie; przeciągnij ją, żeby zmienić liczbę pokoi. Przerywana prosta pokazuje, jak dobrze metraż zgaduje pokoje. Słupki: <b class="k-zielony">VIF poniżej 5</b>, <b class="k-zloty-ciemny">5–10</b>, <b class="k-czerwony">powyżej 10</b>. Na dole kropki = wagi z 8 wersji danych (bez jednego mieszkania), czarna kreska = waga ze wszystkich.',
    kontrolki: [
      { typ: 'przycisk', akcja: 'luzno', etykieta: 'pokoje bez związku z metrażem' },
      { typ: 'przycisk', akcja: 'blizniak', etykieta: 'pokoje prawie jak metraż' },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ wróć do początku' },
    ],
    liczby: [
      { et: 'VIF pokoi', w: '{{vif1|2}}', pod: 'R² pokoi z innych cech = {{r2_1|3}}', cz: 'vif' },
      { et: 'VIF metrażu · odległości', w: '{{vif0|2}} · {{vif2|2}}', pod: 'największy: {{nazwa_max}}', cz: 'vif' },
      { et: 'waga pokoi bez jednego mieszkania', w: '{{lo1|1}} … {{hi1|1}}', pod: 'ze wszystkich: {{w1|1}} tys. zł za pokój', cz: 'waga' },
      { et: 'waga odległości bez jednego mieszkania', w: '{{lo2|1}} … {{hi2|1}}', pod: 'ze wszystkich: {{w2|1}} tys. zł za km', cz: 'waga' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'alarm', rowne: 2 }, kolor: 'bad', tekst: '<b>Silna współliniowość: największy VIF ma {{nazwa_max}} ({{vmax|1}}).</b> Pokoje da się odgadnąć z innych cech w {{r2_proc1|0}}%. Wagi regresji są niepewne: waga pokoi skacze od {{lo1|1}} do {{hi1|1}}, gdy wypadnie jedno mieszkanie.' },
        { gdy: { w: 'alarm', rowne: 1 }, kolor: 'mid', tekst: '<b>Uwaga: największy VIF ma {{nazwa_max}} ({{vmax|1}}).</b> To jeszcze nie alarm, ale cechy wyraźnie się powtarzają. Waga pokoi waha się od {{lo1|1}} do {{hi1|1}}.' },
        { kolor: 'good', tekst: '<b>Cechy mówią każda co innego: największy VIF to {{vmax|1}}.</b> Wagi są stabilne. Bez jednego mieszkania waga odległości zostaje między {{lo2|1}} a {{hi2|1}}.' },
      ],
      akapity: [
        '<b>Sens.</b> VIF pyta: jak dobrze odgadnę tę cechę z POZOSTAŁYCH cech? Dla pokoi R² = {{r2_1|3}}, czyli {{r2_proc1|0}}% różnic w pokojach wynika z metrażu i odległości. Nowej informacji zostaje tylko {{nowe_proc1|0}}%.',
        '<b>Liczba.</b> VIF = 1 / (1 − R²) = 1 / {{nowe_proc1|0}}% = {{vif1|2}}. VIF 1 znaczy „cecha niezależna”. VIF 10 znaczy, że 90% cechy powtarza inne.',
        '<b>Co psuje.</b> VIF mówi, ile razy rośnie wariancja wagi. Rozrzut wagi rośnie więc ok. √VIF razy, tu ok. {{pierw1|1}} razy. Dlatego waga pokoi waha się od {{lo1|1}} do {{hi1|1}} tys. zł, choć dane zmieniły się o jedno mieszkanie.',
        '<b>Czego współliniowość nie psuje.</b> Przewidywania ceny zostają dobre. Model trafia w ceny, tylko nie umie podzielić zasługi między bliźniacze cechy. Kłopot jest wtedy, gdy chcesz CZYTAĆ wagi.',
      ],
    },
    biblioteka: {
      intro: 'VIF w statsmodels: <code>variance_inflation_factor</code> dla każdej kolumny (z kolumną <code>const</code>). Potem 8 regresji, za każdym razem bez jednego mieszkania:',
      kod: R`import pandas as pd
import statsmodels.api as sm
from statsmodels.stats.outliers_influence import variance_inflation_factor
from sklearn.linear_model import LinearRegression

X = pd.DataFrame({
    "metraz": [32, 40, 45, 51, 58, 66, 74, 85],
    "pokoje": {{p_txt}},  #@p
    "odleglosc": [6, 2, 9, 4, 7, 3, 8, 5],
})
cena = pd.Series([310, 420, 350, 440, 450, 560, 500, 640])
X_const = sm.add_constant(X)  # VIF liczy się z kolumną const
for i, cecha in enumerate(X.columns, start=1):
    vif = variance_inflation_factor(X_const.values, i)  #@vif
    print(f"{cecha}: VIF = {vif:.2f}")  #@vif
#> metraz: VIF = {{vif0|2}}
#> pokoje: VIF = {{vif1|2}}
#> odleglosc: VIF = {{vif2|2}}
wagi = []
for k in X.index:  # 8 razy: dane bez mieszkania nr k
    model = LinearRegression().fit(X.drop(index=k), cena.drop(index=k))
    wagi.append(model.coef_)  #@waga
wagi = pd.DataFrame(wagi, columns=X.columns)
for cecha in X.columns:
    najmniej, najwiecej = wagi[cecha].min(), wagi[cecha].max()
    print(f"{cecha}: waga od {najmniej:.1f} do {najwiecej:.1f}")  #@waga
#> metraz: waga od {{lo0|1}} do {{hi0|1}}
#> pokoje: waga od {{lo1|1}} do {{hi1|1}}
#> odleglosc: waga od {{lo2|1}} do {{hi2|1}}`,
      opis: 'Kolumna <code>const</code> to wyraz wolny, nie cecha — jej VIF pomijamy (dlatego <code>start=1</code>). Typowe progi: VIF &gt; 5 — uwaga, VIF &gt; 10 — poważna współliniowość. Co robić: usuń jedną z bliźniaczych cech, połącz je w jedną (np. metraż na pokój) albo użyj <code>Ridge</code>, który dzieli wagę między podobne cechy.',
    },
    wzor: {
      intro: 'Dla każdej cechy j robisz osobną regresję: cecha j z pozostałych cech. Jej R² wstawiasz do wzoru:',
      tex: [R`\cz{vif}{\mathrm{VIF}_j} = \frac{1}{1 - \cz{r2}{R_j^2}}, \qquad \cz{r2}{R_j^2} = 1 - \frac{\sum_i (x_{ij} - \hat{x}_{ij})^2}{\sum_i (x_{ij} - \bar{x}_j)^2}`,
        R`\cz{vif}{\mathrm{VIF}_{\text{pokoje}}} = \frac{1}{1 - {{r2_1|3}}} = {{vif1|2}}`],
      legenda: [['p', R`x_{ij}`, 'liczba pokoi mieszkania i (niebieska kropka)'], ['r2', R`R_j^2`, 'jak dobrze inne cechy odgadują cechę j (przerywana prosta)'],
        ['vif', R`\mathrm{VIF}_j`, 'ile razy rośnie wariancja wagi cechy j (słupki)'], ['waga', R`w_j`, 'waga cechy w regresji ceny (kropki na dole)']],
      python: R`metraz = [32, 40, 45, 51, 58, 66, 74, 85]
pokoje = {{p_txt}}  #@p
odleglosc = [6, 2, 9, 4, 7, 3, 8, 5]


def srodek(kolumna):
    srednia = sum(kolumna) / len(kolumna)
    return [v - srednia for v in kolumna]


def iloczyn(a, b):
    return sum(x * y for x, y in zip(a, b))


def vif(cel, inna1, inna2):
    t, a, b = srodek(cel), srodek(inna1), srodek(inna2)
    aa, bb, ab = iloczyn(a, a), iloczyn(b, b), iloczyn(a, b)
    wyznacznik = aa * bb - ab * ab
    waga1 = (iloczyn(a, t) * bb - iloczyn(b, t) * ab) / wyznacznik
    waga2 = (iloczyn(b, t) * aa - iloczyn(a, t) * ab) / wyznacznik
    reszty = [ti - waga1 * ai - waga2 * bi for ti, ai, bi in zip(t, a, b)]
    r2 = 1 - iloczyn(reszty, reszty) / iloczyn(t, t)  #@r2
    return 1 / (1 - r2)  #@vif


print(f"metraz: {vif(metraz, pokoje, odleglosc):.2f}")  #@vif
print(f"pokoje: {vif(pokoje, metraz, odleglosc):.2f}")  #@vif
print(f"odleglosc: {vif(odleglosc, metraz, pokoje):.2f}")  #@vif
#> metraz: {{vif0|2}}
#> pokoje: {{vif1|2}}
#> odleglosc: {{vif2|2}}`,
      po: 'Funkcja <code>vif</code> to zwykła regresja z dwiema cechami: waga1 i waga2 to wagi, reszty to pomyłki. Przy dwóch cechach w modelu R² = r², więc VIF = 1 / (1 − r²). Statsmodels robi to samo dla dowolnej liczby kolumn.',
    },
    wynika: {
      strefy: [
        { kolor: 'good', gdy: { w: 'vmax', do: 5 }, html: '<b>VIF poniżej 5:</b> cechy wnoszą każda coś swojego. Wagi możesz czytać i porównywać.' },
        { kolor: 'mid', gdy: { w: 'vmax', od: 5, do: 10 }, html: '<b>VIF 5–10:</b> cechy wyraźnie się powtarzają. Wagi czytaj ostrożnie i sprawdzaj ich przedziały ufności.' },
        { kolor: 'bad', gdy: { w: 'vmax', od: 10 }, html: '<b>VIF powyżej 10:</b> wagi skaczą i mogą mieć nawet zły znak. Usuń albo połącz bliźniacze cechy, albo użyj Ridge.' },
      ],
      praktyka: '<b>W praktyce DA/ML:</b> VIF sprawdzasz przed czytaniem wag regresji (<code>statsmodels</code> OLS, raporty „co wpływa na cenę”). Do samego przewidywania współliniowość szkodzi mało. Szybki podgląd par daje <code>df.corr()</code>, ale VIF łapie też cechę złożoną z kilku innych naraz. Pomaga <a class="analiza-xlink" data-id="metoda-ml-regularyzacja-1">Ridge</a>, a <a class="analiza-xlink" data-id="metoda-ml-regularyzacja-2">Lasso</a> z dwóch bliźniaczych cech zostawia zwykle jedną.',
    },
    zadania: [
      { tresc: '<b>A.</b> Zmień liczbę pokoi w najwyżej 3 mieszkaniach (bez przycisków), tak żeby VIF pokoi spadł poniżej 2.', warunek: [{ w: 'zmienione', do: 4 }, { w: 'vif1', do: 2 }], stan: 'zmienionych mieszkań {{zmienione}} · VIF pokoi {{vif1|2}}', ok: 'Pokoje przestały iść krok w krok z metrażem. Zobacz, jak zwęził się rozrzut wag na dole.', podpowiedz: 'Daj małemu mieszkaniu dużo pokoi, a dużemu mało.' },
      { tresc: '<b>B.</b> Doprowadź do VIF metrażu powyżej 30. Jak szeroki jest teraz rozrzut wagi pokoi?', warunek: { w: 'vif0', od: 30 }, stan: 'VIF metrażu {{vif0|1}} · waga pokoi od {{lo1|1}} do {{hi1|1}}', ok: 'Przy takim VIF waga pokoi może mieć nawet zły znak — nie da się jej czytać.', podpowiedz: 'Ustaw pokoje tak, żeby rosły równo z metrażem: 1, 1, 2, 2, 3, 3, 4, 4.' },
      { tresc: '<b>C.</b> Cechę „pokoje” odgadujesz z pozostałych cech z R² = 0,8. Ile wynosi jej VIF?', odpowiedz: 5, tolerancja: 0.001, wyjasnienie: 'VIF = 1 / (1 − 0,8) = 1 / 0,2 = 5. Tylko 20% tej cechy to nowa informacja.', podpowiedz: 'VIF = 1 / (1 − R²).' },
    ],
  });

  // ════════════════════ 2. LASSO (L1) obok RIDGE (L2) — 8 dni budki z lodami: temperatura, słońce, wiatr → porcje ════════════════════
  const LA_T = [18, 22, 25, 20, 28, 30, 24, 27], LA_S = [6, 5, 9, 4, 8, 11, 10, 7], LA_W = [12, 8, 15, 10, 9, 14, 11, 7], LA_Y = [53, 64, 73, 54, 81, 89, 75, 79];
  const LA_ALFY = [0.01, 0.1, 0.3, 0.5, 1, 2, 3, 5, 7, 10, 15];
  const LA_N = EN ? ['temperature', 'sun', 'wind'] : ['temperatura', 'słońce', 'wiatr'];
  const laStd = k => { const n = k.length, m = pysum(k) / n, s = Math.pow(pysum(k.map(v => (v - m) ** 2)) / n, 0.5); return k.map(v => (v - m) / s); };
  const LA_X = [LA_T, LA_S, LA_W].map(laStd), LA_MY = pysum(LA_Y) / 8;
  // spadek po współrzędnych z miękkim progowaniem — te same kroki co w „czystym Pythonie” (1000 przejść)
  function laLasso(alpha, przejsc = 1000) {
    const n = 8, w = [0, 0, 0]; let r = LA_Y.map(v => v - LA_MY);
    for (let s = 0; s < przejsc; s++) for (let j = 0; j < 3; j++) {
      const x = LA_X[j], rho = pysum(x.map((v, i) => v * (r[i] + w[j] * v))) / n, nowa = Math.max(Math.abs(rho) - alpha, 0) * (rho > 0 ? 1 : -1);
      r = r.map((v, i) => v - (nowa - w[j]) * x[i]); w[j] = nowa;
    }
    return w;
  }
  // szybka wersja do rysowania ścieżki (ciepły start, stop przy małej zmianie)
  function laSciezka(alfy) {
    const w = [0, 0, 0], r = LA_Y.map(v => v - LA_MY), out = [];
    for (const a of alfy) {
      for (let s = 0; s < 500; s++) { let zm = 0;
        for (let j = 0; j < 3; j++) { const x = LA_X[j]; let rho = 0; for (let i = 0; i < 8; i++) rho += x[i] * (r[i] + w[j] * x[i]); rho /= 8;
          const nowa = Math.sign(rho) * Math.max(Math.abs(rho) - a, 0), d = nowa - w[j]; if (d) { for (let i = 0; i < 8; i++) r[i] -= d * x[i]; w[j] = nowa; zm = Math.max(zm, Math.abs(d)); } }
        if (zm < 1e-10) break; }
      out.push(w.slice());
    }
    return out;
  }
  // Ridge(alpha = 2·n·α): ta sama strata co Lasso, tylko w² zamiast |w| — rozwiązanie z równania (XᵀX + 2nα·I)w = Xᵀy
  function laRidge(alpha) {
    const yc = LA_Y.map(v => v - LA_MY), A = [0, 1, 2].map(i => [0, 1, 2].map(j => il(LA_X[i], LA_X[j]) + (i === j ? 16 * alpha : 0)).concat(il(LA_X[i], yc)));
    for (let k = 0; k < 3; k++) for (let r = 0; r < 3; r++) if (r !== k) { const f = A[r][k] / A[k][k]; for (let j = k; j < 4; j++) A[r][j] -= f * A[k][j]; }
    return [0, 1, 2].map(i => A[i][3] / A[i][i]);
  }
  const laPrzew = w => LA_Y.map((_, i) => LA_MY + w[0] * LA_X[0][i] + w[1] * LA_X[1][i] + w[2] * LA_X[2][i]);

  dodaj('metoda-ml-regularyzacja-2', 'lasso', {
    start: () => ({ alpha: 0.3, ridge: 1 }),
    akcje: { reset: st => { st.alpha = 0.3; st.ridge = 1; } },
    policz(st) {
      const alpha = +st.alpha, w = laLasso(alpha), wr = laRidge(alpha), prz = laPrzew(w), prr = laPrzew(wr);
      const sse = pysum(LA_Y.map((v, i) => (v - prz[i]) ** 2)), sst = pysum(LA_Y.map(v => (v - LA_MY) ** 2));
      const blad = sse / 16, kara = alpha * pysum(w.map(Math.abs)), zera = w.filter(v => v === 0).length;
      const sser = pysum(LA_Y.map((v, i) => (v - prr[i]) ** 2)), kara_r = alpha * pysum(wr.map(v => v * v));
      const o = { alpha, w, wr, blad, kara, strata: blad + kara, zera, r2: 1 - sse / sst, r2r: 1 - sser / sst, blad_r: sser / 16, kara_r,
        zera_r: wr.filter(v => Math.abs(v) < 1e-12).length, ridge_alpha: 16 * alpha, ridge: +st.ridge,
        zostaly: w.map((v, j) => v !== 0 ? LA_N[j] : null).filter(Boolean).join(', ') || '—', suma_abs: pysum(w.map(Math.abs)) };
      [0, 1, 2].forEach(j => { o['w' + j] = w[j]; o['wr' + j] = wr[j]; });
      return o;
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560, L = mob ? 36 : 48, PW = mob ? W - 12 : Math.round(W * 0.64), Rr = PW - 8, T = 26, H1 = mob ? 210 : 250, B = T + H1;
        const lmin = Math.log10(0.008), lmax = Math.log10(20), sx = a => L + (Math.log10(a) - lmin) / (lmax - lmin) * (Rr - L);
        const ymin = -2, ymax = 11, sy = v => B - (clamp(v, ymin, ymax) - ymin) / (ymax - ymin) * H1;
        const KOL = [K.blue, LK.pomaranczowy, LK.turkusowy];
        txt(svg, L, 12, _T(mob ? 'ścieżka wag (oś alpha: log)' : 'ścieżka wag: każda linia to waga jednej cechy dla rosnącego alpha (skala log)'));
        for (let v = 0; v <= 10; v += 2) { svg.appendChild(el('line', { x1: L, x2: Rr, y1: sy(v), y2: sy(v), stroke: v ? K.line : K.muted, 'stroke-width': v ? 1 : 1.5 })); txt(svg, L - 6, sy(v) + 4, v, { 'text-anchor': 'end' }); }
        [0.01, 0.1, 1, 10].forEach(a => txt(svg, sx(a), B + 15, pl(a), { 'text-anchor': 'middle' }));
        txt(svg, Rr, B + 30, 'alpha →', { 'text-anchor': 'end' });
        const alfy = []; for (let k = 0; k <= 160; k++) alfy.push(Math.pow(10, lmin + (lmax - lmin) * k / 160));
        const sc = laSciezka(alfy);
        [0, 1, 2].forEach(j => {
          if (+st.ridge) svg.appendChild(el('path', { d: alfy.map((a, k) => (k ? 'L' : 'M') + sx(a).toFixed(1) + ' ' + sy(laRidge(a)[j]).toFixed(1)).join(''), fill: 'none', stroke: KOL[j], 'stroke-width': 1.6, 'stroke-dasharray': '5 4', opacity: 0.75, 'data-cz': 'l2' }));
          svg.appendChild(el('path', { d: alfy.map((a, k) => (k ? 'L' : 'M') + sx(a).toFixed(1) + ' ' + sy(sc[k][j]).toFixed(1)).join(''), fill: 'none', stroke: KOL[j], 'stroke-width': 2.6, 'data-cz': 'w' }));
          const kz = sc.findIndex((v, k) => v[j] === 0 && sc.slice(k).every(u => u[j] === 0));   // miejsce, gdzie Lasso zeruje wagę
          if (kz > 0) svg.appendChild(el('circle', { cx: sx(alfy[kz]), cy: sy(0), r: 4.5, fill: K.paper, stroke: KOL[j], 'stroke-width': 2, 'data-cz': 'kara' }));
        });
        // etykiety linii przy lewym brzegu (rozsunięte)
        const ety = [0, 1, 2].map(j => [sy(sc[0][j]), j]).sort((a, b) => a[0] - b[0]); for (let k = 1; k < 3; k++) if (ety[k][0] - ety[k - 1][0] < 13) ety[k][0] = ety[k - 1][0] + 13;
        ety.forEach(([y, j]) => txt(svg, L + 4, y - 5, LA_N[j], { class: 'zw-et', fill: KOL[j], ...obw }));
        // Twoje alpha: pionowa kreska (przeciągana w lewo / w prawo)
        const ax = sx(w.alpha), g = el('g', { class: 'zw-ciagnij', tabindex: 0, role: 'slider', 'data-fokus': 'la', 'aria-label': _F('alpha = {0} (przeciągnij albo strzałki)', pl(w.alpha)), 'aria-valuenow': w.alpha });
        g.appendChild(el('rect', { x: ax - 9, y: T - 4, width: 18, height: H1 + 8, fill: 'transparent' }));
        g.appendChild(el('line', { x1: ax, x2: ax, y1: T, y2: B, stroke: K.brassD, 'stroke-width': 2, 'stroke-dasharray': '6 4', 'data-cz': 'alpha' }));
        g.appendChild(el('circle', { cx: ax, cy: T, r: 7, fill: K.brass, stroke: K.paper, 'stroke-width': 2, 'data-cz': 'alpha' }));
        const naj = X => { const a = Math.pow(10, lmin + (X - L) / (Rr - L) * (lmax - lmin)); return LA_ALFY.reduce((b, v) => Math.abs(Math.log(v / a)) < Math.abs(Math.log(b / a)) ? v : b); };
        api.przeciagaj(g, X => { st.alpha = naj(X); });
        api.strzalki(g, d => { const i = LA_ALFY.indexOf(+st.alpha); st.alpha = LA_ALFY[clamp((i < 0 ? 0 : i) + d, 0, LA_ALFY.length - 1)]; });
        svg.appendChild(g);
        [0, 1, 2].forEach(j => svg.appendChild(el('circle', { cx: ax, cy: sy(w.w[j]), r: 5, fill: KOL[j], stroke: K.paper, 'stroke-width': 1.5, 'data-cz': 'w' })));
        txt(svg, ax + (ax > Rr - 100 ? -12 : 12), T + 4, 'alpha = ' + pl(w.alpha), { 'text-anchor': ax > Rr - 100 ? 'end' : 'start', class: 'zw-et', fill: K.brassD, ...obw, 'data-cz': 'alpha' });
        // ── słupki: wagi teraz — Lasso (pełne) i Ridge (jasne)
        const BX = mob ? L : PW + 26, BR = W - 10, BY0 = mob ? B + 62 : T + 10, BH = mob ? 120 : H1 - 30, bz = BY0 + BH * (ymax / (ymax - ymin)), bs = BH / (ymax - ymin);
        txt(svg, BX, BY0 - 10, _T(+st.ridge ? 'wagi teraz: L1 | L2' : 'wagi teraz: L1 (Lasso)'));
        svg.appendChild(el('line', { x1: BX, x2: BR, y1: bz, y2: bz, stroke: K.muted }));
        const kw = (BR - BX) / 3;
        [0, 1, 2].forEach(j => {
          const x0 = BX + j * kw + kw * 0.12, bw = kw * (+st.ridge ? 0.36 : 0.6), v = w.w[j], vr = w.wr[j];
          if (v !== 0) svg.appendChild(el('rect', { x: x0, y: Math.min(bz, bz - v * bs), width: bw, height: Math.abs(v * bs), fill: KOL[j], 'data-cz': 'w' }));
          else svg.appendChild(el('line', { x1: x0, x2: x0 + bw, y1: bz, y2: bz, stroke: KOL[j], 'stroke-width': 4, 'data-cz': 'kara' }));
          txt(svg, x0 + bw / 2, (v >= 0 ? bz - v * bs : bz) - 5, v === 0 ? '0' : pl(v, 1), { 'text-anchor': 'middle', class: 'zw-et', fill: KOL[j], ...obw, 'data-cz': 'w' });
          let dol = bz + Math.max(0, -v * bs);   // najniższy punkt słupków tej cechy — pod nim nazwa
          if (+st.ridge) {
            const x1 = x0 + bw + 3, h = Math.abs(vr * bs);
            svg.appendChild(el('rect', { x: x1, y: Math.min(bz, bz - vr * bs), width: bw, height: Math.max(1, h), fill: KOL[j], opacity: 0.35, stroke: KOL[j], 'stroke-dasharray': '3 2', 'data-cz': 'l2' }));
            // ujemna waga Ridge: liczba POD słupkiem, żeby nie zlewała się z liczbą Lasso nad zerem
            txt(svg, x1 + bw / 2, vr >= 0 ? bz - h - 5 : bz + h + 12, pl(vr, 1), { 'text-anchor': 'middle', fill: KOL[j], ...obw, 'data-cz': 'l2' });
            if (vr < 0) dol = Math.max(dol, bz + h + 14);
          }
          txt(svg, x0 + kw * 0.38, dol + 16, LA_N[j], { 'text-anchor': 'middle', fill: KOL[j] });
        });
        api.rozmiar(W, mob ? bz + 2 * bs + 46 : Math.max(B + 36, bz + 2 * bs + 46));
      },
    },
  }, {
    takze: ['metoda-ml-lasso-cv', 'metoda-slownik-idiomy-regularyzacja-1'],
    zajawka: 'budka z lodami: Lasso (kara α·Σ|w|) zeruje słabe wagi jedna po drugiej, Ridge (α·Σw²) tylko je kurczy',
    lead: 'Budka z lodami przez 8 dni zapisuje temperaturę, godziny słońca i wiatr. Które z nich naprawdę wpływają na sprzedaż? Lasso odpowiada samo: wagi niepotrzebnych cech ustawia na dokładnie 0. Ridge też ściska wagi, ale żadnej nie wyzeruje.',
    przewidz: { pytanie: 'Zwiększasz alpha w Lasso. Która waga pierwsza spadnie dokładnie do zera?', opcje: ['temperatura — ma największą wagę', 'wiatr — prawie nic nie wnosi', 'wszystkie naraz'], poprawna: 1,
      ustaw: { alpha: 1 },
      wyjasnienie: 'Przy alpha = 1 wiatr ma już wagę 0, a temperatura {{w0|2}} i słońce {{w1|2}} zostały. Wiatr wypada przy alpha ≈ 0,63, słońce przy ≈ 4,58, temperatura dopiero przy ≈ 11,87. Najpierw znika cecha, która najmniej pomaga.' },
    obraz_tytul: 'przesuwaj alpha (suwak albo złotą kreskę)',
    obraz_opis: 'Ścieżka wag Lasso i Ridge dla rosnącego alpha (oś logarytmiczna) z zaznaczonymi miejscami, w których Lasso zeruje wagę; obok słupki obecnych wag Lasso i Ridge dla trzech cech',
    podpis: 'Ciągłe linie = wagi <b>Lasso (L1)</b>, przerywane = <b>Ridge (L2)</b> z tą samą skalą kary. Kółko na zerze = miejsce, w którym Lasso wyłącza cechę. <b class="k-zloty-ciemny">Złota kreska</b> = Twoje alpha; możesz ją przeciągać. Po prawej (na telefonie pod spodem) obecne wagi: pełne słupki Lasso, jasne Ridge.',
    kontrolki: [
      { param: 'alpha', typ: 'suwak', wartosci: LA_ALFY, wartosc: 0.3, etykieta: 'alpha (siła kary)' },
      { param: 'ridge', typ: 'pole', etykieta: 'pokaż Ridge (L2) dla porównania', wartosc: 1 },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ wróć do początku' },
    ],
    liczby: [
      { et: 'wagi Lasso', w: '{{w0|2}} · {{w1|2}} · {{w2|2}}', pod: 'temperatura · słońce · wiatr; zer: {{zera}} z 3', cz: 'w' },
      { et: 'wagi Ridge', w: '{{wr0|2}} · {{wr1|2}} · {{wr2|2}}', pod: 'Ridge(alpha = {{ridge_alpha|2}}); zer: {{zera_r}}', cz: 'l2' },
      { et: 'strata Lasso', w: '{{strata|3}}', pod: 'błąd {{blad|3}} + kara {{kara|3}}', cz: 'kara' },
      { et: 'R² Lasso', w: '{{r2|3}}', pod: 'Ridge: {{r2r|3}}' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'zera', rowne: 0 }, kolor: 'mid', tekst: '<b>Kara jeszcze nic nie wyłączyła.</b> Wszystkie trzy wagi żyją, nawet wiatr ({{w2|2}}). Przy tak małym alpha Lasso to prawie zwykła regresja.' },
        { gdy: { w: 'zera', rowne: 1 }, kolor: 'good', tekst: '<b>Lasso wyrzuciło wiatr — waga dokładnie 0.</b> Zostały temperatura ({{w0|2}}) i słońce ({{w1|2}}), a R² wciąż wynosi {{r2|3}}. Ridge przy tej samej karze trzyma wiatr na {{wr2|2}}.' },
        { gdy: { w: 'zera', rowne: 2 }, kolor: 'mid', tekst: '<b>Została jedna cecha: {{zostaly}}.</b> Model jest bardzo prosty, ale R² spadło do {{r2|3}}. Słońce też pomagało, tylko słabiej niż temperatura.' },
        { kolor: 'bad', tekst: '<b>Wszystkie wagi = 0.</b> Kara jest tak duża, że model przewiduje samą średnią sprzedaż (R² = 0). To niedouczenie.' },
      ],
      akapity: [
        '<b>Sens.</b> Lasso szuka wag z najmniejszą stratą = błąd + α · (|w₁| + |w₂| + |w₃|). Każda waga różna od zera kosztuje. Jeśli cecha poprawia błąd mniej, niż kosztuje, Lasso ustawia jej wagę na 0.',
        '<b>Dlaczego dokładnie 0.</b> Kara |w| rośnie tak samo stromo przy samym zerze, jak daleko od niego. Słaba cecha nie ma czym „zapłacić” nawet za maleńką wagę. Kara w² przy zerze jest prawie płaska, więc Ridge zostawia małą wagę zamiast zera.',
        '<b>Co widać.</b> Teraz alpha = {{alpha}}: Lasso daje {{w0|2}}, {{w1|2}} i {{w2|2}} (zer: {{zera}}). Ridge daje {{wr0|2}}, {{wr1|2}} i {{wr2|2}}. Na ścieżce linie Lasso dochodzą do zera i tam zostają, a linie Ridge tylko się do niego zbliżają.',
        '<b>Uwaga.</b> Cechy są wystandaryzowane, bo kara zależy od skali. Waga 0 znaczy „przy tej karze nie opłaca się”, a nie „nie ma wpływu”. Z dwóch podobnych cech Lasso często zostawia jedną, prawie przypadkowo.',
      ],
    },
    biblioteka: {
      intro: 'W scikit-learn: <code>StandardScaler</code>, potem <code>Lasso</code>. Ridge dostaje alpha × 2n, żeby kara miała tę samą skalę co w Lasso:',
      kod: R`import numpy as np
from sklearn.linear_model import Lasso, Ridge
from sklearn.preprocessing import StandardScaler

temperatura = [18, 22, 25, 20, 28, 30, 24, 27]
slonce = [6, 5, 9, 4, 8, 11, 10, 7]
wiatr = [12, 8, 15, 10, 9, 14, 11, 7]
lody = np.array([53, 64, 73, 54, 81, 89, 75, 79])
cechy = np.column_stack([temperatura, slonce, wiatr])
X = StandardScaler().fit_transform(cechy)
alpha = {{alpha|py}}  #@alpha
lasso = Lasso(alpha=alpha, tol=1e-10, max_iter=100_000).fit(X, lody)  #@w
print("Lasso:", ", ".join(f"{w:.2f}" for w in lasso.coef_))  #@w
#> Lasso: {{w0|2}}, {{w1|2}}, {{w2|2}}
print("wag równych 0:", (lasso.coef_ == 0).sum())  #@kara
#> wag równych 0: {{zera}}
ridge = Ridge(alpha=2 * len(lody) * alpha).fit(X, lody)  #@l2
print("Ridge:", ", ".join(f"{w:.2f}" for w in ridge.coef_))  #@l2
#> Ridge: {{wr0|2}}, {{wr1|2}}, {{wr2|2}}
blad = ((lody - lasso.predict(X)) ** 2).mean() / 2  #@mse
kara = alpha * np.abs(lasso.coef_).sum()  #@kara
print(f"błąd {blad:.3f} + kara {kara:.3f} = strata {blad + kara:.3f}")
#> błąd {{blad|3}} + kara {{kara|3}} = strata {{strata|3}}`,
      opis: '<code>tol=1e-10</code> i duże <code>max_iter</code> każą liczyć dokładniej niż domyślnie, żeby wynik zgadzał się co do setnych. Przy domyślnych ustawieniach i trudnych danych Lasso zgłasza <code>ConvergenceWarning</code> — wtedy zwiększ <code>max_iter</code>. Alpha dobiera <code>LassoCV</code>, a mieszankę L1 i L2 daje <code>ElasticNet</code>.',
    },
    wzor: {
      intro: 'Strata Lasso w scikit-learn. Błąd to połowa średniego kwadratu pomyłki, kara to suma wartości bezwzględnych wag:',
      tex: [R`\text{strata} = \cz{mse}{\frac{1}{2n}\sum_i (y_i - \hat{y}_i)^2} + \cz{alpha}{\alpha}\cdot\cz{kara}{\sum_j |w_j|} = {{blad|3}} + {{alpha}}\cdot {{suma_abs|3}} = {{strata|3}}`,
        R`\cz{w}{w_j} = \operatorname{znak}(\rho_j)\cdot\max\left(|\rho_j| - \cz{alpha}{\alpha},\ 0\right)`],
      legenda: [['mse', R`\tfrac{1}{2n}\sum (y_i-\hat{y}_i)^2`, 'błąd: jak bardzo model myli się w sprzedaży'], ['alpha', R`\alpha`, 'siła kary — suwak i złota kreska'],
        ['kara', R`\sum |w_j|`, 'suma wag bez znaku; kółka = miejsca, gdzie waga spada do 0'], ['w', R`w_j`, 'waga cechy j (ciągłe linie i pełne słupki)'],
        ['l2', R`\sum w_j^2`, 'kara Ridge (przerywane linie, jasne słupki)']],
      python: R`temperatura = [18, 22, 25, 20, 28, 30, 24, 27]
slonce = [6, 5, 9, 4, 8, 11, 10, 7]
wiatr = [12, 8, 15, 10, 9, 14, 11, 7]
lody = [53, 64, 73, 54, 81, 89, 75, 79]
alpha = {{alpha|py}}  #@alpha
n = len(lody)


def standaryzuj(kolumna):
    srednia = sum(kolumna) / n
    odchylenie = (sum((v - srednia) ** 2 for v in kolumna) / n) ** 0.5
    return [(v - srednia) / odchylenie for v in kolumna]


X = [standaryzuj(k) for k in (temperatura, slonce, wiatr)]
srednia_y = sum(lody) / n
reszty = [v - srednia_y for v in lody]  # przy wagach 0
w = [0.0, 0.0, 0.0]
for przejscie in range(1000):
    for j in range(3):
        x = X[j]
        rho = sum(x[i] * (reszty[i] + w[j] * x[i]) for i in range(n)) / n
        znak = 1 if rho > 0 else -1
        nowa = max(abs(rho) - alpha, 0) * znak  #@w alpha
        reszty = [reszty[i] - (nowa - w[j]) * x[i] for i in range(n)]
        w[j] = nowa
print("wagi:", ", ".join(f"{v:.2f}" for v in w))  #@w
#> wagi: {{w0|2}}, {{w1|2}}, {{w2|2}}`,
      po: 'To spadek po współrzędnych, tak jak w scikit-learn: poprawiasz po jednej wadze, a resztę trzymasz. ρ to „ile cecha j chce wnieść”. Gdy |ρ| ≤ α, waga staje się dokładnie 0 (miękkie progowanie). W Ridge ten sam krok dzieli ρ przez (1 + 2α), więc tylko zmniejsza wagę.',
    },
    wynika: {
      strefy: [
        { kolor: 'bad', gdy: { w: 'zera', rowne: 0 }, html: '<b>Małe alpha:</b> wszystkie cechy w modelu, także słabe. Przy wielu cechach grozi przeuczenie.' },
        { kolor: 'good', gdy: { w: 'zera', rowne: 1 }, html: '<b>Umiarkowane alpha:</b> słabe cechy wyłączone, R² wciąż wysokie — prostszy model, łatwy do wyjaśnienia.' },
        { kolor: 'mid', gdy: { w: 'zera', rowne: 2 }, html: '<b>Duże alpha:</b> została jedna cecha. Model prosty, ale gubi część informacji.' },
        { kolor: 'bad', gdy: { w: 'zera', rowne: 3 }, html: '<b>Za duże alpha:</b> wszystkie wagi = 0, model zgaduje średnią (niedouczenie).' },
      ],
      praktyka: '<b>W praktyce DA/ML:</b> Lasso to regresja i wybór cech naraz, np. przy setkach kolumn. Zawsze najpierw <code>StandardScaler</code> (w <code>make_pipeline</code>), alpha dobieraj walidacją (<code>LassoCV</code>), ścieżkę wag rysuje <code>lasso_path</code>. Przy grupach podobnych cech lepszy bywa <code>ElasticNet</code>. Jak kara L2 kurczy wagi, zobaczysz w żywym wzorze <a class="analiza-xlink" data-id="metoda-ml-regularyzacja-1">Ridge</a>.',
    },
    zadania: [
      { tresc: '<b>A.</b> Znajdź NAJMNIEJSZE alpha z suwaka, przy którym Lasso wyzeruje dokładnie jedną wagę.', warunek: [{ w: 'zera', rowne: 1 }, { w: 'alpha', rowne: 1 }], stan: 'alpha = {{alpha}} · zer {{zera}} · R² {{r2|3}}', ok: 'Przy alpha = 0,5 wiatr ma jeszcze małą wagę, przy alpha = 1 już 0. Granica leży przy alpha ≈ 0,63.', podpowiedz: 'Przesuwaj alpha w górę i patrz na liczbę zer.' },
      { tresc: '<b>B.</b> Ustaw alpha, przy którym w modelu zostaje sama temperatura. Ile wag ma wtedy zero w Ridge?', warunek: { w: 'zera', rowne: 2 }, stan: 'alpha = {{alpha}} · Lasso zer {{zera}} · Ridge zer {{zera_r}}', ok: 'Lasso zostawia jedną cechę, a Ridge przy tej samej karze nie zeruje żadnej — tylko ją ściska.', podpowiedz: 'Słońce wypada przy alpha ≈ 4,6, temperatura przy ≈ 11,9.' },
      { tresc: '<b>C.</b> Wagi modelu to w = [3, −2, 0], a alpha = 0,5. Ile wynosi kara Lasso α · Σ|w|?', odpowiedz: 2.5, tolerancja: 0.001, wyjasnienie: 'Σ|w| = 3 + 2 + 0 = 5, więc kara = 0,5 · 5 = 2,5. Minus przy wadze nie zmniejsza kary.', podpowiedz: 'Wartość bezwzględna: |−2| = 2.' },
    ],
  });

  // ════════════════════ 3. ŚREDNIA RUCHOMA (rolling) a EWMA (ewm) — 12 dni sprzedaży lemoniady, skok 7. dnia ════════════════════
  const EW_SKOK = [10, 11, 10, 9, 10, 11, 30, 31, 30, 29, 31, 30], EW_PIK = [10, 11, 10, 9, 10, 11, 30, 10, 11, 10, 9, 10], EW_D = 6;
  function ewLicz(x, N) {
    const alpha = 2 / (N + 1), krocz = [], wykl = []; let licznik = 0, mianownik = 0;
    for (let i = 0; i < x.length; i++) krocz.push(i + 1 < N ? null : pysum(x.slice(i + 1 - N, i + 1)) / N);
    for (const v of x) { licznik = v + (1 - alpha) * licznik; mianownik = 1 + (1 - alpha) * mianownik; wykl.push(licznik / mianownik); }
    return { alpha, krocz, wykl };
  }

  dodaj('metoda-pd-ewm', 'ewma', {
    start: () => ({ x: EW_SKOK.slice(), N: 5 }),
    akcje: { reset: st => { st.x = EW_SKOK.slice(); st.N = 5; }, pik: st => { st.x = EW_PIK.slice(); } },
    policz(st) {
      const x = st.x.slice(), N = +st.N, { alpha, krocz, wykl } = ewLicz(x, N);
      const przed = pysum(x.slice(0, EW_D)) / EW_D, po = pysum(x.slice(EW_D)) / (x.length - EW_D), prog = (przed + po) / 2, kier = po >= przed ? 1 : -1;
      const opozn = s => { for (let i = EW_D; i < x.length; i++) if (s[i] !== null && (s[i] - prog) * kier >= 0) return i - EW_D; return -1; };
      const op_r = opozn(krocz), op_e = opozn(wykl), skok = Math.abs(po - przed) >= 8 ? 1 : 0;
      const f = s => s.map(v => v === null ? 'nan' : py(v, 1)).join(', ');
      const ost = x.length - 1, nazwa = op => op < 0 ? _T('nigdy') : (op === 0 ? _T('w dniu skoku') : (op === 1 ? _T('dzień po skoku') : _F('{0} dni po skoku', op)));
      const wag_e = [], mian = pysum(x.map((_, k) => Math.pow(1 - alpha, k)));
      for (let k = 0; k < 10; k++) wag_e.push(Math.pow(1 - alpha, k) / mian);
      const max_r = Math.max(...krocz.filter(v => v !== null)), max_e = Math.max(...wykl);
      return { x, N, alpha, krocz, wykl, x_txt: lista(x), r_txt: f(krocz), e_txt: f(wykl), przed, po, prog, op_r, op_e, op_r_txt: nazwa(op_r), op_e_txt: nazwa(op_e),
        skok, szybsza: op_e >= 0 && (op_r < 0 || op_e < op_r) ? 1 : 0, rowno: op_e === op_r && op_e >= 0 ? 1 : 0, nikt: op_e < 0 && op_r < 0 ? 1 : 0, r8: krocz[8], e8: wykl[8], x8: x[8], wag_e, wag_r: 1 / N,
        waga_dzis: alpha * 100, waga_7: wag_e[7] * 100, max_r, max_e, max_x: Math.max(...x), nan_n: Math.min(N - 1, x.length), ost_r: krocz[ost], ost_e: wykl[ost],
        domyslne: x.join() === EW_SKOK.join() ? 1 : 0, pik: x.join() === EW_PIK.join() ? 1 : 0, com: (N - 1) / 2 };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560, L = mob ? 32 : 44, Rr = W - 14, T = 24, H1 = mob ? 200 : 230, B = T + H1, n = w.x.length;
        const ymax = Math.max(40, Math.ceil(w.max_x / 10) * 10), sx = i => L + (i + 0.5) / n * (Rr - L), sy = v => B - v / ymax * H1, iy = Y => (B - Y) / H1 * ymax;
        txt(svg, L, 12, _T(mob ? 'sprzedaż (przeciągnij kropki)' : 'sprzedaż lemoniady przez 12 dni — przeciągnij kropkę w górę / w dół'));
        for (let v = 0; v <= ymax; v += 10) { svg.appendChild(el('line', { x1: L, x2: Rr, y1: sy(v), y2: sy(v), stroke: v ? K.line : K.muted })); txt(svg, L - 6, sy(v) + 4, v, { 'text-anchor': 'end' }); }
        for (let i = 0; i < n; i++) if (!mob || i % 2 === 0) txt(svg, sx(i), B + 15, i + 1, { 'text-anchor': 'middle' });
        txt(svg, Rr, B + 30, _T('dzień'), { 'text-anchor': 'end' });
        // dzień skoku i próg „połowy drogi”
        svg.appendChild(el('line', { x1: sx(EW_D), x2: sx(EW_D), y1: T, y2: B, stroke: K.muted, 'stroke-dasharray': '3 4' }));
        if (w.skok) { svg.appendChild(el('line', { x1: L, x2: Rr, y1: sy(w.prog), y2: sy(w.prog), stroke: K.rust, 'stroke-dasharray': '6 4', opacity: 0.7, 'data-cz': 'prog' }));
          txt(svg, L + 4, sy(w.prog) - 5, _F('połowa skoku: {0}', pl(w.prog, 1)), { fill: K.rust, ...obw, 'data-cz': 'prog' }); }
        const linia = (s, kol, cz, szer) => { let d = ''; s.forEach((v, i) => { if (v === null) return; d += (d ? 'L' : 'M') + sx(i).toFixed(1) + ' ' + sy(v).toFixed(1); });
          svg.appendChild(el('path', { d, fill: 'none', stroke: kol, 'stroke-width': szer, 'data-cz': cz })); s.forEach((v, i) => { if (v !== null) svg.appendChild(el('circle', { cx: sx(i), cy: sy(v), r: 3, fill: kol, 'data-cz': cz })); }); };
        linia(w.krocz, K.blue, 'okno', 2.6); linia(w.wykl, LK.pomaranczowy, 'waga', 2.6);
        // znaczniki „przekroczyła połowę”
        if (w.skok) [[w.op_r, w.krocz, K.blue, 'okno'], [w.op_e, w.wykl, LK.pomaranczowy, 'waga']].forEach(([op, s, kol, cz], k) => { if (op < 0) return;
          const i = EW_D + op; svg.appendChild(el('circle', { cx: sx(i), cy: sy(s[i]), r: 7, fill: 'none', stroke: kol, 'stroke-width': 2.5, 'data-cz': cz })); });
        // legenda
        const lx = mob ? L + 4 : Rr - 220, ly = mob ? T + 6 : T + 8;
        [[K.blue, 'rolling(' + w.N + ').mean()'], [LK.pomaranczowy, 'ewm(span=' + w.N + ').mean()']].forEach(([kol, t], k) => {
          svg.appendChild(el('line', { x1: lx, x2: lx + 18, y1: ly + k * 16, y2: ly + k * 16, stroke: kol, 'stroke-width': 3 }));
          txt(svg, lx + 24, ly + k * 16 + 4, t, { class: 'zw-et', fill: kol, ...obw }); });
        // dane: kropki przeciągane
        w.x.forEach((v, i) => {
          const g = el('g', { class: 'zw-ciagnij', tabindex: 0, role: 'button', 'data-fokus': 'ew' + i, 'aria-label': _F('dzień {0}: {1} szt. (strzałki w górę / w dół)', i + 1, v) });
          g.appendChild(el('circle', { cx: sx(i), cy: sy(v), r: 7, fill: K.paper, stroke: K.ink, 'stroke-width': 2, 'data-cz': 'x' }));
          const ust = nv => { st.x = st.x.slice(); st.x[i] = clamp(Math.round(nv), 0, 60); };
          api.przeciagaj(g, (X, Y) => ust(iy(Y)));
          api.strzalki(g, d => ust(st.x[i] + d));
          svg.appendChild(g);
        });
        // ── na dole: ile waży każdy dzień w wyniku z ostatniego dnia
        const G0 = B + 58, GH = mob ? 90 : 100, GB = G0 + GH, lag = 10, gx = k => L + (lag - 0.5 - k) / lag * (Rr - L), bw = (Rr - L) / lag * 0.34;
        const wmax = Math.max(w.wag_r, w.wag_e[0]) * 1.15, gy = v => GB - v / wmax * GH;
        txt(svg, L, G0 - 12, _T(mob ? 'waga dnia w wyniku (dziś po prawej)' : 'ile waży każdy dzień w wyniku z ostatniego dnia (dziś po prawej, starsze w lewo)'));
        svg.appendChild(el('line', { x1: L, x2: Rr, y1: GB, y2: GB, stroke: K.muted }));
        for (let k = 0; k < lag; k++) {
          if (k < w.N) svg.appendChild(el('rect', { x: gx(k) - bw - 1, y: gy(w.wag_r), width: bw, height: GB - gy(w.wag_r), fill: K.blue, opacity: 0.8, 'data-cz': 'okno' }));
          svg.appendChild(el('rect', { x: gx(k) + 1, y: gy(w.wag_e[k]), width: bw, height: GB - gy(w.wag_e[k]), fill: LK.pomaranczowy, opacity: 0.85, 'data-cz': 'waga' }));
          if (!mob || k % 2 === 0) txt(svg, gx(k), GB + 14, k ? '−' + k : _T('dziś'), { 'text-anchor': 'middle' });
        }
        txt(svg, gx(0) + bw, gy(w.wag_e[0]) - 5, pl(w.wag_e[0] * 100, 0) + '%', { 'text-anchor': 'end', class: 'zw-et', fill: LK.pomaranczowy, ...obw, 'data-cz': 'waga' });
        txt(svg, gx(Math.min(w.N, lag) - 1) - bw, gy(w.wag_r) - 5, pl(w.wag_r * 100, 0) + '%', { 'text-anchor': 'start', class: 'zw-et', fill: K.blue, ...obw, 'data-cz': 'okno' });
        api.rozmiar(W, GB + 22);
      },
    },
  }, {
    takze: ['metoda-pandas-leksykon-dodatkowe-20', 'pojecie-srednia-ruchoma'],
    zajawka: 'sprzedaż skacze z 10 na 30: rolling(N) czeka, aż stare dni wypadną z okna, ewm(span=N) reaguje od razu — wagi α(1 − α)ᵏ',
    lead: 'Budka z lemoniadą: przez 6 dni sprzedaje ok. 10 szklanek, od 7. dnia ok. 30. Wygładzona linia ma pokazać trend. Średnia ruchoma (rolling) liczy po równo ostatnie N dni. Średnia wykładnicza (EWMA) daje najwięcej wagi dniu dzisiejszemu, więc szybciej zauważa skok.',
    przewidz: { pytanie: 'Okno ma 5 dni (rolling(5) i ewm(span=5)). Która linia pierwsza przekroczy połowę skoku, czyli ok. 20?', opcje: ['rolling — liczy uczciwie 5 dni', 'ewm — dzisiaj waży najwięcej', 'obie w tym samym dniu'], poprawna: 1,
      ustaw: { x: EW_SKOK, N: 5 },
      wyjasnienie: 'EWMA przekracza próg {{op_e_txt}}, rolling dopiero {{op_r_txt}}. W ewm(span=5) dzisiejszy dzień waży {{waga_dzis|0}}%, a w rolling(5) tylko 20%.' },
    obraz_tytul: 'zmieniaj okno N; przeciągaj kropki dni',
    obraz_opis: 'U góry sprzedaż z 12 dni jako kropki i dwie wygładzone linie: średnia ruchoma i średnia wykładnicza. Czerwona kreska to próg połowy skoku. Na dole słupki pokazują, ile waży każdy wcześniejszy dzień w obu średnich',
    podpis: 'Białe kropki = sprzedaż; przeciągnij je w górę albo w dół. <b class="k-niebieski">Niebieska linia</b> = <code>rolling(N).mean()</code>, <b class="k-pomaranczowy">pomarańczowa</b> = <code>ewm(span=N).mean()</code>. Kółko = dzień, w którym linia przekracza <b class="k-czerwony">połowę skoku</b>. Na dole: ile waży każdy dzień w wyniku z ostatniego dnia.',
    kontrolki: [
      { param: 'N', typ: 'suwak', min: 2, max: 8, krok: 1, wartosc: 5, etykieta: 'okno / span N', jednostka: '' },
      { typ: 'przycisk', akcja: 'pik', etykieta: 'jeden dzień-rekord zamiast skoku' },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ wróć do skoku' },
    ],
    liczby: [
      { et: 'alpha = 2 / (N + 1)', w: '{{alpha|3}}', pod: 'waga dzisiejszego dnia w EWMA: {{waga_dzis|0}}%', cz: 'waga' },
      { et: 'próg połowy skoku', w: '{{prog|1}}', pod: 'średnio {{przed|1}} przed i {{po|1}} po skoku', cz: 'prog' },
      { et: 'rolling przekracza próg', w: '{{op_r_txt}}', pod: '9. dzień: {{r8|1}} (dane: {{x8}})', cz: 'okno' },
      { et: 'ewm przekracza próg', w: '{{op_e_txt}}', pod: '9. dzień: {{e8|1}}', cz: 'waga' },
    ],
    slowa: {
      ocena: [
        { gdy: [{ w: 'skok', rowne: 1 }, { w: 'szybsza', rowne: 1 }], kolor: 'good', tekst: '<b>EWMA reaguje szybciej.</b> Przekracza połowę skoku {{op_e_txt}}, a rolling({{N}}) {{op_r_txt}}. Rolling musi poczekać, aż stare, niskie dni wypadną z okna.' },
        { gdy: [{ w: 'skok', rowne: 1 }, { w: 'nikt', rowne: 1 }], kolor: 'mid', tekst: '<b>Żadna linia nie dochodzi do połowy skoku ({{prog|1}}).</b> Dni po skoku są ułożone tak, że obie średnie nie docierają do progu. Spójrz na kształt danych.' },
        { gdy: [{ w: 'skok', rowne: 1 }, { w: 'rowno', rowne: 1 }], kolor: 'mid', tekst: '<b>Obie linie przekraczają próg w tym samym dniu</b> ({{op_e_txt}}). Tu EWMA nie ma przewagi. Zmień N albo dane i porównaj jeszcze raz.' },
        { gdy: { w: 'skok', rowne: 1 }, kolor: 'mid', tekst: '<b>Rolling przekracza próg {{op_r_txt}}, a EWMA {{op_e_txt}}.</b> Przy takich danych średnia z okna jest szybsza — to zależy od kształtu danych.' },
        { kolor: 'mid', tekst: '<b>Brak wyraźnego skoku.</b> Spójrz na szczyt: rolling({{N}}) sięga {{max_r|1}}, a EWMA {{max_e|1}}, przy danych do {{max_x}}. Rolling trzyma jeden rekordowy dzień przez całe okno, EWMA wygasza go stopniowo.' },
      ],
      akapity: [
        '<b>Sens.</b> Obie średnie wygładzają skaczące dane, żeby było widać trend. <code>rolling(N)</code> bierze ostatnie N dni, każdy z wagą 1/N = {{wag_r|2}}. <code>ewm(span=N)</code> bierze wszystkie dni, ale każdy starszy waży mniej.',
        '<b>Wagi EWMA.</b> alpha = 2 / (N + 1) = {{alpha|3}}. Dzisiejszy dzień waży ok. {{waga_dzis|0}}%, wczorajszy {{alpha|3}} · (1 − {{alpha|3}}) itd. — każdy kolejny razy (1 − alpha). Dzień sprzed tygodnia waży już tylko {{waga_7|1}}%.',
        '<b>Opóźnienie.</b> Po skoku rolling musi „wypchnąć” z okna stare dni, więc idzie w górę równymi schodkami przez N dni. EWMA od razu daje dzisiejszemu dniu dużą wagę. Za to nigdy nie zapomina całkiem — stare dni ważą coraz mniej, ale nie zero.',
        '<b>Początek serii.</b> Pierwsza pełna średnia z rolling({{N}}) jest dopiero {{N}}. dnia. Wcześniej pandas wstawia nan (tu {{nan_n}} szt.). Za to <code>ewm</code> liczy od pierwszego dnia: domyślne <code>adjust=True</code> dzieli przez sumę wag, które już są.',
      ],
    },
    biblioteka: {
      intro: 'W pandas obie średnie to jedna linijka. <code>span=N</code> i <code>alpha=2/(N+1)</code> to to samo ustawienie:',
      kod: R`import pandas as pd

sprzedaz = pd.Series({{x_txt}})  #@x
ruchoma = sprzedaz.rolling({{N}}).mean()  #@okno
wykladnicza = sprzedaz.ewm(span={{N}}).mean()  #@waga
print("rolling:", ", ".join(f"{v:.1f}" for v in ruchoma))  #@okno
#> rolling: {{r_txt}}
print("ewm:", ", ".join(f"{v:.1f}" for v in wykladnicza))  #@waga
#> ewm: {{e_txt}}
alpha = 2 / ({{N}} + 1)  #@alpha
inaczej = sprzedaz.ewm(alpha=alpha).mean()
roznica = (inaczej - wykladnicza).abs().max()
print(f"alpha = {alpha:.3f}, to samo: {roznica < 1e-9}")
#> alpha = {{alpha|3}}, to samo: True
print(f"9. dzień: rolling {ruchoma[8]:.1f}, ewm {wykladnicza[8]:.1f}")
#> 9. dzień: rolling {{r8|1}}, ewm {{e8|1}}`,
      opis: 'Zamiast <code>span</code> możesz podać <code>alpha</code> (waga dzisiejszego dnia) albo <code>halflife</code> (po ilu dniach waga spada o połowę). Jest też <code>com</code> = (span − 1) / 2 = {{com|1}}. <code>rolling(N, min_periods=1)</code> liczy też przy niepełnym oknie, a <code>center=True</code> bierze okno wokół dnia (z przyszłością — tylko do opisu historii, nie do prognoz).',
    },
    wzor: {
      intro: 'Średnia ruchoma to zwykła średnia z okna. EWMA to średnia ważona: waga dnia sprzed k dni to (1 − α)ᵏ:',
      tex: [R`\cz{okno}{\text{rolling}_t} = \frac{1}{N}\sum_{k=0}^{N-1} \cz{x}{x_{t-k}}, \qquad \cz{waga}{\text{ewm}_t} = \frac{\sum_{k=0}^{t} (1-\cz{alpha}{\alpha})^k\, \cz{x}{x_{t-k}}}{\sum_{k=0}^{t} (1-\cz{alpha}{\alpha})^k}`,
        R`\cz{alpha}{\alpha} = \frac{2}{N+1} = \frac{2}{ {{N}} + 1} = {{alpha|3}}`],
      legenda: [['x', R`x_t`, 'sprzedaż dnia t (białe kropki)'], ['okno', R`\text{rolling}_t`, 'średnia ruchoma: N dni po równo (niebieska)'],
        ['waga', R`\text{ewm}_t`, 'średnia wykładnicza (pomarańczowa)'], ['alpha', R`\alpha`, 'waga najnowszego dnia; im większe N, tym mniejsza'], ['prog', R`\tfrac{1}{2}(\text{przed} + \text{po})`, 'próg połowy skoku (czerwona kreska)']],
      python: R`sprzedaz = {{x_txt}}  #@x
okno = {{N}}
alpha = 2 / (okno + 1)  #@alpha
ruchoma = []
for i in range(len(sprzedaz)):
    if i + 1 < okno:
        ruchoma.append(float("nan"))  # okno jeszcze niepełne
    else:
        ruchoma.append(sum(sprzedaz[i + 1 - okno:i + 1]) / okno)  #@okno
wykladnicza = []
licznik = 0.0
mianownik = 0.0
for x in sprzedaz:
    licznik = x + (1 - alpha) * licznik  #@waga
    mianownik = 1 + (1 - alpha) * mianownik  #@waga
    wykladnicza.append(licznik / mianownik)  #@waga
print("rolling:", ", ".join(f"{v:.1f}" for v in ruchoma))  #@okno
#> rolling: {{r_txt}}
print("ewm:", ", ".join(f"{v:.1f}" for v in wykladnicza))  #@waga
#> ewm: {{e_txt}}`,
      po: 'Licznik i mianownik to sumy z wzoru liczone krok po kroku: każdego dnia stare wagi mnożysz przez (1 − alpha) i dokładasz dzisiejszy dzień z wagą 1. Przy <code>adjust=False</code> pandas liczy prościej: ewm = alpha · x + (1 − alpha) · poprzedni ewm.',
    },
    wynika: {
      strefy: [
        { kolor: 'good', gdy: { w: 'N', do: 4 }, html: '<b>Małe N (2–3):</b> linia szybko reaguje, ale zostawia dużo szumu. Dobre, gdy liczy się każda zmiana.' },
        { kolor: 'mid', gdy: { w: 'N', od: 4, do: 7 }, html: '<b>Średnie N (4–6):</b> rozsądny kompromis między szybką reakcją a gładką linią.' },
        { kolor: 'bad', gdy: { w: 'N', od: 7 }, html: '<b>Duże N (7+):</b> gładka linia, ale spóźniona. Rolling po skoku rośnie przez całe okno, EWMA krócej. Przy danych dziennych N = 7 (tydzień) wygładza też rytm weekendów.' },
      ],
      praktyka: '<b>W praktyce DA/ML:</b> rolling do raportów („średnia z 7 dni”), EWMA tam, gdzie liczy się szybka reakcja: trendy sprzedaży, ceny akcji, wskaźniki w czasie. W ML obie służą jako cechy z przeszłości (<code>shift(1).rolling(7).mean()</code> — najpierw shift, żeby nie podglądać dzisiejszego wyniku). Zmienność w czasie: <code>rolling(N).std()</code> i <code>ewm(span=N).std()</code>.',
    },
    zadania: [
      { tresc: '<b>A.</b> Na danych ze skokiem znajdź NAJMNIEJSZE okno N, przy którym EWMA przekracza próg wcześniej niż rolling.', warunek: [{ w: 'domyslne', rowne: 1 }, { w: 'szybsza', rowne: 1 }, { w: 'N', rowne: 3 }], stan: 'N = {{N}} · rolling {{op_r_txt}} · ewm {{op_e_txt}}', ok: 'Przy N = 2 obie linie przekraczają próg w dniu skoku. Przy N = 3 rolling spóźnia się o dzień. Przy N = 4 znów jest remis, ale od N = 5 EWMA zawsze wygrywa, a przy N = 8 nawet o 2 dni.', podpowiedz: 'Zacznij od N = 2 i przesuwaj w prawo.' },
      { tresc: '<b>B.</b> Kliknij „jeden dzień-rekord” i ustaw N = 5. O ile wyższy jest szczyt EWMA od szczytu rolling?', warunek: [{ w: 'pik', rowne: 1 }, { w: 'N', rowne: 5 }], stan: 'szczyt rolling {{max_r|1}} · szczyt ewm {{max_e|1}}', ok: 'EWMA skacze wyżej (dzień-rekord waży {{waga_dzis|0}}%), ale szybko opada. Rolling trzyma rekord na niższym poziomie przez 5 dni, a potem spada nagle.', podpowiedz: 'Przycisk jest obok suwaka.' },
      { tresc: '<b>C.</b> Ile wynosi alpha dla <code>ewm(span=9)</code>? (3 miejsca po przecinku)', odpowiedz: 0.2, tolerancja: 0.001, wyjasnienie: 'alpha = 2 / (9 + 1) = 0,2. Dzisiejszy dzień waży 20%, wczorajszy 0,2 · 0,8 = 16%, kolejny 12,8%…', podpowiedz: 'alpha = 2 / (span + 1).' },
    ],
  });

  // ════════════════════ 4. PCA — rzut na pierwszą składową: 8 osób, wzrost i rozpiętość ramion (cm), jak w haśle PCA ════════════════════
  const PC_W = [148, 152, 158, 163, 167, 172, 178, 184], PC_A = [146, 155, 156, 166, 165, 175, 177, 186];
  function pcLiczKat(wz, ra, kat) {
    const n = wz.length, mx = pysum(wz) / n, my = pysum(ra) / n, dx = wz.map(x => x - mx), dy = ra.map(y => y - my);
    const sxx = pysum(dx.map(a => a * a)) / (n - 1), syy = pysum(dy.map(b => b * b)) / (n - 1), sxy = pysum(dx.map((a, i) => a * dy[i])) / (n - 1);
    const c = Math.cos(kat * (Math.PI / 180)), s = Math.sin(kat * (Math.PI / 180)), rzut = dx.map((a, i) => a * c + dy[i] * s);
    const war = pysum(rzut.map(r => r * r)) / (n - 1), odl = dx.map((a, i) => -a * s + dy[i] * c), blad = pysum(odl.map(d => d * d)) / n;
    return { n, mx, my, dx, dy, sxx, syy, sxy, c, s, rzut, war, odl, blad, udzial: war / (sxx + syy) };
  }
  const pcDobre = (wz, ra) => { const v = pcLiczKat(wz, ra, 0); return v.sxx + v.syy > 4; };

  dodaj('metoda-ml-kmeans-klaster-nie-jest-klasa-api-2', 'pca', {
    start: () => ({ wz: PC_W.slice(), ra: PC_A.slice(), kat: 0, rzuty: 1 }),
    akcje: { reset: st => { st.wz = PC_W.slice(); st.ra = PC_A.slice(); st.kat = 0; } },
    policz(st) {
      const wz = st.wz.slice(), ra = st.ra.slice(), kat = +st.kat, u = pcLiczKat(wz, ra, kat), tot = u.sxx + u.syy;
      const kat_pc1 = (((Math.atan2(2 * u.sxy, u.sxx - u.syy) / 2) * (180 / Math.PI)) % 180 + 180) % 180;
      const l1 = tot / 2 + Math.sqrt(((u.sxx - u.syy) / 2) ** 2 + u.sxy ** 2), l2 = tot - l1, p = pcLiczKat(wz, ra, kat_pc1);
      let roznica = Math.abs(kat - kat_pc1) % 180; roznica = Math.min(roznica, 180 - roznica);
      const r = u.sxy / Math.sqrt(u.sxx * u.syy);
      return { wz, ra, kat, wz_txt: lista(wz), ra_txt: lista(ra), mx: u.mx, my: u.my, sxx: u.sxx, syy: u.syy, sxy: u.sxy, tot, war: u.war, udzial: u.udzial, udzial_proc: u.udzial * 100,
        blad: u.blad, kat_pc1, l1, l2, ratio1: l1 / tot, ratio1_proc: l1 / tot * 100, ratio2_proc: l2 / tot * 100, blad_pc1: p.blad, roznica, r, rzut: u.rzut, odl: u.odl, c: u.c, s: u.s,
        blisko: roznica <= 2.5 ? 1 : 0, na_prostej: p.blad < 1e-6 ? 1 : 0, prostopadle: roznica >= 87.5 ? 1 : 0, sd1: Math.sqrt(l1), sd2: Math.sqrt(Math.max(l2, 0)), wiecej_razy: p.blad > 1e-9 ? u.blad / p.blad : 0 };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560, S = mob ? W - 50 : Math.min(330, Math.round(W * 0.5)), L = 40, T = 26, B = T + S, Rr = L + S;
        const MIN = 130, MAX = 200, sx = v => L + (v - MIN) / (MAX - MIN) * S, sy = v => B - (v - MIN) / (MAX - MIN) * S, ix = X => MIN + (X - L) / S * (MAX - MIN), iy = Y => MIN + (B - Y) / S * (MAX - MIN);
        txt(svg, L, 12, _T(mob ? 'wzrost → rozpiętość ramion (cm)' : 'wzrost (→) i rozpiętość ramion (↑), cm — przeciągnij kropkę'));
        for (let v = 140; v <= 200; v += 20) { svg.appendChild(el('line', { x1: sx(v), x2: sx(v), y1: T, y2: B, stroke: K.line })); svg.appendChild(el('line', { x1: L, x2: Rr, y1: sy(v), y2: sy(v), stroke: K.line }));
          txt(svg, sx(v), B + 15, v, { 'text-anchor': 'middle' }); txt(svg, L - 5, sy(v) + 4, v, { 'text-anchor': 'end' }); }
        svg.appendChild(el('rect', { x: L, y: T, width: S, height: S, fill: 'none', stroke: K.muted }));
        const cid = 'pcclip' + Math.random().toString(36).slice(2, 8), clip = el('clipPath', { id: cid }); clip.appendChild(el('rect', { x: L, y: T, width: S, height: S })); svg.appendChild(clip);
        const g = el('g', { 'clip-path': 'url(#' + cid + ')' }); svg.appendChild(g);
        const os = (kat, kol, a) => { const c = Math.cos(kat * Math.PI / 180), s = Math.sin(kat * Math.PI / 180), d = 200;
          g.appendChild(el('line', Object.assign({ x1: sx(w.mx - d * c), y1: sy(w.my - d * s), x2: sx(w.mx + d * c), y2: sy(w.my + d * s), stroke: kol }, a))); };
        os(w.kat_pc1, LK.zielony, { 'stroke-width': 2, 'stroke-dasharray': '7 5', 'data-cz': 'pc1' });
        os(w.kat, K.brassD, { 'stroke-width': 3, 'data-cz': 'kat' });
        // rzuty: odcinek od kropki do osi (błąd rekonstrukcji) + punkt na osi
        w.wz.forEach((x, i) => { const px = w.mx + w.rzut[i] * w.c, pyy = w.my + w.rzut[i] * w.s;
          if (+st.rzuty) g.appendChild(el('line', { x1: sx(x), y1: sy(w.ra[i]), x2: sx(px), y2: sy(pyy), stroke: K.rust, 'stroke-width': 1.8, 'data-cz': 'blad' }));
          g.appendChild(el('circle', { cx: sx(px), cy: sy(pyy), r: 3.5, fill: K.brassD, 'data-cz': 'rzut' })); });
        svg.appendChild(el('circle', { cx: sx(w.mx), cy: sy(w.my), r: 4, fill: K.ink }));
        w.wz.forEach((x, i) => {
          const gr = el('g', { class: 'zw-ciagnij', tabindex: 0, role: 'button', 'data-fokus': 'pc' + i, 'aria-label': _F('osoba {0}: wzrost {1} cm, ramiona {2} cm (strzałki)', i + 1, x, w.ra[i]) });
          gr.appendChild(el('circle', { cx: sx(x), cy: sy(w.ra[i]), r: 7.5, fill: K.blue, stroke: K.paper, 'stroke-width': 2, 'data-cz': 'x' }));
          const ust = (nx, ny) => { const a = st.wz.slice(), b = st.ra.slice(); a[i] = clamp(Math.round(nx), MIN, MAX); b[i] = clamp(Math.round(ny), MIN, MAX); if (pcDobre(a, b)) { st.wz = a; st.ra = b; } };
          api.przeciagaj(gr, (X, Y) => ust(ix(X), iy(Y)));
          api.strzalki(gr, (dx, dy) => ust(st.wz[i] + dx, st.ra[i] + dy), true);
          svg.appendChild(gr);
        });
        // ── obok (na telefonie pod spodem): udział wariancji dla każdego kąta osi
        const CX = mob ? L : Rr + 46, CR = W - 14, C0 = mob ? B + 56 : T + 16, CH = mob ? 130 : S - 46, CB = C0 + CH;
        const cx = k => CX + k / 180 * (CR - CX), cy = v => CB - v * CH;
        txt(svg, CX, C0 - 12, _T('udział wariancji wzdłuż osi'));
        [0, 0.5, 1].forEach(v => { svg.appendChild(el('line', { x1: CX, x2: CR, y1: cy(v), y2: cy(v), stroke: v ? K.line : K.muted })); txt(svg, CX - 5, cy(v) + 4, pl(v * 100, 0) + '%', { 'text-anchor': 'end' }); });
        [0, 45, 90, 135, 180].forEach(k => txt(svg, cx(k), CB + 15, k + '°', { 'text-anchor': 'middle' }));
        let d = ''; for (let k = 0; k <= 180; k += 2) d += (k ? 'L' : 'M') + cx(k).toFixed(1) + ' ' + cy(pcLiczKat(w.wz, w.ra, k).udzial).toFixed(1);
        svg.appendChild(el('path', { d, fill: 'none', stroke: K.ink, 'stroke-width': 2, opacity: 0.75, 'data-cz': 'war' }));
        svg.appendChild(el('line', { x1: cx(w.kat_pc1), x2: cx(w.kat_pc1), y1: C0, y2: CB, stroke: LK.zielony, 'stroke-dasharray': '6 4', 'stroke-width': 2, 'data-cz': 'pc1' }));
        txt(svg, cx(w.kat_pc1) + (w.kat_pc1 > 120 ? -5 : 5), C0 + 4, 'PC1 ' + pl(w.kat_pc1, 1) + '°', { 'text-anchor': w.kat_pc1 > 120 ? 'end' : 'start', class: 'zw-et', fill: LK.zielony, ...obw, 'data-cz': 'pc1' });
        svg.appendChild(el('circle', { cx: cx(w.kat), cy: cy(w.udzial), r: 6, fill: K.brass, stroke: K.paper, 'stroke-width': 2, 'data-cz': 'kat' }));
        txt(svg, cx(w.kat) + (w.kat > 120 ? -9 : 9), cy(w.udzial) + (w.udzial > 0.5 ? 24 : -9), pl(w.udzial_proc, 1) + '%', { 'text-anchor': w.kat > 120 ? 'end' : 'start', class: 'zw-et', fill: K.brassD, ...obw, 'data-cz': 'war' });
        api.rozmiar(W, mob ? CB + 24 : B + 24);
      },
    },
  }, {
    takze: ['pojecie-redukcja-wymiarow', 'pojecie-pca-od-zera', 'pojecie-scree-plot'],
    zajawka: 'obracasz oś po chmurze 8 osób: PC1 to kąt, przy którym rzut niesie najwięcej wariancji, a błąd rekonstrukcji jest najmniejszy',
    lead: 'Wzrost i rozpiętość ramion mówią prawie to samo: wysoka osoba ma długie ręce. Czy da się zastąpić dwie liczby jedną? PCA szuka osi, wzdłuż której punkty są najbardziej rozciągnięte. Rzut na tę oś to nowa cecha „ogólny rozmiar”.',
    przewidz: { pytanie: 'Pod jakim kątem leży pierwsza składowa (PC1) tej chmury punktów?', opcje: ['ok. 0° — poziomo, wzdłuż wzrostu', 'ok. 45° — po skosie', 'ok. 90° — pionowo, wzdłuż ramion'], poprawna: 1,
      ustaw: { wz: PC_W, ra: PC_A, kat: 45 },
      wyjasnienie: 'PC1 leży pod kątem {{kat_pc1|1}}° i niesie {{ratio1_proc|1}}% wariancji. Obie cechy rosną razem i mają podobny rozrzut, więc najdłuższy kierunek chmury biegnie po skosie.' },
    obraz_tytul: 'obracaj oś suwakiem; przeciągaj kropki',
    obraz_opis: 'Po lewej chmura 8 osób (wzrost i rozpiętość ramion) ze złotą osią pod wybranym kątem, rzutami punktów na oś i zieloną przerywaną osią PC1. Po prawej krzywa: ile wariancji niesie oś pod każdym kątem',
    podpis: '<b class="k-niebieski">Niebieska kropka</b> = osoba; można ją przeciągać. <b class="k-zloty-ciemny">Złota oś</b> = Twój kierunek, złote punkty = rzuty na nią. <b class="k-czerwony">Czerwone odcinki</b> = to, co rzut gubi (błąd rekonstrukcji). <b class="k-zielony">Zielona przerywana</b> = PC1. Po prawej: udział wariancji dla każdego kąta; szczyt wypada na PC1.',
    kontrolki: [
      { param: 'kat', typ: 'suwak', min: 0, max: 175, krok: 5, wartosc: 0, etykieta: 'kąt osi', jednostka: '°' },
      { param: 'rzuty', typ: 'pole', etykieta: 'pokaż odcinki do osi', wartosc: 1 },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ wróć do początku' },
    ],
    liczby: [
      { et: 'udział wariancji Twojej osi', w: '{{udzial_proc|1}}%', pod: 'kąt {{kat}}°, wariancja rzutu {{war|1}} cm²', cz: 'war' },
      { et: 'PC1: kąt i udział', w: '{{kat_pc1|1}}° · {{ratio1_proc|1}}%', pod: 'explained_variance_ratio_[0] = {{ratio1|3}}', cz: 'pc1' },
      { et: 'błąd rekonstrukcji', w: '{{blad|2}} cm²', pod: 'przy PC1: {{blad_pc1|2}} cm²', cz: 'blad' },
      { et: 'wariancja razem', w: '{{tot|1}} cm²', pod: 'wzrost {{sxx|1}} + ramiona {{syy|1}}', cz: 'x' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'na_prostej', rowne: 1 }, kolor: 'mid', tekst: '<b>Wszystkie kropki leżą na jednej prostej.</b> PC1 biegnie wzdłuż niej i niesie 100% wariancji, a na PC2 nie zostaje nic. Twoja oś ({{kat}}°) niesie {{udzial_proc|1}}%.' },
        { gdy: { w: 'blisko', rowne: 1 }, kolor: 'good', tekst: '<b>Oś trafia w PC1.</b> Twoja oś ({{kat}}°) prawie pokrywa się z PC1 ({{kat_pc1|1}}°). Niesie {{udzial_proc|1}}% wariancji, a czerwone odcinki są najkrótsze: błąd {{blad|2}} cm².' },
        { gdy: { w: 'prostopadle', rowne: 1 }, kolor: 'bad', tekst: '<b>Oś prostopadła do PC1 — to PC2.</b> Niesie tylko {{udzial_proc|1}}% wariancji, a błąd rekonstrukcji jest największy: {{blad|2}} cm². Na tej osi zostaje tylko to, czego PC1 nie łapie.' },
        { kolor: 'mid', tekst: '<b>Twoja oś ({{kat}}°) niesie {{udzial_proc|1}}% wariancji.</b> PC1 pod kątem {{kat_pc1|1}}° niesie {{ratio1_proc|1}}%. Błąd rekonstrukcji: {{blad|2}} cm² zamiast {{blad_pc1|2}} cm² — {{wiecej_razy|1}} razy więcej.' },
      ],
      akapity: [
        '<b>Sens.</b> Rzut to cień kropki na oś: z dwóch liczb (wzrost, ramiona) robisz jedną — położenie na osi. PCA wybiera oś tak, żeby cienie były jak najbardziej rozciągnięte, czyli żeby niosły jak najwięcej wariancji.',
        '<b>Wariancja wyjaśniona.</b> Razem chmura ma wariancję {{tot|1}} cm². Rzut na Twoją oś zachowuje {{war|1}} cm², czyli {{udzial_proc|1}}%. Najwięcej da PC1: {{ratio1_proc|1}}%. Na PC2 zostaje {{ratio2_proc|1}}%.',
        '<b>Dwie strony medalu.</b> Każda kropka to rzut na oś plus czerwony odcinek. Im więcej wariancji niesie rzut, tym krótsze odcinki. Dlatego PC1 to jednocześnie najdłuższy kierunek chmury i najmniejszy błąd rekonstrukcji.',
        '<b>Skala ma znaczenie.</b> Tu obie cechy są w centymetrach. Gdyby wzrost był w milimetrach, jego wariancja urosłaby 100 razy i PC1 położyłaby się wzdłuż wzrostu. Dlatego cechy w różnych jednostkach najpierw się standaryzuje.',
      ],
    },
    biblioteka: {
      intro: 'W scikit-learn: <code>PCA(n_components=1)</code>. Kąt PC1 odczytasz z <code>components_</code>, a błąd z <code>inverse_transform</code>:',
      kod: R`import numpy as np
from sklearn.decomposition import PCA

wzrost = {{wz_txt}}  #@x
ramiona = {{ra_txt}}  #@x
X = np.column_stack([wzrost, ramiona])
pca = PCA(n_components=1).fit(X)
udzial = pca.explained_variance_ratio_[0]  #@pc1
print(f"udział wariancji PC1: {udzial:.3f}")  #@pc1
#> udział wariancji PC1: {{ratio1|3}}
kierunek = pca.components_[0]  #@pc1
kat = np.degrees(np.arctan2(kierunek[1], kierunek[0])) % 180
print(f"kąt PC1: {kat:.1f}°")  #@pc1
#> kąt PC1: {{kat_pc1|1}}°
rzut = pca.transform(X)  # jedna kolumna zamiast dwóch  #@rzut
X_z_powrotem = pca.inverse_transform(rzut)  #@rzut
blad = ((X - X_z_powrotem) ** 2).sum(axis=1).mean()  #@blad
print(f"błąd rekonstrukcji: {blad:.2f}")  #@blad
#> błąd rekonstrukcji: {{blad_pc1|2}}`,
      opis: 'Znak w <code>components_</code> bywa odwrócony (oś w drugą stronę to ta sama oś), dlatego kąt liczymy modulo 180°. <code>PCA(n_components=0.95)</code> sama dobiera tyle składowych, żeby zachować 95% wariancji. Cechy w różnych jednostkach najpierw przepuść przez <code>StandardScaler</code>.',
    },
    wzor: {
      intro: 'Wariancja rzutu na oś pod kątem θ i kąt PC1 (dla dwóch cech jest wzór wprost):',
      tex: [R`\cz{war}{\mathrm{Var}(\text{rzut})} = \frac{1}{n-1}\sum_i \big(\cz{x}{\Delta x_i}\cos\cz{kat}{\theta} + \cz{x}{\Delta y_i}\sin\cz{kat}{\theta}\big)^2 = {{war|1}}, \qquad \text{udział} = \frac{ {{war|1}} }{ {{tot|1}} } = {{udzial|3}}`,
        R`\cz{pc1}{\theta_{PC1}} = \tfrac{1}{2}\operatorname{atan2}\left(2 s_{xy},\ s_{xx} - s_{yy}\right) = {{kat_pc1|1}}^\circ, \qquad \cz{blad}{\text{błąd}} = \frac{1}{n}\sum_i d_i^2 = {{blad|2}}`],
      legenda: [['x', R`\Delta x_i, \Delta y_i`, 'odległość osoby od średniej (niebieska kropka)'], ['kat', R`\theta`, 'kąt Twojej osi — suwak (złota oś)'], ['rzut', R`\text{rzut}_i`, 'cień kropki na osi (złoty punkt)'],
        ['war', R`\mathrm{Var}(\text{rzut})`, 'wariancja cieni — krzywa po prawej'], ['pc1', R`\theta_{PC1}`, 'kąt najlepszej osi (zielona przerywana)'], ['blad', R`d_i`, 'odległość kropki od osi (czerwony odcinek)']],
      python: R`import math

wzrost = {{wz_txt}}  #@x
ramiona = {{ra_txt}}  #@x
kat = {{kat}}  #@kat
n = len(wzrost)
srednia_x = sum(wzrost) / n
srednia_y = sum(ramiona) / n
dx = [x - srednia_x for x in wzrost]  #@x
dy = [y - srednia_y for y in ramiona]  #@x
sxx = sum(a * a for a in dx) / (n - 1)
syy = sum(b * b for b in dy) / (n - 1)
sxy = sum(a * b for a, b in zip(dx, dy)) / (n - 1)
cos_kat = math.cos(math.radians(kat))
sin_kat = math.sin(math.radians(kat))
rzut = [a * cos_kat + b * sin_kat for a, b in zip(dx, dy)]  #@rzut
wariancja = sum(r * r for r in rzut) / (n - 1)  #@war
odleglosc = [-a * sin_kat + b * cos_kat for a, b in zip(dx, dy)]  #@blad
blad = sum(d * d for d in odleglosc) / n  #@blad
print(f"oś {kat}°: udział {wariancja / (sxx + syy):.3f}, błąd {blad:.2f}")
#> oś {{kat}}°: udział {{udzial|3}}, błąd {{blad|2}}
kat_pc1 = math.degrees(math.atan2(2 * sxy, sxx - syy) / 2) % 180  #@pc1
print(f"PC1: {kat_pc1:.1f}°")  #@pc1
#> PC1: {{kat_pc1|1}}°`,
      po: 's<sub>xx</sub>, s<sub>yy</sub> i s<sub>xy</sub> to wariancje i kowariancja — razem macierz kowariancji. PC1 to jej wektor własny z największą wartością własną, a ta wartość to wariancja rzutu na PC1. Przy wielu cechach liczy się to przez <code>np.linalg.eigh</code> albo SVD, jak w scikit-learn.',
    },
    wynika: {
      strefy: [
        { kolor: 'good', gdy: { w: 'ratio1', od: 0.9 }, html: '<b>PC1 niesie ponad 90%:</b> cechy mówią prawie to samo. Jedna składowa wystarczy, np. do wykresu albo jako jedna cecha „rozmiar”.' },
        { kolor: 'mid', gdy: { w: 'ratio1', od: 0.7, do: 0.9 }, html: '<b>PC1 niesie 70–90%:</b> jedna oś łapie główny kierunek, ale część informacji zostaje w PC2.' },
        { kolor: 'bad', gdy: { w: 'ratio1', do: 0.7 }, html: '<b>PC1 poniżej 70%:</b> cechy mówią różne rzeczy. Jedna oś gubi dużo — zostaw obie cechy.' },
      ],
      praktyka: '<b>W praktyce DA/ML:</b> PCA zmniejsza liczbę kolumn przed modelem (<code>make_pipeline(StandardScaler(), PCA(0.95), model)</code>), robi wykres 2D z wielu cech i usuwa współliniowość — składowe są nieskorelowane. Liczbę składowych wybiera się z wykresu udziałów (scree plot) i z <code>np.cumsum(pca.explained_variance_ratio_)</code>.',
    },
    zadania: [
      { tresc: '<b>A.</b> Na danych startowych obróć oś tak, żeby niosła co najmniej 99% wariancji.', warunek: [{ w: 'udzial', od: 0.99 }], stan: 'kąt {{kat}}° · udział {{udzial_proc|1}}%', ok: 'Tylko oś blisko PC1 ({{kat_pc1|1}}°) przekracza 99%. Zobacz, jak skróciły się czerwone odcinki.', podpowiedz: 'Szukaj szczytu krzywej po prawej.' },
      { tresc: '<b>B.</b> Przeciągnij kropki tak, żeby PC1 niosła mniej niż 70% wariancji.', warunek: { w: 'ratio1', do: 0.7 }, stan: 'udział PC1 {{ratio1_proc|1}}%', ok: 'Chmura jest teraz bardziej okrągła: wzrost przestał mówić to samo co ramiona i jedna oś już nie wystarczy.', podpowiedz: 'Rozrzuć kropki we wszystkie strony — chmura ma przestać być wydłużona.' },
      { tresc: '<b>C.</b> Dwie cechy mają wariancje 30 i 10, a PC1 ma wariancję 36. Jaki procent wariancji niesie PC1?', odpowiedz: 90, tolerancja: 0.01, wyjasnienie: 'Wariancja razem = 30 + 10 = 40 (obrót osi jej nie zmienia). Udział PC1 = 36 / 40 = 0,9, czyli 90%.', podpowiedz: 'Wariancja razem to suma wariancji cech.' },
    ],
  });
})();
