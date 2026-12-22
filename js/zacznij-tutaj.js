// „Zacznij tutaj” (M8, 12.12.2026): ekran startowy dla nowych osób — zakładka „start” (app.js), adres #start.
// Na górze 2 zdania „czym jest kompendium” (zastępują okno „ℹ O kompendium”; „O projekcie” — Marcin 12.12: niepotrzebne), potem 3 drogi
// (zrozumieć / znaleźć / poćwiczyć) i mapa „Od pytania do decyzji — 9 kroków” z odsyłaczami do haseł i zadań z puli.
// Linki do haseł: .analiza-xlink (otwiera hasło w nakładce, js/filtr-analizy.js) albo #h/<id>.
// Linki do zadań: #zadania/<temat>[/<poziom>] → window.otworzZadaniaZPuli (js/pracownia.js).
// 20.12 (pkt 7 listy do wydania): droga „Dopiero zaczynam”, krok 6 → 🃏 Karty modeli, krok 9 → przewodnik „Od modelu do użytkownika”,
// sekcja „Gdy chcesz więcej” (Żywe wzory, Git, obrazy, teksty, RL), w lewym panelu DALEJ: Warsztat i Klockarnia.
// Linki do przewodników / narzędzi: W(href, txt) — zwykły adres (#h/<przewodnik>, #ml/karty, #laboratorium/<narzędzie>).
(function () {
  const H = (id, txt) => '<a class="analiza-xlink" data-id="' + id + '">' + txt + '</a>';
  const W = (href, txt) => '<a class="zt-zad" href="' + href + '">' + txt + '</a>';
  const Z = (temat, txt, poziom) => '<a class="zt-zad" href="#zadania/' + temat + (poziom ? '/' + poziom : '') + '">' + txt + '</a>';

  // 9 kroków — pytania i narzędzia jak w haśle „Od pytania do decyzji” (mapa-kroki), skrócone.
  const ETAPY = [
    { nazwa: 'Zrozum', kroki: [
      { n: 1, t: 'Pytanie', id: 'mapa-k1', q: 'Kto skorzysta z wyniku? Po czym poznam sukces?',
        hasla: [H('pojecie-metryka', 'metryka sukcesu')], zad: [] },
      { n: 2, t: 'Dane', id: 'mapa-k2', q: 'Co oznacza jeden wiersz? Ile ich jest? Jakie typy kolumn?',
        hasla: [H('metoda-wczytywanie-plikow-csv-z-optymalizacja-1', '<code>read_csv</code>'), H('metoda-eksploracja-struktury-danych-4', '<code>info</code>')],
        zad: [Z('pandas1', 'pandas: wczytanie', 'easy')] },
      { n: 3, t: 'Czyszczenie', id: 'mapa-k3', q: 'Gdzie są braki i powtórki? Ile wierszy stracę?',
        hasla: [H('metoda-audyt-jakosci-danych-1', '<code>isna</code>'), H('metoda-obsluga-brakow-danych-2', '<code>fillna</code>'), H('metoda-audyt-jakosci-danych-2', '<code>duplicated</code>')],
        zad: [Z('pandas1', 'pandas: czyszczenie', 'medium')] }
    ] },
    { nazwa: 'Przygotuj i zbadaj', kroki: [
      { n: 4, t: 'Eksploracja', id: 'mapa-k4', q: 'Jak rozkładają się liczby? Czym różnią się grupy?',
        hasla: [H('metoda-podstawowe-statystyki-i-opisy-1', '<code>describe</code>'), H('metoda-grupowanie-wielopoziomowe-groupby-1', '<code>groupby</code>'), H('lex-viz-dobor', 'który wykres')],
        zad: [Z('pandas2', 'grupowanie'), Z('statystyka', 'statystyka')] },
      { n: 5, t: 'Cechy', id: 'mapa-k5', q: 'Czego brakuje w surowych kolumnach? Jak tekst zamienić na liczby?',
        hasla: [H('metoda-tworzenie-nowych-cech-feature-engineering-1', 'nowa kolumna'), H('metoda-ml-onehot', '<code>OneHotEncoder</code>')],
        zad: [Z('ml-przygotowanie', 'przygotowanie danych do ML')] },
      { n: 6, t: 'Model', id: 'mapa-k6', q: 'Z czym porównam wynik? Czy prosty model nie wystarczy?',
        hasla: [H('lex-ml-workflow', 'podział → fit → predict'), H('metoda-sklearn-narzedzia-leksykon-13', '<code>DummyRegressor</code>')],
        dalej: [W('#ml/karty', 'Karty modeli — który model wybrać')],
        zad: [Z('ml-regresja', 'regresja'), Z('ml-klasyfikacja', 'klasyfikacja')] }
    ] },
    { nazwa: 'Sprawdź i przekaż', kroki: [
      { n: 7, t: 'Ocena', id: 'mapa-k7', q: 'Czy model bije punkt odniesienia na nowych danych?',
        hasla: [H('lex-ml-k-metryki-reg', 'metryki regresji'), H('lex-ml-k-metryki-klas', 'metryki klasyfikacji')],
        zad: [Z('ml-walidacja', 'walidacja')] },
      { n: 8, t: 'Komunikacja', id: 'mapa-k8', q: 'Czy wniosek mieści się w jednym zdaniu i jednym wykresie?',
        hasla: [H('lex-viz-opis', 'tytuł, osie, legenda')],
        zad: [Z('wizualizacja', 'wykresy')] },
      { n: 9, t: 'Wdrożenie', id: 'mapa-k9', q: 'Co się stanie za pół roku, gdy dane się zmienią?',
        hasla: [H('pojecie-drift', 'drift'), H('pojecie-monitoring-api', 'monitoring')],
        dalej: [W('#h/od-pw-droga', 'Od modelu do użytkownika')], zad: [] }
    ] }
  ];

  // „Gdy chcesz więcej” (20.12): tematy po podstawach — każdy kafel = 1 zdanie + linki.
  const WIECEJ = [
    { ik: '🧪', t: 'Żywe wzory', p: 'Wzór, który widzisz: przesuwasz dane i patrzysz, jak zmienia się wynik.',
      l: [W('#laboratorium/zywe', 'Otwórz Żywe wzory')] },
    { ik: '🌿', t: 'Git krok po kroku', p: 'Zapisuj kolejne wersje projektu i wysyłaj je na GitHuba.',
      l: [W('#h/git-pw-po-co', 'Przewodnik Git')] },
    { ik: '🚀', t: 'Od modelu do użytkownika', p: 'Zapis modelu, API, Docker, chmura i pilnowanie modelu po wdrożeniu.',
      l: [W('#h/od-pw-droga', 'Przewodnik'), H('pojecie-drift', 'drift')] },
    { ik: '🖼️', t: 'Obrazy', p: 'Gotowe modele, które znajdują obiekty na zdjęciu i wycinają je co do piksela.',
      l: [H('metoda-ml-yolo', 'YOLO'), H('metoda-ml-sam', 'SAM'), H('pojecie-segmentacja', 'segmentacja')] },
    { ik: '📝', t: 'Teksty i sekwencje', p: 'Słowa jako liczby i sieci, które pamiętają, co było wcześniej.',
      l: [H('metoda-ml-embedding', 'Embedding'), H('metoda-ml-lstm', 'LSTM'), H('pojecie-rnn', 'RNN')] },
    { ik: '🎮', t: 'Uczenie ze wzmocnieniem', p: 'Agent uczy się z nagród: próbuje, myli się i z czasem wybiera lepiej.',
      l: [H('slownik-konwencje-rl', 'agent i nagroda'), H('metoda-ml-rl-q-learning', 'Q-learning')] }
  ];

  function krokHtml(k) {
    return '<div class="zt-krok">'
      + '<a class="zt-krok-h" href="#h/' + k.id + '"><span class="zt-nr">' + k.n + '</span>' + k.t + '</a>'
      + '<p class="zt-q">' + k.q + '</p>'
      + (k.hasla.length ? '<p class="zt-l"><span>📖</span> ' + k.hasla.join(', ') + '</p>' : '')
      + (k.dalej ? '<p class="zt-l"><span>🧭</span> ' + k.dalej.join(', ') + '</p>' : '')
      + (k.zad.length ? '<p class="zt-l"><span>✍️</span> ' + k.zad.join(', ') + '</p>' : '')
      + '</div>';
  }

  const TRESC = ''
    + '<section class="zt-gora" id="zt-czym">'
    +   '<h1>Zacznij tutaj</h1>'
    +   '<p class="zt-lead"><b>Kompendium</b> to strona do nauki Pythona, analizy danych i uczenia maszynowego. '
    +   'Większość przykładów uruchomisz od razu tutaj, w przeglądarce: przesuwasz suwak i widzisz, co zmienia się w kodzie i w wyniku. '
    +   'Przykłady z sieci neuronowych mają gotowe wyniki i kod do uruchomienia u siebie lub w Colab.</p>'
    + '</section>'

    + '<section class="zt-sekcja" id="zt-drogi">'
    +   '<h2>Czego szukasz?</h2>'
    +   '<div class="zt-drogi">'
    +     '<div class="zt-droga"><div class="zt-ikona">🌱</div><h3>Dopiero zaczynam</h3>'
    // 22.12 runda 8: pierwszy krok bez instalowania — zmienna, lista, print
    +       '<p>Zacznij tutaj, w przeglądarce, bez instalowania:</p>'
    +       '<p class="zt-l"><span>1.</span> ' + H('pojecie-zmienna', 'zmienna') + ' ' + H('metoda-funkcje-wbudowane-podstawowe-1', '<code>print()</code>') + ' ' + H('pojecie-lista', 'lista') + '</p>'
    +       '<p class="zt-l"><span>2.</span> ' + Z('py-podstawy', 'pierwsze łatwe zadanie', 'easy') + '</p>'
    +       '<p>Potem złóż funkcję z klocków, a na koniec zainstaluj Pythona i Jupytera u siebie.</p>'
    // 21.12 runda 3 (telefon, A6): instalacja na Windows na telefonie nic nie da — przykłady i tak działają w przeglądarce; runda 4: nad przyciskami
    // 21.12 (ocena zewn.): zdanie prawdziwe tylko na stronie w internecie — z pobranego folderu (localhost / plik) telefon kompendium nie otworzy
    +       (/^(localhost|127\.0\.0\.1|\[::1\]|)$/.test(location.hostname) ? '' : '<p class="zt-tel">📱 Na telefonie? Nic nie instaluj — przykłady i zadania w kompendium działają w przeglądarce. Instalacja przyda się dopiero na komputerze.</p>')
    +       '<div class="zt-btny"><a class="zt-btn" href="#laboratorium/klockarnia">🧱 Klockarnia →</a>'
    +       '<a class="zt-btn zt-btn2" href="#h/sr-pw-gdzie">Środowisko pracy krok po kroku →</a></div></div>'
    +     '<div class="zt-droga"><div class="zt-ikona">🧭</div><h3>Chcę zrozumieć, jak wygląda praca z danymi</h3>'
    +       '<p>Przejdź 9 kroków poniżej — od pytania do decyzji. Każdy krok prowadzi do haseł i zadań.</p>'
    +       '<a class="zt-btn" href="#h/mapa-przyklad">Zobacz 9 kroków na przykładzie →</a></div>'
    +     '<div class="zt-droga"><div class="zt-ikona">🔍</div><h3>Szukam konkretnej funkcji albo błędu</h3>'
    +       '<p>Wpisz własnymi słowami, np. „usuń puste wiersze” albo treść błędu. Funkcje z przykładami są w Leksykonie.</p>'
    +       '<button type="button" class="zt-btn" data-zt="szukaj">' + (window.matchMedia && matchMedia('(pointer: coarse)').matches ? 'Szukaj →' : 'Szukaj (klawisz /) →') + '</button></div>'
    +     '<div class="zt-droga"><div class="zt-ikona">✍️</div><h3>Chcę poćwiczyć</h3>'
    +       '<p>Zadania z gotową odpowiedzią i przyciskiem „Sprawdź wynik”. Zacznij od łatwych, potem dłuższe zadania.</p>'
    +       '<a class="zt-btn" href="#zadania/py-podstawy/easy">Łatwe zadanie z Pythona →</a></div>'
    +   '</div>'
    + '</section>'

    + '<section class="zt-sekcja" id="zt-kroki">'
    +   '<h2>Od pytania do decyzji — 9 kroków</h2>'
    +   '<p class="zt-pod">Analiza danych to nie tylko model. Najwięcej pracy jest przed nim: dobre pytanie i czyste dane. '
    +   'Kliknij nazwę kroku, żeby przeczytać opis. 📖 = hasła, ✍️ = zadania do ćwiczeń.</p>'
    +   '<div class="zt-etapy">'
    +     ETAPY.map(e => '<div class="zt-etap"><div class="zt-etap-h">' + e.nazwa + '</div>' + e.kroki.map(krokHtml).join('') + '</div>').join('')
    +   '</div>'
    +   '<div class="zt-calosc"><b>Wszystkie kroki w jednym zadaniu:</b> '
    +     Z('dluzsze', 'Dłuższe zadania', 'easy') + ' — brudne dane → czyszczenie → liczenie → wniosek dla szefa (11 zadań, 3 poziomy).</div>'
    + '</section>'
    + '<section class="zt-sekcja" id="zt-wiecej">'
    +   '<h2>Gdy chcesz więcej</h2>'
    +   '<p class="zt-pod">Tematy na później, gdy podstawy masz już za sobą.</p>'
    +   '<div class="zt-wiecej">'
    +     WIECEJ.map(w => '<div class="zt-wiecej-poz"><div class="zt-ikona">' + w.ik + '</div><div><h3>' + w.t + '</h3><p>' + w.p + '</p>'
            + '<p class="zt-l">' + w.l.join(' ') + '</p></div></div>').join('')
    +   '</div>'
    + '</section>'
    + '<section class="zt-sekcja" id="zt-opinia">'
    +   '<div class="zt-opinia"><div class="zt-ikona">💬</div><div>'
    +     '<h3>Co myślisz o kompendium?</h3>'
    +     '<p>Napisz w dwóch zdaniach, co pomaga, a co przeszkadza albo czego brakuje. Każda opinia pomaga poprawić stronę. '
    +     'Przed wysłaniem zobaczysz dokładnie, co trafi dalej; nic nie wysyła się samo.</p>'
    +     '<button type="button" class="zt-btn" data-zt="opinia">💬 Napisz opinię →</button>'
    +   '</div></div>'
    + '</section>'
    // 21.12 runda 4 (nauczyciel): autor, licencja i wersje bibliotek widoczne na stronie
    + '<section class="zt-sekcja" id="zt-o">'
    +   '<div class="zt-opinia zt-o"><div class="zt-ikona">ℹ️</div><div>'
    +     '<h3>O kompendium</h3>'
    +     '<p><b>Autor:</b> Marcin Bętkowski (GitHub: Nicram1980).</p>'
    +     '<p><b>Licencja:</b> <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/' + ((window.JEZYK && window.JEZYK.en) ? 'deed.en' : 'deed.pl') + '" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a></p>'
    +     '<p>Za darmo do nauki własnej, w szkołach i na zajęciach bezpłatnych dla uczestników. Płatne kursy i szkolenia wymagają osobnej licencji. Pełny tekst i kontakt: '
    +     '<a href="' + KOMPENDIUM.plik('LICENSE') + '" target="_blank" rel="noopener">plik LICENSE</a></p>'
    +     ((window.JEZYK && window.JEZYK.en) ? '<p><b>Data:</b> sources and licences of the datasets are in ' : '<p><b>Dane:</b> źródła i licencje zbiorów są w pliku ')
    +     '<a href="' + KOMPENDIUM.plik('ZBIORY-DANYCH.md') + '" target="_blank" rel="noopener">ZBIORY-DANYCH.md</a></p>'
    // 21.12 (ocena zewn.): wersje bibliotek zwinięte — dla początkującego to szum
    +     '<details class="zt-wersje"><summary>Wersje bibliotek</summary>'
    +     '<p><b>Wersje bibliotek:</b> kod na stronie liczy Python 3.12 w przeglądarce (Pyodide 0.26.4: pandas 2.2, NumPy 1.26, SciPy 1.12, matplotlib 3.5, scikit-learn 1.4.2).</p>'
    +     '<p>Przykłady LogisticRegression używają nowego zapisu <code>alpha</code> (scikit-learn 1.10); strona sama tłumaczy go dla wersji 1.4.2. U siebie, w starszym scikit-learn, zamiast <code>alpha=a</code> wpisz <code>C=1/a</code></p></details>'
    +   '</div></div>'
    + '</section>';

  window.renderZacznijTutaj = function () {
    const cont = document.getElementById('cells-start');
    if (!cont) return;
    cont.innerHTML = TRESC;
    cont.querySelectorAll('[data-zt="szukaj"]').forEach(b => b.addEventListener('click', () => {
      const inp = document.getElementById('ps-input'); if (inp) inp.focus();
    }));
    cont.querySelectorAll('[data-zt="opinia"]').forEach(b => b.addEventListener('click', () => {
      if (window.OpiniaKompendium) OpiniaKompendium.otworz();
    }));
  };

  window.renderZacznijTutajLewy = function (tocList) {
    tocList.innerHTML = '<div class="zt-lewy"><div class="zt-lewy-h">ZACZNIJ TUTAJ</div>'
      + [['zt-czym', 'Czym jest kompendium'], ['zt-drogi', 'Czego szukasz?'], ['zt-kroki', '9 kroków: od pytania do decyzji'], ['zt-wiecej', 'Gdy chcesz więcej'], ['zt-opinia', '💬 Twoja opinia']]
        .map(p => '<button type="button" class="zt-lewy-poz" data-cel="' + p[0] + '">' + p[1] + '</button>').join('')
      + '<div class="zt-lewy-h zt-lewy-h2">DALEJ</div>'
      + '<button type="button" class="zt-lewy-poz" data-tab="kompendium">Kompendium — pojęcia</button>'
      + '<button type="button" class="zt-lewy-poz" data-tab="leksykon">Leksykon — funkcje i modele</button>'
      + '<button type="button" class="zt-lewy-poz" data-tab="pracownia">Pracownia — zadania</button>'
      + '<button type="button" class="zt-lewy-poz" data-tab="laboratorium">Laboratorium — wzory i wykresy</button>'
      + '<button type="button" class="zt-lewy-poz" data-href="#h/sr-pw-gdzie">🛠 Warsztat — środowisko, Git, wdrożenie</button>'
      + '<button type="button" class="zt-lewy-poz" data-href="#laboratorium/klockarnia">🧱 Klockarnia — def i class z klocków</button>'
      + '</div>';
    tocList.querySelectorAll('.zt-lewy-poz').forEach(b => b.addEventListener('click', () => {
      if (b.dataset.tab) { switchTab(b.dataset.tab); return; }
      if (b.dataset.href) { location.hash = b.dataset.href; return; }
      const el = document.getElementById(b.dataset.cel);
      if (el) window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - 104, behavior: 'smooth' });
    }));
  };

  // app.js mógł przełączyć na „start”, zanim ten plik się wczytał — dorenderuj.
  if (typeof activeTab !== 'undefined' && activeTab === 'start') {
    window.renderZacznijTutaj();
    if (typeof _tabWyrenderowany !== 'undefined') _tabWyrenderowany.start = true;
    const tl = document.getElementById('toc-list'); if (tl) window.renderZacznijTutajLewy(tl);
  }
})();
