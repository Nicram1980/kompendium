// ŻYWE WZORY — partia 1 brakujących, reszta (19.11): ROC i AUC, drzewo decyzyjne (gini, max_depth), standaryzacja (StandardScaler + kNN).
// Ten sam silnik (js/zywe-wzory.js) i format co js/zywe-wzory-4.js: MODEL (policz + rysunki) + SPEC (teksty, kod, wzór).
// Liczby w „Bibliotece” i „czystym Pythonie” sprawdzane w Pythonie dla siatki ustawień (_dev/narzedzia/testy/zywe-p1b/).
(function () {
  'use strict';
  const LK = window.LAB_KOLORY;
  const Z = window.ZyweWzory; if (!Z || !Z.pom) return;
  const { el, pl, py, K, pysum } = Z.pom;
  const R = String.raw, M = Z.MODELE, REJ = window.ZYWE_WZORY = window.ZYWE_WZORY || {};
  // EN (runda 11): napisy w rysunkach i w policz → _T (data/en/ui-zywe-wzory.js); _F = szablon z {0}, {1}…; EN = kropka itp. Po polsku bez zmian.
  const _T = Z.pom._T || (s => s), _F = (wzor, ...a) => _T(wzor).replace(/\{(\d)\}/g, (m, i) => a[+i]), EN = !!(window.JEZYK && window.JEZYK.en);
  const dodaj = (id, model, mdl, spec) => { M[model] = mdl; REJ[id] = Object.assign({ model }, spec); };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lista = a => '[' + a.join(', ') + ']';
  const txt = (svg, x, y, t, a = {}) => svg.appendChild(el('text', Object.assign({ x, y, class: 'zw-tick' }, a), t));

  // ════════════════════ 2. ROC i AUC — 8 pacjentów, szansa „chory” z modelu (dane jak w haśle roc_curve / roc_auc_score) ════════════════════
  const RC_Y = [0, 0, 1, 0, 1, 0, 1, 1];
  const RC_P = [0.1, 0.2, 0.35, 0.4, 0.6, 0.7, 0.8, 0.9];
  const rcLicz = (p, t) => { let tp = 0, fp = 0; p.forEach((v, i) => { if (v >= t) { if (RC_Y[i]) tp++; else fp++; } }); return { tp, fp, fn: 4 - tp, tn: 4 - fp, tpr: tp / 4, fpr: fp / 4 }; };

  dodaj('metoda-ml-klasyfikacja-poglebienie-3', 'roc', {
    start: () => ({ p: RC_P.slice(), prog: 0.5 }),
    akcje: {
      reset: st => { st.p = RC_P.slice(); st.prog = 0.5; },
      idealny: st => { let c = 0.6, z = 0.1; st.p = RC_Y.map(y => { const v = y ? c : z; if (y) c += 0.1; else z += 0.1; return Math.round(v * 20) / 20; }); },
      moneta: st => { st.p = RC_Y.map(() => 0.5); },
    },
    policz(st) {
      const p = st.p.slice(), prog = +st.prog, m = rcLicz(p, prog);
      const progi = [...new Set(p)].sort((a, b) => b - a);
      const pkt = [{ t: Infinity, tpr: 0, fpr: 0 }].concat(progi.map(t => ({ t, ...rcLicz(p, t) })));
      const ch = p.filter((v, i) => RC_Y[i]), zd = p.filter((v, i) => !RC_Y[i]);
      let pary = 0, rem = 0; ch.forEach(c => zd.forEach(z => { if (c > z) pary += 1; else if (c === z) { pary += 0.5; rem++; } }));
      const auc = pary / 16;
      const domyslne = p.every((v, i) => v === RC_P[i]) ? 1 : 0;
      return { p, prog, ...m, pkt, auc, pary, rem, domyslne,
        auc_kat: auc === 1 ? 'idealny' : auc > 0.5 ? 'dobry' : auc === 0.5 ? 'moneta' : 'odwrotny',
        nikt: m.tp + m.fp === 0 ? 1 : 0, wszyscy: m.tp + m.fp === 8 ? 1 : 0,
        p_txt: lista(p.map(v => py(v))), prog_py: py(prog),
        fpr_txt: pkt.map(q => py(q.fpr, 2)).join(' '), tpr_txt: pkt.map(q => py(q.tpr, 2)).join(' '), n_pkt: pkt.length };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560, H1 = 150, S = Math.min(mob ? W - 70 : 260, 260), H = H1 + S + 70; api.rozmiar(W, H);
        // ── pasek: szansa „chory” z modelu, kropki przeciągane w lewo / prawo, próg = zielona linia
        const L = mob ? 20 : 30, Rr = W - 20, OY = 82, sx = v => L + v * (Rr - L), ix = X => (X - L) / (Rr - L);
        svg.appendChild(el('rect', { x: sx(w.prog), y: 18, width: Math.max(0, Rr - sx(w.prog)), height: OY + 40 - 18, fill: LK.zloty, opacity: 0.12, 'data-cz': 'prog' }));
        svg.appendChild(el('line', { x1: L, x2: Rr, y1: OY, y2: OY, stroke: K.muted }));
        for (let k = 0; k <= 10; k++) { const v = k / 10; svg.appendChild(el('line', { x1: sx(v), x2: sx(v), y1: OY - 3, y2: OY + 3, stroke: K.muted })); if (!mob || k % 2 === 0) txt(svg, sx(v), OY + 52, pl(v), { 'text-anchor': 'middle' }); }
        txt(svg, L, 12, _T(mob ? 'szansa „chory” z modelu →' : 'szansa „chory”, którą model dał pacjentowi (predict_proba) →'));
        svg.appendChild(el('line', { x1: sx(w.prog), x2: sx(w.prog), y1: 18, y2: OY + 40, stroke: LK.zielony, 'stroke-width': 2.5, 'data-cz': 'prog' }));
        txt(svg, sx(w.prog) + (w.prog < 0.75 ? 6 : -6), 30, (EN ? 'threshold ' : 'próg ') + pl(w.prog) + (mob ? '' : _T(' → model mówi „chory”')), { 'text-anchor': w.prog < 0.75 ? 'start' : 'end', class: 'zw-et', fill: LK.zielony, 'data-cz': 'prog' });
        // remisy na tym samym miejscu → małe przesunięcie w pionie
        const zaj = {};
        w.p.forEach((v, i) => {
          const chory = RC_Y[i], key = chory + ':' + v, nr = zaj[key] = (zaj[key] || 0) + 1, cy = chory ? OY - 16 - (nr - 1) * 14 : OY + 16 + (nr - 1) * 14;
          const zlapany = v >= w.prog, kol = chory ? LK.pomaranczowy : K.blue;
          const g = el('g', { class: 'zw-ciagnij', tabindex: 0, role: 'button', 'data-fokus': 'rc' + i, 'aria-label': EN ? (chory ? 'sick' : 'healthy') + ' patient, chance ' + pl(v) + ' (left / right arrows change it)' : (chory ? 'chory' : 'zdrowy') + ' pacjent, szansa ' + pl(v) + ' (strzałki w lewo / w prawo zmieniają)' });
          g.appendChild(el('circle', { cx: sx(v), cy, r: 8, fill: kol, stroke: zlapany ? LK.zielony : K.paper, 'stroke-width': zlapany ? 3 : 2, 'data-cz': chory ? 'tpr' : 'fpr' }));
          api.przeciagaj(g, X => { st.p = st.p.slice(); st.p[i] = clamp(Math.round(ix(X) * 20) / 20, 0, 1); });
          api.strzalki(g, d => { st.p = st.p.slice(); st.p[i] = clamp(Math.round((st.p[i] + d * 0.05) * 20) / 20, 0, 1); });
          svg.appendChild(g);
        });
        txt(svg, L, OY - 50, _T('● chory (1)'), { class: 'zw-et', fill: LK.pomaranczowy });
        txt(svg, L, OY + 66, _T('● zdrowy (0)'), { class: 'zw-et', fill: K.blue });
        // ── krzywa ROC: każdy próg = jeden punkt (FPR, TPR); pole pod krzywą = AUC
        const X0 = mob ? 44 : Math.round(W / 2 - S / 2), Y0 = H1 + 20, sxr = v => X0 + v * S, syr = v => Y0 + S - v * S;
        svg.appendChild(el('rect', { x: X0, y: Y0, width: S, height: S, fill: 'none', stroke: K.muted }));
        [0.25, 0.5, 0.75].forEach(v => { svg.appendChild(el('line', { x1: sxr(v), x2: sxr(v), y1: Y0, y2: Y0 + S, stroke: K.line, 'stroke-width': 0.6 })); svg.appendChild(el('line', { x1: X0, x2: X0 + S, y1: syr(v), y2: syr(v), stroke: K.line, 'stroke-width': 0.6 })); });
        [0, 0.5, 1].forEach(v => { txt(svg, sxr(v), Y0 + S + 15, pl(v), { 'text-anchor': 'middle' }); txt(svg, X0 - 5, syr(v) + 4, pl(v), { 'text-anchor': 'end' }); });
        txt(svg, X0 + S, Y0 + S + 30, _T('FPR — fałszywe alarmy →'), { 'text-anchor': 'end' });
        txt(svg, X0 + 4, Y0 - 6, _T('TPR — złapani chorzy ↑'));
        svg.appendChild(el('line', { x1: sxr(0), y1: syr(0), x2: sxr(1), y2: syr(1), stroke: K.muted, 'stroke-dasharray': '5 5' }));
        let d = 'M' + sxr(0) + ' ' + syr(0); w.pkt.forEach(q => { d += 'L' + sxr(q.fpr).toFixed(1) + ' ' + syr(q.tpr).toFixed(1); }); d += 'L' + sxr(1) + ' ' + syr(1);
        svg.appendChild(el('path', { d: d + 'L' + sxr(1) + ' ' + syr(0) + 'Z', fill: LK.zloty, opacity: 0.22, 'data-cz': 'auc' }));
        svg.appendChild(el('path', { d, fill: 'none', stroke: K.ink, 'stroke-width': 2.5, 'data-cz': 'auc' }));
        w.pkt.forEach(q => svg.appendChild(el('circle', { cx: sxr(q.fpr), cy: syr(q.tpr), r: 3, fill: K.ink })));
        svg.appendChild(el('circle', { cx: sxr(w.fpr), cy: syr(w.tpr), r: 8, fill: LK.zielony, stroke: K.paper, 'stroke-width': 2, 'data-cz': 'prog tpr fpr' }));
        txt(svg, sxr(w.fpr) + (w.fpr < 0.6 ? 11 : -11), syr(w.tpr) + (w.tpr > 0.85 ? 16 : -8), (EN ? 'threshold ' : 'próg ') + pl(w.prog), { 'text-anchor': w.fpr < 0.6 ? 'start' : 'end', class: 'zw-et', fill: LK.zielony, 'data-cz': 'prog' });
        txt(svg, sxr(0.62), syr(0.18), 'AUC = ' + pl(w.auc, 3), { class: 'zw-et', 'data-cz': 'auc' });
        if (!mob) txt(svg, sxr(0.52), syr(0.47), _F('zgadywanie ({0})', pl(0.5)), { fill: K.muted, transform: 'rotate(-45 ' + sxr(0.52) + ' ' + syr(0.47) + ')' });
      },
    },
  }, {
    takze: ['pojecie-roc-auc'],
    zajawka: '8 pacjentów i szansa „chory” z modelu: przesuwasz próg → punkt wędruje po krzywej ROC; AUC = jak często chory dostaje wyższą liczbę niż zdrowy',
    lead: 'Model nie mówi od razu „chory / zdrowy” — daje liczbę od 0 do 1 (szansę). To Ty wybierasz próg: od jakiej liczby uznajesz kogoś za chorego. Każdy próg daje inny wynik, a krzywa ROC pokazuje wszystkie progi naraz. AUC to jedna liczba, która mówi, jak dobrze model SZEREGUJE ludzi — bez wybierania progu.',
    przewidz: { pytanie: 'Model zmienia się tak, że każdemu pacjentowi daje DWA RAZY mniejszą liczbę (0,8 → 0,4, 0,1 → 0,05…). Kolejność ludzi zostaje ta sama. Co stanie się z AUC?', opcje: ['spadnie mniej więcej o połowę', 'nie zmieni się', 'wzrośnie'], poprawna: 1,
      ustaw: { p: [0.05, 0.1, 0.175, 0.2, 0.3, 0.35, 0.4, 0.45], prog: 0.25 },
      wyjasnienie: 'Ustawiłem liczby o połowę mniejsze. AUC nadal = {{auc|3}}: liczy tylko, ile par (chory, zdrowy) jest w dobrej kolejności ({{pary}} z 16), a połowienie kolejności nie zmienia. Zmieniły się tylko progi — ten sam punkt na krzywej leży teraz przy progu o połowę mniejszym.' },
    obraz_tytul: 'przesuwaj próg; przeciągnij kropkę pacjenta w lewo albo w prawo',
    obraz_opis: 'Pasek szansy z ośmioma pacjentami i progiem, pod nim kwadrat z krzywą ROC, polem AUC i zielonym punktem obecnego progu',
    podpis: 'Na pasku: <b class="k-pomaranczowy">pomarańczowe</b> kropki = chorzy, <b class="k-niebieski">niebieskie</b> = zdrowi; im bardziej w prawo, tym większą szansę „chory” dał model. Na prawo od <b class="k-zielony">zielonej linii progu</b> model mówi „chory” (zielona obwódka). Niżej krzywa ROC: każdy próg to jeden punkt; <b class="k-zielony">zielony</b> = Twój próg. Złote pole pod krzywą = AUC.',
    kontrolki: [
      { param: 'prog', typ: 'suwak', min: 0, max: 1, krok: 0.05, wartosc: 0.5, etykieta: 'próg (od ilu „chory”)' },
      { typ: 'przycisk', akcja: 'idealny', etykieta: '★ model idealny' },
      { typ: 'przycisk', akcja: 'moneta', etykieta: '🪙 model zgaduje (każdemu 0,5)' },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ wróć do początku' },
    ],
    liczby: [
      { et: 'TPR — złapani chorzy', w: '{{tp}} z 4 = {{tpr|2}}', pod: 'tylu chorych model wykrył', cz: 'tpr' },
      { et: 'FPR — fałszywe alarmy', w: '{{fp}} z 4 = {{fpr|2}}', pod: 'tylu zdrowych uznał za chorych', cz: 'fpr' },
      { et: 'AUC', w: '{{auc|3}}', pod: 'pole pod krzywą ROC', cz: 'auc' },
      { et: 'pary w dobrej kolejności', w: '{{pary}} z 16', pod: 'chory dostał więcej niż zdrowy', cz: 'auc' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'auc_kat', rowne: 'idealny' }, kolor: 'good', tekst: '<b>Model idealny (AUC = 1):</b> każdy chory dostał wyższą liczbę niż każdy zdrowy. Istnieje próg, przy którym łapiesz wszystkich chorych bez ani jednego fałszywego alarmu — krzywa idzie prosto w górę, potem w prawo. W prawdziwych danych prawie się nie zdarza; jeśli widzisz AUC = 1, sprawdź, czy nie ma wycieku danych.' },
        { gdy: { w: 'auc_kat', rowne: 'moneta' }, kolor: 'bad', tekst: '<b>Jak rzut monetą (AUC = 0,5):</b> model nie odróżnia chorych od zdrowych — krzywa leży na przekątnej. Żaden próg nie pomoże: ile łapiesz chorych, tyle masz fałszywych alarmów.' },
        { gdy: { w: 'auc_kat', rowne: 'odwrotny' }, kolor: 'bad', tekst: '<b>Gorzej niż zgadywanie (AUC = {{auc|3}}):</b> model częściej daje wyższą liczbę ZDROWYM. Krzywa jest pod przekątną. Zwykle to pomyłka w kodzie (np. wzięta kolumna <code>predict_proba[:, 0]</code> zamiast <code>[:, 1]</code>) — odwrócenie liczb dałoby AUC {{auc|3}} → 1 − AUC.' },
        { gdy: { w: 'nikt', rowne: 1 }, kolor: 'mid', tekst: '<b>Próg ponad wszystkimi:</b> nikt nie jest „chory” — zero fałszywych alarmów, ale też zero złapanych chorych. To punkt (0, 0) w lewym dolnym rogu.' },
        { gdy: { w: 'wszyscy', rowne: 1 }, kolor: 'mid', tekst: '<b>Próg poniżej wszystkich:</b> każdy jest „chory” — złapani wszyscy chorzy (TPR = 1), ale i wszyscy zdrowi dostali alarm (FPR = 1). To punkt (1, 1) w prawym górnym rogu.' },
        { kolor: 'mid', tekst: '<b>Próg {{prog}}:</b> łapiesz {{tp}} z 4 chorych i robisz {{fp}} fałszywe alarmy na 4 zdrowych. Przesuń próg w lewo — złapiesz więcej chorych, ale też więcej zdrowych dostanie alarm. AUC ({{auc|3}}) się nie zmienia, bo dotyczy wszystkich progów naraz.' },
      ],
      akapity: [
        '<b>Sens.</b> Model daje każdemu pacjentowi liczbę 0–1. Ty ustawiasz próg: liczba ≥ próg → „chory”. Niski próg = łapiesz prawie wszystkich chorych, ale straszysz wielu zdrowych. Wysoki próg = mało fałszywych alarmów, ale część chorych umyka. Nie ma progu „za darmo” — zawsze coś za coś.',
        '<b>Dwie liczby przy progu.</b> <b>TPR</b> (czułość, recall) = jaka część chorych dostała alarm: teraz {{tp}} z 4. <b>FPR</b> = jaka część zdrowych dostała alarm (fałszywy): teraz {{fp}} z 4. Dobry model ma TPR wysoko i FPR nisko jednocześnie.',
        '<b>Krzywa ROC.</b> Przesuwaj próg od 1 w dół i zapisuj (FPR, TPR) — każdy próg daje jeden punkt. Gdy próg mija chorego, krzywa skacze w górę (dobrze); gdy mija zdrowego — w prawo (źle). Dlatego krzywa przy lewym górnym rogu = dobry model, krzywa na przekątnej = zgadywanie.',
        '<b>AUC prosto.</b> Weź losowo jednego chorego i jednego zdrowego. AUC = szansa, że model dał choremu WYŻSZĄ liczbę. Tu jest 4 · 4 = 16 par, w dobrej kolejności {{pary}} → AUC = {{pary}} / 16 = {{auc|3}}. Remis liczy się jako pół pary. 1 = zawsze dobrze, 0,5 = jak moneta.',
      ],
    },
    biblioteka: {
      intro: 'To samo w scikit-learn: <code>roc_auc_score</code> liczy AUC, <code>roc_curve</code> daje wszystkie punkty krzywej, a TPR i FPR przy jednym progu bierzesz z macierzy pomyłek:',
      kod: R`from sklearn.metrics import roc_auc_score, roc_curve, confusion_matrix

y_true = [0, 0, 1, 0, 1, 0, 1, 1]          # 1 = chory
proba = {{p_txt}}  #@p

print(f"AUC = {roc_auc_score(y_true, proba):.3f}")  #@auc
#> AUC = {{auc|3}}
fpr, tpr, progi = roc_curve(y_true, proba, drop_intermediate=False)
print("FPR:", " ".join(f"{v:.2f}" for v in fpr))  #@fpr
#> FPR: {{fpr_txt}}
print("TPR:", " ".join(f"{v:.2f}" for v in tpr))  #@tpr
#> TPR: {{tpr_txt}}

prog = {{prog_py}}  #@prog
pred = [1 if p >= prog else 0 for p in proba]
tn, fp, fn, tp = confusion_matrix(y_true, pred).ravel()
print(f"TPR = {tp / (tp + fn):.2f}, FPR = {fp / (fp + tn):.2f}")  #@tpr fpr
#> TPR = {{tpr|2}}, FPR = {{fpr|2}}`,
      opis: '<code>proba</code> to zawsze <code>model.predict_proba(X_test)[:, 1]</code> (szansa klasy 1), nie <code>predict</code> — z samych zer i jedynek krzywa miałaby tylko jeden punkt. <code>roc_curve</code> zwraca też <code>progi</code> (pierwszy to <code>inf</code> = „nikt chory”); domyślnie <code>drop_intermediate=True</code> wyrzuca punkty leżące na prostej, więc lista bywa krótsza. Rysunek: <code>RocCurveDisplay.from_predictions(y_true, proba)</code>.',
    },
    wzor: {
      intro: 'Przy jednym progu dwie proporcje; AUC liczone przez pary (chory, zdrowy):',
      tex: [R`\cz{tpr}{\text{TPR} = \frac{TP}{TP + FN}} \qquad \cz{fpr}{\text{FPR} = \frac{FP}{FP + TN}} \qquad \cz{prog}{\hat{y} = 1 \iff p \ge \text{próg}}`,
        R`\cz{auc}{\text{AUC} = \frac{\#(p_{\text{chory}} > p_{\text{zdrowy}}) + \tfrac12\,\#(\text{remisy})}{n_{\text{chorzy}} \cdot n_{\text{zdrowi}}} = \frac{ {{pary}} }{16} = {{auc|3}}}`],
      legenda: [['tpr', R`\text{TPR}`, 'część chorych, którzy dostali alarm (czułość, recall)'], ['fpr', R`\text{FPR}`, 'część zdrowych, którzy dostali alarm (fałszywy)'], ['prog', R`\text{próg}`, 'od tej liczby model mówi „chory”'],
        ['auc', R`\text{AUC}`, 'pole pod krzywą = szansa, że chory dostał wyższą liczbę niż zdrowy'], ['p', R`p`, 'liczba z modelu dla pacjenta (predict_proba)']],
      python: R`y_true = [0, 0, 1, 0, 1, 0, 1, 1]
proba = {{p_txt}}  #@p
chorzy = [p for p, y in zip(proba, y_true) if y == 1]
zdrowi = [p for p, y in zip(proba, y_true) if y == 0]

pary = 0
for c in chorzy:
    for z in zdrowi:
        if c > z:
            pary += 1  #@auc
        elif c == z:
            pary += 0.5
print(f"pary w dobrej kolejności: {pary:g} z {len(chorzy) * len(zdrowi)}")  #@auc
#> pary w dobrej kolejności: {{pary}} z 16
print(f"AUC = {pary / (len(chorzy) * len(zdrowi)):.3f}")  #@auc
#> AUC = {{auc|3}}

prog = {{prog_py}}  #@prog
tp = sum(1 for p in chorzy if p >= prog)  #@tpr
fp = sum(1 for p in zdrowi if p >= prog)  #@fpr
print(f"TPR = {tp / len(chorzy):.2f}, FPR = {fp / len(zdrowi):.2f}")  #@tpr fpr
#> TPR = {{tpr|2}}, FPR = {{fpr|2}}`,
      po: 'Pole pod krzywą policzone „kratkami” (jak robi <code>roc_auc_score</code>) i liczenie par dają zawsze to samo — dlatego AUC da się wytłumaczyć bez całek: to odsetek par, które model ustawił we właściwej kolejności.',
    },
    wynika: {
      strefy: [
        { kolor: 'good', gdy: { w: 'auc', od: 0.8 }, html: '<b>AUC 0,8 i więcej:</b> model dobrze odróżnia klasy; teraz wybierz próg pod koszt pomyłek (żywy wzór „Macierz pomyłek i próg”).' },
        { kolor: 'mid', gdy: { w: 'auc', od: 0.6, do: 0.8 }, html: '<b>AUC 0,6–0,8:</b> model coś widzi, ale często myli kolejność — warto szukać lepszych cech.' },
        { kolor: 'bad', gdy: { w: 'auc', do: 0.6 }, html: '<b>AUC poniżej 0,6:</b> prawie zgadywanie (0,5) albo odwrócone liczby (poniżej 0,5).' },
      ],
      praktyka: '<b>W praktyce DA/ML:</b> AUC to podstawowa ocena klasyfikatora, gdy próg jeszcze nie jest wybrany (scoring kredytowy, churn, wykrywanie oszustw) — w <code>cross_val_score(model, X, y, scoring="roc_auc")</code> i w <code>GridSearchCV</code>. Przy bardzo rzadkiej klasie (1 oszustwo na 1000) AUC bywa zbyt optymistyczne — wtedy patrz też na krzywą precision–recall (<code>average_precision_score</code>). Próg wybierasz osobno, pod koszty pomyłek.',
    },
    zadania: [
      { tresc: '<b>A.</b> Na danych startowych znajdź NAJWYŻSZY próg, przy którym łapiesz wszystkich 4 chorych (TPR = 1). Ile fałszywych alarmów kosztuje ta pewność?', warunek: [{ w: 'domyslne', rowne: 1 }, { w: 'tpr', rowne: 1 }, { w: 'prog', od: 0.35 }], stan: 'próg {{prog}} · TPR {{tpr|2}} · FPR {{fpr|2}}', ok: 'Próg 0,35: ostatni chory ma 0,35, więc wyżej już go zgubisz. Cena: 2 z 4 zdrowych dostaje alarm (FPR = 0,5).', podpowiedz: 'Najmniejsza liczba wśród chorych (pomarańczowych) to 0,35.' },
      { tresc: '<b>B.</b> Przeciągnij kropki tak, żeby AUC = 1 (bez przycisku „model idealny”).', warunek: [{ w: 'auc', rowne: 1 }], stan: 'AUC {{auc|3}} · pary {{pary}} z 16', ok: 'Każdy chory ma więcej niż każdy zdrowy — krzywa dotyka lewego górnego rogu.', podpowiedz: 'Wystarczy przesunąć chorego z 0,35 w prawo (np. na 0,75) i zdrowego z 0,7 w lewo (np. na 0,3).' },
      { tresc: '<b>C.</b> Model dał dwóm chorym 0,9 i 0,8, a dwóm zdrowym 0,7 i 0,85. Ile wynosi AUC?', odpowiedz: 0.75, tolerancja: 0.001, wyjasnienie: 'Pary: (0,9 &gt; 0,7 ✓), (0,9 &gt; 0,85 ✓), (0,8 &gt; 0,7 ✓), (0,8 &lt; 0,85 ✗) → 3 z 4 = 0,75.', podpowiedz: 'Są 2 · 2 = 4 pary; policz, w ilu chory ma więcej.' },
    ],
  });

  // ════════════════════ 3. DRZEWO DECYZYJNE — godziny snu → zdał / nie zdał (gini, max_depth) ════════════════════
  const DT_X = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const DT_Y = [0, 0, 0, 1, 1, 1, 1, 0, 0, 1];
  const gini = g => { if (!g.length) return 0; const p1 = pysum(g) / g.length; return 1 - p1 ** 2 - (1 - p1) ** 2; };
  // budowa drzewa jak sklearn (BestSplitter, gini): kolejne progi od lewej, wybór pierwszego najlepszego (proxy = −n_p·imp_p − n_l·imp_l)
  function dtBuduj(y, idx, glab, maxd) {
    const n = idx.length, c1 = idx.reduce((s, i) => s + y[i], 0), c0 = n - c1, imp = 1 - (c0 * c0 + c1 * c1) / (n * n);
    const lisc = { lisc: true, klasa: c1 > c0 ? 1 : 0, c0, c1, glab };
    if (glab >= maxd || n < 2 || imp <= 2.220446049250313e-16) return lisc;
    let best = -Infinity, bp = -1;
    for (let p = 1; p < n; p++) {
      const l = idx.slice(0, p), r = idx.slice(p), nl = l.length, nr = r.length, l1 = l.reduce((s, i) => s + y[i], 0), r1 = r.reduce((s, i) => s + y[i], 0);
      const sql = (nl - l1) * (nl - l1) + l1 * l1, sqr = (nr - r1) * (nr - r1) + r1 * r1, il = 1 - sql / (nl * nl), ir = 1 - sqr / (nr * nr), proxy = -nr * ir - nl * il;
      if (proxy > best) { best = proxy; bp = p; }
    }
    if (bp < 0) return lisc;
    const t = (DT_X[idx[bp - 1]] + DT_X[idx[bp]]) / 2;
    return { lisc: false, t, glab, c0, c1, L: dtBuduj(y, idx.slice(0, bp), glab + 1, maxd), P: dtBuduj(y, idx.slice(bp), glab + 1, maxd) };
  }
  const dtPredict = (w, x) => w.lisc ? w.klasa : dtPredict(x <= w.t ? w.L : w.P, x);
  function dtTekst(w, g) {   // export_text(model, feature_names=["sen"])
    const pre = '|   '.repeat(g) + '|--- ';
    if (w.lisc) return [pre + 'class: ' + w.klasa];
    const cecha = EN ? 'sleep' : 'sen';
    return [pre + cecha + ' <= ' + py(w.t, 2)].concat(dtTekst(w.L, g + 1), [pre + cecha + ' >  ' + py(w.t, 2)], dtTekst(w.P, g + 1));
  }
  function dtListki(w, od, doo, out) { if (w.lisc) out.push({ od, do: doo, klasa: w.klasa, glab: w.glab }); else { dtListki(w.L, od, w.t, out); dtListki(w.P, w.t, doo, out); } return out; }
  function dtProgi(w, out) { if (!w.lisc) { out.push({ t: w.t, glab: w.glab + 1 }); dtProgi(w.L, out); dtProgi(w.P, out); } return out; }

  dodaj('metoda-ml-drzewo-1', 'drzewo', {
    start: () => ({ y: DT_Y.slice(), s: 5.5, d: 1 }),
    akcje: {
      reset: st => { st.y = DT_Y.slice(); st.s = 5.5; st.d = 1; },
      najlepszy: st => { const t = dtBuduj(st.y, DT_X.map((x, i) => i), 0, 1); if (!t.lisc) st.s = t.t; },
    },
    policz(st) {
      const y = st.y.slice(), s = +st.s, d = +st.d, n = y.length;
      const lewa = y.filter((v, i) => DT_X[i] <= s), prawa = y.filter((v, i) => DT_X[i] > s);
      const gL = gini(lewa), gP = gini(prawa), gW = (lewa.length * gL + prawa.length * gP) / n, g0 = gini(y);
      const drzewo = dtBuduj(y, DT_X.map((x, i) => i), 0, d), pred = DT_X.map(x => dtPredict(drzewo, x)), traf = pred.reduce((a, v, i) => a + (v === y[i] ? 1 : 0), 0);
      const pien = dtBuduj(y, DT_X.map((x, i) => i), 0, 1), t1 = pien.lisc ? NaN : pien.t;
      const najW = pien.lisc ? g0 : (() => { const l = y.filter((v, i) => DT_X[i] <= t1), p = y.filter((v, i) => DT_X[i] > t1); return (l.length * gini(l) + p.length * gini(p)) / n; })();
      const pelne = [1, 2, 3, 4, 5, 6].map(dd => { const t = dtBuduj(y, DT_X.map((x, i) => i), 0, dd); return DT_X.reduce((a, x, i) => a + (dtPredict(t, x) === y[i] ? 1 : 0), 0); });
      const domyslne = y.every((v, i) => v === DT_Y[i]) ? 1 : 0;
      return { y, s, d, n, nL: lewa.length, nP: prawa.length, zL: pysum(lewa), zP: pysum(prawa), gL, gP, gW, g0, zysk: g0 - gW, drzewo, pred, traf,
        t1, t1_txt: pien.lisc ? _T('brak (wszyscy tak samo)') : pl(t1, 1) + ' h', najW, najlepszy: Math.abs(gW - najW) < 1e-12 ? 1 : 0,
        listki: dtListki(drzewo, -Infinity, Infinity, []), progi: dtProgi(drzewo, []), lisci: dtListki(drzewo, -Infinity, Infinity, []).length,
        traf_d3: pelne[2], traf_d1: pelne[0], domyslne,
        y_txt: lista(y), s_py: py(s), d_py: py(d), drzewo_txt: dtTekst(drzewo, 0).join('\n#> '), pred_txt: lista(pred),
        lewa_txt: lista(lewa), prawa_txt: lista(prawa) };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560, H1 = 222, H = H1 + 150; api.rozmiar(W, H);
        const L = mob ? 24 : 40, Rr = W - 16, sx = v => L + (v - 2.3) / 10.4 * (Rr - L), Y1 = 52, Y0 = 122, OY = 172;
        // pasy liści sklearn (kolor = decyzja), linie podziałów sklearn (przerywane, numer = głębokość)
        w.listki.forEach(l => { const a = sx(Math.max(2.3, l.od)), b = sx(Math.min(12.7, l.do)); svg.appendChild(el('rect', { x: a, y: OY - 8, width: Math.max(0, b - a), height: 12, fill: l.klasa ? LK.pomaranczowy : K.blue, opacity: 0.55, 'data-cz': 'lisc' })); });
        txt(svg, L, OY + 24, mob ? _F('decyzja drzewa sklearn (max_depth = {0})', w.d) : _F('pasek = decyzja drzewa sklearn przy max_depth = {0} (pomarańczowy = „zda”, niebieski = „nie zda”)', w.d), { 'data-cz': 'lisc' });
        w.progi.forEach(q => { svg.appendChild(el('line', { x1: sx(q.t), x2: sx(q.t), y1: 28, y2: OY + 4, stroke: K.muted, 'stroke-width': 1.5, 'stroke-dasharray': '5 4', 'data-cz': 'lisc' }));
          txt(svg, sx(q.t), 24, q.glab + '.', { 'text-anchor': 'middle', fill: K.muted }); });
        for (let x = 3; x <= 12; x++) txt(svg, sx(x), Y0 + 26, x + (x === 12 && !mob ? ' h' : ''), { 'text-anchor': 'middle' });
        txt(svg, Rr, 12, _T('godziny snu przed egzaminem →'), { 'text-anchor': 'end' });
        txt(svg, L, Y1 + 4, EN ? (mob ? 'passed' : 'passed (1)') : (mob ? 'zdał' : 'zdał (1)'), { class: 'zw-et', fill: LK.pomaranczowy, 'text-anchor': 'start' });
        txt(svg, L, Y0 + 4, EN ? (mob ? 'failed' : 'failed (0)') : (mob ? 'nie' : 'nie zdał (0)'), { class: 'zw-et', fill: K.blue });
        // Twój podział (zielony)
        svg.appendChild(el('line', { x1: sx(w.s), x2: sx(w.s), y1: 30, y2: OY - 10, stroke: LK.zielony, 'stroke-width': 3, 'data-cz': 'podzial' }));
        txt(svg, sx(w.s), 40, '≤ ' + pl(w.s) + ' | > ' + pl(w.s), { 'text-anchor': 'middle', class: 'zw-et', fill: LK.zielony, 'data-cz': 'podzial' });
        DT_X.forEach((x, i) => {
          const yi = w.y[i], dobrze = w.pred[i] === yi;
          const g = el('g', { class: 'zw-ciagnij', tabindex: 0, role: 'button', 'data-fokus': 'dt' + i, 'aria-label': EN ? 'student, sleep ' + x + ' h: ' + (yi ? 'passed' : 'failed') + ' (up / down arrow changes it)' : 'uczeń, sen ' + x + ' h: ' + (yi ? 'zdał' : 'nie zdał') + ' (strzałka w górę / w dół zmienia)' });
          g.appendChild(el('circle', { cx: sx(x), cy: yi ? Y1 + 18 : Y0 - 18, r: 10, fill: yi ? LK.pomaranczowy : K.blue, stroke: dobrze ? K.paper : K.rust, 'stroke-width': dobrze ? 2 : 3.5, 'data-cz': 'y' }));
          if (!dobrze) txt(svg, sx(x), (yi ? Y1 + 18 : Y0 - 18) + 4, '✗', { 'text-anchor': 'middle', fill: K.paper, 'font-weight': 700 });
          const ustaw = v => { if (v === st.y[i]) return; const nowe = st.y.slice(); nowe[i] = v; const s = nowe.reduce((a, c) => a + c, 0); if (s > 0 && s < nowe.length) st.y = nowe; };
          api.przeciagaj(g, (X, Y) => ustaw(Y < (Y1 + Y0) / 2 ? 1 : 0));
          api.strzalki(g, (dx, dy) => { if (dy) ustaw(dy > 0 ? 1 : 0); }, true);
          svg.appendChild(g);
        });
        // słupki gini: przed podziałem, lewa, prawa, ważona średnia
        const G0 = H1 + 10, GB = H - 22, gy = v => GB - v / 0.5 * (GB - G0 - 30), sl = EN ? [['before', w.g0, K.muted, 'g0'], [mob ? 'left' : 'left ≤ ' + pl(w.s), w.gL, LK.zielony, 'gl'], [mob ? 'right' : 'right > ' + pl(w.s), w.gP, LK.zielony, 'gp'], [mob ? 'mean' : 'weighted mean', w.gW, K.ink, 'gw']]
          : [['przed', w.g0, K.muted, 'g0'], [mob ? 'lewa' : 'lewa ≤ ' + pl(w.s), w.gL, LK.zielony, 'gl'], [mob ? 'prawa' : 'prawa > ' + pl(w.s), w.gP, LK.zielony, 'gp'], [mob ? 'średnia' : 'średnia ważona', w.gW, K.ink, 'gw']];
        txt(svg, L, G0 + 4, _T(mob ? 'gini (0 = czysto, 0,5 = pół na pół)' : 'gini = jak bardzo wymieszana grupa (0 = sami zdali albo sami nie, 0,5 = pół na pół)'));
        svg.appendChild(el('line', { x1: L, x2: Rr, y1: GB, y2: GB, stroke: K.muted }));
        const bw = Math.min(70, (Rr - L) / 4 * 0.55);
        sl.forEach(([et, v, kol, cz], j) => { const cx = L + (j + 0.5) * (Rr - L) / 4;
          svg.appendChild(el('rect', { x: cx - bw / 2, y: gy(v), width: bw, height: Math.max(1, GB - gy(v)), fill: kol, opacity: j === 3 ? 0.9 : 0.6, rx: 2, 'data-cz': cz }));
          txt(svg, cx, gy(v) - 4, pl(v, 3), { 'text-anchor': 'middle' }); txt(svg, cx, GB + 14, et, { 'text-anchor': 'middle' }); });
      },
    },
  }, {
    takze: ['pojecie-drzewo-decyzyjne', 'metoda-ml-drzewo-criterion'],
    zajawka: 'godziny snu → zdał: drzewo szuka pytania „sen ≤ ?”, które najlepiej rozdziela grupy (gini), a max_depth mówi, ile pytań wolno zadać',
    lead: 'Dziesięć osób spało przed egzaminem od 3 do 12 godzin. Za mało snu — źle, za dużo (zaspał?) — też źle. Prosta krzywa tu nie pasuje, ale drzewo decyzyjne radzi sobie łatwo: zadaje pytania tak / nie („czy spał ≤ 5,5 h?”) i dzieli ludzi na coraz czystsze grupy. Ty wybierasz pierwsze pytanie, sklearn pokazuje swoje drzewo.',
    przewidz: { pytanie: 'Pozwalamy drzewu zadać 3 pytania zamiast 1 (max_depth = 3). Trafia teraz wszystkich 10 osób na danych, na których się uczyło. Czy to znaczy, że lepiej przewidzi NOWYCH uczniów?', opcje: ['tak — 10 z 10 to najlepszy możliwy model', 'niekoniecznie — mogło nauczyć się wyjątku na pamięć', 'nie — drzewo zawsze się myli'], poprawna: 1,
      ustaw: { d: 3 },
      wyjasnienie: 'Ustawiłem max_depth = 3: trafnie {{traf}} z 10. Ale trzecie pytanie wydzieliło osobny „listek” dla jednej osoby (12 h snu, zdała) — to raczej przypadek niż reguła. Nowy uczeń z 12 h snu wcale nie musi zdać. Tak wygląda przeuczenie: głębsze drzewo zapamiętuje wyjątki. Dlatego max_depth dobiera się na walidacji, nie na danych treningowych.' },
    obraz_tytul: 'przesuwaj swój podział; przeciągnij kropkę w górę (zdał) albo w dół (nie zdał)',
    obraz_opis: 'Dziesięć osób na osi godzin snu w dwóch rzędach (zdał / nie zdał), zielona linia podziału, przerywane podziały sklearn, pasek decyzji drzewa i słupki gini',
    podpis: 'Kropki u góry (<b class="k-pomaranczowy">pomarańczowe</b>) = zdał, na dole (<b class="k-niebieski">niebieskie</b>) = nie zdał; <b class="k-czerwony">czerwona obwódka ✗</b> = drzewo sklearn myli się przy tej osobie. <b class="k-zielony">Zielona linia</b> = Twoje pytanie „sen ≤ ?”. Przerywane linie = pytania sklearn (numer = poziom), pasek pod osią = decyzja drzewa. Na dole: gini grup.',
    kontrolki: [
      { param: 's', typ: 'suwak', min: 3.5, max: 11.5, krok: 1, wartosc: 5.5, etykieta: 'Twoje pytanie: sen ≤', jednostka: ' h' },
      { param: 'd', typ: 'przelacznik', etykieta: 'max_depth sklearn:', opcje: [['1', 1], ['2', 2], ['3', 3]], wartosc: 1 },
      { typ: 'przycisk', akcja: 'najlepszy', etykieta: '⤓ ustaw jak sklearn (1. pytanie)' },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ wróć do początku' },
    ],
    liczby: [
      { et: 'gini po Twoim podziale', w: '{{gW|3}}', pod: 'było {{g0|3}} → zysk {{zysk|3}}', cz: 'gw' },
      { et: 'lewa / prawa grupa', w: '{{gL|3}} / {{gP|3}}', pod: 'zdało {{zL}} z {{nL}} · {{zP}} z {{nP}}', cz: 'gl gp' },
      { et: '1. pytanie sklearn', w: 'sen ≤ {{t1_txt}}', pod: 'gini {{najW|3}} — najmniejsze możliwe', cz: 'lisc' },
      { et: 'trafnie (max_depth = {{d}})', w: '{{traf}} z 10', pod: 'liści: {{lisci}}', cz: 'lisc' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'najlepszy', rowne: 1 }, kolor: 'good', tekst: '<b>Najlepsze pierwsze pytanie:</b> sen ≤ {{s}} h daje gini {{gW|3}} — najmniej ze wszystkich możliwych podziałów. Dokładnie to pytanie wybiera <code>DecisionTreeClassifier</code>: sprawdza każdy próg po kolei i bierze ten, po którym grupy są najczystsze.' },
        { gdy: { w: 'zysk', do: 0.02 }, kolor: 'bad', tekst: '<b>Pytanie prawie nic nie daje:</b> gini spadło tylko z {{g0|3}} do {{gW|3}}. Obie grupy są wymieszane tak samo jak przed podziałem — takie pytanie nie pomaga zgadywać.' },
        { gdy: { w: 'traf', rowne: 10 }, kolor: 'mid', tekst: '<b>10 z 10 na treningu:</b> drzewo z max_depth = {{d}} ma {{lisci}} liści i nie myli się ani razu. Uważaj: małe listki z 1 osobą to często wyjątki zapamiętane na pamięć (przeuczenie). Sprawdź model na nowych danych.' },
        { kolor: 'mid', tekst: '<b>Da się lepiej:</b> Twoje pytanie zmniejsza gini z {{g0|3}} do {{gW|3}}, a najlepsze (sen ≤ {{t1_txt}}) do {{najW|3}}. Szukaj miejsca, gdzie po jednej stronie zostają prawie sami „zdał”, a po drugiej prawie sami „nie zdał”.' },
      ],
      akapity: [
        '<b>Sens.</b> Drzewo decyzyjne to gra w „20 pytań”: „czy sen ≤ 5,5 h?” → tak / nie → kolejne pytanie → … → na końcu (w liściu) decyzja. W każdym liściu wygrywa większość: jeśli zdało więcej osób, liść mówi „zda”. Pytania model wymyśla sam z danych.',
        '<b>Gini — jak bardzo wymieszana grupa.</b> Wylosuj dwie osoby z grupy (ze zwracaniem): gini = szansa, że mają RÓŻNE wyniki. Sami „zdał” → 0 (czysto). Pół na pół → 0,5 (najgorzej). Teraz lewa grupa ma gini {{gL|3}}, prawa {{gP|3}}.',
        '<b>Jak drzewo wybiera pytanie.</b> Sprawdza każdy możliwy próg (3,5 · 4,5 · … · 11,5) i liczy średnie gini obu grup, ważone liczbą osób: większa grupa liczy się bardziej. Wybiera próg z najmniejszą średnią — tu sen ≤ {{t1_txt}} (gini {{najW|3}}). Potem to samo robi osobno w każdej grupie.',
        '<b>max_depth — ile pytań po kolei.</b> 1 = jedno pytanie (2 liście), 2 = do dwóch pytań (do 4 liści), 3 = do trzech. Przy max_depth = 1 trafnie {{traf_d1}} z 10, przy 3 — {{traf_d3}} z 10. Głębsze drzewo zawsze lepiej pasuje do danych treningowych, ale może uczyć się wyjątków — to główny „hamulec” przeuczenia drzewa.',
      ],
    },
    biblioteka: {
      intro: 'To samo w scikit-learn — <code>export_text</code> wypisuje pytania drzewa, a gini Twojego podziału liczymy z dwóch grup:',
      kod: R`import numpy as np
from sklearn.tree import DecisionTreeClassifier, export_text

sen = np.array([[3], [4], [5], [6], [7], [8], [9], [10], [11], [12]])
zdal = np.array({{y_txt}})  #@y

model = DecisionTreeClassifier(max_depth={{d_py}}, random_state=0)  #@lisc
model.fit(sen, zdal)
print(export_text(model, feature_names=["sen"]))  #@lisc
#> {{drzewo_txt}}
#>
print("przewiduje:", model.predict(sen).tolist())  #@lisc
#> przewiduje: {{pred_txt}}
print(f"trafnie: {(model.predict(sen) == zdal).sum()} z 10")  #@lisc
#> trafnie: {{traf}} z 10`,
      opis: '<code>criterion="gini"</code> to domyślna miara (druga popularna: <code>"entropy"</code> — prawie zawsze wybiera te same pytania). Drzewo hamujesz: <code>max_depth</code> (ile pytań), <code>min_samples_leaf</code> (ile osób najmniej w liściu — np. 2 zabroniłoby liścia z jedną osobą), <code>max_leaf_nodes</code>. Rysunek drzewa: <code>plot_tree(model, feature_names=["sen"], filled=True)</code>. Ważność cechy: <code>model.feature_importances_</code>.',
    },
    wzor: {
      intro: 'Gini jednej grupy, potem średnia ważona dwóch grup po podziale:',
      tex: [R`\cz{gl gp}{\text{gini} = 1 - p_{\text{zdał}}^2 - p_{\text{nie}}^2} \qquad \cz{gw}{\text{gini}_{\text{po}} = \frac{n_L}{n}\,\text{gini}_L + \frac{n_P}{n}\,\text{gini}_P}`,
        R`\cz{podzial}{\text{sen} \le {{s_py}}}:\quad \frac{ {{nL}} }{10}\cdot {{gL|3}} + \frac{ {{nP}} }{10}\cdot {{gP|3}} = {{gW|3}} \qquad \cz{g0}{\text{przed: } {{g0|3}}}`],
      legenda: [['gl', R`\text{gini}_L`, 'wymieszanie lewej grupy (sen ≤ próg)'], ['gp', R`\text{gini}_P`, 'wymieszanie prawej grupy'], ['gw', R`\text{gini}_{\text{po}}`, 'średnia ważona liczbą osób — drzewo szuka najmniejszej'],
        ['podzial', R`\text{sen} \le s`, 'pytanie w węźle drzewa'], ['g0', R`\text{przed}`, 'gini całej grupy przed pytaniem'], ['lisc', R`\text{liść}`, 'koniec ścieżki: decyzja = większość w grupie']],
      python: R`zdal = {{y_txt}}  #@y
sen = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
prog = {{s_py}}  #@podzial

def gini(grupa):
    if not grupa:
        return 0.0
    p1 = sum(grupa) / len(grupa)
    return 1 - p1 ** 2 - (1 - p1) ** 2

lewa = [z for s, z in zip(sen, zdal) if s <= prog]  #@podzial
prawa = [z for s, z in zip(sen, zdal) if s > prog]  #@podzial
print("lewa:", lewa, "prawa:", prawa)
#> lewa: {{lewa_txt}} prawa: {{prawa_txt}}
print(f"gini: przed {gini(zdal):.3f}, lewa {gini(lewa):.3f}, prawa {gini(prawa):.3f}")  #@g0 gl gp
#> gini: przed {{g0|3}}, lewa {{gL|3}}, prawa {{gP|3}}
po = (len(lewa) * gini(lewa) + len(prawa) * gini(prawa)) / len(zdal)  #@gw
print(f"gini po podziale: {po:.3f}")  #@gw
#> gini po podziale: {{gW|3}}`,
      po: 'sklearn robi dokładnie to, tylko dla każdego progu po kolei, a potem powtarza w każdej grupie (rekurencja), aż grupa jest czysta albo skończy się max_depth. Liczby nie zależą od skali cechy — dlatego drzewa NIE potrzebują standaryzacji.',
    },
    wynika: {
      strefy: [
        { kolor: 'good', gdy: { w: 'zysk', od: 0.15 }, html: '<b>Dobre pytanie</b> (gini spada o 0,15 i więcej): grupy po podziale są wyraźnie czystsze.' },
        { kolor: 'mid', gdy: { w: 'zysk', od: 0.02, do: 0.15 }, html: '<b>Słabe pytanie:</b> coś rozdziela, ale grupy dalej są mocno wymieszane.' },
        { kolor: 'bad', gdy: { w: 'zysk', do: 0.02 }, html: '<b>Bezużyteczne pytanie:</b> po podziale grupy są tak samo wymieszane jak przed.' },
      ],
      praktyka: '<b>W praktyce DA/ML:</b> pojedyncze drzewo to model, który łatwo wytłumaczyć szefowi („klienci z umową &lt; 3 mies. i bez rabatu odchodzą”) — dobry do pokazania reguł. Do przewidywania częściej bierze się las losowy (<code>RandomForestClassifier</code>) albo boosting — to wiele drzew naraz, mniej wrażliwych na wyjątki. <code>max_depth</code> i <code>min_samples_leaf</code> dobierasz w <code>GridSearchCV</code>.',
    },
    zadania: [
      { tresc: '<b>A.</b> Na danych startowych znajdź swoje pytanie „sen ≤ ?”, które daje NAJMNIEJSZE gini po podziale (bez przycisku).', warunek: [{ w: 'domyslne', rowne: 1 }, { w: 'najlepszy', rowne: 1 }], stan: 'sen ≤ {{s}} h · gini po podziale {{gW|3}}', ok: 'sen ≤ 6,5 h zostawia z lewej 4 osoby (zdała 1), z prawej 6 (zdały 4) — gini 0,417.', podpowiedz: 'Przejedź suwakiem przez wszystkie progi i patrz na czarny słupek „średnia ważona”.' },
      { tresc: '<b>B.</b> Na danych startowych ustaw najmniejsze max_depth, przy którym drzewo trafia wszystkich 10 osób.', warunek: [{ w: 'domyslne', rowne: 1 }, { w: 'traf', rowne: 10 }, { w: 'd', rowne: 3 }], stan: 'max_depth {{d}} · trafnie {{traf}} z 10', ok: 'Trzy pytania. Ale trzecie istnieje tylko dla jednej osoby (12 h snu) — na nowych danych pewnie by nie pomogło.', podpowiedz: 'Przełączaj max_depth i patrz na liczbę „trafnie”.' },
      { tresc: '<b>C.</b> W grupie są 4 osoby: 3 zdały, 1 nie. Ile wynosi gini? (3 miejsca po przecinku)', odpowiedz: 0.375, tolerancja: 0.001, wyjasnienie: '1 − (3/4)² − (1/4)² = 1 − 0,5625 − 0,0625 = 0,375.', podpowiedz: 'p_zdał = 0,75; p_nie = 0,25.' },
    ],
  });

  // ════════════════════ 4. STANDARYZACJA — wiek i dochód klientów, nowy klient, kNN przed i po StandardScaler ════════════════════
  const SD_W = [22, 27, 34, 41, 52, 58];
  const SD_D = [4, 8.5, 3.5, 9, 5, 10.5];          // tys. zł
  const SD_Y = [0, 1, 0, 1, 0, 1];
  const sdSrSd = a => { const sr = pysum(a) / a.length; return { sr, sd: Math.sqrt(pysum(a.map(v => (v - sr) ** 2)) / a.length) }; };
  function sdSasiedzi(pkt, nowy, k) {
    const d = pkt.map((p, i) => ({ i, d: Math.sqrt((p[0] - nowy[0]) ** 2 + (p[1] - nowy[1]) ** 2) })).sort((a, b) => a.d - b.d || a.i - b.i);
    const s = d.slice(0, k), glos = s.reduce((a, q) => a + SD_Y[q.i], 0);
    return { dyst: pkt.map((p, i) => d.find(q => q.i === i).d), sasiedzi: s.map(q => q.i), r: s[k - 1].d, decyzja: glos * 2 > k ? 1 : 0 };
  }

  dodaj('metoda-ml-generalizacja-cv-leakage-api-2', 'standaryzacja', {
    start: () => ({ wiek: 50, doch: 9, jedn: 'tys', widok: 'bez', k: 1 }),
    akcje: { reset: st => { st.wiek = 50; st.doch = 9; st.jedn = 'tys'; st.widok = 'bez'; st.k = 1; } },
    policz(st) {
      const wiek = +st.wiek, doch = +st.doch, k = +st.k, zl = st.jedn === 'zl', mn = zl ? 1000 : 1;
      const D = SD_D.map(v => v * mn), nd = doch * mn;
      const A = sdSrSd(SD_W), B = sdSrSd(D);
      const zW = SD_W.map(v => (v - A.sr) / A.sd), zD = D.map(v => (v - B.sr) / B.sd), nzW = (wiek - A.sr) / A.sd, nzD = (nd - B.sr) / B.sd;
      const bez = sdSasiedzi(SD_W.map((v, i) => [v, D[i]]), [wiek, nd], k);
      const bezT = sdSasiedzi(SD_W.map((v, i) => [v, SD_D[i]]), [wiek, doch], k), bezZ = sdSasiedzi(SD_W.map((v, i) => [v, SD_D[i] * 1000]), [wiek, doch * 1000], k);
      const std = sdSasiedzi(zW.map((v, i) => [v, zD[i]]), [nzW, nzD], k);
      const tu = st.widok === 'std' ? std : bez;
      const dec = q => EN ? (q.decyzja ? 'buys' : 'does not buy') : (q.decyzja ? 'kupi' : 'nie kupi'), nr = q => lista(q.sasiedzi.map(i => i + 1).sort((a, b) => a - b));
      return { wiek, doch, k, zl: zl ? 1 : 0, jedn: st.jedn, widok: st.widok, D, nd, srW: A.sr, sdW: A.sd, srD: B.sr, sdD: B.sd, zW, zD, nzW, nzD, bez, std, tu,
        dec_bez: dec(bez), dec_std: dec(std), dbez: bez.decyzja, dstd: std.decyzja, dec_tu: dec(tu), sas_bez: nr(bez), sas_std: nr(std), sas_tu: nr(tu),
        rozne: bez.decyzja !== std.decyzja ? 1 : 0, jedn_zmienia: bezT.decyzja !== bezZ.decyzja ? 1 : 0, dec_bezT: dec(bezT), dec_bezZ: dec(bezZ),
        jedn_txt: EN ? (zl ? 'PLN' : 'k PLN') : (zl ? 'zł' : 'tys. zł'), X_txt: SD_W.map((v, i) => '[' + v + ', ' + py(D[i]) + ']').join(', '), y_txt: lista(SD_Y),
        nowy_txt: '[' + py(wiek) + ', ' + py(nd) + ']', wiek_py: py(wiek), nd_py: py(nd), D_txt: lista(D.map(v => py(v))), dyst_txt: std.dyst.map(v => py(v, 2)).join(' ') };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560, P = Math.min(W - (mob ? 30 : 60), 330), H = P + 64; api.rozmiar(W, H);
        const X0 = Math.round((W - P) / 2), Y0 = 30;
        const pkt = w.widok === 'std' ? w.zW.map((v, i) => [v, w.zD[i]]) : SD_W.map((v, i) => [v, w.D[i]]);
        const nowy = w.widok === 'std' ? [w.nzW, w.nzD] : [w.wiek, w.nd];
        // ta sama skala na obu osiach — tak „widzi” odległości model
        const xs = pkt.map(p => p[0]).concat(nowy[0]), ys = pkt.map(p => p[1]).concat(nowy[1]);
        const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2, span = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) * 1.25 || 1;
        const sc = P / span, sx = v => X0 + P / 2 + (v - cx) * sc, sy = v => Y0 + P / 2 - (v - cy) * sc;
        svg.appendChild(el('rect', { x: X0, y: Y0, width: P, height: P, fill: 'none', stroke: K.muted }));
        txt(svg, X0, Y0 - 10, w.widok === 'std' ? _T('po StandardScaler: obie osie w „odchyleniach” (z)') : _F('bez skalowania, ta sama skala na obu osiach (wiek w latach, dochód w {0})', w.jedn_txt), { class: 'zw-et' });
        txt(svg, X0 + P, Y0 + P + 16, EN ? (w.widok === 'std' ? 'age (z) →' : 'age (years) →') : (w.widok === 'std' ? 'wiek (z) →' : 'wiek (lata) →'), { 'text-anchor': 'end' });
        txt(svg, X0 + 4, Y0 + P + 16, (EN ? '↑ income (' : '↑ dochód (') + (w.widok === 'std' ? 'z' : w.jedn_txt) + ')');
        // koło: wszystko w środku jest bliżej niż k-ty sąsiad
        svg.appendChild(el('circle', { cx: sx(nowy[0]), cy: sy(nowy[1]), r: Math.max(2, w.tu.r * sc), fill: LK.zielony, opacity: 0.1, stroke: LK.zielony, 'stroke-dasharray': '5 4', 'data-cz': 'odl' }));
        w.tu.sasiedzi.forEach(i => svg.appendChild(el('line', { x1: sx(nowy[0]), y1: sy(nowy[1]), x2: sx(pkt[i][0]), y2: sy(pkt[i][1]), stroke: LK.zielony, 'stroke-width': 2.5, 'data-cz': 'odl' })));
        const zaj = {};
        pkt.forEach((p, i) => { const key = Math.round(sx(p[0]) / 6) + ':' + Math.round(sy(p[1]) / 6), n = zaj[key] = (zaj[key] || 0) + 1, dx = (n - 1) * 15;
          svg.appendChild(el('circle', { cx: sx(p[0]) + dx, cy: sy(p[1]), r: 9, fill: SD_Y[i] ? LK.pomaranczowy : K.blue, stroke: K.paper, 'stroke-width': 2, 'data-cz': 'z' }));
          txt(svg, sx(p[0]) + dx, sy(p[1]) + 4, i + 1, { 'text-anchor': 'middle', fill: K.paper, 'font-weight': 700 }); });
        svg.appendChild(el('path', { d: 'M' + sx(nowy[0]) + ' ' + (sy(nowy[1]) - 11) + 'l3.2 7.5 8 .6-6.1 5.2 1.9 7.8-7-4.2-7 4.2 1.9-7.8-6.1-5.2 8-.6z', fill: K.ink, stroke: K.paper, 'stroke-width': 1.5 }));
        txt(svg, X0 + 6, Y0 + P - 8, _F('★ nowy klient → {0} (sąsiedzi {1})', w.dec_tu, w.sas_tu), { class: 'zw-et', fill: w.tu.decyzja ? LK.pomaranczowy : K.blue });
        if (w.widok === 'bez') txt(svg, X0 + P - 4, Y0 + 14, EN ? '1 year of age = ' + (w.zl ? '1 PLN' : '1 k PLN') : 'na 1 rok wieku przypada ' + (w.zl ? '1 zł' : '1 tys. zł'), { 'text-anchor': 'end', fill: K.muted });
      },
    },
  }, {
    takze: ['pojecie-standaryzacja', 'metoda-slownik-idiomy-algorytmy-1'],
    zajawka: 'wiek w latach i dochód w zł: bez skalowania kNN patrzy tylko na jedną cechę; StandardScaler sprowadza obie do „ile odchyleń od średniej”',
    lead: 'Sklep zna 6 klientów: wiek, dochód i czy kupili. Przychodzi nowy klient — kNN szuka najbliższego znanego klienta i zgaduje tak jak on. Kłopot: wiek liczymy w latach (różnice rzędu 30), a dochód w tysiącach albo złotych (różnice rzędu 7 albo 7000). Bez skalowania „odległość” liczy prawie tylko jedną cechę. Zobacz, jak zmiana jednostki zmienia decyzję — i jak StandardScaler to naprawia.',
    przewidz: { pytanie: 'Bez skalowania zmieniamy tylko JEDNOSTKĘ dochodu: z tys. zł na zł (te same pieniądze, liczby 1000 razy większe). Czy kNN może zmienić decyzję o nowym kliencie?', opcje: ['nie — to te same pieniądze', 'tak — zmieni się, która cecha liczy się w odległości', 'tylko gdy dochód jest ujemny'], poprawna: 1,
      ustaw: { jedn: 'zl', widok: 'bez', wiek: 50, doch: 9, k: 1 },
      wyjasnienie: 'Ustawiłem dochód w zł. Bez skalowania w tys. zł model mówi: {{dec_bezT}}, w zł: {{dec_bezZ}}. W zł różnice dochodu (tysiące) zagłuszają różnice wieku (dziesiątki lat) — rysunek zrobił się wąski i wysoki. Model nie powinien zależeć od tego, w czym liczysz pieniądze; po StandardScaler nie zależy.' },
    obraz_tytul: 'ustaw nowego klienta (★) suwakami; przełącz jednostkę i skalowanie',
    obraz_opis: 'Sześciu klientów w kwadracie z tą samą skalą na obu osiach, gwiazdka nowego klienta, zielone linie do najbliższych sąsiadów i koło zasięgu',
    podpis: 'Kropki z numerem = znani klienci: <b class="k-pomaranczowy">pomarańczowe</b> kupili, <b class="k-niebieski">niebieskie</b> nie. ★ = nowy klient. <b class="k-zielony">Zielone linie</b> = najbliżsi sąsiedzi, koło = ich zasięg. Rysunek ma TĘ SAMĄ skalę na obu osiach — tak odległości widzi kNN. Bez skalowania jedna oś się „spłaszcza”.',
    kontrolki: [
      { param: 'wiek', typ: 'suwak', min: 20, max: 60, krok: 1, wartosc: 50, etykieta: 'wiek nowego klienta', jednostka: ' lat' },
      { param: 'doch', typ: 'suwak', min: 2, max: 12, krok: 0.5, wartosc: 9, etykieta: 'dochód nowego klienta', jednostka: ' tys. zł' },
      { param: 'jedn', typ: 'przelacznik', etykieta: 'dochód zapisany w:', opcje: [['tys. zł', 'tys'], ['zł', 'zl']], wartosc: 'tys' },
      { param: 'widok', typ: 'przelacznik', etykieta: 'model widzi:', opcje: [['bez skalowania', 'bez'], ['po StandardScaler', 'std']], wartosc: 'bez' },
      { param: 'k', typ: 'przelacznik', etykieta: 'k (sąsiedzi):', opcje: [['1', 1], ['3', 3]], wartosc: 1 },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ wróć do początku' },
    ],
    liczby: [
      { et: 'bez skalowania ({{jedn_txt}})', w: '{{dec_bez}}', pod: 'sąsiedzi: {{sas_bez}}', cz: 'odl' },
      { et: 'po StandardScaler', w: '{{dec_std}}', pod: 'sąsiedzi: {{sas_std}}', cz: 'z' },
      { et: 'nowy klient w z', w: '{{nzW|2}} / {{nzD|2}}', pod: 'wiek / dochód (ile odchyleń od średniej)', cz: 'z' },
      { et: 'średnia ± odchylenie', w: '{{srW|1}} ± {{sdW|1}} lat', pod: 'dochód {{srD|2}} ± {{sdD|2}} {{jedn_txt}}', cz: 'sr sd' },
    ],
    slowa: {
      ocena: [
        { gdy: { w: 'rozne', rowne: 1 }, kolor: 'bad', tekst: '<b>Skalowanie zmienia decyzję:</b> bez skalowania model mówi „{{dec_bez}}” (sąsiedzi {{sas_bez}}), po StandardScaler — „{{dec_std}}” (sąsiedzi {{sas_std}}). Bez skalowania jedna cecha zagłusza drugą, więc decyzja zależy od jednostek, a nie od klienta.' },
        { gdy: { w: 'jedn_zmienia', rowne: 1 }, kolor: 'bad', tekst: '<b>Jednostka zmienia decyzję:</b> bez skalowania w tys. zł model mówi „{{dec_bezT}}”, w zł — „{{dec_bezZ}}”. To ten sam klient i te same pieniądze! Po StandardScaler wynik zawsze „{{dec_std}}”, bez względu na jednostkę.' },
        { kolor: 'good', tekst: '<b>Tu wszystkie wersje się zgadzają</b> („{{dec_std}}”). Ale to przypadek, nie reguła — przesuń nowego klienta (np. wiek 50, dochód 9 tys.) i zobacz, jak bez skalowania decyzja zależy od jednostek.' },
      ],
      akapity: [
        '<b>Sens.</b> kNN mierzy odległość linijką: √(różnica wieku² + różnica dochodu²). Liczby nie mają jednostek — 10 lat i 10 zł to dla niego tyle samo. W tys. zł różnice wieku (dziesiątki) zagłuszają dochód; w zł różnice dochodu (tysiące) zagłuszają wiek. Na rysunku widać to jako „spłaszczoną” chmurę.',
        '<b>StandardScaler.</b> Dla każdej cechy osobno: odejmij średnią i podziel przez odchylenie standardowe. Wynik z = „ile odchyleń od średniej”: 0 = przeciętny, 1 = wyraźnie więcej, −1 = wyraźnie mniej. Nowy klient: wiek z = {{nzW|2}}, dochód z = {{nzD|2}}. Obie cechy mają teraz tę samą „wagę” w odległości.',
        '<b>Jednostka przestaje mieć znaczenie.</b> Dochód w zł ma 1000 razy większą średnią i 1000 razy większe odchylenie — po podzieleniu z wychodzi identyczne. Dlatego po StandardScaler decyzja to „{{dec_std}}” zarówno w tys. zł, jak i w zł.',
        '<b>Kiedy skalować.</b> Zawsze, gdy model liczy odległości albo kroki: kNN, SVM, k-means, PCA, regresja z karą (Ridge, Lasso, LogisticRegression z alpha albo C), sieci neuronowe. NIE trzeba przy drzewach i lasach — one tylko porównują „czy wiek ≤ 40?”, a to pytanie działa w każdej skali.',
      ],
    },
    biblioteka: {
      intro: 'To samo w scikit-learn — ten sam kNN bez skalowania i po <code>StandardScaler</code>:',
      kod: R`import numpy as np
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier

X = np.array([{{X_txt}}])   # wiek, dochód ({{jedn_txt}})
kupil = np.array({{y_txt}})
nowy = np.array([{{nowy_txt}}])

knn = KNeighborsClassifier(n_neighbors={{k}}).fit(X, kupil)  #@odl
sasiedzi = sorted((knn.kneighbors(nowy, return_distance=False)[0] + 1).tolist())
print("bez skalowania:", sasiedzi, "→", knn.predict(nowy)[0])  #@odl
#> bez skalowania: {{sas_bez}} → {{dbez}}

skaler = StandardScaler()
X_std = skaler.fit_transform(X)  #@z
print(f"średnie: {skaler.mean_[0]:.2f}, {skaler.mean_[1]:.2f}")  #@sr
#> średnie: {{srW|2}}, {{srD|2}}
print(f"odchylenia: {skaler.scale_[0]:.2f}, {skaler.scale_[1]:.2f}")  #@sd
#> odchylenia: {{sdW|2}}, {{sdD|2}}
nowy_std = skaler.transform(nowy)  #@z
print(f"nowy w z: {nowy_std[0][0]:.2f}, {nowy_std[0][1]:.2f}")  #@z
#> nowy w z: {{nzW|2}}, {{nzD|2}}
knn_std = KNeighborsClassifier(n_neighbors={{k}}).fit(X_std, kupil)
sasiedzi = sorted((knn_std.kneighbors(nowy_std, return_distance=False)[0] + 1).tolist())
print("po StandardScaler:", sasiedzi, "→", knn_std.predict(nowy_std)[0])  #@odl
#> po StandardScaler: {{sas_std}} → {{dstd}}`,
      opis: '<code>fit_transform</code> na danych treningowych (uczy się średnich i odchyleń: <code>mean_</code>, <code>scale_</code>), a nowe dane tylko <code>transform</code> — tymi samymi liczbami. Nigdy <code>fit</code> na teście (wyciek danych). Najwygodniej w <code>make_pipeline(StandardScaler(), KNeighborsClassifier())</code> — pipeline pilnuje tego sam, także w <code>cross_val_score</code>. Przy wartościach odstających lepszy bywa <code>RobustScaler</code> (mediana i IQR).',
    },
    wzor: {
      intro: 'Dla każdej cechy osobno: średnia, odchylenie (dzielone przez n, jak w StandardScaler), potem z:',
      tex: [R`\cz{sr}{\bar{x} = \frac{1}{n}\sum x_i} \qquad \cz{sd}{\sigma = \sqrt{\frac{1}{n}\sum (x_i - \bar{x})^2}} \qquad \cz{z}{z = \frac{x - \bar{x}}{\sigma}}`,
        R`\cz{odl}{d = \sqrt{(z_{\text{wiek}} - z'_{\text{wiek}})^2 + (z_{\text{doch}} - z'_{\text{doch}})^2}} \qquad z_{\text{wiek}}^{\text{nowy}} = \frac{ {{wiek_py}} - {{srW|2}} }{ {{sdW|2}} } = {{nzW|2}}`],
      legenda: [['sr', R`\bar{x}`, 'średnia cechy (np. wiek)'], ['sd', R`\sigma`, 'odchylenie standardowe: typowa odległość od średniej'], ['z', R`z`, 'ile odchyleń od średniej — bez jednostek'], ['odl', R`d`, 'odległość, z której korzysta kNN']],
      python: R`import math

wiek = [22, 27, 34, 41, 52, 58]
dochod = {{D_txt}}
nowy_wiek, nowy_doch = {{wiek_py}}, {{nd_py}}

def srednia_odch(lista):
    sr = sum(lista) / len(lista)  #@sr
    odch = math.sqrt(sum((v - sr) ** 2 for v in lista) / len(lista))  #@sd
    return sr, odch

sw, ow = srednia_odch(wiek)
sd, od = srednia_odch(dochod)
zw = [(v - sw) / ow for v in wiek]  #@z
zd = [(v - sd) / od for v in dochod]  #@z
nzw, nzd = (nowy_wiek - sw) / ow, (nowy_doch - sd) / od  #@z
print(f"nowy w z: {nzw:.2f}, {nzd:.2f}")  #@z
#> nowy w z: {{nzW|2}}, {{nzD|2}}
odl = [math.sqrt((a - nzw) ** 2 + (b - nzd) ** 2) for a, b in zip(zw, zd)]  #@odl
print("odległości:", " ".join(f"{d:.2f}" for d in odl))  #@odl
#> odległości: {{dyst_txt}}`,
      po: 'Najmniejsza odległość = najbliższy sąsiad. Gdy liczysz to samo na surowych liczbach (bez z), odległość prawie w całości bierze się z cechy o większych liczbach — to właśnie widać na rysunku „bez skalowania”.',
    },
    wynika: {
      strefy: [
        { kolor: 'bad', gdy: { w: 'rozne', rowne: 1 }, html: '<b>Decyzja zależy od skalowania:</b> bez StandardScaler model słucha tylko jednej cechy. Tak wyglądają „dziwne” wyniki kNN / SVM na surowych danych.' },
        { kolor: 'good', gdy: { w: 'rozne', rowne: 0 }, html: '<b>Ta sama decyzja:</b> tym razem obie wersje zgadzają się — ale na innym kliencie albo w innej jednostce może być inaczej. Skaluj zawsze przy modelach od odległości.' },
      ],
      praktyka: '<b>W praktyce DA/ML:</b> skalowanie to standardowy krok przygotowania danych: <code>make_pipeline(StandardScaler(), model)</code> dla kNN, SVM, k-means, PCA, regresji z regularyzacją i sieci. Dla kolumn z wartościami odstającymi — <code>RobustScaler</code>, dla wartości 0–1 — <code>MinMaxScaler</code>. Przy drzewach, lasach i boostingu skalowanie nic nie zmienia.',
    },
    zadania: [
      { tresc: '<b>A.</b> Znajdź takiego nowego klienta (suwaki), dla którego model bez skalowania i model po StandardScaler podejmują RÓŻNE decyzje, przy dochodzie w tys. zł.', warunek: [{ w: 'rozne', rowne: 1 }, { w: 'jedn', rowne: 'tys' }], stan: 'bez: {{dec_bez}} · po StandardScaler: {{dec_std}}', ok: 'Bez skalowania wygrał sąsiad podobny wiekiem, po skalowaniu — podobny dochodem. Tu dochód lepiej przewiduje zakup, więc wersja po StandardScaler ma rację.', podpowiedz: 'Start (50 lat, 9 tys.) już działa; spróbuj też np. 30 lat i 10 tys.' },
      { tresc: '<b>B.</b> Ustaw widok „po StandardScaler” i przełącz dochód na zł. Czy sąsiedzi się zmienili?', warunek: [{ w: 'widok', rowne: 'std' }, { w: 'jedn', rowne: 'zl' }], stan: 'po StandardScaler, dochód w {{jedn_txt}} · sąsiedzi {{sas_std}}', ok: 'Ci sami sąsiedzi i ta sama decyzja — z nie zależy od jednostki (średnia i odchylenie też urosły 1000 razy).', podpowiedz: 'Dwa przełączniki: „model widzi” i „dochód zapisany w”.' },
      { tresc: '<b>C.</b> Średni wiek klientów to 40 lat, odchylenie 8 lat. Ile wynosi z dla klienta, który ma 50 lat?', odpowiedz: 1.25, tolerancja: 0.001, wyjasnienie: 'z = (50 − 40) / 8 = 1,25 — klient jest 1,25 odchylenia powyżej średniej.', podpowiedz: '(x − średnia) / odchylenie.' },
    ],
  });
  // ════════════════════ 5. TEST t (Welch) — czas obsługi: stary (A) i nowy system (B); dane jak w haśle stats.ttest_ind ════════════════════
  const TT_A = [12.1, 11.8, 12.6, 13.0, 12.2, 11.5, 12.9, 12.4];
  const TT_B = [11.2, 11.9, 10.8, 11.5, 12.0, 11.1, 10.9, 11.6];
  const { tcdf, tppf } = Z.STAT, { lgam } = Z.pom;
  const tpdf = (t, df) => Math.exp(lgam((df + 1) / 2) - lgam(df / 2) - 0.5 * Math.log(df * Math.PI) - (df + 1) / 2 * Math.log(1 + t * t / df));
  const r1 = v => Math.round(v * 10) / 10;
  function ttPrzygotuj(a0, b0, delta, k, pow) {
    let A = a0.slice(), B = b0.map(v => v + delta);
    if (k !== 1) { const ma = pysum(A) / A.length, mb = pysum(B) / B.length; A = A.map(v => ma + k * (v - ma)); B = B.map(v => mb + k * (v - mb)); }
    if (pow !== 1) { A = [].concat(...Array(pow).fill(A)); B = [].concat(...Array(pow).fill(B)); }
    return { A, B };
  }
  function ttWelch(A, B) {
    const nA = A.length, nB = B.length, mA = pysum(A) / nA, mB = pysum(B) / nB;
    const vA = pysum(A.map(v => (v - mA) ** 2)) / (nA - 1), vB = pysum(B.map(v => (v - mB) ** 2)) / (nB - 1);
    const se = Math.sqrt(vA / nA + vB / nB), t = (mA - mB) / se;
    const df = (vA / nA + vB / nB) ** 2 / ((vA / nA) ** 2 / (nA - 1) + (vB / nB) ** 2 / (nB - 1));
    return { nA, nB, mA, mB, vA, vB, sA: Math.sqrt(vA), sB: Math.sqrt(vB), se, t, df, p: 2 * (1 - tcdf(Math.abs(t), df)) };
  }

  dodaj('metoda-30-testowanie-hipotez-testy-ab-1', 'testt', {
    start: () => ({ a: TT_A.slice(), b: TT_B.slice(), delta: 0, k: 1, pow: 1 }),
    akcje: { reset: st => { st.a = TT_A.slice(); st.b = TT_B.slice(); st.delta = 0; st.k = 1; st.pow = 1; } },
    policz(st) {
      const delta = +st.delta, k = +st.k, pow = +st.pow, a = st.a.slice(), b = st.b.slice();
      const { A, B } = ttPrzygotuj(a, b, delta, k, pow), r = ttWelch(A, B);
      const p1 = ttWelch(...Object.values(ttPrzygotuj(a, b, delta, k, 1))).p, p4 = ttWelch(...Object.values(ttPrzygotuj(a, b, delta, k, 4))).p;
      const kryt = tppf(0.975, r.df);
      const prep = (delta ? 'B = B + ' + py(delta) + (EN ? '   # shift of B (slider)\n' : '   # przesunięcie B (suwak)\n') : '')
        + (k !== 1 ? 'A = A.mean() + ' + py(k) + ' * (A - A.mean())   # ' + (EN ? 'spread ×' : 'rozrzut ×') + py(k) + '\nB = B.mean() + ' + py(k) + ' * (B - B.mean())\n' : '')
        + (pow !== 1 ? 'A, B = np.repeat(A, ' + pow + '), np.repeat(B, ' + pow + ')   # ' + pow + (EN ? ' times more measurements\n' : ' razy więcej pomiarów\n') : '');
      const prepPy = (delta ? 'B = [b + ' + py(delta) + ' for b in B]\n' : '')
        + (k !== 1 ? 'sa, sb = sum(A) / len(A), sum(B) / len(B)\nA = [sa + ' + py(k) + ' * (x - sa) for x in A]\nB = [sb + ' + py(k) + ' * (x - sb) for x in B]\n' : '')
        + (pow !== 1 ? 'A, B = A * ' + pow + ', B * ' + pow + '\n' : '');
      const domyslne = a.every((v, i) => v === TT_A[i]) && b.every((v, i) => v === TT_B[i]) ? 1 : 0;
      return { a, b, delta, k, pow, A, B, ...r, roznica: r.mA - r.mB, p1, p4, kryt, istotna: r.p < 0.05 ? 1 : 0, istotna_txt: EN ? (r.p < 0.05 ? 'significant' : 'not significant') : (r.p < 0.05 ? 'istotna' : 'nieistotna'), roznica_abs: Math.abs(r.mA - r.mB), domyslne,
        p_proc: r.p * 100, n_txt: r.nA + ' + ' + r.nB, A_txt: lista(a.map(v => py(v))), B_txt: lista(b.map(v => py(v))), prep, prepPy };
    },
    rysunki: {
      glowny(svg, st, w, api) {
        const W = api.W, mob = W < 560, H1 = 190, H = H1 + 175; api.rozmiar(W, H);
        const L = mob ? 30 : 64, Rr = W - 16, wsz = w.A.concat(w.B), lo = Math.floor(Math.min(...wsz, 9.5)), hi = Math.ceil(Math.max(...wsz, 14.5));
        const sx = v => L + (v - lo) / (hi - lo) * (Rr - L), ix = X => lo + (X - L) / (Rr - L) * (hi - lo), YA = 52, YB = 128, OY = 168;
        txt(svg, L, 14, mob ? _T('czas obsługi (min) →') : _T('czas obsługi klienta (min) — każda kropka = 1 pomiar') + (w.pow > 1 ? ' (× ' + w.pow + (EN ? ' people)' : ' osoby)') : ''));
        // pasy ± odchylenie i średnie
        [[w.mA, w.sA, YA, K.blue, EN ? 'A — old' : 'A — stary'], [w.mB, w.sB, YB, LK.pomaranczowy, EN ? 'B — new' : 'B — nowy']].forEach(([m, s, y, kol, et]) => {
          svg.appendChild(el('rect', { x: sx(m - s), y: y - 22, width: Math.max(1, sx(m + s) - sx(m - s)), height: 44, fill: kol, opacity: 0.12, 'data-cz': 'sd' }));
          svg.appendChild(el('line', { x1: sx(m), x2: sx(m), y1: y - 26, y2: y + 26, stroke: kol, 'stroke-width': 3, 'data-cz': 'sr' }));
          txt(svg, mob ? L : 6, y - (mob ? 26 : -4), et, { class: 'zw-et', fill: kol });
        });
        // różnica średnich
        const ym = (YA + YB) / 2;
        svg.appendChild(el('line', { x1: sx(w.mB), x2: sx(w.mA), y1: ym, y2: ym, stroke: K.ink, 'stroke-width': 2, 'marker-end': '', 'data-cz': 'roz' }));
        txt(svg, (sx(w.mA) + sx(w.mB)) / 2, ym - 5, (EN ? 'difference ' : 'różnica ') + pl(w.roznica, 2) + ' min', { 'text-anchor': 'middle', class: 'zw-et', 'data-cz': 'roz' });
        svg.appendChild(el('line', { x1: L, x2: Rr, y1: OY, y2: OY, stroke: K.muted }));
        for (let v = lo; v <= hi; v++) txt(svg, sx(v), OY + 15, v, { 'text-anchor': 'middle' });
        // kropki (bazowe 8 + 8, przeciągane w lewo / prawo; przesunięcie i rozrzut liczone na żywo)
        const pozA = ttPrzygotuj(w.a, w.b, w.delta, w.k, 1);
        [['a', pozA.A, YA, K.blue], ['b', pozA.B, YB, LK.pomaranczowy]].forEach(([g, wart, y, kol]) => {
          const zaj = {};
          wart.forEach((v, i) => { const key = Math.round(sx(v) / 7), n = zaj[key] = (zaj[key] || 0) + 1, cy = y + (n % 2 ? 1 : -1) * Math.floor(n / 2) * 12;
            const gr = el('g', { class: 'zw-ciagnij', tabindex: 0, role: 'button', 'data-fokus': 'tt' + g + i, 'aria-label': EN ? 'group ' + g.toUpperCase() + ', measurement ' + pl(st[g][i]) + ' min (left / right arrows)' : 'grupa ' + g.toUpperCase() + ', pomiar ' + pl(st[g][i]) + ' min (strzałki w lewo / w prawo)' });
            gr.appendChild(el('circle', { cx: sx(v), cy, r: 7, fill: kol, stroke: K.paper, 'stroke-width': 1.5, 'data-cz': 'x' }));
            const ust = nv => { st[g] = st[g].slice(); st[g][i] = clamp(r1(nv), 8, 16); };
            api.przeciagaj(gr, X => ust(st[g][i] + (ix(X) - v)));
            api.strzalki(gr, d => ust(st[g][i] + d * 0.1));
            svg.appendChild(gr); });
        });
        // rozkład t: ogony poza ±|t| = p-value
        const G0 = H1 + 16, GB = H - 24, TM = Math.max(5, Math.min(12, Math.abs(w.t) + 1.5)), gx = v => L + (v + TM) / (2 * TM) * (Rr - L), top = tpdf(0, w.df), gy = v => GB - v / top * (GB - G0 - 26);
        txt(svg, L, G0, _T(mob ? 'rozkład t: gdyby różnicy nie było' : 'rozkład t: jakie t wychodzą z samego przypadku (gdyby systemy były tak samo szybkie)'));
        let d = '', dl = '', dr = ''; const at = Math.abs(w.t);
        for (let j = 0; j <= 240; j++) { const v = -TM + 2 * TM * j / 240, y = gy(tpdf(v, w.df)); d += (j ? 'L' : 'M') + gx(v).toFixed(1) + ' ' + y.toFixed(1); }
        const ogon = (od, doo) => { let q = 'M' + gx(od).toFixed(1) + ' ' + GB; for (let j = 0; j <= 60; j++) { const v = od + (doo - od) * j / 60; q += 'L' + gx(v).toFixed(1) + ' ' + gy(tpdf(v, w.df)).toFixed(1); } return q + 'L' + gx(doo).toFixed(1) + ' ' + GB + 'Z'; };
        if (at < TM) { dl = ogon(-TM, -at); dr = ogon(at, TM); svg.appendChild(el('path', { d: dl, fill: K.rust, opacity: 0.35, 'data-cz': 'p' })); svg.appendChild(el('path', { d: dr, fill: K.rust, opacity: 0.35, 'data-cz': 'p' })); }
        svg.appendChild(el('path', { d, fill: 'none', stroke: K.ink, 'stroke-width': 2 }));
        svg.appendChild(el('line', { x1: L, x2: Rr, y1: GB, y2: GB, stroke: K.muted }));
        [-w.kryt, w.kryt].forEach(v => { if (Math.abs(v) < TM) svg.appendChild(el('line', { x1: gx(v), x2: gx(v), y1: G0 + 20, y2: GB, stroke: K.muted, 'stroke-dasharray': '4 4', 'data-cz': 'kryt' })); });
        if (Math.abs(w.kryt) < TM && !mob) txt(svg, gx(-w.kryt) - 4, G0 + 30, (EN ? '5% boundary: ±' : 'granica 5%: ±') + pl(w.kryt, 2), { 'text-anchor': 'end', fill: K.muted, 'data-cz': 'kryt' });
        for (let kr = TM > 8 ? 4 : 2, v = -Math.floor(TM / kr) * kr; v <= TM; v += kr) txt(svg, gx(v), GB + 14, pl(v), { 'text-anchor': 'middle' });
        const tx = gx(clamp(w.t, -TM, TM));
        svg.appendChild(el('line', { x1: tx, x2: tx, y1: G0 + 14, y2: GB, stroke: LK.zielony, 'stroke-width': 3, 'data-cz': 't' }));
        txt(svg, tx + (w.t < TM * 0.5 ? 6 : -6), G0 + 46, 't = ' + pl(w.t, 2) + (Math.abs(w.t) > TM ? ' →' : ''), { 'text-anchor': w.t < TM * 0.5 ? 'start' : 'end', class: 'zw-et', fill: LK.zielony, 'data-cz': 't' });
        txt(svg, Rr, GB - 8, (EN ? 'red area = p = ' : 'czerwone pole = p = ') + pl(w.p, 4), { 'text-anchor': 'end', class: 'zw-et', fill: K.rust, 'data-cz': 'p' });
      },
    },
  }, {
    takze: ['pojecie-test-t'],
    zajawka: 'dwie grupy pomiarów: różnica średnich ÷ szum (błąd różnicy) = t; im większe t, tym mniejsze p',
    lead: 'Sklep sprawdza, czy nowy system (B) obsługuje klientów szybciej niż stary (A). Zmierzono 8 klientów w każdym. Średnie się różnią — ale czy to prawdziwa różnica, czy przypadek? Test t porównuje dwie rzeczy: jak daleko są od siebie średnie i jak bardzo „skaczą” pojedyncze pomiary. Duża różnica przy małym rozrzucie = mało prawdopodobny przypadek.',
    przewidz: { pytanie: 'Nowy system jest szybszy o 0,34 min, ale p = 0,19 (to może być przypadek). Zbieramy 4 razy więcej pomiarów — średnie i rozrzut zostają takie same. Co stanie się z p?', opcje: ['nic — średnie są te same', 'spadnie poniżej 0,05', 'wzrośnie'], poprawna: 1,
      ustaw: { delta: 0.6, pow: 4, k: 1 },
      wyjasnienie: 'Ustawiłem B o 0,6 min wolniej i 4 razy więcej pomiarów. Przy 8 + 8 osobach p = {{p1|4}}, przy 32 + 32 — p = {{p4|4}}. Średnie się nie zmieniły, ale błąd różnicy zmalał o połowę (√4 = 2), więc t urosło do {{t|2}}. Więcej danych = mniejszy szum średnich = łatwiej wykryć nawet małą różnicę.' },
    obraz_tytul: 'przesuń grupę B, zmień rozrzut i liczbę pomiarów; przeciągnij pojedynczy pomiar',
    obraz_opis: 'Dwa rzędy kropek (stary i nowy system) ze średnimi i pasami rozrzutu, a pod spodem krzywa rozkładu t z zaznaczonym t i czerwonymi ogonami p-value',
    podpis: 'Kropki = pomiary: <b class="k-niebieski">niebieskie</b> stary system A, <b class="k-pomaranczowy">pomarańczowe</b> nowy B. Gruba kreska = średnia, jasny pas = ± odchylenie. Niżej: krzywa pokazuje, jakie t dałby sam przypadek. <b class="k-zielony">Zielona kreska</b> = Twoje t, <b class="k-czerwony">czerwone pola</b> = p-value (szansa na takie t lub dalej z samego przypadku).',
    kontrolki: [
      { param: 'delta', typ: 'suwak', min: -1.5, max: 1.5, krok: 0.1, wartosc: 0, etykieta: 'przesuń B o', jednostka: ' min' },
      { param: 'k', typ: 'przelacznik', etykieta: 'rozrzut pomiarów:', opcje: [['× 0,5', 0.5], ['× 1', 1], ['× 2', 2]], wartosc: 1 },
      { param: 'pow', typ: 'przelacznik', etykieta: 'pomiarów w grupie:', opcje: [['8', 1], ['32 (× 4)', 4]], wartosc: 1 },
      { typ: 'przycisk', akcja: 'reset', etykieta: '↺ wróć do początku' },
    ],
    liczby: [
      { et: 'różnica średnich', w: '{{roznica|2}} min', pod: 'A {{mA|2}} − B {{mB|2}}', cz: 'roz' },
      { et: 'błąd różnicy (szum)', w: '{{se|3}} min', pod: 'z rozrzutu i liczby pomiarów ({{n_txt}})', cz: 'se' },
      { et: 't = różnica ÷ błąd', w: '{{t|3}}', pod: 'df = {{df|2}}', cz: 't' },
      { et: 'p-value', w: '{{p|4}}', pod: 'próg 0,05 → {{istotna_txt}}', cz: 'p' },
    ],
    slowa: {
      ocena: [
        { gdy: [{ w: 'istotna', rowne: 1 }, { w: 'roznica', od: 0 }], kolor: 'good', tekst: '<b>Różnica istotna (p = {{p|4}} &lt; 0,05):</b> nowy system jest szybszy o {{roznica|2}} min, a taki wynik z samego przypadku zdarzałby się rzadziej niż raz na 20. Wniosek: „nowy system skraca obsługę średnio o {{roznica|2}} min”.' },
        { gdy: { w: 'istotna', rowne: 1 }, kolor: 'bad', tekst: '<b>Różnica istotna, ale w złą stronę (p = {{p|4}}):</b> nowy system jest WOLNIEJSZY o {{roznica_abs|2}} min. Test t sprawdza każdą różnicę — znak mówi, która grupa wygrała.' },
        { gdy: { w: 'p', od: 0.05, do: 0.2 }, kolor: 'mid', tekst: '<b>Na granicy (p = {{p|4}}):</b> różnica {{roznica|2}} min może być prawdziwa, ale przy tym rozrzucie i {{n_txt}} pomiarach nie da się jej odróżnić od przypadku. Zbierz więcej danych (przełącz na 32) — zobacz, co stanie się z p.' },
        { kolor: 'bad', tekst: '<b>Brak dowodu na różnicę (p = {{p|4}}):</b> t = {{t|2}} — taka różnica średnich często zdarza się przypadkiem. To NIE znaczy, że systemy są tak samo szybkie, tylko że te dane tego nie rozstrzygają.' },
      ],
      akapity: [
        '<b>Sens.</b> Nawet gdyby oba systemy były identyczne, średnie z {{nA}} klientów różniłyby się trochę — bo klienci są różni. Test t sprawdza, czy nasza różnica ({{roznica|2}} min) jest duża W PORÓWNANIU z tym naturalnym „pływaniem” średnich.',
        '<b>Błąd różnicy (szum).</b> Liczymy go z rozrzutu w obu grupach i z liczby pomiarów: √(wariancja A / nA + wariancja B / nB) = {{se|3}} min. Większy rozrzut → większy szum. Więcej pomiarów → mniejszy szum (4 razy więcej danych = 2 razy mniejszy szum).',
        '<b>t = różnica ÷ szum</b> = {{roznica|2}} / {{se|3}} = {{t|3}}. To „ile szumów mieści się w różnicy”. Przy t około 2 i więcej (dokładnie ±{{kryt|2}} dla tych danych) różnica przestaje wyglądać na przypadek.',
        '<b>p-value.</b> Krzywa na dole pokazuje, jakie t wychodzą z samego przypadku. p = pole ogonów za Twoim t (z obu stron) = {{p|4}}: tyle wynosi szansa na tak dużą różnicę, gdyby systemy były tak samo szybkie. Poniżej 0,05 mówimy „różnica istotna statystycznie”.',
      ],
    },
    biblioteka: {
      intro: 'To samo w SciPy — <code>stats.ttest_ind</code> z <code>equal_var=False</code> (test Welcha, nie zakłada równych rozrzutów):',
      kod: R`import numpy as np
from scipy import stats

A = np.array({{A_txt}})  #@x
B = np.array({{B_txt}})  #@x
{{prep}}wynik = stats.ttest_ind(A, B, equal_var=False)  #@t
print(f"t = {wynik.statistic:.3f}, p = {wynik.pvalue:.4f}")  #@t p
#> t = {{t|3}}, p = {{p|4}}
print(f"df = {wynik.df:.2f}, różnica średnich = {A.mean() - B.mean():.4f}")  #@roz
#> df = {{df|2}}, różnica średnich = {{roznica|4}}`,
      opis: '<code>equal_var=False</code> (Welch) to bezpieczny wybór domyślny — klasyczny test t (<code>equal_var=True</code>) zakłada ten sam rozrzut w obu grupach. <code>alternative="greater"</code> sprawdza tylko jedną stronę („A wolniejszy niż B”) — p jest wtedy o połowę mniejsze, ale kierunek trzeba wybrać PRZED zobaczeniem danych. Te same osoby zmierzone dwa razy (przed / po) → <code>stats.ttest_rel</code>. Jedna grupa vs liczba → <code>stats.ttest_1samp</code>. Przedział ufności różnicy: <code>wynik.confidence_interval()</code>.',
    },
    wzor: {
      intro: 'Różnica średnich dzielona przez błąd różnicy; potem rozkład t mówi, jak rzadkie jest takie t:',
      tex: [R`\cz{t}{t} = \frac{\cz{roz}{\bar{x}_A - \bar{x}_B}}{\cz{se}{\sqrt{\dfrac{\cz{sd}{s_A^2}}{n_A} + \dfrac{s_B^2}{n_B}}}} = \frac{ {{roznica|3}} }{ {{se|3}} } = {{t|3}}`,
        R`\cz{p}{p = P(|T_{df}| \ge |t|)} = {{p|4}} \qquad \cz{kryt}{\text{istotne, gdy } |t| > {{kryt|2}}}`],
      legenda: [['roz', R`\bar{x}_A - \bar{x}_B`, 'różnica średnich — to, co widać'], ['se', R`\sqrt{\dots}`, 'błąd różnicy — szum, z jakim „pływają” średnie'], ['sd', R`s^2`, 'wariancja grupy (z n − 1)'],
        ['t', R`t`, 'ile szumów mieści się w różnicy'], ['p', R`p`, 'szansa na takie t z samego przypadku'], ['kryt', R`t_{0{,}975}`, 'granica dla p = 0,05'], ['x', R`x`, 'pojedynczy pomiar']],
      python: R`import math
from scipy import stats

A = {{A_txt}}  #@x
B = {{B_txt}}  #@x
{{prepPy}}srA, srB = sum(A) / len(A), sum(B) / len(B)
varA = sum((x - srA) ** 2 for x in A) / (len(A) - 1)  #@sd
varB = sum((x - srB) ** 2 for x in B) / (len(B) - 1)  #@sd
blad = math.sqrt(varA / len(A) + varB / len(B))  #@se
t = (srA - srB) / blad  #@t roz
df = (varA / len(A) + varB / len(B)) ** 2 / ((varA / len(A)) ** 2 / (len(A) - 1) + (varB / len(B)) ** 2 / (len(B) - 1))
p = 2 * stats.t.sf(abs(t), df)  #@p
print(f"różnica {srA - srB:.4f}, błąd {blad:.3f}, t = {t:.3f}, p = {p:.4f}")  #@roz se t p
#> różnica {{roznica|4}}, błąd {{se|3}}, t = {{t|3}}, p = {{p|4}}`,
      po: 'Ostatni krok (p z t) to „tablica rozkładu t” — <code>stats.t.sf</code> podaje pole ogona. df (stopnie swobody, wzór Welcha) mówi, jak „gruby” jest ogon: przy małych grupach ogony są grubsze i trzeba większego t.',
    },
    wynika: {
      strefy: [
        { kolor: 'good', gdy: { w: 'p', do: 0.05 }, html: '<b>p &lt; 0,05:</b> różnica istotna — raportujesz ją z kierunkiem i wielkością („B szybszy o … min”).' },
        { kolor: 'mid', gdy: { w: 'p', od: 0.05, do: 0.2 }, html: '<b>p 0,05–0,2:</b> sygnał jest, ale za słaby — więcej danych może rozstrzygnąć.' },
        { kolor: 'bad', gdy: { w: 'p', od: 0.2 }, html: '<b>p ≥ 0,2:</b> różnica nie odróżnia się od przypadku przy tych danych.' },
      ],
      praktyka: '<b>W praktyce DA/ML:</b> test t to codzienność testów A/B na liczbach (czas na stronie, wartość koszyka, czas obsługi) i porównań dwóch grup klientów. Zawsze pisz wielkość różnicy, nie tylko p: przy milionach pomiarów nawet 0,01 s wychodzi „istotne”, choć nikogo nie obchodzi. Dla odsetków (kliknął / nie) — test chi-kwadrat albo test proporcji; przy bardzo skośnych danych — <code>stats.mannwhitneyu</code>.',
    },
    zadania: [
      { tresc: '<b>A.</b> Na danych startowych przesuń grupę B tak, żeby różnica PRZESTAŁA być istotna (p ≥ 0,05), przy jak najmniejszym przesunięciu.', warunek: [{ w: 'domyslne', rowne: 1 }, { w: 'k', rowne: 1 }, { w: 'pow', rowne: 1 }, { w: 'p', od: 0.05 }, { w: 'delta', do: 0.55 }], stan: 'przesunięcie {{delta}} min · p {{p|4}}', ok: 'Przy +0,5 min różnica spada do ok. 0,44 min i p = 0,09. Wystarczy pół minuty, żeby „istotne” zmieniło się w „nie wiadomo”.', podpowiedz: 'Przesuwaj suwak w prawo co 0,1 i patrz na p.' },
      { tresc: '<b>B.</b> Ustaw rozrzut × 2 (pomiary dwa razy bardziej rozrzucone). Czym możesz „uratować” istotność?', warunek: [{ w: 'k', rowne: 2 }, { w: 'p', do: 0.05 }], stan: 'rozrzut × {{k}} · {{n_txt}} pomiarów · p {{p|4}}', ok: 'Większy rozrzut = większy szum, ale 4 razy więcej pomiarów zmniejsza szum o połowę — i różnica znów jest widoczna.', podpowiedz: 'Przełącznik „pomiarów w grupie”.' },
      { tresc: '<b>C.</b> Różnica średnich to 2 min, a błąd różnicy 0,5 min. Ile wynosi t?', odpowiedz: 4, tolerancja: 0.001, wyjasnienie: 't = 2 / 0,5 = 4 — w różnicy mieszczą się 4 „szumy”. To dużo: p będzie bardzo małe.', podpowiedz: 'różnica ÷ błąd.' },
    ],
  });
})();
