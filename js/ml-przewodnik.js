// PRZEWODNIK „Uczenie maszynowe” (16.10, etap A) — widoki na górze działu ML w zakładce Kompendium:
//   🗺 Mapa pracy · 📘 Przykład projektu · 🎮 Jeden pilot · 🧭 Ściąga wyboru · 🃏 Karty modeli · 📏 Metryki ·
//   ⚠ Pułapki przekrojowe · 🗄 Mapa szuflad sklearn (3B; też w Warsztacie ML) · 🪜 Ścieżka nauki (etapy tematyczne). Wygląd wg zatwierdzonej makiety sklearn-makieta.html.
// Treść: js/ml-przewodnik-dane.js (window.ML_PRZEWODNIK). Tu tylko silnik: routing, render, interakcje.
// Adresy: #ml/<widok> (np. #ml/mapa, #ml/mapa/3, #ml/projekt/6, #ml/karta/drzewo, #ml/metryki) — działa „wstecz” i linki.
// Widok rysuje się w #mlp-root (w #page-kompendium) i zasłania zwykłą treść zakładki; każdy inny adres ją przywraca.
// Lewy spis: panel-lewy.js dokleja MLPrzewodnik.wezlyToc() na górę grupy „Uczenie maszynowe”.
(function () {
  'use strict';
  const LK = window.LAB_KOLORY;   // wspólna paleta rysunków Laboratorium (js/lab-kolory.js)
  // EN (runda 11): treść = nakładka window.EN_ML_PRZEWODNIK (data/en/ui-ml-przewodnik.js; JEZYK.polacz, tablice po indeksie,
  // null = polskie) — nakładana raz tutaj, więc widzą ją też inni czytelnicy (Warsztat ML); napisy silnika przez _T. Po polsku bez zmian.
  const EN = !!(window.JEZYK && window.JEZYK.en), _T = s => EN ? window.JEZYK.T(s) : s;
  const _F = (wzor, ...a) => _T(wzor).replace(/\{(\d)\}/g, (m, i) => a[+i]);   // szablon z {0}, {1}… tłumaczony w całości
  if (EN && window.ML_PRZEWODNIK && window.EN_ML_PRZEWODNIK) window.ML_PRZEWODNIK = window.JEZYK.polacz(window.ML_PRZEWODNIK, window.EN_ML_PRZEWODNIK);
  const D = window.ML_PRZEWODNIK;
  if (!D) { console.error('ML przewodnik: brak window.ML_PRZEWODNIK (js/ml-przewodnik-dane.js)'); return; }

  const esc = s => String(s === undefined || s === null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const f = (v, d = 3) => { const t = typeof v === 'number' ? v.toFixed(d) : String(v); return EN ? t : t.replace('.', ','); };   // EN: kropka
  const karta = id => D.karty.find(k => k.id === id);

  // ---------- chipy {{…}} ----------
  let _ids = null;
  function istnieje(id) {
    if (!_ids) { _ids = new Set(); if (typeof CELLS !== 'undefined') CELLS.forEach(c => _ids.add(c.id));
      if (window.MANIFEST && Array.isArray(window.MANIFEST.pliki)) window.MANIFEST.pliki.forEach(p => (p.komorki || []).forEach(k => { if (k && k.id) _ids.add(k.id); })); }
    return _ids.has(id);
  }
  function chip(a, t) {
    if (a === 'brak') return '<span class="mlp-chip mlp-wyl" title="' + _T('hasło dojdzie wkrótce') + '">' + esc(t) + ' · ' + _T('wkrótce') + '</span>';
    if (a === 'labw') return '<span class="mlp-chip mlp-lab mlp-wyl" title="' + _T('to narzędzie Laboratorium dojdzie wkrótce') + '">🔬 ' + esc(t) + ' · ' + _T('wkrótce') + '</span>';
    if (a.indexOf('zad:') === 0) return '<a class="mlp-chip mlp-zad" href="#zadania/' + esc(a.slice(4)) + '">✍ ' + esc(t) + ' →</a>';   // 17.12 karty: zadanie z puli (#zadania/<temat>/<id>)
    if (a.indexOf('w:') === 0) return '<a class="mlp-chip mlp-w" href="#ml/' + esc(a.slice(2)) + '">' + esc(t) + ' →</a>';
    if (a.indexOf('lab:') === 0) {
      const cz = a.slice(4).split('/'), narz = cz[0], arg = cz.slice(1).join('/');
      const gotowe = narz !== 'zywe' || (window.ZYWE_WZORY && window.ZYWE_WZORY[arg]);
      if (!gotowe) return chip('labw', t);
      return '<a class="mlp-chip mlp-lab" href="#laboratorium/' + esc(a.slice(4)) + '" data-mlp-lab="' + esc(narz) + '" data-mlp-arg="' + esc(arg) + '">🔬 ' + esc(t) + ' →</a>';
    }
    if (!istnieje(a)) return chip('brak', t);
    return '<a class="mlp-chip analiza-xlink" data-id="' + esc(a) + '">' + esc(t) + '</a>';
  }
  const ch = s => String(s || '').replace(/\{\{([^|}]+)(?:\|([^}]*))?\}\}/g, (m, a, t) => chip(a, t || a));
  // etapy ścieżki nauki, w których pojawia się krok mapy / karta modelu
  const etapyKroku = n => (D.sciezka.etapy || []).map((e, i) => [e, i]).filter(x => x[0].kroki.indexOf(n) >= 0);
  const etapyKarty = id => (D.sciezka.etapy || []).map((e, i) => [e, i]).filter(x => x[0].karty.indexOf(id) >= 0);
  const etapChip = x => chip('w:sciezka/' + (x[1] + 1), (x[1] + 1) + ' · ' + x[0].n);
  // cel kandydata / karty: 'w:karta/x' albo id hasła
  const celChip = (cel, t) => cel ? chip(cel, t) : '';

  // ---------- stan ----------
  const S = { widok: 'mapa', arg: '', etap: -1, mapa: 0, projekt: 0, pilot: 0, sciaga: ['start'], prog: 9, krzywa: 0, wiele: 0, grupyK: 1, blad: 2, sg: [], sgK: '' };
  let widoczny = false;

  // ---------- lewy spis ----------
  function wezlyToc() {
    return D.widoki.map(v => {
      const n = { label: v.label, id: 'ml/' + v.w, pod: v.pod, children: [] };
      if (v.karty) n.children = D.karty.map(k => k.gotowa ? { label: k.nazwa, id: 'ml/karta/' + k.id, children: [] } : { label: k.nazwa, id: 'ml/karta/' + k.id, wkrotce: true, children: [] });
      return n;
    });
  }

  // ---------- korzeń ----------
  function korzen() {
    let r = document.getElementById('mlp-root');
    if (r) return r;
    const strona = document.getElementById('page-kompendium'); if (!strona) return null;
    r = document.createElement('div'); r.id = 'mlp-root'; r.className = 'mlp'; r.hidden = true;
    strona.insertBefore(r, strona.firstChild);
    return r;
  }
  function mobilne() {
    return '<div class="mlp-mobilne">' + D.widoki.map(v => '<a class="mlp-mpoz' + (v.w === S.widok || (v.karty && S.widok === 'karta') ? ' akt' : '') + '" href="#ml/' + v.w + '">' + esc(v.label) + '</a>').join('') + '</div>';
  }

  function trasa(h) {
    const cz = String(h || '').replace(/^#/, '').split('/');   // ['ml', widok, arg]
    return { w: cz[1] || 'mapa', arg: cz.slice(2).join('/') };
  }
  function idWidoku() { return S.widok === 'karta' ? 'ml/karta/' + S.arg : 'ml/' + S.widok; }

  function pokaz(h) {
    const t = trasa(h);
    const znane = ['mapa', 'projekt', 'pilot', 'sciaga', 'karty', 'karta', 'metryki', 'pulapki', 'sciezka', 'szuflady'];
    if (znane.indexOf(t.w) < 0) t.w = 'mapa';
    if (t.w === 'karta' && !(karta(t.arg) && karta(t.arg).gotowa)) { t.w = 'karty'; t.arg = ''; }
    if (typeof activeTab !== 'undefined' && activeTab !== 'kompendium' && typeof switchTab === 'function') switchTab('kompendium', false);
    const zmiana = t.w !== S.widok || t.arg !== S.arg || !widoczny;
    S.widok = t.w;
    if (t.w === 'karta') S.arg = t.arg;
    else {
      S.arg = '';
      const n = parseInt(t.arg, 10);
      if (t.w === 'mapa' && n >= 1 && n <= D.mapa.kroki.length) S.mapa = n - 1;
      if (t.w === 'projekt' && n >= 1 && n <= D.projekt.kroki.length) S.projekt = n - 1;
      S.etap = t.w === 'sciezka' && n >= 1 && n <= D.sciezka.etapy.length ? n - 1 : -1;
    }
    const r = korzen(); if (!r) return;
    widoczny = true; r.hidden = false; document.body.classList.add('mlp-on');
    rysuj();
    if (S.widok === 'sciezka' && S.etap >= 0) { const el = document.getElementById('mlp-etap-' + (S.etap + 1)); if (el) el.scrollIntoView({ block: 'start' }); }
    else if (zmiana) window.scrollTo(0, 0);
    zaznaczToc(true);
  }
  function ukryj() {
    if (!widoczny) return;
    widoczny = false;
    const r = document.getElementById('mlp-root'); if (r) { r.hidden = true; r.innerHTML = ''; }
    document.body.classList.remove('mlp-on');
  }

  function rysuj() {
    const r = korzen(); if (!r) return;
    const W = { mapa: wMapa, projekt: wProjekt, pilot: wPilot, sciaga: wSciaga, karty: wKarty, karta: wKarta, metryki: wMetryki, pulapki: wPulapki, sciezka: wSciezka, szuflady: wSzuflady }[S.widok];
    r.innerHTML = mobilne() + '<section class="mlp-widok" id="' + esc(idWidoku()) + '">' + W() + '</section>';
    podepnij(r);
  }
  // zmiana stanu wewnątrz widoku (krok mapy/projektu) — adres bez nowego wpisu w historii
  function adres(h) { try { history.replaceState(null, '', '#' + h); } catch (_) { } }

  // ---------- spis: podświetlenie ----------
  function zaznaczToc(rozwin) {
    const toc = document.getElementById('toc-list'); if (!toc) return;
    const cel = toc.querySelector('a[href="#' + idWidoku() + '"]');
    toc.querySelectorAll('.aktywny').forEach(x => x.classList.remove('aktywny'));
    if (!cel) return;
    cel.classList.add('aktywny');
    if (rozwin) { let n = cel.closest('.toc-node, .toc-dzial'); while (n) { n.classList.add('open'); n = n.parentElement && n.parentElement.closest('.toc-node, .toc-dzial'); } }
    const panel = document.getElementById('toc-panel');
    if (panel && cel.offsetParent !== null) {
      const a = cel.getBoundingClientRect(), p = panel.getBoundingClientRect();
      if (a.top < p.top + 8 || a.bottom > p.bottom - 8) cel.scrollIntoView({ block: 'nearest' });
    }
  }

  // ===================== WIDOKI =====================
  const naglowek = (t, p) => '<h1 class="mlp-h1">' + esc(t) + '</h1><p class="mlp-pod">' + p + '</p>';

  function mapaKrokow(lista, akt, attr, podpis) {
    return '<div class="mlp-mapa">' + lista.map((k, i) => '<button type="button" class="mlp-krok' + (i === akt ? ' akt' : '') + '" ' + attr + '="' + i + '"><span class="mlp-nr">' + (i + 1) + '</span><b>' + esc(k.n) + '</b><small>' + esc(podpis(k, i)) + '</small></button>').join('') + '</div>';
  }

  function wMapa() {
    const M = D.mapa, k = M.kroki[S.mapa];
    return naglowek(M.tytul, M.pod) + mapaKrokow(M.kroki, S.mapa, 'data-mlp-mapa', x => x.k)
      + '<div class="mlp-panel"><div class="mlp-szcz"><div><div class="mlp-etyk">' + _T('KROK') + ' ' + (S.mapa + 1) + ' · ' + esc(k.n.toUpperCase()) + ' — ' + _T('CO TU ROBISZ') + '</div><div class="mlp-duzy">' + k.co + '</div>'
      + '<div class="mlp-etyk mlp-odst">' + _T('W SKLEARN') + '</div><pre class="mlp-pre">' + esc(k.kod) + '</pre></div>'
      + '<div><div class="mlp-etyk">' + _T('NA ŚCIEŻCE NAUKI') + '</div>' + (etapyKroku(S.mapa + 1).map(etapChip).join('') || '<span class="mlp-leg">—</span>')
      + '<div class="mlp-etyk mlp-odst">' + _T('HASŁA W KOMPENDIUM') + '</div>' + ch(k.wp)
      + '<div class="mlp-etyk mlp-odst">' + _T('JEŚLI POMINIESZ') + '</div><div class="mlp-ostrz mlp-bez">' + esc(k.pu) + '</div>'
      + (k.dalej ? '<div class="mlp-odst2">' + ch(k.dalej) + '</div>' : '') + '<div class="mlp-odst2">' + chip('lab:ml', _T('przećwicz ten krok w Warsztacie ML')) + '</div></div></div></div>';
  }

  function wProjekt() {
    const P = D.projekt, k = P.kroki[S.projekt];
    const wy = k.wy ? '\n<span class="mlp-wy">' + esc(k.wy).split('\n').map(l => '# ' + l).join('\n') + '</span>' : '';
    return naglowek(P.tytul, P.pod) + mapaKrokow(P.kroki, S.projekt, 'data-mlp-projekt', (x, i) => i < S.projekt ? '✓ ' + _T('zrobione') : i === S.projekt ? _T('teraz') : '')
      + '<div class="mlp-panel"><div class="mlp-etyk">' + _T('KROK') + ' ' + (S.projekt + 1) + ' · ' + esc(k.n.toUpperCase()) + '</div><div class="mlp-duzy">' + k.co + '</div>'
      + '<pre class="mlp-pre">' + esc(k.kod) + wy + '</pre><div class="mlp-ok"><b>' + _T('Wniosek:') + '</b> ' + ch(k.wn) + '</div>'
      + '<div class="mlp-leg">' + _T('Kod kolejnych kroków składa się w jeden skrypt — każdy krok korzysta ze zmiennych z poprzednich. Krok mapy:') + ' ' + chip('w:mapa/' + (S.projekt + 1), (S.projekt + 1) + ' · ' + D.mapa.kroki[S.projekt].n) + '</div></div>'
      + '<div class="mlp-btnrz"><button type="button" data-mlp-pr="-1"' + (S.projekt === 0 ? ' disabled' : '') + '>← ' + _T('poprzedni krok') + '</button><button type="button" data-mlp-pr="1"' + (S.projekt === P.kroki.length - 1 ? ' disabled' : '') + '>' + _T('następny krok') + ' →</button></div>';
  }

  function wPilot() {
    const P = D.pilot, m = P.silniki[S.pilot];
    const kod = 'from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n'
      + '<span class="mlp-hl">' + esc(m[1]) + '</span>\nX, y = load_breast_cancer(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)\n\n'
      + 'model = make_pipeline(StandardScaler(), <span class="mlp-hl mlp-hl-in">' + esc(m[0]) + '</span>)\n'
      + 'model.fit(X_train, y_train)                 <span class="mlp-wy"># ' + _T('ucz się') + '</span>\n'
      + 'print(model.predict(X_test[:5]).tolist())   <span class="mlp-wy"># ' + esc(m[3]) + '</span>\n'
      + 'print(round(model.score(X_test, y_test), 3)) <span class="mlp-wy"># ' + m[2] + '</span>';
    return naglowek(P.tytul, P.pod)
      + '<div class="mlp-trzy">' + P.trzy.map(x => '<div class="mlp-panel"><h3>' + esc(x.h) + '</h3>' + x.t + '<div class="mlp-leg">' + esc(x.leg) + '</div><div class="mlp-odst2">' + ch(x.wp) + '</div></div>').join('') + '</div>'
      + '<div class="mlp-panel"><div class="mlp-etyk">' + _T('SPRAWDŹ SAM: ZMIEŃ SILNIK — RESZTA KODU STOI W MIEJSCU') + '</div><div class="mlp-btnrz">'
      + P.silniki.map((s, i) => '<button type="button" class="' + (i === S.pilot ? 'akt' : '') + '" data-mlp-pilot="' + i + '">' + esc(s[0].split('(')[0]) + '</button>').join('') + '</div>'
      + '<pre class="mlp-pre">' + kod + '</pre><div class="mlp-ok">' + _T('Zmieniły się <b>2 linijki</b> (podświetlone): import i nazwa modelu. <code>fit</code>, <code>predict</code>, <code>score</code> — bez zmian. Wynik na teście:') + ' <b>' + f(m[2]) + '</b>. ' + _T('Porównaj silniki:') + ' '
      + P.silniki.map(x => esc(x[0].split('(')[0]) + ' ' + f(x[2])).join(' · ') + '.</div><div class="mlp-odst2">' + chip(m[4], _T('Leksykon:') + ' ' + m[0].split('(')[0]) + '</div></div>'
      + '<div class="mlp-panel"><div class="mlp-etyk">' + _T('NAJCZĘSTSZE POMYŁKI Z PILOTEM') + '</div><ul class="mlp-ul">' + P.pomylki.map(x => '<li>' + ch(x) + '</li>').join('') + '</ul></div>';
  }

  function wSciaga() {
    const C = D.sciaga, W = C.wezly, id = S.sciaga[S.sciaga.length - 1], n = W[id];
    const sc = S.sciaga.map((s, i) => '<button type="button" class="mlp-sc-krok" data-mlp-sc-cof="' + i + '">' + esc(i === 0 ? 'start' : W[S.sciaga[i - 1]].o.find(o => o[0] === s)[1]) + '</button>').join(' → ');
    let h = naglowek(C.tytul, C.pod) + '<div class="mlp-panel"><div class="mlp-sciezka">' + sc + '</div>';
    if (n.o) h += '<div class="mlp-pyt">' + esc(n.p) + '</div><div class="mlp-odp">' + n.o.map(o => '<button type="button" data-mlp-sc="' + o[0] + '">' + esc(o[1]) + '<small>' + esc(o[2]) + '</small></button>').join('') + '</div>';
    else h += '<div class="mlp-etyk">' + _T('KANDYDACI (ZACZNIJ OD PIERWSZEGO)') + '</div><div class="mlp-wynik-sc">' + n.w.map(w => '<div class="mlp-k"><b>' + esc(w[0]) + '</b><span class="mlp-leg">' + esc(w[1]) + '</span>' + (w[2] ? '<div class="mlp-odst2">' + celChip(w[2], _T(w[2].indexOf('w:') === 0 ? 'karta modelu' : 'hasło')) + (w[2].indexOf('w:karta/') === 0 && karta(w[2].slice(8)) && karta(w[2].slice(8)).haslo ? chip(karta(w[2].slice(8)).haslo, _T('hasło')) : '') + '</div>' : '') + '</div>').join('') + '</div>'
      + '<div class="mlp-etyk mlp-odst">' + _T('CZYM OCENIAĆ') + '</div><div>' + ch(n.m) + '</div><div class="mlp-etyk mlp-odst">' + _T('NA CO UWAŻAĆ') + '</div><div class="mlp-ostrz mlp-bez">' + ch(n.u) + '</div>'
      + '<div class="mlp-odst2"><button type="button" class="mlp-chip" data-mlp-sc-reset="1">↺ ' + _T('od nowa') + '</button></div><div class="mlp-leg">' + esc(C.leg) + '</div>';
    return h + '</div>';
  }

  function wKarty() {
    const K = D.kartyWstep;
    return naglowek(K.tytul, K.pod) + '<div class="mlp-panel"><table class="mlp-tab"><tr><th>' + _T('model') + '</th><th>' + _T('rodzaj') + '</th><th>' + _T('etap ścieżki') + '</th><th>' + _T('karta') + '</th><th>' + _T('w Leksykonie') + '</th></tr>'
      + D.karty.map(k => '<tr' + (k.start ? ' class="mlp-start"' : '') + '><td>' + (k.start ? '★ ' : '') + (k.gotowa ? '<b>' + esc(k.nazwa) + '</b>' : esc(k.nazwa)) + '</td><td>' + esc(k.rodzaj) + '</td><td>' + (etapyKarty(k.id).map(etapChip).join('') || '—') + '</td><td>'
        + (k.gotowa ? chip('w:karta/' + k.id, _T('otwórz kartę')) : '<span class="mlp-leg">' + _T('wkrótce') + '</span>') + '</td><td>' + (k.haslo ? chip(k.haslo, _T('hasło')) : '') + '</td></tr>').join('')
      + '</table><div class="mlp-leg">' + _T('★ = dobry pierwszy model dla tego rodzaju zadania. Nie wiesz, który wybrać? Odpowiedz na 2–3 pytania:') + ' ' + chip('w:sciaga', _T('🧭 Ściąga wyboru')) + '</div>'   // 21.12 (test na sucho)
      + (D.karty.every(k => k.gotowa) ? '<div class="mlp-leg">' + _T('Karta = szybki obraz modelu na prawdziwych wynikach; „hasło” w Leksykonie = pełny opis z kodem i ćwiczeniem.') + '</div>' : '<div class="mlp-leg">' + _T('Pozostałe karty dojdą w kolejnej partii — do tego czasu kolumna „w Leksykonie” prowadzi do hasła z kodem.') + '</div>') + '</div>';
  }

  function wKarta() {
    const k = karta(S.arg);
    const pk = k.pokretla;
    if (k.suwak.typ === 'siatka' && S.sgK !== k.id) { S.sg = k.suwak.par.map(p => p.start || 0); S.sgK = k.id; }
    return '<div class="mlp-kh"><h1 class="mlp-h1">' + esc(k.nazwa) + '</h1>' + k.znaczki.map(z => '<span class="mlp-badge">' + esc(z) + '</span>').join('') + (k.warsztat === false ? '' : chip('lab:ml/' + k.id, _T('ucz ten model w Warsztacie ML'))) + '</div><p class="mlp-pod">' + esc(k.lead) + '</p>'
      + (k.sciezka ? sciezkaKarty(k) : '')
      + '<div class="mlp-karta">'
      + '<div class="mlp-panel"><div class="mlp-etyk">1 · ' + _T('DO CZEGO') + '</div>' + ch(k.doCzego) + '</div>'
      + '<div class="mlp-panel"><div class="mlp-etyk">2 · ' + _T('JAK MYŚLI') + '</div>' + k.jakMysli.svg + '<div class="mlp-leg">' + ch(k.jakMysli.leg) + '</div></div>'
      + '<div class="mlp-panel"><div class="mlp-etyk">3 · ' + _T('KIEDY WYBRAĆ / KIEDY NIE') + '</div><b>✓ ' + _T('Tak:') + '</b> ' + k.kiedy.tak + '<br><b>✗ ' + _T('Nie:') + '</b> ' + k.kiedy.nie + '</div>'
      + '<div class="mlp-panel"><div class="mlp-etyk">' + esc(pk.tytul || '4 · ' + _T('POKRĘTŁA')) + '</div>' + (pk.intro ? esc(pk.intro) : '') + '<ul class="mlp-ul">' + pk.lista.map(x => '<li>' + ch(x) + '</li>').join('') + '</ul></div>'
      + '<div class="mlp-panel mlp-szer" id="mlp-suwak">' + suwakHtml(k.suwak) + '</div>'
      + '<div class="mlp-panel"><div class="mlp-etyk">5 · ' + _T('JAK CZYTAĆ WYNIK') + '</div>' + ch(k.czytanie) + '</div>'
      + '<div class="mlp-panel"><div class="mlp-etyk">6 · ' + _T('PUŁAPKI (SPRAWDZONE)') + '</div>' + k.pulapki.map(p => '<div class="mlp-ostrz">' + ch(p) + '</div>').join('') + '</div>'
      + (k.potem ? '<div class="mlp-panel mlp-szer"><div class="mlp-etyk">7 · ' + _T('CO SPRAWDZIĆ POTEM') + '</div><ul class="mlp-ul">' + k.potem.map(x => '<li>' + ch(x) + '</li>').join('') + '</ul></div>'
        : '<div class="mlp-panel mlp-szer"><div class="mlp-etyk">7 · ' + _T('KOD MINIMUM') + '</div>' + kodKarty(k) + '</div>')
      + '<div class="mlp-panel mlp-szer"><div class="mlp-etyk">' + esc(k.porownaj.etyk) + '</div><table class="mlp-tab"><tr>' + k.porownaj.kol.map(c => '<th>' + esc(c) + '</th>').join('') + '</tr>'
      + k.porownaj.wiersze.map((w, i) => '<tr>' + w.map((c, j) => '<td>' + (i === k.porownaj.wyroznij && j === 0 ? '<b>' + esc(c) + '</b>' : esc(c)) + '</td>').join('') + '</tr>').join('') + '</table>'
      + '<div class="mlp-odst2">' + ch(k.porownaj.linki) + '</div>'
      + (k.potem ? '<details class="mlp-kod-zw"><summary>' + _T('Skąd liczby na tej karcie — kod (do zmieniania: hasło w Leksykonie)') + '</summary>' + kodKarty(k) + '</details>' : '') + '</div>'
      + (k.hasla ? '<div class="mlp-panel mlp-szer" id="mlp-rodzina"><div class="mlp-etyk">9 · ' + _T('HASŁA RODZINY — JAK USTAWIĆ W KODZIE') + '</div><div class="mlp-leg">' + _T('Karta mówi, czy to model dla Ciebie i jak myśli. Hasło pokazuje, jak go ustawić w kodzie — z pokrętłami i pułapkami.') + '</div>'
        + '<table class="mlp-tab mlp-rodzina">' + k.hasla.map(h => '<tr><td>' + chip(h[0], h[1]) + '</td><td>' + esc(h[2]) + '</td></tr>').join('') + '</table></div>' : '')
      + '</div>';
  }
  const kodKarty = k => '<pre class="mlp-pre">' + esc(k.kod) + '\n<span class="mlp-wy"># ' + esc(k.wynik) + '</span></pre>';
  // 17.12 (karty 2.0): ścieżka nauki modelu — pojęcie → karta → hasło z suwakami → żywy wzór → zadanie w Pracowni
  function sciezkaKarty(k) {
    const s = k.sciezka;
    const kroki = [
      [_T('pojęcie'), s.pojecie ? chip(s.pojecie, _T('co to jest')) : ''],
      [_T('karta'), '<span class="mlp-chip mlp-tu">' + _T('jesteś tutaj') + '</span>'],
      // 18.12 dział RL: s.hasla [[id, nazwa], …] — kilka haseł po kolei zamiast jednego (karta rodziny)
      s.hasla ? [_T('hasła po kolei'), s.hasla.map(h => chip(h[0], h[1])).join(' <span class="mlp-sk-str">→</span> ')]
        : [_T('hasło z suwakami'), s.haslo ? chip(s.haslo, _T('ustaw w kodzie')) : ''],
      [_T('żywy wzór'), s.zywy ? chip('lab:zywe/' + s.zywy, _T('policz sam')) : ''],
      [_T('zadanie w Pracowni'), s.zadanie ? chip('zad:' + s.zadanie, s.zadanieT || _T('rozwiąż')) : '']].filter(x => x[1]);
    return '<div class="mlp-sciezka-k"><span class="mlp-etyk">🪜 ' + _T('ŚCIEŻKA NAUKI') + '</span>' + kroki.map((x, i) => '<span class="mlp-sk"><span class="mlp-nr">' + (i + 1) + '</span> ' + esc(x[0]) + ' ' + x[1] + '</span>').join('<span class="mlp-sk-str">→</span>') + '</div>';
  }

  // ---------- suwaki kart ----------
  function suwakHtml(s) {
    if (s.typ === 'prosta-szum') return '<div class="mlp-etyk">' + esc(s.etyk) + '</div><div class="mlp-szcz"><div><svg id="mlp-rl-svg" viewBox="0 0 520 260" class="mlp-svg-duzy"></svg></div><div>'
      + '<label class="mlp-lab-s">' + _T('szum (rozrzut cen wokół prostej):') + ' <b id="mlp-rl-sz-v"></b> ' + _T('tys. zł') + '</label><input type="range" id="mlp-rl-sz" min="0" max="150" step="5" value="40">'
      + '<label class="mlp-lab-s">' + _T('liczba mieszkań:') + ' <b id="mlp-rl-n-v"></b></label><input type="range" id="mlp-rl-n" min="5" max="60" step="1" value="20">'
      + '<table class="mlp-tab mlp-odst"><tr><th></th><th>' + _T('prosta') + '</th><th>' + _T('model bazowy (zawsze średnia)') + '</th></tr><tr><td>MAE</td><td id="mlp-rl-mae"></td><td id="mlp-rl-dmae"></td></tr><tr><td>R²</td><td id="mlp-rl-r2"></td><td>0</td></tr><tr><td>' + _T('nachylenie') + '</td><td id="mlp-rl-a" colspan="2"></td></tr></table>'
      + '<div class="mlp-ok" id="mlp-rl-co"></div></div></div><div class="mlp-leg">' + s.leg + '</div>';
    if (s.typ === 'trening-test') {
      const i0 = Math.max(0, s.wiersze.findIndex(w => w[0] === String(s.start)));
      return '<div class="mlp-etyk">' + esc(s.etyk) + '</div><input type="range" id="mlp-tt" min="0" max="' + (s.wiersze.length - 1) + '" value="' + i0 + '">'
        + '<div class="mlp-mono">' + esc(s.param) + ' = <b id="mlp-tt-v"></b> · ' + esc(s.dodatek) + ': <b id="mlp-tt-l"></b></div>'
        + '<div class="mlp-slup"><div><div class="mlp-s" id="mlp-tt-tr" style="background:var(--lab-niebieski)"></div>' + _T('trening') + ' <b id="mlp-tt-trv"></b></div><div><div class="mlp-s" id="mlp-tt-te" style="background:var(--lab-zielony)"></div>test <b id="mlp-tt-tev"></b></div></div>'
        + '<div class="mlp-ok" id="mlp-tt-co"></div><div class="mlp-leg">' + esc(s.leg) + '</div>';
    }
    if (s.typ === 'siatka') {
      // prekomputowana siatka 1–2 parametrów: s.par [{n, w:[etykiety], start, przyciski?, pod?}], s.miary [{n, kolor, skala, d}],
      // s.info [etykiety], s.wektor {n, et?, max, d} (słupki wartości), s.mapa = indeks miary na mapę 2D, s.w {'i' | 'i.j': {m, i, v, ve, vp, c}}
      let h = '<div class="mlp-etyk">' + esc(s.etyk) + '</div><div class="mlp-szcz"><div>';
      s.par.forEach((p, pi) => {
        if (p.przyciski) h += '<div class="mlp-lab-s">' + esc(p.n) + ':</div><div class="mlp-btnrz">' + p.w.map((w, i) => '<button type="button" data-mlp-sg="' + pi + '" data-mlp-sgi="' + i + '">' + esc(w) + '</button>').join('') + '</div>';
        else h += '<label class="mlp-lab-s">' + esc(p.n) + ' = <b id="mlp-sg-v' + pi + '"></b>' + (p.pod ? ' <span class="mlp-leg">' + esc(p.pod) + '</span>' : '') + '</label><input type="range" class="mlp-sg-r" data-mlp-pi="' + pi + '" min="0" max="' + (p.w.length - 1) + '" value="' + S.sg[pi] + '">';
      });
      h += '<div class="mlp-slup" id="mlp-sg-slup"></div>' + (s.info ? '<div class="mlp-mono mlp-sg-info" id="mlp-sg-info"></div>' : '') + '</div><div>';
      if (s.mapa !== undefined) h += '<div class="mlp-etyk">' + _T('MAPA:') + ' ' + esc(s.miary[s.mapa].n.toUpperCase()) + ' ' + _T('DLA KAŻDEJ PARY (KLIKNIJ POLE)') + '</div><div id="mlp-sg-mapa"></div>';
      if (s.wektor) h += '<div class="mlp-etyk">' + esc(s.wektor.n) + '</div><div id="mlp-sg-wek"></div>';
      return h + '<div class="mlp-ok" id="mlp-sg-co"></div></div></div><div class="mlp-leg">' + ch(s.leg) + '</div>';
    }
    return '';
  }
  // kolor pola mapy: od czerwieni (najsłabiej w siatce) przez złoto do zieleni (najlepiej w siatce)
  function kolorMapy(v, lo, hi) {
    const t = Math.max(0, Math.min(1, (v - lo) / (hi - lo)));
    const a = [236, 178, 160], b = [242, 224, 170], c = [168, 210, 172];
    const mix = (p, q, u) => p.map((x, i) => Math.round(x + (q[i] - x) * u));
    const k = t < 0.5 ? mix(a, b, t * 2) : mix(b, c, (t - 0.5) * 2);
    return 'rgb(' + k.join(',') + ')';
  }
  function rysujSG(r, s) {
    const $ = q => r.querySelector(q), w = s.w[S.sg.join('.')];
    if (!w) return;
    s.par.forEach((p, pi) => {
      if (p.przyciski) r.querySelectorAll('[data-mlp-sg="' + pi + '"]').forEach(b => b.classList.toggle('akt', +b.dataset.mlpSgi === S.sg[pi]));
      else { $('#mlp-sg-v' + pi).textContent = p.w[S.sg[pi]]; const z = r.querySelector('.mlp-sg-r[data-mlp-pi="' + pi + '"]'); if (+z.value !== S.sg[pi]) z.value = S.sg[pi]; }
    });
    $('#mlp-sg-slup').innerHTML = s.miary.map((m, j) => {
      const v = w.m[j], hpx = Math.max(4, (v - m.skala[0]) / (m.skala[1] - m.skala[0]) * 140);
      return '<div><div class="mlp-s" style="height:' + Math.min(140, hpx) + 'px;background:' + m.kolor + '"></div>' + esc(m.n) + ' <b>' + f(v, m.d).replace('-', '−') + '</b></div>';
    }).join('');
    if (s.info) $('#mlp-sg-info').innerHTML = s.info.map((n, j) => esc(n) + ': <b>' + esc(w.i[j]) + '</b>').join('<br>');
    if (s.mapa !== undefined) {
      const P0 = s.par[0], P1 = s.par[1], m = s.miary[s.mapa], wsz = Object.values(s.w).map(c => c.m[s.mapa]);
      const lo = Math.min(...wsz), hi = Math.max(...wsz);
      let t = '<table class="mlp-tab mlp-mapa-sg"><tr><th class="mlp-rog">' + esc(P0.n) + ' ↓<br>' + esc(P1.n) + ' →</th>' + P1.w.map(x => '<th>' + esc(x) + '</th>').join('') + '</tr>';
      P0.w.forEach((a, i) => {
        t += '<tr><th>' + esc(a) + '</th>' + P1.w.map((b, j) => {
          const c = s.w[i + '.' + j], v = c.m[s.mapa], akt = i === S.sg[0] && j === S.sg[1];
          return '<td class="' + (akt ? 'akt' : '') + '" data-mlp-sgm="' + i + '.' + j + '" style="background:' + kolorMapy(v, lo, hi) + '" title="' + esc(P0.n) + ' ' + esc(a) + ', ' + esc(P1.n) + ' ' + esc(b) + '">' + f(v, m.d).replace('-', '−') + '</td>';
        }).join('') + '</tr>';
      });
      $('#mlp-sg-mapa').innerHTML = t + '</table>';
    }
    if (s.wektor) {
      const W = s.wektor, v = w.v, et = w.ve || W.et, ujem = v.some(x => x < 0) || W.znak;
      const LW = 74, SZ = 300, H = 18, wys = v.length * H + 6, x0 = ujem ? LW + (SZ - LW) / 2 : LW, skal = (ujem ? (SZ - LW) / 2 : SZ - LW - 34) / W.max;
      let g = '<svg viewBox="0 0 ' + (SZ + 40) + ' ' + wys + '" class="mlp-svg-wek"><line x1="' + x0 + '" y1="0" x2="' + x0 + '" y2="' + wys + '" stroke="' + LK.szaryJasny + '"/>';
      v.forEach((x, i) => {
        const y = 3 + i * H, dl = Math.abs(x) * skal, wyl = w.vp !== undefined && i >= w.vp, kol = wyl ? '#d8ccb0' : x < 0 ? LK.czerwony : x === 0 ? LK.szaryJasny : (W.kolor || LK.niebieski);
        g += '<text x="' + (LW - 6) + '" y="' + (y + 12) + '" font-size="11" text-anchor="end" fill="#5b5346" font-family="monospace">' + esc(et[i]) + '</text>';
        g += '<rect x="' + (x < 0 ? x0 - dl : x0) + '" y="' + (y + 2) + '" width="' + Math.max(dl, x === 0 ? 0 : 1) + '" height="' + (H - 6) + '" fill="' + kol + '" rx="2"/>';
        g += '<text x="' + (x < 0 ? x0 - dl - 4 : x0 + dl + 4) + '" y="' + (y + 12) + '" font-size="10.5" text-anchor="' + (x < 0 ? 'end' : 'start') + '" fill="' + (wyl ? LK.szaryJasny : LK.czarny) + '" font-family="monospace">' + f(x, W.d).replace('-', '−') + '</text>';
      });
      $('#mlp-sg-wek').innerHTML = g + '</svg>';
    }
    $('#mlp-sg-co').innerHTML = ch(w.c);
  }
  function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function rysujProsta(r) {
    const $ = s => r.querySelector(s);
    const sz = +$('#mlp-rl-sz').value, n = +$('#mlp-rl-n').value; $('#mlp-rl-sz-v').textContent = sz; $('#mlp-rl-n-v').textContent = n;
    const los = mulberry(7), x = [], y = [];
    for (let i = 0; i < n; i++) { const m = 30 + los() * 70; const u = Math.max(1e-9, los()), v = los(); const z = Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); x.push(m); y.push(50 + 6 * m + sz * z); }
    const mx = x.reduce((a, b) => a + b) / n, my = y.reduce((a, b) => a + b) / n; let sxy = 0, sxx = 0;
    x.forEach((v, i) => { sxy += (v - mx) * (y[i] - my); sxx += (v - mx) ** 2; });
    const a = sxy / sxx, b = my - a * mx, p = x.map(v => a * v + b);
    const mae = p.reduce((s, v, i) => s + Math.abs(v - y[i]), 0) / n, dm = y.reduce((s, v) => s + Math.abs(v - my), 0) / n;
    const ssr = p.reduce((s, v, i) => s + (v - y[i]) ** 2, 0), sst = y.reduce((s, v) => s + (v - my) ** 2, 0), r2 = 1 - ssr / sst;
    const W = 520, L = 46, B = 228, T = 12, ymin = Math.min(...y, 200), ymax = Math.max(...y, 700);
    const X = v => L + (v - 25) / (105 - 25) * (W - L - 12), Y = v => B - (v - ymin) / (ymax - ymin) * (B - T);
    let h = '';
    for (let t = Math.ceil(ymin / 100) * 100; t <= ymax; t += 100) h += '<line x1="' + L + '" y1="' + Y(t) + '" x2="' + (W - 12) + '" y2="' + Y(t) + '" stroke="#eee3c8"/><text x="' + (L - 5) + '" y="' + (Y(t) + 4) + '" font-size="10" text-anchor="end" fill="#7a705f">' + t + '</text>';
    for (let t = 30; t <= 100; t += 10) h += '<text x="' + X(t) + '" y="' + (B + 15) + '" font-size="10" text-anchor="middle" fill="#7a705f">' + t + '</text>';
    h += '<text x="' + (W - 12) + '" y="' + (B + 27) + '" font-size="10" text-anchor="end" fill="#7a705f">' + _T('metraż (m²)') + '</text><text x="' + L + '" y="' + (T + 2) + '" font-size="10" fill="#7a705f">' + _T('cena (tys. zł)') + '</text>';
    x.forEach((v, i) => { h += '<line x1="' + X(v) + '" y1="' + Y(y[i]) + '" x2="' + X(v) + '" y2="' + Y(p[i]) + '" stroke="' + LK.czerwony + '" opacity=".5"/>'; });
    h += '<line x1="' + X(25) + '" y1="' + Y(a * 25 + b) + '" x2="' + X(105) + '" y2="' + Y(a * 105 + b) + '" stroke="' + LK.zlotyCiemny + '" stroke-width="2.5"/><line x1="' + X(25) + '" y1="' + Y(my) + '" x2="' + X(105) + '" y2="' + Y(my) + '" stroke="#7a705f" stroke-dasharray="4 4"/>';
    x.forEach((v, i) => { h += '<circle cx="' + X(v) + '" cy="' + Y(y[i]) + '" r="4.5" fill="' + LK.niebieski + '"/>'; });
    $('#mlp-rl-svg').innerHTML = h;
    $('#mlp-rl-mae').textContent = f(mae, 1) + ' ' + _T('tys.'); $('#mlp-rl-dmae').textContent = f(dm, 1) + ' ' + _T('tys.'); $('#mlp-rl-r2').textContent = f(r2, 3);
    $('#mlp-rl-a').innerHTML = _F('<b>{0}</b> tys. zł za każdy m² (prawda: 6,00) · wyraz wolny {1} tys.', f(a, 2), f(b, 1));
    $('#mlp-rl-co').innerHTML = sz === 0 ? _T('Bez szumu prosta trafia idealnie: R² = 1, MAE = 0, nachylenie dokładnie 6.')
      : r2 > 0.8 ? _F('Mały szum: R² {0} — prosta dobrze opisuje ceny, a nachylenie ({1}) jest blisko prawdziwego 6. Błąd {2} tys. vs {3} tys. przy zgadywaniu średnią.', f(r2, 3), f(a, 2), f(mae, 1), f(dm, 1))
        : r2 > 0.4 ? _F('Spory szum: R² {0} — prosta łapie kierunek, ale pojedyncze ceny mocno od niej odstają. Model nadal lepszy od zgadywania ({1} vs {2} tys.).', f(r2, 3), f(mae, 1), f(dm, 1))
          : _F(n < 12 ? 'Duży szum i mało danych: R² {0}, nachylenie {1} może być daleko od prawdziwego 6.' : 'Duży szum: R² {0}, nachylenie {1} może być daleko od prawdziwego 6.', f(r2, 3), f(a, 2)) + ' ' + _T(n < 12 ? 'Dodaj mieszkań — przy małym n prosta „pływa”.' : 'Metraż wyjaśnia tu niewiele — brakuje innych cech (lokalizacja, piętro…).');
  }
  function rysujTT(r, s) {
    const $ = q => r.querySelector(q), w = s.wiersze[+$('#mlp-tt').value];
    const [lo, hi] = s.skala, h = v => Math.max(4, (v - lo) / (hi - lo) * 140) + 'px';
    $('#mlp-tt-v').textContent = w[0]; $('#mlp-tt-l').textContent = w[3];
    $('#mlp-tt-tr').style.height = h(w[1]); $('#mlp-tt-te').style.height = h(w[2]);
    $('#mlp-tt-trv').textContent = f(w[1]); $('#mlp-tt-tev').textContent = f(w[2]); $('#mlp-tt-co').textContent = w[4];
  }

  // ===================== METRYKI =====================
  const SEK = [['m-kiedy', 'Co mierzyć'], ['m-macierz', 'Macierz pomyłek'], ['m-miary', '5 miar z 4 pól'], ['m-prog', 'Próg'], ['m-krzywe', 'ROC i PR'], ['m-wiele', 'Wiele klas'], ['m-reg', 'Regresja'], ['m-grupy', 'Grupy'], ['m-stab', 'Stabilność']].map(x => [x[0], _T(x[1])]);
  function miaryZ(tp, fn, fp, tn) {
    const n = tp + fn + fp + tn, pr = tp + fp ? tp / (tp + fp) : NaN, re = tp / (tp + fn);
    return { acc: (tp + tn) / n, prec: pr, rec: re, spec: tn / (tn + fp), f1: isNaN(pr) || pr + re === 0 ? NaN : 2 * pr * re / (pr + re) };
  }
  const fm = v => isNaN(v) ? '—' : f(v);
  function macierzHtml(m, mini) {
    const P = D.metryki.macierz.pola;
    const pole = (k, v, kl) => '<div class="mlp-pole ' + kl + '"><b>' + v + '</b>' + (mini ? '<span>' + k + '</span>' : '<span>' + esc(P[k][0]) + '</span><small>' + esc(P[k][1]) + '</small>') + '</div>';
    return '<div class="mlp-macierz' + (mini ? ' mini' : '') + '"><div></div><div class="mlp-mh">' + _T('model: „złośliwy”') + '</div><div class="mlp-mh">' + _T('model: „łagodny”') + '</div>'
      + '<div class="mlp-mh mlp-mw">' + _T('prawda: złośliwy') + '</div>' + pole('TP', m.TP, 'tp') + pole('FN', m.FN, 'fn')
      + '<div class="mlp-mh mlp-mw">' + _T('prawda: łagodny') + '</div>' + pole('FP', m.FP, 'fp') + pole('TN', m.TN, 'tn') + '</div>';
  }
  function sekcja(id, tytul, tresc) {
    return '<div class="mlp-sekcja" id="' + id + '"><h2 class="mlp-h2">' + esc(_T(tytul)) + '</h2>' + tresc + '</div>';
  }
  function svgWykres(o) {
    // o: {w,h, x:[min,max], y:[min,max], serie:[{pts,kolor,dash,schodki}], kropka:[x,y]|null, osX, osY, ticksX, ticksY, przekatna}
    const L = 40, R = 12, T = 26, B = 34, W = o.w, H = o.h;
    const X = v => L + (v - o.x[0]) / (o.x[1] - o.x[0]) * (W - L - R), Y = v => H - B - (v - o.y[0]) / (o.y[1] - o.y[0]) * (H - T - B);
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="mlp-svg-w">';
    o.ticksY.forEach(t => { s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(t) + '" y2="' + Y(t) + '" stroke="#e4d8bc"/><text x="' + (L - 5) + '" y="' + (Y(t) + 4) + '" font-size="10" text-anchor="end" fill="#7a705f">' + f(t, o.dy || 1) + '</text>'; });
    o.ticksX.forEach(t => { s += '<text x="' + X(t) + '" y="' + (H - B + 14) + '" font-size="10" text-anchor="middle" fill="#7a705f">' + (o.fx ? o.fx(t) : f(t, 1)) + '</text>'; });
    s += '<text x="' + (W - R) + '" y="' + (H - 4) + '" font-size="10.5" text-anchor="end" fill="#5b5346">' + esc(o.osX) + '</text><text x="6" y="14" font-size="10.5" fill="#5b5346">↑ ' + esc(o.osY) + '</text>';
    if (o.przekatna) s += '<line x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + X(1) + '" y2="' + Y(1) + '" stroke="' + LK.szaryJasny + '" stroke-dasharray="4 4"/>';
    if (o.pozioma !== undefined) s += '<line x1="' + X(o.x[0]) + '" y1="' + Y(o.pozioma) + '" x2="' + X(o.x[1]) + '" y2="' + Y(o.pozioma) + '" stroke="' + LK.szaryJasny + '" stroke-dasharray="4 4"/>';
    o.serie.forEach(se => {
      s += '<polyline fill="none" stroke="' + se.kolor + '" stroke-width="2.4"' + (se.dash ? ' stroke-dasharray="' + se.dash + '"' : '') + ' points="' + se.pts.map(p => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' ') + '"/>';
      if (se.kropki) se.pts.forEach(p => { s += '<circle cx="' + X(p[0]).toFixed(1) + '" cy="' + Y(p[1]).toFixed(1) + '" r="3.2" fill="' + se.kolor + '"/>'; });
    });
    if (o.kropka) s += '<circle cx="' + X(o.kropka[0]).toFixed(1) + '" cy="' + Y(o.kropka[1]).toFixed(1) + '" r="6" fill="' + LK.zloty + '" stroke="' + LK.czarny + '" stroke-width="1.5"/>';
    return s + '</svg>';
  }
  const legenda = l => '<div class="mlp-legenda">' + l.map(x => '<span><i style="background:' + x[0] + '"></i>' + esc(x[1]) + '</span>').join('') + '</div>';

  function wMetryki() {
    const M = D.metryki, mc = M.macierz;
    let h = naglowek(M.tytul, M.pod)
      + '<nav class="mlp-spis">' + SEK.map(s => '<button type="button" data-mlp-sek="' + s[0] + '">' + esc(s[1]) + '</button>').join('') + '</nav>';
    h += sekcja('m-kiedy', 'Co mierzyć — zależy od pytania', '<div class="mlp-panel"><table class="mlp-tab"><tr><th>' + _T('pytanie') + '</th><th>' + _T('metryki (klik = hasło)') + '</th><th></th></tr>'
      + M.kiedyCo.map(r => '<tr><td>' + esc(r[0]) + '</td><td>' + ch(r[1]) + '</td><td><button type="button" class="mlp-chip" data-mlp-sek="' + r[2] + '">↓ ' + _T('tutaj') + '</button></td></tr>').join('') + '</table></div>');
    h += sekcja('m-macierz', 'Macierz pomyłek — 4 szufladki', '<div class="mlp-panel"><p>' + mc.wstep + '</p><div class="mlp-szcz"><div>' + macierzHtml(mc, false) + '</div><div><div class="mlp-etyk">' + _T('W SKLEARN') + '</div><pre class="mlp-pre">' + esc(mc.kod) + '\n<span class="mlp-wy">' + esc(mc.wynik).split('\n').map(l => '# ' + l).join('\n') + '</span></pre>'
      + '<div class="mlp-ostrz">' + mc.uwaga + '</div><div class="mlp-odst2">' + ch(mc.linki) + '</div></div></div></div>');
    h += sekcja('m-miary', '5 miar z tych samych 4 pól', '<div class="mlp-miary">' + M.miary.map(m => '<div class="mlp-panel mlp-miara"><div class="mlp-miara-h"><b>' + esc(m.n) + '</b><span class="mlp-wynik">' + esc(m.wynik) + '</span></div>'
      + '<p class="mlp-pyt-m">' + m.pyt + '</p><div class="mlp-wzor"><span>' + _T('z pól:') + '</span> <code>' + esc(m.wzor) + '</code><br><span>' + _T('u nas:') + '</span> <code>' + esc(m.licz) + ' = ' + esc(m.wynik) + '</code></div>'
      + '<div class="mlp-etyk mlp-odst">' + _T('KIEDY NAJWAŻNIEJSZA') + '</div><div>' + m.kiedy + '</div><div class="mlp-etyk mlp-odst">' + _T('Z ŻYCIA') + '</div><div>' + esc(m.zycie) + '</div>'
      + (m.uwaga ? '<div class="mlp-ostrz">' + m.uwaga + '</div>' : '') + '<div class="mlp-odst2">' + ch(m.linki) + '</div></div>').join('') + '</div>');
    const pg = M.prog;
    // v90: suwak + rysunek + liczby na górze sekcji (suwak przyklejony), opis pod spodem
    h += sekcja('m-prog', 'Próg decyzji — pokręć', '<div class="mlp-panel"><div class="mlp-suwak-pas"><label class="mlp-lab-s">' + _T('próg:') + ' <b id="mlp-pg-v"></b> ' + _T('(prawdopodobieństwo „złośliwy”, od którego model woła alarm)') + '</label>'
      + '<input type="range" id="mlp-pg" min="0" max="' + (pg.tabela.length - 1) + '" value="' + S.prog + '"></div><div class="mlp-szcz"><div><div id="mlp-pg-mac"></div></div><div><table class="mlp-tab" id="mlp-pg-tab"></table><div class="mlp-ok" id="mlp-pg-co"></div></div></div>'
      + '<p>' + pg.wstep + '</p><pre class="mlp-pre">' + esc(pg.kod) + '</pre><div class="mlp-odst2">' + ch(pg.linki) + '</div></div>');
    const K = M.krzywe;
    h += sekcja('m-krzywe', 'Krzywe ROC i precision–recall (wszystkie progi naraz)', '<div class="mlp-panel"><p>' + K.wstep + '</p><div class="mlp-szcz mlp-pol"><div><div class="mlp-etyk">ROC</div><div id="mlp-roc"></div>' + legenda([[LK.niebieski, _F('regresja logistyczna (AUC {0})', K.roc.aucLr)], [LK.czerwony, _F('drzewo (AUC {0})', K.roc.aucDt)], [LK.szaryJasny, _T('zgadywanie (0,5)')]]) + '<p class="mlp-mt">' + K.rocTekst + '</p></div>'
      + '<div><div class="mlp-etyk">PRECISION–RECALL</div><div id="mlp-pr"></div>' + legenda([[LK.niebieski, _F('regresja logistyczna (AP {0})', K.pr.apLr)], [LK.czerwony, _F('drzewo (AP {0})', K.pr.apDt)], [LK.szaryJasny, _F('udział złośliwych ({0})', K.pr.baza)]]) + '<p class="mlp-mt">' + K.prTekst + '</p></div></div><div class="mlp-odst2">' + ch(K.linki) + '</div></div>');
    const Wk = M.wiele;
    h += sekcja('m-wiele', 'Wiele klas — average = macro czy weighted?', '<div class="mlp-panel"><p>' + Wk.wstep + '</p><p class="mlp-leg">' + esc(Wk.przyklad) + '</p><div class="mlp-btnrz">'
      + Wk.modele.map((m, i) => '<button type="button" class="' + (i === S.wiele ? 'akt' : '') + '" data-mlp-wiele="' + i + '">' + esc(m.n) + '</button>').join('') + '</div><div id="mlp-wiele"></div>'
      + '<div class="mlp-ok">' + Wk.kiedy + '</div><pre class="mlp-pre">' + esc(Wk.kod) + '</pre><div class="mlp-odst2">' + ch(Wk.linki) + '</div></div>');
    const Rg = M.regresja;
    h += sekcja('m-reg', 'Regresja — MAE, RMSE, R², MAPE', '<div class="mlp-panel"><div class="mlp-etyk">' + _T('CO JEŚLI JEDEN BŁĄD UROŚNIE?') + '</div><div class="mlp-suwak-pas">'
      + '<label class="mlp-lab-s">' + _T('ostatni błąd:') + ' <b id="mlp-bl-v"></b> ' + _T('tys. zł') + '</label><input type="range" id="mlp-bl" min="0" max="' + Rg.maly.max + '" step="1" value="' + S.blad + '"></div><div id="mlp-bl-tab"></div>'
      + '<p class="mlp-mt">' + Rg.maly.tekst + '</p><p>' + Rg.wstep + '</p>'
      + '<div class="mlp-etyk mlp-odst">' + _T('NA PRAWDZIWYCH DANYCH') + '</div><p class="mlp-leg">' + esc(Rg.przyklad) + '</p><table class="mlp-tab"><tr>' + ['miara', 'pytanie', 'jak liczona', 'model', 'baza', 'kiedy najważniejsza', 'hasło'].map(x => '<th>' + _T(x) + '</th>').join('') + '</tr>'
      + Rg.miary.map(m => '<tr><td><b>' + esc(m.n) + '</b></td><td>' + esc(m.pyt) + '</td><td>' + esc(m.jak) + '</td><td><b>' + esc(m.wynik) + '</b></td><td>' + esc(m.baza) + '</td><td>' + m.kiedy + '</td><td>' + ch(m.link) + '</td></tr>').join('') + '</table>'
      + '<pre class="mlp-pre">' + esc(Rg.kod) + '</pre><div class="mlp-odst2">' + ch(Rg.linki) + '</div></div>');
    const G = M.grupy;
    h += sekcja('m-grupy', 'Grupy — inertia (łokieć) i silhouette', '<div class="mlp-panel"><div class="mlp-suwak-pas">'
      + '<label class="mlp-lab-s">' + _T('liczba grup k =') + ' <b id="mlp-gr-v"></b></label><input type="range" id="mlp-gr" min="0" max="' + (G.tabela.length - 1) + '" value="' + S.grupyK + '"></div>'
      + '<div class="mlp-szcz mlp-pol"><div><div class="mlp-etyk">' + _T('INERTIA (MNIEJ = CIAŚNIEJ)') + '</div><div class="mlp-slupki" id="mlp-gr-in"></div></div><div><div class="mlp-etyk">' + _T('SILHOUETTE (WIĘCEJ = LEPIEJ ROZDZIELONE)') + '</div><div class="mlp-slupki" id="mlp-gr-si"></div></div></div>'
      + '<div class="mlp-ok" id="mlp-gr-co"></div><p>' + G.wstep + '</p><p class="mlp-leg">' + esc(G.przyklad) + '</p><p>' + G.inertia + '</p><p>' + G.silhouette + '</p><pre class="mlp-pre">' + esc(G.kod) + '</pre><div class="mlp-odst2">' + ch(G.linki) + '</div></div>');
    const St = M.stabilnosc;
    h += sekcja('m-stab', 'Stabilność — czy wynik się powtarza', '<div class="mlp-panel"><p>' + St.wstep + '</p>'
      + '<div class="mlp-etyk">1 · ' + _T('INNE LOSOWANIE PODZIAŁU') + '</div><p class="mlp-mt">' + St.ziarna.tekst + '</p><table class="mlp-tab"><tr>' + St.ziarna.kol.map(c => '<th>' + esc(c) + '</th>').join('') + '</tr>' + St.ziarna.wiersze.map(w => '<tr>' + w.map((c, j) => '<td>' + (j === 4 ? '<b>' + esc(c) + '</b>' : esc(c)) + '</td>').join('') + '</tr>').join('') + '</table><div class="mlp-ok">' + esc(St.ziarna.co) + '</div>'
      + '<div class="mlp-etyk mlp-odst">2 · ' + _T('WALIDACJA KRZYŻOWA') + '</div><p class="mlp-mt">' + St.cv.tekst + '</p><table class="mlp-tab"><tr>' + ['model', '5 wyników', 'średnia', 'rozrzut (std)'].map(x => '<th>' + _T(x) + '</th>').join('') + '</tr>' + St.cv.wiersze.map(w => '<tr>' + w.map(c => '<td>' + esc(c) + '</td>').join('') + '</tr>').join('') + '</table><div class="mlp-ok">' + esc(St.cv.co) + '</div>'
      + '<div class="mlp-etyk mlp-odst">3 · ' + _T('KRZYWA UCZENIA') + '</div><p class="mlp-mt">' + St.krzywa.tekst + '</p><div class="mlp-btnrz">' + St.krzywa.modele.map((m, i) => '<button type="button" class="' + (i === S.krzywa ? 'akt' : '') + '" data-mlp-krz="' + i + '">' + esc(m.n) + '</button>').join('') + '</div>'
      + '<div class="mlp-szcz"><div id="mlp-lc"></div><div><div id="mlp-lc-leg">' + legenda([[LK.niebieski, _T('trening')], [LK.zielony, _T('walidacja (cv=5)')]]) + '</div><div class="mlp-ok" id="mlp-lc-co"></div></div></div>'
      + '<pre class="mlp-pre">' + esc(St.kod) + '</pre><div class="mlp-odst2">' + ch(St.linki) + '</div></div>');
    return h;
  }

  function rysujProg(r) {
    const T = D.metryki.prog.tabela, i = +r.querySelector('#mlp-pg').value; S.prog = i;
    const [t, TP, FN, FP, TN] = T[i], m = miaryZ(TP, FN, FP, TN), baza = miaryZ.apply(null, T[9].slice(1));
    r.querySelector('#mlp-pg-v').textContent = f(t, 2);
    r.querySelector('#mlp-pg-mac').innerHTML = macierzHtml({ TP, FN, FP, TN }, true);
    const wiersz = (n, k) => '<tr><td>' + n + '</td><td><b>' + fm(m[k]) + '</b></td><td>' + fm(baza[k]) + '</td></tr>';
    r.querySelector('#mlp-pg-tab').innerHTML = '<tr><th>' + _T('miara') + '</th><th>' + _T('przy tym progu') + '</th><th>' + _T('przy 0,5') + '</th></tr>' + wiersz('accuracy', 'acc') + wiersz('precision', 'prec') + wiersz(_T('recall (czułość)'), 'rec') + wiersz(_T('specyficzność'), 'spec') + wiersz('F1', 'f1');
    let co;
    if (Math.abs(t - 0.5) < 1e-9) co = _T('Domyślny próg <code>predict()</code>: 1 przeoczenie (FN) i 1 fałszywy alarm (FP).');
    else if (FN === 0) co = _F('Próg {0}: model nie przeoczył <b>żadnego</b> złośliwego (recall 1,000), ale kosztem <b>{1}</b> fałszywych alarmów — tylu zdrowych pójdzie na dodatkowe badanie.', f(t, 2), FP);
    else if (t < 0.5) co = _F('Niższy próg = więcej alarmów: fałszywych alarmów {0} (przy 0,5 był 1), przeoczeń {1}. Tu obniżenie do {2} nie uratowało ostatniego złośliwego — spróbuj jeszcze niżej.', FP, FN, f(t, 2));
    else co = _F(FP === 0 ? 'Wyższy próg = model woła „złośliwy” tylko, gdy jest bardzo pewny: każdy alarm jest trafny (precision 1,000), ale przeocza <b>{0} z 53</b> złośliwych.' : 'Wyższy próg = model woła „złośliwy” tylko, gdy jest bardzo pewny: mniej fałszywych alarmów, ale przeocza <b>{0} z 53</b> złośliwych.', FN);
    r.querySelector('#mlp-pg-co').innerHTML = co + ' ' + _T('W medycynie zwykle wybiera się próg <b>niżej</b> niż 0,5 — przeoczenie kosztuje więcej niż dodatkowe badanie.');
    // kropki na krzywych
    const K = D.metryki.krzywe, tk = [0, 0.25, 0.5, 0.75, 1];
    r.querySelector('#mlp-roc').innerHTML = svgWykres({ w: 340, h: 260, x: [0, 1], y: [0, 1], ticksX: tk, ticksY: tk, dy: 2, fx: v => f(v, 2), osX: _T('fałszywe alarmy wśród łagodnych (FP/90)'), osY: 'recall (TP/53)', przekatna: true,
      serie: [{ pts: K.roc.dt, kolor: LK.czerwony, kropki: true }, { pts: K.roc.lr, kolor: LK.niebieski }], kropka: [FP / 90, TP / 53] });
    r.querySelector('#mlp-pr').innerHTML = svgWykres({ w: 340, h: 260, x: [0, 1], y: [0, 1], ticksX: tk, ticksY: tk, dy: 2, fx: v => f(v, 2), osX: 'recall', osY: 'precision', pozioma: 0.371,
      serie: [{ pts: K.pr.dt, kolor: LK.czerwony, kropki: true }, { pts: K.pr.lr, kolor: LK.niebieski }], kropka: TP + FP ? [TP / 53, TP / (TP + FP)] : null });
  }
  function rysujWiele(r) {
    const m = D.metryki.wiele.modele[S.wiele];
    r.querySelector('#mlp-wiele').innerHTML = '<table class="mlp-tab"><tr><th>' + _T('klasa') + '</th><th>' + _T('ile w teście') + '</th><th>' + _T('F1 tej klasy') + '</th></tr>' + m.klasy.map(k => '<tr><td>' + esc(k[0]) + '</td><td>' + k[1] + '</td><td>' + esc(k[2]) + '</td></tr>').join('')
      + '<tr><td><b>average="macro"</b></td><td>' + _T('każda klasa ×1') + '</td><td><b>' + esc(m.macro) + '</b></td></tr><tr><td><b>average="weighted"</b></td><td>' + _T('klasa × jej liczność') + '</td><td><b>' + esc(m.weighted) + '</b></td></tr><tr><td>accuracy</td><td>' + _T('wszystkie 45') + '</td><td>' + esc(m.acc) + '</td></tr></table><p class="mlp-mt">' + m.co + '</p>';
  }
  function rysujBlad(r) {
    const Rg = D.metryki.regresja.maly, x = +r.querySelector('#mlp-bl').value; S.blad = x;
    const e = Rg.bledy.concat([x]), n = e.length, mae = e.reduce((s, v) => s + Math.abs(v), 0) / n, rmse = Math.sqrt(e.reduce((s, v) => s + v * v, 0) / n);
    r.querySelector('#mlp-bl-v').textContent = x;
    r.querySelector('#mlp-bl-tab').innerHTML = '<table class="mlp-tab"><tr><th>' + _T('błąd') + '</th>' + e.map((v, i) => '<td' + (i === n - 1 ? ' class="mlp-zm"' : '') + '>' + v + '</td>').join('') + '</tr><tr><th>' + _T('|błąd|') + '</th>' + e.map((v, i) => '<td' + (i === n - 1 ? ' class="mlp-zm"' : '') + '>' + Math.abs(v) + '</td>').join('') + '</tr><tr><th>' + _T('błąd²') + '</th>' + e.map((v, i) => '<td' + (i === n - 1 ? ' class="mlp-zm"' : '') + '>' + v * v + '</td>').join('') + '</tr></table>'
      + '<div class="mlp-dwie"><div><span>MAE</span><b>' + f(mae, 2) + '</b><small>' + _T('średnia z |błąd|') + '</small></div><div><span>RMSE</span><b>' + f(rmse, 2) + '</b><small>' + _T('√ średniej z błąd²') + '</small></div></div>'
      + '<div class="mlp-ok">' + (x <= 3 ? _T('Błędy podobnej wielkości → MAE i RMSE prawie równe.') : _F('Jeden duży błąd ({0}): RMSE jest już {1}× większe od MAE. Gdy w raporcie RMSE ≫ MAE — szukaj pojedynczych dużych pomyłek.', x, f(rmse / mae, 1))) + '</div>';
  }
  function rysujGrupy(r) {
    const T = D.metryki.grupy.tabela, i = +r.querySelector('#mlp-gr').value; S.grupyK = i;
    const maxI = Math.max(...T.map(t => t[1])), naj = T.reduce((b, t) => t[2] > b[2] ? t : b, T[0]);
    r.querySelector('#mlp-gr-v').textContent = T[i][0];
    const sl = (v, max, txt, j) => '<div class="' + (j === i ? 'akt' : '') + '"><div class="mlp-s" style="height:' + Math.max(4, v / max * 110) + 'px"></div><b>' + txt + '</b><small>k=' + T[j][0] + '</small></div>';
    r.querySelector('#mlp-gr-in').innerHTML = T.map((t, j) => sl(t[1], maxI, t[1], j)).join('');
    r.querySelector('#mlp-gr-si').innerHTML = T.map((t, j) => sl(t[2], 0.5, f(t[2]), j)).join('');
    const [k, ine, sil] = T[i], prev = i > 0 ? T[i - 1] : null, nast = i < T.length - 1 ? T[i + 1] : null;
    let co = 'k = ' + k + ': inertia ' + ine + ', silhouette ' + f(sil) + '. ';
    if (k === naj[0]) co += _T('Najwyższa silhouette ze wszystkich k') + (prev && nast && (prev[1] - ine) > 2 * (ine - nast[1]) ? _F(', a inertia ma tu „łokieć” (spadek {0}, potem już tylko {1})', prev[1] - ine, ine - nast[1]) : '') + _F(' — oba wskaźniki mówią: {0} grupy.', k);
    else if (k < naj[0]) co += _F('Za mało grup: dodanie kolejnej zmniejsza inertię aż o {0}, a silhouette rośnie.', ine - nast[1]);
    else co += _F('Inertia spadła względem k = {0} tylko o {1} (zawsze maleje!), a silhouette jest niższa niż przy k = {2}', prev[0], prev[1] - ine, naj[0]) + (sil < 0.25 ? _T(' i poniżej 0,25 — grupy się zlewają') : '') + '. ' + _T('Więcej grup ≠ lepiej.');
    r.querySelector('#mlp-gr-co').innerHTML = co;
  }
  function rysujKrzywa(r) {
    const K = D.metryki.stabilnosc.krzywa, m = K.modele[S.krzywa], zx = K.rozmiary;
    r.querySelector('#mlp-lc').innerHTML = svgWykres({ w: 420, h: 250, x: [0, 360], y: [0.8, 1.0], ticksX: zx, ticksY: [0.8, 0.85, 0.9, 0.95, 1.0], dy: 2, fx: v => String(v), osX: _T('ile przypadków w nauce'), osY: _T('wynik (accuracy)'),
      serie: [{ pts: zx.map((x, i) => [x, m.tr[i]]), kolor: LK.niebieski, kropki: true }, { pts: zx.map((x, i) => [x, m.wal[i]]), kolor: LK.zielony, kropki: true }] });
    r.querySelector('#mlp-lc-co').innerHTML = m.co + '<br><span class="mlp-leg">' + _T('trening:') + ' ' + m.tr.map(v => f(v)).join(' · ') + '<br>' + _T('walidacja:') + ' ' + m.wal.map(v => f(v)).join(' · ') + '</span>';
  }

  function wPulapki() {
    const P = D.pulapki;
    return naglowek(P.tytul, P.pod) + '<div class="mlp-panel"><ol class="mlp-ol">' + P.lista.map(x => '<li>' + ch(x) + '</li>').join('') + '</ol></div>';
  }
  // 🗄 Mapa szuflad sklearn (partia 3B) — też w Laboratorium → Warsztat ML (szufladyHtml(uzyte): podświetla moduły z kodu)
  function szufladyHtml(uzyte) {
    const Z = D.szuflady; if (!Z) return '';
    const uz = uzyte instanceof Set ? uzyte : new Set(uzyte || []);
    return '<div class="mlp mlp-szuf"><div class="mlp-szuf-siatka">' + Z.lista.map(x => '<div class="mlp-szuflada' + (uz.has('sklearn.' + x.m) ? ' uzyta' : '') + '"><div class="mlp-szuf-h"><code>sklearn.' + esc(x.m) + '</code>'
      + x.krok.map(n => chip('w:mapa/' + n, n + ' · ' + D.mapa.kroki[n - 1].n)).join('') + (uz.has('sklearn.' + x.m) ? '<span class="mlp-badge">' + _T('w Twoim kodzie') + '</span>' : '') + '</div>'
      + '<div class="mlp-szuf-co">' + esc(x.co) + '</div><div class="mlp-szuf-f">' + x.f.map(fn => fn[1] ? chip(fn[1], fn[0]) : '<span class="mlp-chip mlp-wyl" title="' + _T('osobne hasło dojdzie wkrótce') + '">' + esc(fn[0]) + '</span>').join('') + '</div>'
      + '<pre class="mlp-pre mlp-imp">' + esc(x.imp) + '</pre></div>').join('') + '</div><div class="mlp-leg">' + esc(Z.leg) + '</div></div>';
  }
  function wSzuflady() { const Z = D.szuflady; return naglowek(Z.tytul, ch(Z.pod)) + '<div class="mlp-panel">' + szufladyHtml() + '</div>'; }
  function wSciezka() {
    const L = D.sciezka;
    return naglowek(L.tytul, L.pod) + '<nav class="mlp-spis">' + L.etapy.map((e, i) => '<a href="#ml/sciezka/' + (i + 1) + '">' + (i + 1) + ' · ' + esc(e.n) + '</a>').join('') + '</nav>'
      + '<div class="mlp-etapy">' + L.etapy.map((e, i) => '<div class="mlp-panel mlp-etap' + (i === S.etap ? ' akt' : '') + '" id="mlp-etap-' + (i + 1) + '"><div class="mlp-etap-h"><span class="mlp-nr">' + (i + 1) + '</span><div><h2 class="mlp-h2">' + esc(e.n) + '</h2><div class="mlp-leg">' + esc(e.t) + '</div></div></div>'
        + '<p>' + e.o + '</p><div class="mlp-etap-siatka"><div><div class="mlp-etyk">' + _T('KROKI MAPY') + '</div>' + e.kroki.map(n => chip('w:mapa/' + n, n + ' · ' + D.mapa.kroki[n - 1].n)).join('')
        + '</div><div><div class="mlp-etyk">' + _T('KARTY MODELI') + '</div>' + (e.karty.length ? e.karty.map(id => { const k = karta(id); return k && k.gotowa ? chip('w:karta/' + id, k.nazwa) : '<span class="mlp-chip mlp-wyl">' + esc(k ? k.nazwa : id) + ' · ' + _T('wkrótce') + '</span>'; }).join('') : '<span class="mlp-leg">— ' + _T('(bez osobnej karty)') + '</span>')
        + '</div><div class="mlp-etap-hasla"><div class="mlp-etyk">' + _T('KLUCZOWE HASŁA') + '</div>' + ch(e.hasla) + '</div></div>'
        + (i < L.etapy.length - 1 ? '<div class="mlp-leg mlp-odst2">' + _T('dalej:') + ' ' + chip('w:sciezka/' + (i + 2), (i + 2) + ' · ' + L.etapy[i + 1].n) + '</div>' : '') + '</div>').join('') + '</div>';
  }

  // ---------- interakcje ----------
  function podepnij(r) {
    const k = S.widok === 'karta' ? karta(S.arg) : null;
    if (k && k.suwak.typ === 'prosta-szum') { ['#mlp-rl-sz', '#mlp-rl-n'].forEach(s => r.querySelector(s).addEventListener('input', () => rysujProsta(r))); rysujProsta(r); }
    if (k && k.suwak.typ === 'trening-test') { r.querySelector('#mlp-tt').addEventListener('input', () => rysujTT(r, k.suwak)); rysujTT(r, k.suwak); }
    if (k && k.suwak.typ === 'siatka') {
      r.querySelectorAll('.mlp-sg-r').forEach(z => z.addEventListener('input', () => { S.sg[+z.dataset.mlpPi] = +z.value; rysujSG(r, k.suwak); }));
      rysujSG(r, k.suwak);
    }
    if (S.widok === 'metryki') {
      r.querySelector('#mlp-pg').addEventListener('input', () => rysujProg(r)); rysujProg(r);
      r.querySelector('#mlp-bl').addEventListener('input', () => rysujBlad(r)); rysujBlad(r);
      r.querySelector('#mlp-gr').addEventListener('input', () => rysujGrupy(r)); rysujGrupy(r);
      rysujWiele(r); rysujKrzywa(r);
    }
  }
  document.addEventListener('click', e => {
    const t = e.target.closest ? e.target : null; if (!t) return;
    const lab = t.closest('[data-mlp-lab]');
    if (lab) { e.preventDefault(); if (typeof window.otworzLaboratorium === 'function') window.otworzLaboratorium(lab.dataset.mlpLab, lab.dataset.mlpArg || undefined); return; }
    const r = document.getElementById('mlp-root'); if (!r || !widoczny || !r.contains(t)) return;
    let b;
    if ((b = t.closest('[data-mlp-mapa]'))) { S.mapa = +b.dataset.mlpMapa; adres('ml/mapa/' + (S.mapa + 1)); rysuj(); return; }
    if ((b = t.closest('[data-mlp-projekt]'))) { S.projekt = +b.dataset.mlpProjekt; adres('ml/projekt/' + (S.projekt + 1)); rysuj(); return; }
    if ((b = t.closest('[data-mlp-pr]'))) { S.projekt = Math.max(0, Math.min(D.projekt.kroki.length - 1, S.projekt + +b.dataset.mlpPr)); adres('ml/projekt/' + (S.projekt + 1)); rysuj(); return; }
    if ((b = t.closest('[data-mlp-pilot]'))) { S.pilot = +b.dataset.mlpPilot; rysuj(); return; }
    if ((b = t.closest('[data-mlp-sc]'))) { S.sciaga.push(b.dataset.mlpSc); rysuj(); return; }
    if ((b = t.closest('[data-mlp-sc-cof]'))) { S.sciaga = S.sciaga.slice(0, +b.dataset.mlpScCof + 1); rysuj(); return; }
    if ((b = t.closest('[data-mlp-sc-reset]'))) { S.sciaga = ['start']; rysuj(); return; }
    if ((b = t.closest('[data-mlp-sek]'))) { const el = document.getElementById(b.dataset.mlpSek); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if ((b = t.closest('[data-mlp-wiele]'))) { S.wiele = +b.dataset.mlpWiele; r.querySelectorAll('[data-mlp-wiele]').forEach(x => x.classList.toggle('akt', x === b)); rysujWiele(r); return; }
    if ((b = t.closest('[data-mlp-sg]')) || (b = t.closest('[data-mlp-sgm]'))) {
      const k = S.widok === 'karta' ? karta(S.arg) : null; if (!k || k.suwak.typ !== 'siatka') return;
      if (b.dataset.mlpSgm) S.sg = b.dataset.mlpSgm.split('.').map(Number); else S.sg[+b.dataset.mlpSg] = +b.dataset.mlpSgi;
      rysujSG(r, k.suwak); return;
    }
    if ((b = t.closest('[data-mlp-krz]'))) { S.krzywa = +b.dataset.mlpKrz; r.querySelectorAll('[data-mlp-krz]').forEach(x => x.classList.toggle('akt', x === b)); rysujKrzywa(r); return; }
  });

  // ---------- routing ----------
  const jestMl = h => /^#?ml\//.test(h || '');
  window.addEventListener('hashchange', () => {
    const h = window.location.hash;
    if (jestMl(h)) { pokaz(h); return; }
    if (!widoczny) return;
    ukryj();
    // zwykła kotwica Kompendium (np. klik w spisie) — cel był zasłonięty, więc przewiń jeszcze raz
    const id = dekodujHash(h.replace('#', ''));
    const el = id && document.getElementById(id);
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
    if (window.aktualizujAktywny) requestAnimationFrame(window.aktualizujAktywny);
  });
  // nawigacja z wyszukiwarki / „Otwórz w dziale” — najpierw zdejmij przewodnik
  if (typeof window.nawigujDoKomorki === 'function') {
    const oryg = window.nawigujDoKomorki;
    window.nawigujDoKomorki = function (id, tab) {
      if (widoczny) { ukryj(); try { history.pushState(null, '', '#' + (tab || 'kompendium')); } catch (_) { } }
      return oryg.apply(this, arguments);
    };
  }
  // scrollspy panelu lewego: gdy przewodnik jest widoczny, aktywna jest jego pozycja
  if (typeof window.aktualizujAktywny === 'function') {
    const orygA = window.aktualizujAktywny;
    window.aktualizujAktywny = function () { if (widoczny) { zaznaczToc(false); return; } return orygA.apply(this, arguments); };
  }

  window.MLPrzewodnik = { wezlyToc, pokaz, ukryj, widoczny: () => widoczny, chipy: ch, szufladyHtml };

  // Start: app.js zbudował już spis (bez przewodnika) i ewentualnie przełączył zakładkę ze startowego hasha.
  if (typeof activeTab !== 'undefined' && activeTab === 'kompendium' && typeof renderToc === 'function') renderToc();
  if (jestMl(window.location.hash)) pokaz(window.location.hash);
})();
