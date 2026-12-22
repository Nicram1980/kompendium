// PULA ZADAŃ (tryb „Bez AI” generatora w Pracowni) — temat: ML: lasy, boosting, ważność cech.
// AUTOGENEROWANE ze specyfikacji; „Ma wyjść” = prawdziwy wydruk rozwiązania wzorcowego. Każde zadanie samodzielne.
window.PULA_ZADAN = (window.PULA_ZADAN || []).concat([
 {
  "type": "exercise",
  "id": "pz-ml-zespoly-01",
  "temat": "ml-zespoly",
  "title": "Po czym las rozpoznaje gatunek pingwina?",
  "difficulty": "easy",
  "html": "<p>Biolożka chce wiedzieć, który pomiar najlepiej odróżnia trzy gatunki pingwinów: długość dzioba, głębokość dzioba, długość płetwy czy masa ciała. Las losowy po nauce mówi, jak bardzo każda cecha pomagała mu w decyzjach (ważności sumują się do 1).</p><p>Która cecha jest najważniejsza, a która najmniej przydatna?</p><p><b>Dane:</b> publiczny zbiór <b>penguins</b> (seaborn, bez wierszy z brakami) i lista <code>cechy</code> w kodzie startowym; las 100 drzew, <code>random_state=0</code>.</p><p><b>Odpowiedz:</b> ważności czterech cech od największej (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\nimport seaborn as sns\npingwiny = sns.load_dataset(\"penguins\").dropna()\ncechy = [\"bill_length_mm\", \"bill_depth_mm\", \"flipper_length_mm\", \"body_mass_g\"]\n\nfrom sklearn.ensemble import RandomForestClassifier\nlas = RandomForestClassifier(n_estimators=100, random_state=0)\n\n# TODO: naucz las na czterech cechach, cel = species\n___\n\n# TODO: ważności (feature_importances_) jako seria z nazwami cech, posortowana malejąco\n",
  "solution": "import pandas as pd\nimport seaborn as sns\npingwiny = sns.load_dataset(\"penguins\").dropna()\ncechy = [\"bill_length_mm\", \"bill_depth_mm\", \"flipper_length_mm\", \"body_mass_g\"]\n\nfrom sklearn.ensemble import RandomForestClassifier\nlas = RandomForestClassifier(n_estimators=100, random_state=0)\nlas.fit(pingwiny[cechy], pingwiny[\"species\"])\nwaznosc = pd.Series(las.feature_importances_, index=cechy).sort_values(ascending=False)\nprint(waznosc.round(3))\n",
  "wynik": "bill_length_mm       0.408\nflipper_length_mm    0.304\nbill_depth_mm        0.197\nbody_mass_g          0.091\ndtype: float64\n",
  "kompendium": [
   "metoda-ml-przeglad-algorytmow-4",
   "metoda-ml-n-permutation-importance"
  ],
  "wykres": false,
  "sytuacja": "<p>Biolożka chce wiedzieć, który pomiar najlepiej odróżnia trzy gatunki pingwinów: długość dzioba, głębokość dzioba, długość płetwy czy masa ciała. Las losowy po nauce mówi, jak bardzo każda cecha pomagała mu w decyzjach (ważności sumują się do 1).</p><p>Która cecha jest najważniejsza, a która najmniej przydatna?</p>",
  "dane": "publiczny zbiór <b>penguins</b> (seaborn, bez wierszy z brakami) i lista <code>cechy</code> w kodzie startowym; las 100 drzew, <code>random_state=0</code>.",
  "odpowiedz": "ważności czterech cech od największej (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Najważniejsza jest długość dzioba (0.408), potem długość płetwy (0.304); masa ciała pomaga najmniej (0.091) — gatunki różnią się bardziej kształtem dzioba niż wagą.",
  "stopnie": {
   "1": "import pandas as pd\nimport seaborn as sns\npingwiny = sns.load_dataset(\"penguins\").dropna()\ncechy = [\"bill_length_mm\", \"bill_depth_mm\", \"flipper_length_mm\", \"body_mass_g\"]\n\n",
   "2": "import pandas as pd\nimport seaborn as sns\npingwiny = sns.load_dataset(\"penguins\").dropna()\ncechy = [\"bill_length_mm\", \"bill_depth_mm\", \"flipper_length_mm\", \"body_mass_g\"]\n\nfrom sklearn.ensemble import RandomForestClassifier\nlas = RandomForestClassifier(n_estimators=100, random_state=0)\n\n# TODO: naucz las na czterech cechach, cel = species\n___\n\n# TODO: ważności (feature_importances_) jako seria z nazwami cech, posortowana malejąco\n",
   "3": "import pandas as pd\nimport seaborn as sns\npingwiny = sns.load_dataset(\"penguins\").dropna()\ncechy = [\"bill_length_mm\", \"bill_depth_mm\", \"flipper_length_mm\", \"body_mass_g\"]\n\nfrom sklearn.ensemble import RandomForestClassifier\nlas = RandomForestClassifier(n_estimators=100, random_state=0)\nlas.fit(pingwiny[cechy], pingwiny[___])\nwaznosc = pd.Series(las.___, index=cechy).sort_values(ascending=___)\nprint(waznosc.round(3))\n",
   "4": "import pandas as pd\nimport seaborn as sns\npingwiny = sns.load_dataset(\"penguins\").dropna()\ncechy = [\"bill_length_mm\", \"bill_depth_mm\", \"flipper_length_mm\", \"body_mass_g\"]\n\nfrom sklearn.ensemble import RandomForestClassifier\n# n_estimators = liczba drzew w lesie\nlas = RandomForestClassifier(n_estimators=100, random_state=0)\nlas.___(pingwiny[cechy], pingwiny[\"species\"])\n# feature_importances_ = po jednej liczbie na cechę, w kolejności kolumn\nwaznosc = pd.Series(las.feature_importances_, index=___).sort_values(ascending=False)\nprint(waznosc.___(3))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-zespoly-02",
  "temat": "ml-zespoly",
  "title": "Jedno drzewo czy cały las?",
  "difficulty": "easy",
  "html": "<p>Jedno drzewo decyzyjne łatwo „wkuwa” przypadkowe szczegóły danych. Las losowy uczy wiele drzew, każde na trochę innych pacjentach i cechach, a potem każe im głosować — pomyłki pojedynczych drzew się znoszą.</p><p>Porównaj jedno drzewo z lasem 50 drzew w walidacji krzyżowej: średni i najgorszy wynik.</p><p><b>Dane:</b> publiczny zbiór <b>breast_cancer</b> (sklearn) w kodzie startowym; <code>cv=5</code>, <code>random_state=0</code>.</p><p><b>Odpowiedz:</b> średnia i najgorsza trafność obu modeli (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import RandomForestClassifier\n\n# TODO: dla jednego drzewa i lasu 50 drzew (random_state=0): walidacja krzyżowa cv=5,\n#       wypisz średni i najgorszy wynik\nfor nazwa, model in [(\"jedno drzewo\", DecisionTreeClassifier(random_state=0)),\n                     (\"las 50 drzew\", RandomForestClassifier(n_estimators=50, random_state=0))]:\n    ___\n",
  "solution": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import RandomForestClassifier\nfor nazwa, model in [(\"jedno drzewo\", DecisionTreeClassifier(random_state=0)),\n                     (\"las 50 drzew\", RandomForestClassifier(n_estimators=50, random_state=0))]:\n    wyniki = cross_val_score(model, X, y, cv=5)\n    print(f\"{nazwa}: średnio {wyniki.mean():.3f}, najgorzej {wyniki.min():.3f}\")\n",
  "wynik": "jedno drzewo: średnio 0.917, najgorzej 0.903\nlas 50 drzew: średnio 0.963, najgorzej 0.939\n",
  "kompendium": [
   "metoda-ml-przeglad-algorytmow-4",
   "metoda-ml-drzewo-1"
  ],
  "wykres": false,
  "sytuacja": "<p>Jedno drzewo decyzyjne łatwo „wkuwa” przypadkowe szczegóły danych. Las losowy uczy wiele drzew, każde na trochę innych pacjentach i cechach, a potem każe im głosować — pomyłki pojedynczych drzew się znoszą.</p><p>Porównaj jedno drzewo z lasem 50 drzew w walidacji krzyżowej: średni i najgorszy wynik.</p>",
  "dane": "publiczny zbiór <b>breast_cancer</b> (sklearn) w kodzie startowym; <code>cv=5</code>, <code>random_state=0</code>.",
  "odpowiedz": "średnia i najgorsza trafność obu modeli (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Las ma średnio 0.963 wobec 0.917 dla jednego drzewa, a nawet jego najgorszy wynik (0.939) jest lepszy od średniej drzewa — głosowanie wielu drzew jest dokładniejsze i stabilniejsze.",
  "stopnie": {
   "1": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\n",
   "2": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import RandomForestClassifier\n\n# TODO: dla jednego drzewa i lasu 50 drzew (random_state=0): walidacja krzyżowa cv=5,\n#       wypisz średni i najgorszy wynik\nfor nazwa, model in [(\"jedno drzewo\", DecisionTreeClassifier(random_state=0)),\n                     (\"las 50 drzew\", RandomForestClassifier(n_estimators=50, random_state=0))]:\n    ___\n",
   "3": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import RandomForestClassifier\nfor nazwa, model in [(\"jedno drzewo\", DecisionTreeClassifier(random_state=0)),\n                     (\"las 50 drzew\", ___(n_estimators=50, random_state=0))]:\n    wyniki = ___(model, X, y, cv=5)\n    print(f\"{nazwa}: średnio {wyniki.mean():.3f}, najgorzej {wyniki.___():.3f}\")\n",
   "4": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import RandomForestClassifier\nfor nazwa, model in [(\"jedno drzewo\", DecisionTreeClassifier(random_state=0)),\n                     (\"las 50 drzew\", RandomForestClassifier(n_estimators=___, random_state=0))]:\n    # 5 wyników — po jednym na każdą część danych\n    wyniki = cross_val_score(model, X, y, cv=___)\n    # min() = najgorszy z 5 wyników\n    print(f\"{nazwa}: średnio {wyniki.___():.3f}, najgorzej {wyniki.min():.3f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-zespoly-03",
  "temat": "ml-zespoly",
  "title": "Boosting: ile drzew to za dużo?",
  "difficulty": "medium",
  "html": "<p>Boosting buduje drzewa jedno po drugim: każde kolejne poprawia błędy poprzednich. Lekarze chcą przewidywać postęp cukrzycy po roku (wskaźnik w punktach). Pytanie: czy dokładanie kolejnych drzew zawsze pomaga?</p><p>Porównaj błąd na nauce i na sprawdzianie dla 5, 20, 60 i 200 drzew.</p><p><b>Dane:</b> publiczny zbiór <b>diabetes</b> (sklearn, 442 pacjentów, 10 cech) w kodzie startowym; sprawdzian 25%, <code>random_state=0</code>; <code>learning_rate=0.1</code>, <code>max_depth=2</code>.</p><p><b>Odpowiedz:</b> MAE na nauce i na sprawdzianie dla każdej liczby drzew (1 miejsce) + jedno zdanie wniosku.</p>",
  "starter": "from sklearn.datasets import load_diabetes\nX, y = load_diabetes(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import GradientBoostingRegressor\nfrom sklearn.metrics import mean_absolute_error\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n\n# TODO: dla 5, 20, 60 i 200 drzew (learning_rate=0.1, max_depth=2, random_state=0):\n#       naucz i wypisz MAE na nauce i na sprawdzianie\nfor n in [5, 20, 60, 200]:\n    model = ___\n",
  "solution": "from sklearn.datasets import load_diabetes\nX, y = load_diabetes(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import GradientBoostingRegressor\nfrom sklearn.metrics import mean_absolute_error\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\nfor n in [5, 20, 60, 200]:\n    model = GradientBoostingRegressor(n_estimators=n, learning_rate=0.1, max_depth=2, random_state=0).fit(X_train, y_train)\n    print(f\"{n} drzew: MAE nauka {mean_absolute_error(y_train, model.predict(X_train)):.1f}, sprawdzian {mean_absolute_error(y_test, model.predict(X_test)):.1f}\")\n",
  "wynik": "5 drzew: MAE nauka 56.2, sprawdzian 50.6\n20 drzew: MAE nauka 42.8, sprawdzian 46.1\n60 drzew: MAE nauka 35.3, sprawdzian 46.2\n200 drzew: MAE nauka 25.8, sprawdzian 48.3\n",
  "kompendium": [
   "metoda-ml-przeglad-algorytmow-5",
   "pojecie-overfitting"
  ],
  "wykres": false,
  "sytuacja": "<p>Boosting buduje drzewa jedno po drugim: każde kolejne poprawia błędy poprzednich. Lekarze chcą przewidywać postęp cukrzycy po roku (wskaźnik w punktach). Pytanie: czy dokładanie kolejnych drzew zawsze pomaga?</p><p>Porównaj błąd na nauce i na sprawdzianie dla 5, 20, 60 i 200 drzew.</p>",
  "dane": "publiczny zbiór <b>diabetes</b> (sklearn, 442 pacjentów, 10 cech) w kodzie startowym; sprawdzian 25%, <code>random_state=0</code>; <code>learning_rate=0.1</code>, <code>max_depth=2</code>.",
  "odpowiedz": "MAE na nauce i na sprawdzianie dla każdej liczby drzew (1 miejsce) + jedno zdanie wniosku.",
  "wniosek": "Błąd na nauce spada cały czas (do 25.8), ale na sprawdzianie najlepiej jest przy 20 drzewach (46.1); przy 200 rośnie do 48.3 — za dużo drzew to przeuczenie, więc liczbę drzew trzeba dobrać.",
  "stopnie": {
   "1": "from sklearn.datasets import load_diabetes\nX, y = load_diabetes(return_X_y=True)\n\n",
   "2": "from sklearn.datasets import load_diabetes\nX, y = load_diabetes(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import GradientBoostingRegressor\nfrom sklearn.metrics import mean_absolute_error\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n\n# TODO: dla 5, 20, 60 i 200 drzew (learning_rate=0.1, max_depth=2, random_state=0):\n#       naucz i wypisz MAE na nauce i na sprawdzianie\nfor n in [5, 20, 60, 200]:\n    model = ___\n",
   "3": "from sklearn.datasets import load_diabetes\nX, y = load_diabetes(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import GradientBoostingRegressor\nfrom sklearn.metrics import mean_absolute_error\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\nfor n in [5, 20, 60, 200]:\n    model = GradientBoostingRegressor(n_estimators=___, learning_rate=0.1, max_depth=2, random_state=0).fit(X_train, y_train)\n    print(f\"{n} drzew: MAE nauka {mean_absolute_error(y_train, model.predict(___)):.1f}, sprawdzian {___(y_test, model.predict(X_test)):.1f}\")\n",
   "4": "from sklearn.datasets import load_diabetes\nX, y = load_diabetes(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import GradientBoostingRegressor\nfrom sklearn.metrics import mean_absolute_error\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\nfor n in [5, 20, 60, 200]:\n    # n_estimators = ile drzew po kolei; learning_rate = jak mocno każde poprawia poprzednie\n    model = ___(n_estimators=n, learning_rate=0.1, max_depth=2, random_state=0).fit(X_train, y_train)\n    # błąd na nauce (X_train) i na sprawdzianie (X_test)\n    print(f\"{n} drzew: MAE nauka {mean_absolute_error(y_train, model.predict(X_train)):.1f}, sprawdzian {mean_absolute_error(___, model.predict(X_test)):.1f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-zespoly-04",
  "temat": "ml-zespoly",
  "title": "Narada trzech modeli: głosowanie",
  "difficulty": "medium",
  "html": "<p>Masz trzy różne modele rozpoznające guzy. Kolega proponuje: niech głosują — albo zwykłą większością („hard”), albo uśredniając, jak bardzo każdy jest pewny („soft”). Czy narada zawsze bije najlepszego członka?</p><p>Porównaj trafność każdego modelu osobno i obu sposobów głosowania.</p><p><b>Dane:</b> publiczny zbiór <b>breast_cancer</b> (sklearn) w kodzie startowym; <code>cv=5</code>; modele: regresja logistyczna i kNN (ze skalowaniem), drzewo o głębokości 3; drzewo z <code>random_state=0</code>.</p><p><b>Odpowiedz:</b> trafność trzech modeli i dwóch głosowań (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import VotingClassifier\nskladniki = [\n    (\"logreg\", make_pipeline(StandardScaler(), LogisticRegression())),\n    (\"knn\", make_pipeline(StandardScaler(), KNeighborsClassifier())),\n    (\"drzewo\", DecisionTreeClassifier(max_depth=3, random_state=0)),\n]\n\n# TODO: średnia trafność (cv=5) każdego modelu osobno\nfor nazwa, model in skladniki:\n    ___\n\n# TODO: to samo dla głosowania \"hard\" i \"soft\"\n",
  "solution": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import VotingClassifier\nskladniki = [\n    (\"logreg\", make_pipeline(StandardScaler(), LogisticRegression())),\n    (\"knn\", make_pipeline(StandardScaler(), KNeighborsClassifier())),\n    (\"drzewo\", DecisionTreeClassifier(max_depth=3, random_state=0)),\n]\nfor nazwa, model in skladniki:\n    print(f\"{nazwa}: {cross_val_score(model, X, y, cv=5).mean():.3f}\")\nfor sposob in [\"hard\", \"soft\"]:\n    glos = VotingClassifier(skladniki, voting=sposob)\n    print(f\"głosowanie {sposob}: {cross_val_score(glos, X, y, cv=5).mean():.3f}\")\n",
  "wynik": "logreg: 0.981\nknn: 0.965\ndrzewo: 0.917\ngłosowanie hard: 0.972\ngłosowanie soft: 0.958\n",
  "kompendium": [
   "metoda-sklearn-narzedzia-leksykon-7"
  ],
  "wykres": false,
  "sytuacja": "<p>Masz trzy różne modele rozpoznające guzy. Kolega proponuje: niech głosują — albo zwykłą większością („hard”), albo uśredniając, jak bardzo każdy jest pewny („soft”). Czy narada zawsze bije najlepszego członka?</p><p>Porównaj trafność każdego modelu osobno i obu sposobów głosowania.</p>",
  "dane": "publiczny zbiór <b>breast_cancer</b> (sklearn) w kodzie startowym; <code>cv=5</code>; modele: regresja logistyczna i kNN (ze skalowaniem), drzewo o głębokości 3; drzewo z <code>random_state=0</code>.",
  "odpowiedz": "trafność trzech modeli i dwóch głosowań (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Głosowanie (0.972 i 0.958) jest dużo lepsze od drzewa (0.917), ale nie bije regresji logistycznej (0.981) — narada pomaga, gdy modele są podobnie dobre; gdy jeden wyraźnie wygrywa, słabsi go ciągną w dół.",
  "stopnie": {
   "1": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\n",
   "2": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import VotingClassifier\nskladniki = [\n    (\"logreg\", make_pipeline(StandardScaler(), LogisticRegression())),\n    (\"knn\", make_pipeline(StandardScaler(), KNeighborsClassifier())),\n    (\"drzewo\", DecisionTreeClassifier(max_depth=3, random_state=0)),\n]\n\n# TODO: średnia trafność (cv=5) każdego modelu osobno\nfor nazwa, model in skladniki:\n    ___\n\n# TODO: to samo dla głosowania \"hard\" i \"soft\"\n",
   "3": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import VotingClassifier\nskladniki = [\n    (\"logreg\", make_pipeline(StandardScaler(), LogisticRegression())),\n    (\"knn\", make_pipeline(StandardScaler(), KNeighborsClassifier())),\n    (\"drzewo\", DecisionTreeClassifier(max_depth=3, random_state=0)),\n]\nfor nazwa, model in skladniki:\n    print(f\"{nazwa}: {cross_val_score(model, X, y, cv=5).___():.3f}\")\nfor sposob in [\"hard\", ___]:\n    glos = ___(skladniki, voting=sposob)\n    print(f\"głosowanie {sposob}: {cross_val_score(glos, X, y, cv=5).mean():.3f}\")\n",
   "4": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import VotingClassifier\nskladniki = [\n    (\"logreg\", make_pipeline(StandardScaler(), LogisticRegression())),\n    (\"knn\", make_pipeline(StandardScaler(), KNeighborsClassifier())),\n    (\"drzewo\", DecisionTreeClassifier(max_depth=3, random_state=0)),\n]\n# skladniki to lista par (nazwa, model)\nfor nazwa, model in ___:\n    print(f\"{nazwa}: {cross_val_score(model, X, y, cv=5).mean():.3f}\")\nfor sposob in [\"hard\", \"soft\"]:\n    # voting=\"hard\" = większość głosów, \"soft\" = średnia z pewności (predict_proba)\n    glos = VotingClassifier(skladniki, voting=___)\n    print(f\"głosowanie {sposob}: {cross_val_score(___, X, y, cv=5).mean():.3f}\")\n"
  },
  "kartkaDodatek": {
   "cel": "<p><b>Co liczymy?</b> Decyzję narady trzech modeli dla jednego pacjenta — dwoma sposobami. „Hard”: każdy model głosuje 0 albo 1, wygrywa większość. „Soft”: uśredniasz szanse z modeli i porównujesz z 0.5.</p>",
   "tabela": {
    "naglowki": [
     "Model",
     "Szansa „łagodny”",
     "Głos (próg 0.5)"
    ],
    "wiersze": [
     [
      "A",
      "0.40",
      "0"
     ],
     [
      "B",
      "0.45",
      "0"
     ],
     [
      "C",
      "0.95",
      "1"
     ]
    ],
    "podpis": "przykładowy pacjent"
   },
   "kroki": [
    {
     "tytul": "Krok 1. Głosowanie „hard”",
     "opis": "<ol><li>Liczysz głosy na 1 i na 0.</li><li>Wygrywa większość.</li></ol>",
     "linie": [
      {
       "dz": "1",
       "odp": 1,
       "skad": "głosy na „łagodny”: tylko C"
      },
      {
       "dz": "1 + 1",
       "odp": 2,
       "skad": "głosy na „złośliwy”: A i B"
      }
     ],
     "znaczy": "Większość mówi 0 — „złośliwy”."
    },
    {
     "tytul": "Krok 2. Głosowanie „soft”",
     "opis": "<ol><li>Dodajesz szanse trzech modeli.</li><li>Dzielisz przez 3.</li><li>Średnia co najmniej 0.5 → decyzja 1.</li></ol>",
     "linie": [
      {
       "dz": "0.40 + 0.45 + 0.95",
       "odp": 1.8,
       "skad": "suma szans"
      },
      {
       "dz": "1.8 : 3",
       "odp": 0.6,
       "skad": "średnia szansa"
      }
     ],
     "znaczy": "Średnia 0.6 ≥ 0.5 → „łagodny”. A i B byli niepewni (blisko 0.5), C był bardzo pewny — i to przeważyło."
    }
   ],
   "wniosek": "<p>Ten sam pacjent, różne decyzje: „hard” liczy tylko głosy, „soft” bierze pod uwagę, jak bardzo każdy model jest pewny.</p>",
   "dalej": "<p><b>Co robi się zaraz potem:</b> „soft” wymaga modeli z <code>predict_proba</code>; zamiast zwykłej średniej można też nauczyć model, który sam waży członków narady (<code>StackingClassifier</code>).</p>"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-zespoly-05",
  "temat": "ml-zespoly",
  "title": "Czy las zauważy cechę-oszusta?",
  "difficulty": "medium",
  "html": "<p>Do trzech prawdziwych pomiarów wina dopisujesz kolumnę z czystym przypadkiem. Ważność „z drzew” liczy, jak często cecha była używana w pytaniach — a drzewa czasem zadają pytania także o przypadkowe liczby. Ważność „permutacyjna” sprawdza coś innego: o ile spada trafność, gdy pomieszasz wartości danej cechy na sprawdzianie.</p><p>Jaką ważność dostaje kolumna losowa w obu metodach?</p><p><b>Dane:</b> zbiór <b>wine</b> (sklearn; kolumny <code>alcohol</code>, <code>flavanoids</code>, <code>color_intensity</code> + <code>losowa</code>) w kodzie startowym; sprawdzian 30% ze <code>stratify</code>, <code>random_state=0</code>; permutacja 10 razy.</p><p><b>Odpowiedz:</b> tabela ważności obu metod (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nimport pandas as pd\nfrom sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True, as_frame=True)\nX = X[[\"alcohol\", \"flavanoids\", \"color_intensity\"]].copy()\nX[\"losowa\"] = np.random.default_rng(0).normal(size=len(X))\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.inspection import permutation_importance\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nlas = RandomForestClassifier(n_estimators=100, random_state=0).fit(X_train, y_train)\n\n# TODO: ważność permutacyjna na SPRAWDZIANIE (10 powtórzeń, random_state=0)\nperm = ___\n\n# TODO: tabela: kolumna z_drzew (feature_importances_) i permutacja (importances_mean), indeks = nazwy cech\n",
  "solution": "import numpy as np\nimport pandas as pd\nfrom sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True, as_frame=True)\nX = X[[\"alcohol\", \"flavanoids\", \"color_intensity\"]].copy()\nX[\"losowa\"] = np.random.default_rng(0).normal(size=len(X))\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.inspection import permutation_importance\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nlas = RandomForestClassifier(n_estimators=100, random_state=0).fit(X_train, y_train)\nperm = permutation_importance(las, X_test, y_test, n_repeats=10, random_state=0)\ntabela = pd.DataFrame({\"z_drzew\": las.feature_importances_, \"permutacja\": perm.importances_mean}, index=X.columns)\nprint(tabela.round(3))\n",
  "wynik": "                 z_drzew  permutacja\nalcohol            0.245       0.169\nflavanoids         0.413       0.289\ncolor_intensity    0.310       0.220\nlosowa             0.032      -0.020\n",
  "kompendium": [
   "metoda-ml-n-permutation-importance",
   "metoda-ml-przeglad-algorytmow-4"
  ],
  "wykres": false,
  "sytuacja": "<p>Do trzech prawdziwych pomiarów wina dopisujesz kolumnę z czystym przypadkiem. Ważność „z drzew” liczy, jak często cecha była używana w pytaniach — a drzewa czasem zadają pytania także o przypadkowe liczby. Ważność „permutacyjna” sprawdza coś innego: o ile spada trafność, gdy pomieszasz wartości danej cechy na sprawdzianie.</p><p>Jaką ważność dostaje kolumna losowa w obu metodach?</p>",
  "dane": "zbiór <b>wine</b> (sklearn; kolumny <code>alcohol</code>, <code>flavanoids</code>, <code>color_intensity</code> + <code>losowa</code>) w kodzie startowym; sprawdzian 30% ze <code>stratify</code>, <code>random_state=0</code>; permutacja 10 razy.",
  "odpowiedz": "tabela ważności obu metod (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Z drzew kolumna losowa dostaje 0.032 (mało, ale nie zero), a permutacja daje jej -0.020, czyli „nic” — pomieszanie jej nie psuje trafności; najważniejsze w obu metodach są flavanoidy (0.413 i 0.289).",
  "stopnie": {
   "1": "import numpy as np\nimport pandas as pd\nfrom sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True, as_frame=True)\nX = X[[\"alcohol\", \"flavanoids\", \"color_intensity\"]].copy()\nX[\"losowa\"] = np.random.default_rng(0).normal(size=len(X))\n\n",
   "2": "import numpy as np\nimport pandas as pd\nfrom sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True, as_frame=True)\nX = X[[\"alcohol\", \"flavanoids\", \"color_intensity\"]].copy()\nX[\"losowa\"] = np.random.default_rng(0).normal(size=len(X))\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.inspection import permutation_importance\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nlas = RandomForestClassifier(n_estimators=100, random_state=0).fit(X_train, y_train)\n\n# TODO: ważność permutacyjna na SPRAWDZIANIE (10 powtórzeń, random_state=0)\nperm = ___\n\n# TODO: tabela: kolumna z_drzew (feature_importances_) i permutacja (importances_mean), indeks = nazwy cech\n",
   "3": "import numpy as np\nimport pandas as pd\nfrom sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True, as_frame=True)\nX = X[[\"alcohol\", \"flavanoids\", \"color_intensity\"]].copy()\nX[\"losowa\"] = np.random.default_rng(0).normal(size=len(X))\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.inspection import permutation_importance\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nlas = RandomForestClassifier(n_estimators=100, random_state=0).fit(X_train, y_train)\nperm = ___(las, X_test, y_test, n_repeats=10, random_state=0)\ntabela = pd.DataFrame({\"z_drzew\": las.___, \"permutacja\": perm.importances_mean}, index=X.___)\nprint(tabela.round(3))\n",
   "4": "import numpy as np\nimport pandas as pd\nfrom sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True, as_frame=True)\nX = X[[\"alcohol\", \"flavanoids\", \"color_intensity\"]].copy()\nX[\"losowa\"] = np.random.default_rng(0).normal(size=len(X))\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.inspection import permutation_importance\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nlas = RandomForestClassifier(n_estimators=100, random_state=0).fit(X_train, y_train)\n# n_repeats = ile razy mieszać każdą cechę (wynik to średnia)\nperm = permutation_importance(las, ___, y_test, n_repeats=10, random_state=0)\n# importances_mean = średni spadek trafności po pomieszaniu\ntabela = pd.DataFrame({\"z_drzew\": las.feature_importances_, \"permutacja\": perm.___}, index=X.columns)\nprint(tabela.round(___))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-zespoly-06",
  "temat": "ml-zespoly",
  "title": "Titanic: braki w wieku a boosting",
  "difficulty": "hard",
  "html": "<p>Przewidujesz, kto przeżył katastrofę Titanica. U wielu pasażerów brakuje wieku. Zwykły las losowy nie przyjmie pustych pól — trzeba je czymś uzupełnić. Boosting w wersji „histogramowej” radzi sobie z brakami sam: przy każdym pytaniu decyduje, w którą stronę wysłać pasażerów bez wieku.</p><p>Ile jest braków i który sposób wypada lepiej w walidacji krzyżowej?</p><p><b>Dane:</b> publiczny zbiór <b>Titanic</b> (<code>pd.read_csv(\"titanic.csv\")</code>; cechy <code>Pclass</code>, <code>Age</code>, <code>SibSp</code>, <code>Parch</code>, <code>Fare</code> + <code>kobieta</code> 0/1 z kolumny <code>Sex</code>); <code>cv=5</code>; las: braki uzupełnione medianą, 100 drzew; boosting: <code>max_iter=100</code>; oba z <code>random_state=0</code>.</p><p><b>Odpowiedz:</b> liczba braków wieku i średnia trafność obu modeli (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\n\npasazerowie = pd.read_csv(\"titanic.csv\")\nX = pasazerowie[[\"Pclass\", \"Age\", \"SibSp\", \"Parch\", \"Fare\"]].copy()\n# TODO: kolumna kobieta = 1, gdy Sex == \"female\"\nX[\"kobieta\"] = ___\ny = pasazerowie[\"Survived\"]\n\n# TODO: policz braki w Age\n# TODO: HistGradientBoostingClassifier (max_iter=100, random_state=0) — walidacja cv=5\n# TODO: potok: SimpleImputer(median) + las 100 drzew (random_state=0) — walidacja cv=5\n",
  "solution": "import pandas as pd\n\npasazerowie = pd.read_csv(\"titanic.csv\")\nX = pasazerowie[[\"Pclass\", \"Age\", \"SibSp\", \"Parch\", \"Fare\"]].copy()\nX[\"kobieta\"] = (pasazerowie[\"Sex\"] == \"female\").astype(int)\ny = pasazerowie[\"Survived\"]\nprint(\"Braki wieku:\", X[\"Age\"].isna().sum())\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.ensemble import HistGradientBoostingClassifier, RandomForestClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.impute import SimpleImputer\nhgb = HistGradientBoostingClassifier(max_iter=100, random_state=0)\nprint(f\"HistGradientBoosting (braki zostają): {cross_val_score(hgb, X, y, cv=5).mean():.3f}\")\nlas = make_pipeline(SimpleImputer(strategy=\"median\"), RandomForestClassifier(n_estimators=100, random_state=0))\nprint(f\"Las + uzupełnianie medianą:          {cross_val_score(las, X, y, cv=5).mean():.3f}\")\n",
  "wynik": "Braki wieku: 177\nHistGradientBoosting (braki zostają): 0.827\nLas + uzupełnianie medianą:          0.809\n",
  "kompendium": [
   "metoda-ml-hist-gb",
   "metoda-ml-imputer"
  ],
  "wykres": false,
  "sytuacja": "<p>Przewidujesz, kto przeżył katastrofę Titanica. U wielu pasażerów brakuje wieku. Zwykły las losowy nie przyjmie pustych pól — trzeba je czymś uzupełnić. Boosting w wersji „histogramowej” radzi sobie z brakami sam: przy każdym pytaniu decyduje, w którą stronę wysłać pasażerów bez wieku.</p><p>Ile jest braków i który sposób wypada lepiej w walidacji krzyżowej?</p>",
  "dane": "publiczny zbiór <b>Titanic</b> (<code>pd.read_csv(\"titanic.csv\")</code>; cechy <code>Pclass</code>, <code>Age</code>, <code>SibSp</code>, <code>Parch</code>, <code>Fare</code> + <code>kobieta</code> 0/1 z kolumny <code>Sex</code>); <code>cv=5</code>; las: braki uzupełnione medianą, 100 drzew; boosting: <code>max_iter=100</code>; oba z <code>random_state=0</code>.",
  "odpowiedz": "liczba braków wieku i średnia trafność obu modeli (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Wieku brakuje u 177 pasażerów; boosting, który sam obsługuje braki, ma 0.827, a las z medianą 0.809 — nie trzeba zgadywać wieku, a wynik jest nawet trochę lepszy.",
  "stopnie": {
   "1": "import pandas as pd\n\n",
   "2": "import pandas as pd\n\npasazerowie = pd.read_csv(\"titanic.csv\")\nX = pasazerowie[[\"Pclass\", \"Age\", \"SibSp\", \"Parch\", \"Fare\"]].copy()\n# TODO: kolumna kobieta = 1, gdy Sex == \"female\"\nX[\"kobieta\"] = ___\ny = pasazerowie[\"Survived\"]\n\n# TODO: policz braki w Age\n# TODO: HistGradientBoostingClassifier (max_iter=100, random_state=0) — walidacja cv=5\n# TODO: potok: SimpleImputer(median) + las 100 drzew (random_state=0) — walidacja cv=5\n",
   "3": "import pandas as pd\n\npasazerowie = pd.read_csv(\"titanic.csv\")\nX = pasazerowie[[\"Pclass\", \"Age\", \"SibSp\", \"Parch\", \"Fare\"]].copy()\nX[\"kobieta\"] = (pasazerowie[\"Sex\"] == ___).astype(int)\ny = pasazerowie[\"Survived\"]\nprint(\"Braki wieku:\", X[\"Age\"].___().sum())\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.ensemble import HistGradientBoostingClassifier, RandomForestClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.impute import SimpleImputer\nhgb = ___(max_iter=100, random_state=0)\nprint(f\"HistGradientBoosting (braki zostają): {cross_val_score(hgb, X, y, cv=5).mean():.3f}\")\nlas = make_pipeline(SimpleImputer(strategy=___), RandomForestClassifier(n_estimators=100, random_state=0))\nprint(f\"Las + uzupełnianie medianą:          {cross_val_score(las, X, y, cv=5).mean():.3f}\")\n",
   "4": "import pandas as pd\n\npasazerowie = pd.read_csv(\"titanic.csv\")\nX = pasazerowie[[\"Pclass\", \"Age\", \"SibSp\", \"Parch\", \"Fare\"]].copy()\n# porównanie daje True/False; astype(int) zamienia na 1/0\nX[\"kobieta\"] = (pasazerowie[\"Sex\"] == \"female\").___(int)\ny = pasazerowie[\"Survived\"]\n# isna() = True tam, gdzie brak; sum() liczy True\nprint(\"Braki wieku:\", X[\"Age\"].isna().___())\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.ensemble import HistGradientBoostingClassifier, RandomForestClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.impute import SimpleImputer\n# max_iter = liczba drzew w boostingu\nhgb = HistGradientBoostingClassifier(max_iter=___, random_state=0)\nprint(f\"HistGradientBoosting (braki zostają): {cross_val_score(hgb, X, y, cv=5).mean():.3f}\")\n# najpierw uzupełnij braki, potem las\nlas = ___(SimpleImputer(strategy=\"median\"), RandomForestClassifier(n_estimators=100, random_state=0))\nprint(f\"Las + uzupełnianie medianą:          {cross_val_score(las, X, y, cv=5).mean():.3f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-zespoly-07",
  "temat": "ml-zespoly",
  "title": "Bagging i boosting na księżycach",
  "difficulty": "hard",
  "html": "<p>Dwie klasy punktów układają się w dwa zachodzące na siebie półksiężyce. Są dwa sposoby łączenia drzew: <b>bagging</b> uśrednia wiele głębokich drzew, żeby uspokoić ich „nerwowość”; <b>boosting</b> łączy wiele bardzo prostych drzew (jedno pytanie każde), z których każde poprawia błędy poprzednich.</p><p>Ile zyskuje każda metoda w porównaniu z pojedynczym drzewem tego samego rodzaju?</p><p><b>Dane:</b> dane <code>X</code>, <code>y</code> z <code>make_moons</code> (300 punktów, szum 0.3) w kodzie startowym; <code>cv=5</code>; po 50 drzew; wszystkie modele z <code>random_state=0</code>.</p><p><b>Odpowiedz:</b> średnia trafność czterech modeli (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "from sklearn.datasets import make_moons\nX, y = make_moons(n_samples=300, noise=0.3, random_state=0)\n\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import BaggingClassifier, AdaBoostClassifier\n\n# TODO: słownik czterech modeli: głębokie drzewo, bagging 50 głębokich drzew,\n#       drzewo o głębokości 1, AdaBoost 50 drzew o głębokości 1; random_state=0\nmodele = ___\n\n# TODO: średnia trafność (cv=5) każdego modelu\n",
  "solution": "from sklearn.datasets import make_moons\nX, y = make_moons(n_samples=300, noise=0.3, random_state=0)\n\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import BaggingClassifier, AdaBoostClassifier\nmodele = {\n    \"jedno głębokie drzewo\": DecisionTreeClassifier(random_state=0),\n    \"bagging 50 głębokich drzew\": BaggingClassifier(DecisionTreeClassifier(), n_estimators=50, random_state=0),\n    \"jedno płytkie drzewo\": DecisionTreeClassifier(max_depth=1, random_state=0),\n    \"AdaBoost 50 płytkich drzew\": AdaBoostClassifier(DecisionTreeClassifier(max_depth=1), n_estimators=50, random_state=0),\n}\nfor nazwa, model in modele.items():\n    print(f\"{nazwa}: {cross_val_score(model, X, y, cv=5).mean():.3f}\")\n",
  "wynik": "jedno głębokie drzewo: 0.903\nbagging 50 głębokich drzew: 0.920\njedno płytkie drzewo: 0.780\nAdaBoost 50 płytkich drzew: 0.890\n",
  "kompendium": [
   "metoda-ml-bagging",
   "metoda-ml-adaboost",
   "metoda-ml-bagging-boosting"
  ],
  "wykres": false,
  "sytuacja": "<p>Dwie klasy punktów układają się w dwa zachodzące na siebie półksiężyce. Są dwa sposoby łączenia drzew: <b>bagging</b> uśrednia wiele głębokich drzew, żeby uspokoić ich „nerwowość”; <b>boosting</b> łączy wiele bardzo prostych drzew (jedno pytanie każde), z których każde poprawia błędy poprzednich.</p><p>Ile zyskuje każda metoda w porównaniu z pojedynczym drzewem tego samego rodzaju?</p>",
  "dane": "dane <code>X</code>, <code>y</code> z <code>make_moons</code> (300 punktów, szum 0.3) w kodzie startowym; <code>cv=5</code>; po 50 drzew; wszystkie modele z <code>random_state=0</code>.",
  "odpowiedz": "średnia trafność czterech modeli (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Bagging poprawia głębokie drzewo nieznacznie (0.903 → 0.920), a boosting robi z bardzo słabego drzewa-jednego-pytania (0.780) dobry model (0.890) — bagging uspokaja silne modele, boosting wzmacnia słabe.",
  "stopnie": {
   "1": "from sklearn.datasets import make_moons\nX, y = make_moons(n_samples=300, noise=0.3, random_state=0)\n\n",
   "2": "from sklearn.datasets import make_moons\nX, y = make_moons(n_samples=300, noise=0.3, random_state=0)\n\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import BaggingClassifier, AdaBoostClassifier\n\n# TODO: słownik czterech modeli: głębokie drzewo, bagging 50 głębokich drzew,\n#       drzewo o głębokości 1, AdaBoost 50 drzew o głębokości 1; random_state=0\nmodele = ___\n\n# TODO: średnia trafność (cv=5) każdego modelu\n",
   "3": "from sklearn.datasets import make_moons\nX, y = make_moons(n_samples=300, noise=0.3, random_state=0)\n\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import BaggingClassifier, AdaBoostClassifier\nmodele = {\n    \"jedno głębokie drzewo\": DecisionTreeClassifier(random_state=0),\n    \"bagging 50 głębokich drzew\": ___(DecisionTreeClassifier(), n_estimators=50, random_state=0),\n    \"jedno płytkie drzewo\": DecisionTreeClassifier(max_depth=___, random_state=0),\n    \"AdaBoost 50 płytkich drzew\": ___(DecisionTreeClassifier(max_depth=1), n_estimators=50, random_state=0),\n}\nfor nazwa, model in modele.items():\n    print(f\"{nazwa}: {cross_val_score(model, X, y, cv=5).mean():.3f}\")\n",
   "4": "from sklearn.datasets import make_moons\nX, y = make_moons(n_samples=300, noise=0.3, random_state=0)\n\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import BaggingClassifier, AdaBoostClassifier\nmodele = {\n    \"jedno głębokie drzewo\": DecisionTreeClassifier(random_state=0),\n    # pierwszy argument = jaki model powielać; n_estimators = ile kopii\n    \"bagging 50 głębokich drzew\": BaggingClassifier(DecisionTreeClassifier(), n_estimators=___, random_state=0),\n    # max_depth=1 = drzewo z jednym pytaniem („pieniek”)\n    \"jedno płytkie drzewo\": DecisionTreeClassifier(max_depth=1, random_state=0),\n    \"AdaBoost 50 płytkich drzew\": AdaBoostClassifier(DecisionTreeClassifier(max_depth=___), n_estimators=50, random_state=0),\n}\nfor nazwa, model in modele.___():\n    print(f\"{nazwa}: {cross_val_score(model, X, y, cv=___).mean():.3f}\")\n"
  }
 }
]);
