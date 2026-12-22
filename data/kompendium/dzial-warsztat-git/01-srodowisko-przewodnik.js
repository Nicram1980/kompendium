// Kompendium — Warsztat: przewodnik „Środowisko pracy krok po kroku” (gdzie liczyć → Python → venv → Jupyter → foldery → notatnik → ściąga).
// Generuje: _dev/narzedzia/testy/warsztat/srodowisko_przewodnik.py (nie edytować ręcznie).
(window.CELLS_KOMPENDIUM = window.CELLS_KOMPENDIUM || []).push(
  ...[
  {
    "tab": "kompendium",
    "type": "section",
    "id": "srodowisko-przewodnik",
    "title": "Środowisko pracy krok po kroku",
    "level": 1,
    "html": "",
    "dzial": "Warsztat i narzędzia",
    "dzialKolejnosc": 0,
    "synonimy": [
      "środowisko pracy",
      "instalacja",
      "jupyter",
      "projekt",
      "warsztat: środowisko i projekt"
    ],
    "synonimy_en": [
      "environment setup",
      "virtual environment"
    ]
  },
  {
    "tab": "kompendium",
    "type": "theory",
    "id": "sr-pw-gdzie",
    "title": "Gdzie uruchomić Pythona: przeglądarka, Colab czy komputer",
    "level": 1,
    "przewodnik": "srodowisko",
    "html": "<p class=\"pw-cel\"><b>Po co:</b> zanim cokolwiek zainstalujesz, wybierz miejsce pracy. Każde z trzech ma inny koszt wejścia i inne ograniczenia.</p><table class=\"tab-porownawcza tab-git\"><thead><tr><th></th><th>to Kompendium (przeglądarka)</th><th>Google Colab</th><th>własny komputer (Jupyter / VS Code)</th></tr></thead><tbody><tr><td>instalacja</td><td>żadna</td><td>żadna, potrzebne konto Google</td><td>Python i biblioteki</td></tr><tr><td>gdzie liczy</td><td>w Twojej przeglądarce</td><td>na serwerach Google</td><td>na Twoim komputerze</td></tr><tr><td>internet</td><td>tylko przy pierwszym wczytaniu</td><td>cały czas</td><td>niepotrzebny</td></tr><tr><td>karta graficzna (GPU)</td><td>nie</td><td>tak, w darmowej wersji z limitem</td><td>tylko jeśli masz</td></tr><tr><td>pliki</td><td>znikają po zamknięciu karty</td><td>znikają po końcu sesji</td><td>zostają na dysku</td></tr><tr><td>dobre do</td><td>nauki i szybkich prób</td><td>sieci neuronowych, pracy bez instalacji</td><td>prawdziwych projektów i poufnych danych</td></tr></tbody></table><div class=\"pw-krok\"><h4>Colab w praktyce</h4><p>Wiele bibliotek jest już zainstalowanych (NumPy, pandas, scikit-learn, TensorFlow). Brakującą instalujesz w komórce z wykrzyknikiem:</p><pre class=\"kod-statyczny\">!pip install catboost</pre><p>Wykrzyknik znaczy „to polecenie dla systemu, nie kod Pythona”. To, co ma zostać, zapisuj na Dysku Google:</p><pre class=\"kod-statyczny\">from google.colab import drive\ndrive.mount(\"/content/drive\")</pre><p>Po skończonej pracy odłącz środowisko (menu <i>Środowisko wykonawcze</i>). Nie zużywa wtedy przydziału.</p></div><div class=\"pw-uwaga\"><b>⚠ Wpadka:</b> <b>Wyniki zniknęły po przerwie.</b> Sesja Colab rozłącza się po czasie bezczynności, a pliki w <code>/content</code> przepadają. Zapisuj dane i modele na Dysku, zanim odejdziesz od komputera.</div><div class=\"pw-zapamietaj\"><b>Zapamiętaj:</b> Do nauki wystarczy przeglądarka, do ciężkich modeli Colab, do prawdziwych (często poufnych) danych własny komputer. Dalsze tematy dotyczą własnego komputera.</div><p>Więcej: <a class=\"analiza-xlink\" data-id=\"sr-pw-python\">Python na komputerze</a>, <a class=\"analiza-xlink\" data-id=\"metoda-ml-pytorch-gpu\">GPU w PyTorch</a>.</p>",
    "synonimy": [
      "google colab",
      "colab",
      "python w przeglądarce",
      "gdzie uruchomić python",
      "!pip install",
      "drive.mount"
    ],
    "synonimy_en": [
      "google colab",
      "cloud notebook",
      "where to run python"
    ]
  },
  {
    "tab": "kompendium",
    "type": "theory",
    "id": "sr-pw-python",
    "title": "Python na komputerze: instalacja, PATH i edytor",
    "level": 1,
    "przewodnik": "srodowisko",
    "html": "<p class=\"pw-cel\"><b>Po co:</b> na własnym komputerze potrzebujesz dwóch rzeczy: Pythona, który liczy, i edytora, w którym piszesz. Raz dobrze zainstalowane służą latami.</p><p class=\"git-os-badge\">💻 Windows 10, <strong>cmd</strong>. Wyniki z prawdziwego komputera z Windows (Python 3.14); nazwa użytkownika zamieniona na „...”.</p><div class=\"pw-krok\"><h4>1. Zainstaluj Pythona</h4><p>Pobierz instalator ze strony <code>python.org</code> (zakładka Downloads). W pierwszym oknie zaznacz <b>Add python.exe to PATH</b>, potem <b>Install Now</b>.</p><p>PATH to lista folderów, w których Windows szuka programów. Bez tego konsola nie znajdzie Pythona.</p></div><div class=\"pw-krok\"><h4>2. Sprawdź w konsoli</h4><p>Otwórz nowe okno <b>cmd</b> (Windows + R, wpisz <code>cmd</code>, Enter) i wpisz:</p><pre class=\"kod-statyczny\">python --version</pre><details class=\"pw-wynik\"><summary>Wynik</summary><pre class=\"kod-statyczny\">Python 3.14.11</pre></details><p>Numer wersji znaczy, że wszystko jest na miejscu. Okno konsoli otwarte przed instalacją trzeba zamknąć i otworzyć nowe.</p><p>Dwie komendy pokazują, co dokładnie masz:</p><pre class=\"kod-statyczny\">py --list\nwhere python</pre><details class=\"pw-wynik\"><summary>Wynik</summary><pre class=\"kod-statyczny\"> -V:3.14 *        Python 3.14 (64-bit)\nC:\\Users\\...\\AppData\\Local\\Programs\\Python\\Python314\\python.exe</pre></details><ul><li><code>py --list</code> — wszystkie zainstalowane wersje; gwiazdka to domyślna.</li><li><code>where python</code> — każdy <code>python.exe</code>, który widzi Windows, w kolejności szukania. Wygrywa pierwszy.</li></ul></div><div class=\"pw-krok\"><h4>3. Edytor: VS Code</h4><p>Zainstaluj VS Code, a w nim dwa rozszerzenia: <b>Python</b> i <b>Jupyter</b> (oba od Microsoft). Otwieraj cały folder projektu (File → Open Folder), nie pojedynczy plik.</p><p>Który Python ma używać edytor, wybierasz w Ctrl+Shift+P → <b>Python: Select Interpreter</b>. Wrócisz do tego przy venv.</p></div><div class=\"pw-uwaga\"><b>⚠ Wpadka:</b> <b>„python” nie jest rozpoznawany albo otwiera się Microsoft Store.</b> Instalacja poszła bez zaznaczonego PATH. Wtedy <code>where python</code> pokazuje na górze ścieżkę z <code>WindowsApps</code> — to skrót do sklepu, nie Python. Uruchom instalator ponownie, wybierz <b>Modify</b> i zaznacz dodanie do PATH. Na szybko działa też <code>py --version</code> — to program uruchamiający, który instalator dodaje zawsze.</div><div class=\"pw-zapamietaj\"><b>Zapamiętaj:</b> Instalator z python.org + zaznaczone PATH + nowe okno konsoli. Sprawdzenie: <code>python --version</code>.</div><p>Więcej: <a class=\"analiza-xlink\" data-id=\"sr-pw-venv\">wirtualne środowisko</a>, <a class=\"analiza-xlink\" data-id=\"git-pw-cmd-powershell\">cmd czy PowerShell</a>.</p>",
    "synonimy": [
      "instalacja pythona",
      "python --version",
      "PATH",
      "VS Code",
      "python nie jest rozpoznawany",
      "Select Interpreter"
    ],
    "synonimy_en": [
      "install python",
      "python --version",
      "VS Code"
    ]
  },
  {
    "tab": "kompendium",
    "type": "theory",
    "id": "sr-pw-venv",
    "title": "Wirtualne środowisko (venv): osobne pudełko na biblioteki",
    "level": 1,
    "przewodnik": "srodowisko",
    "html": "<p class=\"pw-cel\"><b>Po co:</b> każdy projekt dostaje własne pudełko z bibliotekami. Projekt „dojazdy” może mieć pandas 3, a stary projekt sprzed roku pandas 2 — i oba działają.</p><p class=\"git-os-badge\">💻 Windows, <strong>cmd</strong>. Wyniki z prawdziwego uruchomienia (Python 3.12, pip 24); ścieżki jak na Windows.</p><p><b>Z życia:</b> globalny Python to jedna wspólna szuflada. Aktualizacja dla jednego projektu psuje drugi. <a class=\"analiza-xlink\" data-id=\"pojecie-srodowisko-wirtualne\">Wirtualne środowisko</a> to osobny folder z kopią Pythona i bibliotek tylko dla jednego projektu.</p><div class=\"pw-krok\"><h4>1. Utwórz i otwórz pudełko</h4><p>W konsoli przejdź do folderu projektu i wpisz:</p><pre class=\"kod-statyczny\">cd C:\\projekty\\dojazdy\npython -m venv .venv\n.venv\\Scripts\\activate</pre><p>Pierwsza komenda tworzy folder <code>.venv</code> i nic nie wypisuje. Po drugiej na początku wiersza pojawia się <code>(.venv)</code>:</p><pre class=\"kod-statyczny\">(.venv) C:\\projekty\\dojazdy&gt;</pre></div><div class=\"pw-krok\"><h4>2. Zainstaluj biblioteki</h4><pre class=\"kod-statyczny\">pip install pandas matplotlib</pre><details class=\"pw-wynik\"><summary>Wynik (dwie ostatnie linijki)</summary><pre class=\"kod-statyczny\">Installing collected packages: tzdata, pyparsing, pillow, packaging, numpy, kiwisolver, fonttools, cycler, python-dateutil, contourpy, pandas, matplotlib\nSuccessfully installed contourpy-1.4.0 cycler-0.12.1 fonttools-4.69.1 kiwisolver-1.5.1 matplotlib-3.11.2 numpy-2.5.5 packaging-26.4 pandas-3.1.2 pillow-13.0.0 pyparsing-3.3.4 python-dateutil-4.0.0 tzdata-2026.6</pre></details><p>Poprosiłeś o dwie biblioteki, a przyszło dwanaście. Reszta to zależności — biblioteki, których pandas i matplotlib potrzebują do działania.</p><pre class=\"kod-statyczny\">pip list</pre><details class=\"pw-wynik\"><summary>Wynik</summary><pre class=\"kod-statyczny\">Package         Version\n--------------- -------\ncontourpy       1.4.0\ncycler          0.12.1\nfonttools       4.69.1\nkiwisolver      1.5.1\nmatplotlib      3.11.2\nnumpy           2.5.5\npackaging       26.4\npandas          3.1.2\npillow          13.0.0\npip             24.0\npyparsing       3.3.4\npython-dateutil 4.0.0\ntzdata          2026.6</pre></details></div><div class=\"pw-krok\"><h4>3. Zapisz listę z wersjami</h4><pre class=\"kod-statyczny\">pip freeze &gt; requirements.txt\ndeactivate</pre><p>Plik <code>requirements.txt</code> trafia do Gita, folder <code>.venv</code> nie (jest ciężki i zależny od systemu). Na innym komputerze odtwarzasz środowisko tak:</p><pre class=\"kod-statyczny\">python -m venv .venv\n.venv\\Scripts\\activate\npip install -r requirements.txt</pre></div><div class=\"pw-uwaga\"><b>⚠ Wpadka:</b> <b>Zainstalowałem, a import nie działa.</b> Prawie zawsze pakiet trafił do innego Pythona. Ten sam skrypt w nowym oknie, bez aktywacji:<pre class=\"kod-statyczny\">python -c \"import pandas\"</pre><details class=\"pw-wynik\"><summary>Komunikat</summary><pre class=\"kod-statyczny\">Traceback (most recent call last):\n  File \"&lt;string&gt;\", line 1, in &lt;module&gt;\nModuleNotFoundError: No module named 'pandas'</pre></details>Sprawdź, którego Pythona używasz:<pre class=\"kod-statyczny\">python -c \"import sys; print(sys.executable)\"</pre><details class=\"pw-wynik\"><summary>Wynik po aktywacji</summary><pre class=\"kod-statyczny\">C:\\projekty\\dojazdy\\.venv\\Scripts\\python.exe</pre></details>Jeśli ścieżka nie kończy się na <code>.venv\\Scripts\\python.exe</code>, aktywuj środowisko. W VS Code wybierz ten sam interpreter.</div><div class=\"pw-uwaga\"><b>⚠ Wpadka:</b> <b>PowerShell nie chce aktywować.</b> W PowerShellu aktywacja to <code>.venv\\Scripts\\Activate.ps1</code>, a zasady wykonywania skryptów mogą ją zablokować. Najprościej użyj cmd albo zezwól tylko dla swojego konta:<pre class=\"kod-statyczny\">Set-ExecutionPolicy -Scope CurrentUser RemoteSigned</pre></div><div class=\"pw-zapamietaj\"><b>Zapamiętaj:</b> Jeden projekt = jedno <code>.venv</code> + plik <code>requirements.txt</code>. Przed pracą sprawdź, czy wiersz zaczyna się od <code>(.venv)</code>.</div><p>Więcej: <a class=\"analiza-xlink\" data-id=\"metoda-slownik-konwencje-16\">requirements.txt — wersje przypięte i nie</a>, <a class=\"analiza-xlink\" data-id=\"git-pw-gitignore\">.gitignore, żeby .venv nie trafił do Gita</a>, <a class=\"analiza-xlink\" data-id=\"pojecie-reprodukowalnosc\">reprodukowalność</a>.</p>",
    "synonimy": [
      "wirtualne środowisko",
      "venv",
      "pip install",
      "pip freeze",
      "pip list",
      "ModuleNotFoundError",
      "sys.executable",
      "activate"
    ],
    "synonimy_en": [
      "virtual environment",
      "venv",
      "pip install",
      "pip freeze",
      "ModuleNotFoundError"
    ]
  },
  {
    "tab": "kompendium",
    "type": "theory",
    "id": "sr-pw-jupyter",
    "title": "Jupyter: notatnik, kernel i kolejność komórek",
    "level": 1,
    "przewodnik": "srodowisko",
    "html": "<p class=\"pw-cel\"><b>Po co:</b> notatnik (plik <code>.ipynb</code>) łączy kod, wynik i opis. Piszesz kawałek kodu i od razu widzisz liczbę, tabelę albo wykres.</p><p class=\"git-os-badge\">💻 Windows, <strong>cmd</strong>. Wyniki z prawdziwego uruchomienia (notebook 7.7, ipykernel 7.4, nbconvert 7.18); ścieżki jak na Windows.</p><p>Za notatnikiem stoi <b>kernel</b> — działający w tle Python, który pamięta wszystkie zmienne. Do prób i pokazywania służy notatnik, a sprawdzony kod przenosisz do plików <code>.py</code>.</p><div class=\"pw-krok\"><h4>1. Zainstaluj i uruchom</h4><p>W folderze projektu, z aktywnym <code>(.venv)</code>:</p><pre class=\"kod-statyczny\">pip install notebook\njupyter notebook</pre><details class=\"pw-wynik\"><summary>Wynik (najważniejsze linijki)</summary><pre class=\"kod-statyczny\">[I ServerApp] Serving notebooks from local directory: C:\\projekty\\dojazdy\n[I ServerApp] Jupyter Server 2.21.3 is running at:\n[I ServerApp] http://localhost:8888/tree?token=7f94cc06...\n[I ServerApp] Use Control-C to stop this server and shut down all kernels (twice to skip confirmation).</pre></details><p>Przeglądarka otwiera się sama z listą plików. Okno konsoli zostaw otwarte — to ono jest serwerem. Koniec pracy: Ctrl+C w konsoli; zamknięcie karty nie wyłącza serwera.</p></div><div class=\"pw-krok\"><h4>2. Kernel z tego projektu</h4><p>Notatnik w VS Code albo w innym Jupyterze może liczyć innym Pythonem niż Twój <code>.venv</code>. Zarejestruj środowisko jako kernel z czytelną nazwą:</p><pre class=\"kod-statyczny\">pip install ipykernel\npython -m ipykernel install --user --name dojazdy --display-name \"Python (dojazdy)\"</pre><details class=\"pw-wynik\"><summary>Wynik</summary><pre class=\"kod-statyczny\">Installed kernelspec dojazdy in C:\\Users\\...\\AppData\\Roaming\\jupyter\\kernels\\dojazdy</pre></details><p>Potem w notatniku wybierasz kernel „Python (dojazdy)” — w Jupyterze w menu Kernel, w VS Code w prawym górnym rogu.</p></div><div class=\"pw-uwaga\"><b>⚠ Wpadka:</b> <b>U mnie działało, po ponownym otwarciu nie działa.</b> Kernel pamięta stan po <i>ostatnim</i> uruchomieniu, nie po kolejności na ekranie. W notatniku <code>02_kolejnosc.ipynb</code> zmienna <code>PROG</code> jest ustawiona dopiero w trzeciej komórce:<pre class=\"kod-statyczny\"># 1\nimport pandas as pd\n# 2\ndf = pd.read_csv(\"../data/raw/dojazdy.csv\")\nszybkie = df[df[\"czas_min\"] &lt; PROG]\nlen(szybkie)\n# 3\nPROG = 35</pre>Uruchamiane ręcznie „od dołu” działało. Uruchomienie po kolei od góry (tak jak u kogoś innego):<pre class=\"kod-statyczny\">jupyter nbconvert --to notebook --execute 02_kolejnosc.ipynb</pre><details class=\"pw-wynik\"><summary>Komunikat</summary><pre class=\"kod-statyczny\">Cell In[2], line 2\n----&gt; 2 szybkie = df[df[\"czas_min\"] &lt; PROG]\nNameError: name 'PROG' is not defined</pre></details>Naprawa: przenieś <code>PROG = 35</code> na górę, do komórki ze stałymi. Po poprawce ta sama komenda kończy się bez błędu, a ostatnia komórka pokazuje <code>2</code>.</div><ul><li><b>Restart kernela</b> czyści pamięć; zrób to, gdy wyniki „nie mają sensu”.</li><li><b>Restart &amp; Run All</b> uruchamia wszystko od góry — to samo co <code>nbconvert --execute</code>, tylko z menu.</li></ul><div class=\"pw-zapamietaj\"><b>Zapamiętaj:</b> Kernel to pamięć notatnika. Przed oddaniem pracy: Restart &amp; Run All bez błędów.</div><p>Więcej: <a class=\"analiza-xlink\" data-id=\"sr-pw-notatnik\">notatnik zrozumiały dla innych</a>, <a class=\"analiza-xlink\" data-id=\"sr-pw-foldery\">gdzie trzymać notatniki</a>.</p>",
    "synonimy": [
      "notatnik",
      "jupyter notebook",
      "kernel",
      "ipykernel",
      "Restart & Run All",
      "nbconvert",
      "NameError w notatniku"
    ],
    "synonimy_en": [
      "jupyter notebook",
      "kernel",
      "ipykernel",
      "nbconvert"
    ]
  },
  {
    "tab": "kompendium",
    "type": "theory",
    "id": "sr-pw-foldery",
    "title": "Układ folderów projektu i ścieżki do danych",
    "level": 1,
    "przewodnik": "srodowisko",
    "html": "<p class=\"pw-cel\"><b>Po co:</b> po trzech miesiącach nikt (Ty też) nie pamięta, który plik <code>dane_ok2.csv</code> był właściwy. Stały układ folderów odpowiada za Ciebie.</p><p class=\"git-os-badge\">💻 Windows, <strong>cmd</strong>. Wyniki z prawdziwego uruchomienia (Python 3.12, pandas 3.1, nbconvert 7.18); ścieżki jak na Windows.</p><p>Jedna zasada jest święta: <b>surowe dane tylko się czyta</b>. Wszystko, co z nimi robisz, kod zapisuje do osobnego folderu. Dzięki temu zawsze możesz zacząć od nowa.</p><pre class=\"kod-statyczny\">dojazdy/                      ← jeden projekt = jeden folder\n├── data/\n│   ├── raw/                  ← pliki tak, jak przyszły (tylko do odczytu)\n│   └── processed/            ← wynik czyszczenia, tworzony przez kod\n├── notebooks/\n│   ├── 01_eda.ipynb          ← numer na początku = kolejność czytania\n│   └── 02_model.ipynb\n├── src/                      ← funkcje używane w kilku notatnikach\n├── models/                   ← zapisane modele (.joblib)\n├── reports/figures/          ← wykresy do prezentacji\n├── README.md                 ← co to za projekt, skąd dane, jak uruchomić\n├── requirements.txt          ← biblioteki z wersjami\n└── .gitignore                ← czego nie wysyłać do Gita</pre><div class=\"pw-krok\"><h4>Szybko na dysku: nowy_projekt.py</h4><p>W folderze Kompendium jest <code>narzedzia/nowy_projekt.py</code> (<a href=\"narzedzia/nowy_projekt.py\" download>pobierz plik</a>). Skopiuj go tam, gdzie trzymasz projekty, i uruchom (albo dwuklik — zapyta o nazwę):</p><pre class=\"kod-statyczny\">python nowy_projekt.py dojazdy</pre><details class=\"pw-wynik\"><summary>Wynik</summary><pre class=\"kod-statyczny\">✓ Utworzono C:\\projekty\\dojazdy\n✓ git init — repozytorium gotowe (dodaj zdalne na GitHub: git remote add origin &lt;adres&gt;)</pre></details><p>Powstają foldery z rysunku, <code>README.md</code>, <code>requirements.txt</code> i <code>.gitignore</code> (dane i modele nie idą do Gita). Skrypt odpowiada po polsku.</p></div><div class=\"pw-uwaga\"><b>⚠ Wpadka:</b> <b>Plik jest, a pandas go nie widzi.</b> Notatnik w <code>notebooks/</code> szuka ścieżek względem <b>swojego</b> folderu, nie folderu projektu:<pre class=\"kod-statyczny\">df = pd.read_csv(\"data/raw/dojazdy.csv\")</pre><details class=\"pw-wynik\"><summary>Komunikat</summary><pre class=\"kod-statyczny\">FileNotFoundError: [Errno 2] No such file or directory: 'data/raw/dojazdy.csv'</pre></details>Naprawa: wyjdź piętro wyżej — <code>\"../data/raw/dojazdy.csv\"</code>. Ścieżki pisz względne, nie <code>C:\\Users\\...</code>, wtedy projekt działa też u innych.</div><p><b>Dysk czy GitHub?</b> Strukturę tworzysz <b>na dysku</b> — tam pracujesz. GitHub to kopia w chmurze bez tego, co wyklucza <code>.gitignore</code>.</p><div class=\"pw-zapamietaj\"><b>Zapamiętaj:</b> Jeden projekt = jeden folder. <code>data/raw</code> tylko do odczytu, notatniki z numerami, ścieżki względne.</div><p>Więcej: <a class=\"analiza-xlink\" data-id=\"git-pw-pierwszy-projekt\">ten folder w Gicie</a>, <a class=\"analiza-xlink\" data-id=\"git-pw-gitignore\">.gitignore — także wpadka z podfolderem</a>.</p>",
    "synonimy": [
      "układ folderów",
      "struktura projektu",
      "nowy_projekt.py",
      "data/raw",
      "FileNotFoundError",
      "ścieżka względna"
    ],
    "synonimy_en": [
      "project structure",
      "folder layout",
      "relative path"
    ]
  },
  {
    "tab": "kompendium",
    "type": "theory",
    "id": "sr-pw-notatnik",
    "title": "Notatnik, który zrozumie ktoś inny",
    "level": 1,
    "przewodnik": "srodowisko",
    "html": "<p class=\"pw-cel\"><b>Po co:</b> dobry notatnik czyta się jak krótki raport: od pytania, przez dane, do wniosku. Zły — jak brudnopis, w którym tylko autor wie, co jest aktualne.</p><div class=\"pw-krok\"><h4>1. Układ od góry do dołu</h4><ol><li><b>Na górze</b> — komórka z importami i stałymi (ścieżki, <code>LOSOWOSC = 42</code>), pod nią opis: jakie pytanie, jakie dane.</li><li><b>Jedna komórka = jeden krok</b> (wczytaj / wyczyść / policz / narysuj). Komórka na 80 linijek prosi o podział albo funkcję w <code>src/</code>.</li><li><b>Nazwy, które mówią</b>: <code>sprzedaz_tygodniowa</code> zamiast <code>df2</code>. Komentarz tłumaczy <i>dlaczego</i>, a nie <i>co</i>.</li><li><b>Każdy wykres</b> ma tytuł z wnioskiem, osie z jednostkami i legendę przy kilku seriach.</li><li><b>Na końcu</b> — komórka tekstowa „Wnioski” w 2–3 zdaniach.</li></ol></div><div class=\"pw-krok\"><h4>2. Te same liczby u każdego</h4><p>Wszystko, co losowe, dostaje to samo ziarno. Wtedy ktoś inny dostanie dokładnie Twoje liczby:</p><pre class=\"kod-statyczny\">LOSOWOSC = 42\n# NumPy\nrng = np.random.default_rng(LOSOWOSC)\n# pandas\nproba = df.sample(n=100, random_state=LOSOWOSC)\n# scikit-learn\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, random_state=LOSOWOSC)</pre></div><div class=\"pw-krok\"><h4>3. Tekst w Markdown</h4><p>Komórki tekstowe pisze się w <b>Markdown</b> — kilka znaków zamienia się w formatowanie:</p><table class=\"tab-porownawcza tab-git\"><thead><tr><th>piszesz</th><th>dostajesz</th></tr></thead><tbody><tr><td><code># Wnioski</code> · <code>## Dane</code></td><td>nagłówek; liczba <code>#</code> = poziom</td></tr><tr><td><code>**ważne**</code> · <code>*uwaga*</code></td><td><b>pogrubienie</b> · <i>kursywa</i></td></tr><tr><td><code>- punkt</code> · <code>1. krok</code></td><td>lista punktowana · numerowana</td></tr><tr><td><code>`df.head()`</code></td><td>kod w tekście</td></tr><tr><td><code>[opis](https://...)</code></td><td>link</td></tr></tbody></table></div><div class=\"pw-zapamietaj\"><b>Zapamiętaj:</b> Notatnik jest skończony, gdy przechodzi Restart &amp; Run All bez błędów i daje te same liczby.</div><p>Więcej: <a class=\"analiza-xlink\" data-id=\"metoda-slownik-konwencje-15\">random_state</a>, <a class=\"analiza-xlink\" data-id=\"sr-pw-sciaga\">skróty klawiszowe</a>.</p>",
    "synonimy": [
      "czytelny notatnik",
      "dobre praktyki",
      "markdown",
      "nagłówki w notatniku",
      "ziarno losowości"
    ],
    "synonimy_en": [
      "notebook best practices",
      "markdown",
      "random seed"
    ]
  },
  {
    "tab": "kompendium",
    "type": "theory",
    "id": "sr-pw-sciaga",
    "title": "Ściąga: komendy środowiska i skróty notatnika",
    "level": 1,
    "przewodnik": "srodowisko",
    "html": "<p class=\"pw-cel\"><b>Po co:</b> komendy środowiska i skróty notatnika w jednym miejscu — do szybkiego przypomnienia.</p><table class=\"tab-porownawcza tab-git\"><thead><tr><th>chcę…</th><th>wpisz (cmd)</th><th>uwaga</th></tr></thead><tbody><tr><td>sprawdzić Pythona</td><td><code>python --version</code></td><td>nowe okno konsoli po instalacji</td></tr><tr><td>utworzyć środowisko</td><td><code>python -m venv .venv</code></td><td>raz na projekt</td></tr><tr><td>otworzyć środowisko</td><td><code>.venv\\Scripts\\activate</code></td><td>na początku wiersza <code>(.venv)</code></td></tr><tr><td>zainstalować bibliotekę</td><td><code>pip install pandas</code></td><td>tylko przy aktywnym <code>(.venv)</code></td></tr><tr><td>spisać wersje</td><td><code>pip freeze &gt; requirements.txt</code></td><td>ten plik idzie do Gita</td></tr><tr><td>odtworzyć środowisko</td><td><code>pip install -r requirements.txt</code></td><td>na innym komputerze</td></tr><tr><td>sprawdzić, który Python</td><td><code>python -c \"import sys; print(sys.executable)\"</code></td><td>ma kończyć się na <code>.venv\\Scripts\\python.exe</code></td></tr><tr><td>uruchomić Jupyter</td><td><code>jupyter notebook</code></td><td>Ctrl+C w konsoli zatrzymuje</td></tr><tr><td>dodać kernel projektu</td><td><code>python -m ipykernel install --user --name dojazdy</code></td><td>potem wybierz go w notatniku</td></tr><tr><td>sprawdzić notatnik od góry</td><td><code>jupyter nbconvert --to notebook --execute 01_eda.ipynb</code></td><td>jak Restart &amp; Run All</td></tr><tr><td>zamknąć środowisko</td><td><code>deactivate</code></td><td></td></tr></tbody></table><p><b>Skróty w Jupyterze</b> (Esc = wyjście z edycji komórki):</p><table class=\"tab-porownawcza tab-git\"><thead><tr><th>skrót</th><th>co robi</th></tr></thead><tbody><tr><td><b>Shift+Enter</b></td><td>uruchom komórkę i przejdź do następnej</td></tr><tr><td><b>Ctrl+Enter</b></td><td>uruchom i zostań w tej samej</td></tr><tr><td>Esc, potem <b>A</b> / <b>B</b></td><td>nowa komórka nad / pod bieżącą</td></tr><tr><td>Esc, potem <b>M</b> / <b>Y</b></td><td>zmień komórkę na tekst (Markdown) / na kod</td></tr><tr><td>Esc, potem <b>D</b>, <b>D</b></td><td>usuń komórkę</td></tr></tbody></table><p>W Google Colab skróty zaczynają się od <b>Ctrl+M</b> (np. Ctrl+M, potem M — komórka tekstowa); Shift+Enter działa tak samo.</p><p>Więcej: <a class=\"analiza-xlink\" data-id=\"sr-pw-gdzie\">wróć na początek</a>, <a class=\"analiza-xlink\" data-id=\"git-przewodnik\">dalej: Git krok po kroku</a>.</p>",
    "synonimy": [
      "skróty klawiszowe",
      "ściąga venv",
      "komendy pip"
    ],
    "synonimy_en": [
      "keyboard shortcuts",
      "venv cheat sheet"
    ]
  }
]
);
