# -*- coding: utf-8 -*-
# Nowe treści, blok D (16.12.2026): parametry i atrybuty szeregów czasowych (statsmodels: seasonal_decompose, adfuller, plot_acf / plot_pacf, ARIMA;
# Prophet), MLflow (start_run, log_model, search_runs) i dwa z pandas / sklearn (read_csv parse_dates, cross_validate return_estimator).
# Hasła: metoda-ml-seasonal-decompose, -adfuller, -plot-acf, -arima, -prophet, -mlflow-log, -mlflow-log-model, -mlflow-search-runs, metoda-pd-datetimeindex
# (spec: _dev/narzedzia/testy/nowe-tresci/blok_d_*.py). Wołane na końcu _radar/parametry_opisy.py.

SZEREGI = ['period', 'extrapolate_trend', 'regression', 'autolag', 'maxlag', 'lags', 'nlags', 'seasonal_order', 'trend', 'changepoint_prior_scale', 'weekly_seasonality',
           'yearly_seasonality', 'seasonality_mode', 'interval_width', 'growth', 'holidays']
MLFLOW = ['run_name', 'experiment_ids', 'order_by', 'max_results', 'filter_string', 'skops_trusted_types', 'nested']
ATR_SZEREGI = ['trend / seasonal / resid']


def dodaj(P, A, U, G):
    P['period'] = dict(co='statsmodels seasonal_decompose(…, period=12) i STL: długość jednego rytmu sezonowego — ile kroków szeregu, zanim wzór się powtórzy.',
        tabela=[['period=12', 'rytm roczny w danych miesięcznych', 'sprzedaż co miesiąc'], ['period=7', 'rytm tygodniowy w danych dziennych', 'ruch w sklepie'],
                ['period=24', 'rytm dobowy w danych godzinowych', 'zużycie prądu'], ['period=365', 'rytm roczny w danych dziennych (potrzeba 2 lat danych)', 'pogoda'],
                ['period=4', 'zły okres dla danych miesięcznych — sezonowość ląduje w resztach', 'pułapka'],
                ['period=48', 'za mało danych na 2 pełne cykle → ValueError', 'pułapka'],
                ['period=None (domyślnie)', 'odczyt z częstotliwości indeksu dat (freq="MS" → 12)', 'indeks z freq']],
        pulapka='Szereg musi mieć co najmniej dwa pełne okresy — inaczej ValueError „x must have 2 complete cycles”. Zły okres nie daje błędu, tylko mylący rozkład.',
        podobne=['model', 'extrapolate_trend'])
    P['extrapolate_trend'] = dict(co='statsmodels seasonal_decompose(…, extrapolate_trend="freq"): dorysuj trend na początku i końcu szeregu zamiast zostawiać NaN.',
        tabela=[['extrapolate_trend=0 (domyślnie)', 'pół okresu NaN na obu końcach trendu i reszt', 'zwykły podgląd'], ['extrapolate_trend="freq"', 'trend przedłużony prostą', 'reszty bez braków']],
        pulapka='Przedłużony trend na końcu to tylko prosta — nie traktuj go jak prognozy.', podobne=['period'])
    P['regression'] = dict(co='statsmodels adfuller(…, regression="c"): jaki „normalny” kształt test zakłada pod szeregiem — stały poziom, poziom z trendem albo nic.',
        tabela=[['regression="c" (domyślnie)', 'stały poziom (stała)', 'zwykły test stacjonarności'], ['regression="ct"', 'poziom + prosty trend — test pyta o resztę po odjęciu trendu', 'szereg „stacjonarny wokół trendu”'],
                ['regression="ctt"', 'poziom + trend kwadratowy', 'rzadko'], ['regression="n"', 'bez stałej i trendu', 'szereg wokół zera (np. po różnicowaniu)']],
        pulapka='Z "ct" szereg z wyraźnym trendem wychodzi „stacjonarny” (w haśle p-value 0.0) — a ARIMA i tak potrzebuje różnicowania albo trendu w modelu.',
        podobne=['autolag', 'maxlag'])
    P['autolag'] = dict(co='statsmodels adfuller(…, autolag="AIC"): jak dobrać, ile poprzednich różnic test bierze pod uwagę (liczba opóźnień).',
        tabela=[['autolag="AIC" (domyślnie)', 'liczba opóźnień z najmniejszym AIC', 'zwykle'], ['autolag="BIC"', 'jak AIC, ale woli mniej opóźnień', 'długie szeregi'],
                ['autolag="t-stat"', 'od maxlag w dół, aż ostatnie opóźnienie istotne', ''], ['autolag=None', 'zawsze dokładnie maxlag opóźnień', 'własna, stała liczba']],
        pulapka='Wybraną liczbę opóźnień zwraca trzeci element wyniku (wynik[2]) — przy bardzo małym szeregu duże maxlag zjada obserwacje.', podobne=['maxlag', 'regression'])
    P['maxlag'] = dict(co='statsmodels adfuller(…, maxlag): największa liczba opóźnień w teście (None = 12·(n/100)^(1/4)).',
        tabela=[['maxlag=None (domyślnie)', 'wzór zależny od długości szeregu (300 dni → 15)', 'zwykle'], ['maxlag=7, autolag=None', 'dokładnie 7 opóźnień', 'rytm tygodniowy']],
        pulapka='Za duże maxlag przy krótkim szeregu zostawia mało danych do testu — wynik niepewny.', podobne=['autolag'])
    P['lags'] = dict(co='statsmodels plot_acf / plot_pacf(…, lags=21): ile opóźnień (słupków) pokazać — albo lista wybranych opóźnień.',
        tabela=[['lags=None (domyślnie)', 'ok. 10·log10(n) słupków', 'pierwszy rzut oka'], ['lags=21', '3 tygodnie w danych dziennych', 'rytm tygodniowy'],
                ['lags=50', '50 opóźnień', 'dłuższe rytmy'], ['lags=400', 'plot_acf przyjmie, plot_pacf → ValueError (najwyżej połowa długości szeregu)', 'pułapka'],
                ['lags=[7, 14, 28]', 'tylko te opóźnienia', 'sprawdzenie konkretnych']],
        pulapka='plot_pacf liczy najwyżej n/2 opóźnień (tu 364 z 729 dni). W praktyce wystarczą 2–3 okresy rytmu.', podobne=['alpha', 'ax'])
    P['nlags'] = dict(co='statsmodels acf / pacf(szereg, nlags=14): do którego opóźnienia policzyć autokorelację — liczby bez wykresu (tablica od opóźnienia 0).',
        tabela=[['nlags=None (domyślnie)', 'ok. 10·log10(n) opóźnień', 'pierwszy rzut oka'], ['nlags=14', 'opóźnienia 0–14 (15 liczb)', 'dwa tygodnie w danych dziennych'],
                ['nlags=60', 'opóźnienia 0–60', 'rytm miesięczny']],
        pulapka='Wynik zaczyna się od opóźnienia 0 (zawsze 1.0) — korelacja z wczoraj to [1], nie [0]. W haśle: korelacje[[1, 7, 14]].', podobne=['lags'])
    P['seasonal_order'] = dict(co='statsmodels ARIMA / SARIMAX(…, seasonal_order=(P, D, Q, s)): część sezonowa modelu — te same klocki co order, ale dla wartości sprzed s kroków.',
        tabela=[['seasonal_order=(0, 0, 0, 0) (domyślnie)', 'bez sezonowości — zwykła ARIMA', 'szereg bez rytmu'],
                ['seasonal_order=(1, 1, 0, 12)', 'ten sam miesiąc rok wcześniej + różnica roczna', 'sprzedaż miesięczna z rytmem rocznym'],
                ['seasonal_order=(1, 0, 1, 7)', 'rytm tygodniowy w danych dziennych', 'ruch w sklepie']],
        pulapka='Bez części sezonowej prognoza szybko spłaszcza się do jednego poziomu (w haśle MAE 21.3 zamiast 4.6). s musi być długością rytmu (12, 7, 24).',
        podobne=['order', 'trend'])
    P['trend'] = dict(co='statsmodels ARIMA(…, trend="c"): stały składnik w modelu — stała ("c"), trend liniowy ("t") albo oba ("ct").',
        tabela=[['trend=None (domyślnie)', '"c" przy d=0, brak przy d≥1', 'zwykle'], ['trend="t"', 'liniowy wzrost w czasie', 'szereg z trendem bez różnicowania'],
                ['trend="ct"', 'stała + trend', ''], ['trend="n"', 'bez stałej', '']],
        pulapka='Przy d=1 ARIMA nie przyjmuje trendu "c" (stała znika przez różnicowanie) — ValueError; dryf daje wtedy trend="t".', podobne=['order', 'seasonal_order'])
    P['changepoint_prior_scale'] = dict(co='Prophet(changepoint_prior_scale=0.05): jak łatwo trend może zmienić kierunek — mało = sztywna linia, dużo = trend goni każde wahanie.',
        tabela=[['changepoint_prior_scale=0.05 (domyślnie)', 'umiarkowanie giętki trend', 'start'], ['changepoint_prior_scale=0.001', 'prawie prosta linia — przegapia zmianę trendu (w haśle MAE 17.61)', 'pułapka'],
                ['changepoint_prior_scale=0.5', 'bardzo giętki trend, szerszy przedział', 'szybko zmieniające się dane']],
        pulapka='Za mała wartość przegapia prawdziwy zwrot trendu, za duża dopasowuje szum i rozszerza przedział prognozy. Dobieraj na późniejszym okresie (prophet.diagnostics).',
        podobne=['weekly_seasonality', 'yearly_seasonality', 'seasonality_mode'])
    P['weekly_seasonality'] = dict(co='Prophet(weekly_seasonality="auto"): czy dodać rytm tygodniowy (dni tygodnia).',
        tabela=[['weekly_seasonality="auto" (domyślnie)', 'tak, gdy dane są dzienne lub częstsze', 'zwykle'], ['weekly_seasonality=True', 'zawsze z rytmem tygodnia', 'jak w haśle'],
                ['weekly_seasonality=False', 'bez rytmu tygodnia (w haśle MAE 8.09 zamiast 4.29)', 'dane tygodniowe, miesięczne'], ['weekly_seasonality=5', 'liczba = dokładność krzywej (fourier_order)', '']],
        pulapka='Przy danych miesięcznych rytm tygodnia nie ma sensu — "auto" go wyłączy, True wymusi bzdurę.', podobne=['yearly_seasonality', 'changepoint_prior_scale'])
    P['yearly_seasonality'] = dict(co='Prophet(yearly_seasonality="auto"): czy dodać rytm roczny.',
        tabela=[['yearly_seasonality="auto" (domyślnie)', 'tak, gdy dane obejmują co najmniej 2 lata', 'zwykle'], ['yearly_seasonality=True', 'zawsze', ''],
                ['yearly_seasonality=False', 'bez rytmu rocznego', 'krótkie dane'], ['yearly_seasonality=20', 'gładkość krzywej rocznej (więcej = bardziej szczegółowa)', '']],
        pulapka='Z mniej niż 2 latami danych rytm roczny jest zgadywany z jednego roku — prognoza na następny rok bywa przesadzona.', podobne=['weekly_seasonality'])
    P['seasonality_mode'] = dict(co='Prophet(seasonality_mode="additive"): czy rytm dodaje stałą liczbę ("additive"), czy procent poziomu ("multiplicative").',
        tabela=[['seasonality_mode="additive" (domyślnie)', 'wahania tej samej wielkości', 'stabilny poziom'], ['seasonality_mode="multiplicative"', 'wahania rosną z poziomem', 'szybko rosnąca sprzedaż']],
        pulapka='To samo pytanie co model= w seasonal_decompose — rosnące wahania w trybie additive lądują w błędach prognozy.', podobne=['model', 'changepoint_prior_scale'])
    P['interval_width'] = dict(co='Prophet(interval_width=0.8): szerokość przedziału prognozy yhat_lower–yhat_upper (0.8 = 80%).',
        tabela=[['interval_width=0.8 (domyślnie)', 'przedział 80%', 'zwykle'], ['interval_width=0.95', 'szerszy przedział 95%', 'gdy pomyłka jest kosztowna']],
        pulapka='Przedział zakłada, że przyszłość zmienia trend tak jak przeszłość — przy nagłej zmianie (w haśle) mniej dni trafia w przedział niż obiecane 80%.',
        podobne=['changepoint_prior_scale'])
    P['growth'] = dict(co='Prophet(growth="linear"): kształt trendu — prosta z załamaniami, krzywa z sufitem ("logistic") albo płasko ("flat").',
        tabela=[['growth="linear" (domyślnie)', 'trend z punktami zmiany kierunku', 'zwykle'], ['growth="logistic"', 'wzrost do sufitu — kolumna cap w danych', 'rynek się nasyca'], ['growth="flat"', 'bez trendu', 'sam rytm']],
        pulapka='"logistic" wymaga kolumny cap w danych uczących I w make_future_dataframe — inaczej błąd.', podobne=['changepoint_prior_scale'])
    P['holidays'] = dict(co='Prophet(holidays=ramka): własne święta i wydarzenia (kolumny holiday, ds, opcjonalnie lower_window / upper_window).',
        tabela=[['holidays=None (domyślnie)', 'bez świąt', ''], ['holidays=pd.DataFrame({"holiday": "black_friday", "ds": […]})', 'osobny efekt dla tych dni', 'promocje, wydarzenia'],
                ['model.add_country_holidays(country_name="PL")', 'gotowe święta państwowe (metoda, nie parametr)', 'sprzedaż w Polsce']],
        pulapka='Daty świąt muszą obejmować też okres prognozy — święto, którego nie ma w ramce, model potraktuje jak zwykły dzień.', podobne=['weekly_seasonality'])
    P['run_name'] = dict(co='mlflow.start_run(run_name="LogReg_alpha1"): czytelna nazwa przebiegu (zamiast losowej w stylu „bold-owl-42”).',
        tabela=[['run_name=None (domyślnie)', 'losowa nazwa z dwóch słów', 'szybki test'], ['run_name="LogisticRegression_v1"', 'nazwa modelu i wersja', 'porównanie modeli'],
                ['run_name=f"GB_lr={lr}"', 'nazwa z wartością parametru', 'pętla po ustawieniach']],
        pulapka='Nazwa nie musi być unikalna — do wczytania modelu i tak służy run_id. W search_runs nazwa jest w kolumnie tags.mlflow.runName.', podobne=['nested'])
    P['nested'] = dict(co='mlflow.start_run(nested=True): przebieg wewnątrz innego przebiegu (np. każda próba strojenia pod jednym przebiegiem „GridSearch”).',
        tabela=[['nested=False (domyślnie)', 'start_run w otwartym przebiegu → błąd', ''], ['nested=True', 'przebieg-dziecko pod bieżącym', 'strojenie, wiele modeli w jednym eksperymencie']],
        pulapka='Ten sam parametr dwa razy w jednym przebiegu to błąd — każda wartość w osobnym przebiegu-dziecku.', podobne=['run_name'])
    P['experiment_ids'] = dict(co='mlflow.search_runs(experiment_ids=[…]): w których eksperymentach szukać przebiegów — lista numerów (tekst).',
        tabela=[['experiment_ids=[eksperyment.experiment_id]', 'przebiegi jednego eksperymentu', 'zwykle'], ['experiment_names=["rak-piersi"]', 'to samo po nazwie, bez get_experiment_by_name', 'krócej'],
                ['search_all_experiments=True', 'wszystkie eksperymenty', 'przegląd']],
        pulapka='get_experiment_by_name przy złej nazwie zwraca None, więc błąd wychodzi dopiero przy .experiment_id (AttributeError).', podobne=['order_by', 'max_results'])
    P['order_by'] = dict(co='mlflow.search_runs(order_by=["metrics.accuracy DESC"]): kolejność przebiegów — kolumna i kierunek (DESC = malejąco).',
        tabela=[['order_by=["metrics.accuracy DESC"]', 'najlepsza accuracy na górze', 'metryka „im więcej, tym lepiej”'],
                ['order_by=["metrics.accuracy"]', 'rosnąco — NAJGORSZY na górze', 'pułapka przy iloc[0]'], ['order_by=["metrics.mae"]', 'najmniejszy błąd na górze', 'MAE, RMSE, loss'],
                ['order_by=["start_time DESC"]', 'najnowsze przebiegi', 'przegląd ostatnich prób']],
        pulapka='Bez DESC sortowanie jest rosnące — dla accuracy pierwszy wiersz to najsłabszy model.', podobne=['max_results', 'filter_string'])
    P['max_results'] = dict(co='mlflow.search_runs(max_results=5): najwyżej tyle przebiegów w wyniku (po sortowaniu order_by).',
        tabela=[['max_results=100000 (domyślnie)', 'wszystkie', ''], ['max_results=5', '5 pierwszych po sortowaniu', 'ranking najlepszych'], ['max_results=1', 'tylko najlepszy', 'wczytanie najlepszego modelu']],
        pulapka='Bez order_by „pierwsze 5” to po prostu najnowsze — nie najlepsze.', podobne=['order_by'])
    P['filter_string'] = dict(co='mlflow.search_runs(filter_string="…"): warunek jak w SQL WHERE na metrykach, parametrach i tagach.',
        tabela=[['filter_string="metrics.accuracy > 0.97"', 'tylko dobre przebiegi', ''], ['filter_string="params.alpha = \'1.0\'"', 'jedna wartość parametru (parametry to tekst)', ''],
                ['filter_string="tags.mlflow.runName LIKE \'GB%\'"', 'po nazwie przebiegu', '']],
        pulapka='Parametry porównuje się jako tekst w apostrofach: params.alpha = \'1.0\', nie params.alpha = 1.', podobne=['order_by'])
    P['skops_trusted_types'] = dict(co='mlflow.sklearn.log_model(…, skops_trusted_types=[…]): typy obiektów, które wolno wczytać z zapisanego pliku (format skops, MLflow 3).',
        tabela=[['skops_trusted_types=None (domyślnie)', 'tylko typy uznane za bezpieczne — LogisticRegression, StandardScaler działają', 'modele liniowe'],
                ['skops_trusted_types=["sklearn.tree._tree.Tree"]', 'zgoda na drzewa sklearn', 'RandomForest, GradientBoosting, DecisionTree'],
                ['serialization_format="cloudpickle"', 'stary format bez sprawdzania typów', 'zaufane, własne pliki']],
        pulapka='Bez tej listy RandomForest daje MlflowException „untrusted types”. Dopisuj tylko typy, które znasz — format skops chroni przed złośliwym plikiem modelu.',
        podobne=['name'])
    P['parse_dates'] = dict(co='pandas read_csv(…, parse_dates=["data"]): które kolumny od razu zamienić na daty (datetime64) przy wczytaniu.',
        tabela=[['parse_dates=None (domyślnie)', 'daty zostają tekstem (object)', ''], ['parse_dates=["data"]', 'kolumna data jako datetime64', 'szeregi czasowe'],
                ['parse_dates=True', 'zamień indeks (z index_col) na daty', 'index_col="data"']],
        pulapka='Bez parse_dates indeks z dat to tekst — df.index.dayofyear daje AttributeError, a resample nie działa.', podobne=['index_col', 'format'])
    P['return_estimator'] = dict(co='sklearn cross_validate(…, return_estimator=True): oddaj też modele nauczone w każdej części (klucz "estimator").',
        tabela=[['return_estimator=False (domyślnie)', 'tylko wyniki i czasy', 'zwykle'], ['return_estimator=True', 'wyniki + lista modeli z każdej części', 'porównanie współczynników / ważności cech między częściami']],
        pulapka='Modele z części uczyły się na różnych kawałkach danych — do użycia „na produkcji” naucz jeszcze raz na całości.', podobne=['return_train_score', 'scoring'])
    P['model']['co'] += ' statsmodels seasonal_decompose(…, model="additive" / "multiplicative"): jak trend i sezonowość się składają — suma albo iloczyn.'
    P['model']['tabela'] = P['model']['tabela'] + [['seasonal_decompose(…, model="additive") (domyślnie)', 'szereg = trend + sezonowość + reszta', 'wahania stałej wielkości'],
                                                   ['seasonal_decompose(…, model="multiplicative")', 'szereg = trend × sezonowość × reszta', 'wahania rosną z poziomem (tylko wartości > 0)']]
    P['step']['co'] += ' mlflow.log_metric("loss", wartosc, step=epoka): numer kroku (np. epoki) — MLflow rysuje z tego krzywą metryki. INNE znaczenie w RFE(step=…): ile cech wyrzucać w jednym kroku.'
    P['step']['tabela_tytul'] = 'Wartości parametru step — wpisujesz np. w ax.fill_between(x, y, step=…) / mlflow.log_metric(…, step=…)'
    P['step']['tabela'] = P['step']['tabela'] + [['mlflow.log_metric("loss", 0.4, step=3)', 'wartość metryki w kroku 3 — punkt na krzywej', 'strata po każdej epoce']]
    P['name']['co'] += ' mlflow.sklearn.log_model(model, name="model"): nazwa zapisanego modelu w przebiegu — część adresu "runs:/RUN_ID/model".'
    P['name']['tabela'] = P['name']['tabela'] + [['mlflow.sklearn.log_model(model, name="model")', 'wczytanie: load_model(f"runs:/{run_id}/model")', 'MLflow 3 (dawniej artifact_path)']]
    P['alpha']['tabela'] = P['alpha']['tabela'] + [['plot_acf / plot_pacf (alpha=0.05, domyślnie)', 'szerokość pasa „przypadku” — 95%; alpha=None = bez pasa', 'autokorelacja']]
    P['ax']['co'] += ' To samo w statsmodels plot_acf / plot_pacf(…, ax=ax).'
    # parametry ze starszymi wpisami: dopisane znaczenie z nowych haseł
    P['order']['co'] = ('Kilka znaczeń. statsmodels ARIMA(order=(p, d, q)): p — ile poprzednich wartości, d — ile razy różnicować, q — ile poprzednich błędów. '
                        'ClassifierChain / RegressorChain: kolejność uczenia etykiet. seaborn: kolejność kategorii na osi. scipy ndimage.zoom / rotate(…, order=1): sposób liczenia nowych pikseli (0 = najbliższy piksel, 1 = średnia sąsiadów).')
    P['order']['tabela_tytul'] = 'Wartości parametru order — wpisujesz np. w ARIMA(y, order=…) / ClassifierChain(order=…)'
    P['order']['tabela'] = [['order=(1, 1, 1)', 'ARIMA: 1 wartość wstecz, 1 różnicowanie, 1 błąd wstecz', 'start dla szeregu z trendem'],
                            ['order=(0, 1, 0)', 'ARIMA = prognoza naiwna („jutro = dziś”)', 'punkt odniesienia'],
                            ['order=(1, 0, 0)', 'ARIMA bez różnicowania — prognoza wraca do średniej', 'szereg stacjonarny']] + P['order']['tabela']
    P['order']['pulapka'] = 'ARIMA: d=0 przy szeregu z trendem daje prognozę wracającą do średniej (w haśle MAE 29.0). ' + P['order']['pulapka']
    P['order']['podobne'] = list(dict.fromkeys(P['order'].get('podobne', []) + ['seasonal_order', 'trend']))
    for n in SZEREGI + MLFLOW + ['parse_dates', 'return_estimator']:
        G.setdefault(n, {'parse_dates': 'sp-g-pandas', 'return_estimator': 'sp-g-strojenie'}.get(n, 'sp-g-ml'))
    U.update({'period': 'seasonal_decompose(sprzedaz, model="additive", period=12)', 'extrapolate_trend': 'seasonal_decompose(sprzedaz, period=12, extrapolate_trend="freq")',
              'regression': 'adfuller(szereg, regression="ct")', 'autolag': 'adfuller(szereg, autolag="AIC")', 'maxlag': 'adfuller(szereg, maxlag=7, autolag=None)',
              'lags': 'plot_acf(szereg, lags=21)', 'nlags': 'acf(szereg, nlags=14)', 'seasonal_order': 'ARIMA(trening, order=(1, 1, 1), seasonal_order=(1, 1, 0, 12))', 'trend': 'ARIMA(trening, order=(1, 0, 0), trend="t")',
              'changepoint_prior_scale': 'Prophet(changepoint_prior_scale=0.05)', 'weekly_seasonality': 'Prophet(weekly_seasonality=True)',
              'yearly_seasonality': 'Prophet(yearly_seasonality="auto")', 'seasonality_mode': 'Prophet(seasonality_mode="multiplicative")', 'interval_width': 'Prophet(interval_width=0.95)',
              'growth': 'Prophet(growth="linear")', 'holidays': 'Prophet(holidays=swieta)', 'run_name': 'mlflow.start_run(run_name="LogisticRegression_v1")',
              'nested': 'mlflow.start_run(nested=True)', 'experiment_ids': 'mlflow.search_runs(experiment_ids=[eksperyment.experiment_id])',
              'order_by': 'mlflow.search_runs(experiment_ids=[…], order_by=["metrics.accuracy DESC"])', 'max_results': 'mlflow.search_runs(experiment_ids=[…], max_results=5)',
              'filter_string': 'mlflow.search_runs(experiment_ids=[…], filter_string="metrics.accuracy > 0.97")',
              'skops_trusted_types': 'mlflow.sklearn.log_model(model, name="model", skops_trusted_types=["sklearn.tree._tree.Tree"])',
              'parse_dates': 'pd.read_csv("sprzedaz.csv", parse_dates=["data"])', 'return_estimator': 'cross_validate(model, X, y, cv=5, return_estimator=True)'})
    A['trend / seasonal / resid'] = dict(co='statsmodels seasonal_decompose / STL: części rozkładu szeregu — trend, sezonowość, reszty (oraz observed — sam szereg).',
        kiedy='po seasonal_decompose(…) albo STL(…).fit()', ma='DecomposeResult (seasonal_decompose), STL',
        pulapka='trend i resid mają NaN na początku i końcu (pół okresu) — przed dalszym liczeniem .dropna() albo extrapolate_trend="freq".')
