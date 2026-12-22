# -*- coding: utf-8 -*-
# 3W2 czat 7 (14.11.2026): panele „jednego parametru / atrybutu” (poziom 2) dla transformerów, Pipeline, GridSearchCV,
# RandomizedSearchCV i statsmodels. Format jak w modele_widok_dane.py (POZIOM2): krotko, gdy_nie, tez_w, sterowanie_tytul, sterowanie.
# Liczby w uwagach pułapek — z uruchomienia (sklearn 1.4.2, statsmodels 0.14.1): _dev/narzedzia/testy/3W/test_panele.py -v


def _tytul(param, model, reszta='reszta bez zmian'):
    return f'🎛 Przełącznik: zmieniasz tylko {param} ({model}; {reszta})'


def _wybrane(slownik, klucz):
    # kod `dane`: zdanie o wybranej wartości (klucz = wartość z kontrolki podstawiona jako tekst)
    return "_zd = " + repr(slownik) + "\n_wyb = '<p><b>Wybrane — ' + _zd[" + klucz + "] + '</b></p>'\n"


_BLAD = "if globals().get('_blad'):\n    _rys = {'opis': '<p>Ten stan kończy się błędem — opis pod pułapką.</p>', 'bez_rysunku': True}\nelse:\n"


def _wciecie(kod):
    return '\n'.join('    ' + l for l in kod.split('\n'))


POZIOM2_N = {
    # ======================================================================== StandardScaler
    'with_mean': dict(
        gdy_nie={'StandardScaler': 'True — od każdej kolumny odejmuje średnią z treningu (środek → 0).'},
        tez_w=[('RobustScaler', 'ta sama idea pod nazwą with_centering (odejmuje medianę)'),
               ('PCA', 'centruje zawsze (bez parametru) — dlatego PCA nie przyjmuje macierzy rzadkiej; dla niej TruncatedSVD')],
        sterowanie_tytul=_tytul('with_mean', 'StandardScaler; w tle — jakie dane dostaje'),
        sterowanie=dict(
            szablon='''import numpy as np
from scipy import sparse
from sklearn.preprocessing import StandardScaler

# 1. Dane: wiek 4 klientów
X = {D}

# 2. Skaler: fit (uczy się średniej i odchylenia) + transform
skaler = StandardScaler(
    with_mean={M},
)
wynik = skaler.fit_transform(X)
wynik = wynik.toarray() if sparse.issparse(wynik) else wynik

# 3. Wynik
print("po skalowaniu:", wynik.ravel().round(2))
print("średnia po skalowaniu:", round(float(wynik.mean()), 2))''',
            kontrolki=[dict(param='M', typ='przelacznik', etykieta='with_mean', opcje=[['True (domyślnie)', 'True'], ['False', 'False']], wartosc='True'),
                       dict(param='D', typ='przelacznik', etykieta='dane (tło)', opcje=[['zwykła tablica', 'np.array([[20], [30], [40], [50]])'],
                                                                                       ['macierz rzadka (sparse)', 'sparse.csr_matrix([[20], [30], [40], [50]])']],
                            wartosc='np.array([[20], [30], [40], [50]])')],
            rysunek='slupki',
            dane=_BLAD + _wciecie(_wybrane({'True': 'True: najpierw odejmuje średnią (35), potem dzieli przez odchylenie — liczby rozkładają się wokół zera.',
                                            'False': 'False: tylko dzieli przez odchylenie — liczby zostają dodatnie, środek nie przesunięty do zera.'}, "'{M}'") +
                                  "_rys = {'slupki': [['wiek ' + str(w), float(v)] for w, v in zip([20, 30, 40, 50], wynik.ravel())],\n"
                                  "        'opis': _wyb + '<p>Słupki = wiek po skalowaniu. Średnia po skalowaniu: <b>' + format(float(wynik.mean()), '.2f') + '</b>.</p>',\n"
                                  "        'porownaj': {'średnia po skalowaniu': round(float(wynik.mean()), 2), 'najmłodszy': round(float(wynik.ravel()[0]), 2)}}"),
            pulapki=[dict(etykieta='with_mean=False', ustaw={'M': 'False'}, uwaga='Bez odejmowania średniej wiek 20…50 zamienia się w 1.79 … 4.47 — wszystko dodatnie, średnia 3.13 zamiast 0. Kolumny są „ściśnięte”, ale nie wyśrodkowane: dla modeli liniowych i PCA to gorszy start.'),
                     dict(etykieta='macierz rzadka + domyślne', ustaw={'D': 'sparse.csr_matrix([[20], [30], [40], [50]])'}, blad='ValueError', uwaga='Macierz rzadka (np. po OneHotEncoder albo z tekstów) + domyślne with_mean=True → ValueError „Cannot center sparse matrices: pass `with_mean=False`”. Odjęcie średniej zamieniłoby wszystkie zera na liczby i macierz przestałaby być rzadka — dlatego dla niej piszesz with_mean=False.')],
        ),
    ),
    'mean_': dict(
        krotko='średnia każdej kolumny z TRENINGU — skaler odejmuje ją od treningu i testu',
        tez_w=[('PCA', 'tak samo: średnie kolumn odejmowane przed obrotem'), ('GaussianNB', 'podobne pod nazwą theta_ — średnie osobno w każdej klasie'),
               ('BatchNormalization (Keras)', 'ta sama idea pod nazwą moving_mean')],
        sterowanie_tytul=_tytul('dane, z których skaler liczy mean_', 'StandardScaler'),
        sterowanie=dict(
            szablon='''import numpy as np
from sklearn.preprocessing import StandardScaler

# 1. Dane: wiek klientów — trening i test
trening = np.array([[20], [30], [40], [{O}]])
test = np.array([[60], [70]])

# 2. Uczenie skalera — na czym?
skaler = StandardScaler()
skaler.fit({F})

# 3. Co zapamiętał i jak przeliczył test
print("mean_:", skaler.mean_.round(1))
print("scale_:", skaler.scale_.round(1))
print("test po skalowaniu:", skaler.transform(test).ravel().round(2))''',
            kontrolki=[dict(param='O', typ='przelacznik', etykieta='najstarszy w treningu', opcje=[['50', '50'], ['90', '90'], ['300 (literówka)', '300']], wartosc='50'),
                       dict(param='F', typ='przelacznik', etykieta='fit na', opcje=[['trening', 'trening'], ['trening + test (wyciek)', 'np.vstack([trening, test])']], wartosc='trening')],
            rysunek='slupki',
            dane=("_t = skaler.transform(test).ravel()\n"
                  "_rys = {'slupki': [['mean_', float(skaler.mean_[0]), '#a8442f'], ['test 60 → ', float(_t[0])], ['test 70 → ', float(_t[1])]],\n"
                  "        'opis': '<p>mean_ = <b>' + format(float(skaler.mean_[0]), '.1f') + '</b> — tę liczbę skaler odejmuje od KAŻDEGO wieku (także w teście). Test 60 i 70 lat po skalowaniu: ' + format(float(_t[0]), '.2f') + ' i ' + format(float(_t[1]), '.2f') + '.</p>',\n"
                  "        'porownaj': {'mean_': round(float(skaler.mean_[0]), 1), 'test 60 po skalowaniu': round(float(_t[0]), 2)}}"),
            pulapki=[dict(etykieta='literówka w treningu', ustaw={'O': '300'}, uwaga='Jedna literówka (300 lat zamiast 50) podnosi mean_ z 35.0 do 97.5, a scale_ z 11.2 do 117.1. Test 60 i 70 lat wychodzi teraz UJEMNY (−0.32 i −0.23), jakby to byli młodzi klienci. Sprawdź dane (describe) przed fit albo użyj RobustScaler.'),
                     dict(etykieta='fit na wszystkim', ustaw={'F': 'np.vstack([trening, test])'}, uwaga='fit na treningu + teście → mean_ = 45.0 zamiast 35.0, bo skaler „podejrzał” test. Test 60 lat wychodzi 0.88 zamiast 2.24. To wyciek danych: wynik na teście staje się zbyt optymistyczny. Zawsze fit tylko na X_train, transform na obu.')],
        ),
    ),
    'scale_': dict(
        krotko='liczba, przez którą skaler dzieli każdą kolumnę (StandardScaler: odchylenie)',
        tez_w=[('MinMaxScaler', 'INNE liczenie: 1 / (max − min) — mnoży przez nią zamiast dzielić'),
               ('RobustScaler', 'INNE liczenie: rozstęp międzykwartylowy (IQR) — prawie nie reaguje na odstające')],
        sterowanie_tytul=_tytul('skaler', 'trzy skalery, ten sam atrybut scale_; w tle — odstający wiek'),
        sterowanie=dict(
            szablon='''import numpy as np
from sklearn.preprocessing import MinMaxScaler, RobustScaler, StandardScaler

# 1. Dane: wiek 6 klientów (ostatni może być odstający)
wiek = np.array([[20], [25], [30], [35], [40], [{O}]])

# 2. Skaler i uczenie
skaler = {S}
skaler.fit(wiek)

# 3. Co zapamiętał w scale_ i jak przeliczył wiek
print("scale_:", skaler.scale_.round(3))
print("po skalowaniu:", skaler.transform(wiek).ravel().round(2))''',
            kontrolki=[dict(param='S', typ='przelacznik', etykieta='skaler', opcje=[['StandardScaler()', 'StandardScaler()'], ['MinMaxScaler()', 'MinMaxScaler()'], ['RobustScaler()', 'RobustScaler()']], wartosc='StandardScaler()'),
                       dict(param='O', typ='przelacznik', etykieta='ostatni wiek (tło)', opcje=[['45', '45'], ['200 (odstający)', '200']], wartosc='45')],
            rysunek='slupki',
            dane=("_w = skaler.transform(wiek).ravel()\n"
                  "_zd = {'StandardScaler()': 'StandardScaler: scale_ = odchylenie standardowe, przez nie dzieli.', 'MinMaxScaler()': 'MinMaxScaler: scale_ = 1 / (max − min), przez to MNOŻY.', 'RobustScaler()': 'RobustScaler: scale_ = rozstęp środkowej połowy danych (IQR), przez niego dzieli.'}\n"
                  "_rys = {'slupki': [['wiek ' + str(int(a)), float(b)] for a, b in zip(wiek.ravel(), _w)],\n"
                  "        'opis': '<p><b>Wybrane — ' + _zd['{S}'] + '</b> scale_ = ' + format(float(skaler.scale_[0]), '.3f') + '. Słupki = wiek po skalowaniu: zwykli klienci (20–40) od ' + format(float(_w[0]), '.2f') + ' do ' + format(float(_w[4]), '.2f') + '.</p>',\n"
                  "        'porownaj': {'scale_': round(float(skaler.scale_[0]), 3), 'rozpiętość 20–40 po skalowaniu': round(float(_w[4] - _w[0]), 2)}}"),
            pulapki=[dict(etykieta='odstający w StandardScaler', ustaw={'O': '200'}, uwaga='Jeden klient z wiekiem 200 podnosi scale_ (odchylenie) z 8.539 do 63.683 — zwykli klienci 20–40 lat zostają ściśnięci między −0.60 a −0.29 (wcześniej −1.46 … 0.88). Model prawie nie widzi między nimi różnicy.'),
                     dict(etykieta='odstający w RobustScaler', ustaw={'O': '200', 'S': 'RobustScaler()'}, uwaga='RobustScaler liczy scale_ z środkowej połowy danych (IQR): przy wieku 200 scale_ = 12.5, a zwykli klienci zostają rozłożeni od −1.0 do 0.6 — odstający dostaje 13.4, ale reszty nie psuje. Ta sama nazwa scale_, inne liczenie w każdym skalerze.')],
        ),
    ),
    # ======================================================================== MinMaxScaler
    'feature_range': dict(
        gdy_nie={'MinMaxScaler': '(0, 1) — najmniejsza wartość z treningu → 0, największa → 1.'},
        tez_w=[('RobustScaler', 'podobna idea pod nazwą quantile_range — ale to percentyle danych, nie zakres wyniku')],
        sterowanie_tytul=_tytul('feature_range', 'MinMaxScaler'),
        sterowanie=dict(
            szablon='''import numpy as np
from sklearn.preprocessing import MinMaxScaler

# 1. Dane: wiek klientów — trening i jeden nowy klient (test)
trening = np.array([[20], [35], [50], [80]])
test = np.array([[100]])

# 2. Skaler i uczenie na treningu
skaler = MinMaxScaler(
    feature_range={R},
)
skaler.fit(trening)

# 3. Wynik
print("trening:", skaler.transform(trening).ravel().round(2))
print("test (100 lat):", skaler.transform(test).ravel().round(2))''',
            kontrolki=[dict(param='R', typ='przelacznik', etykieta='feature_range', opcje=[['(0, 1) (domyślnie)', '(0, 1)'], ['(-1, 1)', '(-1, 1)'], ['(0, 10)', '(0, 10)']], wartosc='(0, 1)')],
            rysunek='slupki',
            dane=("_tr = skaler.transform(trening).ravel(); _te = float(skaler.transform(test).ravel()[0])\n"
                  "_rys = {'slupki': [['wiek ' + str(int(a)), float(b)] for a, b in zip(trening.ravel(), _tr)] + [['test 100', _te, '#a8442f']],\n"
                  "        'opis': '<p><b>Wybrane — feature_range={R}:</b> 20 lat → ' + format(float(_tr[0]), '.2f') + ', 80 lat → ' + format(float(_tr[-1]), '.2f') + '. Nowy klient (100 lat, starszy niż ktokolwiek w treningu) → <b>' + format(_te, '.2f') + '</b> — poza zakresem.</p>',\n"
                  "        'porownaj': {'20 lat': round(float(_tr[0]), 2), '80 lat': round(float(_tr[-1]), 2), 'test 100 lat': round(_te, 2)}}"),
            pulapki=[dict(etykieta='(-1, 1)', ustaw={'R': '(-1, 1)'}, uwaga='feature_range=(-1, 1): 20 lat → −1, 50 lat → 0, 80 lat → 1. Nowy klient (100 lat) wychodzi 1.67 — poza zakresem, bo skaler zna tylko min i max z treningu. Żeby przyciąć do 1, dopisz clip=True.'),
                     dict(etykieta='(0, 10)', ustaw={'R': '(0, 10)'}, uwaga='feature_range=(0, 10): skala „na 10” (35 lat → 2.5). Nowy klient 100 lat → 13.33 — więcej niż 10. Zakres dotyczy tylko danych z treningu.')],
        ),
    ),
    'data_min_ / data_max_': dict(
        krotko='najmniejsza i największa wartość każdej kolumny z treningu — „linijka” skalera',
        tez_w=[('MinMaxScaler', 'data_range_ = data_max_ − data_min_')],
        sterowanie_tytul=_tytul('dane treningu', 'MinMaxScaler'),
        sterowanie=dict(
            szablon='''import numpy as np
from sklearn.preprocessing import MinMaxScaler

# 1. Dane: wiek klientów — trening i jeden nowy klient
trening = np.array([[20], [35], [50], [{O}]])
nowy = np.array([[{T}]])

# 2. Skaler uczy się min i max z treningu
skaler = MinMaxScaler()
skaler.fit(trening)

# 3. Wynik
print("data_min_:", skaler.data_min_, " data_max_:", skaler.data_max_)
print("trening:", skaler.transform(trening).ravel().round(2))
print("nowy klient:", skaler.transform(nowy).ravel().round(2))''',
            kontrolki=[dict(param='O', typ='przelacznik', etykieta='najstarszy w treningu', opcje=[['80', '80'], ['800 (literówka)', '800']], wartosc='80'),
                       dict(param='T', typ='przelacznik', etykieta='wiek nowego klienta', opcje=[['40', '40'], ['100', '100']], wartosc='40')],
            rysunek='slupki',
            dane=("_tr = skaler.transform(trening).ravel(); _n = float(skaler.transform(nowy).ravel()[0])\n"
                  "_rys = {'slupki': [['wiek ' + str(int(a)), float(b)] for a, b in zip(trening.ravel(), _tr)] + [['nowy {T}', _n, '#a8442f']],\n"
                  "        'opis': '<p>data_min_ = <b>' + format(float(skaler.data_min_[0]), 'g') + '</b> (→ 0), data_max_ = <b>' + format(float(skaler.data_max_[0]), 'g') + '</b> (→ 1). Nowy klient ({T} lat) → ' + format(_n, '.2f') + '.</p>',\n"
                  "        'porownaj': {'data_max_': float(skaler.data_max_[0]), '35 lat': round(float(_tr[1]), 2), 'nowy klient': round(_n, 2)}}"),
            pulapki=[dict(etykieta='literówka 800', ustaw={'O': '800'}, uwaga='Jedna literówka (800 zamiast 80) zmienia data_max_ na 800. Zwykli klienci 35 i 50 lat dostają 0.02 i 0.04 — prawie zero, wszyscy wyglądają tak samo. MinMaxScaler jest bardzo czuły na odstające: sprawdź max przed fit.'),
                     dict(etykieta='nowy spoza zakresu', ustaw={'T': '100'}, uwaga='data_max_ = 80, więc klient 100 lat → 1.33 (więcej niż 1). Skaler nie „poszerza” linijki po fit — wartości spoza treningu wychodzą poza 0…1 (clip=True przycina je do 1).')],
        ),
    ),
    # ======================================================================== RobustScaler
    'quantile_range': dict(
        gdy_nie={'RobustScaler': '(25.0, 75.0) — dzieli przez rozstęp środkowej połowy danych (IQR); skrajne 25% z każdej strony nie wpływa na wynik.'},
        tez_w=[('QuantileTransformer', 'podobna idea (percentyle), ale zmienia cały kształt rozkładu')],
        sterowanie_tytul=_tytul('quantile_range', 'RobustScaler'),
        sterowanie=dict(
            szablon='''import numpy as np
from sklearn.preprocessing import RobustScaler

# 1. Dane: czas dojazdu 8 kurierów (min); ostatni utknął w korku
czas = np.array([[10], [12], [13], [14], [15], [16], [18], [200]])

# 2. Skaler: rozrzut liczony z percentyli quantile_range
skaler = RobustScaler(
    quantile_range={Q},
)
wynik = skaler.fit_transform(czas).ravel()

# 3. Wynik
print("center_ (mediana):", skaler.center_, " scale_:", skaler.scale_.round(2))
print("po skalowaniu:", wynik.round(2))''',
            kontrolki=[dict(param='Q', typ='przelacznik', etykieta='quantile_range', opcje=[['(25.0, 75.0) (domyślnie)', '(25.0, 75.0)'], ['(10, 90)', '(10, 90)'], ['(1, 99)', '(1, 99)']], wartosc='(25.0, 75.0)')],
            rysunek='slupki',
            dane=("_rys = {'slupki': [[str(int(a)) + ' min', float(b), '#a8442f' if a == 200 else None] for a, b in zip(czas.ravel(), wynik)],\n"
                  "        'opis': '<p><b>Wybrane — quantile_range={Q}:</b> scale_ = ' + format(float(skaler.scale_[0]), '.2f') + '. Zwykli kurierzy (10–18 min) po skalowaniu: od ' + format(float(wynik[0]), '.2f') + ' do ' + format(float(wynik[6]), '.2f') + '; korek → ' + format(float(wynik[7]), '.1f') + '.</p>',\n"
                  "        'porownaj': {'scale_': round(float(skaler.scale_[0]), 2), 'rozpiętość zwykłych': round(float(wynik[6] - wynik[0]), 2)}}"),
            pulapki=[dict(etykieta='(1, 99) — odstający wraca', ustaw={'Q': '(1, 99)'}, uwaga='quantile_range=(1, 99) prawie obejmuje korek (200 min): scale_ rośnie z 3.75 do 177.12 i zwykli kurierzy (10–18 min) zostają ściśnięci w −0.03 … 0.02. Tracisz to, po co jest RobustScaler — odporność na odstające.'),
                     dict(etykieta='(10, 90)', ustaw={'Q': '(10, 90)'}, uwaga='quantile_range=(10, 90): scale_ = 61.2 (zamiast 3.75), bo 90. percentyl już „dotyka” korka. Zwykli kurierzy: −0.07 … 0.06. Im szerszy zakres percentyli, tym bardziej odstające psują skalę.')],
        ),
    ),
    'center_': dict(
        krotko='mediana każdej kolumny z treningu — RobustScaler odejmuje ją zamiast średniej',
        tez_w=[('StandardScaler', 'ta sama rola pod nazwą mean_ (średnia — wrażliwa na odstające)')],
        sterowanie_tytul=_tytul('odstającą wartość', 'RobustScaler obok StandardScaler'),
        sterowanie=dict(
            szablon='''import numpy as np
from sklearn.preprocessing import RobustScaler, StandardScaler

# 1. Dane: czas dojazdu 6 kurierów (min); ostatni może utknąć w korku
czas = np.array([[10], [12], [14], [15], [18], [{O}]])

# 2. Dwa skalery na tych samych danych
robust = RobustScaler().fit(czas)
standard = StandardScaler().fit(czas)

# 3. „Środek”, który każdy z nich odejmuje
print("RobustScaler center_ (mediana):", robust.center_)
print("StandardScaler mean_ (średnia):", standard.mean_.round(1))''',
            kontrolki=[dict(param='O', typ='przelacznik', etykieta='ostatni kurier (min)', opcje=[['20', '20'], ['200', '200'], ['2000', '2000']], wartosc='20')],
            rysunek='slupki',
            dane=("_rys = {'slupki': [['center_ (mediana)', float(robust.center_[0]), '#4a7a96'], ['mean_ (średnia)', float(standard.mean_[0]), '#a8442f']],\n"
                  "        'opis': '<p>Ostatni kurier: {O} min. Mediana (center_) = <b>' + format(float(robust.center_[0]), 'g') + '</b>, średnia (mean_) = <b>' + format(float(standard.mean_[0]), '.1f') + '</b>.</p>',\n"
                  "        'porownaj': {'center_': float(robust.center_[0]), 'mean_': round(float(standard.mean_[0]), 1)}}"),
            pulapki=[dict(etykieta='korek 200 min', ustaw={'O': '200'}, uwaga='Korek 200 min: średnia (mean_) skacze z 14.8 do 44.8, a mediana (center_) zostaje 14.5. RobustScaler odejmuje medianę, więc zwykli kurierzy dalej są „w środku”.'),
                     dict(etykieta='korek 2000 min', ustaw={'O': '2000'}, uwaga='Korek 2000 min: mean_ = 344.8 — żaden kurier nie jeździ tyle; center_ dalej 14.5. Mediana patrzy tylko na środkowego kuriera, więc nawet ogromny odstający jej nie rusza.')],
        ),
    ),
    # ======================================================================== OneHotEncoder
    'handle_unknown': dict(
        gdy_nie={'OneHotEncoder': '"error" — miasto, którego nie było w treningu, kończy transform błędem ValueError.'},
        tez_w=[('OrdinalEncoder', 'tak samo, ale "use_encoded_value" + unknown_value=-1 zamiast "ignore"'),
               ('TargetEncoder', 'nie ma parametru: nieznana kategoria dostaje średnią całego y')],
        sterowanie_tytul=_tytul('handle_unknown', 'OneHotEncoder; w tle — miasto nowego klienta'),
        sterowanie=dict(
            szablon='''import pandas as pd
from sklearn.preprocessing import OneHotEncoder

# 1. Trening: 3 miasta; nowy klient (test)
trening = pd.DataFrame({"miasto": ["Kraków", "Gdańsk", "Łódź", "Kraków"]})
nowy = pd.DataFrame({"miasto": ["{T}"]})

# 2. Enkoder uczy się kategorii z treningu
enc = OneHotEncoder(
    handle_unknown={H},
    sparse_output=False,
)
enc.fit(trening)

# 3. Zamiana nowego klienta na kolumny 0 / 1
print(enc.get_feature_names_out())
print(enc.transform(nowy))''',
            kontrolki=[dict(param='H', typ='przelacznik', etykieta='handle_unknown', opcje=[['"error" (domyślnie)', '"error"'], ['"ignore"', '"ignore"']], wartosc='"error"'),
                       dict(param='T', typ='przelacznik', etykieta='miasto nowego klienta (tło)', opcje=[['Kraków', 'Kraków'], ['Poznań (nowe)', 'Poznań']], wartosc='Kraków')],
            rysunek='tabela',
            dane=_BLAD + _wciecie("_w = enc.transform(nowy)[0]\n"
                                  "_rys = {'tabele': [{'tytul': 'nowy klient: {T}', 'kolumny': [str(k) for k in enc.get_feature_names_out()], 'wiersze': [[int(v) for v in _w]]}],\n"
                                  "        'opis': '<p>' + ('<b>Same zera</b> — enkoder nie zna miasta {T}; wiersz wygląda jak „brak miasta”.' if _w.sum() == 0 else 'Jedynka w kolumnie miasta {T}.') + '</p>',\n"
                                  "        'porownaj': {'suma jedynek': int(_w.sum())}}"),
            pulapki=[dict(etykieta='nowe miasto przy "error"', ustaw={'T': 'Poznań'}, blad='ValueError', uwaga='W treningu nie było Poznania → transform kończy się ValueError „Found unknown categories [\'Poznań\'] in column 0”. W prawdziwym serwisie taki klient wywróciłby całe przewidywanie — stąd handle_unknown="ignore".'),
                     dict(etykieta='nowe miasto przy "ignore"', ustaw={'T': 'Poznań', 'H': '"ignore"'}, uwaga='"ignore": Poznań dostaje same zera [0, 0, 0] — bez błędu. Model potraktuje go jak klienta „z żadnego znanego miasta”. Uwaga przy drop="first": zera oznaczają wtedy też pierwsze miasto.')],
        ),
    ),
    'sparse_output': dict(
        gdy_nie={'OneHotEncoder': 'True — wynik to macierz rzadka (scipy csr_matrix): print pokazuje pary (wiersz, kolumna) zamiast tabeli.'},
        tez_w=[('ColumnTransformer', 'podobne pod nazwą sparse_threshold (zwraca rzadką, gdy mniej niż 30% liczb ≠ 0)'),
               ('pd.get_dummies', 'inaczej: zwykła ramka; sparse=True robi kolumny rzadkie')],
        sterowanie_tytul=_tytul('sparse_output', 'OneHotEncoder; w tle — ile różnych miast'),
        sterowanie=dict(
            szablon='''import pandas as pd
from scipy import sparse
from sklearn.preprocessing import OneHotEncoder

# 1. Dane: {K} klientów, każdy z innego miasta
klienci = pd.DataFrame({"miasto": [f"M{i}" for i in range({K})]})

# 2. Kodowanie 0 / 1
enc = OneHotEncoder(
    sparse_output={S},
)
wynik = enc.fit_transform(klienci)

# 3. Co dostałeś
print(type(wynik).__name__, wynik.shape)
print("zapisanych liczb:", wynik.nnz if sparse.issparse(wynik) else wynik.size)
print(wynik[:3] if {K} == 3 else "(tabela za duża do wydruku)")''',
            kontrolki=[dict(param='S', typ='przelacznik', etykieta='sparse_output', opcje=[['True (domyślnie)', 'True'], ['False', 'False']], wartosc='True'),
                       dict(param='K', typ='przelacznik', etykieta='klientów i miast (tło)', opcje=[['3', '3'], ['200', '200']], wartosc='3')],
            rysunek='slupki',
            dane=("_z = wynik.nnz if sparse.issparse(wynik) else wynik.size\n"
                  "_rys = {'slupki': [['zapisanych liczb', float(_z), '#a8442f'], ['w tym jedynek', float({K})]],\n"
                  "        'opis': '<p><b>Wybrane — sparse_output={S}:</b> ' + ('macierz rzadka trzyma tylko jedynki i ich adresy (wiersz, kolumna).' if sparse.issparse(wynik) else 'zwykła tablica NumPy — trzyma każdą liczbę, także wszystkie zera.') + ' Tabela ' + str(wynik.shape[0]) + ' × ' + str(wynik.shape[1]) + '.</p>',\n"
                  "        'porownaj': {'zapisanych liczb': int(_z), 'typ': type(wynik).__name__}}"),
            pulapki=[dict(etykieta='sparse_output=False', ustaw={'S': 'False'}, uwaga='sparse_output=False: zwykła tablica 3 × 3 (9 liczb, w tym 6 zer) — od razu czytelna w print i gotowa do pd.DataFrame. Domyślna macierz rzadka trzyma tylko 3 jedynki z adresami (0, 0), (1, 1), (2, 2).'),
                     dict(etykieta='False przy 200 miastach', ustaw={'S': 'False', 'K': '200'}, uwaga='200 klientów z 200 miast: zwykła tablica 200 × 200 trzyma 40 000 liczb, z czego tylko 200 to jedynki. Macierz rzadka (domyślnie) trzymałaby 200. Przy cechach z setkami kategorii sparse oszczędza pamięć.')],
        ),
    ),
    'drop': dict(
        krotko='None = kolumna na każdą kategorię; "first" / "if_binary" = jedna kolumna mniej',
        gdy_nie={'OneHotEncoder': 'None — kolumna na każdą kategorię (3 miasta = 3 kolumny).'},
        tez_w=[('pd.get_dummies', 'ta sama idea pod nazwą drop_first=True'),
               ('df.reset_index', 'INNE znaczenie: drop=True wyrzuca stary indeks')],
        sterowanie_tytul=_tytul('drop', 'OneHotEncoder'),
        sterowanie=dict(
            szablon='''import pandas as pd
from sklearn.preprocessing import OneHotEncoder

# 1. Dane: miasto (3 kategorie) i karta lojalnościowa (tak / nie)
klienci = pd.DataFrame({
    "miasto": ["Kraków", "Gdańsk", "Łódź", "Kraków"],
    "karta": ["tak", "nie", "tak", "nie"],
})

# 2. Kodowanie 0 / 1
enc = OneHotEncoder(
    drop={D},
    sparse_output=False,
)
wynik = enc.fit_transform(klienci)

# 3. Wynik
print(enc.get_feature_names_out())
print(wynik)''',
            kontrolki=[dict(param='D', typ='przelacznik', etykieta='drop', opcje=[['None (domyślnie)', 'None'], ['"first"', '"first"'], ['"if_binary"', '"if_binary"']], wartosc='None')],
            rysunek='tabela',
            dane=("_rys = {'tabele': [{'tytul': 'wynik (' + str(wynik.shape[1]) + ' kolumn)', 'kolumny': [str(k) for k in enc.get_feature_names_out()], 'wiersze': [[int(v) for v in r] for r in wynik],\n"
                  "                     'indeks': ['Kraków, tak', 'Gdańsk, nie', 'Łódź, tak', 'Kraków, nie']}],\n"
                  "        'opis': '<p><b>Wybrane — drop={D}:</b> ' + str(wynik.shape[1]) + ' kolumn.</p>',\n"
                  "        'porownaj': {'kolumn': int(wynik.shape[1])}}"),
            pulapki=[dict(etykieta='"first"', ustaw={'D': '"first"'}, uwaga='drop="first": znika pierwsza kategoria każdej cechy (alfabetycznie) — Gdańsk i „nie”. Zostają 3 kolumny; Gdańsk bez karty to wiersz [0, 0, 0]. Potrzebne w regresji liniowej / statsmodels; drzewom niepotrzebne.'),
                     dict(etykieta='"if_binary"', ustaw={'D': '"if_binary"'}, uwaga='drop="if_binary": jedna kolumna mniej tylko dla karty (tak / nie → jedna kolumna karta_tak), miasto zostaje w całości — 4 kolumny.')],
        ),
    ),
    'categories_': dict(
        krotko='lista kategorii z treningu (osobno dla każdej kolumny) — z nich powstają kolumny 0 / 1',
        tez_w=[('OrdinalEncoder', 'tak samo — numer kategorii = jej miejsce na liście'), ('TargetEncoder', 'tak samo'),
               ('pd.Categorical', 'podobne pod nazwą .cat.categories')],
        sterowanie_tytul=_tytul('dane treningu', 'OneHotEncoder'),
        sterowanie=dict(
            szablon='''import pandas as pd
from sklearn.preprocessing import OneHotEncoder

# 1. Trening: miasta klientów
trening = pd.DataFrame({"miasto": {M}})

# 2. Enkoder uczy się kategorii
enc = OneHotEncoder(sparse_output=False)
enc.fit(trening)

# 3. Co zapamiętał
print(enc.categories_)
print("kolumn po kodowaniu:", len(enc.get_feature_names_out()))''',
            kontrolki=[dict(param='M', typ='przelacznik', etykieta='miasta w treningu', opcje=[
                ['Kraków, Gdańsk, Łódź', '["Kraków", "Gdańsk", "Łódź", "Kraków"]'],
                ['bez Łodzi', '["Kraków", "Gdańsk", "Kraków", "Kraków"]'],
                ['z literówką „kraków”', '["Kraków", "Gdańsk", "Łódź", "kraków"]']], wartosc='["Kraków", "Gdańsk", "Łódź", "Kraków"]')],
            rysunek='tabela',
            dane=("_k = [str(x) for x in enc.categories_[0]]\n"
                  "_rys = {'tabele': [{'tytul': 'categories_[0]', 'kolumny': ['nr', 'kategoria'], 'wiersze': [[i, k] for i, k in enumerate(_k)]}],\n"
                  "        'opis': '<p>Enkoder zna <b>' + str(len(_k)) + '</b> kategorie — tyle będzie kolumn 0 / 1. Kolejność alfabetyczna (duże litery przed małymi).</p>',\n"
                  "        'porownaj': {'kategorii': len(_k)}}"),
            pulapki=[dict(etykieta='w treningu brak Łodzi', ustaw={'M': '["Kraków", "Gdańsk", "Kraków", "Kraków"]'}, uwaga='Bez Łodzi w treningu categories_ ma tylko 2 miasta (2 kolumny). Klient z Łodzi w teście = nieznana kategoria → błąd albo same zera (handle_unknown). Znasz pełną listę? Podaj ją w categories=[[…]].'),
                     dict(etykieta='literówka', ustaw={'M': '["Kraków", "Gdańsk", "Łódź", "kraków"]'}, uwaga='„kraków” małą literą to dla enkodera INNE miasto: 4 kategorie, 4 kolumny. Ujednolić wielkość liter przed fit: df["miasto"].str.strip().str.title().')],
        ),
    ),
    # ======================================================================== SimpleImputer
    'strategy': dict(
        krotko='czym wypełnić braki: "mean" (domyślnie), "median", "most_frequent", "constant"',
        gdy_nie={'SimpleImputer': '"mean" — średnia z treningu; jeden bardzo duży dochód potrafi ją mocno zawyżyć.'},
        tez_w=[('DummyRegressor / DummyClassifier', 'INNE znaczenie: sposób „głupiej” prognozy ("mean", "median", "most_frequent"…)'),
               ('df.fillna', 'ta sama idea ręcznie: df["dochod"].fillna(df["dochod"].median())')],
        sterowanie_tytul=_tytul('strategy', 'SimpleImputer'),
        sterowanie=dict(
            szablon='''import numpy as np
from sklearn.impute import SimpleImputer

# 1. Dane: miesięczny dochód 5 osób (zł); jednej brakuje, jedna to prezes
dochod = np.array([[3000], [3500], [4000], [np.nan], [50000]])

# 2. Imputer: czym wypełnić brak
imp = SimpleImputer(
    strategy={S},
)
wynik = imp.fit_transform(dochod).ravel()

# 3. Wynik
print("statistics_:", imp.statistics_)
print("po wypełnieniu:", wynik)''',
            kontrolki=[dict(param='S', typ='przelacznik', etykieta='strategy', opcje=[['"mean" (domyślnie)', '"mean"'], ['"median"', '"median"'], ['"most_frequent"', '"most_frequent"'], ['"constant"', '"constant"']], wartosc='"mean"')],
            rysunek='slupki',
            dane=("_rys = {'slupki': [['osoba ' + str(i + 1), float(min(v, 20000)), '#a8442f' if i == 3 else None] for i, v in enumerate(wynik)],\n"
                  "        'opis': '<p><b>Wybrane — strategy={S}:</b> brak (osoba 4, czerwony słupek) → <b>' + format(float(wynik[3]), 'g') + ' zł</b>. Słupki ucięte na 20 000 zł, żeby było widać zwykłe dochody.</p>',\n"
                  "        'porownaj': {'wpisane w brak': float(wynik[3])}}"),
            pulapki=[dict(etykieta='"median"', ustaw={'S': '"median"'}, uwaga='Średnia (domyślnie) z dochodów 3000, 3500, 4000 i 50 000 (prezes) to 15 125 zł — brak wypełniony kwotą, której nikt prawie nie zarabia. Mediana = 3750 zł, bliska typowym dochodom. Przy odstających wybieraj "median".'),
                     dict(etykieta='"constant"', ustaw={'S': '"constant"'}, uwaga='"constant" bez fill_value wpisuje 0 — osoba bez danych dostaje dochód 0 zł. Ma sens tylko wtedy, gdy brak naprawdę znaczy „zero” (np. 0 zakupów); inaczej podaj fill_value.')],
        ),
    ),
    'statistics_': dict(
        krotko='liczba (albo tekst) wpisywana w braki — osobno dla każdej kolumny, z treningu',
        tez_w=[('KNNImputer', 'nie ma — każdy brak wypełnia inaczej (średnia z k najbliższych wierszy)')],
        sterowanie_tytul=_tytul('typ kolumny i strategy', 'SimpleImputer'),
        sterowanie=dict(
            szablon='''import numpy as np
import pandas as pd
from sklearn.impute import SimpleImputer

# 1. Dane: jedna kolumna z brakiem
dane = pd.DataFrame({"kolumna": {K}})

# 2. Imputer uczy się, czym wypełniać
imp = SimpleImputer(
    strategy={S},
)
imp.fit(dane)

# 3. Co zapamiętał
print("statistics_:", imp.statistics_)
print("po wypełnieniu:", imp.transform(dane).ravel())''',
            kontrolki=[dict(param='K', typ='przelacznik', etykieta='kolumna', opcje=[['liczby', '[2, 4, 4, np.nan]'], ['tekst (miasto)', '["Kraków", "Gdańsk", "Kraków", np.nan]']], wartosc='[2, 4, 4, np.nan]'),
                       dict(param='S', typ='przelacznik', etykieta='strategy', opcje=[['"mean" (domyślnie)', '"mean"'], ['"most_frequent"', '"most_frequent"']], wartosc='"mean"')],
            dane=_BLAD + _wciecie("_rys = {'opis': '<p>statistics_ = <b>' + str(list(imp.statistics_)) + '</b> — to wpisze w każdy brak tej kolumny (w treningu i w teście).</p>',\n"
                                  "        'porownaj': {'statistics_': str(list(imp.statistics_))}}"),
            pulapki=[dict(etykieta='tekst + "mean"', ustaw={'K': '["Kraków", "Gdańsk", "Kraków", np.nan]'}, blad='ValueError', uwaga='Kolumna z tekstem i domyślne "mean" → ValueError „Cannot use mean strategy with non-numeric data”. Średniej z miast nie da się policzyć.'),
                     dict(etykieta='tekst + "most_frequent"', ustaw={'K': '["Kraków", "Gdańsk", "Kraków", np.nan]', 'S': '"most_frequent"'}, uwaga='"most_frequent" działa na tekstach: statistics_ = [\'Kraków\'] (najczęstsze miasto) i w brak wpisuje Kraków. Dla kolumn tekstowych "most_frequent" albo "constant" z fill_value="brak".')],
        ),
    ),
    # ======================================================================== ColumnTransformer
    'remainder': dict(
        krotko='"drop" (domyślnie) = kolumny spoza listy znikają; "passthrough" = przechodzą bez zmian',
        gdy_nie={'ColumnTransformer': '"drop" — każda kolumna, której nie wymieniłeś w żadnym kroku, po cichu znika z wyniku.'},
        tez_w=[('make_column_transformer', 'tak samo (remainder="drop" domyślnie)')],
        sterowanie_tytul=_tytul('remainder', 'ColumnTransformer; w tle — verbose_feature_names_out'),
        sterowanie=dict(
            szablon='''import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, StandardScaler

# 1. Dane: 3 kolumny
X = pd.DataFrame({
    "metraz": [30, 45, 60, 80],
    "miasto": ["A", "B", "A", "C"],
    "pietro": [1, 2, 3, 4],
})

# 2. Kroki tylko dla metrażu i miasta — piętra nie wymieniamy
ct = ColumnTransformer(
    [("liczby", StandardScaler(), ["metraz"]),
     ("tekst", OneHotEncoder(), ["miasto"])],
    remainder={R},
    verbose_feature_names_out={V},
)
wynik = ct.fit_transform(X)

# 3. Wynik
print(ct.get_feature_names_out())
print(wynik.shape)''',
            kontrolki=[dict(param='R', typ='przelacznik', etykieta='remainder', opcje=[['"drop" (domyślnie)', '"drop"'], ['"passthrough"', '"passthrough"']], wartosc='"drop"'),
                       dict(param='V', typ='przelacznik', etykieta='verbose_feature_names_out (tło)', opcje=[['True (domyślnie)', 'True'], ['False', 'False']], wartosc='True')],
            rysunek='tabela',
            dane=("_rys = {'tabele': [{'tytul': 'wynik: ' + str(wynik.shape[0]) + ' × ' + str(wynik.shape[1]), 'kolumny': [str(k) for k in ct.get_feature_names_out()], 'wiersze': [[round(float(v), 2) for v in r] for r in wynik]}],\n"
                  "        'opis': '<p><b>Wybrane — remainder={R}:</b> ' + ('piętro <b>zniknęło</b> z wyniku.' if wynik.shape[1] == 4 else 'piętro przeszło <b>bez zmian</b> (nie jest skalowane).') + '</p>',\n"
                  "        'porownaj': {'kolumn': int(wynik.shape[1])}}"),
            pulapki=[dict(etykieta='"passthrough"', ustaw={'R': '"passthrough"'}, uwaga='"passthrough": piętro wraca jako 5. kolumna (remainder__pietro) — ale bez żadnej zmiany: nieskalowane, w innych jednostkach niż metraż. Domyślne "drop" wyrzuca je po cichu — sprawdzaj get_feature_names_out().'),
                     dict(etykieta='"passthrough" + krótkie nazwy', ustaw={'R': '"passthrough"', 'V': 'False'}, uwaga='verbose_feature_names_out=False: nazwy bez przedrostków — metraz, miasto_A … pietro. Wygodne do wykresu ważności cech; z przedrostkami (domyślnie) widać, który krok zrobił kolumnę.')],
        ),
    ),
    # ======================================================================== Pipeline
    'named_steps': dict(
        krotko='kroki potoku po nazwie: pipe.named_steps["model"].coef_',
        tez_w=[('Pipeline (skrót)', 'to samo krócej: pipe["model"] albo pipe[-1] (ostatni krok)'),
               ('ColumnTransformer', 'podobne pod nazwą named_transformers_')],
        sterowanie_tytul=_tytul('do którego kroku zaglądasz', 'Pipeline; w tle — czy w potoku jest skaler'),
        sterowanie=dict(
            szablon='''import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

# 1. Dane: godziny nauki → zdał (1) / nie zdał (0)
X = pd.DataFrame({"godziny": [1, 2, 3, 4, 5, 6, 7, 8]})
y = [0, 0, 0, 1, 0, 1, 1, 1]

# 2. Potok: skaler → model
pipe = Pipeline([
    ("skaler", {S}),
    ("model", LogisticRegression()),
])
pipe.fit(X, y)

# 3. Zaglądamy do kroku
print({K})''',
            kontrolki=[dict(param='K', typ='przelacznik', etykieta='co wypisać', opcje=[['named_steps["model"].coef_', 'pipe.named_steps["model"].coef_.round(3)'],
                                                                                       ['named_steps["skaler"].mean_', 'pipe.named_steps["skaler"].mean_'],
                                                                                       ['pipe.coef_ (bez named_steps)', 'pipe.coef_']], wartosc='pipe.named_steps["model"].coef_.round(3)'),
                       dict(param='S', typ='przelacznik', etykieta='krok „skaler” (tło)', opcje=[['StandardScaler()', 'StandardScaler()'], ['"passthrough" (bez skalowania)', '"passthrough"']], wartosc='StandardScaler()')],
            dane=_BLAD + _wciecie("_c = float(pipe.named_steps['model'].coef_[0][0])\n"
                                  "_rys = {'opis': '<p>Współczynnik godzin w modelu: <b>' + format(_c, '.3f') + '</b> — ' + ('na godzinach PO skalowaniu (1 jednostka = jedno odchylenie, ok. 2.3 godziny).' if '{S}' != '\"passthrough\"' else 'na zwykłych godzinach (nie skalowanych).') + '</p>',\n"
                                  "        'porownaj': {'coef_ modelu': round(_c, 3)}}"),
            pulapki=[dict(etykieta='pipe.coef_', ustaw={'K': 'pipe.coef_'}, blad='AttributeError', uwaga='Pipeline sam nie ma coef_ → AttributeError „\'Pipeline\' object has no attribute \'coef_\'”. Atrybuty modelu są w kroku: pipe.named_steps["model"].coef_ (albo krócej pipe["model"].coef_).'),
                     dict(etykieta='coef_ bez skalera', ustaw={'S': '"passthrough"'}, uwaga='Bez skalera („passthrough”) współczynnik godzin = 0.868, ze skalerem 1.131. To ten sam model, ale coef_ ze skalerem działa na godzinach PRZELICZONYCH (1 jednostka = jedno odchylenie, ok. 2.3 godziny), nie na zwykłych godzinach — czytając coef_ sprawdź, co stoi przed modelem.')],
        ),
    ),
    # ======================================================================== GridSearchCV / RandomizedSearchCV
    'cv': dict(
        krotko='na ile części dzielić dane w walidacji krzyżowej (domyślnie 5)',
        gdy_nie={'GridSearchCV': '5 — dla klasyfikacji StratifiedKFold (każda część ma te same proporcje klas), bez mieszania.',
                 'RandomizedSearchCV': 'tak samo: 5 części.'},
        tez_w=[('cross_val_score / cross_validate', 'tak samo (domyślnie 5)'), ('RidgeCV / LassoCV', 'tak samo, ale RidgeCV domyślnie liczy szybki wariant „zostaw jeden”')],
        sterowanie_tytul=_tytul('cv', 'GridSearchCV'),
        sterowanie=dict(
            szablon='''from sklearn.datasets import make_classification
from sklearn.model_selection import GridSearchCV
from sklearn.tree import DecisionTreeClassifier

# 1. Dane: 80 klientów, 5 cech
X, y = make_classification(n_samples=80, n_features=5, random_state=0)

# 2. Strojenie: 4 głębokości drzewa, każda sprawdzona na cv częściach
szukaj = GridSearchCV(
    DecisionTreeClassifier(random_state=0),
    {"max_depth": [1, 2, 3, 5]},
    cv={C},
)
szukaj.fit(X, y)

# 3. Wynik
print("best_params_:", szukaj.best_params_)
print(f"best_score_: {szukaj.best_score_:.3f}")
print("uczeń modelu:", 4 * szukaj.n_splits_ + 1)''',
            kontrolki=[dict(param='C', typ='przelacznik', etykieta='cv', opcje=[['3', '3'], ['5 (domyślnie)', '5'], ['10', '10']], wartosc='5')],
            rysunek='slupki',
            dane=("import pandas as _pd\n_r = _pd.DataFrame(szukaj.cv_results_)\n"
                  "_rys = {'slupki': [['max_depth=' + str(d), float(s), '#a8442f' if d == szukaj.best_params_['max_depth'] else None] for d, s in zip(_r['param_max_depth'], _r['mean_test_score'])],\n"
                  "        'opis': '<p><b>Wybrane — cv={C}:</b> słupki = średni wynik walidacji każdej głębokości (czerwony = najlepszy). Model uczony ' + str(4 * szukaj.n_splits_ + 1) + ' razy.</p>',\n"
                  "        'porownaj': {'najlepsze max_depth': szukaj.best_params_['max_depth'], 'best_score_': round(float(szukaj.best_score_), 3), 'uczeń': 4 * szukaj.n_splits_ + 1}}"),
            pulapki=[dict(etykieta='cv=3', ustaw={'C': '3'}, uwaga='cv=3: najlepsza głębokość 2 (best_score_ 0.850) zamiast 3 (0.863 przy cv=5), model uczony 13 razy zamiast 21. Przy 80 wierszach wynik zależy od tego, jak przypadkiem podzielono dane.'),
                     dict(etykieta='cv=10', ustaw={'C': '10'}, uwaga='cv=10: zwycięża głębokość 1 (0.812), uczeń 41 — dwa razy dłużej niż cv=5. Przy małych danych (80 wierszy) każda część ma tylko 8 wierszy i „najlepsze” ustawienie skacze z cv na cv. Zostań przy 5, a przy niepewności powtórz z innym podziałem.')],
        ),
    ),
    'scoring': dict(
        gdy_nie={'GridSearchCV': 'None = model.score: dla klasyfikatora trafność (accuracy), dla regresji R².',
                 'RandomizedSearchCV': 'tak samo: model.score.'},
        tez_w=[('cross_val_score / cross_validate', 'tak samo; cross_validate przyjmuje też listę miar naraz')],
        sterowanie_tytul=_tytul('scoring', 'GridSearchCV; dane: 10% klientów odchodzi'),
        sterowanie=dict(
            szablon='''from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import GridSearchCV

# 1. Dane: 300 klientów, tylko ok. 10% odchodzi (klasa 1)
X, y = make_classification(n_samples=300, n_features=5, weights=[0.9], random_state=8)

# 2. Strojenie: czy ważyć rzadką klasę mocniej
szukaj = GridSearchCV(
    LogisticRegression(),
    {"class_weight": [None, "balanced"]},
    scoring={S},
)
szukaj.fit(X, y)

# 3. Wynik
print("best_params_:", szukaj.best_params_)
print(f"best_score_: {szukaj.best_score_:.3f}")''',
            kontrolki=[dict(param='S', typ='przelacznik', etykieta='scoring', opcje=[['"accuracy" (= domyślnie)', '"accuracy"'], ['"f1"', '"f1"'], ['"roc_auc"', '"roc_auc"']], wartosc='"accuracy"')],
            rysunek='slupki',
            dane=("import pandas as _pd\n_r = _pd.DataFrame(szukaj.cv_results_)\n"
                  "_rys = {'slupki': [['class_weight=' + str(c), float(s), '#a8442f' if c == szukaj.best_params_['class_weight'] else None] for c, s in zip(_r['param_class_weight'], _r['mean_test_score'])],\n"
                  "        'opis': '<p><b>Wybrane — scoring={S}:</b> słupki = wynik obu ustawień tą miarą (czerwony = zwycięzca).</p>',\n"
                  "        'porownaj': {'najlepsze class_weight': str(szukaj.best_params_['class_weight']), 'best_score_': round(float(szukaj.best_score_), 3)}}"),
            pulapki=[dict(etykieta='"f1"', ustaw={'S': '"f1"'}, uwaga='Przy 10% odchodzących trafność (domyślnie) wybiera class_weight=None (0.917) — model może prawie zawsze mówić „zostaje”. scoring="f1" patrzy na rzadką klasę i wybiera "balanced" (f1 = 0.506). Miara decyduje, który model „wygrywa”.'),
                     dict(etykieta='"roc_auc"', ustaw={'S': '"roc_auc"'}, uwaga='roc_auc też wybiera "balanced" (0.912). Uwaga: best_score_ to liczba w wybranej mierze — 0.917 trafności i 0.506 f1 nie są porównywalne.')],
        ),
    ),
    'best_params_': dict(
        krotko='najlepszy zestaw ustawień spośród sprawdzonych (słownik)',
        tez_w=[('RandomizedSearchCV', 'tak samo'), ('RidgeCV / LassoCV', 'podobne pod nazwą alpha_')],
        sterowanie_tytul=_tytul('siatkę (param_grid)', 'GridSearchCV'),
        sterowanie=dict(
            szablon='''from sklearn.datasets import make_classification
from sklearn.model_selection import GridSearchCV
from sklearn.tree import DecisionTreeClassifier

# 1. Dane: 300 klientów, 8 cech
X, y = make_classification(n_samples=300, n_features=8, n_informative=6, random_state=7)

# 2. Strojenie głębokości drzewa — które wartości sprawdzić?
szukaj = GridSearchCV(
    DecisionTreeClassifier(random_state=0),
    {"max_depth": {G}},
)
szukaj.fit(X, y)

# 3. Wynik
print("best_params_:", szukaj.best_params_)
print(f"best_score_: {szukaj.best_score_:.3f}")''',
            kontrolki=[dict(param='G', typ='przelacznik', etykieta='param_grid', opcje=[['[1, 2, 3]', '[1, 2, 3]'], ['[1, 2, 3, 5, 8, 12]', '[1, 2, 3, 5, 8, 12]'], ['[None]', '[None]']], wartosc='[1, 2, 3, 5, 8, 12]')],
            rysunek='slupki',
            dane=("import pandas as _pd\n_r = _pd.DataFrame(szukaj.cv_results_)\n"
                  "_rys = {'slupki': [['max_depth=' + str(d), float(s), '#a8442f' if d == szukaj.best_params_['max_depth'] else None] for d, s in zip(_r['param_max_depth'], _r['mean_test_score'])],\n"
                  "        'opis': '<p>best_params_ = <b>' + str(szukaj.best_params_) + '</b> — najlepszy z tego, co było w siatce (czerwony słupek). Wartości spoza siatki nie były sprawdzane.</p>',\n"
                  "        'porownaj': {'best_params_': str(szukaj.best_params_), 'best_score_': round(float(szukaj.best_score_), 3)}}"),
            pulapki=[dict(etykieta='najlepszy na brzegu siatki', ustaw={'G': '[1, 2, 3]'}, uwaga='Siatka [1, 2, 3]: wygrywa 3 — ostatnia wartość, best_score_ 0.593. Przy szerszej siatce najlepsza była 12 (0.730). Gdy zwycięzca leży na brzegu siatki, poszerz ją — najlepsze może być dalej.'),
                     dict(etykieta='siatka z jedną wartością', ustaw={'G': '[None]'}, uwaga="Siatka z jedną wartością [None] nic nie wybiera: best_params_ = {'max_depth': None} z definicji (0.727). To tylko walidacja krzyżowa jednego ustawienia.")],
        ),
    ),
    'best_score_': dict(
        krotko='średni wynik walidacji krzyżowej najlepszego zestawu (nie wynik na teście!)',
        tez_w=[('RandomizedSearchCV', 'tak samo'), ('cross_val_score', 'to samo dla jednego zestawu: cross_val_score(…).mean()')],
        sterowanie_tytul=_tytul('ilość danych', 'GridSearchCV; obok — wynik na osobnym teście'),
        sterowanie=dict(
            szablon='''from sklearn.datasets import make_classification
from sklearn.model_selection import GridSearchCV, train_test_split
from sklearn.tree import DecisionTreeClassifier

# 1. Dane: {N} klientów + osobny test (30%)
X, y = make_classification(n_samples={N}, n_features=10, n_informative=3, flip_y=0.15, random_state=1)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)

# 2. Strojenie aż 3 parametrów naraz (36 zestawów)
szukaj = GridSearchCV(
    DecisionTreeClassifier(random_state=0),
    {"max_depth": [1, 2, 3, 4, 6, 8], "min_samples_leaf": [1, 5, 10], "criterion": ["gini", "entropy"]},
)
szukaj.fit(X_train, y_train)

# 3. Walidacja vs test
print(f"best_score_ (walidacja): {szukaj.best_score_:.3f}")
print(f"test: {szukaj.score(X_test, y_test):.3f}")''',
            kontrolki=[dict(param='N', typ='przelacznik', etykieta='klientów', opcje=[['60', '60'], ['300', '300'], ['2000', '2000']], wartosc='300')],
            rysunek='slupki',
            dane=("_t = szukaj.score(X_test, y_test)\n"
                  "_rys = {'slupki': [['best_score_ (walidacja)', float(szukaj.best_score_), '#4a7a96'], ['test', float(_t), '#a8442f']],\n"
                  "        'opis': '<p>' + str({N}) + ' klientów: walidacja ' + format(float(szukaj.best_score_), '.3f') + ', test ' + format(float(_t), '.3f') + ' — różnica ' + format(float(szukaj.best_score_ - _t), '+.3f') + '.</p>',\n"
                  "        'porownaj': {'best_score_': round(float(szukaj.best_score_), 3), 'test': round(float(_t), 3)}}"),
            pulapki=[dict(etykieta='mało danych', ustaw={'N': '60'}, uwaga='60 klientów, 36 zestawów: best_score_ = 0.903, a test tylko 0.611. Przy małych danych wybór „najlepszego” z wielu zestawów trafia w przypadek — best_score_ jest za optymistyczny. Prawdziwy wynik daje osobny test.'),
                     dict(etykieta='dużo danych', ustaw={'N': '2000'}, uwaga='2000 klientów: walidacja 0.843, test 0.838 — prawie to samo. Im więcej danych, tym bardziej best_score_ przypomina wynik na nowych danych (przy 300: 0.805 vs 0.733).')],
        ),
    ),
    'n_iter': dict(
        krotko='ile losowych zestawów sprawdzić (domyślnie 10) — więcej = dokładniej, ale dłużej',
        gdy_nie={'RandomizedSearchCV': '10 losowych zestawów (przy 5 częściach cv = 50 uczeń + 1).'},
        tez_w=[('HalvingRandomSearchCV', 'podobne pod nazwą n_candidates'),
               ('MLPClassifier / Perceptron', 'INNE znaczenie: n_iter_ (z podkreślnikiem) = ile epok naprawdę wykonano')],
        sterowanie_tytul=_tytul('n_iter', 'RandomizedSearchCV'),
        sterowanie=dict(
            szablon='''from scipy.stats import randint
from sklearn.datasets import make_classification
from sklearn.model_selection import RandomizedSearchCV
from sklearn.tree import DecisionTreeClassifier

# 1. Dane: 300 klientów, 8 cech
X, y = make_classification(n_samples=300, n_features=8, n_informative=6, random_state=7)

# 2. Losowe strojenie: 2 parametry, 19 × 40 = 760 możliwych zestawów
szukaj = RandomizedSearchCV(
    DecisionTreeClassifier(random_state=0),
    {"max_depth": randint(1, 20), "min_samples_leaf": randint(1, 41)},
    n_iter={I},
    random_state=3,
)
szukaj.fit(X, y)

# 3. Wynik
print("best_params_:", szukaj.best_params_)
print(f"best_score_: {szukaj.best_score_:.3f}")''',
            kontrolki=[dict(param='I', typ='przelacznik', etykieta='n_iter', opcje=[['3', '3'], ['10 (domyślnie)', '10'], ['30', '30']], wartosc='10')],
            rysunek='slupki',
            dane=("import pandas as _pd\n_r = _pd.DataFrame(szukaj.cv_results_).sort_values('mean_test_score')\n"
                  "_rys = {'slupki': [['głęb. ' + str(d) + ', liść ' + str(l), float(s)] for d, l, s in zip(_r['param_max_depth'], _r['param_min_samples_leaf'], _r['mean_test_score'])][-10:],\n"
                  "        'opis': '<p><b>Wybrane — n_iter={I}:</b> sprawdzono ' + str(len(_r)) + ' losowych zestawów z 760 (słupki: najlepsze 10, ostatni = zwycięzca). best_score_ = ' + format(float(szukaj.best_score_), '.3f') + '.</p>',\n"
                  "        'porownaj': {'best_score_': round(float(szukaj.best_score_), 3), 'sprawdzonych zestawów': len(_r)}}"),
            pulapki=[dict(etykieta='n_iter=3', ustaw={'I': '3'}, uwaga='n_iter=3: tylko 3 losowe zestawy z 760 — best_score_ 0.643 (przy 10: 0.683). Losowanie łatwo omija dobre ustawienia.'),
                     dict(etykieta='n_iter=30', ustaw={'I': '30'}, uwaga='n_iter=30: best_score_ 0.720, ale model uczony 151 razy zamiast 51. Więcej losowań = lepsza szansa trafienia dobrych ustawień, za cenę czasu.')],
        ),
    ),
    # ======================================================================== statsmodels
    'cov_type': dict(
        krotko='jak liczyć błędy standardowe: "nonrobust" (zwykłe) albo "HC3" (odporne na „lejek” reszt)',
        gdy_nie={'sm.OLS(…).fit': '"nonrobust" — zakłada, że rozrzut reszt jest wszędzie taki sam; przy „lejku” p-value bywa za małe.'},
        tez_w=[('sm.Logit(…).fit', 'tak samo (cov_type="HC0" itd.)'), ('smf.ols(…).fit', 'tak samo')],
        sterowanie_tytul=_tytul('cov_type', 'sm.OLS(…).fit'),
        sterowanie=dict(
            szablon='''import numpy as np
import statsmodels.api as sm

# 1. Dane: 30 sklepów — sprzedaż a reklama; u dużych rozrzut rośnie („lejek”)
rng = np.random.default_rng(50)
reklama = rng.uniform(1, 10, 30)
sprzedaz = 5 + 0.3 * reklama + rng.normal(0, 0.5, 30) * reklama

# 2. Model i sposób liczenia błędów
wynik = sm.OLS(sprzedaz, sm.add_constant(reklama)).fit(
    cov_type={T},
)

# 3. Współczynnik reklamy: ten sam; błąd i p-value — zależą od cov_type
print(f"coef: {wynik.params[1]:.3f}")
print(f"bse:  {wynik.bse[1]:.3f}")
print(f"p:    {wynik.pvalues[1]:.4f}")''',
            kontrolki=[dict(param='T', typ='przelacznik', etykieta='cov_type', opcje=[['"nonrobust" (domyślnie)', '"nonrobust"'], ['"HC3"', '"HC3"'], ['"HC1"', '"HC1"']], wartosc='"nonrobust"')],
            rysunek='slupki',
            dane=("_rys = {'slupki': [['coef reklamy', float(wynik.params[1])], ['bse', float(wynik.bse[1]), '#4a7a96'], ['p-value', float(wynik.pvalues[1]), '#a8442f']],\n"
                  "        'opis': '<p><b>Wybrane — cov_type={T}:</b> współczynnik ' + format(float(wynik.params[1]), '.3f') + ' (taki sam przy każdym cov_type), błąd ' + format(float(wynik.bse[1]), '.3f') + ', p = <b>' + format(float(wynik.pvalues[1]), '.4f') + '</b> ' + ('(istotny przy 0.05)' if wynik.pvalues[1] < 0.05 else '(NIE istotny przy 0.05)') + '.</p>',\n"
                  "        'porownaj': {'coef': round(float(wynik.params[1]), 3), 'bse': round(float(wynik.bse[1]), 3), 'p': round(float(wynik.pvalues[1]), 4)}}"),
            pulapki=[dict(etykieta='"HC3"', ustaw={'T': '"HC3"'}, uwaga='Współczynnik ten sam (0.610), ale przy „lejku” odporny błąd HC3 = 0.376 zamiast 0.252 i p rośnie z 0.0222 do 0.1049 — reklama przestaje być istotna. Zwykły błąd (nonrobust) był zaniżony.'),
                     dict(etykieta='"HC1"', ustaw={'T': '"HC1"'}, uwaga='HC1: błąd 0.341, p = 0.0737 — też ponad 0.05. Warianty HC różnią się poprawką dla małych prób; przy 30 wierszach HC3 jest najostrożniejszy.')],
        ),
    ),
    'params / bse / tvalues / pvalues': dict(
        krotko='współczynniki (params) i ich p-value (pvalues) — czy cecha naprawdę wpływa na wynik',
        tez_w=[('LinearRegression / LogisticRegression', 'podobne: coef_ i intercept_ — ale bez bse i pvalues'),
               ('sm.Logit', 'tak samo; params działają na log-szanse')],
        sterowanie_tytul=_tytul('szum w danych i liczbę wierszy', 'sm.OLS(…).fit'),
        sterowanie=dict(
            szablon='''import numpy as np
import statsmodels.api as sm

# 1. Dane: {N} mieszkań; prawda: każdy m² = +3 tys. zł, do tego przypadkowy „szum” ±{S}
rng = np.random.default_rng(2)
metraz = rng.uniform(30, 90, {N})
cena = 50 + 3 * metraz + rng.normal(0, {S}, {N})

# 2. Model
wynik = sm.OLS(cena, sm.add_constant(metraz)).fit()

# 3. Współczynnik metrażu i jego statystyki
print(f"params:  {wynik.params[1]:.2f}")
print(f"bse:     {wynik.bse[1]:.2f}")
print(f"tvalues: {wynik.tvalues[1]:.1f}")
print(f"pvalues: {wynik.pvalues[1]:.4f}")''',
            kontrolki=[dict(param='S', typ='przelacznik', etykieta='szum (tys. zł)', opcje=[['10', '10'], ['60', '60'], ['200', '200']], wartosc='10'),
                       dict(param='N', typ='przelacznik', etykieta='mieszkań', opcje=[['10', '10'], ['200', '200']], wartosc='10')],
            rysunek='slupki',
            dane=("_rys = {'slupki': [['prawda', 3.0, '#4a7a96'], ['params', float(wynik.params[1])], ['params − 2·bse', float(wynik.params[1] - 2 * wynik.bse[1])], ['params + 2·bse', float(wynik.params[1] + 2 * wynik.bse[1])]],\n"
                  "        'opis': '<p>Wyszło <b>' + format(float(wynik.params[1]), '.2f') + '</b> tys. zł za m² (prawda: 3), ± ' + format(float(2 * wynik.bse[1]), '.2f') + ' (2·bse). p = <b>' + format(float(wynik.pvalues[1]), '.4f') + '</b> ' + ('— efekt wykryty.' if wynik.pvalues[1] < 0.05 else '— efektu NIE wykryto, choć istnieje.') + '</p>',\n"
                  "        'porownaj': {'params': round(float(wynik.params[1]), 2), 'bse': round(float(wynik.bse[1]), 2), 'pvalues': round(float(wynik.pvalues[1]), 4)}}"),
            pulapki=[dict(etykieta='duży szum, mało danych', ustaw={'S': '200'}, uwaga='Szum ±200 tys. zł przy 10 mieszkaniach: params = 2.56 (prawda 3), ale bse = 2.61, t = 1.0, p = 0.3564 — efektu nie wykryto, choć istnieje. Duże p nie znaczy „brak efektu”, tylko „za mało danych, żeby go zobaczyć”.'),
                     dict(etykieta='duży szum, dużo danych', ustaw={'S': '200', 'N': '200'}, uwaga='Ten sam szum, ale 200 mieszkań: bse spada do 0.85, t = 3.1, p = 0.0022 — efekt wykryty. Więcej danych zmniejsza bse (mniej więcej jak 1 / √n).')],
        ),
    ),
    'rsquared / rsquared_adj / fvalue / f_pvalue': dict(
        krotko='R² — jaka część różnic w y jest wyjaśniona przez model (1 = całość, 0 = nic)',
        tez_w=[('LinearRegression', 'podobne: model.score(X, y) = R² (bez rsquared_adj i testu F)'),
               ('sm.Logit', 'INNE: zamiast R² jest pseudo-R² (prsquared) i llr_pvalue')],
        sterowanie_tytul=_tytul('liczbę cech-śmieci', 'sm.OLS(…).fit'),
        sterowanie=dict(
            szablon='''import numpy as np
import statsmodels.api as sm

# 1. Dane: 12 mieszkań, cena zależy tylko od metrażu; dokładamy {K} kolumn czystego przypadku
rng = np.random.default_rng(6)
metraz = rng.uniform(30, 90, 12)
cena = 50 + 3 * metraz + rng.normal(0, 25, 12)
smieci = rng.normal(size=(12, {K}))
X = sm.add_constant(np.column_stack([metraz, smieci]))

# 2. Model
wynik = sm.OLS(cena, X).fit()

# 3. Ocena całego modelu
print(f"rsquared:     {wynik.rsquared:.3f}")
print(f"rsquared_adj: {wynik.rsquared_adj:.3f}")
print(f"f_pvalue:     {wynik.f_pvalue:.5f}")''',
            kontrolki=[dict(param='K', typ='przelacznik', etykieta='cech-śmieci', opcje=[['0', '0'], ['4', '4'], ['8', '8']], wartosc='0')],
            rysunek='slupki',
            dane=("_rys = {'slupki': [['rsquared', float(wynik.rsquared), '#4a7a96'], ['rsquared_adj', float(wynik.rsquared_adj), '#a8442f']],\n"
                  "        'opis': '<p>Metraż + ' + str({K}) + ' kolumn przypadku: R² = <b>' + format(float(wynik.rsquared), '.3f') + '</b>, adj R² = <b>' + format(float(wynik.rsquared_adj), '.3f') + '</b>, f_pvalue = ' + format(float(wynik.f_pvalue), '.5f') + '.</p>',\n"
                  "        'porownaj': {'rsquared': round(float(wynik.rsquared), 3), 'rsquared_adj': round(float(wynik.rsquared_adj), 3), 'f_pvalue': round(float(wynik.f_pvalue), 5)}}"),
            pulapki=[dict(etykieta='4 kolumny przypadku', ustaw={'K': '4'}, uwaga='4 kolumny czystego przypadku: R² rośnie z 0.773 do 0.786, a adj R² spada z 0.750 do 0.608. f_pvalue rośnie z 0.00016 do 0.04944. R² zawsze rośnie po dodaniu cechy — adj R² pokazuje, że te cechy szkodzą.'),
                     dict(etykieta='8 kolumn przypadku', ustaw={'K': '8'}, uwaga='8 kolumn przypadku przy 12 mieszkaniach: R² = 0.923 (prawie idealny!), adj R² = 0.575, a f_pvalue = 0.30340 — model jako całość nieistotny. Wysokie R² przy wielu cechach i małej próbie to przeuczenie.')],
        ),
    ),
}
