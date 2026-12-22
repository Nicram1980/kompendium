# -*- coding: utf-8 -*-
# 3W2 czat 8 (14.11.2026): panele „jednego parametru / atrybutu” dla nowych ★ (SVR epsilon, RidgeCV alphas → alpha_, IsolationForest
# contamination, TSNE perplexity, SelectKBest k, VotingClassifier voting, CalibratedClassifierCV method, OneClassSVM nu,
# VarianceThreshold threshold, RFE n_features_to_select). Format jak w modele_widok_dane.py (POZIOM2).
# Liczby w uwagach pułapek — z uruchomienia (sklearn 1.4.2): _dev/narzedzia/testy/3W/test_panele.py -v
from modele_widok_panele7 import _tytul, _BLAD, _wciecie

_C = '#a8442f'   # kolor wybranej wartości

POZIOM2_8 = {
    # ======================================================================== SVR: epsilon
    'epsilon': dict(
        krotko='szerokość „rury” wokół linii (w jednostkach y): błędy mniejsze niż epsilon nie są karane',
        gdy_nie={'SVR': '0.1 — błędy mniejsze niż 0.1 (w jednostkach y) nie są karane. Gdy y ma duże liczby (np. ceny w tysiącach), 0.1 to prawie zero — rura jest bardzo wąska.',
                 'HuberRegressor': '1.35 — punkt z błędem większym niż 1.35 × skala błędu uznany za odstający (karany łagodniej).',
                 'SGDRegressor': '0.1 — działa tylko przy loss="huber" / "epsilon_insensitive".'},
        tez_w=[('OneClassSVM, LinearSVR', 'LinearSVR: tak samo (rura); OneClassSVM nie ma epsilon — zamiast tego nu')],
        panel_model='SVR',
        sterowanie_tytul=_tytul('epsilon', 'SVR(kernel="rbf", C=10); dane: 60 punktów wokół fali'),
        sterowanie=dict(
            szablon='''import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.svm import SVR

# 1. Dane: 60 punktów wokół fali (szum ok. ±0.2)
rng = np.random.default_rng(0)
x = np.sort(rng.uniform(0, 6, 60)).reshape(-1, 1)
y = np.sin(x).ravel() + rng.normal(0, 0.2, 60)
X_train, X_test, y_train, y_test = train_test_split(x, y, test_size=0.3, random_state=0)

# 2. Model: rura o szerokości ± epsilon
model = SVR(
    kernel="rbf",
    C=10,
    epsilon={E},
)
model.fit(X_train, y_train)

# 3. Wynik
print("wektory nośne:", len(model.support_), "z", len(X_train))
print("R² na teście:", round(model.score(X_test, y_test), 3))''',
            kontrolki=[dict(param='E', typ='przelacznik', etykieta='epsilon',
                            opcje=[['0.01', '0.01'], ['0.1 (domyślnie)', '0.1'], ['0.3', '0.3'], ['2', '2']], wartosc='0.1')],
            rysunek='slupki',
            dane='''_b = []
for _e in [0.01, 0.1, 0.3, 2]:
    _m = SVR(kernel="rbf", C=10, epsilon=_e).fit(X_train, y_train)
    _b.append(['ε=' + str(_e) + ': R²', round(_m.score(X_test, y_test), 3), '#a8442f' if _e == {E} else None])
_r2 = model.score(X_test, y_test)
_rys = {'slupki': _b,
        'opis': '<p>Słupki = R² na teście dla każdej wartości epsilon (czerwony = wybrana). <b>Wybrane — epsilon={E}:</b> wektorów nośnych <b>' + str(len(model.support_)) + '</b> z ' + str(len(X_train)) + ' punktów treningu (tylko punkty POZA rurą ± epsilon „pchają” linię), R² = ' + format(_r2, '.3f') + '.</p>',
        'porownaj': {'wektory nośne': len(model.support_), 'R² test': round(_r2, 3)}}''',
            pulapki=[dict(etykieta='za szeroka rura', ustaw={'E': '2'}, uwaga='epsilon=2 robi rurę szerszą niż cała fala (wartości y są od −1 do 1). Wszystkie punkty mieszczą się w rurze, więc żaden nie „pcha” linii: wektory nośne 0 z 42, a model to płaska kreska — R² na teście −0.0 (jak zgadywanie średnią). epsilon zawsze dobieraj do skali y.'),
                     dict(etykieta='bardzo wąska rura', ustaw={'E': '0.01'}, uwaga='epsilon=0.01 to rura prawie zerowej szerokości: każdy z 42 punktów treningu staje się wektorem nośnym (przy 0.1 — 27, przy 0.3 — 11). R² prawie się nie zmienia (0.894 zamiast 0.899), ale model zapamiętuje więcej punktów i wolniej liczy. Na tych danych najlepiej wypada 0.3 (R² 0.920) — rura mniej więcej tak szeroka jak szum.')],
        ),
    ),

    # ======================================================================== RidgeCV: alphas (+ alpha_)
    'alphas': dict(
        krotko='lista wartości alpha do sprawdzenia — model wybiera najlepszą walidacją krzyżową (wynik w alpha_)',
        gdy_nie={'RidgeCV': '(0.1, 1.0, 10.0) — tylko 3 wartości. Gdy alpha_ wyjdzie na brzegu (0.1 albo 10.0), najlepsza może leżeć dalej — poszerz listę, np. np.logspace(-3, 3, 13).',
                 'LassoCV': 'None (od sklearn 1.10: 100) — model sam układa 100 wartości od największej sensownej w dół (eps × największa).',
                 'ElasticNetCV': 'None (od sklearn 1.10: 100) — jak w LassoCV: 100 wartości wygenerowanych samodzielnie.'},
        tez_w=[('LassoCV, ElasticNetCV', 'tak samo; bez alphas lista układana sama. Od sklearn 1.10 alphas może być liczbą: alphas=100 = 100 wartości'),
               ('GridSearchCV(Ridge(), {"alpha": […]})', 'to samo „ręcznie” — RidgeCV liczy szybciej')],
        sterowanie_tytul=_tytul('alphas', 'RidgeCV; dane: 80 wierszy, 10 cech, mocny szum'),
        sterowanie=dict(
            szablon='''import numpy as np
from sklearn.datasets import make_regression
from sklearn.linear_model import RidgeCV
from sklearn.model_selection import train_test_split

# 1. Dane: 80 wierszy, 10 cech (tylko 3 naprawdę coś mówią), mocny szum
X, y = make_regression(n_samples=80, n_features=10, n_informative=3, noise=40, random_state=0)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)

# 2. RidgeCV sprawdza każdą alpha z listy i zostawia najlepszą
model = RidgeCV(
    alphas={A},
)
model.fit(X_train, y_train)

# 3. Co wybrał i jak wypada na teście
print("alpha_ (wybrana):", model.alpha_)
print("R² na teście:", round(model.score(X_test, y_test), 3))''',
            kontrolki=[dict(param='A', typ='przelacznik', etykieta='alphas',
                            opcje=[['(0.1, 1.0, 10.0) (domyślnie)', '(0.1, 1.0, 10.0)'], ['np.logspace(-3, 3, 13)', 'np.logspace(-3, 3, 13)'],
                                   ['[1000, 10000]', '[1000, 10000]'], ['[0.001]', '[0.001]']], wartosc='(0.1, 1.0, 10.0)')],
            rysunek='slupki',
            dane='''_al = np.atleast_1d(np.array({A}, dtype=float))
_b = []
for _a in _al:
    _m = RidgeCV(alphas=[_a]).fit(X_train, y_train)
    _b.append(['alpha=' + format(_a, 'g'), round(_m.score(X_test, y_test), 3), '#a8442f' if _a == model.alpha_ else None])
_brzeg = len(_al) > 1 and model.alpha_ in (_al.min(), _al.max())
_rys = {'slupki': _b[:13],
        'opis': '<p>Słupki = R² na teście dla każdej alpha z listy (czerwony = ta, którą RidgeCV wybrał sam — <b>alpha_ = ' + format(model.alpha_, 'g') + '</b>). R² modelu: ' + format(model.score(X_test, y_test), '.3f') + '.' + (' <b>alpha_ leży na brzegu listy</b> — najlepsza może być jeszcze dalej.' if _brzeg else '') + '</p>',
        'porownaj': {'alpha_': round(float(model.alpha_), 3), 'R² test': round(model.score(X_test, y_test), 3)}}''',
            pulapki=[dict(etykieta='lista za daleko', ustaw={'A': '[1000, 10000]'}, uwaga='Lista [1000, 10000] nie zawiera rozsądnych wartości: RidgeCV wybiera najlepszą z tego, co dostał — alpha_ = 1000 (brzeg listy), a kara jest tak silna, że wagi prawie znikają: R² na teście spada z 0.894 do 0.074. Gdy alpha_ wychodzi na brzegu listy, poszerz listę w tę stronę.'),
                     dict(etykieta='jedna wartość', ustaw={'A': '[0.001]'}, uwaga='Lista z jedną wartością [0.001] = RidgeCV niczego nie wybiera, to zwykły Ridge(alpha=0.001), prawie bez kary. Tu R² 0.898 — dane mają 56 wierszy treningu na 10 cech, więc kara niewiele zmienia. Przy wielu cechach i małej liczbie wierszy brak kary kończy się przeuczeniem — dlatego podaje się listę, np. np.logspace(-3, 3, 13).')],
        ),
    ),

    # ======================================================================== IsolationForest: contamination
    'contamination': dict(
        krotko='jaką część danych uznać za anomalie ("auto" = próg z biblioteki; liczba, np. 0.05 = 5%)',
        gdy_nie={'IsolationForest': '"auto" — próg z oryginalnego artykułu (offset_ = −0.5); ile punktów wyjdzie anomaliami, zależy od danych.',
                 'LocalOutlierFactor': '"auto" — próg negative_outlier_factor_ = −1.5.',
                 'EllipticEnvelope': '0.1 — dokładnie 10% treningu zostanie anomaliami, nawet jeśli dane są czyste.'},
        tez_w=[('LocalOutlierFactor', 'tak samo (domyślnie "auto")'), ('EllipticEnvelope', 'tak samo, ale domyślnie 0.1 — nie ma "auto"'),
               ('OneClassSVM', 'brak contamination — podobną rolę gra nu')],
        sterowanie_tytul=_tytul('contamination', 'IsolationForest; dane: 95 zwykłych klientów + 5 dziwnych'),
        sterowanie=dict(
            szablon='''import numpy as np
from sklearn.ensemble import IsolationForest

# 1. Dane: 95 zwykłych klientów (wydatki, wizyty) + 5 dziwnych na końcu
rng = np.random.default_rng(0)
zwykli = rng.normal([200, 10], [30, 2], size=(95, 2))
dziwni = np.array([[600, 2], [20, 30], [550, 25], [400, 1], [50, 22]])
X = np.vstack([zwykli, dziwni])
prawda = np.r_[np.zeros(95), np.ones(5)]   # 1 = naprawdę dziwny

# 2. Model: ile procent danych uznać za anomalie?
model = IsolationForest(
    contamination={C},
    random_state=0,
)
wynik = model.fit_predict(X)   # 1 = zwykły, -1 = anomalia

# 3. Wynik
anomalie = wynik == -1
print("oznaczone jako anomalia:", anomalie.sum())
print("trafione dziwne (z 5):", int((anomalie & (prawda == 1)).sum()))
print("zwykli oznaczeni niesłusznie:", int((anomalie & (prawda == 0)).sum()))''',
            kontrolki=[dict(param='C', typ='przelacznik', etykieta='contamination',
                            opcje=[['"auto" (domyślnie)', '"auto"'], ['0.01', '0.01'], ['0.05', '0.05'], ['0.2', '0.2']], wartosc='"auto"')],
            rysunek='slupki',
            dane='''_tr = int((anomalie & (prawda == 1)).sum()); _fa = int((anomalie & (prawda == 0)).sum())
_rys = {'slupki': [['trafione dziwne (z 5)', _tr, '#2e7d4f'], ['zwykli oznaczeni niesłusznie', _fa, '#a8442f']],
        'opis': '<p><b>Wybrane — contamination={C}:</b> model oznaczył <b>' + str(int(anomalie.sum())) + '</b> ze 100 klientów. Zielony = ilu z 5 naprawdę dziwnych złapał, czerwony = ilu zwykłych wziął za dziwnych. contamination mówi modelowi z góry, JAKĄ CZĘŚĆ danych ma uznać za anomalie.</p>',
        'porownaj': {'oznaczone': int(anomalie.sum()), 'trafione dziwne': _tr, 'fałszywe alarmy': _fa}}''',
            pulapki=[dict(etykieta='za duża część', ustaw={'C': '0.2'}, uwaga='contamination=0.2 każe modelowi uznać 20% danych za anomalie — choć dziwnych klientów jest tylko 5. Model łapie wszystkich 5, ale dokłada 15 zwykłych (fałszywe alarmy). Model nie wie, ile jest anomalii — liczba z contamination to Twoja decyzja.'),
                     dict(etykieta='za mała część', ustaw={'C': '0.01'}, uwaga='contamination=0.01 = tylko 1% danych, czyli 1 klient. Model wskazuje najdziwniejszego (trafionego), ale 4 pozostałych dziwnych przepuszcza. Przy "auto" model oznaczył 10 (5 trafień, 5 fałszywych), przy 0.05 — dokładnie 5 dziwnych, bez fałszywych alarmów.')],
        ),
    ),

    # ======================================================================== TSNE: perplexity
    'perplexity': dict(
        krotko='z iloma sąsiadami (mniej więcej) każdy punkt „trzyma się razem” na obrazku — musi być mniejsza niż liczba wierszy',
        gdy_nie={'TSNE': '30.0 — każdy punkt „trzyma się” ok. 30 sąsiadów. Musi być MNIEJSZE niż liczba wierszy; przy małych danych (np. 40 punktów) zmniejsz do 5–15.'},
        tez_w=[('UMAP (biblioteka umap-learn)', 'podobną rolę gra n_neighbors')],
        sterowanie_tytul=_tytul('perplexity', 'TSNE(random_state=0); dane: 60 punktów w 3 grupach, 5 cech'),
        sterowanie=dict(
            szablon='''from sklearn.datasets import make_blobs
from sklearn.manifold import TSNE, trustworthiness

# 1. Dane: 60 punktów, 5 cech, 3 grupy
X, grupa = make_blobs(n_samples=60, n_features=5, centers=3, random_state=0)

# 2. Obraz 2D: z iloma sąsiadami każdy punkt „trzyma się razem”?
tsne = TSNE(
    perplexity={P},
    random_state=0,
)
obraz = tsne.fit_transform(X)

# 3. Jak wiernie obraz oddaje sąsiedztwa (1.0 = idealnie)
print("wierność sąsiedztw:", round(trustworthiness(X, obraz, n_neighbors=5), 3))
print("kl_divergence_:", round(tsne.kl_divergence_, 3))''',
            kontrolki=[dict(param='P', typ='przelacznik', etykieta='perplexity',
                            opcje=[['2', '2'], ['10', '10'], ['30 (domyślnie)', '30'], ['60', '60']], wartosc='30')],
            rysunek='slupki',
            dane=_BLAD + _wciecie('''_w = trustworthiness(X, obraz, n_neighbors=5)
_rys = {'slupki': [['wierność sąsiedztw', round(_w, 3), '#a8442f'], ['kl_divergence_', round(float(tsne.kl_divergence_), 3)]],
        'opis': '<p><b>Wybrane — perplexity={P}:</b> wierność sąsiedztw ' + format(_w, '.3f') + ' (1.0 = 5 najbliższych sąsiadów każdego punktu zostało jego sąsiadami na obrazie), kl_divergence_ = ' + format(float(tsne.kl_divergence_), '.3f') + ' (ile „zgubiono” przy rysowaniu; porównuj tylko przy tej samej perplexity).</p>',
        'porownaj': {'wierność': round(_w, 3), 'kl_divergence_': round(float(tsne.kl_divergence_), 3)}}'''),
            pulapki=[dict(etykieta='perplexity ≥ liczba wierszy', ustaw={'P': '60'}, blad='ValueError', uwaga='Przy 60 punktach perplexity=60 kończy się błędem ValueError „perplexity must be less than n_samples”. Domyślne 30 też wymaga co najmniej 31 wierszy — przy małych danych zmniejsz perplexity (np. 5–15).'),
                     dict(etykieta='bardzo mała perplexity', ustaw={'P': '2'}, uwaga='perplexity=2 = każdy punkt „patrzy” tylko na 2 sąsiadów: grupy rozpadają się na drobne kawałki, wierność sąsiedztw spada do 0.901 (przy 10 — 0.981, przy 30 — 0.968). kl_divergence_ rośnie do 0.774, ale tej liczby nie porównuj między różnymi perplexity — porównuj obraz i wierność.')],
        ),
    ),

    # ======================================================================== SelectKBest: k
    'k': dict(
        krotko='ile najlepszych cech zostawić (domyślnie 10; "all" = wszystkie, tylko policz oceny)',
        gdy_nie={'SelectKBest': '10 — zostaw 10 cech. Gdy cech jest mniej niż 10 → błąd ValueError; wtedy podaj k mniejsze albo "all".'},
        tez_w=[('SelectPercentile', 'ta sama idea pod nazwą percentile: zostaw najlepsze X% cech'),
               ('RFE', 'podobnie n_features_to_select — ale cechy ocenia model, nie test'),
               ('KNeighborsClassifier', 'INNA nazwa: liczba sąsiadów to n_neighbors (w opisach algorytmu często „k”)')],
        sterowanie_tytul=_tytul('k', 'SelectKBest(f_classif) + LogisticRegression; dane: 8 cech, ważne tylko 0, 1, 2'),
        sterowanie=dict(
            szablon='''import numpy as np
from sklearn.feature_selection import SelectKBest, f_classif
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline

# 1. Dane: 300 klientów, 8 cech — o zakupie (y) decydują tylko cechy 0, 1, 2; reszta to szum
rng = np.random.default_rng(0)
X = rng.normal(size=(300, 8))
y = (X[:, 0] + X[:, 1] + 0.6 * X[:, 2] + rng.normal(0, 0.8, 300) > 0).astype(int)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)

# 2. Wybór k najlepszych cech + model
wybor = SelectKBest(
    score_func=f_classif,
    k={K},
)
model = make_pipeline(wybor, LogisticRegression())
model.fit(X_train, y_train)

# 3. Które cechy zostały i jak wypada test
print("zostawione cechy:", wybor.get_support(indices=True))
print("test:", round(model.score(X_test, y_test), 3))''',
            kontrolki=[dict(param='K', typ='przelacznik', etykieta='k',
                            opcje=[['1', '1'], ['3', '3'], ['5', '5'], ['10 (domyślnie)', '10'], ['"all"', '"all"']], wartosc='10')],
            rysunek='slupki',
            dane=_BLAD + _wciecie('''_z = set(wybor.get_support(indices=True).tolist())
_rys = {'slupki': [['cecha ' + str(i), round(float(s), 1), '#a8442f' if i in _z else '#9aa3b5'] for i, s in enumerate(wybor.scores_)],
        'opis': '<p>Słupki = ocena każdej cechy (statystyka F, scores_); czerwone zostały, szare wypadły. <b>Wybrane — k={K}:</b> zostawione cechy ' + str(sorted(_z)) + ', test ' + format(model.score(X_test, y_test), '.3f') + '.</p>',
        'porownaj': {'cech zostało': len(_z), 'test': round(model.score(X_test, y_test), 3)}}'''),
            pulapki=[dict(etykieta='za mało cech', ustaw={'K': '1'}, uwaga='k=1 zostawia tylko cechę 0 — test spada do 0.711 (przy k=3: 0.833). O zakupie decydują 3 cechy, a jedna nie wystarczy.'),
                     dict(etykieta='za dużo cech', ustaw={'K': '5'}, uwaga='k=5 zostawia 3 dobre cechy i 2 przypadkowe (5 i 6) — test 0.822 zamiast 0.833 przy k=3. Domyślne k=10 przy 8 cechach zostawia wszystkie (z ostrzeżeniem „k=10 is greater than n_features=8”) — też 0.822. Ile cech naprawdę zostawić, sprawdzaj walidacją krzyżową (GridSearchCV po k).')],
        ),
    ),

    # ======================================================================== VotingClassifier: voting
    'voting': dict(
        krotko='"hard" = każdy model oddaje głos na klasę, wygrywa większość; "soft" = średnia szans z predict_proba',
        gdy_nie={'VotingClassifier': '"hard" — każdy model oddaje jeden głos (klasę), wygrywa większość. Szanse modeli się nie liczą.'},
        tez_w=[('VotingRegressor', 'brak voting — zawsze średnia przewidywań (z weights)'),
               ('StackingClassifier', 'zamiast głosowania model końcowy uczy się, komu ufać')],
        sterowanie_tytul=_tytul('voting', 'VotingClassifier: regresja logistyczna + drzewo + trzeci model'),
        sterowanie=dict(
            szablon='''from sklearn.datasets import make_classification
from sklearn.ensemble import VotingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.naive_bayes import GaussianNB
from sklearn.svm import SVC
from sklearn.tree import DecisionTreeClassifier

# 1. Dane
X, y = make_classification(n_samples=300, n_features=8, n_informative=4, flip_y=0.1, random_state=1)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)

# 2. Trzy modele głosują
glosowanie = VotingClassifier(
    estimators=[
        ("logreg", LogisticRegression()),
        ("drzewo", DecisionTreeClassifier(max_depth=3, random_state=0)),
        ("trzeci", {T}),
    ],
    voting={V},
)
glosowanie.fit(X_train, y_train)

# 3. Wynik każdego modelu osobno i razem
for nazwa, m in glosowanie.named_estimators_.items():
    print(nazwa, round(m.score(X_test, y_test), 3))
print("razem:", round(glosowanie.score(X_test, y_test), 3))''',
            kontrolki=[dict(param='V', typ='przelacznik', etykieta='voting', opcje=[['"hard" (domyślnie)', '"hard"'], ['"soft"', '"soft"']], wartosc='"hard"'),
                       dict(param='T', typ='przelacznik', etykieta='trzeci model (tło)', opcje=[['GaussianNB()', 'GaussianNB()'], ['SVC()', 'SVC()']], wartosc='GaussianNB()')],
            rysunek='slupki',
            dane=_BLAD + _wciecie('''_b = [[n, round(m.score(X_test, y_test), 3)] for n, m in glosowanie.named_estimators_.items()]
_b.append(['RAZEM (' + {V} + ')', round(glosowanie.score(X_test, y_test), 3), '#a8442f'])
_rys = {'slupki': _b,
        'opis': '<p>Słupki = wynik na teście każdego modelu osobno i całego głosowania (czerwony). <b>Wybrane — voting={V}:</b> ' + ('każdy model daje jeden głos, wygrywa większość.' if {V} == 'hard' else 'liczy się średnia SZANS z predict_proba — model bardzo pewny siebie może przeważyć dwóch niepewnych.') + '</p>',
        'porownaj': {'razem': round(glosowanie.score(X_test, y_test), 3)}}'''),
            pulapki=[dict(etykieta='"soft" + SVC bez szans', ustaw={'V': '"soft"', 'T': 'SVC()'}, blad='AttributeError', uwaga='voting="soft" liczy średnią SZANS z predict_proba, a SVC() domyślnie szans nie liczy (probability=False): fit przechodzi, a predict kończy się błędem AttributeError „This \'SVC\' has no attribute \'predict_proba\'”. Napraw: SVC(probability=True), w nowym sklearn CalibratedClassifierCV(SVC(), ensemble=False), albo voting="hard".'),
                     dict(etykieta='"soft"', ustaw={'V': '"soft"'}, uwaga='"soft" nie zawsze wygrywa: tu razem 0.844, a "hard" 0.856 (sama regresja logistyczna — 0.867). Słabszy model, który jest bardzo pewny siebie (GaussianNB 0.722), w "soft" przeciąga średnią szans. Głosowanie opłaca się, gdy modele są podobnie dobre, ale mylą się w różnych miejscach.')],
        ),
    ),

    # ======================================================================== CalibratedClassifierCV: method
    'method': dict(
        krotko='jak poprawiać szanse: "sigmoid" (gładka krzywa S, bezpieczna przy małych danych) albo "isotonic" (schodki, elastyczniejsza)',
        gdy_nie={'CalibratedClassifierCV': '"sigmoid" — poprawia szanse „gładką krzywą S”; bezpieczny przy małych danych.'},
        tez_w=[('CalibrationDisplay / calibration_curve', 'tym sprawdzasz efekt: wykres „szansa vs odsetek trafień”')],
        panel_model='CalibratedClassifierCV',
        sterowanie_tytul=_tytul('method', 'CalibratedClassifierCV(GaussianNB(), cv=3); w tle — ile wierszy i czy kalibrować'),
        sterowanie=dict(
            szablon='''from sklearn.calibration import CalibratedClassifierCV
from sklearn.datasets import make_classification
from sklearn.metrics import brier_score_loss
from sklearn.model_selection import train_test_split
from sklearn.naive_bayes import GaussianNB

# 1. Dane (liczba wierszy — przełącznik w tle)
X, y = make_classification(n_samples={N}, n_features=20, n_informative=4, n_redundant=10, random_state=0)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.5, random_state=0)

# 2. Model: sam GaussianNB albo GaussianNB z poprawionymi szansami
model = CalibratedClassifierCV(GaussianNB(), method={M}, cv=3) if "{K}" == "tak" else GaussianNB()
model.fit(X_train, y_train)

# 3. Jak dobre są szanse? (Brier: średni kwadrat błędu szansy — mniej = lepiej)
szanse = model.predict_proba(X_test)[:, 1]
print("Brier:", round(brier_score_loss(y_test, szanse), 3))
print("trafność:", round(model.score(X_test, y_test), 3))''',
            kontrolki=[dict(param='M', typ='przelacznik', etykieta='method', opcje=[['"sigmoid" (domyślnie)', '"sigmoid"'], ['"isotonic"', '"isotonic"']], wartosc='"sigmoid"'),
                       dict(param='K', typ='przelacznik', etykieta='kalibracja (tło)', opcje=[['tak', 'tak'], ['nie (sam GaussianNB)', 'nie']], wartosc='tak'),
                       dict(param='N', typ='przelacznik', etykieta='wierszy (tło)', opcje=[['2000', '2000'], ['60', '60']], wartosc='2000')],
            rysunek='slupki',
            dane='''_b = []
_sur = GaussianNB().fit(X_train, y_train)
_b.append(['bez kalibracji', round(brier_score_loss(y_test, _sur.predict_proba(X_test)[:, 1]), 3)])
for _mm in ["sigmoid", "isotonic"]:
    _c = CalibratedClassifierCV(GaussianNB(), method=_mm, cv=3).fit(X_train, y_train)
    _b.append(['"' + _mm + '"', round(brier_score_loss(y_test, _c.predict_proba(X_test)[:, 1]), 3)])
_wyb = 0 if "{K}" == "nie" else (1 if {M} == "sigmoid" else 2)
_b[_wyb].append('#a8442f')
_rys = {'slupki': _b,
        'opis': '<p>Słupki = Brier (średni kwadrat błędu szansy: 0 = idealne szanse, mniej = lepiej); czerwony = wybrany wariant. Trafność prawie się nie zmienia — kalibracja poprawia SZANSE, nie decyzje. Wierszy: {N}.</p>',
        'porownaj': {'Brier': round(brier_score_loss(y_test, szanse), 3), 'trafność': round(model.score(X_test, y_test), 3)}}''',
            pulapki=[dict(etykieta='bez kalibracji', ustaw={'K': 'nie'}, uwaga='Sam GaussianNB: Brier 0.237 — jego szanse są „przesadzone”: przy 63% przykładów mówi „ponad 90% pewności”, a w tej grupie trafia tylko w 83%. Po kalibracji: "sigmoid" 0.201, "isotonic" 0.156. Trafność prawie się nie zmienia (0.671 → 0.675) — kalibracja poprawia szanse, nie decyzje.'),
                     dict(etykieta='mało danych', ustaw={'N': '60'}, uwaga='Na 60 wierszach (30 w treningu, cv=3 → kalibracja na ok. 10 wierszach w każdej części) Brier "sigmoid" to 0.220, a na 2000 wierszach — 0.201. Kalibracja potrzebuje danych; sprawdzaj ją na osobnym teście (Brier, krzywa kalibracji).')],
        ),
    ),

    # ======================================================================== OneClassSVM: nu
    'nu': dict(
        krotko='górna granica części treningu, która może wypaść poza „normę” (domyślnie 0.5 — zwykle za dużo)',
        gdy_nie={'OneClassSVM': '0.5 — aż połowa treningu może wyjść poza granicę „normy”. Przy szukaniu anomalii prawie zawsze ustawiasz mniej, np. 0.05.'},
        tez_w=[('NuSVC, NuSVR', 'ta sama idea: górna granica ułamka błędów / wektorów nośnych (zamiast C)'),
               ('IsolationForest, LocalOutlierFactor', 'podobną rolę gra contamination')],
        panel_model='OneClassSVM',
        sterowanie_tytul=_tytul('nu', 'OneClassSVM(gamma="scale"); dane: 200 zwykłych odczytów czujnika + test z 10 awariami'),
        sterowanie=dict(
            szablon='''import numpy as np
from sklearn.svm import OneClassSVM

# 1. Trening: 200 zwykłych odczytów (temperatura, drgania); test: 20 zwykłych + 10 awarii
rng = np.random.default_rng(0)
trening = rng.normal([60, 5], [3, 1], size=(200, 2))
test_zwykle = rng.normal([60, 5], [3, 1], size=(20, 2))
awarie = rng.normal({A}, [3, 1], size=(10, 2))   # przełącznik „awarie” (tło)

# 2. Model uczy się „normy” tylko na zwykłych odczytach
model = OneClassSVM(
    nu={N},
    gamma="scale",
)
model.fit(trening)

# 3. Wynik: -1 = anomalia
print("trening poza normą:", (model.predict(trening) == -1).mean().round(3))
print("złapane awarie (z 10):", (model.predict(awarie) == -1).sum())
print("zwykłe w teście uznane za awarię (z 20):", (model.predict(test_zwykle) == -1).sum())''',
            kontrolki=[dict(param='N', typ='przelacznik', etykieta='nu',
                            opcje=[['0.01', '0.01'], ['0.05', '0.05'], ['0.2', '0.2'], ['0.5 (domyślnie)', '0.5']], wartosc='0.5'),
                       dict(param='A', typ='przelacznik', etykieta='awarie (tło)', opcje=[['wyraźne (75°, drgania 11)', '[75, 11]'], ['subtelne (67°, drgania 7.5)', '[67, 7.5]']], wartosc='[75, 11]')],
            rysunek='slupki',
            dane='''_tr = float((model.predict(trening) == -1).mean()); _aw = int((model.predict(awarie) == -1).sum()); _fa = int((model.predict(test_zwykle) == -1).sum())
_rys = {'slupki': [['trening poza normą (%)', round(100 * _tr, 1)], ['złapane awarie (z 10)', _aw, '#2e7d4f'], ['fałszywe alarmy (z 20)', _fa, '#a8442f']],
        'opis': '<p><b>Wybrane — nu={N}:</b> poza granicą zostało ' + format(100 * _tr, '.1f') + '% treningu (nu to górna granica tej części), złapane awarie: ' + str(_aw) + ' z 10, fałszywe alarmy: ' + str(_fa) + ' z 20 zwykłych odczytów.</p>',
        'porownaj': {'trening poza normą': round(_tr, 3), 'złapane awarie': _aw, 'fałszywe alarmy': _fa}}''',
            pulapki=[dict(etykieta='bardzo małe nu + subtelne awarie', ustaw={'N': '0.01', 'A': '[67, 7.5]'}, uwaga='Przy subtelnych awariach (67°, drgania 7.5) nu=0.01 rysuje granicę tak szeroko, że łapie tylko 6 z 10 awarii. Już nu=0.05 łapie wszystkie 10 przy 2 fałszywych alarmach na 20 zwykłych odczytów.'),
                     dict(etykieta='nu=0.2', ustaw={'N': '0.2'}, uwaga='nu to górna granica tego, jaka część treningu wypadnie poza normę: przy nu=0.2 poza normą jest 20.5% treningu, a w teście 6 z 20 zwykłych odczytów to fałszywe alarmy. Domyślne nu=0.5 daje aż 13 fałszywych alarmów na 20 — przy anomaliach ustaw nu ≈ ile anomalii się spodziewasz (np. 0.05).')],
        ),
    ),

    # ======================================================================== VarianceThreshold: threshold
    'threshold': dict(
        krotko='kolumny o wariancji ≤ threshold są usuwane (domyślnie 0.0 = tylko stałe kolumny)',
        gdy_nie={'VarianceThreshold': '0.0 — usuwa tylko kolumny, w których wszędzie jest ta sama wartość.',
                 'SelectFromModel': 'None = "mean" — zostają cechy z ważnością powyżej średniej (przy karze L1: powyżej 1e-5).'},
        tez_w=[('SelectFromModel', 'INNE znaczenie: próg WAŻNOŚCI cechy z modelu ("mean", "median", "1.5*mean", liczba)')],
        panel_model='VarianceThreshold',
        sterowanie_tytul=_tytul('threshold', 'VarianceThreshold; w tle — czy dane są najpierw skalowane'),
        sterowanie=dict(
            szablon='''import pandas as pd
from sklearn.feature_selection import VarianceThreshold
from sklearn.preprocessing import StandardScaler

# 1. Dane: 6 sklepów
sklepy = pd.DataFrame({
    "kraj": [1, 1, 1, 1, 1, 1],            # wszędzie to samo
    "promocja": [0, 0, 0, 0, 0, 1],        # prawie wszędzie to samo
    "ocena": [3, 4, 5, 4, 3, 5],           # skala 1–5
    "cena": [120, 80, 150, 95, 60, 130],   # złotówki
})
X = {S}

# 2. Usuń kolumny o wariancji ≤ threshold
wybor = VarianceThreshold(
    threshold={T},
)
wybor.fit(X)

# 3. Wynik
print("wariancje:", wybor.variances_.round(2))
print("zostały:", list(sklepy.columns[wybor.get_support()]))''',
            kontrolki=[dict(param='T', typ='przelacznik', etykieta='threshold',
                            opcje=[['0.0 (domyślnie)', '0.0'], ['0.2', '0.2'], ['1.0', '1.0'], ['2.0', '2.0']], wartosc='0.0'),
                       dict(param='S', typ='przelacznik', etykieta='skalowanie (tło)',
                            opcje=[['nie', 'sklepy'], ['StandardScaler', 'StandardScaler().fit_transform(sklepy)']], wartosc='sklepy')],
            rysunek='slupki',
            dane=_BLAD + _wciecie('''_z = wybor.get_support()
_rys = {'slupki': [[c + ' (wariancja)', round(float(v), 2), '#a8442f' if z else '#9aa3b5'] for c, v, z in zip(sklepy.columns, wybor.variances_, _z)],
        'opis': '<p>Słupki = wariancja każdej kolumny (variances_); czerwone zostały, szare wypadły. <b>Wybrane — threshold={T}:</b> zostały ' + str(list(sklepy.columns[_z])) + '.' + (' Uwaga: przy threshold=0.0 biblioteka zapisuje w variances_ MNIEJSZĄ z dwóch liczb: wariancję albo rozpiętość (max − min) — dlatego cena ma tu 90, a przy innych progach 936.81.' if {T} == 0 and '{S}' == 'sklepy' else '') + '</p>',
        'porownaj': {'kolumn zostało': int(_z.sum())}}'''),
            pulapki=[dict(etykieta='próg zależy od skali', ustaw={'T': '2.0'}, uwaga='threshold=2.0 usuwa ocenę (wariancja 0.67), choć ocena może być ważna — a zostawia cenę (936.81) tylko dlatego, że jest w złotówkach. Wariancja zależy od jednostek: ta sama cena w tysiącach złotych miałaby wariancję 0.00094 i wypadłaby. Próg większy od 0 ma sens tylko dla kolumn w tej samej skali (np. 0 / 1).'),
                     dict(etykieta='skalowanie + próg', ustaw={'S': 'StandardScaler().fit_transform(sklepy)', 'T': '1.0'}, blad='ValueError', uwaga='Po StandardScaler każda kolumna (poza stałą) ma wariancję dokładnie 1.0 — próg 1.0 usuwa wszystko i fit kończy się błędem ValueError „No feature in X meets the variance threshold 1.00000”. Po skalowaniu sensowny jest tylko threshold=0.0 (usunie stałe kolumny).')],
        ),
    ),

    # ======================================================================== RFE: n_features_to_select
    'n_features_to_select': dict(
        krotko='ile cech ma zostać po wyrzucaniu najsłabszych (domyślnie None = połowa)',
        gdy_nie={'RFE': 'None — zostaje połowa cech (przy 8 cechach: 4). Ile naprawdę potrzeba, sprawdza RFECV (sam wybiera liczbę walidacją krzyżową).'},
        tez_w=[('RFECV', 'brak tego parametru — liczbę cech wybiera sam (min_features_to_select = najmniej)'),
               ('SequentialFeatureSelector', 'tak samo (domyślnie "auto" = połowa)'),
               ('SelectKBest', 'podobnie k — ale cechy ocenia test, nie model')],
        sterowanie_tytul=_tytul('n_features_to_select', 'RFE(LogisticRegression()); dane: 8 cech, ważne tylko 0, 1, 2; w tle — skala cechy 0'),
        sterowanie=dict(
            szablon='''from sklearn.datasets import make_classification
from sklearn.feature_selection import RFE
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split

# 1. Dane: 8 cech — naprawdę coś mówią tylko cechy 0, 1, 2
X, y = make_classification(n_samples=300, n_features=8, n_informative=3, n_redundant=0,
                           shuffle=False, random_state=0)
X[:, 0] = X[:, 0] * {S}   # skala cechy 0 (np. złotówki zamiast tysięcy)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)

# 2. RFE: ucz, wyrzuć najsłabszą cechę, ucz znowu…
rfe = RFE(
    LogisticRegression(max_iter=5000),
    n_features_to_select={N},
)
rfe.fit(X_train, y_train)

# 3. Wynik
print("ranking_:", rfe.ranking_)
print("zostały cechy:", rfe.get_support(indices=True))
print("test:", round(rfe.score(X_test, y_test), 3))''',
            kontrolki=[dict(param='N', typ='przelacznik', etykieta='n_features_to_select',
                            opcje=[['None (domyślnie, połowa)', 'None'], ['1', '1'], ['3', '3'], ['0.5', '0.5']], wartosc='None'),
                       dict(param='S', typ='przelacznik', etykieta='skala cechy 0 (tło)', opcje=[['× 1', '1'], ['× 1000', '1000']], wartosc='1')],
            rysunek='slupki',
            dane='''_rys = {'slupki': [['cecha ' + str(i), int(r), '#a8442f' if r == 1 else '#9aa3b5'] for i, r in enumerate(rfe.ranking_)],
        'opis': '<p>Słupki = ranking_ każdej cechy: 1 (czerwone) = została, 2 = wyrzucona jako ostatnia, wyższe = wyrzucone wcześniej. <b>Wybrane — n_features_to_select={N}:</b> zostały cechy ' + str(rfe.get_support(indices=True).tolist()) + ', test ' + format(rfe.score(X_test, y_test), '.3f') + '.</p>',
        'porownaj': {'cech zostało': int(rfe.n_features_), 'test': round(rfe.score(X_test, y_test), 3)}}''',
            pulapki=[dict(etykieta='za mało cech', ustaw={'N': '1'}, uwaga='n_features_to_select=1 zostawia tylko cechę 1 — test spada z 0.722 (3 cechy: 0, 1, 2) do 0.656. Domyślne None zostawia połowę (4 cechy: 0, 1, 2 i przypadkową 3) — test 0.700.'),
                     dict(etykieta='cecha w innej skali', ustaw={'N': '3', 'S': '1000'}, uwaga='Gdy cecha 0 jest w innej skali (× 1000), jej waga w regresji logistycznej jest 1000 razy mniejsza — RFE ocenia cechy po wielkości wag, więc wyrzuca ją jako jedną z pierwszych (ranking_ 6), choć naprawdę jest ważna. Zostają cechy 1, 2, 3. Przed RFE z modelem liniowym przeskaluj cechy (StandardScaler w Pipeline).')],
        ),
    ),
}

# atrybut ★ alpha_ (RidgeCV, LassoCV, ElasticNetCV) — ten sam panel co alphas
POZIOM2_8['alpha_ / alphas_'] = dict(krotko='alpha wybrana walidacją krzyżową z listy alphas — z nią model jest nauczony',
                           gdy_nie={}, tez_w=[('LassoCV, ElasticNetCV', 'tak samo'), ('BayesianRidge', 'INNE znaczenie: oszacowana „dokładność” szumu (1 / wariancja błędu)')],
                           sterowanie=POZIOM2_8['alphas']['sterowanie'], sterowanie_tytul='🎛 Panel: alpha_ przy różnych listach alphas (RidgeCV)')
