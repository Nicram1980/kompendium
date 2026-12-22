// EN — napisy: Laboratorium → 🤖 Warsztat ML (js/lab-warsztat-ml.js).
// Format jak data/en/ui.js: teksty = dokładny napis PL (bez spacji na brzegach) → EN; wzorce = [wyrażenie regularne, zamiana].
// Dokłada się do window.EN_UI (ładowany po data/en/ui.js, przed js/jezyk.js). Kontrola: _dev/narzedzia/en/spojnosc.py
// AUTOGENEROWANE: _dev/narzedzia/en/partie/ui-lab-warsztat-ml.py
(function (d) { var U = window.EN_UI = window.EN_UI || { teksty: {}, wzorce: [] }; Object.assign(U.teksty, d.teksty); U.wzorce = (U.wzorce || []).concat(d.wzorce); })({
 "teksty": {
  "Warsztat ML": "ML playground",
  "Cały projekt uczenia maszynowego krok po kroku, w kolejności": "A whole machine learning project step by step, in the order of the",
  "mapy pracy": "work map",
  ": dane → podział → przygotowanie → model → ocena → strojenie. Wybierasz z rozwijanych list, parametry dokładasz do kroku, a „⇄ porównaj” pokazuje trening vs test dla każdej wartości. Wyniki liczy prawdziwy Python (scikit-learn) — dokładnie ten kod, który widzisz w zakładce „Kod”.": ": data → split → preparation → model → evaluation → tuning. You pick from drop-down lists, add parameters to a step, and \"⇄ compare\" shows training vs test for every value. Real Python (scikit-learn) computes the results — exactly the code you see in the \"Code\" tab.",
  "DANE — X (cechy) i y (cel)": "DATA — X (features) and y (target)",
  "guz: złośliwy (0) / łagodny (1) · 569 × 30": "tumor: malignant (0) / benign (1) · 569 × 30",
  "gatunek irysa (3 klasy) · 150 × 4": "iris species (3 classes) · 150 × 4",
  "odmiana wina (3 klasy) · 178 × 13": "wine variety (3 classes) · 178 × 13",
  "postęp cukrzycy za rok (liczba) · 442 × 10": "diabetes progression after one year (a number) · 442 × 10",
  "cyfra 0–9 z obrazka 8×8 · 1797 × 64": "digit 0–9 from an 8×8 image · 1797 × 64",
  "📅 sprzedaż w czasie": "📅 sales over time",
  "sprzedaż dzienna sklepu — 2 lata, wiersze po kolei w czasie (y = liczba) · 730 × 3": "daily sales of a shop — 2 years, rows in time order (y = a number) · 730 × 3",
  "▦ tabela z Piaskownicy": "▦ table from the Sandbox",
  "w Piaskownicy kliknij „🤖 Ucz model na tym”": "in the Sandbox, click \"🤖 Train a model on this\"",
  "y = kolumna celu": "y = target column",
  "cechy X": "features X",
  "wszystkie poza y": "all except y",
  "wszystkie kolumny": "all columns",
  "jedna kolumna: df[[\"kol\"]] (2D)": "one column: df[[\"col\"]] (2D)",
  "jedna kolumna: df[\"kol\"] (1D)": "one column: df[\"col\"] (1D)",
  "kolumna": "column",
  "usuń z X kolumnę": "drop a column from X",
  "(żadna)": "(none)",
  "rodzaj zadania": "task type",
  "auto: klasyfikacja": "auto: classification",
  "auto: regresja": "auto: regression",
  "klasyfikacja (kategorie)": "classification (categories)",
  "regresja (liczba)": "regression (a number)",
  "🗄 Mapa szuflad sklearn": "🗄 sklearn drawer map",
  "Python niedostępny": "Python not available",
  "wczytuję dane w Pythonie…": "loading the data in Python…",
  "✗ Nie udało się zbudować X i y:": "✗ Could not build X and y:",
  "tekst": "text",
  "braki (NaN)": "missing values (NaN)",
  "uwaga:": "note:",
  "to jedna kolumna jako Series — sklearn chce tabeli 2D": "this is one column as a Series — sklearn wants a 2D table",
  "wiersze bez y (celu) nie nadają się do nauki": "rows without y (the target) are no good for training",
  "UCZENIE Z y": "LEARNING WITH y",
  "BEZ y (nienadzorowane)": "WITHOUT y (unsupervised)",
  "KLASYFIKACJA": "CLASSIFICATION",
  "REGRESJA (y = liczba)": "REGRESSION (y = a number)",
  "DLA KAŻDEGO MODELU Z y": "FOR EVERY MODEL WITH y",
  "GRUPY (k-means)": "GROUPS (k-means)",
  "jest": "added",
  "nie dla tych danych": "not for this data",
  "tylko klasyfikacja": "classification only",
  "tylko regresja": "regression only",
  "Najpierw wybierz krok.": "Pick a step first.",
  "Ten krok nie ma dodatkowych parametrów.": "This step has no extra parameters.",
  "⇄ PORÓWNAJ: TRENING vs TEST DLA KAŻDEJ WARTOŚCI": "⇄ COMPARE: TRAINING vs TEST FOR EVERY VALUE",
  "Podział": "Split",
  "Przygotowanie": "Preparation",
  "Ocena": "Evaluation",
  "Strojenie": "Tuning",
  "Regresja liniowa": "Linear regression",
  "Regresja logistyczna": "Logistic regression",
  "kNN — k najbliższych sąsiadów": "kNN — k nearest neighbors",
  "Drzewo decyzyjne": "Decision tree",
  "Las losowy": "Random forest",
  "k-means (grupy)": "k-means (groups)",
  "PCA (mniej kolumn)": "PCA (fewer columns)",
  "Sieć MLP": "MLP network",
  "czy prosta ma wyraz wolny b": "whether the line has an intercept b",
  "siła kary: więcej = mniejsze współczynniki": "penalty strength: more = smaller coefficients",
  "siła kary: więcej = więcej współczynników równych 0": "penalty strength: more = more coefficients equal to 0",
  "odwrotność kary: mniej = prostszy model": "inverse of the penalty: less = simpler model",
  "ile kroków nauki (gradient) najwyżej": "at most how many training steps (gradient)",
  "\"balanced\" = rzadka klasa waży więcej": "\"balanced\" = the rare class weighs more",
  "ilu sąsiadów głosuje: mało = nerwowo, dużo = gładko": "how many neighbors vote: few = jumpy, many = smooth",
  "bliżsi sąsiedzi ważą więcej?": "do closer neighbors weigh more?",
  "ile pięter pytań: None = bez limitu (przeuczenie!)": "how many levels of questions: None = no limit (overfitting!)",
  "najmniej przykładów w liściu": "fewest samples in a leaf",
  "ile drzew głosuje": "how many trees vote",
  "głębokość każdego drzewa": "depth of each tree",
  "ile drzewek poprawia poprzednie (ograniczone do 50 — szybciej w przeglądarce)": "how many small trees fix the previous ones (limited to 50 — faster in the browser)",
  "jak mocno każde drzewko poprawia": "how strongly each small tree corrects",
  "głębokość drzewek": "depth of the small trees",
  "kara za błędy: więcej = ciaśniej do treningu": "penalty for errors: more = tighter fit to training",
  "kształt granicy": "shape of the boundary",
  "na ile grup podzielić": "how many groups to split into",
  "ile nowych kolumn (składowych) zostawić": "how many new columns (components) to keep",
  "neurony w warstwach ukrytych": "neurons in the hidden layers",
  "ile epok najwyżej (ograniczone — szybciej w przeglądarce)": "at most how many epochs (limited — faster in the browser)",
  "kara L2 na wagi": "L2 penalty on the weights",
  "podział trening / test": "train / test split",
  "Odkładasz część danych na bok (test) — model ich nie zobaczy w nauce. Tylko wynik na teście mówi, jak model poradzi sobie z nowymi danymi. Dane w czasie (wiersze po kolei): nie tasuj — shuffle=False, test = najnowsze wiersze.": "You put part of the data aside (test) — the model will not see it while training. Only the test score tells how the model will do on new data. Data over time (rows in order): do not shuffle — shuffle=False, test = the newest rows.",
  "jaka część danych idzie do testu": "what fraction of the data goes to the test set",
  "ziarno losowania — ten sam podział za każdym razem": "random seed — the same split every time",
  "te same proporcje klas w treningu i teście": "the same class proportions in training and test",
  "False = bez tasowania: test to OSTATNIE wiersze (dane w czasie — model nie podgląda przyszłości)": "False = no shuffling: the test set is the LAST rows (data over time — the model does not peek into the future)",
  "bez tasowania: test = ostatnie (najnowsze) wiersze": "no shuffling: test = the last (newest) rows",
  "stratify nie działa razem z shuffle=False — pominięte": "stratify does not work together with shuffle=False — skipped",
  "Skaluje każdą kolumnę: średnia 0, odchylenie 1. Dzięki temu kolumna w tysiącach nie „zagłusza” kolumny w ułamkach (ważne dla kNN, SVM, regresji logistycznej, sieci).": "Scales every column: mean 0, standard deviation 1. This way a column in thousands does not \"drown out\" a column in fractions (important for kNN, SVM, logistic regression, networks).",
  "Ściska każdą kolumnę do przedziału 0–1 (najmniejsza = 0, największa = 1).": "Squeezes every column into the range 0–1 (smallest = 0, largest = 1).",
  "OneHotEncoder (kolumny tekstowe)": "OneHotEncoder (text columns)",
  "Zamienia kolumnę z tekstem na kilka kolumn 0/1 — po jednej na każdą wartość (np. miasto_Kraków = 1 albo 0). Model liczy tylko na liczbach.": "Turns a text column into several 0/1 columns — one per value (e.g. city_London = 1 or 0). The model computes on numbers only.",
  "\"first\" = bez pierwszej kolumny (dla regresji liniowej)": "\"first\" = without the first column (for linear regression)",
  "w X nie ma kolumn tekstowych — OneHotEncoder nie ma tu nic do roboty": "X has no text columns — OneHotEncoder has nothing to do here",
  "SimpleImputer (braki)": "SimpleImputer (missing values)",
  "Uzupełnia braki (NaN) w kolumnach liczbowych — medianą, średnią albo najczęstszą wartością policzoną NA TRENINGU.": "Fills missing values (NaN) in numeric columns — with the median, the mean or the most frequent value computed ON TRAINING.",
  "czym uzupełnić braki": "what to fill missing values with",
  "ucz model (fit)": "train the model (fit)",
  "model.fit = nauka: model ogląda X_train i y_train i dopasowuje swoje liczby (współczynniki, progi drzewa, wagi sieci). Gradient i cała matematyka dzieją się tu, w środku fit.": "model.fit = training: the model looks at X_train and y_train and adjusts its numbers (coefficients, tree thresholds, network weights). The gradient and all the maths happen here, inside fit.",
  "accuracy jest dla klasyfikacji": "accuracy is for classification",
  "Jaka część przewidywań na teście jest trafna. Uwaga: przy rzadkiej klasie wysokie accuracy potrafi kłamać — porównaj z modelem bazowym.": "What fraction of the predictions on the test set is correct. Note: with a rare class a high accuracy can lie — compare with the baseline model.",
  "precision jest dla klasyfikacji": "precision is for classification",
  "Z tych, które model nazwał „pozytywnymi”, ile naprawdę nimi jest. Ważne, gdy fałszywy alarm kosztuje.": "Of those the model called \"positive\", how many really are. Important when a false alarm is costly.",
  "recall (czułość)": "recall (sensitivity)",
  "recall jest dla klasyfikacji": "recall is for classification",
  "Z prawdziwych „pozytywnych” — ilu model wyłapał. Ważne, gdy przeoczenie kosztuje (choroba, oszustwo).": "Of the real \"positives\" — how many the model caught. Important when a miss is costly (disease, fraud).",
  "F1 jest dla klasyfikacji": "F1 is for classification",
  "Jedna liczba łącząca precision i recall (średnia harmoniczna) — wysoka tylko wtedy, gdy obie są wysokie.": "One number combining precision and recall (harmonic mean) — high only when both are high.",
  "specyficzność": "specificity",
  "specyficzność jest dla klasyfikacji": "specificity is for classification",
  "Z prawdziwych „negatywnych” — ilu model słusznie uznał za negatywne (recall klasy negatywnej).": "Of the real \"negatives\" — how many the model rightly called negative (recall of the negative class).",
  "macierz pomyłek": "confusion matrix",
  "macierz pomyłek jest dla klasyfikacji": "the confusion matrix is for classification",
  "Tabela: wiersz = prawdziwa klasa, kolumna = to, co powiedział model. Na przekątnej trafienia, poza nią — pomyłki (widać, KTÓRE klasy się mylą).": "A table: row = true class, column = what the model said. Hits on the diagonal, mistakes off it (you can see WHICH classes get mixed up).",
  "MAE jest dla regresji (y = liczba)": "MAE is for regression (y = a number)",
  "Średnio o ile model się myli — w jednostkach y (np. punktów, złotych).": "How far off the model is on average — in units of y (e.g. points, dollars).",
  "RMSE jest dla regresji": "RMSE is for regression",
  "Jak MAE, ale duże pomyłki kosztują więcej (błędy są podnoszone do kwadratu). RMSE ≥ MAE; duża różnica = kilka dużych pomyłek.": "Like MAE, but big mistakes cost more (errors are squared). RMSE ≥ MAE; a big difference = a few big mistakes.",
  "R² jest dla regresji": "R² is for regression",
  "Jaką część zmienności y model wyjaśnia: 1 = idealnie, 0 = nie lepiej niż średnia, poniżej 0 = gorzej niż średnia.": "What share of the variation in y the model explains: 1 = perfect, 0 = no better than the mean, below 0 = worse than the mean.",
  "MAPE jest dla regresji": "MAPE is for regression",
  "Średni błąd w procentach prawdziwej wartości. Pułapka: gdy y bywa bliskie 0, MAPE wybucha.": "Mean error as a percentage of the true value. Pitfall: when y can be close to 0, MAPE blows up.",
  "walidacja krzyżowa": "cross-validation",
  "cross_val_score liczymy dla modeli z y": "cross_val_score is computed for models with y",
  "Trening dzielony na cv części; model uczy się cv razy, za każdym razem sprawdzany na innej części. Średnia jest pewniejsza niż jeden podział, a rozrzut mówi, jak bardzo wynik zależy od losowania.": "Training is split into cv parts; the model trains cv times, each time checked on a different part. The mean is more reliable than one split, and the spread tells how much the score depends on chance.",
  "na ile części podzielić trening": "how many parts to split training into",
  "zwykłe części (domyślnie)": "plain parts (default)",
  "jak dzielić: kolejne części, potasowane, albo „po kolei w czasie” (walidacja zawsze PÓŹNIEJ niż nauka)": "how to split: consecutive parts, shuffled, or \"in time order\" (validation always LATER than training)",
  "model bazowy (Dummy)": "baseline model (Dummy)",
  "model bazowy porównujemy dla modeli z y": "the baseline model is compared for models with y",
  "Głupi model, który nie patrzy na X: zawsze najczęstsza klasa albo średnia. Twój model musi być od niego wyraźnie lepszy — inaczej niczego się nie nauczył.": "A dumb model that does not look at X: always the most frequent class or the mean. Your model must be clearly better — otherwise it learned nothing.",
  "jak zgaduje": "how it guesses",
  "silhouette jest dla grup (k-means)": "silhouette is for groups (k-means)",
  "Czy grupy są zwarte i od siebie oddalone: blisko 1 = wyraźne grupy, blisko 0 = grupy na siebie nachodzą.": "Whether the groups are compact and far apart: close to 1 = clear groups, close to 0 = groups overlap.",
  "zgodność z prawdziwymi klasami (ARI)": "agreement with the true classes (ARI)",
  "ARI liczymy dla grup (k-means)": "ARI is computed for groups (k-means)",
  "ARI wymaga y z klasami": "ARI needs y with classes",
  "Na ile grupy znalezione bez y pokrywają się z prawdziwymi klasami: 1 = idealnie, 0 = jak losowo. Numer grupy to NIE numer klasy.": "How well the groups found without y match the true classes: 1 = perfectly, 0 = like random. A group number is NOT a class number.",
  "gradient własnym wzorem": "gradient with your own formula",
  "spadek gradientu (wzór + biblioteka)": "gradient descent (formula + library)",
  "gradient MSE liczymy dla regresji (y = liczba)": "the MSE gradient is computed for regression (y = a number)",
  "Spadek gradientu napisany samemu (NumPy): kilka kroków w dół „miski błędu” MSE. sklearn tylko MIERZY błąd (mean_squared_error) — liczby muszą wyjść te same. Gradient liczy wzór; modele sklearn liczą gradient same, w środku fit.": "Gradient descent written by hand (NumPy): a few steps down the MSE \"error bowl\". sklearn only MEASURES the error (mean_squared_error) — the numbers must come out the same. The formula computes the gradient; sklearn models compute the gradient themselves, inside fit.",
  "learning rate — długość kroku": "learning rate — step length",
  "ile kroków": "how many steps",
  "GridSearchCV (siatka)": "GridSearchCV (grid)",
  "strojenie z cv liczymy dla modeli z y": "tuning with cv is done for models with y",
  "Sprawdza każdą kombinację wartości z siatki walidacją krzyżową NA TRENINGU i wybiera najlepszą. Test zostaje nietknięty do końca.": "Checks every combination of grid values with cross-validation ON TRAINING and picks the best. The test set stays untouched until the end.",
  "validation curve liczymy dla modeli z y": "the validation curve is computed for models with y",
  "Jeden parametr, kilka wartości: wynik na treningu i na walidacji. Gdzie trening rośnie, a walidacja spada — tam zaczyna się przeuczenie.": "One parameter, several values: the score on training and on validation. Where training goes up and validation goes down — that is where overfitting starts.",
  "binary = jedna klasa pozytywna; macro = średnia po klasach": "binary = one positive class; macro = mean over classes",
  "która klasa jest „pozytywna”": "which class is \"positive\"",
  "która klasa jest „negatywna”": "which class is \"negative\"",
  "który parametr modelu stroić": "which model parameter to tune",
  "wartości po przecinku (tekst w cudzysłowie)": "values separated by commas (text in quotes)",
  "drugi parametr (siatka = każda para)": "second parameter (grid = every pair)",
  "wartości drugiego parametru": "values of the second parameter",
  "ile części walidacji (3 = szybciej)": "how many validation parts (3 = faster)",
  "sam parametr": "parameter only",
  "jak zapisać klucz siatki w Pipeline (sprawdź błąd)": "how to write the grid key in a Pipeline (see the error)",
  "który parametr": "which parameter",
  "wartości po przecinku": "values separated by commas",
  "ile części walidacji": "how many validation parts",
  "nieznany model": "unknown model",
  "jest do klasyfikacji (kategorie), a y to liczba — wybierz model regresji albo zmień „rodzaj zadania”": "is for classification (categories), but y is a number — pick a regression model or change the \"task type\"",
  "jest do regresji (liczba), a y to kategorie — wybierz model klasyfikacji": "is for regression (a number), but y is categories — pick a classification model",
  "najpierw wybierz pasujący model (Model ▾)": "pick a matching model first (Model ▾)",
  "krok Model jest wyłączony": "the Model step is turned off",
  "wyłączony": "turned off",
  "pominięty": "skipped",
  "dane: X = cechy (tabela), y = cel (to, co przewidujemy)": "data: X = features (a table), y = target (what we predict)",
  "brak tabeli z Piaskownicy": "no table from the Sandbox",
  "wynik kroków": "result of the steps",
  "jedna kolumna, ale nadal tabela (2D)": "one column, but still a table (2D)",
  "jedna kolumna jako Series (1D)": "one column as a Series (1D)",
  "dane w czasie: 2 lata sprzedaży dziennej — wiersze ułożone po kolei (dzień 0, 1, 2, …)": "data over time: 2 years of daily sales — rows in order (day 0, 1, 2, …)",
  "trend + weekend + pogoda": "trend + weekend + weather",
  "trening:": "training:",
  "| test:": "| test:",
  "przy wielu klasach: każda klasa „kontra reszta”, potem średnia": "with many classes: each class \"versus the rest\", then the mean",
  "specyficzność:": "specificity:",
  "specyficzność (średnia po klasach):": "specificity (mean over classes):",
  "recall klasy NEGATYWNEJ": "recall of the NEGATIVE class",
  "sklearn tylko MIERZY błąd (mean_squared_error); gradient liczymy sami, wzorem.": "sklearn only MEASURES the error (mean_squared_error); we compute the gradient ourselves, with a formula.",
  "(Modele sklearn liczą gradient same — w środku fit.)": "(sklearn models compute the gradient themselves — inside fit.)",
  "błąd — własnym wzorem": "error — with your own formula",
  "ten sam błąd — z biblioteki": "the same error — from the library",
  "MSE wzorem:": "MSE by formula:",
  "gradient MSE po w": "MSE gradient with respect to w",
  "gradient MSE po b": "MSE gradient with respect to b",
  "cechy po przygotowaniu": "features after preparation",
  "dno „miski” (LinearRegression):": "bottom of the \"bowl\" (LinearRegression):",
  "najlepsze parametry:": "best parameters:",
  "wynik walidacji (CV):": "validation score (CV):",
  "→ trening:": "→ training:",
  "| walidacja:": "| validation:",
  "kolumny liczbowe przechodzą bez zmian": "numeric columns pass through unchanged",
  "(brak pasującego modelu)": "(no matching model)",
  "wchodzi do Pipeline w kroku „Model” (make_pipeline)": "goes into the Pipeline in the \"Model\" step (make_pipeline)",
  "bez y: k-means sam szuka grup": "no y: k-means looks for groups on its own",
  "ile punktów w każdej grupie (trening):": "how many points in each group (training):",
  "bez y": "no y",
  "ile zmienności zachowuje każda składowa:": "how much variation each component keeps:",
  "przewidywania na teście (raz, dalej korzystamy z y_pred)": "predictions on the test set (once, later steps reuse y_pred)",
  "ile zmienności zachowały składowe": "how much variation the components kept",
  "test po przygotowaniu (jak widzi go k-means)": "test after preparation (as k-means sees it)",
  "silhouette (test):": "silhouette (test):",
  "ARI (grupy vs prawdziwe klasy):": "ARI (groups vs true classes):",
  "→ średnio": "→ mean",
  "gradientu sklearn tu nie liczy —": "sklearn does not compute the gradient here —",
  "modele liczą go same w fit": "models compute it themselves in fit",
  "Ocena (pierwsza miara z y_pred)": "Evaluation (the first metric with y_pred)",
  "dane": "data",
  "ZASTOSOWANE KROKI": "APPLIED STEPS",
  "Klik = pokaż krok · ☐ = wyłącz · ✕ = usuń. Kroki ustawiają się same w kolejności mapy pracy.": "Click = show the step · ☐ = turn off · ✕ = remove. Steps line up by themselves in the work map order.",
  "Wybierz kroki z rozwijanych list.": "Pick steps from the drop-down lists.",
  "przyg.": "prep",
  "podział": "split",
  "ocena": "evaluation",
  "strojenie": "tuning",
  "usuń krok": "remove the step",
  "WYNIK": "RESULT",
  "✕ usuń parametr": "✕ remove the parameter",
  "⇄ porównaj": "⇄ compare",
  "nie dla tego y": "not for this y",
  "mapa pracy: krok": "work map: step",
  "karta": "card",
  "hasło": "entry",
  "Przygotowanie i model składają się w jeden Pipeline (make_pipeline): fit uczy po kolei każdy krok tylko na treningu, a predict przepuszcza nowe dane przez te same kroki — bez wycieku informacji z testu.": "Preparation and the model join into one Pipeline (make_pipeline): fit trains each step in turn on training data only, and predict passes new data through the same steps — no information leaks from the test set.",
  "Wynik": "Result",
  "⇄ Porównaj: trening vs test": "⇄ Compare: training vs test",
  "Kod": "Code",
  "porównanie działa dla parametrów kroku Model": "comparison works for the parameters of the Model step",
  "⏳ ładuję Pythona…": "⏳ loading Python…",
  "⚠ Python niedostępny": "⚠ Python not available",
  "⏳ liczę w Pythonie (scikit-learn)…": "⏳ computing in Python (scikit-learn)…",
  "🐍 policzone w Pythonie": "🐍 computed in Python",
  "Python (Pyodide) nie jest dostępny": "Python (Pyodide) is not available",
  ". Kod w zakładce „Kod” możesz skopiować i uruchomić u siebie.": ". You can copy the code from the \"Code\" tab and run it on your computer.",
  "Wybierz krok z listy po lewej albo dodaj nowy z rozwijanych list.": "Pick a step from the list on the left or add a new one from the drop-down lists.",
  "Krok wyłączony — w kodzie jest zakomentowany i się nie wykonuje. Zobacz, co dzieje się z kolejnymi krokami.": "Step turned off — it is commented out in the code and does not run. See what happens to the next steps.",
  "Ten krok jest pominięty:": "This step is skipped:",
  ". W kodzie jest zakomentowany.": ". It is commented out in the code.",
  "Ten krok się nie policzył, bo nie udało się zbudować X i y — zobacz błąd w karcie „Dane” na górze.": "This step was not computed because X and y could not be built — see the error in the \"Data\" card at the top.",
  "⏳ liczę w Pythonie…": "⏳ computing in Python…",
  "✗ Python przerwał ten krok:": "✗ Python stopped this step:",
  "WYDRUK TEGO KROKU (print)": "OUTPUT OF THIS STEP (print)",
  "wierszy w treningu": "rows in training",
  "wierszy w teście": "rows in test",
  "y w treningu": "y in training",
  "y w teście": "y in test",
  "proporcje klas": "class proportions",
  "stratify=y: proporcje klas w obu częściach są (prawie) takie same.": "stratify=y: the class proportions in both parts are (almost) the same.",
  "Bez stratify proporcje klas w treningu i teście mogą się różnić — dodaj stratify (🎚 Parametry).": "Without stratify the class proportions in training and test can differ — add stratify (🎚 Parameters).",
  "Podgląd danych po przygotowaniu pojawi się, gdy model się nauczy (fit) — przygotowanie uczy się razem z modelem, tylko na treningu.": "The preview of the prepared data will appear once the model is trained (fit) — preparation learns together with the model, on training data only.",
  "X_train PO PRZYGOTOWANIU": "X_train AFTER PREPARATION",
  "(całe przygotowanie: ColumnTransformer)": "(the whole preparation: ColumnTransformer)",
  "(do tego kroku włącznie)": "(up to and including this step)",
  "średnie kolumn:": "column means:",
  "odchylenia:": "standard deviations:",
  "PIPELINE = KROKI PO KOLEI": "PIPELINE = STEPS IN ORDER",
  "⚠ Trening wyraźnie lepszy od testu (różnica": "⚠ Training clearly better than test (difference",
  ") — model zapamiętał trening (przeuczenie). Uprość model (np. max_depth, większe alpha / mniejsze C) — sprawdź „⇄ porównaj” w kroku Model.": ") — the model memorized the training data (overfitting). Simplify the model (e.g. max_depth, larger alpha / smaller C) — check \"⇄ compare\" in the Model step.",
  "Trening i test są blisko siebie (różnica": "Training and test are close to each other (difference",
  ") — model nie „wkuł” treningu na pamięć.": ") — the model did not learn the training data by heart.",
  "y_test (prawda)": "y_test (truth)",
  "pierwsze 8 przykładów z testu": "first 8 samples from the test set",
  ". Numer grupy to tylko etykieta (nie klasa).": ". A group number is just a label (not a class).",
  "zmienności X.": "of the variation in X.",
  "prawda ↓ / model →": "truth ↓ / model →",
  "Na przekątnej (zielone) trafienia, poza nią (czerwone) pomyłki: wiersz = prawdziwa klasa, kolumna = odpowiedź modelu.": "Hits on the diagonal (green), mistakes off it (red): row = true class, column = the model's answer.",
  "Średnio": "Mean",
  "Duży rozrzut — wynik mocno zależy od tego, które wiersze trafią do walidacji.": "Large spread — the score depends strongly on which rows end up in validation.",
  "Mały rozrzut — wynik stabilny.": "Small spread — the score is stable.",
  "✓ TimeSeriesSplit: każda część walidacji leży PÓŹNIEJ niż dane, na których model się uczył — tak jak w prawdziwej prognozie. Wyniki kolejnych części pokazują, jak model radzi sobie coraz dalej w czasie.": "✓ TimeSeriesSplit: every validation part lies LATER than the data the model trained on — just like in a real forecast. The scores of the next parts show how the model does further and further in time.",
  "⚠ Dane w czasie, a ten podział sprawdza model także na dniach SPRZED tych, na których się uczył (uczy się z przyszłości). Wynik bywa zawyżony — wybierz schemat TimeSeriesSplit (🎚 Parametry) i porównaj.": "⚠ Data over time, but this split also checks the model on days BEFORE the ones it trained on (it learns from the future). The score can be inflated — pick the TimeSeriesSplit scheme (🎚 Parameters) and compare.",
  "model bazowy (test)": "baseline model (test)",
  "Twój model (test)": "your model (test)",
  "⚠ Twój model jest prawie tak dobry jak zgadywanie bez patrzenia na X — niczego ważnego się nie nauczył.": "⚠ Your model is almost as good as guessing without looking at X — it learned nothing important.",
  "✓ Twój model jest lepszy od modelu bazowego o": "✓ Your model beats the baseline model by",
  "— nauczył się czegoś z X.": "— it learned something from X.",
  "WZÓR (NumPy) — gradient i błąd liczysz sam": "FORMULA (NumPy) — you compute the gradient and the error yourself",
  "BIBLIOTEKA (sklearn) — tylko mierzy błąd": "LIBRARY (sklearn) — only measures the error",
  "krok": "step",
  "MSE wzorem": "MSE by formula",
  "✓ równe": "✓ equal",
  "dno": "bottom",
  "✓ W każdym kroku wzór i sklearn dają TEN SAM błąd.": "✓ In every step the formula and sklearn give THE SAME error.",
  "⚠ Błąd ROŚNIE — krok (eta) jest za duży albo cechy nie są skalowane. Zmniejsz eta albo dodaj StandardScaler.": "⚠ The error GROWS — the step (eta) is too big or the features are not scaled. Lower eta or add StandardScaler.",
  "Błąd maleje z kroku na krok — idziemy w dół „miski”. Im więcej kroków, tym bliżej dna (LinearRegression liczy dno od razu, wzorem).": "The error drops from step to step — we are going down the \"bowl\". The more steps, the closer to the bottom (LinearRegression computes the bottom at once, with a formula).",
  "najlepszy wynik walidacji (CV)": "best validation score (CV)",
  "najlepszy model na teście": "best model on the test set",
  "Najlepsze:": "Best:",
  "kombinacja (bez nazwy kroku)": "combination (without the step name)",
  "średnio (CV)": "mean (CV)",
  "miejsce": "rank",
  "Każda kombinacja uczona cv razy na częściach treningu.": "Each combination is trained cv times on parts of the training data.",
  "Wyniki prawie równe — ten parametr niewiele tu zmienia.": "Scores almost equal — this parameter changes little here.",
  "trening": "training",
  "walidacja": "validation",
  "różnica": "difference",
  "★ najlepszy test": "★ best test",
  "★ najlepsza walidacja": "★ best validation",
  "⚠ przeuczenie": "⚠ overfitting",
  "⚠ niedouczenie": "⚠ underfitting",
  "✗ błąd": "✗ error",
  "Ten sam podział i to samo przygotowanie — model uczony osobno dla każdej wartości parametru (liczy Python).": "The same split and the same preparation — the model is trained separately for each parameter value (Python computes it).",
  "Miara: silhouette na treningu i teście.": "Metric: silhouette on training and test.",
  "Miara: ile zmienności zachowały składowe (trening).": "Metric: how much variation the components kept (training).",
  "Miara: model.score —": "Metric: model.score —",
  "Krok Model się nie wykonuje — nie ma czego porównać.": "The Model step does not run — there is nothing to compare.",
  "Wybierz parametr powyżej.": "Pick a parameter above.",
  "⏳ liczę warianty w Pythonie…": "⏳ computing the variants in Python…",
  "(ten model uczy się dłużej)": "(this model takes longer to train)",
  "✗ Dane albo podział się nie udały:": "✗ The data or the split failed:",
  "kod każdego wariantu (to wykonuje Python)": "code of each variant (this is what Python runs)",
  "KOD CAŁOŚCI — importy dopisują się same": "FULL CODE — imports are added automatically",
  "↺ Wróć do kroków": "↺ Back to the steps",
  "✎ Edytuj sam": "✎ Edit it yourself",
  "⧉ Kopiuj": "⧉ Copy",
  "✓ Skopiowano": "✓ Copied",
  "Spróbuj np. usunąć jedną linię importu i uruchomić — zobaczysz, jak wygląda brakujący import.": "Try e.g. deleting one import line and running — you will see what a missing import looks like.",
  "⏳ uruchamiam…": "⏳ running…",
  "WYDRUK PYTHONA": "PYTHON OUTPUT",
  "✗ Błąd:": "✗ Error:",
  "WYDRUK PYTHONA (print) — z Pythona": "PYTHON OUTPUT (print) — from Python",
  "Mapa szuflad jest w przewodniku ML (Kompendium → Uczenie maszynowe).": "The drawer map is in the ML guide (Compendium → Machine learning).",
  "🗄 MAPA SZUFLAD SKLEARN — gdzie co leży (podświetlone = używane w Twoim kodzie)": "🗄 SKLEARN DRAWER MAP — where things live (highlighted = used in your code)",
  "✕ zamknij": "✕ close",
  "oryginalny komunikat Pythona": "original Python message",
  "oryginał": "original",
  "Model jeszcze się nie nauczył — przed predict / score / transform musi być model.fit(X_train, y_train). Czy krok „ucz model (fit)” jest wyłączony?": "The model has not been trained yet — model.fit(X_train, y_train) must come before predict / score / transform. Is the \"train the model (fit)\" step turned off?",
  "sklearn chce TABELI cech (2D: wiersze × kolumny), a dostał jedną kolumnę jako Series / tablicę 1D. Użyj podwójnych nawiasów: df[[\"kolumna\"]] (zostaje tabelą) albo tablica.reshape(-1, 1).": "sklearn wants a TABLE of features (2D: rows × columns), but got one column as a Series / 1D array. Use double brackets: df[[\"column\"]] (stays a table) or array.reshape(-1, 1).",
  "Nieznany klucz „": "Unknown key \"",
  "” w siatce. W Pipeline parametr modelu zapisuje się z nazwą kroku i DWOMA podkreśleniami, np. „": "\" in the grid. In a Pipeline you write a model parameter with the step name and TWO underscores, e.g. \"",
  "”. Wszystkie dozwolone klucze: model.get_params().keys().": "\". All allowed keys: model.get_params().keys().",
  "W cechach X jest tekst (": "The features X contain text (",
  ") — model liczy tylko na liczbach. Dodaj Przygotowanie → OneHotEncoder (zamieni tekst na kolumny 0/1) albo usuń tę kolumnę z X.": ") — the model computes on numbers only. Add Preparation → OneHotEncoder (turns text into 0/1 columns) or drop that column from X.",
  "W cechach X są braki (NaN), a ten model ich nie przyjmuje. Dodaj Przygotowanie → SimpleImputer (uzupełni braki wartością policzoną na treningu) albo usuń wiersze z brakami.": "The features X have missing values (NaN), and this model does not accept them. Add Preparation → SimpleImputer (fills them with a value computed on training) or drop the rows with missing values.",
  "W y (celu) są braki — model nie nauczy się na wierszach bez odpowiedzi. Usuń je: df.dropna(subset=[\"y\"]).": "y (the target) has missing values — the model cannot learn from rows without an answer. Drop them: df.dropna(subset=[\"y\"]).",
  "Klasyfikator dostał y z ułamkami (liczba ciągła), a klasyfikacja przewiduje KATEGORIE. Wybierz model regresji (rodzaj zadania: regresja) albo zamień y na przedziały (pd.cut).": "The classifier got y with fractions (a continuous number), but classification predicts CATEGORIES. Pick a regression model (task type: regression) or turn y into bins (pd.cut).",
  "stratify=y wymaga co najmniej 2 przykładów każdej klasy (jeden do treningu, jeden do testu), a najrzadsza klasa ma tylko": "stratify=y needs at least 2 samples of every class (one for training, one for test), but the rarest class has only",
  ". Usuń stratify (w 🎚 Parametry), połącz rzadkie klasy albo dołóż danych.": ". Remove stratify (in 🎚 Parameters), merge rare classes or add more data.",
  "Walidacja krzyżowa cv=": "Cross-validation cv=",
  "chce w każdej części przykładów każdej klasy, a najrzadsza klasa ma ich mniej niż": "wants samples of every class in each part, but the rarest class has fewer than",
  ". Zmniejsz cv albo dołóż danych.": ". Lower cv or add more data.",
  "to więcej części, niż jest wierszy w treningu (": "is more parts than there are rows in training (",
  ") — każda część musi mieć choć jeden wiersz. Zmniejsz cv (np. 3) albo dołóż danych.": ") — each part needs at least one row. Lower cv (e.g. 3) or add more data.",
  "Model nie ma wyuczonych liczb (": "The model has no learned numbers (",
  ") — nauka (fit) zakończyła się błędem albo jej nie było. Najpierw popraw błąd w kroku „ucz model (fit)”.": ") — training (fit) failed or did not happen. First fix the error in the \"train the model (fit)\" step.",
  "— takiej klasy nie ma w y. Wskaż, która klasa jest „pozytywna” (parametr pos_label).": "— there is no such class in y. Say which class is \"positive\" (the pos_label parameter).",
  "Brakuje importu:": "Missing import:",
  "— dopisz go na górze kodu.": "— add it at the top of the code.",
  "Błąd składni — sprawdź wartości wpisane w polu (np. siatka: liczby po przecinku, tekst w cudzysłowie, None wielką literą).": "Syntax error — check the values typed in the field (e.g. grid: numbers separated by commas, text in quotes, None with a capital letter).",
  "Za mało przykładów na tyle grup — zmniejsz n_clusters.": "Too few samples for that many groups — lower n_clusters.",
  "n_components nie może być większe niż liczba kolumn X (ani liczba wierszy) — zmniejsz je.": "n_components cannot be larger than the number of columns of X (or the number of rows) — lower it.",
  "silhouette potrzebuje co najmniej 2 różnych grup w danych testowych.": "silhouette needs at least 2 different groups in the test data.",
  "Nie ma kolumny (albo klucza)": "There is no column (or key)",
  "sklearn nie przyjął danych albo parametru (ValueError) — szczegóły w oryginalnym komunikacie.": "sklearn did not accept the data or a parameter (ValueError) — details in the original message.",
  "Python zgłosił błąd": "Python raised the error",
  "Model nie doszedł do końca nauki w max_iter krokach (ConvergenceWarning) — wynik może być słabszy, niż mógłby. Najczęściej pomaga skalowanie (Przygotowanie → StandardScaler), a gdy już jest — większe max_iter.": "The model did not finish training within max_iter steps (ConvergenceWarning) — the score may be weaker than it could be. Scaling usually helps (Preparation → StandardScaler), and if it is already there — a larger max_iter.",
  "Model ani razu nie przewidział którejś klasy (albo jej nie ma w teście) — miara dzieli 0 przez 0 i sklearn wpisał 0. Zobacz macierz pomyłek.": "The model never predicted some class (or it is not in the test set) — the metric divides 0 by 0 and sklearn wrote 0. See the confusion matrix.",
  "Najrzadsza klasa ma mniej przykładów niż części walidacji (cv) — w niektórych częściach jej zabraknie, wynik jest mniej pewny. Zmniejsz cv albo dołóż danych.": "The rarest class has fewer samples than validation parts (cv) — some parts will lack it, so the score is less reliable. Lower cv or add more data.",
  "Prawie każda wartość y jest inna — to raczej regresja (liczba), nie klasyfikacja.": "Almost every value of y is different — this is rather regression (a number), not classification.",
  "Część uczeń w walidacji krzyżowej zakończyła się błędem — szczegóły w oryginale.": "Some training runs in cross-validation failed — details in the original.",
  "Python ostrzega (": "Python warns (",
  "Python (Pyodide) nie wystartował": "Python (Pyodide) did not start",
  "precision i recall są oba wysokie.": "precision and recall are both high.",
  "nieźle, ale jedna z miar (precision albo recall) odstaje — zobacz je osobno.": "not bad, but one of the metrics (precision or recall) lags behind — look at them separately.",
  "słabo: model albo dużo przeocza, albo często fałszywie alarmuje.": "weak: the model either misses a lot or often raises false alarms.",
  "% alarmów modelu (przewidział „pozytywną”) było trafnych.": "% of the model's alarms (it predicted \"positive\") were right.",
  "Z prawdziwych „negatywnych” model słusznie rozpoznał": "Of the real \"negatives\" the model rightly recognized",
  "Typowa pomyłka z „karą” za duże błędy:": "Typical mistake with a \"penalty\" for big errors:",
  ". Porównaj z MAE: im większa różnica, tym więcej dużych pomyłek.": ". Compare with MAE: the bigger the difference, the more big mistakes.",
  ": model wyjaśnia większość zmienności y.": ": the model explains most of the variation in y.",
  ": model coś łapie, ale dużo zmienności zostaje niewyjaśnione.": ": the model catches something, but a lot of variation stays unexplained.",
  ": niewiele lepiej niż przewidywanie zawsze średniej.": ": barely better than always predicting the mean.",
  "R² < 0: model jest GORSZY niż przewidywanie zawsze średniej.": "R² < 0: the model is WORSE than always predicting the mean.",
  "Średnio myli się o": "On average it is off by",
  "% prawdziwej wartości.": "% of the true value.",
  "⚠ W y_test są zera (": "⚠ y_test contains zeros (",
  ") — MAPE jest wtedy bez sensu.": ") — MAPE makes no sense then.",
  "Grupy są wyraźne i dobrze oddzielone.": "The groups are clear and well separated.",
  "Grupy są, ale częściowo na siebie nachodzą.": "There are groups, but they partly overlap.",
  "Grupy prawie się nie różnią — może zła liczba grup albo brak skalowania.": "The groups hardly differ — maybe a wrong number of groups or no scaling.",
  "Grupy znalezione bez y prawie pokrywają się z prawdziwymi klasami.": "The groups found without y almost match the true classes.",
  "Częściowa zgodność z klasami.": "Partial agreement with the classes.",
  "Grupy mają niewiele wspólnego z prawdziwymi klasami — k-means szuka podobieństwa w X, nie klas.": "The groups have little in common with the true classes — k-means looks for similarity in X, not for classes."
 },
 "wzorce": [
  [
   "^pierwsze 5 wierszy( · pokazane 10 z (\\d+) kolumn)?",
   "first 5 rows$1"
  ],
  [
   " · pokazane 10 z (\\d+) kolumn",
   " · showing 10 of $1 columns"
  ],
  [
   "^ w: ",
   " in: "
  ],
  [
   "(\\d+) wartości · klasyfikacja",
   "$1 values · classification"
  ],
  [
   "(\\d+) wartości · regresja",
   "$1 values · regression"
  ],
  [
   "values · (classification|regression) \\(wybrane\\)$",
   "values · $1 (chosen)"
  ],
  [
   "^… i jeszcze (\\d+) klas$",
   "… and $1 more classes"
  ],
  [
   "^rozkład klas — (\\d+) różnych$",
   "class distribution — $1 different"
  ],
  [
   "^(\\d+) różnych wartości(, z ułamkami)? — liczba do przewidzenia$",
   "$1 different values$2 — a number to predict"
  ],
  [
   ", z ułamkami — a number",
   ", with fractions — a number"
  ],
  [
   "^(\\s*)· średnio(\\s*)$",
   "$1· mean$2"
  ],
  [
   "^(\\d) · Podział ▾$",
   "$1 · Split ▾"
  ],
  [
   "^(\\d) · Przygotowanie ▾$",
   "$1 · Preparation ▾"
  ],
  [
   "^(\\d) · Model ▾$",
   "$1 · Model ▾"
  ],
  [
   "^(\\d) · Ocena ▾$",
   "$1 · Evaluation ▾"
  ],
  [
   "^(\\d) · Strojenie ▾$",
   "$1 · Tuning ▾"
  ],
  [
   "^🎚 Parametry kroku (\\d+) ▾$",
   "🎚 Parameters of step $1 ▾"
  ],
  [
   "^🎚 Parametry\\s+▾$",
   "🎚 Parameters ▾"
  ],
  [
   "^DOŁÓŻ DO KROKU „([^”]*)”$",
   "ADD TO STEP \"$1\""
  ],
  [
   "^włącz krok (\\d+)$",
   "turn on step $1"
  ],
  [
   "^pominięty: ",
   "skipped: "
  ],
  [
   "^✗ błąd Pythona: ",
   "✗ Python error: "
  ],
  [
   "^⚠ (\\d+) ostrzeżenie\\(a\\)$",
   "⚠ $1 warning(s)"
  ],
  [
   "^po błędzie w kroku (\\d+)$",
   "after the error in step $1"
  ],
  [
   "^KROK (\\d+): ",
   "STEP $1: "
  ],
  [
   "^Dodatkowe parametry: (.*) — w liście „🎚 Parametry”\\.$",
   "Extra parameters: $1 — in the \"🎚 Parameters\" list."
  ],
  [
   "^⚠ (\\d+) ostrzeżenie Pythona ([▴▾])$",
   "⚠ $1 Python warning $2"
  ],
  [
   "^⚠ (\\d+) ostrzeże(nia|ń) Pythona ([▴▾])$",
   "⚠ $1 Python warnings $3"
  ],
  [
   "^średnio (\\S+) \\(min (\\S+), max (\\S+)\\)$",
   "mean $1 (min $2, max $3)"
  ],
  [
   "^· braków: (\\d+)$",
   "· missing: $1"
  ],
  [
   " · braków: (\\d+)",
   " · missing: $1"
  ],
  [
   "^Nazwy kroków \\(małymi literami\\) przydają się w siatce GridSearchCV: „(.*)__parametr”\\.$",
   "Step names (in lowercase) are handy in a GridSearchCV grid: \"$1__parameter\"."
  ],
  [
   "^(accuracy|R²) na treningu$",
   "$1 on training"
  ],
  [
   "^(accuracy|R²) na teście$",
   "$1 on test"
  ],
  [
   "^k-means podzielił trening na (\\d+) grup\\(y\\): ",
   "k-means split the training data into $1 group(s): "
  ],
  [
   "grupa (\\d+) — (\\d+)",
   "group $1 — $2"
  ],
  [
   "^Składowe zachowują ",
   "The components keep "
  ],
  [
   "^część (\\d+)$",
   "part $1"
  ],
  [
   "^(\\s*)± (\\S+) \\(odchylenie\\)\\. ",
   "$1± $2 (standard deviation). "
  ],
  [
   "^\\(w siatce z nazwą kroku: (.*)\\)$",
   "(in the grid with the step name: $1)"
  ],
  [
   " (\\d+) kombinacji × cv=(\\d+) = (\\d+) uczeń \\(plus jedno końcowe na całym treningu\\)\\.",
   " $1 combinations × cv=$2 = $3 training runs (plus one final run on all the training data)."
  ],
  [
   "^★ = najwyższy wynik na (teście|walidacji)\\. „⚠ przeuczenie” = trening lepszy od (testu|walidacji) o więcej niż 0,1 \\(reguła kciuka\\); „⚠ niedouczenie” = oba wyniki wyraźnie słabsze od najlepszego\\.$",
   "★ = the highest score on $1. \"⚠ overfitting\" = training better than $2 by more than 0.1 (rule of thumb); \"⚠ underfitting\" = both scores clearly weaker than the best."
  ],
  [
   "^★ = the highest score on teście\\.",
   "★ = the highest score on test."
  ],
  [
   "^★ = the highest score on walidacji\\.",
   "★ = the highest score on validation."
  ],
  [
   "than testu by more",
   "than test by more"
  ],
  [
   "than walidacji by more",
   "than validation by more"
  ],
  [
   "^Model trafia w (\\d+)% przykładów testu\\. ",
   "The model gets $1% of the test samples right. "
  ],
  [
   "Najczęstsza klasa to (\\d+)% danych — tyle dałoby zgadywanie „zawsze ta sama” \\(dodaj „model bazowy”, żeby to sprawdzić\\)\\.",
   "The most frequent class is $1% of the data — that is what guessing \"always the same\" would give (add the \"baseline model\" to check it)."
  ],
  [
   "^Model wyłapał (\\d+)% prawdziwych „pozytywnych”\\.$",
   "The model caught $1% of the real \"positives\"."
  ],
  [
   "^Średnio model myli się o (\\S+) \\(w jednostkach y\\)( — przy średniej \\|y\\| = (\\S+) to ok\\. (\\d+)%)?\\.$",
   "On average the model is off by $1 (in units of y)$2."
  ],
  [
   " — przy średniej \\|y\\| = (\\S+) to ok\\. (\\d+)%",
   " — with a mean |y| = $1 that is about $2%"
  ],
  [
   "^Nie ma zmiennej (\\w+) — powstaje w kroku „([^”]*)”, który jest wyłączony albo zakończył się błędem\\.$",
   "There is no variable $1 — it is created in the \"$2\" step, which is turned off or failed."
  ],
  [
   "^Nie ma zmiennej (\\w+)\\.$",
   "There is no variable $1."
  ],
  [
   "^model bazowy \\((\\w+), (\\w+)\\) na teście:",
   "baseline model ($1, $2) on the test set:"
  ],
  [
   "^model\\.score \\((accuracy|R²)\\) — trening:",
   "model.score ($1) — training:"
  ],
  [
   "^tabela z Piaskownicy \\((.*)\\)$",
   "table from the Sandbox ($1)"
  ],
  [
   "^tabela z Piaskownicy$",
   "table from the Sandbox"
  ],
  [
   ", pierwsze (\\d+) wierszy\\)$",
   ", first $1 rows)"
  ]
 ]
});
