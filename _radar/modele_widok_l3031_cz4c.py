# -*- coding: utf-8 -*-
# Krok „Gotowe modele” cz. 4c (16.11.2026): tabele modeli z listy „tylko w treści” — keras.Sequential, keras.Model,
# XGBClassifier / XGBRegressor, LGBMClassifier / LGBMRegressor, CatBoostClassifier / CatBoostRegressor, smf.ols, smf.logit.
# Każdy model = własne hasło (spec: cz4/s4c.py w narzędziach testów). Wołane na końcu _radar/modele_widok_dane.py.
# Nowe pola (obsługa w _radar/modele_widok.py):
#   podpis_z — (moduł, klasa[, metoda]) skąd wziąć podpis, gdy klasa ma tylko *args / **kwargs (XGBClassifier → XGBModel, keras.Model → Functional)
#   reszta   — opis wspólny dla parametrów spoza grup (CatBoost ma ponad 100 parametrów) — idą do „rzadkie”
import json, os

_X = {'n_features_in_': 'ile kolumn miało X przy fit (predict musi dostać tyle samo).'}

# ---------------------------------------------------------------------------------------------------- XGBoost
_XGB_KROTKO = {
    'n_estimators': 'ile drzew model buduje po kolei — każde poprawia błędy poprzednich (None = 100)',
    'learning_rate': 'jak duży krok robi każde drzewo (None = 0.3); mniejszy krok = potrzeba więcej drzew, zwykle lepszy wynik',
    'max_depth': 'ile pytań po kolei może zadać jedno drzewo (None = 6) — w boostingu drzewa są krótkie',
    'early_stopping_rounds': 'ile drzew bez poprawy na eval_set czekać, zanim model przestanie (None = buduje wszystkie); zbiór do sprawdzania podajesz w fit(…, eval_set=[(X_val, y_val)])',
}
_XGB_CZASEM = {
    'subsample': 'jaką część wierszy dostaje każde drzewo (None = 1.0 = wszystkie); 0.8 — mniej przeuczenia.',
    'colsample_bytree': 'jaką część cech (kolumn) losuje każde drzewo (None = 1.0); 0.8 przy wielu cechach.',
    'min_child_weight': 'najmniejsza „waga” liścia (w regresji ≈ liczba wierszy; None = 1) — większa = większe liście, mniej przeuczenia.',
    'reg_lambda': 'kara L2 za duże wartości w liściach (None = 1) — łagodzi skrajne poprawki jednego drzewa.',
    'reg_alpha': 'kara L1 za wartości w liściach (None = 0) — może zerować małe poprawki.',
    'gamma': 'INNE znaczenie niż w SVC: o ile musi spaść błąd, żeby drzewo w ogóle zadało kolejne pytanie (None = 0); większe = drzewa przycinane.',
    'eval_metric': 'miara liczona na eval_set po każdym drzewie, np. "logloss", "auc", "rmse" — według niej działa early_stopping_rounds.',
    'random_state': '„ziarno” losowania wierszy i cech (subsample, colsample_bytree) — ta sama liczba = ten sam model.',
    'n_jobs': 'na ilu rdzeniach procesora liczyć (None = wszystkie); wynik ten sam.',
}
_XGB_RZADKIE = {
    'objective': 'co model minimalizuje: "binary:logistic" (2 klasy), "multi:softprob" (3+ klasy, wybiera sam), "reg:squarederror" (regresja), "reg:absoluteerror" (MAE)',
    'max_leaves': 'najwyżej tyle liści w drzewie (None = 0 = bez limitu) — ma sens z grow_policy="lossguide"',
    'max_bin': 'na ile „przedziałów” dzielić każdą cechę liczbową przy szukaniu podziałów (None = 256)',
    'grow_policy': '"depthwise" (domyślnie) — drzewo rośnie poziomami; "lossguide" — od najlepszego liścia (jak LightGBM)',
    'verbosity': '0 = cicho, 1 = ostrzeżenia, 2 = informacje, 3 = wszystko',
    'booster': '"gbtree" (domyślnie) — drzewa; "dart" — drzewa z Dropout; "gblinear" — model liniowy zamiast drzew',
    'tree_method': '"hist" (domyślnie) — szybkie liczenie na przedziałach; "exact" — dokładne, wolne',
    'max_delta_step': 'najwyżej o tyle może się zmienić wartość liścia (None = 0 = bez limitu) — pomaga przy bardzo rzadkiej klasie',
    'sampling_method': 'jak losować wiersze przy subsample: "uniform" (domyślnie) albo "gradient_based" (tylko GPU)',
    'colsample_bylevel': 'część cech losowana na każdy poziom drzewa (mnoży się z colsample_bytree)',
    'colsample_bynode': 'część cech losowana przy każdym pytaniu (jak max_features w lesie losowym)',
    'scale_pos_weight': 'jak ważna jest klasa 1 względem klasy 0 (None = 1) — w regresji nieużywane',
    'base_score': 'od jakiej wartości zaczyna przewidywanie, zanim powstanie pierwsze drzewo (None = liczone z danych)',
    'missing': 'jaka wartość w X oznacza brak (None = np.nan) — XGBoost sam wybiera, w którą gałąź idą braki',
    'num_parallel_tree': 'ile drzew naraz w jednej rundzie (>1 = las losowy w środku boostingu)',
    'monotone_constraints': 'wymuś kierunek: cecha może tylko podnosić (1) albo tylko obniżać (−1) wynik, np. metraż → cena',
    'interaction_constraints': 'które cechy mogą występować razem w jednym drzewie',
    'importance_type': 'co liczy feature_importances_: "gain" (domyślnie w drzewach) — o ile podziały na cesze poprawiły wynik; "weight" — ile razy cecha była użyta',
    'device': '"cpu" (domyślnie) albo "cuda" — liczenie na karcie graficznej',
    'validate_parameters': 'True = ostrzeż o nieznanych parametrach (literówki)',
    'enable_categorical': 'True = kolumny pandas typu "category" bez kodowania (XGBoost sam je dzieli)',
    'feature_types': 'typy kolumn podane ręcznie ("q" = liczba, "c" = kategoria)',
    'feature_weights': 'waga każdej cechy przy losowaniu colsample_*',
    'max_cat_to_onehot': 'kategorie z mniejszą liczbą wartości dzielone jak one-hot (z enable_categorical)',
    'max_cat_threshold': 'najwięcej kategorii w jednym podziale (z enable_categorical)',
    'multi_strategy': '"one_output_per_tree" (domyślnie) albo "multi_output_tree" — przy kilku wyjściach naraz',
    'callbacks': 'lista obiektów wołanych po każdym drzewie (np. xgboost.callback.EarlyStopping z własnymi ustawieniami)',
}
_XGB_ATR_C = {
    'best_iteration': 'numer najlepszego drzewa na eval_set (od 0) — tylko po fit z early_stopping_rounds; predict sam bierze drzewa do niego.',
    'n_features_in_': _X['n_features_in_'],
}
_XGB_ATR_R = {
    'best_score': 'wynik eval_metric dla best_iteration',
    'evals_result_': 'cała krzywa: eval_metric po każdym drzewie dla każdego zbioru z eval_set (do wykresu)',
    'intercept_': 'wartość startowa (base_score) po fit',
    'booster': 'nazwa rodzaju modelu ("gbtree" po zbudowaniu); sam obiekt drzew: model.get_booster()',
}
_XGB_WPIS = {'best_score': 'best_iteration'}


def _xgb(klasa, haslo, opis, klas):
    rz = dict(_XGB_RZADKIE)
    cz = dict(_XGB_CZASEM)
    if klas:
        cz['scale_pos_weight'] = rz.pop('scale_pos_weight').replace(' — w regresji nieużywane', '') + ' — przy rzadkiej klasie 1 ustaw: liczba zer / liczba jedynek.'
    atr_w = ['feature_importances_'] + (['classes_'] if klas else [])
    atr_c = dict(_XGB_ATR_C)
    if klas: atr_c['n_classes_'] = 'ile jest klas (to samo co len(classes_)).'
    dane = ('from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=120, n_features=5, random_state=0)' if klas else
            'from sklearn.datasets import make_regression\nX, y = make_regression(n_samples=120, n_features=5, random_state=0)')
    return dict(
        biblioteka='xgboost', modul='xgboost', klasa=klasa, wywolanie=f'XGB{"Classifier" if klas else "Regressor"}(…)', haslo=haslo, opis_tabeli=opis,
        podpis_z=('xgboost', 'XGBModel', '__init__'),
        obiekt=('import xgboost\n' + dane + f'\no = xgboost.{klasa}(n_estimators=20, early_stopping_rounds=5)\n'
                'o.fit(X[:90], y[:90], eval_set=[(X[90:], y[90:])], verbose=False)'),
        wazne=['n_estimators', 'learning_rate', 'max_depth', 'early_stopping_rounds'],
        krotko=dict(_XGB_KROTKO, feature_importances_='jak bardzo drzewa korzystały z każdej cechy (razem = 1) — domyślnie liczone jako „zysk” z podziałów',
                    classes_='klasy w kolejności kolumn predict_proba (XGBoost chce klas 0, 1, 2… — napisy zamień LabelEncoder)'),
        czasem=cz, rzadkie=rz, bez_suwaka=['feature_importances_', 'classes_', 'gamma'],
        atr_wazne=atr_w, atr_czasem=atr_c, atr_rzadkie=dict(_XGB_ATR_R), wpis=dict(_XGB_WPIS),
    )


# ---------------------------------------------------------------------------------------------------- LightGBM
def _lgbm(klasa, haslo, opis, klas):
    cz = {
        'max_depth': 'limit pytań po kolei (domyślnie -1 = bez limitu — wielkość drzewa trzyma num_leaves); przy małych danych 3–6.',
        'subsample': 'część wierszy na drzewo (domyślnie 1.0) — DZIAŁA tylko razem z subsample_freq > 0 (np. 1)!',
        'colsample_bytree': 'część cech (kolumn) losowana do każdego drzewa (domyślnie 1.0).',
        'reg_lambda': 'kara L2 za duże wartości w liściach (domyślnie 0 = bez kary).',
        'reg_alpha': 'kara L1 za wartości w liściach (domyślnie 0).',
        'min_child_samples': 'najmniej wierszy w liściu (domyślnie 20) — jak min_samples_leaf w sklearn; przy małych danych zmniejsz.',
        'random_state': '„ziarno” losowania (subsample, colsample_bytree) — ta sama liczba = ten sam model.',
        'n_jobs': 'na ilu rdzeniach liczyć (None = wszystkie).',
    }
    if klas: cz['class_weight'] = 'jak ważna jest każda klasa: "balanced" — rzadka klasa waży więcej (jak w sklearn).'
    rz = {
        'boosting_type': '"gbdt" (domyślnie) — zwykły boosting; "dart" — z Dropout drzew; "rf" — las losowy',
        'subsample_for_bin': 'na ilu wierszach (domyślnie 200 000) liczyć przedziały cech',
        'objective': 'co model minimalizuje (None = "binary" / "multiclass" w klasyfikacji, "regression" w regresji; też "mae", "huber", "quantile")',
        'min_split_gain': 'o ile musi spaść błąd, żeby zadać kolejne pytanie (domyślnie 0) — jak gamma w XGBoost',
        'min_child_weight': 'najmniejsza „waga” liścia (domyślnie 0.001) — zwykle zamiast niej min_child_samples',
        'subsample_freq': 'co ile drzew losować nowe wiersze (domyślnie 0 = subsample WYŁĄCZONY; 1 = przy każdym drzewie)',
        'importance_type': '"split" (domyślnie) — ile razy cecha była pytaniem; "gain" — o ile poprawiła wynik (jak w XGBoost)',
    }
    if not klas: rz['class_weight'] = 'w regresji nieużywane'
    atr_r = {'best_score_': 'wynik miary dla najlepszego drzewa (słownik: zbiór → miara → liczba)',
             'evals_result_': 'cała krzywa miary po każdym drzewie dla eval_set (do wykresu)',
             'booster_': 'surowy model LightGBM (lightgbm.Booster) — zapis, wykres drzewa',
             'feature_name_': 'nazwy cech (z DataFrame albo Column_0, Column_1…)', 'fitted_': 'True po fit',
             'n_estimators_': 'ile drzew naprawdę zbudowano (po early stopping mniej niż n_estimators)', 'n_iter_': 'to samo co n_estimators_',
             'n_features_': 'to samo co n_features_in_', 'objective_': 'cel użyty przy nauce (np. "binary")'}
    if klas: atr_r['n_classes_'] = 'ile jest klas'
    dane = ('from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=120, n_features=5, random_state=0)' if klas else
            'from sklearn.datasets import make_regression\nX, y = make_regression(n_samples=120, n_features=5, random_state=0)')
    return dict(
        biblioteka='lightgbm', modul='lightgbm', klasa=klasa, wywolanie=f'LGBM{"Classifier" if klas else "Regressor"}(…)', haslo=haslo, opis_tabeli=opis,
        obiekt=('import lightgbm\n' + dane + f'\no = lightgbm.{klasa}(n_estimators=20, verbose=-1)\n'
                'o.fit(X[:90], y[:90], eval_set=[(X[90:], y[90:])], callbacks=[lightgbm.early_stopping(5, verbose=False)])'),
        wazne=['n_estimators', 'learning_rate', 'num_leaves'],
        krotko={'n_estimators': 'ile drzew model buduje po kolei (domyślnie 100)',
                'learning_rate': 'jak duży krok robi każde drzewo (domyślnie 0.1); mniejszy = więcej drzew',
                'num_leaves': 'najwięcej liści w jednym drzewie (domyślnie 31) — główne pokrętło wielkości drzewa w LightGBM',
                'feature_importances_': 'jak ważna jest każda cecha — UWAGA: domyślnie liczba użyć cechy (importance_type="split"), nie ułamki sumujące się do 1',
                'classes_': 'klasy w kolejności kolumn predict_proba'},
        czasem=cz, rzadkie=rz, bez_suwaka=['num_leaves', 'feature_importances_', 'classes_'],
        atr_wazne=['feature_importances_'] + (['classes_'] if klas else []),
        atr_czasem={'best_iteration_': 'numer najlepszego drzewa na eval_set (od 1) — po fit z callbacks=[lightgbm.early_stopping(n)].', **_X},
        atr_rzadkie=atr_r, wpis={'best_iteration_': 'best_iteration', 'best_score_': 'best_iteration'},
    )


# ---------------------------------------------------------------------------------------------------- CatBoost
_CB_RZADKIE = {
    'l2_leaf_reg': 'kara L2 za wartości w liściach (None = 3) — to samo co reg_lambda',
    'loss_function': 'co model minimalizuje: "Logloss" (2 klasy), "MultiClass", "RMSE" (regresja), "MAE", "Quantile:alpha=0.9"…',
    'auto_class_weights': '"Balanced" — rzadka klasa waży więcej (jak class_weight="balanced" w sklearn)',
    'class_weights': 'wagi klas podane ręcznie, np. [1, 5]',
    'scale_pos_weight': 'jak ważna jest klasa 1 względem klasy 0 (jak w XGBoost)',
    'class_names': 'nazwy klas w ustalonej kolejności',
    'classes_count': 'ile klas (zwykle CatBoost liczy sam)',
    'random_seed': '„ziarno” losowania — to samo co random_state',
    'one_hot_max_size': 'kategorie z najwyżej tyloma wartościami kodowane jak one-hot, reszta — średnią celu',
    'border_count': 'na ile przedziałów dzielić cechy liczbowe (None = 254) — to samo co max_bin',
    'rsm': 'część cech losowana przy każdym podziale (None = 1) — to samo co colsample_bylevel',
    'bootstrap_type': 'jak losować wiersze: "Bayesian" (domyślnie przy CPU), "Bernoulli", "MVS", "No"',
    'bagging_temperature': 'siła losowania wierszy przy bootstrap_type="Bayesian" (0 = bez losowania, 1 = domyślnie)',
    'random_strength': 'ile losowości dodać przy wyborze podziału (None = 1) — chroni przed przeuczeniem',
    'grow_policy': '"SymmetricTree" (domyślnie) — na całym poziomie to samo pytanie; "Depthwise", "Lossguide" — jak w XGBoost / LightGBM',
    'use_best_model': 'True (domyślnie przy eval_set) — po nauce zostaw drzewa tylko do najlepszego',
    'od_type': 'rodzaj zatrzymania: "Iter" (jak early_stopping_rounds) albo "IncToDec"',
    'od_wait': 'to samo co early_stopping_rounds (stara nazwa)',
    'od_pval': 'próg zatrzymania dla od_type="IncToDec"',
    'nan_mode': 'braki w liczbach: "Min" (domyślnie) — traktuj jak najmniejszą wartość; "Max"; "Forbidden" — błąd',
    'logging_level': '"Silent", "Verbose", "Info", "Debug" — to samo co verbose',
    'silent': 'True = bez wypisywania (to samo co verbose=0)',
    'metric_period': 'co ile drzew liczyć i wypisywać miary (szybsza nauka przy dużych zbiorach)',
    'thread_count': 'na ilu rdzeniach liczyć (-1 = wszystkie) — to samo co n_jobs',
    'task_type': '"CPU" (domyślnie) albo "GPU"',
    'allow_writing_files': 'False = nie zapisuj folderu catboost_info na dysku (domyślnie zapisuje!)',
    'train_dir': 'folder na pliki z nauki (domyślnie catboost_info)',
    'text_features': 'kolumny z tekstem — CatBoost sam zamieni je na liczby',
    'embedding_features': 'kolumny z wektorami (embeddingi)',
    'ignored_features': 'kolumny, których model ma nie używać',
    'monotone_constraints': 'wymuś kierunek wpływu cechy (jak w XGBoost)',
    'custom_metric': 'dodatkowe miary liczone przy nauce (tylko do podglądu)',
    'max_ctr_complexity': 'ile kolumn kategorii łączyć w jedną parę / trójkę (None = 4) — CatBoost sam tworzy kombinacje kategorii',
    'boosting_type': '"Ordered" — wolniej, mniej przeuczenia na małych danych; "Plain" — klasyczny',
    'has_time': 'True = wiersze są w kolejności czasu — nie mieszaj ich przy kodowaniu kategorii',
    'max_depth': 'to samo co depth', 'n_estimators': 'to samo co iterations', 'num_boost_round': 'to samo co iterations', 'num_trees': 'to samo co iterations',
    'eta': 'to samo co learning_rate', 'reg_lambda': 'to samo co l2_leaf_reg', 'objective': 'to samo co loss_function', 'max_bin': 'to samo co border_count',
    'colsample_bylevel': 'to samo co rsm', 'min_child_samples': 'to samo co min_data_in_leaf', 'min_data_in_leaf': 'najmniej wierszy w liściu (tylko przy grow_policy "Depthwise" / "Lossguide")',
    'max_leaves': 'najwięcej liści (tylko przy grow_policy="Lossguide")', 'num_leaves': 'to samo co max_leaves',
    'subsample': 'część wierszy na drzewo (przy bootstrap_type "Bernoulli" / "MVS")',
    'callback': 'obiekty wołane po każdym drzewie',
    'eval_fraction': 'jaką część treningu sam odłożyć na eval_set (zamiast podawać eval_set)',
}
_CB_RESZTA = 'rzadko zmieniany (szczegóły techniczne CatBoost: kodowanie kategorii, liczenie na GPU, zapis migawek) — opis w dokumentacji CatBoost'


def _cb(klasa, haslo, opis, klas):
    rz = {k: v for k, v in _CB_RZADKIE.items() if klas or k not in ('auto_class_weights', 'class_weights', 'scale_pos_weight', 'class_names', 'classes_count', 'callback')}
    atr_r = {'best_score_': 'wynik miar dla najlepszego drzewa (słownik: "learn" / "validation" → miara → liczba)',
             'evals_result_': 'cała krzywa miar po każdym drzewie (do wykresu)',
             'feature_names_': 'nazwy cech (z DataFrame albo "0", "1"…)', 'random_seed_': 'ziarno użyte przy nauce'}
    dane = ('from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=120, n_features=5, random_state=0)' if klas else
            'from sklearn.datasets import make_regression\nX, y = make_regression(n_samples=120, n_features=5, random_state=0)')
    return dict(
        biblioteka='catboost', modul='catboost', klasa=klasa, wywolanie=f'CatBoost{"Classifier" if klas else "Regressor"}(…)', haslo=haslo, opis_tabeli=opis,
        obiekt=('import catboost\n' + dane + f'\no = catboost.{klasa}(iterations=20, verbose=0, allow_writing_files=False)\n'
                'o.fit(X[:90], y[:90], eval_set=(X[90:], y[90:]), early_stopping_rounds=5)'),
        wazne=['iterations', 'learning_rate', 'depth', 'cat_features'],
        krotko={'iterations': 'ile drzew zbudować po kolei (None = 1000) — to samo co n_estimators',
                'learning_rate': 'krok każdego drzewa (None = CatBoost dobiera sam, zwykle ok. 0.03–0.1 — zobacz learning_rate_)',
                'depth': 'głębokość drzewa (None = 6); drzewa są „symetryczne” — na całym poziomie to samo pytanie',
                'cat_features': 'które kolumny to kategorie (nazwy albo numery) — CatBoost sam je zakoduje, bez OneHotEncoder',
                'feature_importances_': 'jak ważna jest każda cecha (razem = 100, nie 1!)',
                'classes_': 'klasy w kolejności kolumn predict_proba (mogą być napisy)'},
        czasem={'early_stopping_rounds': 'ile drzew bez poprawy na eval_set czekać, zanim model przestanie (jak w XGBoost).',
                'eval_metric': 'miara do zatrzymania i wypisywania, np. "AUC", "Logloss", "RMSE".',
                'random_state': '„ziarno” losowania — to samo co random_seed.',
                'verbose': 'domyślnie wypisuje wynik PO KAŻDYM drzewie (1000 linijek!) — verbose=0 albo verbose=100 (co 100 drzew).'},
        rzadkie=rz, reszta=_CB_RESZTA, bez_suwaka=['iterations', 'depth', 'cat_features', 'feature_importances_', 'classes_'],
        atr_wazne=['feature_importances_'] + (['classes_'] if klas else []),
        atr_czasem={'best_iteration_': 'numer najlepszego drzewa na eval_set (od 0); model zostawia drzewa tylko do niego (use_best_model).', **_X},
        atr_rzadkie=dict(atr_r, tree_count_='ile drzew zostało w modelu (po early stopping: best_iteration_ + 1)',
                         learning_rate_='krok, którego model naprawdę użył (gdy learning_rate=None — dobrany przez CatBoost)'),
        wpis={'best_iteration_': 'best_iteration', 'best_score_': 'best_iteration'},
    )


def dodaj(MODELE, POZIOM2):
    N = {}
    # ------------------------------------------------------------------------------------------------ Keras
    _ATR_K = {'trainable_weights': 'lista wag, które zmienia uczenie', 'non_trainable_weights': 'wagi, których uczenie nie zmienia (np. zapamiętane średnie BatchNorm)',
              'inputs': 'lista wejść (KerasTensor) — do budowy nowego modelu: keras.Model(model.inputs, …)',
              'outputs': 'lista wyjść — dalej dokładasz własne warstwy', 'input_shape': 'kształt wejścia, np. (None, 30) — None = dowolna liczba wierszy',
              'output_shape': 'kształt wyjścia, np. (None, 1)', 'name': 'nazwa w model.summary() (np. "sequential")'}
    N['keras.Sequential'] = dict(
        biblioteka='keras', modul='keras', klasa='Sequential', wywolanie='keras.Sequential([…])', haslo='metoda-ml-keras-sequential-model',
        opis_tabeli='Sieć z warstw ułożonych jedna za drugą — dane płyną jedną ścieżką. Najczęściej podajesz tylko listę warstw (zaczynając od keras.Input).',
        podpis_z=('keras', 'Sequential', '__init__'), po='zbudowaniu (od razu, gdy lista zaczyna się od keras.Input)',
        obiekt='import keras\nfrom keras import layers\no = keras.Sequential([keras.Input(shape=(30,)), layers.Dense(16), layers.Dense(1)])',
        dane={'layers': 'lista warstw po kolei: [keras.Input(shape=(30,)), layers.Dense(16, activation="relu"), layers.Dense(1)] — albo pusto i model.add(…)'},
        wazne=[], czasem={},
        rzadkie={'trainable': 'True (domyślnie) — wagi się uczą; False — cały model zamrożony', 'name': 'nazwa modelu w summary()'},
        bez_suwaka=['layers', 'trainable'],
        atr_wazne=['layers', 'trainable'],
        krotko={'layers': 'lista warstw (bez keras.Input) — model.layers[0] to pierwsza warstwa Dense',
                'trainable': 'True — wagi się uczą; model.trainable = False zamraża cały model'},
        atr_czasem={}, atr_rzadkie=dict(_ATR_K),
        wpis={'input_shape': 'output_shape / input_shape', 'output_shape': 'output_shape / input_shape',
              'trainable_weights': 'trainable_weights / non_trainable_weights', 'non_trainable_weights': 'trainable_weights / non_trainable_weights'},
    )
    N['keras.Model'] = dict(
        biblioteka='keras', modul='keras', klasa='Model', wywolanie='keras.Model(inputs, outputs)', haslo='metoda-ml-keras-model',
        opis_tabeli='Sieć z warstw połączonych „ręcznie” (Functional API): mówisz tylko, gdzie są wejścia i wyjście, a Keras sam odczytuje drogę między nimi — może mieć kilka wejść, rozgałęzienia i skróty.',
        podpis_z=('keras.src.models.functional', 'Functional', '__init__'), po='zbudowaniu (od razu)',
        obiekt=('import keras\nfrom keras import layers\nliczby = keras.Input(shape=(30,))\nkategoria = keras.Input(shape=(5,))\n'
                'x = layers.Concatenate()([liczby, kategoria])\no = keras.Model(inputs=[liczby, kategoria], outputs=layers.Dense(1)(x))'),
        dane={'inputs': 'wejście albo lista wejść: keras.Input(shape=(30,)) — tyle tablic podasz potem w fit / predict',
              'outputs': 'wynik ostatniej warstwy (np. wyj = layers.Dense(1)(x)) albo lista wyników przy kilku wyjściach'},
        wazne=[], czasem={}, rzadkie={'name': 'nazwa modelu w summary()'},
        bez_suwaka=['layers', 'trainable'],
        atr_wazne=['layers', 'trainable'],
        krotko={'layers': 'lista warstw — w Functional pierwsze są InputLayer (po jednej na wejście)',
                'trainable': 'True — wagi się uczą; model.trainable = False zamraża cały model (np. bazę w transfer learning)'},
        atr_czasem={}, atr_rzadkie=dict(_ATR_K, name='nazwa w model.summary() (np. "functional")', inputs='lista wejść — przy dwóch wejściach dwa elementy', input_shape='kształt wejścia; przy kilku wejściach lista, np. [(None, 30), (None, 5)]'),
        wpis=dict(N['keras.Sequential']['wpis']),
    )
    # ------------------------------------------------------------------------------------------------ boosting z bibliotek
    N['xgboost.XGBClassifier'] = _xgb('XGBClassifier', 'metoda-ml-xgb-classifier',
        'Boosting drzew z biblioteki xgboost: drzewa budowane po kolei, każde poprawia błędy poprzednich, z karą za zbyt duże drzewa. Używasz jak modelu sklearn (fit / predict).', True)
    N['xgboost.XGBRegressor'] = _xgb('XGBRegressor', 'metoda-ml-xgb-regressor',
        'Ten sam boosting XGBoost, ale przewiduje liczby (cena, czas). Strata domyślnie: kwadrat błędu ("reg:squarederror").', False)
    N['lightgbm.LGBMClassifier'] = _lgbm('LGBMClassifier', 'metoda-ml-lgbm-classifier',
        'Boosting drzew z biblioteki lightgbm — bardzo szybki na dużych danych: drzewa rosną od najlepszego liścia (num_leaves), a cechy dzieli na przedziały.', True)
    N['lightgbm.LGBMRegressor'] = _lgbm('LGBMRegressor', 'metoda-ml-lgbm-regressor',
        'Ten sam boosting LightGBM, ale przewiduje liczby. Strata domyślnie: kwadrat błędu (objective="regression").', False)
    N['catboost.CatBoostClassifier'] = _cb('CatBoostClassifier', 'metoda-ml-catboost-classifier',
        'Boosting drzew z biblioteki catboost — sam koduje kolumny z kategoriami (cat_features) i dobrze działa na domyślnych ustawieniach. Ponad 100 parametrów — większość zostawiasz.', True)
    N['catboost.CatBoostRegressor'] = _cb('CatBoostRegressor', 'metoda-ml-catboost-regressor',
        'Ten sam boosting CatBoost, ale przewiduje liczby. Strata domyślnie: "RMSE".', False)
    # ------------------------------------------------------------------------------------------------ statsmodels — formuły
    for nazwa, klasa, haslo, opis, y_ in (
            ('smf.ols', 'ols', 'metoda-ml-smf-ols',
             'Regresja liniowa zapisana formułą „y ~ x1 + x2”: kolumny bierze z tabeli po nazwach, stałą (const) dodaje sam, napisy zamienia na kolumny 0/1. Liczy dopiero .fit() — dalej tak samo jak sm.OLS.', 'cena'),
            ('smf.logit', 'logit', 'metoda-ml-smf-logit',
             'Regresja logistyczna zapisana formułą „y ~ x1 + x2” (y = 0 / 1): stałą dodaje sam, napisy zamienia na kolumny 0/1. Liczy dopiero .fit(disp=0) — dalej tak samo jak sm.Logit.', 'zdal')):
        N[nazwa] = dict(
            biblioteka='statsmodels', modul='statsmodels.formula.api', klasa=klasa, wywolanie=f'{nazwa}("{y_} ~ …", data=df)', haslo=haslo, opis_tabeli=opis,
            po='zbudowaniu (model jeszcze bez wyniku — wynik daje .fit())',
            obiekt=('import pandas as pd\nimport statsmodels.formula.api as smf\n'
                    + ('df = pd.DataFrame({"cena": [148, 147, 192, 200, 246, 248, 268, 300], "metraz": [30, 38, 45, 52, 60, 68, 75, 85]})\no = smf.ols("cena ~ metraz", data=df)'
                       if klasa == 'ols' else
                       'df = pd.DataFrame({"zdal": [0, 0, 1, 0, 0, 1, 0, 1, 1, 1], "godziny": [1, 2, 2, 3, 4, 5, 5, 6, 7, 8]})\no = smf.logit("zdal ~ godziny", data=df)')),
            dane={'formula': f'napis „{y_} ~ cecha1 + cecha2”: po lewej to, co przewidujesz, po prawej cechy; C(kolumna) — kategoria, np.log(x) — przekształcenie, a:b — iloczyn cech',
                  'data': 'tabela pandas z kolumnami o nazwach z formuły'},
            wazne=[], czasem={'subset': 'INNE znaczenie niż w pandas: które WIERSZE wziąć (maska True / False albo numery wierszy), np. subset=df["miasto"] == "Poznań".'},
            rzadkie={'drop_cols': 'kolumny do usunięcia z gotowej macierzy cech (np. jedna z kolumn kategorii)'},
            atr_wazne=[], atr_czasem={'nobs': 'ile wierszy wzięło udział (po wyrzuceniu braków).'} if klasa == 'ols' else {},
            atr_rzadkie={'formula': 'formuła, z której zbudowano model', 'endog_names': 'nazwa kolumny y', 'exog_names': 'nazwy kolumn X — już ze stałą Intercept i kolumnami 0/1 kategorii',
                         'k_constant': '1 = model ma stałą (Intercept)'},
        )
    for k, v in N.items():
        assert k not in MODELE, k
        MODELE[k] = v

    def tez(n, model, tekst):
        if n in POZIOM2: POZIOM2[n].setdefault('tez_w', []).append((model, tekst))
    tez('n_estimators', 'xgboost.XGBClassifier', 'inaczej: drzewa boostingu po kolei (domyślnie None = 100) — za dużo drzew może przeuczyć; dobierasz razem z learning_rate albo early_stopping_rounds')
    tez('n_estimators', 'lightgbm.LGBMClassifier', 'inaczej: drzewa boostingu po kolei (domyślnie 100)')
    tez('learning_rate', 'xgboost.XGBClassifier', 'tak samo (domyślnie None = 0.3 — większy krok niż w sklearn)')
    tez('learning_rate', 'lightgbm.LGBMClassifier', 'tak samo (domyślnie 0.1)')
    tez('learning_rate', 'catboost.CatBoostClassifier', 'tak samo, ale None = CatBoost dobiera krok sam (learning_rate_ po fit)')
    tez('max_depth', 'xgboost.XGBClassifier', 'tak samo (domyślnie None = 6)')
    tez('max_depth', 'lightgbm.LGBMClassifier', 'inaczej: domyślnie -1 = bez limitu — wielkość drzewa trzyma num_leaves')
    tez('subsample', 'lightgbm.LGBMClassifier', 'tak samo, ale działa dopiero z subsample_freq > 0')
    tez('gamma', 'xgboost.XGBClassifier', 'INNE znaczenie: o ile musi spaść błąd, żeby drzewo zadało kolejne pytanie (domyślnie None = 0)')
    tez('random_state', 'catboost.CatBoostClassifier', 'tak samo (to samo co random_seed)')
    tez('verbose', 'catboost.CatBoostClassifier', 'INNE: bez ustawienia wypisuje wynik po każdym drzewie — verbose=0 wycisza')
    tez('subset', 'smf.ols', 'INNE znaczenie: które WIERSZE tabeli wziąć do modelu (maska albo numery)')
    tez('n_jobs', 'xgboost.XGBClassifier', 'tak samo (None = wszystkie rdzenie)')
    # panel early_stopping_rounds = panel hasła metoda-ml-xgboost-lightgbm (zapisuje buduj4c.py)
    plik = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'modele_widok_cz4c_panele.json')
    if os.path.exists(plik):
        for n, d in json.load(open(plik, encoding='utf-8')).items():
            assert n not in POZIOM2 or not POZIOM2[n].get('sterowanie'), n
            POZIOM2.setdefault(n, {}).update(d)
