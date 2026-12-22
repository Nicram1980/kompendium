// PULA ZADAŃ (tryb „Bez AI” generatora w Pracowni) — temat: ML: konwolucja i CNN w NumPy (filtr, pooling, parametry).
// AUTOGENEROWANE ze specyfikacji; „Ma wyjść” = prawdziwy wydruk rozwiązania wzorcowego. Każde zadanie samodzielne.
window.PULA_ZADAN = (window.PULA_ZADAN || []).concat([
 {
  "type": "exercise",
  "id": "pz-ml-cnn-01",
  "temat": "ml-cnn",
  "title": "Filtr, który widzi krawędź",
  "difficulty": "easy",
  "html": "<p>Obrazek 5×5 ma po lewej ciemne piksele (0), a po prawej jasne (9) — w środku jest pionowa krawędź. Filtr 3×3 ma lewą kolumnę −1, środkową 0 i prawą +1: odejmuje lewą stronę okienka od prawej.</p><p>Przesuń filtr po całym obrazku (okienko 3×3 krok po kroku) i w każdym miejscu policz sumę „piksel × waga filtra”. Gdzie filtr daje duże liczby, a gdzie zero?</p><p><b>Dane:</b> tablice <code>obraz</code> (5×5) i <code>filtr</code> (3×3) w kodzie startowym; bez ramki z zer (padding „valid”).</p><p><b>Odpowiedz:</b> kształt mapy wyjściowej i całą mapę 3×3 + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nobraz = np.array([[0, 0, 9, 9, 9]] * 5)\nfiltr = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\n\n# TODO: pusta mapa 3×3 na wyniki (liczby całkowite)\nwyjscie = ___\n\n# TODO: dwie pętle po i, j (0, 1, 2): okienko 3×3 z obrazu, suma „okienko × filtr” → wyjscie[i, j]; wypisz kształt i mapę\n",
  "solution": "import numpy as np\nobraz = np.array([[0, 0, 9, 9, 9]] * 5)\nfiltr = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\n\nwyjscie = np.zeros((3, 3), dtype=int)\nfor i in range(3):\n    for j in range(3):\n        okno = obraz[i:i+3, j:j+3]\n        wyjscie[i, j] = np.sum(okno * filtr)\nprint(\"Kształt wyjścia:\", wyjscie.shape)\nprint(wyjscie)\n",
  "wynik": "Kształt wyjścia: (3, 3)\n[[27 27  0]\n [27 27  0]\n [27 27  0]]\n",
  "kompendium": [
   "pojecie-konwolucja",
   "metoda-ml-cnn-wprowadzenie-1",
   "metoda-ml-cnn-wprowadzenie-4"
  ],
  "wykres": false,
  "sytuacja": "<p>Obrazek 5×5 ma po lewej ciemne piksele (0), a po prawej jasne (9) — w środku jest pionowa krawędź. Filtr 3×3 ma lewą kolumnę −1, środkową 0 i prawą +1: odejmuje lewą stronę okienka od prawej.</p><p>Przesuń filtr po całym obrazku (okienko 3×3 krok po kroku) i w każdym miejscu policz sumę „piksel × waga filtra”. Gdzie filtr daje duże liczby, a gdzie zero?</p>",
  "dane": "tablice <code>obraz</code> (5×5) i <code>filtr</code> (3×3) w kodzie startowym; bez ramki z zer (padding „valid”).",
  "odpowiedz": "kształt mapy wyjściowej i całą mapę 3×3 + jedno zdanie wniosku.",
  "wniosek": "Mapa ma kształt (3, 3): w dwóch lewych kolumnach jest 27 (okienko łapie przejście z 0 na 9), a w prawej 0 (okienko leży na samych dziewiątkach) — filtr „świeci” tylko tam, gdzie jest krawędź.",
  "stopnie": {
   "1": "import numpy as np\nobraz = np.array([[0, 0, 9, 9, 9]] * 5)\nfiltr = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\n\n",
   "2": "import numpy as np\nobraz = np.array([[0, 0, 9, 9, 9]] * 5)\nfiltr = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\n\n# TODO: pusta mapa 3×3 na wyniki (liczby całkowite)\nwyjscie = ___\n\n# TODO: dwie pętle po i, j (0, 1, 2): okienko 3×3 z obrazu, suma „okienko × filtr” → wyjscie[i, j]; wypisz kształt i mapę\n",
   "3": "import numpy as np\nobraz = np.array([[0, 0, 9, 9, 9]] * 5)\nfiltr = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\n\nwyjscie = np.zeros((3, 3), dtype=int)\nfor i in range(3):\n    for j in range(___):\n        okno = obraz[i:i+3, ___]\n        wyjscie[i, j] = np.sum(okno * ___)\nprint(\"Kształt wyjścia:\", wyjscie.shape)\nprint(wyjscie)\n",
   "4": "import numpy as np\nobraz = np.array([[0, 0, 9, 9, 9]] * 5)\nfiltr = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\n\nwyjscie = np.zeros((3, 3), dtype=int)\nfor i in range(3):\n    for j in range(3):\n        # okienko 3×3 zaczynające się w wierszu i, kolumnie j\n        okno = obraz[i:i+3, j:___]\n        # mnożysz pole po polu i sumujesz wszystko — to jedna liczba mapy\n        wyjscie[i, j] = np.___(okno * filtr)\nprint(\"Kształt wyjścia:\", wyjscie.___)\nprint(wyjscie)\n"
  },
  "kartkaDodatek": {
   "cel": "<p><b>Co liczymy?</b> Dwie liczby mapy: okienko w lewym górnym rogu i okienko przy prawym brzegu.</p><p><b>Po co?</b> Żeby zobaczyć, że konwolucja to zwykłe „mnożysz pole po polu i dodajesz”.</p>",
   "tabela": {
    "naglowki": [
     "Kolumna obrazka",
     "0",
     "1",
     "2",
     "3",
     "4"
    ],
    "wiersze": [
     [
      "każdy wiersz",
      "0",
      "0",
      "9",
      "9",
      "9"
     ]
    ],
    "podpis": "Filtr w każdym wierszu: lewa kolumna −1, środkowa 0, prawa +1."
   },
   "kroki": [
    {
     "tytul": "Krok 1. Okienko w kolumnach 0, 1, 2",
     "opis": "<ol><li>Jeden wiersz okienka to liczby 0, 0, 9.</li><li>Mnożysz je przez −1, 0, +1 i dodajesz.</li><li>Okienko ma 3 takie same wiersze — wynik wiersza mnożysz przez 3.</li></ol>",
     "linie": [
      {
       "dz": "(−1) × 0 + 0 × 0 + 1 × 9",
       "odp": 9,
       "skad": "jeden wiersz"
      },
      {
       "dz": "9 × 3",
       "odp": 27,
       "skad": "całe okienko = mapa[0, 0]"
      }
     ],
     "znaczy": "Po lewej ciemno, po prawej jasno → duża liczba: tu jest krawędź."
    },
    {
     "tytul": "Krok 2. Okienko w kolumnach 2, 3, 4",
     "opis": "<ol><li>Jeden wiersz okienka to 9, 9, 9.</li><li>Mnożysz przez −1, 0, +1, dodajesz, potem × 3.</li></ol>",
     "linie": [
      {
       "dz": "(−1) × 9 + 0 × 9 + 1 × 9",
       "odp": 0,
       "skad": "jeden wiersz"
      },
      {
       "dz": "0 × 3",
       "odp": 0,
       "skad": "mapa[0, 2]"
      }
     ],
     "znaczy": "Wszędzie tak samo jasno → filtr daje 0: brak krawędzi."
    }
   ],
   "wniosek": "<p>Filtr to „pytanie” zadawane każdemu kawałkowi obrazu: „czy tu jest pionowa krawędź?”. Duża liczba = tak, zero = nie.</p>",
   "dalej": "<p><b>Co robi się zaraz potem:</b> na mapę nakłada się ReLU (ujemne → 0) i pooling, a w prawdziwej sieci wag filtra się nie wpisuje — sieć sama ich się uczy (<code>Conv2D</code> w Keras, <code>nn.Conv2d</code> w PyTorch).</p>"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-cnn-02",
  "temat": "ml-cnn",
  "title": "Ile pól będzie miała mapa?",
  "difficulty": "easy",
  "html": "<p>Projektujesz sieć do obrazków i chcesz wiedzieć, jak duża mapa wyjdzie z każdej warstwy, zanim cokolwiek uruchomisz. Rozmiar zależy od czterech liczb: bok obrazka <b>n</b>, bok filtra <b>k</b>, grubość ramki z zer <b>p</b> (padding) i krok przesuwania <b>s</b> (stride). Wzór: (n − k + 2·p) // s + 1.</p><p>Napisz funkcję liczącą bok mapy i sprawdź pięć ustawień.</p><p><b>Dane:</b> bez danych — tylko liczby z treści; funkcja z 4 argumentami: n, k, p, s; ustawienia (n, k, p, s): (28, 3, 0, 1), (28, 3, 1, 1), (28, 3, 0, 2), (32, 5, 2, 1), (8, 3, 0, 1).</p><p><b>Odpowiedz:</b> bok mapy dla pięciu ustawień + jedno zdanie wniosku.</p>",
  "starter": "# TODO: funkcja rozmiar(n, k, p, s) — zwraca (n - k + 2·p) // s + 1\ndef rozmiar(n, k, p, s):\n    ___\n\n# TODO: wypisz bok mapy dla pięciu ustawień z treści\n",
  "solution": "def rozmiar(n, k, p, s):\n    return (n - k + 2 * p) // s + 1\nprint(\"28, filtr 3, bez ramki, krok 1:\", rozmiar(28, 3, 0, 1))\nprint(\"28, filtr 3, ramka 1, krok 1:\", rozmiar(28, 3, 1, 1))\nprint(\"28, filtr 3, bez ramki, krok 2:\", rozmiar(28, 3, 0, 2))\nprint(\"32, filtr 5, ramka 2, krok 1:\", rozmiar(32, 5, 2, 1))\nprint(\"8, filtr 3, bez ramki, krok 1:\", rozmiar(8, 3, 0, 1))\n",
  "wynik": "28, filtr 3, bez ramki, krok 1: 26\n28, filtr 3, ramka 1, krok 1: 28\n28, filtr 3, bez ramki, krok 2: 13\n32, filtr 5, ramka 2, krok 1: 32\n8, filtr 3, bez ramki, krok 1: 6\n",
  "kompendium": [
   "metoda-ml-cnn-wprowadzenie-2",
   "sp-padding",
   "sp-strides",
   "metoda-slownik-idiomy-cnn-3"
  ],
  "wykres": false,
  "sytuacja": "<p>Projektujesz sieć do obrazków i chcesz wiedzieć, jak duża mapa wyjdzie z każdej warstwy, zanim cokolwiek uruchomisz. Rozmiar zależy od czterech liczb: bok obrazka <b>n</b>, bok filtra <b>k</b>, grubość ramki z zer <b>p</b> (padding) i krok przesuwania <b>s</b> (stride). Wzór: (n − k + 2·p) // s + 1.</p><p>Napisz funkcję liczącą bok mapy i sprawdź pięć ustawień.</p>",
  "dane": "bez danych — tylko liczby z treści; funkcja z 4 argumentami: n, k, p, s; ustawienia (n, k, p, s): (28, 3, 0, 1), (28, 3, 1, 1), (28, 3, 0, 2), (32, 5, 2, 1), (8, 3, 0, 1).",
  "odpowiedz": "bok mapy dla pięciu ustawień + jedno zdanie wniosku.",
  "wniosek": "Bez ramki obrazek 28 kurczy się do 26, ramka 1 przy filtrze 3 zachowuje 28 (to padding „same”), krok 2 prawie połowi bok (13), a obrazek cyfry 8×8 po filtrze 3×3 ma już tylko 6×6.",
  "stopnie": {
   "1": "",
   "2": "# TODO: funkcja rozmiar(n, k, p, s) — zwraca (n - k + 2·p) // s + 1\ndef rozmiar(n, k, p, s):\n    ___\n\n# TODO: wypisz bok mapy dla pięciu ustawień z treści\n",
   "3": "def rozmiar(n, k, p, s):\n    return (n - k + 2 * ___) // s + 1\nprint(\"28, filtr 3, bez ramki, krok 1:\", rozmiar(28, 3, 0, 1))\nprint(\"28, filtr 3, ramka 1, krok 1:\", rozmiar(28, 3, ___, 1))\nprint(\"28, filtr 3, bez ramki, krok 2:\", rozmiar(28, 3, 0, ___))\nprint(\"32, filtr 5, ramka 2, krok 1:\", rozmiar(32, 5, 2, 1))\nprint(\"8, filtr 3, bez ramki, krok 1:\", rozmiar(___, 3, 0, 1))\n",
   "4": "def rozmiar(n, k, p, s):\n    # // to dzielenie „w dół” do całości (nie zostaje ułamek)\n    return (n - k + 2 * p) ___ s + 1\nprint(\"28, filtr 3, bez ramki, krok 1:\", rozmiar(28, 3, 0, 1))\nprint(\"28, filtr 3, ramka 1, krok 1:\", rozmiar(28, 3, 1, 1))\nprint(\"28, filtr 3, bez ramki, krok 2:\", rozmiar(28, 3, 0, 2))\n# n=32, k=5, p=2, s=1\nprint(\"32, filtr 5, ramka 2, krok 1:\", rozmiar(___, ___, ___, ___))\nprint(\"8, filtr 3, bez ramki, krok 1:\", rozmiar(8, 3, 0, 1))\n"
  },
  "kartkaDodatek": {
   "cel": "<p><b>Co liczymy?</b> Bok mapy dla dwóch ustawień ze wzoru (n − k + 2·p) : s + 1 (dzielenie do całości w dół).</p><p><b>Po co?</b> Rozmiary map to najczęstszy błąd przy budowie CNN — „shape mismatch” przy warstwie gęstej.</p>",
   "tabela": {
    "naglowki": [
     "Ustawienie",
     "n",
     "k",
     "p",
     "s"
    ],
    "wiersze": [
     [
      "A",
      "28",
      "3",
      "1",
      "1"
     ],
     [
      "B",
      "28",
      "3",
      "0",
      "2"
     ]
    ]
   },
   "kroki": [
    {
     "tytul": "Krok 1. Ustawienie A (ramka 1, krok 1)",
     "opis": "<ol><li>Od boku obrazka odejmujesz bok filtra.</li><li>Dodajesz 2 × ramka (ramka jest z obu stron).</li><li>Dzielisz przez krok (tu 1 — nic nie zmienia) i dodajesz 1.</li></ol>",
     "linie": [
      {
       "dz": "28 − 3 + 2 × 1",
       "odp": 27,
       "skad": "licznik"
      },
      {
       "dz": "27 : 1 + 1",
       "odp": 28,
       "skad": "bok mapy"
      }
     ],
     "znaczy": "Wyszło tyle samo co obrazek — ramka 1 przy filtrze 3 „oddaje” to, co filtr zjada."
    },
    {
     "tytul": "Krok 2. Ustawienie B (bez ramki, krok 2)",
     "opis": "<ol><li>28 − 3 + 0 = 25.</li><li>25 : 2 = 12,5 → bierzesz całość w dół: 12.</li><li>Dodajesz 1.</li></ol>",
     "linie": [
      {
       "dz": "28 − 3 + 2 × 0",
       "odp": 25,
       "skad": "licznik"
      },
      {
       "dz": "12 + 1",
       "odp": 13,
       "skad": "25 : 2 w dół = 12, potem + 1"
      }
     ],
     "znaczy": "Krok 2 = filtr przeskakuje co drugie pole, więc mapa ma prawie połowę boku."
    }
   ],
   "wniosek": "<p>Ramka (padding) dodaje pola, filtr i krok je zabierają. „same” = taki sam rozmiar, „valid” = bez ramki, mapa mniejsza.</p>",
   "dalej": "<p><b>Co robi się zaraz potem:</b> liczy się, ile liczb wejdzie do warstwy gęstej po <code>Flatten</code> (bok × bok × liczba filtrów) — albo zamiast liczyć, patrzy się w <code>model.summary()</code>.</p>"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-cnn-03",
  "temat": "ml-cnn",
  "title": "Pooling: zostaw najmocniejsze",
  "difficulty": "medium",
  "html": "<p>Filtr dał mapę cech 4×4. Żeby sieć liczyła szybciej i mniej zależała od tego, czy wzór jest piksel w lewo czy w prawo, mapę zmniejsza się: dzielisz ją na kwadraty 2×2 i z każdego zostawiasz jedną liczbę — największą (max pooling) albo średnią (average pooling).</p><p>Jaka mapa 2×2 zostanie w obu wersjach?</p><p><b>Dane:</b> tablica <code>mapa</code> (4×4) w kodzie startowym; okna 2×2 bez nakładania (krok 2).</p><p><b>Odpowiedz:</b> mapa po max poolingu i po average poolingu + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nmapa = np.array([[1, 3, 2, 0], [4, 6, 1, 1], [0, 2, 5, 7], [1, 1, 3, 2]])\n\n# TODO: podziel mapę na 4 okna 2×2 (zmiana kształtu na 2, 2, 2, 2)\nokna = ___\n\n# TODO: wypisz maksimum i średnią z każdego okna (osie 1 i 3)\n",
  "solution": "import numpy as np\nmapa = np.array([[1, 3, 2, 0], [4, 6, 1, 1], [0, 2, 5, 7], [1, 1, 3, 2]])\n\nokna = mapa.reshape(2, 2, 2, 2)\nprint(\"Max pooling:\")\nprint(okna.max(axis=(1, 3)))\nprint(\"Average pooling:\")\nprint(okna.mean(axis=(1, 3)))\n",
  "wynik": "Max pooling:\n[[6 2]\n [2 7]]\nAverage pooling:\n[[3.5  1.  ]\n [1.   4.25]]\n",
  "kompendium": [
   "metoda-ml-cnn-wprowadzenie-3",
   "metoda-ml-nn-maxpool2d",
   "metoda-ml-nn-avgpool2d"
  ],
  "wykres": false,
  "sytuacja": "<p>Filtr dał mapę cech 4×4. Żeby sieć liczyła szybciej i mniej zależała od tego, czy wzór jest piksel w lewo czy w prawo, mapę zmniejsza się: dzielisz ją na kwadraty 2×2 i z każdego zostawiasz jedną liczbę — największą (max pooling) albo średnią (average pooling).</p><p>Jaka mapa 2×2 zostanie w obu wersjach?</p>",
  "dane": "tablica <code>mapa</code> (4×4) w kodzie startowym; okna 2×2 bez nakładania (krok 2).",
  "odpowiedz": "mapa po max poolingu i po average poolingu + jedno zdanie wniosku.",
  "wniosek": "Max pooling zostawia [[6, 2], [2, 7]] — najmocniejszy sygnał z każdego kwadratu, a average pooling [[3.5, 1], [1, 4.25]] — rozmyty; z mapy 4×4 zostaje 2×2.",
  "stopnie": {
   "1": "import numpy as np\nmapa = np.array([[1, 3, 2, 0], [4, 6, 1, 1], [0, 2, 5, 7], [1, 1, 3, 2]])\n\n",
   "2": "import numpy as np\nmapa = np.array([[1, 3, 2, 0], [4, 6, 1, 1], [0, 2, 5, 7], [1, 1, 3, 2]])\n\n# TODO: podziel mapę na 4 okna 2×2 (zmiana kształtu na 2, 2, 2, 2)\nokna = ___\n\n# TODO: wypisz maksimum i średnią z każdego okna (osie 1 i 3)\n",
   "3": "import numpy as np\nmapa = np.array([[1, 3, 2, 0], [4, 6, 1, 1], [0, 2, 5, 7], [1, 1, 3, 2]])\n\nokna = mapa.reshape(2, 2, 2, ___)\nprint(\"Max pooling:\")\nprint(okna.___(axis=(1, 3)))\nprint(\"Average pooling:\")\nprint(okna.mean(axis=(1, ___)))\n",
   "4": "import numpy as np\nmapa = np.array([[1, 3, 2, 0], [4, 6, 1, 1], [0, 2, 5, 7], [1, 1, 3, 2]])\n\n# kształt (2, 2, 2, 2) = (wiersz okna, wiersz w oknie, kolumna okna, kolumna w oknie)\nokna = mapa.___(2, 2, 2, 2)\nprint(\"Max pooling:\")\n# osie 1 i 3 = „wewnątrz okna” — po nich bierzesz maksimum\nprint(okna.max(axis=(___, ___)))\nprint(\"Average pooling:\")\nprint(okna.___(axis=(1, 3)))\n"
  },
  "kartkaDodatek": {
   "cel": "<p><b>Co liczymy?</b> Dwa okna 2×2: maksimum i średnią.</p><p><b>Po co?</b> Żeby zobaczyć, że pooling nie ma żadnych wag — tylko wybiera albo uśrednia.</p>",
   "tabela": {
    "naglowki": [
     "",
     "kol. 0",
     "kol. 1",
     "kol. 2",
     "kol. 3"
    ],
    "wiersze": [
     [
      "wiersz 0",
      "1",
      "3",
      "2",
      "0"
     ],
     [
      "wiersz 1",
      "4",
      "6",
      "1",
      "1"
     ],
     [
      "wiersz 2",
      "0",
      "2",
      "5",
      "7"
     ],
     [
      "wiersz 3",
      "1",
      "1",
      "3",
      "2"
     ]
    ]
   },
   "kroki": [
    {
     "tytul": "Krok 1. Lewe górne okno (1, 3, 4, 6)",
     "opis": "<ol><li>Max: wybierasz największą z czterech liczb.</li><li>Średnia: dodajesz cztery liczby i dzielisz przez 4.</li></ol>",
     "linie": [
      {
       "dz": "6",
       "odp": 6,
       "skad": "największa z 1, 3, 4, 6"
      },
      {
       "dz": "(1 + 3 + 4 + 6) : 4",
       "odp": 3.5,
       "skad": "średnia"
      }
     ],
     "znaczy": "Max zostawia najsilniejszą odpowiedź filtra (6), średnia ją rozmywa (3.5)."
    },
    {
     "tytul": "Krok 2. Prawe dolne okno (5, 7, 3, 2)",
     "opis": "<ol><li>Tak samo: największa, potem średnia.</li></ol>",
     "linie": [
      {
       "dz": "7",
       "odp": 7,
       "skad": "największa"
      },
      {
       "dz": "(5 + 7 + 3 + 2) : 4",
       "odp": 4.25,
       "skad": "średnia"
      }
     ],
     "znaczy": "Z każdego kwadratu 2×2 zostaje jedna liczba → mapa 4×4 robi się 2×2."
    }
   ],
   "wniosek": "<p>Pooling zmniejsza mapę czterokrotnie i nie uczy się niczego. Max pooling pyta „czy GDZIEKOLWIEK w tym kwadracie był wzór?”.</p>",
   "dalej": "<p><b>Co robi się zaraz potem:</b> kolejna warstwa konwolucji na mniejszej mapie (widzi już większy kawałek obrazu), a na końcu <code>Flatten</code> albo <code>GlobalAveragePooling2D</code>.</p>"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-cnn-04",
  "temat": "ml-cnn",
  "title": "Dlaczego CNN ma tak mało wag?",
  "difficulty": "medium",
  "html": "<p>Warstwa gęsta łączy każdy piksel z każdym neuronem, a filtr konwolucji ma tylko 3×3 wagi na kanał (plus 1 wyraz wolny) i ten sam filtr przesuwa się po całym obrazku — wagi są „dzielone”.</p><p>Policz wagi: 32 filtry 3×3 na czarno-białym obrazku 28×28, a dla porównania 32 neurony gęste podłączone do wszystkich 784 pikseli. Ile razy więcej wag ma wersja gęsta? I ile wag ma druga warstwa: 64 filtry 3×3 na 32 mapach?</p><p><b>Dane:</b> bez danych — wzory: konwolucja (k·k·kanały_wejścia + 1)·filtry, gęsta (wejścia + 1)·neurony.</p><p><b>Odpowiedz:</b> liczba wag obu warstw, ile razy więcej ma gęsta (1 miejsce) i wagi drugiej konwolucji + jedno zdanie wniosku.</p>",
  "starter": "# TODO: funkcje liczące wagi: konwolucji (k·k·kanały + 1)·filtry i warstwy gęstej (wejścia + 1)·neurony\ndef wagi_conv(k, kanaly_we, filtry):\n    ___\ndef wagi_dense(wejscia, neurony):\n    ___\n\n# TODO: policz obie warstwy z treści, wypisz je, ich stosunek (1 miejsce) i wagi drugiej konwolucji\n",
  "solution": "def wagi_conv(k, kanaly_we, filtry):\n    return (k * k * kanaly_we + 1) * filtry\ndef wagi_dense(wejscia, neurony):\n    return (wejscia + 1) * neurony\nconv = wagi_conv(3, 1, 32)\ndense = wagi_dense(28 * 28, 32)\nprint(\"Conv2D 32 filtry 3×3 na obrazku 28×28×1:\", conv)\nprint(\"Dense 32 neurony na 784 pikselach:\", dense)\nprint(\"Dense ma razy więcej wag:\", round(dense / conv, 1))\nprint(\"Druga Conv2D 64 filtry 3×3 na 32 mapach:\", wagi_conv(3, 32, 64))\n",
  "wynik": "Conv2D 32 filtry 3×3 na obrazku 28×28×1: 320\nDense 32 neurony na 784 pikselach: 25120\nDense ma razy więcej wag: 78.5\nDruga Conv2D 64 filtry 3×3 na 32 mapach: 18496\n",
  "kompendium": [
   "metoda-ml-cnn-wprowadzenie-5",
   "metoda-ml-conv-parametry",
   "metoda-ml-architektury-transfer-3",
   "metoda-ml-summary"
  ],
  "wykres": false,
  "sytuacja": "<p>Warstwa gęsta łączy każdy piksel z każdym neuronem, a filtr konwolucji ma tylko 3×3 wagi na kanał (plus 1 wyraz wolny) i ten sam filtr przesuwa się po całym obrazku — wagi są „dzielone”.</p><p>Policz wagi: 32 filtry 3×3 na czarno-białym obrazku 28×28, a dla porównania 32 neurony gęste podłączone do wszystkich 784 pikseli. Ile razy więcej wag ma wersja gęsta? I ile wag ma druga warstwa: 64 filtry 3×3 na 32 mapach?</p>",
  "dane": "bez danych — wzory: konwolucja (k·k·kanały_wejścia + 1)·filtry, gęsta (wejścia + 1)·neurony.",
  "odpowiedz": "liczba wag obu warstw, ile razy więcej ma gęsta (1 miejsce) i wagi drugiej konwolucji + jedno zdanie wniosku.",
  "wniosek": "Konwolucja ma 320 wag, a warstwa gęsta 25120 — 78.5 razy więcej; druga konwolucja ma 18496 wag, bo każdy filtr patrzy na 32 mapy naraz (3·3·32 wag), ale nadal nie zależy od rozmiaru obrazka.",
  "stopnie": {
   "1": "",
   "2": "# TODO: funkcje liczące wagi: konwolucji (k·k·kanały + 1)·filtry i warstwy gęstej (wejścia + 1)·neurony\ndef wagi_conv(k, kanaly_we, filtry):\n    ___\ndef wagi_dense(wejscia, neurony):\n    ___\n\n# TODO: policz obie warstwy z treści, wypisz je, ich stosunek (1 miejsce) i wagi drugiej konwolucji\n",
   "3": "def wagi_conv(k, kanaly_we, filtry):\n    return (k * k * kanaly_we + ___) * filtry\ndef wagi_dense(wejscia, neurony):\n    return (wejscia + 1) * ___\nconv = wagi_conv(3, 1, 32)\ndense = wagi_dense(28 * 28, ___)\nprint(\"Conv2D 32 filtry 3×3 na obrazku 28×28×1:\", conv)\nprint(\"Dense 32 neurony na 784 pikselach:\", dense)\nprint(\"Dense ma razy więcej wag:\", round(dense / ___, 1))\nprint(\"Druga Conv2D 64 filtry 3×3 na 32 mapach:\", wagi_conv(3, ___, 64))\n",
   "4": "def wagi_conv(k, kanaly_we, filtry):\n    # +1 = wyraz wolny (bias) każdego filtra\n    return (k * k * kanaly_we + 1) * filtry\ndef wagi_dense(wejscia, neurony):\n    return (wejscia + ___) * neurony\n# filtr 3×3, 1 kanał (czarno-biały), 32 filtry\nconv = wagi_conv(___, ___, ___)\ndense = wagi_dense(28 * 28, 32)\nprint(\"Conv2D 32 filtry 3×3 na obrazku 28×28×1:\", conv)\nprint(\"Dense 32 neurony na 784 pikselach:\", dense)\nprint(\"Dense ma razy więcej wag:\", round(dense / conv, 1))\n# na wejściu są teraz 32 mapy z poprzedniej warstwy = 32 kanały\nprint(\"Druga Conv2D 64 filtry 3×3 na 32 mapach:\", wagi_conv(3, 32, ___))\n"
  },
  "kartkaDodatek": {
   "cel": "<p><b>Co liczymy?</b> Wagi jednej warstwy konwolucji i jednej gęstej.</p><p><b>Po co?</b> Tak się czyta kolumnę „Param #” w <code>model.summary()</code>.</p>",
   "tabela": {
    "naglowki": [
     "Warstwa",
     "Co wchodzi",
     "Ile wyjść"
    ],
    "wiersze": [
     [
      "Conv2D",
      "filtr 3×3, 1 kanał",
      "32 filtry"
     ],
     [
      "Dense",
      "784 piksele",
      "32 neurony"
     ]
    ]
   },
   "kroki": [
    {
     "tytul": "Krok 1. Konwolucja",
     "opis": "<ol><li>Jeden filtr: 3 × 3 wagi × 1 kanał.</li><li>Dodajesz 1 (wyraz wolny).</li><li>Mnożysz przez liczbę filtrów.</li></ol>",
     "linie": [
      {
       "dz": "3 × 3 × 1 + 1",
       "odp": 10,
       "skad": "wagi jednego filtra"
      },
      {
       "dz": "10 × 32",
       "odp": 320,
       "skad": "cała warstwa"
      }
     ],
     "znaczy": "Jeden filtr to tylko 10 liczb — i ten sam filtr działa na całym obrazku."
    },
    {
     "tytul": "Krok 2. Warstwa gęsta",
     "opis": "<ol><li>Jeden neuron: waga do każdego z 784 pikseli + 1 wyraz wolny.</li><li>Mnożysz przez 32 neurony.</li></ol>",
     "linie": [
      {
       "dz": "784 + 1",
       "odp": 785,
       "skad": "wagi jednego neuronu"
      },
      {
       "dz": "785 × 32",
       "odp": 25120,
       "skad": "cała warstwa"
      }
     ],
     "znaczy": "Każdy neuron ma własne wagi do każdego piksela — przy większym obrazku liczba rośnie razem z nim."
    }
   ],
   "wniosek": "<p>Konwolucja ma mało wag, bo filtr jest mały i używany wszędzie. Dlatego do obrazów bierze się CNN, a nie samą sieć gęstą.</p>",
   "dalej": "<p><b>Co robi się zaraz potem:</b> porównuje się z liczbami w <code>model.summary()</code> (Keras) albo <code>sum(p.numel() for p in model.parameters())</code> (PyTorch).</p>"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-cnn-05",
  "temat": "ml-cnn",
  "title": "Krawędzie na prawdziwej cyfrze",
  "difficulty": "medium",
  "html": "<p>Zbiór cyfr ma obrazki 8×8 (jasność 0–16). Pierwszy obrazek to zero — owal z dwiema pionowymi „ściankami” i dwiema poziomymi.</p><p>Przepuść go przez dwa filtry: na pionowe i na poziome krawędzie (ten drugi to pierwszy obrócony — transpozycja). Po każdym filtrze wyzeruj liczby ujemne (ReLU). Ile pól mapy „świeci” i jak mocno odpowiada każdy filtr?</p><p><b>Dane:</b> publiczny zbiór <b>digits</b> (sklearn), pierwszy obrazek <code>obraz</code> (8×8) w kodzie startowym; filtr 3×3 bez ramki.</p><p><b>Odpowiedz:</b> dla obu filtrów: kształt mapy, liczba pól większych od zera i największa wartość + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nfrom sklearn.datasets import load_digits\nobraz = load_digits().images[0]\n\n# TODO: funkcja konwolucja(obraz, filtr) — mapa (8 − 3 + 1)×(8 − 3 + 1), w każdym polu suma „okienko × filtr”\ndef konwolucja(obraz, filtr):\n    ___\n\npion = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\n# TODO: filtr poziomy = pion obrócony (transpozycja); dla obu: ReLU na mapie, wypisz kształt, liczbę pól > 0 i maksimum\n",
  "solution": "import numpy as np\nfrom sklearn.datasets import load_digits\nobraz = load_digits().images[0]\n\ndef konwolucja(obraz, filtr):\n    k = filtr.shape[0]\n    h = obraz.shape[0] - k + 1\n    w = obraz.shape[1] - k + 1\n    wynik = np.zeros((h, w))\n    for i in range(h):\n        for j in range(w):\n            wynik[i, j] = np.sum(obraz[i:i+k, j:j+k] * filtr)\n    return wynik\npion = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\npoziom = pion.T\nfor nazwa, f in [(\"pionowe krawędzie\", pion), (\"poziome krawędzie\", poziom)]:\n    mapa = np.maximum(konwolucja(obraz, f), 0)\n    print(f\"{nazwa}: kształt {mapa.shape}, aktywnych pól {np.count_nonzero(mapa)} z {mapa.size}, najsilniej {mapa.max():.0f}\")\n",
  "wynik": "pionowe krawędzie: kształt (6, 6), aktywnych pól 18 z 36, najsilniej 40\npoziome krawędzie: kształt (6, 6), aktywnych pól 16 z 36, najsilniej 21\n",
  "kompendium": [
   "pojecie-konwolucja",
   "metoda-ml-cnn-wprowadzenie-1",
   "metoda-ml-akt-relu",
   "pojecie-tensor-obrazu"
  ],
  "wykres": false,
  "sytuacja": "<p>Zbiór cyfr ma obrazki 8×8 (jasność 0–16). Pierwszy obrazek to zero — owal z dwiema pionowymi „ściankami” i dwiema poziomymi.</p><p>Przepuść go przez dwa filtry: na pionowe i na poziome krawędzie (ten drugi to pierwszy obrócony — transpozycja). Po każdym filtrze wyzeruj liczby ujemne (ReLU). Ile pól mapy „świeci” i jak mocno odpowiada każdy filtr?</p>",
  "dane": "publiczny zbiór <b>digits</b> (sklearn), pierwszy obrazek <code>obraz</code> (8×8) w kodzie startowym; filtr 3×3 bez ramki.",
  "odpowiedz": "dla obu filtrów: kształt mapy, liczba pól większych od zera i największa wartość + jedno zdanie wniosku.",
  "wniosek": "Obie mapy mają kształt (6, 6); filtr pionowy świeci w 18 z 36 pól i odpowiada mocniej (najsilniej 40) niż poziomy (16 pól, najsilniej 21) — boczne ścianki tego zera są wyraźniejsze niż górna i dolna.",
  "stopnie": {
   "1": "import numpy as np\nfrom sklearn.datasets import load_digits\nobraz = load_digits().images[0]\n\n",
   "2": "import numpy as np\nfrom sklearn.datasets import load_digits\nobraz = load_digits().images[0]\n\n# TODO: funkcja konwolucja(obraz, filtr) — mapa (8 − 3 + 1)×(8 − 3 + 1), w każdym polu suma „okienko × filtr”\ndef konwolucja(obraz, filtr):\n    ___\n\npion = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\n# TODO: filtr poziomy = pion obrócony (transpozycja); dla obu: ReLU na mapie, wypisz kształt, liczbę pól > 0 i maksimum\n",
   "3": "import numpy as np\nfrom sklearn.datasets import load_digits\nobraz = load_digits().images[0]\n\ndef konwolucja(obraz, filtr):\n    k = filtr.shape[0]\n    h = obraz.shape[0] - k + 1\n    w = obraz.shape[1] - ___ + 1\n    wynik = np.zeros((h, w))\n    for i in range(h):\n        for j in range(w):\n            wynik[i, j] = np.sum(obraz[i:i+k, ___] * filtr)\n    return wynik\npion = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\npoziom = pion.___\nfor nazwa, f in [(\"pionowe krawędzie\", pion), (\"poziome krawędzie\", poziom)]:\n    mapa = np.maximum(konwolucja(obraz, f), ___)\n    print(f\"{nazwa}: kształt {mapa.shape}, aktywnych pól {np.count_nonzero(mapa)} z {mapa.size}, najsilniej {mapa.max():.0f}\")\n",
   "4": "import numpy as np\nfrom sklearn.datasets import load_digits\nobraz = load_digits().images[0]\n\ndef konwolucja(obraz, filtr):\n    k = filtr.shape[0]\n    # bok mapy = bok obrazu − bok filtra + 1\n    h = obraz.shape[0] - k + 1\n    w = obraz.shape[1] - k + 1\n    wynik = np.zeros((h, w))\n    for i in range(h):\n        for j in range(w):\n            wynik[i, j] = np.sum(obraz[i:i+k, j:j+k] * filtr)\n    return ___\npion = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\n# .T = transpozycja: wiersze stają się kolumnami (filtr „leży”)\npoziom = pion.T\nfor nazwa, f in [(\"pionowe krawędzie\", pion), (\"poziome krawędzie\", poziom)]:\n    # ReLU = np.maximum(liczby, 0) — ujemne zamienia na 0\n    mapa = np.___(konwolucja(obraz, f), 0)\n    # count_nonzero liczy pola różne od zera\n    print(f\"{nazwa}: kształt {mapa.shape}, aktywnych pól {np.___(mapa)} z {mapa.size}, najsilniej {mapa.max():.0f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-cnn-06",
  "temat": "ml-cnn",
  "title": "Kolorowy obrazek: filtr ma trzy warstwy",
  "difficulty": "medium",
  "html": "<p>Kolorowy obrazek ma trzy kanały: czerwony (R), zielony (G) i niebieski (B). Filtr dla takiego obrazka to nie kwadrat 3×3, tylko „kostka” 3×3×3 — osobna warstwa wag na każdy kanał. Ten filtr pyta: „czy jest tu więcej czerwieni niż niebieskiego?” (R razy +1, G razy 0, B razy −1) i ma wyraz wolny 1.</p><p>Policz wkład każdego kanału i jedną liczbę, którą filtr daje dla całego okienka 3×3. Ile wag ma warstwa z 16 takimi filtrami na obrazku kolorowym, a ile na czarno-białym?</p><p><b>Dane:</b> tablice <code>obraz</code> (3×3×3, kanały na końcu), <code>filtr</code> (3×3×3) i <code>bias</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> wkład kanałów R, G, B, wynik filtra i liczba wag obu warstw + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nobraz = np.zeros((3, 3, 3), dtype=int)\nobraz[:, :, 0] = [[2, 3, 1], [0, 4, 2], [1, 1, 2]]\nobraz[:, :, 1] = [[5, 5, 5], [5, 5, 5], [5, 5, 5]]\nobraz[:, :, 2] = [[1, 0, 0], [1, 1, 0], [0, 1, 0]]\nfiltr = np.zeros((3, 3, 3), dtype=int)\nfiltr[:, :, 0] = 1\nfiltr[:, :, 2] = -1\nbias = 1\n\n# TODO: dla każdego kanału (k = 0, 1, 2) suma „kanał obrazu × kanał filtra”\nfor k, kanal in enumerate([\"R\", \"G\", \"B\"]):\n    ___\n\n# TODO: wynik filtra = suma wszystkich iloczynów + bias; potem wagi 16 filtrów 3×3 dla 3 i dla 1 kanału\n",
  "solution": "import numpy as np\nobraz = np.zeros((3, 3, 3), dtype=int)\nobraz[:, :, 0] = [[2, 3, 1], [0, 4, 2], [1, 1, 2]]\nobraz[:, :, 1] = [[5, 5, 5], [5, 5, 5], [5, 5, 5]]\nobraz[:, :, 2] = [[1, 0, 0], [1, 1, 0], [0, 1, 0]]\nfiltr = np.zeros((3, 3, 3), dtype=int)\nfiltr[:, :, 0] = 1\nfiltr[:, :, 2] = -1\nbias = 1\n\nfor k, kanal in enumerate([\"R\", \"G\", \"B\"]):\n    print(f\"wkład kanału {kanal}:\", np.sum(obraz[:, :, k] * filtr[:, :, k]))\nwynik = np.sum(obraz * filtr) + bias\nprint(\"Wynik filtra (z wyrazem wolnym):\", wynik)\nprint(\"Wagi Conv2D 16 filtrów 3×3 — obrazek RGB:\", (3 * 3 * 3 + 1) * 16, \"| czarno-biały:\", (3 * 3 * 1 + 1) * 16)\n",
  "wynik": "wkład kanału R: 16\nwkład kanału G: 0\nwkład kanału B: -4\nWynik filtra (z wyrazem wolnym): 13\nWagi Conv2D 16 filtrów 3×3 — obrazek RGB: 448 | czarno-biały: 160\n",
  "kompendium": [
   "pojecie-tensor-obrazu",
   "metoda-ml-cnn-wprowadzenie-2",
   "metoda-ml-conv-parametry"
  ],
  "wykres": false,
  "sytuacja": "<p>Kolorowy obrazek ma trzy kanały: czerwony (R), zielony (G) i niebieski (B). Filtr dla takiego obrazka to nie kwadrat 3×3, tylko „kostka” 3×3×3 — osobna warstwa wag na każdy kanał. Ten filtr pyta: „czy jest tu więcej czerwieni niż niebieskiego?” (R razy +1, G razy 0, B razy −1) i ma wyraz wolny 1.</p><p>Policz wkład każdego kanału i jedną liczbę, którą filtr daje dla całego okienka 3×3. Ile wag ma warstwa z 16 takimi filtrami na obrazku kolorowym, a ile na czarno-białym?</p>",
  "dane": "tablice <code>obraz</code> (3×3×3, kanały na końcu), <code>filtr</code> (3×3×3) i <code>bias</code> w kodzie startowym.",
  "odpowiedz": "wkład kanałów R, G, B, wynik filtra i liczba wag obu warstw + jedno zdanie wniosku.",
  "wniosek": "Czerwony dodaje 16, zielony 0, niebieski -4, więc z wyrazem wolnym filtr daje 13 — jedną liczbę z trzech kanałów; 16 filtrów na obrazku RGB ma 448 wag, a na czarno-białym 160.",
  "stopnie": {
   "1": "import numpy as np\nobraz = np.zeros((3, 3, 3), dtype=int)\nobraz[:, :, 0] = [[2, 3, 1], [0, 4, 2], [1, 1, 2]]\nobraz[:, :, 1] = [[5, 5, 5], [5, 5, 5], [5, 5, 5]]\nobraz[:, :, 2] = [[1, 0, 0], [1, 1, 0], [0, 1, 0]]\nfiltr = np.zeros((3, 3, 3), dtype=int)\nfiltr[:, :, 0] = 1\nfiltr[:, :, 2] = -1\nbias = 1\n\n",
   "2": "import numpy as np\nobraz = np.zeros((3, 3, 3), dtype=int)\nobraz[:, :, 0] = [[2, 3, 1], [0, 4, 2], [1, 1, 2]]\nobraz[:, :, 1] = [[5, 5, 5], [5, 5, 5], [5, 5, 5]]\nobraz[:, :, 2] = [[1, 0, 0], [1, 1, 0], [0, 1, 0]]\nfiltr = np.zeros((3, 3, 3), dtype=int)\nfiltr[:, :, 0] = 1\nfiltr[:, :, 2] = -1\nbias = 1\n\n# TODO: dla każdego kanału (k = 0, 1, 2) suma „kanał obrazu × kanał filtra”\nfor k, kanal in enumerate([\"R\", \"G\", \"B\"]):\n    ___\n\n# TODO: wynik filtra = suma wszystkich iloczynów + bias; potem wagi 16 filtrów 3×3 dla 3 i dla 1 kanału\n",
   "3": "import numpy as np\nobraz = np.zeros((3, 3, 3), dtype=int)\nobraz[:, :, 0] = [[2, 3, 1], [0, 4, 2], [1, 1, 2]]\nobraz[:, :, 1] = [[5, 5, 5], [5, 5, 5], [5, 5, 5]]\nobraz[:, :, 2] = [[1, 0, 0], [1, 1, 0], [0, 1, 0]]\nfiltr = np.zeros((3, 3, 3), dtype=int)\nfiltr[:, :, 0] = 1\nfiltr[:, :, 2] = -1\nbias = 1\n\nfor k, kanal in enumerate([\"R\", \"G\", \"B\"]):\n    print(f\"wkład kanału {kanal}:\", np.sum(obraz[:, :, k] * filtr[:, :, ___]))\nwynik = np.sum(obraz * filtr) + ___\nprint(\"Wynik filtra (z wyrazem wolnym):\", wynik)\nprint(\"Wagi Conv2D 16 filtrów 3×3 — obrazek RGB:\", (3 * 3 * ___ + 1) * 16, \"| czarno-biały:\", (3 * 3 * 1 + 1) * 16)\n",
   "4": "import numpy as np\nobraz = np.zeros((3, 3, 3), dtype=int)\nobraz[:, :, 0] = [[2, 3, 1], [0, 4, 2], [1, 1, 2]]\nobraz[:, :, 1] = [[5, 5, 5], [5, 5, 5], [5, 5, 5]]\nobraz[:, :, 2] = [[1, 0, 0], [1, 1, 0], [0, 1, 0]]\nfiltr = np.zeros((3, 3, 3), dtype=int)\nfiltr[:, :, 0] = 1\nfiltr[:, :, 2] = -1\nbias = 1\n\nfor k, kanal in enumerate([\"R\", \"G\", \"B\"]):\n    # [:, :, k] = wszystkie wiersze, wszystkie kolumny, kanał numer k\n    print(f\"wkład kanału {kanal}:\", np.sum(obraz[:, :, k] * filtr[:, :, k]))\n# mnożysz całe kostki pole po polu i sumujesz wszystko naraz\nwynik = np.___(obraz * filtr) + bias\nprint(\"Wynik filtra (z wyrazem wolnym):\", wynik)\n# (k·k·kanały + 1)·filtry\nprint(\"Wagi Conv2D 16 filtrów 3×3 — obrazek RGB:\", (3 * 3 * 3 + 1) * ___, \"| czarno-biały:\", (3 * 3 * ___ + 1) * 16)\n"
  },
  "kartkaDodatek": {
   "cel": "<p><b>Co liczymy?</b> Jedną liczbę z filtra 3×3×3: sumy kanałów i wyraz wolny.</p><p><b>Po co?</b> Żeby zobaczyć, że filtr na kolorowym obrazku i tak daje JEDNĄ mapę — kanały się sumują.</p>",
   "tabela": {
    "naglowki": [
     "Kanał",
     "Piksele okienka (wiersz po wierszu)",
     "Waga filtra"
    ],
    "wiersze": [
     [
      "R",
      "2 3 1 | 0 4 2 | 1 1 2",
      "+1 wszędzie"
     ],
     [
      "G",
      "same 5",
      "0 wszędzie"
     ],
     [
      "B",
      "1 0 0 | 1 1 0 | 0 1 0",
      "−1 wszędzie"
     ]
    ],
    "podpis": "Wyraz wolny (bias) = 1."
   },
   "kroki": [
    {
     "tytul": "Krok 1. Każdy kanał osobno",
     "opis": "<ol><li>Waga +1 → po prostu dodajesz piksele kanału R.</li><li>Waga 0 → kanał G nic nie wnosi.</li><li>Waga −1 → piksele kanału B dodajesz z minusem.</li></ol>",
     "linie": [
      {
       "dz": "2 + 3 + 1 + 0 + 4 + 2 + 1 + 1 + 2",
       "odp": 16,
       "skad": "R × (+1)"
      },
      {
       "dz": "9 × 5 × 0",
       "odp": 0,
       "skad": "G × 0"
      },
      {
       "dz": "−(1 + 1 + 1 + 1)",
       "odp": -4,
       "skad": "B × (−1)"
      }
     ],
     "znaczy": "Każdy kanał ma własne wagi — filtr może „lubić” czerwień i „nie lubić” niebieskiego."
    },
    {
     "tytul": "Krok 2. Jedna liczba",
     "opis": "<ol><li>Dodajesz wkłady trzech kanałów.</li><li>Dodajesz wyraz wolny.</li></ol>",
     "linie": [
      {
       "dz": "16 + 0 − 4 + 1",
       "odp": 13,
       "skad": "wynik filtra"
      }
     ],
     "znaczy": "Dodatni wynik → w tym miejscu jest więcej czerwieni niż niebieskiego."
    }
   ],
   "wniosek": "<p>Filtr zawsze przechodzi przez WSZYSTKIE kanały wejścia naraz, dlatego liczba wag rośnie z liczbą kanałów (3·3·3 zamiast 3·3).</p>",
   "dalej": "<p><b>Co robi się zaraz potem:</b> w Keras obrazek ma kształt (wysokość, szerokość, kanały), w PyTorch (kanały, wysokość, szerokość) — przed siecią sprawdza się kolejność osi.</p>"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-cnn-07",
  "temat": "ml-cnn",
  "title": "Flatten czy GlobalAveragePooling?",
  "difficulty": "medium",
  "html": "<p>Na końcu sieci konwolucyjnej masz 64 mapy cech, każda 7×7. Do warstwy gęstej z 10 klasami trzeba je zamienić w wektor. Flatten wykłada wszystkie liczby w jeden długi rząd. GlobalAveragePooling z każdej mapy bierze tylko średnią — jedna liczba na mapę.</p><p>Ile liczb trafi do warstwy gęstej w obu wersjach i ile wag będzie miała ta warstwa? Sprawdź też, co GAP zrobi z mapą zawierającą liczby 1–49.</p><p><b>Dane:</b> bez danych — mapy 7×7, 64 mapy, 10 klas; przykładowa mapa: liczby 1–49 w kształcie 7×7.</p><p><b>Odpowiedz:</b> liczba wejść i wag warstwy gęstej dla obu wersji oraz wynik GAP dla przykładowej mapy + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\n\nh, w, mapy = 7, 7, 64\nklasy = 10\n# TODO: ile liczb po Flatten (h · w · mapy), a ile po GAP (po jednej na mapę); wagi Dense = (wejścia + 1) · klasy\npo_flatten = ___\npo_gap = ___\n\n# TODO: wypisz obie wersje; potem mapa z liczb 1–49 (7×7) i jej średnia\n",
  "solution": "import numpy as np\n\nh, w, mapy = 7, 7, 64\nklasy = 10\npo_flatten = h * w * mapy\npo_gap = mapy\nprint(\"Po Flatten liczb:\", po_flatten, \"→ wagi Dense:\", (po_flatten + 1) * klasy)\nprint(\"Po GlobalAveragePooling liczb:\", po_gap, \"→ wagi Dense:\", (po_gap + 1) * klasy)\nmapa = np.arange(1, 50).reshape(7, 7)\nprint(\"Jedna mapa 7×7 po GAP:\", mapa.mean())\n",
  "wynik": "Po Flatten liczb: 3136 → wagi Dense: 31370\nPo GlobalAveragePooling liczb: 64 → wagi Dense: 650\nJedna mapa 7×7 po GAP: 25.0\n",
  "kompendium": [
   "metoda-ml-gap-flatten",
   "pojecie-flatten",
   "metoda-ml-nn-adaptive-avgpool2d"
  ],
  "wykres": false,
  "sytuacja": "<p>Na końcu sieci konwolucyjnej masz 64 mapy cech, każda 7×7. Do warstwy gęstej z 10 klasami trzeba je zamienić w wektor. Flatten wykłada wszystkie liczby w jeden długi rząd. GlobalAveragePooling z każdej mapy bierze tylko średnią — jedna liczba na mapę.</p><p>Ile liczb trafi do warstwy gęstej w obu wersjach i ile wag będzie miała ta warstwa? Sprawdź też, co GAP zrobi z mapą zawierającą liczby 1–49.</p>",
  "dane": "bez danych — mapy 7×7, 64 mapy, 10 klas; przykładowa mapa: liczby 1–49 w kształcie 7×7.",
  "odpowiedz": "liczba wejść i wag warstwy gęstej dla obu wersji oraz wynik GAP dla przykładowej mapy + jedno zdanie wniosku.",
  "wniosek": "Po Flatten do warstwy wchodzi 3136 liczb i ma ona 31370 wag, a po GlobalAveragePooling tylko 64 liczby i 650 wag; z mapy 1–49 GAP zostawia jedną liczbę 25.0 — średnią.",
  "stopnie": {
   "1": "import numpy as np\n\n",
   "2": "import numpy as np\n\nh, w, mapy = 7, 7, 64\nklasy = 10\n# TODO: ile liczb po Flatten (h · w · mapy), a ile po GAP (po jednej na mapę); wagi Dense = (wejścia + 1) · klasy\npo_flatten = ___\npo_gap = ___\n\n# TODO: wypisz obie wersje; potem mapa z liczb 1–49 (7×7) i jej średnia\n",
   "3": "import numpy as np\n\nh, w, mapy = 7, 7, 64\nklasy = 10\npo_flatten = h * w * ___\npo_gap = mapy\nprint(\"Po Flatten liczb:\", po_flatten, \"→ wagi Dense:\", (po_flatten + 1) * ___)\nprint(\"Po GlobalAveragePooling liczb:\", po_gap, \"→ wagi Dense:\", (po_gap + 1) * klasy)\nmapa = np.arange(1, ___).reshape(7, 7)\nprint(\"Jedna mapa 7×7 po GAP:\", mapa.___())\n",
   "4": "import numpy as np\n\nh, w, mapy = 7, 7, 64\nklasy = 10\n# Flatten wykłada wszystkie liczby wszystkich map\npo_flatten = h * w * mapy\n# GAP: jedna średnia z każdej mapy\npo_gap = ___\nprint(\"Po Flatten liczb:\", po_flatten, \"→ wagi Dense:\", (po_flatten + 1) * klasy)\nprint(\"Po GlobalAveragePooling liczb:\", po_gap, \"→ wagi Dense:\", (po_gap + ___) * klasy)\n# arange(1, 50) = liczby od 1 do 49\nmapa = np.arange(1, 50).___(7, 7)\nprint(\"Jedna mapa 7×7 po GAP:\", mapa.mean())\n"
  },
  "kartkaDodatek": {
   "cel": "<p><b>Co liczymy?</b> Wagi ostatniej warstwy gęstej w obu wersjach.</p><p><b>Po co?</b> Żeby zobaczyć, gdzie siedzi większość wag zwykłej CNN.</p>",
   "tabela": {
    "naglowki": [
     "Co",
     "Liczba"
    ],
    "wiersze": [
     [
      "bok mapy",
      "7 × 7"
     ],
     [
      "map",
      "64"
     ],
     [
      "klas",
      "10"
     ]
    ]
   },
   "kroki": [
    {
     "tytul": "Krok 1. Flatten",
     "opis": "<ol><li>Liczb po spłaszczeniu: 7 × 7 × 64.</li><li>Wagi: (liczby + 1) × 10 klas.</li></ol>",
     "linie": [
      {
       "dz": "7 × 7 × 64",
       "odp": 3136,
       "skad": "liczb po Flatten"
      },
      {
       "dz": "(3136 + 1) × 10",
       "odp": 31370,
       "skad": "wagi Dense"
      }
     ],
     "znaczy": "Każda liczba każdej mapy dostaje własną wagę do każdej klasy."
    },
    {
     "tytul": "Krok 2. GlobalAveragePooling",
     "opis": "<ol><li>Jedna średnia z każdej mapy → 64 liczby.</li><li>Wagi: (64 + 1) × 10.</li></ol>",
     "linie": [
      {
       "dz": "(64 + 1) × 10",
       "odp": 650,
       "skad": "wagi Dense"
      }
     ],
     "znaczy": "Prawie 50 razy mniej wag — mniej do przeuczenia."
    }
   ],
   "wniosek": "<p>GAP pyta tylko „jak mocno ta cecha wystąpiła na całym obrazku”, a nie „gdzie dokładnie” — dlatego nowoczesne sieci (ResNet, MobileNet) kończą się GAP.</p>",
   "dalej": "<p><b>Co robi się zaraz potem:</b> w Keras <code>layers.GlobalAveragePooling2D()</code>, w PyTorch <code>nn.AdaptiveAvgPool2d(1)</code> + <code>nn.Flatten()</code>.</p>"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-cnn-08",
  "temat": "ml-cnn",
  "title": "Ramka z zer i krok 2",
  "difficulty": "hard",
  "html": "<p>Filtr uśredniający (każda waga 1/9) rozmywa obrazek 6×6. Bez ramki mapa się kurczy. Żeby zachować rozmiar, dookoła obrazka dokłada się ramkę z zer (padding „same”). A gdy filtr skacze co dwa pola (krok 2), mapa robi się mniejsza — jak przy poolingu.</p><p>Napisz konwolucję z parametrem krok i porównaj rozmiary: bez ramki, z ramką, z ramką i krokiem 2. Ile wychodzi w lewym górnym rogu z ramką i jak wygląda mapa z krokiem 2?</p><p><b>Dane:</b> tablice <code>obraz</code> (liczby 0–35 w kształcie 6×6) i <code>filtr</code> (3×3, wszystkie 1/9) w kodzie startowym; ramka grubości 1.</p><p><b>Odpowiedz:</b> trzy kształty map, wartość w lewym górnym rogu (2 miejsca) i mapa z krokiem 2 + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nobraz = np.arange(36).reshape(6, 6)\nfiltr = np.ones((3, 3)) / 9\n\n# TODO: konwolucja z krokiem: bok mapy (n − k) // krok + 1, okienko zaczyna się w wierszu i·krok, kolumnie j·krok\ndef konw(obraz, filtr, krok=1):\n    ___\n\n# TODO: obraz z ramką z zer grubości 1; wypisz trzy kształty, róg mapy „same” (2 miejsca) i mapę z krokiem 2\n",
  "solution": "import numpy as np\nobraz = np.arange(36).reshape(6, 6)\nfiltr = np.ones((3, 3)) / 9\n\ndef konw(obraz, filtr, krok=1):\n    k = filtr.shape[0]\n    h = (obraz.shape[0] - k) // krok + 1\n    w = (obraz.shape[1] - k) // krok + 1\n    wynik = np.zeros((h, w))\n    for i in range(h):\n        for j in range(w):\n            wynik[i, j] = np.sum(obraz[i*krok:i*krok+k, j*krok:j*krok+k] * filtr)\n    return wynik\nz_ramka = np.pad(obraz, 1)\nprint(\"valid:\", konw(obraz, filtr).shape)\nprint(\"same:\", konw(z_ramka, filtr).shape)\nprint(\"same + krok 2:\", konw(z_ramka, filtr, krok=2).shape)\nprint(\"Lewy górny róg (same):\", round(konw(z_ramka, filtr)[0, 0], 2))\nprint(konw(z_ramka, filtr, krok=2).round(2))\n",
  "wynik": "valid: (4, 4)\nsame: (6, 6)\nsame + krok 2: (3, 3)\nLewy górny róg (same): 1.56\n[[ 1.56  3.33  4.67]\n [ 8.33 14.   16.  ]\n [16.33 26.   28.  ]]\n",
  "kompendium": [
   "metoda-ml-cnn-wprowadzenie-2",
   "sp-padding",
   "sp-strides",
   "metoda-ml-nn-zeropad2d",
   "metoda-slownik-idiomy-cnn-3"
  ],
  "wykres": false,
  "sytuacja": "<p>Filtr uśredniający (każda waga 1/9) rozmywa obrazek 6×6. Bez ramki mapa się kurczy. Żeby zachować rozmiar, dookoła obrazka dokłada się ramkę z zer (padding „same”). A gdy filtr skacze co dwa pola (krok 2), mapa robi się mniejsza — jak przy poolingu.</p><p>Napisz konwolucję z parametrem krok i porównaj rozmiary: bez ramki, z ramką, z ramką i krokiem 2. Ile wychodzi w lewym górnym rogu z ramką i jak wygląda mapa z krokiem 2?</p>",
  "dane": "tablice <code>obraz</code> (liczby 0–35 w kształcie 6×6) i <code>filtr</code> (3×3, wszystkie 1/9) w kodzie startowym; ramka grubości 1.",
  "odpowiedz": "trzy kształty map, wartość w lewym górnym rogu (2 miejsca) i mapa z krokiem 2 + jedno zdanie wniosku.",
  "wniosek": "Bez ramki mapa ma (4, 4), z ramką (6, 6) jak obrazek, a z krokiem 2 tylko (3, 3); w rogu wychodzi 1.56, mniej niż sąsiedzi (np. 3.33), bo pięć z dziewięciu pól okienka to dołożone zera — ramka zaniża brzegi.",
  "stopnie": {
   "1": "import numpy as np\nobraz = np.arange(36).reshape(6, 6)\nfiltr = np.ones((3, 3)) / 9\n\n",
   "2": "import numpy as np\nobraz = np.arange(36).reshape(6, 6)\nfiltr = np.ones((3, 3)) / 9\n\n# TODO: konwolucja z krokiem: bok mapy (n − k) // krok + 1, okienko zaczyna się w wierszu i·krok, kolumnie j·krok\ndef konw(obraz, filtr, krok=1):\n    ___\n\n# TODO: obraz z ramką z zer grubości 1; wypisz trzy kształty, róg mapy „same” (2 miejsca) i mapę z krokiem 2\n",
   "3": "import numpy as np\nobraz = np.arange(36).reshape(6, 6)\nfiltr = np.ones((3, 3)) / 9\n\ndef konw(obraz, filtr, krok=1):\n    k = filtr.shape[0]\n    h = (obraz.shape[0] - k) // ___ + 1\n    w = (obraz.shape[1] - k) // krok + 1\n    wynik = np.zeros((h, w))\n    for i in range(h):\n        for j in range(w):\n            wynik[i, j] = np.sum(obraz[i*krok:i*krok+k, ___] * filtr)\n    return wynik\nz_ramka = np.pad(obraz, ___)\nprint(\"valid:\", konw(obraz, filtr).shape)\nprint(\"same:\", konw(z_ramka, filtr).shape)\nprint(\"same + krok 2:\", konw(z_ramka, filtr, krok=___).shape)\nprint(\"Lewy górny róg (same):\", round(konw(z_ramka, filtr)[0, 0], 2))\nprint(konw(z_ramka, filtr, krok=2).round(2))\n",
   "4": "import numpy as np\nobraz = np.arange(36).reshape(6, 6)\nfiltr = np.ones((3, 3)) / 9\n\ndef konw(obraz, filtr, krok=1):\n    k = filtr.shape[0]\n    # ile razy zmieści się filtr, skacząc co „krok” pól\n    h = (obraz.shape[0] - k) // krok + 1\n    w = (obraz.shape[1] - k) // krok + 1\n    wynik = np.zeros((h, w))\n    for i in range(h):\n        for j in range(w):\n            # okienko zaczyna się w wierszu i·krok i kolumnie j·krok\n            wynik[i, j] = np.sum(obraz[i*krok:i*krok+k, j*krok:j*krok+___] * filtr)\n    return wynik\n# np.pad(tablica, 1) dokłada ramkę z zer grubości 1 z każdej strony\nz_ramka = np.___(obraz, 1)\nprint(\"valid:\", konw(obraz, filtr).shape)\nprint(\"same:\", konw(___, filtr).shape)\nprint(\"same + krok 2:\", konw(z_ramka, filtr, krok=2).shape)\n# [0, 0] = lewy górny róg mapy\nprint(\"Lewy górny róg (same):\", round(konw(z_ramka, filtr)[___, ___], 2))\nprint(konw(z_ramka, filtr, krok=2).round(2))\n"
  },
  "kartkaDodatek": {
   "cel": "<p><b>Co liczymy?</b> Lewy górny róg mapy z ramką z zer.</p><p><b>Po co?</b> Żeby zobaczyć, dlaczego padding „same” zaniża liczby przy brzegach.</p>",
   "tabela": {
    "naglowki": [
     "Okienko w rogu (z ramką)",
     "kol. −1",
     "kol. 0",
     "kol. 1"
    ],
    "wiersze": [
     [
      "wiersz −1 (ramka)",
      "0",
      "0",
      "0"
     ],
     [
      "wiersz 0",
      "0 (ramka)",
      "0",
      "1"
     ],
     [
      "wiersz 1",
      "0 (ramka)",
      "6",
      "7"
     ]
    ],
    "podpis": "Filtr: każda waga 1/9 → wynik = suma okienka podzielona przez 9."
   },
   "kroki": [
    {
     "tytul": "Krok 1. Suma okienka",
     "opis": "<ol><li>Pięć pól to ramka (zera).</li><li>Zostają cztery prawdziwe piksele: 0, 1, 6, 7.</li></ol>",
     "linie": [
      {
       "dz": "0 + 1 + 6 + 7",
       "odp": 14,
       "skad": "suma okienka"
      }
     ],
     "znaczy": "Tylko 4 z 9 pól to obrazek."
    },
    {
     "tytul": "Krok 2. Średnia",
     "opis": "<ol><li>Dzielisz sumę przez 9 (wszystkie pola okienka, także zera).</li></ol>",
     "linie": [
      {
       "dz": "14 : 9",
       "odp": 1.56,
       "skad": "róg mapy „same”"
      }
     ],
     "znaczy": "Gdyby dzielić przez 4 (same piksele), wyszłoby 3.5 — zera ciągną wynik w dół."
    }
   ],
   "wniosek": "<p>Ramka z zer zachowuje rozmiar, ale brzegi mapy są „przyciemnione”. Krok 2 zmniejsza mapę bez osobnego poolingu.</p>",
   "dalej": "<p><b>Co robi się zaraz potem:</b> w Keras <code>Conv2D(…, padding=\"same\", strides=2)</code>, w PyTorch <code>nn.Conv2d(…, padding=1, stride=2)</code> — liczba pól ta sama co tutaj.</p>"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-cnn-09",
  "temat": "ml-cnn",
  "title": "Cechy z filtrów zamiast pikseli",
  "difficulty": "hard",
  "html": "<p>Sieć konwolucyjna robi dwie rzeczy: filtry wyciągają cechy (krawędzie), a pooling je zagęszcza — dopiero potem zwykły klasyfikator decyduje. Zrób to „ręcznie” na 1797 cyfrach: dwa filtry krawędzi (pionowy i poziomy), ReLU, max pooling 2×2, a na końcu regresja logistyczna.</p><p>Ile cech dostaje klasyfikator z filtrów, a ile z surowych pikseli — i jaką trafność daje każda wersja?</p><p><b>Dane:</b> publiczny zbiór <b>digits</b> (sklearn) w kodzie startowym: <code>obrazy</code> (1797×8×8) i <code>y</code>; sprawdzian 30% ze <code>stratify</code>, <code>random_state=0</code>; przed regresją skalowanie; regresja z <code>max_iter=2000</code>.</p><p><b>Odpowiedz:</b> kształt tablicy okienek, liczba cech w obu wersjach i trafność obu (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nfrom sklearn.datasets import load_digits\ncyfry = load_digits()\nobrazy, y = cyfry.images, cyfry.target\n\nfrom numpy.lib.stride_tricks import sliding_window_view\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\npion = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\n# TODO: wszystkie okienka 3×3 ze wszystkich obrazków naraz (osie 1 i 2)\nokna = ___\n\n# TODO: dla filtrów pion i pion.T: mapa = ReLU(suma „okno × filtr”), max pooling 2×2 (mapa 6×6 → 3×3), spłaszcz do 9 cech na obrazek\n# TODO: sklej cechy obu filtrów; porównaj z pikselami: liczba cech i trafność regresji logistycznej ze skalowaniem\n",
  "solution": "import numpy as np\nfrom sklearn.datasets import load_digits\ncyfry = load_digits()\nobrazy, y = cyfry.images, cyfry.target\n\nfrom numpy.lib.stride_tricks import sliding_window_view\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\npion = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\nokna = sliding_window_view(obrazy, (3, 3), axis=(1, 2))\ncechy = []\nfor f in [pion, pion.T]:\n    mapa = np.maximum((okna * f).sum(axis=(3, 4)), 0)\n    pool = mapa.reshape(-1, 3, 2, 3, 2).max(axis=(2, 4))\n    cechy.append(pool.reshape(len(obrazy), -1))\nX_filtry = np.hstack(cechy)\nX_piksele = obrazy.reshape(len(obrazy), -1)\nprint(\"Kształt okien:\", okna.shape)\nprint(\"Cech: piksele\", X_piksele.shape[1], \"| filtry\", X_filtry.shape[1])\nfor nazwa, X in [(\"piksele\", X_piksele), (\"filtry + pooling\", X_filtry)]:\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n    model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=2000)).fit(X_train, y_train)\n    print(f\"{nazwa}: trafność {model.score(X_test, y_test):.3f}\")\n",
  "wynik": "Kształt okien: (1797, 6, 6, 3, 3)\nCech: piksele 64 | filtry 18\npiksele: trafność 0.972\nfiltry + pooling: trafność 0.944\n",
  "kompendium": [
   "pojecie-konwolucja",
   "metoda-ml-cnn-wprowadzenie-1",
   "metoda-ml-cnn-wprowadzenie-3",
   "metoda-ml-cnn-wprowadzenie-4"
  ],
  "wykres": false,
  "sytuacja": "<p>Sieć konwolucyjna robi dwie rzeczy: filtry wyciągają cechy (krawędzie), a pooling je zagęszcza — dopiero potem zwykły klasyfikator decyduje. Zrób to „ręcznie” na 1797 cyfrach: dwa filtry krawędzi (pionowy i poziomy), ReLU, max pooling 2×2, a na końcu regresja logistyczna.</p><p>Ile cech dostaje klasyfikator z filtrów, a ile z surowych pikseli — i jaką trafność daje każda wersja?</p>",
  "dane": "publiczny zbiór <b>digits</b> (sklearn) w kodzie startowym: <code>obrazy</code> (1797×8×8) i <code>y</code>; sprawdzian 30% ze <code>stratify</code>, <code>random_state=0</code>; przed regresją skalowanie; regresja z <code>max_iter=2000</code>.",
  "odpowiedz": "kształt tablicy okienek, liczba cech w obu wersjach i trafność obu (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Z dwóch filtrów i poolingu klasyfikator dostaje 18 cech zamiast 64 pikseli i trafia 0.944 zamiast 0.972 — prawie tak samo przy dużo mniejszej liczbie cech — filtry ze stałymi wagami już coś „rozumieją”, a w prawdziwej CNN sieć sama dobiera wagi filtrów.",
  "stopnie": {
   "1": "import numpy as np\nfrom sklearn.datasets import load_digits\ncyfry = load_digits()\nobrazy, y = cyfry.images, cyfry.target\n\n",
   "2": "import numpy as np\nfrom sklearn.datasets import load_digits\ncyfry = load_digits()\nobrazy, y = cyfry.images, cyfry.target\n\nfrom numpy.lib.stride_tricks import sliding_window_view\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\npion = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\n# TODO: wszystkie okienka 3×3 ze wszystkich obrazków naraz (osie 1 i 2)\nokna = ___\n\n# TODO: dla filtrów pion i pion.T: mapa = ReLU(suma „okno × filtr”), max pooling 2×2 (mapa 6×6 → 3×3), spłaszcz do 9 cech na obrazek\n# TODO: sklej cechy obu filtrów; porównaj z pikselami: liczba cech i trafność regresji logistycznej ze skalowaniem\n",
   "3": "import numpy as np\nfrom sklearn.datasets import load_digits\ncyfry = load_digits()\nobrazy, y = cyfry.images, cyfry.target\n\nfrom numpy.lib.stride_tricks import sliding_window_view\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\npion = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\nokna = sliding_window_view(obrazy, (3, 3), axis=(1, 2))\ncechy = []\nfor f in [pion, pion.T]:\n    mapa = np.maximum((okna * f).sum(axis=(3, 4)), ___)\n    pool = mapa.reshape(-1, 3, 2, 3, 2).___(axis=(2, 4))\n    cechy.append(pool.reshape(len(obrazy), -1))\nX_filtry = np.___(cechy)\nX_piksele = obrazy.reshape(len(obrazy), -1)\nprint(\"Kształt okien:\", okna.shape)\nprint(\"Cech: piksele\", X_piksele.shape[1], \"| filtry\", X_filtry.shape[1])\nfor nazwa, X in [(\"piksele\", X_piksele), (\"filtry + pooling\", X_filtry)]:\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=___, random_state=0)\n    model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=2000)).fit(X_train, y_train)\n    print(f\"{nazwa}: trafność {model.score(X_test, y_test):.3f}\")\n",
   "4": "import numpy as np\nfrom sklearn.datasets import load_digits\ncyfry = load_digits()\nobrazy, y = cyfry.images, cyfry.target\n\nfrom numpy.lib.stride_tricks import sliding_window_view\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\npion = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\n# okna[n, i, j] = okienko 3×3 obrazka n zaczynające się w (i, j) → kształt (1797, 6, 6, 3, 3)\nokna = sliding_window_view(obrazy, (3, 3), axis=(1, 2))\ncechy = []\nfor f in [pion, pion.T]:\n    # osie 3 i 4 = wnętrze okienka: suma „okno × filtr”, potem ReLU\n    mapa = np.maximum((okna * f).sum(axis=(___, ___)), 0)\n    # 6×6 → kwadraty 2×2 → największa liczba z każdego (mapa 3×3)\n    pool = mapa.reshape(-1, 3, 2, 3, 2).max(axis=(2, 4))\n    # 3×3 = 9 cech na obrazek\n    cechy.append(pool.___(len(obrazy), -1))\n# hstack skleja tablice obok siebie (9 + 9 kolumn)\nX_filtry = np.hstack(cechy)\nX_piksele = obrazy.reshape(len(obrazy), -1)\nprint(\"Kształt okien:\", okna.shape)\nprint(\"Cech: piksele\", X_piksele.shape[1], \"| filtry\", X_filtry.shape[1])\nfor nazwa, X in [(\"piksele\", X_piksele), (\"filtry + pooling\", X_filtry)]:\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n    model = make_pipeline(___(), LogisticRegression(max_iter=2000)).fit(X_train, y_train)\n    print(f\"{nazwa}: trafność {model.score(X_test, y_test):.3f}\")\n"
  }
 }
]);
