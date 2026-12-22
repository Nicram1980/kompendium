# 3W2 czat 9 cz. 2 (Marcin 14.11): tabele „rodzeństwa” skopiowane z klasyfikatora (_kopia w modele_widok_czat8.py) nie mogą
# mówić o klasach / granicy / głosowaniu, gdy model przewiduje liczbę (albo szuka anomalii). Tu tylko teksty tabel —
# ★ przez `krotko` (nadpisuje krótki opis ze Słownika TYLKO w tej tabeli), „czasem” / „rzadkie” przez słowniki grup.
POPRAWKI = {
    'KNeighborsRegressor': {
        'n_neighbors': 'ilu najbliższych sąsiadów bierze do średniej (ich wartości y dają odpowiedź)',
        'weights': 'czy każdy sąsiad liczy się w średniej tak samo ("uniform"), czy bliżsi ważą więcej ("distance")',
    },
    'SVR': {
        'C': 'jak mocno model karze punkty poza „rurą” (odwrotność hamulca): małe C = gładka linia, duże C = linia goni pojedyncze punkty',
        'kernel': 'jaki kształt linii może narysować SVR: prosta ("linear"), dowolnie wygięta ("rbf"), wielomian ("poly")',
        'gamma': 'jak daleko „sięga” jeden punkt treningu (jądro "rbf"): mała gamma = gładka, łagodna linia; duża = linia zygzakuje wokół pojedynczych punktów',
        'degree': 'tylko przy kernel="poly": stopień wielomianu, czyli jak bardzo linia może się wyginać.',
        'support_vectors_': 'punkty treningu na brzegu „rury” albo poza nią — to one wyznaczają linię (punkty w środku rury nie mają wpływu)',
        'n_support_': 'ile jest wektorów nośnych (w regresji jedna liczba — nie ma klas).',
        'dual_coef_': 'wagi wektorów nośnych (jak mocno każdy „ciągnie” linię).',
        'intercept_': 'wyraz wolny linii (stała w funkcji przewidującej).',
    },
    'OneClassSVM': {
        'kernel': 'jaki kształt granicy „normy” może narysować: prosta ("linear"), dowolnie wygięta wokół danych ("rbf" — zwykle), wielomian ("poly")',
        'gamma': 'jak ciasno granica opina punkty treningu (jądro "rbf"): mała gamma = szeroki, gładki owal; duża = osobne „wyspy” wokół punktów (przeuczenie)',
        'n_support_': 'ile jest wektorów nośnych (jedna liczba — tu nie ma klas).',
        'dual_coef_': 'wagi wektorów nośnych (jak mocno każdy wyznacza granicę normy).',
    },
    'SGDRegressor': {
        'intercept_': 'wyraz wolny (wynik, gdy wszystkie cechy = 0).',
    },
    'MLPRegressor': {
        'activation': 'funkcja „zginająca” sygnał w neuronach warstw ukrytych — bez niej sieć umie tylko prostą linię (jak zwykła regresja liniowa)',
        'n_outputs_': 'ile liczb sieć przewiduje naraz (zwykle 1; przy y z kilkoma kolumnami — tyle, ile kolumn).',
    },
    'GradientBoostingRegressor': {
        'random_state': '„ziarno” losowania — ta sama liczba = za każdym razem te same drzewa (ważne przy subsample < 1)',
        'feature_importances_': 'jak bardzo drzewa korzystały z każdej cechy (razem = 1)',
        'estimators_': 'wszystkie drzewa po kolei (tablica, jedno drzewo na rundę; dostępna po fit)',
        'n_trees_per_iteration_': 'w regresji zawsze 1 (jedno drzewo na rundę).',
    },
    'EllipticEnvelope': {
        'contamination': 'jaką część danych uznać za anomalie — liczba od 0 do 0.5 (np. 0.05 = 5%); "auto" tu nie działa (inaczej niż w IsolationForest) — domyślnie 0.1',
    },
    'LinearRegression': {
        'fit_intercept': 'True = model liczy też wyraz wolny (linia nie musi przechodzić przez zero)',
    },
    'GradientBoostingClassifier': {
        'random_state': '„ziarno” losowania — ta sama liczba = za każdym razem te same drzewa (ważne przy subsample < 1)',
        'feature_importances_': 'jak bardzo drzewa korzystały z każdej cechy (razem = 1)',
        'estimators_': 'wszystkie drzewa po kolei (tablica: runda × liczba drzew na rundę; dostępna po fit)',
    },
}


def popraw(MODELE):
    for model, teksty in POPRAWKI.items():
        m = MODELE[model]
        for n, tekst in teksty.items():
            if n in m['wazne'] or n in m['atr_wazne']:
                m.setdefault('krotko', {})[n] = tekst
                continue
            for g in ('czasem', 'rzadkie', 'atr_czasem', 'atr_rzadkie'):
                if n in m[g]:
                    m[g][n] = tekst
                    break
            else:
                raise KeyError(f'{model}: {n} nie ma w żadnej grupie')
