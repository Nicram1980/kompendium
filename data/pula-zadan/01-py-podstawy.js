// PULA ZADAŃ (tryb „Bez AI” generatora w Pracowni) — temat: Python: typy, operatory, f-stringi.
// AUTOGENEROWANE ze specyfikacji; „Ma wyjść” = prawdziwy wydruk rozwiązania wzorcowego. Każde zadanie samodzielne.
window.PULA_ZADAN = (window.PULA_ZADAN || []).concat([
 {
  "type": "exercise",
  "id": "pz-py-podstawy-01",
  "temat": "py-podstawy",
  "title": "Kawa dla zespołu z rabatem",
  "difficulty": "easy",
  "html": "<p>Kupujesz <b>4 kawy</b> dla zespołu, każda po <b>12,50 zł</b>. Kawiarnia daje dziś <b>10% rabatu</b>.</p><p>Ile zapłacisz i ile dzięki rabatowi zaoszczędzisz?</p><p><b>Dane:</b> zmienne <code>cena</code>, <code>sztuk</code> i <code>rabat_proc</code> (procent) w kodzie startowym.</p><p><b>Odpowiedz:</b> trzy kwoty z groszami: bez rabatu, oszczędność i do zapłaty + jedno zdanie wniosku.</p>",
  "starter": "cena = 12.5\nsztuk = 4\nrabat_proc = 10\n\n# TODO: ile kosztują kawy bez rabatu?\nbrutto = ___\n\n# TODO: ile złotych to rabat? (procent = „na sto”)\n\n# TODO: ile zostaje do zapłaty?\n\n# TODO: wypisz trzy kwoty z groszami (2 miejsca po przecinku)\n",
  "solution": "cena = 12.5\nsztuk = 4\nrabat_proc = 10\n\n# 1. kwota bez rabatu\nbrutto = cena * sztuk\n# 2. ile złotych daje rabat\nkwota_rabatu = brutto * rabat_proc / 100\n# 3. ile naprawdę płacimy\ndo_zaplaty = brutto - kwota_rabatu\n# 4. wydruk z dwoma miejscami po przecinku\nprint(f\"Bez rabatu: {brutto:.2f} zł\")\nprint(f\"Oszczędzasz: {kwota_rabatu:.2f} zł\")\nprint(f\"Do zapłaty: {do_zaplaty:.2f} zł\")\n",
  "wynik": "Bez rabatu: 50.00 zł\nOszczędzasz: 5.00 zł\nDo zapłaty: 45.00 zł\n",
  "kompendium": [
   "operatory-arytmetyczne",
   "nowoczesne-formatowanie-f-stringi"
  ],
  "wykres": false,
  "sytuacja": "<p>Kupujesz <b>4 kawy</b> dla zespołu, każda po <b>12,50 zł</b>. Kawiarnia daje dziś <b>10% rabatu</b>.</p><p>Ile zapłacisz i ile dzięki rabatowi zaoszczędzisz?</p>",
  "dane": "zmienne <code>cena</code>, <code>sztuk</code> i <code>rabat_proc</code> (procent) w kodzie startowym.",
  "odpowiedz": "trzy kwoty z groszami: bez rabatu, oszczędność i do zapłaty + jedno zdanie wniosku.",
  "wniosek": "Za 4 kawy zapłacę 45.00 zł zamiast 50.00 zł — rabat daje 5.00 zł oszczędności.",
  "stopnie": {
   "1": "cena = 12.5\nsztuk = 4\nrabat_proc = 10\n\n",
   "2": "cena = 12.5\nsztuk = 4\nrabat_proc = 10\n\n# TODO: ile kosztują kawy bez rabatu?\nbrutto = ___\n\n# TODO: ile złotych to rabat? (procent = „na sto”)\n\n# TODO: ile zostaje do zapłaty?\n\n# TODO: wypisz trzy kwoty z groszami (2 miejsca po przecinku)\n",
   "3": "cena = 12.5\nsztuk = 4\nrabat_proc = 10\n\nbrutto = cena * sztuk\nkwota_rabatu = brutto * ___ / 100\ndo_zaplaty = ___\n\nprint(f\"Bez rabatu: {brutto:.2f} zł\")\n# TODO: wypisz oszczędność i kwotę do zapłaty tak samo jak linijkę wyżej\n",
   "4": "cena = 12.5\nsztuk = 4\nrabat_proc = 10\n\n# 1) cena jednej kawy razy liczba kaw\nbrutto = cena * ___\n# 2) ___ : procent rabatu (zmienna z kodu danych)\nkwota_rabatu = brutto * ___ / 100\n# 3) od kwoty bez rabatu odejmij rabat\ndo_zaplaty = brutto - ___\n# 4) :.2f = 2 miejsca po przecinku\nprint(f\"Bez rabatu: {brutto:.2f} zł\")\nprint(f\"Oszczędzasz: {___:.2f} zł\")\nprint(f\"Do zapłaty: {do_zaplaty:___} zł\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-py-podstawy-02",
  "temat": "py-podstawy",
  "title": "Która „siódemka” nie chce się dodać?",
  "difficulty": "easy",
  "html": "<p>Kolega wczytał dane z formularza i ma w kodzie cztery „siódemki”: <code>a</code>, <code>b</code>, <code>c</code> i <code>d</code>. Jedna z nich nie chce się dodać do pozostałych i program wyrzuca błąd.</p><p>Jakiego rodzaju jest każda z tych wartości i która z nich nie nadaje się do liczenia?</p><p><b>Dane:</b> zmienne <code>a</code>, <code>b</code>, <code>c</code>, <code>d</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> cztery linijki w stylu <code>a: int</code> + jedno zdanie wniosku: która wartość jest „winna” i dlaczego.</p>",
  "starter": "a = 7\nb = 7.0\nc = \"7\"\nd = 7 > 3\n\n# TODO: wypisz nazwę typu zmiennej a w stylu „a: int”\nprint(\"a:\", ___)\n\n# TODO: to samo dla b, c i d\n",
  "solution": "a = 7\nb = 7.0\nc = \"7\"\nd = 7 > 3\n\n# type(x).__name__ zwraca samą nazwę typu, np. \"int\"\nprint(\"a:\", type(a).__name__)\nprint(\"b:\", type(b).__name__)\nprint(\"c:\", type(c).__name__)\nprint(\"d:\", type(d).__name__)\n",
  "wynik": "a: int\nb: float\nc: str\nd: bool\n",
  "kompendium": [
   "podstawowe-typy-danych",
   "rzutowanie-typow-casting"
  ],
  "wykres": false,
  "sytuacja": "<p>Kolega wczytał dane z formularza i ma w kodzie cztery „siódemki”: <code>a</code>, <code>b</code>, <code>c</code> i <code>d</code>. Jedna z nich nie chce się dodać do pozostałych i program wyrzuca błąd.</p><p>Jakiego rodzaju jest każda z tych wartości i która z nich nie nadaje się do liczenia?</p>",
  "dane": "zmienne <code>a</code>, <code>b</code>, <code>c</code>, <code>d</code> w kodzie startowym.",
  "odpowiedz": "cztery linijki w stylu <code>a: int</code> + jedno zdanie wniosku: która wartość jest „winna” i dlaczego.",
  "wniosek": "Winna jest c — to str, czyli tekst w cudzysłowie; a to int, b float, a d to bool (prawda/fałsz).",
  "stopnie": {
   "1": "a = 7\nb = 7.0\nc = \"7\"\nd = 7 > 3\n\n",
   "2": "a = 7\nb = 7.0\nc = \"7\"\nd = 7 > 3\n\n# TODO: wypisz nazwę typu zmiennej a w stylu „a: int”\nprint(\"a:\", ___)\n\n# TODO: to samo dla b, c i d\n",
   "3": "a = 7\nb = 7.0\nc = \"7\"\nd = 7 > 3\n\nprint(\"a:\", type(a).__name__)\nprint(\"b:\", type(___).__name__)\nprint(\"c:\", ___)\n# TODO: to samo dla d\n",
   "4": "a = 7\nb = 7.0\nc = \"7\"\nd = 7 > 3\n\n# type(x) mówi, jakiego rodzaju jest wartość; .__name__ daje samą nazwę, np. int\nprint(\"a:\", type(a).__name__)\nprint(\"b:\", type(b).___)\n# ___ : wpisz nazwę zmiennej\nprint(\"c:\", type(___).__name__)\nprint(\"d:\", ___(d).__name__)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-py-podstawy-03",
  "temat": "py-podstawy",
  "title": "Dlaczego 15 + 27 to 1527?",
  "difficulty": "easy",
  "html": "<p>Formularz zamówień zwraca liczby jako tekst: <b>15</b> i <b>27</b> sztuk. Szef prosi o łączną liczbę sztuk, a kolega dodał je wprost i wyszło mu <b>1527</b>.</p><p>Co się stało i ile sztuk jest naprawdę?</p><p><b>Dane:</b> zmienne <code>x = \"15\"</code> i <code>y = \"27\"</code> (tekst!) w kodzie startowym.</p><p><b>Odpowiedz:</b> dwie linijki: wynik „sklejony” i prawdziwa suma + jedno zdanie wniosku.</p>",
  "starter": "x = \"15\"\ny = \"27\"\n\n# TODO: pokaż, co daje „dodawanie” dwóch tekstów\nprint(\"Sklejone:\", ___)\n\n# TODO: zamień oba teksty na liczby całkowite i dodaj\n\n# TODO: wypisz prawdziwą sumę\n",
  "solution": "x = \"15\"\ny = \"27\"\n\n# tekst + tekst = sklejenie\nprint(\"Sklejone:\", x + y)\n# int() zamienia tekst na liczbę całkowitą\nsuma = int(x) + int(y)\nprint(\"Suma:\", suma)\n",
  "wynik": "Sklejone: 1527\nSuma: 42\n",
  "kompendium": [
   "podstawowe-typy-danych",
   "rzutowanie-typow-casting"
  ],
  "wykres": false,
  "sytuacja": "<p>Formularz zamówień zwraca liczby jako tekst: <b>15</b> i <b>27</b> sztuk. Szef prosi o łączną liczbę sztuk, a kolega dodał je wprost i wyszło mu <b>1527</b>.</p><p>Co się stało i ile sztuk jest naprawdę?</p>",
  "dane": "zmienne <code>x = \"15\"</code> i <code>y = \"27\"</code> (tekst!) w kodzie startowym.",
  "odpowiedz": "dwie linijki: wynik „sklejony” i prawdziwa suma + jedno zdanie wniosku.",
  "wniosek": "Dodanie dwóch tekstów skleja je w 1527; dopiero po zamianie na liczby suma wynosi 42 sztuki.",
  "stopnie": {
   "1": "x = \"15\"\ny = \"27\"\n\n",
   "2": "x = \"15\"\ny = \"27\"\n\n# TODO: pokaż, co daje „dodawanie” dwóch tekstów\nprint(\"Sklejone:\", ___)\n\n# TODO: zamień oba teksty na liczby całkowite i dodaj\n\n# TODO: wypisz prawdziwą sumę\n",
   "3": "x = \"15\"\ny = \"27\"\n\nprint(\"Sklejone:\", x + y)\nsuma = ___(x) + ___(y)\nprint(\"Suma:\", ___)\n",
   "4": "x = \"15\"\ny = \"27\"\n\n# tekst + tekst = sklejenie\nprint(\"Sklejone:\", x + ___)\n# ___ : funkcja, która zamienia tekst na liczbę całkowitą (skrót od integer)\nsuma = ___(x) + ___(y)\nprint(\"Suma:\", suma)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-py-podstawy-04",
  "temat": "py-podstawy",
  "title": "Cukierki na urodzinach",
  "difficulty": "easy",
  "html": "<p>Na urodzinach jest <b>6 dzieci</b>, a Ty masz paczkę <b>47 cukierków</b>. Każde dziecko ma dostać tyle samo, cukierków nie łamiemy.</p><p>Po ile dostanie każde dziecko i ile cukierków zostanie dla Ciebie? Dla porównania pokaż też wynik „na papierze” (z przecinkiem).</p><p><b>Dane:</b> zmienne <code>cukierki</code> i <code>dzieci</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> trzy linijki: dzielenie z przecinkiem (2 miejsca), po ile dla dziecka i ile zostaje + jedno zdanie wniosku.</p>",
  "starter": "cukierki = 47\ndzieci = 6\n\n# TODO: zwykłe dzielenie, 2 miejsca po przecinku\nprint(f\"Zwykłe dzielenie: {___:.2f}\")\n\n# TODO: po ile cukierków dla każdego dziecka (bez łamania)\n\n# TODO: ile cukierków zostaje\n",
  "solution": "cukierki = 47\ndzieci = 6\n\nprint(f\"Zwykłe dzielenie: {cukierki / dzieci:.2f}\")\n# po ile dla każdego (bez łamania cukierków)\nprint(\"Każde dziecko dostaje:\", cukierki // dzieci)\n# ile zostaje w paczce\nprint(\"Zostaje:\", cukierki % dzieci)\n",
  "wynik": "Zwykłe dzielenie: 7.83\nKażde dziecko dostaje: 7\nZostaje: 5\n",
  "kompendium": [
   "operatory-arytmetyczne"
  ],
  "wykres": false,
  "sytuacja": "<p>Na urodzinach jest <b>6 dzieci</b>, a Ty masz paczkę <b>47 cukierków</b>. Każde dziecko ma dostać tyle samo, cukierków nie łamiemy.</p><p>Po ile dostanie każde dziecko i ile cukierków zostanie dla Ciebie? Dla porównania pokaż też wynik „na papierze” (z przecinkiem).</p>",
  "dane": "zmienne <code>cukierki</code> i <code>dzieci</code> w kodzie startowym.",
  "odpowiedz": "trzy linijki: dzielenie z przecinkiem (2 miejsca), po ile dla dziecka i ile zostaje + jedno zdanie wniosku.",
  "wniosek": "Każde dziecko dostaje 7 cukierków, a 5 zostaje; 7.83 to wynik „na papierze”, którego nie da się rozdać.",
  "stopnie": {
   "1": "cukierki = 47\ndzieci = 6\n\n",
   "2": "cukierki = 47\ndzieci = 6\n\n# TODO: zwykłe dzielenie, 2 miejsca po przecinku\nprint(f\"Zwykłe dzielenie: {___:.2f}\")\n\n# TODO: po ile cukierków dla każdego dziecka (bez łamania)\n\n# TODO: ile cukierków zostaje\n",
   "3": "cukierki = 47\ndzieci = 6\n\nprint(f\"Zwykłe dzielenie: {cukierki / dzieci:.2f}\")\nprint(\"Każde dziecko dostaje:\", cukierki ___ dzieci)\nprint(\"Zostaje:\", ___)\n",
   "4": "cukierki = 47\ndzieci = 6\n\nprint(f\"Zwykłe dzielenie: {cukierki / dzieci:.2f}\")\n# ___ : dwa ukośniki = dzielenie bez części po przecinku\nprint(\"Każde dziecko dostaje:\", cukierki ___ dzieci)\n# ___ : znak procentu = reszta z dzielenia\nprint(\"Zostaje:\", cukierki ___ dzieci)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-py-podstawy-05",
  "temat": "py-podstawy",
  "title": "Pogoda dla znajomego z USA",
  "difficulty": "easy",
  "html": "<p>Znajomy z USA pyta, jaka jest pogoda w Polsce. Termometr pokazuje <b>23°C</b>, a on zna tylko stopnie Fahrenheita.</p><p>Co mu odpiszesz?</p><p><b>Dane:</b> zmienna <code>c = 23</code> w kodzie startowym; wzór: F = C · 9/5 + 32.</p><p><b>Odpowiedz:</b> jedna linijka w stylu <code>23°C = …°F</code> (1 miejsce po przecinku) + jedno zdanie wniosku.</p>",
  "starter": "c = 23\n\n# TODO: przelicz stopnie Celsjusza na Fahrenheita (wzór w treści)\nf = ___\n\n# TODO: wypisz wynik w stylu „23°C = 73.4°F” (1 miejsce po przecinku)\n",
  "solution": "c = 23\n\n# wzór: F = C * 9/5 + 32\nf = c * 9 / 5 + 32\nprint(f\"{c}°C = {f:.1f}°F\")\n",
  "wynik": "23°C = 73.4°F\n",
  "kompendium": [
   "operatory-arytmetyczne",
   "nowoczesne-formatowanie-f-stringi"
  ],
  "wykres": false,
  "sytuacja": "<p>Znajomy z USA pyta, jaka jest pogoda w Polsce. Termometr pokazuje <b>23°C</b>, a on zna tylko stopnie Fahrenheita.</p><p>Co mu odpiszesz?</p>",
  "dane": "zmienna <code>c = 23</code> w kodzie startowym; wzór: F = C · 9/5 + 32.",
  "odpowiedz": "jedna linijka w stylu <code>23°C = …°F</code> (1 miejsce po przecinku) + jedno zdanie wniosku.",
  "wniosek": "Jest 23°C, czyli 73.4°F — dla niego to przyjemnie ciepły dzień.",
  "stopnie": {
   "1": "c = 23\n\n",
   "2": "c = 23\n\n# TODO: przelicz stopnie Celsjusza na Fahrenheita (wzór w treści)\nf = ___\n\n# TODO: wypisz wynik w stylu „23°C = 73.4°F” (1 miejsce po przecinku)\n",
   "3": "c = 23\n\nf = c * 9 / 5 + ___\nprint(f\"{c}°C = {___}°F\")\n",
   "4": "c = 23\n\n# wzór: F = C · 9/5 + 32 — mnożenie i dzielenie Python zrobi przed dodawaniem\nf = c * ___ / ___ + 32\n# :.1f = 1 miejsce po przecinku\nprint(f\"{c}°C = {f:___}°F\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-py-podstawy-06",
  "temat": "py-podstawy",
  "title": "Czy wejdzie sam do kina?",
  "difficulty": "easy",
  "html": "<p>Na film od 18 lat przychodzi <b>17-latek</b> z <b>45 zł</b> w portfelu; bilet kosztuje <b>40 zł</b>. Bileterka sprawdza dwie rzeczy naraz: wiek i pieniądze.</p><p>Czy chłopak może wejść sam? Pokaż wynik każdego sprawdzenia osobno.</p><p><b>Dane:</b> zmienne <code>wiek</code>, <code>kasa</code> i <code>bilet</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> trzy linijki z True/False (pełnoletni, stać na bilet, może wejść sam) + jedno zdanie wniosku.</p>",
  "starter": "wiek = 17\nkasa = 45\nbilet = 40\n\n# TODO: czy jest pełnoletni? (zapisz wynik w zmiennej)\npelnoletni = ___\n\n# TODO: czy stać go na bilet?\n\n# TODO: czy może wejść sam — oba warunki naraz\n\n# TODO: wypisz trzy wyniki z opisem\n",
  "solution": "wiek = 17\nkasa = 45\nbilet = 40\n\npelnoletni = wiek >= 18\nstac = kasa >= bilet\n# and: oba warunki naraz\nmoze_wejsc = pelnoletni and stac\nprint(\"Pełnoletni:\", pelnoletni)\nprint(\"Stać na bilet:\", stac)\nprint(\"Może wejść sam:\", moze_wejsc)\n",
  "wynik": "Pełnoletni: False\nStać na bilet: True\nMoże wejść sam: False\n",
  "kompendium": [
   "operatory-porownania-i-logiczne"
  ],
  "wykres": false,
  "sytuacja": "<p>Na film od 18 lat przychodzi <b>17-latek</b> z <b>45 zł</b> w portfelu; bilet kosztuje <b>40 zł</b>. Bileterka sprawdza dwie rzeczy naraz: wiek i pieniądze.</p><p>Czy chłopak może wejść sam? Pokaż wynik każdego sprawdzenia osobno.</p>",
  "dane": "zmienne <code>wiek</code>, <code>kasa</code> i <code>bilet</code> w kodzie startowym.",
  "odpowiedz": "trzy linijki z True/False (pełnoletni, stać na bilet, może wejść sam) + jedno zdanie wniosku.",
  "wniosek": "Stać go na bilet, ale nie jest pełnoletni, więc sam nie wejdzie — muszą być spełnione oba warunki naraz.",
  "stopnie": {
   "1": "wiek = 17\nkasa = 45\nbilet = 40\n\n",
   "2": "wiek = 17\nkasa = 45\nbilet = 40\n\n# TODO: czy jest pełnoletni? (zapisz wynik w zmiennej)\npelnoletni = ___\n\n# TODO: czy stać go na bilet?\n\n# TODO: czy może wejść sam — oba warunki naraz\n\n# TODO: wypisz trzy wyniki z opisem\n",
   "3": "wiek = 17\nkasa = 45\nbilet = 40\n\npelnoletni = wiek >= 18\nstac = ___\nmoze_wejsc = pelnoletni ___ stac\nprint(\"Pełnoletni:\", pelnoletni)\nprint(\"Stać na bilet:\", ___)\nprint(\"Może wejść sam:\", moze_wejsc)\n",
   "4": "wiek = 17\nkasa = 45\nbilet = 40\n\n# porównanie daje True albo False\npelnoletni = wiek >= ___\n# ___ : czy pieniędzy jest co najmniej tyle, co kosztuje bilet\nstac = kasa >= ___\n# ___ : słowo, które znaczy „oba warunki naraz”\nmoze_wejsc = pelnoletni ___ stac\nprint(\"Pełnoletni:\", pelnoletni)\nprint(\"Stać na bilet:\", stac)\nprint(\"Może wejść sam:\", ___)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-py-podstawy-07",
  "temat": "py-podstawy",
  "title": "Raport z testu w jednej linijce",
  "difficulty": "easy",
  "html": "<p>Szefowa prosi o krótki raport z testu: <b>model A</b> trafił <b>183</b> przypadki z <b>200</b>. Ma to być jedna linijka, z liczbami i odsetkiem trafień w procentach.</p><p>Jak dobrze wypadł model?</p><p><b>Dane:</b> zmienne <code>nazwa</code>, <code>trafione</code> i <code>wszystkie</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> jedna linijka w stylu <code>model A: 183 z 200 trafień (…%)</code>, procent z 1 miejscem po przecinku + jedno zdanie wniosku.</p>",
  "starter": "nazwa = \"model A\"\ntrafione = 183\nwszystkie = 200\n\n# TODO: jaki ułamek przypadków model trafił?\nodsetek = ___\n\n# TODO: wypisz jedną linijkę: nazwa, trafione z wszystkich i odsetek w procentach\n",
  "solution": "nazwa = \"model A\"\ntrafione = 183\nwszystkie = 200\n\nodsetek = trafione / wszystkie\n# :.1% — mnoży przez 100, 1 miejsce po przecinku i dopisuje %\nprint(f\"{nazwa}: {trafione} z {wszystkie} trafień ({odsetek:.1%})\")\n",
  "wynik": "model A: 183 z 200 trafień (91.5%)\n",
  "kompendium": [
   "nowoczesne-formatowanie-f-stringi"
  ],
  "wykres": false,
  "sytuacja": "<p>Szefowa prosi o krótki raport z testu: <b>model A</b> trafił <b>183</b> przypadki z <b>200</b>. Ma to być jedna linijka, z liczbami i odsetkiem trafień w procentach.</p><p>Jak dobrze wypadł model?</p>",
  "dane": "zmienne <code>nazwa</code>, <code>trafione</code> i <code>wszystkie</code> w kodzie startowym.",
  "odpowiedz": "jedna linijka w stylu <code>model A: 183 z 200 trafień (…%)</code>, procent z 1 miejscem po przecinku + jedno zdanie wniosku.",
  "wniosek": "Model A trafia w 91.5% przypadków (183 z 200), czyli myli się mniej więcej co dziesiąty raz.",
  "stopnie": {
   "1": "nazwa = \"model A\"\ntrafione = 183\nwszystkie = 200\n\n",
   "2": "nazwa = \"model A\"\ntrafione = 183\nwszystkie = 200\n\n# TODO: jaki ułamek przypadków model trafił?\nodsetek = ___\n\n# TODO: wypisz jedną linijkę: nazwa, trafione z wszystkich i odsetek w procentach\n",
   "3": "nazwa = \"model A\"\ntrafione = 183\nwszystkie = 200\n\nodsetek = trafione / ___\nprint(f\"{nazwa}: {trafione} z {___} trafień ({odsetek:___})\")\n",
   "4": "nazwa = \"model A\"\ntrafione = 183\nwszystkie = 200\n\n# trafione podzielone przez wszystkie\nodsetek = ___ / wszystkie\n# :.1% = razy 100, 1 miejsce po przecinku i znak %\n# ___ : wstaw nazwę zmiennej z odsetkiem\nprint(f\"{nazwa}: {trafione} z {wszystkie} trafień ({___:.1%})\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-py-podstawy-08",
  "temat": "py-podstawy",
  "title": "Ile pali moje auto?",
  "difficulty": "medium",
  "html": "<p>Wróciłeś z trasy: przejechałeś <b>640 km</b> i zatankowałeś <b>41,6 l</b> paliwa. Chcesz wiedzieć, ile auto pali na 100 km.</p><p>Czy to spalanie jest oszczędne (poniżej 5 l), typowe (od 5 do 8 l) czy paliwożerne (8 l i więcej)?</p><p><b>Dane:</b> zmienne <code>trasa_km</code> i <code>paliwo_l</code> w kodzie startowym; wzór: spalanie = paliwo / km · 100.</p><p><b>Odpowiedz:</b> jedna linijka: spalanie z 1 miejscem po przecinku i ocena w nawiasie + jedno zdanie wniosku.</p>",
  "starter": "trasa_km = 640\npaliwo_l = 41.6\n\n# TODO: policz spalanie na 100 km (wzór w treści)\nna_100 = ___\n\n# TODO: ustal ocenę: poniżej 5 — oszczędne, poniżej 8 — typowe, w innym razie — paliwożerne\n\n# TODO: wypisz spalanie (1 miejsce po przecinku) i ocenę\n",
  "solution": "trasa_km = 640\npaliwo_l = 41.6\n\n# litry na każde 100 km\nna_100 = paliwo_l / trasa_km * 100\nif na_100 < 5:\n    ocena = \"oszczędne\"\nelif na_100 < 8:\n    ocena = \"typowe\"\nelse:\n    ocena = \"paliwożerne\"\nprint(f\"Spalanie: {na_100:.1f} l/100 km ({ocena})\")\n",
  "wynik": "Spalanie: 6.5 l/100 km (typowe)\n",
  "kompendium": [
   "operatory-arytmetyczne",
   "instrukcje-warunkowe-if-elif-else"
  ],
  "wykres": false,
  "sytuacja": "<p>Wróciłeś z trasy: przejechałeś <b>640 km</b> i zatankowałeś <b>41,6 l</b> paliwa. Chcesz wiedzieć, ile auto pali na 100 km.</p><p>Czy to spalanie jest oszczędne (poniżej 5 l), typowe (od 5 do 8 l) czy paliwożerne (8 l i więcej)?</p>",
  "dane": "zmienne <code>trasa_km</code> i <code>paliwo_l</code> w kodzie startowym; wzór: spalanie = paliwo / km · 100.",
  "odpowiedz": "jedna linijka: spalanie z 1 miejscem po przecinku i ocena w nawiasie + jedno zdanie wniosku.",
  "wniosek": "Auto spaliło 6.5 l na 100 km — to typowe spalanie.",
  "stopnie": {
   "1": "trasa_km = 640\npaliwo_l = 41.6\n\n",
   "2": "trasa_km = 640\npaliwo_l = 41.6\n\n# TODO: policz spalanie na 100 km (wzór w treści)\nna_100 = ___\n\n# TODO: ustal ocenę: poniżej 5 — oszczędne, poniżej 8 — typowe, w innym razie — paliwożerne\n\n# TODO: wypisz spalanie (1 miejsce po przecinku) i ocenę\n",
   "3": "trasa_km = 640\npaliwo_l = 41.6\n\nna_100 = paliwo_l / trasa_km * 100\nif na_100 < 5:\n    ocena = \"oszczędne\"\nelif ___:\n    ocena = \"typowe\"\nelse:\n    ocena = ___\nprint(f\"Spalanie: {na_100:.1f} l/100 km ({ocena})\")\n",
   "4": "trasa_km = 640\npaliwo_l = 41.6\n\n# litry podzielone przez kilometry, razy 100\nna_100 = paliwo_l / ___ * 100\n# progi sprawdzamy od najmniejszego — wygrywa pierwszy pasujący\nif na_100 < ___:\n    ocena = \"oszczędne\"\nelif na_100 < ___:\n    ocena = \"typowe\"\nelse:\n    ocena = ___\nprint(f\"Spalanie: {na_100:.1f} l/100 km ({___})\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-py-podstawy-09",
  "temat": "py-podstawy",
  "title": "Ile trwa nagranie z zebrania?",
  "difficulty": "medium",
  "html": "<p>Plik z nagraniem zebrania pokazuje długość: <b>7385 sekund</b>. Kolega pyta: „ile to godzin?”.</p><p>Podaj mu czas w godzinach, minutach i sekundach.</p><p><b>Dane:</b> zmienna <code>sekundy</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> jedna linijka w stylu <code>2 h 3 min 5 s</code> + jedno zdanie wniosku.</p>",
  "starter": "sekundy = 7385\n\n# TODO: ile pełnych godzin? (godzina = 3600 sekund)\ngodziny = ___\n\n# TODO: ile sekund zostaje ponad pełne godziny?\n\n# TODO: z tej reszty: ile pełnych minut i ile sekund\n\n# TODO: wypisz w stylu „2 h 3 min 5 s”\n",
  "solution": "sekundy = 7385\n\ngodziny = sekundy // 3600\nreszta = sekundy % 3600        # sekundy ponad pełne godziny\nminuty = reszta // 60\nsek = reszta % 60\nprint(f\"{godziny} h {minuty} min {sek} s\")\n",
  "wynik": "2 h 3 min 5 s\n",
  "kompendium": [
   "operatory-arytmetyczne"
  ],
  "wykres": false,
  "sytuacja": "<p>Plik z nagraniem zebrania pokazuje długość: <b>7385 sekund</b>. Kolega pyta: „ile to godzin?”.</p><p>Podaj mu czas w godzinach, minutach i sekundach.</p>",
  "dane": "zmienna <code>sekundy</code> w kodzie startowym.",
  "odpowiedz": "jedna linijka w stylu <code>2 h 3 min 5 s</code> + jedno zdanie wniosku.",
  "wniosek": "Nagranie trwa 2 h 3 min 5 s, czyli trochę ponad dwie godziny.",
  "stopnie": {
   "1": "sekundy = 7385\n\n",
   "2": "sekundy = 7385\n\n# TODO: ile pełnych godzin? (godzina = 3600 sekund)\ngodziny = ___\n\n# TODO: ile sekund zostaje ponad pełne godziny?\n\n# TODO: z tej reszty: ile pełnych minut i ile sekund\n\n# TODO: wypisz w stylu „2 h 3 min 5 s”\n",
   "3": "sekundy = 7385\n\ngodziny = sekundy // 3600\nreszta = sekundy ___ 3600\nminuty = reszta // ___\nsek = ___\nprint(f\"{godziny} h {minuty} min {sek} s\")\n",
   "4": "sekundy = 7385\n\n# // = ile razy mieści się w całości (bez części po przecinku)\ngodziny = sekundy // ___\n# % = reszta z dzielenia: sekundy ponad pełne godziny\nreszta = sekundy % ___\n# minuta = 60 sekund\nminuty = reszta // ___\nsek = reszta % ___\nprint(f\"{godziny} h {minuty} min {___} s\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-py-podstawy-10",
  "temat": "py-podstawy",
  "title": "Dlaczego 0,1 + 0,2 to nie 0,3?",
  "difficulty": "medium",
  "html": "<p>Księgowa sprawdza w Pythonie, czy 0,1 + 0,2 to 0,3 — i dostaje „False”. Do tego 2,675 zaokrąglone do groszy daje jej 2,67, a nie 2,68.</p><p>Pokaż, co się dzieje, jak bezpiecznie porównać takie liczby i jak wypisać kwotę 1234567,891, żeby dało się ją przeczytać (separator tysięcy, grosze).</p><p><b>Dane:</b> zmienne <code>a = 0.1 + 0.2</code>, <code>b = 2.675</code>, <code>c = 1234567.891</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> cztery linijki: <code>a</code> i wynik zwykłego porównania z 0.3, porównanie „z tolerancją”, zaokrąglone <code>b</code>, ładnie wypisane <code>c</code> + jedno zdanie wniosku.</p>",
  "starter": "a = 0.1 + 0.2\nb = 2.675\nc = 1234567.891\n\nimport math\n# TODO: wypisz a i wynik porównania a == 0.3\nprint(a, ___)\n\n# TODO: porównaj a z 0.3 „z tolerancją” (funkcja z modułu math)\n\n# TODO: zaokrąglij b do 2 miejsc\n\n# TODO: wypisz c z separatorem tysięcy i 2 miejscami po przecinku\n",
  "solution": "a = 0.1 + 0.2\nb = 2.675\nc = 1234567.891\n\nimport math\nprint(a, a == 0.3)              # 0.30000000000000004 False — „prawie” 0.3\nprint(math.isclose(a, 0.3))     # porównanie z tolerancją\nprint(round(b, 2))              # 2.675 jest zapisane jako 2.67499… → 2.67\nprint(f\"{c:,.2f}\")              # separator tysięcy\n",
  "wynik": "0.30000000000000004 False\nTrue\n2.67\n1,234,567.89\n",
  "kompendium": [
   "podstawowe-typy-danych",
   "rzutowanie-typow-casting",
   "nowoczesne-formatowanie-f-stringi"
  ],
  "wykres": false,
  "sytuacja": "<p>Księgowa sprawdza w Pythonie, czy 0,1 + 0,2 to 0,3 — i dostaje „False”. Do tego 2,675 zaokrąglone do groszy daje jej 2,67, a nie 2,68.</p><p>Pokaż, co się dzieje, jak bezpiecznie porównać takie liczby i jak wypisać kwotę 1234567,891, żeby dało się ją przeczytać (separator tysięcy, grosze).</p>",
  "dane": "zmienne <code>a = 0.1 + 0.2</code>, <code>b = 2.675</code>, <code>c = 1234567.891</code> w kodzie startowym.",
  "odpowiedz": "cztery linijki: <code>a</code> i wynik zwykłego porównania z 0.3, porównanie „z tolerancją”, zaokrąglone <code>b</code>, ładnie wypisane <code>c</code> + jedno zdanie wniosku.",
  "wniosek": "0.1 + 0.2 to w komputerze 0.30000000000000004, więc zwykłe porównanie daje False — liczby z przecinkiem porównuję z tolerancją, a kwotę wypisuję jako 1,234,567.89.",
  "stopnie": {
   "1": "a = 0.1 + 0.2\nb = 2.675\nc = 1234567.891\n\n",
   "2": "a = 0.1 + 0.2\nb = 2.675\nc = 1234567.891\n\nimport math\n# TODO: wypisz a i wynik porównania a == 0.3\nprint(a, ___)\n\n# TODO: porównaj a z 0.3 „z tolerancją” (funkcja z modułu math)\n\n# TODO: zaokrąglij b do 2 miejsc\n\n# TODO: wypisz c z separatorem tysięcy i 2 miejscami po przecinku\n",
   "3": "a = 0.1 + 0.2\nb = 2.675\nc = 1234567.891\n\nimport math\nprint(a, a == 0.3)\nprint(math.___(a, 0.3))\nprint(round(b, ___))\nprint(f\"{c:___}\")\n",
   "4": "a = 0.1 + 0.2\nb = 2.675\nc = 1234567.891\n\nimport math\nprint(a, a == ___)\n# funkcja z math, której nazwa znaczy „czy blisko” (is close)\nprint(math.___(a, 0.3))\n# round(liczba, ile miejsc po przecinku)\nprint(___(b, 2))\n# , = separator tysięcy, .2f = 2 miejsca po przecinku\nprint(f\"{c:___}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-py-podstawy-11",
  "temat": "py-podstawy",
  "title": "Ceny na skali od 0 do 1",
  "difficulty": "hard",
  "html": "<p>W sklepie najtańszy produkt kosztuje <b>4 zł</b>, a najdroższy <b>36 zł</b>. Chcesz porównać ceny z innymi cechami (np. wagą), więc pokazujesz je na wspólnej skali od 0 do 1.</p><p>Gdzie na tej skali wypadają ceny <b>4</b>, <b>20</b> i <b>30 zł</b>?</p><p><b>Dane:</b> zmienne <code>mini</code>, <code>maksi</code>, <code>p1</code>, <code>p2</code>, <code>p3</code> w kodzie startowym; wzór: x′ = (x − min) / (max − min).</p><p><b>Odpowiedz:</b> trzy liczby z 3 miejscami po przecinku w jednej linijce, oddzielone przecinkami + jedno zdanie wniosku.</p>",
  "starter": "mini = 4\nmaksi = 36\np1 = 4\np2 = 20\np3 = 30\n\n# TODO: rozpiętość cen: największa minus najmniejsza\nrozpietosc = ___\n\n# TODO: przeskaluj każdą z trzech cen wzorem z treści\n\n# TODO: wypisz trzy wyniki w jednej linijce (3 miejsca po przecinku)\n",
  "solution": "mini = 4\nmaksi = 36\np1 = 4\np2 = 20\np3 = 30\n\nrozpietosc = maksi - mini\ns1 = (p1 - mini) / rozpietosc\ns2 = (p2 - mini) / rozpietosc\ns3 = (p3 - mini) / rozpietosc\nprint(f\"{s1:.3f}, {s2:.3f}, {s3:.3f}\")\n",
  "wynik": "0.000, 0.500, 0.812\n",
  "kompendium": [
   "operatory-arytmetyczne",
   "pojecie-normalizacja"
  ],
  "wykres": false,
  "sytuacja": "<p>W sklepie najtańszy produkt kosztuje <b>4 zł</b>, a najdroższy <b>36 zł</b>. Chcesz porównać ceny z innymi cechami (np. wagą), więc pokazujesz je na wspólnej skali od 0 do 1.</p><p>Gdzie na tej skali wypadają ceny <b>4</b>, <b>20</b> i <b>30 zł</b>?</p>",
  "dane": "zmienne <code>mini</code>, <code>maksi</code>, <code>p1</code>, <code>p2</code>, <code>p3</code> w kodzie startowym; wzór: x′ = (x − min) / (max − min).",
  "odpowiedz": "trzy liczby z 3 miejscami po przecinku w jednej linijce, oddzielone przecinkami + jedno zdanie wniosku.",
  "wniosek": "Cena 4 zł to 0.000 (najtańsza), 20 zł wypada dokładnie w połowie skali (0.500), a 30 zł blisko góry (0.812).",
  "stopnie": {
   "1": "mini = 4\nmaksi = 36\np1 = 4\np2 = 20\np3 = 30\n\n",
   "2": "mini = 4\nmaksi = 36\np1 = 4\np2 = 20\np3 = 30\n\n# TODO: rozpiętość cen: największa minus najmniejsza\nrozpietosc = ___\n\n# TODO: przeskaluj każdą z trzech cen wzorem z treści\n\n# TODO: wypisz trzy wyniki w jednej linijce (3 miejsca po przecinku)\n",
   "3": "mini = 4\nmaksi = 36\np1 = 4\np2 = 20\np3 = 30\n\nrozpietosc = maksi - mini\ns1 = (p1 - mini) / rozpietosc\ns2 = (___ - mini) / rozpietosc\ns3 = ___\nprint(f\"{s1:.3f}, {s2:.3f}, {___:.3f}\")\n",
   "4": "mini = 4\nmaksi = 36\np1 = 4\np2 = 20\np3 = 30\n\nrozpietosc = maksi - ___\n# (cena − najmniejsza) / rozpiętość\ns1 = (p1 - mini) / ___\ns2 = (p2 - ___) / rozpietosc\ns3 = (___ - mini) / rozpietosc\n# :.3f = 3 miejsca po przecinku\nprint(f\"{s1:.3f}, {s2:.3f}, {s3:___}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-py-podstawy-12",
  "temat": "py-podstawy",
  "title": "Rata kredytu sąsiada",
  "difficulty": "hard",
  "html": "<p>Sąsiad bierze <b>12 000 zł</b> kredytu na <b>24 raty</b> miesięczne, oprocentowanie <b>9% rocznie</b>.</p><p>Pyta Cię: ile wyniesie rata i ile w sumie odda bankowi ponad pożyczoną kwotę?</p><p><b>Dane:</b> zmienne <code>kwota</code>, <code>proc_rok</code> i <code>n</code> w kodzie startowym; wzór raty: K · r · (1 + r)ⁿ / ((1 + r)ⁿ − 1), gdzie r = oprocentowanie miesięczne jako ułamek.</p><p><b>Odpowiedz:</b> trzy kwoty z groszami: rata, łączna spłata i odsetki + jedno zdanie wniosku dla sąsiada.</p>",
  "starter": "kwota = 12000\nproc_rok = 9\nn = 24\n\n# TODO: oprocentowanie miesięczne jako ułamek (9% rocznie → na miesiąc)\nr = ___\n\n# TODO: rata ze wzoru z treści (potęga w Pythonie to **)\n\n# TODO: łączna spłata i odsetki (spłata minus kwota)\n\n# TODO: wypisz ratę, łączną spłatę i odsetki z groszami\n",
  "solution": "kwota = 12000\nproc_rok = 9\nn = 24\n\nr = proc_rok / 100 / 12                       # oprocentowanie miesięczne jako ułamek\nrata = kwota * r * (1 + r) ** n / ((1 + r) ** n - 1)\nsplata = rata * n\nodsetki = splata - kwota\nprint(f\"Rata: {rata:.2f} zł\")\nprint(f\"Łącznie: {splata:.2f} zł\")\nprint(f\"Odsetki: {odsetki:.2f} zł\")\n",
  "wynik": "Rata: 548.22 zł\nŁącznie: 13157.21 zł\nOdsetki: 1157.21 zł\n",
  "kompendium": [
   "operatory-arytmetyczne",
   "nowoczesne-formatowanie-f-stringi"
  ],
  "wykres": false,
  "sytuacja": "<p>Sąsiad bierze <b>12 000 zł</b> kredytu na <b>24 raty</b> miesięczne, oprocentowanie <b>9% rocznie</b>.</p><p>Pyta Cię: ile wyniesie rata i ile w sumie odda bankowi ponad pożyczoną kwotę?</p>",
  "dane": "zmienne <code>kwota</code>, <code>proc_rok</code> i <code>n</code> w kodzie startowym; wzór raty: K · r · (1 + r)ⁿ / ((1 + r)ⁿ − 1), gdzie r = oprocentowanie miesięczne jako ułamek.",
  "odpowiedz": "trzy kwoty z groszami: rata, łączna spłata i odsetki + jedno zdanie wniosku dla sąsiada.",
  "wniosek": "Rata wyniesie 548.22 zł; przez 24 miesiące sąsiad odda 13157.21 zł, czyli 1157.21 zł ponad pożyczoną kwotę.",
  "stopnie": {
   "1": "kwota = 12000\nproc_rok = 9\nn = 24\n\n",
   "2": "kwota = 12000\nproc_rok = 9\nn = 24\n\n# TODO: oprocentowanie miesięczne jako ułamek (9% rocznie → na miesiąc)\nr = ___\n\n# TODO: rata ze wzoru z treści (potęga w Pythonie to **)\n\n# TODO: łączna spłata i odsetki (spłata minus kwota)\n\n# TODO: wypisz ratę, łączną spłatę i odsetki z groszami\n",
   "3": "kwota = 12000\nproc_rok = 9\nn = 24\n\nr = proc_rok / 100 / 12\nrata = kwota * r * (1 + r) ** n / ((1 + r) ** n - 1)\nsplata = ___\nodsetki = ___\nprint(f\"Rata: {rata:.2f} zł\")\nprint(f\"Łącznie: {___:.2f} zł\")\nprint(f\"Odsetki: {odsetki:.2f} zł\")\n",
   "4": "kwota = 12000\nproc_rok = 9\nn = 24\n\n# procent → ułamek (/ 100), rok → miesiąc (/ 12)\nr = proc_rok / ___ / ___\n# ** = potęga; nawiasy wokół (1 + r) są konieczne\nrata = kwota * r * (1 + r) ** ___ / ((1 + r) ** n - 1)\n# rata razy liczba rat\nsplata = rata * ___\nodsetki = splata - ___\nprint(f\"Rata: {rata:.2f} zł\")\nprint(f\"Łącznie: {splata:.2f} zł\")\nprint(f\"Odsetki: {___:.2f} zł\")\n"
  }
 }
]);
