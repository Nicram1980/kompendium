// PULA ZADAŃ (tryb „Bez AI” generatora w Pracowni) — temat: ML: podział danych i przygotowanie cech.
// AUTOGENEROWANE ze specyfikacji; „Ma wyjść” = prawdziwy wydruk rozwiązania wzorcowego. Każde zadanie samodzielne.
window.PULA_ZADAN = (window.PULA_ZADAN || []).concat([
 {
  "type": "exercise",
  "id": "pz-ml-przygotowanie-01",
  "temat": "ml-przygotowanie",
  "title": "Ile mieszkań odłożyć na sprawdzian?",
  "difficulty": "easy",
  "html": "<p>Budujesz pierwszy model wyceny mieszkań. Zanim cokolwiek policzysz, odkładasz co piąte mieszkanie na bok — model go nie zobaczy, a na końcu sprawdzisz na nim, czy umie wyceniać mieszkania, których nie zna.</p><p>Ile mieszkań trafi do nauki, a ile na sprawdzian? I czy średnia cena w obu częściach jest podobna?</p><p><b>Dane:</b> ramka <code>df_mieszkania</code> (cechy: <code>metraz</code>, <code>pokoje</code>, <code>odleglosc_km</code>; cel: <code>cena_tys</code>), gotowa na stronie; sprawdzian 20%, <code>random_state=42</code>.</p><p><b>Odpowiedz:</b> kształt części do nauki i do sprawdzianu + średnia cena w każdej z nich (1 miejsce) + jedno zdanie wniosku.</p>",
  "starter": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n# TODO: cechy (X) i cel (y)\nX = df_mieszkania[[\"metraz\", \"pokoje\", \"odleglosc_km\"]]\ny = ___\n\n# TODO: podział 80% / 20% z random_state=42\n# TODO: wypisz kształty obu części i średnią cenę w każdej\n",
  "solution": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.model_selection import train_test_split\nX = df_mieszkania[[\"metraz\", \"pokoje\", \"odleglosc_km\"]]\ny = df_mieszkania[\"cena_tys\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\nprint(\"Do nauki:\", X_train.shape, \"| na sprawdzian:\", X_test.shape)\nprint(f\"Średnia cena — nauka: {y_train.mean():.1f}, sprawdzian: {y_test.mean():.1f}\")\n",
  "wynik": "Do nauki: (24, 3) | na sprawdzian: (6, 3)\nŚrednia cena — nauka: 482.0, sprawdzian: 460.8\n",
  "kompendium": [
   "metoda-ml-generalizacja-cv-leakage-api-1"
  ],
  "wykres": false,
  "sytuacja": "<p>Budujesz pierwszy model wyceny mieszkań. Zanim cokolwiek policzysz, odkładasz co piąte mieszkanie na bok — model go nie zobaczy, a na końcu sprawdzisz na nim, czy umie wyceniać mieszkania, których nie zna.</p><p>Ile mieszkań trafi do nauki, a ile na sprawdzian? I czy średnia cena w obu częściach jest podobna?</p>",
  "dane": "ramka <code>df_mieszkania</code> (cechy: <code>metraz</code>, <code>pokoje</code>, <code>odleglosc_km</code>; cel: <code>cena_tys</code>), gotowa na stronie; sprawdzian 20%, <code>random_state=42</code>.",
  "odpowiedz": "kształt części do nauki i do sprawdzianu + średnia cena w każdej z nich (1 miejsce) + jedno zdanie wniosku.",
  "wniosek": "Do nauki trafiły 24 mieszkania, na sprawdzian 6; średnie ceny (482.0 i 460.8 tys. zł) są podobne, więc sprawdzian nie jest ani wyraźnie droższy, ani tańszy.",
  "stopnie": {
   "1": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n",
   "2": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n# TODO: cechy (X) i cel (y)\nX = df_mieszkania[[\"metraz\", \"pokoje\", \"odleglosc_km\"]]\ny = ___\n\n# TODO: podział 80% / 20% z random_state=42\n# TODO: wypisz kształty obu części i średnią cenę w każdej\n",
   "3": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.model_selection import ___\nX = df_mieszkania[[\"metraz\", \"pokoje\", \"odleglosc_km\"]]\ny = df_mieszkania[\"cena_tys\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=___, random_state=42)\nprint(\"Do nauki:\", X_train.___, \"| na sprawdzian:\", X_test.shape)\nprint(f\"Średnia cena — nauka: {___:.1f}, sprawdzian: {y_test.mean():.1f}\")\n",
   "4": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n# funkcja do podziału danych mieszka w sklearn.model_selection\nfrom sklearn.model_selection import ___\nX = df_mieszkania[[\"metraz\", \"pokoje\", \"odleglosc_km\"]]\ny = df_mieszkania[\"cena_tys\"]\n# test_size = jaka część idzie na sprawdzian (co piąte = 0.2)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=___, random_state=42)\n# shape = (liczba wierszy, liczba kolumn)\nprint(\"Do nauki:\", X_train.shape, \"| na sprawdzian:\", X_test.___)\nprint(f\"Średnia cena — nauka: {y_train.___():.1f}, sprawdzian: {y_test.mean():.1f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-przygotowanie-02",
  "temat": "ml-przygotowanie",
  "title": "Czy na sprawdzian trafią klienci, którzy odeszli?",
  "difficulty": "easy",
  "html": "<p>Siłownia ma 20 klientów, z których co czwarty zrezygnował z karnetu. Chcesz zbudować model, który wskaże, kto może odejść, i odkładasz 8 klientów na sprawdzian.</p><p>Ilu „odchodzących” trafi na sprawdzian przy zwykłym losowaniu, a ilu, gdy każesz zachować ich udział taki jak w całych danych? Który sprawdzian jest uczciwszy?</p><p><b>Dane:</b> ramka <code>klienci</code> (<code>miesiace</code> — staż; <code>odszedl</code> — 1 = zrezygnował) w kodzie startowym; <code>random_state=1</code>.</p><p><b>Odpowiedz:</b> liczba odchodzących w całych danych i na sprawdzianie w obu wersjach + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\nklienci = pd.DataFrame({\n    \"miesiace\": [3, 25, 14, 2, 30, 8, 19, 1, 27, 11, 6, 22, 4, 16, 35, 9, 28, 5, 13, 20],\n    \"odszedl\":  [1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0],\n})\n\nfrom sklearn.model_selection import train_test_split\nX = klienci[[\"miesiace\"]]\ny = klienci[\"odszedl\"]\n\n# TODO: podział 40% na sprawdzian, random_state=1 — raz zwykły, raz z zachowaniem proporcji (stratify)\n_, _, _, y_test_zwykly = ___\n\n# TODO: wypisz, ilu odchodzących jest w całości i w każdym sprawdzianie\n",
  "solution": "import pandas as pd\nklienci = pd.DataFrame({\n    \"miesiace\": [3, 25, 14, 2, 30, 8, 19, 1, 27, 11, 6, 22, 4, 16, 35, 9, 28, 5, 13, 20],\n    \"odszedl\":  [1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0],\n})\n\nfrom sklearn.model_selection import train_test_split\nX = klienci[[\"miesiace\"]]\ny = klienci[\"odszedl\"]\n_, _, _, y_test_zwykly = train_test_split(X, y, test_size=0.4, random_state=1)\n_, _, _, y_test_strat = train_test_split(X, y, test_size=0.4, random_state=1, stratify=y)\nprint(\"Odchodzący w całych danych:\", y.sum(), \"z\", len(y))\nprint(\"Sprawdzian bez stratify:\", y_test_zwykly.sum(), \"z\", len(y_test_zwykly))\nprint(\"Sprawdzian ze stratify: \", y_test_strat.sum(), \"z\", len(y_test_strat))\n",
  "wynik": "Odchodzący w całych danych: 5 z 20\nSprawdzian bez stratify: 3 z 8\nSprawdzian ze stratify:  2 z 8\n",
  "kompendium": [
   "metoda-ml-generalizacja-cv-leakage-api-1"
  ],
  "wykres": false,
  "sytuacja": "<p>Siłownia ma 20 klientów, z których co czwarty zrezygnował z karnetu. Chcesz zbudować model, który wskaże, kto może odejść, i odkładasz 8 klientów na sprawdzian.</p><p>Ilu „odchodzących” trafi na sprawdzian przy zwykłym losowaniu, a ilu, gdy każesz zachować ich udział taki jak w całych danych? Który sprawdzian jest uczciwszy?</p>",
  "dane": "ramka <code>klienci</code> (<code>miesiace</code> — staż; <code>odszedl</code> — 1 = zrezygnował) w kodzie startowym; <code>random_state=1</code>.",
  "odpowiedz": "liczba odchodzących w całych danych i na sprawdzianie w obu wersjach + jedno zdanie wniosku.",
  "wniosek": "W całych danych odeszło 5 z 20 (co czwarty); zwykłe losowanie dało na sprawdzian 3 z 8, a ze stratify 2 z 8 — czyli tyle samo co czwarty, więc ten sprawdzian lepiej odpowiada prawdziwym proporcjom.",
  "stopnie": {
   "1": "import pandas as pd\nklienci = pd.DataFrame({\n    \"miesiace\": [3, 25, 14, 2, 30, 8, 19, 1, 27, 11, 6, 22, 4, 16, 35, 9, 28, 5, 13, 20],\n    \"odszedl\":  [1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0],\n})\n\n",
   "2": "import pandas as pd\nklienci = pd.DataFrame({\n    \"miesiace\": [3, 25, 14, 2, 30, 8, 19, 1, 27, 11, 6, 22, 4, 16, 35, 9, 28, 5, 13, 20],\n    \"odszedl\":  [1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0],\n})\n\nfrom sklearn.model_selection import train_test_split\nX = klienci[[\"miesiace\"]]\ny = klienci[\"odszedl\"]\n\n# TODO: podział 40% na sprawdzian, random_state=1 — raz zwykły, raz z zachowaniem proporcji (stratify)\n_, _, _, y_test_zwykly = ___\n\n# TODO: wypisz, ilu odchodzących jest w całości i w każdym sprawdzianie\n",
   "3": "import pandas as pd\nklienci = pd.DataFrame({\n    \"miesiace\": [3, 25, 14, 2, 30, 8, 19, 1, 27, 11, 6, 22, 4, 16, 35, 9, 28, 5, 13, 20],\n    \"odszedl\":  [1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0],\n})\n\nfrom sklearn.model_selection import train_test_split\nX = klienci[[\"miesiace\"]]\ny = klienci[\"odszedl\"]\n_, _, _, y_test_zwykly = train_test_split(X, y, test_size=0.4, random_state=1)\n_, _, _, y_test_strat = train_test_split(X, y, test_size=0.4, random_state=1, stratify=___)\nprint(\"Odchodzący w całych danych:\", y.___(), \"z\", len(y))\nprint(\"Sprawdzian bez stratify:\", y_test_zwykly.sum(), \"z\", len(___))\nprint(\"Sprawdzian ze stratify: \", y_test_strat.sum(), \"z\", len(y_test_strat))\n",
   "4": "import pandas as pd\nklienci = pd.DataFrame({\n    \"miesiace\": [3, 25, 14, 2, 30, 8, 19, 1, 27, 11, 6, 22, 4, 16, 35, 9, 28, 5, 13, 20],\n    \"odszedl\":  [1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0],\n})\n\nfrom sklearn.model_selection import train_test_split\nX = klienci[[\"miesiace\"]]\ny = klienci[\"odszedl\"]\n# _ = „tej części nie potrzebuję”; bierzemy tylko y_test\n_, _, _, y_test_zwykly = train_test_split(X, y, test_size=___, random_state=1)\n# stratify = kolumna, której proporcje mają zostać takie same (tu: cel y)\n_, _, _, y_test_strat = train_test_split(X, y, test_size=0.4, random_state=1, stratify=___)\n# suma zer i jedynek = liczba jedynek (odchodzących)\nprint(\"Odchodzący w całych danych:\", y.___(), \"z\", len(y))\nprint(\"Sprawdzian bez stratify:\", y_test_zwykly.sum(), \"z\", len(y_test_zwykly))\nprint(\"Sprawdzian ze stratify: \", y_test_strat.___(), \"z\", len(y_test_strat))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-przygotowanie-03",
  "temat": "ml-przygotowanie",
  "title": "Wiek i dochód na jednej skali",
  "difficulty": "medium",
  "html": "<p>Bank chce podpowiadać klientom kredyt na podstawie „podobnych” klientów. Kłopot: wiek liczy się w latach (różnice rzędu 10), a dochód w tysiącach (różnice rzędu 1–2). Przy liczeniu podobieństwa wiek zagłuszyłby dochód.</p><p>Przelicz obie cechy na tę samą skalę: ile odchyleń standardowych od średniej leży każdy klient? Gdzie na tej skali wypada nowy klient (45 lat, 8 tys. zł)?</p><p><b>Dane:</b> ramki <code>X_train</code> (4 klientów: <code>wiek</code>, <code>dochod_tys</code>) i <code>X_nowy</code> (1 klient) w kodzie startowym.</p><p><b>Odpowiedz:</b> średnie i odchylenia z danych do nauki, cechy po przeliczeniu i nowy klient po przeliczeniu + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\nX_train = pd.DataFrame({\"wiek\": [28, 34, 36, 42], \"dochod_tys\": [4.6, 5.8, 6.2, 7.4]})\nX_nowy = pd.DataFrame({\"wiek\": [45], \"dochod_tys\": [8.0]})\n\nfrom sklearn.preprocessing import StandardScaler\nskaler = StandardScaler()\n\n# TODO: naucz skaler TYLKO na danych do nauki\n___\n\n# TODO: wypisz średnie i odchylenia, które zapamiętał\n# TODO: przelicz X_train i X_nowy (tymi samymi średnimi!)\n",
  "solution": "import pandas as pd\nX_train = pd.DataFrame({\"wiek\": [28, 34, 36, 42], \"dochod_tys\": [4.6, 5.8, 6.2, 7.4]})\nX_nowy = pd.DataFrame({\"wiek\": [45], \"dochod_tys\": [8.0]})\n\nfrom sklearn.preprocessing import StandardScaler\nskaler = StandardScaler()\nskaler.fit(X_train)\nprint(\"Średnie:\", skaler.mean_)\nprint(\"Odchylenia:\", skaler.scale_)\nprint(skaler.transform(X_train))\nprint(\"Nowy klient:\", skaler.transform(X_nowy))\n",
  "wynik": "Średnie: [35.  6.]\nOdchylenia: [5. 1.]\n[[-1.4 -1.4]\n [-0.2 -0.2]\n [ 0.2  0.2]\n [ 1.4  1.4]]\nNowy klient: [[2. 2.]]\n",
  "kompendium": [
   "metoda-ml-generalizacja-cv-leakage-api-2",
   "pojecie-standaryzacja"
  ],
  "wykres": false,
  "sytuacja": "<p>Bank chce podpowiadać klientom kredyt na podstawie „podobnych” klientów. Kłopot: wiek liczy się w latach (różnice rzędu 10), a dochód w tysiącach (różnice rzędu 1–2). Przy liczeniu podobieństwa wiek zagłuszyłby dochód.</p><p>Przelicz obie cechy na tę samą skalę: ile odchyleń standardowych od średniej leży każdy klient? Gdzie na tej skali wypada nowy klient (45 lat, 8 tys. zł)?</p>",
  "dane": "ramki <code>X_train</code> (4 klientów: <code>wiek</code>, <code>dochod_tys</code>) i <code>X_nowy</code> (1 klient) w kodzie startowym.",
  "odpowiedz": "średnie i odchylenia z danych do nauki, cechy po przeliczeniu i nowy klient po przeliczeniu + jedno zdanie wniosku.",
  "wniosek": "Średni klient ma 35 lat i 6 tys. zł, typowy rozrzut to 5 lat i 1 tys. zł; nowy klient leży 2 odchylenia powyżej średniej w obu cechach — na wspólnej skali obie cechy ważą tyle samo.",
  "stopnie": {
   "1": "import pandas as pd\nX_train = pd.DataFrame({\"wiek\": [28, 34, 36, 42], \"dochod_tys\": [4.6, 5.8, 6.2, 7.4]})\nX_nowy = pd.DataFrame({\"wiek\": [45], \"dochod_tys\": [8.0]})\n\n",
   "2": "import pandas as pd\nX_train = pd.DataFrame({\"wiek\": [28, 34, 36, 42], \"dochod_tys\": [4.6, 5.8, 6.2, 7.4]})\nX_nowy = pd.DataFrame({\"wiek\": [45], \"dochod_tys\": [8.0]})\n\nfrom sklearn.preprocessing import StandardScaler\nskaler = StandardScaler()\n\n# TODO: naucz skaler TYLKO na danych do nauki\n___\n\n# TODO: wypisz średnie i odchylenia, które zapamiętał\n# TODO: przelicz X_train i X_nowy (tymi samymi średnimi!)\n",
   "3": "import pandas as pd\nX_train = pd.DataFrame({\"wiek\": [28, 34, 36, 42], \"dochod_tys\": [4.6, 5.8, 6.2, 7.4]})\nX_nowy = pd.DataFrame({\"wiek\": [45], \"dochod_tys\": [8.0]})\n\nfrom sklearn.preprocessing import StandardScaler\nskaler = StandardScaler()\nskaler.___(X_train)\nprint(\"Średnie:\", skaler.mean_)\nprint(\"Odchylenia:\", skaler.___)\nprint(skaler.transform(X_train))\nprint(\"Nowy klient:\", skaler.___(X_nowy))\n",
   "4": "import pandas as pd\nX_train = pd.DataFrame({\"wiek\": [28, 34, 36, 42], \"dochod_tys\": [4.6, 5.8, 6.2, 7.4]})\nX_nowy = pd.DataFrame({\"wiek\": [45], \"dochod_tys\": [8.0]})\n\nfrom sklearn.preprocessing import StandardScaler\nskaler = StandardScaler()\n# fit = „zmierz” średnią i odchylenie każdej kolumny\nskaler.___(X_train)\n# mean_ = zapamiętane średnie, scale_ = zapamiętane odchylenia\nprint(\"Średnie:\", skaler.___)\nprint(\"Odchylenia:\", skaler.scale_)\n# transform = (liczba − średnia) / odchylenie\nprint(skaler.___(X_train))\n# nowego klienta przeliczasz TYM SAMYM skalerem (bez ponownego fit)\nprint(\"Nowy klient:\", skaler.transform(___))\n"
  },
  "kartkaDodatek": {
   "cel": "<p><b>Co liczymy?</b> Z-score: o ile odchyleń standardowych liczba leży od średniej. To robi <code>StandardScaler</code>.</p><p><b>Po co?</b> Żeby „5 lat” i „1 tys. zł” stały się porównywalne — obie cechy dostają średnią 0 i rozrzut 1.</p>",
   "tabela": {
    "naglowki": [
     "Klient",
     "Wiek",
     "Dochód (tys. zł)"
    ],
    "wiersze": [
     [
      "1",
      "28",
      "4.6"
     ],
     [
      "2",
      "34",
      "5.8"
     ],
     [
      "3",
      "36",
      "6.2"
     ],
     [
      "4",
      "42",
      "7.4"
     ],
     [
      "nowy",
      "45",
      "8.0"
     ]
    ],
    "podpis": "średnią i odchylenie liczysz tylko z klientów 1–4"
   },
   "kroki": [
    {
     "tytul": "Krok 1. Średni wiek",
     "opis": "<ol><li>Dodajesz wiek 4 klientów.</li><li>Dzielisz przez 4.</li></ol>",
     "linie": [
      {
       "dz": "28 + 34 + 36 + 42",
       "odp": 140,
       "skad": "kolumna „Wiek”, klienci 1–4"
      },
      {
       "dz": "140 : 4",
       "odp": 35,
       "skad": "suma z linijki wyżej"
      }
     ],
     "znaczy": "Średni klient ma 35 lat."
    },
    {
     "tytul": "Krok 2. Odchylenie wieku (rozrzut)",
     "opis": "<ol><li>Od każdego wieku odejmujesz średnią 35.</li><li>Każdą różnicę mnożysz przez nią samą (kwadrat — minusy znikają).</li><li>Średnia kwadratów, potem pierwiastek.</li></ol>",
     "linie": [
      {
       "dz": "(28 − 35) × (28 − 35)",
       "odp": 49,
       "skad": "klient 1"
      },
      {
       "dz": "(34 − 35) × (34 − 35)",
       "odp": 1,
       "skad": "klient 2"
      },
      {
       "dz": "(36 − 35) × (36 − 35)",
       "odp": 1,
       "skad": "klient 3"
      },
      {
       "dz": "(42 − 35) × (42 − 35)",
       "odp": 49,
       "skad": "klient 4"
      },
      {
       "dz": "(49 + 1 + 1 + 49) : 4",
       "odp": 25,
       "skad": "średnia kwadratów"
      },
      {
       "dz": "√25",
       "odp": 5,
       "skad": "pierwiastek = odchylenie"
      }
     ],
     "znaczy": "Typowo klienci różnią się od średniej o 5 lat."
    },
    {
     "tytul": "Krok 3. Z-score — na wspólnej skali",
     "opis": "<ol><li>Od wieku odejmujesz średnią 35.</li><li>Wynik dzielisz przez odchylenie 5.</li><li>Minus = poniżej średniej, plus = powyżej.</li></ol>",
     "linie": [
      {
       "dz": "(28 − 35) : 5",
       "odp": -1.4,
       "skad": "klient 1"
      },
      {
       "dz": "(42 − 35) : 5",
       "odp": 1.4,
       "skad": "klient 4"
      },
      {
       "dz": "(45 − 35) : 5",
       "odp": 2,
       "skad": "nowy klient — tą samą średnią i odchyleniem"
      }
     ],
     "znaczy": "Nowy klient jest 2 odchylenia „starszy” od średniej. Dla dochodu (średnia 6, odchylenie 1) też wyjdzie (8 − 6) : 1 = 2."
    }
   ],
   "wniosek": "<p>Po przeliczeniu wiek i dochód mówią tym samym językiem: „ile typowych różnic od średniej”. Nowy klient ma 2 w obu cechach — jest tak samo nietypowy wiekiem, jak dochodem.</p>",
   "dalej": "<p><b>Co robi się zaraz potem:</b> przeliczone cechy idą do modelu, który liczy odległości albo uczy się krokami (kNN, regresja logistyczna, sieć). Najwygodniej spiąć skaler i model w <code>Pipeline</code> — wtedy fit skalera zawsze dzieje się tylko na danych do nauki.</p>"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-przygotowanie-04",
  "temat": "ml-przygotowanie",
  "title": "Dzielnica jako liczby dla modelu",
  "difficulty": "medium",
  "html": "<p>Model liczy tylko na liczbach, a w danych o mieszkaniach jest kolumna z nazwą dzielnicy. Wpisanie „Centrum = 1, Osiedle = 2…” byłoby błędem — model uznałby, że Osiedle to „dwa razy więcej” niż Centrum.</p><p>Zamień dzielnicę na kolumny 0/1 (jedna kolumna na dzielnicę). Ile kolumn powstanie i jak wyglądają pierwsze 3 mieszkania?</p><p><b>Dane:</b> ramka <code>df_mieszkania</code> (kolumna <code>dzielnica</code>), gotowa na stronie.</p><p><b>Odpowiedz:</b> nazwy nowych kolumn, kształt wyniku, pierwsze 3 wiersze 0/1 i dzielnice tych mieszkań + jedno zdanie wniosku.</p>",
  "starter": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.preprocessing import OneHotEncoder\nenc = OneHotEncoder(sparse_output=False)\n\n# TODO: naucz enkoder i zamień kolumnę dzielnica (podwójne nawiasy = ramka)\nkolumny = ___\n\n# TODO: nazwy kolumn, kształt, pierwsze 3 wiersze i dzielnice tych mieszkań\n",
  "solution": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.preprocessing import OneHotEncoder\nenc = OneHotEncoder(sparse_output=False)\nkolumny = enc.fit_transform(df_mieszkania[[\"dzielnica\"]])\nprint(enc.get_feature_names_out())\nprint(\"Kształt:\", kolumny.shape)\nprint(kolumny[:3])\nprint(df_mieszkania[\"dzielnica\"].head(3).tolist())\n",
  "wynik": "['dzielnica_Centrum' 'dzielnica_Osiedle Leśne' 'dzielnica_Stare Podgórze'\n 'dzielnica_Zielone Wzgórza']\nKształt: (30, 4)\n[[1. 0. 0. 0.]\n [0. 0. 1. 0.]\n [0. 0. 0. 1.]]\n['Centrum', 'Stare Podgórze', 'Zielone Wzgórza']\n",
  "kompendium": [
   "metoda-ml-onehot",
   "metoda-ml-n-feature-names-out"
  ],
  "wykres": false,
  "sytuacja": "<p>Model liczy tylko na liczbach, a w danych o mieszkaniach jest kolumna z nazwą dzielnicy. Wpisanie „Centrum = 1, Osiedle = 2…” byłoby błędem — model uznałby, że Osiedle to „dwa razy więcej” niż Centrum.</p><p>Zamień dzielnicę na kolumny 0/1 (jedna kolumna na dzielnicę). Ile kolumn powstanie i jak wyglądają pierwsze 3 mieszkania?</p>",
  "dane": "ramka <code>df_mieszkania</code> (kolumna <code>dzielnica</code>), gotowa na stronie.",
  "odpowiedz": "nazwy nowych kolumn, kształt wyniku, pierwsze 3 wiersze 0/1 i dzielnice tych mieszkań + jedno zdanie wniosku.",
  "wniosek": "Powstały 4 kolumny (po jednej na dzielnicę) dla 30 mieszkań; w każdym wierszu jest dokładnie jedna 1 — np. mieszkanie z Centrum ma 1 tylko w kolumnie dzielnica_Centrum.",
  "stopnie": {
   "1": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n",
   "2": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.preprocessing import OneHotEncoder\nenc = OneHotEncoder(sparse_output=False)\n\n# TODO: naucz enkoder i zamień kolumnę dzielnica (podwójne nawiasy = ramka)\nkolumny = ___\n\n# TODO: nazwy kolumn, kształt, pierwsze 3 wiersze i dzielnice tych mieszkań\n",
   "3": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.preprocessing import OneHotEncoder\nenc = OneHotEncoder(sparse_output=False)\nkolumny = enc.fit_transform(df_mieszkania[[___]])\nprint(enc.___())\nprint(\"Kształt:\", kolumny.shape)\nprint(kolumny[___])\nprint(df_mieszkania[\"dzielnica\"].head(3).tolist())\n",
   "4": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.preprocessing import OneHotEncoder\n# sparse_output=False = zwykła tablica (łatwo ją wypisać)\nenc = OneHotEncoder(sparse_output=False)\n# fit_transform = poznaj dzielnice i od razu zamień je na 0/1\nkolumny = enc.___(df_mieszkania[[\"dzielnica\"]])\n# nazwy nowych kolumn\nprint(enc.get_feature_names_out())\nprint(\"Kształt:\", kolumny.___)\n# [:3] = pierwsze 3 wiersze\nprint(kolumny[___])\nprint(df_mieszkania[\"dzielnica\"].head(___).tolist())\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-przygotowanie-05",
  "temat": "ml-przygotowanie",
  "title": "Czym zatkać dziury w metrażu?",
  "difficulty": "medium",
  "html": "<p>W 8 ogłoszeniach dwa nie podają metrażu, a model nie przyjmie pustych pól. Wśród ogłoszeń jest jedna willa (160 m²), reszta to zwykłe mieszkania.</p><p>Jaki metraż wpisze automat, gdy uzupełnisz braki średnią, a jaki — medianą? Która liczba bardziej pasuje do zwykłego mieszkania?</p><p><b>Dane:</b> ramka <code>oferty</code> (kolumna <code>metraz</code> z dwoma brakami) w kodzie startowym.</p><p><b>Odpowiedz:</b> wartość wpisana w miejsce braku przy średniej i przy medianie + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nimport pandas as pd\noferty = pd.DataFrame({\"metraz\": [38, 42, 45, np.nan, 50, 55, np.nan, 160]})\n\nfrom sklearn.impute import SimpleImputer\n\n# TODO: uzupełnij braki średnią, a potem medianą (strategy)\nsr = ___\n\n# TODO: wypisz, co trafiło w miejsce pierwszego braku (wiersz 3, kolumna 0)\n",
  "solution": "import numpy as np\nimport pandas as pd\noferty = pd.DataFrame({\"metraz\": [38, 42, 45, np.nan, 50, 55, np.nan, 160]})\n\nfrom sklearn.impute import SimpleImputer\nsr = SimpleImputer(strategy=\"mean\").fit_transform(oferty)\nmed = SimpleImputer(strategy=\"median\").fit_transform(oferty)\nprint(\"Średnia wpisuje: \", sr[3, 0])\nprint(\"Mediana wpisuje:\", med[3, 0])\n",
  "wynik": "Średnia wpisuje:  65.0\nMediana wpisuje: 47.5\n",
  "kompendium": [
   "metoda-ml-imputer"
  ],
  "wykres": false,
  "sytuacja": "<p>W 8 ogłoszeniach dwa nie podają metrażu, a model nie przyjmie pustych pól. Wśród ogłoszeń jest jedna willa (160 m²), reszta to zwykłe mieszkania.</p><p>Jaki metraż wpisze automat, gdy uzupełnisz braki średnią, a jaki — medianą? Która liczba bardziej pasuje do zwykłego mieszkania?</p>",
  "dane": "ramka <code>oferty</code> (kolumna <code>metraz</code> z dwoma brakami) w kodzie startowym.",
  "odpowiedz": "wartość wpisana w miejsce braku przy średniej i przy medianie + jedno zdanie wniosku.",
  "wniosek": "Średnia wpisuje 65.0 m² (willa ją zawyża), mediana 47.5 m² — mediana lepiej pasuje do zwykłego mieszkania.",
  "stopnie": {
   "1": "import numpy as np\nimport pandas as pd\noferty = pd.DataFrame({\"metraz\": [38, 42, 45, np.nan, 50, 55, np.nan, 160]})\n\n",
   "2": "import numpy as np\nimport pandas as pd\noferty = pd.DataFrame({\"metraz\": [38, 42, 45, np.nan, 50, 55, np.nan, 160]})\n\nfrom sklearn.impute import SimpleImputer\n\n# TODO: uzupełnij braki średnią, a potem medianą (strategy)\nsr = ___\n\n# TODO: wypisz, co trafiło w miejsce pierwszego braku (wiersz 3, kolumna 0)\n",
   "3": "import numpy as np\nimport pandas as pd\noferty = pd.DataFrame({\"metraz\": [38, 42, 45, np.nan, 50, 55, np.nan, 160]})\n\nfrom sklearn.impute import SimpleImputer\nsr = SimpleImputer(strategy=___).fit_transform(oferty)\nmed = SimpleImputer(strategy=\"median\").___(oferty)\nprint(\"Średnia wpisuje: \", sr[3, 0])\nprint(\"Mediana wpisuje:\", med[___, 0])\n",
   "4": "import numpy as np\nimport pandas as pd\noferty = pd.DataFrame({\"metraz\": [38, 42, 45, np.nan, 50, 55, np.nan, 160]})\n\nfrom sklearn.impute import SimpleImputer\n# strategy = czym zatykać dziury: \"mean\" (średnia) albo \"median\" (mediana)\nsr = SimpleImputer(strategy=\"mean\").fit_transform(oferty)\nmed = SimpleImputer(strategy=___).fit_transform(oferty)\n# wynik to tablica: [wiersz, kolumna]; pierwszy brak jest w wierszu 3\nprint(\"Średnia wpisuje: \", sr[___, 0])\nprint(\"Mediana wpisuje:\", med[3, ___])\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-przygotowanie-06",
  "temat": "ml-przygotowanie",
  "title": "Punkty i czas na skali od 0 do 1",
  "difficulty": "easy",
  "html": "<p>Czterech uczestników konkursu ma wynik w punktach (10–50) i czas w minutach (30–90). Chcesz pokazać obie cechy na tej samej skali: najsłabszy = 0, najlepszy = 1.</p><p>Jak wyglądają liczby po przeliczeniu? Ile wynosi trzeci uczestnik w punktach i w czasie?</p><p><b>Dane:</b> ramka <code>wyniki</code> (<code>punkty</code>, <code>czas_min</code>) w kodzie startowym.</p><p><b>Odpowiedz:</b> tabela po przeliczeniu na 0–1 + zapamiętane minimum i maksimum + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\nwyniki = pd.DataFrame({\"punkty\": [10, 20, 35, 50], \"czas_min\": [30, 45, 60, 90]})\n\nfrom sklearn.preprocessing import MinMaxScaler\nskaler = MinMaxScaler()\n\n# TODO: naucz skaler i przelicz tabelę\n___\n\n# TODO: wypisz zapamiętane minimum i maksimum\n",
  "solution": "import pandas as pd\nwyniki = pd.DataFrame({\"punkty\": [10, 20, 35, 50], \"czas_min\": [30, 45, 60, 90]})\n\nfrom sklearn.preprocessing import MinMaxScaler\nskaler = MinMaxScaler()\nprint(skaler.fit_transform(wyniki))\nprint(\"Min:\", skaler.data_min_, \"| Max:\", skaler.data_max_)\n",
  "wynik": "[[0.    0.   ]\n [0.25  0.25 ]\n [0.625 0.5  ]\n [1.    1.   ]]\nMin: [10. 30.] | Max: [50. 90.]\n",
  "kompendium": [
   "metoda-ml-minmax"
  ],
  "wykres": false,
  "sytuacja": "<p>Czterech uczestników konkursu ma wynik w punktach (10–50) i czas w minutach (30–90). Chcesz pokazać obie cechy na tej samej skali: najsłabszy = 0, najlepszy = 1.</p><p>Jak wyglądają liczby po przeliczeniu? Ile wynosi trzeci uczestnik w punktach i w czasie?</p>",
  "dane": "ramka <code>wyniki</code> (<code>punkty</code>, <code>czas_min</code>) w kodzie startowym.",
  "odpowiedz": "tabela po przeliczeniu na 0–1 + zapamiętane minimum i maksimum + jedno zdanie wniosku.",
  "wniosek": "Trzeci uczestnik ma 0.625 w punktach i 0.5 w czasie — punktami jest bliżej najlepszego (50), a czasem dokładnie w połowie między 30 a 90 minutami.",
  "stopnie": {
   "1": "import pandas as pd\nwyniki = pd.DataFrame({\"punkty\": [10, 20, 35, 50], \"czas_min\": [30, 45, 60, 90]})\n\n",
   "2": "import pandas as pd\nwyniki = pd.DataFrame({\"punkty\": [10, 20, 35, 50], \"czas_min\": [30, 45, 60, 90]})\n\nfrom sklearn.preprocessing import MinMaxScaler\nskaler = MinMaxScaler()\n\n# TODO: naucz skaler i przelicz tabelę\n___\n\n# TODO: wypisz zapamiętane minimum i maksimum\n",
   "3": "import pandas as pd\nwyniki = pd.DataFrame({\"punkty\": [10, 20, 35, 50], \"czas_min\": [30, 45, 60, 90]})\n\nfrom sklearn.preprocessing import MinMaxScaler\nskaler = ___()\nprint(skaler.___(wyniki))\nprint(\"Min:\", skaler.data_min_, \"| Max:\", skaler.___)\n",
   "4": "import pandas as pd\nwyniki = pd.DataFrame({\"punkty\": [10, 20, 35, 50], \"czas_min\": [30, 45, 60, 90]})\n\nfrom sklearn.preprocessing import MinMaxScaler\nskaler = MinMaxScaler()\n# fit_transform = znajdź min i max każdej kolumny, potem (x − min) / (max − min)\nprint(skaler.___(wyniki))\n# data_min_ / data_max_ = zapamiętane granice\nprint(\"Min:\", skaler.___, \"| Max:\", skaler.data_max_)\n"
  },
  "kartkaDodatek": {
   "cel": "<p><b>Co liczymy?</b> Skalowanie min–max: <b>(liczba − najmniejsza) : (największa − najmniejsza)</b>. Najmniejsza wartość daje 0, największa 1.</p><p><b>Po co?</b> Żeby cechy w różnych jednostkach (punkty, minuty) miały ten sam zakres.</p>",
   "tabela": {
    "naglowki": [
     "Uczestnik",
     "Punkty",
     "Czas (min)"
    ],
    "wiersze": [
     [
      "1",
      "10",
      "30"
     ],
     [
      "2",
      "20",
      "45"
     ],
     [
      "3",
      "35",
      "60"
     ],
     [
      "4",
      "50",
      "90"
     ]
    ]
   },
   "kroki": [
    {
     "tytul": "Krok 1. Zakres punktów",
     "opis": "<ol><li>Szukasz najmniejszej i największej liczby w kolumnie „Punkty” (10 i 50).</li><li>Odejmujesz: największa minus najmniejsza.</li></ol>",
     "linie": [
      {
       "dz": "50 − 10",
       "odp": 40,
       "skad": "zakres punktów"
      }
     ],
     "znaczy": "Między najsłabszym a najlepszym jest 40 punktów."
    },
    {
     "tytul": "Krok 2. Punkty na skali 0–1",
     "opis": "<ol><li>Od punktów uczestnika odejmujesz najmniejszą wartość (10).</li><li>Wynik dzielisz przez zakres z kroku 1 (40).</li></ol>",
     "linie": [
      {
       "dz": "(20 − 10) : 40",
       "odp": 0.25,
       "skad": "uczestnik 2"
      },
      {
       "dz": "(35 − 10) : 40",
       "odp": 0.625,
       "skad": "uczestnik 3"
      },
      {
       "dz": "(50 − 10) : 40",
       "odp": 1,
       "skad": "uczestnik 4 — najlepszy"
      }
     ],
     "znaczy": "Uczestnik 3 pokonał 62,5% drogi od najsłabszego do najlepszego."
    },
    {
     "tytul": "Krok 3. Czas na skali 0–1",
     "opis": "<ol><li>Najmniejszy czas to 30, największy 90 — zakres 60.</li><li>(czas − 30) : 60.</li></ol>",
     "linie": [
      {
       "dz": "90 − 30",
       "odp": 60,
       "skad": "zakres czasu"
      },
      {
       "dz": "(45 − 30) : 60",
       "odp": 0.25,
       "skad": "uczestnik 2"
      },
      {
       "dz": "(60 − 30) : 60",
       "odp": 0.5,
       "skad": "uczestnik 3"
      }
     ],
     "znaczy": "Uczestnik 3 jest dokładnie w połowie zakresu czasu."
    }
   ],
   "wniosek": "<p>Po przeliczeniu obie kolumny mają zakres od 0 do 1 — model nie „przeważy” cechy tylko dlatego, że ma większe liczby.</p>",
   "dalej": "<p><b>Co robi się zaraz potem:</b> uwaga na nowe dane — wynik spoza starego zakresu da liczbę poniżej 0 albo powyżej 1. Przy wartościach odstających lepszy bywa <code>StandardScaler</code> albo <code>RobustScaler</code>.</p>"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-przygotowanie-07",
  "temat": "ml-przygotowanie",
  "title": "Czy dzielnica poprawi model wyceny?",
  "difficulty": "hard",
  "html": "<p>Szef jest pewien, że dzielnica mocno wpływa na cenę i każe ją dodać do modelu. Masz już w danych odległość od rynku. Liczby trzeba wyskalować, a dzielnicę zamienić na kolumny 0/1 — najlepiej w jednym „potoku”, który zrobi to sam przy nauce i przy przewidywaniu.</p><p>Porównaj model z dzielnicą i bez niej (R² na sprawdzianie). Czy szef ma rację?</p><p><b>Dane:</b> ramka <code>df_mieszkania</code> (<code>metraz</code>, <code>pokoje</code>, <code>odleglosc_km</code>, <code>dzielnica</code>, cel <code>cena_tys</code>), gotowa na stronie; sprawdzian 25%, <code>random_state=0</code>.</p><p><b>Odpowiedz:</b> R² na sprawdzianie dla modelu z dzielnicą i bez niej (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.linear_model import LinearRegression\nX = df_mieszkania[[\"metraz\", \"pokoje\", \"odleglosc_km\", \"dzielnica\"]]\ny = df_mieszkania[\"cena_tys\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n\n# TODO: przygotowanie — liczby skaluj, dzielnicę zamień na 0/1 (nieznane dzielnice ignoruj)\nprzygotowanie = ___\n\n# TODO: potok: przygotowanie + regresja liniowa; naucz i wypisz R² na sprawdzianie\n# TODO: dla porównania sama regresja na trzech kolumnach liczbowych, R² na sprawdzianie\n",
  "solution": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.linear_model import LinearRegression\nX = df_mieszkania[[\"metraz\", \"pokoje\", \"odleglosc_km\", \"dzielnica\"]]\ny = df_mieszkania[\"cena_tys\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\nprzygotowanie = ColumnTransformer([\n    (\"liczby\", StandardScaler(), [\"metraz\", \"pokoje\", \"odleglosc_km\"]),\n    (\"tekst\", OneHotEncoder(handle_unknown=\"ignore\"), [\"dzielnica\"]),\n])\nmodel = Pipeline([(\"przygotowanie\", przygotowanie), (\"regresja\", LinearRegression())])\nmodel.fit(X_train, y_train)\nprint(f\"R² z dzielnicą: {model.score(X_test, y_test):.3f}\")\nbez = LinearRegression().fit(X_train[[\"metraz\", \"pokoje\", \"odleglosc_km\"]], y_train)\nprint(f\"R² bez dzielnicy: {bez.score(X_test[['metraz', 'pokoje', 'odleglosc_km']], y_test):.3f}\")\n",
  "wynik": "R² z dzielnicą: 0.903\nR² bez dzielnicy: 0.904\n",
  "kompendium": [
   "metoda-ml-column-transformer",
   "metoda-ml-breast-cancer-klasyfikacja-api-2",
   "metoda-ml-r2"
  ],
  "wykres": false,
  "sytuacja": "<p>Szef jest pewien, że dzielnica mocno wpływa na cenę i każe ją dodać do modelu. Masz już w danych odległość od rynku. Liczby trzeba wyskalować, a dzielnicę zamienić na kolumny 0/1 — najlepiej w jednym „potoku”, który zrobi to sam przy nauce i przy przewidywaniu.</p><p>Porównaj model z dzielnicą i bez niej (R² na sprawdzianie). Czy szef ma rację?</p>",
  "dane": "ramka <code>df_mieszkania</code> (<code>metraz</code>, <code>pokoje</code>, <code>odleglosc_km</code>, <code>dzielnica</code>, cel <code>cena_tys</code>), gotowa na stronie; sprawdzian 25%, <code>random_state=0</code>.",
  "odpowiedz": "R² na sprawdzianie dla modelu z dzielnicą i bez niej (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Oba modele mają praktycznie ten sam wynik (0.903 z dzielnicą, 0.904 bez) — dzielnica nic nie dodaje, bo odległość od rynku już niesie tę informację; szef nie ma racji, prostszy model wystarczy.",
  "stopnie": {
   "1": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n",
   "2": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.linear_model import LinearRegression\nX = df_mieszkania[[\"metraz\", \"pokoje\", \"odleglosc_km\", \"dzielnica\"]]\ny = df_mieszkania[\"cena_tys\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n\n# TODO: przygotowanie — liczby skaluj, dzielnicę zamień na 0/1 (nieznane dzielnice ignoruj)\nprzygotowanie = ___\n\n# TODO: potok: przygotowanie + regresja liniowa; naucz i wypisz R² na sprawdzianie\n# TODO: dla porównania sama regresja na trzech kolumnach liczbowych, R² na sprawdzianie\n",
   "3": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.linear_model import LinearRegression\nX = df_mieszkania[[\"metraz\", \"pokoje\", \"odleglosc_km\", \"dzielnica\"]]\ny = df_mieszkania[\"cena_tys\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\nprzygotowanie = ColumnTransformer([\n    (\"liczby\", ___, [\"metraz\", \"pokoje\", \"odleglosc_km\"]),\n    (\"tekst\", OneHotEncoder(handle_unknown=\"ignore\"), [___]),\n])\nmodel = Pipeline([(\"przygotowanie\", przygotowanie), (\"regresja\", ___)])\nmodel.fit(X_train, y_train)\nprint(f\"R² z dzielnicą: {model.___(X_test, y_test):.3f}\")\nbez = LinearRegression().fit(X_train[[\"metraz\", \"pokoje\", \"odleglosc_km\"]], ___)\nprint(f\"R² bez dzielnicy: {bez.score(X_test[['metraz', 'pokoje', 'odleglosc_km']], y_test):.3f}\")\n",
   "4": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.linear_model import LinearRegression\nX = df_mieszkania[[\"metraz\", \"pokoje\", \"odleglosc_km\", \"dzielnica\"]]\ny = df_mieszkania[\"cena_tys\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n# każdy wpis: (nazwa, co zrobić, które kolumny)\nprzygotowanie = ColumnTransformer([\n    (\"liczby\", StandardScaler(), [\"metraz\", \"pokoje\", ___]),\n    # handle_unknown=\"ignore\" = dzielnica spoza nauki dostaje same zera (zamiast błędu)\n    (\"tekst\", OneHotEncoder(handle_unknown=___), [\"dzielnica\"]),\n])\n# Pipeline = lista kroków (nazwa, krok); ostatni krok to model\nmodel = ___([(\"przygotowanie\", przygotowanie), (\"regresja\", LinearRegression())])\nmodel.___(X_train, y_train)\n# score dla regresji = R²\nprint(f\"R² z dzielnicą: {model.score(X_test, ___):.3f}\")\nbez = LinearRegression().fit(X_train[[\"metraz\", \"pokoje\", \"odleglosc_km\"]], y_train)\nprint(f\"R² bez dzielnicy: {bez.___(X_test[['metraz', 'pokoje', 'odleglosc_km']], y_test):.3f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-przygotowanie-08",
  "temat": "ml-przygotowanie",
  "title": "Model idealny? Sprawdź, czy nie oszukuje",
  "difficulty": "hard",
  "html": "<p>Kolega chwali się modelem wyceny mieszkań, który „trafia idealnie”. Do cech dorzucił kolumnę z podatkiem od zakupu (2% ceny). Ten podatek płaci się dopiero przy sprzedaży — gdy cena jest już znana.</p><p>Zbuduj model z podatkiem i bez niego (metraż i odległość zostają w obu). Jaki R² wychodzi na sprawdzianie? Czy model kolegi nada się do wyceny nowego mieszkania?</p><p><b>Dane:</b> ramka <code>df_mieszkania</code> (dopisz kolumnę <code>podatek_tys</code> = 2% <code>cena_tys</code>), gotowa na stronie; sprawdzian 25%, <code>random_state=0</code>.</p><p><b>Odpowiedz:</b> R² na sprawdzianie z podatkiem i bez (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\ndf = df_mieszkania.copy()\n# TODO: dopisz kolumnę podatek_tys = 2% ceny\ndf[\"podatek_tys\"] = ___\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\ny = df[\"cena_tys\"]\n# TODO: w pętli po dwóch zestawach kolumn (z podatkiem / bez): podział 25% (random_state=0),\n#       regresja liniowa, wypisz R² na sprawdzianie\n",
  "solution": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\ndf = df_mieszkania.copy()\ndf[\"podatek_tys\"] = df[\"cena_tys\"] * 0.02\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\ny = df[\"cena_tys\"]\nfor nazwa, kolumny in [(\"z podatkiem\", [\"metraz\", \"odleglosc_km\", \"podatek_tys\"]), (\"bez podatku\", [\"metraz\", \"odleglosc_km\"])]:\n    X_train, X_test, y_train, y_test = train_test_split(df[kolumny], y, test_size=0.25, random_state=0)\n    model = LinearRegression().fit(X_train, y_train)\n    print(f\"R² {nazwa}: {model.score(X_test, y_test):.3f}\")\n",
  "wynik": "R² z podatkiem: 1.000\nR² bez podatku: 0.881\n",
  "kompendium": [
   "pojecie-wyciek-danych",
   "metoda-ml-r2"
  ],
  "wykres": false,
  "sytuacja": "<p>Kolega chwali się modelem wyceny mieszkań, który „trafia idealnie”. Do cech dorzucił kolumnę z podatkiem od zakupu (2% ceny). Ten podatek płaci się dopiero przy sprzedaży — gdy cena jest już znana.</p><p>Zbuduj model z podatkiem i bez niego (metraż i odległość zostają w obu). Jaki R² wychodzi na sprawdzianie? Czy model kolegi nada się do wyceny nowego mieszkania?</p>",
  "dane": "ramka <code>df_mieszkania</code> (dopisz kolumnę <code>podatek_tys</code> = 2% <code>cena_tys</code>), gotowa na stronie; sprawdzian 25%, <code>random_state=0</code>.",
  "odpowiedz": "R² na sprawdzianie z podatkiem i bez (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Z podatkiem R² wynosi 1.000, bo podatek to ukryta cena (wyciek danych); uczciwy model bez niego ma 0.881 — tylko ten da się użyć przed sprzedażą.",
  "stopnie": {
   "1": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n",
   "2": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\ndf = df_mieszkania.copy()\n# TODO: dopisz kolumnę podatek_tys = 2% ceny\ndf[\"podatek_tys\"] = ___\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\ny = df[\"cena_tys\"]\n# TODO: w pętli po dwóch zestawach kolumn (z podatkiem / bez): podział 25% (random_state=0),\n#       regresja liniowa, wypisz R² na sprawdzianie\n",
   "3": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\ndf = df_mieszkania.copy()\ndf[\"podatek_tys\"] = df[\"cena_tys\"] * ___\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\ny = df[\"cena_tys\"]\nfor nazwa, kolumny in [(\"z podatkiem\", [\"metraz\", \"odleglosc_km\", \"podatek_tys\"]), (\"bez podatku\", [\"metraz\", \"odleglosc_km\"])]:\n    X_train, X_test, y_train, y_test = train_test_split(df[___], y, test_size=0.25, random_state=0)\n    model = LinearRegression().___(X_train, y_train)\n    print(f\"R² {nazwa}: {model.score(___, y_test):.3f}\")\n",
   "4": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\ndf = df_mieszkania.copy()\n# 2% = razy 0.02\ndf[\"podatek_tys\"] = df[\"cena_tys\"] * ___\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\ny = df[\"cena_tys\"]\n# dwa przebiegi pętli: najpierw kolumny z podatkiem, potem bez\nfor nazwa, kolumny in [(\"z podatkiem\", [\"metraz\", \"odleglosc_km\", \"podatek_tys\"]), (\"bez podatku\", [\"metraz\", \"odleglosc_km\"])]:\n    X_train, X_test, y_train, y_test = train_test_split(df[kolumny], y, test_size=___, random_state=0)\n    model = LinearRegression().fit(X_train, ___)\n    # score na SPRAWDZIANIE (X_test, y_test), nie na danych do nauki\n    print(f\"R² {nazwa}: {model.___(X_test, y_test):.3f}\")\n"
  }
 }
]);
