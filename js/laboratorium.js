// ZAKŁADKA „🔬 Laboratorium” (16.10) — narzędzia do zabawy danymi i wzorami, środek na całą szerokość.
//   Lewy panel (#toc-list): 🧪 Żywe wzory · 🧰 Piaskownica · 🤖 Warsztat ML · 📐 Matematyka · 🎚 Parametry i atrybuty ·
//   📊 Kreator wykresów · 🧱 Klockarnia (js/lab-klockarnia.js, 18.12). 📐 → js/lab-matematyka.js, 🎚 → js/lab-parametry.js (19.10).
//   • Warsztat ML — js/lab-warsztat-ml.js (window.LabWarsztatML.widok(cont)); #laboratorium/ml[/<karta modelu>].
//   • Żywe wzory  — silnik js/zywe-wzory.js + rejestr js/zywe-wzory-rejestr.js; tu: pasek rozwijanych list grup,
//                   wybrane pojęcie otwiera się pod paskiem (ZyweWzory.zbuduj). W hasłach zamiast rozwijanego panelu
//                   jest przycisk „🔬 Otwórz w Laboratorium” (Laboratorium.przyciskZywy → otworzLaboratorium('zywe', id)).
//   • Piaskownica — js/lab-piaskownica.js (window.LabPiaskownica.widok(cont)); liczy prawdziwy Python (Pyodide).
//   • Kreator     — js/kreator-wykresu.js (window.widokKreatorWykresu), przeniesiony z Pracowni.
// Hash: #laboratorium (opcjonalnie #laboratorium/zywe/<id>, #laboratorium/piaskownica, #laboratorium/kreator).
(function () {
  'use strict';
  const esc = s => String(s === undefined || s === null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const NARZEDZIA = [
    { id: 'zywe', label: '🧪 Żywe wzory', pod: 'pojęcie → obraz → Twoje dane → wzór' },
    { id: 'piaskownica', label: '🧰 Piaskownica', pod: 'jedne dane → kroki → wynik + kod' },
    { id: 'ml', label: '🤖 Warsztat ML', pod: 'dane → podział → model → ocena + kod' },
    { id: 'matematyka', label: '📐 Matematyka', pod: 'wektory, macierze, funkcje, pochodna' },
    { id: 'parametry', label: '🎚 Parametry i atrybuty', pod: 'jeden parametr — wszystkie wartości obok siebie' },
    { id: 'kreator', label: '📊 Kreator wykresów', pod: 'Twoje liczby → wykres + kod' },
    { id: 'klockarnia', label: '🧱 Klockarnia', pod: 'def i class z klocków → kod → krok po kroku' },
  ];

  // Żywe wzory: grupy i pozycje. `id` = klucz w window.ZYWE_WZORY (gotowe); bez id = „wkrótce”.
  const ZW_GRUPY = [
    { n: 'Statystyka opisowa', poz: [
      { n: 'Wariancja i odchylenie', id: 'metoda-26-statystyki-opisowe-i-zmiennosc-5' },
      { n: 'Średnia vs mediana', id: 'metoda-pd-median' }, { n: 'Boxplot i IQR', id: 'metoda-viz-plt-boxplot' }, { n: 'Percentyle i kwantyle', id: 'metoda-agregacje-statystyczne-i-parametr-axis-3' }, { n: 'Skośność i kurtoza', id: 'metoda-st-skew' }, { n: 'Średnia ruchoma a EWMA', id: 'metoda-pd-ewm' }] },
    { n: 'Rozkłady i prawdopodobieństwo', poz: [
      { n: 'Rozkład normalny', id: 'metoda-28-rozklad-normalny-i-ciaglosc-1' }, { n: 'Rozkład dwumianowy', id: 'metoda-27-rozklady-zmiennych-dyskretnych-1' }, { n: 'Rozkład Poissona', id: 'metoda-27-rozklady-zmiennych-dyskretnych-2' }, { n: 'Centralne twierdzenie graniczne', id: 'pojecie-clt' }, { n: 'Twierdzenie Bayesa', id: 'pojecie-bayes' }] },
    { n: 'Testy i przedziały', poz: [
      { n: 'Przedział ufności średniej', id: 'metoda-st-t-interval' }, { n: 'p-value i istotność', id: 'metoda-30-testowanie-hipotez-testy-ab-6' }, { n: 'Test t (dwie grupy)', id: 'metoda-30-testowanie-hipotez-testy-ab-1' }, { n: 'Test A/B (chi-kwadrat)', id: 'metoda-33-test-chi-kwadrat-1' }, { n: 'Moc testu', id: 'metoda-34-ab-testing-i-przedzialy-ufnosci-3' }] },
    { n: 'Zależności i regresja', poz: [
      { n: 'Korelacja Pearsona', id: 'metoda-29-korelacja-i-korelacje-rangowe-1' },
      { n: 'Regresja — najmniejsze kwadraty', id: 'pojecie-ols' },
      { n: 'Przedziały ufności w regresji', id: 'metoda-ml-regresja-statystyka-1' },
      { n: 'Regularyzacja Ridge', id: 'metoda-ml-regularyzacja-1' },
      { n: 'Współliniowość (VIF)', id: 'metoda-ml-regresja-poglebienie-4' },
      { n: 'Lasso (L1) a Ridge (L2)', id: 'metoda-ml-regularyzacja-2' }] },
    { n: 'Uczenie modelu', poz: [
      { n: 'Spadek gradientu', id: 'metoda-ml-funkcja-bledu-gradient-1' },
      { n: 'Regresja logistyczna i log-loss', id: 'metoda-ml-breast-cancer-klasyfikacja-api-1' }, { n: 'Macierz pomyłek i próg', id: 'metoda-ml-klasyfikacja-poglebienie-2' }, { n: 'ROC i AUC', id: 'metoda-ml-klasyfikacja-poglebienie-3' }, { n: 'Drzewo decyzyjne (gini, max_depth)', id: 'metoda-ml-drzewo-1' }, { n: 'Standaryzacja (StandardScaler) i kNN', id: 'metoda-ml-generalizacja-cv-leakage-api-2' }, { n: 'Krzywa uczenia', id: 'metoda-sklearn-narzedzia-leksykon-4' }, { n: 'Przeuczenie (bias–wariancja)', id: 'metoda-ml-generalizacja-cv-leakage-4' }, { n: 'k-means', id: 'metoda-ml-kmeans-klaster-nie-jest-klasa-api-1' },
      { n: 'Walidacja w czasie: KFold vs TimeSeriesSplit', id: 'metoda-ml-time-series-split' }, { n: 'SVM: margines, wektory nośne, C i jądro', id: 'metoda-ml-przeglad-algorytmow-2' },
      { n: 'PCA: rzut i wariancja wyjaśniona', id: 'metoda-ml-kmeans-klaster-nie-jest-klasa-api-2' }, { n: 'Norma Lp i odległość w kNN', id: 'metoda-ml-przeglad-algorytmow-1' },
      { n: 'Entropia i Gini: zysk informacji', id: 'sp-criterion' }, { n: 'Softmax z temperaturą i entropia krzyżowa', id: 'metoda-ml-akt-softmax' }, { n: 'Optymalizatory: SGD, momentum, Adam', id: 'metoda-ml-uczenie-sieci-4' }] },
    { n: 'Sieci neuronowe i teksty', poz: [
      { n: 'Konwolucja: filtr i rozmiar wyjścia', id: 'metoda-ml-cnn-wprowadzenie-2' }, { n: 'Uwaga (attention): softmax(QKᵀ/√d_k)·V', id: 'metoda-ml-uwaga-recznie' },
      { n: 'IoU i NMS: jedna ramka na obiekt', id: 'metoda-ml-nms' }, { n: 'TF-IDF i podobieństwo cosinusowe', id: 'metoda-ml-tfidf-vectorizer' }] },
    { n: 'Uczenie przez wzmocnienie', poz: [
      { n: 'Równanie Bellmana: wartość pola', id: 'pojecie-rownanie-bellmana' }] },
  ];

  let aktywne = 'zywe';
  let zwWybrane = null;          // klucz rejestru otwartego pojęcia
  let mlArg = null;              // #laboratorium/ml/<karta> — model do ustawienia w Warsztacie ML
  let matArg = null, parArg = null, klArg = null;   // klArg: #laboratorium/klockarnia/<temat | warsztat/… | wyzwania/…>   // #laboratorium/matematyka/<mat-…>, #laboratorium/parametry/<parametr>

  const gotowe = id => !!(id && window.ZYWE_WZORY && window.ZYWE_WZORY[id]);
  // id wpisu (także z listy `takze`) → klucz rejestru
  function kluczZw(id) {
    if (!id) return null;
    if (window.ZyweWzory && window.ZyweWzory.specDla) { const z = window.ZyweWzory.specDla(id); return z ? z.id : null; }
    return gotowe(id) ? id : null;
  }
  function pozycjaZw(klucz) {
    for (const g of ZW_GRUPY) for (const p of g.poz) if (p.id && p.id === klucz) return { g, p };
    return null;
  }
  // 17.12: nazwa żywego wzoru dla wyszukiwarki (hasło albo pojęcie z `takze` → „Percentyle i kwantyle”)
  window.LabZw = { klucz: kluczZw, nazwa(id) { const k = kluczZw(id), p = k && pozycjaZw(k); if (!p) return null; const J = window.JEZYK; return J && J.en && J.T ? J.T(p.p.n) : p.p.n; } };

  // ---------- lewy panel ----------
  function htmlNarzedzi(klasa) {
    return NARZEDZIA.map(n => '<button type="button" class="' + klasa + (n.id === aktywne ? ' akt' : '') + (n.wkrotce ? ' wkrotce' : '') + '" data-lab-narz="' + n.id + '"'
      + (n.wkrotce ? ' aria-disabled="true" title="wkrótce"' : '') + '>' + esc(n.label) + '<small>' + esc(n.pod) + '</small></button>').join('');
  }
  window.renderLaboratoriumLewy = function (tocList) {
    tocList.innerHTML = '<div class="lab-lewy"><div class="lab-lewy-h">LABORATORIUM</div>' + htmlNarzedzi('lab-poz') + '</div>';
  };

  // ---------- środek ----------
  function kontener() { return document.getElementById('cells-laboratorium'); }

  window.renderLaboratorium = function () {
    const cont = kontener(); if (!cont) return;
    // pasek narzędzi dla wąskich ekranów (lewy panel jest wtedy ukryty)
    cont.innerHTML = '<div class="lab-mobilne">' + htmlNarzedzi('lab-poz') + '</div><div class="lab-widok" id="lab-widok"></div>';
    const w = cont.querySelector('#lab-widok');
    // adres = otwarte narzędzie (#laboratorium/ml itd.) — odświeżenie strony wraca w to samo miejsce
    try { const h = location.hash || ''; if (h.indexOf('#laboratorium') === 0 && (h.split('/')[1] || '') !== aktywne) history.replaceState(null, '', '#laboratorium/' + aktywne); } catch (_) { }
    if (aktywne === 'zywe') widokZywe(w);
    else if (aktywne === 'piaskownica') {
      if (window.LabPiaskownica) window.LabPiaskownica.widok(w);
      else w.innerHTML = '<p class="lab-pod">Piaskownica nie wczytała się (brak js/lab-piaskownica.js).</p>';
    }
    else if (aktywne === 'ml') {
      if (window.LabWarsztatML) { if (mlArg) { window.LabWarsztatML.ustawKarte(mlArg); mlArg = null; } window.LabWarsztatML.widok(w); }
      else w.innerHTML = '<p class="lab-pod">Warsztat ML nie wczytał się (brak js/lab-warsztat-ml.js).</p>';
    }
    else if (aktywne === 'matematyka') {
      if (window.LabMatematyka) { if (matArg) { window.LabMatematyka.ustaw(matArg); matArg = null; } window.LabMatematyka.widok(w); }
      else w.innerHTML = '<p class="lab-pod">Matematyka nie wczytała się (brak js/lab-matematyka.js).</p>';
    }
    else if (aktywne === 'parametry') {
      if (window.LabParametry) { if (parArg) { window.LabParametry.ustaw(parArg); parArg = null; } window.LabParametry.widok(w); }
      else w.innerHTML = '<p class="lab-pod">Parametry nie wczytały się (brak js/lab-parametry.js).</p>';
    }
    else if (aktywne === 'klockarnia') {
      if (window.LabKlockarnia) { if (klArg) { window.LabKlockarnia.ustaw(klArg); klArg = null; } window.LabKlockarnia.widok(w); }
      else w.innerHTML = '<p class="lab-pod">Klockarnia nie wczytała się (brak js/lab-klockarnia.js).</p>';
    }
    else if (aktywne === 'kreator') {
      const box = document.createElement('div'); box.className = 'lab-kreator'; w.appendChild(box);   // świeży element = świeże nasłuchy Kreatora
      if (window.widokKreatorWykresu) window.widokKreatorWykresu(box);
    }
  };

  function odswiezLewy() {
    const tl = document.getElementById('toc-list');
    if (tl && typeof activeTab !== 'undefined' && activeTab === 'laboratorium') window.renderLaboratoriumLewy(tl);
  }

  function wybierz(narz) {
    const n = NARZEDZIA.find(x => x.id === narz); if (!n || n.wkrotce) return;
    aktywne = narz; odswiezLewy(); window.renderLaboratorium(); window.scrollTo(0, 0);
  }

  // Otwórz Laboratorium z dowolnego miejsca (hasło, Pracownia, Piaskownica → Kreator).
  window.otworzLaboratorium = function (narz, arg) {
    if (narz === 'zywe' && arg) { const k = kluczZw(arg); if (k) zwWybrane = k; }
    if (narz === 'ml' && arg) mlArg = arg;
    if (narz === 'matematyka' && arg) matArg = arg;
    if (narz === 'parametry' && arg) parArg = arg;
    if (narz === 'klockarnia' && arg) klArg = arg;
    if (narz) aktywne = narz;
    const juz = typeof activeTab !== 'undefined' && activeTab === 'laboratorium';
    // switchTab renderuje środek tylko przy pierwszym wejściu w zakładkę — potem trzeba samemu
    const bylo = typeof _tabWyrenderowany !== 'undefined' && _tabWyrenderowany.laboratorium;
    if (!juz && typeof switchTab === 'function') switchTab('laboratorium', true);
    if (juz || bylo) { odswiezLewy(); window.renderLaboratorium(); window.scrollTo(0, 0); }
  };
  // start z hasha #laboratorium/zywe/<id>
  window.ustawStartLaboratorium = function (reszta) {
    const cz = String(reszta || '').split('/');
    if (NARZEDZIA.some(n => n.id === cz[0] && !n.wkrotce)) aktywne = cz[0];
    if (cz[0] === 'zywe' && cz[1]) { const k = kluczZw(dekodujHash(cz[1])); if (k) zwWybrane = k; }
    if (cz[0] === 'ml' && cz[1]) mlArg = dekodujHash(cz[1]);
    if (cz[0] === 'matematyka' && cz[1]) matArg = dekodujHash(cz[1]);
    if (cz[0] === 'parametry' && cz[1]) parArg = dekodujHash(cz[1]);
    if (cz[0] === 'klockarnia' && cz[1]) klArg = cz.slice(1).map(dekodujHash).join('/');
  };

  document.addEventListener('click', e => {
    const b = e.target.closest ? e.target.closest('[data-lab-narz]') : null;
    if (b) { e.preventDefault(); wybierz(b.dataset.labNarz); return; }
    const kl = e.target.closest ? e.target.closest('.lab-otworz-kl') : null;   // 18.12: „🧱 Ułóż w Klockarni” w haśle
    if (kl) { e.preventDefault(); window.otworzLaboratorium('klockarnia', kl.dataset.klTemat); return; }
    const z = e.target.closest ? e.target.closest('.lab-otworz-zw') : null;
    if (z) { e.preventDefault(); window.otworzLaboratorium(/^mat-/.test(z.dataset.zw) ? 'matematyka' : 'zywe', z.dataset.zw); }   // v90: pojęcia „mat-…” → 📐 Matematyka
  });

  // ---------- Żywe wzory ----------
  function widokZywe(w) {
    const tytul = zwWybrane ? (pozycjaZw(zwWybrane) || { p: { n: '' } }).p.n : '';
    if (zwWybrane) try { history.replaceState(null, '', '#laboratorium/zywe/' + zwWybrane); } catch (_) { }   // 19.10: adres = otwarte pojęcie
    w.innerHTML = '<h1 class="lab-h1">Żywe wzory</h1>'
      + '<p class="lab-pod">Wybierz pojęcie z rozwijanych list — otworzy się tutaj, pod spodem. Zobaczysz je na obrazku, zmienisz dane suwakami i krok po kroku dojdziesz do wzoru i kodu.'
      + (tytul ? ' Teraz otwarte: <b>' + esc(tytul) + '</b>.' : '') + '</p>'
      + '<div class="lab-menu" id="zw-menu">' + ZW_GRUPY.map((g, gi) => {
        const ile = g.poz.filter(p => gotowe(p.id)).length, akt = g.poz.some(p => p.id && p.id === zwWybrane);
        return '<div class="lab-m' + (akt ? ' wybr' : '') + '"><button type="button" class="lab-m-btn" aria-haspopup="true">' + esc(g.n) + (ile ? '' : ' <span class="lab-m-licz">wkrótce</span>') + ' ▾</button><div class="lab-rozw">'
          + g.poz.map(p => gotowe(p.id)
            ? '<button type="button" class="lab-poz-m' + (p.id === zwWybrane ? ' akt' : '') + '" data-zw-otworz="' + esc(p.id) + '">' + esc(p.n) + '</button>'
            : '<button type="button" class="lab-poz-m wyl" disabled>' + esc(p.n) + '<span class="lab-tag">wkrótce</span></button>').join('')
          + '</div></div>';
      }).join('') + '</div>'
      + '<div id="zw-miejsce"></div>';
    const m = w.querySelector('#zw-miejsce');
    if (!zwWybrane) {
      m.innerHTML = '<div class="lab-karta lab-start"><div class="lab-etyk">GOTOWE POJĘCIA</div><div class="zw-kafle">'
        + ZW_GRUPY.flatMap(g => g.poz.filter(p => gotowe(p.id)).map(p => '<button type="button" class="zw-kafel" data-zw-otworz="' + esc(p.id) + '"><b>' + esc(p.n) + '</b><span>'
          + esc(g.n) + '</span><i>' + esc(((window.ZyweWzory && window.ZyweWzory.specDla && window.ZyweWzory.specDla(p.id) || {}).spec || window.ZYWE_WZORY[p.id] || {}).zajawka || '') + '</i></button>')).join('')
        + '</div><p class="lab-leg">Pozostałe pozycje list (wyszarzone) dojdą w kolejnych partiach.</p></div>';
    } else if (window.ZyweWzory && window.ZyweWzory.zbuduj) {
      m.innerHTML = '<div class="zw zw-lab"><div class="zw-body"></div></div>';
      window.ZyweWzory.zbuduj(m.querySelector('.zw-body'), zwWybrane);
    } else m.innerHTML = '<p class="lab-pod">Silnik Żywych wzorów się nie wczytał.</p>';
    podepnijMenu(w.querySelector('#zw-menu'));
    w.querySelectorAll('[data-zw-otworz]').forEach(b => b.addEventListener('click', () => { zwWybrane = b.dataset.zwOtworz; widokZywe(w); }));
  }

  // rozwijane listy (wspólne z Piaskownicą: klasy .lab-m / .lab-rozw)
  function podepnijMenu(menu) {
    if (!menu) return;
    menu.querySelectorAll('.lab-m > .lab-m-btn').forEach(b => b.addEventListener('click', e => {
      e.stopPropagation(); const m = b.parentNode, o = m.classList.contains('otw');
      document.querySelectorAll('.lab-m.otw').forEach(x => x.classList.remove('otw')); if (!o) m.classList.add('otw');
    }));
  }
  document.addEventListener('click', e => { if (!(e.target.closest && e.target.closest('.lab-rozw'))) document.querySelectorAll('.lab-m.otw').forEach(x => x.classList.remove('otw')); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.lab-m.otw').forEach(x => x.classList.remove('otw')); });

  // przycisk w haśle: js/zywe-wzory.js (ZyweWzory.przycisk) — tam, bo hasła renderują się, zanim wczyta się ten plik
  const przyciskZywy = c => window.ZyweWzory && window.ZyweWzory.przycisk ? window.ZyweWzory.przycisk(c) : '';

  window.Laboratorium = { przyciskZywy, podepnijMenu, esc, ZW_GRUPY, NARZEDZIA, wybierz };

  // Start: app.js wykonał switchTab ze startowego hasha ZANIM ten plik się wczytał → dokończ tu.
  (function () {
    const h = (window.location.hash || '').replace('#', '');
    if (h.indexOf('laboratorium/') === 0) window.ustawStartLaboratorium(h.slice(13));
    if (typeof activeTab !== 'undefined' && activeTab === 'laboratorium') {
      const tl = document.getElementById('toc-list'); if (tl) window.renderLaboratoriumLewy(tl);
      if (typeof zaladujIWyrenderujTab === 'function') zaladujIWyrenderujTab('laboratorium');
    }
  })();
})();
