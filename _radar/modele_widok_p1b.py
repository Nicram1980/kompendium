"""Przejrzystość P1b (Marcin 13.12): szczegóły parametrów przeniesione z akapitów opisu hasła do tabeli „Parametry i atrybuty”.
DOPISKI[model][parametr] = tekst dopisywany na końcu opisu wiersza (po „; ”) — tylko w tej jednej tabeli.
Wołane z _radar/modele_widok.py (nanies) przy generowaniu; `python _radar/modele_widok_p1b.py` nanosi od razu na data/modele-widok.js."""
DOPISKI = {
    'SimpleImputer': {'strategy': '"median" — odporna na skrajne wartości; "most_frequent" — działa też dla tekstu'},
    'TargetEncoder': {'smooth': '0 = bez wygładzania'},
    'DummyRegressor': {'strategy': '"mean" daje najmniejszy błąd w kwadracie, "median" — najmniejszy błąd bezwzględny (MAE) i jest odporna na skrajne wartości'},
    'Ridge': {'alpha': 'prawie 0 = zwykła LinearRegression; większe → linia gładsza'},
    'Lasso': {'alpha': 'większe → więcej wag równych 0'},
    'ElasticNet': {'l1_ratio': '1 = czyste Lasso, blisko 0 = prawie Ridge'},
    'RidgeCV': {'alphas': 'zwykle lepiej gęsta lista, np. np.logspace(-3, 3, 50)'},
    'ElasticNetCV': {'l1_ratio': 'lista = sprawdź każdą wartość'},
    'HuberRegressor': {'epsilon': 'większe → bliżej zwykłej regresji; w SVR to samo słowo znaczy co innego'},
    'GaussianProcessRegressor': {'kernel': 'domyślnie stała × RBF, bez szumu', 'normalize_y': 'przy y w setkach (np. cenach) prawie zawsze True'},
    'DecisionTreeRegressor': {'max_depth': 'None = bez limitu', 'min_samples_leaf': 'większe → szersze schodki, mniej szumu wykutego na pamięć'},
    'RandomForestRegressor': {'n_estimators': 'więcej = gładziej, ale wolniej; przeuczenia nie leczy', 'max_depth': 'None = do końca', 'min_samples_leaf': 'więcej → gładsze schodki'},
    'GradientBoostingRegressor': {'max_depth': '1 = „pień”, jedno pytanie'},
    'HistGradientBoostingRegressor': {'early_stopping': '"auto" = włącza się sam od 10 000 wierszy'},
    'KNeighborsRegressor': {'n_neighbors': 'mało → linia skacze za każdym punktem, dużo → gładka i spłaszczona'},
    'LogisticRegression': {'C': 'odwrotnie niż alpha w Ridge', 'class_weight': '"balanced" = błędy na rzadkiej klasie ważą więcej'},
    'SGDClassifier': {'loss': '"hinge" (domyślnie) = jak SVM, bez predict_proba; "log_loss" = regresja logistyczna, z szansami',
                      'alpha': 'przy learning_rate="optimal" także długość kroku (małe alpha → duże, skaczące kroki)'},
    'KNeighborsClassifier': {'n_neighbors': 'nieparzyste = bez remisów'},
    'DecisionTreeClassifier': {'max_depth': 'None = bez limitu', 'min_samples_leaf': 'większe → mniej wyjątków wykutych na pamięć'},
    'RandomForestClassifier': {'n_estimators': 'więcej → stabilniej, ale wolniej; las się od tego nie przeucza', 'max_depth': 'None = bez limitu'},
    'GradientBoostingClassifier': {'max_depth': 'zwykle 1–5'},
    'HistGradientBoostingClassifier': {'early_stopping': '"auto" włącza się dopiero powyżej 10 000 wierszy, True — zawsze (odkłada 10% treningu)'},
    'SVC': {'C': 'małe → szeroki pas, tolerancja błędów; duże → wąski pas, ryzyko przeuczenia', 'gamma': 'działa przy "rbf" i "poly"'},
    'Perceptron': {'max_iter': 'gdy prosta nie rozdzieli danych bezbłędnie, perceptron się nie uspokaja — wynik zależy od tego, kiedy przerwał'},
    'MLPClassifier': {'alpha': 'kara L2: większa → prostsza granica'},
    'ClassifierChain': {'order': 'albo własna lista, np. [1, 0]'},
    'KMeans': {'n_clusters': 'domyślnie 8 — prawie zawsze trzeba zmienić'},
    'HDBSCAN': {'labels_': '−1 = szum'},
    'TSNE': {'perplexity': 'mała = ciasne lokalne grupki, duża = bardziej ogólny obraz'},
    'VotingClassifier': {'voting': 'przy "soft" SVC tylko z probability=True'},
    'AdaBoostClassifier': {'n_estimators': 'kończy wcześniej, gdy model jest bezbłędny'},
    'CalibratedClassifierCV': {'method': '"isotonic" — od ok. 1000 wierszy'},
    'model.compile': {'optimizer': 'np. keras.optimizers.Adam(learning_rate=0.001)',
                      'loss': 'albo obiekt z keras.losses (from_logits=True, gdy na wyjściu nie ma sigmoid / softmax)',
                      'metrics': 'każda dostaje klucz w history.history (i val_…)'},
    'model.fit': {'epochs': 'drugie fit NIE zaczyna od zera — dokłada epoki', 'batch_size': 'None = 32', 'validation_data': 'ma pierwszeństwo przed validation_split'},
    'layers.GaussianNoise': {'stddev': 'w jednostkach danych'},
    'layers.RandomRotation': {'factor': '0.03 ≈ ±11°'},
    'layers.RandomTranslation': {'height_factor': '(−0.2, 0.0) = tylko w górę'},
    'layers.RandomErasing': {'fill_value': 'szum z zakresu value_range'},
    'layers.Conv2D': {'kernel_size': 'albo (3, 5)', 'activation': 'domyślnie None = warstwa liniowa, zwykle "relu"'},
    'layers.ZeroPadding2D': {'padding': '(pion, poziom) = osobno w pionie i w poziomie'},
    'layers.MaxPooling2D': {'strides': 'None = tyle co pool_size (okienka się nie nakładają)', 'padding': 'w poolingu: "valid" = niepełne okienko na brzegu odpada, "same" = zostaje'},
    'layers.AveragePooling2D': {'strides': 'None = tyle co pool_size'},
    'layers.Reshape': {'target_shape': 'Reshape((-1,)) działa jak Flatten'},
    'layers.Resizing': {'interpolation': '"nearest" — do masek klas'},
    'layers.Conv2DTranspose': {'padding': '"same" = wynik dokładnie strides razy większy; "valid" = (wejście − 1) · strides + kernel_size'},
    'unet': {'input_shape': 'inaczej mosty i dekoder mają różne rozmiary i Concatenate zgłasza błąd',
             'num_classes': 'przy 3+ zmień aktywację na softmax i stratę na sparse_categorical_crossentropy'},
    'RandomizedSearchCV': {'param_distributions': 'np. loguniform(0.01, 100) — równo na skali log', 'return_train_score': 'domyślnie False, bo kosztuje dodatkowe liczenie'},
    'layers.BatchNormalization': {'momentum': 'nowa średnia = 0.99 · stara + 0.01 · porcja'},
    'FunctionTransformer': {'func': 'musi zwrócić tyle samo wierszy'},
    'TransformedTargetRegressor': {'func': 'zawsze w parze z inverse_func: np.log / np.exp albo np.log1p / np.expm1'},
}
DOPISKI2 = {   # P1b-2: z akapitów „Ważne:”
    'ElasticNetCV': {'max_iter': 'tu często za mało — daj np. 10000'},
    'DecisionTreeRegressor': {'criterion': '"absolute_error" = mediana zamiast średniej'},
    'LogisticRegression': {'max_iter': 'przy ConvergenceWarning najpierw skaluj cechy'},
    'AgglomerativeClustering': {'compute_distances': 'potrzebne do dendrogramu (scipy.cluster.hierarchy.dendrogram)'},
    'StackingClassifier': {'final_estimator_': 'np. final_estimator_.coef_ — ile sędzia słucha każdego modelu'},
    'CalibratedClassifierCV': {'cv': '"prefit" = model już nauczony, poprawka na osobnych danych'},
    'TransformedTargetRegressor': {'regressor_': 'np. model.regressor_.coef_'},
}
for _m, _d in DOPISKI2.items():
    for _n, _x in _d.items():
        DOPISKI.setdefault(_m, {})
        DOPISKI[_m][_n] = DOPISKI[_m][_n] + '; ' + _x if _n in DOPISKI[_m] else _x
# ZAMIEN[model][parametr] = cały nowy opis wiersza (wspólny opis nie pasował do tego modelu)
ZAMIEN = {
    'TSNE': {'random_state': '„ziarno” losowania — ta sama liczba = za każdym razem ten sam układ punktów'},
    'RandomizedSearchCV': {'random_state': '„ziarno” losowania — ta sama liczba = za każdym razem te same wylosowane zestawy'},
    'layers.AveragePooling2D': {'pool_size': 'z jakiego okienka brać średnią: 2 = 2×2'},
    'layers.SpatialDropout2D': {'rate': 'jaka część MAP (kanałów) wypada w każdym kroku uczenia — w CNN zwykle 0.1–0.3'},
    'layers.Activation': {'activation': 'nazwa funkcji ("relu", "tanh", "sigmoid", "softmax", "gelu", "linear") albo sama funkcja, np. keras.activations.relu — jedyny parametr warstwy'},
    'layers.RandomContrast': {'factor': 'jak mocno: w Keras 3.15 kontrast tylko rośnie — × (1 + factor); para (a, b) = losowo od 1 + a do 1 + b (też tylko ≥ 1)'},
}


def _dopisz(co, extra):
    if extra in co: return co
    return co.rstrip().rstrip('.') + '; ' + extra


def nanies(wynik, bledy=None):
    for model, d in ZAMIEN.items():
        if model not in wynik:
            if bledy is not None: bledy.append(f'P1b: brak modelu {model}')
            continue
        for r in wynik[model]['parametry'] + wynik[model]['atrybuty']:
            if r['n'] in d: r['co'] = d[r['n']]
    for model, d in DOPISKI.items():
        if model not in wynik:
            if bledy is not None: bledy.append(f'P1b: brak modelu {model}')
            continue
        wiersze = {r['n']: r for r in wynik[model]['parametry'] + wynik[model]['atrybuty']}
        for n, extra in d.items():
            if n not in wiersze:
                if bledy is not None: bledy.append(f'P1b: {model} nie ma {n}')
                continue
            wiersze[n]['co'] = _dopisz(wiersze[n]['co'] or '', extra)


if __name__ == '__main__':
    import json, os
    P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'modele-widok.js')
    t = open(P, encoding='utf-8').read()
    pref = 'window.MODELE_WIDOK = '
    i = t.index(pref) + len(pref)
    w, j = json.JSONDecoder().raw_decode(t[i:])
    b = []
    nanies(w, b)
    open(P, 'w', encoding='utf-8').write(t[:i] + json.dumps(w, ensure_ascii=False) + t[i + j:])
    print('P1b naniesione', '| błędy:', b if b else 0)
