// PULA ZADAŃ (tryb „Bez AI” generatora w Pracowni) — temat: Wykresy (matplotlib, seaborn).
// AUTOGENEROWANE ze specyfikacji; „Ma wyjść” = prawdziwy wydruk rozwiązania wzorcowego. Każde zadanie samodzielne.
window.PULA_ZADAN = (window.PULA_ZADAN || []).concat([
 {
  "type": "exercise",
  "id": "pz-wizualizacja-01",
  "temat": "wizualizacja",
  "title": "Dwa tygodnie temperatur na jednym obrazku",
  "difficulty": "easy",
  "html": "<p>Prowadzisz przydomową stację pogodową i chcesz pokazać sąsiadom, jak zmieniała się temperatura maksymalna przez 14 dni. Tabela z liczbami ich nudzi — lepszy będzie wykres liniowy z kropkami w każdym dniu, tytułem i opisanymi osiami.</p><p>Jaka była najwyższa i najniższa temperatura maksymalna?</p><p><b>Dane:</b> ramka <code>df_pogoda</code> (kolumna <code>temp_max</code>), gotowa na stronie.</p><p><b>Odpowiedz:</b> wykres liniowy (dni 1–14 na osi X) z tytułem i opisami osi oraz najwyższa i najniższa temperatura + jedno zdanie wniosku.</p>",
  "starter": "import matplotlib.pyplot as plt\n# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\n# TODO: linia temp_max w kolejnych dniach (dni 1–14), z kropkami\nplt.plot( ___ )\n\n# TODO: tytuł i opisy osi („dzień”, „°C”)\n# TODO: wypisz najwyższą i najniższą temperaturę, pokaż wykres\n",
  "solution": "import matplotlib.pyplot as plt\n# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\nplt.plot(range(1, 15), df_pogoda[\"temp_max\"], marker=\"o\")\nplt.title(\"Temperatura maksymalna w kolejnych dniach\")\nplt.xlabel(\"dzień\")\nplt.ylabel(\"°C\")\nprint(\"Najcieplej:\", df_pogoda[\"temp_max\"].max(), \"Najzimniej:\", df_pogoda[\"temp_max\"].min())\nplt.show()\n",
  "wynik": "Najcieplej: 14.0 Najzimniej: 5.3\n",
  "kompendium": [
   "lex-viz-k-pierwszy"
  ],
  "wykres": true,
  "sytuacja": "<p>Prowadzisz przydomową stację pogodową i chcesz pokazać sąsiadom, jak zmieniała się temperatura maksymalna przez 14 dni. Tabela z liczbami ich nudzi — lepszy będzie wykres liniowy z kropkami w każdym dniu, tytułem i opisanymi osiami.</p><p>Jaka była najwyższa i najniższa temperatura maksymalna?</p>",
  "dane": "ramka <code>df_pogoda</code> (kolumna <code>temp_max</code>), gotowa na stronie.",
  "odpowiedz": "wykres liniowy (dni 1–14 na osi X) z tytułem i opisami osi oraz najwyższa i najniższa temperatura + jedno zdanie wniosku.",
  "wniosek": "Temperatura maksymalna wahała się od 5.3 do 14.0 stopnia — na wykresie od razu widać, w które dni było najcieplej.",
  "stopnie": {
   "1": "import matplotlib.pyplot as plt\n# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\n",
   "2": "import matplotlib.pyplot as plt\n# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\n# TODO: linia temp_max w kolejnych dniach (dni 1–14), z kropkami\nplt.plot( ___ )\n\n# TODO: tytuł i opisy osi („dzień”, „°C”)\n# TODO: wypisz najwyższą i najniższą temperaturę, pokaż wykres\n",
   "3": "import matplotlib.pyplot as plt\n# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\nplt.plot(range(1, ___), df_pogoda[\"temp_max\"], marker=___)\nplt.title(\"Temperatura maksymalna w kolejnych dniach\")\nplt.xlabel(___)\nplt.ylabel(\"°C\")\nprint(\"Najcieplej:\", df_pogoda[\"temp_max\"].___(), \"Najzimniej:\", df_pogoda[\"temp_max\"].min())\nplt.show()\n",
   "4": "import matplotlib.pyplot as plt\n# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\n# plot(x, y) = linia; range(1, 15) = dni 1…14; marker=\"o\" = kropka w każdym punkcie\nplt.plot(range(1, 15), df_pogoda[\"temp_max\"], marker=\"o\")\nplt.___(\"Temperatura maksymalna w kolejnych dniach\")\n# xlabel = opis osi poziomej, ylabel = pionowej\nplt.xlabel(\"dzień\")\nplt.___(\"°C\")\nprint(\"Najcieplej:\", df_pogoda[\"temp_max\"].max(), \"Najzimniej:\", df_pogoda[\"temp_max\"].___())\nplt.show()\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-wizualizacja-02",
  "temat": "wizualizacja",
  "title": "Hity dnia na słupkach",
  "difficulty": "easy",
  "html": "<p>W dzienniku sklepu przy każdym dniu zapisano kategorię, która sprzedawała się najlepiej. Właścicielka chce na zebraniu pokazać na wykresie słupkowym, w ilu dniach każda kategoria była „hitem dnia”.</p><p><b>Dane:</b> ramka <code>df_sklep</code> (kolumna <code>top_kategoria</code>), gotowa na stronie.</p><p><b>Odpowiedz:</b> liczba dni dla każdej kategorii i wykres słupkowy z tytułem i opisami osi + jedno zdanie wniosku.</p>",
  "starter": "import matplotlib.pyplot as plt\n# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\n# TODO: ile razy każda kategoria była hitem dnia\nliczby = ___\n\n# TODO: słupki: kategorie na osi X, liczby dni na osi Y; tytuł i opisy osi\n# TODO: wypisz liczby i pokaż wykres\n",
  "solution": "import matplotlib.pyplot as plt\n# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\nliczby = df_sklep[\"top_kategoria\"].value_counts()\nplt.bar(liczby.index, liczby.values, color=\"steelblue\")\nplt.title(\"W ilu dniach kategoria była najlepsza\")\nplt.xlabel(\"kategoria\")\nplt.ylabel(\"liczba dni\")\nprint(liczby)\nplt.show()\n",
  "wynik": "top_kategoria\nnapoje      5\npieczywo    3\nnabiał      3\nsłodycze    2\nwarzywa     1\nName: count, dtype: int64\n",
  "kompendium": [
   "lex-viz-k-mpl",
   "lex-viz-k-dobor"
  ],
  "wykres": true,
  "sytuacja": "<p>W dzienniku sklepu przy każdym dniu zapisano kategorię, która sprzedawała się najlepiej. Właścicielka chce na zebraniu pokazać na wykresie słupkowym, w ilu dniach każda kategoria była „hitem dnia”.</p>",
  "dane": "ramka <code>df_sklep</code> (kolumna <code>top_kategoria</code>), gotowa na stronie.",
  "odpowiedz": "liczba dni dla każdej kategorii i wykres słupkowy z tytułem i opisami osi + jedno zdanie wniosku.",
  "wniosek": "Napoje były hitem dnia aż 5 razy, a warzywa tylko raz — na słupkach widać to na pierwszy rzut oka.",
  "stopnie": {
   "1": "import matplotlib.pyplot as plt\n# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\n",
   "2": "import matplotlib.pyplot as plt\n# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\n# TODO: ile razy każda kategoria była hitem dnia\nliczby = ___\n\n# TODO: słupki: kategorie na osi X, liczby dni na osi Y; tytuł i opisy osi\n# TODO: wypisz liczby i pokaż wykres\n",
   "3": "import matplotlib.pyplot as plt\n# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\nliczby = df_sklep[\"top_kategoria\"].___()\nplt.bar(liczby.___, liczby.values, color=\"steelblue\")\nplt.title(\"W ilu dniach kategoria była najlepsza\")\nplt.xlabel(\"kategoria\")\nplt.ylabel(___)\nprint(liczby)\nplt.show()\n",
   "4": "import matplotlib.pyplot as plt\n# df_sklep — 14 dni sprzedaży (ramka gotowa na stronie)\n\nliczby = df_sklep[\"top_kategoria\"].value_counts()\n# bar(nazwy, wysokości): .index = nazwy kategorii, .values = liczby\nplt.___(liczby.index, liczby.values, color=\"steelblue\")\nplt.title(\"W ilu dniach kategoria była najlepsza\")\nplt.xlabel(\"kategoria\")\nplt.ylabel(\"liczba dni\")\nprint(___)\nplt.show()\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-wizualizacja-03",
  "temat": "wizualizacja",
  "title": "Jakie rachunki są typowe?",
  "difficulty": "easy",
  "html": "<p>Właściciel restauracji chce zobaczyć, jakie rachunki zdarzają się często, a jakie rzadko. Histogram dzieli rachunki na przedziały (tu 20) i pokazuje, ile rachunków wpadło do każdego.</p><p>Jaki jest średni rachunek, a jaki „środkowy” (mediana)? Co mówi kształt histogramu?</p><p><b>Dane:</b> zbiór <b>tips</b> (<code>sns.load_dataset(\"tips\")</code>; kolumna <code>total_bill</code> — rachunek w $).</p><p><b>Odpowiedz:</b> histogram z tytułem i opisami osi oraz średnia i mediana (2 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\n# TODO: histogram rachunków z 20 przedziałami\nplt.hist( ___ )\n\n# TODO: tytuł i opisy osi („rachunek [$]”, „liczba rachunków”)\n# TODO: wypisz średnią i medianę (2 miejsca), pokaż wykres\n",
  "solution": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\nplt.hist(tips[\"total_bill\"], bins=20, edgecolor=\"white\")\nplt.title(\"Rozkład wysokości rachunków\")\nplt.xlabel(\"rachunek [$]\")\nplt.ylabel(\"liczba rachunków\")\nprint(f\"Średnia {tips['total_bill'].mean():.2f}, mediana {tips['total_bill'].median():.2f}\")\nplt.show()\n",
  "wynik": "Średnia 19.79, mediana 17.80\n",
  "kompendium": [
   "lex-viz-k-rozklad"
  ],
  "wykres": true,
  "sytuacja": "<p>Właściciel restauracji chce zobaczyć, jakie rachunki zdarzają się często, a jakie rzadko. Histogram dzieli rachunki na przedziały (tu 20) i pokazuje, ile rachunków wpadło do każdego.</p><p>Jaki jest średni rachunek, a jaki „środkowy” (mediana)? Co mówi kształt histogramu?</p>",
  "dane": "zbiór <b>tips</b> (<code>sns.load_dataset(\"tips\")</code>; kolumna <code>total_bill</code> — rachunek w $).",
  "odpowiedz": "histogram z tytułem i opisami osi oraz średnia i mediana (2 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Średni rachunek to 19.79 $, a mediana 17.80 $ — histogram ma „ogon” w prawo: kilka dużych rachunków podbija średnią.",
  "stopnie": {
   "1": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\n",
   "2": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\n# TODO: histogram rachunków z 20 przedziałami\nplt.hist( ___ )\n\n# TODO: tytuł i opisy osi („rachunek [$]”, „liczba rachunków”)\n# TODO: wypisz średnią i medianę (2 miejsca), pokaż wykres\n",
   "3": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\nplt.hist(tips[___], bins=___, edgecolor=\"white\")\nplt.title(\"Rozkład wysokości rachunków\")\nplt.xlabel(\"rachunek [$]\")\nplt.ylabel(\"liczba rachunków\")\nprint(f\"Średnia {tips['total_bill'].___():.2f}, mediana {tips['total_bill'].___():.2f}\")\nplt.show()\n",
   "4": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\n# hist(kolumna, bins=ile_przedziałów); edgecolor = kolor brzegów słupków\nplt.___(tips[\"total_bill\"], bins=20, edgecolor=\"white\")\nplt.title(\"Rozkład wysokości rachunków\")\nplt.xlabel(\"rachunek [$]\")\nplt.ylabel(\"___\")\nprint(f\"Średnia {tips['total_bill'].mean():.2f}, mediana {tips['total_bill'].median():.2f}\")\nplt.show()\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-wizualizacja-04",
  "temat": "wizualizacja",
  "title": "Czy większe znaczy droższe?",
  "difficulty": "easy",
  "html": "<p>Klient biura nieruchomości pyta, czy ceny mieszkań w mieście rosną razem z metrażem, czy to raczej loteria. Najlepiej pokaże to wykres punktowy: każde mieszkanie to kropka (metraż poziomo, cena pionowo).</p><p>Czy kropki układają się w wyraźny kierunek? Ile wynosi korelacja?</p><p><b>Dane:</b> ramka <code>df_mieszkania</code> (<code>metraz</code>, <code>cena_tys</code>), gotowa na stronie.</p><p><b>Odpowiedz:</b> wykres punktowy z tytułem i opisami osi (z jednostkami) oraz korelacja (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import matplotlib.pyplot as plt\n# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n# TODO: wykres punktowy: metraż (oś X), cena (oś Y)\nplt.scatter( ___ )\n\n# TODO: tytuł i opisy osi z jednostkami (m², tys. zł)\n# TODO: wypisz korelację metrażu i ceny (3 miejsca), pokaż wykres\n",
  "solution": "import matplotlib.pyplot as plt\n# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nplt.scatter(df_mieszkania[\"metraz\"], df_mieszkania[\"cena_tys\"])\nplt.title(\"Metraż a cena mieszkania\")\nplt.xlabel(\"metraż [m²]\")\nplt.ylabel(\"cena [tys. zł]\")\nprint(f\"Korelacja: {df_mieszkania['metraz'].corr(df_mieszkania['cena_tys']):.3f}\")\nplt.show()\n",
  "wynik": "Korelacja: 0.895\n",
  "kompendium": [
   "lex-viz-k-zaleznosc"
  ],
  "wykres": true,
  "sytuacja": "<p>Klient biura nieruchomości pyta, czy ceny mieszkań w mieście rosną razem z metrażem, czy to raczej loteria. Najlepiej pokaże to wykres punktowy: każde mieszkanie to kropka (metraż poziomo, cena pionowo).</p><p>Czy kropki układają się w wyraźny kierunek? Ile wynosi korelacja?</p>",
  "dane": "ramka <code>df_mieszkania</code> (<code>metraz</code>, <code>cena_tys</code>), gotowa na stronie.",
  "odpowiedz": "wykres punktowy z tytułem i opisami osi (z jednostkami) oraz korelacja (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Kropki wyraźnie idą w górę, a korelacja to 0.895 — im większe mieszkanie, tym droższe; to nie loteria.",
  "stopnie": {
   "1": "import matplotlib.pyplot as plt\n# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n",
   "2": "import matplotlib.pyplot as plt\n# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n# TODO: wykres punktowy: metraż (oś X), cena (oś Y)\nplt.scatter( ___ )\n\n# TODO: tytuł i opisy osi z jednostkami (m², tys. zł)\n# TODO: wypisz korelację metrażu i ceny (3 miejsca), pokaż wykres\n",
   "3": "import matplotlib.pyplot as plt\n# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nplt.scatter(df_mieszkania[___], df_mieszkania[___])\nplt.title(\"Metraż a cena mieszkania\")\nplt.xlabel(___)\nplt.ylabel(\"cena [tys. zł]\")\nprint(f\"Korelacja: {df_mieszkania['metraz'].___(df_mieszkania['cena_tys']):.3f}\")\nplt.show()\n",
   "4": "import matplotlib.pyplot as plt\n# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n# scatter(x, y) = kropka dla każdego wiersza\nplt.___(df_mieszkania[\"metraz\"], df_mieszkania[\"cena_tys\"])\nplt.title(\"Metraż a cena mieszkania\")\nplt.xlabel(\"metraż [m²]\")\nplt.ylabel(\"cena [tys. zł]\")\n# corr = korelacja dwóch kolumn\nprint(f\"Korelacja: {df_mieszkania['metraz'].corr(df_mieszkania['___']):.3f}\")\nplt.show()\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-wizualizacja-05",
  "temat": "wizualizacja",
  "title": "Dzień i noc na jednym wykresie",
  "difficulty": "easy",
  "html": "<p>Sąsiedzi chcą zobaczyć na jednym wykresie temperatury maksymalne i minimalne z 14 dni. Dwie linie bez opisu łatwo pomylić, więc potrzebna jest legenda, która mówi, która linia jest która.</p><p>O ile średnio różniła się temperatura w dzień i w nocy?</p><p><b>Dane:</b> ramka <code>df_pogoda</code> (<code>temp_min</code>, <code>temp_max</code>), gotowa na stronie.</p><p><b>Odpowiedz:</b> wykres z dwiema liniami, legendą, tytułem i opisami osi oraz średnia różnica max − min (2 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import matplotlib.pyplot as plt\n# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\ndni = range(1, 15)\n# TODO: dwie linie (temp_max i temp_min), każda z podpisem do legendy\nplt.plot(dni, df_pogoda[\"temp_max\"], ___)\n\n# TODO: legenda, tytuł i opisy osi\n# TODO: wypisz średnią różnicę max − min (2 miejsca), pokaż wykres\n",
  "solution": "import matplotlib.pyplot as plt\n# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\ndni = range(1, 15)\nplt.plot(dni, df_pogoda[\"temp_max\"], label=\"maksymalna\", color=\"tomato\")\nplt.plot(dni, df_pogoda[\"temp_min\"], label=\"minimalna\", color=\"royalblue\")\nplt.legend()\nplt.title(\"Temperatura minimalna i maksymalna\")\nplt.xlabel(\"dzień\")\nplt.ylabel(\"°C\")\nprint(f\"Średnia rozpiętość: {(df_pogoda['temp_max'] - df_pogoda['temp_min']).mean():.2f} °C\")\nplt.show()\n",
  "wynik": "Średnia rozpiętość: 6.84 °C\n",
  "kompendium": [
   "lex-viz-k-opis"
  ],
  "wykres": true,
  "sytuacja": "<p>Sąsiedzi chcą zobaczyć na jednym wykresie temperatury maksymalne i minimalne z 14 dni. Dwie linie bez opisu łatwo pomylić, więc potrzebna jest legenda, która mówi, która linia jest która.</p><p>O ile średnio różniła się temperatura w dzień i w nocy?</p>",
  "dane": "ramka <code>df_pogoda</code> (<code>temp_min</code>, <code>temp_max</code>), gotowa na stronie.",
  "odpowiedz": "wykres z dwiema liniami, legendą, tytułem i opisami osi oraz średnia różnica max − min (2 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Linie biegną obok siebie; średnio temperatura w ciągu doby zmieniała się o 6.84 stopnia.",
  "stopnie": {
   "1": "import matplotlib.pyplot as plt\n# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\n",
   "2": "import matplotlib.pyplot as plt\n# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\ndni = range(1, 15)\n# TODO: dwie linie (temp_max i temp_min), każda z podpisem do legendy\nplt.plot(dni, df_pogoda[\"temp_max\"], ___)\n\n# TODO: legenda, tytuł i opisy osi\n# TODO: wypisz średnią różnicę max − min (2 miejsca), pokaż wykres\n",
   "3": "import matplotlib.pyplot as plt\n# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\ndni = range(1, 15)\nplt.plot(dni, df_pogoda[\"temp_max\"], label=___, color=\"tomato\")\nplt.plot(dni, df_pogoda[___], label=\"minimalna\", color=\"royalblue\")\nplt.___()\nplt.title(\"Temperatura minimalna i maksymalna\")\nplt.xlabel(\"dzień\")\nplt.ylabel(\"°C\")\nprint(f\"Średnia rozpiętość: {(df_pogoda['temp_max'] - df_pogoda['temp_min']).___():.2f} °C\")\nplt.show()\n",
   "4": "import matplotlib.pyplot as plt\n# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\ndni = range(1, 15)\n# label = podpis linii, który pokaże legenda\nplt.plot(dni, df_pogoda[\"temp_max\"], label=\"maksymalna\", color=\"tomato\")\nplt.plot(dni, df_pogoda[\"temp_min\"], ___=\"minimalna\", color=\"royalblue\")\n# legend() rysuje ramkę z podpisami linii\nplt.___()\nplt.title(\"Temperatura minimalna i maksymalna\")\nplt.xlabel(\"dzień\")\nplt.ylabel(\"°C\")\nprint(f\"Średnia rozpiętość: {(df_pogoda['temp_max'] - df_pogoda['___']).mean():.2f} °C\")\nplt.show()\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-wizualizacja-06",
  "temat": "wizualizacja",
  "title": "Czym najszybciej do pracy — na wykresie",
  "difficulty": "medium",
  "html": "<p>Znajomi zapisywali swoje dojazdy do pracy. Do prezentacji potrzebujesz wykresu słupkowego, na którym każdy słupek to średni czas dojazdu jednym środkiem transportu. Biblioteka seaborn sama liczy średnie w grupach.</p><p>Który środek transportu jest najszybszy?</p><p><b>Dane:</b> ramka <code>df_dojazdy</code> (<code>srodek</code>, <code>czas_min</code>), gotowa na stronie.</p><p><b>Odpowiedz:</b> wykres słupkowy średnich z tytułem i opisami osi oraz średni czas każdego środka (1 miejsce) + jedno zdanie wniosku.</p>",
  "starter": "import matplotlib.pyplot as plt\nimport seaborn as sns\n# df_dojazdy — 20 przejazdów (ramka gotowa na stronie)\n\n# TODO: słupki średnich: x = środek transportu, y = czas (bez kresek niepewności); zapamiętaj oś w ax\nax = ___\n\n# TODO: tytuł i opisy osi jednym poleceniem na ax\n# TODO: wypisz średni czas każdego środka (1 miejsce), pokaż wykres\n",
  "solution": "import matplotlib.pyplot as plt\nimport seaborn as sns\n# df_dojazdy — 20 przejazdów (ramka gotowa na stronie)\n\nax = sns.barplot(data=df_dojazdy, x=\"srodek\", y=\"czas_min\", errorbar=None)\nax.set(title=\"Średni czas dojazdu wg środka transportu\", xlabel=\"środek transportu\", ylabel=\"czas [min]\")\nprint(df_dojazdy.groupby(\"srodek\")[\"czas_min\"].mean().round(1))\nplt.show()\n",
  "wynik": "srodek\nautobus     31.7\npieszo      17.5\nrower       13.0\nsamochód    29.0\nName: czas_min, dtype: float64\n",
  "kompendium": [
   "lex-viz-k-grupy"
  ],
  "wykres": true,
  "sytuacja": "<p>Znajomi zapisywali swoje dojazdy do pracy. Do prezentacji potrzebujesz wykresu słupkowego, na którym każdy słupek to średni czas dojazdu jednym środkiem transportu. Biblioteka seaborn sama liczy średnie w grupach.</p><p>Który środek transportu jest najszybszy?</p>",
  "dane": "ramka <code>df_dojazdy</code> (<code>srodek</code>, <code>czas_min</code>), gotowa na stronie.",
  "odpowiedz": "wykres słupkowy średnich z tytułem i opisami osi oraz średni czas każdego środka (1 miejsce) + jedno zdanie wniosku.",
  "wniosek": "Słupki pokazują, że najdłużej jedzie się autobusem (31.7 min), a najkrócej rowerem (13.0 min).",
  "stopnie": {
   "1": "import matplotlib.pyplot as plt\nimport seaborn as sns\n# df_dojazdy — 20 przejazdów (ramka gotowa na stronie)\n\n",
   "2": "import matplotlib.pyplot as plt\nimport seaborn as sns\n# df_dojazdy — 20 przejazdów (ramka gotowa na stronie)\n\n# TODO: słupki średnich: x = środek transportu, y = czas (bez kresek niepewności); zapamiętaj oś w ax\nax = ___\n\n# TODO: tytuł i opisy osi jednym poleceniem na ax\n# TODO: wypisz średni czas każdego środka (1 miejsce), pokaż wykres\n",
   "3": "import matplotlib.pyplot as plt\nimport seaborn as sns\n# df_dojazdy — 20 przejazdów (ramka gotowa na stronie)\n\nax = sns.barplot(data=df_dojazdy, x=___, y=___, errorbar=None)\nax.set(title=\"Średni czas dojazdu wg środka transportu\", xlabel=___, ylabel=\"czas [min]\")\nprint(df_dojazdy.groupby(\"srodek\")[\"czas_min\"].___().round(1))\nplt.show()\n",
   "4": "import matplotlib.pyplot as plt\nimport seaborn as sns\n# df_dojazdy — 20 przejazdów (ramka gotowa na stronie)\n\n# barplot liczy średnią y w każdej grupie x; errorbar=None = bez kresek niepewności\nax = sns.___(data=df_dojazdy, x=\"srodek\", y=\"czas_min\", errorbar=None)\n# ax.set(title=…, xlabel=…, ylabel=…) = wszystkie opisy naraz\nax.set(title=\"Średni czas dojazdu wg środka transportu\", xlabel=\"środek transportu\", ylabel=\"___\")\nprint(df_dojazdy.groupby(\"srodek\")[\"czas_min\"].mean().round(1))\nplt.show()\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-wizualizacja-07",
  "temat": "wizualizacja",
  "title": "Płetwy trzech gatunków",
  "difficulty": "medium",
  "html": "<p>Biolożka chce porównać długość płetw trzech gatunków pingwinów — nie tylko „typową” wartość, ale też rozrzut i ptaki wyjątkowe. Do tego służy wykres pudełkowy: kreska w środku pudełka to mediana, pudełko to środkowa połowa ptaków, kropki poza „wąsami” to wartości odstające.</p><p>Który gatunek ma najdłuższe płetwy?</p><p><b>Dane:</b> zbiór <b>penguins</b> (<code>species</code>, <code>flipper_length_mm</code>).</p><p><b>Odpowiedz:</b> wykres pudełkowy z tytułem i opisami osi oraz mediana długości płetwy każdego gatunku + jedno zdanie wniosku.</p>",
  "starter": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\np = sns.load_dataset(\"penguins\")\n# TODO: wykres pudełkowy: x = gatunek, y = długość płetwy; zapamiętaj oś w ax\nax = ___\n\n# TODO: tytuł i opisy osi\n# TODO: wypisz medianę długości płetwy w każdym gatunku, pokaż wykres\n",
  "solution": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\np = sns.load_dataset(\"penguins\")\nax = sns.boxplot(data=p, x=\"species\", y=\"flipper_length_mm\")\nax.set(title=\"Długość płetwy wg gatunku\", xlabel=\"gatunek\", ylabel=\"długość płetwy [mm]\")\nprint(p.groupby(\"species\")[\"flipper_length_mm\"].median())\nplt.show()\n",
  "wynik": "species\nAdelie       190.0\nChinstrap    196.0\nGentoo       216.0\nName: flipper_length_mm, dtype: float64\n",
  "kompendium": [
   "lex-viz-k-grupy",
   "lex-viz-k-rozklad"
  ],
  "wykres": true,
  "sytuacja": "<p>Biolożka chce porównać długość płetw trzech gatunków pingwinów — nie tylko „typową” wartość, ale też rozrzut i ptaki wyjątkowe. Do tego służy wykres pudełkowy: kreska w środku pudełka to mediana, pudełko to środkowa połowa ptaków, kropki poza „wąsami” to wartości odstające.</p><p>Który gatunek ma najdłuższe płetwy?</p>",
  "dane": "zbiór <b>penguins</b> (<code>species</code>, <code>flipper_length_mm</code>).",
  "odpowiedz": "wykres pudełkowy z tytułem i opisami osi oraz mediana długości płetwy każdego gatunku + jedno zdanie wniosku.",
  "wniosek": "Gentoo mają najdłuższe płetwy (mediana 216.0 mm), a Adelie najkrótsze (190.0 mm); pudełka prawie na siebie nie zachodzą.",
  "stopnie": {
   "1": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\n",
   "2": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\np = sns.load_dataset(\"penguins\")\n# TODO: wykres pudełkowy: x = gatunek, y = długość płetwy; zapamiętaj oś w ax\nax = ___\n\n# TODO: tytuł i opisy osi\n# TODO: wypisz medianę długości płetwy w każdym gatunku, pokaż wykres\n",
   "3": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\np = sns.load_dataset(\"penguins\")\nax = sns.boxplot(data=p, x=___, y=___)\nax.set(title=\"Długość płetwy wg gatunku\", xlabel=\"gatunek\", ylabel=___)\nprint(p.groupby(\"species\")[\"flipper_length_mm\"].___())\nplt.show()\n",
   "4": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\np = sns.load_dataset(\"penguins\")\n# boxplot: jedno pudełko dla każdej wartości x\nax = sns.___(data=p, x=\"species\", y=\"flipper_length_mm\")\nax.set(title=\"Długość płetwy wg gatunku\", xlabel=\"gatunek\", ylabel=\"długość płetwy [mm]\")\nprint(p.groupby(\"species\")[\"___\"].median())\nplt.show()\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-wizualizacja-08",
  "temat": "wizualizacja",
  "title": "Co z czym idzie w parze w pogodzie?",
  "difficulty": "medium",
  "html": "<p>Masz 5 rodzajów pomiarów pogody z 14 dni: temperatury, opad, wiatr, wilgotność. Zamiast oglądać 10 par osobno, chcesz jedną kolorową tabelę korelacji — czerwone pola to silny związek „w górę”, niebieskie „w dół”, blade — prawie żaden.</p><p>Które pomiary są najsilniej powiązane?</p><p><b>Dane:</b> ramka <code>df_pogoda</code> (<code>data</code> + 5 kolumn liczbowych), gotowa na stronie.</p><p><b>Odpowiedz:</b> macierz korelacji (2 miejsca) i mapa ciepła z liczbami, tytułem i opisami osi + jedno zdanie wniosku.</p>",
  "starter": "import matplotlib.pyplot as plt\nimport seaborn as sns\n# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\n# TODO: macierz korelacji wszystkich kolumn oprócz daty\nk = ___\n\n# TODO: mapa ciepła z liczbami (2 miejsca), skala kolorów od -1 do 1; zapamiętaj oś w ax\n# TODO: tytuł i opisy osi („cecha”); wypisz macierz (2 miejsca), pokaż wykres\n",
  "solution": "import matplotlib.pyplot as plt\nimport seaborn as sns\n# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\nk = df_pogoda.drop(columns=\"data\").corr()\nax = sns.heatmap(k, annot=True, fmt=\".2f\", cmap=\"coolwarm\", vmin=-1, vmax=1)\nax.set(title=\"Korelacje pomiarów pogodowych\", xlabel=\"cecha\", ylabel=\"cecha\")\nprint(k.round(2))\nplt.tight_layout()\nplt.show()\n",
  "wynik": "            temp_min  temp_max  opad_mm  wiatr_kmh  wilgotnosc\ntemp_min        1.00      0.92    -0.48      -0.11       -0.27\ntemp_max        0.92      1.00    -0.34      -0.17       -0.21\nopad_mm        -0.48     -0.34     1.00       0.24        0.81\nwiatr_kmh      -0.11     -0.17     0.24       1.00        0.15\nwilgotnosc     -0.27     -0.21     0.81       0.15        1.00\n",
  "kompendium": [
   "lex-viz-k-zaleznosc",
   "pojecie-korelacja"
  ],
  "wykres": true,
  "sytuacja": "<p>Masz 5 rodzajów pomiarów pogody z 14 dni: temperatury, opad, wiatr, wilgotność. Zamiast oglądać 10 par osobno, chcesz jedną kolorową tabelę korelacji — czerwone pola to silny związek „w górę”, niebieskie „w dół”, blade — prawie żaden.</p><p>Które pomiary są najsilniej powiązane?</p>",
  "dane": "ramka <code>df_pogoda</code> (<code>data</code> + 5 kolumn liczbowych), gotowa na stronie.",
  "odpowiedz": "macierz korelacji (2 miejsca) i mapa ciepła z liczbami, tytułem i opisami osi + jedno zdanie wniosku.",
  "wniosek": "Najsilniej powiązane są temperatura minimalna z maksymalną (0.92) oraz opad z wilgotnością (0.81); wiatr prawie z niczym się nie łączy (najwyżej 0.24).",
  "stopnie": {
   "1": "import matplotlib.pyplot as plt\nimport seaborn as sns\n# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\n",
   "2": "import matplotlib.pyplot as plt\nimport seaborn as sns\n# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\n# TODO: macierz korelacji wszystkich kolumn oprócz daty\nk = ___\n\n# TODO: mapa ciepła z liczbami (2 miejsca), skala kolorów od -1 do 1; zapamiętaj oś w ax\n# TODO: tytuł i opisy osi („cecha”); wypisz macierz (2 miejsca), pokaż wykres\n",
   "3": "import matplotlib.pyplot as plt\nimport seaborn as sns\n# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\nk = df_pogoda.drop(columns=___).corr()\nax = sns.heatmap(k, annot=___, fmt=\".2f\", cmap=\"coolwarm\", vmin=___, vmax=1)\nax.set(title=\"Korelacje pomiarów pogodowych\", xlabel=\"cecha\", ylabel=\"cecha\")\nprint(k.round(___))\nplt.tight_layout()\nplt.show()\n",
   "4": "import matplotlib.pyplot as plt\nimport seaborn as sns\n# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\n# drop(columns=…) usuwa kolumnę tekstową; corr() = korelacja każdej kolumny z każdą\nk = df_pogoda.drop(columns=\"data\").___()\n# annot=True = liczby w polach; fmt=\".2f\" = 2 miejsca; vmin/vmax = zakres skali kolorów\nax = sns.___(k, annot=True, fmt=\".2f\", cmap=\"coolwarm\", vmin=-1, vmax=1)\nax.set(title=\"Korelacje pomiarów pogodowych\", xlabel=\"cecha\", ylabel=\"cecha\")\nprint(k.round(2))\n# tight_layout() = żeby podpisy się nie ucięły\nplt.tight_layout()\nplt.show()\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-wizualizacja-09",
  "temat": "wizualizacja",
  "title": "Ceny mieszkań w kolorach dzielnic",
  "difficulty": "medium",
  "html": "<p>Wykres „metraż a cena” już masz, ale klient chce więcej: żeby każda dzielnica miała swój kolor i żeby przez chmurę punktów przechodziła prosta pokazująca ogólny trend.</p><p>O ile tysięcy złotych rośnie cena na każdy dodatkowy metr kwadratowy?</p><p><b>Dane:</b> ramka <code>df_mieszkania</code> (<code>metraz</code>, <code>cena_tys</code>, <code>dzielnica</code>), gotowa na stronie.</p><p><b>Odpowiedz:</b> wykres punktowy z kolorami dzielnic, czarną prostą trendu, tytułem i opisami osi oraz nachylenie i wyraz wolny prostej (2 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import matplotlib.pyplot as plt\nimport seaborn as sns\nimport numpy as np\n# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n# TODO: punkty metraż–cena, kolor = dzielnica; zapamiętaj oś w ax\nax = ___\n\n# TODO: dopasuj prostą (stopień 1) do metrażu i ceny → nachylenie a, wyraz wolny b\n# TODO: 50 punktów od najmniejszego do największego metrażu i czarna linia a·x + b\n# TODO: tytuł i opisy osi; wypisz nachylenie i wyraz wolny (2 miejsca), pokaż wykres\n",
  "solution": "import matplotlib.pyplot as plt\nimport seaborn as sns\nimport numpy as np\n# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nax = sns.scatterplot(data=df_mieszkania, x=\"metraz\", y=\"cena_tys\", hue=\"dzielnica\")\na, b = np.polyfit(df_mieszkania[\"metraz\"], df_mieszkania[\"cena_tys\"], 1)\nxs = np.linspace(df_mieszkania[\"metraz\"].min(), df_mieszkania[\"metraz\"].max(), 50)\nplt.plot(xs, a * xs + b, color=\"black\")\nax.set(title=\"Metraż a cena w dzielnicach\", xlabel=\"metraż [m²]\", ylabel=\"cena [tys. zł]\")\nprint(f\"nachylenie {a:.2f}, wyraz wolny {b:.2f}\")\nplt.show()\n",
  "wynik": "nachylenie 8.66, wyraz wolny 21.46\n",
  "kompendium": [
   "lex-viz-k-zaleznosc"
  ],
  "wykres": true,
  "sytuacja": "<p>Wykres „metraż a cena” już masz, ale klient chce więcej: żeby każda dzielnica miała swój kolor i żeby przez chmurę punktów przechodziła prosta pokazująca ogólny trend.</p><p>O ile tysięcy złotych rośnie cena na każdy dodatkowy metr kwadratowy?</p>",
  "dane": "ramka <code>df_mieszkania</code> (<code>metraz</code>, <code>cena_tys</code>, <code>dzielnica</code>), gotowa na stronie.",
  "odpowiedz": "wykres punktowy z kolorami dzielnic, czarną prostą trendu, tytułem i opisami osi oraz nachylenie i wyraz wolny prostej (2 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Prosta rośnie o ok. 8.66 tys. zł na każdy dodatkowy metr (wyraz wolny 21.46); kolory pozwalają porównać dzielnice przy podobnym metrażu.",
  "stopnie": {
   "1": "import matplotlib.pyplot as plt\nimport seaborn as sns\nimport numpy as np\n# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n",
   "2": "import matplotlib.pyplot as plt\nimport seaborn as sns\nimport numpy as np\n# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n# TODO: punkty metraż–cena, kolor = dzielnica; zapamiętaj oś w ax\nax = ___\n\n# TODO: dopasuj prostą (stopień 1) do metrażu i ceny → nachylenie a, wyraz wolny b\n# TODO: 50 punktów od najmniejszego do największego metrażu i czarna linia a·x + b\n# TODO: tytuł i opisy osi; wypisz nachylenie i wyraz wolny (2 miejsca), pokaż wykres\n",
   "3": "import matplotlib.pyplot as plt\nimport seaborn as sns\nimport numpy as np\n# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nax = sns.scatterplot(data=df_mieszkania, x=\"metraz\", y=\"cena_tys\", hue=___)\na, b = np.polyfit(df_mieszkania[\"metraz\"], df_mieszkania[\"cena_tys\"], ___)\nxs = np.linspace(df_mieszkania[\"metraz\"].min(), df_mieszkania[\"metraz\"].___(), 50)\nplt.plot(xs, a * xs + ___, color=\"black\")\nax.set(title=\"Metraż a cena w dzielnicach\", xlabel=\"metraż [m²]\", ylabel=\"cena [tys. zł]\")\nprint(f\"nachylenie {a:.2f}, wyraz wolny {b:.2f}\")\nplt.show()\n",
   "4": "import matplotlib.pyplot as plt\nimport seaborn as sns\nimport numpy as np\n# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n# hue = kolumna, od której zależy kolor kropki\nax = sns.scatterplot(data=df_mieszkania, x=\"metraz\", y=\"cena_tys\", hue=\"___\")\n# polyfit(x, y, 1) = najlepsza prosta; zwraca nachylenie i wyraz wolny\na, b = np.___(df_mieszkania[\"metraz\"], df_mieszkania[\"cena_tys\"], 1)\n# linspace(od, do, ile) = równo rozłożone punkty do narysowania prostej\nxs = np.linspace(df_mieszkania[\"metraz\"].min(), df_mieszkania[\"metraz\"].max(), 50)\nplt.plot(xs, a * xs + b, color=\"___\")\nax.set(title=\"Metraż a cena w dzielnicach\", xlabel=\"metraż [m²]\", ylabel=\"cena [tys. zł]\")\nprint(f\"nachylenie {a:.2f}, wyraz wolny {b:.2f}\")\nplt.show()\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-wizualizacja-10",
  "temat": "wizualizacja",
  "title": "Linie lotnicze: lata i miesiące obok siebie",
  "difficulty": "medium",
  "html": "<p>Zarząd linii lotniczej chce na jednym slajdzie dwa wykresy obok siebie: po lewej, jak rosła łączna liczba pasażerów rok po roku (linia), po prawej — w których miesiącach lata się najwięcej (słupki ze średnią z wszystkich lat).</p><p>Który rok był rekordowy i który miesiąc jest najbardziej oblegany?</p><p><b>Dane:</b> zbiór <b>flights</b> (<code>sns.load_dataset(\"flights\")</code>; <code>year</code>, <code>month</code>, <code>passengers</code> — w tysiącach).</p><p><b>Odpowiedz:</b> figura z dwoma wykresami (każdy z tytułem i opisami osi) oraz rok i miesiąc z największą liczbą pasażerów + jedno zdanie wniosku.</p>",
  "starter": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\nfl = sns.load_dataset(\"flights\")\n# TODO: suma pasażerów w każdym roku i średnia w każdym miesiącu\nroczne = ___\nmies = ___\n\n# TODO: figura z dwiema osiami obok siebie (1 wiersz, 2 kolumny)\n# TODO: ax1: linia roczna; ax2: słupki miesięczne — każda oś z tytułem i opisami\n# TODO: wypisz rok i miesiąc z największą liczbą pasażerów, pokaż wykres\n",
  "solution": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\nfl = sns.load_dataset(\"flights\")\nroczne = fl.groupby(\"year\")[\"passengers\"].sum()\nmies = fl.groupby(\"month\", observed=True)[\"passengers\"].mean()\nfig, (ax1, ax2) = plt.subplots(1, 2, figsize=(11, 4))\nax1.plot(roczne.index, roczne.values, marker=\"o\")\nax1.set_title(\"Pasażerowie w roku\")\nax1.set_xlabel(\"rok\")\nax1.set_ylabel(\"pasażerowie [tys.]\")\nax2.bar(mies.index.astype(str), mies.values, color=\"darkorange\")\nax2.set_title(\"Średnio w miesiącu\")\nax2.set_xlabel(\"miesiąc\")\nax2.set_ylabel(\"pasażerowie [tys.]\")\nplt.tight_layout()\nprint(\"Rok:\", roczne.idxmax(), \"| miesiąc:\", mies.idxmax())\nplt.show()\n",
  "wynik": "Rok: 1960 | miesiąc: Jul\n",
  "kompendium": [
   "lex-viz-k-figura",
   "lex-viz-k-wiele"
  ],
  "wykres": true,
  "sytuacja": "<p>Zarząd linii lotniczej chce na jednym slajdzie dwa wykresy obok siebie: po lewej, jak rosła łączna liczba pasażerów rok po roku (linia), po prawej — w których miesiącach lata się najwięcej (słupki ze średnią z wszystkich lat).</p><p>Który rok był rekordowy i który miesiąc jest najbardziej oblegany?</p>",
  "dane": "zbiór <b>flights</b> (<code>sns.load_dataset(\"flights\")</code>; <code>year</code>, <code>month</code>, <code>passengers</code> — w tysiącach).",
  "odpowiedz": "figura z dwoma wykresami (każdy z tytułem i opisami osi) oraz rok i miesiąc z największą liczbą pasażerów + jedno zdanie wniosku.",
  "wniosek": "Pasażerów przybywało z roku na rok, rekordowy był 1960, a w ciągu roku najwięcej osób lata w lipcu (Jul) — sezon wakacyjny.",
  "stopnie": {
   "1": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\n",
   "2": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\nfl = sns.load_dataset(\"flights\")\n# TODO: suma pasażerów w każdym roku i średnia w każdym miesiącu\nroczne = ___\nmies = ___\n\n# TODO: figura z dwiema osiami obok siebie (1 wiersz, 2 kolumny)\n# TODO: ax1: linia roczna; ax2: słupki miesięczne — każda oś z tytułem i opisami\n# TODO: wypisz rok i miesiąc z największą liczbą pasażerów, pokaż wykres\n",
   "3": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\nfl = sns.load_dataset(\"flights\")\nroczne = fl.groupby(\"year\")[\"passengers\"].___()\nmies = fl.groupby(\"month\", observed=True)[\"passengers\"].___()\nfig, (ax1, ax2) = plt.subplots(1, ___, figsize=(11, 4))\nax1.plot(roczne.index, roczne.values, marker=\"o\")\nax1.set_title(\"Pasażerowie w roku\")\nax1.set_xlabel(\"rok\")\nax1.set_ylabel(\"pasażerowie [tys.]\")\nax2.bar(mies.index.astype(str), mies.values, color=\"darkorange\")\nax2.set_title(___)\nax2.set_xlabel(\"miesiąc\")\nax2.set_ylabel(___)\nplt.tight_layout()\nprint(\"Rok:\", roczne.___(), \"| miesiąc:\", mies.idxmax())\nplt.show()\n",
   "4": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\nfl = sns.load_dataset(\"flights\")\nroczne = fl.groupby(\"year\")[\"passengers\"].sum()\nmies = fl.groupby(\"month\", observed=True)[\"passengers\"].mean()\n# subplots(wiersze, kolumny) → figura i osie; każdą oś rysujesz osobno\nfig, (ax1, ax2) = plt.___(1, 2, figsize=(11, 4))\nax1.plot(roczne.index, roczne.values, marker=\"o\")\n# na osi: set_title / set_xlabel / set_ylabel (zamiast plt.title …)\nax1.set_title(\"Pasażerowie w roku\")\nax1.set_xlabel(\"rok\")\nax1.set_ylabel(\"pasażerowie [tys.]\")\nax2.bar(mies.index.astype(str), mies.values, color=\"darkorange\")\nax2.___(\"Średnio w miesiącu\")\nax2.set_xlabel(\"miesiąc\")\nax2.set_ylabel(\"pasażerowie [tys.]\")\nplt.tight_layout()\n# idxmax() = etykieta (rok / miesiąc) największej wartości\nprint(\"Rok:\", roczne.idxmax(), \"| miesiąc:\", mies.___())\nplt.show()\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-wizualizacja-11",
  "temat": "wizualizacja",
  "title": "Plakat do muzeum Titanica",
  "difficulty": "hard",
  "html": "<p>Muzeum przygotowuje plakat: „Jaka część pasażerów przeżyła w każdej klasie?”. To porównanie trzech kategorii, więc pasuje wykres słupkowy (nie liniowy). Słupki mają mieć czytelne podpisy („1. klasa” …), oś w procentach i liczbę z wynikiem nad każdym słupkiem.</p><p>Jak bardzo klasa biletu wpływała na szansę przeżycia?</p><p><b>Dane:</b> plik <code>titanic.csv</code> (<code>Pclass</code> — klasa 1–3, <code>Survived</code> 0/1).</p><p><b>Odpowiedz:</b> wykres słupkowy z podpisami klas, wartościami nad słupkami, tytułem i opisami osi oraz odsetek ocalałych w każdej klasie (1 miejsce) + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv(\"titanic.csv\")\n# TODO: odsetek ocalałych w każdej klasie (w %)\nodsetek = ___\n\n# TODO: podpisy „1. klasa”, „2. klasa”, „3. klasa”; słupki w trzech kolorach\n# TODO: nad każdym słupkiem wartość z 1 miejscem i znakiem %\n# TODO: tytuł, opisy osi, zakres osi Y 0–75; wypisz odsetki (1 miejsce), pokaż wykres\n",
  "solution": "import pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv(\"titanic.csv\")\nodsetek = df.groupby(\"Pclass\")[\"Survived\"].mean() * 100\netykiety = [f\"{k}. klasa\" for k in odsetek.index]\nplt.bar(etykiety, odsetek.values, color=[\"#2b6\", \"#e93\", \"#c33\"])\nfor i, v in enumerate(odsetek.values):\n    plt.text(i, v + 1, f\"{v:.1f}%\", ha=\"center\")\nplt.title(\"Odsetek ocalałych wg klasy biletu\")\nplt.xlabel(\"klasa\")\nplt.ylabel(\"ocaleni [%]\")\nplt.ylim(0, 75)\nprint(odsetek.round(1))\nplt.show()\n",
  "wynik": "Pclass\n1    63.0\n2    47.3\n3    24.2\nName: Survived, dtype: float64\n",
  "kompendium": [
   "lex-viz-k-dobor",
   "lex-viz-k-opis"
  ],
  "wykres": true,
  "sytuacja": "<p>Muzeum przygotowuje plakat: „Jaka część pasażerów przeżyła w każdej klasie?”. To porównanie trzech kategorii, więc pasuje wykres słupkowy (nie liniowy). Słupki mają mieć czytelne podpisy („1. klasa” …), oś w procentach i liczbę z wynikiem nad każdym słupkiem.</p><p>Jak bardzo klasa biletu wpływała na szansę przeżycia?</p>",
  "dane": "plik <code>titanic.csv</code> (<code>Pclass</code> — klasa 1–3, <code>Survived</code> 0/1).",
  "odpowiedz": "wykres słupkowy z podpisami klas, wartościami nad słupkami, tytułem i opisami osi oraz odsetek ocalałych w każdej klasie (1 miejsce) + jedno zdanie wniosku.",
  "wniosek": "W 1. klasie przeżyło 63.0% pasażerów, w 3. tylko 24.2% — klasa biletu wyraźnie zmieniała szansę przeżycia.",
  "stopnie": {
   "1": "import pandas as pd\nimport matplotlib.pyplot as plt\n\n",
   "2": "import pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv(\"titanic.csv\")\n# TODO: odsetek ocalałych w każdej klasie (w %)\nodsetek = ___\n\n# TODO: podpisy „1. klasa”, „2. klasa”, „3. klasa”; słupki w trzech kolorach\n# TODO: nad każdym słupkiem wartość z 1 miejscem i znakiem %\n# TODO: tytuł, opisy osi, zakres osi Y 0–75; wypisz odsetki (1 miejsce), pokaż wykres\n",
   "3": "import pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv(\"titanic.csv\")\nodsetek = df.groupby(\"Pclass\")[\"Survived\"].mean() * ___\netykiety = [f\"{k}. klasa\" for k in odsetek.___]\nplt.bar(etykiety, odsetek.values, color=[\"#2b6\", \"#e93\", \"#c33\"])\nfor i, v in enumerate(odsetek.values):\n    plt.text(i, v + 1, f\"{v:.1f}%\", ha=___)\nplt.title(\"Odsetek ocalałych wg klasy biletu\")\nplt.xlabel(\"klasa\")\nplt.ylabel(___)\nplt.ylim(0, ___)\nprint(odsetek.round(1))\nplt.show()\n",
   "4": "import pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv(\"titanic.csv\")\n# średnia z 0/1 = odsetek ocalałych; × 100 → procenty\nodsetek = df.groupby(\"Pclass\")[\"Survived\"].mean() * 100\n# lista podpisów z numerów klas\netykiety = [f\"{k}. klasa\" for k in odsetek.index]\nplt.bar(etykiety, odsetek.values, color=[\"#2b6\", \"#e93\", \"#c33\"])\n# text(x, y, napis) — i = numer słupka, v + 1 = trochę nad słupkiem\nfor i, v in enumerate(odsetek.values):\n    plt.___(i, v + 1, f\"{v:.1f}%\", ha=\"center\")\nplt.title(\"Odsetek ocalałych wg klasy biletu\")\nplt.xlabel(\"klasa\")\nplt.ylabel(\"ocaleni [%]\")\n# ylim(od, do) = zakres osi Y\nplt.___(0, 75)\nprint(odsetek.round(___))\nplt.show()\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-wizualizacja-12",
  "temat": "wizualizacja",
  "title": "Dzioby pingwinów w trzech okienkach",
  "difficulty": "hard",
  "html": "<p>Biolożka chce porównać długość dziobów trzech gatunków pingwinów. Trzy histogramy na jednym wykresie nachodzą na siebie, więc woli siatkę: ten sam histogram (15 przedziałów) osobno dla każdego gatunku, obok siebie, z nazwą gatunku nad każdym okienkiem i wspólnym tytułem.</p><p>Który gatunek ma wyraźnie krótszy dziób?</p><p><b>Dane:</b> zbiór <b>penguins</b> (<code>species</code>, <code>bill_length_mm</code>).</p><p><b>Odpowiedz:</b> siatka trzech histogramów z opisami osi, tytułami okienek i wspólnym tytułem oraz średnia długość dzioba każdego gatunku (1 miejsce) + jedno zdanie wniosku.</p>",
  "starter": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\np = sns.load_dataset(\"penguins\")\n# TODO: histogram długości dzioba osobno dla każdego gatunku (kolumny siatki), 15 przedziałów; zapamiętaj wynik w g\ng = ___\n\n# TODO: opisy osi, tytuły okienek = nazwa gatunku, wspólny tytuł całej figury\n# TODO: wypisz średnią długość dzioba każdego gatunku (1 miejsce), pokaż wykres\n",
  "solution": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\np = sns.load_dataset(\"penguins\")\ng = sns.displot(data=p, x=\"bill_length_mm\", col=\"species\", bins=15, height=3)\ng.set_axis_labels(\"długość dzioba [mm]\", \"liczba ptaków\")\ng.set_titles(\"{col_name}\")\ng.figure.suptitle(\"Długość dzioba wg gatunku\", y=1.05)\nprint(p.groupby(\"species\")[\"bill_length_mm\"].mean().round(1))\nplt.show()\n",
  "wynik": "species\nAdelie       38.8\nChinstrap    48.8\nGentoo       47.5\nName: bill_length_mm, dtype: float64\n",
  "kompendium": [
   "lex-viz-k-wiele",
   "lex-viz-k-rozklad"
  ],
  "wykres": true,
  "sytuacja": "<p>Biolożka chce porównać długość dziobów trzech gatunków pingwinów. Trzy histogramy na jednym wykresie nachodzą na siebie, więc woli siatkę: ten sam histogram (15 przedziałów) osobno dla każdego gatunku, obok siebie, z nazwą gatunku nad każdym okienkiem i wspólnym tytułem.</p><p>Który gatunek ma wyraźnie krótszy dziób?</p>",
  "dane": "zbiór <b>penguins</b> (<code>species</code>, <code>bill_length_mm</code>).",
  "odpowiedz": "siatka trzech histogramów z opisami osi, tytułami okienek i wspólnym tytułem oraz średnia długość dzioba każdego gatunku (1 miejsce) + jedno zdanie wniosku.",
  "wniosek": "Adelie mają wyraźnie krótsze dzioby (średnio 38.8 mm) niż Chinstrap (48.8 mm) i Gentoo (47.5 mm) — ich histogram leży najbardziej na lewo.",
  "stopnie": {
   "1": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\n",
   "2": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\np = sns.load_dataset(\"penguins\")\n# TODO: histogram długości dzioba osobno dla każdego gatunku (kolumny siatki), 15 przedziałów; zapamiętaj wynik w g\ng = ___\n\n# TODO: opisy osi, tytuły okienek = nazwa gatunku, wspólny tytuł całej figury\n# TODO: wypisz średnią długość dzioba każdego gatunku (1 miejsce), pokaż wykres\n",
   "3": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\np = sns.load_dataset(\"penguins\")\ng = sns.displot(data=p, x=\"bill_length_mm\", col=___, bins=___, height=3)\ng.set_axis_labels(\"długość dzioba [mm]\", ___)\ng.set_titles(\"{col_name}\")\ng.figure.___(\"Długość dzioba wg gatunku\", y=1.05)\nprint(p.groupby(\"species\")[\"bill_length_mm\"].mean().round(1))\nplt.show()\n",
   "4": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\np = sns.load_dataset(\"penguins\")\n# displot(..., col=kolumna) = osobne okienko dla każdej wartości tej kolumny\ng = sns.___(data=p, x=\"bill_length_mm\", col=\"species\", bins=15, height=3)\n# set_axis_labels(oś X, oś Y) — dla wszystkich okienek naraz\ng.set_axis_labels(\"długość dzioba [mm]\", \"liczba ptaków\")\n# {col_name} zostanie zastąpione nazwą gatunku\ng.set_titles(\"{___}\")\n# suptitle = wspólny tytuł nad całą figurą\ng.figure.suptitle(\"Długość dzioba wg gatunku\", y=1.05)\nprint(p.groupby(\"species\")[\"___\"].mean().round(1))\nplt.show()\n"
  }
 }
]);
