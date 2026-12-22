// PULA ZADAŃ (tryb „Bez AI” generatora w Pracowni) — temat: ML: klastry, PCA, anomalie.
// AUTOGENEROWANE ze specyfikacji; „Ma wyjść” = prawdziwy wydruk rozwiązania wzorcowego. Każde zadanie samodzielne.
window.PULA_ZADAN = (window.PULA_ZADAN || []).concat([
 {
  "type": "exercise",
  "id": "pz-ml-bez-nadzoru-01",
  "temat": "ml-bez-nadzoru",
  "title": "Dwie grupy klientów kawiarni",
  "difficulty": "easy",
  "html": "<p>Kawiarnia chce podzielić stałych klientów na dwie grupy, żeby każdej wysłać inną ofertę. Nikt nie wie z góry, kto do której grupy należy — algorytm ma sam znaleźć dwie „kupki” podobnych klientów (wydatki w zł miesięcznie, liczba wizyt).</p><p>Kto trafił do której grupy, gdzie są środki grup i do której grupy pasuje nowy klient (60 zł, 8 wizyt)?</p><p><b>Dane:</b> ramka <code>klienci</code> (<code>wydatki</code>, <code>wizyty</code>, 6 osób) w kodzie startowym; 2 grupy, <code>n_init=10</code>, <code>random_state=0</code>.</p><p><b>Odpowiedz:</b> numery grup klientów, środki grup i grupa nowego klienta + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\nklienci = pd.DataFrame({\"wydatki\": [20, 30, 25, 80, 90, 85], \"wizyty\": [2, 3, 4, 10, 12, 11]})\n\nfrom sklearn.cluster import KMeans\nkm = KMeans(n_clusters=2, n_init=10, random_state=0)\n\n# TODO: znajdź grupy (fit na ramce klienci)\n___\n\n# TODO: wypisz numery grup (labels_), środki grup (cluster_centers_)\n# TODO: do której grupy trafi nowy klient: 60 zł, 8 wizyt\n",
  "solution": "import pandas as pd\nklienci = pd.DataFrame({\"wydatki\": [20, 30, 25, 80, 90, 85], \"wizyty\": [2, 3, 4, 10, 12, 11]})\n\nfrom sklearn.cluster import KMeans\nkm = KMeans(n_clusters=2, n_init=10, random_state=0)\nkm.fit(klienci)\nprint(\"Grupy klientów:\", km.labels_)\nprint(\"Środki grup:\")\nprint(km.cluster_centers_)\nnowy = pd.DataFrame({\"wydatki\": [60], \"wizyty\": [8]})\nprint(\"Nowy klient trafia do grupy:\", km.predict(nowy)[0])\n",
  "wynik": "Grupy klientów: [1 1 1 0 0 0]\nŚrodki grup:\n[[85. 11.]\n [25.  3.]]\nNowy klient trafia do grupy: 0\n",
  "kompendium": [
   "metoda-ml-kmeans-klaster-nie-jest-klasa-api-1"
  ],
  "wykres": false,
  "sytuacja": "<p>Kawiarnia chce podzielić stałych klientów na dwie grupy, żeby każdej wysłać inną ofertę. Nikt nie wie z góry, kto do której grupy należy — algorytm ma sam znaleźć dwie „kupki” podobnych klientów (wydatki w zł miesięcznie, liczba wizyt).</p><p>Kto trafił do której grupy, gdzie są środki grup i do której grupy pasuje nowy klient (60 zł, 8 wizyt)?</p>",
  "dane": "ramka <code>klienci</code> (<code>wydatki</code>, <code>wizyty</code>, 6 osób) w kodzie startowym; 2 grupy, <code>n_init=10</code>, <code>random_state=0</code>.",
  "odpowiedz": "numery grup klientów, środki grup i grupa nowego klienta + jedno zdanie wniosku.",
  "wniosek": "Pierwsi trzej klienci tworzą grupę „rzadko i tanio” (środek 25 zł, 3 wizyty), pozostali — „często i drogo” (85 zł, 11 wizyt); nowy klient jest bliżej tej drugiej, więc trafia do grupy 0.",
  "stopnie": {
   "1": "import pandas as pd\nklienci = pd.DataFrame({\"wydatki\": [20, 30, 25, 80, 90, 85], \"wizyty\": [2, 3, 4, 10, 12, 11]})\n\n",
   "2": "import pandas as pd\nklienci = pd.DataFrame({\"wydatki\": [20, 30, 25, 80, 90, 85], \"wizyty\": [2, 3, 4, 10, 12, 11]})\n\nfrom sklearn.cluster import KMeans\nkm = KMeans(n_clusters=2, n_init=10, random_state=0)\n\n# TODO: znajdź grupy (fit na ramce klienci)\n___\n\n# TODO: wypisz numery grup (labels_), środki grup (cluster_centers_)\n# TODO: do której grupy trafi nowy klient: 60 zł, 8 wizyt\n",
   "3": "import pandas as pd\nklienci = pd.DataFrame({\"wydatki\": [20, 30, 25, 80, 90, 85], \"wizyty\": [2, 3, 4, 10, 12, 11]})\n\nfrom sklearn.cluster import KMeans\nkm = KMeans(n_clusters=___, n_init=10, random_state=0)\nkm.fit(klienci)\nprint(\"Grupy klientów:\", km.___)\nprint(\"Środki grup:\")\nprint(km.___)\nnowy = pd.DataFrame({\"wydatki\": [60], \"wizyty\": [8]})\nprint(\"Nowy klient trafia do grupy:\", km.predict(nowy)[0])\n",
   "4": "import pandas as pd\nklienci = pd.DataFrame({\"wydatki\": [20, 30, 25, 80, 90, 85], \"wizyty\": [2, 3, 4, 10, 12, 11]})\n\nfrom sklearn.cluster import KMeans\n# n_clusters = ile grup; n_init = ile razy zacząć od nowa (wybierze najlepszy start)\nkm = KMeans(n_clusters=2, n_init=10, random_state=0)\n# fit bez y — nikt nie podaje odpowiedzi\nkm.___(klienci)\n# labels_ = numer grupy każdego klienta\nprint(\"Grupy klientów:\", km.labels_)\nprint(\"Środki grup:\")\nprint(km.cluster_centers_)\nnowy = pd.DataFrame({\"wydatki\": [60], \"wizyty\": [___]})\n# predict = najbliższy środek\nprint(\"Nowy klient trafia do grupy:\", km.___(nowy)[0])\n"
  },
  "kartkaDodatek": {
   "cel": "<p><b>Co liczymy?</b> Środek każdej grupy (zwykła średnia jej klientów) i odległość nowego klienta od obu środków — trafia tam, gdzie bliżej. Tak właśnie działa k-średnich.</p>",
   "tabela": {
    "naglowki": [
     "Klient",
     "Wydatki (zł)",
     "Wizyty",
     "Grupa"
    ],
    "wiersze": [
     [
      "1",
      "20",
      "2",
      "A"
     ],
     [
      "2",
      "30",
      "3",
      "A"
     ],
     [
      "3",
      "25",
      "4",
      "A"
     ],
     [
      "4",
      "80",
      "10",
      "B"
     ],
     [
      "5",
      "90",
      "12",
      "B"
     ],
     [
      "6",
      "85",
      "11",
      "B"
     ],
     [
      "nowy",
      "60",
      "8",
      "?"
     ]
    ]
   },
   "kroki": [
    {
     "tytul": "Krok 1. Środek grupy A",
     "opis": "<ol><li>Średnia wydatków klientów 1–3.</li><li>Średnia wizyt klientów 1–3.</li></ol>",
     "linie": [
      {
       "dz": "(20 + 30 + 25) : 3",
       "odp": 25,
       "skad": "wydatki"
      },
      {
       "dz": "(2 + 3 + 4) : 3",
       "odp": 3,
       "skad": "wizyty"
      }
     ],
     "znaczy": "Środek A = (25 zł, 3 wizyty)."
    },
    {
     "tytul": "Krok 2. Środek grupy B",
     "opis": "<ol><li>To samo dla klientów 4–6.</li></ol>",
     "linie": [
      {
       "dz": "(80 + 90 + 85) : 3",
       "odp": 85,
       "skad": "wydatki"
      },
      {
       "dz": "(10 + 12 + 11) : 3",
       "odp": 11,
       "skad": "wizyty"
      }
     ],
     "znaczy": "Środek B = (85 zł, 11 wizyt)."
    },
    {
     "tytul": "Krok 3. Odległość nowego klienta",
     "opis": "<ol><li>Różnica wydatków i różnica wizyt od środka.</li><li>Każdą razy ona sama, dodaj, pierwiastek.</li></ol>",
     "linie": [
      {
       "dz": "√(35 × 35 + 5 × 5)",
       "odp": 35.36,
       "skad": "do A: 60 − 25 = 35, 8 − 3 = 5"
      },
      {
       "dz": "√(25 × 25 + 3 × 3)",
       "odp": 25.18,
       "skad": "do B: 85 − 60 = 25, 11 − 8 = 3"
      }
     ],
     "znaczy": "Do B jest bliżej (25.18 < 35.36) — nowy klient trafia do grupy „często i drogo”."
    }
   ],
   "wniosek": "<p>K-średnich na zmianę: przypisuje każdego do najbliższego środka, potem przelicza środki jako średnie. Numer grupy (0 czy 1) nic nie znaczy — to tylko etykieta.</p>",
   "dalej": "<p><b>Co robi się zaraz potem:</b> opisuje się grupy (średnie cech, liczebność) i sprawdza, czy liczba grup była dobra (łokieć na <code>inertia_</code>, <code>silhouette_score</code>). Przy cechach w różnych jednostkach — najpierw skalowanie.</p>"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-bez-nadzoru-02",
  "temat": "ml-bez-nadzoru",
  "title": "Ile grup naprawdę jest w danych? Metoda łokcia",
  "difficulty": "easy",
  "html": "<p>Masz punkty (np. lokalizacje zamówień na mapie) i nie wiesz, ile skupisk utworzyć. Miara „inertia” mówi, jak daleko punkty leżą od środków swoich grup — z każdą kolejną grupą maleje, ale w pewnym momencie spadek nagle słabnie („łokieć”).</p><p>Policz ją dla 1–6 grup. Gdzie jest łokieć?</p><p><b>Dane:</b> tablica <code>X</code> (150 punktów, <code>make_blobs</code>) w kodzie startowym; <code>n_init=10</code>, <code>random_state=0</code>.</p><p><b>Odpowiedz:</b> inertia dla k od 1 do 6 (bez miejsc po przecinku) + jedno zdanie wniosku.</p>",
  "starter": "from sklearn.datasets import make_blobs\nX, _ = make_blobs(n_samples=150, centers=3, cluster_std=1.0, random_state=1)\n\nfrom sklearn.cluster import KMeans\n\n# TODO: dla k od 1 do 6: KMeans (n_init=10, random_state=0), wypisz inertia_\nfor k in range(1, 7):\n    ___\n",
  "solution": "from sklearn.datasets import make_blobs\nX, _ = make_blobs(n_samples=150, centers=3, cluster_std=1.0, random_state=1)\n\nfrom sklearn.cluster import KMeans\nfor k in range(1, 7):\n    km = KMeans(n_clusters=k, n_init=10, random_state=0).fit(X)\n    print(f\"k={k}: inertia {km.inertia_:.0f}\")\n",
  "wynik": "k=1: inertia 6047\nk=2: inertia 849\nk=3: inertia 256\nk=4: inertia 217\nk=5: inertia 187\nk=6: inertia 162\n",
  "kompendium": [
   "metoda-ml-kmeans-klaster-nie-jest-klasa-api-1",
   "metoda-sklearn-narzedzia-leksykon-2"
  ],
  "wykres": false,
  "sytuacja": "<p>Masz punkty (np. lokalizacje zamówień na mapie) i nie wiesz, ile skupisk utworzyć. Miara „inertia” mówi, jak daleko punkty leżą od środków swoich grup — z każdą kolejną grupą maleje, ale w pewnym momencie spadek nagle słabnie („łokieć”).</p><p>Policz ją dla 1–6 grup. Gdzie jest łokieć?</p>",
  "dane": "tablica <code>X</code> (150 punktów, <code>make_blobs</code>) w kodzie startowym; <code>n_init=10</code>, <code>random_state=0</code>.",
  "odpowiedz": "inertia dla k od 1 do 6 (bez miejsc po przecinku) + jedno zdanie wniosku.",
  "wniosek": "Inertia spada gwałtownie z 6047 do 849 i 256 (k=3), a potem już tylko trochę (217, 187, 162) — łokieć jest przy 3 grupach.",
  "stopnie": {
   "1": "from sklearn.datasets import make_blobs\nX, _ = make_blobs(n_samples=150, centers=3, cluster_std=1.0, random_state=1)\n\n",
   "2": "from sklearn.datasets import make_blobs\nX, _ = make_blobs(n_samples=150, centers=3, cluster_std=1.0, random_state=1)\n\nfrom sklearn.cluster import KMeans\n\n# TODO: dla k od 1 do 6: KMeans (n_init=10, random_state=0), wypisz inertia_\nfor k in range(1, 7):\n    ___\n",
   "3": "from sklearn.datasets import make_blobs\nX, _ = make_blobs(n_samples=150, centers=3, cluster_std=1.0, random_state=1)\n\nfrom sklearn.cluster import KMeans\nfor k in range(1, ___):\n    km = KMeans(n_clusters=___, n_init=10, random_state=0).fit(X)\n    print(f\"k={k}: inertia {km.___:.0f}\")\n",
   "4": "from sklearn.datasets import make_blobs\nX, _ = make_blobs(n_samples=150, centers=3, cluster_std=1.0, random_state=1)\n\nfrom sklearn.cluster import KMeans\n# range(1, 7) = 1, 2, 3, 4, 5, 6\nfor k in range(1, 7):\n    km = ___(n_clusters=k, n_init=10, random_state=0).fit(X)\n    # inertia_ = suma kwadratów odległości punktów od środków ich grup\n    print(f\"k={k}: inertia {km.___:.0f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-bez-nadzoru-03",
  "temat": "ml-bez-nadzoru",
  "title": "Liczba grup według miary silhouette",
  "difficulty": "medium",
  "html": "<p>Łokieć bywa niewyraźny. Druga miara, silhouette (od −1 do 1), sprawdza dla każdego punktu, czy jest bliżej swojej grupy niż sąsiedniej — im wyższa średnia, tym grupy są wyraźniej oddzielone.</p><p>Dla ilu grup silhouette jest najwyższa?</p><p><b>Dane:</b> tablica <code>X</code> (200 punktów, <code>make_blobs</code>) w kodzie startowym; k od 2 do 6; <code>n_init=10</code>, <code>random_state=0</code>.</p><p><b>Odpowiedz:</b> silhouette dla każdego k (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "from sklearn.datasets import make_blobs\nX, _ = make_blobs(n_samples=200, centers=4, cluster_std=1.2, random_state=3)\n\nfrom sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\n\n# TODO: dla k = 2…6: etykiety z KMeans (fit_predict), silhouette (3 miejsca)\nfor k in [2, 3, 4, 5, 6]:\n    etykiety = ___\n",
  "solution": "from sklearn.datasets import make_blobs\nX, _ = make_blobs(n_samples=200, centers=4, cluster_std=1.2, random_state=3)\n\nfrom sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\nfor k in [2, 3, 4, 5, 6]:\n    etykiety = KMeans(n_clusters=k, n_init=10, random_state=0).fit_predict(X)\n    print(f\"k={k}: silhouette {silhouette_score(X, etykiety):.3f}\")\n",
  "wynik": "k=2: silhouette 0.604\nk=3: silhouette 0.600\nk=4: silhouette 0.676\nk=5: silhouette 0.586\nk=6: silhouette 0.507\n",
  "kompendium": [
   "metoda-ml-silhouette",
   "metoda-ml-kmeans-klaster-nie-jest-klasa-api-1"
  ],
  "wykres": false,
  "sytuacja": "<p>Łokieć bywa niewyraźny. Druga miara, silhouette (od −1 do 1), sprawdza dla każdego punktu, czy jest bliżej swojej grupy niż sąsiedniej — im wyższa średnia, tym grupy są wyraźniej oddzielone.</p><p>Dla ilu grup silhouette jest najwyższa?</p>",
  "dane": "tablica <code>X</code> (200 punktów, <code>make_blobs</code>) w kodzie startowym; k od 2 do 6; <code>n_init=10</code>, <code>random_state=0</code>.",
  "odpowiedz": "silhouette dla każdego k (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Najwyższa silhouette (0.676) wychodzi dla 4 grup; przy 5 i 6 grupach spada (0.586, 0.507), bo algorytm zaczyna dzielić prawdziwe skupiska na kawałki.",
  "stopnie": {
   "1": "from sklearn.datasets import make_blobs\nX, _ = make_blobs(n_samples=200, centers=4, cluster_std=1.2, random_state=3)\n\n",
   "2": "from sklearn.datasets import make_blobs\nX, _ = make_blobs(n_samples=200, centers=4, cluster_std=1.2, random_state=3)\n\nfrom sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\n\n# TODO: dla k = 2…6: etykiety z KMeans (fit_predict), silhouette (3 miejsca)\nfor k in [2, 3, 4, 5, 6]:\n    etykiety = ___\n",
   "3": "from sklearn.datasets import make_blobs\nX, _ = make_blobs(n_samples=200, centers=4, cluster_std=1.2, random_state=3)\n\nfrom sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\nfor k in [2, 3, 4, 5, 6]:\n    etykiety = KMeans(n_clusters=k, n_init=10, random_state=0).___(X)\n    print(f\"k={k}: silhouette {___(X, etykiety):.3f}\")\n",
   "4": "from sklearn.datasets import make_blobs\nX, _ = make_blobs(n_samples=200, centers=4, cluster_std=1.2, random_state=3)\n\nfrom sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\nfor k in [2, 3, 4, 5, 6]:\n    # fit_predict = znajdź grupy i od razu zwróć numer grupy każdego punktu\n    etykiety = KMeans(n_clusters=___, n_init=10, random_state=0).fit_predict(X)\n    # silhouette potrzebuje punktów i ich numerów grup\n    print(f\"k={k}: silhouette {silhouette_score(X, ___):.3f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-bez-nadzoru-04",
  "temat": "ml-bez-nadzoru",
  "title": "Grupy po wieku czy po złotówkach?",
  "difficulty": "medium",
  "html": "<p>W ankiecie odpowiedziało 30 młodych (ok. 25 lat) i 30 starszych osób (ok. 60 lat); dochody obu grup są podobne. Szukasz dwóch grup algorytmem k-średnich. Wiek różni się o dziesiątki lat, a dochód — o tysiące złotych.</p><p>Jaki jest średni wiek w znalezionych grupach bez skalowania cech i ze skalowaniem? Która wersja odkryła młodych i starszych?</p><p><b>Dane:</b> ramka <code>ludzie</code> (<code>wiek</code>, <code>dochod_zl</code>, 60 osób) w kodzie startowym; 2 grupy, <code>n_init=10</code>, <code>random_state=0</code>.</p><p><b>Odpowiedz:</b> średni wiek w każdej grupie (1 miejsce) w obu wersjach + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\nimport numpy as np\nrng = np.random.default_rng(0)\nmlodzi = pd.DataFrame({\"wiek\": rng.normal(25, 3, 30), \"dochod_zl\": rng.normal(6000, 1500, 30)})\nstarsi = pd.DataFrame({\"wiek\": rng.normal(60, 4, 30), \"dochod_zl\": rng.normal(6500, 1500, 30)})\nludzie = pd.concat([mlodzi, starsi], ignore_index=True)\n\nfrom sklearn.cluster import KMeans\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\n# TODO: grupy bez skalowania (fit_predict na ramce ludzie)\nsurowe = ___\n\n# TODO: grupy w potoku StandardScaler + KMeans\n# TODO: średni wiek w każdej grupie dla obu wersji (groupby po numerach grup)\n",
  "solution": "import pandas as pd\nimport numpy as np\nrng = np.random.default_rng(0)\nmlodzi = pd.DataFrame({\"wiek\": rng.normal(25, 3, 30), \"dochod_zl\": rng.normal(6000, 1500, 30)})\nstarsi = pd.DataFrame({\"wiek\": rng.normal(60, 4, 30), \"dochod_zl\": rng.normal(6500, 1500, 30)})\nludzie = pd.concat([mlodzi, starsi], ignore_index=True)\n\nfrom sklearn.cluster import KMeans\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\nsurowe = KMeans(n_clusters=2, n_init=10, random_state=0).fit_predict(ludzie)\nskalowane = make_pipeline(StandardScaler(), KMeans(n_clusters=2, n_init=10, random_state=0)).fit_predict(ludzie)\nprint(\"Bez skalowania — średni wiek w grupach:\", ludzie.groupby(surowe)[\"wiek\"].mean().round(1).tolist())\nprint(\"Ze skalowaniem  — średni wiek w grupach:\", ludzie.groupby(skalowane)[\"wiek\"].mean().round(1).tolist())\n",
  "wynik": "Bez skalowania — średni wiek w grupach: [42.7, 42.7]\nZe skalowaniem  — średni wiek w grupach: [60.7, 24.6]\n",
  "kompendium": [
   "metoda-ml-kmeans-klaster-nie-jest-klasa-api-1",
   "pojecie-standaryzacja"
  ],
  "wykres": false,
  "sytuacja": "<p>W ankiecie odpowiedziało 30 młodych (ok. 25 lat) i 30 starszych osób (ok. 60 lat); dochody obu grup są podobne. Szukasz dwóch grup algorytmem k-średnich. Wiek różni się o dziesiątki lat, a dochód — o tysiące złotych.</p><p>Jaki jest średni wiek w znalezionych grupach bez skalowania cech i ze skalowaniem? Która wersja odkryła młodych i starszych?</p>",
  "dane": "ramka <code>ludzie</code> (<code>wiek</code>, <code>dochod_zl</code>, 60 osób) w kodzie startowym; 2 grupy, <code>n_init=10</code>, <code>random_state=0</code>.",
  "odpowiedz": "średni wiek w każdej grupie (1 miejsce) w obu wersjach + jedno zdanie wniosku.",
  "wniosek": "Bez skalowania obie grupy mają średnio 42.7 roku — algorytm podzielił ludzi po dochodzie, bo złotówki dają ogromne odległości; po skalowaniu grupy to 24.6 i 60.7 roku, czyli dokładnie młodzi i starsi.",
  "stopnie": {
   "1": "import pandas as pd\nimport numpy as np\nrng = np.random.default_rng(0)\nmlodzi = pd.DataFrame({\"wiek\": rng.normal(25, 3, 30), \"dochod_zl\": rng.normal(6000, 1500, 30)})\nstarsi = pd.DataFrame({\"wiek\": rng.normal(60, 4, 30), \"dochod_zl\": rng.normal(6500, 1500, 30)})\nludzie = pd.concat([mlodzi, starsi], ignore_index=True)\n\n",
   "2": "import pandas as pd\nimport numpy as np\nrng = np.random.default_rng(0)\nmlodzi = pd.DataFrame({\"wiek\": rng.normal(25, 3, 30), \"dochod_zl\": rng.normal(6000, 1500, 30)})\nstarsi = pd.DataFrame({\"wiek\": rng.normal(60, 4, 30), \"dochod_zl\": rng.normal(6500, 1500, 30)})\nludzie = pd.concat([mlodzi, starsi], ignore_index=True)\n\nfrom sklearn.cluster import KMeans\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\n# TODO: grupy bez skalowania (fit_predict na ramce ludzie)\nsurowe = ___\n\n# TODO: grupy w potoku StandardScaler + KMeans\n# TODO: średni wiek w każdej grupie dla obu wersji (groupby po numerach grup)\n",
   "3": "import pandas as pd\nimport numpy as np\nrng = np.random.default_rng(0)\nmlodzi = pd.DataFrame({\"wiek\": rng.normal(25, 3, 30), \"dochod_zl\": rng.normal(6000, 1500, 30)})\nstarsi = pd.DataFrame({\"wiek\": rng.normal(60, 4, 30), \"dochod_zl\": rng.normal(6500, 1500, 30)})\nludzie = pd.concat([mlodzi, starsi], ignore_index=True)\n\nfrom sklearn.cluster import KMeans\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\nsurowe = KMeans(n_clusters=2, n_init=10, random_state=0).___(ludzie)\nskalowane = make_pipeline(___, KMeans(n_clusters=2, n_init=10, random_state=0)).fit_predict(ludzie)\nprint(\"Bez skalowania — średni wiek w grupach:\", ludzie.groupby(___)[\"wiek\"].mean().round(1).tolist())\nprint(\"Ze skalowaniem  — średni wiek w grupach:\", ludzie.groupby(skalowane)[\"wiek\"].___().round(1).tolist())\n",
   "4": "import pandas as pd\nimport numpy as np\nrng = np.random.default_rng(0)\nmlodzi = pd.DataFrame({\"wiek\": rng.normal(25, 3, 30), \"dochod_zl\": rng.normal(6000, 1500, 30)})\nstarsi = pd.DataFrame({\"wiek\": rng.normal(60, 4, 30), \"dochod_zl\": rng.normal(6500, 1500, 30)})\nludzie = pd.concat([mlodzi, starsi], ignore_index=True)\n\nfrom sklearn.cluster import KMeans\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\nsurowe = KMeans(n_clusters=2, n_init=10, random_state=0).fit_predict(ludzie)\n# skaler przed KMeans — wiek i dochód na tej samej skali\nskalowane = ___(StandardScaler(), KMeans(n_clusters=2, n_init=10, random_state=0)).fit_predict(ludzie)\n# groupby(numery grup) — numery z KMeans działają jak kolumna do grupowania\nprint(\"Bez skalowania — średni wiek w grupach:\", ludzie.groupby(surowe)[___].mean().round(1).tolist())\nprint(\"Ze skalowaniem  — średni wiek w grupach:\", ludzie.___(skalowane)[\"wiek\"].mean().round(1).tolist())\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-bez-nadzoru-05",
  "temat": "ml-bez-nadzoru",
  "title": "13 cech wina w kilku liczbach — PCA",
  "difficulty": "medium",
  "html": "<p>Każde wino opisuje 13 pomiarów, wiele z nich mówi podobne rzeczy. PCA składa z nich nowe „super-cechy” (składowe), ułożone od najbardziej do najmniej informacyjnej. Chcesz wiedzieć, ile składowych wystarczy, żeby zachować co najmniej 80% zmienności danych.</p><p><b>Dane:</b> publiczny zbiór <b>wine</b> (sklearn, 13 cech) w kodzie startowym; cechy najpierw wyskalowane.</p><p><b>Odpowiedz:</b> udział pierwszych 5 składowych i udział narastająco (3 miejsca) oraz liczba składowych potrzebnych do 80% + jedno zdanie wniosku.</p>",
  "starter": "from sklearn.datasets import load_wine\nX, _ = load_wine(return_X_y=True)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\nX_sk = StandardScaler().fit_transform(X)\n\n# TODO: PCA na wyskalowanych danych; udziały składowych (explained_variance_ratio_)\npca = ___\n\n# TODO: wypisz pierwsze 5 udziałów, sumę narastająco (cumsum) i ile składowych daje 80%\n",
  "solution": "from sklearn.datasets import load_wine\nX, _ = load_wine(return_X_y=True)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\nX_sk = StandardScaler().fit_transform(X)\npca = PCA().fit(X_sk)\nudzialy = pca.explained_variance_ratio_\nprint(\"Udział pierwszych 5 składowych:\", udzialy[:5].round(3))\nnarastajaco = udzialy.cumsum()\nprint(\"Narastająco:\", narastajaco[:5].round(3))\nprint(\"Ile składowych do 80%:\", int((narastajaco < 0.8).sum()) + 1, \"z\", len(udzialy))\n",
  "wynik": "Udział pierwszych 5 składowych: [0.362 0.192 0.111 0.071 0.066]\nNarastająco: [0.362 0.554 0.665 0.736 0.802]\nIle składowych do 80%: 5 z 13\n",
  "kompendium": [
   "metoda-ml-kmeans-klaster-nie-jest-klasa-api-2"
  ],
  "wykres": false,
  "sytuacja": "<p>Każde wino opisuje 13 pomiarów, wiele z nich mówi podobne rzeczy. PCA składa z nich nowe „super-cechy” (składowe), ułożone od najbardziej do najmniej informacyjnej. Chcesz wiedzieć, ile składowych wystarczy, żeby zachować co najmniej 80% zmienności danych.</p>",
  "dane": "publiczny zbiór <b>wine</b> (sklearn, 13 cech) w kodzie startowym; cechy najpierw wyskalowane.",
  "odpowiedz": "udział pierwszych 5 składowych i udział narastająco (3 miejsca) oraz liczba składowych potrzebnych do 80% + jedno zdanie wniosku.",
  "wniosek": "Pierwsza składowa niesie 0.362 zmienności, dwie razem 0.554, a próg 80% przekracza dopiero pięć składowych (0.802) — 5 z 13 liczb wystarczy, żeby zachować większość informacji o winie.",
  "stopnie": {
   "1": "from sklearn.datasets import load_wine\nX, _ = load_wine(return_X_y=True)\n\n",
   "2": "from sklearn.datasets import load_wine\nX, _ = load_wine(return_X_y=True)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\nX_sk = StandardScaler().fit_transform(X)\n\n# TODO: PCA na wyskalowanych danych; udziały składowych (explained_variance_ratio_)\npca = ___\n\n# TODO: wypisz pierwsze 5 udziałów, sumę narastająco (cumsum) i ile składowych daje 80%\n",
   "3": "from sklearn.datasets import load_wine\nX, _ = load_wine(return_X_y=True)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\nX_sk = StandardScaler().fit_transform(X)\npca = ___().fit(X_sk)\nudzialy = pca.___\nprint(\"Udział pierwszych 5 składowych:\", udzialy[:5].round(3))\nnarastajaco = udzialy.___()\nprint(\"Narastająco:\", narastajaco[:5].round(3))\nprint(\"Ile składowych do 80%:\", int((narastajaco < ___).sum()) + 1, \"z\", len(udzialy))\n",
   "4": "from sklearn.datasets import load_wine\nX, _ = load_wine(return_X_y=True)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\nX_sk = StandardScaler().fit_transform(X)\npca = PCA().fit(X_sk)\n# explained_variance_ratio_ = jaką część zmienności niesie każda składowa\nudzialy = pca.explained_variance_ratio_\nprint(\"Udział pierwszych 5 składowych:\", udzialy[:___].round(3))\n# cumsum = suma narastająco: 1., 1.+2., 1.+2.+3. …\nnarastajaco = udzialy.cumsum()\nprint(\"Narastająco:\", narastajaco[:5].round(3))\n# ile sum jest jeszcze poniżej 0.8 — następna składowa przekracza próg\nprint(\"Ile składowych do 80%:\", int((narastajaco < 0.8).___()) + 1, \"z\", len(udzialy))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-bez-nadzoru-06",
  "temat": "ml-bez-nadzoru",
  "title": "Podejrzane transakcje kartą",
  "difficulty": "hard",
  "html": "<p>Bank ma 203 transakcje jednej klientki: zwykle wydaje ok. 120 zł w ciągu dnia. Nie ma listy oznaczonych oszustw — trzeba znaleźć to, co „nie pasuje do reszty”. Las izolacyjny szuka punktów, które łatwo odciąć od pozostałych kilkoma losowymi cięciami.</p><p>Które transakcje uznał za podejrzane (zakładając, że takich jest ok. 1,5%)?</p><p><b>Dane:</b> ramka <code>transakcje</code> (<code>kwota_zl</code>, <code>godzina</code>) w kodzie startowym; <code>contamination=0.015</code>, <code>random_state=0</code>.</p><p><b>Odpowiedz:</b> liczba podejrzanych i ich wiersze + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(5)\ntransakcje = pd.DataFrame({\"kwota_zl\": rng.normal(120, 30, 200).round(2), \"godzina\": rng.normal(14, 3, 200).round(1)})\ntransakcje.loc[200] = [2500, 3.0]\ntransakcje.loc[201] = [1800, 2.5]\ntransakcje.loc[202] = [130, 4.0]\n\nfrom sklearn.ensemble import IsolationForest\nlas = IsolationForest(contamination=0.015, random_state=0)\n\n# TODO: kolumna podejrzana = wynik fit_predict na kwocie i godzinie (-1 = anomalia, 1 = normalna)\ntransakcje[\"podejrzana\"] = ___\n\n# TODO: ile jest -1 i które to wiersze\n",
  "solution": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(5)\ntransakcje = pd.DataFrame({\"kwota_zl\": rng.normal(120, 30, 200).round(2), \"godzina\": rng.normal(14, 3, 200).round(1)})\ntransakcje.loc[200] = [2500, 3.0]\ntransakcje.loc[201] = [1800, 2.5]\ntransakcje.loc[202] = [130, 4.0]\n\nfrom sklearn.ensemble import IsolationForest\nlas = IsolationForest(contamination=0.015, random_state=0)\ntransakcje[\"podejrzana\"] = las.fit_predict(transakcje[[\"kwota_zl\", \"godzina\"]])\nprint(\"Podejrzanych:\", (transakcje[\"podejrzana\"] == -1).sum())\nprint(transakcje[transakcje[\"podejrzana\"] == -1])\n",
  "wynik": "Podejrzanych: 4\n     kwota_zl  godzina  podejrzana\n20       98.6     22.3          -1\n200    2500.0      3.0          -1\n201    1800.0      2.5          -1\n202     130.0      4.0          -1\n",
  "kompendium": [
   "metoda-sklearn-narzedzia-leksykon-6"
  ],
  "wykres": false,
  "sytuacja": "<p>Bank ma 203 transakcje jednej klientki: zwykle wydaje ok. 120 zł w ciągu dnia. Nie ma listy oznaczonych oszustw — trzeba znaleźć to, co „nie pasuje do reszty”. Las izolacyjny szuka punktów, które łatwo odciąć od pozostałych kilkoma losowymi cięciami.</p><p>Które transakcje uznał za podejrzane (zakładając, że takich jest ok. 1,5%)?</p>",
  "dane": "ramka <code>transakcje</code> (<code>kwota_zl</code>, <code>godzina</code>) w kodzie startowym; <code>contamination=0.015</code>, <code>random_state=0</code>.",
  "odpowiedz": "liczba podejrzanych i ich wiersze + jedno zdanie wniosku.",
  "wniosek": "Model wskazał 4 transakcje: dwie ogromne kwoty w nocy (2500.0 i 1800.0 zł), zwykłą kwotę 130.0 zł o 4 w nocy i jedną późnowieczorną (22.3) — tę ostatnią warto sprawdzić, ale może być fałszywym alarmem.",
  "stopnie": {
   "1": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(5)\ntransakcje = pd.DataFrame({\"kwota_zl\": rng.normal(120, 30, 200).round(2), \"godzina\": rng.normal(14, 3, 200).round(1)})\ntransakcje.loc[200] = [2500, 3.0]\ntransakcje.loc[201] = [1800, 2.5]\ntransakcje.loc[202] = [130, 4.0]\n\n",
   "2": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(5)\ntransakcje = pd.DataFrame({\"kwota_zl\": rng.normal(120, 30, 200).round(2), \"godzina\": rng.normal(14, 3, 200).round(1)})\ntransakcje.loc[200] = [2500, 3.0]\ntransakcje.loc[201] = [1800, 2.5]\ntransakcje.loc[202] = [130, 4.0]\n\nfrom sklearn.ensemble import IsolationForest\nlas = IsolationForest(contamination=0.015, random_state=0)\n\n# TODO: kolumna podejrzana = wynik fit_predict na kwocie i godzinie (-1 = anomalia, 1 = normalna)\ntransakcje[\"podejrzana\"] = ___\n\n# TODO: ile jest -1 i które to wiersze\n",
   "3": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(5)\ntransakcje = pd.DataFrame({\"kwota_zl\": rng.normal(120, 30, 200).round(2), \"godzina\": rng.normal(14, 3, 200).round(1)})\ntransakcje.loc[200] = [2500, 3.0]\ntransakcje.loc[201] = [1800, 2.5]\ntransakcje.loc[202] = [130, 4.0]\n\nfrom sklearn.ensemble import IsolationForest\nlas = IsolationForest(contamination=___, random_state=0)\ntransakcje[\"podejrzana\"] = las.___(transakcje[[\"kwota_zl\", \"godzina\"]])\nprint(\"Podejrzanych:\", (transakcje[\"podejrzana\"] == ___).sum())\nprint(transakcje[transakcje[\"podejrzana\"] == -1])\n",
   "4": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(5)\ntransakcje = pd.DataFrame({\"kwota_zl\": rng.normal(120, 30, 200).round(2), \"godzina\": rng.normal(14, 3, 200).round(1)})\ntransakcje.loc[200] = [2500, 3.0]\ntransakcje.loc[201] = [1800, 2.5]\ntransakcje.loc[202] = [130, 4.0]\n\nfrom sklearn.ensemble import IsolationForest\n# contamination = jaka część danych to (mniej więcej) anomalie\nlas = ___(contamination=0.015, random_state=0)\n# fit_predict zwraca -1 dla anomalii i 1 dla zwykłych\ntransakcje[\"podejrzana\"] = las.fit_predict(transakcje[[\"kwota_zl\", ___]])\nprint(\"Podejrzanych:\", (transakcje[\"podejrzana\"] == -1).___())\n# maska: tylko wiersze z -1\nprint(transakcje[transakcje[\"podejrzana\"] == ___])\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-bez-nadzoru-07",
  "temat": "ml-bez-nadzoru",
  "title": "Czy grupy to gatunki? Klaster a klasa",
  "difficulty": "hard",
  "html": "<p>Botanik dzieli 150 irysów na 3 grupy algorytmem, który nie zna gatunków — patrzy tylko na wymiary płatków i działek. Potem porównuje grupy z prawdziwymi gatunkami.</p><p>Pokaż w tabeli krzyżowej, ile kwiatów każdego gatunku trafiło do każdej grupy. Czy grupy pokrywają się z gatunkami?</p><p><b>Dane:</b> zbiór <b>iris</b> (sklearn: ramka <code>X</code> z 4 wymiarami, seria <code>gatunek</code> z nazwami) w kodzie startowym; 3 grupy, <code>n_init=10</code>, <code>random_state=0</code>.</p><p><b>Odpowiedz:</b> tabela krzyżowa gatunek × grupa + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\nfrom sklearn.datasets import load_iris\niris = load_iris(as_frame=True)\nX = iris.data\ngatunek = iris.target.map(dict(enumerate(iris.target_names)))\n\nfrom sklearn.cluster import KMeans\n\n# TODO: 3 grupy (fit_predict na X)\ngrupa = ___\n\n# TODO: tabela krzyżowa: wiersze = gatunek, kolumny = grupa\n",
  "solution": "import pandas as pd\nfrom sklearn.datasets import load_iris\niris = load_iris(as_frame=True)\nX = iris.data\ngatunek = iris.target.map(dict(enumerate(iris.target_names)))\n\nfrom sklearn.cluster import KMeans\ngrupa = KMeans(n_clusters=3, n_init=10, random_state=0).fit_predict(X)\nprint(pd.crosstab(gatunek, grupa, rownames=[\"gatunek\"], colnames=[\"grupa\"]))\n",
  "wynik": "grupa        0   1   2\ngatunek               \nsetosa       0  50   0\nversicolor  48   0   2\nvirginica   14   0  36\n",
  "kompendium": [
   "metoda-ml-kmeans-klaster-nie-jest-klasa-api-1",
   "metoda-ml-silhouette"
  ],
  "wykres": false,
  "sytuacja": "<p>Botanik dzieli 150 irysów na 3 grupy algorytmem, który nie zna gatunków — patrzy tylko na wymiary płatków i działek. Potem porównuje grupy z prawdziwymi gatunkami.</p><p>Pokaż w tabeli krzyżowej, ile kwiatów każdego gatunku trafiło do każdej grupy. Czy grupy pokrywają się z gatunkami?</p>",
  "dane": "zbiór <b>iris</b> (sklearn: ramka <code>X</code> z 4 wymiarami, seria <code>gatunek</code> z nazwami) w kodzie startowym; 3 grupy, <code>n_init=10</code>, <code>random_state=0</code>.",
  "odpowiedz": "tabela krzyżowa gatunek × grupa + jedno zdanie wniosku.",
  "wniosek": "Setosa trafiła cała do jednej grupy (50 z 50), ale versicolor i virginica się mieszają: 14 kwiatów virginiki wylądowało w grupie z 48 versicolorami — grupa to „podobne wymiary”, a nie gatunek.",
  "stopnie": {
   "1": "import pandas as pd\nfrom sklearn.datasets import load_iris\niris = load_iris(as_frame=True)\nX = iris.data\ngatunek = iris.target.map(dict(enumerate(iris.target_names)))\n\n",
   "2": "import pandas as pd\nfrom sklearn.datasets import load_iris\niris = load_iris(as_frame=True)\nX = iris.data\ngatunek = iris.target.map(dict(enumerate(iris.target_names)))\n\nfrom sklearn.cluster import KMeans\n\n# TODO: 3 grupy (fit_predict na X)\ngrupa = ___\n\n# TODO: tabela krzyżowa: wiersze = gatunek, kolumny = grupa\n",
   "3": "import pandas as pd\nfrom sklearn.datasets import load_iris\niris = load_iris(as_frame=True)\nX = iris.data\ngatunek = iris.target.map(dict(enumerate(iris.target_names)))\n\nfrom sklearn.cluster import KMeans\ngrupa = KMeans(n_clusters=___, n_init=10, random_state=0).fit_predict(___)\nprint(pd.___(gatunek, grupa, rownames=[\"gatunek\"], colnames=[\"grupa\"]))\n",
   "4": "import pandas as pd\nfrom sklearn.datasets import load_iris\niris = load_iris(as_frame=True)\nX = iris.data\ngatunek = iris.target.map(dict(enumerate(iris.target_names)))\n\nfrom sklearn.cluster import KMeans\n# KMeans dostaje tylko X — gatunków nie widzi\ngrupa = KMeans(n_clusters=3, n_init=10, random_state=0).___(X)\n# crosstab liczy, ile razy wystąpiła każda para (gatunek, grupa)\nprint(pd.crosstab(___, grupa, rownames=[\"gatunek\"], colnames=[\"grupa\"]))\n"
  }
 }
]);
