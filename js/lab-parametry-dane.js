// AUTOGENEROWANE przez _radar/lab_parametry_dane.py z _radar/parametry_opisy.py (to samo źródło co Słownik parametrów) — NIE edytować ręcznie.
window.LAB_PARAMETRY_OPISY = {
 "axis": {
  "co": "Wzdłuż której osi liczyć: 0 — w dół kolumn (wynik na kolumnę), 1 — w poprzek wierszy (wynik na wiersz). Oś, którą podajesz, znika z wyniku.",
  "tabela": [
   [
    "brak / None",
    "jedna liczba z całości (NumPy)",
    "np.sum(X)"
   ],
   [
    "0",
    "wynik dla każdej kolumny",
    "średnia każdego miesiąca"
   ],
   [
    "1",
    "wynik dla każdego wiersza",
    "średnia każdego sklepu"
   ],
   [
    "tf.reduce_sum(x, axis=1), tf.nn.softmax(x, axis=-1)",
    "to samo w TensorFlow; −1 = ostatnia oś",
    "wagi uwagi: softmax po słowach"
   ]
  ],
  "pulapka": "W dropna i drop axis=1 usuwa KOLUMNY, nie wiersze. W pandas domyślnie axis=0, w NumPy — None (całość).",
  "podobne": [
   "keepdims"
  ]
 },
 "how": {
  "co": "Wybiera wariant — ale w każdej funkcji znaczy co innego.",
  "tabela": [
   [
    "merge: \"inner\" / \"left\" / \"right\" / \"outer\"",
    "które wiersze zostają przy łączeniu",
    ""
   ],
   [
    "dropna: \"any\" / \"all\"",
    "usuń przy jakimkolwiek braku / tylko całkiem pusty wiersz",
    ""
   ]
  ],
  "pulapka": "Ta sama nazwa, inne znaczenie — czytaj, do której funkcji należy.",
  "podobne": [
   "on"
  ]
 },
 "subset": {
  "co": "Na których kolumnach sprawdzać warunek (braki, duplikaty). sklearn fetch_20newsgroups(subset=…): \"train\", \"test\" albo \"all\" — gotowy podział wiadomości według daty.",
  "tabela": [
   [
    "dropna(subset=[\"wiek\"])",
    "braki liczone tylko w kolumnie wiek",
    ""
   ],
   [
    "drop_duplicates(subset=[\"klient\"])",
    "duplikat = ten sam klient",
    ""
   ],
   [
    "fetch_20newsgroups(subset=\"test\")",
    "fetch_20newsgroups: wiadomości do testu (późniejsze)",
    "ocena modelu"
   ]
  ],
  "pulapka": "Bez subset liczą się WSZYSTKIE kolumny.",
  "podobne": [
   "keep",
   "how",
   "thresh"
  ]
 },
 "keep": {
  "co": "Który z duplikatów zostawić.",
  "tabela": [
   [
    "\"first\" (domyślnie)",
    "pierwsze wystąpienie",
    ""
   ],
   [
    "\"last\"",
    "ostatnie",
    "np. najnowszy rekord"
   ],
   [
    "False",
    "usuń WSZYSTKIE powtarzające się",
    "także pierwszy"
   ]
  ],
  "pulapka": "keep=False usuwa WSZYSTKIE kopie: drop_duplicates(keep=False) na [1, 1, 2] zostawia tylko [2]. W nlargest keep=\"all\" może zwrócić WIĘCEJ niż n wierszy przy remisach (nlargest(2) z [5, 4, 4, 1] → 3 wiersze).",
  "podobne": [
   "subset"
  ]
 },
 "inplace": {
  "co": "Zmień ramkę w miejscu zamiast zwracać nową.",
  "tabela": [
   [
    "False (domyślnie)",
    "zwraca NOWĄ ramkę: df = df.drop(…)",
    "zalecane"
   ],
   [
    "True",
    "zmienia df, zwraca None",
    ""
   ]
  ],
  "pulapka": "df = df.drop(columns=\"b\", inplace=True) zamienia df w None! Albo inplace=True bez przypisania, albo (lepiej) przypisanie bez inplace.",
  "podobne": []
 },
 "ascending": {
  "co": "Kierunek sortowania: True — rosnąco, False — malejąco.",
  "tabela": [
   [
    "True (domyślnie w sort_values)",
    "od najmniejszego",
    ""
   ],
   [
    "False",
    "od największego — rankingi, top N",
    ""
   ],
   [
    "[True, False]",
    "osobny kierunek dla każdej kolumny",
    "przy by=[…]"
   ]
  ],
  "pulapka": "value_counts domyślnie sortuje MALEJĄCO. W Pythonie odwrotnie: reverse=True = malejąco.",
  "podobne": [
   "by",
   "reverse"
  ]
 },
 "ddof": {
  "co": "Poprawka w mianowniku wariancji i odchylenia: dzielisz przez n − ddof.",
  "tabela": [
   [
    "0 (NumPy domyślnie)",
    "odchylenie populacji",
    "np.std(x)"
   ],
   [
    "1 (pandas domyślnie)",
    "odchylenie z próby (nieobciążone)",
    "df.std(), statystyka"
   ]
  ],
  "pulapka": "np.std(x) i df[\"x\"].std() dają RÓŻNE wyniki na tych samych danych — przez ddof.",
  "podobne": [
   "axis"
  ]
 },
 "bins": {
  "co": "Na ile przedziałów („kubełków”) podzielić dane — albo lista ich granic.",
  "tabela": [
   [
    "mało (5)",
    "kształt zlany, ogon niewidoczny",
    ""
   ],
   [
    "ok. 15–30 albo \"auto\" / \"fd\"",
    "rozsądnie",
    "start"
   ],
   [
    "dużo (100)",
    "szum, słupki skaczą",
    ""
   ],
   [
    "lista [0, 18, 65, 100]",
    "własne przedziały",
    "grupy wieku w pd.cut"
   ]
  ],
  "pulapka": "Ten sam zbiór przy innym bins może wyglądać zupełnie inaczej — nie wyciągaj wniosków z jednego ustawienia.",
  "podobne": [
   "range",
   "density"
  ]
 },
 "q": {
  "co": "pd.qcut: na ile RÓWNOLICZNYCH grup podzielić (kwantyle) albo lista progów-kwantyli.",
  "tabela": [
   [
    "q=4",
    "kwartyle — po 25% wierszy",
    ""
   ],
   [
    "q=10",
    "decyle",
    "segmenty klientów"
   ],
   [
    "q=[0, 0.5, 0.9, 1]",
    "własne progi: dolna połowa, 40%, top 10%",
    ""
   ]
  ],
  "pulapka": "Przy wielu powtórzonych wartościach granice się dublują → ValueError „Bin edges must be unique”. Wtedy duplicates=\"drop\" (grup będzie mniej).",
  "podobne": [
   "bins",
   "labels",
   "duplicates"
  ]
 },
 "random_state": {
  "co": "„Ziarno” losowania. Komputer losuje według przepisu, który zaczyna się od tej liczby — ta sama liczba daje za każdym razem te same „losowe” wyniki (podział danych, losowanie wierszy, start modelu). Dzięki temu Ty i ktoś inny dostaniecie ten sam wynik.",
  "tabela": [
   [
    "None (domyślnie)",
    "za każdym uruchomieniem trochę inny wynik",
    "na koniec, gdy sprawdzasz, czy wynik jest stały"
   ],
   [
    "0, 1, 2, 3, 6, 42 (dowolna liczba)",
    "za każdym razem ten sam wynik; RÓŻNE liczby dają trochę różne wyniki — w panelu lasu: test 0.808–0.833 (0 → 0.825, 1 → 0.808, 2 → 0.808, 3 → 0.817, 6 → 0.833, 42 → 0.808)",
    "nauka, porównywanie modeli, zadania — wybierz jedną liczbę i jej nie zmieniaj"
   ]
  ],
  "pulapka": "Sama liczba nie ma znaczenia (42 nie jest „lepsze”) — ważne, żeby była zawsze ta sama. Jeśli wynik jest dobry tylko przy jednym ziarnie, to było szczęście, a nie dobry model.",
  "podobne": [
   "seed",
   "shuffle"
  ]
 },
 "max_depth": {
  "co": "Drzewo zgaduje odpowiedź, zadając pytania jedno po drugim (np. „Czy wiek > 30?” → „Czy dochód > 5000?”). max_depth mówi, ile najwięcej pytań może zadać po kolei. Mało pytań = drzewo zna tylko ogólne zasady. Dużo pytań = drzewo uczy się na pamięć nawet pojedynczych dziwnych przypadków z treningu, a potem myli się na nowych danych.",
  "tabela": [
   [
    "1",
    "tylko jedno pytanie — w panelu lasu: trening 0.70, test 0.65",
    "sprawdzasz, czy jedna cecha wystarczy"
   ],
   [
    "2",
    "dwa pytania po kolei — trening 0.76, test 0.69: dalej za prosto",
    ""
   ],
   [
    "3",
    "trzy pytania — trening 0.90, test 0.80: zwykle rozsądnie",
    "dobry początek dla jednego drzewa"
   ],
   [
    "4, 6",
    "test 0.825 — tyle co bez limitu, a drzewa mniejsze",
    "gdy chcesz prostszy, szybszy model"
   ],
   [
    "8, 12",
    "trening prawie 1.0, test 0.817 — drzewa zaczynają uczyć się na pamięć",
    ""
   ],
   [
    "None (domyślnie)",
    "pyta tak długo, aż w każdej grupie zostanie jedna odpowiedź — trening 1.0, test 0.825",
    "w lesie zwykle w porządku (głosowanie gasi błędy); jedno drzewo prawie zawsze uczy się wtedy na pamięć"
   ]
  ],
  "pulapka": "Gdy nic nie wpiszesz (None), drzewo pyta tak długo, aż zapamięta prawie każdy przypadek z treningu. Na treningu ma wtedy prawie 100%, a na nowych danych dużo mniej. Wybierając max_depth, patrz na wynik na TEŚCIE, nie na treningu.",
  "podobne": [
   "min_samples_leaf",
   "max_leaf_nodes"
  ]
 },
 "alpha": {
  "co": "Ta sama nazwa, KILKA różnych znaczeń — zależnie od funkcji. Zawsze patrz, do czego należy.",
  "tabela": [
   [
    "wykresy: plot, scatter, hist, bar (alpha=0.3)",
    "przezroczystość 0…1",
    "widać, gdzie punkty się nakładają"
   ],
   [
    "Ridge / Lasso / ElasticNet (alpha=1.0, domyślnie)",
    "siła kary za duże wagi: większa → prostszy model; w panelu Ridge R² test 0.984, Lasso 0.984 (jeszcze bez zer)",
    "za duża → niedouczenie"
   ],
   [
    "Ridge / Lasso: 0.01 / 0.1",
    "prawie bez hamulca — wagi jak w LinearRegression (R² test 0.983)",
    "gdy cech jest mało, a danych dużo"
   ],
   [
    "Lasso: 10",
    "Lasso zeruje 5 z 8 wag — zostają 3 prawdziwe cechy, R² test 0.972",
    "Lasso jako wybór cech"
   ],
   [
    "Ridge: 10",
    "wszystkie wagi mniejsze, żadna nie jest 0 (R² test 0.936)",
    ""
   ],
   [
    "Ridge / Lasso: 100",
    "Ridge: R² test 0.429 (wagi mocno ściszone); Lasso: wszystkie wagi 0, R² −0.070",
    "za mocny hamulec — model mówi prawie samą średnią"
   ],
   [
    "LogisticRegression(alpha=1.0) (od sklearn 1.10, domyślnie)",
    "siła kary na wagi, jak w Ridge: alpha = 1 / dawne C; alpha=0 = bez kary",
    "zamiast C (C=0.1 → alpha=10)"
   ],
   [
    "MLPClassifier / MLPRegressor (alpha=0.0001)",
    "kara L2 na wagi sieci",
    "jak w Ridge; w Keras: kernel_regularizer"
   ],
   [
    "SGDClassifier / SGDRegressor, HuberRegressor",
    "siła kary (regularyzacji)",
    ""
   ],
   [
    "GradientBoostingRegressor(loss=\"quantile\", alpha=0.9)",
    "KTÓRY kwantyl przewidywać (0.9 = prognoza „na zapas”)",
    "loss=\"huber\": od którego kwantyla pomyłki liczą się liniowo"
   ],
   [
    "ewm(alpha=0.3)",
    "waga najnowszej obserwacji w średniej wykładniczej (0…1)",
    "zamiast span: alpha = 2 / (span + 1)"
   ],
   [
    "statystyka: poziom istotności (zwykle 0.05)",
    "próg p-value; conf_int(alpha=0.05) → przedział 95%",
    "statsmodels, testy, multipletests"
   ],
   [
    "GradientBoostingRegressor(loss=\"quantile\", alpha=0.9)",
    "INNE znaczenie: który kwantyl przewidywać (jak quantile)",
    ""
   ],
   [
    "MultinomialNB(alpha=1.0)",
    "INNE znaczenie: wygładzanie — „udawane” wystąpienia każdego słowa",
    "mniejsze (0.1) przy dużych danych"
   ],
   [
    "HuberRegressor(alpha=0.0001)",
    "kara L2 na wagi (jak w Ridge, tylko domyślnie bardzo mała)",
    ""
   ],
   [
    "layers.MixUp(alpha=0.2)",
    "kształt rozkładu Beta proporcji mieszania: mały = słaba domieszka",
    "MixUp"
   ],
   [
    "strata = alpha · twarda + (1 − alpha) · miękka",
    "destylacja wiedzy: waga prawdziwych etykiet",
    ""
   ],
   [
    "plot_acf / plot_pacf (alpha=0.05, domyślnie)",
    "szerokość pasa „przypadku” — 95%; alpha=None = bez pasa",
    "autokorelacja"
   ]
  ],
  "pulapka": "alpha=0.5 w scatter (połowa przezroczystości), w Ridge (słaba kara), w quantile (mediana) i w conf_int (przedział 50%) to cztery zupełnie różne rzeczy. W SVC kary nie ma pod nazwą alpha — jest C, działające ODWROTNIE. W LogisticRegression od sklearn 1.10 jest alpha (= 1 / dawne C).",
  "podobne": [
   "C",
   "l1_ratio",
   "span",
   "quantile"
  ]
 },
 "C": {
  "co": "Siła dopasowania w SVC, SVR i LinearSVC — ODWROTNOŚĆ siły regularyzacji (kary). W LogisticRegression od sklearn 1.10 C jest wycofywane: siłę kary ustawia alpha = 1 / C.",
  "tabela": [
   [
    "0.01 (bardzo małe)",
    "hamulec tak mocny, że model prawie nie słucha danych — SVC na księżycach: test 0.467, 137 ze 140 punktów to wektory nośne",
    "prawie nigdy"
   ],
   [
    "0.1 (małe)",
    "mocny hamulec, gładka granica — test 0.850",
    "gdy model się przeucza"
   ],
   [
    "1.0 (domyślnie)",
    "kompromis — test 0.933",
    "start"
   ],
   [
    "10",
    "słabszy hamulec, granica bliżej punktów — test 0.950",
    "sprawdź w GridSearchCV"
   ],
   [
    "100 / 1000 (duże)",
    "prawie bez hamulca: trening rośnie (0.936 przy 1000), test już nie (0.933)",
    "ryzyko przeuczenia"
   ],
   [
    "SVR(C=…)",
    "jak bardzo karać punkty poza „rurką” epsilon",
    "razem z epsilon"
   ]
  ],
  "pulapka": "Działa odwrotnie niż alpha w Ridge: większe C = MNIEJ regularyzacji. Przy siatce strojenia dawaj potęgi 10 (0.01, 0.1, 1, 10, 100). LogisticRegression(C=0.1) w sklearn 1.10 działa jeszcze, ale z FutureWarning — to samo co alpha=10.",
  "podobne": [
   "alpha",
   "gamma",
   "penalty"
  ]
 },
 "n_neighbors": {
  "co": "Ilu najbliższych sąsiadów bierze się pod uwagę: w kNN — ilu „głosuje”, w LocalOutlierFactor — z iloma porównuje się gęstość wokół punktu, w UMAP — z iloma najbliższymi łączy się każdy punkt w grafie przed ułożeniem mapy.",
  "tabela": [
   [
    "KNeighborsClassifier: 1",
    "każdy punkt kopiuje najbliższego sąsiada — trening 1.000, test 0.900 (księżyce)",
    "nie — przeuczenie"
   ],
   [
    "KNeighborsClassifier: 3",
    "trening 0.943, test 0.933",
    ""
   ],
   [
    "KNeighborsClassifier: 5 (domyślnie)",
    "trening 0.900, test 0.933",
    "start; nieparzyste — bez remisów"
   ],
   [
    "KNeighborsClassifier: 15",
    "test 0.950 — tu najlepiej",
    "sprawdź kilka wartości"
   ],
   [
    "KNeighborsClassifier: 51 / 101",
    "głosuje prawie cały zbiór — test 0.867 / 0.767, model za prosty",
    "nie"
   ],
   [
    "LocalOutlierFactor: 20 (domyślnie)",
    "gęstość porównywana z 20 sąsiadami",
    "setki wierszy"
   ],
   [
    "LocalOutlierFactor: mało (3)",
    "bardzo „lokalnie” — skrajne zwykłe punkty też wypadają",
    "nie"
   ],
   [
    "umap.UMAP: 15 (domyślnie)",
    "cyfry 8×8: 10 wyraźnych skupisk, 5 sąsiadów na mapie zgaduje cyfrę w 96%",
    ""
   ],
   [
    "umap.UMAP: 2",
    "graf rozpada się na drobne wysepki — trafność na mapie 0.547",
    "nie"
   ],
   [
    "umap.UMAP: 50",
    "widać ogólny układ grup, skupiska mniej ostre (0.918)",
    "ogólny kształt danych"
   ]
  ],
  "pulapka": "kNN i LOF liczą odległości — bez skalowania cech kolumna w złotówkach zagłuszy kolumnę w latach. LOF z n_neighbors=3 na 8 odczytach czujnika oznacza obok prawdziwej anomalii 8.0 także zwykłe 0.9 i 1.1.",
  "podobne": [
   "weights",
   "contamination"
  ]
 },
 "learning_rate": {
  "co": "Wielkość kroku przy uczeniu — ile model poprawia się w jednym kroku. W transformers TrainingArguments(learning_rate=…) domyślnie 5e-5; przy douczaniu BERT zwykle 2e-5–5e-5.",
  "tabela": [
   [
    "GradientBoosting: 0.1 (domyślnie)",
    "każde drzewo dokłada 10% swojej poprawki",
    ""
   ],
   [
    "GradientBoosting: 0.01",
    "malutkie kroki — 100 drzew to za mało (w panelu: trening 0.875, test 0.817)",
    "tylko razem z dużo większym n_estimators"
   ],
   [
    "GradientBoosting: 0.05",
    "małe kroki — trening 0.968, test 0.842",
    "popularne z 300–1000 drzew"
   ],
   [
    "GradientBoosting: 0.3",
    "duże kroki — trening 1.000 po 51 drzewach, test 0.817",
    "zwykle już za dużo"
   ],
   [
    "GradientBoosting: 1.0",
    "każde drzewo poprawia błędy w całości — trening 1.000 po 12 drzewach (test 0.858 — tu szczęście)",
    "ryzyko nauki na pamięć; w AdaBoostClassifier to wartość domyślna"
   ],
   [
    "SGDRegressor: \"invscaling\" / \"constant\"",
    "tu to NAZWA strategii, liczba to eta0",
    ""
   ],
   [
    "Keras keras.optimizers.Adam(learning_rate=1e-3)",
    "krok optymalizatora",
    ""
   ],
   [
    "PyTorch — nazwa lr=",
    "torch.optim.Adam(params, lr=1e-3)",
    ""
   ],
   [
    "SGDClassifier / SGDRegressor: \"optimal\" (domyślnie w SGDClassifier)",
    "krok maleje sam według wzoru zależnego od alpha — eta0 jest wtedy pomijane",
    "zmiana eta0 nic nie da, dopóki nie ustawisz \"constant\" / \"invscaling\""
   ],
   [
    "TrainingArguments(learning_rate=0.01)",
    "transformers: za duży krok — BERT zapomina (accuracy 0.42)",
    "nie"
   ],
   [
    "stable-baselines3: PPO 0.0003, DQN 0.0001 (domyślnie)",
    "krok sieci agenta; w haśle 0.003 → PPO 500.0, DQN 75.3 (przy 0.0003: 207.4)",
    "RL: DQN czuły na krok, PPO mniej"
   ]
  ],
  "pulapka": "W SGDRegressor learning_rate=0.01 → InvalidParameterError — liczbę kroku podajesz w eta0, a learning_rate to tekst.",
  "podobne": [
   "n_estimators",
   "eta0",
   "learning_rate_init"
  ]
 },
 "stratify": {
  "co": "Zachowuje proporcje klas w obu częściach podziału (np. 10% oszustw w treningu i w teście).",
  "tabela": [
   [
    "None",
    "proporcje losowe — przy rzadkiej klasie test może jej prawie nie mieć",
    ""
   ],
   [
    "stratify=y",
    "te same proporcje klas w treningu i teście",
    "zawsze przy klasyfikacji"
   ]
  ],
  "pulapka": "Podajesz kolumnę z klasami (y), nie True.",
  "podobne": [
   "StratifiedKFold"
  ]
 },
 "atrybuty_tabeli": {
  "atrybuty": [
   {
    "n": ".shape",
    "co": "Kształt danych: (wiersze, kolumny).",
    "kiedy": "zawsze",
    "ma": "ndarray, DataFrame, Series",
    "pulapka": "df.shape() z nawiasami → TypeError: tuple is not callable."
   },
   {
    "n": ".dtype / .dtypes",
    "co": "Typ danych: dtype — tablicy / Series, dtypes — każdej kolumny ramki.",
    "kiedy": "zawsze",
    "ma": "ndarray, Series / DataFrame",
    "pulapka": "object zwykle znaczy „tekst” — liczby wczytane jako tekst też mają object."
   },
   {
    "n": ".columns / .index",
    "co": "Nazwy kolumn / etykiety wierszy ramki.",
    "kiedy": "zawsze",
    "ma": "DataFrame (Series ma .index)",
    "pulapka": "To obiekty Index, nie listy — .tolist() daje zwykłą listę."
   }
  ]
 },
 "coef_": {
  "atrybuty": [
   {
    "n": "coef_",
    "co": "Waga każdej cechy w modelu liniowym — o ile zmienia się wynik modelu, gdy cecha rośnie o 1. W regresji (LinearRegression, Ridge, Lasso) to wprost przewidywana liczba, np. +5 zł za każdy metr; w klasyfikacji (LogisticRegression, SVC z kernel=\"linear\") to „punkty” przed zamianą na szansę: dodatnia waga = cecha pcha w stronę klasy 1.",
    "kiedy": "po fit",
    "ma": "LinearRegression, Ridge, Lasso, LogisticRegression, SVC(kernel=\"linear\")",
    "pulapka": "Wielkości wag da się porównywać tylko przy cechach w tej samej skali (po StandardScaler)."
   }
  ]
 },
 "intercept_": {
  "atrybuty": [
   {
    "n": "intercept_",
    "co": "Wyraz wolny: wynik modelu, gdy wszystkie cechy = 0. W regresji to przewidywana liczba, w klasyfikacji (LogisticRegression, SVC) — przesunięcie granicy między klasami.",
    "kiedy": "po fit",
    "ma": "modele liniowe, SVC, MLP (tam intercepts_ — po jednym na warstwę)",
    "pulapka": "W LinearRegression to jedna liczba (1.0), w LogisticRegression tablica ([0.11]). Po skalowaniu (Pipeline ze StandardScaler) to przewidywanie dla ŚREDNICH cech, nie dla zera: 4.0 zamiast −199."
   }
  ]
 },
 "classes_": {
  "atrybuty": [
   {
    "n": "classes_",
    "co": "Lista nazw klas w takiej kolejności, w jakiej model ich używa. W tej samej kolejności są kolumny predict_proba — dzięki classes_ wiesz, która szansa dotyczy której klasy.",
    "kiedy": "po fit",
    "ma": "każdy klasyfikator",
    "pulapka": "Klasy są POSORTOWANE (liczby rosnąco, napisy alfabetycznie), a nie w kolejności z danych: przy etykietach „tak”, „nie” classes_ = [nie, tak], więc predict_proba [[0.19, 0.81]] to 0.81 dla „tak”."
   }
  ]
 },
 "feature_importances_": {
  "atrybuty": [
   {
    "n": "feature_importances_",
    "co": "Jak bardzo las (albo drzewo) korzystał z każdej cechy, zadając pytania. Każda cecha dostaje liczbę, a wszystkie razem dają 1 — np. 0.40 = ta cecha zrobiła 40% roboty.",
    "kiedy": "po fit",
    "ma": "DecisionTree…, RandomForest…, GradientBoosting…",
    "pulapka": "Za wysoko ocenia cechy z wieloma różnymi wartościami (np. numer klienta), choć nic nie mówią. Pewniej sprawdza to permutation_importance. 5 najważniejszych cech: np.argsort(…)[::-1][:5]."
   }
  ]
 }
};
