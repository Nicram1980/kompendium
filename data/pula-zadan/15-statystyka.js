// PULA ZADAŃ (tryb „Bez AI” generatora w Pracowni) — temat: Statystyka: opis i testy.
// AUTOGENEROWANE ze specyfikacji; „Ma wyjść” = prawdziwy wydruk rozwiązania wzorcowego. Każde zadanie samodzielne.
window.PULA_ZADAN = (window.PULA_ZADAN || []).concat([
 {
  "type": "exercise",
  "id": "pz-statystyka-01",
  "temat": "statystyka",
  "title": "Ile zarabia typowy pracownik?",
  "difficulty": "easy",
  "html": "<p>W małej firmie pracuje 7 osób. Sześć zarabia 5–7 tys. zł, a prezes 48 tys. zł. Ogłoszenie o pracy chwali się „średnią pensją”.</p><p>Jaka jest średnia, a jaka mediana — z prezesem i bez niego? Która liczba uczciwiej mówi o typowej pensji?</p><p><b>Dane:</b> tablica <code>pensje</code> (tys. zł; ostatnia to prezes) w kodzie startowym.</p><p><b>Odpowiedz:</b> średnia i mediana (2 miejsca) dla wszystkich i bez prezesa + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\npensje = np.array([5.2, 5.8, 6.1, 6.4, 7.0, 7.3, 48.0])\n\n# TODO: średnia i mediana wszystkich pensji (2 miejsca)\nprint(f\"Wszyscy:   średnia {___:.2f}, mediana {___:.2f}\")\n\n# TODO: to samo bez ostatniej pensji (prezesa)\n",
  "solution": "import numpy as np\npensje = np.array([5.2, 5.8, 6.1, 6.4, 7.0, 7.3, 48.0])\n\nprint(f\"Wszyscy:   średnia {np.mean(pensje):.2f}, mediana {np.median(pensje):.2f}\")\nbez = pensje[:-1]\nprint(f\"Bez szefa: średnia {np.mean(bez):.2f}, mediana {np.median(bez):.2f}\")\n",
  "wynik": "Wszyscy:   średnia 12.26, mediana 6.40\nBez szefa: średnia 6.30, mediana 6.25\n",
  "kompendium": [
   "pojecie-srednia",
   "pojecie-mediana"
  ],
  "wykres": false,
  "sytuacja": "<p>W małej firmie pracuje 7 osób. Sześć zarabia 5–7 tys. zł, a prezes 48 tys. zł. Ogłoszenie o pracy chwali się „średnią pensją”.</p><p>Jaka jest średnia, a jaka mediana — z prezesem i bez niego? Która liczba uczciwiej mówi o typowej pensji?</p>",
  "dane": "tablica <code>pensje</code> (tys. zł; ostatnia to prezes) w kodzie startowym.",
  "odpowiedz": "średnia i mediana (2 miejsca) dla wszystkich i bez prezesa + jedno zdanie wniosku.",
  "wniosek": "Prezes podbija średnią do 12.26 tys. zł, a mediana prawie się nie zmienia (6.40 z nim, 6.25 bez niego) — o typowej pensji uczciwiej mówi mediana.",
  "stopnie": {
   "1": "import numpy as np\npensje = np.array([5.2, 5.8, 6.1, 6.4, 7.0, 7.3, 48.0])\n\n",
   "2": "import numpy as np\npensje = np.array([5.2, 5.8, 6.1, 6.4, 7.0, 7.3, 48.0])\n\n# TODO: średnia i mediana wszystkich pensji (2 miejsca)\nprint(f\"Wszyscy:   średnia {___:.2f}, mediana {___:.2f}\")\n\n# TODO: to samo bez ostatniej pensji (prezesa)\n",
   "3": "import numpy as np\npensje = np.array([5.2, 5.8, 6.1, 6.4, 7.0, 7.3, 48.0])\n\nprint(f\"Wszyscy:   średnia {np.mean(pensje):.2f}, mediana {np.___(pensje):.2f}\")\nbez = pensje[___]\nprint(f\"Bez szefa: średnia {np.mean(___):.2f}, mediana {np.median(bez):.2f}\")\n",
   "4": "import numpy as np\npensje = np.array([5.2, 5.8, 6.1, 6.4, 7.0, 7.3, 48.0])\n\n# mean = średnia, median = wartość środkowa po posortowaniu\nprint(f\"Wszyscy:   średnia {np.mean(pensje):.2f}, mediana {np.median(___):.2f}\")\n# [:-1] = wszystko oprócz ostatniego elementu\nbez = pensje[:___]\nprint(f\"Bez szefa: średnia {np.___(bez):.2f}, mediana {np.median(bez):.2f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-statystyka-02",
  "temat": "statystyka",
  "title": "Kto dojeżdża przewidywalnie?",
  "difficulty": "easy",
  "html": "<p>Ola i Kuba przez 5 dni mierzyli czas dojazdu do pracy. Oboje mają tę samą średnią, ale Kuba narzeka, że nigdy nie wie, o której dojedzie.</p><p>Policz średnią, odchylenie standardowe i wariancję dla obojga. Kto jeździ bardziej przewidywalnie?</p><p><b>Dane:</b> tablice <code>ola</code> i <code>kuba</code> (minuty, 5 dni) w kodzie startowym.</p><p><b>Odpowiedz:</b> dla każdej osoby: średnia, odchylenie i wariancja z próby (2 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nola = np.array([20, 21, 19, 20, 20])\nkuba = np.array([10, 30, 15, 25, 20])\n\n# TODO: dla każdej osoby wypisz średnią, odchylenie i wariancję z próby (ddof=1), 2 miejsca\nfor imie, x in [(\"Ola\", ola), (\"Kuba\", kuba)]:\n    ___\n",
  "solution": "import numpy as np\nola = np.array([20, 21, 19, 20, 20])\nkuba = np.array([10, 30, 15, 25, 20])\n\nfor imie, x in [(\"Ola\", ola), (\"Kuba\", kuba)]:\n    print(f\"{imie}: średnia {x.mean():.2f}, odchylenie {np.std(x, ddof=1):.2f}, wariancja {np.var(x, ddof=1):.2f}\")\n",
  "wynik": "Ola: średnia 20.00, odchylenie 0.71, wariancja 0.50\nKuba: średnia 20.00, odchylenie 7.91, wariancja 62.50\n",
  "kompendium": [
   "pojecie-odchylenie-standardowe",
   "pojecie-wariancja"
  ],
  "wykres": false,
  "sytuacja": "<p>Ola i Kuba przez 5 dni mierzyli czas dojazdu do pracy. Oboje mają tę samą średnią, ale Kuba narzeka, że nigdy nie wie, o której dojedzie.</p><p>Policz średnią, odchylenie standardowe i wariancję dla obojga. Kto jeździ bardziej przewidywalnie?</p>",
  "dane": "tablice <code>ola</code> i <code>kuba</code> (minuty, 5 dni) w kodzie startowym.",
  "odpowiedz": "dla każdej osoby: średnia, odchylenie i wariancja z próby (2 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Oboje jadą średnio 20.00 min, ale Ola jest przewidywalna (odchylenie 0.71 min), a czas Kuby skacze typowo o 7.91 min.",
  "stopnie": {
   "1": "import numpy as np\nola = np.array([20, 21, 19, 20, 20])\nkuba = np.array([10, 30, 15, 25, 20])\n\n",
   "2": "import numpy as np\nola = np.array([20, 21, 19, 20, 20])\nkuba = np.array([10, 30, 15, 25, 20])\n\n# TODO: dla każdej osoby wypisz średnią, odchylenie i wariancję z próby (ddof=1), 2 miejsca\nfor imie, x in [(\"Ola\", ola), (\"Kuba\", kuba)]:\n    ___\n",
   "3": "import numpy as np\nola = np.array([20, 21, 19, 20, 20])\nkuba = np.array([10, 30, 15, 25, 20])\n\nfor imie, x in [(\"Ola\", ola), (\"Kuba\", ___)]:\n    print(f\"{imie}: średnia {x.___():.2f}, odchylenie {np.std(x, ddof=___):.2f}, wariancja {np.___(x, ddof=1):.2f}\")\n",
   "4": "import numpy as np\nola = np.array([20, 21, 19, 20, 20])\nkuba = np.array([10, 30, 15, 25, 20])\n\n# pętla po parach (imię, tablica) — ten sam rachunek dla dwóch osób\nfor imie, x in [(\"Ola\", ola), (\"Kuba\", kuba)]:\n    # std = odchylenie standardowe, var = wariancja; ddof=1 = „z próby” (dzielenie przez n − 1)\n    print(f\"{imie}: średnia {x.mean():.2f}, odchylenie {np.___(x, ddof=1):.2f}, wariancja {np.var(x, ddof=___):.2f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-statystyka-03",
  "temat": "statystyka",
  "title": "Jaka pogoda była „typowa”?",
  "difficulty": "easy",
  "html": "<p>Prowadzisz przydomową stację pogodową. Chcesz opisać temperatury maksymalne z 14 dni bez skrajnych wartości: między jakimi temperaturami mieściła się środkowa połowa dni (kwartyle), jaka była mediana i jaki był cały rozrzut od najzimniejszego do najcieplejszego dnia.</p><p><b>Dane:</b> ramka <code>df_pogoda</code> (kolumna <code>temp_max</code>), gotowa na stronie.</p><p><b>Odpowiedz:</b> Q1, mediana i Q3, rozstęp ćwiartkowy (IQR) i rozstęp max − min (2 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\n# TODO: kwartyle 25%, 50%, 75% kolumny temp_max\nq = ___\n\n# TODO: wypisz je (2 miejsca), IQR = Q3 − Q1 i rozstęp = max − min\n",
  "solution": "# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\nq = df_pogoda[\"temp_max\"].quantile([0.25, 0.5, 0.75])\nprint(q.round(2))\nprint(f\"IQR: {q[0.75] - q[0.25]:.2f}\")\nprint(f\"Rozstęp: {df_pogoda['temp_max'].max() - df_pogoda['temp_max'].min():.2f}\")\n",
  "wynik": "0.25     7.60\n0.50    11.00\n0.75    12.23\nName: temp_max, dtype: float64\nIQR: 4.63\nRozstęp: 8.70\n",
  "kompendium": [
   "pojecie-percentyl"
  ],
  "wykres": false,
  "sytuacja": "<p>Prowadzisz przydomową stację pogodową. Chcesz opisać temperatury maksymalne z 14 dni bez skrajnych wartości: między jakimi temperaturami mieściła się środkowa połowa dni (kwartyle), jaka była mediana i jaki był cały rozrzut od najzimniejszego do najcieplejszego dnia.</p>",
  "dane": "ramka <code>df_pogoda</code> (kolumna <code>temp_max</code>), gotowa na stronie.",
  "odpowiedz": "Q1, mediana i Q3, rozstęp ćwiartkowy (IQR) i rozstęp max − min (2 miejsca) + jedno zdanie wniosku.",
  "wniosek": "W środkowej połowie dni maksymalna temperatura mieściła się między 7.60 a 12.23 stopnia (IQR 4.63), mediana to 11.00, a cały rozrzut wynosił 8.70 stopnia.",
  "stopnie": {
   "1": "# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\n",
   "2": "# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\n# TODO: kwartyle 25%, 50%, 75% kolumny temp_max\nq = ___\n\n# TODO: wypisz je (2 miejsca), IQR = Q3 − Q1 i rozstęp = max − min\n",
   "3": "# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\nq = df_pogoda[\"temp_max\"].quantile([0.25, ___, 0.75])\nprint(q.round(2))\nprint(f\"IQR: {q[___] - q[0.25]:.2f}\")\nprint(f\"Rozstęp: {df_pogoda['temp_max'].___() - df_pogoda['temp_max'].min():.2f}\")\n",
   "4": "# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\n\n# quantile([0.25, 0.5, 0.75]) = Q1, mediana, Q3 naraz\nq = df_pogoda[\"temp_max\"].___([0.25, 0.5, 0.75])\nprint(q.round(2))\n# q[0.75] = Q3, q[0.25] = Q1\nprint(f\"IQR: {q[0.75] - q[___]:.2f}\")\nprint(f\"Rozstęp: {df_pogoda['temp_max'].max() - df_pogoda['temp_max'].___():.2f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-statystyka-04",
  "temat": "statystyka",
  "title": "Co bardziej wpływa na cenę mieszkania?",
  "difficulty": "easy",
  "html": "<p>Agent nieruchomości twierdzi, że o cenie decyduje głównie metraż, a odległość od rynku ma mniejsze znaczenie. Korelacja (od −1 do 1) mówi, czy dwie cechy rosną razem (plus) czy jedna rośnie, gdy druga maleje (minus).</p><p>Policz korelację metrażu z ceną i odległości z ceną. Czy agent ma rację?</p><p><b>Dane:</b> ramka <code>df_mieszkania</code> (<code>metraz</code>, <code>odleglosc_km</code>, <code>cena_tys</code>, …), gotowa na stronie.</p><p><b>Odpowiedz:</b> dwie korelacje (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n# TODO: korelacja metrażu z ceną\nr1 = ___\n\n# TODO: korelacja odległości od rynku z ceną\n# TODO: wypisz obie (3 miejsca)\n",
  "solution": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nr1 = df_mieszkania[\"metraz\"].corr(df_mieszkania[\"cena_tys\"])\nr2 = df_mieszkania[\"odleglosc_km\"].corr(df_mieszkania[\"cena_tys\"])\nprint(f\"metraż–cena: {r1:.3f}\")\nprint(f\"odległość–cena: {r2:.3f}\")\n",
  "wynik": "metraż–cena: 0.895\nodległość–cena: -0.292\n",
  "kompendium": [
   "pojecie-korelacja",
   "lex-st-k-korelacja"
  ],
  "wykres": false,
  "sytuacja": "<p>Agent nieruchomości twierdzi, że o cenie decyduje głównie metraż, a odległość od rynku ma mniejsze znaczenie. Korelacja (od −1 do 1) mówi, czy dwie cechy rosną razem (plus) czy jedna rośnie, gdy druga maleje (minus).</p><p>Policz korelację metrażu z ceną i odległości z ceną. Czy agent ma rację?</p>",
  "dane": "ramka <code>df_mieszkania</code> (<code>metraz</code>, <code>odleglosc_km</code>, <code>cena_tys</code>, …), gotowa na stronie.",
  "odpowiedz": "dwie korelacje (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Agent ma rację: metraż i cena są silnie powiązane (0.895), a odległość od rynku obniża cenę tylko słabo (-0.292).",
  "stopnie": {
   "1": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n",
   "2": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n# TODO: korelacja metrażu z ceną\nr1 = ___\n\n# TODO: korelacja odległości od rynku z ceną\n# TODO: wypisz obie (3 miejsca)\n",
   "3": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\nr1 = df_mieszkania[\"metraz\"].corr(df_mieszkania[___])\nr2 = df_mieszkania[___].corr(df_mieszkania[\"cena_tys\"])\nprint(f\"metraż–cena: {r1:.3f}\")\nprint(f\"odległość–cena: {___:.3f}\")\n",
   "4": "# df_mieszkania — 30 mieszkań (ramka gotowa na stronie)\n\n# kolumna.corr(druga_kolumna) = korelacja Pearsona dwóch kolumn\nr1 = df_mieszkania[\"metraz\"].___(df_mieszkania[\"cena_tys\"])\nr2 = df_mieszkania[\"odleglosc_km\"].corr(df_mieszkania[\"___\"])\nprint(f\"metraż–cena: {r1:.3f}\")\nprint(f\"odległość–cena: {r2:.3f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-statystyka-05",
  "temat": "statystyka",
  "title": "Czy palacze dają inne napiwki?",
  "difficulty": "easy",
  "html": "<p>Kelnerka ma wrażenie, że goście z sali dla palących zostawiają wyższe napiwki. Zanim zrobi test statystyczny, chce po prostu porównać średnie napiwki obu grup.</p><p>Ile wynosi średni napiwek palących i niepalących i jak duża jest różnica?</p><p><b>Dane:</b> zbiór <b>tips</b> (<code>sns.load_dataset(\"tips\")</code>; <code>smoker</code> — Yes / No, <code>tip</code> — napiwek w $).</p><p><b>Odpowiedz:</b> średni napiwek w obu grupach i różnica palący − niepalący (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\n# TODO: średni napiwek w każdej grupie (palący / niepalący)\nsr = ___\n\n# TODO: wypisz średnie (3 miejsca) i różnicę: palący − niepalący\n",
  "solution": "import seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\nsr = tips.groupby(\"smoker\", observed=True)[\"tip\"].mean()\nprint(sr.round(3))\nprint(f\"Różnica: {sr['Yes'] - sr['No']:.3f}\")\n",
  "wynik": "smoker\nNo     2.992\nYes    3.009\nName: tip, dtype: float64\nRóżnica: 0.017\n",
  "kompendium": [
   "pojecie-srednia",
   "pojecie-mediana"
  ],
  "wykres": false,
  "sytuacja": "<p>Kelnerka ma wrażenie, że goście z sali dla palących zostawiają wyższe napiwki. Zanim zrobi test statystyczny, chce po prostu porównać średnie napiwki obu grup.</p><p>Ile wynosi średni napiwek palących i niepalących i jak duża jest różnica?</p>",
  "dane": "zbiór <b>tips</b> (<code>sns.load_dataset(\"tips\")</code>; <code>smoker</code> — Yes / No, <code>tip</code> — napiwek w $).",
  "odpowiedz": "średni napiwek w obu grupach i różnica palący − niepalący (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Palący zostawiają średnio 3.009 $, niepalący 2.992 $ — różnica to tylko 0.017 $, więc wrażenie kelnerki się nie potwierdza.",
  "stopnie": {
   "1": "import seaborn as sns\n\n",
   "2": "import seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\n# TODO: średni napiwek w każdej grupie (palący / niepalący)\nsr = ___\n\n# TODO: wypisz średnie (3 miejsca) i różnicę: palący − niepalący\n",
   "3": "import seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\nsr = tips.groupby(___, observed=True)[\"tip\"].___()\nprint(sr.round(3))\nprint(f\"Różnica: {sr['Yes'] - sr[___]:.3f}\")\n",
   "4": "import seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\n# średnia napiwku osobno w grupie Yes i No\nsr = tips.groupby(\"smoker\", observed=True)[\"___\"].mean()\nprint(sr.round(3))\n# sr['Yes'] = średnia palących\nprint(f\"Różnica: {sr['___'] - sr['No']:.3f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-statystyka-06",
  "temat": "statystyka",
  "title": "Jak pewna jest średnia dojazdu?",
  "difficulty": "medium",
  "html": "<p>Masz 20 zmierzonych dojazdów do pracy i liczysz średni czas. Ale to tylko próbka — przy innych 20 dojazdach wyszłoby trochę inaczej. Przedział ufności 95% mówi, w jakim zakresie najpewniej leży „prawdziwa” średnia.</p><p>Jaka jest średnia i w jakim przedziale prawdopodobnie leży prawdziwa średnia?</p><p><b>Dane:</b> ramka <code>df_dojazdy</code> (kolumna <code>czas_min</code>), gotowa na stronie.</p><p><b>Odpowiedz:</b> średnia i 95% przedział ufności (2 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\n# df_dojazdy — 20 przejazdów (ramka gotowa na stronie)\nfrom scipy import stats\n\nx = df_dojazdy[\"czas_min\"]\n# TODO: liczba pomiarów, średnia i błąd standardowy: odchylenie (ddof=1) / pierwiastek z n\nn = ___\n\n# TODO: 95% przedział ufności z rozkładu t: stats.t.interval(0.95, df=n - 1, loc=średnia, scale=błąd)\n# TODO: wypisz średnią i przedział (2 miejsca)\n",
  "solution": "import numpy as np\n# df_dojazdy — 20 przejazdów (ramka gotowa na stronie)\nfrom scipy import stats\n\nx = df_dojazdy[\"czas_min\"]\nn = len(x)\nsrednia = x.mean()\nse = x.std(ddof=1) / np.sqrt(n)\nlo, hi = stats.t.interval(0.95, df=n - 1, loc=srednia, scale=se)\nprint(f\"Średnia: {srednia:.2f} min\")\nprint(f\"95% CI: {lo:.2f} – {hi:.2f}\")\n",
  "wynik": "Średnia: 22.70 min\n95% CI: 18.28 – 27.12\n",
  "kompendium": [
   "pojecie-przedzial-ufnosci",
   "lex-st-k-przedzialy"
  ],
  "wykres": false,
  "sytuacja": "<p>Masz 20 zmierzonych dojazdów do pracy i liczysz średni czas. Ale to tylko próbka — przy innych 20 dojazdach wyszłoby trochę inaczej. Przedział ufności 95% mówi, w jakim zakresie najpewniej leży „prawdziwa” średnia.</p><p>Jaka jest średnia i w jakim przedziale prawdopodobnie leży prawdziwa średnia?</p>",
  "dane": "ramka <code>df_dojazdy</code> (kolumna <code>czas_min</code>), gotowa na stronie.",
  "odpowiedz": "średnia i 95% przedział ufności (2 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Średni dojazd to 22.70 min; z 95-procentową pewnością prawdziwa średnia leży między 18.28 a 27.12 min — przy 20 pomiarach to dość szeroki zakres.",
  "stopnie": {
   "1": "import numpy as np\n# df_dojazdy — 20 przejazdów (ramka gotowa na stronie)\nfrom scipy import stats\n\n",
   "2": "import numpy as np\n# df_dojazdy — 20 przejazdów (ramka gotowa na stronie)\nfrom scipy import stats\n\nx = df_dojazdy[\"czas_min\"]\n# TODO: liczba pomiarów, średnia i błąd standardowy: odchylenie (ddof=1) / pierwiastek z n\nn = ___\n\n# TODO: 95% przedział ufności z rozkładu t: stats.t.interval(0.95, df=n - 1, loc=średnia, scale=błąd)\n# TODO: wypisz średnią i przedział (2 miejsca)\n",
   "3": "import numpy as np\n# df_dojazdy — 20 przejazdów (ramka gotowa na stronie)\nfrom scipy import stats\n\nx = df_dojazdy[\"czas_min\"]\nn = len(x)\nsrednia = x.___()\nse = x.std(ddof=1) / np.___(n)\nlo, hi = stats.t.interval(0.95, df=n - ___, loc=srednia, scale=___)\nprint(f\"Średnia: {srednia:.2f} min\")\nprint(f\"95% CI: {lo:.2f} – {hi:.2f}\")\n",
   "4": "import numpy as np\n# df_dojazdy — 20 przejazdów (ramka gotowa na stronie)\nfrom scipy import stats\n\nx = df_dojazdy[\"czas_min\"]\nn = len(x)\nsrednia = x.mean()\n# błąd standardowy = odchylenie / √n — im więcej pomiarów, tym mniejszy\nse = x.std(ddof=___) / np.sqrt(n)\n# 0.95 = poziom ufności; df = n − 1; loc = środek (średnia); scale = błąd standardowy\nlo, hi = stats.t.interval(0.95, df=n - 1, loc=___, scale=se)\nprint(f\"Średnia: {srednia:.2f} min\")\nprint(f\"95% CI: {lo:.2f} – {___:.2f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-statystyka-07",
  "temat": "statystyka",
  "title": "Lunch czy kolacja — różnica istotna czy przypadkowa?",
  "difficulty": "medium",
  "html": "<p>Właściciel restauracji widzi, że rachunki przy kolacji są średnio wyższe niż przy lunchu. Zastanawia się, czy taka różnica mogła wyjść przypadkiem w tych akurat danych. Test t odpowiada liczbą p: jeśli p jest mniejsze niż 0.05, różnicę uznajemy za istotną statystycznie — raczej nie jest dziełem przypadku (choć pewności to nie daje).</p><p><b>Dane:</b> zbiór <b>tips</b> (<code>time</code> — Lunch / Dinner, <code>total_bill</code> — rachunek w $).</p><p><b>Odpowiedz:</b> średnie rachunki obu grup (2 miejsca), statystyka t (3 miejsca), p (4 miejsca) i werdykt + jedno zdanie wniosku.</p>",
  "starter": "import seaborn as sns\nfrom scipy import stats\n\ntips = sns.load_dataset(\"tips\")\n# TODO: rachunki z lunchu (a) i z kolacji (b)\na = ___\n\n# TODO: test t Welcha: stats.ttest_ind(a, b, equal_var=False)\n# TODO: wypisz średnie (2 miejsca), t (3 miejsca), p (4 miejsca) i werdykt dla progu 0.05\n",
  "solution": "import seaborn as sns\nfrom scipy import stats\n\ntips = sns.load_dataset(\"tips\")\na = tips.loc[tips[\"time\"] == \"Lunch\", \"total_bill\"]\nb = tips.loc[tips[\"time\"] == \"Dinner\", \"total_bill\"]\nt, p = stats.ttest_ind(a, b, equal_var=False)\nprint(f\"Lunch {a.mean():.2f}, Dinner {b.mean():.2f}\")\nprint(f\"t = {t:.3f}, p = {p:.4f}\")\nprint(\"różnica istotna\" if p < 0.05 else \"brak podstaw, by mówić o różnicy\")\n",
  "wynik": "Lunch 17.17, Dinner 20.80\nt = -3.123, p = 0.0022\nróżnica istotna\n",
  "kompendium": [
   "pojecie-test-t",
   "pojecie-hipoteza-zerowa"
  ],
  "wykres": false,
  "sytuacja": "<p>Właściciel restauracji widzi, że rachunki przy kolacji są średnio wyższe niż przy lunchu. Zastanawia się, czy taka różnica mogła wyjść przypadkiem w tych akurat danych. Test t odpowiada liczbą p: jeśli p jest mniejsze niż 0.05, różnicę uznajemy za istotną statystycznie — raczej nie jest dziełem przypadku (choć pewności to nie daje).</p>",
  "dane": "zbiór <b>tips</b> (<code>time</code> — Lunch / Dinner, <code>total_bill</code> — rachunek w $).",
  "odpowiedz": "średnie rachunki obu grup (2 miejsca), statystyka t (3 miejsca), p (4 miejsca) i werdykt + jedno zdanie wniosku.",
  "wniosek": "Kolacja jest średnio droższa (20.80 wobec 17.17 $), a p = 0.0022 jest dużo mniejsze od 0.05 — to raczej nie przypadek.",
  "stopnie": {
   "1": "import seaborn as sns\nfrom scipy import stats\n\n",
   "2": "import seaborn as sns\nfrom scipy import stats\n\ntips = sns.load_dataset(\"tips\")\n# TODO: rachunki z lunchu (a) i z kolacji (b)\na = ___\n\n# TODO: test t Welcha: stats.ttest_ind(a, b, equal_var=False)\n# TODO: wypisz średnie (2 miejsca), t (3 miejsca), p (4 miejsca) i werdykt dla progu 0.05\n",
   "3": "import seaborn as sns\nfrom scipy import stats\n\ntips = sns.load_dataset(\"tips\")\na = tips.loc[tips[\"time\"] == \"Lunch\", ___]\nb = tips.loc[tips[\"time\"] == ___, \"total_bill\"]\nt, p = stats.ttest_ind(a, b, equal_var=___)\nprint(f\"Lunch {a.mean():.2f}, Dinner {b.mean():.2f}\")\nprint(f\"t = {t:.3f}, p = {p:.4f}\")\nprint(\"różnica istotna\" if p < ___ else \"brak podstaw, by mówić o różnicy\")\n",
   "4": "import seaborn as sns\nfrom scipy import stats\n\ntips = sns.load_dataset(\"tips\")\n# loc[warunek, kolumna] = wartości kolumny z wierszy spełniających warunek\na = tips.loc[tips[\"time\"] == \"Lunch\", \"total_bill\"]\nb = tips.loc[tips[\"time\"] == \"Dinner\", \"___\"]\n# equal_var=False = wersja Welcha (nie zakłada równych rozrzutów)\nt, p = stats.___(a, b, equal_var=False)\nprint(f\"Lunch {a.mean():.2f}, Dinner {b.mean():.2f}\")\nprint(f\"t = {t:.3f}, p = {p:.4f}\")\nprint(\"różnica istotna\" if p ___ 0.05 else \"brak podstaw, by mówić o różnicy\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-statystyka-08",
  "temat": "statystyka",
  "title": "Czy restauracja dotrzymuje obietnicy?",
  "difficulty": "medium",
  "html": "<p>Restauracja obiecuje: „zamówienie gotowe średnio w 15 minut”. Zmierzyłeś czas 12 zamówień i wychodzi trochę więcej. Czy to dowód, że obietnica jest nieprawdziwa, czy zwykłe wahania? Próg istotności: 0.05.</p><p><b>Dane:</b> tablica <code>czas</code> (minuty, 12 zamówień) w kodzie startowym.</p><p><b>Odpowiedz:</b> średnia (2 miejsca), statystyka t (3 miejsca), p (4 miejsca) i werdykt + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nfrom scipy import stats\nczas = np.array([14.2, 15.8, 13.9, 16.4, 15.1, 17.0, 14.8, 15.9, 16.2, 15.5, 14.1, 16.8])\n\n# TODO: średnia czasu (2 miejsca)\nprint(f\"Średnia: {___:.2f}\")\n\n# TODO: test t jednej próby względem 15 minut: stats.ttest_1samp(czas, 15)\n# TODO: wypisz t (3 miejsca), p (4 miejsca) i werdykt dla progu 0.05\n",
  "solution": "import numpy as np\nfrom scipy import stats\nczas = np.array([14.2, 15.8, 13.9, 16.4, 15.1, 17.0, 14.8, 15.9, 16.2, 15.5, 14.1, 16.8])\n\nprint(f\"Średnia: {czas.mean():.2f}\")\nt, p = stats.ttest_1samp(czas, 15)\nprint(f\"t = {t:.3f}, p = {p:.4f}\")\nprint(\"średnia różni się od 15 min\" if p < 0.05 else \"dane nie przeczą obietnicy 15 min\")\n",
  "wynik": "Średnia: 15.47\nt = 1.553, p = 0.1486\ndane nie przeczą obietnicy 15 min\n",
  "kompendium": [
   "pojecie-test-t-jednej-proby"
  ],
  "wykres": false,
  "sytuacja": "<p>Restauracja obiecuje: „zamówienie gotowe średnio w 15 minut”. Zmierzyłeś czas 12 zamówień i wychodzi trochę więcej. Czy to dowód, że obietnica jest nieprawdziwa, czy zwykłe wahania? Próg istotności: 0.05.</p>",
  "dane": "tablica <code>czas</code> (minuty, 12 zamówień) w kodzie startowym.",
  "odpowiedz": "średnia (2 miejsca), statystyka t (3 miejsca), p (4 miejsca) i werdykt + jedno zdanie wniosku.",
  "wniosek": "Średnio wyszło 15.47 min, ale p = 0.1486 jest większe od 0.05 — dane nie przeczą obietnicy 15 minut, różnica może być przypadkiem.",
  "stopnie": {
   "1": "import numpy as np\nfrom scipy import stats\nczas = np.array([14.2, 15.8, 13.9, 16.4, 15.1, 17.0, 14.8, 15.9, 16.2, 15.5, 14.1, 16.8])\n\n",
   "2": "import numpy as np\nfrom scipy import stats\nczas = np.array([14.2, 15.8, 13.9, 16.4, 15.1, 17.0, 14.8, 15.9, 16.2, 15.5, 14.1, 16.8])\n\n# TODO: średnia czasu (2 miejsca)\nprint(f\"Średnia: {___:.2f}\")\n\n# TODO: test t jednej próby względem 15 minut: stats.ttest_1samp(czas, 15)\n# TODO: wypisz t (3 miejsca), p (4 miejsca) i werdykt dla progu 0.05\n",
   "3": "import numpy as np\nfrom scipy import stats\nczas = np.array([14.2, 15.8, 13.9, 16.4, 15.1, 17.0, 14.8, 15.9, 16.2, 15.5, 14.1, 16.8])\n\nprint(f\"Średnia: {czas.___():.2f}\")\nt, p = stats.ttest_1samp(czas, ___)\nprint(f\"t = {t:.3f}, p = {p:.4f}\")\nprint(\"średnia różni się od 15 min\" if ___ else \"dane nie przeczą obietnicy 15 min\")\n",
   "4": "import numpy as np\nfrom scipy import stats\nczas = np.array([14.2, 15.8, 13.9, 16.4, 15.1, 17.0, 14.8, 15.9, 16.2, 15.5, 14.1, 16.8])\n\nprint(f\"Średnia: {czas.mean():.2f}\")\n# ttest_1samp(dane, obiecana_średnia) — czy średnia z danych może być równa obiecanej?\nt, p = stats.___(czas, 15)\nprint(f\"t = {t:.3f}, p = {p:.4f}\")\n# p < 0.05 → różnica istotna\nprint(\"średnia różni się od 15 min\" if p < ___ else \"dane nie przeczą obietnicy 15 min\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-statystyka-09",
  "temat": "statystyka",
  "title": "Czy płeć miała znaczenie na Titanicu?",
  "difficulty": "medium",
  "html": "<p>Mówi się, że na Titanicu obowiązywała zasada „najpierw kobiety i dzieci”. Chcesz to sprawdzić w danych: ułóż tabelkę płeć × przeżył/nie przeżył i zbadaj testem chi-kwadrat, czy płeć i przeżycie są ze sobą powiązane.</p><p><b>Dane:</b> plik <code>titanic.csv</code> (<code>Sex</code>, <code>Survived</code> 0/1).</p><p><b>Odpowiedz:</b> tabelka liczności płeć × przeżycie, statystyka chi² (2 miejsca), liczba stopni swobody i p + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\nfrom scipy import stats\n\ndf = pd.read_csv(\"titanic.csv\")\n# TODO: tabelka liczności: wiersze = płeć, kolumny = przeżycie\ntabela = ___\n\n# TODO: wypisz tabelkę; test chi-kwadrat: stats.chi2_contingency(tabela) zwraca chi2, p, stopnie swobody, oczekiwane\n# TODO: wypisz chi2 (2 miejsca), stopnie swobody i p\n",
  "solution": "import pandas as pd\nfrom scipy import stats\n\ndf = pd.read_csv(\"titanic.csv\")\ntabela = pd.crosstab(df[\"Sex\"], df[\"Survived\"])\nprint(tabela)\nchi2, p, dof, oczek = stats.chi2_contingency(tabela)\nprint(f\"chi2 = {chi2:.2f}, df = {dof}, p = {p:.2e}\")\n",
  "wynik": "Survived    0    1\nSex               \nfemale     81  233\nmale      468  109\nchi2 = 260.72, df = 1, p = 1.20e-58\n",
  "kompendium": [
   "pojecie-test-chi-kwadrat"
  ],
  "wykres": false,
  "sytuacja": "<p>Mówi się, że na Titanicu obowiązywała zasada „najpierw kobiety i dzieci”. Chcesz to sprawdzić w danych: ułóż tabelkę płeć × przeżył/nie przeżył i zbadaj testem chi-kwadrat, czy płeć i przeżycie są ze sobą powiązane.</p>",
  "dane": "plik <code>titanic.csv</code> (<code>Sex</code>, <code>Survived</code> 0/1).",
  "odpowiedz": "tabelka liczności płeć × przeżycie, statystyka chi² (2 miejsca), liczba stopni swobody i p + jedno zdanie wniosku.",
  "wniosek": "Przeżyło 233 kobiet i tylko 109 mężczyzn, choć mężczyzn było dużo więcej; p = 1.20e-58 to praktycznie zero — płeć była silnie związana z przeżyciem.",
  "stopnie": {
   "1": "import pandas as pd\nfrom scipy import stats\n\n",
   "2": "import pandas as pd\nfrom scipy import stats\n\ndf = pd.read_csv(\"titanic.csv\")\n# TODO: tabelka liczności: wiersze = płeć, kolumny = przeżycie\ntabela = ___\n\n# TODO: wypisz tabelkę; test chi-kwadrat: stats.chi2_contingency(tabela) zwraca chi2, p, stopnie swobody, oczekiwane\n# TODO: wypisz chi2 (2 miejsca), stopnie swobody i p\n",
   "3": "import pandas as pd\nfrom scipy import stats\n\ndf = pd.read_csv(\"titanic.csv\")\ntabela = pd.crosstab(df[___], df[___])\nprint(tabela)\nchi2, p, dof, oczek = stats.___(tabela)\nprint(f\"chi2 = {chi2:.2f}, df = {dof}, p = {p:.2e}\")\n",
   "4": "import pandas as pd\nfrom scipy import stats\n\ndf = pd.read_csv(\"titanic.csv\")\n# crosstab(kolumna_wierszy, kolumna_kolumn) = ile razy występuje każda para\ntabela = pd.___(df[\"Sex\"], df[\"Survived\"])\nprint(tabela)\n# wynik testu to 4 rzeczy naraz — rozpakowujemy je do 4 zmiennych\nchi2, p, dof, oczek = stats.chi2_contingency(___)\nprint(f\"chi2 = {chi2:.2f}, df = {dof}, p = {p:.2e}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-statystyka-10",
  "temat": "statystyka",
  "title": "Trzy gatunki pingwinów — czy ważą tyle samo?",
  "difficulty": "medium",
  "html": "<p>Biolożka porównuje masę ciała trzech gatunków pingwinów. Test t porównuje tylko dwie grupy — przy trzech używa się analizy wariancji (ANOVA), która pyta: czy choć jedna grupa ma wyraźnie inną średnią? Pingwiny bez zmierzonej masy trzeba pominąć.</p><p><b>Dane:</b> zbiór <b>penguins</b> (<code>species</code>, <code>body_mass_g</code>; są braki).</p><p><b>Odpowiedz:</b> średnia masa każdego gatunku (pełne gramy), statystyka F (1 miejsce) i p + jedno zdanie wniosku.</p>",
  "starter": "import seaborn as sns\nfrom scipy import stats\n\n# TODO: wczytaj pingwiny bez braków masy\np = ___\n\n# TODO: średnia masa każdego gatunku (pełne gramy)\n# TODO: lista mas osobno dla każdego gatunku → stats.f_oneway(…); wypisz F (1 miejsce) i p\n",
  "solution": "import seaborn as sns\nfrom scipy import stats\n\np = sns.load_dataset(\"penguins\").dropna(subset=[\"body_mass_g\"])\nprint(p.groupby(\"species\")[\"body_mass_g\"].mean().round(0))\ngrupy = [g[\"body_mass_g\"] for _, g in p.groupby(\"species\")]\nF, pval = stats.f_oneway(*grupy)\nprint(f\"F = {F:.1f}, p = {pval:.2e}\")\n",
  "wynik": "species\nAdelie       3701.0\nChinstrap    3733.0\nGentoo       5076.0\nName: body_mass_g, dtype: float64\nF = 343.6, p = 2.89e-82\n",
  "kompendium": [
   "pojecie-anova"
  ],
  "wykres": false,
  "sytuacja": "<p>Biolożka porównuje masę ciała trzech gatunków pingwinów. Test t porównuje tylko dwie grupy — przy trzech używa się analizy wariancji (ANOVA), która pyta: czy choć jedna grupa ma wyraźnie inną średnią? Pingwiny bez zmierzonej masy trzeba pominąć.</p>",
  "dane": "zbiór <b>penguins</b> (<code>species</code>, <code>body_mass_g</code>; są braki).",
  "odpowiedz": "średnia masa każdego gatunku (pełne gramy), statystyka F (1 miejsce) i p + jedno zdanie wniosku.",
  "wniosek": "Gentoo są wyraźnie cięższe (5076.0 g) od Adelie (3701.0 g) i Chinstrap (3733.0 g); F = 343.6, a p jest praktycznie zerem — różnica nie jest przypadkiem.",
  "stopnie": {
   "1": "import seaborn as sns\nfrom scipy import stats\n\n",
   "2": "import seaborn as sns\nfrom scipy import stats\n\n# TODO: wczytaj pingwiny bez braków masy\np = ___\n\n# TODO: średnia masa każdego gatunku (pełne gramy)\n# TODO: lista mas osobno dla każdego gatunku → stats.f_oneway(…); wypisz F (1 miejsce) i p\n",
   "3": "import seaborn as sns\nfrom scipy import stats\n\np = sns.load_dataset(\"penguins\").dropna(subset=[___])\nprint(p.groupby(\"species\")[\"body_mass_g\"].___().round(0))\ngrupy = [g[\"body_mass_g\"] for _, g in p.groupby(___)]\nF, pval = stats.f_oneway(*___)\nprint(f\"F = {F:.1f}, p = {pval:.2e}\")\n",
   "4": "import seaborn as sns\nfrom scipy import stats\n\np = sns.load_dataset(\"penguins\").dropna(subset=[\"body_mass_g\"])\nprint(p.groupby(\"species\")[\"body_mass_g\"].mean().round(___))\n# pętla po grupach: dla każdego gatunku bierzemy kolumnę mas → lista trzech serii\ngrupy = [g[\"body_mass_g\"] for _, g in p.groupby(\"species\")]\n# * „rozpakowuje” listę: f_oneway(grupa1, grupa2, grupa3)\nF, pval = stats.___(*grupy)\nprint(f\"F = {F:.1f}, p = {pval:.2e}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-statystyka-11",
  "temat": "statystyka",
  "title": "Deszcz i wilgotność — związek czy przypadek?",
  "difficulty": "medium",
  "html": "<p>Na stacji pogodowej widać, że w deszczowe dni wilgotność powietrza jest wyższa. Masz jednak tylko 14 dni pomiarów — przy tak małej liczbie danych związek może wyjść przypadkiem. Sprawdzasz dwiema korelacjami (zwykłą Pearsona i „rangową” Spearmana) wraz z p (próg 0.05).</p><p><b>Dane:</b> ramka <code>df_pogoda</code> (<code>opad_mm</code>, <code>wilgotnosc</code>), gotowa na stronie.</p><p><b>Odpowiedz:</b> obie korelacje (3 miejsca) i ich p (4 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\nfrom scipy import stats\n\nx, y = df_pogoda[\"opad_mm\"], df_pogoda[\"wilgotnosc\"]\n# TODO: korelacja Pearsona z p: stats.pearsonr(x, y)\nr, p = ___\n\n# TODO: korelacja Spearmana z p: stats.spearmanr(x, y)\n# TODO: wypisz oba r (3 miejsca) i oba p (4 miejsca)\n",
  "solution": "# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\nfrom scipy import stats\n\nx, y = df_pogoda[\"opad_mm\"], df_pogoda[\"wilgotnosc\"]\nr, p = stats.pearsonr(x, y)\nrs, ps = stats.spearmanr(x, y)\nprint(f\"Pearson:  r = {r:.3f}, p = {p:.4f}\")\nprint(f\"Spearman: r = {rs:.3f}, p = {ps:.4f}\")\n",
  "wynik": "Pearson:  r = 0.805, p = 0.0005\nSpearman: r = 0.801, p = 0.0006\n",
  "kompendium": [
   "pojecie-korelacja",
   "lex-st-k-korelacja",
   "pojecie-korelacja-rangowa"
  ],
  "wykres": false,
  "sytuacja": "<p>Na stacji pogodowej widać, że w deszczowe dni wilgotność powietrza jest wyższa. Masz jednak tylko 14 dni pomiarów — przy tak małej liczbie danych związek może wyjść przypadkiem. Sprawdzasz dwiema korelacjami (zwykłą Pearsona i „rangową” Spearmana) wraz z p (próg 0.05).</p>",
  "dane": "ramka <code>df_pogoda</code> (<code>opad_mm</code>, <code>wilgotnosc</code>), gotowa na stronie.",
  "odpowiedz": "obie korelacje (3 miejsca) i ich p (4 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Im większy opad, tym wyższa wilgotność: korelacje 0.805 i 0.801, a p (0.0005 i 0.0006) jest dużo mniejsze od 0.05 — nawet przy 14 dniach to raczej nie przypadek.",
  "stopnie": {
   "1": "# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\nfrom scipy import stats\n\n",
   "2": "# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\nfrom scipy import stats\n\nx, y = df_pogoda[\"opad_mm\"], df_pogoda[\"wilgotnosc\"]\n# TODO: korelacja Pearsona z p: stats.pearsonr(x, y)\nr, p = ___\n\n# TODO: korelacja Spearmana z p: stats.spearmanr(x, y)\n# TODO: wypisz oba r (3 miejsca) i oba p (4 miejsca)\n",
   "3": "# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\nfrom scipy import stats\n\nx, y = df_pogoda[\"opad_mm\"], df_pogoda[\"wilgotnosc\"]\nr, p = stats.___(x, y)\nrs, ps = stats.___(x, y)\nprint(f\"Pearson:  r = {r:.3f}, p = {p:.4f}\")\nprint(f\"Spearman: r = {___:.3f}, p = {ps:.4f}\")\n",
   "4": "# df_pogoda — 14 dni pomiarów (ramka gotowa na stronie)\nfrom scipy import stats\n\nx, y = df_pogoda[\"opad_mm\"], df_pogoda[\"wilgotnosc\"]\n# każda funkcja zwraca dwie liczby: korelację i p\nr, p = stats.pearsonr(x, ___)\nrs, ps = stats.spearmanr(___, y)\nprint(f\"Pearson:  r = {r:.3f}, p = {p:.4f}\")\nprint(f\"Spearman: r = {rs:.3f}, p = {___:.4f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-statystyka-12",
  "temat": "statystyka",
  "title": "Przedział ufności bez wzorów",
  "difficulty": "hard",
  "html": "<p>Wychowawczyni chce podać średnią frekwencję w klasie razem z przedziałem, w którym „prawdziwa” średnia najpewniej leży. Zamiast wzoru używasz sztuczki zwanej bootstrapem: 10 000 razy losujesz z powtórzeniami tyle samo wyników, ile masz, i za każdym razem liczysz średnią. Środkowe 95% tych średnich to przedział.</p><p>Czy wychodzi podobnie jak z klasycznego wzoru (rozkład t)?</p><p><b>Dane:</b> ramka <code>df_oceny</code> (kolumna <code>obecnosc_proc</code> — frekwencja w %), gotowa na stronie; ziarno losowania 1.</p><p><b>Odpowiedz:</b> średnia, przedział z bootstrapu i przedział z rozkładu t (2 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\n# df_oceny — 8 uczniów × 3 przedmioty (ramka gotowa na stronie)\nfrom scipy import stats\n\nx = df_oceny[\"obecnosc_proc\"].to_numpy()\nrng = np.random.default_rng(1)\n# TODO: 10 000 prób z powtórzeniami (każda długości x) → średnia każdej próby\nsrednie = ___\n\n# TODO: przedział = percentyle 2.5 i 97.5 ze średnich; wypisz średnią i przedział (2 miejsca)\n# TODO: dla porównania przedział z rozkładu t (stats.t.interval: średnia ± t · błąd standardowy)\n",
  "solution": "import numpy as np\n# df_oceny — 8 uczniów × 3 przedmioty (ramka gotowa na stronie)\nfrom scipy import stats\n\nx = df_oceny[\"obecnosc_proc\"].to_numpy()\nrng = np.random.default_rng(1)\nsrednie = rng.choice(x, size=(10000, len(x)), replace=True).mean(axis=1)\nlo, hi = np.percentile(srednie, [2.5, 97.5])\nprint(f\"Średnia: {x.mean():.2f}\")\nprint(f\"Bootstrap 95%: {lo:.2f} – {hi:.2f}\")\nse = x.std(ddof=1) / np.sqrt(len(x))\ntl, th = stats.t.interval(0.95, df=len(x) - 1, loc=x.mean(), scale=se)\nprint(f\"Rozkład t 95%: {tl:.2f} – {th:.2f}\")\n",
  "wynik": "Średnia: 91.92\nBootstrap 95%: 89.25 – 94.33\nRozkład t 95%: 89.20 – 94.63\n",
  "kompendium": [
   "pojecie-przedzial-ufnosci",
   "lex-st-k-przedzialy"
  ],
  "wykres": false,
  "sytuacja": "<p>Wychowawczyni chce podać średnią frekwencję w klasie razem z przedziałem, w którym „prawdziwa” średnia najpewniej leży. Zamiast wzoru używasz sztuczki zwanej bootstrapem: 10 000 razy losujesz z powtórzeniami tyle samo wyników, ile masz, i za każdym razem liczysz średnią. Środkowe 95% tych średnich to przedział.</p><p>Czy wychodzi podobnie jak z klasycznego wzoru (rozkład t)?</p>",
  "dane": "ramka <code>df_oceny</code> (kolumna <code>obecnosc_proc</code> — frekwencja w %), gotowa na stronie; ziarno losowania 1.",
  "odpowiedz": "średnia, przedział z bootstrapu i przedział z rozkładu t (2 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Średnia frekwencja to 91.92%; bootstrap daje przedział 89.25–94.33, prawie taki sam jak wzór z rozkładu t (89.20–94.63).",
  "stopnie": {
   "1": "import numpy as np\n# df_oceny — 8 uczniów × 3 przedmioty (ramka gotowa na stronie)\nfrom scipy import stats\n\n",
   "2": "import numpy as np\n# df_oceny — 8 uczniów × 3 przedmioty (ramka gotowa na stronie)\nfrom scipy import stats\n\nx = df_oceny[\"obecnosc_proc\"].to_numpy()\nrng = np.random.default_rng(1)\n# TODO: 10 000 prób z powtórzeniami (każda długości x) → średnia każdej próby\nsrednie = ___\n\n# TODO: przedział = percentyle 2.5 i 97.5 ze średnich; wypisz średnią i przedział (2 miejsca)\n# TODO: dla porównania przedział z rozkładu t (stats.t.interval: średnia ± t · błąd standardowy)\n",
   "3": "import numpy as np\n# df_oceny — 8 uczniów × 3 przedmioty (ramka gotowa na stronie)\nfrom scipy import stats\n\nx = df_oceny[\"obecnosc_proc\"].to_numpy()\nrng = np.random.default_rng(1)\nsrednie = rng.choice(x, size=(10000, len(x)), replace=___).mean(axis=___)\nlo, hi = np.percentile(srednie, [___, ___])\nprint(f\"Średnia: {x.mean():.2f}\")\nprint(f\"Bootstrap 95%: {lo:.2f} – {hi:.2f}\")\nse = x.std(ddof=1) / np.sqrt(len(x))\ntl, th = stats.t.interval(0.95, df=len(x) - 1, loc=x.mean(), scale=___)\nprint(f\"Rozkład t 95%: {tl:.2f} – {th:.2f}\")\n",
   "4": "import numpy as np\n# df_oceny — 8 uczniów × 3 przedmioty (ramka gotowa na stronie)\nfrom scipy import stats\n\nx = df_oceny[\"obecnosc_proc\"].to_numpy()\nrng = np.random.default_rng(1)\n# choice(..., size=(10000, n), replace=True) = 10 000 wierszy, każdy to losowanie z powtórzeniami; mean(axis=1) = średnia wiersza\nsrednie = rng.___(x, size=(10000, len(x)), replace=True).mean(axis=1)\n# środkowe 95% = od 2.5. do 97.5. percentyla\nlo, hi = np.___(srednie, [2.5, 97.5])\nprint(f\"Średnia: {x.mean():.2f}\")\nprint(f\"Bootstrap 95%: {lo:.2f} – {hi:.2f}\")\nse = x.std(ddof=1) / np.sqrt(len(x))\ntl, th = stats.t.interval(0.95, df=len(x) - 1, loc=x.mean(), scale=se)\nprint(f\"Rozkład t 95%: {tl:.2f} – {___:.2f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-statystyka-13",
  "temat": "statystyka",
  "title": "Nowa strona sklepu — lepsza czy nie?",
  "difficulty": "hard",
  "html": "<p>Sklep internetowy przez tydzień pokazywał połowie klientów starą stronę (A), a połowie nową (B). A: 1200 wizyt i 96 zakupów, B: 1150 wizyt i 121 zakupów. Odsetek wizyt zakończonych zakupem to konwersja.</p><p>Czy wersja B naprawdę sprzedaje lepiej, czy to przypadek? Próg istotności 0.05; sprawdź wynik drugim testem (chi-kwadrat).</p><p><b>Dane:</b> liczby <code>nA, kA</code> (wizyty i zakupy wersji A) oraz <code>nB, kB</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> konwersja obu wersji w % (2 miejsca), z (3 miejsca), p (4 miejsca), werdykt i p z testu chi-kwadrat + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nfrom scipy import stats\nnA, kA = 1200, 96\nnB, kB = 1150, 121\n\n# TODO: konwersja obu wersji (zakupy / wizyty), wypisz w % (2 miejsca)\npA, pB = ___\n\n# TODO: wspólna konwersja p = wszystkie zakupy / wszystkie wizyty\n# TODO: błąd SE = √(p·(1 − p)·(1/nA + 1/nB)); z = (pB − pA) / SE; p-value = 2·(1 − stats.norm.cdf(|z|))\n# TODO: werdykt dla progu 0.05; kontrola: test chi-kwadrat na tabeli [[kA, nA − kA], [kB, nB − kB]]\n",
  "solution": "import numpy as np\nfrom scipy import stats\nnA, kA = 1200, 96\nnB, kB = 1150, 121\n\npA, pB = kA / nA, kB / nB\nprint(f\"A: {pA * 100:.2f}%, B: {pB * 100:.2f}%\")\np = (kA + kB) / (nA + nB)\nse = np.sqrt(p * (1 - p) * (1 / nA + 1 / nB))\nz = (pB - pA) / se\npval = 2 * (1 - stats.norm.cdf(abs(z)))\nprint(f\"z = {z:.3f}, p = {pval:.4f}\")\nprint(\"B istotnie lepsza\" if pval < 0.05 and z > 0 else \"brak istotnej różnicy\")\ntab = np.array([[kA, nA - kA], [kB, nB - kB]])\nprint(f\"chi2: p = {stats.chi2_contingency(tab, correction=False)[1]:.4f}\")\n",
  "wynik": "A: 8.00%, B: 10.52%\nz = 2.111, p = 0.0348\nB istotnie lepsza\nchi2: p = 0.0348\n",
  "kompendium": [
   "pojecie-przedzial-ufnosci",
   "lex-st-k-przedzialy",
   "pojecie-test-t",
   "pojecie-hipoteza-zerowa"
  ],
  "wykres": false,
  "sytuacja": "<p>Sklep internetowy przez tydzień pokazywał połowie klientów starą stronę (A), a połowie nową (B). A: 1200 wizyt i 96 zakupów, B: 1150 wizyt i 121 zakupów. Odsetek wizyt zakończonych zakupem to konwersja.</p><p>Czy wersja B naprawdę sprzedaje lepiej, czy to przypadek? Próg istotności 0.05; sprawdź wynik drugim testem (chi-kwadrat).</p>",
  "dane": "liczby <code>nA, kA</code> (wizyty i zakupy wersji A) oraz <code>nB, kB</code> w kodzie startowym.",
  "odpowiedz": "konwersja obu wersji w % (2 miejsca), z (3 miejsca), p (4 miejsca), werdykt i p z testu chi-kwadrat + jedno zdanie wniosku.",
  "wniosek": "Wersja B sprzedaje lepiej (10.52% wobec 8.00%), a p = 0.0348 jest mniejsze od 0.05 — różnica jest istotna; test chi-kwadrat daje to samo p.",
  "stopnie": {
   "1": "import numpy as np\nfrom scipy import stats\nnA, kA = 1200, 96\nnB, kB = 1150, 121\n\n",
   "2": "import numpy as np\nfrom scipy import stats\nnA, kA = 1200, 96\nnB, kB = 1150, 121\n\n# TODO: konwersja obu wersji (zakupy / wizyty), wypisz w % (2 miejsca)\npA, pB = ___\n\n# TODO: wspólna konwersja p = wszystkie zakupy / wszystkie wizyty\n# TODO: błąd SE = √(p·(1 − p)·(1/nA + 1/nB)); z = (pB − pA) / SE; p-value = 2·(1 − stats.norm.cdf(|z|))\n# TODO: werdykt dla progu 0.05; kontrola: test chi-kwadrat na tabeli [[kA, nA − kA], [kB, nB − kB]]\n",
   "3": "import numpy as np\nfrom scipy import stats\nnA, kA = 1200, 96\nnB, kB = 1150, 121\n\npA, pB = kA / nA, kB / ___\nprint(f\"A: {pA * 100:.2f}%, B: {pB * 100:.2f}%\")\np = (kA + kB) / (___)\nse = np.sqrt(p * (1 - p) * (1 / nA + 1 / nB))\nz = (pB - pA) / ___\npval = 2 * (1 - stats.norm.cdf(abs(z)))\nprint(f\"z = {z:.3f}, p = {pval:.4f}\")\nprint(\"B istotnie lepsza\" if pval < 0.05 and z > 0 else \"brak istotnej różnicy\")\ntab = np.array([[kA, nA - kA], [kB, ___]])\nprint(f\"chi2: p = {stats.chi2_contingency(tab, correction=False)[1]:.4f}\")\n",
   "4": "import numpy as np\nfrom scipy import stats\nnA, kA = 1200, 96\nnB, kB = 1150, 121\n\npA, pB = kA / nA, kB / nB\nprint(f\"A: {pA * 100:.2f}%, B: {pB * 100:.2f}%\")\n# wspólna konwersja obu wersji razem\np = (kA + kB) / (nA + nB)\n# błąd standardowy różnicy dwóch odsetków\nse = np.___(p * (1 - p) * (1 / nA + 1 / nB))\nz = (pB - pA) / se\n# norm.cdf = pole pod krzywą normalną; 2 · (1 − …) = test dwustronny\npval = 2 * (1 - stats.norm.cdf(abs(___)))\nprint(f\"z = {z:.3f}, p = {pval:.4f}\")\nprint(\"B istotnie lepsza\" if pval < ___ and z > 0 else \"brak istotnej różnicy\")\n# tabela: [zakupy, brak zakupu] dla A i dla B\ntab = np.array([[kA, nA - kA], [kB, nB - kB]])\nprint(f\"chi2: p = {stats.chi2_contingency(tab, correction=False)[___]:.4f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-statystyka-14",
  "temat": "statystyka",
  "title": "Czy szkolenie przyspieszyło pracę?",
  "difficulty": "hard",
  "html": "<p>8 pracowników wykonało to samo zadanie przed szkoleniem i po nim; zmierzono czas w sekundach. Ludzie różnią się tempem — jeden zawsze jest szybki, inny wolny — więc lepiej porównywać zmianę u <b>każdej osoby</b> (test sparowany) niż dwie luźne grupy wyników.</p><p>Czy szkolenie skróciło czas? Porównaj p obu testów (próg 0.05).</p><p><b>Dane:</b> tablice <code>przed</code> i <code>po</code> (sekundy, te same 8 osób) w kodzie startowym.</p><p><b>Odpowiedz:</b> średnia zmiana (2 miejsca), p testu sparowanego i niezależnego (4 miejsca) oraz werdykt + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nfrom scipy import stats\nprzed = np.array([52, 47, 60, 55, 49, 58, 63, 50])\npo = np.array([48, 45, 54, 55, 44, 53, 57, 49])\n\n# TODO: zmiana u każdej osoby (po − przed) i jej średnia (2 miejsca)\nroznice = ___\n\n# TODO: p testu sparowanego stats.ttest_rel(po, przed) i zwykłego stats.ttest_ind(po, przed)\n# TODO: wypisz oba p (4 miejsca) i werdykt testu sparowanego dla progu 0.05\n",
  "solution": "import numpy as np\nfrom scipy import stats\nprzed = np.array([52, 47, 60, 55, 49, 58, 63, 50])\npo = np.array([48, 45, 54, 55, 44, 53, 57, 49])\n\nroznice = po - przed\nprint(f\"Średnia zmiana: {roznice.mean():.2f} s\")\np_rel = stats.ttest_rel(po, przed).pvalue\np_ind = stats.ttest_ind(po, przed).pvalue\nprint(f\"sparowany p = {p_rel:.4f}, niezależny p = {p_ind:.4f}\")\nprint(\"szkolenie skróciło czas (istotnie)\" if p_rel < 0.05 else \"brak istotnej zmiany\")\n",
  "wynik": "Średnia zmiana: -3.62 s\nsparowany p = 0.0031, niezależny p = 0.1908\nszkolenie skróciło czas (istotnie)\n",
  "kompendium": [
   "pojecie-test-t",
   "pojecie-hipoteza-zerowa"
  ],
  "wykres": false,
  "sytuacja": "<p>8 pracowników wykonało to samo zadanie przed szkoleniem i po nim; zmierzono czas w sekundach. Ludzie różnią się tempem — jeden zawsze jest szybki, inny wolny — więc lepiej porównywać zmianę u <b>każdej osoby</b> (test sparowany) niż dwie luźne grupy wyników.</p><p>Czy szkolenie skróciło czas? Porównaj p obu testów (próg 0.05).</p>",
  "dane": "tablice <code>przed</code> i <code>po</code> (sekundy, te same 8 osób) w kodzie startowym.",
  "odpowiedz": "średnia zmiana (2 miejsca), p testu sparowanego i niezależnego (4 miejsca) oraz werdykt + jedno zdanie wniosku.",
  "wniosek": "Średnia zmiana to -3.62 s; test sparowany wyraźnie to widzi (p = 0.0031), a zwykły test dwóch grup tego nie wyłapuje (p = 0.1908), bo gubi się w różnicach między ludźmi.",
  "stopnie": {
   "1": "import numpy as np\nfrom scipy import stats\nprzed = np.array([52, 47, 60, 55, 49, 58, 63, 50])\npo = np.array([48, 45, 54, 55, 44, 53, 57, 49])\n\n",
   "2": "import numpy as np\nfrom scipy import stats\nprzed = np.array([52, 47, 60, 55, 49, 58, 63, 50])\npo = np.array([48, 45, 54, 55, 44, 53, 57, 49])\n\n# TODO: zmiana u każdej osoby (po − przed) i jej średnia (2 miejsca)\nroznice = ___\n\n# TODO: p testu sparowanego stats.ttest_rel(po, przed) i zwykłego stats.ttest_ind(po, przed)\n# TODO: wypisz oba p (4 miejsca) i werdykt testu sparowanego dla progu 0.05\n",
   "3": "import numpy as np\nfrom scipy import stats\nprzed = np.array([52, 47, 60, 55, 49, 58, 63, 50])\npo = np.array([48, 45, 54, 55, 44, 53, 57, 49])\n\nroznice = po ___ przed\nprint(f\"Średnia zmiana: {roznice.___():.2f} s\")\np_rel = stats.ttest_rel(po, przed).___\np_ind = stats.ttest_ind(po, ___).pvalue\nprint(f\"sparowany p = {p_rel:.4f}, niezależny p = {p_ind:.4f}\")\nprint(\"szkolenie skróciło czas (istotnie)\" if p_rel < 0.05 else \"brak istotnej zmiany\")\n",
   "4": "import numpy as np\nfrom scipy import stats\nprzed = np.array([52, 47, 60, 55, 49, 58, 63, 50])\npo = np.array([48, 45, 54, 55, 44, 53, 57, 49])\n\nroznice = po - przed\nprint(f\"Średnia zmiana: {roznice.mean():.2f} s\")\n# ttest_rel = sparowany (te same osoby dwa razy); .pvalue = samo p z wyniku\np_rel = stats.___(po, przed).pvalue\n# ttest_ind = dwie niezależne grupy\np_ind = stats.ttest_ind(po, przed).___\nprint(f\"sparowany p = {p_rel:.4f}, niezależny p = {p_ind:.4f}\")\nprint(\"szkolenie skróciło czas (istotnie)\" if ___ < 0.05 else \"brak istotnej zmiany\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-statystyka-15",
  "temat": "statystyka",
  "title": "Drzwi dla wysokich",
  "difficulty": "hard",
  "html": "<p>Projektant autobusów zastanawia się nad wysokością drzwi. Wzrost dorosłych ma rozkład normalny ze średnią 172 cm i odchyleniem 9 cm. Jaki odsetek ludzi jest wyższy niż 190 cm? Poniżej jakiego wzrostu jest 90% osób?</p><p>Sprawdź pierwszą odpowiedź symulacją 100 000 losowych osób (ziarno 7).</p><p><b>Dane:</b> brak danych — parametry z treści (średnia 172, odchylenie 9).</p><p><b>Odpowiedz:</b> odsetek osób powyżej 190 cm (2 miejsca), wzrost dla 90% (1 miejsce) i odsetek z symulacji (2 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nfrom scipy import stats\n\n# TODO: odsetek powyżej 190 cm: 1 − stats.norm.cdf(190, 172, 9) — wypisz w % (2 miejsca)\npowyzej = ___\n\n# TODO: wzrost, poniżej którego jest 90% osób: stats.norm.ppf(0.9, 172, 9) (1 miejsce)\n# TODO: symulacja 100 000 osób (ziarno 7) i odsetek wyższych niż 190 cm\n",
  "solution": "import numpy as np\nfrom scipy import stats\n\npowyzej = 1 - stats.norm.cdf(190, 172, 9)\nprint(f\"Powyżej 190 cm: {powyzej * 100:.2f}%\")\nprint(f\"90% osób poniżej: {stats.norm.ppf(0.9, 172, 9):.1f} cm\")\nsym = np.random.default_rng(7).normal(172, 9, 100_000)\nprint(f\"Symulacja: {(sym > 190).mean() * 100:.2f}%\")\n",
  "wynik": "Powyżej 190 cm: 2.28%\n90% osób poniżej: 183.5 cm\nSymulacja: 2.26%\n",
  "kompendium": [
   "pojecie-rozklad-normalny"
  ],
  "wykres": false,
  "sytuacja": "<p>Projektant autobusów zastanawia się nad wysokością drzwi. Wzrost dorosłych ma rozkład normalny ze średnią 172 cm i odchyleniem 9 cm. Jaki odsetek ludzi jest wyższy niż 190 cm? Poniżej jakiego wzrostu jest 90% osób?</p><p>Sprawdź pierwszą odpowiedź symulacją 100 000 losowych osób (ziarno 7).</p>",
  "dane": "brak danych — parametry z treści (średnia 172, odchylenie 9).",
  "odpowiedz": "odsetek osób powyżej 190 cm (2 miejsca), wzrost dla 90% (1 miejsce) i odsetek z symulacji (2 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Wyższych niż 190 cm jest tylko 2.28% osób (symulacja: 2.26%), a 90% ludzi ma poniżej 183.5 cm.",
  "stopnie": {
   "1": "import numpy as np\nfrom scipy import stats\n\n",
   "2": "import numpy as np\nfrom scipy import stats\n\n# TODO: odsetek powyżej 190 cm: 1 − stats.norm.cdf(190, 172, 9) — wypisz w % (2 miejsca)\npowyzej = ___\n\n# TODO: wzrost, poniżej którego jest 90% osób: stats.norm.ppf(0.9, 172, 9) (1 miejsce)\n# TODO: symulacja 100 000 osób (ziarno 7) i odsetek wyższych niż 190 cm\n",
   "3": "import numpy as np\nfrom scipy import stats\n\npowyzej = 1 - stats.norm.___(190, 172, 9)\nprint(f\"Powyżej 190 cm: {powyzej * ___:.2f}%\")\nprint(f\"90% osób poniżej: {stats.norm.___(0.9, 172, 9):.1f} cm\")\nsym = np.random.default_rng(7).normal(172, 9, ___)\nprint(f\"Symulacja: {(sym > 190).mean() * 100:.2f}%\")\n",
   "4": "import numpy as np\nfrom scipy import stats\n\n# cdf(x, średnia, odchylenie) = część osób PONIŻEJ x; 1 − cdf = powyżej\npowyzej = 1 - stats.norm.cdf(___, 172, 9)\nprint(f\"Powyżej 190 cm: {powyzej * 100:.2f}%\")\n# ppf = odwrotność cdf: dla odsetka (0.9) podaje wzrost\nprint(f\"90% osób poniżej: {stats.norm.ppf(___, 172, 9):.1f} cm\")\nsym = np.random.default_rng(7).normal(172, 9, 100_000)\n# średnia z maski True/False = odsetek; × 100 → procenty\nprint(f\"Symulacja: {(sym > ___).mean() * 100:.2f}%\")\n"
  }
 }
]);
