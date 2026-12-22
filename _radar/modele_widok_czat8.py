# -*- coding: utf-8 -*-
# 3W2 czat 8 (14.11.2026): tabele poziomu 1 dla modeli sklearn, które mają nazwę w tytule hasła Leksykonu, a nie miały tabeli
# (+ modele używane w kodzie haseł obok „rodzeństwa” z tabelą: GradientBoostingRegressor, ElasticNetCV, ClassifierChain).
# Dołączane na końcu modele_widok_dane.py: dodaj(MODELE, POZIOM2). Regresory / warianty kopiują grupy z klasyfikatora („rodzeństwo”)
# i zmieniają tylko to, co inne. Panele nowych ★ — _radar/modele_widok_panele8.py.
import copy

_ATR_X = {'n_features_in_': 'ile kolumn miało X przy fit (predict musi dostać tyle samo).',
          'feature_names_in_': 'nazwy kolumn — tylko gdy fit dostał tabelę DataFrame z nazwami.'}


def _kopia(MODELE, wzor, **zmiany):
    m = copy.deepcopy(MODELE[wzor])
    for k in ('krotko', 'bez_suwaka', 'klasa', 'obiekt', 'dane', 'wpis', 'opis_tabeli', 'wywolanie'):
        m.pop(k, None)
    for k, v in zmiany.items():
        m[k] = v
    return m


def _bez(m, *nazwy, **czasem):
    """usuwa nazwy z grup (parametry i atrybuty) i dopisuje nowe „czasem”"""
    for g in ('czasem', 'rzadkie', 'atr_czasem', 'atr_rzadkie'):
        for n in nazwy: m[g].pop(n, None)
    for g in ('wazne', 'atr_wazne'):
        m[g] = [x for x in m[g] if x not in nazwy]
    m['czasem'].update(czasem)
    return m


def dodaj(MODELE, POZIOM2):
    N = {}
    # ============================================================ regresja — „rodzeństwo” klasyfikatorów z tabelą
    m = _kopia(MODELE, 'KNeighborsClassifier', haslo='metoda-ml-knn-regresor', atr_wazne=[])
    m['atr_rzadkie'].pop('outputs_2d_', None)
    m['opis_tabeli'] = 'Te same parametry co KNeighborsClassifier — tylko zamiast głosowania sąsiadów liczy ŚREDNIĄ ich wartości y.'
    N['KNeighborsRegressor'] = m

    m = _kopia(MODELE, 'SVC', haslo='metoda-ml-svr', wazne=['C', 'kernel', 'gamma', 'epsilon'], atr_wazne=['support_vectors_'])
    _bez(m, 'probability', 'random_state', 'decision_function_shape', 'break_ties', 'class_weight_', 'probA_', 'probB_', 'class_weight')
    m['opis_tabeli'] = 'Jak SVC, ale zamiast granicy między klasami prowadzi „rurę” wokół linii: punkty w rurze (± epsilon) nie są karane.'
    N['SVR'] = m

    m = _kopia(MODELE, 'SGDClassifier', haslo='metoda-sklearn-narzedzia-leksykon-9', wazne=['loss', 'alpha', 'penalty'],
               bez_suwaka=['learning_rate', 'loss'],
               krotko={'loss': 'jaki błąd poprawia: "squared_error" (domyślnie, zwykła regresja), "huber" (odporny na odstające), "epsilon_insensitive" (jak SVR) — inne nazwy niż w SGDClassifier'})
    _bez(m, 'class_weight', 'n_jobs', 'classes_')
    m['rzadkie'].pop('epsilon', None)
    m['czasem']['epsilon'] = 'tylko przy loss="huber" / "epsilon_insensitive": od jakiego błędu kara przestaje rosnąć z kwadratem / szerokość „rury” bez kary.'
    m['czasem']['power_t'] = 'jak szybko maleje krok przy learning_rate="invscaling" (domyślne tutaj!): krok = eta0 / t^power_t.'
    m['rzadkie'].pop('power_t', None)
    m['czasem']['learning_rate'] = 'jak zmienia się długość kroku: tu domyślnie "invscaling" (maleje z czasem; w SGDClassifier "optimal"), "constant" = stały krok eta0, "adaptive".'
    m['czasem']['eta0'] = 'długość kroku na start (domyślnie 0.01) — przy "constant" stała przez całą naukę.'
    m['czasem']['fit_intercept'] = 'True (domyślnie) = model liczy też wyraz wolny (intercept_).'
    m['atr_czasem'].pop('loss_function_', None)
    m['atr_rzadkie'] = {}
    m['opis_tabeli'] = 'Regresja liniowa uczona małymi krokami (jak SGDClassifier). Cechy MUSZĄ być przeskalowane (StandardScaler) — inaczej wagi „wybuchają”.'
    N['SGDRegressor'] = m

    m = _kopia(MODELE, 'MLPClassifier', haslo='metoda-ml-mlp-regressor', atr_wazne=['loss_curve_'],
               bez_suwaka=['solver', 'learning_rate', 'momentum'])
    _bez(m, 'classes_')
    m['atr_czasem'].pop('out_activation_', None)
    m['atr_rzadkie']['out_activation_'] = 'funkcja na wyjściu: "identity" — regresja zwraca liczbę bez „ściskania” (w klasyfikacji "logistic" / "softmax")'
    m['opis_tabeli'] = 'Te same parametry co MLPClassifier. Ostatnia warstwa zwraca zwykłą liczbę, a strata to błąd kwadratowy (loss_curve_ = połowa MSE).'
    N['MLPRegressor'] = m

    m = _kopia(MODELE, 'HistGradientBoostingClassifier', haslo='metoda-ml-hist-gb-regresor', wazne=['max_iter', 'learning_rate', 'early_stopping', 'max_leaf_nodes'],
               bez_suwaka=['max_iter', 'loss'], atr_wazne=[],
               krotko={'max_iter': MODELE['HistGradientBoostingClassifier']['krotko']['max_iter']})
    _bez(m, 'class_weight', 'classes_', 'n_classes_')
    m['czasem']['loss'] = 'jaki błąd poprawia: "squared_error" (domyślnie), "absolute_error" (odporny na odstające), "poisson" (liczby zdarzeń ≥ 0), "quantile" (z quantile=…), "gamma".'
    m['czasem']['quantile'] = 'tylko przy loss="quantile": który kwantyl przewidywać (np. 0.9 = „górna granica”, poniżej której wypada 90% wyników).'
    m['atr_czasem']['n_trees_per_iteration_'] = 'w regresji zawsze 1 (jedno drzewo na rundę).'
    N['HistGradientBoostingRegressor'] = m

    m = _kopia(MODELE, 'GradientBoostingClassifier', haslo='metoda-ml-przeglad-algorytmow-5', wazne=['n_estimators', 'learning_rate', 'max_depth', 'subsample', 'random_state'],
               krotko={'n_estimators': MODELE['GradientBoostingClassifier']['krotko']['n_estimators']}, bez_suwaka=['criterion', 'loss', 'alpha'],
               atr_wazne=['feature_importances_', 'estimators_'])
    _bez(m, 'classes_', 'n_classes_')
    m['czasem']['loss'] = 'jaki błąd poprawia: "squared_error" (domyślnie), "absolute_error", "huber" (odporny na odstające), "quantile" (z alpha=…).'
    m['czasem']['alpha'] = 'tylko przy loss="huber" / "quantile": który kwantyl przewidywać (domyślnie 0.9) — INNE znaczenie niż alpha w Ridge.'
    m['rzadkie']['init'] = 'model, od którego boosting zaczyna (domyślnie: średnia y z treningu)'
    m['opis_tabeli'] = 'Te same parametry co GradientBoostingClassifier; inne są tylko loss i alpha (kwantyl).'
    N['GradientBoostingRegressor'] = m

    # ============================================================ regresja — modele bez „rodzeństwa” z tabelą
    N['BayesianRidge'] = dict(
        modul='sklearn.linear_model', haslo='metoda-ml-bayesian-ridge',
        wpis={'sigma_': 'sigma_ / lambda_', 'lambda_': 'sigma_ / lambda_'},
        opis_tabeli='Parametry rzadko się zmienia — siłę kary model dobiera sam z danych (alpha_, lambda_). Najważniejsze jest predict(X, return_std=True): prognoza + jej niepewność.',
        wazne=[],
        czasem={'fit_intercept': 'True (domyślnie) = model liczy też wyraz wolny (intercept_).',
                'max_iter': 'najwięcej kroków dobierania kary (domyślnie None = 300).',
                'tol': 'kiedy model uznaje, że już wystarczy (mniejsze = dokładniej, dłużej).',
                'verbose': 'True = wypisuje postęp liczenia.',
                'n_iter': 'stara nazwa max_iter (wycofywana — pisz max_iter).'},
        bez_suwaka=['n_iter'],
        rzadkie={'alpha_1': 'ustawienie „wstępnego przekonania” o szumie (prior Gamma) — prawie nigdy nie ruszasz',
                 'alpha_2': 'jak alpha_1 (drugi parametr tego samego rozkładu)',
                 'lambda_1': '„wstępne przekonanie” o wielkości wag (prior Gamma)', 'lambda_2': 'jak lambda_1 (drugi parametr)',
                 'alpha_init': 'od jakiej wartości alpha_ zacząć szukanie', 'lambda_init': 'od jakiej wartości lambda_ zacząć szukanie',
                 'compute_score': 'True = zapisz w scores_ ocenę modelu po każdym kroku', 'copy_X': 'False = model może nadpisać X w pamięci'},
        atr_wazne=[],
        atr_czasem={'coef_': 'waga każdej cechy (jak w Ridge — ale siłę kary model dobrał sam).',
                    'intercept_': 'wyraz wolny.',
                    'n_iter_': 'ile kroków dobierania kary zrobił.', **_ATR_X},
        atr_rzadkie={'alpha_': 'tu: oszacowana „dokładność” szumu (1 / wariancja błędu) — INNE znaczenie niż alpha_ w RidgeCV',
                     'lambda_': 'oszacowana „dokładność” wag — im większa, tym mocniej wagi ściągane do 0',
                     'sigma_': 'niepewność wag (macierz kowariancji) — z niej return_std', 'scores_': 'ocena modelu po każdym kroku (przy compute_score=True)',
                     'X_offset_': 'średnie kolumn odjęte przed liczeniem', 'X_scale_': 'skale kolumn (tu jedynki)'},
    )
    N['HuberRegressor'] = dict(
        modul='sklearn.linear_model', haslo='metoda-sklearn-narzedzia-leksykon-14',
        opis_tabeli='Regresja liniowa, która punkty z dużym błędem (dalej niż epsilon × skala) karze łagodniej — kilka odstających nie przekrzywia prostej.',
        wazne=['epsilon', 'alpha'], bez_suwaka=['epsilon'],
        krotko={'epsilon': 'od jakiego błędu punkt uznać za odstający (domyślnie 1.35; najmniej 1.0) — mniejsze = model bardziej odporny na odstające'},
        czasem={'max_iter': 'najwięcej kroków nauki (domyślnie 100); za mało → ConvergenceWarning.',
                'fit_intercept': 'True (domyślnie) = model liczy też wyraz wolny (intercept_).',
                'tol': 'kiedy model uznaje, że już wystarczy.',
                'warm_start': 'True = kolejne fit zaczyna od wag z poprzedniego.'},
        rzadkie={},
        atr_wazne=['coef_'],
        atr_czasem={'outliers_': 'True / False dla każdego wiersza treningu: czy model uznał go za odstający.',
                    'intercept_': 'wyraz wolny.', 'scale_': 'skala błędu, którą model sam oszacował — próg „odstający” = epsilon × scale_.',
                    'n_iter_': 'ile kroków zajęło uczenie.', **_ATR_X},
        atr_rzadkie={},
    )
    _CV_ATR = {'coef_': 'wagi cech z wybraną alpha_.', 'intercept_': 'wyraz wolny.', **_ATR_X}
    N['RidgeCV'] = dict(
        modul='sklearn.linear_model', haslo='metoda-ml-regularyzacja-4',
        opis_tabeli='Ridge, który sam wybiera alpha: sprawdza każdą wartość z alphas walidacją krzyżową i zostawia najlepszą (alpha_).',
        wpis={'alpha_': 'alpha_ / alphas_'},
        wazne=['alphas'],
        czasem={'fit_intercept': 'True (domyślnie) = model liczy też wyraz wolny (intercept_).',
                'cv': 'None (domyślnie) = szybki sprawdzian „zostaw jeden wiersz” (bez dzielenia na części); liczba, np. 5 = zwykła walidacja krzyżowa.',
                'scoring': 'czym oceniać każdą alpha (domyślnie błąd kwadratowy / R²).'},
        rzadkie={'gcv_mode': 'sposób liczenia szybkiego sprawdzianu (przy cv=None) — tylko szybkość',
                 'store_cv_values': 'True = zapisz błędy dla każdej alpha w cv_values_ (tylko przy cv=None)',
                 'alpha_per_target': 'przy kilku kolumnach y: osobna alpha dla każdej'},
        atr_wazne=['alpha_'],
        atr_czasem={**_CV_ATR, 'best_score_': 'wynik najlepszej alpha w sprawdzianie.'},
        atr_rzadkie={},
    )
    _LCV_P = {'n_alphas': 'ile wartości alpha wygenerować samemu, gdy nie podasz alphas (domyślnie 100). Od sklearn 1.10 nie ma n_alphas: wpisz alphas=100.',
              'eps': 'jak szeroka lista alpha: najmniejsza = eps × największa (domyślnie 0.001).',
              'cv': 'na ile części dzielić dane w walidacji krzyżowej (domyślnie None = 5).',
              'max_iter': 'najwięcej kroków nauki dla każdej alpha (domyślnie 1000).',
              'fit_intercept': 'True (domyślnie) = model liczy też wyraz wolny (intercept_).',
              'n_jobs': '-1 = liczy części walidacji na wszystkich rdzeniach (szybciej, wynik ten sam).',
              'random_state': 'ważne tylko przy selection="random".',
              'selection': '"cyclic" (domyślnie) = poprawia wagi po kolei; "random" = losowo (bywa szybsze).',
              'positive': 'True = wszystkie wagi muszą być ≥ 0.',
              'tol': 'kiedy model uznaje, że już wystarczy.',
              'verbose': 'ile komunikatów wypisuje (0 / False = nic).'}
    _LCV_ATR = {**_CV_ATR, 'alphas_': 'lista alpha, które naprawdę sprawdził (od największej do najmniejszej).',
                'mse_path_': 'błąd MSE w każdej części walidacji dla każdej alpha — z niego wybrano alpha_.',
                'n_iter_': 'ile kroków zajęło uczenie przy wybranej alpha_.'}
    N['LassoCV'] = dict(
        modul='sklearn.linear_model', haslo='metoda-ml-lasso-cv',
        opis_tabeli='Lasso, który sam wybiera alpha walidacją krzyżową. Gdy nie podasz alphas, sam układa listę 100 wartości (n_alphas, eps).',
        wpis={'alpha_': 'alpha_ / alphas_', 'alphas_': 'alpha_ / alphas_'},
        wazne=['alphas'], czasem=dict(_LCV_P),
        rzadkie={'precompute': 'True = liczy z góry macierz pomocniczą (szybciej przy wielu wierszach)', 'copy_X': 'False = model może nadpisać X w pamięci'},
        atr_wazne=['alpha_'], atr_czasem=dict(_LCV_ATR),
        atr_rzadkie={'dual_gap_': 'jak daleko model był od idealnego wyniku, gdy skończył'},
    )
    N['ElasticNetCV'] = dict(
        modul='sklearn.linear_model', haslo='metoda-ml-elasticnet-cv',
        opis_tabeli='ElasticNet, który sam wybiera alpha (i l1_ratio, gdy podasz listę, np. [0.1, 0.5, 0.9]) walidacją krzyżową.',
        wpis={'alpha_': 'alpha_ / alphas_', 'alphas_': 'alpha_ / alphas_'},
        wazne=['alphas', 'l1_ratio'], czasem=dict(_LCV_P),
        rzadkie={'precompute': 'True = liczy z góry macierz pomocniczą', 'copy_X': 'False = model może nadpisać X w pamięci'},
        atr_wazne=['alpha_'], atr_czasem={**_LCV_ATR, 'l1_ratio_': 'wybrana l1_ratio (gdy podałeś listę).'},
        atr_rzadkie={'dual_gap_': 'jak daleko model był od idealnego wyniku, gdy skończył'},
    )
    N['TransformedTargetRegressor'] = dict(
        modul='sklearn.compose', haslo='metoda-ml-n-transformed-target',
        opis_tabeli='Opakowanie modelu: przed fit zamienia y (np. log), a predict zamienia wynik z powrotem — dostajesz liczby w zwykłych jednostkach.',
        obiekt='import numpy as np\nimport pandas as pd\nfrom sklearn.compose import TransformedTargetRegressor\nfrom sklearn.linear_model import LinearRegression\n'
               'X = pd.DataFrame({"metraz": [30, 45, 60, 80]})\no = TransformedTargetRegressor(regressor=LinearRegression(), func=np.log1p, inverse_func=np.expm1).fit(X, [150, 210, 300, 420])',
        dane={'regressor': 'model, który ma się uczyć na przekształconym y (domyślnie LinearRegression)'},
        wazne=[],
        czasem={'func': 'funkcja zamieniająca y przed fit, np. np.log1p.', 'inverse_func': 'funkcja odwrotna (np. np.expm1) — zamienia predict z powrotem.',
                'transformer': 'zamiast func / inverse_func: gotowe narzędzie sklearn, np. QuantileTransformer().'},
        rzadkie={'check_inverse': 'True (domyślnie) = sprawdź na kilku liczbach, czy inverse_func naprawdę odwraca func (inaczej ostrzeżenie)'},
        atr_wazne=[],
        atr_czasem={'regressor_': 'nauczony model w środku (np. jego coef_ są w skali log).', **_ATR_X},
        atr_rzadkie={'transformer_': 'nauczone przekształcenie y (przy func zamienione na FunctionTransformer)'},
    )
    N['DummyRegressor'] = dict(
        modul='sklearn.dummy', haslo='metoda-sklearn-narzedzia-leksykon-13',
        opis_tabeli='„Model” bez nauki: zawsze zwraca tę samą liczbę (średnią, medianę…). Punkt odniesienia — prawdziwy model musi być od niego lepszy.',
        wazne=['strategy'], bez_suwaka=['strategy'],
        krotko={'strategy': 'jaką jedną liczbę zwracać: "mean" (średnia y, domyślnie), "median", "quantile" (z quantile=…), "constant" (z constant=…)'},
        czasem={'constant': 'przy strategy="constant": liczba, którą zwraca predict.',
                'quantile': 'przy strategy="quantile": który kwantyl y zwracać (0.5 = mediana).'},
        rzadkie={},
        atr_wazne=[],
        atr_czasem={'constant_': 'ta jedna liczba, którą zwraca predict (np. średnia y z treningu).'},
        atr_rzadkie={'n_outputs_': 'ile kolumn ma y (zwykle 1)'},
    )

    # ============================================================ klasyfikacja
    N['MultinomialNB'] = dict(
        modul='sklearn.naive_bayes', haslo='metoda-ml-multinomial-nb',
        opis_tabeli='Naiwny Bayes dla LICZB WYSTĄPIEŃ (np. ile razy słowo jest w mailu) — X nie może mieć liczb ujemnych.',
        obiekt='import numpy as np\nfrom sklearn.naive_bayes import MultinomialNB\nimport pandas as pd\nX = pd.DataFrame([[2, 0, 1], [0, 3, 0], [1, 0, 2], [0, 2, 1]], columns=["cena", "spotkanie", "wygrana"])\no = MultinomialNB().fit(X, ["spam", "ok", "spam", "ok"])',
        wazne=['alpha'], bez_suwaka=['alpha'],
        krotko={'alpha': 'wygładzanie: ile „udawanych” wystąpień dodać każdemu słowu (domyślnie 1.0) — słowo nieobecne w treningu nie zeruje wtedy całej szansy'},
        czasem={},
        rzadkie={'fit_prior': 'True (domyślnie) = szanse klas na start z treningu; False = wszystkie klasy po równo',
                 'class_prior': 'szanse klas podane ręcznie (jak priors w GaussianNB)',
                 'force_alpha': 'True (domyślnie) = użyj alpha dokładnie takiej, jaką podasz (nawet bardzo małej)'},
        atr_wazne=['classes_'],
        atr_czasem={'class_count_': 'ile wierszy treningu miała każda klasa.', **_ATR_X},
        atr_rzadkie={'feature_count_': 'ile razy każde słowo (kolumna) wystąpiło w każdej klasie', 'feature_log_prob_': 'logarytm szansy każdego słowa w każdej klasie (po wygładzeniu alpha)',
                     'class_log_prior_': 'logarytm szans klas na starcie'},
    )
    N['DummyClassifier'] = dict(
        modul='sklearn.dummy', haslo='metoda-ml-dummy-classifier',
        opis_tabeli='„Model” bez nauki: np. zawsze zgaduje najczęstszą klasę. Punkt odniesienia — accuracy prawdziwego modelu musi być wyraźnie wyższa.',
        wazne=['strategy'], bez_suwaka=['strategy'],
        krotko={'strategy': 'jak zgadywać: "prior" (domyślnie) / "most_frequent" = zawsze najczęstsza klasa, "stratified" = losowo w proporcjach klas, "uniform" = losowo po równo, "constant" (z constant=…)'},
        czasem={'random_state': 'ziarno losowania — ważne przy "stratified" i "uniform".',
                'constant': 'przy strategy="constant": klasa, którą zawsze zwraca predict.'},
        rzadkie={},
        atr_wazne=['classes_'],
        atr_czasem={'class_prior_': 'udział każdej klasy w treningu — przy "prior" to są szanse z predict_proba.',
                    'n_classes_': 'ile jest klas.'},
        atr_rzadkie={'n_outputs_': 'ile kolumn ma y (zwykle 1)', 'sparse_output_': 'czy wynik predict jest macierzą rzadką'},
    )
    N['CalibratedClassifierCV'] = dict(
        modul='sklearn.calibration', haslo='metoda-ml-n-calibrated',
        opis_tabeli='Opakowanie modelu, które poprawia jego szanse (predict_proba), żeby „70%” naprawdę znaczyło ok. 7 trafień na 10.',
        obiekt='from sklearn.calibration import CalibratedClassifierCV\nfrom sklearn.datasets import make_classification\nfrom sklearn.svm import LinearSVC\n'
               'X, y = make_classification(n_samples=200, random_state=0)\nX = __import__("pandas").DataFrame(X).add_prefix("c")\no = CalibratedClassifierCV(LinearSVC(dual="auto"), method="sigmoid", cv=3).fit(X, y)',
        dane={'estimator': 'model, którego szanse poprawiasz (domyślnie LinearSVC)'},
        wazne=['method'],
        czasem={'cv': 'na ile części dzielić dane (domyślnie 5): na jednej model się uczy, na drugiej poprawia szanse.',
                'n_jobs': '-1 = liczy części na wszystkich rdzeniach (szybciej, wynik ten sam).'},
        rzadkie={'ensemble': 'True (domyślnie) = średnia z kilku poprawionych modeli (po jednym na część cv); False = jeden'},
        atr_wazne=['classes_'],
        atr_czasem={**_ATR_X},
        atr_rzadkie={'calibrated_classifiers_': 'lista poprawionych modeli (po jednym na część cv)'},
    )
    _META_ATR = {'estimators_': 'lista nauczonych modeli w środku (po jednym na klasę / kolumnę y).', 'classes_': 'klasy z y.', **_ATR_X}
    N['OneVsRestClassifier'] = dict(
        modul='sklearn.multiclass', haslo='metoda-ml-n-one-vs-rest',
        opis_tabeli='Dla każdej klasy uczy osobny model „ta klasa czy reszta”; wygrywa klasa, której model jest najpewniejszy.',
        obiekt='from sklearn.datasets import load_iris\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.multiclass import OneVsRestClassifier\n'
               'X, y = load_iris(return_X_y=True, as_frame=True)\no = OneVsRestClassifier(LogisticRegression(max_iter=500)).fit(X, y)',
        dane={'estimator': 'model do pytania „ta klasa czy reszta” (uczony osobno dla każdej klasy)'},
        wazne=[],
        czasem={'n_jobs': '-1 = modele dla klas uczą się równolegle (szybciej, wynik ten sam).',
                'verbose': 'ile komunikatów wypisuje (0 = nic).'},
        rzadkie={},
        atr_wazne=[],
        atr_czasem={**_META_ATR, 'n_classes_': 'ile jest klas (tyle modeli w estimators_).'},
        atr_rzadkie={'label_binarizer_': 'narzędzie, które zamieniło y na kolumny 0 / 1 (jedna na klasę)', 'multilabel_': 'True = y miało kilka etykiet naraz'},
    )
    N['MultiOutputClassifier'] = dict(
        modul='sklearn.multioutput', haslo='metoda-ml-multilabel',
        opis_tabeli='Kilka etykiet naraz (y ma kilka kolumn): osobny model dla każdej kolumny y, niezależnie od siebie.',
        obiekt='import numpy as np\nfrom sklearn.datasets import make_multilabel_classification\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.multioutput import MultiOutputClassifier\n'
               'X, Y = make_multilabel_classification(n_samples=100, n_classes=3, random_state=0)\nX = __import__("pandas").DataFrame(X).add_prefix("c")\no = MultiOutputClassifier(LogisticRegression(max_iter=500)).fit(X, Y)',
        dane={'estimator': 'model uczony osobno dla każdej kolumny y'},
        wazne=[],
        czasem={'n_jobs': '-1 = modele dla kolumn uczą się równolegle (szybciej, wynik ten sam).'},
        rzadkie={},
        atr_wazne=[],
        atr_czasem={**_META_ATR, 'classes_': 'lista klas — osobno dla każdej kolumny y.'},
        atr_rzadkie={},
    )
    N['ClassifierChain'] = dict(
        modul='sklearn.multioutput', haslo='metoda-ml-classifier-chain',
        opis_tabeli='Kilka etykiet naraz, ale „łańcuchem”: model dla drugiej etykiety dostaje też przewidywanie pierwszej — wykorzystuje powiązania między etykietami.',
        obiekt='from sklearn.datasets import make_multilabel_classification\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.multioutput import ClassifierChain\n'
               'X, Y = make_multilabel_classification(n_samples=100, n_classes=3, random_state=0)\nX = __import__("pandas").DataFrame(X).add_prefix("c")\no = ClassifierChain(LogisticRegression(max_iter=500)).fit(X, Y)',
        dane={'base_estimator': 'model uczony dla każdego ogniwa łańcucha'},
        wazne=[],
        czasem={'order': 'kolejność etykiet w łańcuchu (None = po kolei, "random" = losowa).',
                'cv': 'None (domyślnie) = kolejne ogniwa dostają prawdziwe etykiety z treningu; liczba = przewidywania z walidacji krzyżowej (uczciwiej).',
                'random_state': 'ziarno — ważne przy order="random".',
                'verbose': 'True = wypisuje postęp.'},
        rzadkie={},
        atr_wazne=[],
        atr_czasem={'estimators_': 'lista nauczonych modeli — po jednym na ogniwo łańcucha.', 'classes_': 'lista klas — osobno dla każdej kolumny y.', **_ATR_X},
        atr_rzadkie={'order_': 'kolejność etykiet, której naprawdę użył'},
    )
    N['VotingClassifier'] = dict(
        modul='sklearn.ensemble', haslo='metoda-sklearn-narzedzia-leksykon-7',
        opis_tabeli='Kilka różnych modeli głosuje — jak narada ekspertów. Każdy uczy się na tych samych danych.',
        obiekt='from sklearn.datasets import make_classification\nfrom sklearn.ensemble import VotingClassifier\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.tree import DecisionTreeClassifier\n'
               'X, y = make_classification(n_samples=100, random_state=0)\nX = __import__("pandas").DataFrame(X).add_prefix("c")\no = VotingClassifier([("lr", LogisticRegression()), ("drzewo", DecisionTreeClassifier(random_state=0))]).fit(X, y)',
        dane={'estimators': 'lista par (nazwa, model) — modele, które głosują'},
        wazne=['voting'],
        czasem={'weights': 'waga głosu każdego modelu, np. [2, 1] = pierwszy liczy się podwójnie (domyślnie None = po równo).',
                'n_jobs': '-1 = modele uczą się równolegle (szybciej, wynik ten sam).',
                'verbose': 'True = wypisuje, który model się uczy.'},
        bez_suwaka=['weights'],
        rzadkie={'flatten_transform': 'kształt wyniku transform przy voting="soft" (spłaszczony albo nie)'},
        atr_wazne=[],
        atr_czasem={'estimators_': 'lista nauczonych modeli (kopie tych z estimators).', 'classes_': 'klasy z y.', **_ATR_X},
        atr_rzadkie={'named_estimators_': 'te same modele, ale „po nazwie”: vc.named_estimators_["lr"]', 'le_': 'narzędzie, które zamieniło nazwy klas na numery'},
    )
    N['StackingClassifier'] = dict(
        modul='sklearn.ensemble', haslo='metoda-ml-n-stacking',
        opis_tabeli='Modele bazowe przewidują, a model końcowy (final_estimator) uczy się, któremu z nich ile ufać — jak szef, który wie, który ekspert zwykle ma rację.',
        obiekt='from sklearn.datasets import make_classification\nfrom sklearn.ensemble import StackingClassifier\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.tree import DecisionTreeClassifier\n'
               'X, y = make_classification(n_samples=100, random_state=0)\nX = __import__("pandas").DataFrame(X).add_prefix("c")\no = StackingClassifier([("lr", LogisticRegression()), ("drzewo", DecisionTreeClassifier(random_state=0))]).fit(X, y)',
        dane={'estimators': 'lista par (nazwa, model) — modele bazowe'},
        wazne=[],
        czasem={'final_estimator': 'model końcowy, który łączy przewidywania bazowych (domyślnie LogisticRegression).',
                'cv': 'na ile części dzielić dane, żeby model końcowy uczył się na przewidywaniach „z walidacji”, a nie na zapamiętanym treningu (domyślnie 5).',
                'passthrough': 'True = model końcowy dostaje też oryginalne cechy X, nie tylko przewidywania bazowych.',
                'n_jobs': '-1 = modele bazowe uczą się równolegle.',
                'verbose': 'ile komunikatów wypisuje (0 = nic).'},
        rzadkie={'stack_method': 'co bazowe modele przekazują dalej: "auto" (predict_proba, a gdy jej brak — decision_function / predict)'},
        atr_wazne=[],
        atr_czasem={'estimators_': 'nauczone modele bazowe (na całym treningu).', 'final_estimator_': 'nauczony model końcowy — jego wagi mówią, któremu modelowi ufa.',
                    'classes_': 'klasy z y.', **_ATR_X},
        atr_rzadkie={'named_estimators_': 'modele bazowe „po nazwie”', 'stack_method_': 'jakiej metody naprawdę użył każdy model bazowy'},
    )

    # ============================================================ anomalie
    N['IsolationForest'] = dict(
        modul='sklearn.ensemble', haslo='metoda-sklearn-narzedzia-leksykon-6',
        opis_tabeli='Las losowych drzew, które „odcinają” punkty: dziwny punkt da się odizolować kilkoma cięciami. predict: 1 = normalny, −1 = anomalia.',
        wazne=['contamination', 'n_estimators', 'random_state'],
        krotko={'n_estimators': 'ile drzew izolujących (domyślnie 100) — więcej = stabilniejszy wynik'},
        czasem={'max_samples': 'na ilu wierszach uczy się każde drzewo ("auto" = 256 albo mniej, gdy danych mniej).',
                'max_features': 'jaką część cech dostaje każde drzewo (domyślnie 1.0 = wszystkie).',
                'bootstrap': 'True = wiersze dla drzewa losowane ze zwracaniem (domyślnie False).',
                'n_jobs': '-1 = drzewa na wszystkich rdzeniach (szybciej, wynik ten sam).',
                'warm_start': 'True = kolejne fit dokłada drzewa do starych.',
                'verbose': 'ile komunikatów wypisuje (0 = nic).'},
        bez_suwaka=['max_samples'],
        rzadkie={},
        atr_wazne=[],
        atr_czasem={'offset_': 'próg oceny: punkt z score_samples poniżej offset_ = anomalia (wynika z contamination).',
                    'estimators_': 'lista nauczonych drzew izolujących.', 'estimator_': 'wzór jednego drzewa, z którego las robi kopie.',
                    'estimators_samples_': 'numery wierszy, na których uczyło się każde drzewo.', 'estimators_features_': 'numery cech, które dostało każde drzewo.', **_ATR_X},
        atr_rzadkie={'max_samples_': 'ile wierszy naprawdę dostało każde drzewo'},
    )
    N['LocalOutlierFactor'] = dict(
        modul='sklearn.neighbors', haslo='metoda-ml-lof',
        opis_tabeli='Porównuje „gęstość” wokół punktu z gęstością wokół jego sąsiadów: punkt w rzadkim miejscu otoczony gęstym tłumem = anomalia. fit_predict: 1 / −1.',
        wazne=['n_neighbors', 'contamination'], bez_suwaka=['n_neighbors'],
        krotko={'n_neighbors': 'z iloma sąsiadami porównywać gęstość (domyślnie 20) — INNE zadanie niż w kNN: tu nikt nie głosuje; za mało (np. 3) → zwykłe punkty z brzegu grupy wyglądają na samotne'},
        czasem={'novelty': 'False (domyślnie) = tylko fit_predict na tych samych danych; True = model ocenia NOWE dane (predict), ale wtedy nie ma fit_predict.',
                'metric': 'jak mierzyć odległość (domyślnie "minkowski" z p=2 = zwykła linijka).',
                'p': 'przy metric="minkowski": 2 = zwykła odległość, 1 = „po kratkach”.',
                'algorithm': 'jak szybko szukać sąsiadów — zmienia tylko czas liczenia.',
                'n_jobs': '-1 = szukanie sąsiadów na wszystkich rdzeniach.'},
        rzadkie={'leaf_size': 'wielkość „paczek” w drzewie wyszukiwania — tylko szybkość', 'metric_params': 'dodatkowe ustawienia metryki'},
        atr_wazne=[],
        atr_czasem={'negative_outlier_factor_': 'ocena każdego punktu treningu ze znakiem minus: ok. −1 = normalny, dużo mniej (np. −3) = odstaje.',
                    'offset_': 'próg: negative_outlier_factor_ poniżej offset_ = anomalia (wynika z contamination).',
                    'effective_metric_': 'jaka metryka naprawdę działa.', 'n_samples_fit_': 'ile wierszy zapamiętał.', **_ATR_X},
        atr_rzadkie={'n_neighbors_': 'ilu sąsiadów naprawdę użył (mniej, gdy danych mniej niż n_neighbors)', 'effective_metric_params_': 'ustawienia metryki, które naprawdę działają'},
    )
    m = _kopia(MODELE, 'SVC', haslo='metoda-ml-oneclass-svm', wazne=['nu', 'kernel', 'gamma'], atr_wazne=[])
    _bez(m, 'C', 'class_weight', 'probability', 'random_state', 'decision_function_shape', 'break_ties', 'class_weight_', 'probA_', 'probB_', 'classes_')
    m['atr_czasem']['support_vectors_'] = 'punkty na brzegu „normy” — to one wyznaczają granicę.'
    m['atr_czasem']['offset_'] = 'przesunięcie granicy: decision_function = score_samples − offset_ (poniżej 0 = anomalia).'
    m['opis_tabeli'] = 'Uczy się tylko na „normalnych” danych i rysuje wokół nich granicę; punkt poza nią = −1 (anomalia). nu ≈ jaką część treningu wolno zostawić poza granicą.'
    N['OneClassSVM'] = m
    N['EllipticEnvelope'] = dict(
        modul='sklearn.covariance', haslo='metoda-ml-elliptic-envelope',
        opis_tabeli='Zakłada, że normalne dane tworzą „elipsę” (rozkład normalny) — punkty daleko od jej środka to anomalie.',
        wazne=['contamination'],
        czasem={'random_state': 'ziarno losowania (odporne liczenie środka zaczyna od losowych podzbiorów).'},
        rzadkie={'support_fraction': 'jaką część punktów wziąć do liczenia środka i kształtu elipsy (domyślnie sam dobiera)',
                 'store_precision': 'True = zapamiętaj też odwrotność kowariancji (precision_)', 'assume_centered': 'True = dane już mają środek w 0 (nie liczy średniej)'},
        atr_wazne=[],
        atr_czasem={'offset_': 'próg: punkt z oceną poniżej offset_ = anomalia (wynika z contamination).', **_ATR_X},
        atr_rzadkie={'location_': 'środek elipsy (odporna średnia każdej cechy)', 'covariance_': 'kształt elipsy (odporna macierz kowariancji)',
                     'precision_': 'odwrotność covariance_', 'dist_': 'odległość Mahalanobisa każdego punktu treningu od środka (do kwadratu)',
                     'support_': 'tu: True / False — które wiersze wzięto do liczenia środka i kształtu (INNE znaczenie niż w SVC)',
                     'raw_location_': 'środek przed ostatnią poprawką', 'raw_covariance_': 'kształt przed ostatnią poprawką', 'raw_support_': 'wiersze użyte przed ostatnią poprawką'},
    )

    # ============================================================ obraz danych, przekształcenia, wybór cech
    N['TSNE'] = dict(
        modul='sklearn.manifold', haslo='metoda-ml-tsne',
        opis_tabeli='Rysuje dane z wielu kolumn na płaszczyźnie tak, żeby bliscy sąsiedzi zostali blisko. Tylko do OBRAZKA: nie ma transform dla nowych danych, a odległości między grupami nic nie znaczą.',
        obiekt='from sklearn.datasets import load_iris\nfrom sklearn.manifold import TSNE\nX, y = load_iris(return_X_y=True, as_frame=True)\no = TSNE(perplexity=10, random_state=0).fit(X)',
        wazne=['perplexity', 'random_state'],
        czasem={'n_components': 'ile osi ma obraz (domyślnie 2; czasem 3).',
                'learning_rate': 'długość kroku przy układaniu punktów ("auto" = sam dobiera z liczby punktów).',
                'n_iter': 'ile kroków układania (domyślnie 1000) — za mało = obraz „niedokończony”. Od sklearn 1.5 nazywa się max_iter.',
                'metric': 'jak mierzyć odległość między wierszami (domyślnie "euclidean").',
                'init': '"pca" (domyślnie) = start z obrazu PCA (stabilniej), "random" = z losowych miejsc.',
                'method': '"barnes_hut" (domyślnie, szybki przybliżony) albo "exact" (dokładny, bardzo wolny).',
                'n_jobs': '-1 = szukanie sąsiadów na wszystkich rdzeniach.',
                'verbose': 'ile komunikatów wypisuje (0 = nic).'},
        bez_suwaka=['n_components', 'learning_rate', 'n_iter'],
        rzadkie={'early_exaggeration': 'jak mocno na początku ściągać grupy (domyślnie 12) — wpływa na odstępy między grupami',
                 'n_iter_without_progress': 'po ilu krokach bez poprawy przerwać', 'min_grad_norm': 'przerwij, gdy zmiany są mniejsze niż tyle',
                 'metric_params': 'dodatkowe ustawienia metryki', 'angle': 'dokładność przybliżenia "barnes_hut" (0.5) — tylko szybkość'},
        atr_wazne=[],
        atr_czasem={'embedding_': 'współrzędne punktów na obrazie (wiersz = punkt, kolumna = oś) — to samo zwraca fit_transform.',
                    'kl_divergence_': 'ile „straciło się” przy rysowaniu — mniejsze = obraz wierniej oddaje sąsiedztwa (porównuj tylko przy tej samej perplexity).',
                    'n_iter_': 'ile kroków układania zrobił.', **_ATR_X},
        atr_rzadkie={'learning_rate_': 'długość kroku, której naprawdę użył (przy "auto")'},
    )
    N['FunctionTransformer'] = dict(
        modul='sklearn.preprocessing', haslo='metoda-ml-n-function-transformer',
        opis_tabeli='Zamienia zwykłą funkcję (np. np.log1p) w krok, który da się wstawić do Pipeline. Niczego się nie uczy — fit tylko zapamiętuje liczbę kolumn.',
        dane={'func': 'funkcja przekształcenia X, np. np.log1p (None = nic nie zmienia)'},
        wazne=[],
        czasem={'inverse_func': 'funkcja odwrotna (np. np.expm1) — potrzebna do inverse_transform.',
                'kw_args': 'słownik dodatkowych argumentów dla func, np. {"decimals": 1}.'},
        rzadkie={'validate': 'True = najpierw sprawdź i zamień X na tablicę liczb (gubi nazwy kolumn)', 'accept_sparse': 'True = przyjmuj macierz rzadką (przy validate=True)',
                 'check_inverse': 'True = sprawdź, czy inverse_func odwraca func', 'feature_names_out': '"one-to-one" = nazwy kolumn po kroku te same co przed (get_feature_names_out)',
                 'inv_kw_args': 'dodatkowe argumenty dla inverse_func'},
        atr_wazne=[], atr_czasem={**_ATR_X}, atr_rzadkie={},
    )
    N['FeatureUnion'] = dict(
        modul='sklearn.pipeline', haslo='metoda-ml-n-feature-union',
        opis_tabeli='Kilka przekształceń na TYCH SAMYCH kolumnach naraz, wyniki sklejone obok siebie (np. oryginał + PCA). Inaczej niż ColumnTransformer, który dzieli kolumny między narzędzia.',
        obiekt='import pandas as pd\nfrom sklearn.decomposition import PCA\nfrom sklearn.pipeline import FeatureUnion\nfrom sklearn.preprocessing import StandardScaler\n'
               'X = pd.DataFrame({"a": [1.0, 2, 3, 4], "b": [2.0, 1, 4, 3]})\no = FeatureUnion([("skala", StandardScaler()), ("pca", PCA(n_components=1))]).fit(X)',
        dane={'transformer_list': 'lista par (nazwa, przekształcenie) — każde dostaje cały X'},
        wazne=[],
        czasem={'n_jobs': '-1 = przekształcenia liczą się równolegle.', 'verbose': 'True = wypisuje czas każdego kroku.'},
        rzadkie={'transformer_weights': 'mnożnik wyniku każdego przekształcenia, np. {"pca": 2}'},
        atr_wazne=[], atr_czasem={**_ATR_X}, atr_rzadkie={},
    )
    N['VarianceThreshold'] = dict(
        modul='sklearn.feature_selection', haslo='metoda-ml-n-variance-threshold',
        opis_tabeli='Usuwa kolumny, które prawie się nie zmieniają (wariancja ≤ threshold) — taka kolumna niczego nie różnicuje. Nie patrzy na y.',
        wazne=['threshold'], czasem={}, rzadkie={},
        atr_wazne=[], atr_czasem={'variances_': 'wariancja każdej kolumny z treningu — porównywana z threshold.', **_ATR_X}, atr_rzadkie={},
    )
    N['SelectKBest'] = dict(
        modul='sklearn.feature_selection', haslo='metoda-ml-n-select-kbest',
        opis_tabeli='Ocenia każdą cechę OSOBNO testem z y (score_func) i zostawia k najlepszych.',
        wazne=['k'],
        czasem={'score_func': 'jak oceniać cechę: f_classif (domyślnie, klasyfikacja), f_regression (regresja), chi2 (liczby ≥ 0), mutual_info_classif (też zależności nieliniowe).'},
        rzadkie={},
        wpis={'scores_': 'scores_ / pvalues_', 'pvalues_': 'scores_ / pvalues_'},
        atr_wazne=[], atr_czasem={'scores_': 'ocena każdej cechy (np. statystyka F) — im wyżej, tym mocniej cecha wiąże się z y.',
                                  'pvalues_': 'p-value każdej oceny (małe = związek z y raczej nie jest przypadkiem).', **_ATR_X}, atr_rzadkie={},
    )
    N['RFE'] = dict(
        modul='sklearn.feature_selection', haslo='metoda-ml-n-rfe',
        opis_tabeli='Uczy model, wyrzuca najsłabszą cechę (najmniejsze coef_ / feature_importances_), uczy znowu… aż zostanie n_features_to_select cech.',
        obiekt='from sklearn.datasets import make_classification\nfrom sklearn.feature_selection import RFE\nfrom sklearn.linear_model import LogisticRegression\n'
               'X, y = make_classification(n_samples=100, n_features=6, n_informative=2, random_state=0)\nX = __import__("pandas").DataFrame(X).add_prefix("c")\no = RFE(LogisticRegression(), n_features_to_select=2).fit(X, y)',
        dane={'estimator': 'model, który ocenia cechy (musi mieć coef_ albo feature_importances_)'},
        wpis={'ranking_': 'ranking_ / support_', 'support_': 'ranking_ / support_'},
        wazne=['n_features_to_select'],
        czasem={'step': 'ile cech wyrzucać w jednej rundzie (domyślnie 1; ułamek, np. 0.1 = 10% cech naraz).',
                'verbose': 'ile komunikatów wypisuje (0 = nic).'},
        rzadkie={'importance_getter': 'skąd brać ważność cech ("auto" = coef_ albo feature_importances_)'},
        atr_wazne=[],
        atr_czasem={'ranking_': 'miejsce każdej cechy: 1 = zostawiona, 2 = wyrzucona jako ostatnia, 3 = przedostatnia…',
                    'support_': 'True / False dla każdej cechy: czy została.', 'estimator_': 'model nauczony na samych zostawionych cechach.',
                    'classes_': 'klasy z y.', **_ATR_X},
        atr_rzadkie={'n_features_': 'ile cech zostało'},
    )
    N['SelectFromModel'] = dict(
        modul='sklearn.feature_selection', haslo='metoda-ml-n-select-from-model',
        opis_tabeli='Uczy model RAZ i zostawia cechy, których ważność (coef_ / feature_importances_) przekracza próg.',
        obiekt='from sklearn.datasets import make_classification\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.feature_selection import SelectFromModel\n'
               'X, y = make_classification(n_samples=100, n_features=6, n_informative=2, random_state=0)\nX = __import__("pandas").DataFrame(X).add_prefix("c")\no = SelectFromModel(RandomForestClassifier(n_estimators=20, random_state=0)).fit(X, y)',
        dane={'estimator': 'model, którego ważności cech używasz — po fit musi mieć coef_ albo feature_importances_'},
        wazne=[],
        czasem={'threshold': 'próg ważności: domyślnie "mean" (średnia ważność; przy L1 — 1e-5), może być "median", "1.5*mean" albo liczba.',
                'max_features': 'najwyżej tyle cech zostawić (najważniejsze) — INNE znaczenie niż w lesie.'},
        bez_suwaka=['threshold', 'max_features'],
        rzadkie={'prefit': 'True = model już nauczony, nie ucz go drugi raz', 'norm_order': 'jak liczyć ważność, gdy coef_ ma kilka wierszy (3+ klasy)',
                 'importance_getter': 'skąd brać ważność cech ("auto" = coef_ albo feature_importances_)'},
        atr_wazne=[],
        atr_czasem={'estimator_': 'nauczony model, z którego wzięto ważności.', **_ATR_X},
        atr_rzadkie={'threshold_': 'liczba-próg, która naprawdę zadziałała (np. średnia ważność)'},
    )
    N['LabelEncoder'] = dict(
        modul='sklearn.preprocessing', haslo='metoda-sklearn-narzedzia-leksykon-17',
        opis_tabeli='Zamienia nazwy klas w y na numery 0, 1, 2… (alfabetycznie). Bez parametrów. Tylko dla y — dla cech X: OrdinalEncoder / OneHotEncoder.',
        obiekt='from sklearn.preprocessing import LabelEncoder\no = LabelEncoder().fit(["tak", "nie", "tak", "może"])',
        wazne=[], czasem={}, rzadkie={},
        atr_wazne=['classes_'], atr_czasem={}, atr_rzadkie={},
    )
    N['TargetEncoder'] = dict(
        modul='sklearn.preprocessing', haslo='metoda-ml-target-encoder',
        opis_tabeli='Zamienia kategorię na średnią y w tej kategorii (np. miasto → średnia cena w mieście), z ostrożnością dla rzadkich kategorii (smooth) i walidacją krzyżową w fit_transform.',
        obiekt='import pandas as pd\nfrom sklearn.preprocessing import TargetEncoder\nX = pd.DataFrame({"miasto": list("ABCA") * 10})\n'
               'o = TargetEncoder(random_state=0).fit(X, [300, 200, 250, 320] * 10)',
        wazne=[],
        czasem={'smooth': '"auto" (domyślnie) = sam dobiera; liczba = jak mocno ściągać średnią rzadkiej kategorii w stronę średniej ogólnej.',
                'cv': 'na ile części dzielić dane w fit_transform (domyślnie 5) — każdy wiersz kodowany średnimi z INNYCH części (bez wycieku).',
                'shuffle': 'True (domyślnie) = tasuj wiersze przed podziałem na części. Od sklearn 1.9 wycofywane — patrz random_state.',
                'random_state': 'ziarno tasowania — ten sam wynik przy każdym uruchomieniu. Od sklearn 1.9 wycofywane (w 1.11 zniknie); nowy sposób: cv=KFold(5, shuffle=True, random_state=0) — działa od 1.9, w przeglądarce jeszcze nie.',
                'categories': '"auto" (domyślnie) = kategorie z treningu; lista = podane ręcznie.'},
        rzadkie={'target_type': '"auto" (domyślnie) = sam rozpoznaje: liczba ("continuous"), 2 klasy ("binary"), 3+ klas ("multiclass")'},
        atr_wazne=[],
        atr_czasem={'encodings_': 'wyuczona liczba dla każdej kategorii (średnia y po wygładzeniu).', 'categories_': 'kategorie z treningu (w kolejności encodings_).', **_ATR_X},
        atr_rzadkie={'classes_': 'klasy y — tylko gdy y to klasy (przy y liczbowym brak)', 'target_mean_': 'średnia y z całego treningu — dostaje ją kategoria nieznana', 'target_type_': 'jaki typ y rozpoznał'},
    )

    for k, v in N.items():
        assert k not in MODELE, k
    MODELE.update(N)

    POZIOM2['alpha']['panel_model'] = 'Ridge'   # panel alpha: przełącznik Ridge / Lasso — model nie do odczytania z szablonu
    from modele_widok_panele8 import POZIOM2_8
    for n_, d_ in POZIOM2_8.items():
        if n_ in POZIOM2:
            for k_, v_ in d_.items():
                if k_ == 'tez_w': POZIOM2[n_].setdefault('tez_w', []).extend(v_)
                elif k_ == 'gdy_nie': POZIOM2[n_].setdefault('gdy_nie', {}).update(v_)
                else:
                    assert k_ not in POZIOM2[n_], f'{n_}.{k_} już jest w POZIOM2'
                    POZIOM2[n_][k_] = v_
        else:
            POZIOM2[n_] = d_
