// PULA ZADAŃ (tryb „Bez AI” generatora w Pracowni) — temat: pandas II: grupowanie, łączenie, daty.
// AUTOGENEROWANE ze specyfikacji; „Ma wyjść” = prawdziwy wydruk rozwiązania wzorcowego. Każde zadanie samodzielne.
window.PULA_ZADAN = (window.PULA_ZADAN || []).concat([
 {
  "type": "exercise",
  "id": "pz-pandas2-01",
  "temat": "pandas2",
  "title": "Czym najszybciej do pracy?",
  "difficulty": "easy",
  "html": "<p>Pięcioro znajomych przez kilka tygodni zapisywało swoje dojazdy do pracy: czym jechali i ile to trwało. Kłócą się, czy autobus naprawdę jest wolniejszy od samochodu.</p><p>Jaki jest średni czas dojazdu każdym środkiem transportu — od najszybszego do najwolniejszego?</p><p><b>Dane:</b> ramka <code>df_dojazdy</code> (m.in. <code>srodek</code>, <code>czas_min</code>), gotowa na stronie.</p><p><b>Odpowiedz:</b> średni czas (1 miejsce) dla każdego środka transportu, od najkrótszego + jedno zdanie wniosku.</p>",
  "starter": "# df_dojazdy — 20 przejazdów (ramka gotowa na stronie)\n\n# TODO: średni czas dojazdu w każdej grupie środka transportu (1 miejsce)\nsredni = ___\n\n# TODO: wypisz od najkrótszego czasu\n",
  "solution": "# df_dojazdy — 20 przejazdów (ramka gotowa na stronie)\n\nsredni = df_dojazdy.groupby(\"srodek\")[\"czas_min\"].mean().round(1)\nprint(sredni.sort_values())\n",
  "wynik": "srodek\nrower       13.0\npieszo      17.5\nsamochód    29.0\nautobus     31.7\nName: czas_min, dtype: float64\n",
  "kompendium": [
   "grupowanie-wielopoziomowe-groupby"
  ],
  "wykres": false,
  "sytuacja": "<p>Pięcioro znajomych przez kilka tygodni zapisywało swoje dojazdy do pracy: czym jechali i ile to trwało. Kłócą się, czy autobus naprawdę jest wolniejszy od samochodu.</p><p>Jaki jest średni czas dojazdu każdym środkiem transportu — od najszybszego do najwolniejszego?</p>",
  "dane": "ramka <code>df_dojazdy</code> (m.in. <code>srodek</code>, <code>czas_min</code>), gotowa na stronie.",
  "odpowiedz": "średni czas (1 miejsce) dla każdego środka transportu, od najkrótszego + jedno zdanie wniosku.",
  "wniosek": "Najszybciej dojeżdża się rowerem (13.0 min), najdłużej autobusem (31.7 min) — dłużej nawet niż samochodem (29.0 min).",
  "stopnie": {
   "1": "# df_dojazdy — 20 przejazdów (ramka gotowa na stronie)\n\n",
   "2": "# df_dojazdy — 20 przejazdów (ramka gotowa na stronie)\n\n# TODO: średni czas dojazdu w każdej grupie środka transportu (1 miejsce)\nsredni = ___\n\n# TODO: wypisz od najkrótszego czasu\n",
   "3": "# df_dojazdy — 20 przejazdów (ramka gotowa na stronie)\n\nsredni = df_dojazdy.groupby(___)[\"czas_min\"].___().round(1)\nprint(sredni.___())\n",
   "4": "# df_dojazdy — 20 przejazdów (ramka gotowa na stronie)\n\n# groupby(kolumna_grup)[kolumna_do_liczenia].mean() = średnia osobno w każdej grupie\nsredni = df_dojazdy.groupby(\"srodek\")[\"___\"].mean().round(___)\n# sort_values() = od najmniejszej do największej\nprint(sredni.___())\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas2-02",
  "temat": "pandas2",
  "title": "Trzy najlepsze dni w sklepie",
  "difficulty": "easy",
  "html": "<p>Właścicielka sklepu osiedlowego przegląda 14 dni sprzedaży. Chce zobaczyć na górze listy dni z najwyższym utargiem, żeby sprawdzić, czy to zawsze weekend.</p><p>Które 3 dni były najlepsze?</p><p><b>Dane:</b> ramka <code>df_sklep</code> (<code>data</code>, <code>dzien</code>, <code>sprzedaz_zl</code>, …), gotowa na stronie.</p><p><b>Odpowiedz:</b> 3 najlepsze dni (data, dzień tygodnia, sprzedaż) + jedno zdanie wniosku.</p>",
  "starter": "# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\n# TODO: posortuj dni od największej sprzedaży\ntop = ___\n\n# TODO: wypisz 3 pierwsze wiersze (data, dzien, sprzedaz_zl)\n",
  "solution": "# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\ntop = df_sklep.sort_values(\"sprzedaz_zl\", ascending=False)\nprint(top[[\"data\", \"dzien\", \"sprzedaz_zl\"]].head(3))\n",
  "wynik": "          data dzien  sprzedaz_zl\n5   2026-03-07   sob         5480\n12  2026-03-14   sob         5247\n11  2026-03-13    pt         5113\n",
  "kompendium": [
   "lex-pd-k-sort"
  ],
  "wykres": false,
  "sytuacja": "<p>Właścicielka sklepu osiedlowego przegląda 14 dni sprzedaży. Chce zobaczyć na górze listy dni z najwyższym utargiem, żeby sprawdzić, czy to zawsze weekend.</p><p>Które 3 dni były najlepsze?</p>",
  "dane": "ramka <code>df_sklep</code> (<code>data</code>, <code>dzien</code>, <code>sprzedaz_zl</code>, …), gotowa na stronie.",
  "odpowiedz": "3 najlepsze dni (data, dzień tygodnia, sprzedaż) + jedno zdanie wniosku.",
  "wniosek": "Dwa najlepsze dni to soboty (5480 i 5247 zł), trzeci był piątek (5113 zł) — najlepiej sprzedaje się pod koniec tygodnia.",
  "stopnie": {
   "1": "# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\n",
   "2": "# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\n# TODO: posortuj dni od największej sprzedaży\ntop = ___\n\n# TODO: wypisz 3 pierwsze wiersze (data, dzien, sprzedaz_zl)\n",
   "3": "# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\ntop = df_sklep.sort_values(\"sprzedaz_zl\", ascending=___)\nprint(top[[\"data\", \"dzien\", \"sprzedaz_zl\"]].___(3))\n",
   "4": "# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\n# sort_values(kolumna, ascending=False) = od największej\ntop = df_sklep.___(\"sprzedaz_zl\", ascending=False)\n# head(n) = n pierwszych wierszy\nprint(top[[\"data\", \"dzien\", \"___\"]].head(___))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas2-03",
  "temat": "pandas2",
  "title": "Co najczęściej było hitem dnia?",
  "difficulty": "easy",
  "html": "<p>W dzienniku sklepu przy każdym dniu zapisano kategorię, która tego dnia sprzedawała się najlepiej („hit dnia”). Właścicielka chce wiedzieć, która kategoria najczęściej była hitem i ile łącznie przyniosły dni z tym hitem.</p><p><b>Dane:</b> ramka <code>df_sklep</code> (<code>top_kategoria</code>, <code>sprzedaz_zl</code>, …), gotowa na stronie.</p><p><b>Odpowiedz:</b> liczba dni i suma sprzedaży dla każdej kategorii + jedno zdanie wniosku.</p>",
  "starter": "# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\n# TODO: podziel dni na grupy według kategorii-hitu\ng = ___\n\n# TODO: wypisz liczbę dni w każdej grupie i sumę sprzedaży w każdej grupie\n",
  "solution": "# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\ng = df_sklep.groupby(\"top_kategoria\")\nprint(g.size())\nprint(g[\"sprzedaz_zl\"].sum())\n",
  "wynik": "top_kategoria\nnabiał      3\nnapoje      5\npieczywo    3\nsłodycze    2\nwarzywa     1\ndtype: int64\ntop_kategoria\nnabiał      11688\nnapoje      23655\npieczywo    13060\nsłodycze     9069\nwarzywa      2639\nName: sprzedaz_zl, dtype: int64\n",
  "kompendium": [
   "grupowanie-wielopoziomowe-groupby"
  ],
  "wykres": false,
  "sytuacja": "<p>W dzienniku sklepu przy każdym dniu zapisano kategorię, która tego dnia sprzedawała się najlepiej („hit dnia”). Właścicielka chce wiedzieć, która kategoria najczęściej była hitem i ile łącznie przyniosły dni z tym hitem.</p>",
  "dane": "ramka <code>df_sklep</code> (<code>top_kategoria</code>, <code>sprzedaz_zl</code>, …), gotowa na stronie.",
  "odpowiedz": "liczba dni i suma sprzedaży dla każdej kategorii + jedno zdanie wniosku.",
  "wniosek": "Najczęściej hitem dnia były napoje (5 dni, łącznie 23655 zł); warzywa wygrały tylko raz (2639 zł).",
  "stopnie": {
   "1": "# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\n",
   "2": "# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\n# TODO: podziel dni na grupy według kategorii-hitu\ng = ___\n\n# TODO: wypisz liczbę dni w każdej grupie i sumę sprzedaży w każdej grupie\n",
   "3": "# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\ng = df_sklep.groupby(___)\nprint(g.___())\nprint(g[___].sum())\n",
   "4": "# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\n# grupy według kategorii\ng = df_sklep.groupby(\"top_kategoria\")\n# size() = ile wierszy (dni) w każdej grupie\nprint(g.___())\n# suma sprzedaży osobno w każdej grupie\nprint(g[\"sprzedaz_zl\"].___())\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas2-04",
  "temat": "pandas2",
  "title": "Napiwki dzień po dniu",
  "difficulty": "easy",
  "html": "<p>Kelner zastanawia się, w który dzień opłaca mu się brać zmianę. Ma 244 rachunki z napiwkami.</p><p>Dla każdego dnia: ile było rachunków, jaki był średni napiwek i jaki najwyższy?</p><p><b>Dane:</b> zbiór <b>tips</b> (<code>sns.load_dataset(\"tips\")</code>; kolumny <code>day</code>, <code>tip</code> — napiwek w $).</p><p><b>Odpowiedz:</b> tabelka: liczba, średnia i maksimum napiwku dla każdego dnia (2 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\n# TODO: dla każdego dnia policz naraz liczbę, średnią i maksimum napiwku (2 miejsca)\nwynik = ___\n\nprint(wynik)\n",
  "solution": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\nwynik = tips.groupby(\"day\", observed=True)[\"tip\"].agg([\"count\", \"mean\", \"max\"]).round(2)\nprint(wynik)\n",
  "wynik": "      count  mean    max\nday                     \nFri      19  2.73   4.73\nSat      87  2.99  10.00\nSun      76  3.26   6.50\nThur     62  2.77   6.70\n",
  "kompendium": [
   "grupowanie-wielopoziomowe-groupby"
  ],
  "wykres": false,
  "sytuacja": "<p>Kelner zastanawia się, w który dzień opłaca mu się brać zmianę. Ma 244 rachunki z napiwkami.</p><p>Dla każdego dnia: ile było rachunków, jaki był średni napiwek i jaki najwyższy?</p>",
  "dane": "zbiór <b>tips</b> (<code>sns.load_dataset(\"tips\")</code>; kolumny <code>day</code>, <code>tip</code> — napiwek w $).",
  "odpowiedz": "tabelka: liczba, średnia i maksimum napiwku dla każdego dnia (2 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Najwyższy średni napiwek jest w niedzielę (3.26 $), a rekordowy — 10.00 $ — padł w sobotę, gdy jest najwięcej rachunków (87).",
  "stopnie": {
   "1": "import pandas as pd\nimport seaborn as sns\n\n",
   "2": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\n# TODO: dla każdego dnia policz naraz liczbę, średnią i maksimum napiwku (2 miejsca)\nwynik = ___\n\nprint(wynik)\n",
   "3": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\nwynik = tips.groupby(\"day\", observed=True)[___].agg([ ___ ]).round(2)\nprint(wynik)\n",
   "4": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\n# agg([lista]) = kilka statystyk naraz; observed=True = tylko dni, które są w danych\nwynik = tips.groupby(\"___\", observed=True)[\"tip\"].___([\"count\", \"mean\", \"max\"]).round(2)\nprint(wynik)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas2-05",
  "temat": "pandas2",
  "title": "Oceny opisane słowami",
  "difficulty": "easy",
  "html": "<p>Wychowawczyni przygotowuje podsumowanie dla rodziców: zamiast cyfr chce słów. Ocena 5 i wyżej to „wysoka”, 4 to „dobra”, a niższe to „słaba”. Ma 24 oceny (8 uczniów × 3 przedmioty).</p><p>Ile jest ocen wysokich, dobrych i słabych?</p><p><b>Dane:</b> ramka <code>df_oceny</code> (<code>uczen</code>, <code>przedmiot</code>, <code>ocena</code>, …), gotowa na stronie.</p><p><b>Odpowiedz:</b> liczba ocen w każdej grupie słownej + jedno zdanie wniosku.</p>",
  "starter": "# df_oceny — 8 uczniów × 3 przedmioty (ramka gotowa na stronie)\n\n# TODO: funkcja, która dla jednej oceny zwraca \"wysoka\", \"dobra\" albo \"słaba\"\ndef opis(o):\n    ___\n\n# TODO: kopia ramki + nowa kolumna opis (funkcja użyta na każdej ocenie)\n# TODO: policz oceny w każdej grupie\n",
  "solution": "# df_oceny — 8 uczniów × 3 przedmioty (ramka gotowa na stronie)\n\ndef opis(o):\n    if o >= 5:\n        return \"wysoka\"\n    if o == 4:\n        return \"dobra\"\n    return \"słaba\"\n\ndf = df_oceny.copy()\ndf[\"opis\"] = df[\"ocena\"].apply(opis)\nprint(df[\"opis\"].value_counts())\n",
  "wynik": "opis\nwysoka    14\ndobra      7\nsłaba      3\nName: count, dtype: int64\n",
  "kompendium": [
   "tworzenie-nowych-cech-feature-engineering"
  ],
  "wykres": false,
  "sytuacja": "<p>Wychowawczyni przygotowuje podsumowanie dla rodziców: zamiast cyfr chce słów. Ocena 5 i wyżej to „wysoka”, 4 to „dobra”, a niższe to „słaba”. Ma 24 oceny (8 uczniów × 3 przedmioty).</p><p>Ile jest ocen wysokich, dobrych i słabych?</p>",
  "dane": "ramka <code>df_oceny</code> (<code>uczen</code>, <code>przedmiot</code>, <code>ocena</code>, …), gotowa na stronie.",
  "odpowiedz": "liczba ocen w każdej grupie słownej + jedno zdanie wniosku.",
  "wniosek": "Wysokich ocen jest 14, dobrych 7, a słabych tylko 3 — klasa radzi sobie dobrze.",
  "stopnie": {
   "1": "# df_oceny — 8 uczniów × 3 przedmioty (ramka gotowa na stronie)\n\n",
   "2": "# df_oceny — 8 uczniów × 3 przedmioty (ramka gotowa na stronie)\n\n# TODO: funkcja, która dla jednej oceny zwraca \"wysoka\", \"dobra\" albo \"słaba\"\ndef opis(o):\n    ___\n\n# TODO: kopia ramki + nowa kolumna opis (funkcja użyta na każdej ocenie)\n# TODO: policz oceny w każdej grupie\n",
   "3": "# df_oceny — 8 uczniów × 3 przedmioty (ramka gotowa na stronie)\n\ndef opis(o):\n    if o >= ___:\n        return \"wysoka\"\n    if o == ___:\n        return \"dobra\"\n    return \"słaba\"\n\ndf = df_oceny.copy()\ndf[\"opis\"] = df[\"ocena\"].___(opis)\nprint(df[\"opis\"].___())\n",
   "4": "# df_oceny — 8 uczniów × 3 przedmioty (ramka gotowa na stronie)\n\ndef opis(o):\n    if o >= 5:\n        return \"wysoka\"\n    if o == 4:\n        return \"___\"\n    # tu trafiają wszystkie pozostałe oceny\n    return \"___\"\n\ndf = df_oceny.copy()\n# apply(funkcja) = użyj funkcji na każdej wartości kolumny\ndf[\"opis\"] = df[\"ocena\"].apply(___)\nprint(df[\"opis\"].value_counts())\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas2-06",
  "temat": "pandas2",
  "title": "Klasy biletów zamiast cyferek",
  "difficulty": "easy",
  "html": "<p>W liście pasażerów Titanica klasa biletu to cyfra 1, 2 albo 3. Do prezentacji dla zwiedzających muzeum potrzebujesz słów: „pierwsza”, „druga”, „trzecia”.</p><p>Ilu pasażerów jechało każdą klasą?</p><p><b>Dane:</b> plik <code>titanic.csv</code> (kolumna <code>Pclass</code> — klasa 1–3).</p><p><b>Odpowiedz:</b> liczba pasażerów w każdej klasie (nazwy słowne) + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\n# TODO: nowa kolumna klasa: 1 → \"pierwsza\", 2 → \"druga\", 3 → \"trzecia\"\ndf[\"klasa\"] = ___\n\n# TODO: policz pasażerów w każdej klasie\n",
  "solution": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\ndf[\"klasa\"] = df[\"Pclass\"].map({1: \"pierwsza\", 2: \"druga\", 3: \"trzecia\"})\nprint(df[\"klasa\"].value_counts())\n",
  "wynik": "klasa\ntrzecia     491\npierwsza    216\ndruga       184\nName: count, dtype: int64\n",
  "kompendium": [
   "tworzenie-nowych-cech-feature-engineering"
  ],
  "wykres": false,
  "sytuacja": "<p>W liście pasażerów Titanica klasa biletu to cyfra 1, 2 albo 3. Do prezentacji dla zwiedzających muzeum potrzebujesz słów: „pierwsza”, „druga”, „trzecia”.</p><p>Ilu pasażerów jechało każdą klasą?</p>",
  "dane": "plik <code>titanic.csv</code> (kolumna <code>Pclass</code> — klasa 1–3).",
  "odpowiedz": "liczba pasażerów w każdej klasie (nazwy słowne) + jedno zdanie wniosku.",
  "wniosek": "Najwięcej osób jechało trzecią klasą (491) — więcej niż pierwszą (216) i drugą (184) razem.",
  "stopnie": {
   "1": "import pandas as pd\n\n",
   "2": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\n# TODO: nowa kolumna klasa: 1 → \"pierwsza\", 2 → \"druga\", 3 → \"trzecia\"\ndf[\"klasa\"] = ___\n\n# TODO: policz pasażerów w każdej klasie\n",
   "3": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\ndf[\"klasa\"] = df[\"Pclass\"].map({1: \"pierwsza\", 2: ___, 3: ___})\nprint(df[\"klasa\"].___())\n",
   "4": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\n# map({stara: nowa, …}) zamienia każdą wartość według słownika\ndf[\"klasa\"] = df[\"Pclass\"].___({1: \"pierwsza\", 2: \"druga\", 3: \"___\"})\nprint(df[\"___\"].value_counts())\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas2-07",
  "temat": "pandas2",
  "title": "Zamówienia i miasta klientów",
  "difficulty": "medium",
  "html": "<p>Masz dwie tabele: zamówienia (numer klienta, kwota) i listę klientów (numer klienta, miasto). Chcesz przy każdym zamówieniu zobaczyć miasto. Kłopot: jeden klient z zamówień nie ma wpisu na liście klientów.</p><p>Co się stanie z jego zamówieniem przy zwykłym łączeniu tabel, a co przy łączeniu, które zachowuje wszystkie zamówienia?</p><p><b>Dane:</b> tabele <code>zam</code> i <code>klienci</code> (wspólna kolumna <code>id_klienta</code>) w kodzie startowym.</p><p><b>Odpowiedz:</b> obie złączone tabele i liczba ich wierszy + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\nzam = pd.DataFrame({\"id_klienta\": [1, 2, 1, 3, 4], \"kwota\": [120, 80, 45, 200, 60]})\nklienci = pd.DataFrame({\"id_klienta\": [1, 2, 3], \"miasto\": [\"Gdańsk\", \"Sopot\", \"Gdynia\"]})\n\n# TODO: połącz tabele po id_klienta (zostają tylko pasujące)\nwew = ___\n\n# TODO: połącz tak, by zostały WSZYSTKIE zamówienia\n# TODO: wypisz obie tabele i liczbę wierszy każdej\n",
  "solution": "import pandas as pd\nzam = pd.DataFrame({\"id_klienta\": [1, 2, 1, 3, 4], \"kwota\": [120, 80, 45, 200, 60]})\nklienci = pd.DataFrame({\"id_klienta\": [1, 2, 3], \"miasto\": [\"Gdańsk\", \"Sopot\", \"Gdynia\"]})\n\nwew = pd.merge(zam, klienci, on=\"id_klienta\")\nlewe = pd.merge(zam, klienci, on=\"id_klienta\", how=\"left\")\nprint(wew)\nprint(\"Wierszy:\", len(wew))\nprint(lewe)\nprint(\"Wierszy:\", len(lewe))\n",
  "wynik": "   id_klienta  kwota  miasto\n0           1    120  Gdańsk\n1           2     80   Sopot\n2           1     45  Gdańsk\n3           3    200  Gdynia\nWierszy: 4\n   id_klienta  kwota  miasto\n0           1    120  Gdańsk\n1           2     80   Sopot\n2           1     45  Gdańsk\n3           3    200  Gdynia\n4           4     60     NaN\nWierszy: 5\n",
  "kompendium": [
   "laczenie-i-tabele-przestawne"
  ],
  "wykres": false,
  "sytuacja": "<p>Masz dwie tabele: zamówienia (numer klienta, kwota) i listę klientów (numer klienta, miasto). Chcesz przy każdym zamówieniu zobaczyć miasto. Kłopot: jeden klient z zamówień nie ma wpisu na liście klientów.</p><p>Co się stanie z jego zamówieniem przy zwykłym łączeniu tabel, a co przy łączeniu, które zachowuje wszystkie zamówienia?</p>",
  "dane": "tabele <code>zam</code> i <code>klienci</code> (wspólna kolumna <code>id_klienta</code>) w kodzie startowym.",
  "odpowiedz": "obie złączone tabele i liczba ich wierszy + jedno zdanie wniosku.",
  "wniosek": "Zwykłe złączenie zostawia 4 zamówienia — gubi zamówienie klienta 4, którego nie ma na liście; złączenie „z lewej” zachowuje wszystkie 5, a w miejscu jego miasta jest brak (NaN).",
  "stopnie": {
   "1": "import pandas as pd\nzam = pd.DataFrame({\"id_klienta\": [1, 2, 1, 3, 4], \"kwota\": [120, 80, 45, 200, 60]})\nklienci = pd.DataFrame({\"id_klienta\": [1, 2, 3], \"miasto\": [\"Gdańsk\", \"Sopot\", \"Gdynia\"]})\n\n",
   "2": "import pandas as pd\nzam = pd.DataFrame({\"id_klienta\": [1, 2, 1, 3, 4], \"kwota\": [120, 80, 45, 200, 60]})\nklienci = pd.DataFrame({\"id_klienta\": [1, 2, 3], \"miasto\": [\"Gdańsk\", \"Sopot\", \"Gdynia\"]})\n\n# TODO: połącz tabele po id_klienta (zostają tylko pasujące)\nwew = ___\n\n# TODO: połącz tak, by zostały WSZYSTKIE zamówienia\n# TODO: wypisz obie tabele i liczbę wierszy każdej\n",
   "3": "import pandas as pd\nzam = pd.DataFrame({\"id_klienta\": [1, 2, 1, 3, 4], \"kwota\": [120, 80, 45, 200, 60]})\nklienci = pd.DataFrame({\"id_klienta\": [1, 2, 3], \"miasto\": [\"Gdańsk\", \"Sopot\", \"Gdynia\"]})\n\nwew = pd.merge(zam, klienci, on=___)\nlewe = pd.merge(zam, klienci, on=\"id_klienta\", how=___)\nprint(wew)\nprint(\"Wierszy:\", ___)\nprint(lewe)\nprint(\"Wierszy:\", len(lewe))\n",
   "4": "import pandas as pd\nzam = pd.DataFrame({\"id_klienta\": [1, 2, 1, 3, 4], \"kwota\": [120, 80, 45, 200, 60]})\nklienci = pd.DataFrame({\"id_klienta\": [1, 2, 3], \"miasto\": [\"Gdańsk\", \"Sopot\", \"Gdynia\"]})\n\n# merge(lewa, prawa, on=kolumna) — domyślnie zostają tylko wiersze z parą po obu stronach\nwew = pd.merge(zam, klienci, on=\"id_klienta\")\n# how=\"left\" = zostają wszystkie wiersze z LEWEJ tabeli (zamówienia)\nlewe = pd.merge(zam, klienci, on=\"id_klienta\", how=\"___\")\nprint(wew)\nprint(\"Wierszy:\", len(___))\nprint(lewe)\nprint(\"Wierszy:\", ___(lewe))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas2-08",
  "temat": "pandas2",
  "title": "Ile kosztuje nas śnieg?",
  "difficulty": "medium",
  "html": "<p>Pięcioro znajomych zapisywało czasy dojazdów przy różnej pogodzie: słońce, deszcz, śnieg. Chcą zobaczyć w jednej tabelce: osoba (wiersze) × pogoda (kolumny) → średni czas dojazdu.</p><p>O ile średnio dłużej jedzie się w śniegu niż w słońcu?</p><p><b>Dane:</b> ramka <code>df_dojazdy</code> (<code>osoba</code>, <code>pogoda</code>, <code>czas_min</code>, …), gotowa na stronie.</p><p><b>Odpowiedz:</b> tabela osoba × pogoda ze średnim czasem (1 miejsce) i średnia różnica śnieg − słońce + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\n# df_dojazdy — 20 przejazdów (ramka gotowa na stronie)\n\n# TODO: tabela: wiersze = osoba, kolumny = pogoda, w środku średni czas_min\nt = ___\n\n# TODO: wypisz tabelę (1 miejsce) i średnią różnicę śnieg − słońce\n",
  "solution": "import pandas as pd\n# df_dojazdy — 20 przejazdów (ramka gotowa na stronie)\n\nt = pd.pivot_table(df_dojazdy, index=\"osoba\", columns=\"pogoda\", values=\"czas_min\", aggfunc=\"mean\")\nprint(t.round(1))\nprint(f\"Śnieg vs słońce: +{(t['śnieg'] - t['słońce']).mean():.1f} min\")\n",
  "wynik": "pogoda  deszcz  słońce  śnieg\nosoba                        \nIga        8.0    11.5   25.0\nKuba      35.0    29.5   44.0\nMarek     27.0    27.0   35.0\nOla       16.0    15.5   27.0\nZosia     16.0    16.5   21.0\nŚnieg vs słońce: +10.4 min\n",
  "kompendium": [
   "laczenie-i-tabele-przestawne"
  ],
  "wykres": false,
  "sytuacja": "<p>Pięcioro znajomych zapisywało czasy dojazdów przy różnej pogodzie: słońce, deszcz, śnieg. Chcą zobaczyć w jednej tabelce: osoba (wiersze) × pogoda (kolumny) → średni czas dojazdu.</p><p>O ile średnio dłużej jedzie się w śniegu niż w słońcu?</p>",
  "dane": "ramka <code>df_dojazdy</code> (<code>osoba</code>, <code>pogoda</code>, <code>czas_min</code>, …), gotowa na stronie.",
  "odpowiedz": "tabela osoba × pogoda ze średnim czasem (1 miejsce) i średnia różnica śnieg − słońce + jedno zdanie wniosku.",
  "wniosek": "Śnieg wydłuża dojazd średnio o 10.4 min względem słońca; najmocniej odczuwa to Iga (z 11.5 do 25.0 min).",
  "stopnie": {
   "1": "import pandas as pd\n# df_dojazdy — 20 przejazdów (ramka gotowa na stronie)\n\n",
   "2": "import pandas as pd\n# df_dojazdy — 20 przejazdów (ramka gotowa na stronie)\n\n# TODO: tabela: wiersze = osoba, kolumny = pogoda, w środku średni czas_min\nt = ___\n\n# TODO: wypisz tabelę (1 miejsce) i średnią różnicę śnieg − słońce\n",
   "3": "import pandas as pd\n# df_dojazdy — 20 przejazdów (ramka gotowa na stronie)\n\nt = pd.pivot_table(df_dojazdy, index=___, columns=___, values=\"czas_min\", aggfunc=___)\nprint(t.round(1))\nprint(f\"Śnieg vs słońce: +{(t['śnieg'] - t[___]).mean():.1f} min\")\n",
   "4": "import pandas as pd\n# df_dojazdy — 20 przejazdów (ramka gotowa na stronie)\n\n# pivot_table: index = co w wierszach, columns = co w kolumnach, values = co liczymy, aggfunc = jak\nt = pd.pivot_table(df_dojazdy, index=\"osoba\", columns=\"___\", values=\"czas_min\", aggfunc=\"mean\")\nprint(t.round(___))\n# różnica dwóch kolumn dla każdej osoby, potem średnia tych różnic\nprint(f\"Śnieg vs słońce: +{(t['śnieg'] - t['słońce']).___():.1f} min\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas2-09",
  "temat": "pandas2",
  "title": "Czy weekend sprzedaje lepiej?",
  "difficulty": "medium",
  "html": "<p>Właścicielka sklepu jest przekonana, że w weekend utarg jest wyraźnie wyższy, i chce dać wtedy więcej osób na kasę. W dzienniku data jest jednak zapisana jako zwykły tekst.</p><p>Jaka jest średnia sprzedaż w dni robocze, a jaka w weekend?</p><p><b>Dane:</b> ramka <code>df_sklep</code> (<code>data</code> jako tekst, <code>sprzedaz_zl</code>, …), gotowa na stronie.</p><p><b>Odpowiedz:</b> średnia sprzedaż dla dni roboczych (False) i weekendu (True), w pełnych zł + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\n# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\ndf = df_sklep.copy()\n# TODO: zamień tekst w kolumnie data na prawdziwe daty\ndf[\"data\"] = ___\n\n# TODO: numer dnia tygodnia (0 = poniedziałek) i kolumna weekend (sobota, niedziela)\n# TODO: średnia sprzedaż osobno dla weekendu i dni roboczych\n",
  "solution": "import pandas as pd\n# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\ndf = df_sklep.copy()\ndf[\"data\"] = pd.to_datetime(df[\"data\"])\ndf[\"dzien_tyg\"] = df[\"data\"].dt.day_of_week\ndf[\"weekend\"] = df[\"dzien_tyg\"] >= 5\nprint(df.groupby(\"weekend\")[\"sprzedaz_zl\"].mean().round(0))\n",
  "wynik": "weekend\nFalse    4316.0\nTrue     4239.0\nName: sprzedaz_zl, dtype: float64\n",
  "kompendium": [
   "lex-pd-k-dt"
  ],
  "wykres": false,
  "sytuacja": "<p>Właścicielka sklepu jest przekonana, że w weekend utarg jest wyraźnie wyższy, i chce dać wtedy więcej osób na kasę. W dzienniku data jest jednak zapisana jako zwykły tekst.</p><p>Jaka jest średnia sprzedaż w dni robocze, a jaka w weekend?</p>",
  "dane": "ramka <code>df_sklep</code> (<code>data</code> jako tekst, <code>sprzedaz_zl</code>, …), gotowa na stronie.",
  "odpowiedz": "średnia sprzedaż dla dni roboczych (False) i weekendu (True), w pełnych zł + jedno zdanie wniosku.",
  "wniosek": "W weekend sklep sprzedaje średnio 4239.0 zł, w dni robocze 4316.0 zł — prawie tyle samo, więc przekonanie o lepszym weekendzie się nie potwierdza.",
  "stopnie": {
   "1": "import pandas as pd\n# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\n",
   "2": "import pandas as pd\n# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\ndf = df_sklep.copy()\n# TODO: zamień tekst w kolumnie data na prawdziwe daty\ndf[\"data\"] = ___\n\n# TODO: numer dnia tygodnia (0 = poniedziałek) i kolumna weekend (sobota, niedziela)\n# TODO: średnia sprzedaż osobno dla weekendu i dni roboczych\n",
   "3": "import pandas as pd\n# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\ndf = df_sklep.copy()\ndf[\"data\"] = pd.___(df[\"data\"])\ndf[\"dzien_tyg\"] = df[\"data\"].dt.___\ndf[\"weekend\"] = df[\"dzien_tyg\"] >= ___\nprint(df.groupby(___)[\"sprzedaz_zl\"].mean().round(0))\n",
   "4": "import pandas as pd\n# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\ndf = df_sklep.copy()\n# to_datetime zamienia tekst na datę\ndf[\"data\"] = pd.to_datetime(df[\"data\"])\n# .dt = części daty; day_of_week: 0 = poniedziałek … 6 = niedziela (stara nazwa dayofweek znika w pandas 3)\ndf[\"dzien_tyg\"] = df[\"data\"].dt.day_of_week\n# sobota = 5, niedziela = 6\ndf[\"weekend\"] = df[\"dzien_tyg\"] >= ___\nprint(df.groupby(\"weekend\")[\"___\"].mean().round(0))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas2-10",
  "temat": "pandas2",
  "title": "Kiedy goście są najhojniejsi?",
  "difficulty": "medium",
  "html": "<p>Kelner chce wiedzieć, kiedy goście zostawiają największy napiwek <b>w procentach rachunku</b> — osobno dla każdego dnia i pory (lunch, kolacja).</p><p>W który dzień i o jakiej porze procent napiwku jest najwyższy?</p><p><b>Dane:</b> zbiór <b>tips</b> (<code>day</code>, <code>time</code>, <code>tip</code>, <code>total_bill</code>).</p><p><b>Odpowiedz:</b> średni procent napiwku dla każdej pary dzień + pora (1 miejsce) i najwyższa wartość + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\n# TODO: nowa kolumna proc = napiwek / rachunek × 100\ntips[\"proc\"] = ___\n\n# TODO: średni proc dla każdej pary (dzień, pora) — 1 miejsce\n# TODO: wypisz wynik i najwyższą wartość\n",
  "solution": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\ntips[\"proc\"] = tips[\"tip\"] / tips[\"total_bill\"] * 100\ng = tips.groupby([\"day\", \"time\"], observed=True)[\"proc\"].mean().round(1)\nprint(g)\nprint(\"Najwyżej:\", g.max())\n",
  "wynik": "day   time  \nFri   Dinner    15.9\n      Lunch     18.9\nSat   Dinner    15.3\nSun   Dinner    16.7\nThur  Dinner    16.0\n      Lunch     16.1\nName: proc, dtype: float64\nNajwyżej: 18.9\n",
  "kompendium": [
   "grupowanie-wielopoziomowe-groupby"
  ],
  "wykres": false,
  "sytuacja": "<p>Kelner chce wiedzieć, kiedy goście zostawiają największy napiwek <b>w procentach rachunku</b> — osobno dla każdego dnia i pory (lunch, kolacja).</p><p>W który dzień i o jakiej porze procent napiwku jest najwyższy?</p>",
  "dane": "zbiór <b>tips</b> (<code>day</code>, <code>time</code>, <code>tip</code>, <code>total_bill</code>).",
  "odpowiedz": "średni procent napiwku dla każdej pary dzień + pora (1 miejsce) i najwyższa wartość + jedno zdanie wniosku.",
  "wniosek": "Najwyższy średni procent ma piątkowy lunch (18.9% rachunku), ale to tylko siedem rachunków — za mało na pewny wniosek; najmniej zostawia się w sobotę wieczorem (15.3%).",
  "stopnie": {
   "1": "import pandas as pd\nimport seaborn as sns\n\n",
   "2": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\n# TODO: nowa kolumna proc = napiwek / rachunek × 100\ntips[\"proc\"] = ___\n\n# TODO: średni proc dla każdej pary (dzień, pora) — 1 miejsce\n# TODO: wypisz wynik i najwyższą wartość\n",
   "3": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\ntips[\"proc\"] = tips[\"tip\"] / tips[___] * 100\ng = tips.groupby([ ___ ], observed=True)[\"proc\"].mean().round(1)\nprint(g)\nprint(\"Najwyżej:\", g.___())\n",
   "4": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\ntips[\"proc\"] = tips[\"tip\"] / tips[\"total_bill\"] * ___\n# groupby([dwie kolumny]) = grupy z każdej pary wartości\ng = tips.groupby([\"day\", \"___\"], observed=True)[\"proc\"].mean().round(1)\nprint(g)\nprint(\"Najwyżej:\", g.___())\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas2-11",
  "temat": "pandas2",
  "title": "Utarg dzień do dnia",
  "difficulty": "medium",
  "html": "<p>Właścicielka sklepu chce widzieć przy każdym dniu, o ile złotych i o ile procent utarg zmienił się względem dnia poprzedniego. Na początek wystarczy jej 5 pierwszych dni.</p><p>Kiedy był największy skok w górę?</p><p><b>Dane:</b> ramka <code>df_sklep</code> (<code>data</code>, <code>sprzedaz_zl</code>, …), gotowa na stronie.</p><p><b>Odpowiedz:</b> 5 pierwszych dni: data, sprzedaż, zmiana w zł i w % (1 miejsce) + jedno zdanie wniosku.</p>",
  "starter": "# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\ndf = df_sklep.copy()\n# TODO: zmiana w zł względem poprzedniego dnia\ndf[\"zmiana\"] = ___\n\n# TODO: zmiana w % względem poprzedniego dnia (1 miejsce)\n# TODO: wypisz 5 pierwszych wierszy (data, sprzedaz_zl, zmiana, zmiana_proc)\n",
  "solution": "# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\ndf = df_sklep.copy()\ndf[\"zmiana\"] = df[\"sprzedaz_zl\"].diff()\ndf[\"zmiana_proc\"] = (df[\"sprzedaz_zl\"].pct_change() * 100).round(1)\nprint(df[[\"data\", \"sprzedaz_zl\", \"zmiana\", \"zmiana_proc\"]].head())\n",
  "wynik": "         data  sprzedaz_zl  zmiana  zmiana_proc\n0  2026-03-02         3851     NaN          NaN\n1  2026-03-03         3810   -41.0         -1.1\n2  2026-03-04         4555   745.0         19.6\n3  2026-03-05         4439  -116.0         -2.5\n4  2026-03-06         5020   581.0         13.1\n",
  "kompendium": [
   "lex-pd-k-czas"
  ],
  "wykres": false,
  "sytuacja": "<p>Właścicielka sklepu chce widzieć przy każdym dniu, o ile złotych i o ile procent utarg zmienił się względem dnia poprzedniego. Na początek wystarczy jej 5 pierwszych dni.</p><p>Kiedy był największy skok w górę?</p>",
  "dane": "ramka <code>df_sklep</code> (<code>data</code>, <code>sprzedaz_zl</code>, …), gotowa na stronie.",
  "odpowiedz": "5 pierwszych dni: data, sprzedaż, zmiana w zł i w % (1 miejsce) + jedno zdanie wniosku.",
  "wniosek": "Największy skok był trzeciego dnia: +745.0 zł, czyli o 19.6% więcej niż dzień wcześniej; drugiego dnia utarg lekko spadł (-41.0 zł, -1.1%).",
  "stopnie": {
   "1": "# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\n",
   "2": "# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\ndf = df_sklep.copy()\n# TODO: zmiana w zł względem poprzedniego dnia\ndf[\"zmiana\"] = ___\n\n# TODO: zmiana w % względem poprzedniego dnia (1 miejsce)\n# TODO: wypisz 5 pierwszych wierszy (data, sprzedaz_zl, zmiana, zmiana_proc)\n",
   "3": "# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\ndf = df_sklep.copy()\ndf[\"zmiana\"] = df[\"sprzedaz_zl\"].___()\ndf[\"zmiana_proc\"] = (df[\"sprzedaz_zl\"].___() * 100).round(1)\nprint(df[[\"data\", \"sprzedaz_zl\", \"zmiana\", \"zmiana_proc\"]].___())\n",
   "4": "# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\ndf = df_sklep.copy()\n# diff() = wartość minus wartość z poprzedniego wiersza (pierwszy wiersz: brak)\ndf[\"zmiana\"] = df[\"sprzedaz_zl\"].diff()\n# pct_change() = zmiana jako część poprzedniej wartości (× 100 → procenty)\ndf[\"zmiana_proc\"] = (df[\"sprzedaz_zl\"].___() * ___).round(1)\n# head() bez liczby = 5 pierwszych wierszy\nprint(df[[\"data\", \"sprzedaz_zl\", \"zmiana\", \"___\"]].head())\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas2-12",
  "temat": "pandas2",
  "title": "Najlepsi z każdego przedmiotu",
  "difficulty": "medium",
  "html": "<p>Szkoła wręcza dyplomy najlepszym uczniom z każdego przedmiotu. Jeśli kilka osób ma tę samą najwyższą ocenę — dyplom dostaje każda z nich.</p><p>Kto dostanie dyplom z którego przedmiotu?</p><p><b>Dane:</b> ramka <code>df_oceny</code> (<code>uczen</code>, <code>przedmiot</code>, <code>ocena</code>, …), gotowa na stronie.</p><p><b>Odpowiedz:</b> lista: przedmiot, uczeń, ocena — tylko osoby z pierwszego miejsca, uporządkowane po przedmiocie + jedno zdanie wniosku.</p>",
  "starter": "# df_oceny — 8 uczniów × 3 przedmioty (ramka gotowa na stronie)\n\ndf = df_oceny.copy()\n# TODO: miejsce w rankingu osobno w każdym przedmiocie (najwyższa ocena = 1, remis = to samo miejsce)\ndf[\"miejsce\"] = ___\n\n# TODO: zostaw osoby z miejscem 1, uporządkuj po przedmiocie i uczniu\n# TODO: wypisz przedmiot, ucznia i ocenę\n",
  "solution": "# df_oceny — 8 uczniów × 3 przedmioty (ramka gotowa na stronie)\n\ndf = df_oceny.copy()\ndf[\"miejsce\"] = df.groupby(\"przedmiot\")[\"ocena\"].rank(ascending=False, method=\"min\")\nnajlepsi = df[df[\"miejsce\"] == 1].sort_values([\"przedmiot\", \"uczen\"])\nprint(najlepsi[[\"przedmiot\", \"uczen\", \"ocena\"]])\n",
  "wynik": "     przedmiot   uczen  ocena\n2     biologia    Ania      5\n5     biologia  Bartek      5\n8     biologia  Celina      5\n11    biologia   Dawid      5\n17    biologia   Filip      5\n6   matematyka  Celina      6\n1       polski    Ania      5\n4       polski  Bartek      5\n7       polski  Celina      5\n13      polski     Ewa      5\n16      polski   Filip      5\n",
  "kompendium": [
   "lex-pd-k-sort",
   "grupowanie-wielopoziomowe-groupby"
  ],
  "wykres": false,
  "sytuacja": "<p>Szkoła wręcza dyplomy najlepszym uczniom z każdego przedmiotu. Jeśli kilka osób ma tę samą najwyższą ocenę — dyplom dostaje każda z nich.</p><p>Kto dostanie dyplom z którego przedmiotu?</p>",
  "dane": "ramka <code>df_oceny</code> (<code>uczen</code>, <code>przedmiot</code>, <code>ocena</code>, …), gotowa na stronie.",
  "odpowiedz": "lista: przedmiot, uczeń, ocena — tylko osoby z pierwszego miejsca, uporządkowane po przedmiocie + jedno zdanie wniosku.",
  "wymagaj": "wiersze",
  "wniosek": "Z matematyki dyplom dostaje tylko Celina (ocena 6); z biologii i polskiego po pięcioro uczniów ma ocenę 5 i wszyscy dzielą pierwsze miejsce.",
  "stopnie": {
   "1": "# df_oceny — 8 uczniów × 3 przedmioty (ramka gotowa na stronie)\n\n",
   "2": "# df_oceny — 8 uczniów × 3 przedmioty (ramka gotowa na stronie)\n\ndf = df_oceny.copy()\n# TODO: miejsce w rankingu osobno w każdym przedmiocie (najwyższa ocena = 1, remis = to samo miejsce)\ndf[\"miejsce\"] = ___\n\n# TODO: zostaw osoby z miejscem 1, uporządkuj po przedmiocie i uczniu\n# TODO: wypisz przedmiot, ucznia i ocenę\n",
   "3": "# df_oceny — 8 uczniów × 3 przedmioty (ramka gotowa na stronie)\n\ndf = df_oceny.copy()\ndf[\"miejsce\"] = df.groupby(\"przedmiot\")[\"ocena\"].rank(ascending=___, method=___)\nnajlepsi = df[df[\"miejsce\"] == ___].sort_values([\"przedmiot\", \"uczen\"])\nprint(najlepsi[[\"przedmiot\", \"uczen\", \"ocena\"]])\n",
   "4": "# df_oceny — 8 uczniów × 3 przedmioty (ramka gotowa na stronie)\n\ndf = df_oceny.copy()\n# rank(ascending=False) = najwyższa ocena dostaje 1; method=\"min\" = przy remisie wszyscy dostają to samo miejsce\ndf[\"miejsce\"] = df.groupby(\"___\")[\"ocena\"].rank(ascending=False, method=\"min\")\nnajlepsi = df[df[\"miejsce\"] == 1].___([\"przedmiot\", \"uczen\"])\nprint(najlepsi[[\"przedmiot\", \"uczen\", \"___\"]])\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas2-13",
  "temat": "pandas2",
  "title": "Który gatunek gier rządzi rynkiem?",
  "difficulty": "medium",
  "html": "<p>Piszesz artykuł o grach wideo. Masz dane o sprzedaży prawie 6 tys. gier i chcesz pokazać, jaką część całej sprzedaży (w procentach) zgarnia każdy gatunek.</p><p>Które 5 gatunków ma największy udział?</p><p><b>Dane:</b> plik <code>game-sales.csv</code> (<code>Genre</code> — gatunek, <code>Global_Sales</code> — sprzedaż w mln sztuk).</p><p><b>Odpowiedz:</b> 5 gatunków z największym udziałem w % (1 miejsce) + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\n\ndf = pd.read_csv(\"game-sales.csv\")\n# TODO: suma sprzedaży każdego gatunku\nsuma = ___\n\n# TODO: udział każdego gatunku w % (suma gatunku / suma wszystkiego × 100), 1 miejsce\n# TODO: wypisz 5 największych udziałów\n",
  "solution": "import pandas as pd\n\ndf = pd.read_csv(\"game-sales.csv\")\nsuma = df.groupby(\"Genre\")[\"Global_Sales\"].sum()\nudzial = (suma / suma.sum() * 100).round(1)\nprint(udzial.sort_values(ascending=False).head(5))\n",
  "wynik": "Genre\nAction          20.3\nSports          16.4\nShooter         12.0\nRole-Playing    10.4\nMisc             8.5\nName: Global_Sales, dtype: float64\n",
  "kompendium": [
   "grupowanie-wielopoziomowe-groupby"
  ],
  "wykres": false,
  "sytuacja": "<p>Piszesz artykuł o grach wideo. Masz dane o sprzedaży prawie 6 tys. gier i chcesz pokazać, jaką część całej sprzedaży (w procentach) zgarnia każdy gatunek.</p><p>Które 5 gatunków ma największy udział?</p>",
  "dane": "plik <code>game-sales.csv</code> (<code>Genre</code> — gatunek, <code>Global_Sales</code> — sprzedaż w mln sztuk).",
  "odpowiedz": "5 gatunków z największym udziałem w % (1 miejsce) + jedno zdanie wniosku.",
  "wniosek": "Gry akcji to 20.3% całej sprzedaży, a sportowe 16.4% — te dwa gatunki to razem ponad jedna trzecia rynku.",
  "stopnie": {
   "1": "import pandas as pd\n\n",
   "2": "import pandas as pd\n\ndf = pd.read_csv(\"game-sales.csv\")\n# TODO: suma sprzedaży każdego gatunku\nsuma = ___\n\n# TODO: udział każdego gatunku w % (suma gatunku / suma wszystkiego × 100), 1 miejsce\n# TODO: wypisz 5 największych udziałów\n",
   "3": "import pandas as pd\n\ndf = pd.read_csv(\"game-sales.csv\")\nsuma = df.groupby(___)[\"Global_Sales\"].sum()\nudzial = (suma / suma.___() * 100).round(1)\nprint(udzial.sort_values(ascending=___).head(5))\n",
   "4": "import pandas as pd\n\ndf = pd.read_csv(\"game-sales.csv\")\nsuma = df.groupby(\"Genre\")[\"___\"].sum()\n# suma.sum() = sprzedaż wszystkich gatunków razem\nudzial = (suma / suma.sum() * ___).round(1)\n# od największego, 5 pierwszych\nprint(udzial.sort_values(ascending=False).___(5))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas2-14",
  "temat": "pandas2",
  "title": "Dwa tygodnie w jednej tabeli",
  "difficulty": "medium",
  "html": "<p>Piekarnia zapisuje sprzedaż w osobnej tabeli co tydzień. Teraz chcesz mieć oba tygodnie w jednej tabeli — tak, żeby przy każdym wierszu było widać, z którego jest tygodnia — i policzyć, ile sprzedało się każdego produktu łącznie.</p><p><b>Dane:</b> tabele <code>t1</code> i <code>t2</code> (<code>produkt</code>, <code>szt</code>) w kodzie startowym.</p><p><b>Odpowiedz:</b> sklejona tabela z kolumną <code>tydzien</code> i suma sztuk każdego produktu + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\nt1 = pd.DataFrame({\"produkt\": [\"chleb\", \"mleko\"], \"szt\": [40, 25]})\nt2 = pd.DataFrame({\"produkt\": [\"chleb\", \"mleko\", \"ser\"], \"szt\": [35, 30, 8]})\n\n# TODO: dopisz do każdej tabeli kolumnę tydzien (1 i 2)\nt1[\"tydzien\"] = ___\n\n# TODO: sklej tabele jedna pod drugą (numeracja wierszy od nowa)\n# TODO: wypisz sklejoną tabelę i sumę sztuk na produkt\n",
  "solution": "import pandas as pd\nt1 = pd.DataFrame({\"produkt\": [\"chleb\", \"mleko\"], \"szt\": [40, 25]})\nt2 = pd.DataFrame({\"produkt\": [\"chleb\", \"mleko\", \"ser\"], \"szt\": [35, 30, 8]})\n\nt1[\"tydzien\"] = 1\nt2[\"tydzien\"] = 2\nrazem = pd.concat([t1, t2], ignore_index=True)\nprint(razem)\nprint(razem.groupby(\"produkt\")[\"szt\"].sum())\n",
  "wynik": "  produkt  szt  tydzien\n0   chleb   40        1\n1   mleko   25        1\n2   chleb   35        2\n3   mleko   30        2\n4     ser    8        2\nprodukt\nchleb    75\nmleko    55\nser       8\nName: szt, dtype: int64\n",
  "kompendium": [
   "laczenie-i-tabele-przestawne"
  ],
  "wykres": false,
  "sytuacja": "<p>Piekarnia zapisuje sprzedaż w osobnej tabeli co tydzień. Teraz chcesz mieć oba tygodnie w jednej tabeli — tak, żeby przy każdym wierszu było widać, z którego jest tygodnia — i policzyć, ile sprzedało się każdego produktu łącznie.</p>",
  "dane": "tabele <code>t1</code> i <code>t2</code> (<code>produkt</code>, <code>szt</code>) w kodzie startowym.",
  "odpowiedz": "sklejona tabela z kolumną <code>tydzien</code> i suma sztuk każdego produktu + jedno zdanie wniosku.",
  "wniosek": "Przez dwa tygodnie sprzedało się 75 chlebów i 55 mlek; ser pojawił się dopiero w drugim tygodniu (8 szt.).",
  "stopnie": {
   "1": "import pandas as pd\nt1 = pd.DataFrame({\"produkt\": [\"chleb\", \"mleko\"], \"szt\": [40, 25]})\nt2 = pd.DataFrame({\"produkt\": [\"chleb\", \"mleko\", \"ser\"], \"szt\": [35, 30, 8]})\n\n",
   "2": "import pandas as pd\nt1 = pd.DataFrame({\"produkt\": [\"chleb\", \"mleko\"], \"szt\": [40, 25]})\nt2 = pd.DataFrame({\"produkt\": [\"chleb\", \"mleko\", \"ser\"], \"szt\": [35, 30, 8]})\n\n# TODO: dopisz do każdej tabeli kolumnę tydzien (1 i 2)\nt1[\"tydzien\"] = ___\n\n# TODO: sklej tabele jedna pod drugą (numeracja wierszy od nowa)\n# TODO: wypisz sklejoną tabelę i sumę sztuk na produkt\n",
   "3": "import pandas as pd\nt1 = pd.DataFrame({\"produkt\": [\"chleb\", \"mleko\"], \"szt\": [40, 25]})\nt2 = pd.DataFrame({\"produkt\": [\"chleb\", \"mleko\", \"ser\"], \"szt\": [35, 30, 8]})\n\nt1[\"tydzien\"] = 1\nt2[\"tydzien\"] = ___\nrazem = pd.concat([ ___ ], ignore_index=___)\nprint(razem)\nprint(razem.groupby(\"produkt\")[\"szt\"].___())\n",
   "4": "import pandas as pd\nt1 = pd.DataFrame({\"produkt\": [\"chleb\", \"mleko\"], \"szt\": [40, 25]})\nt2 = pd.DataFrame({\"produkt\": [\"chleb\", \"mleko\", \"ser\"], \"szt\": [35, 30, 8]})\n\nt1[\"tydzien\"] = 1\nt2[\"tydzien\"] = 2\n# concat([tabele]) skleja jedna pod drugą; ignore_index=True = numery wierszy 0, 1, 2… od nowa\nrazem = pd.___([t1, t2], ignore_index=True)\nprint(razem)\nprint(razem.groupby(\"___\")[\"szt\"].sum())\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas2-15",
  "temat": "pandas2",
  "title": "Linie lotnicze: prawdziwy trend bez wakacji",
  "difficulty": "hard",
  "html": "<p>Linia lotnicza ma liczbę pasażerów z każdego miesiąca w latach 1949–1960. Latem zawsze jest szczyt, zimą dołek — przez to trudno zobaczyć, czy firma rośnie. Analityk proponuje średnią z ostatnich 12 miesięcy, która „wygładza” wakacje.</p><p>Jak wygląda ta średnia na końcu danych i w którym roku przybyło najwięcej pasażerów względem poprzedniego?</p><p><b>Dane:</b> zbiór <b>flights</b> (<code>sns.load_dataset(\"flights\")</code>; <code>year</code>, <code>month</code>, <code>passengers</code> — w tysiącach).</p><p><b>Odpowiedz:</b> 3 ostatnie miesiące ze średnią z 12 miesięcy (1 miejsce) i rok największego przyrostu + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\nimport seaborn as sns\n\nfl = sns.load_dataset(\"flights\")\n# TODO: średnia z ostatnich 12 miesięcy (okno przesuwane co miesiąc), 1 miejsce\nfl[\"srednia_12\"] = ___\n\n# TODO: wypisz 3 ostatnie wiersze (rok, miesiąc, pasażerowie, średnia)\n# TODO: suma pasażerów w każdym roku → rok z największym przyrostem\n",
  "solution": "import pandas as pd\nimport seaborn as sns\n\nfl = sns.load_dataset(\"flights\")\nfl[\"srednia_12\"] = fl[\"passengers\"].rolling(12).mean().round(1)\nprint(fl[[\"year\", \"month\", \"passengers\", \"srednia_12\"]].tail(3))\nroczne = fl.groupby(\"year\")[\"passengers\"].sum()\nprint(\"Największy wzrost w roku:\", roczne.diff().idxmax())\n",
  "wynik": "     year month  passengers  srednia_12\n141  1960   Oct         461       471.6\n142  1960   Nov         390       473.9\n143  1960   Dec         432       476.2\nNajwiększy wzrost w roku: 1960\n",
  "kompendium": [
   "lex-pd-k-czas",
   "pojecie-srednia-ruchoma"
  ],
  "wykres": false,
  "sytuacja": "<p>Linia lotnicza ma liczbę pasażerów z każdego miesiąca w latach 1949–1960. Latem zawsze jest szczyt, zimą dołek — przez to trudno zobaczyć, czy firma rośnie. Analityk proponuje średnią z ostatnich 12 miesięcy, która „wygładza” wakacje.</p><p>Jak wygląda ta średnia na końcu danych i w którym roku przybyło najwięcej pasażerów względem poprzedniego?</p>",
  "dane": "zbiór <b>flights</b> (<code>sns.load_dataset(\"flights\")</code>; <code>year</code>, <code>month</code>, <code>passengers</code> — w tysiącach).",
  "odpowiedz": "3 ostatnie miesiące ze średnią z 12 miesięcy (1 miejsce) i rok największego przyrostu + jedno zdanie wniosku.",
  "wniosek": "Na końcu 1960 roku średnia z 12 miesięcy wciąż rosła (od 471.6 do 476.2 tys.), a największy roczny przyrost pasażerów był właśnie w 1960 — firma rośnie coraz szybciej.",
  "stopnie": {
   "1": "import pandas as pd\nimport seaborn as sns\n\n",
   "2": "import pandas as pd\nimport seaborn as sns\n\nfl = sns.load_dataset(\"flights\")\n# TODO: średnia z ostatnich 12 miesięcy (okno przesuwane co miesiąc), 1 miejsce\nfl[\"srednia_12\"] = ___\n\n# TODO: wypisz 3 ostatnie wiersze (rok, miesiąc, pasażerowie, średnia)\n# TODO: suma pasażerów w każdym roku → rok z największym przyrostem\n",
   "3": "import pandas as pd\nimport seaborn as sns\n\nfl = sns.load_dataset(\"flights\")\nfl[\"srednia_12\"] = fl[\"passengers\"].rolling(___).mean().round(1)\nprint(fl[[\"year\", \"month\", \"passengers\", \"srednia_12\"]].___(3))\nroczne = fl.groupby(___)[\"passengers\"].sum()\nprint(\"Największy wzrost w roku:\", roczne.diff().___())\n",
   "4": "import pandas as pd\nimport seaborn as sns\n\nfl = sns.load_dataset(\"flights\")\n# rolling(12).mean() = średnia z bieżącego i 11 poprzednich miesięcy\nfl[\"srednia_12\"] = fl[\"passengers\"].___(12).mean().round(1)\n# tail(n) = n ostatnich wierszy\nprint(fl[[\"year\", \"month\", \"passengers\", \"srednia_12\"]].tail(___))\nroczne = fl.groupby(\"year\")[\"passengers\"].sum()\n# diff() = przyrost względem poprzedniego roku; idxmax() = ETYKIETA (rok) największej wartości\nprint(\"Największy wzrost w roku:\", roczne.___().idxmax())\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas2-16",
  "temat": "pandas2",
  "title": "Kto wydał najwięcej w sklepiku?",
  "difficulty": "hard",
  "html": "<p>Sklepik internetowy trzyma dane w trzech tabelach: zamówienia (kto zamawiał), pozycje (co i ile sztuk w każdym zamówieniu) oraz cennik. Szef pyta, który klient wydał najwięcej.</p><p>Połącz tabele, policz wartość każdej pozycji i podaj łączne wydatki klientów od największych.</p><p><b>Dane:</b> tabele <code>zamowienia</code>, <code>pozycje</code>, <code>ceny</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> łączna wartość zakupów każdego klienta, malejąco (2 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\nzamowienia = pd.DataFrame({\"id_zam\": [1, 2, 3, 4], \"klient\": [\"Ola\", \"Jan\", \"Ola\", \"Ewa\"]})\npozycje = pd.DataFrame({\"id_zam\": [1, 1, 2, 3, 3, 4], \"produkt\": [\"kawa\", \"mleko\", \"kawa\", \"ser\", \"mleko\", \"kawa\"], \"szt\": [2, 1, 1, 1, 3, 4]})\nceny = pd.DataFrame({\"produkt\": [\"kawa\", \"mleko\", \"ser\"], \"cena\": [24.99, 3.49, 11.5]})\n\n# TODO: dołącz ceny do pozycji (wspólna kolumna: produkt)\npoz = ___\n\n# TODO: wartość pozycji = sztuki × cena\n# TODO: dołącz zamówienia (wspólna kolumna: id_zam), żeby wiedzieć, kto kupował\n# TODO: suma wartości na klienta, malejąco, 2 miejsca\n",
  "solution": "import pandas as pd\nzamowienia = pd.DataFrame({\"id_zam\": [1, 2, 3, 4], \"klient\": [\"Ola\", \"Jan\", \"Ola\", \"Ewa\"]})\npozycje = pd.DataFrame({\"id_zam\": [1, 1, 2, 3, 3, 4], \"produkt\": [\"kawa\", \"mleko\", \"kawa\", \"ser\", \"mleko\", \"kawa\"], \"szt\": [2, 1, 1, 1, 3, 4]})\nceny = pd.DataFrame({\"produkt\": [\"kawa\", \"mleko\", \"ser\"], \"cena\": [24.99, 3.49, 11.5]})\n\npoz = pozycje.merge(ceny, on=\"produkt\")\npoz[\"wartosc\"] = poz[\"szt\"] * poz[\"cena\"]\npelne = poz.merge(zamowienia, on=\"id_zam\")\nprint(pelne.groupby(\"klient\")[\"wartosc\"].sum().sort_values(ascending=False).round(2))\n",
  "wynik": "klient\nEwa    99.96\nOla    75.44\nJan    24.99\nName: wartosc, dtype: float64\n",
  "kompendium": [
   "laczenie-i-tabele-przestawne"
  ],
  "wykres": false,
  "sytuacja": "<p>Sklepik internetowy trzyma dane w trzech tabelach: zamówienia (kto zamawiał), pozycje (co i ile sztuk w każdym zamówieniu) oraz cennik. Szef pyta, który klient wydał najwięcej.</p><p>Połącz tabele, policz wartość każdej pozycji i podaj łączne wydatki klientów od największych.</p>",
  "dane": "tabele <code>zamowienia</code>, <code>pozycje</code>, <code>ceny</code> w kodzie startowym.",
  "odpowiedz": "łączna wartość zakupów każdego klienta, malejąco (2 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Najwięcej wydała Ewa (99.96 zł) — w jednym zamówieniu; Ola wydała 75.44 zł, a Jan tylko 24.99 zł.",
  "stopnie": {
   "1": "import pandas as pd\nzamowienia = pd.DataFrame({\"id_zam\": [1, 2, 3, 4], \"klient\": [\"Ola\", \"Jan\", \"Ola\", \"Ewa\"]})\npozycje = pd.DataFrame({\"id_zam\": [1, 1, 2, 3, 3, 4], \"produkt\": [\"kawa\", \"mleko\", \"kawa\", \"ser\", \"mleko\", \"kawa\"], \"szt\": [2, 1, 1, 1, 3, 4]})\nceny = pd.DataFrame({\"produkt\": [\"kawa\", \"mleko\", \"ser\"], \"cena\": [24.99, 3.49, 11.5]})\n\n",
   "2": "import pandas as pd\nzamowienia = pd.DataFrame({\"id_zam\": [1, 2, 3, 4], \"klient\": [\"Ola\", \"Jan\", \"Ola\", \"Ewa\"]})\npozycje = pd.DataFrame({\"id_zam\": [1, 1, 2, 3, 3, 4], \"produkt\": [\"kawa\", \"mleko\", \"kawa\", \"ser\", \"mleko\", \"kawa\"], \"szt\": [2, 1, 1, 1, 3, 4]})\nceny = pd.DataFrame({\"produkt\": [\"kawa\", \"mleko\", \"ser\"], \"cena\": [24.99, 3.49, 11.5]})\n\n# TODO: dołącz ceny do pozycji (wspólna kolumna: produkt)\npoz = ___\n\n# TODO: wartość pozycji = sztuki × cena\n# TODO: dołącz zamówienia (wspólna kolumna: id_zam), żeby wiedzieć, kto kupował\n# TODO: suma wartości na klienta, malejąco, 2 miejsca\n",
   "3": "import pandas as pd\nzamowienia = pd.DataFrame({\"id_zam\": [1, 2, 3, 4], \"klient\": [\"Ola\", \"Jan\", \"Ola\", \"Ewa\"]})\npozycje = pd.DataFrame({\"id_zam\": [1, 1, 2, 3, 3, 4], \"produkt\": [\"kawa\", \"mleko\", \"kawa\", \"ser\", \"mleko\", \"kawa\"], \"szt\": [2, 1, 1, 1, 3, 4]})\nceny = pd.DataFrame({\"produkt\": [\"kawa\", \"mleko\", \"ser\"], \"cena\": [24.99, 3.49, 11.5]})\n\npoz = pozycje.merge(ceny, on=___)\npoz[\"wartosc\"] = poz[\"szt\"] * ___\npelne = poz.merge(zamowienia, on=___)\nprint(pelne.groupby(\"klient\")[\"wartosc\"].sum().sort_values(ascending=___).round(2))\n",
   "4": "import pandas as pd\nzamowienia = pd.DataFrame({\"id_zam\": [1, 2, 3, 4], \"klient\": [\"Ola\", \"Jan\", \"Ola\", \"Ewa\"]})\npozycje = pd.DataFrame({\"id_zam\": [1, 1, 2, 3, 3, 4], \"produkt\": [\"kawa\", \"mleko\", \"kawa\", \"ser\", \"mleko\", \"kawa\"], \"szt\": [2, 1, 1, 1, 3, 4]})\nceny = pd.DataFrame({\"produkt\": [\"kawa\", \"mleko\", \"ser\"], \"cena\": [24.99, 3.49, 11.5]})\n\n# tabela.merge(druga, on=kolumna) = dołącz kolumny drugiej tabeli po wspólnej kolumnie\npoz = pozycje.merge(ceny, on=\"produkt\")\npoz[\"wartosc\"] = poz[\"___\"] * poz[\"cena\"]\npelne = poz.___(zamowienia, on=\"id_zam\")\nprint(pelne.groupby(\"___\")[\"wartosc\"].sum().sort_values(ascending=False).round(2))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas2-17",
  "temat": "pandas2",
  "title": "Pogoda: tabela „długa” i „szeroka”",
  "difficulty": "hard",
  "html": "<p>Chcesz narysować temperatury z 14 dni na jednym wykresie z legendą „min / max”. Biblioteka do wykresów woli dane „długie”: jedna kolumna z liczbą i druga z nazwą pomiaru. Do raportu dla ludzi potrzebujesz z kolei tabeli „szerokiej”: data w wierszu, pomiary obok siebie.</p><p>Przerób tabelę na długą, a potem z powrotem na szeroką. Ile wierszy ma każda i jakie są średnie temperatury?</p><p><b>Dane:</b> ramka <code>df_pogoda</code> (<code>data</code>, <code>temp_min</code>, <code>temp_max</code>, …), gotowa na stronie.</p><p><b>Odpowiedz:</b> rozmiar i 4 pierwsze wiersze tabeli długiej, rozmiar tabeli szerokiej i średnie temperatur (2 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\n# TODO: kolumny data, temp_min, temp_max → tabela długa (kolumny: data, miara, stopnie)\ndl = ___\n\n# TODO: wypisz rozmiar i 4 pierwsze wiersze\n# TODO: z powrotem na szeroką (wiersze = data, kolumny = miara); rozmiar i średnie kolumn\n",
  "solution": "# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\ndl = df_pogoda[[\"data\", \"temp_min\", \"temp_max\"]].melt(id_vars=\"data\", var_name=\"miara\", value_name=\"stopnie\")\nprint(dl.shape)\nprint(dl.head(4))\nsz = dl.pivot(index=\"data\", columns=\"miara\", values=\"stopnie\")\nprint(sz.shape)\nprint(sz.mean().round(2))\n",
  "wynik": "(28, 3)\n         data     miara  stopnie\n0  2026-04-06  temp_min      5.3\n1  2026-04-07  temp_min      5.7\n2  2026-04-08  temp_min      3.9\n3  2026-04-09  temp_min      5.5\n(14, 2)\nmiara\ntemp_max    10.16\ntemp_min     3.31\ndtype: float64\n",
  "kompendium": [
   "laczenie-i-tabele-przestawne"
  ],
  "wykres": false,
  "sytuacja": "<p>Chcesz narysować temperatury z 14 dni na jednym wykresie z legendą „min / max”. Biblioteka do wykresów woli dane „długie”: jedna kolumna z liczbą i druga z nazwą pomiaru. Do raportu dla ludzi potrzebujesz z kolei tabeli „szerokiej”: data w wierszu, pomiary obok siebie.</p><p>Przerób tabelę na długą, a potem z powrotem na szeroką. Ile wierszy ma każda i jakie są średnie temperatury?</p>",
  "dane": "ramka <code>df_pogoda</code> (<code>data</code>, <code>temp_min</code>, <code>temp_max</code>, …), gotowa na stronie.",
  "odpowiedz": "rozmiar i 4 pierwsze wiersze tabeli długiej, rozmiar tabeli szerokiej i średnie temperatur (2 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Długa tabela ma 28 wierszy (każdy dzień dwa razy), szeroka wraca do 14 wierszy i 2 kolumn; średnio maksymalna temperatura to 10.16, a minimalna 3.31 stopnia.",
  "stopnie": {
   "1": "# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\n",
   "2": "# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\n# TODO: kolumny data, temp_min, temp_max → tabela długa (kolumny: data, miara, stopnie)\ndl = ___\n\n# TODO: wypisz rozmiar i 4 pierwsze wiersze\n# TODO: z powrotem na szeroką (wiersze = data, kolumny = miara); rozmiar i średnie kolumn\n",
   "3": "# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\ndl = df_pogoda[[\"data\", \"temp_min\", \"temp_max\"]].melt(id_vars=___, var_name=\"miara\", value_name=\"stopnie\")\nprint(dl.shape)\nprint(dl.head(___))\nsz = dl.pivot(index=___, columns=___, values=\"stopnie\")\nprint(sz.shape)\nprint(sz.mean().round(2))\n",
   "4": "# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\n# melt: id_vars = kolumna, która zostaje; reszta „spływa” do dwóch kolumn: nazwa (var_name) i liczba (value_name)\ndl = df_pogoda[[\"data\", \"temp_min\", \"temp_max\"]].___(id_vars=\"data\", var_name=\"miara\", value_name=\"stopnie\")\nprint(dl.shape)\nprint(dl.head(4))\n# pivot = odwrotność: index = wiersze, columns = z czego kolumny, values = liczby\nsz = dl.pivot(index=\"data\", columns=\"___\", values=\"stopnie\")\nprint(sz.___)\nprint(sz.mean().round(2))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas2-18",
  "temat": "pandas2",
  "title": "Sklep tydzień po tygodniu",
  "difficulty": "hard",
  "html": "<p>Właścicielka sklepu nie chce patrzeć na każdy dzień osobno — prosi o podsumowanie tygodniowe: łączna sprzedaż i liczba klientów w każdym tygodniu oraz ile średnio zostawiał jeden klient.</p><p>Który tydzień był lepszy?</p><p><b>Dane:</b> ramka <code>df_sklep</code> (<code>data</code> jako tekst, <code>sprzedaz_zl</code>, <code>klienci</code>), gotowa na stronie.</p><p><b>Odpowiedz:</b> tabela tygodniowa: sprzedaż, klienci i sprzedaż na klienta (2 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\n# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\ndf = df_sklep.copy()\n# TODO: tekst w kolumnie data na prawdziwe daty\ndf[\"data\"] = ___\n\n# TODO: data jako etykieta wierszy → sumy sprzedaży i klientów w każdym tygodniu\n# TODO: kolumna na_klienta = sprzedaż / klienci (2 miejsca); wypisz tabelę\n",
  "solution": "import pandas as pd\n# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\ndf = df_sklep.copy()\ndf[\"data\"] = pd.to_datetime(df[\"data\"])\ntyg = df.set_index(\"data\").resample(\"W\")[[\"sprzedaz_zl\", \"klienci\"]].sum()\ntyg[\"na_klienta\"] = (tyg[\"sprzedaz_zl\"] / tyg[\"klienci\"]).round(2)\nprint(tyg)\n",
  "wynik": "            sprzedaz_zl  klienci  na_klienta\ndata                                        \n2026-03-08        29794      909       32.78\n2026-03-15        30317      897       33.80\n",
  "kompendium": [
   "lex-pd-k-dt",
   "lex-pd-k-czas"
  ],
  "wykres": false,
  "sytuacja": "<p>Właścicielka sklepu nie chce patrzeć na każdy dzień osobno — prosi o podsumowanie tygodniowe: łączna sprzedaż i liczba klientów w każdym tygodniu oraz ile średnio zostawiał jeden klient.</p><p>Który tydzień był lepszy?</p>",
  "dane": "ramka <code>df_sklep</code> (<code>data</code> jako tekst, <code>sprzedaz_zl</code>, <code>klienci</code>), gotowa na stronie.",
  "odpowiedz": "tabela tygodniowa: sprzedaż, klienci i sprzedaż na klienta (2 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Tygodnie są podobne (29794 i 30317 zł), ale w drugim klient zostawiał więcej: 33.80 zł zamiast 32.78 zł.",
  "stopnie": {
   "1": "import pandas as pd\n# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\n",
   "2": "import pandas as pd\n# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\ndf = df_sklep.copy()\n# TODO: tekst w kolumnie data na prawdziwe daty\ndf[\"data\"] = ___\n\n# TODO: data jako etykieta wierszy → sumy sprzedaży i klientów w każdym tygodniu\n# TODO: kolumna na_klienta = sprzedaż / klienci (2 miejsca); wypisz tabelę\n",
   "3": "import pandas as pd\n# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\ndf = df_sklep.copy()\ndf[\"data\"] = pd.to_datetime(df[\"data\"])\ntyg = df.set_index(___).resample(___)[[\"sprzedaz_zl\", \"klienci\"]].sum()\ntyg[\"na_klienta\"] = (tyg[\"sprzedaz_zl\"] / tyg[___]).round(2)\nprint(tyg)\n",
   "4": "import pandas as pd\n# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\ndf = df_sklep.copy()\ndf[\"data\"] = pd.___(df[\"data\"])\n# resample(\"W\") = grupy tygodniowe; działa, gdy etykietami wierszy są daty (set_index)\ntyg = df.set_index(\"data\").___(\"W\")[[\"sprzedaz_zl\", \"klienci\"]].sum()\ntyg[\"na_klienta\"] = (tyg[\"sprzedaz_zl\"] / tyg[\"klienci\"]).round(___)\nprint(tyg)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas2-19",
  "temat": "pandas2",
  "title": "Który gatunek pingwinów jest najbardziej zróżnicowany?",
  "difficulty": "hard",
  "html": "<p>Biolożka porównuje trzy gatunki pingwinów pod względem masy ciała. Interesuje ją średnia, typowe odchylenie od średniej i różnica między najcięższym a najlżejszym ptakiem (rozstęp). Pingwiny bez zmierzonej masy trzeba pominąć.</p><p>Który gatunek ma największy rozstęp mas?</p><p><b>Dane:</b> zbiór <b>penguins</b> (<code>species</code> — gatunek, <code>body_mass_g</code> — masa w g; są braki).</p><p><b>Odpowiedz:</b> tabelka: średnia, odchylenie i rozstęp masy dla każdego gatunku (pełne gramy) oraz gatunek z największym rozstępem + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\nimport seaborn as sns\n\n# TODO: wczytaj pingwiny i usuń wiersze bez masy ciała\np = ___\n\n# TODO: dla każdego gatunku: średnia, odchylenie i rozstęp (max − min) masy, bez miejsc po przecinku\n# TODO: wypisz tabelkę i gatunek z największym rozstępem\n",
  "solution": "import pandas as pd\nimport seaborn as sns\n\np = sns.load_dataset(\"penguins\").dropna(subset=[\"body_mass_g\"])\nw = p.groupby(\"species\")[\"body_mass_g\"].agg(srednia=\"mean\", odchylenie=\"std\", rozstep=lambda x: x.max() - x.min()).round(0)\nprint(w)\nprint(\"Największy rozstęp:\", w[\"rozstep\"].idxmax())\n",
  "wynik": "           srednia  odchylenie  rozstep\nspecies                                \nAdelie      3701.0       459.0   1925.0\nChinstrap   3733.0       384.0   2100.0\nGentoo      5076.0       504.0   2350.0\nNajwiększy rozstęp: Gentoo\n",
  "kompendium": [
   "grupowanie-wielopoziomowe-groupby"
  ],
  "wykres": false,
  "sytuacja": "<p>Biolożka porównuje trzy gatunki pingwinów pod względem masy ciała. Interesuje ją średnia, typowe odchylenie od średniej i różnica między najcięższym a najlżejszym ptakiem (rozstęp). Pingwiny bez zmierzonej masy trzeba pominąć.</p><p>Który gatunek ma największy rozstęp mas?</p>",
  "dane": "zbiór <b>penguins</b> (<code>species</code> — gatunek, <code>body_mass_g</code> — masa w g; są braki).",
  "odpowiedz": "tabelka: średnia, odchylenie i rozstęp masy dla każdego gatunku (pełne gramy) oraz gatunek z największym rozstępem + jedno zdanie wniosku.",
  "wniosek": "Najcięższe są pingwiny Gentoo (średnio 5076.0 g) i to one mają największy rozstęp mas — 2350.0 g.",
  "stopnie": {
   "1": "import pandas as pd\nimport seaborn as sns\n\n",
   "2": "import pandas as pd\nimport seaborn as sns\n\n# TODO: wczytaj pingwiny i usuń wiersze bez masy ciała\np = ___\n\n# TODO: dla każdego gatunku: średnia, odchylenie i rozstęp (max − min) masy, bez miejsc po przecinku\n# TODO: wypisz tabelkę i gatunek z największym rozstępem\n",
   "3": "import pandas as pd\nimport seaborn as sns\n\np = sns.load_dataset(\"penguins\").dropna(subset=[ ___ ])\nw = p.groupby(\"species\")[\"body_mass_g\"].agg(srednia=___, odchylenie=___, rozstep=lambda x: x.max() - ___).round(0)\nprint(w)\nprint(\"Największy rozstęp:\", w[\"rozstep\"].___())\n",
   "4": "import pandas as pd\nimport seaborn as sns\n\np = sns.load_dataset(\"penguins\").dropna(subset=[\"body_mass_g\"])\n# agg(nazwa=statystyka, …): \"mean\" = średnia, \"std\" = odchylenie; lambda = własna mała funkcja\nw = p.groupby(\"species\")[\"body_mass_g\"].agg(srednia=\"mean\", odchylenie=\"___\", rozstep=lambda x: x.___() - x.min()).round(0)\nprint(w)\n# idxmax() = etykieta wiersza z największą wartością\nprint(\"Największy rozstęp:\", w[\"___\"].idxmax())\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-pandas2-20",
  "temat": "pandas2",
  "title": "Kto miał szansę przeżyć katastrofę?",
  "difficulty": "hard",
  "html": "<p>Muzeum Titanica przygotowuje tablicę: jaka część pasażerów przeżyła — osobno dla kobiet i mężczyzn w każdej z trzech klas biletu. Wynik ma być w procentach.</p><p>Która grupa miała największe, a która najmniejsze szanse?</p><p><b>Dane:</b> plik <code>titanic.csv</code> (<code>Sex</code>, <code>Pclass</code>, <code>Survived</code> 0/1).</p><p><b>Odpowiedz:</b> tabela płeć × klasa z procentem ocalałych (1 miejsce) i grupa z najniższym wynikiem + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\n# TODO: tabela: wiersze = płeć, kolumny = klasa, w środku średnia Survived × 100 (1 miejsce)\nt = ___\n\n# TODO: wypisz tabelę i grupę z najniższym wynikiem\n",
  "solution": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\nt = (df.pivot_table(index=\"Sex\", columns=\"Pclass\", values=\"Survived\", aggfunc=\"mean\") * 100).round(1)\nprint(t)\nplec, klasa = t.stack().idxmin()\nprint(f\"Najniżej: {plec}, klasa {klasa}\")\n",
  "wynik": "Pclass     1     2     3\nSex                     \nfemale  96.8  92.1  50.0\nmale    36.9  15.7  13.5\nNajniżej: male, klasa 3\n",
  "kompendium": [
   "laczenie-i-tabele-przestawne"
  ],
  "wykres": false,
  "sytuacja": "<p>Muzeum Titanica przygotowuje tablicę: jaka część pasażerów przeżyła — osobno dla kobiet i mężczyzn w każdej z trzech klas biletu. Wynik ma być w procentach.</p><p>Która grupa miała największe, a która najmniejsze szanse?</p>",
  "dane": "plik <code>titanic.csv</code> (<code>Sex</code>, <code>Pclass</code>, <code>Survived</code> 0/1).",
  "odpowiedz": "tabela płeć × klasa z procentem ocalałych (1 miejsce) i grupa z najniższym wynikiem + jedno zdanie wniosku.",
  "wniosek": "Kobiety z 1. klasy przeżyły prawie wszystkie (96.8%), a mężczyźni z 3. klasy najrzadziej — tylko 13.5%.",
  "stopnie": {
   "1": "import pandas as pd\n\n",
   "2": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\n# TODO: tabela: wiersze = płeć, kolumny = klasa, w środku średnia Survived × 100 (1 miejsce)\nt = ___\n\n# TODO: wypisz tabelę i grupę z najniższym wynikiem\n",
   "3": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\nt = (df.pivot_table(index=___, columns=___, values=\"Survived\", aggfunc=\"mean\") * 100).round(___)\nprint(t)\nplec, klasa = t.stack().___()\nprint(f\"Najniżej: {plec}, klasa {___}\")\n",
   "4": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\n# średnia z 0/1 = odsetek ocalałych; × 100 → procenty\nt = (df.pivot_table(index=\"Sex\", columns=\"___\", values=\"Survived\", aggfunc=\"___\") * 100).round(1)\nprint(t)\n# stack() robi z tabeli jedną listę par (płeć, klasa); idxmin() = para z najmniejszą wartością\nplec, klasa = t.stack().___()\nprint(f\"Najniżej: {plec}, klasa {klasa}\")\n"
  }
 }
]);
