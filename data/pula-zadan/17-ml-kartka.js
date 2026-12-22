// PULA ZADAŃ — temat: ML na liczbach (najpierw na kartce, potem sprawdź kodem). PISANE RĘCZNIE (3Z czat 3) — build.py tego pliku nie generuje.
window.PULA_ZADAN = (window.PULA_ZADAN || []).concat([
 {
  "type": "exercise",
  "id": "pz-mlk-01",
  "temat": "ml-kartka",
  "title": "Który model wyceny jest bezpieczniejszy?",
  "difficulty": "easy",
  "html": "",
  "sytuacja": "<p>W biurze nieruchomości testujecie dwa modele, które wyceniają mieszkania. Sprawdziliście je na 4 mieszkaniach, które już się sprzedały, więc znacie prawdziwe ceny.</p><p>Szefowa pyta: <b>który model myli się mniej — i czy któryś nie ma groźnych, dużych wpadek?</b></p>",
  "kartka": {
   "cel": "<p><b>Co liczymy?</b> Jak bardzo każdy model myli się w cenach — dwiema miarami: <b>MAE</b> (o ile średnio się myli) i <b>RMSE</b> (to samo, ale duże pomyłki liczą się mocniej).</p><p><b>Po co?</b> Sama średnia pomyłka może ukryć jedną wielką wpadkę. Porównanie MAE z RMSE pokazuje, czy model myli się „po trochu za każdym razem”, czy „zwykle trafia, ale raz porządnie”.</p><p>Liczysz na kartce (kalkulator wolno). <b>Błąd</b> = prawdziwa cena <b>minus</b> cena z modelu. Minus w błędzie znaczy: model dał za dużo; plus: model dał za mało.</p>",
   "tabela": {
    "naglowki": [
     "Mieszkanie",
     "Prawdziwa cena",
     "Model A",
     "Model B"
    ],
    "wiersze": [
     [
      "1",
      "420",
      "414",
      "404"
     ],
     [
      "2",
      "350",
      "356",
      "366"
     ],
     [
      "3",
      "510",
      "500",
      "494"
     ],
     [
      "4",
      "600",
      "558",
      "616"
     ]
    ],
    "podpis": "ceny w tys. zł"
   },
   "kroki": [
    {
     "tytul": "Krok 1. Błędy modelu A",
     "opis": "<ol><li>Bierzesz cenę z kolumny „Prawdziwa cena”.</li><li>Odejmujesz cenę z kolumny „Model A” z tego samego wiersza.</li><li>Wynik może wyjść na minusie — wpisz go z minusem (np. <code>-6</code>).</li></ol>",
     "linie": [
      {
       "dz": "420 − 414",
       "odp": 6,
       "skad": "mieszkanie 1"
      },
      {
       "dz": "350 − 356",
       "odp": -6,
       "skad": "mieszkanie 2"
      },
      {
       "dz": "510 − 500",
       "odp": 10,
       "skad": "mieszkanie 3"
      },
      {
       "dz": "600 − 558",
       "odp": 42,
       "skad": "mieszkanie 4"
      }
     ],
     "znaczy": "Model A zwykle myli się o 6–10 tys., ale mieszkanie 4 wycenił aż o 42 tys. za nisko."
    },
    {
     "tytul": "Krok 2. MAE modelu A — średnia pomyłka",
     "opis": "<ol><li>Z każdego błędu z kroku 1 <b>zdejmujesz minus</b> (−6 staje się 6) — liczy się tylko, o ile model się pomylił.</li><li>Dodajesz te 4 liczby.</li><li>Dzielisz przez 4, bo są 4 mieszkania (to zwykła średnia).</li></ol>",
     "linie": [
      {
       "dz": "6 + 6 + 10 + 42",
       "odp": 64,
       "skad": "błędy z kroku 1 bez minusa"
      },
      {
       "dz": "64 : 4",
       "odp": 16,
       "skad": "suma z linijki wyżej, 4 mieszkania"
      }
     ],
     "znaczy": "MAE = 16: model A myli się średnio o 16 tys. zł na mieszkanie."
    },
    {
     "tytul": "Krok 3. RMSE modelu A — duże pomyłki ważą więcej",
     "opis": "<ol><li>Każdy błąd z kroku 1 mnożysz <b>przez niego samego</b> (to jest „do kwadratu”). Minus razy minus daje plus, więc minusy znikają same.</li><li>Dodajesz 4 kwadraty.</li><li>Dzielisz przez 4 (średnia kwadratów — to jest MSE).</li><li>Wyciągasz pierwiastek: szukasz liczby, która razy ona sama daje wynik z punktu 3 (wracasz w ten sposób do tysięcy zł).</li></ol>",
     "linie": [
      {
       "dz": "6 × 6",
       "odp": 36,
       "skad": "błąd mieszkania 1"
      },
      {
       "dz": "(−6) × (−6)",
       "odp": 36,
       "skad": "błąd mieszkania 2; minus razy minus = plus"
      },
      {
       "dz": "10 × 10",
       "odp": 100,
       "skad": "błąd mieszkania 3"
      },
      {
       "dz": "42 × 42",
       "odp": 1764,
       "skad": "błąd mieszkania 4"
      },
      {
       "dz": "36 + 36 + 100 + 1764",
       "odp": 1936,
       "skad": "cztery kwadraty z linijek wyżej"
      },
      {
       "dz": "1936 : 4",
       "odp": 484,
       "skad": "to jest MSE"
      },
      {
       "dz": "√484",
       "odp": 22,
       "skad": "sprawdź: ile razy ono samo daje 484? spróbuj 22 × 22"
      }
     ],
     "znaczy": "RMSE = 22, czyli więcej niż MAE = 16. Kwadrat zrobił z błędu 42 aż 1764 — ta jedna wpadka „podbiła” wynik."
    },
    {
     "tytul": "Krok 4. To samo dla modelu B",
     "opis": "<ol><li>Błędy: prawdziwa cena minus kolumna „Model B”.</li><li>MAE: zdejmij minusy, dodaj, podziel przez 4.</li><li>RMSE: każdy błąd razy on sam, średnia, pierwiastek. Tu wszystkie błędy mają tę samą wielkość, więc wystarczy policzyć jeden kwadrat.</li></ol>",
     "linie": [
      {
       "dz": "420 − 404",
       "odp": 16,
       "skad": "mieszkanie 1"
      },
      {
       "dz": "350 − 366",
       "odp": -16,
       "skad": "mieszkanie 2"
      },
      {
       "dz": "510 − 494",
       "odp": 16,
       "skad": "mieszkanie 3"
      },
      {
       "dz": "600 − 616",
       "odp": -16,
       "skad": "mieszkanie 4"
      },
      {
       "dz": "(16 + 16 + 16 + 16) : 4",
       "odp": 16,
       "skad": "MAE modelu B — błędy bez minusa"
      },
      {
       "dz": "16 × 16",
       "odp": 256,
       "skad": "kwadrat każdego błędu (wszystkie takie same)"
      },
      {
       "dz": "(256 + 256 + 256 + 256) : 4",
       "odp": 256,
       "skad": "MSE modelu B"
      },
      {
       "dz": "√256",
       "odp": 16,
       "skad": "RMSE modelu B"
      }
     ],
     "znaczy": "Model B myli się zawsze o 16 tys. — MAE i RMSE są równe, bo nie ma żadnej dużej wpadki."
    },
    {
     "tytul": "Krok 5. Porównaj: RMSE minus MAE",
     "opis": "<ol><li>Od RMSE odejmujesz MAE tego samego modelu.</li><li>Im większa różnica, tym bardziej błędy są nierówne (jedna duża wpadka).</li></ol>",
     "linie": [
      {
       "dz": "22 − 16",
       "odp": 6,
       "skad": "model A: RMSE z kroku 3, MAE z kroku 2"
      },
      {
       "dz": "16 − 16",
       "odp": 0,
       "skad": "model B: liczby z kroku 4"
      }
     ],
     "znaczy": "Różnica 0 = błędy równe. Różnica wyraźnie powyżej 0 = gdzieś jest duża pomyłka, której sama MAE nie pokazuje."
    }
   ],
   "wniosek": "<p>Oba modele mylą się <b>średnio o 16 tys. zł</b> (MAE taki sam), więc sama MAE ich nie odróżnia. RMSE już tak: <b>A = 22, B = 16</b>. Model A zwykle trafia blisko, ale jedno mieszkanie wycenił o 42 tys. za nisko; model B nigdy nie myli się o więcej niż 16 tys.</p><p>Dla agencji, w której jedna duża pomyłka to stracony klient, lepszy jest <b>model B</b>. Zasada na przyszłość: <b>RMSE wyraźnie większe od MAE = szukaj dużych pomyłek</b>.</p>",
   "dalej": "<p><b>Co robi się zaraz potem:</b> oglądasz mieszkanie z największym błędem (tu nr 4) — czy to wyjątek (wartość odstająca), czy model czegoś nie widzi (np. brakuje cechy „taras”). W kodzie te same miary liczy biblioteka: <code>mean_absolute_error</code>, <code>mean_squared_error</code> (+ pierwiastek), często też <code>r2_score</code>.</p>"
  },
  "kompendium": [
   "metoda-ml-blad-metryki-regresji-2",
   "metoda-ml-blad-metryki-regresji-4"
  ],
  "starter": "import numpy as np\nfrom sklearn.metrics import mean_absolute_error, mean_squared_error\n\nprawdziwe = np.array([420, 350, 510, 600])\nmodel_a = np.array([414, 356, 500, 558])\nmodel_b = np.array([404, 366, 494, 616])\n\n# 1) błędy modelu A: prawdziwa cena MINUS cena z modelu\n#    ___ : wpisz nazwę tablicy z cenami modelu A (jest wyżej)\nbledy_a = prawdziwe - ___\nprint(\"Błędy A:\", bledy_a)\n\n# 2) MAE = średnia z błędów bez minusa\n#    ___ : abs = „zdejmij minus” (to samo, co robiłeś na kartce)\nmae_a = np.mean(np.___(bledy_a))\n\n# 3) RMSE = każdy błąd do kwadratu -> średnia -> pierwiastek\n#    ___ : do której potęgi? (kwadrat = liczba razy ona sama)\nrmse_a = np.sqrt(np.mean(bledy_a ** ___))\nprint(\"A: MAE =\", mae_a, \"| RMSE =\", rmse_a)\n\n# 4) to samo dla modelu B, ale gotowymi funkcjami z biblioteki\n#    ___ : wpisz nazwę tablicy z cenami modelu B\nmae_b = mean_absolute_error(prawdziwe, ___)\nrmse_b = np.sqrt(mean_squared_error(prawdziwe, model_b))\nprint(\"B: MAE =\", mae_b, \"| RMSE =\", rmse_b)\n",
  "solution": "import numpy as np\nfrom sklearn.metrics import mean_absolute_error, mean_squared_error\n\nprawdziwe = np.array([420, 350, 510, 600])\nmodel_a = np.array([414, 356, 500, 558])\nmodel_b = np.array([404, 366, 494, 616])\n\nbledy_a = prawdziwe - model_a\nprint(\"Błędy A:\", bledy_a)\n\nmae_a = np.mean(np.abs(bledy_a))\nrmse_a = np.sqrt(np.mean(bledy_a ** 2))\nprint(\"A: MAE =\", mae_a, \"| RMSE =\", rmse_a)\n\nmae_b = mean_absolute_error(prawdziwe, model_b)\nrmse_b = np.sqrt(mean_squared_error(prawdziwe, model_b))\nprint(\"B: MAE =\", mae_b, \"| RMSE =\", rmse_b)\n",
  "wynik": "Błędy A: [ 6 -6 10 42]\nA: MAE = 16.0 | RMSE = 22.0\nB: MAE = 16.0 | RMSE = 16.0\n",
  "wykres": false,
  "wniosek": "Oba modele mylą się średnio o 16 tys. zł, ale model A ma jedną dużą wpadkę (RMSE 22 > MAE 16) — bezpieczniejszy jest model B."
 }
]);
