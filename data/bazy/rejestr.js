// REJESTR BAZ DANYCH — jedyne miejsce, gdzie deklaruje się bazę.
// Dodanie bazy = wrzucenie pliku data/bazy/<nazwa>.js (rejestrujący treść do
// window.BAZY_CSV['<plik>.csv']) + jeden wpis poniżej. python-runtime.js sam
// dociąga plik i zapisuje CSV do FS Pyodide, gdy kod komórki pasuje do `trigger`.
//
// Pola wpisu:
//   id        — unikalny identyfikator bazy
//   plik      — ścieżka do pliku .js z treścią CSV (ładowany leniwie)
//   pliki_csv — lista nazw plików CSV zapisywanych do FS (klucze w window.BAZY_CSV)
//   trigger   — wzorzec RegExp; gdy pasuje do kodu komórki, baza jest dociągana
//   poPythonie (opcjonalnie) — kod Pythona po zapisaniu CSV (np. patch loadera seaborn/sklearn)
window.REJESTR_BAZ = {
  wpisy: [
    // Zbiory wygenerowane przez autora (_dev/narzedzia/dane/generuj_zbiory.py); źródła wszystkich zbiorów: ZBIORY-DANYCH.md
    { id: 'game-sales', plik: 'data/bazy/game-sales.js', pliki_csv: ['game-sales.csv'], trigger: /game-sales/ },
    { id: 'shop-receipts', plik: 'data/bazy/shop-receipts.js', pliki_csv: ['shop-receipts.csv'], trigger: /shop-receipts/ },
    { id: 'house-sales', plik: 'data/bazy/house-sales.js', pliki_csv: ['house-sales.csv'], trigger: /house-sales/ },
    { id: 'movies-catalog', plik: 'data/bazy/movies-catalog.js', pliki_csv: ['movies-catalog.csv'], trigger: /movies-catalog/ },
    { id: 'online-orders', plik: 'data/bazy/online-orders.js', pliki_csv: ['online-orders.csv'], trigger: /online-orders/ },
    { id: 'diabetes-survey', plik: 'data/bazy/diabetes-survey.js', pliki_csv: ['diabetes-survey.csv'], trigger: /diabetes-survey/ },
    { id: 'flight-delays', plik: 'data/bazy/flight-delays.js', pliki_csv: ['flight-delays.csv'], trigger: /flight-delays/ },
    { id: 'songs-catalog', plik: 'data/bazy/songs-catalog.js', pliki_csv: ['songs-catalog.csv'], trigger: /songs-catalog/ },
    { id: 'energetyka', plik: 'data/bazy/energetyka.js', pliki_csv: ['energetyka.csv'], trigger: /energetyka/ },
    { id: 'student-performance', plik: 'data/bazy/student-performance.js', pliki_csv: ['student-performance.csv'], trigger: /student-performance/ },
    { id: 'squirrel',    plik: 'data/bazy/squirrel.js',    pliki_csv: ['squirrel.csv'],    trigger: /squirrel/ },
    { id: 'seoul-bike',  plik: 'data/bazy/seoul-bike.js', pliki_csv: ['SeoulBikeData.csv'], trigger: /SeoulBikeData/ },
    { id: 'titanic',     plik: 'data/bazy/titanic.js',     pliki_csv: ['titanic.csv'],     trigger: /titanic/ },
    // Nasze zbiory przykładowe (data/nasze-dane.js) — w Pythonie jako df_mieszkania, df_sklep, df_dojazdy, df_oceny, df_pogoda, df_miasta;
    // wersje angielskie (EN, runda 14; te same liczby): df_flats, df_shop, df_commute, df_grades, df_weather, df_cities.
    { id: 'nasze-dane', plik: 'data/nasze-dane.js',
      pliki_csv: ['mieszkania.csv', 'sklep.csv', 'dojazdy.csv', 'oceny.csv', 'pogoda.csv', 'miasta.csv',
        'flats.csv', 'shop.csv', 'commute.csv', 'grades.csv', 'weather.csv', 'cities.csv'],
      trigger: /\bdf_(mieszkania|sklep|dojazdy|oceny|pogoda|miasta|flats|shop|commute|grades|weather|cities)\b/,
      poPythonie: `
import pandas as pd
df_mieszkania = pd.read_csv("mieszkania.csv")
df_sklep = pd.read_csv("sklep.csv")
df_dojazdy = pd.read_csv("dojazdy.csv")
df_oceny = pd.read_csv("oceny.csv")
df_pogoda = pd.read_csv("pogoda.csv")
df_miasta = pd.read_csv("miasta.csv")
df_flats = pd.read_csv("flats.csv")
df_shop = pd.read_csv("shop.csv")
df_commute = pd.read_csv("commute.csv")
df_grades = pd.read_csv("grades.csv")
df_weather = pd.read_csv("weather.csv")
df_cities = pd.read_csv("cities.csv")
` },
    { id: 'zbiory-offline', plik: 'data/bazy/zbiory-offline.js',
      pliki_csv: ['penguins.csv', 'tips.csv', 'flights.csv', 'diamonds.csv', 'california.csv'],
      trigger: /load_dataset|fetch_california/,
      poPythonie: `
import pandas as pd, seaborn as sns
def _ld_local(name, *a, **k):
    return pd.read_csv(str(name) + ".csv")
sns.load_dataset = _ld_local
try:
    import sklearn.datasets as _skd
    from sklearn.utils import Bunch as _Bunch
    def _fetch_ca_local(*a, as_frame=False, **k):
        _fr = pd.read_csv("california.csv"); _t = "MedHouseVal"
        _data = _fr.drop(columns=[_t]); _target = _fr[_t]
        if as_frame:
            return _Bunch(frame=_fr, data=_data, target=_target, feature_names=list(_data.columns), target_names=[_t])
        return _Bunch(data=_data.values, target=_target.values, feature_names=list(_data.columns), target_names=[_t], frame=_fr)
    _skd.fetch_california_housing = _fetch_ca_local
except Exception:
    pass
` }
  ]
};
