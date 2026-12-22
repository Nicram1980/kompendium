// PULA ZADAŃ (tryb „Bez AI” generatora w Pracowni) — temat: ML: sieci w Keras i PyTorch (▶ uruchamiasz u siebie).
// AUTOGENEROWANE ze specyfikacji; „Ma wyjść” = prawdziwy wydruk rozwiązania wzorcowego. Każde zadanie samodzielne.
window.PULA_ZADAN = (window.PULA_ZADAN || []).concat([
 {
  "type": "exercise",
  "id": "pz-ml-keras-torch-01",
  "temat": "ml-keras-torch",
  "title": "Keras: pierwsza sieć i jej wagi",
  "difficulty": "easy",
  "html": "<p>Punkty na płaszczyźnie mają klasę 1, gdy suma ich współrzędnych jest dodatnia, a 0 — gdy ujemna. Budujesz w Keras najmniejszą sensowną sieć: 2 wejścia → 8 neuronów z ReLU → 1 wyjście z sigmoidą (szansa klasy 1).</p><p>Ile parametrów ma każda warstwa i cała sieć? Naucz ją przez 30 epok i sprawdź stratę oraz trafność na 100 punktach testowych.</p><p><b>Dane:</b> tablice <code>X_train</code>, <code>y_train</code> (300 punktów) i <code>X_test</code>, <code>y_test</code> (100) w kodzie startowym; ziarno 0; optymalizator Adam, porcja 32; strata <code>\"binary_crossentropy\"</code>, miara <code>\"accuracy\"</code>.</p><p><b>Odpowiedz:</b> parametry obu warstw i razem, strata i trafność na teście (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\nX = rng.normal(size=(400, 2)).astype(\"float32\")\ny = (X[:, 0] + X[:, 1] > 0).astype(\"float32\")\nX_train, X_test = X[:300], X[300:]\ny_train, y_test = y[:300], y[300:]\n\n# TODO: Sequential: wejście 2 cechy → Dense 8 (relu) → Dense 1 (sigmoid)\nmodel = ___\n\n# TODO: wypisz parametry każdej warstwy i razem; compile (adam, binary_crossentropy, accuracy); fit 30 epok, porcja 32; evaluate na teście\n",
  "solution": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\nX = rng.normal(size=(400, 2)).astype(\"float32\")\ny = (X[:, 0] + X[:, 1] > 0).astype(\"float32\")\nX_train, X_test = X[:300], X[300:]\ny_train, y_test = y[:300], y[300:]\n\nmodel = keras.Sequential([\n    keras.Input(shape=(2,)),\n    layers.Dense(8, activation=\"relu\"),\n    layers.Dense(1, activation=\"sigmoid\"),\n])\nfor warstwa in model.layers:\n    print(warstwa.name, \"→ parametrów:\", warstwa.count_params())\nprint(\"Razem:\", model.count_params())\nmodel.compile(optimizer=\"adam\", loss=\"binary_crossentropy\", metrics=[\"accuracy\"])\nmodel.fit(X_train, y_train, epochs=30, batch_size=32, verbose=0)\nstrata, trafnosc = model.evaluate(X_test, y_test, verbose=0)\nprint(f\"Test: strata {strata:.3f}, trafność {trafnosc:.3f}\")\n",
  "wynik": "dense → parametrów: 24\ndense_1 → parametrów: 9\nRazem: 33\nTest: strata 0.374, trafność 1.000\n",
  "kompendium": [
   "metoda-ml-keras-pytorch-praktyka-2",
   "metoda-ml-keras-sequential-model",
   "metoda-ml-summary",
   "metoda-ml-architektury-transfer-3"
  ],
  "wykres": false,
  "sytuacja": "<p>Punkty na płaszczyźnie mają klasę 1, gdy suma ich współrzędnych jest dodatnia, a 0 — gdy ujemna. Budujesz w Keras najmniejszą sensowną sieć: 2 wejścia → 8 neuronów z ReLU → 1 wyjście z sigmoidą (szansa klasy 1).</p><p>Ile parametrów ma każda warstwa i cała sieć? Naucz ją przez 30 epok i sprawdź stratę oraz trafność na 100 punktach testowych.</p>",
  "dane": "tablice <code>X_train</code>, <code>y_train</code> (300 punktów) i <code>X_test</code>, <code>y_test</code> (100) w kodzie startowym; ziarno 0; optymalizator Adam, porcja 32; strata <code>\"binary_crossentropy\"</code>, miara <code>\"accuracy\"</code>.",
  "odpowiedz": "parametry obu warstw i razem, strata i trafność na teście (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Pierwsza warstwa ma 24 parametry (2·8 wag + 8 wyrazów wolnych), druga 9, razem 33; po 30 epokach sieć trafia 1.000 punktów testowych, choć strata 0.374 pokazuje, że jest jeszcze mało pewna swoich odpowiedzi.",
  "stopnie": {
   "1": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\nX = rng.normal(size=(400, 2)).astype(\"float32\")\ny = (X[:, 0] + X[:, 1] > 0).astype(\"float32\")\nX_train, X_test = X[:300], X[300:]\ny_train, y_test = y[:300], y[300:]\n\n",
   "2": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\nX = rng.normal(size=(400, 2)).astype(\"float32\")\ny = (X[:, 0] + X[:, 1] > 0).astype(\"float32\")\nX_train, X_test = X[:300], X[300:]\ny_train, y_test = y[:300], y[300:]\n\n# TODO: Sequential: wejście 2 cechy → Dense 8 (relu) → Dense 1 (sigmoid)\nmodel = ___\n\n# TODO: wypisz parametry każdej warstwy i razem; compile (adam, binary_crossentropy, accuracy); fit 30 epok, porcja 32; evaluate na teście\n",
   "3": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\nX = rng.normal(size=(400, 2)).astype(\"float32\")\ny = (X[:, 0] + X[:, 1] > 0).astype(\"float32\")\nX_train, X_test = X[:300], X[300:]\ny_train, y_test = y[:300], y[300:]\n\nmodel = keras.Sequential([\n    keras.Input(shape=(___,)),\n    layers.Dense(8, activation=\"relu\"),\n    layers.Dense(1, activation=___),\n])\nfor warstwa in model.layers:\n    print(warstwa.name, \"→ parametrów:\", warstwa.count_params())\nprint(\"Razem:\", model.___())\nmodel.compile(optimizer=\"adam\", loss=\"binary_crossentropy\", metrics=[\"accuracy\"])\nmodel.fit(X_train, y_train, epochs=___, batch_size=32, verbose=0)\nstrata, trafnosc = model.evaluate(X_test, y_test, verbose=0)\nprint(f\"Test: strata {strata:.3f}, trafność {trafnosc:.3f}\")\n",
   "4": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\nX = rng.normal(size=(400, 2)).astype(\"float32\")\ny = (X[:, 0] + X[:, 1] > 0).astype(\"float32\")\nX_train, X_test = X[:300], X[300:]\ny_train, y_test = y[:300], y[300:]\n\nmodel = keras.Sequential([\n    # Input mówi, ile cech ma jeden przykład (tu 2 współrzędne)\n    keras.Input(shape=(2,)),\n    layers.Dense(8, activation=___),\n    # 1 neuron z sigmoidą = szansa klasy 1\n    layers.Dense(___, activation=\"sigmoid\"),\n])\nfor warstwa in model.layers:\n    print(warstwa.name, \"→ parametrów:\", warstwa.count_params())\nprint(\"Razem:\", model.count_params())\n# binary_crossentropy = strata dla dwóch klas (0 / 1)\nmodel.compile(optimizer=\"adam\", loss=___, metrics=[\"accuracy\"])\n# verbose=0 — bez paska postępu\nmodel.___(X_train, y_train, epochs=30, batch_size=32, verbose=0)\n# evaluate zwraca [strata, trafność] na danych, których sieć nie widziała\nstrata, trafnosc = model.___(X_test, y_test, verbose=0)\nprint(f\"Test: strata {strata:.3f}, trafność {trafnosc:.3f}\")\n"
  },
  "lokalny": true,
  "kartkaDodatek": {
   "cel": "<p><b>Co liczymy?</b> Liczbę parametrów obu warstw.</p><p><b>Po co?</b> Tak się sprawdza kolumnę „Param #” w <code>model.summary()</code>.</p>",
   "tabela": {
    "naglowki": [
     "Warstwa",
     "Wejść",
     "Neuronów"
    ],
    "wiersze": [
     [
      "Dense (ukryta)",
      "2",
      "8"
     ],
     [
      "Dense (wyjście)",
      "8",
      "1"
     ]
    ]
   },
   "kroki": [
    {
     "tytul": "Krok 1. Warstwa ukryta",
     "opis": "<ol><li>Każdy z 8 neuronów ma wagę do każdego z 2 wejść.</li><li>Do tego każdy neuron ma 1 wyraz wolny.</li></ol>",
     "linie": [
      {
       "dz": "2 × 8",
       "odp": 16,
       "skad": "wagi"
      },
      {
       "dz": "16 + 8",
       "odp": 24,
       "skad": "z wyrazami wolnymi"
      }
     ],
     "znaczy": "Zgadza się z wydrukiem pierwszej warstwy."
    },
    {
     "tytul": "Krok 2. Wyjście i razem",
     "opis": "<ol><li>Jeden neuron, 8 wejść + 1 wyraz wolny.</li><li>Dodajesz obie warstwy.</li></ol>",
     "linie": [
      {
       "dz": "8 × 1 + 1",
       "odp": 9,
       "skad": "warstwa wyjścia"
      },
      {
       "dz": "24 + 9",
       "odp": 33,
       "skad": "cała sieć"
      }
     ],
     "znaczy": "Tych 33 liczb sieć uczy się w czasie fit."
    }
   ],
   "wniosek": "<p>Warstwa gęsta ma (wejścia + 1) × neurony parametrów. Wejście (<code>Input</code>) parametrów nie ma.</p>",
   "dalej": "<p><b>Co robi się zaraz potem:</b> patrzy się na krzywe uczenia (<code>history</code>) i dobiera liczbę epok, żeby sieć się nie przeuczyła.</p>"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-keras-torch-02",
  "temat": "ml-keras-torch",
  "title": "Keras: kiedy przestać się uczyć",
  "difficulty": "medium",
  "html": "<p>200 przykładów, 10 cech, z czego liczą się tylko dwie, a etykiety są zaszumione. Duża sieć (dwie warstwy po 64 neurony) szybko zaczyna uczyć się szumu na pamięć: strata na nauce spada, a na walidacji po jakimś czasie rośnie.</p><p>Naucz sieć przez 100 epok z 30% danych na walidację i znajdź epokę z najniższą stratą walidacyjną. Potem naucz nową sieć z wczesnym zatrzymaniem (cierpliwość 10 epok, powrót do najlepszych wag): po ilu epokach się zatrzyma?</p><p><b>Dane:</b> tablice <code>X</code> (200×10), <code>y</code> i funkcja <code>nowa_siec()</code> (sieć skompilowana) w kodzie startowym; ziarno 0 ustawione raz, na początku kodu.</p><p><b>Odpowiedz:</b> strata nauki w epoce 1 i 100, najniższa strata walidacyjna i jej epoka, strata walidacyjna w epoce 100, liczba epok z EarlyStopping + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\nX = rng.normal(size=(200, 10)).astype(\"float32\")\ny = (X[:, 0] - X[:, 1] + rng.normal(scale=1.0, size=200) > 0).astype(\"float32\")\ndef nowa_siec():\n    m = keras.Sequential([keras.Input(shape=(10,)), layers.Dense(64, activation=\"relu\"), layers.Dense(64, activation=\"relu\"), layers.Dense(1, activation=\"sigmoid\")])\n    m.compile(optimizer=\"adam\", loss=\"binary_crossentropy\")\n    return m\n\n# TODO: naucz nową sieć 100 epok, 30% na walidację; z historii weź listę val_loss\nhistoria = ___\n\n# TODO: epoka z najniższym val_loss (argmin + 1); wypisz loss z epok 1 i 100 oraz val_loss najniższy i z epoki 100\n# TODO: EarlyStopping(monitor=\"val_loss\", patience=10, restore_best_weights=True) i druga sieć z tym callbackiem; ile epok?\n",
  "solution": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\nX = rng.normal(size=(200, 10)).astype(\"float32\")\ny = (X[:, 0] - X[:, 1] + rng.normal(scale=1.0, size=200) > 0).astype(\"float32\")\ndef nowa_siec():\n    m = keras.Sequential([keras.Input(shape=(10,)), layers.Dense(64, activation=\"relu\"), layers.Dense(64, activation=\"relu\"), layers.Dense(1, activation=\"sigmoid\")])\n    m.compile(optimizer=\"adam\", loss=\"binary_crossentropy\")\n    return m\n\nhistoria = nowa_siec().fit(X, y, epochs=100, validation_split=0.3, verbose=0)\nval = historia.history[\"val_loss\"]\nnajlepsza = int(np.argmin(val))\nprint(f\"loss: epoka 1 {historia.history['loss'][0]:.3f}, epoka 100 {historia.history['loss'][-1]:.3f}\")\nprint(f\"val_loss: najniższa {val[najlepsza]:.3f} w epoce {najlepsza + 1}, w epoce 100 {val[-1]:.3f}\")\nstop = keras.callbacks.EarlyStopping(monitor=\"val_loss\", patience=10, restore_best_weights=True)\nhistoria2 = nowa_siec().fit(X, y, epochs=100, validation_split=0.3, callbacks=[stop], verbose=0)\nprint(\"Z EarlyStopping: epok\", len(historia2.history[\"loss\"]), \"| val_loss po przywróceniu\", round(min(historia2.history[\"val_loss\"]), 3))\n",
  "wynik": "loss: epoka 1 0.680, epoka 100 0.028\nval_loss: najniższa 0.410 w epoce 22, w epoce 100 0.710\nZ EarlyStopping: epok 34 | val_loss po przywróceniu 0.411\n",
  "kompendium": [
   "metoda-ml-history",
   "metoda-ml-early-stopping",
   "metoda-ml-keras-fit",
   "sa-history"
  ],
  "wykres": false,
  "sytuacja": "<p>200 przykładów, 10 cech, z czego liczą się tylko dwie, a etykiety są zaszumione. Duża sieć (dwie warstwy po 64 neurony) szybko zaczyna uczyć się szumu na pamięć: strata na nauce spada, a na walidacji po jakimś czasie rośnie.</p><p>Naucz sieć przez 100 epok z 30% danych na walidację i znajdź epokę z najniższą stratą walidacyjną. Potem naucz nową sieć z wczesnym zatrzymaniem (cierpliwość 10 epok, powrót do najlepszych wag): po ilu epokach się zatrzyma?</p>",
  "dane": "tablice <code>X</code> (200×10), <code>y</code> i funkcja <code>nowa_siec()</code> (sieć skompilowana) w kodzie startowym; ziarno 0 ustawione raz, na początku kodu.",
  "odpowiedz": "strata nauki w epoce 1 i 100, najniższa strata walidacyjna i jej epoka, strata walidacyjna w epoce 100, liczba epok z EarlyStopping + jedno zdanie wniosku.",
  "wniosek": "Strata nauki spada z 0.680 do 0.028, ale walidacyjna jest najniższa (0.410) już w epoce 22, a w epoce 100 rośnie do 0.710 — przeuczenie; EarlyStopping kończy naukę już po 34 epokach i wraca do wag z val_loss 0.411 — prawie tak dobrych jak najlepsze.",
  "stopnie": {
   "1": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\nX = rng.normal(size=(200, 10)).astype(\"float32\")\ny = (X[:, 0] - X[:, 1] + rng.normal(scale=1.0, size=200) > 0).astype(\"float32\")\ndef nowa_siec():\n    m = keras.Sequential([keras.Input(shape=(10,)), layers.Dense(64, activation=\"relu\"), layers.Dense(64, activation=\"relu\"), layers.Dense(1, activation=\"sigmoid\")])\n    m.compile(optimizer=\"adam\", loss=\"binary_crossentropy\")\n    return m\n\n",
   "2": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\nX = rng.normal(size=(200, 10)).astype(\"float32\")\ny = (X[:, 0] - X[:, 1] + rng.normal(scale=1.0, size=200) > 0).astype(\"float32\")\ndef nowa_siec():\n    m = keras.Sequential([keras.Input(shape=(10,)), layers.Dense(64, activation=\"relu\"), layers.Dense(64, activation=\"relu\"), layers.Dense(1, activation=\"sigmoid\")])\n    m.compile(optimizer=\"adam\", loss=\"binary_crossentropy\")\n    return m\n\n# TODO: naucz nową sieć 100 epok, 30% na walidację; z historii weź listę val_loss\nhistoria = ___\n\n# TODO: epoka z najniższym val_loss (argmin + 1); wypisz loss z epok 1 i 100 oraz val_loss najniższy i z epoki 100\n# TODO: EarlyStopping(monitor=\"val_loss\", patience=10, restore_best_weights=True) i druga sieć z tym callbackiem; ile epok?\n",
   "3": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\nX = rng.normal(size=(200, 10)).astype(\"float32\")\ny = (X[:, 0] - X[:, 1] + rng.normal(scale=1.0, size=200) > 0).astype(\"float32\")\ndef nowa_siec():\n    m = keras.Sequential([keras.Input(shape=(10,)), layers.Dense(64, activation=\"relu\"), layers.Dense(64, activation=\"relu\"), layers.Dense(1, activation=\"sigmoid\")])\n    m.compile(optimizer=\"adam\", loss=\"binary_crossentropy\")\n    return m\n\nhistoria = nowa_siec().fit(X, y, epochs=100, validation_split=___, verbose=0)\nval = historia.history[\"val_loss\"]\nnajlepsza = int(np.___(val))\nprint(f\"loss: epoka 1 {historia.history['loss'][0]:.3f}, epoka 100 {historia.history['loss'][-1]:.3f}\")\nprint(f\"val_loss: najniższa {val[najlepsza]:.3f} w epoce {najlepsza + 1}, w epoce 100 {val[-1]:.3f}\")\nstop = keras.callbacks.EarlyStopping(monitor=\"val_loss\", patience=___, restore_best_weights=True)\nhistoria2 = nowa_siec().fit(X, y, epochs=100, validation_split=0.3, callbacks=[___], verbose=0)\nprint(\"Z EarlyStopping: epok\", len(historia2.history[\"loss\"]), \"| val_loss po przywróceniu\", round(min(historia2.history[\"val_loss\"]), 3))\n",
   "4": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\nX = rng.normal(size=(200, 10)).astype(\"float32\")\ny = (X[:, 0] - X[:, 1] + rng.normal(scale=1.0, size=200) > 0).astype(\"float32\")\ndef nowa_siec():\n    m = keras.Sequential([keras.Input(shape=(10,)), layers.Dense(64, activation=\"relu\"), layers.Dense(64, activation=\"relu\"), layers.Dense(1, activation=\"sigmoid\")])\n    m.compile(optimizer=\"adam\", loss=\"binary_crossentropy\")\n    return m\n\n# validation_split=0.3 — ostatnie 30% danych tylko do sprawdzania (sieć się na nich nie uczy)\nhistoria = nowa_siec().fit(X, y, epochs=100, validation_split=0.3, verbose=0)\n# history to słownik list: jedna liczba na epokę\nval = historia.___[\"val_loss\"]\n# argmin = numer pozycji najmniejszej liczby (liczony od 0)\nnajlepsza = int(np.argmin(val))\nprint(f\"loss: epoka 1 {historia.history['loss'][0]:.3f}, epoka 100 {historia.history['loss'][-1]:.3f}\")\nprint(f\"val_loss: najniższa {val[najlepsza]:.3f} w epoce {najlepsza + ___}, w epoce 100 {val[-1]:.3f}\")\n# patience = ile epok bez poprawy czekać; restore_best_weights = wróć do najlepszych wag\nstop = keras.callbacks.___(monitor=\"val_loss\", patience=10, restore_best_weights=___)\nhistoria2 = nowa_siec().fit(X, y, epochs=100, validation_split=0.3, callbacks=[stop], verbose=0)\n# liczba epok = długość listy loss\nprint(\"Z EarlyStopping: epok\", ___(historia2.history[\"loss\"]), \"| val_loss po przywróceniu\", round(min(historia2.history[\"val_loss\"]), 3))\n"
  },
  "lokalny": true
 },
 {
  "type": "exercise",
  "id": "pz-ml-keras-torch-03",
  "temat": "ml-keras-torch",
  "title": "Keras: CNN rozpoznaje kierunek kreski",
  "difficulty": "medium",
  "html": "<p>Masz 300 zaszumionych obrazków 8×8: na połowie jest pionowa kreska, na połowie pozioma, zawsze w innym miejscu. Mała sieć konwolucyjna: 4 filtry 3×3 → pooling 2×2 → spłaszczenie → 1 wyjście (szansa „pozioma”).</p><p>Jaki kształt ma wyjście każdej warstwy i ile ma parametrów? Naucz sieć na 200 obrazkach i sprawdź trafność na 100 pozostałych.</p><p><b>Dane:</b> tablice <code>X</code> (300×8×8×1 — kanał na końcu) i <code>y</code> (0 = pionowa, 1 = pozioma) w kodzie startowym; ziarno 0; 40 epok, porcja 16; ReLU w filtrach, sigmoida na wyjściu, Adam, strata <code>\"binary_crossentropy\"</code>.</p><p><b>Odpowiedz:</b> kształt wyjścia i liczba parametrów 4 warstw, trafność na 100 obrazkach (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\ndef kreska(pionowa):\n    obraz = rng.normal(scale=0.2, size=(8, 8))\n    nr = rng.integers(1, 7)\n    if pionowa:\n        obraz[1:7, nr] += 1\n    else:\n        obraz[nr, 1:7] += 1\n    return obraz\nX = np.array([kreska(i % 2 == 0) for i in range(300)], dtype=\"float32\")[..., None]\ny = np.array([i % 2 for i in range(300)], dtype=\"float32\")\n\n# TODO: sieć: wejście 8×8×1 → Conv2D 4 filtry 3×3 (relu) → MaxPooling2D 2 → Flatten → Dense 1 (sigmoid)\nmodel = ___\n\n# TODO: dla każdej warstwy wypisz kształt wyjścia i liczbę parametrów\n# TODO: compile (adam, binary_crossentropy, accuracy), fit na pierwszych 200 (40 epok, porcja 16), trafność na ostatnich 100\n",
  "solution": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\ndef kreska(pionowa):\n    obraz = rng.normal(scale=0.2, size=(8, 8))\n    nr = rng.integers(1, 7)\n    if pionowa:\n        obraz[1:7, nr] += 1\n    else:\n        obraz[nr, 1:7] += 1\n    return obraz\nX = np.array([kreska(i % 2 == 0) for i in range(300)], dtype=\"float32\")[..., None]\ny = np.array([i % 2 for i in range(300)], dtype=\"float32\")\n\nmodel = keras.Sequential([\n    keras.Input(shape=(8, 8, 1)),\n    layers.Conv2D(4, kernel_size=3, activation=\"relu\"),\n    layers.MaxPooling2D(pool_size=2),\n    layers.Flatten(),\n    layers.Dense(1, activation=\"sigmoid\"),\n])\nfor warstwa in model.layers:\n    print(f\"{warstwa.name}: wyjście {warstwa.output.shape}, parametrów {warstwa.count_params()}\")\nmodel.compile(optimizer=\"adam\", loss=\"binary_crossentropy\", metrics=[\"accuracy\"])\nmodel.fit(X[:200], y[:200], epochs=40, batch_size=16, verbose=0)\nprint(f\"Trafność na 100 nowych obrazkach: {model.evaluate(X[200:], y[200:], verbose=0)[1]:.3f}\")\n",
  "wynik": "conv2d: wyjście (None, 6, 6, 4), parametrów 40\nmax_pooling2d: wyjście (None, 3, 3, 4), parametrów 0\nflatten: wyjście (None, 36), parametrów 0\ndense: wyjście (None, 1), parametrów 37\nTrafność na 100 nowych obrazkach: 0.960\n",
  "kompendium": [
   "metoda-ml-cnn-wprowadzenie-1",
   "metoda-ml-cnn-wprowadzenie-3",
   "metoda-ml-nn-flatten",
   "pojecie-tensor-obrazu",
   "metoda-ml-cnn-wprowadzenie-4"
  ],
  "wykres": false,
  "sytuacja": "<p>Masz 300 zaszumionych obrazków 8×8: na połowie jest pionowa kreska, na połowie pozioma, zawsze w innym miejscu. Mała sieć konwolucyjna: 4 filtry 3×3 → pooling 2×2 → spłaszczenie → 1 wyjście (szansa „pozioma”).</p><p>Jaki kształt ma wyjście każdej warstwy i ile ma parametrów? Naucz sieć na 200 obrazkach i sprawdź trafność na 100 pozostałych.</p>",
  "dane": "tablice <code>X</code> (300×8×8×1 — kanał na końcu) i <code>y</code> (0 = pionowa, 1 = pozioma) w kodzie startowym; ziarno 0; 40 epok, porcja 16; ReLU w filtrach, sigmoida na wyjściu, Adam, strata <code>\"binary_crossentropy\"</code>.",
  "odpowiedz": "kształt wyjścia i liczba parametrów 4 warstw, trafność na 100 obrazkach (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Konwolucja zamienia 8×8 w 4 mapy 6×6 (40 parametrów: 4 filtry 3×3 + 4 wyrazy wolne), pooling zmniejsza je do 3×3, po spłaszczeniu jest 36 liczb, a wyjście ma 37 parametrów; tak mała sieć trafia 0.960 nowych obrazków.",
  "stopnie": {
   "1": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\ndef kreska(pionowa):\n    obraz = rng.normal(scale=0.2, size=(8, 8))\n    nr = rng.integers(1, 7)\n    if pionowa:\n        obraz[1:7, nr] += 1\n    else:\n        obraz[nr, 1:7] += 1\n    return obraz\nX = np.array([kreska(i % 2 == 0) for i in range(300)], dtype=\"float32\")[..., None]\ny = np.array([i % 2 for i in range(300)], dtype=\"float32\")\n\n",
   "2": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\ndef kreska(pionowa):\n    obraz = rng.normal(scale=0.2, size=(8, 8))\n    nr = rng.integers(1, 7)\n    if pionowa:\n        obraz[1:7, nr] += 1\n    else:\n        obraz[nr, 1:7] += 1\n    return obraz\nX = np.array([kreska(i % 2 == 0) for i in range(300)], dtype=\"float32\")[..., None]\ny = np.array([i % 2 for i in range(300)], dtype=\"float32\")\n\n# TODO: sieć: wejście 8×8×1 → Conv2D 4 filtry 3×3 (relu) → MaxPooling2D 2 → Flatten → Dense 1 (sigmoid)\nmodel = ___\n\n# TODO: dla każdej warstwy wypisz kształt wyjścia i liczbę parametrów\n# TODO: compile (adam, binary_crossentropy, accuracy), fit na pierwszych 200 (40 epok, porcja 16), trafność na ostatnich 100\n",
   "3": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\ndef kreska(pionowa):\n    obraz = rng.normal(scale=0.2, size=(8, 8))\n    nr = rng.integers(1, 7)\n    if pionowa:\n        obraz[1:7, nr] += 1\n    else:\n        obraz[nr, 1:7] += 1\n    return obraz\nX = np.array([kreska(i % 2 == 0) for i in range(300)], dtype=\"float32\")[..., None]\ny = np.array([i % 2 for i in range(300)], dtype=\"float32\")\n\nmodel = keras.Sequential([\n    keras.Input(shape=(8, 8, ___)),\n    layers.Conv2D(4, kernel_size=___, activation=\"relu\"),\n    layers.MaxPooling2D(pool_size=2),\n    layers.___(),\n    layers.Dense(1, activation=\"sigmoid\"),\n])\nfor warstwa in model.layers:\n    print(f\"{warstwa.name}: wyjście {warstwa.output.shape}, parametrów {warstwa.count_params()}\")\nmodel.compile(optimizer=\"adam\", loss=\"binary_crossentropy\", metrics=[\"accuracy\"])\nmodel.fit(X[:200], y[:___], epochs=40, batch_size=16, verbose=0)\nprint(f\"Trafność na 100 nowych obrazkach: {model.evaluate(X[200:], y[200:], verbose=0)[1]:.3f}\")\n",
   "4": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\ndef kreska(pionowa):\n    obraz = rng.normal(scale=0.2, size=(8, 8))\n    nr = rng.integers(1, 7)\n    if pionowa:\n        obraz[1:7, nr] += 1\n    else:\n        obraz[nr, 1:7] += 1\n    return obraz\nX = np.array([kreska(i % 2 == 0) for i in range(300)], dtype=\"float32\")[..., None]\ny = np.array([i % 2 for i in range(300)], dtype=\"float32\")\n\nmodel = keras.Sequential([\n    # obrazek 8×8, 1 kanał (czarno-biały) — kanał na końcu\n    keras.Input(shape=(8, 8, 1)),\n    # 4 filtry 3×3 → 4 mapy cech\n    layers.___(4, kernel_size=3, activation=\"relu\"),\n    layers.MaxPooling2D(pool_size=___),\n    # Flatten = wszystkie liczby map w jeden rząd\n    layers.Flatten(),\n    layers.Dense(1, activation=\"sigmoid\"),\n])\nfor warstwa in model.layers:\n    # output.shape: None = dowolna liczba obrazków w porcji\n    print(f\"{warstwa.name}: wyjście {warstwa.___.shape}, parametrów {warstwa.count_params()}\")\nmodel.compile(optimizer=\"adam\", loss=\"binary_crossentropy\", metrics=[\"accuracy\"])\nmodel.fit(X[:200], y[:200], epochs=40, batch_size=16, verbose=0)\n# evaluate zwraca [strata, trafność] → [1] = trafność\nprint(f\"Trafność na 100 nowych obrazkach: {model.evaluate(X[200:], y[200:], verbose=0)[___]:.3f}\")\n"
  },
  "lokalny": true,
  "kartkaDodatek": {
   "cel": "<p><b>Co liczymy?</b> Kształty po każdej warstwie i parametry konwolucji oraz wyjścia.</p><p><b>Po co?</b> Żeby przed uruchomieniem wiedzieć, co wypisze <code>model.summary()</code>.</p>",
   "tabela": {
    "naglowki": [
     "Warstwa",
     "Ustawienie"
    ],
    "wiersze": [
     [
      "wejście",
      "8×8, 1 kanał"
     ],
     [
      "Conv2D",
      "4 filtry 3×3, bez ramki"
     ],
     [
      "MaxPooling2D",
      "okno 2"
     ],
     [
      "Dense",
      "1 neuron"
     ]
    ]
   },
   "kroki": [
    {
     "tytul": "Krok 1. Konwolucja",
     "opis": "<ol><li>Bok mapy: 8 − 3 + 1.</li><li>Parametry: (3 × 3 × 1 + 1) × 4 filtry.</li></ol>",
     "linie": [
      {
       "dz": "8 − 3 + 1",
       "odp": 6,
       "skad": "bok mapy"
      },
      {
       "dz": "(3 × 3 × 1 + 1) × 4",
       "odp": 40,
       "skad": "parametry Conv2D"
      }
     ],
     "znaczy": "Wychodzą 4 mapy 6×6."
    },
    {
     "tytul": "Krok 2. Pooling, spłaszczenie, wyjście",
     "opis": "<ol><li>Pooling 2: bok dzielisz przez 2.</li><li>Flatten: bok × bok × 4 mapy.</li><li>Dense 1 neuron: wejścia + 1.</li></ol>",
     "linie": [
      {
       "dz": "6 : 2",
       "odp": 3,
       "skad": "bok po poolingu"
      },
      {
       "dz": "3 × 3 × 4",
       "odp": 36,
       "skad": "liczb po Flatten"
      },
      {
       "dz": "36 + 1",
       "odp": 37,
       "skad": "parametry Dense"
      }
     ],
     "znaczy": "Pooling i Flatten nie mają parametrów — tylko przestawiają liczby."
    }
   ],
   "wniosek": "<p>Kształty liczy się od wejścia, warstwa po warstwie. Parametry mają tylko warstwy z wagami (konwolucja, gęsta).</p>",
   "dalej": "<p><b>Co robi się zaraz potem:</b> większe obrazki (MNIST 28×28, CIFAR 32×32×3), więcej filtrów i kilka bloków Conv → Pool jeden po drugim.</p>"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-keras-torch-04",
  "temat": "ml-keras-torch",
  "title": "Keras: Dropout przeciw przeuczeniu",
  "difficulty": "hard",
  "html": "<p>Tylko 150 przykładów do nauki, 30 cech (liczą się 2) i duża sieć: dwie warstwy po 128 neuronów. Taka sieć nauczy się danych na pamięć. Dropout w czasie nauki losowo „wyłącza” część neuronów (tu połowę), więc sieć nie może polegać na pojedynczych połączeniach.</p><p>Porównaj sieć bez Dropoutu i z Dropoutem 0.5: trafność i stratę na nauce i na teście.</p><p><b>Dane:</b> tablice <code>X</code> (300×30) i <code>y</code> w kodzie startowym; nauka = pierwsze 150, test = ostatnie 150; przed każdą siecią ziarno 0; 100 epok, porcja 32; ReLU w warstwach ukrytych, sigmoida na wyjściu, Adam, strata <code>\"binary_crossentropy\"</code>.</p><p><b>Odpowiedz:</b> dla obu sieci po kolei: trafność nauka i test, strata nauka i test (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nimport keras\nfrom keras import layers\nrng = np.random.default_rng(0)\nX = rng.normal(size=(300, 30)).astype(\"float32\")\ny = (X[:, 0] + X[:, 1] + rng.normal(scale=1.0, size=300) > 0).astype(\"float32\")\n\n# TODO: pętla po dropout 0.0 i 0.5: ziarno 0, sieć 30 → 128 (relu) → Dropout → 128 (relu) → Dropout → 1 (sigmoid)\nfor dropout in [0.0, 0.5]:\n    ___\n\n# TODO: compile (adam, binary_crossentropy, accuracy), fit na pierwszych 150 (100 epok, porcja 32); evaluate na nauce i na teście\n",
  "solution": "import numpy as np\nimport keras\nfrom keras import layers\nrng = np.random.default_rng(0)\nX = rng.normal(size=(300, 30)).astype(\"float32\")\ny = (X[:, 0] + X[:, 1] + rng.normal(scale=1.0, size=300) > 0).astype(\"float32\")\n\nfor dropout in [0.0, 0.5]:\n    keras.utils.set_random_seed(0)\n    model = keras.Sequential([keras.Input(shape=(30,)),\n        layers.Dense(128, activation=\"relu\"), layers.Dropout(dropout),\n        layers.Dense(128, activation=\"relu\"), layers.Dropout(dropout),\n        layers.Dense(1, activation=\"sigmoid\")])\n    model.compile(optimizer=\"adam\", loss=\"binary_crossentropy\", metrics=[\"accuracy\"])\n    model.fit(X[:150], y[:150], epochs=100, batch_size=32, verbose=0)\n    strata_n, traf_n = model.evaluate(X[:150], y[:150], verbose=0)\n    strata_t, traf_t = model.evaluate(X[150:], y[150:], verbose=0)\n    print(f\"Dropout {dropout}: trafność nauka {traf_n:.3f} / test {traf_t:.3f}, strata nauka {strata_n:.3f} / test {strata_t:.3f}\")\n",
  "wynik": "Dropout 0.0: trafność nauka 1.000 / test 0.713, strata nauka 0.001 / test 1.139\nDropout 0.5: trafność nauka 1.000 / test 0.727, strata nauka 0.015 / test 0.779\n",
  "kompendium": [
   "metoda-ml-stabilne-trenowanie-3",
   "metoda-ml-nn-dropout",
   "metoda-ml-keras-evaluate"
  ],
  "wykres": false,
  "sytuacja": "<p>Tylko 150 przykładów do nauki, 30 cech (liczą się 2) i duża sieć: dwie warstwy po 128 neuronów. Taka sieć nauczy się danych na pamięć. Dropout w czasie nauki losowo „wyłącza” część neuronów (tu połowę), więc sieć nie może polegać na pojedynczych połączeniach.</p><p>Porównaj sieć bez Dropoutu i z Dropoutem 0.5: trafność i stratę na nauce i na teście.</p>",
  "dane": "tablice <code>X</code> (300×30) i <code>y</code> w kodzie startowym; nauka = pierwsze 150, test = ostatnie 150; przed każdą siecią ziarno 0; 100 epok, porcja 32; ReLU w warstwach ukrytych, sigmoida na wyjściu, Adam, strata <code>\"binary_crossentropy\"</code>.",
  "odpowiedz": "dla obu sieci po kolei: trafność nauka i test, strata nauka i test (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Obie sieci trafiają 1.000 na nauce, ale bez Dropoutu strata testowa to 1.139 (sieć myli się z wielką pewnością), a z Dropoutem 0.779 a trafność prawie się nie zmienia (0.713 i 0.727 to różnica w granicach przypadku) — Dropout nie wyleczy małej liczby danych, ale studzi zbyt pewną siebie sieć.",
  "stopnie": {
   "1": "import numpy as np\nimport keras\nfrom keras import layers\nrng = np.random.default_rng(0)\nX = rng.normal(size=(300, 30)).astype(\"float32\")\ny = (X[:, 0] + X[:, 1] + rng.normal(scale=1.0, size=300) > 0).astype(\"float32\")\n\n",
   "2": "import numpy as np\nimport keras\nfrom keras import layers\nrng = np.random.default_rng(0)\nX = rng.normal(size=(300, 30)).astype(\"float32\")\ny = (X[:, 0] + X[:, 1] + rng.normal(scale=1.0, size=300) > 0).astype(\"float32\")\n\n# TODO: pętla po dropout 0.0 i 0.5: ziarno 0, sieć 30 → 128 (relu) → Dropout → 128 (relu) → Dropout → 1 (sigmoid)\nfor dropout in [0.0, 0.5]:\n    ___\n\n# TODO: compile (adam, binary_crossentropy, accuracy), fit na pierwszych 150 (100 epok, porcja 32); evaluate na nauce i na teście\n",
   "3": "import numpy as np\nimport keras\nfrom keras import layers\nrng = np.random.default_rng(0)\nX = rng.normal(size=(300, 30)).astype(\"float32\")\ny = (X[:, 0] + X[:, 1] + rng.normal(scale=1.0, size=300) > 0).astype(\"float32\")\n\nfor dropout in [0.0, 0.5]:\n    keras.utils.set_random_seed(0)\n    model = keras.Sequential([keras.Input(shape=(30,)),\n        layers.Dense(128, activation=\"relu\"), layers.___(dropout),\n        layers.Dense(128, activation=\"relu\"), layers.Dropout(dropout),\n        layers.Dense(1, activation=\"sigmoid\")])\n    model.compile(optimizer=\"adam\", loss=\"binary_crossentropy\", metrics=[\"accuracy\"])\n    model.fit(X[:150], y[:150], epochs=100, batch_size=32, verbose=0)\n    strata_n, traf_n = model.evaluate(X[:150], y[:___], verbose=0)\n    strata_t, traf_t = model.___(X[150:], y[150:], verbose=0)\n    print(f\"Dropout {dropout}: trafność nauka {traf_n:.3f} / test {traf_t:.3f}, strata nauka {strata_n:.3f} / test {strata_t:.3f}\")\n",
   "4": "import numpy as np\nimport keras\nfrom keras import layers\nrng = np.random.default_rng(0)\nX = rng.normal(size=(300, 30)).astype(\"float32\")\ny = (X[:, 0] + X[:, 1] + rng.normal(scale=1.0, size=300) > 0).astype(\"float32\")\n\nfor dropout in [0.0, 0.5]:\n    # to samo ziarno = te same wagi startowe w obu sieciach (uczciwe porównanie)\n    keras.utils.___(0)\n    model = keras.Sequential([keras.Input(shape=(30,)),\n        layers.Dense(128, activation=\"relu\"), layers.Dropout(dropout),\n        # Dropout(0.5) = w czasie nauki losowo zeruje połowę wyjść poprzedniej warstwy\n        layers.Dense(128, activation=\"relu\"), layers.Dropout(___),\n        layers.Dense(1, activation=\"sigmoid\")])\n    model.compile(optimizer=\"adam\", loss=\"binary_crossentropy\", metrics=[\"accuracy\"])\n    model.fit(X[:150], y[:150], epochs=100, batch_size=32, verbose=0)\n    # evaluate zwraca najpierw stratę, potem trafność\n    strata_n, traf_n = model.evaluate(X[:150], y[:150], verbose=0)\n    strata_t, traf_t = model.evaluate(X[___:], y[150:], verbose=0)\n    print(f\"Dropout {dropout}: trafność nauka {traf_n:.3f} / test {traf_t:.3f}, strata nauka {strata_n:.3f} / test {strata_t:.3f}\")\n"
  },
  "lokalny": true
 },
 {
  "type": "exercise",
  "id": "pz-ml-keras-torch-05",
  "temat": "ml-keras-torch",
  "title": "PyTorch: co liczy jedna warstwa",
  "difficulty": "easy",
  "html": "<p>Warstwa gęsta w PyTorch ma 3 wejścia i 2 neurony. Zamiast losowych wag wpisujesz własne: pierwszy neuron liczy „pierwsza cecha minus trzecia”, drugi — połowę sumy wszystkich trzech plus 1.</p><p>Co warstwa zwróci dla przykładu [1, 2, 3]? Sprawdź to samo mnożeniem macierzy i policz, ile parametrów ma warstwa.</p><p><b>Dane:</b> bez danych — wagi [[1, 0, −1], [0.5, 0.5, 0.5]], wyrazy wolne [0, 1], przykład [[1, 2, 3]] (z treści).</p><p><b>Odpowiedz:</b> wyjście warstwy, wynik ręczny, kształt wag i liczba parametrów + jedno zdanie wniosku.</p>",
  "starter": "import torch\nfrom torch import nn\n\n# TODO: warstwa gęsta 3 wejścia → 2 neurony; wpisz wagi i wyrazy wolne z treści (bez liczenia gradientów)\nwarstwa = ___\n\n# TODO: przykład [[1, 2, 3]]; wypisz wynik warstwy, wynik ręczny x @ W.T + b, kształt wag i liczbę parametrów\n",
  "solution": "import torch\nfrom torch import nn\n\nwarstwa = nn.Linear(3, 2)\nwith torch.no_grad():\n    warstwa.weight.copy_(torch.tensor([[1.0, 0.0, -1.0], [0.5, 0.5, 0.5]]))\n    warstwa.bias.copy_(torch.tensor([0.0, 1.0]))\nx = torch.tensor([[1.0, 2.0, 3.0]])\nprint(\"Wyjście warstwy:\", warstwa(x).tolist())\nprint(\"Ręcznie x @ W.T + b:\", (x @ warstwa.weight.T + warstwa.bias).tolist())\nprint(\"Kształt wag:\", tuple(warstwa.weight.shape), \"| parametrów:\", sum(p.numel() for p in warstwa.parameters()))\n",
  "wynik": "Wyjście warstwy: [[-2.0, 4.0]]\nRęcznie x @ W.T + b: [[-2.0, 4.0]]\nKształt wag: (2, 3) | parametrów: 8\n",
  "kompendium": [
   "metoda-ml-nn-linear",
   "pojecie-warstwa-gesta",
   "metoda-ml-architektury-transfer-3"
  ],
  "wykres": false,
  "sytuacja": "<p>Warstwa gęsta w PyTorch ma 3 wejścia i 2 neurony. Zamiast losowych wag wpisujesz własne: pierwszy neuron liczy „pierwsza cecha minus trzecia”, drugi — połowę sumy wszystkich trzech plus 1.</p><p>Co warstwa zwróci dla przykładu [1, 2, 3]? Sprawdź to samo mnożeniem macierzy i policz, ile parametrów ma warstwa.</p>",
  "dane": "bez danych — wagi [[1, 0, −1], [0.5, 0.5, 0.5]], wyrazy wolne [0, 1], przykład [[1, 2, 3]] (z treści).",
  "odpowiedz": "wyjście warstwy, wynik ręczny, kształt wag i liczba parametrów + jedno zdanie wniosku.",
  "wniosek": "Warstwa zwraca [-2.0, 4.0] — dokładnie to samo co x @ W.T + b; wagi mają kształt (2, 3) (neurony × wejścia), a razem z wyrazami wolnymi warstwa ma 8 parametrów.",
  "stopnie": {
   "1": "import torch\nfrom torch import nn\n\n",
   "2": "import torch\nfrom torch import nn\n\n# TODO: warstwa gęsta 3 wejścia → 2 neurony; wpisz wagi i wyrazy wolne z treści (bez liczenia gradientów)\nwarstwa = ___\n\n# TODO: przykład [[1, 2, 3]]; wypisz wynik warstwy, wynik ręczny x @ W.T + b, kształt wag i liczbę parametrów\n",
   "3": "import torch\nfrom torch import nn\n\nwarstwa = nn.Linear(3, ___)\nwith torch.no_grad():\n    warstwa.weight.copy_(torch.tensor([[1.0, 0.0, -1.0], [0.5, 0.5, 0.5]]))\n    warstwa.bias.copy_(torch.tensor([0.0, ___]))\nx = torch.tensor([[1.0, 2.0, 3.0]])\nprint(\"Wyjście warstwy:\", warstwa(x).tolist())\nprint(\"Ręcznie x @ W.T + b:\", (x @ warstwa.weight.___ + warstwa.bias).tolist())\nprint(\"Kształt wag:\", tuple(warstwa.weight.shape), \"| parametrów:\", sum(p.___() for p in warstwa.parameters()))\n",
   "4": "import torch\nfrom torch import nn\n\n# nn.Linear(wejścia, neurony)\nwarstwa = nn.Linear(3, 2)\n# no_grad = zmieniasz wagi ręcznie, PyTorch nie ma tego liczyć do nauki\nwith torch.no_grad():\n    warstwa.weight.copy_(torch.tensor([[1.0, 0.0, -1.0], [0.5, 0.5, 0.5]]))\n    warstwa.___.copy_(torch.tensor([0.0, 1.0]))\nx = torch.tensor([[1.0, 2.0, 3.0]])\n# warstwa(x) = przejście przez warstwę\nprint(\"Wyjście warstwy:\", warstwa(___).tolist())\n# @ = mnożenie macierzy, .T = transpozycja (wagi w PyTorch: neurony × wejścia)\nprint(\"Ręcznie x @ W.T + b:\", (x @ warstwa.weight.T + warstwa.bias).tolist())\n# numel = ile liczb ma tablica\nprint(\"Kształt wag:\", tuple(warstwa.weight.shape), \"| parametrów:\", sum(p.numel() for p in warstwa.___()))\n"
  },
  "lokalny": true,
  "kartkaDodatek": {
   "cel": "<p><b>Co liczymy?</b> Wyjście dwóch neuronów dla przykładu [1, 2, 3].</p><p><b>Po co?</b> Żeby zobaczyć, że warstwa to zwykłe „mnożysz i dodajesz”.</p>",
   "tabela": {
    "naglowki": [
     "Neuron",
     "Wagi",
     "Wyraz wolny"
    ],
    "wiersze": [
     [
      "1",
      "1, 0, −1",
      "0"
     ],
     [
      "2",
      "0.5, 0.5, 0.5",
      "1"
     ]
    ],
    "podpis": "Przykład x = [1, 2, 3]."
   },
   "kroki": [
    {
     "tytul": "Krok 1. Neuron 1",
     "opis": "<ol><li>Każdą cechę mnożysz przez jej wagę.</li><li>Dodajesz wyniki i wyraz wolny.</li></ol>",
     "linie": [
      {
       "dz": "1 × 1 + 0 × 2 + (−1) × 3 + 0",
       "odp": -2,
       "skad": "neuron 1"
      }
     ],
     "znaczy": "Pierwsza cecha minus trzecia: 1 − 3."
    },
    {
     "tytul": "Krok 2. Neuron 2 i parametry",
     "opis": "<ol><li>Tak samo dla drugiego neuronu.</li><li>Parametry: 3 wagi × 2 neurony + 2 wyrazy wolne.</li></ol>",
     "linie": [
      {
       "dz": "0.5 × 1 + 0.5 × 2 + 0.5 × 3 + 1",
       "odp": 4,
       "skad": "neuron 2"
      },
      {
       "dz": "3 × 2 + 2",
       "odp": 8,
       "skad": "parametry"
      }
     ],
     "znaczy": "Wyjście [−2, 4] — dwie liczby, bo dwa neurony."
    }
   ],
   "wniosek": "<p><code>nn.Linear</code> to <code>x @ W.T + b</code>. Bez aktywacji (np. ReLU) kilka takich warstw dałoby się złożyć w jedną.</p>",
   "dalej": "<p><b>Co robi się zaraz potem:</b> warstwy składa się w <code>nn.Sequential</code> z aktywacjami między nimi, a wagi dobiera pętla ucząca.</p>"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-keras-torch-06",
  "temat": "ml-keras-torch",
  "title": "PyTorch: pętla ucząca szuka prostej",
  "difficulty": "medium",
  "html": "<p>50 punktów leży prawie na prostej y = 3·x + 2 (z małym szumem). W Keras wystarczy fit, a w PyTorch pętlę uczącą piszesz sama/sam: przewidujesz, liczysz stratę MSE, zerujesz stare gradienty, liczysz nowe (wsteczna propagacja) i robisz krok optymalizatora.</p><p>Naucz jeden neuron przez 200 epok (SGD, krok 0.5). Jaka była strata na początku i na końcu i jaką prostą znalazł neuron?</p><p><b>Dane:</b> tensory <code>X</code> (50×1, od 0 do 1) i <code>y</code> w kodzie startowym; ziarno 0.</p><p><b>Odpowiedz:</b> strata w epoce 1 i 200 (4 miejsca), waga i wyraz wolny (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import torch\nfrom torch import nn\ntorch.manual_seed(0)\nX = torch.linspace(0, 1, 50).reshape(-1, 1)\ny = 3 * X + 2 + 0.1 * torch.randn(50, 1)\n\n# TODO: jeden neuron (1 wejście → 1 wyjście), strata MSE, optymalizator SGD z krokiem 0.5\nmodel = ___\n\n# TODO: 200 epok: przewidywanie → strata → zero_grad → backward → step; wypisz stratę w epoce 1 i 200; na końcu wagę i wyraz wolny\n",
  "solution": "import torch\nfrom torch import nn\ntorch.manual_seed(0)\nX = torch.linspace(0, 1, 50).reshape(-1, 1)\ny = 3 * X + 2 + 0.1 * torch.randn(50, 1)\n\nmodel = nn.Linear(1, 1)\nstrata_fn = nn.MSELoss()\noptymalizator = torch.optim.SGD(model.parameters(), lr=0.5)\nfor epoka in range(200):\n    pred = model(X)\n    strata = strata_fn(pred, y)\n    optymalizator.zero_grad()\n    strata.backward()\n    optymalizator.step()\n    if epoka in (0, 199):\n        print(f\"epoka {epoka + 1}: strata {strata.item():.4f}\")\nprint(f\"waga {model.weight.item():.3f}, wyraz wolny {model.bias.item():.3f}\")\n",
  "wynik": "epoka 1: strata 11.3910\nepoka 200: strata 0.0113\nwaga 3.057, wyraz wolny 1.976\n",
  "kompendium": [
   "metoda-ml-keras-pytorch-praktyka-3",
   "metoda-ml-nn-mseloss",
   "metoda-ml-nn-linear"
  ],
  "wykres": false,
  "sytuacja": "<p>50 punktów leży prawie na prostej y = 3·x + 2 (z małym szumem). W Keras wystarczy fit, a w PyTorch pętlę uczącą piszesz sama/sam: przewidujesz, liczysz stratę MSE, zerujesz stare gradienty, liczysz nowe (wsteczna propagacja) i robisz krok optymalizatora.</p><p>Naucz jeden neuron przez 200 epok (SGD, krok 0.5). Jaka była strata na początku i na końcu i jaką prostą znalazł neuron?</p>",
  "dane": "tensory <code>X</code> (50×1, od 0 do 1) i <code>y</code> w kodzie startowym; ziarno 0.",
  "odpowiedz": "strata w epoce 1 i 200 (4 miejsca), waga i wyraz wolny (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Strata spada z 11.3910 do 0.0113, a neuron znajduje wagę 3.057 i wyraz wolny 1.976 — prawie dokładnie prostą 3·x + 2, z której wylosowano dane.",
  "stopnie": {
   "1": "import torch\nfrom torch import nn\ntorch.manual_seed(0)\nX = torch.linspace(0, 1, 50).reshape(-1, 1)\ny = 3 * X + 2 + 0.1 * torch.randn(50, 1)\n\n",
   "2": "import torch\nfrom torch import nn\ntorch.manual_seed(0)\nX = torch.linspace(0, 1, 50).reshape(-1, 1)\ny = 3 * X + 2 + 0.1 * torch.randn(50, 1)\n\n# TODO: jeden neuron (1 wejście → 1 wyjście), strata MSE, optymalizator SGD z krokiem 0.5\nmodel = ___\n\n# TODO: 200 epok: przewidywanie → strata → zero_grad → backward → step; wypisz stratę w epoce 1 i 200; na końcu wagę i wyraz wolny\n",
   "3": "import torch\nfrom torch import nn\ntorch.manual_seed(0)\nX = torch.linspace(0, 1, 50).reshape(-1, 1)\ny = 3 * X + 2 + 0.1 * torch.randn(50, 1)\n\nmodel = nn.Linear(1, 1)\nstrata_fn = nn.MSELoss()\noptymalizator = torch.optim.SGD(model.___(), lr=0.5)\nfor epoka in range(200):\n    pred = model(X)\n    strata = strata_fn(pred, ___)\n    optymalizator.zero_grad()\n    strata.___()\n    optymalizator.step()\n    if epoka in (0, 199):\n        print(f\"epoka {epoka + 1}: strata {strata.item():.4f}\")\nprint(f\"waga {model.weight.item():.3f}, wyraz wolny {model.bias.___():.3f}\")\n",
   "4": "import torch\nfrom torch import nn\ntorch.manual_seed(0)\nX = torch.linspace(0, 1, 50).reshape(-1, 1)\ny = 3 * X + 2 + 0.1 * torch.randn(50, 1)\n\nmodel = nn.Linear(1, 1)\n# MSE = średni kwadrat błędu\nstrata_fn = nn.MSELoss()\n# optymalizator dostaje parametry modelu, które ma poprawiać\noptymalizator = torch.optim.SGD(model.parameters(), lr=0.5)\nfor epoka in range(200):\n    pred = model(X)\n    strata = strata_fn(pred, y)\n    # 1) wyzeruj stare gradienty, 2) policz nowe, 3) zrób krok\n    optymalizator.___()\n    strata.backward()\n    optymalizator.___()\n    if epoka in (0, 199):\n        # .item() zamienia tensor z jedną liczbą na zwykłą liczbę\n        print(f\"epoka {epoka + 1}: strata {strata.___():.4f}\")\nprint(f\"waga {model.weight.item():.3f}, wyraz wolny {model.bias.item():.3f}\")\n"
  },
  "lokalny": true
 },
 {
  "type": "exercise",
  "id": "pz-ml-keras-torch-07",
  "temat": "ml-keras-torch",
  "title": "PyTorch: trzy klasy, porcje i softmax",
  "difficulty": "medium",
  "html": "<p>Trzy chmury punktów (po 100) wokół trzech środków. Sieć ma zwrócić trzy liczby — po jednej na klasę. Strata dla wielu klas w PyTorch sama zamienia te liczby na szanse (softmax w środku), więc ostatnia warstwa nie ma aktywacji. Dane podajesz porcjami po 32 i co epokę w innej kolejności.</p><p>Ile porcji ma jedna epoka? Jaki kształt ma wyjście dla 100 punktów testowych, jakie szanse dostaje pierwszy punkt i jaka jest trafność?</p><p><b>Dane:</b> tensory <code>X_train</code>, <code>y_train</code> (200) i <code>X_test</code>, <code>y_test</code> (100; klasy 0, 1, 2) w kodzie startowym; ziarno 0; Adam, krok 0.01, 30 epok; warstwa ukryta 16 neuronów z ReLU.</p><p><b>Odpowiedz:</b> liczba porcji, kształt wyjścia, szanse pierwszego punktu (3 miejsca) z jego prawdziwą klasą, trafność + jedno zdanie wniosku.</p>",
  "starter": "import torch\nfrom torch import nn\nfrom torch.utils.data import TensorDataset, DataLoader\ntorch.manual_seed(0)\nsrodki = torch.tensor([[0.0, 0.0], [3.0, 0.0], [0.0, 3.0]])\ny = torch.arange(3).repeat_interleave(100)\nX = srodki[y] + torch.randn(300, 2)\nkolejnosc = torch.randperm(300)\nX, y = X[kolejnosc], y[kolejnosc]\nX_train, y_train, X_test, y_test = X[:200], y[:200], X[200:], y[200:]\n\n# TODO: DataLoader z TensorDataset(X_train, y_train), porcje po 32, mieszanie\nporcje = ___\n\n# TODO: sieć 2 → 16 (ReLU) → 3; strata CrossEntropyLoss; Adam lr=0.01; 30 epok pętli po porcjach\n# TODO: wypisz liczbę porcji; bez gradientów przepuść X_test; kształt wyjścia, softmax 1. punktu, trafność (argmax == y_test)\n",
  "solution": "import torch\nfrom torch import nn\nfrom torch.utils.data import TensorDataset, DataLoader\ntorch.manual_seed(0)\nsrodki = torch.tensor([[0.0, 0.0], [3.0, 0.0], [0.0, 3.0]])\ny = torch.arange(3).repeat_interleave(100)\nX = srodki[y] + torch.randn(300, 2)\nkolejnosc = torch.randperm(300)\nX, y = X[kolejnosc], y[kolejnosc]\nX_train, y_train, X_test, y_test = X[:200], y[:200], X[200:], y[200:]\n\nporcje = DataLoader(TensorDataset(X_train, y_train), batch_size=32, shuffle=True)\nmodel = nn.Sequential(nn.Linear(2, 16), nn.ReLU(), nn.Linear(16, 3))\nstrata_fn = nn.CrossEntropyLoss()\noptymalizator = torch.optim.Adam(model.parameters(), lr=0.01)\nfor epoka in range(30):\n    for xb, yb in porcje:\n        strata = strata_fn(model(xb), yb)\n        optymalizator.zero_grad()\n        strata.backward()\n        optymalizator.step()\nprint(\"Porcji na epokę:\", len(porcje))\nwith torch.no_grad():\n    wyjscie = model(X_test)\nprint(\"Kształt wyjścia:\", tuple(wyjscie.shape))\nszanse = torch.softmax(wyjscie[0], dim=0)\nprint(\"Szanse pierwszego punktu:\", [round(s, 3) for s in szanse.tolist()], \"| prawdziwa klasa:\", y_test[0].item())\ntrafnosc = (wyjscie.argmax(dim=1) == y_test).float().mean().item()\nprint(f\"Trafność na teście: {trafnosc:.3f}\")\n",
  "wynik": "Porcji na epokę: 7\nKształt wyjścia: (100, 3)\nSzanse pierwszego punktu: [0.082, 0.893, 0.025] | prawdziwa klasa: 1\nTrafność na teście: 0.900\n",
  "kompendium": [
   "metoda-ml-dataloader",
   "metoda-ml-nn-crossentropyloss",
   "metoda-ml-nn-sequential",
   "metoda-ml-nn-softmax"
  ],
  "wykres": false,
  "sytuacja": "<p>Trzy chmury punktów (po 100) wokół trzech środków. Sieć ma zwrócić trzy liczby — po jednej na klasę. Strata dla wielu klas w PyTorch sama zamienia te liczby na szanse (softmax w środku), więc ostatnia warstwa nie ma aktywacji. Dane podajesz porcjami po 32 i co epokę w innej kolejności.</p><p>Ile porcji ma jedna epoka? Jaki kształt ma wyjście dla 100 punktów testowych, jakie szanse dostaje pierwszy punkt i jaka jest trafność?</p>",
  "dane": "tensory <code>X_train</code>, <code>y_train</code> (200) i <code>X_test</code>, <code>y_test</code> (100; klasy 0, 1, 2) w kodzie startowym; ziarno 0; Adam, krok 0.01, 30 epok; warstwa ukryta 16 neuronów z ReLU.",
  "odpowiedz": "liczba porcji, kształt wyjścia, szanse pierwszego punktu (3 miejsca) z jego prawdziwą klasą, trafność + jedno zdanie wniosku.",
  "wniosek": "W porcjach po 32 jedna epoka to 7 porcji (ostatnia niepełna); wyjście ma kształt (100, 3), pierwszy punkt dostaje największą szansę 0.893 dla klasy 1 i to jest jego prawdziwa klasa, a cała sieć trafia 0.900 punktów testowych.",
  "stopnie": {
   "1": "import torch\nfrom torch import nn\nfrom torch.utils.data import TensorDataset, DataLoader\ntorch.manual_seed(0)\nsrodki = torch.tensor([[0.0, 0.0], [3.0, 0.0], [0.0, 3.0]])\ny = torch.arange(3).repeat_interleave(100)\nX = srodki[y] + torch.randn(300, 2)\nkolejnosc = torch.randperm(300)\nX, y = X[kolejnosc], y[kolejnosc]\nX_train, y_train, X_test, y_test = X[:200], y[:200], X[200:], y[200:]\n\n",
   "2": "import torch\nfrom torch import nn\nfrom torch.utils.data import TensorDataset, DataLoader\ntorch.manual_seed(0)\nsrodki = torch.tensor([[0.0, 0.0], [3.0, 0.0], [0.0, 3.0]])\ny = torch.arange(3).repeat_interleave(100)\nX = srodki[y] + torch.randn(300, 2)\nkolejnosc = torch.randperm(300)\nX, y = X[kolejnosc], y[kolejnosc]\nX_train, y_train, X_test, y_test = X[:200], y[:200], X[200:], y[200:]\n\n# TODO: DataLoader z TensorDataset(X_train, y_train), porcje po 32, mieszanie\nporcje = ___\n\n# TODO: sieć 2 → 16 (ReLU) → 3; strata CrossEntropyLoss; Adam lr=0.01; 30 epok pętli po porcjach\n# TODO: wypisz liczbę porcji; bez gradientów przepuść X_test; kształt wyjścia, softmax 1. punktu, trafność (argmax == y_test)\n",
   "3": "import torch\nfrom torch import nn\nfrom torch.utils.data import TensorDataset, DataLoader\ntorch.manual_seed(0)\nsrodki = torch.tensor([[0.0, 0.0], [3.0, 0.0], [0.0, 3.0]])\ny = torch.arange(3).repeat_interleave(100)\nX = srodki[y] + torch.randn(300, 2)\nkolejnosc = torch.randperm(300)\nX, y = X[kolejnosc], y[kolejnosc]\nX_train, y_train, X_test, y_test = X[:200], y[:200], X[200:], y[200:]\n\nporcje = DataLoader(TensorDataset(X_train, y_train), batch_size=___, shuffle=True)\nmodel = nn.Sequential(nn.Linear(2, 16), nn.ReLU(), nn.Linear(16, ___))\nstrata_fn = nn.CrossEntropyLoss()\noptymalizator = torch.optim.Adam(model.parameters(), lr=0.01)\nfor epoka in range(30):\n    for xb, yb in ___:\n        strata = strata_fn(model(xb), yb)\n        optymalizator.zero_grad()\n        strata.backward()\n        optymalizator.step()\nprint(\"Porcji na epokę:\", len(porcje))\nwith torch.no_grad():\n    wyjscie = model(X_test)\nprint(\"Kształt wyjścia:\", tuple(wyjscie.shape))\nszanse = torch.softmax(wyjscie[0], dim=0)\nprint(\"Szanse pierwszego punktu:\", [round(s, 3) for s in szanse.tolist()], \"| prawdziwa klasa:\", y_test[0].item())\ntrafnosc = (wyjscie.___(dim=1) == y_test).float().mean().item()\nprint(f\"Trafność na teście: {trafnosc:.3f}\")\n",
   "4": "import torch\nfrom torch import nn\nfrom torch.utils.data import TensorDataset, DataLoader\ntorch.manual_seed(0)\nsrodki = torch.tensor([[0.0, 0.0], [3.0, 0.0], [0.0, 3.0]])\ny = torch.arange(3).repeat_interleave(100)\nX = srodki[y] + torch.randn(300, 2)\nkolejnosc = torch.randperm(300)\nX, y = X[kolejnosc], y[kolejnosc]\nX_train, y_train, X_test, y_test = X[:200], y[:200], X[200:], y[200:]\n\n# shuffle=True — w każdej epoce inna kolejność porcji\nporcje = DataLoader(TensorDataset(X_train, y_train), batch_size=32, shuffle=___)\n# ostatnia warstwa BEZ softmax — CrossEntropyLoss robi go w środku\nmodel = nn.Sequential(nn.Linear(2, 16), nn.___(), nn.Linear(16, 3))\nstrata_fn = nn.___()\noptymalizator = torch.optim.Adam(model.parameters(), lr=0.01)\nfor epoka in range(30):\n    # xb, yb = jedna porcja przykładów i ich klas\n    for xb, yb in porcje:\n        strata = strata_fn(model(xb), yb)\n        optymalizator.zero_grad()\n        strata.backward()\n        optymalizator.step()\nprint(\"Porcji na epokę:\", len(porcje))\n# no_grad — tylko przewidujesz, bez liczenia gradientów\nwith torch.___():\n    wyjscie = model(X_test)\nprint(\"Kształt wyjścia:\", tuple(wyjscie.shape))\n# softmax zamienia 3 liczby na szanse sumujące się do 1\nszanse = torch.softmax(wyjscie[0], dim=0)\nprint(\"Szanse pierwszego punktu:\", [round(s, 3) for s in szanse.tolist()], \"| prawdziwa klasa:\", y_test[0].item())\n# argmax(dim=1) = numer klasy z największą liczbą w każdym wierszu\ntrafnosc = (wyjscie.argmax(dim=1) == y_test).float().mean().item()\nprint(f\"Trafność na teście: {trafnosc:.3f}\")\n"
  },
  "lokalny": true
 },
 {
  "type": "exercise",
  "id": "pz-ml-keras-torch-08",
  "temat": "ml-keras-torch",
  "title": "PyTorch: kształty przez całą CNN",
  "difficulty": "hard",
  "html": "<p>Porcja 4 obrazków 28×28 (jak cyfry MNIST) w kolejności PyTorch: porcja × kanały × wysokość × szerokość. Sieć: konwolucja 8 filtrów z ramką 1 → ReLU → pooling 2 → konwolucja 16 filtrów bez ramki → ReLU → pooling 2 → spłaszczenie → 10 klas.</p><p>Przepuść porcję warstwa po warstwie i wypisz kształt po każdej oraz jej liczbę parametrów. Ile parametrów ma cała sieć — i która warstwa ma ich najwięcej?</p><p><b>Dane:</b> tensor <code>x</code> (4×1×28×28, losowe liczby, ziarno 0) w kodzie startowym; obie konwolucje z filtrem 3×3 (<code>kernel_size=3</code>).</p><p><b>Odpowiedz:</b> kształt wejścia, kształt i parametry po każdej z 8 warstw oraz razem + jedno zdanie wniosku.</p>",
  "starter": "import torch\nfrom torch import nn\ntorch.manual_seed(0)\nx = torch.randn(4, 1, 28, 28)\n\n# TODO: nn.Sequential: Conv2d(1→8, 3, padding=1), ReLU, MaxPool2d(2), Conv2d(8→16, 3), ReLU, MaxPool2d(2), Flatten, Linear(16·6·6 → 10)\nmodel = ___\n\n# TODO: wypisz kształt wejścia; w pętli po warstwach: x = warstwa(x), kształt i liczba parametrów warstwy; na końcu suma wszystkich parametrów\n",
  "solution": "import torch\nfrom torch import nn\ntorch.manual_seed(0)\nx = torch.randn(4, 1, 28, 28)\n\nmodel = nn.Sequential(\n    nn.Conv2d(1, 8, kernel_size=3, padding=1),\n    nn.ReLU(),\n    nn.MaxPool2d(2),\n    nn.Conv2d(8, 16, kernel_size=3),\n    nn.ReLU(),\n    nn.MaxPool2d(2),\n    nn.Flatten(),\n    nn.Linear(16 * 6 * 6, 10),\n)\nprint(\"wejście:\", tuple(x.shape))\nfor warstwa in model:\n    x = warstwa(x)\n    parametry = sum(p.numel() for p in warstwa.parameters())\n    print(f\"{warstwa.__class__.__name__}: {tuple(x.shape)}, parametrów {parametry}\")\nprint(\"Razem parametrów:\", sum(p.numel() for p in model.parameters()))\n",
  "wynik": "wejście: (4, 1, 28, 28)\nConv2d: (4, 8, 28, 28), parametrów 80\nReLU: (4, 8, 28, 28), parametrów 0\nMaxPool2d: (4, 8, 14, 14), parametrów 0\nConv2d: (4, 16, 12, 12), parametrów 1168\nReLU: (4, 16, 12, 12), parametrów 0\nMaxPool2d: (4, 16, 6, 6), parametrów 0\nFlatten: (4, 576), parametrów 0\nLinear: (4, 10), parametrów 5770\nRazem parametrów: 7018\n",
  "kompendium": [
   "metoda-ml-nn-conv2d",
   "metoda-ml-nn-maxpool2d",
   "metoda-ml-nn-flatten",
   "pojecie-tensor-obrazu",
   "metoda-ml-cnn-wprowadzenie-2"
  ],
  "wykres": false,
  "sytuacja": "<p>Porcja 4 obrazków 28×28 (jak cyfry MNIST) w kolejności PyTorch: porcja × kanały × wysokość × szerokość. Sieć: konwolucja 8 filtrów z ramką 1 → ReLU → pooling 2 → konwolucja 16 filtrów bez ramki → ReLU → pooling 2 → spłaszczenie → 10 klas.</p><p>Przepuść porcję warstwa po warstwie i wypisz kształt po każdej oraz jej liczbę parametrów. Ile parametrów ma cała sieć — i która warstwa ma ich najwięcej?</p>",
  "dane": "tensor <code>x</code> (4×1×28×28, losowe liczby, ziarno 0) w kodzie startowym; obie konwolucje z filtrem 3×3 (<code>kernel_size=3</code>).",
  "odpowiedz": "kształt wejścia, kształt i parametry po każdej z 8 warstw oraz razem + jedno zdanie wniosku.",
  "wniosek": "Ramka 1 zachowuje 28×28, pooling robi 14×14, druga konwolucja bez ramki 12×12, pooling 6×6, a po spłaszczeniu jest 576 liczb; z 7018 parametrów aż 5770 ma ostatnia warstwa gęsta, a obie konwolucje razem tylko 80 + 1168.",
  "stopnie": {
   "1": "import torch\nfrom torch import nn\ntorch.manual_seed(0)\nx = torch.randn(4, 1, 28, 28)\n\n",
   "2": "import torch\nfrom torch import nn\ntorch.manual_seed(0)\nx = torch.randn(4, 1, 28, 28)\n\n# TODO: nn.Sequential: Conv2d(1→8, 3, padding=1), ReLU, MaxPool2d(2), Conv2d(8→16, 3), ReLU, MaxPool2d(2), Flatten, Linear(16·6·6 → 10)\nmodel = ___\n\n# TODO: wypisz kształt wejścia; w pętli po warstwach: x = warstwa(x), kształt i liczba parametrów warstwy; na końcu suma wszystkich parametrów\n",
   "3": "import torch\nfrom torch import nn\ntorch.manual_seed(0)\nx = torch.randn(4, 1, 28, 28)\n\nmodel = nn.Sequential(\n    nn.Conv2d(1, 8, kernel_size=3, padding=___),\n    nn.ReLU(),\n    nn.MaxPool2d(2),\n    nn.Conv2d(___, 16, kernel_size=3),\n    nn.ReLU(),\n    nn.MaxPool2d(2),\n    nn.Flatten(),\n    nn.Linear(16 * 6 * 6, 10),\n)\nprint(\"wejście:\", tuple(x.shape))\nfor warstwa in model:\n    x = ___(x)\n    parametry = sum(p.numel() for p in warstwa.parameters())\n    print(f\"{warstwa.__class__.__name__}: {tuple(x.shape)}, parametrów {parametry}\")\nprint(\"Razem parametrów:\", sum(p.numel() for p in model.___()))\n",
   "4": "import torch\nfrom torch import nn\ntorch.manual_seed(0)\nx = torch.randn(4, 1, 28, 28)\n\nmodel = nn.Sequential(\n    # Conv2d(kanały wejścia, filtry, rozmiar filtra) — padding=1 zachowuje 28×28\n    nn.Conv2d(1, 8, kernel_size=3, padding=1),\n    nn.ReLU(),\n    nn.MaxPool2d(___),\n    nn.Conv2d(8, 16, kernel_size=3),\n    nn.ReLU(),\n    nn.MaxPool2d(2),\n    nn.___(),\n    # 16 map 6×6 po spłaszczeniu\n    nn.Linear(16 * ___ * 6, 10),\n)\nprint(\"wejście:\", tuple(x.shape))\n# po nn.Sequential da się przejść pętlą — warstwa po warstwie\nfor warstwa in model:\n    x = warstwa(x)\n    parametry = sum(p.___() for p in warstwa.parameters())\n    # __class__.__name__ = nazwa klasy warstwy (Conv2d, ReLU…)\n    print(f\"{warstwa.__class__.__name__}: {tuple(x.shape)}, parametrów {parametry}\")\nprint(\"Razem parametrów:\", sum(p.numel() for p in model.parameters()))\n"
  },
  "lokalny": true,
  "kartkaDodatek": {
   "cel": "<p><b>Co liczymy?</b> Bok mapy po każdej warstwie i parametry obu konwolucji.</p><p><b>Po co?</b> Liczba w <code>nn.Linear(16 * 6 * 6, 10)</code> musi się zgadzać — inaczej PyTorch zgłosi błąd kształtu.</p>",
   "tabela": {
    "naglowki": [
     "Warstwa",
     "Ustawienie"
    ],
    "wiersze": [
     [
      "wejście",
      "1 kanał, 28×28"
     ],
     [
      "Conv2d",
      "8 filtrów 3×3, ramka 1"
     ],
     [
      "MaxPool2d",
      "2"
     ],
     [
      "Conv2d",
      "16 filtrów 3×3, bez ramki"
     ],
     [
      "MaxPool2d",
      "2"
     ]
    ]
   },
   "kroki": [
    {
     "tytul": "Krok 1. Bok mapy",
     "opis": "<ol><li>Konwolucja: n − k + 2·p + 1 (krok 1).</li><li>Pooling 2: bok dzielisz przez 2.</li></ol>",
     "linie": [
      {
       "dz": "28 − 3 + 2 × 1 + 1",
       "odp": 28,
       "skad": "po 1. konwolucji"
      },
      {
       "dz": "28 : 2",
       "odp": 14,
       "skad": "po poolingu"
      },
      {
       "dz": "14 − 3 + 1",
       "odp": 12,
       "skad": "po 2. konwolucji"
      },
      {
       "dz": "12 : 2",
       "odp": 6,
       "skad": "po poolingu"
      }
     ],
     "znaczy": "Na końcu 16 map 6×6 → 16 · 6 · 6 = 576 liczb do warstwy gęstej."
    },
    {
     "tytul": "Krok 2. Parametry",
     "opis": "<ol><li>Konwolucja: (k · k · kanały wejścia + 1) · filtry.</li><li>Gęsta: (wejścia + 1) · wyjścia.</li></ol>",
     "linie": [
      {
       "dz": "(3 × 3 × 1 + 1) × 8",
       "odp": 80,
       "skad": "1. konwolucja"
      },
      {
       "dz": "(3 × 3 × 8 + 1) × 16",
       "odp": 1168,
       "skad": "2. konwolucja"
      },
      {
       "dz": "(576 + 1) × 10",
       "odp": 5770,
       "skad": "warstwa gęsta"
      }
     ],
     "znaczy": "Najwięcej wag ma warstwa gęsta — dlatego często zamienia się ją na pooling globalny."
    }
   ],
   "wniosek": "<p>W PyTorch kanały są na DRUGIM miejscu (N, C, H, W), w Keras na końcu (N, H, W, C). Wzory na rozmiar i parametry są te same.</p>",
   "dalej": "<p><b>Co robi się zaraz potem:</b> pętla ucząca jak w zadaniu z trzema klasami (CrossEntropyLoss, porcje z DataLoader) — na prawdziwych obrazkach, np. MNIST z torchvision.</p>"
  }
 }
]);
