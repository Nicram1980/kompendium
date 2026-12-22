// PYTHON RUNTIME — izolowana inicjalizacja Pyodide (środowisko Python w przeglądarce),
// instalacja pakietów (NumPy/Pandas/Matplotlib/SciPy/scikit-learn/Seaborn),
// funkcja sprawdz() (kod sprawdzający zadań), uruchamianie komórek kodu.
// Ten plik praktycznie się nie zmienia przy pracach nad wyglądem/treścią strony.
// Zależy od: app.js (editors, escapeHtml), LOADER (loader.js). Dane game-sales.js
// (VGSALES_CSV_CONTENT) NIE są ładowane przy starcie — dociąga je zapewnijSQL() na
// żądanie, przy pierwszym wejściu w treść SQL (Wariant B).
function setStatus(text, cls) {
  const bar = document.getElementById('status-bar');
  document.getElementById('status-text').textContent = text;
  bar.className = cls || '';
}

// 20.12 (paczka D): pyodide.js NIE jest już w index.html — dociągany dopiero przy pierwszym użyciu Pythona.
const PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
function wczytajPyodideJs() {
  if (typeof loadPyodide === 'function') return Promise.resolve();
  return new Promise((ok, zle) => {
    const s = document.createElement('script');
    s.src = PYODIDE_URL;
    s.onload = () => ok();
    s.onerror = () => { s.remove(); zle(new Error(_ENb() ? 'no connection to the Pyodide server (cdn.jsdelivr.net)' : 'brak połączenia z serwerem Pyodide (cdn.jsdelivr.net)')); };
    document.head.appendChild(s);
  });
}

async function initPyodide() {
  // 21.12 (test na sucho): licznik sekund przy pierwszym starcie — start trwa 30–60 s, użytkownik widzi, że coś się dzieje
  const t0 = Date.now(), licznik = setInterval(() => {
    const el = document.getElementById('status-text'), bar = document.getElementById('status-bar');
    if (!el || (bar && bar.className === 'ready')) return;
    el.textContent = el.textContent.replace(/ · \d+ s.*$/, '') + ' · ' + Math.round((Date.now() - t0) / 1000) + ' s ' + (_ENb() ? '(first time: up to a minute)' : '(za pierwszym razem do minuty)');
  }, 1000);
  try { return await initPyodideKroki(); } finally { clearInterval(licznik); }
}
async function initPyodideKroki() {
  setStatus('Ładowanie rdzenia Pyodide…');
  await wczytajPyodideJs();
  const pyodide = await loadPyodide();
  setStatus(_ENb() ? 'Installing NumPy, pandas, Matplotlib, SciPy… (one time)' : 'Instalowanie NumPy, Pandas, Matplotlib, SciPy… (jednorazowo)');
  await pyodide.loadPackage(["numpy", "pandas", "matplotlib", "scipy", "sqlite3", "micropip", "jinja2"]);
  // Globalne importy najczestszych bibliotek (np/pd/stats/integrate/factorial/brentq) - RAZ,
  // przy starcie strony, zeby ZADNA komorka na calej stronie nie wymagala uruchomienia
  // wczesniejszej komorki tylko po to, zeby miec dostep do np./pd./stats. itd. (ten sam problem
  // co wczesniej z polaczenie/california_frame, tylko dla samych bibliotek zamiast konkretnych danych).
  await pyodide.runPythonAsync("import numpy as np\nimport pandas as pd\nfrom scipy import stats, integrate, optimize\nfrom scipy.special import factorial\nfrom scipy.optimize import brentq\n");
  setStatus('Instalowanie Seaborn…');
  // 20.12 (paczka D): seaborn idzie z PyPI — w sieci szkolnej / firmowej PyPI bywa zablokowane; wtedy Python działa dalej bez seaborn
  try { await pyodide.runPythonAsync('import micropip\nawait micropip.install("seaborn")'); }
  catch (e) { console.warn('seaborn niedostępny (PyPI):', e); }
  setStatus('Konfigurowanie dostępu sieciowego (dane zdalne: Seaborn, California Housing)…');
  // Domyslny urllib w Pyodide NIE obsluguje "https" (brak zarejestrowanego HTTPSHandler) -
  // kazde urlopen("https://...") (m.in. sns.load_dataset(), fetch_california_housing()) konczy sie
  // "URLError: unknown url type: https", NIEZALEZNIE od CORS. Pakiet pyodide-http podmienia caly
  // opener urllib na wersje opartą o XMLHttpRequest przegladarki, dzieki czemu urlopen (i requests)
  // faktycznie dzialaja. Musi byc zaladowany raz, PRZED jakimkolwiek kodem uzytkownika.
  try { await pyodide.runPythonAsync('import micropip\nawait micropip.install("pyodide-http")\nimport pyodide_http\npyodide_http.patch_all()'); }
  catch (e) { console.warn('pyodide-http niedostępny:', e); }
  await pyodide.runPythonAsync('\nimport matplotlib\nmatplotlib.use("AGG")\nimport warnings\nwarnings.filterwarnings("ignore", message=".*non-GUI backend.*")\nimport io, base64\n\ndef _render_ostatniej_figury():\n    import matplotlib.pyplot as plt\n    if not plt.get_fignums():\n        return None\n    buf = io.BytesIO()\n    plt.savefig(buf, format="png", dpi=110, facecolor="white")\n    plt.close("all")\n    buf.seek(0)\n    return base64.b64encode(buf.read()).decode("utf-8")\n');
  await pyodide.runPythonAsync(MPL_ZGODNOSC_PY);
  await pyodide.runPythonAsync("import sys, types\n\n_DISPLAY_MARKER = \"\\ue9f7\"\n\ndef display(*args, **kwargs):\n    \"\"\"\n    Namiastka funkcji display() z Jupyter/IPython - w Pyodide nie jest ona domyslnie\n    dostepna (pelny pakiet IPython nie dziala w Pyodide - probuje uzywac subprocessow,\n    ktorych WebAssembly nie ma). Dla obiektow z bogatym renderowaniem (DataFrame, Styler)\n    generuje PRAWDZIWA tabele HTML - identycznie jak zrobiby to Jupyter. Dla reszty\n    (liczby, napisy, listy) dziala jak zwykly print().\n\n    WAZNE: kazdy fragment (tekst LUB tabela) jest wypisywany przez print() do TEGO SAMEGO\n    strumienia stdout co zwykle print() w komorce - dzieki temu kolejnosc wywolan jest\n    zachowana (np. etykieta tekstowa zawsze pojawi sie NAD swoja tabela, nie wszystkie\n    etykiety na gorze a wszystkie tabele na dole). Tabele sa owiniete niewidocznym\n    znacznikiem (_DISPLAY_MARKER), zeby JS po stronie przegladarki mogl je pozniej\n    odroznic od zwyklego tekstu i wstawic jako HTML zamiast zwyklego tekstu.\n    \"\"\"\n    for a in args:\n        try:\n            if hasattr(a, \"_repr_html_\"):\n                html = a._repr_html_()\n                if html:\n                    print(_DISPLAY_MARKER + html + _DISPLAY_MARKER)\n                    continue\n            import pandas as _pd\n            if isinstance(a, _pd.Series):\n                print(_DISPLAY_MARKER + a.to_frame()._repr_html_() + _DISPLAY_MARKER)\n                continue\n        except Exception:\n            pass\n        print(a)\n\n# Rejestrujemy tez atrapy modulow IPython/IPython.display, zeby dzialalo\n# 'from IPython.display import display' - tak jak w prawdziwym Jupyterze/Colabie.\n# get_ipython/version_info sa potrzebne, bo matplotlib.pyplot.show() sam probuje\n# wykryc czy dziala w IPythonie - zwracajac None/atrape unikamy AttributeError.\n_ipython_display = types.ModuleType(\"IPython.display\")\n_ipython_display.display = display\n_ipython = types.ModuleType(\"IPython\")\n_ipython.display = _ipython_display\n_ipython.get_ipython = lambda: None\n_ipython.version_info = (8, 0, 0, \"\")\nsys.modules[\"IPython\"] = _ipython\nsys.modules[\"IPython.display\"] = _ipython_display\n");
  await pyodide.runPythonAsync("def sprawdz(nazwy_zmiennych, oczekiwana=None, tolerancja=1e-6, walidator=None, podpowiedz=\"\"):\n    \"\"\"\n    Sprawdza, czy w Twoim rozwiązaniu (uruchomionym w tym samym kernelu, w komórce\n    POWYŻEJ) istnieje zmienna o oczekiwanej nazwie i wartości.\n\n    nazwy_zmiennych: nazwa zmiennej (str) lub lista alternatywnych nazw do sprawdzenia\n    oczekiwana: oczekiwana wartość (dla liczb zmiennoprzecinkowych stosowana jest tolerancja)\n    walidator: opcjonalna funkcja(wartosc) -> bool, dla bardziej złożonych sprawdzeń\n    podpowiedz: tekst pomocniczy wyświetlany, gdy sprawdzenie się nie powiedzie\n    \"\"\"\n    if isinstance(nazwy_zmiennych, str):\n        nazwy_zmiennych = [nazwy_zmiennych]\n\n    ramka = globals()\n    znaleziona = None\n    for n in nazwy_zmiennych:\n        if n in ramka:\n            znaleziona = n\n            break\n\n    if znaleziona is None:\n        oczekiwane_nazwy = \" / \".join(f\"`{n}`\" for n in nazwy_zmiennych)\n        print(f\"❌ Nie znaleziono zmiennej {oczekiwane_nazwy}. Uruchomiłeś/aś komórkę z rozwiązaniem powyżej?\")\n        if podpowiedz:\n            print(f\"   💡 {podpowiedz}\")\n        return False\n\n    wartosc = ramka[znaleziona]\n\n    if walidator is not None:\n        try:\n            ok = bool(walidator(wartosc))\n        except Exception as e:\n            print(f\"❌ Błąd podczas sprawdzania `{znaleziona}`: {e}\")\n            return False\n    elif oczekiwana is not None:\n        try:\n            if isinstance(oczekiwana, float) or isinstance(wartosc, float):\n                ok = abs(float(wartosc) - float(oczekiwana)) < tolerancja\n            else:\n                ok = wartosc == oczekiwana\n        except (TypeError, ValueError):\n            ok = wartosc == oczekiwana\n    else:\n        ok = True\n\n    if ok:\n        print(f\"✅ {znaleziona} = {wartosc!r} — poprawnie!\")\n    else:\n        oczekiwana_str = f\" (oczekiwano w przybliżeniu: {oczekiwana!r})\" if oczekiwana is not None else \"\"\n        print(f\"❌ {znaleziona} = {wartosc!r} — to nie jest poprawny wynik{oczekiwana_str}.\")\n        if podpowiedz:\n            print(f\"   💡 {podpowiedz}\")\n    return ok\n\n\nprint(\"Funkcja sprawdz() gotowa do użycia.\")\n");
  setStatus('Przygotowywanie bazy SQLite…');
  // Wykonywacz komorek z zachowaniem Jupytera: jesli OSTATNIA instrukcja komorki jest golym
  // wyrazeniem (np. `df.head()`), jego wartosc jest pokazywana przez display() (DataFrame ->
  // tabela HTML). Cala logika dzieje sie PO STRONIE PYTHONA (analiza AST) - kod komorki
  // przychodzi jako string w zmiennej globalnej _kod_komorki (ustawianej z JS), a wynik
  // idzie zwyklym stdout - bez przenoszenia obiektow przez granice JS<->Python.
  await pyodide.runPythonAsync("import sys as _sys, time as _time, contextlib as _contextlib\n\n# 21.12 runda 5 (A5): pętla bez końca nie zamraża karty na zawsze — po _LIMIT_S sekundach kod ucznia dostaje TimeoutError.\n# sys.monitoring (Python 3.12): zdarzenie JUMP (każdy obrót pętli) tylko w kodzie z komórek („<…>”); kod bibliotek → DISABLE (bez kosztu).\n_LIMIT_S = 30\n_LIMIT_TEKST = \"kod działał dłużej niż %d s i został przerwany (pętla bez końca?)\"\n_limit_stan = {\"glebokosc\": 0, \"koniec\": 0.0, \"n\": 0}\n\ndef _limit_skok(code, *_a):\n    f = code.co_filename\n    if not f.startswith(\"<\") or f.startswith(\"<frozen\"):\n        return _sys.monitoring.DISABLE\n    _limit_stan[\"n\"] += 1\n    if not (_limit_stan[\"n\"] & 1023) and _time.monotonic() > _limit_stan[\"koniec\"]:\n        _limit_stan[\"koniec\"] = float(\"inf\")\n        raise TimeoutError(_LIMIT_TEKST % _LIMIT_S)\n\n@_contextlib.contextmanager\ndef _limit_czasu(sekundy=None):\n    M = getattr(_sys, \"monitoring\", None)\n    if M is None or _limit_stan[\"glebokosc\"]:\n        _limit_stan[\"glebokosc\"] += 1\n        try:\n            yield\n        finally:\n            _limit_stan[\"glebokosc\"] -= 1\n        return\n    _limit_stan.update(glebokosc=1, koniec=_time.monotonic() + (sekundy or _LIMIT_S), n=0)\n    try:\n        M.use_tool_id(4, \"limit-czasu\")\n    except ValueError:\n        pass\n    M.register_callback(4, M.events.JUMP, _limit_skok)\n    M.set_events(4, M.events.JUMP)\n    M.restart_events()\n    try:\n        yield\n    finally:\n        _limit_stan[\"glebokosc\"] = 0\n        M.set_events(4, 0)\n        M.register_callback(4, M.events.JUMP, None)\n        M.free_tool_id(4)\n");
  // 21.12 runda 6: komunikat limitu po angielsku w wersji EN
  if (_ENb()) await pyodide.runPythonAsync('_LIMIT_TEKST = "the code ran for more than %d s and was stopped (an endless loop?)"');
  await pyodide.runPythonAsync("import ast as _ast\n\ndef _uruchom_komorke_z_auto_display(kod_zrodlowy):\n    drzewo = _ast.parse(kod_zrodlowy)\n    ostatnie_wyrazenie = None\n    if drzewo.body and isinstance(drzewo.body[-1], _ast.Expr):\n        ostatnie_wyrazenie = _ast.Expression(drzewo.body[-1].value)\n        _ast.copy_location(ostatnie_wyrazenie, drzewo.body[-1])\n        _ast.fix_missing_locations(ostatnie_wyrazenie)\n        drzewo.body = drzewo.body[:-1]\n    with _limit_czasu():\n        exec(compile(drzewo, \"<komorka>\", \"exec\"), globals())\n    if ostatnie_wyrazenie is not None:\n        with _limit_czasu():\n            wynik = eval(compile(ostatnie_wyrazenie, \"<komorka>\", \"eval\"), globals())\n        if wynik is not None:\n            display(wynik)\n");
  setStatus('Pobieranie zbiorów danych…');
  // Tak samo jak 'polaczenie'/'games' dla SQL - dane Czesci VII (seaborn, zdalnie)
  // i Dzialu ML (sklearn) sa wczytywane RAZ, automatycznie, przy starcie strony, zeby
  // byly gotowe w KAZDEJ komorce bez szukania i klikania osobnej komorki setup.
  // Owiniete w try/except: to JEDYNY fragment startu zalezny od sieci - jego ewentualna
  // awaria (brak internetu, niedostepny serwer) nie moze zablokowac reszty strony.
  await pyodide.runPythonAsync("import matplotlib.pyplot as plt\n\ntry:\n    import seaborn as sns\n    sns.set_theme(style=\"whitegrid\")\n    penguins = sns.load_dataset(\"penguins\")\n    tips = sns.load_dataset(\"tips\")\n    diamonds = sns.load_dataset(\"diamonds\")\n    flights = sns.load_dataset(\"flights\")\n    flights[\"date\"] = pd.to_datetime(\n        flights[\"year\"].astype(str) + \" \" + flights[\"month\"].astype(str),\n        format=\"%Y %b\",\n    )\n    print(\"Dane Czesci VII (penguins/tips/diamonds/flights) zaladowane automatycznie.\")\nexcept Exception as _e:\n    print(\"Nie udalo sie pobrac danych Czesci VII (wymagane polaczenie z internetem):\", _e)\n");
  setStatus(_ENb() ? 'Ready — Python runs locally in this browser tab.' : 'Gotowe — Python działa lokalnie w tej karcie przeglądarki.', 'ready');
  return pyodide;
}


// Generyczny loader sterowany przez data/bazy/rejestr.js. Zastępuje pojedyncze
// funkcje zapewnij*() dla zwykłych baz CSV: dociąga plik .js (rejestrujący treść
// do window.BAZY_CSV), zapisuje pliki CSV do FS Pyodide i opcjonalnie odpala
// poPythonie. Idempotentny (cache promisów per id). Dodanie bazy = wpis w rejestrze.
const _bazaPromise = {};
function zapewnijBaze(pyodide, id) {
  if (_bazaPromise[id]) return _bazaPromise[id];
  const wpis = ((window.REJESTR_BAZ && window.REJESTR_BAZ.wpisy) || []).find((w) => w.id === id);
  if (!wpis) return Promise.resolve();
  _bazaPromise[id] = (async () => {
    setStatus(_ENb() ? 'Loading data: ' + ({ 'nasze-dane': 'our datasets', 'zbiory-offline': 'datasets' }[id] || id) + ' — one time…' : 'Ładowanie danych: ' + id + ' — jednorazowo…');
    await LOADER.wczytajPlik(wpis.plik);
    for (const csv of wpis.pliki_csv) {
      pyodide.FS.writeFile(csv, window.BAZY_CSV[csv]);
    }
    if (wpis.poPythonie) await pyodide.runPythonAsync(wpis.poPythonie);
    setStatus('Gotowe.');
  })().catch((err) => { _bazaPromise[id] = null; throw err; });
  return _bazaPromise[id];
}
// Dociąga wszystkie bazy z rejestru, których `trigger` pasuje do kodu komórki.
// (8.10) Tu też dociągany jest statsmodels — to wspólne miejsce wołane przez uruchomKomorke,
// sprawdzRozwiazanie, audyt/sprawdzanie w Pracowni i krok-po-kroku.
async function zapewnijBazyDlaKodu(pyodide, kod) {
  for (const wpis of ((window.REJESTR_BAZ && window.REJESTR_BAZ.wpisy) || [])) {
    if (wpis.trigger.test(kod)) await zapewnijBaze(pyodide, wpis.id);
  }
  if (komorkaWymagaStatsmodels(kod)) await zapewnijStatsmodels(pyodide);
}

let _sqlGotowePromise = null;
function zapewnijSQL(pyodide) {
  if (_sqlGotowePromise) return _sqlGotowePromise;
  _sqlGotowePromise = (async () => {
    await zapewnijBaze(pyodide, 'game-sales');
    await zapewnijBaze(pyodide, 'shop-receipts');
    const dodatkowa = ((window.REJESTR_BAZ && window.REJESTR_BAZ.wpisy) || []).some(w => w.id === 'supermarket');
    if (dodatkowa) await zapewnijBaze(pyodide, 'supermarket');
    setStatus(_ENb() ? 'Preparing the SQL database — one time…' : 'Przygotowywanie bazy SQL — jednorazowo…');
    await pyodide.runPythonAsync("import sqlite3\nimport pandas as pd\n\n# Baza SQLite dla calej Czesci VI (SQL) - tworzona RAZ, automatycznie, przy starcie\n# strony. Dzieki temu 'polaczenie' i tabele 'games'/'platforms' sa gotowe od razu\n# w KAZDEJ komorce tej Czesci, bez potrzeby szukania i klikania osobnej komorki setup.\ngames_df = pd.read_csv(\"game-sales.csv\")\npolaczenie = sqlite3.connect(\":memory:\", check_same_thread=False)\ngames_df.to_sql(\"games\", polaczenie, index=False, if_exists=\"replace\")\n\n# Tabela pomocnicza 'platforms' (uzywana od sekcji 16. JOIN) - recznie przygotowana,\n# celowo opisuje TYLKO CZTERY platformy, zeby pokazac roznice INNER JOIN vs LEFT JOIN.\nplatforms_df = pd.DataFrame({\n    \"Platform\": [\"Orbit 2\", \"Vega 2\", \"Vega 3\", \"Nexa\"],\n    \"Manufacturer\": [\"Orbit Labs\", \"Vega Systems\", \"Vega Systems\", \"Nexa Corp\"],\n    \"Release_Year\": [1991, 2000, 2006, 2005],\n});\nplatforms_df.to_sql(\"platforms\", polaczenie, index=False, if_exists=\"replace\")\n\n# run_sql(query) - jak w oryginalnym notatniku prowadzacego: raz definiujemy polaczenie,\n# a kazde kolejne zapytanie w calej Czesci VI woła juz TYLKO run_sql(zapytanie), bez\n# powtarzania 'polaczenie' w kazdej linii. Sam obiekt polaczenia zostaje 'pod spoda'.\nreceipts_df = pd.read_csv(\"shop-receipts.csv\")\nreceipts_df.to_sql(\"receipts\", polaczenie, index=False, if_exists=\"replace\")\n\ndef run_sql(query):\n    return pd.read_sql_query(query, polaczenie)\n");
    if (dodatkowa) await pyodide.runPythonAsync("supermarket_df = pd.read_csv(\"supermarket.csv\")\nsupermarket_df.to_sql(\"supermarket\", polaczenie, index=False, if_exists=\"replace\")");
    setStatus('Gotowe.');
  })().catch((err) => { _sqlGotowePromise = null; throw err; });
  return _sqlGotowePromise;
}

// Czy kod komorki dotyka warstwy SQL (baza games/platforms/run_sql)?
function komorkaWymagaSQL(kod) {
  return /run_sql|polaczenie|games_df|platforms_df|receipts_df/.test(kod);
}
// Czy kod używa zamrożonych zbiorów seaborn / California (obsługiwane przez rejestr)?

// Kontrola końcowa pkt 2 (12.12.2026): boxplot jak w nowym matplotlib. Pyodide ma matplotlib 3.5.2 (vert=, labels=);
// od 3.9 podpisy to tick_labels=, od 3.10 kierunek to orientation= (vert= w 3.11 przestarzały, labels= usunięty).
// Kod w hasłach pisze nowe nazwy, a tu przeglądarka tłumaczy je na stare — ten sam kod działa na stronie, w Colabie i u siebie.
const MPL_ZGODNOSC_PY = "try:\n    import inspect as _insp, functools as _ft\n    import matplotlib.pyplot as _plt_z\n    from matplotlib.axes import Axes as _Ax_z\n    if 'orientation' not in _insp.signature(_Ax_z.boxplot).parameters:\n        def _zg_boxplot(f):\n            @_ft.wraps(f)\n            def g(*a, orientation=None, tick_labels=None, **k):\n                if orientation is not None:\n                    if orientation not in ('vertical', 'horizontal'):\n                        raise ValueError(f\"'{orientation}' is not a valid value for orientation; supported values are 'vertical', 'horizontal'\")\n                    k['vert'] = orientation == 'vertical'\n                if tick_labels is not None: k['labels'] = tick_labels\n                return f(*a, **k)\n            return g\n        _Ax_z.boxplot = _zg_boxplot(_Ax_z.boxplot)\n        _plt_z.boxplot = _zg_boxplot(_plt_z.boxplot)\nexcept Exception:\n    pass\n";

// Kontrola M2 (08.12.2026): AdaBoostClassifier jak w nowym scikit-learn. Pyodide ma sklearn 1.4.2 (domyślnie "SAMME.R"
// + FutureWarning); od 1.6 domyślne jest "SAMME", a od 1.8 parametru algorithm w ogóle nie ma (TypeError). Kod w hasłach
// pisze więc AdaBoostClassifier BEZ algorithm, a tu ustawiamy domyślne "SAMME" — wynik ten sam na stronie, w Colabie i u siebie.
const SKLEARN_ZGODNOSC_PY = "\ntry:\n    from sklearn.ensemble import AdaBoostClassifier as _Ada\n    if (_Ada.__init__.__kwdefaults__ or {}).get(\"algorithm\") == \"SAMME.R\":\n        _Ada.__init__.__kwdefaults__[\"algorithm\"] = \"SAMME\"\n    del _Ada\nexcept Exception:\n    pass\n# C9 (20.12.2026): LogisticRegression i TSNE jak w nowym scikit-learn. Pyodide ma sklearn 1.4.2.\n# Od 1.10 LogisticRegression ma alpha (= 1 / C), rodzaj kary ustawia l1_ratio, solver=\"auto\", a penalty i multi_class zniknęły.\n# Od 1.5 TSNE liczy kroki z max_iter (dawne n_iter). Kod w hasłach pisze nowe nazwy, a tu przeglądarka tłumaczy je na stare.\n# Ten sam dopisek działa też w sklearn 1.5–1.9 (sprawdzone w venv).\n\ntry:\n    import inspect as _insp_z\n    import numpy as _np_z\n    import sklearn.linear_model as _lm_z\n    from sklearn.linear_model import _logistic as _lgm_z\n    _LR_z = _lgm_z.LogisticRegression\n    _par_z = {n: p.default for n, p in _insp_z.signature(_LR_z).parameters.items()}\n    if 'alpha' not in _par_z:\n\n        class LogisticRegression(_LR_z):\n            __doc__ = _LR_z.__doc__\n\n            def __init__(self, alpha=1.0, C=\"deprecated\", l1_ratio=0.0, dual=\"deprecated\", tol=1e-4, fit_intercept=True, intercept_scaling=\"deprecated\",\n                         class_weight=None, random_state=None, solver=\"auto\", max_iter=100, verbose=0, warm_start=False,\n                         penalty=\"deprecated\", multi_class=\"deprecated\", n_jobs=None):\n                self.alpha = alpha\n                self.C = C\n                self.l1_ratio = l1_ratio\n                self.dual = dual\n                self.tol = tol\n                self.fit_intercept = fit_intercept\n                self.intercept_scaling = intercept_scaling\n                self.class_weight = class_weight\n                self.random_state = random_state\n                self.solver = solver\n                self.max_iter = max_iter\n                self.verbose = verbose\n                self.warm_start = warm_start\n                self.penalty = penalty\n                self.multi_class = multi_class\n                self.n_jobs = n_jobs\n\n            def _stare(self):\n                # nowa składnia (alpha, l1_ratio, solver=\"auto\") → parametry tej wersji sklearn\n                C = self.C if self.C != \"deprecated\" else (_np_z.inf if self.alpha == 0 else 1.0 / self.alpha)\n                r = 0.0 if self.l1_ratio is None else float(self.l1_ratio)\n                if self.penalty != \"deprecated\":\n                    kara = self.penalty\n                elif C == _np_z.inf:\n                    kara = None\n                else:\n                    kara = \"l2\" if r == 0 else \"l1\" if r == 1 else \"elasticnet\"\n                solver = self.solver\n                if solver in (\"auto\", \"newton-cd\", \"newton-cd-gram\"):\n                    solver = \"lbfgs\" if kara in (\"l2\", None) else \"saga\"\n                s = {\"solver\": solver, \"dual\": False if self.dual == \"deprecated\" else self.dual,\n                     \"intercept_scaling\": 1 if self.intercept_scaling == \"deprecated\" else self.intercept_scaling}\n                if _par_z.get(\"penalty\") == \"deprecated\":   # sklearn 1.8–1.9: kara tylko przez l1_ratio i C\n                    s.update(C=C, l1_ratio=r)\n                    if self.penalty != \"deprecated\": s[\"penalty\"] = self.penalty\n                else:\n                    s.update(penalty=kara, C=1.0 if kara is None else C,\n                             l1_ratio=self.l1_ratio if kara == \"elasticnet\" else None)\n                if \"multi_class\" in _par_z:\n                    s[\"multi_class\"] = _par_z[\"multi_class\"] if self.multi_class == \"deprecated\" else self.multi_class\n                return s\n\n            def _jak_stary(self, metoda, *a, **k):\n                nowe = self.get_params(deep=False)\n                s = self._stare()\n                try:\n                    for n, v in s.items(): setattr(self, n, v)\n                    return getattr(super(), metoda)(*a, **k)\n                finally:\n                    for n in s: setattr(self, n, nowe[n])\n\n            def fit(self, X, y, sample_weight=None):\n                wynik = self._jak_stary(\"fit\", X, y, sample_weight=sample_weight)\n                self.solver_ = self._stare()[\"solver\"]\n                return wynik\n\n            def predict_proba(self, X):\n                return self._jak_stary(\"predict_proba\", X)\n\n        LogisticRegression.__module__ = _LR_z.__module__\n        _lm_z.LogisticRegression = LogisticRegression\n        _lgm_z.LogisticRegression = LogisticRegression\n        del LogisticRegression\nexcept Exception:\n    pass\ntry:\n    import inspect as _insp_z\n    import sklearn.manifold as _mf_z\n    from sklearn.manifold import _t_sne as _ts_z\n    _TS_z = _ts_z.TSNE\n    if 'max_iter' not in _insp_z.signature(_TS_z).parameters:\n\n        class TSNE(_TS_z):\n            __doc__ = _TS_z.__doc__\n\n            def __init__(self, n_components=2, *, perplexity=30.0, early_exaggeration=12.0, learning_rate=\"auto\", max_iter=None,\n                         n_iter_without_progress=300, min_grad_norm=1e-7, metric=\"euclidean\", metric_params=None, init=\"pca\",\n                         verbose=0, random_state=None, method=\"barnes_hut\", angle=0.5, n_jobs=None):\n                self.n_components = n_components\n                self.perplexity = perplexity\n                self.early_exaggeration = early_exaggeration\n                self.learning_rate = learning_rate\n                self.max_iter = max_iter\n                self.n_iter_without_progress = n_iter_without_progress\n                self.min_grad_norm = min_grad_norm\n                self.metric = metric\n                self.metric_params = metric_params\n                self.init = init\n                self.verbose = verbose\n                self.random_state = random_state\n                self.method = method\n                self.angle = angle\n                self.n_jobs = n_jobs\n\n            @property\n            def n_iter(self):   # sklearn 1.4 liczy kroki z n_iter; od 1.5 nazwa to max_iter (domyślnie 1000)\n                return 1000 if self.max_iter is None else self.max_iter\n\n        TSNE.__module__ = _TS_z.__module__\n        _mf_z.TSNE = TSNE\n        _ts_z.TSNE = TSNE\n        del TSNE\nexcept Exception:\n    pass\n";

// --- Wariant B dla ML: ODROCZONE ladowanie scikit-learn + danych ML ---
// scikit-learn (ciezki, zdalny pakiet Pyodide) oraz dane California Housing / Breast Cancer
// NIE laduja sie przy starcie. Dociagane sa DOPIERO przy pierwszym wejsciu w tresc ML
// (Czesc XII). Idempotentne (cache promisy). Ustawia globalne: california_frame, breast_frame.
let _mlGotowePromise = null;
function zapewnijML(pyodide) {
  if (_mlGotowePromise) return _mlGotowePromise;
  _mlGotowePromise = (async () => {
    setStatus(_ENb() ? 'Installing scikit-learn and ML data — one time…' : 'Instalowanie scikit-learn i danych ML — jednorazowo…');
    await pyodide.loadPackage("scikit-learn");
    await pyodide.runPythonAsync(SKLEARN_ZGODNOSC_PY);
    await zapewnijBaze(pyodide, 'zbiory-offline');
    await pyodide.runPythonAsync("\n\ntry:\n    from sklearn.datasets import fetch_california_housing, load_breast_cancer\n    california = fetch_california_housing(as_frame=True)\n    california_frame = california.frame.copy()\n    breast_cancer = load_breast_cancer(as_frame=True)\n    breast_frame = breast_cancer.frame.copy()\n    print(\"Dane Dzialu ML (California Housing/Breast Cancer) zaladowane automatycznie.\")\nexcept Exception as _e:\n    print(\"Nie udalo sie pobrac California Housing (wymagane polaczenie z internetem):\", _e)\n");
    setStatus('Gotowe.');
  })().catch((err) => { _mlGotowePromise = null; throw err; });
  return _mlGotowePromise;
}
// Czy kod komorki dotyka warstwy ML (sklearn / dane California-Breast)?
function komorkaWymagaML(kod) {
  return /california_frame|breast_frame/.test(kod);
}

// --- Lekki loader scikit-learn (dla ML w dziale Analiza na danych LOKALNYCH) ---
// Ładuje SAM pakiet scikit-learn, bez pobierania California/Breast (offline-safe).
let _sklearnGotowePromise = null;
function zapewnijSklearn(pyodide) {
  if (_sklearnGotowePromise) return _sklearnGotowePromise;
  _sklearnGotowePromise = (async () => {
    setStatus(_ENb() ? 'Installing scikit-learn — one time…' : 'Instalowanie scikit-learn — jednorazowo…');
    await pyodide.loadPackage("scikit-learn");
    await pyodide.runPythonAsync(SKLEARN_ZGODNOSC_PY);
    setStatus('Gotowe.');
  })().catch((err) => { _sklearnGotowePromise = null; throw err; });
  return _sklearnGotowePromise;
}
// Czy kod używa scikit-learn (bez zdalnych danych ML)?
function komorkaWymagaSklearn(kod) {
  return /sklearn|LinearRegression|LogisticRegression|KMeans|StandardScaler|train_test_split|make_pipeline|confusion_matrix/.test(kod);
}
// statsmodels (OLS z tabelą summary(), przedziały ufności, p-value) — pakiet Pyodide
// (0.26.4 ma go w zestawie; loadPackage dociąga też patsy). Ładowany DOPIERO, gdy kod go importuje.
let _statsmodelsGotowePromise = null;
function zapewnijStatsmodels(pyodide) {
  if (_statsmodelsGotowePromise) return _statsmodelsGotowePromise;
  _statsmodelsGotowePromise = (async () => {
    setStatus('Instalowanie statsmodels — jednorazowo…');
    await pyodide.loadPackage("statsmodels");
    setStatus('Gotowe.');
  })().catch((err) => { _statsmodelsGotowePromise = null; throw err; });
  return _statsmodelsGotowePromise;
}
// Czy kod używa statsmodels (import statsmodels / statsmodels.api / statsmodels.formula.api)?
function komorkaWymagaStatsmodels(kod) {
  return /\bstatsmodels\b/.test(kod);
}
// openpyxl (pliki .xlsx: read_excel, to_excel, ExcelWriter) — nie ma go w Pyodide, micropip pobiera z PyPI. Tylko, gdy kod go używa.
let _openpyxlGotowePromise = null;
function zapewnijOpenpyxl(pyodide) {
  if (_openpyxlGotowePromise) return _openpyxlGotowePromise;
  _openpyxlGotowePromise = (async () => {
    setStatus(_ENb() ? 'Installing openpyxl (Excel files) — one time…' : 'Instalowanie openpyxl (pliki Excela) — jednorazowo…');
    await pyodide.runPythonAsync("import micropip\nawait micropip.install('openpyxl')");
    setStatus('Gotowe.');
  })().catch((err) => { _openpyxlGotowePromise = null; throw err; });
  return _openpyxlGotowePromise;
}
function komorkaWymagaOpenpyxl(kod) {
  return /read_excel|to_excel|ExcelWriter|ExcelFile|openpyxl/.test(kod);
}
// SQLAlchemy (ORM) - dociagane DOPIERO gdy kod komorki go uzywa.
let _sqlalchemyGotowePromise = null;
function zapewnijSQLAlchemy(pyodide) {
  if (_sqlalchemyGotowePromise) return _sqlalchemyGotowePromise;
  _sqlalchemyGotowePromise = (async () => {
    setStatus('Instalowanie SQLAlchemy — jednorazowo…');
    try {
      await pyodide.loadPackage("sqlalchemy");
    } catch (e) {
      await pyodide.runPythonAsync("import micropip\nawait micropip.install('sqlalchemy')");
    }
    setStatus('Gotowe.');
  })().catch((err) => { _sqlalchemyGotowePromise = null; throw err; });
  return _sqlalchemyGotowePromise;
}
// Czy kod uzywa SQLAlchemy (ORM)?
function komorkaWymagaSQLAlchemy(kod) {
  return /sqlalchemy|create_engine|declarative_base|sessionmaker/.test(kod);
}

// WSPÓLNE dla WSZYSTKICH narzędzi Laboratorium (Piaskownica, Parametry i atrybuty, Warsztat ML, Żywe wzory,
// Matematyka, panele „Co jeśli…”): przed uruchomieniem kodu doładuj to, czego Pyodide NIE ma od startu.
// Od startu są: numpy, pandas, matplotlib, scipy, seaborn (initPyodide). Na żądanie: scikit-learn (też joblib),
// statsmodels, SQLAlchemy + gotowe zbiory z rejestru baz (tips.csv, titanic.csv…). Każde zapewnij*() jest idempotentne.
async function zapewnijPakietyDlaKodu(pyodide, kod, opcje) {
  kod = String(kod || '');
  if (!opcje || opcje.bazy !== false) {
    try { await zapewnijBazyDlaKodu(pyodide, kod); } catch (e) { console.warn('zapewnijPakietyDlaKodu: baza', e); }
  }
  if (komorkaWymagaSklearn(kod) || /\bjoblib\b/.test(kod)) await zapewnijSklearn(pyodide);
  if (komorkaWymagaStatsmodels(kod)) await zapewnijStatsmodels(pyodide);
  if (komorkaWymagaSQLAlchemy(kod)) await zapewnijSQLAlchemy(pyodide);
  if (komorkaWymagaOpenpyxl(kod)) await zapewnijOpenpyxl(pyodide);
}
window.zapewnijPakietyDlaKodu = zapewnijPakietyDlaKodu;

// 20.12 (paczka D): Python startuje dopiero, gdy coś go potrzebuje (pierwsze ▶, panel „Co jeśli…”, Laboratorium…),
// a nie przy każdym wejściu na stronę. pyodideReadyPromise zostaje „obietnicą” dla reszty kodu (await / .then działają
// jak dawniej), ale ładowanie rusza przy pierwszym await. Po błędzie (brak sieci) następne ▶ próbuje jeszcze raz.
let _pyStart = null;
function startPythona() {
  if (!_pyStart) {
    _pyStart = initPyodide().catch(err => {
      setStatus('Błąd ładowania Pyodide: ' + err.message, 'error');
      console.error(err);
      _pyStart = null;
    });
  }
  return _pyStart;
}
const pyodideReadyPromise = {
  then: (ok, zle) => startPythona().then(ok, zle),
  catch: (zle) => startPythona().catch(zle),
  finally: (f) => startPythona().finally(f),
};
window.pyodideReadyPromise = pyodideReadyPromise;
window.startPythona = startPythona;
window.pythonUruchomiony = () => !!_pyStart;

// Widget "tabela-podgladowa" (na razie tylko podglad-tabeli-games w Czesci VI) -
// NIE jest komorka kodu z przyciskiem Uruchom. Wypelnia sie SAM, automatycznie, gdy
// tylko Pyodide skonczy sie ladowac. Jedyna interakcja usera to zwijanie/rozwijanie
// (reczne) i zmiana liczby wierszy w polu head().
async function odswiezWidgetPodgladu(cellId) {
  const pyodide = await pyodideReadyPromise;
  if (!pyodide) return;
  const trescEl = document.getElementById('podglad-tresc-' + cellId);
  const inputEl = document.getElementById('podglad-head-' + cellId);
  if (!trescEl || !inputEl) return;
  const szukajEl = document.getElementById('podglad-szukaj-' + cellId);
  const licznikEl = document.getElementById('podglad-licznik-' + cellId);
  let n = parseInt(inputEl.value, 10);
  if (!Number.isFinite(n) || n < 1) n = 1;
  if (n > 16598) n = 16598;
  inputEl.value = n;
  const q = szukajEl ? szukajEl.value : '';
  try {
    await zapewnijSQL(pyodide);
    // q NIE jest wklejane do kodu (brak wstrzykniecia) - przekazujemy przez globalna.
    pyodide.globals.set('_pg_n', n);
    pyodide.globals.set('_pg_q', q);
    await pyodide.runPythonAsync(
      "_q = (_pg_q or '').strip().lower()\n" +
      "if _q:\n" +
      "    _cols = [c for c in ['Name','Platform','Genre','Publisher'] if c in games_df.columns]\n" +
      "    _mask = None\n" +
      "    for _c in _cols:\n" +
      "        _m = games_df[_c].astype(str).str.lower().str.contains(_q, regex=False, na=False)\n" +
      "        _mask = _m if _mask is None else (_mask | _m)\n" +
      "    _f = games_df[_mask] if _mask is not None else games_df.iloc[0:0]\n" +
      "else:\n" +
      "    _f = games_df\n" +
      "_pg_total = int(len(_f))\n" +
      "_pg_html = _f.head(_pg_n)._repr_html_()\n"
    );
    const html = pyodide.globals.get('_pg_html');
    const total = Number(pyodide.globals.get('_pg_total'));
    trescEl.innerHTML = (typeof html === 'string') ? html : html.toString();
    if (licznikEl) {
      const pokazano = Math.min(n, total);
      licznikEl.textContent = (q && q.trim())
        ? ('znaleziono ' + total + ' — pokazano ' + pokazano)
        : ('wszystkich wierszy: ' + total + ' — pokazano ' + pokazano);
    }
  } catch (err) {
    trescEl.textContent = formatujBladPython(err);
  }
}

document.addEventListener('input', (e) => {
  const inputEl = e.target.closest('.podglad-head-input[data-cell]');
  if (!inputEl) return;
  odswiezWidgetPodgladu(inputEl.dataset.cell);
});

// Wyszukiwarka pod tabela games - filtruje po Name/Platform/Genre/Publisher.
document.addEventListener('input', (e) => {
  const szukajEl = e.target.closest('.podglad-szukaj[data-cell]');
  if (!szukajEl) return;
  odswiezWidgetPodgladu(szukajEl.dataset.cell);
});

// Przyciski presetow liczby wierszy (1 / 10 / 50) - "kontrolka rozwijania".
document.addEventListener('click', (e) => {
  const preset = e.target.closest('.podglad-preset[data-cell]');
  if (!preset) return;
  const inputEl = document.getElementById('podglad-head-' + preset.dataset.cell);
  if (inputEl) inputEl.value = preset.dataset.n;
  odswiezWidgetPodgladu(preset.dataset.cell);
});

document.addEventListener('click', (e) => {
  const toggle = e.target.closest('.podglad-toggle[data-target]');
  if (!toggle) return;
  const tresc = document.getElementById(toggle.dataset.target);
  if (!tresc) return;
  const zwiniete = tresc.style.display === 'none';
  tresc.style.display = zwiniete ? '' : 'none';
  const naglowek = toggle.closest('.podglad-naglowek');
  if (naglowek) {
    const inputLabel = naglowek.querySelector('.podglad-head-label');
    if (inputLabel) inputLabel.style.display = zwiniete ? '' : 'none';
  }
  toggle.textContent = zwiniete ? '▼' : '▶';
});

// Wariant B: widgety tabela-podgladowa NIE wypelniaja sie juz przy starcie - to
// wymusiloby dociagniecie game-sales od razu, mimo ze uzytkownik moze nigdy nie
// wejsc w SQL. Zamiast tego wypelniaja sie LENIWIE, gdy uzytkownik przewinie do nich
// (wejdzie w tresc SQL) - dopiero wtedy odswiezWidgetPodgladu wola zapewnijSQL i
// dociaga dane. Nadal bez zadnego klikania. Obserwator odpala sie raz na widget.
function podepnijLeniweWidgety() {
  if (typeof CELLS === 'undefined') return;
  const widgety = CELLS.filter(c => c.type === 'tabela-podgladowa');
  if (!widgety.length) return;
  if (!('IntersectionObserver' in window)) {
    // Fallback (brak obserwatora): wypelnij od razu - stare zachowanie.
    widgety.forEach(c => odswiezWidgetPodgladu(c.id));
    return;
  }
  const obs = new IntersectionObserver((wpisy, o) => {
    wpisy.forEach(w => {
      if (!w.isIntersecting) return;
      if (w.target.dataset.podgladCell) odswiezWidgetPodgladu(w.target.dataset.podgladCell);
      o.unobserve(w.target);
    });
  }, { rootMargin: '250px' });
  widgety.forEach(c => {
    const el = document.getElementById('podglad-tresc-' + c.id);
    if (el && !el.dataset.podgladCell) { el.dataset.podgladCell = c.id; obs.observe(el); }
  });
}
// 20.12 (paczka D): podpinane po wyrenderowaniu zakładki (app.js), NIE po starcie Pythona — Python rusza dopiero,
// gdy widget wjedzie na ekran. Element już obserwowany (data-podglad-cell) jest pomijany.
window.podepnijLeniweWidgety = podepnijLeniweWidgety;

async function uruchomKomorke(cellId, outId) {
  const _L = (pl, en) => _ENb() ? en : pl;
  const pyodide = await pyodideReadyPromise;
  const outEl = document.getElementById(outId);
  // Python się nie wczytał (brak sieci / CDN) albo nie doszły pakiety — czytelny komunikat zamiast ciszy;
  // klasa py-brak mówi paskowi „✓ Uruchomiono” (model-prosty.js), że nic nie zostało policzone
  const brakPythona = (e) => {
    if (e) console.error(e);
    if (!outEl) return;
    outEl.className = 'output show has-error py-brak';
    outEl.textContent = _L('Python się nie wczytał — odśwież stronę / sprawdź internet.', 'Python did not load — refresh the page / check your internet connection.');
  };
  if (!pyodide) return brakPythona();
  const kod = editors[cellId].getValue();
  try {
    if (komorkaWymagaSQL(kod)) { await zapewnijSQL(pyodide); }
    await zapewnijBazyDlaKodu(pyodide, kod); // rejestr: game-sales, titanic, shop-receipts, zbiory-offline
    if (komorkaWymagaML(kod)) { await zapewnijML(pyodide); }
    if (komorkaWymagaSklearn(kod)) { await zapewnijSklearn(pyodide); }
    if (komorkaWymagaSQLAlchemy(kod)) { await zapewnijSQLAlchemy(pyodide); }
    if (komorkaWymagaOpenpyxl(kod)) { await zapewnijOpenpyxl(pyodide); }
    if (komorkaWymagaStatsmodels(kod)) { await zapewnijStatsmodels(pyodide); } // też w zapewnijBazyDlaKodu (idempotentne)
  } catch (e) { return brakPythona(e); }
  outEl.className = 'output show';
  outEl.textContent = _L('Wykonywanie…', 'Running…');
  let stdoutBuf = [];
  pyodide.setStdout({ batched: (s) => stdoutBuf.push(s) });
  pyodide.setStderr({ batched: (s) => stdoutBuf.push(s) });
  try {
    // Jak w Jupyterze: wartosc ostatniego golego wyrazenia komorki jest pokazywana
    // automatycznie. Kod komorki przekazujemy jako STRING do funkcji Pythona
    // _uruchom_komorke_z_auto_display (zdefiniowanej w initPyodide), ktora sama
    // analizuje AST i wywoluje display() - zero przenoszenia obiektow JS<->Python.
    pyodide.globals.set('_kod_komorki', kod);
    // 21.12 runda 6: przez czas liczenia pasek nie mówi „Gotowe”
    const _bylStatus = [document.getElementById('status-text') && document.getElementById('status-text').textContent, document.getElementById('status-bar') && document.getElementById('status-bar').className];
    setStatus(_L('Liczę… (kod działa; pętla bez końca zatrzyma się po 30 s)', 'Running… (an endless loop stops after 30 s)'), 'loading');
    try { await pyodide.runPythonAsync('_uruchom_komorke_z_auto_display(_kod_komorki)'); }
    finally { if (_bylStatus[0] != null) setStatus(_bylStatus[0], _bylStatus[1]); }
    const obrazek64 = await pyodide.runPythonAsync('_render_ostatniej_figury()');
    const komorkaCELLS = (typeof CELLS !== 'undefined') ? CELLS.find(c => c.id === cellId) : null;
    let html = renderujStrumienWyjscia(stdoutBuf.join('\n'), komorkaCELLS && komorkaCELLS.opisPorcje);
    if (obrazek64) html += '<img src="data:image/png;base64,' + obrazek64 + '">';
    outEl.innerHTML = html || '<i>(brak wyjścia)</i>';
    outEl.classList.remove('has-error');
    // Bramkowanie sekwencyjne: komorka wykonala sie bez bledu -> zapamietaj to i ODBLOKUJ
    // nastepna komorke kodu tej sekcji (ta, ktora ma data-poprzednik === cellId).
    (window.uruchomioneKomorki = window.uruchomioneKomorki || new Set()).add(cellId);
    document.querySelectorAll('.run-btn[data-poprzednik="' + cellId + '"]').forEach((b) => {
      b.disabled = false;
      const hint = b.parentElement && b.parentElement.querySelector('.run-locked-hint');
      if (hint) hint.remove();
    });
  } catch (err) {
    // 21.12 runda 6: wydruk sprzed błędu zostaje nad komunikatem (pierwsze print(i) pętli pomagają zrozumieć, co się stało)
    const przed = stdoutBuf.join('\n').replace(/\s+$/, '');
    const bladTxt = formatujBladPython(err, await kontekstBledu(pyodide, err, kod));
    if (przed) {
      outEl.innerHTML = '<div class="wyj-przed-bledem">' + renderujStrumienWyjscia(przed) + '</div>';
      const d = document.createElement('div'); d.className = 'wyj-blad'; d.textContent = bladTxt; outEl.appendChild(d);
    } else outEl.textContent = bladTxt;
    outEl.classList.add('has-error');
    // 20.12 (paczka D): rysunek zaczęty w komórce z błędem nie może wyskoczyć pod NASTĘPNĄ komórką
    try { await pyodide.runPythonAsync('import matplotlib.pyplot as _plt\n_plt.close("all")'); } catch (_) { }
    if (window.NaukaLog) NaukaLog.zapiszBlad(cellId, String((err && err.message) || err));
  }
}

// display() owija wygenerowane tabele HTML niewidocznym znacznikiem (_DISPLAY_MARKER
// po stronie Pythona) i wypisuje je przez zwykly print() - do TEGO SAMEGO strumienia
// co reszta tekstu. Dzieki temu kolejnosc wywolan jest zachowana (etykieta zawsze NAD
// swoja tabela, a nie wszystkie etykiety na gorze i wszystkie tabele na dole). Tutaj
// dzielimy ten strumien z powrotem na fragmenty: tekst (escapowany) i HTML (surowy).
//
// TESTOWO (na razie tylko comp-code-72): jesli komorka ma zdefiniowane opisPorcje
// (tablica opisow, jeden na spodziewana tabele), KAZDA wykryta tabela w wyniku dostaje
// WLASNY, niezalezny mala strzalke (▶) przyklejona (sticky) do jej lewej krawedzi.
// Klikniecie rozwija w lewo panel 300px z opisem calego kodu (co robi zapytanie,
// print, display). To NIE wymaga zadnej dodatkowej funkcji w widocznym kodzie Pythona -
// dzieje sie wylacznie tutaj, w JS, przy renderowaniu gotowego wyniku.
const ZNACZNIK_DISPLAY = '\ue9f7';
function renderujStrumienWyjscia(surowyTekst, opisPorcje) {
  const czesci = surowyTekst.split(ZNACZNIK_DISPLAY);
  let html = '';
  let indeksOpisu = 0;
  for (let i = 0; i < czesci.length; i++) {
    if (i % 2 === 1) {
      let fragmentHtml = czesci[i]; // fragment HTML z display() - juz bezpieczny (pandas escapuje wartosci)
      if (opisPorcje && opisPorcje.length && fragmentHtml.includes('<table')) {
        const opis = opisPorcje[indeksOpisu] || opisPorcje[opisPorcje.length - 1];
        indeksOpisu++;
        fragmentHtml = '<div class="tabela-z-opisem">'
          + '<details class="opis-details"><summary title="Pokaż opis kodu">▶</summary>'
          + '<div class="opis-tresc">' + opis + '</div></details>'
          + '<div class="tabela-wrap">' + fragmentHtml + '</div>'
          + '</div>';
      }
      html += fragmentHtml;
    } else {
      let tekst = czesci[i];
      if (i > 0 && tekst.startsWith('\n')) tekst = tekst.slice(1); // usun sztuczny \n po print() ze znacznikiem
      if (tekst) html += escapeHtml(tekst);
    }
  }
  return html;
}

// Wiele przykladow/cwiczen w tej samej Czesci/Module dzieli wspolna komorke
// przygotowujaca dane (np. import pandas, wczytanie CSV, polaczenie z baza) -
// jesli ta komorka nie zostala jeszcze uruchomiona w biezacej sesji, kolejne
// przyklady koncza sie roznymi bledami (NameError, "no such column" itd.).
//
// OGOLNY, ROZSZERZALNY slownik wzorcow bledow -> polskie wyjasnienie. Dopisanie
// nowego typu bledu to jeden nowy wpis w tej liscie, nie osobna funkcja za kazdym razem.
//
// 12.12 (pkt 11b): podpowiedzi z numerem linijki (k.linia — ostatnia ramka "<komorka>", czyli linijka
// w kodzie z edytora). Python 3.12 sam dopisuje „Did you mean: 'x'?” przy NameError / AttributeError
// — wtedy zamiast ogólnej rady: literówka. KeyError: najbliższa nazwa kolumny / klucza (k.klucz,
// liczone difflibem w _podpowiedz_klucz). Reguła z `zLinia` sama wstawia numer; pozostałym
// formatujBladPython dokleja „Linijka N.” z przodu (poza SyntaxError / IndentationError — tam bez numeru).
const _ENb = () => !!(window.JEZYK && window.JEZYK.en);   // 20.12: podpowiedzi po angielsku w wersji EN (pole `en` reguły)
const linijkaTxt = (k) => (k && k.linia ? (_ENb() ? ' (line ' : ' (linijka ') + k.linia + ')' : '');
const WZORCE_BLEDOW = [
  {
    wzorzec: /NameError: name '(\w+)' is not defined\. Did you mean: '(\w+)'\?/, zLinia: true,
    wyjasnienie: (m, k) => 'Literówka? Miało być `' + m[2] + '` zamiast `' + m[1] + '`' + linijkaTxt(k) + '.',
    en: (m, k) => 'Typo? It should be `' + m[2] + '` instead of `' + m[1] + '`' + linijkaTxt(k) + '.',
  },
  {
    wzorzec: /NameError: name '(\w+)' is not defined\. Did you forget to import '(\w+)'\??/, zLinia: true,
    wyjasnienie: (m, k) => 'Brakuje importu: dopisz na górze `import ' + m[2] + '`' + linijkaTxt(k) + '.',
    en: (m, k) => 'Missing import: add `import ' + m[2] + '` at the top' + linijkaTxt(k) + '.',
  },
  {
    wzorzec: /AttributeError: (?:'\w+' object|module '[\w.]+'|type object '\w+') has no attribute '(\w+)'\. Did you mean: '(\w+)'\?/, zLinia: true,
    wyjasnienie: (m, k) => 'Literówka? Miało być `' + m[2] + '` zamiast `' + m[1] + '`' + linijkaTxt(k) + '.',
    en: (m, k) => 'Typo? It should be `' + m[2] + '` instead of `' + m[1] + '`' + linijkaTxt(k) + '.',
  },
  {
    wzorzec: /KeyError: (?:'(?:Column not found: )?([^'\n]*)'|"\[(.*?)\] not in index")\s*$/m, zLinia: true,
    tylkoGdy: (k) => k && k.klucz && k.klucz.n,
    wyjasnienie: (m, k) => {
      const b = k.klucz.szukany, n = k.klucz.n;
      const dlaczego = { poczatek: 'pełna nazwa jest dłuższa', spacje: 'różnica tylko w spacjach (podwójna spacja albo spacja na początku / końcu)', litery: 'różnica tylko w wielkości liter', 'spacje i litery': 'różnica w spacjach i wielkości liter' }[k.klucz.r] || 'prawdopodobnie literówka';
      return 'Nie ma kolumny / klucza `' + b + '`' + linijkaTxt(k) + '. Najbliższa nazwa: `' + n + '` — ' + dlaczego + '.';
    },
    en: (m, k) => {
      const b = k.klucz.szukany, n = k.klucz.n;
      const dlaczego = { poczatek: 'the full name is longer', spacje: 'the only difference is spaces (a double space, or a space at the start / end)', litery: 'the only difference is upper / lower case', 'spacje i litery': 'the difference is spaces and upper / lower case' }[k.klucz.r] || 'probably a typo';
      return 'There is no column / key `' + b + '`' + linijkaTxt(k) + '. Closest name: `' + n + '` — ' + dlaczego + '.';
    },
  },
  {
    // 21.12 runda 5 (A5): limit czasu z _limit_czasu (pętla bez końca)
    wzorzec: /TimeoutError: (?:kod działał dłużej niż|the code ran for more than) (\d+) s/,
    wyjasnienie: (m) => 'Kod liczył ponad ' + m[1] + ' s, więc go przerwałem — to prawie zawsze pętla bez końca: warunek w `while` nigdy nie staje się fałszywy (np. brak `i += 1`). Jeśli naprawdę liczysz coś dużego — zmniejsz dane albo uruchom kod w Colab.',
    en: (m) => 'The code ran for more than ' + m[1] + ' s, so it was stopped — this is almost always an endless loop: the `while` condition never becomes false (e.g. a missing `i += 1`). If you really compute something big — use less data or run the code in Colab.',
  },
  {
    // 21.12 (Marcin): ▶ w zadaniu Pracowni — jedna komórka, więc nie „wcześniejsza komórka”, tylko luka ___ albo literówka
    wzorzec: /NameError: name '(\w+)' is not defined/, tylkoGdy: () => wZadaniuPracowni(),
    wyjasnienie: (m) => /^_+$/.test(m[1]) ? 'W kodzie zostały luki ___ — wpisz w nie brakujące fragmenty.' : 'Nie ma zmiennej `' + m[1] + '`. Sprawdź pisownię (wielkie i małe litery) i czy zmienna jest utworzona wyżej w tym kodzie, przed użyciem.',
    en: (m) => /^_+$/.test(m[1]) ? 'There are still ___ gaps in the code — fill in the missing parts.' : 'There is no variable `' + m[1] + '`. Check the spelling (upper/lower case) and whether it is created earlier in this code, before it is used.',
  },
  {
    wzorzec: /NameError: name '(\w+)' is not defined/,
    // 21.12 runda 3 (kurs ML): zmienna z innego rozdziału — szukamy na stronie kodu, który ją tworzy, i podajemy jego komórkę
    wyjasnienie: (m) => { const z = zrodloZmiennej(m[1]); return !z ? 'Nie ma zmiennej `' + m[1] + '`. Sprawdź pisownię (wielkie i małe litery). Jeśli jest dobra, zmienną tworzy wcześniejsza komórka (wczytanie danych, import, połączenie z bazą) — uruchom najpierw ją.' : 'Zmienna `' + m[1] + '` pochodzi z wcześniejszej komórki: tworzy ją linijka `' + z.linia + '`' + (z.tytul ? ' w „' + z.tytul + '”' : '') + '. Uruchom najpierw tamtą komórkę (▶), a potem tę.'; },
    en: (m) => { const z = zrodloZmiennej(m[1]); return !z ? 'There is no variable `' + m[1] + '`. Check the spelling (upper/lower case). If it is right, an earlier cell creates the variable (loading data, import, database connection) — run that cell first.' : 'The variable `' + m[1] + '` comes from an earlier cell: it is created by the line `' + z.linia + '`' + (z.tytul ? ' in “' + z.tytul + '”' : '') + '. Run that cell first (▶), then this one.'; },
  },
  {
    // input() — strona nie ma okienka do wpisywania
    wzorzec: /OSError: \[Errno 29\] I\/O error|EOFError: EOF when reading a line/,
    wyjasnienie: () => '`input()` nie działa na stronie — nie ma gdzie wpisać odpowiedzi. Wpisz wartość wprost w kodzie, np. `wiek = "30"` zamiast `wiek = input()`.',
    en: () => '`input()` does not work on this page — there is nowhere to type the answer. Put the value directly in the code, e.g. `age = "30"` instead of `age = input()`.',
  },
  {
    wzorzec: /ModuleNotFoundError: No module named '([\w.]+)'/,
    wyjasnienie: (m) => 'Moduł `' + m[1] + '` nie jest dostępny w tym środowisku (Pyodide - Python działający w przeglądarce). To nie jest coś, co naprawisz edytując swój kod - zgłoś to, jeśli sądzisz, że ten moduł powinien być dostępny.',
    en: (m) => 'The module `' + m[1] + '` is not available in this environment (Pyodide — Python running in the browser). You cannot fix this by editing your code — report it if you think this module should be available.',
  },
  {
    wzorzec: /sqlite3\.OperationalError: no such column: (\w+)/,
    wyjasnienie: (m) => 'Kolumna `' + m[1] + '` nie istnieje w aktualnie aktywnej tabeli. Najczęstsza przyczyna: komórki w tej sekcji zostały uruchomione w innej kolejności niż na stronie, więc aktywna tabela pochodzi z innego zapytania/sekcji. Uruchom komórkę przygotowującą dane na początku tej sekcji, a dopiero potem tę.',
    en: (m) => 'The column `' + m[1] + '` does not exist in the active table. Most common cause: the cells of this section were run in a different order than on the page, so the active table comes from another query or section. Run the data-preparing cell at the start of this section first, then this one.',
  },
  {
    wzorzec: /sqlite3\.OperationalError: no such table: (\w+)/,
    wyjasnienie: (m) => 'Tabela `' + m[1] + '` nie istnieje w aktualnym połączeniu z bazą danych. Najczęstsza przyczyna: nie uruchomiono (albo uruchomiono w złej kolejności) komórki, która tę tabelę tworzy. Uruchom komórkę przygotowującą dane na początku tej sekcji.',
    en: (m) => 'The table `' + m[1] + '` does not exist in the current database connection. Most common cause: the cell that creates this table was not run (or was run in the wrong order). Run the data-preparing cell at the start of this section.',
  },
  // 21.12 runda 5: błędy SQL z pd.read_sql_query (DatabaseError) i z zadań Pracowni — bez „sqlite3.” na początku
  {
    wzorzec: /ambiguous column name: ([\w.]+)/, bezLinii: true,
    wyjasnienie: (m) => 'Kolumna `' + m[1] + '` jest w obu łączonych tabelach — dopisz przed nią alias tabeli, np. `k.' + m[1] + '` albo `z.' + m[1] + '`.',
    en: (m) => 'The column `' + m[1] + '` exists in both joined tables — put the table alias in front of it, e.g. `k.' + m[1] + '` or `z.' + m[1] + '`.',
  },
  {
    wzorzec: /no such column: ([\w.]+)/, bezLinii: true,
    wyjasnienie: (m) => 'W zapytaniu SQL nie ma kolumny `' + m[1] + '`. Sprawdź jej nazwę w tabeli (CREATE TABLE / df.columns) i alias: `k.imie` działa tylko, gdy w FROM / JOIN jest `klienci k`.',
    en: (m) => 'There is no column `' + m[1] + '` in the SQL query. Check its name in the table (CREATE TABLE / df.columns) and the alias: `k.imie` works only when FROM / JOIN has `klienci k`.',
  },
  {
    wzorzec: /no such table: ([\w.]+)/, bezLinii: true,
    wyjasnienie: (m) => 'W bazie nie ma tabeli `' + m[1] + '`. Sprawdź nazwę (jak w CREATE TABLE albo w to_sql("…")) i czy tabelę tworzy kod nad zapytaniem.',
    en: (m) => 'There is no table `' + m[1] + '` in the database. Check the name (as in CREATE TABLE or to_sql("…")) and whether the code above the query creates the table.',
  },
  {
    wzorzec: /misuse of (?:aggregate|window) function (\w+)/, bezLinii: true,
    wyjasnienie: (m) => '`' + m[1] + '()` liczy coś dla grupy, więc nie może stać w WHERE (WHERE działa przed grupowaniem). Warunek na wyniku grupy daj w HAVING albo policz go w podzapytaniu.',
    en: (m) => '`' + m[1] + '()` computes something for a group, so it cannot be in WHERE (WHERE runs before grouping). Put a condition on the group result in HAVING or compute it in a subquery.',
  },
  {
    wzorzec: /near "([^"]*)": syntax error/, bezLinii: true,
    wyjasnienie: (m) => 'Błąd składni SQL przy `' + m[1] + '`. Sprawdź: przecinki między kolumnami (bez przecinka po ostatniej), kolejność SELECT … FROM … JOIN … WHERE … GROUP BY … HAVING … ORDER BY oraz luki ___.',
    en: (m) => 'SQL syntax error near `' + m[1] + '`. Check: commas between columns (none after the last one), the order SELECT … FROM … JOIN … WHERE … GROUP BY … HAVING … ORDER BY, and any ___ gaps.',
  },
  {
    wzorzec: /incomplete input/, bezLinii: true,
    wyjasnienie: () => 'Zapytanie SQL urywa się w połowie — brakuje końca (nawias, warunek po WHERE / ON albo kolumna po ORDER BY).',
    en: () => 'The SQL query stops halfway — its end is missing (a bracket, a condition after WHERE / ON or a column after ORDER BY).',
  },
  {
    wzorzec: /KeyError: '?(?:Column not found: )?([^'\n]+?)'?\s*$/m,
    wyjasnienie: (m) => 'Nie znaleziono klucza/kolumny `' + m[1] + '`. Sprawdź dokładną pisownię (wielkość liter też się liczy) i czy ta kolumna/klucz na pewno istnieje na tym etapie kodu.',
    en: (m) => 'Key / column `' + m[1] + '` not found. Check the exact spelling (case matters too) and whether this column / key really exists at this point of the code.',
  },
  {
    wzorzec: /IndexError: list index out of range/,
    wyjasnienie: () => 'Próbujesz odwołać się do elementu listy pod indeksem, który nie istnieje (lista jest krótsza, niż zakładasz). Sprawdź długość listy przez len(...) albo wydrukuj samą listę.',
    en: () => 'You are accessing a list element at an index that does not exist (the list is shorter than you think). Check its length with len(...) or print the list itself.',
  },
  {
    wzorzec: /IndexError:/,
    wyjasnienie: () => 'Próbujesz odwołać się do elementu (listy/tablicy/wiersza) pod pozycją, która jest poza dostępnym zakresem. Sprawdź rozmiar struktury, zanim się do niej odwołasz.',
    en: () => 'You are accessing an element (of a list / array / row) at a position outside the available range. Check the size of the structure before you access it.',
  },
  {
    wzorzec: /ZeroDivisionError:/,
    wyjasnienie: () => 'W kodzie doszło do dzielenia przez zero. Sprawdź, czy dzielnik (mianownik) na pewno nigdy nie wynosi 0 dla Twoich danych.',
    en: () => 'The code divided by zero. Check that the divisor (denominator) is never 0 for your data.',
  },
  {
    wzorzec: /TypeError: unsupported operand type\(s\) for [^:]+: '(\w+)' and '(\w+)'/,
    wyjasnienie: (m) => 'Próbujesz wykonać działanie na dwóch niekompatybilnych typach danych naraz (' + m[1] + ' i ' + m[2] + '). Częsta przyczyna: liczba zapisana jako tekst (str) zamiast int/float - sprawdź type() obu wartości i w razie potrzeby rzutuj (int()/float()).',
    en: (m) => 'You are combining two incompatible data types in one operation (' + m[1] + ' and ' + m[2] + '). Common cause: a number stored as text (str) instead of int / float — check type() of both values and convert if needed (int() / float()).',
  },
  {
    wzorzec: /TypeError: 'NoneType' object is not (subscriptable|callable|iterable)/,
    wyjasnienie: () => 'Zmienna, na której operujesz, ma wartość None (czyli "nic") zamiast oczekiwanego obiektu. Częsta przyczyna: funkcja, która niczego nie zwraca (brak return), albo metoda modyfikująca coś "w miejscu" i zwracająca None (np. list.sort(), nie sorted()).',
    en: () => 'The variable you are working with is None ("nothing") instead of the expected object. Common cause: a function that returns nothing (no return), or a method that changes something in place and returns None (e.g. list.sort(), not sorted()).',
  },
  {
    wzorzec: /TypeError: \S+\(\) takes \d+ positional arguments? but \d+ (?:was|were) given/,
    wyjasnienie: () => 'Wywołujesz funkcję z inną liczbą argumentów, niż ona oczekuje. Sprawdź definicję funkcji (def ...) i policz, ile parametrów naprawdę przyjmuje.',
    en: () => 'You are calling a function with a different number of arguments than it expects. Check the function definition (def ...) and count how many parameters it really takes.',
  },
  {
    wzorzec: /ValueError: could not convert string to float: '([^']*)'/,
    wyjasnienie: (m) => 'Próbujesz zamienić na liczbę (float()) tekst `' + m[1] + '`, który nie wygląda jak poprawna liczba (np. zawiera spację, przecinek zamiast kropki, albo jest pusty). Sprawdź dokładną zawartość tej wartości przed konwersją.',
    en: (m) => 'You are converting to a number (float()) the text `' + m[1] + '`, which does not look like a valid number (e.g. it has a space, a comma instead of a dot, or is empty). Check the exact value before converting.',
  },
  {
    wzorzec: /ValueError: invalid literal for int\(\) with base 10: '([^']*)'/,
    wyjasnienie: (m) => 'Próbujesz zamienić na liczbę całkowitą (int()) tekst `' + m[1] + '`, który nie jest poprawną liczbą całkowitą (np. ma przecinek/kropkę - wtedy potrzebny jest float(), nie int()).',
    en: (m) => 'You are converting to an integer (int()) the text `' + m[1] + '`, which is not a valid integer (e.g. it has a comma / dot — then you need float(), not int()).',
  },
  {
    wzorzec: /AttributeError: '(\w+)' object has no attribute '(\w+)'/,
    wyjasnienie: (m) => 'Obiekt typu `' + m[1] + '` nie ma metody/atrybutu `' + m[2] + '`. Częsta przyczyna: literówka w nazwie, albo obiekt jest innego typu, niż myślisz (sprawdź type(...) tej zmiennej).',
    en: (m) => 'An object of type `' + m[1] + '` has no method / attribute `' + m[2] + '`. Common cause: a typo in the name, or the object has a different type than you think (check type(...) of this variable).',
  },
  {
    wzorzec: /FileNotFoundError: \[Errno 2\] No such file or directory: '([^']*)'/,
    wyjasnienie: (m) => 'Plik `' + m[1] + '` nie istnieje w tym środowisku. To nie jest Twój dysk - dostępne są tylko pliki, które sam/a stworzyłeś/aś w kodzie (np. przez open(...,"w")) albo które są jawnie osadzone w projekcie (jak game-sales.csv).',
    en: (m) => 'The file `' + m[1] + '` does not exist in this environment. This is not your disk — only files you created in code (e.g. with open(..., "w")) or files built into the project (like game-sales.csv) are available.',
  },
  {
    wzorzec: /IndentationError:/, bezLinii: true,
    wyjasnienie: () => 'Błąd wcięcia - linie kodu w tym samym bloku (np. wewnątrz pętli albo funkcji) muszą mieć dokładnie takie samo wcięcie (tę samą liczbę spacji na początku linii).',
    en: () => 'Indentation error — lines in the same block (e.g. inside a loop or a function) must have exactly the same indentation (the same number of spaces at the start of the line).',
  },
  {
    wzorzec: /SyntaxError:/, bezLinii: true,
    wyjasnienie: () => 'Błąd składni - Python nie potrafi nawet zacząć wykonywać tego kodu. Sprawdź brakujące/nadmiarowe nawiasy, dwukropki na końcu linii z if/for/def/while, oraz wcięcia.',
    en: () => 'Syntax error — Python cannot even start running this code. Check for missing / extra brackets, colons at the end of if / for / def / while lines, and indentation.',
  },
];

// 21.12 runda 3: gdzie na stronie powstaje zmienna (przypisanie, def, import … as) — do podpowiedzi przy NameError
// 21.12 runda 4: komórka, w której ostatnio kliknięto (▶) — źródło zmiennej szukamy PRZED nią (najbliższe), nie gdziekolwiek na stronie
if (typeof document !== 'undefined') document.addEventListener('click', e => { const c = e.target && e.target.closest && e.target.closest('.code-wrap, .cell, .metoda'); if (c) window._ostKomorka = c; }, true);
function zrodloZmiennej(nazwa) {
  try {
    if (typeof document === 'undefined') return null;
    const re = new RegExp('^\\s*(?:(?:[\\w\\s,\\[\\]*]*\\b' + nazwa + '\\b[\\w\\s,\\[\\]*]*=(?!=))|def ' + nazwa + '\\b|class ' + nazwa + '\\b|(?:from\\s+\\S+\\s+)?import\\s.*\\b' + nazwa + '\\b)');
    const ref = window._ostKomorka && window._ostKomorka.isConnected ? window._ostKomorka : null;
    const przed = w => ref && !ref.contains(w) && (w.compareDocumentPosition(ref) & Node.DOCUMENT_POSITION_FOLLOWING);
    const akt = [...document.querySelectorAll('.tab-page.active .code-wrap')];
    const traf = [];
    for (const w of akt.concat([...document.querySelectorAll('.code-wrap')].filter(x => !akt.includes(x)))) {
      const cm = w.querySelector('.CodeMirror'), tekst = cm && cm.CodeMirror ? cm.CodeMirror.getValue() : (w.textContent || '');
      const linia = tekst.split('\n').find(l => re.test(l) && !/^\s*#/.test(l));
      if (linia) traf.push({ w, linia });
    }
    if (!traf.length) return null;
    const przedRef = traf.filter(t => przed(t.w));
    const t = przedRef.length ? przedRef[przedRef.length - 1] : traf[0];
    const kom = t.w.closest('.cell, .metoda, details, section');
    const nag = kom && kom.querySelector('summary, .cell-title, .metoda-naglowek, h2, h3, h4');
    const tytul = nag ? nag.textContent.replace(/\s+/g, ' ').trim().slice(0, 70) : '';
    return { linia: t.linia.trim().slice(0, 70), tytul };
  } catch (e) { }
  return null;
}

function wZadaniuPracowni() {
  try { const c = window._ostKomorka; return !!(c && c.isConnected && c.closest && c.closest('#gen-wynik')); } catch (e) { return false; }
}
// 21.12 runda 6: traceback bez wewnętrznych ramek Pyodide / bibliotek — zostają linijki z kodu komórki i sam błąd
function skrocTraceback(t) {
  const L = String(t).split('\n'), out = [];
  let wTb = false, pomin = false;
  for (const l of L) {
    if (/^(?:PythonError: )?Traceback \(most recent call last\):/.test(l)) { wTb = true; pomin = false; out.push(l.replace(/^PythonError: /, '')); continue; }   // 21.12 runda 7: Pyodide dokleja „PythonError: ”
    if (wTb) {
      const m = /^ {2}File "([^"]*)"/.exec(l);
      if (m) { pomin = !(m[1] === '<komorka>' || m[1] === '<twoj kod>'); if (!pomin) out.push(l); continue; }
      if (/^ {4,}/.test(l)) { if (!pomin) out.push(l); continue; }
      wTb = false;
    }
    out.push(l);
  }
  let w = out.join('\n');
  // łańcuch wyjątków (KeyError w pandas → KeyError w komórce): zostaje ostatni, ten z linijką kodu
  const lan = w.split(/\n\n(?:The above exception was the direct cause of the following exception|During handling of the above exception, another exception occurred):\n\n/);
  if (lan.length > 1) w = (w.match(/^[^\n]*?(?=Traceback)/) || [''])[0] + lan[lan.length - 1];
  return w.replace(/^Traceback \(most recent call last\):\n(?! {2}File)/gm, '');
}
function formatujBladPython(err, k) {
  const tekst = skrocTraceback(String(err));
  for (const regula of WZORCE_BLEDOW) {
    const dopasowanie = tekst.match(regula.wzorzec);
    if (dopasowanie && (!regula.tylkoGdy || regula.tylkoGdy(k))) {
      const przod = (k && k.linia && !regula.zLinia && !regula.bezLinii) ? (_ENb() ? 'Line ' : 'Linijka ') + k.linia + '. ' : '';
      return tekst + '\n\n💡 ' + przod + ((_ENb() && regula.en) ? regula.en : regula.wyjasnienie)(dopasowanie, k);
    }
  }
  return tekst;
}

// 12.12 (pkt 11b): kontekst podpowiedzi dla błędu z komórki — numer linijki i (przy KeyError) najbliższa nazwa.
const PY_PODPOWIEDZ_KLUCZ = `
def _podpowiedz_klucz(szukany, linijka='', zrodlo=None):
    import sys, json, difflib, re
    pd = sys.modules.get('pandas')
    kand = []
    # 21.12 runda 7: najpierw ramki / słowniki z linijki błędu (df_mieszkania["cena"]), nie kolumny innych zbiorów
    _g = list((globals() if zrodlo is None else zrodlo).items()); _w = set(re.findall(r'[A-Za-z_]\\w*', linijka))
    _z = [(n, v) for n, v in _g if n in _w and (isinstance(v, dict) or (pd is not None and isinstance(v, pd.DataFrame)))]
    for _n, _v in _z or _g:
        if _n.startswith('_'):
            continue
        try:
            if pd is not None and isinstance(_v, pd.DataFrame):
                kand += [str(c) for c in _v.columns]
            elif isinstance(_v, dict):
                kand += [str(c) for c in list(_v)[:500]]
        except Exception:
            pass
    kand = [c for c in dict.fromkeys(kand) if c != szukany]
    bez_spacji = lambda t: ' '.join(t.split())
    for r, f in (('spacje', bez_spacji), ('litery', str.lower), ('spacje i litery', lambda t: bez_spacji(t).lower())):
        for c in kand:
            if f(c) == f(szukany):
                return json.dumps({'n': c, 'r': r})
    pocz = [c for c in kand if len(szukany) >= 3 and re.split(r'[_\\s]', c.lower())[0] == szukany.lower()]   # cena → cena_tys
    if pocz:
        return json.dumps({'n': pocz[0], 'r': 'poczatek'})
    m = difflib.get_close_matches(szukany, kand, n=1, cutoff=0.6)
    return json.dumps({'n': m[0], 'r': 'literowka'} if m else {})
`;
// zrodlo: nazwa słownika ze zmiennymi kodu (sprawdzarka zadań liczy poza globalnymi); bez niego — zmienne globalne
async function kontekstBledu(pyodide, err, kod, zrodlo) {
  const tekst = String(err), k = {};
  const ramki = [...tekst.matchAll(/File "<komorka>", line (\d+)/g)];
  if (ramki.length) k.linia = Number(ramki[ramki.length - 1][1]);
  const m = tekst.match(/KeyError: (?:'(?:Column not found: )?([^'\n]*)'|"\[(.*?)\] not in index")\s*$/m);
  if (m) {
    const szukane = m[1] != null ? [m[1]] : [...m[2].matchAll(/'([^']*)'/g)].map(x => x[1]);
    try {
      if (!window._podpowiedzKluczGotowa) { await pyodide.runPythonAsync(PY_PODPOWIEDZ_KLUCZ); window._podpowiedzKluczGotowa = true; }
      for (const s of szukane) {
        pyodide.globals.set('_pk_szukany', s); pyodide.globals.set('_pk_linijka', (k.linia && String(kod || '').split('\n')[k.linia - 1]) || '');
        const w = JSON.parse(await pyodide.runPythonAsync('_podpowiedz_klucz(_pk_szukany, _pk_linijka' + (zrodlo ? ', ' + zrodlo : '') + ')'));
        if (w.n) { k.klucz = Object.assign({ szukany: s }, w); break; }
      }
    } catch (e) { /* podpowiedź to dodatek — bez niej zostaje zwykła rada */ }
  }
  return k;
}

document.addEventListener('click', async (e) => {
  const runBtn = e.target.closest('.run-btn[data-cell]');
  if (!runBtn) return;
  runBtn.disabled = true;
  const jk = runBtn.closest('.jk');   // 03.12: pasek „✓ Uruchomiono” także w zwykłych hasłach (model-prosty.js)
  const licz = () => uruchomKomorke(runBtn.dataset.cell, runBtn.dataset.out);
  try { await (jk && window.PasekPotw && PasekPotw.wlaczony(jk) ? PasekPotw.zwykly(jk, runBtn, licz) : licz()); }
  finally { runBtn.disabled = false; }
});

// Sprawdzanie rozwiazania cwiczenia - kod checkera NIE jest pokazywany uzytkownikowi,
// uruchamiany jest w tym samym kernelu Pyodide (widzi zmienne z komorki rozwiazania powyzej).
async function sprawdzRozwiazanie(cwiczenieId, wynikElId) {
  const pyodide = await pyodideReadyPromise;
  const kod = EXERCISE_CHECKERS[cwiczenieId];
  const outEl = document.getElementById(wynikElId);
  if (!pyodide) {   // Python się nie wczytał — komunikat zamiast ciszy
    if (outEl) { outEl.className = 'check-result show'; outEl.textContent = _ENb() ? 'Python did not load — refresh the page / check your internet connection.' : 'Python się nie wczytał — odśwież stronę / sprawdź internet.'; }
    return;
  }
  outEl.className = 'check-result show';
  outEl.textContent = 'Sprawdzanie…';
  let stdoutBuf = [];
  pyodide.setStdout({ batched: (s) => stdoutBuf.push(s) });
  pyodide.setStderr({ batched: (s) => stdoutBuf.push(s) });
  try {
    if (komorkaWymagaSQL(kod)) { await zapewnijSQL(pyodide); }
    await zapewnijBazyDlaKodu(pyodide, kod); // rejestr: game-sales, titanic, shop-receipts, zbiory-offline
    if (komorkaWymagaML(kod)) { await zapewnijML(pyodide); }
    if (komorkaWymagaSklearn(kod)) { await zapewnijSklearn(pyodide); }
    if (komorkaWymagaSQLAlchemy(kod)) { await zapewnijSQLAlchemy(pyodide); }
    if (komorkaWymagaOpenpyxl(kod)) { await zapewnijOpenpyxl(pyodide); }
  if (komorkaWymagaStatsmodels(kod)) { await zapewnijStatsmodels(pyodide); } // też w zapewnijBazyDlaKodu (idempotentne)
    await pyodide.runPythonAsync(kod);
    const wynikTekst = stdoutBuf.join('\n');
    const ok = wynikTekst.includes('✅') && !wynikTekst.includes('❌');
    outEl.textContent = wynikTekst || '(brak wyjścia)';
    outEl.className = 'check-result show ' + (ok ? 'ok' : 'fail');
  } catch (err) {
    outEl.textContent = formatujBladPython(err);
    outEl.className = 'check-result show fail';
  }
}

document.addEventListener('click', async (e) => {
  const checkBtn = e.target.closest('.check-btn[data-checker]');
  if (!checkBtn) return;
  checkBtn.disabled = true;
  try { await sprawdzRozwiazanie(checkBtn.dataset.checker, 'check-' + checkBtn.dataset.checker); }
  finally { checkBtn.disabled = false; }
});
