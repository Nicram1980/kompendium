// PULA ZADAŃ (tryb „Bez AI” generatora w Pracowni) — temat: Klasy i obiekty.
// AUTOGENEROWANE ze specyfikacji; „Ma wyjść” = prawdziwy wydruk rozwiązania wzorcowego. Każde zadanie samodzielne.
window.PULA_ZADAN = (window.PULA_ZADAN || []).concat([
 {
  "type": "exercise",
  "id": "pz-klasy-01",
  "temat": "klasy",
  "title": "Karta psa w schronisku",
  "difficulty": "easy",
  "html": "<p>Schronisko zakłada elektroniczne karty zwierząt. Każdy pies ma imię i wiek, a kart będzie dużo — potrzebny jest jeden szablon karty, z którego robi się kartę dla każdego psa. Na początek: <b>Burek, 4 lata</b> i <b>Fafik, 2 lata</b>.</p><p>Co pokażą ich karty?</p><p><b>Dane:</b> brak — dane psów podajesz przy tworzeniu obiektów.</p><p><b>Odpowiedz:</b> dla każdego psa linijka: imię i wiek + jedno zdanie wniosku.</p>",
  "starter": "# TODO: szablon Pies: przy tworzeniu zapisuje imię i wiek w obiekcie (self)\nclass Pies:\n    def __init__(self, imie, wiek):\n        ___\n\n# TODO: utwórz psy Burek (4) i Fafik (2) i wypisz imię i wiek każdego\n",
  "solution": "class Pies:\n    def __init__(self, imie, wiek):\n        # __init__ uruchamia się przy tworzeniu obiektu i zapisuje jego dane\n        self.imie = imie\n        self.wiek = wiek\n\np1 = Pies(\"Burek\", 4)\np2 = Pies(\"Fafik\", 2)\nprint(p1.imie, p1.wiek)\nprint(p2.imie, p2.wiek)\n",
  "wynik": "Burek 4\nFafik 2\n",
  "kompendium": [
   "klasy-obiekty-atrybuty-ref",
   "pojecie-klasa"
  ],
  "wykres": false,
  "sytuacja": "<p>Schronisko zakłada elektroniczne karty zwierząt. Każdy pies ma imię i wiek, a kart będzie dużo — potrzebny jest jeden szablon karty, z którego robi się kartę dla każdego psa. Na początek: <b>Burek, 4 lata</b> i <b>Fafik, 2 lata</b>.</p><p>Co pokażą ich karty?</p>",
  "dane": "brak — dane psów podajesz przy tworzeniu obiektów.",
  "odpowiedz": "dla każdego psa linijka: imię i wiek + jedno zdanie wniosku.",
  "wniosek": "Z jednego szablonu powstały dwie karty: Burek (4) i Fafik (2) — każda pamięta swoje dane.",
  "stopnie": {
   "1": "",
   "2": "# TODO: szablon Pies: przy tworzeniu zapisuje imię i wiek w obiekcie (self)\nclass Pies:\n    def __init__(self, imie, wiek):\n        ___\n\n# TODO: utwórz psy Burek (4) i Fafik (2) i wypisz imię i wiek każdego\n",
   "3": "class Pies:\n    def __init__(self, imie, wiek):\n        self.imie = imie\n        self.wiek = ___\n\np1 = Pies(\"Burek\", 4)\np2 = Pies(___, ___)\nprint(p1.imie, p1.wiek)\nprint(p2.___, p2.wiek)\n",
   "4": "class Pies:\n    # __init__ uruchamia się przy tworzeniu obiektu\n    def __init__(self, imie, wiek):\n        # self.imie = zapisz imię W obiekcie\n        self.___ = imie\n        self.wiek = wiek\n\n# Pies(...) tworzy nowy obiekt z podanymi danymi\np1 = ___(\"Burek\", 4)\np2 = Pies(\"Fafik\", 2)\nprint(p1.imie, p1.___)\nprint(p2.imie, p2.wiek)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-klasy-02",
  "temat": "klasy",
  "title": "Prostokątna rabata w ogrodzie",
  "difficulty": "easy",
  "html": "<p>Projektujesz rabaty w ogrodzie: każda jest prostokątem. Dla każdej musisz znać <b>pole</b> (ile ziemi kupić) i <b>obwód</b> (ile obrzeża). Pierwsza rabata ma <b>3 × 5 m</b>.</p><p>Ile ziemi i ile obrzeża potrzeba?</p><p><b>Dane:</b> brak — boki podajesz przy tworzeniu obiektu.</p><p><b>Odpowiedz:</b> pole i obwód rabaty + jedno zdanie wniosku.</p>",
  "starter": "class Prostokat:\n    def __init__(self, a, b):\n        self.a = a\n        self.b = b\n\n    # TODO: metoda pole(self) zwraca a · b\n\n    # TODO: metoda obwod(self) zwraca 2a + 2b\n\n# TODO: utwórz prostokąt 3 × 5 i wypisz pole oraz obwód\nr = ___\n",
  "solution": "class Prostokat:\n    def __init__(self, a, b):\n        self.a = a\n        self.b = b\n\n    def pole(self):\n        return self.a * self.b\n\n    def obwod(self):\n        return 2 * self.a + 2 * self.b\n\nr = Prostokat(3, 5)\nprint(\"Pole:\", r.pole())\nprint(\"Obwód:\", r.obwod())\n",
  "wynik": "Pole: 15\nObwód: 16\n",
  "kompendium": [
   "klasy-obiekty-atrybuty-ref",
   "pojecie-klasa"
  ],
  "wykres": false,
  "sytuacja": "<p>Projektujesz rabaty w ogrodzie: każda jest prostokątem. Dla każdej musisz znać <b>pole</b> (ile ziemi kupić) i <b>obwód</b> (ile obrzeża). Pierwsza rabata ma <b>3 × 5 m</b>.</p><p>Ile ziemi i ile obrzeża potrzeba?</p>",
  "dane": "brak — boki podajesz przy tworzeniu obiektu.",
  "odpowiedz": "pole i obwód rabaty + jedno zdanie wniosku.",
  "wniosek": "Rabata 3 × 5 m ma 15 m² powierzchni i 16 m obwodu — tyle ziemi (na m²) i obrzeża trzeba kupić.",
  "stopnie": {
   "1": "",
   "2": "class Prostokat:\n    def __init__(self, a, b):\n        self.a = a\n        self.b = b\n\n    # TODO: metoda pole(self) zwraca a · b\n\n    # TODO: metoda obwod(self) zwraca 2a + 2b\n\n# TODO: utwórz prostokąt 3 × 5 i wypisz pole oraz obwód\nr = ___\n",
   "3": "class Prostokat:\n    def __init__(self, a, b):\n        self.a = a\n        self.b = b\n\n    def pole(self):\n        return ___\n\n    def obwod(self):\n        return ___\n\nr = Prostokat(3, 5)\nprint(\"Pole:\", r.pole())\nprint(\"Obwód:\", ___)\n",
   "4": "class Prostokat:\n    def __init__(self, a, b):\n        self.a = a\n        self.b = b\n\n    # metoda = funkcja w klasie; dane obiektu bierze z self\n    def pole(self):\n        return self.a * self.___\n\n    def obwod(self):\n        return 2 * self.a + 2 * self.___\n\nr = Prostokat(3, ___)\n# metodę wywołuje się z nawiasami: obiekt.metoda()\nprint(\"Pole:\", r.___())\nprint(\"Obwód:\", r.obwod())\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-klasy-03",
  "temat": "klasy",
  "title": "Zbiornik na deszczówkę",
  "difficulty": "easy",
  "html": "<p>W ogrodzie stoi zbiornik na deszczówkę o pojemności <b>200 l</b>; teraz jest w nim <b>60 l</b>. W nocy spadnie deszcz, który doleje <b>170 l</b> — ale nadmiar się przeleje. Rano podlewasz ogród, zużywając <b>45 l</b>.</p><p>Ile wody będzie w zbiorniku po deszczu, a ile po podlaniu?</p><p><b>Dane:</b> brak — pojemność i ilości wody podajesz przy tworzeniu obiektu i wywołaniu metod.</p><p><b>Odpowiedz:</b> stan wody po deszczu i po podlaniu + jedno zdanie wniosku.</p>",
  "starter": "class Zbiornik:\n    def __init__(self, pojemnosc, woda=0):\n        self.pojemnosc = pojemnosc\n        self.woda = woda\n\n    # TODO: dolej(self, litry) — dolewa, ale najwyżej do pełnej pojemności\n    def dolej(self, litry):\n        ___\n\n    # TODO: podlej(self, litry) — zabiera wodę\n\n# TODO: zbiornik 200 l z 60 l; dolej 170, wypisz stan; podlej 45, wypisz stan\n",
  "solution": "class Zbiornik:\n    def __init__(self, pojemnosc, woda=0):\n        self.pojemnosc = pojemnosc\n        self.woda = woda\n\n    def dolej(self, litry):\n        # nadmiar się przelewa — w zbiorniku zostaje najwyżej pełna pojemność\n        self.woda = min(self.pojemnosc, self.woda + litry)\n\n    def podlej(self, litry):\n        self.woda -= litry\n\nz = Zbiornik(200, 60)\nz.dolej(170)\nprint(\"Po deszczu:\", z.woda, \"l\")\nz.podlej(45)\nprint(\"Po podlaniu:\", z.woda, \"l\")\n",
  "wynik": "Po deszczu: 200 l\nPo podlaniu: 155 l\n",
  "kompendium": [
   "klasy-obiekty-atrybuty-ref",
   "pojecie-klasa"
  ],
  "wykres": false,
  "sytuacja": "<p>W ogrodzie stoi zbiornik na deszczówkę o pojemności <b>200 l</b>; teraz jest w nim <b>60 l</b>. W nocy spadnie deszcz, który doleje <b>170 l</b> — ale nadmiar się przeleje. Rano podlewasz ogród, zużywając <b>45 l</b>.</p><p>Ile wody będzie w zbiorniku po deszczu, a ile po podlaniu?</p>",
  "dane": "brak — pojemność i ilości wody podajesz przy tworzeniu obiektu i wywołaniu metod.",
  "odpowiedz": "stan wody po deszczu i po podlaniu + jedno zdanie wniosku.",
  "wniosek": "Po deszczu zbiornik jest pełny (200 l, część wody się przelała), a po podlaniu zostaje 155 l.",
  "stopnie": {
   "1": "",
   "2": "class Zbiornik:\n    def __init__(self, pojemnosc, woda=0):\n        self.pojemnosc = pojemnosc\n        self.woda = woda\n\n    # TODO: dolej(self, litry) — dolewa, ale najwyżej do pełnej pojemności\n    def dolej(self, litry):\n        ___\n\n    # TODO: podlej(self, litry) — zabiera wodę\n\n# TODO: zbiornik 200 l z 60 l; dolej 170, wypisz stan; podlej 45, wypisz stan\n",
   "3": "class Zbiornik:\n    def __init__(self, pojemnosc, woda=0):\n        self.pojemnosc = pojemnosc\n        self.woda = woda\n\n    def dolej(self, litry):\n        self.woda = min(___, self.woda + litry)\n\n    def podlej(self, litry):\n        self.woda ___ litry\n\nz = Zbiornik(200, 60)\nz.dolej(170)\nprint(\"Po deszczu:\", z.woda, \"l\")\nz.podlej(___)\nprint(\"Po podlaniu:\", z.woda, \"l\")\n",
   "4": "class Zbiornik:\n    # woda=0 = wartość domyślna, gdy jej nie podasz\n    def __init__(self, pojemnosc, woda=0):\n        self.pojemnosc = pojemnosc\n        self.woda = ___\n\n    def dolej(self, litry):\n        # min(...) = mniejsza z dwóch: pełny zbiornik albo to, co by było po dolaniu\n        self.woda = ___(self.pojemnosc, self.woda + litry)\n\n    def podlej(self, litry):\n        # -= = odejmij od tego, co jest\n        self.woda -= ___\n\nz = Zbiornik(200, ___)\nz.dolej(170)\nprint(\"Po deszczu:\", z.woda, \"l\")\nz.podlej(45)\nprint(\"Po podlaniu:\", z.___, \"l\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-klasy-04",
  "temat": "klasy",
  "title": "Książka w katalogu biblioteki",
  "difficulty": "easy",
  "html": "<p>Biblioteka szkolna przechodzi na komputerowy katalog. Gdy bibliotekarka wypisuje książkę, widzi dziwny napis w stylu <code>&lt;Ksiazka object at 0x…&gt;</code> zamiast tytułu. Ma się pokazywać ładnie: <b>„Lalka” (Bolesław Prus, 1890)</b>. Uczniowie pytają też, ile lat ma ta książka (licząc do 2026 roku).</p><p><b>Dane:</b> brak — tytuł, autor i rok podajesz przy tworzeniu obiektu.</p><p><b>Odpowiedz:</b> ładny opis książki i liczba lat od wydania + jedno zdanie wniosku.</p>",
  "starter": "class Ksiazka:\n    def __init__(self, tytul, autor, rok):\n        self.tytul, self.autor, self.rok = tytul, autor, rok\n\n    # TODO: metoda __str__(self) zwraca opis w stylu: „Lalka” (Bolesław Prus, 1890)\n    def __str__(self):\n        ___\n\n# TODO: utwórz książkę, wypisz ją i liczbę lat od wydania do 2026\n",
  "solution": "class Ksiazka:\n    def __init__(self, tytul, autor, rok):\n        self.tytul, self.autor, self.rok = tytul, autor, rok\n\n    def __str__(self):\n        # print(obiekt) wywoła tę metodę i wypisze zwrócony napis\n        return f\"„{self.tytul}” ({self.autor}, {self.rok})\"\n\nk = Ksiazka(\"Lalka\", \"Bolesław Prus\", 1890)\nprint(k)\nprint(\"Lat od wydania:\", 2026 - k.rok)\n",
  "wynik": "„Lalka” (Bolesław Prus, 1890)\nLat od wydania: 136\n",
  "kompendium": [
   "metody-specjalne-i-kompozycja-ref"
  ],
  "wykres": false,
  "sytuacja": "<p>Biblioteka szkolna przechodzi na komputerowy katalog. Gdy bibliotekarka wypisuje książkę, widzi dziwny napis w stylu <code>&lt;Ksiazka object at 0x…&gt;</code> zamiast tytułu. Ma się pokazywać ładnie: <b>„Lalka” (Bolesław Prus, 1890)</b>. Uczniowie pytają też, ile lat ma ta książka (licząc do 2026 roku).</p>",
  "dane": "brak — tytuł, autor i rok podajesz przy tworzeniu obiektu.",
  "odpowiedz": "ładny opis książki i liczba lat od wydania + jedno zdanie wniosku.",
  "wniosek": "Książka wypisuje się teraz czytelnie jako „Lalka” (Bolesław Prus, 1890) i ma już 136 lat.",
  "stopnie": {
   "1": "",
   "2": "class Ksiazka:\n    def __init__(self, tytul, autor, rok):\n        self.tytul, self.autor, self.rok = tytul, autor, rok\n\n    # TODO: metoda __str__(self) zwraca opis w stylu: „Lalka” (Bolesław Prus, 1890)\n    def __str__(self):\n        ___\n\n# TODO: utwórz książkę, wypisz ją i liczbę lat od wydania do 2026\n",
   "3": "class Ksiazka:\n    def __init__(self, tytul, autor, rok):\n        self.tytul, self.autor, self.rok = tytul, autor, rok\n\n    def __str__(self):\n        return f\"„{self.tytul}” ({___}, {self.rok})\"\n\nk = Ksiazka(\"Lalka\", \"Bolesław Prus\", 1890)\nprint(k)\nprint(\"Lat od wydania:\", ___)\n",
   "4": "class Ksiazka:\n    def __init__(self, tytul, autor, rok):\n        self.tytul, self.autor, self.rok = tytul, autor, rok\n\n    # print(obiekt) wywoła __str__ i wypisze zwrócony napis\n    def ___(self):\n        return f\"„{self.tytul}” ({self.autor}, {self.___})\"\n\nk = Ksiazka(\"Lalka\", \"Bolesław Prus\", ___)\nprint(k)\nprint(\"Lat od wydania:\", 2026 - k.___)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-klasy-05",
  "temat": "klasy",
  "title": "Kto dostanie świadectwo z paskiem?",
  "difficulty": "easy",
  "html": "<p>Wychowawczyni ma trzech uczniów: <b>Ania (4,8)</b>, <b>Bartek (3,9)</b> i <b>Celina (5,2)</b>. Świadectwo z wyróżnieniem dostaje się za średnią co najmniej <b>4,75</b>.</p><p>Kto dostanie świadectwo z paskiem?</p><p><b>Dane:</b> brak — dane uczniów podajesz przy tworzeniu obiektów.</p><p><b>Odpowiedz:</b> dla każdego ucznia: imię, średnia i True/False „wyróżnienie” + jedno zdanie wniosku.</p>",
  "starter": "class Uczen:\n    def __init__(self, imie, srednia):\n        self.imie = imie\n        self.srednia = srednia\n\n    # TODO: czy_wyroznienie(self) — True, gdy średnia co najmniej 4.75\n    def czy_wyroznienie(self):\n        ___\n\n# TODO: lista trzech uczniów; w pętli wypisz imię, średnią i czy jest wyróżnienie\nklasa = ___\n",
  "solution": "class Uczen:\n    def __init__(self, imie, srednia):\n        self.imie = imie\n        self.srednia = srednia\n\n    def czy_wyroznienie(self):\n        return self.srednia >= 4.75\n\nklasa = [Uczen(\"Ania\", 4.8), Uczen(\"Bartek\", 3.9), Uczen(\"Celina\", 5.2)]\nfor u in klasa:\n    print(u.imie, u.srednia, u.czy_wyroznienie())\n",
  "wynik": "Ania 4.8 True\nBartek 3.9 False\nCelina 5.2 True\n",
  "kompendium": [
   "klasy-obiekty-atrybuty-ref",
   "pojecie-klasa"
  ],
  "wykres": false,
  "sytuacja": "<p>Wychowawczyni ma trzech uczniów: <b>Ania (4,8)</b>, <b>Bartek (3,9)</b> i <b>Celina (5,2)</b>. Świadectwo z wyróżnieniem dostaje się za średnią co najmniej <b>4,75</b>.</p><p>Kto dostanie świadectwo z paskiem?</p>",
  "dane": "brak — dane uczniów podajesz przy tworzeniu obiektów.",
  "odpowiedz": "dla każdego ucznia: imię, średnia i True/False „wyróżnienie” + jedno zdanie wniosku.",
  "wniosek": "Pasek dostaną Ania (4.8) i Celina (5.2); Bartkowi ze średnią 3.9 sporo zabrakło.",
  "stopnie": {
   "1": "",
   "2": "class Uczen:\n    def __init__(self, imie, srednia):\n        self.imie = imie\n        self.srednia = srednia\n\n    # TODO: czy_wyroznienie(self) — True, gdy średnia co najmniej 4.75\n    def czy_wyroznienie(self):\n        ___\n\n# TODO: lista trzech uczniów; w pętli wypisz imię, średnią i czy jest wyróżnienie\nklasa = ___\n",
   "3": "class Uczen:\n    def __init__(self, imie, srednia):\n        self.imie = imie\n        self.srednia = srednia\n\n    def czy_wyroznienie(self):\n        return ___\n\nklasa = [Uczen(\"Ania\", 4.8), Uczen(\"Bartek\", 3.9), ___]\nfor u in klasa:\n    print(u.imie, u.srednia, ___)\n",
   "4": "class Uczen:\n    def __init__(self, imie, srednia):\n        self.imie = imie\n        self.srednia = srednia\n\n    def czy_wyroznienie(self):\n        # porównanie samo daje True albo False\n        return self.srednia >= ___\n\n# obiekty na liście jak każde inne wartości\nklasa = [Uczen(\"Ania\", 4.8), Uczen(\"Bartek\", ___), Uczen(\"Celina\", 5.2)]\nfor u in klasa:\n    print(u.imie, u.___, u.czy_wyroznienie())\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-klasy-06",
  "temat": "klasy",
  "title": "Ceny aut w salonie",
  "difficulty": "easy",
  "html": "<p>Salon samochodowy pokazuje klientom ceny brutto, a w systemie trzyma ceny netto. Stawka VAT (<b>23%</b>) jest ta sama dla wszystkich aut — gdyby się zmieniła, chcesz ją poprawić w jednym miejscu, a nie przy każdym aucie.</p><p>Ile kosztują brutto auta za <b>50 000</b> i <b>80 000 zł</b> netto?</p><p><b>Dane:</b> brak — ceny netto podajesz przy tworzeniu obiektów.</p><p><b>Odpowiedz:</b> dwie ceny brutto bez miejsc po przecinku + jedno zdanie wniosku.</p>",
  "starter": "class Auto:\n    # TODO: wspólna stawka VAT dla wszystkich aut (zapis pod class, poza __init__)\n    VAT = ___\n\n    def __init__(self, netto):\n        self.netto = netto\n\n    # TODO: brutto(self) = netto · (1 + VAT)\n\n# TODO: wypisz ceny brutto aut za 50000 i 80000 zł netto (bez miejsc po przecinku)\n",
  "solution": "class Auto:\n    VAT = 0.23                     # wspólne dla wszystkich aut\n\n    def __init__(self, netto):\n        self.netto = netto\n\n    def brutto(self):\n        return self.netto * (1 + Auto.VAT)\n\nfor a in [Auto(50000), Auto(80000)]:\n    print(f\"{a.brutto():.0f} zł\")\n",
  "wynik": "61500 zł\n98400 zł\n",
  "kompendium": [
   "klasy-obiekty-atrybuty-ref",
   "pojecie-klasa"
  ],
  "wykres": false,
  "sytuacja": "<p>Salon samochodowy pokazuje klientom ceny brutto, a w systemie trzyma ceny netto. Stawka VAT (<b>23%</b>) jest ta sama dla wszystkich aut — gdyby się zmieniła, chcesz ją poprawić w jednym miejscu, a nie przy każdym aucie.</p><p>Ile kosztują brutto auta za <b>50 000</b> i <b>80 000 zł</b> netto?</p>",
  "dane": "brak — ceny netto podajesz przy tworzeniu obiektów.",
  "odpowiedz": "dwie ceny brutto bez miejsc po przecinku + jedno zdanie wniosku.",
  "wniosek": "Auta kosztują brutto 61500 i 98400 zł; stawka VAT siedzi w jednym miejscu — wspólnym dla wszystkich aut.",
  "stopnie": {
   "1": "",
   "2": "class Auto:\n    # TODO: wspólna stawka VAT dla wszystkich aut (zapis pod class, poza __init__)\n    VAT = ___\n\n    def __init__(self, netto):\n        self.netto = netto\n\n    # TODO: brutto(self) = netto · (1 + VAT)\n\n# TODO: wypisz ceny brutto aut za 50000 i 80000 zł netto (bez miejsc po przecinku)\n",
   "3": "class Auto:\n    VAT = 0.23\n\n    def __init__(self, netto):\n        self.netto = netto\n\n    def brutto(self):\n        return self.netto * (1 + ___)\n\nfor a in [Auto(50000), Auto(80000)]:\n    print(f\"{a.brutto():___} zł\")\n",
   "4": "class Auto:\n    # atrybut klasy: jeden dla wszystkich obiektów\n    VAT = ___\n\n    def __init__(self, netto):\n        self.netto = netto\n\n    def brutto(self):\n        # do atrybutu klasy sięgamy przez nazwę klasy: Auto.VAT\n        return self.netto * (1 + Auto.___)\n\nfor a in [Auto(50000), Auto(___)]:\n    # :.0f = bez miejsc po przecinku\n    print(f\"{a.___():.0f} zł\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-klasy-07",
  "temat": "klasy",
  "title": "Zwierzęta w grze dla dzieci",
  "difficulty": "medium",
  "html": "<p>Robisz grę dla dzieci: każde zwierzę się przedstawia — „Jestem Reksio i mówię: hau”. Część wspólna (imię, przedstawianie się) jest taka sama dla wszystkich zwierząt, różni się tylko głos. Nie chcesz pisać tego samego kodu dla każdego gatunku.</p><p>Co powiedzą pies Reksio i kot Mruczek?</p><p><b>Dane:</b> brak — imiona podajesz przy tworzeniu obiektów.</p><p><b>Odpowiedz:</b> dwie linijki z przedstawieniem się + jedno zdanie wniosku.</p>",
  "starter": "class Zwierze:\n    def __init__(self, imie):\n        self.imie = imie\n\n    def przedstaw(self):\n        return f\"Jestem {self.imie} i mówię: {self.glos()}\"\n\n# TODO: Pies dziedziczy po Zwierze; jego glos(self) zwraca \"hau\"\nclass Pies(Zwierze):\n    ___\n\n# TODO: Kot dziedziczy po Zwierze; jego glos(self) zwraca \"miau\"\n\n# TODO: utwórz psa Reksio i kota Mruczek i wypisz przedstaw() obu\n",
  "solution": "class Zwierze:\n    def __init__(self, imie):\n        self.imie = imie\n\n    def przedstaw(self):\n        return f\"Jestem {self.imie} i mówię: {self.glos()}\"\n\nclass Pies(Zwierze):\n    def glos(self):\n        return \"hau\"\n\nclass Kot(Zwierze):\n    def glos(self):\n        return \"miau\"\n\nfor z in [Pies(\"Reksio\"), Kot(\"Mruczek\")]:\n    print(z.przedstaw())\n",
  "wynik": "Jestem Reksio i mówię: hau\nJestem Mruczek i mówię: miau\n",
  "kompendium": [
   "metody-dziedziczenie-ref"
  ],
  "wykres": false,
  "sytuacja": "<p>Robisz grę dla dzieci: każde zwierzę się przedstawia — „Jestem Reksio i mówię: hau”. Część wspólna (imię, przedstawianie się) jest taka sama dla wszystkich zwierząt, różni się tylko głos. Nie chcesz pisać tego samego kodu dla każdego gatunku.</p><p>Co powiedzą pies Reksio i kot Mruczek?</p>",
  "dane": "brak — imiona podajesz przy tworzeniu obiektów.",
  "odpowiedz": "dwie linijki z przedstawieniem się + jedno zdanie wniosku.",
  "wniosek": "Reksio mówi „hau”, a Mruczek „miau”; sposób przedstawiania się napisałem raz, w klasie ogólnej Zwierze.",
  "stopnie": {
   "1": "",
   "2": "class Zwierze:\n    def __init__(self, imie):\n        self.imie = imie\n\n    def przedstaw(self):\n        return f\"Jestem {self.imie} i mówię: {self.glos()}\"\n\n# TODO: Pies dziedziczy po Zwierze; jego glos(self) zwraca \"hau\"\nclass Pies(Zwierze):\n    ___\n\n# TODO: Kot dziedziczy po Zwierze; jego glos(self) zwraca \"miau\"\n\n# TODO: utwórz psa Reksio i kota Mruczek i wypisz przedstaw() obu\n",
   "3": "class Zwierze:\n    def __init__(self, imie):\n        self.imie = imie\n\n    def przedstaw(self):\n        return f\"Jestem {self.imie} i mówię: {self.glos()}\"\n\nclass Pies(Zwierze):\n    def glos(self):\n        return \"hau\"\n\nclass Kot(___):\n    def glos(self):\n        return ___\n\nfor z in [Pies(\"Reksio\"), Kot(\"Mruczek\")]:\n    print(z.___())\n",
   "4": "class Zwierze:\n    def __init__(self, imie):\n        self.imie = imie\n\n    # wspólne dla wszystkich; głos weźmie z klasy konkretnego zwierzęcia\n    def przedstaw(self):\n        return f\"Jestem {self.imie} i mówię: {self.glos()}\"\n\n# Pies(Zwierze) = Pies dziedziczy wszystko po Zwierze\nclass Pies(___):\n    def glos(self):\n        return \"hau\"\n\nclass Kot(Zwierze):\n    def ___(self):\n        return \"miau\"\n\nfor z in [Pies(\"Reksio\"), ___(\"Mruczek\")]:\n    print(z.przedstaw())\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-klasy-08",
  "temat": "klasy",
  "title": "Roczne zarobki kierownika",
  "difficulty": "medium",
  "html": "<p>Kadry liczą roczne zarobki: pracownik dostaje pensję × 12, a kierownik tak samo, plus roczną premię. Ola zarabia <b>6000 zł</b> miesięcznie, kierownik Jan <b>9000 zł</b> i ma <b>15 000 zł</b> premii. Kod kierownika ma korzystać z tego, co już jest u zwykłego pracownika — bez przepisywania.</p><p>Ile każde z nich zarobi w roku?</p><p><b>Dane:</b> brak — dane podajesz przy tworzeniu obiektów.</p><p><b>Odpowiedz:</b> roczne zarobki Oli i Jana + jedno zdanie wniosku.</p>",
  "starter": "class Pracownik:\n    def __init__(self, imie, pensja):\n        self.imie = imie\n        self.pensja = pensja\n\n    def roczne(self):\n        return self.pensja * 12\n\n# TODO: Kierownik dziedziczy po Pracownik; w __init__ wywołaj __init__ rodzica\n#   (super()) i dopisz premię; roczne() = roczne rodzica + premia\nclass Kierownik(Pracownik):\n    ___\n\n# TODO: wypisz roczne zarobki Oli (6000) i Jana (9000, premia 15000)\n",
  "solution": "class Pracownik:\n    def __init__(self, imie, pensja):\n        self.imie = imie\n        self.pensja = pensja\n\n    def roczne(self):\n        return self.pensja * 12\n\nclass Kierownik(Pracownik):\n    def __init__(self, imie, pensja, premia):\n        super().__init__(imie, pensja)      # część wspólna z rodzica\n        self.premia = premia\n\n    def roczne(self):\n        return super().roczne() + self.premia\n\nprint(Pracownik(\"Ola\", 6000).roczne())\nprint(Kierownik(\"Jan\", 9000, 15000).roczne())\n",
  "wynik": "72000\n123000\n",
  "kompendium": [
   "metody-dziedziczenie-ref"
  ],
  "wykres": false,
  "sytuacja": "<p>Kadry liczą roczne zarobki: pracownik dostaje pensję × 12, a kierownik tak samo, plus roczną premię. Ola zarabia <b>6000 zł</b> miesięcznie, kierownik Jan <b>9000 zł</b> i ma <b>15 000 zł</b> premii. Kod kierownika ma korzystać z tego, co już jest u zwykłego pracownika — bez przepisywania.</p><p>Ile każde z nich zarobi w roku?</p>",
  "dane": "brak — dane podajesz przy tworzeniu obiektów.",
  "odpowiedz": "roczne zarobki Oli i Jana + jedno zdanie wniosku.",
  "wniosek": "Ola zarobi w roku 72000 zł, a Jan 123000 zł — z czego premia to 15 000 zł.",
  "stopnie": {
   "1": "",
   "2": "class Pracownik:\n    def __init__(self, imie, pensja):\n        self.imie = imie\n        self.pensja = pensja\n\n    def roczne(self):\n        return self.pensja * 12\n\n# TODO: Kierownik dziedziczy po Pracownik; w __init__ wywołaj __init__ rodzica\n#   (super()) i dopisz premię; roczne() = roczne rodzica + premia\nclass Kierownik(Pracownik):\n    ___\n\n# TODO: wypisz roczne zarobki Oli (6000) i Jana (9000, premia 15000)\n",
   "3": "class Pracownik:\n    def __init__(self, imie, pensja):\n        self.imie = imie\n        self.pensja = pensja\n\n    def roczne(self):\n        return self.pensja * 12\n\nclass Kierownik(Pracownik):\n    def __init__(self, imie, pensja, premia):\n        super().__init__(___, ___)\n        self.premia = premia\n\n    def roczne(self):\n        return ___ + self.premia\n\nprint(Pracownik(\"Ola\", 6000).roczne())\nprint(Kierownik(\"Jan\", 9000, 15000).roczne())\n",
   "4": "class Pracownik:\n    def __init__(self, imie, pensja):\n        self.imie = imie\n        self.pensja = pensja\n\n    def roczne(self):\n        return self.pensja * ___\n\nclass Kierownik(Pracownik):\n    def __init__(self, imie, pensja, premia):\n        # super() = „rodzic” — jego __init__ zapisze imię i pensję\n        ___().__init__(imie, pensja)\n        self.premia = premia\n\n    def roczne(self):\n        # roczne rodzica (pensja × 12) plus premia\n        return super().___() + self.premia\n\nprint(Pracownik(\"Ola\", 6000).roczne())\nprint(Kierownik(\"Jan\", 9000, ___).roczne())\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-klasy-09",
  "temat": "klasy",
  "title": "Termometr, który pokazał -300°C",
  "difficulty": "medium",
  "html": "<p>Czujnik w laboratorium przysłał dwa pomiary: <b>21,5°C</b> i <b>-300°C</b>. Ten drugi jest niemożliwy — nic nie może być zimniejsze niż zero absolutne (<b>-273,15°C</b>). Obiekt pomiaru ma od razu odrzucić taką wartość, zamiast liczyć z nią dalej.</p><p>Ile to kelwinów (°C + 273,15) i co się stanie z błędnym pomiarem?</p><p><b>Dane:</b> brak — temperatury podajesz przy tworzeniu obiektów.</p><p><b>Odpowiedz:</b> kelwiny dla poprawnego pomiaru (2 miejsca po przecinku) i komunikat błędu dla złego + jedno zdanie wniosku.</p>",
  "starter": "class Pomiar:\n    # TODO: w __init__: dla temperatury poniżej -273.15 zgłoś ValueError, w innym razie zapisz ją\n    def __init__(self, stopnie):\n        ___\n\n    # TODO: na_kelwiny(self) = stopnie + 273.15\n\n# TODO: dla 21.5 i -300 spróbuj utworzyć pomiar i wypisać kelwiny; przy błędzie — komunikat\n",
  "solution": "class Pomiar:\n    def __init__(self, stopnie):\n        if stopnie < -273.15:\n            raise ValueError(\"poniżej zera absolutnego\")\n        self.stopnie = stopnie\n\n    def na_kelwiny(self):\n        return self.stopnie + 273.15\n\nfor s in [21.5, -300]:\n    try:\n        print(f\"{Pomiar(s).na_kelwiny():.2f} K\")\n    except ValueError as e:\n        print(\"Błąd:\", e)\n",
  "wynik": "294.65 K\nBłąd: poniżej zera absolutnego\n",
  "kompendium": [
   "klasy-obiekty-atrybuty-ref",
   "pojecie-klasa",
   "lex-py-k-wyjatki"
  ],
  "wykres": false,
  "sytuacja": "<p>Czujnik w laboratorium przysłał dwa pomiary: <b>21,5°C</b> i <b>-300°C</b>. Ten drugi jest niemożliwy — nic nie może być zimniejsze niż zero absolutne (<b>-273,15°C</b>). Obiekt pomiaru ma od razu odrzucić taką wartość, zamiast liczyć z nią dalej.</p><p>Ile to kelwinów (°C + 273,15) i co się stanie z błędnym pomiarem?</p>",
  "dane": "brak — temperatury podajesz przy tworzeniu obiektów.",
  "odpowiedz": "kelwiny dla poprawnego pomiaru (2 miejsca po przecinku) i komunikat błędu dla złego + jedno zdanie wniosku.",
  "wniosek": "21,5°C to 294.65 K, a pomiar -300°C został odrzucony już przy tworzeniu — „poniżej zera absolutnego”.",
  "stopnie": {
   "1": "",
   "2": "class Pomiar:\n    # TODO: w __init__: dla temperatury poniżej -273.15 zgłoś ValueError, w innym razie zapisz ją\n    def __init__(self, stopnie):\n        ___\n\n    # TODO: na_kelwiny(self) = stopnie + 273.15\n\n# TODO: dla 21.5 i -300 spróbuj utworzyć pomiar i wypisać kelwiny; przy błędzie — komunikat\n",
   "3": "class Pomiar:\n    def __init__(self, stopnie):\n        if stopnie < -273.15:\n            raise ___(\"poniżej zera absolutnego\")\n        self.stopnie = stopnie\n\n    def na_kelwiny(self):\n        return ___\n\nfor s in [21.5, -300]:\n    try:\n        print(f\"{Pomiar(s).na_kelwiny():.2f} K\")\n    except ValueError as e:\n        print(\"Błąd:\", ___)\n",
   "4": "class Pomiar:\n    def __init__(self, stopnie):\n        # sprawdzenie PRZED zapisaniem danych\n        if stopnie < ___:\n            raise ValueError(\"poniżej zera absolutnego\")\n        self.stopnie = stopnie\n\n    def na_kelwiny(self):\n        return self.stopnie + ___\n\nfor s in [21.5, -300]:\n    try:\n        print(f\"{Pomiar(s).___():.2f} K\")\n    except ___ as e:\n        print(\"Błąd:\", e)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-klasy-10",
  "temat": "klasy",
  "title": "Koszyk w sklepie internetowym",
  "difficulty": "medium",
  "html": "<p>Budujesz koszyk do sklepu internetowego. Klient dodaje: <b>chleb 4,50 zł × 2</b>, <b>ser 18 zł × 1</b> i <b>sok 6,20 zł × 3</b>. Koszyk ma pamiętać pozycje, liczyć sumę i mówić, ile sztuk jest w środku.</p><p>Ile klient zapłaci i ile sztuk ma w koszyku?</p><p><b>Dane:</b> brak — produkty dodajesz metodą koszyka.</p><p><b>Odpowiedz:</b> suma z groszami i liczba sztuk + jedno zdanie wniosku.</p>",
  "starter": "class Koszyk:\n    def __init__(self):\n        self.pozycje = []\n\n    # TODO: dodaj(self, nazwa, cena, ile=1) — dopisz krotkę (nazwa, cena, ile) do listy pozycji\n    def dodaj(self, nazwa, cena, ile=1):\n        ___\n\n    # TODO: suma(self) — łączna kwota (cena × ile dla każdej pozycji)\n\n    # TODO: __len__(self) — liczba sztuk (wtedy działa len(koszyk))\n\n# TODO: dodaj trzy produkty i wypisz sumę (z groszami) oraz liczbę sztuk\n",
  "solution": "class Koszyk:\n    def __init__(self):\n        self.pozycje = []\n\n    def dodaj(self, nazwa, cena, ile=1):\n        self.pozycje.append((nazwa, cena, ile))\n\n    def suma(self):\n        return sum(c * i for _, c, i in self.pozycje)\n\n    def __len__(self):\n        return sum(i for _, _, i in self.pozycje)\n\nk = Koszyk()\nk.dodaj(\"chleb\", 4.5, 2)\nk.dodaj(\"ser\", 18)\nk.dodaj(\"sok\", 6.2, 3)\nprint(f\"Suma: {k.suma():.2f} zł\")\nprint(\"Sztuk:\", len(k))\n",
  "wynik": "Suma: 45.60 zł\nSztuk: 6\n",
  "kompendium": [
   "metody-specjalne-i-kompozycja-ref"
  ],
  "wykres": false,
  "sytuacja": "<p>Budujesz koszyk do sklepu internetowego. Klient dodaje: <b>chleb 4,50 zł × 2</b>, <b>ser 18 zł × 1</b> i <b>sok 6,20 zł × 3</b>. Koszyk ma pamiętać pozycje, liczyć sumę i mówić, ile sztuk jest w środku.</p><p>Ile klient zapłaci i ile sztuk ma w koszyku?</p>",
  "dane": "brak — produkty dodajesz metodą koszyka.",
  "odpowiedz": "suma z groszami i liczba sztuk + jedno zdanie wniosku.",
  "wniosek": "W koszyku jest 6 sztuk za 45.60 zł.",
  "stopnie": {
   "1": "",
   "2": "class Koszyk:\n    def __init__(self):\n        self.pozycje = []\n\n    # TODO: dodaj(self, nazwa, cena, ile=1) — dopisz krotkę (nazwa, cena, ile) do listy pozycji\n    def dodaj(self, nazwa, cena, ile=1):\n        ___\n\n    # TODO: suma(self) — łączna kwota (cena × ile dla każdej pozycji)\n\n    # TODO: __len__(self) — liczba sztuk (wtedy działa len(koszyk))\n\n# TODO: dodaj trzy produkty i wypisz sumę (z groszami) oraz liczbę sztuk\n",
   "3": "class Koszyk:\n    def __init__(self):\n        self.pozycje = []\n\n    def dodaj(self, nazwa, cena, ile=1):\n        self.pozycje.append((nazwa, cena, ile))\n\n    def suma(self):\n        return sum(___ for _, c, i in self.pozycje)\n\n    def __len__(self):\n        return sum(___ for _, _, i in self.pozycje)\n\nk = Koszyk()\nk.dodaj(\"chleb\", 4.5, 2)\nk.dodaj(\"ser\", 18)\nk.dodaj(___, ___, ___)\nprint(f\"Suma: {k.suma():.2f} zł\")\nprint(\"Sztuk:\", len(k))\n",
   "4": "class Koszyk:\n    def __init__(self):\n        # pusta lista na pozycje — każdy koszyk ma swoją\n        self.pozycje = ___\n\n    def dodaj(self, nazwa, cena, ile=1):\n        self.pozycje.append((nazwa, cena, ___))\n\n    def suma(self):\n        # _ = nazwa (niepotrzebna), c = cena, i = ile\n        return sum(c * i for _, c, i in self.___)\n\n    # __len__ sprawia, że działa len(koszyk)\n    def ___(self):\n        return sum(i for _, _, i in self.pozycje)\n\nk = Koszyk()\nk.dodaj(\"chleb\", 4.5, 2)\nk.dodaj(\"ser\", 18)\nk.dodaj(\"sok\", 6.2, 3)\nprint(f\"Suma: {k.suma():.2f} zł\")\nprint(\"Sztuk:\", ___(k))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-klasy-11",
  "temat": "klasy",
  "title": "Kolejne numery zamówień",
  "difficulty": "medium",
  "html": "<p>Każde nowe zamówienie w sklepie ma dostać kolejny numer: #1, #2, #3… Numer ma się nadawać sam przy tworzeniu zamówienia — nikt nie chce pilnować tego ręcznie. Dziś przyszły zamówienia na <b>120, 45 i 300 zł</b>.</p><p>Jakie numery dostały i ile jest wszystkich zamówień?</p><p><b>Dane:</b> brak — kwoty podajesz przy tworzeniu obiektów.</p><p><b>Odpowiedz:</b> numer i kwota każdego zamówienia oraz liczba wszystkich + jedno zdanie wniosku.</p>",
  "starter": "class Zamowienie:\n    # TODO: wspólny licznik dla wszystkich zamówień (atrybut klasy), na start 0\n    licznik = ___\n\n    # TODO: w __init__: zwiększ wspólny licznik, zapisz numer = licznik i kwotę\n    def __init__(self, kwota):\n        ___\n\n# TODO: utwórz zamówienia na 120, 45 i 300 zł; wypisz numer i kwotę każdego i liczbę wszystkich\n",
  "solution": "class Zamowienie:\n    licznik = 0\n\n    def __init__(self, kwota):\n        Zamowienie.licznik += 1\n        self.numer = Zamowienie.licznik\n        self.kwota = kwota\n\nzam = [Zamowienie(k) for k in [120, 45, 300]]\nfor z in zam:\n    print(f\"#{z.numer}: {z.kwota} zł\")\nprint(\"Wszystkich:\", Zamowienie.licznik)\n",
  "wynik": "#1: 120 zł\n#2: 45 zł\n#3: 300 zł\nWszystkich: 3\n",
  "kompendium": [
   "klasy-obiekty-atrybuty-ref",
   "pojecie-klasa"
  ],
  "wykres": false,
  "sytuacja": "<p>Każde nowe zamówienie w sklepie ma dostać kolejny numer: #1, #2, #3… Numer ma się nadawać sam przy tworzeniu zamówienia — nikt nie chce pilnować tego ręcznie. Dziś przyszły zamówienia na <b>120, 45 i 300 zł</b>.</p><p>Jakie numery dostały i ile jest wszystkich zamówień?</p>",
  "dane": "brak — kwoty podajesz przy tworzeniu obiektów.",
  "odpowiedz": "numer i kwota każdego zamówienia oraz liczba wszystkich + jedno zdanie wniosku.",
  "wniosek": "Zamówienia dostały numery od #1 do #3 same, w kolejności tworzenia; razem są 3.",
  "stopnie": {
   "1": "",
   "2": "class Zamowienie:\n    # TODO: wspólny licznik dla wszystkich zamówień (atrybut klasy), na start 0\n    licznik = ___\n\n    # TODO: w __init__: zwiększ wspólny licznik, zapisz numer = licznik i kwotę\n    def __init__(self, kwota):\n        ___\n\n# TODO: utwórz zamówienia na 120, 45 i 300 zł; wypisz numer i kwotę każdego i liczbę wszystkich\n",
   "3": "class Zamowienie:\n    licznik = 0\n\n    def __init__(self, kwota):\n        Zamowienie.licznik += 1\n        self.numer = ___\n        self.kwota = kwota\n\nzam = [Zamowienie(k) for k in [120, 45, 300]]\nfor z in zam:\n    print(f\"#{z.numer}: {___} zł\")\nprint(\"Wszystkich:\", ___)\n",
   "4": "class Zamowienie:\n    licznik = 0\n\n    def __init__(self, kwota):\n        # licznik klasy — wspólny, więc rośnie z każdym nowym zamówieniem\n        Zamowienie.licznik += ___\n        self.numer = Zamowienie.licznik\n        self.kwota = ___\n\nzam = [Zamowienie(k) for k in [120, 45, 300]]\nfor z in zam:\n    print(f\"#{z.___}: {z.kwota} zł\")\nprint(\"Wszystkich:\", Zamowienie.___)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-klasy-12",
  "temat": "klasy",
  "title": "Wektory w grze komputerowej",
  "difficulty": "hard",
  "html": "<p>W grze statek ma prędkość zapisaną jako wektor <b>(3, 4)</b>, a wiatr spycha go wektorem <b>(1, -2)</b>. Chcesz pisać po prostu <code>a + b</code> i <code>a * 2</code> (dopalacz), jak na liczbach, i znać długość wektora (szybkość statku).</p><p>Jaki jest wektor wypadkowy, wektor z dopalaczem i jak szybko leci statek?</p><p><b>Dane:</b> brak — współrzędne podajesz przy tworzeniu obiektów; długość = √(x² + y²).</p><p><b>Odpowiedz:</b> a + b, a * 2 i długość a + jedno zdanie wniosku.</p>",
  "starter": "class Wektor:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\n    def __repr__(self):\n        return f\"Wektor({self.x}, {self.y})\"\n\n    # TODO: __add__(self, inny) — nowy Wektor z sumą współrzędnych (wtedy działa a + b)\n    def __add__(self, inny):\n        ___\n\n    # TODO: __mul__(self, k) — nowy Wektor ze współrzędnymi razy k (wtedy działa a * 2)\n\n    # TODO: dlugosc(self) = pierwiastek z (x² + y²)\n\na, b = Wektor(3, 4), Wektor(1, -2)\n# TODO: wypisz a + b, a * 2 i długość a\n",
  "solution": "class Wektor:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\n    def __repr__(self):\n        return f\"Wektor({self.x}, {self.y})\"\n\n    def __add__(self, inny):\n        return Wektor(self.x + inny.x, self.y + inny.y)\n\n    def __mul__(self, k):\n        return Wektor(self.x * k, self.y * k)\n\n    def dlugosc(self):\n        return (self.x ** 2 + self.y ** 2) ** 0.5\n\na, b = Wektor(3, 4), Wektor(1, -2)\nprint(a + b)\nprint(a * 2)\nprint(a.dlugosc())\n",
  "wynik": "Wektor(4, 2)\nWektor(6, 8)\n5.0\n",
  "kompendium": [
   "metody-specjalne-i-kompozycja-ref",
   "pojecie-wektor"
  ],
  "wykres": false,
  "sytuacja": "<p>W grze statek ma prędkość zapisaną jako wektor <b>(3, 4)</b>, a wiatr spycha go wektorem <b>(1, -2)</b>. Chcesz pisać po prostu <code>a + b</code> i <code>a * 2</code> (dopalacz), jak na liczbach, i znać długość wektora (szybkość statku).</p><p>Jaki jest wektor wypadkowy, wektor z dopalaczem i jak szybko leci statek?</p>",
  "dane": "brak — współrzędne podajesz przy tworzeniu obiektów; długość = √(x² + y²).",
  "odpowiedz": "a + b, a * 2 i długość a + jedno zdanie wniosku.",
  "wniosek": "Z wiatrem statek leci wektorem Wektor(4, 2), z dopalaczem Wektor(6, 8), a jego szybkość to 5.0.",
  "stopnie": {
   "1": "",
   "2": "class Wektor:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\n    def __repr__(self):\n        return f\"Wektor({self.x}, {self.y})\"\n\n    # TODO: __add__(self, inny) — nowy Wektor z sumą współrzędnych (wtedy działa a + b)\n    def __add__(self, inny):\n        ___\n\n    # TODO: __mul__(self, k) — nowy Wektor ze współrzędnymi razy k (wtedy działa a * 2)\n\n    # TODO: dlugosc(self) = pierwiastek z (x² + y²)\n\na, b = Wektor(3, 4), Wektor(1, -2)\n# TODO: wypisz a + b, a * 2 i długość a\n",
   "3": "class Wektor:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\n    def __repr__(self):\n        return f\"Wektor({self.x}, {self.y})\"\n\n    def __add__(self, inny):\n        return Wektor(self.x + inny.x, ___)\n\n    def __mul__(self, k):\n        return Wektor(___, ___)\n\n    def dlugosc(self):\n        return ___\n\na, b = Wektor(3, 4), Wektor(1, -2)\nprint(a + b)\nprint(a * 2)\nprint(a.dlugosc())\n",
   "4": "class Wektor:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\n    def __repr__(self):\n        return f\"Wektor({self.x}, {self.y})\"\n\n    # __add__ = co ma zrobić znak +\n    def __add__(self, inny):\n        return Wektor(self.x + inny.x, self.y + inny.___)\n\n    # __mul__ = co ma zrobić znak *\n    def ___(self, k):\n        return Wektor(self.x * k, self.y * k)\n\n    def dlugosc(self):\n        # ** 0.5 = pierwiastek\n        return (self.x ** 2 + self.y ** 2) ** ___\n\na, b = Wektor(3, 4), Wektor(1, -2)\nprint(a ___ b)\nprint(a * 2)\nprint(a.dlugosc())\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-klasy-13",
  "temat": "klasy",
  "title": "Najprostszy wycenacz mieszkań",
  "difficulty": "hard",
  "html": "<p>Pośrednik zna metraże i ceny 5 sprzedanych mieszkań. Chce prostego „modelu”: najpierw <b>uczy się</b> średniej ceny za metr (suma cen / suma metraży), a potem <b>przewiduje</b> cenę dla nowych mieszkań — tak samo, jak robią to modele w bibliotekach ML (fit, potem predict).</p><p>Ile wyceni mieszkania <b>40 m²</b> i <b>70 m²</b>?</p><p><b>Dane:</b> listy <code>X</code> (metraże) i <code>y</code> (ceny w tys. zł) w kodzie startowym.</p><p><b>Odpowiedz:</b> stawka za m² (2 miejsca po przecinku) i lista dwóch wycen (1 miejsce) + jedno zdanie wniosku.</p>",
  "starter": "X = [30, 45, 52, 60, 75]\ny = [300, 410, 480, 540, 690]\n\nclass ModelCenaZaMetr:\n    # TODO: fit(self, X, y): policz stawkę = suma cen / suma metraży, zapisz w self.stawka, zwróć self\n    def fit(self, X, y):\n        ___\n\n    # TODO: predict(self, X): lista przewidywań = metraż × stawka\n\n# TODO: wytrenuj model, wypisz stawkę i wyceny dla 40 i 70 m² (1 miejsce po przecinku)\n",
  "solution": "X = [30, 45, 52, 60, 75]\ny = [300, 410, 480, 540, 690]\n\nclass ModelCenaZaMetr:\n    def fit(self, X, y):\n        self.stawka = sum(y) / sum(X)    # „nauka” = policzenie stawki\n        return self\n\n    def predict(self, X):\n        return [x * self.stawka for x in X]\n\nm = ModelCenaZaMetr().fit(X, y)\nprint(f\"Stawka: {m.stawka:.2f} tys. zł/m²\")\nprint([round(p, 1) for p in m.predict([40, 70])])\n",
  "wynik": "Stawka: 9.24 tys. zł/m²\n[369.5, 646.6]\n",
  "kompendium": [
   "klasy-obiekty-atrybuty-ref",
   "pojecie-klasa"
  ],
  "wykres": false,
  "sytuacja": "<p>Pośrednik zna metraże i ceny 5 sprzedanych mieszkań. Chce prostego „modelu”: najpierw <b>uczy się</b> średniej ceny za metr (suma cen / suma metraży), a potem <b>przewiduje</b> cenę dla nowych mieszkań — tak samo, jak robią to modele w bibliotekach ML (fit, potem predict).</p><p>Ile wyceni mieszkania <b>40 m²</b> i <b>70 m²</b>?</p>",
  "dane": "listy <code>X</code> (metraże) i <code>y</code> (ceny w tys. zł) w kodzie startowym.",
  "odpowiedz": "stawka za m² (2 miejsca po przecinku) i lista dwóch wycen (1 miejsce) + jedno zdanie wniosku.",
  "wniosek": "Model nauczył się stawki 9.24 tys. zł/m² i wycenia 40 m² na 369.5 tys., a 70 m² na 646.6 tys. zł.",
  "stopnie": {
   "1": "X = [30, 45, 52, 60, 75]\ny = [300, 410, 480, 540, 690]\n\n",
   "2": "X = [30, 45, 52, 60, 75]\ny = [300, 410, 480, 540, 690]\n\nclass ModelCenaZaMetr:\n    # TODO: fit(self, X, y): policz stawkę = suma cen / suma metraży, zapisz w self.stawka, zwróć self\n    def fit(self, X, y):\n        ___\n\n    # TODO: predict(self, X): lista przewidywań = metraż × stawka\n\n# TODO: wytrenuj model, wypisz stawkę i wyceny dla 40 i 70 m² (1 miejsce po przecinku)\n",
   "3": "X = [30, 45, 52, 60, 75]\ny = [300, 410, 480, 540, 690]\n\nclass ModelCenaZaMetr:\n    def fit(self, X, y):\n        self.stawka = ___\n        return self\n\n    def predict(self, X):\n        return [___ for x in X]\n\nm = ModelCenaZaMetr().fit(X, y)\nprint(f\"Stawka: {m.stawka:.2f} tys. zł/m²\")\nprint([round(p, 1) for p in m.predict([___, ___])])\n",
   "4": "X = [30, 45, 52, 60, 75]\ny = [300, 410, 480, 540, 690]\n\nclass ModelCenaZaMetr:\n    def fit(self, X, y):\n        # „nauka” = policzenie stawki za metr\n        self.stawka = sum(y) / ___(X)\n        # zwrócenie self pozwala pisać Model().fit(...) w jednej linijce\n        return ___\n\n    def predict(self, X):\n        return [x * self.___ for x in X]\n\nm = ModelCenaZaMetr().fit(X, y)\nprint(f\"Stawka: {m.stawka:.2f} tys. zł/m²\")\nprint([round(p, 1) for p in m.___([40, 70])])\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-klasy-14",
  "temat": "klasy",
  "title": "Która oferta pracy jest najlepsza?",
  "difficulty": "hard",
  "html": "<p>Masz trzy oferty pracy: <b>Alfa</b> (7200 zł, dojazd 40 min), <b>Beta</b> (7200 zł, 15 min) i <b>Gamma</b> (8100 zł, 55 min). Dla Ciebie ważniejsza jest pensja; przy równej pensji wygrywa krótszy dojazd. Chcesz, żeby zwykłe sortowanie i <code>max</code> działały na ofertach według tej reguły.</p><p>Jak ułożą się oferty od najgorszej i która wygrywa?</p><p><b>Dane:</b> brak — oferty tworzysz w kodzie (firma, pensja, dojazd w min).</p><p><b>Odpowiedz:</b> oferty od najgorszej i najlepsza oferta + jedno zdanie wniosku.</p>",
  "starter": "class Oferta:\n    def __init__(self, firma, pensja, dojazd):\n        self.firma, self.pensja, self.dojazd = firma, pensja, dojazd\n\n    def __repr__(self):\n        return self.firma\n\n    # TODO: __lt__(self, inna) — „gorsza” (mniejsza): niższa pensja,\n    #   a przy równej pensji — dłuższy dojazd\n    def __lt__(self, inna):\n        ___\n\noferty = [Oferta(\"Alfa\", 7200, 40), Oferta(\"Beta\", 7200, 15), Oferta(\"Gamma\", 8100, 55)]\n# TODO: wypisz oferty posortowane od najgorszej i najlepszą ofertę\n",
  "solution": "class Oferta:\n    def __init__(self, firma, pensja, dojazd):\n        self.firma, self.pensja, self.dojazd = firma, pensja, dojazd\n\n    def __repr__(self):\n        return self.firma\n\n    def __lt__(self, inna):\n        return (self.pensja, -self.dojazd) < (inna.pensja, -inna.dojazd)\n\noferty = [Oferta(\"Alfa\", 7200, 40), Oferta(\"Beta\", 7200, 15), Oferta(\"Gamma\", 8100, 55)]\nprint(sorted(oferty))\nprint(max(oferty))\n",
  "wynik": "[Alfa, Beta, Gamma]\nGamma\n",
  "kompendium": [
   "metody-specjalne-i-kompozycja-ref"
  ],
  "wykres": false,
  "sytuacja": "<p>Masz trzy oferty pracy: <b>Alfa</b> (7200 zł, dojazd 40 min), <b>Beta</b> (7200 zł, 15 min) i <b>Gamma</b> (8100 zł, 55 min). Dla Ciebie ważniejsza jest pensja; przy równej pensji wygrywa krótszy dojazd. Chcesz, żeby zwykłe sortowanie i <code>max</code> działały na ofertach według tej reguły.</p><p>Jak ułożą się oferty od najgorszej i która wygrywa?</p>",
  "dane": "brak — oferty tworzysz w kodzie (firma, pensja, dojazd w min).",
  "odpowiedz": "oferty od najgorszej i najlepsza oferta + jedno zdanie wniosku.",
  "wniosek": "Kolejność od najgorszej: Alfa, Beta, Gamma — wygrywa Gamma dzięki wyższej pensji, mimo najdłuższego dojazdu; Beta bije Alfę krótszym dojazdem.",
  "stopnie": {
   "1": "",
   "2": "class Oferta:\n    def __init__(self, firma, pensja, dojazd):\n        self.firma, self.pensja, self.dojazd = firma, pensja, dojazd\n\n    def __repr__(self):\n        return self.firma\n\n    # TODO: __lt__(self, inna) — „gorsza” (mniejsza): niższa pensja,\n    #   a przy równej pensji — dłuższy dojazd\n    def __lt__(self, inna):\n        ___\n\noferty = [Oferta(\"Alfa\", 7200, 40), Oferta(\"Beta\", 7200, 15), Oferta(\"Gamma\", 8100, 55)]\n# TODO: wypisz oferty posortowane od najgorszej i najlepszą ofertę\n",
   "3": "class Oferta:\n    def __init__(self, firma, pensja, dojazd):\n        self.firma, self.pensja, self.dojazd = firma, pensja, dojazd\n\n    def __repr__(self):\n        return self.firma\n\n    def __lt__(self, inna):\n        return (self.pensja, ___) < (inna.pensja, ___)\n\noferty = [Oferta(\"Alfa\", 7200, 40), Oferta(\"Beta\", 7200, 15), Oferta(\"Gamma\", 8100, 55)]\nprint(sorted(oferty))\nprint(___(oferty))\n",
   "4": "class Oferta:\n    def __init__(self, firma, pensja, dojazd):\n        self.firma, self.pensja, self.dojazd = firma, pensja, dojazd\n\n    def __repr__(self):\n        return self.firma\n\n    # __lt__ = co znaczy „mniejsza” (<); krotki porównują się od pierwszego elementu\n    # minus przy dojeździe: dłuższy dojazd = „mniejsza” (gorsza) oferta\n    def __lt__(self, inna):\n        return (self.pensja, -self.___) < (inna.pensja, -inna.dojazd)\n\noferty = [Oferta(\"Alfa\", 7200, 40), Oferta(\"Beta\", 7200, 15), Oferta(\"Gamma\", 8100, 55)]\nprint(___(oferty))\nprint(max(oferty))\n"
  }
 }
]);
