// EN — przewodnik ML (js/ml-przewodnik*.js). AUTOGENEROWANE: _dev/narzedzia/en/partie/js_tresc.py mlp zbuduj (z partie/mlp-*.txt)
// teksty = napisy _T/_F i stałe napisy widoku (dokładny napis PL → EN), dokładają się do window.EN_UI (ładowany przed js/jezyk.js).
// EN_ML_PRZEWODNIK = nakładka treści (tablice po indeksie, null = polskie) — nakłada js/ml-przewodnik.js. Kontrola: spojnosc.py
(function (d) { var U = window.EN_UI = window.EN_UI || { teksty: {}, wzorce: [] }; Object.assign(U.teksty, d.teksty); U.wzorce = (U.wzorce || []).concat(d.wzorce); })({
 "teksty": {
 "hasło dojdzie wkrótce": "this entry is coming soon",
 "to narzędzie Laboratorium dojdzie wkrótce": "this Lab tool is coming soon",
 "KROK": "STEP",
 "CO TU ROBISZ": "WHAT YOU DO HERE",
 "W SKLEARN": "IN SKLEARN",
 "NA ŚCIEŻCE NAUKI": "ON THE LEARNING PATH",
 "HASŁA W KOMPENDIUM": "ENTRIES IN THE COMPENDIUM",
 "JEŚLI POMINIESZ": "IF YOU SKIP IT",
 "przećwicz ten krok w Warsztacie ML": "practise this step in the ML playground",
 "zrobione": "done",
 "teraz": "now",
 "Wniosek:": "Conclusion:",
 "Kod kolejnych kroków składa się w jeden skrypt — każdy krok korzysta ze zmiennych z poprzednich. Krok mapy:": "The code of the steps adds up to one script — each step uses the variables from the previous ones. Map step:",
 "poprzedni krok": "previous step",
 "następny krok": "next step",
 "ucz się": "learn",
 "SPRAWDŹ SAM: ZMIEŃ SILNIK — RESZTA KODU STOI W MIEJSCU": "TRY IT: CHANGE THE ENGINE — THE REST OF THE CODE STAYS PUT",
 "Zmieniły się <b>2 linijki</b> (podświetlone): import i nazwa modelu. <code>fit</code>, <code>predict</code>, <code>score</code> — bez zmian. Wynik na teście:": "<b>2 lines</b> changed (highlighted): the import and the model name. <code>fit</code>, <code>predict</code>, <code>score</code> — unchanged. Test-set result:",
 "Porównaj silniki:": "Compare the engines:",
 "Leksykon:": "Lexicon:",
 "NAJCZĘSTSZE POMYŁKI Z PILOTEM": "THE MOST COMMON MISTAKES WITH THE REMOTE",
 "KANDYDACI (ZACZNIJ OD PIERWSZEGO)": "CANDIDATES (START WITH THE FIRST)",
 "karta modelu": "model card",
 "CZYM OCENIAĆ": "HOW TO EVALUATE",
 "NA CO UWAŻAĆ": "WHAT TO WATCH OUT FOR",
 "od nowa": "start again",
 "rodzaj": "kind",
 "etap ścieżki": "path stage",
 "karta": "card",
 "w Leksykonie": "in the Lexicon",
 "otwórz kartę": "open the card",
 "Karta = szybki obraz modelu na prawdziwych wynikach; „hasło” w Leksykonie = pełny opis z kodem i ćwiczeniem.": "Card = a quick picture of the model on real results; \"entry\" in the Lexicon = the full description with code and an exercise.",
 "Pozostałe karty dojdą w kolejnej partii — do tego czasu kolumna „w Leksykonie” prowadzi do hasła z kodem.": "The remaining cards will come in the next batch — until then the \"in the Lexicon\" column leads to the entry with code.",
 "ucz ten model w Warsztacie ML": "train this model in the ML playground",
 "DO CZEGO": "WHAT IT IS FOR",
 "JAK MYŚLI": "HOW IT THINKS",
 "KIEDY WYBRAĆ / KIEDY NIE": "WHEN TO CHOOSE IT / WHEN NOT",
 "Tak:": "Yes:",
 "Nie:": "No:",
 "POKRĘTŁA": "CONTROLS",
 "JAK CZYTAĆ WYNIK": "HOW TO READ THE RESULT",
 "PUŁAPKI (SPRAWDZONE)": "PITFALLS (CHECKED)",
 "KOD MINIMUM": "MINIMUM CODE",
 "szum (rozrzut cen wokół prostej):": "noise (spread of prices around the line):",
 "tys. zł": "thousand PLN",
 "liczba mieszkań:": "number of flats:",
 "prosta": "line",
 "model bazowy (zawsze średnia)": "baseline model (always the mean)",
 "nachylenie": "slope",
 "trening": "training",
 "MAPA:": "MAP:",
 "DLA KAŻDEJ PARY (KLIKNIJ POLE)": "FOR EACH PAIR (CLICK A CELL)",
 "metraż (m²)": "area (m²)",
 "cena (tys. zł)": "price (thousand PLN)",
 "tys.": "thousand",
 "<b>{0}</b> tys. zł za każdy m² (prawda: 6,00) · wyraz wolny {1} tys.": "<b>{0}</b> thousand PLN for each m² (truth: 6.00) · intercept {1} thousand",
 "Bez szumu prosta trafia idealnie: R² = 1, MAE = 0, nachylenie dokładnie 6.": "Without noise the line fits perfectly: R² = 1, MAE = 0, slope exactly 6.",
 "Mały szum: R² {0} — prosta dobrze opisuje ceny, a nachylenie ({1}) jest blisko prawdziwego 6. Błąd {2} tys. vs {3} tys. przy zgadywaniu średnią.": "Little noise: R² {0} — the line describes the prices well, and the slope ({1}) is close to the true 6. Error {2} thousand vs {3} thousand when guessing the mean.",
 "Spory szum: R² {0} — prosta łapie kierunek, ale pojedyncze ceny mocno od niej odstają. Model nadal lepszy od zgadywania ({1} vs {2} tys.).": "Quite a lot of noise: R² {0} — the line catches the direction, but single prices stray far from it. The model is still better than guessing ({1} vs {2} thousand).",
 "Duży szum i mało danych: R² {0}, nachylenie {1} może być daleko od prawdziwego 6.": "A lot of noise and little data: R² {0}, the slope {1} can be far from the true 6.",
 "Duży szum: R² {0}, nachylenie {1} może być daleko od prawdziwego 6.": "A lot of noise: R² {0}, the slope {1} can be far from the true 6.",
 "Dodaj mieszkań — przy małym n prosta „pływa”.": "Add flats — with a small n the line \"floats\".",
 "Metraż wyjaśnia tu niewiele — brakuje innych cech (lokalizacja, piętro…).": "Area explains little here — other features are missing (location, floor…).",
 "Co mierzyć": "What to measure",
 "Macierz pomyłek": "Confusion matrix",
 "5 miar z 4 pól": "5 measures from 4 cells",
 "Próg": "Threshold",
 "ROC i PR": "ROC and PR",
 "Wiele klas": "Many classes",
 "Regresja": "Regression",
 "Grupy": "Groups",
 "Stabilność": "Stability",
 "model: „złośliwy”": "model: \"malignant\"",
 "model: „łagodny”": "model: \"benign\"",
 "prawda: złośliwy": "truth: malignant",
 "prawda: łagodny": "truth: benign",
 "Co mierzyć — zależy od pytania": "What to measure — it depends on the question",
 "Macierz pomyłek — 4 szufladki": "Confusion matrix — 4 little drawers",
 "5 miar z tych samych 4 pól": "5 measures from the same 4 cells",
 "Próg decyzji — pokręć": "Decision threshold — turn it",
 "Krzywe ROC i precision–recall (wszystkie progi naraz)": "ROC and precision–recall curves (all thresholds at once)",
 "Wiele klas — average = macro czy weighted?": "Many classes — average = macro or weighted?",
 "Regresja — MAE, RMSE, R², MAPE": "Regression — MAE, RMSE, R², MAPE",
 "Grupy — inertia (łokieć) i silhouette": "Groups — inertia (elbow) and silhouette",
 "Stabilność — czy wynik się powtarza": "Stability — does the result repeat",
 "pytanie": "question",
 "metryki (klik = hasło)": "metrics (click = entry)",
 "tutaj": "here",
 "z pól:": "from the cells:",
 "u nas:": "here:",
 "KIEDY NAJWAŻNIEJSZA": "WHEN IT MATTERS MOST",
 "Z ŻYCIA": "FROM REAL LIFE",
 "próg:": "threshold:",
 "(prawdopodobieństwo „złośliwy”, od którego model woła alarm)": "(the \"malignant\" probability from which the model raises the alarm)",
 "regresja logistyczna (AUC {0})": "logistic regression (AUC {0})",
 "drzewo (AUC {0})": "tree (AUC {0})",
 "zgadywanie (0,5)": "guessing (0.5)",
 "regresja logistyczna (AP {0})": "logistic regression (AP {0})",
 "drzewo (AP {0})": "tree (AP {0})",
 "udział złośliwych ({0})": "share of malignant ({0})",
 "CO JEŚLI JEDEN BŁĄD UROŚNIE?": "WHAT IF ONE ERROR GROWS?",
 "ostatni błąd:": "last error:",
 "NA PRAWDZIWYCH DANYCH": "ON REAL DATA",
 "miara": "measure",
 "jak liczona": "how it is computed",
 "baza": "baseline",
 "kiedy najważniejsza": "when it matters most",
 "liczba grup k =": "number of groups k =",
 "INERTIA (MNIEJ = CIAŚNIEJ)": "INERTIA (LESS = TIGHTER)",
 "SILHOUETTE (WIĘCEJ = LEPIEJ ROZDZIELONE)": "SILHOUETTE (MORE = BETTER SEPARATED)",
 "INNE LOSOWANIE PODZIAŁU": "A DIFFERENT RANDOM SPLIT",
 "WALIDACJA KRZYŻOWA": "CROSS-VALIDATION",
 "5 wyników": "5 results",
 "średnia": "mean",
 "rozrzut (std)": "spread (std)",
 "KRZYWA UCZENIA": "LEARNING CURVE",
 "walidacja (cv=5)": "validation (cv=5)",
 "przy tym progu": "at this threshold",
 "przy 0,5": "at 0.5",
 "Domyślny próg <code>predict()</code>: 1 przeoczenie (FN) i 1 fałszywy alarm (FP).": "The default threshold of <code>predict()</code>: 1 miss (FN) and 1 false alarm (FP).",
 "Próg {0}: model nie przeoczył <b>żadnego</b> złośliwego (recall 1,000), ale kosztem <b>{1}</b> fałszywych alarmów — tylu zdrowych pójdzie na dodatkowe badanie.": "Threshold {0}: the model did not miss <b>a single</b> malignant one (recall 1.000), but at the cost of <b>{1}</b> false alarms — that many healthy people will go for an extra test.",
 "Niższy próg = więcej alarmów: fałszywych alarmów {0} (przy 0,5 był 1), przeoczeń {1}. Tu obniżenie do {2} nie uratowało ostatniego złośliwego — spróbuj jeszcze niżej.": "A lower threshold = more alarms: false alarms {0} (at 0.5 there was 1), misses {1}. Here lowering it to {2} did not save the last malignant one — try even lower.",
 "Wyższy próg = model woła „złośliwy” tylko, gdy jest bardzo pewny: każdy alarm jest trafny (precision 1,000), ale przeocza <b>{0} z 53</b> złośliwych.": "A higher threshold = the model shouts \"malignant\" only when it is very sure: every alarm is right (precision 1.000), but it misses <b>{0} of 53</b> malignant ones.",
 "Wyższy próg = model woła „złośliwy” tylko, gdy jest bardzo pewny: mniej fałszywych alarmów, ale przeocza <b>{0} z 53</b> złośliwych.": "A higher threshold = the model shouts \"malignant\" only when it is very sure: fewer false alarms, but it misses <b>{0} of 53</b> malignant ones.",
 "W medycynie zwykle wybiera się próg <b>niżej</b> niż 0,5 — przeoczenie kosztuje więcej niż dodatkowe badanie.": "In medicine the threshold is usually set <b>lower</b> than 0.5 — a miss costs more than an extra test.",
 "fałszywe alarmy wśród łagodnych (FP/90)": "false alarms among benign (FP/90)",
 "klasa": "class",
 "ile w teście": "how many in the test set",
 "F1 tej klasy": "F1 of this class",
 "każda klasa ×1": "each class ×1",
 "klasa × jej liczność": "class × its size",
 "wszystkie 45": "all 45",
 "błąd²": "error²",
 "|błąd|": "|error|",
 "średnia z |błąd|": "mean of |error|",
 "√ średniej z błąd²": "√ mean of error²",
 "Błędy podobnej wielkości → MAE i RMSE prawie równe.": "Errors of similar size → MAE and RMSE almost equal.",
 "Jeden duży błąd ({0}): RMSE jest już {1}× większe od MAE. Gdy w raporcie RMSE ≫ MAE — szukaj pojedynczych dużych pomyłek.": "One large error ({0}): RMSE is already {1}× bigger than MAE. When RMSE ≫ MAE in a report — look for single large mistakes.",
 "Najwyższa silhouette ze wszystkich k": "The highest silhouette of all k",
 ", a inertia ma tu „łokieć” (spadek {0}, potem już tylko {1})": ", and inertia has its \"elbow\" here (a fall of {0}, then only {1})",
 "— oba wskaźniki mówią: {0} grupy.": "— both indicators say: {0} groups.",
 "Za mało grup: dodanie kolejnej zmniejsza inertię aż o {0}, a silhouette rośnie.": "Too few groups: adding another one lowers inertia by as much as {0}, and silhouette rises.",
 "Inertia spadła względem k = {0} tylko o {1} (zawsze maleje!), a silhouette jest niższa niż przy k = {2}": "Inertia fell compared with k = {0} by only {1} (it always falls!), and silhouette is lower than at k = {2}",
 "i poniżej 0,25 — grupy się zlewają": "and below 0.25 — the groups blur together",
 "Więcej grup ≠ lepiej.": "More groups ≠ better.",
 "ile przypadków w nauce": "how many cases in training",
 "wynik (accuracy)": "score (accuracy)",
 "trening:": "training:",
 "walidacja:": "validation:",
 "w Twoim kodzie": "in your code",
 "osobne hasło dojdzie wkrótce": "a separate entry is coming soon",
 "KROKI MAPY": "MAP STEPS",
 "KARTY MODELI": "MODEL CARDS",
 "(bez osobnej karty)": "(no separate card)",
 "KLUCZOWE HASŁA": "KEY ENTRIES",
 "dalej:": "next:",
 "CO SPRAWDZIĆ POTEM": "WHAT TO CHECK NEXT",
 "Skąd liczby na tej karcie — kod (do zmieniania: hasło w Leksykonie)": "Where the numbers on this card come from — code (to change it: the Lexicon entry)",
 "HASŁA RODZINY — JAK USTAWIĆ W KODZIE": "FAMILY ENTRIES — HOW TO SET IT UP IN CODE",
 "Karta mówi, czy to model dla Ciebie i jak myśli. Hasło pokazuje, jak go ustawić w kodzie — z pokrętłami i pułapkami.": "The card tells you whether this model is for you and how it thinks. The entry shows how to set it up in code — with knobs and pitfalls.",
 "ŚCIEŻKA NAUKI": "LEARNING PATH",
 "pojęcie": "concept",
 "hasło z suwakami": "entry with sliders",
 "żywy wzór": "live formula",
 "zadanie w Pracowni": "task in the Workshop",
 "co to jest": "what it is",
 "jesteś tutaj": "you are here",
 "ustaw w kodzie": "set it up in code",
 "policz sam": "compute it yourself",
 "rozwiąż": "solve it",
 "Karta rodziny:": "Family card:",
 "czy to model dla Ciebie i jak myśli": "is this model for you and how it thinks",
 "hasła po kolei": "entries in order"
},
 "wzorce": []
});
window.EN_ML_PRZEWODNIK = {
 "widoki": [
  {
   "label": "🗺 Work map",
   "pod": "8 steps of an ML project"
  },
  {
   "label": "📘 Example project",
   "pod": "8 steps on one case"
  },
  {
   "label": "🎮 One remote"
  },
  {
   "label": "🧭 Choice cheat sheet",
   "pod": "which model, which metric"
  },
  {
   "label": "🃏 Model cards",
   "pod": "each in the same layout"
  },
  {
   "label": "📏 Metrics",
   "pod": "how to read the result"
  },
  {
   "label": "⚠ Cross-cutting pitfalls",
   "pod": "they apply to every model"
  },
  {
   "label": "🗄 sklearn drawer map",
   "pod": "where things are + a ready import"
  },
  {
   "label": "🪜 Learning path",
   "pod": "8 topic stages"
  }
 ],
 "mapa": {
  "tytul": "Work map for machine learning — 8 steps of an ML project",
  "pod": "Every ML project goes the same way — whatever the model. Click a step: you will see what you do in it, one line of sklearn, at which stage of the learning path it shows up and what goes wrong if you skip it. These are the steps of the ML model itself — the wider path \"From question to decision\" (Start here) has 9 of them.",
  "kroki": [
   {
    "n": "Question",
    "k": "what do you predict?",
    "co": "Before you touch the code: <b>what do you want to predict?</b> A number (price, delivery time) → <b>regression</b>. A category (will buy / won't buy, malignant / benign) → <b>classification</b>. You have no answers and look for similar groups → <b>clustering</b>.",
    "kod": "# a decision, not code — the model and the metric depend on it",
    "wp": "{{pojecie-uczenie-nadzorowane|types of learning}} {{pojecie-regresja|regression}} {{pojecie-klasyfikacja|classification}} {{pojecie-klasteryzacja|clustering}}",
    "pu": "Without a clear question you do not know which metric measures success — and then every result \"looks good\".",
    "dalej": "{{w:sciaga|🧭 Choice cheat sheet}}"
   },
   {
    "n": "Data X, y",
    "k": "features and target",
    "co": "<b>X</b> — the table of features (what you know before the decision). <b>y</b> — the target column (what you want to predict). The data has to be cleaned first — that is a job for pandas.",
    "kod": "X = df.drop(columns=\"price\")\ny = df[\"price\"]",
    "wp": "{{metoda-slownik-cechy-1|X}} {{metoda-slownik-cechy-2|y}} {{pojecie-cecha|feature}} {{pojecie-target|target}} {{metoda-pandas-leksykon-dodatkowe-11|df.drop(…) → X}}",
    "pu": "The target (or something you only know after the fact) left in X = the model \"cheats\" and a great result means nothing.",
    "dalej": "{{lab:piaskownica|Sandbox — clean the data}}"
   },
   {
    "n": "Split",
    "k": "train / test",
    "co": "You put part of the data \"in a drawer\" — the model will not see it while learning. On it you check whether the model can predict new cases, not just remember the old ones.",
    "pu": "Scoring on the training data gives a result that is too nice — a tree with no limit scores 1.000 there and 0.923 on the test set."
   },
   {
    "n": "Preparation",
    "k": "scaling, encoding",
    "co": "Models want numbers on a similar scale: <b>scaling</b> (StandardScaler), <b>encoding categories</b> as numbers (OneHotEncoder), <b>filling missing values</b> (SimpleImputer). Best inside a Pipeline.",
    "pu": "A scaler fitted on all the data before the split \"peeks\" at the test set — data leakage. A Pipeline takes care of it by itself.",
    "dalej": "{{w:pilot|🎮 One remote}}"
   },
   {
    "k": "choice and fit",
    "co": "You choose a model (the choice cheat sheet suggests candidates) and train it on the training set with one line. Every model is used the same way — only the \"engine\" changes.",
    "pu": "Starting with the most complicated model. Simple first — if it wins (like logistic regression 0.986 vs the tree 0.944), you do not need a harder one.",
    "dalej": "{{w:karty|🃏 Model cards}}"
   },
   {
    "n": "Evaluation",
    "k": "metrics on the test set",
    "co": "On the test set you check how well the model predicts — with a metric matched to the question from step 1. Plus cross-validation: is the result stable, or was it a lucky split?",
    "wp": "{{lex-ml-k-metryki-reg|MAE / RMSE / R²}} {{lex-ml-k-metryki-klas|accuracy / precision / recall}} {{pojecie-macierz-pomylek|confusion matrix}} {{pojecie-walidacja-krzyzowa|cross-validation}}",
    "pu": "Accuracy lies when the classes are imbalanced — look at recall and F1.",
    "dalej": "{{w:metryki|📏 Metrics}} {{lab:zywe/metoda-ml-klasyfikacja-poglebienie-2|Live formulas → Confusion matrix and threshold}}"
   },
   {
    "n": "Tuning",
    "k": "better parameters",
    "co": "You look for better settings of the controls (e.g. max_depth, alpha, C). GridSearchCV checks a grid of values with cross-validation — on the training set only.",
    "kod": "search = GridSearchCV(model, {\"max_depth\": [2, 3, 4, 5]}, cv=5)\nsearch.fit(X_train, y_train)\nsearch.best_params_",
    "wp": "{{metoda-sklearn-narzedzia-leksykon-11|GridSearchCV}} {{metoda-ml-validation-curve|validation_curve}} {{metoda-ml-randomized-search|RandomizedSearchCV}} {{pojecie-hiperparametr|hyperparameter}}",
    "pu": "Choosing parameters \"for the test set\" — the test stops being fair. You check the test once, at the very end.",
    "dalej": "{{lab:ml|Lab → ML playground}}"
   },
   {
    "n": "Decision",
    "k": "is it good enough?",
    "co": "You compare with a baseline model (\"guess the most frequent\"), translate the result into business language (how many mistakes, which ones, how much they cost) and decide: deploy, improve the data or change the model.",
    "wp": "{{metoda-ml-dummy-classifier|DummyClassifier}} {{metoda-sklearn-narzedzia-leksykon-13|DummyRegressor}} {{metoda-slownik-idiomy-regresja-3|always compare with a baseline}} {{metoda-ml-regresja-poglebienie-2|interpreting coefficients}}",
    "pu": "Without a comparison you do not know whether the result is good. Here \"always say benign\" gives 0.629 — so the tree's 0.944 is a real gain. With other data guessing can be close to the model's result."
   }
  ]
 },
 "projekt": {
  "tytul": "Example project: is the tumour malignant?",
  "pod": "One complete case taken through the 8 steps of the map. Each step: what we do → code → real result → conclusion. Data: breast_cancer (569 tests, 30 features from cell images).",
  "kroki": [
   {
    "n": "Question",
    "co": "We want to predict a <b>category</b>: malignant (0) or benign (1) → <b>classification</b>. Important straight away: mistakes do not cost the same. A missed malignant tumour is much worse than a false alarm — so besides accuracy we will look at <b>how many malignant ones the model missed</b>.",
    "kod": "# classification: 0 = malignant, 1 = benign\n# worst mistake: malignant taken for benign",
    "wn": "The question sets the metric: accuracy + recall for malignant."
   },
   {
    "n": "Data X, y",
    "co": "X is 30 numbers describing the cells in the image (radius, texture, smoothness…), y is the diagnosis.",
    "wn": "569 tests, 212 malignant and 357 benign — the classes are unequal, so we will use stratify when splitting."
   },
   {
    "n": "Split",
    "co": "We put 25% aside for the test. <code>stratify=y</code> makes sure both parts have the same share of malignant cases.",
    "wn": "The test set has 53 malignant and 90 benign — on them we will check the model, which never sees them while learning."
   },
   {
    "n": "Preparation",
    "co": "The features have very different scales (radius ~10–30, smoothness ~0.05–0.16). Logistic regression likes similar scales → <b>StandardScaler in a Pipeline</b>, so the scaler learns only on the training set.",
    "wn": "One object: preparation + model. No risk of data leakage."
   },
   {
    "co": "We start with a simple model — logistic regression. (For comparison, the tree from the card: 0.944.)",
    "wn": "98.6% hits on the test set — the simple model beats the tree (0.944). No need to reach for harder ones straight away."
   },
   {
    "n": "Evaluation",
    "co": "Accuracy alone is not enough — we check <b>which</b> mistakes. The confusion matrix: rows = truth, columns = prediction. Plus cross-validation: is the result not just the luck of one split?",
    "kod": "from sklearn.metrics import confusion_matrix, recall_score\nfrom sklearn.model_selection import cross_val_score\ny_pred = model.predict(X_test)\nprint(confusion_matrix(y_test, y_pred))\nprint(round(recall_score(y_test, y_pred, pos_label=0), 3))\nscores = cross_val_score(model, X_train, y_train, cv=5)\nprint(scores.round(3), round(scores.mean(), 3), round(scores.std(), 3))",
    "wn": "Out of 53 malignant the model missed <b>1</b> (recall 0.981) and gave 1 false alarm. In cross-validation the mean is 0.969 ± 0.009 — a stable result, not chance. How to read these 4 cells → {{w:metryki|📏 Metrics}}"
   },
   {
    "n": "Tuning",
    "co": "We look for the regularization strength <code>alpha</code> (larger alpha = simpler model; older sklearn versions use <code>C</code> = 1 / alpha). GridSearchCV checks every value with cross-validation — <b>on the training set only</b>.",
    "kod": "from sklearn.model_selection import GridSearchCV\ngrid = {\"logisticregression__alpha\": [100, 10, 1, 0.1]}\nsearch = GridSearchCV(model, grid, cv=5).fit(X_train, y_train)\nprint(search.best_params_, round(search.best_score_, 3))\nprint(round(search.score(X_test, y_test), 3))",
    "wn": "Validation chose alpha=10 (0.977 vs 0.969 for the default alpha=1). On the test set it came out at 0.979 — <b>a bit less</b> than 0.986. That is a fair result: the difference is 1 tumour, and a choice based on validation is more reliable than \"peeking\" at the test. We do not go back to change alpha for the test."
   },
   {
    "n": "Decision",
    "co": "We compare with a baseline model and translate it into the language of decisions.",
    "kod": "from sklearn.dummy import DummyClassifier\nbaseline = DummyClassifier(strategy=\"most_frequent\").fit(X_train, y_train)\nprint(round(baseline.score(X_test, y_test), 3))\nprint(confusion_matrix(y_test, search.predict(X_test)))",
    "wn": "Guessing \"always benign\" gives 0.629 — the model (0.979) is much better. But it misses <b>2 of 53</b> malignant ones. In medicine that is a signal: consider a lower decision threshold (more alarms, fewer misses) and treat the model as a help for the doctor, not a replacement. → {{w:metryki|📏 Metrics → decision threshold}} {{lab:zywe/metoda-ml-klasyfikacja-poglebienie-2|Live formulas → Confusion matrix and threshold}}"
   }
  ]
 },
 "pilot": {
  "tytul": "One remote for all models",
  "pod": "In sklearn every model is used the same way — like a remote that fits every TV. You learn three buttons once, and then you only change the \"engine\".",
  "trzy": [
   {
    "h": "🧠 Model (estimator)",
    "t": "<code>.fit(X, y)</code> — learn from the data<br><code>.predict(X)</code> — predict<br><code>.score(X, y)</code> — evaluate",
    "leg": "regression, tree, kNN, forest, network…"
   },
   {
    "h": "🧹 Preparation (transformer)",
    "t": "<code>.fit(X)</code> — remember (e.g. the means)<br><code>.transform(X)</code> — transform the data<br><code>.fit_transform(X)</code> — both at once"
   },
   {
    "t": "glues preparation + model into one object, which also has <code>.fit</code> / <code>.predict</code> / <code>.score</code>.",
    "leg": "Thanks to this the scaler \"learns\" only on the training set — no leakage.",
    "wp": "{{metoda-ml-breast-cancer-klasyfikacja-api-2|make_pipeline}} {{pojecie-wyciek-danych|data leakage}}"
   }
  ],
  "pomylki": [
   "<code>fit_transform</code> on the test set → the scaler \"peeks\" at the test. On the test set always just <code>transform</code> (or a Pipeline, which does it for you). {{metoda-slownik-idiomy-ml-3|fit on train only}}",
   "<code>predict</code> before <code>fit</code> → a <code>NotFittedError</code> error. The model does not know anything yet.",
   "<code>score</code> on the training data → a result that is too nice. Evaluate on the test set. {{pojecie-overfitting|overfitting}}"
  ]
 },
 "sciaga": {
  "tytul": "Choice cheat sheet",
  "pod": "Answer 2 questions — you will get candidates, a metric for evaluation and what to watch out for. You always start with a simple model and compare it with a \"dumb\" baseline model.",
  "leg": "Numbers like \"here 0.986\" = the test-set result on breast_cancer from the tree card / the remote — the same split.",
  "wezly": {
   "start": {
    "p": "What do you want to predict?",
    "o": [
     [
      null,
      "A number",
      "price, time, sales"
     ],
     [
      null,
      "A category",
      "will buy / won't buy, species"
     ],
     [
      null,
      "I am looking for groups",
      "I have no \"correct answers\""
     ],
     [
      null,
      "I want fewer columns",
      "simplify the data / chart"
     ]
    ]
   },
   "liczba": {
    "p": "What matters more?",
    "o": [
     [
      null,
      "Explain the result",
      "\"how much the price rises for each m²\""
     ],
     [
      null,
      "Best performance",
      "explanation less important"
     ]
    ]
   },
   "kat": {
    "p": "What matters more?",
    "o": [
     [
      null,
      "Explain the decision",
      "why this customer?"
     ],
     [
      null,
      "Best performance",
      "explanation less important"
     ]
    ]
   },
   "l_wyj": {
    "w": [
     [
      "Linear regression",
      "start — coefficients = \"how much\""
     ],
     [
      null,
      "with many features or features similar to each other; here 0.492 / 0.502"
     ],
     [
      "Tree (Regressor)",
      "when the relationship is not simple"
     ]
    ],
    "m": "MAE (mean error in target units), RMSE, R² → {{w:metryki|📏 Metrics: regression}}",
    "u": "Compare with {{metoda-sklearn-narzedzia-leksykon-13|DummyRegressor}} (always the mean). Check the residuals — do the errors grow for large values ({{metoda-ml-regresja-poglebienie-3|residual diagnostics}})."
   },
   "l_sk": {
    "w": [
     [
      "Random forest",
      "a strong start, little tuning; on diabetes 0.456"
     ],
     [
      null,
      "often the best, but needs tuning; here 0.424 → 0.469"
     ],
     [
      null,
      "after scaling the features"
     ],
     [
      "MLP network",
      "lots of data, after scaling"
     ]
    ],
    "m": "MAE, RMSE (punishes large errors), R² → {{w:metryki|📏 Metrics: regression}}",
    "u": "Tune on the training set ({{metoda-sklearn-narzedzia-leksykon-11|GridSearchCV}}), test once at the end. Watch out for {{pojecie-overfitting|overfitting}} with little data."
   },
   "k_wyj": {
    "w": [
     [
      "Logistic regression",
      "start — gives a probability; here 0.986"
     ],
     [
      "Decision tree",
      "readable \"yes/no\" rules; here 0.944"
     ]
    ],
    "m": "confusion matrix, recall (how many it missed), precision, F1 → {{w:metryki|📏 Metrics: classification}}",
    "u": "Imbalanced classes → accuracy lies; use {{sp-stratify|stratify=y}} and recall. Compare with {{metoda-ml-dummy-classifier|DummyClassifier}}."
   },
   "k_sk": {
    "w": [
     [
      "Random forest",
      "a strong start; here 0.958"
     ],
     [
      null,
      "often the best after tuning; here 0.958"
     ],
     [
      null,
      "after scaling; here 0.979"
     ],
     [
      null,
      "after scaling; here 0.979"
     ],
     [
      "MLP network",
      "lots of data, many features; here 0.965–0.986"
     ]
    ],
    "m": "F1, ROC-AUC, recall — matched to the cost of a mistake → {{w:metryki|📏 Metrics}}",
    "u": "Choose with {{pojecie-walidacja-krzyzowa|cross-validation}}, not with one split. Differences of 1–2 points can be chance."
   },
   "grupy": {
    "w": [
     [
      null,
      "you roughly know how many groups you are looking for"
     ],
     [
      null,
      "groups of odd shapes, noise"
     ]
    ],
    "m": "silhouette, inertia (elbow method) → {{w:metryki|📏 Metrics: groups}}",
    "u": "k-means always finds as many groups as you tell it to — also a wrong number. Scale the features. Group numbers are arbitrary."
   },
   "mniej": {
    "w": [
     [
      null,
      "merges similar columns into a few \"new\" ones"
     ]
    ],
    "m": "explained variance (how much information is kept) → {{sa-explained-variance-ratio|explained_variance_ratio_}}",
    "u": "Scale the features before PCA (without it PC1 = 99.8% because of one column). The new columns are hard to name in plain words."
   }
  }
 },
 "kartyWstep": {
  "tytul": "Model cards",
  "pod": "Every model in an identical layout on one screen: what it is for · how it thinks · when to choose it · controls · how to read the result · pitfalls · minimum code · compare with. After a few cards you see that only the middle changes."
 },
 "metryki": {
  "tytul": "Metrics — how to read the result",
  "pod": "A metric is a number that says how well the model answers <b>your question from step 1</b>. We start with classification (the 4 cells of the confusion matrix — almost everything is computed from them), then the threshold, curves, many classes, regression, groups and stability. Example: the model from the \"Example project\" (logistic regression on breast_cancer, test = 143 tests).",
  "kiedyCo": [
   [
    "I predict a category",
    "{{pojecie-macierz-pomylek|confusion matrix}} {{metoda-ml-confusion-matrix-metryki-2|accuracy}} {{metoda-ml-confusion-matrix-metryki-3|precision}} {{metoda-ml-confusion-matrix-metryki-4|recall}} {{metoda-ml-specyficznosc|specificity}} {{metoda-ml-f1|F1}} {{pojecie-roc-auc|ROC-AUC}}"
   ],
   [
    "there are more than 2 categories"
   ],
   [
    "I predict a number"
   ],
   [
    "I am looking for groups",
    "{{pojecie-metoda-lokcia|silhouette and inertia (elbow)}}"
   ],
   [
    "is the result stable",
    "{{pojecie-walidacja-krzyzowa|cross-validation}} {{pojecie-krzywa-uczenia|learning curve}}"
   ]
  ],
  "macierz": {
   "pozytywna": "malignant (0)",
   "negatywna": "benign (1)",
   "wstep": "For each test the model says \"malignant\" or \"benign\". We compare that with the truth and put each test into one of <b>4 little drawers</b>. \"Positive\" does not mean \"good\" — it means <b>\"what we are looking for\"</b> (here: the \"malignant\" alarm). In the data malignant has the number <b>0</b>, so in sklearn you write <code>pos_label=0</code>.",
   "pola": {
    "TP": [
     "TP — alarm hit",
     "it was malignant, the model said \"malignant\""
    ],
    "FN": [
     "FN — miss",
     "it was malignant, the model said \"benign\" — the most dangerous mistake"
    ],
    "FP": [
     "FP — false alarm",
     "it was benign, the model said \"malignant\" — stress and an extra test"
    ],
    "TN": [
     "TN — rightly calm",
     "it was benign, the model said \"benign\""
    ]
   },
   "uwaga": "<b>How sklearn lays out the table:</b> rows = truth, columns = prediction, in label order <code>0, 1</code>. Here 0 = malignant = the positive class, so the top-left corner is TP. <b>Note:</b> when the positive class is 1 (most often, e.g. \"will buy\" = 1), you read the same printout the other way round: <code>[[TN FP] [FN TP]]</code> — TP is then in the bottom-right corner.",
   "linki": "{{pojecie-macierz-pomylek|Confusion matrix}} {{metoda-ml-confusion-matrix-metryki-1|TP / TN / FP / FN}} {{metoda-ml-confusion-matrix-fn|confusion_matrix()}} {{sp-pos-label|pos_label}}"
  },
  "miary": [
   {
    "n": "Accuracy",
    "pyt": "What share of <b>all</b> answers is correct?",
    "wzor": "(TP + TN) / all",
    "kiedy": "When the classes are roughly equal and both mistakes cost about the same.",
    "zycie": "A \"rain / no rain\" forecast in a city where it rains every other day.",
    "uwaga": "Misleading with unequal classes: a model that <b>always</b> says \"benign\" has an accuracy of 0.629 here (90 / 143) and will not find a single malignant one.",
    "linki": "{{pojecie-dokladnosc|accuracy}} {{metoda-ml-confusion-matrix-metryki-2|accuracy}} {{metoda-slownik-idiomy-klasyfikacja-2|accuracy misleads with unequal classes}}",
    "wynik": "0.986"
   },
   {
    "n": "Precision",
    "pyt": "When the model shouts \"malignant\" — how often is it right?",
    "kiedy": "When a <b>false alarm</b> (FP) is expensive.",
    "zycie": "A spam filter: better to let one spam through than to bin an important email from a customer.",
    "linki": "{{pojecie-precyzja-czulosc|precision and recall}} {{metoda-ml-confusion-matrix-metryki-3|precision}}",
    "wynik": "0.981"
   },
   {
    "n": "Recall (sensitivity)",
    "pyt": "How many <b>malignant</b> ones did the model find (out of all there were)?",
    "kiedy": "When a <b>miss</b> (FN) is expensive — medicine, fraud, failures.",
    "zycie": "An airport gate: it would rather stop 10 innocent suitcases than let one dangerous one through.",
    "linki": "{{pojecie-precyzja-czulosc|precision and recall}} {{metoda-ml-confusion-matrix-metryki-4|recall}}",
    "wynik": "0.981"
   },
   {
    "n": "Specificity",
    "pyt": "How many <b>benign</b> ones did the model rightly reassure?",
    "kiedy": "When it matters not to scare healthy people — it is the \"recall for the other class\".",
    "zycie": "A screening test: how many healthy people get the result \"everything is fine\" and do not have to come back for tests.",
    "uwaga": "sklearn has no separate function — it is <code>recall_score(y_test, y_pred, pos_label=1)</code> (recall for benign) = 0.989.",
    "linki": "{{metoda-ml-specyficznosc|specificity}} {{metoda-ml-confusion-matrix-metryki-4|recall (the same function)}}",
    "wynik": "0.989"
   },
   {
    "pyt": "One number that is high only when <b>both</b> precision <b>and</b> recall are high.",
    "kiedy": "When the classes are unequal and both mistakes count. When P and R are equal, F1 = the same number (as here).",
    "zycie": "Judging an angler: how many fish they caught from the lake (recall) and how many of the things pulled out are fish, not old boots (precision).",
    "uwaga": "It is a \"harmonic\" mean: P = 1.0 and R = 0.1 give F1 ≈ 0.18, not 0.55 — the weaker of the two numbers pulls the result down.",
    "linki": "{{metoda-ml-f1|f1_score}} {{metoda-sklearn-narzedzia-leksykon-18|classification_report (all at once)}}",
    "licz": "2 · 0.981 · 0.981 / (0.981 + 0.981)",
    "wynik": "0.981"
   }
  ],
  "prog": {
   "wstep": "The model does not say \"malignant\" straight away — first it gives a <b>probability</b> (e.g. 0.73). Only the <b>threshold</b> turns it into a decision: above the threshold → \"malignant\". <code>predict()</code> uses a threshold of 0.5. Move the slider and watch the 4 cells and the measures change.",
   "kod": "proba = model.predict_proba(X_test)[:, 0]   # column 0 = chance of \"malignant\"\ny_pred = np.where(proba >= 0.1, 0, 1)        # lower threshold → more alarms",
   "linki": "{{pojecie-prog-decyzyjny|decision threshold}} {{metoda-ml-klasyfikacja-poglebienie-2|predict_proba and the threshold}} {{metoda-slownik-idiomy-klasyfikacja-3|the threshold can be tuned}} {{lab:zywe/metoda-ml-klasyfikacja-poglebienie-2|Live formulas → Confusion matrix and threshold}}"
  },
  "krzywe": {
   "wstep": "Instead of looking threshold by threshold, we draw <b>all thresholds at once</b>. The curve shows what each shift of the threshold costs. The dot = the threshold from the slider above.",
   "rocTekst": "<b>ROC</b>: horizontally — what share of the <b>benign</b> ones got a false alarm (FP / 90), vertically — recall (TP / 53). An ideal model goes up the left edge. The diagonal = a coin toss. <b>AUC</b> = the area under the curve: logistic regression <b>0.998</b>, tree (max_depth=3) <b>0.946</b>, guessing <b>0.5</b>. Read it as: \"if I draw one malignant and one benign tumour, in 99.8% of cases the model gives the malignant one a higher probability\".",
   "prTekst": "<b>Precision–recall</b>: recall horizontally, precision vertically. Better than ROC when the positive class is <b>rare</b> (fraud, rare diseases) — ROC then looks too nice. <b>AP</b> (the area under the PR curve): logistic regression <b>0.997</b>, tree <b>0.918</b>. The reference point is not 0.5, but the <b>share of malignant cases</b> in the test set: 53 / 143 = 0.371.",
   "linki": "{{pojecie-roc-auc|ROC curve and AUC}} {{metoda-ml-klasyfikacja-poglebienie-3|roc_curve / roc_auc_score}} {{metoda-ml-klasyfikacja-poglebienie-4|precision_recall_curve / AP}} {{metoda-ml-klasyfikacja-poglebienie-5|imbalanced classes}}",
   "roc": {
    "aucLr": "0.998",
    "aucDt": "0.946"
   },
   "pr": {
    "apLr": "0.997",
    "apDt": "0.918",
    "baza": "0.371"
   }
  },
  "wiele": {
   "wstep": "When there are more than two classes (e.g. 3 kinds of wine), you compute precision / recall / F1 <b>separately for each class</b> (each one in turn is \"positive\"), and then they have to be combined into one number. The <code>average</code> parameter says how.",
   "przyklad": "wine data (178 wines, 3 kinds), split 75/25, random_state=42, stratify; the test set has 15 + 18 + 12 = 45 wines.",
   "modele": [
    {
     "n": "kNN (n_neighbors=5, with scaling)",
     "klasy": [
      [
       "kind 0",
       null,
       "1.000"
      ],
      [
       "kind 1",
       null,
       "0.914"
      ],
      [
       "kind 2",
       null,
       "0.880"
      ]
     ],
     "macro": "0.931",
     "weighted": "0.934",
     "acc": "0.933",
     "co": "macro = (1.000 + 0.914 + 0.880) / 3 = 0.931 — each class weighs the same. weighted = (15·1.000 + 18·0.914 + 12·0.880) / 45 = 0.934 — a bigger class weighs more."
    },
    {
     "n": "Tree (max_depth=2)",
     "klasy": [
      [
       "kind 0",
       null,
       "0.812"
      ],
      [
       "kind 1",
       null,
       "0.824"
      ],
      [
       "kind 2",
       null,
       "1.000"
      ]
     ],
     "macro": "0.879",
     "weighted": "0.867",
     "acc": "0.867",
     "co": "Here the smallest class (12 wines) came out perfectly, so macro (0.879) is <b>higher</b> than weighted (0.867). When macro and weighted differ a lot — some small class does clearly better or worse than the rest."
    }
   ],
   "kiedy": "<b>macro</b> — when every class is equally important (also a rare one, e.g. \"fraud\"). <b>weighted</b> — when the overall picture counts, in proportion to the class sizes. <code>classification_report</code> shows both at once.",
   "linki": "{{sp-average|average}} {{metoda-sklearn-narzedzia-leksykon-18|classification_report}} {{metoda-ml-logreg-wieloklasowa|LogisticRegression for 3+ classes}}"
  },
  "regresja": {
   "wstep": "When you predict a number, every mistake has a <b>size</b>: error = truth − prediction. The metrics differ in how they combine these errors.",
   "maly": {
    "tekst": "Five errors of a model (in thousands of PLN). Change the last one and watch: MAE grows calmly, RMSE jumps, because every error is first <b>squared</b> — an error twice as large weighs 4 times more."
   },
   "miary": [
    {
     "pyt": "How much am I wrong on average?",
     "jak": "mean of |errors|",
     "kiedy": "The first metric for a report — in target units, easy to tell the boss.",
     "wynik": "41.5",
     "baza": "65.5"
    },
    {
     "pyt": "How much do large mistakes hurt?",
     "jak": "√ mean of errors²",
     "kiedy": "When one big mistake is worse than several small ones (e.g. too little stock in the warehouse). RMSE ≥ MAE always; a big difference = there are single large errors.",
     "wynik": "53.4",
     "baza": "74.9"
    },
    {
     "pyt": "What share of the \"spread\" does the model explain?",
     "jak": "1 − model errors² / errors² of the mean",
     "kiedy": "For comparing models on the same data. 1 = perfect, 0 = like guessing the mean, below 0 = worse than the mean.",
     "wynik": "0.485",
     "baza": "−0.014",
     "link": "{{metoda-ml-r2|r2_score}} {{metoda-slownik-idiomy-regresja-2|adjusted R²}}"
    },
    {
     "pyt": "By what percent am I wrong on average?",
     "jak": "mean of |error| / |truth|",
     "kiedy": "When the boss asks \"by what percent\". <b>Do not use it</b> when the true values can be close to zero — dividing by a small number blows the result up.",
     "wynik": "0.373 (37%)",
     "baza": "0.643 (64%)"
    }
   ],
   "przyklad": "Linear regression on diabetes, test = 111 patients, target = disease progression (scale 25–346, test mean 145.5). \"Baseline\" = DummyRegressor (always the training mean). The largest single error of the model: 153.7 — hence RMSE is clearly bigger than MAE.",
   "linki": "{{lex-ml-k-metryki-reg|Regression metrics (Lexicon)}} {{metoda-ml-blad-metryki-regresji-1|error = y − ŷ}} {{metoda-ml-regresja-poglebienie-3|residual diagnostics}}"
  },
  "grupy": {
   "wstep": "In clustering there is no \"correct answer\", so you cannot count hits. We measure whether the groups are <b>tight inside</b> and <b>far from each other</b>.",
   "przyklad": "k-means on wines (wine, 13 features after StandardScaler, n_init=10, random_state=42). Move k — the number of groups.",
   "inertia": "<b>Inertia</b> (<code>inertia_</code>): the sum of squared distances of the points from the centre of their group. The smaller it is, the tighter the groups — but it <b>always falls</b> when you add groups (with k = the number of points it would be 0). That is why you look for the \"elbow\": the place where the fall suddenly weakens. Here: 1659 → 1278 (a big fall) → 1175 → 1110 (already small) — the elbow at k = 3.",
   "silhouette": "<b>Silhouette</b> (from −1 to 1): for each point — is it closer to its own group than to the neighbouring one? Highest at k = 3 (0.285). Roughly: above 0.5 — clear groups; 0.25–0.5 — weak, but there is something; below 0.25 — the groups blur together. Here 0.285 = a weak structure, even though the wines really are of 3 kinds.",
   "kod": "from sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\nkm = KMeans(n_clusters=3, n_init=10, random_state=42).fit(X_scaled)\nprint(round(km.inertia_), round(silhouette_score(X_scaled, km.labels_), 3))   # 1278 0.285",
   "linki": "{{pojecie-metoda-lokcia|elbow method and silhouette}} {{sa-inertia|inertia_}} {{metoda-ml-kmeans-klaster-nie-jest-klasa-api-1|KMeans}} {{sp-n-clusters|n_clusters}} {{lab:zywe/metoda-ml-kmeans-klaster-nie-jest-klasa-api-1|Live formulas → k-means}}"
  },
  "stabilnosc": {
   "wstep": "One train / test split is one roll of the dice. Before you believe the result, check <b>whether it repeats</b>.",
   "ziarna": {
    "tekst": "The same model, 5 different random splits (<code>random_state</code>):",
    "wiersze": [
     [
      "logistic regression",
      "0.958",
      "0.965",
      "0.979",
      "0.986",
      "0.979"
     ],
     [
      "tree (max_depth=3)",
      "0.916",
      "0.944",
      "0.923",
      "0.944",
      "0.930"
     ]
    ],
    "co": "The 0.986 result from the project happened to be the best split. The difference between the models stays (logistic is always higher), but one number from one split can exaggerate."
   },
   "cv": {
    "tekst": "<b>Cross-validation</b> (cv=5): we split the training set into 5 pieces, each one is the \"test\" once. You get 5 results → the mean and the spread (std).",
    "wiersze": [
     [
      "logistic regression",
      "0.977 · 0.976 · 0.953 · 0.965 · 0.976",
      "0.969",
      "0.009"
     ],
     [
      "tree (max_depth=3)",
      "0.884 · 0.965 · 0.918 · 0.929 · 0.953",
      "0.930",
      "0.028"
     ]
    ],
    "co": "A small spread (0.009) = a stable model. The tree swings 3 times more (0.028) — its result depends more on which cases end up in training."
   },
   "krzywa": {
    "tekst": "<b>Learning curve</b>: we train on an ever bigger part of the training set and look at the training and validation scores (cv=5). Choose a model:",
    "modele": [
     {
      "n": "tree with no limit",
      "co": "Training is always 1.000, validation ~0.93 — a constant gap = <b>overfitting</b>. More data helped only at the start (0.852 → 0.927); after that you need to limit the tree (max_depth), not add data."
     },
     {
      "n": "logistic regression",
      "co": "Training and validation close together (≈0.99 vs ≈0.97) from as few as 85 cases — the model does not overfit, and more data changes little."
     }
    ]
   },
   "kod": "from sklearn.model_selection import cross_val_score, learning_curve\nscores = cross_val_score(model, X_train, y_train, cv=5)\nprint(scores.mean(), scores.std())\nsizes, train, val = learning_curve(model, X_train, y_train, train_sizes=[0.1, 0.25, 0.5, 0.75, 1.0], cv=5)",
   "linki": "{{pojecie-walidacja-krzyzowa|cross-validation}} {{metoda-ml-generalizacja-cv-leakage-api-3|cross_val_score}} {{metoda-sklearn-narzedzia-leksykon-16|StratifiedKFold}} {{metoda-ml-time-series-split|TimeSeriesSplit (data over time)}} {{pojecie-krzywa-uczenia|learning curve}} {{metoda-sklearn-narzedzia-leksykon-4|learning_curve}} {{lab:zywe/metoda-sklearn-narzedzia-leksykon-4|Live formulas → Learning curve}}"
  }
 },
 "pulapki": {
  "tytul": "Cross-cutting pitfalls",
  "pod": "These mistakes do not depend on the model — they happen with every one. Better to know them before you start comparing models.",
  "lista": [
   "<b>Scoring on the training set.</b> A model always looks better on data it has seen (a tree with no limit: training 1.000, test 0.923). → always <code>score</code> on the test set. {{w:mapa/3|ML map, step 3 · Split}} {{metoda-ml-generalizacja-cv-leakage-api-1|train_test_split}} {{pojecie-overfitting|overfitting}}",
   "<b>Data leakage.</b> A scaler / missing-value filling \"trained\" on all the data before the split, or the target hidden in the features. → a Pipeline and <code>fit</code> on the training set only. {{w:mapa/4|ML map, step 4 · Preparation}} {{pojecie-wyciek-danych|data leakage}} {{metoda-ml-breast-cancer-klasyfikacja-api-2|Pipeline}}",
   "<b>Imbalanced classes.</b> 95% \"healthy\" → a model that always says \"healthy\" has 95% accuracy and is useless. → recall, F1, <code>stratify=y</code>. {{w:mapa/6|ML map, step 6 · Evaluation}} {{w:metryki|📏 Metrics}} {{metoda-ml-klasyfikacja-poglebienie-5|imbalanced classes}} {{sp-stratify|stratify}}",
   "<b>Tuning on the test set.</b> You choose parameters for the test set → the \"test\" result stops being fair. → GridSearchCV on the training set (cross-validation), the test only once at the end. {{w:mapa/7|ML map, step 7 · Tuning}} {{metoda-sklearn-narzedzia-leksykon-11|GridSearchCV}}",
   "<b>Randomness.</b> A different <code>random_state</code> → a different split → a different result (logistic regression on breast_cancer: from 0.958 to 0.986 over 5 draws). A good result with only one seed = an unstable model. {{w:mapa/3|ML map, step 3 · Split}} {{sp-random-state|random_state}} {{pojecie-walidacja-krzyzowa|cross-validation}}",
   "<b>No baseline model.</b> 0.90 sounds good — but only a comparison with \"guessing the most frequent class\" tells you whether the model knows anything (on breast_cancer guessing gives 0.629). → always compare with DummyClassifier / DummyRegressor. {{w:mapa/8|ML map, step 8 · Decision}} {{metoda-ml-dummy-classifier|DummyClassifier}} {{metoda-sklearn-narzedzia-leksykon-13|DummyRegressor}}"
  ]
 },
 "sciezka": {
  "tytul": "Learning path",
  "pod": "A second table of contents — by topic, in the order in which ML is usually learned. Each stage shows where on the map it works, which model cards fit it and which entries to start with.",
  "etapy": [
   {
    "n": "ML basics",
    "t": "types of learning, API, data split",
    "o": "What machine learning is and which tasks it solves: <b>regression</b> (a number), <b>classification</b> (a category), <b>clustering</b> (no answers). One way of using every model in sklearn (<code>fit</code> / <code>predict</code> / <code>score</code>) and splitting the data into training and test.",
    "hasla": "{{pojecie-ds-ml-ai|DS, ML and AI}} {{pojecie-uczenie-nadzorowane|types of learning}} {{pojecie-regresja|regression}} {{pojecie-klasyfikacja|classification}} {{metoda-ml-podstawowe-pojecia-api-1|model.fit}} {{metoda-ml-generalizacja-cv-leakage-api-1|train_test_split}} {{sp-stratify|stratify}} {{lex-ml-nienadzorowane|unsupervised learning}}"
   },
   {
    "n": "Error and learning",
    "t": "error functions, gradient descent",
    "o": "How the model \"knows\" it is wrong (the <b>error function</b>) and how it improves step by step (<b>gradient descent</b>, the learning rate). This is the mechanism under the hood of almost every model — neural networks too.",
    "hasla": "{{pojecie-funkcja-straty|error function}} {{pojecie-spadek-gradientu|gradient descent}} {{pojecie-tempo-uczenia|learning rate}} {{metoda-ml-funkcja-bledu-gradient-1|error and gradient in code}} {{lab:zywe/metoda-ml-funkcja-bledu-gradient-1|Live formulas: gradient descent}}"
   },
   {
    "n": "Regression",
    "t": "linear regression, interpretation, baseline",
    "o": "Predicting a number with a line (or a plane): what the coefficients mean, how to measure the error (MAE, RMSE, R²) and why we always compare with the baseline model \"guess the mean\".",
    "hasla": "{{lex-ml-k-regresja|regression models}} {{metoda-ml-regresja-liniowa-baseline-api-1|LinearRegression}} {{metoda-ml-regresja-poglebienie-2|interpreting coefficients}} {{lex-ml-k-metryki-reg|MAE / RMSE / R²}} {{metoda-ml-regresja-statystyka-1|confidence intervals}} {{metoda-sklearn-narzedzia-leksykon-13|DummyRegressor}}"
   },
   {
    "n": "Classification and metrics",
    "t": "logistic regression, confusion matrix, ROC, imbalanced classes",
    "o": "Predicting a category and a probability. Reading the confusion matrix, precision / recall / F1, the decision threshold and ROC curves — and the pitfall of imbalanced classes, where accuracy lies.",
    "hasla": "{{pojecie-regresja-logistyczna|logistic regression}} {{pojecie-macierz-pomylek|confusion matrix}} {{lex-ml-k-metryki-klas|accuracy / precision / recall}} {{pojecie-roc-auc|ROC and AUC}} {{metoda-ml-klasyfikacja-poglebienie-5|imbalanced classes}} {{metoda-ml-dummy-classifier|DummyClassifier}} {{w:metryki|📏 Metrics}}"
   },
   {
    "n": "Regularization and tuning",
    "t": "Ridge / Lasso, cross-validation, GridSearch",
    "o": "How to stop a model from \"memorizing\" the data (<b>overfitting</b>): a penalty for large weights (Ridge, Lasso), a fair evaluation with <b>cross-validation</b> and searching for the best control settings (GridSearchCV) — on the training set only.",
    "hasla": "{{pojecie-overfitting|overfitting}} {{pojecie-regularyzacja|regularization}} {{pojecie-walidacja-krzyzowa|cross-validation}} {{pojecie-hiperparametr|hyperparameter}} {{metoda-sklearn-narzedzia-leksykon-11|GridSearchCV}} {{metoda-ml-validation-curve|validation_curve}} {{pojecie-krzywa-uczenia|learning curve}}"
   },
   {
    "n": "Algorithm overview and model ensembles",
    "t": "kNN, tree, SVM, random forest, boosting",
    "o": "Other \"engines\" for the same remote: neighbours, trees, SVM — and <b>model ensembles</b> (random forest, gradient boosting), which combine many weaker models into one strong one. Plus PCA, when there are too many columns.",
    "hasla": "{{metoda-ml-przeglad-algorytmow-1|kNN}} {{metoda-ml-drzewo-1|decision tree}} {{pojecie-ensemble|model ensembles}} {{metoda-ml-bagging-boosting|bagging and boosting}} {{metoda-ml-przeglad-algorytmow-4|random forest}} {{metoda-ml-przeglad-algorytmow-5|gradient boosting}}"
   },
   {
    "n": "Neural networks",
    "t": "structure, learning, stable training",
    "o": "Neurons, layers and activation functions; how a network learns (backpropagation, optimizer, epochs, batch) and how to train it stably. In the browser — an MLP network from sklearn.",
    "hasla": "{{pojecie-siec-neuronowa|neural network}} {{pojecie-aktywacja|activation function}} {{pojecie-optymalizator|optimizer}} {{lex-ml-sieci|neural networks}} {{metoda-ml-sieci-neuronowe-1|building a network}} {{metoda-ml-uczenie-sieci-1|training a network}} {{sp-batch-size|batch_size}}"
   },
   {
    "n": "Deep learning",
    "t": "architectures, Keras / PyTorch, CNN",
    "o": "Big networks for images and text: ready architectures and transfer learning, work in Keras / PyTorch and convolutional networks (CNN). These libraries run outside the browser — the compendium has code to run on your own computer.",
    "hasla": "{{lex-ml-k-sieci|from perceptron to CNN}} {{metoda-ml-architektury-transfer-1|architectures and transfer}} {{metoda-ml-keras-pytorch-praktyka-1|Keras / PyTorch in practice}} {{pojecie-konwolucja|convolution}} {{metoda-ml-cnn-wprowadzenie-1|CNN — introduction}}\n# ---------- napisy silnika js/ml-przewodnik.js (_T / _F) ----------"
   }
  ]
 },
 "szuflady": {
  "tytul": "sklearn drawer map — where things are",
  "pod": "scikit-learn is a cupboard with drawers: each drawer (module) holds the tools for one job. You do not have to remember everything — it is enough to know which drawer to reach into. The order is as on the {{w:mapa|work map}}; next to each drawer there is a ready import line to copy. You will practise it in the {{lab:ml|ML playground}} — the imports are added there by themselves.",
  "lista": [
   {
    "co": "Splits the data and checks models fairly: train/test split, cross-validation, parameter tuning."
   },
   {
    "co": "Prepares the columns for the model: scaling numbers and turning text into numbers."
   },
   {
    "co": "Fills in missing values (NaN) with a value computed on the training set — the median, the mean or the most frequent one."
   },
   {
    "co": "Different preparation for different columns at once (e.g. scale the numbers, OneHot-encode the text)."
   },
   {
    "co": "Glues preparation and the model into one object — fit learns everything on the training set only (no data leakage)."
   },
   {
    "co": "Linear models: a line (regression), regression with a penalty (Ridge, Lasso) and logistic regression (classification)."
   },
   {
    "co": "\"Neighbourly\" models: the answer is based on the k most similar examples."
   },
   {
    "co": "Decision trees — a series of \"yes/no\" questions that can be drawn and read."
   },
   {
    "co": "Model ensembles: many trees together (random forest, boosting) — usually the strongest on tables."
   },
   {
    "co": "Support vector machines: a boundary with the widest possible margin between the classes."
   },
   {
    "co": "Simple neural networks (MLP) — layers of neurons trained with gradient descent."
   },
   {
    "co": "Grouping without y: the model itself looks for similar examples (e.g. customer segments)."
   },
   {
    "co": "Fewer columns, almost the same information: PCA squeezes many features into a few components."
   },
   {
    "co": "Quality measures: how often the model hits (classification), how much it is off (regression), how clear the groups are."
   },
   {
    "co": "Feature selection: throw out constant columns, keep the best ones — separately or together with the model."
   },
   {
    "co": "Looking inside a trained model: which features it really needs."
   },
   {
    "co": "Wrappers for many classes and many labels: a separate model \"this class or the rest\"."
   },
   {
    "co": "Corrects the model's \"probabilities\", so that 0.9 really means about 90%."
   },
   {
    "co": "Common foundations of all models — e.g. a fresh, untrained copy of a model."
   },
   {
    "co": "Baseline models that do not look at X (the most frequent class, the mean) — your model has to beat them clearly."
   }
  ],
  "leg": "Rule: drawer = module, tool = class (capital letter, e.g. StandardScaler) or function (lower case, e.g. train_test_split). You create a class with brackets and train it with .fit; you simply call a function. A missing import gives NameError: \"name … is not defined\"."
 },
 "karty": [
  {
   "nazwa": "Linear regression",
   "rodzaj": "number",
   "znaczki": [
    null,
    "number"
   ],
   "lead": "A model that draws the best straight line through a cloud of points — and reads from it \"how much the result grows when a feature grows by 1\".",
   "doCzego": "Predicts a <b>number</b>: a flat price, a delivery time, sales, disease progression. The best <b>start</b> for any regression and the easiest model to explain: each feature has its own \"weight\" = how much it changes the result. {{pojecie-regresja|regression}}",
   "jakMysli": {
    "leg": "It looks for the line with the smallest sum of squared vertical distances (red ticks = errors) — \"the least squares method\". {{metoda-ml-regresja-poglebienie-1|OLS from scratch}}"
   },
   "kiedy": {
    "tak": "the relationship is roughly \"a straight line\"; you want to know <i>by how much</i>, not just <i>how much</i>; always as a reference point for harder models.",
    "nie": "the relationship is clearly curved (e.g. saturation) — then a tree / forest or adding features like x²; features very similar to each other — then Ridge / Lasso."
   },
   "pokretla": {
    "intro": "Almost none — and that is an advantage.",
    "lista": [
     "{{sp-fit-intercept|fit_intercept}} — whether the line may miss 0 (leave <code>True</code>).",
     "The real \"control\" is <b>feature selection</b>: which columns you put into X.",
     "When you need a strength control — that is Ridge / Lasso ({{sp-alpha|alpha}}): {{w:karta/ridge|Ridge / Lasso card}} {{metoda-ml-regularyzacja-1|Ridge}} {{metoda-ml-regularyzacja-2|Lasso}}."
    ]
   },
   "suwak": {
    "etyk": "TURN IT: NOISE IN THE DATA → HOW WELL THE LINE FITS (COMPUTED LIVE)",
    "leg": "Made-up data: the true rule \"price = 50k + 6k per m²\" plus random noise. The line is computed with least squares — just like <code>LinearRegression</code>. MAE and R² are computed here on the same points — only to show the fit; in a real project you compute them on the test set (step 6 of the map)."
   },
   "czytanie": "<b>Coefficient</b> ({{sa-coef|coef_}}): how much the result changes when a feature grows by 1 (the rest unchanged). <b>Intercept</b> ({{sa-intercept|intercept_}}): the result when all features = 0.<br><b>MAE</b>: how much you are wrong on average, in units of the target. <b>R²</b>: what part of the variation the model explains (1 = perfectly, 0 = like guessing the mean).<br>On diabetes: test <b>R² 0.485</b>, <b>MAE 41.5</b> points of disease progression (scale 25–346). Baseline model: MAE 65.5 — so the model really helps, although half of the variation stays unexplained. {{metoda-ml-blad-metryki-regresji-2|MAE}} {{metoda-ml-r2|R²}}",
   "pulapki": [
    "<b>Similar features spoil the coefficients.</b> In diabetes s1 and s2 (total and LDL cholesterol) have a correlation of 0.90 — the model gives them weights <b>−919</b> and <b>+508</b>: opposite signs, huge numbers, although they mean almost the same. Prediction works, but you must not read \"by how much\" → {{metoda-ml-regresja-poglebienie-4|VIF}} {{metoda-ml-regularyzacja-1|Ridge}}",
    "<b>The size of a coefficient depends on the units.</b> Compare the effect of features only after scaling ({{metoda-ml-generalizacja-cv-leakage-api-2|StandardScaler}}) — then \"importance\" is the absolute value of the weight. {{metoda-ml-regresja-poglebienie-2|standardized coefficients}}"
   ],
   "porownaj": {
    "etyk": "8 · COMPARE WITH (DIABETES, SAME SPLIT, TEST)",
    "kol": [
     null,
     null,
     null,
     "what it means"
    ],
    "wiersze": [
     [
      "Baseline model (mean)",
      null,
      null,
      "reference point — \"I know nothing\""
     ],
     [
      "Regression with BMI only",
      null,
      null,
      "one feature already gives a lot"
     ],
     [
      "Regression, all 10 features",
      null,
      null,
      "more features → better, but not twice as good"
     ]
    ],
    "linki": "{{w:karta/ridge|card: Ridge / Lasso}} {{w:karta/drzewo|card: Tree (Regressor)}} {{lab:zywe/metoda-ml-regularyzacja-1|Live formulas → Ridge regularization}} {{lab:zywe/pojecie-ols|Live formulas → Regression — least squares}} {{lab:ml|Lab → ML playground}} {{metoda-ml-regresja-liniowa-baseline-api-1|Lexicon: LinearRegression}}"
   },
   "sciezka": {
    "zadanieT": "How much does each square metre cost?"
   },
   "potem": [
    "<b>Is the model better than guessing?</b> MAE 41.5 only means something next to the baseline model (65.5). Always compare with {{metoda-sklearn-narzedzia-leksykon-13|DummyRegressor}}.",
    "<b>Are the errors random?</b> Plot the residuals (true value − predicted). A visible pattern in the residuals means a straight line is not enough → {{metoda-ml-regresja-poglebienie-3|residual diagnostics}}.",
    "<b>Can the weights be read?</b> s1 and s2 have a correlation of 0.90 and weights of −919 and +508. Check the {{metoda-ml-regresja-poglebienie-4|VIF}}, and if it is high, try {{w:karta/ridge|Ridge / Lasso}}.",
    "<b>How certain is a weight?</b> {{metoda-ml-sm-ols|statsmodels OLS}} shows the confidence interval and p-value of each weight — the {{metoda-ml-regresja-statystyka-4|summary()}} table."
   ],
   "hasla": [
    [
     null,
     null,
     "a line through the points — weights and intercept"
    ],
    [
     null,
     "OLS from scratch",
     "where the slope and intercept come from"
    ],
    [
     null,
     "standardised coefficients",
     "which feature weighs more when the units differ"
    ],
    [
     null,
     "residual diagnostics",
     "are the errors random"
    ],
    [
     null,
     null,
     "which features duplicate each other"
    ],
    [
     null,
     null,
     "a curve instead of a line: add x² and feature products"
    ],
    [
     null,
     null,
     "the same line with a table of statistics"
    ],
    [
     null,
     null,
     "regression written as a formula \"y ~ x1 + x2\""
    ],
    [
     null,
     null,
     "how to read the results table (R², F)"
    ],
    [
     null,
     null,
     "the confidence interval of each weight"
    ],
    [
     null,
     null,
     "the interval for a single prediction"
    ],
    [
     null,
     null,
     "does a weight really differ from zero"
    ],
    [
     null,
     null,
     "the points that pull the line hardest"
    ],
    [
     null,
     null,
     "is the spread of errors the same everywhere"
    ],
    [
     null,
     null,
     "standard errors robust to uneven spread"
    ],
    [
     null,
     null,
     "a line robust to outliers"
    ],
    [
     null,
     null,
     "a \"safety margin\" line — a quantile instead of the mean"
    ],
    [
     null,
     null,
     "the same line learned in small steps (large data)"
    ]
   ]
  },
  {
   "rodzaj": "number",
   "znaczki": [
    null,
    "number"
   ],
   "lead": "Linear regression with a \"brake\" on the weights: you pay a penalty for every large weight, so the model chooses simpler, calmer coefficients. Lasso can set a weight to zero — that is, throw a feature out.",
   "doCzego": "Predicts a <b>number</b>, like ordinary linear regression. You reach for it when there are many features or they are similar to each other — then ordinary regression gives strange, huge weights. Ridge calms them down, Lasso also <b>picks the features itself</b> (the rest get weight 0). {{pojecie-regularyzacja|regularization}} {{pojecie-overfitting|overfitting}}",
   "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><line x1=\"10\" y1=\"70\" x2=\"320\" y2=\"70\" stroke=\"#9a907c\"/><text x=\"55\" y=\"135\" font-size=\"10\" text-anchor=\"middle\" fill=\"#5b5346\">no penalty</text><text x=\"165\" y=\"135\" font-size=\"10\" text-anchor=\"middle\" fill=\"#5b5346\">Ridge (alpha 0.1)</text><text x=\"275\" y=\"135\" font-size=\"10\" text-anchor=\"middle\" fill=\"#5b5346\">Lasso (alpha 0.1)</text><rect x=\"22\" y=\"70\" width=\"14\" height=\"56.4\" fill=\"#c62f22\"/><rect x=\"40\" y=\"38.8\" width=\"14\" height=\"31.2\" fill=\"#3d6a8a\"/><rect x=\"58\" y=\"37.4\" width=\"14\" height=\"32.6\" fill=\"#3d6a8a\"/><rect x=\"76\" y=\"27.3\" width=\"14\" height=\"42.7\" fill=\"#3d6a8a\"/><rect x=\"132\" y=\"70\" width=\"14\" height=\"7.2\" fill=\"#c62f22\"/><rect x=\"150\" y=\"70\" width=\"14\" height=\"5\" fill=\"#c62f22\"/><rect x=\"168\" y=\"39.7\" width=\"14\" height=\"30.3\" fill=\"#3d6a8a\"/><rect x=\"186\" y=\"47.5\" width=\"14\" height=\"22.5\" fill=\"#3d6a8a\"/><rect x=\"242\" y=\"70\" width=\"14\" height=\"5.2\" fill=\"#c62f22\"/><line x1=\"260\" y1=\"70\" x2=\"274\" y2=\"70\" stroke=\"#23262f\" stroke-width=\"3\"/><rect x=\"278\" y=\"36.8\" width=\"14\" height=\"33.2\" fill=\"#3d6a8a\"/><rect x=\"296\" y=\"44.3\" width=\"14\" height=\"25.7\" fill=\"#3d6a8a\"/><text x=\"29\" y=\"12\" font-size=\"9\" fill=\"#7a705f\" font-family=\"monospace\">s1 s2 bmi s5</text><text x=\"139\" y=\"12\" font-size=\"9\" fill=\"#7a705f\" font-family=\"monospace\">s1 s2 bmi s5</text><text x=\"249\" y=\"12\" font-size=\"9\" fill=\"#7a705f\" font-family=\"monospace\">s1 s2 bmi s5</text><text x=\"267\" y=\"64\" font-size=\"9\" fill=\"#23262f\" text-anchor=\"middle\">0</text></svg>",
    "leg": "The real weights of 4 features from diabetes. Without a penalty s1 and s2 (total and LDL cholesterol, correlation 0.90) get −919 and +508 — they \"cancel each other out\". Ridge (alpha 0.1) cuts them to −118 and −81, Lasso throws out s2 (weight 0). The model looks for weights that predict well <i>and</i> are not too large. {{metoda-ml-regularyzacja-1|Ridge}} {{metoda-ml-regularyzacja-2|Lasso}}"
   },
   "kiedy": {
    "tak": "many features, features similar to each other (the LinearRegression coefficients \"go crazy\"); you want the model to point out the important features itself (Lasso); little data compared with the number of features.",
    "nie": "the relationship is clearly curved — a penalty will not turn a line into a curve (then a tree / forest / boosting); there are only a few independent features — the gain will be tiny (here 0.485 → 0.492)."
   },
   "pokretla": {
    "tytul": "4 · CONTROLS (THE 2–3 MOST IMPORTANT)",
    "lista": [
     "{{sp-alpha|alpha}} — the strength of the penalty. More → smaller weights, a simpler model (Lasso zeroes more and more features); too much → the model \"knows nothing\" (underfitting). Less → closer and closer to ordinary regression.",
     "<b>Ridge or Lasso</b> — Ridge shrinks all weights but zeroes none; Lasso zeroes the weaker features. In between: {{metoda-ml-regularyzacja-3|ElasticNet}} with {{sp-l1-ratio|l1_ratio}}.",
     "{{sp-alphas|alphas}} in {{metoda-ml-regularyzacja-4|RidgeCV / LassoCV}} — a list of alpha values to check with cross-validation; the model picks the best one itself."
    ]
   },
   "suwak": {
    "etyk": "TURN IT: alpha × RIDGE / LASSO → WEIGHTS AND TEST R² (REAL RESULTS, DIABETES)",
    "leg": "Diabetes (the features in this dataset are already scaled), 75/25 split, random_state=42; every combination computed in sklearn 1.4.2. The weight scale is fixed — you can see how the penalty squeezes them. Red = negative weight, \"0\" without a bar = feature thrown out. R² bars from 0 to 0.6.",
    "miary": [
     {
      "n": "training R²"
     }
    ],
    "info": [
     "non-zero weights"
    ],
    "wektor": {
     "n": "FEATURE WEIGHTS (coef_) — FIXED SCALE"
    },
    "w": {
     "0.0": {
      "c": "Almost zero penalty — Ridge works almost like ordinary linear regression (there s1 = −919, s2 = 508): s1 = −815, s2 = 428 (huge, opposite signs), test R² 0.485."
     },
     "1.0": {
      "c": "Almost zero penalty — Ridge works like ordinary linear regression: s1 = −427, s2 = 127 (huge, opposite signs), test R² 0.487."
     },
     "2.0": {
      "c": "The best test for Ridge: R² 0.492. The penalty calmed s1 and s2 (now −118 and −81), and the model is even a bit more accurate than without a penalty (0.485). All 10 weights are still non-zero — Ridge shrinks, it does not throw out."
     },
     "3.0": {
      "c": "Penalty too strong: all weights shrink (bmi 417 instead of ~530), test R² drops to 0.488 — the model is underfitted. Ridge still zeroes no weight."
     },
     "4.0": {
      "c": "Penalty too strong: all weights shrink (bmi 278 instead of ~530), test R² drops to 0.438 — the model is underfitted. Ridge still zeroes no weight."
     },
     "5.0": {
      "c": "Penalty too strong: all weights shrink (bmi 151 instead of ~530), test R² drops to 0.320 — the model is underfitted. Ridge still zeroes no weight."
     },
     "6.0": {
      "c": "Penalty too strong: all weights shrink (bmi 60 instead of ~530), test R² drops to 0.156 — the model is underfitted. Ridge still zeroes no weight."
     },
     "7.0": {
      "c": "Very strong penalty: all weights squeezed almost to zero (bmi 7), test R² 0.009 — almost like guessing the mean."
     },
     "0.1": {
      "c": "Almost zero penalty — Lasso works like ordinary linear regression: s1 = −854, s2 = 460 (huge, opposite signs), test R² 0.485."
     },
     "1.1": {
      "c": "Almost zero penalty — Lasso works like ordinary linear regression: s1 = −485, s2 = 167 (huge, opposite signs), test R² 0.488."
     },
     "2.1": {
      "c": "The best test in the whole grid: R² 0.502 with only 7 features out of 10. Lasso zeroed: age, s2, s4 — the rest of the model copes without them."
     },
     "3.1": {
      "c": "Only 5 features are left: sex, bmi, bp, s3, s5. A simpler model, test R² 0.490 — still good."
     },
     "4.1": {
      "c": "Only 3 features are left: bmi, bp, s5. A simpler model, test R² 0.379 — too simple, accuracy drops (underfitting)."
     },
     "5.1": {
      "c": "The penalty is so large that Lasso zeroed <b>all</b> weights. Model = always the mean, test R² −0.014 — exactly like DummyRegressor. Too large an alpha = the model knows nothing."
     },
     "6.1": {
      "c": "The penalty is so large that Lasso zeroed <b>all</b> weights. Model = always the mean, test R² −0.014 — exactly like DummyRegressor. Too large an alpha = the model knows nothing."
     },
     "7.1": {
      "c": "The penalty is so large that Lasso zeroed <b>all</b> weights. Model = always the mean, test R² −0.014 — exactly like DummyRegressor. Too large an alpha = the model knows nothing."
     }
    }
   },
   "czytanie": "You read the <b>weights</b> ({{sa-coef|coef_}}) as in linear regression — how much the result grows when a feature grows by 1 — but they are <b>more cautious</b>: Ridge (alpha 0.1) gives s1 = −118 and s2 = −81 instead of −919 and +508. <b>Weight 0 in Lasso</b> = the feature takes no part in the prediction (at alpha 0.1: age, s2 and s4).<br>You compare <b>test R²</b> with regression without a penalty (0.485): Ridge 0.492, Lasso 0.502 — the penalty helped only a little, but the model is simpler and the weights can be read. When R² falls as alpha grows — the penalty is already too large. {{metoda-ml-r2|R²}} {{metoda-ml-regresja-poglebienie-2|standardized coefficients}}",
   "pulapki": [
    "<b>Too large an alpha kills the model.</b> Lasso with alpha ≥ 3 zeroes all 10 weights — test R² <b>−0.014</b>, exactly as much as {{metoda-sklearn-narzedzia-leksykon-13|DummyRegressor}} (always the mean). Check how many weights are left: <code>(model.coef_ != 0).sum()</code>.",
    "<b>The penalty depends on the units.</b> The same data with age ×10 and bmi ×100 (e.g. other units): Lasso(alpha=0.1) throws out other features (keeps age, zeroes s6) and gives test 0.492 instead of 0.502. With {{metoda-ml-generalizacja-cv-leakage-api-2|StandardScaler}} in a Pipeline both variants give the same: 0.487. Before Ridge / Lasso — scale.",
    "<b>Do not choose alpha on the test set.</b> On the test set alpha 0.1 is best, but {{metoda-ml-regularyzacja-4|RidgeCV / LassoCV}} (validation on the training set only, the same grid) picks 0.001 → test 0.485. The honest result is 0.485 — \"0.502\" came from peeking at the test set. {{metoda-sklearn-narzedzia-leksykon-11|GridSearchCV}}"
   ],
   "kod": "from sklearn.datasets import load_diabetes\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import Ridge, Lasso\n\nX, y = load_diabetes(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)\nridge = Ridge(alpha=0.1).fit(X_train, y_train)\nlasso = Lasso(alpha=0.1).fit(X_train, y_train)\nprint(round(ridge.score(X_test, y_test), 3), round(lasso.score(X_test, y_test), 3))\nprint((lasso.coef_ != 0).sum(), \"of 10 features left in Lasso\")",
   "wynik": "0.492 0.502\n7 of 10 features left in Lasso",
   "porownaj": {
    "etyk": "8 · COMPARE WITH (DIABETES, SAME SPLIT, TEST)",
    "kol": [
     null,
     null,
     null,
     "what it means"
    ],
    "wiersze": [
     [
      "Baseline model (mean)",
      null,
      null,
      "reference point — \"I know nothing\""
     ],
     [
      "Linear regression (no penalty)",
      null,
      null,
      "start; s1 / s2 weights unreadable"
     ],
     [
      "Ridge (alpha=0.1)",
      null,
      null,
      "the same 10 features, calmer weights"
     ],
     [
      "Lasso (alpha=0.1)",
      null,
      null,
      "only 7 features, result without loss"
     ],
     [
      null,
      null,
      null,
      "penalty too large: 3 features left, model too simple"
     ]
    ],
    "linki": "{{w:karta/reglin|card: Linear regression}} {{w:karta/gb|card: Gradient Boosting}} {{lab:zywe/metoda-ml-regularyzacja-1|Live formulas → Ridge regularization}} {{metoda-ml-regularyzacja-1|Lexicon: Ridge}} {{metoda-ml-regularyzacja-2|Lexicon: Lasso}} {{metoda-ml-regularyzacja-3|ElasticNet}} {{metoda-ml-regresja-poglebienie-4|VIF}}"
   },
   "sciezka": {
    "zadanieT": "Ridge: a brake for overconfident coefficients"
   },
   "potem": [
    "<b>How many features are really left?</b> Count the non-zero weights: <code>(model.coef_ != 0).sum()</code>. Lasso with alpha 0.1 kept 7 of 10, and with alpha ≥ 3 — none.",
    "<b>Did you choose alpha fairly?</b> Pick it with validation on the training set ({{metoda-ml-regularyzacja-4|RidgeCV}}, {{metoda-ml-lasso-cv|LassoCV}}), not on the test set. Here the honest result is 0.485, not 0.502.",
    "<b>Are the features on the same scale?</b> The penalty depends on the units. Put {{metoda-ml-generalizacja-cv-leakage-api-2|StandardScaler}} in a Pipeline before the model.",
    "<b>Did the penalty help at all?</b> Compare the test R² with {{w:karta/reglin|regression without a penalty}} (0.485). When the gain is small, calm weights matter more than the score."
   ],
   "hasla": [
    [
     null,
     null,
     "L2 brake — all weights smaller, none drops to zero"
    ],
    [
     null,
     null,
     "L1 brake — weak features get weight 0"
    ],
    [
     null,
     null,
     "a mix of Ridge and Lasso (l1_ratio)"
    ],
    [
     null,
     null,
     "Ridge picks alpha itself with validation"
    ],
    [
     null,
     null,
     "Lasso picks alpha itself with validation"
    ],
    [
     null,
     null,
     "choosing alpha and l1_ratio at once"
    ],
    [
     null,
     null,
     "a prediction together with how sure the model is about it"
    ]
   ]
  },
  {
   "nazwa": "Logistic regression",
   "rodzaj": "category",
   "znaczki": [
    null,
    "category"
   ],
   "lead": "A model that collects \"points for and against\" from every feature, turns their sum into a chance from 0 to 1 — and only then decides with a threshold: yes or no.",
   "doCzego": "Predicts a <b>category</b>: malignant / benign, will buy / will not buy, will leave / will stay (also 3+ classes). Despite the name it is <b>classification</b>, not regression. It gives not only an answer but also a <b>probability</b> — thanks to that you can choose the threshold yourself. The best start for any classification. {{pojecie-regresja-logistyczna|logistic regression}} {{pojecie-klasyfikacja|classification}}",
   "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><line x1=\"20\" y1=\"70\" x2=\"310\" y2=\"70\" stroke=\"#9a907c\" stroke-dasharray=\"4 4\"/><text x=\"312\" y=\"66\" font-size=\"9\" fill=\"#7a705f\" text-anchor=\"end\">threshold 0.5</text><polyline fill=\"none\" stroke=\"#8a6d2f\" stroke-width=\"2.5\" points=\"20,119.9 30,119.8 40,119.7 50,119.5 60,119.2 70,118.7 80,117.9 90,116.8 100,115.0 110,112.4 120,108.5 130,103.1 140,95.7 150,86.4 160,75.7 170,64.3 180,53.6 190,44.3 200,36.9 210,31.5 220,27.6 230,25.0 240,23.2 250,22.1 260,21.3 270,20.8 280,20.5 290,20.3 300,20.2 310,20.1\"/><circle cx=\"40\" cy=\"126\" r=\"4\" fill=\"#c62f22\"/><circle cx=\"70\" cy=\"126\" r=\"4\" fill=\"#c62f22\"/><circle cx=\"105\" cy=\"126\" r=\"4\" fill=\"#c62f22\"/><circle cx=\"140\" cy=\"126\" r=\"4\" fill=\"#c62f22\"/><circle cx=\"185\" cy=\"126\" r=\"4\" fill=\"#c62f22\"/><circle cx=\"150\" cy=\"14\" r=\"4\" fill=\"#3f7a52\"/><circle cx=\"200\" cy=\"14\" r=\"4\" fill=\"#3f7a52\"/><circle cx=\"235\" cy=\"14\" r=\"4\" fill=\"#3f7a52\"/><circle cx=\"270\" cy=\"14\" r=\"4\" fill=\"#3f7a52\"/><circle cx=\"300\" cy=\"14\" r=\"4\" fill=\"#3f7a52\"/><text x=\"6\" y=\"129\" font-size=\"9\" fill=\"#c62f22\">0</text><text x=\"6\" y=\"17\" font-size=\"9\" fill=\"#3f7a52\">1</text><text x=\"165\" y=\"138\" font-size=\"9\" fill=\"#7a705f\" text-anchor=\"middle\">sum of points from the features →</text></svg>",
    "leg": "Each feature gives points (weight × value). The sum goes through the \"S-curve\" (sigmoid) and a chance from 0 to 1 comes out. Above the threshold 0.5 → class 1. Dots: the true classes — the model looks for the weights with which the S-curve separates them best. {{metoda-ml-klasyfikacja-poglebienie-1|sigmoid}} {{metoda-slownik-idiomy-klasyfikacja-1|sigmoid → probability}}"
   },
   "kiedy": {
    "tak": "the border between the classes is roughly \"straight\"; you need a probability and your own threshold; you want to know which features push in which direction; always as a reference point.",
    "nie": "strongly non-linear relationships or \"only when both conditions hold at once\" — then a tree / forest / boosting; unscaled features — StandardScaler first."
   },
   "pokretla": {
    "tytul": "4 · CONTROLS (THE 2–3 MOST IMPORTANT)",
    "lista": [
     "{{sp-alpha|alpha}} — the strength of the penalty (since sklearn 1.10; formerly {{sp-c|C}} = 1 / alpha). Larger alpha → stronger penalty, smaller weights, a more cautious model; too large → underfitting. Smaller alpha → the model fits itself to the training set; too small → overfitting.",
     "{{sp-class-weight|class_weight}} — <code>\"balanced\"</code> gives the rarer class a larger weight → fewer misses, more false alarms. {{metoda-ml-klasyfikacja-poglebienie-5|imbalanced classes}}",
     "{{sp-max-iter|max_iter}} — how many learning steps. Too few → <code>ConvergenceWarning</code> (the model did not get to the end). Scaling usually helps, not just raising max_iter."
    ]
   },
   "suwak": {
    "etyk": "TURN IT: alpha → TRAINING vs TEST AND MISSES (REAL RESULTS, BREAST_CANCER)",
    "leg": "StandardScaler + LogisticRegression(alpha, max_iter=5000), the same split as in the tree card. Bars from 0.85 to 1.00. FN = a malignant case judged benign (the test set has 53 malignant and 90 benign). Every value computed in sklearn 1.4.2 — there the same penalty is called C = 1 / alpha (the page converts it for you); in a new sklearn you write alpha.",
    "par": [
     {
      "pod": "(larger alpha = stronger penalty; the old C = 1 / alpha)"
     }
    ],
    "miary": [
     {
      "n": "training"
     }
    ],
    "info": [
     "missed malignant (FN, of 53)",
     "false alarms (FP, of 90)"
    ],
    "w": [
     {
      "c": "Huge penalty (alpha = 1000): the weights are squeezed (sum of |weights| 1.4), the model is cautious — it misses as many as <b>12 of 53</b> malignant cases. Test 0.916 — underfitting."
     },
     {
      "c": "The penalty is still large: test 0.937, missed malignant cases 8. The model does not yet use the features fully."
     },
     {
      "c": "The penalty is still large: test 0.979, missed malignant cases 2. The model does not yet use the features fully."
     },
     {
      "c": "The best test: 0.986 — the default alpha = 1. Only 1 miss and 1 false alarm. Training–test gap 0.002."
     },
     {
      "c": "Weaker penalty (alpha = 0.1): training 0.991, test 0.972 — the model starts to fit the details of the training set (sum of |weights| 35.2). Misses: 3, false alarms: 1."
     },
     {
      "c": "Weaker penalty (alpha = 0.01): training 0.998, test 0.944 — the model starts to fit the details of the training set (sum of |weights| 114.1). Misses: 3, false alarms: 5."
     },
     {
      "c": "Almost no penalty: training 1.000 (it knows every case), test drops to 0.937, the weights grow (sum of |weights| 261.5). Overfitting: misses 3, false alarms 6."
     }
    ]
   },
   "czytanie": "<code>predict_proba</code> gives the chances for the classes in the order <code>[0, 1]</code> = [malignant, benign]. The first 3 test cases: <b>[0.031 · 0.969]</b>, <b>[1.000 · 0.000]</b>, <b>[0.441 · 0.559]</b> → <code>predict</code> = [1, 0, 1]. The third one: a 44% chance of malignant, and the model says \"benign\" — a case \"on the border\"; with a lower threshold it would raise an alarm. {{metoda-ml-klasyfikacja-poglebienie-2|predict_proba and the threshold}}<br><b>Weights</b> ({{sa-coef|coef_}}, after scaling): a negative weight = a smaller chance of class 1 (benign) = closer to \"malignant\". The strongest in that direction: worst texture −1.25, radius error −1.07, worst symmetry −0.96. {{metoda-ml-logreg-wspolczynniki|odds multiplier}}<br><code>score</code> = accuracy: test <b>0.986</b>; cross-validation on the training set 0.969. {{w:metryki|📏 Metrics}}",
   "pulapki": [
    "<b>Without scaling the model does not finish learning.</b> <code>LogisticRegression()</code> on raw features: <code>ConvergenceWarning</code> (100 steps are too few), test 0.958. With {{metoda-ml-generalizacja-cv-leakage-api-2|StandardScaler}} in a Pipeline: convergence in 19 steps, test 0.986. {{metoda-ml-breast-cancer-klasyfikacja-api-2|Pipeline}}",
    "<b>The old C works the opposite way to alpha.</b> alpha = 1000 (the old C = 0.001) is the <i>strongest</i> penalty: the model misses <b>12 of 53</b> malignant cases (test 0.916). alpha = 0.001 (the old C = 1000) is almost no penalty: training 1.000, test 0.937. In older code a smaller C = a stronger penalty.",
    "<b><code>predict()</code> always uses the threshold 0.5.</b> A case with a 44% chance of malignant gets \"benign\". When a miss costs more, compute <code>predict_proba</code> and set a lower threshold → {{w:metryki|📏 Metrics → threshold}} {{metoda-slownik-idiomy-klasyfikacja-3|the threshold can be tuned}}"
   ],
   "porownaj": {
    "etyk": "8 · COMPARE WITH (BREAST_CANCER, SAME SPLIT, TEST)",
    "kol": [
     null,
     null,
     "missed malignant (of 53)",
     "what it means"
    ],
    "wiersze": [
     [
      "Baseline model (always \"benign\")",
      null,
      null,
      "does not find a single malignant case"
     ],
     [
      "Logistic regression",
      null,
      null,
      "a simple model wins — the border is almost straight"
     ],
     [
      "Tree (max_depth=3)",
      null,
      null,
      "readable rules, but weaker"
     ],
     [
      "Random forest",
      null,
      null,
      "many trees — better than one, still weaker"
     ],
     [
      "SVM (SVC, scaling)",
      null,
      null,
      "almost the same, but without easy weights"
     ]
    ],
    "linki": "{{w:karta/drzewo|card: Tree}} {{w:karta/svm|card: SVM}} {{w:karta/mlp|card: MLP network}} {{w:projekt|📘 Example project (this model step by step)}} {{metoda-ml-breast-cancer-klasyfikacja-api-1|Lexicon: LogisticRegression}} {{metoda-ml-logreg-wieloklasowa|3+ classes}} {{lab:zywe/metoda-ml-klasyfikacja-poglebienie-2|Live formulas → Confusion matrix and threshold}}"
   },
   "sciezka": {
    "zadanieT": "What are your chances of passing the exam?"
   },
   "potem": [
    "<b>How many malignant cases did it miss?</b> Accuracy 0.986 is not everything. Check the {{pojecie-macierz-pomylek|confusion matrix}} and {{metoda-ml-confusion-matrix-metryki-4|recall}} — here 1 missed out of 53 malignant.",
    "<b>Does the 0.5 threshold fit?</b> A test with a 44% chance of malignant was labelled \"benign\". Move the {{pojecie-prog-decyzyjny|threshold}} and see how the mistakes change → {{metoda-ml-klasyfikacja-poglebienie-2|predict_proba and the threshold}}.",
    "<b>Will the result repeat?</b> The test gives 0.986, while cross-validation on the training set gives 0.969. Use {{pojecie-walidacja-krzyzowa|cross-validation}}, not a single split.",
    "<b>Which features push towards \"malignant\"?</b> Turn the weights into an {{metoda-ml-logreg-wspolczynniki|odds ratio}} — compare them only after scaling the features."
   ],
   "hasla": [
    [
     null,
     null,
     "the alpha and class_weight knobs, probability and threshold"
    ],
    [
     null,
     "3+ classes (softmax)",
     "one chance per class, together they add up to 1"
    ],
    [
     null,
     "odds ratio",
     "weights as \"how many times the odds grow\""
    ],
    [
     null,
     null,
     "how a sum of points becomes a chance from 0 to 1"
    ],
    [
     null,
     null,
     "a straight border learned in small steps (large data, partial_fit)"
    ],
    [
     null,
     null,
     "logistic regression with a table of statistics"
    ],
    [
     null,
     null,
     "logistic regression written as a formula"
    ]
   ]
  },
  {
   "rodzaj": "category / number",
   "znaczki": [
    null,
    "category / number"
   ],
   "lead": "A \"tell me who your neighbours are\" model: for a new case it finds the k most similar ones from the training set and gives the answer that most of them point to.",
   "doCzego": "Predicts a <b>category</b> (the neighbours vote) or a <b>number</b> (the mean of the neighbours — <code>KNeighborsRegressor</code>). It learns no weights — it simply <b>remembers</b> the training set and looks for similar cases at every question. Good when \"similar cases have a similar result\": product recommendations, pattern recognition. {{pojecie-knn|kNN}} {{pojecie-odleglosc|distance}}",
   "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><circle cx=\"165\" cy=\"70\" r=\"46\" fill=\"#f3e6c4\" stroke=\"#8a6d2f\" stroke-dasharray=\"4 3\"/><circle cx=\"40\" cy=\"30\" r=\"5\" fill=\"#c62f22\"/><circle cx=\"62\" cy=\"55\" r=\"5\" fill=\"#c62f22\"/><circle cx=\"35\" cy=\"95\" r=\"5\" fill=\"#c62f22\"/><circle cx=\"85\" cy=\"110\" r=\"5\" fill=\"#c62f22\"/><circle cx=\"95\" cy=\"35\" r=\"5\" fill=\"#c62f22\"/><circle cx=\"140\" cy=\"45\" r=\"5\" fill=\"#c62f22\"/><circle cx=\"182\" cy=\"40\" r=\"5\" fill=\"#3f7a52\"/><circle cx=\"195\" cy=\"88\" r=\"5\" fill=\"#3f7a52\"/><circle cx=\"148\" cy=\"96\" r=\"5\" fill=\"#3f7a52\"/><circle cx=\"200\" cy=\"62\" r=\"5\" fill=\"#3f7a52\"/><circle cx=\"240\" cy=\"30\" r=\"5\" fill=\"#3f7a52\"/><circle cx=\"262\" cy=\"80\" r=\"5\" fill=\"#3f7a52\"/><circle cx=\"290\" cy=\"45\" r=\"5\" fill=\"#3f7a52\"/><circle cx=\"250\" cy=\"118\" r=\"5\" fill=\"#3f7a52\"/><circle cx=\"300\" cy=\"105\" r=\"5\" fill=\"#3f7a52\"/><rect x=\"159\" y=\"64\" width=\"12\" height=\"12\" fill=\"#23262f\"/><text x=\"165\" y=\"74\" font-size=\"10\" fill=\"#f3d48a\" text-anchor=\"middle\">?</text><text x=\"165\" y=\"134\" font-size=\"10\" fill=\"#5b5346\" text-anchor=\"middle\">k = 5: 4 green, 1 red → \"green\"</text></svg>",
    "leg": "A new case (?) — the model computes the distance to every training point, takes the 5 nearest (in the circle) and counts the votes. A real example: the first test case has 5 neighbours, all \"benign\" → <code>predict_proba</code> [0.0 · 1.0], and it really is benign. {{pojecie-odleglosc|Euclidean distance}}"
   },
   "kiedy": {
    "tak": "there are few features and they can be compared sensibly (after scaling); \"similar = similar result\"; you want a simple model without training — for comparison with others.",
    "nie": "a lot of data (every prediction searches the whole training set — slow); hundreds of features (in many dimensions \"everyone is far away\"); features in different units without scaling."
   },
   "pokretla": {
    "tytul": "4 · CONTROLS (THE 2–3 MOST IMPORTANT)",
    "lista": [
     "{{sp-n-neighbors|n_neighbors}} (k) — how many neighbours vote. Fewer → a model sensitive to single exceptions (k = 1: overfitting). More → a smoother, \"averaged\" border; too many → underfitting.",
     "{{sp-weights|weights}} — <code>\"uniform\"</code> (each neighbour 1 vote) or <code>\"distance\"</code> (a closer neighbour weighs more).",
     "{{sp-metric|metric}} — how to compute the distance (Euclidean by default). <b>Scaling</b> the features matters more than the metric: {{metoda-ml-generalizacja-cv-leakage-api-2|StandardScaler}}."
    ]
   },
   "suwak": {
    "etyk": "TURN IT: n_neighbors × SCALING → TRAINING vs TEST (REAL RESULTS, BREAST_CANCER)",
    "leg": "KNeighborsClassifier(n_neighbors) with StandardScaler in a Pipeline or without it; the same split as in the other cards. Bars from 0.85 to 1.00. Switch to \"no scaling\" at the same k and compare.",
    "par": [
     null,
     {
      "n": "scaling",
      "w": [
       null,
       "no scaling"
      ]
     }
    ],
    "miary": [
     {
      "n": "training"
     }
    ],
    "info": [
     "missed malignant (FN, of 53)",
     "false alarms (FP, of 90)"
    ],
    "w": {
     "0.0": {
      "c": "k = 1: the model looks at <b>one</b> nearest neighbour. Training 1.000 (every point is its own neighbour), test 0.951 — overfitting: one unusual neighbour decides."
     },
     "1.0": {
      "c": "k = 3: training 0.977, test 0.972. Close to the best — a few neighbours smooth out the noise."
     },
     "2.0": {
      "c": "The best test: 0.979 (k = 5 — this is also the default value). Several neighbours vote — a single exception no longer decides. Misses: 3, false alarms: 0."
     },
     "3.0": {
      "c": "k = 7: training 0.974, test 0.979. Close to the best — a few neighbours smooth out the noise."
     },
     "4.0": {
      "c": "k = 9: test 0.965 — slowly dropping. The more neighbours, the more the model \"averages\" and loses details (misses: 5)."
     },
     "5.0": {
      "c": "k = 15: test 0.958 — slowly dropping. The more neighbours, the more the model \"averages\" and loses details (misses: 6)."
     },
     "6.0": {
      "c": "k = 25: test 0.944 — slowly dropping. The more neighbours, the more the model \"averages\" and loses details (misses: 8)."
     },
     "7.0": {
      "c": "k = 51: 51 neighbours vote — that is already \"half the town\". The border blurs, test 0.937, training 0.948 — underfitting. Missed malignant cases: 8."
     },
     "8.0": {
      "c": "k = 101: 101 neighbours vote — that is already \"half the town\". The border blurs, test 0.937, training 0.925 — underfitting. Missed malignant cases: 9."
     },
     "0.1": {
      "c": "<b>Without scaling</b>: test 0.937 instead of 0.951. The distance is almost only \"worst area\" (hundreds–thousands), and features in fractions (smoothness ~0.1) mean nothing. kNN always with StandardScaler."
     },
     "1.1": {
      "c": "<b>Without scaling</b>: test 0.930 instead of 0.972. The distance is almost only \"worst area\" (hundreds–thousands), and features in fractions (smoothness ~0.1) mean nothing. kNN always with StandardScaler."
     },
     "2.1": {
      "c": "<b>Without scaling</b>: test 0.930 instead of 0.979. The distance is almost only \"worst area\" (hundreds–thousands), and features in fractions (smoothness ~0.1) mean nothing. kNN always with StandardScaler."
     },
     "3.1": {
      "c": "<b>Without scaling</b>: test 0.944 instead of 0.979. The distance is almost only \"worst area\" (hundreds–thousands), and features in fractions (smoothness ~0.1) mean nothing. kNN always with StandardScaler."
     },
     "4.1": {
      "c": "<b>Without scaling</b>: test 0.944 instead of 0.965. The distance is almost only \"worst area\" (hundreds–thousands), and features in fractions (smoothness ~0.1) mean nothing. kNN always with StandardScaler."
     },
     "5.1": {
      "c": "<b>Without scaling</b>: test 0.930 instead of 0.958. The distance is almost only \"worst area\" (hundreds–thousands), and features in fractions (smoothness ~0.1) mean nothing. kNN always with StandardScaler."
     },
     "6.1": {
      "c": "<b>Without scaling</b>: test 0.937 instead of 0.944. The distance is almost only \"worst area\" (hundreds–thousands), and features in fractions (smoothness ~0.1) mean nothing. kNN always with StandardScaler."
     },
     "7.1": {
      "c": "<b>Without scaling</b>: test 0.923 instead of 0.937. The distance is almost only \"worst area\" (hundreds–thousands), and features in fractions (smoothness ~0.1) mean nothing. kNN always with StandardScaler."
     },
     "8.1": {
      "c": "<b>Without scaling</b>: test 0.916 instead of 0.937. The distance is almost only \"worst area\" (hundreds–thousands), and features in fractions (smoothness ~0.1) mean nothing. kNN always with StandardScaler."
     }
    }
   },
   "czytanie": "<code>score</code> on the test set = the share of correct answers: at k = 5 with scaling <b>0.979</b> (3 missed malignant cases, 0 false alarms).<br><code>predict_proba</code> is simply the <b>share of the votes</b>: at k = 5 only the values 0, 0.2, 0.4, 0.6, 0.8, 1 are possible — e.g. 0.6 = \"3 of 5 neighbours say malignant\". The model has no weights or feature importances — the \"explanation\" is the list of neighbours (<code>kneighbors()</code>).<br>Training at k = 1 is always 1.000 — every point is its own nearest neighbour — so training tells you nothing here; look at the test set. {{metoda-ml-przeglad-algorytmow-1|KNeighborsClassifier}}",
   "pulapki": [
    "<b>Without scaling kNN measures the wrong distances.</b> \"worst area\" has values 185–4254, and \"mean smoothness\" 0.053–0.163 — the distance is almost only the area. Test at k = 5: <b>0.930</b> without scaling vs <b>0.979</b> with StandardScaler (misses 6 vs 3). {{metoda-slownik-idiomy-algorytmy-1|kNN/SVM: scale, trees: no}}",
    "<b>k = 1 = learning by heart.</b> Training 1.000, test 0.951 — worse than at k = 5 (0.979). One unusual neighbour decides the result. {{pojecie-overfitting|overfitting}}",
    "<b>Too large a k blurs the border.</b> k = 101: training 0.925, test 0.937 and already <b>9</b> missed malignant cases. Choose k with cross-validation ({{metoda-sklearn-narzedzia-leksykon-11|GridSearchCV}}), not \"by eye\"."
   ],
   "porownaj": {
    "etyk": "8 · COMPARE WITH (BREAST_CANCER, SAME SPLIT, TEST)",
    "kol": [
     null,
     null,
     "missed malignant (of 53)",
     "what it means"
    ],
    "wiersze": [
     [
      "kNN without scaling (k=5)",
      null,
      null,
      "the same model, wrong distances"
     ],
     [
      "kNN with scaling (k=5)",
      null,
      null,
      "simple and effective after scaling"
     ],
     [
      "SVM (SVC, scaling)",
      null,
      null,
      "also computes distances, but learns a border"
     ],
     [
      "Logistic regression",
      null,
      null,
      "the best here, and it also gives feature weights"
     ]
    ],
    "linki": "{{w:karta/svm|card: SVM}} {{w:karta/logreg|card: Logistic regression}} {{w:karta/kmeans|card: k-means (also \"distances\", but without labels)}} {{metoda-ml-przeglad-algorytmow-1|Lexicon: KNeighborsClassifier}} {{pojecie-standaryzacja|standardization}} {{lab:ml|Lab → ML playground}}"
   },
   "sciezka": {
    "zadanieT": "Apple or lemon? Ask the neighbours"
   },
   "potem": [
    "<b>Are the features scaled?</b> Without scaling the test drops from 0.979 to 0.930. Check that {{metoda-ml-generalizacja-cv-leakage-api-2|StandardScaler}} comes before kNN in the Pipeline.",
    "<b>Which k to choose?</b> k = 1 gives a test of 0.951, k = 5 — 0.979, k = 101 — 0.937. Pick k with {{pojecie-walidacja-krzyzowa|cross-validation}} ({{metoda-sklearn-narzedzia-leksykon-11|GridSearchCV}}).",
    "<b>How many malignant cases did it miss?</b> At k = 5: 3 missed and 0 false alarms. Look at the {{pojecie-macierz-pomylek|confusion matrix}}, not only at accuracy.",
    "<b>Who made the decision?</b> List the neighbours of one case: <code>kneighbors()</code> ({{metoda-ml-nearest-neighbors|NearestNeighbors}}). That is the only \"explanation\" kNN gives."
   ],
   "hasla": [
    [
     null,
     null,
     "a vote of k neighbours — n_neighbors and the distance metric"
    ],
    [
     null,
     null,
     "a number = the mean of the neighbours"
    ],
    [
     null,
     null,
     "find the nearest points without predicting (recommendations)"
    ]
   ]
  },
  {
   "nazwa": "Decision tree",
   "rodzaj": "category / number",
   "znaczki": [
    null,
    "category / number"
   ],
   "lead": "A model that asks one \"yes / no\" question about the features after another — like the game \"20 questions\" — and gives the answer at the end of the path.",
   "doCzego": "Predicts a <b>category</b> (malignant / benign, will buy / will not buy) or a <b>number</b> (a price) — the <code>Regressor</code> version. The best when a decision has to be <b>explained to a person</b>: every answer can be read as a path of questions. {{pojecie-klasyfikacja|classification}}",
   "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 150\" class=\"mlp-svg-mini\"><rect x=\"105\" y=\"5\" width=\"120\" height=\"30\" rx=\"5\" fill=\"#2e2f37\"/><text x=\"165\" y=\"24\" font-size=\"9\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">worst radius ≤ 16.8?</text><line x1=\"135\" y1=\"35\" x2=\"75\" y2=\"62\" stroke=\"#8a6d2f\"/><line x1=\"195\" y1=\"35\" x2=\"255\" y2=\"62\" stroke=\"#8a6d2f\"/><text x=\"92\" y=\"52\" font-size=\"10\" fill=\"#3f7a52\">yes</text><text x=\"228\" y=\"52\" font-size=\"10\" fill=\"#c62f22\">no</text><rect x=\"10\" y=\"62\" width=\"130\" height=\"30\" rx=\"5\" fill=\"#2e2f37\"/><text x=\"75\" y=\"81\" font-size=\"9\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">worst concave ≤ 0.14?</text><rect x=\"190\" y=\"62\" width=\"130\" height=\"30\" rx=\"5\" fill=\"#2e2f37\"/><text x=\"255\" y=\"81\" font-size=\"9\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">texture error ≤ 0.47?</text><line x1=\"230\" y1=\"92\" x2=\"215\" y2=\"115\" stroke=\"#8a6d2f\"/><line x1=\"280\" y1=\"92\" x2=\"295\" y2=\"115\" stroke=\"#8a6d2f\"/><rect x=\"175\" y=\"115\" width=\"75\" height=\"28\" rx=\"5\" fill=\"#3f7a52\"/><text x=\"212\" y=\"133\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\">benign</text><rect x=\"255\" y=\"115\" width=\"75\" height=\"28\" rx=\"5\" fill=\"#c62f22\"/><text x=\"292\" y=\"133\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\">malignant</text><line x1=\"50\" y1=\"92\" x2=\"35\" y2=\"115\" stroke=\"#8a6d2f\"/><line x1=\"100\" y1=\"92\" x2=\"120\" y2=\"115\" stroke=\"#8a6d2f\"/><rect x=\"0\" y=\"115\" width=\"75\" height=\"28\" rx=\"5\" fill=\"#3f7a52\"/><text x=\"37\" y=\"133\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\">benign</text><rect x=\"85\" y=\"115\" width=\"80\" height=\"28\" rx=\"5\" fill=\"#c62f22\"/><text x=\"125\" y=\"133\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\">malignant</text></svg>",
    "leg": "A real tree with max_depth=2 on breast_cancer (left branch: yes). The tree itself chooses the question that best separates the classes, then the same in each branch. {{metoda-ml-drzewo-2|export_text}} {{metoda-ml-drzewo-3|plot_tree}}"
   },
   "kiedy": {
    "tak": "the decision has to be explained; a mix of numeric and categorical features; you do not want to scale the data.",
    "nie": "maximum accuracy matters — then a random forest or boosting (many trees together); very little data — a single tree easily \"learns the cases by heart\"."
   },
   "pokretla": {
    "tytul": "4 · CONTROLS (THE 2–3 MOST IMPORTANT)",
    "lista": [
     "{{sp-max-depth|max_depth}} — how many questions in a row. More → more accurate on the training set, but a risk of overfitting. Fewer → simpler, general rules.",
     "{{sp-min-samples-leaf|min_samples_leaf}} — the minimum number of cases at the end of a path. More → rules based on a group, not on a single exception.",
     "{{sp-criterion|criterion}} — how it measures \"order\" in a group (<code>gini</code> / <code>entropy</code>); usually leave the default."
    ]
   },
   "suwak": {
    "etyk": "TURN IT: max_depth → TRAINING vs TEST (REAL RESULTS, BREAST_CANCER)",
    "dodatek": "leaves",
    "wiersze": [
     [
      null,
      null,
      null,
      null,
      "One question: training = test = 0.923. The model is too simple — it has not used the data yet (underfitting)."
     ],
     [
      null,
      null,
      null,
      null,
      "Training 0.958, test fell to 0.909 — with this split the second layer of questions happened not to help. Check with cross-validation, not with one split."
     ],
     [
      null,
      null,
      null,
      null,
      "The best test (0.944) with a training–test gap of 0.033 — this is a sensible setting."
     ],
     [
      null,
      null,
      null,
      null,
      "Test still 0.944, but the training–test gap grew to 0.044, and there are 11 leaves instead of 7. You gained nothing — choose the simpler tree (max_depth=3)."
     ],
     [
      null,
      null,
      null,
      null,
      "Training–test gap 0.058: the tree starts to learn the exceptions by heart (overfitting). Test drops to 0.937."
     ],
     [
      null,
      null,
      null,
      null,
      "Training–test gap 0.061: overfitting. Test 0.937."
     ],
     [
      null,
      null,
      null,
      null,
      "Training 1.000 = the tree knows every case by heart. Test drops to 0.923 (gap 0.077) — overfitting."
     ],
     [
      null,
      null,
      null,
      null,
      "No change compared with 8: with 18 leaves the tree has already split the whole training set, deeper there is nothing left to split."
     ],
     [
      null,
      null,
      null,
      null,
      "No limit (the default): training 1.000, test 0.923 — the same as at 8. That is why it is worth setting max_depth by hand."
     ]
    ],
    "leg": "Bars from 0.85 to 1.00, so that the differences are visible. Every value computed in sklearn (DecisionTreeClassifier, random_state=42)."
   },
   "czytanie": "<code>score</code> on the test set = the share of correct answers (0.944 = 94.4% of tumours recognised correctly).<br>{{sa-feature-importances|feature_importances_}} — how much each feature helped (they add up to 1): <b>worst radius 0.76</b>, worst concave points 0.13, texture error 0.05. At max_depth=3 the tree relies almost on one feature.<br>For a medical decision, how many malignant cases it missed matters more than accuracy → {{pojecie-macierz-pomylek|confusion matrix}} {{metoda-ml-confusion-matrix-metryki-4|recall}} {{w:metryki|📏 Metrics}}",
   "pulapki": [
    "Without {{sp-max-depth|max_depth}} (None): training <b>1.000</b>, test <b>0.923</b> — the tree has 18 leaves and learned the exceptions by heart. At max_depth=3 the test is better: <b>0.944</b>. {{pojecie-overfitting|overfitting}}",
    "Scaling changes nothing: with {{metoda-ml-generalizacja-cv-leakage-api-2|StandardScaler}} and without it — test 0.944. A tree asks \"is it ≤ threshold\", it does not compute distances (unlike kNN and SVM). {{metoda-slownik-idiomy-algorytmy-1|standardization: kNN/SVM yes, trees no}}"
   ],
   "porownaj": {
    "etyk": "8 · COMPARE WITH (SAME SPLIT, TEST)",
    "kol": [
     null,
     null,
     "what it means"
    ],
    "wiersze": [
     [
      "Tree (max_depth=3)",
      null,
      "the easiest to explain"
     ],
     [
      "Random forest",
      null,
      "many trees together — more stable, but harder to explain"
     ],
     [
      "Logistic regression",
      null,
      "on this data a simple linear model wins — \"smarter\" is not always better"
     ]
    ],
    "linki": "{{w:karta/las|card: Random forest}} {{w:karta/logreg|card: Logistic regression}} {{lab:ml|Lab → ML playground: try it yourself}} {{lab:zywe/metoda-ml-generalizacja-cv-leakage-4|Live formulas → Overfitting}} {{metoda-ml-drzewo-1|Lexicon: DecisionTreeClassifier}} {{metoda-ml-przeglad-algorytmow-3|max_depth and overfitting}} {{pojecie-las-losowy|random forest}}"
   },
   "sciezka": {
    "zadanieT": "Who will buy a holiday home?"
   },
   "potem": [
    "<b>How many important cases did it miss?</b> Accuracy 0.944 does not tell you whether the mistakes are missed malignant tumours. Check the {{pojecie-macierz-pomylek|confusion matrix}} and {{metoda-ml-confusion-matrix-metryki-4|recall}}.",
    "<b>Is the result just luck?</b> With one split, max_depth=2 came out worse than 1. Compare depths with {{pojecie-walidacja-krzyzowa|cross-validation}}.",
    "<b>What does it base its decisions on?</b> Print the rules ({{metoda-ml-drzewo-2|export_text}}) and the feature importances ({{sa-feature-importances|feature_importances_}}). One feature with importance 0.76 is a signal to check the data.",
    "<b>Would many trees do better?</b> When accuracy matters more than readability, try a {{w:karta/las|random forest}} or {{w:karta/gb|boosting}}."
   ],
   "hasla": [
    [
     null,
     null,
     "a tree for categories — the max_depth and min_samples_leaf knobs on the decision boundary plot"
    ],
    [
     null,
     null,
     "a tree for numbers — a step line instead of a straight one"
    ],
    [
     null,
     null,
     "gini or entropy — how the tree measures \"mess\""
    ],
    [
     null,
     "max_depth and overfitting",
     "train vs test as the depth grows"
    ],
    [
     null,
     null,
     "the tree's rules as text"
    ],
    [
     null,
     null,
     "a drawing of the tree"
    ],
    [
     null,
     null,
     "pruning a grown tree (Parameter and attribute glossary)"
    ]
   ]
  },
  {
   "nazwa": "Random forest",
   "rodzaj": "category / number",
   "znaczki": [
    null,
    "category / number"
   ],
   "lead": "A hundred decision trees, each of which learned on slightly different data — and the answer is the result of their vote. Like asking many doctors instead of one.",
   "doCzego": "Predicts a <b>category</b> or a <b>number</b> (<code>RandomForestRegressor</code> — the mean of the trees). A very strong \"starting model\": it works well almost without tuning, needs no scaling, copes with non-linear relationships. You pay with readability — you cannot read 100 trees like one. {{pojecie-las-losowy|random forest}} {{pojecie-ensemble|ensemble}}",
   "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><g fill=\"#2e2f37\"><circle cx=\"45\" cy=\"18\" r=\"7\"/><circle cx=\"28\" cy=\"45\" r=\"6\"/><circle cx=\"62\" cy=\"45\" r=\"6\"/><circle cx=\"135\" cy=\"18\" r=\"7\"/><circle cx=\"118\" cy=\"45\" r=\"6\"/><circle cx=\"152\" cy=\"45\" r=\"6\"/><circle cx=\"225\" cy=\"18\" r=\"7\"/><circle cx=\"208\" cy=\"45\" r=\"6\"/><circle cx=\"242\" cy=\"45\" r=\"6\"/></g><g stroke=\"#8a6d2f\"><line x1=\"45\" y1=\"18\" x2=\"28\" y2=\"45\"/><line x1=\"45\" y1=\"18\" x2=\"62\" y2=\"45\"/><line x1=\"135\" y1=\"18\" x2=\"118\" y2=\"45\"/><line x1=\"135\" y1=\"18\" x2=\"152\" y2=\"45\"/><line x1=\"225\" y1=\"18\" x2=\"208\" y2=\"45\"/><line x1=\"225\" y1=\"18\" x2=\"242\" y2=\"45\"/><line x1=\"45\" y1=\"70\" x2=\"290\" y2=\"108\"/><line x1=\"135\" y1=\"70\" x2=\"290\" y2=\"108\"/><line x1=\"225\" y1=\"70\" x2=\"290\" y2=\"108\"/></g><rect x=\"13\" y=\"58\" width=\"64\" height=\"18\" rx=\"4\" fill=\"#3f7a52\"/><text x=\"45\" y=\"71\" font-size=\"10\" fill=\"#fff\" text-anchor=\"middle\">benign</text><rect x=\"103\" y=\"58\" width=\"64\" height=\"18\" rx=\"4\" fill=\"#c62f22\"/><text x=\"135\" y=\"71\" font-size=\"10\" fill=\"#fff\" text-anchor=\"middle\">malignant</text><rect x=\"193\" y=\"58\" width=\"64\" height=\"18\" rx=\"4\" fill=\"#3f7a52\"/><text x=\"225\" y=\"71\" font-size=\"10\" fill=\"#fff\" text-anchor=\"middle\">benign</text><rect x=\"245\" y=\"100\" width=\"82\" height=\"28\" rx=\"5\" fill=\"#3f7a52\"/><text x=\"286\" y=\"118\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\">benign 2:1</text><text x=\"12\" y=\"100\" font-size=\"9.5\" fill=\"#5b5346\">each tree: a random sample of rows</text><text x=\"12\" y=\"113\" font-size=\"9.5\" fill=\"#5b5346\">+ random features at each question</text><text x=\"12\" y=\"126\" font-size=\"9.5\" fill=\"#5b5346\">→ each one is wrong differently</text></svg>",
    "leg": "A single tree is \"nervous\" — a small change in the data gives a different tree. A forest trains many different trees (random samples of rows and features) and votes. The mistakes of single trees cancel out, what they agree on remains. {{metoda-slownik-idiomy-algorytmy-2|bagging vs boosting}} {{metoda-ml-bagging-boosting|bagging}}"
   },
   "kiedy": {
    "tak": "you need a strong result fast, without long tuning; the data has non-linear relationships and a mix of features; you want to know roughly which features are important.",
    "nie": "the decision has to be explained step by step (then a single tree or logistic regression); you need a very small, fast model; the data is \"almost linear\" — here logistic regression wins (0.986 vs 0.958)."
   },
   "pokretla": {
    "tytul": "4 · CONTROLS (THE 2–3 MOST IMPORTANT)",
    "lista": [
     "{{sp-n-estimators|n_estimators}} — how many trees. More → a more stable result (it depends less on chance), but longer computing. A forest <b>does not overfit</b> because of the number of trees — after a while it simply stops improving.",
     "{{sp-max-depth|max_depth}} / {{sp-min-samples-leaf|min_samples_leaf}} — how deep the trees are. No limit by default; a limit is useful with small, noisy data.",
     "{{sp-max-features|max_features}} — how many random features a tree looks at for each question (by default √number of features). Fewer → more varied trees. {{metoda-ml-przeglad-algorytmow-4|RandomForestClassifier}}"
    ]
   },
   "suwak": {
    "etyk": "TURN IT: n_estimators → TEST AND STABILITY (REAL RESULTS, BREAST_CANCER)",
    "leg": "RandomForestClassifier(n_estimators, random_state=42), without scaling (trees do not need it). Bars from 0.85 to 1.00. \"Stability\" = the same model trained with 5 different random_state values (0, 1, 2, 3, 42) — how much the result depends on chance.",
    "par": [
     {
      "pod": "(number of trees)"
     }
    ],
    "miary": [
     {
      "n": "training"
     }
    ],
    "info": [
     "test at 5 different random_state values (min – max)"
    ],
    "w": [
     {
      "c": "1 tree = an ordinary tree without a limit, trained on a random sample: test 0.923. At 5 different random_state values the test jumps from 0.923 to 0.951 — very unstable."
     },
     {
      "c": "3 trees: test 0.944. Voting already helps, but the result still depends on chance: 0.944–0.972 over 5 seeds."
     },
     {
      "c": "5 trees: test 0.937. Voting already helps, but the result still depends on chance: 0.937–0.965 over 5 seeds."
     },
     {
      "c": "10 trees: test 0.951. Voting already helps, but the result still depends on chance: 0.944–0.972 over 5 seeds."
     },
     {
      "c": "25 trees: test 0.951, over 5 seeds 0.951–0.965 — more and more stable."
     },
     {
      "c": "50 trees: test 0.951, over 5 seeds 0.951–0.958 — more and more stable."
     },
     {
      "c": "The default 100 trees: test 0.958, and exactly 0.958 for each of the 5 seeds — the result no longer depends on chance. This is usually where you stop."
     },
     {
      "c": "200 trees: test 0.958 (seeds: always 0.958) — more trees no longer give anything, they only take longer to compute. But they also <b>do no harm</b>: a forest does not overfit because of the number of trees."
     },
     {
      "c": "500 trees: test 0.958 (seeds: always 0.958) — more trees no longer give anything, they only take longer to compute. But they also <b>do no harm</b>: a forest does not overfit because of the number of trees."
     }
    ]
   },
   "czytanie": "<code>score</code> on the test set = the share of correct answers: <b>0.958</b> (4 missed malignant cases, 2 false alarms). Training is almost always 1.000 — trees without a limit know the training set by heart — so <b>training tells you nothing here</b>. Instead of a separate set you can use <code>oob_score=True</code>: each tree is checked on the rows it has not seen → here 0.962.<br>{{sa-feature-importances|feature_importances_}} (they add up to 1): worst area 0.150, worst concave points 0.127, mean concave points 0.105, worst radius 0.087, worst perimeter 0.080. <code>predict_proba</code> = the share of the trees voting for a class (0.7 = 70 of 100 trees).",
   "pulapki": [
    "<b>Training 1.000 is not a success.</b> With ≥ 5 trees the forest scores 1.000 on the training set — and 0.937–0.958 on the test set. Evaluate on the test set or with <code>oob_score_</code> (0.962). {{pojecie-overfitting|overfitting}}",
    "<b>Feature importance gets split between \"twins\".</b> The tumour size is measured by 3 features (worst area 0.150, worst radius 0.087, worst perimeter 0.080) — the forest divides the importance between them. A single tree (max_depth=3) gave almost everything to one: worst radius 0.76. Low importance ≠ a meaningless feature.",
    "<b>Few trees = a lottery result.</b> With 1 tree the test depends on random_state: 0.923–0.951; with 10 trees: 0.944–0.972; with 100: always 0.958. Do not compare models on a forest with only a few trees. {{sp-random-state|random_state}}"
   ],
   "porownaj": {
    "etyk": "8 · COMPARE WITH (BREAST_CANCER, SAME SPLIT, TEST)",
    "kol": [
     null,
     null,
     "missed malignant (of 53)",
     "what it means"
    ],
    "wiersze": [
     [
      "Tree (max_depth=3)",
      null,
      null,
      "one tree — readable, less stable"
     ],
     [
      "Random forest (100 trees)",
      null,
      null,
      "the vote of many trees improves the result"
     ],
     [
      "Gradient Boosting (default)",
      null,
      null,
      "trees trained one after another — no gain here"
     ],
     [
      "Logistic regression",
      null,
      null,
      "on \"almost linear\" data a simple model wins"
     ]
    ],
    "linki": "{{w:karta/drzewo|card: Tree}} {{w:karta/gb|card: Gradient Boosting}} {{metoda-ml-przeglad-algorytmow-4|Lexicon: RandomForestClassifier}} {{metoda-sklearn-narzedzia-leksykon-5|RandomForestRegressor}} {{metoda-ml-porownanie-algorytmow|comparing algorithms with CV}} {{lab:ml|Lab → ML playground}}"
   },
   "sciezka": {
    "zadanieT": "One tree or a whole forest?"
   },
   "potem": [
    "<b>How good is the forest really?</b> A training score of 1.000 says nothing. Look at the test (0.958) or at a score without a separate set: {{sa-oob-score|oob_score_}} (0.962).",
    "<b>Are there enough trees?</b> With 10 trees the test jumps from 0.944 to 0.972, with 100 it stays put. Try several {{sp-random-state|random_state}} values before you compare models.",
    "<b>Which features matter?</b> {{sa-feature-importances|feature_importances_}} splits importance between similar features. Also check {{metoda-ml-n-permutation-importance|permutation_importance}} on the test set.",
    "<b>Would a simpler model do?</b> Logistic regression scores 0.986 here against 0.958. Compare {{w:karta/logreg|logistic regression}} and {{w:karta/gb|boosting}} on the same folds ({{metoda-ml-porownanie-algorytmow|comparing algorithms}})."
   ],
   "hasla": [
    [
     null,
     null,
     "a forest for categories — n_estimators and max_depth"
    ],
    [
     null,
     null,
     "a forest for numbers — the mean of many trees' steps (also ExtraTrees)"
    ],
    [
     null,
     null,
     "a vote of any models trained on random samples"
    ],
    [
     null,
     null,
     "trees trained side by side or one after another"
    ],
    [
     null,
     null,
     "a score on rows the tree has not seen (Parameter and attribute glossary)"
    ]
   ]
  },
  {
   "rodzaj": "category / number",
   "znaczki": [
    null,
    "category / number"
   ],
   "lead": "Trees trained one after another: each next one corrects the errors of all the previous ones — in a small step. Like a student who after each test practises only what they got wrong.",
   "doCzego": "Predicts a <b>number</b> or a <b>category</b>. On tabular data (tables with features) boosting is often the <b>strongest</b> model — but only after tuning. Unlike a forest, when set up badly it can overfit strongly. Shown here on regression (diabetes), because the differences are easiest to see there. {{pojecie-ensemble|ensemble}} {{metoda-slownik-idiomy-algorytmy-2|bagging vs boosting}}",
   "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><line x1=\"20\" y1=\"28\" x2=\"320\" y2=\"28\" stroke=\"#3f7a52\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><text x=\"318\" y=\"22\" font-size=\"10\" fill=\"#3f7a52\" text-anchor=\"end\">true value</text><line x1=\"20\" y1=\"120\" x2=\"320\" y2=\"120\" stroke=\"#9a907c\"/><rect x=\"40\" y=\"70\" width=\"34\" height=\"50\" fill=\"#3d6a8a\"/><rect x=\"110\" y=\"70\" width=\"34\" height=\"50\" fill=\"#3d6a8a\" opacity=\".55\"/><rect x=\"110\" y=\"50\" width=\"34\" height=\"20\" fill=\"#3d6a8a\"/><rect x=\"180\" y=\"50\" width=\"34\" height=\"70\" fill=\"#3d6a8a\" opacity=\".55\"/><rect x=\"180\" y=\"39\" width=\"34\" height=\"11\" fill=\"#3d6a8a\"/><rect x=\"250\" y=\"39\" width=\"34\" height=\"81\" fill=\"#3d6a8a\" opacity=\".55\"/><rect x=\"250\" y=\"33\" width=\"34\" height=\"6\" fill=\"#3d6a8a\"/><g stroke=\"#c62f22\" stroke-width=\"1.5\"><line x1=\"80\" y1=\"28\" x2=\"80\" y2=\"70\"/><line x1=\"150\" y1=\"28\" x2=\"150\" y2=\"50\"/><line x1=\"220\" y1=\"28\" x2=\"220\" y2=\"39\"/><line x1=\"290\" y1=\"28\" x2=\"290\" y2=\"33\"/></g><text x=\"57\" y=\"134\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">tree 1</text><text x=\"127\" y=\"134\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">+ tree 2</text><text x=\"197\" y=\"134\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">+ tree 3</text><text x=\"267\" y=\"134\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">+ tree 4 …</text></svg>",
    "leg": "Tree 1 makes a rough guess. Tree 2 learns the <b>remaining error</b> (the red tick) and adds its correction — multiplied by <code>learning_rate</code>, so as not to \"overshoot\". And so on, until the training error almost disappears — that is why it is easy to overdo it. {{metoda-ml-przeglad-algorytmow-5|GradientBoosting}} {{pojecie-spadek-gradientu|gradient descent}}"
   },
   "kiedy": {
    "tak": "tabular data, accuracy matters; you have time for tuning and cross-validation; non-linear relationships and feature interactions.",
    "nie": "no time for tuning — a random forest gives a good result right away; little data and a lot of noise (easy to overfit); almost linear data — here linear regression has 0.485, and the default boosting only 0.424."
   },
   "pokretla": {
    "tytul": "4 · CONTROLS (THE 2–3 MOST IMPORTANT)",
    "lista": [
     "{{sp-learning-rate|learning_rate}} — how large a part of the correction each tree adds. Less → more cautious, more trees needed, usually a better test. More → faster, but overfitting comes easily.",
     "{{sp-n-estimators|n_estimators}} — how many trees in a row. Unlike in a forest: <b>too many trees do harm</b>, because each next one fits the noise. Works together with learning_rate.",
     "{{sp-max-depth|max_depth}} — the depth of each tree (3 by default — small trees). Also helpful: {{sp-n-iter-no-change|n_iter_no_change}} (early stopping): stop adding trees when the validation stops improving."
    ]
   },
   "suwak": {
    "etyk": "TURN IT: learning_rate × n_estimators → TRAINING vs TEST R² (REAL RESULTS, DIABETES)",
    "leg": "GradientBoostingRegressor(learning_rate, n_estimators, random_state=42) on diabetes, 75/25 split, random_state=42. R² bars from 0 to 1 (a negative value = worse than guessing the mean). For comparison: linear regression 0.485, random forest 0.456.",
    "par": [
     {
      "pod": "(step size)"
     },
     {
      "pod": "(number of trees)"
     }
    ],
    "miary": [
     {
      "n": "training R²"
     }
    ],
    "w": {
     "0.0": {
      "c": "Too little learning: 10 trees × step 0.01 is too little to reach the goal. Training 0.094, test 0.066 — underfitting. Add trees or increase learning_rate."
     },
     "0.1": {
      "c": "Too little learning: 50 trees × step 0.01 is too little to reach the goal. Training 0.342, test 0.282 — underfitting. Add trees or increase learning_rate."
     },
     "0.2": {
      "c": "Training 0.498, test 0.407. Sensible, but it can be better — look on the map next to it."
     },
     "0.3": {
      "c": "The best test in the grid: R² 0.466 (learning_rate 0.01, 200 trees). Small steps and a moderate number of trees. Note: ordinary linear regression has 0.485 here — boosting does not always win."
     },
     "0.4": {
      "c": "Overfitting: training 0.764, test only 0.461 (gap 0.303). With such a step and number of trees the model already corrects the training noise. Decrease learning_rate or the number of trees (or turn on early stopping)."
     },
     "1.0": {
      "c": "Too little learning: 10 trees × step 0.05 is too little to reach the goal. Training 0.347, test 0.285 — underfitting. Add trees or increase learning_rate."
     },
     "1.1": {
      "c": "Training 0.678, test 0.466. Close to the best."
     },
     "1.2": {
      "c": "Overfitting: training 0.771, test only 0.456 (gap 0.315). With such a step and number of trees the model already corrects the training noise. Decrease learning_rate or the number of trees (or turn on early stopping)."
     },
     "1.3": {
      "c": "Overfitting: training 0.846, test only 0.437 (gap 0.409). With such a step and number of trees the model already corrects the training noise. Decrease learning_rate or the number of trees (or turn on early stopping)."
     },
     "1.4": {
      "c": "Overfitting: training 0.953, test only 0.400 (gap 0.553). With such a step and number of trees the model already corrects the training noise. Decrease learning_rate or the number of trees (or turn on early stopping)."
     },
     "2.0": {
      "c": "Training 0.505, test 0.404. Sensible, but it can be better — look on the map next to it."
     },
     "2.1": {
      "c": "Overfitting: training 0.769, test only 0.442 (gap 0.327). With such a step and number of trees the model already corrects the training noise. Decrease learning_rate or the number of trees (or turn on early stopping)."
     },
     "2.2": {
      "c": "Default settings. Overfitting: training 0.850, test only 0.424 (gap 0.426). With such a step and number of trees the model already corrects the training noise. Decrease learning_rate or the number of trees (or turn on early stopping)."
     },
     "2.3": {
      "c": "Overfitting: training 0.937, test only 0.395 (gap 0.542). With such a step and number of trees the model already corrects the training noise. Decrease learning_rate or the number of trees (or turn on early stopping)."
     },
     "2.4": {
      "c": "Overfitting: training 0.993, test only 0.353 (gap 0.640). With such a step and number of trees the model already corrects the training noise. Decrease learning_rate or the number of trees (or turn on early stopping)."
     },
     "3.0": {
      "c": "Overfitting: training 0.761, test only 0.449 (gap 0.312). With such a step and number of trees the model already corrects the training noise. Decrease learning_rate or the number of trees (or turn on early stopping)."
     },
     "3.1": {
      "c": "Overfitting: training 0.962, test only 0.258 (gap 0.704). With such a step and number of trees the model already corrects the training noise. Decrease learning_rate or the number of trees (or turn on early stopping)."
     },
     "3.2": {
      "c": "Overfitting: training 0.994, test only 0.245 (gap 0.749). With such a step and number of trees the model already corrects the training noise. Decrease learning_rate or the number of trees (or turn on early stopping)."
     },
     "3.3": {
      "c": "Overfitting: training 1.000, test only 0.214 (gap 0.786). With such a step and number of trees the model already corrects the training noise. Decrease learning_rate or the number of trees (or turn on early stopping)."
     },
     "3.4": {
      "c": "Overfitting: training 1.000, test only 0.213 (gap 0.787). With such a step and number of trees the model already corrects the training noise. Decrease learning_rate or the number of trees (or turn on early stopping)."
     },
     "4.0": {
      "c": "Overfitting: training 0.790, test only 0.127 (gap 0.663). With such a step and number of trees the model already corrects the training noise. Decrease learning_rate or the number of trees (or turn on early stopping)."
     },
     "4.1": {
      "c": "Steps too large: training 0.991, test R² −0.160 — <b>worse than guessing the mean</b>. Each tree corrects the previous ones \"at full throttle\" and the model memorizes the training noise."
     },
     "4.2": {
      "c": "Steps too large: training 1.000, test R² −0.166 — <b>worse than guessing the mean</b>. Each tree corrects the previous ones \"at full throttle\" and the model memorizes the training noise."
     },
     "4.3": {
      "c": "Steps too large: training 1.000, test R² −0.166 — <b>worse than guessing the mean</b>. Each tree corrects the previous ones \"at full throttle\" and the model memorizes the training noise."
     },
     "4.4": {
      "c": "Steps too large: training 1.000, test R² −0.166 — <b>worse than guessing the mean</b>. Each tree corrects the previous ones \"at full throttle\" and the model memorizes the training noise."
     }
    }
   },
   "czytanie": "You read <b>test R²</b> as in linear regression: the default settings (0.1 × 100 trees) give <b>0.424</b> with training 0.850 — a large gap = overfitting. {{metoda-ml-r2|R²}}<br>{{sa-feature-importances|feature_importances_}}: bmi 0.377, s5 0.216, bp 0.105 — the same features that have the largest weights in linear regression.<br><code>staged_predict(X_test)</code> gives the result after 1, 2, 3… trees — this is how you draw the \"how many trees are enough\" curve. Early stopping (<code>n_iter_no_change=10</code>, <code>validation_fraction=0.2</code>) stopped by itself after <b>25</b> trees: test 0.469.",
   "pulapki": [
    "<b>Too large a step = worse than the mean.</b> learning_rate = 1.0 and 100+ trees: training <b>1.000</b>, test R² <b>−0.166</b> — the model predicts worse than \"always the mean\". {{pojecie-overfitting|overfitting}}",
    "<b>More trees can do harm</b> (unlike in a forest). At learning_rate 0.1: 100 trees → test 0.424, 500 trees → 0.353. Choose the number of trees with validation or early stopping (here: 25 trees, 0.469).",
    "<b>\"The strongest model\" does not always win.</b> On diabetes even the best combination from the grid (0.466) is weaker than ordinary linear regression (0.485). Always compare with a simple model. {{metoda-slownik-idiomy-algorytmy-3|there is no single best one}}"
   ],
   "porownaj": {
    "etyk": "8 · COMPARE WITH (DIABETES, SAME SPLIT, TEST)",
    "kol": [
     null,
     null,
     null,
     "what it means"
    ],
    "wiersze": [
     [
      "Baseline model (mean)",
      null,
      null,
      "reference point"
     ],
     [
      "Linear regression",
      null,
      null,
      "the best here — the data is almost linear"
     ],
     [
      "Random forest (Regressor)",
      null,
      null,
      "strong without tuning"
     ],
     [
      "Default boosting (0.1 × 100)",
      null,
      null,
      "overfitted without tuning"
     ],
     [
      "Boosting 0.01 × 200",
      null,
      null,
      "better R², but MAE did not drop — metrics can disagree"
     ],
     [
      null,
      null,
      null,
      "chose 25 trees by itself"
     ]
    ],
    "linki": "{{w:karta/las|card: Random forest}} {{w:karta/reglin|card: Linear regression}} {{w:karta/drzewo|card: Tree}} {{metoda-ml-przeglad-algorytmow-5|Lexicon: GradientBoosting}} {{metoda-ml-bagging-boosting|bagging vs boosting}} {{metoda-sklearn-narzedzia-leksykon-11|GridSearchCV}} {{lab:ml|Lab → ML playground}}"
   },
   "sciezka": {
    "zadanieT": "Boosting: how many trees are too many?"
   },
   "potem": [
    "<b>How many trees are enough?</b> At learning_rate 0.1 the test drops from 0.424 (100 trees) to 0.353 (500 trees). Turn on early stopping ({{sp-n-iter-no-change|n_iter_no_change}}) — here it stopped after 25 trees.",
    "<b>Has the model overfitted?</b> Training 0.850, test 0.424 — a big gap. Compare training with test after every change of {{sp-learning-rate|learning_rate}}.",
    "<b>Does it beat a simple model?</b> The best combination from the grid (0.466) loses to {{w:karta/reglin|linear regression}} (0.485). Always have a reference point.",
    "<b>Can it be faster?</b> With large data try {{metoda-ml-hist-gb|HistGradientBoosting}} or {{metoda-ml-lgbm-classifier|LightGBM}} with early stopping ({{metoda-ml-xgboost-lightgbm|early_stopping_rounds}})."
   ],
   "hasla": [
    [
     null,
     null,
     "boosting for numbers — learning_rate × number of trees"
    ],
    [
     null,
     null,
     "boosting for categories"
    ],
    [
     null,
     null,
     "fast boosting that handles empty cells by itself"
    ],
    [
     null,
     null,
     "fast boosting for numbers"
    ],
    [
     null,
     null,
     "boosting from the xgboost library"
    ],
    [
     null,
     null,
     "XGBoost for numbers"
    ],
    [
     null,
     null,
     "fast boosting from the lightgbm library"
    ],
    [
     null,
     null,
     "LightGBM for numbers"
    ],
    [
     null,
     null,
     "boosting that encodes categories by itself"
    ],
    [
     null,
     null,
     "CatBoost for numbers"
    ],
    [
     null,
     null,
     "early stopping — stop adding trees"
    ],
    [
     null,
     null,
     "the oldest boosting — one-question trees fix the mistakes"
    ]
   ]
  },
  {
   "rodzaj": "category",
   "znaczki": [
    null,
    "category"
   ],
   "lead": "A model that runs \"the widest possible road\" between two groups. Only the points on its edges decide where it runs — the support vectors.",
   "doCzego": "Predicts a <b>category</b> (there is also <code>SVR</code> for numbers). Strong with a medium amount of data (hundreds–thousands of rows) and many features, also when the border is curved — then the <b>kernel</b> helps (<code>kernel=\"rbf\"</code>, the default), which \"bends\" the road. It needs scaling and tuning of C and gamma. {{pojecie-svm|SVM}}",
   "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><polygon points=\"95,135 175,5 235,5 155,135\" fill=\"#f3e6c4\"/><line x1=\"125\" y1=\"135\" x2=\"205\" y2=\"5\" stroke=\"#8a6d2f\" stroke-width=\"2.5\"/><line x1=\"95\" y1=\"135\" x2=\"175\" y2=\"5\" stroke=\"#8a6d2f\" stroke-dasharray=\"4 3\"/><line x1=\"155\" y1=\"135\" x2=\"235\" y2=\"5\" stroke=\"#8a6d2f\" stroke-dasharray=\"4 3\"/><g fill=\"#c62f22\"><circle cx=\"40\" cy=\"40\" r=\"5\"/><circle cx=\"70\" cy=\"85\" r=\"5\"/><circle cx=\"30\" cy=\"110\" r=\"5\"/><circle cx=\"95\" cy=\"40\" r=\"5\"/><circle cx=\"60\" cy=\"20\" r=\"5\"/><circle cx=\"120\" cy=\"55\" r=\"5\"/><circle cx=\"105\" cy=\"118\" r=\"5\"/></g><g fill=\"#3f7a52\"><circle cx=\"230\" cy=\"40\" r=\"5\"/><circle cx=\"280\" cy=\"60\" r=\"5\"/><circle cx=\"250\" cy=\"110\" r=\"5\"/><circle cx=\"300\" cy=\"25\" r=\"5\"/><circle cx=\"205\" cy=\"90\" r=\"5\"/><circle cx=\"295\" cy=\"115\" r=\"5\"/><circle cx=\"175\" cy=\"118\" r=\"5\"/></g><g fill=\"none\" stroke=\"#23262f\" stroke-width=\"1.5\"><circle cx=\"120\" cy=\"55\" r=\"9\"/><circle cx=\"105\" cy=\"118\" r=\"9\"/><circle cx=\"205\" cy=\"90\" r=\"9\"/><circle cx=\"175\" cy=\"118\" r=\"9\"/></g><text x=\"318\" y=\"135\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"end\">circles = support vectors</text></svg>",
    "leg": "The grey \"road\" is the widest one that fits between the groups. The circled points (on the edges) set the border — the rest could disappear and the border would not move. <b>C</b> says how many points may step onto the road; <b>gamma</b> — how much the border may bend. {{metoda-ml-przeglad-algorytmow-2|SVC}}"
   },
   "kiedy": {
    "tak": "a medium amount of data and quite a few features; the border may be curved; you have time for scaling and tuning (GridSearchCV over C and gamma).",
    "nie": "a very large number of rows (hundreds of thousands — training becomes slow); you need probabilities or a simple explanation; no time for tuning — then a random forest."
   },
   "pokretla": {
    "tytul": "4 · CONTROLS (THE 2–3 MOST IMPORTANT)",
    "lista": [
     "{{sp-c|C}} — the penalty for points on the wrong side of the road. Less → a wide, \"forgiving\" road (a simpler model); too little → the model knows nothing. More → a narrow road, a border fitted to the training set.",
     "{{sp-gamma|gamma}} — the reach of one point's influence (for the rbf kernel). Less → a smooth, gently bent border. More → the border wraps around single points; too much → extreme overfitting. The default <code>\"scale\"</code> = 1 / (number of features × variance of X).",
     "{{sp-kernel|kernel}} — the shape of the border: <code>\"rbf\"</code> (the default, curved), <code>\"linear\"</code> (straight — here test 0.986), <code>\"poly\"</code>."
    ]
   },
   "suwak": {
    "etyk": "TURN IT: C × gamma → TRAINING vs TEST (REAL RESULTS, BREAST_CANCER)",
    "leg": "StandardScaler + SVC(C, gamma), rbf kernel, the same split as in the other cards. Bars from 0.60 to 1.00 (0.629 = guessing \"always benign\"). After scaling \"scale\" equals 1/30 ≈ 0.033 — this is the default setting. The training set has 426 points.",
    "par": [
     {
      "pod": "(penalty for mistakes)"
     },
     {
      "w": [
       null,
       null,
       "scale ≈ 0.033"
      ],
      "pod": "(reach of a point's influence)"
     }
    ],
    "miary": [
     {
      "n": "training"
     }
    ],
    "info": [
     "support vectors (of 426)",
     "missed malignant (FN)"
    ],
    "w": {
     "0.0": {
      "c": "Too small a penalty for mistakes (C) at this gamma: the model always says \"benign\" — test 0.629, exactly like guessing. Support vectors: 318 of 426."
     },
     "0.1": {
      "c": "Too small a penalty for mistakes (C) at this gamma: the model always says \"benign\" — test 0.629, exactly like guessing. Support vectors: 319 of 426."
     },
     "0.2": {
      "c": "Too small a penalty for mistakes (C) at this gamma: the model always says \"benign\" — test 0.629, exactly like guessing. Support vectors: 320 of 426."
     },
     "0.3": {
      "c": "Too small a penalty for mistakes (C) at this gamma: the model always says \"benign\" — test 0.629, exactly like guessing. Support vectors: 323 of 426."
     },
     "0.4": {
      "c": "Too small a penalty for mistakes (C) at this gamma: the model always says \"benign\" — test 0.629, exactly like guessing. Support vectors: 426 of 426."
     },
     "0.5": {
      "c": "Too small a penalty for mistakes (C) at this gamma: the model always says \"benign\" — test 0.629, exactly like guessing. Support vectors: 426 of 426."
     },
     "1.0": {
      "c": "Too weak: training 0.777, test 0.776 — the border is still almost flat. Increase C."
     },
     "1.1": {
      "c": "Training 0.958, test 0.944, support vectors 191. Decent — the map next to it shows where it is better."
     },
     "1.2": {
      "c": "Training 0.962, test 0.937, support vectors 191. Decent — the map next to it shows where it is better."
     },
     "1.3": {
      "c": "Training 0.974, test 0.944, support vectors 279. Decent — the map next to it shows where it is better."
     },
     "1.4": {
      "c": "Too small a penalty for mistakes (C) at this gamma: the model always says \"benign\" — test 0.629, exactly like guessing. Support vectors: 426 of 426."
     },
     "1.5": {
      "c": "Too small a penalty for mistakes (C) at this gamma: the model always says \"benign\" — test 0.629, exactly like guessing. Support vectors: 426 of 426."
     },
     "2.0": {
      "c": "Training 0.953, test 0.944, support vectors 166. Decent — the map next to it shows where it is better."
     },
     "2.1": {
      "c": "Training 0.979, test 0.972, support vectors 88. Decent — the map next to it shows where it is better."
     },
     "2.2": {
      "c": "Default SVC() settings: test 0.979, training 0.979. A good start — only then tune C and gamma (GridSearchCV)."
     },
     "2.3": {
      "c": "Training 0.986, test 0.972, support vectors 178. Decent — the map next to it shows where it is better."
     },
     "2.4": {
      "c": "gamma too large: every training point has its own little \"island\". Training 1.000, test 0.629 — as much as guessing. Extreme overfitting: all 426 points are support vectors."
     },
     "2.5": {
      "c": "gamma too large: every training point has its own little \"island\". Training 1.000, test 0.629 — as much as guessing. Extreme overfitting: all 426 points are support vectors."
     },
     "3.0": {
      "c": "Training 0.979, test 0.979, support vectors 78. Close to the best."
     },
     "3.1": {
      "c": "Training 0.986, test 0.979, support vectors 54. Close to the best."
     },
     "3.2": {
      "c": "Training 0.993, test 0.979, support vectors 78. Close to the best."
     },
     "3.3": {
      "c": "Training 1.000, test 0.958 — the border starts to wrap around single points (overfitting). Support vectors: 165."
     },
     "3.4": {
      "c": "gamma too large: every training point has its own little \"island\". Training 1.000, test 0.636 — as much as guessing. Extreme overfitting: all 426 points are support vectors."
     },
     "3.5": {
      "c": "gamma too large: every training point has its own little \"island\". Training 1.000, test 0.629 — as much as guessing. Extreme overfitting: all 426 points are support vectors."
     },
     "4.0": {
      "c": "The best test in the grid: 0.986 (C = 100, gamma = 0.001). Misses 1, false alarms 1, only 43 support vectors."
     },
     "4.1": {
      "c": "Training 0.995, test 0.972, support vectors 40. Decent — the map next to it shows where it is better."
     },
     "4.2": {
      "c": "Training 1.000, test 0.944 — the border starts to wrap around single points (overfitting). Support vectors: 67."
     },
     "4.3": {
      "c": "Training 1.000, test 0.951 — the border starts to wrap around single points (overfitting). Support vectors: 158."
     },
     "4.4": {
      "c": "gamma too large: every training point has its own little \"island\". Training 1.000, test 0.636 — as much as guessing. Extreme overfitting: all 426 points are support vectors."
     },
     "4.5": {
      "c": "gamma too large: every training point has its own little \"island\". Training 1.000, test 0.629 — as much as guessing. Extreme overfitting: all 426 points are support vectors."
     },
     "5.0": {
      "c": "Training 0.988, test 0.986, support vectors 34. Close to the best."
     },
     "5.1": {
      "c": "Training 1.000, test 0.951 — the border starts to wrap around single points (overfitting). Support vectors: 34."
     },
     "5.2": {
      "c": "Training 1.000, test 0.944 — the border starts to wrap around single points (overfitting). Support vectors: 67."
     },
     "5.3": {
      "c": "Training 1.000, test 0.951 — the border starts to wrap around single points (overfitting). Support vectors: 158."
     },
     "5.4": {
      "c": "gamma too large: every training point has its own little \"island\". Training 1.000, test 0.636 — as much as guessing. Extreme overfitting: all 426 points are support vectors."
     },
     "5.5": {
      "c": "gamma too large: every training point has its own little \"island\". Training 1.000, test 0.629 — as much as guessing. Extreme overfitting: all 426 points are support vectors."
     }
    }
   },
   "czytanie": "<code>score</code> on the test set = the share of correct answers: the default <code>SVC()</code> after scaling — <b>0.979</b> (1 miss, 2 false alarms).<br><code>decision_function</code> = the distance from the border (with a sign): the first 3 test cases <b>1.33 · −2.30 · 0.15</b> → predict [1, 0, 1]. Plus = benign, minus = malignant, close to zero = \"on the border\" (the third case — the same one that logistic regression rated as 44% malignant).<br><code>n_support_</code> — how many points are support vectors: here 96 of 426. When almost the whole training set consists of support vectors — the model has overfitted or cannot separate the classes.",
   "pulapki": [
    "<b>Without scaling SVM gets lost.</b> <code>SVC()</code> on raw features: test <b>0.923</b> and <b>9</b> missed malignant cases; with StandardScaler: 0.979 and 1 miss. Distances are computed in the units of the features. {{metoda-slownik-idiomy-algorytmy-1|kNN/SVM: scale}}",
    "<b>gamma too large = a model from memory.</b> gamma = 1 with C ≥ 1: training 1.000, test 0.629–0.636 — as much as guessing, and all 426 points are support vectors. {{pojecie-overfitting|overfitting}}",
    "<b>No <code>predict_proba</code>.</b> <code>SVC().predict_proba(…)</code> → <code>AttributeError</code>. Probabilities need <code>SVC(probability=True)</code> (slower training; in new sklearn <code>CalibratedClassifierCV(SVC(), ensemble=False)</code>, because probability is removed in 1.11); for a threshold <code>decision_function</code> is enough."
   ],
   "porownaj": {
    "etyk": "8 · COMPARE WITH (BREAST_CANCER, SAME SPLIT, TEST)",
    "kol": [
     null,
     null,
     "missed malignant (of 53)",
     "what it means"
    ],
    "wiersze": [
     [
      "SVM without scaling",
      null,
      null,
      "distances in the wrong units"
     ],
     [
      "SVM (rbf, default, scaling)",
      null,
      null,
      "a good start without tuning"
     ],
     [
      null,
      null,
      null,
      "a straight border is enough — the data is almost linear"
     ],
     [
      "kNN (k=5, scaling)",
      null,
      null,
      "also distances, without learning a border"
     ],
     [
      "Logistic regression",
      null,
      null,
      "the same result, and it gives probabilities and weights"
     ]
    ],
    "linki": "{{w:karta/knn|card: kNN}} {{w:karta/logreg|card: Logistic regression}} {{metoda-ml-przeglad-algorytmow-2|Lexicon: SVC}} {{metoda-sklearn-narzedzia-leksykon-11|GridSearchCV (C and gamma)}} {{pojecie-standaryzacja|standardization}} {{lab:ml|Lab → ML playground}}"
   },
   "potem": [
    "<b>Are the features scaled?</b> Without scaling: test 0.923 and 9 missed; with {{metoda-ml-generalizacja-cv-leakage-api-2|StandardScaler}} — 0.979 and 1 missed.",
    "<b>How many points are support vectors?</b> Check {{sa-n-support|n_support_}}: here 96 of 426. When almost the whole training set is support vectors, the model has overfitted.",
    "<b>Which C and gamma?</b> Search both at once in a grid ({{metoda-sklearn-narzedzia-leksykon-11|GridSearchCV}}). Too large a {{sp-gamma|gamma}} (1) gave a test of 0.629 here — no better than guessing.",
    "<b>Would a straight border do?</b> <code>kernel=\"linear\"</code> gave 0.986 — the same as {{w:karta/logreg|logistic regression}}. With thousands of features try {{metoda-ml-linearsvc|LinearSVC}}."
   ],
   "hasla": [
    [
     null,
     null,
     "the C, gamma and kernel knobs on the decision boundary plot"
    ],
    [
     null,
     null,
     "SVM for numbers — a \"tube\" around the line"
    ],
    [
     null,
     null,
     "a fast linear SVM for thousands of features (texts)"
    ],
    [
     null,
     null,
     "the SVM loss — a penalty for points too close to the border"
    ]
   ]
  },
  {
   "rodzaj": "groups",
   "znaczki": [
    null,
    "groups"
   ],
   "lead": "A model without \"correct answers\": it splits the data into k groups so that every point is close to the centre of its group. You say how many groups — it looks for which points fit together.",
   "doCzego": "It <b>groups</b> (clustering) — it does not predict a known column, because there is none. Customer segments, product types, similar shops. The result is a group number for every row — <b>you have to read what the group means yourself</b> (e.g. from the mean features in the group). {{pojecie-klasteryzacja|clustering}} {{pojecie-uczenie-nadzorowane|unsupervised learning}}",
   "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><g fill=\"#3d6a8a\"><circle cx=\"50\" cy=\"40\" r=\"4.5\"/><circle cx=\"70\" cy=\"30\" r=\"4.5\"/><circle cx=\"60\" cy=\"58\" r=\"4.5\"/><circle cx=\"85\" cy=\"48\" r=\"4.5\"/><circle cx=\"40\" cy=\"62\" r=\"4.5\"/><circle cx=\"78\" cy=\"68\" r=\"4.5\"/></g><g fill=\"#3f7a52\"><circle cx=\"200\" cy=\"30\" r=\"4.5\"/><circle cx=\"225\" cy=\"45\" r=\"4.5\"/><circle cx=\"210\" cy=\"58\" r=\"4.5\"/><circle cx=\"240\" cy=\"25\" r=\"4.5\"/><circle cx=\"250\" cy=\"55\" r=\"4.5\"/><circle cx=\"190\" cy=\"50\" r=\"4.5\"/></g><g fill=\"#c62f22\"><circle cx=\"130\" cy=\"105\" r=\"4.5\"/><circle cx=\"150\" cy=\"118\" r=\"4.5\"/><circle cx=\"160\" cy=\"95\" r=\"4.5\"/><circle cx=\"118\" cy=\"122\" r=\"4.5\"/><circle cx=\"175\" cy=\"112\" r=\"4.5\"/><circle cx=\"142\" cy=\"88\" r=\"4.5\"/></g><g stroke=\"#23262f\" stroke-width=\"3\"><line x1=\"58\" y1=\"45\" x2=\"70\" y2=\"57\"/><line x1=\"70\" y1=\"45\" x2=\"58\" y2=\"57\"/><line x1=\"213\" y1=\"35\" x2=\"225\" y2=\"47\"/><line x1=\"225\" y1=\"35\" x2=\"213\" y2=\"47\"/><line x1=\"140\" y1=\"100\" x2=\"152\" y2=\"112\"/><line x1=\"152\" y1=\"100\" x2=\"140\" y2=\"112\"/></g><text x=\"320\" y=\"132\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"end\">✕ = group centre (centroid)</text><text x=\"320\" y=\"100\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"end\">1. assign to the nearest ✕</text><text x=\"320\" y=\"113\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"end\">2. move ✕ to the mean · repeat</text></svg>",
    "leg": "Start: k random centres. Then over and over: each point goes to the nearest centre, and each centre moves to the mean of its points — until nothing changes. <code>n_init=10</code> = 10 different starts, the best one stays. {{pojecie-centroid|centroid}} {{sa-cluster-centers|cluster_centers_}}"
   },
   "kiedy": {
    "tak": "you want to split the data into a few similar groups and you roughly know how many you are looking for; the groups are \"round\" and of similar size; the features are numbers.",
    "nie": "the groups have strange shapes (elongated, rings) or there is a lot of noise — then DBSCAN; you have true labels and want to predict them — that is classification, not grouping."
   },
   "pokretla": {
    "tytul": "4 · CONTROLS (THE 2–3 MOST IMPORTANT)",
    "lista": [
     "{{sp-n-clusters|n_clusters}} (k) — how many groups. k-means <b>always</b> finds as many as you tell it. Too few → different things in one bag; too many → artificial splits and mini-groups. You choose it with the elbow method and silhouette.",
     "{{sp-n-init|n_init}} — how many times to start from other random centres (the best result stays). More → a more reliable result, longer computing.",
     "{{sp-random-state|random_state}} — fixes the random start, so that the result can be repeated."
    ]
   },
   "suwak": {
    "etyk": "TURN IT: k → SILHOUETTE, INERTIA AND GROUP SIZES (REAL RESULTS, WINE)",
    "leg": "The wine data: 178 wines of 3 varieties, 13 features (alcohol, acidity, proline…) after StandardScaler; KMeans(n_clusters=k, n_init=10, random_state=42). k-means <b>does not see</b> the varieties — we compute the \"agreement with the varieties\" (ARI: 1 = perfect, 0 = random) only to check whether silhouette gives a good hint. The silhouette bar goes from 0 to 0.4.",
    "info": [
     "agreement with the true varieties (ARI, 1 = perfect)"
    ],
    "wektor": {
     "n": "HOW MANY WINES IN EACH GROUP"
    },
    "w": [
     {
      "ve": [
       "group 0",
       "group 1"
      ],
      "c": "k = 2: two large groups (87 and 91 wines). Silhouette 0.259, but inertia will drop sharply after adding a third group (by 381) — too few groups."
     },
     {
      "ve": [
       "group 0",
       "group 1",
       "group 2"
      ],
      "c": "k = 3: the highest silhouette (0.285) and the \"elbow\" of inertia (a drop of 381, then only 103). Groups of 65, 51, 62 wines. Agreement with the true varieties (ARI) 0.897 — k-means on its own, without labels, almost recreated the 3 varieties."
     },
     {
      "ve": [
       "group 0",
       "group 1",
       "group 2",
       "group 3"
      ],
      "c": "k = 4: inertia 1175 (a drop of 103 — smaller and smaller), silhouette 0.260 — lower than at k = 3. Groups: 49, 55, 45, 29. We cut a true variety into pieces (ARI 0.765)."
     },
     {
      "ve": [
       "group 0",
       "group 1",
       "group 2",
       "group 3",
       "group 4"
      ],
      "c": "k = 5: inertia 1110 (a drop of 65 — smaller and smaller), silhouette 0.202 — lower than at k = 3. Groups: 59, 30, 35, 26, 28. We cut a true variety into pieces (ARI 0.599)."
     },
     {
      "ve": [
       "group 0",
       "group 1",
       "group 2",
       "group 3",
       "group 4",
       "group 5"
      ],
      "c": "k = 6: a little group of 5 wines appears — k-means \"forcibly\" splits the data into as many groups as you tell it. Silhouette 0.237, ARI 0.639. More groups ≠ better."
     },
     {
      "ve": [
       "group 0",
       "group 1",
       "group 2",
       "group 3",
       "group 4",
       "group 5",
       "group 6"
      ],
      "c": "k = 7: a little group of 3 wines appears — k-means \"forcibly\" splits the data into as many groups as you tell it. Silhouette 0.204, ARI 0.566. More groups ≠ better."
     },
     {
      "ve": [
       "group 0",
       "group 1",
       "group 2",
       "group 3",
       "group 4",
       "group 5",
       "group 6",
       "group 7"
      ],
      "c": "k = 8: a little group of 3 wines appears — k-means \"forcibly\" splits the data into as many groups as you tell it. Silhouette 0.157, ARI 0.415. More groups ≠ better."
     }
    ]
   },
   "czytanie": "<code>labels_</code> — the group number of each wine; {{sa-cluster-centers|cluster_centers_}} — the \"average wine\" in each group (in units after scaling); <code>predict(new)</code> — which group a new wine falls into.<br><b>Inertia</b> ({{sa-inertia|inertia_}}): the sum of squared distances from the centres — less = tighter, but it always falls with k. <b>Silhouette</b> (−1…1): whether a point is closer to its own group than to the neighbouring one; here highest at k = 3 (0.285 — a weak structure, but it is there).<br>Comparison with the true varieties (k = 3): variety 0 → entirely in group 2 (59 of 59), variety 2 → entirely in group 1 (48 of 48), variety 1 → 65 of 71 in group 0. {{pojecie-metoda-lokcia|elbow and silhouette}} {{w:metryki|📏 Metrics: groups}}",
   "pulapki": [
    "<b>Without scaling silhouette lies.</b> On the raw data proline (values 278–1680) gives 99.8% of all the variation — k-means splits the wines only into \"a lot / little proline\". Silhouette comes out <b>0.571</b> (nicer than 0.285!), and the agreement with the varieties falls from 0.897 to <b>0.371</b>. Scale before k-means. {{pojecie-standaryzacja|standardization}}",
    "<b>Group numbers mean nothing.</b> Variety 0 ended up in group <b>2</b>, variety 2 in group 1. A group is not a class — you give it a name yourself, by looking at the mean features in the group. {{metoda-ml-kmeans-klaster-nie-jest-klasa-api-1|a cluster is not a class}}",
    "<b>You always get as many groups as you ask for.</b> At k = 6 a little group of 5 wines appears, at k = 7 — of 3. That is not a \"discovery\", just a forced split. Check silhouette and the group sizes (<code>np.bincount(labels_)</code>)."
   ],
   "porownaj": {
    "etyk": "8 · COMPARE WITH (WINE, ALL DATA, k = 3)",
    "kol": [
     "variant",
     null,
     "agreement with the varieties (ARI)",
     "what it means"
    ],
    "wiersze": [
     [
      "k-means after scaling",
      null,
      null,
      "almost recreated the 3 varieties without labels"
     ],
     [
      "k-means without scaling",
      null,
      null,
      "a nice number, wrong groups (*on raw data)"
     ],
     [
      "k-means on 2 PCA components",
      null,
      null,
      "from 2 columns almost the same as from 13"
     ],
     [
      "Hierarchical clustering (Agglomerative)",
      null,
      null,
      "a different algorithm, a bit weaker here"
     ]
    ],
    "linki": "{{w:karta/pca|card: PCA}} {{w:karta/knn|card: kNN}} {{w:metryki|📏 Metrics: groups}} {{metoda-ml-kmeans-klaster-nie-jest-klasa-api-1|Lexicon: KMeans}} {{pojecie-metoda-lokcia|choosing k (elbow + silhouette)}} {{lab:zywe/metoda-ml-kmeans-klaster-nie-jest-klasa-api-1|Live formulas → k-means}}"
   },
   "sciezka": {
    "zadanieT": "How many groups are really in the data?"
   },
   "potem": [
    "<b>How many groups are there really?</b> Compute the {{metoda-ml-silhouette|silhouette}} for several k and draw the {{pojecie-metoda-lokcia|elbow}}. On the wines the silhouette is highest at k = 3 (0.285).",
    "<b>Are the groups a sensible size?</b> Count <code>np.bincount(labels_)</code>. A tiny group of 3 or 5 wines is usually a forced split.",
    "<b>What does each group mean?</b> Compare the feature means in the groups ({{sa-cluster-centers|cluster_centers_}}). When you know the true classes, match the group numbers: {{metoda-ml-linear-sum-assignment|linear_sum_assignment}}.",
    "<b>Does the shape of the groups fit?</b> k-means looks for round groups of similar size. For elongated shapes or noise, try {{metoda-ml-dbscan|DBSCAN}}."
   ],
   "hasla": [
    [
     null,
     null,
     "k groups around centres — n_clusters and n_init"
    ],
    [
     null,
     null,
     "k-means on batches of data — for large datasets"
    ],
    [
     null,
     null,
     "how well the points fit their groups"
    ],
    [
     null,
     null,
     "match group numbers to the true classes"
    ]
   ]
  },
  {
   "rodzaj": "fewer columns",
   "znaczki": [
    null,
    "dimensionality reduction",
    "fewer columns"
   ],
   "lead": "A way to make a few new columns out of many, which carry almost all the information. Like a 3D photo taken from the side from which you can see the most.",
   "doCzego": "<b>Reduces the number of columns</b> (dimensionality reduction). Most often: to draw data with 13 features on a flat chart (2 components), to merge very similar columns into one, or to speed up a model. PCA predicts nothing — it is <b>data preparation</b> (a transformer: <code>fit</code> / <code>transform</code>). {{pojecie-redukcja-wymiarow|dimensionality reduction}}",
   "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><g fill=\"#3d6a8a\" opacity=\".8\"><circle cx=\"70\" cy=\"110\" r=\"4\"/><circle cx=\"95\" cy=\"95\" r=\"4\"/><circle cx=\"110\" cy=\"105\" r=\"4\"/><circle cx=\"130\" cy=\"82\" r=\"4\"/><circle cx=\"150\" cy=\"88\" r=\"4\"/><circle cx=\"160\" cy=\"68\" r=\"4\"/><circle cx=\"180\" cy=\"72\" r=\"4\"/><circle cx=\"195\" cy=\"55\" r=\"4\"/><circle cx=\"215\" cy=\"60\" r=\"4\"/><circle cx=\"230\" cy=\"42\" r=\"4\"/><circle cx=\"250\" cy=\"45\" r=\"4\"/><circle cx=\"265\" cy=\"28\" r=\"4\"/><circle cx=\"120\" cy=\"100\" r=\"4\"/><circle cx=\"205\" cy=\"48\" r=\"4\"/></g><line x1=\"55\" y1=\"122\" x2=\"285\" y2=\"18\" stroke=\"#8a6d2f\" stroke-width=\"3\"/><polygon points=\"285,18 272,20 278,30\" fill=\"#8a6d2f\"/><line x1=\"165\" y1=\"70\" x2=\"185\" y2=\"105\" stroke=\"#c62f22\" stroke-width=\"2.5\"/><polygon points=\"185,105 175,97 186,93\" fill=\"#c62f22\"/><text x=\"290\" y=\"34\" font-size=\"10\" fill=\"#8a6d2f\">PC1</text><text x=\"190\" y=\"118\" font-size=\"10\" fill=\"#c62f22\">PC2</text><text x=\"12\" y=\"16\" font-size=\"9.5\" fill=\"#5b5346\">PC1: the direction of the largest spread</text><text x=\"12\" y=\"29\" font-size=\"9.5\" fill=\"#5b5346\">PC2: perpendicular, what is left</text></svg>",
    "leg": "PCA looks for the direction along which the points are spread the most — that is the first component (PC1). The second one is perpendicular to it and catches what is left, and so on. When the columns are similar to each other, the first few components carry almost everything. {{sa-components|components_}} {{sa-explained-variance-ratio|explained_variance_ratio_}}"
   },
   "kiedy": {
    "tak": "you want to see data with many features on a 2D chart; many columns say the same thing (strongly correlated); the model is slow or overfitted because of too many features.",
    "nie": "you have to explain the result \"in human terms\" — the new columns are mixtures of the old ones; there are only a few, different features — reduction will give nothing; the features are categories."
   },
   "pokretla": {
    "tytul": "4 · CONTROLS (THE 2–3 MOST IMPORTANT)",
    "lista": [
     "{{sp-n-components|n_components}} — how many new columns to keep. More → more information, less simplification. A whole number (<code>2</code>) or a fraction: <code>0.9</code> = \"as many components as needed to keep 90% of the information\".",
     "<b>Scaling before PCA</b> — without {{metoda-ml-generalizacja-cv-leakage-api-2|StandardScaler}} PCA \"sees\" only the columns with the largest numbers.",
     "{{sp-whiten|whiten}} — whether to even out the scale of the new columns (usually leave <code>False</code>)."
    ]
   },
   "suwak": {
    "etyk": "TURN IT: n_components → HOW MUCH INFORMATION REMAINS AND WHETHER THE MODEL STILL HITS (REAL RESULTS, WINE)",
    "leg": "Wine (13 features), 75/25 split, random_state=42, stratify. Pipeline: StandardScaler → PCA(n_components) → logistic regression; PCA learns on the training set only. \"Information kept\" = the sum of explained_variance_ratio_. The test bar goes from 0.80 to 1.00 (45 wines in the test set). Grey bars on the right = discarded components.",
    "par": [
     {
      "pod": "(how many new columns to keep out of 13)"
     }
    ],
    "miary": [
     {
      "n": "information kept"
     },
     {
      "n": "test (logistic regression)"
     }
    ],
    "wektor": {
     "n": "HOW MUCH INFORMATION EACH COMPONENT CARRIES (%)"
    },
    "w": [
     {
      "c": "1 new column instead of 13: 35.7% of the information (variance) remains, and logistic regression still guesses the variety for 88.9% of the test wines. Too little, but already a lot."
     },
     {
      "c": "2 columns: 55.0% of the information. This is the favourite setting for a <b>chart</b> — the whole 13-dimensional data on a flat sheet. Test 0.911."
     },
     {
      "c": "3 columns: 65.8% of the information, test 0.956. Each next component adds less and less (this one: 10.8%)."
     },
     {
      "c": "4 columns: 73.2% of the information, and test 1.000 — as much as on all 13 features. The other columns are largely noise and repetition."
     },
     {
      "c": "5 columns: 80.2% of the information, test 0.978. Each next component adds less and less (this one: 6.9%)."
     },
     {
      "c": "6 columns: 85.4% of the information, test 0.978. Each next component adds less and less (this one: 5.2%)."
     },
     {
      "c": "7 columns: 89.8% of the information, test 0.978. Each next component adds less and less (this one: 4.4%)."
     },
     {
      "c": "8 columns: 92.3% of the information — above 90% for the first time. This is a popular rule: PCA(n_components=0.9) will choose exactly this many. Test 0.978."
     },
     {
      "c": "9 columns: 94.5% of the information, test 0.978. Each next component adds less and less (this one: 2.2%)."
     },
     {
      "c": "10 columns: 96.4% of the information, test 0.978. Each next component adds less and less (this one: 1.9%)."
     },
     {
      "c": "11 columns: 98.0% of the information, test 0.978. Each next component adds less and less (this one: 1.7%)."
     },
     {
      "c": "12 columns: 99.3% of the information, test 0.978. Each next component adds less and less (this one: 1.2%)."
     },
     {
      "c": "All 13 components = 100% of the information. This is no longer a reduction, just a \"rotation\" of the data. Test 1.000."
     }
    ]
   },
   "czytanie": "{{sa-explained-variance-ratio|explained_variance_ratio_}} — what part of the information (variance) each component carries. On the wines: PC1 <b>36.2%</b>, PC2 19.2%, PC3 11.1% → the first two together <b>55.4%</b>. The running sum (<code>np.cumsum</code>) tells you how many components are enough: the 8th component goes over 90%.<br>{{sa-components|components_}} — what a new column is made of: PC1 ≈ 0.42·flavanoids + 0.39·total_phenols + 0.38·od280 + … (the others with smaller weights). This is how you \"name\" a component: here it is something like \"the amount of phenolic compounds\".<br>The result of <code>transform</code> has as many columns as components: (178, 13) → (178, 2). {{metoda-ml-kmeans-klaster-nie-jest-klasa-api-2|PCA}}",
   "pulapki": [
    "<b>Without scaling PCA sees one column.</b> On the raw wines PC1 = <b>99.8%</b> of the information — because proline has values 278–1680, and the other features single units. \"The most important direction\" is simply proline. After StandardScaler: PC1 = 36.2%. {{pojecie-standaryzacja|standardization}}",
    "<b>Fewer columns ≠ a better model.</b> Logistic regression on 2 components: test <b>0.911</b>, on all 13 features: <b>1.000</b>. 2 components are great for a chart, but for a model they lose information. Choose the number of components with validation, not \"by eye\".",
    "<b>The new columns are hard to name.</b> PC1 mixes flavanoids (0.42), total_phenols (0.39), od280 (0.38) and 10 other features. A report saying \"PC1 rose by 2\" tells your boss nothing — explain it through the features with the largest weights in <code>components_</code>."
   ],
   "porownaj": {
    "etyk": "8 · COMPARE WITH (WINE, SAME SPLIT, TEST)",
    "kol": [
     "model input data",
     "information",
     "test (logistic regression)",
     "what it means"
    ],
    "wiersze": [
     [
      "all 13 features",
      null,
      null,
      "full information"
     ],
     [
      "PCA: 2 components",
      null,
      null,
      "great for a chart, too little for a model"
     ],
     [
      "PCA: 4 components",
      null,
      null,
      "as much as 13 features — the rest is largely noise"
     ],
     [
      "PCA: n_components=0.9 (8 components)",
      null,
      null,
      "the \"90% of the information\" rule"
     ],
     [
      "kNN: 13 features vs 2 components",
      null,
      "0.933 vs 0.933",
      "for kNN the reduction cost nothing"
     ]
    ],
    "linki": "{{w:karta/kmeans|card: k-means}} {{w:karta/logreg|card: Logistic regression}} {{metoda-ml-kmeans-klaster-nie-jest-klasa-api-2|Lexicon: PCA}} {{metoda-ml-kmeans-klaster-nie-jest-klasa-api-2|PCA to 2D (example)}} {{pojecie-redukcja-wymiarow|dimensionality reduction}} {{lab:kreator|Chart builder}}"
   },
   "sciezka": {
    "zadanieT": "13 wine features in a few numbers"
   },
   "potem": [
    "<b>How many components to keep?</b> Compute the cumulative sum of {{sa-explained-variance-ratio|explained_variance_ratio_}}. Here 2 components carry 55% of the information, and 90% is passed only at the 8th component.",
    "<b>Did the model lose out?</b> Compare the test with and without PCA: 2 components — 0.911, all 13 features — 1.000. Choose the number of components with {{pojecie-walidacja-krzyzowa|cross-validation}}.",
    "<b>Was scaling done before PCA?</b> Without it PC1 carries 99.8% (that is just proline). Check that {{metoda-ml-generalizacja-cv-leakage-api-2|StandardScaler}} comes before PCA in the Pipeline.",
    "<b>What does PC1 mean?</b> List the largest weights in {{sa-components|components_}}: here flavanoids 0.42, total_phenols 0.39, od280 0.38."
   ],
   "hasla": [
    [
     null,
     null,
     "13 features → 2 columns for a plot"
    ],
    [
     null,
     null,
     "PCA on data in chunks"
    ],
    [
     null,
     null,
     "PCA that straightens curved data"
    ],
    [
     null,
     null,
     "dimensionality reduction for sparse matrices (text)"
    ],
    [
     null,
     null,
     "splitting into parts without minus signs (text topics, image parts)"
    ]
   ]
  },
  {
   "nazwa": "MLP network",
   "rodzaj": "category / number",
   "znaczki": [
    null,
    "category / number"
   ],
   "lead": "A neural network: layers of small \"calculators\" (neurons), each of which computes a weighted sum and passes it on. Together they can learn very curved borders.",
   "doCzego": "Predicts a <b>category</b> or a <b>number</b> (<code>MLPRegressor</code>). In sklearn, this is the \"first network\" — the same idea as in Keras / PyTorch (deep learning), only smaller and without a GPU. On tables with a few hundred rows it rarely beats simpler models; the real strength of networks is a lot of data, images, text. {{pojecie-siec-neuronowa|neural network}} {{pojecie-aktywacja|activation function}}",
   "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><line x1=\"40\" y1=\"30\" x2=\"165\" y2=\"20\" stroke=\"#c9b88a\"/><line x1=\"40\" y1=\"30\" x2=\"165\" y2=\"55\" stroke=\"#c9b88a\"/><line x1=\"40\" y1=\"30\" x2=\"165\" y2=\"90\" stroke=\"#c9b88a\"/><line x1=\"40\" y1=\"30\" x2=\"165\" y2=\"125\" stroke=\"#c9b88a\"/><line x1=\"40\" y1=\"70\" x2=\"165\" y2=\"20\" stroke=\"#c9b88a\"/><line x1=\"40\" y1=\"70\" x2=\"165\" y2=\"55\" stroke=\"#c9b88a\"/><line x1=\"40\" y1=\"70\" x2=\"165\" y2=\"90\" stroke=\"#c9b88a\"/><line x1=\"40\" y1=\"70\" x2=\"165\" y2=\"125\" stroke=\"#c9b88a\"/><line x1=\"40\" y1=\"110\" x2=\"165\" y2=\"20\" stroke=\"#c9b88a\"/><line x1=\"40\" y1=\"110\" x2=\"165\" y2=\"55\" stroke=\"#c9b88a\"/><line x1=\"40\" y1=\"110\" x2=\"165\" y2=\"90\" stroke=\"#c9b88a\"/><line x1=\"40\" y1=\"110\" x2=\"165\" y2=\"125\" stroke=\"#c9b88a\"/><line x1=\"165\" y1=\"20\" x2=\"290\" y2=\"72\" stroke=\"#c9b88a\"/><line x1=\"165\" y1=\"55\" x2=\"290\" y2=\"72\" stroke=\"#c9b88a\"/><line x1=\"165\" y1=\"90\" x2=\"290\" y2=\"72\" stroke=\"#c9b88a\"/><line x1=\"165\" y1=\"125\" x2=\"290\" y2=\"72\" stroke=\"#c9b88a\"/><circle cx=\"40\" cy=\"30\" r=\"10\" fill=\"#3d6a8a\"/><circle cx=\"40\" cy=\"70\" r=\"10\" fill=\"#3d6a8a\"/><circle cx=\"40\" cy=\"110\" r=\"10\" fill=\"#3d6a8a\"/><circle cx=\"165\" cy=\"20\" r=\"10\" fill=\"#8a6d2f\"/><circle cx=\"165\" cy=\"55\" r=\"10\" fill=\"#8a6d2f\"/><circle cx=\"165\" cy=\"90\" r=\"10\" fill=\"#8a6d2f\"/><circle cx=\"165\" cy=\"125\" r=\"10\" fill=\"#8a6d2f\"/><circle cx=\"290\" cy=\"72\" r=\"12\" fill=\"#3f7a52\"/><text x=\"40\" y=\"136\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">features</text><text x=\"210\" y=\"138\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">hidden layer</text><text x=\"290\" y=\"100\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">chance</text></svg>",
    "leg": "Every line is a weight. A hidden neuron computes a weighted sum of the features and passes it through an activation (ReLU by default: \"negative → 0\"). Training = hundreds of gradient descent steps: after each step the weights move so that the error (loss) gets smaller. {{metoda-ml-sieci-neuronowe-1|perceptron from scratch}} {{metoda-ml-uczenie-sieci-3|backpropagation}} {{pojecie-spadek-gradientu|gradient descent}}"
   },
   "kiedy": {
    "tak": "a lot of data and relationships that simpler models do not catch; you want to understand how networks work before you move on to Keras / PyTorch.",
    "nie": "little data in a table — logistic regression / a forest will give the same faster and more stably; the decision has to be explained; no time for scaling and tuning."
   },
   "pokretla": {
    "tytul": "4 · CONTROLS (THE 2–3 MOST IMPORTANT)",
    "lista": [
     "{{sp-hidden-layer-sizes|hidden_layer_sizes}} — how many neurons in each hidden layer: <code>(100,)</code> = 1 layer of 100, <code>(100, 100)</code> = 2 layers. More → the network can do more, but it overfits more easily and learns longer.",
     "{{sp-alpha|alpha}} — an L2 penalty for large weights (as in Ridge). More → a smoother border, less overfitting; too much → underfitting. {{metoda-ml-stabilne-trenowanie-2|alpha in a network}}",
     "{{sp-max-iter|max_iter}} / {{sp-learning-rate-init|learning_rate_init}} / {{sp-early-stopping|early_stopping}} — how long and with how large steps it learns; early_stopping stops learning when the validation stops improving."
    ]
   },
   "suwak": {
    "etyk": "TURN IT: hidden_layer_sizes × alpha → TRAINING vs TEST (REAL RESULTS, BREAST_CANCER)",
    "leg": "StandardScaler + MLPClassifier(hidden_layer_sizes, alpha, max_iter=2000, random_state=42), the same split as in the other cards; no combination gave a ConvergenceWarning. Bars from 0.85 to 1.00. \"Epochs\" = how many times the network went through the whole training set.",
    "par": [
     {
      "pod": "(neurons in the hidden layers)"
     },
     {
      "pod": "(penalty for large weights, 0.0001 by default)"
     }
    ],
    "miary": [
     {
      "n": "training"
     }
    ],
    "info": [
     "training epochs (n_iter_)",
     "missed malignant (FN)"
    ],
    "w": {
     "0.0": {
      "c": "1 neuron = practically logistic regression. Test 0.972 — on this data that is enough, because the border is almost straight. Training took 1719 epochs."
     },
     "0.1": {
      "c": "1 neuron = practically logistic regression. Test 0.979 — on this data that is enough, because the border is almost straight. Training took 1718 epochs."
     },
     "0.2": {
      "c": "1 neuron = practically logistic regression. Test 0.979 — on this data that is enough, because the border is almost straight. Training took 1688 epochs."
     },
     "0.3": {
      "c": "The best test: 0.986 (1 neuron, alpha = 1). A moderate penalty smooths the border — here even 1 neuron is enough, because the border is almost straight. Misses: 1, false alarms: 1."
     },
     "0.4": {
      "c": "Penalty too large (alpha = 10): the weights are squeezed, the network is too simple — test 0.944, misses 7. Underfitting, regardless of the number of neurons."
     },
     "1.0": {
      "c": "5 neurons, alpha 0.0001: training 0.988, test 0.965, 424 training epochs. A weak penalty — a little overfitting remains (gap 0.023)."
     },
     "1.1": {
      "c": "5 neurons, alpha 0.01: training 0.988, test 0.965, 420 training epochs. A weak penalty — a little overfitting remains (gap 0.023)."
     },
     "1.2": {
      "c": "5 neurons, alpha 0.1: training 0.986, test 0.972, 387 training epochs. A weak penalty — a little overfitting remains (gap 0.014)."
     },
     "1.3": {
      "c": "5 neurons, alpha 1: training 0.988, test 0.979, 387 training epochs. Close to the best."
     },
     "1.4": {
      "c": "Penalty too large (alpha = 10): the weights are squeezed, the network is too simple — test 0.944, misses 7. Underfitting, regardless of the number of neurons."
     },
     "2.0": {
      "c": "20 neurons, alpha 0.0001: training 0.991, test 0.965, 432 training epochs. A weak penalty — a little overfitting remains (gap 0.026)."
     },
     "2.1": {
      "c": "20 neurons, alpha 0.01: training 0.991, test 0.965, 429 training epochs. A weak penalty — a little overfitting remains (gap 0.026)."
     },
     "2.2": {
      "c": "20 neurons, alpha 0.1: training 0.991, test 0.965, 429 training epochs. A weak penalty — a little overfitting remains (gap 0.026)."
     },
     "2.3": {
      "c": "The best test: 0.986 (20 neurons, alpha = 1). A moderate penalty smooths the border. Misses: 1, false alarms: 1."
     },
     "2.4": {
      "c": "Penalty too large (alpha = 10): the weights are squeezed, the network is too simple — test 0.944, misses 7. Underfitting, regardless of the number of neurons."
     },
     "3.0": {
      "c": "100 neurons, alpha 0.0001: training 0.998, test 0.965, 247 training epochs. A weak penalty — a little overfitting remains (gap 0.033)."
     },
     "3.1": {
      "c": "100 neurons, alpha 0.01: training 0.998, test 0.965, 247 training epochs. A weak penalty — a little overfitting remains (gap 0.033)."
     },
     "3.2": {
      "c": "Training 1.000, test 0.965: a large network (100 neurons) with a weak penalty learns the training set by heart. Increase alpha or use early_stopping."
     },
     "3.3": {
      "c": "The best test: 0.986 (100 neurons, alpha = 1). A moderate penalty smooths the border. Misses: 1, false alarms: 1."
     },
     "3.4": {
      "c": "Penalty too large (alpha = 10): the weights are squeezed, the network is too simple — test 0.944, misses 7. Underfitting, regardless of the number of neurons."
     },
     "4.0": {
      "c": "Training 1.000, test 0.972: a large network (2 × 100 neurons) with a weak penalty learns the training set by heart. Increase alpha or use early_stopping."
     },
     "4.1": {
      "c": "Training 1.000, test 0.972: a large network (2 × 100 neurons) with a weak penalty learns the training set by heart. Increase alpha or use early_stopping."
     },
     "4.2": {
      "c": "Training 1.000, test 0.965: a large network (2 × 100 neurons) with a weak penalty learns the training set by heart. Increase alpha or use early_stopping."
     },
     "4.3": {
      "c": "2 × 100 neurons, alpha 1: training 0.991, test 0.979, 193 training epochs. Close to the best."
     },
     "4.4": {
      "c": "Penalty too large (alpha = 10): the weights are squeezed, the network is too simple — test 0.944, misses 7. Underfitting, regardless of the number of neurons."
     }
    }
   },
   "czytanie": "<code>score</code> = accuracy as in every classifier: <code>(100,)</code> with the default alpha — test <b>0.965</b> with training 0.998 (slight overfitting); <code>predict_proba</code> works as in logistic regression.<br><code>loss_curve_</code> — the error after each epoch: from 0.502 at the start to 0.012 at the end; <code>n_iter_</code> = 247 epochs. A curve that is still falling at <code>max_iter</code> means \"the network has not finished\". {{metoda-ml-sieci-neuronowe-3|loss_curve_}}<br>The network has <b>3201</b> weights to learn (30·100 + 100 + 100·1 + 1) with 426 cases in the training set — hence how easily it overfits. The weights cannot be read as in regression. {{metoda-ml-architektury-transfer-3|number of parameters}}",
   "pulapki": [
    "<b>The default max_iter=200 is too little.</b> <code>MLPClassifier()</code> with scaling: <code>ConvergenceWarning</code> after 200 epochs. With <code>max_iter=2000</code> the network finishes after 247 epochs. A warning = an unfinished model, do not ignore it.",
    "<b>Without scaling the network learns worse.</b> Without StandardScaler: test <b>0.916</b>, with scaling: <b>0.965</b>. The weights start small, and large input numbers (area in thousands) spoil the gradient steps. {{metoda-ml-keras-pytorch-praktyka-1|preparing data for a network}}",
    "<b>The result depends on the random start.</b> The network <code>(5,)</code> with 5 different random_state values: test from 0.965 to 0.979. When comparing networks, fix random_state or average several runs (cross-validation). {{sp-random-state|random_state}} {{metoda-ml-sieci-neuronowe-5|weight initialization}}"
   ],
   "porownaj": {
    "etyk": "8 · COMPARE WITH (BREAST_CANCER, SAME SPLIT, TEST)",
    "kol": [
     null,
     null,
     "missed malignant (of 53)",
     "what it means"
    ],
    "wiersze": [
     [
      "Network (100,), default alpha",
      null,
      null,
      "4 false alarms — slight overfitting"
     ],
     [
      "Network (20,), alpha=1",
      null,
      null,
      "a smaller network + a penalty = as much as logistic regression"
     ],
     [
      "Network with early_stopping",
      null,
      null,
      "stopped after 15 epochs — too early with such small data"
     ],
     [
      "Logistic regression",
      null,
      null,
      "the same result, 31 weights instead of 3201"
     ],
     [
      "SVM (SVC, scaling)",
      null,
      null,
      "similar, without a random start"
     ]
    ],
    "linki": "{{w:karta/logreg|card: Logistic regression}} {{w:karta/svm|card: SVM}} {{metoda-ml-sieci-neuronowe-3|Lexicon: MLPClassifier}} {{metoda-ml-stabilne-trenowanie-1|network overfitting (\"scissors\")}} {{metoda-ml-uczenie-sieci-5|solver}} {{metoda-ml-keras-pytorch-praktyka-4|network vs classic algorithms}} {{lab:zywe/metoda-ml-funkcja-bledu-gradient-1|Live formulas → Gradient descent}}"
   },
   "sciezka": {
    "zadanieT": "First network: points in a circle"
   },
   "potem": [
    "<b>Has the network finished learning?</b> Look for a <code>ConvergenceWarning</code> and at {{sa-loss-curve|loss_curve_}}. A curve still falling at max_iter means \"too few epochs\".",
    "<b>Has the network overfitted?</b> Training 0.998, test 0.965. Increase {{sp-alpha|alpha}} or shrink the network — (20,) with alpha=1 gave 0.986.",
    "<b>Does the result depend on luck?</b> Network (5,) with 5 different random_state values: test from 0.965 to 0.979. Compare networks with {{pojecie-walidacja-krzyzowa|cross-validation}}.",
    "<b>Is a network needed here?</b> {{w:karta/logreg|Logistic regression}} gives 0.986 with 31 weights instead of 3201. A network makes sense with large data → {{metoda-ml-keras-pytorch-praktyka-4|network vs classic algorithms}}."
   ],
   "hasla": [
    [
     null,
     null,
     "a network for categories — hidden_layer_sizes, alpha, max_iter"
    ],
    [
     null,
     null,
     "a network for numbers"
    ],
    [
     null,
     null,
     "adam, sgd or lbfgs — how the network takes steps"
    ],
    [
     null,
     "number of neurons",
     "more neurons = a more twisted border"
    ],
    [
     null,
     null,
     "one neuron with a threshold — splits classes only with a straight line"
    ],
    [
     null,
     "perceptron from scratch",
     "how a neuron corrects its weights after a mistake"
    ]
   ]
  },
  {
   "nazwa": "Naive Bayes",
   "rodzaj": "category",
   "znaczki": [
    null,
    "category"
   ],
   "lead": "A model that remembers, for each class, which feature values are \"typical\" in it, and asks: which class does this case fit best? It checks each feature separately — hence \"naive\".",
   "doCzego": "Predicts a <b>category</b>: spam / not spam, the topic of a text, the digit in a picture. It learns in a fraction of a second and has almost nothing to tune, so it is a good <b>first point of reference</b>. The four versions in sklearn differ in what is in X: <code>GaussianNB</code> — ordinary measurements; <code>MultinomialNB</code> — counts (how many times a word appeared); <code>BernoulliNB</code> — yes / no; <code>ComplementNB</code> — text with unequal classes. {{pojecie-klasyfikacja|classification}} {{pojecie-bayes|Bayes' theorem}}",
   "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><line x1=\"20\" y1=\"112\" x2=\"315\" y2=\"112\" stroke=\"#9a907c\"/><polyline points=\"20,109 25,108 30,105 35,101 40,96 45,90 50,81 54,72 59,61 64,50 69,40 74,31 79,25 84,22 89,23 94,27 99,34 104,43 108,54 113,65 118,75 123,84 128,92 133,98 138,103 143,106 148,108 153,110 158,111 163,111 168,112 172,112 177,112 182,112 187,112 192,112 197,112 202,112 207,112 212,112 217,112 222,112 227,112 231,112 236,112 241,112 246,112 251,112 256,112 261,112 266,112 271,112 276,112 281,112 286,112 290,112 295,112 300,112 305,112 310,112 315,112\" fill=\"none\" stroke=\"#3f7a52\" stroke-width=\"2.2\"/><polyline points=\"20,112 25,112 30,112 35,111 40,111 45,111 50,111 54,111 59,110 64,110 69,109 74,109 79,108 84,107 89,107 94,106 99,105 104,103 108,102 113,101 118,99 123,98 128,97 133,95 138,94 143,92 148,91 153,90 158,89 163,88 168,88 172,87 177,87 182,87 187,87 192,88 197,88 202,89 207,90 212,91 217,92 222,94 227,95 231,96 236,98 241,99 246,101 251,102 256,103 261,104 266,105 271,106 276,107 281,108 286,109 290,109 295,110 300,110 305,111 310,111 315,111\" fill=\"none\" stroke=\"#c62f22\" stroke-width=\"2.2\"/><line x1=\"131\" y1=\"14\" x2=\"131\" y2=\"112\" stroke=\"#2e2f37\" stroke-dasharray=\"4 3\"/><text x=\"135\" y=\"22\" font-size=\"9.5\" fill=\"#2e2f37\">boundary ≈ 17.0</text><text x=\"86\" y=\"17\" font-size=\"10\" fill=\"#3f7a52\" text-anchor=\"middle\">benign</text><text x=\"210\" y=\"82\" font-size=\"10\" fill=\"#c62f22\" text-anchor=\"middle\">malignant</text><text x=\"45\" y=\"124\" font-size=\"9\" fill=\"#7a705f\" text-anchor=\"middle\">10</text><text x=\"106\" y=\"124\" font-size=\"9\" fill=\"#7a705f\" text-anchor=\"middle\">15</text><text x=\"168\" y=\"124\" font-size=\"9\" fill=\"#7a705f\" text-anchor=\"middle\">20</text><text x=\"229\" y=\"124\" font-size=\"9\" fill=\"#7a705f\" text-anchor=\"middle\">25</text><text x=\"290\" y=\"124\" font-size=\"9\" fill=\"#7a705f\" text-anchor=\"middle\">30</text><text x=\"315\" y=\"137\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"end\">worst radius (tumour radius)</text></svg>",
    "leg": "Real GaussianNB bells for one feature (worst radius, breast_cancer), each multiplied by the class's starting chance. A new tumour goes to the class with the higher bell: at 16 benign has 75%, at 18 malignant has 77%. With 30 features the model multiplies 30 such chances — computing each one separately (\"naively\"). {{pojecie-bayes|Bayes' theorem}} {{sa-theta|theta_}}"
   },
   "kiedy": {
    "tak": "text turned into word counts (spam, reviews, topics); very many features and little time; you need a fast baseline model for comparisons.",
    "nie": "the features depend strongly on each other (e.g. the radius and the area of a tumour) — the model counts them several times and is overconfident; exact probabilities matter; you want the highest accuracy — then logistic regression or a random forest."
   },
   "pokretla": {
    "tytul": "4 · CONTROLS (THE 2–3 MOST IMPORTANT)",
    "lista": [
     "{{sp-var-smoothing|var_smoothing}} (GaussianNB) — how much \"spare room\" to add to the width of each bell. Too little → one unusual pixel rules out a whole class; too much → the bells are all alike and tell nothing apart. On digits: 0.829 → 0.918.",
     "{{sp-alpha|alpha}} (MultinomialNB, BernoulliNB, ComplementNB) — smoothing: the model pretends each word appeared <code>alpha</code> more times in every class. Thanks to this a word new to a class does not give a chance of 0.",
     "{{sp-priors|priors}} (in MultinomialNB: <code>class_prior</code>) — the chances of the classes \"at the start\", before the model looks at the features. By default from the data; change them when you know the proportions in the real world are different."
    ]
   },
   "suwak": {
    "etyk": "TURN IT: var_smoothing → TRAINING vs TEST (REAL RESULTS, DIGITS)",
    "dodatek": "mistakes in the test set (of 450)",
    "wiersze": [
     [
      null,
      null,
      null,
      null,
      "Almost no smoothing. A pixel that was always the same in a given digit gets a bell as thin as a needle. One different dot in that place rules out the whole class — 99 mistakes."
     ],
     [
      null,
      null,
      null,
      null,
      "The default setting: test 0.829, 77 mistakes. In every digit at least 9 pixels always have the same value in the training set — there is too little smoothing here."
     ],
     [
      null,
      null,
      null,
      null,
      "More smoothing: the test rises to 0.860 (63 mistakes). Training and test move together — naive Bayes hardly overfits."
     ],
     [
      null,
      null,
      null,
      null,
      "Test 0.873, 57 mistakes. Every step up helps, because the bells of the \"constant\" pixels stop being as sharp as a needle."
     ],
     [
      null,
      null,
      null,
      null,
      "Test 0.904, 43 mistakes. The training–test gap is only 0.020."
     ],
     [
      null,
      null,
      null,
      null,
      "The best test: 0.918 (37 mistakes) — 0.089 better than the default. This one knob is always worth checking."
     ],
     [
      null,
      null,
      null,
      null,
      "Test 0.916 (38 mistakes) — almost the same as at 0.01. You are looking for a \"flat top\", not one magic number."
     ],
     [
      null,
      null,
      null,
      null,
      "Too much: all the bells become wide and the features stop telling the digits apart. The test drops to 0.887 (51 mistakes)."
     ]
    ],
    "leg": "The digits data: 1797 handwritten digits, each made of 64 pixels with brightness 0–16. GaussianNB(var_smoothing), a 75/25 split (random_state=42, stratify=y). Bars from 0.70 to 1.00, so that the differences are visible."
   },
   "czytanie": "<code>score</code> = the share of correct answers, as in every classifier: on digits 0.829 by default. <code>predict_proba</code> — the chance of each class, but overconfident (pitfall below).<br>{{sa-theta|theta_}} — the mean of each feature in each class; {{sa-var|var_}} — the spread, i.e. the width of the bell; {{sa-class-prior|class_prior_}} — the starting chances of the classes.<br>An example from breast_cancer, the worst radius feature: malignant 21.02 on average (spread 4.25), benign 13.33 (spread 2.00). At the start 37.3% of tumours are malignant.",
   "pulapki": [
    "<b>The chances are overconfident.</b> On breast_cancer GaussianNB is more than 99% sure in <b>135 of 143</b> test cases — and is wrong in 4 of them. Logistic regression: 99 such answers and 0 mistakes. The tumour features are linked to each other, but the model treats them as independent. {{metoda-ml-n-calibrated|calibrating the chances}}",
    "<b>MultinomialNB will not accept negative numbers.</b> After StandardScaler: <code>ValueError: Negative values in data passed to MultinomialNB</code>. Do not scale word counts; for ordinary measurements use GaussianNB. {{metoda-ml-multinomial-nb|MultinomialNB}}",
    "<b>Fast does not mean good.</b> On breast_cancer GaussianNB has a test score of <b>0.937</b> and misses <b>7 of 53</b> malignant tumours. Logistic regression on the same split: 0.986 and 1 missed. {{pojecie-macierz-pomylek|confusion matrix}}"
   ],
   "potem": [
    "<b>Is the smoothing set right?</b> The default {{sp-var-smoothing|var_smoothing}} gave 0.829 on digits, and 0.01 — 0.918. Check a few values with {{pojecie-walidacja-krzyzowa|cross-validation}}.",
    "<b>Can you trust the chances?</b> Draw a {{metoda-ml-calibration-curve|calibration curve}}. When the model says \"99%\" but is wrong more often, fix the chances with {{metoda-ml-n-calibrated|CalibratedClassifierCV}}.",
    "<b>Working with text?</b> Turn it into word counts ({{metoda-ml-count-vectorizer|CountVectorizer}} or {{metoda-ml-tfidf-vectorizer|TfidfVectorizer}}) and use {{metoda-ml-multinomial-nb|MultinomialNB}}.",
    "<b>Will another model win?</b> Compare with {{w:karta/logreg|logistic regression}} on the same split — on digits 0.978 versus 0.918."
   ],
   "hasla": [
    [
     null,
     null,
     "naive Bayes for ordinary measurements — the var_smoothing and priors knobs"
    ],
    [
     null,
     null,
     "naive Bayes for word counts (spam / not spam)"
    ],
    [
     null,
     null,
     "the width of the bells in GaussianNB (Parameter glossary)"
    ],
    [
     null,
     null,
     "the starting chances of the classes (Parameter glossary)"
    ],
    [
     null,
     null,
     "the mean of each feature in each class (Parameter and attribute glossary)"
    ],
    [
     null,
     null,
     "the class chances remembered during fit (Parameter and attribute glossary)"
    ]
   ],
   "porownaj": {
    "etyk": "8 · COMPARE WITH (DIGITS, SAME SPLIT, TEST)",
    "kol": [
     null,
     null,
     "what it means"
    ],
    "wiersze": [
     [
      "GaussianNB (default)",
      "0.829",
      "a fast start, but too little smoothing"
     ],
     [
      "GaussianNB, var_smoothing=0.01",
      "0.918",
      "one knob = +0.089"
     ],
     [
      null,
      "0.882",
      "pixels 0–16 are \"counters\" — fits without tuning"
     ],
     [
      null,
      "0.844",
      "sees only \"there / not there\"; with binarize=8 → 0.880"
     ],
     [
      null,
      "0.791",
      "made for text with unequal classes — here the classes are equal"
     ],
     [
      "Logistic regression (with scaling)",
      "0.978",
      "slower, but looks at the features together, not separately"
     ]
    ],
    "linki": "{{w:karta/logreg|card: Logistic regression}} {{w:karta/knn|card: kNN}} {{metoda-ml-naive-bayes|Lexicon: GaussianNB}} {{metoda-ml-multinomial-nb|Lexicon: MultinomialNB}} {{pojecie-bayes|Bayes' theorem}} {{lab:zywe/metoda-28-rozklad-normalny-i-ciaglosc-1|Live formulas → normal distribution}}"
   }
  },
  {
   "nazwa": "DBSCAN and hierarchical clustering",
   "rodzaj": "groups",
   "znaczki": [
    null,
    "groups"
   ],
   "lead": "Clustering without giving the number of groups (DBSCAN) or by gluing points together step by step (hierarchical). It catches groups of any shape, and DBSCAN puts lonely points aside as noise.",
   "doCzego": "<b>Groups</b> rows without labels — like {{w:karta/kmeans|k-means}}, but differently. <b>DBSCAN</b> joins points lying densely next to each other and marks lonely ones as noise (−1). <b>HDBSCAN</b> does the same without choosing a radius. <b>AgglomerativeClustering</b> starts from single points and glues the closest ones together; the record of the merges is a {{metoda-ml-dendrogram|dendrogram}}. {{pojecie-klasteryzacja|clustering}} {{pojecie-dbscan-punkty|core, border, noise}}",
   "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><circle cx=\"177\" cy=\"52\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"188\" cy=\"65\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"182\" cy=\"58\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"92\" cy=\"39\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"59\" cy=\"45\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"158\" cy=\"35\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"143\" cy=\"36\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"134\" cy=\"31\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"99\" cy=\"29\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"183\" cy=\"51\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"173\" cy=\"45\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"58\" cy=\"51\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"165\" cy=\"43\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"192\" cy=\"66\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"67\" cy=\"39\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"157\" cy=\"43\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"136\" cy=\"33\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"107\" cy=\"30\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"122\" cy=\"32\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"161\" cy=\"40\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"186\" cy=\"73\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"144\" cy=\"34\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"44\" cy=\"63\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"121\" cy=\"26\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"55\" cy=\"60\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"47\" cy=\"70\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"76\" cy=\"39\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"116\" cy=\"27\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"185\" cy=\"58\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"160\" cy=\"45\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"181\" cy=\"50\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"183\" cy=\"73\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"190\" cy=\"62\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"45\" cy=\"53\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"150\" cy=\"32\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"87\" cy=\"36\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"137\" cy=\"29\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"179\" cy=\"55\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"157\" cy=\"32\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"162\" cy=\"38\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"152\" cy=\"37\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"163\" cy=\"37\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"52\" cy=\"51\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"66\" cy=\"48\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"108\" cy=\"36\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"55\" cy=\"58\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"52\" cy=\"57\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"177\" cy=\"52\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"128\" cy=\"30\" r=\"2.6\" fill=\"#3d6a8a\"/><circle cx=\"116\" cy=\"62\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"245\" cy=\"82\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"249\" cy=\"81\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"257\" cy=\"74\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"252\" cy=\"79\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"129\" cy=\"78\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"188\" cy=\"94\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"150\" cy=\"84\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"159\" cy=\"93\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"229\" cy=\"89\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"130\" cy=\"80\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"262\" cy=\"73\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"194\" cy=\"96\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"142\" cy=\"87\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"245\" cy=\"80\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"197\" cy=\"94\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"166\" cy=\"95\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"149\" cy=\"95\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"177\" cy=\"92\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"122\" cy=\"66\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"261\" cy=\"69\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"164\" cy=\"97\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"120\" cy=\"64\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"162\" cy=\"92\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"261\" cy=\"63\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"263\" cy=\"59\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"243\" cy=\"85\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"212\" cy=\"101\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"230\" cy=\"90\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"160\" cy=\"92\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"116\" cy=\"60\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"113\" cy=\"56\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"214\" cy=\"91\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"206\" cy=\"91\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"201\" cy=\"91\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"264\" cy=\"52\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"125\" cy=\"74\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"135\" cy=\"73\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"152\" cy=\"91\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"162\" cy=\"89\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"209\" cy=\"95\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"131\" cy=\"72\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"148\" cy=\"91\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"230\" cy=\"90\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"129\" cy=\"73\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"249\" cy=\"56\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"224\" cy=\"91\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"257\" cy=\"66\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"258\" cy=\"62\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"117\" cy=\"58\" r=\"2.6\" fill=\"#3f7a52\"/><circle cx=\"252\" cy=\"64\" r=\"2.6\" fill=\"#3f7a52\"/><path d=\"M43 18l8 8m0 -8l-8 8\" stroke=\"#c62f22\" stroke-width=\"2\"/><path d=\"M272 22l8 8m0 -8l-8 8\" stroke=\"#c62f22\" stroke-width=\"2\"/><path d=\"M150 110l8 8m0 -8l-8 8\" stroke=\"#c62f22\" stroke-width=\"2\"/><path d=\"M287 96l8 8m0 -8l-8 8\" stroke=\"#c62f22\" stroke-width=\"2\"/><path d=\"M35 92l8 8m0 -8l-8 8\" stroke=\"#c62f22\" stroke-width=\"2\"/><circle cx=\"117\" cy=\"31\" r=\"14\" fill=\"none\" stroke=\"#8a6d2f\" stroke-width=\"1.5\" stroke-dasharray=\"3 2\"/><text x=\"134\" y=\"25\" font-size=\"9.5\" fill=\"#8a6d2f\">radius eps = 0.2</text><text x=\"322\" y=\"134\" font-size=\"9.5\" fill=\"#c62f22\" text-anchor=\"end\">✕ = noise (−1): lonely points</text></svg>",
    "leg": "The real result of DBSCAN(eps=0.2, min_samples=5) on two moons (every second point drawn). A point that has at least min_samples points in a circle of radius eps is a core point. Core points standing close to each other form one group. Here: 197 core points, 3 border points and 5 noise points. {{pojecie-dbscan-punkty|core, border, noise}} {{sa-core-sample-indices|core_sample_indices_}}"
   },
   "kiedy": {
    "tak": "the groups have odd shapes (stretched, curved); the data has lonely, odd points; you do not know how many groups there are; you want to see the whole tree of merges (dendrogram).",
    "nie": "the groups have very different densities — one radius eps does not fit them all (then HDBSCAN); you must assign new points to ready groups — DBSCAN and AgglomerativeClustering have no predict; the groups are round and you know how many there are — then k-means is enough."
   },
   "pokretla": {
    "tytul": "4 · CONTROLS (THE 2–3 MOST IMPORTANT)",
    "lista": [
     "{{sp-eps|eps}} (DBSCAN) — the neighbourhood radius. Too small → groups fall apart into pieces and there is a lot of noise; too big → everything merges into one group. It depends on the scale of the data.",
     "{{sp-min-samples|min_samples}} — how many points must be within eps for a point to be a core point. More → stricter, more noise. In HDBSCAN the main knob is {{sp-min-cluster-size|min_cluster_size}} — the smallest group.",
     "{{sp-linkage|linkage}} (AgglomerativeClustering) — how to measure the distance between two groups: <code>ward</code> likes compact, round groups, <code>single</code> follows a chain along the shape. Instead of the number of groups you can give {{sp-distance-threshold|distance_threshold}}."
    ]
   },
   "suwak": {
    "etyk": "TURN IT: eps × min_samples → AGREEMENT WITH THE TRUTH, GROUPS AND NOISE (REAL RESULTS, TWO MOONS)",
    "leg": "205 points: two moons of 100 each (make_moons, noise=0.06, random_state=0) and 5 lonely points on the side — the data from the {{metoda-ml-dbscan|DBSCAN}} entry. DBSCAN(eps, min_samples) does not see the true groups. We compute \"agreement with the truth\" (ARI: 1 = perfect, 0 = random) only to judge the result.",
    "par": [
     {
      "w": [
       "0.1",
       "0.15",
       "0.2",
       "0.3",
       "0.5"
      ],
      "pod": "(neighbourhood radius)"
     }
    ],
    "miary": [
     {
      "n": "agreement (ARI)"
     },
     {
      "n": "groups"
     },
     {
      "n": "noise"
     }
    ],
    "wektor": {
     "n": "HOW MANY POINTS IN EACH GROUP (AND IN THE NOISE)"
    },
    "w": {
     "0.0": {
      "ve": [
       "group 1",
       "group 2",
       "group 3",
       "group 4",
       "group 5",
       "+10 groups",
       "noise (−1)"
      ],
      "c": "eps 0.1 is too small a radius: the moons fell apart into <b>15 pieces</b>, 20 points are noise. ARI 0.150 — almost random."
     },
     "0.1": {
      "ve": [
       "group 1",
       "group 2",
       "group 3",
       "group 4",
       "group 5",
       "+13 groups",
       "noise (−1)"
      ],
      "c": "eps 0.1 is too small a radius: the moons fell apart into <b>18 pieces</b>, 60 points are noise. ARI 0.040 — almost random."
     },
     "0.2": {
      "ve": [
       "noise (−1)"
      ],
      "c": "eps 0.1, min_samples 15: no point has 15 neighbours that close — <b>all 205 are noise</b>. The radius is too small for such a high threshold."
     },
     "1.0": {
      "ve": [
       "group 1",
       "group 2",
       "group 3",
       "noise (−1)"
      ],
      "c": "Almost right (ARI 0.909): the moons are there, but a group of 8 points broke off one of them — the points there are further apart than eps 0.15. A slightly bigger eps will join it."
     },
     "1.1": {
      "ve": [
       "group 1",
       "group 2",
       "group 3",
       "noise (−1)"
      ],
      "c": "Almost right (ARI 0.908): the moons are there, but a group of 7 points broke off one of them — the points there are further apart than eps 0.15. A slightly bigger eps will join it."
     },
     "1.2": {
      "ve": [
       "noise (−1)"
      ],
      "c": "eps 0.15, min_samples 15: no point has 15 neighbours that close — <b>all 205 are noise</b>. The radius is too small for such a high threshold."
     },
     "2.0": {
      "ve": [
       "group 1",
       "group 2",
       "noise (−1)"
      ],
      "c": "Perfect: <b>2 moons of 100 points each</b> and exactly the 5 lonely points as noise. Agreement with the truth (ARI) 1.000. You did not give the number of groups — DBSCAN found it itself."
     },
     "2.1": {
      "ve": [
       "group 1",
       "group 2",
       "noise (−1)"
      ],
      "c": "Perfect: <b>2 moons of 100 points each</b> and exactly the 5 lonely points as noise. Agreement with the truth (ARI) 1.000. You did not give the number of groups — DBSCAN found it itself."
     },
     "2.2": {
      "ve": [
       "group 1",
       "group 2",
       "group 3",
       "noise (−1)"
      ],
      "c": "Too strict: with min_samples=15 as many as <b>159 of 205 points are noise</b>, 3 small clumps remain. ARI 0.116."
     },
     "3.0": {
      "ve": [
       "group 1",
       "noise (−1)"
      ],
      "c": "eps 0.3 is too big a radius: both moons merged into <b>one group</b> (200 points), 5 points of noise remain. ARI 0.087."
     },
     "3.1": {
      "ve": [
       "group 1",
       "noise (−1)"
      ],
      "c": "eps 0.3 is too big a radius: both moons merged into <b>one group</b> (200 points), 5 points of noise remain. ARI 0.087."
     },
     "3.2": {
      "ve": [
       "group 1",
       "group 2",
       "noise (−1)"
      ],
      "c": "A high min_samples=15 pulls the opposite way to a big eps — together they give 2 groups again (101 and 99). ARI 0.981. The two knobs work as a pair."
     },
     "4.0": {
      "ve": [
       "group 1",
       "noise (−1)"
      ],
      "c": "eps 0.5 is too big a radius: both moons merged into <b>one group</b> (203 points), 2 points of noise remain. ARI 0.034."
     },
     "4.1": {
      "ve": [
       "group 1",
       "noise (−1)"
      ],
      "c": "eps 0.5 is too big a radius: both moons merged into <b>one group</b> (203 points), 2 points of noise remain. ARI 0.034."
     },
     "4.2": {
      "ve": [
       "group 1",
       "noise (−1)"
      ],
      "c": "eps 0.5 is too big a radius: both moons merged into <b>one group</b> (202 points), 3 points of noise remain. ARI 0.051."
     }
    }
   },
   "czytanie": "<code>labels_</code> — the group number of each point; <b>−1 = noise</b> (only DBSCAN and HDBSCAN). The number of groups is the number of different labels without −1.<br>{{sa-core-sample-indices|core_sample_indices_}} — the numbers of the core points. At eps=0.2: 197 core points, 3 border points, 5 noise points.<br><b>Silhouette misleads with odd shapes:</b> DBSCAN has 0.325 here (without noise), and k-means 0.487 — although k-means cuts the moons across (ARI 0.244 versus 1.000). {{metoda-ml-silhouette|silhouette}} {{w:metryki|📏 Metrics: groups}}",
   "pulapki": [
    "<b>eps depends on the scale.</b> When you multiply the second column by 100 (e.g. metres → centimetres), DBSCAN(eps=0.2) treats <b>all 205 points as noise</b>. After StandardScaler the old eps=0.2 gives 9 groups, and eps=0.3 — 2 groups again and ARI 1.000. Scale, and choose eps again. {{pojecie-standaryzacja|standardization}}",
    "<b>One lonely point can \"steal\" a group.</b> AgglomerativeClustering(linkage=\"single\", n_clusters=2) on the moons alone: ARI <b>1.000</b>. With the 5 lonely points: groups of 204 and <b>1</b> — the second \"group\" is one odd point. Hierarchical clustering has no noise. {{sp-linkage|linkage}}",
    "<b>No predict.</b> <code>DBSCAN(eps=0.2).fit(X).predict(X)</code> → <code>AttributeError</code>. New points: <code>fit_predict</code> on everything, or a classifier (e.g. kNN) trained on <code>labels_</code>. {{metoda-ml-dbscan|DBSCAN}}"
   ],
   "potem": [
    "<b>How to choose eps?</b> Plot the sorted distances to the k-th neighbour ({{metoda-ml-nearest-neighbors|NearestNeighbors}}) and look for the \"knee\". Or use {{metoda-ml-hdbscan|HDBSCAN}} — here, without tuning, it gave 2 groups, 5 noise points and ARI 1.000.",
    "<b>Do the groups mean anything?</b> Compute the feature means in each group and name the groups yourself. A group number is not a class. {{metoda-ml-kmeans-klaster-nie-jest-klasa-api-1|a cluster is not a class}}",
    "<b>How many groups can you see in the tree of merges?</b> Draw a {{metoda-ml-dendrogram|dendrogram}} and look for the biggest jump in height.",
    "<b>Is the noise an error or a discovery?</b> Look at the points labelled −1 separately — they may be typos or interesting exceptions. For finding exceptions there is the {{w:karta/anomalie|card: Anomaly detection}}."
   ],
   "hasla": [
    [
     null,
     null,
     "groups from density, lonely points = noise (−1) — the eps and min_samples knobs"
    ],
    [
     null,
     null,
     "DBSCAN without choosing eps — groups of different density"
    ],
    [
     null,
     null,
     "hierarchical clustering — gluing the closest together, linkage"
    ],
    [
     null,
     null,
     "the tree of merges and choosing the number of groups"
    ],
    [
     null,
     null,
     "how many points make a point a core point (Parameter glossary)"
    ],
    [
     null,
     null,
     "the smallest group in HDBSCAN (Parameter glossary)"
    ],
    [
     null,
     null,
     "how to measure the distance between two groups (Parameter glossary)"
    ],
    [
     null,
     null,
     "stop merging above this distance (Parameter glossary)"
    ],
    [
     null,
     null,
     "the numbers of the core points after fit (Parameter and attribute glossary)"
    ]
   ],
   "porownaj": {
    "wiersze": [
     [
      "DBSCAN (eps=0.2)",
      "1.000",
      "both moons + 5 noise points"
     ],
     [
      "HDBSCAN (default)",
      "1.000",
      "the same without choosing eps"
     ],
     [
      "Agglomerative, single linkage",
      "0.017",
      "groups of 204 and 1 — a lonely point \"steals\" a group"
     ],
     [
      "Agglomerative, ward linkage",
      "0.239",
      "cuts the moons across (153 and 52)"
     ],
     [
      null,
      "0.244",
      "looks for round groups — wrong shape, although silhouette is 0.487"
     ]
    ],
    "etyk": "8 · COMPARE WITH (THE SAME 205 POINTS)",
    "kol": [
     null,
     "agreement with the truth (ARI)",
     "what it means"
    ],
    "linki": "{{w:karta/kmeans|card: k-means}} {{w:karta/anomalie|card: Anomaly detection}} {{metoda-ml-dbscan|Lexicon: DBSCAN}} {{metoda-ml-agglomerative|Lexicon: AgglomerativeClustering}} {{pojecie-klasteryzacja|clustering}} {{w:metryki|📏 Metrics: groups}}"
   }
  },
  {
   "nazwa": "Anomaly detection",
   "rodzaj": "unusual points",
   "znaczki": [
    null,
    "unusual points"
   ],
   "lead": "Models that, without any labels, look for points \"different from the rest\": odd transactions, sensor failures, errors in the data. Each point gets 1 (normal) or −1 (anomaly).",
   "doCzego": "<b>Finds exceptions</b> when you have no \"fraud / not fraud\" labels. Four ideas: <b>IsolationForest</b> — an odd point can be cut off with a few random cuts; <b>LocalOutlierFactor</b> — around the point it is much emptier than around its neighbours; <b>OneClassSVM</b> — a boundary around the normal data; <b>EllipticEnvelope</b> — an ellipse around one \"bell\". The result is a list of alarms for a person to check. {{pojecie-outlier|outlier}} {{pojecie-pipeline-anomalii|anomaly pipeline}}",
   "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><line x1=\"30\" y1=\"120\" x2=\"318\" y2=\"120\" stroke=\"#9a907c\"/><line x1=\"30\" y1=\"10\" x2=\"30\" y2=\"120\" stroke=\"#9a907c\"/><circle cx=\"94\" cy=\"98\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"87\" cy=\"85\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"103\" cy=\"91\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"54\" cy=\"111\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"81\" cy=\"90\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"61\" cy=\"93\" r=\"2.6\" fill=\"#c62f22\"/><circle cx=\"56\" cy=\"111\" r=\"2.6\" fill=\"#c62f22\"/><circle cx=\"97\" cy=\"119\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"88\" cy=\"68\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"95\" cy=\"72\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"88\" cy=\"107\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"90\" cy=\"66\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"66\" cy=\"82\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"109\" cy=\"90\" r=\"2.6\" fill=\"#c62f22\"/><circle cx=\"53\" cy=\"107\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"99\" cy=\"92\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"81\" cy=\"94\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"88\" cy=\"108\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"98\" cy=\"89\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"50\" cy=\"74\" r=\"2.6\" fill=\"#c62f22\"/><circle cx=\"68\" cy=\"101\" r=\"2.6\" fill=\"#c62f22\"/><circle cx=\"104\" cy=\"98\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"81\" cy=\"104\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"117\" cy=\"92\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"92\" cy=\"111\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"73\" cy=\"101\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"93\" cy=\"109\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"87\" cy=\"96\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"58\" cy=\"97\" r=\"2.6\" fill=\"#c62f22\"/><circle cx=\"62\" cy=\"91\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"107\" cy=\"90\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"123\" cy=\"107\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"73\" cy=\"100\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"63\" cy=\"102\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"109\" cy=\"73\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"105\" cy=\"102\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"83\" cy=\"79\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"80\" cy=\"60\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"87\" cy=\"93\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"76\" cy=\"92\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"96\" cy=\"90\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"81\" cy=\"109\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"111\" cy=\"84\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"93\" cy=\"111\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"76\" cy=\"93\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"113\" cy=\"94\" r=\"2.6\" fill=\"#c62f22\"/><circle cx=\"92\" cy=\"106\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"56\" cy=\"99\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"83\" cy=\"83\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"59\" cy=\"91\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"86\" cy=\"99\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"97\" cy=\"97\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"94\" cy=\"97\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"93\" cy=\"81\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"91\" cy=\"93\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"98\" cy=\"87\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"107\" cy=\"85\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"58\" cy=\"105\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"136\" cy=\"85\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"67\" cy=\"92\" r=\"2.6\" fill=\"#c62f22\"/><circle cx=\"103\" cy=\"59\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"102\" cy=\"100\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"88\" cy=\"101\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"60\" cy=\"92\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"92\" cy=\"85\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"105\" cy=\"86\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"94\" cy=\"97\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"91\" cy=\"88\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"95\" cy=\"92\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"81\" cy=\"85\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"123\" cy=\"70\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"93\" cy=\"107\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"120\" cy=\"104\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"84\" cy=\"100\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"118\" cy=\"98\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"112\" cy=\"95\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"105\" cy=\"101\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"85\" cy=\"78\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"100\" cy=\"94\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"88\" cy=\"51\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"65\" cy=\"56\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"110\" cy=\"69\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"105\" cy=\"89\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"110\" cy=\"85\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"69\" cy=\"88\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"93\" cy=\"65\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"127\" cy=\"104\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"91\" cy=\"53\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"77\" cy=\"101\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"107\" cy=\"95\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"81\" cy=\"95\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"119\" cy=\"83\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"104\" cy=\"104\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"106\" cy=\"90\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"90\" cy=\"95\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"98\" cy=\"69\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"116\" cy=\"78\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"61\" cy=\"109\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"64\" cy=\"104\" r=\"2.6\" fill=\"#c62f22\"/><circle cx=\"89\" cy=\"89\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"75\" cy=\"98\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"112\" cy=\"106\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"82\" cy=\"92\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"70\" cy=\"92\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"92\" cy=\"79\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"74\" cy=\"83\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"87\" cy=\"68\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"80\" cy=\"100\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"118\" cy=\"69\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"78\" cy=\"78\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"95\" cy=\"59\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"111\" cy=\"81\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"82\" cy=\"55\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"109\" cy=\"66\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"77\" cy=\"52\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"182\" cy=\"62\" r=\"2.6\" fill=\"#c62f22\"/><circle cx=\"182\" cy=\"62\" r=\"5\" fill=\"none\" stroke=\"#2e2f37\" stroke-width=\"1\"/><circle cx=\"197\" cy=\"73\" r=\"2.6\" fill=\"#c62f22\"/><circle cx=\"197\" cy=\"73\" r=\"5\" fill=\"none\" stroke=\"#2e2f37\" stroke-width=\"1\"/><circle cx=\"121\" cy=\"97\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"121\" cy=\"97\" r=\"5\" fill=\"none\" stroke=\"#2e2f37\" stroke-width=\"1\"/><circle cx=\"119\" cy=\"75\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"119\" cy=\"75\" r=\"5\" fill=\"none\" stroke=\"#2e2f37\" stroke-width=\"1\"/><circle cx=\"116\" cy=\"79\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"116\" cy=\"79\" r=\"5\" fill=\"none\" stroke=\"#2e2f37\" stroke-width=\"1\"/><circle cx=\"207\" cy=\"81\" r=\"2.6\" fill=\"#c62f22\"/><circle cx=\"207\" cy=\"81\" r=\"5\" fill=\"none\" stroke=\"#2e2f37\" stroke-width=\"1\"/><circle cx=\"150\" cy=\"87\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"150\" cy=\"87\" r=\"5\" fill=\"none\" stroke=\"#2e2f37\" stroke-width=\"1\"/><circle cx=\"171\" cy=\"83\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"171\" cy=\"83\" r=\"5\" fill=\"none\" stroke=\"#2e2f37\" stroke-width=\"1\"/><circle cx=\"169\" cy=\"72\" r=\"2.6\" fill=\"#c62f22\"/><circle cx=\"169\" cy=\"72\" r=\"5\" fill=\"none\" stroke=\"#2e2f37\" stroke-width=\"1\"/><circle cx=\"152\" cy=\"69\" r=\"2.6\" fill=\"#c62f22\"/><circle cx=\"152\" cy=\"69\" r=\"5\" fill=\"none\" stroke=\"#2e2f37\" stroke-width=\"1\"/><circle cx=\"111\" cy=\"84\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"111\" cy=\"84\" r=\"5\" fill=\"none\" stroke=\"#2e2f37\" stroke-width=\"1\"/><circle cx=\"189\" cy=\"86\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"189\" cy=\"86\" r=\"5\" fill=\"none\" stroke=\"#2e2f37\" stroke-width=\"1\"/><circle cx=\"139\" cy=\"23\" r=\"2.6\" fill=\"#c62f22\"/><circle cx=\"139\" cy=\"23\" r=\"5\" fill=\"none\" stroke=\"#2e2f37\" stroke-width=\"1\"/><circle cx=\"105\" cy=\"83\" r=\"2.6\" fill=\"#c62f22\"/><circle cx=\"105\" cy=\"83\" r=\"5\" fill=\"none\" stroke=\"#2e2f37\" stroke-width=\"1\"/><circle cx=\"208\" cy=\"77\" r=\"2.6\" fill=\"#c62f22\"/><circle cx=\"208\" cy=\"77\" r=\"5\" fill=\"none\" stroke=\"#2e2f37\" stroke-width=\"1\"/><circle cx=\"106\" cy=\"69\" r=\"2.6\" fill=\"#c62f22\"/><circle cx=\"106\" cy=\"69\" r=\"5\" fill=\"none\" stroke=\"#2e2f37\" stroke-width=\"1\"/><circle cx=\"226\" cy=\"85\" r=\"2.6\" fill=\"#c62f22\"/><circle cx=\"226\" cy=\"85\" r=\"5\" fill=\"none\" stroke=\"#2e2f37\" stroke-width=\"1\"/><circle cx=\"138\" cy=\"73\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"138\" cy=\"73\" r=\"5\" fill=\"none\" stroke=\"#2e2f37\" stroke-width=\"1\"/><circle cx=\"147\" cy=\"73\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"147\" cy=\"73\" r=\"5\" fill=\"none\" stroke=\"#2e2f37\" stroke-width=\"1\"/><circle cx=\"111\" cy=\"72\" r=\"2.6\" fill=\"#3d6a8a\" opacity=\".55\"/><circle cx=\"111\" cy=\"72\" r=\"5\" fill=\"none\" stroke=\"#2e2f37\" stroke-width=\"1\"/><text x=\"318\" y=\"133\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"end\">worst radius</text><text x=\"34\" y=\"10\" font-size=\"9.5\" fill=\"#5b5346\">worst texture</text><text x=\"318\" y=\"22\" font-size=\"9.5\" fill=\"#c62f22\" text-anchor=\"end\">● IsolationForest alarm</text><text x=\"318\" y=\"35\" font-size=\"9.5\" fill=\"#2e2f37\" text-anchor=\"end\">○ really malignant</text></svg>",
    "leg": "Real data: 357 benign and 20 malignant tumours (breast_cancer) — the malignant ones play rare anomalies. IsolationForest(contamination=0.05) on 30 features gave 19 alarms (red), 10 of them really malignant (circles). The drawing shows only 2 of the 30 features and some of the benign tumours, so some alarms lie \"in the crowd\". {{metoda-sklearn-narzedzia-leksykon-6|IsolationForest}} {{sp-contamination|contamination}}"
   },
   "kiedy": {
    "tak": "you have no labels or there are very few anomalies (e.g. 1 in 1000); you want a short list of \"suspects\" to check by hand; only a combination of ordinary values is odd (900 zloty at 3 a.m.).",
    "nie": "you have many labelled examples of fraud — then an ordinary classifier will learn more; only one column is odd — the IQR rule is enough (box plot); the data is a time series with a trend — remove the trend and the season first."
   },
   "pokretla": {
    "tytul": "4 · CONTROLS (THE 2–3 MOST IMPORTANT)",
    "lista": [
     "{{sp-contamination|contamination}} — what share of the data to <b>declare</b> anomalies. The model marks as many as you order, even in clean data. More → more caught, but also more false alarms.",
     "{{sp-n-neighbors|n_neighbors}} (LocalOutlierFactor) — with how many neighbours to compare the density. Few → sensitive to small clumps; many → sees only big deviations. {{sp-novelty|novelty=True}} — when you want to score new data.",
     "{{sp-nu|nu}} (OneClassSVM) — an upper bound on the share of the training data that may stay outside the boundary of normal. Always with scaling and small (0.01–0.1)."
    ]
   },
   "suwak": {
    "etyk": "TURN IT: model × contamination → HOW MANY MALIGNANT IT CATCHES AND HOW MANY ALARMS ARE RIGHT (REAL RESULTS, BREAST_CANCER)",
    "leg": "377 tumours: all 357 benign and 20 random malignant ones (random_state=0) — the malignant ones play the role of rare anomalies (5.3%). 30 features after StandardScaler. The models do not see the diagnosis; we use it only for the evaluation. LocalOutlierFactor(n_neighbors=20); OneClassSVM(gamma=\"scale\") gets the same number as nu; IsolationForest and EllipticEnvelope with random_state=0.",
    "par": [
     null,
     {
      "w": [
       "0.02",
       "0.05",
       "0.1",
       "0.2"
      ]
     }
    ],
    "miary": [
     {
      "n": "malignant caught (recall)"
     },
     {
      "n": "correct alarms (precision)"
     }
    ],
    "info": [
     "alarms (of 377)",
     "malignant caught"
    ],
    "wektor": {
     "n": "ALARMS AND MISSES",
     "et": [
      "correct alarms",
      "false alarms",
      "missed malignant"
     ]
    },
    "w": {
     "0.0": {
      "i": [
       null,
       "6 of 20"
      ],
      "c": "IsolationForest, contamination=0.02: <b>8 alarms</b>, 6 of them really malignant tumours (precision 0.750). It caught 6 of 20 (recall 0.300), missed 14. Few alarms: most are right, but most malignant cases slip through."
     },
     "0.1": {
      "i": [
       null,
       "10 of 20"
      ],
      "c": "IsolationForest, contamination=0.05: <b>19 alarms</b>, 10 of them really malignant tumours (precision 0.526). It caught 10 of 20 (recall 0.500), missed 10."
     },
     "0.2": {
      "i": [
       null,
       "14 of 20"
      ],
      "c": "IsolationForest, contamination=0.1: <b>38 alarms</b>, 14 of them really malignant tumours (precision 0.368). It caught 14 of 20 (recall 0.700), missed 6."
     },
     "0.3": {
      "i": [
       null,
       "18 of 20"
      ],
      "c": "IsolationForest, contamination=0.2: <b>76 alarms</b>, 18 of them really malignant tumours (precision 0.237). It caught 18 of 20 (recall 0.900), missed 2. More alarms = more caught, but at most one alarm in four is right. Someone has to check every alarm."
     },
     "1.0": {
      "i": [
       null,
       "5 of 20"
      ],
      "c": "LocalOutlierFactor, contamination=0.02: <b>8 alarms</b>, 5 of them really malignant tumours (precision 0.625). It caught 5 of 20 (recall 0.250), missed 15. Few alarms: most are right, but most malignant cases slip through."
     },
     "1.1": {
      "i": [
       null,
       "10 of 20"
      ],
      "c": "LocalOutlierFactor, contamination=0.05: <b>19 alarms</b>, 10 of them really malignant tumours (precision 0.526). It caught 10 of 20 (recall 0.500), missed 10."
     },
     "1.2": {
      "i": [
       null,
       "13 of 20"
      ],
      "c": "LocalOutlierFactor, contamination=0.1: <b>38 alarms</b>, 13 of them really malignant tumours (precision 0.342). It caught 13 of 20 (recall 0.650), missed 7."
     },
     "1.3": {
      "i": [
       null,
       "18 of 20"
      ],
      "c": "LocalOutlierFactor, contamination=0.2: <b>76 alarms</b>, 18 of them really malignant tumours (precision 0.237). It caught 18 of 20 (recall 0.900), missed 2. More alarms = more caught, but at most one alarm in four is right. Someone has to check every alarm."
     },
     "2.0": {
      "i": [
       null,
       "8 of 20"
      ],
      "c": "OneClassSVM, nu=0.02: <b>26 alarms</b>, 8 of them really malignant tumours (precision 0.308). It caught 8 of 20 (recall 0.400), missed 12. Note: nu is only an upper bound — you ordered about 8 alarms and got 26."
     },
     "2.1": {
      "i": [
       null,
       "6 of 20"
      ],
      "c": "OneClassSVM, nu=0.05: <b>28 alarms</b>, 6 of them really malignant tumours (precision 0.214). It caught 6 of 20 (recall 0.300), missed 14. Note: nu is only an upper bound — you ordered about 19 alarms and got 28."
     },
     "2.2": {
      "i": [
       null,
       "13 of 20"
      ],
      "c": "OneClassSVM, nu=0.1: <b>38 alarms</b>, 13 of them really malignant tumours (precision 0.342). It caught 13 of 20 (recall 0.650), missed 7."
     },
     "2.3": {
      "i": [
       null,
       "17 of 20"
      ],
      "c": "OneClassSVM, nu=0.2: <b>77 alarms</b>, 17 of them really malignant tumours (precision 0.221). It caught 17 of 20 (recall 0.850), missed 3. More alarms = more caught, but at most one alarm in four is right. Someone has to check every alarm."
     },
     "3.0": {
      "i": [
       null,
       "4 of 20"
      ],
      "c": "EllipticEnvelope, contamination=0.02: <b>8 alarms</b>, 4 of them really malignant tumours (precision 0.500). It caught 4 of 20 (recall 0.200), missed 16. Few alarms: most are right, but most malignant cases slip through."
     },
     "3.1": {
      "i": [
       null,
       "8 of 20"
      ],
      "c": "EllipticEnvelope, contamination=0.05: <b>19 alarms</b>, 8 of them really malignant tumours (precision 0.421). It caught 8 of 20 (recall 0.400), missed 12."
     },
     "3.2": {
      "i": [
       null,
       "14 of 20"
      ],
      "c": "EllipticEnvelope, contamination=0.1: <b>38 alarms</b>, 14 of them really malignant tumours (precision 0.368). It caught 14 of 20 (recall 0.700), missed 6."
     },
     "3.3": {
      "i": [
       null,
       "19 of 20"
      ],
      "c": "EllipticEnvelope, contamination=0.2: <b>76 alarms</b>, 19 of them really malignant tumours (precision 0.250). It caught 19 of 20 (recall 0.950), missed 1. More alarms = more caught, but at most one alarm in four is right. Someone has to check every alarm."
     }
    }
   },
   "czytanie": "<code>fit_predict(X)</code> → <b>1</b> = normal, <b>−1</b> = anomaly. <code>decision_function</code> and <code>score_samples</code> give a continuous score: the lower, the odder. Sort by it and you get a queue of \"check these first\".<br>LocalOutlierFactor: {{sa-negative-outlier-factor|negative_outlier_factor_}} — about −1 = an ordinary point, much lower = odd. The threshold between normal and alarm is {{sa-offset|offset_}}.<br>If you have even a few labels, judge the alarms like a classifier. Here IsolationForest at contamination=0.05: 19 alarms, 10 correct (precision 0.526, recall 0.500). {{metoda-ml-confusion-matrix-metryki-4|recall}}",
   "pulapki": [
    "<b>The model finds anomalies even where there are none.</b> On the 357 benign tumours alone IsolationForest(contamination=0.05) marks <b>18</b> as anomalies, and with <code>contamination=\"auto\"</code> — <b>33</b>. contamination is an order, not a discovery. {{sp-contamination|contamination}}",
    "<b>LocalOutlierFactor without novelty will not score new data.</b> <code>LocalOutlierFactor().fit(X).predict(nowe)</code> → <code>AttributeError</code> (no predict). With <code>novelty=True</code> it works: you train on normal data and check the new data. {{sp-novelty|novelty}} {{metoda-ml-lof|LocalOutlierFactor}}",
    "<b>nu is not an exact share.</b> OneClassSVM(nu=0.02) on 377 tumours gives <b>26</b> alarms instead of about 8, and nu=0.05 — 28 instead of about 19. Always count the alarms: <code>(model.predict(X) == -1).sum()</code>. {{sp-nu|nu}}"
   ],
   "sciezka": {
    "zadanieT": "Suspicious card transactions"
   },
   "potem": [
    "<b>How many alarms can someone manage to check?</b> Set {{sp-contamination|contamination}} from that number, not \"by eye\". At 0.2 IsolationForest catches 18 of 20, but three alarms in four are false.",
    "<b>Are the alarms data errors or real exceptions?</b> Look at the 10 oddest rows (the lowest <code>score_samples</code>). {{metoda-ml-odst-co-zrobic|what to do with outliers}}",
    "<b>Would a simpler rule do?</b> When only one column is odd, compare with the IQR rule. {{lab:zywe/metoda-viz-plt-boxplot|Live formulas → box plot}}",
    "<b>Do you already have some labels?</b> Compute the precision and recall of the alarms. When there are plenty of labels, switch to an ordinary classifier ({{w:karta/las|random forest}}, {{w:karta/gb|boosting}})."
   ],
   "hasla": [
    [
     null,
     null,
     "anomalies without labels: cutting off with random cuts, contamination"
    ],
    [
     null,
     null,
     "anomalies by neighbourhood density, novelty"
    ],
    [
     null,
     null,
     "a boundary of normal learned on good data only"
    ],
    [
     null,
     null,
     "an ellipse around one \"bell\" of normal data"
    ],
    [
     null,
     null,
     "what share of the data to declare anomalies (Parameter glossary)"
    ],
    [
     null,
     null,
     "LocalOutlierFactor for scoring new data (Parameter glossary)"
    ],
    [
     null,
     null,
     "an upper bound on the share of training data outside the boundary (Parameter glossary)"
    ],
    [
     null,
     null,
     "the \"outlyingness\" score in LocalOutlierFactor (Parameter and attribute glossary)"
    ],
    [
     null,
     null,
     "the threshold between normal and alarm (Parameter and attribute glossary)"
    ]
   ],
   "porownaj": {
    "etyk": "8 · COMPARE WITH (377 TUMOURS, contamination / nu = 0.05)",
    "kol": [
     null,
     "alarms",
     "malignant caught (of 20)",
     "what it means"
    ],
    "wiersze": [
     [
      null,
      null,
      null,
      "fast, no scaling needed — a good start"
     ],
     [
      null,
      null,
      null,
      "the same; also sees local anomalies"
     ],
     [
      null,
      null,
      null,
      "assumes one \"bell\" — a little weaker here"
     ],
     [
      "OneClassSVM (nu=0.05)",
      null,
      null,
      "more alarms, fewer correct — needs tuning of nu and gamma"
     ]
    ],
    "linki": "{{w:karta/grupy-gestosc|card: DBSCAN (noise = −1)}} {{w:karta/svm|card: SVM}} {{lex-ml-k-anomalie|Lexicon: anomaly detection}} {{pojecie-pipeline-anomalii|anomaly pipeline}} {{pojecie-anomalie-w-szeregach|anomalies in time series}} {{metoda-ml-odst-gdzie|where to look for outliers}}"
   },
   "kod": "import numpy as np\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.ensemble import IsolationForest\n\nX, y = load_breast_cancer(return_X_y=True)\nrng = np.random.default_rng(0)\nmalignant = rng.choice(np.where(y == 0)[0], 20, replace=False)\nrows = np.r_[np.where(y == 1)[0], malignant]  # 357 benign + 20 malignant\nX, anomaly = StandardScaler().fit_transform(X[rows]), y[rows] == 0\nalarm = IsolationForest(contamination=0.05, random_state=0).fit_predict(X) == -1\nprint(alarm.sum(), (alarm & anomaly).sum())"
  },
  {
   "nazwa": "t-SNE and UMAP",
   "rodzaj": "2D map",
   "znaczki": [
    null,
    "a 2D map for looking at"
   ],
   "lead": "They turn data with many columns into a map on a plane on which neighbours stay next to each other. They are for looking: are there groups in the data, and do the classes separate?",
   "doCzego": "<b>Draws</b> data from dozens of columns as 2D points. It shows groups much more clearly than {{w:karta/pca|PCA}}, but the axes mean nothing. <b>t-SNE</b> (sklearn) takes care of the nearest neighbours. <b>UMAP</b> (the umap-learn library) is faster, keeps the overall layout better and can add new points. You confirm the groups from the map later on the full data. {{pojecie-redukcja-wymiarow|dimensionality reduction}} {{pojecie-tsne-od-zera|t-SNE from the inside}}",
   "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><circle cx=\"83\" cy=\"28\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"87\" cy=\"108\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"71\" cy=\"27\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"32\" cy=\"34\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"98\" cy=\"119\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"48\" cy=\"85\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"45\" cy=\"51\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"52\" cy=\"82\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"82\" cy=\"25\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"25\" cy=\"40\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"78\" cy=\"84\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"108\" cy=\"122\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"98\" cy=\"121\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"72\" cy=\"57\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"36\" cy=\"51\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"87\" cy=\"116\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"33\" cy=\"90\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"89\" cy=\"117\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"108\" cy=\"42\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"70\" cy=\"23\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"66\" cy=\"65\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"33\" cy=\"58\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"35\" cy=\"86\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"177\" cy=\"61\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"41\" cy=\"52\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"21\" cy=\"48\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"57\" cy=\"51\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"46\" cy=\"57\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"87\" cy=\"68\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"77\" cy=\"70\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"51\" cy=\"31\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"47\" cy=\"86\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"52\" cy=\"26\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"93\" cy=\"112\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"99\" cy=\"116\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"22\" cy=\"38\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"34\" cy=\"42\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"15\" cy=\"43\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"70\" cy=\"24\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"52\" cy=\"26\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"40\" cy=\"61\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"34\" cy=\"29\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"81\" cy=\"122\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"32\" cy=\"61\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"49\" cy=\"55\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"88\" cy=\"125\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"82\" cy=\"84\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"34\" cy=\"89\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"13\" cy=\"39\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"21\" cy=\"34\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"70\" cy=\"71\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"68\" cy=\"62\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"68\" cy=\"23\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"33\" cy=\"34\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"49\" cy=\"49\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"51\" cy=\"52\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"36\" cy=\"60\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"96\" cy=\"121\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"25\" cy=\"34\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"38\" cy=\"51\" r=\"1.8\" fill=\"#d8ccb0\"/><circle cx=\"166\" cy=\"102\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"145\" cy=\"102\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"154\" cy=\"108\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"164\" cy=\"106\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"151\" cy=\"100\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"148\" cy=\"98\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"136\" cy=\"100\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"152\" cy=\"103\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"150\" cy=\"107\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"149\" cy=\"101\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"154\" cy=\"105\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"142\" cy=\"106\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"147\" cy=\"104\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"138\" cy=\"103\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"145\" cy=\"103\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"157\" cy=\"101\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"149\" cy=\"105\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"153\" cy=\"106\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"146\" cy=\"104\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"158\" cy=\"107\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"149\" cy=\"109\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"141\" cy=\"111\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"138\" cy=\"106\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"159\" cy=\"105\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"151\" cy=\"108\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"164\" cy=\"98\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"159\" cy=\"104\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"143\" cy=\"101\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"144\" cy=\"108\" r=\"2.4\" fill=\"#3d6a8a\"/><circle cx=\"153\" cy=\"114\" r=\"2.4\" fill=\"#3d6a8a\"/><text x=\"150\" y=\"109\" font-size=\"15\" font-weight=\"bold\" fill=\"#3d6a8a\" text-anchor=\"middle\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">0</text><circle cx=\"99\" cy=\"80\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"103\" cy=\"71\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"106\" cy=\"78\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"96\" cy=\"75\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"54\" cy=\"110\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"109\" cy=\"77\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"131\" cy=\"63\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"108\" cy=\"73\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"50\" cy=\"107\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"102\" cy=\"73\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"114\" cy=\"77\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"51\" cy=\"107\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"121\" cy=\"64\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"122\" cy=\"60\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"97\" cy=\"74\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"102\" cy=\"80\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"104\" cy=\"80\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"51\" cy=\"108\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"96\" cy=\"77\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"123\" cy=\"55\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"100\" cy=\"73\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"54\" cy=\"106\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"110\" cy=\"64\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"96\" cy=\"75\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"129\" cy=\"61\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"113\" cy=\"74\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"51\" cy=\"107\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"56\" cy=\"110\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"110\" cy=\"75\" r=\"2.4\" fill=\"#c62f22\"/><circle cx=\"111\" cy=\"79\" r=\"2.4\" fill=\"#c62f22\"/><text x=\"109\" y=\"80\" font-size=\"15\" font-weight=\"bold\" fill=\"#c62f22\" text-anchor=\"middle\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">1</text><circle cx=\"167\" cy=\"59\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"152\" cy=\"50\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"166\" cy=\"66\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"159\" cy=\"59\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"166\" cy=\"58\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"163\" cy=\"51\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"155\" cy=\"69\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"147\" cy=\"33\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"174\" cy=\"53\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"154\" cy=\"50\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"153\" cy=\"61\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"165\" cy=\"60\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"167\" cy=\"50\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"149\" cy=\"50\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"148\" cy=\"67\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"171\" cy=\"56\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"168\" cy=\"57\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"162\" cy=\"51\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"171\" cy=\"67\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"160\" cy=\"53\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"161\" cy=\"57\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"155\" cy=\"50\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"172\" cy=\"66\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"159\" cy=\"60\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"155\" cy=\"49\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"165\" cy=\"62\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"153\" cy=\"65\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"153\" cy=\"62\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"169\" cy=\"50\" r=\"2.4\" fill=\"#3f7a52\"/><circle cx=\"162\" cy=\"52\" r=\"2.4\" fill=\"#3f7a52\"/><text x=\"161\" y=\"63\" font-size=\"15\" font-weight=\"bold\" fill=\"#3f7a52\" text-anchor=\"middle\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">4</text><circle cx=\"133\" cy=\"33\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"115\" cy=\"29\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"134\" cy=\"40\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"122\" cy=\"28\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"127\" cy=\"32\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"132\" cy=\"40\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"128\" cy=\"13\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"126\" cy=\"27\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"123\" cy=\"20\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"127\" cy=\"15\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"126\" cy=\"20\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"137\" cy=\"27\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"123\" cy=\"10\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"120\" cy=\"14\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"124\" cy=\"15\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"127\" cy=\"19\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"126\" cy=\"31\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"118\" cy=\"15\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"118\" cy=\"19\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"126\" cy=\"29\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"133\" cy=\"32\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"125\" cy=\"32\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"127\" cy=\"27\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"125\" cy=\"13\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"129\" cy=\"14\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"124\" cy=\"17\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"128\" cy=\"20\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"126\" cy=\"15\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"131\" cy=\"27\" r=\"2.4\" fill=\"#8a6d2f\"/><circle cx=\"120\" cy=\"16\" r=\"2.4\" fill=\"#8a6d2f\"/><text x=\"126\" y=\"29\" font-size=\"15\" font-weight=\"bold\" fill=\"#8a6d2f\" text-anchor=\"middle\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">7</text><text x=\"322\" y=\"40\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"end\">1797 digits, each = 64 pixels</text><text x=\"322\" y=\"54\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"end\">→ 2 numbers (a point on the map)</text><text x=\"322\" y=\"80\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"end\">colour = the true digit</text><text x=\"322\" y=\"94\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"end\">(grey: the other digits)</text></svg>",
    "leg": "A real t-SNE map (perplexity=30) for 1797 handwritten digits. Each digit is 64 numbers (pixels); t-SNE turns them into 2 so that similar pictures lie close together. The model did not know the digits — we added the colours afterwards to check the map. {{metoda-ml-tsne|TSNE}} {{sa-embedding|embedding_}}"
   },
   "kiedy": {
    "tak": "you want to see whether data with many columns has groups; you are checking whether the classes can be separated before you build a model; you are looking for odd points and label mistakes.",
    "nie": "you need features for a model — the map coordinates are not reliable features (use PCA); you want to measure distances between groups — on the map they mean nothing; you have millions of rows — t-SNE is slow (first PCA to about 50 columns, or UMAP)."
   },
   "pokretla": {
    "tytul": "4 · CONTROLS (THE 2–3 MOST IMPORTANT)",
    "lista": [
     "{{sp-perplexity|perplexity}} (t-SNE) — with roughly how many neighbours each point \"sticks together\" (30 by default). Few → many small islands; many → a more general map. It must be smaller than the number of rows.",
     "{{sp-n-neighbors|n_neighbors}} (UMAP) — the same idea: how many nearest neighbours it takes into account (15 by default). At 2 the map falls apart into pieces; at 50 you see the overall layout, with fewer details.",
     "{{sp-min-dist|min_dist}} (UMAP) — how tightly the points may stand on the map: 0.0 → packed clumps, 0.9 → spread out. Plus {{sp-random-state|random_state}} — the same picture on every run."
    ]
   },
   "suwak": {
    "etyk": "TURN IT: method × number of neighbours → DID THE MAP KEEP THE NEIGHBOURHOODS (REAL RESULTS, DIGITS)",
    "leg": "1797 digits (64 pixels) after StandardScaler. TSNE(perplexity, random_state=0) from sklearn 1.4.2 and umap.UMAP(n_neighbors, min_dist=0.1, random_state=42) from umap-learn 0.5.7, as in the {{metoda-ml-umap|UMAP}} entry. \"kNN on the map\" = how often the 5 nearest points of the map guess the digit (cross-validation, 5 folds). \"Trust\" (trustworthiness, 0–1) says whether the neighbours on the map were neighbours in the 64 columns. For comparison: kNN on the full 64 columns 0.944, on 2D PCA — 0.514.",
    "par": [
     {
      "n": "method"
     },
     {
      "n": "number of neighbours"
     }
    ],
    "miary": [
     {
      "n": "kNN on the map"
     },
     {
      "n": "trust"
     }
    ],
    "wektor": {
     "n": "kNN ACCURACY FOR EACH DIGIT",
     "et": [
      "digit 0",
      "digit 1",
      "digit 2",
      "digit 3",
      "digit 4",
      "digit 5",
      "digit 6",
      "digit 7",
      "digit 8",
      "digit 9"
     ]
    },
    "w": {
     "0.0": {
      "c": "t-SNE, perplexity=2: the 5 nearest points on the map guess the digit in <b>93.2%</b> of cases (PCA in 2D: 51.4%). The weakest is digit 3 (88%) — it mixes with similar ones."
     },
     "0.1": {
      "c": "t-SNE, perplexity=5: the 5 nearest points on the map guess the digit in <b>95.3%</b> of cases (PCA in 2D: 51.4%). The weakest is digit 8 (89%) — it mixes with similar ones."
     },
     "0.2": {
      "c": "t-SNE, perplexity=15: the 5 nearest points on the map guess the digit in <b>95.8%</b> of cases (PCA in 2D: 51.4%). The weakest is digit 8 (90%) — it mixes with similar ones."
     },
     "0.3": {
      "c": "t-SNE, perplexity=30: the 5 nearest points on the map guess the digit in <b>95.4%</b> of cases (PCA in 2D: 51.4%). The weakest is digit 8 (88%) — it mixes with similar ones."
     },
     "0.4": {
      "c": "t-SNE, perplexity=50: the 5 nearest points on the map guess the digit in <b>94.8%</b> of cases (PCA in 2D: 51.4%). The weakest is digit 3 (89%) — it mixes with similar ones."
     },
     "1.0": {
      "c": "UMAP, n_neighbors=2: too few neighbours — the map breaks into small pieces. kNN is right only 54.7% of the time (PCA: 51.4%). Digit 4 is recognised 42% of the time."
     },
     "1.1": {
      "c": "UMAP, n_neighbors=5: the 5 nearest points on the map guess the digit in <b>95.8%</b> of cases (PCA in 2D: 51.4%). The weakest is digit 3 (90%) — it mixes with similar ones."
     },
     "1.2": {
      "c": "UMAP, n_neighbors=15: the 5 nearest points on the map guess the digit in <b>95.7%</b> of cases (PCA in 2D: 51.4%). The weakest is digit 2 (91%) — it mixes with similar ones."
     },
     "1.3": {
      "c": "UMAP, n_neighbors=30: the 5 nearest points on the map guess the digit in <b>94.2%</b> of cases (PCA in 2D: 51.4%). The weakest is digit 2 (88%) — it mixes with similar ones."
     },
     "1.4": {
      "c": "UMAP, n_neighbors=50: the 5 nearest points on the map guess the digit in <b>91.8%</b> of cases (PCA in 2D: 51.4%). The weakest is digit 2 (85%) — it mixes with similar ones."
     }
    }
   },
   "czytanie": "<code>fit_transform(X)</code> → a 1797 × 2 table: the coordinates of the points. You plot them and colour them by the true class or by a k-means group.<br>What matters is <b>who neighbours whom</b>. What does not matter: the distances between clumps, their size or the direction of the axes.<br>{{sa-kl-divergence|kl_divergence_}} (t-SNE) — how much of the neighbourhood was \"lost\". Compare only at the same perplexity: 5 → 0.975, 30 → 0.837, 100 → 0.694 — here a lower number does not mean a better map.",
   "pulapki": [
    "<b>Distances between clumps lie.</b> In the 64 columns the nine lies closest to zero on average, and the one is the furthest. On the t-SNE map it is the other way round: the one is closest to zero, the nine — the furthest. {{pojecie-stabilnosc-tsne|stability of t-SNE and UMAP}}",
    "<b>t-SNE has no transform.</b> <code>TSNE().fit(X).transform(nowe)</code> → <code>AttributeError</code>. New points = computing the whole map again. UMAP has <code>transform</code>, and so does PCA. {{metoda-ml-umap|UMAP}}",
    "<b>Too few neighbours ruin the map.</b> UMAP with n_neighbors=2: kNN on the map only <b>0.547</b> (at 15 — 0.957). The map falls apart into small islands that look like \"discovered groups\". {{sp-n-neighbors|n_neighbors}}"
   ],
   "potem": [
    "<b>Are the groups from the map real?</b> Check them with {{w:karta/grupy-gestosc|clustering}} or with a model on the full data, not on the map coordinates.",
    "<b>Is the picture stable?</b> Run it with a different {{sp-random-state|random_state}} and a different perplexity. Here t-SNE with random_state 0 and 1 gave the same kNN accuracy: 0.954. {{pojecie-stabilnosc-tsne|stability of t-SNE}}",
    "<b>Is PCA enough?</b> On digits 2D PCA gives only 0.514. But when PCA is enough, it is faster, and its axes mean something. {{w:karta/pca|card: PCA}}",
    "<b>Lots of data?</b> First reduce it with PCA to about 50 columns, then t-SNE — or go straight to {{metoda-ml-umap|UMAP}}."
   ],
   "hasla": [
    [
     null,
     null,
     "a 2D neighbourhood map in sklearn — the perplexity knob"
    ],
    [
     null,
     null,
     "a faster 2D map with transform — n_neighbors and min_dist"
    ],
    [
     null,
     null,
     "with how many neighbours a point sticks together (Parameter glossary)"
    ],
    [
     null,
     null,
     "how tightly the points stand on the UMAP map (Parameter glossary)"
    ],
    [
     null,
     null,
     "how much of the neighbourhood was lost (Parameter and attribute glossary)"
    ],
    [
     null,
     null,
     "the coordinates of the points on the map (Parameter and attribute glossary)"
    ]
   ],
   "porownaj": {
    "etyk": "8 · COMPARE WITH (DIGITS, kNN ON THE MAP, 5 FOLDS)",
    "kol": [
     "method",
     null,
     "what it means"
    ],
    "wiersze": [
     [
      null,
      "0.954",
      "clear clumps, but no transform"
     ],
     [
      null,
      "0.957",
      "the same; faster on big data, has transform"
     ],
     [
      "PCA → 2 columns",
      "0.514",
      "simple and repeatable, but the digits overlap"
     ],
     [
      "the full 64 columns (no map)",
      "0.944",
      "the 2D map keeps almost all the information about neighbours"
     ]
    ],
    "linki": "{{w:karta/pca|card: PCA}} {{w:karta/kmeans|card: k-means}} {{metoda-ml-tsne|Lexicon: TSNE}} {{metoda-ml-umap|Lexicon: UMAP}} {{pojecie-tsne-od-zera|t-SNE from the inside}} {{pojecie-przeklenstwo-wymiarowosci|curse of dimensionality}}"
   }
  },
  {
   "nazwa": "ARIMA and Prophet",
   "rodzaj": "forecast over time",
   "znaczki": [
    null,
    "forecast over time"
   ],
   "lead": "Models that forecast a time series from its own past: it will be similar to recently and to a year ago at this time. Prophet builds the forecast from a trend, the weekly and yearly rhythm, and holidays.",
   "doCzego": "<b>Forecasts a number over time</b>: next month's sales, website traffic, electricity use. <b>ARIMA</b> (statsmodels) combines the latest values, differencing and the latest mistakes; <b>SARIMA</b> adds the same month a year earlier. <b>Prophet</b> (a library from Meta) needs no choosing of orders — columns with the date and the value are enough. Before the forecast: splitting into trend and season, a stationarity test, autocorrelation. {{pojecie-szereg-czasowy|time series}} {{pojecie-sezonowosc|seasonality}}",
   "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><rect x=\"218\" y=\"8\" width=\"102\" height=\"112\" fill=\"#f3d48a\" opacity=\".35\"/><polyline points=\"20,99 28,86 37,79 45,80 54,73 62,85 71,86 79,103 87,99 96,104 104,106 113,92 121,78 130,65 138,62 146,58 155,52 163,60 172,65 180,70 189,88 197,79 205,69 214,67 222,58 231,38 239,31 248,24 256,30 264,41 273,43 281,52 290,51 298,55 307,59 315,48\" fill=\"none\" stroke=\"#3d6a8a\" stroke-width=\"2\"/><polyline points=\"222,53 231,40 239,36 248,33 256,27 264,37 273,40 281,50 290,59 298,56 307,50 315,44\" fill=\"none\" stroke=\"#c62f22\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"22\" y=\"18\" font-size=\"9.5\" fill=\"#3d6a8a\">sales (last 3 years)</text><text x=\"222\" y=\"18\" font-size=\"9.5\" fill=\"#8a6d2f\">test: the last year</text><text x=\"222\" y=\"132\" font-size=\"9.5\" fill=\"#c62f22\">- - SARIMA forecast</text><text x=\"20\" y=\"132\" font-size=\"9.5\" fill=\"#5b5346\">months →</text></svg>",
    "leg": "Real data from the ARIMA entry: 7 years of monthly sales (trend + yearly rhythm + noise). The model learns on 6 years, and the last year (yellow background) is the test. SARIMA (1, 1, 1)(1, 1, 0, 12) hits the shape of the year, because it looks at the same month a year earlier. {{metoda-ml-arima|ARIMA}} {{metoda-ml-seasonal-decompose|trend + season}}"
   },
   "kiedy": {
    "tak": "one series with a clear trend and season (months, days of the week); you need a forecast with an uncertainty interval; you have at least 2–3 full seasons of history.",
    "nie": "many features affect the result at once (weather, prices, promotions) — then an ML model on lag features; the history is very short (fewer than 2 seasons); the series changes in jumps without any rhythm."
   },
   "pokretla": {
    "tytul": "4 · CONTROLS (THE 2–3 MOST IMPORTANT)",
    "lista": [
     "{{sp-order|order}} = (p, d, q) — p: how many latest values, d: how many times to difference (remove the trend), q: how many latest mistakes. You take d from the {{metoda-ml-adfuller|ADF}} test, p and q from {{metoda-ml-plot-acf|ACF / PACF}}.",
     "{{sp-seasonal-order|seasonal_order}} = (P, D, Q, s) — the same building blocks for the values from s steps back (s=12 for months, 7 for days). On data with a season this is the most important knob: MAE 21.3 → 4.6.",
     "{{sp-changepoint-prior-scale|changepoint_prior_scale}} (Prophet) — how easily the trend changes direction. 0.001 → a stiff line (MAE 17.61), the default 0.05 → 4.29, and 0.5 → 3.53."
    ]
   },
   "suwak": {
    "etyk": "TURN IT: order × seasonal_order → FORECAST ERROR FOR THE LAST YEAR (REAL RESULTS, STATSMODELS)",
    "leg": "Data from the {{metoda-ml-arima|ARIMA}} entry: 84 months of sales (random_state 1), learning on 72, testing on the last 12. ARIMA(trening, order, seasonal_order).fit() from statsmodels. MAE = the average error in units; the naive forecast (\"like the last month\") has 23.2. AIC compares models on the same data — lower = better. The Prophet numbers on this card are the ready results of the {{metoda-ml-prophet|Prophet}} entry (Prophet 1.6.0; different data: 3 years of daily sales, a 60-day forecast).",
    "miary": [
     {
      "n": "MAE (units)"
     }
    ],
    "info": [
     "months inside the 95% interval"
    ],
    "wektor": {
     "n": "ERROR IN EACH TEST MONTH (FORECAST − TRUTH, UNITS)",
     "et": [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec"
     ]
    },
    "w": {
     "0.0": {
      "i": [
       "9 of 12"
      ],
      "c": "order=(0, 1, 0) without the seasonal part: the model does not know sales grow in summer. It is off by <b>23.2 units</b> on average — almost like the naive forecast (23.2). Worst in April: it undershoots by 44.0."
     },
     "0.1": {
      "i": [
       "12 of 12"
      ],
      "c": "order=(0, 1, 0) + seasonal_order=(1, 1, 0, 12): the model also looks at the same month a year earlier. The error drops to <b>4.5 units</b> (naive: 23.2), and the real sales fall inside the 95% interval in 12 of 12 months."
     },
     "1.0": {
      "i": [
       "8 of 12"
      ],
      "c": "order=(1, 0, 0) without the seasonal part: the model does not know sales grow in summer. It is off by <b>29.0 units</b> on average — even worse than the naive forecast (23.2). Worst in April: it undershoots by 47.7."
     },
     "1.1": {
      "i": [
       "12 of 12"
      ],
      "c": "order=(1, 0, 0) + seasonal_order=(1, 1, 0, 12): the model also looks at the same month a year earlier. The error drops to <b>4.9 units</b> (naive: 23.2), and the real sales fall inside the 95% interval in 12 of 12 months."
     },
     "2.0": {
      "i": [
       "12 of 12"
      ],
      "c": "order=(1, 1, 1) without the seasonal part: the model does not know sales grow in summer. It is off by <b>21.3 units</b> on average — almost like the naive forecast (23.2). Worst in April: it undershoots by 42.0."
     },
     "2.1": {
      "i": [
       "12 of 12"
      ],
      "c": "order=(1, 1, 1) + seasonal_order=(1, 1, 0, 12): the model also looks at the same month a year earlier. The error drops to <b>4.6 units</b> (naive: 23.2), and the real sales fall inside the 95% interval in 12 of 12 months."
     }
    }
   },
   "czytanie": "<code>model.forecast(12)</code> — a forecast for 12 steps; <code>get_forecast(12).conf_int()</code> — the 95% interval. Here SARIMA keeps the real sales inside the interval in all 12 months.<br>{{sa-aic-bic|aic}} — for choosing between models on the same data: (1, 1, 1) with the season has 385.6, without the season 516.2. The final choice is still made on a period the model has not seen.<br>Prophet: <code>predict</code> returns <code>yhat</code> and the interval <code>yhat_lower</code>–<code>yhat_upper</code> (80% by default). In the Prophet entry: MAE 4.29 over 60 days and 29 of 60 days inside the interval. {{metoda-ml-prophet|Prophet}}",
   "pulapki": [
    "<b>Without the seasonal part ARIMA hardly helps.</b> ARIMA(1, 1, 1) is off by <b>21.3 units</b> on average, and the naive forecast — by 23.2. With <code>seasonal_order=(1, 1, 0, 12)</code>: <b>4.6</b>. You will see the season in {{metoda-ml-seasonal-decompose|seasonal_decompose}} and {{metoda-ml-plot-acf|ACF}}.",
    "<b>A series with a trend is not stationary.</b> {{metoda-ml-adfuller|adfuller}} on these sales: p = 0.956 (NO). After <code>diff()</code>: p = 0.000 (YES) — hence d = 1. ARIMA(1, 0, 0) without differencing and season is off by 29.0 — worse than the naive forecast.",
    "<b>Prophet needs the columns ds and y.</b> With the columns \"data\" and \"sprzedaz\": <code>ValueError: Dataframe must have columns \"ds\" and \"y\"…</code>. A trend that is too stiff (<code>changepoint_prior_scale=0.001</code>) gives MAE 17.61 instead of 4.29 and 0 of 60 days inside the interval. Source: the ready results of the {{metoda-ml-prophet|Prophet}} entry."
   ],
   "potem": [
    "<b>Are the trend and the season where you think they are?</b> Split the series: {{metoda-ml-seasonal-decompose|seasonal_decompose}} and {{sa-trend-seasonal-resid|trend / seasonal / resid}}.",
    "<b>Does the model beat a simple forecast?</b> Always compare with the {{pojecie-prognoza-naiwna|naive forecast}}: here 23.2 versus 4.6.",
    "<b>Is the result not just the luck of one year?</b> Check several periods one after another — {{metoda-ml-time-series-split|TimeSeriesSplit}}, never random shuffling.",
    "<b>Would a simpler model do?</b> Holt-Winters (ExponentialSmoothing with trend and season) gets 3.9 here — without choosing orders. Many features at once? Build {{pojecie-cechy-opoznione|lag features}} and an ML model."
   ],
   "hasla": [
    [
     null,
     null,
     "a forecast from the series' past — order and seasonal_order"
    ],
    [
     null,
     null,
     "trend + weekly and yearly rhythm + holidays; columns ds and y"
    ],
    [
     null,
     null,
     "splitting into trend, seasonality and residuals"
    ],
    [
     null,
     null,
     "a stationarity test — where d in ARIMA comes from"
    ],
    [
     null,
     null,
     "autocorrelation — where p and q come from"
    ],
    [
     null,
     null,
     "the seasonal part of ARIMA (Parameter glossary)"
    ],
    [
     null,
     null,
     "how easily the trend in Prophet changes direction (Parameter glossary)"
    ],
    [
     null,
     null,
     "the length of the season in seasonal_decompose (Parameter glossary)"
    ],
    [
     null,
     null,
     "how many lags on the ACF plot (Parameter glossary)"
    ],
    [
     null,
     null,
     "the parts of the series decomposition (Parameter and attribute glossary)"
    ]
   ],
   "porownaj": {
    "etyk": "8 · COMPARE WITH (THE SAME DATA, THE LAST 12 MONTHS)",
    "kol": [
     "forecast",
     "MAE (units)",
     "what it means"
    ],
    "wiersze": [
     [
      null,
      "4.6",
      "trend + season; 12 of 12 months inside the 95% interval"
     ],
     [
      null,
      "3.9",
      "simpler, without choosing orders — even better here"
     ],
     [
      "ARIMA (1, 1, 1) without season",
      "21.3",
      "does not see the yearly rhythm"
     ],
     [
      "naive: \"like the last month\"",
      "23.2",
      "the point of reference"
     ],
     [
      "seasonal naive: \"like a year ago\"",
      "23.3",
      "knows the season, but not the trend (+24 units a year)"
     ]
    ],
    "linki": "{{lex-ml-k-szeregi|Lexicon: time series}} {{metoda-ml-arima|Lexicon: ARIMA}} {{metoda-ml-prophet|Lexicon: Prophet}} {{pojecie-prognoza-probabilistyczna|forecast with an interval}} {{pojecie-anomalie-w-szeregach|anomalies in time series}} {{w:karta/reglin|card: Linear regression}}"
   }
  },
  {
   "nazwa": "Convolutional network (CNN)",
   "rodzaj": "image → category",
   "znaczki": [
    null,
    "images"
   ],
   "lead": "A network for images. It slides small filters over the picture that look for lines, arcs and blobs — the same way in every place. From these traces it builds the answer.",
   "doCzego": "Recognises <b>what is in a picture</b>: a digit, an animal, a defect in a product photo. The version with a decoder also marks <b>which pixels</b> belong to the object (segmentation). Usually you do not train it from scratch, you fine-tune a ready-made network. {{pojecie-konwolucja|convolution}} {{pojecie-zastosowania-cnn|uses of CNNs}}",
   "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><rect x=\"10\" y=\"22\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"25\" y=\"22\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"40\" y=\"22\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"55\" y=\"22\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"70\" y=\"22\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"85\" y=\"22\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"10\" y=\"37\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"25\" y=\"37\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"40\" y=\"37\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"55\" y=\"37\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"70\" y=\"37\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"85\" y=\"37\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"10\" y=\"52\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"25\" y=\"52\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"40\" y=\"52\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"55\" y=\"52\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"70\" y=\"52\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"85\" y=\"52\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"10\" y=\"67\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"25\" y=\"67\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"40\" y=\"67\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"55\" y=\"67\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"70\" y=\"67\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"85\" y=\"67\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"10\" y=\"82\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"25\" y=\"82\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"40\" y=\"82\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"55\" y=\"82\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"70\" y=\"82\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"85\" y=\"82\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"10\" y=\"97\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"25\" y=\"97\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"40\" y=\"97\" width=\"14\" height=\"14\" fill=\"#2e2f37\"/><rect x=\"55\" y=\"97\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"70\" y=\"97\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"85\" y=\"97\" width=\"14\" height=\"14\" fill=\"#f3d48a\"/><rect x=\"24\" y=\"36\" width=\"45\" height=\"45\" fill=\"none\" stroke=\"#c62f22\" stroke-width=\"2.5\"/><line x1=\"104\" y1=\"60\" x2=\"128\" y2=\"60\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><polygon points=\"128,56 135,60 128,64\" fill=\"#8a6d2f\"/><rect x=\"138\" y=\"35\" width=\"16\" height=\"16\" fill=\"#2e2f37\"/><text x=\"146\" y=\"47\" font-size=\"9\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">-1</text><rect x=\"155\" y=\"35\" width=\"16\" height=\"16\" fill=\"#2e2f37\"/><text x=\"163\" y=\"47\" font-size=\"9\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">0</text><rect x=\"172\" y=\"35\" width=\"16\" height=\"16\" fill=\"#2e2f37\"/><text x=\"180\" y=\"47\" font-size=\"9\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">1</text><rect x=\"138\" y=\"52\" width=\"16\" height=\"16\" fill=\"#2e2f37\"/><text x=\"146\" y=\"64\" font-size=\"9\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">-1</text><rect x=\"155\" y=\"52\" width=\"16\" height=\"16\" fill=\"#2e2f37\"/><text x=\"163\" y=\"64\" font-size=\"9\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">0</text><rect x=\"172\" y=\"52\" width=\"16\" height=\"16\" fill=\"#2e2f37\"/><text x=\"180\" y=\"64\" font-size=\"9\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">1</text><rect x=\"138\" y=\"69\" width=\"16\" height=\"16\" fill=\"#2e2f37\"/><text x=\"146\" y=\"81\" font-size=\"9\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">-1</text><rect x=\"155\" y=\"69\" width=\"16\" height=\"16\" fill=\"#2e2f37\"/><text x=\"163\" y=\"81\" font-size=\"9\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">0</text><rect x=\"172\" y=\"69\" width=\"16\" height=\"16\" fill=\"#2e2f37\"/><text x=\"180\" y=\"81\" font-size=\"9\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">1</text><line x1=\"194\" y1=\"60\" x2=\"218\" y2=\"60\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><polygon points=\"218,56 225,60 218,64\" fill=\"#8a6d2f\"/><rect x=\"230\" y=\"24\" width=\"18\" height=\"18\" fill=\"#e8dfc6\"/><rect x=\"249\" y=\"24\" width=\"18\" height=\"18\" fill=\"#3f7a52\"/><rect x=\"268\" y=\"24\" width=\"18\" height=\"18\" fill=\"#3f7a52\"/><rect x=\"287\" y=\"24\" width=\"18\" height=\"18\" fill=\"#e8dfc6\"/><rect x=\"230\" y=\"43\" width=\"18\" height=\"18\" fill=\"#e8dfc6\"/><rect x=\"249\" y=\"43\" width=\"18\" height=\"18\" fill=\"#3f7a52\"/><rect x=\"268\" y=\"43\" width=\"18\" height=\"18\" fill=\"#3f7a52\"/><rect x=\"287\" y=\"43\" width=\"18\" height=\"18\" fill=\"#e8dfc6\"/><rect x=\"230\" y=\"62\" width=\"18\" height=\"18\" fill=\"#e8dfc6\"/><rect x=\"249\" y=\"62\" width=\"18\" height=\"18\" fill=\"#3f7a52\"/><rect x=\"268\" y=\"62\" width=\"18\" height=\"18\" fill=\"#3f7a52\"/><rect x=\"287\" y=\"62\" width=\"18\" height=\"18\" fill=\"#e8dfc6\"/><rect x=\"230\" y=\"81\" width=\"18\" height=\"18\" fill=\"#e8dfc6\"/><rect x=\"249\" y=\"81\" width=\"18\" height=\"18\" fill=\"#3f7a52\"/><rect x=\"268\" y=\"81\" width=\"18\" height=\"18\" fill=\"#3f7a52\"/><rect x=\"287\" y=\"81\" width=\"18\" height=\"18\" fill=\"#e8dfc6\"/><rect x=\"249\" y=\"43\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"#c62f22\" stroke-width=\"2.5\"/><text x=\"55\" y=\"128\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">image 6 × 6</text><text x=\"163\" y=\"105\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">filter 3 × 3</text><text x=\"267\" y=\"128\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">feature map 4 × 4</text><text x=\"163\" y=\"128\" font-size=\"9\" fill=\"#8a6d2f\" text-anchor=\"middle\">multiply and add</text></svg>",
    "leg": "A 3 × 3 filter is 9 weights. It multiplies the pixels under it and adds them up — the result is large where the image looks like the filter pattern (here: a vertical edge). The same filter moves over the whole picture, so there are few weights. {{pojecie-filtry-obrazu|image filters}} {{metoda-ml-cnn-wprowadzenie-5|CNN vs Dense — weight sharing}}"
   },
   "kiedy": {
    "tak": "the data are images (or grids of numbers where neighbours matter); the same pattern can appear in different places of the picture; you have many examples or a ready-made network to fine-tune.",
    "nie": "an ordinary table of features — the order of the columns means nothing, a forest or an MLP network is better; a few dozen photos and no ready-made network — training from scratch will not work."
   },
   "pokretla": {
    "tytul": "4 · CONTROLS (THE 2–3 MOST IMPORTANT)",
    "lista": [
     "{{sp-filters|filters}} — how many different patterns the layer looks for (one feature map per filter). Too few → the network has nothing to describe the image with; more → more weights and longer training.",
     "{{sp-kernel-size|kernel_size}} — the size of the filter, usually 3 × 3. A filter as big as the whole picture stops looking for a pattern “in every place” and works like an ordinary Dense layer.",
     "{{sp-pool-size|pool_size}} / {{sp-strides|strides}} — how much to shrink the maps along the way. Usually MaxPooling2D(2) after one or two convolutions. {{metoda-ml-cnn-wprowadzenie-3|MaxPooling2D}} {{metoda-ml-cnn-wprowadzenie-2|stride and padding}}"
    ]
   },
   "suwak": {
    "etyk": "TURN IT: filters × kernel_size → TRAINING vs TEST (REAL RESULTS, 8 × 8 DIGITS)",
    "leg": "The same data and the same network as in the entry {{metoda-ml-cnn-wprowadzenie-1|Conv2D}}: load_digits (1797 digits 8 × 8), split random_state=0, Conv2D → Flatten → Dense(10), 20 epochs. The results were computed earlier by Keras 3.15.1 (TensorFlow 2.21.0). Bars from 0.20 to 1.00.",
    "par": [
     {
      "pod": "(how many filters)"
     },
     {
      "pod": "(k × k filter on an 8 × 8 picture)"
     }
    ],
    "miary": [
     {
      "n": "training"
     }
    ],
    "info": [
     "weights in the network"
    ],
    "w": {
     "0.0": {
      "c": "One 3 × 3 filter gives a 6 × 6 map, that is 36 numbers per picture. That is already quite a lot: test 0.909."
     },
     "0.1": {
      "c": "One 5 × 5 filter: a 4 × 4 map, only 16 numbers per picture. The test drops to 0.802."
     },
     "0.2": {
      "c": "One filter as big as the picture = ONE number per digit. You cannot tell 10 digits apart from one number: test 0.242 (guessing would give about 0.1)."
     },
     "1.0": {
      "c": "The setting from the entry: 8 filters 3 × 3, maps 6 × 6 × 8. Training 0.973, test 0.964 — a small gap, the network does not overfit."
     },
     "1.1": {
      "c": "8 filters 5 × 5: maps 4 × 4, fewer weights (1498), test 0.944. A bigger filter on a small picture has fewer places to search."
     },
     "1.2": {
      "c": "An 8 × 8 filter fits in only one place: each filter leaves 1 number. This is already an ordinary Dense layer — test 0.878."
     },
     "2.0": {
      "c": "The best test: 0.969 with 32 filters 3 × 3. But there are 4 times more weights than with 8 filters, and the gain is only 0.005."
     },
     "2.1": {
      "c": "32 filters 5 × 5: test 0.962 — almost as much as 8 filters 3 × 3, with 2 times more weights."
     },
     "2.2": {
      "c": "32 filters 8 × 8: each gives one number, 32 numbers per picture in total. Test 0.947 — many filters save the result, but this is no longer “searching for a pattern”."
     }
    }
   },
   "czytanie": "<code>evaluate</code> gives the accuracy: 0.964 = 96.4% of the test digits recognised correctly.<br>{{metoda-ml-summary|model.summary()}} shows the shapes: picture 8 × 8 × 1 → maps 6 × 6 × 8 (the filter does not go past the edge) → 288 numbers → 10 classes.<br>Weights in the Conv2D layer: 3 · 3 · 1 · 8 + 8 = <b>80</b>. The rest of the 2970 is Dense(10) on 288 numbers. The number of convolution weights does not depend on the picture size. {{metoda-ml-cnn-wprowadzenie-5|weight sharing}}",
   "pulapki": [
    "<b>A filter as big as the picture.</b> kernel_size=8 on an 8 × 8 picture: a 1 × 1 map, the test drops from 0.964 to 0.878. With 1 filter it is one number per picture: 0.242. Filters should be small. {{sp-kernel-size|kernel_size}}",
    "<b>Too much pooling.</b> MaxPooling2D(6) leaves one number from a 6 × 6 map — “was the pattern anywhere”, without “where”. The test drops from 0.940 (pool_size=2) to 0.489. {{metoda-ml-cnn-wprowadzenie-3|MaxPooling2D}}",
    "<b>The channel in the wrong place (PyTorch).</b> nn.Conv2d wants the axes (images, channels, height, width). Pictures arranged as in Keras (8, 8, 1) give the error “expected … 1 channels, but got 8 channels”. Reorder the axes: <code>permute(0, 3, 1, 2)</code>. {{metoda-ml-nn-conv2d|nn.Conv2d}}",
    "<b>Augmentation that lies.</b> By default RandomFlip also flips upside down — a “6” becomes a “9”. On the test with mirrored digits: 0.713 instead of 0.958 with <code>mode=\"horizontal\"</code>. {{metoda-ml-random-flip|RandomFlip}}"
   ],
   "sciezka": {
    "zadanieT": "A filter that sees an edge"
   },
   "potem": [
    "<b>Which digits does it confuse?</b> Accuracy 0.964 does not say whether the network mixes up “3” and “8” or a bit of everything. Check the {{pojecie-macierz-pomylek|confusion matrix}} for 10 classes.",
    "<b>Is it learning by heart?</b> Plot loss and val_loss per epoch ({{metoda-ml-history|history.history}}). When they drift apart, add {{metoda-ml-spatial-dropout|SpatialDropout2D}} or {{metoda-ml-augmentacja|augmentation}}.",
    "<b>Is the result just luck?</b> One random seed is one result. Repeat training with several seeds ({{metoda-ml-seed-stabilnosc|several seeds}}) and compare.",
    "<b>Few photos?</b> Instead of training from scratch, take a ready-made network and fine-tune it: {{metoda-ml-architektury-transfer-4|transfer learning}}, {{metoda-ml-mobilenetv2|MobileNetV2}}."
   ],
   "hasla": [
    [
     null,
     null,
     "convolution in Keras — controls filters and kernel_size on 8 × 8 digits"
    ],
    [
     null,
     null,
     "convolution in PyTorch — channels at the start of the axes"
    ],
    [
     null,
     "stride and padding",
     "map size after a convolution and the number of weights"
    ],
    [
     null,
     null,
     "a frame of zeros around the image (Keras)"
    ],
    [
     null,
     null,
     "a frame of zeros in PyTorch"
    ],
    [
     null,
     null,
     "how many weights each kind of convolution has"
    ],
    [
     null,
     null,
     "a light convolution (MobileNet)"
    ],
    [
     null,
     null,
     "a filter separately for each channel"
    ],
    [
     null,
     null,
     "shrinking maps: the maximum of a window"
    ],
    [
     null,
     null,
     "shrinking maps: the mean of a window"
    ],
    [
     null,
     null,
     "max pooling in PyTorch"
    ],
    [
     null,
     null,
     "average pooling in PyTorch"
    ],
    [
     null,
     null,
     "how to turn feature maps into a vector"
    ],
    [
     null,
     null,
     "the largest number from each map"
    ],
    [
     null,
     null,
     "pooling to a given size (PyTorch)"
    ],
    [
     null,
     null,
     "maximum to a given size (PyTorch)"
    ],
    [
     null,
     "CNN architecture",
     "Conv → ReLU → Pool blocks, Dense at the end"
    ],
    [
     null,
     null,
     "why a convolution has so few weights"
    ],
    [
     null,
     null,
     "Dropout of whole feature maps"
    ],
    [
     null,
     null,
     "Dropout of whole channels in PyTorch"
    ],
    [
     null,
     null,
     "normalisation in a CNN (PyTorch)"
    ],
    [
     null,
     "images for a network",
     "channel axis, NHWC / NCHW, grey → RGB"
    ],
    [
     null,
     "image datasets"
    ],
    [
     null,
     null,
     "a new image size inside the model"
    ],
    [
     null,
     null,
     "pixel scale inside the model"
    ],
    [
     null,
     "image augmentation",
     "more examples from the same photos"
    ],
    [
     null,
     null,
     "a random mirror flip"
    ],
    [
     null,
     null,
     "a random rotation"
    ],
    [
     null,
     null,
     "a random shift"
    ],
    [
     null,
     null,
     "random zooming in and out"
    ],
    [
     null,
     null,
     "a random change of contrast"
    ],
    [
     null,
     null,
     "random brightening and darkening"
    ],
    [
     null,
     null,
     "covering a random square"
    ],
    [
     null,
     null,
     "blending two images and their labels"
    ],
    [
     null,
     null,
     "pasting a piece of another image"
    ],
    [
     null,
     null,
     "enlarging a map without weights (decoder)"
    ],
    [
     null,
     null,
     "enlarging a map in PyTorch"
    ],
    [
     null,
     null,
     "enlarging a map that learns"
    ],
    [
     null,
     null,
     "transposed convolution in PyTorch"
    ],
    [
     null,
     null,
     "enlarging by rearranging channels"
    ],
    [
     null,
     "from MLP to ResNet",
     "how network architectures changed"
    ],
    [
     null,
     "residual connection",
     "a shortcut through layers (ResNet)"
    ],
    [
     null,
     null,
     "a ready-made network + fine-tuning"
    ],
    [
     null,
     "when transfer helps",
     "fine-tuning strategies"
    ],
    [
     null,
     "freezing layers"
    ],
    [
     null,
     null,
     "a ready-made light image network (Keras)"
    ],
    [
     null,
     null,
     "a ready-made network: good accuracy at a small size"
    ],
    [
     null,
     null,
     "a ready-made network with dense connections"
    ],
    [
     null,
     null,
     "a ready-made network with “shortcut” connections (Keras)"
    ],
    [
     null,
     null,
     "a simple and huge ready-made network"
    ],
    [
     null,
     null,
     "several filter sizes at once"
    ],
    [
     null,
     null,
     "a ready-made network, slow on CPU"
    ],
    [
     null,
     null,
     "a ready-made ResNet in PyTorch and a new head model.fc"
    ],
    [
     null,
     null,
     "ResNet50 in torchvision"
    ],
    [
     null,
     null,
     "MobileNetV2 in torchvision"
    ],
    [
     null,
     null,
     "the 2012 network that started the CNN era"
    ],
    [
     null,
     null,
     "the first convolutional network (1998)"
    ],
    [
     null,
     null,
     "how many filters in a layer (Parameter dictionary)"
    ],
    [
     null,
     null,
     "filter size (Parameter dictionary)"
    ],
    [
     null,
     null,
     "pooling window size (Parameter dictionary)"
    ],
    [
     null,
     null,
     "filter step (Parameter dictionary)"
    ]
   ],
   "porownaj": {
    "etyk": "8 · COMPARE WITH (8 × 8 DIGITS, SAME SPLIT, TEST)",
    "kol": [
     null,
     "weights",
     null,
     "what it means"
    ],
    "wiersze": [
     [
      "No convolution: Flatten → Dense(10)",
      null,
      "0.920",
      "does not know which pixel lies next to which"
     ],
     [
      null,
      null,
      "0.964",
      "filters look for lines in every place"
     ],
     [
      null,
      null,
      "0.940",
      "almost 4 times fewer weights, test 0.024 lower"
     ],
     [
      "2 × Conv2D(64) → GlobalAveragePooling2D (100 epochs)",
      null,
      "0.980",
      "deeper and more filters — better, but many weights"
     ],
     [
      null,
      null,
      "0.991",
      "a classic CNN: 2 Conv + Pool blocks and 3 Dense layers"
     ],
     [
      "MobileNetV2, ready-made and frozen (5 epochs)",
      null,
      "0.933",
      "only the head learns (12810 weights); a photo network does not shine on 8 × 8 digits"
     ]
    ],
    "linki": "{{w:karta/mlp|card: MLP network}} {{w:karta/rnn|card: Recurrent network}} {{metoda-ml-cnn-wprowadzenie-1|Lexicon: Conv2D}} {{metoda-ml-cnn-wprowadzenie-4|CNN architecture}} {{metoda-ml-flatten|Flatten}} {{metoda-ml-gap-flatten|GAP vs Flatten}} {{metoda-ml-lenet|LeNet-5}} {{pojecie-transfer-learning|transfer learning}}"
   },
   "kod": "from sklearn.datasets import load_digits\nfrom sklearn.model_selection import train_test_split\nimport keras\nfrom keras import layers\n\nX, y = load_digits(return_X_y=True)\nX = X.reshape(-1, 8, 8, 1) / 16   # 8×8 pixels, 1 channel, brightness 0–1\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\n\nkeras.utils.set_random_seed(0)   # the same numbers on every run\nmodel = keras.Sequential([\n    keras.Input(shape=(8, 8, 1)),\n    layers.Conv2D(filters=8, kernel_size=3, activation=\"relu\"),\n    layers.Flatten(),\n    layers.Dense(10, activation=\"softmax\"),\n])\nmodel.compile(\n    optimizer=\"adam\",\n    loss=\"sparse_categorical_crossentropy\",\n    metrics=[\"accuracy\"],\n)\nmodel.fit(X_train, y_train, epochs=20, verbose=0)\n\ntr = model.evaluate(X_train, y_train, verbose=0)[1]\nte = model.evaluate(X_test, y_test, verbose=0)[1]\nprint(f\"weights: {model.count_params()}   train: {tr:.3f}   test: {te:.3f}\")",
   "wynik": "weights: 2970   train: 0.973   test: 0.964"
  },
  {
   "nazwa": "Recurrent network (LSTM, GRU)",
   "rodzaj": "sequence → category / number",
   "znaczki": [
    null,
    "sequences and texts"
   ],
   "lead": "A network that reads a sequence step by step — measurement by measurement or word by word — and carries a memory of what it has already read.",
   "doCzego": "Predicts a <b>category</b> or a <b>number</b> for a whole <b>sequence</b>: sensor readings, a customer review, traffic on a website. Order matters: “not good” is different from “good, not”. The {{metoda-ml-embedding|Embedding}} layer turns words into numbers. {{pojecie-rnn|recurrent network}} {{pojecie-szereg-czasowy|time series}}",
   "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><text x=\"140\" y=\"16\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">the same layer and the same weights at every step</text><rect x=\"15\" y=\"45\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#2e2f37\"/><text x=\"38\" y=\"65\" font-size=\"10\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">LSTM</text><circle cx=\"38\" cy=\"108\" r=\"9\" fill=\"#3d6a8a\"/><text x=\"38\" y=\"112\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\">x1</text><line x1=\"38\" y1=\"99\" x2=\"38\" y2=\"80\" stroke=\"#3d6a8a\" stroke-width=\"1.5\"/><polygon points=\"34,82 38,76 42,82\" fill=\"#3d6a8a\"/><line x1=\"61\" y1=\"61\" x2=\"75\" y2=\"61\" stroke=\"#8a6d2f\" stroke-width=\"2\"/><polygon points=\"73,57 79,61 73,65\" fill=\"#8a6d2f\"/><rect x=\"78\" y=\"45\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#2e2f37\"/><text x=\"101\" y=\"65\" font-size=\"10\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">LSTM</text><circle cx=\"101\" cy=\"108\" r=\"9\" fill=\"#3d6a8a\"/><text x=\"101\" y=\"112\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\">x2</text><line x1=\"101\" y1=\"99\" x2=\"101\" y2=\"80\" stroke=\"#3d6a8a\" stroke-width=\"1.5\"/><polygon points=\"97,82 101,76 105,82\" fill=\"#3d6a8a\"/><line x1=\"124\" y1=\"61\" x2=\"138\" y2=\"61\" stroke=\"#8a6d2f\" stroke-width=\"2\"/><polygon points=\"136,57 142,61 136,65\" fill=\"#8a6d2f\"/><rect x=\"141\" y=\"45\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#2e2f37\"/><text x=\"164\" y=\"65\" font-size=\"10\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">LSTM</text><circle cx=\"164\" cy=\"108\" r=\"9\" fill=\"#3d6a8a\"/><text x=\"164\" y=\"112\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\">x3</text><line x1=\"164\" y1=\"99\" x2=\"164\" y2=\"80\" stroke=\"#3d6a8a\" stroke-width=\"1.5\"/><polygon points=\"160,82 164,76 168,82\" fill=\"#3d6a8a\"/><line x1=\"187\" y1=\"61\" x2=\"201\" y2=\"61\" stroke=\"#8a6d2f\" stroke-width=\"2\"/><polygon points=\"199,57 205,61 199,65\" fill=\"#8a6d2f\"/><rect x=\"204\" y=\"45\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#2e2f37\"/><text x=\"227\" y=\"65\" font-size=\"10\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">LSTM</text><circle cx=\"227\" cy=\"108\" r=\"9\" fill=\"#3d6a8a\"/><text x=\"227\" y=\"112\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\">x4</text><line x1=\"227\" y1=\"99\" x2=\"227\" y2=\"80\" stroke=\"#3d6a8a\" stroke-width=\"1.5\"/><polygon points=\"223,82 227,76 231,82\" fill=\"#3d6a8a\"/><text x=\"70\" y=\"38\" font-size=\"9\" fill=\"#8a6d2f\" text-anchor=\"middle\">memory</text><line x1=\"250\" y1=\"61\" x2=\"262\" y2=\"61\" stroke=\"#8a6d2f\" stroke-width=\"2\"/><polygon points=\"260,57 266,61 260,65\" fill=\"#8a6d2f\"/><rect x=\"268\" y=\"45\" width=\"58\" height=\"32\" rx=\"5\" fill=\"#3f7a52\"/><text x=\"297\" y=\"65\" font-size=\"10.5\" fill=\"#fff\" text-anchor=\"middle\">valley</text><text x=\"117\" y=\"134\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">measurements in order: step 1, 2, 3, 4…</text></svg>",
    "leg": "At every step the same layer takes a new measurement and its memory from the previous step. After the last step it returns <code>units</code> numbers — a summary of the whole sequence. LSTM and GRU have gates: what to forget, what to add. {{pojecie-bramki-lstm|LSTM gates}}"
   },
   "kiedy": {
    "tak": "the data are sequences where order matters; sequences have different lengths (texts); important things may be far apart in the sequence.",
    "nie": "an ordinary table without order; long texts and lots of data — today a Transformer is used more often; forecasting a single series — first try simpler models (ARIMA, a model on the latest values)."
   },
   "pokretla": {
    "tytul": "4 · CONTROLS (THE 2–3 MOST IMPORTANT)",
    "lista": [
     "{{sp-units|units}} — how many numbers the memory has. Too few → the network will not remember the pattern; more → more weights. With units=1 the LSTM has test 0.800, with 4 already 1.000.",
     "{{sp-return-sequences|return_sequences}} — <code>False</code>: output only after the last step (then Dense). <code>True</code>: output after every step — only when another recurrent layer comes next.",
     "kind of layer: {{metoda-ml-lstm|LSTM}} (3 gates), {{metoda-ml-gru|GRU}} (2 gates, fewer weights), {{metoda-ml-simplernn|SimpleRNN}} (no gates). {{metoda-ml-bidirectional|Bidirectional}} reads the sequence both ways."
    ]
   },
   "suwak": {
    "etyk": "TURN IT: layer × units → TRAINING vs TEST (REAL RESULTS, HILL OR VALLEY)",
    "leg": "The same data and the same network as in the entry {{metoda-ml-lstm|LSTM}}: 600 noisy sequences of 40 measurements (hill = 0, valley = 1), layer → Dense(1), 30 epochs. The results were computed earlier by Keras 3.15.1 (TensorFlow 2.21.0). Bars from 0.40 to 1.00.",
    "par": [
     {
      "n": "layer"
     },
     {
      "pod": "(how many numbers of memory)"
     }
    ],
    "miary": [
     {
      "n": "training"
     }
    ],
    "info": [
     "weights in the network"
    ],
    "w": {
     "0.0": {
      "c": "The whole memory is one number. An LSTM also has a second, hidden memory and gates: test 0.800 — not bad for 14 weights."
     },
     "0.1": {
      "c": "4 numbers of memory are already enough: training and test 1.000. This data is simple — the direction of change tells a hill from a valley."
     },
     "0.2": {
      "c": "The setting from the entry: LSTM(16), 1169 weights, training and test 1.000. More memory than needed, but no harm."
     },
     "0.3": {
      "c": "64 numbers of memory: the same result (1.000), but 16961 weights — over 14 times more than with 16. A bigger network gives nothing here."
     },
     "1.0": {
      "c": "GRU with one number of memory: test 0.700. A GRU has no second, hidden memory like the LSTM, so with so little memory it does worse."
     },
     "1.1": {
      "c": "GRU(4): test 1.000 with 89 weights. A GRU has 2 gates instead of 3, so fewer weights than LSTM(4) (101)."
     },
     "1.2": {
      "c": "GRU(16): test 1.000, 929 weights instead of 1169 in LSTM(16). The same result, cheaper."
     },
     "1.3": {
      "c": "GRU(64): test 1.000 and 12929 weights. More does not mean better."
     },
     "2.0": {
      "c": "SimpleRNN without gates and with one number of memory: test 0.453 — the network guesses. Gates help when there is little memory."
     },
     "2.1": {
      "c": "SimpleRNN(4): test 1.000 with 29 weights. On short sequences (40 steps) gates are not needed."
     },
     "2.2": {
      "c": "SimpleRNN(16): test 1.000, only 305 weights. On simple, short sequences the simplest layer is enough."
     },
     "2.3": {
      "c": "SimpleRNN(64): test 1.000, 4289 weights. On long sequences without gates it easily loses the beginning — then LSTM or GRU."
     }
    }
   },
   "czytanie": "<code>evaluate</code> gives the accuracy: 1.000 = all 150 test sequences correct. On such simple data this is no miracle, just an easy task.<br>Weights in LSTM(16): 4 · (16 · 1 + 16 · 16 + 16) = <b>1152</b>, plus Dense(1): 17 → 1169 in total. GRU(16) has 929, SimpleRNN(16) — 305. {{metoda-ml-summary|model.summary()}}<br>The input has 3 axes: (sequences, steps, features). One number per step is <code>X[:, :, None]</code> → (600, 40, 1).",
   "pulapki": [
    "<b>X without a feature axis.</b> Sequences as (600, 40) give the error “expected ndim=3, found ndim=2”. A recurrent layer wants (sequences, steps, features): add the axis <code>X[:, :, None]</code>.",
    "<b>batch_first in PyTorch.</b> <code>nn.LSTM</code> without <code>batch_first=True</code> takes 600 sequences for 600 steps. There is no error, but the test drops to 0.487 — guessing. {{metoda-ml-nn-lstm|nn.LSTM}} {{sp-batch-first|batch_first}}",
    "<b>A signal at the start of a long sequence.</b> LSTM(8) reads 60 steps, and only the first 5 matter. Test 0.607 — the signal fades away. {{metoda-ml-bidirectional|Bidirectional(LSTM(8))}} also reads from the end: 1.000."
   ],
   "potem": [
    "<b>Is a simpler model not enough?</b> On number sequences compare with {{metoda-ml-arima|ARIMA}}. On texts — with {{metoda-ml-tfidf-vectorizer|TF-IDF}} and logistic regression.",
    "<b>Are the important things at the start of the sequence?</b> Try {{metoda-ml-bidirectional|Bidirectional}} — it also reads the sequence from the end.",
    "<b>Is it learning by heart?</b> Plot loss and val_loss ({{metoda-ml-history|history.history}}) and use {{metoda-ml-early-stopping|EarlyStopping}}.",
    "<b>Long texts?</b> An attention layer looks at all words at once — {{w:karta/transformer|card: Transformer and attention}}."
   ],
   "hasla": [
    [
     null,
     null,
     "a layer with memory and gates — controls layer and units"
    ],
    [
     null,
     null,
     "lighter: two gates instead of three"
    ],
    [
     null,
     null,
     "the simplest, no gates"
    ],
    [
     null,
     null,
     "LSTM in PyTorch — batch_first and the output after the last step"
    ],
    [
     null,
     null,
     "reading the sequence both ways"
    ],
    [
     null,
     null,
     "word number → vector of numbers"
    ],
    [
     null,
     null,
     "a filter sliding along the sequence"
    ],
    [
     null,
     null,
     "movie reviews as word numbers"
    ],
    [
     null,
     null,
     "output after every step or after the last (Parameter dictionary)"
    ],
    [
     null,
     null,
     "memory size in nn.LSTM (Parameter dictionary)"
    ],
    [
     null,
     null,
     "axis order in PyTorch (Parameter dictionary)"
    ],
    [
     null,
     null,
     "how many words to cut and pad a text to (Parameter dictionary)"
    ]
   ],
   "porownaj": {
    "etyk": "8 · COMPARE WITH (HILL OR VALLEY, SAME SPLIT, TEST)",
    "kol": [
     null,
     "weights",
     null,
     "what it means"
    ],
    "wiersze": [
     [
      null,
      null,
      "1.000",
      "the setting from the entry"
     ],
     [
      null,
      null,
      "1.000",
      "the same result, 1/5 fewer weights"
     ],
     [
      null,
      null,
      "1.000",
      "on short sequences gates are not needed"
     ],
     [
      null,
      null,
      "0.800",
      "little memory, but the gates save the result"
     ],
     [
      null,
      null,
      "0.453",
      "no gates and one number — it guesses"
     ]
    ],
    "linki": "{{w:karta/transformer|card: Transformer and attention}} {{w:karta/cnn|card: Convolutional network}} {{metoda-ml-lstm|Lexicon: LSTM}} {{metoda-ml-conv1d|Conv1D — a filter along the sequence}} {{metoda-ml-embedding|Embedding}} {{pojecie-embedding|embedding}} {{pojecie-stacked-rnn|stacked layers}}"
   },
   "kod": "import numpy as np\nfrom sklearn.model_selection import train_test_split\nimport keras\nfrom keras import layers\n\n# 600 sequences of 40 readings: a hill (0) or a dip (1) + noise\nrng = np.random.default_rng(0)\nt = np.linspace(0, 1, 40)\npeak = rng.uniform(0.25, 0.75, size=600)   # where the peak is\ny = rng.integers(0, 2, size=600)   # 0 = hill, 1 = dip\nwave = 1 - 2 * np.abs(t - peak[:, None])\nX = np.where(y[:, None] == 0, wave, -wave)\nX = X + rng.normal(0, 0.3, size=X.shape)\nX = X[:, :, None]   # axes: (sequences, steps, features)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\n\nkeras.utils.set_random_seed(0)   # the same numbers on every run\nmodel = keras.Sequential([\n    keras.Input(shape=X.shape[1:]),\n    layers.LSTM(units=16, return_sequences=False),\n    layers.Dense(1, activation=\"sigmoid\"),\n])\nmodel.compile(\n    optimizer=\"adam\", loss=\"binary_crossentropy\", metrics=[\"accuracy\"]\n)\nmodel.fit(X_train, y_train, epochs=30, verbose=0)\n\ntr = model.evaluate(X_train, y_train, verbose=0)[1]\nte = model.evaluate(X_test, y_test, verbose=0)[1]\nprint(f\"weights: {model.count_params()}   train: {tr:.3f}   test: {te:.3f}\")",
   "wynik": "weights: 1169   train: 1.000   test: 1.000"
  },
  {
   "nazwa": "Transformer and attention (BERT)",
   "rodzaj": "text → category / vector",
   "znaczki": [
    null,
    "texts"
   ],
   "lead": "A network in which every word “looks” at all the other words of the sentence at once and takes from them what matters. BERT and large language models are built on it.",
   "doCzego": "Understands <b>text</b>: rates a review, finds names of people and places, guesses a hidden word. Usually you do not train it from scratch — you take a ready-made model from Hugging Face and at most <b>fine-tune</b> it on your data. {{pojecie-transformer|Transformer}} {{pojecie-bert|BERT}} {{pojecie-fine-tuning|fine-tuning}}",
   "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><text x=\"165\" y=\"14\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">who does the word “cat” look at? (attention weights, sum = 1)</text><rect x=\"22\" y=\"34.0\" width=\"40\" height=\"72.0\" rx=\"3\" fill=\"#3d6a8a\"/><text x=\"42\" y=\"29.0\" font-size=\"10\" fill=\"#2e2f37\" text-anchor=\"middle\" font-family=\"monospace\">0.33</text><text x=\"42\" y=\"121\" font-size=\"10.5\" fill=\"#c62f22\" text-anchor=\"middle\">cat</text><rect x=\"84\" y=\"79.8\" width=\"40\" height=\"26.2\" rx=\"3\" fill=\"#c9b88a\"/><text x=\"104\" y=\"74.8\" font-size=\"10\" fill=\"#2e2f37\" text-anchor=\"middle\" font-family=\"monospace\">0.12</text><text x=\"104\" y=\"121\" font-size=\"10.5\" fill=\"#2e2f37\" text-anchor=\"middle\">drinks</text><rect x=\"146\" y=\"79.8\" width=\"40\" height=\"26.2\" rx=\"3\" fill=\"#c9b88a\"/><text x=\"166\" y=\"74.8\" font-size=\"10\" fill=\"#2e2f37\" text-anchor=\"middle\" font-family=\"monospace\">0.12</text><text x=\"166\" y=\"121\" font-size=\"10.5\" fill=\"#2e2f37\" text-anchor=\"middle\">milk</text><rect x=\"208\" y=\"40.5\" width=\"40\" height=\"65.5\" rx=\"3\" fill=\"#3d6a8a\"/><text x=\"228\" y=\"35.5\" font-size=\"10\" fill=\"#2e2f37\" text-anchor=\"middle\" font-family=\"monospace\">0.30</text><text x=\"228\" y=\"121\" font-size=\"10.5\" fill=\"#2e2f37\" text-anchor=\"middle\">dog</text><rect x=\"270\" y=\"79.8\" width=\"40\" height=\"26.2\" rx=\"3\" fill=\"#c9b88a\"/><text x=\"290\" y=\"74.8\" font-size=\"10\" fill=\"#2e2f37\" text-anchor=\"middle\" font-family=\"monospace\">0.12</text><text x=\"290\" y=\"121\" font-size=\"10.5\" fill=\"#2e2f37\" text-anchor=\"middle\">sleeps</text><line x1=\"15\" y1=\"106\" x2=\"320\" y2=\"106\" stroke=\"#8a6d2f\"/><text x=\"165\" y=\"135\" font-size=\"9\" fill=\"#5b5346\" text-anchor=\"middle\">new “cat” = 0.33 · cat + 0.12 · drinks + … + 0.12 · sleeps</text></svg>",
    "leg": "The word “cat” asks: who matters to me? A product with every word, then softmax gives weights that add up to 1. The new “cat” is the sum of the words times the weights. Real numbers from the entry {{metoda-ml-uwaga-recznie|attention step by step}}."
   },
   "kiedy": {
    "tak": "text where context and word order matter; there is a ready-made model for your language and task; you can wait for the computation or you have a GPU.",
    "nie": "few texts and simple keywords — TF-IDF with logistic regression is often enough and much faster; the text is in Polish and the model knows only English; no room for the model (BERT is about 440 MB)."
   },
   "pokretla": {
    "tytul": "4 · CONTROLS (THE 2–3 MOST IMPORTANT)",
    "lista": [
     "{{sp-num-heads|num_heads}} — how many attention “heads” look at once, each at something else. More → more weights; on a simple task 1 head is enough.",
     "{{sp-key-dim|key_dim}} — how many numbers the query and the key have in each head. More → a finer comparison of words, but more weights.",
     "when fine-tuning BERT: {{sp-learning-rate|learning_rate}} (usually 2e-5 to 5e-5) and {{sp-num-train-epochs|num_train_epochs}} (usually 2–4). {{metoda-ml-hf-trainer|Trainer}}"
    ]
   },
   "suwak": {
    "etyk": "TURN IT: num_heads × word positions → TRAINING vs TEST (REAL RESULTS, REVIEWS WITH “NOT”)",
    "leg": "The same data and the same network as in the entry {{metoda-ml-multiheadattention|MultiHeadAttention}}: 3000 short reviews in which “not” right before the rating word flips the rating, split random_state=0, 80 epochs. The results were computed earlier by Keras 3.15.1 (TensorFlow 2.21.0). Bars from 0.60 to 1.00.",
    "par": [
     {
      "pod": "(how many attention heads)"
     },
     {
      "n": "attention gets",
      "w": [
       "words + positions",
       "words only"
      ]
     }
    ],
    "miary": [
     {
      "n": "training"
     }
    ],
    "info": [
     "weights in the network"
    ],
    "w": {
     "0.0": {
      "c": "1 head, words with position numbers: training and test 1.000. On this task one head is enough."
     },
     "0.1": {
      "c": "Without positions attention does not know the order: a sentence is a bag of words to it. It cannot tell “not good” from “good … not”. Test 0.735."
     },
     "1.0": {
      "c": "The setting from the entry: 2 heads, words + positions, 2961 weights. Training and test 1.000."
     },
     "1.1": {
      "c": "The same 2 heads without positions: test 0.748. More heads will not replace information about order."
     },
     "2.0": {
      "c": "4 heads: the same result (1.000), but 5105 weights — almost 2 times more than with 2 heads."
     },
     "2.1": {
      "c": "4 heads without positions: test 0.739. The problem is not too few heads, but the missing position number of the word."
     }
    }
   },
   "czytanie": "<code>return_attention_scores=True</code> returns the attention weights: for each word, numbers that add up to 1 — who looks at whom.<br>BERT turns each word into <b>768</b> numbers that depend on the sentence. “bank” by a river and “bank” with money have a similarity of only <b>0.48</b>; before the attention layers — 0.97. {{metoda-ml-bert|BERT}} {{pojecie-embeddingi-kontekstowe|contextual embeddings}}<br>A ready-made model returns a label with a confidence, e.g. POSITIVE 0.9999 for “This pizza was absolutely delicious!”. {{metoda-ml-hf-pipeline|pipeline}}",
   "pulapki": [
    "<b>Attention without positions.</b> Without a position embedding the test drops from 1.000 to 0.748: attention does not know whether “not” stands before the rating word or later. Transformers always add the position number of each word.",
    "<b>Text in a language the model does not know.</b> An English model rates “Ta pizza jest bardzo smaczna!” as NEGATIVE with confidence 0.90. The answer is wrong, and the confidence is high. {{metoda-ml-hf-pipeline|pipeline}}",
    "<b>Too big a step when fine-tuning.</b> Trainer with <code>learning_rate=0.01</code>: the loss jumps to 3–5, accuracy 0.42 — worse than tossing a coin. With 5e-5: 1.00. {{metoda-ml-hf-trainer|Trainer}}"
   ],
   "potem": [
    "<b>Is a simpler model not enough?</b> Compare with {{metoda-ml-tfidf-vectorizer|TF-IDF}} and logistic regression. Sometimes the difference is small, and the computing is much shorter.",
    "<b>How does the model cut your text?</b> Look at the tokens ({{metoda-ml-hf-autotokenizer|AutoTokenizer}}): are sentences not being cut off by <code>max_length</code>.",
    "<b>What does it look at?</b> Print the attention weights (<code>output_attentions=True</code>) and check whether a word looks at sensible neighbours. {{metoda-ml-bert|BERT}}",
    "<b>Did the fine-tuning work?</b> Watch eval_loss after each epoch and the accuracy on a separate test set. {{metoda-ml-hf-trainer|Trainer}} {{metoda-ml-hf-dataset|Dataset}}"
   ],
   "hasla": [
    [
     null,
     null,
     "an attention layer — controls num_heads and word positions"
    ],
    [
     null,
     "attention step by step",
     "matmul → softmax → sum, computed by hand"
    ],
    [
     null,
     null,
     "normalising each word separately"
    ],
    [
     null,
     null,
     "a ready-made Hugging Face model in one line"
    ],
    [
     null,
     null,
     "text → tokens and numbers"
    ],
    [
     null,
     null,
     "a word vector that depends on the sentence"
    ],
    [
     null,
     null,
     "BERT guesses a hidden word [MASK]"
    ],
    [
     null,
     null,
     "texts and labels as a table for the model"
    ],
    [
     null,
     null,
     "fine-tuning BERT to your own classes"
    ],
    [
     null,
     null,
     "how many attention heads (Parameter dictionary)"
    ],
    [
     null,
     null,
     "how many numbers the query and the key have (Parameter dictionary)"
    ]
   ],
   "porownaj": {
    "etyk": "8 · COMPARE WITH (REVIEWS WITH “NOT”, SAME SPLIT, TEST)",
    "kol": [
     null,
     "weights",
     null,
     "what it means"
    ],
    "wiersze": [
     [
      "Attention: 2 heads, words + positions",
      null,
      "1.000",
      "each word sees its neighbours and their places"
     ],
     [
      "Attention: 1 head, words + positions",
      null,
      "1.000",
      "a simple task — one head is enough"
     ],
     [
      "Attention without positions (2 heads)",
      null,
      "0.748",
      "a bag of words: the order is lost"
     ],
     [
      "Attention output thrown away: words separately → Dense",
      null,
      "0.743",
      "a word does not see the “not” next to it"
     ]
    ],
    "linki": "{{w:karta/rnn|card: Recurrent network}} {{metoda-ml-multiheadattention|Lexicon: MultiHeadAttention}} {{metoda-ml-uwaga-recznie|attention step by step}} {{metoda-ml-layernorm|LayerNormalization}} {{metoda-ml-bert-mlm|BERT guesses [MASK]}} {{pojecie-tokenizacja|tokenisation}}"
   },
   "kod": "import numpy as np\nfrom sklearn.model_selection import train_test_split\nimport keras\nfrom keras import layers\n\n# 3000 reviews: \"not\" right before the rating word flips the rating,\n# \"not\" later in the sentence is a decoy\nrng = np.random.default_rng(0)\nother = [\n    \"product\", \"delivery\", \"service\", \"price\", \"quality\", \"was\", \"is\", \"very\",\n    \"shop\", \"quite\",\n]\nsentences, y = [], []\nfor i in range(3000):\n    s = list(rng.choice(other, size=rng.integers(5, 9)))\n    good = rng.integers(0, 2)\n    negate = rng.integers(0, 2)\n    k = rng.integers(1, len(s))\n    s.insert(k, \"good\" if good else \"bad\")\n    if negate:\n        s.insert(k, \"not\")\n    if rng.random() < 0.5:\n        s.insert(k + 2 + negate, \"not\")   # decoy: \"not\" after the rating word\n    sentences.append(s)\n    y.append(1 - good if negate else good)   # \"not good\" = bad\ny = np.array(y)\n\n# word → number (0 is kept for padding)\nvocab = {w: i + 1 for i, w in enumerate(other + [\"good\", \"bad\", \"not\"])}\nsequences = [[vocab[w] for w in s] for s in sentences]\nX = keras.utils.pad_sequences(sequences, maxlen=12)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\n\nkeras.utils.set_random_seed(0)   # the same numbers on every run\ninputs = keras.Input(shape=(12,))\nwords = layers.Embedding(len(vocab) + 1, 16)(inputs)\npositions = layers.Embedding(12, 16)(np.arange(12))   # position: 0, 1, 2…\nx = words + positions\nattention = layers.MultiHeadAttention(num_heads=2, key_dim=16)\na, weights = attention(x, x, return_attention_scores=True)\nx = x + a\nx = layers.Dense(32, activation=\"relu\")(x)   # each word separately\nx = layers.GlobalMaxPooling1D()(x)\noutputs = layers.Dense(1, activation=\"sigmoid\")(x)\nmodel = keras.Model(inputs, outputs)\npreview = keras.Model(inputs, weights)   # weights → plot\nmodel.compile(\n    optimizer=keras.optimizers.Adam(0.005),\n    loss=\"binary_crossentropy\",\n    metrics=[\"accuracy\"],\n)\nmodel.fit(X_train, y_train, epochs=80, verbose=0)\n\ntr = model.evaluate(X_train, y_train, verbose=0)[1]\nte = model.evaluate(X_test, y_test, verbose=0)[1]\nprint(f\"weights: {model.count_params()}   train: {tr:.3f}   test: {te:.3f}\")",
   "wynik": "weights: 2961   train: 1.000   test: 1.000"
  },
  {
   "nazwa": "Autoencoder",
   "rodzaj": "anomalies",
   "znaczki": [
    null,
    "anomalies"
   ],
   "lead": "A network that gets a row and has to return the same row — but on the way it must squeeze it through a narrow bottleneck. What it cannot rebuild is suspicious.",
   "doCzego": "Looks for <b>anomalies</b> without labels: it learns only on normal data, and flags the rows it rebuilds badly as alarms. It catches unusual <b>combinations</b> of features, even when each number on its own looks normal. {{pojecie-autoenkoder|autoencoder}} {{pojecie-blad-rekonstrukcji|reconstruction error}}",
   "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><polygon points=\"48,28 132,56 132,84 48,112\" fill=\"#8a6d2f\" opacity=\".3\"/><polygon points=\"168,56 252,28 252,112 168,84\" fill=\"#8a6d2f\" opacity=\".3\"/><circle cx=\"28\" cy=\"40\" r=\"10\" fill=\"#3d6a8a\"/><circle cx=\"276\" cy=\"40\" r=\"10\" fill=\"#3f7a52\"/><circle cx=\"28\" cy=\"70\" r=\"10\" fill=\"#3d6a8a\"/><circle cx=\"276\" cy=\"70\" r=\"10\" fill=\"#3f7a52\"/><circle cx=\"28\" cy=\"100\" r=\"10\" fill=\"#3d6a8a\"/><circle cx=\"276\" cy=\"100\" r=\"10\" fill=\"#3f7a52\"/><circle cx=\"150\" cy=\"58\" r=\"10\" fill=\"#c62f22\"/><circle cx=\"150\" cy=\"82\" r=\"10\" fill=\"#c62f22\"/><text x=\"90\" y=\"18\" font-size=\"10\" fill=\"#8a6d2f\" text-anchor=\"middle\">encoder</text><text x=\"210\" y=\"18\" font-size=\"10\" fill=\"#8a6d2f\" text-anchor=\"middle\">decoder</text><text x=\"28\" y=\"130\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">row</text><text x=\"150\" y=\"130\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">bottleneck: 2 numbers</text><text x=\"285\" y=\"130\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">rebuilt</text><text x=\"305\" y=\"74\" font-size=\"13\" fill=\"#2e2f37\" text-anchor=\"middle\">≈?</text></svg>",
    "leg": "The encoder squeezes 3 numbers into 2, the decoder rebuilds 3 from them. Reconstruction error = the mean square of the difference between input and output. A normal row comes back almost the same, a failure — distorted. You set the threshold on normal data."
   },
   "kiedy": {
    "tak": "you have lots of normal data and almost no examples of failures; an anomaly is an odd combination of many features; the features are numbers (after scaling).",
    "nie": "you have failure labels — then an ordinary classifier; an anomaly is simply a very large number in one column — a simple threshold or IsolationForest is enough; too little data to train a network."
   },
   "pokretla": {
    "tytul": "4 · CONTROLS (THE 2–3 MOST IMPORTANT)",
    "lista": [
     "{{sp-bottleneck|bottleneck}} — how many numbers in the narrow bottleneck. It should be fewer than the columns, but not too few: with 1 instead of 2, 0 of 40 failures are caught.",
     "threshold — which quantile of the normal-operation error counts as the border (here 0.99). Lower → more hits, but also more false alarms. You choose it on separate normal data.",
     "{{sp-epochs|epochs}} — how long the network learns. After 5 epochs it cannot yet rebuild normal operation: 0 of 40 caught. {{metoda-ml-history|history.history}}"
    ]
   },
   "suwak": {
    "etyk": "TURN IT: bottleneck × threshold → PRECISION AND RECALL (REAL RESULTS, MACHINE FAILURES)",
    "leg": "The same data and the same network as in the entry {{metoda-ml-autoenkoder|Autoencoder}}: 3 sensors, training on 1200 rows of normal operation, threshold from the next 300, 60 epochs. Test: 200 normal rows + 40 failures. The results were computed earlier by Keras 3.15.1 (TensorFlow 2.21.0). Bars from 0 to 1.",
    "par": [
     {
      "pod": "(numbers in the bottleneck; the data has 3 columns)"
     },
     {
      "n": "threshold",
      "w": [
       "0.95",
       "0.99",
       "0.999"
      ],
      "pod": "(quantile of the normal-operation error)"
     }
    ],
    "info": [
     "alarms (out of 240 test rows)",
     "failures caught (out of 40)"
    ],
    "w": {
     "0.0": {
      "c": "The bottleneck is too narrow: 1 number is not enough to rebuild even normal operation. 9 alarms, but none of them is a failure."
     },
     "0.1": {
      "c": "With 1 number in the bottleneck the error is large for everything, so the threshold lands high: 1 alarm, 0 of 40 failures caught."
     },
     "0.2": {
      "c": "Bottleneck 1 and the highest threshold: zero alarms. The model catches none of the 40 failures."
     },
     "1.0": {
      "c": "A lower threshold: 50 alarms, 36 failures caught. Recall 0.900, but precision drops to 0.720 — 14 of the 50 alarms are false."
     },
     "1.1": {
      "c": "The setting from the entry: 38 alarms, 35 of 40 failures caught, only 3 false alarms. Precision 0.921, recall 0.875."
     },
     "1.2": {
      "c": "A high threshold: each of the 34 alarms is a real failure (precision 1.000), but 6 failures pass without an alarm."
     }
    }
   },
   "czytanie": "For each row you compute the <b>reconstruction error</b>: the mean square of the difference between the input and the output of the network. Alarm = error above the threshold.<br>The threshold is a quantile of the errors on a separate 300 rows of normal operation: 0.99 = “only 1% of normal rows have a larger error”.<br>You read the result like a classifier: {{metoda-ml-confusion-matrix-metryki-3|precision}} 0.921 (how many alarms are failures) and {{metoda-ml-confusion-matrix-metryki-4|recall}} 0.875 (how many failures it caught). Labels are needed only for this evaluation.",
   "pulapki": [
    "<b>Bottleneck too narrow.</b> bottleneck=1 instead of 2: failures caught 0 of 40 (it was 35). The bottleneck should be narrower than the data, but wide enough for normal rows to come back well. {{sp-bottleneck|bottleneck}}",
    "<b>An untrained network.</b> After 5 epochs instead of 60: 0 of 40 failures. The network rebuilds everything equally badly. Before you trust the threshold, check the loss in the {{metoda-ml-history|training history}}.",
    "<b>The threshold is a decision, not a constant.</b> Threshold 0.95 catches 36 failures, but gives 50 alarms (precision 0.720); 0.999 — 34 alarms, all correct. Choose it on separate normal data, never on the test set."
   ],
   "potem": [
    "<b>Is a simpler method not enough?</b> Compare with {{metoda-sklearn-narzedzia-leksykon-6|IsolationForest}} and {{metoda-ml-lof|LocalOutlierFactor}}. The autoencoder wins when the anomaly is an odd combination of many features.",
    "<b>Are the features on a similar scale?</b> Without scaling the error comes almost only from the column with the largest numbers. Use {{metoda-ml-generalizacja-cv-leakage-api-2|StandardScaler}} or {{metoda-ml-minmax|MinMaxScaler}}.",
    "<b>What does a false alarm cost, and what does a missed failure cost?</b> The threshold depends on it. Compute the {{pojecie-macierz-pomylek|confusion matrix}} for several thresholds.",
    "<b>Has the network finished learning?</b> Plot the loss per epoch and use {{metoda-ml-early-stopping|EarlyStopping}} on val_loss."
   ],
   "hasla": [
    [
     null,
     null,
     "anomalies from the reconstruction error — controls bottleneck, threshold and epochs"
    ],
    [
     null,
     null,
     "how many numbers in the narrow bottleneck (Parameter dictionary)"
    ],
    [
     null,
     null,
     "how many neurons in the encoder and decoder (Parameter dictionary)"
    ],
    [
     null,
     null,
     "the length of the “hidden” vector (Parameter dictionary)"
    ]
   ],
   "porownaj": {
    "etyk": "8 · COMPARE SETTINGS (SAME DATA, TEST: 200 NORMAL + 40 FAILURES)",
    "kol": [
     "setting",
     "alarms",
     "failures caught",
     null,
     "what it means"
    ],
    "wiersze": [
     [
      "bottleneck 2, threshold 0.99, 60 epochs",
      null,
      "35 of 40",
      "0.921",
      "the setting from the entry — few false alarms"
     ],
     [
      "threshold 0.95",
      null,
      "36 of 40",
      "0.720",
      "1 more hit, but 14 false alarms"
     ],
     [
      "threshold 0.999",
      null,
      "34 of 40",
      "1.000",
      "no false alarms, 6 failures missed"
     ],
     [
      null,
      null,
      "0 of 40",
      "0.000",
      "bottleneck too narrow — catches nothing"
     ],
     [
      "5 epochs",
      null,
      "0 of 40",
      "0.000",
      "untrained network — catches nothing"
     ]
    ],
    "linki": "{{w:karta/mlp|card: MLP network}} {{metoda-ml-autoenkoder|Lexicon: Autoencoder}} {{metoda-sklearn-narzedzia-leksykon-6|IsolationForest}} {{metoda-ml-lof|LocalOutlierFactor}} {{pojecie-pipeline-anomalii|anomaly detection step by step}}"
   },
   "kod": "import numpy as np\nimport keras\nfrom keras import layers\n\nrng = np.random.default_rng(0)\nload = rng.uniform(0, 1, 1700)\nnoise = rng.normal(0, 0.03, (1700, 3))\nnormal = np.column_stack([load, load**2, 1 - load]) + noise\nodd = rng.uniform(0, 1, (40, 3))   # failures\nX_train, X_threshold = normal[:1200], normal[1200:1500]   # normal operation only\nX_test = np.vstack([normal[1500:], odd])\ny_test = np.r_[np.zeros(200), np.ones(40)]   # 1 = failure\n\nkeras.utils.set_random_seed(0)\n\n\ndef autoencoder(input_dim, bottleneck=2, hidden=8):\n    inputs = keras.Input(shape=(input_dim,))\n    x = layers.Dense(hidden, activation=\"relu\")(inputs)   # encoder\n    x = layers.Dense(bottleneck, activation=\"relu\")(x)\n    x = layers.Dense(hidden, activation=\"relu\")(x)   # decoder\n    outputs = layers.Dense(input_dim)(x)\n    model = keras.Model(inputs, outputs)\n    model.compile(optimizer=\"adam\", loss=\"mse\")\n    return model\n\n\nmodel = autoencoder(input_dim=3, bottleneck=2)\nmodel.fit(X_train, X_train, epochs=60, batch_size=32, verbose=0)\n\n\ndef error(X):   # reconstruction error\n    return ((X - model.predict(X, verbose=0)) ** 2).mean(axis=1)\n\n\nthreshold = np.quantile(error(X_threshold), 0.99)\nerrors = error(X_test)\nalarm = errors > threshold\ncaught = (alarm & (y_test == 1)).sum()\nprecision = caught / max(alarm.sum(), 1)\nrecall = caught / 40\nprint(\"alarms:\", alarm.sum(), \"| failures caught:\", caught, \"of 40\")\nprint(\"precision:\", round(precision, 3), \"| recall:\", round(recall, 3))",
   "wynik": "alarms: 38 | failures caught: 35 of 40\nprecision: 0.921 | recall: 0.875"
  },
  {
   "nazwa": "Voting and stacking",
   "rodzaj": "category / number",
   "znaczki": [
    null,
    "category / number"
   ],
   "lead": "Several different models answer the same question, and a committee decides the result. Voting counts the votes, while stacking has a \"judge\" that learns whom to trust.",
   "doCzego": "Combines <b>different</b> models (e.g. logistic regression, kNN and a tree) into one. <code>VotingClassifier</code> takes the majority of votes (<code>hard</code>) or the average of chances (<code>soft</code>); <code>VotingRegressor</code> — the average of numbers. <code>StackingClassifier</code> and <code>StackingRegressor</code> train an extra judge model on the members' answers. The gain is often small — a few thousandths. {{pojecie-ensemble|ensemble}}",
   "jakMysli": {
    "leg": "Real results on digits (test: 450 digits): lr 0.978, knn 0.964, weak tree 0.664. Hard voting gives 0.978, soft 0.980. The stacking judge: 0.982 — it learned to trust the tree less. {{sp-voting|voting}} {{sp-final-estimator|final_estimator}}",
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><rect x=\"8\" y=\"12\" width=\"92\" height=\"30\" rx=\"5\" fill=\"#2e2f37\"/><text x=\"54\" y=\"25\" font-size=\"10\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">lr</text><text x=\"54\" y=\"37\" font-size=\"9\" fill=\"#f3e6c4\" text-anchor=\"middle\">0.978</text><line x1=\"100\" y1=\"27\" x2=\"150\" y2=\"40\" stroke=\"#8a6d2f\"/><line x1=\"100\" y1=\"27\" x2=\"150\" y2=\"105\" stroke=\"#8a6d2f\" stroke-dasharray=\"3 3\"/><rect x=\"8\" y=\"54\" width=\"92\" height=\"30\" rx=\"5\" fill=\"#2e2f37\"/><text x=\"54\" y=\"67\" font-size=\"10\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">knn</text><text x=\"54\" y=\"79\" font-size=\"9\" fill=\"#f3e6c4\" text-anchor=\"middle\">0.964</text><line x1=\"100\" y1=\"69\" x2=\"150\" y2=\"40\" stroke=\"#8a6d2f\"/><line x1=\"100\" y1=\"69\" x2=\"150\" y2=\"105\" stroke=\"#8a6d2f\" stroke-dasharray=\"3 3\"/><rect x=\"8\" y=\"96\" width=\"92\" height=\"30\" rx=\"5\" fill=\"#2e2f37\"/><text x=\"54\" y=\"109\" font-size=\"10\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">tree</text><text x=\"54\" y=\"121\" font-size=\"9\" fill=\"#f3e6c4\" text-anchor=\"middle\">0.664</text><line x1=\"100\" y1=\"111\" x2=\"150\" y2=\"40\" stroke=\"#8a6d2f\"/><line x1=\"100\" y1=\"111\" x2=\"150\" y2=\"105\" stroke=\"#8a6d2f\" stroke-dasharray=\"3 3\"/><rect x=\"150\" y=\"22\" width=\"110\" height=\"36\" rx=\"5\" fill=\"#3f7a52\"/><text x=\"205\" y=\"37\" font-size=\"10\" fill=\"#fff\" text-anchor=\"middle\">voting</text><text x=\"205\" y=\"50\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\">majority / average</text><rect x=\"150\" y=\"87\" width=\"110\" height=\"36\" rx=\"5\" fill=\"#3d6a8a\"/><text x=\"205\" y=\"102\" font-size=\"10\" fill=\"#fff\" text-anchor=\"middle\">judge (stacking)</text><text x=\"205\" y=\"115\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\">learns whom to trust</text><line x1=\"260\" y1=\"40\" x2=\"275\" y2=\"40\" stroke=\"#3f7a52\" stroke-width=\"2\"/><text x=\"278\" y=\"37\" font-size=\"10\" fill=\"#3f7a52\">hard 0.978</text><text x=\"278\" y=\"49\" font-size=\"10\" fill=\"#3f7a52\">soft 0.980</text><line x1=\"260\" y1=\"105\" x2=\"275\" y2=\"105\" stroke=\"#3d6a8a\" stroke-width=\"2\"/><text x=\"278\" y=\"109\" font-size=\"10\" fill=\"#3d6a8a\">0.982</text></svg>"
   },
   "kiedy": {
    "tak": "you have several good but different models; every fraction of a percent counts (e.g. a competition); the models make mistakes in different places.",
    "nie": "one model is clearly better than the rest; the decision must be explained simply; the model must be fast — stacking trains each member several times."
   },
   "pokretla": {
    "tytul": "4 · KNOBS (2–3 MOST IMPORTANT)",
    "lista": [
     "{{sp-estimators|estimators}} — the list of members as pairs (name, model). The most important knob: a committee is as good as its members are strong and different. A weak member can do harm.",
     "{{sp-voting|voting}} (VotingClassifier) — <code>\"hard\"</code>: each model has one vote; <code>\"soft\"</code>: the average of chances from <code>predict_proba</code>. Soft is often better, but every member must be able to give chances.",
     "{{sp-final-estimator|final_estimator}} (stacking) — the judge model; by default logistic regression (classes) or RidgeCV (numbers). {{sp-passthrough|passthrough=True}} — the judge also sees the original features X."
    ]
   },
   "suwak": {
    "etyk": "TURN: COMMITTEE MEMBERS × WAY OF COMBINING → TEST AND VALIDATION (REAL RESULTS, DIGITS)",
    "leg": "Digits data: 1797 digits, 75/25 split (random_state=42, stratify=y). Members: lr and knn with StandardScaler, svc (SVC with probability=True), tree (max_depth=5), nb (GaussianNB). Stacking: LogisticRegression judge, cv=5. Cross-validation: 5 folds on the training set. Bars from 0.85 to 1.00.",
    "par": [
     {
      "n": "committee",
      "w": [
       "3 strong",
       "2 strong + weak tree",
       "2 weak + kNN",
       "all 5"
      ]
     },
     {
      "n": "combining",
      "w": [
       "hard voting",
       "soft voting"
      ]
     }
    ],
    "miary": [
     null,
     {
      "n": "cross-validation"
     }
    ],
    "info": [
     "best member (test)",
     "committee − best member"
    ],
    "wektor": {
     "n": "TEST OF EACH MEMBER AND THE COMMITTEE"
    },
    "w": {
     "0.0": {
      "i": [
       "svc 0.980",
       "−0.002"
      ],
      "ve": [
       null,
       null,
       null,
       "COMMITTEE"
      ],
      "c": "3 strong, hard voting: test <b>0.978</b>, cross-validation on training 0.988. The committee loses to its best member (svc 0.980) by 0.002. On 10 test digits at least two of the three models are wrong — the committee cannot save those."
     },
     "0.1": {
      "i": [
       "svc 0.980",
       "−0.002"
      ],
      "ve": [
       null,
       null,
       null,
       "COMMITTEE"
      ],
      "c": "3 strong, soft voting: test <b>0.978</b>, cross-validation on training 0.988. The committee loses to its best member (svc 0.980) by 0.002. On 10 test digits at least two of the three models are wrong — the committee cannot save those."
     },
     "0.2": {
      "i": [
       "svc 0.980",
       "−0.002"
      ],
      "ve": [
       null,
       null,
       null,
       "COMMITTEE"
      ],
      "c": "3 strong, stacking: test <b>0.978</b>, cross-validation on training 0.988. The committee loses to its best member (svc 0.980) by 0.002. On 10 test digits at least two of the three models are wrong — the committee cannot save those."
     },
     "1.0": {
      "i": [
       "lr 0.978",
       "+0.000"
      ],
      "ve": [
       null,
       null,
       "tree",
       "COMMITTEE"
      ],
      "c": "2 strong + weak tree, hard voting: test <b>0.978</b>, cross-validation on training 0.969. A draw with the best member (lr 0.978)."
     },
     "1.1": {
      "i": [
       "lr 0.978",
       "+0.002"
      ],
      "ve": [
       null,
       null,
       "tree",
       "COMMITTEE"
      ],
      "c": "2 strong + weak tree, soft voting: test <b>0.980</b>, cross-validation on training 0.978. The committee beats its best member (lr 0.978) by 0.002."
     },
     "1.2": {
      "i": [
       "lr 0.978",
       "+0.004"
      ],
      "ve": [
       null,
       null,
       "tree",
       "COMMITTEE"
      ],
      "c": "2 strong + weak tree, stacking: test <b>0.982</b>, cross-validation on training 0.985. The committee beats its best member (lr 0.978) by 0.004."
     },
     "2.0": {
      "i": [
       "knn 0.964",
       "−0.067"
      ],
      "ve": [
       null,
       "tree",
       null,
       "COMMITTEE"
      ],
      "c": "2 weak + kNN, hard voting: test <b>0.898</b>, cross-validation on training 0.891. The committee loses to its best member (knn 0.964) by 0.067. Two weak votes (nb, tree) often outvote kNN — the committee is worse than kNN alone."
     },
     "2.1": {
      "i": [
       "knn 0.964",
       "−0.069"
      ],
      "ve": [
       null,
       "tree",
       null,
       "COMMITTEE"
      ],
      "c": "2 weak + kNN, soft voting: test <b>0.896</b>, cross-validation on training 0.901. The committee loses to its best member (knn 0.964) by 0.069. Two weak votes (nb, tree) often outvote kNN — the committee is worse than kNN alone."
     },
     "2.2": {
      "i": [
       "knn 0.964",
       "−0.009"
      ],
      "ve": [
       null,
       "tree",
       null,
       "COMMITTEE"
      ],
      "c": "2 weak + kNN, stacking: test <b>0.956</b>, cross-validation on training 0.975. The committee loses to its best member (knn 0.964) by 0.009. The judge (logistic regression) learned that kNN is the best and listens to it more."
     },
     "3.0": {
      "i": [
       "svc 0.980",
       "−0.004"
      ],
      "ve": [
       null,
       null,
       null,
       "tree",
       null,
       "COMMITTEE"
      ],
      "c": "all 5, hard voting: test <b>0.976</b>, cross-validation on training 0.981. The committee loses to its best member (svc 0.980) by 0.004."
     },
     "3.1": {
      "i": [
       "svc 0.980",
       "−0.007"
      ],
      "ve": [
       null,
       null,
       null,
       "tree",
       null,
       "COMMITTEE"
      ],
      "c": "all 5, soft voting: test <b>0.973</b>, cross-validation on training 0.975. The committee loses to its best member (svc 0.980) by 0.007."
     },
     "3.2": {
      "i": [
       "svc 0.980",
       "+0.002"
      ],
      "ve": [
       null,
       null,
       null,
       "tree",
       null,
       "COMMITTEE"
      ],
      "c": "all 5, stacking: test <b>0.982</b>, cross-validation on training 0.988. The committee beats its best member (svc 0.980) by 0.002."
     }
    }
   },
   "czytanie": "You read the committee's <code>score</code> like any classifier's. Always compare it with the members: {{sa-named-estimators|named_estimators_}} gives each trained member by name — here lr 0.978, knn 0.964, tree 0.664.<br>In stacking {{sa-final-estimator|final_estimator_}} is the trained judge. Its weights show whom it trusts: the total size of the weights for lr is 49.5, knn 55.9, the tree only 30.3.<br>The committee's gain is usually thousandths: on digits the best stacking has 0.982, and svc alone 0.980.",
   "pulapki": [
    "<b>Weak members can outvote a strong one.</b> The committee nb (0.829) + tree (0.664) + kNN (0.964): hard voting gives <b>0.898</b> — worse than kNN alone. Stacking: 0.956, because the judge learned whom to trust.",
    "<b>voting=\"soft\" breaks only at predict.</b> With <code>SVC()</code> without <code>probability=True</code> fit passes, but predict gives <code>AttributeError</code>: SVC has no predict_proba. {{sp-voting|voting}}",
    "<b>Stacking is slower.</b> It trains each member several times (5 folds by default) and once more on all the data. In our measurement on digits: 0.14 s versus 0.02 s for voting."
   ],
   "sciezka": {
    "zadanieT": "Three models confer: voting"
   },
   "potem": [
    "<b>Does the committee beat its best member?</b> Score each one separately via {{sa-named-estimators|named_estimators_}}. When the gain is 0.002, choose the simpler single model.",
    "<b>Are the members different?</b> Similar models make mistakes in the same places. Add a model from another family, e.g. a {{w:karta/las|random forest}} or {{w:karta/knn|kNN}}.",
    "<b>Is the result not just luck?</b> A difference of 0.004 on 450 digits is 2 digits. Compare with {{pojecie-walidacja-krzyzowa|cross-validation}}, not with one split.",
    "<b>Does the judge need the features?</b> Try {{sp-passthrough|passthrough=True}}. On digits the result dropped: 0.969 instead of 0.982."
   ],
   "hasla": [
    [
     null,
     null,
     "a committee of different models — voting hard / soft, weights"
    ],
    [
     null,
     null,
     "a judge model trained on the members' answers"
    ],
    [
     null,
     null,
     "the list of members (name, model) (Parameter Dictionary)"
    ],
    [
     null,
     null,
     "hard = votes, soft = average of chances (Parameter Dictionary)"
    ],
    [
     null,
     null,
     "the judge model in stacking (Parameter Dictionary)"
    ],
    [
     null,
     null,
     "whether the judge also sees the features X (Parameter Dictionary)"
    ],
    [
     null,
     null,
     "trained members by name (Parameter and Attribute Dictionary)"
    ],
    [
     null,
     null,
     "the trained stacking judge (Parameter and Attribute Dictionary)"
    ]
   ],
   "porownaj": {
    "etyk": "8 · COMPARE WITH (DIGITS, SAME SPLIT, TEST)",
    "kol": [
     null,
     null,
     "what it means"
    ],
    "wiersze": [
     [
      "Logistic regression (lr)",
      "0.978",
      "a strong single model"
     ],
     [
      null,
      "0.980",
      "the best single model here"
     ],
     [
      null,
      "0.964",
      "strong, but makes mistakes elsewhere"
     ],
     [
      "Random forest (100 trees)",
      "0.960",
      "a team of similar trees, not of different models"
     ],
     [
      "Soft voting (lr, knn, tree)",
      "0.980",
      "the weak tree hardly hurts"
     ],
     [
      "Stacking (lr, knn, tree)",
      "0.982",
      "the best result, but only by 2 digits"
     ],
     [
      "Hard voting (nb, tree, kNN)",
      "0.898",
      "the weak ones outvoted the strong one"
     ]
    ],
    "linki": "{{w:karta/las|card: Random forest}} {{w:karta/gb|card: Gradient Boosting}} {{metoda-sklearn-narzedzia-leksykon-7|Lexicon: VotingClassifier}} {{metoda-ml-n-stacking|Lexicon: StackingClassifier}} {{lex-ml-k-n-zespoly|Lexicon: model ensembles}} {{pojecie-ensemble|ensemble}}"
   }
  },
  {
   "nazwa": "Baseline model (Dummy)",
   "rodzaj": "reference point",
   "znaczki": [
    null,
    "reference point"
   ],
   "lead": "A \"model\" that does not look at the data X at all: it always says the most common class or the mean. It sets the bar — a real model has to jump over it.",
   "doCzego": "Tells you <b>how much can be achieved without any knowledge</b>. <code>DummyClassifier</code> guesses a class (the most common, a random or a fixed one), <code>DummyRegressor</code> — a number (the mean, median, a quantile or a constant). Train it first, before you start praising the score of a real model. {{pojecie-metryka|metric}}",
   "jakMysli": {
    "leg": "Real results on breast_cancer (143 tumours in the test set). The baseline model has 0.629, although it does not look at X — that is simply the share of benign tumours. Only what lies above the line is the model's merit. {{metoda-ml-dummy-classifier|DummyClassifier}}",
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><text x=\"117\" y=\"22\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"end\">Dummy (most frequent)</text><rect x=\"122\" y=\"12\" width=\"113\" height=\"14\" rx=\"2\" fill=\"#c62f22\"/><text x=\"239\" y=\"23\" font-size=\"9.5\" fill=\"#2e2f37\">0.629</text><text x=\"117\" y=\"44\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"end\">GaussianNB</text><rect x=\"122\" y=\"34\" width=\"169\" height=\"14\" rx=\"2\" fill=\"#3d6a8a\"/><text x=\"295\" y=\"45\" font-size=\"9.5\" fill=\"#2e2f37\">0.937</text><text x=\"117\" y=\"66\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"end\">tree (max_depth=3)</text><rect x=\"122\" y=\"56\" width=\"170\" height=\"14\" rx=\"2\" fill=\"#3d6a8a\"/><text x=\"296\" y=\"67\" font-size=\"9.5\" fill=\"#2e2f37\">0.944</text><text x=\"117\" y=\"88\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"end\">random forest</text><rect x=\"122\" y=\"78\" width=\"172\" height=\"14\" rx=\"2\" fill=\"#3d6a8a\"/><text x=\"298\" y=\"89\" font-size=\"9.5\" fill=\"#2e2f37\">0.958</text><text x=\"117\" y=\"110\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"end\">logistic regression</text><rect x=\"122\" y=\"100\" width=\"177\" height=\"14\" rx=\"2\" fill=\"#3f7a52\"/><text x=\"303\" y=\"111\" font-size=\"9.5\" fill=\"#2e2f37\">0.986</text><line x1=\"235\" y1=\"6\" x2=\"235\" y2=\"122\" stroke=\"#2e2f37\" stroke-dasharray=\"4 3\"/><text x=\"235\" y=\"134\" font-size=\"9.5\" fill=\"#c62f22\" text-anchor=\"middle\">the bar: accuracy without looking at X</text></svg>"
   },
   "kiedy": {
    "tak": "always, at the start of every project; the classes are unequal (e.g. 95% \"not fraud\"); you want to check whether accuracy or R² means anything at all.",
    "nie": "for real forecasts — it knows nothing about the data; as the only comparison — add a simple model too, e.g. linear or logistic regression."
   },
   "pokretla": {
    "tytul": "4 · KNOBS (2–3 MOST IMPORTANT)",
    "lista": [
     "{{sp-strategy|strategy}} — how it guesses. Classes: <code>\"most_frequent\"</code>, <code>\"prior\"</code>, <code>\"stratified\"</code>, <code>\"uniform\"</code>, <code>\"constant\"</code>. Numbers: <code>\"mean\"</code>, <code>\"median\"</code>, <code>\"quantile\"</code>, <code>\"constant\"</code>.",
     "{{sp-constant|constant}} — the value for <code>strategy=\"constant\"</code>, e.g. today's price or the class \"malignant\". Without it fit ends with an error (trap below).",
     "{{sp-random-state|random_state}} — for <code>\"stratified\"</code> and <code>\"uniform\"</code>, which draw at random. Another random_state means another score: from 0.469 to 0.559."
    ]
   },
   "suwak": {
    "etyk": "TURN: strategy → ACCURACY AND MALIGNANT CAUGHT (REAL RESULTS, BREAST_CANCER)",
    "leg": "DummyClassifier(strategy) on breast_cancer, 75/25 split (random_state=42, stratify=y): 143 tumours in the test set, 53 of them malignant. The model does not look at X — it only knows the class proportions from training. stratified and uniform draw at random (random_state=42).",
    "miary": [
     null,
     {
      "n": "malignant caught (recall)"
     }
    ],
    "info": [
     "\"malignant\" answers (of 143)"
    ],
    "wektor": {
     "et": [
      "benign correct",
      "malignant correct",
      "false alarms",
      "malignant missed"
     ]
    },
    "w": [
     {
      "i": [
       null,
       "0.500",
       "0.500"
      ],
      "c": "<code>strategy=\"most_frequent\"</code>: Always the most common class in training: \"benign\". Accuracy <b>0.629</b>, malignant caught 0 of 53 (recall 0.000)."
     },
     {
      "i": [
       null,
       "0.500",
       "0.500"
      ],
      "c": "<code>strategy=\"prior\"</code>: Also always \"benign\", but predict_proba gives the training shares (0.373 / 0.627). Accuracy <b>0.629</b>, malignant caught 0 of 53 (recall 0.000)."
     },
     {
      "i": [
       null,
       "0.477",
       "0.477"
      ],
      "c": "<code>strategy=\"stratified\"</code>: Draws an answer in the training proportions — like tossing an uneven coin. Accuracy <b>0.517</b>, malignant caught 17 of 53 (recall 0.321)."
     },
     {
      "i": [
       null,
       "0.504",
       "0.500"
      ],
      "c": "<code>strategy=\"uniform\"</code>: Draws \"benign\" or \"malignant\" fifty-fifty. Accuracy <b>0.517</b>, malignant caught 24 of 53 (recall 0.453)."
     },
     {
      "i": [
       null,
       "0.500",
       "0.500"
      ],
      "c": "<code>strategy=\"constant\"</code>: Always \"malignant\" (constant=0) — every tumour is an alarm. Accuracy <b>0.371</b>, malignant caught 53 of 53 (recall 1.000)."
     }
    ]
   },
   "czytanie": "The baseline model's <code>score</code> is <b>the bar</b>: here accuracy 0.629, because 90 of the 143 tumours are benign. A tree scoring 0.944 is not \"94% good\" — it is 0.315 better than guessing.<br>{{sa-constant|constant_}} (DummyRegressor) — the single number it returns: on diabetes the mean of y from training = 154.3.<br>In regression the baseline model's R² on training is 0.000, and on the test set usually a bit less (here −0.014). R² measures exactly the gain over the mean. {{metoda-ml-r2|R²}}",
   "pulapki": [
    "<b>High accuracy without any knowledge.</b> When 95% of cases are \"no\", the baseline model has accuracy <b>0.946</b> and catches <b>none</b> of the 27 rare cases (make_classification, 500 in the test set). Look at recall. {{metoda-ml-confusion-matrix-metryki-4|recall}}",
    "<b>strategy=\"constant\" without constant is an error.</b> <code>DummyClassifier(strategy=\"constant\").fit(X, y)</code> → <code>ValueError: Constant target value has to be specified…</code>. Pass e.g. <code>constant=0</code>. {{sp-constant|constant}}",
    "<b>A wrong strategy = a bar set too low.</b> On diabetes a DummyRegressor with the constant 0 has R² <b>−3.831</b>, and with the mean −0.014. Any model \"wins\" against zero. Compare with the mean or the median."
   ],
   "sciezka": {
    "zadanieT": "95% accuracy, and not a single fraudster"
   },
   "potem": [
    "<b>How much does the model add over guessing?</b> Compute the difference: logistic regression 0.986 versus 0.629. On diabetes linear regression has MAE 41.5, and the mean — 65.5.",
    "<b>Does it catch the rare class?</b> The baseline model has recall 0 for malignant tumours. Check your model's {{pojecie-macierz-pomylek|confusion matrix}} — logistic regression misses 1 of 53.",
    "<b>Are the classes unequal?</b> Use balanced accuracy or recall instead of accuracy. The baseline model has balanced accuracy of about 0.5 with every strategy.",
    "<b>What next?</b> The next step after the baseline model is {{w:karta/reglin|linear regression}} or {{w:karta/logreg|logistic regression}} — only then forests and boosting."
   ],
   "hasla": [
    [
     null,
     null,
     "the bar for classification — strategy=\"most_frequent\""
    ],
    [
     null,
     null,
     "the bar for numbers — the mean or the median"
    ],
    [
     null,
     null,
     "how the baseline model guesses (Parameter Dictionary)"
    ],
    [
     null,
     null,
     "the value for strategy=\"constant\" (Parameter Dictionary)"
    ],
    [
     null,
     null,
     "the number DummyRegressor returns (Parameter and Attribute Dictionary)"
    ]
   ],
   "porownaj": {
    "etyk": "8 · COMPARE WITH (BREAST_CANCER, SAME SPLIT, TEST)",
    "kol": [
     null,
     null,
     "malignant missed (of 53)",
     "what it means"
    ],
    "wiersze": [
     [
      null,
      "0.629",
      null,
      "the bar — zero knowledge"
     ],
     [
      null,
      "0.937",
      null,
      "fast, but overconfident"
     ],
     [
      "Tree (max_depth=3)",
      "0.944",
      null,
      "0.315 above the bar"
     ],
     [
      "Random forest",
      "0.958",
      null,
      "strong without tuning"
     ],
     [
      "Logistic regression",
      "0.986",
      null,
      "the best here"
     ]
    ],
    "linki": "{{w:karta/logreg|card: Logistic regression}} {{w:karta/reglin|card: Linear regression}} {{metoda-ml-dummy-classifier|Lexicon: DummyClassifier}} {{metoda-sklearn-narzedzia-leksykon-13|Lexicon: DummyRegressor}} {{metoda-slownik-idiomy-regresja-3|always compare with a baseline model}} {{lab:zywe/metoda-pd-median|Live formulas → mean and median}}"
   }
  },
  {
   "nazwa": "Gaussian process",
   "rodzaj": "number + uncertainty",
   "znaczki": [
    null,
    "number + uncertainty"
   ],
   "lead": "A model that draws a smooth curve through the measurements and says at every point how sure it is. Near the data the uncertainty band is narrow, far from it — wide.",
   "doCzego": "Predicts <b>a number together with its uncertainty</b> (<code>predict(X, return_std=True)</code>). Good when there are few measurements (tens, hundreds) and each one is expensive: an experiment, a sensor, tuning another model. The shape of the curve is set by the <b>kernel</b>. <code>GaussianProcessClassifier</code> does the same for classes. {{pojecie-niepewnosc-predykcji|forecast uncertainty}}",
   "jakMysli": {
    "leg": "A real GaussianProcessRegressor(RBF + WhiteKernel) on 20 measurements. At x = 5, among the data, the standard deviation is 0.68; at x = 12, past the data, already 2.31 — the band widens. The model knows what it does not know. {{sa-kernel-gp|kernel_}}",
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><line x1=\"25\" y1=\"128\" x2=\"320\" y2=\"128\" stroke=\"#9a907c\"/><line x1=\"271\" y1=\"4\" x2=\"271\" y2=\"128\" stroke=\"#9a907c\" stroke-dasharray=\"3 3\"/><polygon points=\"25,50 30,50 35,48 40,44 45,40 50,35 55,30 59,26 64,23 69,21 74,22 79,23 84,26 89,30 94,35 99,41 104,46 109,52 114,57 118,62 123,65 128,68 133,69 138,68 143,67 148,64 153,60 158,56 163,51 168,46 172,41 177,34 182,28 187,21 192,15 197,9 202,4 207,-1 212,-4 217,-6 222,-6 227,-5 232,-3 236,1 241,5 246,10 251,15 256,20 261,24 266,27 271,28 276,27 281,25 286,22 290,18 295,13 300,9 305,5 310,2 315,-0 320,-2 320,80 315,78 310,76 305,74 300,71 295,69 290,65 286,62 281,59 276,55 271,52 266,49 261,45 256,42 251,37 246,32 241,28 236,23 232,19 227,17 222,16 217,16 212,18 207,22 202,27 197,32 192,38 187,45 182,51 177,57 172,63 168,69 163,75 158,80 153,84 148,88 143,90 138,91 133,91 128,90 123,88 118,84 114,80 109,74 104,69 99,63 94,57 89,52 84,48 79,45 74,44 69,45 64,47 59,49 55,53 50,57 45,62 40,67 35,72 30,78 25,84\" fill=\"#3d6a8a\" opacity=\".22\"/><polyline points=\"25,67 30,64 35,60 40,56 45,51 50,46 55,41 59,37 64,35 69,33 74,33 79,34 84,37 89,41 94,46 99,52 104,57 109,63 114,69 118,73 123,77 128,79 133,80 138,80 143,78 148,76 153,72 158,68 163,63 168,58 172,52 177,46 182,40 187,33 192,27 197,21 202,15 207,11 212,7 217,5 222,5 227,6 232,8 236,12 241,16 246,21 251,26 256,31 261,35 266,38 271,40 276,41 281,42 286,42 290,42 295,41 300,40 305,40 310,39 315,39 320,39\" fill=\"none\" stroke=\"#3d6a8a\" stroke-width=\"2.2\"/><circle cx=\"74\" cy=\"28\" r=\"2.8\" fill=\"#c62f22\"/><circle cx=\"227\" cy=\"-1\" r=\"2.8\" fill=\"#c62f22\"/><circle cx=\"82\" cy=\"45\" r=\"2.8\" fill=\"#c62f22\"/><circle cx=\"91\" cy=\"37\" r=\"2.8\" fill=\"#c62f22\"/><circle cx=\"101\" cy=\"55\" r=\"2.8\" fill=\"#c62f22\"/><circle cx=\"264\" cy=\"40\" r=\"2.8\" fill=\"#c62f22\"/><circle cx=\"249\" cy=\"25\" r=\"2.8\" fill=\"#c62f22\"/><circle cx=\"44\" cy=\"48\" r=\"2.8\" fill=\"#c62f22\"/><circle cx=\"260\" cy=\"35\" r=\"2.8\" fill=\"#c62f22\"/><circle cx=\"171\" cy=\"53\" r=\"2.8\" fill=\"#c62f22\"/><circle cx=\"270\" cy=\"36\" r=\"2.8\" fill=\"#c62f22\"/><circle cx=\"35\" cy=\"64\" r=\"2.8\" fill=\"#c62f22\"/><circle cx=\"115\" cy=\"71\" r=\"2.8\" fill=\"#c62f22\"/><circle cx=\"178\" cy=\"46\" r=\"2.8\" fill=\"#c62f22\"/><circle cx=\"202\" cy=\"15\" r=\"2.8\" fill=\"#c62f22\"/><circle cx=\"211\" cy=\"8\" r=\"2.8\" fill=\"#c62f22\"/><circle cx=\"47\" cy=\"48\" r=\"2.8\" fill=\"#c62f22\"/><circle cx=\"130\" cy=\"82\" r=\"2.8\" fill=\"#c62f22\"/><circle cx=\"232\" cy=\"11\" r=\"2.8\" fill=\"#c62f22\"/><circle cx=\"144\" cy=\"77\" r=\"2.8\" fill=\"#c62f22\"/><text x=\"30\" y=\"14\" font-size=\"9.5\" fill=\"#3d6a8a\">mean ± 95% band</text><text x=\"275\" y=\"14\" font-size=\"9.5\" fill=\"#5b5346\">no data →</text><text x=\"320\" y=\"138\" font-size=\"9\" fill=\"#5b5346\" text-anchor=\"end\">x (0–12)</text><text x=\"30\" y=\"138\" font-size=\"9\" fill=\"#c62f22\">● 20 noisy measurements</text></svg>"
   },
   "kiedy": {
    "tak": "little data (up to a few thousand rows) and a smooth relationship; you need \"how wrong can I be\" with every forecast; you choose where to make the next expensive measurement — where the band is widest.",
    "nie": "a lot of data — training time grows very fast; many category features; data with sharp jumps — then a forest or boosting."
   },
   "pokretla": {
    "tytul": "4 · KNOBS (2–3 MOST IMPORTANT)",
    "lista": [
     "{{sp-kernel|kernel}} — the shape of the curve: <code>RBF</code> (a smooth wave), <code>Matern</code> (more \"rough\"), <code>DotProduct</code> (a straight line). Add <code>WhiteKernel</code> when the measurements are noisy — without it the model chases every point.",
     "{{sp-normalize-y|normalize_y}} — <code>True</code>: before training y is shifted to mean 0 and scale 1. Turn it on almost always; without it a model with y ≈ 53 predicted 0.8 everywhere.",
     "{{sp-n-restarts-optimizer|n_restarts_optimizer}} — how many more times to search for kernel settings from another start. Helps when the result depends on luck; costs time."
    ]
   },
   "suwak": {
    "etyk": "TURN: kernel × NUMBER OF POINTS → TEST R² AND HONESTY OF THE 95% BAND (REAL RESULTS)",
    "leg": "Synthetic data: y = 3·sin(x) + 0.5·x + noise (standard deviation 0.6), x from 0 to 10. We train on 5–80 random points, the test set is 200 new measurements. GaussianProcessRegressor(kernel, normalize_y=True, random_state=0). Coverage = the share of the test set inside the 95% band — an honest band gives about 0.95.",
    "par": [
     null,
     {
      "n": "training points"
     }
    ],
    "miary": [
     null,
     {
      "n": "95% band coverage"
     }
    ],
    "info": [
     "kernel_ after fit",
     "average band width",
     "training R²"
    ],
    "w": {
     "0.0": {
      "i": [
       null,
       "4.11",
       "1.000"
      ],
      "c": "RBF, 5 points: test R² <b>0.777</b>, training 1.000. 71.5% of the test points lie in the 95% band (should be about 95%). Without WhiteKernel the curve goes through every point and the band is too narrow — the model is overconfident."
     },
     "0.1": {
      "i": [
       null,
       "1.74",
       "1.000"
      ],
      "c": "RBF, 10 points: test R² <b>0.733</b>, training 1.000. 41.5% of the test points lie in the 95% band (should be about 95%). Without WhiteKernel the curve goes through every point and the band is too narrow — the model is overconfident."
     },
     "0.2": {
      "i": [
       null,
       "9.65",
       "1.000"
      ],
      "c": "RBF, 20 points: test R² <b>−0.007</b>, training 1.000. 99.5% of the test points lie in the 95% band (should be about 95%). Without WhiteKernel the model has nowhere to \"hide\" the noise: it shrank length_scale to 1e-05, memorised every point (training 1.000) and guesses the mean everywhere else."
     },
     "0.3": {
      "i": [
       null,
       "8.91",
       "1.000"
      ],
      "c": "RBF, 40 points: test R² <b>−0.020</b>, training 1.000. 97.0% of the test points lie in the 95% band (should be about 95%). Without WhiteKernel the model has nowhere to \"hide\" the noise: it shrank length_scale to 1e-05, memorised every point (training 1.000) and guesses the mean everywhere else."
     },
     "0.4": {
      "i": [
       null,
       "9.92",
       "1.000"
      ],
      "c": "RBF, 80 points: test R² <b>−0.000</b>, training 1.000. 99.0% of the test points lie in the 95% band (should be about 95%). Without WhiteKernel the model has nowhere to \"hide\" the noise: it shrank length_scale to 1e-05, memorised every point (training 1.000) and guesses the mean everywhere else."
     },
     "1.0": {
      "i": [
       null,
       "4.12",
       "0.989"
      ],
      "c": "RBF + WhiteKernel, 5 points: test R² <b>0.733</b>, training 0.989. 87.5% of the test points lie in the 95% band (should be about 95%). Few points: the model guesses the shape of the wave, and the uncertainty band does not match yet."
     },
     "1.1": {
      "i": [
       null,
       "2.02",
       "0.999"
      ],
      "c": "RBF + WhiteKernel, 10 points: test R² <b>0.797</b>, training 0.999. 62.5% of the test points lie in the 95% band (should be about 95%). Few points: the model guesses the shape of the wave, and the uncertainty band does not match yet."
     },
     "1.2": {
      "i": [
       null,
       "2.55",
       "0.971"
      ],
      "c": "RBF + WhiteKernel, 20 points: test R² <b>0.935</b>, training 0.971. 96.5% of the test points lie in the 95% band (should be about 95%). A smooth wave and an honest uncertainty band — this is what a good Gaussian process looks like."
     },
     "1.3": {
      "i": [
       null,
       "2.80",
       "0.936"
      ],
      "c": "RBF + WhiteKernel, 40 points: test R² <b>0.939</b>, training 0.936. 95.5% of the test points lie in the 95% band (should be about 95%). A smooth wave and an honest uncertainty band — this is what a good Gaussian process looks like."
     },
     "1.4": {
      "i": [
       null,
       "2.42",
       "0.951"
      ],
      "c": "RBF + WhiteKernel, 80 points: test R² <b>0.942</b>, training 0.951. 94.5% of the test points lie in the 95% band (should be about 95%). A smooth wave and an honest uncertainty band — this is what a good Gaussian process looks like."
     },
     "2.0": {
      "i": [
       null,
       "4.41",
       "1.000"
      ],
      "c": "Matern + WhiteKernel, 5 points: test R² <b>0.758</b>, training 1.000. 87.5% of the test points lie in the 95% band (should be about 95%). Few points: the model guesses the shape of the wave, and the uncertainty band does not match yet."
     },
     "2.1": {
      "i": [
       null,
       "2.24",
       "1.000"
      ],
      "c": "Matern + WhiteKernel, 10 points: test R² <b>0.815</b>, training 1.000. 60.5% of the test points lie in the 95% band (should be about 95%). Few points: the model guesses the shape of the wave, and the uncertainty band does not match yet."
     },
     "2.2": {
      "i": [
       null,
       "2.79",
       "0.980"
      ],
      "c": "Matern + WhiteKernel, 20 points: test R² <b>0.932</b>, training 0.980. 97.5% of the test points lie in the 95% band (should be about 95%). A smooth wave and an honest uncertainty band — this is what a good Gaussian process looks like."
     },
     "2.3": {
      "i": [
       null,
       "2.84",
       "0.951"
      ],
      "c": "Matern + WhiteKernel, 40 points: test R² <b>0.932</b>, training 0.951. 96.5% of the test points lie in the 95% band (should be about 95%). A smooth wave and an honest uncertainty band — this is what a good Gaussian process looks like."
     },
     "2.4": {
      "i": [
       null,
       "2.49",
       "0.956"
      ],
      "c": "Matern + WhiteKernel, 80 points: test R² <b>0.940</b>, training 0.956. 94.5% of the test points lie in the 95% band (should be about 95%). A smooth wave and an honest uncertainty band — this is what a good Gaussian process looks like."
     },
     "3.0": {
      "i": [
       null,
       "11.01",
       "0.398"
      ],
      "c": "DotProduct + WhiteKernel, 5 points: test R² <b>0.275</b>, training 0.398. 100.0% of the test points lie in the 95% band (should be about 95%). DotProduct is a straight line — it cannot bend into a wave, so it calls the rest noise and gives a wide band."
     },
     "3.1": {
      "i": [
       null,
       "9.25",
       "0.035"
      ],
      "c": "DotProduct + WhiteKernel, 10 points: test R² <b>0.068</b>, training 0.035. 98.5% of the test points lie in the 95% band (should be about 95%). DotProduct is a straight line — it cannot bend into a wave, so it calls the rest noise and gives a wide band."
     },
     "3.2": {
      "i": [
       null,
       "9.09",
       "0.253"
      ],
      "c": "DotProduct + WhiteKernel, 20 points: test R² <b>0.258</b>, training 0.253. 99.0% of the test points lie in the 95% band (should be about 95%). DotProduct is a straight line — it cannot bend into a wave, so it calls the rest noise and gives a wide band."
     },
     "3.3": {
      "i": [
       null,
       "7.53",
       "0.350"
      ],
      "c": "DotProduct + WhiteKernel, 40 points: test R² <b>0.274</b>, training 0.350. 95.0% of the test points lie in the 95% band (should be about 95%). DotProduct is a straight line — it cannot bend into a wave, so it calls the rest noise and gives a wide band."
     },
     "3.4": {
      "i": [
       null,
       "8.71",
       "0.266"
      ],
      "c": "DotProduct + WhiteKernel, 80 points: test R² <b>0.279</b>, training 0.266. 99.5% of the test points lie in the 95% band (should be about 95%). DotProduct is a straight line — it cannot bend into a wave, so it calls the rest noise and gives a wide band."
     }
    }
   },
   "czytanie": "<code>predict(X, return_std=True)</code> gives two numbers: the mean and the standard deviation. The 95% band is the mean ± 1.96 × the standard deviation.<br>{{sa-kernel-gp|kernel_}} — the kernel with tuned settings. With 40 points: <code>RBF(length_scale=1.4) + WhiteKernel(noise_level=0.0795)</code>. length_scale tells how far a point's influence reaches; noise_level — how much noise there is.<br>{{sa-log-marginal-likelihood-value|log_marginal_likelihood_value_}} (here −20.5) — use it to compare kernels on the same data: higher = better. <code>score</code> is the ordinary R².",
   "pulapki": [
    "<b>Without WhiteKernel noise ruins the model.</b> RBF alone on 20 noisy points shrinks length_scale to 1e-05: training R² 1.000, test <b>−0.007</b>. The model memorised the points and guesses the mean everywhere else. RBF + WhiteKernel: test 0.935.",
    "<b>Without normalize_y the result can be completely wrong.</b> Data with y ≈ 53: <code>normalize_y=False</code> predicts <b>0.8</b> everywhere. With <code>normalize_y=True</code> it gives 49.5 at x = 5, and far from the data it returns to the mean 53.3. {{sp-normalize-y|normalize_y}}",
    "<b>Large data is very slow.</b> Training time grows much faster than the number of points. In our measurement: 500 points — 0.18 s, 1000 — 1.14 s, 2000 — 4.26 s. With tens of thousands of rows, choose another model."
   ],
   "potem": [
    "<b>Is the uncertainty band honest?</b> Count what share of the test set lies inside the 95% band. With 20 points RBF + WhiteKernel: 96.5% — good. RBF alone with 10 points: 41.5% — the model is overconfident.",
    "<b>Which kernel fits?</b> Compare {{sa-log-marginal-likelihood-value|log_marginal_likelihood_value_}} of several kernels on the same data and look at {{sa-kernel-gp|kernel_}} after fit.",
    "<b>Would a simpler model do?</b> With 40 points: Gaussian process R² 0.939, random forest 0.905, kNN 0.881. A forest, however, gives no uncertainty band.",
    "<b>Classes instead of a number?</b> GaussianProcessClassifier on breast_cancer (with scaling) has test 0.979 — close to {{w:karta/logreg|logistic regression}} (0.986)."
   ],
   "hasla": [
    [
     null,
     null,
     "a smooth curve + uncertainty — kernel, normalize_y"
    ],
    [
     null,
     null,
     "scaling y before training (Parameter Dictionary)"
    ],
    [
     null,
     null,
     "how many times to search for kernel settings (Parameter Dictionary)"
    ],
    [
     null,
     null,
     "the kernel with tuned settings (Parameter and Attribute Dictionary)"
    ],
    [
     null,
     null,
     "how well the kernel fits the data (Parameter and Attribute Dictionary)"
    ]
   ],
   "porownaj": {
    "etyk": "8 · COMPARE WITH (40 TRAINING POINTS, 200 TEST)",
    "kol": [
     null,
     null,
     "uncertainty band",
     "what it means"
    ],
    "wiersze": [
     [
      "Gaussian process (RBF + WhiteKernel)",
      "0.939",
      "yes",
      "the best with few points"
     ],
     [
      "Random forest",
      "0.905",
      "no",
      "steps instead of a smooth wave"
     ],
     [
      "kNN (5 neighbours)",
      "0.881",
      "no",
      "the average of the neighbours — simple and not bad"
     ],
     [
      null,
      "0.769",
      "no",
      "needs tuning of C and gamma"
     ],
     [
      "Linear regression",
      "0.278",
      "no",
      "a straight line cannot bend into a wave"
     ]
    ],
    "linki": "{{w:karta/svm|card: SVM}} {{w:karta/reglin|card: Linear regression}} {{w:karta/las|card: Random forest}} {{metoda-ml-gaussian-process|Lexicon: GaussianProcessRegressor}} {{pojecie-niepewnosc-predykcji|forecast uncertainty}} {{lab:zywe/metoda-ml-regresja-statystyka-1|Live formulas → 95% bands}}"
   }
  },
  {
   "nazwa": "Multiple labels and wrappers",
   "rodzaj": "model wrapper",
   "znaczki": [
    null,
    "model wrapper"
   ],
   "lead": "A \"wrapper\" takes an ordinary model and gives it a new skill: several labels at once, many classes, honest chances or learning on the logarithm of a price. The model inside does not change.",
   "doCzego": "Solves tasks an ordinary model cannot do. <b>Several labels at once</b> (a film: comedy and action): <code>MultiOutputClassifier</code> — a separate model per label; <code>ClassifierChain</code> — a chain in which a model sees the earlier answers. <b>Many classes</b>: <code>OneVsRestClassifier</code>, <code>OneVsOneClassifier</code>. <b>Honest chances</b>: <code>CalibratedClassifierCV</code>. <b>Skewed y</b>: <code>TransformedTargetRegressor</code>. {{pojecie-multilabel|multiple labels}}",
   "jakMysli": {
    "leg": "On the left each label has its own model and knows nothing about the others. On the right a chain: model 2 gets X and the answer of model 1, and so on. On synthetic data with 5 labels the chain gets the whole set right in 36.8% of examples, separate models — in 30.8%. {{metoda-ml-classifier-chain|ClassifierChain}}",
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><text x=\"80\" y=\"12\" font-size=\"10\" fill=\"#2e2f37\" text-anchor=\"middle\" font-family=\"monospace\">MultiOutputClassifier</text><text x=\"245\" y=\"12\" font-size=\"10\" fill=\"#2e2f37\" text-anchor=\"middle\" font-family=\"monospace\">ClassifierChain</text><line x1=\"165\" y1=\"4\" x2=\"165\" y2=\"136\" stroke=\"#d8ccb0\"/><rect x=\"8\" y=\"22\" width=\"58\" height=\"22\" rx=\"4\" fill=\"#3d6a8a\"/><text x=\"37\" y=\"37\" font-size=\"9.5\" fill=\"#fff\" text-anchor=\"middle\">X</text><line x1=\"66\" y1=\"33\" x2=\"92\" y2=\"33\" stroke=\"#8a6d2f\"/><rect x=\"92\" y=\"22\" width=\"66\" height=\"22\" rx=\"4\" fill=\"#f3e6c4\" stroke=\"#8a6d2f\"/><text x=\"125\" y=\"37\" font-size=\"9.5\" fill=\"#2e2f37\" text-anchor=\"middle\">1 comedy</text><rect x=\"175\" y=\"22\" width=\"70\" height=\"22\" rx=\"4\" fill=\"#3d6a8a\"/><text x=\"210\" y=\"37\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\">X</text><line x1=\"245\" y1=\"33\" x2=\"257\" y2=\"33\" stroke=\"#8a6d2f\"/><rect x=\"257\" y=\"22\" width=\"66\" height=\"22\" rx=\"4\" fill=\"#f3e6c4\" stroke=\"#8a6d2f\"/><text x=\"290\" y=\"37\" font-size=\"9.5\" fill=\"#2e2f37\" text-anchor=\"middle\">1 comedy</text><path d=\"M290,44 C290,49 210,45 210,50\" fill=\"none\" stroke=\"#c62f22\" stroke-width=\"1.3\"/><rect x=\"8\" y=\"50\" width=\"58\" height=\"22\" rx=\"4\" fill=\"#3d6a8a\"/><text x=\"37\" y=\"65\" font-size=\"9.5\" fill=\"#fff\" text-anchor=\"middle\">X</text><line x1=\"66\" y1=\"61\" x2=\"92\" y2=\"61\" stroke=\"#8a6d2f\"/><rect x=\"92\" y=\"50\" width=\"66\" height=\"22\" rx=\"4\" fill=\"#f3e6c4\" stroke=\"#8a6d2f\"/><text x=\"125\" y=\"65\" font-size=\"9.5\" fill=\"#2e2f37\" text-anchor=\"middle\">2 drama</text><rect x=\"175\" y=\"50\" width=\"70\" height=\"22\" rx=\"4\" fill=\"#3d6a8a\"/><text x=\"210\" y=\"65\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\">X + 1</text><line x1=\"245\" y1=\"61\" x2=\"257\" y2=\"61\" stroke=\"#8a6d2f\"/><rect x=\"257\" y=\"50\" width=\"66\" height=\"22\" rx=\"4\" fill=\"#f3e6c4\" stroke=\"#8a6d2f\"/><text x=\"290\" y=\"65\" font-size=\"9.5\" fill=\"#2e2f37\" text-anchor=\"middle\">2 drama</text><path d=\"M290,72 C290,77 210,73 210,78\" fill=\"none\" stroke=\"#c62f22\" stroke-width=\"1.3\"/><rect x=\"8\" y=\"78\" width=\"58\" height=\"22\" rx=\"4\" fill=\"#3d6a8a\"/><text x=\"37\" y=\"93\" font-size=\"9.5\" fill=\"#fff\" text-anchor=\"middle\">X</text><line x1=\"66\" y1=\"89\" x2=\"92\" y2=\"89\" stroke=\"#8a6d2f\"/><rect x=\"92\" y=\"78\" width=\"66\" height=\"22\" rx=\"4\" fill=\"#f3e6c4\" stroke=\"#8a6d2f\"/><text x=\"125\" y=\"93\" font-size=\"9.5\" fill=\"#2e2f37\" text-anchor=\"middle\">3 action</text><rect x=\"175\" y=\"78\" width=\"70\" height=\"22\" rx=\"4\" fill=\"#3d6a8a\"/><text x=\"210\" y=\"93\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\">X + 1+2</text><line x1=\"245\" y1=\"89\" x2=\"257\" y2=\"89\" stroke=\"#8a6d2f\"/><rect x=\"257\" y=\"78\" width=\"66\" height=\"22\" rx=\"4\" fill=\"#f3e6c4\" stroke=\"#8a6d2f\"/><text x=\"290\" y=\"93\" font-size=\"9.5\" fill=\"#2e2f37\" text-anchor=\"middle\">3 action</text><path d=\"M290,100 C290,105 210,101 210,106\" fill=\"none\" stroke=\"#c62f22\" stroke-width=\"1.3\"/><rect x=\"8\" y=\"106\" width=\"58\" height=\"22\" rx=\"4\" fill=\"#3d6a8a\"/><text x=\"37\" y=\"121\" font-size=\"9.5\" fill=\"#fff\" text-anchor=\"middle\">X</text><line x1=\"66\" y1=\"117\" x2=\"92\" y2=\"117\" stroke=\"#8a6d2f\"/><rect x=\"92\" y=\"106\" width=\"66\" height=\"22\" rx=\"4\" fill=\"#f3e6c4\" stroke=\"#8a6d2f\"/><text x=\"125\" y=\"121\" font-size=\"9.5\" fill=\"#2e2f37\" text-anchor=\"middle\">4 kids</text><rect x=\"175\" y=\"106\" width=\"70\" height=\"22\" rx=\"4\" fill=\"#3d6a8a\"/><text x=\"210\" y=\"121\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\">X + 1+2+3</text><line x1=\"245\" y1=\"117\" x2=\"257\" y2=\"117\" stroke=\"#8a6d2f\"/><rect x=\"257\" y=\"106\" width=\"66\" height=\"22\" rx=\"4\" fill=\"#f3e6c4\" stroke=\"#8a6d2f\"/><text x=\"290\" y=\"121\" font-size=\"9.5\" fill=\"#2e2f37\" text-anchor=\"middle\">4 kids</text><text x=\"80\" y=\"136\" font-size=\"9\" fill=\"#5b5346\" text-anchor=\"middle\">each model on its own</text><text x=\"245\" y=\"136\" font-size=\"9\" fill=\"#c62f22\" text-anchor=\"middle\">answers are passed on</text></svg>"
   },
   "kiedy": {
    "tak": "one example can have several labels at once (tags, genres, symptoms); the model gives no chances or gives overconfident ones; y is prices or times with a long tail — the model learns better on the logarithm.",
    "nie": "an ordinary task with one class — most sklearn models handle many classes on their own; the model already has good chances (e.g. a random forest) — calibration may even hurt."
   },
   "pokretla": {
    "tytul": "4 · KNOBS (2–3 MOST IMPORTANT)",
    "lista": [
     "{{sp-method|method}} (CalibratedClassifierCV) — <code>\"sigmoid\"</code> (an S curve, safe with little data) or <code>\"isotonic\"</code> (steps, needs more data). GaussianNB: log loss 0.367 → 0.208 (sigmoid) and 0.139 (isotonic).",
     "{{sp-order|order}} (ClassifierChain) — the order of labels in the chain. Each order gives a different result: <code>order=\"random\"</code> → 38.8% whole sets, the default order → 36.8%.",
     "{{sp-func|func}} and {{sp-inverse-func|inverse_func}} (TransformedTargetRegressor) — e.g. <code>np.log1p</code> and <code>np.expm1</code>: the model learns on the logarithm, and predict goes straight back to money."
    ]
   },
   "suwak": {
    "etyk": "TURN: MODEL × CALIBRATION → ACCURACY AND LOG LOSS (REAL RESULTS, BREAST_CANCER)",
    "leg": "breast_cancer, 75/25 split (random_state=42, stratify=y), 143 tumours in the test set. CalibratedClassifierCV(model, method, cv=5). Log loss punishes confidence in a mistake — less = better. Brier is the mean squared error of the chance — also less = better. The map shows accuracy: calibration hardly changes it.",
    "par": [
     {
      "w": [
       null,
       "tree (max_depth=3)",
       null,
       "random forest"
      ]
     },
     {
      "n": "calibration",
      "w": [
       "none"
      ]
     }
    ],
    "miary": [
     null,
     {
      "n": "log loss (less = better)"
     }
    ],
    "info": [
     "answers > 99% sure (of 143)",
     "wrong among them",
     "Brier (less = better)"
    ],
    "w": {
     "0.0": {
      "i": [
       null,
       null,
       "0.0519"
      ],
      "c": "GaussianNB without calibration: accuracy <b>0.937</b>, log loss 0.367. Over 99% sure in 135 answers, 4 of them wrong."
     },
     "0.1": {
      "i": [
       null,
       null,
       "0.0513"
      ],
      "c": "GaussianNB + CalibratedClassifierCV(method=\"sigmoid\"): accuracy <b>0.944</b>, log loss dropped from 0.367 to 0.208. Over 99% sure: 0, wrong 0."
     },
     "0.2": {
      "i": [
       null,
       null,
       "0.0434"
      ],
      "c": "GaussianNB + CalibratedClassifierCV(method=\"isotonic\"): accuracy <b>0.930</b>, log loss dropped from 0.367 to 0.139. Over 99% sure: 52, wrong 0."
     },
     "1.0": {
      "i": [
       null,
       null,
       "0.0509"
      ],
      "c": "tree (max_depth=3) without calibration: accuracy <b>0.944</b>, log loss 0.845. Over 99% sure in 46 answers, 3 of them wrong."
     },
     "1.1": {
      "i": [
       null,
       null,
       "0.0463"
      ],
      "c": "tree (max_depth=3) + CalibratedClassifierCV(method=\"sigmoid\"): accuracy <b>0.944</b>, log loss dropped from 0.845 to 0.192. Over 99% sure: 0, wrong 0."
     },
     "1.2": {
      "i": [
       null,
       null,
       "0.0446"
      ],
      "c": "tree (max_depth=3) + CalibratedClassifierCV(method=\"isotonic\"): accuracy <b>0.944</b>, log loss dropped from 0.845 to 0.178. Over 99% sure: 0, wrong 0."
     },
     "2.0": {
      "i": [
       null,
       null,
       "0.0305"
      ],
      "c": "kNN without calibration: accuracy <b>0.979</b>, log loss 0.322. Over 99% sure in 115 answers, 1 of them wrong."
     },
     "2.1": {
      "i": [
       null,
       null,
       "0.0277"
      ],
      "c": "kNN + CalibratedClassifierCV(method=\"sigmoid\"): accuracy <b>0.972</b>, log loss dropped from 0.322 to 0.119. Over 99% sure: 0, wrong 0."
     },
     "2.2": {
      "i": [
       null,
       null,
       "0.0265"
      ],
      "c": "kNN + CalibratedClassifierCV(method=\"isotonic\"): accuracy <b>0.972</b>, log loss dropped from 0.322 to 0.099. Over 99% sure: 43, wrong 0."
     },
     "3.0": {
      "i": [
       null,
       null,
       "0.0297"
      ],
      "c": "random forest without calibration: accuracy <b>0.958</b>, log loss 0.105. Over 99% sure in 52 answers, 0 of them wrong."
     },
     "3.1": {
      "i": [
       null,
       null,
       "0.0307"
      ],
      "c": "random forest + CalibratedClassifierCV(method=\"sigmoid\"): accuracy <b>0.958</b>, log loss rose from 0.105 to 0.114. Over 99% sure: 0, wrong 0. The model already had good chances — calibration gave nothing and even hurt a little."
     },
     "3.2": {
      "i": [
       null,
       null,
       "0.0338"
      ],
      "c": "random forest + CalibratedClassifierCV(method=\"isotonic\"): accuracy <b>0.951</b>, log loss rose from 0.105 to 0.110. Over 99% sure: 93, wrong 0. The model already had good chances — calibration gave nothing and even hurt a little."
     }
    }
   },
   "czytanie": "With several labels <code>predict</code> returns a 0/1 matrix: row = example, column = label. Judge it with two numbers: <b>hamming_loss</b> — the share of wrong cells (chain: 0.236) and <b>accuracy</b> — the share of rows with the whole set right (0.368).<br>{{sa-order|order_}} (ClassifierChain) — the order in which the chain predicted the labels, e.g. [2, 0, 1, 3, 4].<br>After calibration check the chances with {{metoda-ml-calibration-curve|calibration_curve}}. {{sa-regressor|regressor_}} — the trained model inside TransformedTargetRegressor.",
   "pulapki": [
    "<b>An ordinary model will not accept several labels.</b> <code>LogisticRegression().fit(X, Y)</code> with a 5-column Y → <code>ValueError: y should be a 1d array…</code>. Wrap it: <code>MultiOutputClassifier(LogisticRegression())</code>. {{metoda-ml-multilabel|MultiOutputClassifier}}",
    "<b>Not every model gives chances.</b> <code>LinearSVC</code> and <code>SVC()</code> have no predict_proba (<code>AttributeError</code>). CalibratedClassifierCV adds it: SVC on breast_cancer → accuracy 0.979, log loss 0.105. {{metoda-ml-n-calibrated|CalibratedClassifierCV}}",
    "<b>Regression on long-tailed prices gives negative prices.</b> Ridge on synthetic prices: R² 0.332 and <b>17 of 125</b> forecasts below zero. The same Ridge in TransformedTargetRegressor with log1p: R² 0.868, no negative ones. {{metoda-ml-n-transformed-target|TransformedTargetRegressor}}"
   ],
   "potem": [
    "<b>Does the chain help?</b> Compare {{metoda-ml-classifier-chain|ClassifierChain}} with MultiOutputClassifier on the same data. Try a few orders with {{sp-order|order}} — the differences reach a few percentage points.",
    "<b>Can the chances be trusted?</b> Draw a {{metoda-ml-calibration-curve|calibration curve}} before and after CalibratedClassifierCV. When the curve already lies on the diagonal, do not calibrate.",
    "<b>OvR or OvO?</b> LinearSVC on digits: {{metoda-ml-n-one-vs-rest|OneVsRestClassifier}} (10 models) 0.951, OneVsOneClassifier (45 models) 0.971. OvO trains more models, but each on less data.",
    "<b>Does y have a long tail?</b> Draw a histogram of y. When a few values are much larger than the rest, train the model on the logarithm with {{metoda-ml-n-transformed-target|TransformedTargetRegressor}}."
   ],
   "hasla": [
    [
     null,
     null,
     "several labels at once — a separate model per label, hamming_loss"
    ],
    [
     null,
     null,
     "a chain: a model sees the earlier labels"
    ],
    [
     null,
     null,
     "many classes: one model per class"
    ],
    [
     null,
     null,
     "honest chances — sigmoid or isotonic"
    ],
    [
     null,
     null,
     "how to check whether the chances match"
    ],
    [
     null,
     null,
     "a model trained on a transformed y (e.g. log of the price)"
    ],
    [
     null,
     null,
     "transformation of y or X (Parameter Dictionary)"
    ],
    [
     null,
     null,
     "back to the original scale (Parameter Dictionary)"
    ],
    [
     null,
     null,
     "the model inside TransformedTargetRegressor (Parameter Dictionary)"
    ],
    [
     null,
     null,
     "transformation of y as an sklearn object (Parameter Dictionary)"
    ],
    [
     null,
     null,
     "the trained model inside (Parameter and Attribute Dictionary)"
    ],
    [
     null,
     null,
     "the order of labels in the chain (Parameter and Attribute Dictionary)"
    ]
   ],
   "porownaj": {
    "etyk": "8 · COMPARE WITH (5 LABELS AT ONCE, 250 TEST EXAMPLES)",
    "kol": [
     null,
     "hamming_loss (less = better)",
     "whole set right",
     "what it means"
    ],
    "wiersze": [
     [
      "Dummy (most frequent)",
      "0.368",
      "0.156",
      "the bar"
     ],
     [
      null,
      "0.234",
      "0.308",
      "a separate model per label"
     ],
     [
      null,
      "0.236",
      "0.368",
      "as many wrong cells, but more whole sets"
     ],
     [
      null,
      "0.235",
      "0.388",
      "the order matters"
     ],
     [
      "Random forest (handles multiple labels itself)",
      "0.191",
      "0.456",
      "trees accept Y directly — no wrapper"
     ]
    ],
    "linki": "{{w:karta/nb|card: Naive Bayes}} {{w:karta/svm|card: SVM}} {{w:karta/logreg|card: Logistic regression}} {{metoda-ml-multilabel|Lexicon: MultiOutputClassifier}} {{metoda-ml-n-calibrated|Lexicon: CalibratedClassifierCV}} {{pojecie-multilabel|multiple labels}}"
   }
  },
  {
   "nazwa": "Object detection",
   "rodzaj": "image → boxes and classes",
   "znaczki": [
    null,
    "images"
   ],
   "lead": "A model that finds many things in a photo at once. It draws a rectangle (a box) around each one, names it and says how sure it is.",
   "doCzego": "It tells you not only <b>what</b> is in the photo, but also <b>where</b>: how many cars are in the car park, where the dog is, whether a worker wears a helmet. You almost always take a ready-made model and at most fine-tune it. {{pojecie-detekcja-obiektow|object detection}} {{pojecie-zadania-cv|computer vision tasks}}",
   "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><rect x=\"10\" y=\"8\" width=\"110\" height=\"110\" fill=\"#f6efdc\" stroke=\"#d8ccb0\"/><rect x=\"22.1\" y=\"19.0\" width=\"44.0\" height=\"44.0\" fill=\"none\" stroke=\"#3f7a52\" stroke-width=\"1.6\"/><rect x=\"24.3\" y=\"16.8\" width=\"44.0\" height=\"44.0\" fill=\"none\" stroke=\"#3f7a52\" stroke-width=\"1.6\"/><rect x=\"29.8\" y=\"24.5\" width=\"44.0\" height=\"44.0\" fill=\"none\" stroke=\"#3f7a52\" stroke-width=\"1.6\"/><rect x=\"43.0\" y=\"19.0\" width=\"44.0\" height=\"44.0\" fill=\"none\" stroke=\"#3d6a8a\" stroke-width=\"1.6\"/><rect x=\"44.1\" y=\"20.1\" width=\"44.0\" height=\"44.0\" fill=\"none\" stroke=\"#3d6a8a\" stroke-width=\"1.6\"/><rect x=\"87.0\" y=\"74.0\" width=\"27.5\" height=\"33.0\" fill=\"none\" stroke=\"#c62f22\" stroke-width=\"1.6\"/><rect x=\"205\" y=\"8\" width=\"110\" height=\"110\" fill=\"#f6efdc\" stroke=\"#d8ccb0\"/><rect x=\"217.1\" y=\"19.0\" width=\"44.0\" height=\"44.0\" fill=\"none\" stroke=\"#3f7a52\" stroke-width=\"1.6\"/><rect x=\"238.0\" y=\"19.0\" width=\"44.0\" height=\"44.0\" fill=\"none\" stroke=\"#3d6a8a\" stroke-width=\"1.6\"/><text x=\"219.1\" y=\"29.0\" font-size=\"9\" fill=\"#3f7a52\">cat 0.90</text><text x=\"240.0\" y=\"74.0\" font-size=\"9\" fill=\"#3d6a8a\">dog 0.55</text><text x=\"88.0\" y=\"71.0\" font-size=\"8.5\" fill=\"#c62f22\">0.30</text><line x1=\"128\" y1=\"62\" x2=\"192\" y2=\"62\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><polygon points=\"192,58 199,62 192,66\" fill=\"#8a6d2f\"/><text x=\"162\" y=\"50\" font-size=\"9\" fill=\"#8a6d2f\" text-anchor=\"middle\">confidence</text><text x=\"162\" y=\"80\" font-size=\"9\" fill=\"#8a6d2f\" text-anchor=\"middle\">threshold + NMS</text><text x=\"65\" y=\"133\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">before NMS: 6 boxes</text><text x=\"260\" y=\"133\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">after NMS: 2 boxes</text></svg>",
    "leg": "The detector returns many boxes, each with a confidence. First the boxes below the confidence threshold drop out. Then NMS keeps the most confident box and deletes those that overlap it too much (IoU above the threshold). {{metoda-ml-nms|NMS}} {{metoda-ml-iou|IoU}}"
   },
   "kiedy": {
    "tak": "you want to know where things are and how many there are; the objects are ordinary things (people, cars, animals) or you have a few hundred photos with drawn boxes for fine-tuning; a rectangle around the object is enough.",
    "nie": "there is always one thing in the photo and you only ask “what is it?” — an ordinary CNN is enough; you need the exact shape down to the pixel — take segmentation; you want to know WHO it is — that is face recognition."
   },
   "pokretla": {
    "tytul": "4 · CONTROLS (THE 2–3 MOST IMPORTANT)",
    "lista": [
     "{{sp-conf|conf}} / {{sp-score-threshold|score_threshold}} — the confidence threshold. Weaker boxes drop out before NMS starts. Too high loses hard objects (here the dog with confidence 0.55).",
     "{{sp-iou-threshold|iou_threshold}} — from when two boxes are “the same object”. Too low deletes neighbours (the dog right behind the cat), too high keeps duplicates. Usually 0.45–0.7.",
     "Choice of model: {{metoda-ml-yolo|YOLO}} (fastest, live camera), {{metoda-ml-ssd|SSD}} (light), {{metoda-ml-retinanet|RetinaNet}} (small objects), {{metoda-ml-faster-rcnn|Faster R-CNN}} (classic two-stage model: accurate, but slower)."
    ]
   },
   "suwak": {
    "etyk": "TURN IT: IoU threshold × confidence threshold → PRECISION AND RECALL (REAL RESULTS, CAT AND DOG)",
    "leg": "The same example as in the entry {{metoda-ml-nms|NMS}}: a cat and a dog right behind it, the detector returned 6 boxes (3 on the cat, 2 on the dog, 1 false). The numbers were computed by the NMS code from the entry (numpy). Precision = correct boxes ÷ all boxes, recall = objects found ÷ 2. A second box on the same object is a miss, as in mAP. Bars from 0 to 1.",
    "par": [
     {
      "n": "IoU threshold",
      "w": [
       "0.3",
       "0.5",
       "0.7"
      ],
      "pod": "(iou_threshold: from when it is “the same object”)"
     },
     {
      "n": "confidence threshold",
      "w": [
       "0.0",
       "0.4",
       "0.6"
      ],
      "pod": "(score_threshold: weaker boxes drop out)"
     }
    ],
    "info": [
     "boxes after NMS (out of 6)",
     "left"
    ],
    "w": {
     "0.0": {
      "i": [
       null,
       "cat 0.90 · junk 0.30"
      ],
      "c": "An IoU threshold of 0.3 is too low: the dog stands right behind the cat (IoU 0.36), so NMS took it for a duplicate. On top of that, a false box 0.30 stayed."
     },
     "0.1": {
      "i": [
       null,
       "cat 0.90"
      ],
      "c": "The false box dropped out at the confidence threshold, but NMS still deletes the dog. Its box overlaps the cat by 0.36, and that is more than 0.3."
     },
     "0.2": {
      "i": [
       null,
       "cat 0.90"
      ],
      "c": "The dog loses twice: its confidence 0.55 is below 0.6, and the low IoU threshold would delete it anyway. One box for two objects."
     },
     "1.0": {
      "i": [
       null,
       "cat 0.90 · dog 0.55 · junk 0.30"
      ],
      "c": "The cat and the dog have one box each. But with a confidence threshold of 0.0 nothing drops out — the false box 0.30 stays too."
     },
     "1.1": {
      "i": [
       null,
       "cat 0.90 · dog 0.55"
      ],
      "c": "The setting from the entry: each object has exactly one box — the most confident one. Precision 1.000 and recall 1.000."
     },
     "1.2": {
      "i": [
       null,
       "cat 0.90"
      ],
      "c": "A confidence threshold of 0.6 threw out the dog (0.55) before NMS even started. Too high a threshold loses hard objects — small or hidden ones."
     },
     "2.0": {
      "i": [
       null,
       "cat 0.90 · cat 0.70 · dog 0.55 · junk 0.30"
      ],
      "c": "An IoU threshold of 0.7 is too high: the third cat box overlaps the best one by only 0.57 and stays. You get two cats and a false box."
     },
     "2.1": {
      "i": [
       null,
       "cat 0.90 · cat 0.70 · dog 0.55"
      ],
      "c": "Both objects are found, but the cat is counted twice. A duplicate is also a mistake: precision 0.667."
     },
     "2.2": {
      "i": [
       null,
       "cat 0.90 · cat 0.70"
      ],
      "c": "Bad on both sides: the dog dropped out at the confidence threshold, and the cat has a duplicate. Two boxes, both on the same cat."
     }
    }
   },
   "czytanie": "The detector returns a list: a <b>box</b> [x1, y1, x2, y2] in pixels, a <b>class</b> and a <b>confidence</b> 0–1. In YOLO these are <code>boxes.xyxy</code>, <code>boxes.cls</code> and <code>boxes.conf</code>.<br>Whether a box hit is told by its {{metoda-ml-iou|IoU}} with the true box: 1 = perfect, 0 = beside it. The rule: IoU ≥ 0.5 is a hit.<br>The whole detector on many photos is judged by {{metoda-ml-map-detekcja|mAP}}. Good detectors have mAP@0.5 of about 0.5–0.6 on the COCO dataset.",
   "pulapki": [
    "<b>IoU threshold too low.</b> The dog stands right behind the cat, their boxes overlap by 0.36. With a threshold of 0.3 NMS deletes the dog as a duplicate: recall drops from 1.000 to 0.500. In a crowd or a car park the threshold must be higher. {{sp-iou-threshold|iou_threshold}}",
    "<b>Wrong box format.</b> COCO writes a box as [x, y, w, h] (x, y is the top-left corner), YOLO label files as [centre x, centre y, w, h] in fractions of the image, but IoU is computed on [x1, y1, x2, y2]. Without converting, a good box gets IoU 0.47 instead of 0.78 and counts as a miss. {{metoda-ml-iou|IoU}}",
    "<b>AP without the lost objects.</b> average_precision_score sees only the boxes the detector returned — it knows nothing about the 2 cats it did not find. The cat AP comes out 0.844 instead of 0.657. Divide recall by ALL objects. {{metoda-ml-map-detekcja|mAP}}",
    "<b>Too big a box.</b> A box 2 times bigger contains the whole cat, yet its IoU is only 0.25. IoU punishes boxes that are too big just like shifted ones, so a model cannot “cheat” with a huge rectangle."
   ],
   "potem": [
    "<b>Is the evaluation fair?</b> Compute {{metoda-ml-map-detekcja|mAP}} on photos the model has not seen. Compare models at the same IoU threshold: the cat AP drops from 0.657 at 0.5 to 0.264 at 0.75.",
    "<b>Your objects are not in COCO?</b> Fine-tune a ready-made model on your own photos with boxes. In YOLO it is <code>model.train(data=…)</code>, in {{metoda-ml-faster-rcnn|Faster R-CNN}} you replace the head ({{sa-roi-heads|roi_heads}}).",
    "<b>A box is not enough?</b> When you need the shape down to the pixel, turn the box into a mask: {{metoda-ml-sam|SAM}} or {{metoda-ml-mask-rcnn|Mask R-CNN}}.",
    "<b>Does the model mix up classes?</b> Check AP for each class separately, not only the mean. A weak class easily hides in the mean mAP. The YOLO class names are in {{sa-names|names}}."
   ],
   "hasla": [
    [
     null,
     null,
     "ready-made Ultralytics detector — boxes, classes and confidence in one pass"
    ],
    [
     null,
     null,
     "two-stage torchvision detector — accurate, slower"
    ],
    [
     null,
     null,
     "one-stage detector with focal loss — small objects"
    ],
    [
     null,
     null,
     "light one-stage detector (300 × 300, 8732 anchors)"
    ],
    [
     null,
     null,
     "removing double boxes — controls iou_threshold and score_threshold"
    ],
    [
     null,
     null,
     "how much two boxes or two masks overlap"
    ],
    [
     null,
     null,
     "evaluation of the whole detector on many photos"
    ],
    [
     null,
     null,
     "confidence threshold in YOLO (Parameter dictionary)"
    ],
    [
     null,
     null,
     "confidence threshold before NMS (Parameter dictionary)"
    ],
    [
     null,
     null,
     "IoU threshold in NMS (Parameter dictionary)"
    ],
    [
     null,
     null,
     "at most how many boxes to keep after NMS (Parameter dictionary)"
    ],
    [
     null,
     null,
     "confidence threshold in Faster R-CNN (Parameter dictionary)"
    ],
    [
     null,
     null,
     "NMS threshold in Faster R-CNN (Parameter dictionary)"
    ],
    [
     null,
     null,
     "at most how many boxes per photo, Faster R-CNN (Parameter dictionary)"
    ],
    [
     null,
     null,
     "confidence threshold in RetinaNet and SSD (Parameter dictionary)"
    ],
    [
     null,
     null,
     "NMS threshold in RetinaNet and SSD (Parameter dictionary)"
    ],
    [
     null,
     null,
     "at most how many boxes per photo, RetinaNet and SSD (Parameter dictionary)"
    ],
    [
     null,
     null,
     "how many backbone blocks learn during fine-tuning (Parameter dictionary)"
    ],
    [
     null,
     null,
     "weights of the ResNet50 backbone alone (Parameter dictionary)"
    ],
    [
     null,
     null,
     "for which classes to compute IoU in Keras (Parameter dictionary)"
    ],
    [
     null,
     null,
     "step 2 of Faster R-CNN — the head to replace (Attribute dictionary)"
    ],
    [
     null,
     null,
     "YOLO class number → name (Attribute dictionary)"
    ]
   ],
   "porownaj": {
    "etyk": "8 · COMPARE DETECTORS (READY-MADE MODELS FROM THE ENTRIES)",
    "kol": [
     null,
     "weights",
     "how it works",
     "default thresholds",
     "when to pick it"
    ],
    "wiersze": [
     [
      null,
      "about 2.6 mln",
      "1 step — the whole photo at once",
      "conf 0.25, iou 0.7",
      "live camera, speed matters"
     ],
     [
      null,
      "35.6 mln",
      "1 step, 8732 anchors on 6 maps",
      "score 0.01, NMS 0.45",
      "phone, camera; weaker on small objects"
     ],
     [
      null,
      "34.1 mln",
      "1 step, focal loss",
      "score 0.05, NMS 0.5",
      "small objects, lots of background"
     ],
     [
      null,
      "41.8 mln",
      "2 steps: proposed places → careful check",
      "score 0.05, NMS 0.5",
      "accuracy matters, not speed"
     ]
    ],
    "linki": "{{w:karta/cnn|card: Convolutional network}} {{w:karta/segmentacja|card: Image segmentation}} {{w:karta/twarze|card: Face recognition}} {{metoda-ml-yolo|Lexicon: YOLO}} {{pojecie-detekcja-obiektow|object detection}}"
   },
   "kod": "import numpy as np\n\n\ndef compute_iou(a, b):\n    # a, b = [x1, y1, x2, y2]: top-left and bottom-right corner of the box\n    width = max(0, min(a[2], b[2]) - max(a[0], b[0]))\n    height = max(0, min(a[3], b[3]) - max(a[1], b[1]))\n    common = width * height\n    union = (a[2] - a[0]) * (a[3] - a[1]) + (b[2] - b[0]) * (b[3] - b[1]) - common\n    return common / union if union > 0 else 0.0\n\n\ndef nms(boxes, scores, iou_threshold, score_threshold):\n    # 1) drop weak boxes, 2) from the most confident: keep it and remove those that overlap it too much\n    queue = [i for i in np.argsort(scores)[::-1] if scores[i] >= score_threshold]\n    keep = []\n    while queue:\n        best = queue.pop(0)\n        keep.append(int(best))\n        queue = [\n            i for i in queue if compute_iou(boxes[best], boxes[i]) <= iou_threshold\n        ]\n    return keep\n\n\n# a cat (left) and a dog right next to it; the detector returned 6 boxes [x1, y1, x2, y2]\nboxes = [\n    [11, 10, 51, 50],\n    [13, 8, 53, 48],\n    [18, 15, 58, 55],\n    [30, 10, 70, 50],\n    [31, 11, 71, 51],\n    [70, 60, 95, 90],\n]\nscores = [0.90, 0.80, 0.70, 0.55, 0.50, 0.30]\nnames = [\"cat\", \"cat\", \"cat\", \"dog\", \"dog\", \"junk\"]\nprint(\"IoU cat–dog:\", round(compute_iou(boxes[0], boxes[3]), 2))\nkeep = nms(boxes, scores, iou_threshold=0.5, score_threshold=0.4)\nprint(\n    \"before NMS:\",\n    len(boxes),\n    \"boxes | after NMS:\",\n    len(keep),\n    \"→\",\n    [names[i] + \" \" + str(scores[i]) for i in keep],\n)",
   "wynik": "IoU cat–dog: 0.36\nbefore NMS: 6 boxes | after NMS: 2 → ['cat 0.9', 'dog 0.55']"
  },
  {
   "nazwa": "Image segmentation",
   "rodzaj": "image → class of every pixel",
   "znaczki": [
    null,
    "images"
   ],
   "lead": "A model that colours a photo like a colouring book: for every pixel it says what it belongs to — road, car, person or background.",
   "doCzego": "It marks the <b>exact shape</b> of an object, not just a rectangle: a spot on a medical scan, a field on a satellite photo, a scratch on a product. <b>Semantic</b> segmentation gives every pixel a class, <b>instance</b> segmentation also separates two dogs side by side. {{pojecie-segmentacja|segmentation}} {{pojecie-u-net|U-Net}}",
   "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><rect x=\"6\" y=\"36\" width=\"7\" height=\"7\" fill=\"#2e2f37\"/><rect x=\"14\" y=\"36\" width=\"7\" height=\"7\" fill=\"#f3d48a\"/><rect x=\"22\" y=\"36\" width=\"7\" height=\"7\" fill=\"#f3d48a\"/><rect x=\"30\" y=\"36\" width=\"7\" height=\"7\" fill=\"#2e2f37\"/><rect x=\"6\" y=\"44\" width=\"7\" height=\"7\" fill=\"#2e2f37\"/><rect x=\"14\" y=\"44\" width=\"7\" height=\"7\" fill=\"#f3d48a\"/><rect x=\"22\" y=\"44\" width=\"7\" height=\"7\" fill=\"#f3d48a\"/><rect x=\"30\" y=\"44\" width=\"7\" height=\"7\" fill=\"#2e2f37\"/><rect x=\"6\" y=\"52\" width=\"7\" height=\"7\" fill=\"#2e2f37\"/><rect x=\"14\" y=\"52\" width=\"7\" height=\"7\" fill=\"#f3d48a\"/><rect x=\"22\" y=\"52\" width=\"7\" height=\"7\" fill=\"#2e2f37\"/><rect x=\"30\" y=\"52\" width=\"7\" height=\"7\" fill=\"#2e2f37\"/><rect x=\"6\" y=\"60\" width=\"7\" height=\"7\" fill=\"#2e2f37\"/><rect x=\"14\" y=\"60\" width=\"7\" height=\"7\" fill=\"#f3d48a\"/><rect x=\"22\" y=\"60\" width=\"7\" height=\"7\" fill=\"#f3d48a\"/><rect x=\"30\" y=\"60\" width=\"7\" height=\"7\" fill=\"#2e2f37\"/><rect x=\"292\" y=\"36\" width=\"7\" height=\"7\" fill=\"#e8dfc6\"/><rect x=\"300\" y=\"36\" width=\"7\" height=\"7\" fill=\"#3f7a52\"/><rect x=\"308\" y=\"36\" width=\"7\" height=\"7\" fill=\"#3f7a52\"/><rect x=\"316\" y=\"36\" width=\"7\" height=\"7\" fill=\"#e8dfc6\"/><rect x=\"292\" y=\"44\" width=\"7\" height=\"7\" fill=\"#e8dfc6\"/><rect x=\"300\" y=\"44\" width=\"7\" height=\"7\" fill=\"#3f7a52\"/><rect x=\"308\" y=\"44\" width=\"7\" height=\"7\" fill=\"#3f7a52\"/><rect x=\"316\" y=\"44\" width=\"7\" height=\"7\" fill=\"#e8dfc6\"/><rect x=\"292\" y=\"52\" width=\"7\" height=\"7\" fill=\"#e8dfc6\"/><rect x=\"300\" y=\"52\" width=\"7\" height=\"7\" fill=\"#3f7a52\"/><rect x=\"308\" y=\"52\" width=\"7\" height=\"7\" fill=\"#3f7a52\"/><rect x=\"316\" y=\"52\" width=\"7\" height=\"7\" fill=\"#e8dfc6\"/><rect x=\"292\" y=\"60\" width=\"7\" height=\"7\" fill=\"#e8dfc6\"/><rect x=\"300\" y=\"60\" width=\"7\" height=\"7\" fill=\"#3f7a52\"/><rect x=\"308\" y=\"60\" width=\"7\" height=\"7\" fill=\"#3f7a52\"/><rect x=\"316\" y=\"60\" width=\"7\" height=\"7\" fill=\"#e8dfc6\"/><rect x=\"52\" y=\"20\" width=\"16\" height=\"64\" rx=\"2\" fill=\"#3d6a8a\"/><rect x=\"96\" y=\"44\" width=\"16\" height=\"40\" rx=\"2\" fill=\"#3d6a8a\"/><rect x=\"150\" y=\"82\" width=\"20\" height=\"22\" rx=\"2\" fill=\"#2e2f37\"/><rect x=\"208\" y=\"44\" width=\"16\" height=\"40\" rx=\"2\" fill=\"#3f7a52\"/><rect x=\"252\" y=\"20\" width=\"16\" height=\"64\" rx=\"2\" fill=\"#3f7a52\"/><line x1=\"40\" y1=\"52\" x2=\"52\" y2=\"52\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><line x1=\"68\" y1=\"70\" x2=\"96\" y2=\"74\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><line x1=\"112\" y1=\"80\" x2=\"150\" y2=\"92\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><line x1=\"170\" y1=\"92\" x2=\"208\" y2=\"80\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><line x1=\"224\" y1=\"74\" x2=\"252\" y2=\"70\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><line x1=\"268\" y1=\"52\" x2=\"290\" y2=\"52\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><line x1=\"68\" y1=\"28\" x2=\"252\" y2=\"28\" stroke=\"#c62f22\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/><polygon points=\"246,24 252,28 246,32\" fill=\"#c62f22\"/><line x1=\"112\" y1=\"52\" x2=\"208\" y2=\"52\" stroke=\"#c62f22\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/><polygon points=\"202,48 208,52 202,56\" fill=\"#c62f22\"/><text x=\"160\" y=\"20\" font-size=\"9.5\" fill=\"#c62f22\" text-anchor=\"middle\">bridges</text><text x=\"22\" y=\"80\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">image</text><text x=\"307\" y=\"80\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">mask</text><text x=\"160\" y=\"116\" font-size=\"9\" fill=\"#5b5346\" text-anchor=\"middle\">bottom</text><text x=\"82\" y=\"132\" font-size=\"9.5\" fill=\"#3d6a8a\" text-anchor=\"middle\">encoder: shrinks</text><text x=\"238\" y=\"132\" font-size=\"9.5\" fill=\"#3f7a52\" text-anchor=\"middle\">decoder: enlarges</text></svg>",
    "leg": "The encoder shrinks the image and recognises what is in it. The decoder enlarges it back to full size. The bridges attach sharp details from the encoder to the decoder — thanks to them it knows WHERE exactly the edge runs. {{metoda-ml-upsampling2d|UpSampling2D}} {{metoda-ml-layers-concatenate|Concatenate — bridge}}"
   },
   "kiedy": {
    "tak": "you need the shape of the object down to the pixel; you measure an area (what percent of the photo is forest, how big a spot is); you have masks to learn from or can point at the object with a point or a box (SAM).",
    "nie": "it is enough to know roughly where the object is — detection with boxes is simpler; you only ask “what is in the photo?”; you have no masks, and the objects are not ordinary things from ready-made datasets."
   },
   "pokretla": {
    "tytul": "4 · CONTROLS (THE 2–3 MOST IMPORTANT)",
    "lista": [
     "bridges ({{metoda-ml-layers-concatenate|Concatenate}}) — attach to the decoder the encoder map from the same level. Without them, at depth=3 the test IoU drops from 0.746 to 0.670.",
     "depth — how many times the encoder halves the image. Deeper = the network sees a bigger piece at once, but without bridges it loses the details of the edges.",
     "{{sp-filters|filters}} — how many maps on the first level (2 times more on each next one). 16 instead of 4 at depth=2: IoU 0.752 instead of 0.726, but almost 16 times more weights."
    ]
   },
   "suwak": {
    "etyk": "TURN IT: bridges × depth → IoU TRAINING vs TEST (REAL RESULTS, NOISY 8 × 8 DIGITS)",
    "leg": "The same data and the same network as in the entry {{metoda-ml-unet|U-Net}}: load_digits 8 × 8 digits with strong noise, the network marks the stroke pixels (mask 0 / 1). filters=16, 30 epochs, split random_state=0. Measure: stroke IoU. The results were computed earlier by Keras 3.15.1 (TensorFlow 2.21.0). Bars from 0.50 to 0.80.",
    "par": [
     {
      "n": "bridges",
      "w": [
       "yes",
       "no"
      ],
      "pod": "(Concatenate with the encoder)"
     },
     {
      "pod": "(how many times to halve the image)"
     }
    ],
    "miary": [
     {
      "n": "IoU training"
     }
    ],
    "info": [
     "weights in the network"
    ],
    "w": {
     "0.0": {
      "c": "With bridges, depth=1: the image is shrunk only once (8 × 8 → 4 × 4). Test 0.738 — already better than plain brightness thresholding (0.614)."
     },
     "0.1": {
      "c": "The setting from the entry: depth=2 with bridges. The best test in the grid: 0.752."
     },
     "0.2": {
      "c": "depth=3: the bottom of the letter U is a 1 × 1 map. With bridges the test hardly changes (0.746), but there are 4 times more weights."
     },
     "1.0": {
      "c": "Without bridges at depth=1 the difference is small: 0.725 instead of 0.738. After one shrinking the details are not lost yet."
     },
     "1.1": {
      "c": "Without bridges, depth=2: test 0.716 instead of 0.752. The decoder knows which digit it is, but knows worse where the stroke runs."
     },
     "1.2": {
      "c": "Without bridges, depth=3: everything has to pass through a 1 × 1 map. The test drops to 0.670 — the worst in the grid."
     }
    }
   },
   "czytanie": "For every pixel the network gives a number 0–1: the chance “this is the stroke”. You make the mask with a threshold: <code>p &gt; 0.5</code>.<br>The evaluation is {{metoda-ml-iou|IoU}}: common object pixels ÷ object pixels in the network or in the truth. 0.752 = three quarters overlap.<br>With many classes you compute the IoU of each class and average it (mIoU). DeepLab returns as many numbers per pixel as there are classes; the class of a pixel is <code>argmax</code>.",
   "pulapki": [
    "<b>No bridges.</b> depth=3 without Concatenate: all the information goes through a 1 × 1 map. Test IoU 0.670 instead of 0.746 with bridges. With filters=4 even worse: 0.567 instead of 0.733. {{metoda-ml-unet|U-Net}}",
    "<b>Accuracy lies on masks.</b> When the object takes 5% of the image, a model that says “background” everywhere has accuracy 95%, but the object IoU is 0. Judge masks by {{metoda-ml-iou|IoU}}.",
    "<b>Semantic segmentation does not count pieces.</b> DeepLab paints all cars in one colour — it will not separate two cars side by side. To count and separate objects take {{metoda-ml-mask-rcnn|Mask R-CNN}}."
   ],
   "potem": [
    "<b>Does the network beat a simple threshold?</b> Plain brightness thresholding (pixel &gt; 0.5) gives IoU 0.614 here, U-Net — 0.752. Always compare with such a baseline. {{metoda-ml-iou|IoU}}",
    "<b>Few masks to learn from?</b> Take a ready-made network: {{metoda-ml-deeplab|DeepLab}} for ordinary scenes or {{metoda-ml-sam|SAM}} — you point at the object with a point or a box and get a mask without training.",
    "<b>Need to separate objects?</b> When you count pieces (cells, fruit), use {{metoda-ml-mask-rcnn|Mask R-CNN}} — each object gets its own mask.",
    "<b>Are the edges good?</b> Look at the masks next to the truth, not only at the mean IoU. The decoder can enlarge the map with {{metoda-ml-upsampling2d|UpSampling2D}} or the learning {{metoda-ml-conv2d-transpose|Conv2DTranspose}}."
   ],
   "hasla": [
    [
     null,
     null,
     "segmentation built yourself in Keras — controls bridges, depth and filters"
    ],
    [
     null,
     null,
     "ready-made semantic segmentation in torchvision (21 classes)"
    ],
    [
     null,
     null,
     "box, class and mask of each object (instance segmentation)"
    ],
    [
     null,
     null,
     "a mask of any object pointed at with a point or a box, without training"
    ],
    [
     null,
     null,
     "a box around the object for SAM (Parameter dictionary)"
    ],
    [
     null,
     null,
     "points showing the object for SAM (Parameter dictionary)"
    ]
   ],
   "porownaj": {
    "etyk": "8 · COMPARE (DATA FROM THE ENTRIES)",
    "kol": [
     null,
     "what it gives",
     "weights / size",
     "result from the entry",
     "when to pick it"
    ],
    "wiersze": [
     [
      "U-Net (depth 2, filters 16, bridges)",
      "mask 0 / 1, you train it yourself",
      null,
      "IoU 0.752 (8 × 8 digits)",
      "you have your own masks"
     ],
     [
      "U-Net without bridges",
      "the same",
      null,
      "IoU 0.716",
      "hits the edges worse"
     ],
     [
      "plain brightness thresholding",
      "pixel > 0.5 → stroke",
      null,
      "IoU 0.614",
      "baseline — the network must beat it"
     ],
     [
      null,
      "class of every pixel, 21 classes",
      null,
      "21 numbers for every pixel",
      "ordinary scenes: road, cars, people"
     ],
     [
      null,
      "box, class and mask of each object",
      "44.5 mln",
      "a mask the size of the photo for each object",
      "objects must be separated"
     ],
     [
      null,
      "a mask of what you point at",
      "about 40 MB",
      "1 mask, about 20% of the photo",
      "new things without training"
     ]
    ],
    "linki": "{{w:karta/cnn|card: Convolutional network}} {{w:karta/detekcja|card: Object detection}} {{metoda-ml-unet|Lexicon: U-Net}} {{pojecie-segmentacja|segmentation}} {{pojecie-zadania-cv|computer vision tasks}}"
   },
   "kod": "import numpy as np\nfrom sklearn.datasets import load_digits\nfrom sklearn.model_selection import train_test_split\nimport keras\nfrom keras import layers\n\nX, _ = load_digits(return_X_y=True)\nclean = X.reshape(-1, 8, 8, 1) / 16\nnoise = np.random.default_rng(0).normal(0, 0.35, clean.shape)\nX = (clean + noise).clip(0, 1)   # noisy digits — this is what the network gets\nY = (clean > 0.5).astype(\"float32\")   # mask: 1 = stroke of the digit\nX_train, X_test, y_train, y_test = train_test_split(X, Y, random_state=0)\n\nkeras.utils.set_random_seed(0)   # the same numbers on every run\n\n\ndef unet(input_shape, num_classes=1, filters=16, depth=2, bridges=True):\n    inputs = keras.Input(shape=input_shape)\n    x, saved = inputs, []\n    for i in range(depth):   # encoder: convolution, remember, shrink\n        f = filters * 2**i   # 2 × more maps on each level\n        x = layers.Conv2D(f, 3, padding=\"same\", activation=\"relu\")(x)\n        saved.append(x)\n        x = layers.MaxPooling2D(2)(x)\n    f = filters * 2**depth   # bottom of the letter U\n    x = layers.Conv2D(f, 3, padding=\"same\", activation=\"relu\")(x)\n    for i in reversed(range(depth)):   # decoder: enlarge, attach the bridge\n        x = layers.UpSampling2D(2)(x)\n        if bridges:\n            x = layers.Concatenate()([x, saved[i]])\n        f = filters * 2**i\n        x = layers.Conv2D(f, 3, padding=\"same\", activation=\"relu\")(x)\n    outputs = layers.Conv2D(num_classes, 1, activation=\"sigmoid\")(x)\n    return keras.Model(inputs=inputs, outputs=outputs)\n\n\nmodel = unet(input_shape=(8, 8, 1), depth=2, filters=16, bridges=True)\nmodel.compile(\n    optimizer=\"adam\",\n    loss=\"binary_crossentropy\",\n    metrics=[\"accuracy\"],\n)\nmodel.fit(X_train, y_train, epochs=30, verbose=0)\n\np = model.predict(X_test, verbose=0) > 0.5\niou = (p & (y_test > 0.5)).sum() / (p | (y_test > 0.5)).sum()\nprint(f\"weights: {model.count_params()}   stroke IoU (test): {iou:.3f}\")",
   "wynik": "weights: 57921   stroke IoU (test): 0.752"
  },
  {
   "nazwa": "Face recognition",
   "rodzaj": "photo → who is it?",
   "znaczki": [
    null,
    "faces"
   ],
   "lead": "Two steps: first find the face in the photo, then turn it into a list of numbers. Two faces of the same person give similar numbers.",
   "doCzego": "It unlocks a phone with a face, groups photos by person, counts people in front of a camera. <b>Detection</b> says where the face is, <b>recognition</b> — whose face it is. You add a new person without training: you save their vector. {{pojecie-rozpoznawanie-twarzy|face recognition}} {{pojecie-embedding|embedding}}",
   "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><g transform=\"rotate(-18 40 62)\"><ellipse cx=\"40\" cy=\"62\" rx=\"20\" ry=\"25\" fill=\"#f3d48a\"/><circle cx=\"32\" cy=\"56\" r=\"2.8\" fill=\"#2e2f37\"/><circle cx=\"48\" cy=\"56\" r=\"2.8\" fill=\"#2e2f37\"/><path d=\"M32 72 Q40 78 48 72\" stroke=\"#2e2f37\" stroke-width=\"1.6\" fill=\"none\"/></g><rect x=\"14\" y=\"31\" width=\"52\" height=\"62\" fill=\"none\" stroke=\"#c62f22\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><ellipse cx=\"115\" cy=\"62\" rx=\"20\" ry=\"25\" fill=\"#f3d48a\"/><circle cx=\"107\" cy=\"56\" r=\"2.8\" fill=\"#2e2f37\"/><circle cx=\"123\" cy=\"56\" r=\"2.8\" fill=\"#2e2f37\"/><path d=\"M107 72 Q115 78 123 72\" stroke=\"#2e2f37\" stroke-width=\"1.6\" fill=\"none\"/><line x1=\"100\" y1=\"56\" x2=\"130\" y2=\"56\" stroke=\"#3d6a8a\" stroke-width=\"1\" stroke-dasharray=\"2 2\"/><rect x=\"170\" y=\"57.2\" width=\"10\" height=\"34.8\" fill=\"#3d6a8a\"/><rect x=\"183\" y=\"68.6\" width=\"10\" height=\"23.4\" fill=\"#3d6a8a\"/><rect x=\"196\" y=\"62.6\" width=\"10\" height=\"29.4\" fill=\"#3d6a8a\"/><rect x=\"209\" y=\"63.8\" width=\"10\" height=\"28.2\" fill=\"#3d6a8a\"/><line x1=\"166\" y1=\"92\" x2=\"222\" y2=\"92\" stroke=\"#5b5346\" stroke-width=\"1\"/><rect x=\"248\" y=\"40\" width=\"74\" height=\"44\" rx=\"5\" fill=\"#3f7a52\"/><text x=\"285\" y=\"58\" font-size=\"10\" fill=\"#fff\" text-anchor=\"middle\" font-family=\"monospace\">0.99 &gt; 0.7</text><text x=\"285\" y=\"74\" font-size=\"9.5\" fill=\"#fff\" text-anchor=\"middle\">same person</text><line x1=\"70\" y1=\"62\" x2=\"86\" y2=\"62\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><polygon points=\"86,58 92,62 86,66\" fill=\"#8a6d2f\"/><line x1=\"140\" y1=\"62\" x2=\"158\" y2=\"62\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><polygon points=\"158,58 164,62 158,66\" fill=\"#8a6d2f\"/><line x1=\"226\" y1=\"62\" x2=\"240\" y2=\"62\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><polygon points=\"240,58 246,62 240,66\" fill=\"#8a6d2f\"/><text x=\"40\" y=\"122\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">1 · find</text><text x=\"115\" y=\"122\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">2 · align</text><text x=\"194\" y=\"122\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">3 · vector</text><text x=\"285\" y=\"122\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">4 · compare</text></svg>",
    "leg": "A detector (Haar, MTCNN, RetinaFace) finds the face and the eye points. The face is rotated so the eyes lie level. A network (FaceNet, ArcFace) turns it into a vector. At the end: cosine similarity and a threshold. {{metoda-ml-mtcnn|MTCNN}} {{metoda-ml-cosine-similarity|cosine similarity}}"
   },
   "kiedy": {
    "tak": "you want to check whether two photos show the same person; you have a database of known people and add new ones without training; you count or blur faces in photos.",
    "nie": "you do not have people's consent to collect their faces — it is biometric data (GDPR, AI Act); you are looking for ordinary objects — take detection; you cannot check the model separately for different groups of people."
   },
   "pokretla": {
    "tytul": "4 · CONTROLS (THE 2–3 MOST IMPORTANT)",
    "lista": [
     "similarity threshold — from when two vectors are “the same person”. FaceNet: similarity above about 0.7; ArcFace in deepface: distance below 0.68 ({{sp-distance-metric|distance_metric}}).",
     "{{sp-minneighbors|minNeighbors}} (Haar), {{sp-thresholds|thresholds}} (MTCNN), {{sp-min-detection-confidence|min_detection_confidence}} (MediaPipe) — how sure the detector must be. Haar with minNeighbors=1 gave 2 boxes (one false), with 5 — one.",
     "{{sp-model-name|model_name}} — which network makes the vector: VGG-Face (4096 numbers), Facenet (128), Facenet512 (512), ArcFace (512, the standard today). Each has its own threshold."
    ]
   },
   "suwak": {
    "etyk": "TURN IT: similarity threshold → WHO GETS IN (REAL RESULTS, VECTORS FROM THE ENTRY)",
    "leg": "The same example as in the entry {{metoda-ml-facenet|FaceNet}}: Anna's saved vector compared with a second photo of Anna and with a photo of Bella (vectors of 4 numbers instead of 512, length 1). The similarities were computed by the code from the entry (numpy). The third bar is the threshold. Bars from 0 to 1.",
    "par": [
     {
      "n": "threshold",
      "w": [
       "0.4",
       "0.7",
       "0.9",
       "0.995"
      ],
      "pod": "(similarity from which “it is the same person”)"
     }
    ],
    "miary": [
     {
      "n": "Anna 2"
     },
     {
      "n": "Bella"
     },
     {
      "n": "threshold"
     }
    ],
    "info": [
     "Anna 2 (the same person)",
     "Bella (another person)"
    ],
    "w": [
     {
      "i": [
       "same person ✓",
       "same person ✗ (mistake)"
      ],
      "c": "Threshold too low: Bella has similarity 0.500 and passes too. The system would let a stranger in — the worst mistake when unlocking a phone."
     },
     {
      "i": [
       "same person ✓",
       "someone else ✓"
      ],
      "c": "The setting from the entry: threshold 0.7. Anna 2 (0.990) passes, Bella (0.500) does not. Both decisions are right."
     },
     {
      "i": [
       "same person ✓",
       "someone else ✓"
      ],
      "c": "A threshold of 0.9 still separates both pairs. Here there is a big gap between 0.500 and 0.990 — on real photos it is often much smaller."
     },
     {
      "i": [
       "someone else ✗ (mistake)",
       "someone else ✓"
      ],
      "c": "Threshold too high: even Anna 2 (0.990) does not pass. The phone will not let its owner in."
     }
    ]
   },
   "czytanie": "The detector returns a <b>box</b> and a <b>confidence</b>, often also the points of the eyes, nose and mouth. Mind the format: Haar and MediaPipe give [x, y, w, h], MTCNN and RetinaFace [x1, y1, x2, y2].<br>The recognition network returns a <b>vector</b>: FaceNet and ArcFace 512 numbers, VGG-Face 4096.<br>Decision = similarity and a threshold. deepface reports a <b>distance</b> = 1 − similarity: 0.312 at threshold 0.68 → the same person. {{metoda-ml-arcface|ArcFace}}",
   "pulapki": [
    "<b>Wrong threshold.</b> At a threshold of 0.4 a stranger gets in (similarity 0.500). At 0.995 the owner does not get in (0.990). You choose the threshold on real pairs of photos, separately for each model.",
    "<b>Too few “neighbours” in Haar.</b> minNeighbors=1 gave 2 boxes on the astronaut photo, one of them false. minNeighbors=5 — one, the real one. {{metoda-ml-haar-cascade|Haar Cascades}}",
    "<b>A box [x, y, w, h] treated as [x1, y1, x2, y2].</b> Haar and MediaPipe write a corner and a size. Without converting, a good box gets IoU 0.47 instead of 0.78. Convert: x2 = x + w, y2 = y + h.",
    "<b>A tilted face.</b> The eyes from RetinaFace lie at the points (257, 209) and (374, 251): the face is tilted by 19.7°. Before recognition rotate it so the eyes lie level. {{metoda-ml-retinaface|RetinaFace}}"
   ],
   "potem": [
    "<b>How often is it wrong?</b> On many pairs of photos count two errors: a stranger let in and the owner rejected. The threshold depends on their cost. {{pojecie-macierz-pomylek|confusion matrix}}",
    "<b>Does it work the same for everyone?</b> A face is biometric data. Check the model on a diverse dataset and report results separately for groups of people. {{pojecie-rozpoznawanie-twarzy|face recognition and ethics}}",
    "<b>A large database of people?</b> Instead of comparing with everyone one by one, look for the nearest vector: DeepFace.find or NearestNeighbors. {{metoda-ml-vggface|DeepFace.represent}}",
    "<b>Better vectors?</b> Replace FaceNet with {{metoda-ml-arcface|ArcFace}} — trained with an angle margin, it pushes different people further apart."
   ],
   "hasla": [
    [
     null,
     null,
     "fast face detection without a network (OpenCV)"
    ],
    [
     null,
     null,
     "face + 5 points, a cut-out face 160 × 160 for FaceNet"
    ],
    [
     null,
     null,
     "the most accurate face detector (box + 5 points)"
    ],
    [
     null,
     null,
     "a very light live detector for camera and phone"
    ],
    [
     null,
     null,
     "face → vector of 512 numbers, comparison with a threshold"
    ],
    [
     null,
     null,
     "is it the same person? (DeepFace.verify) — the standard today"
    ],
    [
     null,
     null,
     "face vectors in one line (DeepFace.represent)"
    ],
    [
     null,
     null,
     "how much to shrink the photo in Haar (Parameter dictionary)"
    ],
    [
     null,
     null,
     "how many hits next to each other make a face, Haar (Parameter dictionary)"
    ],
    [
     null,
     null,
     "the smallest face searched for, Haar (Parameter dictionary)"
    ],
    [
     null,
     null,
     "three confidence thresholds of MTCNN (Parameter dictionary)"
    ],
    [
     null,
     null,
     "the smallest face searched for, MTCNN (Parameter dictionary)"
    ],
    [
     null,
     null,
     "all faces or one, MTCNN (Parameter dictionary)"
    ],
    [
     null,
     null,
     "confidence threshold of MediaPipe (Parameter dictionary)"
    ],
    [
     null,
     null,
     "face vector or chances of people, FaceNet (Parameter dictionary)"
    ],
    [
     null,
     null,
     "which network makes the vector in deepface (Parameter dictionary)"
    ],
    [
     null,
     null,
     "how to compute the distance of vectors in deepface (Parameter dictionary)"
    ]
   ],
   "porownaj": {
    "etyk": "8 · COMPARE (DATA FROM THE ENTRIES)",
    "kol": [
     null,
     "step",
     "what it returns",
     "size",
     "when to pick it"
    ],
    "wiersze": [
     [
      null,
      "detection",
      "box [x, y, w, h]",
      "no network, an .xml file",
      "no GPU, faces from the front"
     ],
     [
      null,
      "detection",
      "box + 5 points, face 160 × 160",
      "3 small networks",
      "preparing faces for FaceNet"
     ],
     [
      null,
      "detection",
      "box + 5 points",
      "weights about 120 MB",
      "crowd, profile, face masks"
     ],
     [
      null,
      "detection",
      "box [x, y, w, h] + 6 points",
      "about 230 KB",
      "live camera, phone"
     ],
     [
      null,
      "recognition",
      "vector of 512 numbers",
      "23.5 mln weights",
      "PyTorch, together with MTCNN"
     ],
     [
      null,
      "recognition",
      "vector of 512 numbers, threshold 0.68",
      "weights about 130 MB",
      "best accuracy — the standard today"
     ],
     [
      null,
      "recognition",
      "vector of 4096 numbers",
      "weights about 580 MB",
      "default in deepface, older"
     ]
    ],
    "linki": "{{w:karta/detekcja|card: Object detection}} {{w:karta/cnn|card: Convolutional network}} {{metoda-ml-facenet|Lexicon: FaceNet}} {{pojecie-rozpoznawanie-twarzy|face recognition}} {{pojecie-embedding|embedding}}"
   },
   "kod": "import numpy as np\n\n# face vectors (here 4 numbers instead of 512), length 1\nanna_1 = np.array([0.5, 0.5, 0.5, 0.5])\nanna_2 = np.array([0.6, 0.4, 0.5, 0.48])\nbella = np.array([0.1, 0.9, -0.3, 0.3])\nanna_2 = anna_2 / np.linalg.norm(anna_2)\nbella = bella / np.linalg.norm(bella)\n\n# cosine similarity = sum of products (vectors of length 1)\nfor name, v in [(\"anna_2\", anna_2), (\"bella\", bella)]:\n    s = float(anna_1 @ v)\n    print(name, round(s, 3), \"→ same person\" if s > 0.7 else \"→ someone else\")",
   "wynik": "anna_2 0.99 → same person\nbella 0.5 → someone else"
  },
  {
   "nazwa": "Generative networks (GAN)",
   "rodzaj": "noise → new image",
   "znaczki": [
    null,
    "creating images"
   ],
   "lead": "Two networks play against each other like a forger and a police officer. The generator makes fakes from random numbers, the discriminator guesses what is real. Both get better every round.",
   "doCzego": "<b>Creates new examples</b> similar to real ones: faces of people who do not exist ({{metoda-ml-stylegan|StyleGAN}}), or a sharp enlargement of a small photo ({{metoda-ml-esrgan|ESRGAN}}). It does not say what is in a picture — it draws something new. {{metoda-ml-gan|GAN}} {{pojecie-zastosowania-cnn|uses of CNNs}}",
   "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><rect x=\"8\" y=\"84\" width=\"34\" height=\"34\" rx=\"4\" fill=\"#e8dfc6\"/><circle cx=\"16\" cy=\"92\" r=\"2.5\" fill=\"#5b5346\"/><circle cx=\"31\" cy=\"95\" r=\"2.5\" fill=\"#5b5346\"/><circle cx=\"24\" cy=\"102\" r=\"2.5\" fill=\"#5b5346\"/><circle cx=\"15\" cy=\"110\" r=\"2.5\" fill=\"#5b5346\"/><circle cx=\"34\" cy=\"110\" r=\"2.5\" fill=\"#5b5346\"/><text x=\"25\" y=\"78\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">noise</text><line x1=\"44\" y1=\"101\" x2=\"58\" y2=\"101\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><polygon points=\"58,97 65,101 58,105\" fill=\"#8a6d2f\"/><rect x=\"67\" y=\"84\" width=\"40\" height=\"34\" rx=\"5\" fill=\"#2e2f37\"/><text x=\"87\" y=\"106\" font-size=\"12\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">G</text><line x1=\"109\" y1=\"101\" x2=\"123\" y2=\"101\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><polygon points=\"123,97 130,101 123,105\" fill=\"#8a6d2f\"/><rect x=\"132\" y=\"86\" width=\"30\" height=\"30\" rx=\"3\" fill=\"#c9b88a\"/><text x=\"147\" y=\"80\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">fake</text><rect x=\"132\" y=\"22\" width=\"30\" height=\"30\" rx=\"3\" fill=\"#3d6a8a\"/><text x=\"147\" y=\"16\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">real</text><line x1=\"164\" y1=\"40\" x2=\"192\" y2=\"60\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><polygon points=\"189,55 197,63 186,62\" fill=\"#8a6d2f\"/><line x1=\"164\" y1=\"100\" x2=\"192\" y2=\"84\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><polygon points=\"186,82 197,81 190,89\" fill=\"#8a6d2f\"/><rect x=\"198\" y=\"54\" width=\"40\" height=\"36\" rx=\"5\" fill=\"#2e2f37\"/><text x=\"218\" y=\"77\" font-size=\"12\" fill=\"#f3d48a\" text-anchor=\"middle\" font-family=\"monospace\">D</text><line x1=\"240\" y1=\"72\" x2=\"254\" y2=\"72\" stroke=\"#8a6d2f\" stroke-width=\"1.5\"/><polygon points=\"254,68 261,72 254,76\" fill=\"#8a6d2f\"/><rect x=\"263\" y=\"56\" width=\"60\" height=\"32\" rx=\"5\" fill=\"#3f7a52\"/><text x=\"293\" y=\"76\" font-size=\"10.5\" fill=\"#fff\" text-anchor=\"middle\">0 … 1</text><text x=\"293\" y=\"49\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">real?</text><text x=\"293\" y=\"102\" font-size=\"9\" fill=\"#8a6d2f\" text-anchor=\"middle\">end of game: 0.5</text><path d=\"M218,92 L218,128 L87,128 L87,122\" fill=\"none\" stroke=\"#c62f22\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/><polygon points=\"83,124 87,118 91,124\" fill=\"#c62f22\"/><text x=\"152\" y=\"138\" font-size=\"9\" fill=\"#c62f22\" text-anchor=\"middle\">G learns to fool D</text></svg>",
    "leg": "The generator (G) turns noise into a fake. The discriminator (D) is an ordinary 0/1 classifier: “real or fake?”. They take turns learning. End of the game: D says 0.5 about everything, because it can no longer tell them apart. {{metoda-ml-uczenie-sieci-2|binary cross-entropy}}"
   },
   "kiedy": {
    "tak": "you want new images similar to the ones you have; you want to enlarge photos sharply; there is a ready-made generator for your kind of images (faces, photos); you have a graphics card.",
    "nie": "you want to recognise what is in a picture — an ordinary CNN does that; real details matter (evidence, a medical scan) — a GAN draws them in; few photos and no ready-made model."
   },
   "pokretla": {
    "tytul": "4 · CONTROLS (THE 2–3 MOST IMPORTANT)",
    "lista": [
     "{{sp-latent-dim|latent_dim}} — how many random numbers the generator gets. These are its “knobs” for drawing: StyleGAN has 512 of them, the simple example in the entry — 8.",
     "{{sp-lr|lr}} and {{sp-betas|betas}} in Adam — GAN training easily falls apart. The DCGAN classic: <code>lr=0.0002</code>, <code>betas=(0.5, 0.999)</code>, and LeakyReLU in the discriminator. {{metoda-ml-gan|GAN}}",
     "{{sp-truncation-psi|truncation_psi}} (StyleGAN) — how much of its “own” style remains: 1 = full variety, 0.7 = nice and typical faces, 0 = always the same average face. {{metoda-ml-stylegan|StyleGAN}}"
    ]
   },
   "suwak": {
    "etyk": "TURN IT: WHAT THE DISCRIMINATOR SAYS → LOSS D AND LOSS G (COMPUTED WITH THE BCE FORMULA)",
    "leg": "Loss D = −ln D(real) − ln(1 − D(fake)). Loss G = −ln D(fake). These are the formulas from the entry {{metoda-ml-gan|GAN}}; NumPy computed every cell. No real network — just the arithmetic of the game. Bars: loss D from 0 to 2.5, loss G from 0 to 5.",
    "par": [
     {
      "n": "D(real)",
      "w": [
       "0.99",
       "0.9",
       "0.7",
       "0.5"
      ],
      "pod": "(chance of “real” for a real example)"
     },
     {
      "n": "D(fake)",
      "w": [
       "0.01",
       "0.2",
       "0.5",
       "0.8"
      ],
      "pod": "(chance of “real” for a fake)"
     }
    ],
    "miary": [
     {
      "n": "loss D"
     },
     {
      "n": "loss G"
     }
    ],
    "w": {
     "0.0": {
      "c": "D wins completely: it tells them apart almost without mistakes. Loss D is 0.020, and loss G is 4.605 — the fakes are still very weak. This is how training starts."
     },
     "0.1": {
      "c": "D is sure about the real ones and gives the fake 0.2. Loss G 1.609 — the generator gets a clear signal that it is still being caught."
     },
     "0.2": {
      "c": "The fake gets 0.5 — D no longer knows whether it is real. Loss G drops to 0.693, that is ln 2."
     },
     "0.3": {
      "c": "D takes the fake for real (0.8). Loss G is only 0.223, and loss D rises to 1.619. Now it is the discriminator that has to improve."
     },
     "1.0": {
      "c": "The fake gets 0.01: D catches it easily. A low loss D (0.115) is a bad sign for the game — the generator is far behind."
     },
     "1.1": {
      "c": "The example from the entry: D gives 0.9 to the real one and 0.2 to the fake. Loss D 0.329, loss G 1.609. For now the discriminator wins."
     },
     "1.2": {
      "c": "The fake is already at 0.5: loss G 0.693. Loss D 0.799 — D is right only thanks to the real examples."
     },
     "1.3": {
      "c": "D gives the fake 0.8, almost as much as the real one (0.9). Loss D rises to 1.715, and loss G drops to 0.223 — the generator wins this round."
     },
     "2.0": {
      "c": "D is unsure about real ones (0.7), but catches the fake (0.01). Loss G 4.605 — for the generator this is still a clear defeat."
     },
     "2.1": {
      "c": "Loss D 0.580, loss G 1.609. Both networks are still learning, D has the upper hand."
     },
     "2.2": {
      "c": "Loss D 1.050, loss G 0.693. The generator is already close to its goal, D is losing confidence."
     },
     "2.3": {
      "c": "D gives the fake more (0.8) than the real one (0.7). Loss D 1.966 — the discriminator is fooled."
     },
     "3.0": {
      "c": "D guesses blindly about real ones (0.5), but catches the fake. Loss G 4.605 — the generator cannot do anything yet."
     },
     "3.1": {
      "c": "Loss D 0.916, loss G 1.609. D is right only on the fakes."
     },
     "3.2": {
      "c": "End of the game: D says 0.5 about everything. Loss D = 2 · ln 2 = 1.386, loss G = ln 2 = 0.693. The network in the entry reached these numbers (1.386 and 0.697)."
     },
     "3.3": {
      "c": "The fake gets 0.8, the real one only 0.5. Loss D 2.303 — the highest in the grid. G wins for a moment, D has to catch up."
     }
    }
   },
   "czytanie": "A GAN loss does not drop to zero as in an ordinary network. In the entry {{metoda-ml-gan|GAN}} loss D goes 1.433 → 1.393 → 1.386, and loss G 0.594 → 0.688 → 0.697.<br>Both settle at 1.386 and 0.693 — the discriminator guesses blindly. The generator has learned the line y = 2x: new points have y / x from 1.95 to 2.06.<br>StyleGAN returns an image of shape (1, 3, 1024, 1024), pixels from −1 to 1. To save it, convert: <code>(image + 1) * 127.5</code>. {{metoda-ml-stylegan|StyleGAN}}",
   "pulapki": [
    "<b>A low loss D is not a success.</b> Loss D 0.020 means: the discriminator catches every fake, and the generator is losing (loss G 4.605). A good game ends at 1.386 and 0.693.",
    "<b>Waiting for the loss to drop to zero.</b> In a GAN the losses stay put or rise, although the fakes keep getting better: loss G 0.594 → 0.697. Judge the generated examples, not the loss alone. {{metoda-ml-gan|GAN}}",
    "<b>truncation_psi = 0.</b> The style is pulled all the way to the average: 0% of its own style remains, so every time you get the same “average face”. At 0.7, 70% remains. {{sp-truncation-psi|truncation_psi}}",
    "<b>An enlargement as evidence.</b> ESRGAN draws in details that were not in the small photo: grass, hair, letters. It looks sharp, but it is guessing, not reading. {{metoda-ml-esrgan|ESRGAN}}"
   ],
   "potem": [
    "<b>Are the fakes different?</b> Generate a few dozen examples and look at them together. When they are almost the same, that is <b>mode collapse</b> — the generator draws one thing over and over. {{metoda-ml-gan|GAN}}",
    "<b>Does D win too easily?</b> Plot both losses per step. When loss D drops almost to zero, check {{sp-lr|lr}} and {{sp-betas|betas}} of both networks.",
    "<b>Is a ready-made model enough?</b> For faces there is a trained {{metoda-ml-stylegan|StyleGAN}}, for enlarging — {{metoda-ml-esrgan|Real-ESRGAN}}. Training a GAN from scratch takes long and needs a graphics card.",
    "<b>Would a simpler network do?</b> To squeeze and rebuild data an {{w:karta/autoenkoder|autoencoder}} is enough. How a network enlarges an image: {{metoda-ml-conv2d-transpose|Conv2DTranspose}}, {{metoda-ml-pixel-shuffle|PixelShuffle}}."
   ],
   "hasla": [
    [
     null,
     null,
     "generator and discriminator — two networks learn from each other"
    ],
    [
     null,
     null,
     "faces of people who do not exist; style and truncation_psi"
    ],
    [
     null,
     null,
     "enlarging photos 4 times without blur"
    ],
    [
     null,
     null,
     "variety versus typical faces (Parameter dictionary)"
    ],
    [
     null,
     null,
     "enlarging a photo in pieces (Parameter dictionary)"
    ]
   ],
   "porownaj": {
    "etyk": "8 · COMPARE WITH (NUMBERS FROM THE ENTRIES)",
    "kol": [
     null,
     "input → output",
     "what you get",
     "what it means"
    ],
    "wiersze": [
     [
      "GAN (example from the entry)",
      "8 random numbers → point (x, y)",
      "y / x from 1.95 to 2.06 (goal: 2)",
      "the generator learned the line without seeing the formula"
     ],
     [
      null,
      "512 numbers → image 1024 × 1024",
      "the face of a person who does not exist",
      "the style controls every floor of the drawing"
     ],
     [
      null,
      "photo 160 × 120 → 640 × 480",
      "a photo 4 times bigger and sharp",
      "the details are drawn in, not read"
     ],
     [
      "Autoencoder",
      "row → the same row",
      "reconstruction error",
      "does not create new examples — looks for unusual ones"
     ]
    ],
    "linki": "{{w:karta/autoenkoder|card: Autoencoder}} {{w:karta/cnn|card: Convolutional network}} {{metoda-ml-gan|Lexicon: GAN}} {{metoda-ml-nn-bceloss|nn.BCELoss}} {{metoda-ml-conv2d-transpose|Conv2DTranspose}} {{pojecie-transfer-stylu|style transfer}}"
   },
   "kod": "import numpy as np\n\n# the discriminator rates: a real example 0.9, a fake 0.2\nd_real, d_fake = 0.9, 0.2\n# loss D: the real one should be 1, the fake 0\nprint(\"loss D:\", round(-np.log(d_real) - np.log(1 - d_fake), 3))\n# loss G: the generator wants the fake to get 1\nprint(\"loss G:\", round(-np.log(d_fake), 3))\n# end of the game: the discriminator says 0.5 about everything\nprint(\"balance D:\", round(-2 * np.log(0.5), 3), \"| G:\", round(-np.log(0.5), 3))",
   "wynik": "loss D: 0.329\nloss G: 1.609\nbalance D: 1.386 | G: 0.693"
  },
  {
   "nazwa": "Word vectors (Word2Vec, FastText, GloVe)",
   "rodzaj": "word → vector of numbers",
   "znaczki": [
    null,
    "texts"
   ],
   "lead": "Every word gets a list of numbers — its “address” on a map of meanings. Words that stand in similar places in sentences land close to each other.",
   "doCzego": "Turns <b>words into numbers</b> so that similar words get similar numbers. It lets you look for similar words, compute analogies and give a network a better start than bare word numbers. {{pojecie-embedding|embedding}} {{pojecie-hipoteza-dystrybucyjna|you know a word by its neighbours}}",
   "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><line x1=\"16\" y1=\"128\" x2=\"200\" y2=\"128\" stroke=\"#c9b88a\"/><line x1=\"16\" y1=\"128\" x2=\"16\" y2=\"8\" stroke=\"#c9b88a\"/><line x1=\"55\" y1=\"46\" x2=\"55\" y2=\"94\" stroke=\"#8a6d2f\" stroke-dasharray=\"3 3\"/><line x1=\"155\" y1=\"46\" x2=\"155\" y2=\"94\" stroke=\"#8a6d2f\" stroke-dasharray=\"3 3\"/><line x1=\"61\" y1=\"40\" x2=\"141\" y2=\"40\" stroke=\"#3f7a52\" stroke-width=\"2\"/><polygon points=\"141,36 148,40 141,44\" fill=\"#3f7a52\"/><line x1=\"61\" y1=\"100\" x2=\"141\" y2=\"100\" stroke=\"#3f7a52\" stroke-width=\"2\"/><polygon points=\"141,96 148,100 141,104\" fill=\"#3f7a52\"/><circle cx=\"55\" cy=\"40\" r=\"5\" fill=\"#3d6a8a\"/><circle cx=\"155\" cy=\"40\" r=\"5\" fill=\"#c62f22\"/><circle cx=\"55\" cy=\"100\" r=\"5\" fill=\"#3d6a8a\"/><circle cx=\"155\" cy=\"100\" r=\"5\" fill=\"#c62f22\"/><text x=\"55\" y=\"28\" font-size=\"10.5\" fill=\"#2e2f37\" text-anchor=\"middle\">king</text><text x=\"155\" y=\"28\" font-size=\"10.5\" fill=\"#2e2f37\" text-anchor=\"middle\">queen</text><text x=\"55\" y=\"118\" font-size=\"10.5\" fill=\"#2e2f37\" text-anchor=\"middle\">man</text><text x=\"155\" y=\"118\" font-size=\"10.5\" fill=\"#2e2f37\" text-anchor=\"middle\">woman</text><text x=\"262\" y=\"30\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">the same arrow</text><text x=\"262\" y=\"44\" font-size=\"9.5\" fill=\"#5b5346\" text-anchor=\"middle\">= the same change of meaning</text><text x=\"262\" y=\"80\" font-size=\"10\" fill=\"#3f7a52\" text-anchor=\"middle\" font-family=\"monospace\">king − man</text><text x=\"262\" y=\"94\" font-size=\"10\" fill=\"#3f7a52\" text-anchor=\"middle\" font-family=\"monospace\">+ woman</text><text x=\"262\" y=\"108\" font-size=\"10\" fill=\"#3f7a52\" text-anchor=\"middle\" font-family=\"monospace\">≈ queen</text></svg>",
    "leg": "Every word is a point (really it has 50–300 numbers, here 2). The arrow man → woman has the same direction as king → queen. Hence king − man + woman ≈ queen. Similarity is the cosine of the angle: 1 = the same direction. {{metoda-ml-cosine-similarity|cosine_similarity}}"
   },
   "kiedy": {
    "tak": "you want to know which words are similar; you have many sentences from your field or ready-made vectors for your language; you need simple features from text for a model.",
    "nie": "a word has several meanings and the sentence matters — one vector mixes the meanings, BERT is better; you have only a few hundred sentences — the vectors come out random; counting words is enough — then TF-IDF."
   },
   "pokretla": {
    "tytul": "4 · CONTROLS (THE 2–3 MOST IMPORTANT)",
    "lista": [
     "{{sp-vector-size|vector_size}} — how many numbers a word vector has (100 by default). On small sets 10–50; ready-made GloVe vectors have from 50 to 300.",
     "{{sp-sg|sg}} — the way of learning: CBOW (0) guesses a word from its neighbours, Skip-gram (1) — the neighbours from the word. {{sp-window|window}} — how many words on each side count as neighbours. {{pojecie-cbow-skip-gram|CBOW and Skip-gram}}",
     "{{sp-epochs|epochs}} and {{sp-min-count|min_count}} — how many passes over the sentences and how rare words to skip. On a small set 5 epochs are too few (slider below)."
    ]
   },
   "suwak": {
    "etyk": "TURN IT: epochs × sg → DO THE VECTORS TELL WORDS APART (REAL RESULTS, 2000 SENTENCES)",
    "leg": "The same sentences and the same model as in the entry {{metoda-ml-word2vec|Word2Vec}}: 2000 sentences like “king he adult castle”, vector_size=50, window=3, seed=42, workers=1. gensim 4.4.0 computed every cell. “queen” differs from “king” in one feature, “girl” — in all three. Bars from −0.2 to 1.",
    "par": [
     {
      "pod": "(how many passes over the sentences)"
     }
    ],
    "miary": [
     {
      "n": "king ~ queen"
     },
     {
      "n": "king ~ girl"
     }
    ],
    "info": [
     "king − man + woman",
     "nearest word to “king”"
    ],
    "wektor": {
     "n": "SIMILARITY OF “KING” TO EACH PERSON (COSINE)",
     "et": [
      "queen",
      "prince",
      "princess",
      "man",
      "woman",
      "boy",
      "girl"
     ]
    },
    "w": {
     "0.0": {
      "i": [
       "girl",
       "man (0.36)"
      ],
      "c": "After 1 pass the vectors are almost random: king ~ queen 0.23, king ~ girl 0.00. The analogy gives “girl” — it makes no sense."
     },
     "0.1": {
      "i": [
       "girl",
       "man (0.34)"
      ],
      "c": "CBOW after 1 pass: the same, 0.23 and −0.01. The word nearest to the king is “man”, but only 0.34."
     },
     "1.0": {
      "i": [
       "house",
       "castle (0.95)"
      ],
      "c": "5 passes: all people have from 0.85 to 0.95 with the king. The vectors have bunched into one heap. The analogy gives “house”, and the word nearest to the king is “castle”."
     },
     "1.1": {
      "i": [
       "house",
       "adult (0.94)"
      ],
      "c": "CBOW, 5 passes: also one heap (from 0.79 to 0.93). The analogy gives “house” — the model cannot tell anything apart yet."
     },
     "2.0": {
      "i": [
       "queen",
       "queen (0.97)"
      ],
      "c": "20 passes: the analogy already works (queen), but “girl” has as much as 0.91 with the king. The directions are good, the distances not yet."
     },
     "2.1": {
      "i": [
       "queen",
       "queen (0.97)"
      ],
      "c": "CBOW, 20 passes: queen 0.97, girl 0.90. The analogy hits, but the words are still squeezed into one place."
     },
     "3.0": {
      "i": [
       "queen",
       "queen (0.72)"
      ],
      "c": "The setting from the entry: queen 0.72, girl 0.07. The fewer shared features, the lower the similarity: prince 0.70, woman 0.38. Analogy: queen."
     },
     "3.1": {
      "i": [
       "queen",
       "queen (0.65)"
      ],
      "c": "CBOW, 100 passes: queen 0.65, girl −0.13. It also separates the words well and gets the analogy right."
     }
    }
   },
   "czytanie": "<code>model.wv[\"king\"]</code> is a vector of 50 numbers; the first three are 0.61 0.49 0.34. The numbers alone say nothing — the distances matter.<br><code>most_similar(\"king\", topn=3)</code> gives: queen 0.72, prince 0.70, man 0.67. This is the cosine: 1 = the same direction, 0 = unrelated. {{sp-topn|topn}}<br>The analogy <code>most_similar(positive=[\"king\", \"woman\"], negative=[\"man\"])</code> gives “queen”. GloVe from Wikipedia: king − man + woman = queen. {{sp-negative|negative}} {{metoda-ml-glove|GloVe}}",
   "pulapki": [
    "<b>Too few epochs on a small set.</b> With epochs=5 all people have about 0.9 with the king, and the analogy gives “house”. Small set = more epochs; on millions of sentences the default 5 is enough. {{sp-epochs|epochs}}",
    "<b>A word outside the vocabulary.</b> Word2Vec gives a KeyError for “emperor” (cesarz) — it knows only the words from its sentences. FastText builds a vector from pieces: an unseen word for “little princess” → king 0.97. {{metoda-ml-fasttext|FastText}} {{sp-min-n|min_n}}",
    "<b>FastText does not report an error.</b> “emperor” (cesarz) shares no pieces with other words, so its vector means nothing: child 0.06, house 0.05. Check <code>key_to_index</code>. {{sp-max-n|max_n}}",
    "<b>Capital letters and many meanings.</b> GloVe knows only lowercase: “Paris” gives a KeyError. “python” has one vector for the snake, the comedy and the language: its neighbours are reticulated, spamalot, php. {{pojecie-embeddingi-kontekstowe|contextual embeddings}}"
   ],
   "potem": [
    "<b>Do the neighbours make sense?</b> Print <code>most_similar</code> for a few words you know well. When random words come out nearest, raise {{sp-epochs|epochs}} or add sentences.",
    "<b>What does the word map look like?</b> Flatten the vectors to 2 numbers and plot them: {{metoda-ml-kmeans-klaster-nie-jest-klasa-api-2|PCA}} or {{w:karta/tsne-umap|t-SNE and UMAP}}.",
    "<b>Do the vectors help the model?</b> Compare with simple {{metoda-ml-tfidf-vectorizer|TF-IDF}} on the same texts. You can also give the vectors to a network as the start of an {{metoda-ml-embedding|Embedding}} layer.",
    "<b>Does the word have several meanings?</b> One vector mixes them. Check vectors that depend on the sentence: {{w:karta/transformer|card: Transformer}}, {{pojecie-embeddingi-kontekstowe|contextual embeddings}}."
   ],
   "hasla": [
    [
     null,
     null,
     "word vectors from neighbours — controls sg, vector_size, epochs"
    ],
    [
     null,
     null,
     "vectors from pieces of words — also for new words"
    ],
    [
     null,
     null,
     "ready-made vectors of 400 000 English words"
    ],
    [
     null,
     null,
     "how many numbers a word vector has (Parameter dictionary)"
    ],
    [
     null,
     null,
     "CBOW or Skip-gram (Parameter dictionary)"
    ],
    [
     null,
     null,
     "the shortest word piece in FastText (Parameter dictionary)"
    ],
    [
     null,
     null,
     "the longest word piece in FastText (Parameter dictionary)"
    ],
    [
     null,
     null,
     "how many similar words to return (Parameter dictionary)"
    ],
    [
     null,
     null,
     "words subtracted in an analogy (Parameter dictionary)"
    ],
    [
     null,
     null,
     "how many threads compute; 1 = the same results (Parameter dictionary)"
    ]
   ],
   "porownaj": {
    "etyk": "8 · COMPARE WITH (THE SAME 2000 SENTENCES; GLOVE — WIKIPEDIA)",
    "kol": [
     null,
     "“king” ~ “queen”",
     "unseen word “little princess”",
     "what it means"
    ],
    "wiersze": [
     [
      "Every word a separate column (one-hot)",
      "0.00",
      "no column",
      "different words are never similar"
     ],
     [
      "Word2Vec, Skip-gram, 100 epochs",
      "0.72",
      null,
      "similar words are close, but only known words"
     ],
     [
      "Word2Vec, CBOW, 100 epochs",
      "0.65",
      null,
      "here it separates words a little less well"
     ],
     [
      "FastText (CBOW, pieces of 3–6 characters)",
      "0.83",
      "king 0.97",
      "a new word gets a vector from its pieces"
     ],
     [
      "FastText without pieces (min_n = max_n = 0)",
      "0.65",
      "all zeros",
      "like Word2Vec, but without an error — silently"
     ],
     [
      "GloVe 50, ready-made (king ~ queen)",
      "0.78",
      null,
      "400 000 English words without training"
     ]
    ],
    "linki": "{{w:karta/transformer|card: Transformer}} {{w:karta/rnn|card: Recurrent network}} {{metoda-ml-word2vec|Lexicon: Word2Vec}} {{metoda-ml-count-vectorizer|CountVectorizer}} {{metoda-ml-tfidf-vectorizer|TF-IDF}} {{metoda-ml-embedding|Embedding}} {{pojecie-subword|subword}}"
   },
   "kod": "import random\nfrom gensim.models import Word2Vec\n\n# 2000 short sentences: person + sex + age + where they live\nrandom.seed(0)\npeople = {\n    \"king\": \"he adult castle\",\n    \"queen\": \"she adult castle\",\n    \"prince\": \"he child castle\",\n    \"princess\": \"she child castle\",\n    \"man\": \"he adult house\",\n    \"woman\": \"she adult house\",\n    \"boy\": \"he child house\",\n    \"girl\": \"she child house\",\n}\nsentences = []\nfor _ in range(2000):\n    who = random.choice(list(people))\n    features = people[who].split()\n    random.shuffle(features)\n    sentences.append([who, *features])\nprint(sentences[0])\n\nmodel = Word2Vec(\n    sentences,\n    vector_size=50,\n    window=3,\n    min_count=1,\n    sg=1,\n    epochs=100,\n    seed=42,\n    workers=1,\n)\nprint(\"words:\", len(model.wv), \"| vector king:\", model.wv[\"king\"][:3].round(2))\n\n# nearest words (cosine similarity: 1 = the same direction)\nfor w, p in model.wv.most_similar(\"king\", topn=3):\n    print(f\"{w}: {p:.2f}\")\n\n# analogy: king - man + woman = ?\nresult = model.wv.most_similar(\n    positive=[\"king\", \"woman\"], negative=[\"man\"], topn=1\n)\nprint(\"king - man + woman =\", result[0][0])",
   "wynik": "['boy', 'house', 'he', 'child']\nwords: 14 | vector king: [0.61 0.49 0.34]\nqueen: 0.72\nprince: 0.70\nman: 0.67\nking - man + woman = queen"
  },
  {
   "nazwa": "Reinforcement learning (RL)",
   "rodzaj": "moves → reward",
   "znaczki": [
    "bandit · Q-learning · SARSA · DQN · PPO",
    "agent and rewards"
   ],
   "lead": "Nobody gives the correct answers. The agent tries moves itself, gets rewards or penalties and over time picks what gives the most reward in the whole game.",
   "doCzego": "<b>Teaches step-by-step decisions</b>, when every move changes the next situation: a game, a robot, setting a price, the order of recommendations. The result is not one answer but a <b>policy</b> — a rule \"in this situation do this\". {{pojecie-polityka|policy}} {{slownik-konwencje-rl|agent, state, action, reward}}",
   "jakMysli": {
    "svg": "<svg viewBox=\"0 0 330 140\" class=\"mlp-svg-mini\"><rect x=\"8\" y=\"8\" width=\"92\" height=\"40\" rx=\"6\" fill=\"#f6efdc\" stroke=\"#c9a15a\"/><text x=\"54\" y=\"33\" text-anchor=\"middle\" font-size=\"13\" fill=\"#23262f\">agent</text><rect x=\"214\" y=\"8\" width=\"108\" height=\"40\" rx=\"6\" fill=\"#f6efdc\" stroke=\"#3d6a8a\"/><text x=\"268\" y=\"33\" text-anchor=\"middle\" font-size=\"13\" fill=\"#23262f\">environment</text><line x1=\"100\" y1=\"19\" x2=\"206\" y2=\"19\" stroke=\"#3d6a8a\" stroke-width=\"2\"/><polygon points=\"214,19 205,14 205,24\" fill=\"#3d6a8a\"/><text x=\"157\" y=\"14\" text-anchor=\"middle\" font-size=\"10\" fill=\"#3d6a8a\">action a</text><line x1=\"214\" y1=\"38\" x2=\"108\" y2=\"38\" stroke=\"#3f7a52\" stroke-width=\"2\"/><polygon points=\"100,38 109,33 109,43\" fill=\"#3f7a52\"/><text x=\"157\" y=\"55\" text-anchor=\"middle\" font-size=\"10\" fill=\"#3f7a52\">state s′, reward r</text><rect x=\"14\" y=\"84\" width=\"40\" height=\"30\" fill=\"rgba(63,122,82,0.47)\" stroke=\"#d9cfbb\"/><text x=\"34\" y=\"104\" text-anchor=\"middle\" font-size=\"11\" fill=\"#23262f\">0.59</text><rect x=\"58\" y=\"84\" width=\"40\" height=\"30\" fill=\"rgba(63,122,82,0.52)\" stroke=\"#d9cfbb\"/><text x=\"78\" y=\"104\" text-anchor=\"middle\" font-size=\"11\" fill=\"#23262f\">0.66</text><rect x=\"102\" y=\"84\" width=\"40\" height=\"30\" fill=\"rgba(63,122,82,0.56)\" stroke=\"#d9cfbb\"/><text x=\"122\" y=\"104\" text-anchor=\"middle\" font-size=\"11\" fill=\"#23262f\">0.73</text><rect x=\"146\" y=\"84\" width=\"40\" height=\"30\" fill=\"rgba(63,122,82,0.61)\" stroke=\"#d9cfbb\"/><text x=\"166\" y=\"104\" text-anchor=\"middle\" font-size=\"11\" fill=\"#23262f\">0.81</text><rect x=\"190\" y=\"84\" width=\"40\" height=\"30\" fill=\"rgba(63,122,82,0.66)\" stroke=\"#d9cfbb\"/><text x=\"210\" y=\"104\" text-anchor=\"middle\" font-size=\"11\" fill=\"#23262f\">0.90</text><rect x=\"234\" y=\"84\" width=\"40\" height=\"30\" fill=\"rgba(63,122,82,0.72)\" stroke=\"#d9cfbb\"/><text x=\"254\" y=\"104\" text-anchor=\"middle\" font-size=\"11\" fill=\"#23262f\">1.00</text><rect x=\"278\" y=\"84\" width=\"40\" height=\"30\" fill=\"#f2e3b8\" stroke=\"#c9a15a\"/><text x=\"298\" y=\"105\" text-anchor=\"middle\" font-size=\"16\" fill=\"#8a6d2f\">★</text><text x=\"14\" y=\"128\" font-size=\"10\" fill=\"#6b6558\">start</text><text x=\"322\" y=\"128\" text-anchor=\"end\" font-size=\"10\" fill=\"#6b6558\">cell values on the way (γ = 0.9)</text></svg>",
    "leg": "The loop: the agent looks at the state, picks an action, and the environment returns a new state and a reward. Below, cell values from the Q-learning entry: the treasure (+1) moves back cell by cell, multiplied by γ = 0.9. The start has 0.59 = 0.9⁵. {{pojecie-funkcja-wartosci|value function}} {{pojecie-rownanie-bellmana|Bellman equation}}"
   },
   "kiedy": {
    "tak": "decisions come one after another and each changes the next situation; the reward can be calculated, but you do not know the correct answer; you can try cheaply — in a simulator or a game.",
    "nie": "you have data with a ready answer (y) — supervised learning is simpler and safer; trials are expensive or dangerous (real money, people); you cannot write the goal as a reward — the agent will learn something else."
   },
   "pokretla": {
    "tytul": "4 · KNOBS (2–3 MOST IMPORTANT)",
    "lista": [
     "{{sp-gamma|gamma}} (γ, discount) — how much a reward that comes later counts. Usually 0.9–0.99; with γ = 0 the agent sees only one move ahead (slider below). {{pojecie-dyskonto|discount}}",
     "{{sp-epsilon|epsilon}} (ε) — how often the agent moves randomly instead of taking the best known way. Usually 0.1, often decreasing over time. {{pojecie-eksploracja-eksploatacja|exploration and exploitation}}",
     "alpha (learning rate) and the number of episodes — how strongly one trial changes the table and how many games the agent plays. Too few episodes = a table of zeros. {{sp-learning-rate|learning_rate}}"
    ]
   },
   "suwak": {
    "etyk": "TURN: gamma × episodes → DOES THE ROBOT KNOW THE WAY TO THE TREASURE (REAL RESULTS, Q-LEARNING)",
    "leg": "The same code as in the {{metoda-ml-rl-q-learning|Q-learning}} entry: a 4 × 4 lake (FrozenLake without slipping), α = 0.1, ε = 0.1, ties broken at random, seed 0. NumPy computed every cell — the browser (Pyodide 0.26.4) gives the same numbers.",
    "par": [
     {
      "w": [
       null,
       "0.5",
       "0.9",
       "0.99"
      ],
      "pod": "(discount)"
     },
     {
      "n": "episodes"
     }
    ],
    "miary": [
     {
      "n": "start value"
     },
     {
      "n": "successful episodes (%)"
     }
    ],
    "info": [
     "robot without randomness",
     "first treasure"
    ],
    "wektor": {
     "n": "VALUE OF THE CELLS ON THE WAY TO THE TREASURE (BEST Q)"
    },
    "w": {
     "0.0": {
      "c": "20 episodes: the robot never found the treasure (the first time only in episode 38). The whole Q table is zeros — Q-learning starts after the first reward.",
      "i": [
       "stands by the wall",
       "not yet"
      ]
     },
     "0.1": {
      "c": "γ = 0: only the cell next to the treasure has a value (0.34), the start 0. The robot without randomness stands by the wall. Successful episodes: 4%.",
      "i": [
       "stands by the wall",
       "in episode 38"
      ]
     },
     "0.2": {
      "c": "γ = 0: only the cell next to the treasure has a value (0.65), the start 0. The robot without randomness stands by the wall. Successful episodes: 3%.",
      "i": [
       "stands by the wall",
       "in episode 38"
      ]
     },
     "0.3": {
      "c": "γ = 0: only the cell next to the treasure has a value (0.98), the start 0. The robot without randomness stands by the wall. Successful episodes: 2%.",
      "i": [
       "stands by the wall",
       "in episode 38"
      ]
     },
     "1.0": {
      "c": "20 episodes: the robot never found the treasure (the first time only in episode 38). The whole Q table is zeros — Q-learning starts after the first reward.",
      "i": [
       "stands by the wall",
       "not yet"
      ]
     },
     "1.1": {
      "c": "100 episodes: the path is already there (6 moves), but the start value is only 0.01 instead of 0.03. Successful episodes: 41%.",
      "i": [
       "to the treasure in 6 moves",
       "in episode 38"
      ]
     },
     "1.2": {
      "c": "Start value 0.03 = 0.5⁵: the value of the treasure has reached the start. Successful episodes: 90%. A treasure 6 moves away is worth little, but the path is the same.",
      "i": [
       "to the treasure in 6 moves",
       "in episode 38"
      ]
     },
     "1.3": {
      "c": "1000 episodes: the table no longer changes (start 0.03). Successful episodes: 93% — ε = 0.1 still sometimes throws the robot into a hole.",
      "i": [
       "to the treasure in 6 moves",
       "in episode 38"
      ]
     },
     "2.0": {
      "c": "20 episodes: the robot never found the treasure (the first time only in episode 38). The whole Q table is zeros — Q-learning starts after the first reward.",
      "i": [
       "stands by the wall",
       "not yet"
      ]
     },
     "2.1": {
      "c": "100 episodes: the path is already there (6 moves), but the start value is only 0.16 instead of 0.59. Successful episodes: 41%.",
      "i": [
       "to the treasure in 6 moves",
       "in episode 38"
      ]
     },
     "2.2": {
      "c": "Start value 0.59 = 0.9⁵: the value of the treasure has reached the start. Successful episodes: 90%.",
      "i": [
       "to the treasure in 6 moves",
       "in episode 38"
      ]
     },
     "2.3": {
      "c": "1000 episodes: the table no longer changes (start 0.59). Successful episodes: 95% — ε = 0.1 still sometimes throws the robot into a hole.",
      "i": [
       "to the treasure in 6 moves",
       "in episode 38"
      ]
     },
     "3.0": {
      "c": "20 episodes: the robot never found the treasure (the first time only in episode 38). The whole Q table is zeros — Q-learning starts after the first reward.",
      "i": [
       "stands by the wall",
       "not yet"
      ]
     },
     "3.1": {
      "c": "100 episodes: the path is already there (6 moves), but the start value is only 0.26 instead of 0.95. Successful episodes: 41%.",
      "i": [
       "to the treasure in 6 moves",
       "in episode 38"
      ]
     },
     "3.2": {
      "c": "Start value 0.95 = 0.99⁵: the value of the treasure has reached the start. Successful episodes: 90%.",
      "i": [
       "to the treasure in 6 moves",
       "in episode 38"
      ]
     },
     "3.3": {
      "c": "1000 episodes: the table no longer changes (start 0.95). Successful episodes: 95% — ε = 0.1 still sometimes throws the robot into a hole.",
      "i": [
       "to the treasure in 6 moves",
       "in episode 38"
      ]
     }
    }
   },
   "czytanie": "<code>Q.max(axis=1)</code> is the value of the cells: how much reward awaits if you play best from here. The start 0.59 with γ = 0.9 is 0.9⁵ — the treasure is 6 moves away.<br><code>np.argmax(Q[cell])</code> is the best move, that is the policy. \"Successful episodes\" are games that ended with the treasure — with ε = 0.1 the robot still sometimes falls into a hole (90%).<br>The start value is not the percentage of wins: with ε = 1 the table knows the way, although the robot wins 0%. {{pojecie-funkcja-wartosci|value function}}",
   "pulapki": [
    "<b>γ = 0 — the robot sees only one move ahead.</b> Only the cell next to the treasure has a value (0.65), the start has 0. Successful episodes of the last 100: 3% instead of 90%. {{sp-gamma|gamma}}",
    "<b>Too few episodes.</b> In 20 episodes the robot never found the treasure (the first time in episode 38). The whole table is zeros: without a reward there is nothing to learn from. {{pojecie-nagroda-rzadka|sparse reward}}",
    "<b>Ties and <code>np.argmax</code>.</b> At the start the table is all zeros, and <code>np.argmax</code> always picks move 0 (left, into the wall). With ε = 0.1 the robot does not find the treasure once in 300 episodes — ties must be broken at random.",
    "<b>Wins are not the same as a good table.</b> With ε = 1 the robot walks at random and wins 0%, yet the arrows of the table lead to the treasure in 6 moves (start 0.004). {{pojecie-on-off-policy|off-policy}}",
    "<b>Too big a penalty per step.</b> In value iteration with γ = 0.9, a penalty of −0.3 per move makes the robot prefer to jump into a hole rather than walk 6 moves to the treasure. {{lab:zywe/pojecie-rownanie-bellmana|compute it yourself}}"
   ],
   "sciezka": {
    "zadanieT": "one update of the Q table",
    "hasla": [
     [
      null,
      "bandit"
     ]
    ]
   },
   "potem": [
    "<b>Does the agent reach the reward at all?</b> Check in which episode it got it for the first time. If never — more episodes, a bigger ε or a denser reward. {{pojecie-nagroda-rzadka|reward shaping}}",
    "<b>Does the table know the way?</b> Let the agent go without randomness (ε = 0) and check where it gets to. Compare with the values from the {{lab:zywe/pojecie-rownanie-bellmana|Bellman equation}}.",
    "<b>A safe or the shortest way?</b> When there are risky cells on the way, compare {{metoda-ml-rl-sarsa|SARSA}} with Q-learning: SARSA takes its own random moves into account. {{pojecie-on-off-policy|on-policy and off-policy}}",
    "<b>Too many states for a table?</b> When the state is an image or several continuous numbers, a table is not enough: {{metoda-ml-rl-dqn|DQN}} or the ready {{metoda-ml-rl-sb3|stable-baselines3}} in a {{metoda-ml-rl-gymnasium|Gymnasium}} environment."
   ],
   "porownaj": {
    "etyk": "8 · COMPARE METHODS (4 × 4 LAKE, γ = 0.9, 300 EPISODES; DQN AND PPO — NO NUMBERS)",
    "kol": [
     "method",
     "what it learns",
     "start / successful episodes",
     "when"
    ],
    "wiersze": [
     [
      "Multi-armed bandit",
      "one value per action, no states",
      null,
      "one choice at a time: which page variant, which machine"
     ],
     [
      "Q-learning, ε = 0.1",
      "a Q table; target with the best move (off-policy)",
      "0.59 / 90%",
      "few states, the shortest way"
     ],
     [
      "SARSA, ε = 0.1",
      "a Q table; target with the move it will really make (on-policy)",
      "0.39 / 82%",
      "when mistakes on the way cost — a safer way"
     ],
     [
      "Q-learning, ε = 0.3",
      "the same, more randomness",
      "0.59 / 62%",
      "the same table, fewer wins"
     ],
     [
      "SARSA, ε = 0.3",
      "the same, more randomness",
      "0.23 / 61%",
      "lower values: SARSA counts its own random moves"
     ],
     [
      null,
      "a network instead of a table (replay buffer, target network)",
      null,
      "many states (an image, continuous numbers), moves from a list"
     ],
     [
      null,
      "a policy right away (a network), in small steps",
      null,
      "a ready choice for most games and robots, also continuous moves"
     ]
    ],
    "linki": "{{w:karta/mlp|card: MLP network}} {{metoda-ml-rl-q-learning|Lexicon: Q-learning}} {{slownik-konwencje-rl|RL conventions}} {{pojecie-rodzaje-uczenia|kinds of learning}} {{pojecie-replay-buffer|replay buffer}} {{pojecie-siec-docelowa|target network}} {{pojecie-rlhf|RLHF}}"
   },
   "hasla": [
    [
     null,
     "Multi-armed bandit",
     "one choice without states — ε-greedy and UCB"
    ],
    [
     null,
     null,
     "a Q table on a 4×4 board — the alpha, gamma, epsilon knobs"
    ],
    [
     null,
     null,
     "a Q table with the move the agent will really make (on-policy)"
    ],
    [
     null,
     null,
     "ready environments: env.reset() and env.step()"
    ],
    [
     null,
     null,
     "a network instead of a table: replay buffer and target network"
    ],
    [
     null,
     null,
     "ready algorithms (PPO, DQN) in a few lines"
    ]
   ],
   "kod": "import numpy as np\n\n# a 4×4 lake like FrozenLake: S start, F ice, H hole, G treasure\nlake = [\"SFFF\", \"FHFH\", \"FFFH\", \"HFFG\"]\nmoves = [(0, -1), (1, 0), (0, 1), (-1, 0)]   # left, down, right, up\n\n\ndef step(cell, move):\n    row, col = divmod(cell, 4)\n    row = min(max(row + moves[move][0], 0), 3)\n    col = min(max(col + moves[move][1], 0), 3)\n    letter = lake[row][col]\n    reward = 1.0 if letter == \"G\" else 0.0\n    return row * 4 + col, reward, letter in \"HG\"\n\n\nalpha, gamma, epsilon = 0.1, 0.9, 0.1   # learning rate, discount, curiosity\nrng = np.random.default_rng(0)\nQ = np.zeros((16, 4))   # row = cell, column = move\nwins = []\nfor episode in range(300):\n    cell = 0\n    for _ in range(50):   # move limit per episode\n        if rng.random() < epsilon:\n            move = int(rng.integers(4))   # random move: exploring\n        else:\n            best = np.flatnonzero(Q[cell] == Q[cell].max())\n            move = int(rng.choice(best))   # best known move\n        new_cell, reward, done = step(cell, move)\n        target = reward + gamma * Q[new_cell].max() * (not done)\n        Q[cell, move] += alpha * (target - Q[cell, move])\n        cell = new_cell\n        if done:\n            break\n    wins.append(reward)\n\nprint(np.round(Q.max(axis=1).reshape(4, 4), 2))   # cell values\nprint(f\"successful episodes (last 100): {np.mean(wins[-100:]):.0%}\")",
   "wynik": "[[0.59 0.22 0.   0.  ]\n [0.66 0.   0.33 0.  ]\n [0.73 0.81 0.9  0.  ]\n [0.   0.51 1.   0.  ]]\nsuccessful episodes (last 100): 90%"
  }
 ]
};
