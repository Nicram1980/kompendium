// PULA ZADAŃ (tryb „Bez AI” generatora w Pracowni) — temat: pandas I: wczytanie, wybór, czyszczenie.
// AUTOGENEROWANE ze specyfikacji; „Ma wyjść” = prawdziwy wydruk rozwiązania wzorcowego. Każde zadanie samodzielne.
window.PULA_ZADAN = (window.PULA_ZADAN || []).concat([
 {
  "type": "exercise",
  "id": "pz-pandas1-01",
  "temat": "pandas1",
  "title": "Stan owoców w warzywniaku",
  "difficulty": "easy",
  "html": "<p>Prowadzisz mały warzywniak. Masz zapisane trzy owoce: nazwę, cenę za kg i ile kg zostało w magazynie. Chcesz z tego zrobić porządną tabelę, z którą da się potem liczyć.</p><p>Ile wierszy i kolumn ma tabela i jak nazywają się kolumny? Czego masz najmniej?</p><p><b>Dane:</b> słownik <code>slownik</code> (klucze = nazwy kolumn) w kodzie startowym.</p><p><b>Odpowiedz:</b> tabela, jej rozmiar (wiersze, kolumny) i lista nazw kolumn + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\nslownik = {\"owoc\": [\"jabłko\", \"banan\", \"kiwi\"], \"cena_kg\": [4.5, 6.2, 12.0], \"stan_kg\": [120, 80, 15]}\n\n# TODO: zrób tabelę (DataFrame) ze słownika\ndf = ___\n\n# TODO: wypisz tabelę, jej rozmiar i listę nazw kolumn\n",
  "solution": "import pandas as pd\nslownik = {\"owoc\": [\"jabłko\", \"banan\", \"kiwi\"], \"cena_kg\": [4.5, 6.2, 12.0], \"stan_kg\": [120, 80, 15]}\n\ndf = pd.DataFrame(slownik)\nprint(df)\nprint(df.shape)\nprint(list(df.columns))\n",
  "wynik": "     owoc  cena_kg  stan_kg\n0  jabłko      4.5      120\n1   banan      6.2       80\n2    kiwi     12.0       15\n(3, 3)\n['owoc', 'cena_kg', 'stan_kg']\n",
  "kompendium": [
   "tworzenie-ramek-danych-dataframe"
  ],
  "wykres": false,
  "sytuacja": "<p>Prowadzisz mały warzywniak. Masz zapisane trzy owoce: nazwę, cenę za kg i ile kg zostało w magazynie. Chcesz z tego zrobić porządną tabelę, z którą da się potem liczyć.</p><p>Ile wierszy i kolumn ma tabela i jak nazywają się kolumny? Czego masz najmniej?</p>",
  "dane": "słownik <code>slownik</code> (klucze = nazwy kolumn) w kodzie startowym.",
  "odpowiedz": "tabela, jej rozmiar (wiersze, kolumny) i lista nazw kolumn + jedno zdanie wniosku.",
  "wymagaj": "kolumny",
  "wniosek": "Tabela ma 3 wiersze i 3 kolumny; najmniej zostało kiwi — tylko 15 kg, choć to najdroższy owoc (12.0 zł za kg).",
  "stopnie": {
   "1": "import pandas as pd\nslownik = {\"owoc\": [\"jabłko\", \"banan\", \"kiwi\"], \"cena_kg\": [4.5, 6.2, 12.0], \"stan_kg\": [120, 80, 15]}\n\n",
   "2": "import pandas as pd\nslownik = {\"owoc\": [\"jabłko\", \"banan\", \"kiwi\"], \"cena_kg\": [4.5, 6.2, 12.0], \"stan_kg\": [120, 80, 15]}\n\n# TODO: zrób tabelę (DataFrame) ze słownika\ndf = ___\n\n# TODO: wypisz tabelę, jej rozmiar i listę nazw kolumn\n",
   "3": "import pandas as pd\nslownik = {\"owoc\": [\"jabłko\", \"banan\", \"kiwi\"], \"cena_kg\": [4.5, 6.2, 12.0], \"stan_kg\": [120, 80, 15]}\n\ndf = pd.___(slownik)\nprint(df)\nprint(df.___)\nprint(list(df.___))\n",
   "4": "import pandas as pd\nslownik = {\"owoc\": [\"jabłko\", \"banan\", \"kiwi\"], \"cena_kg\": [4.5, 6.2, 12.0], \"stan_kg\": [120, 80, 15]}\n\n# pd.DataFrame(słownik): klucze słownika stają się nazwami kolumn\ndf = pd.DataFrame(___)\nprint(df)\n# shape = (wiersze, kolumny) — bez nawiasów, to cecha tabeli\nprint(df.___)\n# columns = nazwy kolumn; list(...) robi z nich zwykłą listę\nprint(list(df.columns))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas1-02",
  "temat": "pandas1",
  "title": "Pierwszy rzut oka na listę pasażerów",
  "difficulty": "easy",
  "html": "<p>Dostajesz plik z listą pasażerów Titanica. Zanim zaczniesz cokolwiek liczyć, chcesz wiedzieć, z czym masz do czynienia: ile jest osób, ile kolumn opisuje każdą z nich i jak wyglądają pierwsze wpisy.</p><p>Pokaż imię i nazwisko, płeć i wiek pierwszych trzech pasażerów.</p><p><b>Dane:</b> plik <code>titanic.csv</code> (lista pasażerów; wczytanie: <code>pd.read_csv(\"titanic.csv\")</code>).</p><p><b>Odpowiedz:</b> rozmiar tabeli i 3 pierwsze wiersze kolumn <code>Name</code>, <code>Sex</code>, <code>Age</code> + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\n\n# TODO: wczytaj plik do tabeli df\ndf = ___\n\n# TODO: wypisz rozmiar tabeli\n# TODO: wypisz 3 pierwsze wiersze kolumn Name, Sex, Age\n",
  "solution": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\nprint(df.shape)\nprint(df[[\"Name\", \"Sex\", \"Age\"]].head(3))\n",
  "wynik": "(891, 12)\n                                                Name     Sex   Age\n0                            Braund, Mr. Owen Harris    male  22.0\n1  Cumings, Mrs. John Bradley (Florence Briggs Th...  female  38.0\n2                             Heikkinen, Miss. Laina  female  26.0\n",
  "kompendium": [
   "wczytywanie-plikow-csv-z-optymalizacja",
   "eksploracja-struktury-danych"
  ],
  "wykres": false,
  "sytuacja": "<p>Dostajesz plik z listą pasażerów Titanica. Zanim zaczniesz cokolwiek liczyć, chcesz wiedzieć, z czym masz do czynienia: ile jest osób, ile kolumn opisuje każdą z nich i jak wyglądają pierwsze wpisy.</p><p>Pokaż imię i nazwisko, płeć i wiek pierwszych trzech pasażerów.</p>",
  "dane": "plik <code>titanic.csv</code> (lista pasażerów; wczytanie: <code>pd.read_csv(\"titanic.csv\")</code>).",
  "odpowiedz": "rozmiar tabeli i 3 pierwsze wiersze kolumn <code>Name</code>, <code>Sex</code>, <code>Age</code> + jedno zdanie wniosku.",
  "wniosek": "Plik ma 891 pasażerów i 12 kolumn; pierwsi trzej to mężczyzna w wieku 22.0 lat i dwie kobiety — wiek zapisano jako liczbę z ułamkiem.",
  "stopnie": {
   "1": "import pandas as pd\n\n",
   "2": "import pandas as pd\n\n# TODO: wczytaj plik do tabeli df\ndf = ___\n\n# TODO: wypisz rozmiar tabeli\n# TODO: wypisz 3 pierwsze wiersze kolumn Name, Sex, Age\n",
   "3": "import pandas as pd\n\ndf = pd.read_csv(___)\nprint(df.___)\nprint(df[[ ___ ]].head(___))\n",
   "4": "import pandas as pd\n\n# wczytanie pliku CSV: pd.read_csv(\"nazwa.csv\")\ndf = pd.___(\"titanic.csv\")\n# (wiersze, kolumny)\nprint(df.shape)\n# [[ ]] = kilka kolumn; head(n) = n pierwszych wierszy\nprint(df[[\"Name\", \"Sex\", \"Age\"]].head(___))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas1-03",
  "temat": "pandas1",
  "title": "Ile kosztują mieszkania w mieście?",
  "difficulty": "easy",
  "html": "<p>Znajomy pyta, ile „mniej więcej” kosztuje mieszkanie w Twoim mieście. Masz ogłoszenia 30 mieszkań z ceną w tysiącach złotych.</p><p>Jaka jest średnia cena, a jaka najniższa i najwyższa? Czy średnia wystarczy jako odpowiedź?</p><p><b>Dane:</b> ramka <code>df_mieszkania</code> (kolumna <code>cena_tys</code> — cena w tys. zł), gotowa na stronie.</p><p><b>Odpowiedz:</b> średnia cena (1 miejsce), cena minimalna i maksymalna + jedno zdanie wniosku.</p>",
  "starter": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n# TODO: wybierz kolumnę z cenami\nceny = ___\n\n# TODO: wypisz średnią (1 miejsce), minimum i maksimum\n",
  "solution": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nceny = df_mieszkania[\"cena_tys\"]\nprint(f\"Średnia: {ceny.mean():.1f}\")\nprint(\"Min:\", ceny.min(), \"Max:\", ceny.max())\n",
  "wynik": "Średnia: 477.8\nMin: 242 Max: 959\n",
  "kompendium": [
   "podstawowe-statystyki-i-opisy"
  ],
  "wykres": false,
  "sytuacja": "<p>Znajomy pyta, ile „mniej więcej” kosztuje mieszkanie w Twoim mieście. Masz ogłoszenia 30 mieszkań z ceną w tysiącach złotych.</p><p>Jaka jest średnia cena, a jaka najniższa i najwyższa? Czy średnia wystarczy jako odpowiedź?</p>",
  "dane": "ramka <code>df_mieszkania</code> (kolumna <code>cena_tys</code> — cena w tys. zł), gotowa na stronie.",
  "odpowiedz": "średnia cena (1 miejsce), cena minimalna i maksymalna + jedno zdanie wniosku.",
  "wniosek": "Średnio mieszkanie kosztuje 477.8 tys. zł, ale rozrzut jest ogromny — od 242 do 959 tys. zł — więc sama średnia nie wystarczy, trzeba podać też widełki.",
  "stopnie": {
   "1": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n",
   "2": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n# TODO: wybierz kolumnę z cenami\nceny = ___\n\n# TODO: wypisz średnią (1 miejsce), minimum i maksimum\n",
   "3": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nceny = df_mieszkania[___]\nprint(f\"Średnia: {ceny.___():.1f}\")\nprint(\"Min:\", ___, \"Max:\", ceny.max())\n",
   "4": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n# jedna kolumna: ramka[\"nazwa_kolumny\"]\nceny = df_mieszkania[\"___\"]\n# mean = średnia; :.1f = 1 miejsce po przecinku\nprint(f\"Średnia: {ceny.mean():.1f}\")\nprint(\"Min:\", ceny.___(), \"Max:\", ceny.___())\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas1-04",
  "temat": "pandas1",
  "title": "Mieszkanie blisko rynku",
  "difficulty": "easy",
  "html": "<p>Klient biura nieruchomości chce mieszkać w centrum — mieszkanie ma leżeć <b>bliżej niż 2 km</b> od rynku. O resztę nie dba.</p><p>Które mieszkania możesz mu pokazać (metraż, dzielnica, cena) i ile ich jest?</p><p><b>Dane:</b> ramka <code>df_mieszkania</code> (m.in. <code>metraz</code>, <code>dzielnica</code>, <code>odleglosc_km</code>, <code>cena_tys</code>), gotowa na stronie.</p><p><b>Odpowiedz:</b> tabela pasujących mieszkań i ich liczba + jedno zdanie wniosku.</p>",
  "starter": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n# TODO: zostaw mieszkania z odległością od rynku mniejszą niż 2 km\nblisko = df_mieszkania[ ___ ]\n\n# TODO: wypisz metraż, dzielnicę i cenę tych mieszkań oraz ich liczbę\n",
  "solution": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nblisko = df_mieszkania[df_mieszkania[\"odleglosc_km\"] < 2]\nprint(blisko[[\"metraz\", \"dzielnica\", \"cena_tys\"]])\nprint(\"Liczba:\", len(blisko))\n",
  "wynik": "    metraz dzielnica  cena_tys\n0       27   Centrum       332\n4       58   Centrum       615\n16      77   Centrum       867\n20      85   Centrum       959\nLiczba: 4\n",
  "kompendium": [
   "indeksowanie-i-selekcja-danych-loc-vs-iloc"
  ],
  "wykres": false,
  "sytuacja": "<p>Klient biura nieruchomości chce mieszkać w centrum — mieszkanie ma leżeć <b>bliżej niż 2 km</b> od rynku. O resztę nie dba.</p><p>Które mieszkania możesz mu pokazać (metraż, dzielnica, cena) i ile ich jest?</p>",
  "dane": "ramka <code>df_mieszkania</code> (m.in. <code>metraz</code>, <code>dzielnica</code>, <code>odleglosc_km</code>, <code>cena_tys</code>), gotowa na stronie.",
  "odpowiedz": "tabela pasujących mieszkań i ich liczba + jedno zdanie wniosku.",
  "wniosek": "Bliżej niż 2 km od rynku są tylko 4 mieszkania, wszystkie w Centrum, w cenach od 332 do 959 tys. zł.",
  "stopnie": {
   "1": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n",
   "2": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n# TODO: zostaw mieszkania z odległością od rynku mniejszą niż 2 km\nblisko = df_mieszkania[ ___ ]\n\n# TODO: wypisz metraż, dzielnicę i cenę tych mieszkań oraz ich liczbę\n",
   "3": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nblisko = df_mieszkania[df_mieszkania[___] < 2]\nprint(blisko[[ ___ ]])\nprint(\"Liczba:\", ___)\n",
   "4": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n# warunek w nawiasach [ ] zostawia wiersze, w których jest prawdziwy\nblisko = df_mieszkania[df_mieszkania[\"odleglosc_km\"] ___ 2]\n# [[ ]] = kilka kolumn naraz\nprint(blisko[[\"metraz\", \"dzielnica\", \"cena_tys\"]])\n# liczba wierszy: ta sama funkcja, co długość listy\nprint(\"Liczba:\", ___(blisko))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas1-05",
  "temat": "pandas1",
  "title": "Mieszkanie dla rodziny",
  "difficulty": "easy",
  "html": "<p>Pracujesz w biurze nieruchomości. Przychodzi klientka: szuka mieszkania dla rodziny, potrzebuje <b>co najmniej 3 pokoi</b>, a budżet ma <b>do 600 tys. zł</b>.</p><p>Które mieszkania możesz jej zaproponować i ile ich jest? Klientka pyta też, czy warto dołożyć do <b>650 tys.</b> — czy wybór byłby wtedy wyraźnie większy?</p><p><b>Dane:</b> ramka <code>df_mieszkania</code> (30 mieszkań; kolumny <code>metraz</code>, <code>pokoje</code>, <code>pietro</code>, <code>dzielnica</code>, <code>odleglosc_km</code>, <code>cena_tys</code> — cena w tys. zł), gotowa na stronie.</p><p><b>Odpowiedz:</b> tabela pasujących mieszkań (metraż, pokoje, cena), ich liczba przy 600 i przy 650 tys. oraz jedno zdanie wniosku dla klientki.</p>",
  "starter": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n# TODO: zostaw mieszkania z co najmniej 3 pokojami I ceną do 600 tys.\n#   (dwa warunki naraz — każdy w nawiasach, połączone znakiem &)\npasuje = df_mieszkania[ ___ ]\n\n# TODO: pokaż tylko kolumny metraz, pokoje, cena_tys\n\n# TODO: wypisz, ile mieszkań pasuje\n\n# TODO: to samo dla budżetu 650 tys. — ile wtedy?\n",
  "solution": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\npasuje = df_mieszkania[(df_mieszkania[\"pokoje\"] >= 3) & (df_mieszkania[\"cena_tys\"] <= 600)]\nprint(pasuje[[\"metraz\", \"pokoje\", \"cena_tys\"]])\nprint(\"Pasuje:\", len(pasuje))\n\nwiecej = df_mieszkania[(df_mieszkania[\"pokoje\"] >= 3) & (df_mieszkania[\"cena_tys\"] <= 650)]\nprint(\"Przy 650 tys.:\", len(wiecej))\n",
  "wynik": "    metraz  pokoje  cena_tys\n3       68       3       447\n7       72       3       590\n11      69       4       423\n17      62       3       546\n26      68       3       588\n27      49       3       301\nPasuje: 6\nPrzy 650 tys.: 7\n",
  "kompendium": [
   "indeksowanie-i-selekcja-danych-loc-vs-iloc"
  ],
  "wykres": false,
  "sytuacja": "<p>Pracujesz w biurze nieruchomości. Przychodzi klientka: szuka mieszkania dla rodziny, potrzebuje <b>co najmniej 3 pokoi</b>, a budżet ma <b>do 600 tys. zł</b>.</p><p>Które mieszkania możesz jej zaproponować i ile ich jest? Klientka pyta też, czy warto dołożyć do <b>650 tys.</b> — czy wybór byłby wtedy wyraźnie większy?</p>",
  "dane": "ramka <code>df_mieszkania</code> (30 mieszkań; kolumny <code>metraz</code>, <code>pokoje</code>, <code>pietro</code>, <code>dzielnica</code>, <code>odleglosc_km</code>, <code>cena_tys</code> — cena w tys. zł), gotowa na stronie.",
  "odpowiedz": "tabela pasujących mieszkań (metraż, pokoje, cena), ich liczba przy 600 i przy 650 tys. oraz jedno zdanie wniosku dla klientki.",
  "wniosek": "Przy 600 tys. pasuje 6 mieszkań; podniesienie budżetu do 650 tys. dokłada tylko jedno (razem 7) — nie warto dopłacać, chyba że to jedno mieszkanie jest wyjątkowo dobre.",
  "stopnie": {
   "1": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n",
   "2": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n# TODO: zostaw mieszkania z co najmniej 3 pokojami I ceną do 600 tys.\n#   (dwa warunki naraz — każdy w nawiasach, połączone znakiem &)\npasuje = df_mieszkania[ ___ ]\n\n# TODO: pokaż tylko kolumny metraz, pokoje, cena_tys\n\n# TODO: wypisz, ile mieszkań pasuje\n\n# TODO: to samo dla budżetu 650 tys. — ile wtedy?\n",
   "3": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n# 1) co najmniej 3 pokoje I cena do 600 tys.\npasuje = df_mieszkania[(df_mieszkania[\"pokoje\"] >= 3) & ( ___ )]\n\n# 2) tylko metraż, pokoje i cena\nprint(pasuje[[ ___ ]])\n\n# 3) ile ich jest?\nprint(\"Pasuje:\", ___)\n\n# 4) TODO: to samo przy 650 tys. (skopiuj linijkę z punktu 1 i zmień liczbę)\n",
   "4": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n# 1) dwa warunki naraz: & = „i”, każdy warunek w nawiasach\n#    ___ : najmniejsza liczba pokoi i budżet z treści zadania\npasuje = df_mieszkania[(df_mieszkania[\"pokoje\"] >= ___) & (df_mieszkania[\"cena_tys\"] <= ___)]\n\n# 2) podwójne nawiasy [[ ]] = wybór kilku kolumn\nprint(pasuje[[\"metraz\", \"pokoje\", \"cena_tys\"]])\n\n# 3) liczba wierszy ramki: funkcja, która mówi „ile czegoś jest” (ta sama co dla listy)\nprint(\"Pasuje:\", ___(pasuje))\n\n# 4) ten sam filtr z nowym budżetem\n#    ___ : nowy budżet z pytania klientki\nwiecej = df_mieszkania[(df_mieszkania[\"pokoje\"] >= 3) & (df_mieszkania[\"cena_tys\"] <= ___)]\nprint(\"Przy 650 tys.:\", len(wiecej))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas1-06",
  "temat": "pandas1",
  "title": "Który dzień w restauracji jest najruchliwszy?",
  "difficulty": "easy",
  "html": "<p>Właściciel restauracji zebrał 244 rachunki z kilku tygodni. Chce wiedzieć, w które dni ma najwięcej gości, żeby lepiej układać grafik kelnerów.</p><p>Ile rachunków przypada na każdy dzień i jaką część wszystkich stanowi sobota?</p><p><b>Dane:</b> zbiór <b>tips</b> (wczytanie: <code>sns.load_dataset(\"tips\")</code>; kolumna <code>day</code> — dzień tygodnia).</p><p><b>Odpowiedz:</b> liczba rachunków w każdym dniu i udział soboty (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\nimport seaborn as sns\n\n# TODO: wczytaj zbiór tips\ntips = ___\n\n# TODO: policz rachunki w każdym dniu\n# TODO: wypisz udział soboty (\"Sat\") we wszystkich rachunkach (3 miejsca)\n",
  "solution": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\nprint(tips[\"day\"].value_counts())\nprint(f\"{tips['day'].value_counts(normalize=True)['Sat']:.3f}\")\n",
  "wynik": "day\nSat     87\nSun     76\nThur    62\nFri     19\nName: count, dtype: int64\n0.357\n",
  "kompendium": [
   "podstawowe-statystyki-i-opisy"
  ],
  "wykres": false,
  "sytuacja": "<p>Właściciel restauracji zebrał 244 rachunki z kilku tygodni. Chce wiedzieć, w które dni ma najwięcej gości, żeby lepiej układać grafik kelnerów.</p><p>Ile rachunków przypada na każdy dzień i jaką część wszystkich stanowi sobota?</p>",
  "dane": "zbiór <b>tips</b> (wczytanie: <code>sns.load_dataset(\"tips\")</code>; kolumna <code>day</code> — dzień tygodnia).",
  "odpowiedz": "liczba rachunków w każdym dniu i udział soboty (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Najwięcej rachunków jest w sobotę (87), najmniej w piątek (19); sobota to 0.357 wszystkich — ponad jedna trzecia, więc wtedy potrzeba najwięcej kelnerów.",
  "stopnie": {
   "1": "import pandas as pd\nimport seaborn as sns\n\n",
   "2": "import pandas as pd\nimport seaborn as sns\n\n# TODO: wczytaj zbiór tips\ntips = ___\n\n# TODO: policz rachunki w każdym dniu\n# TODO: wypisz udział soboty (\"Sat\") we wszystkich rachunkach (3 miejsca)\n",
   "3": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(___)\nprint(tips[\"day\"].___())\nprint(f\"{tips['day'].value_counts(normalize=___)['Sat']:.3f}\")\n",
   "4": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\n# value_counts = ile razy występuje każda wartość\nprint(tips[\"___\"].value_counts())\n# normalize=True → zamiast liczby: część całości (0–1); ['Sat'] = wybór soboty\nprint(f\"{tips['day'].value_counts(normalize=True)['___']:.3f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas1-07",
  "temat": "pandas1",
  "title": "Dziennik sklepu: po numerze i po dacie",
  "difficulty": "easy",
  "html": "<p>Kierownik sklepu przegląda dziennik z 14 dni (rok 2026). Najpierw chce zobaczyć pierwsze 3 dni (tylko data i dzień tygodnia). Potem pyta, ilu klientów było <b>7 marca</b>.</p><p>Na koniec: w które dni przyszło ponad 150 klientów i jaka była wtedy sprzedaż?</p><p><b>Dane:</b> ramka <code>df_sklep</code> (<code>data</code>, <code>dzien</code>, <code>klienci</code>, <code>sprzedaz_zl</code>, <code>top_kategoria</code>), gotowa na stronie.</p><p><b>Odpowiedz:</b> 3 pierwsze wiersze × 2 kolumny, liczba klientów 7 marca i tabela dni z ponad 150 klientami + jedno zdanie wniosku.</p>",
  "starter": "# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\n# TODO: pierwsze 3 wiersze i 2 pierwsze kolumny — wybór po NUMERACH\nprint(df_sklep.iloc[ ___ ])\n\n# TODO: ustaw datę jako „etykietę” wierszy i odczytaj klientów z dnia \"2026-03-07\"\n# TODO: daty i sprzedaż dni z ponad 150 klientami\n",
  "solution": "# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\nprint(df_sklep.iloc[:3, :2])\ns = df_sklep.set_index(\"data\")\nprint(s.loc[\"2026-03-07\", \"klienci\"])\nprint(s.loc[s[\"klienci\"] > 150, [\"sprzedaz_zl\"]])\n",
  "wynik": "         data dzien\n0  2026-03-02   pon\n1  2026-03-03    wt\n2  2026-03-04    śr\n163\n            sprzedaz_zl\ndata                   \n2026-03-06         5020\n2026-03-07         5480\n2026-03-13         5113\n",
  "kompendium": [
   "indeksowanie-i-selekcja-danych-loc-vs-iloc"
  ],
  "wykres": false,
  "sytuacja": "<p>Kierownik sklepu przegląda dziennik z 14 dni (rok 2026). Najpierw chce zobaczyć pierwsze 3 dni (tylko data i dzień tygodnia). Potem pyta, ilu klientów było <b>7 marca</b>.</p><p>Na koniec: w które dni przyszło ponad 150 klientów i jaka była wtedy sprzedaż?</p>",
  "dane": "ramka <code>df_sklep</code> (<code>data</code>, <code>dzien</code>, <code>klienci</code>, <code>sprzedaz_zl</code>, <code>top_kategoria</code>), gotowa na stronie.",
  "odpowiedz": "3 pierwsze wiersze × 2 kolumny, liczba klientów 7 marca i tabela dni z ponad 150 klientami + jedno zdanie wniosku.",
  "wniosek": "7 marca przyszło 163 klientów; ponad 150 klientów było w 3 dniach, a sprzedaż sięgała wtedy od 5020 do 5480 zł.",
  "stopnie": {
   "1": "# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\n",
   "2": "# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\n# TODO: pierwsze 3 wiersze i 2 pierwsze kolumny — wybór po NUMERACH\nprint(df_sklep.iloc[ ___ ])\n\n# TODO: ustaw datę jako „etykietę” wierszy i odczytaj klientów z dnia \"2026-03-07\"\n# TODO: daty i sprzedaż dni z ponad 150 klientami\n",
   "3": "# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\nprint(df_sklep.iloc[:3, ___])\ns = df_sklep.set_index(___)\nprint(s.loc[\"2026-03-07\", ___])\nprint(s.loc[s[\"klienci\"] > ___, [\"sprzedaz_zl\"]])\n",
   "4": "# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\n# iloc = po numerach: [:3, :2] = wiersze 0–2, kolumny 0–1\nprint(df_sklep.iloc[:3, :2])\n# set_index: kolumna data staje się „etykietą” wierszy\ns = df_sklep.set_index(\"___\")\n# loc = po etykietach: [etykieta_wiersza, nazwa_kolumny]\nprint(s.loc[\"___\", \"klienci\"])\n# loc z warunkiem: [warunek, [kolumny]]\nprint(s.loc[s[\"klienci\"] ___ 150, [\"sprzedaz_zl\"]])\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas1-08",
  "temat": "pandas1",
  "title": "Dziury w danych o pingwinach",
  "difficulty": "medium",
  "html": "<p>Biolożka przysłała Ci pomiary 344 pingwinów. Ostrzegła, że nie wszystko udało się zmierzyć — czasem brakuje płci, czasem pomiarów ciała.</p><p>W których kolumnach są braki i ile ich jest? Ile wierszy ma choć jedną dziurę?</p><p><b>Dane:</b> zbiór <b>penguins</b> (wczytanie: <code>sns.load_dataset(\"penguins\")</code>).</p><p><b>Odpowiedz:</b> liczba braków w każdej kolumnie i liczba wierszy z choć jednym brakiem + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\nimport seaborn as sns\n\n# TODO: wczytaj zbiór penguins\np = ___\n\n# TODO: policz braki w każdej kolumnie\n# TODO: policz wiersze, w których jest choć jeden brak\n",
  "solution": "import pandas as pd\nimport seaborn as sns\n\np = sns.load_dataset(\"penguins\")\nprint(p.isna().sum())\nprint(\"Wierszy z brakiem:\", p.isna().any(axis=1).sum())\n",
  "wynik": "species               0\nisland                0\nbill_length_mm        2\nbill_depth_mm         2\nflipper_length_mm     2\nbody_mass_g           2\nsex                  11\ndtype: int64\nWierszy z brakiem: 11\n",
  "kompendium": [
   "obsluga-brakow-danych"
  ],
  "wykres": false,
  "sytuacja": "<p>Biolożka przysłała Ci pomiary 344 pingwinów. Ostrzegła, że nie wszystko udało się zmierzyć — czasem brakuje płci, czasem pomiarów ciała.</p><p>W których kolumnach są braki i ile ich jest? Ile wierszy ma choć jedną dziurę?</p>",
  "dane": "zbiór <b>penguins</b> (wczytanie: <code>sns.load_dataset(\"penguins\")</code>).",
  "odpowiedz": "liczba braków w każdej kolumnie i liczba wierszy z choć jednym brakiem + jedno zdanie wniosku.",
  "wniosek": "Najwięcej braków ma płeć (11), pomiary ciała mają po 2; łącznie 11 wierszy ma jakąś dziurę — to niewielka część z 344, więc można je usunąć bez wielkiej straty.",
  "stopnie": {
   "1": "import pandas as pd\nimport seaborn as sns\n\n",
   "2": "import pandas as pd\nimport seaborn as sns\n\n# TODO: wczytaj zbiór penguins\np = ___\n\n# TODO: policz braki w każdej kolumnie\n# TODO: policz wiersze, w których jest choć jeden brak\n",
   "3": "import pandas as pd\nimport seaborn as sns\n\np = sns.load_dataset(\"penguins\")\nprint(p.___().sum())\nprint(\"Wierszy z brakiem:\", p.isna().___(axis=1).sum())\n",
   "4": "import pandas as pd\nimport seaborn as sns\n\np = sns.load_dataset(\"___\")\n# isna() = True tam, gdzie brak; sum() liczy True w każdej kolumnie\nprint(p.isna().___())\n# any(axis=1) = czy w wierszu jest JAKIKOLWIEK brak → potem liczysz takie wiersze\nprint(\"Wierszy z brakiem:\", p.isna().any(axis=___).sum())\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas1-09",
  "temat": "pandas1",
  "title": "Nieznany wiek pasażerów",
  "difficulty": "medium",
  "html": "<p>Na liście pasażerów Titanica u wielu osób nie wpisano wieku, a u dwóch — portu, w którym wsiadły. Chcesz policzyć średni wiek i zastanawiasz się: pominąć braki czy wpisać w ich miejsce typowy wiek (medianę)?</p><p>Jak bardzo różnią się te dwie średnie? Ile wierszy zostanie po usunięciu osób bez portu?</p><p><b>Dane:</b> plik <code>titanic.csv</code> (kolumny <code>Age</code> — wiek, <code>Embarked</code> — port).</p><p><b>Odpowiedz:</b> liczba braków wieku, średnia bez braków i po uzupełnieniu medianą (2 miejsca) oraz liczba wierszy po usunięciu braków portu + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\n# TODO: wypisz liczbę braków w kolumnie Age\nprint(\"Braki Age:\", ___)\n\n# TODO: średnia wieku bez braków (2 miejsca)\n# TODO: uzupełnij braki wieku medianą i wypisz nową średnią\n# TODO: ile wierszy zostanie po usunięciu wierszy bez portu (Embarked)\n",
  "solution": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\nprint(\"Braki Age:\", df[\"Age\"].isna().sum())\nprint(f\"Średnia (bez braków): {df['Age'].mean():.2f}\")\nwiek = df[\"Age\"].fillna(df[\"Age\"].median())\nprint(f\"Średnia po uzupełnieniu medianą: {wiek.mean():.2f}\")\nprint(\"Wierszy po dropna:\", len(df.dropna(subset=[\"Embarked\"])))\n",
  "wynik": "Braki Age: 177\nŚrednia (bez braków): 29.70\nŚrednia po uzupełnieniu medianą: 29.36\nWierszy po dropna: 889\n",
  "kompendium": [
   "obsluga-brakow-danych"
  ],
  "wykres": false,
  "sytuacja": "<p>Na liście pasażerów Titanica u wielu osób nie wpisano wieku, a u dwóch — portu, w którym wsiadły. Chcesz policzyć średni wiek i zastanawiasz się: pominąć braki czy wpisać w ich miejsce typowy wiek (medianę)?</p><p>Jak bardzo różnią się te dwie średnie? Ile wierszy zostanie po usunięciu osób bez portu?</p>",
  "dane": "plik <code>titanic.csv</code> (kolumny <code>Age</code> — wiek, <code>Embarked</code> — port).",
  "odpowiedz": "liczba braków wieku, średnia bez braków i po uzupełnieniu medianą (2 miejsca) oraz liczba wierszy po usunięciu braków portu + jedno zdanie wniosku.",
  "wniosek": "Wiek jest nieznany u 177 osób; średnia bez braków to 29.70, a po uzupełnieniu medianą 29.36 — prawie to samo; po usunięciu osób bez portu zostaje 889 wierszy.",
  "stopnie": {
   "1": "import pandas as pd\n\n",
   "2": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\n# TODO: wypisz liczbę braków w kolumnie Age\nprint(\"Braki Age:\", ___)\n\n# TODO: średnia wieku bez braków (2 miejsca)\n# TODO: uzupełnij braki wieku medianą i wypisz nową średnią\n# TODO: ile wierszy zostanie po usunięciu wierszy bez portu (Embarked)\n",
   "3": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\nprint(\"Braki Age:\", df[\"Age\"].isna().___())\nprint(f\"Średnia (bez braków): {df['Age'].___():.2f}\")\nwiek = df[\"Age\"].fillna(df[\"Age\"].___())\nprint(f\"Średnia po uzupełnieniu medianą: {wiek.mean():.2f}\")\nprint(\"Wierszy po dropna:\", len(df.dropna(subset=[ ___ ])))\n",
   "4": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\nprint(\"Braki Age:\", df[\"Age\"].isna().sum())\n# mean() sam pomija braki\nprint(f\"Średnia (bez braków): {df['Age'].mean():.2f}\")\n# fillna(wartość) wpisuje wartość w miejsce braków; tu wartość = mediana wieku\nwiek = df[\"Age\"].___(df[\"Age\"].median())\nprint(f\"Średnia po uzupełnieniu medianą: {wiek.mean():.2f}\")\n# dropna(subset=[kolumna]) usuwa wiersze z brakiem w tej kolumnie\nprint(\"Wierszy po dropna:\", len(df.___(subset=[\"Embarked\"])))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas1-10",
  "temat": "pandas1",
  "title": "Gdzie metr kwadratowy jest najdroższy?",
  "difficulty": "medium",
  "html": "<p>Sama cena mieszkania niewiele mówi — duże mieszkanie zawsze będzie drogie. Inwestor chce porównywać mieszkania po <b>cenie za metr kwadratowy</b> (w zł).</p><p>Pokaż 5 mieszkań z najdroższym metrem: dzielnicę, metraż i cenę za m². Gdzie są te mieszkania?</p><p><b>Dane:</b> ramka <code>df_mieszkania</code> (<code>metraz</code>, <code>cena_tys</code> — cena w tys. zł, <code>dzielnica</code>), gotowa na stronie.</p><p><b>Odpowiedz:</b> 5 mieszkań z najwyższą ceną za m² (dzielnica, metraż, cena za m² w pełnych zł) + jedno zdanie wniosku.</p>",
  "starter": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\ndf = df_mieszkania.copy()\n# TODO: nowa kolumna cena_m2 = cena w zł (cena_tys * 1000) / metraż, zaokrąglona\ndf[\"cena_m2\"] = ___\n\n# TODO: wypisz 5 mieszkań z najwyższą ceną za m² (dzielnica, metraz, cena_m2)\n",
  "solution": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\ndf = df_mieszkania.copy()\ndf[\"cena_m2\"] = (df[\"cena_tys\"] * 1000 / df[\"metraz\"]).round()\nprint(df.nlargest(5, \"cena_m2\")[[\"dzielnica\", \"metraz\", \"cena_m2\"]])\n",
  "wynik": "         dzielnica  metraz  cena_m2\n0          Centrum      27  12296.0\n20         Centrum      85  11282.0\n16         Centrum      77  11260.0\n8          Centrum      58  11069.0\n25  Stare Podgórze      67  10896.0\n",
  "kompendium": [
   "tworzenie-nowych-cech-feature-engineering"
  ],
  "wykres": false,
  "sytuacja": "<p>Sama cena mieszkania niewiele mówi — duże mieszkanie zawsze będzie drogie. Inwestor chce porównywać mieszkania po <b>cenie za metr kwadratowy</b> (w zł).</p><p>Pokaż 5 mieszkań z najdroższym metrem: dzielnicę, metraż i cenę za m². Gdzie są te mieszkania?</p>",
  "dane": "ramka <code>df_mieszkania</code> (<code>metraz</code>, <code>cena_tys</code> — cena w tys. zł, <code>dzielnica</code>), gotowa na stronie.",
  "odpowiedz": "5 mieszkań z najwyższą ceną za m² (dzielnica, metraż, cena za m² w pełnych zł) + jedno zdanie wniosku.",
  "wniosek": "Najdroższy metr — 12296.0 zł — ma małe mieszkanie w Centrum (27 m²); prawie cała piątka to Centrum, tylko jedno mieszkanie jest ze Starego Podgórza.",
  "stopnie": {
   "1": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n",
   "2": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\ndf = df_mieszkania.copy()\n# TODO: nowa kolumna cena_m2 = cena w zł (cena_tys * 1000) / metraż, zaokrąglona\ndf[\"cena_m2\"] = ___\n\n# TODO: wypisz 5 mieszkań z najwyższą ceną za m² (dzielnica, metraz, cena_m2)\n",
   "3": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\ndf = df_mieszkania.copy()\ndf[\"cena_m2\"] = (df[\"cena_tys\"] * ___ / df[\"metraz\"]).round()\nprint(df.nlargest(___, \"cena_m2\")[[ ___ ]])\n",
   "4": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n# copy() = praca na kopii, oryginał zostaje nietknięty\ndf = df_mieszkania.copy()\n# działanie na całych kolumnach naraz; round() = do pełnych złotych\ndf[\"cena_m2\"] = (df[\"cena_tys\"] * 1000 / df[\"___\"]).round()\n# nlargest(ile, kolumna) = wiersze z największymi wartościami\nprint(df.___(5, \"cena_m2\")[[\"dzielnica\", \"metraz\", \"cena_m2\"]])\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas1-11",
  "temat": "pandas1",
  "title": "Małe, średnie czy duże?",
  "difficulty": "medium",
  "html": "<p>W raporcie dla klientów biuro nieruchomości dzieli mieszkania na trzy grupy: <b>małe</b> (do 40 m²), <b>średnie</b> (od 40 do 70 m²) i <b>duże</b> (powyżej 70 m²).</p><p>Ile mieszkań trafia do każdej grupy?</p><p><b>Dane:</b> ramka <code>df_mieszkania</code> (kolumna <code>metraz</code>), gotowa na stronie.</p><p><b>Odpowiedz:</b> liczba mieszkań w każdej grupie (w kolejności: małe, średnie, duże) + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\n# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\ndf = df_mieszkania.copy()\n# TODO: nowa kolumna wielkosc: metraż podzielony na przedziały 0–40, 40–70, 70–200 z nazwami grup\ndf[\"wielkosc\"] = ___\n\n# TODO: policz mieszkania w każdej grupie (w kolejności grup, nie od największej)\n",
  "solution": "import pandas as pd\n# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\ndf = df_mieszkania.copy()\ndf[\"wielkosc\"] = pd.cut(df[\"metraz\"], bins=[0, 40, 70, 200], labels=[\"małe\", \"średnie\", \"duże\"])\nprint(df[\"wielkosc\"].value_counts(sort=False))\n",
  "wynik": "wielkosc\nmałe       13\nśrednie    10\nduże        7\nName: count, dtype: int64\n",
  "kompendium": [
   "tworzenie-nowych-cech-feature-engineering"
  ],
  "wykres": false,
  "sytuacja": "<p>W raporcie dla klientów biuro nieruchomości dzieli mieszkania na trzy grupy: <b>małe</b> (do 40 m²), <b>średnie</b> (od 40 do 70 m²) i <b>duże</b> (powyżej 70 m²).</p><p>Ile mieszkań trafia do każdej grupy?</p>",
  "dane": "ramka <code>df_mieszkania</code> (kolumna <code>metraz</code>), gotowa na stronie.",
  "odpowiedz": "liczba mieszkań w każdej grupie (w kolejności: małe, średnie, duże) + jedno zdanie wniosku.",
  "wniosek": "Najwięcej jest małych mieszkań (13), średnich 10, a dużych tylko 7 — oferta to głównie małe lokale.",
  "stopnie": {
   "1": "import pandas as pd\n# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n",
   "2": "import pandas as pd\n# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\ndf = df_mieszkania.copy()\n# TODO: nowa kolumna wielkosc: metraż podzielony na przedziały 0–40, 40–70, 70–200 z nazwami grup\ndf[\"wielkosc\"] = ___\n\n# TODO: policz mieszkania w każdej grupie (w kolejności grup, nie od największej)\n",
   "3": "import pandas as pd\n# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\ndf = df_mieszkania.copy()\ndf[\"wielkosc\"] = pd.cut(df[\"metraz\"], bins=[0, ___, ___, 200], labels=[\"małe\", \"średnie\", \"duże\"])\nprint(df[\"wielkosc\"].value_counts(sort=___))\n",
   "4": "import pandas as pd\n# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\ndf = df_mieszkania.copy()\n# pd.cut(kolumna, bins=[granice], labels=[nazwy]) — granic jest o jedną więcej niż nazw\ndf[\"wielkosc\"] = pd.___(df[\"metraz\"], bins=[0, 40, 70, 200], labels=[\"małe\", \"średnie\", \"___\"])\n# sort=False = w kolejności grup, a nie od najliczniejszej\nprint(df[\"wielkosc\"].value_counts(sort=___))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas1-12",
  "temat": "pandas1",
  "title": "Czy kolumny mają dobre typy?",
  "difficulty": "medium",
  "html": "<p>Zanim zaczniesz analizę listy pasażerów, sprawdzasz, jak komputer „widzi” kolumny: czy liczby są liczbami, a tekst tekstem. Przeżycie zapisano jako 0/1, a klasę biletu jako 1, 2, 3 — choć to raczej „tak/nie” i kategoria niż zwykłe liczby.</p><p>Jakie typy mają kolumny i ile kategorii ma klasa po zmianie?</p><p><b>Dane:</b> plik <code>titanic.csv</code> (m.in. <code>Survived</code>, <code>Name</code>, <code>Age</code>, <code>Fare</code>, <code>Pclass</code>); w pandas 3 (np. Colab) kolumny z tekstem mają typ <code>str</code> zamiast <code>object</code>.</p><p><b>Odpowiedz:</b> typy kolumn przed zmianą, typy <code>Survived</code> i <code>Pclass</code> po zmianie oraz liczba kategorii klasy + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\n# TODO: wypisz typy kolumn Survived, Name, Age, Fare\nprint(___)\n\n# TODO: zmień Survived na typ prawda/fałsz, a Pclass na kategorię\n# TODO: wypisz nowe typy tych dwóch kolumn i liczbę kategorii w Pclass\n",
  "solution": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\nprint(df[[\"Survived\", \"Name\", \"Age\", \"Fare\"]].dtypes)\ndf[\"Survived\"] = df[\"Survived\"].astype(bool)\ndf[\"Pclass\"] = df[\"Pclass\"].astype(\"category\")\nprint(df[[\"Survived\", \"Pclass\"]].dtypes)\nprint(len(df[\"Pclass\"].cat.categories))\n",
  "wynik": "Survived      int64\nName         object\nAge         float64\nFare        float64\ndtype: object\nSurvived        bool\nPclass      category\ndtype: object\n3\n",
  "kompendium": [
   "optymalizacja-pamieci-ramki"
  ],
  "wykres": false,
  "sytuacja": "<p>Zanim zaczniesz analizę listy pasażerów, sprawdzasz, jak komputer „widzi” kolumny: czy liczby są liczbami, a tekst tekstem. Przeżycie zapisano jako 0/1, a klasę biletu jako 1, 2, 3 — choć to raczej „tak/nie” i kategoria niż zwykłe liczby.</p><p>Jakie typy mają kolumny i ile kategorii ma klasa po zmianie?</p>",
  "dane": "plik <code>titanic.csv</code> (m.in. <code>Survived</code>, <code>Name</code>, <code>Age</code>, <code>Fare</code>, <code>Pclass</code>); w pandas 3 (np. Colab) kolumny z tekstem mają typ <code>str</code> zamiast <code>object</code>.",
  "odpowiedz": "typy kolumn przed zmianą, typy <code>Survived</code> i <code>Pclass</code> po zmianie oraz liczba kategorii klasy + jedno zdanie wniosku.",
  "wniosek": "Survived było zwykłą liczbą całkowitą, a jest teraz typem prawda/fałsz; klasa biletu jako kategoria ma 3 wartości — tak lepiej opisują, czym naprawdę są.",
  "stopnie": {
   "1": "import pandas as pd\n\n",
   "2": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\n# TODO: wypisz typy kolumn Survived, Name, Age, Fare\nprint(___)\n\n# TODO: zmień Survived na typ prawda/fałsz, a Pclass na kategorię\n# TODO: wypisz nowe typy tych dwóch kolumn i liczbę kategorii w Pclass\n",
   "3": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\nprint(df[[\"Survived\", \"Name\", \"Age\", \"Fare\"]].___)\ndf[\"Survived\"] = df[\"Survived\"].astype(___)\ndf[\"Pclass\"] = df[\"Pclass\"].astype(___)\nprint(df[[\"Survived\", \"Pclass\"]].dtypes)\nprint(len(df[\"Pclass\"].cat.___))\n",
   "4": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\n# dtypes = typy kolumn (bez nawiasów — to cecha tabeli)\nprint(df[[\"Survived\", \"Name\", \"Age\", \"Fare\"]].dtypes)\n# astype(typ) zmienia typ: bool = prawda/fałsz, \"category\" = kategoria\ndf[\"Survived\"] = df[\"Survived\"].___(bool)\ndf[\"Pclass\"] = df[\"Pclass\"].astype(\"___\")\nprint(df[[\"Survived\", \"Pclass\"]].dtypes)\n# .cat.categories = lista kategorii\nprint(___(df[\"Pclass\"].cat.categories))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas1-13",
  "temat": "pandas1",
  "title": "Pingwiny w liczbach",
  "difficulty": "medium",
  "html": "<p>Piszesz krótką notatkę o pingwinach do szkolnej gazetki. Chcesz podać najważniejsze liczby o długości dzioba i masie ciała: ile pomiarów, średnia, rozrzut, najmniejsza i największa wartość.</p><p>Ile waży typowy pingwin — średnia czy mediana lepiej to opisuje?</p><p><b>Dane:</b> zbiór <b>penguins</b> (kolumny <code>bill_length_mm</code> — długość dzioba, <code>body_mass_g</code> — masa w gramach).</p><p><b>Odpowiedz:</b> opis statystyczny obu kolumn (1 miejsce) i mediana masy + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\nimport seaborn as sns\n\np = sns.load_dataset(\"penguins\")\n# TODO: opis statystyczny kolumn bill_length_mm i body_mass_g (zaokrąglony do 1 miejsca)\nprint(___)\n\n# TODO: mediana masy ciała\n",
  "solution": "import pandas as pd\nimport seaborn as sns\n\np = sns.load_dataset(\"penguins\")\nprint(p[[\"bill_length_mm\", \"body_mass_g\"]].describe().round(1))\nprint(\"Mediana masy:\", p[\"body_mass_g\"].median())\n",
  "wynik": "       bill_length_mm  body_mass_g\ncount           342.0        342.0\nmean             43.9       4201.8\nstd               5.5        802.0\nmin              32.1       2700.0\n25%              39.2       3550.0\n50%              44.4       4050.0\n75%              48.5       4750.0\nmax              59.6       6300.0\nMediana masy: 4050.0\n",
  "kompendium": [
   "podstawowe-statystyki-i-opisy"
  ],
  "wykres": false,
  "sytuacja": "<p>Piszesz krótką notatkę o pingwinach do szkolnej gazetki. Chcesz podać najważniejsze liczby o długości dzioba i masie ciała: ile pomiarów, średnia, rozrzut, najmniejsza i największa wartość.</p><p>Ile waży typowy pingwin — średnia czy mediana lepiej to opisuje?</p>",
  "dane": "zbiór <b>penguins</b> (kolumny <code>bill_length_mm</code> — długość dzioba, <code>body_mass_g</code> — masa w gramach).",
  "odpowiedz": "opis statystyczny obu kolumn (1 miejsce) i mediana masy + jedno zdanie wniosku.",
  "wniosek": "Pingwin waży średnio 4201.8 g, a mediana to 4050.0 g; masa waha się od 2700.0 do 6300.0 g — kilka ciężkich ptaków podnosi średnią, więc typową masę lepiej opisuje mediana.",
  "stopnie": {
   "1": "import pandas as pd\nimport seaborn as sns\n\n",
   "2": "import pandas as pd\nimport seaborn as sns\n\np = sns.load_dataset(\"penguins\")\n# TODO: opis statystyczny kolumn bill_length_mm i body_mass_g (zaokrąglony do 1 miejsca)\nprint(___)\n\n# TODO: mediana masy ciała\n",
   "3": "import pandas as pd\nimport seaborn as sns\n\np = sns.load_dataset(\"penguins\")\nprint(p[[ ___ ]].describe().round(___))\nprint(\"Mediana masy:\", p[\"body_mass_g\"].___())\n",
   "4": "import pandas as pd\nimport seaborn as sns\n\np = sns.load_dataset(\"penguins\")\n# describe() = liczba, średnia, odchylenie, min, kwartyle, max — naraz\nprint(p[[\"bill_length_mm\", \"body_mass_g\"]].___().round(1))\nprint(\"Mediana masy:\", p[\"___\"].median())\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas1-14",
  "temat": "pandas1",
  "title": "Zamówienie wpisane dwa razy",
  "difficulty": "medium",
  "html": "<p>W sklepie internetowym ktoś przez pomyłkę wpisał to samo zamówienie dwa razy. Przez to suma sprzedaży jest zawyżona.</p><p>Ile jest powtórzonych wierszy, który to wiersz i ile zamówień zostanie po usunięciu powtórek?</p><p><b>Dane:</b> tabela <code>zam</code> (klient, kwota, miasto; 5 wierszy) w kodzie startowym.</p><p><b>Odpowiedz:</b> liczba powtórek, powtórzony wiersz (z jego numerem w tabeli) i liczba wierszy przed → po + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\nzam = pd.DataFrame({\"klient\": [\"Ola\", \"Jan\", \"Ewa\", \"Ola\", \"Jan\"], \"kwota\": [120, 80, 45, 120, 95], \"miasto\": [\"Gdańsk\", \"Sopot\", \"Gdynia\", \"Gdańsk\", \"Sopot\"]})\n\n# TODO: policz wiersze, które są powtórzeniem wcześniejszego\nprint(___)\n\n# TODO: wypisz powtórzone wiersze\n# TODO: usuń powtórki i wypisz liczbę wierszy przed i po\n",
  "solution": "import pandas as pd\nzam = pd.DataFrame({\"klient\": [\"Ola\", \"Jan\", \"Ewa\", \"Ola\", \"Jan\"], \"kwota\": [120, 80, 45, 120, 95], \"miasto\": [\"Gdańsk\", \"Sopot\", \"Gdynia\", \"Gdańsk\", \"Sopot\"]})\n\nprint(zam.duplicated().sum())\nprint(zam[zam.duplicated()])\nbez = zam.drop_duplicates()\nprint(len(zam), \"→\", len(bez))\n",
  "wynik": "1\n  klient  kwota  miasto\n3    Ola    120  Gdańsk\n5 → 4\n",
  "kompendium": [
   "audyt-jakosci-danych"
  ],
  "wykres": false,
  "sytuacja": "<p>W sklepie internetowym ktoś przez pomyłkę wpisał to samo zamówienie dwa razy. Przez to suma sprzedaży jest zawyżona.</p><p>Ile jest powtórzonych wierszy, który to wiersz i ile zamówień zostanie po usunięciu powtórek?</p>",
  "dane": "tabela <code>zam</code> (klient, kwota, miasto; 5 wierszy) w kodzie startowym.",
  "odpowiedz": "liczba powtórek, powtórzony wiersz (z jego numerem w tabeli) i liczba wierszy przed → po + jedno zdanie wniosku.",
  "wniosek": "Powtórzony był 1 wiersz (Ola, 120 zł, Gdańsk); po usunięciu zostały 4 zamówienia z 5.",
  "stopnie": {
   "1": "import pandas as pd\nzam = pd.DataFrame({\"klient\": [\"Ola\", \"Jan\", \"Ewa\", \"Ola\", \"Jan\"], \"kwota\": [120, 80, 45, 120, 95], \"miasto\": [\"Gdańsk\", \"Sopot\", \"Gdynia\", \"Gdańsk\", \"Sopot\"]})\n\n",
   "2": "import pandas as pd\nzam = pd.DataFrame({\"klient\": [\"Ola\", \"Jan\", \"Ewa\", \"Ola\", \"Jan\"], \"kwota\": [120, 80, 45, 120, 95], \"miasto\": [\"Gdańsk\", \"Sopot\", \"Gdynia\", \"Gdańsk\", \"Sopot\"]})\n\n# TODO: policz wiersze, które są powtórzeniem wcześniejszego\nprint(___)\n\n# TODO: wypisz powtórzone wiersze\n# TODO: usuń powtórki i wypisz liczbę wierszy przed i po\n",
   "3": "import pandas as pd\nzam = pd.DataFrame({\"klient\": [\"Ola\", \"Jan\", \"Ewa\", \"Ola\", \"Jan\"], \"kwota\": [120, 80, 45, 120, 95], \"miasto\": [\"Gdańsk\", \"Sopot\", \"Gdynia\", \"Gdańsk\", \"Sopot\"]})\n\nprint(zam.duplicated().___())\nprint(zam[zam.___()])\nbez = zam.___()\nprint(len(zam), \"→\", len(bez))\n",
   "4": "import pandas as pd\nzam = pd.DataFrame({\"klient\": [\"Ola\", \"Jan\", \"Ewa\", \"Ola\", \"Jan\"], \"kwota\": [120, 80, 45, 120, 95], \"miasto\": [\"Gdańsk\", \"Sopot\", \"Gdynia\", \"Gdańsk\", \"Sopot\"]})\n\n# duplicated() = True dla wiersza, który już wcześniej wystąpił\nprint(zam.___().sum())\n# maska True/False w [ ] = pokaż tylko te wiersze\nprint(zam[zam.duplicated()])\n# drop_duplicates() usuwa powtórki\nbez = zam.drop_duplicates()\nprint(len(___), \"→\", len(bez))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas1-15",
  "temat": "pandas1",
  "title": "Gdańsk czy gdańsk?",
  "difficulty": "medium",
  "html": "<p>Klienci sami wpisują swoje dane w formularzu: jedni piszą „Gdańsk”, inni „gdańsk”, a w imionach klientów zdarzają się spacje na brzegach. Gdy liczysz zamówienia na miasto, wychodzi bałagan.</p><p>Ile zamówień przypada na każde miasto przed porządkami, a ile po nich?</p><p><b>Dane:</b> tabela <code>zam</code> (klient, kwota, miasto — wpisywane niedbale) w kodzie startowym.</p><p><b>Odpowiedz:</b> liczba zamówień na miasto przed i po ujednoliceniu tekstu + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\n# mała tabela zamówień z typowymi „brudami”\nzam = pd.DataFrame({\n    \"klient\": [\" Ola\", \"jan \", \"EWA\", \"Ola\", None, \"jan \"],\n    \"kwota\": [\"120,50\", \"80\", \"brak\", \"120,50\", \"45\", \"80\"],\n    \"miasto\": [\"Gdańsk\", \"gdańsk\", \"Sopot\", \"Gdańsk\", \"Gdynia\", \"gdańsk\"],\n})\n\n# TODO: policz zamówienia na miasto (przed porządkami)\nprint(___)\n\n# TODO: w kolumnach klient i miasto usuń spacje z brzegów i zrób wielką pierwszą literę\n# TODO: policz zamówienia na miasto jeszcze raz\n",
  "solution": "import pandas as pd\n# mała tabela zamówień z typowymi „brudami”\nzam = pd.DataFrame({\n    \"klient\": [\" Ola\", \"jan \", \"EWA\", \"Ola\", None, \"jan \"],\n    \"kwota\": [\"120,50\", \"80\", \"brak\", \"120,50\", \"45\", \"80\"],\n    \"miasto\": [\"Gdańsk\", \"gdańsk\", \"Sopot\", \"Gdańsk\", \"Gdynia\", \"gdańsk\"],\n})\n\nprint(zam[\"miasto\"].value_counts())\nzam[\"klient\"] = zam[\"klient\"].str.strip().str.title()\nzam[\"miasto\"] = zam[\"miasto\"].str.strip().str.title()\nprint(zam[\"miasto\"].value_counts())\n",
  "wynik": "miasto\nGdańsk    2\ngdańsk    2\nSopot     1\nGdynia    1\nName: count, dtype: int64\nmiasto\nGdańsk    4\nSopot     1\nGdynia    1\nName: count, dtype: int64\n",
  "kompendium": [
   "lex-pd-k-str"
  ],
  "wykres": false,
  "sytuacja": "<p>Klienci sami wpisują swoje dane w formularzu: jedni piszą „Gdańsk”, inni „gdańsk”, a w imionach klientów zdarzają się spacje na brzegach. Gdy liczysz zamówienia na miasto, wychodzi bałagan.</p><p>Ile zamówień przypada na każde miasto przed porządkami, a ile po nich?</p>",
  "dane": "tabela <code>zam</code> (klient, kwota, miasto — wpisywane niedbale) w kodzie startowym.",
  "odpowiedz": "liczba zamówień na miasto przed i po ujednoliceniu tekstu + jedno zdanie wniosku.",
  "wniosek": "Przed porządkami Gdańsk liczył się jako dwa różne miasta (2 + 2); po ujednoliceniu widać, że z Gdańska są 4 zamówienia.",
  "stopnie": {
   "1": "import pandas as pd\n# mała tabela zamówień z typowymi „brudami”\nzam = pd.DataFrame({\n    \"klient\": [\" Ola\", \"jan \", \"EWA\", \"Ola\", None, \"jan \"],\n    \"kwota\": [\"120,50\", \"80\", \"brak\", \"120,50\", \"45\", \"80\"],\n    \"miasto\": [\"Gdańsk\", \"gdańsk\", \"Sopot\", \"Gdańsk\", \"Gdynia\", \"gdańsk\"],\n})\n\n",
   "2": "import pandas as pd\n# mała tabela zamówień z typowymi „brudami”\nzam = pd.DataFrame({\n    \"klient\": [\" Ola\", \"jan \", \"EWA\", \"Ola\", None, \"jan \"],\n    \"kwota\": [\"120,50\", \"80\", \"brak\", \"120,50\", \"45\", \"80\"],\n    \"miasto\": [\"Gdańsk\", \"gdańsk\", \"Sopot\", \"Gdańsk\", \"Gdynia\", \"gdańsk\"],\n})\n\n# TODO: policz zamówienia na miasto (przed porządkami)\nprint(___)\n\n# TODO: w kolumnach klient i miasto usuń spacje z brzegów i zrób wielką pierwszą literę\n# TODO: policz zamówienia na miasto jeszcze raz\n",
   "3": "import pandas as pd\n# mała tabela zamówień z typowymi „brudami”\nzam = pd.DataFrame({\n    \"klient\": [\" Ola\", \"jan \", \"EWA\", \"Ola\", None, \"jan \"],\n    \"kwota\": [\"120,50\", \"80\", \"brak\", \"120,50\", \"45\", \"80\"],\n    \"miasto\": [\"Gdańsk\", \"gdańsk\", \"Sopot\", \"Gdańsk\", \"Gdynia\", \"gdańsk\"],\n})\n\nprint(zam[\"miasto\"].value_counts())\nzam[\"klient\"] = zam[\"klient\"].str.___().str.title()\nzam[\"miasto\"] = zam[\"miasto\"].str.strip().str.___()\nprint(zam[\"miasto\"].___())\n",
   "4": "import pandas as pd\n# mała tabela zamówień z typowymi „brudami”\nzam = pd.DataFrame({\n    \"klient\": [\" Ola\", \"jan \", \"EWA\", \"Ola\", None, \"jan \"],\n    \"kwota\": [\"120,50\", \"80\", \"brak\", \"120,50\", \"45\", \"80\"],\n    \"miasto\": [\"Gdańsk\", \"gdańsk\", \"Sopot\", \"Gdańsk\", \"Gdynia\", \"gdańsk\"],\n})\n\nprint(zam[\"miasto\"].value_counts())\n# .str = działania na tekście w każdym wierszu; strip() = bez spacji na brzegach, title() = Wielka Pierwsza Litera\nzam[\"klient\"] = zam[\"klient\"].str.strip().str.title()\nzam[\"miasto\"] = zam[\"___\"].str.___().str.title()\nprint(zam[\"miasto\"].value_counts())\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas1-16",
  "temat": "pandas1",
  "title": "Kwoty z polskiego arkusza",
  "difficulty": "hard",
  "html": "<p>Kwoty zamówień przyszły z polskiego arkusza: z przecinkiem zamiast kropki („120,50”), a gdzieniegdzie ktoś wpisał słowo „brak”. Komputer traktuje całą kolumnę jak tekst i nie chce nic zsumować.</p><p>Zamień kwoty na liczby. Ile wpisów okazało się błędnych i ile wynosi suma zamówień? Powtarzające się kwoty to osobne zamówienia — nie usuwaj powtórzeń.</p><p><b>Dane:</b> tabela <code>zam</code> (kolumna <code>kwota</code> jako tekst) w kodzie startowym.</p><p><b>Odpowiedz:</b> typ kolumny po zmianie, liczba braków i suma kwot (2 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\n# mała tabela zamówień z typowymi „brudami”\nzam = pd.DataFrame({\n    \"klient\": [\" Ola\", \"jan \", \"EWA\", \"Ola\", None, \"jan \"],\n    \"kwota\": [\"120,50\", \"80\", \"brak\", \"120,50\", \"45\", \"80\"],\n    \"miasto\": [\"Gdańsk\", \"gdańsk\", \"Sopot\", \"Gdańsk\", \"Gdynia\", \"gdańsk\"],\n})\n\n# TODO: zamień przecinek na kropkę i przerób tekst na liczby (błędne wpisy → brak)\nzam[\"kwota\"] = ___\n\n# TODO: wypisz typ kolumny, liczbę braków i sumę (2 miejsca)\n",
  "solution": "import pandas as pd\n# mała tabela zamówień z typowymi „brudami”\nzam = pd.DataFrame({\n    \"klient\": [\" Ola\", \"jan \", \"EWA\", \"Ola\", None, \"jan \"],\n    \"kwota\": [\"120,50\", \"80\", \"brak\", \"120,50\", \"45\", \"80\"],\n    \"miasto\": [\"Gdańsk\", \"gdańsk\", \"Sopot\", \"Gdańsk\", \"Gdynia\", \"gdańsk\"],\n})\n\nzam[\"kwota\"] = pd.to_numeric(zam[\"kwota\"].str.replace(\",\", \".\"), errors=\"coerce\")\nprint(zam[\"kwota\"].dtype)\nprint(\"Braków:\", zam[\"kwota\"].isna().sum())\nprint(f\"Suma: {zam['kwota'].sum():.2f}\")\n",
  "wynik": "float64\nBraków: 1\nSuma: 446.00\n",
  "kompendium": [
   "optymalizacja-pamieci-ramki",
   "lex-pd-k-str"
  ],
  "wykres": false,
  "sytuacja": "<p>Kwoty zamówień przyszły z polskiego arkusza: z przecinkiem zamiast kropki („120,50”), a gdzieniegdzie ktoś wpisał słowo „brak”. Komputer traktuje całą kolumnę jak tekst i nie chce nic zsumować.</p><p>Zamień kwoty na liczby. Ile wpisów okazało się błędnych i ile wynosi suma zamówień? Powtarzające się kwoty to osobne zamówienia — nie usuwaj powtórzeń.</p>",
  "dane": "tabela <code>zam</code> (kolumna <code>kwota</code> jako tekst) w kodzie startowym.",
  "odpowiedz": "typ kolumny po zmianie, liczba braków i suma kwot (2 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Kwoty są teraz liczbami; 1 wpis „brak” zamienił się w brak danych, a suma zamówień to 446.00 zł.",
  "stopnie": {
   "1": "import pandas as pd\n# mała tabela zamówień z typowymi „brudami”\nzam = pd.DataFrame({\n    \"klient\": [\" Ola\", \"jan \", \"EWA\", \"Ola\", None, \"jan \"],\n    \"kwota\": [\"120,50\", \"80\", \"brak\", \"120,50\", \"45\", \"80\"],\n    \"miasto\": [\"Gdańsk\", \"gdańsk\", \"Sopot\", \"Gdańsk\", \"Gdynia\", \"gdańsk\"],\n})\n\n",
   "2": "import pandas as pd\n# mała tabela zamówień z typowymi „brudami”\nzam = pd.DataFrame({\n    \"klient\": [\" Ola\", \"jan \", \"EWA\", \"Ola\", None, \"jan \"],\n    \"kwota\": [\"120,50\", \"80\", \"brak\", \"120,50\", \"45\", \"80\"],\n    \"miasto\": [\"Gdańsk\", \"gdańsk\", \"Sopot\", \"Gdańsk\", \"Gdynia\", \"gdańsk\"],\n})\n\n# TODO: zamień przecinek na kropkę i przerób tekst na liczby (błędne wpisy → brak)\nzam[\"kwota\"] = ___\n\n# TODO: wypisz typ kolumny, liczbę braków i sumę (2 miejsca)\n",
   "3": "import pandas as pd\n# mała tabela zamówień z typowymi „brudami”\nzam = pd.DataFrame({\n    \"klient\": [\" Ola\", \"jan \", \"EWA\", \"Ola\", None, \"jan \"],\n    \"kwota\": [\"120,50\", \"80\", \"brak\", \"120,50\", \"45\", \"80\"],\n    \"miasto\": [\"Gdańsk\", \"gdańsk\", \"Sopot\", \"Gdańsk\", \"Gdynia\", \"gdańsk\"],\n})\n\nzam[\"kwota\"] = pd.to_numeric(zam[\"kwota\"].str.replace(___, ___), errors=___)\nprint(zam[\"kwota\"].___)\nprint(\"Braków:\", zam[\"kwota\"].isna().sum())\nprint(f\"Suma: {zam['kwota'].___():.2f}\")\n",
   "4": "import pandas as pd\n# mała tabela zamówień z typowymi „brudami”\nzam = pd.DataFrame({\n    \"klient\": [\" Ola\", \"jan \", \"EWA\", \"Ola\", None, \"jan \"],\n    \"kwota\": [\"120,50\", \"80\", \"brak\", \"120,50\", \"45\", \"80\"],\n    \"miasto\": [\"Gdańsk\", \"gdańsk\", \"Sopot\", \"Gdańsk\", \"Gdynia\", \"gdańsk\"],\n})\n\n# 1) .str.replace(\",\", \".\") — przecinek na kropkę; 2) pd.to_numeric — tekst na liczby\n#    errors=\"coerce\" = czego nie da się zamienić (np. „brak”), staje się brakiem\nzam[\"kwota\"] = pd.to_numeric(zam[\"kwota\"].str.replace(\",\", \"___\"), errors=\"___\")\nprint(zam[\"kwota\"].dtype)\nprint(\"Braków:\", zam[\"kwota\"].___().sum())\nprint(f\"Suma: {zam['kwota'].sum():.2f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas1-17",
  "temat": "pandas1",
  "title": "Wielkie sprzątanie zamówień",
  "difficulty": "hard",
  "html": "<p>Dostajesz tabelę zamówień, w której jest wszystko naraz: imiona i miasta pisane różnie, kwoty z przecinkiem i słowem „brak”, zamówienie bez klienta i powtórzone wiersze. Szef chce wiedzieć, ile wydał każdy klient.</p><p>Uporządkuj dane i podaj sumę zamówień na klienta.</p><p><b>Dane:</b> tabela <code>zam</code> (klient, kwota, miasto — „brudne”) w kodzie startowym.</p><p><b>Odpowiedz:</b> uporządkowana tabela i suma kwot na klienta + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\n# mała tabela zamówień z typowymi „brudami”\nzam = pd.DataFrame({\n    \"klient\": [\" Ola\", \"jan \", \"EWA\", \"Ola\", None, \"jan \"],\n    \"kwota\": [\"120,50\", \"80\", \"brak\", \"120,50\", \"45\", \"80\"],\n    \"miasto\": [\"Gdańsk\", \"gdańsk\", \"Sopot\", \"Gdańsk\", \"Gdynia\", \"gdańsk\"],\n})\n\n# TODO: w kolumnach klient i miasto: bez spacji na brzegach + wielka pierwsza litera\nfor k in [\"klient\", \"miasto\"]:\n    ___\n\n# TODO: kwoty na liczby (przecinek → kropka, błędne → brak)\n# TODO: usuń wiersze bez klienta lub kwoty, potem powtórki\n# TODO: wypisz czystą tabelę i sumę kwot na klienta\n",
  "solution": "import pandas as pd\n# mała tabela zamówień z typowymi „brudami”\nzam = pd.DataFrame({\n    \"klient\": [\" Ola\", \"jan \", \"EWA\", \"Ola\", None, \"jan \"],\n    \"kwota\": [\"120,50\", \"80\", \"brak\", \"120,50\", \"45\", \"80\"],\n    \"miasto\": [\"Gdańsk\", \"gdańsk\", \"Sopot\", \"Gdańsk\", \"Gdynia\", \"gdańsk\"],\n})\n\nfor k in [\"klient\", \"miasto\"]:\n    zam[k] = zam[k].str.strip().str.title()\nzam[\"kwota\"] = pd.to_numeric(zam[\"kwota\"].str.replace(\",\", \".\"), errors=\"coerce\")\nczyste = zam.dropna(subset=[\"klient\", \"kwota\"]).drop_duplicates()\nprint(czyste)\nprint(czyste.groupby(\"klient\")[\"kwota\"].sum())\n",
  "wynik": "  klient  kwota  miasto\n0    Ola  120.5  Gdańsk\n1    Jan   80.0  Gdańsk\nklient\nJan     80.0\nOla    120.5\nName: kwota, dtype: float64\n",
  "kompendium": [
   "obsluga-brakow-danych",
   "audyt-jakosci-danych",
   "lex-pd-k-str"
  ],
  "wykres": false,
  "sytuacja": "<p>Dostajesz tabelę zamówień, w której jest wszystko naraz: imiona i miasta pisane różnie, kwoty z przecinkiem i słowem „brak”, zamówienie bez klienta i powtórzone wiersze. Szef chce wiedzieć, ile wydał każdy klient.</p><p>Uporządkuj dane i podaj sumę zamówień na klienta.</p>",
  "dane": "tabela <code>zam</code> (klient, kwota, miasto — „brudne”) w kodzie startowym.",
  "odpowiedz": "uporządkowana tabela i suma kwot na klienta + jedno zdanie wniosku.",
  "wniosek": "Po sprzątaniu zostały tylko dwa prawdziwe zamówienia: Ola wydała 120.5 zł, a Jan 80.0 zł — reszta to powtórki albo wpisy bez klienta lub kwoty.",
  "stopnie": {
   "1": "import pandas as pd\n# mała tabela zamówień z typowymi „brudami”\nzam = pd.DataFrame({\n    \"klient\": [\" Ola\", \"jan \", \"EWA\", \"Ola\", None, \"jan \"],\n    \"kwota\": [\"120,50\", \"80\", \"brak\", \"120,50\", \"45\", \"80\"],\n    \"miasto\": [\"Gdańsk\", \"gdańsk\", \"Sopot\", \"Gdańsk\", \"Gdynia\", \"gdańsk\"],\n})\n\n",
   "2": "import pandas as pd\n# mała tabela zamówień z typowymi „brudami”\nzam = pd.DataFrame({\n    \"klient\": [\" Ola\", \"jan \", \"EWA\", \"Ola\", None, \"jan \"],\n    \"kwota\": [\"120,50\", \"80\", \"brak\", \"120,50\", \"45\", \"80\"],\n    \"miasto\": [\"Gdańsk\", \"gdańsk\", \"Sopot\", \"Gdańsk\", \"Gdynia\", \"gdańsk\"],\n})\n\n# TODO: w kolumnach klient i miasto: bez spacji na brzegach + wielka pierwsza litera\nfor k in [\"klient\", \"miasto\"]:\n    ___\n\n# TODO: kwoty na liczby (przecinek → kropka, błędne → brak)\n# TODO: usuń wiersze bez klienta lub kwoty, potem powtórki\n# TODO: wypisz czystą tabelę i sumę kwot na klienta\n",
   "3": "import pandas as pd\n# mała tabela zamówień z typowymi „brudami”\nzam = pd.DataFrame({\n    \"klient\": [\" Ola\", \"jan \", \"EWA\", \"Ola\", None, \"jan \"],\n    \"kwota\": [\"120,50\", \"80\", \"brak\", \"120,50\", \"45\", \"80\"],\n    \"miasto\": [\"Gdańsk\", \"gdańsk\", \"Sopot\", \"Gdańsk\", \"Gdynia\", \"gdańsk\"],\n})\n\nfor k in [\"klient\", \"miasto\"]:\n    zam[k] = zam[k].str.strip().str.___()\nzam[\"kwota\"] = pd.to_numeric(zam[\"kwota\"].str.replace(\",\", \".\"), errors=\"coerce\")\nczyste = zam.dropna(subset=[ ___ ]).___()\nprint(czyste)\nprint(czyste.groupby(___)[\"kwota\"].sum())\n",
   "4": "import pandas as pd\n# mała tabela zamówień z typowymi „brudami”\nzam = pd.DataFrame({\n    \"klient\": [\" Ola\", \"jan \", \"EWA\", \"Ola\", None, \"jan \"],\n    \"kwota\": [\"120,50\", \"80\", \"brak\", \"120,50\", \"45\", \"80\"],\n    \"miasto\": [\"Gdańsk\", \"gdańsk\", \"Sopot\", \"Gdańsk\", \"Gdynia\", \"gdańsk\"],\n})\n\nfor k in [\"klient\", \"miasto\"]:\n    zam[k] = zam[k].str.strip().str.title()\n# tekst → liczby; „brak” staje się brakiem\nzam[\"kwota\"] = pd.to_numeric(zam[\"kwota\"].str.replace(\",\", \".\"), errors=\"___\")\n# najpierw usuwasz wiersze z brakami, potem powtórki\nczyste = zam.___(subset=[\"klient\", \"kwota\"]).drop_duplicates()\nprint(czyste)\n# groupby(kolumna)[co].sum() = suma osobno dla każdego klienta\nprint(czyste.groupby(\"klient\")[\"___\"].sum())\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas1-18",
  "temat": "pandas1",
  "title": "Rachunki, które psują średnią",
  "difficulty": "hard",
  "html": "<p>Właściciel restauracji liczy średni rachunek, ale podejrzewa, że kilka wyjątkowo dużych imprez zawyża wynik. Chce wyznaczyć „rozsądny zakres” rachunków metodą rozstępu ćwiartkowego (IQR) z mnożnikiem 1.5.</p><p>Jakie są granice zakresu, ile rachunków z niego wypada i jak zmienia się średnia bez nich?</p><p><b>Dane:</b> zbiór <b>tips</b> (kolumna <code>total_bill</code> — rachunek w $).</p><p><b>Odpowiedz:</b> granice zakresu (2 miejsca), liczba rachunków odstających oraz średnia z nimi i bez nich (2 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\nrach = tips[\"total_bill\"]\n# TODO: pierwszy i trzeci kwartyl (Q1 = 25%, Q3 = 75%) i ich różnica IQR\nq1 = ___\n\n# TODO: granice: Q1 − 1.5·IQR i Q3 + 1.5·IQR; wypisz je (2 miejsca)\n# TODO: ile rachunków jest poza granicami; średnia z nimi i bez nich\n",
  "solution": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\nrach = tips[\"total_bill\"]\nq1 = rach.quantile(0.25)\nq3 = rach.quantile(0.75)\niqr = q3 - q1\nod = q1 - 1.5 * iqr\ndo = q3 + 1.5 * iqr\nprint(f\"Granice: {od:.2f} – {do:.2f}\")\nw_zakresie = rach.between(od, do)\nprint(\"Odstających:\", (~w_zakresie).sum())\nprint(f\"Średnia wszystkich: {rach.mean():.2f}, bez odstających: {rach[w_zakresie].mean():.2f}\")\n",
  "wynik": "Granice: -2.82 – 40.30\nOdstających: 9\nŚrednia wszystkich: 19.79, bez odstających: 18.80\n",
  "kompendium": [
   "podstawowe-statystyki-i-opisy",
   "pojecie-percentyl"
  ],
  "wykres": false,
  "sytuacja": "<p>Właściciel restauracji liczy średni rachunek, ale podejrzewa, że kilka wyjątkowo dużych imprez zawyża wynik. Chce wyznaczyć „rozsądny zakres” rachunków metodą rozstępu ćwiartkowego (IQR) z mnożnikiem 1.5.</p><p>Jakie są granice zakresu, ile rachunków z niego wypada i jak zmienia się średnia bez nich?</p>",
  "dane": "zbiór <b>tips</b> (kolumna <code>total_bill</code> — rachunek w $).",
  "odpowiedz": "granice zakresu (2 miejsca), liczba rachunków odstających oraz średnia z nimi i bez nich (2 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Rozsądny rachunek to do 40.30 $ (dolna granica -2.82 nic nie zmienia); 9 rachunków odstaje i podbija średnią z 18.80 do 19.79 $.",
  "stopnie": {
   "1": "import pandas as pd\nimport seaborn as sns\n\n",
   "2": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\nrach = tips[\"total_bill\"]\n# TODO: pierwszy i trzeci kwartyl (Q1 = 25%, Q3 = 75%) i ich różnica IQR\nq1 = ___\n\n# TODO: granice: Q1 − 1.5·IQR i Q3 + 1.5·IQR; wypisz je (2 miejsca)\n# TODO: ile rachunków jest poza granicami; średnia z nimi i bez nich\n",
   "3": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\nrach = tips[\"total_bill\"]\nq1 = rach.quantile(___)\nq3 = rach.quantile(___)\niqr = ___\nod = q1 - 1.5 * iqr\ndo = ___\nprint(f\"Granice: {od:.2f} – {do:.2f}\")\nw_zakresie = rach.between(od, do)\nprint(\"Odstających:\", (~w_zakresie).___())\nprint(f\"Średnia wszystkich: {rach.mean():.2f}, bez odstających: {rach[___].mean():.2f}\")\n",
   "4": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\nrach = tips[\"total_bill\"]\n# quantile(0.25) = wartość, poniżej której jest ćwierć rachunków\nq1 = rach.quantile(0.25)\nq3 = rach.quantile(___)\niqr = q3 - q1\nod = q1 - 1.5 * iqr\ndo = q3 + ___ * iqr\nprint(f\"Granice: {od:.2f} – {do:.2f}\")\n# between(od, do) = True dla rachunków w zakresie\nw_zakresie = rach.between(___, do)\n# ~ odwraca True/False → liczysz rachunki POZA zakresem\nprint(\"Odstających:\", (~w_zakresie).sum())\nprint(f\"Średnia wszystkich: {rach.mean():.2f}, bez odstających: {rach[w_zakresie].mean():.2f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas1-19",
  "temat": "pandas1",
  "title": "Pasażerowie z dwóch portów i lekarze na pokładzie",
  "difficulty": "hard",
  "html": "<p>Historyk pisze artykuł o pasażerach Titanica. Interesują go osoby, które wsiadły we Francji lub w Irlandii (porty oznaczone literami C i Q), oraz lekarze — w liście pasażerów mają w nazwisku tytuł „Dr.”.</p><p>Ilu pasażerów wsiadło w C lub Q i jaka ich część przeżyła? Którzy pasażerowie to lekarze i w jakim byli wieku?</p><p><b>Dane:</b> plik <code>titanic.csv</code> (<code>Embarked</code> — port, <code>Name</code>, <code>Age</code>, <code>Survived</code> 0/1).</p><p><b>Odpowiedz:</b> liczba pasażerów z C lub Q, tabela lekarzy (imię i nazwisko, wiek) i odsetek ocalałych z C lub Q (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\n# TODO: pasażerowie z portu \"C\" lub \"Q\" (wartość z listy) i ich liczba\ncq = ___\n\n# TODO: pasażerowie z \"Dr.\" w nazwisku — imię i wiek\n# TODO: odsetek ocalałych wśród pasażerów z C lub Q (3 miejsca)\n",
  "solution": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\ncq = df[df[\"Embarked\"].isin([\"C\", \"Q\"])]\nprint(\"C lub Q:\", len(cq))\ndr = df[df[\"Name\"].str.contains(\"Dr.\", regex=False)]\nprint(dr[[\"Name\", \"Age\"]])\nprint(f\"Ocaleni (C/Q): {cq['Survived'].mean():.3f}\")\n",
  "wynik": "C lub Q: 245\n                              Name   Age\n245    Minahan, Dr. William Edward  44.0\n317           Moraweck, Dr. Ernest  54.0\n398               Pain, Dr. Alfred  23.0\n632      Stahelin-Maeglin, Dr. Max  32.0\n660  Frauenthal, Dr. Henry William  50.0\n766      Brewe, Dr. Arthur Jackson   NaN\n796    Leader, Dr. Alice (Farnham)  49.0\nOcaleni (C/Q): 0.502\n",
  "kompendium": [
   "indeksowanie-i-selekcja-danych-loc-vs-iloc",
   "lex-pd-k-str"
  ],
  "wykres": false,
  "sytuacja": "<p>Historyk pisze artykuł o pasażerach Titanica. Interesują go osoby, które wsiadły we Francji lub w Irlandii (porty oznaczone literami C i Q), oraz lekarze — w liście pasażerów mają w nazwisku tytuł „Dr.”.</p><p>Ilu pasażerów wsiadło w C lub Q i jaka ich część przeżyła? Którzy pasażerowie to lekarze i w jakim byli wieku?</p>",
  "dane": "plik <code>titanic.csv</code> (<code>Embarked</code> — port, <code>Name</code>, <code>Age</code>, <code>Survived</code> 0/1).",
  "odpowiedz": "liczba pasażerów z C lub Q, tabela lekarzy (imię i nazwisko, wiek) i odsetek ocalałych z C lub Q (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "W portach C lub Q wsiadło 245 osób i przeżyło ich 0.502 — prawie połowa; na pokładzie było siedmiu lekarzy, u jednego nie znamy wieku.",
  "stopnie": {
   "1": "import pandas as pd\n\n",
   "2": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\n# TODO: pasażerowie z portu \"C\" lub \"Q\" (wartość z listy) i ich liczba\ncq = ___\n\n# TODO: pasażerowie z \"Dr.\" w nazwisku — imię i wiek\n# TODO: odsetek ocalałych wśród pasażerów z C lub Q (3 miejsca)\n",
   "3": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\ncq = df[df[\"Embarked\"].isin([ ___ ])]\nprint(\"C lub Q:\", ___)\ndr = df[df[\"Name\"].str.___(\"Dr.\", regex=False)]\nprint(dr[[\"Name\", \"Age\"]])\nprint(f\"Ocaleni (C/Q): {cq['Survived'].___():.3f}\")\n",
   "4": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\n# isin([lista]) = True, gdy wartość jest na liście\ncq = df[df[\"Embarked\"].___([\"C\", \"Q\"])]\nprint(\"C lub Q:\", len(cq))\n# str.contains(tekst) = True, gdy tekst jest w napisie; regex=False → kropka to zwykła kropka\ndr = df[df[\"Name\"].str.contains(\"___\", regex=False)]\nprint(dr[[\"Name\", \"Age\"]])\n# średnia z kolumny 0/1 = odsetek jedynek (ocalałych)\nprint(f\"Ocaleni (C/Q): {cq['___'].mean():.3f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas1-20",
  "temat": "pandas1",
  "title": "Raport pogodowy dla sąsiadów",
  "difficulty": "hard",
  "html": "<p>Prowadzisz przydomową stację pogodową. Sąsiedzi poprosili o raport w pliku, który otworzą w arkuszu: data, temperatura maksymalna i minimalna, opad — z czytelnymi polskimi nazwami kolumn. Chcesz też dodać, o ile stopni zmieniała się temperatura w ciągu dnia.</p><p>Zapisz raport do pliku i sprawdź, czy po wczytaniu wygląda dobrze.</p><p><b>Dane:</b> ramka <code>df_pogoda</code> (<code>data</code>, <code>temp_min</code>, <code>temp_max</code>, <code>opad_mm</code>, …), gotowa na stronie.</p><p><b>Odpowiedz:</b> rozmiar wczytanego pliku i jego 3 pierwsze wiersze (kolumny: Dzień, Maks °C, Min °C, Opad mm, Rozpiętość) + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\n# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\n# TODO: kopia z kolumnami data, temp_max, temp_min, opad_mm (w tej kolejności)\nr = ___\n\n# TODO: zmień nazwy kolumn na Dzień, Maks °C, Min °C, Opad mm\n# TODO: dodaj kolumnę Rozpiętość = maks − min (1 miejsce)\n# TODO: zapisz do pogoda_raport.csv bez numerów wierszy, wczytaj i wypisz rozmiar oraz 3 pierwsze wiersze\n",
  "solution": "import pandas as pd\n# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\nr = df_pogoda[[\"data\", \"temp_max\", \"temp_min\", \"opad_mm\"]].copy()\nr = r.rename(columns={\"data\": \"Dzień\", \"temp_max\": \"Maks °C\", \"temp_min\": \"Min °C\", \"opad_mm\": \"Opad mm\"})\nr[\"Rozpiętość\"] = (r[\"Maks °C\"] - r[\"Min °C\"]).round(1)\nr.to_csv(\"pogoda_raport.csv\", index=False)\nz_pliku = pd.read_csv(\"pogoda_raport.csv\")\nprint(z_pliku.shape)\nprint(z_pliku.head(3))\n",
  "wynik": "(14, 5)\n        Dzień  Maks °C  Min °C  Opad mm  Rozpiętość\n0  2026-04-06     10.8     5.3      0.0         5.5\n1  2026-04-07     11.1     5.7      2.9         5.4\n2  2026-04-08     12.6     3.9      0.0         8.7\n",
  "kompendium": [
   "wczytywanie-plikow-csv-z-optymalizacja",
   "pandas-indeks-nazwy-laczenie"
  ],
  "wykres": false,
  "sytuacja": "<p>Prowadzisz przydomową stację pogodową. Sąsiedzi poprosili o raport w pliku, który otworzą w arkuszu: data, temperatura maksymalna i minimalna, opad — z czytelnymi polskimi nazwami kolumn. Chcesz też dodać, o ile stopni zmieniała się temperatura w ciągu dnia.</p><p>Zapisz raport do pliku i sprawdź, czy po wczytaniu wygląda dobrze.</p>",
  "dane": "ramka <code>df_pogoda</code> (<code>data</code>, <code>temp_min</code>, <code>temp_max</code>, <code>opad_mm</code>, …), gotowa na stronie.",
  "odpowiedz": "rozmiar wczytanego pliku i jego 3 pierwsze wiersze (kolumny: Dzień, Maks °C, Min °C, Opad mm, Rozpiętość) + jedno zdanie wniosku.",
  "wniosek": "Raport ma 14 dni i 5 kolumn z polskimi nazwami; pierwszego dnia temperatura zmieniła się o 5.5 stopnia, a trzeciego aż o 8.7.",
  "stopnie": {
   "1": "import pandas as pd\n# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\n",
   "2": "import pandas as pd\n# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\n# TODO: kopia z kolumnami data, temp_max, temp_min, opad_mm (w tej kolejności)\nr = ___\n\n# TODO: zmień nazwy kolumn na Dzień, Maks °C, Min °C, Opad mm\n# TODO: dodaj kolumnę Rozpiętość = maks − min (1 miejsce)\n# TODO: zapisz do pogoda_raport.csv bez numerów wierszy, wczytaj i wypisz rozmiar oraz 3 pierwsze wiersze\n",
   "3": "import pandas as pd\n# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\nr = df_pogoda[[\"data\", \"temp_max\", \"temp_min\", \"opad_mm\"]].copy()\nr = r.rename(columns={\"data\": \"Dzień\", \"temp_max\": \"Maks °C\", \"temp_min\": ___, \"opad_mm\": ___})\nr[\"Rozpiętość\"] = (r[\"Maks °C\"] - r[\"Min °C\"]).round(___)\nr.to_csv(\"pogoda_raport.csv\", index=___)\nz_pliku = pd.read_csv(___)\nprint(z_pliku.shape)\nprint(z_pliku.head(3))\n",
   "4": "import pandas as pd\n# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\nr = df_pogoda[[\"data\", \"temp_max\", \"temp_min\", \"opad_mm\"]].copy()\n# rename(columns={stara: nowa, …})\nr = r.___(columns={\"data\": \"Dzień\", \"temp_max\": \"Maks °C\", \"temp_min\": \"Min °C\", \"opad_mm\": \"Opad mm\"})\nr[\"Rozpiętość\"] = (r[\"Maks °C\"] - r[\"___\"]).round(1)\n# index=False = bez kolumny z numerami wierszy w pliku\nr.to_csv(\"pogoda_raport.csv\", index=False)\nz_pliku = pd.___(\"pogoda_raport.csv\")\nprint(z_pliku.shape)\nprint(z_pliku.head(___))\n"
  }
 }
]);
