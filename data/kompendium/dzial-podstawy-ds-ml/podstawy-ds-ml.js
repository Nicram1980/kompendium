// Kompendium — Podstawy Data Science i ML (teoria dziedziny, góra spisu za Przekrojem).
(window.CELLS_KOMPENDIUM = window.CELLS_KOMPENDIUM || []).push(
  ...[
  {
    "tab": "kompendium",
    "type": "section",
    "id": "podstawy-ds-ml",
    "title": "Mapa pracy analityka",
    "level": 1,
    "html": "",
    "dzial": "Podstawy DS i ML",
    "dzialKolejnosc": 0,
    "synonimy": [
      "etapy projektu"
    ],
    "synonimy_en": [
      "data science workflow",
      "analyst workflow"
    ]
  },
  {
    "tab": "kompendium",
    "type": "theory",
    "id": "mapa-kroki",
    "title": "Od pytania do decyzji — 9 kroków w trzech etapach",
    "html": "<p>Analiza danych przypomina remont mieszkania: najwięcej czasu zajmuje przygotowanie (pomiary, zakupy, zrywanie starej farby), a samo malowanie to końcówka. Model ML jest takim „malowaniem” — ważnym, ale nie pierwszym. Często decyzja wychodzi już z prostej tabeli albo wykresu i model w ogóle nie jest potrzebny.</p><p>Kroki łączą się w trzy etapy. Kolejność nie jest sztywna: gdy w kroku 4 odkryjesz, że połowa kolumny to braki, wracasz do kroku 3.</p><div class=\"mc-wrap\"><table class=\"mc-tab\"><tr><th>etap</th><th>krok</th><th>pytanie kontrolne dla siebie</th><th>przydatne narzędzia</th></tr><tr><td rowspan=\"3\"><b>Zrozum</b></td><td>1. Pytanie</td><td>Kto skorzysta z wyniku i jak zmieni decyzję? Po czym poznam sukces?</td><td><a class=\"analiza-xlink\" data-id=\"pojecie-metryka\">metryka sukcesu</a></td></tr><tr><td>2. Dane</td><td>Co oznacza jeden wiersz? Ile ich jest? Jakie typy mają kolumny?</td><td><a class=\"analiza-xlink\" data-id=\"metoda-wczytywanie-plikow-csv-z-optymalizacja-1\"><code>read_csv</code></a>, <a class=\"analiza-xlink\" data-id=\"metoda-sql-setup-3\"><code>read_sql_query</code></a>, <a class=\"analiza-xlink\" data-id=\"metoda-eksploracja-struktury-danych-5\"><code>info</code></a>, <a class=\"analiza-xlink\" data-id=\"metoda-eksploracja-struktury-danych-3\"><code>shape</code></a></td></tr><tr><td>3. Czyszczenie</td><td>Gdzie są braki, powtórki, liczby nie do wiary? Ile wierszy stracę?</td><td><a class=\"analiza-xlink\" data-id=\"metoda-audyt-jakosci-danych-1\"><code>isna</code></a>, <a class=\"analiza-xlink\" data-id=\"metoda-obsluga-brakow-danych-1\"><code>dropna</code></a>, <a class=\"analiza-xlink\" data-id=\"metoda-obsluga-brakow-danych-2\"><code>fillna</code></a>, <a class=\"analiza-xlink\" data-id=\"metoda-audyt-jakosci-danych-2\"><code>duplicated</code></a>, <a class=\"analiza-xlink\" data-id=\"metoda-obsluga-brakow-danych-3\"><code>astype</code></a></td></tr><tr><td rowspan=\"3\"><b>Przygotuj i zbadaj</b></td><td>4. Eksploracja (EDA)</td><td>Jak rozkładają się liczby? Czym różnią się grupy? Co idzie w parze?</td><td><a class=\"analiza-xlink\" data-id=\"metoda-podstawowe-statystyki-i-opisy-1\"><code>describe</code></a>, <a class=\"analiza-xlink\" data-id=\"metoda-grupowanie-wielopoziomowe-groupby-1\"><code>groupby</code></a>, <a class=\"analiza-xlink\" data-id=\"metoda-pd-corr\"><code>corr</code></a>, <a class=\"analiza-xlink\" data-id=\"lex-viz-dobor\">który wykres</a></td></tr><tr><td>5. Cechy</td><td>Jakiej informacji brakuje w surowych kolumnach? Jak zamienić tekst na liczby?</td><td><a class=\"analiza-xlink\" data-id=\"metoda-tworzenie-nowych-cech-feature-engineering-1\">nowa kolumna</a>, <a class=\"analiza-xlink\" data-id=\"metoda-tworzenie-nowych-cech-feature-engineering-4\"><code>cut</code></a>, <a class=\"analiza-xlink\" data-id=\"metoda-ml-onehot\"><code>OneHotEncoder</code></a>, <a class=\"analiza-xlink\" data-id=\"metoda-ml-generalizacja-cv-leakage-api-2\"><code>StandardScaler</code></a></td></tr><tr><td>6. Model</td><td>Z czym porównam wynik? Czy prosty model nie wystarczy?</td><td><a class=\"analiza-xlink\" data-id=\"lex-ml-workflow\">podział → fit → predict</a>, <a class=\"analiza-xlink\" data-id=\"metoda-sklearn-narzedzia-leksykon-13\"><code>DummyRegressor</code></a> jako punkt odniesienia</td></tr><tr><td rowspan=\"3\"><b>Sprawdź i przekaż</b></td><td>7. Ocena</td><td>Czy model bije punkt odniesienia na danych, których nie widział?</td><td><a class=\"analiza-xlink\" data-id=\"lex-ml-k-metryki-reg\">metryki regresji</a>, <a class=\"analiza-xlink\" data-id=\"lex-ml-k-metryki-klas\">metryki klasyfikacji</a>, <a class=\"analiza-xlink\" data-id=\"metoda-ml-generalizacja-cv-leakage-api-3\"><code>cross_val_score</code></a></td></tr><tr><td>8. Komunikacja</td><td>Czy wniosek mieści się w jednym zdaniu i jednym wykresie?</td><td><a class=\"analiza-xlink\" data-id=\"lex-viz-opis\">tytuł, osie, legenda</a></td></tr><tr><td>9. Wdrożenie i pilnowanie</td><td>Co się stanie za pół roku, gdy dane się zmienią?</td><td>zapis modelu, regularne liczenie błędu na nowych danych</td></tr></table></div><p><b>Najczęstsze potknięcia:</b> liczenie „wszystkiego” bez pytania (krok 1), usuwanie wierszy bez sprawdzenia, ile ich jest (krok 3), średnia przy bardzo skośnych danych i korelacja wzięta za przyczynę (krok 4), cecha, która „zdradza” odpowiedź — wyciek danych (krok 5), ocena na danych treningowych (krok 7), wykres bez wniosku (krok 8).</p><p><b>Wniosek:</b> dobry projekt to przede wszystkim dobre pytanie i czyste dane; model to jeden z dziewięciu kroków.</p>",
    "synonimy": [
      "etapy projektu",
      "od pytania do decyzji",
      "plan analizy"
    ],
    "synonimy_en": [
      "data science process",
      "project steps",
      "workflow"
    ]
  },
  {
    "tab": "kompendium",
    "type": "theory",
    "id": "mapa-typy-zadan",
    "title": "Jakie pytanie, taki typ zadania",
    "html": "<p>Typ zadania wybiera się po tym, <b>jak ma wyglądać odpowiedź</b>. Zanim pomyślisz o modelu, dokończ zdanie: „Chcę dostać…”.</p><div class=\"mc-wrap\"><table class=\"mc-tab\"><tr><th>chcę dostać…</th><th>typ</th><th>przykład z życia</th><th>gdzie dalej</th></tr><tr><td>liczbę</td><td>regresja</td><td>ile minut zajmie jutro dojazd do pracy</td><td><a class=\"analiza-xlink\" data-id=\"lex-ml-k-regresja\">modele regresji</a></td></tr><tr><td>jedną z kilku etykiet (+ pewność)</td><td>klasyfikacja</td><td>czy wiadomość to spam; który gatunek pingwina</td><td><a class=\"analiza-xlink\" data-id=\"lex-ml-k-klasyfikacja\">modele klasyfikacji</a></td></tr><tr><td>grupy, których nikt nie nazwał</td><td>grupowanie (klasteryzacja)</td><td>jakie typy klientów odwiedzają sklep osiedlowy</td><td><a class=\"analiza-xlink\" data-id=\"lex-ml-k-nienadzorowane\">uczenie nienadzorowane</a></td></tr><tr><td>kolejność</td><td>rangowanie</td><td>które produkty pokazać klientowi jako pierwsze</td><td>wyszukiwarki, systemy rekomendacji</td></tr><tr><td>miejsce obiektu na obrazie</td><td>detekcja / segmentacja</td><td>gdzie na zdjęciu są samochody</td><td><a class=\"analiza-xlink\" data-id=\"lex-ml-sieci\">sieci (CNN)</a></td></tr><tr><td>nową treść</td><td>generowanie</td><td>streszczenie tekstu, obraz z opisu</td><td>duże modele językowe i obrazowe (poza zakresem Kompendium)</td></tr></table></div><p>Drugie pytanie: <b>czy w danych do nauki są prawidłowe odpowiedzi?</b> Tak → uczenie <b>nadzorowane</b> (regresja, klasyfikacja — zdecydowana większość praktycznych projektów). Nie → <b>nienadzorowane</b> (grupowanie, redukcja wymiarów). Bywa też uczenie <b>częściowo nadzorowane</b> (mało opisanych przykładów, dużo nieopisanych) i <b>przez wzmocnienie</b> (program uczy się na nagrodach i karach — gry, sterowanie robotem).</p><p><b>Co robi się zaraz potem:</b> wybór metryki pasującej do typu zadania i punktu odniesienia. Więcej: <a class=\"analiza-xlink\" data-id=\"pojecie-uczenie-nadzorowane\">Słownik → uczenie nadzorowane i nienadzorowane</a>, Kompendium → Wprowadzenie do uczenia maszynowego.</p>",
    "synonimy": [
      "rodzaj zadania",
      "regresja czy klasyfikacja",
      "jaki typ problemu"
    ],
    "synonimy_en": [
      "problem types",
      "task types"
    ]
  },
  {
    "tab": "kompendium",
    "type": "theory",
    "id": "mapa-przyklad",
    "title": "Przykład: 9 kroków na pingwinach",
    "html": "<p>Cała mapa na jednym publicznym zbiorze <code>penguins</code> (344 pingwiny z trzech gatunków, pomiary dzioba, płetwy i masy). Każdy krok ma krótki opis i kod pod przyciskiem — uruchamiaj po kolei, bo kolejne kroki korzystają z wyników poprzednich. Liczby w opisach pochodzą z uruchomienia tego kodu.</p>",
    "synonimy": [
      "przykład całego projektu",
      "projekt krok po kroku"
    ],
    "synonimy_en": [
      "end to end example"
    ]
  },
  {
    "tab": "kompendium",
    "type": "theory",
    "id": "mapa-k1",
    "title": "Krok 1. Pytanie",
    "html": "<p><b>Sytuacja:</b> na stacji badawczej zepsuła się waga terenowa, a dziób i płetwę da się zmierzyć zwykłą suwmiarką. <b>Pytanie:</b> czy z tych wymiarów i gatunku zgadniemy masę pingwina na tyle dobrze, żeby na razie obejść się bez wagi? <b>Wiersz</b> = jeden pingwin. <b>Miara sukcesu:</b> średni błąd w gramach (MAE) wyraźnie mniejszy niż przy zgadywaniu średniej.</p>",
    "synonimy": [
      "pytanie biznesowe",
      "cel analizy"
    ],
    "synonimy_en": [
      "business question",
      "problem definition"
    ]
  },
  {
    "tab": "kompendium",
    "type": "theory",
    "id": "mapa-k2",
    "title": "Krok 2. Dane",
    "html": "<p>Wczytanie i pierwszy rzut oka: 344 wiersze, 7 kolumn — trzy tekstowe (gatunek, wyspa, płeć) i cztery liczbowe. <code>info()</code> w kolumnie „Non-Null Count” od razu pokazuje, że gdzieś brakuje wartości: pomiary mają 342 wpisy, płeć tylko 333.</p>",
    "synonimy": [
      "zebranie danych",
      "źródła danych"
    ],
    "synonimy_en": [
      "data collection"
    ]
  },
  {
    "tab": "kompendium",
    "type": "code",
    "id": "mapa-kod-2",
    "code": "import pandas as pd\nimport seaborn as sns\nimport matplotlib.pyplot as plt\n\npingwiny = sns.load_dataset(\"penguins\")\nprint(\"wiersze, kolumny:\", pingwiny.shape)\nprint(pingwiny.head(3))\npingwiny.info()\n",
    "krok_tytul": "▶ Kod — krok 2. Dane"
  },
  {
    "tab": "kompendium",
    "type": "theory",
    "id": "mapa-k3",
    "title": "Krok 3. Czyszczenie",
    "html": "<p>Dwa pingwiny nie mają żadnych pomiarów — bez masy nie ma czego przewidywać, więc wypadają. 11 pingwinom brakuje płci; nie usuwamy ich (pomiary są dobre), tylko wpisujemy jawne „brak danych”, żeby nikt nie wziął pustego pola za trzecią płeć. Powtórzonych wierszy nie ma. Zostają 342 pingwiny bez żadnych braków.</p>",
    "synonimy": [
      "czyszczenie danych",
      "porządkowanie danych"
    ],
    "synonimy_en": [
      "data cleaning"
    ]
  },
  {
    "tab": "kompendium",
    "type": "code",
    "id": "mapa-kod-3",
    "code": "braki = pingwiny.isna().sum()\nprint(\"braki w kolumnach:\", braki[braki > 0].to_dict())\nprint(\"powtórzone wiersze:\", pingwiny.duplicated().sum())\n\n# bez masy nie ma czego przewidywać — takie wiersze wypadają\npingwiny = pingwiny.dropna(subset=[\"body_mass_g\"]).copy()\n# płeć nie wejdzie do modelu, ale do opisu zostawiamy wiersze z jasną etykietą braku\npingwiny[\"sex\"] = pingwiny[\"sex\"].fillna(\"brak danych\")\nprint(\"po porządkach:\", pingwiny.shape, \"| pozostałe braki:\", int(pingwiny.isna().sum().sum()))\n",
    "krok_tytul": "▶ Kod — krok 3. Czyszczenie"
  },
  {
    "tab": "kompendium",
    "type": "theory",
    "id": "mapa-k4",
    "title": "Krok 4. Eksploracja (EDA)",
    "html": "<p>Masa waha się od 2,7 do 6,3 kg. Gentoo ważą średnio ok. 5,1 kg, Adelie i Chinstrap ok. 3,7 kg — gatunek bardzo dużo mówi o masie. Długość płetwy idzie w parze z masą bardzo mocno (korelacja 0,87). Wniosek z EDA: model ma szansę, a gatunek musi trafić do cech.</p>",
    "synonimy": [
      "eksploracja danych",
      "pierwsze wykresy"
    ],
    "synonimy_en": [
      "exploratory data analysis",
      "eda"
    ]
  },
  {
    "tab": "kompendium",
    "type": "code",
    "id": "mapa-kod-4",
    "code": "wymiary = [\"bill_length_mm\", \"bill_depth_mm\", \"flipper_length_mm\", \"body_mass_g\"]\nprint(pingwiny[wymiary].describe().round(1))\n\nprint(\"\\nśrednia masa wg gatunku (g):\")\nprint(pingwiny.groupby(\"species\")[\"body_mass_g\"].mean().round(0))\n\nr = pingwiny[\"flipper_length_mm\"].corr(pingwiny[\"body_mass_g\"])\nprint(\"\\nkorelacja płetwa – masa:\", round(r, 2))\n",
    "krok_tytul": "▶ Kod — krok 4. Eksploracja (EDA)"
  },
  {
    "tab": "kompendium",
    "type": "theory",
    "id": "mapa-k5",
    "title": "Krok 5. Cechy",
    "html": "<p>Model rozumie tylko liczby, więc gatunek zamieniamy na kolumny 0/1 (<code>get_dummies</code>; jedna kategoria — Adelie — zostaje „domyślna”, gdy obie kolumny mają 0). Przy okazji powstaje nowa cecha opisowa: proporcja dzioba (długość / grubość) — u Gentoo wyraźnie większa, bo mają długie, smukłe dzioby.</p>",
    "synonimy": [
      "tworzenie cech",
      "przygotowanie cech"
    ],
    "synonimy_en": [
      "feature engineering"
    ]
  },
  {
    "tab": "kompendium",
    "type": "code",
    "id": "mapa-kod-5",
    "code": "pingwiny[\"dziob_proporcja\"] = pingwiny[\"bill_length_mm\"] / pingwiny[\"bill_depth_mm\"]\ngatunki = pd.get_dummies(pingwiny[\"species\"], prefix=\"gat\", dtype=int)   # tekst → kolumny 0/1\npingwiny = pd.concat([pingwiny, gatunki], axis=1)\n\ncechy = [\"flipper_length_mm\", \"bill_length_mm\", \"bill_depth_mm\", \"gat_Chinstrap\", \"gat_Gentoo\"]\nprint(pingwiny[[\"species\", \"dziob_proporcja\", \"gat_Chinstrap\", \"gat_Gentoo\"]].sample(4, random_state=1).round(2))\n",
    "krok_tytul": "▶ Kod — krok 5. Cechy"
  },
  {
    "tab": "kompendium",
    "type": "theory",
    "id": "mapa-k6",
    "title": "Krok 6. Model",
    "html": "<p>Podział 75/25, potem dwa modele: punkt odniesienia (zawsze średnia masa z treningu, ok. 4,2 kg) i regresja liniowa. Współczynnik przy płetwie czyta się jak zdanie: „1 mm dłuższa płetwa to średnio ok. 20 g więcej, przy tym samym gatunku i dziobie”.</p>",
    "synonimy": [
      "wybór modelu",
      "trenowanie"
    ],
    "synonimy_en": [
      "modeling",
      "model training"
    ]
  },
  {
    "tab": "kompendium",
    "type": "code",
    "id": "mapa-kod-6",
    "code": "from sklearn.model_selection import train_test_split\nfrom sklearn.dummy import DummyRegressor\nfrom sklearn.linear_model import LinearRegression\n\nX = pingwiny[cechy]\ny = pingwiny[\"body_mass_g\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=11)\n\nbaseline = DummyRegressor().fit(X_train, y_train)      # zawsze średnia masa z treningu\nmodel = LinearRegression().fit(X_train, y_train)\nprint(f\"baseline zgaduje zawsze: {baseline.predict(X_test[:1])[0]:.0f} g\")\nprint(f\"każdy 1 mm płetwy to średnio {model.coef_[0]:+.1f} g masy (przy tym samym gatunku i dziobie)\")\n",
    "krok_tytul": "▶ Kod — krok 6. Model"
  },
  {
    "tab": "kompendium",
    "type": "theory",
    "id": "mapa-k7",
    "title": "Krok 7. Ocena",
    "html": "<p>Na pingwinach z testu: zgadywanie średnią myli się średnio o ok. 683 g, regresja — o ok. 225 g, czyli trzy razy mniej. R² = 0,88: model wyjaśnia większość różnic w masie. Cel z kroku 1 osiągnięty.</p>",
    "synonimy": [
      "ocena modelu",
      "metryki"
    ],
    "synonimy_en": [
      "evaluation"
    ]
  },
  {
    "tab": "kompendium",
    "type": "code",
    "id": "mapa-kod-7",
    "code": "from sklearn.metrics import mean_absolute_error, r2_score\n\nfor nazwa, m in [(\"baseline (średnia)\", baseline), (\"regresja liniowa\", model)]:\n    p = m.predict(X_test)\n    print(f\"{nazwa:20} MAE = {mean_absolute_error(y_test, p):5.0f} g   R² = {r2_score(y_test, p):5.2f}\")\n",
    "krok_tytul": "▶ Kod — krok 7. Ocena"
  },
  {
    "tab": "kompendium",
    "type": "theory",
    "id": "mapa-k8",
    "title": "Krok 8. Komunikacja",
    "html": "<p>Do kierownika stacji idzie jeden wykres z tytułem, który <i>jest</i> wnioskiem, osie z jednostkami i jedno zdanie: „z suwmiarki zgadniemy masę z dokładnością ok. ±225 g”. Bez tabel z sześcioma miejscami po przecinku.</p>",
    "synonimy": [
      "prezentacja wyników",
      "raport",
      "wnioski"
    ],
    "synonimy_en": [
      "communication",
      "reporting",
      "storytelling"
    ]
  },
  {
    "tab": "kompendium",
    "type": "code",
    "id": "mapa-kod-8",
    "code": "fig, ax = plt.subplots(figsize=(8, 4))\nsns.scatterplot(data=pingwiny, x=\"flipper_length_mm\", y=\"body_mass_g\", hue=\"species\", s=25, ax=ax)\nax.set_title(\"Dłuższa płetwa = cięższy pingwin; Gentoo to wyraźnie najcięższy gatunek\")\nax.set_xlabel(\"długość płetwy [mm]\")\nax.set_ylabel(\"masa [g]\")\nax.grid(alpha=0.3)\nplt.show()\n\nblad = mean_absolute_error(y_test, model.predict(X_test))\nprint(f\"Wniosek: z płetwy, dzioba i gatunku zgadniemy masę pingwina średnio z dokładnością ±{blad:.0f} g.\")\n",
    "krok_tytul": "▶ Kod — krok 8. Komunikacja"
  },
  {
    "tab": "kompendium",
    "type": "theory",
    "id": "mapa-k9",
    "title": "Krok 9. Wdrożenie i pilnowanie",
    "html": "<p>Jeśli model ma działać dłużej, zapisujesz go (<code>joblib.dump(model, \"model_masa.joblib\")</code>) i co jakiś czas sprawdzasz na pingwinach zważonych już naprawioną wagą, czy błąd nadal jest w okolicy 225 g. Gdy rośnie — coś się zmieniło (np. inny sezon, pingwiny po okresie głodu ważą mniej przy tych samych wymiarach) i model trzeba douczyć na świeżych danych.</p>",
    "synonimy": [
      "wdrożenie",
      "monitorowanie modelu"
    ],
    "synonimy_en": [
      "deployment",
      "monitoring"
    ]
  },
  {
    "tab": "kompendium",
    "type": "theory",
    "id": "nasze-zbiory-przykladowe",
    "title": "Nasze zbiory przykładowe",
    "html": "<p>W nowych przykładach Kompendium używamy kilku <b>własnych, małych zbiorów</b>. Są wymyślone (nie pochodzą z żadnego podręcznika ani szkolenia), ale realistyczne — liczby da się ogarnąć wzrokiem, a ten sam zbiór wraca w wielu hasłach, więc łatwo porównać, co robi każda metoda.</p><p><b>Jak ich używać:</b> w komórkach Kompendium wystarczy napisać nazwę, np. <code>df_sklep.head()</code> — zbiór wczyta się sam. We własnym notatniku skopiuj tabelę jako <code>pd.DataFrame({...})</code> (przykład w kodzie poniżej). Większe, publiczne zbiory (<code>penguins</code>, <code>tips</code>, <code>titanic</code>, <code>diamonds</code>) wczytuje <code>sns.load_dataset(\"nazwa\")</code>.</p><div class=\"mc-wrap\"><table class=\"mc-tab\"><tr><th>zmienna</th><th>co to jest</th><th>jeden wiersz to…</th><th>wiersze</th><th>dobre do</th></tr><tr><td><code>df_mieszkania</code></td><td>Mieszkania w jednym mieście</td><td>jedno mieszkanie wystawione na sprzedaż</td><td>30</td><td>regresja (cena z metrażu i odległości), korelacja, groupby po dzielnicy</td></tr><tr><td><code>df_sklep</code></td><td>Sklep osiedlowy — dwa tygodnie</td><td>jeden dzień pracy sklepu</td><td>14</td><td>sumy i średnie, groupby po dniu tygodnia, trend w czasie, wartość koszyka</td></tr><tr><td><code>df_dojazdy</code></td><td>Dojazdy do pracy — pięć osób przez cztery tygodnie</td><td>jeden dojazd jednej osoby w danym tygodniu</td><td>20</td><td>filtrowanie, tabele przestawne (osoba × pogoda), porównanie grup, kategorie</td></tr><tr><td><code>df_oceny</code></td><td>Oceny w klasie</td><td>ocena jednego ucznia z jednego przedmiotu</td><td>24</td><td>format długi → pivot, średnie wg ucznia i przedmiotu, korelacja obecność ↔ ocena</td></tr><tr><td><code>df_pogoda</code></td><td>Stacja pogodowa — dwa tygodnie kwietnia</td><td>jeden dzień pomiarów</td><td>14</td><td>szeregi czasowe (rolling, diff), nowe kolumny (rozpiętość temperatur), korelacja opad ↔ wilgotność</td></tr><tr><td><code>df_miasta</code></td><td>Sieć sklepów sportowych — 4 miasta przez rok</td><td>sprzedaż jednej kategorii w jednym miesiącu (osobna kolumna dla każdego miasta)</td><td>36</td><td>udziały % miast, tabela kategoria × miasto, sumy po kolumnach (axis), normalizacja, korelacje między miastami, PCA</td></tr></table></div><details><summary><b>Mieszkania w jednym mieście</b> — <code>df_mieszkania</code></summary><p><code>metraz</code> — powierzchnia w m²; <code>pokoje</code> — liczba pokoi; <code>pietro</code> — piętro (0 = parter); <code>dzielnica</code> — jedna z 4 dzielnic; <code>odleglosc_km</code> — odległość od rynku w km; <code>cena_tys</code> — cena w tys. zł.</p><div class=\"mc-wrap\"><table class=\"mc-tab\"><tr><th>metraz</th><th>pokoje</th><th>pietro</th><th>dzielnica</th><th>odleglosc_km</th><th>cena_tys</th></tr><tr><td>27</td><td>1</td><td>5</td><td>Centrum</td><td>0.5</td><td>332</td></tr><tr><td>84</td><td>3</td><td>7</td><td>Stare Podgórze</td><td>4.1</td><td>816</td></tr><tr><td>32</td><td>2</td><td>2</td><td>Zielone Wzgórza</td><td>5.8</td><td>285</td></tr><tr><td>68</td><td>3</td><td>6</td><td>Osiedle Leśne</td><td>8.9</td><td>447</td></tr><tr><td>58</td><td>2</td><td>3</td><td>Centrum</td><td>0.8</td><td>615</td></tr><tr><td>32</td><td>1</td><td>3</td><td>Stare Podgórze</td><td>3.1</td><td>320</td></tr><tr><td>95</td><td>4</td><td>3</td><td>Zielone Wzgórza</td><td>6.6</td><td>847</td></tr><tr><td>72</td><td>3</td><td>2</td><td>Osiedle Leśne</td><td>7.9</td><td>590</td></tr><tr><td>58</td><td>2</td><td>8</td><td>Centrum</td><td>2.0</td><td>642</td></tr><tr><td>26</td><td>1</td><td>2</td><td>Stare Podgórze</td><td>3.0</td><td>276</td></tr><tr><td>33</td><td>1</td><td>6</td><td>Zielone Wzgórza</td><td>6.2</td><td>303</td></tr><tr><td>69</td><td>4</td><td>1</td><td>Osiedle Leśne</td><td>9.5</td><td>423</td></tr><tr><td>28</td><td>1</td><td>3</td><td>Centrum</td><td>3.5</td><td>301</td></tr><tr><td>28</td><td>2</td><td>6</td><td>Stare Podgórze</td><td>4.2</td><td>259</td></tr><tr><td>28</td><td>1</td><td>7</td><td>Zielone Wzgórza</td><td>6.0</td><td>258</td></tr><tr><td>57</td><td>2</td><td>8</td><td>Osiedle Leśne</td><td>8.5</td><td>376</td></tr><tr><td>77</td><td>4</td><td>2</td><td>Centrum</td><td>0.4</td><td>867</td></tr><tr><td>62</td><td>3</td><td>8</td><td>Stare Podgórze</td><td>3.7</td><td>546</td></tr><tr><td>33</td><td>1</td><td>8</td><td>Zielone Wzgórza</td><td>5.4</td><td>312</td></tr><tr><td>33</td><td>1</td><td>6</td><td>Osiedle Leśne</td><td>9.4</td><td>242</td></tr><tr><td>85</td><td>3</td><td>5</td><td>Centrum</td><td>1.0</td><td>959</td></tr><tr><td>38</td><td>1</td><td>1</td><td>Stare Podgórze</td><td>3.9</td><td>353</td></tr><tr><td>31</td><td>2</td><td>5</td><td>Zielone Wzgórza</td><td>5.8</td><td>277</td></tr><tr><td>79</td><td>3</td><td>5</td><td>Osiedle Leśne</td><td>7.2</td><td>624</td></tr><tr><td>35</td><td>2</td><td>3</td><td>Centrum</td><td>3.0</td><td>335</td></tr><tr><td>67</td><td>3</td><td>7</td><td>Stare Podgórze</td><td>2.6</td><td>730</td></tr><tr><td>68</td><td>3</td><td>3</td><td>Zielone Wzgórza</td><td>5.7</td><td>588</td></tr><tr><td>49</td><td>3</td><td>0</td><td>Osiedle Leśne</td><td>9.5</td><td>301</td></tr><tr><td>42</td><td>2</td><td>8</td><td>Stare Podgórze</td><td>3.6</td><td>451</td></tr><tr><td>86</td><td>4</td><td>2</td><td>Osiedle Leśne</td><td>8.0</td><td>658</td></tr></table></div></details><details><summary><b>Sklep osiedlowy — dwa tygodnie</b> — <code>df_sklep</code></summary><p><code>data</code> — data (RRRR-MM-DD); <code>dzien</code> — dzień tygodnia (skrót); <code>klienci</code> — liczba paragonów; <code>sprzedaz_zl</code> — utarg dnia w zł; <code>top_kategoria</code> — kategoria, która tego dnia sprzedała się najlepiej.</p><div class=\"mc-wrap\"><table class=\"mc-tab\"><tr><th>data</th><th>dzien</th><th>klienci</th><th>sprzedaz_zl</th><th>top_kategoria</th></tr><tr><td>2026-03-02</td><td>pon</td><td>131</td><td>3851</td><td>pieczywo</td></tr><tr><td>2026-03-03</td><td>wt</td><td>110</td><td>3810</td><td>nabiał</td></tr><tr><td>2026-03-04</td><td>śr</td><td>127</td><td>4555</td><td>napoje</td></tr><tr><td>2026-03-05</td><td>czw</td><td>121</td><td>4439</td><td>pieczywo</td></tr><tr><td>2026-03-06</td><td>pt</td><td>155</td><td>5020</td><td>napoje</td></tr><tr><td>2026-03-07</td><td>sob</td><td>163</td><td>5480</td><td>słodycze</td></tr><tr><td>2026-03-08</td><td>nd</td><td>102</td><td>2639</td><td>warzywa</td></tr><tr><td>2026-03-09</td><td>pon</td><td>113</td><td>4336</td><td>nabiał</td></tr><tr><td>2026-03-10</td><td>wt</td><td>128</td><td>4770</td><td>pieczywo</td></tr><tr><td>2026-03-11</td><td>śr</td><td>106</td><td>3720</td><td>napoje</td></tr><tr><td>2026-03-12</td><td>czw</td><td>136</td><td>3542</td><td>nabiał</td></tr><tr><td>2026-03-13</td><td>pt</td><td>161</td><td>5113</td><td>napoje</td></tr><tr><td>2026-03-14</td><td>sob</td><td>144</td><td>5247</td><td>napoje</td></tr><tr><td>2026-03-15</td><td>nd</td><td>109</td><td>3589</td><td>słodycze</td></tr></table></div></details><details><summary><b>Dojazdy do pracy — pięć osób przez cztery tygodnie</b> — <code>df_dojazdy</code></summary><p><code>osoba</code> — imię; <code>tydzien</code> — numer tygodnia 1–4; <code>pogoda</code> — słońce / deszcz / śnieg; <code>srodek</code> — rower / autobus / samochód / pieszo; <code>km</code> — długość trasy; <code>czas_min</code> — czas dojazdu w minutach.</p><div class=\"mc-wrap\"><table class=\"mc-tab\"><tr><th>osoba</th><th>tydzien</th><th>pogoda</th><th>srodek</th><th>km</th><th>czas_min</th></tr><tr><td>Ola</td><td>1</td><td>słońce</td><td>rower</td><td>4.5</td><td>15</td></tr><tr><td>Kuba</td><td>1</td><td>słońce</td><td>autobus</td><td>7.0</td><td>29</td></tr><tr><td>Zosia</td><td>1</td><td>słońce</td><td>pieszo</td><td>1.4</td><td>15</td></tr><tr><td>Marek</td><td>1</td><td>słońce</td><td>samochód</td><td>12.0</td><td>24</td></tr><tr><td>Iga</td><td>1</td><td>słońce</td><td>rower</td><td>3.2</td><td>10</td></tr><tr><td>Ola</td><td>2</td><td>deszcz</td><td>rower</td><td>4.5</td><td>16</td></tr><tr><td>Kuba</td><td>2</td><td>deszcz</td><td>autobus</td><td>7.0</td><td>35</td></tr><tr><td>Zosia</td><td>2</td><td>deszcz</td><td>pieszo</td><td>1.4</td><td>16</td></tr><tr><td>Marek</td><td>2</td><td>deszcz</td><td>samochód</td><td>12.0</td><td>27</td></tr><tr><td>Iga</td><td>2</td><td>deszcz</td><td>rower</td><td>3.2</td><td>8</td></tr><tr><td>Ola</td><td>3</td><td>słońce</td><td>rower</td><td>4.5</td><td>16</td></tr><tr><td>Kuba</td><td>3</td><td>słońce</td><td>autobus</td><td>7.0</td><td>30</td></tr><tr><td>Zosia</td><td>3</td><td>słońce</td><td>pieszo</td><td>1.4</td><td>18</td></tr><tr><td>Marek</td><td>3</td><td>słońce</td><td>samochód</td><td>12.0</td><td>30</td></tr><tr><td>Iga</td><td>3</td><td>słońce</td><td>rower</td><td>3.2</td><td>13</td></tr><tr><td>Ola</td><td>4</td><td>śnieg</td><td>autobus</td><td>4.5</td><td>27</td></tr><tr><td>Kuba</td><td>4</td><td>śnieg</td><td>autobus</td><td>7.0</td><td>44</td></tr><tr><td>Zosia</td><td>4</td><td>śnieg</td><td>pieszo</td><td>1.4</td><td>21</td></tr><tr><td>Marek</td><td>4</td><td>śnieg</td><td>samochód</td><td>12.0</td><td>35</td></tr><tr><td>Iga</td><td>4</td><td>śnieg</td><td>autobus</td><td>3.2</td><td>25</td></tr></table></div></details><details><summary><b>Oceny w klasie</b> — <code>df_oceny</code></summary><p><code>uczen</code> — imię ucznia; <code>przedmiot</code> — matematyka / polski / biologia; <code>ocena</code> — ocena 1–6; <code>obecnosc_proc</code> — frekwencja ucznia w %.</p><div class=\"mc-wrap\"><table class=\"mc-tab\"><tr><th>uczen</th><th>przedmiot</th><th>ocena</th><th>obecnosc_proc</th></tr><tr><td>Ania</td><td>matematyka</td><td>5</td><td>95</td></tr><tr><td>Ania</td><td>polski</td><td>5</td><td>97</td></tr><tr><td>Ania</td><td>biologia</td><td>5</td><td>93</td></tr><tr><td>Bartek</td><td>matematyka</td><td>4</td><td>100</td></tr><tr><td>Bartek</td><td>polski</td><td>5</td><td>100</td></tr><tr><td>Bartek</td><td>biologia</td><td>5</td><td>96</td></tr><tr><td>Celina</td><td>matematyka</td><td>6</td><td>98</td></tr><tr><td>Celina</td><td>polski</td><td>5</td><td>96</td></tr><tr><td>Celina</td><td>biologia</td><td>5</td><td>99</td></tr><tr><td>Dawid</td><td>matematyka</td><td>5</td><td>88</td></tr><tr><td>Dawid</td><td>polski</td><td>4</td><td>95</td></tr><tr><td>Dawid</td><td>biologia</td><td>5</td><td>94</td></tr><tr><td>Ewa</td><td>matematyka</td><td>5</td><td>89</td></tr><tr><td>Ewa</td><td>polski</td><td>5</td><td>92</td></tr><tr><td>Ewa</td><td>biologia</td><td>4</td><td>92</td></tr><tr><td>Filip</td><td>matematyka</td><td>4</td><td>94</td></tr><tr><td>Filip</td><td>polski</td><td>5</td><td>88</td></tr><tr><td>Filip</td><td>biologia</td><td>5</td><td>93</td></tr><tr><td>Gosia</td><td>matematyka</td><td>3</td><td>77</td></tr><tr><td>Gosia</td><td>polski</td><td>3</td><td>79</td></tr><tr><td>Gosia</td><td>biologia</td><td>3</td><td>79</td></tr><tr><td>Henryk</td><td>matematyka</td><td>4</td><td>87</td></tr><tr><td>Henryk</td><td>polski</td><td>4</td><td>89</td></tr><tr><td>Henryk</td><td>biologia</td><td>4</td><td>96</td></tr></table></div></details><details><summary><b>Stacja pogodowa — dwa tygodnie kwietnia</b> — <code>df_pogoda</code></summary><p><code>data</code> — data pomiaru; <code>temp_min</code> — temperatura minimalna °C; <code>temp_max</code> — temperatura maksymalna °C; <code>opad_mm</code> — suma opadu w mm; <code>wiatr_kmh</code> — najsilniejszy podmuch w km/h; <code>wilgotnosc</code> — średnia wilgotność w %.</p><div class=\"mc-wrap\"><table class=\"mc-tab\"><tr><th>data</th><th>temp_min</th><th>temp_max</th><th>opad_mm</th><th>wiatr_kmh</th><th>wilgotnosc</th></tr><tr><td>2026-04-06</td><td>5.3</td><td>10.8</td><td>0.0</td><td>28</td><td>62</td></tr><tr><td>2026-04-07</td><td>5.7</td><td>11.1</td><td>2.9</td><td>28</td><td>93</td></tr><tr><td>2026-04-08</td><td>3.9</td><td>12.6</td><td>0.0</td><td>6</td><td>74</td></tr><tr><td>2026-04-09</td><td>5.5</td><td>12.3</td><td>0.0</td><td>13</td><td>72</td></tr><tr><td>2026-04-10</td><td>6.9</td><td>14.0</td><td>0.7</td><td>14</td><td>73</td></tr><tr><td>2026-04-11</td><td>2.8</td><td>11.6</td><td>8.1</td><td>19</td><td>85</td></tr><tr><td>2026-04-12</td><td>7.4</td><td>12.8</td><td>0.0</td><td>1</td><td>73</td></tr><tr><td>2026-04-13</td><td>6.3</td><td>12.0</td><td>0.0</td><td>5</td><td>70</td></tr><tr><td>2026-04-14</td><td>2.9</td><td>10.9</td><td>6.1</td><td>11</td><td>91</td></tr><tr><td>2026-04-15</td><td>3.0</td><td>9.4</td><td>0.0</td><td>12</td><td>75</td></tr><tr><td>2026-04-16</td><td>0.0</td><td>7.0</td><td>5.9</td><td>14</td><td>89</td></tr><tr><td>2026-04-17</td><td>-2.7</td><td>5.3</td><td>4.4</td><td>15</td><td>83</td></tr><tr><td>2026-04-18</td><td>-0.8</td><td>6.5</td><td>0.0</td><td>15</td><td>64</td></tr><tr><td>2026-04-19</td><td>0.2</td><td>5.9</td><td>4.2</td><td>13</td><td>84</td></tr></table></div></details><details><summary><b>Sieć sklepów sportowych — 4 miasta przez rok</b> — <code>df_miasta</code></summary><p><code>miesiac</code> — numer miesiąca 1–12; <code>kategoria</code> — bieganie / rowery / narty; <code>krakow</code>, <code>gdansk</code>, <code>poznan</code>, <code>lublin</code> — sprzedaż w danym mieście w tys. zł. Układ „szeroki”: każde miasto to osobna kolumna, więc sumy po kolumnach (<code>sum(axis=0)</code>) dają wynik miasta, a sumy po wierszach — wynik całej sieci. Celowo jest tu jeden rekord: grudzień, narty w Krakowie (95 tys. zł).</p><div class=\"mc-wrap\"><table class=\"mc-tab\"><tr><th>miesiac</th><th>kategoria</th><th>krakow</th><th>gdansk</th><th>poznan</th><th>lublin</th></tr><tr><td>1</td><td>bieganie</td><td>10</td><td>7</td><td>8</td><td>3</td></tr><tr><td>1</td><td>rowery</td><td>2</td><td>3</td><td>2</td><td>1</td></tr><tr><td>1</td><td>narty</td><td>46</td><td>5</td><td>7</td><td>3</td></tr><tr><td>2</td><td>bieganie</td><td>10</td><td>8</td><td>8</td><td>4</td></tr><tr><td>2</td><td>rowery</td><td>4</td><td>5</td><td>3</td><td>1</td></tr><tr><td>2</td><td>narty</td><td>33</td><td>4</td><td>6</td><td>3</td></tr><tr><td>3</td><td>bieganie</td><td>14</td><td>11</td><td>12</td><td>6</td></tr><tr><td>3</td><td>rowery</td><td>7</td><td>9</td><td>6</td><td>2</td></tr><tr><td>3</td><td>narty</td><td>15</td><td>2</td><td>3</td><td>1</td></tr><tr><td>4</td><td>bieganie</td><td>18</td><td>11</td><td>16</td><td>5</td></tr><tr><td>4</td><td>rowery</td><td>11</td><td>17</td><td>10</td><td>4</td></tr><tr><td>4</td><td>narty</td><td>6</td><td>1</td><td>1</td><td>1</td></tr><tr><td>5</td><td>bieganie</td><td>21</td><td>16</td><td>15</td><td>7</td></tr><tr><td>5</td><td>rowery</td><td>15</td><td>20</td><td>13</td><td>5</td></tr><tr><td>5</td><td>narty</td><td>3</td><td>0</td><td>1</td><td>0</td></tr><tr><td>6</td><td>bieganie</td><td>18</td><td>13</td><td>14</td><td>5</td></tr><tr><td>6</td><td>rowery</td><td>19</td><td>22</td><td>16</td><td>6</td></tr><tr><td>6</td><td>narty</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>7</td><td>bieganie</td><td>16</td><td>10</td><td>10</td><td>5</td></tr><tr><td>7</td><td>rowery</td><td>23</td><td>29</td><td>17</td><td>6</td></tr><tr><td>7</td><td>narty</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>8</td><td>bieganie</td><td>16</td><td>10</td><td>11</td><td>4</td></tr><tr><td>8</td><td>rowery</td><td>18</td><td>21</td><td>13</td><td>7</td></tr><tr><td>8</td><td>narty</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>9</td><td>bieganie</td><td>15</td><td>12</td><td>11</td><td>5</td></tr><tr><td>9</td><td>rowery</td><td>12</td><td>14</td><td>9</td><td>4</td></tr><tr><td>9</td><td>narty</td><td>3</td><td>0</td><td>1</td><td>0</td></tr><tr><td>10</td><td>bieganie</td><td>15</td><td>11</td><td>13</td><td>6</td></tr><tr><td>10</td><td>rowery</td><td>5</td><td>8</td><td>4</td><td>2</td></tr><tr><td>10</td><td>narty</td><td>10</td><td>1</td><td>1</td><td>1</td></tr><tr><td>11</td><td>bieganie</td><td>10</td><td>8</td><td>9</td><td>4</td></tr><tr><td>11</td><td>rowery</td><td>3</td><td>3</td><td>2</td><td>1</td></tr><tr><td>11</td><td>narty</td><td>24</td><td>3</td><td>5</td><td>2</td></tr><tr><td>12</td><td>bieganie</td><td>9</td><td>6</td><td>8</td><td>3</td></tr><tr><td>12</td><td>rowery</td><td>3</td><td>3</td><td>2</td><td>1</td></tr><tr><td>12</td><td>narty</td><td>95</td><td>7</td><td>10</td><td>6</td></tr></table></div></details><p><b>Co robi się zaraz potem:</b> mieszkania prowadzą przez cały <a class=\"analiza-xlink\" data-id=\"ml-podstawowe-pojecia\">wstęp do ML</a>; pozostałe zbiory pojawiają się w przykładach przy hasłach pandas, statystyki i wykresów.</p>",
    "synonimy": [
      "zbiory danych",
      "przykładowe dane",
      "jakie dane w kompendium"
    ],
    "synonimy_en": [
      "datasets",
      "sample data"
    ]
  },
  {
    "tab": "kompendium",
    "type": "code",
    "id": "nasze-zbiory-kod",
    "code": "for nazwa, df in [(\"df_mieszkania\", df_mieszkania), (\"df_sklep\", df_sklep), (\"df_dojazdy\", df_dojazdy),\n                 (\"df_oceny\", df_oceny), (\"df_pogoda\", df_pogoda)]:\n    print(f\"{nazwa:14} kształt {df.shape} → kolumny: {', '.join(df.columns)}\")\n\n# we własnym notatniku: ten sam zbiór z ręki (tu pierwsze 4 dni sklepu)\nimport pandas as pd\nsklep = pd.DataFrame({\n    \"dzien\": [\"pon\", \"wt\", \"śr\", \"czw\"],\n    \"klienci\": [131, 110, 127, 121],\n    \"sprzedaz_zl\": [3851, 3810, 4555, 4439],\n})\nprint(sklep.assign(koszyk_zl=(sklep[\"sprzedaz_zl\"] / sklep[\"klienci\"]).round(2)))\n",
    "krok_tytul": "▶ Kod — nasze zbiory"
  }
]
);
