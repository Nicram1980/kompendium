// PULA ZADAŃ (tryb „Bez AI” generatora w Pracowni) — temat: ML: walidacja krzyżowa i strojenie.
// AUTOGENEROWANE ze specyfikacji; „Ma wyjść” = prawdziwy wydruk rozwiązania wzorcowego. Każde zadanie samodzielne.
window.PULA_ZADAN = (window.PULA_ZADAN || []).concat([
 {
  "type": "exercise",
  "id": "pz-ml-walidacja-01",
  "temat": "ml-walidacja",
  "title": "Pięć sprawdzianów zamiast jednego",
  "difficulty": "easy",
  "html": "<p>Jeden sprawdzian to jak jedna klasówka — może trafić się łatwa albo trudna. Walidacja krzyżowa dzieli dane na 5 części i robi 5 sprawdzianów: za każdym razem inna część jest sprawdzianem, a reszta służy do nauki.</p><p>Jaką trafność ma model rozpoznający odmianę wina w każdym z 5 podejść, ile wynosi średnia i jak bardzo wyniki skaczą?</p><p><b>Dane:</b> publiczny zbiór <b>wine</b> (sklearn: <code>X</code> — 13 cech, <code>y</code> — 3 odmiany) w kodzie startowym; model: skalowanie + kNN (15 sąsiadów).</p><p><b>Odpowiedz:</b> 5 wyników (2 miejsca), średnia i odchylenie (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True)\n\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\nmodel = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=15))\n\n# TODO: walidacja krzyżowa w 5 częściach\nwyniki = ___\n\n# TODO: wypisz 5 wyników, ich średnią i odchylenie\n",
  "solution": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True)\n\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\nmodel = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=15))\nwyniki = cross_val_score(model, X, y, cv=5)\nprint(\"Wyniki 5 podejść:\", wyniki.round(2))\nprint(f\"Średnio: {wyniki.mean():.3f}, rozrzut: {wyniki.std():.3f}\")\n",
  "wynik": "Wyniki 5 podejść: [0.92 0.94 0.97 1.   0.94]\nŚrednio: 0.955, rozrzut: 0.028\n",
  "kompendium": [
   "metoda-ml-generalizacja-cv-leakage-api-3",
   "metoda-sklearn-narzedzia-leksykon-12"
  ],
  "wykres": false,
  "sytuacja": "<p>Jeden sprawdzian to jak jedna klasówka — może trafić się łatwa albo trudna. Walidacja krzyżowa dzieli dane na 5 części i robi 5 sprawdzianów: za każdym razem inna część jest sprawdzianem, a reszta służy do nauki.</p><p>Jaką trafność ma model rozpoznający odmianę wina w każdym z 5 podejść, ile wynosi średnia i jak bardzo wyniki skaczą?</p>",
  "dane": "publiczny zbiór <b>wine</b> (sklearn: <code>X</code> — 13 cech, <code>y</code> — 3 odmiany) w kodzie startowym; model: skalowanie + kNN (15 sąsiadów).",
  "odpowiedz": "5 wyników (2 miejsca), średnia i odchylenie (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Wyniki wahają się od 0.92 do 1 (komplet trafień), średnio 0.955 przy rozrzucie 0.028 — model jest dobry i stabilny, a jeden „szczęśliwy” sprawdzian mógłby pokazać komplet.",
  "stopnie": {
   "1": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True)\n\n",
   "2": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True)\n\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\nmodel = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=15))\n\n# TODO: walidacja krzyżowa w 5 częściach\nwyniki = ___\n\n# TODO: wypisz 5 wyników, ich średnią i odchylenie\n",
   "3": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True)\n\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\nmodel = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=15))\nwyniki = ___(model, X, y, cv=___)\nprint(\"Wyniki 5 podejść:\", wyniki.round(2))\nprint(f\"Średnio: {wyniki.___():.3f}, rozrzut: {wyniki.std():.3f}\")\n",
   "4": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True)\n\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\nmodel = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=15))\n# cv=5 = 5 części, 5 podejść; model dostajesz razem z CAŁYMI X i y\nwyniki = cross_val_score(model, ___, y, cv=5)\nprint(\"Wyniki 5 podejść:\", wyniki.round(___))\n# std = odchylenie standardowe — jak bardzo wyniki skaczą\nprint(f\"Średnio: {wyniki.mean():.3f}, rozrzut: {wyniki.___():.3f}\")\n"
  },
  "kartkaDodatek": {
   "cel": "<p><b>Co liczymy?</b> Średni wynik z 5 sprawdzianów i to, jak bardzo się różnią.</p><p><b>Po co?</b> Średnia mówi „jak dobry jest model”, rozrzut — „na ile tej liczbie ufać”.</p>",
   "tabela": {
    "naglowki": [
     "Podejście",
     "1",
     "2",
     "3",
     "4",
     "5"
    ],
    "wiersze": [
     [
      "trafność",
      "0.92",
      "0.94",
      "0.97",
      "1.00",
      "0.94"
     ]
    ],
    "podpis": "zaokrąglone do 2 miejsc"
   },
   "kroki": [
    {
     "tytul": "Krok 1. Średnia",
     "opis": "<ol><li>Dodajesz 5 wyników.</li><li>Dzielisz przez 5.</li></ol>",
     "linie": [
      {
       "dz": "0.92 + 0.94 + 0.97 + 1 + 0.94",
       "odp": 4.77,
       "skad": "pięć wyników"
      },
      {
       "dz": "4.77 : 5",
       "odp": 0.954,
       "skad": "średnia",
       "tol": 0.001
      }
     ],
     "znaczy": "Ok. 0.95 — kod pokaże 0.955, bo liczy na niezaokrąglonych wynikach."
    },
    {
     "tytul": "Krok 2. Najgorszy i najlepszy",
     "opis": "<ol><li>Od największego wyniku odejmujesz najmniejszy.</li></ol>",
     "linie": [
      {
       "dz": "1 − 0.92",
       "odp": 0.08,
       "skad": "rozpiętość wyników"
      }
     ],
     "znaczy": "Zależnie od losu jeden sprawdzian dałby 0.92 albo 1.00 — dlatego podaje się średnią z kilku."
    }
   ],
   "wniosek": "<p>Średnia z 5 podejść (ok. 0.95) jest pewniejsza niż jeden wynik; mała rozpiętość znaczy, że model działa podobnie na różnych częściach danych.</p>",
   "dalej": "<p><b>Co robi się zaraz potem:</b> tę samą walidację krzyżową wykorzystuje się do porównywania modeli i ustawień (np. <code>GridSearchCV</code>).</p>"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-walidacja-02",
  "temat": "ml-walidacja",
  "title": "Ten sam model, pięć różnych wyników",
  "difficulty": "easy",
  "html": "<p>Dwie osoby w zespole zbudowały identyczny model wyceny (cena zależy od metrażu), ale jedna raportuje świetny wynik, a druga słaby. Jedyna różnica: inaczej wylosowały mieszkania na sprawdzian.</p><p>Powtórz podział pięć razy z różnym losowaniem. Jak bardzo zmienia się R²?</p><p><b>Dane:</b> ramka <code>df_mieszkania</code> (<code>metraz</code>, cel <code>cena_tys</code>), gotowa na stronie; sprawdzian 20%, losowania <code>random_state</code> od 0 do 4.</p><p><b>Odpowiedz:</b> R² (3 miejsca) dla każdego losowania + jedno zdanie wniosku.</p>",
  "starter": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nX = df_mieszkania[[\"metraz\"]]\ny = df_mieszkania[\"cena_tys\"]\n\n# TODO: dla random_state 0–4: podział 20%, regresja, R² na sprawdzianie (3 miejsca)\nfor los in [0, 1, 2, 3, 4]:\n    ___\n",
  "solution": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nX = df_mieszkania[[\"metraz\"]]\ny = df_mieszkania[\"cena_tys\"]\nfor los in [0, 1, 2, 3, 4]:\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=los)\n    model = LinearRegression().fit(X_train, y_train)\n    print(f\"random_state={los}: R² = {model.score(X_test, y_test):.3f}\")\n",
  "wynik": "random_state=0: R² = 0.932\nrandom_state=1: R² = 0.848\nrandom_state=2: R² = 0.931\nrandom_state=3: R² = 0.688\nrandom_state=4: R² = 0.585\n",
  "kompendium": [
   "metoda-ml-generalizacja-cv-leakage-api-1",
   "metoda-ml-seed-stabilnosc"
  ],
  "wykres": false,
  "sytuacja": "<p>Dwie osoby w zespole zbudowały identyczny model wyceny (cena zależy od metrażu), ale jedna raportuje świetny wynik, a druga słaby. Jedyna różnica: inaczej wylosowały mieszkania na sprawdzian.</p><p>Powtórz podział pięć razy z różnym losowaniem. Jak bardzo zmienia się R²?</p>",
  "dane": "ramka <code>df_mieszkania</code> (<code>metraz</code>, cel <code>cena_tys</code>), gotowa na stronie; sprawdzian 20%, losowania <code>random_state</code> od 0 do 4.",
  "odpowiedz": "R² (3 miejsca) dla każdego losowania + jedno zdanie wniosku.",
  "wniosek": "Ten sam model dostaje R² od 0.585 do 0.932 tylko przez inne losowanie sześciu mieszkań na sprawdzian — przy małych danych jeden podział może bardzo zmylić, lepiej uśrednić kilka (walidacja krzyżowa).",
  "stopnie": {
   "1": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n",
   "2": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nX = df_mieszkania[[\"metraz\"]]\ny = df_mieszkania[\"cena_tys\"]\n\n# TODO: dla random_state 0–4: podział 20%, regresja, R² na sprawdzianie (3 miejsca)\nfor los in [0, 1, 2, 3, 4]:\n    ___\n",
   "3": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nX = df_mieszkania[[\"metraz\"]]\ny = df_mieszkania[\"cena_tys\"]\nfor los in [0, 1, 2, 3, 4]:\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=___)\n    model = LinearRegression().fit(___, y_train)\n    print(f\"random_state={los}: R² = {model.___(X_test, y_test):.3f}\")\n",
   "4": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nX = df_mieszkania[[\"metraz\"]]\ny = df_mieszkania[\"cena_tys\"]\nfor los in [0, 1, 2, 3, 4]:\n    # random_state = numer losowania; inna liczba = inne mieszkania na sprawdzianie\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=los)\n    model = LinearRegression().___(X_train, y_train)\n    print(f\"random_state={los}: R² = {model.score(X_test, ___):.3f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-walidacja-03",
  "temat": "ml-walidacja",
  "title": "Zero procent trafności? Winne ułożenie danych",
  "difficulty": "medium",
  "html": "<p>Ogrodnik ma pomiary 150 irysów z 3 gatunków, zapisane po kolei: najpierw wszystkie pierwszego gatunku, potem drugiego, potem trzeciego. Dzieli je na 3 części po kolei i robi walidację krzyżową — wychodzi mu zero trafności.</p><p>Pokaż, jak ułożone są etykiety, i porównaj podział „po kolei” z podziałem, który tasuje dane i w każdej części zachowuje proporcje gatunków.</p><p><b>Dane:</b> publiczny zbiór <b>iris</b> (sklearn: <code>X</code> — 4 pomiary, <code>y</code> — gatunek 0/1/2, posortowane) w kodzie startowym; drzewo o głębokości 3; drzewo i tasowanie (<code>shuffle=True</code>) z <code>random_state=0</code>.</p><p><b>Odpowiedz:</b> pierwsze i ostatnie 3 etykiety, wyniki 3 części dla obu podziałów (2 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "from sklearn.datasets import load_iris\nX, y = load_iris(return_X_y=True)\n\nfrom sklearn.model_selection import cross_val_score, KFold, StratifiedKFold\nfrom sklearn.tree import DecisionTreeClassifier\nmodel = DecisionTreeClassifier(max_depth=3, random_state=0)\nprint(\"Pierwsze i ostatnie etykiety:\", y[:3], y[-3:])\n\n# TODO: walidacja z KFold(n_splits=3) — po kolei, bez tasowania\nzwykly = ___\n\n# TODO: walidacja z StratifiedKFold(3 części, tasowanie, random_state=0); wypisz oba wyniki\n",
  "solution": "from sklearn.datasets import load_iris\nX, y = load_iris(return_X_y=True)\n\nfrom sklearn.model_selection import cross_val_score, KFold, StratifiedKFold\nfrom sklearn.tree import DecisionTreeClassifier\nmodel = DecisionTreeClassifier(max_depth=3, random_state=0)\nprint(\"Pierwsze i ostatnie etykiety:\", y[:3], y[-3:])\nzwykly = cross_val_score(model, X, y, cv=KFold(n_splits=3))\nwarstwy = cross_val_score(model, X, y, cv=StratifiedKFold(n_splits=3, shuffle=True, random_state=0))\nprint(\"KFold bez tasowania:\", zwykly.round(2))\nprint(\"StratifiedKFold:    \", warstwy.round(2))\n",
  "wynik": "Pierwsze i ostatnie etykiety: [0 0 0] [2 2 2]\nKFold bez tasowania: [0. 0. 0.]\nStratifiedKFold:     [0.96 0.96 0.94]\n",
  "kompendium": [
   "metoda-sklearn-narzedzia-leksykon-12",
   "metoda-sklearn-narzedzia-leksykon-16"
  ],
  "wykres": false,
  "sytuacja": "<p>Ogrodnik ma pomiary 150 irysów z 3 gatunków, zapisane po kolei: najpierw wszystkie pierwszego gatunku, potem drugiego, potem trzeciego. Dzieli je na 3 części po kolei i robi walidację krzyżową — wychodzi mu zero trafności.</p><p>Pokaż, jak ułożone są etykiety, i porównaj podział „po kolei” z podziałem, który tasuje dane i w każdej części zachowuje proporcje gatunków.</p>",
  "dane": "publiczny zbiór <b>iris</b> (sklearn: <code>X</code> — 4 pomiary, <code>y</code> — gatunek 0/1/2, posortowane) w kodzie startowym; drzewo o głębokości 3; drzewo i tasowanie (<code>shuffle=True</code>) z <code>random_state=0</code>.",
  "odpowiedz": "pierwsze i ostatnie 3 etykiety, wyniki 3 części dla obu podziałów (2 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Dane zaczynają się od gatunku 0 i kończą na 2, więc przy podziale po kolei model za każdym razem uczy się na dwóch gatunkach, a sprawdzany jest na trzecim — wynik 0; po przetasowaniu z zachowaniem proporcji trafność to 0.94–0.96.",
  "stopnie": {
   "1": "from sklearn.datasets import load_iris\nX, y = load_iris(return_X_y=True)\n\n",
   "2": "from sklearn.datasets import load_iris\nX, y = load_iris(return_X_y=True)\n\nfrom sklearn.model_selection import cross_val_score, KFold, StratifiedKFold\nfrom sklearn.tree import DecisionTreeClassifier\nmodel = DecisionTreeClassifier(max_depth=3, random_state=0)\nprint(\"Pierwsze i ostatnie etykiety:\", y[:3], y[-3:])\n\n# TODO: walidacja z KFold(n_splits=3) — po kolei, bez tasowania\nzwykly = ___\n\n# TODO: walidacja z StratifiedKFold(3 części, tasowanie, random_state=0); wypisz oba wyniki\n",
   "3": "from sklearn.datasets import load_iris\nX, y = load_iris(return_X_y=True)\n\nfrom sklearn.model_selection import cross_val_score, KFold, StratifiedKFold\nfrom sklearn.tree import DecisionTreeClassifier\nmodel = DecisionTreeClassifier(max_depth=3, random_state=0)\nprint(\"Pierwsze i ostatnie etykiety:\", y[:3], y[___:])\nzwykly = cross_val_score(model, X, y, cv=___(n_splits=3))\nwarstwy = cross_val_score(model, X, y, cv=StratifiedKFold(n_splits=3, shuffle=___, random_state=0))\nprint(\"KFold bez tasowania:\", zwykly.round(2))\nprint(\"StratifiedKFold:    \", warstwy.round(2))\n",
   "4": "from sklearn.datasets import load_iris\nX, y = load_iris(return_X_y=True)\n\nfrom sklearn.model_selection import cross_val_score, KFold, StratifiedKFold\nfrom sklearn.tree import DecisionTreeClassifier\nmodel = DecisionTreeClassifier(max_depth=3, random_state=0)\n# y[:3] = pierwsze 3, y[-3:] = ostatnie 3\nprint(\"Pierwsze i ostatnie etykiety:\", y[:___], y[-3:])\n# KFold bez shuffle tnie dane po kolei\nzwykly = cross_val_score(model, X, y, cv=KFold(n_splits=___))\n# StratifiedKFold = każda część ma te same proporcje klas; shuffle=True = najpierw tasuj\nwarstwy = cross_val_score(model, X, y, cv=___(n_splits=3, shuffle=True, random_state=0))\nprint(\"KFold bez tasowania:\", zwykly.round(2))\nprint(\"StratifiedKFold:    \", warstwy.round(2))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-walidacja-04",
  "temat": "ml-walidacja",
  "title": "Ilu sąsiadów pytać? Przeszukaj siatkę",
  "difficulty": "medium",
  "html": "<p>Model rozpoznający wina pyta „najbliższych sąsiadów”, ale nie wiesz, ilu: jednego, kilku czy kilkudziesięciu. Zamiast zgadywać, każesz komputerowi sprawdzić kilka liczb walidacją krzyżową na danych do nauki, a dopiero zwycięzcę ocenić na sprawdzianie.</p><p>Która liczba sąsiadów wypadła najlepiej i jaki wynik daje na sprawdzianie?</p><p><b>Dane:</b> publiczny zbiór <b>wine</b> (sklearn) w kodzie startowym; sprawdzian 30% ze <code>stratify</code>, <code>random_state=2</code>; potok: skalowanie + kNN; liczby sąsiadów 1, 3, 5, 9, 15, 31.</p><p><b>Odpowiedz:</b> średni wynik walidacji dla każdej liczby sąsiadów (3 miejsca), najlepsze ustawienie i wynik na sprawdzianie + jedno zdanie wniosku.</p>",
  "starter": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split, GridSearchCV\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=2)\npotok = make_pipeline(StandardScaler(), KNeighborsClassifier())\n\n# TODO: siatka: nazwa_kroku__parametr -> lista liczb sąsiadów\nsiatka = ___\n\n# TODO: GridSearchCV z cv=5, naucz na danych do nauki\n# TODO: wypisz średni wynik dla każdej liczby sąsiadów (cv_results_[\"mean_test_score\"]),\n#       najlepsze ustawienie i wynik na sprawdzianie\n",
  "solution": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split, GridSearchCV\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=2)\npotok = make_pipeline(StandardScaler(), KNeighborsClassifier())\nsiatka = {\"kneighborsclassifier__n_neighbors\": [1, 3, 5, 9, 15, 31]}\nszukacz = GridSearchCV(potok, siatka, cv=5)\nszukacz.fit(X_train, y_train)\nfor k, wynik in zip(siatka[\"kneighborsclassifier__n_neighbors\"], szukacz.cv_results_[\"mean_test_score\"]):\n    print(f\"k={k}: {wynik:.3f}\")\nprint(\"Najlepsze:\", szukacz.best_params_)\nprint(f\"Na sprawdzianie: {szukacz.score(X_test, y_test):.3f}\")\n",
  "wynik": "k=1: 0.935\nk=3: 0.943\nk=5: 0.935\nk=9: 0.959\nk=15: 0.967\nk=31: 0.952\nNajlepsze: {'kneighborsclassifier__n_neighbors': 15}\nNa sprawdzianie: 0.944\n",
  "kompendium": [
   "metoda-sklearn-narzedzia-leksykon-11",
   "metoda-ml-n-krok-parametr"
  ],
  "wykres": false,
  "sytuacja": "<p>Model rozpoznający wina pyta „najbliższych sąsiadów”, ale nie wiesz, ilu: jednego, kilku czy kilkudziesięciu. Zamiast zgadywać, każesz komputerowi sprawdzić kilka liczb walidacją krzyżową na danych do nauki, a dopiero zwycięzcę ocenić na sprawdzianie.</p><p>Która liczba sąsiadów wypadła najlepiej i jaki wynik daje na sprawdzianie?</p>",
  "dane": "publiczny zbiór <b>wine</b> (sklearn) w kodzie startowym; sprawdzian 30% ze <code>stratify</code>, <code>random_state=2</code>; potok: skalowanie + kNN; liczby sąsiadów 1, 3, 5, 9, 15, 31.",
  "odpowiedz": "średni wynik walidacji dla każdej liczby sąsiadów (3 miejsca), najlepsze ustawienie i wynik na sprawdzianie + jedno zdanie wniosku.",
  "wniosek": "Najlepiej wypadło 15 sąsiadów (0.967 w walidacji), a na sprawdzianie model ma 0.944; jeden sąsiad był słabszy (0.935), bo za bardzo ulega pojedynczym nietypowym winom.",
  "stopnie": {
   "1": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True)\n\n",
   "2": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split, GridSearchCV\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=2)\npotok = make_pipeline(StandardScaler(), KNeighborsClassifier())\n\n# TODO: siatka: nazwa_kroku__parametr -> lista liczb sąsiadów\nsiatka = ___\n\n# TODO: GridSearchCV z cv=5, naucz na danych do nauki\n# TODO: wypisz średni wynik dla każdej liczby sąsiadów (cv_results_[\"mean_test_score\"]),\n#       najlepsze ustawienie i wynik na sprawdzianie\n",
   "3": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split, GridSearchCV\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=2)\npotok = make_pipeline(StandardScaler(), KNeighborsClassifier())\nsiatka = {\"kneighborsclassifier__n_neighbors\": [1, 3, 5, 9, 15, 31]}\nszukacz = ___(potok, siatka, cv=5)\nszukacz.fit(X_train, y_train)\nfor k, wynik in zip(siatka[\"kneighborsclassifier__n_neighbors\"], szukacz.cv_results_[___]):\n    print(f\"k={k}: {wynik:.3f}\")\nprint(\"Najlepsze:\", szukacz.___)\nprint(f\"Na sprawdzianie: {szukacz.score(X_test, y_test):.3f}\")\n",
   "4": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split, GridSearchCV\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=2)\npotok = make_pipeline(StandardScaler(), KNeighborsClassifier())\n# w potoku nazwa parametru = nazwa kroku (małymi literami) + \"__\" + parametr\nsiatka = {\"kneighborsclassifier__n_neighbors\": [1, 3, 5, 9, 15, 31]}\nszukacz = GridSearchCV(potok, siatka, cv=___)\n# fit sprawdza każdą liczbę walidacją krzyżową, a na końcu uczy zwycięzcę na całym X_train\nszukacz.___(X_train, y_train)\nfor k, wynik in zip(siatka[\"kneighborsclassifier__n_neighbors\"], szukacz.cv_results_[\"mean_test_score\"]):\n    print(f\"k={k}: {wynik:.3f}\")\n# best_params_ = zwycięskie ustawienie\nprint(\"Najlepsze:\", szukacz.best_params_)\nprint(f\"Na sprawdzianie: {szukacz.___(X_test, y_test):.3f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-walidacja-05",
  "temat": "ml-walidacja",
  "title": "Jak głębokie drzewo? Krzywa walidacji",
  "difficulty": "medium",
  "html": "<p>Drzewo decyzyjne rozpoznaje guzy łagodne i złośliwe. Im więcej pytań zadaje (głębokość), tym lepiej pamięta dane do nauki — ale czy lepiej radzi sobie z nowymi pacjentami?</p><p>Dla kilku głębokości porównaj wynik na nauce i w walidacji krzyżowej. Przy jakiej głębokości drzewo przestaje się poprawiać i zaczyna „wkuwać”?</p><p><b>Dane:</b> publiczny zbiór <b>breast_cancer</b> (sklearn) w kodzie startowym; głębokości 1, 2, 3, 5, 8, 12; <code>cv=5</code>; drzewo z <code>random_state=0</code>.</p><p><b>Odpowiedz:</b> średnia trafność na nauce i w walidacji dla każdej głębokości (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import validation_curve\nfrom sklearn.tree import DecisionTreeClassifier\nglebokosci = [1, 2, 3, 5, 8, 12]\n\n# TODO: krzywa walidacji dla parametru max_depth (cv=5) — zwraca wyniki nauki i walidacji\nnauka, walidacja = ___\n\n# TODO: dla każdej głębokości wypisz średnią z nauki i z walidacji (mean(axis=1))\n",
  "solution": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import validation_curve\nfrom sklearn.tree import DecisionTreeClassifier\nglebokosci = [1, 2, 3, 5, 8, 12]\nnauka, walidacja = validation_curve(DecisionTreeClassifier(random_state=0), X, y,\n                                    param_name=\"max_depth\", param_range=glebokosci, cv=5)\nfor g, tr, wa in zip(glebokosci, nauka.mean(axis=1), walidacja.mean(axis=1)):\n    print(f\"głębokość {g}: nauka {tr:.3f}, walidacja {wa:.3f}\")\n",
  "wynik": "głębokość 1: nauka 0.924, walidacja 0.900\ngłębokość 2: nauka 0.952, walidacja 0.928\ngłębokość 3: nauka 0.974, walidacja 0.917\ngłębokość 5: nauka 0.991, walidacja 0.916\ngłębokość 8: nauka 1.000, walidacja 0.916\ngłębokość 12: nauka 1.000, walidacja 0.917\n",
  "kompendium": [
   "metoda-ml-validation-curve",
   "metoda-ml-przeglad-algorytmow-3",
   "pojecie-overfitting"
  ],
  "wykres": false,
  "sytuacja": "<p>Drzewo decyzyjne rozpoznaje guzy łagodne i złośliwe. Im więcej pytań zadaje (głębokość), tym lepiej pamięta dane do nauki — ale czy lepiej radzi sobie z nowymi pacjentami?</p><p>Dla kilku głębokości porównaj wynik na nauce i w walidacji krzyżowej. Przy jakiej głębokości drzewo przestaje się poprawiać i zaczyna „wkuwać”?</p>",
  "dane": "publiczny zbiór <b>breast_cancer</b> (sklearn) w kodzie startowym; głębokości 1, 2, 3, 5, 8, 12; <code>cv=5</code>; drzewo z <code>random_state=0</code>.",
  "odpowiedz": "średnia trafność na nauce i w walidacji dla każdej głębokości (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Walidacja jest najlepsza przy głębokości 2 (0.928), a dalej stoi w miejscu (ok. 0.916), choć na nauce drzewo dochodzi do 1.000 — głębsze drzewo tylko zapamiętuje dane, więc wystarczy głębokość 2.",
  "stopnie": {
   "1": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\n",
   "2": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import validation_curve\nfrom sklearn.tree import DecisionTreeClassifier\nglebokosci = [1, 2, 3, 5, 8, 12]\n\n# TODO: krzywa walidacji dla parametru max_depth (cv=5) — zwraca wyniki nauki i walidacji\nnauka, walidacja = ___\n\n# TODO: dla każdej głębokości wypisz średnią z nauki i z walidacji (mean(axis=1))\n",
   "3": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import validation_curve\nfrom sklearn.tree import DecisionTreeClassifier\nglebokosci = [1, 2, 3, 5, 8, 12]\nnauka, walidacja = ___(DecisionTreeClassifier(random_state=0), X, y,\n                                    param_name=___, param_range=glebokosci, cv=5)\nfor g, tr, wa in zip(glebokosci, nauka.mean(axis=___), walidacja.mean(axis=1)):\n    print(f\"głębokość {g}: nauka {tr:.3f}, walidacja {wa:.3f}\")\n",
   "4": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import validation_curve\nfrom sklearn.tree import DecisionTreeClassifier\nglebokosci = [1, 2, 3, 5, 8, 12]\n# param_name = który parametr zmieniać, param_range = jakie wartości sprawdzić\nnauka, walidacja = validation_curve(DecisionTreeClassifier(random_state=0), X, y,\n                                    param_name=\"max_depth\", param_range=___, cv=5)\n# wynik ma wiersz na każdą głębokość i kolumnę na każde z 5 podejść; mean(axis=1) = średnia w wierszu\nfor g, tr, wa in zip(glebokosci, nauka.mean(axis=1), walidacja.___(axis=1)):\n    print(f\"głębokość {g}: nauka {tr:.3f}, walidacja {wa:.3f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-walidacja-06",
  "temat": "ml-walidacja",
  "title": "Losowe szukanie ustawień lasu",
  "difficulty": "hard",
  "html": "<p>Las losowy ma kilka pokręteł: głębokość drzew, ile pacjentów najmniej w liściu, ile cech losować przy każdym pytaniu. Wszystkich kombinacji jest 40, a każda to kilka treningów — za długo. Zamiast tego losujesz 6 kombinacji i sprawdzasz tylko je.</p><p>Które ustawienie wygrało i jakie pole pod krzywą ROC (AUC) osiągnęło w walidacji?</p><p><b>Dane:</b> publiczny zbiór <b>breast_cancer</b> (sklearn) w kodzie startowym; las 30 drzew; 6 losowań, <code>cv=3</code>, miara <code>\"roc_auc\"</code>, <code>random_state=0</code>; do losowania: <code>max_depth</code> 2, 3, 4, 6, None; <code>min_samples_leaf</code> 1, 3, 5, 10; <code>max_features</code> \"sqrt\", 0.5.</p><p><b>Odpowiedz:</b> liczba sprawdzonych ustawień, najlepsze ustawienie i jego AUC (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import RandomizedSearchCV\nfrom sklearn.ensemble import RandomForestClassifier\nrozklady = {\n    \"max_depth\": [2, 3, 4, 6, None],\n    \"min_samples_leaf\": [1, 3, 5, 10],\n    \"max_features\": [\"sqrt\", 0.5],\n}\n\n# TODO: losowe szukanie: las 30 drzew (random_state=0), 6 losowań, cv=3, scoring=\"roc_auc\", random_state=0\nszukacz = ___\n\n# TODO: naucz; wypisz liczbę sprawdzonych ustawień, najlepsze ustawienie i najlepszy wynik\n",
  "solution": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import RandomizedSearchCV\nfrom sklearn.ensemble import RandomForestClassifier\nrozklady = {\n    \"max_depth\": [2, 3, 4, 6, None],\n    \"min_samples_leaf\": [1, 3, 5, 10],\n    \"max_features\": [\"sqrt\", 0.5],\n}\nszukacz = RandomizedSearchCV(RandomForestClassifier(n_estimators=30, random_state=0), rozklady,\n                             n_iter=6, cv=3, scoring=\"roc_auc\", random_state=0)\nszukacz.fit(X, y)\nprint(\"Sprawdzono ustawień:\", len(szukacz.cv_results_[\"params\"]))\nprint(\"Najlepsze:\", szukacz.best_params_)\nprint(f\"Najlepsze AUC: {szukacz.best_score_:.3f}\")\n",
  "wynik": "Sprawdzono ustawień: 6\nNajlepsze: {'min_samples_leaf': 5, 'max_features': 0.5, 'max_depth': 4}\nNajlepsze AUC: 0.988\n",
  "kompendium": [
   "metoda-ml-randomized-search",
   "metoda-ml-n-szablon-strojenia"
  ],
  "wykres": false,
  "sytuacja": "<p>Las losowy ma kilka pokręteł: głębokość drzew, ile pacjentów najmniej w liściu, ile cech losować przy każdym pytaniu. Wszystkich kombinacji jest 40, a każda to kilka treningów — za długo. Zamiast tego losujesz 6 kombinacji i sprawdzasz tylko je.</p><p>Które ustawienie wygrało i jakie pole pod krzywą ROC (AUC) osiągnęło w walidacji?</p>",
  "dane": "publiczny zbiór <b>breast_cancer</b> (sklearn) w kodzie startowym; las 30 drzew; 6 losowań, <code>cv=3</code>, miara <code>\"roc_auc\"</code>, <code>random_state=0</code>; do losowania: <code>max_depth</code> 2, 3, 4, 6, None; <code>min_samples_leaf</code> 1, 3, 5, 10; <code>max_features</code> \"sqrt\", 0.5.",
  "odpowiedz": "liczba sprawdzonych ustawień, najlepsze ustawienie i jego AUC (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Z 6 wylosowanych ustawień najlepsze ma głębokość 4, co najmniej 5 pacjentów w liściu i połowę cech przy każdym pytaniu, z AUC 0.988 — dobry wynik przy kilkukrotnie mniejszej liczbie prób niż pełna siatka.",
  "stopnie": {
   "1": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\n",
   "2": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import RandomizedSearchCV\nfrom sklearn.ensemble import RandomForestClassifier\nrozklady = {\n    \"max_depth\": [2, 3, 4, 6, None],\n    \"min_samples_leaf\": [1, 3, 5, 10],\n    \"max_features\": [\"sqrt\", 0.5],\n}\n\n# TODO: losowe szukanie: las 30 drzew (random_state=0), 6 losowań, cv=3, scoring=\"roc_auc\", random_state=0\nszukacz = ___\n\n# TODO: naucz; wypisz liczbę sprawdzonych ustawień, najlepsze ustawienie i najlepszy wynik\n",
   "3": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import RandomizedSearchCV\nfrom sklearn.ensemble import RandomForestClassifier\nrozklady = {\n    \"max_depth\": [2, 3, 4, 6, None],\n    \"min_samples_leaf\": [1, 3, 5, 10],\n    \"max_features\": [\"sqrt\", 0.5],\n}\nszukacz = RandomizedSearchCV(RandomForestClassifier(n_estimators=30, random_state=0), rozklady,\n                             n_iter=___, cv=3, scoring=___, random_state=0)\nszukacz.fit(X, y)\nprint(\"Sprawdzono ustawień:\", len(szukacz.cv_results_[\"params\"]))\nprint(\"Najlepsze:\", szukacz.___)\nprint(f\"Najlepsze AUC: {szukacz.___:.3f}\")\n",
   "4": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import RandomizedSearchCV\nfrom sklearn.ensemble import RandomForestClassifier\nrozklady = {\n    \"max_depth\": [2, 3, 4, 6, None],\n    \"min_samples_leaf\": [1, 3, 5, 10],\n    \"max_features\": [\"sqrt\", 0.5],\n}\n# n_iter = ile kombinacji wylosować; scoring = miara, po której wybiera zwycięzcę\nszukacz = ___(RandomForestClassifier(n_estimators=30, random_state=0), rozklady,\n                             n_iter=6, cv=3, scoring=\"roc_auc\", random_state=0)\nszukacz.fit(X, y)\n# cv_results_[\"params\"] = lista sprawdzonych ustawień\nprint(\"Sprawdzono ustawień:\", len(szukacz.cv_results_[___]))\nprint(\"Najlepsze:\", szukacz.best_params_)\n# best_score_ = średni wynik walidacji najlepszego ustawienia\nprint(f\"Najlepsze AUC: {szukacz.___:.3f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-walidacja-07",
  "temat": "ml-walidacja",
  "title": "Model zgaduje rzut monetą na 94%? Szukaj wycieku",
  "difficulty": "hard",
  "html": "<p>Doktorantka ma 50 pacjentów i 1000 pomiarów genów. Wybrała 10 genów najbardziej powiązanych z chorobą, a potem walidacją krzyżową sprawdziła model — wyszło świetnie. Tyle że te dane są całkowicie losowe: żaden gen naprawdę nic nie mówi, więc uczciwy wynik powinien być bliski rzutu monetą (przy tak małej próbce walidacja krzyżowa mocno skacze, więc może wyjść trochę wyżej albo niżej).</p><p>Porównaj wybór genów przed walidacją z wyborem wewnątrz potoku (osobno w każdym podejściu). Skąd różnica?</p><p><b>Dane:</b> losowe tablice <code>X</code> (50 × 1000) i <code>y</code> (0/1) w kodzie startowym; 10 cech, <code>cv=5</code>.</p><p><b>Odpowiedz:</b> średnia trafność obu wersji (2 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nrng = np.random.default_rng(0)\nX = rng.normal(size=(50, 1000))\ny = rng.integers(0, 2, 50)\n\nfrom sklearn.feature_selection import SelectKBest\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\n\n# TODO (źle): wybierz 10 cech na CAŁYCH danych, potem walidacja krzyżowa\nX_wybrane = ___\n\n# TODO (dobrze): wybór cech i model w jednym potoku, walidacja krzyżowa na całym X\n# TODO: wypisz średnie obu wersji (2 miejsca)\n",
  "solution": "import numpy as np\nrng = np.random.default_rng(0)\nX = rng.normal(size=(50, 1000))\ny = rng.integers(0, 2, 50)\n\nfrom sklearn.feature_selection import SelectKBest\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\nX_wybrane = SelectKBest(k=10).fit_transform(X, y)\nzle = cross_val_score(LogisticRegression(), X_wybrane, y, cv=5)\ndobrze = cross_val_score(make_pipeline(SelectKBest(k=10), LogisticRegression()), X, y, cv=5)\nprint(f\"Wybór cech PRZED walidacją: {zle.mean():.2f}\")\nprint(f\"Wybór cech W potoku:        {dobrze.mean():.2f}\")\n",
  "wynik": "Wybór cech PRZED walidacją: 0.94\nWybór cech W potoku:        0.64\n",
  "kompendium": [
   "pojecie-wyciek-danych",
   "metoda-ml-n-select-kbest",
   "metoda-ml-breast-cancer-klasyfikacja-api-2"
  ],
  "wykres": false,
  "sytuacja": "<p>Doktorantka ma 50 pacjentów i 1000 pomiarów genów. Wybrała 10 genów najbardziej powiązanych z chorobą, a potem walidacją krzyżową sprawdziła model — wyszło świetnie. Tyle że te dane są całkowicie losowe: żaden gen naprawdę nic nie mówi, więc uczciwy wynik powinien być bliski rzutu monetą (przy tak małej próbce walidacja krzyżowa mocno skacze, więc może wyjść trochę wyżej albo niżej).</p><p>Porównaj wybór genów przed walidacją z wyborem wewnątrz potoku (osobno w każdym podejściu). Skąd różnica?</p>",
  "dane": "losowe tablice <code>X</code> (50 × 1000) i <code>y</code> (0/1) w kodzie startowym; 10 cech, <code>cv=5</code>.",
  "odpowiedz": "średnia trafność obu wersji (2 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Wybór genów przed walidacją daje 0.94, choć dane są losowe — geny wybrano, patrząc też na pacjentów ze sprawdzianów (wyciek); w potoku wynik spada do 0.64 — przy 50 pacjentach wynik walidacji mocno skacze, więc to wciąż w granicach zgadywania.",
  "stopnie": {
   "1": "import numpy as np\nrng = np.random.default_rng(0)\nX = rng.normal(size=(50, 1000))\ny = rng.integers(0, 2, 50)\n\n",
   "2": "import numpy as np\nrng = np.random.default_rng(0)\nX = rng.normal(size=(50, 1000))\ny = rng.integers(0, 2, 50)\n\nfrom sklearn.feature_selection import SelectKBest\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\n\n# TODO (źle): wybierz 10 cech na CAŁYCH danych, potem walidacja krzyżowa\nX_wybrane = ___\n\n# TODO (dobrze): wybór cech i model w jednym potoku, walidacja krzyżowa na całym X\n# TODO: wypisz średnie obu wersji (2 miejsca)\n",
   "3": "import numpy as np\nrng = np.random.default_rng(0)\nX = rng.normal(size=(50, 1000))\ny = rng.integers(0, 2, 50)\n\nfrom sklearn.feature_selection import SelectKBest\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\nX_wybrane = SelectKBest(k=___).fit_transform(X, y)\nzle = cross_val_score(LogisticRegression(), ___, y, cv=5)\ndobrze = cross_val_score(make_pipeline(SelectKBest(k=10), LogisticRegression()), ___, y, cv=5)\nprint(f\"Wybór cech PRZED walidacją: {zle.mean():.2f}\")\nprint(f\"Wybór cech W potoku:        {dobrze.___():.2f}\")\n",
   "4": "import numpy as np\nrng = np.random.default_rng(0)\nX = rng.normal(size=(50, 1000))\ny = rng.integers(0, 2, 50)\n\nfrom sklearn.feature_selection import SelectKBest\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\n# fit_transform na CAŁYCH danych — selektor „widzi” też przyszłe sprawdziany\nX_wybrane = SelectKBest(k=10).___(X, y)\nzle = cross_val_score(LogisticRegression(), X_wybrane, y, cv=5)\n# w potoku selektor uczy się osobno w każdym podejściu, tylko na części do nauki\ndobrze = cross_val_score(___(SelectKBest(k=10), LogisticRegression()), X, y, cv=5)\nprint(f\"Wybór cech PRZED walidacją: {zle.mean():.2f}\")\nprint(f\"Wybór cech W potoku:        {___.mean():.2f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-walidacja-08",
  "temat": "ml-walidacja",
  "title": "Czy więcej danych pomoże? Krzywa uczenia",
  "difficulty": "hard",
  "html": "<p>Szpital pyta, czy warto zbierać kolejne badania, żeby poprawić model rozpoznający guzy. Krzywa uczenia pokazuje, jak zmienia się wynik, gdy model dostaje coraz więcej przykładów.</p><p>Jak wygląda trafność na nauce i w walidacji przy 5%, 20%, 50% i 100% danych do nauki? Czy dalsze zbieranie danych coś da?</p><p><b>Dane:</b> publiczny zbiór <b>breast_cancer</b> (sklearn) w kodzie startowym; model: skalowanie + regresja logistyczna; <code>cv=5</code>, tasowanie, <code>random_state=0</code>.</p><p><b>Odpowiedz:</b> liczba przykładów oraz trafność na nauce i w walidacji dla 4 rozmiarów (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import learning_curve\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nmodel = make_pipeline(StandardScaler(), LogisticRegression())\n\n# TODO: krzywa uczenia dla 5%, 20%, 50% i 100% danych, cv=5, tasowanie (random_state=0)\nrozmiary, nauka, walidacja = ___\n\n# TODO: dla każdego rozmiaru: liczba przykładów, średnia na nauce i w walidacji\n",
  "solution": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import learning_curve\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nmodel = make_pipeline(StandardScaler(), LogisticRegression())\nrozmiary, nauka, walidacja = learning_curve(model, X, y, train_sizes=[0.05, 0.2, 0.5, 1.0], cv=5,\n                                             shuffle=True, random_state=0)\nfor n, tr, wa in zip(rozmiary, nauka.mean(axis=1), walidacja.mean(axis=1)):\n    print(f\"{n} przykładów: nauka {tr:.3f}, walidacja {wa:.3f}\")\n",
  "wynik": "22 przykładów: nauka 1.000, walidacja 0.916\n91 przykładów: nauka 0.996, walidacja 0.970\n227 przykładów: nauka 0.989, walidacja 0.970\n455 przykładów: nauka 0.989, walidacja 0.981\n",
  "kompendium": [
   "metoda-sklearn-narzedzia-leksykon-4"
  ],
  "wykres": false,
  "sytuacja": "<p>Szpital pyta, czy warto zbierać kolejne badania, żeby poprawić model rozpoznający guzy. Krzywa uczenia pokazuje, jak zmienia się wynik, gdy model dostaje coraz więcej przykładów.</p><p>Jak wygląda trafność na nauce i w walidacji przy 5%, 20%, 50% i 100% danych do nauki? Czy dalsze zbieranie danych coś da?</p>",
  "dane": "publiczny zbiór <b>breast_cancer</b> (sklearn) w kodzie startowym; model: skalowanie + regresja logistyczna; <code>cv=5</code>, tasowanie, <code>random_state=0</code>.",
  "odpowiedz": "liczba przykładów oraz trafność na nauce i w walidacji dla 4 rozmiarów (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Przy 22 przykładach model zna je na pamięć (1.000), ale w walidacji ma 0.916; od 91 przykładów walidacja to już 0.970, a przy 455 — 0.981, i krzywe prawie się zeszły, więc kolejne dane dadzą już niewiele.",
  "stopnie": {
   "1": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\n",
   "2": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import learning_curve\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nmodel = make_pipeline(StandardScaler(), LogisticRegression())\n\n# TODO: krzywa uczenia dla 5%, 20%, 50% i 100% danych, cv=5, tasowanie (random_state=0)\nrozmiary, nauka, walidacja = ___\n\n# TODO: dla każdego rozmiaru: liczba przykładów, średnia na nauce i w walidacji\n",
   "3": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import learning_curve\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nmodel = make_pipeline(StandardScaler(), LogisticRegression())\nrozmiary, nauka, walidacja = ___(model, X, y, train_sizes=[0.05, 0.2, 0.5, ___], cv=5,\n                                             shuffle=True, random_state=0)\nfor n, tr, wa in zip(rozmiary, nauka.mean(axis=1), walidacja.___(axis=1)):\n    print(f\"{n} przykładów: nauka {tr:.3f}, walidacja {wa:.3f}\")\n",
   "4": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import learning_curve\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nmodel = make_pipeline(StandardScaler(), LogisticRegression())\n# train_sizes = jaka część danych do nauki (1.0 = całość); shuffle=True = tasuj przed podziałem\nrozmiary, nauka, walidacja = learning_curve(model, X, y, train_sizes=[0.05, 0.2, 0.5, 1.0], cv=___,\n                                             shuffle=___, random_state=0)\n# rozmiary = liczby przykładów; mean(axis=1) = średnia z 5 podejść\nfor n, tr, wa in zip(___, nauka.mean(axis=1), walidacja.mean(axis=1)):\n    print(f\"{n} przykładów: nauka {tr:.3f}, walidacja {wa:.3f}\")\n"
  }
 }
]);
