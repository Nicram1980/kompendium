# -*- coding: utf-8 -*-
# NOWY WIDOK MODELI ML (krok 3W, 13.11.2026) — dane ręczne. Generator: _radar/modele_widok.py → data/modele-widok.js
# (poziom 1: tabela wszystkich parametrów i atrybutów modelu w haśle) + dopiski do Słownika parametrów (poziom 2:
# „Gdy nie ustawisz”, „Używany też w”, własny suwak jednego parametru) — slownik_parametrow.py czyta POZIOM2.
#
# MODELE[nazwa]:
#   modul, haslo (id hasła modelu w Leksykonie), wazne (★ — pełny opis + własny suwak w Słowniku parametrów),
#   czasem {nazwa: jedno zdanie}, rzadkie {nazwa: krótko albo ''} — każdy parametr z podpisu biblioteki MUSI być w jednej z trzech grup
#   (generator sprawdza); domyślne wartości generator bierze z biblioteki (inspect.signature), nie stąd.
#   atr_wazne / atr_czasem / atr_rzadkie — to samo dla atrybutów po fit (lista z biblioteki: dir(model po fit)).
# POZIOM2[nazwa parametru albo atrybutu]:
#   krotko (do tabeli), gdy_nie {model: co się dzieje, gdy nie ustawisz}, tez_w [(model, 'tak samo' / 'inaczej: …')],
#   sterowanie (panel „Co jeśli…” jednego parametru — format js/co-jesli.js), sterowanie_tytul.

MODELE = {
    'RandomForestClassifier': dict(
        modul='sklearn.ensemble',
        haslo='metoda-ml-przeglad-algorytmow-4',
        wazne=['n_estimators', 'max_depth', 'max_features', 'min_samples_leaf', 'class_weight', 'random_state'],
        czasem={
            'criterion': 'jak drzewo sprawdza, czy grupa jest „pomieszana” (różne klasy razem): "gini" (domyślnie), "entropy", "log_loss" — wynik zwykle prawie ten sam.',
            'min_samples_split': 'grupy mniejszej niż ta liczba wierszy drzewo już nie dzieli dalej — łagodniejsze hamowanie niż min_samples_leaf.',
            'max_leaf_nodes': 'najwyżej tyle odpowiedzi końcowych (liści) w każdym drzewie — hamuje drzewo jak max_depth, ale liczy liście, a nie pytania.',
            'bootstrap': 'True = każde drzewo uczy się na losowo wybranych wierszach (te same mogą trafić się kilka razy); False = każde na wszystkich wierszach (drzewa bardziej do siebie podobne).',
            'oob_score': 'True = las sam się sprawdza na wierszach, których dane drzewo nie widziało → wynik w oob_score_ (bez osobnego zbioru testowego).',
            'max_samples': 'ile wierszy dostaje jedno drzewo (np. 0.5 = połowa) — liczy się szybciej, a drzewa są bardziej różne.',
            'ccp_alpha': 'przycina drzewa po zbudowaniu: im większa liczba, tym mniej gałęzi (0.0 = bez przycinania).',
            'n_jobs': '-1 = drzewa uczą się na wszystkich rdzeniach procesora naraz (szybciej, wynik ten sam).',
            'warm_start': 'True = kolejne fit dokłada nowe drzewa do starych, zamiast budować las od nowa.',
            'verbose': 'ile komunikatów wypisuje w czasie uczenia (0 = nic).',
        },
        rzadkie={
            'min_weight_fraction_leaf': 'jak min_samples_leaf, ale jako część (ułamek) wszystkich wierszy, z ich wagami',
            'min_impurity_decrease': 'dziel grupę tylko wtedy, gdy po podziale „pomieszanie” spadnie co najmniej o tyle',
            'monotonic_cst': 'wymuszenie kierunku: „im więcej tej cechy, tym wyżej / niżej” (−1, 0, 1 dla każdej cechy)',
        },
        atr_wazne=['feature_importances_', 'classes_', 'estimators_', 'oob_score_'],
        atr_czasem={
            'n_features_in_': 'ile kolumn miało X przy fit (predict musi dostać tyle samo).',
            'feature_names_in_': 'nazwy kolumn — tylko gdy fit dostał tabelę DataFrame z nazwami.',
            'n_classes_': 'ile jest klas (to samo co len(classes_)).',
            'oob_decision_function_': 'szanse klas „poza workiem” dla każdego wiersza treningu (gdy oob_score=True).',
            'estimator_': 'wzór jednego drzewa (DecisionTreeClassifier), z którego las robi kopie.',
        },
        atr_rzadkie={
            'n_outputs_': 'ile kolumn ma y (zwykle 1)',
            'estimators_samples_': 'numery wierszy, na których uczyło się każde drzewo',
        },
    ),
}

# wspólne dane panelu (te same co w panelu hasła RandomForestClassifier — wyniki da się porównać)
_DANE = '''from sklearn.datasets import make_classification
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split

# 1. Dane do nauki: 400 wierszy, 10 cech (4 naprawdę coś mówią)
X, y = make_classification(
    n_samples=400,
    n_features=10,
    n_informative=4,
    flip_y=0.1,
    random_state=0,
)

# 2. Podział na trening i test
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=0
)
'''

POZIOM2 = {
    # ---------------- PARAMETRY ★ ----------------
    'n_estimators': dict(
        krotko='ile drzew jest w lesie',
        gdy_nie={'RandomForestClassifier': '100 drzew — zwykle wystarczy. Każde kolejne drzewo pomaga coraz mniej, a liczenie trwa coraz dłużej.'},
        tez_w=[('RandomForestRegressor', 'tak samo'), ('ExtraTreesClassifier', 'tak samo'),
               ('BaggingClassifier', 'inaczej: domyślnie tylko 10 modeli'), ('AdaBoostClassifier', 'inaczej: domyślnie 50; każde kolejne drzewo poprawia błędy poprzednich'),
               ('GradientBoostingClassifier', 'inaczej: drzewa uczą się po kolei — za dużo drzew może nauczyć się na pamięć; dobierasz razem z learning_rate'),
               ('XGBoost / LightGBM', 'inaczej: zwykle razem z early_stopping_rounds, który sam przestaje dokładać drzewa, gdy wynik już nie rośnie'),
               ('HistGradientBoostingClassifier', 'to samo pod inną nazwą: max_iter')],
        sterowanie_tytul='🎛 Suwak: zmieniasz tylko n_estimators (reszta bez zmian)',
        sterowanie=dict(
            szablon=_DANE + '''
# 3. Las i uczenie
model = RandomForestClassifier(
    n_estimators={N},
    random_state=0,
)
model.fit(X_train, y_train)

# 4. Wynik na teście
test_score = model.score(X_test, y_test)
print("Drzew:", {N})
print(f"Test:  {test_score:.3f}")''',
            kontrolki=[dict(param='N', typ='przelacznik', etykieta='n_estimators',
                            opcje=[['1', '1'], ['5', '5'], ['10', '10'], ['25', '25'], ['50', '50'], ['100 (domyślnie)', '100'], ['200', '200']], wartosc='100')],
            rysunek='krzywa',
            dane='''_ns = [1, 5, 10, 25, 50, 100, 200]; _te = []
for _n in _ns:
    _te.append([_n, RandomForestClassifier(n_estimators=_n, random_state=0).fit(X_train, y_train).score(X_test, y_test)])
_t = model.score(X_test, y_test)
_rys = {'linie': [{'xy': _te, 'kolor': '#a8442f', 'etykieta': 'test'}], 'znacznik': [{N}, _t], 'zakres_y': [0.6, 0.9],
        'opis': '<p>Oś pozioma: liczba drzew (od 1 do 200). Oś pionowa: ile odpowiedzi na teście jest dobrych.</p><p>Na początku wynik szybko rośnie, potem prawie stoi — po ok. 50 drzewach każde kolejne prawie nic nie dodaje.</p><p>Wybrane: <b>' + str({N}) + '</b> drzew → test <b>' + format(_t, '.3f') + '</b>.</p>',
        'porownaj': {'test': round(_t, 3)}}''',
            pulapki=[dict(etykieta='1 drzewo', ustaw={'N': '1'}, uwaga='Jedno drzewo uczy się na losowej części danych: test 0.65 zamiast 0.825. Las jest mocny dlatego, że wiele różnych drzew głosuje razem.'),
                     dict(etykieta='200 zamiast 100', ustaw={'N': '200'}, uwaga='Dwa razy więcej drzew: 0.825 → 0.833 — prawie bez zmiany, a liczy się dwa razy dłużej. Więcej drzew nie zepsuje lasu, ale też nie naprawi słabych danych.')],
        ),
    ),
    'max_depth': dict(
        krotko='ile pytań po kolei może zadać jedno drzewo',
        gdy_nie={'RandomForestClassifier': 'brak limitu — każde drzewo pyta tak długo, aż zapamięta trening (trening ≈ 1.0). W lesie to szkodzi mniej, bo drzewa głosują i ich pomyłki się znoszą.'},
        tez_w=[('DecisionTreeClassifier', 'tak samo — ale jedno drzewo bez limitu łatwiej uczy się na pamięć niż cały las'),
               ('RandomForestRegressor', 'tak samo'), ('GradientBoostingClassifier', 'inaczej: domyślnie 3 — krótkie drzewa; każde kolejne poprawia błędy poprzednich'),
               ('HistGradientBoostingClassifier', 'inaczej: domyślnie None (bez limitu), ale drzewo i tak kończy na 31 liściach (max_leaf_nodes=31)'),
               ('XGBoost', 'inaczej: domyślnie 6 pytań'), ('LightGBM', 'inaczej: −1 = bez limitu, ale drzewo kończy na 31 liściach (num_leaves=31)')],
        sterowanie_tytul='🎛 Suwak: zmieniasz tylko max_depth (reszta bez zmian; 50 drzew, żeby liczyło się szybciej)',
        sterowanie=dict(
            szablon=_DANE + '''
# 3. Las i uczenie (50 drzew, żeby liczyło się szybciej)
model = RandomForestClassifier(
    n_estimators=50,
    max_depth={D},
    random_state=0,
)
model.fit(X_train, y_train)

# 4. Wynik: trening i test
train_score = model.score(X_train, y_train)
test_score = model.score(X_test, y_test)
print(f"Trening: {train_score:.3f}")
print(f"Test:    {test_score:.3f}")''',
            kontrolki=[dict(param='D', typ='przelacznik', etykieta='max_depth',
                            opcje=[['1', '1'], ['2', '2'], ['3', '3'], ['4', '4'], ['6', '6'], ['8', '8'], ['12', '12'], ['None (domyślnie)', 'None']], wartosc='None')],
            rysunek='krzywa',
            dane='''_ds = [1, 2, 3, 4, 6, 8, 12]; _tr = []; _te = []
for _d in _ds:
    _m = RandomForestClassifier(n_estimators=50, max_depth=_d, random_state=0).fit(X_train, y_train)
    _tr.append([_d, _m.score(X_train, y_train)]); _te.append([_d, _m.score(X_test, y_test)])
_t = model.score(X_test, y_test); _d = {D}
_rys = {'linie': [{'xy': _tr, 'kolor': '#4a7a96', 'etykieta': 'trening'}, {'xy': _te, 'kolor': '#a8442f', 'etykieta': 'test'}], 'znacznik': [12 if _d is None else _d, _t], 'zakres_y': [0.6, 1.0],
        'opis': '<p>Oś pozioma: max_depth od 1 do 12. Niebieska linia = wynik na treningu, czerwona = na teście.</p><p>Przy 1–2 pytaniach drzewa są za proste — słabo wypada i trening, i test. Od ok. 4 pytań test już nie rośnie, a trening rośnie dalej aż do 1.0 — to jest uczenie się na pamięć.</p><p>Wybrane: max_depth=<b>' + str(_d) + '</b> → test <b>' + format(_t, '.3f') + '</b>' + (' (None = bez limitu, kropka na końcu osi).' if _d is None else '.') + '</p>',
        'porownaj': {'trening': round(model.score(X_train, y_train), 3), 'test': round(_t, 3)}}''',
            pulapki=[dict(etykieta='za płytko (1)', ustaw={'D': '1'}, uwaga='Każde drzewo zadaje tylko jedno pytanie: trening 0.70, test 0.65 — model jest za prosty (niedouczony). Głosowanie wielu bardzo prostych drzew tego nie naprawi.'),
                     dict(etykieta='4 = tyle co bez limitu', ustaw={'D': '4'}, uwaga='Przy max_depth=4: trening 0.921, test 0.825 — na teście dokładnie tyle samo co bez limitu (None), choć trening jest niższy. Trening 1.0 w lesie to jeszcze nie alarm — oceniaj po wyniku na teście.')],
        ),
    ),
    'max_features': dict(
        krotko='spośród ilu losowych cech drzewo wybiera przy każdym pytaniu',
        gdy_nie={'RandomForestClassifier': '"sqrt" (pierwiastek) — przy 10 cechach każde pytanie wybiera spośród ok. 3 losowych cech. Dzięki temu drzewa są do siebie niepodobne, a ich głosowanie działa lepiej.'},
        tez_w=[('ExtraTreesClassifier', 'tak samo (domyślnie "sqrt")'), ('RandomForestRegressor', 'inaczej: domyślnie 1.0 = wszystkie cechy przy każdym pytaniu'),
               ('DecisionTreeClassifier', 'inaczej: domyślnie None = wszystkie cechy (jedno drzewo nie musi się różnić od innych)'),
               ('SelectFromModel', 'INNE znaczenie: ile cech najwyżej zostawić w danych')],
        sterowanie_tytul='🎛 Przełącznik: zmieniasz tylko max_features (reszta bez zmian; 50 drzew)',
        sterowanie=dict(
            szablon=_DANE + '''
# 3. Las i uczenie (50 drzew, żeby liczyło się szybciej)
model = RandomForestClassifier(
    n_estimators=50,
    max_features={F},
    random_state=0,
)
model.fit(X_train, y_train)

# 4. Wynik na teście
test_score = model.score(X_test, y_test)
print("max_features:", {F})
print(f"Test: {test_score:.3f}")''',
            kontrolki=[dict(param='F', typ='przelacznik', etykieta='max_features',
                            opcje=[['"sqrt" (domyślnie)', '"sqrt"'], ['"log2"', '"log2"'], ['0.5 (połowa)', '0.5'], ['None (wszystkie)', 'None'], ['1', '1']], wartosc='"sqrt"')],
            rysunek='slupki',
            dane='''_op = [('sqrt', "sqrt"), ('log2', "log2"), ('0.5', 0.5), ('None', None), ('1', 1)]; _b = []
for _et, _v in _op:
    _s = RandomForestClassifier(n_estimators=50, max_features=_v, random_state=0).fit(X_train, y_train).score(X_test, y_test)
    _b.append([_et, _s, '#a8442f' if _v == {F} else None])
_t = model.score(X_test, y_test)
_rys = {'slupki': _b, 'opis': '<p>Każdy słupek to wynik na teście dla jednej wartości (czerwony = wybrana).</p><p>Przy 10 cechach "sqrt" i "log2" dają to samo: ok. 3 cechy do wyboru. 1 = każde pytanie o jedną losową cechę — drzewa są bardzo różne, ale słabe.</p>',
        'porownaj': {'test': round(_t, 3)}}''',
            pulapki=[dict(etykieta='max_features=1', ustaw={'F': '1'}, uwaga='Przy każdym pytaniu tylko jedna losowa cecha: test spada do 0.758. Za dużo losowania też szkodzi — drzewo często musi pytać o cechę, która nic nie mówi.'),
                     dict(etykieta='None ≠ las?', ustaw={'F': 'None'}, uwaga='Wszystkie cechy przy każdym pytaniu: tu 0.842 (lepiej niż "sqrt"), ale drzewa są do siebie bardzo podobne — las traci swoją główną zaletę. Domyślne "sqrt" nie zawsze wygrywa; warto sprawdzić 2–3 wartości.')],
        ),
    ),
    'min_samples_leaf': dict(
        krotko='ile wierszy najmniej musi zostać na końcu każdej ścieżki pytań (w liściu)',
        gdy_nie={'RandomForestClassifier': '1 — odpowiedź w [[liściu|pojecie-drzewo-czesci]] może opierać się na jednym [[wierszu|pojecie-tabela-danych]] z treningu, więc drzewa zapamiętują trening prawie w całości (trening ≈ 1.0).'},
        tez_w=[('DecisionTreeClassifier', 'tak samo'), ('ExtraTreesClassifier', 'tak samo'), ('GradientBoostingClassifier', 'tak samo (domyślnie 1)'),
               ('HistGradientBoostingClassifier', 'inaczej: domyślnie 20'), ('LightGBM', 'to samo pod nazwą min_child_samples (domyślnie 20)')],
        sterowanie_tytul='🎛 Przełącznik: zmieniasz tylko min_samples_leaf (reszta bez zmian; 50 drzew)',
        sterowanie=dict(
            szablon=_DANE + '''
# 3. Las i uczenie (50 drzew, żeby liczyło się szybciej)
model = RandomForestClassifier(
    n_estimators=50,
    min_samples_leaf={L},
    random_state=0,
)
model.fit(X_train, y_train)

# 4. Wynik: trening i test
train_score = model.score(X_train, y_train)
test_score = model.score(X_test, y_test)
print(f"Trening: {train_score:.3f}")
print(f"Test:    {test_score:.3f}")''',
            kontrolki=[dict(param='L', typ='przelacznik', etykieta='min_samples_leaf',
                            opcje=[['1 (domyślnie)', '1'], ['2', '2'], ['5', '5'], ['10', '10'], ['20', '20'], ['50', '50']], wartosc='1')],
            rysunek='krzywa',
            dane='''_ls = [1, 2, 5, 10, 20, 50]; _tr = []; _te = []
for _l in _ls:
    _m = RandomForestClassifier(n_estimators=50, min_samples_leaf=_l, random_state=0).fit(X_train, y_train)
    _tr.append([_l, _m.score(X_train, y_train)]); _te.append([_l, _m.score(X_test, y_test)])
_t = model.score(X_test, y_test)
_rys = {'linie': [{'xy': _tr, 'kolor': '#4a7a96', 'etykieta': 'trening'}, {'xy': _te, 'kolor': '#a8442f', 'etykieta': 'test'}], 'znacznik': [{L}, _t], 'zakres_y': [0.6, 1.0],
        'opis': '<p>Oś pozioma: min_samples_leaf od 1 do 50. Niebieska linia = trening, czerwona = test.</p><p>Im większa liczba, tym każda odpowiedź opiera się na większej grupie wierszy, a nie na jednym dziwnym przypadku — trening spada z 1.0. Tutaj test też spada, bo ten las i tak nie uczył się mocno na pamięć.</p><p>Wybrane: <b>' + str({L}) + '</b> → test <b>' + format(_t, '.3f') + '</b>.</p>',
        'porownaj': {'trening': round(model.score(X_train, y_train), 3), 'test': round(_t, 3)}}''',
            pulapki=[dict(etykieta='za duże (50)', ustaw={'L': '50'}, uwaga='Każda odpowiedź musi opierać się na 50 wierszach, a w treningu jest ich tylko 280: test 0.692 zamiast 0.825 — drzewa są za proste.'),
                     dict(etykieta='„hamulec” nie zawsze pomaga', ustaw={'L': '5'}, uwaga='5 zamiast 1: trening 1.0 → 0.939, ale test 0.825 → 0.792. W lesie takie hamowanie drzew rzadko poprawia test — bardziej przydaje się przy jednym drzewie i razem z class_weight (zobacz hasło class_weight).')],
        ),
    ),
    'class_weight': dict(
        krotko='jak ważna jest każda klasa przy uczeniu (rzadkiej klasie można dać większą wagę)',
        gdy_nie={'RandomForestClassifier': 'None — każdy [[wiersz|pojecie-tabela-danych]] liczy się tak samo. Gdy jedna klasa jest rzadka (np. 8% wierszy), las często jej nie zauważa.'},
        tez_w=[('LogisticRegression', 'tak samo (None / "balanced" / słownik)'), ('SVC', 'tak samo'), ('DecisionTreeClassifier', 'tak samo'),
               ('RandomForestClassifier / ExtraTreesClassifier', 'dodatkowo "balanced_subsample" — wagi liczone osobno dla danych każdego drzewa'),
               ('Keras', 'inaczej: model.fit(..., class_weight={0: 1, 1: 5}) — wagi podajesz przy fit, a nie przy budowie modelu'),
               ('XGBoost', 'to samo pod nazwą scale_pos_weight (jedna liczba: ile razy ważniejsza jest klasa 1)')],
        sterowanie_tytul='🎛 Przełącznik: class_weight na danych, w których jedna klasa jest rzadka (8%)',
        sterowanie=dict(
            szablon='''from sklearn.datasets import make_classification
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import recall_score
from sklearn.model_selection import train_test_split

# 1. Dane z rzadką klasą: tylko ok. 8% wierszy ma y = 1
X, y = make_classification(
    n_samples=800,
    n_features=8,
    n_informative=3,
    weights=[0.92],
    flip_y=0.03,
    class_sep=0.8,
    random_state=1,
)

# 2. Podział na trening i test (stratify: w obu tyle samo procent rzadkiej klasy)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=0, stratify=y
)

# 3. Las i uczenie
model = RandomForestClassifier(
    n_estimators=50,
    class_weight={W},
    min_samples_leaf={L},
    random_state=0,
)
model.fit(X_train, y_train)

# 4. Wynik: trafność i ile rzadkich przypadków model znalazł (recall)
test_score = model.score(X_test, y_test)
recall = recall_score(y_test, model.predict(X_test))
print(f"Trafność:              {test_score:.3f}")
print(f"Recall rzadkiej klasy: {recall:.3f}")''',
            kontrolki=[dict(param='W', typ='przelacznik', etykieta='class_weight',
                            opcje=[['None (domyślnie)', 'None'], ['"balanced"', '"balanced"'], ['"balanced_subsample"', '"balanced_subsample"'], ['{0: 1, 1: 10}', '{0: 1, 1: 10}'], ['{0: 1, 1: 1}', '{0: 1, 1: 1}']], wartosc='None'),
                       dict(param='L', typ='przelacznik', etykieta='min_samples_leaf (tło)', opcje=[['10', '10'], ['1 (domyślnie)', '1']], wartosc='10')],
            rysunek='slupki',
            dane='''from sklearn.metrics import precision_score
_p = model.predict(X_test)
_r = recall_score(y_test, _p); _pr = precision_score(y_test, _p, zero_division=0); _a = model.score(X_test, y_test)
_zd = {'None': 'None: każdy wiersz liczy się tak samo — las uczy się głównie klasy częstej.',
       'balanced': '"balanced": rzadka klasa dostaje tyle razy większą wagę, ile razy jest rzadsza (tu ok. 5.6, częsta ok. 0.55).',
       'balanced_subsample': '"balanced_subsample": to samo co "balanced", ale każde drzewo liczy wagi na swoich wylosowanych wierszach — wynik podobny.',
       "{0: 1, 1: 10}": '{0: 1, 1: 10}: wagi wpisane ręcznie — klasa 0 (częsta) waga 1, klasa 1 (rzadka) waga 10, czyli liczy się 10 razy bardziej.',
       "{0: 1, 1: 1}": '{0: 1, 1: 1}: obie klasy mają tę samą wagę — to samo co None, bo liczy się stosunek wag.'}
_rys = {'slupki': [['trafność', _a], ['recall rzadkiej', _r, '#a8442f'], ['precyzja rzadkiej', _pr, '#4a7a96']],
        'opis': '<p><b>Wybrane — ' + _zd[str({W})] + '</b></p><p>Recall = jaką część prawdziwych „rzadkich” przypadków model znalazł (w teście jest ich ' + str(int(y_test.sum())) + ' z ' + str(len(y_test)) + ').</p><p>Trafność prawie się nie zmienia, bo 92% <a class="analiza-xlink" data-id="pojecie-tabela-danych">wierszy</a> to i tak klasa częsta — model, który zawsze mówi „częsta”, też ma ok. 92%.</p>',
        'porownaj': {'trafność': round(_a, 3), 'recall': round(_r, 3), 'precyzja': round(_pr, 3)}}''',
            pulapki=[dict(etykieta='balanced pomaga', ustaw={'W': '"balanced"', 'L': '10'}, uwaga='Model znajduje dużo więcej rzadkich przypadków: recall 0.273 → 0.591, a trafność prawie bez zmian (0.933 → 0.938). Model zaczął zauważać rzadką klasę.'),
                     dict(etykieta='{0: 1, 1: 10} — cena: fałszywe alarmy', ustaw={'W': '{0: 1, 1: 10}', 'L': '10'}, uwaga='Ręczna waga 10 dla rzadkiej klasy: recall 0.273 → 0.591, ale precyzja 1.000 → 0.650. Co trzecie „rzadka!” to teraz fałszywy alarm. Większa waga znajduje więcej rzadkich przypadków, ale częściej myli się w drugą stronę — wagę dobierz do kosztu pomyłki.')],
            bez_zmian={'W={0: 1, 1: 1}': 'waga 1 dla obu klas to to samo co brak wag (None) — liczy się STOSUNEK wag, a tu jest 1 : 1.'},
        ),
    ),
    'random_state': dict(
        krotko='„ziarno” losowania — ta sama liczba = za każdym razem ten sam las',
        gdy_nie={'RandomForestClassifier': 'None — przy każdym uruchomieniu powstaje inny las i wynik jest trochę inny.'},
        tez_w=[('każdy model z losowością (drzewa, KMeans, MLP, SGD…)', 'tak samo'), ('train_test_split, KFold(shuffle=True)', 'tak samo — ustala, jak losowo dzielone są dane'),
               ('NumPy', 'inaczej: np.random.default_rng(seed=0)'), ('Keras', 'inaczej: keras.utils.set_random_seed(0) — jedna liczba dla całego programu'),
               ('PyTorch', 'inaczej: torch.manual_seed(0)')],
        sterowanie_tytul='🎛 Przełącznik: zmieniasz tylko random_state (reszta bez zmian; 50 drzew)',
        sterowanie=dict(
            szablon=_DANE + '''
# 3. Las i uczenie (50 drzew, żeby liczyło się szybciej)
model = RandomForestClassifier(
    n_estimators=50,
    random_state={S},
)
model.fit(X_train, y_train)

# 4. Wynik na teście
test_score = model.score(X_test, y_test)
print("random_state:", {S})
print(f"Test: {test_score:.3f}")''',
            kontrolki=[dict(param='S', typ='przelacznik', etykieta='random_state',
                            opcje=[['0', '0'], ['1', '1'], ['2', '2'], ['3', '3'], ['6', '6'], ['42', '42']], wartosc='0')],
            rysunek='krzywa',
            dane='''_pk = []
for _s in range(10):
    _pk.append([_s, RandomForestClassifier(n_estimators=50, random_state=_s).fit(X_train, y_train).score(X_test, y_test)])
_t = model.score(X_test, y_test); _w = [p[1] for p in _pk]
_rys = {'punkty': _pk, 'znacznik': [{S}, _t] if {S} < 10 else None, 'zakres_y': [0.75, 0.9],
        'opis': '<p>Każda kropka to ten sam las, tylko z innym ziarnem (0 … 9). Wynik zmienia się od ' + format(min(_w), '.3f') + ' do ' + format(max(_w), '.3f') + ' — tyle robi samo szczęście w losowaniu.</p><p>Wybrane: random_state=<b>' + str({S}) + '</b> → test <b>' + format(_t, '.3f') + '</b>.</p>',
        'porownaj': {'test': round(_t, 3)}}''',
            pulapki=[dict(etykieta='„lepsze” ziarno', ustaw={'S': '6'}, uwaga='Ziarno 6 daje 0.833, ziarno 1 — 0.808. To nie jest lepszy model, tylko szczęście w losowaniu. Nie dobieraj random_state pod wynik; porównuj ustawienia przy tym samym ziarnie albo sprawdź kilka ziaren.'),
                     dict(etykieta='42 nie jest magiczne', ustaw={'S': '42'}, uwaga='42 to tylko zwyczaj z książek, a nie najlepsza liczba. Liczy się tylko to, żeby liczba była zawsze ta sama.')],
        ),
    ),
    # ---------------- PARAMETRY „czasem” z własnym wpisem (13.11 czat 3 — próbka: bootstrap) ----------------
    'bootstrap': dict(
        krotko='czy każde drzewo uczy się na losowo wylosowanych wierszach (True), czy na wszystkich (False)',
        gdy_nie={'RandomForestClassifier': 'True — każde drzewo dostaje losowy „worek” [[wierszy|pojecie-tabela-danych]] (ok. 63% różnych wierszy, część powtórzona). Drzewa wychodzą różne, a ok. 1/3 wierszy każde drzewo „odkłada na bok” — na nich działa oob_score.'},
        tez_w=[('RandomForestRegressor', 'tak samo'), ('ExtraTreesClassifier', 'inaczej: domyślnie False — drzewa i tak są różne, bo progi pytań losuje'),
               ('BaggingClassifier', 'tak samo (domyślnie True); obok bootstrap_features — losowanie kolumn zamiast wierszy'),
               ('IsolationForest', 'inaczej: domyślnie False'),
               ('GradientBoostingClassifier / XGBoost', 'ta sama idea pod nazwą subsample (np. 0.8 = każde drzewo dostaje 80% wierszy, bez powtórzeń)')],
        sterowanie_tytul='🎛 Przełącznik: bootstrap — drzewa na losowych wierszach albo na wszystkich (50 drzew)',
        sterowanie=dict(
            szablon=_DANE + '''
# 3. Las i uczenie (50 drzew, żeby liczyło się szybciej)
model = RandomForestClassifier(
    n_estimators=50,
    bootstrap={B},
    oob_score={O},
    random_state=0,
)
model.fit(X_train, y_train)

# 4. Wynik: trening i test
train_score = model.score(X_train, y_train)
test_score = model.score(X_test, y_test)
print(f"Trening: {train_score:.3f}")
print(f"Test:    {test_score:.3f}")

# 5. Wynik „poza workiem” — tylko gdy oob_score=True
if model.oob_score:
    print(f"OOB:     {model.oob_score_:.3f}")''',
            kontrolki=[dict(param='B', typ='przelacznik', etykieta='bootstrap', opcje=[['True (domyślnie)', 'True'], ['False', 'False']], wartosc='True'),
                       dict(param='O', typ='przelacznik', etykieta='oob_score (tło)', opcje=[['False (domyślnie)', 'False'], ['True', 'True']], wartosc='False')],
            rysunek='slupki',
            dane='''import numpy as _np
_P = _np.array([_d.predict(X_test) for _d in model.estimators_])
_zg = float(_np.mean([_np.mean(_P[_i] == _P[_j]) for _i in range(len(_P)) for _j in range(_i + 1, len(_P))]))
_jed = float(_np.mean([_d.score(X_test, y_test) for _d in model.estimators_]))
_t = model.score(X_test, y_test)
_zd = {True: 'True: każde drzewo uczyło się na swoim losowym „worku” wierszy — drzewa różnią się bardziej.',
       False: 'False: każde drzewo uczyło się na wszystkich wierszach — różnią się tylko losowaniem cech przy pytaniach, więc częściej mówią to samo.'}
_rys = {'slupki': [['zgodność drzew', _zg, '#4a7a96'], ['jedno drzewo (średnio)', _jed], ['cały las (test)', _t, '#a8442f']],
        'opis': '<p><b>Wybrane — ' + _zd[{B}] + '</b></p><p>„Zgodność drzew” = jak często dwa drzewa dają tę samą odpowiedź na teście (1.0 = zawsze to samo). Las zyskuje na głosowaniu tylko wtedy, gdy drzewa mylą się w różnych miejscach.</p>',
        'porownaj': {'test': round(_t, 3), 'zgodność drzew': round(_zg, 3), 'jedno drzewo': round(_jed, 3)}}''',
            pulapki=[dict(etykieta='False — ten sam wynik?', ustaw={'B': 'False'}, uwaga='Test zostaje 0.825, ale drzewa są do siebie bardziej podobne (zgodność 0.664 → 0.723). Tu las ratuje losowanie cech (max_features), więc wynik się nie zmienił — na innych danych bootstrap=False często wypada słabiej. To nie błąd, że liczba testu stoi.'),
                     dict(etykieta='oob bez worka', ustaw={'B': 'False', 'O': 'True'}, blad='ValueError', uwaga='bootstrap=False i oob_score=True → ValueError „Out of bag estimation only available if bootstrap=True”. Bez losowania każde drzewo widziało wszystkie wiersze, więc nie ma wierszy „poza workiem”, na których las mógłby sprawdzić sam siebie.')],
            bez_zmian='test wyszedł ten sam przypadkiem — drzewa i tak się zmieniły (zobacz „zgodność drzew”).',
        ),
    ),
    # ---------------- PARAMETRY „czasem” (3W2, 13.11) — własny wpis; panel tylko tam, gdzie zmiana widać w wyniku ----------------
    'criterion': dict(
        krotko='jak drzewo sprawdza, czy grupa jest „pomieszana” (różne klasy razem)',
        gdy_nie={'RandomForestClassifier': '"gini" — drzewo wybiera pytanie, po którym w grupach zostaje najmniej „bałaganu”. Inne miary dają zwykle prawie ten sam wynik.'},
        tez_w=[('DecisionTreeClassifier', 'tak samo'), ('ExtraTreesClassifier', 'tak samo'),
               ('DecisionTreeRegressor', 'inaczej: domyślnie "squared_error" — w regresji mierzy błąd liczby, a nie pomieszanie klas'),
               ('GradientBoostingClassifier', 'inaczej: domyślnie "friedman_mse" — drzewa boostingu przewidują poprawki (liczby), nie klasy')],
        sterowanie_tytul='🎛 Przełącznik: criterion — trzy sposoby mierzenia „bałaganu” w grupie (50 drzew)',
        sterowanie=dict(
            szablon=_DANE + """
# 3. Las i uczenie (50 drzew, żeby liczyło się szybciej)
model = RandomForestClassifier(
    n_estimators=50,
    criterion={C},
    random_state=0,
)
model.fit(X_train, y_train)

# 4. Wynik: trening, test i średnia liczba liści w drzewie
train_score = model.score(X_train, y_train)
test_score = model.score(X_test, y_test)
liscie = sum(d.get_n_leaves() for d in model.estimators_) / len(model.estimators_)
print(f"Trening: {train_score:.3f}")
print(f"Test:    {test_score:.3f}")
print(f"Liście:  {liscie:.1f} (średnio w drzewie)")""",
            kontrolki=[dict(param='C', typ='przelacznik', etykieta='criterion', opcje=[['"gini" (domyślnie)', '"gini"'], ['"entropy"', '"entropy"'], ['"log_loss"', '"log_loss"']], wartosc='"gini"')],
            rysunek='slupki',
            dane="""_t = model.score(X_test, y_test)
_l = sum(_d.get_n_leaves() for _d in model.estimators_) / len(model.estimators_)
_zd = {'gini': '"gini": szansa, że dwa losowe wiersze z grupy mają różne klasy.', 'entropy': '"entropy": miara „niepewności” z teorii informacji.', 'log_loss': '"log_loss": inna nazwa tego samego co "entropy" — drzewa identyczne.'}
_rys = {'slupki': [['trening', model.score(X_train, y_train), '#4a7a96'], ['test', _t, '#a8442f']],
        'opis': '<p><b>Wybrane — ' + _zd[{C}] + '</b></p><p>Las zbudował drzewa ze średnio <b>' + format(_l, '.1f') + '</b> <a class="analiza-xlink" data-id="pojecie-drzewo-czesci">liśćmi</a>. Inna miara = trochę inne pytania w drzewach, ale odpowiedź lasu zwykle prawie ta sama.</p>',
        'porownaj': {'test': round(_t, 3), 'liście w drzewie': round(_l, 1)}}""",
            pulapki=[dict(etykieta='entropy — lepsze?', ustaw={'C': '"entropy"'}, uwaga='Test zostaje 0.825 — zmieniły się tylko drzewa (średnio 37.9 → 35.5 liści). Miara „bałaganu” rzadko zmienia wynik; max_depth czy min_samples_leaf zmieniają go dużo bardziej. To nie błąd, że liczba testu stoi.'),
                     dict(etykieta='log_loss = entropy', ustaw={'C': '"log_loss"'}, uwaga='"log_loss" daje dokładnie to samo co "entropy" (35.5 liści, test 0.825) — to dwie nazwy tej samej miary (nowsza nazwa: log_loss).')],
            bez_zmian='inna miara „bałaganu” zbudowała trochę inne drzewa (zobacz liczbę liści), ale na teście odpowiadają tak samo.',
        ),
    ),
    'min_samples_split': dict(
        krotko='grupy mniejszej niż ta liczba wierszy drzewo już nie dzieli dalej',
        gdy_nie={'RandomForestClassifier': '2 — drzewo dzieli każdą grupę, w której są choć 2 [[wiersze|pojecie-tabela-danych]], więc rośnie aż do pojedynczych przypadków (trening ≈ 1.0).'},
        tez_w=[('DecisionTreeClassifier', 'tak samo'), ('ExtraTreesClassifier', 'tak samo'), ('GradientBoostingClassifier', 'tak samo (domyślnie 2)'),
               ('min_samples_leaf', 'krewny: min_samples_split pilnuje grupy PRZED pytaniem, min_samples_leaf — każdej części PO pytaniu (mocniejszy hamulec)')],
        sterowanie_tytul='🎛 Przełącznik: min_samples_split — od jakiej wielkości grupy drzewo przestaje ją dzielić (50 drzew)',
        sterowanie=dict(
            szablon=_DANE + """
# 3. Las i uczenie (50 drzew, żeby liczyło się szybciej)
model = RandomForestClassifier(
    n_estimators=50,
    min_samples_split={S},
    random_state=0,
)
model.fit(X_train, y_train)

# 4. Wynik: trening i test
train_score = model.score(X_train, y_train)
test_score = model.score(X_test, y_test)
print(f"Trening: {train_score:.3f}")
print(f"Test:    {test_score:.3f}")""",
            kontrolki=[dict(param='S', typ='przelacznik', etykieta='min_samples_split', opcje=[['2 (domyślnie)', '2'], ['5', '5'], ['10', '10'], ['20', '20'], ['50', '50'], ['100', '100']], wartosc='2')],
            rysunek='krzywa',
            dane="""_ss = [2, 5, 10, 20, 50, 100]; _tr = []; _te = []
for _s in _ss:
    _m = RandomForestClassifier(n_estimators=50, min_samples_split=_s, random_state=0).fit(X_train, y_train)
    _tr.append([_s, _m.score(X_train, y_train)]); _te.append([_s, _m.score(X_test, y_test)])
_t = model.score(X_test, y_test)
_rys = {'linie': [{'xy': _tr, 'kolor': '#4a7a96', 'etykieta': 'trening'}, {'xy': _te, 'kolor': '#a8442f', 'etykieta': 'test'}], 'znacznik': [{S}, _t], 'zakres_y': [0.6, 1.0],
        'opis': '<p>Oś pozioma: min_samples_split od 2 do 100. Niebieska linia = trening, czerwona = test.</p><p>Im większa liczba, tym wcześniej drzewo przestaje zadawać pytania — mniej <a class="analiza-xlink" data-id="pojecie-drzewo-czesci">gałęzi</a>, trening spada z 1.0. Do ok. 20 test prawie stoi, przy 100 drzewa są już za proste.</p><p>Wybrane: <b>' + str({S}) + '</b> → test <b>' + format(_t, '.3f') + '</b>.</p>',
        'porownaj': {'trening': round(model.score(X_train, y_train), 3), 'test': round(_t, 3)}}""",
            pulapki=[dict(etykieta='za duże (100)', ustaw={'S': '100'}, uwaga='W treningu jest 280 wierszy — grupy mniejszej niż 100 drzewo już nie dzieli, więc kończy po 2–3 pytaniach: test 0.825 → 0.725.'),
                     dict(etykieta='5 — prawie nic', ustaw={'S': '5'}, uwaga='5 zamiast 2: trening 1.0 → 0.986, test 0.825 → 0.817. min_samples_split to łagodny hamulec — gdy chcesz naprawdę uprościć drzewa, mocniej działa min_samples_leaf albo max_depth.')],
        ),
    ),
    'max_leaf_nodes': dict(
        krotko='najwyżej tyle odpowiedzi końcowych (liści) w każdym drzewie',
        gdy_nie={'RandomForestClassifier': 'None — bez limitu: drzewo ma tyle [[liści|pojecie-drzewo-czesci]], ile potrzebuje (tu średnio ok. 38).'},
        tez_w=[('DecisionTreeClassifier', 'tak samo'), ('ExtraTreesClassifier', 'tak samo'), ('GradientBoostingClassifier', 'tak samo (domyślnie None)'),
               ('HistGradientBoostingClassifier', 'inaczej: domyślnie 31'), ('LightGBM', 'to samo pod nazwą num_leaves (domyślnie 31)')],
        sterowanie_tytul='🎛 Przełącznik: max_leaf_nodes — limit liści w każdym drzewie (50 drzew)',
        sterowanie=dict(
            szablon=_DANE + """
# 3. Las i uczenie (50 drzew, żeby liczyło się szybciej)
model = RandomForestClassifier(
    n_estimators=50,
    max_leaf_nodes={M},
    random_state=0,
)
model.fit(X_train, y_train)

# 4. Wynik: trening i test
train_score = model.score(X_train, y_train)
test_score = model.score(X_test, y_test)
print(f"Trening: {train_score:.3f}")
print(f"Test:    {test_score:.3f}")""",
            kontrolki=[dict(param='M', typ='przelacznik', etykieta='max_leaf_nodes', opcje=[['None (domyślnie)', 'None'], ['4', '4'], ['8', '8'], ['16', '16'], ['32', '32'], ['64', '64']], wartosc='None')],
            rysunek='krzywa',
            dane="""_ms = [4, 8, 16, 32, 64]; _tr = []; _te = []
for _v in _ms:
    _m = RandomForestClassifier(n_estimators=50, max_leaf_nodes=_v, random_state=0).fit(X_train, y_train)
    _tr.append([_v, _m.score(X_train, y_train)]); _te.append([_v, _m.score(X_test, y_test)])
_t = model.score(X_test, y_test)
_l = sum(_d.get_n_leaves() for _d in model.estimators_) / len(model.estimators_)
_rys = {'linie': [{'xy': _tr, 'kolor': '#4a7a96', 'etykieta': 'trening'}, {'xy': _te, 'kolor': '#a8442f', 'etykieta': 'test'}], 'zakres_y': [0.6, 1.0],
        'opis': '<p>Oś pozioma: max_leaf_nodes od 4 do 64 (None = bez limitu, nie ma go na osi). Niebieska linia = trening, czerwona = test.</p><p>Mało <a class="analiza-xlink" data-id="pojecie-drzewo-czesci">liści</a> = drzewo zna tylko ogólne zasady. Gdy limit jest większy niż to, czego drzewo i tak potrzebuje (tu ok. 38), limit przestaje działać.</p><p>Wybrane: <b>' + str({M}) + '</b> → średnio <b>' + format(_l, '.1f') + '</b> liści, test <b>' + format(_t, '.3f') + '</b>.</p>',
        'porownaj': {'trening': round(model.score(X_train, y_train), 3), 'test': round(_t, 3), 'liście w drzewie': round(_l, 1)}}""",
            pulapki=[dict(etykieta='za mało (4)', ustaw={'M': '4'}, uwaga='Tylko 4 liście w drzewie (ok. 2–3 pytania): trening 0.793, test 0.733 zamiast 0.825 — drzewa za proste.'),
                     dict(etykieta='64 = prawie bez limitu', ustaw={'M': '64'}, uwaga='Limit 64, a drzewa i tak potrzebują ok. 39 liści — limit prawie nic nie robi (38.9 liści). Test 0.800 zamiast 0.825 to tylko trochę inne drzewa (rosną od najlepszego pytania, a nie poziomami).')],
        ),
    ),
    'oob_score': dict(
        krotko='True = las sam sprawdza się na wierszach, których dane drzewo nie widziało (wynik w oob_score_)',
        gdy_nie={'RandomForestClassifier': 'False — las nie liczy oceny „poza workiem”; atrybutu oob_score_ nie ma. Wynik oceniasz na osobnym zbiorze testowym.'},
        tez_w=[('RandomForestRegressor', 'tak samo (oob_score_ = R²)'), ('ExtraTreesClassifier', 'tak samo, ale wymaga bootstrap=True (tam domyślnie False)'),
               ('BaggingClassifier', 'tak samo (domyślnie False)')],
        sterowanie_tytul='🎛 Przełącznik: oob_score — ocena „poza workiem” obok zwykłego testu',
        sterowanie=dict(
            szablon=_DANE + """
# 3. Las i uczenie
model = RandomForestClassifier(
    n_estimators={N},
    oob_score={O},
    random_state=0,
)
model.fit(X_train, y_train)

# 4. Wynik: test i (gdy oob_score=True) ocena „poza workiem”
test_score = model.score(X_test, y_test)
print(f"Test: {test_score:.3f}")
if model.oob_score:
    print(f"OOB:  {model.oob_score_:.3f}")""",
            kontrolki=[dict(param='O', typ='przelacznik', etykieta='oob_score', opcje=[['False (domyślnie)', 'False'], ['True', 'True']], wartosc='False'),
                       dict(param='N', typ='przelacznik', etykieta='n_estimators (tło)', opcje=[['10', '10'], ['50', '50'], ['200', '200']], wartosc='50')],
            rysunek='slupki',
            dane="""_t = model.score(X_test, y_test)
_s = [['test (120 wierszy)', _t, '#a8442f']]
_p = {'test': round(_t, 3)}
if model.oob_score:
    _s.append(['OOB (poza workiem)', model.oob_score_, '#4a7a96']); _p['OOB'] = round(model.oob_score_, 3)
_rys = {'slupki': _s,
        'opis': '<p>Każde drzewo uczy się na losowym „worku” <a class="analiza-xlink" data-id="pojecie-tabela-danych">wierszy</a> — ok. 1/3 wierszy treningu go nie widziało. OOB = jak dobrze las odpowiada na takich wierszach, gdy głosują tylko drzewa, które ich nie widziały. To ocena „za darmo”, bez osobnego testu.</p><p>' + ('Wybrane: oob_score=True → OOB <b>' + format(model.oob_score_, '.3f') + '</b> obok testu <b>' + format(_t, '.3f') + '</b>.' if model.oob_score else 'Wybrane: oob_score=False → jest tylko zwykły test.') + '</p>',
        'porownaj': _p}""",
            pulapki=[dict(etykieta='OOB przy 10 drzewach', ustaw={'O': 'True', 'N': '10'}, uwaga='Przy 10 drzewach niektóre wiersze trafiły do KAŻDEGO worka — nie ma drzewa, które by ich nie widziało. sklearn ostrzega „Some inputs do not have OOB scores”, a OOB (0.682) jest dużo niższy niż test (0.750). OOB ma sens dopiero przy kilkudziesięciu drzewach i więcej.'),
                     dict(etykieta='OOB ≠ test', ustaw={'O': 'True', 'N': '200'}, uwaga='200 drzew: OOB 0.782, test 0.833. To dwie oceny na RÓŻNYCH wierszach (OOB — na treningu „poza workiem”, test — na 120 osobnych wierszach), więc różnią się o kilka setnych. To nie błąd — OOB to szacunek, nie kopia testu.')],
        ),
    ),
    'max_samples': dict(
        krotko='ile wierszy losuje każde drzewo (np. 0.5 = połowa)',
        gdy_nie={'RandomForestClassifier': 'None — każde drzewo losuje tyle [[wierszy|pojecie-tabela-danych]], ile jest w treningu (z powtórzeniami, więc różnych jest ok. 63%).'},
        tez_w=[('RandomForestRegressor', 'tak samo'), ('ExtraTreesClassifier', 'tak samo (działa wyłącznie przy bootstrap=True)'),
               ('BaggingClassifier', 'inaczej: domyślnie 1.0 (od sklearn 1.9: None — to samo)'), ('IsolationForest', 'inaczej: domyślnie "auto" = min(256, liczba wierszy)'),
               ('GradientBoostingClassifier / XGBoost', 'ta sama idea pod nazwą subsample')],
        sterowanie_tytul='🎛 Przełącznik: max_samples — jak duży „worek” wierszy dostaje każde drzewo (50 drzew)',
        sterowanie=dict(
            szablon=_DANE + """
# 3. Las i uczenie (50 drzew, żeby liczyło się szybciej)
model = RandomForestClassifier(
    n_estimators=50,
    bootstrap={B},
    max_samples={M},
    random_state=0,
)
model.fit(X_train, y_train)

# 4. Wynik: trening i test
train_score = model.score(X_train, y_train)
test_score = model.score(X_test, y_test)
print(f"Trening: {train_score:.3f}")
print(f"Test:    {test_score:.3f}")""",
            kontrolki=[dict(param='M', typ='przelacznik', etykieta='max_samples', opcje=[['None (domyślnie)', 'None'], ['0.1', '0.1'], ['0.3', '0.3'], ['0.5', '0.5'], ['0.8', '0.8']], wartosc='None'),
                       dict(param='B', typ='przelacznik', etykieta='bootstrap (tło)', opcje=[['True (domyślnie)', 'True'], ['False', 'False']], wartosc='True')],
            rysunek='krzywa',
            dane="""_vs = [0.1, 0.3, 0.5, 0.8, 1.0]; _tr = []; _te = []
for _v in _vs:
    _m = RandomForestClassifier(n_estimators=50, max_samples=_v, random_state=0).fit(X_train, y_train)
    _tr.append([_v, _m.score(X_train, y_train)]); _te.append([_v, _m.score(X_test, y_test)])
_t = model.score(X_test, y_test)
_x = 1.0 if {M} is None else {M}
_rys = {'linie': [{'xy': _tr, 'kolor': '#4a7a96', 'etykieta': 'trening'}, {'xy': _te, 'kolor': '#a8442f', 'etykieta': 'test'}], 'znacznik': [_x, _t], 'zakres_y': [0.6, 1.0],
        'opis': '<p>Oś pozioma: jaka część wierszy trafia do worka jednego drzewa (1.0 = tyle co None). Niebieska linia = trening, czerwona = test.</p><p>Mniejszy worek = drzewa uczą się szybciej i bardziej się różnią, ale każde widzi mniej. Przy 0.1 (28 wierszy na drzewo) drzewa są za słabe. Krzywa testu skacze — przy 120 wierszach testu jeden wiersz to 0.008.</p><p>Wybrane: <b>' + str({M}) + '</b> → test <b>' + format(_t, '.3f') + '</b>.</p>',
        'porownaj': {'trening': round(model.score(X_train, y_train), 3), 'test': round(_t, 3)}}""",
            pulapki=[dict(etykieta='za mały worek (0.1)', ustaw={'M': '0.1'}, uwaga='Każde drzewo widzi tylko 28 wierszy: trening 0.807, test 0.700 zamiast 0.825 — drzewa za słabe, głosowanie tego nie ratuje.'),
                     dict(etykieta='bez worka (bootstrap=False)', ustaw={'M': '0.5', 'B': 'False'}, blad='ValueError', uwaga='max_samples działa tylko z bootstrap=True: ValueError „`max_sample` cannot be set if `bootstrap=False`”. Bez losowania worka nie ma czego zmniejszać — każde drzewo bierze wszystkie wiersze.')],
        ),
    ),
    'ccp_alpha': dict(
        krotko='przycina drzewa po zbudowaniu: większa liczba = mniej gałęzi (0.0 = bez przycinania)',
        gdy_nie={'RandomForestClassifier': '0.0 — bez przycinania: drzewa zostają tak duże, jak urosły (tu średnio ok. 38 [[liści|pojecie-drzewo-czesci]]).'},
        tez_w=[('DecisionTreeClassifier', 'tak samo (tam przycinanie pomaga najbardziej — jedno drzewo łatwo uczy się na pamięć)'), ('ExtraTreesClassifier', 'tak samo'),
               ('GradientBoostingClassifier', 'tak samo (domyślnie 0.0)')],
        sterowanie_tytul='🎛 Przełącznik: ccp_alpha — przycinanie gałęzi po zbudowaniu drzewa (50 drzew)',
        sterowanie=dict(
            szablon=_DANE + """
# 3. Las i uczenie (50 drzew, żeby liczyło się szybciej)
model = RandomForestClassifier(
    n_estimators=50,
    ccp_alpha={A},
    random_state=0,
)
model.fit(X_train, y_train)

# 4. Wynik: trening, test i średnia liczba liści w drzewie
train_score = model.score(X_train, y_train)
test_score = model.score(X_test, y_test)
liscie = sum(d.get_n_leaves() for d in model.estimators_) / len(model.estimators_)
print(f"Trening: {train_score:.3f}")
print(f"Test:    {test_score:.3f}")
print(f"Liście:  {liscie:.1f} (średnio w drzewie)")""",
            kontrolki=[dict(param='A', typ='przelacznik', etykieta='ccp_alpha', opcje=[['0.0 (domyślnie)', '0.0'], ['0.001', '0.001'], ['0.005', '0.005'], ['0.01', '0.01'], ['0.02', '0.02'], ['0.05', '0.05']], wartosc='0.0')],
            rysunek='krzywa',
            dane="""_as = [0.0, 0.001, 0.005, 0.01, 0.02, 0.05]; _tr = []; _te = []
for _a in _as:
    _m = RandomForestClassifier(n_estimators=50, ccp_alpha=_a, random_state=0).fit(X_train, y_train)
    _tr.append([_a, _m.score(X_train, y_train)]); _te.append([_a, _m.score(X_test, y_test)])
_t = model.score(X_test, y_test)
_l = sum(_d.get_n_leaves() for _d in model.estimators_) / len(model.estimators_)
_rys = {'linie': [{'xy': _tr, 'kolor': '#4a7a96', 'etykieta': 'trening'}, {'xy': _te, 'kolor': '#a8442f', 'etykieta': 'test'}], 'znacznik': [{A}, _t], 'zakres_y': [0.6, 1.0],
        'opis': '<p>Oś pozioma: ccp_alpha od 0 do 0.05. Niebieska linia = trening, czerwona = test.</p><p>Drzewo najpierw rośnie do końca, potem odcina <a class="analiza-xlink" data-id="pojecie-drzewo-czesci">gałęzie</a>, które poprawiają trening tylko odrobinę. Im większa liczba, tym więcej odcina.</p><p>Wybrane: <b>' + str({A}) + '</b> → średnio <b>' + format(_l, '.1f') + '</b> liści, test <b>' + format(_t, '.3f') + '</b>.</p>',
        'porownaj': {'trening': round(model.score(X_train, y_train), 3), 'test': round(_t, 3), 'liście w drzewie': round(_l, 1)}}""",
            pulapki=[dict(etykieta='za duże (0.05)', ustaw={'A': '0.05'}, uwaga='Prawie wszystko odcięte — średnio 2.4 liścia w drzewie (1–2 pytania): test 0.825 → 0.750.'),
                     dict(etykieta='0.001 — nic się nie dzieje?', ustaw={'A': '0.001'}, uwaga='Przy 0.001 wynik i drzewa są identyczne jak bez przycinania (37.9 liści) — żadna gałąź nie była aż tak „słaba”. Przycinanie zaczyna działać dopiero od ok. 0.005 (28.8 liści). Dobrą wartość szukasz w GridSearchCV albo przez cost_complexity_pruning_path.')],
            bez_zmian={'A=0.001': 'przy 0.001 żadna gałąź nie była na tyle „słaba”, żeby ją odciąć — drzewa wyszły identyczne.'},
        ),
    ),
    # bez panelu (zmiana nie wpływa na wynik) — tylko „Gdy nie ustawisz” i „Używany też w”
    'n_jobs': dict(
        krotko='na ilu rdzeniach procesora liczyć naraz (-1 = wszystkie); wynik ten sam',
        gdy_nie={'RandomForestClassifier': 'None — jeden rdzeń: drzewa uczą się po kolei. Wynik ten sam co przy -1, tylko liczy się dłużej. W przeglądarce (Pyodide) i tak zawsze jeden rdzeń.'},
        tez_w=[('ExtraTreesClassifier', 'tak samo'), ('KNeighborsClassifier', 'tak samo'), ('GridSearchCV', 'tak samo — ustaw -1 w jednym miejscu (w GridSearchCV albo w modelu), nie w obu')],
    ),
    'verbose': dict(
        krotko='ile komunikatów wypisuje w czasie uczenia (0 = nic); wynik ten sam',
        gdy_nie={'RandomForestClassifier': '0 — cisza. Przy 1 i więcej las wypisuje postęp budowy drzew (przydaje się tylko przy bardzo długim liczeniu).'},
        tez_w=[('GridSearchCV', 'tak samo (verbose=1 — ile treningów zostało)'), ('MLPClassifier', 'inaczej: verbose=True wypisuje stratę po każdej epoce')],
    ),
    'warm_start': dict(
        krotko='True = kolejne fit dokłada nowe drzewa do starych zamiast budować las od nowa',
        gdy_nie={'RandomForestClassifier': 'False — każde fit buduje las od zera.'},
        tez_w=[('GradientBoostingClassifier', 'tak samo (dokłada kolejne drzewa boostingu)'), ('MLPClassifier', 'inaczej: kolejne fit uczy dalej te same wagi sieci'),
               ('LogisticRegression', 'inaczej: zaczyna liczenie od poprzednich wag (szybsza zbieżność)')],
    ),
    # ---------------- ATRYBUTY ★ ----------------
    'feature_importances_': dict(
        krotko='jak bardzo las korzystał z każdej cechy (razem = 1)',
        tez_w=[('DecisionTreeClassifier, GradientBoosting…, ExtraTrees…', 'tak samo'), ('LogisticRegression / LinearRegression', 'inaczej: tam patrzysz na coef_ (wagi, które mogą być ujemne)'),
               ('każdy model', 'inaczej: permutation_importance — liczona na teście, nie oszukują jej cechy, które są tylko szumem')],
        sterowanie_tytul='🎛 Przełącznik: ile cech naprawdę coś mówi o odpowiedzi',
        sterowanie=dict(
            szablon='''from sklearn.datasets import make_classification
from sklearn.ensemble import RandomForestClassifier

# 1. Dane: pierwsze {I} cech coś mówi, reszta to szum (shuffle=False — nie mieszaj kolejności)
X, y = make_classification(
    n_samples=400,
    n_features=8,
    n_informative={I},
    n_redundant=0,
    shuffle=False,
    flip_y=0.1,
    random_state=0,
)

# 2. Las i uczenie
model = RandomForestClassifier(
    n_estimators=50,
    random_state=0,
)
model.fit(X, y)

# 3. Ważność cech
waznosci = model.feature_importances_
print(waznosci.round(3))
print("Suma:", waznosci.sum().round(3))''',
            kontrolki=[dict(param='I', typ='przelacznik', etykieta='n_informative', opcje=[['2', '2'], ['4', '4'], ['8 (wszystkie)', '8']], wartosc='4')],
            rysunek='slupki',
            dane='''_rys = {'slupki': [['cecha ' + str(_i), _v, '#4f7a5c' if _i < {I} else '#b9ae97'] for _i, _v in enumerate(model.feature_importances_)],
        'opis': '<p>Zielone = cechy, które coś mówią; szare = szum. Szum też dostaje po ok. 0.06–0.08 — sama ważność nie dowodzi, że cecha coś znaczy.</p>'}''',
            pulapki=[dict(etykieta='szum ≠ 0', ustaw={'I': '2'}, uwaga='6 cech, które są tylko szumem, dostaje razem ok. 0.43 ważności (każda 0.06–0.08). Mała ważność nie znaczy 0 — porównuj z cechą-szumem albo użyj permutation_importance na teście.'),
                     dict(etykieta='wszystkie ważne — a i tak nierówno', ustaw={'I': '8'}, uwaga='Nawet gdy każda cecha coś mówi, ważności wychodzą od 0.07 do 0.24 — część różnic to przypadek z losowania lasu.')],
        ),
    ),
    'classes_': dict(
        krotko='nazwy klas — w tej samej kolejności co kolumny predict_proba',
        tez_w=[('każdy klasyfikator sklearn', 'tak samo'), ('LabelEncoder', 'tak samo — classes_ mówi, która nazwa kryje się pod którym numerem'),
               ('Keras', 'inaczej: nie ma takiego atrybutu — kolejność kolumn ustalasz sam, gdy zamieniasz y na liczby')],
        sterowanie_tytul='🎛 Przełącznik: jakie nazwy klas ma y',
        sterowanie=dict(
            szablon='''import numpy as np
from sklearn.datasets import make_classification
from sklearn.ensemble import RandomForestClassifier

# 1. Dane: 60 wierszy, nazwy klas wpisane po kolei na zmianę
X, _ = make_classification(
    n_samples=60,
    n_features=4,
    random_state=0,
)
etykiety = np.array({E})
y = etykiety[np.arange(60) % len(etykiety)]

# 2. Las i uczenie
model = RandomForestClassifier(
    n_estimators=10,
    random_state=0,
)
model.fit(X, y)

# 3. Kolejność klas i szanse dla pierwszego wiersza
print("classes_:", model.classes_)
print("predict_proba (1. wiersz):", model.predict_proba(X[:1]).round(2))''',
            kontrolki=[dict(param='E', typ='przelacznik', etykieta='etykiety y', opcje=[['[0, 1]', '[0, 1]'], ['["nie", "tak"]', '["nie", "tak"]'], ['["kot", "pies", "mysz"]', '["kot", "pies", "mysz"]']], wartosc='[0, 1]')],
            dane='''_rys = {'bez_rysunku': True, 'opis': '<p>Kolumny predict_proba są w tej samej kolejności co classes_. A classes_ jest POSORTOWANE (liczby rosnąco, napisy alfabetycznie) — nie w kolejności, w jakiej wpisałeś nazwy.</p>'}''',
            pulapki=[dict(etykieta='mysz przed psem', ustaw={'E': '["kot", "pies", "mysz"]'}, uwaga='Wpisane: kot, pies, mysz — a classes_ = kot, mysz, pies (alfabetycznie). Druga kolumna predict_proba to „mysz”, nie „pies”. Nazwy kolumn zawsze bierz z classes_.')],
        ),
    ),
    'estimators_': dict(
        krotko='lista wszystkich drzew lasu (dostępna po fit)',
        tez_w=[('ExtraTreesClassifier, BaggingClassifier, GradientBoosting…', 'tak samo — lista modeli, które razem głosują'),
               ('VotingClassifier', 'tak samo, ale modele mogą być różnych rodzajów')],
        sterowanie_tytul='🎛 Przełącznik: ile drzew — i jak radzi sobie każde drzewo osobno',
        sterowanie=dict(
            szablon=_DANE + '''
# 3. Las i uczenie
model = RandomForestClassifier(
    n_estimators={N},
    random_state=0,
)
model.fit(X_train, y_train)

# 4. Każde drzewo osobno (pierwsze 3), potem cały las
print("Drzew w estimators_:", len(model.estimators_))
for drzewo in model.estimators_[:3]:
    wynik = drzewo.score(X_test, y_test)
    print(f"głębokość: {drzewo.get_depth()}  test jednego drzewa: {wynik:.3f}")
print(f"Las razem: {model.score(X_test, y_test):.3f}")''',
            kontrolki=[dict(param='N', typ='przelacznik', etykieta='n_estimators', opcje=[['3', '3'], ['10', '10'], ['50', '50'], ['100 (domyślnie)', '100']], wartosc='50')],
            rysunek='slupki',
            dane='''_b = [['drzewo ' + str(_i + 1), _d.score(X_test, y_test)] for _i, _d in enumerate(model.estimators_[:5])] + [['las', model.score(X_test, y_test), '#a8442f']]
_rys = {'slupki': _b, 'opis': '<p>Pięć pierwszych drzew osobno (każde ma 0.65–0.78) i cały las (czerwony słupek). Od kilkudziesięciu drzew las jest lepszy od każdego z nich — tak działa głosowanie.</p>',
        'porownaj': {'las': round(model.score(X_test, y_test), 3)}}''',
            pulapki=[dict(etykieta='3 drzewa', ustaw={'N': '3'}, uwaga='Przy 3 drzewach las (0.767) jest nawet słabszy od najlepszego z nich (0.775) — trzy głosy to za mało. Każde drzewo w estimators_ to zwykłe drzewo DecisionTreeClassifier: ma get_depth(), score() i predict().'),
                     dict(etykieta='10 drzew — jeszcze za mało', ustaw={'N': '10'}, uwaga='10 drzew: las 0.75 — wciąż słabiej niż drzewo nr 2 (0.775). Drzewa są ułożone w kolejności budowania, a nie od najlepszego: estimators_[0] nie jest „najlepszym” drzewem.')],
        ),
    ),
    'oob_score_': dict(
        krotko='wynik „poza workiem” — las sprawdza się sam, bez zbioru testowego (gdy oob_score=True)',
        gdy_nie={'RandomForestClassifier': 'bez oob_score=True przy budowie modelu tego atrybutu nie ma — model.oob_score_ kończy się błędem AttributeError.'},
        tez_w=[('RandomForestRegressor, ExtraTrees… (z bootstrap=True), BaggingClassifier', 'tak samo'),
               ('GradientBoosting', 'inaczej: oob_improvement_ — tylko gdy subsample < 1 (każde drzewo uczy się na części danych)')],
        sterowanie_tytul='🎛 Przełącznik: liczba drzew — wynik „poza workiem” obok testu',
        sterowanie=dict(
            szablon=_DANE + '''
# 3. Las i uczenie (oob_score=True — las sprawdza się sam)
model = RandomForestClassifier(
    n_estimators={N},
    oob_score=True,
    random_state=0,
)
model.fit(X_train, y_train)

# 4. Wynik „poza workiem” obok wyniku na teście
test_score = model.score(X_test, y_test)
print(f"oob_score_: {model.oob_score_:.3f}")
print(f"Test:       {test_score:.3f}")''',
            kontrolki=[dict(param='N', typ='przelacznik', etykieta='n_estimators', opcje=[['10', '10'], ['25', '25'], ['50', '50'], ['100 (domyślnie)', '100']], wartosc='100')],
            rysunek='krzywa',
            dane='''import warnings
_oo = []; _te = []
with warnings.catch_warnings():
    warnings.simplefilter('ignore')
    for _n in [10, 25, 50, 100]:
        _m = RandomForestClassifier(n_estimators=_n, oob_score=True, random_state=0).fit(X_train, y_train)
        _oo.append([_n, _m.oob_score_]); _te.append([_n, _m.score(X_test, y_test)])
_rys = {'linie': [{'xy': _oo, 'kolor': '#4f7a5c', 'etykieta': 'OOB'}, {'xy': _te, 'kolor': '#a8442f', 'etykieta': 'test'}], 'znacznik': [{N}, model.oob_score_], 'zakres_y': [0.6, 0.9],
        'opis': '<p>Każde drzewo nie widziało ok. 1/3 wierszy treningu — na tych wierszach las sprawdza sam siebie. Zielona linia (OOB) idzie trochę niżej, ale blisko czerwonej (test) — choć zbioru testowego w ogóle nie używa.</p>',
        'porownaj': {'OOB': round(model.oob_score_, 3), 'test': round(model.score(X_test, y_test), 3)}}''',
            pulapki=[dict(etykieta='mało drzew', ustaw={'N': '10'}, uwaga='Przy 10 drzewach niektóre wiersze nie mają żadnego drzewa, które by ich nie widziało: OOB 0.682 (za nisko) i ostrzeżenie UserWarning. Wynikowi OOB można ufać od kilkudziesięciu drzew.'),
                     ],
        ),
    ),
}


# =====================================================================================================================
# 3W2 — czat 2 (13.11.2026): kolejne modele sklearn — DecisionTreeClassifier, LogisticRegression, KNeighborsClassifier, SVC.
# Panele „wspólnych” parametrów (max_depth, class_weight, random_state…) zostają na lesie — tu tylko „Gdy nie ustawisz” dla nowych modeli.
# =====================================================================================================================
MODELE.update({
    'DecisionTreeClassifier': dict(
        modul='sklearn.tree',
        haslo='metoda-ml-drzewo-1',
        wazne=['max_depth', 'min_samples_leaf', 'criterion', 'ccp_alpha', 'class_weight', 'random_state'],
        czasem={
            'min_samples_split': 'grupy mniejszej niż ta liczba wierszy drzewo już nie dzieli dalej — łagodniejsze hamowanie niż min_samples_leaf.',
            'max_leaf_nodes': 'najwyżej tyle odpowiedzi końcowych (liści) — hamuje drzewo jak max_depth, ale liczy liście, a nie pytania.',
            'max_features': 'spośród ilu cech drzewo wybiera przy każdym pytaniu (domyślnie None = ze wszystkich); mniej = drzewo bardziej przypadkowe.',
            'splitter': '"best" = przy każdym pytaniu szuka najlepszego progu; "random" = bierze najlepszy z kilku losowych progów (drzewo wychodzi głębsze).',
        },
        rzadkie={
            'min_weight_fraction_leaf': 'jak min_samples_leaf, ale jako część (ułamek) wszystkich wierszy, z ich wagami',
            'min_impurity_decrease': 'dziel grupę tylko wtedy, gdy po podziale „pomieszanie” spadnie co najmniej o tyle',
            'monotonic_cst': 'wymuszenie kierunku: „im więcej tej cechy, tym wyżej / niżej” (−1, 0, 1 dla każdej cechy)',
        },
        atr_wazne=['feature_importances_', 'classes_'],
        atr_czasem={
            'tree_': 'wnętrze drzewa: liczba węzłów, progi, cechy w pytaniach (łatwiej czytać przez export_text albo plot_tree).',
            'n_features_in_': 'ile kolumn miało X przy fit (predict musi dostać tyle samo).',
            'feature_names_in_': 'nazwy kolumn — tylko gdy fit dostał tabelę DataFrame z nazwami.',
            'n_classes_': 'ile jest klas (to samo co len(classes_)).',
            'max_features_': 'ile cech naprawdę brało udział w wyborze przy każdym pytaniu (liczba wyliczona z max_features).',
        },
        atr_rzadkie={'n_outputs_': 'ile kolumn ma y (zwykle 1)'},
    ),
    'LogisticRegression': dict(
        modul='sklearn.linear_model',
        haslo='metoda-ml-breast-cancer-klasyfikacja-api-1',
        # C9 (20.12): tabela jak w NAJNOWSZYM sklearn (1.10) — podpis spisany ręcznie (venv tabeli ma 1.4.2); w przeglądarce
        # nową składnię (alpha, l1_ratio, solver="auto") tłumaczy SKLEARN_ZGODNOSC_PY (js/python-runtime.js).
        # Od 1.10: penalty usunięte (TypeError) → rodzaj kary = l1_ratio; C wycofywane (usunięcie w 1.14) → alpha = 1 / C;
        # multi_class (od 1.8) i n_jobs nie istnieją; dual, intercept_scaling i solver "liblinear" wycofywane (usunięcie w 1.12).
        podpis_reczny={'alpha': 1.0, 'C': 'deprecated', 'l1_ratio': 0.0, 'dual': 'deprecated', 'tol': 0.0001, 'fit_intercept': True, 'intercept_scaling': 'deprecated',
                       'class_weight': None, 'random_state': None, 'solver': 'auto', 'max_iter': 100, 'verbose': 0, 'warm_start': False},
        wersja='sklearn 1.10.0',
        atr_reczne=True,
        wazne=['alpha', 'l1_ratio', 'solver', 'max_iter', 'class_weight'],
        krotko={'alpha': 'siła kary (hamulca) na wagi: większe alpha = mocniejszy hamulec; alpha = 1 / C (dawne C), alpha=0 = bez kary'},
        bez_suwaka=['C'],
        czasem={
            'C': 'dawny zapis siły kary (C = 1 / alpha): od sklearn 1.10 wycofywany (FutureWarning), usunięty w 1.14 — pisz alpha.',
            'fit_intercept': 'True = model liczy też wyraz wolny (granica nie musi przechodzić przez zero); False prawie zawsze psuje wynik.',
            'tol': 'próg zatrzymania: gdy kolejny krok poprawia wagi mniej niż o tyle, model kończy liczenie.',
            'random_state': 'ziarno losowania — ważne tylko dla solverów "sag" i "saga" (mieszają kolejność wierszy).',
            'verbose': 'ile komunikatów wypisuje w czasie liczenia (0 = nic).',
            'warm_start': 'True = kolejne fit zaczyna od wag z poprzedniego fit (szybciej, gdy zmieniasz tylko alpha).',
        },
        rzadkie={
            'dual': 'inny sposób liczenia (tylko liblinear + L2); od sklearn 1.10 wycofywany, usunięty w 1.12',
            'intercept_scaling': 'tylko solver="liblinear": sztuczna kolumna jedynek dla wyrazu wolnego; od 1.10 wycofywany',
        },
        atr_wazne=['coef_', 'classes_'],
        atr_czasem={
            'intercept_': 'wyraz wolny — szansa (w „logitach”), gdy wszystkie cechy = 0.',
            'n_iter_': 'ile kroków zajęło liczenie; równe max_iter → model pewnie nie doszedł do końca.',
            'n_features_in_': 'ile kolumn miało X przy fit (predict musi dostać tyle samo).',
            'feature_names_in_': 'nazwy kolumn — tylko gdy fit dostał tabelę DataFrame z nazwami.',
        },
        atr_rzadkie={'solver_': 'który solver naprawdę liczył — przy solver="auto" ten, którego wybrał sklearn (od 1.10)'},
    ),
    'KNeighborsClassifier': dict(
        modul='sklearn.neighbors',
        haslo='metoda-ml-przeglad-algorytmow-1',
        wazne=['n_neighbors', 'weights', 'metric', 'p'],
        czasem={
            'algorithm': 'jak szybko szukać sąsiadów ("auto", "ball_tree", "kd_tree", "brute") — zmienia tylko czas liczenia, nie wynik.',
            'n_jobs': '-1 = szukanie sąsiadów na wszystkich rdzeniach procesora (szybciej, wynik ten sam).',
        },
        rzadkie={
            'leaf_size': 'wielkość „paczek” punktów w drzewie wyszukiwania (ball_tree / kd_tree) — tylko szybkość',
            'metric_params': 'dodatkowe ustawienia metryki (np. wagi cech dla metric="minkowski")',
        },
        atr_wazne=['classes_'],
        atr_czasem={
            'n_samples_fit_': 'ile wierszy treningu model „zapamiętał” (kNN nie uczy się wag — trzyma cały trening).',
            'effective_metric_': 'jaka metryka naprawdę działa (np. "euclidean", gdy podasz "minkowski" z p=2).',
            'n_features_in_': 'ile kolumn miało X przy fit (predict musi dostać tyle samo).',
            'feature_names_in_': 'nazwy kolumn — tylko gdy fit dostał tabelę DataFrame z nazwami.',
        },
        atr_rzadkie={
            'effective_metric_params_': 'ustawienia metryki, które naprawdę działają',
            'outputs_2d_': 'czy y miało kilka kolumn naraz',
        },
    ),
    'SVC': dict(
        modul='sklearn.svm',
        haslo='metoda-ml-przeglad-algorytmow-2',
        wazne=['C', 'kernel', 'gamma', 'class_weight'],
        czasem={
            'degree': 'tylko przy kernel="poly": stopień wielomianu, czyli jak bardzo granica może się wyginać.',
            'probability': 'True = po fit działa predict_proba (szanse klas) — uczenie trwa dłużej; potrzebne np. do krzywej ROC. Znika w sklearn 1.11 — w nowym: CalibratedClassifierCV(SVC(), ensemble=False).',
            'max_iter': '-1 = bez limitu kroków (liczy do końca); liczba = najwyżej tyle kroków.',
            'tol': 'próg zatrzymania liczenia — mniejszy = dokładniej, ale dłużej.',
            'random_state': 'ziarno losowania — ważne tylko przy probability=True (wewnętrzny podział danych).',
            'verbose': 'True = wypisuje komunikaty z liczenia.',
        },
        rzadkie={
            'coef0': 'stała w jądrze "poly" i "sigmoid" (przesunięcie)',
            'shrinking': 'sztuczka przyspieszająca liczenie — wynik ten sam',
            'cache_size': 'ile MB pamięci na podręczne wyniki jądra — tylko szybkość',
            'decision_function_shape': 'kształt wyniku decision_function przy 3+ klasach ("ovr" / "ovo")',
            'break_ties': 'przy 3+ klasach: rozstrzyganie remisów (wolniej)',
        },
        atr_wazne=['support_vectors_', 'classes_'],
        atr_czasem={
            'n_support_': 'ile wektorów nośnych ma każda klasa.',
            'support_': 'numery wierszy treningu, które są wektorami nośnymi.',
            'dual_coef_': 'wagi wektorów nośnych (jak mocno każdy „pcha” granicę).',
            'intercept_': 'przesunięcie granicy (stała w funkcji decyzyjnej).',
            'n_iter_': 'ile kroków zajęło liczenie.',
            'class_weight_': 'wagi klas, których model naprawdę użył (po class_weight).',
            'n_features_in_': 'ile kolumn miało X przy fit (predict musi dostać tyle samo).',
            'feature_names_in_': 'nazwy kolumn — tylko gdy fit dostał tabelę DataFrame z nazwami.',
        },
        atr_rzadkie={
            'fit_status_': '0 = liczenie zakończone poprawnie',
            'probA_': 'liczby do przeliczania wyniku na szanse (gdy probability=True)',
            'probB_': 'jak probA_',
            'shape_fit_': 'kształt X przy fit',
        },
    ),
})

# --- „Gdy nie ustawisz” dla nowych modeli przy parametrach, które już mają wpis i panel (panel zostaje na lesie) ---
_GDY = {
    'max_depth': {'DecisionTreeClassifier': 'None — drzewo pyta tak długo, aż w każdym [[liściu|pojecie-drzewo-czesci]] zostanie jedna klasa. Na danych z panelu: trening 1.000, test 0.708 (9 pytań, 39 liści) — zapamiętało trening. Jedno drzewo, inaczej niż las, nie ma kto „przegłosować”, więc limit zwykle pomaga (max_depth=4: test 0.750).'},
    'min_samples_leaf': {'DecisionTreeClassifier': '1 — liść może opierać się na jednym [[wierszu|pojecie-tabela-danych]], więc drzewo zapamiętuje trening (trening 1.0).'},
    'criterion': {'DecisionTreeClassifier': '"gini" — zwykle wystarczy; "entropy" daje prawie to samo drzewo.'},
    'ccp_alpha': {'DecisionTreeClassifier': '0.0 — bez przycinania: drzewo zostaje w całości, ze wszystkimi drobnymi [[gałęziami|pojecie-drzewo-czesci]].'},
    'class_weight': {'DecisionTreeClassifier': 'None — każdy wiersz liczy się tak samo.',
                     'LogisticRegression': 'None — każdy wiersz liczy się tak samo; przy rzadkiej klasie granica przesuwa się na jej niekorzyść.',
                     'SVC': 'None — każdy wiersz liczy się tak samo; przy rzadkiej klasie granica przesuwa się na jej niekorzyść.'},
    'random_state': {'DecisionTreeClassifier': 'None — przy remisie dwóch równie dobrych pytań drzewo losuje, więc wynik może się trochę zmieniać.',
                     'LogisticRegression': 'None — ważne tylko dla solver="sag" i "saga"; przy domyślnym "auto" (= "lbfgs") niczego nie losuje.',
                     'SVC': 'None — ważne tylko przy probability=True.'},
    'min_samples_split': {'DecisionTreeClassifier': '2 — drzewo dzieli każdą grupę, w której są choćby 2 wiersze.'},
    'max_leaf_nodes': {'DecisionTreeClassifier': 'None — bez limitu liści.'},
    'max_features': {'DecisionTreeClassifier': 'None — przy każdym pytaniu drzewo sprawdza wszystkie cechy.'},
    'n_jobs': {'KNeighborsClassifier': 'None — jeden rdzeń; wynik ten sam.'},
    'verbose': {'LogisticRegression': '0 — cisza.', 'SVC': 'False — cisza.'},
    'warm_start': {'LogisticRegression': 'False — każde fit liczy wagi od zera.'},
}
for _n, _d in _GDY.items():
    POZIOM2[_n].setdefault('gdy_nie', {}).update(_d)
POZIOM2['verbose']['tez_w'].append(('SVC', 'tak samo (True / False)'))

# --- dane wspólne paneli 3W2 ---
def _dane(*importy):
    imp = '\n'.join(sorted(['from sklearn.datasets import make_classification', 'from sklearn.model_selection import train_test_split', *importy]))
    return _DANE.replace('from sklearn.datasets import make_classification\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import train_test_split', imp)


def _ksiezyce(*importy):
    imp = '\n'.join(sorted(['from sklearn.datasets import make_moons', 'from sklearn.model_selection import train_test_split', *importy]))
    return imp + '''

# 1. Dane: dwa „księżyce” — 200 punktów, 2 cechy, trochę szumu
X, y = make_moons(
    n_samples=200,
    noise=0.3,
    random_state=0,
)

# 2. Podział na trening i test
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=0
)
'''


# rysunek granicy na księżycach: tło = co model mówi w każdym miejscu, kropki = punkty testu (kolor = prawdziwa klasa)
_GRANICA = '''import numpy as _np
_xx, _yy = _np.meshgrid(_np.linspace(-1.6, 2.6, 44), _np.linspace(-1.3, 1.8, 24))
_g = model.predict(_np.c_[_xx.ravel(), _yy.ravel()])
_pk = [[float(_a), float(_b), '#e8b9ab' if _c == 1 else '#b3cbdc'] for _a, _b, _c in zip(_xx.ravel(), _yy.ravel(), _g)]
_pk += [[float(_a), float(_b), '#8f2f1c' if _c == 1 else '#23506d'] for (_a, _b), _c in zip(X_test, y_test)]
_tr = model.score(X_train, y_train); _te = model.score(X_test, y_test)
'''
_GRANICA_OPIS = '<p>Tło = co model odpowiada w każdym miejscu (jasnoczerwone = klasa 1, jasnoniebieskie = klasa 0). Kropki = punkty testu w kolorze PRAWDZIWEJ klasy — kropka na tle innego koloru to pomyłka.</p>'

POZIOM2.update({
    # ---------------- SVC ----------------
    'C': dict(
        krotko='jak mocno model „pilnuje” każdego punktu treningu (odwrotność hamulca): małe C = gładka granica, duże C = granica goni pojedyncze punkty',
        gdy_nie={'SVC': '1.0 — rozsądny środek: granica jest gładka, ale łapie kształt danych (na księżycach test 0.933).',
                 'LogisticRegression': '"deprecated" — od sklearn 1.10 C się nie ustawia (wycofywany, usunięcie w 1.14): siłę kary ustawiasz przez alpha = 1 / C (C=0.1 → alpha=10).'},
        tez_w=[('LinearSVC', 'tak samo'), ('SVR', 'tak samo — jak bardzo karać punkty poza „rurką” epsilon'),
               ('Ridge / Lasso', 'odwrotnie: tam hamulec to alpha — WIĘKSZE alpha = mocniejszy hamulec (C ≈ 1 / alpha)'),
               ('MLPClassifier', 'odwrotnie: hamulec to alpha (kara L2)')],
        sterowanie_tytul='🎛 Przełącznik: zmieniasz tylko C (SVC, jądro "rbf"; reszta bez zmian)',
        sterowanie=dict(
            szablon=_ksiezyce('from sklearn.svm import SVC') + '''
# 3. Model i uczenie
model = SVC(
    C={C},
)
model.fit(X_train, y_train)

# 4. Wynik: trening, test i ile punktów „trzyma” granicę
train_score = model.score(X_train, y_train)
test_score = model.score(X_test, y_test)
print(f"Trening: {train_score:.3f}")
print(f"Test:    {test_score:.3f}")
print("Wektory nośne:", len(model.support_vectors_))''',
            kontrolki=[dict(param='C', typ='przelacznik', etykieta='C',
                            opcje=[['0.01', '0.01'], ['0.1', '0.1'], ['1.0 (domyślnie)', '1.0'], ['10', '10'], ['100', '100'], ['1000', '1000']], wartosc='1.0')],
            rysunek='krzywa',
            dane=_GRANICA + '''_zd = {0.01: 'C=0.01: hamulec tak mocny, że model prawie nie słucha danych — prawie całe tło w jednym kolorze.',
       0.1: 'C=0.1: granica bardzo gładka, ale już łapie kształt księżyców.',
       1.0: 'C=1.0 (domyślnie): granica gładka i dopasowana do kształtu.',
       10: 'C=10: granica trochę bardziej wygina się do pojedynczych punktów.',
       100: 'C=100: hamulec słaby — granica zaczyna obchodzić pojedyncze punkty.',
       1000: 'C=1000: prawie bez hamulca — trening rośnie, test już nie.'}
_rys = {'punkty': _pk, 'opis': '<p><b>Wybrane — ' + _zd[{C}] + '</b> Trening ' + format(_tr, '.3f') + ', test ' + format(_te, '.3f') + ', wektorów nośnych ' + str(len(model.support_vectors_)) + ' ze 140 punktów treningu.</p>' + ''' + repr(_GRANICA_OPIS) + ''',
        'porownaj': {'trening': round(_tr, 3), 'test': round(_te, 3), 'wektory nośne': len(model.support_vectors_)}}''',
            pulapki=[dict(etykieta='za mocny hamulec (0.01)', ustaw={'C': '0.01'}, uwaga='Test spada do 0.467 — gorzej niż rzut monetą: model prawie wszystkim daje tę samą klasę, a wektorami nośnymi jest aż 137 ze 140 punktów. Za małe C = model niedouczony.'),
                     dict(etykieta='1000 — trening rośnie, test nie', ustaw={'C': '1000'}, uwaga='Trening 0.893 → 0.936, test 0.933 → 0.933 — bez zysku. Najlepszy test tu daje C=10 (0.950), ale różnica to 1 punkt testu. C dobieraj w GridSearchCV, razem z gamma (potęgi 10: 0.1, 1, 10, 100).')],
        ),
    ),
    'kernel': dict(
        krotko='jaki kształt granicy może narysować SVC: prosta ("linear"), dowolnie wygięta ("rbf"), wielomian ("poly")',
        gdy_nie={'SVC': '"rbf" — granica może się dowolnie wyginać; dobry wybór na start (na księżycach test 0.933, prosta "linear" — 0.850).'},
        tez_w=[('SVR', 'tak samo'), ('KernelPCA', 'ta sama idea: jądro pozwala „wygiąć” prostą metodę'),
               ('LinearSVC', 'inaczej: zawsze prosta granica, ale liczy się dużo szybciej przy wielu wierszach')],
        sterowanie_tytul='🎛 Przełącznik: zmieniasz tylko kernel (SVC; reszta bez zmian)',
        sterowanie=dict(
            szablon=_ksiezyce('from sklearn.svm import SVC') + '''
# 3. Model i uczenie
model = SVC(
    kernel={K},
)
model.fit(X_train, y_train)

# 4. Wynik: trening i test
train_score = model.score(X_train, y_train)
test_score = model.score(X_test, y_test)
print(f"Trening: {train_score:.3f}")
print(f"Test:    {test_score:.3f}")''',
            kontrolki=[dict(param='K', typ='przelacznik', etykieta='kernel',
                            opcje=[['"rbf" (domyślnie)', '"rbf"'], ['"linear"', '"linear"'], ['"poly"', '"poly"'], ['"sigmoid"', '"sigmoid"']], wartosc='"rbf"')],
            rysunek='krzywa',
            dane=_GRANICA + '''_zd = {'rbf': '"rbf": granica wygina się wokół księżyców.',
       'linear': '"linear": granica to prosta — księżyców prostą nie rozdzielisz.',
       'poly': '"poly": granica jak wielomian 3. stopnia (degree=3) — łuk, ale nie dopasowany do kształtu.',
       'sigmoid': '"sigmoid": dziwne, poszarpane kształty — na takich danych prawie nigdy się nie sprawdza.'}
_rys = {'punkty': _pk, 'opis': '<p><b>Wybrane — ' + _zd[{K}] + '</b> Trening ' + format(_tr, '.3f') + ', test ' + format(_te, '.3f') + '.</p>' + ''' + repr(_GRANICA_OPIS) + ''',
        'porownaj': {'trening': round(_tr, 3), 'test': round(_te, 3)}}''',
            pulapki=[dict(etykieta='prosta nie wystarczy', ustaw={'K': '"linear"'}, uwaga='Prosta granica: test 0.933 → 0.850. Gdy klasy leżą „łukami”, kernel="linear" nie da rady — ale przy setkach cech (np. tekst) linear bywa najlepszy i najszybszy.'),
                     dict(etykieta='"sigmoid" — gorzej niż prosta', ustaw={'K': '"sigmoid"'}, uwaga='Test 0.583 — gorzej nawet niż prosta. Nazwa brzmi jak w sieciach neuronowych, ale w SVC to jądro rzadko działa dobrze. Zaczynaj od "rbf", porównaj z "linear".')],
        ),
    ),
    'gamma': dict(
        krotko='jak daleko „sięga” jeden punkt treningu (jądro "rbf"): mała gamma = gładka, szeroka granica; duża = wyspy wokół punktów',
        gdy_nie={'SVC': '"scale" — gamma liczona z danych: 1 / (liczba cech × wariancja X). Dopasowuje się do skali cech; na księżycach test 0.933.'},
        tez_w=[('SVR', 'tak samo'), ('XGBoost', 'INNE znaczenie: minimalny zysk, żeby drzewo w ogóle podzieliło węzeł')],
        sterowanie_tytul='🎛 Przełącznik: zmieniasz tylko gamma (SVC, jądro "rbf"; reszta bez zmian)',
        sterowanie=dict(
            szablon=_ksiezyce('from sklearn.svm import SVC') + '''
# 3. Model i uczenie
model = SVC(
    gamma={G},
)
model.fit(X_train, y_train)

# 4. Wynik: trening i test
train_score = model.score(X_train, y_train)
test_score = model.score(X_test, y_test)
print(f"Trening: {train_score:.3f}")
print(f"Test:    {test_score:.3f}")''',
            kontrolki=[dict(param='G', typ='przelacznik', etykieta='gamma',
                            opcje=[['"scale" (domyślnie)', '"scale"'], ['"auto"', '"auto"'], ['0.1', '0.1'], ['1', '1'], ['10', '10'], ['100', '100']], wartosc='"scale"')],
            rysunek='krzywa',
            dane=_GRANICA + '''_zd = {'scale': '"scale": gamma dopasowana do skali danych — gładka granica w kształcie księżyców.',
       'auto': '"auto": gamma = 1 / liczba cech (tu 0.5) — nie patrzy na skalę danych; granica trochę za gładka.',
       0.1: 'gamma=0.1: punkt „sięga” bardzo daleko — granica prawie prosta.',
       1: 'gamma=1: granica dopasowana do księżyców.',
       10: 'gamma=10: granica zaczyna się wyginać wokół grupek punktów.',
       100: 'gamma=100: każdy punkt ma swoją małą „wyspę” — model zapamiętał trening.'}
_rys = {'punkty': _pk, 'opis': '<p><b>Wybrane — ' + _zd[{G}] + '</b> Trening ' + format(_tr, '.3f') + ', test ' + format(_te, '.3f') + '.</p>' + ''' + repr(_GRANICA_OPIS) + ''',
        'porownaj': {'trening': round(_tr, 3), 'test': round(_te, 3)}}''',
            pulapki=[dict(etykieta='wyspy (100)', ustaw={'G': '100'}, uwaga='Trening 0.979, test 0.850: tło rozpada się na małe wyspy wokół punktów treningu — model uczy się na pamięć. Duża gamma = przeuczenie.'),
                     dict(etykieta='za gładko (0.1)', ustaw={'G': '0.1'}, uwaga='Trening 0.821, test 0.833 — granica prawie prosta, nie łapie wygięcia księżyców. Za mała gamma = niedouczenie. Dobieraj gammę razem z C (GridSearchCV).')],
        ),
    ),
    'degree': dict(
        krotko='stopień wielomianu — jak bardzo granica (albo krzywa) może się wyginać',
        gdy_nie={'SVC': '3 — działa TYLKO przy kernel="poly"; przy domyślnym "rbf" degree jest pomijane bez ostrzeżenia.'},
        tez_w=[('PolynomialFeatures', 'inaczej: domyślnie 2; dodaje kolumny x², x³ i iloczyny cech — potem zwykły model liniowy'),
               ('np.polyfit(x, y, deg)', 'ta sama idea pod nazwą deg')],
        sterowanie_tytul='🎛 Przełącznik: zmieniasz tylko degree (SVC z kernel="poly")',
        sterowanie=dict(
            szablon=_ksiezyce('from sklearn.svm import SVC') + '''
# 3. Model i uczenie (jądro wielomianowe)
model = SVC(
    kernel="poly",
    degree={D},
)
model.fit(X_train, y_train)

# 4. Wynik: trening i test
train_score = model.score(X_train, y_train)
test_score = model.score(X_test, y_test)
print(f"Trening: {train_score:.3f}")
print(f"Test:    {test_score:.3f}")''',
            kontrolki=[dict(param='D', typ='przelacznik', etykieta='degree',
                            opcje=[['1', '1'], ['2', '2'], ['3 (domyślnie)', '3'], ['4', '4'], ['5', '5']], wartosc='3')],
            rysunek='krzywa',
            dane=_GRANICA + '''_zd = {1: 'degree=1: wielomian 1. stopnia to prosta.',
      2: 'degree=2: parabola / elipsa — kształt symetryczny.',
      3: 'degree=3: łuk w kształcie litery S.',
      4: 'degree=4: znowu kształt symetryczny, bardziej wygięty.',
      5: 'degree=5: wygięty łuk — najbliżej kształtu księżyców.'}
_rys = {'punkty': _pk, 'opis': '<p><b>Wybrane — ' + _zd[{D}] + '</b> Trening ' + format(_tr, '.3f') + ', test ' + format(_te, '.3f') + '.</p>' + ''' + repr(_GRANICA_OPIS) + ''',
        'porownaj': {'trening': round(_tr, 3), 'test': round(_te, 3)}}''',
            pulapki=[dict(etykieta='parzysty stopień', ustaw={'D': '2'}, uwaga='degree=2: test 0.850 → 0.750 — GORZEJ niż 3. Parzysty stopień daje kształt symetryczny (jak parabola), a księżyce nie są symetryczne. Wyższy stopień nie znaczy automatycznie „lepiej”.'),
                     dict(etykieta='5 — wciąż słabiej niż "rbf"', ustaw={'D': '5'}, uwaga='degree=5: test 0.833 — nadal słabiej niż zwykłe jądro "rbf" (0.933). Na wygięte dane zwykle lepiej działa "rbf" niż szukanie stopnia wielomianu.')],
        ),
    ),
    'support_vectors_': dict(
        krotko='punkty treningu, które „trzymają” granicę SVC (leżą przy niej albo po złej stronie)',
        tez_w=[('SVR, NuSVC, OneClassSVM', 'tak samo'), ('LinearSVC', 'inaczej: tego atrybutu nie ma — model trzyma tylko wagi (coef_)')],
        sterowanie_tytul='🎛 Przełącznik: C — ile punktów zostaje wektorami nośnymi',
        sterowanie=dict(
            szablon=_ksiezyce('from sklearn.svm import SVC') + '''
# 3. Model i uczenie
model = SVC(
    C={C},
)
model.fit(X_train, y_train)

# 4. Wektory nośne: ile ich jest i ile w każdej klasie
print("Wektory nośne:", len(model.support_vectors_))
print("W klasach (n_support_):", model.n_support_)
print("Pierwszy z nich:", model.support_vectors_[0].round(2))''',
            kontrolki=[dict(param='C', typ='przelacznik', etykieta='C', opcje=[['0.1', '0.1'], ['1.0 (domyślnie)', '1.0'], ['100', '100']], wartosc='1.0')],
            rysunek='krzywa',
            dane='''_sv = set(map(int, model.support_))
_pk = [[float(_a), float(_b), '#2a2a26' if _i in _sv else ('#efd6cd' if _c == 1 else '#d6e3ec')] for _i, ((_a, _b), _c) in enumerate(zip(X_train, y_train))]
_rys = {'punkty': _pk, 'opis': '<p>Wszystkie ' + str(len(X_train)) + ' punktów treningu: <b>czarne = wektory nośne</b> (' + str(len(_sv)) + '), jasne = zwykłe punkty. Gdyby usunąć jasne punkty i uczyć jeszcze raz, granica wyszłaby taka sama — liczą się tylko czarne.</p>',
        'porownaj': {'wektory nośne': len(_sv)}}''',
            pulapki=[dict(etykieta='mocny hamulec = dużo wektorów', ustaw={'C': '0.1'}, uwaga='C=0.1: wektorami nośnymi jest 104 ze 140 punktów (przy C=1.0 — 59). Im mocniejszy hamulec, tym szerszy „pas” przy granicy i tym więcej punktów w nim leży.'),
                     dict(etykieta='słaby hamulec', ustaw={'C': '100'}, uwaga='C=100: już tylko 43 wektory — granica jest wąska i trzyma się kilku punktów. Mało wektorów to nie zawsze dobrze: zobacz test w panelu parametru C.')],
        ),
    ),
    'probability': dict(
        krotko='True = po fit działa predict_proba (szanse klas); uczenie trwa dłużej',
        gdy_nie={'SVC': 'False — predict i decision_function działają, ale model.predict_proba(X) kończy się błędem AttributeError. Od sklearn 1.9 parametr jest wycofywany.'},
        tez_w=[('SVR', 'brak — regresja nie ma szans klas'), ('LogisticRegression, RandomForestClassifier', 'inaczej: predict_proba działa zawsze, bez ustawiania')],
    ),
    'max_iter': dict(
        krotko='najwyżej tyle kroków liczenia — gdy model nie skończy, dostajesz ConvergenceWarning',
        gdy_nie={'LogisticRegression': '100 — po skalowaniu cech zwykle wystarczy z zapasem; bez skalowania (cechy w różnych jednostkach) często za mało.',
                 'SVC': '-1 — bez limitu: liczy aż do końca.'},
        tez_w=[('MLPClassifier', 'inaczej: domyślnie 200 — liczba epok'), ('KMeans', 'inaczej: domyślnie 300'),
               ('HistGradientBoostingClassifier', 'INNE znaczenie: liczba drzew (jak n_estimators)')],
        sterowanie_tytul='🎛 Przełącznik: max_iter — na cechach w różnych skalach i po skalowaniu',
        sterowanie=dict(
            szablon=_dane('from sklearn.linear_model import LogisticRegression', 'from sklearn.preprocessing import StandardScaler') + '''
# 3. Pierwsza cecha w innych jednostkach (np. gramy zamiast kilogramów: ×1000)
X_train[:, 0] *= 1000
X_test[:, 0] *= 1000

# 4. Skalowanie (gdy włączone)
if {S}:
    skaler = StandardScaler().fit(X_train)
    X_train = skaler.transform(X_train)
    X_test = skaler.transform(X_test)

# 5. Model i uczenie
model = LogisticRegression(
    max_iter={M},
)
model.fit(X_train, y_train)

# 6. Ile kroków zrobił i czy skończył
test_score = model.score(X_test, y_test)
print("Kroki (n_iter_):", model.n_iter_[0], "z", {M})
print("Skończył:", model.n_iter_[0] < {M})
print(f"Test: {test_score:.3f}")''',
            kontrolki=[dict(param='M', typ='przelacznik', etykieta='max_iter',
                            opcje=[['2', '2'], ['5', '5'], ['20', '20'], ['100 (domyślnie)', '100'], ['1000', '1000']], wartosc='100'),
                       dict(param='S', typ='przelacznik', etykieta='StandardScaler (tło)', opcje=[['bez skalowania', 'False'], ['ze skalowaniem', 'True']], wartosc='False')],
            rysunek='slupki',
            dane='''import warnings
_b = []
with warnings.catch_warnings():
    warnings.simplefilter('ignore')
    for _mi in [2, 5, 20, 100, 1000]:
        _m = LogisticRegression(max_iter=_mi).fit(X_train, y_train)
        _b.append([str(_mi), _m.score(X_test, y_test), '#a8442f' if _mi == {M} else ('#b9ae97' if _m.n_iter_[0] >= _mi else '#4f7a5c')])
_k = int(model.n_iter_[0])
_rys = {'slupki': _b, 'opis': '<p>Słupek = wynik na teście dla danego max_iter (czerwony = wybrany; szary = model NIE skończył liczenia — to wtedy pojawia się ConvergenceWarning; zielony = skończył).</p><p><b>Wybrane: max_iter=' + str({M}) + ' → ' + ('model skończył po ' + str(_k) + ' krokach.' if _k < {M} else 'model zużył wszystkie ' + str(_k) + ' kroków i NIE skończył.') + '</b></p>',
        'porownaj': {'kroki': _k, 'test': round(model.score(X_test, y_test), 3)}}''',
            pulapki=[dict(etykieta='1000 — ostrzeżenie znika', ustaw={'M': '1000'}, uwaga='Bez skalowania domyślne 100 kroków nie wystarcza (model zużywa wszystkie 100 → ConvergenceWarning); przy 1000 kończy przed limitem, po niecałych 200 krokach (dokładna liczba zależy od komputera). Test ten sam co przy 100 (0.683) — ale przy 20 krokach było 0.675, a przy 5 tylko 0.592.'),
                     dict(etykieta='skalowanie zamiast podnoszenia', ustaw={'M': '20', 'S': 'True'}, uwaga='Po StandardScaler model kończy po 7 krokach — 20 to dość. Ostrzeżenie o zbieżności zwykle znaczy „przeskaluj cechy”, a nie „daj max_iter=10000”.')],
        ),
    ),
    # ---------------- LogisticRegression ----------------
    'penalty': dict(
        krotko='rodzaj hamulca na wagi: "l2" zmniejsza wszystkie wagi, "l1" zeruje te niepotrzebne, None = bez hamulca',
        tez_w=[('LogisticRegression', 'od sklearn 1.10 parametru nie ma (TypeError): rodzaj kary ustawia l1_ratio (0 = "l2", 1 = "l1", pomiędzy = "elasticnet"), brak kary — alpha=0'),
               ('LinearSVC', 'tak samo ("l2" / "l1")'), ('SGDClassifier', 'tak samo ("l2", "l1", "elasticnet")'),
               ('Ridge / Lasso / ElasticNet', 'ta sama idea jako osobne modele: Ridge = L2, Lasso = L1, ElasticNet = oba'),
               ('Keras', 'inaczej: kernel_regularizer=regularizers.l2(0.01) przy warstwie')],
        sterowanie_tytul='🎛 Przełącznik: rodzaj kary w LogisticRegression — od sklearn 1.10 ustawia go l1_ratio, a brak kary alpha=0 (alpha=10 = dawne C=0.1)',
        sterowanie=dict(
            szablon=_dane('from sklearn.linear_model import LogisticRegression') + '''
# 3. Model i uczenie (alpha=10 — hamulec wyraźny, żeby było widać różnicę)
model = LogisticRegression(
    alpha={A},
    l1_ratio={R},
    solver={S},
    max_iter=5000,
    random_state=0,
)
model.fit(X_train, y_train)

# 4. Wagi i wynik
test_score = model.score(X_test, y_test)
print("Wagi:", model.coef_[0].round(2))
print("Wag równych 0:", (model.coef_[0] == 0).sum(), "z 10")
print(f"Test: {test_score:.3f}")''',
            kontrolki=[dict(param='R', typ='przelacznik', etykieta='rodzaj kary (l1_ratio)',
                            opcje=[['"l2" → l1_ratio=0 (domyślnie)', '0.0'], ['"l1" → l1_ratio=1', '1.0'], ['"elasticnet" → l1_ratio=0.5', '0.5']], wartosc='0.0'),
                       dict(param='A', typ='przelacznik', etykieta='alpha (tło)', opcje=[['10 (wyraźna kara)', '10'], ['0 = bez kary (dawne None)', '0']], wartosc='10'),
                       dict(param='S', typ='przelacznik', etykieta='solver (tło)', opcje=[['"saga"', '"saga"'], ['"lbfgs"', '"lbfgs"']], wartosc='"saga"')],
            rysunek='slupki',
            dane='''_rys = {'slupki': [['cecha ' + str(_i), abs(float(_v)), '#b9ae97' if _v == 0 else '#4f7a5c'] for _i, _v in enumerate(model.coef_[0])],
        'opis': '<p>Słupek = wielkość wagi cechy (bez znaku). Szare zero = cecha wyrzucona z modelu. Dane mają 10 cech, ale tylko 4 coś mówią.</p><p><b>Wybrane: l1_ratio=' + str({R}) + ', alpha=' + str({A}) + ' → wag równych 0: ' + str(int((model.coef_[0] == 0).sum())) + ', test ' + format(model.score(X_test, y_test), '.3f') + '.</b></p>',
        'porownaj': {'wagi = 0': int((model.coef_[0] == 0).sum()), 'test': round(model.score(X_test, y_test), 3)}}''',
            pulapki=[dict(etykieta='"l1" wyrzuca cechy', ustaw={'R': '1.0'}, uwaga='l1_ratio=1 (dawne penalty="l1"): 5 z 10 wag dokładnie 0 — model sam wybrał cechy (test 0.692 → 0.700). Przy l1_ratio=0 kara tylko zmniejsza wagi, żadna nie spada do zera.'),
                     dict(etykieta='kara L1 z solverem "lbfgs"', ustaw={'R': '1.0', 'S': '"lbfgs"'}, blad='ValueError', uwaga='Solver "lbfgs" nie umie kary L1 → ValueError (umie tylko l1_ratio=0). Bez parametru solver sklearn sam dobierze właściwy; ręcznie — "saga".'),
                     dict(etykieta='bez kary', ustaw={'A': '0'}, uwaga='alpha=0 (dawne penalty=None): żadnego hamulca — wagi największe, test 0.683. Stary kod z penalty="l1" albo penalty=None od sklearn 1.10 kończy się błędem TypeError.')],
        ),
    ),
    'solver': dict(
        krotko='sposób liczenia wag — zwykle wynik ten sam, różni się szybkość i to, jakie kary (l1_ratio) obsługuje',
        gdy_nie={'LogisticRegression': '"auto" — sklearn sam dobiera sposób liczenia do kary: przy l1_ratio=0 to "lbfgs".'},
        tez_w=[('MLPClassifier', 'INNE wartości: "adam" (domyślnie), "sgd", "lbfgs" — sposób uczenia sieci'),
               ('Ridge', 'inaczej: domyślnie "auto" (sam wybiera)')],
        sterowanie_tytul='🎛 Przełącznik: zmieniasz tylko solver (reszta bez zmian)',
        sterowanie=dict(
            szablon=_dane('from sklearn.linear_model import LogisticRegression') + '''
# 3. Model i uczenie
model = LogisticRegression(
    solver={S},
    max_iter=1000,
    random_state=0,
)
model.fit(X_train, y_train)

# 4. Wynik i liczba kroków
test_score = model.score(X_test, y_test)
print("Kroki (n_iter_):", model.n_iter_[0])
print(f"Test: {test_score:.3f}")''',
            kontrolki=[dict(param='S', typ='przelacznik', etykieta='solver',
                            opcje=[['"lbfgs" (= domyślne "auto")', '"lbfgs"'], ['"liblinear"', '"liblinear"'], ['"newton-cg"', '"newton-cg"'], ['"newton-cholesky"', '"newton-cholesky"'], ['"sag"', '"sag"'], ['"saga"', '"saga"']], wartosc='"lbfgs"')],
            rysunek='slupki',
            dane='''import warnings
_b = []
with warnings.catch_warnings():
    warnings.simplefilter('ignore')
    for _s in ['lbfgs', 'liblinear', 'newton-cg', 'newton-cholesky', 'sag', 'saga']:
        try:
            _m = LogisticRegression(solver=_s, max_iter=1000, random_state=0).fit(X_train, y_train)
            _b.append([_s, int(_m.n_iter_[0]), '#a8442f' if _s == {S} else None])
        except ValueError:
            _b.append([_s + ' (błąd)', 0, '#b9ae97'])
_rys = {'slupki': _b, 'opis': '<p>Słupek = ile kroków potrzebował każdy solver (czerwony = wybrany).</p><p><b>Wynik na teście jest ten sam (' + format(model.score(X_test, y_test), '.3f') + ') — solver to tylko sposób liczenia, nie inny model.</b></p>',
        'porownaj': {'test': round(model.score(X_test, y_test), 3)}}''',
            pulapki=[dict(etykieta='"liblinear" — najmniej kroków', ustaw={'S': '"liblinear"'}, uwaga='"liblinear": 4 kroki zamiast 8, wagi prawie te same, test ten sam 0.683. Od sklearn 1.10 jest wycofywany (FutureWarning, usunięcie w 1.12) — w nowym kodzie zostaw domyślne "auto".'),
                     dict(etykieta='"sag" — więcej kroków', ustaw={'S': '"sag"'}, uwaga='"sag" potrzebuje 26 kroków zamiast 8, a wynik ten sam (0.683). Szybki jest dopiero przy dziesiątkach tysięcy wierszy (i tylko po skalowaniu cech).')],
            bez_zmian='solver to tylko sposób liczenia tych samych wag — wynik na teście zostaje ten sam.',
        ),
    ),
    'l1_ratio': dict(
        krotko='rodzaj kary: ile w niej L1 (zeruje wagi), a ile L2 (zmniejsza wagi) — 0 = samo L2, 1 = samo L1, pomiędzy = oba („elasticnet”)',
        gdy_nie={'LogisticRegression': '0.0 — samo L2: kara zmniejsza wszystkie wagi, żadnej nie zeruje (od sklearn 1.10 zastępuje dawne penalty).'},
        tez_w=[('ElasticNet', 'inaczej: domyślnie 0.5'), ('SGDClassifier', 'inaczej: domyślnie 0.15, działa przy penalty="elasticnet"')],
        sterowanie_tytul='🎛 Przełącznik: l1_ratio (LogisticRegression, alpha=10, solver="saga")',
        sterowanie=dict(
            szablon=_dane('from sklearn.linear_model import LogisticRegression') + '''
# 3. Model i uczenie (l1_ratio: 0 = L2, 1 = L1)
model = LogisticRegression(
    alpha=10,
    l1_ratio={R},
    solver="saga",
    max_iter=5000,
    random_state=0,
)
model.fit(X_train, y_train)

# 4. Wagi i wynik
test_score = model.score(X_test, y_test)
print("Wag równych 0:", (model.coef_[0] == 0).sum(), "z 10")
print(f"Test: {test_score:.3f}")''',
            kontrolki=[dict(param='R', typ='przelacznik', etykieta='l1_ratio', opcje=[['0', '0'], ['0.25', '0.25'], ['0.5', '0.5'], ['0.75', '0.75'], ['1', '1']], wartosc='0.5')],
            rysunek='slupki',
            dane='''_rys = {'slupki': [['cecha ' + str(_i), abs(float(_v)), '#b9ae97' if _v == 0 else '#4f7a5c'] for _i, _v in enumerate(model.coef_[0])],
        'opis': '<p>Słupek = wielkość wagi cechy. Szare zero = cecha wyrzucona. Im bliżej 1, tym więcej L1 — tym więcej zer.</p><p><b>Wybrane: l1_ratio=' + str({R}) + ' → wag równych 0: ' + str(int((model.coef_[0] == 0).sum())) + ', test ' + format(model.score(X_test, y_test), '.3f') + '.</b></p>',
        'porownaj': {'wagi = 0': int((model.coef_[0] == 0).sum()), 'test': round(model.score(X_test, y_test), 3)}}''',
            pulapki=[dict(etykieta='0 = samo L2', ustaw={'R': '0'}, uwaga='l1_ratio=0 (domyślnie): żadna waga nie jest zerem — to zwykła kara L2 (test 0.692). Przy 1 — samo L1: 5 wag = 0 (test 0.700).'),
                     dict(etykieta='środek bywa najlepszy', ustaw={'R': '0.25'}, uwaga='Tu najlepszy test daje 0.5 (0.725), 0.25 i 0.75 — po 0.708. Mieszanka bywa lepsza niż czyste L1 albo L2, ale różnice to 1–3 punkty testu: dobieraj w GridSearchCV.')],
        ),
    ),
    'fit_intercept': dict(
        krotko='True = model liczy też wyraz wolny (granica nie musi przechodzić przez zero)',
        gdy_nie={'LogisticRegression': 'True — model sam znajduje przesunięcie granicy (intercept_).'},
        tez_w=[('LinearRegression, Ridge, Lasso, SGD…', 'tak samo'), ('LinearSVC', 'tak samo'),
               ('statsmodels (sm.OLS, sm.Logit)', 'inaczej: nie ma tego parametru — stałą dodajesz sam: sm.add_constant(X)')],
        sterowanie_tytul='🎛 Przełącznik: fit_intercept — „zdał / nie zdał” od godzin nauki',
        sterowanie=dict(
            szablon='''import numpy as np
from sklearn.linear_model import LogisticRegression

# 1. Dane: 80 uczniów, godziny nauki (0–10); zdaje zwykle ten, kto uczył się ponad 6 godzin
rng = np.random.RandomState(0)
godziny = rng.uniform(0, 10, 80)
zdal = (godziny + rng.normal(0, 1.2, 80) > 6).astype(int)

# 2. Model i uczenie
model = LogisticRegression(
    fit_intercept={F},
)
model.fit(godziny.reshape(-1, 1), zdal)

# 3. Waga, wyraz wolny i szanse dla 2 h i 8 h nauki
szanse = model.predict_proba([[2], [8]])[:, 1]
print("Waga (coef_):", model.coef_[0][0].round(3))
print("Wyraz wolny (intercept_):", model.intercept_[0].round(3))
print("Szansa zdania przy 2 h i 8 h:", szanse.round(2))''',
            kontrolki=[dict(param='F', typ='przelacznik', etykieta='fit_intercept', opcje=[['True (domyślnie)', 'True'], ['False', 'False']], wartosc='True')],
            rysunek='krzywa',
            dane='''import numpy as _np
_xs = _np.linspace(0, 10, 41)
_p = model.predict_proba(_xs.reshape(-1, 1))[:, 1]
_acc = model.score(godziny.reshape(-1, 1), zdal)
_rys = {'linie': [{'xy': [[float(_a), float(_b)] for _a, _b in zip(_xs, _p)], 'kolor': '#a8442f', 'etykieta': 'szansa'}],
        'punkty': [[float(_g), float(_z), '#4a7a96'] for _g, _z in zip(godziny, zdal)], 'zakres_y': [0, 1],
        'opis': '<p>Oś pozioma: godziny nauki. Kropki: uczniowie (na górze zdali, na dole nie). Czerwona krzywa: szansa zdania według modelu.</p><p><b>Wybrane: fit_intercept=' + str({F}) + ' → trafność ' + format(_acc, '.3f') + '.</b> ' + ('Krzywa przechodzi przez 50% przy ok. ' + format(-model.intercept_[0] / model.coef_[0][0], '.1f') + ' h.' if {F} else 'Bez wyrazu wolnego krzywa MUSI mieć 50% przy 0 godzin — nie da się jej przesunąć w prawo, do 6 h.') + '</p>',
        'porownaj': {'trafność': round(_acc, 3)}}''',
            pulapki=[dict(etykieta='bez wyrazu wolnego', ustaw={'F': 'False'}, uwaga='Trafność 0.887 → 0.400. Bez wyrazu wolnego szansa przy 0 godzin to zawsze 50%, więc model mówi „zda” prawie każdemu (2 h → 0.54, 8 h → 0.65). Zostaw True, chyba że wiesz, że przy samych zerach odpowiedź to dokładnie 50%.')],
        ),
    ),
    'coef_': dict(
        krotko='waga każdej cechy: znak mówi, w którą stronę cecha pcha wynik, wielkość — jak mocno (tylko przy cechach w tej samej skali)',
        tez_w=[('LinearRegression, Ridge, Lasso', 'tak samo — o ile rośnie przewidywanie, gdy cecha rośnie o 1'),
               ('SVC', 'tylko przy kernel="linear"; przy "rbf" → AttributeError'),
               ('drzewa i lasy', 'inaczej: zamiast wag jest feature_importances_ (zawsze ≥ 0, bez kierunku)')],
        sterowanie_tytul='🎛 Przełącznik: w jakich jednostkach jest „czas nauki”',
        sterowanie=dict(
            szablon='''import numpy as np
from sklearn.linear_model import LogisticRegression

# 1. Dane: 300 uczniów — czas nauki, czas gier, numer buta (nic nie znaczy)
rng = np.random.RandomState(0)
nauka = rng.uniform(0, 10, 300)
gry = rng.uniform(0, 10, 300)
but = rng.normal(42, 2, 300)
zdal = (0.8 * nauka - 0.6 * gry + rng.normal(0, 1.5, 300) > 1).astype(int)

# 2. Tabela cech (czas nauki w wybranych jednostkach)
X = np.column_stack([nauka * {J}, gry, but])

# 3. Model i uczenie
model = LogisticRegression(
    max_iter=5000,
)
model.fit(X, zdal)

# 4. Wagi cech: nauka, gry, but
print("Wagi (coef_):", model.coef_[0].round(4))''',
            kontrolki=[dict(param='J', typ='przelacznik', etykieta='czas nauki w', opcje=[['godzinach (×1)', '1'], ['minutach (×60)', '60']], wartosc='1')],
            rysunek='slupki',
            dane='''_et = ['nauka', 'gry', 'but']
_rys = {'slupki': [[_et[_i], float(_v), '#4f7a5c' if _v > 0 else '#a8442f'] for _i, _v in enumerate(model.coef_[0])],
        'opis': '<p>Zielony słupek = waga dodatnia (cecha podnosi szansę zdania), czerwony = ujemna (obniża). Na słupkach liczby ze znakiem.</p><p>Nauka podnosi szansę, gry ją obniżają, numer buta ma wagę bliską 0 — nic nie mówi.</p>',
        'porownaj': {'waga nauki': round(float(model.coef_[0][0]), 4)}}''',
            pulapki=[dict(etykieta='minuty zamiast godzin', ustaw={'J': '60'}, uwaga='Ta sama nauka w minutach: waga spada 60 razy (z 0.913 do 0.015) — a cecha jest tak samo ważna. Wielkości wag porównuj tylko po StandardScaler (wszystkie cechy w tej samej skali).')],
        ),
    ),
    # ---------------- DecisionTreeClassifier ----------------
    'splitter': dict(
        krotko='jak drzewo wybiera próg pytania: "best" = najlepszy, "random" = najlepszy z kilku losowych',
        gdy_nie={'DecisionTreeClassifier': '"best" — przy każdym pytaniu drzewo sprawdza wszystkie progi i bierze najlepszy.'},
        tez_w=[('DecisionTreeRegressor', 'tak samo'), ('ExtraTreesClassifier', 'ta sama idea w lesie: każde drzewo bierze losowe progi (stąd „Extra” = extremely randomized)')],
        sterowanie_tytul='🎛 Przełącznik: splitter (jedno drzewo, bez limitu głębokości)',
        sterowanie=dict(
            szablon=_dane('from sklearn.tree import DecisionTreeClassifier') + '''
# 3. Drzewo i uczenie
model = DecisionTreeClassifier(
    splitter={S},
    random_state=0,
)
model.fit(X_train, y_train)

# 4. Wynik i wielkość drzewa
test_score = model.score(X_test, y_test)
print(f"Test: {test_score:.3f}")
print("Głębokość:", model.get_depth())
print("Liście:", model.get_n_leaves())''',
            kontrolki=[dict(param='S', typ='przelacznik', etykieta='splitter', opcje=[['"best" (domyślnie)', '"best"'], ['"random"', '"random"']], wartosc='"best"')],
            rysunek='slupki',
            dane='''_rys = {'slupki': [['głębokość', model.get_depth(), '#4a7a96'], ['liście', model.get_n_leaves(), '#a8442f']],
        'opis': '<p>Wielkość drzewa: ile pytań po kolei (głębokość) i ile odpowiedzi końcowych (liści).</p><p><b>Wybrane: splitter=' + str({S}) + ' → test ' + format(model.score(X_test, y_test), '.3f') + '.</b></p>',
        'porownaj': {'test': round(model.score(X_test, y_test), 3), 'głębokość': model.get_depth(), 'liście': int(model.get_n_leaves())}}''',
            pulapki=[dict(etykieta='"random" — większe drzewo', ustaw={'S': '"random"'}, uwaga='Test ten sam (0.708), ale drzewo jest dużo większe: 14 pytań zamiast 9 i 69 liści zamiast 39. Losowe progi są gorsze, więc drzewo potrzebuje więcej pytań. Samo jedno drzewo "random" rzadko ma sens — ta sztuczka działa w lesie (ExtraTreesClassifier).')],
            bez_zmian='test wyszedł ten sam, ale drzewo jest zupełnie inne (zobacz głębokość i liście).',
        ),
    ),
    # ---------------- KNeighborsClassifier ----------------
    'n_neighbors': dict(
        krotko='ilu najbliższych sąsiadów głosuje nad odpowiedzią',
        gdy_nie={'KNeighborsClassifier': '5 — pięciu najbliższych sąsiadów głosuje. Dobry start; sprawdź też kilka nieparzystych wartości (3, 9, 15).'},
        tez_w=[('KNeighborsRegressor', 'tak samo — ale zamiast głosowania liczy średnią sąsiadów'),
               ('LocalOutlierFactor', 'inaczej: domyślnie 20 — z iloma sąsiadami porównuje gęstość'),
               ('SMOTE', 'to samo pod nazwą k_neighbors — z ilu sąsiadów losuje nowe punkty')],
        sterowanie_tytul='🎛 Przełącznik: zmieniasz tylko n_neighbors (księżyce)',
        sterowanie=dict(
            szablon=_ksiezyce('from sklearn.neighbors import KNeighborsClassifier') + '''
# 3. Model i uczenie
model = KNeighborsClassifier(
    n_neighbors={K},
)
model.fit(X_train, y_train)

# 4. Wynik: trening i test
train_score = model.score(X_train, y_train)
test_score = model.score(X_test, y_test)
print(f"Trening: {train_score:.3f}")
print(f"Test:    {test_score:.3f}")''',
            kontrolki=[dict(param='K', typ='przelacznik', etykieta='n_neighbors',
                            opcje=[['1', '1'], ['3', '3'], ['5 (domyślnie)', '5'], ['15', '15'], ['51', '51'], ['101', '101']], wartosc='5')],
            rysunek='krzywa',
            dane='''_ks = [1, 3, 5, 9, 15, 25, 51, 101]; _tr = []; _te = []
for _k in _ks:
    _m = KNeighborsClassifier(n_neighbors=_k).fit(X_train, y_train)
    _tr.append([_k, _m.score(X_train, y_train)]); _te.append([_k, _m.score(X_test, y_test)])
_t = model.score(X_test, y_test)
_rys = {'linie': [{'xy': _tr, 'kolor': '#4a7a96', 'etykieta': 'trening'}, {'xy': _te, 'kolor': '#a8442f', 'etykieta': 'test'}], 'znacznik': [{K}, _t], 'zakres_y': [0.7, 1.0],
        'opis': '<p>Oś pozioma: liczba sąsiadów (1–101). Niebieska linia = trening, czerwona = test.</p><p>Przy k=1 trening jest 1.0 — każdy punkt jest sam swoim najbliższym sąsiadem. Przy bardzo dużym k głosuje prawie cały zbiór i granica się „rozmywa”.</p><p>Wybrane: k=<b>' + str({K}) + '</b> → test <b>' + format(_t, '.3f') + '</b>.</p>',
        'porownaj': {'trening': round(model.score(X_train, y_train), 3), 'test': round(_t, 3)}}''',
            pulapki=[dict(etykieta='k=1 — na pamięć', ustaw={'K': '1'}, uwaga='Trening 1.000, test 0.900 (przy k=5: 0.933). Jeden sąsiad = model ślepo kopiuje najbliższy punkt, także ten z szumem.'),
                     dict(etykieta='za dużo sąsiadów', ustaw={'K': '101'}, uwaga='101 sąsiadów przy 140 punktach treningu: trening 0.771, test 0.767 — głosuje prawie cały zbiór, model przestaje widzieć kształt księżyców (niedouczenie).')],
        ),
    ),
    'weights': dict(
        krotko='czy każdy sąsiad ma równy głos ("uniform"), czy bliżsi ważą więcej ("distance")',
        gdy_nie={'KNeighborsClassifier': '"uniform" — każdy z k sąsiadów ma jeden, równy głos, choćby był daleko.'},
        tez_w=[('KNeighborsRegressor', 'tak samo — średnia ważona odległością'),
               ('np.average(..., weights=)', 'INNE znaczenie: wagi elementów w średniej'),
               ('Keras applications', 'INNE znaczenie: weights="imagenet" — gotowe wagi sieci')],
        sterowanie_tytul='🎛 Przełącznik: zmieniasz tylko weights (księżyce)',
        sterowanie=dict(
            szablon=_ksiezyce('from sklearn.neighbors import KNeighborsClassifier') + '''
# 3. Model i uczenie
model = KNeighborsClassifier(
    n_neighbors={K},
    weights={W},
)
model.fit(X_train, y_train)

# 4. Wynik: trening i test
train_score = model.score(X_train, y_train)
test_score = model.score(X_test, y_test)
print(f"Trening: {train_score:.3f}")
print(f"Test:    {test_score:.3f}")''',
            kontrolki=[dict(param='W', typ='przelacznik', etykieta='weights', opcje=[['"uniform" (domyślnie)', '"uniform"'], ['"distance"', '"distance"']], wartosc='"uniform"'),
                       dict(param='K', typ='przelacznik', etykieta='n_neighbors (tło)', opcje=[['5 (domyślnie)', '5'], ['51', '51']], wartosc='5')],
            rysunek='slupki',
            dane='''_tr = model.score(X_train, y_train); _te = model.score(X_test, y_test)
_rys = {'slupki': [['trening', _tr, '#4a7a96'], ['test', _te, '#a8442f']],
        'opis': '<p><b>Wybrane: weights=' + str({W}) + ', n_neighbors=' + str({K}) + '.</b> Przy "distance" sąsiad 2 razy bliżej ma 2 razy większy głos.</p>',
        'porownaj': {'trening': round(_tr, 3), 'test': round(_te, 3)}}''',
            pulapki=[dict(etykieta='"distance" — trening zawsze 1.0', ustaw={'W': '"distance"'}, uwaga='Trening 0.900 → 1.000, test 0.933 → 0.917. Przy "distance" punkt treningu jest swoim własnym sąsiadem w odległości 0 — ma nieskończenie duży głos. Trening 1.0 nic tu nie znaczy, patrz tylko na test.'),
                     dict(etykieta='"distance" ratuje duże k', ustaw={'W': '"distance"', 'K': '51'}, uwaga='Przy 51 sąsiadach "uniform" daje test 0.867, a "distance" — 0.933 (tyle co przy k=5): dalecy sąsiedzi prawie nie mają głosu, więc duże k mniej szkodzi.')],
        ),
    ),
    'metric': dict(
        krotko='jak liczyć odległość między punktami ("minkowski" z p=2 = zwykła odległość w linii prostej)',
        gdy_nie={'KNeighborsClassifier': '"minkowski" z p=2 — zwykła odległość „w linii prostej” (to samo co "euclidean").'},
        tez_w=[('KNeighborsRegressor, NearestNeighbors, DBSCAN', 'tak samo'),
               ('AgglomerativeClustering', 'to samo pod nazwą metric (dawniej affinity)'),
               ('pairwise_distances, cdist', 'tak samo — liczą same odległości')],
        sterowanie_tytul='🎛 Przełącznik: zmieniasz tylko metric (10 cech)',
        sterowanie=dict(
            szablon=_dane('from sklearn.neighbors import KNeighborsClassifier') + '''
# 3. Model i uczenie
model = KNeighborsClassifier(
    metric={M},
)
model.fit(X_train, y_train)

# 4. Wynik na teście
test_score = model.score(X_test, y_test)
print("metric:", {M})
print(f"Test: {test_score:.3f}")''',
            kontrolki=[dict(param='M', typ='przelacznik', etykieta='metric',
                            opcje=[['"minkowski" (domyślnie)', '"minkowski"'], ['"euclidean"', '"euclidean"'], ['"manhattan"', '"manhattan"'], ['"chebyshev"', '"chebyshev"'], ['"cosine"', '"cosine"']], wartosc='"minkowski"')],
            rysunek='slupki',
            dane='''_b = []
for _me in ['minkowski', 'euclidean', 'manhattan', 'chebyshev', 'cosine']:
    _s = KNeighborsClassifier(metric=_me).fit(X_train, y_train).score(X_test, y_test)
    _b.append([_me, _s, '#a8442f' if _me == {M} else None])
_rys = {'slupki': _b, 'opis': '<p>Słupek = wynik na teście dla każdej metryki (czerwony = wybrana). "minkowski" (z domyślnym p=2) i "euclidean" to ta sama odległość — stąd ten sam wynik.</p>',
        'porownaj': {'test': round(model.score(X_test, y_test), 3)}}''',
            pulapki=[dict(etykieta='domyślna nie musi wygrać', ustaw={'M': '"chebyshev"'}, uwaga='Tu "chebyshev" (największa różnica w jednej cesze) daje 0.792, a domyślna — 0.742. Na każdych danych może wygrać inna metryka: sprawdzaj 2–3 w GridSearchCV.'),
                     dict(etykieta='"euclidean" = domyślna', ustaw={'M': '"euclidean"'}, uwaga='"euclidean" daje dokładnie to samo co domyślne "minkowski" (0.742) — bo minkowski z p=2 TO JEST odległość euklidesowa. To nie błąd.')],
            bez_zmian={'M="euclidean"': '"minkowski" z p=2 to dokładnie odległość euklidesowa — inna nazwa, ta sama liczba.'},
        ),
    ),
    'p': dict(
        krotko='w kNN: rodzaj odległości przy metric="minkowski" — p=1 „po ulicach w kratkę”, p=2 „w linii prostej”',
        gdy_nie={'KNeighborsClassifier': '2 — odległość w linii prostej (euklidesowa). Działa tylko z domyślnym metric="minkowski".'},
        tez_w=[('KNeighborsRegressor, NearestNeighbors', 'tak samo'), ('torch.nn.Dropout(p=0.5)', 'INNE znaczenie: jaki ułamek neuronów wyłączać (w Keras: rate)')],
        sterowanie_tytul='🎛 Przełącznik: zmieniasz p (i w tle metric)',
        sterowanie=dict(
            szablon=_dane('from sklearn.neighbors import KNeighborsClassifier') + '''
# 3. Model i uczenie
model = KNeighborsClassifier(
    p={P},
    metric={M},
)
model.fit(X_train, y_train)

# 4. Wynik na teście
test_score = model.score(X_test, y_test)
print("p:", {P}, "| metric:", {M})
print(f"Test: {test_score:.3f}")''',
            kontrolki=[dict(param='P', typ='przelacznik', etykieta='p', opcje=[['1', '1'], ['2 (domyślnie)', '2'], ['3', '3']], wartosc='2'),
                       dict(param='M', typ='przelacznik', etykieta='metric (tło)', opcje=[['"minkowski" (domyślnie)', '"minkowski"'], ['"euclidean"', '"euclidean"']], wartosc='"minkowski"')],
            rysunek='slupki',
            dane='''_b = []
for _pp in [1, 2, 3]:
    _s = KNeighborsClassifier(p=_pp, metric={M}).fit(X_train, y_train).score(X_test, y_test)
    _b.append(['p=' + str(_pp), _s, '#a8442f' if _pp == {P} else None])
_rys = {'slupki': _b, 'opis': '<p>Słupek = wynik na teście dla p=1, 2, 3 (czerwony = wybrane), przy metric=' + str({M}) + '.</p><p>p=1 = suma różnic (3 km + 4 km = 7), p=2 = w linii prostej (5), p=3 ≈ 4.50 — im większe p, tym bardziej liczy się największa różnica.</p>',
        'porownaj': {'test': round(model.score(X_test, y_test), 3)}}''',
            pulapki=[dict(etykieta='p=1 — lepiej tutaj', ustaw={'P': '1'}, uwaga='p=1 (manhattan): test 0.742 → 0.767. Przy wielu cechach odległość „w kratkę” często działa lepiej niż w linii prostej.'),
                     dict(etykieta='p przy "euclidean"', ustaw={'P': '1', 'M': '"euclidean"'}, uwaga='Przy metric="euclidean" p jest pomijane bez ostrzeżenia: p=1 daje 0.742, tak samo jak p=2. p działa TYLKO z metric="minkowski".')],
            bez_zmian={'M="euclidean"': 'przy metric="euclidean" parametr p jest pomijany — każda wartość p daje ten sam wynik.'},
        ),
    ),
})

# bez panelu (zmiana nie wpływa na wynik albo tylko na czas) — „Gdy nie ustawisz” + „Używany też w”
POZIOM2.update({
    'tol': dict(
        krotko='próg zatrzymania: gdy kolejny krok poprawia wynik mniej niż o tyle, model kończy liczenie',
        gdy_nie={'LogisticRegression': '0.0001 — zwykła dokładność; prawie nigdy nie trzeba zmieniać.',
                 'SVC': '0.001 — zwykła dokładność.'},
        tez_w=[('SGDClassifier', 'inaczej: domyślnie 0.001; tol=None = zawsze max_iter epok'), ('KMeans, MLPClassifier', 'tak samo (domyślnie 0.0001)')],
    ),
    'multi_class': dict(
        krotko='przy 3+ klasach: jeden wspólny model ("multinomial") czy osobny model na każdą klasę ("ovr")',
        tez_w=[('LogisticRegression', 'od sklearn 1.8 parametru nie ma (TypeError) — zawsze jeden wspólny model (softmax); „jeden kontra reszta” daje OneVsRestClassifier(LogisticRegression())'),
               ('LinearSVC', 'tak samo: "ovr" (domyślnie) albo "crammer_singer"'),
               ('OneVsRestClassifier', 'ta sama idea „ovr” jako osobne narzędzie — dla dowolnego klasyfikatora'),
               ('SVC', 'podobnie: decision_function_shape="ovr" / "ovo"')],
    ),
    'algorithm': dict(
        krotko='w kNN: jak szybko szukać sąsiadów — zmienia tylko czas, nie wynik',
        gdy_nie={'KNeighborsClassifier': '"auto" — model sam wybiera sposób szukania; wynik zawsze ten sam.'},
        tez_w=[('NearestNeighbors, KNeighborsRegressor', 'tak samo')],
    ),
})


# =====================================================================================================================
# 3W2 — czat 3 (14.11.2026): boosting, bagging, drzewa i las do regresji.
# MODELE[m] może mieć teraz: krotko {nazwa: tekst} — opis w tabeli TEGO modelu, gdy ten sam parametr znaczy tu co innego
# (np. max_iter w HistGradientBoosting = liczba drzew, a wpis Słownika opisuje LogisticRegression), oraz bez_suwaka [nazwy] —
# wiersz bez 🎛, bo wspólny panel pokazuje inne znaczenie parametru (np. criterion w regresji, max_features w Bagging).
# =====================================================================================================================
MODELE.update({
    'GradientBoostingClassifier': dict(
        modul='sklearn.ensemble',
        haslo='metoda-ml-gb-klasyfikator',
        wazne=['n_estimators', 'learning_rate', 'max_depth', 'subsample', 'random_state'],
        krotko={'n_estimators': 'ile drzew model dokłada po kolei — każde kolejne poprawia błędy poprzednich'},
        czasem={
            'min_samples_leaf': 'najmniej [[wierszy|pojecie-tabela-danych]] w jednym [[liściu|pojecie-drzewo-czesci]] każdego drzewa — hamuje drzewa jak w lesie.',
            'max_features': 'spośród ilu cech każde drzewo wybiera przy pytaniu (domyślnie None = ze wszystkich); mniej = drzewa bardziej przypadkowe.',
            'n_iter_no_change': 'liczba = wczesne zatrzymanie: model odkłada część treningu i przestaje dokładać drzewa, gdy przez tyle drzew wynik się nie poprawia (domyślnie None = wyłączone).',
            'validation_fraction': 'jaka część treningu idzie na sprawdzanie przy wczesnym zatrzymaniu (działa tylko z n_iter_no_change).',
            'loss': '"log_loss" (domyślnie) = zwykła klasyfikacja z szansami; "exponential" = ten sam pomysł co AdaBoost.',
            'criterion': 'jak drzewo ocenia podział — tu liczy błąd w liczbach (domyślnie "friedman_mse"), nie „pomieszanie” klas jak w lesie; prawie nigdy się nie zmienia. Od sklearn 1.9 nic nie zmienia.',
            'min_samples_split': 'grupy mniejszej niż ta liczba wierszy drzewo już nie dzieli dalej.',
            'max_leaf_nodes': 'najwyżej tyle liści w każdym drzewie (zamiast max_depth).',
            'ccp_alpha': 'przycina każde drzewo po zbudowaniu (0.0 = bez przycinania).',
            'warm_start': 'True = kolejne fit dokłada nowe drzewa do już nauczonych.',
            'verbose': 'ile komunikatów wypisuje w czasie uczenia (0 = nic).',
            'tol': 'próg dla wczesnego zatrzymania: poprawa mniejsza niż tyle liczy się jak brak poprawy.',
        },
        bez_suwaka=['criterion'],
        rzadkie={
            'min_weight_fraction_leaf': 'jak min_samples_leaf, ale jako część (ułamek) wszystkich wierszy, z ich wagami',
            'min_impurity_decrease': 'dziel grupę tylko wtedy, gdy po podziale błąd spadnie co najmniej o tyle',
            'init': 'model, od którego boosting zaczyna (domyślnie: po prostu udział klas w treningu)',
        },
        atr_wazne=['feature_importances_', 'estimators_', 'classes_'],
        atr_czasem={
            'train_score_': 'błąd (strata) na treningu po każdym kolejnym drzewie — pokazuje, jak model się uczył.',
            'n_estimators_': 'ile drzew naprawdę powstało (mniej niż n_estimators, gdy zadziałało wczesne zatrzymanie).',
            'oob_improvement_': 'przy subsample < 1.0: o ile każde drzewo poprawiło wynik na wierszach, których nie widziało.',
            'oob_scores_': 'przy subsample < 1.0: strata na wierszach „poza workiem” po każdym drzewie.',
            'oob_score_': 'przy subsample < 1.0: ostatnia wartość z oob_scores_.',
            'n_features_in_': 'ile kolumn miało X przy fit (predict musi dostać tyle samo).',
            'feature_names_in_': 'nazwy kolumn — tylko gdy fit dostał tabelę DataFrame z nazwami.',
            'n_classes_': 'ile jest klas (to samo co len(classes_)).',
            'max_features_': 'ile cech naprawdę brało udział w wyborze przy każdym pytaniu.',
        },
        atr_rzadkie={
            'init_': 'model startowy, od którego boosting zaczął',
            'n_trees_per_iteration_': 'ile drzew powstaje w jednej rundzie: 1 przy 2 klasach, tyle co klas przy 3+',
        },
    ),
    'HistGradientBoostingClassifier': dict(
        modul='sklearn.ensemble',
        haslo='metoda-ml-hist-gb',
        wazne=['max_iter', 'learning_rate', 'early_stopping', 'max_leaf_nodes', 'class_weight'],
        krotko={'max_iter': 'ile drzew model dokłada po kolei (tu to samo co n_estimators w GradientBoosting) — NIE liczba kroków jak w LogisticRegression'},
        bez_suwaka=['max_iter'],
        czasem={
            'max_depth': 'ile pytań po kolei może zadać drzewo (domyślnie None — drzewo i tak kończy na 31 liściach).',
            'min_samples_leaf': 'najmniej wierszy w jednym liściu — tu domyślnie aż 20 (w lesie i drzewie 1).',
            'l2_regularization': 'hamulec na odpowiedzi w liściach: 0 = brak (domyślnie), większa liczba = ostrożniejsze drzewa.',
            'categorical_features': 'które kolumny są kategoriami (np. kolor) — model dzieli je sam, bez OneHotEncoder.',
            'validation_fraction': 'jaka część treningu idzie na sprawdzanie przy wczesnym zatrzymaniu (domyślnie 0.1).',
            'n_iter_no_change': 'po ilu drzewach bez poprawy wczesne zatrzymanie kończy naukę (domyślnie 10).',
            'scoring': 'czym mierzyć poprawę przy wczesnym zatrzymaniu (domyślnie "loss" = strata).',
            'random_state': 'ziarno losowania — ważne przy wczesnym zatrzymaniu (losowy wybór wierszy do sprawdzania).',
            'max_features': 'jaką część cech każde drzewo bierze pod uwagę przy pytaniu (domyślnie 1.0 = wszystkie).',
            'loss': '"log_loss" — jedyna strata do klasyfikacji (zostaw domyślną).',
            'warm_start': 'True = kolejne fit dokłada drzewa do już nauczonych.',
            'verbose': 'ile komunikatów wypisuje w czasie uczenia (0 = nic).',
            'tol': 'próg dla wczesnego zatrzymania: poprawa mniejsza niż tyle liczy się jak brak poprawy.',
        },
        rzadkie={
            'max_bins': 'na ile „przedziałów” model dzieli każdą cechę liczbową (najwyżej 255) — stąd „Hist” w nazwie i szybkość',
            'monotonic_cst': 'wymuszenie kierunku: „im więcej tej cechy, tym wyżej / niżej” (−1, 0, 1 dla każdej cechy)',
            'interaction_cst': 'które cechy wolno łączyć w jednym drzewie',
        },
        atr_wazne=['classes_'],
        atr_czasem={
            'n_iter_': 'ile drzew (rund) naprawdę powstało — mniej niż max_iter, gdy zadziałało wczesne zatrzymanie.',
            'train_score_': 'wynik na treningu po każdym drzewie (przy wczesnym zatrzymaniu).',
            'validation_score_': 'wynik na odłożonej części po każdym drzewie (przy wczesnym zatrzymaniu).',
            'do_early_stopping_': 'czy wczesne zatrzymanie naprawdę było włączone (przy "auto" zależy od liczby wierszy).',
            'is_categorical_': 'które kolumny model potraktował jak kategorie.',
            'n_features_in_': 'ile kolumn miało X przy fit (predict musi dostać tyle samo).',
            'feature_names_in_': 'nazwy kolumn — tylko gdy fit dostał tabelę DataFrame z nazwami.',
            'n_trees_per_iteration_': 'ile drzew powstaje w jednej rundzie: 1 przy 2 klasach, tyle co klas przy 3+.',
        },
        atr_rzadkie={},
    ),
    'AdaBoostClassifier': dict(
        modul='sklearn.ensemble',
        haslo='metoda-ml-adaboost',
        wazne=['n_estimators', 'learning_rate', 'random_state'],
        krotko={'n_estimators': 'ile małych modeli (domyślnie „pieńków” — drzew z jednym pytaniem) boosting dokłada po kolei',
                'learning_rate': 'jak mocno liczy się głos każdego kolejnego modelu: mniej = ostrożniej, potrzeba więcej modeli'},
        czasem={
            'estimator': 'z jakiego małego modelu składać zespół (domyślnie None = drzewo z jednym pytaniem, max_depth=1).',
        },
        # Kontrola M2 (08.12): algorithm usunięty w sklearn 1.8 (TypeError); na stronie "SAMME" ustawia js/python-runtime.js
        pomin=['algorithm'],
        rzadkie={},
        atr_wazne=['estimators_', 'classes_'],
        atr_czasem={
            'estimator_weights_': 'jak mocno liczy się głos każdego małego modelu (lepszy model = większa waga).',
            'estimator_errors_': 'jak często każdy mały model się mylił (na ważonych wierszach).',
            'estimator_': 'wzór jednego małego modelu, z którego zespół robi kopie.',
            'feature_importances_': 'jak bardzo zespół korzystał z każdej cechy (wszystkie razem = 1).',
            'n_classes_': 'ile jest klas.',
            'n_features_in_': 'ile kolumn miało X przy fit (predict musi dostać tyle samo).',
            'feature_names_in_': 'nazwy kolumn — tylko gdy fit dostał tabelę DataFrame z nazwami.',
        },
        atr_rzadkie={},
    ),
    'BaggingClassifier': dict(
        modul='sklearn.ensemble',
        haslo='metoda-ml-bagging',
        wazne=['n_estimators', 'max_samples', 'bootstrap', 'random_state'],
        krotko={'n_estimators': 'ile modeli głosuje razem (domyślnie tylko 10)',
                'max_samples': 'ile wierszy dostaje każdy model (1.0 = tyle, ile ma trening; losowanych z powtórzeniami)'},
        czasem={
            'estimator': 'jaki model kopiować (domyślnie None = drzewo decyzyjne) — może być dowolny, np. KNeighborsClassifier.',
            'max_features': 'jaką część CECH dostaje każdy model, raz na cały model (domyślnie 1.0 = wszystkie) — inaczej niż w lesie, gdzie cechy losuje się przy każdym pytaniu.',
            'oob_score': 'True = zespół sam się sprawdza na wierszach, których dany model nie widział → oob_score_.',
            'bootstrap_features': 'True = cechy też losowane z powtórzeniami.',
            'n_jobs': '-1 = modele uczą się na wszystkich rdzeniach naraz (szybciej, wynik ten sam).',
            'warm_start': 'True = kolejne fit dokłada modele do już nauczonych.',
            'verbose': 'ile komunikatów wypisuje w czasie uczenia (0 = nic).',
        },
        bez_suwaka=['max_features'],
        rzadkie={},
        atr_wazne=['estimators_', 'classes_'],
        atr_czasem={
            'estimators_features_': 'które cechy dostał każdy model.',
            'estimators_samples_': 'numery wierszy, na których uczył się każdy model.',
            'oob_score_': 'wynik „poza workiem” (gdy oob_score=True).',
            'oob_decision_function_': 'szanse klas „poza workiem” dla każdego wiersza treningu.',
            'estimator_': 'wzór jednego modelu, z którego zespół robi kopie.',
            'n_classes_': 'ile jest klas.',
            'n_features_in_': 'ile kolumn miało X przy fit (predict musi dostać tyle samo).',
            'feature_names_in_': 'nazwy kolumn — tylko gdy fit dostał tabelę DataFrame z nazwami.',
        },
        atr_rzadkie={},
    ),
    'RandomForestRegressor': dict(
        modul='sklearn.ensemble',
        haslo='metoda-sklearn-narzedzia-leksykon-5',
        wazne=['n_estimators', 'max_depth', 'max_features', 'min_samples_leaf', 'random_state'],
        krotko={'max_features': 'spośród ilu cech drzewo wybiera przy każdym pytaniu — w regresji domyślnie 1.0 = ze WSZYSTKICH (w klasyfikacji "sqrt")'},
        czasem={
            'criterion': 'jak drzewo ocenia podział liczb: "squared_error" (domyślnie, kwadrat błędu), "absolute_error" (mniej czuły na wartości odstające), "poisson" (liczby zdarzeń).',
            'min_samples_split': 'grupy mniejszej niż ta liczba wierszy drzewo już nie dzieli dalej.',
            'max_leaf_nodes': 'najwyżej tyle liści w każdym drzewie.',
            'bootstrap': 'True = każde drzewo uczy się na losowo wybranych wierszach; False = każde na wszystkich.',
            'oob_score': 'True = las sam się sprawdza na wierszach, których drzewo nie widziało → oob_score_ (tu R²).',
            'max_samples': 'ile wierszy dostaje jedno drzewo (np. 0.5 = połowa).',
            'ccp_alpha': 'przycina drzewa po zbudowaniu (0.0 = bez przycinania).',
            'n_jobs': '-1 = drzewa uczą się na wszystkich rdzeniach naraz (szybciej, wynik ten sam).',
            'warm_start': 'True = kolejne fit dokłada nowe drzewa do starych.',
            'verbose': 'ile komunikatów wypisuje w czasie uczenia (0 = nic).',
        },
        bez_suwaka=['criterion'],
        rzadkie={
            'min_weight_fraction_leaf': 'jak min_samples_leaf, ale jako część (ułamek) wszystkich wierszy, z ich wagami',
            'min_impurity_decrease': 'dziel grupę tylko wtedy, gdy po podziale błąd spadnie co najmniej o tyle',
            'monotonic_cst': 'wymuszenie kierunku: „im więcej tej cechy, tym wyżej / niżej” (−1, 0, 1 dla każdej cechy)',
        },
        atr_wazne=['feature_importances_', 'estimators_'],
        atr_czasem={
            'oob_score_': 'R² „poza workiem” (gdy oob_score=True).',
            'oob_prediction_': 'przewidywanie „poza workiem” dla każdego wiersza treningu.',
            'estimator_': 'wzór jednego drzewa, z którego las robi kopie.',
            'n_features_in_': 'ile kolumn miało X przy fit (predict musi dostać tyle samo).',
            'feature_names_in_': 'nazwy kolumn — tylko gdy fit dostał tabelę DataFrame z nazwami.',
        },
        atr_rzadkie={
            'n_outputs_': 'ile kolumn ma y (zwykle 1)',
            'estimators_samples_': 'numery wierszy, na których uczyło się każde drzewo',
        },
    ),
    'DecisionTreeRegressor': dict(
        modul='sklearn.tree',
        haslo='metoda-ml-drzewo-regresor',
        wazne=['max_depth', 'min_samples_leaf', 'ccp_alpha', 'random_state'],
        czasem={
            'criterion': 'jak drzewo ocenia podział liczb: "squared_error" (domyślnie), "absolute_error" (mniej czuły na wartości odstające), "friedman_mse", "poisson".',
            'min_samples_split': 'grupy mniejszej niż ta liczba wierszy drzewo już nie dzieli dalej.',
            'max_leaf_nodes': 'najwyżej tyle odpowiedzi końcowych (liści).',
            'max_features': 'spośród ilu cech drzewo wybiera przy każdym pytaniu (domyślnie None = ze wszystkich).',
            'splitter': '"best" = najlepszy próg przy każdym pytaniu; "random" = najlepszy z kilku losowych.',
        },
        bez_suwaka=['criterion'],
        rzadkie={
            'min_weight_fraction_leaf': 'jak min_samples_leaf, ale jako część (ułamek) wszystkich wierszy, z ich wagami',
            'min_impurity_decrease': 'dziel grupę tylko wtedy, gdy po podziale błąd spadnie co najmniej o tyle',
            'monotonic_cst': 'wymuszenie kierunku: „im więcej tej cechy, tym wyżej / niżej” (−1, 0, 1 dla każdej cechy)',
        },
        atr_wazne=['feature_importances_'],
        atr_czasem={
            'tree_': 'wnętrze drzewa: liczba węzłów, progi, cechy w pytaniach (łatwiej czytać przez export_text albo plot_tree).',
            'n_features_in_': 'ile kolumn miało X przy fit (predict musi dostać tyle samo).',
            'feature_names_in_': 'nazwy kolumn — tylko gdy fit dostał tabelę DataFrame z nazwami.',
            'max_features_': 'ile cech naprawdę brało udział w wyborze przy każdym pytaniu.',
        },
        atr_rzadkie={'n_outputs_': 'ile kolumn ma y (zwykle 1)'},
    ),
})


# --- 3W2 czat 3: panele jednego parametru dla boostingu (dane jak w lesie — wyniki da się porównać) ---
def _dane_gb(*importy):
    return _dane(*importy)


POZIOM2.update({
    'learning_rate': dict(
        krotko='jak duży krok robi każde kolejne drzewo, poprawiając błędy poprzednich: mały krok = ostrożnie, ale potrzeba więcej drzew',
        gdy_nie={'GradientBoostingClassifier': '0.1 — rozsądny środek: na danych z panelu trening 0.993, test 0.850 przy 100 drzewach.',
                 'HistGradientBoostingClassifier': '0.1 — tak samo jak w GradientBoosting (tu: trening 1.000, test 0.825 przy 100 drzewach).',
                 'AdaBoostClassifier': '1.0 — każdy kolejny model ma pełny głos. Mniejsze (np. 0.5) zwykle wymaga więcej modeli (n_estimators).'},
        tez_w=[('GradientBoostingRegressor, HistGradientBoostingRegressor', 'tak samo'),
               ('XGBoost / LightGBM', 'tak samo (w XGBoost też pod nazwą eta; domyślnie 0.3 / 0.1)'),
               ('MLPClassifier', 'INNE znaczenie: sposób zmiany kroku ("constant", "adaptive"); sam krok to learning_rate_init'),
               ('Keras / PyTorch (optymalizator)', 'ta sama idea, inny model: wielkość kroku przy zmianie wag sieci (Adam: 0.001, PyTorch: lr=)')],
        sterowanie_tytul='🎛 Przełącznik: zmieniasz tylko learning_rate (GradientBoostingClassifier, 100 drzew; reszta bez zmian)',
        sterowanie=dict(
            szablon=_dane_gb('from sklearn.ensemble import GradientBoostingClassifier') + '''
# 3. Boosting i uczenie (100 drzew — domyślnie)
model = GradientBoostingClassifier(
    learning_rate={L},
    random_state=0,
)
model.fit(X_train, y_train)

# 4. Wynik: trening i test
train_score = model.score(X_train, y_train)
test_score = model.score(X_test, y_test)
print(f"Trening: {train_score:.3f}")
print(f"Test:    {test_score:.3f}")''',
            kontrolki=[dict(param='L', typ='przelacznik', etykieta='learning_rate',
                            opcje=[['0.01', '0.01'], ['0.05', '0.05'], ['0.1 (domyślnie)', '0.1'], ['0.3', '0.3'], ['1.0', '1.0']], wartosc='0.1')],
            rysunek='krzywa',
            dane='''import numpy as _np
_m = GradientBoostingClassifier(n_estimators=200, learning_rate={L}, random_state=0).fit(X_train, y_train)
_tr = [[_i + 1, float(_np.mean(_p == y_train))] for _i, _p in enumerate(_m.staged_predict(X_train))]
_te = [[_i + 1, float(_np.mean(_p == y_test))] for _i, _p in enumerate(_m.staged_predict(X_test))]
_pierwsze = next((_x for _x, _v in _tr if _v == 1.0), None)
_zd = {0.01: 'learning_rate=0.01: bardzo małe kroki — po 100 drzewach model jeszcze się uczy (obie krzywe wciąż rosną).',
       0.05: 'learning_rate=0.05: małe kroki — trening rośnie spokojnie, test dochodzi do poziomu z 0.1 dopiero przy większej liczbie drzew.',
       0.1: 'learning_rate=0.1 (domyślnie): trening szybko rośnie, test stoi na ok. 0.85.',
       0.3: 'learning_rate=0.3: duże kroki — trening dochodzi do 1.000 już po kilkudziesięciu drzewach.',
       1.0: 'learning_rate=1.0: każde drzewo poprawia poprzednie „w całości” — trening 1.000 po kilkunastu drzewach.'}
_rys = {'linie': [{'xy': _tr, 'kolor': '#4f7a5c', 'etykieta': 'trening'}, {'xy': _te, 'kolor': '#a8442f', 'etykieta': 'test'}],
        'znacznik': [100, model.score(X_test, y_test)], 'zakres_y': [0.6, 1.02],
        'opis': '<p>Oś pozioma: ile drzew już dołożono (1–200). Oś pionowa: ile odpowiedzi jest dobrych — zielona linia na treningu, czerwona na teście. Kropka = 100 drzew (tyle ma model z kodu).</p><p><b>Wybrane — ' + _zd[{L}] + '</b> Przy 100 drzewach: trening ' + format(model.score(X_train, y_train), '.3f') + ', test ' + format(model.score(X_test, y_test), '.3f') + ('; trening 1.000 po ' + str(_pierwsze) + ' drzewach' if _pierwsze else '; trening nie doszedł do 1.000 nawet po 200 drzewach') + '.</p>',
        'porownaj': {'trening': round(model.score(X_train, y_train), 3), 'test': round(model.score(X_test, y_test), 3)}}''',
            pulapki=[dict(etykieta='0.01 — za mały krok', ustaw={'L': '0.01'}, uwaga='100 drzew to za mało na tak małe kroki: trening 0.875, test 0.817 (przy 0.1: 0.993 i 0.850). Krzywe wciąż rosną — mały learning_rate trzeba łączyć z większym n_estimators (tu 200 drzew → test 0.833).'),
                     dict(etykieta='1.0 — trening 1.000 po 12 drzewach', ustaw={'L': '1.0'}, uwaga='Każde drzewo poprawia błędy w całości: trening 1.000 już po 12 drzewach (przy 0.1 — po 148). Dalej model może już tylko uczyć się szumu. Tu test wyszedł 0.858, ale to szczęście tych danych — bezpieczniej 0.05–0.1 i więcej drzew.')],
        ),
    ),
    'subsample': dict(
        krotko='jaką część wierszy treningu dostaje każde kolejne drzewo (1.0 = wszystkie; mniej = drzewa bardziej różne)',
        gdy_nie={'GradientBoostingClassifier': '1.0 — każde drzewo widzi cały trening. 0.8 to popularny wybór (tzw. stochastic gradient boosting): podobny wynik, a drzewa mniej uczą się na pamięć.'},
        tez_w=[('GradientBoostingRegressor', 'tak samo'), ('XGBoost', 'tak samo (domyślnie 1)'), ('LightGBM', 'tak samo pod nazwą bagging_fraction (działa tylko z bagging_freq > 0)'),
               ('RandomForestClassifier', 'ta sama idea pod nazwą max_samples — ale tam wiersze losowane z powtórzeniami (bootstrap)')],
        sterowanie_tytul='🎛 Przełącznik: zmieniasz tylko subsample (GradientBoostingClassifier, 100 drzew; reszta bez zmian)',
        sterowanie=dict(
            szablon=_dane_gb('from sklearn.ensemble import GradientBoostingClassifier') + '''
# 3. Boosting i uczenie: każde drzewo dostaje losową część wierszy
model = GradientBoostingClassifier(
    subsample={S},
    random_state=0,
)
model.fit(X_train, y_train)

# 4. Wynik: trening i test
train_score = model.score(X_train, y_train)
test_score = model.score(X_test, y_test)
print(f"Trening: {train_score:.3f}")
print(f"Test:    {test_score:.3f}")''',
            kontrolki=[dict(param='S', typ='przelacznik', etykieta='subsample',
                            opcje=[['1.0 (domyślnie)', '1.0'], ['0.8', '0.8'], ['0.5', '0.5'], ['0.2', '0.2']], wartosc='1.0')],
            rysunek='slupki',
            dane='''_b = []
for _v in [1.0, 0.8, 0.5, 0.2]:
    _s = GradientBoostingClassifier(subsample=_v, random_state=0).fit(X_train, y_train).score(X_test, y_test)
    _b.append([str(_v), _s, '#a8442f' if _v == {S} else None])
_zd = {1.0: 'subsample=1.0 (domyślnie): każde drzewo widzi wszystkie 280 wierszy treningu.',
       0.8: 'subsample=0.8: każde drzewo losuje 224 z 280 wierszy — wynik prawie ten sam.',
       0.5: 'subsample=0.5: każde drzewo widzi połowę wierszy (140) — test prawie bez zmian, a liczy się szybciej.',
       0.2: 'subsample=0.2: każde drzewo widzi tylko 56 wierszy — za mało, drzewa uczą się przypadków.'}
_rys = {'slupki': _b, 'opis': '<p>Każdy słupek to wynik na teście dla jednej wartości subsample (czerwony = wybrana).</p><p><b>Wybrane — ' + _zd[{S}] + '</b> Trening ' + format(model.score(X_train, y_train), '.3f') + ', test ' + format(model.score(X_test, y_test), '.3f') + '.</p>',
        'porownaj': {'trening': round(model.score(X_train, y_train), 3), 'test': round(model.score(X_test, y_test), 3)}}''',
            pulapki=[dict(etykieta='0.2 — za mało wierszy', ustaw={'S': '0.2'}, uwaga='Każde drzewo widzi tylko 56 wierszy: test spada z 0.850 do 0.775. Losowanie pomaga tylko z umiarem — zwykle 0.5–0.8.'),
                     dict(etykieta='0.8 — ten sam wynik', ustaw={'S': '0.8'}, uwaga='Test 0.850 — dokładnie jak przy 1.0, a trening też 0.993. Na małych danych subsample często niczego nie zmienia; pomaga przy dużych, gdzie drzewa łatwo uczą się na pamięć (i przyspiesza liczenie).')],
            bez_zmian={'S=0.8': 'na tych danych 80% wierszy daje to samo co 100% — drzewa i tak wybierają te same pytania.'},
        ),
    ),
    'early_stopping': dict(
        krotko='wczesne zatrzymanie: model odkłada część treningu i przestaje dokładać drzewa, gdy wynik na niej przestaje się poprawiać',
        gdy_nie={'HistGradientBoostingClassifier': '"auto" — włączone tylko, gdy trening ma więcej niż 10 000 wierszy. Na danych z panelu (280 wierszy) = wyłączone: powstaje wszystkie 100 drzew.'},
        tez_w=[('HistGradientBoostingRegressor', 'tak samo ("auto")'),
               ('MLPClassifier, SGDClassifier', 'inaczej: domyślnie False; True = odkłada validation_fraction (10%) treningu'),
               ('GradientBoostingClassifier', 'ta sama idea bez tego parametru: włączasz je, podając n_iter_no_change'),
               ('Keras', 'ta sama idea jako callback keras.callbacks.EarlyStopping(patience=…)'),
               ('XGBoost / LightGBM', 'ta sama idea: early_stopping_rounds + eval_set')],
        sterowanie_tytul='🎛 Przełącznik: zmieniasz tylko early_stopping (HistGradientBoostingClassifier; reszta bez zmian)',
        sterowanie=dict(
            szablon=_dane_gb('from sklearn.ensemble import HistGradientBoostingClassifier') + '''
# 3. Boosting i uczenie (najwyżej 100 drzew — domyślne max_iter)
model = HistGradientBoostingClassifier(
    early_stopping={E},
    random_state=0,
)
model.fit(X_train, y_train)

# 4. Wynik: ile drzew naprawdę powstało, trening i test
train_score = model.score(X_train, y_train)
test_score = model.score(X_test, y_test)
print("Drzew:", model.n_iter_)
print(f"Trening: {train_score:.3f}")
print(f"Test:    {test_score:.3f}")''',
            kontrolki=[dict(param='E', typ='przelacznik', etykieta='early_stopping',
                            opcje=[['"auto" (domyślnie)', '"auto"'], ['True', 'True'], ['False', 'False']], wartosc='"auto"')],
            rysunek='slupki',
            dane='''_n = model.n_iter_; _tr = model.score(X_train, y_train); _t = model.score(X_test, y_test)
_zd = {'auto': '"auto": przy 280 wierszach treningu wczesne zatrzymanie jest WYŁĄCZONE (włącza się dopiero od 10 000) — 100 drzew.',
       True: 'True: model odkłada 10% treningu (28 wierszy) i zatrzymuje się, gdy przez 10 drzew wynik na nich się nie poprawia.',
       False: 'False: wczesne zatrzymanie wyłączone — zawsze 100 drzew.'}
_rys = {'slupki': [['trening', _tr, '#4f7a5c'], ['test', _t, '#a8442f']],
        'opis': '<p>Słupki: wynik na treningu i na teście dla wybranej wartości.</p><p><b>Wybrane — ' + _zd[{E}] + '</b> Powstało drzew: <b>' + str(_n) + '</b>, trening ' + format(_tr, '.3f') + ', test ' + format(_t, '.3f') + '.</p>',
        'porownaj': {'drzew': int(_n), 'trening': round(_tr, 3), 'test': round(_t, 3)}}''',
            pulapki=[dict(etykieta='True na małych danych', ustaw={'E': 'True'}, uwaga='Model kończy po 31 drzewach, ale test SPADA: 0.825 → 0.792. Na 10% z 280 wierszy (28) wynik skacze przypadkowo, a model uczy się na mniejszej części danych. Wczesne zatrzymanie opłaca się przy dużych zbiorach.'),
                     dict(etykieta='"auto" = False tutaj', ustaw={'E': 'False'}, uwaga='Ten sam wynik co "auto" (100 drzew, test 0.825): przy mniej niż 10 000 wierszy "auto" znaczy „wyłączone”. Na 12 000 wierszy "auto" już działa — model kończy po 49 drzewach.')],
            bez_zmian={'E=False': 'przy 280 wierszach "auto" i tak wyłącza wczesne zatrzymanie — False daje dokładnie to samo.'},
        ),
    ),
})

# bez panelu — „Gdy nie ustawisz” + „Używany też w” (3W2 czat 3)
POZIOM2.update({
    'n_iter_no_change': dict(
        krotko='po ilu kolejnych drzewach (epokach) bez poprawy wczesne zatrzymanie kończy naukę',
        gdy_nie={'GradientBoostingClassifier': 'None — wczesne zatrzymanie wyłączone: zawsze powstaje n_estimators drzew. Podanie liczby (np. 10) je włącza.',
                 'HistGradientBoostingClassifier': '10 — ale działa tylko, gdy wczesne zatrzymanie jest włączone (early_stopping).'},
        tez_w=[('MLPClassifier, SGDClassifier', 'tak samo — liczba epok bez poprawy (domyślnie 10 / 5)'),
               ('Keras EarlyStopping', 'ta sama idea pod nazwą patience')],
    ),
    'validation_fraction': dict(
        krotko='jaka część treningu idzie na sprawdzanie przy wczesnym zatrzymaniu',
        gdy_nie={'GradientBoostingClassifier': '0.1 — działa tylko z n_iter_no_change.',
                 'HistGradientBoostingClassifier': '0.1 — działa tylko przy włączonym wczesnym zatrzymaniu.'},
        tez_w=[('MLPClassifier, SGDClassifier', 'tak samo (domyślnie 0.1, tylko z early_stopping=True)'),
               ('Keras fit', 'ta sama idea pod nazwą validation_split')],
    ),
    'loss': dict(
        krotko='jaki błąd model zmniejsza w czasie nauki',
        gdy_nie={'GradientBoostingClassifier': '"log_loss" — zwykła klasyfikacja z szansami (predict_proba).',
                 'HistGradientBoostingClassifier': '"log_loss" — jedyna strata do klasyfikacji.'},
        tez_w=[('GradientBoostingRegressor', 'inaczej: "squared_error" (domyślnie), "absolute_error", "huber", "quantile"'),
               ('SGDClassifier', 'inaczej: "hinge" (domyślnie, jak SVM), "log_loss" (jak regresja logistyczna)'),
               ('Keras compile', 'inaczej: strata sieci, np. "binary_crossentropy", "mse"')],
    ),
    'estimator': dict(
        krotko='jaki model zespół kopiuje i łączy',
        gdy_nie={'AdaBoostClassifier': 'None — drzewo z jednym pytaniem (DecisionTreeClassifier(max_depth=1), tzw. pieniek).',
                 'BaggingClassifier': 'None — pełne drzewo decyzyjne (bez limitu głębokości).'},
        tez_w=[('SelectFromModel, RFE', 'inaczej: model, którym narzędzie ocenia cechy (wymagany)'),
               ('GridSearchCV, cross_val_score', 'inaczej: model do strojenia / sprawdzania (wymagany, pierwszy argument)')],
    ),
    'bootstrap_features': dict(
        krotko='czy cechy dla każdego modelu losować z powtórzeniami',
        gdy_nie={'BaggingClassifier': 'False — każdy model dostaje cechy bez powtórzeń (przy max_features=1.0 — wszystkie).'},
        tez_w=[('BaggingRegressor', 'tak samo')],
    ),
    'l2_regularization': dict(
        krotko='hamulec na odpowiedzi w liściach drzew boostingu',
        gdy_nie={'HistGradientBoostingClassifier': '0.0 — bez hamulca.'},
        tez_w=[('HistGradientBoostingRegressor', 'tak samo'), ('XGBoost', 'ta sama idea pod nazwą reg_lambda (domyślnie 1)'), ('LightGBM', 'ta sama idea pod nazwą reg_lambda / lambda_l2')],
    ),
    'categorical_features': dict(
        krotko='które kolumny są kategoriami — model dzieli je sam, bez OneHotEncoder',
        gdy_nie={'HistGradientBoostingClassifier': '"warn" w tej wersji = żadna kolumna nie jest kategorią (od sklearn 1.6 "from_dtype": kolumny typu category w DataFrame).'},
        tez_w=[('HistGradientBoostingRegressor', 'tak samo'), ('LightGBM, CatBoost', 'ta sama idea (categorical_feature / cat_features)')],
    ),
})
for _m, _t in {'criterion': {'GradientBoostingClassifier': '"friedman_mse" — błąd w liczbach (drzewa boostingu przewidują poprawki, nie klasy); prawie nigdy nie trzeba zmieniać. Od sklearn 1.9 nic nie zmienia, znika w 1.11.',
                             'RandomForestRegressor': '"squared_error" — kwadrat błędu; jedna bardzo duża pomyłka liczy się mocno.',
                             'DecisionTreeRegressor': '"squared_error" — kwadrat błędu; jedna bardzo duża pomyłka liczy się mocno.'},
               'n_estimators': {'GradientBoostingClassifier': '100 — drzewa uczą się po kolei; za dużo przy dużym learning_rate może nauczyć się na pamięć (tu 1000 drzew: test 0.842, przy 100: 0.850).',
                                'AdaBoostClassifier': '50 małych modeli (pieńków).',
                                'BaggingClassifier': '10 — mało; zwykle warto 50–100 (wynik stabilniejszy).',
                                'RandomForestRegressor': '100 drzew — zwykle wystarczy.'},
               'max_depth': {'GradientBoostingClassifier': '3 — krótkie drzewa; tu max_depth=2 daje test 0.875, a 5 już tylko 0.767 (drzewa uczą się na pamięć).',
                             'RandomForestRegressor': 'None — drzewa bez limitu; w lesie pomyłki się uśredniają.',
                             'DecisionTreeRegressor': 'None — drzewo pyta, aż w każdym [[liściu|pojecie-drzewo-czesci]] zostanie jedna wartość: zapamięta trening.'},
               'random_state': {'GradientBoostingClassifier': 'None — losowanie przy subsample < 1 i max_features daje za każdym razem trochę inny wynik.',
                                'AdaBoostClassifier': 'None — wynik może się trochę różnić między uruchomieniami.',
                                'BaggingClassifier': 'None — za każdym razem inne losowanie wierszy.',
                                'RandomForestRegressor': 'None — za każdym razem inny las.',
                                'DecisionTreeRegressor': 'None — przy remisie dwóch pytań drzewo losuje.',
                                'HistGradientBoostingClassifier': 'None — ważne tylko przy wczesnym zatrzymaniu (losowy wybór wierszy do sprawdzania).'},
               'min_samples_leaf': {'GradientBoostingClassifier': '1 — liść może opierać się na jednym wierszu.',
                                    'HistGradientBoostingClassifier': '20 — liść musi mieć co najmniej 20 wierszy (ostrożniej niż w lesie).',
                                    'RandomForestRegressor': '1 — liść może opierać się na jednym wierszu.',
                                    'DecisionTreeRegressor': '1 — liść może opierać się na jednym [[wierszu|pojecie-tabela-danych]], więc drzewo zapamiętuje trening.'},
               'max_features': {'GradientBoostingClassifier': 'None — przy każdym pytaniu wszystkie cechy.',
                                'HistGradientBoostingClassifier': '1.0 — przy każdym pytaniu wszystkie cechy.',
                                'BaggingClassifier': '1.0 — każdy model dostaje wszystkie cechy (to INNE znaczenie niż w lesie: tu raz na cały model).',
                                'RandomForestRegressor': '1.0 — w regresji przy każdym pytaniu WSZYSTKIE cechy (w klasyfikacji "sqrt"); drzewa są do siebie podobniejsze.',
                                'DecisionTreeRegressor': 'None — przy każdym pytaniu wszystkie cechy.'},
               'max_leaf_nodes': {'GradientBoostingClassifier': 'None — liczbę liści ogranicza max_depth=3 (najwyżej 8 liści).',
                                  'HistGradientBoostingClassifier': '31 — każde drzewo ma najwyżej 31 liści.',
                                  'RandomForestRegressor': 'None — bez limitu liści.', 'DecisionTreeRegressor': 'None — bez limitu liści.'},
               'max_samples': {'BaggingClassifier': '1.0 (od sklearn 1.9: None — to samo) — każdy model dostaje tyle wierszy, ile ma trening (losowanych z powtórzeniami).',
                               'RandomForestRegressor': 'None — każde drzewo dostaje tyle wierszy, ile ma trening.'},
               'bootstrap': {'BaggingClassifier': 'True — wiersze losowane z powtórzeniami (dlatego „bagging”).', 'RandomForestRegressor': 'True — jak w klasyfikacji.'},
               'oob_score': {'BaggingClassifier': 'False — bez sprawdzania „poza workiem”.', 'RandomForestRegressor': 'False — bez sprawdzania „poza workiem” (gdy True: R²).'},
               'class_weight': {'HistGradientBoostingClassifier': 'None — każdy wiersz liczy się tak samo.'},
               'min_samples_split': {'GradientBoostingClassifier': '2 — każda grupa z co najmniej 2 wierszami może być dzielona.', 'RandomForestRegressor': '2.', 'DecisionTreeRegressor': '2.'},
               'ccp_alpha': {'GradientBoostingClassifier': '0.0 — bez przycinania.', 'RandomForestRegressor': '0.0 — bez przycinania.', 'DecisionTreeRegressor': '0.0 — bez przycinania: drzewo zostaje w całości.'},
               'warm_start': {'GradientBoostingClassifier': 'False — każde fit buduje drzewa od zera.', 'HistGradientBoostingClassifier': 'False.', 'BaggingClassifier': 'False.', 'RandomForestRegressor': 'False.'},
               'verbose': {'GradientBoostingClassifier': '0 — cisza.', 'HistGradientBoostingClassifier': '0 — cisza.', 'BaggingClassifier': '0 — cisza.', 'RandomForestRegressor': '0 — cisza.'},
               'n_jobs': {'BaggingClassifier': 'None — jeden rdzeń.', 'RandomForestRegressor': 'None — jeden rdzeń.'},
               'tol': {'GradientBoostingClassifier': '0.0001 — działa tylko z n_iter_no_change.', 'HistGradientBoostingClassifier': '1e-07 — działa tylko przy wczesnym zatrzymaniu.'},
               'scoring': {'HistGradientBoostingClassifier': '"loss" — wczesne zatrzymanie patrzy na stratę.'},
               'max_iter': {'HistGradientBoostingClassifier': '100 drzew (rund boostingu) — tu max_iter to liczba drzew, a nie kroków jak w LogisticRegression.'},
               'splitter': {'DecisionTreeRegressor': '"best" — najlepszy próg przy każdym pytaniu.'},
               }.items():
    _p2 = POZIOM2.setdefault(_m, {})
    _p2.setdefault('gdy_nie', {}).update(_t)
POZIOM2['scoring'] = POZIOM2.get('scoring') or {}
POZIOM2['scoring'].setdefault('krotko', 'czym mierzyć wynik (np. "accuracy", "f1", "roc_auc")')


# =====================================================================================================================
# 3W2 — czat 4 (14.11.2026): regresje liniowe (LinearRegression, Ridge, Lasso, ElasticNet), SGDClassifier, GaussianNB,
# MLPClassifier, KMeans, PCA. Nowe panele jednego parametru: alpha (Ridge / Lasso), loss (SGD), priors (GaussianNB),
# hidden_layer_sizes / activation / learning_rate_init (MLP), n_clusters (KMeans), n_components (PCA).
# =====================================================================================================================
_LIN_ATR_C = {
    'intercept_': 'wyraz wolny: wynik modelu, gdy wszystkie cechy = 0.',
    'n_features_in_': 'ile kolumn miało X przy fit (predict musi dostać tyle samo).',
    'feature_names_in_': 'nazwy kolumn — tylko gdy fit dostał tabelę DataFrame z nazwami.',
}
MODELE.update({
    'LinearRegression': dict(
        modul='sklearn.linear_model',
        haslo='metoda-ml-regresja-liniowa-baseline-api-1',
        wazne=['fit_intercept'],
        czasem={
            'positive': 'True = wszystkie wagi muszą być ≥ 0 (np. gdy wiesz, że każda cecha może cenę tylko podnosić).',
            'n_jobs': 'ile rdzeni procesora liczy naraz — tylko przy bardzo dużych danych z wieloma kolumnami y; wynik ten sam.',
        },
        rzadkie={'copy_X': 'False = model może nadpisać X w pamięci (oszczędza pamięć przy ogromnych danych)'},
        atr_wazne=['coef_'],
        atr_czasem=dict(_LIN_ATR_C),
        atr_rzadkie={'rank_': 'ile kolumn X jest naprawdę niezależnych (mniej niż kolumn = jakaś kolumna jest powtórzeniem innych)',
                     'singular_': 'liczby z rozkładu macierzy X (SVD) — przydatne tylko przy sprawdzaniu, czy kolumny się nie powtarzają'},
    ),
    'Ridge': dict(
        modul='sklearn.linear_model',
        haslo='metoda-ml-regularyzacja-1',
        wazne=['alpha'],
        czasem={
            'fit_intercept': 'True (domyślnie) = model liczy też wyraz wolny (intercept_).',
            'solver': 'sposób liczenia wag: "auto" (domyślnie) sam wybiera; "svd", "cholesky", "lsqr", "sag", "saga"… — wynik prawie ten sam, różni się szybkość. Inne nazwy niż w LogisticRegression.',
            'max_iter': 'najwięcej kroków dla solverów, które liczą krokami ("sag", "saga", "lsqr"); domyślnie None = solver sam decyduje.',
            'tol': 'kiedy solver uznaje, że już wystarczy (mniejsze = dokładniej, dłużej).',
            'positive': 'True = wszystkie wagi muszą być ≥ 0.',
            'random_state': 'ważne tylko dla solver="sag" / "saga" (losowa kolejność wierszy).',
        },
        bez_suwaka=['solver'],
        rzadkie={'copy_X': 'False = model może nadpisać X w pamięci'},
        atr_wazne=['coef_'],
        atr_czasem={**_LIN_ATR_C, 'n_iter_': 'ile kroków zrobił solver (tylko "sag", "saga", "lsqr"; przy innych None).'},
        atr_rzadkie={},
    ),
    'Lasso': dict(
        modul='sklearn.linear_model',
        haslo='metoda-ml-regularyzacja-2',
        wazne=['alpha'],
        czasem={
            'fit_intercept': 'True (domyślnie) = model liczy też wyraz wolny (intercept_).',
            'max_iter': 'najwięcej kroków nauki (domyślnie 1000); za mało → ConvergenceWarning, zwiększ np. do 10 000.',
            'tol': 'kiedy model uznaje, że już wystarczy (mniejsze = dokładniej, dłużej).',
            'warm_start': 'True = kolejne fit zaczyna od wag z poprzedniego (szybciej, gdy próbujesz po kolei kilka alpha).',
            'positive': 'True = wszystkie wagi muszą być ≥ 0.',
            'selection': '"cyclic" (domyślnie) = poprawia wagi po kolei; "random" = w losowej kolejności (bywa szybsze przy wielu cechach).',
            'random_state': 'ważne tylko przy selection="random".',
        },
        rzadkie={'precompute': 'True = liczy z góry macierz pomocniczą (szybciej przy wielu wierszach i małej liczbie cech)',
                 'copy_X': 'False = model może nadpisać X w pamięci'},
        atr_wazne=['coef_'],
        atr_czasem={**_LIN_ATR_C, 'n_iter_': 'ile kroków zajęło uczenie (gdy = max_iter, model nie skończył).'},
        atr_rzadkie={'dual_gap_': 'jak daleko model był od idealnego wyniku, gdy skończył (im bliżej 0, tym lepiej)',
                     'sparse_coef_': 'coef_ zapisane „oszczędnie” (tylko wagi różne od 0)'},
    ),
    'ElasticNet': dict(
        modul='sklearn.linear_model',
        haslo='metoda-ml-regularyzacja-3',
        wazne=['alpha', 'l1_ratio'],
        czasem={
            'fit_intercept': 'True (domyślnie) = model liczy też wyraz wolny (intercept_).',
            'max_iter': 'najwięcej kroków nauki (domyślnie 1000); za mało → ConvergenceWarning.',
            'tol': 'kiedy model uznaje, że już wystarczy.',
            'warm_start': 'True = kolejne fit zaczyna od wag z poprzedniego.',
            'positive': 'True = wszystkie wagi muszą być ≥ 0.',
            'selection': '"cyclic" (domyślnie) albo "random" — kolejność poprawiania wag.',
            'random_state': 'ważne tylko przy selection="random".',
        },
        rzadkie={'precompute': 'True = liczy z góry macierz pomocniczą', 'copy_X': 'False = model może nadpisać X w pamięci'},
        atr_wazne=['coef_'],
        atr_czasem={**_LIN_ATR_C, 'n_iter_': 'ile kroków zajęło uczenie (gdy = max_iter, model nie skończył).'},
        atr_rzadkie={'dual_gap_': 'jak daleko model był od idealnego wyniku, gdy skończył', 'sparse_coef_': 'coef_ zapisane „oszczędnie” (tylko wagi różne od 0)'},
    ),
    'SGDClassifier': dict(
        modul='sklearn.linear_model',
        haslo='metoda-ml-sgd-classifier',
        wazne=['loss', 'alpha', 'penalty'],
        czasem={
            'max_iter': 'najwięcej przejść przez dane (epok), domyślnie 1000; zwykle kończy dużo wcześniej (tol).',
            'tol': 'próg zatrzymania: gdy strata poprawia się mniej niż o tyle przez n_iter_no_change epok — koniec.',
            'learning_rate': 'jak zmienia się długość kroku: "optimal" (domyślnie, sama się zmniejsza), "constant" (stała = eta0), "invscaling", "adaptive". To NIE jest liczba jak w boostingu.',
            'eta0': 'długość kroku na start — używana przy learning_rate="constant", "invscaling", "adaptive" (przy "optimal" nic nie zmienia).',
            'early_stopping': 'True = odkłada część treningu (validation_fraction) i kończy, gdy wynik na niej przestaje rosnąć.',
            'validation_fraction': 'jaka część treningu idzie na sprawdzanie przy early_stopping=True (domyślnie 0.1).',
            'n_iter_no_change': 'ile epok bez poprawy czekać, zanim model skończy (domyślnie 5).',
            'l1_ratio': 'przy penalty="elasticnet": ile kary L1 w mieszance (domyślnie 0.15).',
            'fit_intercept': 'True (domyślnie) = model liczy też przesunięcie granicy (intercept_).',
            'class_weight': 'wagi klas — "balanced" = rzadka klasa liczy się mocniej.',
            'shuffle': 'True (domyślnie) = przed każdą epoką tasuje wiersze (lepiej się uczy).',
            'average': 'True = na koniec bierze średnią wag ze wszystkich kroków — wynik spokojniejszy, mniej zależny od ostatnich kroków.',
            'warm_start': 'True = kolejne fit zaczyna od wag z poprzedniego.',
            'random_state': 'ziarno losowania (tasowanie wierszy) — bez niego wynik zmienia się między uruchomieniami.',
            'n_jobs': 'ile rdzeni liczy naraz (przy 3+ klasach: osobny model na klasę).',
            'verbose': 'ile komunikatów wypisuje w czasie uczenia (0 = nic).',
        },
        bez_suwaka=['learning_rate'],
        rzadkie={'epsilon': 'szerokość „strefy bez kary” — tylko dla loss="huber" / "epsilon_insensitive"', 'power_t': 'jak szybko maleje krok przy learning_rate="invscaling"'},
        atr_wazne=['coef_', 'classes_'],
        atr_czasem={**_LIN_ATR_C, 'intercept_': 'przesunięcie granicy (wyraz wolny).', 'n_iter_': 'ile epok faktycznie zrobił (zwykle mniej niż max_iter).',
                    't_': 'ile pojedynczych kroków (poprawek wag) zrobił w sumie — epoki × wiersze.'},
        atr_rzadkie={'loss_function_': 'obiekt funkcji straty używanej w środku (wewnętrzny)'},
    ),
    'GaussianNB': dict(
        modul='sklearn.naive_bayes',
        haslo='metoda-ml-naive-bayes',
        wazne=['priors'],
        czasem={'var_smoothing': 'mała liczba dodawana do rozrzutu cech — chroni przed dzieleniem przez 0; prawie nigdy nie trzeba ruszać (czasem strojona w GridSearchCV).'},
        rzadkie={},
        atr_wazne=['classes_'],
        atr_czasem={'class_prior_': 'szanse klas na starcie — udziały klas w treningu albo podane priors.',
                    'theta_': 'średnia każdej cechy osobno w każdej klasie (wiersz = klasa, kolumna = cecha).',
                    'var_': 'rozrzut (wariancja) każdej cechy w każdej klasie.',
                    'class_count_': 'ile wierszy treningu miała każda klasa.',
                    'n_features_in_': 'ile kolumn miało X przy fit.',
                    'feature_names_in_': 'nazwy kolumn — tylko gdy fit dostał DataFrame.'},
        atr_rzadkie={'epsilon_': 'ile model dodał do rozrzutu (var_smoothing × największa wariancja)'},
    ),
    'MLPClassifier': dict(
        modul='sklearn.neural_network',
        haslo='metoda-ml-sieci-neuronowe-3',
        wazne=['hidden_layer_sizes', 'activation', 'alpha', 'learning_rate_init'],
        czasem={
            'max_iter': 'najwięcej epok (przejść przez dane), domyślnie 200; za mało → ConvergenceWarning.',
            'solver': 'sposób poprawiania wag: "adam" (domyślnie), "sgd", "lbfgs" (dobry dla małych danych) — inne niż w LogisticRegression.',
            'early_stopping': 'True = odkłada 10% treningu i kończy, gdy wynik na nim przestaje rosnąć.',
            'validation_fraction': 'jaka część treningu idzie na sprawdzanie przy early_stopping=True.',
            'n_iter_no_change': 'ile epok bez poprawy czekać, zanim sieć skończy (domyślnie 10).',
            'batch_size': 'na ilu wierszach naraz liczyć jedną poprawkę wag ("auto" = min(200, liczba wierszy)).',
            'learning_rate': 'tylko przy solver="sgd": czy krok jest stały ("constant") czy maleje ("invscaling", "adaptive"). Sam krok to learning_rate_init.',
            'momentum': 'tylko przy solver="sgd": „rozpęd” — krok bierze pod uwagę poprzednie kroki.',
            'shuffle': 'True (domyślnie) = przed każdą epoką tasuje wiersze.',
            'random_state': 'ziarno losowania wag na starcie — bez niego każde uruchomienie daje inną sieć.',
            'tol': 'próg zatrzymania: poprawa mniejsza niż tyle przez n_iter_no_change epok = koniec.',
            'warm_start': 'True = kolejne fit uczy dalej tę samą sieć, zamiast zaczynać od nowa.',
            'verbose': 'True = wypisuje stratę po każdej epoce.',
        },
        bez_suwaka=['solver', 'learning_rate'],
        rzadkie={'power_t': 'jak szybko maleje krok przy learning_rate="invscaling"', 'nesterovs_momentum': 'wariant rozpędu (tylko solver="sgd")',
                 'beta_1': 'Adam: jak mocno pamięta poprzednie kierunki (0.9)', 'beta_2': 'Adam: jak mocno pamięta poprzednie wielkości kroków (0.999)',
                 'epsilon': 'Adam: malutka liczba chroniąca przed dzieleniem przez 0', 'max_fun': 'tylko solver="lbfgs": najwięcej wywołań funkcji straty'},
        atr_wazne=['classes_', 'loss_curve_'],
        atr_czasem={'n_iter_': 'ile epok zrobiła sieć (gdy = max_iter, nie skończyła).',
                    'coefs_': 'wagi sieci: lista macierzy, jedna na każde przejście między warstwami.',
                    'intercepts_': 'wyrazy wolne (bias) każdej warstwy.',
                    'loss_': 'strata na końcu nauki (ostatnia liczba z loss_curve_).',
                    'best_loss_': 'najniższa strata w czasie nauki (None przy early_stopping=True).',
                    'validation_scores_': 'wynik na odłożonej części po każdej epoce (tylko early_stopping=True).',
                    'best_validation_score_': 'najlepszy z validation_scores_ (tylko early_stopping=True).',
                    'n_features_in_': 'ile kolumn miało X przy fit.',
                    'feature_names_in_': 'nazwy kolumn — tylko gdy fit dostał DataFrame.'},
        atr_rzadkie={'n_layers_': 'ile warstw razem z wejściem i wyjściem (1 ukryta → 3)', 'n_outputs_': 'ile neuronów ma wyjście (2 klasy → 1, 3 klasy → 3)',
                     'out_activation_': 'aktywacja wyjścia dobrana przez sklearn ("logistic" przy 2 klasach, "softmax" przy 3+)', 't_': 'ile wierszy przeszło przez sieć w sumie'},
    ),
    'KMeans': dict(
        modul='sklearn.cluster',
        haslo='metoda-ml-kmeans-klaster-nie-jest-klasa-api-1',
        wazne=['n_clusters'],
        czasem={
            'n_init': 'ile razy zacząć od innych środków i zostawić najlepszy wynik ("auto" w sklearn 1.4 = 1 raz przy init="k-means++").',
            'init': 'jak wybrać środki na start: "k-means++" (domyślnie, sprytnie rozrzucone), "random" (losowe punkty) albo własna tablica środków.',
            'random_state': 'ziarno losowania środków na start — bez niego grupy mogą wyjść trochę inne przy każdym uruchomieniu.',
            'max_iter': 'najwięcej rund „przypisz punkty → przesuń środki” (domyślnie 300; zwykle kończy po kilku).',
            'tol': 'kiedy uznać, że środki już prawie się nie ruszają = koniec.',
            'algorithm': 'sposób liczenia: "lloyd" (domyślnie) albo "elkan" (szybszy przy wyraźnych grupach) — wynik ten sam. Inne znaczenie niż w kNN.',
            'verbose': 'ile komunikatów wypisuje w czasie uczenia (0 = nic).',
        },
        bez_suwaka=['max_iter'],
        rzadkie={'copy_x': 'False = model może na chwilę zmienić X w pamięci (oszczędność pamięci)'},
        atr_wazne=['labels_', 'cluster_centers_', 'inertia_'],
        atr_czasem={'n_iter_': 'ile rund „przypisz → przesuń” zrobił model.', 'n_features_in_': 'ile kolumn miało X przy fit.',
                    'feature_names_in_': 'nazwy kolumn — tylko gdy fit dostał DataFrame.'},
        atr_rzadkie={},
    ),
    'PCA': dict(
        modul='sklearn.decomposition',
        haslo='metoda-ml-kmeans-klaster-nie-jest-klasa-api-2',
        wazne=['n_components'],
        czasem={
            'whiten': 'True = nowe osie dodatkowo wyrównane do tej samej skali (rozrzut 1) — czasem pomaga modelom, które liczą odległości.',
            'svd_solver': 'sposób liczenia: "auto" (domyślnie) sam wybiera; "randomized" szybszy przy dużych danych i małym n_components.',
            'random_state': 'ważne tylko przy svd_solver="randomized" / "arpack".',
        },
        rzadkie={'copy': 'False = może nadpisać X w pamięci', 'tol': 'dokładność dla svd_solver="arpack"',
                 'iterated_power': 'liczba kroków dla svd_solver="randomized"', 'n_oversamples': 'zapas kolumn dla svd_solver="randomized"',
                 'power_iteration_normalizer': 'sposób normalizacji dla svd_solver="randomized"'},
        atr_wazne=['explained_variance_ratio_'],
        atr_czasem={'components_': 'nowe osie zapisane jako mieszanka starych cech (wiersz = oś, kolumna = waga starej cechy).',
                    'explained_variance_': 'ile rozrzutu niesie każda nowa oś (w liczbach, nie w procentach).',
                    'n_components_': 'ile osi zostało — przydatne przy n_components=0.95.',
                    'mean_': 'średnie cech z treningu (PCA odejmuje je przed liczeniem).',
                    'singular_values_': 'liczby z rozkładu SVD dla każdej osi (pod spodem).',
                    'n_features_in_': 'ile kolumn miało X przy fit.', 'feature_names_in_': 'nazwy kolumn — tylko gdy fit dostał DataFrame.'},
        atr_rzadkie={'n_samples_': 'ile wierszy miało X przy fit', 'noise_variance_': 'szacowany „szum” w pominiętych osiach'},
    ),
})

# --- dane wspólne paneli 3W2 czat 4 ---
_REG = '''from sklearn.datasets import make_regression
from sklearn.linear_model import Lasso, Ridge
from sklearn.model_selection import train_test_split

# 1. Dane: 60 wierszy, 8 cech — tylko 3 cechy naprawdę wpływają na wynik
X, y = make_regression(
    n_samples=60,
    n_features=8,
    n_informative=3,
    noise=15,
    random_state=0,
)

# 2. Podział na trening i test
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=0
)
'''
_RAK = '''from sklearn.datasets import load_breast_cancer
from sklearn.linear_model import SGDClassifier
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

# 1. Dane: 569 badań, 30 cech; odpowiedź 0 = złośliwy, 1 = łagodny
X, y = load_breast_cancer(return_X_y=True)

# 2. Podział na trening i test
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=0
)
'''
_KOLORY8 = "['#a8442f', '#23506d', '#4f7a5c', '#c9a15a', '#7b4b94', '#2d8a8a', '#b8607e', '#6b6558']"

POZIOM2.update({
    # ---------------- alpha (Ridge / Lasso / ElasticNet; SGD, MLP) ----------------
    'alpha': dict(
        krotko='siła hamulca (regularyzacji): im większe alpha, tym mniejsze wagi — model mniej „goni” dane treningowe',
        gdy_nie={'Ridge': '1.0 — lekki hamulec. Na danych z panelu prawie jak bez hamulca (R² test 0.984); przy wielu podobnych cechach warto sprawdzić 0.1–100 w RidgeCV.',
                 'Lasso': '1.0 — tu jeszcze żadna waga nie spada do 0; przy alpha=10 Lasso zeruje 5 z 8 cech (R² test 0.972). Za duże alpha (100) zeruje wszystko.',
                 'ElasticNet': '1.0 — razem z l1_ratio=0.5 (pół kary L1, pół L2). ElasticNet przy tym samym alpha hamuje mocniej niż Ridge.',
                 'SGDClassifier': '0.0001 — bardzo lekki hamulec. Przy małych danych często pomaga 0.001–0.01 (na danych z panelu loss: 0.01 → test 0.971).',
                 'MLPClassifier': '0.0001 — bardzo lekki hamulec na wagi sieci. Większe (0.01–1) pomaga, gdy sieć uczy się na pamięć.'},
        tez_w=[('ElasticNet', 'tak samo — razem z l1_ratio (mieszanka L1 i L2)'),
               ('RidgeCV / LassoCV', 'zamiast jednej liczby lista alphas — model sam wybiera najlepszą'),
               ('SGDClassifier, SGDRegressor', 'ta sama idea, ale skala inna: tu typowo 0.0001–0.1'),
               ('MLPClassifier, MLPRegressor', 'ta sama idea: kara L2 na wagi sieci'),
               ('LogisticRegression', 'tak samo od sklearn 1.10 (alpha = 1 / dawne C; alpha=0 = bez kary)'),
               ('SVC, LinearSVC', 'odwrotnie: hamulec to C — większe C = SŁABSZY hamulec (C ≈ 1 / alpha)'),
               ('wykresy (plot, scatter, hist)', 'INNE znaczenie: przezroczystość (0 = niewidoczne, 1 = pełny kolor)')],
        sterowanie_tytul='🎛 Przełącznik: alpha w Ridge albo Lasso (wagi 8 cech i R² na teście)',
        sterowanie=dict(
            szablon=_REG + '''
# 3. Model z hamulcem (przełącznik: Ridge albo Lasso)
model = {M}(
    alpha={A},
)
model.fit(X_train, y_train)

# 4. Wagi cech i wynik na teście (R²)
print("Wagi:", model.coef_.round(1))
print("Wag równych 0:", (model.coef_ == 0).sum())
print(f"R² test: {model.score(X_test, y_test):.3f}")''',
            kontrolki=[dict(param='M', typ='przelacznik', etykieta='model', opcje=[['Ridge (L2)', 'Ridge'], ['Lasso (L1)', 'Lasso']], wartosc='Ridge'),
                       dict(param='A', typ='przelacznik', etykieta='alpha',
                            opcje=[['0.01', '0.01'], ['0.1', '0.1'], ['1.0 (domyślnie)', '1.0'], ['10', '10'], ['100', '100']], wartosc='1.0')],
            rysunek='slupki',
            dane='''_w = model.coef_
_zm = {'Ridge': 'Ridge zmniejsza wszystkie wagi, ale żadnej nie ustawia na 0.', 'Lasso': 'Lasso zmniejsza wagi, a niepotrzebne ustawia dokładnie na 0 — samo wybiera cechy.'}
_za = {0.01: 'alpha=0.01: prawie bez hamulca — wagi jak w zwykłej LinearRegression.', 0.1: 'alpha=0.1: hamulec bardzo słaby.',
       1.0: 'alpha=1.0 (domyślnie): lekki hamulec.', 10: 'alpha=10: mocny hamulec.', 100: 'alpha=100: bardzo mocny hamulec — model prawie przestaje słuchać danych.'}
_r2 = model.score(X_test, y_test); _z = int((_w == 0).sum())
_rys = {'slupki': [['cecha ' + str(_i + 1), float(_w[_i]), '#4a7a96' if _i in (0, 2, 5) else None] for _i in range(len(_w))],
        'opis': '<p>Każdy słupek to waga jednej cechy (wysokość = jak mocno cecha wpływa na wynik; liczba nad słupkiem ze znakiem). Niebieskie = 3 cechy, które naprawdę wpływają na wynik; złote = szum.</p><p><b>Wybrane — {M}, ' + _za[{A}] + '</b> ' + _zm['{M}'] + ' Wag równych 0: <b>' + str(_z) + '</b> z 8, R² na teście <b>' + format(_r2, '.3f') + '</b> (−0.0 to też zero).</p>',
        'porownaj': {'R² test': round(_r2, 3), 'wag równych 0': _z}}''',
            pulapki=[dict(etykieta='Lasso, alpha=100 — wszystko zero', ustaw={'M': 'Lasso', 'A': '100'}, uwaga='Hamulec tak mocny, że Lasso wyzerowało WSZYSTKIE 8 wag: model zawsze odpowiada średnią z treningu, R² na teście −0.070 (gorzej niż sama średnia). Przy alpha=10 zostają tylko 3 prawdziwe cechy i R² 0.972 — alpha dobieraj w LassoCV.'),
                     dict(etykieta='Ridge, alpha=100 — nic nie zeruje', ustaw={'A': '100'}, uwaga='Ridge zmniejszył wszystkie wagi (prawdziwe z ok. 75–92 do ok. 21–28), ale żadna nie jest 0 — szum dalej ma swoje małe wagi. R² na teście spada 0.984 → 0.429. Ridge nie wybiera cech, tylko je „ścisza”.')],
        ),
    ),
    # ---------------- loss (SGDClassifier) ----------------
    'loss': dict(
        krotko='jaki błąd model zmniejsza w czasie nauki — od tego zależy, jakim modelem SGD naprawdę jest',
        gdy_nie={'SGDClassifier': '"hinge" — SGD uczy się jak liniowy SVM: dobra granica, ale bez szans (predict_proba nie działa). Szanse dają "log_loss" (jak regresja logistyczna) i "modified_huber".',
                 'GradientBoostingClassifier': '"log_loss" — zwykła klasyfikacja z szansami.',
                 'HistGradientBoostingClassifier': '"log_loss" — zwykła klasyfikacja z szansami.'},
        tez_w=[('SGDRegressor', 'tak samo, inne nazwy: "squared_error" (domyślnie), "huber", "epsilon_insensitive"'),
               ('GradientBoostingClassifier, HistGradientBoostingClassifier', 'INNE znaczenie: rodzaj błędu, który poprawiają kolejne drzewa ("log_loss", "exponential")'),
               ('Keras compile(loss=…)', 'INNE miejsce: funkcja straty sieci, np. "binary_crossentropy"')],
        sterowanie_tytul='🎛 Przełącznik: zmieniasz loss w SGDClassifier (dane: badania piersi, 30 cech)',
        sterowanie=dict(
            szablon=_RAK + '''
# 3. Skalowanie (przełącznik „skalowanie”: nie = wiersze zakomentowane)
{S}skaler = StandardScaler()
{S}X_train = skaler.fit_transform(X_train)
{S}X_test = skaler.transform(X_test)

# 4. Model i uczenie
model = SGDClassifier(
    loss={L},
    random_state=0,
)
model.fit(X_train, y_train)
print(f"Test: {model.score(X_test, y_test):.3f}")

# 5. Szanse dla 2 pierwszych pacjentów (przełącznik „szanse”)
{P}print(model.predict_proba(X_test[:2]).round(2))''',
            kontrolki=[dict(param='L', typ='przelacznik', etykieta='loss',
                            opcje=[['"hinge" (domyślnie)', '"hinge"'], ['"log_loss"', '"log_loss"'], ['"modified_huber"', '"modified_huber"'], ['"perceptron"', '"perceptron"']], wartosc='"hinge"'),
                       dict(param='P', typ='przelacznik', etykieta='szanse (predict_proba)', opcje=[['nie wołaj', '# '], ['wołaj', '']], wartosc='# '),
                       dict(param='S', typ='przelacznik', etykieta='skalowanie', opcje=[['tak', ''], ['nie', '# ']], wartosc='')],
            rysunek='slupki',
            dane='''_b = []
for _l in ["hinge", "log_loss", "modified_huber", "perceptron"]:
    _s = SGDClassifier(loss=_l, random_state=0).fit(X_train, y_train).score(X_test, y_test)
    _b.append([_l, _s, '#a8442f' if _l == {L} else None])
_zd = {"hinge": '"hinge" (domyślnie): uczy się jak liniowy SVM — sama granica, bez szans (predict_proba nie działa).',
       "log_loss": '"log_loss": uczy się jak regresja logistyczna — ma szanse (predict_proba).',
       "modified_huber": '"modified_huber": mieszanka — mniej czuła na pojedyncze dziwne punkty, ma (zgrubne) szanse.',
       "perceptron": '"perceptron": najprostszy — poprawia wagi tylko przy pomyłce; bez szans.'}
_t = model.score(X_test, y_test)
_rys = {'slupki': _b, 'opis': '<p>Każdy słupek to wynik na teście dla jednej wartości loss (czerwony = wybrana). Na tych danych wszystkie dają podobny wynik — loss zmienia głównie to, CZYM jest model (SVM / regresja logistyczna) i czy ma szanse.</p><p><b>Wybrane — ' + _zd[{L}] + '</b> Test ' + format(_t, '.3f') + ('' if '{S}' == '' else ' — <b>bez skalowania</b>') + '.</p>',
        'porownaj': {'test': round(_t, 3)}}''',
            pulapki=[dict(etykieta='"hinge" + predict_proba', ustaw={'P': ''}, blad='AttributeError', uwaga='Przy domyślnym loss="hinge" model nie liczy szans: AttributeError „probability estimates are not available for loss=\'hinge\'”. Szanse dają tylko "log_loss" i "modified_huber" — przełącz loss i spróbuj jeszcze raz.'),
                     dict(etykieta='bez skalowania', ustaw={'S': '# '}, uwaga='Bez StandardScaler test spada 0.942 → 0.626. Cechy mają bardzo różne skale (np. pole guza w setkach, gładkość w setnych częściach) — SGD robi kroki tej samej długości dla każdej wagi i „gubi się”. Przy SGD skalowanie jest obowiązkowe.')],
        ),
    ),
    # ---------------- priors (GaussianNB) ----------------
    'priors': dict(
        krotko='szanse klas „na starcie”, zanim model spojrzy na cechy (domyślnie: udziały klas w treningu)',
        gdy_nie={'GaussianNB': 'None — model bierze udziały klas z treningu (w panelu 0.47 / 0.53). Zwykle dobrze; zmieniasz, gdy w prawdziwym świecie klasy występują w innych proporcjach niż w danych.'},
        tez_w=[('MultinomialNB, BernoulliNB', 'ta sama idea pod nazwą class_prior'),
               ('LogisticRegression, drzewa, SVC', 'podobny efekt daje class_weight (waga klasy w czasie nauki)')],
        sterowanie_tytul='🎛 Przełącznik: zmieniasz tylko priors (GaussianNB; reszta bez zmian)',
        sterowanie=dict(
            szablon=_dane('from sklearn.metrics import recall_score', 'from sklearn.naive_bayes import GaussianNB') + '''
# 3. Model i uczenie
model = GaussianNB(
    priors={P},
)
model.fit(X_train, y_train)

# 4. Wynik: trafność i jaką część klasy 1 model znalazł (recall)
y_pred = model.predict(X_test)
print("Szanse na starcie:", model.class_prior_.round(2))
print(f"Trafność:       {model.score(X_test, y_test):.3f}")
print(f"Recall klasy 1: {recall_score(y_test, y_pred):.3f}")''',
            kontrolki=[dict(param='P', typ='przelacznik', etykieta='priors',
                            opcje=[['None (domyślnie)', 'None'], ['[0.5, 0.5]', '[0.5, 0.5]'], ['[0.9, 0.1]', '[0.9, 0.1]'], ['[0.1, 0.9]', '[0.1, 0.9]']], wartosc='None')],
            rysunek='slupki',
            dane='''_p = model.predict(X_test)
_a = model.score(X_test, y_test); _r = recall_score(y_test, _p)
_zd = {'None': 'None: szanse na starcie = udziały klas w treningu (0.47 / 0.53).', '[0.5, 0.5]': '[0.5, 0.5]: obie klasy tak samo prawdopodobne — prawie to samo co domyślnie.',
       '[0.9, 0.1]': '[0.9, 0.1]: model „z góry” wierzy, że klasa 1 jest rzadka — wybiera ją tylko przy mocnych dowodach.',
       '[0.1, 0.9]': '[0.1, 0.9]: model „z góry” wierzy, że prawie wszystko to klasa 1.'}
_rys = {'slupki': [['trafność', _a], ['recall klasy 1', _r, '#a8442f']],
        'opis': '<p>Trafność = ile wszystkich odpowiedzi dobrych. Recall klasy 1 = jaką część prawdziwych „1” model znalazł.</p><p><b>Wybrane — ' + _zd[str({P})] + '</b> Trafność ' + format(_a, '.3f') + ', recall klasy 1 ' + format(_r, '.3f') + '.</p>',
        'porownaj': {'trafność': round(_a, 3), 'recall klasy 1': round(_r, 3)}}''',
            pulapki=[dict(etykieta='[0.9, 0.1] — klasa 1 „rzadka”', ustaw={'P': '[0.9, 0.1]'}, uwaga='Recall klasy 1 spada 0.517 → 0.207: model znajduje już tylko co piątą „1”, bo z góry zakłada, że jest rzadka. Trafność spada mniej (0.650 → 0.608) — dlatego przy zmianie priors patrz na recall, nie tylko na trafność.'),
                     dict(etykieta='[0.1, 0.9] — recall 1.000', ustaw={'P': '[0.1, 0.9]'}, uwaga='Recall 1.000 wygląda świetnie, ale trafność spada do 0.567: model prawie wszystkim daje klasę 1. Pełny recall łatwo „kupić” — wystarczy zawsze mówić „1”.')],
        ),
    ),
})
POZIOM2['loss']['tez_w'].insert(2, ('GradientBoostingRegressor', 'INNE znaczenie: "squared_error" (domyślnie), "absolute_error", "huber", "quantile"'))
# loss w boostingu znaczy co innego niż w panelu SGD → wiersz bez 🎛 (nad panelem ostrzeżenie „Przełącznik niżej pokazuje loss w SGDClassifier”)
for _m in ('GradientBoostingClassifier', 'HistGradientBoostingClassifier'):
    MODELE[_m].setdefault('bez_suwaka', []).append('loss')


def _mlp_szablon(param, wartosc, iteracje='1000', komentarz='max_iter=1000, żeby sieć zdążyła się nauczyć'):
    return _ksiezyce('from sklearn.neural_network import MLPClassifier') + f'''
# 3. Sieć i uczenie ({komentarz})
model = MLPClassifier(
    {param}={wartosc},
    max_iter={iteracje},
    random_state=0,
)
model.fit(X_train, y_train)

# 4. Wynik: trening, test i ile epok trwała nauka
train_score = model.score(X_train, y_train)
test_score = model.score(X_test, y_test)
print(f"Trening: {{train_score:.3f}}")
print(f"Test:    {{test_score:.3f}}")
print("Epok:", model.n_iter_)'''


_PCA = '''from sklearn.datasets import load_wine
from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler

# 1. Dane: 178 win, 13 cech (alkohol, kwasowość, kolor…)
X, y = load_wine(return_X_y=True)

# 2. Skalowanie — PCA porównuje rozrzut cech, więc muszą mieć tę samą skalę
X = StandardScaler().fit_transform(X)

# 3. PCA i uczenie
pca = PCA(
    n_components={N},
)
X_nowe = pca.fit_transform(X)

# 4. Wynik: ile osi zostało i ile informacji niesie każda
print("Kształt po PCA:", X_nowe.shape)
print("Udział informacji:", pca.explained_variance_ratio_.round(3))
print(f"Razem: {pca.explained_variance_ratio_.sum():.3f}")'''

_KM = '''import numpy as np
from sklearn.cluster import KMeans
from sklearn.datasets import make_blobs

# 1. Dane: 200 punktów w 4 skupiskach (model NIE zna tej liczby, nie ma też y)
X, _ = make_blobs(
    n_samples=200,
    centers=4,
    random_state=0,
)

# 2. Model i uczenie — szuka grup sam
model = KMeans(
    n_clusters={K},
    n_init="auto",
    random_state=0,
)
model.fit(X)

# 3. Wynik: ile punktów w każdej grupie i inertia_
print("Punktów w grupach:", np.bincount(model.labels_))
print(f"inertia_: {model.inertia_:.1f}")'''

POZIOM2.update({
    # ---------------- MLP ----------------
    'hidden_layer_sizes': dict(
        krotko='budowa sieci: ile warstw ukrytych i ile neuronów w każdej, np. (100,) = 1 warstwa po 100, (50, 50) = 2 warstwy po 50',
        gdy_nie={'MLPClassifier': '(100,) — jedna warstwa ukryta ze 100 neuronami. Dla małych tabel zwykle wystarczy; więcej warstw = dłuższa nauka i łatwiej o naukę na pamięć.'},
        tez_w=[('MLPRegressor', 'tak samo'), ('Keras', 'ta sama idea: każda warstwa to osobne keras.layers.Dense(liczba_neuronów)'),
               ('PyTorch', 'ta sama idea: nn.Linear(wejście, wyjście) dla każdej warstwy')],
        sterowanie_tytul='🎛 Przełącznik: zmieniasz tylko hidden_layer_sizes (MLPClassifier na „księżycach”)',
        sterowanie=dict(
            szablon=_mlp_szablon('hidden_layer_sizes', '{H}'),
            kontrolki=[dict(param='H', typ='przelacznik', etykieta='hidden_layer_sizes',
                            opcje=[['(2,)', '(2,)'], ['(5,)', '(5,)'], ['(20,)', '(20,)'], ['(100,) (domyślnie)', '(100,)'], ['(50, 50)', '(50, 50)']], wartosc='(100,)')],
            rysunek='krzywa',
            dane=_GRANICA + '''_zd = {(2,): '(2,): 2 neurony — za mało, by wygiąć granicę w kształt księżyców.', (5,): '(5,): 5 neuronów — granica lekko wygięta.',
       (20,): '(20,): 20 neuronów — granica wygina się, ale sieć utknęła na słabszym wyniku.', (100,): '(100,) (domyślnie): granica dobrze łapie oba księżyce.',
       (50, 50): '(50, 50): 2 warstwy po 50 — najlepszy test, ale nauka trwa najdłużej.'}
_rys = {'punkty': _pk, 'opis': '<p><b>Wybrane — ' + _zd[{H}] + '</b> Trening ' + format(_tr, '.3f') + ', test ' + format(_te, '.3f') + ', epok ' + str(model.n_iter_) + '.</p>' + ''' + repr(_GRANICA_OPIS) + ''',
        'porownaj': {'trening': round(_tr, 3), 'test': round(_te, 3), 'epok': model.n_iter_}}''',
            pulapki=[dict(etykieta='(2,) — za mała sieć', ustaw={'H': '(2,)'}, uwaga='Dwa neurony to prawie prosta granica: trening 0.814, test 0.833 (przy (100,): 0.921 i 0.950). Za mała sieć nie umie złapać kształtu danych — to niedouczenie, nie pech.'),
                     dict(etykieta='(5,) gorzej niż (2,)', ustaw={'H': '(5,)'}, uwaga='Więcej neuronów, a test GORSZY (0.783 zamiast 0.833): małe sieci łatwo utykają na słabym wyniku zależnie od losowych wag na starcie. Zmień random_state, a wynik będzie inny — rozmiar sieci sprawdzaj na kilku seedach albo w GridSearchCV.')],
        ),
    ),
    'activation': dict(
        krotko='funkcja „zginająca” sygnał w neuronach warstw ukrytych — bez niej sieć umie tylko prostą granicę',
        gdy_nie={'MLPClassifier': '"relu" — najczęstszy wybór: szybki i działa dobrze. Wyjście sieci sklearn dobiera sam (sigmoida / softmax — out_activation_).'},
        tez_w=[('MLPRegressor', 'tak samo'), ('Keras Dense(…, activation=…)', 'ta sama idea, ale domyślnie None (bez zginania!) — trzeba wpisać "relu"'),
               ('PyTorch', 'ta sama idea jako osobna warstwa: nn.ReLU(), nn.Tanh(), nn.Sigmoid()')],
        sterowanie_tytul='🎛 Przełącznik: zmieniasz tylko activation (MLPClassifier, 100 neuronów, na „księżycach”)',
        sterowanie=dict(
            szablon=_mlp_szablon('activation', '{A}'),
            kontrolki=[dict(param='A', typ='przelacznik', etykieta='activation',
                            opcje=[['"relu" (domyślnie)', '"relu"'], ['"tanh"', '"tanh"'], ['"logistic"', '"logistic"'], ['"identity"', '"identity"']], wartosc='"relu"')],
            rysunek='krzywa',
            dane=_GRANICA + '''_zd = {"relu": '"relu" (domyślnie): granica wygięta w kształt księżyców.', "tanh": '"tanh": tu sieć skończyła wcześnie na słabszej, łagodniejszej granicy.',
       "logistic": '"logistic" (sigmoida): uczy się wolniej, granica łagodna.', "identity": '"identity": bez zginania — cała sieć to jedna prosta granica.'}
_rys = {'punkty': _pk, 'opis': '<p><b>Wybrane — ' + _zd[{A}] + '</b> Trening ' + format(_tr, '.3f') + ', test ' + format(_te, '.3f') + ', epok ' + str(model.n_iter_) + '.</p>' + ''' + repr(_GRANICA_OPIS) + ''',
        'porownaj': {'trening': round(_tr, 3), 'test': round(_te, 3), 'epok': model.n_iter_}}''',
            pulapki=[dict(etykieta='"identity" — prosta granica', ustaw={'A': '"identity"'}, uwaga='Bez funkcji zginającej 100 neuronów daje to samo co regresja logistyczna: granica jest prostą linią (trening 0.821, test 0.850 zamiast 0.921 i 0.950). Dlatego aktywacja w warstwach ukrytych jest obowiązkowa.'),
                     dict(etykieta='"logistic" — wolniej i słabiej', ustaw={'A': '"logistic"'}, uwaga='Sigmoida w warstwach ukrytych uczy się wolniej (418 epok) i kończy słabiej: test 0.833. Dziś w warstwach ukrytych prawie zawsze "relu"; sigmoida zostaje na wyjściu (dla 2 klas).')],
        ),
    ),
    'learning_rate_init': dict(
        krotko='jak duży krok robi sieć przy poprawianiu wag (Adam / SGD): za mały = nauka wolna, za duży = strata skacze',
        gdy_nie={'MLPClassifier': '0.001 — bezpieczny start dla solver="adam". Na danych z panelu po 200 epokach strata 0.362 i jeszcze spada; 0.01 dochodzi do 0.217.'},
        tez_w=[('MLPRegressor', 'tak samo'), ('Keras', 'ta sama idea: keras.optimizers.Adam(learning_rate=0.001)'),
               ('PyTorch', 'ta sama idea: torch.optim.Adam(model.parameters(), lr=0.001)'),
               ('SGDClassifier', 'podobnie: eta0 (krok na start, przy learning_rate="constant")'),
               ('GradientBoostingClassifier', 'INNE znaczenie: learning_rate = jak mocno każde drzewo poprawia poprzednie')],
        sterowanie_tytul='🎛 Przełącznik: zmieniasz tylko learning_rate_init (MLPClassifier, 200 epok — domyślnie)',
        sterowanie=dict(
            szablon=_mlp_szablon('learning_rate_init', '{L}', '200', 'max_iter=200 — domyślnie'),
            kontrolki=[dict(param='L', typ='przelacznik', etykieta='learning_rate_init',
                            opcje=[['0.0001', '0.0001'], ['0.001 (domyślnie)', '0.001'], ['0.01', '0.01'], ['0.1', '0.1'], ['1.0', '1.0']], wartosc='0.001')],
            rysunek='krzywa',
            dane='''_lc = [[_i + 1, min(float(_v), 2.0)] for _i, _v in enumerate(model.loss_curve_)]
_gora = max(model.loss_curve_)
_zd = {0.0001: 'learning_rate_init=0.0001: malutkie kroki — po 200 epokach strata dalej wysoka.', 0.001: 'learning_rate_init=0.001 (domyślnie): strata spada spokojnie, po 200 epokach jeszcze nie skończyła.',
       0.01: 'learning_rate_init=0.01: strata spada szybko i nisko.', 0.1: 'learning_rate_init=0.1: bardzo szybko na dół, sieć kończy przed limitem epok.',
       1.0: 'learning_rate_init=1.0: krok za duży — strata skacze w górę i w dół.'}
_rys = {'linie': [{'xy': _lc, 'kolor': '#a8442f', 'etykieta': 'strata (loss_curve_)'}], 'zakres_y': [0, 2.0 if _gora > 0.8 else 0.8],
        'opis': '<p>Oś pozioma: epoka (przejście przez dane). Oś pionowa: strata na treningu (loss_curve_) — im niżej, tym lepiej.</p><p><b>Wybrane — ' + _zd[{L}] + '</b> Strata na końcu ' + format(model.loss_curve_[-1], '.3f') + ', test ' + format(model.score(X_test, y_test), '.3f') + ', epok ' + str(model.n_iter_) + '.' + (' Najwyżej strata doszła do ' + format(_gora, '.2f') + ' (na wykresie ucięte na 2.0).' if _gora > 2.0 else '') + '</p>',
        'porownaj': {'strata na końcu': round(float(model.loss_curve_[-1]), 3), 'test': round(model.score(X_test, y_test), 3)}}''',
            pulapki=[dict(etykieta='0.0001 — za mały krok', ustaw={'L': '0.0001'}, uwaga='Po 200 epokach strata dalej 0.595 (przy 0.001: 0.362), trening tylko 0.757. Sieć nie skończyła nauki — sklearn wypisze ConvergenceWarning. Za mały krok wygląda jak „model słaby”, a to tylko za krótka nauka.'),
                     dict(etykieta='1.0 — za duży krok', ustaw={'L': '1.0'}, uwaga='Strata nie spada gładko, tylko skacze: już w 3. epoce rośnie z 0.69 do 20.75, a w czasie nauki aż 53 razy idzie w górę zamiast w dół — sieć „przeskakuje” najlepsze wagi. Tu na końcu i tak wyszło dobrze (test 0.950), ale na większych danych za duży krok często kończy się stratą, która w ogóle nie spada.')],
        ),
    ),
    # ---------------- KMeans ----------------
    'n_clusters': dict(
        krotko='na ile grup KMeans ma podzielić dane — model sam tej liczby nie zgadnie',
        gdy_nie={'KMeans': '8 — liczba „z sufitu”: KMeans ZAWSZE zrobi 8 grup, nawet gdy w danych są 4. Liczbę grup dobierasz sam (wykres łokcia z inertia_, silhouette_score).'},
        tez_w=[('MiniBatchKMeans, AgglomerativeClustering, SpectralClustering', 'tak samo'),
               ('GaussianMixture', 'ta sama idea pod nazwą n_components'),
               ('DBSCAN', 'NIE ma tego parametru — liczbę grup znajduje sam (z eps, min_samples)')],
        sterowanie_tytul='🎛 Przełącznik: zmieniasz tylko n_clusters (KMeans, 200 punktów w 4 skupiskach)',
        sterowanie=dict(
            szablon=_KM,
            kontrolki=[dict(param='K', typ='przelacznik', etykieta='n_clusters',
                            opcje=[['2', '2'], ['3', '3'], ['4', '4'], ['5', '5'], ['6', '6'], ['8 (domyślnie)', '8']], wartosc='8')],
            rysunek='krzywa',
            dane='_kol = ' + _KOLORY8 + '''
_pk = [[float(_a), float(_b), _kol[_c]] for (_a, _b), _c in zip(X, model.labels_)]
_pk += [[float(_a), float(_b), '#1b1f2a'] for _a, _b in model.cluster_centers_]
_in = {_k: KMeans(n_clusters=_k, n_init="auto", random_state=0).fit(X).inertia_ for _k in (2, 3, 4, 5, 6, 8)}
_zd = {2: '2 grupy: po dwa prawdziwe skupiska sklejone w jedno.', 3: '3 grupy: dwa skupiska nadal sklejone.', 4: '4 grupy: tyle, ile naprawdę jest w danych.',
       5: '5 grup: jedno prawdziwe skupisko pocięte na dwa.', 6: '6 grup: dwa skupiska pocięte.', 8: '8 grup (domyślnie): każde prawdziwe skupisko pocięte na kawałki.'}
_rys = {'punkty': _pk, 'opis': '<p>Kolor = numer grupy (labels_), czarne kropki = środki grup (cluster_centers_).</p><p><b>Wybrane — ' + _zd[{K}] + '</b> inertia_ = ' + format(model.inertia_, '.1f') + '.</p><p>inertia_ dla kolejnych liczb grup: ' + ', '.join(str(_k) + ' → ' + format(_v, '.0f') for _k, _v in _in.items()) + '. Do 4 spada mocno, potem już powoli — to „łokieć”.</p>',
        'porownaj': {'inertia_': round(model.inertia_, 1)}}''',
            pulapki=[dict(etykieta='8 grup (domyślnie) — inertia najmniejsza', ustaw={'K': '4'}, uwaga='Przy 4 grupach (tyle jest naprawdę) inertia_ = 342.7, a przy domyślnych 8 tylko 219.9 — mniejsza, choć grupy są pocięte bez sensu. inertia_ ZAWSZE maleje, gdy dodajesz grupy, więc nie wybieraj liczby grup po najmniejszej inertia_, tylko po „łokciu” (albo silhouette_score).'),
                     dict(etykieta='2 grupy — sklejone skupiska', ustaw={'K': '2'}, uwaga='KMeans zrobi tyle grup, ile każesz: przy 2 skleja po dwa prawdziwe skupiska (inertia_ 1027.4 — 3× więcej niż przy 4). Model nie powie „tu są 4 grupy” — to Ty sprawdzasz kilka liczb i patrzysz na łokieć.')],
        ),
    ),
    # ---------------- PCA ----------------
    'n_components': dict(
        krotko='ile nowych osi zostawić: liczba (np. 2) albo ułamek informacji do zachowania (np. 0.95)',
        gdy_nie={'PCA': 'None — zostają WSZYSTKIE osie (tu 13 z 13): dane są tylko „obrócone”, nic nie ubywa. Żeby zmniejszyć liczbę kolumn, podaj liczbę albo ułamek (0.95).'},
        tez_w=[('TruncatedSVD, KernelPCA, TSNE, UMAP', 'tak samo: ile wymiarów zostawić (TSNE / UMAP zwykle 2)'),
               ('GaussianMixture', 'INNE znaczenie: ile grup (jak n_clusters w KMeans)')],
        sterowanie_tytul='🎛 Przełącznik: zmieniasz tylko n_components (PCA na danych o winach, 13 cech)',
        sterowanie=dict(
            szablon=_PCA,
            kontrolki=[dict(param='N', typ='przelacznik', etykieta='n_components',
                            opcje=[['1', '1'], ['2', '2'], ['3', '3'], ['5', '5'], ['0.95 (ułamek)', '0.95'], ['None (domyślnie)', 'None']], wartosc='None')],
            rysunek='slupki',
            dane='''_r = pca.explained_variance_ratio_
_b = [['oś ' + str(_i + 1), float(_v)] for _i, _v in enumerate(_r)] + [['razem', float(_r.sum()), '#a8442f']]
_zd = {'1': '1 oś: zostaje 36% informacji.', '2': '2 osie: 55% informacji — wystarczy do rysunku 2D, ale do modelu to mało.',
       '3': '3 osie: 67% informacji.', '5': '5 osi: 80% informacji.', '0.95': '0.95: PCA SAMO dobiera liczbę osi, żeby zachować 95% informacji.',
       'None': 'None (domyślnie): wszystkie 13 osi — 100% informacji, nic nie ubywa.'}
_rys = {'slupki': _b, 'opis': '<p>Każdy słupek to część informacji (rozrzutu), którą niesie jedna nowa oś (explained_variance_ratio_); czerwony = suma. Pierwsze osie niosą najwięcej.</p><p><b>Wybrane — ' + _zd[str({N})] + '</b> Zostało osi: ' + str(pca.n_components_) + ' z 13, razem ' + format(_r.sum(), '.3f') + '.</p>',
        'porownaj': {'osi': int(pca.n_components_), 'razem': round(float(_r.sum()), 3)}}''',
            pulapki=[dict(etykieta='0.95 — ile osi?', ustaw={'N': '0.95'}, uwaga='Ułamek zamiast liczby: PCA zostawia tyle osi, ile trzeba do 95% informacji — tu 10 z 13 (razem 0.962). Liczbę osi odczytasz z pca.n_components_. Na tych danych 95% wymaga prawie wszystkich osi, bo cechy win mało się powtarzają.'),
                     dict(etykieta='2 osie — mało informacji', ustaw={'N': '2'}, uwaga='Dwie osie niosą tylko 55% informacji (0.362 + 0.192). Do rysunku 2D wystarczy, ale model uczony na 2 osiach traci prawie połowę tego, co było w danych.')],
        ),
    ),
})
# pułapka KMeans: stan pułapki ≠ domyślny (domyślnie 8)
POZIOM2['n_clusters']['sterowanie']['pulapki'][0].update(etykieta='4 grupy — a inertia większa niż przy 8')

# --- atrybuty ★ z panelem parametru (ten sam panel pokazuje atrybut) ---
POZIOM2['loss_curve_'] = dict(krotko='strata po każdej epoce — z niej rysujesz krzywą uczenia',
                              gdy_nie={}, tez_w=[('MLPRegressor', 'tak samo'), ('Keras', 'ta sama idea: history.history["loss"] (zwraca fit)')],
                              sterowanie=POZIOM2['learning_rate_init']['sterowanie'], sterowanie_tytul='🎛 Panel: loss_curve_ przy różnych learning_rate_init')
for _a, _k in (('labels_', 'numer grupy dla każdego punktu treningu (0, 1, 2…) — to NIE są prawdziwe klasy'),
               ('cluster_centers_', 'współrzędne środka każdej grupy (wiersz = grupa, kolumna = cecha)'),
               ('inertia_', 'suma kwadratów odległości punktów od środków ich grup — im mniej, tym ciaśniejsze grupy; zawsze maleje, gdy dodajesz grupy')):
    POZIOM2[_a] = dict(krotko=_k, gdy_nie={}, tez_w=[('MiniBatchKMeans', 'tak samo')],
                       sterowanie=POZIOM2['n_clusters']['sterowanie'], sterowanie_tytul=f'🎛 Panel: {_a} przy różnej liczbie grup (n_clusters)')
POZIOM2['explained_variance_ratio_'] = dict(krotko='jaką część informacji (rozrzutu) niesie każda nowa oś — suma mówi, ile zostało po PCA',
                                            gdy_nie={}, tez_w=[('TruncatedSVD', 'tak samo')],
                                            sterowanie=POZIOM2['n_components']['sterowanie'], sterowanie_tytul='🎛 Panel: explained_variance_ratio_ przy różnym n_components')

# --- „Gdy nie ustawisz” dla nowych modeli przy wspólnych wpisach ---
for _m, _t in {
    'fit_intercept': {'LinearRegression': 'True — model liczy wyraz wolny (intercept_); False tylko, gdy wiesz, że przy wszystkich cechach = 0 wynik musi być 0.',
                      'Ridge': 'True.', 'Lasso': 'True.', 'ElasticNet': 'True.', 'SGDClassifier': 'True — model liczy przesunięcie granicy.'},
    'l1_ratio': {'ElasticNet': '0.5 — pół kary L1 (zeruje wagi), pół L2 (zmniejsza wagi). 1.0 = czyste Lasso, 0.0 = czyste Ridge.',
                 'SGDClassifier': '0.15 — działa tylko przy penalty="elasticnet".'},
    'penalty': {'SGDClassifier': '"l2" — jak Ridge: zmniejsza wszystkie wagi. "l1" zeruje niepotrzebne, "elasticnet" miesza oba, None = bez hamulca.'},
    'max_iter': {'Ridge': 'None — solver sam decyduje (zwykle liczy wprost, bez kroków).', 'Lasso': '1000 — zwykle wystarczy; przy ConvergenceWarning zwiększ.',
                 'ElasticNet': '1000.', 'SGDClassifier': '1000 epok — zwykle kończy dużo wcześniej (n_iter_ np. 25).',
                 'MLPClassifier': '200 epok — na małych danych często za mało (ConvergenceWarning); w panelach 1000.',
                 'KMeans': '300 rund — zwykle kończy po kilku.'},
    'tol': {'Ridge': '0.0001.', 'Lasso': '0.0001.', 'ElasticNet': '0.0001.', 'SGDClassifier': '0.001 — koniec, gdy strata przez 5 epok poprawia się mniej niż o tyle.',
            'MLPClassifier': '0.0001.', 'KMeans': '0.0001 — koniec, gdy środki prawie się nie ruszają.'},
    'random_state': {'Ridge': 'None — ważne tylko przy solver="sag" / "saga".', 'Lasso': 'None — ważne tylko przy selection="random".',
                     'ElasticNet': 'None — ważne tylko przy selection="random".', 'SGDClassifier': 'None — każde uruchomienie tasuje wiersze inaczej, wynik się zmienia (w panelach random_state=0).',
                     'MLPClassifier': 'None — każde uruchomienie losuje inne wagi na starcie, wynik się zmienia.', 'KMeans': 'None — środki na start losowane za każdym razem inaczej.',
                     'PCA': 'None — ważne tylko przy svd_solver="randomized" / "arpack".'},
    'warm_start': {'Lasso': 'False — każde fit od zera.', 'ElasticNet': 'False.', 'SGDClassifier': 'False — każde fit od zera.', 'MLPClassifier': 'False — każde fit uczy nową sieć.'},
    'n_jobs': {'LinearRegression': 'None — jeden rdzeń.', 'SGDClassifier': 'None — jeden rdzeń.'},
    'verbose': {'SGDClassifier': '0 — cisza.', 'MLPClassifier': 'False — cisza.', 'KMeans': '0 — cisza.'},
    'class_weight': {'SGDClassifier': 'None — każdy wiersz liczy się tak samo.'},
    'early_stopping': {'SGDClassifier': 'False — uczy się do max_iter albo aż strata przestanie spadać (tol).', 'MLPClassifier': 'False — uczy się do max_iter albo aż strata przestanie spadać (tol).'},
    'validation_fraction': {'SGDClassifier': '0.1 — działa tylko z early_stopping=True.', 'MLPClassifier': '0.1 — działa tylko z early_stopping=True.'},
    'n_iter_no_change': {'SGDClassifier': '5 epok bez poprawy = koniec.', 'MLPClassifier': '10 epok bez poprawy = koniec.'},
    'solver': {'Ridge': '"auto" — sam wybiera sposób liczenia (zwykle "cholesky"); wynik ten sam.', 'MLPClassifier': '"adam" — dobry dla większości danych; dla bardzo małych tabel "lbfgs" bywa lepszy.'},
    'learning_rate': {'SGDClassifier': '"optimal" — krok sam maleje w czasie nauki (eta0 nieużywane).', 'MLPClassifier': '"constant" — używane tylko przy solver="sgd".'},
}.items():
    POZIOM2.setdefault(_m, {}).setdefault('gdy_nie', {}).update(_t)
POZIOM2['learning_rate']['tez_w'].append(('SGDClassifier', 'INNE znaczenie: sposób zmiany kroku ("optimal", "constant"…); sam krok to eta0'))
POZIOM2['max_iter']['tez_w'] = POZIOM2['max_iter'].get('tez_w', []) + [('KMeans', 'ta sama idea: najwięcej rund „przypisz punkty → przesuń środki” (domyślnie 300)')]

# =====================================================================================================================
# 3W2 czat 6 (14.11.2026): Keras i PyTorch — dane w _radar/modele_widok_sieci.py
# =====================================================================================================================
from modele_widok_sieci import MODELE_S, POZIOM2_S
MODELE.update(MODELE_S)
for _n, _d in POZIOM2_S.items():
    assert _n not in POZIOM2, f'{_n} już jest w POZIOM2 — dopisz do istniejącego wpisu zamiast nadpisywać'
POZIOM2.update(POZIOM2_S)
MODELE['MLPClassifier'].setdefault('bez_suwaka', []).append('momentum')   # panel momentum = BatchNormalization (inne znaczenie)
POZIOM2['activation'].setdefault('gdy_nie', {}).update({'layers.Dense': 'None — warstwa liczy tylko sumę ważoną (bez „zginania”); kilka takich warstw = jedna prosta.',
                                                         'layers.Conv2D': 'None — mapa cech bez „zginania”; zwykle dopisujesz activation="relu".'})

# =====================================================================================================================
# 3W2 czat 7 (14.11.2026): statsmodels + transformery / Pipeline / GridSearchCV / RandomizedSearchCV — dane w _radar/modele_widok_narzedzia.py
# =====================================================================================================================
from modele_widok_narzedzia import MODELE_N, POZIOM2_N
MODELE.update(MODELE_N)
for _n, _d in POZIOM2_N.items():
    if _n in POZIOM2:   # istniejący wpis (scoring, random_state…) — dopisujemy pola, nie nadpisujemy
        for _k, _v in _d.items():
            if _k == 'tez_w': POZIOM2[_n].setdefault('tez_w', []).extend(_v)
            elif _k == 'gdy_nie': POZIOM2[_n].setdefault('gdy_nie', {}).update(_v)
            else:
                assert _k not in POZIOM2[_n] or POZIOM2[_n][_k] == _v, f'{_n}.{_k} już jest w POZIOM2'
                POZIOM2[_n][_k] = _v
    else:
        POZIOM2[_n] = _d

# =====================================================================================================================
# 3W2 czat 8 (14.11.2026): modele sklearn z nazwą w tytule hasła bez tabeli — dane w _radar/modele_widok_czat8.py
# =====================================================================================================================
from modele_widok_czat8 import dodaj as _dodaj8
_dodaj8(MODELE, POZIOM2)

# 3W2 czat 9 cz. 2 (14.11.2026): teksty tabel „rodzeństwa” bez klas / granicy — _radar/modele_widok_c9b.py
from modele_widok_c9b import popraw as _popraw_c9b
_popraw_c9b(MODELE)

# Krok „Warstwy CNN” cz. 1 (15.11.2026): warstwy bez wag, augmentacji, SpatialDropout2D, SeparableConv2D, UpSampling2D / Conv2DTranspose, nn.Flatten / nn.Sequential — _radar/modele_widok_l3031.py
from modele_widok_l3031 import dodaj as _dodaj_l3031
_dodaj_l3031(MODELE, POZIOM2)

# Krok „Warstwy CNN” cz. 2 (15.11.2026): RandomErasing / MixUp / CutMix — _radar/modele_widok_l3031_cz2.py
from modele_widok_l3031_cz2 import dodaj as _dodaj_l3031_cz2
_dodaj_l3031_cz2(MODELE, POZIOM2)

# Krok „Warstwy CNN” cz. 3 (modele z treści) (15.11.2026): DBSCAN, HDBSCAN, AgglomerativeClustering, QuantileRegressor, GaussianProcessRegressor, NearestNeighbors,
# Perceptron, CountVectorizer, TfidfVectorizer — _radar/modele_widok_l3031_cz3.py
from modele_widok_l3031_cz3 import dodaj as _dodaj_l3031_cz3
_dodaj_l3031_cz3(MODELE, POZIOM2)

# Krok „Gotowe modele” (15.11.2026): gotowe modele (keras.applications) — PRÓBKA MobileNetV2 — _radar/modele_widok_l3031_cz4.py
from modele_widok_l3031_cz4 import dodaj as _dodaj_l3031_cz4
_dodaj_l3031_cz4(MODELE, POZIOM2)

# Krok „Gotowe modele” cz. 4c (16.11.2026): keras.Sequential / keras.Model, XGBoost / LightGBM / CatBoost (Classifier + Regressor), smf.ols / smf.logit — _radar/modele_widok_l3031_cz4c.py
from modele_widok_l3031_cz4c import dodaj as _dodaj_l3031_cz4c
_dodaj_l3031_cz4c(MODELE, POZIOM2)

# Krok „Warstwy CNN” cz. 5 (16.11.2026): warstwy Keras + klasy PyTorch z radaru — PRÓBKA nn.LeakyReLU — _radar/modele_widok_l3031_cz5.py
from modele_widok_l3031_cz5 import dodaj as _dodaj_l3031_cz5
_dodaj_l3031_cz5(MODELE, POZIOM2)

# Krok „Brakujące modele (19)” (19.11.2026): detekcja / segmentacja / twarze / generowanie + AlexNet / LeNet — _radar/modele_widok_brakujace.py
from modele_widok_brakujace import dodaj as _dodaj_brakujace
_dodaj_brakujace(MODELE, POZIOM2)

# Krok „Nowe treści: sekwencje, NLP, bez etykiet, wdrożenia” (15.12.2026): RNN / NLP / bez etykiet / wdrożenia — PRÓBKA layers.LSTM — _radar/modele_widok_l3244.py
from modele_widok_l3244 import dodaj as _dodaj_l3244
_dodaj_l3244(MODELE, POZIOM2)

# Nowe treści, blok B (16.12.2026): GloVe + BERT — _radar/modele_widok_blok_b.py
from modele_widok_blok_b import dodaj as _dodaj_blok_b
_dodaj_blok_b(MODELE, POZIOM2)

# Nowe treści, blok D (16.12.2026): szeregi czasowe + MLflow — _radar/modele_widok_blok_d.py
from modele_widok_blok_d import dodaj as _dodaj_blok_d
_dodaj_blok_d(MODELE, POZIOM2)

# Lista do wydania pkt 5 (20.12.2026): stable-baselines3 — PPO, DQN, model.learn (hasło metoda-ml-rl-sb3) — _radar/modele_widok_rl.py
from modele_widok_rl import dodaj as _dodaj_rl
_dodaj_rl(MODELE, POZIOM2)

# 21.12 (pokrętła uproszczone): pl = polski dopisek pod opcją przełącznika (kod / angielski termin; "" = bez dopisku),
# widoczne = N → pierwsze N pokręteł na wierzchu, reszta pod „▸ więcej pokręteł” (js/co-jesli.js, zbuduj). Kolejność kontrolek bez zmian.
_RELU, _TANH, _SIG, _ID = 'ucina ujemne', 'od -1 do 1', 'od 0 do 1', 'bez zmian'
_WEKT = {'W': ['zliczanie słów', 'wagi TF-IDF'], 'S': ['bez filtra', 'bez słów-wypełniaczy']}
_PL_POKRETLA = {
    'strategy': {'S': ['średnia', 'mediana', 'najczęstsza', 'stała wartość']},
    'statistics_': {'S': ['średnia', 'najczęstsza']},
    'scale_': {'S': ['średnia i odchylenie', 'do zakresu 0–1', 'mediana i IQR']},
    'activation': {'A': [_RELU, _TANH, _SIG, _ID]},
    'class_weight': {'W': ['', 'wyrównane wagi', 'wyrównane w drzewie', 'klasa 1 ×10', 'równe wagi']},
    'cov_type': {'T': ['zwykłe błędy', 'odporne błędy', 'odporne, prostsze']},
    'criterion': {'C': ['nieczystość Giniego', 'entropia', 'entropia (to samo)']},
    'drop': {'D': ['wszystkie kolumny', 'bez pierwszej', 'bez pierwszej przy 2 kategoriach']},
    'gamma': {'G': ['wg rozrzutu danych', '1 / liczba cech', '', '', '', '']},
    'handle_unknown': {'H': ['błąd', 'same zera']},
    'k': {'K': ['', '', '', '', 'wszystkie']},
    'kernel': {'K': ['krzywa (RBF)', 'prosta', 'wielomian', 'sigmoida']},
    'loss': {'L': ['jak SVM', 'jak logistyczna', 'odporna, z szansami', 'jak perceptron']},
    'max_features': {'F': ['pierwiastek z cech', 'log₂ z cech', '', '', '']},
    'method': {'M': ['krzywa S', 'schodkowa']},
    'metric': {'M': ['ogólna (p)', 'w linii prostej', 'po kratkach', 'największa różnica', 'kąt między']},
    'optimizer': {'O': ['adaptacyjny', 'zwykły spadek', 'adaptacyjny z rozpędem']},
    'p': {'M': ['ogólna (p)', 'w linii prostej']},
    'padding': {'P': ['bez dopełnienia', 'ten sam rozmiar']},
    'remainder': {'R': ['usuń resztę', 'zostaw resztę']},
    'scoring': {'S': ['trafność', 'F1', 'pole pod ROC']},
    'splitter': {'S': ['najlepszy podział', 'losowy podział']},
    'voting': {'V': ['głosowanie', 'średnia szans']},
    'weights': {'W': ['równe wagi', 'bliżsi ważniejsi']},
    'lowercase': _WEKT, 'stop_words': _WEKT, 'ngram_range': _WEKT, 'min_df': _WEKT,
}
for _n, _d in _PL_POKRETLA.items():
    for _k in POZIOM2[_n]['sterowanie']['kontrolki']:
        if _k['param'] in _d:
            assert _k['typ'] == 'przelacznik' and len(_d[_k['param']]) == len(_k['opcje']), (_n, _k['param'])
            _k['pl'] = list(_d[_k['param']])
# lowercase / stop_words: ich pokrętło jest na 4. / 5. miejscu — bez widoczne (zostają wszystkie na wierzchu);
# min_samples (4 pokrętła) bez widoczne — przy N = liczba − 1 i tak nic się nie chowa (runda 7)
for _n, _w in {'ngram_range': 2, 'min_df': 3}.items():
    POZIOM2[_n]['sterowanie']['widoczne'] = _w
