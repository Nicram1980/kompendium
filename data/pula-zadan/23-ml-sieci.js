// PULA ZADAŃ (tryb „Bez AI” generatora w Pracowni) — temat: ML: sieci neuronowe (MLP).
// AUTOGENEROWANE ze specyfikacji; „Ma wyjść” = prawdziwy wydruk rozwiązania wzorcowego. Każde zadanie samodzielne.
window.PULA_ZADAN = (window.PULA_ZADAN || []).concat([
 {
  "type": "exercise",
  "id": "pz-ml-sieci-01",
  "temat": "ml-sieci",
  "title": "Pierwsza sieć: punkty w kole",
  "difficulty": "easy",
  "html": "<p>Na tarczy jest 300 punktów: jedne w środku, drugie na pierścieniu dookoła. Żadna prosta linia ich nie rozdzieli. Sprawdzasz, czy poradzi sobie mała sieć neuronowa z jedną warstwą ukrytą (10 neuronów).</p><p>Ile epok się uczyła, jaką ma trafność na nauce i na sprawdzianie i jakie kształty mają jej tablice wag?</p><p><b>Dane:</b> tablice <code>X</code> (2 współrzędne) i <code>y</code> (0 = pierścień, 1 = środek) z <code>make_circles</code> w kodzie startowym; sprawdzian 30%, <code>random_state=0</code>; <code>learning_rate_init=0.01</code>; <code>max_iter=2000</code>.</p><p><b>Odpowiedz:</b> liczba epok, trafność na nauce i na sprawdzianie (3 miejsca) i kształty wag + jedno zdanie wniosku.</p>",
  "starter": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\n\n# TODO: sieć z jedną warstwą 10 neuronów (learning_rate_init=0.01, max_iter=2000, random_state=0)\nsiec = ___\n\n# TODO: naucz; wypisz liczbę epok (n_iter_), trafność na nauce i sprawdzianie, kształty wag (coefs_)\n",
  "solution": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nsiec = MLPClassifier(hidden_layer_sizes=(10,), learning_rate_init=0.01, max_iter=2000, random_state=0)\nsiec.fit(X_train, y_train)\nprint(\"Epok nauki:\", siec.n_iter_)\nprint(f\"Trafność — nauka: {siec.score(X_train, y_train):.3f}, sprawdzian: {siec.score(X_test, y_test):.3f}\")\nprint(\"Kształty wag:\", [w.shape for w in siec.coefs_])\n",
  "wynik": "Epok nauki: 349\nTrafność — nauka: 0.986, sprawdzian: 0.989\nKształty wag: [(2, 10), (10, 1)]\n",
  "kompendium": [
   "metoda-ml-sieci-neuronowe-3",
   "metoda-ml-architektury-transfer-3"
  ],
  "wykres": false,
  "sytuacja": "<p>Na tarczy jest 300 punktów: jedne w środku, drugie na pierścieniu dookoła. Żadna prosta linia ich nie rozdzieli. Sprawdzasz, czy poradzi sobie mała sieć neuronowa z jedną warstwą ukrytą (10 neuronów).</p><p>Ile epok się uczyła, jaką ma trafność na nauce i na sprawdzianie i jakie kształty mają jej tablice wag?</p>",
  "dane": "tablice <code>X</code> (2 współrzędne) i <code>y</code> (0 = pierścień, 1 = środek) z <code>make_circles</code> w kodzie startowym; sprawdzian 30%, <code>random_state=0</code>; <code>learning_rate_init=0.01</code>; <code>max_iter=2000</code>.",
  "odpowiedz": "liczba epok, trafność na nauce i na sprawdzianie (3 miejsca) i kształty wag + jedno zdanie wniosku.",
  "wniosek": "Po 349 epokach sieć trafia 0.989 punktów ze sprawdzianu; ma dwie tablice wag — (2, 10): z 2 wejść do 10 neuronów i (10, 1): z 10 neuronów do jednego wyjścia.",
  "stopnie": {
   "1": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\n",
   "2": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\n\n# TODO: sieć z jedną warstwą 10 neuronów (learning_rate_init=0.01, max_iter=2000, random_state=0)\nsiec = ___\n\n# TODO: naucz; wypisz liczbę epok (n_iter_), trafność na nauce i sprawdzianie, kształty wag (coefs_)\n",
   "3": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nsiec = MLPClassifier(hidden_layer_sizes=(___,), learning_rate_init=0.01, max_iter=2000, random_state=0)\nsiec.fit(X_train, y_train)\nprint(\"Epok nauki:\", siec.___)\nprint(f\"Trafność — nauka: {siec.score(X_train, y_train):.3f}, sprawdzian: {siec.score(___, y_test):.3f}\")\nprint(\"Kształty wag:\", [w.shape for w in siec.___])\n",
   "4": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\n# hidden_layer_sizes=(10,) = jedna warstwa ukryta z 10 neuronami (przecinek = krotka)\nsiec = ___(hidden_layer_sizes=(10,), learning_rate_init=0.01, max_iter=2000, random_state=0)\nsiec.fit(X_train, y_train)\n# n_iter_ = ile epok (przejść przez dane) trwała nauka\nprint(\"Epok nauki:\", siec.n_iter_)\nprint(f\"Trafność — nauka: {siec.___(X_train, y_train):.3f}, sprawdzian: {siec.score(X_test, y_test):.3f}\")\n# coefs_ = lista tablic wag, po jednej między kolejnymi warstwami\nprint(\"Kształty wag:\", [w.___ for w in siec.coefs_])\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-sieci-02",
  "temat": "ml-sieci",
  "title": "Bez aktywacji sieć jest tylko prostą",
  "difficulty": "medium",
  "html": "<p>Funkcja aktywacji to „zgięcie”, które neuron robi z wyniku przed oddaniem go dalej. Bez zgięcia (aktywacja <code>identity</code>) cała sieć, choćby miała wiele neuronów, rysuje tylko prostą granicę.</p><p>Sprawdź to na punktach w kole: jaką trafność daje ta sama sieć z czterema różnymi aktywacjami?</p><p><b>Dane:</b> tablice <code>X</code>, <code>y</code> z <code>make_circles</code> w kodzie startowym; sprawdzian 30%, <code>random_state=0</code>; 10 neuronów, <code>solver=\"lbfgs\"</code>; <code>max_iter=3000</code>.</p><p><b>Odpowiedz:</b> trafność na sprawdzianie dla <code>identity</code>, <code>logistic</code>, <code>tanh</code>, <code>relu</code> (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\n\n# TODO: dla każdej aktywacji: sieć 10 neuronów (max_iter=3000, solver=\"lbfgs\", random_state=0), trafność na sprawdzianie\nfor aktywacja in [\"identity\", \"logistic\", \"tanh\", \"relu\"]:\n    ___\n",
  "solution": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nfor aktywacja in [\"identity\", \"logistic\", \"tanh\", \"relu\"]:\n    siec = MLPClassifier(hidden_layer_sizes=(10,), activation=aktywacja, max_iter=3000, solver=\"lbfgs\", random_state=0)\n    siec.fit(X_train, y_train)\n    print(f\"{aktywacja}: sprawdzian {siec.score(X_test, y_test):.3f}\")\n",
  "wynik": "identity: sprawdzian 0.411\nlogistic: sprawdzian 0.989\ntanh: sprawdzian 0.989\nrelu: sprawdzian 0.978\n",
  "kompendium": [
   "metoda-ml-akt-gdzie",
   "metoda-ml-akt-identity",
   "metoda-ml-akt-relu"
  ],
  "wykres": false,
  "sytuacja": "<p>Funkcja aktywacji to „zgięcie”, które neuron robi z wyniku przed oddaniem go dalej. Bez zgięcia (aktywacja <code>identity</code>) cała sieć, choćby miała wiele neuronów, rysuje tylko prostą granicę.</p><p>Sprawdź to na punktach w kole: jaką trafność daje ta sama sieć z czterema różnymi aktywacjami?</p>",
  "dane": "tablice <code>X</code>, <code>y</code> z <code>make_circles</code> w kodzie startowym; sprawdzian 30%, <code>random_state=0</code>; 10 neuronów, <code>solver=\"lbfgs\"</code>; <code>max_iter=3000</code>.",
  "odpowiedz": "trafność na sprawdzianie dla <code>identity</code>, <code>logistic</code>, <code>tanh</code>, <code>relu</code> (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Bez aktywacji (identity) sieć trafia tylko 0.411 — gorzej niż rzut monetą, bo prostą nie da się oddzielić koła od pierścienia; z każdą „zginającą” aktywacją (logistic i tanh po 0.989, relu 0.978) sieć prawie się nie myli.",
  "stopnie": {
   "1": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\n",
   "2": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\n\n# TODO: dla każdej aktywacji: sieć 10 neuronów (max_iter=3000, solver=\"lbfgs\", random_state=0), trafność na sprawdzianie\nfor aktywacja in [\"identity\", \"logistic\", \"tanh\", \"relu\"]:\n    ___\n",
   "3": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nfor aktywacja in [\"identity\", \"logistic\", \"tanh\", \"relu\"]:\n    siec = MLPClassifier(hidden_layer_sizes=(10,), activation=___, max_iter=3000, solver=\"lbfgs\", random_state=0)\n    siec.___(X_train, y_train)\n    print(f\"{aktywacja}: sprawdzian {siec.score(X_test, ___):.3f}\")\n",
   "4": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nfor aktywacja in [\"identity\", \"logistic\", \"tanh\", \"relu\"]:\n    # activation = funkcja aktywacji w warstwie ukrytej (w sklearn podaje się ją nazwą)\n    siec = MLPClassifier(hidden_layer_sizes=(10,), activation=aktywacja, max_iter=3000, solver=___, random_state=0)\n    siec.fit(X_train, y_train)\n    print(f\"{aktywacja}: sprawdzian {siec.___(X_test, y_test):.3f}\")\n"
  },
  "kartkaDodatek": {
   "cel": "<p><b>Co liczymy?</b> Jedno przejście przez malutką sieć: 2 wejścia → 2 neurony z ReLU → 1 wyjście z sigmoidą (szansa klasy 1).</p><p><b>Po co?</b> Żeby zobaczyć, co robi aktywacja: ReLU zamienia minusy na 0, sigmoida zamienia dowolną liczbę na szansę od 0 do 1.</p>",
   "tabela": {
    "naglowki": [
     "Co",
     "Wartość"
    ],
    "wiersze": [
     [
      "wejście x",
      "[2, 1]"
     ],
     [
      "neuron A: wagi",
      "[0.5, −1.0], bez wyrazu wolnego"
     ],
     [
      "neuron B: wagi",
      "[1.0, 2.0], bez wyrazu wolnego"
     ],
     [
      "wyjście: wagi",
      "[1.0, 0.5], wyraz wolny −1"
     ]
    ]
   },
   "kroki": [
    {
     "tytul": "Krok 1. Neurony ukryte — suma ważona",
     "opis": "<ol><li>Każde wejście mnożysz przez wagę neuronu.</li><li>Dodajesz wyniki.</li></ol>",
     "linie": [
      {
       "dz": "0.5 × 2 + (−1) × 1",
       "odp": 0,
       "skad": "neuron A"
      },
      {
       "dz": "1 × 2 + 2 × 1",
       "odp": 4,
       "skad": "neuron B"
      }
     ],
     "znaczy": "Neuron A dał 0, neuron B dał 4."
    },
    {
     "tytul": "Krok 2. ReLU",
     "opis": "<ol><li>ReLU: liczba ujemna → 0, liczba dodatnia zostaje.</li></ol>",
     "linie": [
      {
       "dz": "0",
       "odp": 0,
       "skad": "ReLU(0) = 0"
      },
      {
       "dz": "4",
       "odp": 4,
       "skad": "ReLU(4) = 4"
      }
     ],
     "znaczy": "Tu nic się nie zmieniło, ale gdyby neuron A dał np. −3, ReLU zrobiłaby z tego 0 — to jest „zgięcie”."
    },
    {
     "tytul": "Krok 3. Wyjście i sigmoida",
     "opis": "<ol><li>Wyniki z kroku 2 mnożysz przez wagi wyjścia, dodajesz, dodajesz wyraz wolny −1.</li><li>Sigmoida: 1 : (1 + e^(−z)) — na kalkulatorze e^(−1) ≈ 0.368.</li></ol>",
     "linie": [
      {
       "dz": "1 × 0 + 0.5 × 4 − 1",
       "odp": 1,
       "skad": "z na wyjściu"
      },
      {
       "dz": "1 : (1 + e^(−1))",
       "odp": 0.731,
       "skad": "szansa klasy 1",
       "tol": 0.002
      }
     ],
     "znaczy": "Sieć daje szansę ok. 0.73 → przy progu 0.5 mówi „klasa 1”."
    }
   ],
   "wniosek": "<p>Sieć to mnożenia i dodawania przeplatane aktywacjami. Bez aktywacji kolejne mnożenia dałyby się złożyć w jedno — i sieć byłaby zwykłą prostą (dlatego <code>identity</code> przegrywa na kole).</p>",
   "dalej": "<p><b>Co robi się zaraz potem:</b> porównuje się wynik z prawdziwą klasą (strata, np. entropia krzyżowa) i poprawia wagi (wsteczna propagacja) — to robi <code>fit</code>.</p>"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-sieci-03",
  "temat": "ml-sieci",
  "title": "Sieć i wina: znowu skalowanie",
  "difficulty": "medium",
  "html": "<p>Sieć neuronowa uczy się małymi krokami, poprawiając wagi. Gdy jedna cecha wina ma wartości w tysiącach, a inna poniżej jednego, kroki są dobrane „pod” tę dużą — i nauka się sypie.</p><p>Porównaj sieć bez skalowania i ze skalowaniem: trafność na sprawdzianie i liczbę epok nauki.</p><p><b>Dane:</b> publiczny zbiór <b>wine</b> (sklearn) w kodzie startowym; sprawdzian 30% ze <code>stratify</code>, <code>random_state=0</code>; 20 neuronów; <code>max_iter=2000</code>.</p><p><b>Odpowiedz:</b> trafność (3 miejsca) i liczba epok dla obu wersji + jedno zdanie wniosku.</p>",
  "starter": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n\n# TODO: sieć 20 neuronów (max_iter=2000, random_state=0) bez skalowania\nsurowa = ___\n\n# TODO: ta sama sieć w potoku ze StandardScaler\n# TODO: trafność na sprawdzianie i liczba epok (n_iter_; w potoku: ostatni krok [-1])\n",
  "solution": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nsurowa = MLPClassifier(hidden_layer_sizes=(20,), max_iter=2000, random_state=0).fit(X_train, y_train)\nskalowana = make_pipeline(StandardScaler(), MLPClassifier(hidden_layer_sizes=(20,), max_iter=2000, random_state=0)).fit(X_train, y_train)\nprint(f\"Bez skalowania: sprawdzian {surowa.score(X_test, y_test):.3f}, epok {surowa.n_iter_}\")\nprint(f\"Ze skalowaniem: sprawdzian {skalowana.score(X_test, y_test):.3f}, epok {skalowana[-1].n_iter_}\")\n",
  "wynik": "Bez skalowania: sprawdzian 0.389, epok 12\nZe skalowaniem: sprawdzian 1.000, epok 485\n",
  "kompendium": [
   "metoda-ml-sieci-neuronowe-3",
   "pojecie-standaryzacja",
   "metoda-slownik-idiomy-gradient-3"
  ],
  "wykres": false,
  "sytuacja": "<p>Sieć neuronowa uczy się małymi krokami, poprawiając wagi. Gdy jedna cecha wina ma wartości w tysiącach, a inna poniżej jednego, kroki są dobrane „pod” tę dużą — i nauka się sypie.</p><p>Porównaj sieć bez skalowania i ze skalowaniem: trafność na sprawdzianie i liczbę epok nauki.</p>",
  "dane": "publiczny zbiór <b>wine</b> (sklearn) w kodzie startowym; sprawdzian 30% ze <code>stratify</code>, <code>random_state=0</code>; 20 neuronów; <code>max_iter=2000</code>.",
  "odpowiedz": "trafność (3 miejsca) i liczba epok dla obu wersji + jedno zdanie wniosku.",
  "wniosek": "Bez skalowania sieć poddaje się po 12 epokach z trafnością 0.389 (prawie zgadywanie między trzema odmianami), a ze skalowaniem uczy się 485 epok i trafia 1.000 — przed siecią skalowanie jest obowiązkowe.",
  "stopnie": {
   "1": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True)\n\n",
   "2": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n\n# TODO: sieć 20 neuronów (max_iter=2000, random_state=0) bez skalowania\nsurowa = ___\n\n# TODO: ta sama sieć w potoku ze StandardScaler\n# TODO: trafność na sprawdzianie i liczba epok (n_iter_; w potoku: ostatni krok [-1])\n",
   "3": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nsurowa = MLPClassifier(hidden_layer_sizes=(20,), max_iter=2000, random_state=0).fit(X_train, y_train)\nskalowana = make_pipeline(___, MLPClassifier(hidden_layer_sizes=(20,), max_iter=2000, random_state=0)).fit(X_train, y_train)\nprint(f\"Bez skalowania: sprawdzian {surowa.score(X_test, y_test):.3f}, epok {surowa.___}\")\nprint(f\"Ze skalowaniem: sprawdzian {skalowana.score(X_test, y_test):.3f}, epok {skalowana[___].n_iter_}\")\n",
   "4": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nsurowa = MLPClassifier(hidden_layer_sizes=(___,), max_iter=2000, random_state=0).fit(X_train, y_train)\n# potok: najpierw skaler, potem sieć\nskalowana = ___(StandardScaler(), MLPClassifier(hidden_layer_sizes=(20,), max_iter=2000, random_state=0)).fit(X_train, y_train)\nprint(f\"Bez skalowania: sprawdzian {surowa.score(X_test, y_test):.3f}, epok {surowa.n_iter_}\")\n# [-1] = ostatni krok potoku (sieć)\nprint(f\"Ze skalowaniem: sprawdzian {skalowana.score(X_test, y_test):.3f}, epok {skalowana[-1].___}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-sieci-04",
  "temat": "ml-sieci",
  "title": "Długość kroku uczenia: za mały, w sam raz, za duży",
  "difficulty": "medium",
  "html": "<p>Sieć poprawia wagi krokami; długość kroku ustawia <code>learning_rate_init</code>. Za krótki krok — nauka stoi w miejscu; za długi — sieć „przeskakuje” dobre rozwiązanie i błąd skacze.</p><p>Ucz tę samą sieć 40 epok z czterema długościami kroku. Jak zmienia się strata (błąd) po 1., 10. i 40. epoce?</p><p><b>Dane:</b> tablice <code>X</code>, <code>y</code> z <code>make_circles</code> w kodzie startowym; 10 neuronów, nauka epoka po epoce (<code>partial_fit</code>, 40 razy); kroki 0.0001, 0.01, 0.1 i 10.0; <code>random_state=0</code>.</p><p><b>Odpowiedz:</b> strata po 1., 10. i 40. epoce dla każdego kroku (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.neural_network import MLPClassifier\n\n# TODO: dla każdego kroku: sieć 10 neuronów (learning_rate_init=krok, random_state=0),\n#       40 razy partial_fit(X, y, classes=[0, 1]), potem strata po 1., 10. i ostatniej epoce (loss_curve_)\nfor krok in [0.0001, 0.01, 0.1, 10.0]:\n    siec = ___\n",
  "solution": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.neural_network import MLPClassifier\nfor krok in [0.0001, 0.01, 0.1, 10.0]:\n    siec = MLPClassifier(hidden_layer_sizes=(10,), learning_rate_init=krok, random_state=0)\n    for epoka in range(40):\n        siec.partial_fit(X, y, classes=[0, 1])\n    straty = siec.loss_curve_\n    print(f\"krok {krok}: strata po 1. epoce {straty[0]:.3f}, po 10. {straty[9]:.3f}, po 40. {straty[-1]:.3f}\")\n",
  "wynik": "krok 0.0001: strata po 1. epoce 0.734, po 10. 0.734, po 40. 0.731\nkrok 0.01: strata po 1. epoce 0.733, po 10. 0.688, po 40. 0.588\nkrok 0.1: strata po 1. epoce 0.721, po 10. 0.515, po 40. 0.051\nkrok 10.0: strata po 1. epoce 5.896, po 10. 3.931, po 40. 0.603\n",
  "kompendium": [
   "metoda-ml-funkcja-bledu-gradient-1",
   "metoda-ml-uczenie-sieci-5",
   "metoda-ml-opt-gdzie"
  ],
  "wykres": false,
  "sytuacja": "<p>Sieć poprawia wagi krokami; długość kroku ustawia <code>learning_rate_init</code>. Za krótki krok — nauka stoi w miejscu; za długi — sieć „przeskakuje” dobre rozwiązanie i błąd skacze.</p><p>Ucz tę samą sieć 40 epok z czterema długościami kroku. Jak zmienia się strata (błąd) po 1., 10. i 40. epoce?</p>",
  "dane": "tablice <code>X</code>, <code>y</code> z <code>make_circles</code> w kodzie startowym; 10 neuronów, nauka epoka po epoce (<code>partial_fit</code>, 40 razy); kroki 0.0001, 0.01, 0.1 i 10.0; <code>random_state=0</code>.",
  "odpowiedz": "strata po 1., 10. i 40. epoce dla każdego kroku (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Krok 0.0001 prawie nic nie zmienia (0.734 → 0.731), 0.01 uczy się powoli (0.588), 0.1 schodzi najniżej (0.051), a 10.0 zaczyna od ogromnej straty 5.896 i po 40 epokach ma 0.603 — za długi krok szkodzi tak samo jak za krótki.",
  "stopnie": {
   "1": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\n",
   "2": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.neural_network import MLPClassifier\n\n# TODO: dla każdego kroku: sieć 10 neuronów (learning_rate_init=krok, random_state=0),\n#       40 razy partial_fit(X, y, classes=[0, 1]), potem strata po 1., 10. i ostatniej epoce (loss_curve_)\nfor krok in [0.0001, 0.01, 0.1, 10.0]:\n    siec = ___\n",
   "3": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.neural_network import MLPClassifier\nfor krok in [0.0001, 0.01, 0.1, 10.0]:\n    siec = MLPClassifier(hidden_layer_sizes=(10,), learning_rate_init=___, random_state=0)\n    for epoka in range(___):\n        siec.___(X, y, classes=[0, 1])\n    straty = siec.loss_curve_\n    print(f\"krok {krok}: strata po 1. epoce {straty[0]:.3f}, po 10. {straty[___]:.3f}, po 40. {straty[-1]:.3f}\")\n",
   "4": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.neural_network import MLPClassifier\nfor krok in [0.0001, 0.01, 0.1, 10.0]:\n    # learning_rate_init = długość kroku przy poprawianiu wag\n    siec = MLPClassifier(hidden_layer_sizes=(10,), learning_rate_init=krok, random_state=0)\n    for epoka in range(40):\n        # partial_fit = JEDNA epoka nauki; classes trzeba podać przy pierwszym wywołaniu\n        siec.partial_fit(X, y, classes=[0, ___])\n    # loss_curve_ = lista strat po każdej epoce\n    straty = siec.___\n    # [0] = pierwsza epoka, [9] = dziesiąta, [-1] = ostatnia\n    print(f\"krok {krok}: strata po 1. epoce {straty[___]:.3f}, po 10. {straty[9]:.3f}, po 40. {straty[-1]:.3f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-sieci-05",
  "temat": "ml-sieci",
  "title": "Kara za duże wagi: parametr alpha",
  "difficulty": "hard",
  "html": "<p>Masz tylko 60 punktów do nauki i dość dużą sieć (dwie warstwy po 50 neuronów). Taka sieć łatwo „wkuwa” każdy zaszumiony punkt. Parametr <code>alpha</code> dodaje karę za duże wagi — sieć musi rysować gładszą granicę.</p><p>Jak zmienia się trafność na nauce i na sprawdzianie przy coraz większej karze? Która kara jest najlepsza?</p><p><b>Dane:</b> tablice <code>X</code>, <code>y</code> z <code>make_moons</code> (100 punktów, mocny szum) w kodzie startowym; sprawdzian 40%, <code>random_state=0</code>; sieć (50, 50); <code>alpha</code> = 0.0001, 0.1, 1.0 i 10.0; <code>max_iter=3000</code>.</p><p><b>Odpowiedz:</b> trafność na nauce i sprawdzianie dla czterech wartości <code>alpha</code> (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "from sklearn.datasets import make_moons\nX, y = make_moons(n_samples=100, noise=0.35, random_state=1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.4, random_state=0)\n\n# TODO: dla każdej kary: sieć (50, 50), alpha=kara, max_iter=3000, random_state=0; trafność na nauce i sprawdzianie\nfor alpha in [0.0001, 0.1, 1.0, 10.0]:\n    ___\n",
  "solution": "from sklearn.datasets import make_moons\nX, y = make_moons(n_samples=100, noise=0.35, random_state=1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.4, random_state=0)\nfor alpha in [0.0001, 0.1, 1.0, 10.0]:\n    siec = MLPClassifier(hidden_layer_sizes=(50, 50), alpha=alpha, max_iter=3000, random_state=0).fit(X_train, y_train)\n    print(f\"alpha={alpha}: nauka {siec.score(X_train, y_train):.3f}, sprawdzian {siec.score(X_test, y_test):.3f}\")\n",
  "wynik": "alpha=0.0001: nauka 0.983, sprawdzian 0.775\nalpha=0.1: nauka 0.950, sprawdzian 0.825\nalpha=1.0: nauka 0.850, sprawdzian 0.900\nalpha=10.0: nauka 0.783, sprawdzian 0.800\n",
  "kompendium": [
   "metoda-ml-stabilne-trenowanie-2",
   "pojecie-overfitting"
  ],
  "wykres": false,
  "sytuacja": "<p>Masz tylko 60 punktów do nauki i dość dużą sieć (dwie warstwy po 50 neuronów). Taka sieć łatwo „wkuwa” każdy zaszumiony punkt. Parametr <code>alpha</code> dodaje karę za duże wagi — sieć musi rysować gładszą granicę.</p><p>Jak zmienia się trafność na nauce i na sprawdzianie przy coraz większej karze? Która kara jest najlepsza?</p>",
  "dane": "tablice <code>X</code>, <code>y</code> z <code>make_moons</code> (100 punktów, mocny szum) w kodzie startowym; sprawdzian 40%, <code>random_state=0</code>; sieć (50, 50); <code>alpha</code> = 0.0001, 0.1, 1.0 i 10.0; <code>max_iter=3000</code>.",
  "odpowiedz": "trafność na nauce i sprawdzianie dla czterech wartości <code>alpha</code> (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Prawie bez kary sieć zna dane do nauki niemal na pamięć (0.983), ale na sprawdzianie ma 0.775; przy alpha=1.0 sprawdzian rośnie do 0.900, a przy 10.0 kara jest już za mocna i oba wyniki spadają (0.783, 0.800).",
  "stopnie": {
   "1": "from sklearn.datasets import make_moons\nX, y = make_moons(n_samples=100, noise=0.35, random_state=1)\n\n",
   "2": "from sklearn.datasets import make_moons\nX, y = make_moons(n_samples=100, noise=0.35, random_state=1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.4, random_state=0)\n\n# TODO: dla każdej kary: sieć (50, 50), alpha=kara, max_iter=3000, random_state=0; trafność na nauce i sprawdzianie\nfor alpha in [0.0001, 0.1, 1.0, 10.0]:\n    ___\n",
   "3": "from sklearn.datasets import make_moons\nX, y = make_moons(n_samples=100, noise=0.35, random_state=1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.4, random_state=0)\nfor alpha in [0.0001, 0.1, 1.0, 10.0]:\n    siec = MLPClassifier(hidden_layer_sizes=(50, ___), alpha=___, max_iter=3000, random_state=0).fit(X_train, y_train)\n    print(f\"alpha={alpha}: nauka {siec.score(___, y_train):.3f}, sprawdzian {siec.score(X_test, y_test):.3f}\")\n",
   "4": "from sklearn.datasets import make_moons\nX, y = make_moons(n_samples=100, noise=0.35, random_state=1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.4, random_state=0)\nfor alpha in [0.0001, 0.1, 1.0, 10.0]:\n    # (50, 50) = dwie warstwy ukryte po 50 neuronów; alpha = siła kary L2 za duże wagi\n    siec = MLPClassifier(hidden_layer_sizes=___, alpha=alpha, max_iter=3000, random_state=0).fit(X_train, y_train)\n    print(f\"alpha={alpha}: nauka {siec.score(X_train, ___):.3f}, sprawdzian {siec.___(X_test, y_test):.3f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-sieci-06",
  "temat": "ml-sieci",
  "title": "Cyfry: sieć sama wie, kiedy przestać",
  "difficulty": "hard",
  "html": "<p>Sieć rozpoznaje odręcznie pisane cyfry (obrazki 8×8, piksele od 0 do 1). Zamiast zgadywać, ile epok uczyć, odkładasz 10% danych do nauki na „podgląd”: sieć sprawdza na nich wynik po każdej epoce i przerywa, gdy przez 10 epok z rzędu nie ma poprawy.</p><p>Po ilu epokach się zatrzymała, jaki był najlepszy wynik na podglądzie i jaki jest na sprawdzianie?</p><p><b>Dane:</b> publiczny zbiór <b>digits</b> (sklearn, 1797 obrazków 8×8 jako 64 liczby, podzielone przez 16) w kodzie startowym; sprawdzian 30% ze <code>stratify</code>, <code>random_state=0</code>; 64 neurony; <code>max_iter=500</code>.</p><p><b>Odpowiedz:</b> liczba epok, najlepszy wynik walidacji i trafność na sprawdzianie (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "from sklearn.datasets import load_digits\nX, y = load_digits(return_X_y=True)\nX = X / 16\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n\n# TODO: sieć 64 neuronów z wczesnym zatrzymaniem: 10% na podgląd, stop po 10 epokach bez poprawy,\n#       max_iter=500, random_state=0\nsiec = ___\n\n# TODO: naucz; wypisz liczbę epok, najlepszy wynik walidacji (best_validation_score_) i trafność na sprawdzianie\n",
  "solution": "from sklearn.datasets import load_digits\nX, y = load_digits(return_X_y=True)\nX = X / 16\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nsiec = MLPClassifier(hidden_layer_sizes=(64,), early_stopping=True, validation_fraction=0.1,\n                     n_iter_no_change=10, max_iter=500, random_state=0)\nsiec.fit(X_train, y_train)\nprint(\"Zatrzymano po epokach:\", siec.n_iter_)\nprint(f\"Najlepszy wynik walidacji: {siec.best_validation_score_:.3f}\")\nprint(f\"Sprawdzian: {siec.score(X_test, y_test):.3f}\")\n",
  "wynik": "Zatrzymano po epokach: 60\nNajlepszy wynik walidacji: 0.952\nSprawdzian: 0.952\n",
  "kompendium": [
   "metoda-ml-early-stopping",
   "metoda-ml-zbiory-obrazow",
   "metoda-ml-sieci-neuronowe-3"
  ],
  "wykres": false,
  "sytuacja": "<p>Sieć rozpoznaje odręcznie pisane cyfry (obrazki 8×8, piksele od 0 do 1). Zamiast zgadywać, ile epok uczyć, odkładasz 10% danych do nauki na „podgląd”: sieć sprawdza na nich wynik po każdej epoce i przerywa, gdy przez 10 epok z rzędu nie ma poprawy.</p><p>Po ilu epokach się zatrzymała, jaki był najlepszy wynik na podglądzie i jaki jest na sprawdzianie?</p>",
  "dane": "publiczny zbiór <b>digits</b> (sklearn, 1797 obrazków 8×8 jako 64 liczby, podzielone przez 16) w kodzie startowym; sprawdzian 30% ze <code>stratify</code>, <code>random_state=0</code>; 64 neurony; <code>max_iter=500</code>.",
  "odpowiedz": "liczba epok, najlepszy wynik walidacji i trafność na sprawdzianie (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Sieć sama zatrzymała się po 60 epokach (zamiast uczyć się do limitu), najlepszy wynik podglądu i sprawdzianu to 0.952 — wczesne zatrzymanie oszczędza czas i chroni przed przeuczeniem.",
  "stopnie": {
   "1": "from sklearn.datasets import load_digits\nX, y = load_digits(return_X_y=True)\nX = X / 16\n\n",
   "2": "from sklearn.datasets import load_digits\nX, y = load_digits(return_X_y=True)\nX = X / 16\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n\n# TODO: sieć 64 neuronów z wczesnym zatrzymaniem: 10% na podgląd, stop po 10 epokach bez poprawy,\n#       max_iter=500, random_state=0\nsiec = ___\n\n# TODO: naucz; wypisz liczbę epok, najlepszy wynik walidacji (best_validation_score_) i trafność na sprawdzianie\n",
   "3": "from sklearn.datasets import load_digits\nX, y = load_digits(return_X_y=True)\nX = X / 16\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nsiec = MLPClassifier(hidden_layer_sizes=(64,), early_stopping=___, validation_fraction=0.1,\n                     n_iter_no_change=___, max_iter=500, random_state=0)\nsiec.fit(X_train, y_train)\nprint(\"Zatrzymano po epokach:\", siec.n_iter_)\nprint(f\"Najlepszy wynik walidacji: {siec.___:.3f}\")\nprint(f\"Sprawdzian: {siec.score(X_test, y_test):.3f}\")\n",
   "4": "from sklearn.datasets import load_digits\nX, y = load_digits(return_X_y=True)\nX = X / 16\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n# early_stopping=True włącza podgląd; validation_fraction = jaka część X_train idzie na podgląd;\n# n_iter_no_change = ile epok bez poprawy czekać\nsiec = MLPClassifier(hidden_layer_sizes=(64,), early_stopping=True, validation_fraction=___,\n                     n_iter_no_change=10, max_iter=500, random_state=0)\nsiec.fit(X_train, y_train)\nprint(\"Zatrzymano po epokach:\", siec.___)\nprint(f\"Najlepszy wynik walidacji: {siec.best_validation_score_:.3f}\")\nprint(f\"Sprawdzian: {siec.score(X_test, ___):.3f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-sieci-07",
  "temat": "ml-sieci",
  "title": "Ruch w sklepie w ciągu doby: prosta czy sieć?",
  "difficulty": "hard",
  "html": "<p>Liczba klientów w sklepie zmienia się w ciągu doby falą: mało w nocy, szczyt po południu, potem spadek. Masz 300 pomiarów (godzina → liczba klientów). Prosta linia zna tylko „rośnie” albo „maleje”, a sieć potrafi wygiąć krzywą.</p><p>Porównaj R² regresji liniowej i sieci (dwie warstwy po 20 neuronów) na sprawdzianie.</p><p><b>Dane:</b> tablice <code>X</code> (godzina 0–24) i <code>y</code> (klienci) w kodzie startowym; sprawdzian 30%, <code>random_state=0</code>; sieć ze skalowaniem; <code>max_iter=3000</code>.</p><p><b>Odpowiedz:</b> R² obu modeli na sprawdzianie (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nrng = np.random.default_rng(0)\nx = rng.uniform(0, 24, 300)\ny = 50 + 30 * np.sin((x - 6) / 24 * 2 * np.pi) + rng.normal(0, 5, 300)\nX = x.reshape(-1, 1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.neural_network import MLPRegressor\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\n\n# TODO: regresja liniowa\nprosta = ___\n\n# TODO: potok: StandardScaler + MLPRegressor((20, 20), max_iter=3000, random_state=0)\n# TODO: R² obu na sprawdzianie\n",
  "solution": "import numpy as np\nrng = np.random.default_rng(0)\nx = rng.uniform(0, 24, 300)\ny = 50 + 30 * np.sin((x - 6) / 24 * 2 * np.pi) + rng.normal(0, 5, 300)\nX = x.reshape(-1, 1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.neural_network import MLPRegressor\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nprosta = LinearRegression().fit(X_train, y_train)\nsiec = make_pipeline(StandardScaler(), MLPRegressor(hidden_layer_sizes=(20, 20), max_iter=3000, random_state=0)).fit(X_train, y_train)\nprint(f\"R² prosta: {prosta.score(X_test, y_test):.3f}\")\nprint(f\"R² sieć:   {siec.score(X_test, y_test):.3f}\")\n",
  "wynik": "R² prosta: -0.013\nR² sieć:   0.929\n",
  "kompendium": [
   "metoda-ml-mlp-regressor",
   "metoda-ml-regresja-liniowa-baseline-api-1",
   "metoda-ml-r2"
  ],
  "wykres": false,
  "sytuacja": "<p>Liczba klientów w sklepie zmienia się w ciągu doby falą: mało w nocy, szczyt po południu, potem spadek. Masz 300 pomiarów (godzina → liczba klientów). Prosta linia zna tylko „rośnie” albo „maleje”, a sieć potrafi wygiąć krzywą.</p><p>Porównaj R² regresji liniowej i sieci (dwie warstwy po 20 neuronów) na sprawdzianie.</p>",
  "dane": "tablice <code>X</code> (godzina 0–24) i <code>y</code> (klienci) w kodzie startowym; sprawdzian 30%, <code>random_state=0</code>; sieć ze skalowaniem; <code>max_iter=3000</code>.",
  "odpowiedz": "R² obu modeli na sprawdzianie (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Prosta ma R² -0.013 — nie wyjaśnia nic, bo średnio rano i wieczorem jest tak samo; sieć ma 0.929, bo wygina krzywą zgodnie z rytmem dnia.",
  "stopnie": {
   "1": "import numpy as np\nrng = np.random.default_rng(0)\nx = rng.uniform(0, 24, 300)\ny = 50 + 30 * np.sin((x - 6) / 24 * 2 * np.pi) + rng.normal(0, 5, 300)\nX = x.reshape(-1, 1)\n\n",
   "2": "import numpy as np\nrng = np.random.default_rng(0)\nx = rng.uniform(0, 24, 300)\ny = 50 + 30 * np.sin((x - 6) / 24 * 2 * np.pi) + rng.normal(0, 5, 300)\nX = x.reshape(-1, 1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.neural_network import MLPRegressor\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\n\n# TODO: regresja liniowa\nprosta = ___\n\n# TODO: potok: StandardScaler + MLPRegressor((20, 20), max_iter=3000, random_state=0)\n# TODO: R² obu na sprawdzianie\n",
   "3": "import numpy as np\nrng = np.random.default_rng(0)\nx = rng.uniform(0, 24, 300)\ny = 50 + 30 * np.sin((x - 6) / 24 * 2 * np.pi) + rng.normal(0, 5, 300)\nX = x.reshape(-1, 1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.neural_network import MLPRegressor\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nprosta = LinearRegression().fit(X_train, y_train)\nsiec = make_pipeline(StandardScaler(), ___(hidden_layer_sizes=(20, 20), max_iter=3000, random_state=0)).fit(X_train, y_train)\nprint(f\"R² prosta: {prosta.___(X_test, y_test):.3f}\")\nprint(f\"R² sieć:   {siec.score(X_test, ___):.3f}\")\n",
   "4": "import numpy as np\nrng = np.random.default_rng(0)\nx = rng.uniform(0, 24, 300)\ny = 50 + 30 * np.sin((x - 6) / 24 * 2 * np.pi) + rng.normal(0, 5, 300)\nX = x.reshape(-1, 1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.neural_network import MLPRegressor\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nprosta = LinearRegression().___(X_train, y_train)\n# MLPRegressor = sieć do przewidywania liczby; (20, 20) = dwie warstwy po 20 neuronów\nsiec = make_pipeline(StandardScaler(), MLPRegressor(hidden_layer_sizes=(20, ___), max_iter=3000, random_state=0)).fit(X_train, y_train)\n# score dla regresji = R²\nprint(f\"R² prosta: {prosta.score(X_test, y_test):.3f}\")\nprint(f\"R² sieć:   {siec.___(X_test, y_test):.3f}\")\n"
  }
 }
]);
