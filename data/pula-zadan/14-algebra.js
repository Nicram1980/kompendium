// PULA ZADAŃ (tryb „Bez AI” generatora w Pracowni) — temat: Algebra: wektory, macierze, normy.
// AUTOGENEROWANE ze specyfikacji; „Ma wyjść” = prawdziwy wydruk rozwiązania wzorcowego. Każde zadanie samodzielne.
window.PULA_ZADAN = (window.PULA_ZADAN || []).concat([
 {
  "type": "exercise",
  "id": "pz-algebra-01",
  "temat": "algebra",
  "title": "Dwa koszyki w jednym",
  "difficulty": "easy",
  "html": "<p>W poniedziałek kupiłeś 2 chleby, 0 jogurtów i 1 ser, a we wtorek 1 chleb, 3 jogurty i 2 sery. Taki koszyk to wektor — trzy liczby w stałej kolejności (chleb, jogurt, ser).</p><p>Ile kupiłeś każdego produktu przez dwa dni? A gdyby we wtorek kupić trzy razy tyle?</p><p><b>Dane:</b> wektory <code>a</code> (poniedziałek) i <code>b</code> (wtorek) w kodzie startowym.</p><p><b>Odpowiedz:</b> łączny koszyk z dwóch dni i koszyk „wtorek × 3” + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\na = np.array([2, 0, 1])\nb = np.array([1, 3, 2])\n\n# TODO: łączny koszyk z dwóch dni (dodawanie wektorów: pozycja do pozycji)\nprint(___)\n\n# TODO: koszyk z wtorku razy 3\n",
  "solution": "import numpy as np\na = np.array([2, 0, 1])\nb = np.array([1, 3, 2])\n\nprint(a + b)    # [2+1, 0+3, 1+2]\nprint(3 * b)    # każdy element razy 3\n",
  "wynik": "[3 3 3]\n[3 9 6]\n",
  "kompendium": [
   "pojecie-wektor"
  ],
  "wykres": false,
  "sytuacja": "<p>W poniedziałek kupiłeś 2 chleby, 0 jogurtów i 1 ser, a we wtorek 1 chleb, 3 jogurty i 2 sery. Taki koszyk to wektor — trzy liczby w stałej kolejności (chleb, jogurt, ser).</p><p>Ile kupiłeś każdego produktu przez dwa dni? A gdyby we wtorek kupić trzy razy tyle?</p>",
  "dane": "wektory <code>a</code> (poniedziałek) i <code>b</code> (wtorek) w kodzie startowym.",
  "odpowiedz": "łączny koszyk z dwóch dni i koszyk „wtorek × 3” + jedno zdanie wniosku.",
  "wniosek": "Przez dwa dni kupiłem po 3 sztuki każdego produktu; potrojony wtorek to 3 chleby, 9 jogurtów i 6 serów.",
  "stopnie": {
   "1": "import numpy as np\na = np.array([2, 0, 1])\nb = np.array([1, 3, 2])\n\n",
   "2": "import numpy as np\na = np.array([2, 0, 1])\nb = np.array([1, 3, 2])\n\n# TODO: łączny koszyk z dwóch dni (dodawanie wektorów: pozycja do pozycji)\nprint(___)\n\n# TODO: koszyk z wtorku razy 3\n",
   "3": "import numpy as np\na = np.array([2, 0, 1])\nb = np.array([1, 3, 2])\n\nprint(a ___ b)\nprint(___ * b)\n",
   "4": "import numpy as np\na = np.array([2, 0, 1])\nb = np.array([1, 3, 2])\n\n# a + b dodaje liczby na tych samych pozycjach: [2+1, 0+3, 1+2]\nprint(a + ___)\n# liczba × wektor mnoży każdą pozycję\nprint(3 ___ b)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-algebra-02",
  "temat": "algebra",
  "title": "Rachunek w trzech wersjach",
  "difficulty": "easy",
  "html": "<p>Kupujesz 2 chleby po 4,50 zł, 1 ser za 12 zł i 3 jogurty po 2,50 zł. Ilości to jeden wektor, ceny — drugi. Rachunek to „pomnóż parami i zsumuj” — w algebrze nazywa się to iloczynem skalarnym (w ML tak liczy wynik model liniowy).</p><p>Policz rachunek trzema sposobami. Czy wszystkie dają to samo?</p><p><b>Dane:</b> wektory <code>ile</code> i <code>cena</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> trzy wyniki (2 miejsca): ręcznie, funkcją i operatorem + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nile = np.array([2, 1, 3])\ncena = np.array([4.5, 12.0, 2.5])\n\n# TODO: ręcznie — pomnóż parami i zsumuj (2 miejsca)\nprint(f\"{___:.2f}\")\n\n# TODO: to samo funkcją np.dot i operatorem @\n#   wzór: a · b = a₁b₁ + a₂b₂ + … + aₙbₙ\n",
  "solution": "import numpy as np\nile = np.array([2, 1, 3])\ncena = np.array([4.5, 12.0, 2.5])\n\nprint(f\"{(ile * cena).sum():.2f}\")\nprint(f\"{np.dot(ile, cena):.2f}\")\nprint(f\"{ile @ cena:.2f}\")\n",
  "wynik": "28.50\n28.50\n28.50\n",
  "kompendium": [
   "macierze-i-iloczyny"
  ],
  "wykres": false,
  "sytuacja": "<p>Kupujesz 2 chleby po 4,50 zł, 1 ser za 12 zł i 3 jogurty po 2,50 zł. Ilości to jeden wektor, ceny — drugi. Rachunek to „pomnóż parami i zsumuj” — w algebrze nazywa się to iloczynem skalarnym (w ML tak liczy wynik model liniowy).</p><p>Policz rachunek trzema sposobami. Czy wszystkie dają to samo?</p>",
  "dane": "wektory <code>ile</code> i <code>cena</code> w kodzie startowym.",
  "odpowiedz": "trzy wyniki (2 miejsca): ręcznie, funkcją i operatorem + jedno zdanie wniosku.",
  "wniosek": "Każdy sposób daje 28.50 zł — iloczyn skalarny to dokładnie „pomnóż parami i zsumuj”.",
  "stopnie": {
   "1": "import numpy as np\nile = np.array([2, 1, 3])\ncena = np.array([4.5, 12.0, 2.5])\n\n",
   "2": "import numpy as np\nile = np.array([2, 1, 3])\ncena = np.array([4.5, 12.0, 2.5])\n\n# TODO: ręcznie — pomnóż parami i zsumuj (2 miejsca)\nprint(f\"{___:.2f}\")\n\n# TODO: to samo funkcją np.dot i operatorem @\n#   wzór: a · b = a₁b₁ + a₂b₂ + … + aₙbₙ\n",
   "3": "import numpy as np\nile = np.array([2, 1, 3])\ncena = np.array([4.5, 12.0, 2.5])\n\nprint(f\"{(ile * cena).___():.2f}\")\nprint(f\"{np.dot(___, ___):.2f}\")\nprint(f\"{ile ___ cena:.2f}\")\n",
   "4": "import numpy as np\nile = np.array([2, 1, 3])\ncena = np.array([4.5, 12.0, 2.5])\n\n# ile * cena = mnożenie parami → [2·4.5, 1·12, 3·2.5]; potem suma\nprint(f\"{(ile * cena).sum():.2f}\")\n# np.dot(a, b) i a @ b robią to samo jednym poleceniem\nprint(f\"{np.___(ile, cena):.2f}\")\nprint(f\"{ile @ ___:.2f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-algebra-03",
  "temat": "algebra",
  "title": "Ile w linii prostej?",
  "difficulty": "easy",
  "html": "<p>Wychodzisz z domu, idziesz 3 km na wschód, a potem 4 km na północ. Twoje przesunięcie to wektor (3, 4).</p><p>Jak daleko jesteś od domu w linii prostej? Policz „na piechotę” z twierdzenia Pitagorasa i gotową funkcją.</p><p><b>Dane:</b> wektor <code>v</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> długość wektora policzona dwa razy + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nv = np.array([3, 4])\n\n# TODO: długość ręcznie: pierwiastek z sumy kwadratów\n#   wzór: ‖v‖ = √(v₁² + v₂² + …)\nprint(___)\n\n# TODO: to samo funkcją np.linalg.norm\n",
  "solution": "import numpy as np\nv = np.array([3, 4])\n\nprint(np.sqrt((v ** 2).sum()))\nprint(np.linalg.norm(v))\n",
  "wynik": "5.0\n5.0\n",
  "kompendium": [
   "normy-i-odleglosci",
   "pojecie-odleglosc"
  ],
  "wykres": false,
  "sytuacja": "<p>Wychodzisz z domu, idziesz 3 km na wschód, a potem 4 km na północ. Twoje przesunięcie to wektor (3, 4).</p><p>Jak daleko jesteś od domu w linii prostej? Policz „na piechotę” z twierdzenia Pitagorasa i gotową funkcją.</p>",
  "dane": "wektor <code>v</code> w kodzie startowym.",
  "odpowiedz": "długość wektora policzona dwa razy + jedno zdanie wniosku.",
  "wniosek": "Oba sposoby dają 5.0 — jestem 5.0 km od domu w linii prostej, choć przeszedłem siedem.",
  "stopnie": {
   "1": "import numpy as np\nv = np.array([3, 4])\n\n",
   "2": "import numpy as np\nv = np.array([3, 4])\n\n# TODO: długość ręcznie: pierwiastek z sumy kwadratów\n#   wzór: ‖v‖ = √(v₁² + v₂² + …)\nprint(___)\n\n# TODO: to samo funkcją np.linalg.norm\n",
   "3": "import numpy as np\nv = np.array([3, 4])\n\nprint(np.sqrt((v ** ___).sum()))\nprint(np.linalg.___(v))\n",
   "4": "import numpy as np\nv = np.array([3, 4])\n\n# v ** 2 = kwadrat każdej pozycji → suma → pierwiastek\nprint(np.___((v ** 2).sum()))\n# norm = długość wektora (norma L2)\nprint(np.linalg.norm(___))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-algebra-04",
  "temat": "algebra",
  "title": "Tabela sprzedaży odwrócona na bok",
  "difficulty": "easy",
  "html": "<p>Masz macierz sprzedaży: 2 sklepy (wiersze) × 3 produkty (kolumny). Kolega woli patrzeć odwrotnie: produkty w wierszach, sklepy w kolumnach — to transpozycja.</p><p>Jaki kształt ma macierz przed i po zamianie? Ile sztuk trzeciego produktu sprzedał drugi sklep?</p><p><b>Dane:</b> macierz <code>A</code> 2 × 3 w kodzie startowym (numeracja w Pythonie od 0).</p><p><b>Odpowiedz:</b> kształt A, macierz po transpozycji i jej kształt oraz jeden element + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nA = np.array([[5, 2, 7], [3, 8, 1]])\n\n# TODO: kształt macierzy\nprint(___)\n\n# TODO: transpozycja i jej kształt\n# TODO: element z drugiego wiersza i trzeciej kolumny (indeksy od 0)\n",
  "solution": "import numpy as np\nA = np.array([[5, 2, 7], [3, 8, 1]])\n\nprint(A.shape)\nprint(A.T)\nprint(A.T.shape)\nprint(A[1, 2])\n",
  "wynik": "(2, 3)\n[[5 3]\n [2 8]\n [7 1]]\n(3, 2)\n1\n",
  "kompendium": [
   "pojecie-macierz",
   "pojecie-mnozenie-macierzy",
   "pojecie-transpozycja"
  ],
  "wykres": false,
  "sytuacja": "<p>Masz macierz sprzedaży: 2 sklepy (wiersze) × 3 produkty (kolumny). Kolega woli patrzeć odwrotnie: produkty w wierszach, sklepy w kolumnach — to transpozycja.</p><p>Jaki kształt ma macierz przed i po zamianie? Ile sztuk trzeciego produktu sprzedał drugi sklep?</p>",
  "dane": "macierz <code>A</code> 2 × 3 w kodzie startowym (numeracja w Pythonie od 0).",
  "odpowiedz": "kształt A, macierz po transpozycji i jej kształt oraz jeden element + jedno zdanie wniosku.",
  "wniosek": "Macierz 2 × 3 po transpozycji ma kształt 3 × 2 — wiersze stały się kolumnami; drugi sklep sprzedał 1 sztukę trzeciego produktu.",
  "stopnie": {
   "1": "import numpy as np\nA = np.array([[5, 2, 7], [3, 8, 1]])\n\n",
   "2": "import numpy as np\nA = np.array([[5, 2, 7], [3, 8, 1]])\n\n# TODO: kształt macierzy\nprint(___)\n\n# TODO: transpozycja i jej kształt\n# TODO: element z drugiego wiersza i trzeciej kolumny (indeksy od 0)\n",
   "3": "import numpy as np\nA = np.array([[5, 2, 7], [3, 8, 1]])\n\nprint(A.___)\nprint(A.___)\nprint(A.T.shape)\nprint(A[___, ___])\n",
   "4": "import numpy as np\nA = np.array([[5, 2, 7], [3, 8, 1]])\n\nprint(A.shape)\n# .T = transpozycja (wiersze ↔ kolumny)\nprint(A.___)\nprint(A.T.___)\n# [wiersz, kolumna], liczone od 0: drugi wiersz = 1, trzecia kolumna = 2\nprint(A[1, ___])\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-algebra-05",
  "temat": "algebra",
  "title": "Przychód dwóch sklepów jednym działaniem",
  "difficulty": "medium",
  "html": "<p>Dwa sklepy sprzedały różne ilości trzech produktów (macierz 2 × 3), a produkty kosztują 10, 25 i 4 zł (wektor cen). Przychód sklepu to „sztuki × ceny, zsumowane” — dla każdego sklepu osobno.</p><p>Ile zarobił każdy sklep? Sprawdź pierwszy wynik ręcznie.</p><p><b>Dane:</b> macierz <code>S</code> (sklepy × produkty) i wektor <code>c</code> (ceny) w kodzie startowym.</p><p><b>Odpowiedz:</b> przychody obu sklepów, ręczne sprawdzenie pierwszego i kształt wyniku + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nS = np.array([[5, 2, 7], [3, 8, 1]])\nc = np.array([10, 25, 4])\n\n# TODO: przychód każdego sklepu: macierz razy wektor cen\nprzychod = ___\n\n# TODO: wypisz przychody, ręczne sprawdzenie pierwszego sklepu (5·10 + 2·25 + 7·4) i kształt wyniku\n",
  "solution": "import numpy as np\nS = np.array([[5, 2, 7], [3, 8, 1]])\nc = np.array([10, 25, 4])\n\nprzychod = S @ c\nprint(przychod)\nprint(5*10 + 2*25 + 7*4)\nprint(przychod.shape)\n",
  "wynik": "[128 234]\n128\n(2,)\n",
  "kompendium": [
   "pojecie-macierz",
   "pojecie-mnozenie-macierzy"
  ],
  "wykres": false,
  "sytuacja": "<p>Dwa sklepy sprzedały różne ilości trzech produktów (macierz 2 × 3), a produkty kosztują 10, 25 i 4 zł (wektor cen). Przychód sklepu to „sztuki × ceny, zsumowane” — dla każdego sklepu osobno.</p><p>Ile zarobił każdy sklep? Sprawdź pierwszy wynik ręcznie.</p>",
  "dane": "macierz <code>S</code> (sklepy × produkty) i wektor <code>c</code> (ceny) w kodzie startowym.",
  "odpowiedz": "przychody obu sklepów, ręczne sprawdzenie pierwszego i kształt wyniku + jedno zdanie wniosku.",
  "wniosek": "Pierwszy sklep zarobił 128 zł, drugi 234 zł — ręczne sprawdzenie potwierdza 128; wynik to wektor z 2 liczbami, po jednej na sklep.",
  "stopnie": {
   "1": "import numpy as np\nS = np.array([[5, 2, 7], [3, 8, 1]])\nc = np.array([10, 25, 4])\n\n",
   "2": "import numpy as np\nS = np.array([[5, 2, 7], [3, 8, 1]])\nc = np.array([10, 25, 4])\n\n# TODO: przychód każdego sklepu: macierz razy wektor cen\nprzychod = ___\n\n# TODO: wypisz przychody, ręczne sprawdzenie pierwszego sklepu (5·10 + 2·25 + 7·4) i kształt wyniku\n",
   "3": "import numpy as np\nS = np.array([[5, 2, 7], [3, 8, 1]])\nc = np.array([10, 25, 4])\n\nprzychod = S ___ c\nprint(przychod)\nprint(5*10 + ___ + 7*4)\nprint(przychod.___)\n",
   "4": "import numpy as np\nS = np.array([[5, 2, 7], [3, 8, 1]])\nc = np.array([10, 25, 4])\n\n# S @ c = dla każdego wiersza S: pomnóż parami z c i zsumuj\nprzychod = S @ ___\nprint(przychod)\n# ręcznie pierwszy wiersz: 5·10 + 2·25 + 7·4\nprint(5*10 + 2*25 + ___)\nprint(przychod.shape)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-algebra-06",
  "temat": "algebra",
  "title": "Jak duże były błędy prognozy?",
  "difficulty": "medium",
  "html": "<p>Prognoza sprzedaży myliła się przez 4 dni o: +2, −3, +1 i −6 sztuk. Szef pyta „jak bardzo się myliliśmy?”. Odpowiedzi są trzy, zależnie od tego, jak mierzyć: suma wszystkich pomyłek bez znaku (L1), „długość” wektora błędów (L2) albo największa pojedyncza pomyłka (L∞).</p><p>Ile wynosi każda z tych miar?</p><p><b>Dane:</b> wektor błędów <code>e</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> norma L1 (ręcznie i funkcją), L2 (3 miejsca) i L∞ + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\ne = np.array([2, -3, 1, -6])\n\n# TODO: L1 = suma wartości bezwzględnych — ręcznie i funkcją np.linalg.norm(e, 1)\nprint(\"L1:\", ___, ___)\n\n# TODO: L2 (3 miejsca) — wzór: √(e₁² + e₂² + …)\n# TODO: L∞ = największa wartość bezwzględna — np.linalg.norm(e, np.inf)\n",
  "solution": "import numpy as np\ne = np.array([2, -3, 1, -6])\n\nprint(\"L1:\", np.abs(e).sum(), np.linalg.norm(e, 1))\nprint(f\"L2: {np.linalg.norm(e):.3f}\")\nprint(\"Linf:\", np.linalg.norm(e, np.inf))\n",
  "wynik": "L1: 12 12.0\nL2: 7.071\nLinf: 6.0\n",
  "kompendium": [
   "normy-i-odleglosci",
   "pojecie-odleglosc"
  ],
  "wykres": false,
  "sytuacja": "<p>Prognoza sprzedaży myliła się przez 4 dni o: +2, −3, +1 i −6 sztuk. Szef pyta „jak bardzo się myliliśmy?”. Odpowiedzi są trzy, zależnie od tego, jak mierzyć: suma wszystkich pomyłek bez znaku (L1), „długość” wektora błędów (L2) albo największa pojedyncza pomyłka (L∞).</p><p>Ile wynosi każda z tych miar?</p>",
  "dane": "wektor błędów <code>e</code> w kodzie startowym.",
  "odpowiedz": "norma L1 (ręcznie i funkcją), L2 (3 miejsca) i L∞ + jedno zdanie wniosku.",
  "wniosek": "Łącznie pomyliliśmy się o 12 sztuk (L1), „długość” błędów to 7.071 (L2), a największa pojedyncza pomyłka to 6 sztuk (L∞).",
  "stopnie": {
   "1": "import numpy as np\ne = np.array([2, -3, 1, -6])\n\n",
   "2": "import numpy as np\ne = np.array([2, -3, 1, -6])\n\n# TODO: L1 = suma wartości bezwzględnych — ręcznie i funkcją np.linalg.norm(e, 1)\nprint(\"L1:\", ___, ___)\n\n# TODO: L2 (3 miejsca) — wzór: √(e₁² + e₂² + …)\n# TODO: L∞ = największa wartość bezwzględna — np.linalg.norm(e, np.inf)\n",
   "3": "import numpy as np\ne = np.array([2, -3, 1, -6])\n\nprint(\"L1:\", np.___(e).sum(), np.linalg.norm(e, ___))\nprint(f\"L2: {np.linalg.___(e):.3f}\")\nprint(\"Linf:\", np.linalg.norm(e, ___))\n",
   "4": "import numpy as np\ne = np.array([2, -3, 1, -6])\n\n# np.abs = wartość bezwzględna (bez minusa); drugi argument norm mówi, którą normę liczyć\nprint(\"L1:\", np.abs(e).___(), np.linalg.norm(e, 1))\n# bez drugiego argumentu = L2\nprint(f\"L2: {np.linalg.norm(___):.3f}\")\n# np.inf = „nieskończoność” → największa wartość bezwzględna\nprint(\"Linf:\", np.linalg.norm(e, np.___))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-algebra-07",
  "temat": "algebra",
  "title": "Jak podobni są dwaj klienci?",
  "difficulty": "medium",
  "html": "<p>Każdego klienta sklepu opisują trzy liczby: wiek, liczba zakupów i średni koszyk (w setkach zł). Algorytm rekomendacji uznaje klientów za podobnych, gdy ich wektory leżą blisko siebie.</p><p>Jaka jest odległość między dwoma klientami w linii prostej (euklidesowa), a jaka „po kratkach”, czyli suma różnic bez znaku (manhattańska)?</p><p><b>Dane:</b> wektory <code>k1</code> i <code>k2</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> odległość euklidesowa i manhattańska (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nk1 = np.array([34, 12, 2.5])\nk2 = np.array([29, 15, 1.5])\n\n# TODO: różnica wektorów\nd = ___\n\n# TODO: odległość euklidesowa = norma L2 różnicy (3 miejsca)\n# TODO: odległość manhattańska = suma wartości bezwzględnych różnicy (3 miejsca)\n",
  "solution": "import numpy as np\nk1 = np.array([34, 12, 2.5])\nk2 = np.array([29, 15, 1.5])\n\nd = k1 - k2\nprint(f\"Euklidesowa: {np.linalg.norm(d):.3f}\")\nprint(f\"Manhattan: {np.abs(d).sum():.3f}\")\n",
  "wynik": "Euklidesowa: 5.916\nManhattan: 9.000\n",
  "kompendium": [
   "normy-i-odleglosci",
   "pojecie-odleglosc"
  ],
  "wykres": false,
  "sytuacja": "<p>Każdego klienta sklepu opisują trzy liczby: wiek, liczba zakupów i średni koszyk (w setkach zł). Algorytm rekomendacji uznaje klientów za podobnych, gdy ich wektory leżą blisko siebie.</p><p>Jaka jest odległość między dwoma klientami w linii prostej (euklidesowa), a jaka „po kratkach”, czyli suma różnic bez znaku (manhattańska)?</p>",
  "dane": "wektory <code>k1</code> i <code>k2</code> w kodzie startowym.",
  "odpowiedz": "odległość euklidesowa i manhattańska (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Odległość euklidesowa to 5.916, a manhattańska 9.000 — „po kratkach” zawsze wychodzi co najmniej tyle, co w linii prostej; najwięcej różni klientów wiek.",
  "stopnie": {
   "1": "import numpy as np\nk1 = np.array([34, 12, 2.5])\nk2 = np.array([29, 15, 1.5])\n\n",
   "2": "import numpy as np\nk1 = np.array([34, 12, 2.5])\nk2 = np.array([29, 15, 1.5])\n\n# TODO: różnica wektorów\nd = ___\n\n# TODO: odległość euklidesowa = norma L2 różnicy (3 miejsca)\n# TODO: odległość manhattańska = suma wartości bezwzględnych różnicy (3 miejsca)\n",
   "3": "import numpy as np\nk1 = np.array([34, 12, 2.5])\nk2 = np.array([29, 15, 1.5])\n\nd = k1 ___ k2\nprint(f\"Euklidesowa: {np.linalg.___(d):.3f}\")\nprint(f\"Manhattan: {np.abs(___).sum():.3f}\")\n",
   "4": "import numpy as np\nk1 = np.array([34, 12, 2.5])\nk2 = np.array([29, 15, 1.5])\n\nd = k1 - k2\n# długość wektora różnic = odległość w linii prostej\nprint(f\"Euklidesowa: {np.linalg.norm(___):.3f}\")\n# suma różnic bez znaku = odległość „po kratkach”\nprint(f\"Manhattan: {np.___(d).sum():.3f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-algebra-08",
  "temat": "algebra",
  "title": "Czy dwa teksty są o tym samym?",
  "difficulty": "medium",
  "html": "<p>Wyszukiwarka porównuje teksty, licząc, ile razy pada w nich słowo „dane”, „model” i „kawa”. Krótka notatka i długi artykuł mogą być o tym samym, choć liczby w drugim są większe — liczy się <b>kierunek</b> wektora, nie długość. Mierzy to podobieństwo cosinusowe: 1 = ten sam kierunek, 0 = nic wspólnego.</p><p>Jak podobne są te dwa teksty?</p><p><b>Dane:</b> wektory <code>t1</code> i <code>t2</code> (liczby słów) w kodzie startowym.</p><p><b>Odpowiedz:</b> podobieństwo cosinusowe (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nt1 = np.array([3, 2, 0])\nt2 = np.array([6, 5, 1])\n\n# TODO: iloczyn skalarny podzielony przez iloczyn długości obu wektorów\n#   wzór: cos = (a · b) / (‖a‖ · ‖b‖)\ncos = ___\n\nprint(f\"{cos:.3f}\")\n",
  "solution": "import numpy as np\nt1 = np.array([3, 2, 0])\nt2 = np.array([6, 5, 1])\n\ncos = (t1 @ t2) / (np.linalg.norm(t1) * np.linalg.norm(t2))\nprint(f\"{cos:.3f}\")\n",
  "wynik": "0.986\n",
  "kompendium": [
   "macierze-i-iloczyny",
   "pojecie-odleglosc"
  ],
  "wykres": false,
  "sytuacja": "<p>Wyszukiwarka porównuje teksty, licząc, ile razy pada w nich słowo „dane”, „model” i „kawa”. Krótka notatka i długi artykuł mogą być o tym samym, choć liczby w drugim są większe — liczy się <b>kierunek</b> wektora, nie długość. Mierzy to podobieństwo cosinusowe: 1 = ten sam kierunek, 0 = nic wspólnego.</p><p>Jak podobne są te dwa teksty?</p>",
  "dane": "wektory <code>t1</code> i <code>t2</code> (liczby słów) w kodzie startowym.",
  "odpowiedz": "podobieństwo cosinusowe (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Podobieństwo wynosi 0.986 — prawie 1, więc oba teksty są o tym samym, mimo że drugi jest dłuższy.",
  "stopnie": {
   "1": "import numpy as np\nt1 = np.array([3, 2, 0])\nt2 = np.array([6, 5, 1])\n\n",
   "2": "import numpy as np\nt1 = np.array([3, 2, 0])\nt2 = np.array([6, 5, 1])\n\n# TODO: iloczyn skalarny podzielony przez iloczyn długości obu wektorów\n#   wzór: cos = (a · b) / (‖a‖ · ‖b‖)\ncos = ___\n\nprint(f\"{cos:.3f}\")\n",
   "3": "import numpy as np\nt1 = np.array([3, 2, 0])\nt2 = np.array([6, 5, 1])\n\ncos = (t1 ___ t2) / (np.linalg.norm(___) * np.linalg.norm(t2))\nprint(f\"{cos:.3f}\")\n",
   "4": "import numpy as np\nt1 = np.array([3, 2, 0])\nt2 = np.array([6, 5, 1])\n\n# licznik: iloczyn skalarny (@); mianownik: długość t1 razy długość t2\ncos = (t1 @ t2) / (np.linalg.___(t1) * np.linalg.norm(___))\nprint(f\"{cos:.3f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-algebra-09",
  "temat": "algebra",
  "title": "Rodzina norm: co się dzieje, gdy p rośnie?",
  "difficulty": "hard",
  "html": "<p>Normy L1 i L2 to dwaj członkowie jednej rodziny Lp. Im większe p, tym bardziej norma „słucha” największej liczby w wektorze. Chcesz to zobaczyć na własne oczy: napisz własną funkcję normy Lp i porównaj ją z gotową z NumPy dla p = 1, 2, 3 i 10.</p><p>Do jakiej liczby zbliża się norma przy dużym p?</p><p><b>Dane:</b> wektor <code>x</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> dla każdego p: p, wynik Twojej funkcji i wynik NumPy (4 miejsca) oraz norma L∞ + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nx = np.array([1, -2, 4, -1])\n\n# TODO: funkcja normy Lp — wzór: (|x₁|ᵖ + |x₂|ᵖ + …) do potęgi 1/p\ndef norma_p(x, p):\n    return ___\n\n# TODO: dla p = 1, 2, 3, 10 wypisz p, swój wynik i np.linalg.norm(x, p) (4 miejsca); na koniec L∞\n",
  "solution": "import numpy as np\nx = np.array([1, -2, 4, -1])\n\ndef norma_p(x, p):\n    return (np.abs(x) ** p).sum() ** (1 / p)\n\nfor p in [1, 2, 3, 10]:\n    print(p, f\"{norma_p(x, p):.4f}\", f\"{np.linalg.norm(x, p):.4f}\")\nprint(\"inf\", np.linalg.norm(x, np.inf))\n",
  "wynik": "1 8.0000 8.0000\n2 4.6904 4.6904\n3 4.1983 4.1983\n10 4.0004 4.0004\ninf 4.0\n",
  "kompendium": [
   "normy-i-odleglosci",
   "pojecie-odleglosc"
  ],
  "wykres": false,
  "sytuacja": "<p>Normy L1 i L2 to dwaj członkowie jednej rodziny Lp. Im większe p, tym bardziej norma „słucha” największej liczby w wektorze. Chcesz to zobaczyć na własne oczy: napisz własną funkcję normy Lp i porównaj ją z gotową z NumPy dla p = 1, 2, 3 i 10.</p><p>Do jakiej liczby zbliża się norma przy dużym p?</p>",
  "dane": "wektor <code>x</code> w kodzie startowym.",
  "odpowiedz": "dla każdego p: p, wynik Twojej funkcji i wynik NumPy (4 miejsca) oraz norma L∞ + jedno zdanie wniosku.",
  "wniosek": "Moja funkcja daje to samo co NumPy; przy p = 10 norma to już 4.0004 — prawie dokładnie największa wartość bezwzględna, czyli L∞ = 4.0.",
  "stopnie": {
   "1": "import numpy as np\nx = np.array([1, -2, 4, -1])\n\n",
   "2": "import numpy as np\nx = np.array([1, -2, 4, -1])\n\n# TODO: funkcja normy Lp — wzór: (|x₁|ᵖ + |x₂|ᵖ + …) do potęgi 1/p\ndef norma_p(x, p):\n    return ___\n\n# TODO: dla p = 1, 2, 3, 10 wypisz p, swój wynik i np.linalg.norm(x, p) (4 miejsca); na koniec L∞\n",
   "3": "import numpy as np\nx = np.array([1, -2, 4, -1])\n\ndef norma_p(x, p):\n    return (np.abs(x) ** ___).sum() ** (___)\n\nfor p in [1, 2, 3, 10]:\n    print(p, f\"{norma_p(x, p):.4f}\", f\"{np.linalg.norm(___, p):.4f}\")\nprint(\"inf\", np.linalg.norm(x, ___))\n",
   "4": "import numpy as np\nx = np.array([1, -2, 4, -1])\n\ndef norma_p(x, p):\n    # wartości bez znaku → do potęgi p → suma → do potęgi 1/p\n    return (np.abs(x) ** p).sum() ** (1 / ___)\n\nfor p in [1, 2, 3, ___]:\n    print(p, f\"{norma_p(x, p):.4f}\", f\"{np.linalg.norm(x, p):.4f}\")\nprint(\"inf\", np.linalg.norm(x, np.___))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-algebra-10",
  "temat": "algebra",
  "title": "Ile kosztuje kawa, a ile ciastko?",
  "difficulty": "hard",
  "html": "<p>Znalazłeś dwa stare paragony z kawiarni: 2 kawy i 1 ciastko kosztowały 31 zł, a 1 kawa i 3 ciastka — 33 zł. Ceny nie są nigdzie zapisane. To układ dwóch równań: macierz ilości razy wektor cen = wektor rachunków.</p><p>Ile kosztuje kawa, a ile ciastko? Sprawdź, czy ceny naprawdę dają te rachunki.</p><p><b>Dane:</b> macierz <code>A</code> (ilości) i wektor <code>b</code> (rachunki) w kodzie startowym.</p><p><b>Odpowiedz:</b> cena kawy i ciastka (2 miejsca) oraz wynik sprawdzenia (True / False) + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nA = np.array([[2, 1], [1, 3]])\nb = np.array([31, 33])\n\n# TODO: rozwiąż układ A · x = b (x = ceny)\nx = ___\n\n# TODO: wypisz ceny (2 miejsca) i sprawdź, czy A @ x daje b\n",
  "solution": "import numpy as np\nA = np.array([[2, 1], [1, 3]])\nb = np.array([31, 33])\n\nx = np.linalg.solve(A, b)\nprint(f\"kawa: {x[0]:.2f} zł, ciastko: {x[1]:.2f} zł\")\nprint(np.allclose(A @ x, b))\n",
  "wynik": "kawa: 12.00 zł, ciastko: 7.00 zł\nTrue\n",
  "kompendium": [
   "kowariancja-i-dekompozycje"
  ],
  "wykres": false,
  "sytuacja": "<p>Znalazłeś dwa stare paragony z kawiarni: 2 kawy i 1 ciastko kosztowały 31 zł, a 1 kawa i 3 ciastka — 33 zł. Ceny nie są nigdzie zapisane. To układ dwóch równań: macierz ilości razy wektor cen = wektor rachunków.</p><p>Ile kosztuje kawa, a ile ciastko? Sprawdź, czy ceny naprawdę dają te rachunki.</p>",
  "dane": "macierz <code>A</code> (ilości) i wektor <code>b</code> (rachunki) w kodzie startowym.",
  "odpowiedz": "cena kawy i ciastka (2 miejsca) oraz wynik sprawdzenia (True / False) + jedno zdanie wniosku.",
  "wniosek": "Kawa kosztuje 12.00 zł, a ciastko 7.00 zł; sprawdzenie daje True — te ceny odtwarzają oba paragony.",
  "stopnie": {
   "1": "import numpy as np\nA = np.array([[2, 1], [1, 3]])\nb = np.array([31, 33])\n\n",
   "2": "import numpy as np\nA = np.array([[2, 1], [1, 3]])\nb = np.array([31, 33])\n\n# TODO: rozwiąż układ A · x = b (x = ceny)\nx = ___\n\n# TODO: wypisz ceny (2 miejsca) i sprawdź, czy A @ x daje b\n",
   "3": "import numpy as np\nA = np.array([[2, 1], [1, 3]])\nb = np.array([31, 33])\n\nx = np.linalg.___(A, b)\nprint(f\"kawa: {x[___]:.2f} zł, ciastko: {x[___]:.2f} zł\")\nprint(np.allclose(A @ ___, b))\n",
   "4": "import numpy as np\nA = np.array([[2, 1], [1, 3]])\nb = np.array([31, 33])\n\n# solve(A, b) znajduje x, dla którego A @ x = b\nx = np.linalg.solve(___, b)\nprint(f\"kawa: {x[0]:.2f} zł, ciastko: {x[1]:.2f} zł\")\n# allclose = czy dwie tablice są równe (z dokładnością do drobnych błędów zaokrągleń)\nprint(np.___(A @ x, b))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-algebra-11",
  "temat": "algebra",
  "title": "Działanie, które da się cofnąć",
  "difficulty": "hard",
  "html": "<p>Macierz „przekształca” wektory, a macierz odwrotna cofa to przekształcenie — tak jak dzielenie cofa mnożenie. Odwrotność istnieje tylko wtedy, gdy wyznacznik macierzy nie jest zerem. Macierz razy jej odwrotność daje macierz jednostkową (odpowiednik liczby 1).</p><p>Czy ta macierz ma odwrotność? Jak ona wygląda i czy iloczyn naprawdę daje macierz jednostkową?</p><p><b>Dane:</b> macierz <code>M</code> 2 × 2 w kodzie startowym.</p><p><b>Odpowiedz:</b> wyznacznik (2 miejsca), odwrotność (2 miejsca) i sprawdzenie M · odwrotność = jednostkowa (True / False) + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nM = np.array([[4, 7], [2, 6]])\n\n# TODO: wyznacznik (2 miejsca)\nprint(f\"{___:.2f}\")\n\n# TODO: odwrotność M (wypisz zaokrągloną do 2 miejsc)\n# TODO: czy M @ odwrotność (zaokrąglone do 10 miejsc) to macierz jednostkowa np.eye(2)?\n",
  "solution": "import numpy as np\nM = np.array([[4, 7], [2, 6]])\n\nprint(f\"{np.linalg.det(M):.2f}\")\ninv = np.linalg.inv(M)\nprint(np.round(inv, 2))\nprint(np.array_equal(np.round(M @ inv, 10), np.eye(2)))\n",
  "wynik": "10.00\n[[ 0.6 -0.7]\n [-0.2  0.4]]\nTrue\n",
  "kompendium": [
   "kowariancja-i-dekompozycje",
   "pojecie-macierz"
  ],
  "wykres": false,
  "sytuacja": "<p>Macierz „przekształca” wektory, a macierz odwrotna cofa to przekształcenie — tak jak dzielenie cofa mnożenie. Odwrotność istnieje tylko wtedy, gdy wyznacznik macierzy nie jest zerem. Macierz razy jej odwrotność daje macierz jednostkową (odpowiednik liczby 1).</p><p>Czy ta macierz ma odwrotność? Jak ona wygląda i czy iloczyn naprawdę daje macierz jednostkową?</p>",
  "dane": "macierz <code>M</code> 2 × 2 w kodzie startowym.",
  "odpowiedz": "wyznacznik (2 miejsca), odwrotność (2 miejsca) i sprawdzenie M · odwrotność = jednostkowa (True / False) + jedno zdanie wniosku.",
  "wniosek": "Wyznacznik to 10.00 (nie zero), więc odwrotność istnieje; M razy odwrotność daje macierz jednostkową — sprawdzenie zwraca True.",
  "stopnie": {
   "1": "import numpy as np\nM = np.array([[4, 7], [2, 6]])\n\n",
   "2": "import numpy as np\nM = np.array([[4, 7], [2, 6]])\n\n# TODO: wyznacznik (2 miejsca)\nprint(f\"{___:.2f}\")\n\n# TODO: odwrotność M (wypisz zaokrągloną do 2 miejsc)\n# TODO: czy M @ odwrotność (zaokrąglone do 10 miejsc) to macierz jednostkowa np.eye(2)?\n",
   "3": "import numpy as np\nM = np.array([[4, 7], [2, 6]])\n\nprint(f\"{np.linalg.___(M):.2f}\")\ninv = np.linalg.___(M)\nprint(np.round(inv, 2))\nprint(np.array_equal(np.round(M @ ___, 10), np.eye(___)))\n",
   "4": "import numpy as np\nM = np.array([[4, 7], [2, 6]])\n\n# det = wyznacznik; gdy 0 — odwrotności nie ma\nprint(f\"{np.linalg.det(M):.2f}\")\n# inv = macierz odwrotna\ninv = np.linalg.___(M)\nprint(np.round(inv, 2))\n# eye(2) = macierz jednostkowa 2 × 2; round usuwa drobne błędy zaokrągleń\nprint(np.array_equal(np.round(M @ inv, 10), np.___(2)))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-algebra-12",
  "temat": "algebra",
  "title": "Cena mieszkania z prostej — samą algebrą",
  "difficulty": "hard",
  "html": "<p>Masz metraż i cenę 5 mieszkań. Chcesz dopasować prostą „cena = wyraz wolny + nachylenie × metraż” — tak robi regresja liniowa. Pod spodem to algebra: jedno równanie macierzowe daje oba współczynniki naraz.</p><p>Ile wynoszą współczynniki? Sprawdź je gotową funkcją i przewidź cenę mieszkania 50 m².</p><p><b>Dane:</b> wektory <code>x</code> (metraż, m²) i <code>y</code> (cena, tys. zł) w kodzie startowym.</p><p><b>Odpowiedz:</b> wyraz wolny i nachylenie (2 miejsca) dwoma sposobami oraz prognoza dla 50 m² (1 miejsce) + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\nx = np.array([30, 45, 52, 60, 75])\ny = np.array([300, 410, 480, 540, 690])\n\n# TODO: macierz X: kolumna jedynek + kolumna metrażu\nX = ___\n\n# TODO: rozwiąż równanie (Xᵀ·X) · w = Xᵀ·y → w = [wyraz wolny, nachylenie]\n# TODO: wypisz oba współczynniki (2 miejsca) i porównaj z np.polyfit(x, y, 1)\n# TODO: prognoza dla 50 m² (1 miejsce)\n",
  "solution": "import numpy as np\nx = np.array([30, 45, 52, 60, 75])\ny = np.array([300, 410, 480, 540, 690])\n\nX = np.column_stack([np.ones(len(x)), x])\nw = np.linalg.solve(X.T @ X, X.T @ y)\nprint(f\"wyraz wolny: {w[0]:.2f}, nachylenie: {w[1]:.2f}\")\nnach, wolny = np.polyfit(x, y, 1)\nprint(f\"polyfit:     {wolny:.2f}, {nach:.2f}\")\nprint(f\"50 m²: {w[0] + w[1] * 50:.1f} tys. zł\")\n",
  "wynik": "wyraz wolny: 29.85, nachylenie: 8.67\npolyfit:     29.85, 8.67\n50 m²: 463.2 tys. zł\n",
  "kompendium": [
   "kowariancja-i-dekompozycje",
   "pojecie-regresja"
  ],
  "wykres": false,
  "sytuacja": "<p>Masz metraż i cenę 5 mieszkań. Chcesz dopasować prostą „cena = wyraz wolny + nachylenie × metraż” — tak robi regresja liniowa. Pod spodem to algebra: jedno równanie macierzowe daje oba współczynniki naraz.</p><p>Ile wynoszą współczynniki? Sprawdź je gotową funkcją i przewidź cenę mieszkania 50 m².</p>",
  "dane": "wektory <code>x</code> (metraż, m²) i <code>y</code> (cena, tys. zł) w kodzie startowym.",
  "odpowiedz": "wyraz wolny i nachylenie (2 miejsca) dwoma sposobami oraz prognoza dla 50 m² (1 miejsce) + jedno zdanie wniosku.",
  "wniosek": "Każdy dodatkowy metr podnosi cenę o ok. 8.67 tys. zł (wyraz wolny 29.85); obie metody dają to samo, a mieszkanie 50 m² powinno kosztować ok. 463.2 tys. zł.",
  "stopnie": {
   "1": "import numpy as np\nx = np.array([30, 45, 52, 60, 75])\ny = np.array([300, 410, 480, 540, 690])\n\n",
   "2": "import numpy as np\nx = np.array([30, 45, 52, 60, 75])\ny = np.array([300, 410, 480, 540, 690])\n\n# TODO: macierz X: kolumna jedynek + kolumna metrażu\nX = ___\n\n# TODO: rozwiąż równanie (Xᵀ·X) · w = Xᵀ·y → w = [wyraz wolny, nachylenie]\n# TODO: wypisz oba współczynniki (2 miejsca) i porównaj z np.polyfit(x, y, 1)\n# TODO: prognoza dla 50 m² (1 miejsce)\n",
   "3": "import numpy as np\nx = np.array([30, 45, 52, 60, 75])\ny = np.array([300, 410, 480, 540, 690])\n\nX = np.column_stack([np.ones(len(x)), ___])\nw = np.linalg.solve(X.T @ X, X.T @ ___)\nprint(f\"wyraz wolny: {w[0]:.2f}, nachylenie: {w[1]:.2f}\")\nnach, wolny = np.polyfit(x, y, ___)\nprint(f\"polyfit:     {wolny:.2f}, {nach:.2f}\")\nprint(f\"50 m²: {w[0] + w[1] * ___:.1f} tys. zł\")\n",
   "4": "import numpy as np\nx = np.array([30, 45, 52, 60, 75])\ny = np.array([300, 410, 480, 540, 690])\n\n# column_stack sklada kolumny obok siebie; jedynki „niosą” wyraz wolny\nX = np.column_stack([np.ones(len(x)), x])\n# .T = transpozycja; solve rozwiązuje układ równań\nw = np.linalg.solve(X.___ @ X, X.T @ y)\nprint(f\"wyraz wolny: {w[0]:.2f}, nachylenie: {w[1]:.2f}\")\n# polyfit(x, y, 1) = prosta (stopień 1); zwraca najpierw nachylenie, potem wyraz wolny\nnach, wolny = np.___(x, y, 1)\nprint(f\"polyfit:     {wolny:.2f}, {nach:.2f}\")\n# cena = wyraz wolny + nachylenie × metraż\nprint(f\"50 m²: {w[0] + w[___] * 50:.1f} tys. zł\")\n"
  }
 }
]);
