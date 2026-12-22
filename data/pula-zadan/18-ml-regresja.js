// PULA ZADAŃ (tryb „Bez AI” generatora w Pracowni) — temat: ML: regresja i jej miary błędu.
// AUTOGENEROWANE ze specyfikacji; „Ma wyjść” = prawdziwy wydruk rozwiązania wzorcowego. Każde zadanie samodzielne.
window.PULA_ZADAN = (window.PULA_ZADAN || []).concat([
 {
  "type": "exercise",
  "id": "pz-ml-regresja-01",
  "temat": "ml-regresja",
  "title": "Ile kosztuje każdy metr kwadratowy?",
  "difficulty": "easy",
  "html": "<p>Klientka pyta w biurze nieruchomości: „o ile droższe jest mieszkanie za każdy dodatkowy metr?”. Masz 30 sprzedanych mieszkań z metrażem i ceną.</p><p>Dopasuj prostą „cena zależy od metrażu”. Ile tys. zł dokłada każdy metr i ile model wycenia mieszkania 40, 50 i 60 m²?</p><p><b>Dane:</b> ramka <code>df_mieszkania</code> (<code>metraz</code>, <code>cena_tys</code>), gotowa na stronie.</p><p><b>Odpowiedz:</b> nachylenie i wyraz wolny (2 miejsca) + wyceny trzech mieszkań (1 miejsce) + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\n# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.linear_model import LinearRegression\nX = df_mieszkania[[\"metraz\"]]\ny = df_mieszkania[\"cena_tys\"]\nmodel = LinearRegression()\n\n# TODO: naucz model\n___\n\n# TODO: wypisz nachylenie (coef_) i wyraz wolny (intercept_)\n# TODO: wyceń mieszkania 40, 50 i 60 m² (nowa ramka z kolumną metraz)\n",
  "solution": "import pandas as pd\n# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.linear_model import LinearRegression\nX = df_mieszkania[[\"metraz\"]]\ny = df_mieszkania[\"cena_tys\"]\nmodel = LinearRegression()\nmodel.fit(X, y)\nprint(f\"Nachylenie: {model.coef_[0]:.2f} tys. zł za 1 m²\")\nprint(f\"Wyraz wolny: {model.intercept_:.2f} tys. zł\")\nnowe = pd.DataFrame({\"metraz\": [40, 50, 60]})\nprint(model.predict(nowe).round(1))\n",
  "wynik": "Nachylenie: 8.66 tys. zł za 1 m²\nWyraz wolny: 21.46 tys. zł\n[368.  454.7 541.3]\n",
  "kompendium": [
   "metoda-ml-regresja-liniowa-baseline-api-1",
   "metoda-ml-podstawowe-pojecia-api-2"
  ],
  "wykres": false,
  "sytuacja": "<p>Klientka pyta w biurze nieruchomości: „o ile droższe jest mieszkanie za każdy dodatkowy metr?”. Masz 30 sprzedanych mieszkań z metrażem i ceną.</p><p>Dopasuj prostą „cena zależy od metrażu”. Ile tys. zł dokłada każdy metr i ile model wycenia mieszkania 40, 50 i 60 m²?</p>",
  "dane": "ramka <code>df_mieszkania</code> (<code>metraz</code>, <code>cena_tys</code>), gotowa na stronie.",
  "odpowiedz": "nachylenie i wyraz wolny (2 miejsca) + wyceny trzech mieszkań (1 miejsce) + jedno zdanie wniosku.",
  "wniosek": "Każdy metr dokłada średnio 8.66 tys. zł, więc 50 m² model wycenia na 454.7 tys. zł, a 60 m² na 541.3 tys. zł.",
  "stopnie": {
   "1": "import pandas as pd\n# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n",
   "2": "import pandas as pd\n# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.linear_model import LinearRegression\nX = df_mieszkania[[\"metraz\"]]\ny = df_mieszkania[\"cena_tys\"]\nmodel = LinearRegression()\n\n# TODO: naucz model\n___\n\n# TODO: wypisz nachylenie (coef_) i wyraz wolny (intercept_)\n# TODO: wyceń mieszkania 40, 50 i 60 m² (nowa ramka z kolumną metraz)\n",
   "3": "import pandas as pd\n# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.linear_model import LinearRegression\nX = df_mieszkania[[\"metraz\"]]\ny = df_mieszkania[\"cena_tys\"]\nmodel = LinearRegression()\nmodel.fit(X, ___)\nprint(f\"Nachylenie: {model.___[0]:.2f} tys. zł za 1 m²\")\nprint(f\"Wyraz wolny: {model.intercept_:.2f} tys. zł\")\nnowe = pd.DataFrame({\"metraz\": [40, 50, 60]})\nprint(model.___(nowe).round(1))\n",
   "4": "import pandas as pd\n# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.linear_model import LinearRegression\nX = df_mieszkania[[\"metraz\"]]\ny = df_mieszkania[\"cena_tys\"]\nmodel = LinearRegression()\n# fit = naucz się na X (cechy) i y (cel)\nmodel.___(X, y)\n# coef_ = nachylenie (lista — po jednym na cechę), intercept_ = wyraz wolny\nprint(f\"Nachylenie: {model.coef_[___]:.2f} tys. zł za 1 m²\")\nprint(f\"Wyraz wolny: {model.___:.2f} tys. zł\")\n# nowe dane muszą mieć tę samą kolumnę, co przy nauce\nnowe = pd.DataFrame({\"metraz\": [40, 50, 60]})\nprint(model.___(nowe).round(1))\n"
  },
  "kartkaDodatek": {
   "cel": "<p><b>Co liczymy?</b> Wycenę z prostej: <b>cena = nachylenie × metraż + wyraz wolny</b>. Model w kodzie nauczy się tych dwóch liczb sam — tu bierzesz je zaokrąglone i liczysz ręcznie.</p><p><b>Po co?</b> Żeby zobaczyć, że „model” regresji liniowej to tylko dwie liczby i mnożenie.</p>",
   "tabela": {
    "naglowki": [
     "Co",
     "Wartość"
    ],
    "wiersze": [
     [
      "nachylenie",
      "8.66 tys. zł za m²"
     ],
     [
      "wyraz wolny",
      "21.46 tys. zł"
     ]
    ],
    "podpis": "liczby, których model nauczy się z 30 mieszkań (zaokrąglone)"
   },
   "kroki": [
    {
     "tytul": "Krok 1. Mieszkanie 50 m²",
     "opis": "<ol><li>Mnożysz nachylenie przez metraż.</li><li>Dodajesz wyraz wolny.</li></ol>",
     "linie": [
      {
       "dz": "8.66 × 50",
       "odp": 433,
       "skad": "nachylenie razy metraż"
      },
      {
       "dz": "433 + 21.46",
       "odp": 454.46,
       "skad": "dodaj wyraz wolny"
      }
     ],
     "znaczy": "Ok. 454.5 tys. zł. W kodzie wyjdzie 454.7 — bo model używa nachylenia z większą liczbą cyfr po przecinku."
    },
    {
     "tytul": "Krok 2. Różnica 50 → 60 m²",
     "opis": "<ol><li>Liczysz cenę dla 60 m² tak samo jak w kroku 1.</li><li>Odejmujesz cenę 50 m².</li></ol>",
     "linie": [
      {
       "dz": "8.66 × 60 + 21.46",
       "odp": 541.06,
       "skad": "mieszkanie 60 m²"
      },
      {
       "dz": "541.06 − 454.46",
       "odp": 86.6,
       "skad": "o ile drożej"
      },
      {
       "dz": "86.6 : 10",
       "odp": 8.66,
       "skad": "na jeden metr (10 metrów różnicy)"
      }
     ],
     "znaczy": "Każde 10 m² więcej to +86.6 tys. zł — czyli dokładnie nachylenie razy 10."
    }
   ],
   "wniosek": "<p>Nachylenie mówi „ile za jeden metr”, wyraz wolny przesuwa całą prostą w górę. Wycena = jedno mnożenie i jedno dodawanie.</p>",
   "dalej": "<p><b>Co robi się zaraz potem:</b> sprawdzasz, jak bardzo model się myli (MAE, RMSE, R²) na mieszkaniach, których nie widział, i porównujesz z modelem „zawsze średnia”.</p>"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-regresja-02",
  "temat": "ml-regresja",
  "title": "Czy model jest lepszy od zgadywania średniej?",
  "difficulty": "easy",
  "html": "<p>Najprostsza „wycena” to podać każdemu klientowi średnią cenę z bazy — bez żadnego modelu. Twój model musi być od tego wyraźnie lepszy, inaczej szkoda zachodu.</p><p>O ile tysięcy złotych średnio myli się „zawsze średnia”, a o ile regresja na metrażu i odległości? Ile razy mniejszy jest błąd modelu?</p><p><b>Dane:</b> ramka <code>df_mieszkania</code> (<code>metraz</code>, <code>odleglosc_km</code>, cel <code>cena_tys</code>), gotowa na stronie; sprawdzian 30%, <code>random_state=0</code>.</p><p><b>Odpowiedz:</b> MAE obu modeli na sprawdzianie (1 miejsce) + jedno zdanie wniosku.</p>",
  "starter": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.dummy import DummyRegressor\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_absolute_error\nX = df_mieszkania[[\"metraz\", \"odleglosc_km\"]]\ny = df_mieszkania[\"cena_tys\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\n\n# pętla po dwóch modelach: „zawsze średnia” i regresja liniowa\nfor nazwa, model in [(\"zawsze średnia\", DummyRegressor(strategy=\"mean\")), (\"regresja\", LinearRegression())]:\n    # TODO: naucz, policz MAE na sprawdzianie, wypisz (1 miejsce)\n    ___\n",
  "solution": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.dummy import DummyRegressor\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_absolute_error\nX = df_mieszkania[[\"metraz\", \"odleglosc_km\"]]\ny = df_mieszkania[\"cena_tys\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nfor nazwa, model in [(\"zawsze średnia\", DummyRegressor(strategy=\"mean\")), (\"regresja\", LinearRegression())]:\n    model.fit(X_train, y_train)\n    mae = mean_absolute_error(y_test, model.predict(X_test))\n    print(f\"{nazwa}: MAE = {mae:.1f} tys. zł\")\n",
  "wynik": "zawsze średnia: MAE = 150.9 tys. zł\nregresja: MAE = 34.2 tys. zł\n",
  "kompendium": [
   "metoda-sklearn-narzedzia-leksykon-13",
   "metoda-ml-blad-metryki-regresji-2",
   "metoda-slownik-idiomy-regresja-3"
  ],
  "wykres": false,
  "sytuacja": "<p>Najprostsza „wycena” to podać każdemu klientowi średnią cenę z bazy — bez żadnego modelu. Twój model musi być od tego wyraźnie lepszy, inaczej szkoda zachodu.</p><p>O ile tysięcy złotych średnio myli się „zawsze średnia”, a o ile regresja na metrażu i odległości? Ile razy mniejszy jest błąd modelu?</p>",
  "dane": "ramka <code>df_mieszkania</code> (<code>metraz</code>, <code>odleglosc_km</code>, cel <code>cena_tys</code>), gotowa na stronie; sprawdzian 30%, <code>random_state=0</code>.",
  "odpowiedz": "MAE obu modeli na sprawdzianie (1 miejsce) + jedno zdanie wniosku.",
  "wniosek": "„Zawsze średnia” myli się średnio o 150.9 tys. zł, a regresja o 34.2 tys. zł — model jest ponad czterokrotnie dokładniejszy, więc ma sens.",
  "stopnie": {
   "1": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n",
   "2": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.dummy import DummyRegressor\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_absolute_error\nX = df_mieszkania[[\"metraz\", \"odleglosc_km\"]]\ny = df_mieszkania[\"cena_tys\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\n\n# pętla po dwóch modelach: „zawsze średnia” i regresja liniowa\nfor nazwa, model in [(\"zawsze średnia\", DummyRegressor(strategy=\"mean\")), (\"regresja\", LinearRegression())]:\n    # TODO: naucz, policz MAE na sprawdzianie, wypisz (1 miejsce)\n    ___\n",
   "3": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.dummy import DummyRegressor\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_absolute_error\nX = df_mieszkania[[\"metraz\", \"odleglosc_km\"]]\ny = df_mieszkania[\"cena_tys\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nfor nazwa, model in [(\"zawsze średnia\", DummyRegressor(strategy=___)), (\"regresja\", LinearRegression())]:\n    model.fit(X_train, ___)\n    mae = mean_absolute_error(y_test, model.___(X_test))\n    print(f\"{nazwa}: MAE = {mae:.1f} tys. zł\")\n",
   "4": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.dummy import DummyRegressor\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_absolute_error\nX = df_mieszkania[[\"metraz\", \"odleglosc_km\"]]\ny = df_mieszkania[\"cena_tys\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\n# DummyRegressor(strategy=\"mean\") = zawsze podaje średnią z nauki\nfor nazwa, model in [(\"zawsze średnia\", DummyRegressor(strategy=\"mean\")), (\"regresja\", ___())]:\n    model.___(X_train, y_train)\n    # MAE = średni błąd bez minusa; najpierw prawdziwe, potem przewidziane\n    mae = mean_absolute_error(___, model.predict(X_test))\n    print(f\"{nazwa}: MAE = {___:.1f} tys. zł\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-regresja-03",
  "temat": "ml-regresja",
  "title": "Trzy miary błędu prognozy zużycia prądu",
  "difficulty": "medium",
  "html": "<p>Spółdzielnia prognozuje miesięczne zużycie prądu w czterech blokach (kWh na mieszkanie). Zarząd chce trzech liczb: o ile średnio myli się prognoza, ile wynosi błąd „z karą” za większe pomyłki i jaką część różnic między blokami prognoza wyjaśnia.</p><p><b>Dane:</b> tablice <code>y_true</code> (prawdziwe zużycie) i <code>y_pred</code> (prognoza) w kodzie startowym.</p><p><b>Odpowiedz:</b> MAE, RMSE (2 miejsca) i R² + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\ny_true = np.array([120, 140, 160, 180])\ny_pred = np.array([130, 140, 150, 190])\n\nfrom sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score\n\n# TODO: MAE (prawdziwe, przewidziane)\nprint(\"MAE: \", ___)\n\n# TODO: RMSE = pierwiastek z MSE (2 miejsca)\n# TODO: R²\n",
  "solution": "import numpy as np\ny_true = np.array([120, 140, 160, 180])\ny_pred = np.array([130, 140, 150, 190])\n\nfrom sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score\nprint(\"MAE: \", mean_absolute_error(y_true, y_pred))\nprint(\"RMSE:\", round(np.sqrt(mean_squared_error(y_true, y_pred)), 2))\nprint(\"R²:  \", r2_score(y_true, y_pred))\n",
  "wynik": "MAE:  7.5\nRMSE: 8.66\nR²:   0.85\n",
  "kompendium": [
   "metoda-ml-blad-metryki-regresji-2",
   "metoda-ml-blad-metryki-regresji-4",
   "metoda-ml-r2"
  ],
  "wykres": false,
  "sytuacja": "<p>Spółdzielnia prognozuje miesięczne zużycie prądu w czterech blokach (kWh na mieszkanie). Zarząd chce trzech liczb: o ile średnio myli się prognoza, ile wynosi błąd „z karą” za większe pomyłki i jaką część różnic między blokami prognoza wyjaśnia.</p>",
  "dane": "tablice <code>y_true</code> (prawdziwe zużycie) i <code>y_pred</code> (prognoza) w kodzie startowym.",
  "odpowiedz": "MAE, RMSE (2 miejsca) i R² + jedno zdanie wniosku.",
  "wniosek": "Prognoza myli się średnio o 7.5 kWh (RMSE 8.66 — duże pomyłki nie odstają), a R² = 0.85 znaczy, że wyjaśnia zdecydowaną większość różnic między blokami.",
  "stopnie": {
   "1": "import numpy as np\ny_true = np.array([120, 140, 160, 180])\ny_pred = np.array([130, 140, 150, 190])\n\n",
   "2": "import numpy as np\ny_true = np.array([120, 140, 160, 180])\ny_pred = np.array([130, 140, 150, 190])\n\nfrom sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score\n\n# TODO: MAE (prawdziwe, przewidziane)\nprint(\"MAE: \", ___)\n\n# TODO: RMSE = pierwiastek z MSE (2 miejsca)\n# TODO: R²\n",
   "3": "import numpy as np\ny_true = np.array([120, 140, 160, 180])\ny_pred = np.array([130, 140, 150, 190])\n\nfrom sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score\nprint(\"MAE: \", mean_absolute_error(y_true, ___))\nprint(\"RMSE:\", round(np.___(mean_squared_error(y_true, y_pred)), 2))\nprint(\"R²:  \", ___(y_true, y_pred))\n",
   "4": "import numpy as np\ny_true = np.array([120, 140, 160, 180])\ny_pred = np.array([130, 140, 150, 190])\n\nfrom sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score\n# zawsze najpierw prawdziwe wartości, potem prognoza\nprint(\"MAE: \", mean_absolute_error(___, y_pred))\n# RMSE = np.sqrt(MSE) — pierwiastek wraca do kWh\nprint(\"RMSE:\", round(np.sqrt(___(y_true, y_pred)), 2))\nprint(\"R²:  \", r2_score(y_true, ___))\n"
  },
  "kartkaDodatek": {
   "cel": "<p><b>Co liczymy?</b> Trzy miary błędu: <b>MAE</b> (średnia pomyłka), <b>RMSE</b> (pomyłka, w której duże błędy ważą więcej) i <b>R²</b> (jaką część różnic wyjaśnia prognoza: 1 = wszystko, 0 = tyle co średnia).</p>",
   "tabela": {
    "naglowki": [
     "Blok",
     "Prawdziwe",
     "Prognoza"
    ],
    "wiersze": [
     [
      "1",
      "120",
      "130"
     ],
     [
      "2",
      "140",
      "140"
     ],
     [
      "3",
      "160",
      "150"
     ],
     [
      "4",
      "180",
      "190"
     ]
    ],
    "podpis": "kWh na mieszkanie"
   },
   "kroki": [
    {
     "tytul": "Krok 1. Błędy",
     "opis": "<ol><li>Prawdziwe minus prognoza, wiersz po wierszu.</li></ol>",
     "linie": [
      {
       "dz": "120 − 130",
       "odp": -10,
       "skad": "blok 1"
      },
      {
       "dz": "140 − 140",
       "odp": 0,
       "skad": "blok 2"
      },
      {
       "dz": "160 − 150",
       "odp": 10,
       "skad": "blok 3"
      },
      {
       "dz": "180 − 190",
       "odp": -10,
       "skad": "blok 4"
      }
     ],
     "znaczy": "Trzy razy pomyłka o 10, raz trafienie."
    },
    {
     "tytul": "Krok 2. MAE i RMSE",
     "opis": "<ol><li>MAE: błędy bez minusa, suma, dzielisz przez 4.</li><li>RMSE: każdy błąd razy on sam, suma, dzielisz przez 4, pierwiastek.</li></ol>",
     "linie": [
      {
       "dz": "(10 + 0 + 10 + 10) : 4",
       "odp": 7.5,
       "skad": "MAE"
      },
      {
       "dz": "100 + 0 + 100 + 100",
       "odp": 300,
       "skad": "suma kwadratów błędów"
      },
      {
       "dz": "300 : 4",
       "odp": 75,
       "skad": "MSE"
      },
      {
       "dz": "√75",
       "odp": 8.66,
       "skad": "RMSE (wystarczą 2 miejsca)"
      }
     ],
     "znaczy": "RMSE jest tylko trochę większe od MAE — błędy są równe, bez jednej dużej wpadki."
    },
    {
     "tytul": "Krok 3. R²",
     "opis": "<ol><li>Średnia prawdziwych wartości: (120 + 140 + 160 + 180) : 4 = 150.</li><li>Rozrzut wokół średniej: każda różnica od 150 razy ona sama, suma.</li><li>R² = 1 − (suma kwadratów błędów : rozrzut).</li></ol>",
     "linie": [
      {
       "dz": "30 × 30 + 10 × 10 + 10 × 10 + 30 × 30",
       "odp": 2000,
       "skad": "różnice od 150: −30, −10, 10, 30"
      },
      {
       "dz": "1 − 300 : 2000",
       "odp": 0.85,
       "skad": "suma kwadratów błędów z kroku 2"
      }
     ],
     "znaczy": "Gdyby prognoza zawsze mówiła 150, „błąd” wynosiłby 2000. Prognoza ma tylko 300 — wyjaśnia 85% różnic."
    }
   ],
   "wniosek": "<p>MAE 7.5 kWh to błąd „na co dzień”, RMSE 8.66 potwierdza, że nie ma dużych wpadek, a R² 0.85 mówi, że prognoza jest dużo lepsza od zgadywania średniej.</p>",
   "dalej": "<p><b>Co robi się zaraz potem:</b> te same miary liczysz na sprawdzianie i porównujesz modele (np. z <code>DummyRegressor</code>); przy R² pamiętaj, że rośnie z każdą cechą — wtedy patrzy się na skorygowany R².</p>"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-regresja-04",
  "temat": "ml-regresja",
  "title": "Metraż czy odległość — co naprawdę ustala cenę?",
  "difficulty": "medium",
  "html": "<p>Model wyceny oparty na samym metrażu słabo radzi sobie z nowymi mieszkaniami. Dorzucasz liczbę pokoi i odległość od rynku.</p><p>Jak zmienia się R² na sprawdzianie? I co mówią współczynniki pełnego modelu: ile kosztuje metr, ile pokój, ile każdy kilometr od rynku?</p><p><b>Dane:</b> ramka <code>df_mieszkania</code> (<code>metraz</code>, <code>pokoje</code>, <code>odleglosc_km</code>, cel <code>cena_tys</code>), gotowa na stronie; sprawdzian 30%, <code>random_state=0</code>.</p><p><b>Odpowiedz:</b> R² obu modeli (3 miejsca) i współczynniki pełnego modelu (1 miejsce) + jedno zdanie wniosku.</p>",
  "starter": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\ny = df_mieszkania[\"cena_tys\"]\ncechy = [\"metraz\", \"pokoje\", \"odleglosc_km\"]\nX_train, X_test, y_train, y_test = train_test_split(df_mieszkania[cechy], y, test_size=0.3, random_state=0)\n\n# TODO: model tylko na metrażu — R² na sprawdzianie\nsam = ___\n\n# TODO: model na trzech cechach — R² na sprawdzianie\n# TODO: wypisz współczynnik każdej cechy (zip nazw i coef_)\n",
  "solution": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\ny = df_mieszkania[\"cena_tys\"]\ncechy = [\"metraz\", \"pokoje\", \"odleglosc_km\"]\nX_train, X_test, y_train, y_test = train_test_split(df_mieszkania[cechy], y, test_size=0.3, random_state=0)\nsam = LinearRegression().fit(X_train[[\"metraz\"]], y_train)\nprint(f\"R² sam metraż: {sam.score(X_test[['metraz']], y_test):.3f}\")\npelny = LinearRegression().fit(X_train, y_train)\nprint(f\"R² trzy cechy: {pelny.score(X_test, y_test):.3f}\")\nfor nazwa, wsp in zip(cechy, pelny.coef_):\n    print(f\"{nazwa}: {wsp:.1f}\")\n",
  "wynik": "R² sam metraż: 0.323\nR² trzy cechy: 0.875\nmetraz: 9.3\npokoje: -0.6\nodleglosc_km: -30.7\n",
  "kompendium": [
   "metoda-ml-regresja-liniowa-baseline-api-1",
   "metoda-ml-r2"
  ],
  "wykres": false,
  "sytuacja": "<p>Model wyceny oparty na samym metrażu słabo radzi sobie z nowymi mieszkaniami. Dorzucasz liczbę pokoi i odległość od rynku.</p><p>Jak zmienia się R² na sprawdzianie? I co mówią współczynniki pełnego modelu: ile kosztuje metr, ile pokój, ile każdy kilometr od rynku?</p>",
  "dane": "ramka <code>df_mieszkania</code> (<code>metraz</code>, <code>pokoje</code>, <code>odleglosc_km</code>, cel <code>cena_tys</code>), gotowa na stronie; sprawdzian 30%, <code>random_state=0</code>.",
  "odpowiedz": "R² obu modeli (3 miejsca) i współczynniki pełnego modelu (1 miejsce) + jedno zdanie wniosku.",
  "wniosek": "Dodanie cech podnosi R² z 0.323 do 0.875; metr dokłada 9.3 tys. zł, każdy kilometr od rynku zmienia cenę o -30.7 tys. zł, a pokój przy tym samym metrażu prawie nic nie zmienia (-0.6).",
  "stopnie": {
   "1": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n",
   "2": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\ny = df_mieszkania[\"cena_tys\"]\ncechy = [\"metraz\", \"pokoje\", \"odleglosc_km\"]\nX_train, X_test, y_train, y_test = train_test_split(df_mieszkania[cechy], y, test_size=0.3, random_state=0)\n\n# TODO: model tylko na metrażu — R² na sprawdzianie\nsam = ___\n\n# TODO: model na trzech cechach — R² na sprawdzianie\n# TODO: wypisz współczynnik każdej cechy (zip nazw i coef_)\n",
   "3": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\ny = df_mieszkania[\"cena_tys\"]\ncechy = [\"metraz\", \"pokoje\", \"odleglosc_km\"]\nX_train, X_test, y_train, y_test = train_test_split(df_mieszkania[cechy], y, test_size=0.3, random_state=0)\nsam = LinearRegression().fit(X_train[[___]], y_train)\nprint(f\"R² sam metraż: {sam.score(X_test[['metraz']], y_test):.3f}\")\npelny = LinearRegression().fit(___, y_train)\nprint(f\"R² trzy cechy: {pelny.score(X_test, y_test):.3f}\")\nfor nazwa, wsp in zip(cechy, pelny.___):\n    print(f\"{nazwa}: {wsp:.1f}\")\n",
   "4": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\ny = df_mieszkania[\"cena_tys\"]\ncechy = [\"metraz\", \"pokoje\", \"odleglosc_km\"]\nX_train, X_test, y_train, y_test = train_test_split(df_mieszkania[cechy], y, test_size=0.3, random_state=0)\n# [[\"metraz\"]] = ramka z jedną kolumną (model chce ramki, nie pojedynczej kolumny)\nsam = LinearRegression().fit(X_train[[\"metraz\"]], ___)\nprint(f\"R² sam metraż: {sam.___(X_test[['metraz']], y_test):.3f}\")\npelny = LinearRegression().fit(X_train, y_train)\nprint(f\"R² trzy cechy: {pelny.score(___, y_test):.3f}\")\n# zip łączy w pary: nazwa cechy ↔ jej współczynnik\nfor nazwa, wsp in ___(cechy, pelny.coef_):\n    print(f\"{nazwa}: {wsp:.1f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-regresja-05",
  "temat": "ml-regresja",
  "title": "Ridge: hamulec dla zbyt pewnych współczynników",
  "difficulty": "medium",
  "html": "<p>Metraż i liczba pokoi mówią prawie to samo (większe mieszkanie = więcej pokoi), więc zwykła regresja potrafi dać im dziwne współczynniki — jednemu duży plus, drugiemu minus. Regresja z karą (Ridge) ściąga współczynniki w stronę zera; siłę kary ustawia <code>alpha</code>.</p><p>Co dzieje się ze współczynnikami metrażu, pokoi i odległości przy słabej, średniej i mocnej karze?</p><p><b>Dane:</b> ramka <code>df_mieszkania</code> (<code>metraz</code>, <code>pokoje</code>, <code>odleglosc_km</code>, cel <code>cena_tys</code>), gotowa na stronie; cechy wyskalowane, żeby kara działała na nie równo; kary <code>alpha</code> = 0.1, 10 i 100.</p><p><b>Odpowiedz:</b> współczynniki (1 miejsce) dla trzech wartości kary + jedno zdanie wniosku.</p>",
  "starter": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Ridge\nX = StandardScaler().fit_transform(df_mieszkania[[\"metraz\", \"pokoje\", \"odleglosc_km\"]])\ny = df_mieszkania[\"cena_tys\"]\n\n# TODO: dla kary 0.1, 10 i 100 naucz Ridge i wypisz współczynniki (1 miejsce)\nfor alpha in [0.1, 10, 100]:\n    ___\n",
  "solution": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Ridge\nX = StandardScaler().fit_transform(df_mieszkania[[\"metraz\", \"pokoje\", \"odleglosc_km\"]])\ny = df_mieszkania[\"cena_tys\"]\nfor alpha in [0.1, 10, 100]:\n    model = Ridge(alpha=alpha).fit(X, y)\n    print(f\"alpha={alpha}:\", model.coef_.round(1))\n",
  "wynik": "alpha=0.1: [213.2 -18.2 -83.7]\nalpha=10: [114.8  48.1 -64.6]\nalpha=100: [ 38.   28.  -16.6]\n",
  "kompendium": [
   "metoda-ml-regularyzacja-1"
  ],
  "wykres": false,
  "sytuacja": "<p>Metraż i liczba pokoi mówią prawie to samo (większe mieszkanie = więcej pokoi), więc zwykła regresja potrafi dać im dziwne współczynniki — jednemu duży plus, drugiemu minus. Regresja z karą (Ridge) ściąga współczynniki w stronę zera; siłę kary ustawia <code>alpha</code>.</p><p>Co dzieje się ze współczynnikami metrażu, pokoi i odległości przy słabej, średniej i mocnej karze?</p>",
  "dane": "ramka <code>df_mieszkania</code> (<code>metraz</code>, <code>pokoje</code>, <code>odleglosc_km</code>, cel <code>cena_tys</code>), gotowa na stronie; cechy wyskalowane, żeby kara działała na nie równo; kary <code>alpha</code> = 0.1, 10 i 100.",
  "odpowiedz": "współczynniki (1 miejsce) dla trzech wartości kary + jedno zdanie wniosku.",
  "wniosek": "Przy słabej karze metraż ma 213.2, a pokoje nawet minus (-18.2); przy mocniejszej współczynniki maleją i stają się rozsądniejsze (alpha=100: 38 dla metrażu, 28 dla pokoi, -16.6 dla odległości) — model mniej „wierzy” jednej cesze.",
  "stopnie": {
   "1": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n",
   "2": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Ridge\nX = StandardScaler().fit_transform(df_mieszkania[[\"metraz\", \"pokoje\", \"odleglosc_km\"]])\ny = df_mieszkania[\"cena_tys\"]\n\n# TODO: dla kary 0.1, 10 i 100 naucz Ridge i wypisz współczynniki (1 miejsce)\nfor alpha in [0.1, 10, 100]:\n    ___\n",
   "3": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Ridge\nX = StandardScaler().fit_transform(df_mieszkania[[\"metraz\", \"pokoje\", \"odleglosc_km\"]])\ny = df_mieszkania[\"cena_tys\"]\nfor alpha in [0.1, 10, ___]:\n    model = Ridge(alpha=___).fit(X, y)\n    print(f\"alpha={alpha}:\", model.___.round(1))\n",
   "4": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Ridge\nX = StandardScaler().fit_transform(df_mieszkania[[\"metraz\", \"pokoje\", \"odleglosc_km\"]])\ny = df_mieszkania[\"cena_tys\"]\nfor alpha in [0.1, 10, 100]:\n    # alpha = siła kary (im większa, tym mocniej współczynniki ściągane do zera)\n    model = ___(alpha=alpha).fit(X, y)\n    # coef_ = współczynniki; .round(1) = 1 miejsce po przecinku\n    print(f\"alpha={alpha}:\", model.coef_.___(1))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-regresja-06",
  "temat": "ml-regresja",
  "title": "Lasso: które cechy można wyrzucić?",
  "difficulty": "hard",
  "html": "<p>Właściciel lodziarni zbierał przez dwa miesiące różne dane o każdym dniu. Naprawdę liczą się tylko temperatura i weekend; trzy pozostałe kolumny to przypadkowe liczby, ale on o tym nie wie.</p><p>Porównaj zwykłą regresję z regresją Lasso (kara, która potrafi wyzerować współczynnik). Które cechy Lasso uznało za zbędne?</p><p><b>Dane:</b> ramka <code>dane</code> (<code>temperatura</code>, <code>weekend</code>, <code>szum_1</code>…<code>szum_3</code>) i seria <code>sprzedaz</code> w kodzie startowym; cechy wyskalowane, kara <code>alpha=10</code>.</p><p><b>Odpowiedz:</b> współczynniki obu modeli (1 miejsce) i liczba wyzerowanych cech + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(0)\nn = 60\ndane = pd.DataFrame({\n    \"temperatura\": rng.uniform(10, 30, n),\n    \"weekend\": rng.integers(0, 2, n),\n    \"szum_1\": rng.normal(0, 1, n),\n    \"szum_2\": rng.normal(0, 1, n),\n    \"szum_3\": rng.normal(0, 1, n),\n})\nsprzedaz = 20 * dane[\"temperatura\"] + 150 * dane[\"weekend\"] + rng.normal(0, 40, n)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Lasso, LinearRegression\nX = StandardScaler().fit_transform(dane)\n\n# TODO: zwykła regresja i Lasso(alpha=10) na tych samych danych\nzwykla = ___\n\n# TODO: wypisz nazwy cech, współczynniki obu modeli i liczbę zer w Lasso\n",
  "solution": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(0)\nn = 60\ndane = pd.DataFrame({\n    \"temperatura\": rng.uniform(10, 30, n),\n    \"weekend\": rng.integers(0, 2, n),\n    \"szum_1\": rng.normal(0, 1, n),\n    \"szum_2\": rng.normal(0, 1, n),\n    \"szum_3\": rng.normal(0, 1, n),\n})\nsprzedaz = 20 * dane[\"temperatura\"] + 150 * dane[\"weekend\"] + rng.normal(0, 40, n)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Lasso, LinearRegression\nX = StandardScaler().fit_transform(dane)\nzwykla = LinearRegression().fit(X, sprzedaz)\nlasso = Lasso(alpha=10).fit(X, sprzedaz)\nprint(\"Cechy:   \", list(dane.columns))\nprint(\"Zwykła:  \", zwykla.coef_.round(1))\nprint(\"Lasso:   \", lasso.coef_.round(1))\nprint(\"Lasso wyzerowało:\", int((lasso.coef_ == 0).sum()), \"cechy\")\n",
  "wynik": "Cechy:    ['temperatura', 'weekend', 'szum_1', 'szum_2', 'szum_3']\nZwykła:   [110.6  75.2   4.7  -0.9  12.9]\nLasso:    [95.2 62.6  0.   0.   0. ]\nLasso wyzerowało: 3 cechy\n",
  "kompendium": [
   "metoda-ml-regularyzacja-2"
  ],
  "wykres": false,
  "sytuacja": "<p>Właściciel lodziarni zbierał przez dwa miesiące różne dane o każdym dniu. Naprawdę liczą się tylko temperatura i weekend; trzy pozostałe kolumny to przypadkowe liczby, ale on o tym nie wie.</p><p>Porównaj zwykłą regresję z regresją Lasso (kara, która potrafi wyzerować współczynnik). Które cechy Lasso uznało za zbędne?</p>",
  "dane": "ramka <code>dane</code> (<code>temperatura</code>, <code>weekend</code>, <code>szum_1</code>…<code>szum_3</code>) i seria <code>sprzedaz</code> w kodzie startowym; cechy wyskalowane, kara <code>alpha=10</code>.",
  "odpowiedz": "współczynniki obu modeli (1 miejsce) i liczba wyzerowanych cech + jedno zdanie wniosku.",
  "wniosek": "Zwykła regresja daje szumom małe, ale niezerowe wagi (np. 12.9), a Lasso wyzerowało 3 cechy — dokładnie te przypadkowe — i zostawiło temperaturę i weekend.",
  "stopnie": {
   "1": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(0)\nn = 60\ndane = pd.DataFrame({\n    \"temperatura\": rng.uniform(10, 30, n),\n    \"weekend\": rng.integers(0, 2, n),\n    \"szum_1\": rng.normal(0, 1, n),\n    \"szum_2\": rng.normal(0, 1, n),\n    \"szum_3\": rng.normal(0, 1, n),\n})\nsprzedaz = 20 * dane[\"temperatura\"] + 150 * dane[\"weekend\"] + rng.normal(0, 40, n)\n\n",
   "2": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(0)\nn = 60\ndane = pd.DataFrame({\n    \"temperatura\": rng.uniform(10, 30, n),\n    \"weekend\": rng.integers(0, 2, n),\n    \"szum_1\": rng.normal(0, 1, n),\n    \"szum_2\": rng.normal(0, 1, n),\n    \"szum_3\": rng.normal(0, 1, n),\n})\nsprzedaz = 20 * dane[\"temperatura\"] + 150 * dane[\"weekend\"] + rng.normal(0, 40, n)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Lasso, LinearRegression\nX = StandardScaler().fit_transform(dane)\n\n# TODO: zwykła regresja i Lasso(alpha=10) na tych samych danych\nzwykla = ___\n\n# TODO: wypisz nazwy cech, współczynniki obu modeli i liczbę zer w Lasso\n",
   "3": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(0)\nn = 60\ndane = pd.DataFrame({\n    \"temperatura\": rng.uniform(10, 30, n),\n    \"weekend\": rng.integers(0, 2, n),\n    \"szum_1\": rng.normal(0, 1, n),\n    \"szum_2\": rng.normal(0, 1, n),\n    \"szum_3\": rng.normal(0, 1, n),\n})\nsprzedaz = 20 * dane[\"temperatura\"] + 150 * dane[\"weekend\"] + rng.normal(0, 40, n)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Lasso, LinearRegression\nX = StandardScaler().fit_transform(dane)\nzwykla = LinearRegression().fit(X, sprzedaz)\nlasso = ___(alpha=10).fit(X, sprzedaz)\nprint(\"Cechy:   \", list(dane.___))\nprint(\"Zwykła:  \", zwykla.coef_.round(1))\nprint(\"Lasso:   \", lasso.___.round(1))\nprint(\"Lasso wyzerowało:\", int((lasso.coef_ == ___).sum()), \"cechy\")\n",
   "4": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(0)\nn = 60\ndane = pd.DataFrame({\n    \"temperatura\": rng.uniform(10, 30, n),\n    \"weekend\": rng.integers(0, 2, n),\n    \"szum_1\": rng.normal(0, 1, n),\n    \"szum_2\": rng.normal(0, 1, n),\n    \"szum_3\": rng.normal(0, 1, n),\n})\nsprzedaz = 20 * dane[\"temperatura\"] + 150 * dane[\"weekend\"] + rng.normal(0, 40, n)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Lasso, LinearRegression\nX = StandardScaler().fit_transform(dane)\nzwykla = LinearRegression().fit(X, ___)\n# alpha = siła kary; Lasso potrafi dać współczynnik dokładnie 0\nlasso = Lasso(alpha=___).fit(X, sprzedaz)\nprint(\"Cechy:   \", list(dane.columns))\nprint(\"Zwykła:  \", zwykla.___.round(1))\nprint(\"Lasso:   \", lasso.coef_.round(1))\n# (coef_ == 0) daje True/False, a .sum() liczy True\nprint(\"Lasso wyzerowało:\", int((lasso.coef_ == 0).___()), \"cechy\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-regresja-07",
  "temat": "ml-regresja",
  "title": "Krzywa za prosta, w sam raz i za giętka",
  "difficulty": "hard",
  "html": "<p>Wydajność pracownika rośnie z godzinami szkolenia, ale coraz wolniej — punkty układają się w łagodny łuk. Próbujesz trzech krzywych: prostej, paraboli i bardzo giętkiej krzywej 9. stopnia.</p><p>Która krzywa najlepiej przewiduje osoby spoza nauki? Która „wkuła na pamięć” dane do nauki?</p><p><b>Dane:</b> tablice <code>X</code> (godziny, 24 osoby) i <code>y</code> (wydajność) w kodzie startowym; sprawdzian 33%, <code>random_state=0</code>; w potoku najpierw <code>StandardScaler</code> (bez niego x⁹ sięga miliarda i wynik stopnia 9 zależy od wersji biblioteki).</p><p><b>Odpowiedz:</b> RMSE na nauce i na sprawdzianie dla stopni 1, 2 i 9 (2 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nrng = np.random.default_rng(1)\nx = np.sort(rng.uniform(0, 10, 24))\ny = 3 + 2 * x - 0.15 * x ** 2 + rng.normal(0, 1, 24)\nX = x.reshape(-1, 1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler, PolynomialFeatures\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.33, random_state=0)\n\n# TODO: dla stopni 1, 2 i 9: potok, naucz\n#       (skalowanie + cechy wielomianowe + regresja), policz RMSE na nauce i na sprawdzianie, wypisz (2 miejsca)\nfor stopien in [1, 2, 9]:\n    model = ___\n",
  "solution": "import numpy as np\nrng = np.random.default_rng(1)\nx = np.sort(rng.uniform(0, 10, 24))\ny = 3 + 2 * x - 0.15 * x ** 2 + rng.normal(0, 1, 24)\nX = x.reshape(-1, 1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler, PolynomialFeatures\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.33, random_state=0)\nfor stopien in [1, 2, 9]:\n    model = make_pipeline(StandardScaler(), PolynomialFeatures(degree=stopien), LinearRegression())\n    model.fit(X_train, y_train)\n    rmse_tr = np.sqrt(mean_squared_error(y_train, model.predict(X_train)))\n    rmse_te = np.sqrt(mean_squared_error(y_test, model.predict(X_test)))\n    print(f\"stopień {stopien}: RMSE nauka {rmse_tr:.2f}, sprawdzian {rmse_te:.2f}\")\n",
  "wynik": "stopień 1: RMSE nauka 1.75, sprawdzian 1.89\nstopień 2: RMSE nauka 1.02, sprawdzian 0.94\nstopień 9: RMSE nauka 0.79, sprawdzian 3.67\n",
  "kompendium": [
   "metoda-ml-polynomial-features",
   "metoda-ml-generalizacja-cv-leakage-4",
   "pojecie-overfitting"
  ],
  "wykres": false,
  "sytuacja": "<p>Wydajność pracownika rośnie z godzinami szkolenia, ale coraz wolniej — punkty układają się w łagodny łuk. Próbujesz trzech krzywych: prostej, paraboli i bardzo giętkiej krzywej 9. stopnia.</p><p>Która krzywa najlepiej przewiduje osoby spoza nauki? Która „wkuła na pamięć” dane do nauki?</p>",
  "dane": "tablice <code>X</code> (godziny, 24 osoby) i <code>y</code> (wydajność) w kodzie startowym; sprawdzian 33%, <code>random_state=0</code>; w potoku najpierw <code>StandardScaler</code> (bez niego x⁹ sięga miliarda i wynik stopnia 9 zależy od wersji biblioteki).",
  "odpowiedz": "RMSE na nauce i na sprawdzianie dla stopni 1, 2 i 9 (2 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Prosta jest za sztywna (1.75 / 1.89), parabola trafia najlepiej na sprawdzianie (0.94), a stopień 9 ma najmniejszy błąd na nauce (0.79), ale na sprawdzianie aż 3.67 — to przeuczenie.",
  "stopnie": {
   "1": "import numpy as np\nrng = np.random.default_rng(1)\nx = np.sort(rng.uniform(0, 10, 24))\ny = 3 + 2 * x - 0.15 * x ** 2 + rng.normal(0, 1, 24)\nX = x.reshape(-1, 1)\n\n",
   "2": "import numpy as np\nrng = np.random.default_rng(1)\nx = np.sort(rng.uniform(0, 10, 24))\ny = 3 + 2 * x - 0.15 * x ** 2 + rng.normal(0, 1, 24)\nX = x.reshape(-1, 1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler, PolynomialFeatures\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.33, random_state=0)\n\n# TODO: dla stopni 1, 2 i 9: potok, naucz\n#       (skalowanie + cechy wielomianowe + regresja), policz RMSE na nauce i na sprawdzianie, wypisz (2 miejsca)\nfor stopien in [1, 2, 9]:\n    model = ___\n",
   "3": "import numpy as np\nrng = np.random.default_rng(1)\nx = np.sort(rng.uniform(0, 10, 24))\ny = 3 + 2 * x - 0.15 * x ** 2 + rng.normal(0, 1, 24)\nX = x.reshape(-1, 1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler, PolynomialFeatures\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.33, random_state=0)\nfor stopien in [1, 2, 9]:\n    model = make_pipeline(StandardScaler(), PolynomialFeatures(degree=___), LinearRegression())\n    model.fit(X_train, y_train)\n    rmse_tr = np.sqrt(mean_squared_error(y_train, model.predict(___)))\n    rmse_te = np.sqrt(mean_squared_error(___, model.predict(X_test)))\n    print(f\"stopień {stopien}: RMSE nauka {rmse_tr:.2f}, sprawdzian {rmse_te:.2f}\")\n",
   "4": "import numpy as np\nrng = np.random.default_rng(1)\nx = np.sort(rng.uniform(0, 10, 24))\ny = 3 + 2 * x - 0.15 * x ** 2 + rng.normal(0, 1, 24)\nX = x.reshape(-1, 1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler, PolynomialFeatures\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.33, random_state=0)\nfor stopien in [1, 2, 9]:\n    # PolynomialFeatures dopisuje x², x³…; potem zwykła regresja na tych kolumnach\n    # StandardScaler najpierw: bez niego x⁹ sięga miliarda i wynik zależy od wersji biblioteki\n    model = make_pipeline(StandardScaler(), ___(degree=stopien), LinearRegression())\n    model.fit(X_train, y_train)\n    # błąd na danych, które model widział\n    rmse_tr = np.sqrt(mean_squared_error(y_train, model.predict(X_train)))\n    # błąd na danych, których NIE widział\n    rmse_te = np.___(mean_squared_error(y_test, model.predict(___)))\n    print(f\"stopień {stopien}: RMSE nauka {rmse_tr:.2f}, sprawdzian {rmse_te:.2f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-regresja-08",
  "temat": "ml-regresja",
  "title": "Lody w upał: prosta czy las drzew?",
  "difficulty": "hard",
  "html": "<p>Budka z lodami sprzedaje mniej więcej tyle samo porcji w chłodne dni, a dopiero powyżej ok. 18°C sprzedaż zaczyna szybko rosnąć. Prosta linia tego „kolanka” nie wygnie.</p><p>Porównaj regresję liniową z lasem losowym: o ile porcji średnio myli się każdy model i ile porcji przewiduje na zimny dzień (8°C)?</p><p><b>Dane:</b> ramka <code>dni</code> (<code>temperatura</code>, <code>lody</code> — porcje, 80 dni) w kodzie startowym; sprawdzian 25%, <code>random_state=0</code>; las: 50 drzew, <code>min_samples_leaf=3</code>.</p><p><b>Odpowiedz:</b> MAE obu modeli (1 miejsce) i prognoza obu na 8°C + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(2)\ntemp = rng.uniform(5, 35, 80)\nlody = np.where(temp < 18, 20, 20 + 15 * (temp - 18)) + rng.normal(0, 15, 80)\ndni = pd.DataFrame({\"temperatura\": temp, \"lody\": lody})\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.ensemble import RandomForestRegressor\nfrom sklearn.metrics import mean_absolute_error\nX_train, X_test, y_train, y_test = train_test_split(dni[[\"temperatura\"]], dni[\"lody\"], test_size=0.25, random_state=0)\n\n# TODO: naucz regresję liniową i las (50 drzew, min_samples_leaf=3, random_state=0)\nprosta = ___\n\n# TODO: MAE obu modeli na sprawdzianie\n# TODO: prognoza obu na dzień 8°C (ramka z kolumną temperatura)\n",
  "solution": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(2)\ntemp = rng.uniform(5, 35, 80)\nlody = np.where(temp < 18, 20, 20 + 15 * (temp - 18)) + rng.normal(0, 15, 80)\ndni = pd.DataFrame({\"temperatura\": temp, \"lody\": lody})\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.ensemble import RandomForestRegressor\nfrom sklearn.metrics import mean_absolute_error\nX_train, X_test, y_train, y_test = train_test_split(dni[[\"temperatura\"]], dni[\"lody\"], test_size=0.25, random_state=0)\nprosta = LinearRegression().fit(X_train, y_train)\nlas = RandomForestRegressor(n_estimators=50, min_samples_leaf=3, random_state=0).fit(X_train, y_train)\nprint(f\"Prosta: MAE = {mean_absolute_error(y_test, prosta.predict(X_test)):.1f} porcji\")\nprint(f\"Las:    MAE = {mean_absolute_error(y_test, las.predict(X_test)):.1f} porcji\")\nzimny_dzien = pd.DataFrame({\"temperatura\": [8]})\nprint(f\"Przy 8°C — prosta: {prosta.predict(zimny_dzien)[0]:.1f}, las: {las.predict(zimny_dzien)[0]:.1f}\")\n",
  "wynik": "Prosta: MAE = 25.9 porcji\nLas:    MAE = 14.3 porcji\nPrzy 8°C — prosta: -32.3, las: 23.3\n",
  "kompendium": [
   "metoda-sklearn-narzedzia-leksykon-5",
   "metoda-ml-blad-metryki-regresji-2"
  ],
  "wykres": false,
  "sytuacja": "<p>Budka z lodami sprzedaje mniej więcej tyle samo porcji w chłodne dni, a dopiero powyżej ok. 18°C sprzedaż zaczyna szybko rosnąć. Prosta linia tego „kolanka” nie wygnie.</p><p>Porównaj regresję liniową z lasem losowym: o ile porcji średnio myli się każdy model i ile porcji przewiduje na zimny dzień (8°C)?</p>",
  "dane": "ramka <code>dni</code> (<code>temperatura</code>, <code>lody</code> — porcje, 80 dni) w kodzie startowym; sprawdzian 25%, <code>random_state=0</code>; las: 50 drzew, <code>min_samples_leaf=3</code>.",
  "odpowiedz": "MAE obu modeli (1 miejsce) i prognoza obu na 8°C + jedno zdanie wniosku.",
  "wniosek": "Las myli się średnio o 14.3 porcji, prosta o 25.9; przy 8°C prosta przewiduje bez sensu -32.3 porcji, a las rozsądne 23.3 — dla danych z „kolankiem” las jest lepszy.",
  "stopnie": {
   "1": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(2)\ntemp = rng.uniform(5, 35, 80)\nlody = np.where(temp < 18, 20, 20 + 15 * (temp - 18)) + rng.normal(0, 15, 80)\ndni = pd.DataFrame({\"temperatura\": temp, \"lody\": lody})\n\n",
   "2": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(2)\ntemp = rng.uniform(5, 35, 80)\nlody = np.where(temp < 18, 20, 20 + 15 * (temp - 18)) + rng.normal(0, 15, 80)\ndni = pd.DataFrame({\"temperatura\": temp, \"lody\": lody})\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.ensemble import RandomForestRegressor\nfrom sklearn.metrics import mean_absolute_error\nX_train, X_test, y_train, y_test = train_test_split(dni[[\"temperatura\"]], dni[\"lody\"], test_size=0.25, random_state=0)\n\n# TODO: naucz regresję liniową i las (50 drzew, min_samples_leaf=3, random_state=0)\nprosta = ___\n\n# TODO: MAE obu modeli na sprawdzianie\n# TODO: prognoza obu na dzień 8°C (ramka z kolumną temperatura)\n",
   "3": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(2)\ntemp = rng.uniform(5, 35, 80)\nlody = np.where(temp < 18, 20, 20 + 15 * (temp - 18)) + rng.normal(0, 15, 80)\ndni = pd.DataFrame({\"temperatura\": temp, \"lody\": lody})\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.ensemble import RandomForestRegressor\nfrom sklearn.metrics import mean_absolute_error\nX_train, X_test, y_train, y_test = train_test_split(dni[[\"temperatura\"]], dni[\"lody\"], test_size=0.25, random_state=0)\nprosta = LinearRegression().fit(X_train, y_train)\nlas = RandomForestRegressor(n_estimators=___, min_samples_leaf=3, random_state=0).fit(X_train, y_train)\nprint(f\"Prosta: MAE = {mean_absolute_error(y_test, prosta.predict(X_test)):.1f} porcji\")\nprint(f\"Las:    MAE = {mean_absolute_error(y_test, las.___(X_test)):.1f} porcji\")\nzimny_dzien = pd.DataFrame({\"temperatura\": [___]})\nprint(f\"Przy 8°C — prosta: {prosta.predict(zimny_dzien)[0]:.1f}, las: {las.predict(___)[0]:.1f}\")\n",
   "4": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(2)\ntemp = rng.uniform(5, 35, 80)\nlody = np.where(temp < 18, 20, 20 + 15 * (temp - 18)) + rng.normal(0, 15, 80)\ndni = pd.DataFrame({\"temperatura\": temp, \"lody\": lody})\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.ensemble import RandomForestRegressor\nfrom sklearn.metrics import mean_absolute_error\nX_train, X_test, y_train, y_test = train_test_split(dni[[\"temperatura\"]], dni[\"lody\"], test_size=0.25, random_state=0)\nprosta = LinearRegression().fit(X_train, y_train)\n# n_estimators = liczba drzew; min_samples_leaf = najmniej dni w jednym liściu (mniej „wkuwania”)\nlas = ___(n_estimators=50, min_samples_leaf=3, random_state=0).fit(X_train, y_train)\nprint(f\"Prosta: MAE = {mean_absolute_error(y_test, prosta.predict(X_test)):.1f} porcji\")\nprint(f\"Las:    MAE = {___(y_test, las.predict(X_test)):.1f} porcji\")\nzimny_dzien = pd.DataFrame({\"temperatura\": [8]})\n# predict zwraca tablicę — [0] bierze pierwszą (jedyną) prognozę\nprint(f\"Przy 8°C — prosta: {prosta.predict(zimny_dzien)[___]:.1f}, las: {las.predict(zimny_dzien)[0]:.1f}\")\n"
  }
 }
]);
