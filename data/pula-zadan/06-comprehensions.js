// PULA ZADAŃ (tryb „Bez AI” generatora w Pracowni) — temat: Comprehensions (listy w jednej linijce).
// AUTOGENEROWANE ze specyfikacji; „Ma wyjść” = prawdziwy wydruk rozwiązania wzorcowego. Każde zadanie samodzielne.
window.PULA_ZADAN = (window.PULA_ZADAN || []).concat([
 {
  "type": "exercise",
  "id": "pz-comprehensions-01",
  "temat": "comprehensions",
  "title": "Pola kwadratowych działek",
  "difficulty": "easy",
  "html": "<p>Gmina sprzedaje kwadratowe działki o bokach <b>1, 2, 3, 4, 5 i 6</b> (w dziesiątkach metrów). Urzędnik potrzebuje listy pól wszystkich działek. Kolega twierdzi, że krótki zapis w jednej linijce da to samo co zwykła pętla — sprawdź to.</p><p>Jakie są pola i czy oba sposoby dają ten sam wynik?</p><p><b>Dane:</b> lista <code>liczby</code> (boki działek) w kodzie startowym.</p><p><b>Odpowiedz:</b> lista pól (bok do kwadratu) i True/False „czy zwykła pętla dała to samo” + jedno zdanie wniosku.</p>",
  "starter": "liczby = [1, 2, 3, 4, 5, 6]\n\n# TODO: lista kwadratów w jednej linijce (nawiasy kwadratowe, for w środku)\nkwadraty = ___\nprint(kwadraty)\n\n# TODO: to samo zwykłą pętlą z append — i porównaj obie listy\n",
  "solution": "liczby = [1, 2, 3, 4, 5, 6]\n\nkwadraty = [x ** 2 for x in liczby]\nprint(kwadraty)\n# to samo zwykłą pętlą:\nlista = []\nfor x in liczby:\n    lista.append(x ** 2)\nprint(lista == kwadraty)\n",
  "wynik": "[1, 4, 9, 16, 25, 36]\nTrue\n",
  "kompendium": [
   "list-comprehensions-skladnia-i-transformacja"
  ],
  "wykres": false,
  "sytuacja": "<p>Gmina sprzedaje kwadratowe działki o bokach <b>1, 2, 3, 4, 5 i 6</b> (w dziesiątkach metrów). Urzędnik potrzebuje listy pól wszystkich działek. Kolega twierdzi, że krótki zapis w jednej linijce da to samo co zwykła pętla — sprawdź to.</p><p>Jakie są pola i czy oba sposoby dają ten sam wynik?</p>",
  "dane": "lista <code>liczby</code> (boki działek) w kodzie startowym.",
  "odpowiedz": "lista pól (bok do kwadratu) i True/False „czy zwykła pętla dała to samo” + jedno zdanie wniosku.",
  "wniosek": "Pola to [1, 4, 9, 16, 25, 36]; zwykła pętla daje dokładnie to samo (True), tylko w czterech linijkach zamiast jednej.",
  "stopnie": {
   "1": "liczby = [1, 2, 3, 4, 5, 6]\n\n",
   "2": "liczby = [1, 2, 3, 4, 5, 6]\n\n# TODO: lista kwadratów w jednej linijce (nawiasy kwadratowe, for w środku)\nkwadraty = ___\nprint(kwadraty)\n\n# TODO: to samo zwykłą pętlą z append — i porównaj obie listy\n",
   "3": "liczby = [1, 2, 3, 4, 5, 6]\n\nkwadraty = [x ** 2 for x in ___]\nprint(kwadraty)\nlista = []\nfor x in liczby:\n    lista.append(___)\nprint(lista == ___)\n",
   "4": "liczby = [1, 2, 3, 4, 5, 6]\n\n# [co_zrobić for element in lista]; ** 2 = do kwadratu\nkwadraty = [x ** ___ for x in liczby]\nprint(kwadraty)\nlista = []\nfor x in liczby:\n    # dopisz kwadrat x na koniec listy\n    lista.___(x ** 2)\nprint(lista == kwadraty)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-comprehensions-02",
  "temat": "comprehensions",
  "title": "Ceny brutto na metki",
  "difficulty": "easy",
  "html": "<p>Hurtownia podała ceny <b>netto</b>, a w sklepie na metkach muszą być ceny <b>brutto</b> (z 23% VAT), zaokrąglone do groszy.</p><p>Jakie ceny wydrukujesz na metkach?</p><p><b>Dane:</b> lista <code>netto</code> (zł) w kodzie startowym; brutto = netto × 1,23.</p><p><b>Odpowiedz:</b> lista cen brutto z groszami + jedno zdanie wniosku.</p>",
  "starter": "netto = [10.0, 25.5, 4.2, 99.0]\n\n# TODO: lista cen brutto (netto razy 1.23, zaokrąglone do 2 miejsc) w jednej linijce\nbrutto = ___\n\nprint(brutto)\n",
  "solution": "netto = [10.0, 25.5, 4.2, 99.0]\n\nbrutto = [round(c * 1.23, 2) for c in netto]\nprint(brutto)\n",
  "wynik": "[12.3, 31.36, 5.17, 121.77]\n",
  "kompendium": [
   "list-comprehensions-skladnia-i-transformacja"
  ],
  "wykres": false,
  "sytuacja": "<p>Hurtownia podała ceny <b>netto</b>, a w sklepie na metkach muszą być ceny <b>brutto</b> (z 23% VAT), zaokrąglone do groszy.</p><p>Jakie ceny wydrukujesz na metkach?</p>",
  "dane": "lista <code>netto</code> (zł) w kodzie startowym; brutto = netto × 1,23.",
  "odpowiedz": "lista cen brutto z groszami + jedno zdanie wniosku.",
  "wniosek": "Na metkach będą ceny [12.3, 31.36, 5.17, 121.77] zł — najdroższy produkt kosztuje po doliczeniu VAT 121.77 zł.",
  "stopnie": {
   "1": "netto = [10.0, 25.5, 4.2, 99.0]\n\n",
   "2": "netto = [10.0, 25.5, 4.2, 99.0]\n\n# TODO: lista cen brutto (netto razy 1.23, zaokrąglone do 2 miejsc) w jednej linijce\nbrutto = ___\n\nprint(brutto)\n",
   "3": "netto = [10.0, 25.5, 4.2, 99.0]\n\nbrutto = [round(___, 2) for c in netto]\nprint(___)\n",
   "4": "netto = [10.0, 25.5, 4.2, 99.0]\n\n# round(liczba, 2) = do groszy; c to kolejna cena z listy netto\nbrutto = [round(c * ___, 2) for c in ___]\nprint(brutto)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-comprehensions-03",
  "temat": "comprehensions",
  "title": "Duże zamówienia do szefa",
  "difficulty": "easy",
  "html": "<p>Szef chce osobiście zadzwonić do klientów, którzy złożyli zamówienie na <b>ponad 100 zł</b>. Masz wartości zamówień z dzisiaj.</p><p>Które to zamówienia, ile ich jest i na jaką łączną kwotę?</p><p><b>Dane:</b> lista <code>zam</code> (wartości zamówień w zł) w kodzie startowym.</p><p><b>Odpowiedz:</b> lista dużych zamówień, ich liczba i suma w jednej linijce + jedno zdanie wniosku dla szefa.</p>",
  "starter": "zam = [45, 230, 12, 560, 99, 310, 78]\n\n# TODO: zostaw tylko zamówienia większe niż 100 zł (for i if w jednej linijce)\nduze = ___\n\n# TODO: wypisz listę, liczbę zamówień i ich sumę\n",
  "solution": "zam = [45, 230, 12, 560, 99, 310, 78]\n\nduze = [z for z in zam if z > 100]\nprint(duze, len(duze), sum(duze))\n",
  "wynik": "[230, 560, 310] 3 1100\n",
  "kompendium": [
   "list-comprehensions-skladnia-i-transformacja"
  ],
  "wykres": false,
  "sytuacja": "<p>Szef chce osobiście zadzwonić do klientów, którzy złożyli zamówienie na <b>ponad 100 zł</b>. Masz wartości zamówień z dzisiaj.</p><p>Które to zamówienia, ile ich jest i na jaką łączną kwotę?</p>",
  "dane": "lista <code>zam</code> (wartości zamówień w zł) w kodzie startowym.",
  "odpowiedz": "lista dużych zamówień, ich liczba i suma w jednej linijce + jedno zdanie wniosku dla szefa.",
  "wniosek": "Szef ma 3 telefony do wykonania — duże zamówienia są warte razem 1100 zł.",
  "stopnie": {
   "1": "zam = [45, 230, 12, 560, 99, 310, 78]\n\n",
   "2": "zam = [45, 230, 12, 560, 99, 310, 78]\n\n# TODO: zostaw tylko zamówienia większe niż 100 zł (for i if w jednej linijce)\nduze = ___\n\n# TODO: wypisz listę, liczbę zamówień i ich sumę\n",
   "3": "zam = [45, 230, 12, 560, 99, 310, 78]\n\nduze = [z for z in zam if ___]\nprint(duze, len(duze), ___)\n",
   "4": "zam = [45, 230, 12, 560, 99, 310, 78]\n\n# [element for element in lista if warunek] — zostają tylko pasujące\nduze = [z for z in zam ___ z > 100]\nprint(duze, ___(duze), sum(duze))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-comprehensions-04",
  "temat": "comprehensions",
  "title": "Słowa na kafelkach do gry",
  "difficulty": "easy",
  "html": "<p>Robisz grę słowną z kafelkami i masz słowa: dane, model, wykres, tabela, sql. Potrzebujesz wiedzieć, ile kafelków zajmie każde słowo, a do trudniejszej wersji gry — listę słów dłuższych niż 4 litery, zapisanych wielkimi literami.</p><p><b>Dane:</b> lista <code>slowa</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> lista długości słów i lista długich słów wielkimi literami + jedno zdanie wniosku.</p>",
  "starter": "slowa = [\"dane\", \"model\", \"wykres\", \"tabela\", \"sql\"]\n\n# TODO: lista długości słów\ndlugosci = ___\n\n# TODO: lista słów dłuższych niż 4 litery, zapisanych wielkimi literami\n\n# TODO: wypisz obie listy\n",
  "solution": "slowa = [\"dane\", \"model\", \"wykres\", \"tabela\", \"sql\"]\n\ndlugosci = [len(s) for s in slowa]\ndlugie = [s.upper() for s in slowa if len(s) > 4]\nprint(dlugosci)\nprint(dlugie)\n",
  "wynik": "[4, 5, 6, 6, 3]\n['MODEL', 'WYKRES', 'TABELA']\n",
  "kompendium": [
   "list-comprehensions-skladnia-i-transformacja"
  ],
  "wykres": false,
  "sytuacja": "<p>Robisz grę słowną z kafelkami i masz słowa: dane, model, wykres, tabela, sql. Potrzebujesz wiedzieć, ile kafelków zajmie każde słowo, a do trudniejszej wersji gry — listę słów dłuższych niż 4 litery, zapisanych wielkimi literami.</p>",
  "dane": "lista <code>slowa</code> w kodzie startowym.",
  "odpowiedz": "lista długości słów i lista długich słów wielkimi literami + jedno zdanie wniosku.",
  "wniosek": "Najwięcej kafelków (6) zajmą „wykres” i „tabela”; do trudnej wersji trafiają MODEL, WYKRES i TABELA.",
  "stopnie": {
   "1": "slowa = [\"dane\", \"model\", \"wykres\", \"tabela\", \"sql\"]\n\n",
   "2": "slowa = [\"dane\", \"model\", \"wykres\", \"tabela\", \"sql\"]\n\n# TODO: lista długości słów\ndlugosci = ___\n\n# TODO: lista słów dłuższych niż 4 litery, zapisanych wielkimi literami\n\n# TODO: wypisz obie listy\n",
   "3": "slowa = [\"dane\", \"model\", \"wykres\", \"tabela\", \"sql\"]\n\ndlugosci = [len(s) for s in slowa]\ndlugie = [s.___() for s in slowa if ___]\nprint(dlugosci)\nprint(dlugie)\n",
   "4": "slowa = [\"dane\", \"model\", \"wykres\", \"tabela\", \"sql\"]\n\n# len(s) = liczba liter słowa s\ndlugosci = [___(s) for s in slowa]\n# .upper() = wielkie litery; if na końcu = tylko słowa dłuższe niż 4\ndlugie = [s.upper() for s in slowa if len(s) > ___]\nprint(dlugosci)\nprint(___)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-comprehensions-05",
  "temat": "comprehensions",
  "title": "Owoce na przetwory",
  "difficulty": "medium",
  "html": "<p>Babcia robi przetwory i na każdy owoc kupuje po <b>2,5 kg</b>. Ceny za kilogram masz na kartce. Babcia pyta: ile zapłaci za każdy owoc? A które owoce są tańsze niż <b>7 zł/kg</b> — bo z tych zrobi podwójną porcję?</p><p><b>Dane:</b> listy <code>produkty</code> i <code>ceny</code> (zł/kg) w kodzie startowym.</p><p><b>Odpowiedz:</b> słownik „owoc → koszt 2,5 kg” i słownik tanich owoców z ceną za kg + jedno zdanie wniosku.</p>",
  "starter": "produkty = [\"jabłko\", \"gruszka\", \"śliwka\"]\nceny = [4.5, 6.0, 7.2]\n\n# TODO: słownik owoc → koszt 2,5 kg (połącz listy w pary; klamry, dwukropek)\nza_25kg = ___\nprint(za_25kg)\n\n# TODO: słownik tylko z owoców tańszych niż 7 zł/kg (owoc → cena za kg)\n",
  "solution": "produkty = [\"jabłko\", \"gruszka\", \"śliwka\"]\nceny = [4.5, 6.0, 7.2]\n\nza_25kg = {p: c * 2.5 for p, c in zip(produkty, ceny)}\nprint(za_25kg)\ntanie = {p: c for p, c in zip(produkty, ceny) if c < 7}\nprint(tanie)\n",
  "wynik": "{'jabłko': 11.25, 'gruszka': 15.0, 'śliwka': 18.0}\n{'jabłko': 4.5, 'gruszka': 6.0}\n",
  "kompendium": [
   "zbiory-i-slowniki-set-dictionary-comprehensions"
  ],
  "wykres": false,
  "sytuacja": "<p>Babcia robi przetwory i na każdy owoc kupuje po <b>2,5 kg</b>. Ceny za kilogram masz na kartce. Babcia pyta: ile zapłaci za każdy owoc? A które owoce są tańsze niż <b>7 zł/kg</b> — bo z tych zrobi podwójną porcję?</p>",
  "dane": "listy <code>produkty</code> i <code>ceny</code> (zł/kg) w kodzie startowym.",
  "odpowiedz": "słownik „owoc → koszt 2,5 kg” i słownik tanich owoców z ceną za kg + jedno zdanie wniosku.",
  "wniosek": "Za 2,5 kg jabłek babcia zapłaci 11.25 zł, gruszek 15.0 zł, śliwek 18.0 zł; podwójną porcję zrobi z jabłek i gruszek.",
  "stopnie": {
   "1": "produkty = [\"jabłko\", \"gruszka\", \"śliwka\"]\nceny = [4.5, 6.0, 7.2]\n\n",
   "2": "produkty = [\"jabłko\", \"gruszka\", \"śliwka\"]\nceny = [4.5, 6.0, 7.2]\n\n# TODO: słownik owoc → koszt 2,5 kg (połącz listy w pary; klamry, dwukropek)\nza_25kg = ___\nprint(za_25kg)\n\n# TODO: słownik tylko z owoców tańszych niż 7 zł/kg (owoc → cena za kg)\n",
   "3": "produkty = [\"jabłko\", \"gruszka\", \"śliwka\"]\nceny = [4.5, 6.0, 7.2]\n\nza_25kg = {p: c * 2.5 for p, c in zip(produkty, ceny)}\nprint(za_25kg)\ntanie = {p: ___ for p, c in zip(produkty, ceny) if ___}\nprint(tanie)\n",
   "4": "produkty = [\"jabłko\", \"gruszka\", \"śliwka\"]\nceny = [4.5, 6.0, 7.2]\n\n# {klucz: wartość for ... in ...}; zip łączy owoc z jego ceną\nza_25kg = {p: c * ___ for p, c in zip(produkty, ceny)}\nprint(za_25kg)\n# if na końcu zostawia tylko owoce tańsze niż 7\ntanie = {p: c for p, c in ___(produkty, ceny) if c < ___}\nprint(tanie)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-comprehensions-06",
  "temat": "comprehensions",
  "title": "Ciepło czy chłodno?",
  "difficulty": "medium",
  "html": "<p>Aplikacja pogodowa ma pokazywać przy każdym dniu prosty napis zamiast liczby: <b>„ciepło”</b> od 20°C w górę, w pozostałe dni <b>„chłodno”</b>. Masz temperatury z 6 dni.</p><p>Jakie napisy pokaże aplikacja i ile będzie ciepłych dni?</p><p><b>Dane:</b> lista <code>temp</code> (°C) w kodzie startowym.</p><p><b>Odpowiedz:</b> lista napisów i liczba napisów „ciepło” + jedno zdanie wniosku.</p>",
  "starter": "temp = [12, 25, 18, 30, 8, 21]\n\n# TODO: lista napisów: \"ciepło\" dla temperatury od 20 w górę, w innym razie \"chłodno\"\netykiety = ___\nprint(etykiety)\n\n# TODO: ile jest napisów \"ciepło\"?\n",
  "solution": "temp = [12, 25, 18, 30, 8, 21]\n\netykiety = [\"ciepło\" if t >= 20 else \"chłodno\" for t in temp]\nprint(etykiety)\nprint(etykiety.count(\"ciepło\"))\n",
  "wynik": "['chłodno', 'ciepło', 'chłodno', 'ciepło', 'chłodno', 'ciepło']\n3\n",
  "kompendium": [
   "list-comprehensions-skladnia-i-transformacja"
  ],
  "wykres": false,
  "sytuacja": "<p>Aplikacja pogodowa ma pokazywać przy każdym dniu prosty napis zamiast liczby: <b>„ciepło”</b> od 20°C w górę, w pozostałe dni <b>„chłodno”</b>. Masz temperatury z 6 dni.</p><p>Jakie napisy pokaże aplikacja i ile będzie ciepłych dni?</p>",
  "dane": "lista <code>temp</code> (°C) w kodzie startowym.",
  "odpowiedz": "lista napisów i liczba napisów „ciepło” + jedno zdanie wniosku.",
  "wniosek": "Ciepło będzie przez 3 dni z sześciu — co drugi dzień, na zmianę z chłodnymi.",
  "stopnie": {
   "1": "temp = [12, 25, 18, 30, 8, 21]\n\n",
   "2": "temp = [12, 25, 18, 30, 8, 21]\n\n# TODO: lista napisów: \"ciepło\" dla temperatury od 20 w górę, w innym razie \"chłodno\"\netykiety = ___\nprint(etykiety)\n\n# TODO: ile jest napisów \"ciepło\"?\n",
   "3": "temp = [12, 25, 18, 30, 8, 21]\n\netykiety = [\"ciepło\" if t >= ___ else ___ for t in temp]\nprint(etykiety)\nprint(etykiety.___(\"ciepło\"))\n",
   "4": "temp = [12, 25, 18, 30, 8, 21]\n\n# [A if warunek else B for t in lista] — wybór napisu dla każdej temperatury\netykiety = [\"ciepło\" ___ t >= 20 ___ \"chłodno\" for t in temp]\nprint(etykiety)\n# .count(x) = ile razy x jest na liście\nprint(etykiety.count(___))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-comprehensions-07",
  "temat": "comprehensions",
  "title": "Z ilu firm są klienci?",
  "difficulty": "medium",
  "html": "<p>Masz adresy e-mail pięciu klientów. Dział sprzedaży chce wiedzieć, z ilu <b>różnych firm i szkół</b> pochodzą — rozpoznasz je po części adresu za znakiem @.</p><p><b>Dane:</b> lista <code>maile</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> posortowana lista różnych domen i ich liczba + jedno zdanie wniosku.</p>",
  "starter": "maile = [\"ola@poczta.pl\", \"jan@firma.com\", \"ewa@poczta.pl\", \"iza@szkola.edu.pl\", \"adam@firma.com\"]\n\n# TODO: zbiór domen (część adresu po @), bez powtórzeń — klamry, for w środku\ndomeny = ___\n\n# TODO: wypisz domeny alfabetycznie i ich liczbę\n",
  "solution": "maile = [\"ola@poczta.pl\", \"jan@firma.com\", \"ewa@poczta.pl\", \"iza@szkola.edu.pl\", \"adam@firma.com\"]\n\ndomeny = {m.split(\"@\")[1] for m in maile}\nprint(sorted(domeny), len(domeny))\n",
  "wynik": "['firma.com', 'poczta.pl', 'szkola.edu.pl'] 3\n",
  "kompendium": [
   "zbiory-i-slowniki-set-dictionary-comprehensions"
  ],
  "wykres": false,
  "sytuacja": "<p>Masz adresy e-mail pięciu klientów. Dział sprzedaży chce wiedzieć, z ilu <b>różnych firm i szkół</b> pochodzą — rozpoznasz je po części adresu za znakiem @.</p>",
  "dane": "lista <code>maile</code> w kodzie startowym.",
  "odpowiedz": "posortowana lista różnych domen i ich liczba + jedno zdanie wniosku.",
  "wniosek": "Klienci pochodzą z 3 różnych domen: firma.com, poczta.pl i szkola.edu.pl.",
  "stopnie": {
   "1": "maile = [\"ola@poczta.pl\", \"jan@firma.com\", \"ewa@poczta.pl\", \"iza@szkola.edu.pl\", \"adam@firma.com\"]\n\n",
   "2": "maile = [\"ola@poczta.pl\", \"jan@firma.com\", \"ewa@poczta.pl\", \"iza@szkola.edu.pl\", \"adam@firma.com\"]\n\n# TODO: zbiór domen (część adresu po @), bez powtórzeń — klamry, for w środku\ndomeny = ___\n\n# TODO: wypisz domeny alfabetycznie i ich liczbę\n",
   "3": "maile = [\"ola@poczta.pl\", \"jan@firma.com\", \"ewa@poczta.pl\", \"iza@szkola.edu.pl\", \"adam@firma.com\"]\n\ndomeny = {m.split(___)[1] for m in maile}\nprint(sorted(domeny), ___)\n",
   "4": "maile = [\"ola@poczta.pl\", \"jan@firma.com\", \"ewa@poczta.pl\", \"iza@szkola.edu.pl\", \"adam@firma.com\"]\n\n# m.split(\"@\") daje [nazwa, domena]; [1] = domena; klamry = zbiór (bez powtórzeń)\ndomeny = {m.split(\"@\")[___] for m in maile}\nprint(___(domeny), len(domeny))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-comprehensions-08",
  "temat": "comprehensions",
  "title": "Wszystko z paczek na jedną listę",
  "difficulty": "medium",
  "html": "<p>Kurier przywiózł cztery paczki; w każdej jest kilka zamówień (liczba sztuk), a jedna paczka jest pusta. Magazynier chce jedną listę wszystkich zamówień, bez podziału na paczki, i łączną liczbę sztuk.</p><p><b>Dane:</b> lista list <code>paczki</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> jedna „płaska” lista i suma sztuk w jednej linijce + jedno zdanie wniosku.</p>",
  "starter": "paczki = [[2, 5], [7], [1, 3, 8], []]\n\n# TODO: spłaszcz listę list do jednej listy (dwa for w jednej linijce)\nplaska = ___\n\n# TODO: wypisz listę i sumę\n",
  "solution": "paczki = [[2, 5], [7], [1, 3, 8], []]\n\nplaska = [x for p in paczki for x in p]\nprint(plaska, sum(plaska))\n",
  "wynik": "[2, 5, 7, 1, 3, 8] 26\n",
  "kompendium": [
   "list-comprehensions-skladnia-i-transformacja"
  ],
  "wykres": false,
  "sytuacja": "<p>Kurier przywiózł cztery paczki; w każdej jest kilka zamówień (liczba sztuk), a jedna paczka jest pusta. Magazynier chce jedną listę wszystkich zamówień, bez podziału na paczki, i łączną liczbę sztuk.</p>",
  "dane": "lista list <code>paczki</code> w kodzie startowym.",
  "odpowiedz": "jedna „płaska” lista i suma sztuk w jednej linijce + jedno zdanie wniosku.",
  "wniosek": "W paczkach jest sześć zamówień, razem 26 sztuk; pusta paczka niczego nie dodała.",
  "stopnie": {
   "1": "paczki = [[2, 5], [7], [1, 3, 8], []]\n\n",
   "2": "paczki = [[2, 5], [7], [1, 3, 8], []]\n\n# TODO: spłaszcz listę list do jednej listy (dwa for w jednej linijce)\nplaska = ___\n\n# TODO: wypisz listę i sumę\n",
   "3": "paczki = [[2, 5], [7], [1, 3, 8], []]\n\nplaska = [x for p in paczki for x in ___]\nprint(plaska, ___)\n",
   "4": "paczki = [[2, 5], [7], [1, 3, 8], []]\n\n# najpierw „dla każdej paczki p”, potem „dla każdego x w tej paczce”\nplaska = [x for p in ___ for x in p]\nprint(plaska, ___(plaska))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-comprehensions-09",
  "temat": "comprehensions",
  "title": "Sprzedaż po kwartałach, nie po sklepach",
  "difficulty": "hard",
  "html": "<p>Masz tabelę sprzedaży trzech sklepów: każdy wiersz to sklep, każda kolumna to kwartał. Dyrektor finansowy chce ją odwrotnie: wiersz = kwartał, a do tego łączną sprzedaż w każdym kwartale.</p><p>Który kwartał był najlepszy?</p><p><b>Dane:</b> lista list <code>t</code> (3 sklepy × 4 kwartały) w kodzie startowym.</p><p><b>Odpowiedz:</b> „odwrócona” tabela wiersz po wierszu i lista sum kwartałów + jedno zdanie wniosku.</p>",
  "starter": "t = [[5, 7, 6, 9], [3, 4, 4, 6], [8, 8, 9, 10]]\n\n# TODO: zamień wiersze z kolumnami: dla każdego kwartału k weź k-ty element z każdego wiersza\ntr = ___\n\n# TODO: wypisz nową tabelę wiersz po wierszu\n\n# TODO: wypisz listę sum dla każdego kwartału\n",
  "solution": "t = [[5, 7, 6, 9], [3, 4, 4, 6], [8, 8, 9, 10]]\n\ntr = [[w[k] for w in t] for k in range(4)]\nfor wiersz in tr:\n    print(wiersz)\nprint([sum(w) for w in tr])\n",
  "wynik": "[5, 3, 8]\n[7, 4, 8]\n[6, 4, 9]\n[9, 6, 10]\n[16, 19, 19, 25]\n",
  "kompendium": [
   "list-comprehensions-skladnia-i-transformacja",
   "pojecie-transpozycja"
  ],
  "wykres": false,
  "sytuacja": "<p>Masz tabelę sprzedaży trzech sklepów: każdy wiersz to sklep, każda kolumna to kwartał. Dyrektor finansowy chce ją odwrotnie: wiersz = kwartał, a do tego łączną sprzedaż w każdym kwartale.</p><p>Który kwartał był najlepszy?</p>",
  "dane": "lista list <code>t</code> (3 sklepy × 4 kwartały) w kodzie startowym.",
  "odpowiedz": "„odwrócona” tabela wiersz po wierszu i lista sum kwartałów + jedno zdanie wniosku.",
  "wniosek": "Najlepszy był ostatni kwartał (25); drugi i trzeci wypadły tak samo (po 19).",
  "stopnie": {
   "1": "t = [[5, 7, 6, 9], [3, 4, 4, 6], [8, 8, 9, 10]]\n\n",
   "2": "t = [[5, 7, 6, 9], [3, 4, 4, 6], [8, 8, 9, 10]]\n\n# TODO: zamień wiersze z kolumnami: dla każdego kwartału k weź k-ty element z każdego wiersza\ntr = ___\n\n# TODO: wypisz nową tabelę wiersz po wierszu\n\n# TODO: wypisz listę sum dla każdego kwartału\n",
   "3": "t = [[5, 7, 6, 9], [3, 4, 4, 6], [8, 8, 9, 10]]\n\ntr = [[w[k] for w in t] for k in range(___)]\nfor wiersz in tr:\n    print(wiersz)\nprint([___ for w in tr])\n",
   "4": "t = [[5, 7, 6, 9], [3, 4, 4, 6], [8, 8, 9, 10]]\n\n# wewnątrz: k-ty element z każdego wiersza w; na zewnątrz: k = 0, 1, 2, 3\ntr = [[w[___] for w in t] for k in range(4)]\nfor wiersz in tr:\n    print(___)\n# suma każdego wiersza nowej tabeli = suma kwartału\nprint([___(w) for w in tr])\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-comprehensions-10",
  "temat": "comprehensions",
  "title": "Milion liczb, mało pamięci",
  "difficulty": "hard",
  "html": "<p>Komputer w biurze ma mało pamięci, a Ty musisz policzyć sumę kwadratów wszystkich liczb od <b>1 do 1 000 000</b>. Kolega mówi: „zrób listę wszystkich kwadratów i zsumuj”. Ty podejrzewasz, że da się to zrobić bez trzymania miliona liczb naraz.</p><p>Jaka jest ta suma i czy lista naprawdę zajmuje dużo więcej pamięci niż „podawanie liczb po jednej”?</p><p><b>Dane:</b> brak — liczby od 1 do 1 000 000 tworzy sam kod.</p><p><b>Odpowiedz:</b> suma kwadratów i True/False „czy lista zajmuje ponad 1000 razy więcej bajtów niż generator” + jedno zdanie wniosku.</p>",
  "starter": "import sys\n# TODO: suma kwadratów liczb od 1 do 1 000 000 — bez budowania listy (okrągłe nawiasy)\nsuma = ___\n\n# TODO: zbuduj listę kwadratów i generator kwadratów; porównaj ich rozmiar w bajtach\n#   (sys.getsizeof) — czy lista jest ponad 1000 razy większa?\n",
  "solution": "import sys\nsuma = sum(x * x for x in range(1, 1_000_001))\nlista = [x * x for x in range(1, 1_000_001)]\ngen = (x * x for x in range(1, 1_000_001))\nprint(suma)\nprint(sys.getsizeof(lista) > 1000 * sys.getsizeof(gen))\n",
  "wynik": "333333833333500000\nTrue\n",
  "kompendium": [
   "generatory-i-pomiar-wydajnosci"
  ],
  "wykres": false,
  "sytuacja": "<p>Komputer w biurze ma mało pamięci, a Ty musisz policzyć sumę kwadratów wszystkich liczb od <b>1 do 1 000 000</b>. Kolega mówi: „zrób listę wszystkich kwadratów i zsumuj”. Ty podejrzewasz, że da się to zrobić bez trzymania miliona liczb naraz.</p><p>Jaka jest ta suma i czy lista naprawdę zajmuje dużo więcej pamięci niż „podawanie liczb po jednej”?</p>",
  "dane": "brak — liczby od 1 do 1 000 000 tworzy sam kod.",
  "odpowiedz": "suma kwadratów i True/False „czy lista zajmuje ponad 1000 razy więcej bajtów niż generator” + jedno zdanie wniosku.",
  "wniosek": "Suma to 333333833333500000; lista zajmuje ponad tysiąc razy więcej pamięci niż generator (True), więc do samej sumy lista jest zbędna.",
  "stopnie": {
   "1": "",
   "2": "import sys\n# TODO: suma kwadratów liczb od 1 do 1 000 000 — bez budowania listy (okrągłe nawiasy)\nsuma = ___\n\n# TODO: zbuduj listę kwadratów i generator kwadratów; porównaj ich rozmiar w bajtach\n#   (sys.getsizeof) — czy lista jest ponad 1000 razy większa?\n",
   "3": "import sys\nsuma = sum(x * x for x in range(1, 1_000_001))\nlista = [x * x for x in range(1, 1_000_001)]\ngen = (___ for x in range(1, 1_000_001))\nprint(suma)\nprint(sys.getsizeof(lista) > 1000 * sys.getsizeof(___))\n",
   "4": "import sys\n# okrągłe nawiasy w sum(...) = generator: liczby podawane po jednej\nsuma = ___(x * x for x in range(1, 1_000_001))\n# nawiasy kwadratowe = lista (wszystko naraz w pamięci)\nlista = [x * x for x in range(1, ___)]\ngen = (x * x for x in range(1, 1_000_001))\nprint(suma)\n# sys.getsizeof(obiekt) = ile bajtów zajmuje\nprint(sys.getsizeof(lista) > 1000 * sys.___(gen))\n"
  }
 }
]);
