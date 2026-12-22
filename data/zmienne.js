// Dane CELLS — Zmienne (słownik konwencji nazewnictwa)
window.CELLS_ZMIENNE = [
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-X",
    "name": "X / macierz cech",
    "category": "Dane i cechy",
    "html": "<p>Konwencjonalna nazwa dla <strong>macierzy cech</strong> (danych wejściowych) — tablicy o kształcie <code>(n_obserwacji, n_cech)</code>. Duża litera nawiązuje do notacji macierzowej w algebrze liniowej.</p>",
    "example": "import pandas as pd\n\ndf = pd.DataFrame({\"wiek\": [25,30,45], \"dochod\": [3000,4500,6000]})\nX = df[[\"wiek\", \"dochod\"]].values\nprint(X)\nprint(f\"shape: {X.shape}\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-y",
    "name": "y / wektor docelowy",
    "category": "Dane i cechy",
    "html": "<p>Konwencjonalna nazwa dla <strong>wektora etykiet / wartości docelowych</strong> (ang. <em>target</em>) — tego, co model ma przewidywać. Mała litera odróżnia go od macierzy <code>X</code> (wektor, nie macierz).</p>",
    "example": "import pandas as pd\n\ndf = pd.DataFrame({\"wiek\": [25,30,45], \"kupil\": [0,1,1]})\ny = df[\"kupil\"].values\nprint(y)"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-X-train-test",
    "name": "X_train / X_test / y_train / y_test / zbiory treningowe i testowe",
    "category": "Dane i cechy",
    "html": "<p>Standardowy podział zbioru danych na część <strong>treningową</strong> (do uczenia modelu) i <strong>testową</strong> (do sprawdzenia, jak model radzi sobie na nowych danych). Nazwy zawsze występują w tej samej kolejności.</p><p>Przy podziale trójdzielnym dochodzi środkowy zbiór <strong>walidacyjny</strong> — używany do strojenia modelu w trakcie uczenia (zbiór testowy zostaje nietknięty aż do samego końca). Nazywany zamiennie: <code>val</code>, <code>valid</code> lub <code>validation</code> — to te same, wymienne nazwy tego samego zbioru, nie trzy różne rzeczy.</p>",
    "example": "# Przyklad koncepcyjny (bez sklearn, dla ilustracji podzialu):\nX = [[25,3000],[30,4500],[45,6000],[22,2800]]\ny = [0,1,1,0]\n\nn_test = 1\nX_train, X_test = X[:-n_test], X[-n_test:]\ny_train, y_test = y[:-n_test], y[-n_test:]\nprint(f\"Trening: {len(X_train)} probek, Test: {len(X_test)} probek\")\n\n# Podzial trojdzielny - val/valid/validation to ta sama koncepcja:\nX_train2, X_val, X_test2 = X[:2], X[2:3], X[3:]\nprint(f\"Trening: {len(X_train2)}, Walidacja (val): {len(X_val)}, Test: {len(X_test2)}\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-quality-score",
    "name": "quality_score / wskaźnik jakości",
    "category": "Metryki jakości",
    "html": "<p>Niestandardowa, tworzona samodzielnie metryka oceniająca <strong>jakość pojedynczego rekordu danych</strong> — zwykle suma punktów przyznawanych/odejmowanych za spełnienie określonych kryteriów (kompletność danych, poprawność formatu itd.). Nazwa nie pochodzi z żadnej biblioteki — to wzorzec inżynierii cech.</p>",
    "example": "email_zweryfikowany = True\nwiek = 20\nsaldo = 150.0\n\nquality_score = 0\nif email_zweryfikowany:\n    quality_score += 2\nif wiek >= 18:\n    quality_score += 1\nif saldo > 0:\n    quality_score += 1\n\nprint(f\"quality_score: {quality_score}\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-y-pred",
    "name": "y_pred / przewidywania modelu",
    "category": "Metryki jakości",
    "html": "<p>Wektor <strong>przewidywań modelu</strong> — w odróżnieniu od <code>y</code> (rzeczywiste, prawdziwe wartości), <code>y_pred</code> to to, co model „zgadł\". Porównanie <code>y</code> vs <code>y_pred</code> to podstawa liczenia metryk jak dokładność.</p>",
    "example": "y = [0, 1, 1, 0, 1]\ny_pred = [0, 1, 0, 0, 1]\n\npoprawne = sum(1 for prawda, pred in zip(y, y_pred) if prawda == pred)\naccuracy = poprawne / len(y)\nprint(f\"accuracy: {accuracy:.2%}\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-accuracy",
    "name": "accuracy / dokładność",
    "category": "Metryki jakości",
    "html": "<p><strong>Dokładność</strong> — najprostsza metryka jakości modelu klasyfikacyjnego: odsetek poprawnych przewidywań spośród wszystkich próbek. Nie zawsze najlepsza metryka (myli przy niezbalansowanych klasach), ale najczęściej pierwsza, jakiej się liczy.</p>",
    "example": "y = [0, 1, 1, 0, 1]\ny_pred = [0, 1, 0, 0, 1]\n\npoprawne = sum(1 for prawda, pred in zip(y, y_pred) if prawda == pred)\naccuracy = poprawne / len(y)\nprint(f\"accuracy: {accuracy:.2%}\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-epochs",
    "name": "epochs / epoki (liczba przebiegów treningu)",
    "category": "Trenowanie modeli",
    "html": "<p>Liczba <strong>pełnych przejść</strong> algorytmu uczącego przez cały zbiór treningowy. Jedna epoka = model zobaczył każdy przykład treningowy dokładnie raz. Zbyt mało epok — model się nie douczy; zbyt dużo — ryzyko przeuczenia (overfitting).</p>",
    "example": "epochs = 5\nstrata_koncowa = None\n\nfor epoch in range(epochs):\n    strata_koncowa = 1.0 / (epoch + 1)  # symulacja malejacej straty\n    print(f\"Epoka {epoch+1}/{epochs}, strata: {strata_koncowa:.3f}\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-learning-rate",
    "name": "learning_rate / współczynnik uczenia",
    "category": "Trenowanie modeli",
    "html": "<p><strong>Współczynnik uczenia</strong> — hiperparametr kontrolujący wielkość kroku, o jaki model aktualizuje swoje wagi podczas uczenia. Zbyt duży — model „przeskakuje\" najlepsze rozwiązanie; zbyt mały — uczenie trwa bardzo długo.</p>",
    "example": "wartosc = 10.0\nlearning_rate = 0.3\ngradient = 4.0  # kierunek i sila \"bledu\"\n\nfor krok in range(5):\n    wartosc = wartosc - learning_rate * gradient\n    gradient = gradient * 0.5  # gradient maleje w miare zblizania sie do minimum\n    print(f\"Krok {krok+1}: wartosc = {wartosc:.3f}\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-loss",
    "name": "loss / strata (funkcja kosztu)",
    "category": "Trenowanie modeli",
    "html": "<p><strong>Funkcja straty</strong> (błędu) — liczba pokazująca, jak bardzo przewidywania modelu odbiegają od rzeczywistości. Im mniejsza wartość <code>loss</code>, tym lepiej model sobie radzi. Śledzenie <code>loss</code> epoka po epoce pokazuje, czy model faktycznie się uczy.</p>",
    "example": "epoki = [1, 2, 3, 4, 5]\nstraty = [0.452, 0.198, 0.087, 0.041, 0.0034568]\n\nfor epoch, loss in zip(epoki, straty):\n    print(f\"Epoka {epoch}: loss = {loss:.4e}\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-ctr",
    "name": "ctr / CTR / współczynnik klikalności",
    "category": "Metryki jakości",
    "html": "<p><strong>Click-Through Rate</strong> (współczynnik klikalności) — odsetek wyświetleń, które zakończyły się kliknięciem: <code>kliknięcia / wyświetlenia</code>. Standardowy wskaźnik skuteczności reklam i kampanii marketingowych, bardzo często spotykany też poza ML — w analizie danych biznesowych.</p>",
    "example": "wyswietlenia = 32000\nklikniecia = 48\nctr = klikniecia / wyswietlenia\nprint(f\"CTR: {ctr:.2%}\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-mask",
    "name": "mask / maska logiczna",
    "category": "Dane i cechy",
    "html": "<p><strong>Maska logiczna</strong> — tablica wartości <code>True</code>/<code>False</code> (tego samego kształtu co dane), używana do filtrowania lub zliczania elementów spełniających warunek. W NumPy <code>True</code> liczy się jak <code>1</code>, więc <code>np.sum(mask)</code> od razu daje liczbę spełnień warunku, a <code>dane[mask]</code> zwraca tylko pasujące elementy.</p>",
    "example": "import numpy as np\nceny = np.array([120, 450, 80, 600, 45])\nmask = ceny > 100\nprint(\"mask:\", mask)\nprint(\"przefiltrowane (ceny[mask]):\", ceny[mask])\nprint(\"liczba spelnien (suma mask):\", np.sum(mask))"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-val",
    "name": "val / wartość (lub zbiór walidacyjny)",
    "category": "Dane i cechy",
    "html": "<p><strong>val</strong> (od ang. <em>value</em> — wartość) — najczęściej ogólny, tymczasowy skrót na pojedynczą wartość, gdy kontekst jasno mówi, czym ona jest (np. w pętli, funkcji lambda). W Data Science/ML ten sam skrót ma też DRUGIE, częstsze znaczenie: od <em>validation</em> — zbiór walidacyjny, np. <code>X_val</code>, <code>y_val</code>, <code>val_loss</code>, <code>val_accuracy</code> (obok <code>train</code>/<code>test</code>). To znaczenie dominuje w kodzie modelowania.</p>",
    "example": "# val jako pojedyncza wartosc\nfor val in [10, 20, 30]:\n    print(f\"wartosc: {val}\")\n\n# val jako zbior walidacyjny (znaczenie dominujace w ML)\nX_train, X_val = [1,2,3,4], [5,6]\ny_train, y_val = [0,1,0,1], [1,0]\nprint(\"zbior walidacyjny X_val:\", X_val)"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-std",
    "name": "std / odchylenie standardowe",
    "category": "Statystyka",
    "html": "<p><strong>std</strong> (od ang. <em>standard deviation</em> — odchylenie standardowe) — miara rozrzutu danych wokół średniej. To nazwa metody w Pandas/NumPy (<code>.std()</code>), więc ta sama nazwa trafia też do zmiennych przechowujących wynik. W notacji matematycznej odpowiednikiem jest <code>sigma</code>/<code>σ</code>, a w SQL — funkcja <code>STDDEV()</code>.</p>",
    "example": "import pandas as pd\n\nceny = pd.Series([120, 450, 80, 600, 45])\nstd = ceny.std()\nprint(f\"odchylenie standardowe (std): {std:.2f}\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-mean",
    "name": "mean / avg / średnia arytmetyczna",
    "category": "Statystyka",
    "html": "<p><strong>mean</strong> (od ang. <em>mean</em> — średnia) i jego skrót <strong>avg</strong> (od <em>average</em>) — średnia arytmetyczna zbioru danych. <code>mean</code> dominuje w Pandas/NumPy (<code>.mean()</code>, <code>np.mean()</code>), natomiast <code>avg</code> jest częstszy w SQL (<code>AVG()</code>) i językach ogólnego przeznaczenia.</p>",
    "example": "import numpy as np\n\noceny = np.array([4, 5, 3, 5, 4])\nmean = np.mean(oceny)\nprint(f\"srednia (mean): {mean:.2f}\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-median",
    "name": "median / mediana",
    "category": "Statystyka",
    "html": "<p><strong>median</strong> (mediana) — wartość środkowa uporządkowanego zbioru danych, odporna na wartości odstające (w przeciwieństwie do <code>mean</code>). W Pandas/NumPy: <code>.median()</code> / <code>np.median()</code>.</p>",
    "example": "import numpy as np\n\npensje = np.array([3000, 3200, 3100, 50000, 2900])\nmedian = np.median(pensje)\nmean = np.mean(pensje)\nprint(f\"mediana: {median}, srednia: {mean:.0f}  (mediana odporna na wartosc odstajaca 50000)\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-var",
    "name": "var / wariancja (lub ogólnie: zmienna)",
    "category": "Statystyka",
    "html": "<p><strong>var</strong> — UWAGA, dwuznaczne: najczęściej oznacza <em>variance</em> (wariancję — kwadrat odchylenia standardowego, <code>.var()</code> w Pandas/NumPy), ale bywa też skrótem od ogólnego słowa <em>variable</em> (zmienna) w luźnym, opisowym kodzie. Kontekst (czy jest wynikiem obliczenia, czy kontenerem na dowolną wartość) rozstrzyga, o które znaczenie chodzi.</p>",
    "example": "import numpy as np\n\ndane = np.array([2, 4, 4, 4, 5, 5, 7, 9])\nvar = np.var(dane)\nstd = np.std(dane)\nprint(f\"wariancja (var): {var:.2f}, odchylenie std: {std:.2f}  (std = pierwiastek z var)\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-sigma-mu",
    "name": "sigma (σ) / mu (μ) / odchylenie standardowe i średnia",
    "category": "Statystyka",
    "html": "<p><strong>sigma</strong> (<code>σ</code>) i <strong>mu</strong> (<code>μ</code>) — greckie litery używane w notacji matematycznej/statystycznej jako odpowiedniki <code>std</code> (odchylenie standardowe) i <code>mean</code> (średnia), zwłaszcza przy opisie rozkładu normalnego <code>N(μ, σ)</code>. W kodzie pojawiają się głównie tam, gdzie autor chce być blisko wzoru matematycznego (np. <code>scipy.stats</code>).</p>",
    "example": "from scipy import stats\n\nmu = 100      # srednia rozkladu (odpowiednik 'mean')\nsigma = 15    # odchylenie standardowe (odpowiednik 'std')\nprawdopodobienstwo = stats.norm.cdf(115, loc=mu, scale=sigma)\nprint(f\"P(X <= 115) przy N(mu={mu}, sigma={sigma}) = {prawdopodobienstwo:.3f}\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-corr",
    "name": "corr / korelacja",
    "category": "Statystyka",
    "html": "<p><strong>corr</strong> (od ang. <em>correlation</em> — korelacja) — miara siły i kierunku zależności liniowej między dwiema zmiennymi (zakres od -1 do 1). Nazwa metody w Pandas (<code>.corr()</code>) i funkcji w SciPy (<code>stats.pearsonr()</code>).</p>",
    "example": "import pandas as pd\n\ndf = pd.DataFrame({\"reklama\": [100,200,300,400], \"sprzedaz\": [10,22,28,41]})\ncorr = df[\"reklama\"].corr(df[\"sprzedaz\"])\nprint(f\"korelacja (corr): {corr:.3f}\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-target-label",
    "name": "target / label / zmienna docelowa (etykieta)",
    "category": "Trenowanie modeli",
    "html": "<p><strong>target</strong> (zmienna docelowa) i <strong>label</strong> (etykieta) — nazwy dla kolumny/wartości, którą model ma przewidzieć (odpowiednik <code>y</code> w konwencji <code>X</code>/<code>y</code>). <code>label</code> częściej dotyczy klasyfikacji (kategorie), <code>target</code> jest bardziej uniwersalne (regresja i klasyfikacja).</p>",
    "example": "import pandas as pd\n\ndf = pd.DataFrame({\"wiek\": [25,40,35], \"kupil\": [0,1,1]})\ntarget = \"kupil\"\nX = df.drop(columns=[target])\ny = df[target]\nprint(f\"target/label: {target}, wartosci y: {list(y)}\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-sample-pop",
    "name": "sample / pop / próba i populacja",
    "category": "Statystyka",
    "html": "<p><strong>sample</strong> (próba) i <strong>pop</strong> (od <em>population</em> — populacja) — rozróżnienie kluczowe w statystyce: <code>pop</code> to CAŁY zbiór, który nas interesuje, <code>sample</code> to jego wylosowany podzbiór, na którym faktycznie liczymy statystyki (bo zbadanie całej populacji jest zwykle niemożliwe). Wpływa m.in. na wzór odchylenia standardowego (<code>ddof=0</code> dla populacji, <code>ddof=1</code> dla próby w NumPy/Pandas).</p>",
    "example": "import numpy as np\n\npopulacja = np.array([2,4,4,4,5,5,7,9])\nsample = np.random.default_rng(0).choice(populacja, size=4, replace=False)\nstd_pop = np.std(populacja, ddof=0)\nstd_sample = np.std(sample, ddof=1)\nprint(f\"std populacji: {std_pop:.2f}, std proby: {std_sample:.2f}\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-norm-scale",
    "name": "norm / scale / normalizacja i skalowanie",
    "category": "Dane i cechy",
    "html": "<p><strong>norm</strong> (normalizacja) i <strong>scale</strong> (skalowanie) — przekształcenie danych do wspólnego zakresu/rozkładu przed trenowaniem modelu (np. min-max do [0,1], albo standaryzacja Z-score). Nazwy pojawiają się jako zmienne (<code>X_scaled</code>, <code>X_norm</code>) i jako nazwy klas w scikit-learn (<code>StandardScaler</code>, <code>MinMaxScaler</code>, <code>normalize()</code>).</p>",
    "example": "import numpy as np\n\ndane = np.array([10, 20, 30, 40, 50])\nX_scaled = (dane - dane.min()) / (dane.max() - dane.min())  # min-max scaling do [0,1]\nprint(\"po skalowaniu (scale):\", X_scaled)"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-count-cnt",
    "name": "count / cnt / liczba wystąpień",
    "category": "Statystyka",
    "html": "<p><strong>count</strong> i skrócone <strong>cnt</strong> — liczba wystąpień/elementów spełniających warunek. <code>count</code> to też nazwa metody w Pandas (<code>.count()</code>, <code>value_counts()</code>) i funkcji agregującej SQL (<code>COUNT()</code>). Krótsze <code>cnt</code> pojawia się częściej w nazwach kolumn wynikowych po grupowaniu.</p>",
    "example": "import pandas as pd\n\ndf = pd.DataFrame({\"kategoria\": [\"A\",\"B\",\"A\",\"A\",\"B\"]})\ncount = df[\"kategoria\"].value_counts()\nprint(\"liczebnosc (count):\")\nprint(count)"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-self",
    "name": "self / bieżący obiekt (instancja)",
    "category": "Programowanie obiektowe",
    "html": "<p><strong>self</strong> — konwencjonalna (nie wymuszona przez język, ale powszechnie przestrzegana) nazwa pierwszego parametru każdej metody w klasie. Reprezentuje KONKRETNY obiekt, na którym metoda została wywołana — dzięki niemu metoda ma dostęp do atrybutów tego konkretnego obiektu (<code>self.weight</code>, nie \"jakiejś wagi w ogóle\"). Python przekazuje go automatycznie przy wywołaniu <code>obiekt.metoda()</code> — nie podaje się go jawnie przy wywołaniu, tylko przy definicji metody.</p>",
    "example": "class Zwierze:\n    def __init__(self, gatunek, waga):\n        self.gatunek = gatunek\n        self.waga = waga\n\n    def opisz(self):\n        print(f\"{self.gatunek} wazy {self.waga} kg\")\n\npies = Zwierze(\"pies\", 10)\nkot = Zwierze(\"kot\", 4)\npies.opisz()  # self = pies wewnatrz tego wywolania\nkot.opisz()   # self = kot wewnatrz tego wywolania"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-czy-prefix",
    "name": "czy_ / prefiks pytania logicznego (bool)",
    "category": "Konwencje nazewnictwa",
    "html": "<p><strong>czy_</strong> — polski odpowiednik angielskiego prefiksu <code>is_</code>/<code>has_</code>: sygnalizuje w samej nazwie, że zmienna przechowuje wartość logiczną (<code>True</code>/<code>False</code>), np. <code>czy_pada</code>, <code>czy_drogi</code>, <code>czy_poza_kolem</code>. Dzięki temu w kodzie od razu widać, że zmiennej można użyć wprost w <code>if</code>, bez porównywania jej do czegokolwiek (<code>if czy_pada:</code>, nie <code>if czy_pada == True:</code>).</p>",
    "example": "temperatura = 8.5\nwiatr_kmh = 22\nczy_pada = True\n\nczy_zimno = temperatura < 10\nczy_wietrznie = wiatr_kmh > 20\n\nif czy_pada and czy_wietrznie:\n    print(\"Zla pogoda na spacer\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-config-progi",
    "name": "config / progi — słownik ustawień lub progów",
    "category": "Konwencje nazewnictwa",
    "html": "<p><strong>config</strong> (od ang. <em>configuration</em>) i polskie <strong>progi</strong> — konwencja przechowywania stałych/parametrów sterujących logiką programu w jednym słowniku, zamiast rozrzucania ich po pojedynczych zmiennych. Ułatwia to zmianę parametrów w jednym miejscu i czytelnie oddziela \"dane wejściowe\" od \"reguł biznesowych\" (np. progów akceptacji, minimów, limitów).</p>",
    "example": "progi = {\n    \"delivery_min\": 0.85,\n    \"ctr_min\": 0.012,\n    \"budget_warning\": 1000.0\n}\n\ndelivery = 0.90\nif delivery >= progi[\"delivery_min\"]:\n    print(\"Kampania dostarczona zgodnie z planem\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-valid-invalid",
    "name": "valid_ / invalid_ — prefiks przefiltrowanego podzbioru",
    "category": "Konwencje nazewnictwa",
    "html": "<p><strong>valid_</strong> / <strong>invalid_</strong> (poprawne / błędne) — para list lub zbiorów, gdzie oryginalna kolekcja jest rozdzielana na dwie części na podstawie warunku walidacji (np. <code>valid_orders</code> / <code>invalid_orders</code>). To bardzo częsty wzorzec przy czyszczeniu danych: zamiast wyrzucać błędne rekordy w milczeniu, zbiera się je osobno — dzięki temu można je później sprawdzić, zaraportować, albo policzyć procent odrzuconych.</p>",
    "example": "orders = [120.0, -50.0, 80.0, 200.0, 15.0]\n\nvalid_orders = []\ninvalid_orders = []\n\nfor cena in orders:\n    if cena > 0:\n        valid_orders.append(cena)\n    else:\n        invalid_orders.append(cena)\n\nprint(f\"Poprawne: {len(valid_orders)}, bledne: {len(invalid_orders)}\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-unit-suffix",
    "name": "_ms / _kmh / _usd — sufiks jednostki w nazwie",
    "category": "Konwencje nazewnictwa",
    "html": "<p>Dopisanie jednostki na końcu nazwy zmiennej (<code>reaction_times_ms</code> — milisekundy, <code>wiatr_kmh</code> — km/h, <code>cena_usd</code> — dolary) to prosta, ale bardzo skuteczna konwencja zapobiegająca pomyłkom. Bez tego łatwo przypadkiem zsumować sekundy z milisekundami albo złotówki z dolarami — kompilator/interpreter tego nie wyłapie, bo liczby są liczbami niezależnie od jednostki. Sufiks jednostki sprawia, że błąd widać już na pierwszy rzut oka.</p>",
    "example": "czas_ms = 1500       # milisekundy\nczas_s = czas_ms / 1000  # sekundy - konwersja jest jawna i widoczna w nazwie\n\ncena_usd = 19.99\nkurs_usd_pln = 4.02\ncena_pln = cena_usd * kurs_usd_pln\nprint(f\"{czas_s} s, {cena_pln:.2f} PLN\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-n",
    "name": "n / liczba (count, rozmiar próby)",
    "category": "Konwencje nazewnictwa",
    "html": "<p><strong>n</strong> — jednoliterowy, ale powszechnie rozumiany skrót na \"liczbę czegoś\": liczbę powtórzeń, rozmiar próby statystycznej, liczbę elementów. Akceptowalny mimo ogólnej zasady \"opisowe nazwy\", bo <code>n</code> ma ugruntowane, jednoznaczne znaczenie w matematyce/statystyce (rozmiar próby) i programowaniu (licznik pętli/powtórzeń).</p>",
    "example": "n = 1_000_000\nlista = list(range(n))\nprint(f\"Wygenerowano {n} elementow\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-counter",
    "name": "counter / licznik",
    "category": "Programowanie obiektowe",
    "html": "<p><strong>counter</strong> (licznik) — zmienna zliczająca wystąpienia czegoś, często jako atrybut KLASY (nie pojedynczego obiektu), dzięki czemu jest współdzielona przez wszystkie instancje i rośnie przy każdym utworzeniu nowego obiektu (<code>Klasa.counter</code>). Częsty sposób śledzenia \"ile obiektów tej klasy powstało\".</p>",
    "example": "class Zwierze:\n    counter = 0  # atrybut klasy - wspolny dla wszystkich obiektow\n\n    def __init__(self, gatunek):\n        self.gatunek = gatunek\n        Zwierze.counter += 1\n\npies = Zwierze(\"pies\")\nkot = Zwierze(\"kot\")\nprint(\"Liczba stworzonych zwierzat:\", Zwierze.counter)"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-netto-brutto",
    "name": "netto / brutto — cena bez i z podatkiem",
    "category": "Dane i cechy",
    "html": "<p><strong>netto</strong> / <strong>brutto</strong> — polska konwencja biznesowa/księgowa: <code>netto</code> to kwota BEZ podatku VAT, <code>brutto</code> to kwota PO doliczeniu VAT (<code>brutto = netto * (1 + stawka_vat)</code>). W kodzie anglojęzycznym odpowiednikiem są <code>net_price</code> / <code>gross_price</code>. Bardzo częsty wzorzec w danych sprzedażowych/finansowych.</p>",
    "example": "vat_rate = 0.23\nceny_netto = [24.90, 59.00, 120.00]\nceny_brutto = [round(cena * (1 + vat_rate), 2) for cena in ceny_netto]\nprint(\"netto:\", ceny_netto)\nprint(\"brutto:\", ceny_brutto)"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-dane",
    "name": "dane / data — ogólna nazwa zbioru wejściowego",
    "category": "Dane i cechy",
    "html": "<p><strong>dane</strong> (ang. <code>data</code>) — najbardziej generyczna, uniwersalna nazwa parametru/zmiennej reprezentującej \"jakiś zbiór danych wejściowych\", używana zwłaszcza w małych funkcjach pomocniczych, gdzie nie warto wymyślać bardziej opisowej nazwy, bo funkcja ma działać dla dowolnej kolekcji liczb (np. <code>oblicz_srednia(dane)</code>). W większych, bardziej złożonych funkcjach lepiej używać bardziej opisowej nazwy (np. <code>temperatury</code>, <code>ceny</code>).</p>",
    "example": "def oblicz_srednia(dane):\n    return sum(dane) / len(dane)\n\ndef oblicz_zakres(dane):\n    return max(dane) - min(dane)\n\ntemperatury = [18.4, 19.1, 20.0, 18.7]\nprint(\"srednia:\", oblicz_srednia(temperatury))\nprint(\"zakres:\", oblicz_zakres(temperatury))"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-df",
    "name": "df / DataFrame — tabela danych Pandas",
    "category": "Dane i cechy",
    "html": "<p><strong>df</strong> (skrót od <em>DataFrame</em>) — najpowszechniejsza nazwa zmiennej w całym ekosystemie Pandas. Oznacza dwuwymiarową tabelę danych z nazwanymi kolumnami (jak arkusz kalkulacyjny). Gdy w kodzie jest więcej niż jedna tabela, zwykle dopisuje się do <code>df</code> opisowy przyrostek (np. <code>games_df</code>, <code>df_clean</code>), zamiast trzymać się gołego <code>df</code> wszędzie.</p>",
    "example": "import pandas as pd\n\ndf = pd.DataFrame({\"produkt\": [\"A\", \"B\", \"C\"], \"cena\": [10, 20, 15]})\nprint(df.head())\nprint(\"ksztalt (wiersze, kolumny):\", df.shape)"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-series",
    "name": "series / Series — pojedyncza kolumna/wektor Pandas",
    "category": "Dane i cechy",
    "html": "<p><strong>series</strong> — jednowymiarowy, indeksowany wektor danych z Pandas (odpowiednik pojedynczej kolumny <code>DataFrame</code>, albo samodzielny obiekt). Wybranie jednej kolumny z <code>df</code> (<code>df[\"kolumna\"]</code>) zwraca właśnie obiekt <code>Series</code>. W przeciwieństwie do zwykłej listy, <code>Series</code> ma własny indeks i metody statystyczne (<code>.mean()</code>, <code>.std()</code> itd.) wbudowane.</p>",
    "example": "import pandas as pd\n\ndf = pd.DataFrame({\"cena\": [10, 20, 15, 30]})\nseries = df[\"cena\"]\nprint(type(series))\nprint(\"srednia (metoda wbudowana w Series):\", series.mean())"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-axis",
    "name": "axis / oś (kierunek operacji)",
    "category": "Dane i cechy",
    "html": "<p><strong>axis</strong> — parametr w NumPy/Pandas określający KIERUNEK, w którym wykonywana jest operacja na danych wielowymiarowych. <code>axis=0</code> oznacza działanie \"w dół\" (po wierszach, wynik per KOLUMNA), <code>axis=1</code> oznacza działanie \"w bok\" (po kolumnach, wynik per WIERSZ). To jeden z najczęściej mylonych parametrów — warto zawsze sprawdzić kształt wyniku, jeśli nie masz pewności.</p>",
    "example": "import numpy as np\n\nmacierz = np.array([[1, 2, 3], [4, 5, 6]])\nprint(\"suma kolumn (axis=0):\", macierz.sum(axis=0))\nprint(\"suma wierszy (axis=1):\", macierz.sum(axis=1))"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-dtype",
    "name": "dtype / typ danych tablicy",
    "category": "Dane i cechy",
    "html": "<p><strong>dtype</strong> (od ang. <em>data type</em>) — atrybut/parametr określający JEDNOLITY typ danych przechowywanych w tablicy NumPy lub kolumnie Pandas (np. <code>int64</code>, <code>float64</code>, <code>object</code>). W przeciwieństwie do zwykłej listy Pythona, wszystkie elementy tablicy NumPy MUSZĄ mieć ten sam <code>dtype</code> — to właśnie umożliwia szybkie, wektorowe obliczenia.</p>",
    "example": "import numpy as np\n\ntablica = np.array([10, 20, 30])\nprint(\"dtype:\", tablica.dtype)\n\ntablica_float = np.array([10, 20, 30], dtype=np.float64)\nprint(\"dtype po wymuszeniu:\", tablica_float.dtype)"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-rng",
    "name": "rng / generator liczb losowych",
    "category": "Dane i cechy",
    "html": "<p><strong>rng</strong> (od ang. <em>random number generator</em>) — nowoczesna konwencja NumPy: zamiast globalnego <code>np.random.seed()</code>, tworzy się osobny obiekt generatora (<code>np.random.default_rng(seed)</code>) i wywołuje na nim metody losujące. Dzięki temu różne części kodu mogą mieć NIEZALEŻNE od siebie źródła losowości, co jest bezpieczniejsze przy powtarzalności eksperymentów.</p>",
    "example": "import numpy as np\n\nrng = np.random.default_rng(42)  # 42 = ziarno (seed) - zapewnia powtarzalnosc\nliczby = rng.integers(0, 100, size=5)\nprint(\"wylosowane liczby:\", liczby)"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-query",
    "name": "query / zapytanie SQL",
    "category": "Bazy danych i SQL",
    "html": "<p><strong>query</strong> — standardowa nazwa zmiennej przechowującej tekst zapytania SQL (jako zwykły napis w Pythonie), zanim zostanie wykonane przez połączenie z bazą danych. Trzymanie zapytania w osobnej zmiennej (zamiast wklejania go bezpośrednio) ułatwia debugowanie — można je wtedy po prostu wypisać (<code>print(query)</code>) przed wykonaniem.</p>",
    "example": "query = \"\"\"\n    SELECT platform, COUNT(*) AS liczba_gier\n    FROM games\n    GROUP BY platform\n    ORDER BY liczba_gier DESC\n\"\"\"\nprint(query)\n# wynik = pd.read_sql(query, conn)"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-conn",
    "name": "conn / połączenie z bazą danych",
    "category": "Bazy danych i SQL",
    "html": "<p><strong>conn</strong> (skrót od <em>connection</em>) — obiekt reprezentujący aktywne połączenie z bazą danych (np. SQLite, PostgreSQL). Przez ten obiekt wykonuje się zapytania (<code>pd.read_sql(query, conn)</code>) i zarządza transakcjami. Połączenie warto zamykać po zakończeniu pracy (<code>conn.close()</code>) albo używać go w bloku <code>with</code>.</p>",
    "example": "import sqlite3\nimport pandas as pd\n\nconn = sqlite3.connect(\"baza.db\")\nwynik = pd.read_sql(\"SELECT * FROM games LIMIT 5\", conn)\nconn.close()"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-clean-raw",
    "name": "_clean / _raw — sufiks etapu przetworzenia danych",
    "category": "Konwencje nazewnictwa",
    "html": "<p><strong>_clean</strong> (oczyszczone) i <strong>_raw</strong> (surowe) — sufiksy pokazujące w SAMEJ nazwie, na którym etapie przetwarzania jest dany zbiór danych (np. <code>games_df</code> → <code>games_clean</code>). Zamiast nadpisywać oryginalny <code>DataFrame</code>, tworzy się nową zmienną z opisowym sufiksem — dzięki temu surowe dane wciąż są dostępne do porównania/debugowania, a w nazwie widać co dokładnie zawiera dana zmienna.</p>",
    "example": "import pandas as pd\n\ngames_raw = pd.DataFrame({\"rok\": [2005, None, 2010], \"gatunek\": [\"RPG\", \"Akcja\", None]})\ngames_clean = games_raw.dropna()\nprint(\"surowe:\", len(games_raw), \"wierszy | oczyszczone:\", len(games_clean), \"wierszy\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-summary-suffix",
    "name": "_summary — sufiks wyniku agregacji/grupowania",
    "category": "Konwencje nazewnictwa",
    "html": "<p><strong>_summary</strong> (podsumowanie) — sufiks oznaczający, że zmienna jest WYNIKIEM agregacji lub grupowania (np. <code>genre_summary</code>, <code>platform_summary</code>), a nie surowymi danymi źródłowymi. Odróżnia to jednym spojrzeniem \"tabelę ze szczegółowymi rekordami\" od \"tabeli z policzonymi statystykami per grupa\" — obie mogą swobodnie współistnieć w tym samym notatniku bez pomyłek.</p>",
    "example": "import pandas as pd\n\ngames_df = pd.DataFrame({\"gatunek\": [\"RPG\", \"RPG\", \"Akcja\"], \"sprzedaz\": [10, 15, 8]})\ngenre_summary = games_df.groupby(\"gatunek\")[\"sprzedaz\"].sum()\nprint(genre_summary)"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-fig-ax",
    "name": "fig / ax — obiekty wykresu Matplotlib",
    "category": "Dane i cechy",
    "html": "<p><strong>fig</strong> (od ang. <em>figure</em>) i <strong>ax</strong> (od <em>axes</em>) — dwa podstawowe obiekty w Matplotlib, zwracane razem przez <code>plt.subplots()</code>. <code>fig</code> to całe \"płótno\" (może zawierać wiele wykresów), <code>ax</code> to KONKRETNY pojedynczy wykres na tym płótnie, na którym wywołuje się metody rysujące (<code>ax.plot()</code>, <code>ax.set_title()</code> itd.). To zdecydowanie zalecany sposób pracy z Matplotlib zamiast globalnego <code>plt.plot()</code>.</p>",
    "example": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot([1, 2, 3], [10, 20, 15])\nax.set_title(\"Przykladowy wykres\")\nax.set_xlabel(\"X\")\nplt.show()"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-axes-plural",
    "name": "axes — wiele wykresów naraz (siatka subplotów)",
    "category": "Dane i cechy",
    "html": "<p><strong>axes</strong> (liczba mnoga od <code>ax</code>) — gdy <code>plt.subplots(wiersze, kolumny)</code> tworzy WIĘCEJ niż jeden wykres naraz, drugi zwracany element to nie pojedynczy <code>ax</code>, tylko tablica obiektów <code>ax</code> — jeden na każde pole siatki. Odróżnienie liczby pojedynczej (<code>ax</code>) od mnogiej (<code>axes</code>) w nazwie od razu mówi, czy kod obsługuje jeden wykres, czy całą siatkę.</p>",
    "example": "import matplotlib.pyplot as plt\n\nfig, axes = plt.subplots(1, 2, figsize=(10, 4))\naxes[0].plot([1, 2, 3], [1, 4, 9])\naxes[0].set_title(\"Wykres 1\")\naxes[1].bar([\"A\", \"B\"], [5, 8])\naxes[1].set_title(\"Wykres 2\")\nplt.show()"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-bins",
    "name": "bins / liczba przedziałów histogramu",
    "category": "Statystyka",
    "html": "<p><strong>bins</strong> (przedziały/kubełki) — parametr określający, na ile przedziałów podzielić zakres danych przy rysowaniu histogramu (<code>ax.hist(dane, bins=20)</code>) albo liczeniu rozkładu częstości. Zbyt mało przedziałów ukrywa strukturę danych, zbyt dużo wprowadza szum — reguła <strong>Freedmana-Diaconisa</strong> to jeden ze sposobów dobrania rozsądnej liczby <code>bins</code> automatycznie na podstawie rozrzutu danych (IQR).</p>",
    "example": "import numpy as np\nimport matplotlib.pyplot as plt\n\nrng = np.random.default_rng(0)\ndane = rng.normal(loc=100, scale=15, size=500)\n\nfig, ax = plt.subplots()\nax.hist(dane, bins=20)\nplt.show()"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-n-k-p",
    "name": "n / k / p — parametry rozkładu dwumianowego",
    "category": "Statystyka",
    "html": "<p><strong>n</strong>, <strong>k</strong>, <strong>p</strong> — standardowe oznaczenia parametrów rozkładu dwumianowego (binomialnego), wprost z notacji matematycznej: <code>n</code> to liczba niezależnych prób/eksperymentów, <code>k</code> to liczba sukcesów, o którą pytamy, <code>p</code> to prawdopodobieństwo sukcesu w POJEDYNCZEJ próbie. Te same litery pojawiają się zarówno w ręcznych obliczeniach (wzór dwumianowy), jak i jako argumenty funkcji <code>scipy.stats.binom</code>.</p>",
    "example": "from scipy import stats\n\nn = 10   # liczba prob\nk = 3    # interesujaca nas liczba sukcesow\np = 0.2  # prawdopodobienstwo sukcesu w jednej probie\n\nprawdopodobienstwo = stats.binom.pmf(k, n, p)\nprint(f\"P(X={k}) przy n={n}, p={p}: {prawdopodobienstwo:.4f}\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-lambda-suffix",
    "name": "lambda_ — parametr tempa rozkładu Poissona",
    "category": "Statystyka",
    "html": "<p><strong>lambda_</strong> (z podkreślnikiem na końcu!) — odpowiednik greckiej litery <code>λ</code> ze wzoru rozkładu Poissona (średnia liczba zdarzeń w jednostce czasu/przestrzeni). Podkreślnik jest konieczny, bo <code>lambda</code> BEZ niego to słowo zarezerwowane w Pythonie (służy do definiowania funkcji anonimowych) i nie może być nazwą zmiennej. To częsty, praktyczny przykład unikania konfliktu ze słowem kluczowym przez dopisanie <code>_</code> na końcu.</p>",
    "example": "from scipy import stats\n\nlambda_ = 4.5  # srednia liczba zgloszen na godzine\nk = 6          # interesujaca nas liczba zgloszen\n\nprawdopodobienstwo = stats.poisson.pmf(k, lambda_)\nprint(f\"P(X={k}) przy lambda={lambda_}: {prawdopodobienstwo:.4f}\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-iqr",
    "name": "iqr / rozstęp międzykwartylowy",
    "category": "Statystyka",
    "html": "<p><strong>iqr</strong> (od ang. <em>interquartile range</em>) — różnica między trzecim a pierwszym kwartylem (<code>Q3 - Q1</code>), czyli rozpiętość \"środkowych\" 50% danych. Odporna na wartości odstające miara rozrzutu (podobnie jak mediana jest odporna na odstające wartości w przeciwieństwie do średniej). Używana też do wykrywania outlierów (wartości poza <code>Q1 - 1.5*iqr</code> / <code>Q3 + 1.5*iqr</code> uznaje się za odstające) i do reguły Freedmana-Diaconisa przy doborze <code>bins</code>.</p>",
    "example": "import numpy as np\n\ndane = np.array([12, 15, 14, 10, 100, 13, 11, 16])\nq1 = np.percentile(dane, 25)\nq3 = np.percentile(dane, 75)\niqr = q3 - q1\nprint(f\"Q1={q1}, Q3={q3}, IQR={iqr}\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-recznie-scipy-suffix",
    "name": "_recznie / _scipy — porównanie obliczeń własnych z biblioteką",
    "category": "Konwencje nazewnictwa",
    "html": "<p><strong>_recznie</strong> / <strong>_scipy</strong> (lub inny <code>_biblioteka</code>) — sufiks pokazujący, że dana wartość została policzona DWOMA sposobami: raz \"ręcznie\" (bezpośrednio ze wzoru matematycznego), raz przez gotową funkcję biblioteczną — po to, żeby porównać wyniki i upewnić się, że wzór został zaimplementowany poprawnie. Częsty wzorzec dydaktyczny przy nauce statystyki: najpierw licz sam, potem zweryfikuj biblioteką.</p>",
    "example": "import math\nfrom scipy import stats\n\nn, k, p = 10, 3, 0.2\n\np_binom_recznie = math.comb(n, k) * (p ** k) * ((1 - p) ** (n - k))\np_binom_scipy = stats.binom.pmf(k, n, p)\n\nprint(f\"recznie: {p_binom_recznie:.6f}, scipy: {p_binom_scipy:.6f}\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-by-suffix",
    "name": "_by_X — sufiks wyniku pogrupowanego wg kategorii",
    "category": "Konwencje nazewnictwa",
    "html": "<p><strong>_by_</strong> (dosłownie: \"wg\") — bardzo czytelny wzorzec nazywania wyniku agregacji: <code>&lt;co liczymy&gt;_by_&lt;wg czego grupujemy&gt;</code>, np. <code>sales_by_branch</code> (sprzedaż wg oddziału), <code>average_sale_by_customer_type</code> (średnia sprzedaż wg typu klienta). Sama nazwa mówi jednoznacznie, jaka jest jednostka wyniku (słownik/tabela z jednym wpisem na grupę) i według czego dane są pogrupowane — bez zaglądania w kod.</p>",
    "example": "transakcje = [\n    {\"oddzial\": \"A\", \"sprzedaz\": 120},\n    {\"oddzial\": \"B\", \"sprzedaz\": 90},\n    {\"oddzial\": \"A\", \"sprzedaz\": 80},\n]\n\nsales_by_branch = {}\nfor t in transakcje:\n    oddzial = t[\"oddzial\"]\n    sales_by_branch[oddzial] = sales_by_branch.get(oddzial, 0) + t[\"sprzedaz\"]\n\nprint(\"sprzedaz wg oddzialu:\", sales_by_branch)"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-pascalcase-class",
    "name": "PascalCase (klasa) / snake_case (instancja)",
    "category": "Programowanie obiektowe",
    "html": "<p>Konwencja rozróżniająca w samej PISOWNI klasę od jej konkretnego egzemplarza: nazwa KLASY zaczyna każdy wyraz wielką literą i nie ma podkreśleń (<code>SalesReport</code>, <code>PascalCase</code>), a nazwa ZMIENNEJ przechowującej obiekt tej klasy jest pisana małymi literami z podkreśleniami (<code>sales_report</code>, <code>snake_case</code>) — dokładnie jak zwykła zmienna. Dzięki tej różnicy w kodzie od razu widać, czy dany identyfikator to \"przepis\" (klasa), czy \"gotowy produkt\" (obiekt).</p>",
    "example": "class SalesReport:  # PascalCase - to jest KLASA (przepis)\n    def __init__(self, total_sales):\n        self.total_sales = total_sales\n\nsales_report = SalesReport(1500)  # snake_case - to jest OBIEKT (instancja)\nprint(type(SalesReport))\nprint(type(sales_report))"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-total-average-min-max-prefix",
    "name": "total_ / average_ / min_ / max_ — prefiks nazwanej metryki",
    "category": "Konwencje nazewnictwa",
    "html": "<p>Prefiksy <strong>total_</strong> (suma), <strong>average_</strong> (średnia), <strong>min_</strong> / <strong>max_</strong> (skrajne wartości) dopisane przed nazwą konkretnej wielkości biznesowej (np. <code>total_sales</code>, <code>average_rating</code>, <code>min_sale</code>, <code>max_sale</code>) — od razu mówią, JAKĄ operację agregującą wykonano i NA CZYM. To rozwinięcie ogólnej idei <code>sum</code>/<code>mean</code>/<code>min</code>/<code>max</code> na konkretne, nazwane metryki w raportach analitycznych, gdzie takich zagregowanych wartości jest zwykle wiele naraz.</p>",
    "example": "sprzedaze = [120.0, 340.5, 89.0, 560.0, 210.0]\n\ntotal_sales = sum(sprzedaze)\naverage_sale = total_sales / len(sprzedaze)\nmin_sale = min(sprzedaze)\nmax_sale = max(sprzedaze)\n\nprint(f\"suma: {total_sales}, srednia: {average_sale:.2f}, min: {min_sale}, max: {max_sale}\")"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-unique-prefix",
    "name": "unique_ — prefiks zbioru/liczby unikalnych wartości",
    "category": "Konwencje nazewnictwa",
    "html": "<p><strong>unique_</strong> (unikalne) — prefiks dla zmiennej przechowującej ZBIÓR odrębnych wartości danej kolumny (np. <code>unique_branches</code>, <code>unique_customer_types</code>), zwykle budowany przez przepuszczenie kolumny przez <code>set()</code>. Bardzo częsty pierwszy krok eksploracji nowych danych — zanim policzy się cokolwiek per kategoria, trzeba wiedzieć, jakie kategorie w ogóle występują.</p>",
    "example": "transakcje = [\n    {\"oddzial\": \"A\"}, {\"oddzial\": \"B\"}, {\"oddzial\": \"A\"}, {\"oddzial\": \"C\"},\n]\n\nunique_branches = {t[\"oddzial\"] for t in transakcje}\nbranch_count = len(unique_branches)\nprint(\"unikalne oddzialy:\", unique_branches)\nprint(\"liczba oddzialow:\", branch_count)"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-mismatch-count",
    "name": "_mismatch_count — sufiks wykrytych niezgodności",
    "category": "Konwencje nazewnictwa",
    "html": "<p><strong>_mismatch_count</strong> (liczba niezgodności) — zmienna licząca, ile razy dwie powiązane ze sobą wartości NIE zgadzają się ze sobą tak, jak matematycznie powinny (np. <code>cogs_mismatch_count</code> — ile razy <code>cena * ilość</code> nie zgadza się z zapisanym kosztem). To wzorzec kontroli spójności/jakości danych: zamiast zakładać, że dane są poprawne, jawnie sprawdza się to i liczy wyjątki — najlepiej z <code>math.isclose()</code> zamiast <code>==</code> przy liczbach zmiennoprzecinkowych.</p>",
    "example": "import math\n\nrekordy = [\n    {\"cena\": 10.0, \"ilosc\": 3, \"koszt_zapisany\": 30.0},\n    {\"cena\": 5.0, \"ilosc\": 2, \"koszt_zapisany\": 11.0},  # niezgodnosc!\n]\n\nkoszt_mismatch_count = 0\nfor r in rekordy:\n    koszt_obliczony = r[\"cena\"] * r[\"ilosc\"]\n    if not math.isclose(koszt_obliczony, r[\"koszt_zapisany\"]):\n        koszt_mismatch_count += 1\n\nprint(\"liczba niezgodnosci:\", koszt_mismatch_count)"
  },
  {
    "tab": "zmienne",
    "type": "variable",
    "id": "var-same-top-prefix",
    "name": "same_top_X — czy dwa \"zwycięzcy\" się pokrywają",
    "category": "Konwencje nazewnictwa",
    "html": "<p><strong>same_top_X</strong> — zmienna logiczna sprawdzająca, czy \"zwycięzca\" wg jednego kryterium (np. <code>best_product_line_by_sales</code>) to ten sam element, co \"zwycięzca\" wg innego kryterium (np. <code>best_product_line_by_rating</code>). Częste i ciekawe pytanie analityczne: czy najlepiej sprzedający się produkt to też ten najlepiej oceniany — czy to dwie różne rzeczy.</p>",
    "example": "best_by_sales = \"Elektronika\"\nbest_by_rating = \"Dom\"\n\nsame_top_category = best_by_sales == best_by_rating\nprint(f\"Najlepiej sprzedajaca sie i najwyzej oceniana kategoria to to samo: {same_top_category}\")"
  }
,
{
  "tab": "zmienne",
  "type": "variable",
  "id": "var-mae-mse-rmse",
  "name": "MAE / MSE / RMSE — metryki błędu regresji",
  "category": "Metryki jakości",
  "html": "<p><strong>MAE</strong> (Mean Absolute Error) — średnia wartość bezwzględna błędów, w tej samej jednostce co target. <strong>MSE</strong> (Mean Squared Error) — średnia kwadratów błędów, silniej karze duże pomyłki. <strong>RMSE</strong> — pierwiastek z MSE, wraca do jednostki targetu.</p>",
  "example": "y_true = [3.0, 2.5, 4.0]\ny_pred = [2.8, 2.6, 3.5]\n\nerrors = [t - p for t, p in zip(y_true, y_pred)]\nmae = sum(abs(e) for e in errors) / len(errors)\nmse = sum(e**2 for e in errors) / len(errors)\nprint(f\"MAE: {mae:.3f}, MSE: {mse:.3f}\")"
},
{
  "tab": "zmienne",
  "type": "variable",
  "id": "var-baseline",
  "name": "baseline / model odniesienia",
  "category": "Trenowanie modeli",
  "html": "<p><strong>Baseline</strong> to prosta reguła odniesienia (np. zawsze przewiduj średnią z treningu), względem której ocenia się, czy właściwy model rzeczywiście coś poprawia.</p>",
  "example": "y_train = [1.8, 2.9, 1.4, 2.2]\nbaseline_value = sum(y_train) / len(y_train)\nprint(f\"baseline zawsze przewiduje: {baseline_value:.3f}\")"
},
{
  "tab": "zmienne",
  "type": "variable",
  "id": "var-gradient",
  "name": "gradient / nachylenie funkcji błędu",
  "category": "Trenowanie modeli",
  "html": "<p><strong>Gradient</strong> funkcji błędu względem parametru mówi, czy zwiększenie parametru zwiększa czy zmniejsza błąd. Aktualizacja <code>parametr = parametr - learning_rate * gradient</code> to jeden krok gradient descent.</p>",
  "example": "weight = -1.0\ngradient = 4.0\nlearning_rate = 0.1\nweight = weight - learning_rate * gradient\nprint(f\"nowy weight: {weight:.3f}\")"
},
{
  "tab": "zmienne",
  "type": "variable",
  "id": "var-hiperparametr-parametr",
  "name": "hiperparametr vs parametr",
  "category": "Trenowanie modeli",
  "html": "<p><strong>Parametr</strong> to wartość wyuczona przez model podczas <code>fit()</code> (np. współczynniki regresji). <strong>Hiperparametr</strong> to ustawienie wybrane przed uruchomieniem uczenia (np. <code>learning_rate</code>, <code>n_clusters</code>) — model go nie uczy się sam.</p>",
  "example": "learning_rate = 0.1  # hiperparametr: wybrany z gory\n# coef_ po model.fit(...) to juz parametr wyuczony przez model"
},
{
  "tab": "zmienne",
  "type": "variable",
  "id": "var-overfitting-underfitting",
  "name": "overfitting / underfitting",
  "category": "Trenowanie modeli",
  "html": "<p><strong>Underfitting</strong> (niedouczenie) — model ma duży błąd zarówno na treningu, jak i na nowych danych. <strong>Overfitting</strong> (przeuczenie) — model bardzo dobrze wypada na treningu, ale wyraźnie gorzej na nowych danych.</p>",
  "example": "blad_trening = 0.42\nblad_test = 0.44   # male roznice -> generalizuje dobrze\n# blad_trening = 0.05, blad_test = 0.51 -> to byłby overfitting"
},
{
  "tab": "zmienne",
  "type": "variable",
  "id": "var-cross-validation",
  "name": "cross-validation / walidacja krzyżowa",
  "category": "Trenowanie modeli",
  "html": "<p><strong>Cross-validation</strong> polega na wielokrotnej ocenie modelu na różnych podziałach danych (np. k-fold). Wyniki podsumowuje się średnią i odchyleniem standardowym, zamiast polegać na jednym podziale train/test.</p>",
  "example": "wyniki_fold = [0.82, 0.79, 0.85, 0.81, 0.80]\nsrednia = sum(wyniki_fold) / len(wyniki_fold)\nprint(f\"srednia dokladnosc CV: {srednia:.3f}\")"
},
{
  "tab": "zmienne",
  "type": "variable",
  "id": "var-data-leakage",
  "name": "data leakage / wyciek informacji",
  "category": "Trenowanie modeli",
  "html": "<p><strong>Data leakage</strong> występuje, gdy model podczas treningu dostaje informację niedostępną w rzeczywistym momencie predykcji, albo pochodzącą ze zbioru testowego/walidacyjnego — np. dopasowanie <code>StandardScaler</code> na całych danych przed podziałem train/test.</p>",
  "example": "# ZLE (wyciek): scaler.fit(X) na calym X przed podzialem\n# DOBRZE: scaler.fit(X_train) tylko na treningu, potem scaler.transform(X_test)"
},
{
  "tab": "zmienne",
  "type": "variable",
  "id": "var-pipeline-standardscaler",
  "name": "pipeline / StandardScaler",
  "category": "Trenowanie modeli",
  "html": "<p><strong>Pipeline</strong> (<code>make_pipeline</code>) łączy kilka kroków przetwarzania (np. <code>StandardScaler</code> + model) w jeden obiekt uczący się i przewidujący jako całość. <strong>StandardScaler</strong> standaryzuje cechy (średnia 0, odchylenie 1), dopasowany zawsze tylko na danych treningowych.</p>",
  "example": "from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\npipeline = make_pipeline(StandardScaler(), LogisticRegression())\npipeline.fit(X_train, y_train)"
},
{
  "tab": "zmienne",
  "type": "variable",
  "id": "var-confusion-matrix-precision-recall",
  "name": "confusion matrix / precision / recall",
  "category": "Metryki jakości",
  "html": "<p><strong>Confusion matrix</strong> zestawia klasy rzeczywiste z przewidzianymi (TP, TN, FP, FN). <strong>Precision</strong> — jaki odsetek przewidzianych jako pozytywne rzeczywiście nimi był (<code>TP/(TP+FP)</code>). <strong>Recall</strong> — jaki odsetek rzeczywistych pozytywnych został wykryty (<code>TP/(TP+FN)</code>).</p>",
  "example": "from sklearn.metrics import confusion_matrix, precision_score, recall_score\ncm = confusion_matrix(y_true, y_pred, labels=[0, 1])\nprint(cm)"
},
{
  "tab": "zmienne",
  "type": "variable",
  "id": "var-klaster-vs-klasa",
  "name": "klaster vs klasa",
  "category": "Trenowanie modeli",
  "html": "<p><strong>Klasa</strong> ma znane znaczenie i pochodzi z targetu (etykiety). <strong>Klaster</strong> to grupa obserwacji uznana przez algorytm (np. KMeans) za podobne, znaleziona BEZ użycia targetu — numer klastra jest arbitralny i nie musi odpowiadać żadnej konkretnej klasie.</p>",
  "example": "from sklearn.cluster import KMeans\nklastry = KMeans(n_clusters=2, random_state=42, n_init=10).fit_predict(X)\n# klaster 0/1 to tylko etykieta grupy, nie prawdziwa klasa"
}
];
