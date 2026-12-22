// PULA ZADAŃ (tryb „Bez AI” generatora w Pracowni) — temat: Funkcje (def, return, lambda).
// AUTOGENEROWANE ze specyfikacji; „Ma wyjść” = prawdziwy wydruk rozwiązania wzorcowego. Każde zadanie samodzielne.
window.PULA_ZADAN = (window.PULA_ZADAN || []).concat([
 {
  "type": "exercise",
  "id": "pz-funkcje-01",
  "temat": "funkcje",
  "title": "Powitanie w aplikacji",
  "difficulty": "easy",
  "html": "<p>Robisz prostą aplikację: po zalogowaniu ma się pokazać powitanie z imieniem użytkownika, np. „Cześć, Ola!”. Ten sam kawałek kodu ma działać dla każdego imienia, bez kopiowania linijek.</p><p>Co zobaczą Ola i Tomek?</p><p><b>Dane:</b> brak — imiona „Ola” i „Tomek” podajesz przy wywołaniu.</p><p><b>Odpowiedz:</b> dwa powitania, każde w osobnej linijce + jedno zdanie wniosku.</p>",
  "starter": "# TODO: funkcja powitanie(imie), która ZWRACA napis „Cześć, <imię>!”\ndef powitanie(imie):\n    ___\n\n# TODO: wywołaj ją dla \"Ola\" i \"Tomek\" i wypisz wyniki\n",
  "solution": "def powitanie(imie):\n    # imie to parametr — „miejsce” na wartość podaną przy wywołaniu\n    return \"Cześć, \" + imie + \"!\"\n\nprint(powitanie(\"Ola\"))\nprint(powitanie(\"Tomek\"))\n",
  "wynik": "Cześć, Ola!\nCześć, Tomek!\n",
  "kompendium": [
   "definiowanie-funkcji-i-parametry-domyslne"
  ],
  "wykres": false,
  "sytuacja": "<p>Robisz prostą aplikację: po zalogowaniu ma się pokazać powitanie z imieniem użytkownika, np. „Cześć, Ola!”. Ten sam kawałek kodu ma działać dla każdego imienia, bez kopiowania linijek.</p><p>Co zobaczą Ola i Tomek?</p>",
  "dane": "brak — imiona „Ola” i „Tomek” podajesz przy wywołaniu.",
  "odpowiedz": "dwa powitania, każde w osobnej linijce + jedno zdanie wniosku.",
  "wniosek": "Jedna funkcja obsłużyła oba imiona: „Cześć, Ola!” i „Cześć, Tomek!” — dla kolejnej osoby wystarczy ją znowu wywołać.",
  "stopnie": {
   "1": "",
   "2": "# TODO: funkcja powitanie(imie), która ZWRACA napis „Cześć, <imię>!”\ndef powitanie(imie):\n    ___\n\n# TODO: wywołaj ją dla \"Ola\" i \"Tomek\" i wypisz wyniki\n",
   "3": "def powitanie(imie):\n    return \"Cześć, \" + ___ + \"!\"\n\nprint(powitanie(___))\nprint(___)\n",
   "4": "def powitanie(imie):\n    # return oddaje wynik tam, skąd funkcję wywołano\n    ___ \"Cześć, \" + imie + \"!\"\n\n# wywołanie: nazwa funkcji i wartość w nawiasie\nprint(powitanie(\"___\"))\nprint(powitanie(\"Tomek\"))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-funkcje-02",
  "temat": "funkcje",
  "title": "Ile paneli na podłogę?",
  "difficulty": "easy",
  "html": "<p>Remontujesz dwa pokoje i kupujesz panele. Pierwszy pokój ma <b>4 × 3,5 m</b>, drugi <b>5,2 × 4 m</b>. W sklepie pytają o łączną powierzchnię.</p><p>Ile metrów kwadratowych paneli potrzebujesz?</p><p><b>Dane:</b> brak — wymiary pokoi podajesz przy wywołaniu funkcji.</p><p><b>Odpowiedz:</b> pole każdego pokoju i suma, z 1 miejscem po przecinku + jedno zdanie wniosku.</p>",
  "starter": "# TODO: funkcja pole(a, b), która zwraca pole prostokąta\ndef pole(a, b):\n    ___\n\n# TODO: policz pole obu pokoi i wypisz je oraz sumę (1 miejsce po przecinku)\n",
  "solution": "def pole(a, b):\n    return a * b\n\np1 = pole(4, 3.5)\np2 = pole(5.2, 4)\nprint(f\"Pokój 1: {p1:.1f} m²\")\nprint(f\"Pokój 2: {p2:.1f} m²\")\nprint(f\"Razem: {p1 + p2:.1f} m²\")\n",
  "wynik": "Pokój 1: 14.0 m²\nPokój 2: 20.8 m²\nRazem: 34.8 m²\n",
  "kompendium": [
   "definiowanie-funkcji-i-parametry-domyslne"
  ],
  "wykres": false,
  "sytuacja": "<p>Remontujesz dwa pokoje i kupujesz panele. Pierwszy pokój ma <b>4 × 3,5 m</b>, drugi <b>5,2 × 4 m</b>. W sklepie pytają o łączną powierzchnię.</p><p>Ile metrów kwadratowych paneli potrzebujesz?</p>",
  "dane": "brak — wymiary pokoi podajesz przy wywołaniu funkcji.",
  "odpowiedz": "pole każdego pokoju i suma, z 1 miejscem po przecinku + jedno zdanie wniosku.",
  "wniosek": "Pokoje mają 14.0 i 20.8 m², razem 34.8 m² — tyle paneli (plus zapas na docinki) trzeba kupić.",
  "stopnie": {
   "1": "",
   "2": "# TODO: funkcja pole(a, b), która zwraca pole prostokąta\ndef pole(a, b):\n    ___\n\n# TODO: policz pole obu pokoi i wypisz je oraz sumę (1 miejsce po przecinku)\n",
   "3": "def pole(a, b):\n    return ___\n\np1 = pole(4, 3.5)\np2 = pole(___, ___)\nprint(f\"Pokój 1: {p1:.1f} m²\")\nprint(f\"Pokój 2: {p2:.1f} m²\")\nprint(f\"Razem: {___:.1f} m²\")\n",
   "4": "def pole(a, b):\n    # pole prostokąta = bok razy bok\n    return a ___ b\n\np1 = pole(4, ___)\np2 = pole(5.2, 4)\nprint(f\"Pokój 1: {p1:.1f} m²\")\nprint(f\"Pokój 2: {___:.1f} m²\")\nprint(f\"Razem: {p1 + p2:.1f} m²\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-funkcje-03",
  "temat": "funkcje",
  "title": "Dlaczego wyszło None?",
  "difficulty": "easy",
  "html": "<p>Kolega napisał funkcję, która podwaja liczbę — na ekranie widzi poprawne 42. Ale gdy chce do wyniku dodać 1, program się sypie, a zmienna z wynikiem zawiera dziwne <code>None</code>.</p><p>Pokaż mu różnicę między funkcją, która tylko <b>wypisuje</b>, a taką, która <b>zwraca</b> wynik.</p><p><b>Dane:</b> brak — obie funkcje wywołujesz dla liczby 21.</p><p><b>Odpowiedz:</b> wydruk ze środka pierwszej funkcji, wartości <code>a</code> i <code>b</code> oraz <code>b + 1</code> + jedno zdanie wniosku.</p>",
  "starter": "# TODO: funkcja, która tylko WYPISUJE x * 2\ndef podwoj_print(x):\n    ___\n\n# TODO: funkcja, która ZWRACA x * 2\ndef podwoj(x):\n    ___\n\n# TODO: a = podwoj_print(21), b = podwoj(21); wypisz a, b i b + 1\n",
  "solution": "def podwoj_print(x):\n    print(\"w środku:\", x * 2)   # tylko wydruk na ekran\n\ndef podwoj(x):\n    return x * 2                # wynik wraca do miejsca wywołania\n\na = podwoj_print(21)\nb = podwoj(21)\nprint(\"a =\", a)\nprint(\"b =\", b)\nprint(b + 1)\n",
  "wynik": "w środku: 42\na = None\nb = 42\n43\n",
  "kompendium": [
   "definiowanie-funkcji-i-parametry-domyslne"
  ],
  "wykres": false,
  "sytuacja": "<p>Kolega napisał funkcję, która podwaja liczbę — na ekranie widzi poprawne 42. Ale gdy chce do wyniku dodać 1, program się sypie, a zmienna z wynikiem zawiera dziwne <code>None</code>.</p><p>Pokaż mu różnicę między funkcją, która tylko <b>wypisuje</b>, a taką, która <b>zwraca</b> wynik.</p>",
  "dane": "brak — obie funkcje wywołujesz dla liczby 21.",
  "odpowiedz": "wydruk ze środka pierwszej funkcji, wartości <code>a</code> i <code>b</code> oraz <code>b + 1</code> + jedno zdanie wniosku.",
  "wniosek": "Funkcja bez return tylko pokazuje 42 na ekranie, a oddaje None; funkcja z return oddaje 42, więc b + 1 daje 43.",
  "stopnie": {
   "1": "",
   "2": "# TODO: funkcja, która tylko WYPISUJE x * 2\ndef podwoj_print(x):\n    ___\n\n# TODO: funkcja, która ZWRACA x * 2\ndef podwoj(x):\n    ___\n\n# TODO: a = podwoj_print(21), b = podwoj(21); wypisz a, b i b + 1\n",
   "3": "def podwoj_print(x):\n    print(\"w środku:\", x * 2)\n\ndef podwoj(x):\n    return ___\n\na = podwoj_print(21)\nb = podwoj(21)\nprint(\"a =\", ___)\nprint(\"b =\", b)\nprint(___)\n",
   "4": "def podwoj_print(x):\n    # print tylko pokazuje na ekranie\n    ___(\"w środku:\", x * 2)\n\ndef podwoj(x):\n    # return oddaje wynik do miejsca wywołania\n    ___ x * 2\n\na = podwoj_print(21)\nb = podwoj(___)\nprint(\"a =\", a)\nprint(\"b =\", b)\nprint(b + ___)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-funkcje-04",
  "temat": "funkcje",
  "title": "Rabat zwykły i świąteczny",
  "difficulty": "easy",
  "html": "<p>W sklepie z grami zwykle obowiązuje <b>10% rabatu</b> dla stałych klientów, ale w święta rabat rośnie do <b>25%</b>. Kasjer chce jedną funkcję, w której rabat podaje tylko wtedy, gdy jest inny niż zwykle.</p><p>Ile zapłaci stały klient za grę za <b>80 zł</b> w zwykły dzień, a ile w święta?</p><p><b>Dane:</b> brak — cenę i (czasem) rabat podajesz przy wywołaniu.</p><p><b>Odpowiedz:</b> dwie kwoty z groszami: zwykły rabat i świąteczny + jedno zdanie wniosku.</p>",
  "starter": "# TODO: funkcja cena_po_rabacie(cena, rabat=0.1) — rabat domyślnie 10% (jako ułamek)\ndef cena_po_rabacie(cena, rabat=0.1):\n    ___\n\n# TODO: wypisz cenę po zwykłym rabacie i po rabacie 25% (z groszami)\n",
  "solution": "def cena_po_rabacie(cena, rabat=0.1):\n    return cena * (1 - rabat)\n\nprint(f\"{cena_po_rabacie(80):.2f}\")             # rabat domyślny 10%\nprint(f\"{cena_po_rabacie(80, rabat=0.25):.2f}\")  # rabat podany jawnie\n",
  "wynik": "72.00\n60.00\n",
  "kompendium": [
   "definiowanie-funkcji-i-parametry-domyslne"
  ],
  "wykres": false,
  "sytuacja": "<p>W sklepie z grami zwykle obowiązuje <b>10% rabatu</b> dla stałych klientów, ale w święta rabat rośnie do <b>25%</b>. Kasjer chce jedną funkcję, w której rabat podaje tylko wtedy, gdy jest inny niż zwykle.</p><p>Ile zapłaci stały klient za grę za <b>80 zł</b> w zwykły dzień, a ile w święta?</p>",
  "dane": "brak — cenę i (czasem) rabat podajesz przy wywołaniu.",
  "odpowiedz": "dwie kwoty z groszami: zwykły rabat i świąteczny + jedno zdanie wniosku.",
  "wniosek": "W zwykły dzień gra kosztuje 72.00 zł, a w święta 60.00 zł — rabat podaję tylko wtedy, gdy jest inny niż 10%.",
  "stopnie": {
   "1": "",
   "2": "# TODO: funkcja cena_po_rabacie(cena, rabat=0.1) — rabat domyślnie 10% (jako ułamek)\ndef cena_po_rabacie(cena, rabat=0.1):\n    ___\n\n# TODO: wypisz cenę po zwykłym rabacie i po rabacie 25% (z groszami)\n",
   "3": "def cena_po_rabacie(cena, rabat=0.1):\n    return cena * (1 - ___)\n\nprint(f\"{cena_po_rabacie(80):.2f}\")\nprint(f\"{cena_po_rabacie(80, rabat=___):.2f}\")\n",
   "4": "# rabat=0.1 = wartość domyślna (gdy nie podasz rabatu)\ndef cena_po_rabacie(cena, rabat=___):\n    # cena pomniejszona o rabat: razy (1 − rabat)\n    return cena * (1 - rabat)\n\nprint(f\"{cena_po_rabacie(___):.2f}\")\n# rabat podany jawnie z nazwy\nprint(f\"{cena_po_rabacie(80, ___=0.25):.2f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-funkcje-05",
  "temat": "funkcje",
  "title": "Podsumowanie wyników w grze",
  "difficulty": "easy",
  "html": "<p>Grasz w grę logiczną i zapisujesz wyniki z pięciu ostatnich partii. Chcesz mieć jedną funkcję, która od razu poda najgorszy wynik, najlepszy i średnią — przyda się też za tydzień, dla nowych partii.</p><p><b>Dane:</b> lista <code>wyniki</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> minimum, maksimum i średnia (1 miejsce po przecinku) + jedno zdanie wniosku.</p>",
  "starter": "wyniki = [12, 7, 19, 4, 15]\n\n# TODO: funkcja podsumuj(lista), która zwraca naraz: minimum, maksimum i średnią\ndef podsumuj(lista):\n    ___\n\n# TODO: wywołaj ją, rozpakuj wynik do trzech zmiennych i wypisz\n",
  "solution": "wyniki = [12, 7, 19, 4, 15]\n\ndef podsumuj(lista):\n    return min(lista), max(lista), sum(lista) / len(lista)\n\nmn, mx, sr = podsumuj(wyniki)\nprint(\"Min:\", mn, \"Max:\", mx)\nprint(f\"Średnia: {sr:.1f}\")\n",
  "wynik": "Min: 4 Max: 19\nŚrednia: 11.4\n",
  "kompendium": [
   "definiowanie-funkcji-i-parametry-domyslne",
   "krotki-tuples-struktury-niezmienne"
  ],
  "wykres": false,
  "sytuacja": "<p>Grasz w grę logiczną i zapisujesz wyniki z pięciu ostatnich partii. Chcesz mieć jedną funkcję, która od razu poda najgorszy wynik, najlepszy i średnią — przyda się też za tydzień, dla nowych partii.</p>",
  "dane": "lista <code>wyniki</code> w kodzie startowym.",
  "odpowiedz": "minimum, maksimum i średnia (1 miejsce po przecinku) + jedno zdanie wniosku.",
  "wniosek": "Moje wyniki wahają się od 4 do 19 punktów, średnio 11.4 — jest nad czym pracować.",
  "stopnie": {
   "1": "wyniki = [12, 7, 19, 4, 15]\n\n",
   "2": "wyniki = [12, 7, 19, 4, 15]\n\n# TODO: funkcja podsumuj(lista), która zwraca naraz: minimum, maksimum i średnią\ndef podsumuj(lista):\n    ___\n\n# TODO: wywołaj ją, rozpakuj wynik do trzech zmiennych i wypisz\n",
   "3": "wyniki = [12, 7, 19, 4, 15]\n\ndef podsumuj(lista):\n    return min(lista), max(lista), ___\n\nmn, mx, sr = podsumuj(___)\nprint(\"Min:\", mn, \"Max:\", mx)\nprint(f\"Średnia: {sr:.1f}\")\n",
   "4": "wyniki = [12, 7, 19, 4, 15]\n\ndef podsumuj(lista):\n    # kilka wartości po przecinku = funkcja zwraca je razem\n    return ___(lista), max(lista), sum(lista) / len(lista)\n\n# trzy zmienne po lewej = trzy zwrócone wartości\nmn, mx, sr = podsumuj(wyniki)\nprint(\"Min:\", ___, \"Max:\", mx)\nprint(f\"Średnia: {sr:___}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-funkcje-06",
  "temat": "funkcje",
  "title": "Bilet ulgowy czy normalny?",
  "difficulty": "easy",
  "html": "<p>Na basenie bilet ulgowy przysługuje osobom <b>poniżej 18 lat</b>. Do kasy podchodzą kolejno osoby w wieku <b>15, 18 i 42</b> lat. Kasjerka chce funkcję, która dla wieku powie: „niepełnoletni” albo „dorosły”.</p><p>Kto dostanie bilet ulgowy?</p><p><b>Dane:</b> brak — wiek podajesz przy wywołaniu.</p><p><b>Odpowiedz:</b> trzy linijki: wiek i kategoria + jedno zdanie wniosku.</p>",
  "starter": "# TODO: funkcja kategoria_wieku(wiek): poniżej 18 → \"niepełnoletni\", w innym razie → \"dorosły\"\ndef kategoria_wieku(wiek):\n    ___\n\n# TODO: wypisz wiek i kategorię dla 15, 18 i 42\n",
  "solution": "def kategoria_wieku(wiek):\n    if wiek < 18:\n        return \"niepełnoletni\"\n    return \"dorosły\"\n\nfor w in [15, 18, 42]:\n    print(w, kategoria_wieku(w))\n",
  "wynik": "15 niepełnoletni\n18 dorosły\n42 dorosły\n",
  "kompendium": [
   "definiowanie-funkcji-i-parametry-domyslne",
   "instrukcje-warunkowe-if-elif-else"
  ],
  "wykres": false,
  "sytuacja": "<p>Na basenie bilet ulgowy przysługuje osobom <b>poniżej 18 lat</b>. Do kasy podchodzą kolejno osoby w wieku <b>15, 18 i 42</b> lat. Kasjerka chce funkcję, która dla wieku powie: „niepełnoletni” albo „dorosły”.</p><p>Kto dostanie bilet ulgowy?</p>",
  "dane": "brak — wiek podajesz przy wywołaniu.",
  "odpowiedz": "trzy linijki: wiek i kategoria + jedno zdanie wniosku.",
  "wniosek": "Ulgowy bilet dostanie tylko osoba w wieku 15 lat; osoba z 18 latami jest już dorosła i płaci normalnie.",
  "stopnie": {
   "1": "",
   "2": "# TODO: funkcja kategoria_wieku(wiek): poniżej 18 → \"niepełnoletni\", w innym razie → \"dorosły\"\ndef kategoria_wieku(wiek):\n    ___\n\n# TODO: wypisz wiek i kategorię dla 15, 18 i 42\n",
   "3": "def kategoria_wieku(wiek):\n    if wiek < ___:\n        return \"niepełnoletni\"\n    return ___\n\nfor w in [15, 18, 42]:\n    print(w, ___)\n",
   "4": "def kategoria_wieku(wiek):\n    # return kończy funkcję — dalsze linijki się nie wykonają\n    if wiek < 18:\n        ___ \"niepełnoletni\"\n    return \"dorosły\"\n\nfor w in [15, 18, ___]:\n    print(w, kategoria_wieku(___))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-funkcje-07",
  "temat": "funkcje",
  "title": "Ekran telewizora w centymetrach",
  "difficulty": "easy",
  "html": "<p>Wybierasz telewizor i laptop, ale sklepy podają przekątną w calach: <b>10, 15,6 i 27</b> cali. Ty myślisz w centymetrach (1 cal = 2,54 cm). Wystarczy krótka, jednolinijkowa funkcja do przeliczania.</p><p>Ile to centymetrów?</p><p><b>Dane:</b> brak — długości w calach podajesz przy wywołaniu.</p><p><b>Odpowiedz:</b> trzy linijki w stylu <code>10 cali = 25.4 cm</code> (1 miejsce po przecinku) + jedno zdanie wniosku.</p>",
  "starter": "# TODO: jednolinijkowa funkcja (lambda) zamieniająca cale na centymetry\ncal_na_cm = ___\n\n# TODO: wypisz przeliczenie dla 10, 15.6 i 27 cali\n",
  "solution": "cal_na_cm = lambda x: x * 2.54\nfor c in [10, 15.6, 27]:\n    print(f\"{c} cali = {cal_na_cm(c):.1f} cm\")\n",
  "wynik": "10 cali = 25.4 cm\n15.6 cali = 39.6 cm\n27 cali = 68.6 cm\n",
  "kompendium": [
   "funkcje-anonimowe-lambda-i-sortowanie"
  ],
  "wykres": false,
  "sytuacja": "<p>Wybierasz telewizor i laptop, ale sklepy podają przekątną w calach: <b>10, 15,6 i 27</b> cali. Ty myślisz w centymetrach (1 cal = 2,54 cm). Wystarczy krótka, jednolinijkowa funkcja do przeliczania.</p><p>Ile to centymetrów?</p>",
  "dane": "brak — długości w calach podajesz przy wywołaniu.",
  "odpowiedz": "trzy linijki w stylu <code>10 cali = 25.4 cm</code> (1 miejsce po przecinku) + jedno zdanie wniosku.",
  "wniosek": "Ekran 15.6 cala ma 39.6 cm przekątnej, a 27 cali to już 68.6 cm.",
  "stopnie": {
   "1": "",
   "2": "# TODO: jednolinijkowa funkcja (lambda) zamieniająca cale na centymetry\ncal_na_cm = ___\n\n# TODO: wypisz przeliczenie dla 10, 15.6 i 27 cali\n",
   "3": "cal_na_cm = lambda x: ___\nfor c in [10, 15.6, 27]:\n    print(f\"{c} cali = {___:.1f} cm\")\n",
   "4": "# lambda argument: wynik\ncal_na_cm = ___ x: x * 2.54\nfor c in [10, 15.6, ___]:\n    print(f\"{c} cali = {cal_na_cm(___):.1f} cm\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-funkcje-08",
  "temat": "funkcje",
  "title": "Co najtańsze, co najbardziej opłacalne?",
  "difficulty": "medium",
  "html": "<p>Prowadzisz mały sklep z akcesoriami komputerowymi. Przy każdym produkcie znasz cenę i liczbę sprzedanych sztuk. Szef zadaje dwa pytania: jak wyglądają produkty od najtańszego, i który przyniósł najwięcej pieniędzy (cena × sztuki)?</p><p><b>Dane:</b> lista krotek <code>produkty</code> (nazwa, cena, sprzedane sztuki) w kodzie startowym.</p><p><b>Odpowiedz:</b> nazwy od najtańszego, potem produkty od największego przychodu z kwotą + jedno zdanie wniosku dla szefa.</p>",
  "starter": "produkty = [(\"mysz\", 59, 120), (\"klawiatura\", 149, 45), (\"monitor\", 899, 12), (\"kabel\", 19, 300)]\n\n# TODO: posortuj po cenie (drugi element krotki) i wypisz same nazwy\npo_cenie = ___\n\n# TODO: posortuj po przychodzie (cena × sztuki) od największego i wypisz nazwę z przychodem\n",
  "solution": "produkty = [(\"mysz\", 59, 120), (\"klawiatura\", 149, 45), (\"monitor\", 899, 12), (\"kabel\", 19, 300)]\n\npo_cenie = sorted(produkty, key=lambda p: p[1])\nprint([p[0] for p in po_cenie])\npo_przychodzie = sorted(produkty, key=lambda p: p[1] * p[2], reverse=True)\nfor nazwa, cena, szt in po_przychodzie:\n    print(nazwa, cena * szt)\n",
  "wynik": "['kabel', 'mysz', 'klawiatura', 'monitor']\nmonitor 10788\nmysz 7080\nklawiatura 6705\nkabel 5700\n",
  "kompendium": [
   "funkcje-anonimowe-lambda-i-sortowanie"
  ],
  "wykres": false,
  "sytuacja": "<p>Prowadzisz mały sklep z akcesoriami komputerowymi. Przy każdym produkcie znasz cenę i liczbę sprzedanych sztuk. Szef zadaje dwa pytania: jak wyglądają produkty od najtańszego, i który przyniósł najwięcej pieniędzy (cena × sztuki)?</p>",
  "dane": "lista krotek <code>produkty</code> (nazwa, cena, sprzedane sztuki) w kodzie startowym.",
  "odpowiedz": "nazwy od najtańszego, potem produkty od największego przychodu z kwotą + jedno zdanie wniosku dla szefa.",
  "wniosek": "Najdroższy monitor sprzedał się najrzadziej, a i tak przyniósł najwięcej — 10788 zł; najtańszy kabel dał najmniej (5700 zł).",
  "stopnie": {
   "1": "produkty = [(\"mysz\", 59, 120), (\"klawiatura\", 149, 45), (\"monitor\", 899, 12), (\"kabel\", 19, 300)]\n\n",
   "2": "produkty = [(\"mysz\", 59, 120), (\"klawiatura\", 149, 45), (\"monitor\", 899, 12), (\"kabel\", 19, 300)]\n\n# TODO: posortuj po cenie (drugi element krotki) i wypisz same nazwy\npo_cenie = ___\n\n# TODO: posortuj po przychodzie (cena × sztuki) od największego i wypisz nazwę z przychodem\n",
   "3": "produkty = [(\"mysz\", 59, 120), (\"klawiatura\", 149, 45), (\"monitor\", 899, 12), (\"kabel\", 19, 300)]\n\npo_cenie = sorted(produkty, key=lambda p: ___)\nprint([p[0] for p in po_cenie])\npo_przychodzie = sorted(produkty, key=lambda p: ___, reverse=True)\nfor nazwa, cena, szt in po_przychodzie:\n    print(nazwa, ___)\n",
   "4": "produkty = [(\"mysz\", 59, 120), (\"klawiatura\", 149, 45), (\"monitor\", 899, 12), (\"kabel\", 19, 300)]\n\n# key=lambda p: p[1] — sortuj według ceny (pozycja 1 w krotce)\npo_cenie = sorted(produkty, key=lambda p: p[___])\n# p[0] = nazwa produktu\nprint([p[___] for p in po_cenie])\n# przychód = cena × sztuki; reverse=True = od największego\npo_przychodzie = sorted(produkty, key=lambda p: p[1] * p[___], reverse=True)\nfor nazwa, cena, szt in po_przychodzie:\n    print(nazwa, cena * ___)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-funkcje-09",
  "temat": "funkcje",
  "title": "Ocena spoza skali",
  "difficulty": "medium",
  "html": "<p>Do dziennika elektronicznego ktoś wpisał oceny <b>4, 7, 2,5 i 1</b>. W szkole obowiązuje skala od 1 do 6, a ocena od 2 w górę jest pozytywna. Siódemki w tej skali po prostu nie ma.</p><p>Jak opisać każdą z tych ocen, żeby program nie przepuścił błędnego wpisu?</p><p><b>Dane:</b> brak — oceny podajesz przy wywołaniu.</p><p><b>Odpowiedz:</b> każda ocena z opisem (pozytywna / negatywna / spoza skali) + jedno zdanie wniosku.</p>",
  "starter": "# TODO: funkcja opisz_ocene(o): spoza 1–6 → \"ocena spoza skali\",\n#   od 2 w górę → \"pozytywna\", w innym razie → \"negatywna\"\ndef opisz_ocene(o):\n    ___\n\n# TODO: wypisz opis dla 4, 7, 2.5 i 1\n",
  "solution": "def opisz_ocene(o):\n    if not 1 <= o <= 6:            # zapis „od 1 do 6” w jednym porównaniu\n        return \"ocena spoza skali\"\n    return \"pozytywna\" if o >= 2 else \"negatywna\"\n\nfor o in [4, 7, 2.5, 1]:\n    print(o, opisz_ocene(o))\n",
  "wynik": "4 pozytywna\n7 ocena spoza skali\n2.5 pozytywna\n1 negatywna\n",
  "kompendium": [
   "definiowanie-funkcji-i-parametry-domyslne"
  ],
  "wykres": false,
  "sytuacja": "<p>Do dziennika elektronicznego ktoś wpisał oceny <b>4, 7, 2,5 i 1</b>. W szkole obowiązuje skala od 1 do 6, a ocena od 2 w górę jest pozytywna. Siódemki w tej skali po prostu nie ma.</p><p>Jak opisać każdą z tych ocen, żeby program nie przepuścił błędnego wpisu?</p>",
  "dane": "brak — oceny podajesz przy wywołaniu.",
  "odpowiedz": "każda ocena z opisem (pozytywna / negatywna / spoza skali) + jedno zdanie wniosku.",
  "wniosek": "Ocena 7 jest spoza skali i trzeba ją poprawić w dzienniku; 4 i 2.5 są pozytywne, a 1 — negatywna.",
  "stopnie": {
   "1": "",
   "2": "# TODO: funkcja opisz_ocene(o): spoza 1–6 → \"ocena spoza skali\",\n#   od 2 w górę → \"pozytywna\", w innym razie → \"negatywna\"\ndef opisz_ocene(o):\n    ___\n\n# TODO: wypisz opis dla 4, 7, 2.5 i 1\n",
   "3": "def opisz_ocene(o):\n    if not 1 <= o <= ___:\n        return \"ocena spoza skali\"\n    return \"pozytywna\" if ___ else \"negatywna\"\n\nfor o in [4, 7, 2.5, 1]:\n    print(o, opisz_ocene(o))\n",
   "4": "def opisz_ocene(o):\n    # 1 <= o <= 6 = „od 1 do 6”; not = zaprzeczenie (czyli spoza skali)\n    if ___ 1 <= o <= 6:\n        return \"ocena spoza skali\"\n    # A if warunek else B\n    return \"pozytywna\" if o >= ___ else \"negatywna\"\n\nfor o in [4, 7, 2.5, 1]:\n    print(o, ___(o))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-funkcje-10",
  "temat": "funkcje",
  "title": "Opis trasy w aplikacji",
  "difficulty": "medium",
  "html": "<p>Aplikacja do dojazdów pokazuje trasy w stylu „Gdańsk → Sopot: 12 km (autobus)”. Najczęściej jeździ się autobusem, więc ten środek ma być domyślny. Druga trasa — z Wrzeszcza do Oliwy, 4,5 km rowerem — przychodzi z formularza z polami w innej kolejności.</p><p>Jak będą wyglądały oba opisy?</p><p><b>Dane:</b> brak — dane tras podajesz przy wywołaniu.</p><p><b>Odpowiedz:</b> dwa opisy tras, każdy w osobnej linijce + jedno zdanie wniosku.</p>",
  "starter": "# TODO: funkcja opis(skad, dokad, km, srodek=\"autobus\") zwracająca np.\n#   „Gdańsk → Sopot: 12 km (autobus)”\ndef opis(skad, dokad, km, srodek=\"autobus\"):\n    ___\n\n# TODO: wywołaj ją po kolei dla Gdańsk, Sopot, 12\n\n# TODO: wywołaj ją z nazwami argumentów w innej kolejności:\n#   km=4.5, srodek=\"rower\", dokad=\"Oliwa\", skad=\"Wrzeszcz\"\n",
  "solution": "def opis(skad, dokad, km, srodek=\"autobus\"):\n    return f\"{skad} → {dokad}: {km} km ({srodek})\"\n\nprint(opis(\"Gdańsk\", \"Sopot\", 12))\nprint(opis(km=4.5, srodek=\"rower\", dokad=\"Oliwa\", skad=\"Wrzeszcz\"))\n",
  "wynik": "Gdańsk → Sopot: 12 km (autobus)\nWrzeszcz → Oliwa: 4.5 km (rower)\n",
  "kompendium": [
   "definiowanie-funkcji-i-parametry-domyslne"
  ],
  "wykres": false,
  "sytuacja": "<p>Aplikacja do dojazdów pokazuje trasy w stylu „Gdańsk → Sopot: 12 km (autobus)”. Najczęściej jeździ się autobusem, więc ten środek ma być domyślny. Druga trasa — z Wrzeszcza do Oliwy, 4,5 km rowerem — przychodzi z formularza z polami w innej kolejności.</p><p>Jak będą wyglądały oba opisy?</p>",
  "dane": "brak — dane tras podajesz przy wywołaniu.",
  "odpowiedz": "dwa opisy tras, każdy w osobnej linijce + jedno zdanie wniosku.",
  "wniosek": "Pierwsza trasa ma 12 km autobusem (domyślnie), druga 4.5 km rowerem — dzięki nazwom argumentów kolejność pól z formularza nie ma znaczenia.",
  "stopnie": {
   "1": "",
   "2": "# TODO: funkcja opis(skad, dokad, km, srodek=\"autobus\") zwracająca np.\n#   „Gdańsk → Sopot: 12 km (autobus)”\ndef opis(skad, dokad, km, srodek=\"autobus\"):\n    ___\n\n# TODO: wywołaj ją po kolei dla Gdańsk, Sopot, 12\n\n# TODO: wywołaj ją z nazwami argumentów w innej kolejności:\n#   km=4.5, srodek=\"rower\", dokad=\"Oliwa\", skad=\"Wrzeszcz\"\n",
   "3": "def opis(skad, dokad, km, srodek=\"autobus\"):\n    return f\"{skad} → {dokad}: {km} km ({___})\"\n\nprint(opis(\"Gdańsk\", \"Sopot\", ___))\nprint(opis(km=4.5, srodek=___, dokad=\"Oliwa\", skad=\"Wrzeszcz\"))\n",
   "4": "def opis(skad, dokad, km, srodek=\"autobus\"):\n    # f-string: wartości w klamrach\n    return f\"{skad} → {___}: {km} km ({srodek})\"\n\n# po kolei: skad, dokad, km (środek domyślny)\nprint(opis(\"Gdańsk\", \"___\", 12))\n# nazwa=wartość — kolejność dowolna\nprint(opis(km=4.5, srodek=\"rower\", ___=\"Oliwa\", skad=\"Wrzeszcz\"))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-funkcje-11",
  "temat": "funkcje",
  "title": "Średnia z dowolnej liczby ocen",
  "difficulty": "medium",
  "html": "<p>Raz masz dwie oceny z przedmiotu, raz cztery, a czasem jeszcze żadnej. Chcesz jedną funkcję do średniej, której podajesz oceny po przecinku — ile ich akurat jest. Gdy ocen nie ma, funkcja ma zwrócić <code>None</code>, a nie wywalić błąd.</p><p>Jaka jest średnia z (4, 5), z (3, 4, 5, 6) i z niczego?</p><p><b>Dane:</b> brak — oceny podajesz przy wywołaniu.</p><p><b>Odpowiedz:</b> trzy linijki: dwie średnie i None + jedno zdanie wniosku.</p>",
  "starter": "# TODO: funkcja srednia(*oceny) — gwiazdka zbiera wszystkie podane liczby;\n#   bez ocen zwraca None, w innym razie średnią\ndef srednia(*oceny):\n    ___\n\n# TODO: wypisz srednia(4, 5), srednia(3, 4, 5, 6) i srednia()\n",
  "solution": "def srednia(*oceny):\n    if len(oceny) == 0:\n        return None\n    return sum(oceny) / len(oceny)\n\nprint(srednia(4, 5))\nprint(srednia(3, 4, 5, 6))\nprint(srednia())\n",
  "wynik": "4.5\n4.5\nNone\n",
  "kompendium": [
   "definiowanie-funkcji-i-parametry-domyslne"
  ],
  "wykres": false,
  "sytuacja": "<p>Raz masz dwie oceny z przedmiotu, raz cztery, a czasem jeszcze żadnej. Chcesz jedną funkcję do średniej, której podajesz oceny po przecinku — ile ich akurat jest. Gdy ocen nie ma, funkcja ma zwrócić <code>None</code>, a nie wywalić błąd.</p><p>Jaka jest średnia z (4, 5), z (3, 4, 5, 6) i z niczego?</p>",
  "dane": "brak — oceny podajesz przy wywołaniu.",
  "odpowiedz": "trzy linijki: dwie średnie i None + jedno zdanie wniosku.",
  "wniosek": "Obie średnie wynoszą 4.5, choć ocen było dwie i cztery; bez ocen funkcja grzecznie zwraca None zamiast błędu dzielenia przez zero.",
  "stopnie": {
   "1": "",
   "2": "# TODO: funkcja srednia(*oceny) — gwiazdka zbiera wszystkie podane liczby;\n#   bez ocen zwraca None, w innym razie średnią\ndef srednia(*oceny):\n    ___\n\n# TODO: wypisz srednia(4, 5), srednia(3, 4, 5, 6) i srednia()\n",
   "3": "def srednia(*oceny):\n    if len(oceny) == ___:\n        return None\n    return ___\n\nprint(srednia(4, 5))\nprint(srednia(3, 4, 5, 6))\nprint(srednia())\n",
   "4": "# *oceny = wszystkie podane liczby trafiają do jednej krotki\ndef srednia(*___):\n    if len(oceny) == 0:\n        # None = „brak wyniku”\n        return ___\n    return sum(oceny) / ___(oceny)\n\nprint(srednia(4, 5))\nprint(srednia(3, 4, 5, 6))\nprint(___())\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-funkcje-12",
  "temat": "funkcje",
  "title": "Ceny w groszach dla kasy",
  "difficulty": "medium",
  "html": "<p>Nowa kasa fiskalna przyjmuje ceny tylko w <b>groszach</b> (liczby całkowite). Do tego kierownik chce osobną listę produktów droższych niż <b>10 zł</b> — na półkę z ochroną.</p><p>Jak wyglądają obie listy?</p><p><b>Dane:</b> lista <code>ceny</code> (zł) w kodzie startowym.</p><p><b>Odpowiedz:</b> lista cen w groszach i lista cen powyżej 10 zł + jedno zdanie wniosku.</p>",
  "starter": "ceny = [12.99, 4.5, 30.0, 7.25, 55.0]\n\n# TODO: zamień każdą cenę na grosze (× 100, zaokrąglone) — map z lambdą, wynik jako lista\ngrosze = ___\n\n# TODO: zostaw tylko ceny powyżej 10 zł — filter z lambdą, wynik jako lista\n\n# TODO: wypisz obie listy\n",
  "solution": "ceny = [12.99, 4.5, 30.0, 7.25, 55.0]\n\ngrosze = list(map(lambda c: round(c * 100), ceny))\ndrogie = list(filter(lambda c: c > 10, ceny))\nprint(grosze)\nprint(drogie)\n",
  "wynik": "[1299, 450, 3000, 725, 5500]\n[12.99, 30.0, 55.0]\n",
  "kompendium": [
   "funkcje-anonimowe-lambda-i-sortowanie",
   "przetwarzanie-serii-danych-map-oraz-filter"
  ],
  "wykres": false,
  "sytuacja": "<p>Nowa kasa fiskalna przyjmuje ceny tylko w <b>groszach</b> (liczby całkowite). Do tego kierownik chce osobną listę produktów droższych niż <b>10 zł</b> — na półkę z ochroną.</p><p>Jak wyglądają obie listy?</p>",
  "dane": "lista <code>ceny</code> (zł) w kodzie startowym.",
  "odpowiedz": "lista cen w groszach i lista cen powyżej 10 zł + jedno zdanie wniosku.",
  "wniosek": "Kasa dostanie [1299, 450, 3000, 725, 5500] groszy, a na półkę z ochroną trafią trzy produkty: za 12.99, 30.0 i 55.0 zł.",
  "stopnie": {
   "1": "ceny = [12.99, 4.5, 30.0, 7.25, 55.0]\n\n",
   "2": "ceny = [12.99, 4.5, 30.0, 7.25, 55.0]\n\n# TODO: zamień każdą cenę na grosze (× 100, zaokrąglone) — map z lambdą, wynik jako lista\ngrosze = ___\n\n# TODO: zostaw tylko ceny powyżej 10 zł — filter z lambdą, wynik jako lista\n\n# TODO: wypisz obie listy\n",
   "3": "ceny = [12.99, 4.5, 30.0, 7.25, 55.0]\n\ngrosze = list(map(lambda c: ___, ceny))\ndrogie = list(filter(lambda c: ___, ceny))\nprint(grosze)\nprint(drogie)\n",
   "4": "ceny = [12.99, 4.5, 30.0, 7.25, 55.0]\n\n# map(funkcja, lista) = zastosuj funkcję do każdego elementu\ngrosze = list(___(lambda c: round(c * 100), ceny))\n# filter(warunek, lista) = zostaw elementy, dla których warunek jest prawdziwy\ndrogie = list(filter(lambda c: c > ___, ceny))\nprint(grosze)\nprint(___)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-funkcje-13",
  "temat": "funkcje",
  "title": "Jedna funkcja, różne podsumowania",
  "difficulty": "medium",
  "html": "<p>Szefowa raz pyta o sumę pomiarów, raz o największy, a raz o rozstęp (największy minus najmniejszy). Zamiast trzech osobnych funkcji robisz jedną, której podajesz dane i „sposób liczenia”.</p><p>Jakie są te trzy podsumowania dla dzisiejszych pomiarów?</p><p><b>Dane:</b> lista <code>dane</code> (pomiary) w kodzie startowym.</p><p><b>Odpowiedz:</b> trzy liczby: suma, maksimum i rozstęp + jedno zdanie wniosku.</p>",
  "starter": "dane = [4, 8, 15, 16, 23, 42]\n\n# TODO: funkcja podsumuj(lista, miara), która zwraca miara(lista)\ndef podsumuj(lista, miara):\n    ___\n\n# TODO: wypisz wynik dla sum, dla max i dla lambdy liczącej max − min\n",
  "solution": "dane = [4, 8, 15, 16, 23, 42]\n\ndef podsumuj(lista, miara):\n    return miara(lista)\n\nprint(podsumuj(dane, sum))\nprint(podsumuj(dane, max))\nprint(podsumuj(dane, lambda x: max(x) - min(x)))\n",
  "wynik": "108\n42\n38\n",
  "kompendium": [
   "definiowanie-funkcji-i-parametry-domyslne",
   "funkcje-anonimowe-lambda-i-sortowanie"
  ],
  "wykres": false,
  "sytuacja": "<p>Szefowa raz pyta o sumę pomiarów, raz o największy, a raz o rozstęp (największy minus najmniejszy). Zamiast trzech osobnych funkcji robisz jedną, której podajesz dane i „sposób liczenia”.</p><p>Jakie są te trzy podsumowania dla dzisiejszych pomiarów?</p>",
  "dane": "lista <code>dane</code> (pomiary) w kodzie startowym.",
  "odpowiedz": "trzy liczby: suma, maksimum i rozstęp + jedno zdanie wniosku.",
  "wniosek": "Suma pomiarów to 108, największy wynosi 42, a rozstęp 38 — jedna funkcja policzyła wszystkie trzy.",
  "stopnie": {
   "1": "dane = [4, 8, 15, 16, 23, 42]\n\n",
   "2": "dane = [4, 8, 15, 16, 23, 42]\n\n# TODO: funkcja podsumuj(lista, miara), która zwraca miara(lista)\ndef podsumuj(lista, miara):\n    ___\n\n# TODO: wypisz wynik dla sum, dla max i dla lambdy liczącej max − min\n",
   "3": "dane = [4, 8, 15, 16, 23, 42]\n\ndef podsumuj(lista, miara):\n    return ___\n\nprint(podsumuj(dane, sum))\nprint(podsumuj(dane, ___))\nprint(podsumuj(dane, lambda x: ___))\n",
   "4": "dane = [4, 8, 15, 16, 23, 42]\n\ndef podsumuj(lista, miara):\n    # miara to funkcja — wywołujemy ją jak każdą inną\n    return ___(lista)\n\n# funkcję podajemy BEZ nawiasów (sama nazwa)\nprint(podsumuj(dane, ___))\nprint(podsumuj(dane, max))\nprint(podsumuj(dane, lambda x: max(x) - ___(x)))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-funkcje-14",
  "temat": "funkcje",
  "title": "Który czas odpowiedzi serwera jest podejrzany?",
  "difficulty": "hard",
  "html": "<p>Administrator mierzy czasy odpowiedzi serwera (ms). Zwykle są podobne, ale czasem coś wyskakuje. Chce dwie funkcje: jedną, która dla każdego czasu powie, o ile odchyleń standardowych odbiega od średniej (z-score), i drugą, która zwróci czasy podejrzane — gdzie |z| jest większe niż <b>2</b>.</p><p>Które czasy są podejrzane?</p><p><b>Dane:</b> lista <code>czasy</code> (ms) w kodzie startowym; wzór: z = (x − średnia) / odchylenie, odchylenie = √(Σ(x − średnia)² / n).</p><p><b>Odpowiedz:</b> lista z-score zaokrąglonych do 2 miejsc i lista podejrzanych czasów + jedno zdanie wniosku.</p>",
  "starter": "czasy = [120, 135, 128, 410, 131, 126]\n\n# TODO: funkcja zscore(lista): średnia, odchylenie (wzór w treści) i lista z-score\ndef zscore(lista):\n    ___\n\n# TODO: funkcja anomalie(lista, prog=2): wartości, dla których |z| > prog\ndef anomalie(lista, prog=2):\n    ___\n\n# TODO: wypisz z-score zaokrąglone do 2 miejsc i listę anomalii\n",
  "solution": "czasy = [120, 135, 128, 410, 131, 126]\n\ndef zscore(lista):\n    n = len(lista)\n    sr = sum(lista) / n\n    odch = (sum((x - sr) ** 2 for x in lista) / n) ** 0.5\n    return [(x - sr) / odch for x in lista]\n\ndef anomalie(lista, prog=2):\n    return [x for x, z in zip(lista, zscore(lista)) if abs(z) > prog]\n\nprint([round(z, 2) for z in zscore(czasy)])\nprint(anomalie(czasy))\n",
  "wynik": "[-0.52, -0.38, -0.45, 2.23, -0.42, -0.47]\n[410]\n",
  "kompendium": [
   "definiowanie-funkcji-i-parametry-domyslne",
   "pojecie-odchylenie-standardowe"
  ],
  "wykres": false,
  "sytuacja": "<p>Administrator mierzy czasy odpowiedzi serwera (ms). Zwykle są podobne, ale czasem coś wyskakuje. Chce dwie funkcje: jedną, która dla każdego czasu powie, o ile odchyleń standardowych odbiega od średniej (z-score), i drugą, która zwróci czasy podejrzane — gdzie |z| jest większe niż <b>2</b>.</p><p>Które czasy są podejrzane?</p>",
  "dane": "lista <code>czasy</code> (ms) w kodzie startowym; wzór: z = (x − średnia) / odchylenie, odchylenie = √(Σ(x − średnia)² / n).",
  "odpowiedz": "lista z-score zaokrąglonych do 2 miejsc i lista podejrzanych czasów + jedno zdanie wniosku.",
  "wniosek": "Podejrzany jest tylko czas 410 ms (z = 2.23); pozostałe leżą blisko średniej (z od -0.52 do -0.38).",
  "stopnie": {
   "1": "czasy = [120, 135, 128, 410, 131, 126]\n\n",
   "2": "czasy = [120, 135, 128, 410, 131, 126]\n\n# TODO: funkcja zscore(lista): średnia, odchylenie (wzór w treści) i lista z-score\ndef zscore(lista):\n    ___\n\n# TODO: funkcja anomalie(lista, prog=2): wartości, dla których |z| > prog\ndef anomalie(lista, prog=2):\n    ___\n\n# TODO: wypisz z-score zaokrąglone do 2 miejsc i listę anomalii\n",
   "3": "czasy = [120, 135, 128, 410, 131, 126]\n\ndef zscore(lista):\n    n = len(lista)\n    sr = sum(lista) / n\n    odch = (sum((x - sr) ** 2 for x in lista) / n) ** 0.5\n    return [___ for x in lista]\n\ndef anomalie(lista, prog=2):\n    return [x for x, z in zip(lista, zscore(lista)) if ___]\n\nprint([round(z, 2) for z in zscore(czasy)])\nprint(anomalie(czasy))\n",
   "4": "czasy = [120, 135, 128, 410, 131, 126]\n\ndef zscore(lista):\n    n = len(lista)\n    sr = sum(lista) / ___\n    # pierwiastek ze średniej kwadratów odchyleń: ** 0.5 = pierwiastek\n    odch = (sum((x - sr) ** 2 for x in lista) / n) ** ___\n    # z = (x − średnia) / odchylenie\n    return [(x - sr) / ___ for x in lista]\n\ndef anomalie(lista, prog=2):\n    # abs(z) = wartość bez minusa\n    return [x for x, z in zip(lista, zscore(lista)) if ___(z) > prog]\n\nprint([round(z, ___) for z in zscore(czasy)])\nprint(anomalie(czasy))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-funkcje-15",
  "temat": "funkcje",
  "title": "Na ile sposobów ustawić 5 osób?",
  "difficulty": "hard",
  "html": "<p>Fotograf ustawia 5 osób w rzędzie do zdjęcia i zastanawia się, na ile sposobów da się to zrobić — to <b>5!</b> (5 · 4 · 3 · 2 · 1). Przy okazji: ile różnych kodów daje 10 przełączników włącz/wyłącz, czyli <b>2 do potęgi 10</b>?</p><p>Policz oba wyniki funkcjami, które wywołują same siebie dla mniejszej liczby, i sprawdź silnię gotową funkcją.</p><p><b>Dane:</b> brak — liczby 5, 2 i 10 podajesz przy wywołaniu.</p><p><b>Odpowiedz:</b> jedna linijka: 5!, 2¹⁰ i True/False „czy silnia zgadza się z math.factorial” + jedno zdanie wniosku.</p>",
  "starter": "import math\n\n# TODO: silnia(n): dla n < 2 zwraca 1, w innym razie n * silnia(n - 1)\ndef silnia(n):\n    ___\n\n# TODO: potega(a, n): dla n == 0 zwraca 1, w innym razie a * potega(a, n - 1)\ndef potega(a, n):\n    ___\n\n# TODO: wypisz silnia(5), potega(2, 10) i porównanie z math.factorial(5)\n",
  "solution": "import math\n\ndef silnia(n):\n    # warunek stopu: 0! = 1! = 1\n    if n < 2:\n        return 1\n    # n! = n · (n − 1)!\n    wynik = n * silnia(n - 1)\n    return wynik\n\ndef potega(a, n):\n    if n == 0:\n        return 1\n    return a * potega(a, n - 1)\n\nprint(silnia(5), potega(2, 10), silnia(5) == math.factorial(5))\n",
  "wynik": "120 1024 True\n",
  "kompendium": [
   "definiowanie-funkcji-i-parametry-domyslne"
  ],
  "wykres": false,
  "sytuacja": "<p>Fotograf ustawia 5 osób w rzędzie do zdjęcia i zastanawia się, na ile sposobów da się to zrobić — to <b>5!</b> (5 · 4 · 3 · 2 · 1). Przy okazji: ile różnych kodów daje 10 przełączników włącz/wyłącz, czyli <b>2 do potęgi 10</b>?</p><p>Policz oba wyniki funkcjami, które wywołują same siebie dla mniejszej liczby, i sprawdź silnię gotową funkcją.</p>",
  "dane": "brak — liczby 5, 2 i 10 podajesz przy wywołaniu.",
  "odpowiedz": "jedna linijka: 5!, 2¹⁰ i True/False „czy silnia zgadza się z math.factorial” + jedno zdanie wniosku.",
  "wniosek": "5 osób można ustawić na 120 sposobów, a 10 przełączników daje 1024 kody; silnia zgadza się z gotową funkcją (True).",
  "stopnie": {
   "1": "",
   "2": "import math\n\n# TODO: silnia(n): dla n < 2 zwraca 1, w innym razie n * silnia(n - 1)\ndef silnia(n):\n    ___\n\n# TODO: potega(a, n): dla n == 0 zwraca 1, w innym razie a * potega(a, n - 1)\ndef potega(a, n):\n    ___\n\n# TODO: wypisz silnia(5), potega(2, 10) i porównanie z math.factorial(5)\n",
   "3": "import math\n\ndef silnia(n):\n    if n < 2:\n        return 1\n    wynik = n * silnia(___)\n    return wynik\n\ndef potega(a, n):\n    if n == ___:\n        return 1\n    return a * ___\n\nprint(silnia(5), potega(2, 10), silnia(5) == math.factorial(5))\n",
   "4": "import math\n\ndef silnia(n):\n    # warunek stopu: 0! = 1! = 1\n    if n < ___:\n        return 1\n    # n! = n · (n − 1)! — funkcja wywołuje samą siebie dla mniejszej liczby\n    wynik = n * ___(n - 1)\n    return wynik\n\ndef potega(a, n):\n    if n == 0:\n        return ___\n    return a * potega(a, n - ___)\n\nprint(silnia(5), potega(2, 10), silnia(5) == math.___(5))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-funkcje-16",
  "temat": "funkcje",
  "title": "Fibonacci z pamięcią i bez",
  "difficulty": "hard",
  "html": "<p>Kolega liczy 20. wyraz ciągu Fibonacciego (każdy wyraz to suma dwóch poprzednich) funkcją wywołującą samą siebie — i dziwi się, że to tak długo trwa. Podejrzewasz, że funkcja w kółko liczy te same rzeczy.</p><p>Ile razy funkcja zostaje wywołana bez pamięci, a ile — gdy zapamiętuje już policzone wyniki?</p><p><b>Dane:</b> brak — liczysz wyraz numer 20.</p><p><b>Odpowiedz:</b> dwie linijki: wynik i liczba wywołań bez pamięci, wynik i liczba wywołań z pamięcią + jedno zdanie wniosku.</p>",
  "starter": "licznik = 0\n# TODO: fib(n) bez pamięci: zwiększ globalny licznik; n < 2 → n, w innym razie fib(n-1) + fib(n-2)\ndef fib(n):\n    global licznik\n    ___\n\nprint(fib(20), licznik)\n\nlicznik = 0\n# TODO: fib_pam(n, pamiec): jak wyżej, ale najpierw sprawdź słownik pamiec,\n#   a nowy wynik do niego zapisz\ndef fib_pam(n, pamiec):\n    global licznik\n    ___\n\nprint(fib_pam(20, {}), licznik)\n",
  "solution": "licznik = 0\ndef fib(n):\n    global licznik\n    licznik += 1\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\n\nprint(fib(20), licznik)\n\nlicznik = 0\ndef fib_pam(n, pamiec):\n    global licznik\n    licznik += 1\n    if n in pamiec:\n        return pamiec[n]\n    wynik = n if n < 2 else fib_pam(n - 1, pamiec) + fib_pam(n - 2, pamiec)\n    pamiec[n] = wynik\n    return wynik\n\nprint(fib_pam(20, {}), licznik)\n",
  "wynik": "6765 21891\n6765 39\n",
  "kompendium": [
   "definiowanie-funkcji-i-parametry-domyslne",
   "slowniki-dictionaries-mapowanie-klucz-wartosc"
  ],
  "wykres": false,
  "sytuacja": "<p>Kolega liczy 20. wyraz ciągu Fibonacciego (każdy wyraz to suma dwóch poprzednich) funkcją wywołującą samą siebie — i dziwi się, że to tak długo trwa. Podejrzewasz, że funkcja w kółko liczy te same rzeczy.</p><p>Ile razy funkcja zostaje wywołana bez pamięci, a ile — gdy zapamiętuje już policzone wyniki?</p>",
  "dane": "brak — liczysz wyraz numer 20.",
  "odpowiedz": "dwie linijki: wynik i liczba wywołań bez pamięci, wynik i liczba wywołań z pamięcią + jedno zdanie wniosku.",
  "wniosek": "Oba sposoby dają 6765, ale bez pamięci funkcja wywołuje się 21891 razy, a z pamięcią tylko 39.",
  "stopnie": {
   "1": "",
   "2": "licznik = 0\n# TODO: fib(n) bez pamięci: zwiększ globalny licznik; n < 2 → n, w innym razie fib(n-1) + fib(n-2)\ndef fib(n):\n    global licznik\n    ___\n\nprint(fib(20), licznik)\n\nlicznik = 0\n# TODO: fib_pam(n, pamiec): jak wyżej, ale najpierw sprawdź słownik pamiec,\n#   a nowy wynik do niego zapisz\ndef fib_pam(n, pamiec):\n    global licznik\n    ___\n\nprint(fib_pam(20, {}), licznik)\n",
   "3": "licznik = 0\ndef fib(n):\n    global licznik\n    licznik += 1\n    return n if n < 2 else ___\n\nprint(fib(20), licznik)\n\nlicznik = 0\ndef fib_pam(n, pamiec):\n    global licznik\n    licznik += 1\n    if n in pamiec:\n        return ___\n    wynik = n if n < 2 else fib_pam(n - 1, pamiec) + fib_pam(n - 2, pamiec)\n    pamiec[n] = ___\n    return wynik\n\nprint(fib_pam(20, {}), licznik)\n",
   "4": "licznik = 0\ndef fib(n):\n    # global = zmieniamy licznik spoza funkcji\n    global licznik\n    licznik += 1\n    return n if n < 2 else fib(n - 1) + fib(n - ___)\n\nprint(fib(20), licznik)\n\nlicznik = 0\ndef fib_pam(n, pamiec):\n    global licznik\n    licznik += 1\n    # jeśli już to liczyliśmy — oddaj wynik z pamięci\n    if n ___ pamiec:\n        return pamiec[n]\n    wynik = n if n < 2 else fib_pam(n - 1, pamiec) + fib_pam(n - 2, ___)\n    # zapisz nowy wynik w słowniku\n    pamiec[___] = wynik\n    return wynik\n\nprint(fib_pam(20, {}), licznik)\n"
  }
 }
]);
