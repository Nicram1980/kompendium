// DZIAŁ „Pracownia" (robocza nazwa) — JEDEN dział, wiele funkcji wybieranych w lewym
// panelu, wynik składany w środkowym. Wzorzec: pole u góry → wynik w centrum.
//   • Szukaj        — składa pełne komórki Kompendium (koncept + metody), metody ZWINIĘTE.
//   • Generuj zadanie / Pomóż z kodem — wymagają lokalnego silnika (bridge, Etapy 4-5) → placeholder.
// Reużywa mechanizmu przekrojów: renderujKomorke(c, 'pr-'+id) → edytor z placeholdera,
// przyciski Uruchom działają na delegacji (python-runtime.js). Additive: nie rusza treści działów.
(function () {
  // EN (runda 10): napisy, których nie złapie tłumaczenie DOM (confirm, kod w edytorze, opcje składane) + język odpowiedzi Claude.
  // Po polsku bez zmian (T zwraca napis). Słownik: data/en/ui-pracownia.js.
  const _EN = () => !!(window.JEZYK && window.JEZYK.en);
  const _T = s => _EN() ? window.JEZYK.T(s) : s;
  // 21.12 runda 7: ▶ na szablonie z lukami — SQLite mówi „no such column: ___” / „near "___"”, a 💡 radziło sprawdzić nazwę kolumny
  // i alias; luka to nie literówka. Reguła na początku listy podpowiedzi błędów (WZORCE_BLEDOW z python-runtime.js).
  try {
    if (typeof WZORCE_BLEDOW !== 'undefined' && Array.isArray(WZORCE_BLEDOW) && !WZORCE_BLEDOW.some(r => r.luki))
      WZORCE_BLEDOW.unshift({ luki: true, bezLinii: true, wzorzec: /(?:no such (?:column|table): |near "|name ')_{2,}(?![\w])/,
        wyjasnienie: () => 'W kodzie zostały luki ___ — wpisz w nie brakujące fragmenty (nazwy kolumn, funkcje, liczby), potem ▶ Uruchom jeszcze raz.',
        en: () => 'There are still ___ gaps in the code — fill in the missing parts (column names, functions, numbers), then ▶ Run again.' });
  } catch (_) { }
  const _PO_ANG = co =>_EN() ? '\nIMPORTANT: the user reads the site in English — write ' + co + ' in simple English (ignore the "po polsku" rule above).\n' : '';
  // EN (runda 14): wbudowane zbiory strony po angielsku (data/nasze-dane.js → NASZE_DANE_EN) — Claude ma używać angielskich nazw kolumn.
  const _ZBIORY_EN = () => {
    if (!_EN()) return '';
    const Z = window.NASZE_DANE_EN;
    const lista = Z ? Object.keys(Z).map(k => Z[k].zmienna + ' (' + Object.keys(Z[k].kolumny).join(', ') + ')').join('; ')
      : 'df_flats (area, rooms, floor, district, distance_km, price_k); df_shop (date, day, customers, sales_pln, top_category); '
        + 'df_commute (person, week, weather, mode, km, time_min); df_grades (student, subject, grade, attendance_pct); '
        + 'df_weather (date, temp_min, temp_max, rain_mm, wind_kmh, humidity); df_cities (month, category, krakow, gdansk, poznan, lublin)';
    return 'Built-in sample DataFrames on this page (English version, ready to use by name): ' + lista
      + '. Use English names for variables and columns (also in your own small data); do not use the Polish versions (df_mieszkania, df_sklep…).\n';
  };
  // Porządki lewego panelu cz. 5 (19.11): grupy + jedna linijka „do czego” (jak w Laboratorium).
  // autor: true = tylko u Marcina (w wersji dla innych ukryte, window.DLA_INNYCH z data/wersja.js);
  // tylkoInni: true = tylko w wersji dla innych; wkrotceInni: true = w wersji dla innych wyszarzone (opis zamiast narzędzia).
  const FUNKCJE = [
    { grupa: 'Ucz się' },
    { id: 'szukaj',  label: '🔍 Szukaj (semantyczny)', pod: 'pytasz własnymi słowami → hasła', gotowa: true },
    { id: 'generuj', label: '✎ Generuj zadanie', pod: 'zadanie z puli albo od Claude', gotowa: true },
    { id: 'pomoc',   label: '🛠 Pomóż z kodem', pod: 'wklejasz kod → Claude wyjaśnia i poprawia', gotowa: true, lokalna: true, claude: true },
    { id: 'kreator', label: '📊 Kreator wykresu → 🔬 Laboratorium', pod: 'skrót do Laboratorium', gotowa: true, autor: true },   // 16.10: skrót — Kreator mieszka w Laboratorium
    { grupa: 'Twoja nauka' },
    { id: 'nauka', label: '📊 Twoja nauka', pod: 'jakie dane zbiera strona i po co', gotowa: true, tylkoInni: true },
    { id: 'historia', label: '📊 Historia nauki', pod: 'co ćwiczysz i przeglądasz', gotowa: true, autor: true },
    { id: 'powtorki', label: '🔁 Powtórki (ML#2)', pod: 'co najłatwiej teraz zapomnisz', gotowa: true, autor: true },
    { id: 'raport', label: '📤 Raport i moje dane', pod: 'raport do przekazania', gotowa: true, autor: true },
    { grupa: 'Rozbudowa kompendium' },
    { id: 'autoautor', label: '✍ Auto-autor', pod: 'brakujące pojęcie → nowe hasło', gotowa: true, wkrotceInni: true },
    { id: 'poczekalnia', label: '📥 Poczekalnia', pod: 'propozycje czekające na ✓', gotowa: true, autor: true },
    { id: 'audyt', label: '🩺 Audyt przykładów', pod: 'czy przykłady się uruchamiają', gotowa: true, autor: true },
    { id: 'stan', label: '📈 Stan standardu', pod: 'ile haseł w standardzie', gotowa: true, autor: true },
    { grupa: 'Ustawienia' },
    { id: 'komputer', label: '🔧 Ten komputer', pod: 'co działa i co doinstalować', gotowa: true, lokalna: true },
  ];
  const dlaInnych = () => !!window.DLA_INNYCH;
  // 21.12 runda 4: lokalna: true = potrzebuje Pythona / Claude na tym komputerze (START-Kompendium) — na stronie w internecie dla innych ukryte
  const widoczna = f => f.grupa || (dlaInnych() ? !f.autor && !(f.lokalna && !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) : !f.tylkoInni);
  const wkrotce = f => !f.gotowa || (dlaInnych() && f.wkrotceInni);
  let aktywna = dlaInnych() ? 'generuj' : 'szukaj';   // 22.12 runda 8: czytelnik wchodzi po zadania — wyszukiwarkę ma na górze każdej strony
  let timer = null;
  const _L = (pl, en) => (window.JEZYK && window.JEZYK.en) ? en : pl;   // nowe napisy PL/EN bez słownika data/en/ui-pracownia.js
  // Claude: jedna instrukcja dla wszystkich miejsc (generator, Pomóż z kodem, ocena rozwiązania, Ten komputer)
  const TAG_CLAUDE = ' <span class="pr-tag">' + _L('wymaga Claude', 'needs Claude') + '</span>';
  const claudeKroki = () => _L(
    '<ol class="pr-claude-kroki"><li>Potrzebne jest <b>własne</b> płatne konto Claude (np. plan Pro).</li>'
    + '<li>Otwórz kompendium na komputerze przez <b>START-Kompendium</b>.' + KOMPENDIUM.pobierz() + '</li>'
    + '<li>W Windows START sam zaproponuje instalację <b>Node.js</b> i <b>Claude Code</b> (Mac / Linux: kroki w pliku <b>WYMAGANIA.txt</b>).</li>'
    + '<li>W terminalu wpisz <code>claude</code>, zaloguj się swoim kontem i uruchom START-Kompendium ponownie.</li></ol>',
    '<ol class="pr-claude-kroki"><li>You need <b>your own</b> paid Claude account (e.g. the Pro plan).</li>'
    + '<li>Open the compendium on your computer through <b>START-Kompendium</b>.' + KOMPENDIUM.pobierz() + '</li>'
    + '<li>On Windows START offers to install <b>Node.js</b> and <b>Claude Code</b> (Mac / Linux: steps in <b>WYMAGANIA.txt</b>).</li>'
    + '<li>In the terminal type <code>claude</code>, sign in with your account and start START-Kompendium again.</li></ol>');
  const claudeJak = () => '<details class="pr-claude-jak"><summary>' + _L('Jak włączyć Claude?', 'How to turn Claude on?') + '</summary>' + claudeKroki() + '</details>';
  const bezClaude = () => '<span class="gen-notka">' + _L('● Claude Code niepodłączony — ta funkcja go wymaga.', '● Claude Code not connected — this feature needs it.') + '</span>' + claudeJak();
  const BRIDGE_URL = 'http://localhost:4319'; // lokalny pośrednik Claude Code (Etap 3)
  // bridge przyjmuje tylko zapytania z nagłówkiem X-Kompendium (obca strona nie może go wysłać bez zgody CORS)
  // bridge Claude Code działa tylko na tym komputerze — na stronie z internetu (GitHub Pages) nie pytamy localhost (błędy w konsoli)
  const STRONA_LOKALNA = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  if (dlaInnych() && !STRONA_LOKALNA) FUNKCJE.find(f => f.id === 'szukaj').label = _L('🔍 Szukaj', '🔍 Search');   // w internecie bez wektorów: szukanie po słowach
  const bfetch = (url, o = {}) => (!STRONA_LOKALNA && String(url).startsWith(BRIDGE_URL)) ? Promise.reject(new Error('bridge tylko lokalnie')) : fetch(url, Object.assign({}, o, { headers: Object.assign({ 'X-Kompendium': '1' }, o.headers || {}) }));
  let trybGen = 'bezai';                       // 'bezai' | 'claude'

  // Opcje rozszerzonych filtrów generatora (Etap 4).
  // Pula trybu Bez AI: window.PULA_ZADAN (data/pula-zadan/*.js) — tablica zadań
  //   {type:'exercise', id, temat, title, difficulty: easy|medium|hard, html (Dane / Po co / Zrób / Ma wyjść / 💡 Podpowiedź / 📖 link),
  //    starter, solution, podpowiedz, wynik (prawdziwy wydruk wzorca), kompendium: [id haseł], wykres: bool}.
  // window.PULA_TEMATY = [{id, nazwa}] — kolejność tematów w filtrze. Dopóki pula pusta, generator pokazuje komunikat.
  const pulaBezAI = () => (Array.isArray(window.PULA_ZADAN) ? window.PULA_ZADAN : []).filter(c => c && c.type === 'exercise' && c.solution);
  const pulaTematy = () => (Array.isArray(window.PULA_TEMATY) ? window.PULA_TEMATY : []);
  const _pokazaneBezAI = new Set();   // 21.12 runda 4: już wylosowane w tej sesji
  let _ostatnieBezAI = null;   // id ostatnio wylosowanego zadania — „Kolejne →” nie pokaże go drugi raz z rzędu
  let _wymuszoneBezAI = '';   // 17.12: id zadania z linku #zadania/<temat>/<pz-…> (karta modelu → zadanie w Pracowni)
  const GEN_TYPY = [['', 'dowolny'], ['funkcja', 'funkcja'], ['analiza', 'analiza danych'], ['wizualizacja', 'wizualizacja'], ['dluzsze', 'dłuższe: brudne dane → wniosek']];
  const GEN_NARZEDZIA = [['', 'dowolne'], ['python', 'czysty Python'], ['numpy', 'NumPy'], ['pandas', 'pandas'], ['sql', 'SQL (run_sql)'], ['wizualizacja', 'matplotlib/seaborn'], ['sklearn', 'scikit-learn']];

  // Instrukcja dla promptu Claude zależnie od narzędzia (SQL/wizualizacja mają specyfikę strony).
  function opisNarzedzia(v) {
    if (v === 'python') return 'Uzyj czystego Pythona (bez bibliotek zewnetrznych).';
    if (v === 'numpy') return 'Uzyj biblioteki NumPy.';
    if (v === 'pandas') return 'Uzyj biblioteki pandas.';
    if (v === 'sklearn') return 'Uzyj biblioteki scikit-learn.';
    if (v === 'wizualizacja') return 'Zadanie ma tworzyc wykres w matplotlib lub seaborn, zakonczony wywolaniem plt.show().';
    // Paczka E (21.12): jedna, spójna zasada SQL — gotowa baza strony (python-runtime.js: games, platforms, receipts) i run_sql;
    // „własne dane” przy SQL = DataFrame zapisany do tej samej bazy (to_sql), a nie osobne sqlite3.
    if (v === 'sql') return 'Zadanie ma używać SQL przez gotową funkcję run_sql("…") — zwraca DataFrame (NIE importuj sqlite3 i nie twórz własnego połączenia). '
      + 'Gotowe tabele w bazie strony: games (Rank, Name, Platform, Year, Genre, Publisher, NA_Sales, EU_Sales, JP_Sales, Other_Sales, Global_Sales), '
      + 'platforms (Platform, Manufacturer, Release_Year — tylko 4 platformy) i receipts (kolumny jak w shop-receipts.csv). '
      + 'pd, run_sql i polaczenie są gotowe, więc "kod_danych" przy gotowych tabelach zostaw PUSTY. '
      + 'run_sql służy TYLKO do SELECT (INSERT / UPDATE / DELETE / CREATE / DROP przez run_sql kończą się błędem) — gotowych tabel NIE zmieniaj i nie nadpisuj. '
      + 'Brudne dane przy SQL: pobierz je SELECT-em do ramki i sprzątaj w pandas albo zbuduj własną ramkę i zapisz ją przez to_sql pod NOWĄ nazwą tabeli (np. "sprzedaz_eksport"). '
      + 'Gdy potrzebujesz innych danych: w "kod_danych" zbuduj ramkę i zapisz ją do tej samej bazy: ramka.to_sql("nazwa", polaczenie, index=False, if_exists="replace"), a w "rozwiazanie" pytaj ją przez run_sql. '
      + 'Ta zasada SQL ma pierwszeństwo przed ogólnymi zasadami o danych niżej.';
    return '';
  }
  const GEN_ZBIORY = [['', 'dowolny'], ['brak', 'bez danych'], ['titanic.csv', 'Titanic'], ['game-sales.csv', 'gry (sprzedaż)'], ['shop-receipts.csv', 'paragony sklepu'], ['SeoulBikeData.csv', 'rowery Seul'], ['squirrel.csv', 'wiewiórki'], ['student-performance.csv', 'wyniki uczniów'], ['house-sales.csv', 'ceny domów'], ['diabetes-survey.csv', 'ryzyko cukrzycy'], ['songs-catalog.csv', 'utwory muzyczne'], ['flight-delays.csv', 'opóźnienia lotów'], ['movies-catalog.csv', 'filmy i seriale'], ['online-orders.csv', 'sklep internetowy'], ['energetyka.csv', 'energetyka PL'], ['penguins', 'penguins'], ['tips', 'tips'], ['diamonds', 'diamonds'], ['iris', 'iris (sklearn)'], ['wine', 'wine (sklearn)'], ['breast_cancer', 'breast cancer (sklearn)'], ['digits', 'digits (sklearn)'], ['diabetes', 'diabetes (sklearn)']];

  // Podpowiedzi (żarówka): kontekst zadania per edytor + stan ghost-textu + raz-dodany keymap.
  const zadaniaKontekst = {}; // eid -> { solution }
  const podpowiedzi = {};     // eid -> { bm, tekst }
  const keymapDodany = {};    // eid -> true

  function selectHtml(id, opcje) {
    return '<select id="' + id + '">'
      + opcje.map(o => '<option value="' + o[0] + '">' + o[1] + '</option>').join('') + '</select>';
  }
  // Instrukcja dla promptu Claude: jak dany zbiór wczytać.
  function opisZbioru(v) {
    if (!v) return '';
    if (v === 'brak') return 'Zadanie NIE korzysta z żadnego zbioru danych (czysty Python).';
    if (v.slice(-4) === '.csv') return 'Zadanie ma używać danych z pliku "' + v + '" (wczytywanego przez pd.read_csv("' + v + '")).';
    if (['penguins', 'tips', 'diamonds', 'flights'].indexOf(v) >= 0) return 'Zadanie ma używać zbioru seaborn "' + v + '" (sns.load_dataset("' + v + '")).';
    return 'Zadanie ma używać zbioru sklearn load_' + v + '() (from sklearn.datasets import load_' + v + ').';
  }

  // Paczka E: zbiór przy narzędziu SQL — gotowa tabela bazy albo ramka zapisana do bazy przez to_sql (bez sprzecznych „wpisz dane w kod”).
  function opisZbioruSQL(v, dluzsze) {
    const sprzatanie = dluzsze ? ' Brud sprzątasz w pandas na kopii (w "rozwiazanie"), czystą ramkę zapisujesz przez to_sql i liczysz w SQL przez run_sql.' : '';
    if (v === 'game-sales.csv') return 'Dane: gotowa tabela games (to plik game-sales.csv, już w bazie).' + (dluzsze ? ' Na brudny eksport weź games_df.copy() w "kod_danych".' + sprzatanie : '');
    if (v === 'shop-receipts.csv') return 'Dane: gotowa tabela receipts (już w bazie).' + (dluzsze ? ' Na brudny eksport weź receipts_df.copy() w "kod_danych".' + sprzatanie : '');
    if (!v || v === 'brak') return dluzsze
      ? 'Dane: własny brudny eksport 30–60 wierszy jako tekst CSV w "kod_danych".' + sprzatanie
      : 'Dane: gotowe tabele games / platforms / receipts albo mała własna ramka (5–30 wierszy) zapisana w "kod_danych" przez to_sql.';
    return opisZbioru(v).replace(/\.$/, '') + ' — wczytaj go w "kod_danych" i zapisz do bazy strony: to_sql("nazwa_tabeli", polaczenie, index=False, if_exists="replace"); w "rozwiazanie" pytaj tę tabelę przez run_sql.' + sprzatanie;
  }

  // Furtka dla grafu: przejdź do Auto-autora z gotową frazą (brakująca ścieżka).
  window.otworzAutoautora = function (fraza, kontekst) {
    aktywna = 'autoautor';
    // Zgłoszenie żyje 2 s: przejście do zakładki potrafi wyrenderować widok DWA razy (switchTab + odświeżenie),
    // a zgłoszenie musi trafić do tego, który zostaje na ekranie.
    window._aaZgloszenie = { fraza: fraza || '', kontekst: kontekst || null, t: Date.now() };
    if (typeof switchTab === 'function') switchTab('pracownia', true);
    setTimeout(() => {
      const tl = document.getElementById('toc-list') || document.querySelector('.toc-list');
      if (tl && window.renderPracowniaLewy) window.renderPracowniaLewy(tl);
      window.renderPracownia();
    }, 50);
  };

  // 14.11: z paska u góry (Enter / „wszystkie wyniki”) → Pracownia → 🔍 Szukaj z tym samym zapytaniem.
  window.otworzSzukajWPracowni = function (q) {
    aktywna = 'szukaj';
    if (typeof switchTab === 'function') switchTab('pracownia', true);
    setTimeout(() => {
      const tl = document.getElementById('toc-list');
      if (tl && window.renderPracowniaLewy) window.renderPracowniaLewy(tl);
      window.renderPracownia();
      const inp = document.getElementById('ws-input');
      if (inp) { inp.value = q || ''; inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' })); inp.focus(); }
    }, 60);
  };

  // M8 (12.12): „Zacznij tutaj” → Pracownia → Generuj zadanie (Bez AI) z ustawionym tematem i poziomem, od razu losuje.
  // Link: #zadania/<temat>[/<easy|medium|hard>].
  // 17.12 (karty modeli): #zadania/<temat>/<id zadania pz-…> — otwiera TO zadanie zamiast losowego.
  window.otworzZadaniaZPuli = function (temat, poziom) {
    _wymuszoneBezAI = /^pz-/.test(poziom || '') ? poziom : '';
    if (_wymuszoneBezAI) poziom = '';
    else if (!poziom) poziom = 'easy';   // 21.12 runda 3: link samego tematu („pandas: czyszczenie”) — najpierw łatwe zadanie
    aktywna = 'generuj';
    if (typeof switchTab === 'function') switchTab('pracownia', false);
    try { history.replaceState(null, '', '#zadania/' + (temat || '') + ((_wymuszoneBezAI || poziom) ? '/' + (_wymuszoneBezAI || poziom) : '')); } catch (_) { }
    const tl = document.getElementById('toc-list');
    if (tl && window.renderPracowniaLewy) window.renderPracowniaLewy(tl);
    window.renderPracownia();
    let n = 0;
    const ustaw = () => {
      const d = document.getElementById('gen-dzial'), p = document.getElementById('gen-poziom'), b = document.getElementById('gen-losuj');
      if (!d || !b) { if (n++ < 100) setTimeout(ustaw, 100); return; }
      czyscGenerator();
      if (trybGen !== 'bezai') { const bt = document.querySelector('.gen-tryb[data-tryb="bezai"]'); if (bt) bt.click(); }
      d.value = temat || ''; if (p) p.value = poziom || '';
      generuj();
      // 21.12 runda 3: z linku od razu do wylosowanego zadania (było: góra formularza, zadanie 1,5 ekranu niżej — zwłaszcza na telefonie)
      const w = document.getElementById('gen-wynik'); if (w) setTimeout(() => { try { w.scrollIntoView({ block: 'start' }); } catch (_) { } }, 300);
    };
    ustaw();
  };

  // Lewy panel: lista funkcji zamiast drzewa. Wołane z renderToc() dla activeTab==='pracownia'.
  window.renderPracowniaLewy = function (tocList) {
    if (!FUNKCJE.some(f => f.id === aktywna && widoczna(f))) aktywna = 'szukaj';
    const lista = FUNKCJE.filter(widoczna).filter((f, i, a) => !f.grupa || (a[i + 1] && !a[i + 1].grupa));
    tocList.innerHTML = '<div class="pr-funkcje">'
      + lista.map(f => f.grupa ? '<div class="pr-grupa-h">' + f.grupa + '</div>'
        : '<button class="pr-funkcja' + (f.id === aktywna ? ' active' : '') + (wkrotce(f) ? ' pr-wkrotce' : '') + '" data-funkcja="' + f.id + '">'
        + f.label + (f.id === 'poczekalnia' ? ' <span class="pr-pocz-licznik"></span>' : '') + (wkrotce(f) ? ' <span class="pr-tag">wkrótce</span>' : f.claude ? TAG_CLAUDE : '')
        + (f.pod ? '<small>' + f.pod + '</small>' : '') + '</button>').join('')
      + '</div>';
    tocList.querySelectorAll('.pr-funkcja').forEach(b => {
      b.addEventListener('click', () => {
        aktywna = b.dataset.funkcja;
        window.renderPracowniaLewy(tocList);
        window.renderPracownia();
      });
    });
  };

  // 21.12 runda 5 (tablet / telefon): lewy panel schowany pod ☰ (≤ 900 px) → nad widokiem pasek skrótów do głównych funkcji
  // (wcześniej zakładka pokazywała samą wyszukiwarkę, a generator zadań był tylko w menu ☰); na szerokim ekranie pasek ukryty (CSS)
  window.renderPracownia = function () {
    renderPracowniaWidok();
    const cont = document.getElementById('cells-pracownia'); if (!cont) return;
    const SK = ['szukaj', 'generuj', 'pomoc', 'nauka'].map(id => FUNKCJE.find(f => f.id === id && widoczna(f))).filter(Boolean);
    if (SK.length < 2) return;
    // osobny element PRZED #cells-pracownia — widoki (generator) przepisują swój kontener także później, asynchronicznie
    let pas = document.getElementById('pr-skroty'); if (pas) pas.remove();
    pas = document.createElement('div'); pas.className = 'pr-skroty'; pas.id = 'pr-skroty';
    pas.innerHTML = SK.map(f => '<button type="button" class="pr-skrot' + (f.id === aktywna ? ' active' : '') + '" data-funkcja="' + f.id + '">' + f.label + '</button>').join('');
    pas.addEventListener('click', e => {
      const b = e.target.closest('.pr-skrot'); if (!b) return;
      aktywna = b.dataset.funkcja;
      const tl = document.getElementById('toc-list'); if (tl && window.renderPracowniaLewy) window.renderPracowniaLewy(tl);
      window.renderPracownia();
    });
    cont.before(pas);
  };
  // Środek: widok aktywnej funkcji.
  function renderPracowniaWidok() {
    const cont = document.getElementById('cells-pracownia');
    if (!cont) return;
    if (!FUNKCJE.some(f => f.id === aktywna && widoczna(f))) aktywna = 'szukaj';
    if (aktywna === 'nauka') { widokTwojaNauka(cont); return; }
    if (aktywna === 'autoautor' && dlaInnych()) { widokAutoautorOpis(cont); return; }
    if (aktywna === 'szukaj') { widokSzukaj(cont); return; }
    if (aktywna === 'generuj') { widokGeneruj(cont); return; }
    if (aktywna === 'pomoc') { widokPomoc(cont); return; }
    if (aktywna === 'raport') { if (window.widokRaport) window.widokRaport(cont); return; }
    if (aktywna === 'historia') { widokHistoria(cont); return; }
    if (aktywna === 'powtorki') { widokPowtorki(cont); return; }
    if (aktywna === 'autoautor') { widokAutoautor(cont); return; }
    if (aktywna === 'poczekalnia') { widokPoczekalnia(cont); return; }
    if (aktywna === 'audyt') { widokAudyt(cont); return; }
    if (aktywna === 'stan') { if (window.widokStan) window.widokStan(cont); return; }
    if (aktywna === 'kreator') {   // 16.10: Kreator przeniesiony do Laboratorium — pozycja w menu to tylko skrót
      aktywna = 'szukaj'; widokSzukaj(cont);
      const tl = document.getElementById('toc-list'); if (tl) window.renderPracowniaLewy(tl);
      if (window.otworzLaboratorium) window.otworzLaboratorium('kreator'); else if (window.widokKreatorWykresu) window.widokKreatorWykresu(cont);
      return;
    }
    if (aktywna === 'komputer') { widokKomputer(cont); return; }
    widokWkrotce(cont, aktywna);
  }

  // ===== POCZEKALNIA auto-autora (wpisy czekające na recenzję w tle, trwale w bridge) =====
  let _poczTimer = null;
  async function odswiezLicznikPoczekalni() {
    try {
      const l = (await (await bfetch(BRIDGE_URL + '/poczekalnia')).json()).pozycje || [];
      l.filter(p => p.stan === 'wygenerowany' || p.stan === 'poprawiony').forEach(p => przetworzWTle(p.id));
      const ok = l.filter(p => p.stan === 'gotowy').length, uw = l.filter(p => p.stan === 'uwagi').length;
      document.querySelectorAll('.pr-pocz-licznik').forEach(el => { el.textContent = l.length ? '(' + l.length + (ok ? ' · ✓' + ok : '') + (uw ? ' · ⚠' + uw : '') + ')' : ''; });
      return l;
    } catch (e) { return null; }
  }
  // 21.12 runda 3: Poczekalnia to narzędzie autora — w wersji dla innych bez odpytywania bridge co 15 s (błędy w konsoli)
  if (!_poczTimer && !dlaInnych()) { _poczTimer = setInterval(odswiezLicznikPoczekalni, 15000); setTimeout(odswiezLicznikPoczekalni, 1500); }
  const STANY_POCZ = { generowanie: '⏳ Claude pisze wpis', wygenerowany: '⚙ kontrola kodu…', recenzja: '⏳ recenzja trwa', gotowy: '✓ gotowy', uwagi: '⚠ uwagi recenzenta', poprawianie: '↻ poprawianie', poprawiony: '↻ poprawiony — do sprawdzenia', blad: '✗ błąd' };
  async function widokPoczekalnia(cont) {
    cont.innerHTML = '<div class="pracownia-tytul">📥 Poczekalnia</div><div class="ws-opis">Wpisy auto-autora czekające na recenzję Claude. Recenzja idzie w tle i przetrwa odświeżenie strony. Kliknij wpis, żeby go otworzyć i zatwierdzić.</div><div id="pocz-lista" class="pocz-lista">Wczytuję…</div><div id="pocz-wpis"></div>';
    const lista = cont.querySelector('#pocz-lista'), box = cont.querySelector('#pocz-wpis');
    const rysuj = async () => {
      if (!lista.isConnected) return;
      const l = await odswiezLicznikPoczekalni();
      if (l === null) { lista.innerHTML = '<span class="ws-blad">Brak połączenia z bridge — uruchom stronę przez START-Kompendium.</span>'; return; }
      lista.innerHTML = l.length ? l.map(p => '<div class="pocz-poz pocz-' + p.stan + '"><button class="pocz-otworz" data-id="' + p.id + '"><b>' + aaEsc(p.nazwa || p.q) + '</b> <span class="pocz-rodzaj">' + aaEsc(p.rodzaj || '') + (p.podnies ? ' · ⇧ podniesienie ' + aaEsc(p.podnies) : '') + (p.runda > 1 ? ' · runda ' + p.runda : '') + '</span>'
        + ' <span class="pocz-stan">' + (STANY_POCZ[p.stan] || p.stan) + '</span></button><button class="pocz-podglad" data-id="' + p.id + '">👁 Podgląd</button><button class="pocz-usun" data-id="' + p.id + '" title="Usuń z poczekalni">✕</button></div>').join('')
        : 'Poczekalnia jest pusta. Wpisy trafiają tu z Auto-autora.';
      lista.querySelectorAll('.pocz-otworz, .pocz-podglad').forEach(b => b.addEventListener('click', async () => {
        box.innerHTML = '<div id="pocz-prop"></div>';
        box.scrollIntoView({ behavior: 'smooth' });
        otworzPozycje(b.dataset.id, box.querySelector('#pocz-prop'));
      }));
      lista.querySelectorAll('.pocz-usun').forEach(b => b.addEventListener('click', async () => {
        if (!confirm(_T('Usunąć ten wpis z poczekalni?'))) return;
        await bfetch(BRIDGE_URL + '/poczekalnia/usun', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: b.dataset.id }) });
        box.innerHTML = ''; rysuj();
      }));
      setTimeout(() => { if (lista.isConnected && !box.innerHTML) rysuj(); }, 10000);
    };
    rysuj();
  }

  // ===== 🩺 AUDYT PRZYKŁADÓW (5.10): uruchamia przykład KAŻDEGO wpisu w wersjach bibliotek ucznia =====
  // Każdy przykład w ŚWIEŻEJ przestrzeni nazw (tylko to, co kernel strony daje na starcie: np, pd, sns, plt, stats, run_sql…),
  // łapie błędy i ostrzeżenia, porównuje wydruk z zapisanym „Wynikiem”. Raport można skopiować i wkleić Claude do poprawek.
  const AUDYT_PY = [
    'def _audyt_uruchom(kod):',
    '    import io, contextlib, warnings, json, ast, copy as _copy',
    '    g = globals()',
    '    ns = {"__name__": "__main__"}',
    '    _K = ("np", "pd", "stats", "integrate", "optimize", "factorial", "brentq", "sns", "plt", "penguins", "tips", "diamonds", "flights", "sprawdz", "games_df", "polaczenie", "platforms_df", "receipts_df", "supermarket_df", "run_sql", "df_mieszkania", "df_sklep", "df_dojazdy", "df_oceny", "df_pogoda", "df_miasta", "df_flats", "df_shop", "df_commute", "df_grades", "df_weather", "df_cities")',
    '    for k in _K:',
    '        if k in g:',
    '            v = g[k]',
    // kopie wspólnych danych: df.drop(..., inplace=True) w kodzie ucznia nie może psuć kolejnych zadań; kopiujemy tylko to, czego kod używa
    '            if k in kod and hasattr(v, "copy") and type(v).__module__.startswith("pandas"): v = v.copy()',
    '            elif k in kod and isinstance(v, (list, dict, set)): v = _copy.deepcopy(v)',
    '            ns[k] = v',
    '    def _disp(*a, **kw):',
    '        for x in a: print(x)',
    '    ns["display"] = _disp',
    '    buf = io.StringIO(); blad = None; typ = None',
    '    with warnings.catch_warnings(record=True) as ww:',
    '        warnings.simplefilter("always")',
    '        try:',
    '            with contextlib.redirect_stdout(buf), globals().get("_limit_czasu", contextlib.nullcontext)():',   // 21.12 runda 5 (A5): pętla bez końca → TimeoutError po 30 s
    '                t = ast.parse(kod); last = None',
    '                if t.body and isinstance(t.body[-1], ast.Expr):',
    '                    last = ast.Expression(t.body.pop().value); ast.fix_missing_locations(last)',
    '                exec(compile(t, "<audyt>", "exec"), ns)',
    '                if last is not None:',
    '                    v = eval(compile(last, "<audyt>", "eval"), ns)',
    '                    if v is not None: print(v)',
    '        except BaseException as e:',
    '            typ = type(e).__name__; blad = typ + ": " + str(e)[:300]',
    '    try:',
    '        import matplotlib.pyplot as _p; _p.close("all")',
    '    except Exception:',
    '        pass',
    '    ost = list(dict.fromkeys(w.category.__name__ + ": " + str(w.message)[:160] for w in ww if "font" not in str(w.message).lower() and "non-GUI" not in str(w.message) and "itertools" not in str(w.message)))',
    '    return json.dumps({"out": buf.getvalue(), "blad": blad, "typ": typ, "ostrz": ost})'].join('\n');
  const AUDYT_KAT = {
    blad: ['❌', 'błąd — przykład się wywala'],
    zalezy: ['🔗', 'zależy od innej komórki (zmienna spoza przykładu)'],
    siec: ['🌐', 'wymaga internetu'],
    wynik: ['≠', 'zapisany „Wynik” różni się od faktycznego'],
    ostrz: ['⚠', 'ostrzeżenie (FutureWarning / DeprecationWarning…)'],
    pominiety: ['⏭', 'pominięty (input / sleep)']
  };
  let _audytStop = false, _audytBiegnie = false;
  function audytWczytajRaport() { try { return JSON.parse(localStorage.getItem('audyt-raport') || 'null'); } catch (e) { return null; } }
  function audytZapiszRaport(r) { try { localStorage.setItem('audyt-raport', JSON.stringify(r)); } catch (e) {} }
  async function widokAudyt(cont) {
    cont.innerHTML = '<div class="pracownia-tytul">🩺 Audyt przykładów</div>'
      + '<div class="ws-opis">Uruchamiam przykład każdego wpisu w <b>Twoich</b> wersjach bibliotek — każdy osobno, w czystym środowisku (tylko to, co strona daje na starcie). Wynik: lista wpisów, które się wywalają, mają nieaktualny „Wynik”, dają ostrzeżenia albo potrzebują zmiennych z innej komórki. Całość trwa kilka–kilkanaście minut; możesz przerwać i przejrzeć to, co już jest.</div>'
      + '<div class="aud-zakres">Zakres: <label><input type="checkbox" value="leksykon" checked> Leksykon</label> <label><input type="checkbox" value="kompendium" checked> Kompendium</label></div>'
      + '<div class="aa-akcje"><button id="aud-start" class="gen-ocen-btn">▶ Uruchom audyt</button><button id="aud-stop" class="hist-czysc-btn" disabled>■ Przerwij</button><button id="aud-kopiuj" class="pw-otworz" disabled>📋 Kopiuj raport dla Claude</button></div>'
      + '<div id="aud-postep" class="ws-status"></div><div id="aud-filtry" class="aud-filtry"></div><div id="aud-dec" class="aud-dec"></div><div id="aud-lista"></div>';
    const postep = cont.querySelector('#aud-postep'), filtry = cont.querySelector('#aud-filtry'), lista = cont.querySelector('#aud-lista'), decBox = cont.querySelector('#aud-dec');
    const bStart = cont.querySelector('#aud-start'), bStop = cont.querySelector('#aud-stop'), bKop = cont.querySelector('#aud-kopiuj');
    let raport = audytWczytajRaport(), filtr = null;
    const rysuj = () => {
      if (!raport) { filtry.innerHTML = ''; lista.innerHTML = ''; return; }
      const pr = raport.problemy, licz = {};
      pr.forEach(p => { licz[p.kat] = (licz[p.kat] || 0) + 1; });
      filtry.innerHTML = '<span class="aud-sum">Sprawdzono <b>' + raport.sprawdzono + '</b> z ' + raport.wszystkich + ' przykładów · problemy: <b>' + pr.length + '</b>' + (raport.data ? ' · ' + aaEsc(raport.data) : '') + '</span> '
        + '<button class="aud-chip' + (!filtr ? ' on' : '') + '" data-k="">wszystkie</button>'
        + Object.keys(AUDYT_KAT).filter(k => licz[k]).map(k => '<button class="aud-chip' + (filtr === k ? ' on' : '') + '" data-k="' + k + '">' + AUDYT_KAT[k][0] + ' ' + AUDYT_KAT[k][1] + ' (' + licz[k] + ')</button>').join('');
      filtry.querySelectorAll('.aud-chip').forEach(b => b.addEventListener('click', () => { filtr = b.dataset.k || null; rysuj(); }));
      const widoczne = pr.filter(p => !filtr || p.kat === filtr);
      lista.innerHTML = widoczne.length ? widoczne.slice(0, 400).map(p => '<details class="aud-poz aud-' + p.kat + '"><summary>' + AUDYT_KAT[p.kat][0] + ' <a class="analiza-xlink" data-id="' + aaEsc(p.id) + '"><code>' + aaEsc(p.nazwa) + '</code></a> <span class="aud-tab">' + aaEsc(p.tab) + '</span> <span class="aud-krotko">' + aaEsc(p.krotko || '') + '</span></summary>'
        + (p.zapisany !== undefined ? '<div class="aud-por"><div><b>zapisany „Wynik”:</b><pre>' + aaEsc(p.zapisany) + '</pre></div><div><b>faktyczny wydruk:</b><pre>' + aaEsc(p.faktyczny) + '</pre></div></div>'
          + '<div class="aud-decyzja" data-i="' + raport.problemy.indexOf(p) + '"><label><input type="radio" name="dec-' + raport.problemy.indexOf(p) + '" value="przyjmij"' + ((p.decyzja || 'przyjmij') === 'przyjmij' ? ' checked' : '') + '> ✓ przyjmij faktyczny</label> <label><input type="radio" name="dec-' + raport.problemy.indexOf(p) + '" value="zostaw"' + (p.decyzja === 'zostaw' ? ' checked' : '') + '> zostaw jak jest</label> <label><input type="radio" name="dec-' + raport.problemy.indexOf(p) + '" value="usun"' + (p.decyzja === 'usun' ? ' checked' : '') + '> ✕ usuń zapisany (wynik zmienny — czas, losowość)</label></div>'
          : '<pre>' + aaEsc(p.szczegol || '') + '</pre>') + '</details>').join('')
        + (widoczne.length > 400 ? '<p class="ws-opis">… i ' + (widoczne.length - 400) + ' więcej (skopiuj raport, żeby mieć całość).</p>' : '')
        : (raport.sprawdzono ? '<p class="aa-tlo">✓ Brak problemów w tej kategorii.</p>' : '');
      bKop.disabled = !pr.length;
      lista.querySelectorAll('.aud-decyzja input').forEach(r => r.addEventListener('change', () => { raport.problemy[+r.closest('.aud-decyzja').dataset.i].decyzja = r.value; audytZapiszRaport(raport); pasekDecyzji(); }));
      pasekDecyzji();
    };
    const pasekDecyzji = () => {
      const w = raport ? raport.problemy.filter(p => p.kat === 'wynik') : [];
      const dec = w.filter(p => (p.decyzja || 'przyjmij') !== 'zostaw');
      const nP = dec.filter(p => (p.decyzja || 'przyjmij') === 'przyjmij').length, nU = dec.length - nP;
      decBox.innerHTML = w.length ? '<button id="aud-zapisz" class="gen-ocen-btn"' + (dec.length ? '' : ' disabled') + '>💾 Popraw w plikach: ' + dec.length + ' wpisów (✓ przyjmij ' + nP + (nU ? ' · ✕ usuń ' + nU : '') + ')</button> <span id="aud-zapis-info" class="aud-krotko">Domyślnie przyjmuję faktyczny wydruk. Rozwiń wpis, żeby wybrać „zostaw” albo „usuń”.</span>' : '';
      const bz = decBox.querySelector('#aud-zapisz');
      if (bz) bz.addEventListener('click', async () => {
        if (!confirm('Zapisać ' + dec.length + ' poprawek „Wyniku” w plikach kompendium?')) return;
        bz.disabled = true; const info = decBox.querySelector('#aud-zapis-info'); info.textContent = 'Zapisuję i przeliczam spis…';
        try {
          const r = await bfetch(BRIDGE_URL + '/popraw-wyniki', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ zmiany: dec.map(p => ({ tab: p.tab, id: p.id, wynik: p.decyzja === 'usun' ? null : String(p.faktyczny).replace(/\s+$/, '') })) }) });
          const j = await r.json();
          if (!r.ok || !j.ok) throw new Error(j.error || 'błąd zapisu');
          raport.problemy = raport.problemy.filter(p => !(p.kat === 'wynik' && (p.decyzja || 'przyjmij') !== 'zostaw' && !(j.brak || []).includes(p.id)));
          audytZapiszRaport(raport); rysuj();
          decBox.querySelector('#aud-zapis-info').textContent = '✓ Zmieniono ' + j.zmieniono + ' wpisów' + ((j.brak || []).length ? ', nie znaleziono: ' + j.brak.join(', ') : '') + '. Odśwież stronę (Ctrl+F5), żeby zobaczyć nowe „Wyniki”.';
        } catch (e) { info.innerHTML = '<span class="ws-blad">' + aaEsc(e.message || String(e)) + ' (czy bridge działa?)</span>'; bz.disabled = false; }
      });
    };
    rysuj();
    bKop.addEventListener('click', async () => {
      const txt = 'AUDYT PRZYKŁADÓW ' + (raport.data || '') + ' — sprawdzono ' + raport.sprawdzono + '/' + raport.wszystkich + ', problemy ' + raport.problemy.length + ', wersje: ' + (raport.wersje || '') + '\n'
        + raport.problemy.map(p => '[' + p.kat + '] ' + p.tab + '/' + p.id + ' | ' + p.nazwa + ' | ' + (p.krotko || '') + (p.zapisany !== undefined ? ' | zapisany=' + JSON.stringify(String(p.zapisany).slice(0, 200)) + ' faktyczny=' + JSON.stringify(String(p.faktyczny).slice(0, 200)) : '')).join('\n');
      try { await navigator.clipboard.writeText(txt); bKop.textContent = '✓ Skopiowano — wklej w czacie z Claude'; }
      catch (e) { const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); bKop.textContent = '✓ Skopiowano'; }
      setTimeout(() => { bKop.textContent = '📋 Kopiuj raport dla Claude'; }, 3000);
    });
    bStop.addEventListener('click', () => { _audytStop = true; bStop.disabled = true; postep.textContent += ' — przerywam po bieżącym przykładzie…'; });
    bStart.addEventListener('click', async () => {
      if (_audytBiegnie) return;
      const zakres = [...cont.querySelectorAll('.aud-zakres input:checked')].map(i => i.value);
      if (!zakres.length) return;
      _audytBiegnie = true; _audytStop = false; bStart.disabled = true; bStop.disabled = false;
      postep.textContent = 'Wczytuję wpisy…';
      try {
        for (const t of zakres) await window.LOADER.wczytajTab(t);
        const py = await (typeof pyodideReadyPromise !== 'undefined' ? pyodideReadyPromise : window.pyodideReadyPromise);
        await py.runPythonAsync(AUDYT_PY);
        const zrodlo = (window.CELLS_KOMPENDIUM || []), byl = new Set(), kom = [];
        zrodlo.forEach(c => { if (c && c.type === 'metoda' && c.przyklad && zakres.includes(c.tab) && !byl.has(c.tab + '|' + c.id)) { byl.add(c.tab + '|' + c.id); kom.push(c); } });
        raport = { data: new Date().toLocaleString('pl-PL'), wszystkich: kom.length, sprawdzono: 0, problemy: [], wersje: await wersjeAA() };
        filtr = null;
        const t0 = Date.now();
        for (let i = 0; i < kom.length; i++) {
          if (_audytStop) break;
          const c = kom[i], kod = String(c.przyklad), nazwa = c.nazwa || c.title || c.id;
          postep.textContent = 'Sprawdzam ' + (i + 1) + ' / ' + kom.length + ': ' + nazwa + ' · problemy: ' + raport.problemy.length + ' · ' + Math.round((Date.now() - t0) / 1000) + ' s';
          await new Promise(r => setTimeout(r, 0));
          const dodaj = (kat, krotko, ekstra) => raport.problemy.push(Object.assign({ kat, id: c.id, tab: c.tab, nazwa, krotko }, ekstra || {}));
          if (/\binput\s*\(|\bsleep\s*\(/.test(kod)) { dodaj('pominiety', 'input()/sleep() — sprawdź ręcznie'); raport.sprawdzono++; continue; }
          let r;
          try {
            if (komorkaWymagaSQL(kod)) await zapewnijSQL(py);
            await zapewnijBazyDlaKodu(py, kod);
            if (komorkaWymagaML(kod)) await zapewnijML(py);
            if (komorkaWymagaSklearn(kod)) await zapewnijSklearn(py);
            if (komorkaWymagaSQLAlchemy(kod)) await zapewnijSQLAlchemy(py);
            if (komorkaWymagaOpenpyxl(kod)) await zapewnijOpenpyxl(py);
            py.globals.set('_audyt_kod', kod);
            r = JSON.parse(py.runPython('_audyt_uruchom(_audyt_kod)'));
          } catch (e) { r = { out: '', blad: 'nie udało się uruchomić: ' + (e.message || e), typ: 'JS', ostrz: [] }; }
          raport.sprawdzono++;
          if (r.blad) {
            const kat = r.typ === 'NameError' ? 'zalezy' : (/URLError|HTTPError|urlopen|Connection|NetworkError|fetch/i.test(r.blad) ? 'siec' : 'blad');
            dodaj(kat, r.blad.split('\n')[0].slice(0, 160), { szczegol: r.blad + (r.out ? '\n--- wydruk przed błędem ---\n' + r.out.slice(0, 800) : '') });
            continue;
          }
          const zle = (r.ostrz || []).filter(x => /^(FutureWarning|DeprecationWarning|PendingDeprecationWarning|SettingWithCopyWarning)/.test(x));
          if (zle.length) dodaj('ostrz', zle[0].slice(0, 160), { szczegol: zle.join('\n') });
          if (c.wynik !== undefined && c.wynik !== null && String(c.wynik).trim()) {
            const a = normWyn(c.wynik), b = normWyn(r.out);
            if (a !== b && a.replace(/\s+/g, '') !== b.replace(/\s+/g, '')) dodaj('wynik', 'wydruk inny niż zapisany', { zapisany: String(c.wynik), faktyczny: r.out.replace(/\s+$/, '') });
          }
          if (i % 20 === 0) { audytZapiszRaport(raport); rysuj(); }
        }
        postep.textContent = (_audytStop ? 'Przerwano. ' : '✓ Gotowe. ') + 'Sprawdzono ' + raport.sprawdzono + ' z ' + raport.wszystkich + ' w ' + Math.round((Date.now() - t0) / 1000) + ' s · problemy: ' + raport.problemy.length;
      } catch (e) { postep.innerHTML = '<span class="ws-blad">Audyt przerwany błędem: ' + aaEsc(e.message || String(e)) + '</span>'; }
      audytZapiszRaport(raport); rysuj();
      _audytBiegnie = false; bStart.disabled = false; bStop.disabled = true;
    });
  }

  // ===== 🔧 TEN KOMPUTER: co działa, czego brakuje i jak to doinstalować =====
  async function widokKomputer(cont) {
    const wiersze = [
      { id: 'serwer', nazwa: 'Python na komputerze (start przez START-Kompendium)', daje: dlaInnych() ? 'świeże pliki po pobraniu nowej wersji, spis treści' : 'świeże pliki po nowej paczce, spis treści, zapis z Audytu i Auto-autora',
        napraw: 'Zainstaluj Pythona 3.12 z <a href="https://www.python.org/downloads/" target="_blank">python.org</a> — w instalatorze zaznacz <b>„Add python.exe to PATH”</b>. Potem otwieraj stronę przez <b>START-Kompendium</b>, nie przez index.html.' },
      { id: 'pyodide', nazwa: 'Python w przeglądarce (przyciski „Uruchom”, panele z suwakami)', daje: 'uruchamianie wszystkich przykładów',
        napraw: 'Potrzebny internet przy pierwszym uruchomieniu (przeglądarka pobiera ok. 30 MB). Sprawdź połączenie i odśwież stronę (Ctrl+F5).' },
      { id: 'bridge', nazwa: 'Claude (bridge: Node.js + Claude Code)', daje: (dlaInnych() ? '' : 'Auto-autor, Poczekalnia, ') + 'Generuj zadanie z AI, Pomóż z kodem, ocena rozwiązań',
        napraw: claudeKroki() },
      { id: 'keras', nazwa: 'Keras / TensorFlow / PyTorch / XGBoost na komputerze (opcjonalnie)', daje: 'przycisk „▶ Uruchom u mnie” przy ciemnych blokach sieci neuronowych (też gotowe modele torchvision, YOLO i SAM), zadania z sieciami i własny kod w hasłach XGBoost / LightGBM / CatBoost',
        napraw: 'Działa tylko przy starcie przez <b>START-Kompendium</b>. Brakujące biblioteki zainstalujesz przyciskiem poniżej (pobiera je pip z internetu, kilka minut). '
          + 'Bez tego każdy taki blok ma przycisk <b>Google Colab</b> (za darmo, konto Google, biblioteki już są) i notatnik <b>.ipynb</b> do Jupytera.' },
      { id: 'wektory', nazwa: 'Szybka szukajka semantyczna (opcjonalnie)', daje: 'dokładniejsze i szybsze „Szukaj (semantyczny)”',
        napraw: 'W terminalu: <code>pip install sentence-transformers</code>, potem ponownie START-Kompendium. Bez tego szukajka i tak działa (wolniej, model w przeglądarce).' }
    ];
    cont.innerHTML = '<div class="pracownia-tytul">🔧 Ten komputer</div>'
      + '<div class="ws-opis">Sprawdzam, które części strony działają na tym komputerze, a czego brakuje. Pełna lista w pliku <b>WYMAGANIA.txt</b> w folderze strony.</div>'
      + '<div class="kmp-lista">' + wiersze.map(w => '<div class="kmp-poz" id="kmp-' + w.id + '"><div class="kmp-stan">⏳</div><div><b>' + w.nazwa + '</b><div class="kmp-daje">daje: ' + w.daje + '</div><div class="kmp-napraw" hidden>' + w.napraw + '</div><div class="kmp-info"></div></div></div>').join('') + '</div>'
      + '<div class="aa-akcje"><button id="kmp-znowu" class="pw-otworz">↻ Sprawdź ponownie</button></div>';
    const ustaw = (id, ok, info, opcj) => {
      const el = cont.querySelector('#kmp-' + id); if (!el) return;
      el.className = 'kmp-poz ' + (ok ? 'kmp-ok' : opcj ? 'kmp-opcj' : 'kmp-brak');
      el.querySelector('.kmp-stan').textContent = ok ? '✓' : (opcj ? '○' : '✗');
      el.querySelector('.kmp-info').innerHTML = info || '';
      el.querySelector('.kmp-napraw').hidden = !!ok;
    };
    const zLimitem = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('limit czasu')), ms))]);
    const sprawdz = async () => {
      wiersze.forEach(w => { const el = cont.querySelector('#kmp-' + w.id); el.className = 'kmp-poz'; el.querySelector('.kmp-stan').textContent = '⏳'; });
      ustaw('serwer', location.protocol.indexOf('http') === 0, location.protocol.indexOf('http') === 0 ? 'strona otwarta przez lokalny serwer (' + aaEsc(location.host) + ')' : 'strona otwarta jako plik — <b>tryb ograniczony</b>');
      (async () => {
        try { const r = await zLimitem(bfetch(BRIDGE_URL + '/health'), 3000); const j = await r.json(); ustaw('bridge', !!j.ok, 'działa · silnik: ' + aaEsc(j.silnik || '') + (j.model ? ' (' + aaEsc(j.model) + ')' : '')); }
        catch (e) { ustaw('bridge', false, 'bridge nie odpowiada (brak Node.js / Claude Code albo strona nie startowała przez START-Kompendium)'); }
      })();
      (async () => {   // 3K czat 3: Keras / PyTorch w Pythonie START + instalacja jednym kliknięciem
        let d = null;
        if (location.protocol.indexOf('http') === 0) {
          try { const r = await zLimitem(fetch('/lokalny-python/stan', { headers: { 'X-Kompendium': '1' } }), 3000); d = r.ok ? await r.json() : null; } catch (e) { }
        }
        if (!d || !d.python) return ustaw('keras', false, 'strona nie startowała przez START-Kompendium — bloki Keras / PyTorch: przycisk Google Colab albo notatnik .ipynb', true);
        const brak = [], jest = [];
        (d.keras ? jest : brak).push('Keras' + (d.keras ? ' ' + d.keras + (d.backend ? ' (backend ' + d.backend + ')' : '') : ''));
        if (d.tensorflow) jest.push('TensorFlow ' + d.tensorflow);
        (d.torch ? jest : brak).push('PyTorch' + (d.torch ? ' ' + d.torch : ''));
        (d.torchvision ? jest : brak).push('torchvision' + (d.torchvision ? ' ' + d.torchvision : ''));   // 17.12: gotowe modele obrazów
        (d.ultralytics ? jest : brak).push('Ultralytics' + (d.ultralytics ? ' ' + d.ultralytics : ''));   // 17.12: YOLO, SAM
        [['xgboost', 'XGBoost'], ['lightgbm', 'LightGBM'], ['catboost', 'CatBoost']].forEach(([k, n]) => (d[k] ? jest : brak).push(n + (d[k] ? ' ' + d[k] : '')));   // 29.11
        const bezBoost = !d.xgboost || !d.lightgbm || !d.catboost;
        const przyciski = [!d.keras && ['keras', 'Keras + TensorFlow'], (!d.torch || !d.torchvision) && ['torch', 'PyTorch + torchvision'], !d.ultralytics && ['ultralytics', 'Ultralytics (YOLO, SAM)'], bezBoost && ['boosting', 'XGBoost + LightGBM + CatBoost']].filter(Boolean)
          .map(([co, n]) => '<button type="button" class="uum-btn kmp-inst" data-co="' + co + '">⬇ Zainstaluj ' + n + '</button> ').join('');
        ustaw('keras', !brak.length, 'Python ' + aaEsc(d.python) + (jest.length ? ' · jest: ' + aaEsc(jest.join(', ')) : '') + (brak.length ? ' · brak: ' + aaEsc(brak.join(', ')) : '')
          + (przyciski ? '<div style="margin-top:6px">' + przyciski + '</div>' : '') + '<div class="uum-inst-stan" hidden></div>', true);
        if (d.instalacja && d.instalacja.trwa && window.UruchomUMnie) UruchomUMnie.odswiez();
      })();
      (async () => {
        try { await zLimitem(fetch('http://127.0.0.1:8765/', { mode: 'no-cors' }), 3000); ustaw('wektory', true, 'serwer wektorów działa'); }
        catch (e) { ustaw('wektory', false, 'nie działa — szukajka użyje wolniejszego trybu w przeglądarce', true); }
      })();
      try {
        await zLimitem(typeof pyodideReadyPromise !== 'undefined' ? pyodideReadyPromise : window.pyodideReadyPromise, 90000);
        ustaw('pyodide', true, 'działa · ' + aaEsc(await wersjeAA()));
      } catch (e) { ustaw('pyodide', false, 'nie wczytał się (' + aaEsc(e.message || String(e)) + ') — najczęściej brak internetu'); }
    };
    cont.querySelector('#kmp-znowu').addEventListener('click', sprawdz);
    cont.addEventListener('click', e => {
      const b = e.target.closest && e.target.closest('.kmp-inst');
      if (!b || !window.UruchomUMnie) return;
      b.disabled = true;
      cont.querySelectorAll('.kmp-inst').forEach(x => { x.disabled = true; });
      UruchomUMnie.zainstaluj(b.dataset.co);
    });
    if (window.UruchomUMnie && !widokKomputer._sluchacz) {
      widokKomputer._sluchacz = true;   // po skończonej instalacji wiersz sprawdza się na nowo (gdy widok jest otwarty)
      UruchomUMnie.przyZmianie(s => { const kont = document.getElementById('kmp-keras'); if (kont && s && s.instalacja && !s.instalacja.trwa && s.instalacja.ok) document.getElementById('kmp-znowu').click(); });
    }
    sprawdz();
  }

  function aaEsc(t) { if (typeof t !== 'string') t = (t === null || t === undefined) ? '' : (typeof t === 'object' ? JSON.stringify(t) : String(t)); return t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }


  // ===== AUTO-AUTOR v2 (3.10): rozpoznaje RODZAJ prośby i kieruje we właściwe miejsce =====
  // parametr → Słownik parametrów (+ dopisek w funkcjach, które go używają); atrybut → Słownik (Atrybuty);
  // funkcja → wpis Leksykonu (za najbliższą podobną metodą; bez podobnej → rezerwa „Dopisane”); pojęcie → hasło Słownika pojęć; trik → Triki.
  let _spisPar = null;
  function ladujSpis() {
    if (_spisPar) return Promise.resolve(_spisPar);
    return new Promise(res => {
      const gotowe = () => {
        const m = {};
        Object.entries(window.SPIS_PARAMETROW || {}).forEach(([fn, v]) => Object.keys(v.parametry || {}).forEach(pn => {
          (m[pn] = m[pn] || []).push({ fn: fn.replace(/^\./, ''), dom: v.dom });
        }));
        (typeof CELLS !== 'undefined' ? CELLS : []).forEach(c => { if (/^sp-/.test(c.id) && c.type === 'koncept') m[c.title] = m[c.title] || []; });
        _spisPar = m; res(m);
      };
      if (window.SPIS_PARAMETROW) return gotowe();
      const sc = document.createElement('script');
      sc.src = 'data/spis-parametrow.js' + (window.BUILD_V ? '?v=' + window.BUILD_V : '');
      sc.onload = gotowe; sc.onerror = gotowe; document.head.appendChild(sc);
    });
  }
  const RODZAJE = { funkcja: 'funkcja / metoda', parametr: 'parametr', atrybut: 'atrybut', pojecie: 'pojęcie', trik: 'trik / pułapka' };
  // Auto-autor v3: jeden wpis → wiele miejsc. Główne miejsce + „także” (auto-autor decyduje, użytkownik odznacza).
  const MIEJSCA = { trik: 'karta w <b>Trikach</b>', pojecie: 'hasło w <b>Słowniku pojęć</b>', dopisek: 'dopisek we <b>wpisach funkcji</b>' };
  function miejscaDozwolone(rodzaj) {
    return Object.keys(MIEJSCA).filter(k => k !== rodzaj && !(k === 'dopisek' && (rodzaj === 'parametr' || rodzaj === 'atrybut')));
  }
  const PROMPT_DOWOD = ' DOWÓD PUŁAPKI (obowiązkowy, gdy jest pułapka): dodaj pole "dowod_pulapki": {"kod":"1–3 linijki, które DRUKUJĄ (print) dowód, że pułapka jest prawdziwa; gotowe są: np, pd, plt, sns, ramka rachunki (= df) z kolumnami kwota, napiwek, osoby, dzien, pora, oraz fig, ax","wydruk":"dokładny oczekiwany wydruk","ostrzezenie":"klasa ostrzeżenia, gdy pułapka polega na ostrzeżeniu (np. FutureWarning), inaczej pusty"}. '
    + 'Pole "przyklad" w trikach może też korzystać z tych gotowych nazw (bez importów). '
    + 'PRZYKŁAD (pole "przyklad", także w trikach i „takze”) ma pokazywać POPRAWNY sposób — bez ostrzeżeń i błędów; złą wersję (tę z pułapką) pokazuj TYLKO w dowod_pulapki. Np. pułapka „palette bez hue” → przykład: sns.barplot(data=rachunki, x="dzien", y="kwota", hue="dzien", palette="Set2", legend=False). '
    + 'Strona URUCHOMI ten kod w wersjach użytkownika — gdy wydruk albo ostrzeżenie się nie zgodzą, pułapka zostanie oznaczona jako nieprawdziwa. NIE łap ostrzeżeń w kodzie (bez import warnings / catch_warnings) — strona łapie je sama; kod ma tylko wywołać sytuację i coś wydrukować. Opisuj tylko pułapki, które sam umiesz tak udowodnić. Bez pułapki: "dowod_pulapki": null. To samo pole dodaj w obiektach „takze” typu trik. ';
  async function parametrWBibliotekach(nazwa) {
    try {
      const py = await (typeof pyodideReadyPromise !== 'undefined' ? pyodideReadyPromise : window.pyodideReadyPromise);
      py.globals.set('_aa_par', nazwa);
      return JSON.parse(py.runPython([
        'import inspect, json, numpy as np, pandas as pd, matplotlib.pyplot as plt, matplotlib.axes as _mpa, seaborn as sns',
        '_aa_h = []',
        'for _m, _p in ((sns, "sns"), (plt, "plt"), (pd, "pd"), (pd.DataFrame, "df"), (pd.Series, "s"), (_mpa.Axes, "ax"), (np, "np")):',
        '    for _n in dir(_m):',
        '        if _n.startswith("_"): continue',
        '        _f = getattr(_m, _n, None)',
        '        if not callable(_f) or isinstance(_f, type) and _m is np: continue',
        '        try:',
        '            if _aa_par in inspect.signature(_f).parameters: _aa_h.append(_p + "." + _n)',
        '        except (TypeError, ValueError):',
        '            pass',
        'json.dumps(_aa_h)'].join('\n')));
    } catch (e) { return []; }
  }
  function promptTakze(rodzaj, wymus, podnies) {
    const t = promptTakzeBaza(rodzaj, wymus);
    return t && podnies ? t + 'To PODNIESIENIE istniejącego wpisu — "takze" zwykle [] (inne miejsca prawdopodobnie już są); dodaj miejsce tylko, gdy wyraźnie go brakuje. ' : t;
  }
  function promptTakzeBaza(rodzaj, wymus) {
    const ok = miejscaDozwolone(rodzaj).filter(k => !(k === 'pojecie' && (rodzaj === 'parametr' || rodzaj === 'atrybut') && !(wymus || []).includes('pojecie')));   // parametr ≠ osobne pojęcie DA
    const wz = {
      trik: '{"gdzie":"trik","nazwa":"krótki tytuł pułapki","problem":"1–2 zdania","regula":"co robić — jedno zdanie","przyklad":"krótki kod pokazujący POPRAWNY sposób, MUSI uruchomić się bez wyjątku","wynik":""} — gdy jest realna, częsta pułapka, i to INNA sytuacja / inne zastosowanie niż w haśle głównym (nie ta sama pułapka i nie ten sam przykład)',
      pojecie: '{"gdzie":"pojecie","nazwa":"Nazwa hasła","intro":"<p>sens prostymi słowami, przykład z życia</p>"} — gdy za nazwą stoi ogólne pojęcie DA/ML, którego uczeń szuka, nie znając funkcji',
      dopisek: '{"gdzie":"dopisek","funkcje":["sns.barplot"],"tekst":"jedno zdanie"} — gdy warto o tym wspomnieć we wpisach istniejących funkcji (podaj prawdziwe nazwy funkcji)'
    };
    if (!ok.length) return '';
    const w = (wymus || []).filter(x => ok.includes(x));
    return ' GDZIE JESZCZE: zdecyduj, czy ta wiedza powinna trafić TEŻ w inne miejsca kompendium. Dodaj do tego samego obiektu JSON pole "takze": lista 0–' + ok.length + ' obiektów, każdy z innym "gdzie": '
      + ok.map(k => wz[k]).join('; ') + '. '
      + 'W dodatkowych miejscach NIE kopiuj głównego wpisu — krótko; strona sama doda odesłanie do pełnego wpisu. "takze": [] gdy jedno miejsce wystarcza (to częsty i dobry wynik). '
      + (w.length ? 'Użytkownik CHCE, żeby trafiło też do: ' + w.join(', ') + ' — te pozycje w "takze" są OBOWIĄZKOWE. ' : '');
  }
  function domFunkcji(n) {
    const S = window.SPIS_PARAMETROW || {};
    const k = String(n || '').trim().replace(/\(.*$/, '').replace(/^\./, '');
    if (!k) return null;
    const ost = k.split('.').pop();
    for (const kl of [k, '.' + k, '.' + ost, ost]) if (S[kl] && S[kl].dom) return S[kl].dom;
    const kl = Object.keys(S).find(x => x.replace(/^\./, '') === k || k.endsWith('.' + x.replace(/^\./, '')));
    if (kl && S[kl].dom) return S[kl].dom;
    const C = (typeof CELLS !== 'undefined') ? CELLS : [];
    const c = C.find(x => x.type === 'metoda' && (x.nazwa || '').replace(/\(.*$/, '').trim() === k)
      || C.find(x => x.type === 'metoda' && (x.nazwa || '').replace(/\(.*$/, '').trim().endsWith('.' + ost));
    return c ? c.id : null;
  }
  function planTakze(w, rodzaj) {
    const ok = miejscaDozwolone(rodzaj);
    const plan = [];
    if (w.type === 'parametr') w.funkcje_spis = [...new Set((w.funkcje_spis || []).concat((w.funkcje || []).map(domFunkcji).filter(Boolean)))];
    const nazwyF = [...new Set((w.funkcje || []).concat(w.funkcje_nazwy || []).map(f => String(f).replace(/^\./, '')))];
    if (w.type === 'parametr' && w.funkcje_spis.length)
      plan.push({ klucz: 'dopisek-param', etykieta: 'dopisek we <b>wpisach funkcji</b> (' + w.funkcje_spis.length + '): ' + aaEsc((w.funkcje || []).join(', ')), wpis: null,
        ludzko: 'dopisać 1 zdanie w ' + opisFunkcji(nazwyF, w.funkcje_spis.length), szczegoly: nazwyF.join(', ') });
    const byl = {};
    (Array.isArray(w.takze) ? w.takze : []).forEach(t => {
      if (!t || !ok.includes(t.gdzie) || byl[t.gdzie]) return;
      if (t.gdzie === 'dopisek') {
        const cele = [...new Set((t.funkcje || []).map(domFunkcji).filter(Boolean))];
        if (!cele.length || !t.tekst) return;
        byl.dopisek = 1;
        plan.push({ klucz: 'dopisek', etykieta: MIEJSCA.dopisek + ' (' + cele.length + '): ' + aaEsc((t.funkcje || []).join(', ')),
          ludzko: 'dopisać 1 zdanie w ' + opisFunkcji(t.funkcje, cele.length), szczegoly: (t.funkcje || []).join(', '),
          podglad: '<ul><li>' + aaEsc(t.tekst) + '</li></ul>', wpis: { type: 'dopisek', nazwa: w.nazwa, tekst: t.tekst, cele: cele } });
        return;
      }
      if (!t.nazwa) return;
      byl[t.gdzie] = 1;
      const wp = Object.assign({}, t, { type: t.gdzie }); delete wp.gdzie;
      plan.push({ klucz: t.gdzie, etykieta: MIEJSCA[t.gdzie] + ': „' + aaEsc(t.nazwa) + '”', podglad: podgladRodzaju(wp), wpis: wp,
        ludzko: (t.gdzie === 'trik' ? 'dodać kartę w Trikach' : 'dodać hasło w Słowniku pojęć') + ' „' + t.nazwa + '”' });
    });
    return plan;
  }
  function rozpoznajRodzaj(q, spis) {
    const t = q.trim(), mal = t.toLowerCase();
    const tok = (t.match(/[A-Za-z_][A-Za-z0-9_]*/g) || []);
    if (/parametr|argument/.test(mal)) return 'parametr';
    if (/pułapk|pulapk|dlaczego|nie działa|nie dziala|uwaga na|trik/.test(mal)) return 'trik';
    if (/\(/.test(t) || /\b(np|pd|plt|sns|stats|sklearn|ax|df)\.[a-z_]/.test(t)) return /^\.?[a-z_][a-z0-9_]*_$/.test(t) ? 'atrybut' : 'funkcja';
    if (/^[A-Za-z_][A-Za-z0-9_]*(\.[A-Za-z_][A-Za-z0-9_]*)+$/.test(t)) return /_$/.test(t) ? 'atrybut' : 'funkcja';   // obiekt.metoda (model.score) / obiekt.atrybut_
    if (/^\.?[A-Za-z_][A-Za-z0-9_]*_$/.test(t) || /^\.[a-z_]+$/.test(t)) return 'atrybut';
    if (tok.length === 1 && t === tok[0] && spis && spis[t]) return 'parametr';
    if (tok.length === 1 && t === tok[0] && typeof CELLS !== 'undefined') {
      const re = new RegExp('[(,]\\s*' + t + '\\s*=(?!=)');
      if (CELLS.some(c => re.test(String(c.przyklad || '')))) return 'parametr';
    }
    if (tok.length === 1 && t === tok[0] && /_/.test(t)) return 'funkcja';
    return 'pojecie';
  }
  // ===== AUTO-AUTOR: wszystko automatycznie (9.10) — istnienie, rodzaj, miejsca =====
  // Funkcje, w których występuje parametr: spis parametrów kompendium, a gdy brak — prawdziwe sygnatury bibliotek.
  async function funkcjeParametru(nazwa) {
    const spis = await ladujSpis();
    if (spis[nazwa] && spis[nazwa].length) return spis[nazwa];
    const fn = /^[A-Za-z_]\w*$/.test(nazwa) ? await parametrWBibliotekach(nazwa) : [];
    return fn.map(f => ({ fn: f, dom: domFunkcji(f) })).sort((x, y) => (!!y.dom) - (!!x.dom)).slice(0, 12);
  }
  // Rodzaj bez pytania użytkownika: rozpoznajRodzaj + sprawdzenie w sygnaturach bibliotek (np. palette = parametr).
  async function ustalRodzaj(q) {
    const spis = await ladujSpis();
    let rodzaj = rozpoznajRodzaj(q, spis);
    const tq = q.trim();
    if (rodzaj === 'pojecie' && /^[A-Za-z_][A-Za-z0-9_]*$/.test(tq) && !/[ąćęłńóśźż]/i.test(tq)) {
      const fn = await parametrWBibliotekach(tq);
      if (fn.length) { rodzaj = 'parametr'; spis[tq] = spis[tq] && spis[tq].length ? spis[tq] : fn.map(f => ({ fn: f, dom: domFunkcji(f) })).sort((x, y) => (!!y.dom) - (!!x.dom)).slice(0, 12); }
    }
    const tok = (q.match(/[A-Za-z_][A-Za-z0-9_]*/g) || []).find(x => spis[x]);
    return { rodzaj, funkcje: rodzaj === 'parametr' && tok ? spis[tok] : [] };
  }
  // Nazwa do porównań: bez nawiasów z argumentami, bez kropki na początku, małe litery, bez „ — opis”.
  function normNazwy(t) {
    return String(t || '').replace(/<[^>]+>/g, '').replace(/\s+[—–-]\s+.*$/, '').replace(/\(.*$/s, '').replace(/^\./, '').trim().toLowerCase();
  }
  // Czy hasło JUŻ JEST: dokładne dopasowanie nazwy / tytułu / id w CELLS (leksykon, kompendium, analiza + Słownik parametrów sp-/sa-).
  // Zwraca listę trafień, najlepsze pierwsze: { c, jak: 'nazwa' | 'koncowka' | 'id', podnosny, slownikPar }.
  function znajdzIstniejace(q) {
    const C = (typeof CELLS !== 'undefined') ? CELLS : [];
    const n = normNazwy(q);
    if (n.length < 2) return [];
    const slug = n.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const bezKropki = !/\./.test(n);
    const wyn = [], byl = new Set();
    for (const c of C) {
      if (!c || !c.id || !(c.type === 'metoda' || c.type === 'koncept')) continue;
      if (/^s[pa]-g-/.test(c.id) || c.id === 'auto-dopisane') continue;   // nagłówki grup, nie hasła
      const nz = normNazwy(c.nazwa || c.title || '');
      let jak = null;
      if (nz && nz === n) jak = 'nazwa';
      else if (bezKropki && nz && nz.split('.').pop() === n && /\./.test(nz)) jak = 'koncowka';   // „barplot” ↔ „sns.barplot”
      else if (/^s[pa]-/.test(c.id) && slug && (c.id === 'sp-' + slug || c.id === 'sa-' + slug)) jak = 'id';
      else if (slug && slug.length >= 3 && (c.id === slug || c.id.endsWith('-' + slug)) && !/-\d+$/.test(c.id)) jak = 'id';
      if (!jak) continue;
      const k = c.tab + '|' + c.id; if (byl.has(k)) continue; byl.add(k);
      wyn.push({ c, jak, podnosny: podnosnyTyp(c), slownikPar: /^s[pa]-/.test(c.id) });
    }
    const waga = x => ({ nazwa: 0, id: 1, koncowka: 2 }[x.jak] * 10 + (x.slownikPar ? 1 : 0) + (x.podnosny ? 0 : 5) + (x.c.tab === 'leksykon' ? 0 : 0.5));
    return wyn.sort((a, b) => waga(a) - waga(b));
  }
  // Ludzkie zdanie o celu głównym (podsumowanie „Proponuję: …”).
  const NAZWY_BIBL = { sns: 'seaborn', plt: 'matplotlib', ax: 'matplotlib', pd: 'pandas', df: 'pandas', s: 'pandas', np: 'NumPy', sklearn: 'scikit-learn', stats: 'SciPy' };
  function opisFunkcji(lista, ile) {
    const n = ile === undefined ? (lista || []).length : ile;
    const pref = [...new Set((lista || []).map(f => String(f).split('.')[0]))];
    const bibl = pref.length === 1 && NAZWY_BIBL[pref[0]] ? ' ' + NAZWY_BIBL[pref[0]] : '';
    return n + (n === 1 ? ' funkcji' : ' funkcjach') + bibl;
  }
  const STANDARD = 'STANDARD KOMPENDIUM (obowiązkowy): '
    + '1) najpierw SENS prostymi słowami (jak dla 10-latka, każdy skrót rozwinięty) — bez nagłówka „po ludzku”; '
    + '2) przykład CZYSTY: małe dane (najlepiej kilka liczb / krótka lista), bez komentarza przy każdej linijce (najwyżej 1–2 komentarze przy rzeczach nieoczywistych), objaśnienia idą do opisu, nie do kodu; '
    + '3) kod musi działać w matplotlib 3.5, pandas 2.2, numpy 1.26, scikit-learn 1.4, scipy 1.12, seaborn 0.13 (np. bar_label fmt TYLKO "%.1f", nie "{:.1f}"; subplots bez layout=…); '
    + '4) przy wykresach pole „wynik” PUSTE (wynikiem jest obrazek), przy liczbach — dokładny wynik uruchomienia; '
    + '5) pułapka (jeśli istnieje) jednym zdaniem; 6) tylko oficjalna dokumentacja, własnymi słowami; '
    + '7) w prozie cudzysłów WYŁĄCZNIE „…” — nigdy znak " w prozie (psuje JSON); '
    + '8) jeśli przykład potrzebuje ramki z danymi, użyj danych kompendium: ramka rachunki z kolumnami kwota (liczba), napiwek (liczba), osoby (1–5), '
    + 'dzien (wartości DOKŁADNIE "pt", "sob", "ndz"), pora (wartości DOKŁADNIE "obiad", "kolacja") — nie wymyślaj innych wartości (np. "Lunch"); '
    + '9) karta „także” typu trik pokazuje INNE zastosowanie albo NOWĄ rzecz niż hasło główne (inna sytuacja, inny kontekst użycia) — nie powtarza tej samej pułapki ani tego samego przykładu co hasło główne; jeśli nie ma nic nowego do pokazania, nie dodawaj karty triku. ';

  // RAG: pełna treść najbliższych wpisów (wzór stylu + „nie dubluj” + cele linków ⟳).
  function tekstHtml(h) { const d = document.createElement('div'); d.innerHTML = h || ''; return (d.textContent || '').replace(/\s+/g, ' ').trim(); }
  async function kontekstRAG(traf, kontekst) {
    const ids = [];
    const wez = [];
    (traf || []).filter(t => t.score >= 0.45).slice(0, 3).forEach(t => wez.push({ id: t.id, tab: t.tab }));
    if (kontekst && kontekst.rodzic) wez.unshift({ id: kontekst.rodzic, tab: null });
    for (const w of wez) {
      let c = (typeof CELLS !== 'undefined') ? CELLS.find(x => x.id === w.id && (!w.tab || x.tab === w.tab)) : null;
      if (c && !(c.regula || c.intro) && window.LOADER && LOADER.wczytajTab) {
        try { await LOADER.wczytajTab(c.tab); if (typeof wtopPelneKomorki === 'function') wtopPelneKomorki(); } catch (e) {}
        c = CELLS.find(x => x.id === w.id && x.tab === c.tab) || c;
      }
      if (!c) continue;
      ids.push({
        id: c.id, tab: c.tab, nazwa: c.nazwa || c.title || c.id,
        regula: c.regula || tekstHtml(c.intro).slice(0, 300),
        opis: tekstHtml(c.opis).slice(0, 400), przyklad: (c.przyklad || '').slice(0, 500), rodzic: !!(kontekst && c.id === kontekst.rodzic)
      });
    }
    return ids;
  }
  // ===== MIEJSCE NOWEGO WPISU (9.10): auto-autor SAM ustala, gdzie wpis stanie — bez pytania użytkownika =====
  // pojęcie → za najbliższym hasłem Słownika pojęć; trik → za najbliższym trikiem; funkcja → za najbliższą metodą
  // Leksykonu (ten sam koncept). Najpierw lista najbliższych wpisów z RAG, potem wyszukiwarka znaczeniowa,
  // na końcu dopasowanie po słowach. Nic pewnego → null (wpis trafi do rezerwy „Dopisane”).
  function kandydaciMiejsca(typ) {
    const C = (typeof CELLS !== 'undefined') ? CELLS : [];
    const wyn = [];
    const sek = {}, pod = {};   // tab -> bieżąca sekcja / podsekcja
    for (const c of C) {
      if (!c || !c.id) continue;
      if (c.type === 'section' && c.level === 1) { sek[c.tab] = c; pod[c.tab] = null; continue; }
      if (c.type === 'subsection') { pod[c.tab] = c; continue; }
      const s = sek[c.tab], p = pod[c.tab];
      if (!s) continue;
      if (typ === 'pojecie' && c.tab === 'kompendium' && s.id === 'slownik-pojec' && c.type === 'koncept')
        wyn.push({ c, gdzie: ['Słowniku pojęć', p && p.title], tytul: c.title });
      else if (typ === 'trik' && c.tab === 'kompendium' && s.id === 'triki-wzorce' && c.type === 'koncept')
        wyn.push({ c, gdzie: ['Trikach', p && p.title], tytul: c.title });
      else if (typ === 'metoda' && c.tab === 'leksykon' && c.type === 'metoda' && c.koncept)
        wyn.push({ c, gdzie: ['Leksykonie', s.title, p && p.title], tytul: c.nazwa || c.title || c.id });
    }
    return wyn;
  }
  function tokenyMiejsca(t) {
    return String(t || '').replace(/<[^>]+>/g, ' ').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l')
      .split(/[^a-z0-9_]+/).filter(w => w.length >= 4 && !/^(oraz|albo|jest|przy|ktor|jako|tylko|takze|wartosc|wartosci|dane|danych|kolumn|kolumna|liczba|wynik|print|zwraca|problem|regula|przyklad)/.test(w)).map(w => w.slice(0, 6));
  }
  async function ustalMiejsce(wpis, rag) {
    const typ = wpis && wpis.type === 'metoda' ? 'metoda' : (wpis && (wpis.type === 'pojecie' || wpis.type === 'trik') ? wpis.type : null);
    if (!typ) return null;
    const kand = kandydaciMiejsca(typ);
    if (!kand.length) return null;
    const poId = new Map(kand.map(k => [k.c.tab + '|' + k.c.id, k]));
    const tytulW = wpis.nazwa || wpis.title || '';
    const tekstW = [tytulW, wpis.regula, wpis.problem, tekstHtml(wpis.intro || ''), tekstHtml(wpis.opis || '')].filter(Boolean).join('. ');
    let traf = null, podstawa = '';
    // 1) najbliższe wpisy z RAG (te same, które Claude dostał jako wzór) — pierwszy właściwego rodzaju
    for (const r of (rag || [])) { const k = poId.get(r.tab + '|' + r.id); if (k && !r.rodzic) { traf = k; podstawa = 'najbliższy wpis z wyszukiwania (RAG)'; break; } }
    // 2) wyszukiwarka znaczeniowa — najbliższy wpis właściwego rodzaju
    if (!traf && window.WyszSemantyczna && WyszSemantyczna.dopasuj) {
      try {
        const wyn = await WyszSemantyczna.dopasuj(tekstW.slice(0, 300), 60);
        const t = wyn.find(x => x.score >= 0.45 && poId.has(x.tab + '|' + x.id));
        if (t) { traf = poId.get(t.tab + '|' + t.id); podstawa = 'wyszukiwarka znaczeniowa (podobieństwo ' + t.score.toFixed(2) + ')'; }
      } catch (e) { /* brak wektorów / serwera — dalej po słowach */ }
    }
    // 3) po słowach (TF-IDF: tytuł ×3 + treść z indeksu wyszukiwarki); dla funkcji bonus za tę samą bibliotekę (np. / pd. / sns.)
    if (!traf) {
      const I = window.INDEKS_WYSZUKIWARKI || [];
      const tresc = new Map(I.map(w => [w.tab + '|' + w.id, w.tresc || '']));
      const dok = kand.map(k => { const t = tokenyMiejsca((k.tytul + ' ').repeat(3) + String(tresc.get(k.c.tab + '|' + k.c.id) || '').slice(0, 400)); return { k, tf: t.reduce((m, w) => (m[w] = (m[w] || 0) + 1, m), {}), tyt: new Set(tokenyMiejsca(k.tytul)) }; });
      const df = {}; dok.forEach(d => Object.keys(d.tf).forEach(w => { df[w] = (df[w] || 0) + 1; }));
      const N = dok.length + 1, idf = w => Math.log(N / (1 + (df[w] || 0))) + 1;
      const wek = tf => { const v = {}; let n = 0; Object.keys(tf).forEach(w => { v[w] = (1 + Math.log(tf[w])) * idf(w); n += v[w] * v[w]; }); n = Math.sqrt(n) || 1; Object.keys(v).forEach(w => { v[w] /= n; }); return v; };
      const qt = tokenyMiejsca((tytulW + ' ').repeat(3) + tekstW);
      const q = wek(qt.reduce((m, w) => (m[w] = (m[w] || 0) + 1, m), {}));
      const tytQ = new Set(tokenyMiejsca(tytulW));
      const bibl = typ === 'metoda' ? (/^([A-Za-z_]+)\./.exec(tytulW.trim()) || [])[1] : null;
      let best = null;
      for (const d of dok) {
        const v = wek(d.tf);
        let s = 0; Object.keys(q).forEach(w => { if (v[w]) s += q[w] * v[w]; });
        if ([...tytQ].some(w => d.tyt.has(w))) s += 0.1;
        if (bibl && String(d.k.tytul).startsWith(bibl + '.')) s += 0.05;
        if (!best || s > best.s) best = { s, k: d.k };
      }
      if (best && best.s >= 0.15) { traf = best.k; podstawa = 'dopasowanie po słowach (' + best.s.toFixed(2) + ')'; }
    }
    if (!traf) return null;
    const c = traf.c;
    const miejsce = { po: c.id, tab: c.tab };
    if (typ === 'metoda') miejsce.koncept = c.koncept;
    const sciezka = traf.gdzie.filter(Boolean);
    miejsce.opis = 'w ' + sciezka[0] + (sciezka.length > 1 ? ' → ' + sciezka.slice(1).join(' → ') : '') + ', za „' + traf.tytul + '”';
    return { miejsce, podstawa };
  }

  function budujPromptWpisu(q, rag, rodzaj, funkcje) {
    if (rodzaj && rodzaj !== 'funkcja') return budujPromptRodzaj(q, rag, rodzaj, funkcje || []);
    const wzorce = rag.length
      ? ' POWIĄZANE WPISY, które JUŻ SĄ w kompendium (NIE powtarzaj ich treści; potraktuj je jako wzór stylu i formatu): '
        + rag.map(r => JSON.stringify({ id: r.id, nazwa: r.nazwa, regula: r.regula, opis: r.opis, przyklad: r.przyklad })).join(' | ') + '. '
        + (rag.some(r => r.rodzic) ? 'Zgłoszenie przyszło z łańcucha pojęć: brakujący wpis prowadzi DALEJ od pojęcia „' + rag.find(r => r.rodzic).nazwa + '” — w regule albo opisie nazwij ten związek jednym zdaniem. ' : '')
        + 'Dodaj pole "podobne": lista (max 3) obiektów {"id": "<id z POWIĄZANYCH>", "roznica": "czym się różni — kilka słów"}; używaj WYŁĄCZNIE id z listy powyżej. '
      : ' Dodaj pole "podobne": [] (brak powiązanych wpisów). ';
    return 'Jesteś współautorem lokalnego kompendium Python/analiza danych/ML. '
      + 'Przygotuj DOKŁADNIE JEDEN wpis leksykonu dla pojęcia/funkcji: "' + q + '". '
      + 'Korzystaj WYŁĄCZNIE z oficjalnej dokumentacji (docs.python.org, numpy.org, pandas.pydata.org, scikit-learn.org, matplotlib.org, seaborn.pydata.org, sqlite.org, scipy.org) — nie z blogów; NIE kopiuj cudzej prozy, pisz własnymi słowami. '
      + STANDARD
      + 'POLA: regula = definicja JEDNYM zdaniem; opis = <p>sens 1–2 zdania</p><ul> z najważniejszymi parametrami („parametr — co znaczy; więcej → co się dzieje”) i ewentualną pułapką </ul>; '
      + 'przyklad = najkrótszy kod TYLKO dla tej funkcji, dane dobrane tak, by wynik różnił się od wejścia; wynik = dokładny wynik uruchomienia (pusty przy wykresie). '
      + wzorce
      + 'Odpowiedz PO POLSKU i zwróć TYLKO obiekt JSON (bez ```), w formacie: '
      + '{"type":"metoda","nazwa":"krótka nazwa","regula":"…","opis":"<ul><li>parametr — co znaczy</li></ul>","przyklad":"…","wynik":"…","podobne":[{"id":"…","roznica":"…"}]}. '
      + 'W prozie cudzysłów to WYŁĄCZNIE para „…” (otwierający U+201E, zamykający U+201D) — NIGDY zwykły znak " w prozie, bo psuje JSON. Kod ma być czysty (bez zbędnych operacji).';
  }

function budujPromptRodzaj(q, rag, rodzaj, funkcje) {
    const kontekst = rag.length ? ' Istniejące wpisy (NIE powtarzaj, wzór stylu): ' + rag.map(r => JSON.stringify({ id: r.id, nazwa: r.nazwa, regula: r.regula })).join(' | ') + '. ' : '';
    const pocz = 'Jesteś współautorem lokalnego kompendium Python / analiza danych / ML. ' + STANDARD + kontekst + 'Odpowiedz PO POLSKU i zwróć TYLKO obiekt JSON (bez ```). ';
    if (rodzaj === 'parametr') return pocz
      + 'Prośba dotyczy PARAMETRU (argumentu funkcji): „' + q + '”. Ustal, o jaki parametr chodzi (jedna nazwa). '
      + (funkcje.length ? 'W kompendium występuje w funkcjach: ' + funkcje.map(f => f.fn).join(', ') + '. ' : '')
      + 'Format: {"type":"parametr","nazwa":"nazwa_parametru","co":"co robi — 1–2 zdania","tabela":[["wartość","efekt","kiedy / co robisz"]],'
      + '"pulapka":"jedno zdanie albo pusty","podobne":["inny_parametr"],"uzycie":"JEDNA linijka kodu: funkcja(…, parametr=wartość) z parametrami do pary",'
      + '"funkcje":["nazwa funkcji, w której działa"],"dopisek":"jedno zdanie do listy parametrów w tych funkcjach"}. Tabela 2–4 wiersze; pierwsza kolumna = SAMA wartość dokładnie tak, jak się ją wpisuje w kodzie (np. \"Set2\", [\"red\", \"blue\"], {\"pt\": \"red\"}, None), najwyżej 30 znaków, bez opisu i bez „np.” — opis idzie do kolumny „efekt”.';
    if (rodzaj === 'atrybut') return pocz
      + 'Prośba dotyczy ATRYBUTU (bez nawiasów, obiekt.atrybut): „' + q + '”. '
      + 'Format: {"type":"atrybut","nazwa":"nazwa","co":"co zawiera — 1–2 zdania","kiedy":"zawsze / po fit","ma":"jakie obiekty go mają","pulapka":"jedno zdanie albo pusty","przyklad":"krótki kod","wynik":"wynik"}.';
    if (rodzaj === 'pojecie') return pocz
      + 'Prośba dotyczy POJĘCIA (hasło słownika, nie funkcja): „' + q + '”. '
      + 'Format: {"type":"pojecie","nazwa":"Nazwa hasła","intro":"<p>sens prostymi słowami, przykład z życia</p><p>jak to wygląda w danych / w kodzie (nazwy funkcji w <code>…</code>)</p>"}. 2–4 akapity, bez wzorów (najwyżej jeden prosty).';
    return pocz
      + 'Prośba dotyczy TRIKU / PUŁAPKI: „' + q + '”. '
      + 'Format: {"type":"trik","nazwa":"krótki tytuł","problem":"na czym polega pułapka — 1–2 zdania","regula":"co robić — jedno zdanie","przyklad":"krótki kod pokazujący poprawny sposób","wynik":"wynik"}.';
  }

  function parsujJSON(txt) {
    let s = String(txt || '').trim();
    s = s.replace(/```[a-zA-Z]*\s*/g, '').replace(/```/g, '').trim();
    const a = s.indexOf('{'), b = s.lastIndexOf('}');
    if (a < 0 || b < 0) return null;
    let js = s.slice(a, b + 1);
    try { return JSON.parse(js); } catch (e) {
      js = js.replace(/„([^"„”\n]{0,300}?)"/g, '„$1”');
      try { return JSON.parse(js); } catch (e2) { return null; }
    }
  }
  function parsujWpis(txt, rag) {
    let s = String(txt || '').trim();
    // Zdejmij ograniczniki markdown (```json … ``` / ``` … ```), które Claude często dokłada.
    s = s.replace(/```[a-zA-Z]*\s*/g, '').replace(/```/g, '').trim();
    const a = s.indexOf('{'), b = s.lastIndexOf('}');
    if (a < 0 || b < 0) return null;
    let obj;
    let js = s.slice(a, b + 1);
    try { obj = JSON.parse(js); } catch (e) {
      // Najczęstszy błąd modelu: polski cudzysłów zamknięty zwykłym " („Ascending" to…) → rozrywa JSON.
      js = js.replace(/„([^"„”\n]{0,300}?)"/g, '„$1”');
      try { obj = JSON.parse(js); } catch (e2) { return null; }
    }
    if (obj && obj.type && obj.type !== 'metoda' && obj.nazwa) return obj;   // auto-autor v2: parametr / atrybut / pojecie / trik
    if (!obj || !obj.regula || !obj.nazwa) return null;
    const slug = (obj.nazwa || 'wpis').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
    // ⟳ Podobne / różnica — tylko do wpisów, które naprawdę istnieją (z listy RAG), jak w reszcie kompendium.
    const znane = {}; (rag || []).forEach(r => { znane[r.id] = r; });
    const pod = (Array.isArray(obj.podobne) ? obj.podobne : []).filter(x => x && znane[x.id]).slice(0, 3);
    let opis = obj.opis || '';
    if (pod.length) {
      opis += '<p><strong>⟳ Podobne / różnica:</strong> ' + pod.map(x => '<a class="analiza-xlink" data-id="' + x.id + '"><code>' + aaEsc(znane[x.id].nazwa) + '</code></a>'
        + (x.roznica ? ' — ' + aaEsc(String(x.roznica)) : '')).join('; ') + '.</p>';
    }
    return {
      tab: 'kompendium', type: 'metoda', id: 'metoda-auto-' + (slug || 'wpis'),
      koncept: 'auto-dopisane', nazwa: obj.nazwa, regula: obj.regula,
      opis: opis, przyklad: obj.przyklad || '', wynik: obj.wynik || '',
      takze: Array.isArray(obj.takze) ? obj.takze : [],
      dowod_pulapki: obj.dowod_pulapki || null
    };
  }

// Podgląd wpisów v2 (parametr / atrybut / pojęcie / trik) — tak, jak będą wyglądać na stronie.
  function podgladRodzaju(w) {
    const t = x => aaEsc(x || '');
    if (w.type === 'parametr') return '<div class="cell koncept"><div class="koncept-naglowek">' + t(w.nazwa) + '</div><div class="koncept-intro">'
      + '<p class="sp-meta">parametr · Słownik parametrów</p><p>' + t(w.co) + '</p>'
      + (w.uzycie ? '<p><b>Jak użyć:</b></p><ul class="sp-uzycie"><li><code>' + t(w.uzycie) + '</code></li></ul>' : '')
      + (Array.isArray(w.tabela) && w.tabela.length ? '<div class="mc-wrap"><table class="mc-tab"><tr><th>wartość</th><th>efekt</th><th>przykład / co robisz</th></tr>' + w.tabela.map(r => '<tr>' + (Array.isArray(r) ? r : [r]).map(x => '<td>' + aaEsc(x === null ? 'None' : x === true ? 'True' : x === false ? 'False' : x) + '</td>').join('') + '</tr>').join('') + '</table></div>' : '')
      + (w.pulapka ? '<p>⚠️ <b>Pułapka:</b> ' + t(w.pulapka) + '</p>' : '')
      + (w.dopisek ? '<p><b>Dopisek we wpisach funkcji</b> (' + t((w.funkcje || []).join(', ')) + '):</p><ul><li>' + t(w.dopisek) + '</li></ul>' : '')
      + '</div></div>';
    if (w.type === 'atrybut') return '<div class="cell koncept"><div class="koncept-naglowek">' + t(w.nazwa) + '</div><div class="koncept-intro">'
      + '<p class="sp-meta">atrybut · dostępny: ' + t(w.kiedy) + '</p><p>' + t(w.co) + '</p><p><b>Ma go:</b> ' + t(w.ma) + '</p>'
      + (w.pulapka ? '<p>⚠️ <b>Pułapka:</b> ' + t(w.pulapka) + '</p>' : '') + (w.przyklad ? '<pre class="kod-statyczny">' + t(w.przyklad) + '</pre>' : '') + '</div></div>';
    if (w.type === 'pojecie') return '<div class="cell koncept"><div class="koncept-naglowek">' + t(w.nazwa) + '</div><div class="koncept-intro">' + (w.intro || '') + '</div></div>';
    return '<div class="cell koncept"><div class="koncept-naglowek">' + t(w.nazwa) + '</div><div class="koncept-intro"><p><b>Problem:</b> ' + t(w.problem) + '</p><p><b>Reguła:</b> ' + t(w.regula) + '</p>'
      + (w.przyklad ? '<pre class="kod-statyczny">' + t(w.przyklad) + '</pre>' : '') + '</div></div>';
  }

  // ===== ZŁOTY STANDARD: kontrola przed zapisem =====
  // 1) uruchomienie (przykład / „Jak użyć” / dowód pułapki) z łapaniem ostrzeżeń, 2) wynik = faktyczny wynik,
  // 3) pułapka potwierdzona kodem, 4) reguły formy (bez AI). Recenzent (AI) dostaje te FAKTY jako prawdę.
  const PRELUDIUM = 'import numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nimport seaborn as sns\n'
    + 'rng = np.random.default_rng(0)\nrachunki = pd.DataFrame({"kwota": rng.gamma(4, 5, 60), "dzien": rng.choice(["pt", "sob", "ndz"], 60), "pora": rng.choice(["obiad", "kolacja"], 60), "osoby": rng.integers(1, 6, 60)})\n'
    + 'rachunki["napiwek"] = rachunki["kwota"] * 0.15\ndf = rachunki\nfig, ax = plt.subplots()\n';
  const OSTRZ_ZLE = /^(FutureWarning|DeprecationWarning|PendingDeprecationWarning|SettingWithCopyWarning|RuntimeWarning)/;
  async function uruchomAA(kod) {
    const py = await (typeof pyodideReadyPromise !== 'undefined' ? pyodideReadyPromise : window.pyodideReadyPromise);
    if (/sklearn/.test(kod) && typeof zapewnijSklearn === 'function') await zapewnijSklearn(py);
    if (/statsmodels/.test(kod) && typeof zapewnijStatsmodels === 'function') await zapewnijStatsmodels(py);
    py.globals.set('_aa_kod', kod);
    const j = py.runPython([
      'import io, contextlib, warnings, json',
      '_aa_o = io.StringIO(); _aa_e = None',
      'with warnings.catch_warnings(record=True) as _aa_ww:',
      '    warnings.simplefilter("always")',
      '    try:',
      '        with contextlib.redirect_stdout(_aa_o):',
      '            exec(compile(_aa_kod, "<auto-autor>", "exec"), {})',
      '    except Exception as _aa_ex:',
      '        _aa_e = type(_aa_ex).__name__ + ": " + str(_aa_ex)',
      '_aa_w = list(dict.fromkeys(x.category.__name__ + ": " + str(x.message)[:220] for x in _aa_ww if "font" not in str(x.message).lower() and "itertools" not in str(x.message)))',
      'try:',
      '    import matplotlib.pyplot as _aa_plt; _aa_plt.close("all")',
      'except Exception:',
      '    pass',
      'json.dumps({"blad": _aa_e, "out": _aa_o.getvalue(), "ostrz": _aa_w})'].join('\n'));
    return JSON.parse(j);
  }
  let _wersjeAA = null;
  async function wersjeAA() {
    if (_wersjeAA) return _wersjeAA;
    try {
      const py = await (typeof pyodideReadyPromise !== 'undefined' ? pyodideReadyPromise : window.pyodideReadyPromise);
      _wersjeAA = py.runPython('import numpy, pandas, matplotlib, seaborn\n", ".join(m.__name__ + " " + m.__version__ for m in (numpy, pandas, matplotlib, seaborn))');
    } catch (e) { _wersjeAA = 'matplotlib 3.5, pandas 2.2, numpy 1.26, seaborn 0.13'; }
    return _wersjeAA;
  }
  const normWyn = t => String(t || '').replace(/\r/g, '').split('\n').map(l => l.replace(/\s+$/, '')).join('\n').trim();
  const prozaAA = t => String(t || '').replace(/<pre[\s\S]*?<\/pre>/g, ' ').replace(/<code>[\s\S]*?<\/code>/g, ' ').replace(/<[^>]+>/g, ' ');
  const SKROTY_OK = new Set(['SQL', 'CSV', 'JSON', 'HTML', 'ML', 'DA', 'API', 'URL', 'OK', 'ID', 'PDF', 'RGB', 'HEX', 'XY', 'NaN', 'UTF']);
  function formaWpisu(w) {
    const u = [];
    const pola = ['regula', 'co', 'pulapka', 'problem', 'dopisek', 'tekst', 'opis', 'intro', 'kiedy', 'ma'];
    const proza = pola.map(k => prozaAA(w[k])).join(' ')
      + (Array.isArray(w.tabela) ? ' ' + w.tabela.map(r => (r || []).slice(1).join(' ')).join(' ') : '');
    pola.forEach(k => { if (w[k] && /"/.test(prozaAA(w[k]))) u.push('zwykły cudzysłów " w prozie (pole „' + k + '”) — w prozie tylko „…”'); });
    if (/po ludzku/i.test(proza)) u.push('nagłówek/zwrot „po ludzku” — sens ma być od razu, bez tego nagłówka');
    if (w.regula && String(w.regula).replace(/\b(np|itp|itd|tzn|tj|m\.in|ok)\./gi, '').split(/[.!?](?:\s|$)/).filter(x => x.trim()).length > 1) u.push('reguła ma więcej niż jedno zdanie');
    if (Array.isArray(w.tabela)) w.tabela.forEach(r => {
      const v = String((r || [])[0] || '').trim();
      const kod = /^(["'\[{(]|-?\d|None$|True$|False$|[A-Za-z_][\w.]*\s*\()/.test(v);
      if (!kod && /^[A-Za-z_]\w*$/.test(v)) u.push('wartość „' + v + '” bez cudzysłowu — w kodzie to byłaby nazwa zmiennej (np. „\"' + v + '\"”)');
      else if (!kod || /\bnp\.|[ąćęłńóśźż]/i.test(v)) u.push('kolumna „wartość” ma opis zamiast samej wartości z kodu: „' + v.slice(0, 40) + '” — opis idzie do „efekt”');
    });
    if (w.type === 'parametr' && Array.isArray(w.tabela) && (w.tabela.length < 2 || w.tabela.length > 4)) u.push('tabela wartości ma ' + w.tabela.length + ' wierszy (standard: 2–4)');
    if (w.przyklad && String(w.przyklad).split('\n').filter(l => l.trim()).length > 12) u.push('przykład ma ponad 12 linijek — standard: najkrótszy kod tylko dla tej rzeczy');
    if (w.przyklad && (String(w.przyklad).match(/#/g) || []).length > 2) u.push('w przykładzie ponad 2 komentarze — objaśnienia idą do opisu, nie do kodu');
    const widziane = new Set();
    (proza.match(/\b[A-Z][A-Z0-9]{1,5}\b/g) || []).forEach(sk => {
      if (SKROTY_OK.has(sk) || widziane.has(sk)) return; widziane.add(sk);
      const esc = sk.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      if (!new RegExp(esc + '\\s*[(—–-]|\\(\\s*' + esc + '\\s*\\)').test(proza)) u.push('skrót „' + sk + '” bez rozwinięcia przy pierwszym użyciu');
    });
    return u;
  }
  // Zwraca { uwagi (łamią standard), info (poprawki automatyczne), fakty (dla recenzenta) }. Może POPRAWIĆ w.wynik na faktyczny.
  // podmienId: tryb „Podnieś istniejący” — wpis o tym id to TEN SAM wpis (nie duplikat).
  async function kontrolaWpisu(w, podmienId) {
    const uwagi = [], info = [], fakty = {};
    const nazwa = (w.nazwa || '').trim();
    const C = (typeof CELLS !== 'undefined') ? CELLS : [];
    const podnoszeSlownik = !!podmienId && /^s[pa]-/.test(podmienId);   // podniesienie hasła Słownika parametrów — to samo hasło, nie dubel
    if (w.type === 'parametr' && !podnoszeSlownik && C.some(c => /^sp-/.test(c.id) && c.title === nazwa)) uwagi.push('parametr „' + nazwa + '” JUŻ jest w Słowniku parametrów');
    if (w.type === 'atrybut' && !podnoszeSlownik && C.some(c => /^sa-/.test(c.id) && (c.title || '').replace(/^\./, '') === nazwa.replace(/^\./, ''))) uwagi.push('atrybut „' + nazwa + '” JUŻ jest w Słowniku parametrów');
    if ((!w.type || w.type === 'metoda' || w.type === 'pojecie') && C.some(c => c.id !== podmienId && (c.nazwa || c.title || '').trim().toLowerCase() === nazwa.toLowerCase())) uwagi.push('wpis o nazwie „' + nazwa + '” już istnieje');
    (String(w.opis || '') + String(w.intro || '')).replace(/data-id="([^"]+)"/g, (m, id) => { if (!C.some(c => c.id === id)) uwagi.push('link do nieistniejącego wpisu: ' + id); });
    const kodWsz = String(w.przyklad || '') + '\n' + String(w.uzycie || '');
    if (/\bfmt\s*=\s*["']\{/.test(kodWsz)) uwagi.push('fmt="{…}" nie działa w matplotlib 3.5 — użyj "%.1f"');
    if (/layout\s*=\s*["']constrained/.test(kodWsz)) uwagi.push('layout="constrained" nie działa w matplotlib 3.5 — constrained_layout=True');
    const ostrzUwagi = (gdzie, r) => (r.ostrz || []).filter(x => OSTRZ_ZLE.test(x)).forEach(x => uwagi.push(gdzie + ' daje ostrzeżenie — ' + x));
    try {
      if (String(w.przyklad || '').trim()) {
        const zPrel = w.type && w.type !== 'metoda';   // trik / atrybut / pojęcie: kod statyczny, gotowe np, pd, plt, sns, rachunki
        const r = await uruchomAA((zPrel ? PRELUDIUM : '') + w.przyklad); fakty.przyklad = r;
        if (r.blad) uwagi.push('przykład nie działa: ' + r.blad);
        else {
          ostrzUwagi('przykład', r);
          const fakt = normWyn(r.out), podany = normWyn(w.wynik);
          if (fakt !== podany && !(podany === '' && fakt === '')) {
            info.push(podany ? '✎ wynik poprawiony na faktyczny (Claude podał inny)' : '✎ wynik uzupełniony faktycznym wydrukiem');
            w.wynik = r.out.replace(/\s+$/, '');
          }
          if (fakt && normWyn(w.przyklad).includes(fakt)) uwagi.push('wynik jest taki sam jak dane w kodzie — standard: dane dobrane tak, by wynik różnił się od wejścia');
        }
      }
      if (String(w.uzycie || '').trim()) {
        const r = await uruchomAA(PRELUDIUM + w.uzycie); fakty.uzycie = r;
        if (r.blad && /^NameError/.test(r.blad) && !/\b(rachunki|df)\b/.test(w.uzycie)) info.push('linijka „Jak użyć” nie sprawdzona (używa danych spoza ramki rachunki): ' + r.blad);
        else if (r.blad) uwagi.push('linijka „Jak użyć” (na danych rachunki) nie działa: ' + r.blad);
        else ostrzUwagi('linijka „Jak użyć”', r);
      }
      const d = w.dowod_pulapki;
      const maPulapke = !!(w.pulapka || w.problem || /pułapk/i.test(String(w.opis || '')));
      if (d && String(d.kod || '').trim()) {
        const r = await uruchomAA(PRELUDIUM + d.kod); fakty.dowod_pulapki = Object.assign({ kod: d.kod, oczekiwany_wydruk: d.wydruk || '', oczekiwane_ostrzezenie: d.ostrzezenie || '' }, r);
        const zleWyd = d.wydruk && normWyn(r.out) !== normWyn(d.wydruk);
        const zleOstrz = d.ostrzezenie && !(r.ostrz || []).some(x => x.indexOf(d.ostrzezenie) === 0) && normWyn(r.out).indexOf(d.ostrzezenie) < 0;   // dowód mógł złapać ostrzeżenie sam i je wydrukować
        if (r.blad) uwagi.push('dowód pułapki nie działa: ' + r.blad + ' — pułapka niepotwierdzona');
        else if (zleWyd || zleOstrz) uwagi.push('pułapka NIEPOTWIERDZONA: ' + (zleWyd ? 'oczekiwano wydruku „' + normWyn(d.wydruk) + '”, wyszło „' + normWyn(r.out) + '”' : '')
          + (zleWyd && zleOstrz ? '; ' : '') + (zleOstrz ? 'oczekiwano ' + d.ostrzezenie + ', ostrzeżenia: ' + ((r.ostrz || []).join(' | ') || 'brak') : ''));
        else info.push('✓ pułapka potwierdzona uruchomieniem');
      } else if (maPulapke) uwagi.push('pułapka bez dowodu (brak kodu, który ją pokazuje) — niesprawdzona');
    } catch (e) { uwagi.push('nie udało się uruchomić kodu: ' + (e.message || e)); }
    if (Array.isArray(w.tabela)) for (const r of w.tabela) {
      const v = String((r || [])[0] || '').trim();
      if (!/^[A-Za-z_][\w.]*$/.test(v) || /^(None|True|False)$/.test(v)) continue;
      try {
        const t = await uruchomAA(PRELUDIUM + 'print(repr(' + v + '))');
        if (t.blad && /^(NameError|AttributeError)/.test(t.blad)) { r[0] = '"' + v + '"'; info.push('✎ dopisano cudzysłów: ' + v + ' → "' + v + '" (w kodzie to tekst, nie nazwa)'); }
      } catch (e) {}
    }
    formaWpisu(w).forEach(x => uwagi.push(x));
    return { uwagi, info, fakty };
  }

  function dowodyHtml(fakty) {
    const lista = [];
    if (fakty.glowny && fakty.glowny.dowod_pulapki) lista.push(['główny', fakty.glowny.dowod_pulapki]);
    (fakty.takze || []).forEach(t => { if (t.fakty && t.fakty.dowod_pulapki) lista.push(['także: ' + t.gdzie, t.fakty.dowod_pulapki]); });
    return lista.map(([g, d]) => '<details class="aa-plan-podglad"><summary>dowód pułapki (' + aaEsc(g) + ') — kod i faktyczny wynik</summary>'
      + '<pre class="kod-statyczny">' + aaEsc(d.kod || '') + '</pre>'
      + '<div>oczekiwano: wydruk „' + aaEsc(normWyn(d.oczekiwany_wydruk)) + '”' + (d.oczekiwane_ostrzezenie ? ', ostrzeżenie ' + aaEsc(d.oczekiwane_ostrzezenie) : '') + '</div>'
      + '<div>wyszło: ' + (d.blad ? 'błąd ' + aaEsc(d.blad) : 'wydruk „' + aaEsc(normWyn(d.out)) + '”, ostrzeżenia: ' + aaEsc((d.ostrz || []).join(' | ') || 'brak')) + '</div></details>').join('');
  }
  // Klucze miejsc „takze” dla pola "miejsce" w uwagach recenzenta (z wpisu, który recenzuje).
  function miejscaRecenzji(surowy) {
    const k = [...new Set((Array.isArray(surowy && surowy.takze) ? surowy.takze : []).map(t => t && t.gdzie).filter(g => MIEJSCA[g]))];
    return k.length ? k.map(x => '\"' + x + '\"').join(', ') + ' (uwaga o kilku miejscach naraz albo o całości → \"glowny\")' : 'tu brak „takze”, więc zawsze \"glowny\"';
  }
  function budujPromptRecenzji(surowy, fakty, wersje) {
    return 'Jesteś RECENZENTEM wpisów lokalnego kompendium Python / analiza danych / ML. Twoim zadaniem jest wyłapać to, co łamie standard albo jest nieprawdą. '
      + STANDARD
      + 'LISTA KONTROLNA: 1) na początku SENS prostymi słowami (jak dla 10-latka), zero żargonu bez wyjaśnienia; 2) każdy skrót rozwinięty przy pierwszym użyciu; '
      + '3) fakty zgodne z WERSJAMI bibliotek użytkownika: ' + wersje + ' — szczególnie pułapki, ostrzeżenia i domyślne zachowanie; 4) przykład najkrótszy i czysty, wynik różny od wejścia; '
      + '5) parametry/tabela: każdy wiersz mówi, co się dzieje i kiedy tego użyć; 6) miejsca w „takze” nie kopiują głównego wpisu i naprawdę pasują do swojego miejsca (np. parametr to nie osobne pojęcie DA); '
      + '7) zgodność z oficjalną dokumentacją. '
      + 'FAKTY Z URUCHOMIENIA w przeglądarce użytkownika (to jest PRAWDA — ufaj im bardziej niż tekstowi wpisu; „ostrz” = ostrzeżenia, „out” = wydruk): ' + JSON.stringify(fakty) + '. '
      + 'WPIS DO SPRAWDZENIA: ' + JSON.stringify(surowy) + '. '
      + 'Zgłaszaj tylko realne problemy (nie drobiazgi stylu). Odpowiedz PO POLSKU i zwróć TYLKO obiekt JSON (bez ```): '
      + '{\"ok\":true albo false,\"uwagi\":[{\"tekst\":\"co jest źle i jak poprawić — jedno krótkie zdanie\",\"miejsce\":\"glowny\" (uwaga do głównego wpisu) albo klucz miejsca z „takze”, którego DOTYCZY TYLKO ta uwaga: ' + miejscaRecenzji(surowy) + ',\"dowod\":null albo {\"kod\":\"1–3 linijki (gotowe: np, pd, plt, sns, rachunki = df z kolumnami kwota, napiwek, osoby, dzien, pora; fig, ax)\",\"wydruk\":\"oczekiwany wydruk albo pusty\",\"ostrzezenie\":\"klasa ostrzeżenia albo pusty\",\"blad\":\"klasa wyjątku (np. ValueError) albo pusty\"}}]}. Bez poprawionej wersji — tylko uwagi (najwyżej 5). '
      + 'Każda uwaga o ZACHOWANIU kodu lub biblioteki (rzuca błąd, daje ostrzeżenie, zwraca X) MUSI mieć dowod — strona go uruchomi w wersjach użytkownika, a uwagę, której dowód się nie potwierdzi, ODRZUCI. Nie łap wyjątków ani ostrzeżeń w kodzie dowodu. Uwagi o języku, stylu i formie: dowod=null. '
      + 'W prozie cudzysłów WYŁĄCZNIE „…” — nigdy znak \" w prozie.';
  }
  function budujPromptPoprawki(surowy, uwagi, fakty, wersje) {
    return 'Jesteś współautorem lokalnego kompendium Python / analiza danych / ML. ' + STANDARD
      + 'Popraw WPIS tak, żeby usunąć WSZYSTKIE uwagi i nie zepsuć reszty. Wersje bibliotek użytkownika: ' + wersje + '. '
      + 'FAKTY Z URUCHOMIENIA (prawda): ' + JSON.stringify(fakty) + '. UWAGI: ' + JSON.stringify(uwagi) + '. WPIS: ' + JSON.stringify(surowy) + '. '
      + PROMPT_DOWOD
      + 'Zwróć TYLKO PEŁNY poprawiony obiekt wpisu w DOKŁADNIE tym samym formacie co WPIS (te same pola, razem z \"takze\" i \"dowod_pulapki\"), bez ``` i bez komentarza. W prozie cudzysłów WYŁĄCZNIE „…”.';
  }

  function pobierzWpisJSON(wpis) {
    const blob = new Blob([JSON.stringify(wpis, null, 1)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = (wpis.id || 'wpis') + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  // podnies (opcjonalnie): { stary: pełna komórka } — tryb „Podnieś istniejący wpis do standardu” (zapis PODMIENIA wpis).
  // ===== ⇧ PODNIEŚ ISTNIEJĄCY WPIS DO STANDARDU (8.10) =====
  // Ta sama ścieżka co nowy wpis (generowanie w tle → kontrola → recenzja → poprawki), ale zapis PODMIENIA
  // obiekt w pliku data/kompendium/** (bridge: /podmien-wpis, z kopią zapasową w data/auto/kopie/).
  const podnosnyTyp = c => !!c && !/^s[pa]-/.test(c.id) && (c.type === 'metoda' || c.type === 'koncept');
  // Hasło Słownika parametrów (sp-… / sa-…): plik autogenerowany — „podniesienie” = nowy opis hasła zapisany przez bridge
  // (data/auto/slownik-auto.json, a gdy hasło ma opis ręczny — nadpisanie w _radar/parametry_opisy.py), nie podmiana obiektu.
  const hasloSlownikaPar = pod => !!pod && /^s[pa]-/.test(pod.id || '');
  function rodzajPodniesienia(pod) {
    if (/^sp-/.test(pod.id || '')) return 'parametr';
    if (/^sa-/.test(pod.id || '')) return 'atrybut';
    return (pod.typ || pod.type) === 'metoda' ? 'funkcja' : (/^trik/.test(pod.id) ? 'trik' : 'pojecie');
  }
  function promptPodniesienia(stary) {
    if (hasloSlownikaPar(stary)) {
      const tekst = tekstHtml(stary.intro || '').slice(0, 6000);
      return ' TRYB: PODNIESIENIE ISTNIEJĄCEGO HASŁA SŁOWNIKA PARAMETRÓW DO ZŁOTEGO STANDARDU. To NIE jest nowe hasło — „' + (stary.title || stary.id) + '” już jest; poniżej jego OBECNA treść (tekst ze strony). '
        + 'Zachowaj to, co poprawne, popraw to, co łamie STANDARD (sens prostymi słowami, tabela wartości 2–4 wiersze, „Jak użyć”, pułapka z dowodem). Ta sama nazwa (' + (stary.title || '') + '). '
        + 'Listę „Gdzie występuje” strona zbuduje sama — nie przepisuj jej. OBECNE HASŁO: ' + tekst + ' ';
    }
    let js = JSON.stringify(stary);
    if (js.length > 12000) js = js.slice(0, 12000) + '…(ucięte)';
    return ' TRYB: PODNIESIENIE ISTNIEJĄCEGO WPISU DO ZŁOTEGO STANDARDU. To NIE jest nowy wpis — poniżej pełny OBECNY wpis (id „' + stary.id + '”), to Twój punkt wyjścia, nie pisz od zera. '
      + 'Zachowaj poprawne treści i WSZYSTKIE linki <a class="analiza-xlink" data-id="…"> z tymi samymi data-id (możesz je przenieść w inne zdanie, ale nie usuwaj i nie wymyślaj nowych id). '
      + 'Popraw to, co łamie STANDARD (sens na początku prostymi słowami, czysty krótki przykład, wynik zgodny z uruchomieniem, cudzysłowy „…”, rozwinięte skróty, pułapka z dowodem). '
      + 'NIE zmieniaj id ani przeznaczenia wpisu (to ta sama funkcja / to samo pojęcie). Pola obecnego wpisu spoza formatu (np. sterowanie, synonimy, na5) strona zachowa sama — zwróć tylko pola formatu podanego wyżej. '
      + 'OBECNY WPIS: ' + js + '. ';
  }
  // Nowe pola komórki do podmiany (bridge scala je ze starym obiektem; id/tab/type/koncept zostają stare).
  function komorkaPodmiany(w, pod) {
    const e = x => aaEsc(String(x || ''));
    if ((pod.typ || 'metoda') === 'metoda') return { nazwa: w.nazwa, regula: w.regula, opis: w.opis || '', przyklad: w.przyklad || '', wynik: w.wynik || '' };
    if (w.type === 'trik') return { title: w.nazwa, intro: '<p><b>Problem:</b> ' + e(w.problem) + '</p><p><b>Reguła:</b> ' + e(w.regula) + '</p>' + (w.przyklad ? '<pre class="kod-statyczny">' + e(w.przyklad) + '</pre>' : '') };
    return { title: w.nazwa, intro: w.intro || '' };
  }
  async function pelnaKomorka(tab, id) {
    try { if (window.LOADER && LOADER.wczytajTab) await LOADER.wczytajTab(tab); if (typeof wtopPelneKomorki === 'function') wtopPelneKomorki(); } catch (e) {}
    const C = (typeof CELLS !== 'undefined') ? CELLS : [];
    return C.find(c => c.id === id && c.tab === tab) || null;
  }
  async function aaPodnies(komorka, prop) {
    prop.innerHTML = '<div class="ws-status">Wczytuję pełny wpis…</div>';
    const c = await pelnaKomorka(komorka.tab, komorka.id);
    if (!c || !(podnosnyTyp(c) || hasloSlownikaPar(c))) { prop.innerHTML = '<span class="ws-blad">Tego wpisu nie da się podnieść (nie wczytał się albo to nie funkcja / pojęcie / trik / hasło Słownika parametrów).</span>'; return; }
    const q = c.nazwa || c.title || c.id;
    let traf = [];
    try { if (window.WyszSemantyczna && WyszSemantyczna.dopasuj) traf = (await WyszSemantyczna.dopasuj(q, 5)).filter(t => t.id !== c.id); } catch (e) {}
    const rodzaj = rodzajPodniesienia({ typ: c.type, id: c.id });
    let funkcje = [];
    if (rodzaj === 'parametr') funkcje = await funkcjeParametru(q);
    return aaGenerujWpis(q, prop, traf, null, rodzaj, funkcje, [], { stary: c });
  }
  function szukajDoPodniesienia(fraza, tab) {
    const C = (typeof CELLS !== 'undefined') ? CELLS : [];
    const f = String(fraza || '').trim().toLowerCase();
    if (f.length < 2) return [];
    const wyn = [], byl = new Set();
    for (const c of C) {
      if (!c || !c.id || (tab && c.tab !== tab) || !(c.type === 'metoda' || c.type === 'koncept') || /^s[pa]-/.test(c.id)) continue;
      const n = String(c.nazwa || c.title || '').toLowerCase();
      if (!(n.includes(f) || c.id.toLowerCase().includes(f))) continue;
      const k = c.tab + '|' + c.id; if (byl.has(k)) continue; byl.add(k);
      wyn.push({ c, waga: n === f ? 0 : n.startsWith(f) ? 1 : n.includes(f) ? 2 : 3 });
    }
    return wyn.sort((a, b) => a.waga - b.waga || String(a.c.nazwa || a.c.title).length - String(b.c.nazwa || b.c.title).length).slice(0, 12).map(x => x.c);
  }

  async function aaGenerujWpis(q, prop, traf, kontekst, rodzaj, funkcje, wymus, podnies) {
    rodzaj = rodzaj || 'funkcja';
    prop.innerHTML = '<div class="ws-status">Zbieram powiązane wpisy z kompendium…</div>';
    let rag = await kontekstRAG(traf, kontekst);
    const stary = podnies && podnies.stary;
    if (stary) rag = rag.filter(r => r.id !== stary.id);   // podnoszony wpis nie jest „innym wpisem do niedublowania”
    prop.innerHTML = '<div class="ws-status">Claude przygotowuje ' + (stary ? 'wersję w złotym standardzie wpisu „' + aaEsc(q) + '”' : 'wpis') + '… (przez bridge — chwilę to trwa)'
      + (rag.length ? '<br>W prompcie ' + rag.length + ' powiązane wpisy (wzór stylu, „nie dubluj”, linki ⟳): ' + rag.map(r => aaEsc(r.nazwa)).join(', ') : '') + '</div>';
    let id;
    try {
      const r = await bfetch(BRIDGE_URL + '/poczekalnia/generuj', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
        q, rodzaj, prompt_generowania: budujPromptWpisu(q, rag, rodzaj, funkcje) + (stary ? promptPodniesienia(stary) : '') + promptTakze(rodzaj, wymus, !!stary) + PROMPT_DOWOD,
        ctx: { rodzaj, funkcje: funkcje || [], rag: rag || [],
          podnies: stary ? { id: stary.id, tab: stary.tab, typ: stary.type, koncept: stary.koncept || null, nazwa: stary.nazwa || stary.title || stary.id } : null } }) });
      id = (await r.json()).id;
    } catch (e) { id = null; }
    if (!id) { prop.innerHTML = '<span class="ws-blad">Nie udało się połączyć z bridge (' + BRIDGE_URL + '). Uruchom stronę przez START-Kompendium (bridge musi działać).</span>'; return; }
    odswiezLicznikPoczekalni();
    await otworzPozycje(id, prop);
  }
  // Otwiera pozycję poczekalni w danym miejscu: czeka na wygenerowanie (w tle), potem pokazuje propozycję.
  async function otworzPozycje(id, prop) {
    const t0 = Date.now();
    for (;;) {
      if (!prop.isConnected) return;
      let p = null;
      try { p = await (await bfetch(BRIDGE_URL + '/poczekalnia/' + id)).json(); } catch (e) {}
      if (!p || p.error) { prop.innerHTML = '<span class="ws-blad">Tej pozycji nie ma już w poczekalni.</span>'; return; }
      if (p.stan === 'blad' && !p.wynik) { prop.innerHTML = '<span class="ws-blad">Claude nie przygotował wpisu: ' + aaEsc(p.blad || '') + '</span>'; return; }
      if (p.stan !== 'generowanie') {
        const c = p.ctx || {};
        return pokazPropozycje(p.wynik, { q: p.q, prop, rag: c.rag || [], rodzaj: c.rodzaj, funkcje: c.funkcje || [], podnies: c.podnies || null, runda: p.runda || 1, pozycja: p, pozycjaId: p.id });
      }
      prop.innerHTML = '<div class="ws-status">⏳ Claude przygotowuje wpis „' + aaEsc(p.q) + '”… ' + Math.round((Date.now() - t0) / 1000) + ' s'
        + '<div class="aa-tlo">Możesz korzystać ze strony — wpis jest już w <b>📥 Poczekalni</b>. Kontrola i recenzja zrobią się same; wróć, gdy będzie ✓.</div></div>';
      await new Promise(r => setTimeout(r, 3000));
    }
  }
  async function bridgeGeneruj(prompt) {
    try {
      const r = await bfetch(BRIDGE_URL + '/generuj', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt }) });
      if (!r.ok) throw new Error('bridge ' + r.status);
      return (await r.json()).wynik || '';
    } catch (e) { return null; }
  }

  async function przygotujPropozycje(wynik, ctx) {
    const { rag, funkcje } = ctx;
    const surowy = parsujJSON(wynik);
    const wpis = parsujWpis(wynik, rag);
    if (!wpis || !surowy) return null;
    if (wpis.type && wpis.type !== 'metoda') { wpis.funkcje_spis = (funkcje || []).map(f => f.dom).filter(Boolean); wpis.funkcje_nazwy = (funkcje || []).filter(f => f.dom).map(f => f.fn); }
    const pod = ctx.podnies || null;
    const rodzajW = wpis.type === 'metoda' ? 'funkcja' : wpis.type;
    const plan = planTakze(wpis, rodzajW);
    const takzeZapis = wpis.takze; delete wpis.takze;
    if (pod) {   // tryb „Podnieś istniejący”: id / zakładka / umiejscowienie zostają stare
      wpis.id = pod.id; wpis.tab = pod.tab;
      if (wpis.type === 'metoda') { if (pod.koncept) wpis.koncept = pod.koncept; else delete wpis.koncept; }
    }
    const k0 = await kontrolaWpisu(wpis, pod ? pod.id : null);
    let uwagi = k0.uwagi.slice(), info = k0.info.slice();
    if (pod && rodzajPodniesienia(pod) !== rodzajW) uwagi.push('Claude zwrócił inny rodzaj wpisu (' + (RODZAJE[rodzajW] || rodzajW) + ') niż podnoszony (' + (RODZAJE[rodzajPodniesienia(pod)] || pod.typ) + ') — tego nie da się podmienić; kliknij „Popraw”');
    const fakty = { glowny: k0.fakty, takze: [] };
    for (const p of plan) if (p.wpis && p.wpis.type !== 'dopisek') {
      const k = await kontrolaWpisu(p.wpis);
      if (p.wpis.type === 'trik' && p.wpis.przyklad && (prawieTakiSam(p.wpis.przyklad, wpis.przyklad) || prawieTakiSam(p.wpis.przyklad, wpis.uzycie))) k.uwagi.push('przykład powtarza hasło główne — karta triku ma pokazać INNE zastosowanie / nową rzecz');
      uwagi = uwagi.concat(k.uwagi.map(x => '[także: ' + p.klucz + '] ' + x));
      info = info.concat(k.info.map(x => '[także: ' + p.klucz + '] ' + x));
      fakty.takze.push({ gdzie: p.klucz, fakty: k.fakty });
      if (p.wpis.type === 'trik' || p.wpis.type === 'pojecie') p.podglad = podgladRodzaju(p.wpis);
    }
    return { surowy, wpis, plan, takzeZapis, uwagi, info, fakty };
  }
  // Heurystyka: przykład karty „także” ≈ przykład główny (po normalizacji białych znaków; podobieństwo par znaków ≥ 0,85).
  function prawieTakiSam(a, b) {
    const n = t => String(t || '').replace(/\s+/g, ' ').trim();
    const x = n(a), y = n(b);
    if (!x || !y) return false;
    if (x === y) return true;
    const bez = t => t.replace(/\s/g, '');
    const xs = bez(x), ys = bez(y);
    if (xs === ys) return true;
    const krotszy = xs.length < ys.length ? xs : ys, dluzszy = xs.length < ys.length ? ys : xs;
    if (krotszy.length >= 0.8 * dluzszy.length && dluzszy.includes(krotszy)) return true;
    const pary = t => { const m = new Map(); for (let i = 0; i < t.length - 1; i++) { const k = t.slice(i, i + 2); m.set(k, (m.get(k) || 0) + 1); } return m; };
    const px = pary(xs), py = pary(ys);
    let wspolne = 0; px.forEach((v, k) => { wspolne += Math.min(v, py.get(k) || 0); });
    return (2 * wspolne) / Math.max(1, xs.length - 1 + ys.length - 1) >= 0.85;
  }
  const _przetwarzane = new Set();   // id pozycji, które ta karta właśnie przygotowuje (żeby nie wysłać recenzji 2×)
  // Pracownik w tle: wygenerowane/poprawione pozycje → kontrola → recenzja (bez otwierania widoku).
  async function przetworzWTle(id) {
    if (_przetwarzane.has(id)) return;
    _przetwarzane.add(id);
    try {
      const p = await (await bfetch(BRIDGE_URL + '/poczekalnia/' + id)).json();
      if (!['wygenerowany', 'poprawiony'].includes(p.stan)) return;
      const c = p.ctx || {};
      const r = await przygotujPropozycje(p.wynik, { rag: c.rag || [], funkcje: c.funkcje || [], podnies: c.podnies || null });
      if (!r) { await bfetch(BRIDGE_URL + '/poczekalnia/blad', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, blad: 'odpowiedź Claude nie jest poprawnym wpisem (JSON)' }) }); return; }
      await bfetch(BRIDGE_URL + '/poczekalnia/dodaj', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
        id, nazwa: r.wpis.nazwa, rodzaj: r.wpis.type || 'metoda', wynik: p.wynik, uwagi_auto: r.uwagi, prompt_recenzji: budujPromptRecenzji(r.surowy, r.fakty, await wersjeAA()) }) });
    } catch (e) {} finally { _przetwarzane.delete(id); odswiezLicznikPoczekalni(); }
  }

  async function pokazPropozycje(wynik, ctx) {
    const { q, prop, rag, funkcje } = ctx;
    const robiTlo = !!(ctx.pozycjaId && _przetwarzane.has(ctx.pozycjaId));   // pracownik w tle już wysyła tę wersję do recenzji
    if (ctx.pozycjaId && !robiTlo) _przetwarzane.add(ctx.pozycjaId);
    prop.innerHTML = '<div class="ws-status">' + (ctx.runda > 1 ? 'Poprawiona wersja — ' : '') + 'kontrola złotego standardu: uruchamiam przykład, „Jak użyć” i dowód pułapki…</div>';
    const pr = await przygotujPropozycje(wynik, ctx);
    if (!pr) {
      if (ctx.pozycjaId && !robiTlo) _przetwarzane.delete(ctx.pozycjaId);
      prop.innerHTML = '<div class="ws-status">Nie udało się odczytać odpowiedzi jako wpisu. Surowa odpowiedź Claude:</div><pre class="kod-statyczny">' + aaEsc(String(wynik).slice(0, 2500)) + '</pre>';
      return;
    }
    const { surowy, wpis, plan, takzeZapis, fakty } = pr;
    let { uwagi, info } = pr;
    const pod = ctx.podnies || null;
    // 9.10: MIEJSCE — auto-autor sam ustala, gdzie wpis stanie (obok najbliższego podobnego); użytkownik nie wybiera
    const miejsceGl = pod ? null : await ustalMiejsce(wpis, rag);
    if (miejsceGl) wpis.miejsce = miejsceGl.miejsce; else delete wpis.miejsce;
    const podstawyMiejsc = miejsceGl ? ['wpis główny: ' + miejsceGl.miejsce.opis + ' — ' + miejsceGl.podstawa] : [];
    for (const p of plan) if (p.wpis && (p.wpis.type === 'trik' || p.wpis.type === 'pojecie')) {
      const m = await ustalMiejsce(p.wpis, rag);
      if (m) { p.wpis.miejsce = m.miejsce; p.ludzko = (p.ludzko || '') + ' — ' + m.miejsce.opis; podstawyMiejsc.push(p.klucz + ': ' + m.miejsce.opis + ' — ' + m.podstawa); }
      else { delete p.wpis.miejsce; p.ludzko = (p.ludzko || '') + ' (rezerwa „Dopisane” — brak podobnego wpisu)'; }
    }
    const gdzieGl = m0 => miejsceGl ? '<b>' + aaEsc(miejsceGl.miejsce.opis.replace(/^w /, '')) + '</b>' : m0;

    const podglad = (wpis.type && wpis.type !== 'metoda') ? podgladRodzaju(wpis)
      : ((typeof renderujKomorke === 'function') ? renderujKomorke(wpis, 'aa-' + wpis.id) : '<pre>' + aaEsc(JSON.stringify(wpis, null, 1)) + '</pre>');
    // „Już istnieje” przy NOWYM wpisie → zaproponuj podniesienie istniejącego.
    const juzJest = pod ? null : (() => {
      const C = (typeof CELLS !== 'undefined') ? CELLS : [];
      const mp = uwagi.map(x => /^(parametr|atrybut) „(.+)” JUŻ jest w Słowniku parametrów$/.exec(x)).find(Boolean);
      if (mp) return C.find(c => (mp[1] === 'parametr' ? /^sp-/ : /^sa-/).test(c.id) && (c.title || '').replace(/^\./, '') === mp[2].replace(/^\./, '')) || null;
      const m = uwagi.map(x => /^wpis o nazwie „(.+)” już istnieje$/.exec(x)).find(Boolean);
      if (!m) return null;
      return C.find(c => podnosnyTyp(c) && (c.nazwa || c.title || '').trim().toLowerCase() === m[1].trim().toLowerCase()) || null;
    })();
    // ── PODSUMOWANIE „Proponuję: …” po ludzku (9.10) — miejsca „także” z checkboxami (odznacz, czego nie chcesz) ──
    const nazwaGl = '„' + aaEsc(pod ? (pod.nazwa || pod.id) : wpis.nazwa) + '”';
    const zdanieGlowne = pod
      ? (hasloSlownikaPar(pod) ? 'podnieść istniejące hasło ' + nazwaGl + ' do standardu (<b>Słownik parametrów' + (/^sa-/.test(pod.id) ? ' → Atrybuty' : '') + '</b>; nowy opis zastąpi obecny)'
        : 'podnieść istniejący wpis ' + nazwaGl + ' do standardu (podmiana w miejscu, zakładka ' + aaEsc(pod.tab) + ' — stara wersja trafi do kopii zapasowej)')
      : ({ metoda: 'dodać nowy wpis ' + nazwaGl + ' w ' + gdzieGl('<b>Leksykonie</b> (rezerwa „Dopisane” — nie znalazłem podobnej funkcji)'), parametr: 'dodać hasło parametru ' + nazwaGl + ' w <b>Słowniku parametrów</b>',
        atrybut: 'dodać hasło atrybutu ' + nazwaGl + ' w <b>Słowniku parametrów → Atrybuty</b>', pojecie: 'dodać hasło ' + nazwaGl + ' w ' + gdzieGl('<b>Słowniku pojęć</b> (rezerwa „Dopisane”)'), trik: 'dodać kartę ' + nazwaGl + ' w ' + gdzieGl('<b>Trikach</b> (rezerwa „Dopisane”)') }[wpis.type || 'metoda']);
    prop.innerHTML =
      '<div class="aa-podsum"><div class="aa-podsum-tyt">Proponuję' + (ctx.runda > 1 ? ' <span class="aa-podsum-runda">(wersja poprawiona przez recenzenta)</span>' : '') + '</div><ul class="aa-podsum-lista">'
      + '<li class="aa-podsum-glowne"><label><input type="checkbox" checked disabled> <span>' + zdanieGlowne + '</span></label></li>'
      + plan.map((p, i) => '<li><label><input type="checkbox" class="aa-plan-cb" data-i="' + i + '" checked> <span>' + aaEsc(p.ludzko || p.etykieta.replace(/<[^>]+>/g, '')) + '</span></label>'
        + (p.szczegoly ? ' <span class="aa-podsum-szcz" title="' + aaEsc(p.szczegoly) + '">(' + aaEsc(p.szczegoly.length > 90 ? p.szczegoly.slice(0, 90) + '…' : p.szczegoly) + ')</span>' : '')
        + (p.podglad ? '<details class="aa-plan-podglad"><summary>podgląd</summary>' + p.podglad + '</details>' : '') + '</li>').join('')
      + '</ul><div class="aa-gdzie">' + (plan.length ? 'Dodatkowe miejsca dobrał auto-autor — odznacz, czego nie chcesz. W każdym jest tylko odesłanie do głównego wpisu (nie kopia).' : 'Jedno miejsce wystarczy — auto-autor nic więcej nie dodaje.')
      + ' Nic się nie zapisze bez Twojego „✓” na dole.</div>'
      + (podstawyMiejsc.length ? '<details class="aa-plan-podglad aa-miejsce-info"><summary>Zaawansowane: skąd to miejsce</summary><div class="aa-gdzie">'
        + podstawyMiejsc.map(aaEsc).join('<br>') + '<br>Wpis stanie obok najbliższego podobnego — bez etykiety „Dopisane”. Zapis trafia do magazynu auto-autora (poza paczką zip), więc aktualizacja kompendium go nie skasuje.</div></details>' : '')
      + '</div>'
      + '<div class="ws-opis"><strong>Podgląd ' + (pod ? 'nowej wersji' : 'wpisu') + ' (tak będzie wyglądał na stronie):</strong></div>'
      + '<div class="ws-body">' + podglad + '</div>'
      + '<div class="aa-kontrola"><div class="aa-plan-tyt">Złoty standard</div>'
      + '<div class="aa-k-auto"><div id="aa-k-uwagi"></div>'
      + (juzJest ? '<div class="aa-podnies-propozycja">Ten wpis już jest: <b>' + aaEsc(juzJest.nazwa || juzJest.title) + '</b> <code>' + aaEsc(juzJest.id) + '</code>. '
        + '<button id="aa-podnies-zamiast" class="gen-ocen-btn">⇧ Podnieś istniejący zamiast dodawać</button></div>' : '')
      + (info.length ? '<div class="aa-k-info">' + info.map(aaEsc).join('<br>') + '</div>' : '')
      + dowodyHtml(fakty) + '<div class="aa-k-wersje">Sprawdzone w Twoich wersjach: ' + aaEsc(await wersjeAA()) + '</div></div>'
      + '<div id="aa-recenzja" class="aa-k-rec"><div id="aa-rec-tresc">Recenzent (Claude) sprawdza wpis według listy złotego standardu…</div><div id="aa-rec-akcje"></div></div></div>'
      + '<div class="aa-akcje">'
      + '<button id="aa-zatwierdz" class="gen-ocen-btn">' + (pod ? '✓ Podmień wpis w kompendium' : '✓ Dopisz do kompendium') + '</button>'
      + (ctx.pozycjaId ? '<button id="aa-zostaw" class="pw-otworz">Zostaw w poczekalni</button>' : '')
      + '<button id="aa-pobierz" class="pw-otworz">⬇ Pobierz JSON</button>'
      + '<button id="aa-odrzuc" class="hist-czysc-btn">' + (pod ? 'Nie podmieniaj — usuń propozycję' : 'Nie dopisuj — usuń') + '</button>'
      + '</div>'
      + '<div id="aa-kontrola" class="ws-status"></div>'
      + '<div id="aa-zapis" class="ws-status"></div>';
    const wybrane = () => plan.filter((p, i) => { const cb = prop.querySelector('.aa-plan-cb[data-i="' + i + '"]'); return cb && cb.checked; });
    const zatw = prop.querySelector('#aa-zatwierdz'); zatw.disabled = true;
    const kBox = prop.querySelector('#aa-kontrola');
    prop.querySelector('#aa-pobierz').addEventListener('click', () => pobierzWpisJSON(Object.assign({}, wpis, { takze: takzeZapis })));
    const usunZPoczekalni = () => { if (ctx.pozycjaId) bfetch(BRIDGE_URL + '/poczekalnia/usun', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: ctx.pozycjaId }) }).then(odswiezLicznikPoczekalni).catch(() => {}); };
    prop.querySelector('#aa-odrzuc').addEventListener('click', () => { if (!confirm(pod ? 'Usunąć tę propozycję? Istniejący wpis zostanie bez zmian.' : 'Usunąć ten wpis? Nic nie trafi do kompendium.')) return; usunZPoczekalni(); prop.innerHTML = ''; });
    const zost = prop.querySelector('#aa-zostaw');
    if (zost) zost.addEventListener('click', () => { prop.innerHTML = '<div class="ws-status">Wpis czeka w 📥 Poczekalni — wrócisz do niego, kiedy zechcesz.</div>'; });
    const bPodn = prop.querySelector('#aa-podnies-zamiast');
    if (bPodn) bPodn.addEventListener('click', () => {
      if (!confirm('Zamiast dodawać nowy wpis, podnieść istniejący „' + (juzJest.nazwa || juzJest.title) + '” do standardu? Ta propozycja zniknie z poczekalni.')) return;
      usunZPoczekalni(); aaPodnies(juzJest, prop);
    });

    // ── Uwagi wg MIEJSCA: odznaczone miejsce „także” = jego uwagi nie obowiązują (1, 8.10) ──
    const kluczePlanu = plan.map(p => p.klucz);
    const odznaczone = () => new Set(plan.filter((p, i) => { const cb = prop.querySelector('.aa-plan-cb[data-i="' + i + '"]'); return cb && !cb.checked; }).map(p => p.klucz));
    const miejsceAuto = x => { const m = /^\[także: ([^\]]+)\] /.exec(x); return m ? m[1] : 'glowny'; };
    const miejsceRec = u => {   // pole "miejsce" od recenzenta → klucz planu albo „glowny” (stare pozycje bez pola = główny)
      let s = String((u && u.miejsce) || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l').replace(/^takze\s*:?\s*/, '').trim();
      if (s === 'dopisek' && !kluczePlanu.includes('dopisek') && kluczePlanu.includes('dopisek-param')) s = 'dopisek-param';
      return kluczePlanu.includes(s) ? s : 'glowny';
    };
    const uwagiAktywne = () => { const o = odznaczone(); return uwagi.filter(x => !o.has(miejsceAuto(x))); };
    const uBox = prop.querySelector('#aa-k-uwagi');
    const rysujUwagiAuto = () => {
      const o = odznaczone(), akt = uwagi.filter(x => !o.has(miejsceAuto(x))), pom = uwagi.filter(x => o.has(miejsceAuto(x)));
      uBox.innerHTML = (akt.length ? '<span class="ws-blad">⚠ ' + akt.map(aaEsc).join('<br>⚠ ') + '</span>' : '✓ Kontrola automatyczna: kod działa bez ostrzeżeń, wynik zgodny z uruchomieniem, forma OK.')
        + (pom.length ? '<div class="aa-u-pominiete">' + pom.map(x => '– <s>' + aaEsc(x) + '</s> (miejsce odznaczone — nie obowiązuje)').join('<br>') + '</div>' : '');
    };
    rysujUwagiAuto();

    // ② recenzent (AI) W TLE przez POCZEKALNIĘ bridge — trwale; można w tym czasie korzystać ze strony
    const recBox = prop.querySelector('#aa-recenzja');
    const recTresc = prop.querySelector('#aa-rec-tresc'), recAkcje = prop.querySelector('#aa-rec-akcje');
    let stanRec = null;   // po recenzji: { rec, p, ruWsz, obalone } — przeliczane przy każdej zmianie zaznaczenia miejsc
    const przelicz = () => {
      rysujUwagiAuto();
      if (!stanRec || !recTresc.isConnected) return;
      const { rec, p, ruWsz, obalone } = stanRec;
      const o = odznaczone();
      const zywe = ruWsz.filter(u => u.stan !== 'obalona');
      const ruAkt = zywe.filter(u => !o.has(miejsceRec(u))), ruPom = zywe.filter(u => o.has(miejsceRec(u)));
      const recOk = !rec.nieczytelna && !ruAkt.length && (rec.ok || obalone.length > 0 || ruPom.length > 0);
      const opisU = u => (miejsceRec(u) !== 'glowny' ? '[także: ' + aaEsc(miejsceRec(u)) + '] ' : '') + aaEsc(u.tekst) + (u.stan === 'potwierdzona' ? ' <span class="aa-u-ok">✓ potwierdzone uruchomieniem</span>' : '');
      recTresc.innerHTML = rec.nieczytelna ? '<span class="ws-blad">Recenzent dwa razy odpowiedział nieczytelnie — oceń wpis sam albo kliknij „Popraw” (sprawdzę od nowa).</span>' + (p.recenzja_surowa ? '<details class="aa-plan-podglad"><summary>surowa odpowiedź recenzenta</summary><pre class="kod-statyczny">' + aaEsc(p.recenzja_surowa) + '</pre></details>' : '')
        : (recOk ? '✓ Recenzent: wpis zgodny ze złotym standardem' + (ruPom.length ? ' (w zaznaczonych miejscach)' : '') + (p.czas_s ? ' (' + p.czas_s + ' s)' : '') + '.'
        : '<span class="ws-blad">Recenzent:<br>⚠ ' + ruAkt.map(opisU).join('<br>⚠ ') + '</span>')
        + (ruPom.length ? '<div class="aa-u-pominiete">' + ruPom.map(u => '– <s>' + opisU(u) + '</s> (miejsce odznaczone — nie obowiązuje)').join('<br>') + '</div>' : '')
        + (obalone.length ? '<div class="aa-u-obalone">' + obalone.map(u => '✗ <s>' + aaEsc(u.tekst) + '</s> — <b>obalone uruchomieniem</b> (wyszło: ' + aaEsc(u.fakt || '') + '); pominięte').join('<br>') + '</div>' : '');
      const akt = uwagiAktywne();
      const pb = recAkcje.querySelector('.aa-popraw-box');
      if (pb) pb.style.display = (!recOk || akt.length) ? '' : 'none';
      if (zatw.dataset.zapisano) return;
      if (!akt.length && recOk) { kBox.innerHTML = '✓ Wszystko zgodne ze złotym standardem' + (o.size ? ' (w zaznaczonych miejscach)' : '') + '.'; zatw.disabled = false; }
      else {
        zatw.disabled = true;
        kBox.innerHTML = '<button id="aa-mimo" class="pw-otworz">Zapisz mimo uwag</button>';
        kBox.querySelector('#aa-mimo').addEventListener('click', () => { zatw.disabled = false; zatw.click(); });
      }
    };
    prop.querySelectorAll('.aa-plan-cb').forEach(cb => cb.addEventListener('change', przelicz));

    const wersje = await wersjeAA();
    const poz = ctx.pozycja;
    const nowaWersja = !robiTlo && (!poz || ['wygenerowany', 'poprawiony', 'blad'].includes(poz.stan) || poz.wynik !== wynik);
    if (nowaWersja) {
      try {
        const r = await bfetch(BRIDGE_URL + '/poczekalnia/dodaj', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
          id: ctx.pozycjaId || null, q, nazwa: wpis.nazwa, rodzaj: wpis.type || 'metoda', wynik, runda: ctx.runda, uwagi_auto: uwagi,
          ctx: { rodzaj: ctx.rodzaj, funkcje: funkcje || [], rag: rag || [], podnies: pod }, prompt_recenzji: budujPromptRecenzji(surowy, fakty, wersje) }) });
        ctx.pozycjaId = (await r.json()).id;
        odswiezLicznikPoczekalni();
      } catch (e) { recTresc.innerHTML = '<span class="ws-blad">Nie udało się wysłać do poczekalni (bridge?) — recenzji nie będzie.</span>'; return; }
      finally { if (ctx.pozycjaId) _przetwarzane.delete(ctx.pozycjaId); }
    } else if (ctx.pozycjaId && !robiTlo) _przetwarzane.delete(ctx.pozycjaId);
    const t0 = Date.now();
    const czekaj = (stany, napis) => new Promise(res => {
      const krok = async () => {
        if (!recBox.isConnected) return res(null);
        recTresc.innerHTML = napis + ' ' + Math.round((Date.now() - t0) / 1000) + ' s<div class="aa-tlo">Możesz korzystać ze strony — wpis czeka w <b>📥 Poczekalni</b> (przetrwa odświeżenie i zamknięcie strony). Wróć, gdy będzie ✓.</div>';
        try { const p = await (await bfetch(BRIDGE_URL + '/poczekalnia/' + ctx.pozycjaId)).json(); if (stany.includes(p.stan)) return res(p); } catch (e) {}
        setTimeout(krok, 3000);
      };
      krok();
    });
    let p = (!nowaWersja && poz && ['gotowy', 'uwagi', 'poprawianie'].includes(poz.stan)) ? poz
      : await czekaj(['gotowy', 'uwagi', 'blad'], '⏳ <b>POCZEKAJ</b> — recenzent (Claude) sprawdza <b>fakty</b> we wpisie… ');
    if (!p) return;
    if (p.stan === 'poprawianie') { p = await czekaj(['poprawiony', 'blad'], '↻ Claude poprawia wpis według uwag… '); if (!p) return; if (p.stan === 'poprawiony') return pokazPropozycje(p.wynik, Object.assign({}, ctx, { pozycja: p, runda: p.runda })); }
    if (p.stan === 'blad') { recTresc.innerHTML = '<span class="ws-blad">Recenzja się nie udała: ' + aaEsc(p.blad || '') + '</span> <button id="aa-ponow" class="pw-otworz">Ponów</button>';
      recTresc.querySelector('#aa-ponow').addEventListener('click', () => pokazPropozycje(wynik, Object.assign({}, ctx, { pozycja: p }))); return; }
    const rec = p.recenzja || { ok: false, uwagi: [] };
    const ruWsz = (rec.uwagi || []).map(u => typeof u === 'string' ? { tekst: u, dowod: null, miejsce: 'glowny' } : u).filter(u => u && u.tekst);
    if (ruWsz.some(u => u.dowod && u.dowod.kod)) recTresc.textContent = 'Sprawdzam uwagi recenzenta uruchomieniem…';
    for (const u of ruWsz) {
      const d = u.dowod; if (!d || !String(d.kod || '').trim()) continue;
      try {
        const r = await uruchomAA(PRELUDIUM + d.kod);
        const okBlad = d.blad ? !!(r.blad && r.blad.indexOf(d.blad) === 0) : !r.blad;
        const okOstrz = !d.ostrzezenie || (r.ostrz || []).some(x => x.indexOf(d.ostrzezenie) === 0) || normWyn(r.out).indexOf(d.ostrzezenie) >= 0;
        const okWyd = !d.wydruk || normWyn(r.out) === normWyn(d.wydruk);
        u.stan = (okBlad && okOstrz && okWyd) ? 'potwierdzona' : 'obalona';
        u.fakt = r.blad ? 'błąd ' + r.blad : 'wydruk „' + normWyn(r.out).slice(0, 80) + '”, ostrzeżenia: ' + ((r.ostrz || []).map(x => x.split(':')[0]).join(', ') || 'brak');
      } catch (e) {}
    }
    const obalone = ruWsz.filter(u => u.stan === 'obalona');
    stanRec = { rec, p, ruWsz, obalone };
    if (ctx.runda < 3) {
      recAkcje.innerHTML = '<div class="aa-popraw-box"><textarea id="aa-moja-uwaga" rows="2" placeholder="Twoja uwaga do poprawki (opcjonalnie), np. „krótszy sens”, „dodaj przykład z osobami”"></textarea>'
        + '<button id="aa-popraw" class="gen-ocen-btn">↻ Popraw według uwag (w tle, sprawdzę od nowa)</button></div>';
      recAkcje.querySelector('#aa-popraw').addEventListener('click', async () => {
        const moja = recAkcje.querySelector('#aa-moja-uwaga').value.trim();
        const o = odznaczone();
        // tylko uwagi dla ZAZNACZONYCH miejsc; odznaczone miejsca → poprawka ma je usunąć z „takze”
        const ruAkt = ruWsz.filter(u => u.stan !== 'obalona' && !o.has(miejsceRec(u))).map(u => (miejsceRec(u) !== 'glowny' ? '[także: ' + miejsceRec(u) + '] ' : '') + u.tekst);
        const lista = uwagiAktywne().concat(ruAkt).concat(moja ? ['Uwaga użytkownika: ' + moja] : [])
          .concat(o.size ? ['Użytkownik NIE chce miejsc „takze”: ' + [...o].map(k => k === 'dopisek-param' ? 'dopisek w funkcjach (wyczyść pole "funkcje")' : k).join(', ') + ' — usuń je z „takze”.'] : []);
        try {
          await bfetch(BRIDGE_URL + '/poczekalnia/popraw', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: ctx.pozycjaId, prompt: budujPromptPoprawki(surowy, lista, fakty, wersje) + (pod ? ' To PODNIESIENIE istniejącego wpisu (id „' + pod.id + '”) — zachowaj linki data-id i przeznaczenie wpisu.' : '') }) });
        } catch (e) { recAkcje.insertAdjacentHTML('beforeend', '<span class="ws-blad">Brak połączenia z bridge.</span>'); return; }
        odswiezLicznikPoczekalni();
        stanRec = null; recAkcje.innerHTML = '';
        const t1 = Date.now();
        const q2 = await (async () => { for (;;) { if (!recTresc.isConnected) return null;
          recTresc.innerHTML = '↻ Claude poprawia wpis według ' + lista.length + ' uwag… ' + Math.round((Date.now() - t1) / 1000) + ' s<div class="aa-tlo">Możesz korzystać ze strony — poprawiona wersja pojawi się w <b>📥 Poczekalni</b>.</div>';
          try { const x = await (await bfetch(BRIDGE_URL + '/poczekalnia/' + ctx.pozycjaId)).json(); if (x.stan === 'poprawiony' || x.stan === 'blad') return x; } catch (e) {}
          await new Promise(r => setTimeout(r, 3000)); } })();
        if (q2 && q2.stan === 'poprawiony') pokazPropozycje(q2.wynik, Object.assign({}, ctx, { pozycja: q2, runda: q2.runda }));
        else if (q2) recTresc.innerHTML = '<span class="ws-blad">Poprawka się nie udała: ' + aaEsc(q2.blad || '') + '</span>';
      });
    } else recAkcje.innerHTML = '<div class="aa-popraw-box"><i>Po 3 rundach poprawek dalej są uwagi — lepiej odrzuć i zmień zgłoszenie (np. inny rodzaj).</i></div>';
    przelicz();

    async function wyslij(w, ostatni) {
      const r = await bfetch(BRIDGE_URL + '/zapisz-wpis', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ wpis: w, bez_manifestu: !ostatni })
      });
      const j = await r.json().catch(() => ({}));
      return { ok: r.ok && j.ok, j };
    }
    async function podmien(ostatni) {
      const r = await bfetch(BRIDGE_URL + '/podmien-wpis', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: pod.id, tab: pod.tab, wpis: komorkaPodmiany(wpis, pod), bez_manifestu: !ostatni })
      });
      const j = await r.json().catch(() => ({}));
      return { ok: r.ok && j.ok, j };
    }
    zatw.addEventListener('click', async () => {
      if (zatw.dataset.zapisano) return;
      if (pod && rodzajPodniesienia(pod) !== (wpis.type === 'metoda' ? 'funkcja' : wpis.type)) { prop.querySelector('#aa-zapis').innerHTML = '<span class="ws-blad">Inny rodzaj wpisu niż podnoszony — nie podmieniam. Kliknij „Popraw”.</span>'; return; }
      zatw.disabled = true;
      const zapis = prop.querySelector('#aa-zapis');
      zapis.textContent = pod ? 'Podmieniam wpis (kopia zapasowa + walidacja + manifest)…' : 'Zapisuję (walidacja + manifest)…';
      const wyb = wybrane();
      const glownyWpis = Object.assign({}, wpis, { fraza: q });
      delete glownyWpis.dowod_pulapki;
      if (glownyWpis.type === 'parametr' && !wyb.some(p => p.klucz === 'dopisek-param')) glownyWpis.funkcje_spis = [];
      const reszta = wyb.filter(p => p.wpis);
      const linie = [];
      try {
        if (pod && hasloSlownikaPar(pod)) { glownyWpis.podnies = true; delete glownyWpis.id; delete glownyWpis.tab; }   // hasło Słownika parametrów: bridge nadpisuje opis (plik słownika jest generowany)
        const g = pod && !hasloSlownikaPar(pod) ? await podmien(!reszta.length) : await wyslij(glownyWpis, !reszta.length);
        if (!g.ok) { zapis.innerHTML = '<span class="ws-blad">' + aaEsc(g.j.error || 'błąd zapisu') + (g.j.szczegoly ? (' — ' + aaEsc(g.j.szczegoly)) : '') + '</span>'; zatw.disabled = false; return; }
        linie.push('✓ ' + aaEsc(g.j.komunikat));
        const zobacz = { id: g.j.id || wpis.id, nazwa: wpis.nazwa };
        for (let i = 0; i < reszta.length; i++) {
          const w2 = Object.assign({}, reszta[i].wpis, { zobacz: zobacz, fraza: q }); delete w2.dowod_pulapki;
          const d = await wyslij(w2, i === reszta.length - 1);
          linie.push(d.ok ? '✓ ' + aaEsc(d.j.komunikat) : '<span class="ws-blad">✗ ' + reszta[i].klucz + ': ' + aaEsc(d.j.error || 'błąd zapisu') + '</span>');
        }
        zatw.dataset.zapisano = '1';
        usunZPoczekalni();
        prop.querySelectorAll('.aa-plan-cb').forEach(cb => { cb.disabled = true; });
        zapis.innerHTML = '<strong>' + linie.join('<br>') + '</strong>';
      } catch (e) {
        zapis.innerHTML = (linie.length ? linie.join('<br>') + '<br>' : '') + '<span class="ws-blad">Nie udało się połączyć z bridge (' + BRIDGE_URL + '). Uruchom stronę przez START-Kompendium.</span>';
        zatw.disabled = false;
      }
    });
  }

  function widokAutoautor(cont) {
    cont.innerHTML =
      '<div class="pracownia-tytul">Auto-autor</div>'
      + '<div class="ws-opis">Wpisz, czego brakuje albo co chcesz poprawić — funkcję, parametr, pojęcie albo pułapkę. '
      + 'Strona <b>sama</b> sprawdzi, czy to już jest w kompendium (jeśli jest — przygotuje jego podniesienie do standardu zamiast dubla), ustali rodzaj i miejsca. '
      + 'Claude przygotuje propozycję w złotym standardzie z oficjalnych źródeł. Nic nie zapisze się bez Twojego ✓.</div>'
      + '<div class="pracownia-pole aa-pole-glowne"><input id="aa-input" type="text" placeholder="np. palette, np.einsum, IQR, softmax, LEFT JOIN">'
      + '<button id="aa-przygotuj" class="gen-ocen-btn">Przygotuj</button></div>'
      + '<div id="aa-status" class="ws-status"></div>'
      + '<details class="aa-zaawansowane"><summary>Zaawansowane (ręcznie)</summary>'
      + '<div class="aa-gdzie">Tylko na wyjątkowe sytuacje — zwykle wystarczy „Przygotuj”, które wszystko ustala samo.</div>'
      + '<div class="aa-zaaw-blok"><div class="aa-plan-tyt">Najbliższe wpisy (wyszukiwanie znaczeniowe)</div><div id="aa-dopasowania"><i>Pojawią się po „Przygotuj”.</i></div></div>'
      + '<div class="aa-zaaw-blok"><div class="aa-plan-tyt">Wymuś rodzaj i miejsca</div><div id="aa-reczny"></div></div>'
      + '<div class="aa-zaaw-blok aa-podnies"><div class="aa-plan-tyt">⇧ Podnieś wskazany wpis do standardu</div>'
      + '<div class="aa-gdzie">Wskaż wpis, który już jest — Claude przygotuje jego wersję w złotym standardzie (te same kroki: kontrola, recenzja, poprawki). Zapis <b>podmieni</b> wpis w miejscu (to samo id), stara wersja trafi do kopii zapasowej.</div>'
      + '<div class="aa-podnies-pola"><select id="aa-pod-tab"><option value="">wszystkie zakładki</option><option value="leksykon">Leksykon</option><option value="kompendium">Kompendium</option></select>'
      + '<input id="aa-pod-q" type="text" placeholder="nazwa albo id wpisu, np. groupby, pojecie-mediana"></div>'
      + '<div id="aa-pod-lista" class="aa-pod-lista"></div></div>'
      + '</details>'
      + '<div id="aa-propozycja"></div>';
    const input = cont.querySelector('#aa-input');
    const status = cont.querySelector('#aa-status');
    const dop = cont.querySelector('#aa-dopasowania');
    const prop = cont.querySelector('#aa-propozycja');
    const reczny = cont.querySelector('#aa-reczny');
    const C = () => (typeof CELLS !== 'undefined') ? CELLS : [];
    const gdzieWpis = c => /^s[pa]-/.test(c.id) ? 'Słownik parametrów' : /^trik/.test(c.id) ? 'Triki' : /^pojecie-/.test(c.id) ? 'Słownik pojęć'
      : ({ leksykon: 'Leksykon', kompendium: 'Kompendium', analiza: 'Analiza' }[c.tab] || c.tab);
    const podnies = (c, napis) => {
      status.innerHTML = napis || ('Podnoszę do standardu: <b>' + aaEsc(c.nazwa || c.title || c.id) + '</b> <code>' + aaEsc(c.id) + '</code>');
      aaPodnies(c, prop); prop.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
    // ⇧ Podnieś wskazany (ręcznie): wyszukiwanie po nazwie / id w CELLS wybranej zakładki (zakładki doładowuje LOADER)
    const podQ = cont.querySelector('#aa-pod-q'), podTab = cont.querySelector('#aa-pod-tab'), podLista = cont.querySelector('#aa-pod-lista');
    let podTimer = null;
    const podSzukaj = async () => {
      const f = podQ.value.trim();
      if (f.length < 2) { podLista.innerHTML = ''; return; }
      const tab = podTab.value;
      try { if (window.LOADER && LOADER.wczytajTab) { for (const t of (tab ? [tab] : ['leksykon', 'kompendium', 'analiza'])) await LOADER.wczytajTab(t); if (typeof wtopPelneKomorki === 'function') wtopPelneKomorki(); } } catch (e) {}
      if (f !== podQ.value.trim()) return;
      const wyn = szukajDoPodniesienia(f, tab);
      podLista.innerHTML = wyn.length ? wyn.map((c, i) => '<div class="pw-item"><span class="ws-tag ws-tag-' + (/^trik/.test(c.id) ? 'trik' : aaEsc(c.tab)) + '">' + (/^trik/.test(c.id) ? 'trik' : aaEsc(c.tab)) + '</span><span class="pw-tytul">' + aaEsc(c.nazwa || c.title || c.id) + ' <code>' + aaEsc(c.id) + '</code></span>'
        + '<button class="pw-otworz aa-pod-btn" data-i="' + i + '">⇧ Podnieś</button></div>').join('') : '<i>Brak pasujących wpisów (funkcja / pojęcie / trik).</i>';
      podLista.querySelectorAll('.aa-pod-btn').forEach(b => b.addEventListener('click', () => podnies(wyn[+b.dataset.i])));
    };
    podQ.addEventListener('input', () => { clearTimeout(podTimer); podTimer = setTimeout(podSzukaj, 250); });
    podQ.addEventListener('keydown', e => { if (e.key === 'Enter') { clearTimeout(podTimer); podSzukaj(); } });
    podTab.addEventListener('change', podSzukaj);
    let aaKontekst = null;   // np. {rodzic: 'pojecie-anova'} — zgłoszenie z chipa BRAKI w łańcuchu
    input.addEventListener('input', () => { aaKontekst = null; });   // własne wpisanie = bez kontekstu łańcucha
    let ostatnieTraf = [];

    // Ręcznie (Zaawansowane): wymuszenie rodzaju i miejsc „także” — dawny formularz, domyślnie schowany.
    function rysujReczny(rodzaj0) {
      let rodzaj = rodzaj0 || 'funkcja';
      const wymus = new Set();
      reczny.innerHTML = '<div class="aa-rodzaj"><span>Rodzaj:</span> '
        + Object.entries(RODZAJE).map(([k, v]) => '<label><input type="radio" name="aa-rodzaj" value="' + k + '"' + (k === rodzaj ? ' checked' : '') + '> ' + v + '</label>').join(' ')
        + '<div class="aa-gdzie aa-takze">→ na pewno także: <span id="aa-takze-opcje"></span></div></div>'
        + '<div class="aa-akcje"><button id="aa-generuj" class="pw-otworz">Zaproponuj NOWY wpis z tym rodzajem</button></div>';
      const rysujTakze = () => {
        const ok = miejscaDozwolone(rodzaj);
        [...wymus].forEach(x => { if (!ok.includes(x)) wymus.delete(x); });
        const box = reczny.querySelector('#aa-takze-opcje');
        box.innerHTML = ok.map(k => '<label><input type="checkbox" class="aa-wymus" value="' + k + '"' + (wymus.has(k) ? ' checked' : '') + '> ' + MIEJSCA[k] + '</label>').join(' ');
        box.querySelectorAll('.aa-wymus').forEach(cb => cb.addEventListener('change', () => { cb.checked ? wymus.add(cb.value) : wymus.delete(cb.value); }));
      };
      rysujTakze();
      reczny.querySelectorAll('input[name="aa-rodzaj"]').forEach(r => r.addEventListener('change', () => { rodzaj = r.value; rysujTakze(); }));
      reczny.querySelector('#aa-generuj').addEventListener('click', async () => {
        const q = input.value.trim();
        if (q.length < 2) { input.focus(); return; }
        const funkcje = rodzaj === 'parametr' ? await funkcjeParametru(((q.match(/[A-Za-z_][A-Za-z0-9_]*/g) || [])[0]) || q) : [];
        status.innerHTML = 'Ręcznie: nowy wpis „' + aaEsc(q) + '” jako <b>' + aaEsc(RODZAJE[rodzaj]) + '</b>.';
        aaGenerujWpis(q, prop, ostatnieTraf, aaKontekst, rodzaj, funkcje, [...wymus]);
      });
    }
    rysujReczny('funkcja');
    function pokazDopasowania(traf) {
      if (!traf.length) { dop.innerHTML = '<i>Brak (wyszukiwarka znaczeniowa niedostępna albo nic podobnego).</i>'; return; }
      dop.innerHTML = traf.map(t => {
        const tag = t.tab === 'leksykon' ? 'Leksykon' : (/^trik-/.test(t.id) ? 'Trik' : 'Kompendium');
        return '<div class="pw-item"><span class="ws-tag ws-tag-' + tag.toLowerCase() + '">' + tag + '</span>'
          + '<span class="pw-tytul">' + aaEsc(t.tytul) + '</span><span class="ws-score">' + Math.round(t.score * 100) + '%</span>'
          + (t.id ? '<button class="pw-otworz aa-pod-traf" data-id="' + aaEsc(t.id) + '" data-tab="' + aaEsc(t.tab || '') + '" title="Podnieś ten istniejący wpis do złotego standardu">⇧ Podnieś</button>' : '') + '</div>';
      }).join('');
      dop.querySelectorAll('.aa-pod-traf').forEach(b => b.addEventListener('click', () => podnies({ id: b.dataset.id, tab: b.dataset.tab })));
    }

    // ── JEDEN PRZYCISK: istnienie → rodzaj → miejsca, bez pytania użytkownika ──
    async function przygotuj() {
      const q = input.value.trim();
      if (q.length < 2) return;
      prop.innerHTML = '';
      status.innerHTML = '<span class="aa-krok">Sprawdzam, czy „' + aaEsc(q) + '” już jest w kompendium…</span>';
      try {
        if (window.LOADER && LOADER.wczytajTab) for (const t of ['leksykon', 'kompendium', 'analiza']) await LOADER.wczytajTab(t);
        if (typeof wtopPelneKomorki === 'function') wtopPelneKomorki();
      } catch (e) {}
      const istn = znajdzIstniejace(q);
      let traf = [];
      try { if (window.WyszSemantyczna && WyszSemantyczna.dopasuj) traf = await WyszSemantyczna.dopasuj(q, 5); } catch (e) {}
      ostatnieTraf = traf;
      pokazDopasowania(traf);
      if (q !== input.value.trim()) return;   // użytkownik zmienił hasło w trakcie
      // wsparcie semantyczne: bardzo bliski wpis, którego nazwa zaczyna się od hasła (np. „mediana” ↔ „Mediana (median)”)
      let cel = istn[0] || null;
      const top = traf[0];
      if (!cel && top && top.score >= ((window.WyszSemantyczna && WyszSemantyczna.PROG) || 0.72)) {
        const c = C().find(x => x.id === top.id && (!top.tab || x.tab === top.tab));
        const nq = normNazwy(q), nc = c ? normNazwy(c.nazwa || c.title) : '';
        if (c && (podnosnyTyp(c) || /^s[pa]-/.test(c.id)) && nq.length >= 3 && nc && (nc === nq || nc.startsWith(nq + ' ') || nq.startsWith(nc + ' ')))
          cel = { c, jak: 'znaczenie', podnosny: podnosnyTyp(c), slownikPar: /^s[pa]-/.test(c.id) };
      }
      if (cel && (cel.podnosny || cel.slownikPar)) {
        rysujReczny(rodzajPodniesienia({ typ: cel.c.type, id: cel.c.id }));
        const c = cel.c;
        const inne = istn.slice(1, 4).map(x => '<em>' + aaEsc(x.c.nazwa || x.c.title) + '</em> (' + aaEsc(gdzieWpis(x.c)) + ')');
        return podnies(c, '✓ <b>„' + aaEsc(q) + '” już jest</b> w kompendium: <b>' + aaEsc(c.nazwa || c.title || c.id) + '</b> <code>' + aaEsc(c.id) + '</code> (' + aaEsc(gdzieWpis(c)) + '). '
          + 'Zamiast dublować — przygotowuję <b>podniesienie tego ' + (cel.slownikPar ? 'hasła' : 'wpisu') + ' do standardu</b>.'
          + (inne.length ? '<div class="aa-gdzie">Inne trafienia o tej nazwie: ' + inne.join(', ') + ' — gdyby chodziło o nie, użyj „Zaawansowane (ręcznie)”.</div>' : ''));
      }
      status.innerHTML = '<span class="aa-krok">„' + aaEsc(q) + '” — nie ma takiego hasła. Ustalam rodzaj (funkcja / parametr / pojęcie / trik)…</span>';
      const { rodzaj, funkcje } = await ustalRodzaj(q);
      if (q !== input.value.trim()) return;
      rysujReczny(rodzaj);
      const podobne = traf.filter(t => t.score >= 0.55).slice(0, 3);
      status.innerHTML = '<b>„' + aaEsc(q) + '” jeszcze nie ma</b> — przygotowuję nowy wpis (rozpoznany rodzaj: <b>' + aaEsc(RODZAJE[rodzaj] || rodzaj) + '</b>'
        + (funkcje.length ? ', występuje w ' + opisFunkcji(funkcje.map(f => f.fn)) : '') + '). '
        + (podobne.length ? '<div class="aa-gdzie">Podobne wpisy (Claude ich nie powtórzy, dostaną link ⟳): ' + podobne.map(t => '<em>' + aaEsc(t.tytul) + '</em>').join(', ') + '.</div>' : '');
      aaGenerujWpis(q, prop, traf, aaKontekst, rodzaj, funkcje, []);
    }
    cont.querySelector('#aa-przygotuj').addEventListener('click', przygotuj);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') przygotuj(); });
    const zg = window._aaZgloszenie;
    if (zg && zg.fraza && Date.now() - zg.t < 2000) { input.value = zg.fraza; aaKontekst = zg.kontekst; przygotuj(); }
    input.focus();
  }

  function ladujModelPowtorek(cb) {
    if (window.MODEL_POWTOREK) return cb(window.MODEL_POWTOREK);
    const s = document.createElement('script');
    s.src = 'data/model_powtorek.js' + (window.BUILD_V ? '?v=' + window.BUILD_V : '');
    s.onload = () => cb(window.MODEL_POWTOREK || null);
    s.onerror = () => cb(null);
    document.head.appendChild(s);
  }

  function widokPowtorki(cont) {
    cont.innerHTML = '<div class="pracownia-tytul">Powtórki (ML#2)</div><div class="ws-opis">Ładowanie modelu…</div>';
    ladujModelPowtorek(function (m) {
      if (!m || !m.pozycje || !m.pozycje.length) {
        cont.innerHTML = '<div class="pracownia-tytul">Powtórki (ML#2)</div>'
          + '<div class="ws-opis">Brak modelu powtórek. Ucz się i korzystaj ze strony (historia zbiera się sama), potem: '
          + 'Pracownia → 📊 Historia nauki → Eksportuj, uruchom u siebie <code>python trenuj_powtorki.py</code> i wgraj '
          + 'powstały <code>data/model_powtorek.js</code>, następnie odśwież.</div>';
        return;
      }
      const top = m.pozycje.slice(0, 15);
      let html = '<div class="pracownia-tytul">Powtórki (ML#2)</div>'
        + '<div class="ws-opis">Model przewidział, co najłatwiej teraz zapomnisz (krzywa zapominania: świeżość + ile razy widziane). '
        + 'Otwórz i oceń — Twoje oceny (✓/✗) doszkalają model przy kolejnym treningu.</div>'
        + '<div id="pw-lista">';
      top.forEach(p => {
        const tag = p.tab === 'leksykon' ? 'Leksykon' : (/^trik-/.test(p.id) ? 'Trik' : (p.tab === 'analiza' ? 'Analiza' : 'Kompendium'));
        html += '<div class="pw-item" data-id="' + escapeHtml(p.id) + '">'
          + '<span class="ws-tag ws-tag-' + tag.toLowerCase() + '">' + tag + '</span>'
          + '<span class="pw-tytul">' + escapeHtml(p.tytul || p.id) + '</span>'
          + '<span class="pw-prio" title="ryzyko zapomnienia">' + Math.round(p.priorytet * 100) + '%</span>'
          + '<span class="pw-akcje">'
          + '<button class="pw-otworz">Otwórz</button>'
          + '<button class="pw-umiem" title="pamiętam">✓</button>'
          + '<button class="pw-nie" title="nie pamiętam">✗</button>'
          + '</span></div>';
      });
      html += '</div>';
      cont.innerHTML = html;
      cont.querySelectorAll('.pw-item').forEach(row => {
        const id = row.dataset.id;
        row.querySelector('.pw-otworz').addEventListener('click', () => { if (typeof nawigujDoKomorki === 'function') nawigujDoKomorki(id); });
        row.querySelector('.pw-umiem').addEventListener('click', () => { if (window.NaukaLog) NaukaLog.zapisz({ typ: 'recall', id: id, poprawnie: true }); row.classList.add('pw-zrobione'); });
        row.querySelector('.pw-nie').addEventListener('click', () => { if (window.NaukaLog) NaukaLog.zapisz({ typ: 'recall', id: id, poprawnie: false }); row.classList.add('pw-zrobione'); });
      });
    });
  }

  function widokHistoria(cont) {
    const log = (window.NaukaLog && NaukaLog.historia()) || [];
    const n = log.length;
    let odKiedy = '—', ostatnie = '—';
    if (n) {
      odKiedy = new Date(log[0].ts).toLocaleString(_EN() ? 'en-GB' : 'pl-PL');
      ostatnie = new Date(log[n - 1].ts).toLocaleString(_EN() ? 'en-GB' : 'pl-PL');
    }
    const typy = {};
    log.forEach(e => { typy[e.typ] = (typy[e.typ] || 0) + 1; });
    const rozbicie = Object.keys(typy).sort().map(k => k + ': ' + typy[k]).join(' · ') || 'brak zdarzeń';
    cont.innerHTML =
      '<div class="pracownia-tytul">Historia nauki (ML#2)</div>'
      + '<div class="ws-opis">Strona po cichu zapisuje, co ćwiczysz i przeglądasz — lokalnie w tej przeglądarce, prywatnie. '
      + 'Z tej historii skrypt <code>trenuj_powtorki.py</code> zbuduje Twój model powtórek (spaced repetition).</div>'
      + '<div class="hist-staty">'
      + '<div><span>Zdarzeń zebranych:</span> <strong>' + n + '</strong></div>'
      + '<div><span>Od:</span> ' + odKiedy + '</div>'
      + '<div><span>Ostatnie:</span> ' + ostatnie + '</div>'
      + '<div><span>Rozbicie:</span> ' + rozbicie + '</div>'
      + '</div>'
      + '<div class="hist-akcje">'
      + '<button id="hist-eksport" class="gen-ocen-btn">⬇ Eksportuj historię (JSON)</button>'
      + '<button id="hist-czysc" class="hist-czysc-btn">🗑 Wyczyść</button>'
      + '</div>'
      + '<div class="ws-opis" style="margin-top:10px;">Wyeksportowany <code>historia_nauki.json</code> wrzucasz do folderu strony i podajesz skryptowi treningowemu (jak przy embeddingach).</div>';
    cont.querySelector('#hist-eksport').addEventListener('click', () => { if (window.NaukaLog) NaukaLog.eksportuj(); });
    cont.querySelector('#hist-czysc').addEventListener('click', () => {
      if (confirm(_T('Wyczyścić całą lokalną historię nauki? Tej operacji nie da się cofnąć.'))) {
        if (window.NaukaLog) NaukaLog.wyczysc();
        widokHistoria(cont);
      }
    });
  }


  // Wersja dla innych: „📊 Twoja nauka” — jakie dane i po co + pokaż / wyczyść / wyłącz (22.12 runda 8).
  function widokTwojaNauka(cont) {
    const log = window.NaukaLog, n = log ? log.liczba() : 0, wl = !log || log.wlaczone();
    const kluczeKodu = () => { try { return Object.keys(localStorage).filter(k => /^kompendium-(kod|wniosek)-/.test(k)); } catch (e) { return []; } };
    const p = (pl, en) => '<li>' + _L(pl, en) + '</li>';
    cont.innerHTML = '<div class="pracownia-tytul">📊 ' + _L('Twoja nauka', 'Your learning') + '</div>'
      + '<div class="ws-opis">' + _L('Strona zapisuje w Twojej przeglądarce, co tu robisz — w przyszłości podpowie na tej podstawie, co warto powtórzyć. Tu zobaczysz te zapisy, wyczyścisz je albo wyłączysz.', 'The site saves in your browser what you do here — in the future it will use this to suggest what to review. Here you can see these records, clear them or turn them off.') + '</div>'
      + '<div class="pr-opis-karta"><h4>' + _L('Co jest zapisywane', 'What is saved') + '</h4><ul>'
      + p('które hasła otwierasz i kiedy,', 'which entries you open and when,')
      + p('zadania: otwarcia, uruchomienia, wynik sprawdzenia, podgląd rozwiązania,', 'exercises: opening, running, the check result, viewing the solution,')
      + p('co wpisujesz w wyszukiwarkę (dosłownie), jakie wyniki widzisz i w co klikasz,', 'what you type in the search box (word for word), which results you see and what you click,')
      + p('rodzaj błędu w kodzie (np. KeyError) i numer linijki — bez treści kodu,', 'the type of error in your code (e.g. KeyError) and the line number — without the code itself,')
      + p('osobno, żeby nic nie zginęło: Twój kod i wnioski w zadaniach, postęp w Klockarni, język strony.', 'separately, so that nothing gets lost: your code and conclusions in exercises, progress in the Block builder, the page language.')
      + '</ul>' + _L('Bez imienia, maila i adresu.', 'No name, e-mail or address.') + '</div>'
      + '<div class="pr-opis-karta"><h4>' + _L('Gdzie to leży', 'Where it is kept') + '</h4>' + _L('Tylko w <b>tej</b> przeglądarce, na Twoim komputerze. Strona nie wysyła tych zapisów przez internet.', 'Only in <b>this</b> browser, on your computer. The site does not send these records over the internet.') + '</div>'
      + '<div class="pr-opis-karta"><h4>' + _L('Twoje zapisy', 'Your records') + '</h4>'
      + '<label class="tn-wl"><input type="checkbox" id="tn-wl"' + (wl ? ' checked' : '') + '> ' + _L('zapisuj, co robię na stronie', 'save what I do on this site') + '</label>'
      + '<p>' + _L('Zdarzeń: ', 'Events: ') + '<b>' + n + '</b> · ' + _L('zadań z zapisanym kodem lub wnioskiem: ', 'saved codes and conclusions in exercises: ') + '<b>' + kluczeKodu().length + '</b></p>'
      + '<div class="pr-akcje"><button type="button" id="tn-pokaz">👁 ' + _L('Pokaż ostatnie zapisy', 'Show the latest records') + '</button>'
      + '<button type="button" id="tn-czysc">🗑 ' + _L('Wyczyść historię', 'Clear the history') + '</button>'
      + '<button type="button" id="tn-kody">🗑 ' + _L('Wyczyść mój kod w zadaniach', 'Clear my exercise code') + '</button></div><pre id="tn-lista" hidden></pre></div>'
      + '<div class="pr-opis-karta"><h4>' + _L('Do czego to posłuży', 'What it will be used for') + '</h4><ol>'
      + p('<b>Powtórki</b> (w przygotowaniu) — mały model uczenia maszynowego przewidzi, które hasło zapomnisz najszybciej, i podsunie je we właściwym momencie.', '<b>Reviews</b> (in preparation) — a small machine learning model will predict which entry you will forget first and suggest it at the right moment.')
      + p('<b>Raport zwrotny</b> (jeśli zechcesz) — plik, który sam przekażesz autorowi. Zobaczysz dokładnie, co w nim jest.', '<b>Feedback report</b> (if you wish) — a file you hand over to the author yourself. You will see exactly what is in it.') + '</ol></div>';
    const g = id => cont.querySelector('#' + id);
    g('tn-wl').addEventListener('change', e => { if (log) log.ustawWlaczone(e.target.checked); });
    g('tn-pokaz').addEventListener('click', () => {
      const l = g('tn-lista'); l.hidden = !l.hidden; if (l.hidden) return;
      const h = (log ? log.historia() : []).slice(-100).reverse();
      l.textContent = h.length ? h.map(z => new Date(z.ts).toLocaleString(_EN() ? 'en-GB' : 'pl-PL') + '  ' + Object.keys(z).filter(k => k !== 'ts' && z[k] !== '' && z[k] != null).map(k => k + ': ' + (typeof z[k] === 'object' ? JSON.stringify(z[k]) : z[k])).join(' · ')).join('\n') : _L('Nie ma jeszcze żadnych zapisów.', 'There are no records yet.');
    });
    // pierwszy klik pyta, drugi czyści (bez okienka przeglądarki)
    const dwaKliki = (b, rob) => b.addEventListener('click', () => {
      if (!b.dataset.pewny) { b.dataset.pewny = '1'; b.textContent = _L('Na pewno? Kliknij jeszcze raz', 'Are you sure? Click again'); return; }
      rob(); widokTwojaNauka(cont);
    });
    dwaKliki(g('tn-czysc'), () => { if (log) log.wyczysc(); ['kompendium-szukaj-log-v1', 'kompendium-szukaj-bez-klikniecia'].forEach(k => { try { localStorage.removeItem(k); } catch (e) { } }); });
    dwaKliki(g('tn-kody'), () => kluczeKodu().forEach(k => { try { localStorage.removeItem(k); } catch (e) { } }));
  }

  // Wersja dla innych: Auto-autor wyszarzony — opis roli + statyczny przykład propozycji hasła.
  function widokAutoautorOpis(cont) {
    cont.innerHTML = '<div class="pracownia-tytul">✍ Auto-autor <span class="pr-tag">wkrótce</span></div>'
      + '<div class="ws-opis">Kompendium, które samo się uzupełnia. Narzędzie jest jeszcze w budowie — zapisuje do plików strony i wymaga Claude Code, dlatego tu tylko opis.</div>'
      + '<div class="pr-opis-karta"><h4>Co będzie robił</h4><ol>'
      + '<li>Znajduje pojęcie, którego brakuje (np. w Twoim kodzie albo w pytaniu do wyszukiwarki).</li>'
      + '<li>Sprawdza, czy naprawdę go nie ma — jest → nie robi dubla.</li>'
      + '<li>Pisze hasło w standardzie kompendium: definicja jednym zdaniem, tabela parametrów, krótki przykład z wynikiem, odnośniki.</li>'
      + '<li>Odkłada propozycję do poczekalni — do kompendium trafia dopiero po akceptacji człowieka.</li></ol></div>'
      + '<div class="pr-opis-karta pr-przyklad-hasla"><h4>Przykład propozycji (podgląd)</h4>'
      + '<b>np.clip</b> — przycina liczby do przedziału: za małe podnosi do dolnej granicy, za duże obniża do górnej.'
      + '<table><tr><th>parametr</th><th>co znaczy</th></tr>'
      + '<tr><td><code>a</code></td><td>liczby do przycięcia</td></tr>'
      + '<tr><td><code>a_min</code></td><td>dolna granica (mniejsze → ta liczba)</td></tr>'
      + '<tr><td><code>a_max</code></td><td>górna granica (większe → ta liczba)</td></tr></table>'
      + '<pre>import numpy as np\nnp.clip([-3, 2, 7, 12], 0, 10)</pre>'
      + '<pre>array([ 0,  2,  7, 10])</pre>'
      + 'Dalej: <code>np.where</code> · <code>np.minimum</code> / <code>np.maximum</code>'
      + '</div>';
  }

  function widokWkrotce(cont, id) {
    const f = FUNKCJE.find(x => x.id === id);
    const nazwa = f ? f.label.replace(/^\S+\s/, '') : id;
    cont.innerHTML = '<div class="pracownia-tytul">' + escapeHtml(nazwa) + '</div>'
      + '<div class="pracownia-placeholder">Ta funkcja korzysta z lokalnego silnika '
      + '(Claude Code / bridge) i pojawi się w kolejnych etapach. Na razie działa <strong>Szukaj</strong>.</div>';
  }

  function widokSzukaj(cont) {
    if (window.WyszSemantyczna) { window.WyszSemantyczna.init(cont); return; }
    cont.innerHTML = '<div class="pracownia-placeholder">Moduł wyszukiwarki semantycznej nie został wczytany.</div>';
  }

  // Dla konceptu: koncept + wszystkie jego metody (po polu koncept), z zachowaniem kolejności.
  function dodajKonceptZMetodami(konId, idDodane, doZlozenia) {
    const kon = CELLS.find(x => x.tab === 'kompendium' && x.id === konId && x.type === 'koncept');
    if (kon && !idDodane.has(kon.id)) { idDodane.add(kon.id); doZlozenia.push(kon); }
    CELLS.filter(x => x.tab === 'kompendium' && x.type === 'metoda' && x.koncept === konId)
      .forEach(m => { if (!idDodane.has(m.id)) { idDodane.add(m.id); doZlozenia.push(m); } });
  }

  async function komponuj(q) {
    const box = document.getElementById('pr-szukaj-wyniki');
    if (!box) return;
    q = (q || '').trim();
    if (!q) { box.innerHTML = '<div class="pracownia-empty">Wpisz pojęcie…</div>'; return; }
    box.innerHTML = '<div class="pracownia-empty">Składanie…</div>';

    // Pełna treść Kompendium (nie szkielety) musi być wczytana, by renderować komórki.
    await LOADER.wczytajTab('kompendium');
    if (typeof wtopPelneKomorki === 'function') wtopPelneKomorki();

    const trafienia = gswSzukaj(q); // indeks + scoring z wyszukiwarka.js

    // ZACHOWANIE A: wpis można rozbić na kilka pojęć po przecinku ("if, else, for").
    // Dla każdego hasła bierzemy jego najlepszy koncept; sumujemy bez duplikatów, z twardym
    // limitem, żeby ogólne hasło ("pandas") nie wciągnęło pół działu. Bez przecinka = jedno hasło.
    const MAX_KONCEPTOW = 4;
    const hasla = q.split(',').map(s => s.trim()).filter(Boolean);
    const konceptyDoPokazania = [];
    const widziane = new Set();

    function konceptDlaTrafienia(t) {
      const c = CELLS.find(x => x.tab === 'kompendium' && x.id === t.id);
      if (!c) return null;
      if (c.type === 'koncept') return c.id;
      if (c.type === 'metoda' && c.koncept) return c.koncept;
      return null;
    }
    // Dla pojedynczego hasła preferuj dopasowanie CAŁYM SŁOWEM w tytule/nazwie (żeby „for"
    // nie łapało „Formatowanie"); dopiero potem fallback do indeksu (substring/scoring).
    function konceptPoHasle(h) {
      const hf = foldPL((h || '').trim());
      if (!hf) return null;
      const re = new RegExp('\\b' + hf.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b');
      let c = CELLS.find(x => x.tab === 'kompendium' && x.type === 'koncept' && re.test(foldPL(x.title || '')));
      if (c) return c.id;
      c = CELLS.find(x => x.tab === 'kompendium' && x.type === 'metoda' && x.koncept && re.test(foldPL(x.nazwa || x.title || '')));
      if (c) return c.koncept;
      const top = gswSzukaj(h).filter(t => t.tab === 'kompendium')[0];
      return top ? konceptDlaTrafienia(top) : null;
    }
    function dodajKid(kid) {
      if (kid && !widziane.has(kid) && konceptyDoPokazania.length < MAX_KONCEPTOW) {
        widziane.add(kid); konceptyDoPokazania.push(kid);
      }
    }

    if (hasla.length >= 2) {
      for (const h of hasla) { if (konceptyDoPokazania.length >= MAX_KONCEPTOW) break; dodajKid(konceptPoHasle(h)); }
    } else {
      for (const t of trafienia.filter(x => x.tab === 'kompendium')) {
        if (konceptyDoPokazania.length >= MAX_KONCEPTOW) break;
        dodajKid(konceptDlaTrafienia(t));
      }
    }

    const idDodane = new Set();
    const doZlozenia = [];
    for (const kid of konceptyDoPokazania) dodajKonceptZMetodami(kid, idDodane, doZlozenia);

    if (!doZlozenia.length) {
      box.innerHTML = '<div class="pracownia-empty">Brak dopasowań koncept/metoda dla „' + escapeHtml(q) + '”.</div>';
      return;
    }

    let html = doZlozenia.map(c => renderujKomorke(c, 'pr-' + c.id)).join('');

    box.innerHTML = html;

    // Metody ZWINIĘTE (bez auto-rozwijania). Toggle i edytor montują się na rozwinięciu
    // (delegowany handler w panel-srodkowy.js). initLazyEditors — dla ewentualnych widocznych.
    if (typeof initLazyEditors === 'function') initLazyEditors();

    box.querySelectorAll('.pr-link').forEach(a => {
      a.addEventListener('click', (e) => { e.preventDefault(); nawigujDoKomorki(a.dataset.id, a.dataset.tab); });
    });
  }
  // ===== FUNKCJA: Generuj zadanie (na razie tryb Bez-AI: losowanie z istniejącej puli) =====

  // Render pojedynczego ćwiczenia pod prefiksowanym id (edytor/Uruchom/Sprawdź/rozwiązanie
  // działają przez delegację; checker rejestrujemy w globalnym EXERCISE_CHECKERS pod tym id).
  // Czego naprawdę używa zadanie — z kodu rozwiązania (a nie ze słów w opisie).
  function narzedziaZadania(c) {
    // bez komentarzy: polskie „np.” w opisie kroku (# TODO …) to nie NumPy
    const k = (String(c.solution || '') + '\n' + String(c.starter || '')).replace(/#[^\n]*/g, '');
    const n = [];
    if (/run_sql\(|\bSELECT\b|sqlite3|polaczenie\.|create_engine|sqlalchemy/i.test(k)) n.push('sql');
    if (/\bpd\.|import pandas|DataFrame|\.groupby\(|read_csv|\bdf_(mieszkania|sklep|dojazdy|oceny|pogoda|miasta|flats|shop|commute|grades|weather|cities)\b|sns\.load_dataset/.test(k)) n.push('pandas');
    if (/\bnp\.|import numpy/.test(k)) n.push('numpy');
    if (/sklearn/.test(k)) n.push('sklearn');
    if (/statsmodels|\bsm\.|\bsmf\./.test(k)) n.push('statsmodels');
    if (/scipy|\bstats\.[a-z]/.test(k)) n.push('scipy');
    if (/\bplt\.|\bsns\.(?!load_dataset)|\bax\.|\.plot\(|\.hist\(/.test(k)) n.push('wizualizacja');   // samo „import seaborn” / sns.load_dataset to jeszcze nie wykres
    if (!n.length) n.push('python');   // „czysty Python” TYLKO gdy w kodzie nie ma żadnej biblioteki (pętla for w zadaniu sklearn to nadal sklearn)
    return n;
  }
  function typZadania(c) {
    if (c.temat === 'dluzsze') return 'dluzsze';   // M5: zadania wieloetapowe (pula: data/pula-zadan/26-dluzsze.js)
    const n = narzedziaZadania(c), opis = String(c.html || '').replace(/<[^>]+>/g, ' ');
    const wizCel = n.includes('wizualizacja') && /narysuj|wykres|zwizualizuj|histogram|heatmap|scatter|wizualiz/i.test(opis);
    const kod = String(c.solution || '');
    const plt = (kod.match(/\b(plt|ax|axes\[[^\]]*\]|sns)\.[a-z]/g) || []).length, linie = kod.split('\n').filter(x => x.trim()).length;
    if (wizCel && plt >= linie * 0.3) return 'wizualizacja';
    if (/^\s*(def|class)\s/m.test(kod)) return 'funkcja';
    return 'analiza';
  }
  const NAZWY_NARZ = { python: 'czysty Python', numpy: 'NumPy', pandas: 'pandas', sql: 'SQL', sklearn: 'scikit-learn', statsmodels: 'statsmodels', scipy: 'SciPy', wizualizacja: 'matplotlib/seaborn' };
  // ===== 3Z: nowy układ zadania (sytuacja i pytanie / Dane / Odpowiedz) + 4 STOPNIE POMOCY =====
  // c.stopnie = {1: kod startowy (sama treść), 2: wskazówki TODO + mały kawałek kodu, 3: ok. połowa kodu, 4: kod z lukami ___}.
  // Stopień wybierany przed losowaniem (filtr „Pomoc”); w trakcie „➕ Więcej pomocy” pokazuje kod kolejnego stopnia POD edytorem
  // (Twój kod zostaje, chyba że sam klikniesz „Wstaw zamiast mojego kodu”).
  const STOPNIE = { 1: 'sama treść', 2: 'wskazówki w kodzie', 3: 'połowa kodu', 4: 'kod z lukami' };
  const stopienZadania = {};   // eid -> { start, teraz }
  function wybranyStopien() {
    let v = 2; try { v = parseInt(localStorage.getItem('zad-stopien') || '2', 10); } catch (e) {}   // zadanie otwiera się na ostatnio używanym stopniu
    return v >= 1 && v <= 4 ? v : 2;
  }
  function linkiKompendium(c) {
    const l = (c.kompendium || []).map(k => Array.isArray(k) ? k : [k, '']).map(([id, et]) => {
      if (!et) { const m = (typeof CELLS !== 'undefined' ? CELLS : []).find(x => x.id === id); et = m ? (m.nazwa || m.title || id) : id; }
      return '<a class="analiza-xlink" data-id="' + id + '">' + escapeHtml(et) + '</a>';
    });
    return l.length ? '<p class="pz-kompendium">📖 <b>Przyda się:</b> ' + l.join(' · ') + '</p>' : '';
  }
  // przycisk „▶ Uruchom” zadania — wspólny dla renderujZadanieNowe i renderujZadanieKartka (lok = zadanie liczone u ucznia)
  const przyciskUruchomZad = (cell, napis, lok) => lok
    ? '<button class="uum-zad-btn" data-cell="' + cell + '" data-out="out-' + cell + '">▶ ' + napis + ' u mnie</button>'
      + ' <button class="uum-zad-stop" hidden>■ Zatrzymaj</button> <span class="uum-info uum-zad-czas"></span>'
    : '<button class="run-btn" data-cell="' + cell + '" data-out="out-' + cell + '">▶ ' + napis + '</button>';
  // 21.12 runda 5: 🔗 link do zadania z puli (#zadania/<temat>/<id>) — jak przy haśle; obsługa kliknięcia w js/panel-srodkowy.js
  function linkZadania(c) {
    if (!c || !c.id || !/^pz-/.test(c.id)) return '';
    return ' <button type="button" class="metoda-link widoczny lk-inline" data-hash="' + aaEsc('#zadania/' + (c.temat || '') + '/' + c.id) + '" title="Skopiuj link do tego zadania">🔗</button>';
  }
  function renderujZadanieNowe(c, eid, wstawkaPrzedEdytorem) {
    const st = Math.min(4, Math.max(1, wybranyStopien()));
    stopienZadania[eid] = { start: st, teraz: st, max: st, wersje: {} };
    const badge = c.difficulty === 'easy' ? '🟢 łatwe' : (c.difficulty === 'medium' ? '🟡 średnie' : '🔴 trudne');
    const starter = (c.stopnie && (c.stopnie[st] || c.stopnie[String(st)])) || c.starter || '';
    // 4b: zadania Keras / PyTorch (pole `lokalny`) liczy Python na komputerze ucznia (js/uruchom-u-mnie.js), nie Pyodide
    const lok = !!c.lokalny;
    const przyciskUruchom = (cell, napis) => przyciskUruchomZad(cell, napis, lok);
    let html = '<div class="cell exercise zad3z' + (lok ? ' zad-lok' : '') + '" id="' + eid + '">'
      + '<div class="cell-label">Zadanie — ' + badge + ' · pomoc: <span class="zad-stopien">' + st + ' — ' + STOPNIE[st] + '</span></div>'
      + '<div class="cell-body"><h3>' + escapeHtml(c.title) + linkZadania(c) + '</h3>'
      + '<div class="zad-sytuacja">' + (c.sytuacja || '') + '</div>'
      + (c.dane ? '<p class="zad-dane"><b>Dane:</b> ' + c.dane + '</p>' : '')
      + (c.odpowiedz ? '<p class="zad-odp"><b>Odpowiedz:</b> ' + c.odpowiedz + '</p>' : '')
      + linkiKompendium(c)
      + (c.kartkaDodatek ? '<details class="zad-kartka-dodatek"><summary>🧮 Chcesz najpierw policzyć na kartce? (nieobowiązkowe — te same pojęcia na kilku liczbach)</summary>'
        + '<div class="zad-kartka kt-dodatek" id="' + eid + '-kartka">' + kartkaWnetrze(c.kartkaDodatek, eid, '', false) + '</div></details>' : '')
      + (c.wynik ? '<details class="zad-wydruk"><summary>🎯 Jak ma wyglądać wydruk (zajrzyj, jeśli chcesz)</summary><pre>' + escapeHtml(c.wynik) + '</pre></details>' : '')
      + (wstawkaPrzedEdytorem || '')
      + '<div class="zad-stopnie" data-eid="' + eid + '"><span class="zad-stopnie-lab">💡 Pomoc:</span>'
      + [1, 2, 3, 4].map(n => '<button class="zad-st' + (n === st ? ' active' : '') + '" data-st="' + n + '" title="' + STOPNIE[n] + '">' + n + ' · ' + STOPNIE[n] + '</button>').join('')
      + '</div>'
      + (lok ? '<p class="zad-lokalny">🖥️ <b>Keras / PyTorch — ten kod liczy Python na Twoim komputerze</b> (w przeglądarce tych bibliotek nie ma). '
        + 'Przycisk „▶ Uruchom u mnie” działa, gdy stronę otwiera START-Kompendium; bez niego pokaże przycisk kopiowania kodu do Google Colab. Liczby z nauki sieci mogą się u Ciebie trochę różnić od wzorca (inna wersja biblioteki) — kształty i liczby parametrów będą te same.</p>' : '')
      + '<div class="code-wrap" data-editor-for="' + eid + '"><div class="cm-placeholder">' + escapeHtml(starter) + '</div></div>'
      + '<div class="cell-toolbar">' + przyciskUruchom(eid, 'Uruchom')
      + (lok ? '' : ' <button class="krok-btn" data-krok="' + eid + '" title="przewiń wykonanie linijka po linijce">👣 Krok po kroku</button>')
      + '</div>'
      + '<div class="output" id="out-' + eid + '"></div>'
      + '<div class="zad-wniosek"><label>✍️ <b>Twój wniosek</b> (jedno zdanie, własnymi słowami):</label>'
      + '<textarea rows="2" placeholder="' + _T('np. Wyszło …, więc …') + '"></textarea></div>'
      + '</div></div>';
    if (c.solution) {
      html += '<div class="cell solution" id="' + eid + '-solution">'
        + '<button class="solution-toggle" data-toggle-solution="' + eid + '">👁 Pokaż rozwiązanie</button>'
        + '<div class="solution-body" id="solbody-' + eid + '">'
        + '<div class="code-wrap" data-editor-for="' + eid + '-solution"><div class="cm-placeholder">' + escapeHtml(c.solution) + '</div></div>'
        + '<div class="cell-toolbar">' + przyciskUruchom(eid + '-solution', 'Uruchom rozwiązanie') + '</div>'
        + '<div class="output" id="out-' + eid + '-solution"></div>'
        + (c.wniosek ? '<p class="zad-wniosek-wz"><b>Przykładowy wniosek:</b> ' + c.wniosek + '</p>' : '')
        + '</div></div>';
    }
    zadaniaKontekst[eid] = Object.assign(zadaniaKontekst[eid] || {}, { solution: c.solution, stopnie: c.stopnie });
    return html;
  }
  // Przełącznik 1–4 nad edytorem: podmienia kod W GŁÓWNYM edytorze; każdy stopień pamięta Twoją wersję (powrót = Twój kod wraca).
  document.addEventListener('click', function (e) {
    const b = e.target.closest ? e.target.closest('.zad-st') : null;
    if (!b) return;
    e.preventDefault();
    const box = b.closest('.zad-stopnie'), eid = box.dataset.eid, s = stopienZadania[eid], ctx = zadaniaKontekst[eid] || {};
    const n = parseInt(b.dataset.st, 10);
    if (!s || !ctx.stopnie || n === s.teraz) return;
    if (!editors[eid] && typeof initEditorIfNeeded === 'function') initEditorIfNeeded(eid);
    const ed = editors[eid];
    if (!ed) return;
    s.wersje[s.teraz] = ed.getValue();
    s.teraz = n; s.max = Math.max(s.max, n);
    try { localStorage.setItem('zad-stopien', String(n)); } catch (e) {}
    ed.setValue(s.wersje[n] !== undefined ? s.wersje[n] : (ctx.stopnie[n] || ctx.stopnie[String(n)] || ''));
    ed.focus();
    box.querySelectorAll('.zad-st').forEach(x => x.classList.toggle('active', x === b));
    const lab = document.querySelector('#' + CSS.escape(eid) + ' .zad-stopien');
    if (lab) lab.textContent = (s.start === n ? '' : s.start + ' → ') + n + ' — ' + STOPNIE[n];
    if (window.NaukaLog) NaukaLog.zapisz({ typ: 'pomoc', id: eid, stopien: n, start: s.start, max: s.max });
  });

  // ===== 3Z czat 3: zadanie „na liczbach / na kartce” (pole c.kartka) =====
  // Układ: sytuacja → 🎯 co liczymy i po co → tabela danych → kroki (zwykłe słowa + linijki „działanie = [pole]” + skąd liczba)
  // → „✅ Sprawdź moje liczby” (✓/✗ przy polach; pod krokiem policzonym bez błędu: „co to znaczy”) → wniosek → sprawdzenie kodem (luki ___).
  const kartkaStan = {};   // eid -> { podpatrzone: bool }
  function kartkaLiczba(s) {
    const t = String(s || '').trim().replace(/\s+/g, '').replace(/[−–]/g, '-').replace(',', '.');
    return t === '' || isNaN(Number(t)) ? null : Number(t);
  }
  // Wnętrze kartki (co liczymy → tabela → [wstawka] → kroki z polami → Sprawdź → [wniosek ucznia] → „Co mówią wyniki”).
  // Używane przez osobne zadanie „na kartce” i przez DODATEK „🧮 Chcesz najpierw policzyć na kartce?” w zadaniach z kodem.
  function kartkaWnetrze(k, eid, wstawka, zWnioskiem) {
    k = k || {};
    kartkaStan[eid] = { podpatrzone: false };
    const tab = k.tabela ? '<table class="kt-tabela"><thead><tr>' + k.tabela.naglowki.map(h => '<th>' + escapeHtml(h) + '</th>').join('') + '</tr></thead><tbody>'
      + k.tabela.wiersze.map(w => '<tr>' + w.map(x => '<td>' + escapeHtml(x) + '</td>').join('') + '</tr>').join('') + '</tbody></table>'
      + (k.tabela.podpis ? '<div class="kt-podpis">' + escapeHtml(k.tabela.podpis) + '</div>' : '') : '';
    let nr = 0;
    const kroki = (k.kroki || []).map((kr, ki) => '<div class="kt-krok" data-k="' + ki + '"><h4>' + escapeHtml(kr.tytul) + '</h4>'
      + '<div class="kt-opis">' + (kr.opis || '') + '</div>'
      + kr.linie.map(l => { nr++; return '<div class="kt-linia"><span class="kt-dz">' + escapeHtml(l.dz) + ' =</span>'
        + '<input class="kt-pole" type="text" inputmode="decimal" autocomplete="off" data-odp="' + l.odp + '" data-tol="' + (l.tol || 0.01) + '" aria-label="pole ' + nr + '">'
        + '<span class="kt-znak"></span>' + (l.skad ? '<span class="kt-skad">← ' + escapeHtml(l.skad) + '</span>' : '') + '</div>'; }).join('')
      + (kr.znaczy ? '<div class="kt-znaczy" hidden>💬 <b>Co to znaczy:</b> ' + kr.znaczy + '</div>' : '')
      + '</div>').join('');
    return '<div class="kt-cel">' + (k.cel || '') + '</div>'
      + tab + (wstawka || '')
      + '<div class="kt-kroki">' + kroki + '</div>'
      + '<div class="kt-akcje"><button class="kt-sprawdz" data-eid="' + eid + '">✅ Sprawdź moje liczby</button>'
      + ' <button class="kt-pokaz" data-eid="' + eid + '" title="wpisze wszystkie odpowiedzi">🙈 Pokaż odpowiedzi</button>'
      + '<span class="kt-licznik"></span></div>'
      + (zWnioskiem ? '<div class="zad-wniosek"><label>✍️ <b>Twój wniosek</b> — co powiesz szefowej? (jedno–dwa zdania):</label><textarea rows="2"></textarea></div>' : '')
      + '<div class="kt-wniosek" hidden><b>📌 Co mówią wyniki:</b>' + (k.wniosek || '') + (k.dalej || '') + '</div>';
  }
  function renderujZadanieKartka(c, eid) {
    const badge = c.difficulty === 'easy' ? '🟢 łatwe' : (c.difficulty === 'medium' ? '🟡 średnie' : '🔴 trudne');
    let html = '<div class="cell exercise zad3z zad-kartka" id="' + eid + '-kartka">'
      + '<div class="cell-label">Zadanie na liczbach — ' + badge + '</div>'
      + '<div class="cell-body"><h3>' + escapeHtml(c.title) + linkZadania(c) + '</h3>'
      + '<div class="zad-sytuacja">' + (c.sytuacja || '') + '</div>'
      + kartkaWnetrze(c.kartka, eid, linkiKompendium(c), true)
      + '</div></div>';
    // część 2: sprawdzenie kodem — zwykła komórka zadania (edytor z lukami, Uruchom, rozwiązanie; pod nią „Sprawdź wynik” generatora)
    html += '<div class="cell exercise zad3z" id="' + eid + '">'
      + '<div class="cell-label">Teraz sprawdź kodem</div>'
      + '<div class="cell-body"><p class="kt-kod-info">Uzupełnij luki <code>___</code> (podpowiedź jest w komentarzu nad każdą luką) i uruchom — liczby powinny zgodzić się z tymi z kartki.</p>'
      + '<div class="code-wrap" data-editor-for="' + eid + '"><div class="cm-placeholder">' + escapeHtml(c.starter || '') + '</div></div>'
      + '<div class="cell-toolbar"><button class="run-btn" data-cell="' + eid + '" data-out="out-' + eid + '">▶ Uruchom</button>'
      + ' <button class="krok-btn" data-krok="' + eid + '" title="przewiń wykonanie linijka po linijce">👣 Krok po kroku</button></div>'
      + '<div class="output" id="out-' + eid + '"></div></div></div>';
    if (c.solution) {
      html += '<div class="cell solution" id="' + eid + '-solution">'
        + '<button class="solution-toggle" data-toggle-solution="' + eid + '">👁 Pokaż rozwiązanie</button>'
        + '<div class="solution-body" id="solbody-' + eid + '">'
        + '<div class="code-wrap" data-editor-for="' + eid + '-solution"><div class="cm-placeholder">' + escapeHtml(c.solution) + '</div></div>'
        + '<div class="cell-toolbar">' + przyciskUruchomZad(eid + '-solution', 'Uruchom rozwiązanie', !!c.lokalny) + '</div>'
        + '<div class="output" id="out-' + eid + '-solution"></div>'
        + (c.wniosek ? '<p class="zad-wniosek-wz"><b>Przykładowy wniosek:</b> ' + c.wniosek + '</p>' : '')
        + '</div></div>';
    }
    zadaniaKontekst[eid] = Object.assign(zadaniaKontekst[eid] || {}, { solution: c.solution });
    return html;
  }
  function kartkaSprawdz(eid, pokaz) {
    const box = document.getElementById(eid + '-kartka');
    if (!box) return;
    if (pokaz) kartkaStan[eid] = { podpatrzone: true };
    let dobrze = 0, puste = 0, wszystkie = 0;
    box.querySelectorAll('.kt-krok').forEach(kr => {
      let krokOk = true;
      kr.querySelectorAll('.kt-linia').forEach(li => {
        const p = li.querySelector('.kt-pole'), znak = li.querySelector('.kt-znak');
        const odp = Number(p.dataset.odp), tol = Number(p.dataset.tol);
        if (pokaz) p.value = String(odp).replace('.', ',');
        const v = kartkaLiczba(p.value);
        wszystkie++;
        li.classList.remove('kt-ok', 'kt-zle');
        if (v === null) { puste++; krokOk = false; znak.textContent = ''; return; }
        if (Math.abs(v - odp) <= tol) { dobrze++; li.classList.add('kt-ok'); znak.textContent = '✓'; }
        else { krokOk = false; li.classList.add('kt-zle'); znak.textContent = (Math.abs(v + odp) <= tol && odp !== 0) ? '✗ zgubiony minus?' : '✗'; }
      });
      const zn = kr.querySelector('.kt-znaczy');
      if (zn) zn.hidden = !krokOk;
    });
    const licz = box.querySelector('.kt-licznik');
    const zle = wszystkie - dobrze - puste;
    licz.textContent = dobrze === wszystkie ? (pokaz ? ' Odpowiedzi wpisane — przeczytaj „Co to znaczy” pod krokami.' : ' 🎉 Wszystko dobrze: ' + dobrze + ' z ' + wszystkie + '.')
      : ' ' + dobrze + ' z ' + wszystkie + ' dobrze' + (zle ? ' · do poprawy: ' + zle : '') + (puste ? ' · puste: ' + puste : '') + '. Przy ✗ przeczytaj jeszcze raz kroki i „←” obok pola.';
    box.querySelector('.kt-wniosek').hidden = dobrze !== wszystkie;
    if (window.NaukaLog && !pokaz) NaukaLog.zapisz({ typ: 'kartka', id: eid, dobrze: dobrze, wszystkie: wszystkie, podpatrzone: !!(kartkaStan[eid] || {}).podpatrzone });
  }
  document.addEventListener('click', function (e) {
    const b = e.target.closest ? e.target.closest('.kt-sprawdz, .kt-pokaz') : null;
    if (!b) return;
    e.preventDefault();
    kartkaSprawdz(b.dataset.eid, b.classList.contains('kt-pokaz'));
  });
  document.addEventListener('keydown', function (e) {   // Enter w polu = przejdź do następnego pola
    if (e.key !== 'Enter' || !e.target.classList || !e.target.classList.contains('kt-pole')) return;
    e.preventDefault();
    const pola = Array.from(e.target.closest('.zad-kartka').querySelectorAll('.kt-pole'));
    const nast = pola[pola.indexOf(e.target) + 1];
    if (nast) nast.focus(); else kartkaSprawdz(e.target.closest('.zad-kartka').id.replace(/-kartka$/, ''), false);
  });

  // 21.12 (Marcin): „✅ Sprawdź wynik” zaraz pod wnioskiem — rozwiązanie wzorcowe przeniesione pod przyciski sprawdzania
  function przeniesRozwiazanie(box, eid, poCzym) {
    const sol = box.querySelector('#' + CSS.escape(eid + '-solution')), cel = box.querySelector(poCzym);
    if (sol && cel) cel.after(sol);
  }

  function renderujCwiczenie(c, eid, wstawkaPrzedEdytorem) {
    if (c.kartka) return renderujZadanieKartka(c, eid);
    if (c.stopnie) return renderujZadanieNowe(c, eid, wstawkaPrzedEdytorem);
    const badge = c.difficulty === 'easy' ? '🟢 łatwe' : (c.difficulty === 'medium' ? '🟡 średnie' : '🔴 trudne');
    let html = '<div class="cell exercise" id="' + eid + '">'
      + '<div class="cell-label">Ćwiczenie — ' + badge + '</div>'
      + '<div class="cell-body"><h3>' + escapeHtml(c.title) + linkZadania(c) + '</h3>'
      + (c.solution ? '<div class="gen-uzyj">🧰 <b>Użyjesz:</b> ' + narzedziaZadania(c).map(x => '<span class="gen-narz">' + NAZWY_NARZ[x] + '</span>').join(' ') + '</div>' : '')
      + (c.html || '')
      + (wstawkaPrzedEdytorem || '')
      + '<div class="code-wrap" data-editor-for="' + eid + '"><div class="cm-placeholder">' + escapeHtml(c.starter || '') + '</div></div>'
      + '<div class="cell-toolbar"><button class="run-btn" data-cell="' + eid + '" data-out="out-' + eid + '">▶ Uruchom</button>'
      + ' <button class="krok-btn" data-krok="' + eid + '" title="przewiń wykonanie linijka po linijce">👣 Krok po kroku</button>'
      + '<button class="gen-zarowka" data-eid="' + eid + '" title="Podpowiedź: jedna linijka (Tab, aby przyjąć)">💡 Podpowiedź</button></div>'
      + '<div class="output" id="out-' + eid + '"></div></div></div>';
    if (c.checkerCode) {
      EXERCISE_CHECKERS[eid] = c.checkerCode;
      html += '<div class="cell checker-simple" id="' + eid + '-checker">'
        + '<div class="cell-toolbar"><button class="check-btn" data-checker="' + eid + '">✅ Sprawdź rozwiązanie</button></div>'
        + '<div class="check-result" id="check-' + eid + '"></div></div>';
    }
    if (c.solution) {
      html += '<div class="cell solution" id="' + eid + '-solution">'
        + '<button class="solution-toggle" data-toggle-solution="' + eid + '">👁 Pokaż rozwiązanie</button>'
        + '<div class="solution-body" id="solbody-' + eid + '">'
        + '<div class="code-wrap" data-editor-for="' + eid + '-solution"><div class="cm-placeholder">' + escapeHtml(c.solution) + '</div></div>'
        + '<div class="cell-toolbar"><button class="run-btn" data-cell="' + eid + '-solution" data-out="out-' + eid + '-solution">▶ Uruchom rozwiązanie</button></div>'
        + '<div class="output" id="out-' + eid + '-solution"></div></div></div>';
    }
    return html;
  }

  // 👍/👎 + komentarz pod zadaniem — trafia do lokalnego dziennika (i do raportu, jeśli zechcesz).
  function opiniaHtml() {
    return '<div class="op-box"><span class="op-pyt">Jak Ci poszło z tym zadaniem?</span>'
      + '<button class="op-btn" data-ocena="1" title="zadanie jasne i w porządku">👍</button>'
      + '<button class="op-btn" data-ocena="-1" title="coś jest nie tak">👎</button>'
      + '<span class="op-szybkie" hidden>'
      +   ['niejasne polecenie', 'za trudne', 'za łatwe', 'błąd w zadaniu'].map(t => '<button class="op-tag">' + t + '</button>').join('')
      + '</span>'
      + '<div class="op-kom" hidden><textarea rows="2" placeholder="' + _T('Opcjonalnie: co było niejasne / co poprawić? (nie wpisuj danych osobowych)') + '"></textarea>'
      + '<button class="op-zapisz">Zapisz opinię</button><span class="op-ok"></span></div></div>';
  }
  function podepnijOpinie(box, c) {
    const op = box.querySelector('.op-box'); if (!op) return;
    let ocena = 0;
    const ta = op.querySelector('textarea'), ok = op.querySelector('.op-ok');
    op.querySelectorAll('.op-btn').forEach(b => b.addEventListener('click', () => {
      ocena = +b.dataset.ocena;
      op.querySelectorAll('.op-btn').forEach(x => x.classList.toggle('op-wybrana', x === b));
      op.querySelector('.op-kom').hidden = false;
      op.querySelector('.op-szybkie').hidden = ocena > 0;
      ok.textContent = '';
    }));
    op.querySelectorAll('.op-tag').forEach(b => b.addEventListener('click', () => {
      ta.value = (ta.value ? ta.value.replace(/\s+$/, '') + '; ' : '') + b.textContent; ta.focus();
    }));
    op.querySelector('.op-zapisz').addEventListener('click', () => {
      if (!ocena) return;
      if (window.NaukaLog) NaukaLog.zapisz({ typ: 'opinia', id: c.id, tytul: c.title, ocena: ocena, komentarz: ta.value.trim() });
      ok.textContent = window.NaukaLog && NaukaLog.wlaczone() ? '✓ zapisane (zostaje na Twoim komputerze)' : 'zbieranie danych jest wyłączone — nic nie zapisano';
    });
  }

  // Sprawdza, czy lokalny bridge (Claude Code) odpowiada. Cichy fallback gdy nie działa.
  async function sprawdzBridge() {
    try {
      const r = await bfetch(BRIDGE_URL + '/health', { method: 'GET' });
      if (!r.ok) return false;
      const j = await r.json();
      return !!j.ok;
    } catch (_) { return false; }
  }

  // 23.10: pula zadań (data/pula-zadan/*.js, ~0.5 MB) doładowywana przy PIERWSZYM wejściu w „Generuj zadanie”, nie przy starcie strony.
  let _pulaPromise = null;
  // EN (runda 12): treść zadań z nakładek data/en/pula-zadan/*.js (window.EN_PULA, loader dociąga je po polskich plikach) — pola całe, gotowe
  function nalozPulaEN() {
    if (!(window.JEZYK && window.JEZYK.en) || !window.EN_PULA || !Array.isArray(window.PULA_ZADAN)) return;
    window.PULA_ZADAN.forEach(c => { const n = c && window.EN_PULA[c.id]; if (n && c._jezyk !== 'en') { Object.assign(c, n); c._jezyk = 'en'; } });
  }
  function zaladujPule() {
    if (Array.isArray(window.PULA_ZADAN) && window.PULA_ZADAN.length && window.PULA_TEMATY) return Promise.resolve();
    if (_pulaPromise) return _pulaPromise;
    const M = window.MANIFEST && window.MANIFEST.pula_zadan;
    const pliki = (M && M.pliki && M.pliki.length) ? M.pliki : [];
    _pulaPromise = Promise.all(pliki.map(p => (window.LOADER && LOADER.wczytajPlik) ? LOADER.wczytajPlik(p) : Promise.reject(new Error('brak LOADER'))))
      .then(nalozPulaEN)
      .catch(e => { _pulaPromise = null; throw e; });
    return _pulaPromise;
  }
  async function widokGeneruj(cont) {
    if (cont.querySelector('#gen-losuj')) return; // zbudowane — zachowaj stan
    if (!(Array.isArray(window.PULA_ZADAN) && window.PULA_ZADAN.length)) {
      cont.innerHTML = '<div class="pracownia-tytul">Generuj zadanie</div><div class="pracownia-empty gen-wczytuje">⏳ Wczytuję zadania…</div>';
      try { await zaladujPule(); }
      catch (e) { cont.innerHTML = '<div class="pracownia-tytul">Generuj zadanie</div><div class="pracownia-empty">Nie udało się wczytać puli zadań (' + escapeHtml(String(e.message || e)) + '). Odśwież stronę i spróbuj ponownie.</div>'; return; }
      if (cont.querySelector('#gen-losuj')) return;
    }
    cont.innerHTML =
      '<div class="pracownia-tytul">Generuj zadanie</div>'
      + '<div class="gen-tryby">'
      +   '<button class="gen-tryb active" data-tryb="bezai">Bez AI</button>'
      +   '<button class="gen-tryb" data-tryb="claude" disabled title="' + _L('Wymaga własnego Claude Code', 'Needs your own Claude Code') + '">Claude Code' + TAG_CLAUDE + '</button>'
      + '</div>'
      + '<div class="gen-status">Sprawdzam Claude Code…</div>'
      + '<div class="gen-filtry">'
      +   '<label>Temat ' + selectHtml('gen-dzial', [['', 'dowolny']].concat(pulaTematy().map(t => [t.id, _T(t.nazwa) + ' (' + pulaBezAI().filter(c => c.temat === t.id).length + ')']))) + '</label>'
      +   '<label>Poziom ' + selectHtml('gen-poziom', [['', 'dowolny'], ['easy', 'łatwe'], ['medium', 'średnie'], ['hard', 'trudne']]) + '</label>'
      +   '<label>Typ ' + selectHtml('gen-typ', GEN_TYPY) + '</label>'
      +   '<label>Narzędzie ' + selectHtml('gen-narzedzie', GEN_NARZEDZIA) + '</label>'
      +   '<label>Zbiór ' + selectHtml('gen-zbior', GEN_ZBIORY) + '</label>'
      + '</div>'
      + '<div class="gen-filtry">'
      +   '<label class="gen-temat-label">Słowo w zadaniu <input id="gen-temat" type="text" placeholder="np. pętla, groupby, korelacja (puste = dowolne)" /></label>'
      + '</div>'
      + '<div class="gen-nl">'
      +   '<label>Lub opisz zadanie własnymi słowami <input id="gen-nl" type="text" placeholder="np. wygeneruj zadanie z programowania obiektowego na poziomie podstawowym" /></label>'
      +   '<span class="gen-nl-hint">działa najlepiej w trybie Claude Code; ma pierwszeństwo przed filtrami temat/typ/narzędzie</span>'
      + '</div>'
      + '<div class="gen-akcje"><button id="gen-losuj" class="gen-losuj">Losuj zadanie</button>'
      + '<button id="gen-czysc" class="gen-czysc">Wyczyść</button></div>'
      + '<div class="gen-info"></div>'
      + '<div id="gen-wynik"></div>';
    cont.querySelector('#gen-losuj').addEventListener('click', generuj);
    cont.querySelector('#gen-czysc').addEventListener('click', czyscGenerator);
    cont.querySelector('#gen-temat').addEventListener('keydown', (e) => { if (e.key === 'Enter') generuj(); });
    cont.querySelector('#gen-nl').addEventListener('keydown', (e) => { if (e.key === 'Enter') generuj(); });
    cont.querySelectorAll('.gen-tryb').forEach(b => b.addEventListener('click', () => {
      if (b.disabled) return;
      trybGen = b.dataset.tryb;
      cont.querySelectorAll('.gen-tryb').forEach(x => x.classList.toggle('active', x === b));
      cont.querySelector('#gen-losuj').textContent = (trybGen === 'bezai') ? 'Losuj zadanie' : 'Generuj';
    }));

    // Health-check: włącz tryb Claude Code, jeśli bridge odpowiada.
    const statusEl = cont.querySelector('.gen-status');
    const claudeBtn = cont.querySelector('.gen-tryb[data-tryb="claude"]');
    const ok = await sprawdzBridge();
    if (ok) {
      claudeBtn.disabled = false;
      claudeBtn.title = 'Claude Code połączony';
      statusEl.innerHTML = '<span class="gen-ok">● Claude Code połączony</span> — przełącz tryb na „Claude Code", aby generować nowe zadania.';
    } else {
      statusEl.innerHTML = '<span class="gen-notka">' + _L('Tryb „Bez AI” losuje gotowe zadania i nic więcej nie potrzebuje. Tryb „Claude Code” układa nowe zadania na zamówienie.', 'The “No AI” mode draws ready-made exercises and needs nothing else. The “Claude Code” mode writes new exercises on request.') + '</span>' + claudeJak();
    }
  }

  // Dispatcher: wybór silnika wg aktywnego trybu.
  function generuj() {
    if (trybGen === 'claude') return generujClaude();
    return generujBezAI();
  }

  // Reset filtrów i usunięcie ostatnio wygenerowanego zadania.
  function czyscGenerator() {
    ['gen-dzial', 'gen-poziom', 'gen-typ', 'gen-narzedzie', 'gen-zbior', 'gen-temat', 'gen-nl'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    const wynik = document.getElementById('gen-wynik');
    if (wynik) wynik.innerHTML = '';
    _zapasAI = null;
    const info = document.querySelector('.gen-info');
    if (info) info.innerHTML = '';
    const temat = document.getElementById('gen-temat');
    if (temat) temat.focus();
  }

  // Tryb Bez-AI: losowanie z puli window.PULA_ZADAN, filtr poziom + temat (tekst zadania).
  // ===== ✅ SPRAWDŹ WYNIK (tryb Bez AI): ocenia EFEKT, nie kod — uruchamia Twój kod i wzorcowe rozwiązanie
  // w czystych środowiskach i porównuje LICZBY w wydruku (z tolerancją na zaokrąglenia) oraz to, czy powstał wykres.
  // Inne nazwy zmiennych, inne metody, inny format wydruku — bez znaczenia, liczą się wyniki.
  const SPR_PY = [
    'def _spr_uruchom(kod):',
    '    import io, contextlib, json, ast, sys, traceback, warnings, builtins as _bi, copy as _copy',
    '    import matplotlib.pyplot as _plt',
    '    _plt.close("all")',
    '    g = globals(); ns = {"__name__": "__main__"}',
    '    _K = ("np", "pd", "stats", "integrate", "optimize", "factorial", "brentq", "sns", "plt", "penguins", "tips", "diamonds", "flights", "games_df", "polaczenie", "platforms_df", "receipts_df", "supermarket_df", "run_sql", "df_mieszkania", "df_sklep", "df_dojazdy", "df_oceny", "df_pogoda", "df_miasta", "df_flats", "df_shop", "df_commute", "df_grades", "df_weather", "df_cities")',
    '    for k in _K:',
    '        if k in g:',
    '            v = g[k]',
    // kopie wspólnych danych: df.drop(..., inplace=True) w kodzie ucznia nie może psuć kolejnych zadań; kopiujemy tylko to, czego kod używa
    '            if k in kod and hasattr(v, "copy") and type(v).__module__.startswith("pandas"): v = v.copy()',
    '            elif k in kod and isinstance(v, (list, dict, set)): v = _copy.deepcopy(v)',
    '            ns[k] = v',
    '    buf = io.StringIO(); blad = None; linia = None; ram = []',
    '    _pd = sys.modules.get("pandas")',
    // 22.12 runda 8: print(ramka) zapamiętuje, które linie wydruku to ramka i ile ma wierszy — wiersze liczymy ramka po ramce
    // (indeks z datami czy nazwami też), a dodatkowy podgląd df.head() da się pominąć
    '    def _print(*a, **kw):',
    '        r = [x for x in a if isinstance(x, (_pd.DataFrame, _pd.Series))] if _pd is not None and kw.get("file") is None and len(ram) < 60 else []',
    '        p = buf.getvalue().count("\\n") if len(r) == 1 else 0',
    '        _bi.print(*a, **kw)',
    '        if len(r) == 1:',
    '            try:',
    '                x = r[0]; n = len(x); L = str(x).count("\\n") + 1; ser = isinstance(x, _pd.Series)',
    '                w = p + (1 if any(q is not None for q in x.index.names) else 0) if ser else p + L - n',
    '                if n <= 60: ram.append({"a": p, "b": p + L, "n": n, "w": w, "i": int(x.index.nlevels == 1 and x.index.name is None and _pd.api.types.is_integer_dtype(x.index.dtype))})',
    '                else: ram.append({"a": p, "b": p + L, "n": n, "w": p + L, "i": 0})',
    '            except Exception: pass',
    '    ns["print"] = _print',
    '    def _disp(*a, **kw):',
    '        for x in a: _print(x)',
    '    ns["display"] = _disp',
    // 22.12 runda 8: szeroka ramka bez „...” w środku — inaczej brakowało wartości z ukrytych kolumn
    '    opc = _pd.option_context("display.max_columns", None, "display.width", 1000) if _pd is not None else contextlib.nullcontext()',
    '    with warnings.catch_warnings():',
    '        warnings.simplefilter("ignore")',
    '        try:',
    '            with contextlib.redirect_stdout(buf), opc, globals().get("_limit_czasu", contextlib.nullcontext)():',   // 21.12 runda 5 (A5): pętla bez końca → TimeoutError po 30 s
    '                t = ast.parse(kod); last = None',
    '                if t.body and isinstance(t.body[-1], ast.Expr):',
    '                    last = ast.Expression(t.body.pop().value); ast.fix_missing_locations(last)',
    '                exec(compile(t, "<twoj kod>", "exec"), ns)',
    '                if last is not None:',
    '                    v = eval(compile(last, "<twoj kod>", "eval"), ns)',
    '                    if v is not None: _print(v)',
    '        except BaseException as e:',
    '            blad = type(e).__name__ + ": " + str(e)[:300]',
    // 22.12 runda 8: numer linijki i „Did you mean” — ta sama podpowiedź co przy ▶
    '            try:',
    '                if isinstance(e, SyntaxError): linia = e.lineno',
    '                else:',
    '                    for f in traceback.extract_tb(e.__traceback__):',
    '                        if f.filename == "<twoj kod>": linia = f.lineno',
    '                    if isinstance(e, (NameError, AttributeError)): blad = list(traceback.TracebackException.from_exception(e).format_exception_only())[-1].strip()[:400]',
    '            except Exception: pass',
    '    globals()["_spr_ns"] = ns if blad else None',
    // 21.12 runda 5: liczby ze wspólnych zbiorów, których kod używa (przepisana kolumna wejściowa to nie wynik)
    // oraz opis wykresów (tytuł, osie, liczba słupków) — do sprawdzenia, o co prosi zadanie
    '    dane = set(); slo = set()',
    '    for k in _K:',
    '        v = g.get(k)',
    '        if k in kod and type(v).__module__.startswith("pandas") and hasattr(v, "select_dtypes") and len(dane) < 20000:',
    '            try:',
    '                for x in v.select_dtypes("number").to_numpy().ravel()[:20000]:',
    '                    if x == x: dane.add(round(float(x), 6))',
    '                import re as _re',
    '                for c in v.select_dtypes(exclude="number").columns[:10]:',
    '                    if v[c].nunique() <= 60: slo.update(str(q) for q in v[c].dropna().unique())',
    '                    for s in v[c].astype(str).head(3000):',
    '                        for m in _re.findall(r"(?<![A-Za-z_\\d.])-?\\d+(?:[.,]\\d+)?", s): dane.add(round(float(m.replace(",", ".")), 6))',
    '            except Exception: pass',
    '    wyk = []',
    '    for n in _plt.get_fignums()[:4]:',
    '        for ax in _plt.figure(n).axes[:6]:',
    '            try: wyk.append({"t": ax.get_title() or (ax.figure._suptitle.get_text() if getattr(ax.figure, "_suptitle", None) else ""), "x": ax.get_xlabel(), "y": ax.get_ylabel(), "p": len(ax.patches), "s": sum(type(q).__name__ == "Rectangle" for q in ax.patches), "l": sum(len(q.get_xdata()) > 0 for q in ax.lines), "k": len(ax.collections), "n": sum(bool(q.get_text().strip()) for q in ax.texts), "leg": int(ax.get_legend() is not None or bool(ax.figure.legends))})',
    '            except Exception: pass',
    '    nfig = len(_plt.get_fignums())',
    '    _plt.close("all")',
    '    return json.dumps({"out": buf.getvalue()[:20000], "blad": blad, "nfig": nfig, "dane": sorted(dane)[:20000], "wyk": wyk, "ram": ram, "slo": sorted(slo)[:600], "linia": linia})'].join('\n');
  let _sprGotowy = false;
  const _sprWzorzec = {};
  async function sprUruchom(kod) {
    const py = await (typeof pyodideReadyPromise !== 'undefined' ? pyodideReadyPromise : window.pyodideReadyPromise);
    if (!py) throw new Error('Pyodide niedostępny');
    if (!_sprGotowy) { await py.runPythonAsync(SPR_PY); _sprGotowy = true; }
    if (komorkaWymagaSQL(kod)) await zapewnijSQL(py);
    await zapewnijBazyDlaKodu(py, kod);
    if (komorkaWymagaML(kod)) await zapewnijML(py);
    if (komorkaWymagaSklearn(kod)) await zapewnijSklearn(py);
    if (komorkaWymagaSQLAlchemy(kod)) await zapewnijSQLAlchemy(py);
            if (komorkaWymagaOpenpyxl(kod)) await zapewnijOpenpyxl(py);
    py.globals.set('_spr_kod', kod);
    return JSON.parse(py.runPython('_spr_uruchom(_spr_kod)'));
  }
  // ── sprawdzarka: czyste funkcje (bez DOM i Pythona) — od tego znacznika do „koniec czystych funkcji” testuje je node ──
  const SPR_RE_LICZBA = /(?<![A-Za-z_\d.])-?\d+(?:[.,]\d+)?(?:e[-+]?\d+)?/gi;
  const sprLiczba = x => ({ s: x, v: parseFloat(x.replace(',', '.')), d: (x.split(/[.,]/)[1] || '').replace(/e.*/i, '').length });
  // 21.12 runda 6: data / godzina (2026-03-02, 12:30:00) to jedna wartość, nie trzy liczby wyniku
  const SPR_RE_DATA = /(?<![\d.])\d{4}-\d{2}-\d{2}(?:[ T]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?)?(?![\d.])|(?<![\d.:])\d{1,2}:\d{2}(?::\d{2})?(?![\d:])/g;
  const sprBezDat = t => String(t).replace(SPR_RE_DATA, m => m.replace(/\d/g, 'D'));
  const sprLiczby = t => (sprBezDat(t).match(SPR_RE_LICZBA) || []).map(sprLiczba);
  const sprNorm = t => String(t).toLowerCase().replace(/[\u201e\u201d'"]/g, '"').replace(/\s+/g, ' ').trim();
  const sprLinie = t => String(t || '').split('\n').map(sprNorm).filter(Boolean);
  function sprPasuje(e, s) {
    if (e.d === 0 && s.d === 0 && !/e/i.test(e.s + s.s)) return e.v === s.v;   // 21.12 runda 4: liczby całkowite (liczebności) dokładnie — 888 ≠ 889
    if (Math.abs(e.v - s.v) <= Math.max(1e-9, Math.abs(e.v) * 0.006)) return true;
    // zaokrąglenie (0.4567 vs 0.46) — tylko gdy uczeń podał część ułamkową albo liczby miejsc różnią się najwyżej o 1;
    // samo „12” nie pasuje do 12.3456 (inaczej print(list(range(11))) „trafiał” w każdy ułamek)
    if (s.d < 1 && Math.abs(e.d - s.d) > 1) return false;
    const d = Math.min(e.d, s.d), f = Math.pow(10, d);
    return Math.round(e.v * f) === Math.round(s.v * f);
  }
  // wydruk → kolejne wartości: liczby i słowa (wielkość liter ma znaczenie — „Gdańsk” ≠ „gDAńSK”); interpunkcja i nawiasy pomijane
  const sprTokeny = t => (String(t).match(/(?<![A-Za-z_\d.])-?\d+(?:[.,]\d+)?(?:e[-+]?\d+)?|[\p{L}_][\p{L}\p{N}_]*/giu) || [])
    .map(x => /^[-\d]/.test(x) ? Object.assign(sprLiczba(x), { n: 1 }) : { s: x });
  const sprTokPasuje = (e, s) => e.n ? !!s.n && sprPasuje(e, s) : !s.n && e.s === s.s;
  // Napisy wpisane w wywołania print(...) w kodzie Pythona: [{ t: stałe części napisów, staly: print ma same stałe }].
  // f-stringi: bez części {…}. Prosty skaner (komentarze, ', ", ''', """, przedrostki r/f/b/u).
  function sprPrinty(kod) {
    const k = String(kod || ''), wyn = [];
    const czytajNapis = i => {          // i = pozycja cudzysłowu; zwraca { koniec, tresc }
      const q3 = k.substr(i, 3), q = (q3 === '"""' || q3 === "'''") ? q3 : k[i];
      let j = i + q.length, tresc = '';
      while (j < k.length && k.substr(j, q.length) !== q) { if (k[j] === '\\') { tresc += /[ntr]/.test(k[j + 1] || '') ? ' ' : (k[j + 1] || ''); j += 2; continue; } if (q.length === 1 && k[j] === '\n') break; tresc += k[j++]; }
      return { koniec: j + q.length, tresc };
    };
    const przedrostek = i => { const m = /([rRbBfFuU]{1,2})$/.exec(k.slice(Math.max(0, i - 2), i)); return m && !/[\w]/.test(k[i - m[1].length - 1] || '') ? m[1] : ''; };
    const bezWyrazen = s => s.replace(/\{\{|\}\}/g, ' ').replace(/\{[^{}]*\}/g, '\u0000');   // \u0000 = miejsce wyrażenia (granica kawałków)
    // print w gałęzi if / elif / else / except: jego napis to wynik („jest nieparzysta”), nie etykieta
    const GAL = /^\s*(if|elif|else|except)\b/;
    const wGalezi = i => {
      const pocz = k.lastIndexOf('\n', i - 1) + 1, przed = k.slice(pocz, i);
      if (przed.trim()) return GAL.test(przed);
      const wc = przed.length, lin = k.slice(0, pocz).split('\n');
      for (let j = lin.length - 1; j >= 0; j--) {
        const l = lin[j]; if (!l.trim() || /^\s*#/.test(l)) continue;
        if (l.length - l.trimStart().length < wc) return GAL.test(l);
      }
      return false;
    };
    let i = 0;
    while (i < k.length) {
      const c = k[i];
      if (c === '#') { while (i < k.length && k[i] !== '\n') i++; continue; }
      if (c === '"' || c === "'") { i = czytajNapis(i).koniec; continue; }
      if (/[A-Za-z_]/.test(c)) {
        const m = /^[A-Za-z_]\w*/.exec(k.slice(i, i + 40)), slowo = m[0];
        let j = i + slowo.length;
        if (slowo === 'print' && !/[\w.]/.test(k[i - 1] || '')) {
          while (k[j] === ' ' || k[j] === '\t') j++;
          if (k[j] === '(') {
            // teksty: tylko napisy na wierzchu argumentów (napis w [ ] / ( ), np. df["kwota"], to nie etykieta)
            let gl = 1, x = j + 1, teksty = [], reszta = '';
            while (x < k.length && gl > 0) {
              const d = k[x];
              if (d === '"' || d === "'") { const p = przedrostek(x), n = czytajNapis(x); if (gl === 1) teksty.push(...(/f/i.test(p) ? bezWyrazen(n.tresc).split('\u0000') : [n.tresc])); reszta = reszta.slice(0, reszta.length - p.length); if (/f/i.test(p) && /\{[^{]/.test(n.tresc.replace(/\{\{/g, ''))) reszta += 'x'; x = n.koniec; continue; }
              if (d === '#') { while (x < k.length && k[x] !== '\n') x++; continue; }
              if (d === '(' || d === '[' || d === '{') gl++; else if (d === ')' || d === ']' || d === '}') gl--;
              if (gl > 0) reszta += d;
              x++;
            }
            // „stały” print: poza napisami tylko przecinki, spacje, + i argumenty sep=/end=
            const staly = !reszta.replace(/\b(sep|end)\s*=/g, '').replace(/[\s,+]/g, '');
            // etykiety: wszystkie napisy; w gałęzi if/else/except tylko kawałki kończące się dwukropkiem („Błąd:”)
            const galaz = wGalezi(i);
            wyn.push({ t: teksty.join(' '), cz: teksty, staly, galaz, etyk: (galaz ? teksty.filter(t => /:\s*$/.test(t)) : teksty).join(' ') });
            i = x; continue;
          }
        }
        i = j; continue;
      }
      i++;
    }
    return wyn;
  }
  // 21.12 runda 7: tekst zapytań SQL z kodu Pythona — treść napisów ze słowem SELECT, bez CREATE TABLE / INSERT (to dane, nie zapytanie)
  function sprSQL(kod) {
    const k = String(kod || ''), wyn = [];
    let i = 0;
    while (i < k.length) {
      const c = k[i];
      if (c === '#') { while (i < k.length && k[i] !== '\n') i++; continue; }
      if (c === '"' || c === "'") {
        const q3 = k.substr(i, 3), q = (q3 === '"""' || q3 === "'''") ? q3 : c;
        let j = i + q.length;
        while (j < k.length && k.substr(j, q.length) !== q) { if (k[j] === '\\') j++; else if (q.length === 1 && k[j] === '\n') break; j++; }
        const t = k.slice(i + q.length, j);
        if (/\bselect\b/i.test(t)) wyn.push(t.replace(/\b(?:insert\s+into|create\s+table)\b[\s\S]*?(?:;|$)/gi, ' '));
        i = j + q.length; continue;
      }
      i++;
    }
    return wyn.join('\n');
  }
  // kolejne wartości wzorca → najdłuższy wspólny podciąg z wartościami ucznia (kolejność ma znaczenie); zwraca indeksy braków
  function sprKolejno(wz, tw, pasuje) {
    // 21.12 runda 5: przy równej liczbie dopasowań wybieramy to z większą liczbą IDENTYCZNYCH zapisów —
    // inaczej wzorcowe „0” (COUNT) łapało „0.0” ucznia z sąsiedniej kolumny i jako brak wskazywało „0.0”
    const n = wz.length, m = tw.length, L = [], W = 1000;
    const wart = (i, j) => pasuje(wz[i], tw[j]) ? W + (wz[i].s === tw[j].s ? 1 : 0) : 0;
    for (let i = 0; i <= n; i++) L.push(new Float64Array(m + 1));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) { const v = wart(i, j); L[i][j] = Math.max(v ? L[i + 1][j + 1] + v : 0, L[i + 1][j], L[i][j + 1]); }
    const brak = []; let i = 0, j = 0;
    while (i < n) {
      const v = j < m ? wart(i, j) : 0;
      if (v && L[i][j] === L[i + 1][j + 1] + v) { i++; j++; }
      else if (j < m && L[i][j + 1] === L[i][j]) j++;
      else { brak.push(i); i++; }
    }
    return brak;
  }
  // indeks wierszy ramki (0, 1, 2… albo 1, 2, 3… na początku kolejnych linii) to nie wynik — uczeń może wypisać bez indeksu
  // → { lin, bloki: [[pierwsza, ostatnia linia], …], jeden: bloki z jednym wierszem (ramka „   srednia\n0  4293.64”) }
  function sprIndeks(out) {
    const lin = String(out || '').split('\n'), nr = lin.map(l => { const m = /^\s*(\d+)(?=\s)/.exec(l); return m ? +m[1] : null; });
    // 21.12 runda 5: ramka z jednym wierszem („   srednia\n0  4293.64”) — „0” pod nagłówkiem bez liczb to też indeks
    const naglowek = l => l !== undefined && /^\s+\S/.test(l) && !/\d/.test(l);
    const bloki = [], wBloku = new Set();
    for (let i = 0; i < lin.length; i++) {
      if (nr[i] !== 0 && nr[i] !== 1) continue;
      let j = i; while (j + 1 < lin.length && nr[j + 1] === nr[j] + 1) j++;
      // 22.12 runda 8: „3 wiersze” wypisane pod ramką z indeksem 0, 1, 2 to nie jej czwarty wiersz (wiersze ramki mają równą długość)
      const dl = k => lin[k].trimEnd().length;
      if (j - i >= 1 && dl(j) !== dl(j - 1) && (j - i >= 2 ? dl(j - 1) === dl(j - 2) : naglowek(lin[i - 1]) && dl(i) === dl(i - 1))) j--;
      if (j - i >= 1 || (nr[i] === 0 && naglowek(lin[i - 1]))) { bloki.push([i, j]); for (let k = i; k <= j; k++) wBloku.add(k); }
      i = j;
    }
    // 21.12 runda 7: indeks „z dziurami” (2, 5, 8, 11…) po filtrze / sortowaniu — liczby od początku linii, wyrównane do lewej,
    // pod nagłówkiem ramki zaczynającym się od spacji (co najmniej tak szerokiej jak numer) albo nad stopką Series (Name: / dtype:)
    const wiersz = l => /^(\d+)\s+\S/.exec(l);
    for (let i = 0; i < lin.length; i++) {
      if (wBloku.has(i) || !wiersz(lin[i]) || (i > 0 && wiersz(lin[i - 1]))) continue;
      let j = i; while (j + 1 < lin.length && !wBloku.has(j + 1) && wiersz(lin[j + 1])) j++;
      const nry = lin.slice(i, j + 1).map(l => wiersz(l)[1]), szer = Math.max(...nry.map(x => x.length));
      const kol = new Set(lin.slice(i, j + 1).map(l => l.trimEnd().length));   // wiersze ramki pandas mają równą długość (kolumny wyrównane)
      const nag = i > 0 && /^\s+\S/.test(lin[i - 1]) && /^\s*/.exec(lin[i - 1])[0].length >= szer;
      const stopka = /^(Name: |dtype: )/.test(lin[j + 1] || '');
      if (j > i && kol.size === 1 && new Set(nry).size === nry.length && (nag || stopka)) { bloki.push([i, j]); for (let k = i; k <= j; k++) wBloku.add(k); }
      i = j;
    }
    return { lin, bloki: bloki.sort((a, b) => a[0] - b[0]) };
  }
  function sprBezIndeksu(out) {
    const { lin, bloki } = sprIndeks(out);
    bloki.forEach(([i, j]) => { for (let k = i; k <= j; k++) lin[k] = lin[k].replace(/^(\s*)\d+/, (m, sp) => sp + ' '.repeat(m.length - sp.length)); });
    return lin.join('\n');
  }
  // najdłuższy ciąg kolejnych liczb całkowitych (3, 4, 5, 6…) — wydruk typu print(list(range(11)))
  const sprCiag = l => { let m = 0, k = 0; l.forEach((x, i) => { k = i && !x.d && !l[i - 1].d && x.v === l[i - 1].v + 1 ? k + 1 : 1; if (k > m) m = k; }); return m; };
  // stałe wartości dwóch uruchomień wzorca (to, co zmienia się między uruchomieniami — czas, losowość — pomijamy)
  const sprStale = (la, lb, pas) => la.length === lb.length ? la.filter((x, i) => pas(x, lb[i])) : la.filter(x => lb.some(y => pas(x, y)));
  // Wzorzec z dwóch wydruków rozwiązania (a, b) i jego kodu.
  //  • tryb „liczby”: liczby-wyniki (bez liczb wpisanych w kod — „50 krokach”, „eta=0.1”, dane);
  //  • tryb „wartości”, gdy wszystkie liczby pochodzą z danych w kodzie: liczby i słowa-wyniki po kolei, bez etykiet z print("…", x);
  //  • tryb „linie” (dawny), gdy nie ma ani liczb, ani słów-wyników.
  // 21.12 (test na sucho): napisy, które kod wzorca SAM tworzy jako wynik — wartości słownika ({1: "pierwsza"} w map / replace,
  // lambda x: "duża"), labels=[…] (pd.cut), np.where / np.select. Gdy pojawiają się w wydruku wzorca, są częścią wyniku
  // (zadanie „zamień cyferki na słowa”) — same liczby nie wystarczą. Nazwy kolumn i napisy z print("…") się nie liczą.
  function sprSlowaKodu(rozw) {
    const k = String(rozw || '').replace(/#.*$/gm, ''), wyn = [];
    const napisy = t => (t.match(/(["'])((?:(?!\1)[^\\\n])+)\1/g) || []).map(x => x.slice(1, -1));
    (k.match(/:\s*(["'])((?:(?!\1)[^\\\n])+)\1/g) || []).forEach(x => wyn.push(...napisy(x)));
    (k.match(/labels\s*=\s*\[[^\]]*\]/g) || []).forEach(x => wyn.push(...napisy(x)));
    (k.match(/\.(?:where|select)\([^\n]*/g) || []).forEach(x => wyn.push(...napisy(x)));
    const sl = new Set();
    const PROSTE = new Set(['do', 'od', 'po', 'na', 'za', 'ze', 'we', 'nad', 'pod', 'lub', 'oraz', 'ponad', 'powyżej', 'poniżej', 'to', 'up', 'to', 'and', 'or', 'over', 'under']);   // słowa z etykiet przedziałów („do 30”) — nie są wynikiem
    wyn.forEach(t => sprTokeny(t).forEach(x => { if (!x.n && x.s.length > 1 && !PROSTE.has(x.s.toLowerCase())) sl.add(x.s); }));
    return sl;
  }
  // 22.12 runda 8: „k=3:” z f"k={k}: …" w pętli to podpis wiersza, nie wynik — uczeń może wypisać same wartości
  function sprBezPodpisow(rozw, out) {
    const petle = new Set([...String(rozw).matchAll(/\bfor\s+([\w\s,()]+?)\s+in\b/g)].flatMap(m => m[1].match(/\w+/g) || []));
    [...String(rozw).matchAll(/(?<![\w}])(\w+)( ?= ?)\{(\w+)\}/g)].filter(m => petle.has(m[3])).forEach(m => {
      out = out.replace(new RegExp('(?<![\\w])' + m[1] + m[2] + '-?\\d+(?:\\.\\d+)?', 'g'), x => x.replace(/\d/g, ' '));
    });
    return out;
  }
  function sprWzorzec(rozw, a, b) {
    // + numery wierszy ramki po filtrze (0, 4, 16, 20) — zna je Python
    const bezNr = (x, o) => { const l = o.split('\n'); (x.ram || []).filter(r => r.i && r.n > 1).forEach(r => { for (let i = r.w; i < r.w + r.n && i < l.length; i++) l[i] = l[i].replace(/^\s*\d+(?=\s)/, m => ' '.repeat(m.length)); }); return l.join('\n'); };
    const ao = sprBezIndeksu(bezNr(a, sprBezPodpisow(rozw, a.out))), bo = sprBezIndeksu(bezNr(b, sprBezPodpisow(rozw, b.out)));
    const la = sprLiczby(ao), lb = sprLiczby(bo);
    const stale = sprStale(la, lb, sprPasuje);
    const stalaWKodzie = new Set(sprLiczby(rozw).map(x => x.v));   // wartością: 12.00 w wydruku = 12.0 w kodzie
    // 21.12 runda 3: liczba z kropką w wydruku („0.” z tablicy wyników), a w kodzie tylko całkowita (random_state=0, n_splits=3)
    // to wynik, nie przepisana stała — inaczej zadanie „Zero procent trafności?” zaliczało dowolne trafności KFold
    const stalaUlamek = new Set(sprLiczby(rozw).filter(x => /[.,]/.test(x.s)).map(x => x.v));
    // numpy: „[0. 0. 0.]” = 0.0 — tylko w nawiasach tablicy (poza nimi „po 1. epoce” to liczebnik porządkowy)
    const zKropka = new Set((ao.match(/\[[^\[\]]*\]/g) || []).flatMap(t => t.match(/(?<![\w.])-?\d+\.(?![\w])/g) || []).map(parseFloat));
    // 21.12 runda 5: „Min: 10” / „Mediana: 22” — liczba sama w linii, zaraz po etykiecie z dwukropkiem, jest odpowiedzią,
    // nawet gdy jest w danych w kodzie (min, max i mediana zawsze są którąś z danych)
    // (licznik, nie zbiór: „R: 16” nie robi wyniku z „Conv2D 16 filtrów” w tym samym wydruku)
    const poEtykiecie = {};
    [...ao.matchAll(/(?<![\p{L}\p{N}_])[\p{L}][\p{L}()%-]*:\s*(-?\d+(?:[.,]\d+)?)(?![\d.,])/gu)].forEach(m => { poEtykiecie[m[1]] = (poEtykiecie[m[1]] || 0) + 1; });
    const wyniki = stale.filter(x => !stalaWKodzie.has(x.v) || ((/[.,]/.test(x.s) || zKropka.has(x.v)) && !stalaUlamek.has(x.v)) || (poEtykiecie[x.s] > 0 && poEtykiecie[x.s]--));
    let wartosci = [], linie = [];
    if (!wyniki.length) {
      const etyk = sprTokeny(sprPrinty(rozw).map(p => p.etyk).join(' '));   // stały napis poza gałęzią też nie jest wynikiem
      const etS = new Set(etyk.map(x => x.s));
      const bezN = (x, o) => { const l = o.split('\n'); (x.ram || []).forEach(r => { for (let i = r.a; i < r.w; i++) l[i] = ''; }); return l.join('\n'); };   // 22.12 runda 8: nazwy kolumn ramki to nie wynik
      wartosci = sprStale(sprTokeny(bezN(a, ao)), sprTokeny(bezN(b, bo)), sprTokPasuje).filter(x => !etS.has(x.s)).slice(0, 80);
      if (!wartosci.length) linie = sprLinie(a.out).filter(l => sprLinie(b.out).includes(l)).slice(0, 40);
    }
    let slowa = [];
    if (wyniki.length) {
      const zKodu = sprSlowaKodu(rozw), etS = new Set(sprTokeny(sprPrinty(rozw).map(p => p.etyk).join(' ')).map(x => x.s));
      const wB = new Set(sprTokeny(bo).filter(x => !x.n).map(x => x.s));
      // 21.12 runda 2: typy kolumn w wydruku (bool, category…) też są wynikiem — zadanie „dobre typy” zaliczało samo print(3)
      const TYPY = new Set(['bool', 'category', 'int64', 'int32', 'float64', 'float32', 'object', 'string', 'datetime64', 'timedelta64']);
      // stopka Series „dtype: float64” / „Name: …, dtype: int64” to nie wynik — typy liczą się tylko poza nią
      const typyW = new Set(sprTokeny(ao.split('\n').filter(l => !/dtype:/.test(l)).join('\n')).map(x => x.s));
      const wyn = x => !x.n && wB.has(x.s) && !etS.has(x.s) && (zKodu.has(x.s) || (TYPY.has(x.s) && typyW.has(x.s)));
      slowa = [...new Set(sprTokeny(ao).filter(wyn).map(x => x.s))].slice(0, 20);
    }
    return { liczby: wyniki.slice(0, 80), slowa, wartosci, linie, ileLiczb: la.length, kodLiczby: [...stalaWKodzie], zDanych: a.dane || [], wyk: a.wyk || [], ciag: sprCiag(la), zmienne: la.length - stale.length, nfig: a.nfig, out: a.out, blad: a.blad,
      outB: b.out, ram: a.ram || null, slo: a.slo || [], rozw };
  }
  // 21.12 runda 4: liczby wpisane wprost jako argumenty print(177, 29.7) / print([0.96, 0.94]) — przepisany wynik, nie policzony
  function sprPrintLiczby(kod) {
    const wyn = [], k = String(kod).replace(/#[^\n]*/g, '');
    const re = /\bprint\s*\(/g; let m;
    while ((m = re.exec(k))) {
      let i = m.index + m[0].length, gl = 1, arg = '', args = [], nap = null;
      for (; i < k.length && gl > 0; i++) {
        const ch = k[i];
        if (nap) { arg += ch; if (ch === nap && k[i - 1] !== '\\') nap = null; continue; }
        if (ch === '"' || ch === "'") { nap = ch; arg += ch; continue; }
        if ('([{'.includes(ch)) gl++;
        if (')]}'.includes(ch)) { gl--; if (!gl) break; }
        if (ch === ',' && gl === 1) { args.push(arg); arg = ''; continue; }
        arg += ch;
      }
      args.push(arg);
      args.map(x => x.trim()).filter(x => /^[\[(]?\s*-?\d+(?:\.\d*)?(?:\s*,\s*-?\d+(?:\.\d*)?)*\s*,?\s*[\])]?$/.test(x))
        .forEach(x => wyn.push(...sprLiczby(x)));
    }
    return wyn;
  }
  // Ocena wydruku ucznia (t = { out, nfig }, kod = kod ucznia). Liczby, które uczeń sam wpisał w napis w print("… 13.0 …"), nie liczą się.
  function sprOcen(wz, t, kod) {
    // słowa — tylko z print("…") bez żadnego wyrażenia i poza gałęzią if/else (print("parzysta") w if to prawdziwy wynik)
    const lit = {}, litS = {}, pr = sprPrinty(kod);
    // 21.12 runda 5: kawałek napisu z print(…) znaleziony dosłownie w wydruku („Wagi Conv2D 16 filtrów”) — jego liczby
    // wygaszamy w tym miejscu wydruku; wcześniej odejmowało się PIERWSZE „16” w wydruku, czyli prawdziwy wynik wyżej
    let outL = String(t.out || '');
    pr.forEach(p => (p.cz || [p.t]).forEach(ch => {
      if (!/\d/.test(ch)) return;
      const i = ch.trim().length >= 4 ? outL.indexOf(ch) : -1;
      if (i >= 0) outL = outL.slice(0, i) + ch.replace(/\d/g, ' ') + outL.slice(i + ch.length);
      else sprLiczby(ch).forEach(x => { lit[x.s] = (lit[x.s] || 0) + 1; });
    }));
    sprPrintLiczby(kod).forEach(x => { lit[x.s] = (lit[x.s] || 0) + 1; });
    // 21.12 runda 5: liczby wpisane w kod ucznia, których nie ma w kodzie wzorca (pd.Series([15.9, 18.9…]), WHERE x > 4293.64,
    // DataFrame({"suma": [264.9]})) — przepisany wynik, nie policzony; małe całkowite (round(x, 1), head(3)) pomijamy
    if (wz.kodLiczby) {
      const wKodzie = new Set(wz.kodLiczby), czyste = String(kod).replace(/#[^\n]*/g, '');
      const lk = sprLiczby(czyste).filter(x => !wKodzie.has(x.v) && (x.d > 0 || Math.abs(x.v) >= 10)).reduce((o, x) => (o[x.s] = (o[x.s] || 0) + 1, o), {});
      Object.entries(lk).forEach(([s, n]) => { lit[s] = Math.max(lit[s] || 0, n); });
    }
    sprTokeny(pr.filter(p => p.staly && !p.galaz).map(p => p.t).join(' ')).forEach(x => { if (x.v === undefined) litS[x.s] = (litS[x.s] || 0) + 1; });
    const bezLit = l => l.filter(x => x.v !== undefined ? (lit[x.s] > 0 ? (lit[x.s]--, false) : true) : (litS[x.s] > 0 ? (litS[x.s]--, false) : true));
    let brak = [], brakLinii = [], ileTw = 0, ileWz = 0, kolejnosc = false, malo = false, rdzenZly = false, rdzenOk = false;
    const out = outL, bezInd = sprBezIndeksu(out);   // indeks ramki ucznia nie liczy się do nadmiaru
    if (wz.liczby.length) {
      const tw = bezLit(sprLiczby(bezInd));   // 21.12 runda 4: bez numerów wierszy (0 z indeksu „trafiało” w wynik 0.0)
      const bi0 = sprKolejno(wz.liczby, tw, sprPasuje);
      brak = bi0.map(i => wz.liczby[i].s);
      // 21.12 runda 5: trafione same liczby przepisane ze zbioru (kolumna sprzedaży, daty), a każda policzona — zła → to nie „prawie”
      if ((wz.zDanych || []).length) {
        const zd = new Set(wz.zDanych.map(v => Math.round(v * 1e6) / 1e6)), bs = new Set(bi0);
        const rdz = wz.liczby.map((x, i) => i).filter(i => !zd.has(Math.round(wz.liczby[i].v * 1e6) / 1e6));
        rdzenZly = rdz.length > 0 && rdz.length < wz.liczby.length && rdz.every(i => bs.has(i));
        rdzenOk = rdz.length > 1 && rdz.length < wz.liczby.length && !rdz.some(i => bs.has(i));
      }
      // wynik to kilka małych liczb (np. „4”, „6.5”) — da się w nie trafić, wypisując cokolwiek długiego (print(list(range(11))))
      const bi = sprLiczby(bezInd); ileWz = wz.ileLiczb; ileTw = bi.length;
      if (wz.liczby.every(e => e.d <= 1 && Math.abs(e.v) <= 100)) { malo = true; if (sprCiag(bi) >= 5 && (wz.ciag || 0) < 5) ileTw = Infinity; }
      if (brak.length) { const uz = new Set(); kolejnosc = wz.liczby.every(e => { const i = tw.findIndex((s, k) => !uz.has(k) && sprPasuje(e, s)); if (i >= 0) uz.add(i); return i >= 0; }); }
    } else if ((wz.wartosci || []).length) {
      const tw = bezLit(sprTokeny(bezInd));   // 21.12 runda 7: bez numerów wierszy ucznia (jak w trybie liczb)
      brak = sprKolejno(wz.wartosci, tw, sprTokPasuje).map(i => wz.wartosci[i].s);
      // dane przepisane hurtem (np. print(lista)) zawierają też wartości wzorca — liczb ucznia nie może być dużo więcej niż we wzorcu
      if (wz.wartosci.some(x => x.n)) { ileWz = wz.ileLiczb; ileTw = sprLiczby(bezInd).length; }
    }
    if (wz.linie.length) { const tt = sprLinie(t.out).join('\n'); brakLinii = wz.linie.filter(l => !tt.includes(l)); }
    let brakSlow = [];
    if ((wz.slowa || []).length) {   // wielkość liter bez znaczenia; słowo wpisane w print("…") ze stałym napisem się nie liczy
      const tw = new Set(bezLit(sprTokeny(out)).filter(x => !x.n).map(x => x.s.toLowerCase()));
      brakSlow = wz.slowa.filter(x => !tw.has(x.toLowerCase()));
    }
    const wszystkich = wz.liczby.length + (wz.wartosci || []).length + wz.linie.length + (wz.slowa || []).length;
    // ileWz = wszystkie liczby wydruku wzorca; tysiące liczb (cała tablica) trafią w każdy wynik z tolerancją 0.6%
    const nadmiar = ileWz > 0 && ileTw > (!wz.liczby.length ? ileWz + 2 : malo ? ileWz * 2 + 5 : ileWz * 10 + 20);
    return { brak, brakLinii, brakSlow, wszystkich, trafione: wszystkich - brak.length - brakLinii.length - brakSlow.length, nadmiar, kolejnosc, rdzenZly, rdzenOk,
      wykresOk: !wz.nfig || t.nfig >= 1, liczbyOk: !brak.length && !brakLinii.length && !brakSlow.length && !nadmiar };
  }
  // 21.12 runda 4: zadanie może wymagać słów w wydruku (np. nazw kolumn), których sam wzorzec nie uznaje za wynik — pole `wymagaj`
  function sprWymagane(c, wz) {
    if (c && c.wymagaj === 'kolumny' && wz.out) {   // klucze słownika w kodzie wzorca ({"owoc": […]}) = nazwy kolumn
      const kol = [...String(c.solution || '').matchAll(/["']([\p{L}_][\p{L}\p{N}_]*)["']\s*:/gu)].map(m => m[1]).filter(x => wz.out.includes(x));
      wz.slowa = [...new Set((wz.slowa || []).concat(kol))];
    }
    // 'liczby': wszystkie liczby wydruku (bez numerów wierszy) są wynikiem — także te, które przypadkiem są w kodzie (COUNT = 1, 2, 3 przy id 1–4)
    if (c && c.wymagaj === 'liczby' && wz.out) wz.liczby = sprLiczby(sprBezIndeksu(wz.out)).slice(0, 80);
    // 21.12 runda 7: 'wiersze' — wynikiem są całe wiersze ramki (np. kto dostaje dyplom): wszystkie wartości po kolei, liczby
    // i słowa, bez nagłówka (nazwy kolumn) i indeksu; liczba wierszy ma się zgadzać (sprUwagi)
    if (c && c.wymagaj === 'wiersze' && wz.out) {
      const { lin, bloki } = sprIndeks(wz.out), bez = sprBezIndeksu(wz.out).split('\n');
      const nag = new Set(bloki.map(([i]) => i - 1));
      wz.wartosci = sprTokeny(bez.filter((l, i) => !nag.has(i) && !/^(Name: |dtype: )/.test(lin[i])).join('\n')).slice(0, 120);
      wz.liczby = []; wz.slowa = []; wz.linie = []; wz.wiersze = true;
    }
    return wz;
  }
  // 21.12 runda 5: dodatkowe uwagi, których same liczby nie wyłapią → [{ poziom: 'prawie'|'zle', pl, en }]
  //  • więcej wierszy ramki niż we wzorcu (brak filtra, head(6) zamiast 5) • SQL: OFFSET „pod wynik”, grupowanie / łączenie w pandas
  //  • werdykt słowny odwrotny niż we wzorcu (istotna ↔ brak podstaw) • wykres bez tytułu / opisów osi, inna liczba słupków
  // liczba wierszy ramek z indeksem (bloki od 2 wierszy); naj = najdłuższa ramka
  // 22.12 runda 8: ramka po ramce → [{ n: wiersze, w: pierwsza linia wierszy }]. Ramki z print(df) zna Python (t.ram, także z datami
  // lub nazwami w indeksie), a tekstowe (to_string, Python na komputerze) rozpoznajemy po numerach wierszy
  function sprRamki(x) {
    const ram = (x.ram || []).filter(r => r.n > 0).map(r => ({ n: r.n, w: r.w, i: r.i }));
    const w = i => (x.ram || []).some(r => i >= r.a && i < r.b);
    sprIndeks(x.out).bloki.filter(([i, j]) => j > i && !w(i)).forEach(([i, j]) => ram.push({ n: j - i + 1, w: i, i: 1 }));
    return ram.sort((p, q) => q.n - p.n);
  }
  // ramki, które nie mają odpowiednika o tej samej liczbie wierszy: pary [wzorzec, uczeń] od największych
  function sprPary(wz, t) {
    const W = sprRamki(wz), T = sprRamki(t);
    const w2 = W.filter(r => { const i = T.findIndex(q => q.n === r.n); if (i < 0) return true; T.splice(i, 1); return false; });
    return w2.slice(0, T.length).map((r, i) => [r, T[i]]);
  }
  const sprOdm = (n, a1, a2, a5) => n === 1 ? a1 : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)) ? a2 : a5;
  function sprUwagi(c, wz, t, kod) {
    const u = [], k = String(kod || '').replace(/#[^\n]*/g, ''), r = String((c && c.solution) || '').replace(/#[^\n]*/g, '');
    const pary = sprPary(wz, t);
    // 21.12 runda 7: przy wymagaj 'wiersze' każdy nadmiarowy wiersz to zły wynik (np. dyplom dla kogoś, kto nie wygrał)
    // 22.12 runda 8: ramka o innym układzie (transpozycja, describe) to nie „za dużo wierszy” — liczy się ta, która zawiera wiersze wzorca
    const wZaw = pary.find(([a, b]) => b.n > a.n && sprZawiera(wz, a, t, b)), wW = wZaw ? wZaw[0].n : 0, wT = wZaw ? wZaw[1].n : 0;
    if (wZaw) u.push({ poziom: wz.wiersze || sprOcen(wz, t, kod).brak.length ? 'zle' : 'prawie', pl: 'Twój wynik ma ' + wT + sprOdm(wT, ' wiersz', ' wiersze', ' wierszy') + ', wzorzec ' + wW + ' — sprawdź filtr (WHERE / warunek) albo head()', en: 'your result has ' + wT + ' rows, the reference has ' + wW + ' — check the filter (WHERE / condition) or head()' });
    // 21.12 runda 7: mniej wierszy ramki niż we wzorcu i brakuje liczb / wartości (INNER JOIN zgubił klienta bez zamówień) — to błąd, nie „prawie”
    const mniej = pary.find(([a, b]) => b.n > 1 && b.n < a.n && a.i && b.i), nW = mniej ? mniej[0].n : 0, nT = mniej ? mniej[1].n : 0;
    if (mniej && (wz.wiersze || sprOcen(wz, t, kod).brak.length))
      u.push({ poziom: 'zle', pl: 'w wyniku brakuje wierszy: masz ' + nT + ', wzorzec ' + nW + ' — sprawdź warunek (WHERE) i rodzaj złączenia (<code>LEFT JOIN</code> zostawia wiersze bez pary)', en: 'rows are missing from the result: you have ' + nT + ', the reference ' + nW + ' — check the condition (WHERE) and the join type (<code>LEFT JOIN</code> keeps rows without a match)' });
    // 21.12 runda 7: słowo-wynik przy swojej liczbie („małe 13”) — odwrócone etykiety dawały te same słowa i liczby, tylko nie w parach
    if ((wz.slowa || []).length && wz.liczby.length) {
      const linie = x => sprBezIndeksu(x).split('\n').map(l => ({ tk: sprTokeny(l), l }));
      const lw = linie(wz.out), lt = linie(t.out), wynS = new Set(wz.liczby.map(x => x.s)), slowaL = new Set(wz.slowa.map(x => x.toLowerCase()));
      const zle = [];
      wz.slowa.forEach(s => {
        const sl = s.toLowerCase(), maS = x => x.tk.some(y => !y.n && y.s.toLowerCase() === sl);
        const gdzie = lw.filter(maS);
        if (gdzie.length !== 1 || gdzie[0].tk.filter(y => !y.n && slowaL.has(y.s.toLowerCase())).length !== 1) return;
        const lic = gdzie[0].tk.filter(y => y.n && wynS.has(y.s));
        if (!lic.length) return;
        const uT = lt.filter(x => maS(x) && x.tk.some(y => y.n));
        if (uT.length && !uT.some(x => lic.every(e => x.tk.some(y => y.n && sprPasuje(e, y))))) zle.push(s + ' — ' + lic.map(e => e.s).join(', '));
      });
      if (zle.length) u.push({ poziom: 'zle', pl: 'słowa nie stoją przy swoich liczbach — we wzorcu: ' + zle.slice(0, 3).join('; ') + '. Sprawdź kolejność etykiet (<code>labels</code>) i dopasowanie nazw do wartości', en: 'the words are not next to their numbers — in the reference: ' + zle.slice(0, 3).join('; ') + '. Check the order of the labels (<code>labels</code>) and which name goes with which value' });
    }
    if (c && c.temat === 'sql') {
      if (/\boffset\b/i.test(k) && !/\boffset\b/i.test(r)) u.push({ poziom: 'prawie', pl: '<code>OFFSET</code> dobrany pod te dane działa tylko dla nich — policz próg w zapytaniu (podzapytanie, AVG / MAX)', en: '<code>OFFSET</code> tuned to this data only works for it — compute the threshold in the query (subquery, AVG / MAX)' });
      if (/\bgroup\s+by\b/i.test(r) && !/\bgroup\s+by\b/i.test(k) && /\.(groupby|pivot_table)\s*\(/.test(k)) u.push({ poziom: 'zle', pl: 'grupujesz w pandas — to zadanie ćwiczy <code>GROUP BY</code> w zapytaniu SQL', en: 'you group in pandas — this task practises <code>GROUP BY</code> in the SQL query' });
      else if (/\bjoin\b/i.test(r) && !/\bjoin\b/i.test(k) && /\.(merge|join)\s*\(/.test(k)) u.push({ poziom: 'zle', pl: 'łączysz tabele w pandas — to zadanie ćwiczy <code>JOIN</code> w zapytaniu SQL', en: 'you join the tables in pandas — this task practises <code>JOIN</code> in the SQL query' });
      // 21.12 runda 6: wynik dopracowany w pandas / Pythonie po zapytaniu (cumsum, diff, filtr, list comprehension) — ćwiczy się SQL
      const metody = x => new Set([...x.matchAll(/(?<!["'])\.(cumsum|cumcount|cumprod|cummax|cummin|diff|shift|rank|groupby|pivot_table|merge|mean|sum|median|agg|aggregate|query|nlargest|nsmallest|value_counts|transform|apply|count|max|min|sort_values|iterrows|itertuples|pct_change|rolling|expanding|loc|iloc|where|mask|between|isin)\s*[(\[]/g)].map(m => m[1]));
      const mR = metody(r), mK = [...metody(k)].filter(x => !mR.has(x));
      const maska = x => /\w\s*\[\s*[\w.]+(?:\[\s*["'][^"']+["']\s*\]|\.\w+)\s*[<>=!]=?/.test(x);   // df[df["x"] > …] / df[df.x > …]
      const petla = x => /\bfor\b[^\n]*\bin\b[^\n]*\bif\b|\b(?:sum|len|max|min|sorted|Counter)\s*\([^\n]*\bfor\b/.test(x);
      if (!u.some(x => x.poziom === 'zle') && (mK.length || (maska(k) && !maska(r)) || (petla(k) && !petla(r))))
        u.push({ poziom: 'zle', pl: 'część wyniku liczysz w pandas / Pythonie po zapytaniu' + (mK.length ? ' (<code>.' + mK.slice(0, 3).join('()</code>, <code>.') + '()</code>)' : '') + ' — to zadanie ćwiczy SQL: całe liczenie zrób w <code>SELECT</code>',
          en: 'you compute part of the result in pandas / Python after the query' + (mK.length ? ' (<code>.' + mK.slice(0, 3).join('()</code>, <code>.') + '()</code>)' : '') + ' — this task practises SQL: do all the computing in the <code>SELECT</code>' });
      // brakuje konstrukcji, którą ćwiczy zadanie: funkcja okna, PARTITION BY, podzapytanie z progiem
      const sq = x => x.replace(/\s+/g, ' ');
      // 21.12 runda 7: nazwane okno (OVER w … WINDOW w AS (…)) = OVER (…); PARTITION BY stała (1, 'x', NULL) = brak podziału
      const okno = x => {
        let s = sq(x); const defs = {}, re = /\bwindow\s+/gi; let m;
        while ((m = re.exec(s))) {
          let i = m.index + m[0].length;
          for (;;) {
            const d = /^(\w+)\s+as\s*\(/i.exec(s.slice(i)); if (!d) break;
            let j = i + d[0].length, gl = 1; while (j < s.length && gl) { if (s[j] === '(') gl++; else if (s[j] === ')') gl--; j++; }
            defs[d[1].toLowerCase()] = s.slice(i + d[0].length, j - 1);
            const dalej = /^\s*,\s*/.exec(s.slice(j)); if (!dalej) break; i = j + dalej[0].length;
          }
        }
        s = s.replace(/\bover\s+(\w+)\b(?!\s*\()/gi, (w, n) => defs[n.toLowerCase()] !== undefined ? 'OVER (' + defs[n.toLowerCase()] + ')' : w);
        return s.replace(/partition\s+by\s+(?:-?\d+(?:\.\d+)?|'[^']*'|null)\s*(?=\)|order\b|rows\b|range\b)/gi, '');
      };
      const ileOver = x => (okno(x).match(/\bover\s*\(/gi) || []).length, ileOverBezP = x => (okno(x).match(/\bover\s*\((?![^)]*partition by)[^)]*\)/gi) || []).length;
      const sqlK = sprSQL(k), sqlR = sprSQL(r);
      // podzapytanie skorelowane zamiast okna liczy to samo — działa, ale zadanie ćwiczy funkcje okna (treść o to prosi)
      if (ileOver(r) && !ileOver(k) && /\(\s*select\b/i.test(sqlK) && !/\(\s*select\b/i.test(sqlR)) u.push({ poziom: 'prawie', pl: 'liczysz podzapytaniem zamiast funkcją okna — wynik dobry, ale to zadanie ćwiczy funkcje okna: spróbuj <code>… OVER (…)</code>', en: 'you use a subquery instead of a window function — the result is right, but this task practises window functions: try <code>… OVER (…)</code>' });
      else if (ileOver(r) && !ileOver(k)) u.push({ poziom: 'zle', pl: 'brak funkcji okna <code>OVER (…)</code> — to zadanie ćwiczy funkcje okna', en: 'no window function <code>OVER (…)</code> — this task practises window functions' });
      else if (ileOver(r) && !ileOverBezP(r) && ileOverBezP(k)) u.push({ poziom: 'zle', pl: 'okno bez <code>PARTITION BY</code> (albo z podziałem po stałej) liczy po wszystkich wierszach naraz — tu każde okno ma być osobno dla grupy', en: 'a window without <code>PARTITION BY</code> (or partitioned by a constant) runs over all rows at once — here each window must be per group' });
      const progZle = /\bwhere\b[^;]*\(\s*select\b/i.test(sq(r)) && !/\(\s*select\b|\bwith\b|\bjoin\b/i.test(sq(k));
      if (progZle) u.push({ poziom: 'zle', pl: 'próg ma policzyć zapytanie (podzapytanie <code>(SELECT AVG(…) …)</code>) — liczba wpisana na sztywno albo <code>LIMIT</code> działa tylko dla tych danych', en: 'the query should compute the threshold (a subquery <code>(SELECT AVG(…) …)</code>) — a hard-coded number or <code>LIMIT</code> only works for this data' });
      else if (/\blimit\b/i.test(k) && !/\blimit\b/i.test(r) && !/\boffset\b/i.test(k)) u.push({ poziom: 'prawie', pl: '<code>LIMIT</code> dobrany pod te dane działa tylko dla nich — wzorzec wybiera wiersze warunkiem', en: '<code>LIMIT</code> tuned to this data only works for it — the reference selects rows with a condition' });
      // 21.12 runda 7: liczba wpisana w zapytanie, której nie ma w zapytaniu wzorca — (SELECT 4293), MIN(4300), pusty WITH + „> 4300”;
      // małe liczby (ROUND(x, 2), id) i LIMIT / OFFSET pomijamy; ±1 od liczby wzorca (> 140 ↔ >= 141) jest w porządku
      if (!progZle) {
        const liczbySQL = x => [...x.replace(/'[^']*'/g, ' ').replace(/\b(?:limit|offset)\s+\d+/gi, ' ').matchAll(/(?<![\w.])-?\d+(?:\.\d+)?(?![\w.])/g)].map(m => m[0]);
        const lR = liczbySQL(sqlR).map(parseFloat);
        const reczne = [...new Set(liczbySQL(sqlK))].filter(s => { const v = parseFloat(s); return (Math.abs(v) >= 10 || v % 1 !== 0) && !lR.some(w => w === v || (v % 1 === 0 && w % 1 === 0 && Math.abs(w - v) <= 1)); });
        if (reczne.length) u.push({ poziom: 'zle', pl: 'w zapytaniu jest liczba wpisana na sztywno (' + reczne.slice(0, 3).map(x => '<code>' + x + '</code>').join(', ') + ') — próg / wartość ma policzyć samo zapytanie z danych (np. podzapytanie z <code>AVG</code> / <code>MAX</code> od kolumny), inaczej działa tylko dla tych danych', en: 'the query contains a hard-coded number (' + reczne.slice(0, 3).map(x => '<code>' + x + '</code>').join(', ') + ') — the query itself must compute the threshold / value from the data (e.g. a subquery with <code>AVG</code> / <code>MAX</code> of a column), otherwise it only works for this data' });
      }
      // napisy z wyniku albo z danych (INSERT) wpisane w zapytanie (WHERE imie IN ('Ola', 'Jan'), WHERE imie <> 'Ewa') — przepisana odpowiedź.
      // 21.12 runda 7: tylko napisy z tekstu zapytań SQL (nazwy kolumn w kodzie pandas — df[['imie']], index_col='imie' — się nie liczą)
      const napisy = x => new Set([...x.matchAll(/'([^'\n]{2,40})'/g)].map(m => m[1]));
      // 22.12 runda 8: + daty i pojedyncze litery (kody), ale tylko w warunku =, <>, IN (…) i gdy nie ma ich w treści zadania
      const wWarunku = x => new Set([...x.matchAll(/(?:=|<>|!=|[<>]=?|\bin\s*\()\s*((?:'[^'\n]*'\s*,?\s*)+)/gi)].flatMap(m => (m[0][0] === '<' && m[0][1] !== '>') || m[0][0] === '>' ? (m[1].match(/'\p{L}'/gu) || []) : m[1].match(/'[^'\n]*'/g)).map(q => q.slice(1, -1)));
      const tresc = sprTresc(c);
      const kody = [...wWarunku(sqlK)].filter(x => /^(?:\p{L}|\d{4}-\d{2}-\d{2})$/u.test(x) && !sqlR.includes("'" + x + "'") && !tresc.includes(x));
      const nR = napisy(sqlR), wynik = String(wz.out || '');
      const dane = new Set([...(r + '\n' + k).matchAll(/\binsert\s+into\b[\s\S]*?(?:;|"""|'''|$)/gi)].flatMap(m => [...napisy(m[0])]));
      const nazwyR = new Set((sqlR.replace(/'[^']*'/g, ' ').match(/[\p{L}_][\p{L}\p{N}_]*/gu) || []).map(x => x.toLowerCase()));
      const przep = [...napisy(sqlK)].filter(x => !nR.has(x) && /\p{L}/u.test(x) && (wynik.includes(x) || dane.has(x)) && !nazwyR.has(x.toLowerCase())).concat(kody);
      // 22.12 runda 8: wzorzec odrzuca grupy (HAVING), a uczeń nie ma ani HAVING, ani podzapytania z warunkiem na policzoną wartość
      if (!przep.length && /\bhaving\b/i.test(sqlR) && !/\bhaving\b/i.test(sqlK) && !/\(\s*select\b|\bwith\b/i.test(sqlK)) u.push({ poziom: 'prawie', pl: 'brak <code>HAVING</code> — warunek na policzoną wartość grupy (np. <code>COUNT(*) > 100</code>) wpisz po <code>GROUP BY</code>, żeby działał też dla innych danych', en: 'no <code>HAVING</code> — put the condition on the computed group value (e.g. <code>COUNT(*) > 100</code>) after <code>GROUP BY</code>, so that it also works for other data' });
      if (przep.length) u.push({ poziom: 'zle', pl: 'w zapytaniu wpisujesz konkretne wartości z danych / wyniku (' + przep.slice(0, 3).map(x => '<code>\'' + x.replace(/[&<>]/g, z => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[z])) + '\'</code>').join(', ') + ') — zapytanie ma je znaleźć samo', en: 'the query contains specific values from the data / result (' + przep.slice(0, 3).map(x => '<code>\'' + x.replace(/[&<>]/g, z => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[z])) + '\'</code>').join(', ') + ') — the query must find them itself' });
    }
    // 21.12 runda 6: + „no grounds”, „nie przeczą”, „różni się / differs”
    const NEG = /nie odrzucamy|brak podstaw|nie ma podstaw|nieistotn|nie jest istotn|brak istotn|brak (?:statystycznie )?istotnej|nie przecz|nie różni|not significant|fail(?:s)? to reject|do not reject|no evidence|no significant|no grounds|(?:do|does) not contradict|(?:do|does) not differ/i;
    const POZ = /odrzucamy|istotn|significant|reject|różni się|differs?\b/i;
    // 22.12 runda 8: werdykt własnymi słowami — „to nie przypadek”, „p < 0.05”
    const POZ2 = /\b(?:nie|not)\b[^.\n]{0,25}(?:przypad(?:ek|k)|chance|coincidence|random)|\bp\s*<\s*0[.,]\d+(?!\d*\W{0,4}(?:false|nie\b|no\b))/i;
    const NEG2 = /(?:to|być|be|by|due to)\s+(?:\p{L}+\s+)?(?:przypad(?:ek|k)|chance|coincidence)|\bp\s*>=?\s*0[.,]\d+(?!\d*\W{0,4}(?:false|nie\b|no\b))/iu;
    const pol = s => NEG.test(s) ? -1 : POZ.test(s) ? 1 : POZ2.test(s) ? 1 : NEG2.test(s) ? -1 : 0;
    let pw = pol(String(wz.out || '')), pt = pol(String(t.out || ''));
    // 21.12 runda 6: werdykt z wzorca print("A" if p < 0.05 else "B") — w wydruku ucznia jest drugi napis niż we wzorcu
    const wO = sprNorm(wz.out || ''), tO = sprNorm(t.out || '');
    for (const m of r.matchAll(/print\(\s*(["'])(.+?)\1\s+if\b[^\n]*?\belse\s+(["'])(.+?)\3\s*\)/g)) {
      const A = sprNorm(m[2]), B = sprNorm(m[4]);
      const jest = x => wO.includes(x), maT = x => tO.includes(x);
      if (jest(A) !== jest(B) && maT(jest(A) ? B : A) && !maT(jest(A) ? A : B)) { pw = jest(A) ? 1 : -1; pt = -pw; break; }
    }
    if (pw && pt && pw !== pt) u.push({ poziom: 'zle', pl: 'werdykt jest odwrotny niż we wzorcu (' + (pw > 0 ? 'różnica jest istotna statystycznie' : 'brak podstaw, by mówić o różnicy') + ') — porównaj p z poziomem istotności', en: 'the verdict is the opposite of the reference (' + (pw > 0 ? 'the difference is statistically significant' : 'no grounds to claim a difference') + ') — compare p with the significance level' });
    // 21.12 runda 7: wzorzec wypisuje werdykt zależny od p (if p < 0.05 …), a w wydruku ucznia nie ma żadnego — same liczby to pół odpowiedzi
    else if (pw && !pt && /\bif\b[^\n]*\bp(?:_?val(?:ue)?)?\s*[<>]/.test(r)) u.push({ poziom: 'prawie', pl: 'brak werdyktu słownego — zadanie prosi też o wniosek z testu: porównaj p z poziomem istotności i wypisz, czy różnica jest istotna', en: 'no verdict in words — the task also asks for the conclusion of the test: compare p with the significance level and print whether the difference is significant' });
    const ww = wz.wyk || [], wt = t.wyk || [];
    if (ww.length && wt.length) {
      const ma = (l, f) => l.some(a => String(a[f] || '').trim());
      const bra = [['t', 'tytułu', 'title'], ['x', 'opisu osi X', 'X-axis label'], ['y', 'opisu osi Y', 'Y-axis label']].filter(([f]) => ma(ww, f) && !ma(wt, f));
      if (bra.length) u.push({ poziom: 'prawie', pl: 'wykres nie ma ' + bra.map(b => b[1]).join(', ') + ' — zadanie o to prosi', en: 'the chart has no ' + bra.map(b => b[2]).join(', no ') + ' — the task asks for it' });
      const pW = Math.max(...ww.map(a => a.p || 0)), pT = Math.max(...wt.map(a => a.p || 0));
      if (pW >= 5 && pT > 0 && Math.abs(pW - pT) > 1) u.push({ poziom: 'prawie', pl: 'wykres ma ' + pT + sprOdm(pT, ' słupek', ' słupki', ' słupków') + ' (przedziałów), wzorzec ' + pW + ' — sprawdź <code>bins</code>', en: 'the chart has ' + pT + ' bars / bins, the reference ' + pW + ' — check <code>bins</code>' });
      // 22.12 runda 8: to, o co prosi treść: słupki, legenda, liczba linii, liczby na wykresie
      const suma = (l, f) => l.reduce((n, a) => n + (a[f] || 0), 0), tresc = sprTresc(c);
      if (wt.some(a => a.s !== undefined)) {
        if (suma(ww, 's') && !suma(wt, 'p')) u.push({ poziom: 'prawie', pl: 'wzorzec rysuje słupki, a na Twoim wykresie ich nie ma — użyj <code>plt.bar</code> / <code>sns.barplot</code> (albo <code>plt.hist</code>, gdy zadanie prosi o histogram)', en: 'the reference draws bars, your chart has none — use <code>plt.bar</code> / <code>sns.barplot</code> (or <code>plt.hist</code> if the task asks for a histogram)' });
        const lW = suma(ww, 'l'), lT = suma(wt, 'l');
        if (lW > 0 && lW <= 4 && lT < lW && !(suma(ww, 'p') === 0 && suma(wt, 'k') > suma(ww, 'k') && lW > 1)) u.push({ poziom: 'prawie', pl: 'na wykresie brakuje linii: masz ' + lT + ', wzorzec ' + lW, en: 'lines are missing from the chart: you have ' + lT + ', the reference ' + lW });
        if (suma(ww, 'leg') && !suma(wt, 'leg') && /legend/i.test(tresc)) u.push({ poziom: 'prawie', pl: 'wykres nie ma legendy — zadanie o nią prosi: dodaj <code>label="…"</code> i <code>plt.legend()</code>', en: 'the chart has no legend — the task asks for it: add <code>label="…"</code> and <code>plt.legend()</code>' });
        if (suma(ww, 'n') && !suma(wt, 'n') && /liczb|wartoś|number|value/i.test(tresc)) u.push({ poziom: 'prawie', pl: 'na wykresie nie ma wypisanych liczb — zadanie o nie prosi (<code>plt.text</code>, <code>plt.bar_label</code> albo <code>annot=True</code>)', en: 'there are no numbers written on the chart — the task asks for them (<code>plt.text</code>, <code>plt.bar_label</code> or <code>annot=True</code>)' });
      }
    }
    return u;
  }
  // ── 22.12 runda 8: pełne porównanie wydruku przed ✅ ──
  // Liczby-wyniki (sprOcen) pomijają to, co stoi też w kodzie / danych, słowa i True / False — zły wynik „zdany ↔ niezdany”,
  // „Ola 241.0” czy „3 → 0” dostawał ✅. Tu porównujemy wszystkie wartości, wiersz po wierszu. Nie wymagamy tego, co uczeń może
  // napisać po swojemu: etykiet z print, nazw kolumn, numerów wierszy i słów, których nie ma ani w treści, ani w danych.
  const SPR_BOOL = /\b(True|False)\b/;
  // tabela True / False (get_dummies) = tabela 1 / 0
  function sprBoolLiczby(wz, t) {
    if (SPR_BOOL.test(String(wz.out || '')) || !SPR_BOOL.test(String(t.out || '')) || !(t.ram || []).length) return t;
    const lin = t.out.split('\n');
    t.ram.forEach(r => { for (let i = r.a; i < r.b && i < lin.length; i++) lin[i] = lin[i].replace(/\bTrue\b/g, '   1').replace(/\bFalse\b/g, '    0'); });
    return Object.assign({}, t, { out: lin.join('\n') });
  }
  function sprBezRamek(t, ktore) {   // wydruk ucznia bez wskazanych ramek (linie puste, numeracja linii bez zmian)
    const lin = String(t.out || '').split('\n');
    ktore.forEach(r => { for (let i = r.a; i < r.b && i < lin.length; i++) lin[i] = ''; });
    return Object.assign({}, t, { out: lin.join('\n'), ram: (t.ram || []).filter(r => !ktore.includes(r)) });
  }
  // linie wydruku bez numerów wierszy; nagl: wytnij też nagłówki i stopki ramek
  function sprLinieRamek(x, nagl) {
    const surowe = String(x.out || '').split('\n'), { lin, bloki } = sprIndeks(x.out), bez = sprBezIndeksu(x.out).split('\n'), ram = x.ram || [];
    ram.forEach(r => {
      for (let i = r.w; i < Math.min(r.w + r.n, bez.length); i++) bez[i] = r.i ? surowe[i].replace(/^(\s*)\d+(?=\s)/, '$1 ') : surowe[i];   // indeks z nazwą (klasa, rok) zostaje
      if (nagl) for (let i = r.a; i < r.b && i < bez.length; i++) if (i < r.w || i >= r.w + r.n) bez[i] = '';
    });
    if (nagl) {
      bloki.forEach(([i]) => { if (i > 0 && !ram.some(r => i - 1 >= r.a && i - 1 < r.b) && /^\s+\S/.test(lin[i - 1])) bez[i - 1] = ''; });
      bez.forEach((l, i) => { if (/^(Name: |dtype: )|\bdtype: /.test(l)) bez[i] = ''; });
    }
    return bez;
  }
  const sprTresc = c => ['html', 'sytuacja', 'dane', 'odpowiedz'].map(k => typeof (c || {})[k] === 'string' ? c[k] : '').join(' ').replace(/<[^>]+>/g, ' ');
  // liczby jak w sprPasuje, ale różnica najwyżej o 1 na ostatnim wspólnym miejscu po przecinku (89.20 ≠ 89.26 z innym ddof)
  const sprBlisko = (e, s) => sprPasuje(e, s) && (/e/i.test(e.s + s.s) || (e.d === 0 && s.d > 0 && Math.abs(e.v) < 10 ? Math.abs(e.v - s.v) < 0.005 : Math.abs(e.v - s.v) <= 1.0001 * Math.pow(10, -Math.min(e.d, s.d))));   // „2” to nie „2.05”
  // słowo w wierszu ramki — z wielkością liter („jan” ≠ „Jan” po czyszczeniu danych), poza ramką wielkość liter bez znaczenia
  const sprTokZ = lic => (e, s) => e.n ? !!s.n && lic(e, s) : !s.n && (e.s === s.s || (!e.wR && e.s.toLowerCase() === s.s.toLowerCase()));
  const sprTokPelny = sprTokZ(sprBlisko), sprTokLuzny = sprTokZ(sprPasuje);
  function sprZawartaLinia(l, m, kolejno, pas) {   // czy wartości linii l są w linii m (kolejno: w tej samej kolejności)
    if (kolejno) { let j = 0; return l.every(e => { while (j < m.length && !pas(e, m[j])) j++; return j++ < m.length; }); }
    const uz = new Set(); return l.every(e => { const i = m.findIndex((s, k) => !uz.has(k) && pas(e, s)); if (i >= 0) uz.add(i); return i >= 0; });
  }
  // czy ramka ucznia (rt) zawiera wszystkie wiersze ramki wzorca (rw) — wtedy nadmiar wierszy to naprawdę brak filtra
  function sprZawiera(wz, rw, t, rt) {
    const L = (x, r) => sprLinieRamek(x, false).slice(r.w, r.w + r.n).map(sprTokeny), T = L(t, rt), uz = new Set();
    return L(wz, rw).every(l => { const i = T.findIndex((m, k) => !uz.has(k) && sprZawartaLinia(l, m, false, sprTokPelny)); if (i >= 0) uz.add(i); return i >= 0; });
  }
  // słowa, których można wymagać: z danych i kodu startowego (dane) albo z treści (tresc) — uczeń je zna; reszta to własne sformułowania
  function sprZnaneSlowa(c, wz) {
    const dane = new Set(), tresc = new Set(), dod = (z, t) => sprTokeny(t).forEach(x => { if (!x.n) z.add(x.s.toLowerCase()); });
    const st = String((c && c.starter) || '').replace(/#[^\n]*/g, '');
    (st.match(/"""[\s\S]*?"""|'''[\s\S]*?'''|"[^"\n]*"|'[^'\n]*'/g) || []).forEach(t => dod(dane, t));
    dod(dane, (wz.slo || []).join(' '));
    const lin = sprLinieRamek(wz, true); (wz.ram || []).forEach(r => dod(dane, lin.slice(r.w, r.w + r.n).join(' ')));
    dod(tresc, sprTresc(c));
    return { dane, tresc };
  }
  // → { ok, wiersze: każdy wiersz wzorca jest w wydruku, jasne: kolejność wierszy nie myli wartości, kolejnosc: treść jej wymaga, inne }
  function sprPelne(c, wz, t, kod) {
    if (wz.pelne === undefined) wz.pelne = sprPelnyWzorzec(c, wz);
    const a = sprPelne1(c, wz, t, kod, sprLinieRamek(t, false));
    if (a.ok) return a;
    // pierwsza liczba w linii bywa wartością, nie numerem wiersza (klasa 1, 2, 3 w to_string; numer zamówienia przy index=False)
    const b = sprPelne1(c, wz, t, kod, String(t.out || '').split('\n'));
    return b.ok ? b : a;
  }
  function sprPelne1(c, wz, t, kod, tl) {
    const { linie, slownik, dane, kodSl, galS, porzadek, etykZLiczba } = wz.pelne, mal = x => x.s.toLowerCase();
    const pok = tl.slice();
    // „28, filtr 3:” wpisane na stałe w print — te liczby to opis, nie wynik (gdy wzorzec też ma liczby w opisach)
    if (etykZLiczba) sprPrinty(kod).filter(p => !p.galaz).flatMap(p => p.cz).map(e => e.trim()).filter(e => /\d/.test(e) && e.length >= 4)
      .forEach(e => { const i = tl.findIndex(l => l.includes(e)); if (i >= 0) tl[i] = tl[i].replace(e, m => m.replace(/\d/g, ' ')); });
    const T = tl.map((l, i) => ({ l: pok[i], i, tk: sprTokeny(l) })).filter(x => x.tk.length);
    const slT = new Set(T.flatMap(x => x.tk).filter(x => !x.n).map(mal)), bool = slT.has('true') || slT.has('false');
    // słowa z gałęzi if / else wzorca: wymagane tylko, gdy uczeń używa tych samych; True / False — gdy sam wypisuje True / False
    const L = linie.map(x => ({ l: x.l, g: x.g, nt: x.tk.length, wsz: new Set(sprTokeny(x.l).filter(y => !y.n).map(mal)), tk: x.tk.filter(y => y.n || (/^(True|False)$/.test(y.s) ? bool : y.znane || slT.has(mal(y)))) })).filter(x => x.tk.length);
    // „No 2.992” wypisane jako „Niepalący 2.992” — własna nazwa grupy; ale „cytryna” zamiast „jabłko” (inne słowo z danych) to błąd
    L.forEach(l => {
      const obce = l.tk.filter(e => !e.n && !/^(True|False)$/.test(e.s) && !slT.has(mal(e))); if (!obce.length || !l.tk.some(e => e.n)) return;
      const zost = l.tk.filter(e => !obce.includes(e)), swoje = new Set(l.tk.filter(e => !e.n).map(mal));
      if (T.some(x => sprZawartaLinia(zost, x.tk, false, sprTokPelny) && !x.tk.some(s => !s.n && (dane.has(mal(s)) || kodSl.has(mal(s))) && !swoje.has(mal(s))))) l.tk = zost;
    });
    const slW = new Set(L.flatMap(l => [...l.wsz]));   // wszystkie słowa wydruku wzorca
    const wynik = { ok: true, pewne: false, wiersze: true, jasne: true, kolejnosc: false, inne: null };
    const wsp = (l, x) => l.tk.filter(e => x.tk.some(s => sprTokPelny(e, s))).length;
    const zle = (l, u) => Object.assign(wynik, { ok: false, wiersze: false, inne: { wzorzec: l, uczen: u } });
    const obce = slownik.find(s => slT.has(s.toLowerCase()));   // uczeń wypisał słowo z drugiej gałęzi („oszczędne”), którego wzorzec nie wypisuje
    if (obce !== undefined) {
      const x = T.find(q => q.tk.some(y => mal(y) === obce.toLowerCase()));
      const p = linie.map(q => [q, wsp(q, x)]).sort((a, b) => b[1] - a[1])[0];
      return zle(p ? p[0].l : String(wz.out).split('\n')[0], x.l);
    }
    if (!L.length || !T.length) return wynik;
    // ta sama lista dwa razy we wzorcu („oryginał” bez zmian), a u ucznia raz — i zamiast niej dłuższa (kopia dopisała też do oryginału)
    const listy = o => (sprBezDat(o).match(/\[[^\[\]\n]*\]/g) || []).map(q => sprTokeny(q)).filter(q => q.length > 1), lW = listy(String(wz.out)), lT = listy(String(t.out));
    for (const q of lW) {
      const ile = l => l.filter(r => r.length === q.length && sprZawartaLinia(q, r, true, sprTokPelny)).length, dl = l => l.filter(r => r.length > q.length && sprZawartaLinia(q, r, true, sprTokPelny));
      if (ile(lW) > 1 && ile(lT) > 0 && ile(lT) < ile(lW) && dl(lT).length > dl(lW).length) { const x = pok.find(l => listy(l).some(r => dl([r]).length)); return zle('[' + q.map(e => e.s).join(', ') + ']', x || ''); }
    }
    // linia ucznia najbardziej podobna do linii wzorca (do pokazania różnicy)
    const para = (l, bez) => {
      const W0 = linie.map(x => x.l), rowne = !l.wsr && T.length === W0.length && T[W0.indexOf(l.l)];
      if (rowne && !sprZawartaLinia(l.tk, rowne.tk, false, sprTokPelny)) return rowne.l;
      const a = new Set(l.l.toLowerCase().match(/\p{L}+/gu) || []), wolne = (l.wsr || T).filter(x => l.wsr ? !sprZawartaLinia(l.tk, x.tk, false, sprTokPelny) : !bez.has(x));
      const p = wolne.map(x => [x, wsp(l, x) * 2 + (x.l.toLowerCase().match(/\p{L}+/gu) || []).filter(w => a.has(w)).length]).sort((q, w) => w[1] - q[1])[0];
      const ta = p && p[1] > 0 ? p[0] : wolne.find(x => x.tk.length === sprTokeny(l.l).length);
      return ta ? ta.l : '';
    };
    const ram = (t.ram || []).filter(r => r.n > 0), grupy = [...new Set(L.map(l => l.g))], wRamce = i => ram.some(r => i >= r.w && i < r.w + r.n);
    const ramW = grupy.filter(g => g >= 0), osobno = ramW.length > 0 && ram.length >= ramW.length;   // ramka wzorca ↔ cała ramka ucznia
    let sprzeczne = false;
    const przypisz = (L, T, pas) => {
      const brak = [], uzR = new Set(), uz = new Set(); let monot = true, monN = true, monT = true, slabe = false;
      const w = (ls, TT, mniejKol) => {   // każda linia wzorca w osobnej linii ucznia, najchętniej w tej samej kolejności
        const zaj = new Set(), br = [], sl = []; let ost = -1, mon = true; const gdzie = [];
        ls.forEach(l => {
          const zdanie = l.tk.every(e => !e.n && !dane.has(mal(e))) && new Set(l.tk.map(mal)).size === l.tk.length;   // „istotna różnica” = „różnica istotna”
          // wzorzec „Błąd: … -3”, uczeń „OK: -3” — słowo z innej gałęzi if / except przy tej wartości
          const gal = l.g < 0 && [...l.wsz].some(s => galS.has(s) && !slT.has(s)) ? x => x.tk.some(s => !s.n && s.s.length > 1 && !/^(to|jest|nie|na|do|od|po|za|się|ma|is|it|the|of|at|in|on|not|no|for)$/i.test(s.s) && (galS.has(mal(s)) || slW.has(mal(s))) && !l.wsz.has(mal(s))) : () => false;
          const pas1 = x => !zaj.has(x) && !gal(x) && sprZawartaLinia(l.tk, x.tk, !wRamce(x.i) && !zdanie, pas);
          const poza = l.g < 0 && TT.filter(q => !wRamce(q.i));   // linia spoza ramki — najpierw wśród linii spoza ramek
          let x = (poza && (poza.find(q => q.i >= ost && pas1(q)) || poza.find(pas1))) || TT.find(q => q.i >= ost && pas1(q)) || TT.find(pas1);
          // „[0.09 0.57 0.94]” wypisane w pętli po jednej liczbie w linii = kolumna w kolejnych liniach ucznia
          if (!x && l.tk.length > 2 && l.tk.every(e => e.n)) {
            const lb = T.map(q => q.tk.filter(s => s.n)), m = l.tk.length;
            for (let k = 0; k + m <= lb.length && !x; k++) for (let c = 0; c < lb[k].length && !x; c++) if (lb.slice(k, k + m).every((q, i) => q.length === lb[k].length && pas(l.tk[i], q[c]))) x = T[k];
            if (x) { if (x.i < ost) mon = false; return; }
          }
          // uczeń pokazał mniej kolumn (bez stałej „-1”) — reszta wiersza się zgadza i nie ma w nim nic obcego
          if (!x && mniejKol) x = TT.find(q => !zaj.has(q) && wRamce(q.i) && q.tk.length > 1 && sprZawartaLinia(q.tk, l.tk, false, (a, b) => pas(b, a)) && l.tk.every(e => e.n || q.tk.some(s => pas(e, s))));
          if (!x && T.some(q => gal(q) && sprZawartaLinia(l.tk, q.tk, false, pas))) sprzeczne = true;
          if (x) { zaj.add(x); gdzie.push([l, x.i]); if (l.g < 0 && l.nt < 2 && wRamce(x.i) && x.tk.length > 1) sl.push(l); if (x.i < ost) mon = false; ost = x.i; } else br.push(Object.assign({}, l, { wsr: TT.length < T.length ? TT : null }));
        });
        const kol = f => { const p = gdzie.filter(([l]) => f(l)).map(q => q[1]); return p.every((q, i) => !i || q >= p[i - 1]); };
        return { br, mon, zaj, sl, monN: kol(l => l.nt < 2), monT: kol(l => l.tk.length < 2) };
      };
      grupy.forEach(g => {
        const ls = L.filter(l => l.g === g); let r;
        if (g >= 0 && osobno) {
          const n = wz.ram[g].n, kand = ram.filter(q => !uzR.has(q)).sort((a, b) => Math.abs(a.n - n) - Math.abs(b.n - n))
            .map(q => [q, [false, true].map(m => w(ls, T.filter(x => x.i >= q.w && x.i < q.w + q.n), m && q.n === n)).sort((a, b) => a.br.length - b.br.length)[0]]);
          const d = kand.find(k => !k[1].br.length) || (kand.length && !w(ls, T.filter(x => !wRamce(x.i))).br.length ? null : kand[0]);
          if (d) { uzR.add(d[0]); r = d[1]; } else r = w(ls, T.filter(x => !wRamce(x.i)));
        } else { r = w(ls, T); if (g >= 0 && r.br.length) { const r2 = w(ls, T, true); if (!r2.br.length) r = r2; } }
        brak.push(...r.br); r.zaj.forEach(x => uz.add(x));
        if (g < 0) r.sl.forEach(l => {   // samotna „4” / „Gentoo” znaleziona tylko w środku tabeli, a w swojej linii uczeń ma co innego
          slabe = true;
          const inna = T.find(x => !wRamce(x.i) && !r.zaj.has(x) && (l.tk[0].n ? x.tk.some(s => s.n) && x.tk.some(s => !s.n && s.s.length > 3 && l.wsz.has(mal(s))) : x.tk.some(s => !s.n && dane.has(mal(s)))));
          if (inna) brak.push(Object.assign({}, l, { wsr: [inna] }));
        });
        if (!r.mon) monot = false; if (!r.monN) monN = false; if (!r.monT) monT = false;
      });
      return { brak, uz, monot, monN, monT, slabe };
    };
    // „Lunch 17.17, Dinner 20.80” w jednej linii = dwie linie „Lunch 17.17” i „Dinner 20.80”
    const rozbij = l => l.flatMap(x => x.tk.length >= 4 && x.tk.length % 2 === 0 && !(x.g >= 0) && !wRamce(x.i) && x.tk.every((y, i) => !!y.n === (i % 2 === 1))
      ? x.tk.filter((y, i) => i % 2 === 0).map((y, i) => Object.assign({}, x, { tk: x.tk.slice(2 * i, 2 * i + 2) })) : [x]);
    const kolejno = pas => !sprKolejno(L.flatMap(l => l.tk), T.flatMap(x => x.tk).slice(0, 1500), pas).length;
    let L1 = L, P = przypisz(L, T, sprTokPelny);
    if (P.brak.length) { const l2 = rozbij(L), P2 = przypisz(l2, rozbij(T).concat(T).filter((x, i, a) => a.indexOf(x) === i), sprTokPelny); if (!P2.brak.length) { P = P2; L1 = l2; } }
    // kolumny jednej tabeli wypisane jako osobne ramki: „2026-05  4” i „2026-05  455.5” razem dają wiersz wzorca
    if (P.brak.length && ram.length > ramW.length && ramW.length && L.every(l => l.g >= 0 && !l.tk[0].n)) {
      if (L.every(l => { const x = T.filter(q => wRamce(q.i) && q.tk.some(s => sprTokPelny(l.tk[0], s))); return sprZawartaLinia(l.tk, x.flatMap(q => q.tk), false, sprTokPelny); })) P = { brak: [], uz: new Set(), monot: true, monN: true, monT: true };
    }
    // sama liczba w linii („5.0” i „3.2”) nic nie mówi o tym, czego dotyczy — tam kolejność ma znaczenie
    wynik.wiersze = !P.brak.length; wynik.jasne = L1.every(l => l.tk.length > 1);
    wynik.pewne = wynik.wiersze && !P.slabe && (P.monot || (P.monT && !porzadek));
    if (wynik.wiersze && (P.monot || (P.monN && !porzadek))) return wynik;
    if (!wynik.wiersze && osobno && L.length > grupy.length && grupy.every(g => g >= 0)) wynik.jasne = false;
    else if (!sprzeczne && kolejno(sprTokPelny)) return wynik;
    if (wynik.wiersze) return Object.assign(wynik, { ok: false, jasne: false, kolejnosc: true });
    const lu = przypisz(L, T, sprTokLuzny);
    if (!lu.brak.length || kolejno(sprTokLuzny)) {   // różnica tylko w granicach tolerancji zaokrągleń
      for (const l of P.brak) for (const x of T) {
        if (!sprZawartaLinia(l.tk, x.tk, false, sprTokLuzny)) continue;
        const e = l.tk.find(q => q.n && !x.tk.some(s => sprTokPelny(q, s))), s = e && x.tk.find(q => sprTokLuzny(e, q));
        if (s) return Object.assign(wynik, { ok: false, inne: { blisko: [e.s, s.s] } });
      }
    }
    return zle(P.brak[0].l, para(P.brak[0], P.uz));
  }
  function sprPelnyWzorzec(c, wz) {
    const rozw = wz.rozw || '', { dane, tresc } = sprZnaneSlowa(c, wz), pr = sprPrinty(rozw);
    const A = sprLinieRamek(wz, true), B = sprLinieRamek({ out: wz.outB || wz.out, ram: wz.ram }, true);
    const slo = new Set(sprTokeny((wz.slo || []).join(' ')).map(x => x.s));   // „Lunch {…}, Dinner {…}” — nazwy grup z danych to nie zwykły opis
    // etykiety z print("…") wycinamy z linii; napisy z gałęzi if / else i z danych zostają
    const etyk = [...new Set(pr.filter(p => !p.galaz).flatMap(p => p.cz).concat(pr.filter(p => p.galaz).flatMap(p => p.cz.filter(t => /:\s*$/.test(t)))).map(t => t.trim()).filter(t => /[\p{L}\d]/u.test(t) && !(/\p{L}/u.test(t) && sprTokeny(t).every(x => x.n || slo.has(x.s)))))].sort((a, b) => b.length - a.length);
    const wRamce = i => (wz.ram || []).some(r => i >= r.a && i < r.b);
    const bezE = (l, i) => wRamce(i) ? l : etyk.reduce((x, e) => { const re = new RegExp((/^[\p{L}\d]/u.test(e) ? '(?<![\\p{L}\\p{N}_])' : '') + e.replace(/\s+/g, ' ').replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s+') + (/[\p{L}\d]$/u.test(e) ? '(?![\\p{L}\\p{N}_])' : ''), 'gu'); return x.replace(re, ' ; '); }, l);
    const tr = sprTresc(c), wielkosc = /(?:wielki|mały)\p{L}* lit|uppercase|upper case|lowercase|lower case|capital/iu.test(tr);
    const wyn = [];
    // słowa drugiej gałęzi: napisy z if / else i np.where, których wzorzec nie wypisał i których nie ma w jego etykietach
    const wOut = new Set(sprTokeny(wz.out).filter(x => !x.n).map(x => x.s)), et = new Set(sprTokeny(pr.filter(p => !p.galaz).map(p => p.cz.join(' ')).join(' ')).map(x => x.s));
    const gal = sprTokeny(pr.filter(p => p.galaz).map(p => p.cz.join(' ')).join(' ') + ' ' + [...String(rozw).replace(/#[^\n]*/g, '').matchAll(/(["'])((?:(?!\1)[^\n])*)\1\s+if\b[^\n]*?\belse\s+(["'])((?:(?!\3)[^\n])*)\3/g)].map(m => m[2] + ' ' + m[4]).join(' '));
    const galS = new Set(gal.filter(x => !x.n).map(x => x.s.toLowerCase()));   // „błąd: dzielenie przez zero” — uczeń może napisać po swojemu
    A.forEach((l, i) => {
      const p = sprBezPodpisow(rozw, sprBezDat(l)), q = sprBezPodpisow(rozw, sprBezDat(B[i] || ''));
      const u = x => wRamce(i) ? x.replace(/\S*\.{3}/g, ' ') : x;   // długi napis ucięty w ramce („Florence Briggs Th...”)
      const a = sprTokeny(bezE(u(p), i)), b = sprTokeny(bezE(u(q), i));
      const tk = a.filter((x, k) => a.length === b.length ? sprTokPasuje(x, b[k]) : b.some(y => sprTokPasuje(x, y)))
        .filter(x => x.n || /^(True|False)$/.test(x.s) || (x.s.length > 1 && !/^(nan|NaN|None|dtype|array|D+)$/.test(x.s)))
        .map(x => x.n ? x : Object.assign(x, { wR: wRamce(i) || wielkosc, znane: dane.has(x.s.toLowerCase()) || (tresc.has(x.s.toLowerCase()) && !galS.has(x.s.toLowerCase())) }));
      if (tk.length) wyn.push({ l, tk, g: (wz.ram || []).findIndex(r => i >= r.a && i < r.b) });
    });
    const slownik = [...new Set(gal.filter(x => !x.n && x.s.length > 3 && !wOut.has(x.s) && !et.has(x.s)).map(x => x.s))];
    // napisy z kodu wzorca, których nie wypisał („oszczędne”, „paliwożerne”) — ich użycie przez ucznia to inny wynik
    const kodSl = new Set((String(rozw).replace(/#[^\n]*/g, '').match(/"[^"\n]*"|'[^'\n]*'/g) || []).flatMap(q => sprTokeny(q)).filter(x => !x.n && x.s.length > 2 && !wOut.has(x.s) && !et.has(x.s)).map(x => x.s.toLowerCase()));
    const porzadek = /kolejno[śs]ci|po kolei|alfabet|alphabet|chronolog|in order|by date|posortuj|uporządk|malejąc|rosnąc|od naj|ranking|najpierw|\bsort|\border(?:ed)?\b|descending|ascending|from the (?:\w+est|most|least|worst)\b|\bfirst\b/i.test(tr);
    return { linie: wyn, slownik, porzadek, dane, kodSl, galS, etykZLiczba: etyk.some(e => /\d/.test(e)) };
  }
  // 21.12 runda 7: cały werdykt „✅ Sprawdź wynik” jako czysta funkcja (ten sam test w pula.py co na stronie)
  //  → { klasa: 'ok'|'prawie'|'zle'|'info', powod, o (sprOcen), uwagi, trywialne, tylkoTypy, daSie }
  //  powod: blad | pusto | luki | sql | nieda | ok | slowa | kolejnosc | czesc | inny | uwagi-zle | uwagi-prawie
  function sprWerdykt(c, wz, t, kod) {
    // 22.12 runda 8: dodatkowy podgląd ramki (print(df.head())) nie obniża werdyktu — gdy z całym wydrukiem nie ma ✅, sprawdzamy też
    // wydruk bez ramek ucznia, które nie są potrzebne. Usuwanie linii niczego nie „dopasuje”, więc nie zaliczy złego wyniku.
    let w = sprWerdykt1(c, wz, t, kod);
    const ram = (t.ram || []).slice(0, 60);
    if (t.blad || w.klasa === 'ok' || w.klasa === 'info' || !ram.length) return w;
    const RANGA = { zle: 0, prawie: 1, ok: 2 };
    let bez = [], naj = w;
    // najpierw szybko: bez wszystkich ramek, które nie zawierają żadnej ramki wzorca; potem (przy małym wydruku) po jednej
    const rW = sprRamki(wz), zbedne = ram.filter(r => !rW.some(q => q.n <= r.n && sprZawiera(wz, q, t, r)));
    for (const zb of [zbedne, ram]) {
      if (!zb.length || naj.klasa === 'ok') continue;
      const t1 = sprBezRamek(t, zb);
      if (String(t1.out).trim()) { const v = sprWerdykt1(c, wz, t1, kod); if (v.klasa === 'ok') naj = v; }
    }
    if (naj.klasa === 'ok' || ram.length > 6 || t.out.length > 8000) return naj;
    for (let krok = 0; krok < ram.length && naj.klasa !== 'ok'; krok++) {
      let lepszy = null;
      for (const r of ram.filter(x => !bez.includes(x))) {
        const t1 = sprBezRamek(t, bez.concat(r));
        if (!String(t1.out).trim() && !t.nfig) continue;
        const v = sprWerdykt1(c, wz, t1, kod);
        if (v.klasa === 'info') continue;
        const pkt = x => RANGA[x.klasa] * 1000 + x.o.trafione * 4 - x.uwagi.length * 2 - (x.o.nadmiar ? 1 : 0);
        if (pkt(v) >= pkt(lepszy ? lepszy.v : naj) && (!lepszy || pkt(v) > pkt(lepszy.v))) lepszy = { v, r };
      }
      if (!lepszy) break;
      naj = lepszy.v; bez = bez.concat(lepszy.r);
    }
    return naj.klasa === 'ok' || (RANGA[naj.klasa] > RANGA[w.klasa] && bez.every(r => r.n <= 10)) ? naj : w;
  }
  function sprWerdykt1(c, wz, t, kod) {
    const bezKom = String(kod || '').replace(/#[^\n]*/g, ''), luki = /(^|[^\w])___([^\w]|$)/.test(bezKom);
    // 21.12 runda 7: błąd w kodzie z lukami ___ (no such column: ___, NameError) to niedokończony szablon, nie „zły wynik”
    if (t.blad) return luki ? { klasa: 'info', powod: 'luki', uwagi: [] } : { klasa: 'zle', powod: 'blad', uwagi: [] };
    if (!String(t.out || '').trim() && !t.nfig && (wz.liczby.length || wz.wartosci.length || wz.linie.length || wz.nfig)) return { klasa: 'info', powod: 'pusto', uwagi: [] };
    if (luki) return { klasa: 'info', powod: 'luki', uwagi: [] };
    if (c && c.temat === 'sql' && !/\bselect\b/i.test(bezKom)) return { klasa: 'info', powod: 'sql', uwagi: [] };
    t = sprBoolLiczby(wz, t);
    const o = sprOcen(wz, t, kod), uwagi = sprUwagi(c, wz, t, kod), P = sprPelne(c, wz, t, kod);
    const { brak, brakLinii, brakSlow, wszystkich, trafione, wykresOk, liczbyOk, nadmiar, kolejnosc, rdzenZly } = o;
    const daSie = !!(wszystkich || wz.nfig);
    // 21.12 runda 3: wynik to 1–2 małe liczby, a brakuje większości słów-wyników (print(3) w „dobre typy”) — to nie „prawie”;
    // brakujące nazwy typów kolumn to gotowa odpowiedź — tylko ich liczba
    const trywialne = wz.liczby.length <= 2 && wz.liczby.every(e => e.d === 0 && Math.abs(e.v) <= 10) && brakSlow.length * 2 >= (wz.slowa || []).length && brakSlow.length > 0;
    const tylkoTypy = !!brakSlow.length && brakSlow.every(w => /^(bool|category|int\d+|float\d+|object|string|datetime64|timedelta64)$/i.test(w));
    let klasa, powod;
    if (!daSie) { klasa = 'info'; powod = 'nieda'; }
    else if (liczbyOk && wykresOk) { klasa = 'ok'; powod = 'ok'; }
    else if (!brak.length && !brakLinii.length && brakSlow.length && !nadmiar && wykresOk && !trywialne) { klasa = 'prawie'; powod = 'slowa'; }
    // 22.12 runda 8: te same wiersze tabeli w innej kolejności (albo kolumny zamienione miejscami) — treść nie prosi o kolejność, więc ✅
    else if (kolejnosc && !brakSlow.length && !nadmiar && wykresOk && P.ok && P.pewne) { klasa = 'ok'; powod = 'ok'; }
    else if (kolejnosc && !brakSlow.length && !nadmiar && wykresOk) { klasa = 'prawie'; powod = 'kolejnosc'; }
    else if (wz.wartosci.length && !nadmiar && wykresOk && P.ok && P.pewne && sprZawartaLinia(wz.wartosci, sprTokeny(t.out), false, sprTokPasuje)) { klasa = 'ok'; powod = 'ok'; }
    // 21.12 runda 4: „4 z 6 liczb”, gdy 6 = liczby + słowa; runda 7: przy nadmiarze (wypisane dane hurtem) to nie „prawie”
    else if (wszystkich && trafione >= wszystkich * 0.6 && wykresOk && !rdzenZly && !nadmiar) { klasa = 'prawie'; powod = 'czesc'; }
    // 22.12 runda 8: każda policzona liczba jest, brakuje tylko przepisanych z danych (sama średnia bez roku i miesiąca)
    else if (wz.liczby.length && o.rdzenOk && !brakSlow.length && !nadmiar && wykresOk) { klasa = 'prawie'; powod = 'czesc'; }
    else { klasa = 'zle'; powod = 'inny'; }
    // 22.12 runda 8: przed ✅ — wszystkie wartości wydruku (także liczby z kodu, słowa-wyniki, True / False), wiersz po wierszu
    let inne = null;
    if (klasa === 'ok' && !P.ok) { klasa = 'prawie'; powod = P.kolejnosc ? 'kolejnosc' : 'inne'; inne = P.inne; }
    // 21.12 runda 5: uwagi obniżają werdykt (✅ → 🟡 albo ❌)
    if (uwagi.length && daSie) {
      const zle = uwagi.some(x => x.poziom === 'zle');
      if (zle && klasa !== 'zle') { klasa = 'zle'; powod = 'uwagi-zle'; }
      else if (!zle && klasa === 'ok') { klasa = 'prawie'; powod = 'uwagi-prawie'; }
    }
    return { klasa, powod, o, uwagi, trywialne, tylkoTypy, daSie, inne };
  }
  // ── koniec czystych funkcji sprawdzarki ──
  // 4b: zadanie Keras / PyTorch — ten sam wynik co sprUruchom, ale liczy Python na komputerze (START, js/uruchom-u-mnie.js)
  async function sprUruchomLokalnie(kod) {
    const d = await window.UruchomUMnie.uruchomKod(kod);
    const zle = d.kod_wyjscia !== 0 || d.przerwane;
    // pasek postępu Kerasa (Epoch 1/50, kolory, cofanie kursora) to nie wynik — jego liczby są inne przy każdym uruchomieniu
    const wyjscie = String(d.wyjscie || '').replace(/\x1b\[[0-9;]*m/g, '').replace(/\x08/g, '').split('\n').map(l => l.replace(/\r+$/, '').split('\r').pop())
      .filter(l => !/^\s*Epoch \d+\/\d+\s*$|^\s*\d+\/\d+ .*\/(?:step|epoch)/.test(l)).join('\n');
    return { out: wyjscie, nfig: (d.obrazy || []).length,
      blad: zle ? ((d.bledy || '').trim().split('\n').slice(-4).join('\n') || d.przerwane || 'błąd') : null };
  }
  async function sprawdzWynik(c, eid, box) {
    if (c.lokalny) {
      const u = window.UruchomUMnie, bib = u ? u.biblioteki(c.solution) : [];
      if (!u || !u.stan || bib.some(n => !u.stan[n])) {
        box.innerHTML = '<div class="spr spr-info">ℹ️ <b>To zadanie sprawdza Python na Twoim komputerze</b> (Keras / PyTorch) — otwórz stronę przez START-Kompendium z zainstalowanymi bibliotekami. Bez tego policz kod w Google Colab (▶ → 📋 Kopiuj mój kod i otwórz Colab) i porównaj wydruk z „Pokaż rozwiązanie”.</div>';
        return;
      }
    }
    const uruch = c.lokalny ? sprUruchomLokalnie : sprUruchom;
    box.innerHTML = '<div class="ws-status">Uruchamiam Twój kod i wzorcowe rozwiązanie…' + (c.lokalny ? ' (liczy Python na Twoim komputerze — sieć uczy się 3 razy, ok. pół minuty)' : '') + '</div>';
    if (!editors[eid]) { box.textContent = 'Edytor jeszcze się ładuje — spróbuj za chwilę.'; return; }
    const kod = editors[eid].getValue();
    if (!kod.replace(/#.*$/gm, '').trim()) { box.innerHTML = '<span class="ws-blad">Najpierw napisz rozwiązanie w edytorze.</span>'; return; }
    let wz = _sprWzorzec[c.id], t;
    try {
      if (!wz) {
        const a = await uruch(c.solution), b = await uruch(c.solution);   // 2 razy: liczby, które się zmieniają (czas, losowość), pomijamy
        wz = _sprWzorzec[c.id] = sprWymagane(c, sprWzorzec(c.solution, a, b));
      }
      t = await uruch(kod);
    } catch (e) {   // Python (Pyodide) się nie wczytał albo lokalny Python nie odpowiada — nie zostawiamy „Uruchamiam…”
      box.innerHTML = '<div class="spr spr-zle">⚠️ <b>' + (c.lokalny ? _L('Python na Twoim komputerze nie odpowiada — sprawdź, czy działa START-Kompendium.', 'Python on your computer is not responding — check that START-Kompendium is running.')
        : _L('Python się nie wczytał — odśwież stronę / sprawdź internet.', 'Python did not load — refresh the page / check your internet connection.')) + '</b>'
        + '<pre>' + aaEsc(String((e && e.message) || e).slice(0, 300)) + '</pre></div>';
      return;
    }
    // 21.12 runda 7: werdykt liczy czysta funkcja sprWerdykt (ta sama w teście całej puli) — tu tylko napisy
    const W = sprWerdykt(c, wz, t, kod);
    if (W.powod === 'blad') {
      // 21.12 runda 4: ta sama podpowiedź (💡) co przy ▶ w hasłach
      // 22.12 runda 8: + numer linijki i najbliższa nazwa kolumny / klucza („Najbliższa nazwa: `cena_tys`”)
      let blad = String(t.blad), kon = {};
      try {
        if (typeof kontekstBledu === 'function' && !c.lokalny) kon = await kontekstBledu(await (typeof pyodideReadyPromise !== 'undefined' ? pyodideReadyPromise : window.pyodideReadyPromise), (t.linia ? 'File "<komorka>", line ' + t.linia + '\n' : '') + blad, kod, '_spr_ns');
      } catch (_) { }
      try { if (typeof formatujBladPython === 'function') blad = formatujBladPython(blad, kon); } catch (_) { }
      // 21.12 runda 5: w zadaniu jest jedna komórka — NameError to literówka albo niewypełniona luka, nie „wcześniejsza komórka”
      const nm = String(t.blad).match(/NameError: name '([^']+)' is not defined/);
      if (nm && !/Did you mean/.test(t.blad)) blad = String(t.blad) + '\n\n💡 ' + (/^_+$/.test(nm[1]) ? _L('W kodzie zostały luki ___ — wpisz w nie brakujące fragmenty.', 'There are still ___ gaps in the code — fill in the missing parts.')
        : _L('Nie ma zmiennej `' + nm[1] + '`. Sprawdź pisownię (wielkie i małe litery) i czy zmienna jest utworzona wyżej w tym kodzie, przed użyciem.', 'There is no variable `' + nm[1] + '`. Check the spelling (upper/lower case) and whether it is created earlier in this code, before it is used.'));
      box.innerHTML = '<div class="spr spr-zle">❌ <b>Kod zatrzymał się na błędzie:</b><pre>' + aaEsc(blad) + '</pre>'
        + (t.out ? '<div>Wydruk przed błędem:</div><pre>' + aaEsc(t.out.slice(0, 1500)) + '</pre>' : '') + '</div>';
      if (window.NaukaLog) { NaukaLog.zapisz({ typ: 'sprawdz', id: c.id, poprawnie: false, werdykt: 'blad' }); NaukaLog.zapiszBlad(c.id, t.blad); }
      return;
    }
    if (W.powod === 'pusto') {   // nic nie wypisał / nie narysował — to nie „zły wynik”, tylko niedokończony kod
      box.innerHTML = '<div class="spr spr-info">ℹ️ <b>' + _L('Twój kod nic nie wypisał', 'Your code printed nothing') + '</b> — ' + _L('uzupełnij kroki TODO w edytorze (wydruk wzorca porównuję z Twoim wydrukiem).', 'complete the TODO steps in the editor (I compare the reference output with yours).') + '</div>';
      return;
    }
    if (W.powod === 'luki') {   // 21.12 runda 5: niewypełniony szablon — zamiast NameError o „___”
      box.innerHTML = '<div class="spr spr-info">ℹ️ <b>' + _L('W kodzie zostały luki ___', 'There are still ___ gaps in the code') + '</b> — ' + _L('wpisz w nie brakujące fragmenty i sprawdź jeszcze raz.', 'fill in the missing parts and check again.') + '</div>';
      return;
    }
    if (W.powod === 'sql') {   // 21.12 runda 4: zadanie SQL ćwiczy zapytanie — ten sam wynik policzony samym pandas nie zalicza
      box.innerHTML = '<div class="spr spr-info">ℹ️ <b>' + _L('To zadanie ćwiczy SQL', 'This task practises SQL') + '</b> — ' + _L('policz wynik zapytaniem <code>SELECT …</code> (np. przez <code>pd.read_sql_query(q, con)</code>), nie samym pandas.', 'compute the result with a <code>SELECT …</code> query (e.g. via <code>pd.read_sql_query(q, con)</code>), not with pandas alone.') + '</div>';
      return;
    }
    const { brak, brakLinii, brakSlow, wszystkich, trafione, nadmiar, rdzenZly } = W.o;
    const { uwagi, trywialne, tylkoTypy } = W, klasa = 'spr-' + W.klasa;
    const co = wz.linie.length && !wz.liczby.length ? _L(' linii wydruku', ' output lines') : wz.wartosci.length ? _L(' wartości', ' values') : (wz.slowa || []).length || wz.linie.length ? _L(' elementów wyniku (liczb, słów, linii)', ' result items (numbers, words, lines)') : _L(' liczb', ' numbers');
    let werdykt = {
      nieda: 'ℹ️ <b>' + _L('Tego zadania nie da się sprawdzić automatycznie', 'This task cannot be checked automatically') + '</b> ' + _L('(wzorzec nic nie wypisuje). Porównaj swój wynik z „Pokaż rozwiązanie”.', '(the reference prints nothing). Compare your result with “Show solution”.'),
      ok: '✅ <b>' + _L('Wynik zgodny ze wzorcem.', 'The result matches the reference.') + '</b> ' + _L('Inne nazwy zmiennych czy inny sposób rozwiązania nie mają znaczenia — liczy się wynik.', 'Other variable names or another way of solving do not matter — the result counts.'),
      slowa: '🟡 <b>' + _L('Prawie:', 'Almost:') + '</b> ' + _L('liczby się zgadzają, ale brakuje słów, o które prosi zadanie.', 'the numbers match, but the words the task asks for are missing.'),
      kolejnosc: '🟡 <b>' + _L('Prawie:', 'Almost:') + '</b> ' + _L('wszystkie liczby się zgadzają, tylko kolejność jest inna.', 'all numbers match, only the order is different.'),
      czesc: '🟡 <b>' + _L('Prawie:', 'Almost:') + '</b> ' + _L('zgadza się ', '') + trafione + _L(' z ', ' of ') + wszystkich + co + _L(' ze wzorca.', ' match the reference.'),
      inny: '❌ <b>' + _L('Wynik inny niż we wzorcu.', 'The result differs from the reference.') + '</b>',
      inne: '🟡 <b>' + _L('Prawie:', 'Almost:') + '</b> ' + _L('główne liczby się zgadzają, ale część wydruku jest inna niż we wzorcu.', 'the main numbers match, but part of the output differs from the reference.'),
      'uwagi-zle': '❌ <b>' + _L('Wynik nie spełnia warunków zadania.', 'The result does not meet the task requirements.') + '</b>',
      'uwagi-prawie': '🟡 <b>' + _L('Prawie:', 'Almost:') + '</b> ' + _L('liczby się zgadzają, ale zobacz uwagi niżej.', 'the numbers match, but see the notes below.'),
    }[W.powod];
    const daSie = W.daSie;
    if (rdzenZly && klasa === 'spr-zle') werdykt = '❌ <b>' + _L('Wynik inny niż we wzorcu.', 'The result differs from the reference.') + '</b> ' + _L('Zgadzają się tylko liczby przepisane z danych — każda policzona jest inna.', 'Only numbers copied from the data match — every computed one is different.');
    let szczeg = uwagi.map(x => '<li>⚠ ' + _L(x.pl, x.en) + '</li>').join('');
    // 21.12 runda 2: samo „brakuje: 2, 2, 1” nic nie mówi — przy liczbie słowa, które stoją przed nią w wydruku wzorca
    const brakOpis = () => {
      const lin = String(wz.out || '').split('\n'), uzyte = {};
      return brak.slice(0, 12).map(v => {
        for (let k = uzyte[v] || 0; k < lin.length; k++) {
          const tk = sprTokeny(lin[k]), i = tk.findIndex(x => x.s === v);
          if (i < 0) continue;
          uzyte[v] = k + 1;
          const przed = tk[i].n ? tk.slice(0, i).filter(x => !x.n).slice(-2).map(x => x.s).join(' ') : '';   // 21.12 runda 4: kontekst tylko przy liczbach
          return przed ? v + ' (' + _L('przy: ' + przed, 'next to: ' + przed) + ')' : v;
        }
        return v;
      }).join(' · ') + (brak.length > 12 ? ' …' : '');
    };
    if (W.inne) {
      const kr = x => '<code>' + aaEsc(x.trim().replace(/\s+/g, ' ').slice(0, 90)) + '</code>';
      szczeg += W.inne.blisko
        ? '<li>⚠ ' + _L('wartość jest bardzo blisko, ale nie ta sama: masz ', 'the value is very close, but not the same: you have ') + kr(W.inne.blisko[1]) + _L(', wzorzec ', ', the reference ') + kr(W.inne.blisko[0]) + _L(' — sprawdź zaokrąglanie w trakcie liczenia i ustawienia funkcji (np. <code>ddof</code>)', ' — check rounding in the middle of the computation and the function settings (e.g. <code>ddof</code>)') + '</li>'
        : W.inne.uczen
          ? '<li>⚠ ' + _L('tu masz coś innego: ', 'this is different: ') + kr(W.inne.uczen) + _L(' — we wzorcu: ', ' — in the reference: ') + kr(W.inne.wzorzec) + '</li>'
          : '<li>⚠ ' + _L('w Twoim wydruku nie ma: ', 'your output is missing: ') + kr(W.inne.wzorzec) + '</li>';
    }
    if (wz.liczby.length) szczeg += (W.powod === 'kolejnosc' || W.inne || trywialne) ? '' : '<li>' + _L('liczby ze wzorca w Twoim wydruku: ', 'numbers from the reference in your output: ') + '<b>' + (wz.liczby.length - brak.length) + ' / ' + wz.liczby.length + '</b>' + (brak.length ? _L(' — brakuje: ', ' — missing: ') + '<code>' + aaEsc(brakOpis()) + '</code>' : '') + '</li>';
    if (wz.wartosci.length) szczeg += '<li>' + _L('wartości ze wzorca (liczby i słowa-wyniki, bez opisów) w Twoim wydruku, po kolei: ', 'values from the reference (numbers and result words, no labels) in your output, in order: ') + '<b>' + trafione + ' / ' + wz.wartosci.length + '</b>' + (brak.length ? _L(' — brakuje: ', ' — missing: ') + '<code>' + aaEsc(brakOpis()) + '</code>' : '') + '</li>';
    if (brakSlow.length && tylkoTypy) szczeg += '<li>' + _L('w wydruku brakuje typów kolumn (' + brakSlow.length + ') — wypisz, jakiego typu jest każda kolumna', 'your output is missing the column types (' + brakSlow.length + ') — print the type of every column') + '</li>';
    else if (brakSlow.length) szczeg += '<li>' + _L((brak.length ? '' : 'liczby się zgadzają, ale ') + 'w wydruku brakuje słów z zadania: ', (brak.length ? '' : 'the numbers match, but ') + 'your output is missing the words from the task: ') + '<code>' + aaEsc(brakSlow.slice(0, 8).join(', ')) + '</code></li>';
    if (nadmiar) szczeg += '<li>' + _L('wypisujesz dużo więcej liczb niż wzorzec — wypisz tylko to, o co pyta zadanie (samo przepisanie danych nie jest wynikiem)', 'you print many more numbers than the reference — print only what the task asks for (copying the data is not a result)') + '</li>';
    if (W.powod === 'kolejnosc') szczeg += '<li>' + _L('wszystkie liczby wzorca są w Twoim wydruku, ale w innej kolejności — wypisz je w kolejności z treści zadania albo podpisz każdą z nich', 'all reference numbers are in your output, but in a different order — print them in the order the task asks for, or label each of them') + '</li>';
    if (wz.linie.length) szczeg += '<li>' + _L('linie wydruku wzorca w Twoim wydruku: ', 'lines of the reference output in your output: ') + '<b>' + (wz.linie.length - brakLinii.length) + ' / ' + wz.linie.length + '</b>' + (brakLinii.length ? _L(' — brakuje np.: ', ' — missing e.g.: ') + '<code>' + aaEsc(brakLinii[0].slice(0, 80)) + '</code>' : '') + _L(' (wielkość liter i spacje nie mają znaczenia)', ' (case and spaces do not matter)') + '</li>';
    if (wz.zmienne) szczeg += '<li>' + wz.zmienne + ' liczb we wzorcu zmienia się przy każdym uruchomieniu (czas, losowość) — pominięte</li>';
    if (wz.nfig) szczeg += '<li>wykres: ' + (t.nfig ? '✓ jest (' + t.nfig + ')' : '✗ brak — wzorzec rysuje ' + wz.nfig) + '. Wygląd porównaj sam z „Pokaż rozwiązanie”.</li>';
    box.innerHTML = '<div class="spr ' + klasa + '">' + werdykt + (szczeg ? '<ul>' + szczeg + '</ul>' : '')
      + (klasa !== 'spr-ok' && wz.out ? '<details><summary>wydruk wzorca a Twój</summary><div class="aud-por"><div><b>wzorzec:</b><pre>' + aaEsc(wz.out.slice(0, 2000)) + '</pre></div><div><b>Twój:</b><pre>' + aaEsc(t.out.slice(0, 2000)) + '</pre></div></div></details>' : '')
      + '</div>';
    // 21.12 runda 3: po zgodnym wyniku — wniosek ucznia obok przykładowego (wcześniej pole wniosku zostawało bez żadnej reakcji)
    const solOtw = document.getElementById('solbody-' + eid);   // rozwiązanie otwarte = przykładowy wniosek już widać (bez powtórki)
    if (klasa === 'spr-ok' && c.wniosek && !(solOtw && solOtw.offsetParent)) {
      const w = document.querySelector('.code-wrap[data-editor-for="' + eid + '"]'), ta = w && w.closest('.cell') && w.closest('.cell').querySelector('.zad-wniosek textarea');
      const moj = ta ? ta.value.trim() : '';
      // 21.12 runda 6: ✅ dotyczy wydruku — wniosku słownego nie oceniam; przy wpisanym wniosku wzorcowy od razu rozwinięty
      // + liczby z wniosku, których nie ma w Twoim wydruku (np. „14 z 24” przy innym wyniku)
      const wydruk = String(t.out || ''), obce = moj ? sprLiczby(moj).filter(x => Math.abs(x.v) >= 2 && !sprLiczby(wydruk).some(y => sprPasuje(x, y) || sprPasuje(y, x))).map(x => x.s) : [];
      box.insertAdjacentHTML('beforeend', '<div class="spr-wniosek">' + (moj
        ? _L('<b>Twój wniosek:</b> ', '<b>Your conclusion:</b> ') + aaEsc(moj) + '<br>'
          + (obce.length ? '<span class="spr-wn-uwaga">⚠ ' + _L('w wniosku są liczby, których nie ma w wydruku: ', 'your conclusion has numbers that are not in the output: ') + aaEsc(obce.slice(0, 4).join(', ')) + '</span><br>' : '')
          + _L('✅ dotyczy liczb w wydruku — wniosek porównaj sam z przykładowym: ', '✅ is about the numbers in the output — compare your conclusion with the sample one yourself: ')
        : _L('✍️ Dopisz jeszcze wniosek jednym zdaniem — potem porównaj go z przykładowym: ', '✍️ Now write a one-sentence conclusion — then compare it with the sample one: ')) + '<details' + (moj ? ' open' : '') + '><summary>' + _L('przykładowy wniosek', 'sample conclusion') + '</summary>' + c.wniosek + '</details></div>');
    }
    try { box.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (_) { }   // 21.12: werdykt bywał pod krawędzią ekranu
    if (window.NaukaLog && daSie) NaukaLog.zapisz({ typ: 'sprawdz', id: c.id, poprawnie: klasa === 'spr-ok', werdykt: { 'spr-ok': 'ok', 'spr-prawie': 'prawie', 'spr-zle': 'zle' }[klasa] });
  }

  // 21.12 runda 3: zamiast samego losowania — lista wszystkich zadań tematu (łatwe → trudne), klik otwiera to zadanie
  function listaTematu(c, wszystkie) {
    if (!c.temat) return '';
    const P = { easy: 0, medium: 1, hard: 2 }, Z = { easy: '●', medium: '●●', hard: '●●●' };
    const l = wszystkie.filter(z => z.temat === c.temat).sort((a, b) => (P[a.difficulty] ?? 1) - (P[b.difficulty] ?? 1));
    if (l.length < 2) return '';
    return '<details class="gen-lista"><summary>' + _L('Wszystkie zadania tego tematu (', 'All exercises in this topic (') + l.length + ')</summary><ol>'
      + l.map(z => '<li' + (z.id === c.id ? ' class="gen-lista-ta"' : '') + '><a href="#zadania/' + encodeURIComponent(c.temat) + '/' + encodeURIComponent(z.id) + '">' + escapeHtml(z.title || z.id) + '</a> <small>' + (Z[z.difficulty] || '') + '</small></li>').join('')
      + '</ol></details>';
  }

  async function generujBezAI() {
    const info = document.querySelector('.gen-info');
    const box = document.getElementById('gen-wynik');
    if (!box) return;
    info.textContent = 'Szukanie w puli…';

    const wszystkie = pulaBezAI();
    if (!wszystkie.length) {
      info.innerHTML = '<b>Pula zadań w przygotowaniu.</b> Tryb Bez AI będzie losował z nowej, własnej puli zadań — jeszcze jej nie ma. '
        + 'Do tego czasu nowe zadanie pod dowolne kryteria przygotuje tryb Claude Code (gdy na komputerze działa Claude Code).';
      box.innerHTML = '';
      return;
    }
    const idsPuli = new Set(wszystkie.map(c => c.id));
    const poziom = document.getElementById('gen-poziom').value;
    const temat = document.getElementById('gen-temat').value.trim();
    const nl = document.getElementById('gen-nl').value.trim();
    const narzedzie = document.getElementById('gen-narzedzie').value;
    const zbior = document.getElementById('gen-zbior').value;
    // Filtry tematu/opisu: szukamy słów w tytule, treści i rozwiązaniu zadania (suma trafień).
    const zbiorKw = (zbior && zbior !== 'brak') ? zbior.replace('.csv', '') : '';
    const typ = (document.getElementById('gen-typ') || {}).value || '';
    const terminy = [temat, nl].filter(Boolean);
    const POZ = { latwe: 'easy', 'łatwe': 'easy', srednie: 'medium', 'średnie': 'medium', trudne: 'hard' };

    const dzial = (document.getElementById('gen-dzial') || {}).value || '';
    let pula = wszystkie.slice();
    if (dzial) pula = pula.filter(c => c.temat === dzial);
    if (poziom) pula = pula.filter(c => c.difficulty === (POZ[poziom] || poziom));
    if (narzedzie) pula = pula.filter(c => { const n = narzedziaZadania(c); return narzedzie === 'python' ? (n.length === 1 && n[0] === 'python') : n.includes(narzedzie); });
    if (typ) pula = pula.filter(c => typZadania(c) === typ);
    if (zbiorKw) pula = pula.filter(c => (String(c.solution) + String(c.html)).toLowerCase().includes(zbiorKw.toLowerCase()));
    if (terminy.length) {
      const ids = new Set();
      const fold = (typeof foldPL === 'function') ? foldPL : (x => String(x || '').toLowerCase());
      terminy.forEach(t => { const q = fold(t); wszystkie.forEach(c => { if (fold(c.title + ' ' + String(c.html || '').replace(/<[^>]+>/g, ' ') + ' ' + c.solution).includes(q)) ids.add(c.id); }); });
      pula = pula.filter(c => ids.has(c.id) && idsPuli.has(c.id));
    }

    if (!pula.length) {
      info.textContent = 'Brak zadań dla tych kryteriów — poluzuj filtr (tryb Bez-AI losuje z istniejącej puli; nowe pod dowolne kryteria robi tryb Claude Code).';
      box.innerHTML = '';
      return;
    }

    // 21.12 runda 4: losowanie bez powtórzeń — dopóki nie pokaże się cała pula pasujących (potem od nowa, bez ostatniego)
    let doLosu = pula.filter(x => !_pokazaneBezAI.has(x.id));
    if (!doLosu.length) { _pokazaneBezAI.clear(); doLosu = pula.length > 1 ? pula.filter(x => x.id !== _ostatnieBezAI) : pula; }
    const wym = _wymuszoneBezAI && pula.find(x => x.id === _wymuszoneBezAI); _wymuszoneBezAI = '';
    const c = wym || doLosu[Math.floor(Math.random() * doLosu.length)];
    _ostatnieBezAI = c.id; _pokazaneBezAI.add(c.id);
    // 21.12 (test na sucho): do wylosowanego zadania da się wrócić — adres w pasku (#zadania/<temat>/<id>) i lista „Ostatnie”
    try {   // 21.12 runda 2: pushState — „Wstecz” w przeglądarce wraca do poprzedniego zadania, a nie wychodzi ze strony
      const h = '#zadania/' + (c.temat || '') + '/' + c.id;
      if (location.hash !== h) { if ((location.hash || '').startsWith('#zadania/') && /^pz-/.test(location.hash.split('/')[2] || '')) history.pushState(null, '', h); else history.replaceState(null, '', h); }
    } catch (_) { }
    let ostatnie = [];
    try { ostatnie = JSON.parse(localStorage.getItem('kompendium-ostatnie-zadania') || '[]').filter(x => x && x.id !== c.id); } catch (_) { }
    try { localStorage.setItem('kompendium-ostatnie-zadania', JSON.stringify([{ id: c.id, temat: c.temat || '', tytul: c.title || c.tytul || c.id }].concat(ostatnie).slice(0, 6))); } catch (_) { }
    const ostHtml = ostatnie.filter(x => wszystkie.some(z => z.id === x.id)).slice(0, 5)
      .map(x => '<a class="gen-ostatnie" href="#zadania/' + encodeURIComponent(x.temat) + '/' + encodeURIComponent(x.id) + '">' + escapeHtml((wszystkie.find(z => z.id === x.id) || {}).title || x.tytul) + '</a>').join(' · ');   // tytuł z bieżącej puli — w EN po angielsku
    zadaniaKontekst['gen-' + c.id] = { solution: c.solution };
    const nazwaTematu = (pulaTematy().find(t => t.id === c.temat) || {}).nazwa;
    info.innerHTML = 'Wylosowano 1 z <strong>' + pula.length + '</strong> pasujących' + (nazwaTematu ? ' · temat: <b>' + escapeHtml(nazwaTematu) + '</b>' : '') + '. '
      + '<button id="gen-kolejne" class="gen-kolejne">Kolejne →</button>'
      + (ostHtml ? '<div class="gen-ost">' + _L('↩ Wróć do: ', '↩ Back to: ') + ostHtml + '</div>' : '')
      + listaTematu(c, wszystkie);
    box.innerHTML = renderujCwiczenie(c, 'gen-' + c.id)
      + '<div class="gen-ocena-akcja"><button class="gen-ocen-btn spr-btn">✅ Sprawdź wynik</button>'
      + '<span class="gen-ocena-hint">uruchomię Twój kod i porównam WYNIKI ze wzorcem — inny sposób rozwiązania też się liczy</span></div><div class="spr-wynik"></div>'
      + opiniaHtml();
    przeniesRozwiazanie(box, 'gen-' + c.id, '.spr-wynik');
    if (typeof initLazyEditors === 'function') initLazyEditors();
    // 21.12 runda 2: kod wpisany w zadaniu zapamiętany (localStorage) — wraca po „Kolejne →”, „↩ Wróć do” i odświeżeniu
    (function zapamietujKod() {
      const klucz = 'kompendium-kod-zadania-' + c.id + _L('', '-en'); let n = 0;   // 21.12 runda 5: osobno PL i EN (polskie nazwy kolumn w kodzie EN dawały ❌)
      // 21.12 runda 7: wniosek zapamiętany tak samo jak kod (osobno PL i EN) — ginął po odświeżeniu; czyści go „↺ Zacznij od nowa”
      const kluczW = 'kompendium-wniosek-zadania-' + c.id + _L('', '-en'), taW = box.querySelector('.zad-wniosek textarea');
      if (taW) {
        try { const w = localStorage.getItem(kluczW); if (w && !taW.value) taW.value = w; } catch (_) { }
        taW.addEventListener('input', () => { try { if (taW.value.trim()) localStorage.setItem(kluczW, taW.value); else localStorage.removeItem(kluczW); } catch (_) { } });
      }
      const podepnij = () => {
        // edytor leniwy — bez tego kod nie wracał, dopóki zadanie nie było na ekranie; initEditorIfNeeded usuwa też edytor
        // z poprzedniego wyrenderowania tego samego zadania (po „Kolejne →” i Wstecz), który nie jest już na stronie
        if (typeof initEditorIfNeeded === 'function') initEditorIfNeeded('gen-' + c.id);
        const ed = (typeof editors !== 'undefined') && editors['gen-' + c.id];
        const naStronie = ed && ed.getWrapperElement && ed.getWrapperElement().isConnected;
        if (!ed || typeof ed.getValue !== 'function' || !naStronie) { if (n++ < 300) setTimeout(podepnij, 100); return; }
        try {
          const z = localStorage.getItem(klucz);
          if (z && z !== ed.getValue()) {
            ed.setValue(z);
            // 21.12 (Marcin): wczytany kod z poprzedniej wizyty wyglądał jak treść zadania — pasek z informacją i „Zacznij od nowa”
            const wrap = ed.getWrapperElement().closest('.code-wrap');
            if (wrap && !wrap.previousElementSibling?.classList.contains('zad-wczytany')) {
              const pas = document.createElement('div');
              pas.className = 'zad-wczytany';
              pas.innerHTML = _L('↩ To Twój kod z poprzedniej wizyty.', '↩ This is your code from your last visit.')
                + ' <button type="button" class="zad-od-nowa">' + _L('↺ Zacznij od nowa', '↺ Start over') + '</button>';
              pas.querySelector('button').addEventListener('click', () => {
                const eid = 'gen-' + c.id, st = stopienZadania[eid], ctx = zadaniaKontekst[eid] || {};
                const wzor = (st && ctx.stopnie && (ctx.stopnie[st.teraz] || ctx.stopnie[String(st.teraz)])) || c.starter || '';
                if (st) delete st.wersje[st.teraz];
                ed.setValue(wzor);
                try { localStorage.removeItem(klucz); localStorage.removeItem(kluczW); } catch (_) { }
                if (taW) taW.value = '';
                const wy = document.getElementById('out-' + eid); if (wy) wy.innerHTML = '';
                const sw = box.querySelector('.spr-wynik'); if (sw) sw.innerHTML = '';   // 21.12 runda 7: stary werdykt znikał dopiero po ✅
                pas.remove(); ed.focus();
              });
              wrap.before(pas);
            }
          }
        } catch (_) { }
        if (typeof ed.on === 'function') ed.on('change', () => { try { localStorage.setItem(klucz, ed.getValue()); } catch (_) { } });
      };
      podepnij();
    })();
    podepnijOpinie(box, c);
    if (window.NaukaLog) NaukaLog.zapisz({ typ: 'zadanie', id: c.id });
    box.querySelector('.spr-btn').addEventListener('click', () => sprawdzWynik(c, 'gen-' + c.id, box.querySelector('.spr-wynik')));
    const kolejne = document.getElementById('gen-kolejne');
    if (kolejne) kolejne.addEventListener('click', generujBezAI);
  }

  // Wyciąga obiekt JSON z odpowiedzi modelu (zdejmuje ```json fences i prozę wokół).
  function parsujZadanie(tekst) {
    let s = String(tekst || '').trim();
    const m = s.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (m) s = m[1].trim();
    const i = s.indexOf('{'), j = s.lastIndexOf('}');
    if (i >= 0 && j > i) s = s.slice(i, j + 1);
    return JSON.parse(s); // rzuca, jeśli to nie JSON — obsłużone w generujClaude
  }

  // Zawija długie linie-komentarze (# ...) na kilka wierszy „# ", żeby nie trzeba było
  // przewijać edytora w bok. Rusza TYLKO czyste linie komentarza; kodu nie dotyka.
  function zawijKomentarze(kod, szer) {
    szer = szer || 70;
    return String(kod || '').split('\n').map(linia => {
      const m = linia.match(/^(\s*)#\s?(.*)$/);
      if (!m || linia.length <= szer) return linia;
      const prefix = m[1] + '# ';
      const maxTresc = Math.max(24, szer - prefix.length);
      const linie = []; let cur = '';
      for (const w of m[2].split(/\s+/)) {
        if (cur && (cur + ' ' + w).length > maxTresc) { linie.push(cur); cur = w; }
        else cur = cur ? cur + ' ' + w : w;
      }
      if (cur) linie.push(cur);
      return linie.map(l => prefix + l).join('\n');
    }).join('\n');
  }

  // 3Z: nazwy pojęć z odpowiedzi modelu → odnośniki TYLKO do istniejących haseł (dopasowanie tytułem albo synonimem).
  function dopasujPojecia(pojecia) {
    const wyn = [], byly = new Set();
    if (typeof gswSzukaj !== 'function') return wyn;
    const fold = (typeof foldPL === 'function') ? foldPL : (x => String(x || '').toLowerCase());
    (Array.isArray(pojecia) ? pojecia : []).slice(0, 6).forEach(p => {
      const q = fold(String(p || '').replace(/[()`]/g, ' ').trim());
      if (!q) return;
      // całe słowo (sum ≠ nansum, items ≠ itemsize); najpierw tytuł zaczynający się od pojęcia, potem dowolne miejsce w tytule, potem synonim
      const esc = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const slowo = new RegExp('(^|[^a-z0-9_])' + esc + '($|[^a-z0-9_])');
      const start = new RegExp('^(?:[a-z_]+\\.)?' + esc + '($|[^a-z0-9_])');
      const kand = gswSzukaj(q).filter(poz => (poz.tab === 'leksykon' || poz.tab === 'kompendium') && !byly.has(poz.id));
      const traf = kand.find(poz => start.test(poz.tytulFold)) || kand.find(poz => slowo.test(poz.tytulFold))
        || kand.find(poz => slowo.test(poz.synonimyFold || ''));
      if (traf) { byly.add(traf.id); wyn.push([traf.id, traf.tytul.replace(/<[^>]+>/g, '').slice(0, 60)]); }
    });
    return wyn.slice(0, 4);
  }

  // Renderuje wygenerowane zadanie w NOWYM układzie 3Z (sytuacja i pytanie / Dane / Odpowiedz / 4 stopnie pomocy).
  function renderujZadanieAI(box, zadanie, poziom) {
    const s = zadanie.stopnie || {};
    const baza = String(zadanie.kod_danych || '').replace(/\s+$/, '');
    const zDanymi = t => (!baza || String(t || '').trimStart().startsWith(baza.trimStart().slice(0, 40))) ? String(t || '') : baza + '\n\n' + String(t || '');
    const stopnie = {};
    [1, 2, 3, 4].forEach(n => { const v = s[n] || s[String(n)]; if (v) stopnie[n] = zawijKomentarze(zDanymi(v), 70); });
    if (!stopnie[1]) stopnie[1] = baza ? baza + '\n\n' : '# ' + _T('rozwiąż zadanie') + '\n';
    [2, 3, 4].forEach(n => { if (!stopnie[n]) stopnie[n] = stopnie[n - 1]; });
    const c = {
      type: 'exercise',
      id: 'ai-' + Date.now(),
      title: zadanie.tytul || 'Wygenerowane zadanie',
      difficulty: poziom || 'medium',
      sytuacja: zadanie.sytuacja || zadanie.polecenie || '',
      dane: zadanie.dane || '',
      odpowiedz: zadanie.odpowiedz || '',
      wniosek: zadanie.wniosek || '',
      kompendium: dopasujPojecia(zadanie.pojecia),
      stopnie: stopnie,
      solution: zadanie.rozwiazanie ? zDanymi(zadanie.rozwiazanie) : ''
    };
    const eid = 'gen-' + c.id;
    box.innerHTML = renderujCwiczenie(c, eid)
      + '<div class="gen-wydruk-ai"></div>'
      + '<div class="gen-ocena-akcja"><button class="gen-ocen-btn spr-btn">✅ Sprawdź wynik</button>'
      + '<span class="gen-ocena-hint">porównam WYNIKI Twojego kodu ze wzorcem (bez AI)</span></div><div class="spr-wynik"></div>'
      + '<div class="gen-ocena-akcja"><button class="gen-ocen-btn ai-ocen">💬 Oceń rozwiązanie (Claude)</button>' + TAG_CLAUDE
      + '<span class="gen-ocena-hint">opinia o kodzie i wniosku — tylko prawdziwe problemy</span></div>'
      + '<div class="gen-ocena"></div>'
      + opiniaHtml();
    przeniesRozwiazanie(box, eid, '.gen-ocena');
    if (typeof initLazyEditors === 'function') initLazyEditors();
    podepnijOpinie(box, c);
    if (window.NaukaLog) NaukaLog.zapisz({ typ: 'zadanie', id: c.id, tytul: c.title, ai: true });
    box.querySelector('.spr-btn').addEventListener('click', () => sprawdzWynik(c, eid, box.querySelector('.spr-wynik')));
    box.querySelector('.ai-ocen').addEventListener('click', () => ocenRozwiazanie(eid, c, box));
    wydrukWzorcaAI(c, eid, box, baza);
  }

  // Paczka E (21.12): kontrola stopni pomocy tak jak w puli (_dev/narzedzia/pula/build.py → check): składnia każdego stopnia
  // (luka ___ w miejscu wyrażenia / operatora / słowa kluczowego tolerowana), każda linijka kodu stopnia = linijka rozwiązania
  // (___ = dowolny fragment), stopnie 3 i 4 z lukami. Tylko compile/tokenize — kod NIE jest uruchamiany.
  const KONTROLA_STOPNI_PY = [
    'import io as _k3_io, re as _k3_re, tokenize as _k3_tok, json as _k3_json',
    'def _k3_bez_kom(t):',
    '    try:',
    '        t = _k3_tok.untokenize([x for x in _k3_tok.generate_tokens(_k3_io.StringIO(t).readline) if x.type != _k3_tok.COMMENT])',
    '    except Exception:',
    '        pass',
    '    return [_k3_re.sub(r"\\s+", "", l) for l in t.split("\\n") if l.strip()]',
    'def _k3_skladnia(t):',
    '    try:',
    '        compile(t, "s", "exec"); return None',
    '    except SyntaxError:',
    '        pass',
    '    t2 = _k3_re.sub(r"(?<=[\\w)\\]\\"])(\\s+)___(\\s+)(?=[\\w(\\[\\"])", r"\\1+\\2", t)',
    '    lin = t2.split("\\n")',
    '    for _ in range(30):',
    '        try:',
    '            compile("\\n".join(lin).replace("___", "x"), "s", "exec"); return None',
    '        except SyntaxError as e:',
    '            if e.lineno and e.lineno <= len(lin) and "___" in lin[e.lineno - 1]:',
    '                l = lin[e.lineno - 1]',
    '                lin[e.lineno - 1] = _k3_re.match(r"\\s*", l).group() + ("if x:" if l.rstrip().endswith(":") else "pass")',
    '            else:',
    '                return e.lineno or 0',
    '    return 0',
    'def _k3_kontrola(st_json, sol, setup):',
    '    st = _k3_json.loads(st_json); prob = []; roz = _k3_bez_kom(sol)',
    '    for k in sorted(st):',
    '        t = st[k]',
    '        bl = _k3_skladnia(t)',
    '        if bl is not None: prob.append({"k": k, "co": "skladnia", "linia": bl})',
    '        if k != "1":',
    '            if setup.strip() and not t.lstrip().startswith(setup.strip()[:40]): prob.append({"k": k, "co": "bez_danych"})',
    '            zle = [l for l in _k3_bez_kom(t) if not any(_k3_re.fullmatch(_k3_re.escape(l).replace("___", ".+?"), r) for r in roz)]',
    '            if zle: prob.append({"k": k, "co": "niezgodny", "linie": zle[:3]})',
    '        if k in ("3", "4") and "___" not in t: prob.append({"k": k, "co": "bez_luk"})',
    '    return _k3_json.dumps(prob)'
  ].join('\n');
  let _k3Gotowy = false;
  async function kontrolaStopni(c, baza) {
    const py = await (typeof pyodideReadyPromise !== 'undefined' ? pyodideReadyPromise : window.pyodideReadyPromise);
    if (!py) return [];
    if (!_k3Gotowy) { py.runPython(KONTROLA_STOPNI_PY); _k3Gotowy = true; }
    py.globals.set('_k3_st', JSON.stringify(c.stopnie || {}));
    py.globals.set('_k3_sol', c.solution || '');
    py.globals.set('_k3_setup', baza || '');
    return JSON.parse(py.runPython('_k3_kontrola(_k3_st, _k3_sol, _k3_setup)'));
  }
  const OPIS_K3 = {
    skladnia: p => _L('stopień ' + p.k + ': błąd składni (linijka ' + p.linia + ')', 'help level ' + p.k + ': syntax error (line ' + p.linia + ')'),
    bez_danych: p => _L('stopień ' + p.k + ': brak kodu danych', 'help level ' + p.k + ': data code missing'),
    niezgodny: p => _L('stopień ' + p.k + ': kod niezgodny z rozwiązaniem (' + p.linie.join(' | ').slice(0, 120) + ')', 'help level ' + p.k + ': code does not match the solution (' + p.linie.join(' | ').slice(0, 120) + ')'),
    bez_luk: p => _L('stopień ' + p.k + ': bez luk ___', 'help level ' + p.k + ': no ___ gaps')
  };

  // Paczka E (poprawka 21.12): run_sql z poleceniem zmieniającym bazę albo to_sql do gotowej tabeli psuje wspólną bazę strony.
  function sqlZmieniaBaze(kod) {
    const k = String(kod || '').replace(/#.*$/gm, '');
    if (/\b(run_sql|execute|executemany|executescript)\s*\(\s*[rfbuRFBU]*["']{1,3}\s*(INSERT|UPDATE|DELETE|CREATE|DROP|ALTER|REPLACE)\b/i.test(k)) return true;
    return /\.to_sql\s*\(\s*["'](games|platforms|receipts|supermarket)["']/i.test(k);
  }
  // Paczka E: reguły bez uruchamiania (czyste — test node): input(), bieżąca data / czas, nazwy funkcji w treści.
  function kontrolaStatycznaAI(c) {
    const prob = [];
    const kody = [c.solution || ''].concat(Object.keys(c.stopnie || {}).map(k => c.stopnie[k] || '')).join('\n').replace(/#.*$/gm, '');
    if (/\binput\s*\(/.test(kody)) prob.push(_L('kod czeka na input() — sprawdzarka go nie uruchomi', 'the code waits for input() — the checker cannot run it'));
    if (/\b(datetime|date)\s*\.\s*(now|today|utcnow)\s*\(|\btime\s*\.\s*time\s*\(|\bpd\s*\.\s*Timestamp\s*\.\s*(now|today)\s*\(/.test(kody)) prob.push(_L('wynik zależy od bieżącej daty / czasu', 'the result depends on the current date / time'));
    if (sqlZmieniaBaze(kody)) prob.push(_L('kod zmienia gotowe tabele bazy (INSERT / UPDATE / DELETE / CREATE / DROP albo to_sql do games, platforms, receipts) — wolno tylko SELECT, własne dane przez to_sql do nowej tabeli',
      'the code changes the built-in database tables (INSERT / UPDATE / DELETE / CREATE / DROP or to_sql into games, platforms, receipts) — only SELECT is allowed, own data via to_sql into a new table'));
    const tresc = String(c.sytuacja || '').replace(/<[^>]+>/g, ' ');
    if (/\w\(\)|\.\w+\(/.test(tresc)) prob.push(_L('w treści jest nazwa funkcji (podpowiedź rozwiązania)', 'the task text names a function (gives the solution away)'));
    return prob;
  }

  // Wydruk wzorca liczy PRAWDZIWE rozwiązanie w przeglądarce (model nie zgaduje liczb); błąd wzorca = ostrzeżenie.
  // M4: błąd wzorca → raz samo generuje inne zadanie; wydruk bez błędu → kontrola przykładowego wniosku (kontrolaWnioskuAI).
  // Paczka E (21.12): ta sama kontrola co w puli — 2 uruchomienia (wynik powtarzalny), stopień 1 (same dane) bez błędu,
  // stopnie zgodne z rozwiązaniem, bez input() / bieżącej daty; problem → raz nowe zadanie, potem jawne ostrzeżenie.
  async function wydrukWzorcaAI(c, eid, box, kodDanych) {
    if (!c.solution) return;
    let t, t2, prob = kontrolaStatycznaAI(c);
    const wejscie = /\binput\s*\(/.test(String(c.solution).replace(/#.*$/gm, ''))   // input() zawiesiłby uruchomienie — nie uruchamiamy
      || sqlZmieniaBaze(c.solution);   // INSERT / UPDATE… zostałby we wspólnej bazie strony (games) aż do odświeżenia
    try {
      if (!wejscie) { t = await sprUruchom(c.solution); if (!t.blad) t2 = await sprUruchom(c.solution); }
    } catch (e) { return; }
    const el = document.getElementById(eid);
    if (!el || !box.contains(el)) return;   // w międzyczasie wygenerowano inne zadanie
    const ponow = (powod, dlaClaude) => {
      if (_ponowPoBledzie < 1 && trybGen === 'claude') {
        _ponowPoBledzie++;
        const info = document.querySelector('.gen-info');
        if (info) info.textContent = powod + ' — ' + _L('generuję inne zadanie…', 'generating another task…');
        generujClaude(true, dlaClaude || powod);
        return true;
      }
      return false;
    };
    if (t && t.blad) {
      if (ponow(_L('Wzorcowe rozwiązanie miało błąd', 'The model solution had an error'), 'wzorcowe rozwiązanie kończy się błędem: ' + String(t.blad).trim().split('\n').slice(-1)[0])) return;
      const w = box.querySelector('.gen-wydruk-ai');
      if (w) w.innerHTML = '<div class="spr spr-prawie">⚠️ Wzorcowe rozwiązanie tego zadania kończy się błędem — wygeneruj kolejne zadanie.</div>';
      return;
    }
    if (t && t2) {
      if ((t.out || '') !== (t2.out || '')) prob.push(_L('wynik różni się przy każdym uruchomieniu (losowość bez ziarna?)', 'the result changes on every run (randomness without a seed?)'));
      else _sprWzorzec[c.id] = sprWymagane(c, sprWzorzec(c.solution, t, t2));   // „✅ Sprawdź wynik” nie liczy wzorca drugi raz
    }
    if (!wejscie && kodDanych && kodDanych.trim()) {
      try { const t1 = await sprUruchom(c.stopnie[1] || kodDanych); if (t1.blad) prob.push(_L('stopień 1 (same dane) kończy się błędem', 'help level 1 (data only) ends with an error')); } catch (e) {}
    }
    try { (await kontrolaStopni(c, kodDanych)).forEach(p => prob.push((OPIS_K3[p.co] || (() => p.co))(p))); } catch (e) {}
    if (!document.getElementById(eid)) return;
    if (prob.length) {
      if (ponow(_L('Zadanie nie przeszło kontroli (' + prob[0] + ')', 'The task failed the check (' + prob[0] + ')'), prob.join('; '))) return;
      const w = box.querySelector('.gen-wydruk-ai');
      if (w) {
        w.innerHTML = '<div class="spr spr-prawie">⚠️ <b>' + _L('Kontrola zadania (jak w puli) znalazła problemy', 'The task check (as in the task pool) found problems') + ':</b><ul></ul>'
          + _L('Możesz rozwiązywać dalej, ale lepiej wygenerować kolejne zadanie.', 'You can still solve it, but generating another task is better.') + '</div>';
        const ul = w.querySelector('ul');
        prob.forEach(x => { const li = document.createElement('li'); li.textContent = x; ul.appendChild(li); });
      }
    } else _ponowPoBledzie = 0;
    if (wejscie || !t) return;
    c._wydruk = t.out || '';
    kontrolaWnioskuAI(c, box, kodDanych || '');
    if (!c._wydruk.trim()) return;
    const d = document.createElement('details');
    d.className = 'zad-wydruk';
    d.innerHTML = '<summary>🎯 Jak ma wyglądać wydruk (zajrzyj, jeśli chcesz)</summary><pre></pre>';
    d.querySelector('pre').textContent = c._wydruk.slice(0, 3000);
    const kotwica = el.querySelector('.zad-stopnie');
    if (kotwica) kotwica.parentNode.insertBefore(d, kotwica);
  }

  // Ocena: tylko PRAWDZIWE problemy. „Kod poprawny.” bez „ale”, gdy nic nie trzeba poprawiać;
  // porównuje WYNIK (wydruk ucznia vs wzorca), nie zapis; dwa koszyki: do poprawy / opcjonalnie.
  async function ocenRozwiazanie(eid, c, box) {
    const wynikEl = box.querySelector('.gen-ocena');
    if (!wynikEl) return;
    if (!editors[eid]) { wynikEl.textContent = 'Edytor jeszcze się ładuje — spróbuj za chwilę.'; return; }
    const kod = editors[eid].getValue();
    if (!kod.replace(/#.*$/gm, '').trim()) { wynikEl.textContent = 'Najpierw wpisz rozwiązanie w edytorze.'; return; }
    const wnEl = box.querySelector('.zad-wniosek textarea');
    const wniosek = wnEl ? wnEl.value.trim() : '';
    wynikEl.innerHTML = '<div class="gen-ocena-status">Uruchamiam Twój kod i pytam Claude Code… (kilkanaście sekund)</div>';
    let wydrukUcznia = '';
    try { const t = await sprUruchom(kod); wydrukUcznia = t.blad ? ('BŁĄD: ' + t.blad + '\n' + (t.out || '')) : (t.out || '(nic nie wypisał)'); } catch (e) {}
    const bezHtml = x => String(x || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const prompt = 'Oceń rozwiązanie zadania w Pythonie. Po polsku, krótko, prostym językiem (uczeń zaczyna naukę).\n'
      + 'ZASADY:\n'
      + '- Oceniaj EFEKT: porównaj WYDRUK UCZNIA z WYDRUKIEM WZORCA i odpowiedź na pytanie z treści. Nie porównuj zapisu linijka po linijce.\n'
      + '- NIE zgłaszaj różnic, które dają ten sam wynik (np. :.2f zamiast round(x, 2) przy wypisywaniu, " zamiast \', inne nazwy zmiennych, inna kolejność kroków, inna, równie dobra funkcja).\n'
      + '- Jeśli nie ma prawdziwych problemów, napisz TYLKO: „Kod poprawny.” (bez „ale”) i ewentualnie jedno zdanie o wniosku.\n'
      + '- Jeśli są uwagi, podziel je na dwa koszyki: „Do poprawy:” (błędy, zły wynik, brak odpowiedzi na pytanie, zostawione komentarze TODO — po napisaniu kodu TODO się usuwa) '
      + 'i „Opcjonalnie:” (styl — tylko gdy naprawdę coś daje). Pusty koszyk pomiń.\n'
      + '- Sprawdź WNIOSEK ucznia: czy odpowiada na pytanie i zgadza się z liczbami z wydruku. Pusty wniosek = jedna uwaga w „Do poprawy”. '
      + 'Gdy w wydruku kilka pozycji ma ten sam najlepszy wynik (remis), a wniosek wymienia jedną — „Do poprawy”. '
      + 'Gdy wniosek proponuje decyzję na podstawie kilku obserwacji (np. 3 zamówienia na osobę), a nie ma zastrzeżenia o małej próbie — „Do poprawy”.\n\n'
      + 'TREŚĆ ZADANIA: ' + bezHtml(c.sytuacja) + '\nDANE: ' + bezHtml(c.dane) + '\nODPOWIEDZ: ' + bezHtml(c.odpowiedz) + '\n\n'
      + 'ROZWIĄZANIE WZORCOWE:\n```python\n' + (c.solution || '') + '\n```\n'
      + 'WYDRUK WZORCA:\n```\n' + String(c._wydruk || '(nieznany)').slice(0, 2500) + '\n```\n\n'
      + 'KOD UCZNIA:\n```python\n' + kod + '\n```\n'
      + 'WYDRUK UCZNIA:\n```\n' + String(wydrukUcznia || '(nie udało się uruchomić)').slice(0, 2500) + '\n```\n'
      + 'WNIOSEK UCZNIA: ' + (wniosek || '(PUSTY)') + '\n'
      + _PO_ANG('the whole answer (use "Correct code.", "To fix:" and "Optional:" instead of the Polish phrases)') + _ZBIORY_EN();
    try {
      const r = await bfetch(BRIDGE_URL + '/generuj', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: prompt, rodzaj: 'zadanie' })   // paczka E: ten sam szybki tryb co generowanie (bez narzędzi, niski wysiłek)
      });
      const j = await r.json();
      if (!r.ok || j.error) { wynikEl.textContent = 'Błąd oceny: ' + (j.error || ('HTTP ' + r.status)) + (j.szczegoly ? ' — ' + j.szczegoly : ''); return; }
      wynikEl.innerHTML = '<div class="gen-ocena-naglowek">Informacja zwrotna (Claude Code)</div><div class="gen-ocena-tresc"></div>';
      wynikEl.querySelector('.gen-ocena-tresc').textContent = j.wynik || '(pusta odpowiedź)';
    } catch (e) {
      wynikEl.textContent = 'Nie udało się połączyć z bridge (' + BRIDGE_URL + '). Uruchom START-Kompendium.';
    }
  }

  // M4 (kontrola kompendium): zasady poprawnego wniosku — w prompcie generowania i w kontroli po uruchomieniu wzorca.
  const PROMPT_ZASADY_WNIOSKU = 'ZASADY WNIOSKU (obowiązkowe):\n'
    + '1) "rozwiazanie" WYPISUJE wszystkie liczby i nazwy, na których stoi wniosek — wniosek nie może mówić o niczym, czego nie ma w wydruku;\n'
    + '2) pytanie „kto / co najwięcej / najmniej / najlepszy”: dobierz dane BEZ remisu na pierwszym miejscu ALBO niech rozwiązanie wypisze WSZYSTKIE pozycje z wynikiem równym najlepszemu '
    + '(np. s[s == s.max()]) — samo idxmax / max(..., key=...) po cichu gubi remis;\n'
    + '3) gdy na wyniku ma stać DECYZJA (opłata, zwolnienie, zakup, zmiana cennika), a liczby są z kilku obserwacji (np. 3 zamówienia na osobę, mniej niż ok. 10 na grupę), '
    + 'wniosek MUSI mieć zastrzeżenie „to tylko N …, za mało, żeby od razu decydować” — albo daj w danych więcej wierszy;\n'
    + '4) każda celowo „zabrudzona” kolumna (braki, tekst zamiast liczb, duplikaty) musi być potrzebna do odpowiedzi — kolumn, których rozwiązanie nie używa, nie brudź;\n'
    + '5) wniosek odpowiada wprost na pytanie z "sytuacja", liczby przepisane z wydruku (z tym samym zaokrągleniem).\n';

  // Paczka E (21.12): ten sam wynik przy każdym uruchomieniu — sprawdzarka porównuje wydruk ucznia z wydrukiem wzorca.
  const PROMPT_POWTARZALNOSC = 'ZASADY KODU (obowiązkowe): bez input() i bez czekania na użytkownika (dane wpisane w kod); '
    + 'wynik IDENTYCZNY przy każdym uruchomieniu — losowość tylko z ziarnem (np.random.default_rng(0) albo np.random.seed(0), random.seed(0), '
    + 'random_state=0 w train_test_split, modelach, KMeans, sample, shuffle); bez bieżącej daty i czasu (datetime.now(), date.today(), time.time()) — daty wpisz na sztywno; '
    + 'bez internetu i plików spoza listy strony. Nazwy zmiennych mówiące i po polsku, bez ogonków (np. liczba_gier, srednie_udzialy, najlepsi — nie counts, means, best); '
    + '"rozwiazanie" wypisuje WSZYSTKO, co obiecuje "odpowiedz" (np. gdy ma być liczba gier — print tej liczby).\n';

  // M5 (kontrola kompendium): tryb „dłuższe zadanie” — brudny eksport → wczytaj → posprzątaj → policz → wniosek dla szefa (wzór: pz-dluzsze-01).
  const PROMPT_DLUZSZE = 'TYP: DŁUŻSZE ZADANIE (brudne dane → wniosek dla szefa), kilka etapów zamiast jednego zagadnienia:\n'
    + 'ETAP 1 wczytaj; ETAP 2 posprzątaj — 2–4 RÓŻNE rodzaje brudu, każdy zmienia odpowiedź (np. powtórzone wiersze z tym samym numerem, puste wartości / anulowane, '
    + 'liczby jako tekst z jednostką i przecinkiem, różna pisownia kategorii, daty w dwóch formatach, wartości niemożliwe jak ujemna cena); '
    + 'ETAP 3 policz (grupowanie / porównanie, tabela na kilka pozycji); ETAP 4 wniosek dla szefa.\n'
    + '"rozwiazanie" i każdy stopień podzielone komentarzami # ETAP 1 … # ETAP 3; po każdym kroku sprzątania print, ile wierszy zostało (raport sprzątania).\n'
    + '"sytuacja": szef / klient prosi o odpowiedź i decyzję; ostatni akapit <p><b>Etapy:</b> 1) …, 2) …, 3) …, 4) napisz 2–3 zdania.</p>\n'
    + '"odpowiedz": raport sprzątania + tabela + wniosek dla szefa w 2–3 zdaniach.\n'
    + '"wniosek": 2–3 zdania: odpowiedź na pytanie z liczbami z wydruku, co zmieniło sprzątanie (liczba wierszy przed i po), '
    + 'i zastrzeżenie, gdy dane są z krótkiego okresu albo z kilkunastu wierszy na grupę.\n'
    + 'Poziom: łatwy = 2 rodzaje brudu opisane w "sytuacja"; średni = 3 opisane; trudny = 3–4, w "sytuacja" tylko „eksport jest brudny” (resztę uczeń wykrywa sam).\n';

  // Kontrola wniosku PO uruchomieniu wzorca (zasady generatora: uruchom → porównaj wniosek z wydrukiem → remisy → mała próba).
  // Claude dostaje prawdziwy wydruk i zwraca poprawiony wniosek; strona podmienia „Przykładowy wniosek”.
  async function kontrolaWnioskuAI(c, box, kodDanych) {
    const el = box.querySelector('.zad-wniosek-wz');
    if (!el || !c.wniosek) return;
    const wydruk = String(c._wydruk || '');
    const zrodla = sprLiczby(wydruk + '\n' + kodDanych + '\n' + String(c.sytuacja || '').replace(/<[^>]+>/g, ' ') + '\n' + String(c.dane || ''));
    const obce = sprLiczby(String(c.wniosek).replace(/<[^>]+>/g, ' ')).filter(e => !zrodla.some(s => sprPasuje(e, s))).map(e => e.s);
    const stan = document.createElement('div');
    stan.className = 'zad-wniosek-kontrola';
    stan.textContent = '⏳ Sprawdzam przykładowy wniosek z prawdziwym wydrukiem…';
    el.after(stan);
    const bezHtml = x => String(x || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const prompt = 'Sprawdź PRZYKŁADOWY WNIOSEK zadania z Pythona z PRAWDZIWYM wydrukiem rozwiązania (kod został uruchomiony). Po polsku.\n'
      + PROMPT_ZASADY_WNIOSKU
      + 'Sprawdź po kolei: (a) czy każda liczba i nazwa we wniosku jest w wydruku (z tym samym zaokrągleniem); '
      + '(b) REMISY: czy w wydruku kilka pozycji ma ten sam najlepszy wynik — wtedy wniosek wymienia je wszystkie; '
      + '(c) MAŁA PRÓBA: policz w DANYCH, z ilu obserwacji powstała każda liczba — gdy z kilku, a wniosek sugeruje decyzję, dopisz krótkie zastrzeżenie; '
      + '(d) czy wniosek odpowiada na pytanie z treści.\n'
      + 'Odpowiedz WYŁĄCZNIE obiektem JSON (bez ``` i tekstu wokół): {"wniosek": "poprawiony wniosek, 1–2 zdania (gdy wszystko dobrze — bez zmian)", '
      + '"uwagi": ["co poprawiono, krótko, np. remis: X i Y po 66.7%"]} — pusta lista uwag, gdy wniosek był dobry.\n\n'
      + 'TREŚĆ: ' + bezHtml(c.sytuacja) + '\nDANE: ' + bezHtml(c.dane) + '\n'
      + 'KOD DANYCH:\n```python\n' + String(kodDanych || '').slice(0, 4000) + '\n```\n'
      + 'ROZWIĄZANIE:\n```python\n' + String(c.solution || '').slice(0, 4000) + '\n```\n'
      + 'WYDRUK:\n```\n' + wydruk.slice(0, 3000) + '\n```\n'
      + 'WNIOSEK DO SPRAWDZENIA: ' + bezHtml(c.wniosek) + '\n'
      + (obce.length ? 'UWAGA: liczb ' + obce.join(', ') + ' z wniosku nie ma w wydruku ani w danych.\n' : '')
      + _PO_ANG('"wniosek" and "uwagi"');
    try {
      const r = await bfetch(BRIDGE_URL + '/generuj', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: prompt, rodzaj: 'zadanie' }) });
      const j = await r.json();
      if (!r.ok || j.error) throw new Error(j.error || ('HTTP ' + r.status));
      const k = parsujZadanie(j.wynik);
      const nowy = String(k.wniosek || '').trim();
      const uwagi = (Array.isArray(k.uwagi) ? k.uwagi : []).map(String).filter(Boolean);
      if (nowy && nowy !== bezHtml(c.wniosek)) { c.wniosek = nowy; el.innerHTML = '<b>Przykładowy wniosek:</b> '; el.appendChild(document.createTextNode(nowy)); }
      stan.className = 'zad-wniosek-kontrola ' + (uwagi.length ? 'zwk-poprawiony' : 'zwk-ok');
      stan.innerHTML = uwagi.length
        ? '🔧 Wniosek poprawiony po porównaniu z wydrukiem: ' + uwagi.map(aaEsc).join('; ')
        : '✓ Wniosek sprawdzony z wydrukiem (liczby, remisy, wielkość próby).';
    } catch (e) {
      stan.className = 'zad-wniosek-kontrola zwk-uwaga';
      stan.textContent = '⚠️ Nie udało się sprawdzić wniosku z wydrukiem — porównaj go sam z wynikiem rozwiązania.'
        + (obce.length ? ' Tych liczb z wniosku nie ma w wydruku: ' + obce.join(', ') + '.' : '');
    }
  }

  // Wspólny builder promptu zadania (czyta filtry). 3Z: nowy układ — sytuacja z życia i pytanie, bez nazw funkcji w treści.
  function budujPromptZadania() {
    const poziomVal = document.getElementById('gen-poziom').value;
    const poziomLabel = { easy: 'łatwy', medium: 'średni', hard: 'trudny' }[poziomVal] || 'średni';
    const temat = document.getElementById('gen-temat').value.trim();
    const nl = document.getElementById('gen-nl').value.trim();
    const typ = document.getElementById('gen-typ').value;
    const narzedzie = document.getElementById('gen-narzedzie').value;
    const zbior = document.getElementById('gen-zbior').value;
    const typLabel = { funkcja: 'funkcja', analiza: 'analiza danych', wizualizacja: 'wizualizacja (wykres matplotlib/seaborn)' }[typ];
    const dluzsze = typ === 'dluzsze';
    const narzInstr = opisNarzedzia(narzedzie);
    let prompt = 'Wygeneruj JEDNO zadanie z Pythona dla osoby, która uczy się analizy danych. Odpowiedz WYŁĄCZNIE obiektem JSON '
      + '(bez tekstu przed i po, bez bloków markdown) o polach:\n'
      + '"tytul": krótki, ludzki (np. „Mieszkanie dla rodziny”), bez nazw funkcji;\n'
      + '"sytuacja": HTML, 2–3 zdania w <p>: kto pyta i po co (klient, szef, kolega z pracy, własne zakupy, sport, podróż — różne sytuacje), zakończone KONKRETNYM pytaniem, na które odpowiada wynik; ważne liczby w <b>;\n'
      + '"dane": jedna linijka: jaka ramka/lista i jakie kolumny (nazwy w <code>);\n'
      + '"odpowiedz": co ma wyjść (tabela / liczba / wykres) + „oraz jedno zdanie wniosku”;\n'
      + '"wniosek": przykładowy wniosek jednym–dwoma zdaniami; liczby tylko takie, których jesteś pewien (inaczej opisz słowami);\n'
      + '"kod_danych": importy + gotowy blok danych (# --- DANE (gotowe) --- …) — strona dokleja go na początek rozwiązania i każdego stopnia, więc NIE powtarzaj go nigdzie indziej;\n'
      + '"rozwiazanie": DALSZA część kodu (bez importów i danych), razem z kod_danych działa (Python 3.12, pandas 2.2, numpy 1.26, sklearn 1.4, matplotlib 3.5), wypisuje wynik print(...) albo rysuje wykres;\n'
      + '"stopnie": obiekt {"2","3","4"} — dalsza część kodu startowego (też BEZ importów i danych) na stopniach pomocy (stopień 1 = same dane, strona robi go sama):\n'
      + '  "2": krótkie komentarze # TODO: (co zrobić zwykłymi słowami, max ~70 znaków) stojące w miejscu, gdzie wpisuje się kod, plus JEDNA linijka kodu z luką ___;\n'
      + '  "3": mniej więcej połowa kodu gotowa, w reszcie luki ___ albo # TODO:;\n'
      + '  "4": prawie cały kod rozwiązania, w nim luki ___ (2–5); nad każdą luką komentarz bardzo prostym językiem: co wpisać i skąd to wziąć (np. „# ___ : budżet z treści zadania”);\n'
      + '  ZASADY STOPNI (strona sprawdza je jak w puli zadań): każda linijka KODU na stopniu (poza komentarzami) to linijka z "rozwiazanie" — dosłownie ta sama '
      + 'albo z fragmentem zastąpionym ___ (żadnych innych linijek kodu, też pass); stopnie "3" i "4" mają co najmniej jedną lukę ___; ___ stoi tylko w miejscu wyrażenia '
      + '(nie słowa kluczowego ani całego bloku); po linijce z dwukropkiem (for / if / def) musi być wcięta linijka kodu — jeśli jej nie dajesz, całą pętlę / warunek opisz w # TODO:;\n'
      + '"pojecia": lista 2–4 nazw funkcji/metod/pojęć, których używa rozwiązanie (np. "groupby", "value_counts", "np.mean").\n'
      + 'ZASADY TREŚCI: w "sytuacja", "dane" i "odpowiedz" NIE podawaj nazw funkcji ani operatorów i nie mów, jak rozwiązać (wskazówki są tylko w "stopnie"). '
      + 'Język potoczny, naturalny polski, bez kalk („w praktyce…”, „nasz zbiór”). Na poziomie łatwym wystarczy 1–2 kroki, na trudnym kilka i dowolność narzędzi.\n'
      + PROMPT_ZASADY_WNIOSKU + PROMPT_POWTARZALNOSC;
    if (nl) {
      prompt += 'Zadanie wg opisu użytkownika: ' + nl + '\n';
    } else {
      if (temat) prompt += 'Temat: ' + temat + '.\n';
      if (typLabel) prompt += 'Typ zadania: ' + typLabel + '.\n';
      if (narzInstr) prompt += narzInstr + '\n';
    }
    if (dluzsze) prompt += PROMPT_DLUZSZE;
    const sql = narzedzie === 'sql' || (nl && /\bsql\b|run_sql/i.test(nl));
    if (sql && nl) prompt += opisNarzedzia('sql') + '\n';
    const oz = sql ? opisZbioruSQL(zbior, dluzsze) : opisZbioru(zbior);
    if (oz) prompt += oz + (dluzsze ? ' Wczytaj go w "kod_danych", a potem celowo zabrudź kopię (2–4 rodzaje brudu, jak w eksporcie) — opisz to w "sytuacja" jako dane po ręcznej edycji.' : '') + '\n';
    else if (sql) prompt += '';
    else if (dluzsze) prompt += 'Dane: własny eksport 30–60 wierszy jako tekst CSV w "kod_danych" (EKSPORT = \"\"\"…\"\"\" i pd.read_csv(io.StringIO(EKSPORT.strip())) w rozwiązaniu).\n';
    else prompt += 'Dane: mały, własny zestaw (5–30 wierszy) wpisany w kod w bloku # --- DANE (gotowe) ---.\n';
    const schema = window.SCHEMATY_BAZ && (window.SCHEMATY_BAZ[zbior] || window.SCHEMATY_BAZ[zbior + '.csv']);
    if (schema) prompt += 'STRUKTURA BAZY — użyj DOKŁADNIE tych nazw kolumn (nie zmyślaj), oto nagłówek i przykładowe wiersze:\n' + schema + '\n';
    prompt += 'Poziom: ' + poziomLabel + '.\n'
      + 'Wykres dawaj TYLKO wtedy, gdy wybrano typ albo narzędzie „wizualizacja” albo gdy wykres jest odpowiedzią na pytanie — nie „przy okazji”. '
      + 'Używaj wybranego narzędzia (plus czysty Python, jeśli potrzebny); gdy narzędzie dowolne — najprostszego, które wystarcza. '
      + 'Jeśli dane wymagają oczyszczenia: na poziomie łatwym i średnim powiedz w "sytuacja" zwykłymi słowami, co jest nie tak z danymi (np. „część cen wpisano tekstem”), na trudnym zostaw to do wykrycia. '
      + 'Po polsku.' + _PO_ANG('ALL texts for the student (tytul, sytuacja, dane, odpowiedz, wniosek, code comments, TODO hints and print labels; keep the natural, plain style required above)') + _ZBIORY_EN();
    return prompt;
  }

  // Wspólne parsowanie odpowiedzi → komórka (fallback: surowy tekst). ponowFn = funkcja pod „Kolejne".
  function pokazWygenerowane(box, info, wynikTekst, poziomVal, silnik, ponowFn, czasMs) {
    const kolejneHtml = ' <button id="gen-kolejne" class="gen-kolejne">Kolejne →</button>';
    const czas = czasMs ? ' (' + (czasMs / 1000).toFixed(0) + ' s)' : '';
    let tytul = '';
    try {
      const zadanie = parsujZadanie(wynikTekst);
      tytul = zadanie.tytul || '';
      info.innerHTML = 'Wygenerowane przez <strong>' + silnik + '</strong>' + czas + '.' + kolejneHtml;
      renderujZadanieAI(box, zadanie, poziomVal);
    } catch (e) {
      info.innerHTML = 'Wygenerowane przez <strong>' + silnik + '</strong> (nie udało się sformatować do komórki — surowa odpowiedź).' + kolejneHtml;
      box.innerHTML = '<div class="gen-claude-wynik"></div>';
      box.querySelector('.gen-claude-wynik').textContent = wynikTekst || '(pusta odpowiedź)';
    }
    const kolejne = document.getElementById('gen-kolejne');
    if (kolejne) kolejne.addEventListener('click', ponowFn);
    return tytul;
  }

  // 3Z: 1 zadanie NA ZAPAS w tle (te same filtry). Klucz = prompt z filtrów → zmiana filtrów unieważnia zapas.
  let _zapasAI = null;            // { klucz, obietnica }
  const _ostatnieTytulyAI = [];   // żeby zapas nie powtarzał tematu
  function zapytajOZadanie(klucz, powod) {
    let unikaj = _ostatnieTytulyAI.length ? '\nNie powtarzaj tych zadań (inna sytuacja i inne pytanie): ' + _ostatnieTytulyAI.slice(-5).join('; ') + '.' : '';
    if (powod) unikaj += '\nPOPRZEDNIE ZADANIE ODRZUCONE przez kontrolę strony: ' + String(powod).slice(0, 600) + ' — napisz nowe zadanie, które nie ma tego błędu.';
    const t0 = Date.now();
    return bfetch(BRIDGE_URL + '/generuj', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: klucz + unikaj, rodzaj: 'zadanie' })
    }).then(r => r.json().then(j => ({ ok: r.ok, status: r.status, j: j, czas: j.czas_ms || (Date.now() - t0) })));
  }

  // Tryb Claude Code: bridge → JSON → komórka; potem w tle kolejne zadanie na zapas.
  let _ponowPoBledzie = 0;         // M4: ile razy z rzędu samo wygenerowano nowe zadanie po błędzie wzorca
  // auto === true: ponowienie po odrzuconym zadaniu; powod = co było nie tak (Claude dostaje to w prompcie, zapas pomijany —
  // zapas powstał z tym samym promptem i zwykle ma ten sam błąd).
  async function generujClaude(auto, powod) {
    if (auto !== true) _ponowPoBledzie = 0;
    const info = document.querySelector('.gen-info');
    const box = document.getElementById('gen-wynik');
    if (!box) return;
    const poziomVal = document.getElementById('gen-poziom').value;
    const klucz = budujPromptZadania();
    const zZapasu = !powod && _zapasAI && _zapasAI.klucz === klucz;
    const obietnica = zZapasu ? _zapasAI.obietnica : zapytajOZadanie(klucz, powod);
    _zapasAI = null;
    info.textContent = zZapasu ? 'Biorę zadanie przygotowane w tle…' : 'Generuję przez Claude Code… (może potrwać kilkanaście sekund)';
    box.innerHTML = '';
    try {
      const w = await obietnica;
      if ((!w.ok || w.j.error) && zZapasu) return generujClaude();   // zapas się nie udał → generuj od nowa
      if (!w.ok || w.j.error) { info.textContent = 'Błąd bridge: ' + (w.j.error || ('HTTP ' + w.status)) + (w.j.szczegoly ? ' — ' + w.j.szczegoly : ''); return; }
      const tytul = pokazWygenerowane(box, info, w.j.wynik, poziomVal, 'Claude Code', generujClaude, zZapasu ? 0 : w.czas);
      if (tytul) _ostatnieTytulyAI.push(tytul);
      if (zZapasu) info.insertAdjacentHTML('beforeend', ' <span class="gen-ocena-hint">(przygotowane w tle)</span>');
      // zapas: najwyżej 1, z tymi samymi filtrami
      const p = zapytajOZadanie(klucz);
      p.catch(() => {});
      _zapasAI = { klucz: klucz, obietnica: p };
    } catch (e) {
      info.textContent = 'Nie udało się połączyć z bridge (' + BRIDGE_URL + '). Uruchom START-Kompendium.';
    }
  }

  // ===== PODPOWIEDZI (żarówka) — jedna linijka rozwiązania jako ghost-text, Tab przyjmuje =====

  // Pierwsza linia rozwiązania (z oryginalnym wcięciem), której jeszcze nie ma w kodzie ucznia.
  function podpowiedzZRozwiazania(solution, kod) {
    if (!solution) return '';
    const wKodzie = new Set(String(kod).split('\n').map(l => l.trim()).filter(Boolean));
    for (const raw of String(solution).split('\n')) {
      const t = raw.trim();
      if (t && wKodzie.has(t) === false) return raw;
    }
    return '';
  }

  function wyczyscGhost(eid) {
    const p = podpowiedzi[eid];
    if (p && p.bm) { try { p.bm.clear(); } catch (_) {} }
    delete podpowiedzi[eid];
  }

  function pokazGhost(eid, tekst) {
    const cm = editors[eid];
    if (!cm) return;
    wyczyscGhost(eid);
    const node = document.createElement('span');
    node.className = 'cm-ghost';
    node.textContent = tekst.replace(/\s+$/, '');
    const bm = cm.setBookmark(cm.getCursor(), { widget: node });
    podpowiedzi[eid] = { bm: bm, tekst: tekst };
  }

  // Raz na edytor: keymap Tab (przyjmij podpowiedź) / Esc (odrzuć) + czyszczenie przy edycji.
  function zapewnijKeymap(eid) {
    if (keymapDodany[eid]) return;
    const cm = editors[eid];
    if (!cm) return;
    cm.addKeyMap({
      Tab: function (cmInst) {
        const p = podpowiedzi[eid];
        if (!p) return CodeMirror.Pass;
        const cur = cmInst.getCursor();
        const przedrostek = cur.ch === 0 ? '' : '\n';
        const tekst = p.tekst.replace(/^\n+/, '');
        wyczyscGhost(eid);
        cm._wstawiamPodpowiedz = true;
        cmInst.replaceRange(przedrostek + tekst, cmInst.getCursor());
        cm._wstawiamPodpowiedz = false;
      },
      Esc: function () {
        if (podpowiedzi[eid]) { wyczyscGhost(eid); return; }
        return CodeMirror.Pass;
      }
    });
    cm.on('change', function () { if (!cm._wstawiamPodpowiedz) wyczyscGhost(eid); });
    keymapDodany[eid] = true;
  }

  function poprosOPodpowiedz(eid) {
    const cm = editors[eid];
    if (!cm) return;
    zapewnijKeymap(eid);
    const ctx = zadaniaKontekst[eid] || {};
    const linia = podpowiedzZRozwiazania(ctx.solution, cm.getValue());
    if (!linia) return; // brak dalszych linii do podpowiedzenia
    pokazGhost(eid, linia);
    cm.focus();
  }

  // Żarówka dodawana dynamicznie → delegacja na document.
  document.addEventListener('click', function (e) {
    const b = e.target.closest ? e.target.closest('.gen-zarowka') : null;
    if (b) { e.preventDefault(); poprosOPodpowiedz(b.dataset.eid); }
  });

  // ===== FUNKCJA: Pomóż z kodem (Etap 5) — asystent przez bridge (Claude Code) =====

  let pomocHistoria = []; // [{rola:'user'|'assistant', tekst}]

  async function widokPomoc(cont) {
    if (cont.querySelector('#pomoc-kod')) return; // zbudowane — zachowaj stan
    cont.innerHTML =
      '<div class="pracownia-tytul">Pomóż z kodem</div>'
      + '<div class="gen-status pomoc-status">Sprawdzam Claude Code…</div>'
      + '<p class="pomoc-info">Wklej swój kod, napisz czego potrzebujesz — a potem możesz dopytywać w wątku. Odpowiada Twój Claude Code przez pośrednik.</p>'
      + '<textarea id="pomoc-kod" class="pomoc-kod" rows="12" placeholder="' + _T('Wklej tutaj kod w Pythonie…') + '"></textarea>'
      + '<div class="pomoc-pytanie-wiersz">'
      +   '<input id="pomoc-pytanie" type="text" placeholder="Czego potrzebujesz? (puste = ogólny przegląd)" />'
      +   '<button id="pomoc-wyslij" class="gen-losuj">Pomóż</button>'
      + '</div>'
      + '<div class="pomoc-presety">'
      +   '<button class="pomoc-preset" data-i="Znajdź błąd w kodzie i podaj poprawioną wersję z krótkim wyjaśnieniem.">🐞 Znajdź błąd</button>'
      +   '<button class="pomoc-preset" data-i="Wyjaśnij krok po kroku, co robi ten kod.">📖 Wyjaśnij</button>'
      +   '<button class="pomoc-preset" data-i="Zaproponuj, jak napisać to lepiej i zgodnie z dobrymi praktykami; pokaż poprawioną wersję.">✨ Popraw</button>'
      +   '<button class="pomoc-preset" data-i="Zaproponuj optymalizacje wydajności i pamięci; pokaż poprawioną wersję.">⚡ Zoptymalizuj</button>'
      + '</div>'
      + '<div class="gen-info pomoc-info-status"></div>'
      + '<div id="pomoc-watek"></div>'
      + '<div id="pomoc-followup" class="pomoc-followup" hidden>'
      +   '<input id="pomoc-dopytaj" type="text" placeholder="Dopytaj albo poproś o kolejną poprawkę…" />'
      +   '<button id="pomoc-wyslij-fu" class="gen-losuj">Wyślij</button>'
      +   '<button id="pomoc-nowa" class="gen-czysc">Nowa rozmowa</button>'
      + '</div>';
    cont.querySelector('#pomoc-wyslij').addEventListener('click', function () {
      rozpocznijPomoc(cont.querySelector('#pomoc-pytanie').value.trim());
    });
    cont.querySelectorAll('.pomoc-preset').forEach(function (b) {
      b.addEventListener('click', function () { rozpocznijPomoc(b.dataset.i); });
    });
    cont.querySelector('#pomoc-wyslij-fu').addEventListener('click', function () {
      const inp = cont.querySelector('#pomoc-dopytaj');
      const v = inp.value.trim(); inp.value = ''; kontynuujPomoc(v);
    });
    cont.querySelector('#pomoc-dopytaj').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { const v = e.target.value.trim(); e.target.value = ''; kontynuujPomoc(v); }
    });
    cont.querySelector('#pomoc-nowa').addEventListener('click', nowaRozmowaPomoc);
    const statusEl = cont.querySelector('.pomoc-status');
    const ok = await sprawdzBridge();
    statusEl.innerHTML = ok
      ? '<span class="gen-ok">● Claude Code połączony</span>'
      : bezClaude();
    if (!ok) cont.querySelectorAll('#pomoc-wyslij, .pomoc-preset').forEach(b => { b.disabled = true; b.style.opacity = '.45'; b.title = 'Wymaga własnego Claude Code'; });
  }

  // claude -p jest bezstanowy → cały wątek + kod odbudowujemy w prompcie za każdym razem.
  function budujPromptPomoc(kod) {
    let p = 'Jesteś asystentem programisty (Python, Data Science). Prowadzisz rozmowę o kodzie użytkownika. '
      + 'Odpowiadaj zwięźle, konkretnie, po polsku; pokazuj poprawiony fragment kodu, gdy trzeba.\n\n'
      + 'KOD UŻYTKOWNIKA:\n```python\n' + kod + '\n```\n\n=== ROZMOWA ===\n';
    for (const w of pomocHistoria) p += (w.rola === 'user' ? 'UŻYTKOWNIK: ' : 'ASYSTENT: ') + w.tekst + '\n\n';
    p += 'Odpowiedz na ostatnią wiadomość użytkownika.' + _PO_ANG('the whole answer (code comments too)') + _ZBIORY_EN();
    return p;
  }

  function renderujWatekPomoc() {
    const box = document.getElementById('pomoc-watek');
    if (!box) return;
    box.innerHTML = pomocHistoria.map(w =>
      '<div class="pomoc-turn pomoc-' + w.rola + '"><div class="pomoc-rola">' + (w.rola === 'user' ? 'Ty' : 'Claude Code') + '</div><div class="pomoc-tresc"></div></div>'
    ).join('');
    box.querySelectorAll('.pomoc-turn').forEach(function (el, i) { el.querySelector('.pomoc-tresc').textContent = pomocHistoria[i].tekst; });
  }

  async function wyslijDoAsystenta(kod) {
    const info = document.querySelector('.pomoc-info-status');
    info.textContent = 'Pytam Claude Code… (kilkanaście sekund)';
    try {
      const r = await bfetch(BRIDGE_URL + '/generuj', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: budujPromptPomoc(kod) })
      });
      const j = await r.json();
      if (!r.ok || j.error) { info.textContent = 'Błąd bridge: ' + (j.error || ('HTTP ' + r.status)) + (j.szczegoly ? ' — ' + j.szczegoly : ''); return; }
      info.textContent = '';
      pomocHistoria.push({ rola: 'assistant', tekst: j.wynik || '(pusta odpowiedź)' });
      renderujWatekPomoc();
      document.getElementById('pomoc-followup').hidden = false;
      document.getElementById('pomoc-watek').scrollIntoView({ behavior: 'smooth', block: 'end' });
    } catch (e) {
      info.textContent = 'Nie udało się połączyć z bridge (' + BRIDGE_URL + '). Uruchom pośrednik (START-Kompendium).';
    }
  }

  function rozpocznijPomoc(instrukcja) {
    const kodEl = document.getElementById('pomoc-kod');
    const info = document.querySelector('.pomoc-info-status');
    if (!kodEl) return;
    const kod = kodEl.value.trim();
    if (!kod) { info.textContent = 'Najpierw wklej kod.'; return; }
    pomocHistoria = [{ rola: 'user', tekst: instrukcja || 'Przejrzyj kod i pomóż: wskaż błędy, ryzyka i możliwe usprawnienia.' }];
    renderujWatekPomoc();
    wyslijDoAsystenta(kod);
  }

  function kontynuujPomoc(pytanie) {
    if (!pytanie) return;
    const kodEl = document.getElementById('pomoc-kod');
    pomocHistoria.push({ rola: 'user', tekst: pytanie });
    renderujWatekPomoc();
    wyslijDoAsystenta(kodEl ? kodEl.value.trim() : '');
  }

  function nowaRozmowaPomoc() {
    pomocHistoria = [];
    const box = document.getElementById('pomoc-watek'); if (box) box.innerHTML = '';
    const fu = document.getElementById('pomoc-followup'); if (fu) fu.hidden = true;
    const info = document.querySelector('.pomoc-info-status'); if (info) info.textContent = '';
  }


  // 21.12 (test na sucho, runda 2): start z #pracownia — app.js wykonał switchTab, zanim ten plik się wczytał → dokończ tu
  if (typeof activeTab !== 'undefined' && activeTab === 'pracownia' && !(location.hash || '').startsWith('#zadania/')) {
    const tl = document.getElementById('toc-list'); if (tl) window.renderPracowniaLewy(tl);
    if (typeof zaladujIWyrenderujTab === 'function') zaladujIWyrenderujTab('pracownia');
  }
})();
