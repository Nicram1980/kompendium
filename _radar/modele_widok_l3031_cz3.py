# -*- coding: utf-8 -*-
# Krok „Warstwy CNN” cz. 3 (modele z treści) (15.11.2026): tabele modeli sklearn, które dotąd były tylko w treści haseł
# (DBSCAN, QuantileRegressor, NearestNeighbors, GaussianProcessRegressor, Perceptron, CountVectorizer)
# + „rodzeństwo” (HDBSCAN, AgglomerativeClustering, TfidfVectorizer). Każdy model = własne hasło.
# Panele ★ (eps, min_samples, quantile, ngram_range, min_df) = panel hasła modelu — dopisuje je buduj3.py
# do POZIOM2 przez _radar/modele_widok_cz3_panele.json (gdy plik jest).
import json, os

_X = {'n_features_in_': 'ile kolumn miało X przy fit (predict musi dostać tyle samo).',
      'feature_names_in_': 'nazwy kolumn — tylko gdy fit dostał tabelę DataFrame z nazwami.'}
_SZYBKO = {'algorithm': 'sposób szukania sąsiadów ("auto", "ball_tree", "kd_tree", "brute") — zmienia tylko czas liczenia, nie wynik.',
           'leaf_size': 'wielkość „paczek” punktów w drzewie wyszukiwania (ball_tree / kd_tree) — tylko szybkość',
           'metric_params': 'dodatkowe ustawienia metryki (np. wagi cech)'}
_TEKST_R = {
    'input': '"content" (domyślnie) = podajesz teksty; "filename" / "file" = podajesz pliki do wczytania',
    'encoding': 'kodowanie znaków przy input="filename" / "file" (domyślnie "utf-8")',
    'decode_error': 'co zrobić z błędnym znakiem przy wczytywaniu plików ("strict" = błąd)',
    'strip_accents': '"unicode" = usuń ogonki (ą → a) — przydaje się, gdy teksty są pisane raz z ogonkami, raz bez',
    'preprocessor': 'własna funkcja czyszcząca cały tekst przed podziałem na słowa',
    'tokenizer': 'własna funkcja dzieląca tekst na słowa (np. z biblioteki do języka polskiego)',
    'analyzer': '"word" (domyślnie) = słowa; "char" / "char_wb" = kawałki liter (odporne na literówki i odmianę)',
    'token_pattern': 'co jest słowem: domyślnie 2+ litery lub cyfry — dlatego „i”, „w”, „z” wypadają',
    'max_df': 'wyrzuć słowa obecne w zbyt wielu tekstach (np. 0.9 = w ponad 90%) — działa jak automatyczne stop_words',
    'max_features': 'zostaw tylko N najczęstszych słów — mniejsza tabela',
    'vocabulary': 'gotowy słownik (lista słów) — model nie buduje własnego',
    'binary': 'True = 1 / 0 „jest słowo / nie ma”, zamiast liczby wystąpień',
    'dtype': 'typ liczb w macierzy wyniku',
}


def dodaj(MODELE, POZIOM2):
    N = {}
    # ================================================================== grupowanie
    N['DBSCAN'] = dict(
        modul='sklearn.cluster', haslo='metoda-ml-dbscan', po='fit_predict',
        opis_tabeli='Grupuje punkty leżące gęsto obok siebie; punkty samotne dostają etykietę −1 (szum). Liczby grup nie podajesz.',
        wazne=['eps', 'min_samples'],
        bez_suwaka=['eps'],
        krotko={'eps': 'promień „sąsiedztwa”: punkty bliżej niż eps są sąsiadami (w jednostkach danych — skaluj cechy!); prawie zawsze trzeba go dobrać',
                'min_samples': 'ilu sąsiadów w promieniu eps (licząc punkt) trzeba, żeby punkt był „rdzeniem” grupy; na start ≈ 2 × liczba cech'},
        czasem={'metric': 'jak liczyć odległość: "euclidean" (domyślnie), "manhattan", "cosine" (teksty, wektory), "precomputed" (gotowa macierz odległości).',
                'n_jobs': '-1 = szukanie sąsiadów na wszystkich rdzeniach procesora (szybciej, wynik ten sam).'},
        rzadkie={**_SZYBKO, 'p': 'potęga w odległości Minkowskiego (tylko metric="minkowski")'},
        atr_wazne=['labels_'],
        atr_czasem={'core_sample_indices_': 'numery punktów-rdzeni (mają co najmniej min_samples sąsiadów); pozostałe w grupach to „brzeg”.',
                    'components_': 'same punkty-rdzenie (wiersze X o numerach z core_sample_indices_).', **_X},
        atr_rzadkie={},
    )
    N['HDBSCAN'] = dict(
        modul='sklearn.cluster', haslo='metoda-ml-hdbscan', po='fit_predict',
        opis_tabeli='DBSCAN bez wybierania eps: sprawdza wiele promieni naraz i zostawia grupy, które „trzymają się” najdłużej. Szum = −1.',
        wazne=['min_cluster_size'],
        bez_suwaka=['min_cluster_size'],
        krotko={'min_cluster_size': 'najmniejsza grupa, jaką uznasz za grupę (domyślnie 5) — mniejsze skupiska idą do szumu'},
        czasem={'min_samples': 'jak ostrożnie liczyć gęstość (domyślnie = min_cluster_size): większe = więcej punktów uznanych za szum.',
                'cluster_selection_epsilon': 'grupy bliżej niż ta odległość sklejaj w jedną (domyślnie 0.0 = nie sklejaj).',
                'metric': 'jak liczyć odległość — jak w DBSCAN ("euclidean" domyślnie).',
                'n_jobs': '-1 = liczenie na wszystkich rdzeniach (szybciej, wynik ten sam).'},
        rzadkie={**_SZYBKO, 'max_cluster_size': 'największa dopuszczalna grupa (None = bez limitu)',
                 'alpha': 'INNE znaczenie niż w modelach liniowych: skala odległości przy liczeniu gęstości (domyślnie 1.0 — prawie nigdy nie zmieniasz)',
                 'cluster_selection_method': '"eom" (domyślnie, grupy najtrwalsze) albo "leaf" (więcej małych, jednorodnych grup)',
                 'allow_single_cluster': 'True = dopuszcza wynik „wszystko to jedna grupa”',
                 'store_centers': '"centroid" / "medoid" = po fit zapisz środki grup (centroids_ / medoids_)',
                 'copy': 'True = nie zmieniaj X w pamięci (przy metric="precomputed")'},
        atr_wazne=['labels_'],
        atr_czasem={'probabilities_': 'jak pewnie punkt należy do swojej grupy (0–1); szum = 0.', **_X},
        atr_rzadkie={},
    )
    N['AgglomerativeClustering'] = dict(
        modul='sklearn.cluster', haslo='metoda-ml-agglomerative', po='fit_predict',
        opis_tabeli='Grupowanie hierarchiczne: zaczyna od każdego punktu osobno i skleja najbliższe pary, aż zostanie n_clusters grup. Szumu nie ma — każdy punkt trafia do grupy.',
        wazne=['n_clusters', 'linkage'],
        bez_suwaka=['linkage'],
        krotko={'n_clusters': 'ile grup ma zostać na końcu (domyślnie 2); None = tnij według distance_threshold',
                'linkage': 'jak liczyć odległość dwóch grup: "ward" (domyślnie, zwarte grupy), "average", "complete", "single" (łańcuchy — idzie wzdłuż kształtu)'},
        czasem={'distance_threshold': 'zamiast n_clusters: przestań sklejać, gdy najbliższe grupy są dalej niż ta odległość (wymaga n_clusters=None).',
                'metric': 'jak liczyć odległość ("euclidean" domyślnie; "ward" działa tylko z nią).',
                'compute_distances': 'True = zapisz odległości sklejeń w distances_ (do rysowania dendrogramu).'},
        rzadkie={'memory': 'folder na zapis drzewa (przyspiesza ponowne liczenie z innym n_clusters)',
                 'connectivity': 'macierz „kto może się sklejać z kim” (np. tylko sąsiednie piksele)',
                 'compute_full_tree': 'czy liczyć drzewo do samego końca ("auto")'},
        atr_wazne=['labels_'],
        atr_czasem={'n_clusters_': 'ile grup wyszło (przy distance_threshold — policzone przez model).',
                    'children_': 'kolejne sklejenia: para numerów grup w każdym kroku — z nich rysuje się dendrogram.', **_X},
        atr_rzadkie={'n_leaves_': 'ile było liści drzewa (punktów)', 'n_connected_components_': 'ile niezależnych części ma graf connectivity'},
    )
    # ================================================================== regresja
    N['QuantileRegressor'] = dict(
        modul='sklearn.linear_model', haslo='metoda-ml-quantile-regressor',
        opis_tabeli='Prosta linia, pod którą wypada wybrany procent wyników (quantile=0.9 → 90%). Uwaga: domyślne alpha=1.0 potrafi spłaszczyć linię do poziomej.',
        wazne=['quantile', 'alpha'],
        bez_suwaka=['alpha'],
        krotko={'quantile': 'jaki procent wyników ma wypaść POD linią: 0.5 = mediana, 0.9 = prognoza „na zapas”',
                'alpha': 'kara L1 za duże współczynniki (jak w Lasso); domyślnie 1.0 — często za dużo, linia robi się płaska. Zwykle alpha=0'},
        czasem={'fit_intercept': 'True (domyślnie) = linia ma wyraz wolny (intercept_).',
                'solver': 'sposób liczenia: "highs" (domyślnie, szybki). Przy błędzie „solver” na starszej scipy — "interior-point".'},
        rzadkie={'solver_options': 'dodatkowe ustawienia solvera (słownik)'},
        atr_wazne=['coef_'],
        atr_czasem={'intercept_': 'wyraz wolny: wynik linii, gdy cechy = 0.', 'n_iter_': 'ile kroków zrobił solver.', **_X},
        atr_rzadkie={},
    )
    N['GaussianProcessRegressor'] = dict(
        modul='sklearn.gaussian_process', haslo='metoda-ml-gaussian-process',
        opis_tabeli='Gładka krzywa przez dane + niepewność w każdym punkcie: predict(X, return_std=True). Daleko od danych prognoza wraca do średniej, a std rośnie.',
        wazne=['kernel', 'normalize_y'],
        wpis={'kernel_': 'kernel_ (GP)'},
        bez_suwaka=['kernel', 'alpha', 'normalize_y', 'kernel_'],
        krotko={'kernel_': 'kernel z dobranymi ustawieniami (np. length_scale) — podany kernel to tylko start',
                'kernel': 'kształt krzywej: RBF() = gładka; + WhiteKernel() = dane mają szum. Obiekt, nie napis jak w SVC',
                'normalize_y': 'True = przed nauką przesuń y do średniej 0 — daleko od danych prognoza wraca do ŚREDNIEJ y, nie do 0'},
        czasem={'alpha': 'INNE znaczenie: szum dodawany do danych (domyślnie 1e-10 — prawie zero); większy = krzywa nie musi przechodzić przez każdy punkt.',
                'n_restarts_optimizer': 'ile razy dobierać ustawienia kernela od innych punktów startu (domyślnie 0) — więcej = pewniej, dłużej.',
                'random_state': 'ziarno losowania startów (n_restarts_optimizer) i sample_y.'},
        rzadkie={'optimizer': 'jak dobierać ustawienia kernela ("fmin_l_bfgs_b"; None = nie dobieraj)',
                 'copy_X_train': 'True = zapisz kopię X treningu (potrzebna do predict)',
                 'n_targets': 'ile kolumn y (tylko przy sample_y przed fit)'},
        atr_wazne=['kernel_'],
        atr_czasem={'log_marginal_likelihood_value_': 'jak dobrze kernel pasuje do danych (wyżej = lepiej) — do porównania kerneli.', **_X},
        atr_rzadkie={'X_train_': 'zapamiętane X treningu (model trzyma cały trening, jak kNN)', 'y_train_': 'zapamiętane y treningu',
                     'L_': 'rozkład macierzy kernela (wewnętrzny)', 'alpha_': 'wagi punktów treningu w prognozie (wewnętrzne)'},
    )
    # ================================================================== sąsiedzi, klasyfikacja
    N['NearestNeighbors'] = dict(
        modul='sklearn.neighbors', haslo='metoda-ml-nearest-neighbors', po='fit → kneighbors',
        opis_tabeli='Nie przewiduje niczego — tylko znajduje najbliższe punkty: kneighbors(X) zwraca (odległości, numery). Podstawa rekomendacji „podobne produkty”.',
        wazne=['n_neighbors', 'metric'],
        bez_suwaka=['n_neighbors'],
        krotko={'n_neighbors': 'ilu najbliższych zwrócić w kneighbors (domyślnie 5); można też podać kneighbors(X, n_neighbors=3)'},
        czasem={'radius': 'promień dla radius_neighbors: wszyscy sąsiedzi bliżej niż radius (domyślnie 1.0) — zamiast stałej liczby.',
                'p': 'potęga w odległości Minkowskiego: 2 (domyślnie) = zwykła, 1 = „po kratkach” (manhattan).',
                'n_jobs': '-1 = szukanie na wszystkich rdzeniach (szybciej, wynik ten sam).',
                'algorithm': _SZYBKO['algorithm']},
        rzadkie={'leaf_size': _SZYBKO['leaf_size'], 'metric_params': _SZYBKO['metric_params']},
        atr_wazne=[],
        atr_czasem={'n_samples_fit_': 'ile punktów model zapamiętał (przeszukuje wszystkie).',
                    'effective_metric_': 'jaka metryka naprawdę działa (np. "euclidean" przy "minkowski" z p=2).', **_X},
        atr_rzadkie={'effective_metric_params_': 'ustawienia metryki, które naprawdę działają'},
    )
    N['Perceptron'] = dict(
        modul='sklearn.linear_model', haslo='metoda-ml-perceptron',
        opis_tabeli='Jeden neuron z progiem: liczy sumę ważoną i mówi 1 / 0. Uczy się tylko na błędach. Dzieli klasy prostą linią — XOR jest dla niego za trudny.',
        wazne=['max_iter', 'eta0', 'penalty'],
        bez_suwaka=['eta0'],
        krotko={'eta0': 'o ile poprawiać wagi przy każdym błędzie (domyślnie 1.0) — to samo co lr w perceptronie od zera'},
        czasem={'alpha': 'siła kary — działa tylko z penalty (domyślnie None = bez kary).',
                'tol': 'próg zatrzymania: gdy błąd poprawia się mniej niż o tyle przez n_iter_no_change epok — koniec.',
                'shuffle': 'True (domyślnie) = tasuje wiersze przed każdą epoką.',
                'random_state': 'ziarno tasowania (domyślnie 0 — tu wynik jest powtarzalny od razu!).',
                'early_stopping': 'True = odkłada część treningu i kończy, gdy wynik na niej przestaje rosnąć.',
                'class_weight': 'wagi klas — "balanced" = rzadka klasa liczy się mocniej.',
                'fit_intercept': 'True (domyślnie) = neuron ma próg (intercept_).',
                'n_iter_no_change': 'ile epok bez poprawy czekać przed końcem (domyślnie 5).',
                'validation_fraction': 'jaka część treningu idzie na sprawdzanie przy early_stopping=True.',
                'warm_start': 'True = kolejne fit zaczyna od wag z poprzedniego.',
                'n_jobs': 'ile rdzeni liczy naraz (przy 3+ klasach: osobny neuron na klasę).',
                'verbose': 'ile komunikatów wypisuje w czasie uczenia (0 = nic).'},
        rzadkie={'l1_ratio': 'przy penalty="elasticnet": ile kary L1 w mieszance'},
        atr_wazne=['coef_'],
        atr_czasem={'intercept_': 'próg neuronu (wyraz wolny): suma ważona musi go przekroczyć, żeby wyszło 1.', 'classes_': 'nazwy klas w kolejności, w jakiej model je widzi.',
                    'n_iter_': 'ile epok faktycznie zrobił.', 't_': 'ile pojedynczych poprawek wag zrobił w sumie.', **_X},
        atr_rzadkie={'loss_function_': 'obiekt funkcji straty (wewnętrzny; w sklearn 1.4 oznaczony do usunięcia)'},
    )
    # ================================================================== tekst
    N['CountVectorizer'] = dict(
        modul='sklearn.feature_extraction.text', haslo='metoda-ml-count-vectorizer', po='fit_transform',
        obiekt='from sklearn.feature_extraction.text import CountVectorizer\no = CountVectorizer().fit(["szybka dostawa", "dostawa wolna"])',
        opis_tabeli='Zamienia teksty na tabelę liczb: kolumna = słowo ze słownika, liczba = ile razy wystąpiło w tekście („worek słów”).',
        wazne=['ngram_range', 'min_df', 'stop_words', 'lowercase'],
        krotko={'ngram_range': 'jakie kawałki liczyć: (1, 1) = pojedyncze słowa, (1, 2) = słowa i pary słów („nie polecam”)',
                'min_df': 'w ilu tekstach słowo musi być, żeby trafić do słownika (1 = wszystkie; 2 = wyrzuć rzadkie)',
                'stop_words': 'słowa do wyrzucenia: None (domyślnie), "english" (TYLKO angielskie!) albo własna lista',
                'lowercase': 'True (domyślnie) = „Dostawa” i „dostawa” to to samo słowo',
                'vocabulary_': 'słownik słowo → numer kolumny; nazwy kolumn po kolei: get_feature_names_out()',
                'idf_': 'waga każdego słowa: rzadkie w tekstach = duża, obecne wszędzie = mała'},
        czasem={'max_features': _TEKST_R.pop('max_features'), 'max_df': _TEKST_R.pop('max_df'), 'binary': _TEKST_R.pop('binary'),
                'analyzer': _TEKST_R.pop('analyzer'), 'token_pattern': _TEKST_R.pop('token_pattern'), 'vocabulary': _TEKST_R.pop('vocabulary')},
        rzadkie=dict(_TEKST_R),
        atr_wazne=['vocabulary_'],
        bez_suwaka=['vocabulary_'],
        atr_czasem={},
        atr_rzadkie={'fixed_vocabulary_': 'True, gdy słownik podałeś sam (vocabulary=…)',
                     'stop_words_': 'słowa wyrzucone przez max_df / min_df / max_features (w sklearn 1.4; zajmuje pamięć)'},
    )
    t = dict(N['CountVectorizer'])
    t.update(haslo='metoda-ml-tfidf-vectorizer', obiekt=t['obiekt'].replace('CountVectorizer', 'TfidfVectorizer'),
             opis_tabeli='Jak CountVectorizer, ale słowo częste we WSZYSTKICH tekstach (np. „dostawa”) waży mało, a rzadkie i charakterystyczne — dużo. Każdy wiersz ma długość 1 (norm="l2").',
             czasem=dict(N['CountVectorizer']['czasem'], use_idf='True (domyślnie) = obniżaj wagę słów obecnych w wielu tekstach; False = same częstości.',
                         norm='"l2" (domyślnie) = każdy wiersz ma długość 1 (krótkie i długie teksty porównywalne); None = bez wyrównania.',
                         sublinear_tf='True = 1 + log(liczba) zamiast liczby — słowo 10 razy nie waży 10 razy więcej.'),
             rzadkie=dict(N['CountVectorizer']['rzadkie'], smooth_idf='True (domyślnie) = do liczników dodaje 1 — chroni przed dzieleniem przez 0'),
             atr_wazne=['vocabulary_', 'idf_'], bez_suwaka=['vocabulary_', 'idf_'])
    N['TfidfVectorizer'] = t
    for k, v in N.items():
        assert k not in MODELE, k
        MODELE[k] = v
    # „Używany też w” — istniejące wpisy POZIOM2
    def tez(n, model, tekst):
        if n in POZIOM2: POZIOM2[n].setdefault('tez_w', []).append((model, tekst))
    tez('metric', 'HDBSCAN, AgglomerativeClustering', 'tak samo (w Agglomerative z linkage="ward" tylko "euclidean")')
    tez('n_neighbors', 'NearestNeighbors', 'inaczej: nikt nie głosuje — ilu najbliższych zwrócić w kneighbors')
    tez('n_clusters', 'AgglomerativeClustering', 'tak samo — ile grup ma zostać (domyślnie 2, w KMeans 8)')
    tez('alpha', 'QuantileRegressor', 'ta sama idea co w Lasso (kara L1), ale domyślnie 1.0 — często spłaszcza linię; zwykle alpha=0')
    tez('alpha', 'GaussianProcessRegressor', 'INNE znaczenie: szum dodawany do danych (domyślnie 1e-10)')
    tez('kernel', 'GaussianProcessRegressor', 'INNE znaczenie: obiekt kształtu krzywej, np. RBF() + WhiteKernel()')
    tez('max_iter', 'Perceptron', 'tak samo — najwięcej epok (domyślnie 1000)')
    tez('penalty', 'Perceptron', 'tak samo, ale domyślnie None (bez kary)')
    # panele ★ z hasła modelu (zapisuje buduj3.py)
    plik = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'modele_widok_cz3_panele.json')
    if os.path.exists(plik):
        for n, d in json.load(open(plik, encoding='utf-8')).items():
            assert n not in POZIOM2 or not POZIOM2[n].get('sterowanie'), n
            POZIOM2.setdefault(n, {}).update(d)
