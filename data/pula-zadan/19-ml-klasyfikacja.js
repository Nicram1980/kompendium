// PULA ZADAŃ (tryb „Bez AI” generatora w Pracowni) — temat: ML: klasyfikacja i jej miary.
// AUTOGENEROWANE ze specyfikacji; „Ma wyjść” = prawdziwy wydruk rozwiązania wzorcowego. Każde zadanie samodzielne.
window.PULA_ZADAN = (window.PULA_ZADAN || []).concat([
 {
  "type": "exercise",
  "id": "pz-ml-klasyfikacja-01",
  "temat": "ml-klasyfikacja",
  "title": "Jaka jest szansa, że zdasz egzamin?",
  "difficulty": "easy",
  "html": "<p>Korepetytor zapisał, ile godzin uczyło się 12 uczniów przed egzaminem i czy zdali. Trzech nowych uczniów pyta, jakie mają szanse: jeden uczy się 2 godziny, drugi 5, trzeci 8.</p><p>Jaką szansę zdania model daje każdemu z nich i co odpowie „tak / nie”?</p><p><b>Dane:</b> ramka <code>uczniowie</code> (<code>godziny</code>, <code>zdal</code> — 1 = zdał) w kodzie startowym.</p><p><b>Odpowiedz:</b> szansa zdania dla trzech uczniów (2 miejsca) i decyzja 0/1 + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\nuczniowie = pd.DataFrame({\n    \"godziny\": [1, 2, 2, 3, 4, 4, 5, 6, 6, 7, 8, 9],\n    \"zdal\":    [0, 0, 0, 0, 1, 0, 1, 0, 1, 1, 1, 1],\n})\n\nfrom sklearn.linear_model import LogisticRegression\nmodel = LogisticRegression()\n\n# TODO: naucz model: cecha godziny (ramka), cel zdal\n___\n\n# TODO: nowa ramka z godzinami 2, 5, 8 — wypisz szansę zdania (kolumna 1 z predict_proba) i decyzję\n",
  "solution": "import pandas as pd\nuczniowie = pd.DataFrame({\n    \"godziny\": [1, 2, 2, 3, 4, 4, 5, 6, 6, 7, 8, 9],\n    \"zdal\":    [0, 0, 0, 0, 1, 0, 1, 0, 1, 1, 1, 1],\n})\n\nfrom sklearn.linear_model import LogisticRegression\nmodel = LogisticRegression()\nmodel.fit(uczniowie[[\"godziny\"]], uczniowie[\"zdal\"])\nnowi = pd.DataFrame({\"godziny\": [2, 5, 8]})\nprint(\"Szansa zdania:\", model.predict_proba(nowi)[:, 1].round(2))\nprint(\"Decyzja modelu:\", model.predict(nowi))\n",
  "wynik": "Szansa zdania: [0.09 0.57 0.94]\nDecyzja modelu: [0 1 1]\n",
  "kompendium": [
   "metoda-ml-breast-cancer-klasyfikacja-api-1",
   "metoda-ml-klasyfikacja-poglebienie-2",
   "pojecie-regresja-logistyczna"
  ],
  "wykres": false,
  "sytuacja": "<p>Korepetytor zapisał, ile godzin uczyło się 12 uczniów przed egzaminem i czy zdali. Trzech nowych uczniów pyta, jakie mają szanse: jeden uczy się 2 godziny, drugi 5, trzeci 8.</p><p>Jaką szansę zdania model daje każdemu z nich i co odpowie „tak / nie”?</p>",
  "dane": "ramka <code>uczniowie</code> (<code>godziny</code>, <code>zdal</code> — 1 = zdał) w kodzie startowym.",
  "odpowiedz": "szansa zdania dla trzech uczniów (2 miejsca) i decyzja 0/1 + jedno zdanie wniosku.",
  "wniosek": "Przy 2 godzinach szansa to tylko 0.09, przy 5 godzinach 0.57 (ledwo powyżej połowy, więc model mówi „zda”), a przy 8 godzinach 0.94.",
  "stopnie": {
   "1": "import pandas as pd\nuczniowie = pd.DataFrame({\n    \"godziny\": [1, 2, 2, 3, 4, 4, 5, 6, 6, 7, 8, 9],\n    \"zdal\":    [0, 0, 0, 0, 1, 0, 1, 0, 1, 1, 1, 1],\n})\n\n",
   "2": "import pandas as pd\nuczniowie = pd.DataFrame({\n    \"godziny\": [1, 2, 2, 3, 4, 4, 5, 6, 6, 7, 8, 9],\n    \"zdal\":    [0, 0, 0, 0, 1, 0, 1, 0, 1, 1, 1, 1],\n})\n\nfrom sklearn.linear_model import LogisticRegression\nmodel = LogisticRegression()\n\n# TODO: naucz model: cecha godziny (ramka), cel zdal\n___\n\n# TODO: nowa ramka z godzinami 2, 5, 8 — wypisz szansę zdania (kolumna 1 z predict_proba) i decyzję\n",
   "3": "import pandas as pd\nuczniowie = pd.DataFrame({\n    \"godziny\": [1, 2, 2, 3, 4, 4, 5, 6, 6, 7, 8, 9],\n    \"zdal\":    [0, 0, 0, 0, 1, 0, 1, 0, 1, 1, 1, 1],\n})\n\nfrom sklearn.linear_model import LogisticRegression\nmodel = LogisticRegression()\nmodel.fit(uczniowie[[\"godziny\"]], uczniowie[___])\nnowi = pd.DataFrame({\"godziny\": [2, 5, 8]})\nprint(\"Szansa zdania:\", model.___(nowi)[:, 1].round(2))\nprint(\"Decyzja modelu:\", model.___(nowi))\n",
   "4": "import pandas as pd\nuczniowie = pd.DataFrame({\n    \"godziny\": [1, 2, 2, 3, 4, 4, 5, 6, 6, 7, 8, 9],\n    \"zdal\":    [0, 0, 0, 0, 1, 0, 1, 0, 1, 1, 1, 1],\n})\n\nfrom sklearn.linear_model import LogisticRegression\nmodel = LogisticRegression()\nmodel.fit(uczniowie[[\"godziny\"]], uczniowie[\"zdal\"])\nnowi = pd.DataFrame({\"godziny\": [2, 5, 8]})\n# predict_proba daje dwie kolumny: [szansa 0, szansa 1]; [:, 1] = szansa „zdał”\nprint(\"Szansa zdania:\", model.predict_proba(nowi)[:, ___].round(2))\n# predict = decyzja 0/1 (próg 0.5)\nprint(\"Decyzja modelu:\", model.___(nowi))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-klasyfikacja-02",
  "temat": "ml-klasyfikacja",
  "title": "Jak dobrze filtr łapie spam?",
  "difficulty": "easy",
  "html": "<p>Sprawdzasz filtr antyspamowy na 10 mailach, o których wiesz, czy były spamem. Interesują cię dwie rzeczy: ile maili oznaczonych jako spam naprawdę nim było, i ile spamu filtr w ogóle złapał.</p><p><b>Dane:</b> listy <code>prawda</code> (1 = spam) i <code>filtr</code> (decyzja filtra) w kodzie startowym.</p><p><b>Odpowiedz:</b> macierz pomyłek, precyzja i czułość + jedno zdanie wniosku.</p>",
  "starter": "prawda = [1, 1, 1, 1, 0, 0, 0, 0, 0, 0]\nfiltr  = [1, 1, 1, 0, 1, 0, 0, 0, 0, 0]\n\nfrom sklearn.metrics import confusion_matrix, precision_score, recall_score\n\n# TODO: macierz pomyłek (najpierw prawda, potem decyzja filtra)\nprint(___)\n\n# TODO: precyzja i czułość\n",
  "solution": "prawda = [1, 1, 1, 1, 0, 0, 0, 0, 0, 0]\nfiltr  = [1, 1, 1, 0, 1, 0, 0, 0, 0, 0]\n\nfrom sklearn.metrics import confusion_matrix, precision_score, recall_score\nprint(confusion_matrix(prawda, filtr))\nprint(\"Precyzja:\", precision_score(prawda, filtr))\nprint(\"Czułość: \", recall_score(prawda, filtr))\n",
  "wynik": "[[5 1]\n [1 3]]\nPrecyzja: 0.75\nCzułość:  0.75\n",
  "kompendium": [
   "metoda-ml-confusion-matrix-fn",
   "pojecie-macierz-pomylek",
   "pojecie-precyzja-czulosc"
  ],
  "wykres": false,
  "sytuacja": "<p>Sprawdzasz filtr antyspamowy na 10 mailach, o których wiesz, czy były spamem. Interesują cię dwie rzeczy: ile maili oznaczonych jako spam naprawdę nim było, i ile spamu filtr w ogóle złapał.</p>",
  "dane": "listy <code>prawda</code> (1 = spam) i <code>filtr</code> (decyzja filtra) w kodzie startowym.",
  "odpowiedz": "macierz pomyłek, precyzja i czułość + jedno zdanie wniosku.",
  "wniosek": "Filtr złapał trzy czwarte spamu (czułość 0.75) i trzy czwarte jego alarmów są trafne (precyzja 0.75); jeden spam przepuścił, a jeden dobry mail wrzucił do spamu.",
  "stopnie": {
   "1": "prawda = [1, 1, 1, 1, 0, 0, 0, 0, 0, 0]\nfiltr  = [1, 1, 1, 0, 1, 0, 0, 0, 0, 0]\n\n",
   "2": "prawda = [1, 1, 1, 1, 0, 0, 0, 0, 0, 0]\nfiltr  = [1, 1, 1, 0, 1, 0, 0, 0, 0, 0]\n\nfrom sklearn.metrics import confusion_matrix, precision_score, recall_score\n\n# TODO: macierz pomyłek (najpierw prawda, potem decyzja filtra)\nprint(___)\n\n# TODO: precyzja i czułość\n",
   "3": "prawda = [1, 1, 1, 1, 0, 0, 0, 0, 0, 0]\nfiltr  = [1, 1, 1, 0, 1, 0, 0, 0, 0, 0]\n\nfrom sklearn.metrics import confusion_matrix, precision_score, recall_score\nprint(___(prawda, filtr))\nprint(\"Precyzja:\", precision_score(prawda, ___))\nprint(\"Czułość: \", ___(prawda, filtr))\n",
   "4": "prawda = [1, 1, 1, 1, 0, 0, 0, 0, 0, 0]\nfiltr  = [1, 1, 1, 0, 1, 0, 0, 0, 0, 0]\n\nfrom sklearn.metrics import confusion_matrix, precision_score, recall_score\n# wiersze = prawda (0, 1), kolumny = decyzja (0, 1)\nprint(confusion_matrix(___, filtr))\n# precyzja = z oznaczonych jako spam, ile naprawdę spamem\nprint(\"Precyzja:\", ___(prawda, filtr))\n# czułość (recall) = z całego spamu, ile złapano\nprint(\"Czułość: \", recall_score(prawda, ___))\n"
  },
  "kartkaDodatek": {
   "cel": "<p><b>Co liczymy?</b> Cztery rodzaje odpowiedzi filtra i dwie miary: <b>precyzję</b> (ile alarmów było trafnych) i <b>czułość</b> (ile spamu złapano).</p>",
   "tabela": {
    "naglowki": [
     "Mail",
     "1",
     "2",
     "3",
     "4",
     "5",
     "6",
     "7",
     "8",
     "9",
     "10"
    ],
    "wiersze": [
     [
      "prawda",
      "1",
      "1",
      "1",
      "1",
      "0",
      "0",
      "0",
      "0",
      "0",
      "0"
     ],
     [
      "filtr",
      "1",
      "1",
      "1",
      "0",
      "1",
      "0",
      "0",
      "0",
      "0",
      "0"
     ]
    ],
    "podpis": "1 = spam, 0 = zwykły mail"
   },
   "kroki": [
    {
     "tytul": "Krok 1. Policz cztery rodzaje odpowiedzi",
     "opis": "<ol><li>TP (trafiony spam): prawda 1 i filtr 1.</li><li>FN (przepuszczony spam): prawda 1, filtr 0.</li><li>FP (fałszywy alarm): prawda 0, filtr 1.</li><li>TN (dobry mail zostawiony): prawda 0 i filtr 0.</li></ol>",
     "linie": [
      {
       "dz": "1 + 1 + 1",
       "odp": 3,
       "skad": "TP — maile 1, 2, 3"
      },
      {
       "dz": "1",
       "odp": 1,
       "skad": "FN — mail 4"
      },
      {
       "dz": "1 + 0",
       "odp": 1,
       "skad": "FP — mail 5"
      },
      {
       "dz": "10 − 3 − 1 − 1",
       "odp": 5,
       "skad": "TN — reszta maili"
      }
     ],
     "znaczy": "Macierz pomyłek to te 4 liczby: [[TN, FP], [FN, TP]] = [[5, 1], [1, 3]]."
    },
    {
     "tytul": "Krok 2. Precyzja i czułość",
     "opis": "<ol><li>Precyzja = TP : (TP + FP) — z alarmów, ile trafnych.</li><li>Czułość = TP : (TP + FN) — ze spamu, ile złapanego.</li></ol>",
     "linie": [
      {
       "dz": "3 : (3 + 1)",
       "odp": 0.75,
       "skad": "precyzja: TP i FP z kroku 1"
      },
      {
       "dz": "3 : (3 + 1)",
       "odp": 0.75,
       "skad": "czułość: TP i FN z kroku 1"
      }
     ],
     "znaczy": "Obie miary 0.75: co czwarty alarm jest fałszywy i co czwarty spam przechodzi."
    }
   ],
   "wniosek": "<p>Precyzja odpowiada na pytanie „czy mogę ufać folderowi Spam?”, czułość — „czy spam nie wpada do skrzynki?”. Tu obie są takie same, ale zwykle poprawa jednej obniża drugą.</p>",
   "dalej": "<p><b>Co robi się zaraz potem:</b> łączysz obie miary w jedną (F1) albo przesuwasz próg decyzji filtra, zależnie od tego, co jest gorsze: zgubiony ważny mail czy przepuszczony spam.</p>"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-klasyfikacja-03",
  "temat": "ml-klasyfikacja",
  "title": "Jabłko czy cytryna? Zapytaj sąsiadów",
  "difficulty": "easy",
  "html": "<p>Sortownia owoców ma 6 opisanych owoców (waga i słodycz w skali 1–10). Przyjechał owoc, który waży 145 g i ma słodycz 4. Maszyna ma zdecydować tak, jak zdecydowałyby trzy najbardziej podobne owoce.</p><p>Jak daleko są trzej najbliżsi sąsiedzi, czym są i co maszyna orzeknie?</p><p><b>Dane:</b> ramka <code>owoce</code> (<code>waga_g</code>, <code>slodycz</code>, <code>owoc</code>) w kodzie startowym; 3 sąsiadów.</p><p><b>Odpowiedz:</b> odległości do 3 sąsiadów (2 miejsca), ich gatunki i werdykt + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\nowoce = pd.DataFrame({\n    \"waga_g\":  [150, 170, 140, 130, 120, 160],\n    \"slodycz\": [6, 7, 7, 3, 2, 3],\n    \"owoc\":    [\"jabłko\", \"jabłko\", \"jabłko\", \"cytryna\", \"cytryna\", \"cytryna\"],\n})\n\nfrom sklearn.neighbors import KNeighborsClassifier\nmodel = KNeighborsClassifier(n_neighbors=3)\n\n# TODO: naucz model na wadze i słodyczy, cel = owoc\n___\n\n# TODO: nowy owoc (145 g, słodycz 4) — odległości do sąsiadów (kneighbors), ich gatunki i werdykt\n",
  "solution": "import pandas as pd\nowoce = pd.DataFrame({\n    \"waga_g\":  [150, 170, 140, 130, 120, 160],\n    \"slodycz\": [6, 7, 7, 3, 2, 3],\n    \"owoc\":    [\"jabłko\", \"jabłko\", \"jabłko\", \"cytryna\", \"cytryna\", \"cytryna\"],\n})\n\nfrom sklearn.neighbors import KNeighborsClassifier\nmodel = KNeighborsClassifier(n_neighbors=3)\nmodel.fit(owoce[[\"waga_g\", \"slodycz\"]], owoce[\"owoc\"])\nnowy = pd.DataFrame({\"waga_g\": [145], \"slodycz\": [4]})\nodl, idx = model.kneighbors(nowy)\nprint(\"Odległości do 3 sąsiadów:\", odl.round(2))\nprint(\"Sąsiedzi:\", owoce[\"owoc\"].iloc[idx[0]].tolist())\nprint(\"Werdykt:\", model.predict(nowy)[0])\n",
  "wynik": "Odległości do 3 sąsiadów: [[ 5.39  5.83 15.03]]\nSąsiedzi: ['jabłko', 'jabłko', 'cytryna']\nWerdykt: jabłko\n",
  "kompendium": [
   "metoda-ml-przeglad-algorytmow-1",
   "pojecie-knn"
  ],
  "wykres": false,
  "sytuacja": "<p>Sortownia owoców ma 6 opisanych owoców (waga i słodycz w skali 1–10). Przyjechał owoc, który waży 145 g i ma słodycz 4. Maszyna ma zdecydować tak, jak zdecydowałyby trzy najbardziej podobne owoce.</p><p>Jak daleko są trzej najbliżsi sąsiedzi, czym są i co maszyna orzeknie?</p>",
  "dane": "ramka <code>owoce</code> (<code>waga_g</code>, <code>slodycz</code>, <code>owoc</code>) w kodzie startowym; 3 sąsiadów.",
  "odpowiedz": "odległości do 3 sąsiadów (2 miejsca), ich gatunki i werdykt + jedno zdanie wniosku.",
  "wniosek": "Dwaj najbliżsi sąsiedzi (5.39 i 5.83) to jabłka, trzeci (15.03) to cytryna, więc maszyna orzeka „jabłko” — choć słodycz 4 pasuje bardziej do cytryny, o odległości decyduje głównie waga.",
  "stopnie": {
   "1": "import pandas as pd\nowoce = pd.DataFrame({\n    \"waga_g\":  [150, 170, 140, 130, 120, 160],\n    \"slodycz\": [6, 7, 7, 3, 2, 3],\n    \"owoc\":    [\"jabłko\", \"jabłko\", \"jabłko\", \"cytryna\", \"cytryna\", \"cytryna\"],\n})\n\n",
   "2": "import pandas as pd\nowoce = pd.DataFrame({\n    \"waga_g\":  [150, 170, 140, 130, 120, 160],\n    \"slodycz\": [6, 7, 7, 3, 2, 3],\n    \"owoc\":    [\"jabłko\", \"jabłko\", \"jabłko\", \"cytryna\", \"cytryna\", \"cytryna\"],\n})\n\nfrom sklearn.neighbors import KNeighborsClassifier\nmodel = KNeighborsClassifier(n_neighbors=3)\n\n# TODO: naucz model na wadze i słodyczy, cel = owoc\n___\n\n# TODO: nowy owoc (145 g, słodycz 4) — odległości do sąsiadów (kneighbors), ich gatunki i werdykt\n",
   "3": "import pandas as pd\nowoce = pd.DataFrame({\n    \"waga_g\":  [150, 170, 140, 130, 120, 160],\n    \"slodycz\": [6, 7, 7, 3, 2, 3],\n    \"owoc\":    [\"jabłko\", \"jabłko\", \"jabłko\", \"cytryna\", \"cytryna\", \"cytryna\"],\n})\n\nfrom sklearn.neighbors import KNeighborsClassifier\nmodel = KNeighborsClassifier(n_neighbors=___)\nmodel.fit(owoce[[\"waga_g\", \"slodycz\"]], owoce[\"owoc\"])\nnowy = pd.DataFrame({\"waga_g\": [145], \"slodycz\": [4]})\nodl, idx = model.___(nowy)\nprint(\"Odległości do 3 sąsiadów:\", odl.round(2))\nprint(\"Sąsiedzi:\", owoce[\"owoc\"].iloc[___[0]].tolist())\nprint(\"Werdykt:\", model.predict(nowy)[0])\n",
   "4": "import pandas as pd\nowoce = pd.DataFrame({\n    \"waga_g\":  [150, 170, 140, 130, 120, 160],\n    \"slodycz\": [6, 7, 7, 3, 2, 3],\n    \"owoc\":    [\"jabłko\", \"jabłko\", \"jabłko\", \"cytryna\", \"cytryna\", \"cytryna\"],\n})\n\nfrom sklearn.neighbors import KNeighborsClassifier\n# n_neighbors = ilu sąsiadów głosuje\nmodel = KNeighborsClassifier(n_neighbors=3)\nmodel.___(owoce[[\"waga_g\", \"slodycz\"]], owoce[\"owoc\"])\nnowy = pd.DataFrame({\"waga_g\": [145], \"slodycz\": [4]})\n# kneighbors zwraca dwie rzeczy: odległości i numery wierszy sąsiadów\nodl, idx = model.kneighbors(___)\nprint(\"Odległości do 3 sąsiadów:\", odl.round(2))\n# iloc[numery] = wiersze o tych numerach\nprint(\"Sąsiedzi:\", owoce[\"owoc\"].___[idx[0]].tolist())\nprint(\"Werdykt:\", model.___(nowy)[0])\n"
  },
  "kartkaDodatek": {
   "cel": "<p><b>Co liczymy?</b> Odległość nowego owocu od każdego znanego: <b>√(różnica wag² + różnica słodyczy²)</b> — jak przekątna prostokąta. Potem 3 najbliższe głosują.</p>",
   "tabela": {
    "naglowki": [
     "Owoc",
     "Waga (g)",
     "Słodycz",
     "Gatunek"
    ],
    "wiersze": [
     [
      "A",
      "150",
      "6",
      "jabłko"
     ],
     [
      "B",
      "170",
      "7",
      "jabłko"
     ],
     [
      "C",
      "140",
      "7",
      "jabłko"
     ],
     [
      "D",
      "130",
      "3",
      "cytryna"
     ],
     [
      "E",
      "120",
      "2",
      "cytryna"
     ],
     [
      "F",
      "160",
      "3",
      "cytryna"
     ],
     [
      "nowy",
      "145",
      "4",
      "?"
     ]
    ]
   },
   "kroki": [
    {
     "tytul": "Krok 1. Odległości",
     "opis": "<ol><li>Różnica wag: 145 minus waga owocu (minus nie przeszkadza — i tak mnożysz przez nią samą).</li><li>Różnica słodyczy tak samo.</li><li>Każdą różnicę mnożysz przez nią samą, dodajesz, wyciągasz pierwiastek.</li></ol>",
     "linie": [
      {
       "dz": "√(5 × 5 + 2 × 2)",
       "odp": 5.39,
       "skad": "A: 150 − 145 = 5, 6 − 4 = 2"
      },
      {
       "dz": "√(25 × 25 + 3 × 3)",
       "odp": 25.18,
       "skad": "B: 170 − 145, 7 − 4"
      },
      {
       "dz": "√(5 × 5 + 3 × 3)",
       "odp": 5.83,
       "skad": "C: 145 − 140, 7 − 4"
      },
      {
       "dz": "√(15 × 15 + 1 × 1)",
       "odp": 15.03,
       "skad": "D: 145 − 130, 4 − 3"
      },
      {
       "dz": "√(25 × 25 + 2 × 2)",
       "odp": 25.08,
       "skad": "E: 145 − 120, 4 − 2"
      },
      {
       "dz": "√(15 × 15 + 1 × 1)",
       "odp": 15.03,
       "skad": "F: 160 − 145, 4 − 3"
      }
     ],
     "znaczy": "Najbliżej są A (5.39) i C (5.83); trzecie miejsce dzielą D i F (15.03) — obie to cytryny."
    },
    {
     "tytul": "Krok 2. Głosowanie trzech najbliższych",
     "opis": "<ol><li>Bierzesz 3 najmniejsze odległości.</li><li>Liczysz głosy na każdy gatunek.</li></ol>",
     "linie": [
      {
       "dz": "1 + 1",
       "odp": 2,
       "skad": "głosy na jabłko: A i C"
      },
      {
       "dz": "1",
       "odp": 1,
       "skad": "głos na cytrynę: D albo F"
      }
     ],
     "znaczy": "Wygrywa jabłko 2 do 1."
    }
   ],
   "wniosek": "<p>Różnice wagi (5, 15, 25) są dużo większe niż różnice słodyczy (1–3), więc to waga decyduje, kto jest „sąsiadem”. Słodycz prawie się nie liczy.</p>",
   "dalej": "<p><b>Co robi się zaraz potem:</b> przed kNN skaluje się cechy (np. <code>StandardScaler</code>), żeby gram i punkt słodyczy ważyły tyle samo — wynik może się wtedy zmienić.</p>"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-klasyfikacja-04",
  "temat": "ml-klasyfikacja",
  "title": "95% trafności, a żadnego oszusta",
  "difficulty": "medium",
  "html": "<p>Dostawca chwali się, że jego system wykrywania oszustw w płatnościach ma „95% trafności”. Podejrzewasz sztuczkę: oszustw jest bardzo mało, więc system, który zawsze mówi „wszystko w porządku”, też wypadnie świetnie.</p><p>Sprawdź to: jaką trafność (accuracy) ma model, który zawsze wybiera najczęstszą odpowiedź, i ile oszustw wykrywa?</p><p><b>Dane:</b> tablice <code>X</code> (4 cechy płatności) i <code>y</code> (1 = oszustwo, ok. 5%) w kodzie startowym; sprawdzian 30% ze <code>stratify</code>, <code>random_state=0</code>.</p><p><b>Odpowiedz:</b> liczba oszustw w sprawdzianie, accuracy (3 miejsca) i recall + jedno zdanie wniosku.</p>",
  "starter": "from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=200, n_features=4, weights=[0.95], random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.dummy import DummyClassifier\nfrom sklearn.metrics import accuracy_score, recall_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n\n# TODO: model, który zawsze wybiera najczęstszą klasę; przewidywania na sprawdzianie\nleniwy = ___\n\n# TODO: ile oszustw w sprawdzianie, accuracy (3 miejsca), recall\n",
  "solution": "from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=200, n_features=4, weights=[0.95], random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.dummy import DummyClassifier\nfrom sklearn.metrics import accuracy_score, recall_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nleniwy = DummyClassifier(strategy=\"most_frequent\").fit(X_train, y_train)\npred = leniwy.predict(X_test)\nprint(\"Oszustw w sprawdzianie:\", y_test.sum(), \"z\", len(y_test))\nprint(\"Accuracy:\", round(accuracy_score(y_test, pred), 3))\nprint(\"Wykryte oszustwa (recall):\", recall_score(y_test, pred))\n",
  "wynik": "Oszustw w sprawdzianie: 3 z 60\nAccuracy: 0.95\nWykryte oszustwa (recall): 0.0\n",
  "kompendium": [
   "metoda-ml-dummy-classifier",
   "metoda-ml-confusion-matrix-metryki-2",
   "metoda-ml-confusion-matrix-metryki-4"
  ],
  "wykres": false,
  "sytuacja": "<p>Dostawca chwali się, że jego system wykrywania oszustw w płatnościach ma „95% trafności”. Podejrzewasz sztuczkę: oszustw jest bardzo mało, więc system, który zawsze mówi „wszystko w porządku”, też wypadnie świetnie.</p><p>Sprawdź to: jaką trafność (accuracy) ma model, który zawsze wybiera najczęstszą odpowiedź, i ile oszustw wykrywa?</p>",
  "dane": "tablice <code>X</code> (4 cechy płatności) i <code>y</code> (1 = oszustwo, ok. 5%) w kodzie startowym; sprawdzian 30% ze <code>stratify</code>, <code>random_state=0</code>.",
  "odpowiedz": "liczba oszustw w sprawdzianie, accuracy (3 miejsca) i recall + jedno zdanie wniosku.",
  "wniosek": "Model „zawsze w porządku” ma accuracy 0.95, a wykrywa 0.0 oszustw (3 z 60 przeoczone) — przy rzadkiej klasie sama trafność nic nie mówi, trzeba patrzeć na recall.",
  "stopnie": {
   "1": "from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=200, n_features=4, weights=[0.95], random_state=0)\n\n",
   "2": "from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=200, n_features=4, weights=[0.95], random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.dummy import DummyClassifier\nfrom sklearn.metrics import accuracy_score, recall_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n\n# TODO: model, który zawsze wybiera najczęstszą klasę; przewidywania na sprawdzianie\nleniwy = ___\n\n# TODO: ile oszustw w sprawdzianie, accuracy (3 miejsca), recall\n",
   "3": "from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=200, n_features=4, weights=[0.95], random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.dummy import DummyClassifier\nfrom sklearn.metrics import accuracy_score, recall_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nleniwy = DummyClassifier(strategy=___).fit(X_train, y_train)\npred = leniwy.predict(___)\nprint(\"Oszustw w sprawdzianie:\", y_test.sum(), \"z\", len(y_test))\nprint(\"Accuracy:\", round(___(y_test, pred), 3))\nprint(\"Wykryte oszustwa (recall):\", recall_score(y_test, ___))\n",
   "4": "from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=200, n_features=4, weights=[0.95], random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.dummy import DummyClassifier\nfrom sklearn.metrics import accuracy_score, recall_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n# \"most_frequent\" = zawsze najczęstsza klasa z nauki\nleniwy = DummyClassifier(strategy=\"most_frequent\").fit(X_train, ___)\npred = leniwy.predict(X_test)\n# y_test to zera i jedynki — suma = liczba oszustw\nprint(\"Oszustw w sprawdzianie:\", y_test.___(), \"z\", len(y_test))\nprint(\"Accuracy:\", round(accuracy_score(y_test, pred), ___))\n# recall = z prawdziwych oszustw, ile wykryto\nprint(\"Wykryte oszustwa (recall):\", ___(y_test, pred))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-klasyfikacja-05",
  "temat": "ml-klasyfikacja",
  "title": "Kogo wezwać na dodatkowe badanie?",
  "difficulty": "medium",
  "html": "<p>Model ocenił 8 pacjentów: dla każdego podał szansę choroby. Domyślnie na badanie wzywa się tych, u których szansa wynosi co najmniej pół. Lekarka woli wezwać kilka osób za dużo, niż przegapić chorego, i proponuje obniżyć próg do 0.3.</p><p>Ile osób zostanie wezwanych przy każdym progu, jaka będzie precyzja i czułość? Czy lekarka ma rację?</p><p><b>Dane:</b> tablice <code>prawda</code> (1 = chory) i <code>szansa</code> (z modelu) w kodzie startowym.</p><p><b>Odpowiedz:</b> dla progów 0.5 i 0.3: liczba wezwanych, precyzja i czułość (2 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nprawda = np.array([1, 1, 1, 0, 1, 0, 0, 0])\nszansa = np.array([0.92, 0.71, 0.45, 0.40, 0.35, 0.30, 0.12, 0.05])\n\nfrom sklearn.metrics import precision_score, recall_score\n\n# TODO: dla progów 0.5 i 0.3: decyzja = 1, gdy szansa >= próg; wypisz liczbę wezwanych, precyzję i czułość\nfor prog in [0.5, 0.3]:\n    decyzja = ___\n",
  "solution": "import numpy as np\nprawda = np.array([1, 1, 1, 0, 1, 0, 0, 0])\nszansa = np.array([0.92, 0.71, 0.45, 0.40, 0.35, 0.30, 0.12, 0.05])\n\nfrom sklearn.metrics import precision_score, recall_score\nfor prog in [0.5, 0.3]:\n    decyzja = (szansa >= prog).astype(int)\n    print(f\"próg {prog}: wezwani {decyzja.sum()}, precyzja {precision_score(prawda, decyzja):.2f}, czułość {recall_score(prawda, decyzja):.2f}\")\n",
  "wynik": "próg 0.5: wezwani 2, precyzja 1.00, czułość 0.50\npróg 0.3: wezwani 6, precyzja 0.67, czułość 1.00\n",
  "kompendium": [
   "pojecie-prog-decyzyjny",
   "metoda-ml-klasyfikacja-poglebienie-2",
   "metoda-slownik-idiomy-klasyfikacja-3"
  ],
  "wykres": false,
  "sytuacja": "<p>Model ocenił 8 pacjentów: dla każdego podał szansę choroby. Domyślnie na badanie wzywa się tych, u których szansa wynosi co najmniej pół. Lekarka woli wezwać kilka osób za dużo, niż przegapić chorego, i proponuje obniżyć próg do 0.3.</p><p>Ile osób zostanie wezwanych przy każdym progu, jaka będzie precyzja i czułość? Czy lekarka ma rację?</p>",
  "dane": "tablice <code>prawda</code> (1 = chory) i <code>szansa</code> (z modelu) w kodzie startowym.",
  "odpowiedz": "dla progów 0.5 i 0.3: liczba wezwanych, precyzja i czułość (2 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Przy progu 0.5 wzywamy 2 osoby i obie są chore (precyzja 1.00), ale łapiemy tylko połowę chorych (czułość 0.50); przy progu 0.3 wzywamy 6 osób, precyzja spada do 0.67, a czułość rośnie do 1.00 — nikt chory nie zostaje przeoczony, więc lekarka ma rację.",
  "stopnie": {
   "1": "import numpy as np\nprawda = np.array([1, 1, 1, 0, 1, 0, 0, 0])\nszansa = np.array([0.92, 0.71, 0.45, 0.40, 0.35, 0.30, 0.12, 0.05])\n\n",
   "2": "import numpy as np\nprawda = np.array([1, 1, 1, 0, 1, 0, 0, 0])\nszansa = np.array([0.92, 0.71, 0.45, 0.40, 0.35, 0.30, 0.12, 0.05])\n\nfrom sklearn.metrics import precision_score, recall_score\n\n# TODO: dla progów 0.5 i 0.3: decyzja = 1, gdy szansa >= próg; wypisz liczbę wezwanych, precyzję i czułość\nfor prog in [0.5, 0.3]:\n    decyzja = ___\n",
   "3": "import numpy as np\nprawda = np.array([1, 1, 1, 0, 1, 0, 0, 0])\nszansa = np.array([0.92, 0.71, 0.45, 0.40, 0.35, 0.30, 0.12, 0.05])\n\nfrom sklearn.metrics import precision_score, recall_score\nfor prog in [0.5, 0.3]:\n    decyzja = (szansa >= ___).astype(int)\n    print(f\"próg {prog}: wezwani {decyzja.___()}, precyzja {precision_score(prawda, decyzja):.2f}, czułość {___(prawda, decyzja):.2f}\")\n",
   "4": "import numpy as np\nprawda = np.array([1, 1, 1, 0, 1, 0, 0, 0])\nszansa = np.array([0.92, 0.71, 0.45, 0.40, 0.35, 0.30, 0.12, 0.05])\n\nfrom sklearn.metrics import precision_score, recall_score\nfor prog in [0.5, 0.3]:\n    # szansa >= prog daje True/False; astype(int) zamienia na 1/0\n    decyzja = (szansa ___ prog).astype(int)\n    # najpierw prawda, potem decyzja\n    print(f\"próg {prog}: wezwani {decyzja.sum()}, precyzja {___(prawda, decyzja):.2f}, czułość {recall_score(prawda, ___):.2f}\")\n"
  },
  "kartkaDodatek": {
   "cel": "<p><b>Co liczymy?</b> Kogo wezwać przy dwóch progach i jak zmieniają się precyzja (ilu wezwanych jest chorych) i czułość (ilu chorych wezwano).</p>",
   "tabela": {
    "naglowki": [
     "Pacjent",
     "1",
     "2",
     "3",
     "4",
     "5",
     "6",
     "7",
     "8"
    ],
    "wiersze": [
     [
      "szansa",
      "0.92",
      "0.71",
      "0.45",
      "0.40",
      "0.35",
      "0.30",
      "0.12",
      "0.05"
     ],
     [
      "chory?",
      "1",
      "1",
      "1",
      "0",
      "1",
      "0",
      "0",
      "0"
     ]
    ],
    "podpis": "chorych jest razem 4"
   },
   "kroki": [
    {
     "tytul": "Krok 1. Próg 0.5",
     "opis": "<ol><li>Wzywasz tych, którzy mają szansę 0.5 lub więcej.</li><li>Liczysz, ilu wezwanych jest chorych.</li><li>Precyzja = chorzy wśród wezwanych : wezwani. Czułość = chorzy wśród wezwanych : wszyscy chorzy (4).</li></ol>",
     "linie": [
      {
       "dz": "1 + 1",
       "odp": 2,
       "skad": "wezwani: pacjenci 1 i 2"
      },
      {
       "dz": "2 : 2",
       "odp": 1,
       "skad": "precyzja — obaj są chorzy"
      },
      {
       "dz": "2 : 4",
       "odp": 0.5,
       "skad": "czułość"
      }
     ],
     "znaczy": "Każde wezwanie trafne, ale połowa chorych zostaje w domu."
    },
    {
     "tytul": "Krok 2. Próg 0.3",
     "opis": "<ol><li>Teraz wzywasz każdego z szansą 0.3 lub więcej.</li><li>Te same dwa dzielenia.</li></ol>",
     "linie": [
      {
       "dz": "6",
       "odp": 6,
       "skad": "wezwani: pacjenci 1–6"
      },
      {
       "dz": "4 : 6",
       "odp": 0.67,
       "skad": "precyzja — chorzy to 1, 2, 3 i 5"
      },
      {
       "dz": "4 : 4",
       "odp": 1,
       "skad": "czułość"
      }
     ],
     "znaczy": "Złapani wszyscy chorzy, kosztem dwóch zdrowych osób wezwanych niepotrzebnie."
    }
   ],
   "wniosek": "<p>Niższy próg = więcej wezwań: czułość w górę, precyzja w dół. Próg wybiera się według kosztu błędu — przy chorobie przegapienie jest gorsze niż zbędne badanie.</p>",
   "dalej": "<p><b>Co robi się zaraz potem:</b> rysuje się krzywą precyzja–czułość albo ROC dla wszystkich progów naraz i wybiera próg, który daje wymaganą czułość.</p>"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-klasyfikacja-06",
  "temat": "ml-klasyfikacja",
  "title": "Kto kupi dom letniskowy? Drzewo decyzyjne",
  "difficulty": "medium",
  "html": "<p>Deweloper sprzedaje domy letniskowe i chce prostych reguł dla handlowców, typu „jeśli dochód powyżej X i wiek powyżej Y, dzwoń”. Ma dane 10 klientów (dochód w tys. zł miesięcznie) i wie, kto kupił.</p><p>Zbuduj drzewo o najwyżej dwóch poziomach pytań. Jakie reguły wyszły i ilu klientów drzewo klasyfikuje poprawnie?</p><p><b>Dane:</b> ramka <code>klienci</code> (<code>wiek</code>, <code>dochod</code>, <code>kupil</code>) w kodzie startowym; <code>max_depth=2</code>; <code>random_state=0</code>.</p><p><b>Odpowiedz:</b> reguły drzewa w postaci tekstu i trafność na danych do nauki + jedno zdanie wniosku.</p>",
  "starter": "import pandas as pd\nklienci = pd.DataFrame({\n    \"wiek\":   [22, 25, 47, 52, 46, 56, 24, 41, 60, 30],\n    \"dochod\": [2.5, 3.0, 8.0, 9.5, 4.0, 10.0, 9.0, 7.5, 3.5, 5.5],\n    \"kupil\":  [0, 0, 1, 1, 0, 1, 0, 1, 0, 0],\n})\n\nfrom sklearn.tree import DecisionTreeClassifier, export_text\ndrzewo = DecisionTreeClassifier(max_depth=2, random_state=0)\n\n# TODO: naucz drzewo na wieku i dochodzie\n___\n\n# TODO: wypisz reguły jako tekst (export_text z nazwami cech) i trafność na danych do nauki\n",
  "solution": "import pandas as pd\nklienci = pd.DataFrame({\n    \"wiek\":   [22, 25, 47, 52, 46, 56, 24, 41, 60, 30],\n    \"dochod\": [2.5, 3.0, 8.0, 9.5, 4.0, 10.0, 9.0, 7.5, 3.5, 5.5],\n    \"kupil\":  [0, 0, 1, 1, 0, 1, 0, 1, 0, 0],\n})\n\nfrom sklearn.tree import DecisionTreeClassifier, export_text\ndrzewo = DecisionTreeClassifier(max_depth=2, random_state=0)\ndrzewo.fit(klienci[[\"wiek\", \"dochod\"]], klienci[\"kupil\"])\nprint(export_text(drzewo, feature_names=[\"wiek\", \"dochod\"]))\nprint(\"Trafność na danych do nauki:\", drzewo.score(klienci[[\"wiek\", \"dochod\"]], klienci[\"kupil\"]))\n",
  "wynik": "|--- dochod <= 6.50\n|   |--- class: 0\n|--- dochod >  6.50\n|   |--- wiek <= 32.50\n|   |   |--- class: 0\n|   |--- wiek >  32.50\n|   |   |--- class: 1\n\nTrafność na danych do nauki: 1.0\n",
  "kompendium": [
   "metoda-ml-drzewo-1",
   "metoda-ml-drzewo-2",
   "metoda-ml-drzewo-criterion"
  ],
  "wykres": false,
  "sytuacja": "<p>Deweloper sprzedaje domy letniskowe i chce prostych reguł dla handlowców, typu „jeśli dochód powyżej X i wiek powyżej Y, dzwoń”. Ma dane 10 klientów (dochód w tys. zł miesięcznie) i wie, kto kupił.</p><p>Zbuduj drzewo o najwyżej dwóch poziomach pytań. Jakie reguły wyszły i ilu klientów drzewo klasyfikuje poprawnie?</p>",
  "dane": "ramka <code>klienci</code> (<code>wiek</code>, <code>dochod</code>, <code>kupil</code>) w kodzie startowym; <code>max_depth=2</code>; <code>random_state=0</code>.",
  "odpowiedz": "reguły drzewa w postaci tekstu i trafność na danych do nauki + jedno zdanie wniosku.",
  "wniosek": "Drzewo najpierw pyta o dochód (próg 6.50), a bogatszych dzieli jeszcze po wieku (próg 32.50): kupują osoby z dochodem powyżej tego progu i starsze niż próg wieku; na tych danych trafia w 1.0 przypadków — ale to dane, które widziało.",
  "stopnie": {
   "1": "import pandas as pd\nklienci = pd.DataFrame({\n    \"wiek\":   [22, 25, 47, 52, 46, 56, 24, 41, 60, 30],\n    \"dochod\": [2.5, 3.0, 8.0, 9.5, 4.0, 10.0, 9.0, 7.5, 3.5, 5.5],\n    \"kupil\":  [0, 0, 1, 1, 0, 1, 0, 1, 0, 0],\n})\n\n",
   "2": "import pandas as pd\nklienci = pd.DataFrame({\n    \"wiek\":   [22, 25, 47, 52, 46, 56, 24, 41, 60, 30],\n    \"dochod\": [2.5, 3.0, 8.0, 9.5, 4.0, 10.0, 9.0, 7.5, 3.5, 5.5],\n    \"kupil\":  [0, 0, 1, 1, 0, 1, 0, 1, 0, 0],\n})\n\nfrom sklearn.tree import DecisionTreeClassifier, export_text\ndrzewo = DecisionTreeClassifier(max_depth=2, random_state=0)\n\n# TODO: naucz drzewo na wieku i dochodzie\n___\n\n# TODO: wypisz reguły jako tekst (export_text z nazwami cech) i trafność na danych do nauki\n",
   "3": "import pandas as pd\nklienci = pd.DataFrame({\n    \"wiek\":   [22, 25, 47, 52, 46, 56, 24, 41, 60, 30],\n    \"dochod\": [2.5, 3.0, 8.0, 9.5, 4.0, 10.0, 9.0, 7.5, 3.5, 5.5],\n    \"kupil\":  [0, 0, 1, 1, 0, 1, 0, 1, 0, 0],\n})\n\nfrom sklearn.tree import DecisionTreeClassifier, export_text\ndrzewo = DecisionTreeClassifier(max_depth=___, random_state=0)\ndrzewo.fit(klienci[[\"wiek\", \"dochod\"]], klienci[\"kupil\"])\nprint(___(drzewo, feature_names=[\"wiek\", \"dochod\"]))\nprint(\"Trafność na danych do nauki:\", drzewo.___(klienci[[\"wiek\", \"dochod\"]], klienci[\"kupil\"]))\n",
   "4": "import pandas as pd\nklienci = pd.DataFrame({\n    \"wiek\":   [22, 25, 47, 52, 46, 56, 24, 41, 60, 30],\n    \"dochod\": [2.5, 3.0, 8.0, 9.5, 4.0, 10.0, 9.0, 7.5, 3.5, 5.5],\n    \"kupil\":  [0, 0, 1, 1, 0, 1, 0, 1, 0, 0],\n})\n\nfrom sklearn.tree import DecisionTreeClassifier, export_text\n# max_depth = ile pytań najwyżej po kolei\ndrzewo = DecisionTreeClassifier(max_depth=2, random_state=0)\ndrzewo.___(klienci[[\"wiek\", \"dochod\"]], klienci[\"kupil\"])\n# feature_names = nazwy cech w tej samej kolejności co kolumny\nprint(export_text(drzewo, feature_names=[___, \"dochod\"]))\nprint(\"Trafność na danych do nauki:\", drzewo.score(klienci[[\"wiek\", \"dochod\"]], klienci[___]))\n"
  },
  "kartkaDodatek": {
   "cel": "<p><b>Co liczymy?</b> „Bałagan” w grupie (gini) — drzewo wybiera pytanie, po którym grupy są najmniej wymieszane. <b>Gini = 1 − (udział kupujących)² − (udział niekupujących)²</b>: 0 = sami jedni, 0.5 = pół na pół.</p>",
   "tabela": {
    "naglowki": [
     "Grupa",
     "Klientów",
     "Kupiło"
    ],
    "wiersze": [
     [
      "wszyscy",
      "10",
      "4"
     ],
     [
      "dochód ≤ 6.5",
      "5",
      "0"
     ],
     [
      "dochód > 6.5",
      "5",
      "4"
     ],
     [
      "dochód > 6.5 i wiek ≤ 32.5",
      "1",
      "0"
     ],
     [
      "dochód > 6.5 i wiek > 32.5",
      "4",
      "4"
     ]
    ]
   },
   "kroki": [
    {
     "tytul": "Krok 1. Bałagan na starcie",
     "opis": "<ol><li>Udział kupujących: 4 : 10 = 0.4; niekupujących: 0.6.</li><li>Każdy udział mnożysz przez niego samego i odejmujesz od 1.</li></ol>",
     "linie": [
      {
       "dz": "1 − 0.4 × 0.4 − 0.6 × 0.6",
       "odp": 0.48,
       "skad": "wszyscy klienci"
      }
     ],
     "znaczy": "0.48 — prawie pół na pół, duży bałagan."
    },
    {
     "tytul": "Krok 2. Po pytaniu o dochód",
     "opis": "<ol><li>Grupa „dochód ≤ 6.5”: 0 z 5 kupiło.</li><li>Grupa „dochód > 6.5”: 4 z 5 kupiło (udziały 0.8 i 0.2).</li></ol>",
     "linie": [
      {
       "dz": "1 − 0 × 0 − 1 × 1",
       "odp": 0,
       "skad": "dochód ≤ 6.5 — sami niekupujący"
      },
      {
       "dz": "1 − 0.8 × 0.8 − 0.2 × 0.2",
       "odp": 0.32,
       "skad": "dochód > 6.5"
      }
     ],
     "znaczy": "Lewa grupa jest już czysta, prawa ma mały bałagan (0.32) — dlatego drzewo zadaje w niej drugie pytanie."
    },
    {
     "tytul": "Krok 3. Po pytaniu o wiek",
     "opis": "<ol><li>W grupie bogatszych: wiek ≤ 32.5 to 1 osoba (nie kupiła), wiek > 32.5 to 4 osoby (wszystkie kupiły).</li></ol>",
     "linie": [
      {
       "dz": "1 − 1 × 1 − 0 × 0",
       "odp": 0,
       "skad": "wiek > 32.5 — sami kupujący"
      }
     ],
     "znaczy": "Wszystkie liście są czyste (gini 0) — drzewo trafia w każdym kliencie z nauki."
    }
   ],
   "wniosek": "<p>Drzewo zadaje pytania, które najszybciej zmniejszają bałagan: najpierw dochód (z 0.48 do 0 i 0.32), potem wiek (do 0).</p>",
   "dalej": "<p><b>Co robi się zaraz potem:</b> sprawdza się drzewo na nowych klientach — czyste liście na 10 osobach łatwo oznaczają przeuczenie; pomaga ograniczenie <code>max_depth</code> albo <code>min_samples_leaf</code>.</p>"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-klasyfikacja-07",
  "temat": "ml-klasyfikacja",
  "title": "Rzadkie awarie: niech model ich nie lekceważy",
  "difficulty": "hard",
  "html": "<p>Fabryka chce przewidywać awarie maszyn z odczytów czujników. Awarii jest mało (ok. co dziesiąty przypadek), więc model „uczy się”, że prawie zawsze wszystko jest w porządku, i przegapia awarie. Można mu kazać traktować rzadką klasę poważniej — nadać jej większą wagę.</p><p>Jak zmienia się czułość i precyzja, gdy wagi klas są wyrównane?</p><p><b>Dane:</b> tablice <code>X</code> (5 odczytów) i <code>y</code> (1 = awaria) w kodzie startowym; sprawdzian 30% ze <code>stratify</code>, <code>random_state=0</code>.</p><p><b>Odpowiedz:</b> czułość i precyzja (2 miejsca) bez wag i z <code>class_weight=\"balanced\"</code> + jedno zdanie wniosku.</p>",
  "starter": "from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=400, n_features=5, n_informative=3, weights=[0.9], flip_y=0.02, random_state=3)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import recall_score, precision_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n\n# TODO: dla wag None i \"balanced\": regresja logistyczna, przewidywania, czułość i precyzja (2 miejsca)\nfor wagi in [None, \"balanced\"]:\n    model = ___\n",
  "solution": "from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=400, n_features=5, n_informative=3, weights=[0.9], flip_y=0.02, random_state=3)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import recall_score, precision_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nfor wagi in [None, \"balanced\"]:\n    model = LogisticRegression(class_weight=wagi).fit(X_train, y_train)\n    pred = model.predict(X_test)\n    print(f\"class_weight={wagi}: czułość {recall_score(y_test, pred):.2f}, precyzja {precision_score(y_test, pred):.2f}\")\n",
  "wynik": "class_weight=None: czułość 0.46, precyzja 0.67\nclass_weight=balanced: czułość 0.92, precyzja 0.38\n",
  "kompendium": [
   "metoda-ml-klasyfikacja-poglebienie-5",
   "pojecie-precyzja-czulosc"
  ],
  "wykres": false,
  "sytuacja": "<p>Fabryka chce przewidywać awarie maszyn z odczytów czujników. Awarii jest mało (ok. co dziesiąty przypadek), więc model „uczy się”, że prawie zawsze wszystko jest w porządku, i przegapia awarie. Można mu kazać traktować rzadką klasę poważniej — nadać jej większą wagę.</p><p>Jak zmienia się czułość i precyzja, gdy wagi klas są wyrównane?</p>",
  "dane": "tablice <code>X</code> (5 odczytów) i <code>y</code> (1 = awaria) w kodzie startowym; sprawdzian 30% ze <code>stratify</code>, <code>random_state=0</code>.",
  "odpowiedz": "czułość i precyzja (2 miejsca) bez wag i z <code>class_weight=\"balanced\"</code> + jedno zdanie wniosku.",
  "wniosek": "Bez wag model łapie tylko 0.46 awarii; z wyrównanymi wagami aż 0.92, choć precyzja spada z 0.67 do 0.38 — więcej fałszywych alarmów, ale prawie żadna awaria nie umyka.",
  "stopnie": {
   "1": "from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=400, n_features=5, n_informative=3, weights=[0.9], flip_y=0.02, random_state=3)\n\n",
   "2": "from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=400, n_features=5, n_informative=3, weights=[0.9], flip_y=0.02, random_state=3)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import recall_score, precision_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n\n# TODO: dla wag None i \"balanced\": regresja logistyczna, przewidywania, czułość i precyzja (2 miejsca)\nfor wagi in [None, \"balanced\"]:\n    model = ___\n",
   "3": "from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=400, n_features=5, n_informative=3, weights=[0.9], flip_y=0.02, random_state=3)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import recall_score, precision_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nfor wagi in [None, ___]:\n    model = LogisticRegression(class_weight=___).fit(X_train, y_train)\n    pred = model.predict(X_test)\n    print(f\"class_weight={wagi}: czułość {___(y_test, pred):.2f}, precyzja {precision_score(y_test, pred):.2f}\")\n",
   "4": "from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=400, n_features=5, n_informative=3, weights=[0.9], flip_y=0.02, random_state=3)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import recall_score, precision_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nfor wagi in [None, \"balanced\"]:\n    # class_weight=\"balanced\" = błąd na rzadkiej klasie „kosztuje” więcej\n    model = LogisticRegression(class_weight=wagi).___(X_train, y_train)\n    pred = model.predict(___)\n    print(f\"class_weight={wagi}: czułość {recall_score(y_test, pred):.2f}, precyzja {___(y_test, pred):.2f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-klasyfikacja-08",
  "temat": "ml-klasyfikacja",
  "title": "Który model lepiej rozpoznaje nowotwór?",
  "difficulty": "hard",
  "html": "<p>Szpital porównuje dwa modele, które na podstawie badań komórek oceniają, czy guz jest łagodny. Lekarzy interesuje nie tylko, jak często model ma rację przy jednym progu, ale też jak dobrze układa pacjentów od „najpewniej łagodny” do „najpewniej złośliwy” — to mierzy pole pod krzywą ROC (AUC, od 0.5 = rzut monetą do 1 = idealnie).</p><p>Który model jest lepszy w obu miarach?</p><p><b>Dane:</b> publiczny zbiór <b>breast_cancer</b> (sklearn, 569 guzów, 30 cech; <code>y</code> = 1 łagodny) w kodzie startowym; sprawdzian 30% ze <code>stratify</code>, <code>random_state=0</code>.</p><p><b>Odpowiedz:</b> accuracy i AUC obu modeli (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.metrics import roc_auc_score, accuracy_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nmodele = {\n    \"regresja logistyczna\": make_pipeline(StandardScaler(), LogisticRegression()),\n    \"drzewo (głębokość 3)\": DecisionTreeClassifier(max_depth=3, random_state=0),\n}\n\n# TODO: dla każdego modelu: naucz, policz szanse klasy 1 na sprawdzianie,\n#       wypisz accuracy i AUC (3 miejsca)\nfor nazwa, model in modele.items():\n    ___\n",
  "solution": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.metrics import roc_auc_score, accuracy_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nmodele = {\n    \"regresja logistyczna\": make_pipeline(StandardScaler(), LogisticRegression()),\n    \"drzewo (głębokość 3)\": DecisionTreeClassifier(max_depth=3, random_state=0),\n}\nfor nazwa, model in modele.items():\n    model.fit(X_train, y_train)\n    szansa = model.predict_proba(X_test)[:, 1]\n    print(f\"{nazwa}: accuracy {accuracy_score(y_test, model.predict(X_test)):.3f}, AUC {roc_auc_score(y_test, szansa):.3f}\")\n",
  "wynik": "regresja logistyczna: accuracy 0.959, AUC 0.996\ndrzewo (głębokość 3): accuracy 0.901, AUC 0.904\n",
  "kompendium": [
   "metoda-ml-klasyfikacja-poglebienie-3",
   "metoda-ml-breast-cancer-klasyfikacja-api-2"
  ],
  "wykres": false,
  "sytuacja": "<p>Szpital porównuje dwa modele, które na podstawie badań komórek oceniają, czy guz jest łagodny. Lekarzy interesuje nie tylko, jak często model ma rację przy jednym progu, ale też jak dobrze układa pacjentów od „najpewniej łagodny” do „najpewniej złośliwy” — to mierzy pole pod krzywą ROC (AUC, od 0.5 = rzut monetą do 1 = idealnie).</p><p>Który model jest lepszy w obu miarach?</p>",
  "dane": "publiczny zbiór <b>breast_cancer</b> (sklearn, 569 guzów, 30 cech; <code>y</code> = 1 łagodny) w kodzie startowym; sprawdzian 30% ze <code>stratify</code>, <code>random_state=0</code>.",
  "odpowiedz": "accuracy i AUC obu modeli (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Regresja logistyczna wygrywa wyraźnie: accuracy 0.959 i AUC 0.996 wobec 0.901 i 0.904 dla drzewa — prawie idealnie porządkuje pacjentów od najmniej do najbardziej ryzykownych.",
  "stopnie": {
   "1": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\n",
   "2": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.metrics import roc_auc_score, accuracy_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nmodele = {\n    \"regresja logistyczna\": make_pipeline(StandardScaler(), LogisticRegression()),\n    \"drzewo (głębokość 3)\": DecisionTreeClassifier(max_depth=3, random_state=0),\n}\n\n# TODO: dla każdego modelu: naucz, policz szanse klasy 1 na sprawdzianie,\n#       wypisz accuracy i AUC (3 miejsca)\nfor nazwa, model in modele.items():\n    ___\n",
   "3": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.metrics import roc_auc_score, accuracy_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nmodele = {\n    \"regresja logistyczna\": make_pipeline(StandardScaler(), ___()),\n    \"drzewo (głębokość 3)\": DecisionTreeClassifier(max_depth=3, random_state=0),\n}\nfor nazwa, model in modele.___():\n    model.fit(X_train, y_train)\n    szansa = model.predict_proba(X_test)[:, ___]\n    print(f\"{nazwa}: accuracy {accuracy_score(y_test, model.predict(X_test)):.3f}, AUC {___(y_test, szansa):.3f}\")\n",
   "4": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.metrics import roc_auc_score, accuracy_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nmodele = {\n    \"regresja logistyczna\": make_pipeline(StandardScaler(), LogisticRegression()),\n    \"drzewo (głębokość 3)\": DecisionTreeClassifier(max_depth=___, random_state=0),\n}\n# items() daje pary (nazwa, model)\nfor nazwa, model in modele.items():\n    model.___(X_train, y_train)\n    # AUC potrzebuje SZANS (predict_proba), nie decyzji 0/1\n    szansa = model.___(X_test)[:, 1]\n    print(f\"{nazwa}: accuracy {accuracy_score(y_test, model.predict(X_test)):.3f}, AUC {roc_auc_score(___, szansa):.3f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-klasyfikacja-09",
  "temat": "ml-klasyfikacja",
  "title": "Wina: dlaczego kNN myli się bez skalowania?",
  "difficulty": "hard",
  "html": "<p>Winnica chce rozpoznawać odmianę wina (3 odmiany) po 13 pomiarach chemicznych metodą „najbliższych sąsiadów”. Jedna z cech (prolina) ma liczby rzędu setek i tysięcy, inna (odcień) — poniżej 2.</p><p>Porównaj zakresy tych dwóch cech i trafność kNN bez skalowania i ze skalowaniem. Skąd taka różnica?</p><p><b>Dane:</b> publiczny zbiór <b>wine</b> (sklearn, 178 win, 13 cech, ramka <code>X</code>) w kodzie startowym; sprawdzian 30% ze <code>stratify</code>, <code>random_state=0</code>; 5 sąsiadów.</p><p><b>Odpowiedz:</b> zakres proliny i odcienia, trafność obu wersji (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True, as_frame=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n\n# TODO: min i max kolumn proline i hue\nprint(\"Zakres proliny:\", ___)\n\n# TODO: kNN (5 sąsiadów) bez skalowania — trafność na sprawdzianie\n# TODO: to samo w potoku ze StandardScaler — trafność na sprawdzianie\n",
  "solution": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True, as_frame=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nprint(\"Zakres proliny:\", X[\"proline\"].min(), \"–\", X[\"proline\"].max())\nprint(\"Zakres odcienia:\", X[\"hue\"].min(), \"–\", X[\"hue\"].max())\nsurowy = KNeighborsClassifier(n_neighbors=5).fit(X_train, y_train)\nprint(f\"kNN bez skalowania: {surowy.score(X_test, y_test):.3f}\")\nskalowany = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=5)).fit(X_train, y_train)\nprint(f\"kNN ze skalowaniem: {skalowany.score(X_test, y_test):.3f}\")\n",
  "wynik": "Zakres proliny: 278.0 – 1680.0\nZakres odcienia: 0.48 – 1.71\nkNN bez skalowania: 0.722\nkNN ze skalowaniem: 0.963\n",
  "kompendium": [
   "metoda-ml-przeglad-algorytmow-1",
   "pojecie-standaryzacja",
   "metoda-ml-breast-cancer-klasyfikacja-api-2"
  ],
  "wykres": false,
  "sytuacja": "<p>Winnica chce rozpoznawać odmianę wina (3 odmiany) po 13 pomiarach chemicznych metodą „najbliższych sąsiadów”. Jedna z cech (prolina) ma liczby rzędu setek i tysięcy, inna (odcień) — poniżej 2.</p><p>Porównaj zakresy tych dwóch cech i trafność kNN bez skalowania i ze skalowaniem. Skąd taka różnica?</p>",
  "dane": "publiczny zbiór <b>wine</b> (sklearn, 178 win, 13 cech, ramka <code>X</code>) w kodzie startowym; sprawdzian 30% ze <code>stratify</code>, <code>random_state=0</code>; 5 sąsiadów.",
  "odpowiedz": "zakres proliny i odcienia, trafność obu wersji (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Prolina sięga od 278.0 do 1680.0, odcień tylko od 0.48 do 1.71, więc bez skalowania odległość liczy prawie sama prolina i trafność wynosi 0.722; po skalowaniu wszystkie cechy się liczą i trafność rośnie do 0.963.",
  "stopnie": {
   "1": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True, as_frame=True)\n\n",
   "2": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True, as_frame=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n\n# TODO: min i max kolumn proline i hue\nprint(\"Zakres proliny:\", ___)\n\n# TODO: kNN (5 sąsiadów) bez skalowania — trafność na sprawdzianie\n# TODO: to samo w potoku ze StandardScaler — trafność na sprawdzianie\n",
   "3": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True, as_frame=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nprint(\"Zakres proliny:\", X[\"proline\"].min(), \"–\", X[\"proline\"].___())\nprint(\"Zakres odcienia:\", X[___].min(), \"–\", X[\"hue\"].max())\nsurowy = KNeighborsClassifier(n_neighbors=5).fit(X_train, y_train)\nprint(f\"kNN bez skalowania: {surowy.score(X_test, y_test):.3f}\")\nskalowany = make_pipeline(___, KNeighborsClassifier(n_neighbors=5)).fit(X_train, y_train)\nprint(f\"kNN ze skalowaniem: {skalowany.___(X_test, y_test):.3f}\")\n",
   "4": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True, as_frame=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nprint(\"Zakres proliny:\", X[\"proline\"].___(), \"–\", X[\"proline\"].max())\nprint(\"Zakres odcienia:\", X[\"hue\"].min(), \"–\", X[\"hue\"].max())\nsurowy = KNeighborsClassifier(n_neighbors=___).fit(X_train, y_train)\n# score dla klasyfikacji = trafność (accuracy)\nprint(f\"kNN bez skalowania: {surowy.score(X_test, y_test):.3f}\")\n# make_pipeline(skaler, model) — skaler uczy się tylko na X_train\nskalowany = ___(StandardScaler(), KNeighborsClassifier(n_neighbors=5)).fit(X_train, y_train)\nprint(f\"kNN ze skalowaniem: {skalowany.score(X_test, ___):.3f}\")\n"
  }
 }
]);
