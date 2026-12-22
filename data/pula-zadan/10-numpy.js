// PULA ZADAŃ (tryb „Bez AI” generatora w Pracowni) — temat: NumPy.
// AUTOGENEROWANE ze specyfikacji; „Ma wyjść” = prawdziwy wydruk rozwiązania wzorcowego. Każde zadanie samodzielne.
window.PULA_ZADAN = (window.PULA_ZADAN || []).concat([
 {
  "type": "exercise",
  "id": "pz-numpy-01",
  "temat": "numpy",
  "title": "Temperatury z pięciu dni",
  "difficulty": "easy",
  "html": "<p>Przez 5 wiosennych dni zapisujesz rano temperaturę za oknem. Chcesz przenieść te liczby do NumPy, żeby potem liczyć na nich szybko i bez pętli.</p><p>Ile pomiarów ma Twoja tablica, jaki ma kształt i czy liczby są całe, czy z ułamkiem?</p><p><b>Dane:</b> lista <code>lista</code> z 5 temperaturami w kodzie startowym.</p><p><b>Odpowiedz:</b> tablica, jej kształt, liczba elementów i typ liczb + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nlista = [3.5, 7.0, 12.5, 9.0, 4.5]\n\n# TODO: zamień listę na tablicę NumPy\nt = ___\n\n# TODO: wypisz tablicę\n# TODO: wypisz kształt, liczbę elementów i typ liczb\n",
  "solution": "import numpy as np\nlista = [3.5, 7.0, 12.5, 9.0, 4.5]\n\nt = np.array(lista)\nprint(t)\nprint(t.shape, t.size, t.dtype)\n",
  "wynik": "[ 3.5  7.  12.5  9.   4.5]\n(5,) 5 float64\n",
  "kompendium": [
   "metody-tworzenia-tablic",
   "struktura-i-atrybuty-danych"
  ],
  "wykres": false,
  "sytuacja": "<p>Przez 5 wiosennych dni zapisujesz rano temperaturę za oknem. Chcesz przenieść te liczby do NumPy, żeby potem liczyć na nich szybko i bez pętli.</p><p>Ile pomiarów ma Twoja tablica, jaki ma kształt i czy liczby są całe, czy z ułamkiem?</p>",
  "dane": "lista <code>lista</code> z 5 temperaturami w kodzie startowym.",
  "odpowiedz": "tablica, jej kształt, liczba elementów i typ liczb + jedno zdanie wniosku.",
  "wniosek": "Tablica ma 5 pomiarów w jednym wymiarze (kształt (5,)); typ float oznacza liczby z ułamkiem — najcieplej było 12.5 stopnia.",
  "stopnie": {
   "1": "import numpy as np\nlista = [3.5, 7.0, 12.5, 9.0, 4.5]\n\n",
   "2": "import numpy as np\nlista = [3.5, 7.0, 12.5, 9.0, 4.5]\n\n# TODO: zamień listę na tablicę NumPy\nt = ___\n\n# TODO: wypisz tablicę\n# TODO: wypisz kształt, liczbę elementów i typ liczb\n",
   "3": "import numpy as np\nlista = [3.5, 7.0, 12.5, 9.0, 4.5]\n\nt = np.___(lista)\nprint(t)\nprint(t.___, t.size, t.___)\n",
   "4": "import numpy as np\nlista = [3.5, 7.0, 12.5, 9.0, 4.5]\n\n# zamiana listy na tablicę: np.array(…)\nt = np.array(___)\nprint(t)\n# kształt = shape, liczba elementów = size, typ = dtype (bez nawiasów — to cechy tablicy)\nprint(t.shape, t.___, t.dtype)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-numpy-02",
  "temat": "numpy",
  "title": "Gotowe ciągi liczb do arkusza",
  "difficulty": "easy",
  "html": "<p>Przygotowujesz szablon cennika. Potrzebujesz progów rabatowych od 0 do 20 zł <b>co 5 zł</b>, pięciu równo rozłożonych udziałów <b>od 0 do 1</b>, pustej tabelki 2 × 3 (same zera) do wypełnienia i trzech wag równych 1.</p><p>Jak zrobić je jednym poleceniem każdą, bez wpisywania liczb ręcznie?</p><p><b>Dane:</b> brak danych — tablice tworzysz sam.</p><p><b>Odpowiedz:</b> cztery tablice (progi, udziały, zera, jedynki) + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\n\n# TODO: progi od 0 do 20 co 5 (koniec nie jest wliczany — podaj trochę więcej niż 20)\nprint(np.arange( ___ ))\n\n# TODO: 5 równo rozłożonych liczb od 0 do 1\n# TODO: tabelka 2 × 3 z zer i 3 jedynki\n",
  "solution": "import numpy as np\n\nprint(np.arange(0, 21, 5))\nprint(np.linspace(0, 1, 5))\nprint(np.zeros((2, 3)))\nprint(np.ones(3))\n",
  "wynik": "[ 0  5 10 15 20]\n[0.   0.25 0.5  0.75 1.  ]\n[[0. 0. 0.]\n [0. 0. 0.]]\n[1. 1. 1.]\n",
  "kompendium": [
   "metody-tworzenia-tablic",
   "struktura-i-atrybuty-danych"
  ],
  "wykres": false,
  "sytuacja": "<p>Przygotowujesz szablon cennika. Potrzebujesz progów rabatowych od 0 do 20 zł <b>co 5 zł</b>, pięciu równo rozłożonych udziałów <b>od 0 do 1</b>, pustej tabelki 2 × 3 (same zera) do wypełnienia i trzech wag równych 1.</p><p>Jak zrobić je jednym poleceniem każdą, bez wpisywania liczb ręcznie?</p>",
  "dane": "brak danych — tablice tworzysz sam.",
  "odpowiedz": "cztery tablice (progi, udziały, zera, jedynki) + jedno zdanie wniosku.",
  "wniosek": "Progi to 0, 5, 10, 15, 20 — przy kroku 5 podaję koniec trochę większy niż 20, bo końca nie wlicza; udziały idą co 0.25 i kończą się równo na 1.",
  "stopnie": {
   "1": "import numpy as np\n\n",
   "2": "import numpy as np\n\n# TODO: progi od 0 do 20 co 5 (koniec nie jest wliczany — podaj trochę więcej niż 20)\nprint(np.arange( ___ ))\n\n# TODO: 5 równo rozłożonych liczb od 0 do 1\n# TODO: tabelka 2 × 3 z zer i 3 jedynki\n",
   "3": "import numpy as np\n\nprint(np.arange(0, 21, ___))\nprint(np.___(0, 1, 5))\nprint(np.zeros(( ___ )))\nprint(np.___(3))\n",
   "4": "import numpy as np\n\n# arange(start, koniec, krok) — koniec NIE jest wliczony\nprint(np.arange(0, ___, 5))\n# linspace(start, koniec, ile_liczb) — koniec JEST wliczony\nprint(np.linspace(0, 1, ___))\n# zeros dostaje kształt w nawiasach: (wiersze, kolumny)\nprint(np.zeros((2, ___)))\nprint(np.ones(___))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-numpy-03",
  "temat": "numpy",
  "title": "Podwyżka i ceny w euro",
  "difficulty": "easy",
  "html": "<p>Sklep podnosi wszystkie ceny o <b>10%</b>. Do tego turysta z zagranicy prosi o obecne ceny w euro przy kursie <b>4,30 zł</b>.</p><p>Jakie będą nowe ceny i ile kosztują produkty w euro dziś?</p><p><b>Dane:</b> tablica <code>ceny</code> (4 ceny w zł) w kodzie startowym.</p><p><b>Odpowiedz:</b> ceny po podwyżce i ceny w euro (2 miejsca po przecinku) + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nceny = np.array([20.0, 35.5, 12.0, 48.0])\n\n# TODO: ceny po podwyżce o 10% (jedno działanie na całej tablicy)\npodwyzka = ___\n\n# TODO: ceny w euro (kurs 4,30)\n# TODO: wypisz obie tablice zaokrąglone do 2 miejsc\n",
  "solution": "import numpy as np\nceny = np.array([20.0, 35.5, 12.0, 48.0])\n\npodwyzka = ceny * 1.1\neuro = ceny / 4.30\nprint(np.round(podwyzka, 2))\nprint(np.round(euro, 2))\n",
  "wynik": "[22.   39.05 13.2  52.8 ]\n[ 4.65  8.26  2.79 11.16]\n",
  "kompendium": [
   "operacje-wektorowe"
  ],
  "wykres": false,
  "sytuacja": "<p>Sklep podnosi wszystkie ceny o <b>10%</b>. Do tego turysta z zagranicy prosi o obecne ceny w euro przy kursie <b>4,30 zł</b>.</p><p>Jakie będą nowe ceny i ile kosztują produkty w euro dziś?</p>",
  "dane": "tablica <code>ceny</code> (4 ceny w zł) w kodzie startowym.",
  "odpowiedz": "ceny po podwyżce i ceny w euro (2 miejsca po przecinku) + jedno zdanie wniosku.",
  "wniosek": "Po podwyżce najdroższy produkt kosztuje 52.8 zł; dziś w euro ceny wynoszą od 2.79 do 11.16.",
  "stopnie": {
   "1": "import numpy as np\nceny = np.array([20.0, 35.5, 12.0, 48.0])\n\n",
   "2": "import numpy as np\nceny = np.array([20.0, 35.5, 12.0, 48.0])\n\n# TODO: ceny po podwyżce o 10% (jedno działanie na całej tablicy)\npodwyzka = ___\n\n# TODO: ceny w euro (kurs 4,30)\n# TODO: wypisz obie tablice zaokrąglone do 2 miejsc\n",
   "3": "import numpy as np\nceny = np.array([20.0, 35.5, 12.0, 48.0])\n\npodwyzka = ceny * ___\neuro = ___\nprint(np.round(podwyzka, ___))\nprint(np.round(euro, 2))\n",
   "4": "import numpy as np\nceny = np.array([20.0, 35.5, 12.0, 48.0])\n\n# +10% = mnożenie przez 1.1 (działa na każdej liczbie w tablicy)\npodwyzka = ceny * ___\n# zł → euro: dzielisz przez kurs\neuro = ceny / ___\n# np.round(tablica, ile_miejsc)\nprint(np.round(___, 2))\nprint(np.round(euro, ___))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-numpy-04",
  "temat": "numpy",
  "title": "Tabela sprzedaży: wiersz, kolumna, fragment",
  "difficulty": "easy",
  "html": "<p>Masz tabelę sprzedaży: 4 produkty (wiersze) w 5 dniach (kolumny). Szef pyta: ile sztuk produktu nr 3 sprzedano w pierwszym dniu? Jak wyglądała cała sprzedaż produktu nr 1, a jak ostatni dzień dla wszystkich produktów?</p><p>Na koniec chce zobaczyć mały wycinek: produkty 1–2 w dniach 2–4.</p><p><b>Dane:</b> tablica <code>sprzedaz</code> 4 × 5 w kodzie startowym (numeracja w Pythonie od 0).</p><p><b>Odpowiedz:</b> jedna liczba, jeden wiersz, jedna kolumna i wycinek 2 × 3 + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\n# sprzedaż (szt.) 4 produktów (wiersze) w 5 dniach (kolumny)\nsprzedaz = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\n# TODO: produkt nr 3 (indeks 2), dzień 1 (indeks 0) — zapis [wiersz, kolumna]\nprint(sprzedaz[ ___ ])\n\n# TODO: cały pierwszy wiersz, cała ostatnia kolumna\n# TODO: wycinek: produkty 1–2, dni 2–4\n",
  "solution": "import numpy as np\n# sprzedaż (szt.) 4 produktów (wiersze) w 5 dniach (kolumny)\nsprzedaz = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\nprint(sprzedaz[2, 0])\nprint(sprzedaz[0])        # wiersz 0 = produkt 1\nprint(sprzedaz[:, -1])    # ostatnia kolumna = ostatni dzień\nprint(sprzedaz[:2, 1:4])\n",
  "wynik": "30\n[12 15 11 18 20]\n[20  9 31  2]\n[[15 11 18]\n [ 7  6  4]]\n",
  "kompendium": [
   "indeksowanie-i-slicing-tablic"
  ],
  "wykres": false,
  "sytuacja": "<p>Masz tabelę sprzedaży: 4 produkty (wiersze) w 5 dniach (kolumny). Szef pyta: ile sztuk produktu nr 3 sprzedano w pierwszym dniu? Jak wyglądała cała sprzedaż produktu nr 1, a jak ostatni dzień dla wszystkich produktów?</p><p>Na koniec chce zobaczyć mały wycinek: produkty 1–2 w dniach 2–4.</p>",
  "dane": "tablica <code>sprzedaz</code> 4 × 5 w kodzie startowym (numeracja w Pythonie od 0).",
  "odpowiedz": "jedna liczba, jeden wiersz, jedna kolumna i wycinek 2 × 3 + jedno zdanie wniosku.",
  "wniosek": "Produkt nr 3 sprzedał w pierwszym dniu 30 sztuk; w ostatnim dniu też prowadzi (31), a produkt nr 4 sprzedał tylko 2.",
  "stopnie": {
   "1": "import numpy as np\n# sprzedaż (szt.) 4 produktów (wiersze) w 5 dniach (kolumny)\nsprzedaz = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\n",
   "2": "import numpy as np\n# sprzedaż (szt.) 4 produktów (wiersze) w 5 dniach (kolumny)\nsprzedaz = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\n# TODO: produkt nr 3 (indeks 2), dzień 1 (indeks 0) — zapis [wiersz, kolumna]\nprint(sprzedaz[ ___ ])\n\n# TODO: cały pierwszy wiersz, cała ostatnia kolumna\n# TODO: wycinek: produkty 1–2, dni 2–4\n",
   "3": "import numpy as np\n# sprzedaż (szt.) 4 produktów (wiersze) w 5 dniach (kolumny)\nsprzedaz = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\nprint(sprzedaz[2, ___])\nprint(sprzedaz[___])\nprint(sprzedaz[:, ___])\nprint(sprzedaz[:2, ___])\n",
   "4": "import numpy as np\n# sprzedaż (szt.) 4 produktów (wiersze) w 5 dniach (kolumny)\nsprzedaz = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\n# [wiersz, kolumna], liczone od 0\nprint(sprzedaz[___, 0])\n# sam numer wiersza = cały wiersz\nprint(sprzedaz[0])\n# : = „wszystkie wiersze”, -1 = ostatnia kolumna\nprint(sprzedaz[:, ___])\n# :2 = wiersze 0 i 1; 1:4 = kolumny 1, 2, 3 (4 już nie)\nprint(sprzedaz[:2, ___])\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-numpy-05",
  "temat": "numpy",
  "title": "Dni z premią dla zespołu",
  "difficulty": "easy",
  "html": "<p>W sklepie osiedlowym zespół dostaje premię za każdy dzień, w którym utarg przekroczy <b>4500 zł</b>. Masz utargi z ostatnich 7 dni.</p><p>Które to były dni i ile razy należy się premia?</p><p><b>Dane:</b> tablica <code>s</code> (utarg dzienny w zł, 7 dni) w kodzie startowym.</p><p><b>Odpowiedz:</b> maska True/False, utargi z tych dni i ich liczba + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\ns = np.array([3850, 3810, 4555, 4440, 5020, 5480, 2640])\n\n# TODO: maska — dla każdego dnia True, jeśli utarg > 4500\nmaska = ___\n\n# TODO: wypisz maskę, utargi z tych dni i ich liczbę\n",
  "solution": "import numpy as np\ns = np.array([3850, 3810, 4555, 4440, 5020, 5480, 2640])\n\nmaska = s > 4500\nprint(maska)\nprint(s[maska])\nprint(maska.sum())\n",
  "wynik": "[False False  True False  True  True False]\n[4555 5020 5480]\n3\n",
  "kompendium": [
   "operatory-maski-i-arytmetyka"
  ],
  "wykres": false,
  "sytuacja": "<p>W sklepie osiedlowym zespół dostaje premię za każdy dzień, w którym utarg przekroczy <b>4500 zł</b>. Masz utargi z ostatnich 7 dni.</p><p>Które to były dni i ile razy należy się premia?</p>",
  "dane": "tablica <code>s</code> (utarg dzienny w zł, 7 dni) w kodzie startowym.",
  "odpowiedz": "maska True/False, utargi z tych dni i ich liczba + jedno zdanie wniosku.",
  "wniosek": "Utarg powyżej 4500 zł był w 3 dniach z 7 (4555, 5020 i 5480 zł) — premia należy się trzy razy.",
  "stopnie": {
   "1": "import numpy as np\ns = np.array([3850, 3810, 4555, 4440, 5020, 5480, 2640])\n\n",
   "2": "import numpy as np\ns = np.array([3850, 3810, 4555, 4440, 5020, 5480, 2640])\n\n# TODO: maska — dla każdego dnia True, jeśli utarg > 4500\nmaska = ___\n\n# TODO: wypisz maskę, utargi z tych dni i ich liczbę\n",
   "3": "import numpy as np\ns = np.array([3850, 3810, 4555, 4440, 5020, 5480, 2640])\n\nmaska = s > ___\nprint(maska)\nprint(s[___])\nprint(maska.___())\n",
   "4": "import numpy as np\ns = np.array([3850, 3810, 4555, 4440, 5020, 5480, 2640])\n\n# porównanie na całej tablicy daje tablicę True/False\nmaska = s ___ 4500\nprint(maska)\n# tablica[maska] zostawia tylko elementy z True\nprint(s[maska])\n# True liczy się jak 1 → suma maski = ile dni spełnia warunek\nprint(maska.___())\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-numpy-06",
  "temat": "numpy",
  "title": "Ile średnio jadę do pracy?",
  "difficulty": "easy",
  "html": "<p>Przez 8 dni mierzysz czas dojazdu do pracy w minutach. Chcesz wiedzieć, ile to razem, ile średnio i ile „typowo” (wartość środkowa), a także jaki był najkrótszy i najdłuższy dojazd.</p><p>Czy średnia dobrze opisuje Twój zwykły dojazd?</p><p><b>Dane:</b> tablica <code>czas</code> (8 dojazdów, minuty) w kodzie startowym.</p><p><b>Odpowiedz:</b> suma, średnia (2 miejsca), mediana, minimum i maksimum + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nczas = np.array([15, 29, 15, 24, 10, 16, 35, 16])\n\n# TODO: suma wszystkich dojazdów\nprint(\"Suma:\", ___)\n\n# TODO: średnia (2 miejsca), mediana, minimum i maksimum\n",
  "solution": "import numpy as np\nczas = np.array([15, 29, 15, 24, 10, 16, 35, 16])\n\nprint(\"Suma:\", czas.sum())\nprint(f\"Średnia: {czas.mean():.2f}\")\nprint(\"Mediana:\", np.median(czas))\nprint(\"Min:\", czas.min(), \"Max:\", czas.max())\n",
  "wynik": "Suma: 160\nŚrednia: 20.00\nMediana: 16.0\nMin: 10 Max: 35\n",
  "kompendium": [
   "agregacje-statystyczne-i-parametr-axis"
  ],
  "wykres": false,
  "sytuacja": "<p>Przez 8 dni mierzysz czas dojazdu do pracy w minutach. Chcesz wiedzieć, ile to razem, ile średnio i ile „typowo” (wartość środkowa), a także jaki był najkrótszy i najdłuższy dojazd.</p><p>Czy średnia dobrze opisuje Twój zwykły dojazd?</p>",
  "dane": "tablica <code>czas</code> (8 dojazdów, minuty) w kodzie startowym.",
  "odpowiedz": "suma, średnia (2 miejsca), mediana, minimum i maksimum + jedno zdanie wniosku.",
  "wniosek": "Średnio jadę 20.00 minut, ale mediana to tylko 16.0 — kilka długich dojazdów (najdłuższy 35 min) zawyża średnią, więc typowy dojazd lepiej opisuje mediana.",
  "stopnie": {
   "1": "import numpy as np\nczas = np.array([15, 29, 15, 24, 10, 16, 35, 16])\n\n",
   "2": "import numpy as np\nczas = np.array([15, 29, 15, 24, 10, 16, 35, 16])\n\n# TODO: suma wszystkich dojazdów\nprint(\"Suma:\", ___)\n\n# TODO: średnia (2 miejsca), mediana, minimum i maksimum\n",
   "3": "import numpy as np\nczas = np.array([15, 29, 15, 24, 10, 16, 35, 16])\n\nprint(\"Suma:\", czas.sum())\nprint(f\"Średnia: {czas.___():.2f}\")\nprint(\"Mediana:\", np.___(czas))\nprint(\"Min:\", czas.min(), \"Max:\", ___)\n",
   "4": "import numpy as np\nczas = np.array([15, 29, 15, 24, 10, 16, 35, 16])\n\nprint(\"Suma:\", czas.sum())\n# średnia = mean; :.2f = 2 miejsca po przecinku\nprint(f\"Średnia: {czas.___():.2f}\")\n# mediany nie ma jako metody tablicy — jest funkcja w np\nprint(\"Mediana:\", np.median(___))\nprint(\"Min:\", czas.___(), \"Max:\", czas.max())\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-numpy-07",
  "temat": "numpy",
  "title": "Który produkt i który dzień najlepszy?",
  "difficulty": "medium",
  "html": "<p>Ta sama tabela sprzedaży: 4 produkty (wiersze) w 5 dniach (kolumny). Kierownik chce dwóch podsumowań: ile sprzedał każdy produkt w całym okresie i ile sprzedano łącznie w każdym dniu.</p><p>Który dzień był najlepszy (licząc dni od 1)?</p><p><b>Dane:</b> tablica <code>sprzedaz</code> 4 × 5 w kodzie startowym.</p><p><b>Odpowiedz:</b> suma na produkt, suma na dzień i numer najlepszego dnia + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\n# sprzedaż (szt.) 4 produktów (wiersze) w 5 dniach (kolumny)\nsprzedaz = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\n# TODO: suma każdego produktu (każdego wiersza)\nna_produkt = ___\n\n# TODO: suma każdego dnia (każdej kolumny)\n# TODO: wypisz obie sumy i numer najlepszego dnia (licząc od 1)\n",
  "solution": "import numpy as np\n# sprzedaż (szt.) 4 produktów (wiersze) w 5 dniach (kolumny)\nsprzedaz = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\nna_produkt = sprzedaz.sum(axis=1)\nna_dzien = sprzedaz.sum(axis=0)\nprint(\"Produkty:\", na_produkt)\nprint(\"Dni:\", na_dzien)\nprint(\"Najlepszy dzień:\", na_dzien.argmax() + 1)\n",
  "wynik": "Produkty: [ 76  31 157   8]\nDni: [47 52 53 58 62]\nNajlepszy dzień: 5\n",
  "kompendium": [
   "agregacje-statystyczne-i-parametr-axis"
  ],
  "wykres": false,
  "sytuacja": "<p>Ta sama tabela sprzedaży: 4 produkty (wiersze) w 5 dniach (kolumny). Kierownik chce dwóch podsumowań: ile sprzedał każdy produkt w całym okresie i ile sprzedano łącznie w każdym dniu.</p><p>Który dzień był najlepszy (licząc dni od 1)?</p>",
  "dane": "tablica <code>sprzedaz</code> 4 × 5 w kodzie startowym.",
  "odpowiedz": "suma na produkt, suma na dzień i numer najlepszego dnia + jedno zdanie wniosku.",
  "wniosek": "Najwięcej sprzedaje trzeci produkt (157 szt.), najmniej czwarty (8 szt.); sprzedaż rosła z dnia na dzień, a najlepszy był dzień 5 (62 szt.).",
  "stopnie": {
   "1": "import numpy as np\n# sprzedaż (szt.) 4 produktów (wiersze) w 5 dniach (kolumny)\nsprzedaz = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\n",
   "2": "import numpy as np\n# sprzedaż (szt.) 4 produktów (wiersze) w 5 dniach (kolumny)\nsprzedaz = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\n# TODO: suma każdego produktu (każdego wiersza)\nna_produkt = ___\n\n# TODO: suma każdego dnia (każdej kolumny)\n# TODO: wypisz obie sumy i numer najlepszego dnia (licząc od 1)\n",
   "3": "import numpy as np\n# sprzedaż (szt.) 4 produktów (wiersze) w 5 dniach (kolumny)\nsprzedaz = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\nna_produkt = sprzedaz.sum(axis=___)\nna_dzien = sprzedaz.sum(axis=___)\nprint(\"Produkty:\", na_produkt)\nprint(\"Dni:\", na_dzien)\nprint(\"Najlepszy dzień:\", ___)\n",
   "4": "import numpy as np\n# sprzedaż (szt.) 4 produktów (wiersze) w 5 dniach (kolumny)\nsprzedaz = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\n# axis=1 = sumujesz „w bok” → jedna liczba na wiersz (produkt)\nna_produkt = sprzedaz.sum(axis=1)\n# axis=0 = sumujesz „w dół” → jedna liczba na kolumnę (dzień)\nna_dzien = sprzedaz.sum(axis=___)\nprint(\"Produkty:\", na_produkt)\nprint(\"Dni:\", ___)\n# argmax = POZYCJA największej liczby (od 0) → +1, żeby liczyć dni od 1\nprint(\"Najlepszy dzień:\", na_dzien.___() + 1)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-numpy-08",
  "temat": "numpy",
  "title": "Jaki kawałek tygodnia zrobił każdy dzień?",
  "difficulty": "medium",
  "html": "<p>Dla każdego z 4 produktów chcesz wiedzieć, jaką część jego tygodniowej sprzedaży zrobił każdy dzień — np. 0.25 = jedna czwarta.</p><p>Czy jakiś produkt sprzedaje się bardzo nierówno w ciągu tygodnia?</p><p><b>Dane:</b> tablica <code>sprzedaz</code> 4 × 5 (produkty × dni) w kodzie startowym.</p><p><b>Odpowiedz:</b> tablica udziałów 4 × 5 (2 miejsca) i sumy wierszy udziałów (mają wyjść jedynki) + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\n# sprzedaż (szt.) 4 produktów (wiersze) w 5 dniach (kolumny)\nsprzedaz = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\n# TODO: suma każdego wiersza, ale jako kolumna (kształt 4 × 1)\nsumy = ___\n\n# TODO: podziel całą tablicę przez te sumy\n# TODO: wypisz udziały (2 miejsca) i sumy wierszy udziałów\n",
  "solution": "import numpy as np\n# sprzedaż (szt.) 4 produktów (wiersze) w 5 dniach (kolumny)\nsprzedaz = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\nsumy = sprzedaz.sum(axis=1, keepdims=True)    # kształt (4, 1)\nudzialy = sprzedaz / sumy                         # (4, 5) / (4, 1)\nprint(np.round(udzialy, 2))\nprint(udzialy.sum(axis=1))\n",
  "wynik": "[[0.16 0.2  0.14 0.24 0.26]\n [0.16 0.23 0.19 0.13 0.29]\n [0.19 0.18 0.22 0.21 0.2 ]\n [0.   0.25 0.12 0.38 0.25]]\n[1. 1. 1. 1.]\n",
  "kompendium": [
   "broadcasting"
  ],
  "wykres": false,
  "sytuacja": "<p>Dla każdego z 4 produktów chcesz wiedzieć, jaką część jego tygodniowej sprzedaży zrobił każdy dzień — np. 0.25 = jedna czwarta.</p><p>Czy jakiś produkt sprzedaje się bardzo nierówno w ciągu tygodnia?</p>",
  "dane": "tablica <code>sprzedaz</code> 4 × 5 (produkty × dni) w kodzie startowym.",
  "odpowiedz": "tablica udziałów 4 × 5 (2 miejsca) i sumy wierszy udziałów (mają wyjść jedynki) + jedno zdanie wniosku.",
  "wniosek": "Każdy wiersz udziałów sumuje się do 1; najbardziej nierówny jest produkt nr 4 — w dniu 1 nic (0), a w dniu 4 aż 0.38 tygodnia.",
  "stopnie": {
   "1": "import numpy as np\n# sprzedaż (szt.) 4 produktów (wiersze) w 5 dniach (kolumny)\nsprzedaz = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\n",
   "2": "import numpy as np\n# sprzedaż (szt.) 4 produktów (wiersze) w 5 dniach (kolumny)\nsprzedaz = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\n# TODO: suma każdego wiersza, ale jako kolumna (kształt 4 × 1)\nsumy = ___\n\n# TODO: podziel całą tablicę przez te sumy\n# TODO: wypisz udziały (2 miejsca) i sumy wierszy udziałów\n",
   "3": "import numpy as np\n# sprzedaż (szt.) 4 produktów (wiersze) w 5 dniach (kolumny)\nsprzedaz = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\nsumy = sprzedaz.sum(axis=1, keepdims=___)\nudzialy = ___ / sumy\nprint(np.round(udzialy, 2))\nprint(udzialy.sum(axis=___))\n",
   "4": "import numpy as np\n# sprzedaż (szt.) 4 produktów (wiersze) w 5 dniach (kolumny)\nsprzedaz = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\n# keepdims=True zostawia wynik jako kolumnę (4, 1), a nie płaską listę (4,)\nsumy = sprzedaz.sum(axis=___, keepdims=True)\n# (4, 5) / (4, 1): każda liczba w wierszu dzielona przez sumę SWOJEGO wiersza\nudzialy = sprzedaz / ___\nprint(np.round(udzialy, 2))\n# kontrola: udziały w wierszu sumują się do 1\nprint(udzialy.sum(axis=1))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-numpy-09",
  "temat": "numpy",
  "title": "Zaliczenie i punkty z premią",
  "difficulty": "medium",
  "html": "<p>Sześć osób napisało test; od <b>50 punktów</b> test jest zdany. Nauczyciel zastanawia się nad premią: każdemu, kto ma <b>poniżej 50</b>, dopisze 5 punktów.</p><p>Kto zdał teraz i komu premia by pomogła?</p><p><b>Dane:</b> tablica <code>pkt</code> (wyniki 6 osób) w kodzie startowym.</p><p><b>Odpowiedz:</b> etykiety „zdany / niezdany” i punkty po premii + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\npkt = np.array([45, 78, 52, 91, 38, 66])\n\n# TODO: etykieta „zdany” dla wyniku ≥ 50, w przeciwnym razie „niezdany”\netykiety = ___\n\n# TODO: wynikom poniżej 50 dodaj 5, pozostałe bez zmian\n# TODO: wypisz obie tablice\n",
  "solution": "import numpy as np\npkt = np.array([45, 78, 52, 91, 38, 66])\n\netykiety = np.where(pkt >= 50, \"zdany\", \"niezdany\")\nz_premia = np.where(pkt < 50, pkt + 5, pkt)\nprint(etykiety)\nprint(z_premia)\n",
  "wynik": "['niezdany' 'zdany' 'zdany' 'zdany' 'niezdany' 'zdany']\n[50 78 52 91 43 66]\n",
  "kompendium": [
   "operatory-maski-i-arytmetyka",
   "lex-np-k-warunki"
  ],
  "wykres": false,
  "sytuacja": "<p>Sześć osób napisało test; od <b>50 punktów</b> test jest zdany. Nauczyciel zastanawia się nad premią: każdemu, kto ma <b>poniżej 50</b>, dopisze 5 punktów.</p><p>Kto zdał teraz i komu premia by pomogła?</p>",
  "dane": "tablica <code>pkt</code> (wyniki 6 osób) w kodzie startowym.",
  "odpowiedz": "etykiety „zdany / niezdany” i punkty po premii + jedno zdanie wniosku.",
  "wniosek": "Bez premii zdały cztery osoby; premia pomogłaby jednej — po dopisaniu punktów ma równo 50, a druga z wynikiem 43 nadal nie zdaje.",
  "stopnie": {
   "1": "import numpy as np\npkt = np.array([45, 78, 52, 91, 38, 66])\n\n",
   "2": "import numpy as np\npkt = np.array([45, 78, 52, 91, 38, 66])\n\n# TODO: etykieta „zdany” dla wyniku ≥ 50, w przeciwnym razie „niezdany”\netykiety = ___\n\n# TODO: wynikom poniżej 50 dodaj 5, pozostałe bez zmian\n# TODO: wypisz obie tablice\n",
   "3": "import numpy as np\npkt = np.array([45, 78, 52, 91, 38, 66])\n\netykiety = np.where(pkt >= ___, \"zdany\", \"niezdany\")\nz_premia = np.where(___, pkt + 5, pkt)\nprint(etykiety)\nprint(___)\n",
   "4": "import numpy as np\npkt = np.array([45, 78, 52, 91, 38, 66])\n\n# np.where(warunek, wartość_gdy_tak, wartość_gdy_nie) — „jeżeli” dla całej tablicy\netykiety = np.where(pkt >= 50, \"___\", \"niezdany\")\n# gdy wynik < 50 → pkt + 5, inaczej zostaw pkt\nz_premia = np.where(pkt < ___, pkt + 5, ___)\nprint(etykiety)\nprint(z_premia)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-numpy-10",
  "temat": "numpy",
  "title": "Rachunki z roku w kwartały",
  "difficulty": "medium",
  "html": "<p>Masz 12 miesięcznych rachunków (dla prostoty kolejne liczby 1–12, w setkach zł) zapisanych w jednym rzędzie. Księgowa chce je zobaczyć jako tabelę: 4 kwartały × 3 miesiące.</p><p>Ile wyszło w każdym kwartale? Na koniec chcesz z tabeli z powrotem zrobić jeden rząd.</p><p><b>Dane:</b> tablica <code>m</code> (12 liczb) w kodzie startowym.</p><p><b>Odpowiedz:</b> tabela 4 × 3, sumy kwartałów i kształt po spłaszczeniu + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nm = np.arange(1, 13)\n\n# TODO: przełóż 12 liczb w tabelę 4 wiersze × 3 kolumny\nkw = ___\n\n# TODO: wypisz tabelę i sumę każdego kwartału (wiersza)\n# TODO: spłaszcz tabelę i wypisz jej kształt\n",
  "solution": "import numpy as np\nm = np.arange(1, 13)\n\nkw = m.reshape(4, 3)\nprint(kw)\nprint(kw.sum(axis=1))\nprint(kw.ravel().shape)\n",
  "wynik": "[[ 1  2  3]\n [ 4  5  6]\n [ 7  8  9]\n [10 11 12]]\n[ 6 15 24 33]\n(12,)\n",
  "kompendium": [
   "zmiana-ksztaltu-tablicy"
  ],
  "wykres": false,
  "sytuacja": "<p>Masz 12 miesięcznych rachunków (dla prostoty kolejne liczby 1–12, w setkach zł) zapisanych w jednym rzędzie. Księgowa chce je zobaczyć jako tabelę: 4 kwartały × 3 miesiące.</p><p>Ile wyszło w każdym kwartale? Na koniec chcesz z tabeli z powrotem zrobić jeden rząd.</p>",
  "dane": "tablica <code>m</code> (12 liczb) w kodzie startowym.",
  "odpowiedz": "tabela 4 × 3, sumy kwartałów i kształt po spłaszczeniu + jedno zdanie wniosku.",
  "wniosek": "Kwartały kosztowały kolejno 6, 15, 24 i 33 (setki zł) — najdroższy był ostatni; po spłaszczeniu znów jest jeden rząd 12 liczb.",
  "stopnie": {
   "1": "import numpy as np\nm = np.arange(1, 13)\n\n",
   "2": "import numpy as np\nm = np.arange(1, 13)\n\n# TODO: przełóż 12 liczb w tabelę 4 wiersze × 3 kolumny\nkw = ___\n\n# TODO: wypisz tabelę i sumę każdego kwartału (wiersza)\n# TODO: spłaszcz tabelę i wypisz jej kształt\n",
   "3": "import numpy as np\nm = np.arange(1, 13)\n\nkw = m.reshape(___, ___)\nprint(kw)\nprint(kw.sum(axis=___))\nprint(kw.___().shape)\n",
   "4": "import numpy as np\nm = np.arange(1, 13)\n\n# reshape(wiersze, kolumny) — liczba elementów musi się zgadzać: 4 · 3 = 12\nkw = m.___(4, 3)\nprint(kw)\n# kwartał = wiersz → sumujesz „w bok”\nprint(kw.sum(axis=___))\n# ravel() spłaszcza z powrotem do jednego rzędu\nprint(kw.ravel().___)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-numpy-11",
  "temat": "numpy",
  "title": "Kostka i wzrost — losowanie, które się powtarza",
  "difficulty": "medium",
  "html": "<p>Robisz symulację do prezentacji: 5 rzutów kostką oraz wzrost 1000 dorosłych osób (średnio 170 cm, odchylenie 8 cm). Chcesz, żeby kolega po uruchomieniu kodu dostał <b>dokładnie te same</b> liczby — dlatego generator ma ustalone ziarno 42.</p><p>Czy wylosowane wzrosty mają średnią i odchylenie bliskie zadanym?</p><p><b>Dane:</b> generator <code>rng</code> (ziarno 42) w kodzie startowym.</p><p><b>Odpowiedz:</b> 5 rzutów oraz średnia i odchylenie 1000 wzrostów (1 miejsce) + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nrng = np.random.default_rng(42)\n\n# TODO: 5 rzutów kostką (liczby całkowite 1–6)\nrzuty = ___\n\n# TODO: 1000 wzrostów z rozkładu normalnego (średnia 170, odchylenie 8)\n# TODO: wypisz rzuty oraz średnią i odchylenie wzrostów (1 miejsce)\n",
  "solution": "import numpy as np\nrng = np.random.default_rng(42)\n\nrzuty = rng.integers(1, 7, size=5)\nwzrost = rng.normal(170, 8, size=1000)\nprint(rzuty)\nprint(f\"{wzrost.mean():.1f} {wzrost.std():.1f}\")\n",
  "wynik": "[1 5 4 3 3]\n169.8 7.9\n",
  "kompendium": [
   "lex-np-k-rng"
  ],
  "wykres": false,
  "sytuacja": "<p>Robisz symulację do prezentacji: 5 rzutów kostką oraz wzrost 1000 dorosłych osób (średnio 170 cm, odchylenie 8 cm). Chcesz, żeby kolega po uruchomieniu kodu dostał <b>dokładnie te same</b> liczby — dlatego generator ma ustalone ziarno 42.</p><p>Czy wylosowane wzrosty mają średnią i odchylenie bliskie zadanym?</p>",
  "dane": "generator <code>rng</code> (ziarno 42) w kodzie startowym.",
  "odpowiedz": "5 rzutów oraz średnia i odchylenie 1000 wzrostów (1 miejsce) + jedno zdanie wniosku.",
  "wniosek": "Wylosowane wzrosty mają średnią 169.8 i odchylenie 7.9 — prawie dokładnie zadane 170 i 8; dzięki ziarnu kolega zobaczy te same rzuty 1, 5, 4, 3, 3.",
  "stopnie": {
   "1": "import numpy as np\nrng = np.random.default_rng(42)\n\n",
   "2": "import numpy as np\nrng = np.random.default_rng(42)\n\n# TODO: 5 rzutów kostką (liczby całkowite 1–6)\nrzuty = ___\n\n# TODO: 1000 wzrostów z rozkładu normalnego (średnia 170, odchylenie 8)\n# TODO: wypisz rzuty oraz średnią i odchylenie wzrostów (1 miejsce)\n",
   "3": "import numpy as np\nrng = np.random.default_rng(42)\n\nrzuty = rng.integers(1, ___, size=5)\nwzrost = rng.normal(___, ___, size=1000)\nprint(rzuty)\nprint(f\"{wzrost.___():.1f} {wzrost.std():.1f}\")\n",
   "4": "import numpy as np\nrng = np.random.default_rng(42)\n\n# integers(od, do) — górna granica NIE jest losowana, więc dla kostki 7\nrzuty = rng.integers(1, 7, size=___)\n# normal(średnia, odchylenie, size=ile)\nwzrost = rng.normal(170, 8, size=___)\nprint(rzuty)\nprint(f\"{wzrost.mean():.1f} {wzrost.___():.1f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-numpy-12",
  "temat": "numpy",
  "title": "Czujnik, który czasem milczy",
  "difficulty": "medium",
  "html": "<p>Czujnik temperatury w biurze co jakiś czas nie wysyła odczytu — w danych pojawia się wtedy brak (NaN). Szef pyta o średnią temperaturę, a zwykła średnia wychodzi dziwna.</p><p>Ile jest braków, jaka jest średnia bez nich i jak uzupełnić luki?</p><p><b>Dane:</b> tablica <code>x</code> (6 odczytów, część to <code>np.nan</code>) w kodzie startowym.</p><p><b>Odpowiedz:</b> zwykła średnia, liczba braków, średnia bez braków (2 miejsca) i tablica z uzupełnionymi brakami + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nx = np.array([21.5, np.nan, 22.1, 23.0, np.nan, 22.4])\n\n# TODO: wypisz zwykłą średnią (zobacz, co wyjdzie)\nprint(___)\n\n# TODO: policz braki, średnią bez braków (2 miejsca) i zastąp braki tą średnią\n",
  "solution": "import numpy as np\nx = np.array([21.5, np.nan, 22.1, 23.0, np.nan, 22.4])\n\nprint(x.mean())\nprint(np.isnan(x).sum())\nsr = np.nanmean(x)\nprint(f\"{sr:.2f}\")\nprint(np.where(np.isnan(x), sr, x))\n",
  "wynik": "nan\n2\n22.25\n[21.5  22.25 22.1  23.   22.25 22.4 ]\n",
  "kompendium": [
   "lex-np-k-braki"
  ],
  "wykres": false,
  "sytuacja": "<p>Czujnik temperatury w biurze co jakiś czas nie wysyła odczytu — w danych pojawia się wtedy brak (NaN). Szef pyta o średnią temperaturę, a zwykła średnia wychodzi dziwna.</p><p>Ile jest braków, jaka jest średnia bez nich i jak uzupełnić luki?</p>",
  "dane": "tablica <code>x</code> (6 odczytów, część to <code>np.nan</code>) w kodzie startowym.",
  "odpowiedz": "zwykła średnia, liczba braków, średnia bez braków (2 miejsca) i tablica z uzupełnionymi brakami + jedno zdanie wniosku.",
  "wniosek": "Zwykła średnia daje nan, bo 2 odczyty to braki; bez nich średnia to 22.25 stopnia i tą wartością uzupełniam luki.",
  "stopnie": {
   "1": "import numpy as np\nx = np.array([21.5, np.nan, 22.1, 23.0, np.nan, 22.4])\n\n",
   "2": "import numpy as np\nx = np.array([21.5, np.nan, 22.1, 23.0, np.nan, 22.4])\n\n# TODO: wypisz zwykłą średnią (zobacz, co wyjdzie)\nprint(___)\n\n# TODO: policz braki, średnią bez braków (2 miejsca) i zastąp braki tą średnią\n",
   "3": "import numpy as np\nx = np.array([21.5, np.nan, 22.1, 23.0, np.nan, 22.4])\n\nprint(x.mean())\nprint(np.isnan(x).___())\nsr = np.___(x)\nprint(f\"{sr:.2f}\")\nprint(np.where(np.isnan(x), ___, x))\n",
   "4": "import numpy as np\nx = np.array([21.5, np.nan, 22.1, 23.0, np.nan, 22.4])\n\nprint(x.mean())\n# isnan daje True tam, gdzie jest brak; suma True = liczba braków\nprint(np.___(x).sum())\n# nanmean = średnia z pominięciem braków\nsr = np.nanmean(___)\nprint(f\"{sr:.2f}\")\n# gdzie brak → wstaw sr, gdzie nie → zostaw x\nprint(np.where(np.isnan(x), sr, ___))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-numpy-13",
  "temat": "numpy",
  "title": "Metraż i cena na jednej skali",
  "difficulty": "hard",
  "html": "<p>Masz 5 mieszkań opisanych dwiema liczbami: metraż (kilkadziesiąt m²) i cena (kilkaset tys. zł). Przed porównywaniem mieszkań model ML potrzebuje obu cech na jednej skali — inaczej cena „zagłuszy” metraż.</p><p>Przelicz każdą kolumnę tak, by miała średnią 0 i odchylenie 1. Które mieszkanie najbardziej odstaje w górę?</p><p><b>Dane:</b> tablica <code>M</code> 5 × 2 (metraż, cena w tys. zł) w kodzie startowym.</p><p><b>Odpowiedz:</b> tablica po przeliczeniu (2 miejsca) oraz średnie i odchylenia nowych kolumn + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nM = np.array([[27, 332], [84, 816], [32, 285], [68, 447], [58, 615]])\n\n# TODO: średnia i odchylenie każdej kolumny\nsr = ___\nod = ___\n\n# TODO: odejmij średnie, podziel przez odchylenia\n# TODO: wypisz wynik (2 miejsca) oraz średnie i odchylenia nowych kolumn\n",
  "solution": "import numpy as np\nM = np.array([[27, 332], [84, 816], [32, 285], [68, 447], [58, 615]])\n\nsr = M.mean(axis=0)\nod = M.std(axis=0)\nZ = (M - sr) / od\nprint(np.round(Z, 2))\nprint(np.round(Z.mean(axis=0), 2) + 0.0, np.round(Z.std(axis=0), 2))\n",
  "wynik": "[[-1.24 -0.86]\n [ 1.4   1.62]\n [-1.01 -1.1 ]\n [ 0.66 -0.27]\n [ 0.19  0.59]]\n[0. 0.] [1. 1.]\n",
  "kompendium": [
   "broadcasting",
   "agregacje-statystyczne-i-parametr-axis"
  ],
  "wykres": false,
  "sytuacja": "<p>Masz 5 mieszkań opisanych dwiema liczbami: metraż (kilkadziesiąt m²) i cena (kilkaset tys. zł). Przed porównywaniem mieszkań model ML potrzebuje obu cech na jednej skali — inaczej cena „zagłuszy” metraż.</p><p>Przelicz każdą kolumnę tak, by miała średnią 0 i odchylenie 1. Które mieszkanie najbardziej odstaje w górę?</p>",
  "dane": "tablica <code>M</code> 5 × 2 (metraż, cena w tys. zł) w kodzie startowym.",
  "odpowiedz": "tablica po przeliczeniu (2 miejsca) oraz średnie i odchylenia nowych kolumn + jedno zdanie wniosku.",
  "wniosek": "Po przeliczeniu obie kolumny mają średnią 0 i odchylenie 1; najbardziej w górę odstaje drugie mieszkanie (1.4 dla metrażu i 1.62 dla ceny).",
  "stopnie": {
   "1": "import numpy as np\nM = np.array([[27, 332], [84, 816], [32, 285], [68, 447], [58, 615]])\n\n",
   "2": "import numpy as np\nM = np.array([[27, 332], [84, 816], [32, 285], [68, 447], [58, 615]])\n\n# TODO: średnia i odchylenie każdej kolumny\nsr = ___\nod = ___\n\n# TODO: odejmij średnie, podziel przez odchylenia\n# TODO: wypisz wynik (2 miejsca) oraz średnie i odchylenia nowych kolumn\n",
   "3": "import numpy as np\nM = np.array([[27, 332], [84, 816], [32, 285], [68, 447], [58, 615]])\n\nsr = M.mean(axis=___)\nod = M.std(axis=0)\nZ = (M - ___) / ___\nprint(np.round(Z, 2))\nprint(np.round(Z.mean(axis=0), 2) + 0.0, np.round(Z.___(axis=0), 2))\n",
   "4": "import numpy as np\nM = np.array([[27, 332], [84, 816], [32, 285], [68, 447], [58, 615]])\n\n# axis=0 = po kolumnach → jedna liczba na kolumnę (kształt (2,))\nsr = M.mean(axis=0)\nod = M.___(axis=0)\n# (5, 2) - (2,): średnia każdej kolumny odjęta od każdego wiersza\nZ = (M - sr) / ___\nprint(np.round(Z, 2))\n# + 0.0 usuwa „−0.0”\nprint(np.round(Z.mean(axis=___), 2) + 0.0, np.round(Z.std(axis=0), 2))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-numpy-14",
  "temat": "numpy",
  "title": "Które sklepy leżą najbliżej siebie?",
  "difficulty": "hard",
  "html": "<p>Sieć ma 4 sklepy; znasz ich położenie na mapie w kilometrach (x, y). Logistyk chce tabelę odległości „każdy z każdym”, żeby zaplanować przewóz towaru między sklepami.</p><p>Które sklepy leżą najbliżej siebie (numeracja od 0)? Jeśli kilka par ma tę samą, najmniejszą odległość — podaj wszystkie.</p><p><b>Dane:</b> tablica <code>P</code> 4 × 2 (współrzędne sklepów w km) w kodzie startowym.</p><p><b>Odpowiedz:</b> macierz odległości 4 × 4 (1 miejsce) i wszystkie pary najbliższych sklepów z odległością + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nP = np.array([[0, 0], [3, 4], [6, 0], [3, -4]])\n\n# TODO: różnice współrzędnych dla wszystkich par (kształt 4 × 4 × 2)\nroznice = ___\n\n# TODO: odległość = pierwiastek z sumy kwadratów różnic → macierz 4 × 4\n# TODO: wypisz macierz i WSZYSTKIE pary najbliższych różnych sklepów\n",
  "solution": "import numpy as np\nP = np.array([[0, 0], [3, 4], [6, 0], [3, -4]])\n\nroznice = P[:, None, :] - P[None, :, :]       # (4, 4, 2)\nD = np.sqrt((roznice ** 2).sum(axis=-1))      # (4, 4)\nprint(np.round(D, 1))\nD2 = D + np.eye(4) * 1e9                       # „zasłoń” przekątną\nnajm = D2.min()\npary = np.argwhere(np.isclose(D2, najm))       # WSZYSTKIE pary z najmniejszą odległością (remis!)\npary = pary[pary[:, 0] < pary[:, 1]]           # każda para raz: (0, 1), bez (1, 0)\nprint(\"Najbliżej:\", najm, \"km\")\nprint(pary)\n",
  "wynik": "[[0. 5. 6. 5.]\n [5. 0. 5. 8.]\n [6. 5. 0. 5.]\n [5. 8. 5. 0.]]\nNajbliżej: 5.0 km\n[[0 1]\n [0 3]\n [1 2]\n [2 3]]\n",
  "kompendium": [
   "broadcasting",
   "pojecie-odleglosc"
  ],
  "wykres": false,
  "sytuacja": "<p>Sieć ma 4 sklepy; znasz ich położenie na mapie w kilometrach (x, y). Logistyk chce tabelę odległości „każdy z każdym”, żeby zaplanować przewóz towaru między sklepami.</p><p>Które sklepy leżą najbliżej siebie (numeracja od 0)? Jeśli kilka par ma tę samą, najmniejszą odległość — podaj wszystkie.</p>",
  "dane": "tablica <code>P</code> 4 × 2 (współrzędne sklepów w km) w kodzie startowym.",
  "odpowiedz": "macierz odległości 4 × 4 (1 miejsce) i wszystkie pary najbliższych sklepów z odległością + jedno zdanie wniosku.",
  "wniosek": "Najbliżej leżą aż cztery pary, wszystkie po 5.0 km: 0–1, 0–3, 1–2 i 2–3 (sklepy stoją w rogach rombu); najdalej są od siebie sklepy 1 i 3 — 8 km. Samo argmin pokazałoby tylko pierwszą parę i zgubiło remis.",
  "stopnie": {
   "1": "import numpy as np\nP = np.array([[0, 0], [3, 4], [6, 0], [3, -4]])\n\n",
   "2": "import numpy as np\nP = np.array([[0, 0], [3, 4], [6, 0], [3, -4]])\n\n# TODO: różnice współrzędnych dla wszystkich par (kształt 4 × 4 × 2)\nroznice = ___\n\n# TODO: odległość = pierwiastek z sumy kwadratów różnic → macierz 4 × 4\n# TODO: wypisz macierz i WSZYSTKIE pary najbliższych różnych sklepów\n",
   "3": "import numpy as np\nP = np.array([[0, 0], [3, 4], [6, 0], [3, -4]])\n\nroznice = P[:, None, :] - P[None, :, :]\nD = np.sqrt((roznice ** 2).sum(axis=___))\nprint(np.round(D, ___))\nD2 = D + np.eye(4) * 1e9\nnajm = D2.___()\npary = np.argwhere(np.isclose(D2, ___))\npary = pary[pary[:, 0] < pary[:, 1]]\nprint(\"Najbliżej:\", najm, \"km\")\nprint(___)\n",
   "4": "import numpy as np\nP = np.array([[0, 0], [3, 4], [6, 0], [3, -4]])\n\n# None dokłada wymiar o długości 1 → broadcasting tworzy wszystkie pary\nroznice = P[:, None, :] - P[None, :, :]\n# kwadrat → suma po ostatniej osi (x i y) → pierwiastek\nD = np.sqrt((roznice ** ___).sum(axis=-1))\nprint(np.round(D, 1))\n# przekątna to zera (sklep sam ze sobą) — „zasłaniamy” ją ogromną liczbą\nD2 = D + np.eye(___) * 1e9\nnajm = D2.min()\n# argwhere = (wiersz, kolumna) KAŻDEGO miejsca z najmniejszą odległością — argmin dałby tylko pierwsze\npary = np.argwhere(np.isclose(D2, ___))\n# para (1, 0) to ta sama co (0, 1) — zostaw tylko te, gdzie pierwszy numer < drugiego\npary = pary[pary[:, 0] ___ pary[:, 1]]\nprint(\"Najbliżej:\", najm, \"km\")\nprint(pary)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-numpy-15",
  "temat": "numpy",
  "title": "Gra planszowa: jak często wypada 7?",
  "difficulty": "hard",
  "html": "<p>W grze planszowej rzucasz dwiema kostkami, a suma <b>7</b> uruchamia złodzieja. Kolega twierdzi, że „siódemka wypada co szósty rzut”. Sprawdzasz to eksperymentem: 100 000 rzutów w komputerze (ziarno 0).</p><p>Jak często wypada 7 w symulacji, a ile mówi teoria (6 z 36 możliwości)? Która suma wypada najczęściej?</p><p><b>Dane:</b> generator <code>rng</code> (ziarno 0) w kodzie startowym.</p><p><b>Odpowiedz:</b> odsetek sum 7 z symulacji i z teorii (4 miejsca) oraz najczęstsza suma + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nrng = np.random.default_rng(0)\n\n# TODO: 100 000 rzutów dwiema kostkami (tablica 100 000 × 2, liczby 1–6)\nrzuty = ___\n\n# TODO: suma oczek w każdym rzucie\n# TODO: odsetek sum równych 7, teoria 6/36 i najczęstsza suma\n",
  "solution": "import numpy as np\nrng = np.random.default_rng(0)\n\nrzuty = rng.integers(1, 7, size=(100_000, 2))\nsuma = rzuty.sum(axis=1)\nprint(f\"Symulacja: {(suma == 7).mean():.4f}\")\nprint(f\"Teoria:    {6 / 36:.4f}\")\nprint(\"Najczęstsza suma:\", np.bincount(suma.astype(int)).argmax())\n",
  "wynik": "Symulacja: 0.1678\nTeoria:    0.1667\nNajczęstsza suma: 7\n",
  "kompendium": [
   "lex-np-k-rng",
   "operatory-maski-i-arytmetyka"
  ],
  "wykres": false,
  "sytuacja": "<p>W grze planszowej rzucasz dwiema kostkami, a suma <b>7</b> uruchamia złodzieja. Kolega twierdzi, że „siódemka wypada co szósty rzut”. Sprawdzasz to eksperymentem: 100 000 rzutów w komputerze (ziarno 0).</p><p>Jak często wypada 7 w symulacji, a ile mówi teoria (6 z 36 możliwości)? Która suma wypada najczęściej?</p>",
  "dane": "generator <code>rng</code> (ziarno 0) w kodzie startowym.",
  "odpowiedz": "odsetek sum 7 z symulacji i z teorii (4 miejsca) oraz najczęstsza suma + jedno zdanie wniosku.",
  "wniosek": "Siódemka wypadła w 0.1678 rzutów, teoria daje 0.1667 — kolega ma rację, to prawie dokładnie co szósty rzut; 7 to też najczęstsza suma.",
  "stopnie": {
   "1": "import numpy as np\nrng = np.random.default_rng(0)\n\n",
   "2": "import numpy as np\nrng = np.random.default_rng(0)\n\n# TODO: 100 000 rzutów dwiema kostkami (tablica 100 000 × 2, liczby 1–6)\nrzuty = ___\n\n# TODO: suma oczek w każdym rzucie\n# TODO: odsetek sum równych 7, teoria 6/36 i najczęstsza suma\n",
   "3": "import numpy as np\nrng = np.random.default_rng(0)\n\nrzuty = rng.integers(1, 7, size=(100_000, ___))\nsuma = rzuty.sum(axis=___)\nprint(f\"Symulacja: {(suma == 7).___():.4f}\")\nprint(f\"Teoria:    {6 / 36:.4f}\")\nprint(\"Najczęstsza suma:\", np.bincount(suma.astype(int)).___())\n",
   "4": "import numpy as np\nrng = np.random.default_rng(0)\n\n# size=(wiersze, kolumny): każdy wiersz = jeden rzut dwiema kostkami\nrzuty = rng.integers(1, 7, size=(___, 2))\n# axis=1 → suma w każdym wierszu\nsuma = rzuty.sum(axis=1)\n# średnia z maski True/False = odsetek True\nprint(f\"Symulacja: {(suma == ___).mean():.4f}\")\nprint(f\"Teoria:    {6 / 36:.4f}\")\n# bincount liczy, ile razy wypadła każda suma; argmax = która najczęściej\nprint(\"Najczęstsza suma:\", np.___(suma).argmax())\n"
  }
 }
]);
