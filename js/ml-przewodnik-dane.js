// TREŚĆ przewodnika „Uczenie maszynowe” (zakładka Kompendium, góra działu ML) — same DANE, bez logiki.
// Kolory w gotowych rysunkach (svg) = wartości ze wspólnej palety js/lab-kolory.js (LAB_KOLORY) — zmieniasz paletę, zmień też tu.
// Silnik: js/ml-przewodnik.js. Plik celowo w js/ (nie data/): generuj_manifest.py wczytuje data/*.js jako komórki.
// Wszystkie liczby policzone w sklearn 1.4.2 (skrypt: /tmp/claude-0/mlA/liczby.py):
//   breast_cancer — train_test_split(test_size=0.25, random_state=42, stratify=y); diabetes — (0.25, random_state=42);
//   wine — (0.25, random_state=42, stratify=y).
// Odnośniki w tekstach (silnik zamienia je na chipy):
//   {{id-wpisu|tekst}}      → istniejące hasło (otwiera się w nakładce; nieznane id = chip „wkrótce”)
//   {{w:widok|tekst}}       → inny widok przewodnika (#ml/widok, np. w:karta/drzewo, w:mapa/3)
//   {{lab:zywe/ID|tekst}}   → Laboratorium (Żywe wzory, narzędzie gotowe); {{lab:piaskownica|tekst}}
//   {{labw|tekst}}          → narzędzie Laboratorium jeszcze niegotowe (chip „wkrótce”)
//   {{brak|tekst}}          → hasła jeszcze nie ma (chip „wkrótce”)
// Karty modeli: obiekty w KARTY (gotowa: true + pola jak w „reglin”). Suwak typu 'siatka' (etap B) = prekomputowana siatka
// 1–2 parametrów (liczby: /tmp/claude-0/mlB/liczby.py → suwaki.json; ten sam podział danych co wyżej, k-means / PCA: wine).
window.ML_PRZEWODNIK = {

  widoki: [
    { w: 'mapa', label: '🗺 Mapa pracy', pod: '8 kroków projektu ML' },
    { w: 'projekt', label: '📘 Przykład projektu', pod: '8 kroków na jednym przypadku' },
    { w: 'pilot', label: '🎮 Jeden pilot', pod: 'fit · predict · score' },
    { w: 'sciaga', label: '🧭 Ściąga wyboru', pod: 'który model, która metryka' },
    { w: 'karty', label: '🃏 Karty modeli', pod: 'każda w tym samym układzie', karty: true },
    { w: 'metryki', label: '📏 Metryki', pod: 'jak czytać wynik' },
    { w: 'pulapki', label: '⚠ Pułapki przekrojowe', pod: 'dotyczą każdego modelu' },
    { w: 'szuflady', label: '🗄 Mapa szuflad sklearn', pod: 'gdzie co leży + gotowy import' },
    { w: 'sciezka', label: '🪜 Ścieżka nauki', pod: '8 etapów tematycznych' },
  ],

  // ===================== MAPA =====================
  mapa: {
    tytul: 'Mapa pracy z uczeniem maszynowym — 8 kroków projektu ML',
    pod: 'Każdy projekt ML przechodzi tę samą drogę — niezależnie od modelu. Kliknij krok: zobaczysz, co w nim robisz, jedną linijkę sklearn, na którym etapie ścieżki nauki się pojawia i co pójdzie źle, jeśli go pominiesz. To kroki samego modelu ML — szersza droga „Od pytania do decyzji” (Zacznij tutaj) ma ich 9.',
    kroki: [
      { n: 'Pytanie', k: 'co przewidujesz?', co: 'Zanim dotkniesz kodu: <b>co chcesz przewidzieć?</b> Liczbę (cena, czas dostawy) → <b>regresja</b>. Kategorię (kupi / nie kupi, złośliwy / łagodny) → <b>klasyfikacja</b>. Nie masz odpowiedzi, szukasz podobnych grup → <b>klasteryzacja</b>.',
        kod: '# decyzja, nie kod — od niej zależy model i metryka',
        wp: '{{pojecie-uczenie-nadzorowane|typy uczenia}} {{pojecie-regresja|regresja}} {{pojecie-klasyfikacja|klasyfikacja}} {{pojecie-klasteryzacja|klasteryzacja}}',
        pu: 'Bez jasnego pytania nie wiesz, którą metryką mierzyć sukces — a wtedy każdy wynik „wygląda dobrze”.', dalej: '{{w:sciaga|🧭 Ściąga wyboru}}' },
      { n: 'Dane X, y', k: 'cechy i cel', co: '<b>X</b> — tabela cech (to, co wiesz przed decyzją). <b>y</b> — kolumna celu (to, co chcesz przewidzieć). Wcześniej dane trzeba oczyścić — to robota z pandas.',
        kod: 'X = df.drop(columns="cena")\ny = df["cena"]',
        wp: '{{metoda-slownik-cechy-1|X}} {{metoda-slownik-cechy-2|y}} {{pojecie-cecha|cecha}} {{pojecie-target|cel (target)}} {{metoda-pandas-leksykon-dodatkowe-11|df.drop(…) → X}}',
        pu: 'Cel (albo coś, co znasz dopiero po fakcie) zostawiony w X = model „oszukuje” i świetny wynik nic nie znaczy.', dalej: '{{lab:piaskownica|Piaskownica — oczyść dane}}' },
      { n: 'Podział', k: 'trening / test', co: 'Odkładasz część danych „do szuflady” — model ich nie zobaczy przy nauce. Na nich sprawdzisz, czy umie przewidywać nowe przypadki, a nie tylko pamięta stare.',
        kod: 'X_train, X_test, y_train, y_test = train_test_split(\n    X, y, test_size=0.25, random_state=42, stratify=y)',
        wp: '{{metoda-ml-generalizacja-cv-leakage-api-1|train_test_split}} {{sp-stratify|stratify}} {{sp-random-state|random_state}} {{sp-test-size|test_size}}',
        pu: 'Ocena na danych treningowych daje za ładny wynik — drzewo bez limitu ma tam 1,000, a na teście 0,923.', dalej: '' },
      { n: 'Przygotowanie', k: 'skalowanie, kodowanie', co: 'Modele chcą liczb w podobnej skali: <b>skalowanie</b> (StandardScaler), <b>kodowanie kategorii</b> na liczby (OneHotEncoder), <b>uzupełnianie braków</b> (SimpleImputer). Najlepiej w Pipeline.',
        kod: 'model = make_pipeline(StandardScaler(), LogisticRegression())',
        wp: '{{metoda-ml-generalizacja-cv-leakage-api-2|StandardScaler}} {{metoda-ml-onehot|OneHotEncoder}} {{metoda-ml-imputer|SimpleImputer}} {{metoda-ml-breast-cancer-klasyfikacja-api-2|Pipeline}}',
        pu: 'Skaler dopasowany na całych danych przed podziałem „podgląda” test — wyciek danych. Pipeline pilnuje tego sam.', dalej: '{{w:pilot|🎮 Jeden pilot}}' },
      { n: 'Model', k: 'wybór i fit', co: 'Wybierasz model (ściąga wyboru podpowie kandydatów) i uczysz go na treningu jedną linijką. Każdy model obsługuje się tak samo — zmienia się tylko „silnik”.',
        kod: 'model = DecisionTreeClassifier(max_depth=3, random_state=42)\nmodel.fit(X_train, y_train)',
        wp: '{{metoda-ml-podstawowe-pojecia-api-1|model.fit}} {{metoda-ml-podstawowe-pojecia-api-2|model.predict}} {{pojecie-model|model}}',
        pu: 'Zaczynanie od najbardziej skomplikowanego modelu. Najpierw prosty — jeśli wygrywa (jak regresja logistyczna 0,986 vs drzewo 0,944), nie potrzebujesz trudniejszego.', dalej: '{{w:karty|🃏 Karty modeli}}' },
      { n: 'Ocena', k: 'metryki na teście', co: 'Sprawdzasz na teście, jak dobrze model przewiduje — metryką dobraną do pytania z kroku 1. Do tego walidacja krzyżowa: czy wynik jest stabilny, czy to szczęście podziału.',
        kod: 'y_pred = model.predict(X_test)\nprint(model.score(X_test, y_test))\ncross_val_score(model, X, y, cv=5)',
        wp: '{{lex-ml-k-metryki-reg|MAE / RMSE / R²}} {{lex-ml-k-metryki-klas|accuracy / precision / recall}} {{pojecie-macierz-pomylek|macierz pomyłek}} {{pojecie-walidacja-krzyzowa|walidacja krzyżowa}}',
        pu: 'Accuracy przy niezbalansowanych klasach kłamie — patrz recall i F1.', dalej: '{{w:metryki|📏 Metryki}} {{lab:zywe/metoda-ml-klasyfikacja-poglebienie-2|Żywe wzory → Macierz pomyłek i próg}}' },
      { n: 'Strojenie', k: 'lepsze parametry', co: 'Szukasz lepszych ustawień pokręteł (np. max_depth, alpha, C). GridSearchCV sprawdza siatkę wartości walidacją krzyżową — tylko na treningu.',
        kod: 'szukaj = GridSearchCV(model, {"max_depth": [2, 3, 4, 5]}, cv=5)\nszukaj.fit(X_train, y_train)\nszukaj.best_params_',
        wp: '{{metoda-sklearn-narzedzia-leksykon-11|GridSearchCV}} {{metoda-ml-validation-curve|validation_curve}} {{metoda-ml-randomized-search|RandomizedSearchCV}} {{pojecie-hiperparametr|hiperparametr}}',
        pu: 'Dobieranie parametrów „pod test” — test przestaje być uczciwy. Test sprawdzasz raz, na sam koniec.', dalej: '{{lab:ml|Laboratorium → Warsztat ML}}' },
      { n: 'Decyzja', k: 'czy to wystarczy?', co: 'Porównujesz z modelem bazowym („zgaduj najczęstsze”), tłumaczysz wynik na język biznesu (ile pomyłek, jakich, ile kosztują) i decydujesz: wdrażamy, poprawiamy dane czy zmieniamy model.',
        kod: 'DummyClassifier(strategy="most_frequent").fit(X_train, y_train).score(X_test, y_test)',
        wp: '{{metoda-ml-dummy-classifier|DummyClassifier}} {{metoda-sklearn-narzedzia-leksykon-13|DummyRegressor}} {{metoda-slownik-idiomy-regresja-3|zawsze porównuj z baseline}} {{metoda-ml-regresja-poglebienie-2|interpretacja współczynników}}',
        pu: 'Bez porównania nie wiesz, czy wynik jest dobry. Tu „zawsze mów łagodny” daje 0,629 — więc 0,944 drzewa to realny zysk. Przy innych danych zgadywanie bywa bliskie wyniku modelu.', dalej: '' },
    ],
  },

  // ===================== PRZYKŁAD PROJEKTU =====================
  projekt: {
    tytul: 'Przykład projektu: czy guz jest złośliwy?',
    pod: 'Jeden kompletny przypadek przeprowadzony przez 8 kroków mapy. Każdy krok: co robimy → kod → prawdziwy wynik → wniosek. Dane: breast_cancer (569 badań, 30 cech z obrazu komórek).',
    kroki: [
      { n: 'Pytanie', co: 'Chcemy przewidzieć <b>kategorię</b>: złośliwy (0) czy łagodny (1) → <b>klasyfikacja</b>. Ważne od razu: pomyłki nie kosztują tyle samo. Przeoczony złośliwy guz jest dużo gorszy niż fałszywy alarm — więc oprócz trafności będziemy patrzeć, <b>ilu złośliwych model przeoczył</b>.', kod: '# klasyfikacja: 0 = złośliwy, 1 = łagodny\n# najgorsza pomyłka: złośliwy uznany za łagodny', wy: '', wn: 'Pytanie wyznacza metrykę: accuracy + recall dla złośliwych.' },
      { n: 'Dane X, y', co: 'X to 30 liczb opisujących komórki z obrazu (promień, tekstura, gładkość…), y to diagnoza.', kod: 'from sklearn.datasets import load_breast_cancer\nimport numpy as np\nX, y = load_breast_cancer(return_X_y=True)\nprint(X.shape, np.bincount(y))', wy: '(569, 30) [212 357]', wn: '569 badań, 212 złośliwych i 357 łagodnych — klasy nierówne, więc przy podziale użyjemy stratify.' },
      { n: 'Podział', co: 'Odkładamy 25% do testu. <code>stratify=y</code> pilnuje, żeby w obu częściach była ta sama proporcja złośliwych.', kod: 'from sklearn.model_selection import train_test_split\nX_train, X_test, y_train, y_test = train_test_split(\n    X, y, test_size=0.25, random_state=42, stratify=y)\nprint(len(X_train), len(X_test), np.bincount(y_test))', wy: '426 143 [53 90]', wn: 'W teście jest 53 złośliwych i 90 łagodnych — na nich sprawdzimy model, którego nigdy przy nauce nie zobaczy.' },
      { n: 'Przygotowanie', co: 'Cechy mają bardzo różne skale (promień ~10–30, gładkość ~0,05–0,16). Regresja logistyczna lubi podobne skale → <b>StandardScaler w Pipeline</b>, żeby skaler uczył się tylko na treningu.', kod: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nmodel = make_pipeline(StandardScaler(), LogisticRegression())', wy: '', wn: 'Jeden obiekt: przygotowanie + model. Brak ryzyka wycieku danych.' },
      { n: 'Model', co: 'Zaczynamy od prostego modelu — regresji logistycznej. (Dla porównania drzewo z karty: 0,944.)', kod: 'model.fit(X_train, y_train)\nprint(round(model.score(X_test, y_test), 3))', wy: '0.986', wn: '98,6% trafień na teście — prosty model wygrywa z drzewem (0,944). Nie trzeba od razu sięgać po trudniejsze.' },
      { n: 'Ocena', co: 'Sama trafność to za mało — sprawdzamy, <b>jakie</b> pomyłki. Macierz pomyłek: wiersze = prawda, kolumny = przewidywanie. Do tego walidacja krzyżowa: czy wynik nie jest szczęściem jednego podziału.', kod: 'from sklearn.metrics import confusion_matrix, recall_score\nfrom sklearn.model_selection import cross_val_score\ny_pred = model.predict(X_test)\nprint(confusion_matrix(y_test, y_pred))\nprint(round(recall_score(y_test, y_pred, pos_label=0), 3))\nwyn = cross_val_score(model, X_train, y_train, cv=5)\nprint(wyn.round(3), round(wyn.mean(), 3), round(wyn.std(), 3))', wy: '[[52  1]\n [ 1 89]]\n0.981\n[0.977 0.976 0.953 0.965 0.976] 0.969 0.009', wn: 'Z 53 złośliwych model przeoczył <b>1</b> (recall 0,981) i dał 1 fałszywy alarm. W walidacji krzyżowej średnio 0,969 ± 0,009 — wynik stabilny, nie przypadek. Jak czytać te 4 pola → {{w:metryki|📏 Metryki}}' },
      { n: 'Strojenie', co: 'Szukamy siły regularyzacji <code>alpha</code> (większe alpha = prostszy model; w starszym sklearn to <code>C</code> = 1 / alpha). GridSearchCV sprawdza każdą wartość walidacją krzyżową — <b>tylko na treningu</b>.', kod: 'from sklearn.model_selection import GridSearchCV\nsiatka = {"logisticregression__alpha": [100, 10, 1, 0.1]}\nszukaj = GridSearchCV(model, siatka, cv=5).fit(X_train, y_train)\nprint(szukaj.best_params_, round(szukaj.best_score_, 3))\nprint(round(szukaj.score(X_test, y_test), 3))', wy: "{'logisticregression__alpha': 10} 0.977\n0.979", wn: 'Walidacja wybrała alpha=10 (0,977 vs 0,969 dla domyślnego alpha=1). Na teście wyszło 0,979 — <b>trochę mniej</b> niż 0,986. To uczciwy wynik: różnica to 1 guz, a wybór oparty na walidacji jest pewniejszy niż „podglądanie” testu. Nie wracamy zmieniać alpha pod test.' },
      { n: 'Decyzja', co: 'Porównujemy z modelem bazowym i tłumaczymy na język decyzji.', kod: 'from sklearn.dummy import DummyClassifier\nbaza = DummyClassifier(strategy="most_frequent").fit(X_train, y_train)\nprint(round(baza.score(X_test, y_test), 3))\nprint(confusion_matrix(y_test, szukaj.predict(X_test)))', wy: '0.629\n[[51  2]\n [ 1 89]]', wn: 'Zgadywanie „zawsze łagodny” daje 0,629 — model (0,979) jest dużo lepszy. Ale przeocza <b>2 z 53</b> złośliwych. W medycynie to sygnał: rozważyć niższy próg decyzji (więcej alarmów, mniej przeoczeń) i traktować model jako pomoc lekarza, nie zastępstwo. → {{w:metryki|📏 Metryki → próg decyzji}} {{lab:zywe/metoda-ml-klasyfikacja-poglebienie-2|Żywe wzory → Macierz pomyłek i próg}}' },
    ],
  },

  // ===================== PILOT =====================
  pilot: {
    tytul: 'Jeden pilot do wszystkich modeli',
    pod: 'W sklearn każdy model obsługuje się tak samo — jak pilot, który pasuje do każdego telewizora. Uczysz się trzech przycisków raz, a potem zmieniasz tylko „silnik”.',
    trzy: [
      { h: '🧠 Model (estymator)', t: '<code>.fit(X, y)</code> — ucz się na danych<br><code>.predict(X)</code> — przewiduj<br><code>.score(X, y)</code> — oceń', leg: 'regresja, drzewo, kNN, las, sieć…', wp: '{{metoda-ml-podstawowe-pojecia-api-1|fit}} {{metoda-ml-podstawowe-pojecia-api-2|predict}}' },
      { h: '🧹 Przygotowanie (transformer)', t: '<code>.fit(X)</code> — zapamiętaj (np. średnie)<br><code>.transform(X)</code> — przerób dane<br><code>.fit_transform(X)</code> — oba naraz', leg: 'StandardScaler, OneHotEncoder, SimpleImputer, PCA…', wp: '{{metoda-ml-generalizacja-cv-leakage-api-2|StandardScaler}} {{metoda-ml-column-transformer|ColumnTransformer}}' },
      { h: '🔗 Pipeline', t: 'skleja przygotowanie + model w jeden obiekt, który też ma <code>.fit</code> / <code>.predict</code> / <code>.score</code>.', leg: 'Dzięki temu skaler „uczy się” tylko na treningu — bez wycieku.', wp: '{{metoda-ml-breast-cancer-klasyfikacja-api-2|make_pipeline}} {{pojecie-wyciek-danych|wyciek danych}}' },
    ],
    // [konstruktor, import, wynik na teście, predict(X_test[:5]), hasło]
    silniki: [
      ['LogisticRegression()', 'from sklearn.linear_model import LogisticRegression', 0.986, '[1, 0, 1, 1, 0]', 'metoda-ml-breast-cancer-klasyfikacja-api-1'],
      ['KNeighborsClassifier(n_neighbors=5)', 'from sklearn.neighbors import KNeighborsClassifier', 0.979, '[1, 0, 1, 1, 0]', 'metoda-ml-przeglad-algorytmow-1'],
      ['DecisionTreeClassifier(max_depth=3, random_state=42)', 'from sklearn.tree import DecisionTreeClassifier', 0.944, '[1, 0, 0, 1, 1]', 'metoda-ml-drzewo-1'],
      ['RandomForestClassifier(random_state=42)', 'from sklearn.ensemble import RandomForestClassifier', 0.958, '[1, 0, 1, 1, 1]', 'metoda-ml-przeglad-algorytmow-4'],
      ['SVC()', 'from sklearn.svm import SVC', 0.979, '[1, 0, 1, 1, 0]', 'metoda-ml-przeglad-algorytmow-2'],
    ],
    pomylki: [
      '<code>fit_transform</code> na teście → skaler „podgląda” test. Na teście zawsze samo <code>transform</code> (albo Pipeline, który zrobi to za Ciebie). {{metoda-slownik-idiomy-ml-3|fit tylko na train}}',
      '<code>predict</code> przed <code>fit</code> → błąd <code>NotFittedError</code>. Model nic jeszcze nie umie.',
      '<code>score</code> na danych treningowych → za ładny wynik. Oceniaj na teście. {{pojecie-overfitting|przeuczenie}}',
    ],
  },

  // ===================== ŚCIĄGA WYBORU =====================
  sciaga: {
    tytul: 'Ściąga wyboru',
    pod: 'Odpowiedz na 2 pytania — dostaniesz kandydatów, metrykę do oceny i to, na co uważać. Zawsze zaczynasz od prostego modelu i porównujesz z „głupim” modelem bazowym.',
    leg: 'Liczby „tu 0,986” itd. = wynik na teście breast_cancer z karty drzewa / pilota — ten sam podział.',
    wezly: {
      start: { p: 'Co chcesz przewidzieć?', o: [['liczba', 'Liczbę', 'cena, czas, sprzedaż'], ['kat', 'Kategorię', 'kupi / nie kupi, gatunek'], ['grupy', 'Szukam grup', 'nie mam „prawidłowych odpowiedzi”'], ['mniej', 'Chcę mniej kolumn', 'uprościć dane / wykres']] },
      liczba: { p: 'Co ważniejsze?', o: [['l_wyj', 'Wyjaśnić wynik', '„o ile rośnie cena za każdy m²”'], ['l_sk', 'Najlepsza skuteczność', 'wyjaśnienie mniej ważne']] },
      kat: { p: 'Co ważniejsze?', o: [['k_wyj', 'Wyjaśnić decyzję', 'dlaczego ten klient?'], ['k_sk', 'Najlepsza skuteczność', 'wyjaśnienie mniej ważne']] },
      l_wyj: { w: [['Regresja liniowa', 'start — współczynniki = „o ile”', 'w:karta/reglin'], ['Ridge / Lasso', 'gdy dużo cech lub cechy podobne do siebie; tu 0,492 / 0,502', 'w:karta/ridge'], ['Drzewo (Regressor)', 'gdy zależność nie jest prosta', 'w:karta/drzewo']],
        m: 'MAE (średni błąd w jednostkach celu), RMSE, R² → {{w:metryki|📏 Metryki: regresja}}', u: 'Porównaj z {{metoda-sklearn-narzedzia-leksykon-13|DummyRegressor}} (zawsze średnia). Sprawdź reszty — czy błędy nie rosną dla dużych wartości ({{metoda-ml-regresja-poglebienie-3|diagnostyka reszt}}).' },
      l_sk: { w: [['Las losowy', 'mocny start, mało strojenia; na diabetes 0,456', 'w:karta/las'], ['Gradient Boosting', 'często najlepszy, ale wymaga strojenia; tu 0,424 → 0,469', 'w:karta/gb'], ['kNN', 'po skalowaniu cech', 'w:karta/knn'], ['Sieć MLP', 'dużo danych, po skalowaniu', 'w:karta/mlp']],
        m: 'MAE, RMSE (karze duże błędy), R² → {{w:metryki|📏 Metryki: regresja}}', u: 'Stroić na treningu ({{metoda-sklearn-narzedzia-leksykon-11|GridSearchCV}}), test raz na koniec. Uwaga na {{pojecie-overfitting|przeuczenie}} przy małej liczbie danych.' },
      k_wyj: { w: [['Regresja logistyczna', 'start — daje prawdopodobieństwo; tu 0,986', 'w:karta/logreg'], ['Drzewo decyzyjne', 'czytelne reguły „tak/nie”; tu 0,944', 'w:karta/drzewo']],
        m: 'macierz pomyłek, recall (ilu przeoczył), precision, F1 → {{w:metryki|📏 Metryki: klasyfikacja}}', u: 'Niezbalansowane klasy → accuracy kłamie; użyj {{sp-stratify|stratify=y}} i recall. Porównaj z {{metoda-ml-dummy-classifier|DummyClassifier}}.' },
      k_sk: { w: [['Las losowy', 'mocny start; tu 0,958', 'w:karta/las'], ['Gradient Boosting', 'często najlepszy po strojeniu; tu 0,958', 'w:karta/gb'], ['SVM', 'po skalowaniu; tu 0,979', 'w:karta/svm'], ['kNN', 'po skalowaniu; tu 0,979', 'w:karta/knn'], ['Sieć MLP', 'dużo danych, dużo cech; tu 0,965–0,986', 'w:karta/mlp']],
        m: 'F1, ROC-AUC, recall — dobrane do kosztu pomyłki → {{w:metryki|📏 Metryki}}', u: 'Wybieraj {{pojecie-walidacja-krzyzowa|walidacją krzyżową}}, nie jednym podziałem. Różnice 1–2 pkt bywają przypadkiem.' },
      grupy: { w: [['k-means', 'wiesz mniej więcej, ile grup szukasz', 'w:karta/kmeans'], ['DBSCAN', 'grupy dziwnych kształtów, szum', 'metoda-ml-dbscan']],
        m: 'silhouette, inertia (metoda łokcia) → {{w:metryki|📏 Metryki: grupy}}', u: 'k-means zawsze znajdzie tyle grup, ile każesz — także złą liczbę. Skaluj cechy. Numery grup są przypadkowe.' },
      mniej: { w: [['PCA', 'łączy podobne kolumny w kilka „nowych”', 'w:karta/pca']],
        m: 'wyjaśniona wariancja (ile informacji zostaje) → {{sa-explained-variance-ratio|explained_variance_ratio_}}', u: 'Skaluj cechy przed PCA (bez tego PC1 = 99,8% przez jedną kolumnę). Nowe kolumny trudno nazwać po ludzku.' },
    },
  },

  // ===================== KARTY MODELI =====================
  kartyWstep: {
    tytul: 'Karty modeli',
    pod: 'Każdy model w identycznym układzie na jeden ekran: do czego · jak myśli · kiedy wybrać · pokrętła · jak czytać wynik · pułapki · kod minimum · porównaj z. Po kilku kartach widzisz, że zmienia się tylko środek.',
  },
  karty: [
    {
      id: 'reglin', start: true, nazwa: 'Regresja liniowa', rodzaj: 'liczba', gotowa: true, haslo: 'metoda-ml-regresja-liniowa-baseline-api-1',
      znaczki: ['LinearRegression', 'liczba'],
      lead: 'Model, który przez chmurę punktów prowadzi najlepszą prostą — i z niej odczytuje „o ile rośnie wynik, gdy cecha rośnie o 1”.',
      doCzego: 'Przewiduje <b>liczbę</b>: cenę mieszkania, czas dostawy, sprzedaż, postęp choroby. Najlepszy <b>start</b> każdej regresji i model, który najłatwiej wytłumaczyć: każda cecha ma swoją „wagę” = o ile zmienia wynik. {{pojecie-regresja|regresja}}',
      jakMysli: { svg: '<svg viewBox="0 0 330 140" class="mlp-svg-mini"><line x1="30" y1="95" x2="30" y2="110" stroke="#c62f22" stroke-width="1.5"/><line x1="60" y1="70" x2="60" y2="100.7" stroke="#c62f22" stroke-width="1.5"/><line x1="90" y1="80" x2="90" y2="91.4" stroke="#c62f22" stroke-width="1.5"/><line x1="120" y1="52" x2="120" y2="82.1" stroke="#c62f22" stroke-width="1.5"/><line x1="160" y1="58" x2="160" y2="69.7" stroke="#c62f22" stroke-width="1.5"/><line x1="200" y1="40" x2="200" y2="57.3" stroke="#c62f22" stroke-width="1.5"/><line x1="240" y1="42" x2="240" y2="44.9" stroke="#c62f22" stroke-width="1.5"/><line x1="280" y1="22" x2="280" y2="32.5" stroke="#c62f22" stroke-width="1.5"/><line x1="20" y1="113" x2="300" y2="26" stroke="#8a6d2f" stroke-width="2.5"/><circle cx="30" cy="95" r="4.5" fill="#3d6a8a"/><circle cx="60" cy="70" r="4.5" fill="#3d6a8a"/><circle cx="90" cy="80" r="4.5" fill="#3d6a8a"/><circle cx="120" cy="52" r="4.5" fill="#3d6a8a"/><circle cx="160" cy="58" r="4.5" fill="#3d6a8a"/><circle cx="200" cy="40" r="4.5" fill="#3d6a8a"/><circle cx="240" cy="42" r="4.5" fill="#3d6a8a"/><circle cx="280" cy="22" r="4.5" fill="#3d6a8a"/></svg>',
        leg: 'Szuka prostej, dla której suma kwadratów pionowych odległości (czerwone kreski = błędy) jest najmniejsza — „metoda najmniejszych kwadratów”. {{metoda-ml-regresja-poglebienie-1|OLS od zera}}' },
      kiedy: { tak: 'zależność jest mniej więcej „po prostej”; chcesz wiedzieć <i>o ile</i>, a nie tylko <i>ile</i>; zawsze jako punkt odniesienia dla trudniejszych modeli.',
        nie: 'zależność jest wyraźnie krzywa (np. nasycenie) — wtedy drzewo / las albo dodanie cech typu x²; cechy bardzo podobne do siebie — wtedy Ridge / Lasso.' },
      pokretla: { intro: 'Prawie żadnych — i to jest zaleta.', lista: [
        '{{sp-fit-intercept|fit_intercept}} — czy prosta może nie przechodzić przez 0 (zostaw <code>True</code>).',
        'Prawdziwe „pokrętło” to <b>dobór cech</b>: które kolumny wkładasz do X.',
        'Gdy potrzebujesz pokrętła siły — to już Ridge / Lasso ({{sp-alpha|alpha}}): {{w:karta/ridge|karta Ridge / Lasso}} {{metoda-ml-regularyzacja-1|Ridge}} {{metoda-ml-regularyzacja-2|Lasso}}.'] },
      suwak: { typ: 'prosta-szum', etyk: 'POKRĘĆ: SZUM W DANYCH → JAK DOBRZE PROSTA PASUJE (LICZONE NA ŻYWO)',
        leg: 'Dane wymyślone: prawdziwa reguła „cena = 50 tys. + 6 tys. za m²” plus losowy szum. Prosta liczona jest metodą najmniejszych kwadratów — tak samo jak <code>LinearRegression</code>. MAE i R² liczone tu na tych samych punktach — tylko żeby pokazać dopasowanie; w prawdziwym projekcie liczysz je na teście (krok 6 mapy).' },
      czytanie: '<b>Współczynnik</b> ({{sa-coef|coef_}}): o ile zmienia się wynik, gdy cecha rośnie o 1 (reszta bez zmian). <b>Wyraz wolny</b> ({{sa-intercept|intercept_}}): wynik, gdy wszystkie cechy = 0.<br><b>MAE</b>: o ile średnio się mylisz, w jednostkach celu. <b>R²</b>: jaką część zmienności wyjaśnia model (1 = idealnie, 0 = jak zgadywanie średnią).<br>Na diabetes: test <b>R² 0,485</b>, <b>MAE 41,5</b> punktu postępu choroby (skala 25–346). Model bazowy: MAE 65,5 — więc model realnie pomaga, choć połowa zmienności zostaje niewyjaśniona. {{metoda-ml-blad-metryki-regresji-2|MAE}} {{metoda-ml-r2|R²}}',
      pulapki: [
        '<b>Podobne cechy psują współczynniki.</b> W diabetes s1 i s2 (cholesterol ogólny i LDL) mają korelację 0,90 — model daje im wagi <b>−919</b> i <b>+508</b>: przeciwne znaki, ogromne liczby, choć znaczą prawie to samo. Przewidywanie działa, ale „o ile” czytać nie wolno → {{metoda-ml-regresja-poglebienie-4|VIF}} {{metoda-ml-regularyzacja-1|Ridge}}',
        '<b>Wielkość współczynnika zależy od jednostek.</b> Porównuj wpływ cech dopiero po skalowaniu ({{metoda-ml-generalizacja-cv-leakage-api-2|StandardScaler}}) — wtedy „ważność” to wartość bezwzględna wagi. {{metoda-ml-regresja-poglebienie-2|standaryzowane współczynniki}}',
      ],
      kod: 'from sklearn.datasets import load_diabetes\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_absolute_error\n\nX, y = load_diabetes(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)\nmodel = LinearRegression().fit(X_train, y_train)\nprint(round(model.score(X_test, y_test), 3), round(mean_absolute_error(y_test, model.predict(X_test)), 1))',
      wynik: '0.485 41.5',
      // karty modeli 2.0 (17.12): rodzina haseł, ścieżka nauki, co sprawdzić potem; kod zwinięty
      klasy: ['LinearRegression', 'SGDRegressor', 'HuberRegressor', 'QuantileRegressor', 'OLS', 'ols', 'PolynomialFeatures'],
      sciezka: { pojecie: 'pojecie-ols', haslo: 'metoda-ml-regresja-liniowa-baseline-api-1', zywy: 'pojecie-ols', zadanie: 'ml-regresja/pz-ml-regresja-01',
        zadanieT: 'Ile kosztuje każdy metr kwadratowy?' },
      potem: [
        '<b>Czy model jest lepszy od zgadywania?</b> MAE 41,5 coś znaczy dopiero obok modelu bazowego (65,5). Zawsze porównaj z {{metoda-sklearn-narzedzia-leksykon-13|DummyRegressor}}.',
        '<b>Czy błędy są przypadkowe?</b> Narysuj reszty (prawdziwa wartość − przewidziana). Widoczny wzór w resztach znaczy, że prosta to za mało → {{metoda-ml-regresja-poglebienie-3|diagnostyka reszt}}.',
        '<b>Czy wagi da się czytać?</b> s1 i s2 mają korelację 0,90 i wagi −919 i +508. Sprawdź {{metoda-ml-regresja-poglebienie-4|VIF}}, a przy dużym spróbuj {{w:karta/ridge|Ridge / Lasso}}.',
        '<b>Czy waga jest pewna?</b> {{metoda-ml-sm-ols|statsmodels OLS}} pokaże przedział ufności i p-value każdej wagi — tabela {{metoda-ml-regresja-statystyka-4|summary()}}.'],
      hasla: [
        ['metoda-ml-regresja-liniowa-baseline-api-1', 'LinearRegression', 'prosta przez punkty — wagi i wyraz wolny'],
        ['metoda-ml-regresja-poglebienie-1', 'OLS od zera', 'skąd się biorą nachylenie i wyraz wolny'],
        ['metoda-ml-regresja-poglebienie-2', 'standaryzowane współczynniki', 'która cecha waży więcej, gdy jednostki są różne'],
        ['metoda-ml-regresja-poglebienie-3', 'diagnostyka reszt', 'czy błędy są przypadkowe'],
        ['metoda-ml-regresja-poglebienie-4', 'VIF', 'które cechy się powielają'],
        ['metoda-ml-polynomial-features', 'PolynomialFeatures', 'krzywa zamiast prostej: dodaj x² i iloczyny cech'],
        ['metoda-ml-sm-ols', 'sm.OLS', 'ta sama prosta z tabelą statystyk'],
        ['metoda-ml-smf-ols', 'smf.ols', 'regresja zapisana formułą „y ~ x1 + x2”'],
        ['metoda-ml-regresja-statystyka-4', 'summary()', 'jak czytać tabelę wyników (R², F)'],
        ['metoda-ml-regresja-statystyka-1', 'conf_int()', 'przedział ufności każdej wagi'],
        ['metoda-ml-regresja-statystyka-2', 'get_prediction()', 'przedział dla pojedynczej prognozy'],
        ['metoda-ml-regresja-statystyka-3', 'p-value', 'czy waga naprawdę różni się od zera'],
        ['metoda-ml-ols-influence', 'OLSInfluence', 'punkty, które najmocniej ciągną prostą'],
        ['metoda-ml-het-breuschpagan', 'het_breuschpagan', 'czy rozrzut błędów jest wszędzie taki sam'],
        ['metoda-ml-hc3', 'cov_type="HC3"', 'błędy standardowe odporne na nierówny rozrzut'],
        ['metoda-sklearn-narzedzia-leksykon-14', 'HuberRegressor', 'prosta odporna na odstające punkty'],
        ['metoda-ml-quantile-regressor', 'QuantileRegressor', 'prosta „na zapas” — kwantyl zamiast średniej'],
        ['metoda-sklearn-narzedzia-leksykon-9', 'SGDRegressor', 'ta sama prosta uczona małymi krokami (duże dane)']],
      porownaj: { etyk: '8 · PORÓWNAJ Z (DIABETES, TEN SAM PODZIAŁ, TEST)', kol: ['model', 'R²', 'MAE', 'co z tego wynika'], wyroznij: 2, wiersze: [
        ['Model bazowy (średnia)', '−0,014', '65,5', 'punkt odniesienia — „nic nie wiem”'],
        ['Regresja tylko z BMI', '0,317', '49,8', 'jedna cecha już daje sporo'],
        ['Regresja, wszystkie 10 cech', '0,485', '41,5', 'więcej cech → lepiej, ale nie dwa razy']],
        linki: '{{w:karta/ridge|karta: Ridge / Lasso}} {{w:karta/drzewo|karta: Drzewo (Regressor)}} {{lab:zywe/metoda-ml-regularyzacja-1|Żywe wzory → Regularyzacja Ridge}} {{lab:zywe/pojecie-ols|Żywe wzory → Regresja — najmniejsze kwadraty}} {{lab:ml|Laboratorium → Warsztat ML}} {{metoda-ml-regresja-liniowa-baseline-api-1|Leksykon: LinearRegression}}' },
    },
    {
      id: 'ridge', nazwa: 'Ridge / Lasso', rodzaj: 'liczba', gotowa: true, haslo: 'metoda-ml-regularyzacja-1',
      znaczki: ['Ridge · Lasso', 'liczba'],
      lead: 'Regresja liniowa z „hamulcem” na wagi: płacisz karę za każdą dużą wagę, więc model wybiera prostsze, spokojniejsze współczynniki. Lasso potrafi wagę wyzerować — czyli wyrzucić cechę.',
      doCzego: 'Przewiduje <b>liczbę</b>, jak zwykła regresja liniowa. Sięgasz po nią, gdy cech jest dużo albo są do siebie podobne — wtedy zwykła regresja daje dziwne, ogromne wagi. Ridge je uspokaja, Lasso dodatkowo <b>sam wybiera cechy</b> (reszcie daje wagę 0). {{pojecie-regularyzacja|regularyzacja}} {{pojecie-overfitting|przeuczenie}}',
      jakMysli: { svg: '<svg viewBox="0 0 330 140" class="mlp-svg-mini"><line x1="10" y1="70" x2="320" y2="70" stroke="#9a907c"/><text x="55" y="135" font-size="10" text-anchor="middle" fill="#5b5346">bez kary</text><text x="165" y="135" font-size="10" text-anchor="middle" fill="#5b5346">Ridge (alpha 0,1)</text><text x="275" y="135" font-size="10" text-anchor="middle" fill="#5b5346">Lasso (alpha 0,1)</text><rect x="22" y="70" width="14" height="56.4" fill="#c62f22"/><rect x="40" y="38.8" width="14" height="31.2" fill="#3d6a8a"/><rect x="58" y="37.4" width="14" height="32.6" fill="#3d6a8a"/><rect x="76" y="27.3" width="14" height="42.7" fill="#3d6a8a"/><rect x="132" y="70" width="14" height="7.2" fill="#c62f22"/><rect x="150" y="70" width="14" height="5" fill="#c62f22"/><rect x="168" y="39.7" width="14" height="30.3" fill="#3d6a8a"/><rect x="186" y="47.5" width="14" height="22.5" fill="#3d6a8a"/><rect x="242" y="70" width="14" height="5.2" fill="#c62f22"/><line x1="260" y1="70" x2="274" y2="70" stroke="#23262f" stroke-width="3"/><rect x="278" y="36.8" width="14" height="33.2" fill="#3d6a8a"/><rect x="296" y="44.3" width="14" height="25.7" fill="#3d6a8a"/><text x="29" y="12" font-size="9" fill="#7a705f" font-family="monospace">s1 s2 bmi s5</text><text x="139" y="12" font-size="9" fill="#7a705f" font-family="monospace">s1 s2 bmi s5</text><text x="249" y="12" font-size="9" fill="#7a705f" font-family="monospace">s1 s2 bmi s5</text><text x="267" y="64" font-size="9" fill="#23262f" text-anchor="middle">0</text></svg>',
        leg: 'Prawdziwe wagi 4 cech z diabetes. Bez kary s1 i s2 (cholesterol ogólny i LDL, korelacja 0,90) dostają −919 i +508 — wzajemnie się „znoszą”. Ridge (alpha 0,1) ścina je do −118 i −81, Lasso wyrzuca s2 (waga 0). Model szuka wag, które dobrze przewidują <i>i</i> nie są za duże. {{metoda-ml-regularyzacja-1|Ridge}} {{metoda-ml-regularyzacja-2|Lasso}}' },
      kiedy: { tak: 'dużo cech, cechy podobne do siebie (współczynniki LinearRegression „wariują”); chcesz, żeby model sam wskazał ważne cechy (Lasso); mało danych w stosunku do liczby cech.',
        nie: 'zależność jest wyraźnie krzywa — kara nie zrobi z prostej krzywej (wtedy drzewo / las / boosting); cech jest kilka i są niezależne — zysk będzie znikomy (tu 0,485 → 0,492).' },
      pokretla: { intro: '', tytul: '4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)', lista: [
        '{{sp-alpha|alpha}} — siła kary. Więcej → mniejsze wagi, prostszy model (Lasso zeruje coraz więcej cech); za dużo → model „nic nie umie” (niedouczenie). Mniej → coraz bliżej zwykłej regresji.',
        '<b>Ridge czy Lasso</b> — Ridge zmniejsza wszystkie wagi, ale żadnej nie zeruje; Lasso zeruje słabsze cechy. Pomiędzy: {{metoda-ml-regularyzacja-3|ElasticNet}} z {{sp-l1-ratio|l1_ratio}}.',
        '{{sp-alphas|alphas}} w {{metoda-ml-regularyzacja-4|RidgeCV / LassoCV}} — lista wartości alpha do sprawdzenia walidacją krzyżową; model sam wybierze najlepszą.'] },
      suwak: { typ: 'siatka', etyk: 'POKRĘĆ: alpha × RIDGE / LASSO → WAGI I TEST R² (PRAWDZIWE WYNIKI, DIABETES)', leg: 'Diabetes (cechy w tym zbiorze są już wyskalowane), podział 75/25, random_state=42; każda kombinacja policzona w sklearn 1.4.2. Skala wag jest stała — widać, jak kara je zgniata. Czerwone = waga ujemna, „0” bez słupka = cecha wyrzucona. Słupki R² od 0 do 0,6.', "par": [{"n": "alpha", "w": ["0,001", "0,01", "0,1", "0,3", "1", "3", "10", "100"], "start": 2}, {"n": "model", "w": ["Ridge", "Lasso"], "start": 0, "przyciski": true}], "miary": [{"n": "trening R²", "kolor": "#3d6a8a", "skala": [0, 0.6], "d": 3}, {"n": "test R²", "kolor": "#3f7a52", "skala": [0, 0.6], "d": 3}], "info": ["niezerowe wagi", "test MAE"], "wektor": {"n": "WAGI CECH (coef_) — STAŁA SKALA", "et": ["age", "sex", "bmi", "bp", "s1", "s2", "s3", "s4", "s5", "s6"], "max": 860, "d": 0}, "w": {"0.0": {"m": [0.519, 0.485], "i": [10, "41,5"], "v": [48, -241, 533, 380, -815, 428, 71, 255, 656, 28], "c": "Kara prawie zerowa — Ridge działa prawie jak zwykła regresja liniowa (tam s1 = −919, s2 = 508): s1 = −815, s2 = 428 (ogromne, przeciwne znaki), test R² 0,485."}, "1.0": {"m": [0.517, 0.487], "i": [10, "41,4"], "v": [51, -236, 536, 374, -427, 127, -100, 200, 505, 34], "c": "Kara prawie zerowa — Ridge działa jak zwykła regresja liniowa: s1 = −427, s2 = 127 (ogromne, przeciwne znaki), test R² 0,487."}, "2.0": {"m": [0.511, 0.492], "i": [10, "41,6"], "v": [53, -201, 494, 339, -118, -81, -215, 153, 366, 62], "c": "Najlepszy test dla Ridge: R² 0,492. Kara uspokoiła s1 i s2 (teraz −118 i −81), a model trafia nawet trochę lepiej niż bez kary (0,485). Wszystkie 10 wag nadal niezerowe — Ridge zmniejsza, nie wyrzuca."}, "3.0": {"m": [0.495, 0.488], "i": [10, "42,4"], "v": [54, -147, 417, 288, -58, -74, -202, 141, 306, 90], "c": "Kara za mocna: wszystkie wagi kurczą się (bmi 417 zamiast ~530), test R² spada do 0,488 — model niedouczony. Ridge nadal nie zeruje żadnej wagi."}, "4.0": {"m": [0.427, 0.438], "i": [10, "45,9"], "v": [51, -68, 278, 198, -6, -26, -151, 120, 216, 102], "c": "Kara za mocna: wszystkie wagi kurczą się (bmi 278 zamiast ~530), test R² spada do 0,438 — model niedouczony. Ridge nadal nie zeruje żadnej wagi."}, "5.0": {"m": [0.303, 0.32], "i": [10, "52,3"], "v": [37, -19, 151, 110, 17, 6, -91, 84, 126, 74], "c": "Kara za mocna: wszystkie wagi kurczą się (bmi 151 zamiast ~530), test R² spada do 0,320 — model niedouczony. Ridge nadal nie zeruje żadnej wagi."}, "6.0": {"m": [0.151, 0.156], "i": [10, "59,4"], "v": [18, -2, 60, 45, 14, 10, -39, 40, 53, 35], "c": "Kara za mocna: wszystkie wagi kurczą się (bmi 60 zamiast ~530), test R² spada do 0,156 — model niedouczony. Ridge nadal nie zeruje żadnej wagi."}, "7.0": {"m": [0.02, 0.009], "i": [10, "64,8"], "v": [2, 0, 7, 5, 2, 2, -5, 5, 6, 4], "c": "Kara bardzo mocna: wszystkie wagi zgniecione prawie do zera (bmi 7), test R² 0,009 — prawie jak zgadywanie średnią."}, "0.1": {"m": [0.519, 0.485], "i": [10, "41,5"], "v": [48, -241, 533, 381, -854, 460, 86, 257, 672, 27], "c": "Kara prawie zerowa — Lasso działa jak zwykła regresja liniowa: s1 = −854, s2 = 460 (ogromne, przeciwne znaki), test R² 0,485."}, "1.1": {"m": [0.518, 0.488], "i": [10, "41,4"], "v": [45, -232, 541, 375, -485, 167, -66, 212, 533, 27], "c": "Kara prawie zerowa — Lasso działa jak zwykła regresja liniowa: s1 = −485, s2 = 167 (ogromne, przeciwne znaki), test R² 0,488."}, "2.1": {"m": [0.508, 0.502], "i": [7, "41,4"], "v": [0, -151, 541, 337, -85, 0, -263, 0, 418, 10], "c": "Najlepszy test w całej siatce: R² 0,502 przy tylko 7 cechach z 10. Lasso wyzerowało: age, s2, s4 — reszta modelu radzi sobie bez nich."}, "3.1": {"m": [0.477, 0.49], "i": [5, "42,5"], "v": [0, -8, 524, 248, 0, 0, -172, 0, 350, 0], "c": "Zostały tylko 5 cech: sex, bmi, bp, s3, s5. Prostszy model, test R² 0,490 — jeszcze dobrze."}, "4.1": {"m": [0.347, 0.379], "i": [3, "49,7"], "v": [0, 0, 398, 46, 0, 0, 0, 0, 238, 0], "c": "Zostały tylko 3 cechy: bmi, bp, s5. Prostszy model, test R² 0,379 — za prosty, trafność spada (niedouczenie)."}, "5.1": {"m": [0.0, -0.014], "i": [0, "65,5"], "v": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "c": "Kara tak duża, że Lasso wyzerowało <b>wszystkie</b> wagi. Model = zawsze średnia, test R² −0,014 — dokładnie jak DummyRegressor. Za duże alpha = model nic nie umie."}, "6.1": {"m": [0.0, -0.014], "i": [0, "65,5"], "v": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "c": "Kara tak duża, że Lasso wyzerowało <b>wszystkie</b> wagi. Model = zawsze średnia, test R² −0,014 — dokładnie jak DummyRegressor. Za duże alpha = model nic nie umie."}, "7.1": {"m": [0.0, -0.014], "i": [0, "65,5"], "v": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "c": "Kara tak duża, że Lasso wyzerowało <b>wszystkie</b> wagi. Model = zawsze średnia, test R² −0,014 — dokładnie jak DummyRegressor. Za duże alpha = model nic nie umie."}} },
      czytanie: '<b>Wagi</b> ({{sa-coef|coef_}}) czytasz jak w regresji liniowej — o ile rośnie wynik, gdy cecha rośnie o 1 — ale są <b>ostrożniejsze</b>: Ridge (alpha 0,1) daje s1 = −118 i s2 = −81 zamiast −919 i +508. <b>Waga 0 w Lasso</b> = cecha nie bierze udziału w przewidywaniu (przy alpha 0,1: age, s2 i s4).<br><b>Test R²</b> porównujesz z regresją bez kary (0,485): Ridge 0,492, Lasso 0,502 — kara pomogła niewiele, ale model jest prostszy i wagi da się czytać. Gdy R² spada wraz z alpha — kara jest już za duża. {{metoda-ml-r2|R²}} {{metoda-ml-regresja-poglebienie-2|standaryzowane współczynniki}}',
      pulapki: [
        '<b>Za duże alpha zabija model.</b> Lasso z alpha ≥ 3 zeruje wszystkie 10 wag — test R² <b>−0,014</b>, dokładnie tyle co {{metoda-sklearn-narzedzia-leksykon-13|DummyRegressor}} (zawsze średnia). Sprawdzaj, ile wag zostało: <code>(model.coef_ != 0).sum()</code>.',
        '<b>Kara zależy od jednostek.</b> Te same dane z wiekiem ×10 i bmi ×100 (np. inne jednostki): Lasso(alpha=0,1) wyrzuca inne cechy (zostawia age, zeruje s6) i daje test 0,492 zamiast 0,502. Ze {{metoda-ml-generalizacja-cv-leakage-api-2|StandardScaler}} w Pipeline oba warianty dają to samo: 0,487. Przed Ridge / Lasso — skaluj.',
        '<b>Nie wybieraj alpha pod test.</b> Na teście najlepsze jest alpha 0,1, ale {{metoda-ml-regularyzacja-4|RidgeCV / LassoCV}} (walidacja tylko na treningu, ta sama siatka) wybiera 0,001 → test 0,485. Uczciwy wynik to 0,485 — „0,502” wyszło z podglądania testu. {{metoda-sklearn-narzedzia-leksykon-11|GridSearchCV}}',
      ],
      kod: 'from sklearn.datasets import load_diabetes\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import Ridge, Lasso\n\nX, y = load_diabetes(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)\nridge = Ridge(alpha=0.1).fit(X_train, y_train)\nlasso = Lasso(alpha=0.1).fit(X_train, y_train)\nprint(round(ridge.score(X_test, y_test), 3), round(lasso.score(X_test, y_test), 3))\nprint((lasso.coef_ != 0).sum(), "z 10 cech zostało w Lasso")',
      wynik: '0.492 0.502\n7 z 10 cech zostało w Lasso',
      // karty modeli 2.0 (17.12): rodzina haseł, ścieżka nauki, co sprawdzić potem; kod zwinięty
      klasy: ['Ridge', 'Lasso', 'ElasticNet', 'RidgeCV', 'LassoCV', 'ElasticNetCV', 'BayesianRidge'],
      sciezka: { pojecie: 'pojecie-regularyzacja', haslo: 'metoda-ml-regularyzacja-1', zywy: 'metoda-ml-regularyzacja-1', zadanie: 'ml-regresja/pz-ml-regresja-05',
        zadanieT: 'Ridge: hamulec dla zbyt pewnych współczynników' },
      potem: [
        '<b>Ile cech naprawdę zostało?</b> Policz niezerowe wagi: <code>(model.coef_ != 0).sum()</code>. Lasso z alpha 0,1 zostawiło 7 z 10, a przy alpha ≥ 3 — żadnej.',
        '<b>Czy alpha wybrałeś uczciwie?</b> Dobierz ją walidacją na treningu ({{metoda-ml-regularyzacja-4|RidgeCV}}, {{metoda-ml-lasso-cv|LassoCV}}), nie na teście. Tu uczciwy wynik to 0,485, a nie 0,502.',
        '<b>Czy cechy mają tę samą skalę?</b> Kara zależy od jednostek. Wstaw {{metoda-ml-generalizacja-cv-leakage-api-2|StandardScaler}} do Pipeline przed modelem.',
        '<b>Czy kara w ogóle pomogła?</b> Porównaj test R² z {{w:karta/reglin|regresją bez kary}} (0,485). Gdy zysk jest mały, ważniejsze są spokojne wagi niż wynik.'],
      hasla: [
        ['metoda-ml-regularyzacja-1', 'Ridge', 'hamulec L2 — wszystkie wagi mniejsze, żadna nie spada do zera'],
        ['metoda-ml-regularyzacja-2', 'Lasso', 'hamulec L1 — słabe cechy dostają wagę 0'],
        ['metoda-ml-regularyzacja-3', 'ElasticNet', 'mieszanka Ridge i Lasso (l1_ratio)'],
        ['metoda-ml-regularyzacja-4', 'RidgeCV', 'Ridge sam dobiera alpha walidacją'],
        ['metoda-ml-lasso-cv', 'LassoCV', 'Lasso samo dobiera alpha walidacją'],
        ['metoda-ml-elasticnet-cv', 'ElasticNetCV', 'dobór alpha i l1_ratio naraz'],
        ['metoda-ml-bayesian-ridge', 'BayesianRidge', 'prognoza razem z tym, jak bardzo model jest jej pewny']],
      porownaj: { etyk: '8 · PORÓWNAJ Z (DIABETES, TEN SAM PODZIAŁ, TEST)', kol: ['model', 'R²', 'MAE', 'co z tego wynika'], wyroznij: 2, wiersze: [
        ['Model bazowy (średnia)', '−0,014', '65,5', 'punkt odniesienia — „nic nie wiem”'],
        ['Regresja liniowa (bez kary)', '0,485', '41,5', 'start; wagi s1 / s2 nieczytelne'],
        ['Ridge (alpha=0,1)', '0,492', '41,6', 'te same 10 cech, spokojniejsze wagi'],
        ['Lasso (alpha=0,1)', '0,502', '41,4', 'tylko 7 cech, wynik bez straty'],
        ['Lasso (alpha=1)', '0,379', '49,7', 'kara za duża: zostały 3 cechy, model za prosty']],
        linki: '{{w:karta/reglin|karta: Regresja liniowa}} {{w:karta/gb|karta: Gradient Boosting}} {{lab:zywe/metoda-ml-regularyzacja-1|Żywe wzory → Regularyzacja Ridge}} {{metoda-ml-regularyzacja-1|Leksykon: Ridge}} {{metoda-ml-regularyzacja-2|Leksykon: Lasso}} {{metoda-ml-regularyzacja-3|ElasticNet}} {{metoda-ml-regresja-poglebienie-4|VIF}}' },
    },
    {
      id: 'logreg', start: true, nazwa: 'Regresja logistyczna', rodzaj: 'kategoria', gotowa: true, haslo: 'metoda-ml-breast-cancer-klasyfikacja-api-1',
      znaczki: ['LogisticRegression', 'kategoria'],
      lead: 'Model, który zbiera „punkty za i przeciw” z każdej cechy, zamienia ich sumę na szansę od 0 do 1 — i dopiero progiem decyduje: tak czy nie.',
      doCzego: 'Przewiduje <b>kategorię</b>: złośliwy / łagodny, kupi / nie kupi, odejdzie / zostanie (także 3+ klasy). Mimo nazwy to <b>klasyfikacja</b>, nie regresja. Daje nie tylko odpowiedź, ale i <b>prawdopodobieństwo</b> — dzięki temu możesz sam wybrać próg. Najlepszy start każdej klasyfikacji. {{pojecie-regresja-logistyczna|regresja logistyczna}} {{pojecie-klasyfikacja|klasyfikacja}}',
      jakMysli: { svg: '<svg viewBox="0 0 330 140" class="mlp-svg-mini"><line x1="20" y1="70" x2="310" y2="70" stroke="#9a907c" stroke-dasharray="4 4"/><text x="312" y="66" font-size="9" fill="#7a705f" text-anchor="end">próg 0,5</text><polyline fill="none" stroke="#8a6d2f" stroke-width="2.5" points="20,119.9 30,119.8 40,119.7 50,119.5 60,119.2 70,118.7 80,117.9 90,116.8 100,115.0 110,112.4 120,108.5 130,103.1 140,95.7 150,86.4 160,75.7 170,64.3 180,53.6 190,44.3 200,36.9 210,31.5 220,27.6 230,25.0 240,23.2 250,22.1 260,21.3 270,20.8 280,20.5 290,20.3 300,20.2 310,20.1"/><circle cx="40" cy="126" r="4" fill="#c62f22"/><circle cx="70" cy="126" r="4" fill="#c62f22"/><circle cx="105" cy="126" r="4" fill="#c62f22"/><circle cx="140" cy="126" r="4" fill="#c62f22"/><circle cx="185" cy="126" r="4" fill="#c62f22"/><circle cx="150" cy="14" r="4" fill="#3f7a52"/><circle cx="200" cy="14" r="4" fill="#3f7a52"/><circle cx="235" cy="14" r="4" fill="#3f7a52"/><circle cx="270" cy="14" r="4" fill="#3f7a52"/><circle cx="300" cy="14" r="4" fill="#3f7a52"/><text x="6" y="129" font-size="9" fill="#c62f22">0</text><text x="6" y="17" font-size="9" fill="#3f7a52">1</text><text x="165" y="138" font-size="9" fill="#7a705f" text-anchor="middle">suma punktów z cech →</text></svg>',
        leg: 'Każda cecha daje punkty (waga × wartość). Suma przechodzi przez „esicę” (sigmoidę) i wychodzi szansa od 0 do 1. Powyżej progu 0,5 → klasa 1. Kropki: prawdziwe klasy — model szuka wag, przy których esica najlepiej je rozdziela. {{metoda-ml-klasyfikacja-poglebienie-1|sigmoida}} {{metoda-slownik-idiomy-klasyfikacja-1|sigmoida → prawdopodobieństwo}}' },
      kiedy: { tak: 'granica między klasami jest mniej więcej „prosta”; potrzebujesz prawdopodobieństwa i własnego progu; chcesz wiedzieć, które cechy pchają w którą stronę; zawsze jako punkt odniesienia.',
        nie: 'zależności mocno nieliniowe albo „tylko gdy oba warunki naraz” — wtedy drzewo / las / boosting; cechy nieskalowane — najpierw StandardScaler.' },
      pokretla: { intro: '', tytul: '4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)', lista: [
        '{{sp-alpha|alpha}} — siła kary (od sklearn 1.10; dawniej {{sp-c|C}} = 1 / alpha). Większe alpha → mocniejsza kara, mniejsze wagi, ostrożniejszy model; za duże → niedouczenie. Mniejsze alpha → model dopasowuje się do treningu; za małe → przeuczenie.',
        '{{sp-class-weight|class_weight}} — <code>"balanced"</code> daje rzadszej klasie większą wagę → mniej przeoczeń, więcej fałszywych alarmów. {{metoda-ml-klasyfikacja-poglebienie-5|niezbalansowane klasy}}',
        '{{sp-max-iter|max_iter}} — ile kroków uczenia. Za mało → <code>ConvergenceWarning</code> (model nie doszedł do końca). Zwykle pomaga skalowanie, nie samo podbijanie max_iter.'] },
      suwak: { typ: 'siatka', etyk: 'POKRĘĆ: alpha → TRENING vs TEST I PRZEOCZENIA (PRAWDZIWE WYNIKI, BREAST_CANCER)', leg: 'StandardScaler + LogisticRegression(alpha, max_iter=5000), ten sam podział co w karcie drzewa. Słupki od 0,85 do 1,00. FN = złośliwy uznany za łagodny (w teście jest 53 złośliwych i 90 łagodnych). Każda wartość policzona w sklearn 1.4.2 — tam ta sama kara nazywa się C = 1 / alpha (strona przelicza ją sama); w nowym sklearn piszesz alpha.', "par": [{"n": "alpha", "w": ["1000", "100", "10", "1", "0,1", "0,01", "0,001"], "start": 3, "pod": "(większe alpha = mocniejsza kara; dawne C = 1 / alpha)"}], "miary": [{"n": "trening", "kolor": "#3d6a8a", "skala": [0.85, 1.0], "d": 3}, {"n": "test", "kolor": "#3f7a52", "skala": [0.85, 1.0], "d": 3}], "info": ["przeoczone złośliwe (FN, z 53)", "fałszywe alarmy (FP, z 90)"], "w": {"0": {"m": [0.892, 0.916], "i": [12, 0], "c": "Kara ogromna (alpha = 1000): wagi zgniecione (suma |wag| 1,4), model ostrożny — przeocza aż <b>12 z 53</b> złośliwych. Test 0,916 — niedouczenie."}, "1": {"m": [0.958, 0.937], "i": [8, 1], "c": "Kara nadal spora: test 0,937, przeoczonych złośliwych 8. Model jeszcze nie wykorzystuje w pełni cech."}, "2": {"m": [0.984, 0.979], "i": [2, 1], "c": "Kara nadal spora: test 0,979, przeoczonych złośliwych 2. Model jeszcze nie wykorzystuje w pełni cech."}, "3": {"m": [0.988, 0.986], "i": [1, 1], "c": "Najlepszy test: 0,986 — domyślne alpha = 1. Tylko 1 przeoczenie i 1 fałszywy alarm. Różnica trening–test 0,002."}, "4": {"m": [0.991, 0.972], "i": [3, 1], "c": "Słabsza kara (alpha = 0,1): trening 0,991, test 0,972 — model zaczyna dopasowywać się do szczegółów treningu (suma |wag| 35,2). Przeoczeń: 3, fałszywych alarmów: 1."}, "5": {"m": [0.998, 0.944], "i": [3, 5], "c": "Słabsza kara (alpha = 0,01): trening 0,998, test 0,944 — model zaczyna dopasowywać się do szczegółów treningu (suma |wag| 114,1). Przeoczeń: 3, fałszywych alarmów: 5."}, "6": {"m": [1.0, 0.937], "i": [3, 6], "c": "Kary prawie brak: trening 1,000 (zna każdy przypadek), test spada do 0,937, wagi rosną (suma |wag| 261,5). Przeuczenie: przeoczeń 3, fałszywych alarmów 6."}} },
      czytanie: '<code>predict_proba</code> daje szanse dla klas w kolejności <code>[0, 1]</code> = [złośliwy, łagodny]. Pierwsze 3 badania z testu: <b>[0,031 · 0,969]</b>, <b>[1,000 · 0,000]</b>, <b>[0,441 · 0,559]</b> → <code>predict</code> = [1, 0, 1]. Trzecie: 44% szans na złośliwy, a model mówi „łagodny” — to przypadek „na granicy”, przy niższym progu dostałby alarm. {{metoda-ml-klasyfikacja-poglebienie-2|predict_proba i próg}}<br><b>Wagi</b> ({{sa-coef|coef_}}, po skalowaniu): ujemna waga = mniejsza szansa na klasę 1 (łagodny) = bliżej „złośliwy”. Najmocniej w tę stronę: worst texture −1,25, radius error −1,07, worst symmetry −0,96. {{metoda-ml-logreg-wspolczynniki|mnożnik szans}}<br><code>score</code> = accuracy: test <b>0,986</b>; walidacja krzyżowa na treningu 0,969. {{w:metryki|📏 Metryki}}',
      pulapki: [
        '<b>Bez skalowania model nie kończy nauki.</b> <code>LogisticRegression()</code> na surowych cechach: <code>ConvergenceWarning</code> (100 kroków to za mało), test 0,958. Ze {{metoda-ml-generalizacja-cv-leakage-api-2|StandardScaler}} w Pipeline: zbieżność w 19 krokach, test 0,986. {{metoda-ml-breast-cancer-klasyfikacja-api-2|Pipeline}}',
        '<b>Dawne C działa odwrotnie niż alpha.</b> alpha = 1000 (dawne C = 0,001) to <i>najmocniejsza</i> kara: model przeocza <b>12 z 53</b> złośliwych (test 0,916). alpha = 0,001 (dawne C = 1000) to prawie brak kary: trening 1,000, test 0,937. W starszym kodzie mniejsze C = mocniejsza kara.',
        '<b><code>predict()</code> to zawsze próg 0,5.</b> Badanie z 44% szans na złośliwy dostaje „łagodny”. Gdy przeoczenie kosztuje więcej, licz <code>predict_proba</code> i ustaw niższy próg → {{w:metryki|📏 Metryki → próg}} {{metoda-slownik-idiomy-klasyfikacja-3|próg jest dostrajalny}}',
      ],
      kod: 'from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\nX, y = load_breast_cancer(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)\nmodel = make_pipeline(StandardScaler(), LogisticRegression()).fit(X_train, y_train)\nprint(round(model.score(X_test, y_test), 3))\nprint(model.predict_proba(X_test[:3]).round(3).tolist())',
      wynik: '0.986\n[[0.031, 0.969], [1.0, 0.0], [0.441, 0.559]]',
      // karty modeli 2.0 (17.12): rodzina haseł, ścieżka nauki, co sprawdzić potem; kod zwinięty
      klasy: ['LogisticRegression', 'SGDClassifier', 'Logit', 'logit'],
      sciezka: { pojecie: 'pojecie-regresja-logistyczna', haslo: 'metoda-ml-breast-cancer-klasyfikacja-api-1', zywy: 'metoda-ml-breast-cancer-klasyfikacja-api-1', zadanie: 'ml-klasyfikacja/pz-ml-klasyfikacja-01',
        zadanieT: 'Jaka jest szansa, że zdasz egzamin?' },
      potem: [
        '<b>Ilu złośliwych przeoczył?</b> Accuracy 0,986 to nie wszystko. Sprawdź {{pojecie-macierz-pomylek|macierz pomyłek}} i {{metoda-ml-confusion-matrix-metryki-4|recall}} — tu 1 przeoczenie na 53 złośliwe.',
        '<b>Czy próg 0,5 pasuje?</b> Badanie z 44% szans na złośliwy dostało „łagodny”. Przesuń {{pojecie-prog-decyzyjny|próg}} i zobacz, jak zmieniają się pomyłki → {{metoda-ml-klasyfikacja-poglebienie-2|predict_proba i próg}}.',
        '<b>Czy wynik się powtórzy?</b> Test daje 0,986, a walidacja krzyżowa na treningu 0,969. Licz {{pojecie-walidacja-krzyzowa|walidację krzyżową}}, nie jeden podział.',
        '<b>Które cechy pchają w stronę „złośliwy”?</b> Zamień wagi na {{metoda-ml-logreg-wspolczynniki|mnożnik szans}} — porównuj je tylko po skalowaniu cech.'],
      hasla: [
        ['metoda-ml-breast-cancer-klasyfikacja-api-1', 'LogisticRegression', 'pokrętła alpha i class_weight, prawdopodobieństwo i próg'],
        ['metoda-ml-logreg-wieloklasowa', '3+ klasy (softmax)', 'jedna szansa na każdą klasę, razem dają 1'],
        ['metoda-ml-logreg-wspolczynniki', 'mnożnik szans', 'wagi jako „ile razy rosną szanse”'],
        ['metoda-ml-klasyfikacja-poglebienie-1', 'sigmoid', 'jak suma punktów zamienia się w szansę od 0 do 1'],
        ['metoda-ml-sgd-classifier', 'SGDClassifier', 'prosta granica uczona małymi krokami (duże dane, partial_fit)'],
        ['metoda-ml-sm-logit', 'sm.Logit', 'regresja logistyczna z tabelą statystyk'],
        ['metoda-ml-smf-logit', 'smf.logit', 'regresja logistyczna zapisana formułą']],
      porownaj: { etyk: '8 · PORÓWNAJ Z (BREAST_CANCER, TEN SAM PODZIAŁ, TEST)', kol: ['model', 'test', 'przeoczone złośliwe (z 53)', 'co z tego wynika'], wyroznij: 1, wiersze: [
        ['Model bazowy (zawsze „łagodny”)', '0,629', '53', 'nie znajduje żadnego złośliwego'],
        ['Regresja logistyczna', '0,986', '1', 'prosty model wygrywa — granica jest prawie prosta'],
        ['Drzewo (max_depth=3)', '0,944', '5', 'czytelne reguły, ale słabiej'],
        ['Las losowy', '0,958', '4', 'wiele drzew — lepiej niż jedno, wciąż słabiej'],
        ['SVM (SVC, skalowanie)', '0,979', '1', 'prawie to samo, ale bez łatwych wag']],
        linki: '{{w:karta/drzewo|karta: Drzewo}} {{w:karta/svm|karta: SVM}} {{w:karta/mlp|karta: Sieć MLP}} {{w:projekt|📘 Przykład projektu (ten model krok po kroku)}} {{metoda-ml-breast-cancer-klasyfikacja-api-1|Leksykon: LogisticRegression}} {{metoda-ml-logreg-wieloklasowa|3+ klasy}} {{lab:zywe/metoda-ml-klasyfikacja-poglebienie-2|Żywe wzory → Macierz pomyłek i próg}}' },
    },
    {
      id: 'knn', nazwa: 'kNN', rodzaj: 'kategoria / liczba', gotowa: true, haslo: 'metoda-ml-przeglad-algorytmow-1',
      znaczki: ['KNeighborsClassifier · KNeighborsRegressor', 'kategoria / liczba'],
      lead: 'Model „powiedz mi, kim są Twoi sąsiedzi”: dla nowego przypadku znajduje k najbardziej podobnych z treningu i daje odpowiedź, którą wskazuje większość z nich.',
      doCzego: 'Przewiduje <b>kategorię</b> (głosowanie sąsiadów) albo <b>liczbę</b> (średnia sąsiadów — <code>KNeighborsRegressor</code>). Nie uczy się żadnych wag — po prostu <b>pamięta</b> trening i przy każdym pytaniu szuka podobnych. Dobry, gdy „podobne przypadki mają podobny wynik”: polecanie produktów, rozpoznawanie wzorców. {{pojecie-knn|kNN}} {{pojecie-odleglosc|odległość}}',
      jakMysli: { svg: '<svg viewBox="0 0 330 140" class="mlp-svg-mini"><circle cx="165" cy="70" r="46" fill="#f3e6c4" stroke="#8a6d2f" stroke-dasharray="4 3"/><circle cx="40" cy="30" r="5" fill="#c62f22"/><circle cx="62" cy="55" r="5" fill="#c62f22"/><circle cx="35" cy="95" r="5" fill="#c62f22"/><circle cx="85" cy="110" r="5" fill="#c62f22"/><circle cx="95" cy="35" r="5" fill="#c62f22"/><circle cx="140" cy="45" r="5" fill="#c62f22"/><circle cx="182" cy="40" r="5" fill="#3f7a52"/><circle cx="195" cy="88" r="5" fill="#3f7a52"/><circle cx="148" cy="96" r="5" fill="#3f7a52"/><circle cx="200" cy="62" r="5" fill="#3f7a52"/><circle cx="240" cy="30" r="5" fill="#3f7a52"/><circle cx="262" cy="80" r="5" fill="#3f7a52"/><circle cx="290" cy="45" r="5" fill="#3f7a52"/><circle cx="250" cy="118" r="5" fill="#3f7a52"/><circle cx="300" cy="105" r="5" fill="#3f7a52"/><rect x="159" y="64" width="12" height="12" fill="#23262f"/><text x="165" y="74" font-size="10" fill="#f3d48a" text-anchor="middle">?</text><text x="165" y="134" font-size="10" fill="#5b5346" text-anchor="middle">k = 5: 4 zielone, 1 czerwony → „zielony”</text></svg>',
        leg: 'Nowy przypadek (?) — model liczy odległość do każdego punktu z treningu, bierze 5 najbliższych (w kółku) i liczy głosy. Prawdziwy przykład: pierwsze badanie z testu ma 5 sąsiadów, wszyscy „łagodni” → <code>predict_proba</code> [0,0 · 1,0], i faktycznie jest łagodne. {{pojecie-odleglosc|odległość euklidesowa}}' },
      kiedy: { tak: 'cech jest niewiele i da się je sensownie porównać (po skalowaniu); „podobne = podobny wynik”; chcesz prosty model bez uczenia — do porównania z innymi.',
        nie: 'bardzo dużo danych (każde przewidywanie przeszukuje cały trening — wolno); setki cech (w wielu wymiarach „wszyscy są daleko”); cechy w różnych jednostkach bez skalowania.' },
      pokretla: { intro: '', tytul: '4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)', lista: [
        '{{sp-n-neighbors|n_neighbors}} (k) — ilu sąsiadów głosuje. Mniej → model czuły na pojedyncze wyjątki (k = 1: przeuczenie). Więcej → gładsza, „uśredniona” granica; za dużo → niedouczenie.',
        '{{sp-weights|weights}} — <code>"uniform"</code> (każdy sąsiad 1 głos) albo <code>"distance"</code> (bliższy sąsiad waży więcej).',
        '{{sp-metric|metric}} — jak liczyć odległość (domyślnie euklidesowa). Ważniejsze od metryki jest <b>skalowanie</b> cech: {{metoda-ml-generalizacja-cv-leakage-api-2|StandardScaler}}.'] },
      suwak: { typ: 'siatka', etyk: 'POKRĘĆ: n_neighbors × SKALOWANIE → TRENING vs TEST (PRAWDZIWE WYNIKI, BREAST_CANCER)', leg: 'KNeighborsClassifier(n_neighbors) z StandardScaler w Pipeline albo bez niego; ten sam podział co w innych kartach. Słupki od 0,85 do 1,00. Przełącz „bez skalowania” przy tym samym k i porównaj.', "par": [{"n": "n_neighbors", "w": ["1", "3", "5", "7", "9", "15", "25", "51", "101"], "start": 2}, {"n": "skalowanie", "w": ["StandardScaler", "bez skalowania"], "start": 0, "przyciski": true}], "miary": [{"n": "trening", "kolor": "#3d6a8a", "skala": [0.85, 1.0], "d": 3}, {"n": "test", "kolor": "#3f7a52", "skala": [0.85, 1.0], "d": 3}], "info": ["przeoczone złośliwe (FN, z 53)", "fałszywe alarmy (FP, z 90)"], "w": {"0.0": {"m": [1.0, 0.951], "i": [3, 4], "c": "k = 1: model patrzy na <b>jednego</b> najbliższego sąsiada. Trening 1,000 (każdy punkt jest swoim sąsiadem), test 0,951 — przeuczenie: jeden nietypowy sąsiad decyduje."}, "1.0": {"m": [0.977, 0.972], "i": [4, 0], "c": "k = 3: trening 0,977, test 0,972. Blisko najlepszego — kilku sąsiadów wygładza szum."}, "2.0": {"m": [0.969, 0.979], "i": [3, 0], "c": "Najlepszy test: 0,979 (k = 5 — to także wartość domyślna). Głosuje kilku sąsiadów — pojedynczy wyjątek już nie przesądza. Przeoczeń: 3, fałszywych alarmów: 0."}, "3.0": {"m": [0.974, 0.979], "i": [3, 0], "c": "k = 7: trening 0,974, test 0,979. Blisko najlepszego — kilku sąsiadów wygładza szum."}, "4.0": {"m": [0.969, 0.965], "i": [5, 0], "c": "k = 9: test 0,965 — powoli spada. Im więcej sąsiadów, tym bardziej model „uśrednia” i gubi szczegóły (przeoczeń: 5)."}, "5.0": {"m": [0.969, 0.958], "i": [6, 0], "c": "k = 15: test 0,958 — powoli spada. Im więcej sąsiadów, tym bardziej model „uśrednia” i gubi szczegóły (przeoczeń: 6)."}, "6.0": {"m": [0.967, 0.944], "i": [8, 0], "c": "k = 25: test 0,944 — powoli spada. Im więcej sąsiadów, tym bardziej model „uśrednia” i gubi szczegóły (przeoczeń: 8)."}, "7.0": {"m": [0.948, 0.937], "i": [8, 1], "c": "k = 51: głosuje 51 sąsiadów — to już „pół miasta”. Granica rozmywa się, test 0,937, trening 0,948 — niedouczenie. Przeoczonych złośliwych: 8."}, "8.0": {"m": [0.925, 0.937], "i": [9, 0], "c": "k = 101: głosuje 101 sąsiadów — to już „pół miasta”. Granica rozmywa się, test 0,937, trening 0,925 — niedouczenie. Przeoczonych złośliwych: 9."}, "0.1": {"m": [1.0, 0.937], "i": [4, 5], "c": "<b>Bez skalowania</b>: test 0,937 zamiast 0,951. Odległość liczy prawie tylko „worst area” (setki–tysiące), a cechy w ułamkach (gładkość ~0,1) nic nie znaczą. kNN zawsze ze StandardScaler."}, "1.1": {"m": [0.951, 0.93], "i": [6, 4], "c": "<b>Bez skalowania</b>: test 0,930 zamiast 0,972. Odległość liczy prawie tylko „worst area” (setki–tysiące), a cechy w ułamkach (gładkość ~0,1) nic nie znaczą. kNN zawsze ze StandardScaler."}, "2.1": {"m": [0.946, 0.93], "i": [6, 4], "c": "<b>Bez skalowania</b>: test 0,930 zamiast 0,979. Odległość liczy prawie tylko „worst area” (setki–tysiące), a cechy w ułamkach (gładkość ~0,1) nic nie znaczą. kNN zawsze ze StandardScaler."}, "3.1": {"m": [0.946, 0.944], "i": [5, 3], "c": "<b>Bez skalowania</b>: test 0,944 zamiast 0,979. Odległość liczy prawie tylko „worst area” (setki–tysiące), a cechy w ułamkach (gładkość ~0,1) nic nie znaczą. kNN zawsze ze StandardScaler."}, "4.1": {"m": [0.939, 0.944], "i": [5, 3], "c": "<b>Bez skalowania</b>: test 0,944 zamiast 0,965. Odległość liczy prawie tylko „worst area” (setki–tysiące), a cechy w ułamkach (gładkość ~0,1) nic nie znaczą. kNN zawsze ze StandardScaler."}, "5.1": {"m": [0.939, 0.93], "i": [8, 2], "c": "<b>Bez skalowania</b>: test 0,930 zamiast 0,958. Odległość liczy prawie tylko „worst area” (setki–tysiące), a cechy w ułamkach (gładkość ~0,1) nic nie znaczą. kNN zawsze ze StandardScaler."}, "6.1": {"m": [0.927, 0.937], "i": [7, 2], "c": "<b>Bez skalowania</b>: test 0,937 zamiast 0,944. Odległość liczy prawie tylko „worst area” (setki–tysiące), a cechy w ułamkach (gładkość ~0,1) nic nie znaczą. kNN zawsze ze StandardScaler."}, "7.1": {"m": [0.915, 0.923], "i": [9, 2], "c": "<b>Bez skalowania</b>: test 0,923 zamiast 0,937. Odległość liczy prawie tylko „worst area” (setki–tysiące), a cechy w ułamkach (gładkość ~0,1) nic nie znaczą. kNN zawsze ze StandardScaler."}, "8.1": {"m": [0.908, 0.916], "i": [10, 2], "c": "<b>Bez skalowania</b>: test 0,916 zamiast 0,937. Odległość liczy prawie tylko „worst area” (setki–tysiące), a cechy w ułamkach (gładkość ~0,1) nic nie znaczą. kNN zawsze ze StandardScaler."}} },
      czytanie: '<code>score</code> na teście = odsetek trafień: przy k = 5 i skalowaniu <b>0,979</b> (3 przeoczone złośliwe, 0 fałszywych alarmów).<br><code>predict_proba</code> to po prostu <b>udział głosów</b>: przy k = 5 możliwe są tylko wartości 0; 0,2; 0,4; 0,6; 0,8; 1 — np. 0,6 = „3 z 5 sąsiadów mówi złośliwy”. Model nie ma wag ani ważności cech — „wyjaśnieniem” jest lista sąsiadów (<code>kneighbors()</code>).<br>Trening przy k = 1 zawsze wynosi 1,000 — każdy punkt jest swoim najbliższym sąsiadem — więc trening nic tu nie mówi; patrz na test. {{metoda-ml-przeglad-algorytmow-1|KNeighborsClassifier}}',
      pulapki: [
        '<b>Bez skalowania kNN mierzy złe odległości.</b> „worst area” ma wartości 185–4254, a „mean smoothness” 0,053–0,163 — odległość liczy prawie tylko powierzchnię. Test przy k = 5: <b>0,930</b> bez skalowania vs <b>0,979</b> ze StandardScaler (przeoczeń 6 vs 3). {{metoda-slownik-idiomy-algorytmy-1|kNN/SVM: skaluj, drzewa: nie}}',
        '<b>k = 1 = wykuwanie na pamięć.</b> Trening 1,000, test 0,951 — gorzej niż przy k = 5 (0,979). Jeden nietypowy sąsiad decyduje o wyniku. {{pojecie-overfitting|przeuczenie}}',
        '<b>Za duże k rozmywa granicę.</b> k = 101: trening 0,925, test 0,937 i już <b>9</b> przeoczonych złośliwych. k dobieraj walidacją krzyżową ({{metoda-sklearn-narzedzia-leksykon-11|GridSearchCV}}), nie „na oko”.',
      ],
      kod: 'from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\n\nX, y = load_breast_cancer(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)\nz_skal = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=5)).fit(X_train, y_train)\nbez = KNeighborsClassifier(n_neighbors=5).fit(X_train, y_train)\nprint(round(z_skal.score(X_test, y_test), 3), round(bez.score(X_test, y_test), 3))',
      wynik: '0.979 0.93',
      // karty modeli 2.0 (17.12): rodzina haseł, ścieżka nauki, co sprawdzić potem; kod zwinięty
      klasy: ['KNeighborsClassifier', 'KNeighborsRegressor', 'NearestNeighbors'],
      sciezka: { pojecie: 'pojecie-knn', haslo: 'metoda-ml-przeglad-algorytmow-1', zywy: 'metoda-ml-generalizacja-cv-leakage-api-2', zadanie: 'ml-klasyfikacja/pz-ml-klasyfikacja-03',
        zadanieT: 'Jabłko czy cytryna? Zapytaj sąsiadów' },
      potem: [
        '<b>Czy cechy są przeskalowane?</b> Bez skalowania test spada z 0,979 do 0,930. Sprawdź, czy {{metoda-ml-generalizacja-cv-leakage-api-2|StandardScaler}} stoi w Pipeline przed kNN.',
        '<b>Jakie k wybrać?</b> k = 1 daje test 0,951, k = 5 — 0,979, k = 101 — 0,937. Dobierz k {{pojecie-walidacja-krzyzowa|walidacją krzyżową}} ({{metoda-sklearn-narzedzia-leksykon-11|GridSearchCV}}).',
        '<b>Ilu złośliwych przeoczył?</b> Przy k = 5: 3 przeoczenia i 0 fałszywych alarmów. Patrz na {{pojecie-macierz-pomylek|macierz pomyłek}}, nie tylko na accuracy.',
        '<b>Kto zdecydował?</b> Wypisz sąsiadów jednego przypadku: <code>kneighbors()</code> ({{metoda-ml-nearest-neighbors|NearestNeighbors}}). To jedyne „wyjaśnienie”, jakie daje kNN.'],
      hasla: [
        ['metoda-ml-przeglad-algorytmow-1', 'KNeighborsClassifier', 'głosowanie k sąsiadów — n_neighbors i metryka odległości'],
        ['metoda-ml-knn-regresor', 'KNeighborsRegressor', 'liczba = średnia z sąsiadów'],
        ['metoda-ml-nearest-neighbors', 'NearestNeighbors', 'znajdź najbliższe punkty bez przewidywania (rekomendacje)']],
      porownaj: { etyk: '8 · PORÓWNAJ Z (BREAST_CANCER, TEN SAM PODZIAŁ, TEST)', kol: ['model', 'test', 'przeoczone złośliwe (z 53)', 'co z tego wynika'], wyroznij: 1, wiersze: [
        ['kNN bez skalowania (k=5)', '0,930', '6', 'ten sam model, złe odległości'],
        ['kNN ze skalowaniem (k=5)', '0,979', '3', 'prosty i skuteczny po skalowaniu'],
        ['SVM (SVC, skalowanie)', '0,979', '1', 'też liczy odległości, ale uczy się granicy'],
        ['Regresja logistyczna', '0,986', '1', 'najlepsza tutaj, a do tego daje wagi cech']],
        linki: '{{w:karta/svm|karta: SVM}} {{w:karta/logreg|karta: Regresja logistyczna}} {{w:karta/kmeans|karta: k-means (też „odległości”, ale bez etykiet)}} {{metoda-ml-przeglad-algorytmow-1|Leksykon: KNeighborsClassifier}} {{pojecie-standaryzacja|standaryzacja}} {{lab:ml|Laboratorium → Warsztat ML}}' },
    },
    {
      id: 'drzewo', start: true, nazwa: 'Drzewo decyzyjne', rodzaj: 'kategoria / liczba', gotowa: true, haslo: 'metoda-ml-drzewo-1',
      znaczki: ['DecisionTreeClassifier · DecisionTreeRegressor', 'kategoria / liczba'],
      lead: 'Model, który zadaje kolejne pytania „tak / nie” o cechy — jak gra w „20 pytań” — i na końcu ścieżki daje odpowiedź.',
      doCzego: 'Przewiduje <b>kategorię</b> (złośliwy / łagodny, kupi / nie kupi) albo <b>liczbę</b> (cena) — wersja <code>Regressor</code>. Najlepszy, gdy decyzję trzeba <b>wytłumaczyć człowiekowi</b>: każdą odpowiedź da się przeczytać jako ścieżkę pytań. {{pojecie-klasyfikacja|klasyfikacja}}',
      jakMysli: { svg: '<svg viewBox="0 0 330 150" class="mlp-svg-mini"><rect x="105" y="5" width="120" height="30" rx="5" fill="#2e2f37"/><text x="165" y="24" font-size="9" fill="#f3d48a" text-anchor="middle" font-family="monospace">worst radius ≤ 16,8?</text><line x1="135" y1="35" x2="75" y2="62" stroke="#8a6d2f"/><line x1="195" y1="35" x2="255" y2="62" stroke="#8a6d2f"/><text x="92" y="52" font-size="10" fill="#3f7a52">tak</text><text x="228" y="52" font-size="10" fill="#c62f22">nie</text><rect x="10" y="62" width="130" height="30" rx="5" fill="#2e2f37"/><text x="75" y="81" font-size="9" fill="#f3d48a" text-anchor="middle" font-family="monospace">worst concave ≤ 0,14?</text><rect x="190" y="62" width="130" height="30" rx="5" fill="#2e2f37"/><text x="255" y="81" font-size="9" fill="#f3d48a" text-anchor="middle" font-family="monospace">texture error ≤ 0,47?</text><line x1="230" y1="92" x2="215" y2="115" stroke="#8a6d2f"/><line x1="280" y1="92" x2="295" y2="115" stroke="#8a6d2f"/><rect x="175" y="115" width="75" height="28" rx="5" fill="#3f7a52"/><text x="212" y="133" font-size="11" fill="#fff" text-anchor="middle">łagodny</text><rect x="255" y="115" width="75" height="28" rx="5" fill="#c62f22"/><text x="292" y="133" font-size="11" fill="#fff" text-anchor="middle">złośliwy</text><line x1="50" y1="92" x2="35" y2="115" stroke="#8a6d2f"/><line x1="100" y1="92" x2="120" y2="115" stroke="#8a6d2f"/><rect x="0" y="115" width="75" height="28" rx="5" fill="#3f7a52"/><text x="37" y="133" font-size="11" fill="#fff" text-anchor="middle">łagodny</text><rect x="85" y="115" width="80" height="28" rx="5" fill="#c62f22"/><text x="125" y="133" font-size="11" fill="#fff" text-anchor="middle">złośliwy</text></svg>',
        leg: 'Prawdziwe drzewo z max_depth=2 na breast_cancer (lewa gałąź: tak). Drzewo samo wybiera pytanie, które najlepiej rozdziela klasy, potem to samo w każdej gałęzi. {{metoda-ml-drzewo-2|export_text}} {{metoda-ml-drzewo-3|plot_tree}}' },
      kiedy: { tak: 'decyzję trzeba wyjaśnić; mieszanka cech liczbowych i kategorii; nie chcesz skalować danych.',
        nie: 'liczy się maksymalna skuteczność — wtedy las losowy albo boosting (wiele drzew razem); bardzo mało danych — jedno drzewo łatwo „wykuwa” przypadki.' },
      pokretla: { intro: '', tytul: '4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)', lista: [
        '{{sp-max-depth|max_depth}} — ile pytań po kolei. Więcej → dokładniej na treningu, ale ryzyko przeuczenia. Mniej → prostsze, ogólne reguły.',
        '{{sp-min-samples-leaf|min_samples_leaf}} — ilu przypadków najmniej na końcu ścieżki. Więcej → reguły oparte na grupie, nie na jednym wyjątku.',
        '{{sp-criterion|criterion}} — jak mierzy „porządek” w grupie (<code>gini</code> / <code>entropy</code>); zwykle zostaw domyślne.'] },
      suwak: { typ: 'trening-test', etyk: 'POKRĘĆ: max_depth → TRENING vs TEST (PRAWDZIWE WYNIKI, BREAST_CANCER)', param: 'max_depth', start: 2, skala: [0.85, 1.0], dodatek: 'liści',
        // [wartość, trening, test, liście, komentarz]
        wiersze: [
          ['1', 0.923, 0.923, 2, 'Jedno pytanie: trening = test = 0,923. Model za prosty — jeszcze nie wykorzystał danych (niedouczenie).'],
          ['2', 0.958, 0.909, 4, 'Trening 0,958, test spadł do 0,909 — przy tym podziale druga warstwa pytań akurat nie pomogła. Sprawdź walidacją krzyżową, nie jednym podziałem.'],
          ['3', 0.977, 0.944, 7, 'Najlepszy test (0,944) przy różnicy trening–test 0,033 — to rozsądne ustawienie.'],
          ['4', 0.988, 0.944, 11, 'Test nadal 0,944, ale różnica trening–test urosła do 0,044, a liści jest 11 zamiast 7. Nic nie zyskałeś — wybierz prostsze drzewo (max_depth=3).'],
          ['5', 0.995, 0.937, 15, 'Różnica trening–test 0,058: drzewo zaczyna uczyć się wyjątków na pamięć (przeuczenie). Test spada do 0,937.'],
          ['6', 0.998, 0.937, 17, 'Różnica trening–test 0,061: przeuczenie. Test 0,937.'],
          ['8', 1.0, 0.923, 18, 'Trening 1,000 = drzewo zna każdy przypadek na pamięć. Test spada do 0,923 (różnica 0,077) — przeuczenie.'],
          ['10', 1.0, 0.923, 18, 'Bez zmian względem 8: drzewo już przy 18 liściach rozdzieliło cały trening, głębiej nie ma czego dzielić.'],
          ['None', 1.0, 0.923, 18, 'Bez limitu (domyślnie): trening 1,000, test 0,923 — to samo co przy 8. Dlatego max_depth warto ustawiać ręcznie.']],
        leg: 'Słupki od 0,85 do 1,00, żeby różnice były widoczne. Każda wartość policzona w sklearn (DecisionTreeClassifier, random_state=42).' },
      czytanie: '<code>score</code> na teście = odsetek trafień (0,944 = 94,4% guzów dobrze rozpoznanych).<br>{{sa-feature-importances|feature_importances_}} — ile każda cecha pomogła (sumują się do 1): <b>worst radius 0,76</b>, worst concave points 0,13, texture error 0,05. Przy max_depth=3 drzewo opiera się prawie na jednej cesze.<br>Do decyzji medycznej ważniejsze od accuracy jest, ilu złośliwych przeoczył → {{pojecie-macierz-pomylek|macierz pomyłek}} {{metoda-ml-confusion-matrix-metryki-4|recall}} {{w:metryki|📏 Metryki}}',
      pulapki: [
        'Bez {{sp-max-depth|max_depth}} (None): trening <b>1,000</b>, test <b>0,923</b> — drzewo ma 18 liści i nauczyło się wyjątków na pamięć. Przy max_depth=3 test jest lepszy: <b>0,944</b>. {{pojecie-overfitting|przeuczenie}}',
        'Skalowanie nic nie zmienia: z {{metoda-ml-generalizacja-cv-leakage-api-2|StandardScaler}} i bez — test 0,944. Drzewo pyta „czy ≤ próg”, a nie liczy odległości (inaczej niż kNN i SVM). {{metoda-slownik-idiomy-algorytmy-1|standaryzacja: kNN/SVM tak, drzewa nie}}',
      ],
      kod: 'from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\n\nX, y = load_breast_cancer(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)\nmodel = DecisionTreeClassifier(max_depth=3, random_state=42).fit(X_train, y_train)\nprint(round(model.score(X_test, y_test), 3))',
      wynik: '0.944',
      // karty modeli 2.0 (17.12, próbka): rodzina haseł („jak ustawić w kodzie”), ścieżka nauki, co sprawdzić potem; kod zwinięty
      klasy: ['DecisionTreeClassifier', 'DecisionTreeRegressor'],
      sciezka: { pojecie: 'pojecie-drzewo-decyzyjne', haslo: 'metoda-ml-drzewo-1', zywy: 'metoda-ml-drzewo-1', zadanie: 'ml-klasyfikacja/pz-ml-klasyfikacja-06',
        zadanieT: 'Kto kupi dom letniskowy?' },
      potem: [
        '<b>Ilu ważnych przypadków nie złapał?</b> Accuracy 0,944 nie mówi, czy pomyłki to przeoczone złośliwe guzy. Sprawdź {{pojecie-macierz-pomylek|macierz pomyłek}} i {{metoda-ml-confusion-matrix-metryki-4|recall}}.',
        '<b>Czy wynik nie jest przypadkiem?</b> Przy jednym podziale max_depth=2 wypadł gorzej niż 1. Porównaj głębokości {{pojecie-walidacja-krzyzowa|walidacją krzyżową}}.',
        '<b>Na czym opiera decyzje?</b> Wypisz reguły ({{metoda-ml-drzewo-2|export_text}}) i ważność cech ({{sa-feature-importances|feature_importances_}}). Jedna cecha z ważnością 0,76 to sygnał do sprawdzenia danych.',
        '<b>Czy wiele drzew zrobi to lepiej?</b> Gdy liczy się skuteczność, a nie czytelność, spróbuj {{w:karta/las|lasu losowego}} albo {{w:karta/gb|boostingu}}.'],
      hasla: [
        ['metoda-ml-drzewo-1', 'DecisionTreeClassifier', 'drzewo do kategorii — pokrętła max_depth i min_samples_leaf na wykresie granicy'],
        ['metoda-ml-drzewo-regresor', 'DecisionTreeRegressor', 'drzewo do liczb — schodkowa linia zamiast prostej'],
        ['metoda-ml-drzewo-criterion', 'criterion', 'gini czy entropy — jak drzewo mierzy „bałagan”'],
        ['metoda-ml-przeglad-algorytmow-3', 'max_depth a przeuczenie', 'trening vs test przy rosnącej głębokości'],
        ['metoda-ml-drzewo-2', 'export_text', 'reguły drzewa jako tekst'],
        ['metoda-ml-drzewo-3', 'plot_tree', 'rysunek drzewa'],
        ['sp-ccp-alpha', 'ccp_alpha', 'przycinanie gotowego drzewa (Słownik parametrów)']],
      porownaj: { etyk: '8 · PORÓWNAJ Z (TEN SAM PODZIAŁ, TEST)', kol: ['model', 'test', 'co z tego wynika'], wyroznij: 0, wiersze: [
        ['Drzewo (max_depth=3)', '0,944', 'najłatwiejsze do wytłumaczenia'],
        ['Las losowy', '0,958', 'wiele drzew razem — stabilniej, ale trudniej wyjaśnić'],
        ['Regresja logistyczna', '0,986', 'na tych danych prosty model liniowy wygrywa — nie zawsze „mądrzejszy” = lepszy']],
        linki: '{{w:karta/las|karta: Las losowy}} {{w:karta/logreg|karta: Regresja logistyczna}} {{lab:ml|Laboratorium → Warsztat ML: pokręć sam}} {{lab:zywe/metoda-ml-generalizacja-cv-leakage-4|Żywe wzory → Przeuczenie}} {{metoda-ml-drzewo-1|Leksykon: DecisionTreeClassifier}} {{metoda-ml-przeglad-algorytmow-3|max_depth a przeuczenie}} {{pojecie-las-losowy|las losowy}}' },
    },
    {
      id: 'las', nazwa: 'Las losowy', rodzaj: 'kategoria / liczba', gotowa: true, haslo: 'metoda-ml-przeglad-algorytmow-4',
      znaczki: ['RandomForestClassifier · RandomForestRegressor', 'kategoria / liczba'],
      lead: 'Setka drzew decyzyjnych, z których każde uczyło się na trochę innych danych — a odpowiedź to wynik ich głosowania. Jak pytanie wielu lekarzy zamiast jednego.',
      doCzego: 'Przewiduje <b>kategorię</b> albo <b>liczbę</b> (<code>RandomForestRegressor</code> — średnia z drzew). Bardzo mocny „model na start”: działa dobrze prawie bez strojenia, nie wymaga skalowania, radzi sobie z nieliniowymi zależnościami. Płacisz czytelnością — 100 drzew nie przeczytasz jak jednego. {{pojecie-las-losowy|las losowy}} {{pojecie-ensemble|ensemble}}',
      jakMysli: { svg: '<svg viewBox="0 0 330 140" class="mlp-svg-mini"><g fill="#2e2f37"><circle cx="45" cy="18" r="7"/><circle cx="28" cy="45" r="6"/><circle cx="62" cy="45" r="6"/><circle cx="135" cy="18" r="7"/><circle cx="118" cy="45" r="6"/><circle cx="152" cy="45" r="6"/><circle cx="225" cy="18" r="7"/><circle cx="208" cy="45" r="6"/><circle cx="242" cy="45" r="6"/></g><g stroke="#8a6d2f"><line x1="45" y1="18" x2="28" y2="45"/><line x1="45" y1="18" x2="62" y2="45"/><line x1="135" y1="18" x2="118" y2="45"/><line x1="135" y1="18" x2="152" y2="45"/><line x1="225" y1="18" x2="208" y2="45"/><line x1="225" y1="18" x2="242" y2="45"/><line x1="45" y1="70" x2="290" y2="108"/><line x1="135" y1="70" x2="290" y2="108"/><line x1="225" y1="70" x2="290" y2="108"/></g><rect x="13" y="58" width="64" height="18" rx="4" fill="#3f7a52"/><text x="45" y="71" font-size="10" fill="#fff" text-anchor="middle">łagodny</text><rect x="103" y="58" width="64" height="18" rx="4" fill="#c62f22"/><text x="135" y="71" font-size="10" fill="#fff" text-anchor="middle">złośliwy</text><rect x="193" y="58" width="64" height="18" rx="4" fill="#3f7a52"/><text x="225" y="71" font-size="10" fill="#fff" text-anchor="middle">łagodny</text><rect x="245" y="100" width="82" height="28" rx="5" fill="#3f7a52"/><text x="286" y="118" font-size="11" fill="#fff" text-anchor="middle">łagodny 2:1</text><text x="12" y="100" font-size="9.5" fill="#5b5346">każde drzewo: losowa próbka wierszy</text><text x="12" y="113" font-size="9.5" fill="#5b5346">+ losowe cechy przy każdym pytaniu</text><text x="12" y="126" font-size="9.5" fill="#5b5346">→ każde myli się inaczej</text></svg>',
        leg: 'Pojedyncze drzewo jest „nerwowe” — mała zmiana danych daje inne drzewo. Las uczy wiele różnych drzew (losowe próbki wierszy i cech) i głosuje. Pomyłki pojedynczych drzew się znoszą, zostaje to, w czym się zgadzają. {{metoda-slownik-idiomy-algorytmy-2|bagging vs boosting}} {{metoda-ml-bagging-boosting|bagging}}' },
      kiedy: { tak: 'potrzebujesz mocnego wyniku szybko, bez długiego strojenia; dane mają nieliniowe zależności i mieszankę cech; chcesz z grubsza wiedzieć, które cechy są ważne.',
        nie: 'decyzję trzeba wyjaśnić krok po kroku (wtedy jedno drzewo albo regresja logistyczna); potrzebny bardzo mały, szybki model; dane są „prawie liniowe” — tu regresja logistyczna wygrywa (0,986 vs 0,958).' },
      pokretla: { intro: '', tytul: '4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)', lista: [
        '{{sp-n-estimators|n_estimators}} — ile drzew. Więcej → stabilniejszy wynik (mniej zależy od losowania), ale dłuższe liczenie. Las <b>nie przeucza się</b> od liczby drzew — po pewnym czasie po prostu przestaje się poprawiać.',
        '{{sp-max-depth|max_depth}} / {{sp-min-samples-leaf|min_samples_leaf}} — jak głębokie są drzewa. Domyślnie bez limitu; ograniczenie przydaje się przy małych, zaszumionych danych.',
        '{{sp-max-features|max_features}} — ile losowych cech drzewo ogląda przy każdym pytaniu (domyślnie √liczby cech). Mniej → drzewa bardziej różne. {{metoda-ml-przeglad-algorytmow-4|RandomForestClassifier}}'] },
      suwak: { typ: 'siatka', etyk: 'POKRĘĆ: n_estimators → TEST I STABILNOŚĆ (PRAWDZIWE WYNIKI, BREAST_CANCER)', leg: 'RandomForestClassifier(n_estimators, random_state=42), bez skalowania (drzewom niepotrzebne). Słupki od 0,85 do 1,00. „Stabilność” = ten sam model wytrenowany z 5 różnymi random_state (0, 1, 2, 3, 42) — jak bardzo wynik zależy od losowania.', "par": [{"n": "n_estimators", "w": ["1", "3", "5", "10", "25", "50", "100", "200", "500"], "start": 6, "pod": "(liczba drzew)"}], "miary": [{"n": "trening", "kolor": "#3d6a8a", "skala": [0.85, 1.0], "d": 3}, {"n": "test (random_state=42)", "kolor": "#3f7a52", "skala": [0.85, 1.0], "d": 3}], "info": ["test przy 5 różnych random_state (min – max)"], "w": {"0": {"m": [0.986, 0.923], "i": ["0,923 – 0,951"], "c": "1 drzewo = zwykłe drzewo bez limitu, uczone na losowej próbce: test 0,923. Przy 5 różnych random_state test skacze od 0,923 do 0,951 — bardzo niestabilnie."}, "1": {"m": [0.995, 0.944], "i": ["0,944 – 0,972"], "c": "3 drzewa: test 0,944. Głosowanie już pomaga, ale wynik wciąż zależy od losowania: 0,944–0,972 przy 5 ziarnach."}, "2": {"m": [1.0, 0.937], "i": ["0,937 – 0,965"], "c": "5 drzew: test 0,937. Głosowanie już pomaga, ale wynik wciąż zależy od losowania: 0,937–0,965 przy 5 ziarnach."}, "3": {"m": [1.0, 0.951], "i": ["0,944 – 0,972"], "c": "10 drzew: test 0,951. Głosowanie już pomaga, ale wynik wciąż zależy od losowania: 0,944–0,972 przy 5 ziarnach."}, "4": {"m": [1.0, 0.951], "i": ["0,951 – 0,965"], "c": "25 drzew: test 0,951, przy 5 ziarnach 0,951–0,965 — coraz stabilniej."}, "5": {"m": [1.0, 0.951], "i": ["0,951 – 0,958"], "c": "50 drzew: test 0,951, przy 5 ziarnach 0,951–0,958 — coraz stabilniej."}, "6": {"m": [1.0, 0.958], "i": ["0,958 – 0,958"], "c": "Domyślne 100 drzew: test 0,958, a przy każdym z 5 ziaren dokładnie 0,958 — wynik przestał zależeć od losowania. Tu zwykle kończysz."}, "7": {"m": [1.0, 0.958], "i": ["0,958 – 0,958"], "c": "200 drzew: test 0,958 (ziarna: zawsze 0,958) — więcej drzew już nic nie daje, tylko liczy się dłużej. Ale też <b>nie szkodzi</b>: las nie przeucza się od liczby drzew."}, "8": {"m": [1.0, 0.958], "i": ["0,958 – 0,958"], "c": "500 drzew: test 0,958 (ziarna: zawsze 0,958) — więcej drzew już nic nie daje, tylko liczy się dłużej. Ale też <b>nie szkodzi</b>: las nie przeucza się od liczby drzew."}} },
      czytanie: '<code>score</code> na teście = odsetek trafień: <b>0,958</b> (4 przeoczone złośliwe, 2 fałszywe alarmy). Trening prawie zawsze wynosi 1,000 — drzewa bez limitu znają trening na pamięć — więc <b>trening nic tu nie mówi</b>. Zamiast osobnego zbioru możesz użyć <code>oob_score=True</code>: każde drzewo jest sprawdzane na wierszach, których nie widziało → tu 0,962.<br>{{sa-feature-importances|feature_importances_}} (sumują się do 1): worst area 0,150, worst concave points 0,127, mean concave points 0,105, worst radius 0,087, worst perimeter 0,080. <code>predict_proba</code> = udział drzew głosujących za klasą (0,7 = 70 ze 100 drzew).',
      pulapki: [
        '<b>Trening 1,000 to nie sukces.</b> Przy ≥ 5 drzewach las ma na treningu 1,000 — a na teście 0,937–0,958. Oceniaj na teście albo przez <code>oob_score_</code> (0,962). {{pojecie-overfitting|przeuczenie}}',
        '<b>Ważność cech rozkłada się na „bliźniaki”.</b> Rozmiar guza mierzą 3 cechy (worst area 0,150, worst radius 0,087, worst perimeter 0,080) — las dzieli ważność między nie. Jedno drzewo (max_depth=3) dało prawie wszystko jednej: worst radius 0,76. Niska ważność ≠ cecha bez znaczenia.',
        '<b>Mało drzew = wynik z loterii.</b> Przy 1 drzewie test zależnie od random_state: 0,923–0,951; przy 10 drzewach: 0,944–0,972; przy 100: zawsze 0,958. Nie porównuj modeli na lesie z kilkoma drzewami. {{sp-random-state|random_state}}',
      ],
      kod: 'from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import RandomForestClassifier\n\nX, y = load_breast_cancer(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)\nlas = RandomForestClassifier(n_estimators=100, oob_score=True, random_state=42).fit(X_train, y_train)\nprint(round(las.score(X_train, y_train), 3), round(las.score(X_test, y_test), 3), round(las.oob_score_, 3))',
      wynik: '1.0 0.958 0.962',
      // karty modeli 2.0 (17.12): rodzina haseł, ścieżka nauki, co sprawdzić potem; kod zwinięty
      klasy: ['RandomForestClassifier', 'RandomForestRegressor', 'ExtraTreesClassifier', 'ExtraTreesRegressor', 'BaggingClassifier', 'BaggingRegressor'],
      sciezka: { pojecie: 'pojecie-las-losowy', haslo: 'metoda-ml-przeglad-algorytmow-4', zadanie: 'ml-zespoly/pz-ml-zespoly-02',
        zadanieT: 'Jedno drzewo czy cały las?' },
      potem: [
        '<b>Ile las naprawdę umie?</b> Trening 1,000 nic nie mówi. Patrz na test (0,958) albo na ocenę bez osobnego zbioru: {{sa-oob-score|oob_score_}} (0,962).',
        '<b>Czy drzew jest dość?</b> Przy 10 drzewach test skacze od 0,944 do 0,972, przy 100 stoi w miejscu. Sprawdź kilka {{sp-random-state|random_state}}, zanim porównasz modele.',
        '<b>Które cechy są ważne?</b> {{sa-feature-importances|feature_importances_}} dzieli ważność między podobne cechy. Sprawdź też {{metoda-ml-n-permutation-importance|permutation_importance}} na teście.',
        '<b>Czy prostszy model nie wystarczy?</b> Regresja logistyczna ma tu 0,986 wobec 0,958. Porównaj {{w:karta/logreg|regresję logistyczną}} i {{w:karta/gb|boosting}} na tych samych foldach ({{metoda-ml-porownanie-algorytmow|porównanie algorytmów}}).'],
      hasla: [
        ['metoda-ml-przeglad-algorytmow-4', 'RandomForestClassifier', 'las do kategorii — n_estimators i max_depth'],
        ['metoda-sklearn-narzedzia-leksykon-5', 'RandomForestRegressor', 'las do liczb — średnia ze schodków wielu drzew (też ExtraTrees)'],
        ['metoda-ml-bagging', 'BaggingClassifier', 'głosowanie dowolnych modeli uczonych na losowych próbkach'],
        ['metoda-ml-bagging-boosting', 'bagging vs boosting', 'drzewa uczone obok siebie czy po kolei'],
        ['sa-oob-score', 'oob_score_', 'ocena na wierszach, których drzewo nie widziało (Słownik parametrów)']],
      porownaj: { etyk: '8 · PORÓWNAJ Z (BREAST_CANCER, TEN SAM PODZIAŁ, TEST)', kol: ['model', 'test', 'przeoczone złośliwe (z 53)', 'co z tego wynika'], wyroznij: 1, wiersze: [
        ['Drzewo (max_depth=3)', '0,944', '5', 'jedno drzewo — czytelne, mniej stabilne'],
        ['Las losowy (100 drzew)', '0,958', '4', 'głosowanie wielu drzew poprawia wynik'],
        ['Gradient Boosting (domyślny)', '0,958', '5', 'drzewa uczone po kolei — tu bez zysku'],
        ['Regresja logistyczna', '0,986', '1', 'na „prawie liniowych” danych prosty model wygrywa']],
        linki: '{{w:karta/drzewo|karta: Drzewo}} {{w:karta/gb|karta: Gradient Boosting}} {{metoda-ml-przeglad-algorytmow-4|Leksykon: RandomForestClassifier}} {{metoda-sklearn-narzedzia-leksykon-5|RandomForestRegressor}} {{metoda-ml-porownanie-algorytmow|porównanie algorytmów z CV}} {{lab:ml|Laboratorium → Warsztat ML}}' },
    },
    {
      id: 'gb', nazwa: 'Gradient Boosting', rodzaj: 'kategoria / liczba', gotowa: true, haslo: 'metoda-ml-przeglad-algorytmow-5',
      znaczki: ['GradientBoostingRegressor · GradientBoostingClassifier', 'kategoria / liczba'],
      lead: 'Drzewa uczone po kolei: każde następne poprawia błędy wszystkich poprzednich — małym krokiem. Jak uczeń, który po każdym sprawdzianie ćwiczy tylko to, co zrobił źle.',
      doCzego: 'Przewiduje <b>liczbę</b> albo <b>kategorię</b>. Na danych tabelarycznych (tabele z cechami) boosting to często <b>najmocniejszy</b> model — ale tylko po strojeniu. W przeciwieństwie do lasu źle ustawiony potrafi się mocno przeuczyć. Tu pokazany na regresji (diabetes), bo tam różnice są najlepiej widać. {{pojecie-ensemble|ensemble}} {{metoda-slownik-idiomy-algorytmy-2|bagging vs boosting}}',
      jakMysli: { svg: '<svg viewBox="0 0 330 140" class="mlp-svg-mini"><line x1="20" y1="28" x2="320" y2="28" stroke="#3f7a52" stroke-width="2" stroke-dasharray="5 4"/><text x="318" y="22" font-size="10" fill="#3f7a52" text-anchor="end">prawdziwa wartość</text><line x1="20" y1="120" x2="320" y2="120" stroke="#9a907c"/><rect x="40" y="70" width="34" height="50" fill="#3d6a8a"/><rect x="110" y="70" width="34" height="50" fill="#3d6a8a" opacity=".55"/><rect x="110" y="50" width="34" height="20" fill="#3d6a8a"/><rect x="180" y="50" width="34" height="70" fill="#3d6a8a" opacity=".55"/><rect x="180" y="39" width="34" height="11" fill="#3d6a8a"/><rect x="250" y="39" width="34" height="81" fill="#3d6a8a" opacity=".55"/><rect x="250" y="33" width="34" height="6" fill="#3d6a8a"/><g stroke="#c62f22" stroke-width="1.5"><line x1="80" y1="28" x2="80" y2="70"/><line x1="150" y1="28" x2="150" y2="50"/><line x1="220" y1="28" x2="220" y2="39"/><line x1="290" y1="28" x2="290" y2="33"/></g><text x="57" y="134" font-size="9.5" fill="#5b5346" text-anchor="middle">drzewo 1</text><text x="127" y="134" font-size="9.5" fill="#5b5346" text-anchor="middle">+ drzewo 2</text><text x="197" y="134" font-size="9.5" fill="#5b5346" text-anchor="middle">+ drzewo 3</text><text x="267" y="134" font-size="9.5" fill="#5b5346" text-anchor="middle">+ drzewo 4 …</text></svg>',
        leg: 'Drzewo 1 zgaduje z grubsza. Drzewo 2 uczy się <b>pozostałego błędu</b> (czerwona kreska) i dokłada swoją poprawkę — pomnożoną przez <code>learning_rate</code>, żeby nie „przestrzelić”. I tak dalej, aż błąd na treningu prawie zniknie — dlatego łatwo przesadzić. {{metoda-ml-przeglad-algorytmow-5|GradientBoosting}} {{pojecie-spadek-gradientu|spadek gradientu}}' },
      kiedy: { tak: 'dane tabelaryczne, liczy się skuteczność; masz czas na strojenie i walidację krzyżową; zależności nieliniowe i interakcje cech.',
        nie: 'brak czasu na strojenie — las losowy daje dobry wynik od razu; mało danych i dużo szumu (łatwo przeuczyć); dane prawie liniowe — tu regresja liniowa ma 0,485, a domyślny boosting tylko 0,424.' },
      pokretla: { intro: '', tytul: '4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)', lista: [
        '{{sp-learning-rate|learning_rate}} — jak dużą część poprawki dodaje każde drzewo. Mniej → ostrożniej, potrzeba więcej drzew, zwykle lepszy test. Więcej → szybciej, ale łatwo o przeuczenie.',
        '{{sp-n-estimators|n_estimators}} — ile drzew po kolei. Inaczej niż w lesie: <b>za dużo drzew szkodzi</b>, bo każde kolejne dopasowuje szum. Działa w parze z learning_rate.',
        '{{sp-max-depth|max_depth}} — głębokość każdego drzewa (domyślnie 3 — małe drzewka). Pomocne też {{sp-n-iter-no-change|n_iter_no_change}} (early stopping): przestań dokładać drzewa, gdy walidacja przestaje się poprawiać.'] },
      suwak: { typ: 'siatka', etyk: 'POKRĘĆ: learning_rate × n_estimators → TRENING vs TEST R² (PRAWDZIWE WYNIKI, DIABETES)', leg: 'GradientBoostingRegressor(learning_rate, n_estimators, random_state=42) na diabetes, podział 75/25, random_state=42. Słupki R² od 0 do 1 (wartość ujemna = gorzej niż zgadywanie średnią). Dla porównania: regresja liniowa 0,485, las losowy 0,456.', "par": [{"n": "learning_rate", "w": ["0,01", "0,05", "0,1", "0,5", "1,0"], "start": 2, "pod": "(wielkość kroku)"}, {"n": "n_estimators", "w": ["10", "50", "100", "200", "500"], "start": 2, "pod": "(liczba drzew)"}], "miary": [{"n": "trening R²", "kolor": "#3d6a8a", "skala": [0, 1.0], "d": 3}, {"n": "test R²", "kolor": "#3f7a52", "skala": [0, 1.0], "d": 3}], "mapa": 1, "w": {"0.0": {"m": [0.094, 0.066], "c": "Za mało nauki: 10 drzew × krok 0,01 to za mało, żeby dojść do celu. Trening 0,094, test 0,066 — niedouczenie. Dodaj drzew albo zwiększ learning_rate."}, "0.1": {"m": [0.342, 0.282], "c": "Za mało nauki: 50 drzew × krok 0,01 to za mało, żeby dojść do celu. Trening 0,342, test 0,282 — niedouczenie. Dodaj drzew albo zwiększ learning_rate."}, "0.2": {"m": [0.498, 0.407], "c": "Trening 0,498, test 0,407. Rozsądnie, ale da się lepiej — szukaj na mapie obok."}, "0.3": {"m": [0.639, 0.466], "c": "Najlepszy test w siatce: R² 0,466 (learning_rate 0,01, 200 drzew). Małe kroki i umiarkowana liczba drzew. Uwaga: zwykła regresja liniowa ma tu 0,485 — boosting nie zawsze wygrywa."}, "0.4": {"m": [0.764, 0.461], "c": "Przeuczenie: trening 0,764, test tylko 0,461 (różnica 0,303). Przy takim kroku i liczbie drzew model poprawia już szum treningu. Zmniejsz learning_rate albo liczbę drzew (albo włącz early stopping)."}, "1.0": {"m": [0.347, 0.285], "c": "Za mało nauki: 10 drzew × krok 0,05 to za mało, żeby dojść do celu. Trening 0,347, test 0,285 — niedouczenie. Dodaj drzew albo zwiększ learning_rate."}, "1.1": {"m": [0.678, 0.466], "c": "Trening 0,678, test 0,466. Blisko najlepszego."}, "1.2": {"m": [0.771, 0.456], "c": "Przeuczenie: trening 0,771, test tylko 0,456 (różnica 0,315). Przy takim kroku i liczbie drzew model poprawia już szum treningu. Zmniejsz learning_rate albo liczbę drzew (albo włącz early stopping)."}, "1.3": {"m": [0.846, 0.437], "c": "Przeuczenie: trening 0,846, test tylko 0,437 (różnica 0,409). Przy takim kroku i liczbie drzew model poprawia już szum treningu. Zmniejsz learning_rate albo liczbę drzew (albo włącz early stopping)."}, "1.4": {"m": [0.953, 0.4], "c": "Przeuczenie: trening 0,953, test tylko 0,400 (różnica 0,553). Przy takim kroku i liczbie drzew model poprawia już szum treningu. Zmniejsz learning_rate albo liczbę drzew (albo włącz early stopping)."}, "2.0": {"m": [0.505, 0.404], "c": "Trening 0,505, test 0,404. Rozsądnie, ale da się lepiej — szukaj na mapie obok."}, "2.1": {"m": [0.769, 0.442], "c": "Przeuczenie: trening 0,769, test tylko 0,442 (różnica 0,327). Przy takim kroku i liczbie drzew model poprawia już szum treningu. Zmniejsz learning_rate albo liczbę drzew (albo włącz early stopping)."}, "2.2": {"m": [0.85, 0.424], "c": "Ustawienia domyślne. Przeuczenie: trening 0,850, test tylko 0,424 (różnica 0,426). Przy takim kroku i liczbie drzew model poprawia już szum treningu. Zmniejsz learning_rate albo liczbę drzew (albo włącz early stopping)."}, "2.3": {"m": [0.937, 0.395], "c": "Przeuczenie: trening 0,937, test tylko 0,395 (różnica 0,542). Przy takim kroku i liczbie drzew model poprawia już szum treningu. Zmniejsz learning_rate albo liczbę drzew (albo włącz early stopping)."}, "2.4": {"m": [0.993, 0.353], "c": "Przeuczenie: trening 0,993, test tylko 0,353 (różnica 0,640). Przy takim kroku i liczbie drzew model poprawia już szum treningu. Zmniejsz learning_rate albo liczbę drzew (albo włącz early stopping)."}, "3.0": {"m": [0.761, 0.449], "c": "Przeuczenie: trening 0,761, test tylko 0,449 (różnica 0,312). Przy takim kroku i liczbie drzew model poprawia już szum treningu. Zmniejsz learning_rate albo liczbę drzew (albo włącz early stopping)."}, "3.1": {"m": [0.962, 0.258], "c": "Przeuczenie: trening 0,962, test tylko 0,258 (różnica 0,704). Przy takim kroku i liczbie drzew model poprawia już szum treningu. Zmniejsz learning_rate albo liczbę drzew (albo włącz early stopping)."}, "3.2": {"m": [0.994, 0.245], "c": "Przeuczenie: trening 0,994, test tylko 0,245 (różnica 0,749). Przy takim kroku i liczbie drzew model poprawia już szum treningu. Zmniejsz learning_rate albo liczbę drzew (albo włącz early stopping)."}, "3.3": {"m": [1.0, 0.214], "c": "Przeuczenie: trening 1,000, test tylko 0,214 (różnica 0,786). Przy takim kroku i liczbie drzew model poprawia już szum treningu. Zmniejsz learning_rate albo liczbę drzew (albo włącz early stopping)."}, "3.4": {"m": [1.0, 0.213], "c": "Przeuczenie: trening 1,000, test tylko 0,213 (różnica 0,787). Przy takim kroku i liczbie drzew model poprawia już szum treningu. Zmniejsz learning_rate albo liczbę drzew (albo włącz early stopping)."}, "4.0": {"m": [0.79, 0.127], "c": "Przeuczenie: trening 0,790, test tylko 0,127 (różnica 0,663). Przy takim kroku i liczbie drzew model poprawia już szum treningu. Zmniejsz learning_rate albo liczbę drzew (albo włącz early stopping)."}, "4.1": {"m": [0.991, -0.16], "c": "Kroki za duże: trening 0,991, test R² −0,160 — <b>gorzej niż zgadywanie średnią</b>. Każde drzewo poprawia poprzednie „na pełny gaz” i model wykuwa szum treningu."}, "4.2": {"m": [1.0, -0.166], "c": "Kroki za duże: trening 1,000, test R² −0,166 — <b>gorzej niż zgadywanie średnią</b>. Każde drzewo poprawia poprzednie „na pełny gaz” i model wykuwa szum treningu."}, "4.3": {"m": [1.0, -0.166], "c": "Kroki za duże: trening 1,000, test R² −0,166 — <b>gorzej niż zgadywanie średnią</b>. Każde drzewo poprawia poprzednie „na pełny gaz” i model wykuwa szum treningu."}, "4.4": {"m": [1.0, -0.166], "c": "Kroki za duże: trening 1,000, test R² −0,166 — <b>gorzej niż zgadywanie średnią</b>. Każde drzewo poprawia poprzednie „na pełny gaz” i model wykuwa szum treningu."}} },
      czytanie: '<b>Test R²</b> czytasz jak w regresji liniowej: domyślne ustawienia (0,1 × 100 drzew) dają <b>0,424</b> przy treningu 0,850 — duża różnica = przeuczenie. {{metoda-ml-r2|R²}}<br>{{sa-feature-importances|feature_importances_}}: bmi 0,377, s5 0,216, bp 0,105 — te same cechy, które w regresji liniowej mają największe wagi.<br><code>staged_predict(X_test)</code> daje wynik po 1, 2, 3… drzewach — tak rysuje się krzywą „ile drzew wystarczy”. Early stopping (<code>n_iter_no_change=10</code>, <code>validation_fraction=0.2</code>) sam zatrzymał się po <b>25</b> drzewach: test 0,469.',
      pulapki: [
        '<b>Za duży krok = gorzej niż średnia.</b> learning_rate = 1,0 i 100+ drzew: trening <b>1,000</b>, test R² <b>−0,166</b> — model przewiduje gorzej niż „zawsze średnia”. {{pojecie-overfitting|przeuczenie}}',
        '<b>Więcej drzew może szkodzić</b> (inaczej niż w lesie). Przy learning_rate 0,1: 100 drzew → test 0,424, 500 drzew → 0,353. Liczbę drzew dobieraj walidacją albo early stopping (tu: 25 drzew, 0,469).',
        '<b>„Najmocniejszy model” nie zawsze wygrywa.</b> Na diabetes nawet najlepsza kombinacja z siatki (0,466) jest słabsza od zwykłej regresji liniowej (0,485). Zawsze porównaj z prostym modelem. {{metoda-slownik-idiomy-algorytmy-3|nie ma jednego najlepszego}}',
      ],
      kod: 'from sklearn.datasets import load_diabetes\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import GradientBoostingRegressor\n\nX, y = load_diabetes(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)\ngb = GradientBoostingRegressor(random_state=42).fit(X_train, y_train)\nwolny = GradientBoostingRegressor(learning_rate=0.01, n_estimators=200, random_state=42).fit(X_train, y_train)\nprint(round(gb.score(X_train, y_train), 3), round(gb.score(X_test, y_test), 3))\nprint(round(wolny.score(X_test, y_test), 3))',
      wynik: '0.85 0.424\n0.466',
      // karty modeli 2.0 (17.12): rodzina haseł, ścieżka nauki, co sprawdzić potem; kod zwinięty
      klasy: ['GradientBoostingClassifier', 'GradientBoostingRegressor', 'HistGradientBoostingClassifier', 'HistGradientBoostingRegressor', 'XGBClassifier', 'XGBRegressor', 'LGBMClassifier', 'LGBMRegressor', 'CatBoostClassifier', 'CatBoostRegressor', 'AdaBoostClassifier', 'AdaBoostRegressor'],
      sciezka: { pojecie: 'pojecie-boosting', haslo: 'metoda-ml-przeglad-algorytmow-5', zadanie: 'ml-zespoly/pz-ml-zespoly-03',
        zadanieT: 'Boosting: ile drzew to za dużo?' },
      potem: [
        '<b>Ile drzew wystarczy?</b> Przy learning_rate 0,1 test spada z 0,424 (100 drzew) do 0,353 (500 drzew). Włącz early stopping ({{sp-n-iter-no-change|n_iter_no_change}}) — tu zatrzymał się po 25 drzewach.',
        '<b>Czy model się przeuczył?</b> Trening 0,850, test 0,424 — to duża różnica. Porównuj trening z testem przy każdej zmianie {{sp-learning-rate|learning_rate}}.',
        '<b>Czy wygrywa z prostym modelem?</b> Najlepsza kombinacja z siatki (0,466) przegrywa z {{w:karta/reglin|regresją liniową}} (0,485). Zawsze miej punkt odniesienia.',
        '<b>Czy da się szybciej?</b> Przy dużych danych spróbuj {{metoda-ml-hist-gb|HistGradientBoosting}} albo {{metoda-ml-lgbm-classifier|LightGBM}} z wczesnym zatrzymaniem ({{metoda-ml-xgboost-lightgbm|early_stopping_rounds}}).'],
      hasla: [
        ['metoda-ml-przeglad-algorytmow-5', 'GradientBoostingRegressor', 'boosting do liczb — learning_rate × liczba drzew'],
        ['metoda-ml-gb-klasyfikator', 'GradientBoostingClassifier', 'boosting do kategorii'],
        ['metoda-ml-hist-gb', 'HistGradientBoostingClassifier', 'szybki boosting, sam radzi sobie z pustymi polami'],
        ['metoda-ml-hist-gb-regresor', 'HistGradientBoostingRegressor', 'szybki boosting do liczb'],
        ['metoda-ml-xgb-classifier', 'XGBClassifier', 'boosting z biblioteki xgboost'],
        ['metoda-ml-xgb-regressor', 'XGBRegressor', 'XGBoost do liczb'],
        ['metoda-ml-lgbm-classifier', 'LGBMClassifier', 'szybki boosting z biblioteki lightgbm'],
        ['metoda-ml-lgbm-regressor', 'LGBMRegressor', 'LightGBM do liczb'],
        ['metoda-ml-catboost-classifier', 'CatBoostClassifier', 'boosting, który sam koduje kategorie'],
        ['metoda-ml-catboost-regressor', 'CatBoostRegressor', 'CatBoost do liczb'],
        ['metoda-ml-xgboost-lightgbm', 'early_stopping_rounds', 'wczesne zatrzymanie — przestań dokładać drzewa'],
        ['metoda-ml-adaboost', 'AdaBoostClassifier', 'najstarszy boosting — drzewka z jednym pytaniem poprawiają pomyłki']],
      porownaj: { etyk: '8 · PORÓWNAJ Z (DIABETES, TEN SAM PODZIAŁ, TEST)', kol: ['model', 'R²', 'MAE', 'co z tego wynika'], wyroznij: 3, wiersze: [
        ['Model bazowy (średnia)', '−0,014', '65,5', 'punkt odniesienia'],
        ['Regresja liniowa', '0,485', '41,5', 'najlepsza tutaj — dane prawie liniowe'],
        ['Las losowy (Regressor)', '0,456', '43,7', 'mocny bez strojenia'],
        ['Boosting domyślny (0,1 × 100)', '0,424', '44,2', 'bez strojenia przeuczony'],
        ['Boosting 0,01 × 200', '0,466', '44,6', 'lepsze R², ale MAE nie spadło — metryki mogą się nie zgadzać'],
        ['Boosting + early stopping', '0,469', '43,9', 'sam wybrał 25 drzew']],
        linki: '{{w:karta/las|karta: Las losowy}} {{w:karta/reglin|karta: Regresja liniowa}} {{w:karta/drzewo|karta: Drzewo}} {{metoda-ml-przeglad-algorytmow-5|Leksykon: GradientBoosting}} {{metoda-ml-bagging-boosting|bagging vs boosting}} {{metoda-sklearn-narzedzia-leksykon-11|GridSearchCV}} {{lab:ml|Laboratorium → Warsztat ML}}' },
    },
    {
      id: 'svm', nazwa: 'SVM', rodzaj: 'kategoria', gotowa: true, haslo: 'metoda-ml-przeglad-algorytmow-2',
      znaczki: ['SVC (kernel, C, gamma)', 'kategoria'],
      lead: 'Model, który między dwiema grupami prowadzi „najszerszą możliwą drogę”. O tym, gdzie biegnie, decydują tylko punkty na jej brzegach — wektory nośne.',
      doCzego: 'Przewiduje <b>kategorię</b> (jest też <code>SVR</code> do liczb). Mocny przy średniej liczbie danych (setki–tysiące wierszy) i wielu cechach, także gdy granica jest krzywa — wtedy pomaga <b>jądro</b> (<code>kernel="rbf"</code>, domyślne), które „wygina” drogę. Wymaga skalowania i strojenia C oraz gamma. {{pojecie-svm|SVM}}',
      jakMysli: { svg: '<svg viewBox="0 0 330 140" class="mlp-svg-mini"><polygon points="95,135 175,5 235,5 155,135" fill="#f3e6c4"/><line x1="125" y1="135" x2="205" y2="5" stroke="#8a6d2f" stroke-width="2.5"/><line x1="95" y1="135" x2="175" y2="5" stroke="#8a6d2f" stroke-dasharray="4 3"/><line x1="155" y1="135" x2="235" y2="5" stroke="#8a6d2f" stroke-dasharray="4 3"/><g fill="#c62f22"><circle cx="40" cy="40" r="5"/><circle cx="70" cy="85" r="5"/><circle cx="30" cy="110" r="5"/><circle cx="95" cy="40" r="5"/><circle cx="60" cy="20" r="5"/><circle cx="120" cy="55" r="5"/><circle cx="105" cy="118" r="5"/></g><g fill="#3f7a52"><circle cx="230" cy="40" r="5"/><circle cx="280" cy="60" r="5"/><circle cx="250" cy="110" r="5"/><circle cx="300" cy="25" r="5"/><circle cx="205" cy="90" r="5"/><circle cx="295" cy="115" r="5"/><circle cx="175" cy="118" r="5"/></g><g fill="none" stroke="#23262f" stroke-width="1.5"><circle cx="120" cy="55" r="9"/><circle cx="105" cy="118" r="9"/><circle cx="205" cy="90" r="9"/><circle cx="175" cy="118" r="9"/></g><text x="318" y="135" font-size="9.5" fill="#5b5346" text-anchor="end">kółka = wektory nośne</text></svg>',
        leg: 'Szara „droga” jest najszersza, jaka mieści się między grupami. Punkty w kółkach (na brzegach) wyznaczają granicę — reszta mogłaby zniknąć, a granica by się nie ruszyła. <b>C</b> mówi, ile punktów może wejść na drogę; <b>gamma</b> — jak bardzo granica może się wyginać. {{metoda-ml-przeglad-algorytmow-2|SVC}}' },
      kiedy: { tak: 'średnio dużo danych i sporo cech; granica może być krzywa; masz czas na skalowanie i strojenie (GridSearchCV po C i gamma).',
        nie: 'bardzo dużo wierszy (setki tysięcy — uczenie staje się wolne); potrzebujesz prawdopodobieństw albo prostego wyjaśnienia; brak czasu na strojenie — wtedy las losowy.' },
      pokretla: { intro: '', tytul: '4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)', lista: [
        '{{sp-c|C}} — kara za punkty po złej stronie drogi. Mniej → szeroka, „wyrozumiała” droga (prostszy model); za mało → model nic nie umie. Więcej → wąska droga, granica dopasowana do treningu.',
        '{{sp-gamma|gamma}} — zasięg wpływu jednego punktu (dla jądra rbf). Mniej → gładka, łagodnie wygięta granica. Więcej → granica owija się wokół pojedynczych punktów; za dużo → skrajne przeuczenie. Domyślne <code>"scale"</code> = 1 / (liczba cech × wariancja X).',
        '{{sp-kernel|kernel}} — kształt granicy: <code>"rbf"</code> (domyślne, krzywa), <code>"linear"</code> (prosta — tu test 0,986), <code>"poly"</code>.'] },
      suwak: { typ: 'siatka', etyk: 'POKRĘĆ: C × gamma → TRENING vs TEST (PRAWDZIWE WYNIKI, BREAST_CANCER)', leg: 'StandardScaler + SVC(C, gamma), jądro rbf, ten sam podział co w innych kartach. Słupki od 0,60 do 1,00 (0,629 = zgadywanie „zawsze łagodny”). „scale” po skalowaniu wynosi 1/30 ≈ 0,033 — to ustawienie domyślne. W treningu jest 426 punktów.', "par": [{"n": "C", "w": ["0,01", "0,1", "1", "10", "100", "1000"], "start": 2, "pod": "(kara za pomyłki)"}, {"n": "gamma", "w": ["0,001", "0,01", "scale ≈ 0,033", "0,1", "1", "10"], "start": 2, "pod": "(zasięg wpływu punktu)"}], "miary": [{"n": "trening", "kolor": "#3d6a8a", "skala": [0.6, 1.0], "d": 3}, {"n": "test", "kolor": "#3f7a52", "skala": [0.6, 1.0], "d": 3}], "info": ["wektory nośne (z 426)", "przeoczone złośliwe (FN)"], "mapa": 1, "w": {"0.0": {"m": [0.627, 0.629], "i": [318, 53], "c": "Za mała kara za pomyłki (C) przy tej gamma: model woła zawsze „łagodny” — test 0,629, dokładnie jak zgadywanie. Wektorów nośnych: 318 z 426."}, "0.1": {"m": [0.627, 0.629], "i": [319, 53], "c": "Za mała kara za pomyłki (C) przy tej gamma: model woła zawsze „łagodny” — test 0,629, dokładnie jak zgadywanie. Wektorów nośnych: 319 z 426."}, "0.2": {"m": [0.627, 0.629], "i": [320, 53], "c": "Za mała kara za pomyłki (C) przy tej gamma: model woła zawsze „łagodny” — test 0,629, dokładnie jak zgadywanie. Wektorów nośnych: 320 z 426."}, "0.3": {"m": [0.627, 0.629], "i": [323, 53], "c": "Za mała kara za pomyłki (C) przy tej gamma: model woła zawsze „łagodny” — test 0,629, dokładnie jak zgadywanie. Wektorów nośnych: 323 z 426."}, "0.4": {"m": [0.627, 0.629], "i": [426, 53], "c": "Za mała kara za pomyłki (C) przy tej gamma: model woła zawsze „łagodny” — test 0,629, dokładnie jak zgadywanie. Wektorów nośnych: 426 z 426."}, "0.5": {"m": [0.627, 0.629], "i": [426, 53], "c": "Za mała kara za pomyłki (C) przy tej gamma: model woła zawsze „łagodny” — test 0,629, dokładnie jak zgadywanie. Wektorów nośnych: 426 z 426."}, "1.0": {"m": [0.777, 0.776], "i": [314, 32], "c": "Za słabo: trening 0,777, test 0,776 — granica jeszcze prawie płaska. Zwiększ C."}, "1.1": {"m": [0.958, 0.944], "i": [191, 8], "c": "Trening 0,958, test 0,944, wektorów nośnych 191. Przyzwoicie — mapa obok pokazuje, gdzie jest lepiej."}, "1.2": {"m": [0.962, 0.937], "i": [191, 7], "c": "Trening 0,962, test 0,937, wektorów nośnych 191. Przyzwoicie — mapa obok pokazuje, gdzie jest lepiej."}, "1.3": {"m": [0.974, 0.944], "i": [279, 5], "c": "Trening 0,974, test 0,944, wektorów nośnych 279. Przyzwoicie — mapa obok pokazuje, gdzie jest lepiej."}, "1.4": {"m": [0.627, 0.629], "i": [426, 53], "c": "Za mała kara za pomyłki (C) przy tej gamma: model woła zawsze „łagodny” — test 0,629, dokładnie jak zgadywanie. Wektorów nośnych: 426 z 426."}, "1.5": {"m": [0.627, 0.629], "i": [426, 53], "c": "Za mała kara za pomyłki (C) przy tej gamma: model woła zawsze „łagodny” — test 0,629, dokładnie jak zgadywanie. Wektorów nośnych: 426 z 426."}, "2.0": {"m": [0.953, 0.944], "i": [166, 8], "c": "Trening 0,953, test 0,944, wektorów nośnych 166. Przyzwoicie — mapa obok pokazuje, gdzie jest lepiej."}, "2.1": {"m": [0.979, 0.972], "i": [88, 3], "c": "Trening 0,979, test 0,972, wektorów nośnych 88. Przyzwoicie — mapa obok pokazuje, gdzie jest lepiej."}, "2.2": {"m": [0.979, 0.979], "i": [96, 1], "c": "Ustawienia domyślne SVC(): test 0,979, trening 0,979. Dobry start — dopiero potem strój C i gamma (GridSearchCV)."}, "2.3": {"m": [0.986, 0.972], "i": [178, 1], "c": "Trening 0,986, test 0,972, wektorów nośnych 178. Przyzwoicie — mapa obok pokazuje, gdzie jest lepiej."}, "2.4": {"m": [1.0, 0.629], "i": [426, 53], "c": "gamma za duże: każdy punkt treningu ma swoją małą „wysepkę”. Trening 1,000, test 0,629 — tyle co zgadywanie. Skrajne przeuczenie: wektorami nośnymi są wszystkie 426 punkty."}, "2.5": {"m": [1.0, 0.629], "i": [426, 53], "c": "gamma za duże: każdy punkt treningu ma swoją małą „wysepkę”. Trening 1,000, test 0,629 — tyle co zgadywanie. Skrajne przeuczenie: wektorami nośnymi są wszystkie 426 punkty."}, "3.0": {"m": [0.979, 0.979], "i": [78, 2], "c": "Trening 0,979, test 0,979, wektorów nośnych 78. Blisko najlepszego."}, "3.1": {"m": [0.986, 0.979], "i": [54, 1], "c": "Trening 0,986, test 0,979, wektorów nośnych 54. Blisko najlepszego."}, "3.2": {"m": [0.993, 0.979], "i": [78, 1], "c": "Trening 0,993, test 0,979, wektorów nośnych 78. Blisko najlepszego."}, "3.3": {"m": [1.0, 0.958], "i": [165, 2], "c": "Trening 1,000, test 0,958 — granica zaczyna owijać się wokół pojedynczych punktów (przeuczenie). Wektorów nośnych: 165."}, "3.4": {"m": [1.0, 0.636], "i": [426, 52], "c": "gamma za duże: każdy punkt treningu ma swoją małą „wysepkę”. Trening 1,000, test 0,636 — tyle co zgadywanie. Skrajne przeuczenie: wektorami nośnymi są wszystkie 426 punkty."}, "3.5": {"m": [1.0, 0.629], "i": [426, 53], "c": "gamma za duże: każdy punkt treningu ma swoją małą „wysepkę”. Trening 1,000, test 0,629 — tyle co zgadywanie. Skrajne przeuczenie: wektorami nośnymi są wszystkie 426 punkty."}, "4.0": {"m": [0.981, 0.986], "i": [43, 1], "c": "Najlepszy test w siatce: 0,986 (C = 100, gamma = 0,001). Przeoczeń 1, fałszywych alarmów 1, wektorów nośnych tylko 43."}, "4.1": {"m": [0.995, 0.972], "i": [40, 1], "c": "Trening 0,995, test 0,972, wektorów nośnych 40. Przyzwoicie — mapa obok pokazuje, gdzie jest lepiej."}, "4.2": {"m": [1.0, 0.944], "i": [67, 2], "c": "Trening 1,000, test 0,944 — granica zaczyna owijać się wokół pojedynczych punktów (przeuczenie). Wektorów nośnych: 67."}, "4.3": {"m": [1.0, 0.951], "i": [158, 2], "c": "Trening 1,000, test 0,951 — granica zaczyna owijać się wokół pojedynczych punktów (przeuczenie). Wektorów nośnych: 158."}, "4.4": {"m": [1.0, 0.636], "i": [426, 52], "c": "gamma za duże: każdy punkt treningu ma swoją małą „wysepkę”. Trening 1,000, test 0,636 — tyle co zgadywanie. Skrajne przeuczenie: wektorami nośnymi są wszystkie 426 punkty."}, "4.5": {"m": [1.0, 0.629], "i": [426, 53], "c": "gamma za duże: każdy punkt treningu ma swoją małą „wysepkę”. Trening 1,000, test 0,629 — tyle co zgadywanie. Skrajne przeuczenie: wektorami nośnymi są wszystkie 426 punkty."}, "5.0": {"m": [0.988, 0.986], "i": [34, 1], "c": "Trening 0,988, test 0,986, wektorów nośnych 34. Blisko najlepszego."}, "5.1": {"m": [1.0, 0.951], "i": [34, 3], "c": "Trening 1,000, test 0,951 — granica zaczyna owijać się wokół pojedynczych punktów (przeuczenie). Wektorów nośnych: 34."}, "5.2": {"m": [1.0, 0.944], "i": [67, 2], "c": "Trening 1,000, test 0,944 — granica zaczyna owijać się wokół pojedynczych punktów (przeuczenie). Wektorów nośnych: 67."}, "5.3": {"m": [1.0, 0.951], "i": [158, 2], "c": "Trening 1,000, test 0,951 — granica zaczyna owijać się wokół pojedynczych punktów (przeuczenie). Wektorów nośnych: 158."}, "5.4": {"m": [1.0, 0.636], "i": [426, 52], "c": "gamma za duże: każdy punkt treningu ma swoją małą „wysepkę”. Trening 1,000, test 0,636 — tyle co zgadywanie. Skrajne przeuczenie: wektorami nośnymi są wszystkie 426 punkty."}, "5.5": {"m": [1.0, 0.629], "i": [426, 53], "c": "gamma za duże: każdy punkt treningu ma swoją małą „wysepkę”. Trening 1,000, test 0,629 — tyle co zgadywanie. Skrajne przeuczenie: wektorami nośnymi są wszystkie 426 punkty."}} },
      czytanie: '<code>score</code> na teście = odsetek trafień: domyślne <code>SVC()</code> po skalowaniu — <b>0,979</b> (1 przeoczenie, 2 fałszywe alarmy).<br><code>decision_function</code> = odległość od granicy (ze znakiem): pierwsze 3 badania z testu <b>1,33 · −2,30 · 0,15</b> → predict [1, 0, 1]. Plus = łagodny, minus = złośliwy, blisko zera = „na granicy” (trzecie badanie — to samo, które regresja logistyczna oceniła na 44% złośliwe).<br><code>n_support_</code> — ile punktów to wektory nośne: tu 96 z 426. Gdy wektorami nośnymi jest prawie cały trening — model się przeuczył albo nie umie rozdzielić klas.',
      pulapki: [
        '<b>Bez skalowania SVM się gubi.</b> <code>SVC()</code> na surowych cechach: test <b>0,923</b> i <b>9</b> przeoczonych złośliwych; ze StandardScaler: 0,979 i 1 przeoczenie. Odległości liczą się w jednostkach cech. {{metoda-slownik-idiomy-algorytmy-1|kNN/SVM: skaluj}}',
        '<b>gamma za duże = model z pamięci.</b> gamma = 1 przy C ≥ 1: trening 1,000, test 0,629–0,636 — tyle co zgadywanie, a wektorami nośnymi jest wszystkie 426 punktów. {{pojecie-overfitting|przeuczenie}}',
        '<b>Brak <code>predict_proba</code>.</b> <code>SVC().predict_proba(…)</code> → <code>AttributeError</code>. Prawdopodobieństwa wymagają <code>SVC(probability=True)</code> (wolniejsze uczenie; w nowym sklearn <code>CalibratedClassifierCV(SVC(), ensemble=False)</code>, bo probability znika w 1.11); do progu wystarczy <code>decision_function</code>.',
      ],
      kod: 'from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC\n\nX, y = load_breast_cancer(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)\nsvm = make_pipeline(StandardScaler(), SVC()).fit(X_train, y_train)\nprint(round(svm.score(X_test, y_test), 3), svm[-1].n_support_.sum())\nprint(svm.decision_function(X_test[:3]).round(2).tolist())',
      wynik: '0.979 96\n[1.33, -2.3, 0.15]',
      // karty modeli 2.0 (17.12): rodzina haseł, ścieżka nauki, co sprawdzić potem; kod zwinięty
      klasy: ['SVC', 'SVR', 'LinearSVC'],
      sciezka: { pojecie: 'pojecie-svm', haslo: 'metoda-ml-przeglad-algorytmow-2', zywy: 'metoda-ml-przeglad-algorytmow-2' },
      potem: [
        '<b>Czy cechy są przeskalowane?</b> Bez skalowania test 0,923 i 9 przeoczeń, ze {{metoda-ml-generalizacja-cv-leakage-api-2|StandardScaler}} — 0,979 i 1 przeoczenie.',
        '<b>Ile punktów to wektory nośne?</b> Sprawdź {{sa-n-support|n_support_}}: tu 96 z 426. Gdy jest nimi prawie cały trening, model się przeuczył.',
        '<b>Jakie C i gamma?</b> Szukaj obu naraz w siatce ({{metoda-sklearn-narzedzia-leksykon-11|GridSearchCV}}). Za duże {{sp-gamma|gamma}} (1) dało tu test 0,629 — tyle co zgadywanie.',
        '<b>Czy prosta granica nie wystarczy?</b> <code>kernel="linear"</code> dał 0,986 — tyle co {{w:karta/logreg|regresja logistyczna}}. Przy tysiącach cech spróbuj {{metoda-ml-linearsvc|LinearSVC}}.'],
      hasla: [
        ['metoda-ml-przeglad-algorytmow-2', 'SVC', 'pokrętła C, gamma i kernel na wykresie granicy'],
        ['metoda-ml-svr', 'SVR', 'SVM do liczb — „rura” wokół linii'],
        ['metoda-ml-linearsvc', 'LinearSVC', 'szybki liniowy SVM dla tysięcy cech (teksty)'],
        ['metoda-ml-strata-hinge', 'hinge', 'strata SVM — kara za punkty za blisko granicy']],
      porownaj: { etyk: '8 · PORÓWNAJ Z (BREAST_CANCER, TEN SAM PODZIAŁ, TEST)', kol: ['model', 'test', 'przeoczone złośliwe (z 53)', 'co z tego wynika'], wyroznij: 1, wiersze: [
        ['SVM bez skalowania', '0,923', '9', 'odległości w złych jednostkach'],
        ['SVM (rbf, domyślne, skalowanie)', '0,979', '1', 'dobry start bez strojenia'],
        ['SVM (kernel="linear")', '0,986', '1', 'prosta granica wystarcza — dane prawie liniowe'],
        ['kNN (k=5, skalowanie)', '0,979', '3', 'też odległości, bez uczenia granicy'],
        ['Regresja logistyczna', '0,986', '1', 'ten sam wynik, a daje prawdopodobieństwa i wagi']],
        linki: '{{w:karta/knn|karta: kNN}} {{w:karta/logreg|karta: Regresja logistyczna}} {{metoda-ml-przeglad-algorytmow-2|Leksykon: SVC}} {{metoda-sklearn-narzedzia-leksykon-11|GridSearchCV (C i gamma)}} {{pojecie-standaryzacja|standaryzacja}} {{lab:ml|Laboratorium → Warsztat ML}}' },
    },
    {
      id: 'kmeans', start: true, nazwa: 'k-means', rodzaj: 'grupy', gotowa: true, haslo: 'metoda-ml-kmeans-klaster-nie-jest-klasa-api-1',
      znaczki: ['KMeans (n_clusters)', 'grupy'],
      lead: 'Model bez „prawidłowych odpowiedzi”: dzieli dane na k grup tak, żeby każdy punkt był blisko środka swojej grupy. Ty mówisz ile grup — on szuka, które punkty do siebie pasują.',
      doCzego: '<b>Grupuje</b> (klasteryzacja) — nie przewiduje znanej kolumny, bo takiej nie ma. Segmenty klientów, typy produktów, podobne sklepy. Wynik to numer grupy dla każdego wiersza — <b>co ta grupa znaczy, musisz odczytać sam</b> (np. ze średnich cech w grupie). {{pojecie-klasteryzacja|klasteryzacja}} {{pojecie-uczenie-nadzorowane|uczenie nienadzorowane}}',
      jakMysli: { svg: '<svg viewBox="0 0 330 140" class="mlp-svg-mini"><g fill="#3d6a8a"><circle cx="50" cy="40" r="4.5"/><circle cx="70" cy="30" r="4.5"/><circle cx="60" cy="58" r="4.5"/><circle cx="85" cy="48" r="4.5"/><circle cx="40" cy="62" r="4.5"/><circle cx="78" cy="68" r="4.5"/></g><g fill="#3f7a52"><circle cx="200" cy="30" r="4.5"/><circle cx="225" cy="45" r="4.5"/><circle cx="210" cy="58" r="4.5"/><circle cx="240" cy="25" r="4.5"/><circle cx="250" cy="55" r="4.5"/><circle cx="190" cy="50" r="4.5"/></g><g fill="#c62f22"><circle cx="130" cy="105" r="4.5"/><circle cx="150" cy="118" r="4.5"/><circle cx="160" cy="95" r="4.5"/><circle cx="118" cy="122" r="4.5"/><circle cx="175" cy="112" r="4.5"/><circle cx="142" cy="88" r="4.5"/></g><g stroke="#23262f" stroke-width="3"><line x1="58" y1="45" x2="70" y2="57"/><line x1="70" y1="45" x2="58" y2="57"/><line x1="213" y1="35" x2="225" y2="47"/><line x1="225" y1="35" x2="213" y2="47"/><line x1="140" y1="100" x2="152" y2="112"/><line x1="152" y1="100" x2="140" y2="112"/></g><text x="320" y="132" font-size="9.5" fill="#5b5346" text-anchor="end">✕ = środek grupy (centroid)</text><text x="320" y="100" font-size="9.5" fill="#5b5346" text-anchor="end">1. przypisz do najbliższego ✕</text><text x="320" y="113" font-size="9.5" fill="#5b5346" text-anchor="end">2. przesuń ✕ na średnią · powtórz</text></svg>',
        leg: 'Start: k losowych środków. Potem w kółko: każdy punkt idzie do najbliższego środka, a środek przesuwa się na średnią swoich punktów — aż nic się nie zmienia. <code>n_init=10</code> = 10 różnych startów, zostaje najlepszy. {{pojecie-centroid|centroid}} {{sa-cluster-centers|cluster_centers_}}' },
      kiedy: { tak: 'chcesz podzielić dane na kilka podobnych grup i mniej więcej wiesz, ile ich szukasz; grupy są „okrągłe” i podobnej wielkości; cechy są liczbami.',
        nie: 'grupy mają dziwne kształty (wydłużone, pierścienie) albo jest dużo szumu — wtedy DBSCAN; masz prawdziwe etykiety i chcesz je przewidywać — to klasyfikacja, nie grupowanie.' },
      pokretla: { intro: '', tytul: '4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)', lista: [
        '{{sp-n-clusters|n_clusters}} (k) — ile grup. k-means <b>zawsze</b> znajdzie tyle, ile każesz. Za mało → różne rzeczy w jednym worku; za dużo → sztuczne podziały i mini-grupki. Dobierasz metodą łokcia i silhouette.',
        '{{sp-n-init|n_init}} — ile razy zacząć od innych losowych środków (zostaje najlepszy wynik). Więcej → pewniejszy wynik, dłuższe liczenie.',
        '{{sp-random-state|random_state}} — ustala losowy start, żeby wynik dał się powtórzyć.'] },
      suwak: { typ: 'siatka', etyk: 'POKRĘĆ: k → SILHOUETTE, INERTIA I WIELKOŚCI GRUP (PRAWDZIWE WYNIKI, WINE)', leg: 'Dane wine: 178 win z 3 odmian, 13 cech (alkohol, kwasowość, prolina…) po StandardScaler; KMeans(n_clusters=k, n_init=10, random_state=42). Odmiany k-means <b>nie widzi</b> — „zgodność z odmianami” (ARI: 1 = idealnie, 0 = przypadkowo) liczymy tylko po to, żeby sprawdzić, czy silhouette podpowiada dobrze. Słupek silhouette od 0 do 0,4.', "par": [{"n": "n_clusters (k)", "w": ["2", "3", "4", "5", "6", "7", "8"], "start": 1}], "miary": [{"n": "silhouette", "kolor": "#3f7a52", "skala": [0, 0.4], "d": 3}, {"n": "inertia", "kolor": "#3d6a8a", "skala": [0, 1700], "d": 0}], "info": ["zgodność z prawdziwymi odmianami (ARI, 1 = idealnie)"], "wektor": {"n": "ILE WIN W KAŻDEJ GRUPIE", "max": 95, "d": 0}, "w": {"0": {"m": [0.259, 1659], "i": ["0,374"], "v": [87, 91], "ve": ["grupa 0", "grupa 1"], "c": "k = 2: dwie duże grupy (87 i 91 win). Silhouette 0,259, ale inertia spadnie mocno po dodaniu trzeciej grupy (o 381) — za mało grup."}, "1": {"m": [0.285, 1278], "i": ["0,897"], "v": [65, 51, 62], "ve": ["grupa 0", "grupa 1", "grupa 2"], "c": "k = 3: najwyższa silhouette (0,285) i „łokieć” inertii (spadek 381, potem już tylko 103). Grupy po 65, 51, 62 win. Zgodność z prawdziwymi odmianami (ARI) 0,897 — k-means sam, bez etykiet, prawie odtworzył 3 odmiany."}, "2": {"m": [0.26, 1175], "i": ["0,765"], "v": [49, 55, 45, 29], "ve": ["grupa 0", "grupa 1", "grupa 2", "grupa 3"], "c": "k = 4: inertia 1175 (spadek o 103 — coraz mniejszy), silhouette 0,260 — niższa niż przy k = 3. Grupy: 49, 55, 45, 29. Prawdziwą odmianę dzielimy na kawałki (ARI 0,765)."}, "3": {"m": [0.202, 1110], "i": ["0,599"], "v": [59, 30, 35, 26, 28], "ve": ["grupa 0", "grupa 1", "grupa 2", "grupa 3", "grupa 4"], "c": "k = 5: inertia 1110 (spadek o 65 — coraz mniejszy), silhouette 0,202 — niższa niż przy k = 3. Grupy: 59, 30, 35, 26, 28. Prawdziwą odmianę dzielimy na kawałki (ARI 0,599)."}, "4": {"m": [0.237, 1046], "i": ["0,639"], "v": [48, 53, 28, 5, 19, 25], "ve": ["grupa 0", "grupa 1", "grupa 2", "grupa 3", "grupa 4", "grupa 5"], "c": "k = 6: pojawia się grupka z 5 winami — k-means „na siłę” dzieli dane na tyle grup, ile każesz. Silhouette 0,237, ARI 0,639. Więcej grup ≠ lepiej."}, "5": {"m": [0.204, 982], "i": ["0,566"], "v": [23, 54, 18, 20, 3, 28, 32], "ve": ["grupa 0", "grupa 1", "grupa 2", "grupa 3", "grupa 4", "grupa 5", "grupa 6"], "c": "k = 7: pojawia się grupka z 3 winami — k-means „na siłę” dzieli dane na tyle grup, ile każesz. Silhouette 0,204, ARI 0,566. Więcej grup ≠ lepiej."}, "6": {"m": [0.157, 935], "i": ["0,415"], "v": [19, 39, 23, 30, 23, 3, 21, 20], "ve": ["grupa 0", "grupa 1", "grupa 2", "grupa 3", "grupa 4", "grupa 5", "grupa 6", "grupa 7"], "c": "k = 8: pojawia się grupka z 3 winami — k-means „na siłę” dzieli dane na tyle grup, ile każesz. Silhouette 0,157, ARI 0,415. Więcej grup ≠ lepiej."}} },
      czytanie: '<code>labels_</code> — numer grupy każdego wina; {{sa-cluster-centers|cluster_centers_}} — „przeciętne wino” w każdej grupie (w jednostkach po skalowaniu); <code>predict(nowe)</code> — do której grupy trafi nowe wino.<br><b>Inertia</b> ({{sa-inertia|inertia_}}): suma kwadratów odległości od środków — mniej = ciaśniej, ale zawsze maleje z k. <b>Silhouette</b> (−1…1): czy punkt jest bliżej swojej grupy niż sąsiedniej; tu najwyżej przy k = 3 (0,285 — struktura słaba, ale jest).<br>Porównanie z prawdziwymi odmianami (k = 3): odmiana 0 → cała w grupie 2 (59 z 59), odmiana 2 → cała w grupie 1 (48 z 48), odmiana 1 → 65 z 71 w grupie 0. {{pojecie-metoda-lokcia|łokieć i silhouette}} {{w:metryki|📏 Metryki: grupy}}',
      pulapki: [
        '<b>Bez skalowania silhouette kłamie.</b> Na surowych danych prolina (wartości 278–1680) daje 99,8% całej zmienności — k-means dzieli wina tylko „dużo / mało proliny”. Silhouette wychodzi <b>0,571</b> (ładniej niż 0,285!), a zgodność z odmianami spada z 0,897 do <b>0,371</b>. Skaluj przed k-means. {{pojecie-standaryzacja|standaryzacja}}',
        '<b>Numery grup nic nie znaczą.</b> Odmiana 0 trafiła do grupy <b>2</b>, odmiana 2 do grupy 1. Grupa to nie klasa — nazwę nadajesz sam, patrząc na średnie cech w grupie. {{metoda-ml-kmeans-klaster-nie-jest-klasa-api-1|klaster nie jest klasą}}',
        '<b>Zawsze dostaniesz tyle grup, ile każesz.</b> Przy k = 6 pojawia się grupka z 5 winami, przy k = 7 — z 3. To nie „odkrycie”, tylko podział na siłę. Sprawdzaj silhouette i wielkości grup (<code>np.bincount(labels_)</code>).',
      ],
      kod: 'import numpy as np\nfrom sklearn.datasets import load_wine\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\n\nX, y = load_wine(return_X_y=True)\nX_skal = StandardScaler().fit_transform(X)\nkm = KMeans(n_clusters=3, n_init=10, random_state=42).fit(X_skal)\nprint(round(km.inertia_), round(silhouette_score(X_skal, km.labels_), 3))\nprint(np.bincount(km.labels_).tolist())',
      wynik: '1278 0.285\n[65, 51, 62]',
      // karty modeli 2.0 (17.12): rodzina haseł, ścieżka nauki, co sprawdzić potem; kod zwinięty
      klasy: ['KMeans', 'MiniBatchKMeans'],
      sciezka: { pojecie: 'pojecie-klasteryzacja', haslo: 'metoda-ml-kmeans-klaster-nie-jest-klasa-api-1', zywy: 'metoda-ml-kmeans-klaster-nie-jest-klasa-api-1', zadanie: 'ml-bez-nadzoru/pz-ml-bez-nadzoru-02',
        zadanieT: 'Ile grup naprawdę jest w danych?' },
      potem: [
        '<b>Ile grup naprawdę jest?</b> Policz {{metoda-ml-silhouette|silhouette}} dla kilku k i narysuj {{pojecie-metoda-lokcia|łokieć}}. Na winach silhouette jest najwyższe przy k = 3 (0,285).',
        '<b>Czy grupy mają sensowną wielkość?</b> Policz <code>np.bincount(labels_)</code>. Grupka z 3 albo 5 winami to zwykle podział na siłę.',
        '<b>Co znaczy każda grupa?</b> Porównaj średnie cech w grupach ({{sa-cluster-centers|cluster_centers_}}). Gdy znasz prawdziwe klasy, dopasuj numery grup: {{metoda-ml-linear-sum-assignment|linear_sum_assignment}}.',
        '<b>Czy kształt grup pasuje?</b> k-means szuka okrągłych grup podobnej wielkości. Przy wydłużonych kształtach albo szumie spróbuj {{metoda-ml-dbscan|DBSCAN}}.'],
      hasla: [
        ['metoda-ml-kmeans-klaster-nie-jest-klasa-api-1', 'KMeans', 'k grup wokół środków — n_clusters i n_init'],
        ['metoda-ml-minibatch-kmeans', 'MiniBatchKMeans', 'k-means na porcjach danych — dla dużych zbiorów'],
        ['metoda-ml-silhouette', 'silhouette_score', 'jak dobrze punkty pasują do swoich grup'],
        ['metoda-ml-linear-sum-assignment', 'linear_sum_assignment', 'dopasuj numery grup do prawdziwych klas']],
      porownaj: { etyk: '8 · PORÓWNAJ Z (WINE, CAŁE DANE, k = 3)', kol: ['wariant', 'silhouette', 'zgodność z odmianami (ARI)', 'co z tego wynika'], wyroznij: 0, wiersze: [
        ['k-means po skalowaniu', '0,285', '0,897', 'prawie odtworzył 3 odmiany bez etykiet'],
        ['k-means bez skalowania', '0,571*', '0,371', 'ładna liczba, złe grupy (*na surowych danych)'],
        ['k-means na 2 składowych PCA', '—', '0,895', 'z 2 kolumn prawie to samo co z 13'],
        ['Grupowanie hierarchiczne (Agglomerative)', '0,277', '0,790', 'inny algorytm, tu trochę słabiej']],
        linki: '{{w:karta/pca|karta: PCA}} {{w:karta/knn|karta: kNN}} {{w:metryki|📏 Metryki: grupy}} {{metoda-ml-kmeans-klaster-nie-jest-klasa-api-1|Leksykon: KMeans}} {{pojecie-metoda-lokcia|wybór k (łokieć + silhouette)}} {{lab:zywe/metoda-ml-kmeans-klaster-nie-jest-klasa-api-1|Żywe wzory → k-means}}' },
    },
    {
      id: 'pca', nazwa: 'PCA', rodzaj: 'mniej kolumn', gotowa: true, haslo: 'metoda-ml-kmeans-klaster-nie-jest-klasa-api-2',
      znaczki: ['PCA (n_components)', 'redukcja wymiarów', 'mniej kolumn'],
      lead: 'Sposób, by z wielu kolumn zrobić kilka nowych, które niosą prawie całą informację. Jak zdjęcie 3D zrobione z takiej strony, z której widać najwięcej.',
      doCzego: '<b>Zmniejsza liczbę kolumn</b> (redukcja wymiarów). Najczęściej: żeby narysować dane z 13 cech na płaskim wykresie (2 składowe), żeby połączyć bardzo podobne kolumny w jedną, albo przyspieszyć model. PCA nie przewiduje niczego — to <b>przygotowanie danych</b> (transformer: <code>fit</code> / <code>transform</code>). {{pojecie-redukcja-wymiarow|redukcja wymiarów}}',
      jakMysli: { svg: '<svg viewBox="0 0 330 140" class="mlp-svg-mini"><g fill="#3d6a8a" opacity=".8"><circle cx="70" cy="110" r="4"/><circle cx="95" cy="95" r="4"/><circle cx="110" cy="105" r="4"/><circle cx="130" cy="82" r="4"/><circle cx="150" cy="88" r="4"/><circle cx="160" cy="68" r="4"/><circle cx="180" cy="72" r="4"/><circle cx="195" cy="55" r="4"/><circle cx="215" cy="60" r="4"/><circle cx="230" cy="42" r="4"/><circle cx="250" cy="45" r="4"/><circle cx="265" cy="28" r="4"/><circle cx="120" cy="100" r="4"/><circle cx="205" cy="48" r="4"/></g><line x1="55" y1="122" x2="285" y2="18" stroke="#8a6d2f" stroke-width="3"/><polygon points="285,18 272,20 278,30" fill="#8a6d2f"/><line x1="165" y1="70" x2="185" y2="105" stroke="#c62f22" stroke-width="2.5"/><polygon points="185,105 175,97 186,93" fill="#c62f22"/><text x="290" y="34" font-size="10" fill="#8a6d2f">PC1</text><text x="190" y="118" font-size="10" fill="#c62f22">PC2</text><text x="12" y="16" font-size="9.5" fill="#5b5346">PC1: kierunek największego rozrzutu</text><text x="12" y="29" font-size="9.5" fill="#5b5346">PC2: prostopadle, to, co zostało</text></svg>',
        leg: 'PCA szuka kierunku, wzdłuż którego punkty są najbardziej rozrzucone — to pierwsza składowa (PC1). Druga jest do niej prostopadła i łapie to, co zostało, itd. Gdy kolumny są podobne do siebie, kilka pierwszych składowych niesie prawie wszystko. {{sa-components|components_}} {{sa-explained-variance-ratio|explained_variance_ratio_}}' },
      kiedy: { tak: 'chcesz zobaczyć dane z wielu cech na wykresie 2D; wiele kolumn mówi to samo (silnie skorelowane); model jest wolny albo przeuczony przez nadmiar cech.',
        nie: 'musisz wyjaśnić wynik „po ludzku” — nowe kolumny to mieszanki starych; cech jest kilka i są różne — redukcja nic nie da; cechy są kategoriami.' },
      pokretla: { intro: '', tytul: '4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)', lista: [
        '{{sp-n-components|n_components}} — ile nowych kolumn zostawić. Więcej → więcej informacji, mniej uproszczenia. Liczba całkowita (<code>2</code>) albo ułamek: <code>0.9</code> = „tyle składowych, żeby zostało 90% informacji”.',
        '<b>Skalowanie przed PCA</b> — bez {{metoda-ml-generalizacja-cv-leakage-api-2|StandardScaler}} PCA „widzi” tylko kolumny z największymi liczbami.',
        '{{sp-whiten|whiten}} — czy wyrównać skalę nowych kolumn (zwykle zostaw <code>False</code>).'] },
      suwak: { typ: 'siatka', etyk: 'POKRĘĆ: n_components → ILE INFORMACJI ZOSTAJE I CZY MODEL DALEJ TRAFIA (PRAWDZIWE WYNIKI, WINE)', leg: 'Wine (13 cech), podział 75/25, random_state=42, stratify. Pipeline: StandardScaler → PCA(n_components) → regresja logistyczna; PCA uczy się tylko na treningu. „Zachowana informacja” = suma explained_variance_ratio_. Słupek testu od 0,80 do 1,00 (w teście 45 win). Szare słupki po prawej = składowe odrzucone.', "par": [{"n": "n_components", "w": ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13"], "start": 1, "pod": "(ile nowych kolumn zostawić z 13)"}], "miary": [{"n": "zachowana informacja", "kolor": "#8a6d2f", "skala": [0, 1.0], "d": 3}, {"n": "test (regresja logistyczna)", "kolor": "#3f7a52", "skala": [0.8, 1.0], "d": 3}], "wektor": {"n": "ILE INFORMACJI NIESIE KAŻDA SKŁADOWA (%)", "et": ["PC1", "PC2", "PC3", "PC4", "PC5", "PC6", "PC7", "PC8", "PC9", "PC10", "PC11", "PC12", "PC13"], "max": 40, "d": 1}, "w": {"0": {"m": [0.357, 0.889], "v": [35.7, 19.2, 10.8, 7.4, 6.9, 5.2, 4.4, 2.5, 2.2, 1.9, 1.7, 1.2, 0.7], "vp": 1, "c": "1 nowa kolumna zamiast 13: zostaje 35,7% informacji (wariancji), a regresja logistyczna i tak trafia odmianę dla 88,9% win z testu. Za mało, ale już sporo."}, "1": {"m": [0.55, 0.911], "v": [35.7, 19.2, 10.8, 7.4, 6.9, 5.2, 4.4, 2.5, 2.2, 1.9, 1.7, 1.2, 0.7], "vp": 2, "c": "2 kolumny: 55,0% informacji. To ulubione ustawienie do <b>wykresu</b> — całe 13-wymiarowe dane na płaskiej kartce. Test 0,911."}, "2": {"m": [0.658, 0.956], "v": [35.7, 19.2, 10.8, 7.4, 6.9, 5.2, 4.4, 2.5, 2.2, 1.9, 1.7, 1.2, 0.7], "vp": 3, "c": "3 kolumn: 65,8% informacji, test 0,956. Każda kolejna składowa dokłada coraz mniej (ta: 10,8%)."}, "3": {"m": [0.732, 1.0], "v": [35.7, 19.2, 10.8, 7.4, 6.9, 5.2, 4.4, 2.5, 2.2, 1.9, 1.7, 1.2, 0.7], "vp": 4, "c": "4 kolumny: 73,2% informacji, a test 1,000 — tyle co na wszystkich 13 cechach. Reszta kolumn to w dużej części szum i powtórzenia."}, "4": {"m": [0.802, 0.978], "v": [35.7, 19.2, 10.8, 7.4, 6.9, 5.2, 4.4, 2.5, 2.2, 1.9, 1.7, 1.2, 0.7], "vp": 5, "c": "5 kolumn: 80,2% informacji, test 0,978. Każda kolejna składowa dokłada coraz mniej (ta: 6,9%)."}, "5": {"m": [0.854, 0.978], "v": [35.7, 19.2, 10.8, 7.4, 6.9, 5.2, 4.4, 2.5, 2.2, 1.9, 1.7, 1.2, 0.7], "vp": 6, "c": "6 kolumn: 85,4% informacji, test 0,978. Każda kolejna składowa dokłada coraz mniej (ta: 5,2%)."}, "6": {"m": [0.898, 0.978], "v": [35.7, 19.2, 10.8, 7.4, 6.9, 5.2, 4.4, 2.5, 2.2, 1.9, 1.7, 1.2, 0.7], "vp": 7, "c": "7 kolumn: 89,8% informacji, test 0,978. Każda kolejna składowa dokłada coraz mniej (ta: 4,4%)."}, "7": {"m": [0.923, 0.978], "v": [35.7, 19.2, 10.8, 7.4, 6.9, 5.2, 4.4, 2.5, 2.2, 1.9, 1.7, 1.2, 0.7], "vp": 8, "c": "8 kolumn: 92,3% informacji — pierwszy raz powyżej 90%. To popularna reguła: PCA(n_components=0.9) wybierze właśnie tyle. Test 0,978."}, "8": {"m": [0.945, 0.978], "v": [35.7, 19.2, 10.8, 7.4, 6.9, 5.2, 4.4, 2.5, 2.2, 1.9, 1.7, 1.2, 0.7], "vp": 9, "c": "9 kolumn: 94,5% informacji, test 0,978. Każda kolejna składowa dokłada coraz mniej (ta: 2,2%)."}, "9": {"m": [0.964, 0.978], "v": [35.7, 19.2, 10.8, 7.4, 6.9, 5.2, 4.4, 2.5, 2.2, 1.9, 1.7, 1.2, 0.7], "vp": 10, "c": "10 kolumn: 96,4% informacji, test 0,978. Każda kolejna składowa dokłada coraz mniej (ta: 1,9%)."}, "10": {"m": [0.98, 0.978], "v": [35.7, 19.2, 10.8, 7.4, 6.9, 5.2, 4.4, 2.5, 2.2, 1.9, 1.7, 1.2, 0.7], "vp": 11, "c": "11 kolumn: 98,0% informacji, test 0,978. Każda kolejna składowa dokłada coraz mniej (ta: 1,7%)."}, "11": {"m": [0.993, 0.978], "v": [35.7, 19.2, 10.8, 7.4, 6.9, 5.2, 4.4, 2.5, 2.2, 1.9, 1.7, 1.2, 0.7], "vp": 12, "c": "12 kolumn: 99,3% informacji, test 0,978. Każda kolejna składowa dokłada coraz mniej (ta: 1,2%)."}, "12": {"m": [1.0, 1.0], "v": [35.7, 19.2, 10.8, 7.4, 6.9, 5.2, 4.4, 2.5, 2.2, 1.9, 1.7, 1.2, 0.7], "vp": 13, "c": "Wszystkie 13 składowych = 100% informacji. To już nie jest redukcja, tylko „obrót” danych. Test 1,000."}} },
      czytanie: '{{sa-explained-variance-ratio|explained_variance_ratio_}} — jaką część informacji (wariancji) niesie każda składowa. Na winach: PC1 <b>36,2%</b>, PC2 19,2%, PC3 11,1% → dwie pierwsze razem <b>55,4%</b>. Suma narastająco (<code>np.cumsum</code>) mówi, ile składowych wystarczy: 90% przekracza 8. składowa.<br>{{sa-components|components_}} — z czego składa się nowa kolumna: PC1 ≈ 0,42·flavanoids + 0,39·total_phenols + 0,38·od280 + … (pozostałe z mniejszymi wagami). Tak „nazywasz” składową: tu to coś w rodzaju „ilość związków fenolowych”.<br>Wynik <code>transform</code> ma tyle kolumn, ile składowych: (178, 13) → (178, 2). {{metoda-ml-kmeans-klaster-nie-jest-klasa-api-2|PCA}}',
      pulapki: [
        '<b>Bez skalowania PCA widzi jedną kolumnę.</b> Na surowych winach PC1 = <b>99,8%</b> informacji — bo prolina ma wartości 278–1680, a reszta cech pojedyncze jednostki. „Najważniejszy kierunek” to po prostu prolina. Po StandardScaler: PC1 = 36,2%. {{pojecie-standaryzacja|standaryzacja}}',
        '<b>Mniej kolumn ≠ lepszy model.</b> Regresja logistyczna na 2 składowych: test <b>0,911</b>, na wszystkich 13 cechach: <b>1,000</b>. 2 składowe świetnie nadają się do wykresu, ale do modelu tracą informację. Liczbę składowych dobieraj walidacją, nie „na oko”.',
        '<b>Nowe kolumny trudno nazwać.</b> PC1 miesza flavanoids (0,42), total_phenols (0,39), od280 (0,38) i 10 innych cech. Raport „PC1 wzrosło o 2” nic nie mówi szefowi — tłumacz przez cechy z największymi wagami w <code>components_</code>.',
      ],
      kod: 'from sklearn.datasets import load_wine\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\n\nX, y = load_wine(return_X_y=True)\nX_skal = StandardScaler().fit_transform(X)\npca = PCA(n_components=2).fit(X_skal)\nX2 = pca.transform(X_skal)\nprint(X2.shape, pca.explained_variance_ratio_.round(3).tolist())\nprint(round(pca.explained_variance_ratio_.sum(), 3))',
      wynik: '(178, 2) [0.362, 0.192]\n0.554',
      // karty modeli 2.0 (17.12): rodzina haseł, ścieżka nauki, co sprawdzić potem; kod zwinięty
      klasy: ['PCA', 'IncrementalPCA', 'KernelPCA', 'TruncatedSVD', 'NMF'],
      sciezka: { pojecie: 'pojecie-redukcja-wymiarow', haslo: 'metoda-ml-kmeans-klaster-nie-jest-klasa-api-2', zadanie: 'ml-bez-nadzoru/pz-ml-bez-nadzoru-05',
        zadanieT: '13 cech wina w kilku liczbach' },
      potem: [
        '<b>Ile składowych zostawić?</b> Policz narastającą sumę {{sa-explained-variance-ratio|explained_variance_ratio_}}. Tu 2 składowe niosą 55% informacji, a 90% przekracza dopiero 8. składowa.',
        '<b>Czy model nie stracił?</b> Porównaj test z PCA i bez: 2 składowe — 0,911, wszystkie 13 cech — 1,000. Liczbę składowych dobieraj {{pojecie-walidacja-krzyzowa|walidacją krzyżową}}.',
        '<b>Czy skalowanie było przed PCA?</b> Bez niego PC1 niesie 99,8% (to sama prolina). Sprawdź, czy {{metoda-ml-generalizacja-cv-leakage-api-2|StandardScaler}} stoi w Pipeline przed PCA.',
        '<b>Co znaczy PC1?</b> Wypisz największe wagi w {{sa-components|components_}}: tu flavanoids 0,42, total_phenols 0,39, od280 0,38.'],
      hasla: [
        ['metoda-ml-kmeans-klaster-nie-jest-klasa-api-2', 'PCA', '13 cech → 2 kolumny do wykresu'],
        ['metoda-ml-incremental-pca', 'IncrementalPCA', 'PCA na danych w kawałkach'],
        ['metoda-ml-kernel-pca', 'KernelPCA', 'PCA, które prostuje zakrzywione dane'],
        ['metoda-ml-truncated-svd', 'TruncatedSVD', 'redukcja wymiarów dla rzadkich macierzy (tekst)'],
        ['metoda-ml-nmf', 'NMF', 'rozkład na części bez minusów (tematy tekstów, części obrazów)']],
      porownaj: { etyk: '8 · PORÓWNAJ Z (WINE, TEN SAM PODZIAŁ, TEST)', kol: ['dane wejściowe modelu', 'informacja', 'test (regresja logistyczna)', 'co z tego wynika'], wyroznij: 2, wiersze: [
        ['wszystkie 13 cech', '100%', '1,000', 'pełna informacja'],
        ['PCA: 2 składowe', '55%', '0,911', 'świetne do wykresu, za mało do modelu'],
        ['PCA: 4 składowe', '73%', '1,000', 'tyle co 13 cech — reszta to w dużej części szum'],
        ['PCA: n_components=0.9 (8 składowych)', '92%', '0,978', 'reguła „90% informacji”'],
        ['kNN: 13 cech vs 2 składowe', '—', '0,933 vs 0,933', 'dla kNN redukcja nic nie kosztowała']],
        linki: '{{w:karta/kmeans|karta: k-means}} {{w:karta/logreg|karta: Regresja logistyczna}} {{metoda-ml-kmeans-klaster-nie-jest-klasa-api-2|Leksykon: PCA}} {{metoda-ml-kmeans-klaster-nie-jest-klasa-api-2|PCA do 2D (przykład)}} {{pojecie-redukcja-wymiarow|redukcja wymiarów}} {{lab:kreator|Kreator wykresów}}' },
    },
    {
      id: 'mlp', nazwa: 'Sieć MLP', rodzaj: 'kategoria / liczba', gotowa: true, haslo: 'metoda-ml-sieci-neuronowe-3',
      znaczki: ['MLPClassifier · MLPRegressor', 'kategoria / liczba'],
      lead: 'Sieć neuronowa: warstwy małych „kalkulatorów” (neuronów), z których każdy liczy ważoną sumę i przepuszcza ją dalej. Razem potrafią nauczyć się bardzo krzywych granic.',
      doCzego: 'Przewiduje <b>kategorię</b> albo <b>liczbę</b> (<code>MLPRegressor</code>). W sklearn to „pierwsza sieć” — ta sama idea co w Keras / PyTorch (głębokie uczenie), tylko mniejsza i bez GPU. Na tabelkach z kilkuset wierszami rzadko wygrywa z prostszymi modelami; prawdziwa siła sieci to dużo danych, obrazy, tekst. {{pojecie-siec-neuronowa|sieć neuronowa}} {{pojecie-aktywacja|funkcja aktywacji}}',
      jakMysli: { svg: '<svg viewBox="0 0 330 140" class="mlp-svg-mini"><line x1="40" y1="30" x2="165" y2="20" stroke="#c9b88a"/><line x1="40" y1="30" x2="165" y2="55" stroke="#c9b88a"/><line x1="40" y1="30" x2="165" y2="90" stroke="#c9b88a"/><line x1="40" y1="30" x2="165" y2="125" stroke="#c9b88a"/><line x1="40" y1="70" x2="165" y2="20" stroke="#c9b88a"/><line x1="40" y1="70" x2="165" y2="55" stroke="#c9b88a"/><line x1="40" y1="70" x2="165" y2="90" stroke="#c9b88a"/><line x1="40" y1="70" x2="165" y2="125" stroke="#c9b88a"/><line x1="40" y1="110" x2="165" y2="20" stroke="#c9b88a"/><line x1="40" y1="110" x2="165" y2="55" stroke="#c9b88a"/><line x1="40" y1="110" x2="165" y2="90" stroke="#c9b88a"/><line x1="40" y1="110" x2="165" y2="125" stroke="#c9b88a"/><line x1="165" y1="20" x2="290" y2="72" stroke="#c9b88a"/><line x1="165" y1="55" x2="290" y2="72" stroke="#c9b88a"/><line x1="165" y1="90" x2="290" y2="72" stroke="#c9b88a"/><line x1="165" y1="125" x2="290" y2="72" stroke="#c9b88a"/><circle cx="40" cy="30" r="10" fill="#3d6a8a"/><circle cx="40" cy="70" r="10" fill="#3d6a8a"/><circle cx="40" cy="110" r="10" fill="#3d6a8a"/><circle cx="165" cy="20" r="10" fill="#8a6d2f"/><circle cx="165" cy="55" r="10" fill="#8a6d2f"/><circle cx="165" cy="90" r="10" fill="#8a6d2f"/><circle cx="165" cy="125" r="10" fill="#8a6d2f"/><circle cx="290" cy="72" r="12" fill="#3f7a52"/><text x="40" y="136" font-size="9.5" fill="#5b5346" text-anchor="middle">cechy</text><text x="210" y="138" font-size="9.5" fill="#5b5346" text-anchor="middle">warstwa ukryta</text><text x="290" y="100" font-size="9.5" fill="#5b5346" text-anchor="middle">szansa</text></svg>',
        leg: 'Każda kreska to waga. Neuron ukryty liczy ważoną sumę cech i przepuszcza ją przez aktywację (domyślnie ReLU: „ujemne → 0”). Uczenie = setki kroków spadku gradientu: po każdym kroku wagi przesuwają się tak, żeby błąd (loss) zmalał. {{metoda-ml-sieci-neuronowe-1|perceptron od zera}} {{metoda-ml-uczenie-sieci-3|backpropagation}} {{pojecie-spadek-gradientu|spadek gradientu}}' },
      kiedy: { tak: 'dużo danych i zależności, których prostsze modele nie łapią; chcesz zrozumieć, jak działają sieci, zanim przejdziesz do Keras / PyTorch.',
        nie: 'mało danych w tabelce — regresja logistyczna / las dadzą to samo szybciej i stabilniej; trzeba wyjaśnić decyzję; brak czasu na skalowanie i strojenie.' },
      pokretla: { intro: '', tytul: '4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)', lista: [
        '{{sp-hidden-layer-sizes|hidden_layer_sizes}} — ile neuronów w każdej warstwie ukrytej: <code>(100,)</code> = 1 warstwa ze 100, <code>(100, 100)</code> = 2 warstwy. Więcej → sieć może więcej, ale łatwiej się przeucza i dłużej się uczy.',
        '{{sp-alpha|alpha}} — kara L2 za duże wagi (jak w Ridge). Więcej → gładsza granica, mniej przeuczenia; za dużo → niedouczenie. {{metoda-ml-stabilne-trenowanie-2|alpha w sieci}}',
        '{{sp-max-iter|max_iter}} / {{sp-learning-rate-init|learning_rate_init}} / {{sp-early-stopping|early_stopping}} — jak długo i jak dużymi krokami się uczy; early_stopping zatrzymuje naukę, gdy walidacja przestaje się poprawiać.'] },
      suwak: { typ: 'siatka', etyk: 'POKRĘĆ: hidden_layer_sizes × alpha → TRENING vs TEST (PRAWDZIWE WYNIKI, BREAST_CANCER)', leg: 'StandardScaler + MLPClassifier(hidden_layer_sizes, alpha, max_iter=2000, random_state=42), ten sam podział co w innych kartach; żadna kombinacja nie dała ConvergenceWarning. Słupki od 0,85 do 1,00. „Epoki” = ile razy sieć przeszła przez cały trening.', "par": [{"n": "hidden_layer_sizes", "w": ["(1,)", "(5,)", "(20,)", "(100,)", "(100, 100)"], "start": 3, "pod": "(neurony w warstwach ukrytych)"}, {"n": "alpha", "w": ["0,0001", "0,01", "0,1", "1", "10"], "start": 0, "pod": "(kara za duże wagi, domyślnie 0,0001)"}], "miary": [{"n": "trening", "kolor": "#3d6a8a", "skala": [0.85, 1.0], "d": 3}, {"n": "test", "kolor": "#3f7a52", "skala": [0.85, 1.0], "d": 3}], "info": ["epok uczenia (n_iter_)", "przeoczone złośliwe (FN)"], "mapa": 1, "w": {"0.0": {"m": [0.991, 0.972], "i": [1719, 1], "c": "1 neuron = właściwie regresja logistyczna. Test 0,972 — na tych danych to wystarcza, bo granica jest prawie prosta. Uczenie trwało 1719 epok."}, "0.1": {"m": [0.991, 0.979], "i": [1718, 1], "c": "1 neuron = właściwie regresja logistyczna. Test 0,979 — na tych danych to wystarcza, bo granica jest prawie prosta. Uczenie trwało 1718 epok."}, "0.2": {"m": [0.991, 0.979], "i": [1688, 1], "c": "1 neuron = właściwie regresja logistyczna. Test 0,979 — na tych danych to wystarcza, bo granica jest prawie prosta. Uczenie trwało 1688 epok."}, "0.3": {"m": [0.984, 0.986], "i": [1688, 1], "c": "Najlepszy test: 0,986 (1 neuron, alpha = 1). Umiarkowana kara wygładza granicę — tu nawet 1 neuron wystarcza, bo granica jest prawie prosta. Przeoczeń: 1, fałszywych alarmów: 1."}, "0.4": {"m": [0.972, 0.944], "i": [1574, 7], "c": "Kara za duża (alpha = 10): wagi zgniecione, sieć jest za prosta — test 0,944, przeoczeń 7. Niedouczenie, niezależnie od liczby neuronów."}, "1.0": {"m": [0.988, 0.965], "i": [424, 1], "c": "5 neuronów, alpha 0,0001: trening 0,988, test 0,965, 424 epok uczenia. Słaba kara — zostaje trochę przeuczenia (różnica 0,023)."}, "1.1": {"m": [0.988, 0.965], "i": [420, 1], "c": "5 neuronów, alpha 0,01: trening 0,988, test 0,965, 420 epok uczenia. Słaba kara — zostaje trochę przeuczenia (różnica 0,023)."}, "1.2": {"m": [0.986, 0.972], "i": [387, 1], "c": "5 neuronów, alpha 0,1: trening 0,986, test 0,972, 387 epok uczenia. Słaba kara — zostaje trochę przeuczenia (różnica 0,014)."}, "1.3": {"m": [0.988, 0.979], "i": [387, 1], "c": "5 neuronów, alpha 1: trening 0,988, test 0,979, 387 epok uczenia. Blisko najlepszego."}, "1.4": {"m": [0.977, 0.944], "i": [374, 7], "c": "Kara za duża (alpha = 10): wagi zgniecione, sieć jest za prosta — test 0,944, przeoczeń 7. Niedouczenie, niezależnie od liczby neuronów."}, "2.0": {"m": [0.991, 0.965], "i": [432, 1], "c": "20 neuronów, alpha 0,0001: trening 0,991, test 0,965, 432 epok uczenia. Słaba kara — zostaje trochę przeuczenia (różnica 0,026)."}, "2.1": {"m": [0.991, 0.965], "i": [429, 1], "c": "20 neuronów, alpha 0,01: trening 0,991, test 0,965, 429 epok uczenia. Słaba kara — zostaje trochę przeuczenia (różnica 0,026)."}, "2.2": {"m": [0.991, 0.965], "i": [429, 1], "c": "20 neuronów, alpha 0,1: trening 0,991, test 0,965, 429 epok uczenia. Słaba kara — zostaje trochę przeuczenia (różnica 0,026)."}, "2.3": {"m": [0.988, 0.986], "i": [388, 1], "c": "Najlepszy test: 0,986 (20 neuronów, alpha = 1). Umiarkowana kara wygładza granicę. Przeoczeń: 1, fałszywych alarmów: 1."}, "2.4": {"m": [0.969, 0.944], "i": [378, 7], "c": "Kara za duża (alpha = 10): wagi zgniecione, sieć jest za prosta — test 0,944, przeoczeń 7. Niedouczenie, niezależnie od liczby neuronów."}, "3.0": {"m": [0.998, 0.965], "i": [247, 1], "c": "100 neuronów, alpha 0,0001: trening 0,998, test 0,965, 247 epok uczenia. Słaba kara — zostaje trochę przeuczenia (różnica 0,033)."}, "3.1": {"m": [0.998, 0.965], "i": [247, 1], "c": "100 neuronów, alpha 0,01: trening 0,998, test 0,965, 247 epok uczenia. Słaba kara — zostaje trochę przeuczenia (różnica 0,033)."}, "3.2": {"m": [1.0, 0.965], "i": [421, 1], "c": "Trening 1,000, test 0,965: duża sieć (100 neuronów) przy słabej karze uczy się treningu na pamięć. Zwiększ alpha albo użyj early_stopping."}, "3.3": {"m": [0.988, 0.986], "i": [235, 1], "c": "Najlepszy test: 0,986 (100 neuronów, alpha = 1). Umiarkowana kara wygładza granicę. Przeoczeń: 1, fałszywych alarmów: 1."}, "3.4": {"m": [0.974, 0.944], "i": [210, 7], "c": "Kara za duża (alpha = 10): wagi zgniecione, sieć jest za prosta — test 0,944, przeoczeń 7. Niedouczenie, niezależnie od liczby neuronów."}, "4.0": {"m": [1.0, 0.972], "i": [159, 1], "c": "Trening 1,000, test 0,972: duża sieć (2 × 100 neuronów) przy słabej karze uczy się treningu na pamięć. Zwiększ alpha albo użyj early_stopping."}, "4.1": {"m": [1.0, 0.972], "i": [165, 1], "c": "Trening 1,000, test 0,972: duża sieć (2 × 100 neuronów) przy słabej karze uczy się treningu na pamięć. Zwiększ alpha albo użyj early_stopping."}, "4.2": {"m": [1.0, 0.965], "i": [332, 1], "c": "Trening 1,000, test 0,965: duża sieć (2 × 100 neuronów) przy słabej karze uczy się treningu na pamięć. Zwiększ alpha albo użyj early_stopping."}, "4.3": {"m": [0.991, 0.979], "i": [193, 1], "c": "2 × 100 neuronów, alpha 1: trening 0,991, test 0,979, 193 epok uczenia. Blisko najlepszego."}, "4.4": {"m": [0.969, 0.944], "i": [196, 7], "c": "Kara za duża (alpha = 10): wagi zgniecione, sieć jest za prosta — test 0,944, przeoczeń 7. Niedouczenie, niezależnie od liczby neuronów."}} },
      czytanie: '<code>score</code> = accuracy jak w każdym klasyfikatorze: <code>(100,)</code> z domyślnym alpha — test <b>0,965</b> przy treningu 0,998 (lekkie przeuczenie); <code>predict_proba</code> działa jak w regresji logistycznej.<br><code>loss_curve_</code> — błąd po każdej epoce: od 0,502 na starcie do 0,012 na końcu; <code>n_iter_</code> = 247 epok. Krzywa, która jeszcze spada przy <code>max_iter</code>, znaczy „sieć nie skończyła”. {{metoda-ml-sieci-neuronowe-3|loss_curve_}}<br>Sieć ma <b>3201</b> wag do nauczenia (30·100 + 100 + 100·1 + 1) przy 426 przypadkach w treningu — stąd łatwość przeuczenia. Wag nie da się czytać jak w regresji. {{metoda-ml-architektury-transfer-3|liczba parametrów}}',
      pulapki: [
        '<b>Domyślne max_iter=200 to za mało.</b> <code>MLPClassifier()</code> ze skalowaniem: <code>ConvergenceWarning</code> po 200 epokach. Z <code>max_iter=2000</code> sieć kończy po 247 epokach. Ostrzeżenie = model niedokończony, nie ignoruj go.',
        '<b>Bez skalowania sieć uczy się gorzej.</b> Bez StandardScaler: test <b>0,916</b>, ze skalowaniem: <b>0,965</b>. Wagi startują małe i duże liczby wejściowe (powierzchnia w tysiącach) psują kroki gradientu. {{metoda-ml-keras-pytorch-praktyka-1|przygotowanie danych dla sieci}}',
        '<b>Wynik zależy od losowego startu.</b> Sieć <code>(5,)</code> z 5 różnymi random_state: test od 0,965 do 0,979. Porównując sieci, ustal random_state albo uśrednij kilka uruchomień (walidacja krzyżowa). {{sp-random-state|random_state}} {{metoda-ml-sieci-neuronowe-5|inicjalizacja wag}}',
      ],
      kod: 'from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neural_network import MLPClassifier\n\nX, y = load_breast_cancer(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)\nsiec = make_pipeline(StandardScaler(), MLPClassifier(max_iter=2000, random_state=42)).fit(X_train, y_train)\nprint(round(siec.score(X_test, y_test), 3), siec[-1].n_iter_)\nz_kara = make_pipeline(StandardScaler(), MLPClassifier(hidden_layer_sizes=(20,), alpha=1, max_iter=2000, random_state=42)).fit(X_train, y_train)\nprint(round(z_kara.score(X_test, y_test), 3))',
      wynik: '0.965 247\n0.986',
      // karty modeli 2.0 (17.12): rodzina haseł, ścieżka nauki, co sprawdzić potem; kod zwinięty
      klasy: ['MLPClassifier', 'MLPRegressor', 'Perceptron'],
      sciezka: { pojecie: 'pojecie-siec-neuronowa', haslo: 'metoda-ml-sieci-neuronowe-3', zywy: 'metoda-ml-funkcja-bledu-gradient-1', zadanie: 'ml-sieci/pz-ml-sieci-01',
        zadanieT: 'Pierwsza sieć: punkty w kole' },
      potem: [
        '<b>Czy sieć skończyła naukę?</b> Szukaj <code>ConvergenceWarning</code> i spójrz na {{sa-loss-curve|loss_curve_}}. Krzywa, która jeszcze spada przy max_iter, znaczy „za mało epok”.',
        '<b>Czy sieć się przeuczyła?</b> Trening 0,998, test 0,965. Zwiększ {{sp-alpha|alpha}} albo zmniejsz sieć — (20,) z alpha=1 dała 0,986.',
        '<b>Czy wynik nie zależy od losu?</b> Sieć (5,) z 5 różnymi random_state: test od 0,965 do 0,979. Porównuj sieci {{pojecie-walidacja-krzyzowa|walidacją krzyżową}}.',
        '<b>Czy sieć jest tu potrzebna?</b> {{w:karta/logreg|Regresja logistyczna}} daje 0,986 przy 31 wagach zamiast 3201. Sieć ma sens przy dużych danych → {{metoda-ml-keras-pytorch-praktyka-4|sieć vs algorytmy klasyczne}}.'],
      hasla: [
        ['metoda-ml-sieci-neuronowe-3', 'MLPClassifier', 'sieć do kategorii — hidden_layer_sizes, alpha, max_iter'],
        ['metoda-ml-mlp-regressor', 'MLPRegressor', 'sieć do liczb'],
        ['metoda-ml-uczenie-sieci-5', 'solver', 'adam, sgd czy lbfgs — jak sieć robi kroki'],
        ['metoda-ml-sieci-neuronowe-4', 'liczba neuronów', 'więcej neuronów = bardziej pokręcona granica'],
        ['metoda-ml-perceptron', 'Perceptron', 'jeden neuron z progiem — dzieli klasy tylko prostą'],
        ['metoda-ml-sieci-neuronowe-1', 'perceptron od zera', 'jak neuron poprawia wagi po pomyłce']],
      porownaj: { etyk: '8 · PORÓWNAJ Z (BREAST_CANCER, TEN SAM PODZIAŁ, TEST)', kol: ['model', 'test', 'przeoczone złośliwe (z 53)', 'co z tego wynika'], wyroznij: 1, wiersze: [
        ['Sieć (100,), domyślne alpha', '0,965', '1', '4 fałszywe alarmy — lekkie przeuczenie'],
        ['Sieć (20,), alpha=1', '0,986', '1', 'mniejsza sieć + kara = tyle co regresja logistyczna'],
        ['Sieć z early_stopping', '0,958', '3', 'zatrzymała się po 15 epokach — za wcześnie przy tak małych danych'],
        ['Regresja logistyczna', '0,986', '1', 'ten sam wynik, 31 wag zamiast 3201'],
        ['SVM (SVC, skalowanie)', '0,979', '1', 'podobnie, bez losowego startu']],
        linki: '{{w:karta/logreg|karta: Regresja logistyczna}} {{w:karta/svm|karta: SVM}} {{metoda-ml-sieci-neuronowe-3|Leksykon: MLPClassifier}} {{metoda-ml-stabilne-trenowanie-1|przeuczenie sieci („nożyce”)}} {{metoda-ml-uczenie-sieci-5|solver}} {{metoda-ml-keras-pytorch-praktyka-4|sieć vs algorytmy klasyczne}} {{lab:zywe/metoda-ml-funkcja-bledu-gradient-1|Żywe wzory → Spadek gradientu}}' },
    },
    // 17.12 karty 2.0 — nowe-klasyczne
    {
      id: 'nb', nazwa: 'Naiwny Bayes', rodzaj: 'kategoria', gotowa: true, haslo: 'metoda-ml-naive-bayes',
      znaczki: ['GaussianNB · MultinomialNB · BernoulliNB · ComplementNB', 'kategoria'],
      lead: 'Model, który dla każdej klasy zapamiętuje, jakie wartości cech są w niej „typowe”, i pyta: do której klasy ten przypadek pasuje najbardziej? Każdą cechę sprawdza osobno — stąd „naiwny”.',
      doCzego: 'Przewiduje <b>kategorię</b>: spam / nie spam, temat tekstu, cyfrę na obrazku. Uczy się w ułamku sekundy i prawie nie ma czego stroić, więc to dobry <b>pierwszy punkt odniesienia</b>. Cztery wersje w sklearn różnią się tym, co jest w X: <code>GaussianNB</code> — zwykłe pomiary; <code>MultinomialNB</code> — liczniki (ile razy padło słowo); <code>BernoulliNB</code> — tak / nie; <code>ComplementNB</code> — tekst z nierównymi klasami. {{pojecie-klasyfikacja|klasyfikacja}} {{pojecie-bayes|twierdzenie Bayesa}}',
      jakMysli: { svg: '<svg viewBox="0 0 330 140" class="mlp-svg-mini"><line x1="20" y1="112" x2="315" y2="112" stroke="#9a907c"/><polyline points="20,109 25,108 30,105 35,101 40,96 45,90 50,81 54,72 59,61 64,50 69,40 74,31 79,25 84,22 89,23 94,27 99,34 104,43 108,54 113,65 118,75 123,84 128,92 133,98 138,103 143,106 148,108 153,110 158,111 163,111 168,112 172,112 177,112 182,112 187,112 192,112 197,112 202,112 207,112 212,112 217,112 222,112 227,112 231,112 236,112 241,112 246,112 251,112 256,112 261,112 266,112 271,112 276,112 281,112 286,112 290,112 295,112 300,112 305,112 310,112 315,112" fill="none" stroke="#3f7a52" stroke-width="2.2"/><polyline points="20,112 25,112 30,112 35,111 40,111 45,111 50,111 54,111 59,110 64,110 69,109 74,109 79,108 84,107 89,107 94,106 99,105 104,103 108,102 113,101 118,99 123,98 128,97 133,95 138,94 143,92 148,91 153,90 158,89 163,88 168,88 172,87 177,87 182,87 187,87 192,88 197,88 202,89 207,90 212,91 217,92 222,94 227,95 231,96 236,98 241,99 246,101 251,102 256,103 261,104 266,105 271,106 276,107 281,108 286,109 290,109 295,110 300,110 305,111 310,111 315,111" fill="none" stroke="#c62f22" stroke-width="2.2"/><line x1="131" y1="14" x2="131" y2="112" stroke="#2e2f37" stroke-dasharray="4 3"/><text x="135" y="22" font-size="9.5" fill="#2e2f37">granica ≈ 17,0</text><text x="86" y="17" font-size="10" fill="#3f7a52" text-anchor="middle">łagodny</text><text x="210" y="82" font-size="10" fill="#c62f22" text-anchor="middle">złośliwy</text><text x="45" y="124" font-size="9" fill="#7a705f" text-anchor="middle">10</text><text x="106" y="124" font-size="9" fill="#7a705f" text-anchor="middle">15</text><text x="168" y="124" font-size="9" fill="#7a705f" text-anchor="middle">20</text><text x="229" y="124" font-size="9" fill="#7a705f" text-anchor="middle">25</text><text x="290" y="124" font-size="9" fill="#7a705f" text-anchor="middle">30</text><text x="315" y="137" font-size="9.5" fill="#5b5346" text-anchor="end">worst radius (promień guza)</text></svg>',
        leg: 'Prawdziwe dzwony GaussianNB dla jednej cechy (worst radius, breast_cancer), każdy pomnożony przez szansę klasy na starcie. Nowy guz trafia do klasy z wyższym dzwonem: przy 16 łagodny ma 75%, przy 18 złośliwy ma 77%. Przy 30 cechach model mnoży 30 takich szans — każdą liczy osobno („naiwnie”). {{pojecie-bayes|twierdzenie Bayesa}} {{sa-theta|theta_}}' },
      kiedy: { tak: 'tekst zamieniony na liczby słów (spam, opinie, tematy); bardzo dużo cech i mało czasu; potrzebujesz szybkiego modelu bazowego do porównań.',
        nie: 'cechy mocno zależą od siebie (np. promień i pole guza) — model liczy je kilka razy i przesadza z pewnością; liczą się dokładne prawdopodobieństwa; zależy Ci na najwyższej skuteczności — wtedy regresja logistyczna albo las losowy.' },
      pokretla: { intro: '', tytul: '4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)', lista: [
        '{{sp-var-smoothing|var_smoothing}} (GaussianNB) — ile „zapasu” dodać do szerokości każdego dzwonu. Za mało → jeden nietypowy piksel przekreśla klasę; za dużo → dzwony są jednakowe i nic nie odróżniają. Na digits: 0,829 → 0,918.',
        '{{sp-alpha|alpha}} (MultinomialNB, BernoulliNB, ComplementNB) — wygładzanie: model udaje, że każde słowo padło jeszcze <code>alpha</code> razy w każdej klasie. Dzięki temu słowo nowe dla klasy nie daje szansy 0.',
        '{{sp-priors|priors}} (w MultinomialNB: <code>class_prior</code>) — szanse klas „na starcie”, zanim model spojrzy na cechy. Domyślnie z danych; zmieniasz, gdy wiesz, że w prawdziwym świecie proporcje są inne.'] },
      suwak: { typ: 'trening-test', etyk: 'POKRĘĆ: var_smoothing → TRENING vs TEST (PRAWDZIWE WYNIKI, DIGITS)', param: 'var_smoothing', start: '1e-9', skala: [0.7, 1.0], dodatek: 'pomyłek w teście (z 450)',
        // [wartość, trening, test, pomyłki w teście, komentarz]
        wiersze: [
          ['1e-12', 0.788, 0.78, 99, 'Prawie bez wygładzania. Piksel, który w danej cyfrze zawsze był taki sam, ma dzwon cienki jak igła. Jedna inna kropka w tym miejscu przekreśla całą klasę — 99 pomyłek.'],
          ['1e-9', 0.847, 0.829, 77, 'Ustawienie domyślne: test 0,829, 77 pomyłek. W każdej cyfrze co najmniej 9 pikseli ma w treningu zawsze tę samą wartość — wygładzania jest tu za mało.'],
          ['1e-7', 0.883, 0.86, 63, 'Więcej wygładzania: test rośnie do 0,860 (63 pomyłki). Trening i test idą razem — naiwny Bayes prawie się nie przeucza.'],
          ['1e-5', 0.914, 0.873, 57, 'Test 0,873, 57 pomyłek. Każdy krok w górę pomaga, bo dzwony „stałych” pikseli przestają być ostre jak igła.'],
          ['0.001', 0.924, 0.904, 43, 'Test 0,904, 43 pomyłki. Różnica trening–test to tylko 0,020.'],
          ['0.01', 0.934, 0.918, 37, 'Najlepszy test: 0,918 (37 pomyłek) — o 0,089 lepiej niż domyślnie. To jedno pokrętło warto sprawdzić zawsze.'],
          ['0.1', 0.935, 0.916, 38, 'Test 0,916 (38 pomyłek) — prawie to samo co przy 0,01. Szukasz „płaskiego szczytu”, a nie jednej magicznej liczby.'],
          ['1', 0.918, 0.887, 51, 'Za dużo: wszystkie dzwony robią się szerokie i cechy przestają odróżniać cyfry. Test spada do 0,887 (51 pomyłek).']],
        leg: 'Dane digits: 1797 cyfr pisanych ręcznie, każda to 64 piksele o jasności 0–16. GaussianNB(var_smoothing), podział 75/25 (random_state=42, stratify=y). Słupki od 0,70 do 1,00, żeby różnice były widoczne.' },
      czytanie: '<code>score</code> = odsetek trafień, jak w każdym klasyfikatorze: na digits domyślnie 0,829. <code>predict_proba</code> — szansa każdej klasy, ale przesadnie pewna (pułapka niżej).<br>{{sa-theta|theta_}} — średnia każdej cechy w każdej klasie; {{sa-var|var_}} — rozrzut, czyli szerokość dzwonu; {{sa-class-prior|class_prior_}} — szanse klas na starcie.<br>Przykład z breast_cancer, cecha worst radius: złośliwy średnio 21,02 (rozrzut 4,25), łagodny 13,33 (rozrzut 2,00). Na starcie 37,3% guzów to złośliwe.',
      pulapki: [
        '<b>Szanse są przesadnie pewne.</b> Na breast_cancer GaussianNB daje ponad 99% pewności w <b>135 ze 143</b> testów — i w 4 z nich się myli. Regresja logistyczna: 99 takich odpowiedzi i 0 pomyłek. Cechy guza są ze sobą powiązane, a model liczy je jak niezależne. {{metoda-ml-n-calibrated|kalibracja szans}}',
        '<b>MultinomialNB nie przyjmie minusów.</b> Po StandardScaler: <code>ValueError: Negative values in data passed to MultinomialNB</code>. Liczników słów nie skaluj; do zwykłych pomiarów weź GaussianNB. {{metoda-ml-multinomial-nb|MultinomialNB}}',
        '<b>Szybki nie znaczy dobry.</b> Na breast_cancer GaussianNB ma test <b>0,937</b> i przeocza <b>7 z 53</b> złośliwych guzów. Regresja logistyczna na tym samym podziale: 0,986 i 1 przeoczony. {{pojecie-macierz-pomylek|macierz pomyłek}}',
      ],
      kod: 'from sklearn.datasets import load_digits\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.naive_bayes import GaussianNB, MultinomialNB\n\nX, y = load_digits(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)\nfor model in [GaussianNB(), GaussianNB(var_smoothing=0.01), MultinomialNB()]:\n    model.fit(X_train, y_train)\n    print(model, round(model.score(X_test, y_test), 3))',
      wynik: 'GaussianNB() 0.829\nGaussianNB(var_smoothing=0.01) 0.918\nMultinomialNB() 0.882',
      klasy: ['GaussianNB', 'MultinomialNB', 'BernoulliNB', 'ComplementNB', 'CategoricalNB'],
      sciezka: { pojecie: 'pojecie-bayes', haslo: 'metoda-ml-naive-bayes', zywy: 'metoda-28-rozklad-normalny-i-ciaglosc-1' },
      potem: [
        '<b>Czy wygładzanie jest dobrane?</b> Domyślne {{sp-var-smoothing|var_smoothing}} dało na digits 0,829, a 0,01 — 0,918. Sprawdź kilka wartości {{pojecie-walidacja-krzyzowa|walidacją krzyżową}}.',
        '<b>Czy szansom można ufać?</b> Narysuj {{metoda-ml-calibration-curve|krzywą kalibracji}}. Gdy model mówi „99%”, a myli się częściej, popraw szanse przez {{metoda-ml-n-calibrated|CalibratedClassifierCV}}.',
        '<b>Pracujesz z tekstem?</b> Zamień go na liczby słów ({{metoda-ml-count-vectorizer|CountVectorizer}} albo {{metoda-ml-tfidf-vectorizer|TfidfVectorizer}}) i użyj {{metoda-ml-multinomial-nb|MultinomialNB}}.',
        '<b>Czy inny model wygra?</b> Porównaj z {{w:karta/logreg|regresją logistyczną}} na tym samym podziale — na digits 0,978 wobec 0,918.'],
      hasla: [
        ['metoda-ml-naive-bayes', 'GaussianNB', 'naiwny Bayes dla zwykłych pomiarów — pokrętła var_smoothing i priors'],
        ['metoda-ml-multinomial-nb', 'MultinomialNB · BernoulliNB · ComplementNB', 'naiwny Bayes dla liczby słów (spam / nie spam)'],
        ['sp-var-smoothing', 'var_smoothing', 'szerokość dzwonów w GaussianNB (Słownik parametrów)'],
        ['sp-priors', 'priors', 'szanse klas na starcie (Słownik parametrów)'],
        ['sa-theta', 'theta_', 'średnia każdej cechy w każdej klasie (Słownik parametrów i atrybutów)'],
        ['sa-class-prior', 'class_prior_', 'szanse klas zapamiętane przy fit (Słownik parametrów i atrybutów)']],
      porownaj: { etyk: '8 · PORÓWNAJ Z (DIGITS, TEN SAM PODZIAŁ, TEST)', kol: ['model', 'test', 'co z tego wynika'], wyroznij: 1, wiersze: [
        ['GaussianNB (domyślnie)', '0,829', 'szybki start, ale za mało wygładzania'],
        ['GaussianNB, var_smoothing=0,01', '0,918', 'jedno pokrętło = +0,089'],
        ['MultinomialNB', '0,882', 'piksele 0–16 to „liczniki” — pasuje bez strojenia'],
        ['BernoulliNB', '0,844', 'widzi tylko „jest / nie ma”; z binarize=8 → 0,880'],
        ['ComplementNB', '0,791', 'zrobiony dla tekstu z nierównymi klasami — tu klasy są równe'],
        ['Regresja logistyczna (ze skalowaniem)', '0,978', 'wolniejsza, ale patrzy na cechy razem, nie osobno']],
        linki: '{{w:karta/logreg|karta: Regresja logistyczna}} {{w:karta/knn|karta: kNN}} {{metoda-ml-naive-bayes|Leksykon: GaussianNB}} {{metoda-ml-multinomial-nb|Leksykon: MultinomialNB}} {{pojecie-bayes|twierdzenie Bayesa}} {{lab:zywe/metoda-28-rozklad-normalny-i-ciaglosc-1|Żywe wzory → rozkład normalny}}' },
      warsztat: false,
    },
    {
      id: 'grupy-gestosc', nazwa: 'DBSCAN i grupowanie hierarchiczne', rodzaj: 'grupy', gotowa: true, haslo: 'metoda-ml-dbscan',
      znaczki: ['DBSCAN · HDBSCAN · AgglomerativeClustering', 'grupy'],
      lead: 'Grupowanie bez podawania liczby grup (DBSCAN) albo przez sklejanie punktów krok po kroku (hierarchiczne). Łapie grupy dowolnego kształtu, a DBSCAN odkłada samotne punkty na bok jako szum.',
      doCzego: '<b>Grupuje</b> wiersze bez etykiet — jak {{w:karta/kmeans|k-means}}, ale inaczej. <b>DBSCAN</b> łączy punkty leżące gęsto obok siebie, a samotne oznacza jako szum (−1). <b>HDBSCAN</b> robi to samo bez wybierania promienia. <b>AgglomerativeClustering</b> zaczyna od pojedynczych punktów i skleja najbliższe; zapis sklejeń to {{metoda-ml-dendrogram|dendrogram}}. {{pojecie-klasteryzacja|klasteryzacja}} {{pojecie-dbscan-punkty|rdzeń, brzeg, szum}}',
      jakMysli: { svg: '<svg viewBox="0 0 330 140" class="mlp-svg-mini"><circle cx="177" cy="52" r="2.6" fill="#3d6a8a"/><circle cx="188" cy="65" r="2.6" fill="#3d6a8a"/><circle cx="182" cy="58" r="2.6" fill="#3d6a8a"/><circle cx="92" cy="39" r="2.6" fill="#3d6a8a"/><circle cx="59" cy="45" r="2.6" fill="#3d6a8a"/><circle cx="158" cy="35" r="2.6" fill="#3d6a8a"/><circle cx="143" cy="36" r="2.6" fill="#3d6a8a"/><circle cx="134" cy="31" r="2.6" fill="#3d6a8a"/><circle cx="99" cy="29" r="2.6" fill="#3d6a8a"/><circle cx="183" cy="51" r="2.6" fill="#3d6a8a"/><circle cx="173" cy="45" r="2.6" fill="#3d6a8a"/><circle cx="58" cy="51" r="2.6" fill="#3d6a8a"/><circle cx="165" cy="43" r="2.6" fill="#3d6a8a"/><circle cx="192" cy="66" r="2.6" fill="#3d6a8a"/><circle cx="67" cy="39" r="2.6" fill="#3d6a8a"/><circle cx="157" cy="43" r="2.6" fill="#3d6a8a"/><circle cx="136" cy="33" r="2.6" fill="#3d6a8a"/><circle cx="107" cy="30" r="2.6" fill="#3d6a8a"/><circle cx="122" cy="32" r="2.6" fill="#3d6a8a"/><circle cx="161" cy="40" r="2.6" fill="#3d6a8a"/><circle cx="186" cy="73" r="2.6" fill="#3d6a8a"/><circle cx="144" cy="34" r="2.6" fill="#3d6a8a"/><circle cx="44" cy="63" r="2.6" fill="#3d6a8a"/><circle cx="121" cy="26" r="2.6" fill="#3d6a8a"/><circle cx="55" cy="60" r="2.6" fill="#3d6a8a"/><circle cx="47" cy="70" r="2.6" fill="#3d6a8a"/><circle cx="76" cy="39" r="2.6" fill="#3d6a8a"/><circle cx="116" cy="27" r="2.6" fill="#3d6a8a"/><circle cx="185" cy="58" r="2.6" fill="#3d6a8a"/><circle cx="160" cy="45" r="2.6" fill="#3d6a8a"/><circle cx="181" cy="50" r="2.6" fill="#3d6a8a"/><circle cx="183" cy="73" r="2.6" fill="#3d6a8a"/><circle cx="190" cy="62" r="2.6" fill="#3d6a8a"/><circle cx="45" cy="53" r="2.6" fill="#3d6a8a"/><circle cx="150" cy="32" r="2.6" fill="#3d6a8a"/><circle cx="87" cy="36" r="2.6" fill="#3d6a8a"/><circle cx="137" cy="29" r="2.6" fill="#3d6a8a"/><circle cx="179" cy="55" r="2.6" fill="#3d6a8a"/><circle cx="157" cy="32" r="2.6" fill="#3d6a8a"/><circle cx="162" cy="38" r="2.6" fill="#3d6a8a"/><circle cx="152" cy="37" r="2.6" fill="#3d6a8a"/><circle cx="163" cy="37" r="2.6" fill="#3d6a8a"/><circle cx="52" cy="51" r="2.6" fill="#3d6a8a"/><circle cx="66" cy="48" r="2.6" fill="#3d6a8a"/><circle cx="108" cy="36" r="2.6" fill="#3d6a8a"/><circle cx="55" cy="58" r="2.6" fill="#3d6a8a"/><circle cx="52" cy="57" r="2.6" fill="#3d6a8a"/><circle cx="177" cy="52" r="2.6" fill="#3d6a8a"/><circle cx="128" cy="30" r="2.6" fill="#3d6a8a"/><circle cx="116" cy="62" r="2.6" fill="#3f7a52"/><circle cx="245" cy="82" r="2.6" fill="#3f7a52"/><circle cx="249" cy="81" r="2.6" fill="#3f7a52"/><circle cx="257" cy="74" r="2.6" fill="#3f7a52"/><circle cx="252" cy="79" r="2.6" fill="#3f7a52"/><circle cx="129" cy="78" r="2.6" fill="#3f7a52"/><circle cx="188" cy="94" r="2.6" fill="#3f7a52"/><circle cx="150" cy="84" r="2.6" fill="#3f7a52"/><circle cx="159" cy="93" r="2.6" fill="#3f7a52"/><circle cx="229" cy="89" r="2.6" fill="#3f7a52"/><circle cx="130" cy="80" r="2.6" fill="#3f7a52"/><circle cx="262" cy="73" r="2.6" fill="#3f7a52"/><circle cx="194" cy="96" r="2.6" fill="#3f7a52"/><circle cx="142" cy="87" r="2.6" fill="#3f7a52"/><circle cx="245" cy="80" r="2.6" fill="#3f7a52"/><circle cx="197" cy="94" r="2.6" fill="#3f7a52"/><circle cx="166" cy="95" r="2.6" fill="#3f7a52"/><circle cx="149" cy="95" r="2.6" fill="#3f7a52"/><circle cx="177" cy="92" r="2.6" fill="#3f7a52"/><circle cx="122" cy="66" r="2.6" fill="#3f7a52"/><circle cx="261" cy="69" r="2.6" fill="#3f7a52"/><circle cx="164" cy="97" r="2.6" fill="#3f7a52"/><circle cx="120" cy="64" r="2.6" fill="#3f7a52"/><circle cx="162" cy="92" r="2.6" fill="#3f7a52"/><circle cx="261" cy="63" r="2.6" fill="#3f7a52"/><circle cx="263" cy="59" r="2.6" fill="#3f7a52"/><circle cx="243" cy="85" r="2.6" fill="#3f7a52"/><circle cx="212" cy="101" r="2.6" fill="#3f7a52"/><circle cx="230" cy="90" r="2.6" fill="#3f7a52"/><circle cx="160" cy="92" r="2.6" fill="#3f7a52"/><circle cx="116" cy="60" r="2.6" fill="#3f7a52"/><circle cx="113" cy="56" r="2.6" fill="#3f7a52"/><circle cx="214" cy="91" r="2.6" fill="#3f7a52"/><circle cx="206" cy="91" r="2.6" fill="#3f7a52"/><circle cx="201" cy="91" r="2.6" fill="#3f7a52"/><circle cx="264" cy="52" r="2.6" fill="#3f7a52"/><circle cx="125" cy="74" r="2.6" fill="#3f7a52"/><circle cx="135" cy="73" r="2.6" fill="#3f7a52"/><circle cx="152" cy="91" r="2.6" fill="#3f7a52"/><circle cx="162" cy="89" r="2.6" fill="#3f7a52"/><circle cx="209" cy="95" r="2.6" fill="#3f7a52"/><circle cx="131" cy="72" r="2.6" fill="#3f7a52"/><circle cx="148" cy="91" r="2.6" fill="#3f7a52"/><circle cx="230" cy="90" r="2.6" fill="#3f7a52"/><circle cx="129" cy="73" r="2.6" fill="#3f7a52"/><circle cx="249" cy="56" r="2.6" fill="#3f7a52"/><circle cx="224" cy="91" r="2.6" fill="#3f7a52"/><circle cx="257" cy="66" r="2.6" fill="#3f7a52"/><circle cx="258" cy="62" r="2.6" fill="#3f7a52"/><circle cx="117" cy="58" r="2.6" fill="#3f7a52"/><circle cx="252" cy="64" r="2.6" fill="#3f7a52"/><path d="M43 18l8 8m0 -8l-8 8" stroke="#c62f22" stroke-width="2"/><path d="M272 22l8 8m0 -8l-8 8" stroke="#c62f22" stroke-width="2"/><path d="M150 110l8 8m0 -8l-8 8" stroke="#c62f22" stroke-width="2"/><path d="M287 96l8 8m0 -8l-8 8" stroke="#c62f22" stroke-width="2"/><path d="M35 92l8 8m0 -8l-8 8" stroke="#c62f22" stroke-width="2"/><circle cx="117" cy="31" r="14" fill="none" stroke="#8a6d2f" stroke-width="1.5" stroke-dasharray="3 2"/><text x="134" y="25" font-size="9.5" fill="#8a6d2f">promień eps = 0,2</text><text x="322" y="134" font-size="9.5" fill="#c62f22" text-anchor="end">✕ = szum (−1): samotne punkty</text></svg>',
        leg: 'Prawdziwy wynik DBSCAN(eps=0,2, min_samples=5) na dwóch księżycach (narysowany co drugi punkt). Punkt, który ma w kółku o promieniu eps co najmniej min_samples punktów, to rdzeń. Rdzenie stojące blisko siebie tworzą jedną grupę. Tu: 197 rdzeni, 3 punkty brzegowe i 5 punktów szumu. {{pojecie-dbscan-punkty|rdzeń, brzeg, szum}} {{sa-core-sample-indices|core_sample_indices_}}' },
      kiedy: { tak: 'grupy mają dziwne kształty (wydłużone, zakręcone); w danych są samotne, dziwne punkty; nie wiesz, ile jest grup; chcesz zobaczyć całe drzewo sklejeń (dendrogram).',
        nie: 'grupy mają bardzo różną gęstość — jeden promień eps nie pasuje do wszystkich (wtedy HDBSCAN); musisz przypisywać nowe punkty do gotowych grup — DBSCAN i AgglomerativeClustering nie mają predict; grupy są okrągłe i znasz ich liczbę — wtedy k-means wystarczy.' },
      pokretla: { intro: '', tytul: '4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)', lista: [
        '{{sp-eps|eps}} (DBSCAN) — promień sąsiedztwa. Za mały → grupy rozpadają się na kawałki i jest dużo szumu; za duży → wszystko zlewa się w jedną grupę. Zależy od skali danych.',
        '{{sp-min-samples|min_samples}} — ile punktów musi być w promieniu eps, żeby punkt był rdzeniem. Więcej → ostrzej, więcej szumu. W HDBSCAN główne pokrętło to {{sp-min-cluster-size|min_cluster_size}} — najmniejsza grupa.',
        '{{sp-linkage|linkage}} (AgglomerativeClustering) — jak mierzyć odległość dwóch grup: <code>ward</code> lubi zwarte, okrągłe grupy, <code>single</code> idzie łańcuchem wzdłuż kształtu. Zamiast liczby grup możesz podać {{sp-distance-threshold|distance_threshold}}.'] },
      suwak: { typ: 'siatka', etyk: 'POKRĘĆ: eps × min_samples → ZGODNOŚĆ Z PRAWDĄ, GRUPY I SZUM (PRAWDZIWE WYNIKI, DWA KSIĘŻYCE)', leg: '205 punktów: dwa księżyce po 100 (make_moons, noise=0,06, random_state=0) i 5 samotnych punktów z boku — dane z hasła {{metoda-ml-dbscan|DBSCAN}}. DBSCAN(eps, min_samples) nie widzi prawdziwych grup. „Zgodność z prawdą” (ARI: 1 = idealnie, 0 = przypadkowo) liczymy tylko po to, żeby ocenić wynik.', "par": [{"n": "eps", "w": ["0,1", "0,15", "0,2", "0,3", "0,5"], "start": 2, "pod": "(promień sąsiedztwa)"}, {"n": "min_samples", "w": ["3", "5", "15"], "start": 1, "przyciski": true}], "miary": [{"n": "zgodność (ARI)", "kolor": "#3f7a52", "skala": [0, 1], "d": 3}, {"n": "grup", "kolor": "#3d6a8a", "skala": [0, 20], "d": 0}, {"n": "szum", "kolor": "#c62f22", "skala": [0, 205], "d": 0}], "mapa": 0, "wektor": {"n": "ILE PUNKTÓW W KAŻDEJ GRUPIE (I W SZUMIE)", "max": 205, "d": 0}, "w": {"0.0": {"m": [0.15, 15, 20], "v": [29, 24, 19, 19, 17, 77, 20], "ve": ["grupa 1", "grupa 2", "grupa 3", "grupa 4", "grupa 5", "+10 grup", "szum (−1)"], "c": "eps 0,1 to za mały promień: księżyce rozpadły się na <b>15 kawałków</b>, 20 punktów to szum. ARI 0,150 — prawie przypadek."}, "0.1": {"m": [0.04, 18, 60], "v": [12, 12, 11, 11, 11, 88, 60], "ve": ["grupa 1", "grupa 2", "grupa 3", "grupa 4", "grupa 5", "+13 grup", "szum (−1)"], "c": "eps 0,1 to za mały promień: księżyce rozpadły się na <b>18 kawałków</b>, 60 punktów to szum. ARI 0,040 — prawie przypadek."}, "0.2": {"m": [0.0, 0, 205], "v": [205], "ve": ["szum (−1)"], "c": "eps 0,1, min_samples 15: żaden punkt nie ma 15 sąsiadów tak blisko — <b>wszystkie 205 to szum</b>. Promień za mały na tak duży próg."}, "1.0": {"m": [0.909, 3, 7], "v": [98, 92, 8, 7], "ve": ["grupa 1", "grupa 2", "grupa 3", "szum (−1)"], "c": "Prawie dobrze (ARI 0,909): księżyce są, ale od jednego odpadła grupka (8 punktów) — tam punkty leżą dalej od siebie niż eps 0,15. Trochę większe eps ją dołączy."}, "1.1": {"m": [0.908, 3, 8], "v": [98, 92, 7, 8], "ve": ["grupa 1", "grupa 2", "grupa 3", "szum (−1)"], "c": "Prawie dobrze (ARI 0,908): księżyce są, ale od jednego odpadła grupka (7 punktów) — tam punkty leżą dalej od siebie niż eps 0,15. Trochę większe eps ją dołączy."}, "1.2": {"m": [0.0, 0, 205], "v": [205], "ve": ["szum (−1)"], "c": "eps 0,15, min_samples 15: żaden punkt nie ma 15 sąsiadów tak blisko — <b>wszystkie 205 to szum</b>. Promień za mały na tak duży próg."}, "2.0": {"m": [1.0, 2, 5], "v": [100, 100, 5], "ve": ["grupa 1", "grupa 2", "szum (−1)"], "c": "Idealnie: <b>2 księżyce po 100 punktów</b> i dokładnie 5 samotnych punktów jako szum. Zgodność z prawdą (ARI) 1,000. Liczby grup nie podawałeś — DBSCAN sam ją znalazł."}, "2.1": {"m": [1.0, 2, 5], "v": [100, 100, 5], "ve": ["grupa 1", "grupa 2", "szum (−1)"], "c": "Idealnie: <b>2 księżyce po 100 punktów</b> i dokładnie 5 samotnych punktów jako szum. Zgodność z prawdą (ARI) 1,000. Liczby grup nie podawałeś — DBSCAN sam ją znalazł."}, "2.2": {"m": [0.116, 3, 159], "v": [16, 15, 15, 159], "ve": ["grupa 1", "grupa 2", "grupa 3", "szum (−1)"], "c": "Za ostro: przy min_samples=15 aż <b>159 z 205 punktów to szum</b>, zostają 3 małe kępki. ARI 0,116."}, "3.0": {"m": [0.087, 1, 5], "v": [200, 5], "ve": ["grupa 1", "szum (−1)"], "c": "eps 0,3 to za duży promień: oba księżyce zlały się w <b>jedną grupę</b> (200 punktów), zostaje 5 punktów szumu. ARI 0,087."}, "3.1": {"m": [0.087, 1, 5], "v": [200, 5], "ve": ["grupa 1", "szum (−1)"], "c": "eps 0,3 to za duży promień: oba księżyce zlały się w <b>jedną grupę</b> (200 punktów), zostaje 5 punktów szumu. ARI 0,087."}, "3.2": {"m": [0.981, 2, 5], "v": [101, 99, 5], "ve": ["grupa 1", "grupa 2", "szum (−1)"], "c": "Duży próg min_samples=15 „ciągnie” w drugą stronę niż duże eps — razem znów dają 2 grupy (101 i 99). ARI 0,981. Oba pokrętła działają w parze."}, "4.0": {"m": [0.034, 1, 2], "v": [203, 2], "ve": ["grupa 1", "szum (−1)"], "c": "eps 0,5 to za duży promień: oba księżyce zlały się w <b>jedną grupę</b> (203 punkty), zostają 2 punkty szumu. ARI 0,034."}, "4.1": {"m": [0.034, 1, 2], "v": [203, 2], "ve": ["grupa 1", "szum (−1)"], "c": "eps 0,5 to za duży promień: oba księżyce zlały się w <b>jedną grupę</b> (203 punkty), zostają 2 punkty szumu. ARI 0,034."}, "4.2": {"m": [0.051, 1, 3], "v": [202, 3], "ve": ["grupa 1", "szum (−1)"], "c": "eps 0,5 to za duży promień: oba księżyce zlały się w <b>jedną grupę</b> (202 punkty), zostają 3 punkty szumu. ARI 0,051."}} },
      czytanie: '<code>labels_</code> — numer grupy każdego punktu; <b>−1 = szum</b> (tylko DBSCAN i HDBSCAN). Liczba grup to liczba różnych numerów bez −1.<br>{{sa-core-sample-indices|core_sample_indices_}} — numery rdzeni. Przy eps=0,2: 197 rdzeni, 3 punkty brzegowe, 5 punktów szumu.<br><b>Silhouette myli przy dziwnych kształtach:</b> DBSCAN ma tu 0,325 (bez szumu), a k-means 0,487 — choć k-means tnie księżyce w poprzek (ARI 0,244 wobec 1,000). {{metoda-ml-silhouette|silhouette}} {{w:metryki|📏 Metryki: grupy}}',
      pulapki: [
        '<b>eps zależy od skali.</b> Gdy drugą kolumnę pomnożysz przez 100 (np. metry → centymetry), DBSCAN(eps=0,2) uznaje <b>wszystkie 205 punktów za szum</b>. Po StandardScaler stare eps=0,2 daje 9 grup, a eps=0,3 — znów 2 grupy i ARI 1,000. Skaluj i dobieraj eps od nowa. {{pojecie-standaryzacja|standaryzacja}}',
        '<b>Jeden samotny punkt potrafi „ukraść” grupę.</b> AgglomerativeClustering(linkage="single", n_clusters=2) na samych księżycach: ARI <b>1,000</b>. Z 5 samotnymi punktami: grupy 204 i <b>1</b> — druga „grupa” to jeden dziwny punkt. Grupowanie hierarchiczne nie ma szumu. {{sp-linkage|linkage}}',
        '<b>Brak predict.</b> <code>DBSCAN(eps=0.2).fit(X).predict(X)</code> → <code>AttributeError</code>. Nowe punkty: <code>fit_predict</code> na całości albo klasyfikator (np. kNN) uczony na <code>labels_</code>. {{metoda-ml-dbscan|DBSCAN}}',
      ],
      kod: 'import numpy as np\nfrom sklearn.datasets import make_moons\nfrom sklearn.cluster import DBSCAN, KMeans\nfrom sklearn.metrics import adjusted_rand_score\n\nX, y = make_moons(n_samples=200, noise=0.06, random_state=0)\nsamotne = np.array([[-1.0, 1.2], [2.2, 1.1], [0.5, -0.9], [2.4, -0.6], [-1.1, -0.5]])\nX, y = np.vstack([X, samotne]), np.r_[y, [-1] * 5]\ngrupy = DBSCAN(eps=0.2, min_samples=5).fit(X).labels_\nprint(np.bincount(grupy[grupy >= 0]), (grupy == -1).sum(), adjusted_rand_score(y, grupy))\nkm = KMeans(n_clusters=2, n_init=10, random_state=42).fit_predict(X)\nprint(round(adjusted_rand_score(y, km), 3))',
      wynik: '[100 100] 5 1.0\n0.244',
      klasy: ['DBSCAN', 'HDBSCAN', 'AgglomerativeClustering', 'dendrogram', 'linkage'],
      sciezka: { pojecie: 'pojecie-dbscan-punkty', haslo: 'metoda-ml-dbscan' },
      potem: [
        '<b>Jak dobrać eps?</b> Narysuj posortowane odległości do k-tego sąsiada ({{metoda-ml-nearest-neighbors|NearestNeighbors}}) i szukaj „kolana”. Albo weź {{metoda-ml-hdbscan|HDBSCAN}} — tu bez strojenia dał 2 grupy, 5 punktów szumu i ARI 1,000.',
        '<b>Czy grupy coś znaczą?</b> Policz średnie cech w każdej grupie i nazwij grupy sam. Numer grupy to nie klasa. {{metoda-ml-kmeans-klaster-nie-jest-klasa-api-1|klaster nie jest klasą}}',
        '<b>Ile grup widać w drzewie sklejeń?</b> Narysuj {{metoda-ml-dendrogram|dendrogram}} i szukaj największego skoku wysokości.',
        '<b>Szum to błąd czy odkrycie?</b> Punkty z etykietą −1 obejrzyj osobno — mogą być literówkami albo ciekawymi wyjątkami. Do szukania wyjątków służy {{w:karta/anomalie|karta: Wykrywanie anomalii}}.'],
      hasla: [
        ['metoda-ml-dbscan', 'DBSCAN', 'grupy z gęstości, samotne punkty = szum (−1) — pokrętła eps i min_samples'],
        ['metoda-ml-hdbscan', 'HDBSCAN', 'DBSCAN bez wybierania eps — grupy o różnej gęstości'],
        ['metoda-ml-agglomerative', 'AgglomerativeClustering', 'grupowanie hierarchiczne — sklejanie najbliższych, linkage'],
        ['metoda-ml-dendrogram', 'dendrogram · linkage (scipy)', 'drzewo sklejeń i wybór liczby grup'],
        ['sp-min-samples', 'min_samples', 'ile punktów robi z punktu rdzeń (Słownik parametrów)'],
        ['sp-min-cluster-size', 'min_cluster_size', 'najmniejsza grupa w HDBSCAN (Słownik parametrów)'],
        ['sp-linkage', 'linkage', 'jak mierzyć odległość dwóch grup (Słownik parametrów)'],
        ['sp-distance-threshold', 'distance_threshold', 'przestań sklejać powyżej tej odległości (Słownik parametrów)'],
        ['sa-core-sample-indices', 'core_sample_indices_', 'numery rdzeni po fit (Słownik parametrów i atrybutów)']],
      porownaj: { etyk: '8 · PORÓWNAJ Z (TE SAME 205 PUNKTÓW)', kol: ['model', 'zgodność z prawdą (ARI)', 'co z tego wynika'], wyroznij: 0, wiersze: [
        ['DBSCAN (eps=0,2)', '1,000', 'oba księżyce + 5 punktów szumu'],
        ['HDBSCAN (domyślnie)', '1,000', 'to samo bez wybierania eps'],
        ['Agglomerative, linkage single', '0,017', 'grupy 204 i 1 — samotny punkt „kradnie” grupę'],
        ['Agglomerative, linkage ward', '0,239', 'tnie księżyce w poprzek (153 i 52)'],
        ['k-means (k = 2)', '0,244', 'szuka okrągłych grup — zły kształt, choć silhouette 0,487']],
        linki: '{{w:karta/kmeans|karta: k-means}} {{w:karta/anomalie|karta: Wykrywanie anomalii}} {{metoda-ml-dbscan|Leksykon: DBSCAN}} {{metoda-ml-agglomerative|Leksykon: AgglomerativeClustering}} {{pojecie-klasteryzacja|klasteryzacja}} {{w:metryki|📏 Metryki: grupy}}' },
      warsztat: false,
    },
    {
      id: 'anomalie', nazwa: 'Wykrywanie anomalii', rodzaj: 'nietypowe punkty', gotowa: true, haslo: 'metoda-sklearn-narzedzia-leksykon-6',
      znaczki: ['IsolationForest · LocalOutlierFactor · OneClassSVM · EllipticEnvelope', 'nietypowe punkty'],
      lead: 'Modele, które bez żadnych etykiet szukają punktów „innych niż reszta”: dziwnych transakcji, awarii czujnika, błędów w danych. Każdy punkt dostaje 1 (norma) albo −1 (anomalia).',
      doCzego: '<b>Znajduje wyjątki</b>, gdy nie masz etykiet „oszustwo / nie”. Cztery pomysły: <b>IsolationForest</b> — dziwny punkt da się odciąć kilkoma losowymi cięciami; <b>LocalOutlierFactor</b> — wokół punktu jest dużo luźniej niż u sąsiadów; <b>OneClassSVM</b> — granica wokół normy; <b>EllipticEnvelope</b> — elipsa wokół jednego „dzwonu”. Wynik to lista alarmów do sprawdzenia przez człowieka. {{pojecie-outlier|wartość odstająca}} {{pojecie-pipeline-anomalii|pipeline anomalii}}',
      jakMysli: { svg: '<svg viewBox="0 0 330 140" class="mlp-svg-mini"><line x1="30" y1="120" x2="318" y2="120" stroke="#9a907c"/><line x1="30" y1="10" x2="30" y2="120" stroke="#9a907c"/><circle cx="94" cy="98" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="87" cy="85" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="103" cy="91" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="54" cy="111" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="81" cy="90" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="61" cy="93" r="2.6" fill="#c62f22"/><circle cx="56" cy="111" r="2.6" fill="#c62f22"/><circle cx="97" cy="119" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="88" cy="68" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="95" cy="72" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="88" cy="107" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="90" cy="66" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="66" cy="82" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="109" cy="90" r="2.6" fill="#c62f22"/><circle cx="53" cy="107" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="99" cy="92" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="81" cy="94" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="88" cy="108" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="98" cy="89" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="50" cy="74" r="2.6" fill="#c62f22"/><circle cx="68" cy="101" r="2.6" fill="#c62f22"/><circle cx="104" cy="98" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="81" cy="104" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="117" cy="92" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="92" cy="111" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="73" cy="101" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="93" cy="109" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="87" cy="96" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="58" cy="97" r="2.6" fill="#c62f22"/><circle cx="62" cy="91" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="107" cy="90" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="123" cy="107" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="73" cy="100" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="63" cy="102" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="109" cy="73" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="105" cy="102" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="83" cy="79" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="80" cy="60" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="87" cy="93" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="76" cy="92" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="96" cy="90" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="81" cy="109" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="111" cy="84" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="93" cy="111" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="76" cy="93" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="113" cy="94" r="2.6" fill="#c62f22"/><circle cx="92" cy="106" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="56" cy="99" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="83" cy="83" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="59" cy="91" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="86" cy="99" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="97" cy="97" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="94" cy="97" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="93" cy="81" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="91" cy="93" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="98" cy="87" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="107" cy="85" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="58" cy="105" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="136" cy="85" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="67" cy="92" r="2.6" fill="#c62f22"/><circle cx="103" cy="59" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="102" cy="100" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="88" cy="101" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="60" cy="92" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="92" cy="85" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="105" cy="86" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="94" cy="97" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="91" cy="88" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="95" cy="92" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="81" cy="85" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="123" cy="70" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="93" cy="107" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="120" cy="104" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="84" cy="100" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="118" cy="98" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="112" cy="95" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="105" cy="101" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="85" cy="78" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="100" cy="94" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="88" cy="51" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="65" cy="56" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="110" cy="69" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="105" cy="89" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="110" cy="85" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="69" cy="88" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="93" cy="65" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="127" cy="104" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="91" cy="53" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="77" cy="101" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="107" cy="95" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="81" cy="95" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="119" cy="83" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="104" cy="104" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="106" cy="90" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="90" cy="95" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="98" cy="69" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="116" cy="78" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="61" cy="109" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="64" cy="104" r="2.6" fill="#c62f22"/><circle cx="89" cy="89" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="75" cy="98" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="112" cy="106" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="82" cy="92" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="70" cy="92" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="92" cy="79" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="74" cy="83" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="87" cy="68" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="80" cy="100" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="118" cy="69" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="78" cy="78" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="95" cy="59" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="111" cy="81" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="82" cy="55" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="109" cy="66" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="77" cy="52" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="182" cy="62" r="2.6" fill="#c62f22"/><circle cx="182" cy="62" r="5" fill="none" stroke="#2e2f37" stroke-width="1"/><circle cx="197" cy="73" r="2.6" fill="#c62f22"/><circle cx="197" cy="73" r="5" fill="none" stroke="#2e2f37" stroke-width="1"/><circle cx="121" cy="97" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="121" cy="97" r="5" fill="none" stroke="#2e2f37" stroke-width="1"/><circle cx="119" cy="75" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="119" cy="75" r="5" fill="none" stroke="#2e2f37" stroke-width="1"/><circle cx="116" cy="79" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="116" cy="79" r="5" fill="none" stroke="#2e2f37" stroke-width="1"/><circle cx="207" cy="81" r="2.6" fill="#c62f22"/><circle cx="207" cy="81" r="5" fill="none" stroke="#2e2f37" stroke-width="1"/><circle cx="150" cy="87" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="150" cy="87" r="5" fill="none" stroke="#2e2f37" stroke-width="1"/><circle cx="171" cy="83" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="171" cy="83" r="5" fill="none" stroke="#2e2f37" stroke-width="1"/><circle cx="169" cy="72" r="2.6" fill="#c62f22"/><circle cx="169" cy="72" r="5" fill="none" stroke="#2e2f37" stroke-width="1"/><circle cx="152" cy="69" r="2.6" fill="#c62f22"/><circle cx="152" cy="69" r="5" fill="none" stroke="#2e2f37" stroke-width="1"/><circle cx="111" cy="84" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="111" cy="84" r="5" fill="none" stroke="#2e2f37" stroke-width="1"/><circle cx="189" cy="86" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="189" cy="86" r="5" fill="none" stroke="#2e2f37" stroke-width="1"/><circle cx="139" cy="23" r="2.6" fill="#c62f22"/><circle cx="139" cy="23" r="5" fill="none" stroke="#2e2f37" stroke-width="1"/><circle cx="105" cy="83" r="2.6" fill="#c62f22"/><circle cx="105" cy="83" r="5" fill="none" stroke="#2e2f37" stroke-width="1"/><circle cx="208" cy="77" r="2.6" fill="#c62f22"/><circle cx="208" cy="77" r="5" fill="none" stroke="#2e2f37" stroke-width="1"/><circle cx="106" cy="69" r="2.6" fill="#c62f22"/><circle cx="106" cy="69" r="5" fill="none" stroke="#2e2f37" stroke-width="1"/><circle cx="226" cy="85" r="2.6" fill="#c62f22"/><circle cx="226" cy="85" r="5" fill="none" stroke="#2e2f37" stroke-width="1"/><circle cx="138" cy="73" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="138" cy="73" r="5" fill="none" stroke="#2e2f37" stroke-width="1"/><circle cx="147" cy="73" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="147" cy="73" r="5" fill="none" stroke="#2e2f37" stroke-width="1"/><circle cx="111" cy="72" r="2.6" fill="#3d6a8a" opacity=".55"/><circle cx="111" cy="72" r="5" fill="none" stroke="#2e2f37" stroke-width="1"/><text x="318" y="133" font-size="9.5" fill="#5b5346" text-anchor="end">worst radius</text><text x="34" y="10" font-size="9.5" fill="#5b5346">worst texture</text><text x="318" y="22" font-size="9.5" fill="#c62f22" text-anchor="end">● alarm IsolationForest</text><text x="318" y="35" font-size="9.5" fill="#2e2f37" text-anchor="end">○ naprawdę złośliwy</text></svg>',
        leg: 'Prawdziwe dane: 357 łagodnych i 20 złośliwych guzów (breast_cancer) — złośliwe udają rzadkie anomalie. IsolationForest(contamination=0,05) na 30 cechach dał 19 alarmów (czerwone), z tego 10 to naprawdę złośliwe (kółka). Rysunek pokazuje tylko 2 z 30 cech i część łagodnych, więc niektóre alarmy leżą „w tłumie”. {{metoda-sklearn-narzedzia-leksykon-6|IsolationForest}} {{sp-contamination|contamination}}' },
      kiedy: { tak: 'nie masz etykiet albo anomalii jest bardzo mało (np. 1 na 1000); chcesz krótką listę „podejrzanych” do ręcznego sprawdzenia; dziwne jest dopiero połączenie zwykłych wartości (900 zł o 3 w nocy).',
        nie: 'masz dużo oznaczonych przykładów oszustw — wtedy zwykły klasyfikator nauczy się więcej; dziwna jest tylko jedna kolumna — wystarczy reguła IQR (wykres pudełkowy); dane to szereg czasowy z trendem — najpierw usuń trend i sezon.' },
      pokretla: { intro: '', tytul: '4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)', lista: [
        '{{sp-contamination|contamination}} — jaką część danych <b>uznać</b> za anomalie. Model oznaczy tyle, ile zamówisz, nawet w czystych danych. Więcej → więcej złapanych, ale i więcej fałszywych alarmów.',
        '{{sp-n-neighbors|n_neighbors}} (LocalOutlierFactor) — z iloma sąsiadami porównać gęstość. Mało → czuły na drobne skupiska; dużo → widzi tylko duże odstępstwa. {{sp-novelty|novelty=True}} — gdy chcesz oceniać nowe dane.',
        '{{sp-nu|nu}} (OneClassSVM) — górna granica części treningu, która może zostać za granicą normy. Zawsze ze skalowaniem i małe (0,01–0,1).'] },
      suwak: { typ: 'siatka', etyk: 'POKRĘĆ: model × contamination → ILE ZŁOŚLIWYCH ZŁAPIE I ILE ALARMÓW JEST TRAFNYCH (PRAWDZIWE WYNIKI, BREAST_CANCER)', leg: '377 guzów: wszystkie 357 łagodnych i 20 losowych złośliwych (random_state=0) — złośliwe grają rolę rzadkich anomalii (5,3%). 30 cech po StandardScaler. Modele nie widzą diagnozy; używamy jej tylko do oceny. LocalOutlierFactor(n_neighbors=20); OneClassSVM(gamma="scale") dostaje tę samą liczbę jako nu; IsolationForest i EllipticEnvelope z random_state=0.', "par": [{"n": "model", "w": ["IsolationForest", "LocalOutlierFactor", "OneClassSVM", "EllipticEnvelope"], "start": 0, "przyciski": true}, {"n": "contamination", "w": ["0,02", "0,05", "0,1", "0,2"], "start": 1, "pod": "(OneClassSVM: nu)"}], "miary": [{"n": "złapane złośliwe (recall)", "kolor": "#3f7a52", "skala": [0, 1], "d": 3}, {"n": "trafne alarmy (precision)", "kolor": "#3d6a8a", "skala": [0, 1], "d": 3}], "info": ["alarmów (z 377)", "złapane złośliwe"], "mapa": 0, "wektor": {"n": "ALARMY I PRZEOCZENIA", "max": 80, "d": 0, "et": ["trafne alarmy", "fałszywe alarmy", "przeoczone złośliwe"]}, "w": {"0.0": {"m": [0.3, 0.75], "i": ["8", "6 z 20"], "v": [6, 2, 14], "c": "IsolationForest, contamination=0,02: <b>8 alarmów</b>, z tego 6 to naprawdę złośliwe guzy (precision 0,750). Złapał 6 z 20 (recall 0,300), przeoczył 14. Mało alarmów: większość trafna, ale większość złośliwych przechodzi niezauważona."}, "0.1": {"m": [0.5, 0.526], "i": ["19", "10 z 20"], "v": [10, 9, 10], "c": "IsolationForest, contamination=0,05: <b>19 alarmów</b>, z tego 10 to naprawdę złośliwe guzy (precision 0,526). Złapał 10 z 20 (recall 0,500), przeoczył 10."}, "0.2": {"m": [0.7, 0.368], "i": ["38", "14 z 20"], "v": [14, 24, 6], "c": "IsolationForest, contamination=0,1: <b>38 alarmów</b>, z tego 14 to naprawdę złośliwe guzy (precision 0,368). Złapał 14 z 20 (recall 0,700), przeoczył 6."}, "0.3": {"m": [0.9, 0.237], "i": ["76", "18 z 20"], "v": [18, 58, 2], "c": "IsolationForest, contamination=0,2: <b>76 alarmów</b>, z tego 18 to naprawdę złośliwe guzy (precision 0,237). Złapał 18 z 20 (recall 0,900), przeoczył 2. Więcej alarmów = więcej złapanych, ale najwyżej co czwarty alarm jest trafny. Każdy alarm ktoś musi sprawdzić."}, "1.0": {"m": [0.25, 0.625], "i": ["8", "5 z 20"], "v": [5, 3, 15], "c": "LocalOutlierFactor, contamination=0,02: <b>8 alarmów</b>, z tego 5 to naprawdę złośliwe guzy (precision 0,625). Złapał 5 z 20 (recall 0,250), przeoczył 15. Mało alarmów: większość trafna, ale większość złośliwych przechodzi niezauważona."}, "1.1": {"m": [0.5, 0.526], "i": ["19", "10 z 20"], "v": [10, 9, 10], "c": "LocalOutlierFactor, contamination=0,05: <b>19 alarmów</b>, z tego 10 to naprawdę złośliwe guzy (precision 0,526). Złapał 10 z 20 (recall 0,500), przeoczył 10."}, "1.2": {"m": [0.65, 0.342], "i": ["38", "13 z 20"], "v": [13, 25, 7], "c": "LocalOutlierFactor, contamination=0,1: <b>38 alarmów</b>, z tego 13 to naprawdę złośliwe guzy (precision 0,342). Złapał 13 z 20 (recall 0,650), przeoczył 7."}, "1.3": {"m": [0.9, 0.237], "i": ["76", "18 z 20"], "v": [18, 58, 2], "c": "LocalOutlierFactor, contamination=0,2: <b>76 alarmów</b>, z tego 18 to naprawdę złośliwe guzy (precision 0,237). Złapał 18 z 20 (recall 0,900), przeoczył 2. Więcej alarmów = więcej złapanych, ale najwyżej co czwarty alarm jest trafny. Każdy alarm ktoś musi sprawdzić."}, "2.0": {"m": [0.4, 0.308], "i": ["26", "8 z 20"], "v": [8, 18, 12], "c": "OneClassSVM, nu=0,02: <b>26 alarmów</b>, z tego 8 to naprawdę złośliwe guzy (precision 0,308). Złapał 8 z 20 (recall 0,400), przeoczył 12. Uwaga: nu to tylko górna granica — zamówiłeś ok. 8 alarmów, dostałeś 26."}, "2.1": {"m": [0.3, 0.214], "i": ["28", "6 z 20"], "v": [6, 22, 14], "c": "OneClassSVM, nu=0,05: <b>28 alarmów</b>, z tego 6 to naprawdę złośliwe guzy (precision 0,214). Złapał 6 z 20 (recall 0,300), przeoczył 14. Uwaga: nu to tylko górna granica — zamówiłeś ok. 19 alarmów, dostałeś 28."}, "2.2": {"m": [0.65, 0.342], "i": ["38", "13 z 20"], "v": [13, 25, 7], "c": "OneClassSVM, nu=0,1: <b>38 alarmów</b>, z tego 13 to naprawdę złośliwe guzy (precision 0,342). Złapał 13 z 20 (recall 0,650), przeoczył 7."}, "2.3": {"m": [0.85, 0.221], "i": ["77", "17 z 20"], "v": [17, 60, 3], "c": "OneClassSVM, nu=0,2: <b>77 alarmów</b>, z tego 17 to naprawdę złośliwe guzy (precision 0,221). Złapał 17 z 20 (recall 0,850), przeoczył 3. Więcej alarmów = więcej złapanych, ale najwyżej co czwarty alarm jest trafny. Każdy alarm ktoś musi sprawdzić."}, "3.0": {"m": [0.2, 0.5], "i": ["8", "4 z 20"], "v": [4, 4, 16], "c": "EllipticEnvelope, contamination=0,02: <b>8 alarmów</b>, z tego 4 to naprawdę złośliwe guzy (precision 0,500). Złapał 4 z 20 (recall 0,200), przeoczył 16. Mało alarmów: większość trafna, ale większość złośliwych przechodzi niezauważona."}, "3.1": {"m": [0.4, 0.421], "i": ["19", "8 z 20"], "v": [8, 11, 12], "c": "EllipticEnvelope, contamination=0,05: <b>19 alarmów</b>, z tego 8 to naprawdę złośliwe guzy (precision 0,421). Złapał 8 z 20 (recall 0,400), przeoczył 12."}, "3.2": {"m": [0.7, 0.368], "i": ["38", "14 z 20"], "v": [14, 24, 6], "c": "EllipticEnvelope, contamination=0,1: <b>38 alarmów</b>, z tego 14 to naprawdę złośliwe guzy (precision 0,368). Złapał 14 z 20 (recall 0,700), przeoczył 6."}, "3.3": {"m": [0.95, 0.25], "i": ["76", "19 z 20"], "v": [19, 57, 1], "c": "EllipticEnvelope, contamination=0,2: <b>76 alarmów</b>, z tego 19 to naprawdę złośliwe guzy (precision 0,250). Złapał 19 z 20 (recall 0,950), przeoczył 1. Więcej alarmów = więcej złapanych, ale najwyżej co czwarty alarm jest trafny. Każdy alarm ktoś musi sprawdzić."}} },
      czytanie: '<code>fit_predict(X)</code> → <b>1</b> = norma, <b>−1</b> = anomalia. <code>decision_function</code> i <code>score_samples</code> dają wynik ciągły: im niżej, tym dziwniej. Posortuj po nim, a dostaniesz kolejkę „najpierw sprawdź te”.<br>LocalOutlierFactor: {{sa-negative-outlier-factor|negative_outlier_factor_}} — około −1 = zwykły punkt, dużo niżej = dziwny. Próg między normą a alarmem to {{sa-offset|offset_}}.<br>Jeśli masz choć trochę etykiet, oceniaj alarmy jak klasyfikator. Tu IsolationForest przy contamination=0,05: 19 alarmów, 10 trafnych (precision 0,526, recall 0,500). {{metoda-ml-confusion-matrix-metryki-4|recall}}',
      pulapki: [
        '<b>Model znajdzie anomalie nawet tam, gdzie ich nie ma.</b> Na samych 357 łagodnych guzach IsolationForest(contamination=0,05) oznacza <b>18</b> jako anomalie, a z <code>contamination="auto"</code> — <b>33</b>. contamination to zamówienie, nie odkrycie. {{sp-contamination|contamination}}',
        '<b>LocalOutlierFactor bez novelty nie oceni nowych danych.</b> <code>LocalOutlierFactor().fit(X).predict(nowe)</code> → <code>AttributeError</code> (brak predict). Z <code>novelty=True</code> działa: uczysz na normie, sprawdzasz nowe. {{sp-novelty|novelty}} {{metoda-ml-lof|LocalOutlierFactor}}',
        '<b>nu to nie dokładny ułamek.</b> OneClassSVM(nu=0,02) na 377 guzach daje <b>26</b> alarmów zamiast ok. 8, a nu=0,05 — 28 zamiast ok. 19. Liczbę alarmów zawsze policz: <code>(model.predict(X) == -1).sum()</code>. {{sp-nu|nu}}',
      ],
      kod: 'import numpy as np\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.ensemble import IsolationForest\n\nX, y = load_breast_cancer(return_X_y=True)\nrng = np.random.default_rng(0)\nzlosliwe = rng.choice(np.where(y == 0)[0], 20, replace=False)\nwiersze = np.r_[np.where(y == 1)[0], zlosliwe]  # 357 łagodnych + 20 złośliwych\nX, anomalia = StandardScaler().fit_transform(X[wiersze]), y[wiersze] == 0\nalarm = IsolationForest(contamination=0.05, random_state=0).fit_predict(X) == -1\nprint(alarm.sum(), (alarm & anomalia).sum())',
      wynik: '19 10',
      klasy: ['IsolationForest', 'LocalOutlierFactor', 'OneClassSVM', 'EllipticEnvelope'],
      sciezka: { pojecie: 'pojecie-outlier', haslo: 'metoda-sklearn-narzedzia-leksykon-6', zywy: 'metoda-viz-plt-boxplot', zadanie: 'ml-bez-nadzoru/pz-ml-bez-nadzoru-06',
        zadanieT: 'Podejrzane transakcje kartą' },
      potem: [
        '<b>Ile alarmów ktoś zdąży sprawdzić?</b> Ustal {{sp-contamination|contamination}} od tej liczby, nie „na oko”. Przy 0,2 IsolationForest łapie 18 z 20, ale trzy alarmy na cztery są fałszywe.',
        '<b>Alarmy to błędy danych czy prawdziwe wyjątki?</b> Obejrzyj 10 najdziwniejszych wierszy (najniższe <code>score_samples</code>). {{metoda-ml-odst-co-zrobic|co zrobić z odstającymi}}',
        '<b>Czy wystarczy prostsza reguła?</b> Gdy dziwna jest jedna kolumna, porównaj z regułą IQR. {{lab:zywe/metoda-viz-plt-boxplot|Żywe wzory → wykres pudełkowy}}',
        '<b>Masz już trochę etykiet?</b> Policz precision i recall alarmów. Gdy etykiet jest sporo, przejdź na zwykły klasyfikator ({{w:karta/las|las losowy}}, {{w:karta/gb|boosting}}).'],
      hasla: [
        ['metoda-sklearn-narzedzia-leksykon-6', 'IsolationForest', 'anomalie bez etykiet: odcinanie losowymi cięciami, contamination'],
        ['metoda-ml-lof', 'LocalOutlierFactor', 'anomalie po gęstości sąsiedztwa, novelty'],
        ['metoda-ml-oneclass-svm', 'OneClassSVM', 'granica normy uczona na samych dobrych danych'],
        ['metoda-ml-elliptic-envelope', 'EllipticEnvelope', 'elipsa wokół jednego „dzwonu” normalnych danych'],
        ['sp-contamination', 'contamination', 'jaką część danych uznać za anomalie (Słownik parametrów)'],
        ['sp-novelty', 'novelty', 'LocalOutlierFactor do oceny nowych danych (Słownik parametrów)'],
        ['sp-nu', 'nu', 'górna granica części treningu za granicą normy (Słownik parametrów)'],
        ['sa-negative-outlier-factor', 'negative_outlier_factor_', 'wynik „odstawania” w LocalOutlierFactor (Słownik parametrów i atrybutów)'],
        ['sa-offset', 'offset_', 'próg między normą a alarmem (Słownik parametrów i atrybutów)']],
      porownaj: { etyk: '8 · PORÓWNAJ Z (377 GUZÓW, contamination / nu = 0,05)', kol: ['model', 'alarmy', 'złapane złośliwe (z 20)', 'co z tego wynika'], wyroznij: 0, wiersze: [
        ['IsolationForest', '19', '10', 'szybki, nie trzeba skalować — dobry start'],
        ['LocalOutlierFactor', '19', '10', 'tyle samo; widzi też anomalie lokalne'],
        ['EllipticEnvelope', '19', '8', 'zakłada jeden „dzwon” — tu trochę słabiej'],
        ['OneClassSVM (nu=0,05)', '28', '6', 'więcej alarmów, mniej trafnych — wymaga strojenia nu i gamma']],
        linki: '{{w:karta/grupy-gestosc|karta: DBSCAN (szum = −1)}} {{w:karta/svm|karta: SVM}} {{lex-ml-k-anomalie|Leksykon: wykrywanie anomalii}} {{pojecie-pipeline-anomalii|pipeline anomalii}} {{pojecie-anomalie-w-szeregach|anomalie w szeregach czasowych}} {{metoda-ml-odst-gdzie|gdzie szukać odstających}}' },
      warsztat: false,
    },
    {
      id: 'tsne-umap', nazwa: 't-SNE i UMAP', rodzaj: 'mapa 2D', gotowa: true, haslo: 'metoda-ml-tsne',
      znaczki: ['TSNE · umap.UMAP', 'mapa 2D do oglądania'],
      lead: 'Robią z danych o wielu kolumnach mapę na płaszczyźnie, na której sąsiedzi zostają obok siebie. Służą do oglądania: czy w danych są grupy i czy klasy się rozdzielają.',
      doCzego: '<b>Rysuje</b> dane z dziesiątek kolumn jako punkty 2D. Pokazuje grupy dużo wyraźniej niż {{w:karta/pca|PCA}}, ale osie nic nie znaczą. <b>t-SNE</b> (sklearn) dba o najbliższych sąsiadów. <b>UMAP</b> (biblioteka umap-learn) jest szybszy, lepiej trzyma ogólny układ i umie dołożyć nowe punkty. Grupy z mapy potwierdzasz potem na pełnych danych. {{pojecie-redukcja-wymiarow|redukcja wymiarów}} {{pojecie-tsne-od-zera|t-SNE od środka}}',
      jakMysli: { svg: '<svg viewBox="0 0 330 140" class="mlp-svg-mini"><circle cx="83" cy="28" r="1.8" fill="#d8ccb0"/><circle cx="87" cy="108" r="1.8" fill="#d8ccb0"/><circle cx="71" cy="27" r="1.8" fill="#d8ccb0"/><circle cx="32" cy="34" r="1.8" fill="#d8ccb0"/><circle cx="98" cy="119" r="1.8" fill="#d8ccb0"/><circle cx="48" cy="85" r="1.8" fill="#d8ccb0"/><circle cx="45" cy="51" r="1.8" fill="#d8ccb0"/><circle cx="52" cy="82" r="1.8" fill="#d8ccb0"/><circle cx="82" cy="25" r="1.8" fill="#d8ccb0"/><circle cx="25" cy="40" r="1.8" fill="#d8ccb0"/><circle cx="78" cy="84" r="1.8" fill="#d8ccb0"/><circle cx="108" cy="122" r="1.8" fill="#d8ccb0"/><circle cx="98" cy="121" r="1.8" fill="#d8ccb0"/><circle cx="72" cy="57" r="1.8" fill="#d8ccb0"/><circle cx="36" cy="51" r="1.8" fill="#d8ccb0"/><circle cx="87" cy="116" r="1.8" fill="#d8ccb0"/><circle cx="33" cy="90" r="1.8" fill="#d8ccb0"/><circle cx="89" cy="117" r="1.8" fill="#d8ccb0"/><circle cx="108" cy="42" r="1.8" fill="#d8ccb0"/><circle cx="70" cy="23" r="1.8" fill="#d8ccb0"/><circle cx="66" cy="65" r="1.8" fill="#d8ccb0"/><circle cx="33" cy="58" r="1.8" fill="#d8ccb0"/><circle cx="35" cy="86" r="1.8" fill="#d8ccb0"/><circle cx="177" cy="61" r="1.8" fill="#d8ccb0"/><circle cx="41" cy="52" r="1.8" fill="#d8ccb0"/><circle cx="21" cy="48" r="1.8" fill="#d8ccb0"/><circle cx="57" cy="51" r="1.8" fill="#d8ccb0"/><circle cx="46" cy="57" r="1.8" fill="#d8ccb0"/><circle cx="87" cy="68" r="1.8" fill="#d8ccb0"/><circle cx="77" cy="70" r="1.8" fill="#d8ccb0"/><circle cx="51" cy="31" r="1.8" fill="#d8ccb0"/><circle cx="47" cy="86" r="1.8" fill="#d8ccb0"/><circle cx="52" cy="26" r="1.8" fill="#d8ccb0"/><circle cx="93" cy="112" r="1.8" fill="#d8ccb0"/><circle cx="99" cy="116" r="1.8" fill="#d8ccb0"/><circle cx="22" cy="38" r="1.8" fill="#d8ccb0"/><circle cx="34" cy="42" r="1.8" fill="#d8ccb0"/><circle cx="15" cy="43" r="1.8" fill="#d8ccb0"/><circle cx="70" cy="24" r="1.8" fill="#d8ccb0"/><circle cx="52" cy="26" r="1.8" fill="#d8ccb0"/><circle cx="40" cy="61" r="1.8" fill="#d8ccb0"/><circle cx="34" cy="29" r="1.8" fill="#d8ccb0"/><circle cx="81" cy="122" r="1.8" fill="#d8ccb0"/><circle cx="32" cy="61" r="1.8" fill="#d8ccb0"/><circle cx="49" cy="55" r="1.8" fill="#d8ccb0"/><circle cx="88" cy="125" r="1.8" fill="#d8ccb0"/><circle cx="82" cy="84" r="1.8" fill="#d8ccb0"/><circle cx="34" cy="89" r="1.8" fill="#d8ccb0"/><circle cx="13" cy="39" r="1.8" fill="#d8ccb0"/><circle cx="21" cy="34" r="1.8" fill="#d8ccb0"/><circle cx="70" cy="71" r="1.8" fill="#d8ccb0"/><circle cx="68" cy="62" r="1.8" fill="#d8ccb0"/><circle cx="68" cy="23" r="1.8" fill="#d8ccb0"/><circle cx="33" cy="34" r="1.8" fill="#d8ccb0"/><circle cx="49" cy="49" r="1.8" fill="#d8ccb0"/><circle cx="51" cy="52" r="1.8" fill="#d8ccb0"/><circle cx="36" cy="60" r="1.8" fill="#d8ccb0"/><circle cx="96" cy="121" r="1.8" fill="#d8ccb0"/><circle cx="25" cy="34" r="1.8" fill="#d8ccb0"/><circle cx="38" cy="51" r="1.8" fill="#d8ccb0"/><circle cx="166" cy="102" r="2.4" fill="#3d6a8a"/><circle cx="145" cy="102" r="2.4" fill="#3d6a8a"/><circle cx="154" cy="108" r="2.4" fill="#3d6a8a"/><circle cx="164" cy="106" r="2.4" fill="#3d6a8a"/><circle cx="151" cy="100" r="2.4" fill="#3d6a8a"/><circle cx="148" cy="98" r="2.4" fill="#3d6a8a"/><circle cx="136" cy="100" r="2.4" fill="#3d6a8a"/><circle cx="152" cy="103" r="2.4" fill="#3d6a8a"/><circle cx="150" cy="107" r="2.4" fill="#3d6a8a"/><circle cx="149" cy="101" r="2.4" fill="#3d6a8a"/><circle cx="154" cy="105" r="2.4" fill="#3d6a8a"/><circle cx="142" cy="106" r="2.4" fill="#3d6a8a"/><circle cx="147" cy="104" r="2.4" fill="#3d6a8a"/><circle cx="138" cy="103" r="2.4" fill="#3d6a8a"/><circle cx="145" cy="103" r="2.4" fill="#3d6a8a"/><circle cx="157" cy="101" r="2.4" fill="#3d6a8a"/><circle cx="149" cy="105" r="2.4" fill="#3d6a8a"/><circle cx="153" cy="106" r="2.4" fill="#3d6a8a"/><circle cx="146" cy="104" r="2.4" fill="#3d6a8a"/><circle cx="158" cy="107" r="2.4" fill="#3d6a8a"/><circle cx="149" cy="109" r="2.4" fill="#3d6a8a"/><circle cx="141" cy="111" r="2.4" fill="#3d6a8a"/><circle cx="138" cy="106" r="2.4" fill="#3d6a8a"/><circle cx="159" cy="105" r="2.4" fill="#3d6a8a"/><circle cx="151" cy="108" r="2.4" fill="#3d6a8a"/><circle cx="164" cy="98" r="2.4" fill="#3d6a8a"/><circle cx="159" cy="104" r="2.4" fill="#3d6a8a"/><circle cx="143" cy="101" r="2.4" fill="#3d6a8a"/><circle cx="144" cy="108" r="2.4" fill="#3d6a8a"/><circle cx="153" cy="114" r="2.4" fill="#3d6a8a"/><text x="150" y="109" font-size="15" font-weight="bold" fill="#3d6a8a" text-anchor="middle" stroke="#fff" stroke-width="3" paint-order="stroke">0</text><circle cx="99" cy="80" r="2.4" fill="#c62f22"/><circle cx="103" cy="71" r="2.4" fill="#c62f22"/><circle cx="106" cy="78" r="2.4" fill="#c62f22"/><circle cx="96" cy="75" r="2.4" fill="#c62f22"/><circle cx="54" cy="110" r="2.4" fill="#c62f22"/><circle cx="109" cy="77" r="2.4" fill="#c62f22"/><circle cx="131" cy="63" r="2.4" fill="#c62f22"/><circle cx="108" cy="73" r="2.4" fill="#c62f22"/><circle cx="50" cy="107" r="2.4" fill="#c62f22"/><circle cx="102" cy="73" r="2.4" fill="#c62f22"/><circle cx="114" cy="77" r="2.4" fill="#c62f22"/><circle cx="51" cy="107" r="2.4" fill="#c62f22"/><circle cx="121" cy="64" r="2.4" fill="#c62f22"/><circle cx="122" cy="60" r="2.4" fill="#c62f22"/><circle cx="97" cy="74" r="2.4" fill="#c62f22"/><circle cx="102" cy="80" r="2.4" fill="#c62f22"/><circle cx="104" cy="80" r="2.4" fill="#c62f22"/><circle cx="51" cy="108" r="2.4" fill="#c62f22"/><circle cx="96" cy="77" r="2.4" fill="#c62f22"/><circle cx="123" cy="55" r="2.4" fill="#c62f22"/><circle cx="100" cy="73" r="2.4" fill="#c62f22"/><circle cx="54" cy="106" r="2.4" fill="#c62f22"/><circle cx="110" cy="64" r="2.4" fill="#c62f22"/><circle cx="96" cy="75" r="2.4" fill="#c62f22"/><circle cx="129" cy="61" r="2.4" fill="#c62f22"/><circle cx="113" cy="74" r="2.4" fill="#c62f22"/><circle cx="51" cy="107" r="2.4" fill="#c62f22"/><circle cx="56" cy="110" r="2.4" fill="#c62f22"/><circle cx="110" cy="75" r="2.4" fill="#c62f22"/><circle cx="111" cy="79" r="2.4" fill="#c62f22"/><text x="109" y="80" font-size="15" font-weight="bold" fill="#c62f22" text-anchor="middle" stroke="#fff" stroke-width="3" paint-order="stroke">1</text><circle cx="167" cy="59" r="2.4" fill="#3f7a52"/><circle cx="152" cy="50" r="2.4" fill="#3f7a52"/><circle cx="166" cy="66" r="2.4" fill="#3f7a52"/><circle cx="159" cy="59" r="2.4" fill="#3f7a52"/><circle cx="166" cy="58" r="2.4" fill="#3f7a52"/><circle cx="163" cy="51" r="2.4" fill="#3f7a52"/><circle cx="155" cy="69" r="2.4" fill="#3f7a52"/><circle cx="147" cy="33" r="2.4" fill="#3f7a52"/><circle cx="174" cy="53" r="2.4" fill="#3f7a52"/><circle cx="154" cy="50" r="2.4" fill="#3f7a52"/><circle cx="153" cy="61" r="2.4" fill="#3f7a52"/><circle cx="165" cy="60" r="2.4" fill="#3f7a52"/><circle cx="167" cy="50" r="2.4" fill="#3f7a52"/><circle cx="149" cy="50" r="2.4" fill="#3f7a52"/><circle cx="148" cy="67" r="2.4" fill="#3f7a52"/><circle cx="171" cy="56" r="2.4" fill="#3f7a52"/><circle cx="168" cy="57" r="2.4" fill="#3f7a52"/><circle cx="162" cy="51" r="2.4" fill="#3f7a52"/><circle cx="171" cy="67" r="2.4" fill="#3f7a52"/><circle cx="160" cy="53" r="2.4" fill="#3f7a52"/><circle cx="161" cy="57" r="2.4" fill="#3f7a52"/><circle cx="155" cy="50" r="2.4" fill="#3f7a52"/><circle cx="172" cy="66" r="2.4" fill="#3f7a52"/><circle cx="159" cy="60" r="2.4" fill="#3f7a52"/><circle cx="155" cy="49" r="2.4" fill="#3f7a52"/><circle cx="165" cy="62" r="2.4" fill="#3f7a52"/><circle cx="153" cy="65" r="2.4" fill="#3f7a52"/><circle cx="153" cy="62" r="2.4" fill="#3f7a52"/><circle cx="169" cy="50" r="2.4" fill="#3f7a52"/><circle cx="162" cy="52" r="2.4" fill="#3f7a52"/><text x="161" y="63" font-size="15" font-weight="bold" fill="#3f7a52" text-anchor="middle" stroke="#fff" stroke-width="3" paint-order="stroke">4</text><circle cx="133" cy="33" r="2.4" fill="#8a6d2f"/><circle cx="115" cy="29" r="2.4" fill="#8a6d2f"/><circle cx="134" cy="40" r="2.4" fill="#8a6d2f"/><circle cx="122" cy="28" r="2.4" fill="#8a6d2f"/><circle cx="127" cy="32" r="2.4" fill="#8a6d2f"/><circle cx="132" cy="40" r="2.4" fill="#8a6d2f"/><circle cx="128" cy="13" r="2.4" fill="#8a6d2f"/><circle cx="126" cy="27" r="2.4" fill="#8a6d2f"/><circle cx="123" cy="20" r="2.4" fill="#8a6d2f"/><circle cx="127" cy="15" r="2.4" fill="#8a6d2f"/><circle cx="126" cy="20" r="2.4" fill="#8a6d2f"/><circle cx="137" cy="27" r="2.4" fill="#8a6d2f"/><circle cx="123" cy="10" r="2.4" fill="#8a6d2f"/><circle cx="120" cy="14" r="2.4" fill="#8a6d2f"/><circle cx="124" cy="15" r="2.4" fill="#8a6d2f"/><circle cx="127" cy="19" r="2.4" fill="#8a6d2f"/><circle cx="126" cy="31" r="2.4" fill="#8a6d2f"/><circle cx="118" cy="15" r="2.4" fill="#8a6d2f"/><circle cx="118" cy="19" r="2.4" fill="#8a6d2f"/><circle cx="126" cy="29" r="2.4" fill="#8a6d2f"/><circle cx="133" cy="32" r="2.4" fill="#8a6d2f"/><circle cx="125" cy="32" r="2.4" fill="#8a6d2f"/><circle cx="127" cy="27" r="2.4" fill="#8a6d2f"/><circle cx="125" cy="13" r="2.4" fill="#8a6d2f"/><circle cx="129" cy="14" r="2.4" fill="#8a6d2f"/><circle cx="124" cy="17" r="2.4" fill="#8a6d2f"/><circle cx="128" cy="20" r="2.4" fill="#8a6d2f"/><circle cx="126" cy="15" r="2.4" fill="#8a6d2f"/><circle cx="131" cy="27" r="2.4" fill="#8a6d2f"/><circle cx="120" cy="16" r="2.4" fill="#8a6d2f"/><text x="126" y="29" font-size="15" font-weight="bold" fill="#8a6d2f" text-anchor="middle" stroke="#fff" stroke-width="3" paint-order="stroke">7</text><text x="322" y="40" font-size="9.5" fill="#5b5346" text-anchor="end">1797 cyfr, każda = 64 piksele</text><text x="322" y="54" font-size="9.5" fill="#5b5346" text-anchor="end">→ 2 liczby (punkt na mapie)</text><text x="322" y="80" font-size="9.5" fill="#5b5346" text-anchor="end">kolor = prawdziwa cyfra</text><text x="322" y="94" font-size="9.5" fill="#5b5346" text-anchor="end">(szare: pozostałe cyfry)</text></svg>',
        leg: 'Prawdziwa mapa t-SNE (perplexity=30) dla 1797 cyfr pisanych ręcznie. Każda cyfra to 64 liczby (piksele); t-SNE zamienia je na 2 tak, żeby podobne obrazki leżały blisko. Model nie znał cyfr — kolory dodaliśmy po fakcie, żeby sprawdzić mapę. {{metoda-ml-tsne|TSNE}} {{sa-embedding|embedding_}}' },
      kiedy: { tak: 'chcesz zobaczyć, czy w danych z wielu kolumn są grupy; sprawdzasz, czy klasy da się rozdzielić, zanim zbudujesz model; szukasz dziwnych punktów i pomyłek w etykietach.',
        nie: 'potrzebujesz cech do modelu — współrzędne mapy nie są wiarygodnymi cechami (weź PCA); chcesz mierzyć odległości między grupami — na mapie nic nie znaczą; masz miliony wierszy — t-SNE jest wolny (najpierw PCA do ok. 50 kolumn albo UMAP).' },
      pokretla: { intro: '', tytul: '4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)', lista: [
        '{{sp-perplexity|perplexity}} (t-SNE) — z iloma sąsiadami mniej więcej „trzyma się” każdy punkt (domyślnie 30). Mało → wiele drobnych wysepek; dużo → mapa bardziej ogólna. Musi być mniejsze niż liczba wierszy.',
        '{{sp-n-neighbors|n_neighbors}} (UMAP) — ten sam pomysł: ilu najbliższych sąsiadów bierze pod uwagę (domyślnie 15). Przy 2 mapa rozpada się na kawałki; przy 50 widać ogólny układ, a mniej szczegółów.',
        '{{sp-min-dist|min_dist}} (UMAP) — jak ciasno mogą stać punkty na mapie: 0,0 → zbite skupiska, 0,9 → rozlane. Do tego {{sp-random-state|random_state}} — ten sam obraz przy każdym uruchomieniu.'] },
      suwak: { typ: 'siatka', etyk: 'POKRĘĆ: metoda × liczba sąsiadów → CZY MAPA ZACHOWAŁA SĄSIEDZTWO (PRAWDZIWE WYNIKI, DIGITS)', leg: '1797 cyfr (64 piksele) po StandardScaler. TSNE(perplexity, random_state=0) z sklearn 1.4.2 i umap.UMAP(n_neighbors, min_dist=0,1, random_state=42) z umap-learn 0.5.7, jak w haśle {{metoda-ml-umap|UMAP}}. „kNN na mapie” = jak często 5 najbliższych punktów mapy zgaduje cyfrę (walidacja krzyżowa, 5 części). „Zaufanie” (trustworthiness, 0–1) mówi, czy sąsiedzi na mapie byli sąsiadami w 64 kolumnach. Dla porównania: kNN na pełnych 64 kolumnach 0,944, na PCA w 2D — 0,514.', "par": [{"n": "metoda", "w": ["t-SNE", "UMAP"], "start": 0, "przyciski": true}, {"n": "liczba sąsiadów", "w": ["2", "5", "15", "30", "50"], "start": 3, "pod": "(t-SNE: perplexity, UMAP: n_neighbors)"}], "miary": [{"n": "kNN na mapie", "kolor": "#3f7a52", "skala": [0.5, 1], "d": 3}, {"n": "zaufanie", "kolor": "#3d6a8a", "skala": [0.8, 1], "d": 3}], "mapa": 0, "wektor": {"n": "TRAFNOŚĆ kNN DLA KAŻDEJ CYFRY", "max": 1, "d": 2, "et": ["cyfra 0", "cyfra 1", "cyfra 2", "cyfra 3", "cyfra 4", "cyfra 5", "cyfra 6", "cyfra 7", "cyfra 8", "cyfra 9"]}, "w": {"0.0": {"m": [0.932, 0.986], "v": [0.98, 0.96, 0.92, 0.88, 0.93, 0.95, 0.96, 0.93, 0.88, 0.92], "c": "t-SNE, perplexity=2: 5 najbliższych punktów na mapie zgaduje cyfrę w <b>93,2%</b> przypadków (PCA w 2D: 51,4%). Najsłabiej cyfra 3 (88%) — miesza się z podobnymi."}, "0.1": {"m": [0.953, 0.992], "v": [1.0, 0.99, 0.91, 0.91, 0.95, 0.98, 1.0, 0.94, 0.89, 0.94], "c": "t-SNE, perplexity=5: 5 najbliższych punktów na mapie zgaduje cyfrę w <b>95,3%</b> przypadków (PCA w 2D: 51,4%). Najsłabiej cyfra 8 (89%) — miesza się z podobnymi."}, "0.2": {"m": [0.958, 0.993], "v": [1.0, 1.0, 0.93, 0.92, 0.94, 0.98, 1.0, 0.97, 0.9, 0.93], "c": "t-SNE, perplexity=15: 5 najbliższych punktów na mapie zgaduje cyfrę w <b>95,8%</b> przypadków (PCA w 2D: 51,4%). Najsłabiej cyfra 8 (90%) — miesza się z podobnymi."}, "0.3": {"m": [0.954, 0.993], "v": [1.0, 1.0, 0.91, 0.92, 0.94, 0.98, 1.0, 0.97, 0.88, 0.93], "c": "t-SNE, perplexity=30: 5 najbliższych punktów na mapie zgaduje cyfrę w <b>95,4%</b> przypadków (PCA w 2D: 51,4%). Najsłabiej cyfra 8 (88%) — miesza się z podobnymi."}, "0.4": {"m": [0.948, 0.99], "v": [1.0, 0.99, 0.91, 0.89, 0.94, 0.97, 1.0, 0.97, 0.89, 0.92], "c": "t-SNE, perplexity=50: 5 najbliższych punktów na mapie zgaduje cyfrę w <b>94,8%</b> przypadków (PCA w 2D: 51,4%). Najsłabiej cyfra 3 (89%) — miesza się z podobnymi."}, "1.0": {"m": [0.547, 0.857], "v": [0.74, 0.54, 0.64, 0.47, 0.42, 0.52, 0.6, 0.63, 0.43, 0.49], "c": "UMAP, n_neighbors=2: za mało sąsiadów — mapa rozpada się na drobne kawałki. kNN trafia tylko w 54,7% (PCA: 51,4%). Cyfrę 4 rozpoznaje w 42%."}, "1.1": {"m": [0.958, 0.982], "v": [1.0, 0.99, 0.93, 0.9, 0.96, 0.98, 1.0, 0.96, 0.92, 0.93], "c": "UMAP, n_neighbors=5: 5 najbliższych punktów na mapie zgaduje cyfrę w <b>95,8%</b> przypadków (PCA w 2D: 51,4%). Najsłabiej cyfra 3 (90%) — miesza się z podobnymi."}, "1.2": {"m": [0.957, 0.976], "v": [1.0, 0.99, 0.91, 0.92, 0.95, 0.98, 0.99, 0.97, 0.91, 0.94], "c": "UMAP, n_neighbors=15: 5 najbliższych punktów na mapie zgaduje cyfrę w <b>95,7%</b> przypadków (PCA w 2D: 51,4%). Najsłabiej cyfra 2 (91%) — miesza się z podobnymi."}, "1.3": {"m": [0.942, 0.969], "v": [1.0, 0.95, 0.88, 0.91, 0.94, 0.98, 0.99, 0.97, 0.88, 0.92], "c": "UMAP, n_neighbors=30: 5 najbliższych punktów na mapie zgaduje cyfrę w <b>94,2%</b> przypadków (PCA w 2D: 51,4%). Najsłabiej cyfra 2 (88%) — miesza się z podobnymi."}, "1.4": {"m": [0.918, 0.96], "v": [1.0, 0.9, 0.85, 0.89, 0.94, 0.92, 0.98, 0.95, 0.87, 0.89], "c": "UMAP, n_neighbors=50: 5 najbliższych punktów na mapie zgaduje cyfrę w <b>91,8%</b> przypadków (PCA w 2D: 51,4%). Najsłabiej cyfra 2 (85%) — miesza się z podobnymi."}} },
      czytanie: '<code>fit_transform(X)</code> → tabela 1797 × 2: współrzędne punktów. Rysujesz je i kolorujesz prawdziwą klasą albo grupą z k-means.<br>Liczy się, <b>kto z kim sąsiaduje</b>. Nie liczą się: odległości między skupiskami, ich wielkość ani kierunek osi.<br>{{sa-kl-divergence|kl_divergence_}} (t-SNE) — ile sąsiedztwa „zgubiono”. Porównuj tylko przy tej samej perplexity: 5 → 0,975, 30 → 0,837, 100 → 0,694 — tu niższa liczba nie znaczy lepszej mapy.',
      pulapki: [
        '<b>Odległości między skupiskami kłamią.</b> W 64 kolumnach najbliżej zera leży średnio dziewiątka, a jedynka jest najdalej. Na mapie t-SNE jest odwrotnie: najbliżej zera jest jedynka, najdalej — dziewiątka. {{pojecie-stabilnosc-tsne|stabilność t-SNE i UMAP}}',
        '<b>t-SNE nie ma transform.</b> <code>TSNE().fit(X).transform(nowe)</code> → <code>AttributeError</code>. Nowe punkty = liczenie całej mapy od nowa. UMAP ma <code>transform</code>, PCA też. {{metoda-ml-umap|UMAP}}',
        '<b>Za mało sąsiadów psuje mapę.</b> UMAP z n_neighbors=2: kNN na mapie tylko <b>0,547</b> (przy 15 — 0,957). Mapa rozpada się na drobne wysepki, które wyglądają jak „odkryte grupy”. {{sp-n-neighbors|n_neighbors}}',
      ],
      kod: 'from sklearn.datasets import load_digits\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.manifold import TSNE\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.model_selection import cross_val_score\n\nX, y = load_digits(return_X_y=True)\nX = StandardScaler().fit_transform(X)\nmapa = TSNE(n_components=2, perplexity=30, random_state=0).fit_transform(X)\nprint(mapa.shape, round(cross_val_score(KNeighborsClassifier(5), mapa, y, cv=5).mean(), 3))',
      wynik: '(1797, 2) 0.954',
      klasy: ['TSNE', 'UMAP', 'kl_divergence_'],
      sciezka: { pojecie: 'pojecie-tsne-od-zera', haslo: 'metoda-ml-tsne' },
      potem: [
        '<b>Czy grupy z mapy są prawdziwe?</b> Sprawdź je {{w:karta/grupy-gestosc|grupowaniem}} albo modelem na pełnych danych, nie na współrzędnych mapy.',
        '<b>Czy obraz jest stabilny?</b> Uruchom z innym {{sp-random-state|random_state}} i inną perplexity. Tu t-SNE z random_state 0 i 1 dało tę samą trafność kNN: 0,954. {{pojecie-stabilnosc-tsne|stabilność t-SNE}}',
        '<b>Czy wystarczy PCA?</b> Na digits PCA w 2D daje tylko 0,514. Ale gdy PCA wystarcza, jest szybsze, a jego osie coś znaczą. {{w:karta/pca|karta: PCA}}',
        '<b>Danych jest dużo?</b> Najpierw zmniejsz je PCA do ok. 50 kolumn, potem t-SNE — albo od razu {{metoda-ml-umap|UMAP}}.'],
      hasla: [
        ['metoda-ml-tsne', 'TSNE', 'mapa 2D sąsiedztwa w sklearn — pokrętło perplexity'],
        ['metoda-ml-umap', 'umap.UMAP', 'szybsza mapa 2D z transform — n_neighbors i min_dist'],
        ['sp-perplexity', 'perplexity', 'z iloma sąsiadami trzyma się punkt (Słownik parametrów)'],
        ['sp-min-dist', 'min_dist', 'jak ciasno stoją punkty na mapie UMAP (Słownik parametrów)'],
        ['sa-kl-divergence', 'kl_divergence_', 'ile sąsiedztwa zgubiono (Słownik parametrów i atrybutów)'],
        ['sa-embedding', 'embedding_', 'współrzędne punktów na mapie (Słownik parametrów i atrybutów)']],
      porownaj: { etyk: '8 · PORÓWNAJ Z (DIGITS, kNN NA MAPIE, 5 CZĘŚCI)', kol: ['sposób', 'kNN', 'co z tego wynika'], wyroznij: 0, wiersze: [
        ['t-SNE (perplexity=30)', '0,954', 'wyraźne skupiska, ale brak transform'],
        ['UMAP (n_neighbors=15)', '0,957', 'tyle samo; szybszy przy dużych danych, ma transform'],
        ['PCA → 2 kolumny', '0,514', 'proste i powtarzalne, ale cyfry się nakładają'],
        ['pełne 64 kolumny (bez mapy)', '0,944', 'mapa 2D trzyma prawie całą informację o sąsiadach']],
        linki: '{{w:karta/pca|karta: PCA}} {{w:karta/kmeans|karta: k-means}} {{metoda-ml-tsne|Leksykon: TSNE}} {{metoda-ml-umap|Leksykon: UMAP}} {{pojecie-tsne-od-zera|t-SNE od środka}} {{pojecie-przeklenstwo-wymiarowosci|przekleństwo wymiarowości}}' },
      warsztat: false,
    },
    {
      id: 'arima-prophet', nazwa: 'ARIMA i Prophet', rodzaj: 'prognoza w czasie', gotowa: true, haslo: 'metoda-ml-arima',
      znaczki: ['ARIMA · SARIMAX · Prophet', 'prognoza w czasie'],
      lead: 'Modele, które prognozują szereg czasowy z jego własnej przeszłości: będzie podobnie jak ostatnio i jak rok temu o tej porze. Prophet składa prognozę z trendu, rytmu tygodnia i roku oraz świąt.',
      doCzego: '<b>Prognozuje liczbę w czasie</b>: sprzedaż w przyszłym miesiącu, ruch na stronie, zużycie prądu. <b>ARIMA</b> (statsmodels) łączy ostatnie wartości, różnicowanie i ostatnie pomyłki; <b>SARIMA</b> dokłada ten sam miesiąc rok wcześniej. <b>Prophet</b> (biblioteka z Meta) nie wymaga dobierania rzędów — wystarczą kolumny z datą i wartością. Przed prognozą: rozkład na trend i sezon, test stacjonarności, autokorelacja. {{pojecie-szereg-czasowy|szereg czasowy}} {{pojecie-sezonowosc|sezonowość}}',
      jakMysli: { svg: '<svg viewBox="0 0 330 140" class="mlp-svg-mini"><rect x="218" y="8" width="102" height="112" fill="#f3d48a" opacity=".35"/><polyline points="20,99 28,86 37,79 45,80 54,73 62,85 71,86 79,103 87,99 96,104 104,106 113,92 121,78 130,65 138,62 146,58 155,52 163,60 172,65 180,70 189,88 197,79 205,69 214,67 222,58 231,38 239,31 248,24 256,30 264,41 273,43 281,52 290,51 298,55 307,59 315,48" fill="none" stroke="#3d6a8a" stroke-width="2"/><polyline points="222,53 231,40 239,36 248,33 256,27 264,37 273,40 281,50 290,59 298,56 307,50 315,44" fill="none" stroke="#c62f22" stroke-width="2" stroke-dasharray="5 3"/><text x="22" y="18" font-size="9.5" fill="#3d6a8a">sprzedaż (ostatnie 3 lata)</text><text x="222" y="18" font-size="9.5" fill="#8a6d2f">test: ostatni rok</text><text x="222" y="132" font-size="9.5" fill="#c62f22">- - prognoza SARIMA</text><text x="20" y="132" font-size="9.5" fill="#5b5346">miesiące →</text></svg>',
        leg: 'Prawdziwe dane z hasła ARIMA: 7 lat miesięcznej sprzedaży (trend + rytm roczny + szum). Model uczy się na 6 latach, a ostatni rok (żółte tło) to sprawdzian. SARIMA (1, 1, 1)(1, 1, 0, 12) trafia w kształt roku, bo patrzy na ten sam miesiąc rok wcześniej. {{metoda-ml-arima|ARIMA}} {{metoda-ml-seasonal-decompose|trend + sezon}}' },
      kiedy: { tak: 'jeden szereg z wyraźnym trendem i sezonem (miesiące, dni tygodnia); potrzebujesz prognozy z przedziałem niepewności; masz co najmniej 2–3 pełne sezony historii.',
        nie: 'na wynik wpływa wiele cech naraz (pogoda, ceny, promocje) — wtedy model ML na cechach opóźnionych; historia jest bardzo krótka (mniej niż 2 sezony); szereg zmienia się skokami bez żadnego rytmu.' },
      pokretla: { intro: '', tytul: '4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)', lista: [
        '{{sp-order|order}} = (p, d, q) — p: ile ostatnich wartości, d: ile razy różnicować (usunąć trend), q: ile ostatnich pomyłek. d bierzesz z testu {{metoda-ml-adfuller|ADF}}, p i q z {{metoda-ml-plot-acf|ACF / PACF}}.',
        '{{sp-seasonal-order|seasonal_order}} = (P, D, Q, s) — te same klocki dla wartości sprzed s kroków (s=12 dla miesięcy, 7 dla dni). Na danych z sezonem to najważniejsze pokrętło: MAE 21,3 → 4,6.',
        '{{sp-changepoint-prior-scale|changepoint_prior_scale}} (Prophet) — jak łatwo trend zmienia kierunek. 0,001 → sztywna linia (MAE 17,61), domyślne 0,05 → 4,29, a 0,5 → 3,53.'] },
      suwak: { typ: 'siatka', etyk: 'POKRĘĆ: order × seasonal_order → BŁĄD PROGNOZY NA OSTATNI ROK (PRAWDZIWE WYNIKI, STATSMODELS)', leg: 'Dane z hasła {{metoda-ml-arima|ARIMA}}: 84 miesiące sprzedaży (random_state 1), uczenie na 72, sprawdzian na ostatnich 12. ARIMA(trening, order, seasonal_order).fit() ze statsmodels. MAE = średni błąd w sztukach; prognoza naiwna („jak ostatni miesiąc”) ma 23,2. AIC porównuje modele na tych samych danych — mniej = lepiej. Liczby Prophet na tej karcie to gotowe wyniki hasła {{metoda-ml-prophet|Prophet}} (Prophet 1.6.0; inne dane: 3 lata dziennej sprzedaży, prognoza na 60 dni).', "par": [{"n": "order (p, d, q)", "w": ["(0, 1, 0)", "(1, 0, 0)", "(1, 1, 1)"], "start": 2, "przyciski": true}, {"n": "seasonal_order", "w": ["(0, 0, 0, 0)", "(1, 1, 0, 12)"], "start": 1, "przyciski": true}], "miary": [{"n": "MAE (szt.)", "kolor": "#c62f22", "skala": [0, 30], "d": 1}, {"n": "AIC", "kolor": "#3d6a8a", "skala": [350, 550], "d": 1}], "info": ["miesięcy w przedziale 95%"], "wektor": {"n": "BŁĄD W KAŻDYM MIESIĄCU TESTU (PROGNOZA − PRAWDA, SZT.)", "max": 50, "d": 1, "et": ["sty", "lut", "mar", "kwi", "maj", "cze", "lip", "sie", "wrz", "paź", "lis", "gru"]}, "w": {"0.0": {"m": [23.2, 520.5], "i": ["9 z 12"], "v": [-9.4, -29.2, -36.1, -44.0, -37.1, -26.1, -24.9, -15.3, -16.0, -12.5, -8.0, -19.5], "c": "order=(0, 1, 0) bez części sezonowej: model nie wie, że latem sprzedaż rośnie. Myli się średnio o <b>23,2 szt.</b> — prawie jak prognoza naiwna (23,2). Najgorzej w kwietniu: zaniża o 44,0."}, "0.1": {"m": [4.5, 414.7], "i": ["12 z 12"], "v": [6.2, -0.4, -2.5, -8.8, 4.5, 5.5, 3.8, 2.2, -5.5, 0.2, 8.9, 5.0], "c": "order=(0, 1, 0) + seasonal_order=(1, 1, 0, 12): model patrzy też na ten sam miesiąc rok wcześniej. Błąd spada do <b>4,5 szt.</b> (naiwna: 23,2), a prawdziwa sprzedaż mieści się w przedziale 95% w 12 z 12 miesięcy."}, "1.0": {"m": [29.0, 535.0], "i": ["8 z 12"], "v": [-10.4, -31.1, -38.9, -47.7, -41.7, -31.5, -31.3, -22.4, -24.1, -21.3, -17.7, -30.0], "c": "order=(1, 0, 0) bez części sezonowej: model nie wie, że latem sprzedaż rośnie. Myli się średnio o <b>29,0 szt.</b> — nawet gorzej niż prognoza naiwna (23,2). Najgorzej w kwietniu: zaniża o 47,7."}, "1.1": {"m": [4.9, 425.0], "i": ["12 z 12"], "v": [5.2, -2.3, -5.3, -12.4, 0.1, 0.3, -2.3, -4.6, -13.2, -8.1, -0.0, -4.8], "c": "order=(1, 0, 0) + seasonal_order=(1, 1, 0, 12): model patrzy też na ten sam miesiąc rok wcześniej. Błąd spada do <b>4,9 szt.</b> (naiwna: 23,2), a prawdziwa sprzedaż mieści się w przedziale 95% w 12 z 12 miesięcy."}, "2.0": {"m": [21.3, 516.2], "i": ["12 z 12"], "v": [-8.4, -27.7, -34.2, -42.0, -35.1, -24.1, -22.9, -13.2, -14.0, -10.4, -6.0, -17.5], "c": "order=(1, 1, 1) bez części sezonowej: model nie wie, że latem sprzedaż rośnie. Myli się średnio o <b>21,3 szt.</b> — prawie jak prognoza naiwna (23,2). Najgorzej w kwietniu: zaniża o 42,0."}, "2.1": {"m": [4.6, 385.6], "i": ["12 z 12"], "v": [5.0, -1.6, -4.2, -9.9, 3.3, 4.6, 2.5, 2.2, -7.8, -0.6, 9.3, 4.1], "c": "order=(1, 1, 1) + seasonal_order=(1, 1, 0, 12): model patrzy też na ten sam miesiąc rok wcześniej. Błąd spada do <b>4,6 szt.</b> (naiwna: 23,2), a prawdziwa sprzedaż mieści się w przedziale 95% w 12 z 12 miesięcy."}} },
      czytanie: '<code>model.forecast(12)</code> — prognoza na 12 kroków; <code>get_forecast(12).conf_int()</code> — przedział 95%. Tu SARIMA trzyma prawdziwą sprzedaż w przedziale we wszystkich 12 miesiącach.<br>{{sa-aic-bic|aic}} — do wyboru między modelami na tych samych danych: (1, 1, 1) z sezonem ma 385,6, bez sezonu 516,2. Ostateczny wybór i tak na okresie, którego model nie widział.<br>Prophet: <code>predict</code> zwraca <code>yhat</code> i przedział <code>yhat_lower</code>–<code>yhat_upper</code> (domyślnie 80%). W haśle Prophet: MAE 4,29 na 60 dniach i 29 z 60 dni w przedziale. {{metoda-ml-prophet|Prophet}}',
      pulapki: [
        '<b>Bez części sezonowej ARIMA prawie nie pomaga.</b> ARIMA(1, 1, 1) myli się średnio o <b>21,3 szt.</b>, a prognoza naiwna — o 23,2. Z <code>seasonal_order=(1, 1, 0, 12)</code>: <b>4,6</b>. Sezon zobaczysz w {{metoda-ml-seasonal-decompose|seasonal_decompose}} i {{metoda-ml-plot-acf|ACF}}.',
        '<b>Szereg z trendem nie jest stacjonarny.</b> {{metoda-ml-adfuller|adfuller}} na tej sprzedaży: p = 0,956 (NIE). Po <code>diff()</code>: p = 0,000 (TAK) — stąd d = 1. ARIMA(1, 0, 0) bez różnicowania i sezonu myli się o 29,0 — gorzej niż prognoza naiwna.',
        '<b>Prophet wymaga kolumn ds i y.</b> Z kolumnami „data” i „sprzedaz”: <code>ValueError: Dataframe must have columns "ds" and "y"…</code>. Zbyt sztywny trend (<code>changepoint_prior_scale=0.001</code>) daje MAE 17,61 zamiast 4,29 i 0 z 60 dni w przedziale. Źródło: gotowe wyniki hasła {{metoda-ml-prophet|Prophet}}.',
      ],
      kod: 'import numpy as np\nimport pandas as pd\nfrom sklearn.metrics import mean_absolute_error\nfrom statsmodels.tsa.arima.model import ARIMA\n\nrng = np.random.default_rng(1)\nmiesiace = pd.date_range("2018-01-01", periods=84, freq="MS")\nt = np.arange(84)\nsprzedaz = pd.Series(200 + 2 * t + 20 * np.sin(2 * np.pi * t / 12) + rng.normal(0, 5, 84), index=miesiace)\ntrening, test = sprzedaz[:-12], sprzedaz[-12:]\nfor sezon in [(0, 0, 0, 0), (1, 1, 0, 12)]:\n    model = ARIMA(trening, order=(1, 1, 1), seasonal_order=sezon).fit()\n    print(sezon, round(mean_absolute_error(test, model.forecast(12)), 1))',
      wynik: '(0, 0, 0, 0) 21.3\n(1, 1, 0, 12) 4.6',
      klasy: ['ARIMA', 'SARIMAX', 'Prophet', 'seasonal_decompose', 'adfuller', 'plot_acf', 'plot_pacf'],
      sciezka: { pojecie: 'pojecie-szereg-czasowy', haslo: 'metoda-ml-arima', zywy: 'metoda-ml-time-series-split' },
      potem: [
        '<b>Czy trend i sezon są tam, gdzie myślisz?</b> Rozłóż szereg: {{metoda-ml-seasonal-decompose|seasonal_decompose}} i {{sa-trend-seasonal-resid|trend / seasonal / resid}}.',
        '<b>Czy model wygrywa z prostą prognozą?</b> Zawsze porównaj z {{pojecie-prognoza-naiwna|prognozą naiwną}}: tu 23,2 wobec 4,6.',
        '<b>Czy wynik nie jest szczęściem jednego roku?</b> Sprawdź kilka okresów po kolei — {{metoda-ml-time-series-split|TimeSeriesSplit}}, nigdy losowe tasowanie.',
        '<b>Czy prostszy model wystarczy?</b> Holt-Winters (ExponentialSmoothing z trendem i sezonem) ma tu 3,9 — bez dobierania rzędów. Wiele cech naraz? Zbuduj {{pojecie-cechy-opoznione|cechy opóźnione}} i model ML.'],
      hasla: [
        ['metoda-ml-arima', 'ARIMA · SARIMA', 'prognoza z przeszłości szeregu — order i seasonal_order'],
        ['metoda-ml-prophet', 'Prophet', 'trend + rytm tygodnia i roku + święta; kolumny ds i y'],
        ['metoda-ml-seasonal-decompose', 'seasonal_decompose', 'rozkład na trend, sezonowość i reszty'],
        ['metoda-ml-adfuller', 'adfuller', 'test stacjonarności — skąd d w ARIMA'],
        ['metoda-ml-plot-acf', 'plot_acf · plot_pacf', 'autokorelacja — skąd p i q'],
        ['sp-seasonal-order', 'seasonal_order', 'część sezonowa ARIMA (Słownik parametrów)'],
        ['sp-changepoint-prior-scale', 'changepoint_prior_scale', 'jak łatwo trend w Prophet zmienia kierunek (Słownik parametrów)'],
        ['sp-period', 'period', 'długość sezonu w seasonal_decompose (Słownik parametrów)'],
        ['sp-lags', 'lags', 'ile opóźnień na wykresie ACF (Słownik parametrów)'],
        ['sa-trend-seasonal-resid', 'trend / seasonal / resid', 'części rozkładu szeregu (Słownik parametrów i atrybutów)']],
      porownaj: { etyk: '8 · PORÓWNAJ Z (TE SAME DANE, OSTATNIE 12 MIESIĘCY)', kol: ['prognoza', 'MAE (szt.)', 'co z tego wynika'], wyroznij: 0, wiersze: [
        ['SARIMA (1, 1, 1)(1, 1, 0, 12)', '4,6', 'trend + sezon; 12 z 12 miesięcy w przedziale 95%'],
        ['Holt-Winters (ExponentialSmoothing)', '3,9', 'prostszy, bez dobierania rzędów — tu nawet lepszy'],
        ['ARIMA (1, 1, 1) bez sezonu', '21,3', 'nie widzi rytmu roku'],
        ['naiwna: „jak ostatni miesiąc”', '23,2', 'punkt odniesienia'],
        ['sezonowa naiwna: „jak rok temu”', '23,3', 'zna sezon, ale nie trend (+24 szt. na rok)']],
        linki: '{{lex-ml-k-szeregi|Leksykon: szeregi czasowe}} {{metoda-ml-arima|Leksykon: ARIMA}} {{metoda-ml-prophet|Leksykon: Prophet}} {{pojecie-prognoza-probabilistyczna|prognoza z przedziałem}} {{pojecie-anomalie-w-szeregach|anomalie w szeregach}} {{w:karta/reglin|karta: Regresja liniowa}}' },
      warsztat: false,
    },
    // 17.12 karty 2.0 — nowe-sieci
{
  "id": "cnn",
  "nazwa": "Sieć konwolucyjna (CNN)",
  "rodzaj": "obraz → kategoria",
  "gotowa": true,
  "haslo": "metoda-ml-cnn-wprowadzenie-1",
  "znaczki": [
    "Conv2D · MaxPooling2D · nn.Conv2d",
    "obrazy"
  ],
  "lead": "Sieć do obrazów. Przesuwa po obrazku małe filtry, które szukają kresek, łuków i plam — w każdym miejscu tak samo. Z tych śladów składa odpowiedź.",
  "doCzego": "Rozpoznaje, <b>co jest na obrazku</b>: cyfrę, zwierzę, wadę na zdjęciu produktu. Wersja z dekoderem zaznacza też, <b>które piksele</b> należą do obiektu (segmentacja). Najczęściej nie uczysz jej od zera, tylko dostrajasz gotową sieć. {{pojecie-konwolucja|konwolucja}} {{pojecie-zastosowania-cnn|zastosowania CNN}}",
  "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><rect x=\"10\" y=\"22\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"25\" y=\"22\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"40\" y=\"22\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"55\" y=\"22\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"70\" y=\"22\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"85\" y=\"22\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"10\" y=\"37\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"25\" y=\"37\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"40\" y=\"37\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"55\" y=\"37\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"70\" y=\"37\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"85\" y=\"37\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"10\" y=\"52\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"25\" y=\"52\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"40\" y=\"52\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"55\" y=\"52\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"70\" y=\"52\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"85\" y=\"52\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"10\" y=\"67\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"25\" y=\"67\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"40\" y=\"67\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"55\" y=\"67\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"70\" y=\"67\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"85\" y=\"67\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"10\" y=\"82\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"25\" y=\"82\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"40\" y=\"82\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"55\" y=\"82\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"70\" y=\"82\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"85\" y=\"82\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"10\" y=\"97\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"25\" y=\"97\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"40\" y=\"97\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"55\" y=\"97\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"70\" y=\"97\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"85\" y=\"97\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"24\" y=\"36\" width=\"45\" height=\"45\" fill=\"none\" stroke=\"#c62f22\" stroke-width=\"2.5\"/><line x1=\"104\" y1=\"60\" x2=\"128\" y2=\"60\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><polygon points=\"128,56 135,60 128,64\" fill=\"#8a6d2f\"/><rect x=\"138\" y=\"35\" width=\"16\" height=\"16\" fill=\"#2e2f37\"/><text x=\"146\" y=\"47\" font-size=\"9\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">-1</text><rect x=\"155\" y=\"35\" width=\"16\" height=\"16\" fill=\"#2e2f37\"/><text x=\"163\" y=\"47\" font-size=\"9\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">0</text><rect x=\"172\" y=\"35\" width=\"16\" height=\"16\" fill=\"#2e2f37\"/><text x=\"180\" y=\"47\" font-size=\"9\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">1</text><rect x=\"138\" y=\"52\" width=\"16\" height=\"16\" fill=\"#2e2f37\"/><text x=\"146\" y=\"64\" font-size=\"9\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">-1</text><rect x=\"155\" y=\"52\" width=\"16\" height=\"16\" fill=\"#2e2f37\"/><text x=\"163\" y=\"64\" font-size=\"9\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">0</text><rect x=\"172\" y=\"52\" width=\"16\" height=\"16\" fill=\"#2e2f37\"/><text x=\"180\" y=\"64\" font-size=\"9\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">1</text><rect x=\"138\" y=\"69\" width=\"16\" height=\"16\" fill=\"#2e2f37\"/><text x=\"146\" y=\"81\" font-size=\"9\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">-1</text><rect x=\"155\" y=\"69\" width=\"16\" height=\"16\" fill=\"#2e2f37\"/><text x=\"163\" y=\"81\" font-size=\"9\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">0</text><rect x=\"172\" y=\"69\" width=\"16\" height=\"16\" fill=\"#2e2f37\"/><text x=\"180\" y=\"81\" font-size=\"9\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">1</text><line x1=\"194\" y1=\"60\" x2=\"218\" y2=\"60\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><polygon points=\"218,56 225,60 218,64\" fill=\"#8a6d2f\"/><rect x=\"230\" y=\"24\" width=\"18\" height=\"18\" fill=\"#e8dfc6\"/><rect x=\"249\" y=\"24\" width=\"18\" height=\"18\" fill=\"#3f7a52\"/><rect x=\"268\" y=\"24\" width=\"18\" height=\"18\" fill=\"#3f7a52\"/><rect x=\"287\" y=\"24\" width=\"18\" height=\"18\" fill=\"#e8dfc6\"/><rect x=\"230\" y=\"43\" width=\"18\" height=\"18\" fill=\"#e8dfc6\"/><rect x=\"249\" y=\"43\" width=\"18\" height=\"18\" fill=\"#3f7a52\"/><rect x=\"268\" y=\"43\" width=\"18\" height=\"18\" fill=\"#3f7a52\"/><rect x=\"287\" y=\"43\" width=\"18\" height=\"18\" fill=\"#e8dfc6\"/><rect x=\"230\" y=\"62\" width=\"18\" height=\"18\" fill=\"#e8dfc6\"/><rect x=\"249\" y=\"62\" width=\"18\" height=\"18\" fill=\"#3f7a52\"/><rect x=\"268\" y=\"62\" width=\"18\" height=\"18\" fill=\"#3f7a52\"/><rect x=\"287\" y=\"62\" width=\"18\" height=\"18\" fill=\"#e8dfc6\"/><rect x=\"230\" y=\"81\" width=\"18\" height=\"18\" fill=\"#e8dfc6\"/><rect x=\"249\" y=\"81\" width=\"18\" height=\"18\" fill=\"#3f7a52\"/><rect x=\"268\" y=\"81\" width=\"18\" height=\"18\" fill=\"#3f7a52\"/><rect x=\"287\" y=\"81\" width=\"18\" height=\"18\" fill=\"#e8dfc6\"/><rect x=\"249\" y=\"43\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"#c62f22\" stroke-width=\"2.5\"/><text x=\"55\" y=\"128\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">obraz 6 × 6</text><text x=\"163\" y=\"105\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">filtr 3 × 3</text><text x=\"267\" y=\"128\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">mapa cech 4 × 4</text><text x=\"163\" y=\"128\" font-size=\"9\" fill=\"#8a6d2f\" text-anchor=\"middle\">mnóż i sumuj</text></svg>",
    "leg": "Filtr 3 × 3 to 9 wag. Mnoży piksele pod sobą i sumuje — wynik jest duży tam, gdzie obraz przypomina wzór filtra (tu: pionowa krawędź). Ten sam filtr idzie po całym obrazku, więc wag jest mało. {{pojecie-filtry-obrazu|filtry obrazu}} {{metoda-ml-cnn-wprowadzenie-5|CNN vs Dense — dzielenie wag}}"
  },
  "kiedy": {
    "tak": "dane to obrazy (albo siatki liczb, w których liczy się sąsiedztwo); ten sam wzór może być w różnych miejscach obrazka; masz dużo przykładów albo gotową sieć do dostrojenia.",
    "nie": "zwykła tabela cech — kolejność kolumn nic nie znaczy, lepszy las albo sieć MLP; kilkadziesiąt zdjęć i brak gotowej sieci — nauka od zera się nie uda."
  },
  "pokretla": {
    "intro": "",
    "tytul": "4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)",
    "lista": [
      "{{sp-filters|filters}} — ile różnych wzorów szuka warstwa (jedna mapa cech na filtr). Za mało → sieć nie ma czym opisać obrazu; więcej → więcej wag i dłuższa nauka.",
      "{{sp-kernel-size|kernel_size}} — wielkość filtra, zwykle 3 × 3. Filtr wielkości całego obrazka przestaje szukać wzoru „w każdym miejscu” i działa jak zwykła warstwa Dense.",
      "{{sp-pool-size|pool_size}} / {{sp-strides|strides}} — jak bardzo zmniejszać mapy po drodze. Zwykle MaxPooling2D(2) po jednej–dwóch konwolucjach. {{metoda-ml-cnn-wprowadzenie-3|MaxPooling2D}} {{metoda-ml-cnn-wprowadzenie-2|stride i padding}}"
    ]
  },
  "suwak": {
    "typ": "siatka",
    "etyk": "POKRĘĆ: filters × kernel_size → TRENING vs TEST (PRAWDZIWE WYNIKI, CYFRY 8 × 8)",
    "leg": "Te same dane i ta sama sieć co w haśle {{metoda-ml-cnn-wprowadzenie-1|Conv2D}}: load_digits (1797 cyfr 8 × 8), podział random_state=0, Conv2D → Flatten → Dense(10), 20 epok. Wyniki policzył wcześniej Keras 3.15.1 (TensorFlow 2.21.0). Słupki od 0,20 do 1,00.",
    "par": [
      {
        "n": "filters",
        "w": [
          "1",
          "8",
          "32"
        ],
        "start": 1,
        "pod": "(ile filtrów)"
      },
      {
        "n": "kernel_size",
        "w": [
          "3",
          "5",
          "8"
        ],
        "start": 0,
        "pod": "(filtr k × k na obrazku 8 × 8)"
      }
    ],
    "miary": [
      {
        "n": "trening",
        "kolor": "#3d6a8a",
        "skala": [
          0.2,
          1.0
        ],
        "d": 3
      },
      {
        "n": "test",
        "kolor": "#3f7a52",
        "skala": [
          0.2,
          1.0
        ],
        "d": 3
      }
    ],
    "info": [
      "wag w sieci"
    ],
    "mapa": 1,
    "w": {
      "0.0": {
        "m": [
          0.912,
          0.909
        ],
        "i": [
          380
        ],
        "c": "Jeden filtr 3 × 3 daje mapę 6 × 6, czyli 36 liczb na obrazek. To już sporo: test 0,909."
      },
      "0.1": {
        "m": [
          0.791,
          0.802
        ],
        "i": [
          196
        ],
        "c": "Jeden filtr 5 × 5: mapa 4 × 4, tylko 16 liczb na obrazek. Test spada do 0,802."
      },
      "0.2": {
        "m": [
          0.221,
          0.242
        ],
        "i": [
          85
        ],
        "c": "Jeden filtr wielkości obrazka = JEDNA liczba na cyfrę. Z jednej liczby nie odróżnisz 10 cyfr: test 0,242 (zgadywanie dałoby ok. 0,1)."
      },
      "1.0": {
        "m": [
          0.973,
          0.964
        ],
        "i": [
          2970
        ],
        "c": "Ustawienie z hasła: 8 filtrów 3 × 3, mapy 6 × 6 × 8. Trening 0,973, test 0,964 — mała różnica, sieć się nie przeucza."
      },
      "1.1": {
        "m": [
          0.96,
          0.944
        ],
        "i": [
          1498
        ],
        "c": "8 filtrów 5 × 5: mapy 4 × 4, mniej wag (1498), test 0,944. Większy filtr na małym obrazku ma mniej miejsc do szukania."
      },
      "1.2": {
        "m": [
          0.913,
          0.878
        ],
        "i": [
          610
        ],
        "c": "Filtr 8 × 8 mieści się tylko w jednym miejscu: z każdego filtra zostaje 1 liczba. To już zwykła warstwa Dense — test 0,878."
      },
      "2.0": {
        "m": [
          0.991,
          0.969
        ],
        "i": [
          11850
        ],
        "c": "Najlepszy test: 0,969 przy 32 filtrach 3 × 3. Ale wag jest 4 razy więcej niż przy 8 filtrach, a zysk to tylko 0,005."
      },
      "2.1": {
        "m": [
          0.978,
          0.962
        ],
        "i": [
          5962
        ],
        "c": "32 filtry 5 × 5: test 0,962 — prawie tyle co 8 filtrów 3 × 3, przy 2 razy większej liczbie wag."
      },
      "2.2": {
        "m": [
          0.966,
          0.947
        ],
        "i": [
          2410
        ],
        "c": "32 filtry 8 × 8: każdy daje jedną liczbę, razem 32 liczby na obrazek. Test 0,947 — wiele filtrów ratuje wynik, ale to już nie „szukanie wzoru”."
      }
    }
  },
  "czytanie": "<code>evaluate</code> daje accuracy: 0,964 = 96,4% cyfr testu rozpoznanych dobrze.<br>{{metoda-ml-summary|model.summary()}} pokazuje kształty: obrazek 8 × 8 × 1 → mapy 6 × 6 × 8 (filtr nie wychodzi za brzeg) → 288 liczb → 10 klas.<br>Wag w warstwie Conv2D: 3 · 3 · 1 · 8 + 8 = <b>80</b>. Reszta z 2970 to Dense(10) na 288 liczbach. Liczba wag konwolucji nie zależy od wielkości obrazka. {{metoda-ml-cnn-wprowadzenie-5|dzielenie wag}}",
  "pulapki": [
    "<b>Filtr wielkości obrazka.</b> kernel_size=8 na obrazku 8 × 8: mapa 1 × 1, test spada z 0,964 do 0,878. Przy 1 filtrze to jedna liczba na obrazek: 0,242. Filtry mają być małe. {{sp-kernel-size|kernel_size}}",
    "<b>Za duży pooling.</b> MaxPooling2D(6) zostawia z mapy 6 × 6 jedną liczbę — „czy wzór był gdziekolwiek”, bez „gdzie”. Test spada z 0,940 (pool_size=2) do 0,489. {{metoda-ml-cnn-wprowadzenie-3|MaxPooling2D}}",
    "<b>Kanał w złym miejscu (PyTorch).</b> nn.Conv2d chce osi (obrazki, kanały, wys, szer). Obrazki ułożone jak w Keras (8, 8, 1) dają błąd „expected … 1 channels, but got 8 channels”. Przestaw osie: <code>permute(0, 3, 1, 2)</code>. {{metoda-ml-nn-conv2d|nn.Conv2d}}",
    "<b>Augmentacja, która kłamie.</b> RandomFlip domyślnie odbija też do góry nogami — „6” staje się „9”. Na teście z odbitymi cyframi: 0,713 zamiast 0,958 przy <code>mode=\"horizontal\"</code>. {{metoda-ml-random-flip|RandomFlip}}"
  ],
  "kod": "from sklearn.datasets import load_digits\nfrom sklearn.model_selection import train_test_split\nimport keras\nfrom keras import layers\n\nX, y = load_digits(return_X_y=True)\nX = X.reshape(-1, 8, 8, 1) / 16   # 8×8 pikseli, 1 kanał, jasność 0–1\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\n\nkeras.utils.set_random_seed(0)   # te same liczby przy każdym uruchomieniu\nmodel = keras.Sequential([\n    keras.Input(shape=(8, 8, 1)),\n    layers.Conv2D(filters=8, kernel_size=3, activation=\"relu\"),\n    layers.Flatten(),\n    layers.Dense(10, activation=\"softmax\"),\n])\nmodel.compile(\n    optimizer=\"adam\",\n    loss=\"sparse_categorical_crossentropy\",\n    metrics=[\"accuracy\"],\n)\nmodel.fit(X_train, y_train, epochs=20, verbose=0)\n\ntr = model.evaluate(X_train, y_train, verbose=0)[1]\nte = model.evaluate(X_test, y_test, verbose=0)[1]\nprint(f\"wag: {model.count_params()}   trening: {tr:.3f}   test: {te:.3f}\")",
  "wynik": "wag: 2970   trening: 0.973   test: 0.964",
  "klasy": [
    "Conv2d",
    "SeparableConv2D",
    "DepthwiseConv2D",
    "ZeroPadding2D",
    "ZeroPad2d",
    "AveragePooling2D",
    "MaxPool2d",
    "AvgPool2d",
    "GlobalMaxPooling2D",
    "AdaptiveAvgPool2d",
    "AdaptiveMaxPool2d",
    "SpatialDropout2D",
    "Dropout2d",
    "BatchNorm2d",
    "UpSampling2D",
    "Upsample",
    "Conv2DTranspose",
    "ConvTranspose2d",
    "Resizing",
    "Rescaling",
    "RandomFlip",
    "RandomRotation",
    "RandomTranslation",
    "RandomZoom",
    "RandomContrast",
    "RandomBrightness",
    "RandomErasing",
    "MixUp",
    "CutMix",
    "MobileNetV2",
    "EfficientNetB0",
    "DenseNet121",
    "ResNet50",
    "VGG16",
    "InceptionV3",
    "Xception",
    "resnet18",
    "resnet50",
    "mobilenet_v2",
    "AlexNet",
    "LeNet"
  ],
  "sciezka": {
    "pojecie": "pojecie-konwolucja",
    "haslo": "metoda-ml-cnn-wprowadzenie-1",
    "zadanie": "ml-cnn/pz-ml-cnn-01",
    "zadanieT": "Filtr, który widzi krawędź"
  },
  "potem": [
    "<b>Które cyfry myli?</b> Accuracy 0,964 nie mówi, czy sieć myli „3” z „8”, czy wszystko po trochu. Sprawdź {{pojecie-macierz-pomylek|macierz pomyłek}} dla 10 klas.",
    "<b>Czy nie uczy się na pamięć?</b> Narysuj loss i val_loss po epokach ({{metoda-ml-history|history.history}}). Gdy się rozjeżdżają, dodaj {{metoda-ml-spatial-dropout|SpatialDropout2D}} albo {{metoda-ml-augmentacja|augmentację}}.",
    "<b>Czy wynik nie jest przypadkiem?</b> Jedno ziarno losowania to jeden wynik. Powtórz uczenie z kilkoma ziarnami ({{metoda-ml-seed-stabilnosc|kilka seedów}}) i porównaj.",
    "<b>Mało zdjęć?</b> Zamiast uczyć od zera, weź gotową sieć i dostrój ją: {{metoda-ml-architektury-transfer-4|transfer learning}}, {{metoda-ml-mobilenetv2|MobileNetV2}}."
  ],
  "hasla": [
    [
      "metoda-ml-cnn-wprowadzenie-1",
      "Conv2D",
      "konwolucja w Keras — pokrętła filters i kernel_size na cyfrach 8 × 8"
    ],
    [
      "metoda-ml-nn-conv2d",
      "nn.Conv2d",
      "konwolucja w PyTorch — kanały na początku osi"
    ],
    [
      "metoda-ml-cnn-wprowadzenie-2",
      "stride i padding",
      "rozmiar mapy po konwolucji i liczba wag"
    ],
    [
      "metoda-ml-zero-padding2d",
      "ZeroPadding2D",
      "ramka z zer wokół obrazu (Keras)"
    ],
    [
      "metoda-ml-nn-zeropad2d",
      "nn.ZeroPad2d",
      "ramka z zer w PyTorch"
    ],
    [
      "metoda-ml-conv-parametry",
      "Conv2D vs 1 × 1 vs SeparableConv2D",
      "ile wag ma każdy rodzaj konwolucji"
    ],
    [
      "metoda-ml-separable-conv2d",
      "SeparableConv2D",
      "lekka konwolucja (MobileNet)"
    ],
    [
      "metoda-ml-depthwise-conv2d",
      "DepthwiseConv2D",
      "filtr osobno dla każdego kanału"
    ],
    [
      "metoda-ml-cnn-wprowadzenie-3",
      "MaxPooling2D",
      "zmniejszanie map: maksimum z okienka"
    ],
    [
      "metoda-ml-average-pooling2d",
      "AveragePooling2D",
      "zmniejszanie map: średnia z okienka"
    ],
    [
      "metoda-ml-nn-maxpool2d",
      "nn.MaxPool2d",
      "max pooling w PyTorch"
    ],
    [
      "metoda-ml-nn-avgpool2d",
      "nn.AvgPool2d",
      "average pooling w PyTorch"
    ],
    [
      "metoda-ml-gap-flatten",
      "GlobalAveragePooling2D vs Flatten",
      "jak zamienić mapy cech w wektor"
    ],
    [
      "metoda-ml-global-max-pooling2d",
      "GlobalMaxPooling2D",
      "z każdej mapy największa liczba"
    ],
    [
      "metoda-ml-nn-adaptive-avgpool2d",
      "nn.AdaptiveAvgPool2d",
      "pooling do zadanego rozmiaru (PyTorch)"
    ],
    [
      "metoda-ml-nn-adaptive-maxpool2d",
      "nn.AdaptiveMaxPool2d",
      "maksimum do zadanego rozmiaru (PyTorch)"
    ],
    [
      "metoda-ml-cnn-wprowadzenie-4",
      "architektura CNN",
      "bloki Conv → ReLU → Pool, na końcu Dense"
    ],
    [
      "metoda-ml-cnn-wprowadzenie-5",
      "CNN vs Dense",
      "dlaczego konwolucja ma tak mało wag"
    ],
    [
      "metoda-ml-spatial-dropout",
      "SpatialDropout2D",
      "Dropout całych map cech"
    ],
    [
      "metoda-ml-nn-dropout2d",
      "nn.Dropout2d",
      "Dropout całych kanałów w PyTorch"
    ],
    [
      "metoda-ml-nn-batchnorm2d",
      "nn.BatchNorm2d",
      "normalizacja w CNN (PyTorch)"
    ],
    [
      "metoda-ml-obrazy-pod-model",
      "obrazy dla sieci",
      "oś kanału, NHWC / NCHW, szary → RGB"
    ],
    [
      "metoda-ml-zbiory-obrazow",
      "zbiory obrazów",
      "MNIST, CIFAR-10, load_digits"
    ],
    [
      "metoda-ml-resizing",
      "Resizing",
      "nowy rozmiar obrazu wewnątrz modelu"
    ],
    [
      "metoda-ml-warstwy-pomocnicze",
      "Rescaling",
      "skala pikseli wewnątrz modelu"
    ],
    [
      "metoda-ml-augmentacja",
      "augmentacja obrazów",
      "więcej przykładów z tych samych zdjęć"
    ],
    [
      "metoda-ml-random-flip",
      "RandomFlip",
      "losowe odbicie lustrzane"
    ],
    [
      "metoda-ml-random-rotation",
      "RandomRotation",
      "losowy obrót"
    ],
    [
      "metoda-ml-random-translation",
      "RandomTranslation",
      "losowe przesunięcie"
    ],
    [
      "metoda-ml-random-zoom",
      "RandomZoom",
      "losowe przybliżenie i oddalenie"
    ],
    [
      "metoda-ml-random-contrast",
      "RandomContrast",
      "losowa zmiana kontrastu"
    ],
    [
      "metoda-ml-random-brightness",
      "RandomBrightness",
      "losowe rozjaśnienie i przyciemnienie"
    ],
    [
      "metoda-ml-cutout",
      "Cutout / RandomErasing",
      "zakrywanie losowego kwadratu"
    ],
    [
      "metoda-ml-mixup",
      "MixUp",
      "przenikanie dwóch obrazów i ich etykiet"
    ],
    [
      "metoda-ml-cutmix",
      "CutMix",
      "wklejenie kawałka drugiego obrazu"
    ],
    [
      "metoda-ml-upsampling2d",
      "UpSampling2D",
      "powiększanie mapy bez wag (dekoder)"
    ],
    [
      "metoda-ml-nn-upsample",
      "nn.Upsample",
      "powiększanie mapy w PyTorch"
    ],
    [
      "metoda-ml-conv2d-transpose",
      "Conv2DTranspose",
      "powiększanie mapy, które się uczy"
    ],
    [
      "metoda-ml-nn-conv-transpose2d",
      "nn.ConvTranspose2d",
      "konwolucja transponowana w PyTorch"
    ],
    [
      "metoda-ml-pixel-shuffle",
      "nn.PixelShuffle",
      "powiększanie przez przestawienie kanałów"
    ],
    [
      "metoda-ml-architektury-transfer-1",
      "od MLP do ResNet",
      "jak zmieniały się architektury sieci"
    ],
    [
      "metoda-ml-architektury-transfer-2",
      "połączenie rezydualne",
      "skrót przez warstwy (ResNet)"
    ],
    [
      "metoda-ml-architektury-transfer-4",
      "transfer learning",
      "gotowa sieć + dostrojenie"
    ],
    [
      "metoda-ml-architektury-transfer-5",
      "kiedy transfer pomaga",
      "strategie dostrajania"
    ],
    [
      "metoda-ml-zamrazanie",
      "zamrażanie warstw",
      "trainable = False / requires_grad = False"
    ],
    [
      "metoda-ml-mobilenetv2",
      "MobileNetV2",
      "gotowa lekka sieć do obrazów (Keras)"
    ],
    [
      "metoda-ml-efficientnetb0",
      "EfficientNetB0",
      "gotowa sieć: dobra trafność przy małym rozmiarze"
    ],
    [
      "metoda-ml-densenet121",
      "DenseNet121",
      "gotowa sieć z gęstymi połączeniami"
    ],
    [
      "metoda-ml-resnet50",
      "ResNet50",
      "gotowa sieć z połączeniami „na skróty” (Keras)"
    ],
    [
      "metoda-ml-vgg16",
      "VGG16",
      "prosta i ogromna gotowa sieć"
    ],
    [
      "metoda-ml-inceptionv3",
      "InceptionV3",
      "kilka rozmiarów filtrów naraz"
    ],
    [
      "metoda-ml-xception",
      "Xception",
      "gotowa sieć, wolna na CPU"
    ],
    [
      "metoda-ml-resnet18",
      "resnet18",
      "gotowy ResNet w PyTorch i nowa głowa model.fc"
    ],
    [
      "metoda-ml-resnet50-torch",
      "resnet50 (PyTorch)",
      "ResNet50 w torchvision"
    ],
    [
      "metoda-ml-mobilenet-v2-torch",
      "mobilenet_v2 (PyTorch)",
      "MobileNetV2 w torchvision"
    ],
    [
      "metoda-ml-alexnet",
      "AlexNet",
      "sieć z 2012 r., od której zaczęła się era CNN"
    ],
    [
      "metoda-ml-lenet",
      "LeNet-5",
      "pierwsza sieć konwolucyjna (1998)"
    ],
    [
      "sp-filters",
      "filters",
      "ile filtrów w warstwie (Słownik parametrów)"
    ],
    [
      "sp-kernel-size",
      "kernel_size",
      "wielkość filtra (Słownik parametrów)"
    ],
    [
      "sp-pool-size",
      "pool_size",
      "wielkość okienka poolingu (Słownik parametrów)"
    ],
    [
      "sp-strides",
      "strides",
      "krok filtra (Słownik parametrów)"
    ]
  ],
  "porownaj": {
    "etyk": "8 · PORÓWNAJ Z (CYFRY 8 × 8, TEN SAM PODZIAŁ, TEST)",
    "kol": [
      "model",
      "wag",
      "test",
      "co z tego wynika"
    ],
    "wyroznij": 1,
    "wiersze": [
      [
        "Bez konwolucji: Flatten → Dense(10)",
        "650",
        "0,920",
        "nie wie, który piksel leży obok którego"
      ],
      [
        "Conv2D(8, 3 × 3) → Flatten → Dense",
        "2970",
        "0,964",
        "filtry szukają kresek w każdym miejscu"
      ],
      [
        "+ MaxPooling2D(2)",
        "810",
        "0,940",
        "prawie 4 razy mniej wag, test o 0,024 niższy"
      ],
      [
        "2 × Conv2D(64) → GlobalAveragePooling2D (100 epok)",
        "38218",
        "0,980",
        "głębiej i więcej filtrów — lepiej, ale dużo wag"
      ],
      [
        "LeNet-5 (relu, MaxPooling2D)",
        "61706",
        "0,991",
        "klasyczna CNN: 2 bloki Conv + Pool i 3 warstwy Dense"
      ],
      [
        "MobileNetV2, gotowa i zamrożona (5 epok)",
        "2270794",
        "0,933",
        "uczy się tylko głowa (12810 wag); sieć do zdjęć na cyfrach 8 × 8 nie błyszczy"
      ]
    ],
    "linki": "{{w:karta/mlp|karta: Sieć MLP}} {{w:karta/rnn|karta: Sieć rekurencyjna}} {{metoda-ml-cnn-wprowadzenie-1|Leksykon: Conv2D}} {{metoda-ml-cnn-wprowadzenie-4|architektura CNN}} {{metoda-ml-flatten|Flatten}} {{metoda-ml-gap-flatten|GAP vs Flatten}} {{metoda-ml-lenet|LeNet-5}} {{pojecie-transfer-learning|transfer learning}}"
  },
  "warsztat": false
},
{
  "id": "rnn",
  "nazwa": "Sieć rekurencyjna (LSTM, GRU)",
  "rodzaj": "ciąg → kategoria / liczba",
  "gotowa": true,
  "haslo": "metoda-ml-lstm",
  "znaczki": [
    "LSTM · GRU · SimpleRNN · nn.LSTM",
    "ciągi i teksty"
  ],
  "lead": "Sieć, która czyta ciąg krok po kroku — pomiar po pomiarze albo słowo po słowie — i niesie przy tym pamięć tego, co już przeczytała.",
  "doCzego": "Przewiduje <b>kategorię</b> albo <b>liczbę</b> dla całego <b>ciągu</b>: pomiarów z czujnika, opinii klienta, ruchu na stronie. Liczy się kolejność: „nie dobry” to co innego niż „dobry, nie”. Słowa zamienia na liczby warstwa {{metoda-ml-embedding|Embedding}}. {{pojecie-rnn|sieć rekurencyjna}} {{pojecie-szereg-czasowy|szereg czasowy}}",
  "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><text x=\"140\" y=\"16\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">ta sama warstwa i te same wagi w każdym kroku</text><rect x=\"15\" y=\"45\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#2e2f37\"/><text x=\"38\" y=\"65\" font-size=\"10\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">LSTM</text><circle cx=\"38\" cy=\"108\" r=\"9\" fill=\"#3d6a8a\"/><text x=\"38\" y=\"112\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\">x1</text><line x1=\"38\" y1=\"99\" x2=\"38\" y2=\"80\" stroke=\"#3d6a8a\" stroke-width=\"1.5\"/><polygon points=\"34,82 38,76 42,82\" fill=\"#3d6a8a\"/><line x1=\"61\" y1=\"61\" x2=\"75\" y2=\"61\" stroke=\"#8a6d2f\" stroke-width=\"2\"/><polygon points=\"73,57 79,61 73,65\" fill=\"#8a6d2f\"/><rect x=\"78\" y=\"45\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#2e2f37\"/><text x=\"101\" y=\"65\" font-size=\"10\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">LSTM</text><circle cx=\"101\" cy=\"108\" r=\"9\" fill=\"#3d6a8a\"/><text x=\"101\" y=\"112\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\">x2</text><line x1=\"101\" y1=\"99\" x2=\"101\" y2=\"80\" stroke=\"#3d6a8a\" stroke-width=\"1.5\"/><polygon points=\"97,82 101,76 105,82\" fill=\"#3d6a8a\"/><line x1=\"124\" y1=\"61\" x2=\"138\" y2=\"61\" stroke=\"#8a6d2f\" stroke-width=\"2\"/><polygon points=\"136,57 142,61 136,65\" fill=\"#8a6d2f\"/><rect x=\"141\" y=\"45\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#2e2f37\"/><text x=\"164\" y=\"65\" font-size=\"10\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">LSTM</text><circle cx=\"164\" cy=\"108\" r=\"9\" fill=\"#3d6a8a\"/><text x=\"164\" y=\"112\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\">x3</text><line x1=\"164\" y1=\"99\" x2=\"164\" y2=\"80\" stroke=\"#3d6a8a\" stroke-width=\"1.5\"/><polygon points=\"160,82 164,76 168,82\" fill=\"#3d6a8a\"/><line x1=\"187\" y1=\"61\" x2=\"201\" y2=\"61\" stroke=\"#8a6d2f\" stroke-width=\"2\"/><polygon points=\"199,57 205,61 199,65\" fill=\"#8a6d2f\"/><rect x=\"204\" y=\"45\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#2e2f37\"/><text x=\"227\" y=\"65\" font-size=\"10\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">LSTM</text><circle cx=\"227\" cy=\"108\" r=\"9\" fill=\"#3d6a8a\"/><text x=\"227\" y=\"112\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\">x4</text><line x1=\"227\" y1=\"99\" x2=\"227\" y2=\"80\" stroke=\"#3d6a8a\" stroke-width=\"1.5\"/><polygon points=\"223,82 227,76 231,82\" fill=\"#3d6a8a\"/><text x=\"70\" y=\"38\" font-size=\"9\" fill=\"#8a6d2f\" text-anchor=\"middle\">pamięć</text><line x1=\"250\" y1=\"61\" x2=\"262\" y2=\"61\" stroke=\"#8a6d2f\" stroke-width=\"2\"/><polygon points=\"260,57 266,61 260,65\" fill=\"#8a6d2f\"/><rect x=\"268\" y=\"45\" width=\"58\" height=\"32\" rx=\"5\" fill=\"#3f7a52\"/><text x=\"297\" y=\"65\" font-size=\"10.5\" fill=\"#fff\" text-anchor=\"middle\">dołek</text><text x=\"117\" y=\"134\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">pomiary po kolei: krok 1, 2, 3, 4…</text></svg>",
    "leg": "W każdym kroku ta sama warstwa bierze nowy pomiar i swoją pamięć z poprzedniego kroku. Po ostatnim kroku oddaje <code>units</code> liczb — streszczenie całego ciągu. LSTM i GRU mają bramki: co zapomnieć, co dopisać. {{pojecie-bramki-lstm|bramki LSTM}}"
  },
  "kiedy": {
    "tak": "dane to ciągi, w których liczy się kolejność; ciągi mają różną długość (teksty); ważne rzeczy mogą być daleko od siebie w ciągu.",
    "nie": "zwykła tabela bez kolejności; długie teksty i dużo danych — dziś częściej Transformer; prognoza jednego szeregu — najpierw sprawdź prostsze modele (ARIMA, model na ostatnich wartościach)."
  },
  "pokretla": {
    "intro": "",
    "tytul": "4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)",
    "lista": [
      "{{sp-units|units}} — ile liczb ma pamięć. Za mało → sieć nie zapamięta wzoru; więcej → więcej wag. Przy units=1 LSTM ma test 0,800, przy 4 już 1,000.",
      "{{sp-return-sequences|return_sequences}} — <code>False</code>: wynik tylko po ostatnim kroku (dalej Dense). <code>True</code>: wynik po każdym kroku — tylko gdy dalej stoi druga warstwa rekurencyjna.",
      "rodzaj warstwy: {{metoda-ml-lstm|LSTM}} (3 bramki), {{metoda-ml-gru|GRU}} (2 bramki, mniej wag), {{metoda-ml-simplernn|SimpleRNN}} (bez bramek). {{metoda-ml-bidirectional|Bidirectional}} czyta ciąg w obie strony."
    ]
  },
  "suwak": {
    "typ": "siatka",
    "etyk": "POKRĘĆ: warstwa × units → TRENING vs TEST (PRAWDZIWE WYNIKI, GÓRKA CZY DOŁEK)",
    "leg": "Te same dane i ta sama sieć co w haśle {{metoda-ml-lstm|LSTM}}: 600 ciągów po 40 pomiarów z szumem (górka = 0, dołek = 1), warstwa → Dense(1), 30 epok. Wyniki policzył wcześniej Keras 3.15.1 (TensorFlow 2.21.0). Słupki od 0,40 do 1,00.",
    "par": [
      {
        "n": "warstwa",
        "w": [
          "LSTM",
          "GRU",
          "SimpleRNN"
        ],
        "start": 0,
        "przyciski": true
      },
      {
        "n": "units",
        "w": [
          "1",
          "4",
          "16",
          "64"
        ],
        "start": 2,
        "pod": "(ile liczb pamięci)"
      }
    ],
    "miary": [
      {
        "n": "trening",
        "kolor": "#3d6a8a",
        "skala": [
          0.4,
          1.0
        ],
        "d": 3
      },
      {
        "n": "test",
        "kolor": "#3f7a52",
        "skala": [
          0.4,
          1.0
        ],
        "d": 3
      }
    ],
    "info": [
      "wag w sieci"
    ],
    "mapa": 1,
    "w": {
      "0.0": {
        "m": [
          0.793,
          0.8
        ],
        "i": [
          14
        ],
        "c": "Cała pamięć to jedna liczba. LSTM ma jeszcze drugą, ukrytą pamięć i bramki: test 0,800 — nieźle jak na 14 wag."
      },
      "0.1": {
        "m": [
          1.0,
          1.0
        ],
        "i": [
          101
        ],
        "c": "Już 4 liczby pamięci wystarczą: trening i test 1,000. Te dane są proste — górkę od dołka odróżnia kierunek zmian."
      },
      "0.2": {
        "m": [
          1.0,
          1.0
        ],
        "i": [
          1169
        ],
        "c": "Ustawienie z hasła: LSTM(16), 1169 wag, trening i test 1,000. Pamięci więcej, niż trzeba, ale bez szkody."
      },
      "0.3": {
        "m": [
          1.0,
          1.0
        ],
        "i": [
          16961
        ],
        "c": "64 liczby pamięci: wynik ten sam (1,000), a wag 16961 — ponad 14 razy więcej niż przy 16. Większa sieć nic tu nie daje."
      },
      "1.0": {
        "m": [
          0.707,
          0.7
        ],
        "i": [
          14
        ],
        "c": "GRU z jedną liczbą pamięci: test 0,700. GRU nie ma drugiej, ukrytej pamięci LSTM, więc przy tak małej pamięci wypada słabiej."
      },
      "1.1": {
        "m": [
          1.0,
          1.0
        ],
        "i": [
          89
        ],
        "c": "GRU(4): test 1,000 przy 89 wagach. GRU ma 2 bramki zamiast 3, więc mniej wag niż LSTM(4) (101)."
      },
      "1.2": {
        "m": [
          1.0,
          1.0
        ],
        "i": [
          929
        ],
        "c": "GRU(16): test 1,000, 929 wag zamiast 1169 w LSTM(16). Ten sam wynik taniej."
      },
      "1.3": {
        "m": [
          1.0,
          1.0
        ],
        "i": [
          12929
        ],
        "c": "GRU(64): test 1,000 i 12929 wag. Więcej nie znaczy lepiej."
      },
      "2.0": {
        "m": [
          0.404,
          0.453
        ],
        "i": [
          5
        ],
        "c": "SimpleRNN bez bramek i z jedną liczbą pamięci: test 0,453 — sieć zgaduje. Bramki pomagają, gdy pamięci jest mało."
      },
      "2.1": {
        "m": [
          1.0,
          1.0
        ],
        "i": [
          29
        ],
        "c": "SimpleRNN(4): test 1,000 przy 29 wagach. Na krótkich ciągach (40 kroków) bramki nie są potrzebne."
      },
      "2.2": {
        "m": [
          1.0,
          1.0
        ],
        "i": [
          305
        ],
        "c": "SimpleRNN(16): test 1,000, tylko 305 wag. Na prostych, krótkich ciągach najprostsza warstwa wystarcza."
      },
      "2.3": {
        "m": [
          1.0,
          1.0
        ],
        "i": [
          4289
        ],
        "c": "SimpleRNN(64): test 1,000, 4289 wag. Przy długich ciągach bez bramek łatwo gubi początek — wtedy LSTM albo GRU."
      }
    }
  },
  "czytanie": "<code>evaluate</code> daje accuracy: 1,000 = wszystkie 150 ciągów testu dobrze. Na tak prostych danych to nie cud, tylko łatwe zadanie.<br>Wag w LSTM(16): 4 · (16 · 1 + 16 · 16 + 16) = <b>1152</b>, do tego Dense(1): 17 → razem 1169. GRU(16) ma 929, SimpleRNN(16) — 305. {{metoda-ml-summary|model.summary()}}<br>Wejście ma 3 osie: (ciągi, kroki, cechy). Jedna liczba na krok to <code>X[:, :, None]</code> → (600, 40, 1).",
  "pulapki": [
    "<b>X bez osi cech.</b> Ciągi jako (600, 40) dają błąd „expected ndim=3, found ndim=2”. Warstwa rekurencyjna chce (ciągi, kroki, cechy): dopisz oś <code>X[:, :, None]</code>.",
    "<b>batch_first w PyTorch.</b> <code>nn.LSTM</code> bez <code>batch_first=True</code> bierze 600 ciągów za 600 kroków. Błędu nie ma, a test spada do 0,487 — zgadywanie. {{metoda-ml-nn-lstm|nn.LSTM}} {{sp-batch-first|batch_first}}",
    "<b>Sygnał na początku długiego ciągu.</b> LSTM(8) czyta 60 kroków, a ważne jest tylko pierwszych 5. Test 0,607 — sygnał się rozmywa. {{metoda-ml-bidirectional|Bidirectional(LSTM(8))}} czyta też od końca: 1,000."
  ],
  "kod": "import numpy as np\nfrom sklearn.model_selection import train_test_split\nimport keras\nfrom keras import layers\n\n# 600 ciągów po 40 pomiarów: górka (0) albo dołek (1) + szum\nlos = np.random.default_rng(0)\nt = np.linspace(0, 1, 40)\nszczyt = los.uniform(0.25, 0.75, size=600)   # gdzie jest szczyt\ny = los.integers(0, 2, size=600)   # 0 = górka, 1 = dołek\nfala = 1 - 2 * np.abs(t - szczyt[:, None])\nX = np.where(y[:, None] == 0, fala, -fala)\nX = X + los.normal(0, 0.3, size=X.shape)\nX = X[:, :, None]   # osie: (ciągi, kroki, cechy)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\n\nkeras.utils.set_random_seed(0)   # te same liczby przy każdym uruchomieniu\nmodel = keras.Sequential([\n    keras.Input(shape=X.shape[1:]),\n    layers.LSTM(units=16, return_sequences=False),\n    layers.Dense(1, activation=\"sigmoid\"),\n])\nmodel.compile(\n    optimizer=\"adam\", loss=\"binary_crossentropy\", metrics=[\"accuracy\"]\n)\nmodel.fit(X_train, y_train, epochs=30, verbose=0)\n\ntr = model.evaluate(X_train, y_train, verbose=0)[1]\nte = model.evaluate(X_test, y_test, verbose=0)[1]\nprint(f\"wag: {model.count_params()}   trening: {tr:.3f}   test: {te:.3f}\")",
  "wynik": "wag: 1169   trening: 1.000   test: 1.000",
  "klasy": [
    "LSTM",
    "GRU",
    "SimpleRNN",
    "nn.LSTM",
    "Bidirectional",
    "Embedding",
    "Conv1D",
    "imdb"
  ],
  "sciezka": {
    "pojecie": "pojecie-rnn",
    "haslo": "metoda-ml-lstm"
  },
  "potem": [
    "<b>Czy prostszy model nie wystarczy?</b> Na ciągach liczb porównaj z {{metoda-ml-arima|ARIMA}}. Na tekstach — z {{metoda-ml-tfidf-vectorizer|TF-IDF}} i regresją logistyczną.",
    "<b>Czy ważne rzeczy są na początku ciągu?</b> Sprawdź {{metoda-ml-bidirectional|Bidirectional}} — czyta ciąg także od końca.",
    "<b>Czy nie uczy się na pamięć?</b> Narysuj loss i val_loss ({{metoda-ml-history|history.history}}) i użyj {{metoda-ml-early-stopping|EarlyStopping}}.",
    "<b>Długie teksty?</b> Warstwa uwagi patrzy na wszystkie słowa naraz — {{w:karta/transformer|karta: Transformer i uwaga}}."
  ],
  "hasla": [
    [
      "metoda-ml-lstm",
      "LSTM",
      "warstwa z pamięcią i bramkami — pokrętła warstwa i units"
    ],
    [
      "metoda-ml-gru",
      "GRU",
      "lżejsza: dwie bramki zamiast trzech"
    ],
    [
      "metoda-ml-simplernn",
      "SimpleRNN",
      "najprostsza, bez bramek"
    ],
    [
      "metoda-ml-nn-lstm",
      "nn.LSTM",
      "LSTM w PyTorch — batch_first i wynik po ostatnim kroku"
    ],
    [
      "metoda-ml-bidirectional",
      "Bidirectional",
      "czytanie ciągu w obie strony"
    ],
    [
      "metoda-ml-embedding",
      "Embedding",
      "numer słowa → wektor liczb"
    ],
    [
      "metoda-ml-conv1d",
      "Conv1D",
      "filtr przesuwany wzdłuż ciągu"
    ],
    [
      "metoda-ml-imdb",
      "imdb.load_data",
      "recenzje filmów jako numery słów"
    ],
    [
      "sp-return-sequences",
      "return_sequences",
      "wynik po każdym kroku czy po ostatnim (Słownik parametrów)"
    ],
    [
      "sp-hidden-size",
      "hidden_size",
      "wielkość pamięci w nn.LSTM (Słownik parametrów)"
    ],
    [
      "sp-batch-first",
      "batch_first",
      "kolejność osi w PyTorch (Słownik parametrów)"
    ],
    [
      "sp-maxlen",
      "maxlen",
      "do ilu słów przyciąć i dopełnić tekst (Słownik parametrów)"
    ]
  ],
  "porownaj": {
    "etyk": "8 · PORÓWNAJ Z (GÓRKA CZY DOŁEK, TEN SAM PODZIAŁ, TEST)",
    "kol": [
      "model",
      "wag",
      "test",
      "co z tego wynika"
    ],
    "wyroznij": 0,
    "wiersze": [
      [
        "LSTM(16)",
        "1169",
        "1,000",
        "ustawienie z hasła"
      ],
      [
        "GRU(16)",
        "929",
        "1,000",
        "ten sam wynik, o 1/5 mniej wag"
      ],
      [
        "SimpleRNN(16)",
        "305",
        "1,000",
        "na krótkich ciągach bramki nie są potrzebne"
      ],
      [
        "LSTM(1)",
        "14",
        "0,800",
        "mało pamięci, ale bramki ratują wynik"
      ],
      [
        "SimpleRNN(1)",
        "5",
        "0,453",
        "bez bramek i z jedną liczbą — zgaduje"
      ]
    ],
    "linki": "{{w:karta/transformer|karta: Transformer i uwaga}} {{w:karta/cnn|karta: Sieć konwolucyjna}} {{metoda-ml-lstm|Leksykon: LSTM}} {{metoda-ml-conv1d|Conv1D — filtr wzdłuż ciągu}} {{metoda-ml-embedding|Embedding}} {{pojecie-embedding|embedding}} {{pojecie-stacked-rnn|warstwy jedna na drugiej}}"
  },
  "warsztat": false
},
{
  "id": "transformer",
  "nazwa": "Transformer i uwaga (BERT)",
  "rodzaj": "tekst → kategoria / wektor",
  "gotowa": true,
  "haslo": "metoda-ml-multiheadattention",
  "znaczki": [
    "MultiHeadAttention · BERT · Hugging Face",
    "teksty"
  ],
  "lead": "Sieć, w której każde słowo „patrzy” na wszystkie inne słowa zdania naraz i bierze od nich to, co ważne. Na tym zbudowany jest BERT i duże modele językowe.",
  "doCzego": "Rozumie <b>tekst</b>: ocenia opinię, znajduje nazwy osób i miejsc, zgaduje zakryte słowo. Zwykle nie uczysz go od zera — bierzesz gotowy model z Hugging Face i najwyżej go <b>douczasz</b> na swoich danych. {{pojecie-transformer|Transformer}} {{pojecie-bert|BERT}} {{pojecie-fine-tuning|fine-tuning}}",
  "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><text x=\"165\" y=\"14\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">na kogo patrzy słowo „kot”? (wagi uwagi, suma = 1)</text><rect x=\"22\" y=\"34.0\" width=\"40\" height=\"72.0\" rx=\"3\" fill=\"#3d6a8a\"/><text x=\"42\" y=\"29.0\" font-size=\"10\" fill=\"#2e2f37\" text-anchor=\"middle\" font-family=\"monospace\">0.33</text><text x=\"42\" y=\"121\" font-size=\"10.5\" fill=\"#c62f22\" text-anchor=\"middle\">kot</text><rect x=\"84\" y=\"79.8\" width=\"40\" height=\"26.2\" rx=\"3\" fill=\"#c9b88a\"/><text x=\"104\" y=\"74.8\" font-size=\"10\" fill=\"#2e2f37\" text-anchor=\"middle\" font-family=\"monospace\">0.12</text><text x=\"104\" y=\"121\" font-size=\"10.5\" fill=\"#2e2f37\" text-anchor=\"middle\">pije</text><rect x=\"146\" y=\"79.8\" width=\"40\" height=\"26.2\" rx=\"3\" fill=\"#c9b88a\"/><text x=\"166\" y=\"74.8\" font-size=\"10\" fill=\"#2e2f37\" text-anchor=\"middle\" font-family=\"monospace\">0.12</text><text x=\"166\" y=\"121\" font-size=\"10.5\" fill=\"#2e2f37\" text-anchor=\"middle\">mleko</text><rect x=\"208\" y=\"40.5\" width=\"40\" height=\"65.5\" rx=\"3\" fill=\"#3d6a8a\"/><text x=\"228\" y=\"35.5\" font-size=\"10\" fill=\"#2e2f37\" text-anchor=\"middle\" font-family=\"monospace\">0.30</text><text x=\"228\" y=\"121\" font-size=\"10.5\" fill=\"#2e2f37\" text-anchor=\"middle\">pies</text><rect x=\"270\" y=\"79.8\" width=\"40\" height=\"26.2\" rx=\"3\" fill=\"#c9b88a\"/><text x=\"290\" y=\"74.8\" font-size=\"10\" fill=\"#2e2f37\" text-anchor=\"middle\" font-family=\"monospace\">0.12</text><text x=\"290\" y=\"121\" font-size=\"10.5\" fill=\"#2e2f37\" text-anchor=\"middle\">śpi</text><line x1=\"15\" y1=\"106\" x2=\"320\" y2=\"106\" stroke=\"#8a6d2f\"/><text x=\"165\" y=\"135\" font-size=\"9\" fill=\"#5b5346\" text-anchor=\"middle\">nowe „kot” = 0,33 · kot + 0,12 · pije + … + 0,12 · śpi</text></svg>",
    "leg": "Słowo „kot” pyta: kto jest dla mnie ważny? Iloczyn z każdym słowem, potem softmax daje wagi o sumie 1. Nowe „kot” to suma słów razy wagi. Prawdziwe liczby z hasła {{metoda-ml-uwaga-recznie|uwaga krok po kroku}}."
  },
  "kiedy": {
    "tak": "tekst, w którym liczy się kontekst i kolejność słów; jest gotowy model dla Twojego języka i zadania; możesz poczekać na obliczenia albo masz GPU.",
    "nie": "mało tekstów i proste słowa-klucze — TF-IDF z regresją logistyczną bywa wystarczający i dużo szybszy; tekst po polsku, a model zna tylko angielski; brak miejsca na model (BERT to ok. 440 MB)."
  },
  "pokretla": {
    "intro": "",
    "tytul": "4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)",
    "lista": [
      "{{sp-num-heads|num_heads}} — ile „głów” uwagi patrzy naraz, każda na coś innego. Więcej → więcej wag; na prostym zadaniu 1 głowa wystarcza.",
      "{{sp-key-dim|key_dim}} — ile liczb ma pytanie i klucz w każdej głowie. Więcej → dokładniejsze porównanie słów, ale więcej wag.",
      "przy douczaniu BERT: {{sp-learning-rate|learning_rate}} (zwykle 2e-5 do 5e-5) i {{sp-num-train-epochs|num_train_epochs}} (zwykle 2–4). {{metoda-ml-hf-trainer|Trainer}}"
    ]
  },
  "suwak": {
    "typ": "siatka",
    "etyk": "POKRĘĆ: num_heads × pozycje słów → TRENING vs TEST (PRAWDZIWE WYNIKI, OPINIE Z „NIE”)",
    "leg": "Te same dane i ta sama sieć co w haśle {{metoda-ml-multiheadattention|MultiHeadAttention}}: 3000 krótkich opinii, w których „nie” tuż przed słowem oceny odwraca ocenę, podział random_state=0, 80 epok. Wyniki policzył wcześniej Keras 3.15.1 (TensorFlow 2.21.0). Słupki od 0,60 do 1,00.",
    "par": [
      {
        "n": "num_heads",
        "w": [
          "1",
          "2",
          "4"
        ],
        "start": 1,
        "pod": "(ile głów uwagi)"
      },
      {
        "n": "do uwagi wchodzą",
        "w": [
          "słowa + pozycje",
          "same słowa"
        ],
        "start": 0,
        "przyciski": true
      }
    ],
    "miary": [
      {
        "n": "trening",
        "kolor": "#3d6a8a",
        "skala": [
          0.6,
          1.0
        ],
        "d": 3
      },
      {
        "n": "test",
        "kolor": "#3f7a52",
        "skala": [
          0.6,
          1.0
        ],
        "d": 3
      }
    ],
    "info": [
      "wag w sieci"
    ],
    "mapa": 1,
    "w": {
      "0.0": {
        "m": [
          1.0,
          1.0
        ],
        "i": [
          1889
        ],
        "c": "1 głowa, słowa z numerami miejsc: trening i test 1,000. Na tym zadaniu jedna głowa wystarcza."
      },
      "0.1": {
        "m": [
          0.78,
          0.735
        ],
        "i": [
          1889
        ],
        "c": "Bez pozycji uwaga nie zna kolejności: zdanie to dla niej worek słów. Nie odróżni „nie dobry” od „dobry … nie”. Test 0,735."
      },
      "1.0": {
        "m": [
          1.0,
          1.0
        ],
        "i": [
          2961
        ],
        "c": "Ustawienie z hasła: 2 głowy, słowa + pozycje, 2961 wag. Trening i test 1,000."
      },
      "1.1": {
        "m": [
          0.769,
          0.748
        ],
        "i": [
          2961
        ],
        "c": "Te same 2 głowy bez pozycji: test 0,748. Więcej głów nie zastąpi informacji o kolejności."
      },
      "2.0": {
        "m": [
          1.0,
          1.0
        ],
        "i": [
          5105
        ],
        "c": "4 głowy: wynik ten sam (1,000), a wag 5105 — prawie 2 razy więcej niż przy 2 głowach."
      },
      "2.1": {
        "m": [
          0.783,
          0.739
        ],
        "i": [
          5105
        ],
        "c": "4 głowy bez pozycji: test 0,739. Problemem nie jest za mało głów, tylko brak numeru miejsca słowa."
      }
    }
  },
  "czytanie": "<code>return_attention_scores=True</code> oddaje wagi uwagi: dla każdego słowa liczby o sumie 1 — kto na kogo patrzy.<br>BERT zamienia każde słowo na <b>768</b> liczb zależnych od zdania. „bank” przy rzece i „bank” przy pieniądzach mają podobieństwo tylko <b>0,48</b>; przed warstwami uwagi — 0,97. {{metoda-ml-bert|BERT}} {{pojecie-embeddingi-kontekstowe|embeddingi kontekstowe}}<br>Gotowy model oddaje etykietę z pewnością, np. POSITIVE 0,9999 dla „This pizza was absolutely delicious!”. {{metoda-ml-hf-pipeline|pipeline}}",
  "pulapki": [
    "<b>Uwaga bez pozycji.</b> Bez embeddingu pozycji test spada z 1,000 do 0,748: uwaga nie wie, czy „nie” stoi przed słowem oceny, czy dalej. Transformery zawsze dodają numer miejsca słowa.",
    "<b>Tekst w obcym dla modelu języku.</b> Angielski model ocenia „Ta pizza jest bardzo smaczna!” jako NEGATIVE z pewnością 0,90. Odpowiedź zła, a pewność wysoka. {{metoda-ml-hf-pipeline|pipeline}}",
    "<b>Za duży krok przy douczaniu.</b> Trainer z <code>learning_rate=0.01</code>: strata skacze do 3–5, accuracy 0,42 — gorzej niż rzut monetą. Z 5e-5: 1,00. {{metoda-ml-hf-trainer|Trainer}}"
  ],
  "kod": "import numpy as np\nfrom sklearn.model_selection import train_test_split\nimport keras\nfrom keras import layers\n\n# 3000 opinii: „nie” tuż przed słowem oceny odwraca ocenę,\n# „nie” dalej w zdaniu to zmyłka\nlos = np.random.default_rng(0)\ninne = [\n    \"produkt\", \"dostawa\", \"obsługa\", \"cena\", \"jakość\", \"był\", \"jest\", \"bardzo\",\n    \"sklep\", \"całkiem\",\n]\nzdania, y = [], []\nfor i in range(3000):\n    z = list(los.choice(inne, size=los.integers(5, 9)))\n    dobra = los.integers(0, 2)\n    zaprzecz = los.integers(0, 2)\n    k = los.integers(1, len(z))\n    z.insert(k, \"dobry\" if dobra else \"słaby\")\n    if zaprzecz:\n        z.insert(k, \"nie\")\n    if los.random() < 0.5:\n        z.insert(k + 2 + zaprzecz, \"nie\")   # zmyłka: „nie” po słowie oceny\n    zdania.append(z)\n    y.append(1 - dobra if zaprzecz else dobra)   # „nie dobry” = zła\ny = np.array(y)\n\n# słowo → numer (0 zostaje na dopełnienie)\nslownik = {s: i + 1 for i, s in enumerate(inne + [\"dobry\", \"słaby\", \"nie\"])}\nciagi = [[slownik[s] for s in z] for z in zdania]\nX = keras.utils.pad_sequences(ciagi, maxlen=12)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\n\nkeras.utils.set_random_seed(0)   # te same liczby przy każdym uruchomieniu\nwejscie = keras.Input(shape=(12,))\nslowa = layers.Embedding(len(slownik) + 1, 16)(wejscie)\npozycje = layers.Embedding(12, 16)(np.arange(12))   # pozycja: 0, 1, 2…\nx = slowa + pozycje\nuwaga = layers.MultiHeadAttention(num_heads=2, key_dim=16)\na, wagi = uwaga(x, x, return_attention_scores=True)\nx = x + a\nx = layers.Dense(32, activation=\"relu\")(x)   # każde słowo osobno\nx = layers.GlobalMaxPooling1D()(x)\nwyjscie = layers.Dense(1, activation=\"sigmoid\")(x)\nmodel = keras.Model(wejscie, wyjscie)\npodglad = keras.Model(wejscie, wagi)   # wagi → wykres\nmodel.compile(\n    optimizer=keras.optimizers.Adam(0.005),\n    loss=\"binary_crossentropy\",\n    metrics=[\"accuracy\"],\n)\nmodel.fit(X_train, y_train, epochs=80, verbose=0)\n\ntr = model.evaluate(X_train, y_train, verbose=0)[1]\nte = model.evaluate(X_test, y_test, verbose=0)[1]\nprint(f\"wag: {model.count_params()}   trening: {tr:.3f}   test: {te:.3f}\")",
  "wynik": "wag: 2961   trening: 1.000   test: 1.000",
  "klasy": [
    "MultiHeadAttention",
    "LayerNormalization",
    "LayerNorm",
    "AutoTokenizer",
    "BERT",
    "AutoModel",
    "AutoModelForMaskedLM",
    "Trainer",
    "TrainingArguments",
    "AutoModelForSequenceClassification"
  ],
  "sciezka": {
    "pojecie": "pojecie-transformer",
    "haslo": "metoda-ml-multiheadattention"
  },
  "potem": [
    "<b>Czy prostszy model nie wystarczy?</b> Porównaj z {{metoda-ml-tfidf-vectorizer|TF-IDF}} i regresją logistyczną. Bywa, że różnica jest mała, a liczenie dużo krótsze.",
    "<b>Jak model tnie Twój tekst?</b> Obejrzyj tokeny ({{metoda-ml-hf-autotokenizer|AutoTokenizer}}): czy zdania nie są ucinane przez <code>max_length</code>.",
    "<b>Na co patrzy?</b> Wypisz wagi uwagi (<code>output_attentions=True</code>) i sprawdź, czy słowo patrzy na sensownych sąsiadów. {{metoda-ml-bert|BERT}}",
    "<b>Czy douczanie się udało?</b> Patrz na eval_loss po każdej epoce i na accuracy na osobnym teście. {{metoda-ml-hf-trainer|Trainer}} {{metoda-ml-hf-dataset|Dataset}}"
  ],
  "hasla": [
    [
      "metoda-ml-multiheadattention",
      "MultiHeadAttention",
      "warstwa uwagi — pokrętła num_heads i pozycje słów"
    ],
    [
      "metoda-ml-uwaga-recznie",
      "uwaga krok po kroku",
      "matmul → softmax → suma, liczone ręcznie"
    ],
    [
      "metoda-ml-layernorm",
      "LayerNormalization",
      "normalizacja każdego słowa osobno"
    ],
    [
      "metoda-ml-hf-pipeline",
      "pipeline",
      "gotowy model Hugging Face w jednej linijce"
    ],
    [
      "metoda-ml-hf-autotokenizer",
      "AutoTokenizer",
      "tekst → tokeny i numery"
    ],
    [
      "metoda-ml-bert",
      "BERT (AutoModel)",
      "wektor słowa zależny od zdania"
    ],
    [
      "metoda-ml-bert-mlm",
      "AutoModelForMaskedLM",
      "BERT zgaduje zakryte słowo [MASK]"
    ],
    [
      "metoda-ml-hf-dataset",
      "Dataset.from_dict",
      "teksty i etykiety jako tabela dla modelu"
    ],
    [
      "metoda-ml-hf-trainer",
      "Trainer",
      "douczanie BERT do własnych klas"
    ],
    [
      "sp-num-heads",
      "num_heads",
      "ile głów uwagi (Słownik parametrów)"
    ],
    [
      "sp-key-dim",
      "key_dim",
      "ile liczb ma pytanie i klucz (Słownik parametrów)"
    ]
  ],
  "porownaj": {
    "etyk": "8 · PORÓWNAJ Z (OPINIE Z „NIE”, TEN SAM PODZIAŁ, TEST)",
    "kol": [
      "model",
      "wag",
      "test",
      "co z tego wynika"
    ],
    "wyroznij": 0,
    "wiersze": [
      [
        "Uwaga: 2 głowy, słowa + pozycje",
        "2961",
        "1,000",
        "każde słowo widzi sąsiadów i ich miejsca"
      ],
      [
        "Uwaga: 1 głowa, słowa + pozycje",
        "1889",
        "1,000",
        "proste zadanie — jedna głowa wystarcza"
      ],
      [
        "Uwaga bez pozycji (2 głowy)",
        "2961",
        "0,748",
        "worek słów: kolejność ginie"
      ],
      [
        "Wynik uwagi wyrzucony: słowa osobno → Dense",
        "801",
        "0,743",
        "słowo nie widzi „nie” obok siebie"
      ]
    ],
    "linki": "{{w:karta/rnn|karta: Sieć rekurencyjna}} {{metoda-ml-multiheadattention|Leksykon: MultiHeadAttention}} {{metoda-ml-uwaga-recznie|uwaga krok po kroku}} {{metoda-ml-layernorm|LayerNormalization}} {{metoda-ml-bert-mlm|BERT zgaduje [MASK]}} {{pojecie-tokenizacja|tokenizacja}}"
  },
  "warsztat": false
},
{
  "id": "autoenkoder",
  "nazwa": "Autoenkoder",
  "rodzaj": "anomalie",
  "gotowa": true,
  "haslo": "metoda-ml-autoenkoder",
  "znaczki": [
    "autoencoder · Keras",
    "anomalie"
  ],
  "lead": "Sieć, która dostaje wiersz i ma oddać ten sam wiersz — ale po drodze musi go ścisnąć przez wąskie gardło. Czego nie umie odtworzyć, to podejrzane.",
  "doCzego": "Szuka <b>anomalii</b> bez etykiet: uczy się tylko na zwykłych danych, a wiersze, które odtwarza źle, zgłasza jako alarm. Łapie nietypowe <b>połączenia</b> cech, nawet gdy każda liczba osobno wygląda zwyczajnie. {{pojecie-autoenkoder|autoenkoder}} {{pojecie-blad-rekonstrukcji|błąd rekonstrukcji}}",
  "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><polygon points=\"48,28 132,56 132,84 48,112\" fill=\"#8a6d2f\" opacity=\".3\"/><polygon points=\"168,56 252,28 252,112 168,84\" fill=\"#8a6d2f\" opacity=\".3\"/><circle cx=\"28\" cy=\"40\" r=\"10\" fill=\"#3d6a8a\"/><circle cx=\"276\" cy=\"40\" r=\"10\" fill=\"#3f7a52\"/><circle cx=\"28\" cy=\"70\" r=\"10\" fill=\"#3d6a8a\"/><circle cx=\"276\" cy=\"70\" r=\"10\" fill=\"#3f7a52\"/><circle cx=\"28\" cy=\"100\" r=\"10\" fill=\"#3d6a8a\"/><circle cx=\"276\" cy=\"100\" r=\"10\" fill=\"#3f7a52\"/><circle cx=\"150\" cy=\"58\" r=\"10\" fill=\"#c62f22\"/><circle cx=\"150\" cy=\"82\" r=\"10\" fill=\"#c62f22\"/><text x=\"90\" y=\"18\" font-size=\"10\" fill=\"#8a6d2f\" text-anchor=\"middle\">koder</text><text x=\"210\" y=\"18\" font-size=\"10\" fill=\"#8a6d2f\" text-anchor=\"middle\">dekoder</text><text x=\"28\" y=\"130\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">wiersz</text><text x=\"150\" y=\"130\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">gardło: 2 liczby</text><text x=\"285\" y=\"130\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">odtworzony</text><text x=\"305\" y=\"74\" font-size=\"13\" fill=\"#2e2f37\" text-anchor=\"middle\">≈?</text></svg>",
    "leg": "Koder ściska 3 liczby do 2, dekoder odtwarza z nich 3. Błąd rekonstrukcji = średni kwadrat różnicy wejścia i wyjścia. Zwykły wiersz wraca prawie taki sam, awaria — zniekształcona. Próg ustawiasz na zwykłych danych."
  },
  "kiedy": {
    "tak": "masz dużo zwykłych danych i prawie żadnych przykładów awarii; anomalia to dziwne połączenie wielu cech; cechy są liczbami (po skalowaniu).",
    "nie": "masz etykiety awarii — wtedy zwykły klasyfikator; anomalia to po prostu bardzo duża liczba w jednej kolumnie — wystarczy prosty próg albo IsolationForest; za mało danych, żeby nauczyć sieć."
  },
  "pokretla": {
    "intro": "",
    "tytul": "4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)",
    "lista": [
      "{{sp-bottleneck|bottleneck}} — ile liczb w wąskim gardle. Ma być mniej niż kolumn, ale nie za mało: przy 1 zamiast 2 trafionych awarii jest 0 z 40.",
      "próg — który kwantyl błędu zwykłej pracy uznać za granicę (tu 0,99). Niższy → więcej trafień, ale i więcej fałszywych alarmów. Wybierasz go na osobnych zwykłych danych.",
      "{{sp-epochs|epochs}} — jak długo sieć się uczy. Po 5 epokach jeszcze nie umie odtwarzać zwykłej pracy: 0 z 40 trafionych. {{metoda-ml-history|history.history}}"
    ]
  },
  "suwak": {
    "typ": "siatka",
    "etyk": "POKRĘĆ: bottleneck × próg → PRECISION I RECALL (PRAWDZIWE WYNIKI, AWARIE MASZYNY)",
    "leg": "Te same dane i ta sama sieć co w haśle {{metoda-ml-autoenkoder|Autoenkoder}}: 3 czujniki, nauka na 1200 wierszach zwykłej pracy, próg z 300 kolejnych, 60 epok. Test: 200 zwykłych wierszy + 40 awarii. Wyniki policzył wcześniej Keras 3.15.1 (TensorFlow 2.21.0). Słupki od 0 do 1.",
    "par": [
      {
        "n": "bottleneck",
        "w": [
          "1",
          "2"
        ],
        "start": 1,
        "pod": "(liczb w gardle; dane mają 3 kolumny)"
      },
      {
        "n": "próg",
        "w": [
          "0,95",
          "0,99",
          "0,999"
        ],
        "start": 1,
        "pod": "(kwantyl błędu zwykłej pracy)"
      }
    ],
    "miary": [
      {
        "n": "precision",
        "kolor": "#3d6a8a",
        "skala": [
          0,
          1
        ],
        "d": 3
      },
      {
        "n": "recall",
        "kolor": "#3f7a52",
        "skala": [
          0,
          1
        ],
        "d": 3
      }
    ],
    "info": [
      "alarmów (na 240 wierszy testu)",
      "trafione awarie (z 40)"
    ],
    "mapa": 1,
    "w": {
      "0.0": {
        "m": [
          0.0,
          0.0
        ],
        "i": [
          9,
          0
        ],
        "c": "Gardło za wąskie: 1 liczba nie wystarcza, żeby odtworzyć nawet zwykłą pracę. 9 alarmów, ale żaden nie jest awarią."
      },
      "0.1": {
        "m": [
          0.0,
          0.0
        ],
        "i": [
          1,
          0
        ],
        "c": "Przy 1 liczbie w gardle błąd jest duży dla wszystkich, więc próg ląduje wysoko: 1 alarm, 0 trafionych awarii z 40."
      },
      "0.2": {
        "m": [
          0.0,
          0.0
        ],
        "i": [
          0,
          0
        ],
        "c": "Gardło 1 i najwyższy próg: zero alarmów. Model nie łapie żadnej z 40 awarii."
      },
      "1.0": {
        "m": [
          0.72,
          0.9
        ],
        "i": [
          50,
          36
        ],
        "c": "Niższy próg: 50 alarmów, 36 trafionych awarii. Recall 0,900, ale precision spada do 0,720 — 14 alarmów z 50 jest fałszywych."
      },
      "1.1": {
        "m": [
          0.921,
          0.875
        ],
        "i": [
          38,
          35
        ],
        "c": "Ustawienie z hasła: 38 alarmów, 35 z 40 awarii złapanych, tylko 3 fałszywe alarmy. Precision 0,921, recall 0,875."
      },
      "1.2": {
        "m": [
          1.0,
          0.85
        ],
        "i": [
          34,
          34
        ],
        "c": "Wysoki próg: każdy z 34 alarmów to prawdziwa awaria (precision 1,000), ale 6 awarii przechodzi bez alarmu."
      }
    }
  },
  "czytanie": "Dla każdego wiersza liczysz <b>błąd rekonstrukcji</b>: średni kwadrat różnicy wejścia i wyjścia sieci. Alarm = błąd większy niż próg.<br>Próg to kwantyl błędów na osobnych 300 wierszach zwykłej pracy: 0,99 = „tylko 1% zwykłych wierszy ma większy błąd”.<br>Wynik czytasz jak klasyfikator: {{metoda-ml-confusion-matrix-metryki-3|precision}} 0,921 (ile alarmów to awarie) i {{metoda-ml-confusion-matrix-metryki-4|recall}} 0,875 (ile awarii złapał). Etykiety są potrzebne tylko do tej oceny.",
  "pulapki": [
    "<b>Gardło za wąskie.</b> bottleneck=1 zamiast 2: trafione awarie 0 z 40 (było 35). Gardło ma być węższe niż dane, ale tak szerokie, żeby zwykłe wiersze wracały dobrze. {{sp-bottleneck|bottleneck}}",
    "<b>Sieć nienauczona.</b> Po 5 epokach zamiast 60: 0 z 40 awarii. Sieć źle odtwarza wszystko po równo. Zanim zaufasz progowi, sprawdź stratę w {{metoda-ml-history|historii uczenia}}.",
    "<b>Próg to decyzja, nie stała.</b> Próg 0,95 łapie 36 awarii, ale daje 50 alarmów (precision 0,720); 0,999 — 34 alarmy, wszystkie trafne. Wybieraj go na osobnych zwykłych danych, nigdy na teście."
  ],
  "kod": "import numpy as np\nimport keras\nfrom keras import layers\n\nrng = np.random.default_rng(0)\nobciazenie = rng.uniform(0, 1, 1700)\nszum = rng.normal(0, 0.03, (1700, 3))\nnormalne = np.column_stack([obciazenie, obciazenie**2, 1 - obciazenie]) + szum\ndziwne = rng.uniform(0, 1, (40, 3))   # awarie\nX_uczenie, X_prog = normalne[:1200], normalne[1200:1500]   # tylko zwykła praca\nX_test = np.vstack([normalne[1500:], dziwne])\ny_test = np.r_[np.zeros(200), np.ones(40)]   # 1 = awaria\n\nkeras.utils.set_random_seed(0)\n\n\ndef autoencoder(input_dim, bottleneck=2, hidden=8):\n    wejscie = keras.Input(shape=(input_dim,))\n    x = layers.Dense(hidden, activation=\"relu\")(wejscie)   # koder\n    x = layers.Dense(bottleneck, activation=\"relu\")(x)\n    x = layers.Dense(hidden, activation=\"relu\")(x)   # dekoder\n    wyjscie = layers.Dense(input_dim)(x)\n    model = keras.Model(wejscie, wyjscie)\n    model.compile(optimizer=\"adam\", loss=\"mse\")\n    return model\n\n\nmodel = autoencoder(input_dim=3, bottleneck=2)\nmodel.fit(X_uczenie, X_uczenie, epochs=60, batch_size=32, verbose=0)\n\n\ndef blad(X):   # błąd rekonstrukcji\n    return ((X - model.predict(X, verbose=0)) ** 2).mean(axis=1)\n\n\nprog = np.quantile(blad(X_prog), 0.99)\nbledy = blad(X_test)\nalarm = bledy > prog\ntrafione = (alarm & (y_test == 1)).sum()\nprecision = trafione / max(alarm.sum(), 1)\nrecall = trafione / 40\nprint(\"alarmów:\", alarm.sum(), \"| trafione awarie:\", trafione, \"z 40\")\nprint(\"precision:\", round(precision, 3), \"| recall:\", round(recall, 3))",
  "wynik": "alarmów: 38 | trafione awarie: 35 z 40\nprecision: 0.921 | recall: 0.875",
  "klasy": [
    "autoencoder",
    "bottleneck"
  ],
  "sciezka": {
    "pojecie": "pojecie-autoenkoder",
    "haslo": "metoda-ml-autoenkoder"
  },
  "potem": [
    "<b>Czy prostsza metoda nie wystarczy?</b> Porównaj z {{metoda-sklearn-narzedzia-leksykon-6|IsolationForest}} i {{metoda-ml-lof|LocalOutlierFactor}}. Autoenkoder wygrywa, gdy anomalia to dziwne połączenie wielu cech.",
    "<b>Czy cechy są w podobnej skali?</b> Bez skalowania błąd liczy się prawie tylko z kolumny o największych liczbach. Użyj {{metoda-ml-generalizacja-cv-leakage-api-2|StandardScaler}} albo {{metoda-ml-minmax|MinMaxScaler}}.",
    "<b>Ile kosztuje fałszywy alarm, a ile przeoczona awaria?</b> Od tego zależy próg. Policz {{pojecie-macierz-pomylek|macierz pomyłek}} dla kilku progów.",
    "<b>Czy sieć skończyła naukę?</b> Narysuj stratę po epokach i użyj {{metoda-ml-early-stopping|EarlyStopping}} na val_loss."
  ],
  "hasla": [
    [
      "metoda-ml-autoenkoder",
      "autoencoder",
      "anomalie po błędzie rekonstrukcji — pokrętła bottleneck, próg i epochs"
    ],
    [
      "sp-bottleneck",
      "bottleneck",
      "ile liczb w wąskim gardle (Słownik parametrów)"
    ],
    [
      "sp-hidden",
      "hidden",
      "ile neuronów w koderze i dekoderze (Słownik parametrów)"
    ],
    [
      "sp-latent-dim",
      "latent_dim",
      "długość wektora „ukrytego” (Słownik parametrów)"
    ]
  ],
  "porownaj": {
    "etyk": "8 · PORÓWNAJ USTAWIENIA (TE SAME DANE, TEST: 200 ZWYKŁYCH + 40 AWARII)",
    "kol": [
      "ustawienie",
      "alarmów",
      "trafione awarie",
      "precision",
      "co z tego wynika"
    ],
    "wyroznij": 0,
    "wiersze": [
      [
        "bottleneck 2, próg 0,99, 60 epok",
        "38",
        "35 z 40",
        "0,921",
        "ustawienie z hasła — mało fałszywych alarmów"
      ],
      [
        "próg 0,95",
        "50",
        "36 z 40",
        "0,720",
        "o 1 trafienie więcej, ale 14 fałszywych alarmów"
      ],
      [
        "próg 0,999",
        "34",
        "34 z 40",
        "1,000",
        "bez fałszywych alarmów, 6 awarii przeoczonych"
      ],
      [
        "bottleneck 1",
        "1",
        "0 z 40",
        "0,000",
        "gardło za wąskie — nic nie łapie"
      ],
      [
        "5 epok",
        "1",
        "0 z 40",
        "0,000",
        "sieć nienauczona — nic nie łapie"
      ]
    ],
    "linki": "{{w:karta/mlp|karta: Sieć MLP}} {{metoda-ml-autoenkoder|Leksykon: Autoenkoder}} {{metoda-sklearn-narzedzia-leksykon-6|IsolationForest}} {{metoda-ml-lof|LocalOutlierFactor}} {{pojecie-pipeline-anomalii|wykrywanie anomalii krok po kroku}}"
  },
  "warsztat": false
},
    // 17.12 karty 2.0 runda 2 — nowe-sklearn2
    {
      id: 'glosowanie', nazwa: 'Głosowanie i stacking', rodzaj: 'kategoria / liczba', gotowa: true, haslo: 'metoda-sklearn-narzedzia-leksykon-7',
      znaczki: ['VotingClassifier · VotingRegressor · StackingClassifier · StackingRegressor', 'kategoria / liczba'],
      lead: 'Kilka różnych modeli odpowiada na to samo pytanie, a wynik ustala komisja. Głosowanie liczy głosy, a stacking ma „sędziego”, który uczy się, komu ufać.',
      doCzego: 'Łączy <b>różne</b> modele (np. regresję logistyczną, kNN i drzewo) w jeden. <code>VotingClassifier</code> bierze większość głosów (<code>hard</code>) albo średnią szans (<code>soft</code>); <code>VotingRegressor</code> — średnią liczb. <code>StackingClassifier</code> i <code>StackingRegressor</code> uczą dodatkowy model-sędzię na odpowiedziach członków. Zysk bywa mały — często kilka tysięcznych. {{pojecie-ensemble|ensemble}}',
      jakMysli: { svg: '<svg viewBox="0 0 330 140" class="mlp-svg-mini"><rect x="8" y="12" width="92" height="30" rx="5" fill="#2e2f37"/><text x="54" y="25" font-size="10" fill="#f3d48a" text-anchor="middle" font-family="monospace">lr</text><text x="54" y="37" font-size="9" fill="#f3e6c4" text-anchor="middle">0,978</text><line x1="100" y1="27" x2="150" y2="40" stroke="#8a6d2f"/><line x1="100" y1="27" x2="150" y2="105" stroke="#8a6d2f" stroke-dasharray="3 3"/><rect x="8" y="54" width="92" height="30" rx="5" fill="#2e2f37"/><text x="54" y="67" font-size="10" fill="#f3d48a" text-anchor="middle" font-family="monospace">knn</text><text x="54" y="79" font-size="9" fill="#f3e6c4" text-anchor="middle">0,964</text><line x1="100" y1="69" x2="150" y2="40" stroke="#8a6d2f"/><line x1="100" y1="69" x2="150" y2="105" stroke="#8a6d2f" stroke-dasharray="3 3"/><rect x="8" y="96" width="92" height="30" rx="5" fill="#2e2f37"/><text x="54" y="109" font-size="10" fill="#f3d48a" text-anchor="middle" font-family="monospace">drzewo</text><text x="54" y="121" font-size="9" fill="#f3e6c4" text-anchor="middle">0,664</text><line x1="100" y1="111" x2="150" y2="40" stroke="#8a6d2f"/><line x1="100" y1="111" x2="150" y2="105" stroke="#8a6d2f" stroke-dasharray="3 3"/><rect x="150" y="22" width="110" height="36" rx="5" fill="#3f7a52"/><text x="205" y="37" font-size="10" fill="#fff" text-anchor="middle">głosowanie</text><text x="205" y="50" font-size="9" fill="#fff" text-anchor="middle">większość / średnia</text><rect x="150" y="87" width="110" height="36" rx="5" fill="#3d6a8a"/><text x="205" y="102" font-size="10" fill="#fff" text-anchor="middle">sędzia (stacking)</text><text x="205" y="115" font-size="9" fill="#fff" text-anchor="middle">uczy się, komu ufać</text><line x1="260" y1="40" x2="275" y2="40" stroke="#3f7a52" stroke-width="2"/><text x="278" y="37" font-size="10" fill="#3f7a52">hard 0,978</text><text x="278" y="49" font-size="10" fill="#3f7a52">soft 0,980</text><line x1="260" y1="105" x2="275" y2="105" stroke="#3d6a8a" stroke-width="2"/><text x="278" y="109" font-size="10" fill="#3d6a8a">0,982</text></svg>',
        leg: 'Prawdziwe wyniki na digits (test: 450 cyfr): lr 0,978, knn 0,964, słabe drzewo 0,664. Głosowanie hard daje 0,978, soft 0,980. Sędzia ze stackingu: 0,982 — nauczył się, że drzewu warto ufać mniej. {{sp-voting|voting}} {{sp-final-estimator|final_estimator}}' },
      kiedy: { tak: 'masz kilka dobrych, ale różnych modeli; liczy się każdy ułamek procenta (np. konkurs); modele mylą się w różnych miejscach.',
        nie: 'jeden model jest wyraźnie lepszy od reszty; decyzję trzeba prosto wyjaśnić; model ma działać szybko — stacking uczy każdego członka kilka razy.' },
      pokretla: { intro: '', tytul: '4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)', lista: [
        '{{sp-estimators|estimators}} — lista członków jako pary (nazwa, model). Najważniejsze pokrętło: komisja jest tak dobra, jak mocni i różni są jej członkowie. Słaby członek potrafi zaszkodzić.',
        '{{sp-voting|voting}} (VotingClassifier) — <code>"hard"</code>: każdy model ma jeden głos; <code>"soft"</code>: średnia szans z <code>predict_proba</code>. Soft bywa lepsze, ale każdy członek musi umieć podać szanse.',
        '{{sp-final-estimator|final_estimator}} (stacking) — model-sędzia; domyślnie regresja logistyczna (klasy) albo RidgeCV (liczby). {{sp-passthrough|passthrough=True}} — sędzia widzi też oryginalne cechy X.'] },
      suwak: { typ: 'siatka', etyk: 'POKRĘĆ: SKŁAD KOMISJI × SPOSÓB ŁĄCZENIA → TEST I WALIDACJA (PRAWDZIWE WYNIKI, DIGITS)', leg: 'Dane digits: 1797 cyfr, podział 75/25 (random_state=42, stratify=y). Członkowie: lr i knn ze StandardScaler, svc (SVC z probability=True), drzewo (max_depth=5), nb (GaussianNB). Stacking: sędzia LogisticRegression, cv=5. Walidacja krzyżowa: 5 foldów na treningu. Słupki od 0,85 do 1,00.',
        par: [{ n: 'komisja', w: ['3 mocne', '2 mocne + słabe drzewo', '2 słabe + kNN', 'wszystkie 5'], start: 1, przyciski: true },
          { n: 'łączenie', w: ['głosowanie hard', 'głosowanie soft', 'stacking'], start: 0, pod: '(voting="hard" / "soft" / StackingClassifier)' }],
        miary: [{ n: 'test', kolor: '#3f7a52', skala: [0.85, 1], d: 3 }, { n: 'walidacja krzyżowa', kolor: '#3d6a8a', skala: [0.85, 1], d: 3 }],
        info: ['najlepszy członek (test)', 'komisja − najlepszy członek'], mapa: 0,
        wektor: { n: 'TEST KAŻDEGO CZŁONKA I KOMISJI', max: 1, d: 3 },
        w: {"0.0": {"m": [0.978, 0.988], "i": ["svc 0,980", "−0,002"], "v": [0.978, 0.964, 0.98, 0.978], "ve": ["lr", "knn", "svc", "KOMISJA"], "c": "3 mocne, głosowanie hard: test <b>0,978</b>, walidacja krzyżowa na treningu 0,988. Komisja przegrywa z najlepszym członkiem (svc 0,980) o 0,002. Na 10 cyfrach testu mylą się co najmniej dwa z trzech modeli — tych komisja nie uratuje."}, "0.1": {"m": [0.978, 0.988], "i": ["svc 0,980", "−0,002"], "v": [0.978, 0.964, 0.98, 0.978], "ve": ["lr", "knn", "svc", "KOMISJA"], "c": "3 mocne, głosowanie soft: test <b>0,978</b>, walidacja krzyżowa na treningu 0,988. Komisja przegrywa z najlepszym członkiem (svc 0,980) o 0,002. Na 10 cyfrach testu mylą się co najmniej dwa z trzech modeli — tych komisja nie uratuje."}, "0.2": {"m": [0.978, 0.988], "i": ["svc 0,980", "−0,002"], "v": [0.978, 0.964, 0.98, 0.978], "ve": ["lr", "knn", "svc", "KOMISJA"], "c": "3 mocne, stacking: test <b>0,978</b>, walidacja krzyżowa na treningu 0,988. Komisja przegrywa z najlepszym członkiem (svc 0,980) o 0,002. Na 10 cyfrach testu mylą się co najmniej dwa z trzech modeli — tych komisja nie uratuje."}, "1.0": {"m": [0.978, 0.969], "i": ["lr 0,978", "+0,000"], "v": [0.978, 0.964, 0.664, 0.978], "ve": ["lr", "knn", "drzewo", "KOMISJA"], "c": "2 mocne + słabe drzewo, głosowanie hard: test <b>0,978</b>, walidacja krzyżowa na treningu 0,969. Remis z najlepszym członkiem (lr 0,978)."}, "1.1": {"m": [0.98, 0.978], "i": ["lr 0,978", "+0,002"], "v": [0.978, 0.964, 0.664, 0.98], "ve": ["lr", "knn", "drzewo", "KOMISJA"], "c": "2 mocne + słabe drzewo, głosowanie soft: test <b>0,980</b>, walidacja krzyżowa na treningu 0,978. Komisja wygrywa z najlepszym członkiem (lr 0,978) o 0,002."}, "1.2": {"m": [0.982, 0.985], "i": ["lr 0,978", "+0,004"], "v": [0.978, 0.964, 0.664, 0.982], "ve": ["lr", "knn", "drzewo", "KOMISJA"], "c": "2 mocne + słabe drzewo, stacking: test <b>0,982</b>, walidacja krzyżowa na treningu 0,985. Komisja wygrywa z najlepszym członkiem (lr 0,978) o 0,004."}, "2.0": {"m": [0.898, 0.891], "i": ["knn 0,964", "−0,067"], "v": [0.829, 0.664, 0.964, 0.898], "ve": ["nb", "drzewo", "knn", "KOMISJA"], "c": "2 słabe + kNN, głosowanie hard: test <b>0,898</b>, walidacja krzyżowa na treningu 0,891. Komisja przegrywa z najlepszym członkiem (knn 0,964) o 0,067. Dwa słabe głosy (nb, drzewo) często przegłosowują kNN — komisja jest gorsza od kNN w pojedynkę."}, "2.1": {"m": [0.896, 0.901], "i": ["knn 0,964", "−0,069"], "v": [0.829, 0.664, 0.964, 0.896], "ve": ["nb", "drzewo", "knn", "KOMISJA"], "c": "2 słabe + kNN, głosowanie soft: test <b>0,896</b>, walidacja krzyżowa na treningu 0,901. Komisja przegrywa z najlepszym członkiem (knn 0,964) o 0,069. Dwa słabe głosy (nb, drzewo) często przegłosowują kNN — komisja jest gorsza od kNN w pojedynkę."}, "2.2": {"m": [0.956, 0.975], "i": ["knn 0,964", "−0,009"], "v": [0.829, 0.664, 0.964, 0.956], "ve": ["nb", "drzewo", "knn", "KOMISJA"], "c": "2 słabe + kNN, stacking: test <b>0,956</b>, walidacja krzyżowa na treningu 0,975. Komisja przegrywa z najlepszym członkiem (knn 0,964) o 0,009. Sędzia (regresja logistyczna) nauczył się, że kNN jest najlepszy, i słucha go bardziej."}, "3.0": {"m": [0.976, 0.981], "i": ["svc 0,980", "−0,004"], "v": [0.978, 0.964, 0.98, 0.664, 0.829, 0.976], "ve": ["lr", "knn", "svc", "drzewo", "nb", "KOMISJA"], "c": "wszystkie 5, głosowanie hard: test <b>0,976</b>, walidacja krzyżowa na treningu 0,981. Komisja przegrywa z najlepszym członkiem (svc 0,980) o 0,004."}, "3.1": {"m": [0.973, 0.975], "i": ["svc 0,980", "−0,007"], "v": [0.978, 0.964, 0.98, 0.664, 0.829, 0.973], "ve": ["lr", "knn", "svc", "drzewo", "nb", "KOMISJA"], "c": "wszystkie 5, głosowanie soft: test <b>0,973</b>, walidacja krzyżowa na treningu 0,975. Komisja przegrywa z najlepszym członkiem (svc 0,980) o 0,007."}, "3.2": {"m": [0.982, 0.988], "i": ["svc 0,980", "+0,002"], "v": [0.978, 0.964, 0.98, 0.664, 0.829, 0.982], "ve": ["lr", "knn", "svc", "drzewo", "nb", "KOMISJA"], "c": "wszystkie 5, stacking: test <b>0,982</b>, walidacja krzyżowa na treningu 0,988. Komisja wygrywa z najlepszym członkiem (svc 0,980) o 0,002."}} },
      czytanie: '<code>score</code> komisji czytasz jak każdego klasyfikatora. Zawsze porównaj go z członkami: {{sa-named-estimators|named_estimators_}} daje każdego nauczonego członka po nazwie — tu lr 0,978, knn 0,964, drzewo 0,664.<br>W stackingu {{sa-final-estimator|final_estimator_}} to nauczony sędzia. Jego wagi mówią, komu ufa: suma wielkości wag dla lr 49,5, knn 55,9, drzewo tylko 30,3.<br>Zysk komisji to zwykle tysięczne: na digits najlepszy stacking ma 0,982, a sam svc 0,980.',
      pulapki: [
        '<b>Słabi członkowie mogą przegłosować mocnego.</b> Komisja nb (0,829) + drzewo (0,664) + kNN (0,964): głosowanie hard daje <b>0,898</b> — gorzej niż sam kNN. Stacking: 0,956, bo sędzia nauczył się, komu ufać.',
        '<b>voting="soft" psuje się dopiero przy predict.</b> Z <code>SVC()</code> bez <code>probability=True</code> fit przechodzi, a predict daje <code>AttributeError</code>: SVC nie ma predict_proba. {{sp-voting|voting}}',
        '<b>Stacking jest wolniejszy.</b> Każdego członka uczy kilka razy (domyślnie 5 foldów) i jeszcze raz na całości. W naszym pomiarze na digits: 0,14 s wobec 0,02 s dla głosowania.',
      ],
      kod: 'from sklearn.datasets import load_digits\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import VotingClassifier, StackingClassifier\n\nX, y = load_digits(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)\nmembers = [("lr", make_pipeline(StandardScaler(), LogisticRegression(max_iter=5000))),\n           ("knn", make_pipeline(StandardScaler(), KNeighborsClassifier())),\n           ("tree", DecisionTreeClassifier(max_depth=5, random_state=42))]\nfor model in [VotingClassifier(members, voting="soft"), StackingClassifier(members, final_estimator=LogisticRegression(max_iter=5000))]:\n    model.fit(X_train, y_train)\n    print(type(model).__name__, round(model.score(X_test, y_test), 3))',
      wynik: 'VotingClassifier 0.98\nStackingClassifier 0.982',
      klasy: ['VotingClassifier', 'VotingRegressor', 'StackingClassifier', 'StackingRegressor'],
      sciezka: { pojecie: 'pojecie-ensemble', haslo: 'metoda-sklearn-narzedzia-leksykon-7', zadanie: 'ml-zespoly/pz-ml-zespoly-04',
        zadanieT: 'Narada trzech modeli: głosowanie' },
      potem: [
        '<b>Czy komisja bije najlepszego członka?</b> Policz każdego osobno przez {{sa-named-estimators|named_estimators_}}. Gdy zysk to 0,002, wybierz prostszy pojedynczy model.',
        '<b>Czy członkowie są różni?</b> Podobne modele mylą się w tych samych miejscach. Dołóż model z innej rodziny, np. {{w:karta/las|las losowy}} albo {{w:karta/knn|kNN}}.',
        '<b>Czy wynik nie jest przypadkiem?</b> Różnica 0,004 na 450 cyfrach to 2 cyfry. Porównuj {{pojecie-walidacja-krzyzowa|walidacją krzyżową}}, nie jednym podziałem.',
        '<b>Czy sędzia potrzebuje cech?</b> Sprawdź {{sp-passthrough|passthrough=True}}. Na digits wynik spadł: 0,969 zamiast 0,982.'],
      hasla: [
        ['metoda-sklearn-narzedzia-leksykon-7', 'VotingClassifier', 'komisja różnych modeli — voting hard / soft, weights'],
        ['metoda-ml-n-stacking', 'StackingClassifier', 'model-sędzia uczony na odpowiedziach członków'],
        ['sp-estimators', 'estimators', 'lista członków (nazwa, model) (Słownik parametrów)'],
        ['sp-voting', 'voting', 'hard = głosy, soft = średnia szans (Słownik parametrów)'],
        ['sp-final-estimator', 'final_estimator', 'model-sędzia w stackingu (Słownik parametrów)'],
        ['sp-passthrough', 'passthrough', 'czy sędzia widzi też cechy X (Słownik parametrów)'],
        ['sa-named-estimators', 'named_estimators_', 'nauczeni członkowie po nazwie (Słownik parametrów i atrybutów)'],
        ['sa-final-estimator', 'final_estimator_', 'nauczony sędzia stackingu (Słownik parametrów i atrybutów)']],
      porownaj: { etyk: '8 · PORÓWNAJ Z (DIGITS, TEN SAM PODZIAŁ, TEST)', kol: ['model', 'test', 'co z tego wynika'], wyroznij: 5, wiersze: [
        ['Regresja logistyczna (lr)', '0,978', 'mocny pojedynczy model'],
        ['SVC (svc)', '0,980', 'najlepszy pojedynczy model tutaj'],
        ['kNN', '0,964', 'mocny, ale myli się gdzie indziej'],
        ['Las losowy (100 drzew)', '0,960', 'zespół podobnych drzew, a nie różnych modeli'],
        ['Głosowanie soft (lr, knn, drzewo)', '0,980', 'słabe drzewo prawie nie szkodzi'],
        ['Stacking (lr, knn, drzewo)', '0,982', 'najlepszy wynik, ale tylko o 2 cyfry'],
        ['Głosowanie hard (nb, drzewo, kNN)', '0,898', 'słabi przegłosowali mocnego']],
        linki: '{{w:karta/las|karta: Las losowy}} {{w:karta/gb|karta: Gradient Boosting}} {{metoda-sklearn-narzedzia-leksykon-7|Leksykon: VotingClassifier}} {{metoda-ml-n-stacking|Leksykon: StackingClassifier}} {{lex-ml-k-n-zespoly|Leksykon: zespoły modeli}} {{pojecie-ensemble|ensemble}}' },
      warsztat: false,
    },
    {
      id: 'bazowy', nazwa: 'Model bazowy (Dummy)', rodzaj: 'punkt odniesienia', gotowa: true, haslo: 'metoda-ml-dummy-classifier',
      znaczki: ['DummyClassifier · DummyRegressor', 'punkt odniesienia'],
      lead: '„Model”, który w ogóle nie patrzy na dane X: zawsze mówi najczęstszą klasę albo średnią. Wyznacza poprzeczkę — prawdziwy model musi ją przeskoczyć.',
      doCzego: 'Mówi, <b>ile da się osiągnąć bez żadnej wiedzy</b>. <code>DummyClassifier</code> zgaduje klasę (najczęstszą, losową albo stałą), <code>DummyRegressor</code> — liczbę (średnią, medianę, kwantyl albo stałą). Uczysz go pierwszego, zanim zaczniesz chwalić wynik prawdziwego modelu. {{pojecie-metryka|metryka}}',
      jakMysli: { svg: '<svg viewBox="0 0 330 140" class="mlp-svg-mini"><text x="117" y="22" font-size="9.5" fill="#5b5346" text-anchor="end">Dummy (najczęstsza)</text><rect x="122" y="12" width="113" height="14" rx="2" fill="#c62f22"/><text x="239" y="23" font-size="9.5" fill="#2e2f37">0,629</text><text x="117" y="44" font-size="9.5" fill="#5b5346" text-anchor="end">GaussianNB</text><rect x="122" y="34" width="169" height="14" rx="2" fill="#3d6a8a"/><text x="295" y="45" font-size="9.5" fill="#2e2f37">0,937</text><text x="117" y="66" font-size="9.5" fill="#5b5346" text-anchor="end">drzewo (max_depth=3)</text><rect x="122" y="56" width="170" height="14" rx="2" fill="#3d6a8a"/><text x="296" y="67" font-size="9.5" fill="#2e2f37">0,944</text><text x="117" y="88" font-size="9.5" fill="#5b5346" text-anchor="end">las losowy</text><rect x="122" y="78" width="172" height="14" rx="2" fill="#3d6a8a"/><text x="298" y="89" font-size="9.5" fill="#2e2f37">0,958</text><text x="117" y="110" font-size="9.5" fill="#5b5346" text-anchor="end">regresja logistyczna</text><rect x="122" y="100" width="177" height="14" rx="2" fill="#3f7a52"/><text x="303" y="111" font-size="9.5" fill="#2e2f37">0,986</text><line x1="235" y1="6" x2="235" y2="122" stroke="#2e2f37" stroke-dasharray="4 3"/><text x="235" y="134" font-size="9.5" fill="#c62f22" text-anchor="middle">poprzeczka: accuracy bez patrzenia na X</text></svg>',
        leg: 'Prawdziwe wyniki na breast_cancer (143 guzy w teście). Model bazowy ma 0,629, choć nie patrzy na X — tyle jest po prostu łagodnych guzów. Dopiero to, co ponad kreską, jest zasługą modelu. {{metoda-ml-dummy-classifier|DummyClassifier}}' },
      kiedy: { tak: 'zawsze, na początku każdego projektu; klasy są nierówne (np. 95% „nie oszustwo”); chcesz sprawdzić, czy accuracy albo R² w ogóle coś znaczy.',
        nie: 'do prawdziwych prognoz — on nic nie wie o danych; jako jedyne porównanie — dołóż też prosty model, np. regresję liniową albo logistyczną.' },
      pokretla: { intro: '', tytul: '4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)', lista: [
        '{{sp-strategy|strategy}} — jak zgaduje. Klasy: <code>"most_frequent"</code>, <code>"prior"</code>, <code>"stratified"</code>, <code>"uniform"</code>, <code>"constant"</code>. Liczby: <code>"mean"</code>, <code>"median"</code>, <code>"quantile"</code>, <code>"constant"</code>.',
        '{{sp-constant|constant}} — wartość dla <code>strategy="constant"</code>, np. obecna cena albo klasa „złośliwy”. Bez niej fit kończy się błędem (pułapka niżej).',
        '{{sp-random-state|random_state}} — dla <code>"stratified"</code> i <code>"uniform"</code>, które losują. Inny random_state to inny wynik: od 0,469 do 0,559.'] },
      suwak: { typ: 'siatka', etyk: 'POKRĘĆ: strategy → ACCURACY I ZŁAPANE ZŁOŚLIWE (PRAWDZIWE WYNIKI, BREAST_CANCER)', leg: 'DummyClassifier(strategy) na breast_cancer, podział 75/25 (random_state=42, stratify=y): 143 guzy w teście, w tym 53 złośliwe. Model nie patrzy na X — zna tylko proporcje klas z treningu. stratified i uniform losują (random_state=42).',
        par: [{ n: 'strategy', w: ['most_frequent', 'prior', 'stratified', 'uniform', 'constant=0'], start: 0, przyciski: true }],
        miary: [{ n: 'accuracy', kolor: '#3d6a8a', skala: [0, 1], d: 3 }, { n: 'złapane złośliwe (recall)', kolor: '#3f7a52', skala: [0, 1], d: 3 }],
        info: ['odpowiedzi „złośliwy” (ze 143)', 'balanced accuracy', 'ROC AUC'],
        wektor: { n: 'ODPOWIEDZI NA 143 GUZACH', max: 90, d: 0, et: ['trafne łagodne', 'trafne złośliwe', 'fałszywe alarmy', 'przeoczone złośliwe'] },
        w: {"0": {"m": [0.629, 0.0], "i": ["0", "0,500", "0,500"], "v": [90, 0, 0, 53], "c": "<code>strategy=\"most_frequent\"</code>: Zawsze najczęstsza klasa w treningu: „łagodny”. Accuracy <b>0,629</b>, złapane złośliwe 0 z 53 (recall 0,000)."}, "1": {"m": [0.629, 0.0], "i": ["0", "0,500", "0,500"], "v": [90, 0, 0, 53], "c": "<code>strategy=\"prior\"</code>: Też zawsze „łagodny”, ale predict_proba podaje szanse z treningu (0,373 / 0,627). Accuracy <b>0,629</b>, złapane złośliwe 0 z 53 (recall 0,000)."}, "2": {"m": [0.517, 0.321], "i": ["50", "0,477", "0,477"], "v": [57, 17, 33, 36], "c": "<code>strategy=\"stratified\"</code>: Losuje odpowiedź w proporcjach z treningu — jak rzut nierówną monetą. Accuracy <b>0,517</b>, złapane złośliwe 17 z 53 (recall 0,321)."}, "3": {"m": [0.517, 0.453], "i": ["64", "0,504", "0,500"], "v": [50, 24, 40, 29], "c": "<code>strategy=\"uniform\"</code>: Losuje „łagodny” albo „złośliwy” pół na pół. Accuracy <b>0,517</b>, złapane złośliwe 24 z 53 (recall 0,453)."}, "4": {"m": [0.371, 1.0], "i": ["143", "0,500", "0,500"], "v": [0, 53, 90, 0], "c": "<code>strategy=\"constant\"</code>: Zawsze „złośliwy” (constant=0) — każdy guz to alarm. Accuracy <b>0,371</b>, złapane złośliwe 53 z 53 (recall 1,000)."}} },
      czytanie: '<code>score</code> modelu bazowego to <b>poprzeczka</b>: tu accuracy 0,629, bo 90 ze 143 guzów to łagodne. Drzewo z wynikiem 0,944 nie jest „dobre w 94%” — jest o 0,315 lepsze od zgadywania.<br>{{sa-constant|constant_}} (DummyRegressor) — ta jedna liczba, którą zwraca: na diabetes średnia y z treningu = 154,3.<br>W regresji R² modelu bazowego na treningu wynosi 0,000, a na teście zwykle trochę mniej (tu −0,014). R² mierzy właśnie zysk ponad średnią. {{metoda-ml-r2|R²}}',
      pulapki: [
        '<b>Wysoka accuracy bez żadnej wiedzy.</b> Gdy 95% przypadków to „nie”, model bazowy ma accuracy <b>0,946</b> i nie łapie <b>żadnego</b> z 27 rzadkich przypadków (make_classification, 500 w teście). Patrz na recall. {{metoda-ml-confusion-matrix-metryki-4|recall}}',
        '<b>strategy="constant" bez constant to błąd.</b> <code>DummyClassifier(strategy="constant").fit(X, y)</code> → <code>ValueError: Constant target value has to be specified…</code>. Podaj np. <code>constant=0</code>. {{sp-constant|constant}}',
        '<b>Zła strategia = za niska poprzeczka.</b> Na diabetes DummyRegressor ze stałą 0 ma R² <b>−3,831</b>, a ze średnią −0,014. Z zerem „wygra” każdy model. Porównuj ze średnią albo medianą.',
      ],
      kod: 'from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.dummy import DummyClassifier\nfrom sklearn.metrics import recall_score\n\nX, y = load_breast_cancer(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)\nbaseline = DummyClassifier(strategy="most_frequent").fit(X_train, y_train)\ny_pred = baseline.predict(X_test)\nprint(round(baseline.score(X_test, y_test), 3), recall_score(y_test, y_pred, pos_label=0))',
      wynik: '0.629 0.0',
      klasy: ['DummyClassifier', 'DummyRegressor'],
      sciezka: { pojecie: 'pojecie-metryka', haslo: 'metoda-ml-dummy-classifier', zywy: 'metoda-pd-median', zadanie: 'ml-klasyfikacja/pz-ml-klasyfikacja-04',
        zadanieT: '95% trafności, a żadnego oszusta' },
      potem: [
        '<b>Ile model dodaje ponad zgadywanie?</b> Policz różnicę: regresja logistyczna 0,986 wobec 0,629. Na diabetes regresja liniowa ma MAE 41,5, a średnia — 65,5.',
        '<b>Czy łapie rzadką klasę?</b> Model bazowy ma recall 0 dla złośliwych. Sprawdź {{pojecie-macierz-pomylek|macierz pomyłek}} swojego modelu — regresja logistyczna przeocza 1 z 53.',
        '<b>Czy klasy są nierówne?</b> Zamiast accuracy użyj balanced accuracy albo recall. Model bazowy ma balanced accuracy około 0,5 przy każdej strategii.',
        '<b>Co dalej?</b> Następny krok po modelu bazowym to {{w:karta/reglin|regresja liniowa}} albo {{w:karta/logreg|logistyczna}} — dopiero potem lasy i boosting.'],
      hasla: [
        ['metoda-ml-dummy-classifier', 'DummyClassifier', 'poprzeczka dla klasyfikacji — strategy="most_frequent"'],
        ['metoda-sklearn-narzedzia-leksykon-13', 'DummyRegressor', 'poprzeczka dla liczb — średnia albo mediana'],
        ['sp-strategy', 'strategy', 'jak model bazowy zgaduje (Słownik parametrów)'],
        ['sp-constant', 'constant', 'wartość dla strategy="constant" (Słownik parametrów)'],
        ['sa-constant', 'constant_', 'liczba, którą zwraca DummyRegressor (Słownik parametrów i atrybutów)']],
      porownaj: { etyk: '8 · PORÓWNAJ Z (BREAST_CANCER, TEN SAM PODZIAŁ, TEST)', kol: ['model', 'accuracy', 'przeoczone złośliwe (z 53)', 'co z tego wynika'], wyroznij: 0, wiersze: [
        ['Dummy (most_frequent)', '0,629', '53', 'poprzeczka — zero wiedzy'],
        ['GaussianNB', '0,937', '7', 'szybki, ale przesadnie pewny'],
        ['Drzewo (max_depth=3)', '0,944', '5', 'o 0,315 ponad poprzeczką'],
        ['Las losowy', '0,958', '4', 'mocny bez strojenia'],
        ['Regresja logistyczna', '0,986', '1', 'najlepsza tutaj']],
        linki: '{{w:karta/logreg|karta: Regresja logistyczna}} {{w:karta/reglin|karta: Regresja liniowa}} {{metoda-ml-dummy-classifier|Leksykon: DummyClassifier}} {{metoda-sklearn-narzedzia-leksykon-13|Leksykon: DummyRegressor}} {{metoda-slownik-idiomy-regresja-3|zawsze porównuj z modelem bazowym}} {{lab:zywe/metoda-pd-median|Żywe wzory → średnia i mediana}}' },
      warsztat: false,
    },
    {
      id: 'gauss', nazwa: 'Proces gaussowski', rodzaj: 'liczba + niepewność', gotowa: true, haslo: 'metoda-ml-gaussian-process',
      znaczki: ['GaussianProcessRegressor · GaussianProcessClassifier', 'liczba + niepewność'],
      lead: 'Model, który rysuje gładką krzywą przez pomiary i w każdym punkcie mówi, jak bardzo jest pewny. Blisko danych pas niepewności jest wąski, daleko od nich — szeroki.',
      doCzego: 'Przewiduje <b>liczbę razem z niepewnością</b> (<code>predict(X, return_std=True)</code>). Dobry, gdy pomiarów jest mało (dziesiątki, setki), a każdy jest drogi: eksperyment, czujnik, strojenie innego modelu. Kształt krzywej ustala <b>kernel</b>. <code>GaussianProcessClassifier</code> robi to samo dla klas. {{pojecie-niepewnosc-predykcji|niepewność prognozy}}',
      jakMysli: { svg: '<svg viewBox="0 0 330 140" class="mlp-svg-mini"><line x1="25" y1="128" x2="320" y2="128" stroke="#9a907c"/><line x1="271" y1="4" x2="271" y2="128" stroke="#9a907c" stroke-dasharray="3 3"/><polygon points="25,50 30,50 35,48 40,44 45,40 50,35 55,30 59,26 64,23 69,21 74,22 79,23 84,26 89,30 94,35 99,41 104,46 109,52 114,57 118,62 123,65 128,68 133,69 138,68 143,67 148,64 153,60 158,56 163,51 168,46 172,41 177,34 182,28 187,21 192,15 197,9 202,4 207,-1 212,-4 217,-6 222,-6 227,-5 232,-3 236,1 241,5 246,10 251,15 256,20 261,24 266,27 271,28 276,27 281,25 286,22 290,18 295,13 300,9 305,5 310,2 315,-0 320,-2 320,80 315,78 310,76 305,74 300,71 295,69 290,65 286,62 281,59 276,55 271,52 266,49 261,45 256,42 251,37 246,32 241,28 236,23 232,19 227,17 222,16 217,16 212,18 207,22 202,27 197,32 192,38 187,45 182,51 177,57 172,63 168,69 163,75 158,80 153,84 148,88 143,90 138,91 133,91 128,90 123,88 118,84 114,80 109,74 104,69 99,63 94,57 89,52 84,48 79,45 74,44 69,45 64,47 59,49 55,53 50,57 45,62 40,67 35,72 30,78 25,84" fill="#3d6a8a" opacity=".22"/><polyline points="25,67 30,64 35,60 40,56 45,51 50,46 55,41 59,37 64,35 69,33 74,33 79,34 84,37 89,41 94,46 99,52 104,57 109,63 114,69 118,73 123,77 128,79 133,80 138,80 143,78 148,76 153,72 158,68 163,63 168,58 172,52 177,46 182,40 187,33 192,27 197,21 202,15 207,11 212,7 217,5 222,5 227,6 232,8 236,12 241,16 246,21 251,26 256,31 261,35 266,38 271,40 276,41 281,42 286,42 290,42 295,41 300,40 305,40 310,39 315,39 320,39" fill="none" stroke="#3d6a8a" stroke-width="2.2"/><circle cx="74" cy="28" r="2.8" fill="#c62f22"/><circle cx="227" cy="-1" r="2.8" fill="#c62f22"/><circle cx="82" cy="45" r="2.8" fill="#c62f22"/><circle cx="91" cy="37" r="2.8" fill="#c62f22"/><circle cx="101" cy="55" r="2.8" fill="#c62f22"/><circle cx="264" cy="40" r="2.8" fill="#c62f22"/><circle cx="249" cy="25" r="2.8" fill="#c62f22"/><circle cx="44" cy="48" r="2.8" fill="#c62f22"/><circle cx="260" cy="35" r="2.8" fill="#c62f22"/><circle cx="171" cy="53" r="2.8" fill="#c62f22"/><circle cx="270" cy="36" r="2.8" fill="#c62f22"/><circle cx="35" cy="64" r="2.8" fill="#c62f22"/><circle cx="115" cy="71" r="2.8" fill="#c62f22"/><circle cx="178" cy="46" r="2.8" fill="#c62f22"/><circle cx="202" cy="15" r="2.8" fill="#c62f22"/><circle cx="211" cy="8" r="2.8" fill="#c62f22"/><circle cx="47" cy="48" r="2.8" fill="#c62f22"/><circle cx="130" cy="82" r="2.8" fill="#c62f22"/><circle cx="232" cy="11" r="2.8" fill="#c62f22"/><circle cx="144" cy="77" r="2.8" fill="#c62f22"/><text x="30" y="14" font-size="9.5" fill="#3d6a8a">średnia ± pas 95%</text><text x="275" y="14" font-size="9.5" fill="#5b5346">brak danych →</text><text x="320" y="138" font-size="9" fill="#5b5346" text-anchor="end">x (0–12)</text><text x="30" y="138" font-size="9" fill="#c62f22">● 20 pomiarów z szumem</text></svg>',
        leg: 'Prawdziwy GaussianProcessRegressor(RBF + WhiteKernel) na 20 pomiarach. Przy x = 5, wśród danych, odchylenie wynosi 0,68; przy x = 12, za danymi, już 2,31 — pas się rozszerza. Model wie, czego nie wie. {{sa-kernel-gp|kernel_}}' },
      kiedy: { tak: 'mało danych (do kilku tysięcy wierszy) i gładka zależność; potrzebujesz „ile mogę się pomylić” przy każdej prognozie; wybierasz, gdzie zrobić następny drogi pomiar — tam, gdzie pas jest najszerszy.',
        nie: 'dużo danych — czas uczenia rośnie bardzo szybko; dużo cech-kategorii; dane z ostrymi skokami — wtedy las albo boosting.' },
      pokretla: { intro: '', tytul: '4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)', lista: [
        '{{sp-kernel|kernel}} — kształt krzywej: <code>RBF</code> (gładka fala), <code>Matern</code> (bardziej „chropowata”), <code>DotProduct</code> (prosta). Dodaj <code>WhiteKernel</code>, gdy pomiary mają szum — bez niego model goni każdy punkt.',
        '{{sp-normalize-y|normalize_y}} — <code>True</code>: przed nauką y jest przesuwane do średniej 0 i skali 1. Prawie zawsze włączaj; bez tego model z y ≈ 53 przewidywał 0,8 wszędzie.',
        '{{sp-n-restarts-optimizer|n_restarts_optimizer}} — ile razy jeszcze szukać ustawień kernela z innego startu. Pomaga, gdy wynik zależy od szczęścia; kosztuje czas.'] },
      suwak: { typ: 'siatka', etyk: 'POKRĘĆ: kernel × LICZBA PUNKTÓW → TEST R² I UCZCIWOŚĆ PASA 95% (PRAWDZIWE WYNIKI)', leg: 'Sztuczne dane: y = 3·sin(x) + 0,5·x + szum (odchylenie 0,6), x od 0 do 10. Uczymy na 5–80 losowych punktach, test to 200 nowych pomiarów. GaussianProcessRegressor(kernel, normalize_y=True, random_state=0). Pokrycie = część testu w pasie 95% — uczciwy pas daje około 0,95.',
        par: [{ n: 'kernel', w: ['RBF', 'RBF + WhiteKernel', 'Matern + WhiteKernel', 'DotProduct + WhiteKernel'], start: 1, przyciski: true },
          { n: 'punkty treningu', w: ['5', '10', '20', '40', '80'], start: 2 }],
        miary: [{ n: 'test R²', kolor: '#3f7a52', skala: [0, 1], d: 3 }, { n: 'pokrycie pasa 95%', kolor: '#3d6a8a', skala: [0, 1], d: 3 }],
        info: ['kernel_ po fit', 'średnia szerokość pasa', 'trening R²'], mapa: 0,
        w: {"0.0": {"m": [0.777, 0.715], "i": ["RBF(length_scale=1.12)", "4,11", "1,000"], "c": "RBF, 5 punktów: test R² <b>0,777</b>, trening 1,000. W pasie 95% leży 71,5% punktów testu (powinno ok. 95%). Bez WhiteKernel krzywa przechodzi przez każdy punkt, a pas jest za wąski — model jest zbyt pewny siebie."}, "0.1": {"m": [0.733, 0.415], "i": ["RBF(length_scale=0.84)", "1,74", "1,000"], "c": "RBF, 10 punktów: test R² <b>0,733</b>, trening 1,000. W pasie 95% leży 41,5% punktów testu (powinno ok. 95%). Bez WhiteKernel krzywa przechodzi przez każdy punkt, a pas jest za wąski — model jest zbyt pewny siebie."}, "0.2": {"m": [-0.007, 0.995], "i": ["RBF(length_scale=1e-05)", "9,65", "1,000"], "c": "RBF, 20 punktów: test R² <b>−0,007</b>, trening 1,000. W pasie 95% leży 99,5% punktów testu (powinno ok. 95%). Bez WhiteKernel model nie ma gdzie „schować” szumu: skrócił length_scale do 1e-05, zapamiętał każdy punkt (trening 1,000), a poza nimi zgaduje średnią."}, "0.3": {"m": [-0.02, 0.97], "i": ["RBF(length_scale=1e-05)", "8,91", "1,000"], "c": "RBF, 40 punktów: test R² <b>−0,020</b>, trening 1,000. W pasie 95% leży 97,0% punktów testu (powinno ok. 95%). Bez WhiteKernel model nie ma gdzie „schować” szumu: skrócił length_scale do 1e-05, zapamiętał każdy punkt (trening 1,000), a poza nimi zgaduje średnią."}, "0.4": {"m": [-0.0, 0.99], "i": ["RBF(length_scale=1e-05)", "9,92", "1,000"], "c": "RBF, 80 punktów: test R² <b>−0,000</b>, trening 1,000. W pasie 95% leży 99,0% punktów testu (powinno ok. 95%). Bez WhiteKernel model nie ma gdzie „schować” szumu: skrócił length_scale do 1e-05, zapamiętał każdy punkt (trening 1,000), a poza nimi zgaduje średnią."}, "1.0": {"m": [0.733, 0.875], "i": ["RBF(length_scale=1.88) + WhiteKernel(noise_level=0.0456)", "4,12", "0,989"], "c": "RBF + WhiteKernel, 5 punktów: test R² <b>0,733</b>, trening 0,989. W pasie 95% leży 87,5% punktów testu (powinno ok. 95%). Mało punktów: model zgaduje kształt fali, a pas niepewności jeszcze się nie zgadza."}, "1.1": {"m": [0.797, 0.625], "i": ["RBF(length_scale=0.944) + WhiteKernel(noise_level=0.00625)", "2,02", "0,999"], "c": "RBF + WhiteKernel, 10 punktów: test R² <b>0,797</b>, trening 0,999. W pasie 95% leży 62,5% punktów testu (powinno ok. 95%). Mało punktów: model zgaduje kształt fali, a pas niepewności jeszcze się nie zgadza."}, "1.2": {"m": [0.935, 0.965], "i": ["RBF(length_scale=1.35) + WhiteKernel(noise_level=0.0478)", "2,55", "0,971"], "c": "RBF + WhiteKernel, 20 punktów: test R² <b>0,935</b>, trening 0,971. W pasie 95% leży 96,5% punktów testu (powinno ok. 95%). Gładka fala i uczciwy pas niepewności — tak powinien wyglądać dobry proces gaussowski."}, "1.3": {"m": [0.939, 0.955], "i": ["RBF(length_scale=1.4) + WhiteKernel(noise_level=0.0795)", "2,80", "0,936"], "c": "RBF + WhiteKernel, 40 punktów: test R² <b>0,939</b>, trening 0,936. W pasie 95% leży 95,5% punktów testu (powinno ok. 95%). Gładka fala i uczciwy pas niepewności — tak powinien wyglądać dobry proces gaussowski."}, "1.4": {"m": [0.942, 0.945], "i": ["RBF(length_scale=1.74) + WhiteKernel(noise_level=0.054)", "2,42", "0,951"], "c": "RBF + WhiteKernel, 80 punktów: test R² <b>0,942</b>, trening 0,951. W pasie 95% leży 94,5% punktów testu (powinno ok. 95%). Gładka fala i uczciwy pas niepewności — tak powinien wyglądać dobry proces gaussowski."}, "2.0": {"m": [0.758, 0.875], "i": ["Matern(length_scale=1.84, nu=1.5) + WhiteKernel(noise_level=0.0089)", "4,41", "1,000"], "c": "Matern + WhiteKernel, 5 punktów: test R² <b>0,758</b>, trening 1,000. W pasie 95% leży 87,5% punktów testu (powinno ok. 95%). Mało punktów: model zgaduje kształt fali, a pas niepewności jeszcze się nie zgadza."}, "2.1": {"m": [0.815, 0.605], "i": ["Matern(length_scale=1.34, nu=1.5) + WhiteKernel(noise_level=1e-05)", "2,24", "1,000"], "c": "Matern + WhiteKernel, 10 punktów: test R² <b>0,815</b>, trening 1,000. W pasie 95% leży 60,5% punktów testu (powinno ok. 95%). Mało punktów: model zgaduje kształt fali, a pas niepewności jeszcze się nie zgadza."}, "2.2": {"m": [0.932, 0.975], "i": ["Matern(length_scale=1.76, nu=1.5) + WhiteKernel(noise_level=0.0463)", "2,79", "0,980"], "c": "Matern + WhiteKernel, 20 punktów: test R² <b>0,932</b>, trening 0,980. W pasie 95% leży 97,5% punktów testu (powinno ok. 95%). Gładka fala i uczciwy pas niepewności — tak powinien wyglądać dobry proces gaussowski."}, "2.3": {"m": [0.932, 0.965], "i": ["Matern(length_scale=1.82, nu=1.5) + WhiteKernel(noise_level=0.0697)", "2,84", "0,951"], "c": "Matern + WhiteKernel, 40 punktów: test R² <b>0,932</b>, trening 0,951. W pasie 95% leży 96,5% punktów testu (powinno ok. 95%). Gładka fala i uczciwy pas niepewności — tak powinien wyglądać dobry proces gaussowski."}, "2.4": {"m": [0.94, 0.945], "i": ["Matern(length_scale=2.42, nu=1.5) + WhiteKernel(noise_level=0.0527)", "2,49", "0,956"], "c": "Matern + WhiteKernel, 80 punktów: test R² <b>0,940</b>, trening 0,956. W pasie 95% leży 94,5% punktów testu (powinno ok. 95%). Gładka fala i uczciwy pas niepewności — tak powinien wyglądać dobry proces gaussowski."}, "3.0": {"m": [0.275, 1.0], "i": ["DotProduct(sigma_0=0.783) + WhiteKernel(noise_level=0.857)", "11,01", "0,398"], "c": "DotProduct + WhiteKernel, 5 punktów: test R² <b>0,275</b>, trening 0,398. W pasie 95% leży 100,0% punktów testu (powinno ok. 95%). DotProduct to prosta linia — nie zegnie się w falę, więc resztę uznaje za szum i daje szeroki pas."}, "3.1": {"m": [0.068, 0.985], "i": ["DotProduct(sigma_0=0.00291) + WhiteKernel(noise_level=1.07)", "9,25", "0,035"], "c": "DotProduct + WhiteKernel, 10 punktów: test R² <b>0,068</b>, trening 0,035. W pasie 95% leży 98,5% punktów testu (powinno ok. 95%). DotProduct to prosta linia — nie zegnie się w falę, więc resztę uznaje za szum i daje szeroki pas."}, "3.2": {"m": [0.258, 0.99], "i": ["DotProduct(sigma_0=0.762) + WhiteKernel(noise_level=0.821)", "9,09", "0,253"], "c": "DotProduct + WhiteKernel, 20 punktów: test R² <b>0,258</b>, trening 0,253. W pasie 95% leży 99,0% punktów testu (powinno ok. 95%). DotProduct to prosta linia — nie zegnie się w falę, więc resztę uznaje za szum i daje szeroki pas."}, "3.3": {"m": [0.274, 0.95], "i": ["DotProduct(sigma_0=1.01) + WhiteKernel(noise_level=0.683)", "7,53", "0,350"], "c": "DotProduct + WhiteKernel, 40 punktów: test R² <b>0,274</b>, trening 0,350. W pasie 95% leży 95,0% punktów testu (powinno ok. 95%). DotProduct to prosta linia — nie zegnie się w falę, więc resztę uznaje za szum i daje szeroki pas."}, "3.4": {"m": [0.279, 0.995], "i": ["DotProduct(sigma_0=0.976) + WhiteKernel(noise_level=0.752)", "8,71", "0,266"], "c": "DotProduct + WhiteKernel, 80 punktów: test R² <b>0,279</b>, trening 0,266. W pasie 95% leży 99,5% punktów testu (powinno ok. 95%). DotProduct to prosta linia — nie zegnie się w falę, więc resztę uznaje za szum i daje szeroki pas."}} },
      czytanie: '<code>predict(X, return_std=True)</code> daje dwie liczby: średnią i odchylenie. Pas 95% to średnia ± 1,96 × odchylenie.<br>{{sa-kernel-gp|kernel_}} — kernel z dobranymi ustawieniami. Przy 40 punktach: <code>RBF(length_scale=1.4) + WhiteKernel(noise_level=0.0795)</code>. length_scale mówi, jak daleko sięga wpływ punktu; noise_level — ile jest szumu.<br>{{sa-log-marginal-likelihood-value|log_marginal_likelihood_value_}} (tu −20,5) — porównuj nim kernele na tych samych danych: wyżej = lepiej. <code>score</code> to zwykłe R².',
      pulapki: [
        '<b>Bez WhiteKernel szum psuje model.</b> Sam RBF przy 20 zaszumionych punktach skraca length_scale do 1e-05: trening R² 1,000, test <b>−0,007</b>. Model zapamiętał punkty i poza nimi zgaduje średnią. RBF + WhiteKernel: test 0,935.',
        '<b>Bez normalize_y wynik może być zupełnie zły.</b> Dane z y ≈ 53: <code>normalize_y=False</code> przewiduje <b>0,8</b> wszędzie. Z <code>normalize_y=True</code> przy x = 5 daje 49,5, a daleko od danych wraca do średniej 53,3. {{sp-normalize-y|normalize_y}}',
        '<b>Duże dane są bardzo wolne.</b> Czas uczenia rośnie dużo szybciej niż liczba punktów. W naszym pomiarze: 500 punktów — 0,18 s, 1000 — 1,14 s, 2000 — 4,26 s. Przy dziesiątkach tysięcy wierszy weź inny model.',
      ],
      kod: 'import numpy as np\nfrom sklearn.gaussian_process import GaussianProcessRegressor\nfrom sklearn.gaussian_process.kernels import RBF, WhiteKernel\n\nrng = np.random.default_rng(0)\nx = np.sort(rng.uniform(0, 10, 200))\ny = 3 * np.sin(x) + 0.5 * x + rng.normal(0, 0.6, 200)\nidx = np.random.default_rng(2).choice(200, 20, replace=False)\ngp = GaussianProcessRegressor(RBF(1.0) + WhiteKernel(0.1), normalize_y=True, random_state=0)\ngp.fit(x[idx, None], y[idx])\nmean, std = gp.predict([[5.0], [12.0]], return_std=True)\nprint(gp.kernel_)\nprint(mean.round(2), std.round(2))',
      wynik: 'RBF(length_scale=1.35) + WhiteKernel(noise_level=0.0478)\n[-0.65  3.47] [0.68 2.31]',
      klasy: ['GaussianProcessRegressor', 'GaussianProcessClassifier'],
      sciezka: { pojecie: 'pojecie-niepewnosc-predykcji', haslo: 'metoda-ml-gaussian-process', zywy: 'metoda-ml-regresja-statystyka-1' },
      potem: [
        '<b>Czy pas niepewności jest uczciwy?</b> Policz, jaka część testu leży w pasie 95%. Przy 20 punktach RBF + WhiteKernel: 96,5% — dobrze. Sam RBF przy 10 punktach: 41,5% — model jest zbyt pewny.',
        '<b>Który kernel pasuje?</b> Porównaj {{sa-log-marginal-likelihood-value|log_marginal_likelihood_value_}} kilku kerneli na tych samych danych i obejrzyj {{sa-kernel-gp|kernel_}} po fit.',
        '<b>Czy prostszy model nie wystarczy?</b> Przy 40 punktach: proces gaussowski R² 0,939, las losowy 0,905, kNN 0,881. Las nie da jednak pasa niepewności.',
        '<b>Klasy zamiast liczby?</b> GaussianProcessClassifier na breast_cancer (ze skalowaniem) ma test 0,979 — blisko {{w:karta/logreg|regresji logistycznej}} (0,986).'],
      hasla: [
        ['metoda-ml-gaussian-process', 'GaussianProcessRegressor', 'gładka krzywa + niepewność — kernel, normalize_y'],
        ['sp-normalize-y', 'normalize_y', 'skalowanie y przed nauką (Słownik parametrów)'],
        ['sp-n-restarts-optimizer', 'n_restarts_optimizer', 'ile razy szukać ustawień kernela (Słownik parametrów)'],
        ['sa-kernel-gp', 'kernel_', 'kernel z dobranymi ustawieniami (Słownik parametrów i atrybutów)'],
        ['sa-log-marginal-likelihood-value', 'log_marginal_likelihood_value_', 'jak kernel pasuje do danych (Słownik parametrów i atrybutów)']],
      porownaj: { etyk: '8 · PORÓWNAJ Z (40 PUNKTÓW TRENINGU, 200 TESTU)', kol: ['model', 'test R²', 'pas niepewności', 'co z tego wynika'], wyroznij: 0, wiersze: [
        ['Proces gaussowski (RBF + WhiteKernel)', '0,939', 'tak', 'najlepszy przy małej liczbie punktów'],
        ['Las losowy', '0,905', 'nie', 'schodki zamiast gładkiej fali'],
        ['kNN (5 sąsiadów)', '0,881', 'nie', 'średnia z sąsiadów — prosto i nieźle'],
        ['SVR', '0,769', 'nie', 'wymaga strojenia C i gamma'],
        ['Regresja liniowa', '0,278', 'nie', 'prosta nie zegnie się w falę']],
        linki: '{{w:karta/svm|karta: SVM}} {{w:karta/reglin|karta: Regresja liniowa}} {{w:karta/las|karta: Las losowy}} {{metoda-ml-gaussian-process|Leksykon: GaussianProcessRegressor}} {{pojecie-niepewnosc-predykcji|niepewność prognozy}} {{lab:zywe/metoda-ml-regresja-statystyka-1|Żywe wzory → pasy 95%}}' },
      warsztat: false,
    },
    {
      id: 'opakowania', nazwa: 'Wiele etykiet i opakowania', rodzaj: 'opakowanie modelu', gotowa: true, haslo: 'metoda-ml-multilabel',
      znaczki: ['OneVsRestClassifier · OneVsOneClassifier · MultiOutputClassifier · ClassifierChain · CalibratedClassifierCV · TransformedTargetRegressor', 'opakowanie modelu'],
      lead: '„Opakowanie” bierze zwykły model i daje mu nową umiejętność: kilka etykiet naraz, wiele klas, uczciwe szanse albo naukę na logarytmie ceny. Model w środku się nie zmienia.',
      doCzego: 'Rozwiązuje zadania, których zwykły model nie umie. <b>Kilka etykiet naraz</b> (film: komedia i akcja): <code>MultiOutputClassifier</code> — osobny model na etykietę; <code>ClassifierChain</code> — łańcuch, w którym model widzi wcześniejsze odpowiedzi. <b>Wiele klas</b>: <code>OneVsRestClassifier</code>, <code>OneVsOneClassifier</code>. <b>Uczciwe szanse</b>: <code>CalibratedClassifierCV</code>. <b>Skośne y</b>: <code>TransformedTargetRegressor</code>. {{pojecie-multilabel|wiele etykiet}}',
      jakMysli: { svg: '<svg viewBox="0 0 330 140" class="mlp-svg-mini"><text x="80" y="12" font-size="10" fill="#2e2f37" text-anchor="middle" font-family="monospace">MultiOutputClassifier</text><text x="245" y="12" font-size="10" fill="#2e2f37" text-anchor="middle" font-family="monospace">ClassifierChain</text><line x1="165" y1="4" x2="165" y2="136" stroke="#d8ccb0"/><rect x="8" y="22" width="58" height="22" rx="4" fill="#3d6a8a"/><text x="37" y="37" font-size="9.5" fill="#fff" text-anchor="middle">X</text><line x1="66" y1="33" x2="92" y2="33" stroke="#8a6d2f"/><rect x="92" y="22" width="66" height="22" rx="4" fill="#f3e6c4" stroke="#8a6d2f"/><text x="125" y="37" font-size="9.5" fill="#2e2f37" text-anchor="middle">1 komedia</text><rect x="175" y="22" width="70" height="22" rx="4" fill="#3d6a8a"/><text x="210" y="37" font-size="9" fill="#fff" text-anchor="middle">X</text><line x1="245" y1="33" x2="257" y2="33" stroke="#8a6d2f"/><rect x="257" y="22" width="66" height="22" rx="4" fill="#f3e6c4" stroke="#8a6d2f"/><text x="290" y="37" font-size="9.5" fill="#2e2f37" text-anchor="middle">1 komedia</text><path d="M290,44 C290,49 210,45 210,50" fill="none" stroke="#c62f22" stroke-width="1.3"/><rect x="8" y="50" width="58" height="22" rx="4" fill="#3d6a8a"/><text x="37" y="65" font-size="9.5" fill="#fff" text-anchor="middle">X</text><line x1="66" y1="61" x2="92" y2="61" stroke="#8a6d2f"/><rect x="92" y="50" width="66" height="22" rx="4" fill="#f3e6c4" stroke="#8a6d2f"/><text x="125" y="65" font-size="9.5" fill="#2e2f37" text-anchor="middle">2 dramat</text><rect x="175" y="50" width="70" height="22" rx="4" fill="#3d6a8a"/><text x="210" y="65" font-size="9" fill="#fff" text-anchor="middle">X + 1</text><line x1="245" y1="61" x2="257" y2="61" stroke="#8a6d2f"/><rect x="257" y="50" width="66" height="22" rx="4" fill="#f3e6c4" stroke="#8a6d2f"/><text x="290" y="65" font-size="9.5" fill="#2e2f37" text-anchor="middle">2 dramat</text><path d="M290,72 C290,77 210,73 210,78" fill="none" stroke="#c62f22" stroke-width="1.3"/><rect x="8" y="78" width="58" height="22" rx="4" fill="#3d6a8a"/><text x="37" y="93" font-size="9.5" fill="#fff" text-anchor="middle">X</text><line x1="66" y1="89" x2="92" y2="89" stroke="#8a6d2f"/><rect x="92" y="78" width="66" height="22" rx="4" fill="#f3e6c4" stroke="#8a6d2f"/><text x="125" y="93" font-size="9.5" fill="#2e2f37" text-anchor="middle">3 akcja</text><rect x="175" y="78" width="70" height="22" rx="4" fill="#3d6a8a"/><text x="210" y="93" font-size="9" fill="#fff" text-anchor="middle">X + 1+2</text><line x1="245" y1="89" x2="257" y2="89" stroke="#8a6d2f"/><rect x="257" y="78" width="66" height="22" rx="4" fill="#f3e6c4" stroke="#8a6d2f"/><text x="290" y="93" font-size="9.5" fill="#2e2f37" text-anchor="middle">3 akcja</text><path d="M290,100 C290,105 210,101 210,106" fill="none" stroke="#c62f22" stroke-width="1.3"/><rect x="8" y="106" width="58" height="22" rx="4" fill="#3d6a8a"/><text x="37" y="121" font-size="9.5" fill="#fff" text-anchor="middle">X</text><line x1="66" y1="117" x2="92" y2="117" stroke="#8a6d2f"/><rect x="92" y="106" width="66" height="22" rx="4" fill="#f3e6c4" stroke="#8a6d2f"/><text x="125" y="121" font-size="9.5" fill="#2e2f37" text-anchor="middle">4 dzieci</text><rect x="175" y="106" width="70" height="22" rx="4" fill="#3d6a8a"/><text x="210" y="121" font-size="9" fill="#fff" text-anchor="middle">X + 1+2+3</text><line x1="245" y1="117" x2="257" y2="117" stroke="#8a6d2f"/><rect x="257" y="106" width="66" height="22" rx="4" fill="#f3e6c4" stroke="#8a6d2f"/><text x="290" y="121" font-size="9.5" fill="#2e2f37" text-anchor="middle">4 dzieci</text><text x="80" y="136" font-size="9" fill="#5b5346" text-anchor="middle">każdy model osobno</text><text x="245" y="136" font-size="9" fill="#c62f22" text-anchor="middle">odpowiedzi idą dalej</text></svg>',
        leg: 'Po lewej każda etykieta ma swój model i nie wie o innych. Po prawej łańcuch: model 2 dostaje X i odpowiedź modelu 1 itd. Na sztucznych danych z 5 etykietami łańcuch trafia cały zestaw w 36,8% przykładów, osobne modele — w 30,8%. {{metoda-ml-classifier-chain|ClassifierChain}}' },
      kiedy: { tak: 'jeden przykład może mieć kilka etykiet naraz (tagi, gatunki, objawy); model nie podaje szans albo podaje je zbyt pewnie; y to ceny albo czasy z długim ogonem — model uczy się lepiej na logarytmie.',
        nie: 'zwykłe zadanie z jedną klasą — większość modeli sklearn sama radzi sobie z wieloma klasami; model ma już dobre szanse (np. las losowy) — kalibracja może nawet zaszkodzić.' },
      pokretla: { intro: '', tytul: '4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)', lista: [
        '{{sp-method|method}} (CalibratedClassifierCV) — <code>"sigmoid"</code> (krzywa S, bezpieczna przy małych danych) albo <code>"isotonic"</code> (schodki, potrzebuje więcej danych). GaussianNB: log loss 0,367 → 0,208 (sigmoid) i 0,139 (isotonic).',
        '{{sp-order|order}} (ClassifierChain) — kolejność etykiet w łańcuchu. Każda kolejność daje inny wynik: <code>order="random"</code> → 38,8% całych zestawów, kolejność domyślna → 36,8%.',
        '{{sp-func|func}} i {{sp-inverse-func|inverse_func}} (TransformedTargetRegressor) — np. <code>np.log1p</code> i <code>np.expm1</code>: model uczy się na logarytmie, a predict od razu wraca do złotówek.'] },
      suwak: { typ: 'siatka', etyk: 'POKRĘĆ: MODEL × KALIBRACJA → ACCURACY I LOG LOSS (PRAWDZIWE WYNIKI, BREAST_CANCER)', leg: 'breast_cancer, podział 75/25 (random_state=42, stratify=y), 143 guzy w teście. CalibratedClassifierCV(model, method, cv=5). Log loss karze za pewność przy pomyłce — mniej = lepiej. Brier to średni kwadrat błędu szansy — też mniej = lepiej. Mapa pokazuje accuracy: kalibracja prawie jej nie zmienia.',
        par: [{ n: 'model', w: ['GaussianNB', 'drzewo (max_depth=3)', 'kNN', 'las losowy'], start: 0, przyciski: true },
          { n: 'kalibracja', w: ['bez', 'sigmoid', 'isotonic'], start: 0, pod: '(CalibratedClassifierCV, method)' }],
        miary: [{ n: 'accuracy', kolor: '#3f7a52', skala: [0.9, 1], d: 3 }, { n: 'log loss (mniej = lepiej)', kolor: '#c62f22', skala: [0, 0.9], d: 3 }],
        info: ['odpowiedzi > 99% pewności (ze 143)', 'błędne wśród nich', 'Brier (mniej = lepiej)'], mapa: 0,
        w: {"0.0": {"m": [0.937, 0.367], "i": ["135", "4", "0,0519"], "c": "GaussianNB bez kalibracji: accuracy <b>0,937</b>, log loss 0,367. Ponad 99% pewności w 135 odpowiedziach, z tego 4 błędnych."}, "0.1": {"m": [0.944, 0.208], "i": ["0", "0", "0,0513"], "c": "GaussianNB + CalibratedClassifierCV(method=\"sigmoid\"): accuracy <b>0,944</b>, log loss spadł z 0,367 do 0,208. Ponad 99% pewności: 0, błędnych 0."}, "0.2": {"m": [0.93, 0.139], "i": ["52", "0", "0,0434"], "c": "GaussianNB + CalibratedClassifierCV(method=\"isotonic\"): accuracy <b>0,930</b>, log loss spadł z 0,367 do 0,139. Ponad 99% pewności: 52, błędnych 0."}, "1.0": {"m": [0.944, 0.845], "i": ["46", "3", "0,0509"], "c": "drzewo (max_depth=3) bez kalibracji: accuracy <b>0,944</b>, log loss 0,845. Ponad 99% pewności w 46 odpowiedziach, z tego 3 błędnych."}, "1.1": {"m": [0.944, 0.192], "i": ["0", "0", "0,0463"], "c": "drzewo (max_depth=3) + CalibratedClassifierCV(method=\"sigmoid\"): accuracy <b>0,944</b>, log loss spadł z 0,845 do 0,192. Ponad 99% pewności: 0, błędnych 0."}, "1.2": {"m": [0.944, 0.178], "i": ["0", "0", "0,0446"], "c": "drzewo (max_depth=3) + CalibratedClassifierCV(method=\"isotonic\"): accuracy <b>0,944</b>, log loss spadł z 0,845 do 0,178. Ponad 99% pewności: 0, błędnych 0."}, "2.0": {"m": [0.979, 0.322], "i": ["115", "1", "0,0305"], "c": "kNN bez kalibracji: accuracy <b>0,979</b>, log loss 0,322. Ponad 99% pewności w 115 odpowiedziach, z tego 1 błędnych."}, "2.1": {"m": [0.972, 0.119], "i": ["0", "0", "0,0277"], "c": "kNN + CalibratedClassifierCV(method=\"sigmoid\"): accuracy <b>0,972</b>, log loss spadł z 0,322 do 0,119. Ponad 99% pewności: 0, błędnych 0."}, "2.2": {"m": [0.972, 0.099], "i": ["43", "0", "0,0265"], "c": "kNN + CalibratedClassifierCV(method=\"isotonic\"): accuracy <b>0,972</b>, log loss spadł z 0,322 do 0,099. Ponad 99% pewności: 43, błędnych 0."}, "3.0": {"m": [0.958, 0.105], "i": ["52", "0", "0,0297"], "c": "las losowy bez kalibracji: accuracy <b>0,958</b>, log loss 0,105. Ponad 99% pewności w 52 odpowiedziach, z tego 0 błędnych."}, "3.1": {"m": [0.958, 0.114], "i": ["0", "0", "0,0307"], "c": "las losowy + CalibratedClassifierCV(method=\"sigmoid\"): accuracy <b>0,958</b>, log loss wzrósł z 0,105 do 0,114. Ponad 99% pewności: 0, błędnych 0. Model miał już dobre szanse — kalibracja nic nie dała, a nawet trochę zaszkodziła."}, "3.2": {"m": [0.951, 0.11], "i": ["93", "0", "0,0338"], "c": "las losowy + CalibratedClassifierCV(method=\"isotonic\"): accuracy <b>0,951</b>, log loss wzrósł z 0,105 do 0,110. Ponad 99% pewności: 93, błędnych 0. Model miał już dobre szanse — kalibracja nic nie dała, a nawet trochę zaszkodziła."}} },
      czytanie: '<code>predict</code> przy wielu etykietach zwraca macierz 0/1: wiersz = przykład, kolumna = etykieta. Oceniaj ją dwiema liczbami: <b>hamming_loss</b> — część pomylonych pól (łańcuch: 0,236) i <b>accuracy</b> — część wierszy z całym zestawem trafionym (0,368).<br>{{sa-order|order_}} (ClassifierChain) — kolejność, w jakiej łańcuch przewidywał etykiety, np. [2, 0, 1, 3, 4].<br>Po kalibracji sprawdzaj szanse funkcją {{metoda-ml-calibration-curve|calibration_curve}}. {{sa-regressor|regressor_}} — nauczony model w środku TransformedTargetRegressor.',
      pulapki: [
        '<b>Zwykły model nie przyjmie kilku etykiet.</b> <code>LogisticRegression().fit(X, Y)</code> z Y o 5 kolumnach → <code>ValueError: y should be a 1d array…</code>. Opakuj go: <code>MultiOutputClassifier(LogisticRegression())</code>. {{metoda-ml-multilabel|MultiOutputClassifier}}',
        '<b>Nie każdy model podaje szanse.</b> <code>LinearSVC</code> i <code>SVC()</code> nie mają predict_proba (<code>AttributeError</code>). CalibratedClassifierCV je dodaje: SVC na breast_cancer → accuracy 0,979, log loss 0,105. {{metoda-ml-n-calibrated|CalibratedClassifierCV}}',
        '<b>Regresja na cenach z długim ogonem daje ceny ujemne.</b> Ridge na sztucznych cenach: R² 0,332 i <b>17 ze 125</b> prognoz poniżej zera. Ten sam Ridge w TransformedTargetRegressor z log1p: R² 0,868, zero ujemnych. {{metoda-ml-n-transformed-target|TransformedTargetRegressor}}',
      ],
      kod: 'import numpy as np\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.naive_bayes import GaussianNB\nfrom sklearn.calibration import CalibratedClassifierCV\n\nX, y = load_breast_cancer(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)\nfor model in [GaussianNB(), CalibratedClassifierCV(GaussianNB(), method="isotonic", cv=5)]:\n    p = model.fit(X_train, y_train).predict_proba(X_test)[:, 1]\n    sure = np.maximum(p, 1 - p) > 0.99\n    print(round(model.score(X_test, y_test), 3), sure.sum(), (sure & ((p > 0.5) != y_test)).sum())',
      wynik: '0.937 135 4\n0.93 52 0',
      klasy: ['OneVsRestClassifier', 'OneVsOneClassifier', 'MultiOutputClassifier', 'MultiOutputRegressor', 'ClassifierChain', 'RegressorChain', 'CalibratedClassifierCV', 'TransformedTargetRegressor'],
      sciezka: { pojecie: 'pojecie-multilabel', haslo: 'metoda-ml-multilabel' },
      potem: [
        '<b>Czy łańcuch pomaga?</b> Porównaj {{metoda-ml-classifier-chain|ClassifierChain}} z MultiOutputClassifier na tych samych danych. Sprawdź kilka kolejności {{sp-order|order}} — różnice sięgają kilku punktów procentowych.',
        '<b>Czy szansom można ufać?</b> Narysuj {{metoda-ml-calibration-curve|krzywą kalibracji}} przed i po CalibratedClassifierCV. Gdy krzywa już leży na przekątnej, nie kalibruj.',
        '<b>OvR czy OvO?</b> LinearSVC na digits: {{metoda-ml-n-one-vs-rest|OneVsRestClassifier}} (10 modeli) 0,951, OneVsOneClassifier (45 modeli) 0,971. OvO uczy więcej modeli, ale każdy na mniejszych danych.',
        '<b>Czy y ma długi ogon?</b> Narysuj histogram y. Gdy kilka wartości jest dużo większych od reszty, ucz model na logarytmie przez {{metoda-ml-n-transformed-target|TransformedTargetRegressor}}.'],
      hasla: [
        ['metoda-ml-multilabel', 'MultiOutputClassifier', 'kilka etykiet naraz — osobny model na etykietę, hamming_loss'],
        ['metoda-ml-classifier-chain', 'ClassifierChain', 'łańcuch: model widzi wcześniejsze etykiety'],
        ['metoda-ml-n-one-vs-rest', 'OneVsRestClassifier', 'wiele klas: jeden model na klasę'],
        ['metoda-ml-n-calibrated', 'CalibratedClassifierCV', 'uczciwe szanse — sigmoid albo isotonic'],
        ['metoda-ml-calibration-curve', 'calibration_curve', 'jak sprawdzić, czy szanse się zgadzają'],
        ['metoda-ml-n-transformed-target', 'TransformedTargetRegressor', 'model uczony na przekształconym y (np. log ceny)'],
        ['sp-func', 'func', 'przekształcenie y albo X (Słownik parametrów)'],
        ['sp-inverse-func', 'inverse_func', 'powrót do oryginalnej skali (Słownik parametrów)'],
        ['sp-regressor', 'regressor', 'model w środku TransformedTargetRegressor (Słownik parametrów)'],
        ['sp-transformer', 'transformer', 'przekształcenie y jako obiekt sklearn (Słownik parametrów)'],
        ['sa-regressor', 'regressor_', 'nauczony model w środku (Słownik parametrów i atrybutów)'],
        ['sa-order', 'order_', 'kolejność etykiet w łańcuchu (Słownik parametrów i atrybutów)']],
      porownaj: { etyk: '8 · PORÓWNAJ Z (5 ETYKIET NARAZ, 250 PRZYKŁADÓW TESTU)', kol: ['model', 'hamming_loss (mniej = lepiej)', 'cały zestaw trafiony', 'co z tego wynika'], wyroznij: 2, wiersze: [
        ['Dummy (najczęstsze)', '0,368', '0,156', 'poprzeczka'],
        ['MultiOutputClassifier(LogisticRegression)', '0,234', '0,308', 'osobny model na etykietę'],
        ['ClassifierChain(LogisticRegression)', '0,236', '0,368', 'tyle samo pomylonych pól, ale więcej całych zestawów'],
        ['ClassifierChain, order="random"', '0,235', '0,388', 'kolejność ma znaczenie'],
        ['Las losowy (sam umie wiele etykiet)', '0,191', '0,456', 'drzewa przyjmują Y wprost — bez opakowania']],
        linki: '{{w:karta/nb|karta: Naiwny Bayes}} {{w:karta/svm|karta: SVM}} {{w:karta/logreg|karta: Regresja logistyczna}} {{metoda-ml-multilabel|Leksykon: MultiOutputClassifier}} {{metoda-ml-n-calibrated|Leksykon: CalibratedClassifierCV}} {{pojecie-multilabel|wiele etykiet}}' },
      warsztat: false,
    },
    // 17.12 karty 2.0 runda 2 — nowe-obrazy
{
  "id": "detekcja",
  "nazwa": "Wykrywanie obiektów (detekcja)",
  "rodzaj": "obraz → ramki i klasy",
  "gotowa": true,
  "haslo": "metoda-ml-yolo",
  "znaczki": [
    "YOLO · Faster R-CNN · RetinaNet · SSD",
    "obrazy"
  ],
  "lead": "Model, który na zdjęciu znajduje wiele rzeczy naraz. Każdą obrysowuje prostokątem (ramką), nazywa i mówi, jak bardzo jest pewny.",
  "doCzego": "Mówi nie tylko, <b>co</b> jest na zdjęciu, ale też <b>gdzie</b>: ile aut stoi na parkingu, gdzie jest pies, czy pracownik ma kask. Prawie zawsze bierzesz gotowy model i najwyżej go dostrajasz. {{pojecie-detekcja-obiektow|detekcja obiektów}} {{pojecie-zadania-cv|zadania widzenia komputerowego}}",
  "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><rect x=\"10\" y=\"8\" width=\"110\" height=\"110\" fill=\"#f6efdc\" stroke=\"#d8ccb0\"/><rect x=\"22.1\" y=\"19.0\" width=\"44.0\" height=\"44.0\" fill=\"none\" stroke=\"#3f7a52\" stroke-width=\"1.6\"/><rect x=\"24.3\" y=\"16.8\" width=\"44.0\" height=\"44.0\" fill=\"none\" stroke=\"#3f7a52\" stroke-width=\"1.6\"/><rect x=\"29.8\" y=\"24.5\" width=\"44.0\" height=\"44.0\" fill=\"none\" stroke=\"#3f7a52\" stroke-width=\"1.6\"/><rect x=\"43.0\" y=\"19.0\" width=\"44.0\" height=\"44.0\" fill=\"none\" stroke=\"#3d6a8a\" stroke-width=\"1.6\"/><rect x=\"44.1\" y=\"20.1\" width=\"44.0\" height=\"44.0\" fill=\"none\" stroke=\"#3d6a8a\" stroke-width=\"1.6\"/><rect x=\"87.0\" y=\"74.0\" width=\"27.5\" height=\"33.0\" fill=\"none\" stroke=\"#c62f22\" stroke-width=\"1.6\"/><rect x=\"205\" y=\"8\" width=\"110\" height=\"110\" fill=\"#f6efdc\" stroke=\"#d8ccb0\"/><rect x=\"217.1\" y=\"19.0\" width=\"44.0\" height=\"44.0\" fill=\"none\" stroke=\"#3f7a52\" stroke-width=\"1.6\"/><rect x=\"238.0\" y=\"19.0\" width=\"44.0\" height=\"44.0\" fill=\"none\" stroke=\"#3d6a8a\" stroke-width=\"1.6\"/><text x=\"219.1\" y=\"29.0\" font-size=\"9\" fill=\"#3f7a52\">kot 0,90</text><text x=\"240.0\" y=\"74.0\" font-size=\"9\" fill=\"#3d6a8a\">pies 0,55</text><text x=\"88.0\" y=\"71.0\" font-size=\"8.5\" fill=\"#c62f22\">0,30</text><line x1=\"128\" y1=\"62\" x2=\"192\" y2=\"62\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><polygon points=\"192,58 199,62 192,66\" fill=\"#8a6d2f\"/><text x=\"162\" y=\"50\" font-size=\"9\" fill=\"#8a6d2f\" text-anchor=\"middle\">próg pewności</text><text x=\"162\" y=\"80\" font-size=\"9\" fill=\"#8a6d2f\" text-anchor=\"middle\">+ NMS</text><text x=\"65\" y=\"133\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">przed NMS: 6 ramek</text><text x=\"260\" y=\"133\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">po NMS: 2 ramki</text></svg>",
    "leg": "Detektor oddaje wiele ramek, każdą z pewnością. Najpierw odpadają ramki poniżej progu pewności. Potem NMS zostawia najpewniejszą ramkę i kasuje te, które za mocno na nią nachodzą (IoU powyżej progu). {{metoda-ml-nms|NMS}} {{metoda-ml-iou|IoU}}"
  },
  "kiedy": {
    "tak": "chcesz wiedzieć, gdzie są rzeczy i ile ich jest; obiekty to zwykłe rzeczy (ludzie, auta, zwierzęta) albo masz kilkaset zdjęć z narysowanymi ramkami do dostrojenia; wystarczy prostokąt wokół obiektu.",
    "nie": "na zdjęciu jest zawsze jedna rzecz i pytasz tylko „co to?” — wystarczy zwykła sieć CNN; potrzebny jest dokładny kształt co do piksela — weź segmentację; chcesz wiedzieć, KTO to jest — to rozpoznawanie twarzy."
  },
  "pokretla": {
    "intro": "",
    "tytul": "4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)",
    "lista": [
      "{{sp-conf|conf}} / {{sp-score-threshold|score_threshold}} — próg pewności. Słabsze ramki odpadają, zanim ruszy NMS. Za wysoki gubi trudne obiekty (tu psa z pewnością 0,55).",
      "{{sp-iou-threshold|iou_threshold}} — od kiedy dwie ramki to „ten sam obiekt”. Za niski kasuje sąsiadów (psa tuż za kotem), za wysoki zostawia duplikaty. Zwykle 0,45–0,7.",
      "Wybór modelu: {{metoda-ml-yolo|YOLO}} (najszybszy, kamera na żywo), {{metoda-ml-ssd|SSD}} (lekki), {{metoda-ml-retinanet|RetinaNet}} (małe obiekty), {{metoda-ml-faster-rcnn|Faster R-CNN}} (klasyczny, dwuetapowy: dokładny, ale wolniejszy)."
    ]
  },
  "suwak": {
    "typ": "siatka",
    "etyk": "POKRĘĆ: próg IoU × próg pewności → PRECISION I RECALL (PRAWDZIWE WYNIKI, KOT I PIES)",
    "leg": "Ten sam przykład co w haśle {{metoda-ml-nms|NMS}}: kot i pies tuż za nim, detektor oddał 6 ramek (3 na kota, 2 na psa, 1 fałszywą). Liczby policzył kod NMS z hasła (numpy). Precision = trafne ramki ÷ wszystkie ramki, recall = znalezione obiekty ÷ 2. Druga ramka na ten sam obiekt to pudło, jak w mAP. Słupki od 0 do 1.",
    "par": [
      {
        "n": "próg IoU",
        "w": [
          "0,3",
          "0,5",
          "0,7"
        ],
        "start": 1,
        "pod": "(iou_threshold: od kiedy to „ten sam obiekt”)"
      },
      {
        "n": "próg pewności",
        "w": [
          "0,0",
          "0,4",
          "0,6"
        ],
        "start": 1,
        "pod": "(score_threshold: słabsze ramki odpadają)"
      }
    ],
    "miary": [
      {
        "n": "precision",
        "kolor": "#3d6a8a",
        "skala": [
          0,
          1
        ],
        "d": 3
      },
      {
        "n": "recall",
        "kolor": "#3f7a52",
        "skala": [
          0,
          1
        ],
        "d": 3
      }
    ],
    "info": [
      "ramek po NMS (z 6)",
      "zostały"
    ],
    "w": {
      "0.0": {
        "m": [
          0.5,
          0.5
        ],
        "i": [
          "2",
          "kot 0,90 · śmieć 0,30"
        ],
        "c": "Próg IoU 0,3 jest za niski: pies stoi tuż za kotem (IoU 0,36), więc NMS uznał go za duplikat. Do tego została fałszywa ramka 0,30."
      },
      "0.1": {
        "m": [
          1.0,
          0.5
        ],
        "i": [
          "1",
          "kot 0,90"
        ],
        "c": "Fałszywa ramka odpadła na progu pewności, ale psa dalej kasuje NMS. Jego ramka nachodzi na kota w 0,36, a to więcej niż 0,3."
      },
      "0.2": {
        "m": [
          1.0,
          0.5
        ],
        "i": [
          "1",
          "kot 0,90"
        ],
        "c": "Pies przegrywa podwójnie: pewność 0,55 jest poniżej 0,6, a niski próg IoU i tak by go usunął. Jedna ramka na dwa obiekty."
      },
      "1.0": {
        "m": [
          0.667,
          1.0
        ],
        "i": [
          "3",
          "kot 0,90 · pies 0,55 · śmieć 0,30"
        ],
        "c": "Kot i pies mają po jednej ramce. Ale przy progu pewności 0,0 nic nie odpada — fałszywa ramka 0,30 też zostaje."
      },
      "1.1": {
        "m": [
          1.0,
          1.0
        ],
        "i": [
          "2",
          "kot 0,90 · pies 0,55"
        ],
        "c": "Ustawienie z hasła: każdy obiekt ma dokładnie jedną ramkę — tę najpewniejszą. Precision 1,000 i recall 1,000."
      },
      "1.2": {
        "m": [
          1.0,
          0.5
        ],
        "i": [
          "1",
          "kot 0,90"
        ],
        "c": "Próg pewności 0,6 wyrzucił psa (0,55), zanim NMS w ogóle zaczął. Za wysoki próg gubi trudne obiekty — małe albo zasłonięte."
      },
      "2.0": {
        "m": [
          0.5,
          1.0
        ],
        "i": [
          "4",
          "kot 0,90 · kot 0,70 · pies 0,55 · śmieć 0,30"
        ],
        "c": "Próg IoU 0,7 jest za wysoki: trzecia ramka kota nachodzi na najlepszą tylko w 0,57 i zostaje. Wychodzą dwa koty i fałszywa ramka."
      },
      "2.1": {
        "m": [
          0.667,
          1.0
        ],
        "i": [
          "3",
          "kot 0,90 · kot 0,70 · pies 0,55"
        ],
        "c": "Oba obiekty znalezione, ale kot jest policzony dwa razy. Duplikat to też błąd: precision 0,667."
      },
      "2.2": {
        "m": [
          0.5,
          0.5
        ],
        "i": [
          "2",
          "kot 0,90 · kot 0,70"
        ],
        "c": "Źle z obu stron: pies odpadł na progu pewności, a kot ma duplikat. Dwie ramki, obie na tego samego kota."
      }
    }
  },
  "czytanie": "Detektor oddaje listę: <b>ramka</b> [x1, y1, x2, y2] w pikselach, <b>klasa</b> i <b>pewność</b> 0–1. W YOLO to <code>boxes.xyxy</code>, <code>boxes.cls</code> i <code>boxes.conf</code>.<br>Czy ramka trafiła, mówi {{metoda-ml-iou|IoU}} z prawdziwą ramką: 1 = idealnie, 0 = obok. Umowa: IoU ≥ 0,5 to trafienie.<br>Cały detektor na wielu zdjęciach ocenia {{metoda-ml-map-detekcja|mAP}}. Dobre detektory mają na zbiorze COCO mAP@0.5 ok. 0,5–0,6.",
  "pulapki": [
    "<b>Próg IoU za niski.</b> Pies stoi tuż za kotem, ich ramki nachodzą w 0,36. Przy progu 0,3 NMS kasuje psa jako duplikat: recall spada z 1,000 do 0,500. W tłumie i na parkingu próg ma być wyższy. {{sp-iou-threshold|iou_threshold}}",
    "<b>Zły zapis ramki.</b> COCO zapisuje ramkę jako [x, y, w, h] (x, y to lewy górny róg), YOLO w plikach etykiet — jako [środek x, środek y, w, h] w ułamkach obrazu, a IoU liczy się na [x1, y1, x2, y2]. Bez przeliczenia dobra ramka ma IoU 0,47 zamiast 0,78 i liczy się jako pudło. {{metoda-ml-iou|IoU}}",
    "<b>AP bez zgubionych obiektów.</b> average_precision_score widzi tylko ramki, które detektor oddał — o 2 nieznalezionych kotach nic nie wie. AP kota wychodzi 0,844 zamiast 0,657. Recall dziel przez WSZYSTKIE obiekty. {{metoda-ml-map-detekcja|mAP}}",
    "<b>Za duża ramka.</b> Ramka 2 razy większa obejmuje całego kota, a IoU to tylko 0,25. IoU karze za duże ramki tak samo jak przesunięte, więc model nie „oszuka” wielkim prostokątem."
  ],
  "kod": "import numpy as np\n\n\ndef compute_iou(a, b):\n    # a, b = [x1, y1, x2, y2]: lewy górny i prawy dolny róg ramki\n    szer = max(0, min(a[2], b[2]) - max(a[0], b[0]))\n    wys = max(0, min(a[3], b[3]) - max(a[1], b[1]))\n    wspolna = szer * wys\n    suma = (a[2] - a[0]) * (a[3] - a[1]) + (b[2] - b[0]) * (b[3] - b[1]) - wspolna\n    return wspolna / suma if suma > 0 else 0.0\n\n\ndef nms(ramki, pewnosc, prog_iou, prog_pewnosci):\n    # 1) odrzuć słabe ramki, 2) od najpewniejszej: zostaw ją i usuń te, które za mocno na nią nachodzą\n    kolejka = [i for i in np.argsort(pewnosc)[::-1] if pewnosc[i] >= prog_pewnosci]\n    zostaja = []\n    while kolejka:\n        najlepsza = kolejka.pop(0)\n        zostaja.append(int(najlepsza))\n        kolejka = [\n            i for i in kolejka if compute_iou(ramki[najlepsza], ramki[i]) <= prog_iou\n        ]\n    return zostaja\n\n\n# kot (lewo) i pies tuż obok; detektor oddał 6 ramek [x1, y1, x2, y2]\nramki = [\n    [11, 10, 51, 50],\n    [13, 8, 53, 48],\n    [18, 15, 58, 55],\n    [30, 10, 70, 50],\n    [31, 11, 71, 51],\n    [70, 60, 95, 90],\n]\npewnosc = [0.90, 0.80, 0.70, 0.55, 0.50, 0.30]\nnazwy = [\"kot\", \"kot\", \"kot\", \"pies\", \"pies\", \"śmieć\"]\nprint(\"IoU kot–pies:\", round(compute_iou(ramki[0], ramki[3]), 2))\nzostaja = nms(ramki, pewnosc, prog_iou=0.5, prog_pewnosci=0.4)\nprint(\n    \"przed NMS:\",\n    len(ramki),\n    \"ramek | po NMS:\",\n    len(zostaja),\n    \"→\",\n    [nazwy[i] + \" \" + str(pewnosc[i]) for i in zostaja],\n)",
  "wynik": "IoU kot–pies: 0.36\nprzed NMS: 6 ramek | po NMS: 2 → ['kot 0.9', 'pies 0.55']",
  "klasy": [
    "YOLO",
    "fasterrcnn_resnet50_fpn",
    "FasterRCNN",
    "FastRCNNPredictor",
    "retinanet_resnet50_fpn",
    "RetinaNet",
    "RetinaNetClassificationHead",
    "ssd300_vgg16",
    "SSD",
    "NMS",
    "nms",
    "iou_threshold",
    "score_threshold",
    "IoU",
    "MeanIoU",
    "compute_iou",
    "mAP",
    "MeanAveragePrecision"
  ],
  "sciezka": {
    "pojecie": "pojecie-detekcja-obiektow",
    "haslo": "metoda-ml-nms"
  },
  "potem": [
    "<b>Czy ocena jest uczciwa?</b> Policz {{metoda-ml-map-detekcja|mAP}} na zdjęciach, których model nie widział. Porównuj modele przy tym samym progu IoU: AP kota spada z 0,657 przy 0,5 do 0,264 przy 0,75.",
    "<b>Twoich obiektów nie ma w COCO?</b> Dostrój gotowy model na swoich zdjęciach z ramkami. W YOLO to <code>model.train(data=…)</code>, w {{metoda-ml-faster-rcnn|Faster R-CNN}} podmieniasz głowę ({{sa-roi-heads|roi_heads}}).",
    "<b>Ramka to za mało?</b> Gdy potrzebny jest kształt co do piksela, zrób z ramki maskę: {{metoda-ml-sam|SAM}} albo {{metoda-ml-mask-rcnn|Mask R-CNN}}.",
    "<b>Czy model nie myli klas?</b> Sprawdź AP osobno dla każdej klasy, nie tylko średnią. Słaba klasa łatwo ginie w średniej mAP. Nazwy klas YOLO są w {{sa-names|names}}."
  ],
  "hasla": [
    [
      "metoda-ml-yolo",
      "YOLO",
      "gotowy detektor Ultralytics — ramki, klasy i pewność w jednym przejściu"
    ],
    [
      "metoda-ml-faster-rcnn",
      "Faster R-CNN",
      "detektor dwuetapowy torchvision — dokładny, wolniejszy"
    ],
    [
      "metoda-ml-retinanet",
      "RetinaNet",
      "detektor jednoetapowy z focal loss — małe obiekty"
    ],
    [
      "metoda-ml-ssd",
      "SSD",
      "lekki detektor jednoetapowy (300 × 300, 8732 kotwice)"
    ],
    [
      "metoda-ml-nms",
      "NMS",
      "usuwanie podwójnych ramek — pokrętła iou_threshold i score_threshold"
    ],
    [
      "metoda-ml-iou",
      "IoU",
      "jak bardzo pokrywają się dwie ramki albo dwie maski"
    ],
    [
      "metoda-ml-map-detekcja",
      "AP / mAP",
      "ocena całego detektora na wielu zdjęciach"
    ],
    [
      "sp-conf",
      "conf",
      "próg pewności w YOLO (Słownik parametrów)"
    ],
    [
      "sp-score-threshold",
      "score_threshold",
      "próg pewności przed NMS (Słownik parametrów)"
    ],
    [
      "sp-iou-threshold",
      "iou_threshold",
      "próg IoU w NMS (Słownik parametrów)"
    ],
    [
      "sp-max-output-size",
      "max_output_size",
      "najwyżej ile ramek zostawić po NMS (Słownik parametrów)"
    ],
    [
      "sp-box-score-thresh",
      "box_score_thresh",
      "próg pewności w Faster R-CNN (Słownik parametrów)"
    ],
    [
      "sp-box-nms-thresh",
      "box_nms_thresh",
      "próg NMS w Faster R-CNN (Słownik parametrów)"
    ],
    [
      "sp-box-detections-per-img",
      "box_detections_per_img",
      "ile ramek najwyżej na zdjęcie, Faster R-CNN (Słownik parametrów)"
    ],
    [
      "sp-score-thresh",
      "score_thresh",
      "próg pewności w RetinaNet i SSD (Słownik parametrów)"
    ],
    [
      "sp-nms-thresh",
      "nms_thresh",
      "próg NMS w RetinaNet i SSD (Słownik parametrów)"
    ],
    [
      "sp-detections-per-img",
      "detections_per_img",
      "ile ramek najwyżej na zdjęcie, RetinaNet i SSD (Słownik parametrów)"
    ],
    [
      "sp-trainable-backbone-layers",
      "trainable_backbone_layers",
      "ile bloków bazy uczy się przy dostrajaniu (Słownik parametrów)"
    ],
    [
      "sp-weights-backbone",
      "weights_backbone",
      "wagi samej bazy ResNet50 (Słownik parametrów)"
    ],
    [
      "sp-target-class-ids",
      "target_class_ids",
      "dla których klas liczyć IoU w Keras (Słownik parametrów)"
    ],
    [
      "sa-roi-heads",
      "roi_heads",
      "krok 2 Faster R-CNN — głowa do podmiany (Słownik atrybutów)"
    ],
    [
      "sa-names",
      "names",
      "numer klasy YOLO → nazwa (Słownik atrybutów)"
    ]
  ],
  "porownaj": {
    "etyk": "8 · PORÓWNAJ DETEKTORY (GOTOWE MODELE Z HASEŁ)",
    "kol": [
      "model",
      "wag",
      "jak pracuje",
      "domyślne progi",
      "kiedy brać"
    ],
    "wyroznij": 0,
    "wiersze": [
      [
        "YOLO11n (Ultralytics)",
        "ok. 2,6 mln",
        "1 krok — całe zdjęcie naraz",
        "conf 0,25, iou 0,7",
        "kamera na żywo, liczy się szybkość"
      ],
      [
        "SSD300 (VGG16)",
        "35,6 mln",
        "1 krok, 8732 kotwice na 6 mapach",
        "score 0,01, NMS 0,45",
        "telefon, kamera; słabszy na małe obiekty"
      ],
      [
        "RetinaNet (ResNet50)",
        "34,1 mln",
        "1 krok, focal loss",
        "score 0,05, NMS 0,5",
        "małe obiekty, dużo tła"
      ],
      [
        "Faster R-CNN (ResNet50)",
        "41,8 mln",
        "2 kroki: propozycje miejsc → dokładna ocena",
        "score 0,05, NMS 0,5",
        "liczy się trafność, nie szybkość"
      ]
    ],
    "linki": "{{w:karta/cnn|karta: Sieć konwolucyjna}} {{w:karta/segmentacja|karta: Segmentacja obrazu}} {{w:karta/twarze|karta: Rozpoznawanie twarzy}} {{metoda-ml-yolo|Leksykon: YOLO}} {{pojecie-detekcja-obiektow|detekcja obiektów}}"
  },
  "warsztat": false
},
{
  "id": "segmentacja",
  "nazwa": "Segmentacja obrazu",
  "rodzaj": "obraz → klasa każdego piksela",
  "gotowa": true,
  "haslo": "metoda-ml-unet",
  "znaczki": [
    "U-Net · DeepLab · Mask R-CNN · SAM",
    "obrazy"
  ],
  "lead": "Model, który koloruje zdjęcie jak kolorowankę: każdemu pikselowi mówi, do czego należy — droga, auto, człowiek albo tło.",
  "doCzego": "Zaznacza <b>dokładny kształt</b> obiektu, nie tylko prostokąt: plamę na zdjęciu z badania, pole na zdjęciu z satelity, rysę na produkcie. <b>Semantyczna</b> daje klasę każdemu pikselowi, <b>instancji</b> rozdziela też dwa psy obok siebie. {{pojecie-segmentacja|segmentacja}} {{pojecie-u-net|U-Net}}",
  "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><rect x=\"6\" y=\"36\" width=\"7\" height=\"7\" fill=\"#2e2f37\"/><rect x=\"14\" y=\"36\" width=\"7\" height=\"7\" fill=\"#f3d48a\"/><rect x=\"22\" y=\"36\" width=\"7\" height=\"7\" fill=\"#f3d48a\"/><rect x=\"30\" y=\"36\" width=\"7\" height=\"7\" fill=\"#2e2f37\"/><rect x=\"6\" y=\"44\" width=\"7\" height=\"7\" fill=\"#2e2f37\"/><rect x=\"14\" y=\"44\" width=\"7\" height=\"7\" fill=\"#f3d48a\"/><rect x=\"22\" y=\"44\" width=\"7\" height=\"7\" fill=\"#f3d48a\"/><rect x=\"30\" y=\"44\" width=\"7\" height=\"7\" fill=\"#2e2f37\"/><rect x=\"6\" y=\"52\" width=\"7\" height=\"7\" fill=\"#2e2f37\"/><rect x=\"14\" y=\"52\" width=\"7\" height=\"7\" fill=\"#f3d48a\"/><rect x=\"22\" y=\"52\" width=\"7\" height=\"7\" fill=\"#2e2f37\"/><rect x=\"30\" y=\"52\" width=\"7\" height=\"7\" fill=\"#2e2f37\"/><rect x=\"6\" y=\"60\" width=\"7\" height=\"7\" fill=\"#2e2f37\"/><rect x=\"14\" y=\"60\" width=\"7\" height=\"7\" fill=\"#f3d48a\"/><rect x=\"22\" y=\"60\" width=\"7\" height=\"7\" fill=\"#f3d48a\"/><rect x=\"30\" y=\"60\" width=\"7\" height=\"7\" fill=\"#2e2f37\"/><rect x=\"292\" y=\"36\" width=\"7\" height=\"7\" fill=\"#e8dfc6\"/><rect x=\"300\" y=\"36\" width=\"7\" height=\"7\" fill=\"#3f7a52\"/><rect x=\"308\" y=\"36\" width=\"7\" height=\"7\" fill=\"#3f7a52\"/><rect x=\"316\" y=\"36\" width=\"7\" height=\"7\" fill=\"#e8dfc6\"/><rect x=\"292\" y=\"44\" width=\"7\" height=\"7\" fill=\"#e8dfc6\"/><rect x=\"300\" y=\"44\" width=\"7\" height=\"7\" fill=\"#3f7a52\"/><rect x=\"308\" y=\"44\" width=\"7\" height=\"7\" fill=\"#3f7a52\"/><rect x=\"316\" y=\"44\" width=\"7\" height=\"7\" fill=\"#e8dfc6\"/><rect x=\"292\" y=\"52\" width=\"7\" height=\"7\" fill=\"#e8dfc6\"/><rect x=\"300\" y=\"52\" width=\"7\" height=\"7\" fill=\"#3f7a52\"/><rect x=\"308\" y=\"52\" width=\"7\" height=\"7\" fill=\"#3f7a52\"/><rect x=\"316\" y=\"52\" width=\"7\" height=\"7\" fill=\"#e8dfc6\"/><rect x=\"292\" y=\"60\" width=\"7\" height=\"7\" fill=\"#e8dfc6\"/><rect x=\"300\" y=\"60\" width=\"7\" height=\"7\" fill=\"#3f7a52\"/><rect x=\"308\" y=\"60\" width=\"7\" height=\"7\" fill=\"#3f7a52\"/><rect x=\"316\" y=\"60\" width=\"7\" height=\"7\" fill=\"#e8dfc6\"/><rect x=\"52\" y=\"20\" width=\"16\" height=\"64\" rx=\"2\" fill=\"#3d6a8a\"/><rect x=\"96\" y=\"44\" width=\"16\" height=\"40\" rx=\"2\" fill=\"#3d6a8a\"/><rect x=\"150\" y=\"82\" width=\"20\" height=\"22\" rx=\"2\" fill=\"#2e2f37\"/><rect x=\"208\" y=\"44\" width=\"16\" height=\"40\" rx=\"2\" fill=\"#3f7a52\"/><rect x=\"252\" y=\"20\" width=\"16\" height=\"64\" rx=\"2\" fill=\"#3f7a52\"/><line x1=\"40\" y1=\"52\" x2=\"52\" y2=\"52\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><line x1=\"68\" y1=\"70\" x2=\"96\" y2=\"74\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><line x1=\"112\" y1=\"80\" x2=\"150\" y2=\"92\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><line x1=\"170\" y1=\"92\" x2=\"208\" y2=\"80\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><line x1=\"224\" y1=\"74\" x2=\"252\" y2=\"70\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><line x1=\"268\" y1=\"52\" x2=\"290\" y2=\"52\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><line x1=\"68\" y1=\"28\" x2=\"252\" y2=\"28\" stroke=\"#c62f22\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/><polygon points=\"246,24 252,28 246,32\" fill=\"#c62f22\"/><line x1=\"112\" y1=\"52\" x2=\"208\" y2=\"52\" stroke=\"#c62f22\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/><polygon points=\"202,48 208,52 202,56\" fill=\"#c62f22\"/><text x=\"160\" y=\"20\" font-size=\"9.5\" fill=\"#c62f22\" text-anchor=\"middle\">mosty</text><text x=\"22\" y=\"80\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">obraz</text><text x=\"307\" y=\"80\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">maska</text><text x=\"160\" y=\"116\" font-size=\"9\" fill=\"#5b5346\" text-anchor=\"middle\">dno</text><text x=\"82\" y=\"132\" font-size=\"9.5\" fill=\"#3d6a8a\" text-anchor=\"middle\">koder: zmniejsza</text><text x=\"238\" y=\"132\" font-size=\"9.5\" fill=\"#3f7a52\" text-anchor=\"middle\">dekoder: powiększa</text></svg>",
    "leg": "Koder zmniejsza obraz i rozpoznaje, co na nim jest. Dekoder powiększa go z powrotem do pełnego rozmiaru. Mosty doklejają dekoderowi ostre szczegóły z kodera — dzięki nim wie, GDZIE dokładnie biegnie brzeg. {{metoda-ml-upsampling2d|UpSampling2D}} {{metoda-ml-layers-concatenate|Concatenate — most}}"
  },
  "kiedy": {
    "tak": "potrzebny jest kształt obiektu co do piksela; liczysz pole (ile procent zdjęcia to las, jak duża jest plama); masz maski do nauki albo możesz wskazać obiekt punktem lub ramką (SAM).",
    "nie": "wystarczy wiedzieć, gdzie mniej więcej jest obiekt — detekcja z ramkami jest prostsza; pytasz tylko „co jest na zdjęciu?”; nie masz masek, a obiekty nie są zwykłymi rzeczami z gotowych zbiorów."
  },
  "pokretla": {
    "intro": "",
    "tytul": "4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)",
    "lista": [
      "mosty ({{metoda-ml-layers-concatenate|Concatenate}}) — doklejają do dekodera mapę z kodera z tego samego poziomu. Bez nich przy depth=3 IoU testu spada z 0,746 do 0,670.",
      "depth — ile razy koder zmniejsza obraz o połowę. Głębiej = sieć widzi większy kawałek naraz, ale bez mostów gubi szczegóły brzegów.",
      "{{sp-filters|filters}} — ile map na pierwszym poziomie (na każdym następnym 2 razy więcej). 16 zamiast 4 przy depth=2: IoU 0,752 zamiast 0,726, ale prawie 16 razy więcej wag."
    ]
  },
  "suwak": {
    "typ": "siatka",
    "etyk": "POKRĘĆ: mosty × depth → IoU TRENING vs TEST (PRAWDZIWE WYNIKI, ZASZUMIONE CYFRY 8 × 8)",
    "leg": "Te same dane i ta sama sieć co w haśle {{metoda-ml-unet|U-Net}}: cyfry load_digits 8 × 8 z mocnym szumem, sieć zaznacza piksele kreski (maska 0 / 1). filters=16, 30 epok, podział random_state=0. Miara: IoU kreski. Wyniki policzył wcześniej Keras 3.15.1 (TensorFlow 2.21.0). Słupki od 0,50 do 0,80.",
    "par": [
      {
        "n": "mosty",
        "w": [
          "tak",
          "nie"
        ],
        "start": 0,
        "pod": "(Concatenate z koderem)"
      },
      {
        "n": "depth",
        "w": [
          "1",
          "2",
          "3"
        ],
        "start": 1,
        "pod": "(ile razy zmniejszyć obraz o połowę)"
      }
    ],
    "miary": [
      {
        "n": "IoU trening",
        "kolor": "#3d6a8a",
        "skala": [
          0.5,
          0.8
        ],
        "d": 3
      },
      {
        "n": "IoU test",
        "kolor": "#3f7a52",
        "skala": [
          0.5,
          0.8
        ],
        "d": 3
      }
    ],
    "info": [
      "wag w sieci"
    ],
    "mapa": 1,
    "w": {
      "0.0": {
        "m": [
          0.752,
          0.738
        ],
        "i": [
          11745
        ],
        "c": "Z mostami, depth=1: obraz zmniejszony tylko raz (8 × 8 → 4 × 4). Test 0,738 — już lepiej niż samo progowanie jasności (0,614)."
      },
      "0.1": {
        "m": [
          0.789,
          0.752
        ],
        "i": [
          57921
        ],
        "c": "Ustawienie z hasła: depth=2 z mostami. Najlepszy test w siatce: 0,752."
      },
      "0.2": {
        "m": [
          0.78,
          0.746
        ],
        "i": [
          242433
        ],
        "c": "depth=3: dno litery U to mapa 1 × 1. Z mostami test prawie się nie zmienia (0,746), a wag jest 4 razy więcej."
      },
      "1.0": {
        "m": [
          0.74,
          0.725
        ],
        "i": [
          9441
        ],
        "c": "Bez mostów przy depth=1 różnica jest mała: 0,725 zamiast 0,738. Po jednym zmniejszeniu szczegóły jeszcze nie giną."
      },
      "1.1": {
        "m": [
          0.752,
          0.716
        ],
        "i": [
          46401
        ],
        "c": "Bez mostów, depth=2: test 0,716 zamiast 0,752. Dekoder wie, jaka to cyfra, ale gorzej wie, gdzie biegnie kreska."
      },
      "1.2": {
        "m": [
          0.714,
          0.67
        ],
        "i": [
          194049
        ],
        "c": "Bez mostów, depth=3: wszystko musi przejść przez mapę 1 × 1. Test spada do 0,670 — najgorzej w siatce."
      }
    }
  },
  "czytanie": "Sieć daje dla każdego piksela liczbę 0–1: szansę „to kreska”. Maskę robisz progiem: <code>p &gt; 0.5</code>.<br>Ocena to {{metoda-ml-iou|IoU}}: wspólne piksele obiektu ÷ piksele obiektu u sieci albo w prawdzie. 0,752 = trzy czwarte się pokrywają.<br>Przy wielu klasach liczysz IoU każdej klasy i uśredniasz (mIoU). DeepLab oddaje dla każdego piksela tyle liczb, ile klas; klasa piksela to <code>argmax</code>.",
  "pulapki": [
    "<b>Bez mostów.</b> depth=3 bez Concatenate: cała informacja idzie przez mapę 1 × 1. IoU testu 0,670 zamiast 0,746 z mostami. Przy filters=4 jeszcze gorzej: 0,567 zamiast 0,733. {{metoda-ml-unet|U-Net}}",
    "<b>Accuracy kłamie na maskach.</b> Gdy obiekt zajmuje 5% obrazu, model, który wszędzie mówi „tło”, ma accuracy 95%, a IoU obiektu 0. Maski oceniaj przez {{metoda-ml-iou|IoU}}.",
    "<b>Semantyczna nie liczy sztuk.</b> DeepLab maluje wszystkie auta jednym kolorem — dwóch aut obok siebie nie rozdzieli. Do liczenia i rozdzielania obiektów weź {{metoda-ml-mask-rcnn|Mask R-CNN}}."
  ],
  "kod": "import numpy as np\nfrom sklearn.datasets import load_digits\nfrom sklearn.model_selection import train_test_split\nimport keras\nfrom keras import layers\n\nX, _ = load_digits(return_X_y=True)\nczyste = X.reshape(-1, 8, 8, 1) / 16\nszum = np.random.default_rng(0).normal(0, 0.35, czyste.shape)\nX = (czyste + szum).clip(0, 1)   # zaszumione cyfry — to dostaje sieć\nY = (czyste > 0.5).astype(\"float32\")   # maska: 1 = kreska cyfry\nX_train, X_test, y_train, y_test = train_test_split(X, Y, random_state=0)\n\nkeras.utils.set_random_seed(0)   # te same liczby przy każdym uruchomieniu\n\n\ndef unet(input_shape, num_classes=1, filters=16, depth=2, mosty=True):\n    wejscie = keras.Input(shape=input_shape)\n    x, zapamietane = wejscie, []\n    for i in range(depth):   # koder: konwolucja, zapamiętaj, zmniejsz\n        f = filters * 2**i   # na każdym poziomie 2 × więcej map\n        x = layers.Conv2D(f, 3, padding=\"same\", activation=\"relu\")(x)\n        zapamietane.append(x)\n        x = layers.MaxPooling2D(2)(x)\n    f = filters * 2**depth   # dno litery U\n    x = layers.Conv2D(f, 3, padding=\"same\", activation=\"relu\")(x)\n    for i in reversed(range(depth)):   # dekoder: powiększ, doklej most\n        x = layers.UpSampling2D(2)(x)\n        if mosty:\n            x = layers.Concatenate()([x, zapamietane[i]])\n        f = filters * 2**i\n        x = layers.Conv2D(f, 3, padding=\"same\", activation=\"relu\")(x)\n    wyjscie = layers.Conv2D(num_classes, 1, activation=\"sigmoid\")(x)\n    return keras.Model(inputs=wejscie, outputs=wyjscie)\n\n\nmodel = unet(input_shape=(8, 8, 1), depth=2, filters=16, mosty=True)\nmodel.compile(\n    optimizer=\"adam\",\n    loss=\"binary_crossentropy\",\n    metrics=[\"accuracy\"],\n)\nmodel.fit(X_train, y_train, epochs=30, verbose=0)\n\np = model.predict(X_test, verbose=0) > 0.5\niou = (p & (y_test > 0.5)).sum() / (p | (y_test > 0.5)).sum()\nprint(f\"wag: {model.count_params()}   IoU kreski (test): {iou:.3f}\")",
  "wynik": "wag: 57921   IoU kreski (test): 0.752",
  "klasy": [
    "unet",
    "U-Net",
    "deeplabv3_resnet50",
    "DeepLabV3",
    "maskrcnn_resnet50_fpn",
    "MaskRCNN",
    "MaskRCNNPredictor",
    "SAM",
    "Segment Anything"
  ],
  "sciezka": {
    "pojecie": "pojecie-segmentacja",
    "haslo": "metoda-ml-unet"
  },
  "potem": [
    "<b>Czy sieć bije prosty próg?</b> Samo progowanie jasności (piksel &gt; 0,5) daje tu IoU 0,614, U-Net — 0,752. Zawsze porównaj z takim punktem odniesienia. {{metoda-ml-iou|IoU}}",
    "<b>Mało masek do nauki?</b> Weź gotową sieć: {{metoda-ml-deeplab|DeepLab}} do zwykłych scen albo {{metoda-ml-sam|SAM}} — wskazujesz obiekt punktem lub ramką i dostajesz maskę bez uczenia.",
    "<b>Trzeba rozdzielić obiekty?</b> Gdy liczysz sztuki (komórki, owoce), użyj {{metoda-ml-mask-rcnn|Mask R-CNN}} — każdy obiekt dostaje własną maskę.",
    "<b>Czy brzegi są dobre?</b> Obejrzyj maski obok prawdy, nie tylko średnie IoU. Dekoder może powiększać mapę przez {{metoda-ml-upsampling2d|UpSampling2D}} albo uczący się {{metoda-ml-conv2d-transpose|Conv2DTranspose}}."
  ],
  "hasla": [
    [
      "metoda-ml-unet",
      "U-Net",
      "segmentacja budowana samodzielnie w Keras — pokrętła mosty, depth i filters"
    ],
    [
      "metoda-ml-deeplab",
      "DeepLab",
      "gotowa segmentacja semantyczna torchvision (21 klas)"
    ],
    [
      "metoda-ml-mask-rcnn",
      "Mask R-CNN",
      "ramka, klasa i maska każdego obiektu (segmentacja instancji)"
    ],
    [
      "metoda-ml-sam",
      "SAM",
      "maska dowolnego obiektu wskazanego punktem albo ramką, bez uczenia"
    ],
    [
      "sp-bboxes",
      "bboxes",
      "ramka wokół obiektu dla SAM (Słownik parametrów)"
    ],
    [
      "sp-points",
      "points",
      "punkty wskazujące obiekt dla SAM (Słownik parametrów)"
    ]
  ],
  "porownaj": {
    "etyk": "8 · PORÓWNAJ (DANE Z HASEŁ)",
    "kol": [
      "model",
      "co daje",
      "wag / rozmiar",
      "wynik z hasła",
      "kiedy brać"
    ],
    "wyroznij": 0,
    "wiersze": [
      [
        "U-Net (depth 2, filters 16, mosty)",
        "maska 0 / 1, uczysz sam",
        "57 921",
        "IoU 0,752 (cyfry 8 × 8)",
        "masz własne maski"
      ],
      [
        "U-Net bez mostów",
        "to samo",
        "46 401",
        "IoU 0,716",
        "gorzej trafia w brzegi"
      ],
      [
        "samo progowanie jasności",
        "piksel > 0,5 → kreska",
        "0",
        "IoU 0,614",
        "punkt odniesienia — sieć ma go pobić"
      ],
      [
        "DeepLabV3 (ResNet50)",
        "klasa każdego piksela, 21 klas",
        "—",
        "21 liczb na każdy piksel",
        "zwykłe sceny: droga, auta, ludzie"
      ],
      [
        "Mask R-CNN (ResNet50)",
        "ramka, klasa i maska każdego obiektu",
        "44,5 mln",
        "maska o rozmiarze zdjęcia na każdy obiekt",
        "trzeba rozdzielić obiekty"
      ],
      [
        "SAM (mobile_sam.pt)",
        "maska tego, co wskażesz",
        "ok. 40 MB",
        "1 maska, ok. 20% zdjęcia",
        "nowe rzeczy bez uczenia"
      ]
    ],
    "linki": "{{w:karta/cnn|karta: Sieć konwolucyjna}} {{w:karta/detekcja|karta: Wykrywanie obiektów}} {{metoda-ml-unet|Leksykon: U-Net}} {{pojecie-segmentacja|segmentacja}} {{pojecie-zadania-cv|zadania widzenia komputerowego}}"
  },
  "warsztat": false
},
{
  "id": "twarze",
  "nazwa": "Rozpoznawanie twarzy",
  "rodzaj": "zdjęcie → kto to?",
  "gotowa": true,
  "haslo": "metoda-ml-facenet",
  "znaczki": [
    "Haar · MTCNN · RetinaFace · FaceNet · ArcFace",
    "twarze"
  ],
  "lead": "Dwa kroki: najpierw znajdź twarz na zdjęciu, potem zamień ją w listę liczb. Dwie twarze tej samej osoby dają podobne liczby.",
  "doCzego": "Odblokowuje telefon twarzą, grupuje zdjęcia według osób, liczy ludzi przed kamerą. <b>Wykrywanie</b> mówi, gdzie jest twarz, <b>rozpoznawanie</b> — czyja to twarz. Nową osobę dodajesz bez uczenia: zapisujesz jej wektor. {{pojecie-rozpoznawanie-twarzy|rozpoznawanie twarzy}} {{pojecie-embedding|embedding}}",
  "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><g transform=\"rotate(-18 40 62)\"><ellipse cx=\"40\" cy=\"62\" rx=\"20\" ry=\"25\" fill=\"#f3d48a\"/><circle cx=\"32\" cy=\"56\" r=\"2.8\" fill=\"#2e2f37\"/><circle cx=\"48\" cy=\"56\" r=\"2.8\" fill=\"#2e2f37\"/><path d=\"M32 72 Q40 78 48 72\" stroke=\"#2e2f37\" stroke-width=\"1.6\" fill=\"none\"/></g><rect x=\"14\" y=\"31\" width=\"52\" height=\"62\" fill=\"none\" stroke=\"#c62f22\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><ellipse cx=\"115\" cy=\"62\" rx=\"20\" ry=\"25\" fill=\"#f3d48a\"/><circle cx=\"107\" cy=\"56\" r=\"2.8\" fill=\"#2e2f37\"/><circle cx=\"123\" cy=\"56\" r=\"2.8\" fill=\"#2e2f37\"/><path d=\"M107 72 Q115 78 123 72\" stroke=\"#2e2f37\" stroke-width=\"1.6\" fill=\"none\"/><line x1=\"100\" y1=\"56\" x2=\"130\" y2=\"56\" stroke=\"#3d6a8a\" stroke-width=\"1\" stroke-dasharray=\"2 2\"/><rect x=\"170\" y=\"57.2\" width=\"10\" height=\"34.8\" fill=\"#3d6a8a\"/><rect x=\"183\" y=\"68.6\" width=\"10\" height=\"23.4\" fill=\"#3d6a8a\"/><rect x=\"196\" y=\"62.6\" width=\"10\" height=\"29.4\" fill=\"#3d6a8a\"/><rect x=\"209\" y=\"63.8\" width=\"10\" height=\"28.2\" fill=\"#3d6a8a\"/><line x1=\"166\" y1=\"92\" x2=\"222\" y2=\"92\" stroke=\"#5b5346\" stroke-width=\"1\"/><rect x=\"248\" y=\"40\" width=\"74\" height=\"44\" rx=\"5\" fill=\"#3f7a52\"/><text x=\"285\" y=\"58\" font-size=\"10\" fill=\"#fff\" text-anchor=\"middle\" font-family=\"monospace\">0,99 &gt; 0,7</text><text x=\"285\" y=\"74\" font-size=\"9.5\" fill=\"#fff\" text-anchor=\"middle\">ta sama osoba</text><line x1=\"70\" y1=\"62\" x2=\"86\" y2=\"62\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><polygon points=\"86,58 92,62 86,66\" fill=\"#8a6d2f\"/><line x1=\"140\" y1=\"62\" x2=\"158\" y2=\"62\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><polygon points=\"158,58 164,62 158,66\" fill=\"#8a6d2f\"/><line x1=\"226\" y1=\"62\" x2=\"240\" y2=\"62\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><polygon points=\"240,58 246,62 240,66\" fill=\"#8a6d2f\"/><text x=\"40\" y=\"122\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">1 · znajdź</text><text x=\"115\" y=\"122\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">2 · wyrównaj</text><text x=\"194\" y=\"122\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">3 · wektor</text><text x=\"285\" y=\"122\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">4 · porównaj</text></svg>",
    "leg": "Detektor (Haar, MTCNN, RetinaFace) znajduje twarz i punkty oczu. Twarz się obraca, żeby oczy leżały poziomo. Sieć (FaceNet, ArcFace) robi z niej wektor. Na końcu podobieństwo cosinusowe i próg. {{metoda-ml-mtcnn|MTCNN}} {{metoda-ml-cosine-similarity|podobieństwo cosinusowe}}"
  },
  "kiedy": {
    "tak": "chcesz sprawdzić, czy na dwóch zdjęciach jest ta sama osoba; masz bazę znanych osób i dokładasz nowe bez uczenia; liczysz albo zamazujesz twarze na zdjęciach.",
    "nie": "nie masz zgody ludzi na zbieranie ich twarzy — to dane biometryczne (RODO, AI Act); szukasz zwykłych obiektów — weź detekcję; nie możesz sprawdzić modelu osobno dla różnych grup ludzi."
  },
  "pokretla": {
    "intro": "",
    "tytul": "4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)",
    "lista": [
      "próg podobieństwa — od kiedy dwa wektory to „ta sama osoba”. FaceNet: podobieństwo powyżej ok. 0,7; ArcFace w deepface: odległość poniżej 0,68 ({{sp-distance-metric|distance_metric}}).",
      "{{sp-minneighbors|minNeighbors}} (Haar), {{sp-thresholds|thresholds}} (MTCNN), {{sp-min-detection-confidence|min_detection_confidence}} (MediaPipe) — jak pewny ma być detektor. Haar przy minNeighbors=1 dał 2 ramki (jedna fałszywa), przy 5 — jedną.",
      "{{sp-model-name|model_name}} — która sieć robi wektor: VGG-Face (4096 liczb), Facenet (128), Facenet512 (512), ArcFace (512, dziś standard). Każda ma własny próg."
    ]
  },
  "suwak": {
    "typ": "siatka",
    "etyk": "POKRĘĆ: próg podobieństwa → KTO PRZEJDZIE (PRAWDZIWE WYNIKI, WEKTORY Z HASŁA)",
    "leg": "Ten sam przykład co w haśle {{metoda-ml-facenet|FaceNet}}: zapisany wektor Ani porównany z drugim zdjęciem Ani i ze zdjęciem Basi (wektory po 4 liczby zamiast 512, długość 1). Podobieństwa policzył kod z hasła (numpy). Trzeci słupek to próg. Słupki od 0 do 1.",
    "par": [
      {
        "n": "próg",
        "w": [
          "0,4",
          "0,7",
          "0,9",
          "0,995"
        ],
        "start": 1,
        "pod": "(podobieństwo, od którego „to ta sama osoba”)"
      }
    ],
    "miary": [
      {
        "n": "Ania 2",
        "kolor": "#3f7a52",
        "skala": [
          0,
          1
        ],
        "d": 3
      },
      {
        "n": "Basia",
        "kolor": "#c62f22",
        "skala": [
          0,
          1
        ],
        "d": 3
      },
      {
        "n": "próg",
        "kolor": "#8a6d2f",
        "skala": [
          0,
          1
        ],
        "d": 3
      }
    ],
    "info": [
      "Ania 2 (ta sama osoba)",
      "Basia (inna osoba)"
    ],
    "w": {
      "0": {
        "m": [
          0.99,
          0.5,
          0.4
        ],
        "i": [
          "ta sama osoba ✓",
          "ta sama osoba ✗ (pomyłka)"
        ],
        "c": "Próg za niski: Basia ma podobieństwo 0,500 i też przechodzi. System wpuściłby obcą osobę — najgorszy błąd przy odblokowaniu telefonu."
      },
      "1": {
        "m": [
          0.99,
          0.5,
          0.7
        ],
        "i": [
          "ta sama osoba ✓",
          "ktoś inny ✓"
        ],
        "c": "Ustawienie z hasła: próg 0,7. Ania 2 (0,990) przechodzi, Basia (0,500) nie. Obie decyzje dobre."
      },
      "2": {
        "m": [
          0.99,
          0.5,
          0.9
        ],
        "i": [
          "ta sama osoba ✓",
          "ktoś inny ✓"
        ],
        "c": "Próg 0,9 dalej rozdziela obie pary. Tu między 0,500 a 0,990 jest duży zapas — na prawdziwych zdjęciach bywa dużo mniejszy."
      },
      "3": {
        "m": [
          0.99,
          0.5,
          0.995
        ],
        "i": [
          "ktoś inny ✗ (pomyłka)",
          "ktoś inny ✓"
        ],
        "c": "Próg za wysoki: nawet Ania 2 (0,990) nie przechodzi. Telefon nie wpuści właścicielki."
      }
    }
  },
  "czytanie": "Detektor oddaje <b>ramkę</b> i <b>pewność</b>, często też punkty oczu, nosa i ust. Uwaga na zapis: Haar i MediaPipe dają [x, y, w, h], MTCNN i RetinaFace [x1, y1, x2, y2].<br>Sieć do rozpoznawania oddaje <b>wektor</b>: FaceNet i ArcFace 512 liczb, VGG-Face 4096.<br>Decyzja = podobieństwo i próg. deepface podaje <b>odległość</b> = 1 − podobieństwo: 0,312 przy progu 0,68 → ta sama osoba. {{metoda-ml-arcface|ArcFace}}",
  "pulapki": [
    "<b>Zły próg.</b> Przy progu 0,4 przechodzi obca osoba (podobieństwo 0,500). Przy 0,995 nie przechodzi właścicielka (0,990). Próg dobierasz na prawdziwych parach zdjęć, osobno dla każdego modelu.",
    "<b>Za mało „sąsiadek” w Haar.</b> minNeighbors=1 dał na zdjęciu astronautki 2 ramki, w tym jedną fałszywą. minNeighbors=5 — jedną, prawdziwą. {{metoda-ml-haar-cascade|Haar Cascades}}",
    "<b>Ramka [x, y, w, h] liczona jak [x1, y1, x2, y2].</b> Haar i MediaPipe zapisują róg i rozmiar. Bez przeliczenia dobra ramka ma IoU 0,47 zamiast 0,78. Przelicz: x2 = x + w, y2 = y + h.",
    "<b>Krzywa twarz.</b> Oczy z RetinaFace leżą w punktach (257, 209) i (374, 251): twarz jest przechylona o 19,7°. Przed rozpoznawaniem obróć ją, żeby oczy leżały poziomo. {{metoda-ml-retinaface|RetinaFace}}"
  ],
  "kod": "import numpy as np\n\n# wektory twarzy (tu 4 liczby zamiast 512), długość 1\nania_1 = np.array([0.5, 0.5, 0.5, 0.5])\nania_2 = np.array([0.6, 0.4, 0.5, 0.48])\nbasia = np.array([0.1, 0.9, -0.3, 0.3])\nania_2 = ania_2 / np.linalg.norm(ania_2)\nbasia = basia / np.linalg.norm(basia)\n\n# podobieństwo cosinusowe = suma iloczynów (wektory długości 1)\nfor nazwa, w in [(\"ania_2\", ania_2), (\"basia\", basia)]:\n    s = float(ania_1 @ w)\n    print(nazwa, round(s, 3), \"→ ta sama osoba\" if s > 0.7 else \"→ ktoś inny\")",
  "wynik": "ania_2 0.99 → ta sama osoba\nbasia 0.5 → ktoś inny",
  "klasy": [
    "CascadeClassifier",
    "detectMultiScale",
    "Haar Cascades",
    "MTCNN",
    "RetinaFace",
    "detect_faces",
    "FaceDetectorOptions",
    "FaceDetector",
    "MediaPipe",
    "InceptionResnetV1",
    "FaceNet",
    "ArcFace",
    "DeepFace.verify",
    "VGGFace",
    "DeepFace.represent"
  ],
  "sciezka": {
    "pojecie": "pojecie-rozpoznawanie-twarzy",
    "haslo": "metoda-ml-facenet"
  },
  "potem": [
    "<b>Jak często się myli?</b> Na wielu parach zdjęć policz dwa błędy: obca osoba wpuszczona i właściciel odrzucony. Od ich kosztu zależy próg. {{pojecie-macierz-pomylek|macierz pomyłek}}",
    "<b>Czy działa tak samo dla wszystkich?</b> Twarz to dane biometryczne. Sprawdzaj model na zróżnicowanym zbiorze i podawaj wyniki osobno dla grup ludzi. {{pojecie-rozpoznawanie-twarzy|rozpoznawanie twarzy i etyka}}",
    "<b>Duża baza osób?</b> Zamiast porównywać z każdym po kolei, szukaj najbliższego wektora: DeepFace.find albo NearestNeighbors. {{metoda-ml-vggface|DeepFace.represent}}",
    "<b>Lepsze wektory?</b> Zamień FaceNet na {{metoda-ml-arcface|ArcFace}} — uczony z marginesem kąta, rozsuwa różne osoby dalej od siebie."
  ],
  "hasla": [
    [
      "metoda-ml-haar-cascade",
      "Haar Cascades",
      "szybkie wykrywanie twarzy bez sieci (OpenCV)"
    ],
    [
      "metoda-ml-mtcnn",
      "MTCNN",
      "twarz + 5 punktów, wycięta twarz 160 × 160 pod FaceNet"
    ],
    [
      "metoda-ml-retinaface",
      "RetinaFace",
      "najdokładniejszy detektor twarzy (ramka + 5 punktów)"
    ],
    [
      "metoda-ml-mediapipe-twarze",
      "MediaPipe",
      "bardzo lekki detektor na żywo z kamery i telefonu"
    ],
    [
      "metoda-ml-facenet",
      "FaceNet",
      "twarz → wektor 512 liczb, porównanie progiem"
    ],
    [
      "metoda-ml-arcface",
      "ArcFace",
      "czy to ta sama osoba? (DeepFace.verify) — dziś standard"
    ],
    [
      "metoda-ml-vggface",
      "VGGFace",
      "wektory twarzy jedną linijką (DeepFace.represent)"
    ],
    [
      "sp-scalefactor",
      "scaleFactor",
      "o ile zmniejszać zdjęcie w Haar (Słownik parametrów)"
    ],
    [
      "sp-minneighbors",
      "minNeighbors",
      "ile trafień obok siebie to twarz, Haar (Słownik parametrów)"
    ],
    [
      "sp-minsize",
      "minSize",
      "najmniejsza szukana twarz, Haar (Słownik parametrów)"
    ],
    [
      "sp-thresholds",
      "thresholds",
      "trzy progi pewności MTCNN (Słownik parametrów)"
    ],
    [
      "sp-min-face-size",
      "min_face_size",
      "najmniejsza szukana twarz, MTCNN (Słownik parametrów)"
    ],
    [
      "sp-keep-all",
      "keep_all",
      "wszystkie twarze czy jedna, MTCNN (Słownik parametrów)"
    ],
    [
      "sp-min-detection-confidence",
      "min_detection_confidence",
      "próg pewności MediaPipe (Słownik parametrów)"
    ],
    [
      "sp-classify",
      "classify",
      "wektor twarzy czy szanse osób, FaceNet (Słownik parametrów)"
    ],
    [
      "sp-model-name",
      "model_name",
      "która sieć robi wektor w deepface (Słownik parametrów)"
    ],
    [
      "sp-distance-metric",
      "distance_metric",
      "jak liczyć odległość wektorów w deepface (Słownik parametrów)"
    ]
  ],
  "porownaj": {
    "etyk": "8 · PORÓWNAJ (DANE Z HASEŁ)",
    "kol": [
      "model",
      "krok",
      "co oddaje",
      "rozmiar",
      "kiedy brać"
    ],
    "wyroznij": 4,
    "wiersze": [
      [
        "Haar Cascades (OpenCV)",
        "wykrywanie",
        "ramka [x, y, w, h]",
        "bez sieci, plik .xml",
        "bez GPU, twarze z przodu"
      ],
      [
        "MTCNN",
        "wykrywanie",
        "ramka + 5 punktów, twarz 160 × 160",
        "3 małe sieci",
        "przygotowanie twarzy pod FaceNet"
      ],
      [
        "RetinaFace",
        "wykrywanie",
        "ramka + 5 punktów",
        "wagi ok. 120 MB",
        "tłum, profil, maseczki"
      ],
      [
        "MediaPipe (BlazeFace)",
        "wykrywanie",
        "ramka [x, y, w, h] + 6 punktów",
        "ok. 230 KB",
        "kamera na żywo, telefon"
      ],
      [
        "FaceNet (InceptionResnetV1)",
        "rozpoznawanie",
        "wektor 512 liczb",
        "23,5 mln wag",
        "PyTorch, razem z MTCNN"
      ],
      [
        "ArcFace (deepface)",
        "rozpoznawanie",
        "wektor 512 liczb, próg 0,68",
        "wagi ok. 130 MB",
        "najlepsza trafność — dziś standard"
      ],
      [
        "VGGFace (deepface)",
        "rozpoznawanie",
        "wektor 4096 liczb",
        "wagi ok. 580 MB",
        "domyślny w deepface, starszy"
      ]
    ],
    "linki": "{{w:karta/detekcja|karta: Wykrywanie obiektów}} {{w:karta/cnn|karta: Sieć konwolucyjna}} {{metoda-ml-facenet|Leksykon: FaceNet}} {{pojecie-rozpoznawanie-twarzy|rozpoznawanie twarzy}} {{pojecie-embedding|embedding}}"
  },
  "warsztat": false
},
    // 17.12 karty 2.0 runda 2 — nowe-gen-tekst
{
  "id": "generatywne",
  "nazwa": "Sieci generatywne (GAN)",
  "rodzaj": "szum → nowy obraz",
  "gotowa": true,
  "haslo": "metoda-ml-gan",
  "znaczki": [
    "GAN · StyleGAN · Real-ESRGAN",
    "tworzenie obrazów"
  ],
  "lead": "Dwie sieci grają ze sobą jak fałszerz i policjant. Generator robi podróbki z losowych liczb, dyskryminator zgaduje, co jest prawdziwe. Z każdą rundą obie są lepsze.",
  "doCzego": "<b>Tworzy nowe przykłady</b> podobne do prawdziwych: twarze osób, które nie istnieją ({{metoda-ml-stylegan|StyleGAN}}), albo ostre powiększenie małego zdjęcia ({{metoda-ml-esrgan|ESRGAN}}). Nie mówi, co jest na obrazku — rysuje coś nowego. {{metoda-ml-gan|GAN}} {{pojecie-zastosowania-cnn|zastosowania CNN}}",
  "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><rect x=\"8\" y=\"84\" width=\"34\" height=\"34\" rx=\"4\" fill=\"#e8dfc6\"/><circle cx=\"16\" cy=\"92\" r=\"2.5\" fill=\"#5b5346\"/><circle cx=\"31\" cy=\"95\" r=\"2.5\" fill=\"#5b5346\"/><circle cx=\"24\" cy=\"102\" r=\"2.5\" fill=\"#5b5346\"/><circle cx=\"15\" cy=\"110\" r=\"2.5\" fill=\"#5b5346\"/><circle cx=\"34\" cy=\"110\" r=\"2.5\" fill=\"#5b5346\"/><text x=\"25\" y=\"78\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">szum</text><line x1=\"44\" y1=\"101\" x2=\"58\" y2=\"101\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><polygon points=\"58,97 65,101 58,105\" fill=\"#8a6d2f\"/><rect x=\"67\" y=\"84\" width=\"40\" height=\"34\" rx=\"5\" fill=\"#2e2f37\"/><text x=\"87\" y=\"106\" font-size=\"12\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">G</text><line x1=\"109\" y1=\"101\" x2=\"123\" y2=\"101\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><polygon points=\"123,97 130,101 123,105\" fill=\"#8a6d2f\"/><rect x=\"132\" y=\"86\" width=\"30\" height=\"30\" rx=\"3\" fill=\"#c9b88a\"/><text x=\"147\" y=\"80\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">podróbka</text><rect x=\"132\" y=\"22\" width=\"30\" height=\"30\" rx=\"3\" fill=\"#3d6a8a\"/><text x=\"147\" y=\"16\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">prawdziwy</text><line x1=\"164\" y1=\"40\" x2=\"192\" y2=\"60\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><polygon points=\"189,55 197,63 186,62\" fill=\"#8a6d2f\"/><line x1=\"164\" y1=\"100\" x2=\"192\" y2=\"84\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><polygon points=\"186,82 197,81 190,89\" fill=\"#8a6d2f\"/><rect x=\"198\" y=\"54\" width=\"40\" height=\"36\" rx=\"5\" fill=\"#2e2f37\"/><text x=\"218\" y=\"77\" font-size=\"12\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">D</text><line x1=\"240\" y1=\"72\" x2=\"254\" y2=\"72\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><polygon points=\"254,68 261,72 254,76\" fill=\"#8a6d2f\"/><rect x=\"263\" y=\"56\" width=\"60\" height=\"32\" rx=\"5\" fill=\"#3f7a52\"/><text x=\"293\" y=\"76\" font-size=\"10.5\" fill=\"#fff\" text-anchor=\"middle\">0 … 1</text><text x=\"293\" y=\"49\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">prawdziwy?</text><text x=\"293\" y=\"102\" font-size=\"9\" fill=\"#8a6d2f\" text-anchor=\"middle\">koniec gry: 0,5</text><path d=\"M218,92 L218,128 L87,128 L87,122\" fill=\"none\" stroke=\"#c62f22\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/><polygon points=\"83,124 87,118 91,124\" fill=\"#c62f22\"/><text x=\"152\" y=\"138\" font-size=\"9\" fill=\"#c62f22\" text-anchor=\"middle\">G uczy się oszukać D</text></svg>",
    "leg": "Generator (G) zamienia szum w podróbkę. Dyskryminator (D) to zwykły klasyfikator 0/1: „prawdziwy czy podróbka?”. Uczą się na zmianę. Koniec gry: D mówi 0,5 o wszystkim, bo już nie odróżnia. {{metoda-ml-uczenie-sieci-2|binary cross-entropy}}"
  },
  "kiedy": {
    "tak": "chcesz nowych obrazów podobnych do tych, które masz; chcesz ostro powiększyć zdjęcia; jest gotowy generator dla Twojego rodzaju obrazów (twarze, zdjęcia); masz kartę graficzną.",
    "nie": "chcesz rozpoznać, co jest na obrazku — do tego zwykła sieć CNN; liczą się prawdziwe szczegóły (dowód, badanie) — GAN je dorysowuje; mało zdjęć i brak gotowego modelu."
  },
  "pokretla": {
    "intro": "",
    "tytul": "4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)",
    "lista": [
      "{{sp-latent-dim|latent_dim}} — ile losowych liczb dostaje generator. To jego „pokrętła” do rysowania: StyleGAN ma ich 512, prosty przykład w haśle — 8.",
      "{{sp-lr|lr}} i {{sp-betas|betas}} w Adam — nauka GAN łatwo się rozjeżdża. Klasyka DCGAN: <code>lr=0.0002</code>, <code>betas=(0.5, 0.999)</code>, a w dyskryminatorze LeakyReLU. {{metoda-ml-gan|GAN}}",
      "{{sp-truncation-psi|truncation_psi}} (StyleGAN) — ile „własnego” stylu zostaje: 1 = pełna różnorodność, 0,7 = ładne i typowe twarze, 0 = zawsze ta sama średnia twarz. {{metoda-ml-stylegan|StyleGAN}}"
    ]
  },
  "suwak": {
    "typ": "siatka",
    "etyk": "POKRĘĆ: CO MÓWI DYSKRYMINATOR → STRATA D I STRATA G (POLICZONE WZOREM BCE)",
    "leg": "Strata D = −ln D(prawdziwy) − ln(1 − D(podróbka)). Strata G = −ln D(podróbka). To wzory z hasła {{metoda-ml-gan|GAN}}; każdą kratkę policzył NumPy. Bez prawdziwej sieci — sam rachunek gry. Słupki: strata D od 0 do 2,5, strata G od 0 do 5.",
    "par": [
      {
        "n": "D(prawdziwy)",
        "w": [
          "0,99",
          "0,9",
          "0,7",
          "0,5"
        ],
        "start": 1,
        "pod": "(szansa „prawdziwy” dla prawdziwego przykładu)"
      },
      {
        "n": "D(podróbka)",
        "w": [
          "0,01",
          "0,2",
          "0,5",
          "0,8"
        ],
        "start": 1,
        "pod": "(szansa „prawdziwy” dla podróbki)"
      }
    ],
    "miary": [
      {
        "n": "strata D",
        "kolor": "#3d6a8a",
        "skala": [
          0,
          2.5
        ],
        "d": 3
      },
      {
        "n": "strata G",
        "kolor": "#c62f22",
        "skala": [
          0,
          5
        ],
        "d": 3
      }
    ],
    "mapa": 0,
    "w": {
      "0.0": {
        "m": [
          0.02,
          4.605
        ],
        "c": "D wygrywa w pełni: prawie bezbłędnie odróżnia. Strata D 0,020, a strata G 4,605 — podróbki są jeszcze bardzo słabe. Tak wygląda początek nauki."
      },
      "0.1": {
        "m": [
          0.233,
          1.609
        ],
        "c": "D jest pewny prawdziwych, a podróbce daje 0,2. Strata G 1,609 — generator dostaje jasny sygnał, że jeszcze go łapią."
      },
      "0.2": {
        "m": [
          0.703,
          0.693
        ],
        "c": "Podróbka dostaje 0,5 — D już nie wie, czy jest prawdziwa. Strata G spada do 0,693, czyli ln 2."
      },
      "0.3": {
        "m": [
          1.619,
          0.223
        ],
        "c": "D bierze podróbkę za prawdziwą (0,8). Strata G tylko 0,223, a strata D rośnie do 1,619. Teraz to dyskryminator musi się poprawić."
      },
      "1.0": {
        "m": [
          0.115,
          4.605
        ],
        "c": "Podróbka dostaje 0,01: D łapie ją bez trudu. Niska strata D (0,115) to zły znak dla gry — generator jest daleko w tyle."
      },
      "1.1": {
        "m": [
          0.329,
          1.609
        ],
        "c": "Przykład z hasła: D daje 0,9 prawdziwemu i 0,2 podróbce. Strata D 0,329, strata G 1,609. Na razie wygrywa dyskryminator."
      },
      "1.2": {
        "m": [
          0.799,
          0.693
        ],
        "c": "Podróbka już na 0,5: strata G 0,693. Strata D 0,799 — D trafia tylko dzięki prawdziwym przykładom."
      },
      "1.3": {
        "m": [
          1.715,
          0.223
        ],
        "c": "D daje podróbce 0,8, prawie tyle co prawdziwemu (0,9). Strata D rośnie do 1,715, a strata G spada do 0,223 — tę rundę wygrywa generator."
      },
      "2.0": {
        "m": [
          0.367,
          4.605
        ],
        "c": "D niepewny prawdziwych (0,7), ale podróbkę łapie (0,01). Strata G 4,605 — dla generatora to wciąż wyraźna porażka."
      },
      "2.1": {
        "m": [
          0.58,
          1.609
        ],
        "c": "Strata D 0,580, strata G 1,609. Obie sieci jeszcze się uczą, D ma przewagę."
      },
      "2.2": {
        "m": [
          1.05,
          0.693
        ],
        "c": "Strata D 1,050, strata G 0,693. Generator jest już blisko celu, D traci pewność."
      },
      "2.3": {
        "m": [
          1.966,
          0.223
        ],
        "c": "D daje podróbce więcej (0,8) niż prawdziwemu (0,7). Strata D 1,966 — dyskryminator jest oszukany."
      },
      "3.0": {
        "m": [
          0.703,
          4.605
        ],
        "c": "D o prawdziwych zgaduje na ślepo (0,5), ale podróbkę łapie. Strata G 4,605 — generator jeszcze nic nie umie."
      },
      "3.1": {
        "m": [
          0.916,
          1.609
        ],
        "c": "Strata D 0,916, strata G 1,609. D trafia tylko na podróbkach."
      },
      "3.2": {
        "m": [
          1.386,
          0.693
        ],
        "c": "Koniec gry: D mówi 0,5 o wszystkim. Strata D = 2 · ln 2 = 1,386, strata G = ln 2 = 0,693. Do takich liczb doszła sieć w haśle (1,386 i 0,697)."
      },
      "3.3": {
        "m": [
          2.303,
          0.223
        ],
        "c": "Podróbka dostaje 0,8, prawdziwy tylko 0,5. Strata D 2,303 — najwyższa w siatce. G na chwilę wygrywa, D musi nadrobić."
      }
    }
  },
  "czytanie": "Strata GAN nie spada do zera jak w zwykłej sieci. W haśle {{metoda-ml-gan|GAN}} strata D idzie 1,433 → 1,393 → 1,386, a strata G 0,594 → 0,688 → 0,697.<br>Obie stają przy 1,386 i 0,693 — dyskryminator zgaduje na ślepo. Generator nauczył się prostej y = 2x: nowe punkty mają y / x od 1,95 do 2,06.<br>StyleGAN oddaje obraz o kształcie (1, 3, 1024, 1024), piksele od −1 do 1. Do zapisu przelicz: <code>(obraz + 1) * 127.5</code>. {{metoda-ml-stylegan|StyleGAN}}",
  "pulapki": [
    "<b>Niska strata D to nie sukces.</b> Strata D 0,020 znaczy: dyskryminator łapie każdą podróbkę, a generator przegrywa (strata G 4,605). Dobra gra kończy się przy 1,386 i 0,693.",
    "<b>Czekanie, aż strata spadnie do zera.</b> W GAN straty stoją albo rosną, choć podróbki są coraz lepsze: strata G 0,594 → 0,697. Oceniaj wygenerowane przykłady, nie samą stratę. {{metoda-ml-gan|GAN}}",
    "<b>truncation_psi = 0.</b> Styl przyciągnięty w całości do średniej: zostaje 0% własnego stylu, więc za każdym razem ta sama „średnia twarz”. Przy 0,7 zostaje 70%. {{sp-truncation-psi|truncation_psi}}",
    "<b>Powiększenie jako dowód.</b> ESRGAN dorysowuje szczegóły, których na małym zdjęciu nie było: trawę, włosy, litery. Wygląda ostro, ale to zgadywanie, nie odczyt. {{metoda-ml-esrgan|ESRGAN}}"
  ],
  "kod": "import numpy as np\n\n# dyskryminator ocenia: prawdziwy przykład 0.9, podróbkę 0.2\nd_prawdziwy, d_falszywy = 0.9, 0.2\n# strata D: prawdziwy ma być 1, podróbka 0\nprint(\"strata D:\", round(-np.log(d_prawdziwy) - np.log(1 - d_falszywy), 3))\n# strata G: generator chce, żeby o podróbce było 1\nprint(\"strata G:\", round(-np.log(d_falszywy), 3))\n# koniec gry: dyskryminator mówi 0.5 o wszystkim\nprint(\"równowaga D:\", round(-2 * np.log(0.5), 3), \"| G:\", round(-np.log(0.5), 3))",
  "wynik": "strata D: 0.329\nstrata G: 1.609\nrównowaga D: 1.386 | G: 0.693",
  "klasy": [
    "GAN",
    "StyleGAN",
    "ESRGAN",
    "RealESRGANer"
  ],
  "sciezka": {
    "haslo": "metoda-ml-gan"
  },
  "potem": [
    "<b>Czy podróbki są różne?</b> Wygeneruj kilkadziesiąt przykładów i obejrzyj je razem. Gdy są prawie takie same, to <b>mode collapse</b> — generator rysuje w kółko jedno. {{metoda-ml-gan|GAN}}",
    "<b>Czy D nie wygrywa za łatwo?</b> Narysuj obie straty po krokach. Gdy strata D spada prawie do zera, sprawdź {{sp-lr|lr}} i {{sp-betas|betas}} obu sieci.",
    "<b>Czy wystarczy gotowy model?</b> Do twarzy jest wyuczony {{metoda-ml-stylegan|StyleGAN}}, do powiększania — {{metoda-ml-esrgan|Real-ESRGAN}}. Nauka GAN od zera trwa długo i wymaga karty graficznej.",
    "<b>Czy nie wystarczy prostsza sieć?</b> Do ściskania i odtwarzania danych wystarczy {{w:karta/autoenkoder|autoenkoder}}. Jak sieć powiększa obraz: {{metoda-ml-conv2d-transpose|Conv2DTranspose}}, {{metoda-ml-pixel-shuffle|PixelShuffle}}."
  ],
  "hasla": [
    [
      "metoda-ml-gan",
      "GAN",
      "generator i dyskryminator — dwie sieci uczą się nawzajem"
    ],
    [
      "metoda-ml-stylegan",
      "StyleGAN",
      "twarze osób, które nie istnieją; styl i truncation_psi"
    ],
    [
      "metoda-ml-esrgan",
      "ESRGAN / Real-ESRGAN",
      "powiększanie zdjęć 4 razy bez rozmycia"
    ],
    [
      "sp-truncation-psi",
      "truncation_psi",
      "różnorodność kontra typowe twarze (Słownik parametrów)"
    ],
    [
      "sp-tile",
      "tile",
      "powiększanie zdjęcia kawałkami (Słownik parametrów)"
    ]
  ],
  "porownaj": {
    "etyk": "8 · PORÓWNAJ Z (LICZBY Z HASEŁ)",
    "kol": [
      "model",
      "wejście → wyjście",
      "co dostajesz",
      "co z tego wynika"
    ],
    "wyroznij": 0,
    "wiersze": [
      [
        "GAN (przykład z hasła)",
        "8 losowych liczb → punkt (x, y)",
        "y / x od 1,95 do 2,06 (cel: 2)",
        "generator nauczył się prostej, nie widząc wzoru"
      ],
      [
        "StyleGAN",
        "512 liczb → obraz 1024 × 1024",
        "twarz osoby, która nie istnieje",
        "styl steruje każdym piętrem rysowania"
      ],
      [
        "Real-ESRGAN",
        "zdjęcie 160 × 120 → 640 × 480",
        "zdjęcie 4 razy większe i ostre",
        "szczegóły są dorysowane, nie odczytane"
      ],
      [
        "Autoenkoder",
        "wiersz → ten sam wiersz",
        "błąd odtworzenia",
        "nie tworzy nowych przykładów — szuka nietypowych"
      ]
    ],
    "linki": "{{w:karta/autoenkoder|karta: Autoenkoder}} {{w:karta/cnn|karta: Sieć konwolucyjna}} {{metoda-ml-gan|Leksykon: GAN}} {{metoda-ml-nn-bceloss|nn.BCELoss}} {{metoda-ml-conv2d-transpose|Conv2DTranspose}} {{pojecie-transfer-stylu|transfer stylu}}"
  },
  "warsztat": false
},
{
  "id": "wektory-slow",
  "nazwa": "Wektory słów (Word2Vec, FastText, GloVe)",
  "rodzaj": "słowo → wektor liczb",
  "gotowa": true,
  "haslo": "metoda-ml-word2vec",
  "znaczki": [
    "Word2Vec · FastText · GloVe (gensim)",
    "teksty"
  ],
  "lead": "Każde słowo dostaje listę liczb — swój „adres” na mapie znaczeń. Słowa, które stoją w podobnych miejscach zdań, lądują blisko siebie.",
  "doCzego": "Zamienia <b>słowa na liczby</b> tak, że podobne słowa mają podobne liczby. Pozwala szukać podobnych słów, liczyć analogie i dać sieci lepszy start niż same numery słów. {{pojecie-embedding|embedding}} {{pojecie-hipoteza-dystrybucyjna|poznasz słowo po sąsiadach}}",
  "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><line x1=\"16\" y1=\"128\" x2=\"200\" y2=\"128\" stroke=\"#c9b88a\"/><line x1=\"16\" y1=\"128\" x2=\"16\" y2=\"8\" stroke=\"#c9b88a\"/><line x1=\"55\" y1=\"46\" x2=\"55\" y2=\"94\" stroke=\"#8a6d2f\" stroke-dasharray=\"3 3\"/><line x1=\"155\" y1=\"46\" x2=\"155\" y2=\"94\" stroke=\"#8a6d2f\" stroke-dasharray=\"3 3\"/><line x1=\"61\" y1=\"40\" x2=\"141\" y2=\"40\" stroke=\"#3f7a52\" stroke-width=\"2\"/><polygon points=\"141,36 148,40 141,44\" fill=\"#3f7a52\"/><line x1=\"61\" y1=\"100\" x2=\"141\" y2=\"100\" stroke=\"#3f7a52\" stroke-width=\"2\"/><polygon points=\"141,96 148,100 141,104\" fill=\"#3f7a52\"/><circle cx=\"55\" cy=\"40\" r=\"5\" fill=\"#3d6a8a\"/><circle cx=\"155\" cy=\"40\" r=\"5\" fill=\"#c62f22\"/><circle cx=\"55\" cy=\"100\" r=\"5\" fill=\"#3d6a8a\"/><circle cx=\"155\" cy=\"100\" r=\"5\" fill=\"#c62f22\"/><text x=\"55\" y=\"28\" font-size=\"10.5\" fill=\"#2e2f37\" text-anchor=\"middle\">król</text><text x=\"155\" y=\"28\" font-size=\"10.5\" fill=\"#2e2f37\" text-anchor=\"middle\">królowa</text><text x=\"55\" y=\"118\" font-size=\"10.5\" fill=\"#2e2f37\" text-anchor=\"middle\">mężczyzna</text><text x=\"155\" y=\"118\" font-size=\"10.5\" fill=\"#2e2f37\" text-anchor=\"middle\">kobieta</text><text x=\"262\" y=\"30\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">ta sama strzałka</text><text x=\"262\" y=\"44\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">= ta sama zmiana znaczenia</text><text x=\"262\" y=\"80\" font-size=\"10\" fill=\"#3f7a52\" text-anchor=\"middle\" font-family=\"monospace\">król − mężczyzna</text><text x=\"262\" y=\"94\" font-size=\"10\" fill=\"#3f7a52\" text-anchor=\"middle\" font-family=\"monospace\">+ kobieta</text><text x=\"262\" y=\"108\" font-size=\"10\" fill=\"#3f7a52\" text-anchor=\"middle\" font-family=\"monospace\">≈ królowa</text></svg>",
    "leg": "Każde słowo to punkt (naprawdę ma 50–300 liczb, tu 2). Strzałka mężczyzna → kobieta ma ten sam kierunek co król → królowa. Stąd król − mężczyzna + kobieta ≈ królowa. Podobieństwo to cosinus kąta: 1 = ten sam kierunek. {{metoda-ml-cosine-similarity|cosine_similarity}}"
  },
  "kiedy": {
    "tak": "chcesz wiedzieć, które słowa są podobne; masz dużo zdań ze swojej dziedziny albo gotowe wektory dla swojego języka; potrzebujesz prostych cech z tekstu dla modelu.",
    "nie": "słowo ma kilka znaczeń, a liczy się zdanie — jeden wektor miesza znaczenia, lepszy BERT; masz tylko kilkaset zdań — wektory wyjdą przypadkowe; wystarczy liczyć słowa — wtedy TF-IDF."
  },
  "pokretla": {
    "intro": "",
    "tytul": "4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)",
    "lista": [
      "{{sp-vector-size|vector_size}} — ile liczb ma wektor słowa (domyślnie 100). Na małych zbiorach 10–50; gotowe wektory GloVe mają od 50 do 300.",
      "{{sp-sg|sg}} — sposób nauki: CBOW (0) zgaduje słowo z sąsiadów, Skip-gram (1) — sąsiadów ze słowa. {{sp-window|window}} — ile słów z każdej strony to sąsiedzi. {{pojecie-cbow-skip-gram|CBOW i Skip-gram}}",
      "{{sp-epochs|epochs}} i {{sp-min-count|min_count}} — ile przejść przez zdania i jak rzadkie słowa pominąć. Na małym zbiorze 5 epok to za mało (suwak niżej)."
    ]
  },
  "suwak": {
    "typ": "siatka",
    "etyk": "POKRĘĆ: epochs × sg → CZY WEKTORY ODRÓŻNIAJĄ SŁOWA (PRAWDZIWE WYNIKI, 2000 ZDAŃ)",
    "leg": "Te same zdania i ten sam model co w haśle {{metoda-ml-word2vec|Word2Vec}}: 2000 zdań typu „król on dorosły zamek”, vector_size=50, window=3, seed=42, workers=1. Każdą kratkę policzył gensim 4.4.0. „królowa” różni się od „król” jedną cechą, „dziewczynka” — wszystkimi trzema. Słupki od −0,2 do 1.",
    "par": [
      {
        "n": "epochs",
        "w": [
          "1",
          "5",
          "20",
          "100"
        ],
        "start": 3,
        "pod": "(ile przejść przez zdania)"
      },
      {
        "n": "sg",
        "w": [
          "Skip-gram (1)",
          "CBOW (0)"
        ],
        "start": 0,
        "przyciski": true
      }
    ],
    "miary": [
      {
        "n": "król ~ królowa",
        "kolor": "#3f7a52",
        "skala": [
          -0.2,
          1.0
        ],
        "d": 2
      },
      {
        "n": "król ~ dziewczynka",
        "kolor": "#c62f22",
        "skala": [
          -0.2,
          1.0
        ],
        "d": 2
      }
    ],
    "info": [
      "król − mężczyzna + kobieta",
      "najbliższe słowo do „król”"
    ],
    "wektor": {
      "n": "PODOBIEŃSTWO „KRÓL” DO KAŻDEJ OSOBY (COSINUS)",
      "et": [
        "królowa",
        "książę",
        "księżniczka",
        "mężczyzna",
        "kobieta",
        "chłopiec",
        "dziewczynka"
      ],
      "max": 1,
      "d": 2
    },
    "w": {
      "0.0": {
        "m": [
          0.23,
          0.0
        ],
        "i": [
          "dziewczynka",
          "mężczyzna (0,36)"
        ],
        "v": [
          0.23,
          0.1,
          0.16,
          0.36,
          -0.08,
          -0.15,
          0.0
        ],
        "c": "Po 1 przejściu wektory są prawie losowe: król ~ królowa 0,23, król ~ dziewczynka 0,00. Analogia daje „dziewczynka” — bez sensu."
      },
      "0.1": {
        "m": [
          0.23,
          -0.01
        ],
        "i": [
          "dziewczynka",
          "mężczyzna (0,34)"
        ],
        "v": [
          0.23,
          0.1,
          0.16,
          0.34,
          -0.07,
          -0.17,
          -0.01
        ],
        "c": "CBOW po 1 przejściu: to samo, 0,23 i −0,01. Najbliżej króla jest „mężczyzna”, ale tylko 0,34."
      },
      "1.0": {
        "m": [
          0.91,
          0.9
        ],
        "i": [
          "dom",
          "zamek (0,95)"
        ],
        "v": [
          0.91,
          0.93,
          0.9,
          0.95,
          0.9,
          0.85,
          0.9
        ],
        "c": "5 przejść: wszystkie osoby mają z królem od 0,85 do 0,95. Wektory zbiły się w jedną kupkę. Analogia daje „dom”, a najbliżej króla jest „zamek”."
      },
      "1.1": {
        "m": [
          0.89,
          0.86
        ],
        "i": [
          "dom",
          "dorosły (0,94)"
        ],
        "v": [
          0.89,
          0.91,
          0.87,
          0.93,
          0.86,
          0.79,
          0.86
        ],
        "c": "CBOW, 5 przejść: też jedna kupka (od 0,79 do 0,93). Analogia daje „dom” — model jeszcze niczego nie rozróżnia."
      },
      "2.0": {
        "m": [
          0.97,
          0.91
        ],
        "i": [
          "królowa",
          "królowa (0,97)"
        ],
        "v": [
          0.97,
          0.95,
          0.93,
          0.96,
          0.93,
          0.91,
          0.91
        ],
        "c": "20 przejść: analogia już działa (królowa), ale „dziewczynka” ma z królem aż 0,91. Kierunki są dobre, odległości jeszcze nie."
      },
      "2.1": {
        "m": [
          0.97,
          0.9
        ],
        "i": [
          "królowa",
          "królowa (0,97)"
        ],
        "v": [
          0.97,
          0.96,
          0.93,
          0.96,
          0.93,
          0.92,
          0.9
        ],
        "c": "CBOW, 20 przejść: królowa 0,97, dziewczynka 0,90. Analogia trafia, ale słowa wciąż są ściśnięte w jednym miejscu."
      },
      "3.0": {
        "m": [
          0.72,
          0.07
        ],
        "i": [
          "królowa",
          "królowa (0,72)"
        ],
        "v": [
          0.72,
          0.7,
          0.43,
          0.67,
          0.38,
          0.37,
          0.07
        ],
        "c": "Ustawienie z hasła: królowa 0,72, dziewczynka 0,07. Im mniej wspólnych cech, tym mniejsze podobieństwo: książę 0,70, kobieta 0,38. Analogia: królowa."
      },
      "3.1": {
        "m": [
          0.65,
          -0.13
        ],
        "i": [
          "królowa",
          "królowa (0,65)"
        ],
        "v": [
          0.65,
          0.65,
          0.27,
          0.62,
          0.23,
          0.24,
          -0.13
        ],
        "c": "CBOW, 100 przejść: królowa 0,65, dziewczynka −0,13. Też dobrze rozdziela słowa i trafia analogię."
      }
    }
  },
  "czytanie": "<code>model.wv[\"król\"]</code> to wektor 50 liczb; pierwsze trzy to 0,61 0,49 0,34. Same liczby nic nie mówią — ważne są odległości.<br><code>most_similar(\"król\", topn=3)</code> daje: królowa 0,72, książę 0,70, mężczyzna 0,67. To cosinus: 1 = ten sam kierunek, 0 = bez związku. {{sp-topn|topn}}<br>Analogia <code>most_similar(positive=[\"król\", \"kobieta\"], negative=[\"mężczyzna\"])</code> daje „królowa”. GloVe z Wikipedii: king − man + woman = queen. {{sp-negative|negative}} {{metoda-ml-glove|GloVe}}",
  "pulapki": [
    "<b>Za mało epok na małym zbiorze.</b> Przy epochs=5 wszystkie osoby mają z królem ok. 0,9, a analogia daje „dom”. Mały zbiór = więcej epok; na milionach zdań wystarcza domyślne 5. {{sp-epochs|epochs}}",
    "<b>Słowo spoza słownika.</b> Word2Vec na słowo „cesarz” daje KeyError — zna tylko słowa ze swoich zdań. FastText składa wektor z kawałków: „królewna” → król 0,97. {{metoda-ml-fasttext|FastText}} {{sp-min-n|min_n}}",
    "<b>FastText nie zgłasza błędu.</b> „cesarz” nie ma wspólnych kawałków z innymi słowami, więc jego wektor nic nie znaczy: dziecko 0,06, dom 0,05. Sprawdzaj <code>key_to_index</code>. {{sp-max-n|max_n}}",
    "<b>Wielka litera i wiele znaczeń.</b> GloVe zna tylko małe litery: „Paris” daje KeyError. „python” ma jeden wektor na węża, komedię i język: sąsiedzi to reticulated, spamalot, php. {{pojecie-embeddingi-kontekstowe|embeddingi kontekstowe}}"
  ],
  "kod": "import random\nfrom gensim.models import Word2Vec\n\n# 2000 krótkich zdań: osoba + płeć + wiek + gdzie mieszka\nrandom.seed(0)\nosoby = {\n    \"król\": \"on dorosły zamek\",\n    \"królowa\": \"ona dorosły zamek\",\n    \"książę\": \"on dziecko zamek\",\n    \"księżniczka\": \"ona dziecko zamek\",\n    \"mężczyzna\": \"on dorosły dom\",\n    \"kobieta\": \"ona dorosły dom\",\n    \"chłopiec\": \"on dziecko dom\",\n    \"dziewczynka\": \"ona dziecko dom\",\n}\nzdania = []\nfor _ in range(2000):\n    kto = random.choice(list(osoby))\n    cechy = osoby[kto].split()\n    random.shuffle(cechy)\n    zdania.append([kto, *cechy])\nprint(zdania[0])\n\nmodel = Word2Vec(\n    zdania,\n    vector_size=50,\n    window=3,\n    min_count=1,\n    sg=1,\n    epochs=100,\n    seed=42,\n    workers=1,\n)\nprint(\"słów:\", len(model.wv), \"| wektor król:\", model.wv[\"król\"][:3].round(2))\n\n# najbliższe słowa (podobieństwo cosinusowe: 1 = ten sam kierunek)\nfor s, p in model.wv.most_similar(\"król\", topn=3):\n    print(f\"{s}: {p:.2f}\")\n\n# analogia: król - mężczyzna + kobieta = ?\nwynik = model.wv.most_similar(\n    positive=[\"król\", \"kobieta\"], negative=[\"mężczyzna\"], topn=1\n)\nprint(\"król - mężczyzna + kobieta =\", wynik[0][0])",
  "wynik": "['chłopiec', 'dom', 'on', 'dziecko']\nsłów: 14 | wektor król: [0.61 0.49 0.34]\nkrólowa: 0.72\nksiążę: 0.70\nmężczyzna: 0.67\nkról - mężczyzna + kobieta = królowa",
  "klasy": [
    "Word2Vec",
    "FastText",
    "GloVe"
  ],
  "sciezka": {
    "pojecie": "pojecie-hipoteza-dystrybucyjna",
    "haslo": "metoda-ml-word2vec"
  },
  "potem": [
    "<b>Czy sąsiedzi mają sens?</b> Wypisz <code>most_similar</code> dla kilku słów, które dobrze znasz. Gdy najbliżej są przypadkowe słowa, zwiększ {{sp-epochs|epochs}} albo dodaj zdań.",
    "<b>Jak wygląda mapa słów?</b> Spłaszcz wektory do 2 liczb i narysuj je: {{metoda-ml-kmeans-klaster-nie-jest-klasa-api-2|PCA}} albo {{w:karta/tsne-umap|t-SNE i UMAP}}.",
    "<b>Czy wektory pomagają modelowi?</b> Porównaj z prostym {{metoda-ml-tfidf-vectorizer|TF-IDF}} na tych samych tekstach. Wektory możesz też dać sieci jako start warstwy {{metoda-ml-embedding|Embedding}}.",
    "<b>Słowo ma kilka znaczeń?</b> Jeden wektor je miesza. Sprawdź wektory zależne od zdania: {{w:karta/transformer|karta: Transformer}}, {{pojecie-embeddingi-kontekstowe|embeddingi kontekstowe}}."
  ],
  "hasla": [
    [
      "metoda-ml-word2vec",
      "Word2Vec",
      "wektory słów z sąsiedztwa — pokrętła sg, vector_size, epochs"
    ],
    [
      "metoda-ml-fasttext",
      "FastText",
      "wektory z kawałków słów — także dla nowych słów"
    ],
    [
      "metoda-ml-glove",
      "GloVe",
      "gotowe wektory 400 000 angielskich słów"
    ],
    [
      "sp-vector-size",
      "vector_size",
      "ile liczb ma wektor słowa (Słownik parametrów)"
    ],
    [
      "sp-sg",
      "sg",
      "CBOW czy Skip-gram (Słownik parametrów)"
    ],
    [
      "sp-min-n",
      "min_n",
      "najkrótszy kawałek słowa w FastText (Słownik parametrów)"
    ],
    [
      "sp-max-n",
      "max_n",
      "najdłuższy kawałek słowa w FastText (Słownik parametrów)"
    ],
    [
      "sp-topn",
      "topn",
      "ile podobnych słów oddać (Słownik parametrów)"
    ],
    [
      "sp-negative",
      "negative",
      "słowa odejmowane w analogii (Słownik parametrów)"
    ],
    [
      "sp-workers",
      "workers",
      "ile wątków liczy; 1 = te same wyniki (Słownik parametrów)"
    ]
  ],
  "porownaj": {
    "etyk": "8 · PORÓWNAJ Z (TE SAME 2000 ZDAŃ; GLOVE — WIKIPEDIA)",
    "kol": [
      "model",
      "„król” ~ „królowa”",
      "nowe słowo „królewna”",
      "co z tego wynika"
    ],
    "wyroznij": 1,
    "wiersze": [
      [
        "Każde słowo osobną kolumną (one-hot)",
        "0,00",
        "brak kolumny",
        "różne słowa nigdy nie są podobne"
      ],
      [
        "Word2Vec, Skip-gram, 100 epok",
        "0,72",
        "KeyError",
        "podobne słowa blisko, ale tylko znane słowa"
      ],
      [
        "Word2Vec, CBOW, 100 epok",
        "0,65",
        "KeyError",
        "tu trochę słabiej rozdziela słowa"
      ],
      [
        "FastText (CBOW, kawałki 3–6 znaków)",
        "0,83",
        "król 0,97",
        "nowe słowo dostaje wektor z kawałków"
      ],
      [
        "FastText bez kawałków (min_n = max_n = 0)",
        "0,65",
        "same zera",
        "jak Word2Vec, ale bez błędu — po cichu"
      ],
      [
        "GloVe 50, gotowe (king ~ queen)",
        "0,78",
        "—",
        "400 000 angielskich słów bez uczenia"
      ]
    ],
    "linki": "{{w:karta/transformer|karta: Transformer}} {{w:karta/rnn|karta: Sieć rekurencyjna}} {{metoda-ml-word2vec|Leksykon: Word2Vec}} {{metoda-ml-count-vectorizer|CountVectorizer}} {{metoda-ml-tfidf-vectorizer|TF-IDF}} {{metoda-ml-embedding|Embedding}} {{pojecie-subword|subword}}"
  },
  "warsztat": false
},
    // 18.12 dział RL — karta rodziny (_dev/narzedzia/testy/rl/a3/wstaw_karte.py)
{
  "id": "rl",
  "nazwa": "Uczenie przez wzmocnienie (RL)",
  "rodzaj": "ruchy → nagroda",
  "gotowa": true,
  "haslo": "metoda-ml-rl-q-learning",
  "znaczki": [
    "bandyta · Q-learning · SARSA · DQN · PPO",
    "agent i nagrody"
  ],
  "lead": "Nikt nie podaje poprawnych odpowiedzi. Agent sam próbuje ruchów, dostaje nagrody albo kary i z czasem wybiera to, co daje najwięcej nagród w całej grze.",
  "doCzego": "<b>Uczy decyzji krok po kroku</b>, gdy każdy ruch zmienia następną sytuację: gra, robot, ustalanie ceny, kolejność rekomendacji. Wynikiem nie jest jedna odpowiedź, tylko <b>polityka</b> — reguła „w tej sytuacji zrób to”. {{pojecie-polityka|polityka}} {{slownik-konwencje-rl|agent, stan, akcja, nagroda}}",
  "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><rect x=\"8\" y=\"8\" width=\"92\" height=\"40\" rx=\"6\" fill=\"#f6efdc\" stroke=\"#c9a15a\"/><text x=\"54\" y=\"33\" text-anchor=\"middle\" font-size=\"13\" fill=\"#23262f\">agent</text><rect x=\"214\" y=\"8\" width=\"108\" height=\"40\" rx=\"6\" fill=\"#f6efdc\" stroke=\"#3d6a8a\"/><text x=\"268\" y=\"33\" text-anchor=\"middle\" font-size=\"13\" fill=\"#23262f\">środowisko</text><line x1=\"100\" y1=\"19\" x2=\"206\" y2=\"19\" stroke=\"#3d6a8a\" stroke-width=\"2\"/><polygon points=\"214,19 205,14 205,24\" fill=\"#3d6a8a\"/><text x=\"157\" y=\"14\" text-anchor=\"middle\" font-size=\"10\" fill=\"#3d6a8a\">akcja a</text><line x1=\"214\" y1=\"38\" x2=\"108\" y2=\"38\" stroke=\"#3f7a52\" stroke-width=\"2\"/><polygon points=\"100,38 109,33 109,43\" fill=\"#3f7a52\"/><text x=\"157\" y=\"55\" text-anchor=\"middle\" font-size=\"10\" fill=\"#3f7a52\">stan s′, nagroda r</text><rect x=\"14\" y=\"84\" width=\"40\" height=\"30\" fill=\"rgba(63,122,82,0.47)\" stroke=\"#d9cfbb\"/><text x=\"34\" y=\"104\" text-anchor=\"middle\" font-size=\"11\" fill=\"#23262f\">0,59</text><rect x=\"58\" y=\"84\" width=\"40\" height=\"30\" fill=\"rgba(63,122,82,0.52)\" stroke=\"#d9cfbb\"/><text x=\"78\" y=\"104\" text-anchor=\"middle\" font-size=\"11\" fill=\"#23262f\">0,66</text><rect x=\"102\" y=\"84\" width=\"40\" height=\"30\" fill=\"rgba(63,122,82,0.56)\" stroke=\"#d9cfbb\"/><text x=\"122\" y=\"104\" text-anchor=\"middle\" font-size=\"11\" fill=\"#23262f\">0,73</text><rect x=\"146\" y=\"84\" width=\"40\" height=\"30\" fill=\"rgba(63,122,82,0.61)\" stroke=\"#d9cfbb\"/><text x=\"166\" y=\"104\" text-anchor=\"middle\" font-size=\"11\" fill=\"#23262f\">0,81</text><rect x=\"190\" y=\"84\" width=\"40\" height=\"30\" fill=\"rgba(63,122,82,0.66)\" stroke=\"#d9cfbb\"/><text x=\"210\" y=\"104\" text-anchor=\"middle\" font-size=\"11\" fill=\"#23262f\">0,90</text><rect x=\"234\" y=\"84\" width=\"40\" height=\"30\" fill=\"rgba(63,122,82,0.72)\" stroke=\"#d9cfbb\"/><text x=\"254\" y=\"104\" text-anchor=\"middle\" font-size=\"11\" fill=\"#23262f\">1,00</text><rect x=\"278\" y=\"84\" width=\"40\" height=\"30\" fill=\"#f2e3b8\" stroke=\"#c9a15a\"/><text x=\"298\" y=\"105\" text-anchor=\"middle\" font-size=\"16\" fill=\"#8a6d2f\">★</text><text x=\"14\" y=\"128\" font-size=\"10\" fill=\"#6b6558\">start</text><text x=\"322\" y=\"128\" text-anchor=\"end\" font-size=\"10\" fill=\"#6b6558\">wartość pól na drodze (γ = 0,9)</text></svg>",
    "leg": "Pętla: agent patrzy na stan, wybiera akcję, a środowisko oddaje nowy stan i nagrodę. Niżej wartości pól z hasła Q-learning: skarb (+1) cofa się pole po polu, mnożony przez γ = 0,9. Start ma 0,59 = 0,9⁵. {{pojecie-funkcja-wartosci|funkcja wartości}} {{pojecie-rownanie-bellmana|równanie Bellmana}}"
  },
  "kiedy": {
    "tak": "decyzje idą po kolei i każda zmienia następną sytuację; nagrodę da się policzyć, ale poprawnej odpowiedzi nie znasz; możesz tanio próbować — w symulatorze albo w grze.",
    "nie": "masz dane z gotową odpowiedzią (y) — uczenie nadzorowane jest prostsze i pewniejsze; próby są drogie albo niebezpieczne (prawdziwe pieniądze, ludzie); nie umiesz zapisać celu jako nagrody — agent nauczy się czegoś innego."
  },
  "pokretla": {
    "intro": "",
    "tytul": "4 · POKRĘTŁA (2–3 NAJWAŻNIEJSZE)",
    "lista": [
      "{{sp-gamma|gamma}} (γ, dyskonto) — ile znaczy nagroda, która przyjdzie później. Zwykle 0,9–0,99; przy γ = 0 agent widzi tylko jeden ruch naprzód (suwak niżej). {{pojecie-dyskonto|dyskonto}}",
      "{{sp-epsilon|epsilon}} (ε) — jak często agent rusza losowo, zamiast iść najlepszą znaną drogą. Zwykle 0,1, często maleje z czasem. {{pojecie-eksploracja-eksploatacja|eksploracja i eksploatacja}}",
      "alfa (tempo uczenia) i liczba epizodów — jak mocno jedna próba zmienia tabelę i ile gier agent rozegra. Za mało epizodów = tabela zer. {{sp-learning-rate|learning_rate}}"
    ]
  },
  "suwak": {
    "typ": "siatka",
    "etyk": "POKRĘĆ: gamma × epizody → CZY ROBOT ZNA DROGĘ DO SKARBU (PRAWDZIWE WYNIKI, Q-LEARNING)",
    "leg": "Ten sam kod co w haśle {{metoda-ml-rl-q-learning|Q-learning}}: jezioro 4 × 4 (FrozenLake bez poślizgu), α = 0,1, ε = 0,1, remisy losowane, ziarno 0. Każdą kratkę policzył NumPy — w przeglądarce (Pyodide 0.26.4) wychodzą te same liczby.",
    "par": [
      {
        "n": "gamma",
        "w": [
          "0",
          "0,5",
          "0,9",
          "0,99"
        ],
        "start": 2,
        "pod": "(dyskonto)"
      },
      {
        "n": "epizody",
        "w": [
          "20",
          "100",
          "300",
          "1000"
        ],
        "start": 2
      }
    ],
    "miary": [
      {
        "n": "wartość startu",
        "kolor": "#3f7a52",
        "skala": [
          0,
          1
        ],
        "d": 2
      },
      {
        "n": "udane epizody (%)",
        "kolor": "#3d6a8a",
        "skala": [
          0,
          100
        ],
        "d": 0
      }
    ],
    "mapa": 0,
    "info": [
      "robot bez losowania",
      "pierwszy skarb"
    ],
    "wektor": {
      "n": "WARTOŚĆ PÓL NA DRODZE DO SKARBU (NAJLEPSZE Q)",
      "et": [
        "start",
        "4",
        "8",
        "9",
        "10",
        "14"
      ],
      "max": 1,
      "d": 2
    },
    "w": {
      "0.0": {
        "m": [
          0.0,
          0
        ],
        "i": [
          "stoi przy ścianie",
          "jeszcze nie"
        ],
        "v": [
          0.0,
          0.0,
          0.0,
          0.0,
          0.0,
          0.0
        ],
        "c": "20 epizodów: robot ani razu nie trafił na skarb (pierwszy dopiero w epizodzie 38). Cała tabela Q to zera — Q-learning rusza po pierwszej nagrodzie."
      },
      "0.1": {
        "m": [
          0.0,
          4
        ],
        "i": [
          "stoi przy ścianie",
          "w epizodzie 38"
        ],
        "v": [
          0.0,
          0.0,
          0.0,
          0.0,
          0.0,
          0.34
        ],
        "c": "γ = 0: wartość ma tylko pole obok skarbu (0,34), start 0. Robot bez losowania stoi przy ścianie. Udane epizody: 4%."
      },
      "0.2": {
        "m": [
          0.0,
          3
        ],
        "i": [
          "stoi przy ścianie",
          "w epizodzie 38"
        ],
        "v": [
          0.0,
          0.0,
          0.0,
          0.0,
          0.0,
          0.65
        ],
        "c": "γ = 0: wartość ma tylko pole obok skarbu (0,65), start 0. Robot bez losowania stoi przy ścianie. Udane epizody: 3%."
      },
      "0.3": {
        "m": [
          0.0,
          2
        ],
        "i": [
          "stoi przy ścianie",
          "w epizodzie 38"
        ],
        "v": [
          0.0,
          0.0,
          0.0,
          0.0,
          0.0,
          0.98
        ],
        "c": "γ = 0: wartość ma tylko pole obok skarbu (0,98), start 0. Robot bez losowania stoi przy ścianie. Udane epizody: 2%."
      },
      "1.0": {
        "m": [
          0.0,
          0
        ],
        "i": [
          "stoi przy ścianie",
          "jeszcze nie"
        ],
        "v": [
          0.0,
          0.0,
          0.0,
          0.0,
          0.0,
          0.0
        ],
        "c": "20 epizodów: robot ani razu nie trafił na skarb (pierwszy dopiero w epizodzie 38). Cała tabela Q to zera — Q-learning rusza po pierwszej nagrodzie."
      },
      "1.1": {
        "m": [
          0.008,
          41
        ],
        "i": [
          "do skarbu w 6 ruchach",
          "w epizodzie 38"
        ],
        "v": [
          0.01,
          0.03,
          0.08,
          0.2,
          0.46,
          0.99
        ],
        "c": "100 epizodów: droga już jest (6 ruchów), ale wartość startu to dopiero 0,01 zamiast 0,03. Udane epizody: 41%."
      },
      "1.2": {
        "m": [
          0.031,
          90
        ],
        "i": [
          "do skarbu w 6 ruchach",
          "w epizodzie 38"
        ],
        "v": [
          0.03,
          0.06,
          0.12,
          0.25,
          0.5,
          1.0
        ],
        "c": "Wartość startu 0,03 = 0,5⁵: wartość skarbu doszła do startu. Udane epizody: 90%. Skarb 6 ruchów dalej jest wart mało, ale droga jest ta sama."
      },
      "1.3": {
        "m": [
          0.031,
          93
        ],
        "i": [
          "do skarbu w 6 ruchach",
          "w epizodzie 38"
        ],
        "v": [
          0.03,
          0.06,
          0.12,
          0.25,
          0.5,
          1.0
        ],
        "c": "1000 epizodów: tabela już się nie zmienia (start 0,03). Udane epizody: 93% — ε = 0,1 i tak czasem wrzuca robota do przerębla."
      },
      "2.0": {
        "m": [
          0.0,
          0
        ],
        "i": [
          "stoi przy ścianie",
          "jeszcze nie"
        ],
        "v": [
          0.0,
          0.0,
          0.0,
          0.0,
          0.0,
          0.0
        ],
        "c": "20 epizodów: robot ani razu nie trafił na skarb (pierwszy dopiero w epizodzie 38). Cała tabela Q to zera — Q-learning rusza po pierwszej nagrodzie."
      },
      "2.1": {
        "m": [
          0.16,
          41
        ],
        "i": [
          "do skarbu w 6 ruchach",
          "w epizodzie 38"
        ],
        "v": [
          0.16,
          0.3,
          0.48,
          0.65,
          0.84,
          0.99
        ],
        "c": "100 epizodów: droga już jest (6 ruchów), ale wartość startu to dopiero 0,16 zamiast 0,59. Udane epizody: 41%."
      },
      "2.2": {
        "m": [
          0.59,
          90
        ],
        "i": [
          "do skarbu w 6 ruchach",
          "w epizodzie 38"
        ],
        "v": [
          0.59,
          0.66,
          0.73,
          0.81,
          0.9,
          1.0
        ],
        "c": "Wartość startu 0,59 = 0,9⁵: wartość skarbu doszła do startu. Udane epizody: 90%."
      },
      "2.3": {
        "m": [
          0.59,
          95
        ],
        "i": [
          "do skarbu w 6 ruchach",
          "w epizodzie 38"
        ],
        "v": [
          0.59,
          0.66,
          0.73,
          0.81,
          0.9,
          1.0
        ],
        "c": "1000 epizodów: tabela już się nie zmienia (start 0,59). Udane epizody: 95% — ε = 0,1 i tak czasem wrzuca robota do przerębla."
      },
      "3.0": {
        "m": [
          0.0,
          0
        ],
        "i": [
          "stoi przy ścianie",
          "jeszcze nie"
        ],
        "v": [
          0.0,
          0.0,
          0.0,
          0.0,
          0.0,
          0.0
        ],
        "c": "20 epizodów: robot ani razu nie trafił na skarb (pierwszy dopiero w epizodzie 38). Cała tabela Q to zera — Q-learning rusza po pierwszej nagrodzie."
      },
      "3.1": {
        "m": [
          0.257,
          41
        ],
        "i": [
          "do skarbu w 6 ruchach",
          "w epizodzie 38"
        ],
        "v": [
          0.26,
          0.44,
          0.64,
          0.79,
          0.92,
          0.99
        ],
        "c": "100 epizodów: droga już jest (6 ruchów), ale wartość startu to dopiero 0,26 zamiast 0,95. Udane epizody: 41%."
      },
      "3.2": {
        "m": [
          0.951,
          90
        ],
        "i": [
          "do skarbu w 6 ruchach",
          "w epizodzie 38"
        ],
        "v": [
          0.95,
          0.96,
          0.97,
          0.98,
          0.99,
          1.0
        ],
        "c": "Wartość startu 0,95 = 0,99⁵: wartość skarbu doszła do startu. Udane epizody: 90%."
      },
      "3.3": {
        "m": [
          0.951,
          95
        ],
        "i": [
          "do skarbu w 6 ruchach",
          "w epizodzie 38"
        ],
        "v": [
          0.95,
          0.96,
          0.97,
          0.98,
          0.99,
          1.0
        ],
        "c": "1000 epizodów: tabela już się nie zmienia (start 0,95). Udane epizody: 95% — ε = 0,1 i tak czasem wrzuca robota do przerębla."
      }
    }
  },
  "czytanie": "<code>Q.max(axis=1)</code> to wartość pól: ile nagrody czeka, jeśli stąd zagrasz najlepiej. Start 0,59 przy γ = 0,9 to 0,9⁵ — skarb jest 6 ruchów dalej.<br><code>np.argmax(Q[pole])</code> to najlepszy ruch, czyli polityka. „Udane epizody” to gry zakończone skarbem — przy ε = 0,1 robot czasem i tak wpada do przerębla (90%).<br>Wartość startu to nie procent wygranych: przy ε = 1 tabela zna drogę, choć robot wygrywa 0%. {{pojecie-funkcja-wartosci|funkcja wartości}}",
  "pulapki": [
    "<b>γ = 0 — robot widzi tylko jeden ruch naprzód.</b> Wartość ma tylko pole obok skarbu (0,65), start ma 0. Udane epizody z ostatnich 100: 3% zamiast 90%. {{sp-gamma|gamma}}",
    "<b>Za mało epizodów.</b> Przez 20 epizodów robot ani razu nie trafił na skarb (pierwszy raz w epizodzie 38). Cała tabela to zera: bez nagrody nie ma się czego uczyć. {{pojecie-nagroda-rzadka|nagroda rzadka}}",
    "<b>Remisy i <code>np.argmax</code>.</b> Na starcie tabela to same zera, a <code>np.argmax</code> zawsze wybiera ruch 0 (w lewo, w ścianę). Przy ε = 0,1 przez 300 epizodów robot nie znajduje skarbu ani razu — remisy trzeba losować.",
    "<b>Wygrane to nie to samo co dobra tabela.</b> Przy ε = 1 robot chodzi losowo i wygrywa 0%, a strzałki tabeli i tak prowadzą do skarbu w 6 ruchach (start 0,004). {{pojecie-on-off-policy|off-policy}}",
    "<b>Za duża kara za krok.</b> W iteracji wartości przy γ = 0,9 kara −0,3 za każdy ruch sprawia, że robot woli wskoczyć do przerębla, niż iść 6 ruchów do skarbu. {{lab:zywe/pojecie-rownanie-bellmana|policz sam}}"
  ],
  "kod": "import numpy as np\n\n# jezioro 4×4 jak FrozenLake: S start, F lód, H przerębel, G skarb\njezioro = [\"SFFF\", \"FHFH\", \"FFFH\", \"HFFG\"]\nruchy = [(0, -1), (1, 0), (0, 1), (-1, 0)]   # lewo, dół, prawo, góra\n\n\ndef krok(pole, ruch):\n    wiersz, kolumna = divmod(pole, 4)\n    wiersz = min(max(wiersz + ruchy[ruch][0], 0), 3)\n    kolumna = min(max(kolumna + ruchy[ruch][1], 0), 3)\n    litera = jezioro[wiersz][kolumna]\n    nagroda = 1.0 if litera == \"G\" else 0.0\n    return wiersz * 4 + kolumna, nagroda, litera in \"HG\"\n\n\nalfa, gamma, epsilon = 0.1, 0.9, 0.1   # tempo uczenia, dyskonto, ciekawość\nlos = np.random.default_rng(0)\nQ = np.zeros((16, 4))   # wiersz = pole, kolumna = ruch\nwygrane = []\nfor epizod in range(300):\n    pole = 0\n    for _ in range(50):   # limit ruchów na epizod\n        if los.random() < epsilon:\n            ruch = int(los.integers(4))   # losowy ruch: zwiedzanie\n        else:\n            najlepsze = np.flatnonzero(Q[pole] == Q[pole].max())\n            ruch = int(los.choice(najlepsze))   # najlepszy znany ruch\n        nowe, nagroda, koniec = krok(pole, ruch)\n        cel = nagroda + gamma * Q[nowe].max() * (not koniec)\n        Q[pole, ruch] += alfa * (cel - Q[pole, ruch])\n        pole = nowe\n        if koniec:\n            break\n    wygrane.append(nagroda)\n\nprint(np.round(Q.max(axis=1).reshape(4, 4), 2))   # wartość pól\nprint(f\"udane epizody (ostatnie 100): {np.mean(wygrane[-100:]):.0%}\")",
  "wynik": "[[0.59 0.22 0.   0.  ]\n [0.66 0.   0.33 0.  ]\n [0.73 0.81 0.9  0.  ]\n [0.   0.51 1.   0.  ]]\nudane epizody (ostatnie 100): 90%",
  "klasy": [
    "Q-learning",
    "SARSA",
    "DQN",
    "PPO"
  ],
  "sciezka": {
    "pojecie": "slownik-konwencje-rl",
    "haslo": "metoda-ml-rl-q-learning",
    "hasla": [
      [
        "metoda-ml-rl-bandyta",
        "bandyta"
      ],
      [
        "metoda-ml-rl-q-learning",
        "Q-learning"
      ],
      [
        "metoda-ml-rl-sarsa",
        "SARSA"
      ],
      [
        "metoda-ml-rl-gymnasium",
        "Gymnasium"
      ],
      [
        "metoda-ml-rl-dqn",
        "DQN"
      ],
      [
        "metoda-ml-rl-sb3",
        "stable-baselines3"
      ]
    ],
    "zywy": "pojecie-rownanie-bellmana",
    "zadanie": "ml-rl/pz-ml-rl-01",
    "zadanieT": "jedna poprawka tabeli Q"
  },
  "potem": [
    "<b>Czy agent w ogóle trafia na nagrodę?</b> Sprawdź, w którym epizodzie dostał ją pierwszy raz. Gdy nigdy — więcej epizodów, większe ε albo gęstsza nagroda. {{pojecie-nagroda-rzadka|kształtowanie nagrody}}",
    "<b>Czy tabela zna drogę?</b> Puść agenta bez losowania (ε = 0) i sprawdź, dokąd dojdzie. Porównaj z wartościami z {{lab:zywe/pojecie-rownanie-bellmana|równania Bellmana}}.",
    "<b>Bezpieczna czy najkrótsza droga?</b> Gdy po drodze są ryzykowne pola, porównaj {{metoda-ml-rl-sarsa|SARSA}} z Q-learningiem: SARSA liczy się z własnymi losowymi ruchami. {{pojecie-on-off-policy|on-policy i off-policy}}",
    "<b>Za dużo stanów na tabelę?</b> Gdy stan to obraz albo kilka liczb ciągłych, tabela nie wystarcza: {{metoda-ml-rl-dqn|DQN}} albo gotowe {{metoda-ml-rl-sb3|stable-baselines3}} w środowisku {{metoda-ml-rl-gymnasium|Gymnasium}}."
  ],
  "hasla": [
    [
      "metoda-ml-rl-bandyta",
      "Bandyta wieloręki",
      "jeden wybór bez stanów — ε-greedy i UCB"
    ],
    [
      "metoda-ml-rl-q-learning",
      "Q-learning",
      "tabela Q na planszy 4×4 — pokrętła alfa, gamma, epsilon"
    ],
    [
      "metoda-ml-rl-sarsa",
      "SARSA",
      "tabela Q z ruchem, który agent naprawdę zrobi (on-policy)"
    ],
    [
      "metoda-ml-rl-gymnasium",
      "Gymnasium",
      "gotowe środowiska: env.reset() i env.step()"
    ],
    [
      "metoda-ml-rl-dqn",
      "DQN",
      "sieć zamiast tabeli: replay buffer i sieć docelowa"
    ],
    [
      "metoda-ml-rl-sb3",
      "stable-baselines3",
      "gotowe algorytmy (PPO, DQN) w kilku linijkach"
    ]
  ],
  "porownaj": {
    "etyk": "8 · PORÓWNAJ METODY (JEZIORO 4 × 4, γ = 0,9, 300 EPIZODÓW; DQN I PPO — BEZ LICZB)",
    "kol": [
      "metoda",
      "czego się uczy",
      "start / udane epizody",
      "kiedy"
    ],
    "wyroznij": 1,
    "wiersze": [
      [
        "Bandyta wieloręki",
        "jednej wartości na akcję, bez stanów",
        "—",
        "jeden wybór naraz: który wariant strony, który automat"
      ],
      [
        "Q-learning, ε = 0,1",
        "tabeli Q; cel z najlepszym ruchem (off-policy)",
        "0,59 / 90%",
        "mało stanów, najkrótsza droga"
      ],
      [
        "SARSA, ε = 0,1",
        "tabeli Q; cel z ruchem, który naprawdę zrobi (on-policy)",
        "0,39 / 82%",
        "gdy błędy po drodze kosztują — bezpieczniejsza droga"
      ],
      [
        "Q-learning, ε = 0,3",
        "to samo, więcej losowania",
        "0,59 / 62%",
        "tabela ta sama, wygranych mniej"
      ],
      [
        "SARSA, ε = 0,3",
        "to samo, więcej losowania",
        "0,23 / 61%",
        "wartości niższe: SARSA wlicza własne losowe ruchy"
      ],
      [
        "DQN",
        "sieci zamiast tabeli (replay buffer, sieć docelowa)",
        "—",
        "dużo stanów (obraz, liczby ciągłe), ruchy z listy"
      ],
      [
        "PPO (stable-baselines3)",
        "od razu polityki (sieć), małymi krokami",
        "—",
        "gotowiec do większości gier i robotów, też ruchy ciągłe"
      ]
    ],
    "linki": "{{w:karta/mlp|karta: Sieć MLP}} {{metoda-ml-rl-q-learning|Leksykon: Q-learning}} {{slownik-konwencje-rl|konwencje RL}} {{pojecie-rodzaje-uczenia|rodzaje uczenia}} {{pojecie-replay-buffer|replay buffer}} {{pojecie-siec-docelowa|sieć docelowa}} {{pojecie-rlhf|RLHF}}"
  },
  "warsztat": false
}
  ],

  // ===================== METRYKI =====================
  metryki: {
    tytul: 'Metryki — jak czytać wynik',
    pod: 'Metryka to liczba, która mówi, jak dobrze model odpowiada na <b>Twoje pytanie z kroku 1</b>. Zaczynamy od klasyfikacji (4 pola macierzy pomyłek — z nich liczy się prawie wszystko), potem próg, krzywe, wiele klas, regresja, grupy i stabilność. Przykład: model z „Przykładu projektu” (regresja logistyczna na breast_cancer, test = 143 badania).',
    kiedyCo: [
      ['przewiduję kategorię', '{{pojecie-macierz-pomylek|macierz pomyłek}} {{metoda-ml-confusion-matrix-metryki-2|accuracy}} {{metoda-ml-confusion-matrix-metryki-3|precision}} {{metoda-ml-confusion-matrix-metryki-4|recall}} {{metoda-ml-specyficznosc|specyficzność}} {{metoda-ml-f1|F1}} {{pojecie-roc-auc|ROC-AUC}}', 'm-macierz'],
      ['kategorii jest więcej niż 2', '{{sp-average|average = macro / weighted}} {{metoda-sklearn-narzedzia-leksykon-18|classification_report}}', 'm-wiele'],
      ['przewiduję liczbę', '{{metoda-ml-blad-metryki-regresji-2|MAE}} {{metoda-ml-blad-metryki-regresji-4|RMSE}} {{metoda-ml-r2|R²}} {{metoda-ml-mape|MAPE}}', 'm-reg'],
      ['szukam grup', '{{pojecie-metoda-lokcia|silhouette i inertia (łokieć)}}', 'm-grupy'],
      ['czy wynik jest stabilny', '{{pojecie-walidacja-krzyzowa|walidacja krzyżowa}} {{pojecie-krzywa-uczenia|krzywa uczenia}}', 'm-stab'],
    ],
    macierz: {
      TP: 52, FN: 1, FP: 1, TN: 89,
      pozytywna: 'złośliwy (0)', negatywna: 'łagodny (1)',
      wstep: 'Model dla każdego badania mówi „złośliwy” albo „łagodny”. Porównujemy to z prawdą i wrzucamy każde badanie do jednej z <b>4 szufladek</b>. „Pozytywny” nie znaczy „dobry” — znaczy <b>„to, czego szukamy”</b> (tu: alarm „złośliwy”). W danych złośliwy ma numer <b>0</b>, więc w sklearn piszesz <code>pos_label=0</code>.',
      pola: {
        TP: ['TP — trafiony alarm', 'był złośliwy, model powiedział „złośliwy”'],
        FN: ['FN — przeoczenie', 'był złośliwy, model powiedział „łagodny” — najgroźniejsza pomyłka'],
        FP: ['FP — fałszywy alarm', 'był łagodny, model powiedział „złośliwy” — stres i dodatkowe badanie'],
        TN: ['TN — słuszny spokój', 'był łagodny, model powiedział „łagodny”'],
      },
      kod: 'from sklearn.metrics import confusion_matrix\nprint(confusion_matrix(y_test, y_pred))',
      wynik: '[[52  1]\n [ 1 89]]',
      uwaga: '<b>Jak sklearn układa tabelę:</b> wiersze = prawda, kolumny = przewidywanie, w kolejności etykiet <code>0, 1</code>. Tu 0 = złośliwy = klasa pozytywna, więc lewy górny róg to TP. <b>Uwaga:</b> gdy pozytywna jest klasa 1 (tak jest najczęściej, np. „kupi” = 1), ten sam wydruk czytasz odwrotnie: <code>[[TN FP] [FN TP]]</code> — TP jest wtedy w prawym dolnym rogu.',
      linki: '{{pojecie-macierz-pomylek|Macierz pomyłek}} {{metoda-ml-confusion-matrix-metryki-1|TP / TN / FP / FN}} {{metoda-ml-confusion-matrix-fn|confusion_matrix()}} {{sp-pos-label|pos_label}}',
    },
    // każda miara: z 4 pól → liczba z przykładu → kiedy najważniejsza → przykład z życia
    miary: [
      { n: 'Accuracy (dokładność)', pyt: 'Jaka część <b>wszystkich</b> odpowiedzi jest trafna?', wzor: '(TP + TN) / wszystkie', licz: '(52 + 89) / 143', wynik: '0,986',
        kiedy: 'Gdy klasy są mniej więcej równe i obie pomyłki kosztują podobnie.',
        zycie: 'Prognoza pogody „pada / nie pada” w mieście, gdzie pada co drugi dzień.',
        uwaga: 'Myli przy nierównych klasach: model, który <b>zawsze</b> mówi „łagodny”, ma tu accuracy 0,629 (90 / 143) i nie znajdzie ani jednego złośliwego.',
        linki: '{{pojecie-dokladnosc|dokładność}} {{metoda-ml-confusion-matrix-metryki-2|accuracy}} {{metoda-slownik-idiomy-klasyfikacja-2|accuracy myli przy nierównych klasach}}' },
      { n: 'Precision (precyzja)', pyt: 'Gdy model woła „złośliwy” — jak często ma rację?', wzor: 'TP / (TP + FP)', licz: '52 / (52 + 1)', wynik: '0,981',
        kiedy: 'Gdy drogi jest <b>fałszywy alarm</b> (FP).',
        zycie: 'Filtr spamu: lepiej przepuścić jeden spam, niż wrzucić do kosza ważny mail od klienta.',
        linki: '{{pojecie-precyzja-czulosc|precyzja i czułość}} {{metoda-ml-confusion-matrix-metryki-3|precision}}' },
      { n: 'Recall (czułość)', pyt: 'Ilu <b>złośliwych</b> model znalazł (z wszystkich, które były)?', wzor: 'TP / (TP + FN)', licz: '52 / (52 + 1)', wynik: '0,981',
        kiedy: 'Gdy drogie jest <b>przeoczenie</b> (FN) — medycyna, oszustwa, awarie.',
        zycie: 'Bramka na lotnisku: woli zatrzymać 10 niewinnych walizek, niż przepuścić jedną niebezpieczną.',
        linki: '{{pojecie-precyzja-czulosc|precyzja i czułość}} {{metoda-ml-confusion-matrix-metryki-4|recall}}' },
      { n: 'Specyficzność', pyt: 'Ilu <b>łagodnych</b> model słusznie uspokoił?', wzor: 'TN / (TN + FP)', licz: '89 / (89 + 1)', wynik: '0,989',
        kiedy: 'Gdy ważne jest, żeby nie straszyć zdrowych — to „recall dla drugiej klasy”.',
        zycie: 'Test przesiewowy: ilu zdrowych dostaje wynik „wszystko w porządku” i nie musi wracać na badania.',
        uwaga: 'W sklearn nie ma osobnej funkcji — to <code>recall_score(y_test, y_pred, pos_label=1)</code> (recall dla łagodnych) = 0,989.',
        linki: '{{metoda-ml-specyficznosc|specyficzność}} {{metoda-ml-confusion-matrix-metryki-4|recall (ta sama funkcja)}}' },
      { n: 'F1', pyt: 'Jedna liczba, która jest wysoka tylko wtedy, gdy <b>i</b> precision, <b>i</b> recall są wysokie.', wzor: '2 · P · R / (P + R)', licz: '2 · 0,981 · 0,981 / (0,981 + 0,981)', wynik: '0,981',
        kiedy: 'Gdy klasy są nierówne i liczą się obie pomyłki. Gdy P i R są równe, F1 = ta sama liczba (jak tu).',
        zycie: 'Ocena wędkarza: ile ryb złowił z jeziora (recall) i ile z wyciągniętych to ryby, a nie stare buty (precision).',
        uwaga: 'To średnia „harmoniczna”: P = 1,0 i R = 0,1 dają F1 ≈ 0,18, a nie 0,55 — słabsza z dwóch liczb ciągnie wynik w dół.',
        linki: '{{metoda-ml-f1|f1_score}} {{metoda-sklearn-narzedzia-leksykon-18|classification_report (wszystko naraz)}}' },
    ],
    // próg: [próg, TP, FN, FP, TN] — model z projektu, prawdopodobieństwo „złośliwy” = predict_proba(X_test)[:, 0]
    prog: {
      wstep: 'Model nie mówi od razu „złośliwy” — najpierw podaje <b>prawdopodobieństwo</b> (np. 0,73). Dopiero <b>próg</b> zamienia je na decyzję: powyżej progu → „złośliwy”. <code>predict()</code> używa progu 0,5. Przesuń suwak i patrz, jak zmieniają się 4 pola i miary.',
      tabela: [[0.05, 53, 0, 21, 69], [0.1, 53, 0, 11, 79], [0.15, 52, 1, 7, 83], [0.2, 52, 1, 6, 84], [0.25, 52, 1, 6, 84], [0.3, 52, 1, 6, 84], [0.35, 52, 1, 5, 85], [0.4, 52, 1, 5, 85], [0.45, 52, 1, 1, 89], [0.5, 52, 1, 1, 89], [0.55, 52, 1, 1, 89], [0.6, 52, 1, 1, 89], [0.65, 50, 3, 0, 90], [0.7, 50, 3, 0, 90], [0.75, 50, 3, 0, 90], [0.8, 49, 4, 0, 90], [0.85, 46, 7, 0, 90], [0.9, 46, 7, 0, 90], [0.95, 44, 9, 0, 90]],
      kod: 'proba = model.predict_proba(X_test)[:, 0]   # kolumna 0 = szansa „złośliwy”\ny_pred = np.where(proba >= 0.1, 0, 1)        # niższy próg → więcej alarmów',
      linki: '{{pojecie-prog-decyzyjny|próg decyzyjny}} {{metoda-ml-klasyfikacja-poglebienie-2|predict_proba i próg}} {{metoda-slownik-idiomy-klasyfikacja-3|próg jest dostrajalny}} {{lab:zywe/metoda-ml-klasyfikacja-poglebienie-2|Żywe wzory → Macierz pomyłek i próg}}',
    },
    krzywe: {
      wstep: 'Zamiast oglądać próg po progu, rysujemy <b>wszystkie progi naraz</b>. Krzywa pokazuje, ile kosztuje każde przesunięcie progu. Kropka = próg z suwaka powyżej.',
      roc: { lr: [[0.0, 0.0], [0.0, 0.019], [0.0, 0.981], [0.122, 0.981], [0.122, 1.0], [1.0, 1.0]], dt: [[0.0, 0.0], [0.022, 0.811], [0.033, 0.906], [0.044, 0.925], [0.111, 0.943], [1.0, 0.981], [1.0, 1.0]], aucLr: '0,998', aucDt: '0,946' },
      // krzywa PR regresji logistycznej przerzedzona (te same schodki, mniej punktów)
      pr: { lr: [[1.0, 0.371], [1.0, 0.828], [0.981, 0.825], [0.981, 1.0], [0.0, 1.0]], dt: [[1.0, 0.371], [0.981, 0.366], [0.943, 0.833], [0.925, 0.925], [0.906, 0.941], [0.811, 0.956], [0.0, 1.0]], apLr: '0,997', apDt: '0,918', baza: '0,371' },
      rocTekst: '<b>ROC</b>: w poziomie — jaka część <b>łagodnych</b> dostała fałszywy alarm (FP / 90), w pionie — recall (TP / 53). Idealny model idzie lewym brzegiem do góry. Przekątna = rzut monetą. <b>AUC</b> = pole pod krzywą: regresja logistyczna <b>0,998</b>, drzewo (max_depth=3) <b>0,946</b>, zgadywanie <b>0,5</b>. Czytaj: „jeśli wylosuję jeden złośliwy i jeden łagodny guz, w 99,8% przypadków model da złośliwemu wyższe prawdopodobieństwo”.',
      prTekst: '<b>Precision–recall</b>: w poziomie recall, w pionie precision. Lepsza od ROC, gdy klasy pozytywnej jest <b>mało</b> (oszustwa, rzadkie choroby) — ROC wtedy wygląda zbyt ładnie. <b>AP</b> (pole pod krzywą PR): regresja logistyczna <b>0,997</b>, drzewo <b>0,918</b>. Punkt odniesienia to nie 0,5, tylko <b>udział złośliwych</b> w teście: 53 / 143 = 0,371.',
      linki: '{{pojecie-roc-auc|krzywa ROC i AUC}} {{metoda-ml-klasyfikacja-poglebienie-3|roc_curve / roc_auc_score}} {{metoda-ml-klasyfikacja-poglebienie-4|precision_recall_curve / AP}} {{metoda-ml-klasyfikacja-poglebienie-5|niezbalansowane klasy}}',
    },
    wiele: {
      wstep: 'Gdy klas jest więcej niż dwie (np. 3 odmiany wina), precision / recall / F1 liczysz <b>osobno dla każdej klasy</b> (każda po kolei jest „pozytywna”), a potem trzeba je złożyć w jedną liczbę. Parametr <code>average</code> mówi, jak.',
      przyklad: 'Dane wine (178 win, 3 odmiany), podział 75/25, random_state=42, stratify; w teście 15 + 18 + 12 = 45 win.',
      modele: [
        { n: 'kNN (n_neighbors=5, ze skalowaniem)', klasy: [['odmiana 0', 15, '1,000'], ['odmiana 1', 18, '0,914'], ['odmiana 2', 12, '0,880']], macro: '0,931', weighted: '0,934', acc: '0,933',
          co: 'macro = (1,000 + 0,914 + 0,880) / 3 = 0,931 — każda klasa waży tyle samo. weighted = (15·1,000 + 18·0,914 + 12·0,880) / 45 = 0,934 — większa klasa waży więcej.' },
        { n: 'Drzewo (max_depth=2)', klasy: [['odmiana 0', 15, '0,812'], ['odmiana 1', 18, '0,824'], ['odmiana 2', 12, '1,000']], macro: '0,879', weighted: '0,867', acc: '0,867',
          co: 'Tu najmniejsza klasa (12 win) wyszła idealnie, więc macro (0,879) jest <b>wyżej</b> niż weighted (0,867). Gdy macro i weighted mocno się różnią — któraś mała klasa wypada wyraźnie lepiej albo gorzej niż reszta.' },
      ],
      kiedy: '<b>macro</b> — gdy każda klasa jest tak samo ważna (także rzadka, np. „oszustwo”). <b>weighted</b> — gdy liczy się ogólny obraz, proporcjonalnie do liczności. <code>classification_report</code> pokazuje oba naraz.',
      kod: 'from sklearn.metrics import f1_score, classification_report\nf1_score(y_test, y_pred, average="macro")      # 0.931\nf1_score(y_test, y_pred, average="weighted")   # 0.934\nprint(classification_report(y_test, y_pred))',
      linki: '{{sp-average|average}} {{metoda-sklearn-narzedzia-leksykon-18|classification_report}} {{metoda-ml-logreg-wieloklasowa|LogisticRegression dla 3+ klas}}',
    },
    regresja: {
      wstep: 'Gdy przewidujesz liczbę, każda pomyłka ma <b>wielkość</b>: błąd = prawda − przewidywanie. Metryki różnią się tym, jak te błędy składają.',
      maly: { bledy: [2, -3, 1, -2], ostatni: 2, max: 20, tekst: 'Pięć błędów modelu (w tys. zł). Zmień ostatni i patrz: MAE rośnie spokojnie, RMSE skacze, bo każdy błąd jest najpierw <b>podnoszony do kwadratu</b> — błąd 2 razy większy waży 4 razy więcej.' },
      miary: [
        { n: 'MAE', pyt: 'O ile średnio się mylę?', jak: 'średnia z |błędów|', wynik: '41,5', baza: '65,5', kiedy: 'Pierwsza metryka do raportu — w jednostkach celu, łatwa do powiedzenia szefowi.', link: '{{metoda-ml-blad-metryki-regresji-2|MAE}}' },
        { n: 'RMSE', pyt: 'Jak bardzo bolą duże pomyłki?', jak: '√ średniej z błędów²', wynik: '53,4', baza: '74,9', kiedy: 'Gdy jedna duża pomyłka jest gorsza niż kilka małych (np. zbyt mały zapas w magazynie). RMSE ≥ MAE zawsze; duża różnica = są pojedyncze duże błędy.', link: '{{metoda-ml-blad-metryki-regresji-4|RMSE}} {{metoda-ml-blad-metryki-regresji-3|MSE}}' },
        { n: 'R²', pyt: 'Jaką część „rozrzutu” wyjaśnia model?', jak: '1 − błędy² modelu / błędy² średniej', wynik: '0,485', baza: '−0,014', kiedy: 'Do porównań modeli na tych samych danych. 1 = idealnie, 0 = jak zgadywanie średnią, poniżej 0 = gorzej niż średnia.', link: '{{metoda-ml-r2|r2_score}} {{metoda-slownik-idiomy-regresja-2|R² skorygowane}}' },
        { n: 'MAPE', pyt: 'O ile procent średnio się mylę?', jak: 'średnia z |błąd| / |prawda|', wynik: '0,373 (37%)', baza: '0,643 (64%)', kiedy: 'Gdy szef pyta „o ile procent”. <b>Nie używaj</b>, gdy prawdziwe wartości bywają bliskie zera — dzielenie przez małą liczbę wysadza wynik.', link: '{{metoda-ml-mape|MAPE}}' },
      ],
      przyklad: 'Regresja liniowa na diabetes, test = 111 pacjentów, cel = postęp choroby (skala 25–346, średnia w teście 145,5). „Baza” = DummyRegressor (zawsze średnia z treningu). Największy pojedynczy błąd modelu: 153,7 — stąd RMSE wyraźnie większe od MAE.',
      kod: 'from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score, mean_absolute_percentage_error\nmean_absolute_error(y_test, y_pred)            # 41.5\nmean_squared_error(y_test, y_pred) ** 0.5      # 53.4  (RMSE)\nr2_score(y_test, y_pred)                       # 0.485\nmean_absolute_percentage_error(y_test, y_pred) # 0.373',
      linki: '{{lex-ml-k-metryki-reg|Metryki regresji (Leksykon)}} {{metoda-ml-blad-metryki-regresji-1|błąd = y − ŷ}} {{metoda-ml-regresja-poglebienie-3|diagnostyka reszt}}',
    },
    grupy: {
      wstep: 'W grupowaniu nie ma „prawidłowej odpowiedzi”, więc nie da się policzyć trafień. Mierzymy, czy grupy są <b>zwarte w środku</b> i <b>oddalone od siebie</b>.',
      przyklad: 'k-means na winach (wine, 13 cech po StandardScaler, n_init=10, random_state=42). Przesuń k — liczbę grup.',
      // [k, inertia, silhouette]
      tabela: [[2, 1659, 0.259], [3, 1278, 0.285], [4, 1175, 0.26], [5, 1110, 0.202], [6, 1046, 0.237]],
      inertia: '<b>Inertia</b> (<code>inertia_</code>): suma kwadratów odległości punktów od środka ich grupy. Im mniejsza, tym grupy ciaśniejsze — ale <b>zawsze maleje</b>, gdy dodajesz grupy (przy k = liczba punktów byłaby 0). Dlatego szukasz „łokcia”: miejsca, gdzie spadek nagle słabnie. Tu: 1659 → 1278 (duży spadek) → 1175 → 1110 (już małe) — łokieć przy k = 3.',
      silhouette: '<b>Silhouette</b> (od −1 do 1): dla każdego punktu — czy jest bliżej swojej grupy niż sąsiedniej. Najwyższa przy k = 3 (0,285). Orientacyjnie: powyżej 0,5 — wyraźne grupy; 0,25–0,5 — słabe, ale coś jest; poniżej 0,25 — grupy się zlewają. Tu 0,285 = struktura słaba, choć wina naprawdę są z 3 odmian.',
      kod: 'from sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\nkm = KMeans(n_clusters=3, n_init=10, random_state=42).fit(X_skal)\nprint(round(km.inertia_), round(silhouette_score(X_skal, km.labels_), 3))   # 1278 0.285',
      linki: '{{pojecie-metoda-lokcia|metoda łokcia i silhouette}} {{sa-inertia|inertia_}} {{metoda-ml-kmeans-klaster-nie-jest-klasa-api-1|KMeans}} {{sp-n-clusters|n_clusters}} {{lab:zywe/metoda-ml-kmeans-klaster-nie-jest-klasa-api-1|Żywe wzory → k-means}}',
    },
    stabilnosc: {
      wstep: 'Jeden podział trening / test to jeden rzut kością. Zanim uwierzysz w wynik, sprawdź, <b>czy się powtarza</b>.',
      ziarna: { tekst: 'Ten sam model, 5 różnych losowań podziału (<code>random_state</code>):', kol: ['random_state', '0', '1', '7', '42', '123'], wiersze: [['regresja logistyczna', '0,958', '0,965', '0,979', '0,986', '0,979'], ['drzewo (max_depth=3)', '0,916', '0,944', '0,923', '0,944', '0,930']],
        co: 'Wynik 0,986 z projektu był akurat najlepszym losowaniem. Różnica między modelami zostaje (logistyczna zawsze wyżej), ale jedna liczba z jednego podziału może przesadzać.' },
      cv: { tekst: '<b>Walidacja krzyżowa</b> (cv=5): trening dzielimy na 5 kawałków, każdy raz jest „testem”. Dostajesz 5 wyników → średnia i rozrzut (std).',
        wiersze: [['regresja logistyczna', '0,977 · 0,976 · 0,953 · 0,965 · 0,976', '0,969', '0,009'], ['drzewo (max_depth=3)', '0,884 · 0,965 · 0,918 · 0,929 · 0,953', '0,930', '0,028']],
        co: 'Mały rozrzut (0,009) = model stabilny. Drzewo waha się 3 razy mocniej (0,028) — jego wynik bardziej zależy od tego, które przypadki trafią do nauki.' },
      krzywa: { tekst: '<b>Krzywa uczenia</b>: uczymy na coraz większej części treningu i patrzymy na wynik treningowy i walidacyjny (cv=5). Wybierz model:',
        rozmiary: [34, 85, 170, 255, 340],
        modele: [
          { n: 'drzewo bez limitu', tr: [1.0, 1.0, 1.0, 1.0, 1.0], wal: [0.852, 0.927, 0.927, 0.916, 0.93], co: 'Trening zawsze 1,000, walidacja ~0,93 — stała przepaść = <b>przeuczenie</b>. Więcej danych pomogło tylko na początku (0,852 → 0,927); dalej trzeba ograniczyć drzewo (max_depth), a nie dokładać danych.' },
          { n: 'regresja logistyczna', tr: [0.976, 0.991, 0.991, 0.988, 0.988], wal: [0.967, 0.981, 0.972, 0.972, 0.969], co: 'Trening i walidacja blisko siebie (≈0,99 vs ≈0,97) już od 85 przypadków — model się nie przeucza, a więcej danych niewiele zmienia.' }] },
      kod: 'from sklearn.model_selection import cross_val_score, learning_curve\nwyn = cross_val_score(model, X_train, y_train, cv=5)\nprint(wyn.mean(), wyn.std())\nrozm, tr, wal = learning_curve(model, X_train, y_train, train_sizes=[0.1, 0.25, 0.5, 0.75, 1.0], cv=5)',
      linki: '{{pojecie-walidacja-krzyzowa|walidacja krzyżowa}} {{metoda-ml-generalizacja-cv-leakage-api-3|cross_val_score}} {{metoda-sklearn-narzedzia-leksykon-16|StratifiedKFold}} {{metoda-ml-time-series-split|TimeSeriesSplit (dane w czasie)}} {{pojecie-krzywa-uczenia|krzywa uczenia}} {{metoda-sklearn-narzedzia-leksykon-4|learning_curve}} {{lab:zywe/metoda-sklearn-narzedzia-leksykon-4|Żywe wzory → Krzywa uczenia}}',
    },
  },

  // ===================== PUŁAPKI =====================
  pulapki: {
    tytul: 'Pułapki przekrojowe',
    pod: 'Te błędy nie zależą od modelu — zdarzają się przy każdym. Lepiej znać je zanim zaczniesz porównywać modele.',
    lista: [
      '<b>Ocena na treningu.</b> Model zawsze wygląda lepiej na danych, które widział (drzewo bez limitu: trening 1,000, test 0,923). → zawsze <code>score</code> na teście. {{w:mapa/3|mapa ML, krok 3 · Podział}} {{metoda-ml-generalizacja-cv-leakage-api-1|train_test_split}} {{pojecie-overfitting|przeuczenie}}',
      '<b>Wyciek danych.</b> Skaler / uzupełnianie braków „uczone” na całości przed podziałem, albo cel ukryty w cechach. → Pipeline i <code>fit</code> tylko na treningu. {{w:mapa/4|mapa ML, krok 4 · Przygotowanie}} {{pojecie-wyciek-danych|wyciek danych}} {{metoda-ml-breast-cancer-klasyfikacja-api-2|Pipeline}}',
      '<b>Niezbalansowane klasy.</b> 95% „zdrowych” → model, który zawsze mówi „zdrowy”, ma accuracy 95% i jest bezużyteczny. → recall, F1, <code>stratify=y</code>. {{w:mapa/6|mapa ML, krok 6 · Ocena}} {{w:metryki|📏 Metryki}} {{metoda-ml-klasyfikacja-poglebienie-5|niezbalansowane klasy}} {{sp-stratify|stratify}}',
      '<b>Strojenie na teście.</b> Wybierasz parametry pod zbiór testowy → wynik „na teście” przestaje być uczciwy. → GridSearchCV na treningu (walidacja krzyżowa), test tylko raz na koniec. {{w:mapa/7|mapa ML, krok 7 · Strojenie}} {{metoda-sklearn-narzedzia-leksykon-11|GridSearchCV}}',
      '<b>Losowość.</b> Inny <code>random_state</code> → inny podział → inny wynik (regresja logistyczna na breast_cancer: od 0,958 do 0,986 przy 5 losowaniach). Wynik dobry tylko przy jednym ziarnie = niestabilny model. {{w:mapa/3|mapa ML, krok 3 · Podział}} {{sp-random-state|random_state}} {{pojecie-walidacja-krzyzowa|walidacja krzyżowa}}',
      '<b>Brak modelu bazowego.</b> 0,90 brzmi dobrze — ale tylko porównanie z „zgadywaniem najczęstszej klasy” mówi, czy model coś umie (na breast_cancer zgadywanie daje 0,629). → zawsze porównaj z DummyClassifier / DummyRegressor. {{w:mapa/8|mapa ML, krok 8 · Decyzja}} {{metoda-ml-dummy-classifier|DummyClassifier}} {{metoda-sklearn-narzedzia-leksykon-13|DummyRegressor}}',
    ],
  },

  // ===================== ŚCIEŻKA NAUKI =====================
  // Etapy tematyczne (porządek tematyczny — materiałów będzie przybywać). kroki = numery kroków mapy, karty = id kart,
  // hasla = chipy {{id|tekst}} do istniejących haseł (silnik sprawdza id; nieznane = „wkrótce”).
  sciezka: {
    tytul: 'Ścieżka nauki',
    pod: 'Drugi spis — według tematów, w kolejności, w jakiej zwykle uczy się ML. Każdy etap pokazuje, w którym miejscu mapy pracuje, które karty modeli do niego pasują i od jakich haseł zacząć.',
    etapy: [
      { n: 'Podstawy ML', t: 'typy uczenia, API, podział danych',
        o: 'Co to jest uczenie maszynowe i jakie zadania rozwiązuje: <b>regresja</b> (liczba), <b>klasyfikacja</b> (kategoria), <b>grupowanie</b> (bez odpowiedzi). Jeden sposób obsługi każdego modelu w sklearn (<code>fit</code> / <code>predict</code> / <code>score</code>) i podział danych na trening i test.',
        kroki: [1, 2, 3], karty: ['kmeans', 'grupy-gestosc', 'anomalie', 'tsne-umap'],
        hasla: '{{pojecie-ds-ml-ai|DS, ML i AI}} {{pojecie-uczenie-nadzorowane|typy uczenia}} {{pojecie-regresja|regresja}} {{pojecie-klasyfikacja|klasyfikacja}} {{metoda-ml-podstawowe-pojecia-api-1|model.fit}} {{metoda-ml-generalizacja-cv-leakage-api-1|train_test_split}} {{sp-stratify|stratify}} {{lex-ml-nienadzorowane|uczenie nienadzorowane}}' },
      { n: 'Błąd i uczenie', t: 'funkcje błędu, spadek gradientu',
        o: 'Jak model „wie”, że się myli (<b>funkcja błędu</b>) i jak poprawia się krok po kroku (<b>spadek gradientu</b>, tempo uczenia). To mechanizm pod spodem prawie każdego modelu — także sieci neuronowych.',
        kroki: [5, 6], karty: [],
        hasla: '{{pojecie-funkcja-straty|funkcja błędu}} {{pojecie-spadek-gradientu|spadek gradientu}} {{pojecie-tempo-uczenia|tempo uczenia}} {{metoda-ml-funkcja-bledu-gradient-1|błąd i gradient w kodzie}} {{lab:zywe/metoda-ml-funkcja-bledu-gradient-1|Żywe wzory: spadek gradientu}}' },
      { n: 'Regresja', t: 'regresja liniowa, interpretacja, baseline',
        o: 'Przewidywanie liczby prostą (albo płaszczyzną): co znaczą współczynniki, jak mierzyć błąd (MAE, RMSE, R²) i dlaczego zawsze porównujemy z modelem bazowym „zgaduj średnią”.',
        kroki: [4, 5, 6, 8], karty: ['reglin', 'bazowy', 'arima-prophet', 'gauss'],
        hasla: '{{lex-ml-k-regresja|modele regresji}} {{metoda-ml-regresja-liniowa-baseline-api-1|LinearRegression}} {{metoda-ml-regresja-poglebienie-2|interpretacja współczynników}} {{lex-ml-k-metryki-reg|MAE / RMSE / R²}} {{metoda-ml-regresja-statystyka-1|przedziały ufności}} {{metoda-sklearn-narzedzia-leksykon-13|DummyRegressor}}' },
      { n: 'Klasyfikacja i metryki', t: 'regresja logistyczna, macierz pomyłek, ROC, niezbalansowane klasy',
        o: 'Przewidywanie kategorii i prawdopodobieństwa. Czytanie macierzy pomyłek, precision / recall / F1, próg decyzji i krzywe ROC — oraz pułapka niezbalansowanych klas, przy których accuracy kłamie.',
        kroki: [3, 5, 6], karty: ['logreg', 'nb', 'opakowania'],
        hasla: '{{pojecie-regresja-logistyczna|regresja logistyczna}} {{pojecie-macierz-pomylek|macierz pomyłek}} {{lex-ml-k-metryki-klas|accuracy / precision / recall}} {{pojecie-roc-auc|ROC i AUC}} {{metoda-ml-klasyfikacja-poglebienie-5|niezbalansowane klasy}} {{metoda-ml-dummy-classifier|DummyClassifier}} {{w:metryki|📏 Metryki}}' },
      { n: 'Regularyzacja i strojenie', t: 'Ridge / Lasso, walidacja krzyżowa, GridSearch',
        o: 'Jak powstrzymać model przed „wkuwaniem” danych (<b>przeuczenie</b>): kara za duże wagi (Ridge, Lasso), uczciwa ocena <b>walidacją krzyżową</b> i szukanie najlepszych ustawień pokręteł (GridSearchCV) — tylko na treningu.',
        kroki: [4, 6, 7], karty: ['ridge'],
        hasla: '{{pojecie-overfitting|przeuczenie}} {{pojecie-regularyzacja|regularyzacja}} {{pojecie-walidacja-krzyzowa|walidacja krzyżowa}} {{pojecie-hiperparametr|hiperparametr}} {{metoda-sklearn-narzedzia-leksykon-11|GridSearchCV}} {{metoda-ml-validation-curve|validation_curve}} {{pojecie-krzywa-uczenia|krzywa uczenia}}' },
      { n: 'Przegląd algorytmów i zespoły modeli', t: 'kNN, drzewo, SVM, las losowy, boosting',
        o: 'Inne „silniki” w tym samym pilocie: sąsiedzi, drzewa, SVM — i <b>zespoły modeli</b> (las losowy, gradient boosting), które łączą wiele słabszych modeli w jeden mocny. Plus PCA, gdy kolumn jest za dużo.',
        kroki: [4, 5, 7], karty: ['knn', 'drzewo', 'svm', 'las', 'gb', 'glosowanie', 'pca'],
        hasla: '{{metoda-ml-przeglad-algorytmow-1|kNN}} {{metoda-ml-drzewo-1|drzewo decyzyjne}} {{pojecie-ensemble|zespoły modeli (ensemble)}} {{metoda-ml-bagging-boosting|bagging i boosting}} {{metoda-ml-przeglad-algorytmow-4|las losowy}} {{metoda-ml-przeglad-algorytmow-5|gradient boosting}}' },
      { n: 'Sieci neuronowe', t: 'budowa, uczenie, stabilne trenowanie',
        o: 'Neurony, warstwy i funkcje aktywacji; jak sieć się uczy (propagacja wsteczna, optymalizator, epoki, batch) i jak trenować ją stabilnie. W przeglądarce — sieć MLP ze sklearn.',
        kroki: [5, 7], karty: ['mlp'],
        hasla: '{{pojecie-siec-neuronowa|sieć neuronowa}} {{pojecie-aktywacja|funkcja aktywacji}} {{pojecie-optymalizator|optymalizator}} {{lex-ml-sieci|sieci neuronowe}} {{metoda-ml-sieci-neuronowe-1|budowa sieci}} {{metoda-ml-uczenie-sieci-1|uczenie sieci}} {{sp-batch-size|batch_size}}' },
      { n: 'Głębokie uczenie', t: 'architektury, Keras / PyTorch, CNN',
        o: 'Duże sieci do obrazów i tekstu: gotowe architektury i transfer learning, praca w Keras / PyTorch oraz sieci konwolucyjne (CNN). Te biblioteki działają poza przeglądarką — w kompendium jest kod do uruchomienia u siebie.',
        kroki: [5], karty: ['mlp', 'cnn', 'rnn', 'transformer', 'autoenkoder', 'detekcja', 'segmentacja', 'twarze', 'generatywne', 'wektory-slow'],
        hasla: '{{lex-ml-k-sieci|od perceptronu do CNN}} {{metoda-ml-architektury-transfer-1|architektury i transfer}} {{metoda-ml-keras-pytorch-praktyka-1|Keras / PyTorch w praktyce}} {{pojecie-konwolucja|konwolucja}} {{metoda-ml-cnn-wprowadzenie-1|CNN — wprowadzenie}}' },
    ],
  },

  // ===================== MAPA SZUFLAD SKLEARN (partia 3B) =====================
  // Tylko moduły używane w DA/ML. krok = numery kroków mapy pracy; f = [nazwa, id hasła albo null]; imp = gotowa linijka importu.
  szuflady: {
    tytul: 'Mapa szuflad sklearn — gdzie co leży',
    pod: 'scikit-learn to szafa z szufladami: każda szuflada (moduł) trzyma narzędzia do jednego zadania. Nie trzeba pamiętać wszystkiego — wystarczy wiedzieć, do której szuflady sięgnąć. Kolejność jak na {{w:mapa|mapie pracy}}; przy każdej szufladzie gotowa linijka importu do skopiowania. Przećwiczysz to w {{lab:ml|Warsztacie ML}} — tam importy dopisują się same.',
    lista: [
      { m: 'model_selection', co: 'Dzieli dane i sprawdza modele uczciwie: podział trening/test, walidacja krzyżowa, strojenie parametrów.', krok: [3, 7],
        f: [['train_test_split', 'metoda-ml-generalizacja-cv-leakage-api-1'], ['cross_val_score', 'metoda-ml-generalizacja-cv-leakage-api-3'], ['KFold', 'metoda-sklearn-narzedzia-leksykon-12'], ['StratifiedKFold', 'metoda-sklearn-narzedzia-leksykon-16'], ['TimeSeriesSplit', 'metoda-ml-time-series-split'], ['GridSearchCV', 'metoda-sklearn-narzedzia-leksykon-11'], ['RandomizedSearchCV', 'metoda-ml-randomized-search'], ['validation_curve', 'metoda-ml-validation-curve'], ['learning_curve', 'metoda-sklearn-narzedzia-leksykon-4'], ['GroupKFold', 'metoda-ml-n-group-kfold'], ['ShuffleSplit', 'metoda-ml-n-shuffle-split'], ['LeaveOneOut', 'metoda-ml-n-leave-one-out'], ['RepeatedStratifiedKFold', 'metoda-ml-n-repeated-skfold'], ['cross_validate', 'metoda-ml-n-cross-validate'], ['cross_val_predict', 'metoda-ml-n-cross-val-predict'], ['HalvingGridSearchCV', 'metoda-ml-n-halving']],
        imp: 'from sklearn.model_selection import train_test_split, cross_val_score, GridSearchCV' },
      { m: 'preprocessing', co: 'Przygotowuje kolumny dla modelu: skalowanie liczb i zamiana tekstu na liczby.', krok: [4],
        f: [['StandardScaler', 'metoda-ml-generalizacja-cv-leakage-api-2'], ['MinMaxScaler', 'metoda-ml-minmax'], ['OneHotEncoder', 'metoda-ml-onehot'], ['LabelEncoder', 'metoda-sklearn-narzedzia-leksykon-17'], ['PolynomialFeatures', 'metoda-ml-generalizacja-cv-leakage-4'], ['FunctionTransformer', 'metoda-ml-n-function-transformer']],
        imp: 'from sklearn.preprocessing import StandardScaler, OneHotEncoder' },
      { m: 'impute', co: 'Uzupełnia braki (NaN) wartością policzoną na treningu — medianą, średnią albo najczęstszą.', krok: [4],
        f: [['SimpleImputer', 'metoda-ml-imputer']], imp: 'from sklearn.impute import SimpleImputer' },
      { m: 'compose', co: 'Różne przygotowanie dla różnych kolumn naraz (np. liczby skaluj, tekst koduj OneHot).', krok: [4],
        f: [['ColumnTransformer', 'metoda-ml-column-transformer'], ['make_column_transformer', 'metoda-ml-column-transformer'], ['make_column_selector', 'metoda-ml-n-column-selector'], ['TransformedTargetRegressor', 'metoda-ml-n-transformed-target']], imp: 'from sklearn.compose import make_column_transformer' },
      { m: 'pipeline', co: 'Skleja przygotowanie i model w jeden obiekt — fit uczy wszystko tylko na treningu (bez wycieku danych).', krok: [4, 5],
        f: [['make_pipeline', 'metoda-ml-breast-cancer-klasyfikacja-api-2'], ['Pipeline', 'pojecie-pipeline'], ['FeatureUnion', 'metoda-ml-n-feature-union']], imp: 'from sklearn.pipeline import make_pipeline' },
      { m: 'linear_model', co: 'Modele liniowe: prosta (regresja), regresja z karą (Ridge, Lasso) i regresja logistyczna (klasyfikacja).', krok: [5],
        f: [['LinearRegression', 'metoda-ml-regresja-liniowa-baseline-api-1'], ['Ridge', 'metoda-ml-regularyzacja-1'], ['Lasso', 'metoda-ml-regularyzacja-2'], ['ElasticNet', 'metoda-ml-regularyzacja-3'], ['LogisticRegression', 'metoda-ml-breast-cancer-klasyfikacja-api-1'], ['SGDRegressor', 'metoda-sklearn-narzedzia-leksykon-9']],
        imp: 'from sklearn.linear_model import LinearRegression, LogisticRegression' },
      { m: 'neighbors', co: 'Modele „po sąsiedzku”: odpowiedź na podstawie k najbardziej podobnych przykładów.', krok: [5],
        f: [['KNeighborsClassifier', 'metoda-ml-przeglad-algorytmow-1'], ['KNeighborsRegressor', null]], imp: 'from sklearn.neighbors import KNeighborsClassifier' },
      { m: 'tree', co: 'Drzewa decyzyjne — ciąg pytań „tak/nie”, który da się narysować i przeczytać.', krok: [5],
        f: [['DecisionTreeClassifier', 'metoda-ml-drzewo-1'], ['DecisionTreeRegressor', null], ['export_text', 'metoda-ml-drzewo-2'], ['plot_tree', 'metoda-ml-drzewo-3']], imp: 'from sklearn.tree import DecisionTreeClassifier' },
      { m: 'ensemble', co: 'Zespoły modeli: wiele drzew razem (las losowy, boosting) — zwykle najmocniejsze na tabelkach.', krok: [5],
        f: [['RandomForestClassifier', 'metoda-ml-przeglad-algorytmow-4'], ['RandomForestRegressor', 'metoda-sklearn-narzedzia-leksykon-5'], ['GradientBoostingClassifier', 'metoda-ml-przeglad-algorytmow-5'], ['VotingClassifier', 'metoda-sklearn-narzedzia-leksykon-7'], ['StackingClassifier', 'metoda-ml-n-stacking'], ['BaggingClassifier', 'metoda-ml-bagging-boosting'], ['IsolationForest', 'metoda-sklearn-narzedzia-leksykon-6']],
        imp: 'from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier' },
      { m: 'svm', co: 'Maszyny wektorów nośnych: granica z jak największym marginesem między klasami.', krok: [5],
        f: [['SVC', 'metoda-ml-przeglad-algorytmow-2'], ['SVR', null]], imp: 'from sklearn.svm import SVC' },
      { m: 'neural_network', co: 'Proste sieci neuronowe (MLP) — warstwy neuronów uczone spadkiem gradientu.', krok: [5],
        f: [['MLPClassifier', 'metoda-ml-sieci-neuronowe-3'], ['MLPRegressor', null]], imp: 'from sklearn.neural_network import MLPClassifier' },
      { m: 'cluster', co: 'Grupowanie bez y: model sam szuka podobnych przykładów (np. segmenty klientów).', krok: [5],
        f: [['KMeans', 'metoda-ml-kmeans-klaster-nie-jest-klasa-api-1']], imp: 'from sklearn.cluster import KMeans' },
      { m: 'decomposition', co: 'Mniej kolumn, prawie ta sama informacja: PCA ściska wiele cech w kilka składowych.', krok: [4, 5],
        f: [['PCA', 'metoda-ml-kmeans-klaster-nie-jest-klasa-api-2']], imp: 'from sklearn.decomposition import PCA' },
      { m: 'metrics', co: 'Miary jakości: ile model trafia (klasyfikacja), o ile się myli (regresja), jak wyraźne są grupy.', krok: [6],
        f: [['accuracy_score', 'metoda-ml-confusion-matrix-metryki-2'], ['precision_score', 'metoda-ml-confusion-matrix-metryki-3'], ['recall_score', 'metoda-ml-confusion-matrix-metryki-4'], ['f1_score', 'metoda-ml-f1'], ['confusion_matrix', 'metoda-ml-confusion-matrix-fn'], ['classification_report', 'metoda-sklearn-narzedzia-leksykon-18'],
          ['mean_absolute_error', 'metoda-ml-blad-metryki-regresji-2'], ['mean_squared_error', 'metoda-ml-blad-metryki-regresji-3'], ['r2_score', 'metoda-ml-r2'], ['mean_absolute_percentage_error', 'metoda-ml-mape'], ['silhouette_score', 'pojecie-metoda-lokcia'], ['make_scorer', 'metoda-ml-n-make-scorer']],
        imp: 'from sklearn.metrics import accuracy_score, mean_absolute_error, mean_squared_error' },
      { m: 'feature_selection', co: 'Dobór cech: wyrzuć stałe kolumny, zostaw najlepsze — osobno albo razem z modelem.', krok: [4],
        f: [['VarianceThreshold', 'metoda-ml-n-variance-threshold'], ['SelectKBest', 'metoda-ml-n-select-kbest'], ['RFE', 'metoda-ml-n-rfe'], ['SelectFromModel', 'metoda-ml-n-select-from-model']], imp: 'from sklearn.feature_selection import SelectKBest, f_classif' },
      { m: 'inspection', co: 'Zaglądanie do nauczonego modelu: które cechy naprawdę są mu potrzebne.', krok: [7],
        f: [['permutation_importance', 'metoda-ml-n-permutation-importance']], imp: 'from sklearn.inspection import permutation_importance' },
      { m: 'multiclass', co: 'Opakowania dla wielu klas i wielu etykiet: osobny model „ta klasa czy reszta”.', krok: [5],
        f: [['OneVsRestClassifier', 'metoda-ml-n-one-vs-rest']], imp: 'from sklearn.multiclass import OneVsRestClassifier' },
      { m: 'calibration', co: 'Poprawia „prawdopodobieństwa” modelu, żeby 0.9 naprawdę znaczyło ok. 90%.', krok: [7],
        f: [['CalibratedClassifierCV', 'metoda-ml-n-calibrated']], imp: 'from sklearn.calibration import CalibratedClassifierCV' },
      { m: 'base', co: 'Wspólne podstawy wszystkich modeli — np. świeża, nienauczona kopia modelu.', krok: [5],
        f: [['clone', 'metoda-ml-n-clone']], imp: 'from sklearn.base import clone' },
      { m: 'dummy', co: 'Modele bazowe, które nie patrzą na X (najczęstsza klasa, średnia) — Twój model musi je wyraźnie pobić.', krok: [8],
        f: [['DummyClassifier', 'metoda-ml-dummy-classifier'], ['DummyRegressor', 'metoda-sklearn-narzedzia-leksykon-13']], imp: 'from sklearn.dummy import DummyClassifier' },
    ],
    leg: 'Zasada: szuflada = moduł, narzędzie = klasa (wielka litera, np. StandardScaler) albo funkcja (małe litery, np. train_test_split). Klasę tworzysz z nawiasami i uczysz przez .fit; funkcję po prostu wywołujesz. Brakujący import daje NameError: „name … is not defined”.',
  },
};
