// PULA ZADAŃ (tryb „Bez AI” generatora w Pracowni) — temat: Warunki i pętle.
// AUTOGENEROWANE ze specyfikacji; „Ma wyjść” = prawdziwy wydruk rozwiązania wzorcowego. Każde zadanie samodzielne.
window.PULA_ZADAN = (window.PULA_ZADAN || []).concat([
 {
  "type": "exercise",
  "id": "pz-petle-01",
  "temat": "petle",
  "title": "Loteria na festynie",
  "difficulty": "easy",
  "html": "<p>Na szkolnym festynie jest loteria: <b>parzyste</b> numery losów wygrywają drobny upominek. Wylosowałeś los numer <b>37</b>.</p><p>Wygrałeś czy nie?</p><p><b>Dane:</b> zmienna <code>n</code> (numer losu) w kodzie startowym.</p><p><b>Odpowiedz:</b> jedna linijka: <code>37 jest parzysta</code> albo <code>37 jest nieparzysta</code> + jedno zdanie wniosku.</p>",
  "starter": "n = 37\n\n# TODO: jeśli liczba jest parzysta (reszta z dzielenia przez 2 to 0) — wypisz „… jest parzysta”,\n#   w przeciwnym razie „… jest nieparzysta”\nif ___:\n    print(n, \"jest parzysta\")\n",
  "solution": "n = 37\n\nif n % 2 == 0:\n    print(n, \"jest parzysta\")\nelse:\n    print(n, \"jest nieparzysta\")\n",
  "wynik": "37 jest nieparzysta\n",
  "kompendium": [
   "instrukcje-warunkowe-if-elif-else"
  ],
  "wykres": false,
  "sytuacja": "<p>Na szkolnym festynie jest loteria: <b>parzyste</b> numery losów wygrywają drobny upominek. Wylosowałeś los numer <b>37</b>.</p><p>Wygrałeś czy nie?</p>",
  "dane": "zmienna <code>n</code> (numer losu) w kodzie startowym.",
  "odpowiedz": "jedna linijka: <code>37 jest parzysta</code> albo <code>37 jest nieparzysta</code> + jedno zdanie wniosku.",
  "wniosek": "Los 37 jest nieparzysty, więc tym razem bez upominku.",
  "stopnie": {
   "1": "n = 37\n\n",
   "2": "n = 37\n\n# TODO: jeśli liczba jest parzysta (reszta z dzielenia przez 2 to 0) — wypisz „… jest parzysta”,\n#   w przeciwnym razie „… jest nieparzysta”\nif ___:\n    print(n, \"jest parzysta\")\n",
   "3": "n = 37\n\nif n % 2 == ___:\n    print(n, \"jest parzysta\")\nelse:\n    print(n, \"jest ___\")\n",
   "4": "n = 37\n\n# % = reszta z dzielenia; parzysta → reszta z dzielenia przez 2 wynosi 0\nif n % ___ == 0:\n    print(n, \"jest parzysta\")\nelse:\n    print(___, \"jest nieparzysta\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-petle-02",
  "temat": "petle",
  "title": "Jaka ocena za test?",
  "difficulty": "easy",
  "html": "<p>Ola dostała z testu <b>74 punkty</b> na 100. Skala: od 90 — bardzo dobry, od 75 — dobry, od 50 — dostateczny, poniżej 50 — niedostateczny.</p><p>Jaką ocenę dostanie? Zabrakło jej dużo do lepszej?</p><p><b>Dane:</b> zmienna <code>punkty</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> jedna linijka: punkty → ocena + jedno zdanie wniosku.</p>",
  "starter": "punkty = 74\n\n# TODO: sprawdź progi od najwyższego (90, 75, 50) i ustal ocenę słownie\nif ___:\n    ocena = \"bardzo dobry\"\n\n# TODO: wypisz punkty i ocenę\n",
  "solution": "punkty = 74\n\nif punkty >= 90:\n    ocena = \"bardzo dobry\"\nelif punkty >= 75:\n    ocena = \"dobry\"\nelif punkty >= 50:\n    ocena = \"dostateczny\"\nelse:\n    ocena = \"niedostateczny\"\nprint(punkty, \"→\", ocena)\n",
  "wynik": "74 → dostateczny\n",
  "kompendium": [
   "instrukcje-warunkowe-if-elif-else"
  ],
  "wykres": false,
  "sytuacja": "<p>Ola dostała z testu <b>74 punkty</b> na 100. Skala: od 90 — bardzo dobry, od 75 — dobry, od 50 — dostateczny, poniżej 50 — niedostateczny.</p><p>Jaką ocenę dostanie? Zabrakło jej dużo do lepszej?</p>",
  "dane": "zmienna <code>punkty</code> w kodzie startowym.",
  "odpowiedz": "jedna linijka: punkty → ocena + jedno zdanie wniosku.",
  "wniosek": "74 punkty to ocena dostateczna — do dobrej zabrakło zaledwie jednego punktu (próg 75).",
  "stopnie": {
   "1": "punkty = 74\n\n",
   "2": "punkty = 74\n\n# TODO: sprawdź progi od najwyższego (90, 75, 50) i ustal ocenę słownie\nif ___:\n    ocena = \"bardzo dobry\"\n\n# TODO: wypisz punkty i ocenę\n",
   "3": "punkty = 74\n\nif punkty >= 90:\n    ocena = \"bardzo dobry\"\nelif punkty >= ___:\n    ocena = \"dobry\"\nelif ___:\n    ocena = \"dostateczny\"\nelse:\n    ocena = ___\nprint(punkty, \"→\", ocena)\n",
   "4": "punkty = 74\n\n# sprawdzamy od najwyższego progu — wygrywa pierwszy pasujący\nif punkty >= ___:\n    ocena = \"bardzo dobry\"\nelif punkty >= 75:\n    ocena = \"dobry\"\nelif punkty >= ___:\n    ocena = \"dostateczny\"\n# else = gdy żaden próg nie pasuje\nelse:\n    ocena = \"___\"\nprint(punkty, \"→\", ___)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-petle-03",
  "temat": "petle",
  "title": "Lista zadań na dziś",
  "difficulty": "easy",
  "html": "<p>Rano wypisujesz zadania na dziś: mail, raport, spotkanie i kod. Chcesz je mieć ponumerowane od 1 — tak, żeby na spotkaniu powiedzieć „zrobiłem punkty 1 i 2” — a pod spodem liczbę wszystkich zadań.</p><p><b>Dane:</b> lista <code>zadania</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> ponumerowana lista (<code>1. mail</code> …) i liczba zadań + jedno zdanie wniosku.</p>",
  "starter": "zadania = [\"mail\", \"raport\", \"spotkanie\", \"kod\"]\n\n# TODO: przejdź po zadaniach z numerem od 1 i wypisz „1. mail” itd.\nfor nr, z in ___:\n    ___\n\n# TODO: wypisz liczbę zadań\n",
  "solution": "zadania = [\"mail\", \"raport\", \"spotkanie\", \"kod\"]\n\nfor nr, z in enumerate(zadania, start=1):\n    print(f\"{nr}. {z}\")\nprint(\"Zadań:\", len(zadania))\n",
  "wynik": "1. mail\n2. raport\n3. spotkanie\n4. kod\nZadań: 4\n",
  "kompendium": [
   "petla-for-i-iteracja-po-kolekcjach"
  ],
  "wykres": false,
  "sytuacja": "<p>Rano wypisujesz zadania na dziś: mail, raport, spotkanie i kod. Chcesz je mieć ponumerowane od 1 — tak, żeby na spotkaniu powiedzieć „zrobiłem punkty 1 i 2” — a pod spodem liczbę wszystkich zadań.</p>",
  "dane": "lista <code>zadania</code> w kodzie startowym.",
  "odpowiedz": "ponumerowana lista (<code>1. mail</code> …) i liczba zadań + jedno zdanie wniosku.",
  "wniosek": "Na dziś mam 4 zadania; spotkanie jest punktem 3.",
  "stopnie": {
   "1": "zadania = [\"mail\", \"raport\", \"spotkanie\", \"kod\"]\n\n",
   "2": "zadania = [\"mail\", \"raport\", \"spotkanie\", \"kod\"]\n\n# TODO: przejdź po zadaniach z numerem od 1 i wypisz „1. mail” itd.\nfor nr, z in ___:\n    ___\n\n# TODO: wypisz liczbę zadań\n",
   "3": "zadania = [\"mail\", \"raport\", \"spotkanie\", \"kod\"]\n\nfor nr, z in enumerate(zadania, start=___):\n    print(f\"{nr}. {___}\")\nprint(\"Zadań:\", ___)\n",
   "4": "zadania = [\"mail\", \"raport\", \"spotkanie\", \"kod\"]\n\n# enumerate daje numer i element; start=1 = numeracja od 1\nfor nr, z in ___(zadania, start=1):\n    print(f\"{___}. {z}\")\nprint(\"Zadań:\", len(___))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-petle-04",
  "temat": "petle",
  "title": "Zakład o sumę od 1 do 100",
  "difficulty": "easy",
  "html": "<p>Kolega założył się z Tobą o kawę, że suma wszystkich liczb od <b>1 do 100</b> to dokładnie 5050. Chcesz to sprawdzić, dodając liczby po kolei — a potem jeszcze raz, gotową funkcją, dla pewności.</p><p>Kto stawia kawę?</p><p><b>Dane:</b> brak — liczby od 1 do 100 tworzy sam kod.</p><p><b>Odpowiedz:</b> suma i True/False „czy zgadza się z gotową funkcją” + jedno zdanie wniosku.</p>",
  "starter": "suma = 0\n# TODO: dodawaj kolejne liczby od 1 do 100 do zmiennej suma\nfor i in ___:\n    ___\n\n# TODO: wypisz sumę i porównaj z sum(range(1, 101))\n",
  "solution": "suma = 0\nfor i in range(1, 101):\n    suma += i          # to samo co suma = suma + i\nprint(suma, suma == sum(range(1, 101)))\n",
  "wynik": "5050 True\n",
  "kompendium": [
   "petla-for-i-iteracja-po-kolekcjach"
  ],
  "wykres": false,
  "sytuacja": "<p>Kolega założył się z Tobą o kawę, że suma wszystkich liczb od <b>1 do 100</b> to dokładnie 5050. Chcesz to sprawdzić, dodając liczby po kolei — a potem jeszcze raz, gotową funkcją, dla pewności.</p><p>Kto stawia kawę?</p>",
  "dane": "brak — liczby od 1 do 100 tworzy sam kod.",
  "odpowiedz": "suma i True/False „czy zgadza się z gotową funkcją” + jedno zdanie wniosku.",
  "wniosek": "Suma to rzeczywiście 5050 (oba sposoby się zgadzają: True) — kawę stawiam ja.",
  "stopnie": {
   "1": "",
   "2": "suma = 0\n# TODO: dodawaj kolejne liczby od 1 do 100 do zmiennej suma\nfor i in ___:\n    ___\n\n# TODO: wypisz sumę i porównaj z sum(range(1, 101))\n",
   "3": "suma = 0\nfor i in range(1, ___):\n    suma ___ i\nprint(suma, suma == ___)\n",
   "4": "suma = 0\n# range(1, 101) = od 1 do 100 (górna granica nie wchodzi)\nfor i in range(___, 101):\n    # += = dodaj do tego, co już jest\n    suma += ___\nprint(suma, suma == sum(range(1, ___)))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-petle-05",
  "temat": "petle",
  "title": "Ile było ciepłych dni?",
  "difficulty": "easy",
  "html": "<p>Planujesz otwarcie budki z lodami i patrzysz na temperatury maksymalne z ostatnich 10 dni. Lody sprzedają się dobrze od <b>15°C</b> w górę.</p><p>Ile dni było „lodowych” i jaki to procent wszystkich dni?</p><p><b>Dane:</b> lista <code>tmax</code> (temperatury maksymalne z 10 dni) w kodzie startowym.</p><p><b>Odpowiedz:</b> liczba ciepłych dni i procent (bez miejsc po przecinku) + jedno zdanie wniosku.</p>",
  "starter": "tmax = [8, 12, 15, 11, 17, 19, 9, 14, 16, 21]\n\ncieple = 0\n# TODO: dla każdej temperatury: jeśli co najmniej 15 — zwiększ licznik\nfor t in tmax:\n    ___\n\n# TODO: wypisz liczbę ciepłych dni i ich procent\n",
  "solution": "tmax = [8, 12, 15, 11, 17, 19, 9, 14, 16, 21]\n\ncieple = 0\nfor t in tmax:\n    if t >= 15:\n        cieple += 1\nprint(\"Ciepłych dni:\", cieple)\nprint(f\"To {cieple / len(tmax):.0%} dni\")\n",
  "wynik": "Ciepłych dni: 5\nTo 50% dni\n",
  "kompendium": [
   "petla-for-i-iteracja-po-kolekcjach",
   "instrukcje-warunkowe-if-elif-else"
  ],
  "wykres": false,
  "sytuacja": "<p>Planujesz otwarcie budki z lodami i patrzysz na temperatury maksymalne z ostatnich 10 dni. Lody sprzedają się dobrze od <b>15°C</b> w górę.</p><p>Ile dni było „lodowych” i jaki to procent wszystkich dni?</p>",
  "dane": "lista <code>tmax</code> (temperatury maksymalne z 10 dni) w kodzie startowym.",
  "odpowiedz": "liczba ciepłych dni i procent (bez miejsc po przecinku) + jedno zdanie wniosku.",
  "wniosek": "Ciepłych dni było 5, czyli 50% — co drugi dzień sprzedaż lodów miałaby sens.",
  "stopnie": {
   "1": "tmax = [8, 12, 15, 11, 17, 19, 9, 14, 16, 21]\n\n",
   "2": "tmax = [8, 12, 15, 11, 17, 19, 9, 14, 16, 21]\n\ncieple = 0\n# TODO: dla każdej temperatury: jeśli co najmniej 15 — zwiększ licznik\nfor t in tmax:\n    ___\n\n# TODO: wypisz liczbę ciepłych dni i ich procent\n",
   "3": "tmax = [8, 12, 15, 11, 17, 19, 9, 14, 16, 21]\n\ncieple = 0\nfor t in tmax:\n    if t >= ___:\n        cieple += 1\nprint(\"Ciepłych dni:\", cieple)\nprint(f\"To {___:.0%} dni\")\n",
   "4": "tmax = [8, 12, 15, 11, 17, 19, 9, 14, 16, 21]\n\ncieple = 0\nfor t in tmax:\n    # próg z treści zadania\n    if t >= ___:\n        # zwiększ licznik o 1\n        cieple ___ 1\nprint(\"Ciepłych dni:\", cieple)\n# ułamek = ciepłe / wszystkie; :.0% = procent bez miejsc po przecinku\nprint(f\"To {cieple / ___(tmax):.0%} dni\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-petle-06",
  "temat": "petle",
  "title": "Kiedy uzbieram na rower?",
  "difficulty": "medium",
  "html": "<p>Odkładasz <b>350 zł</b> miesięcznie na rower za <b>5000 zł</b>. Bank co miesiąc dolicza <b>1%</b> od tego, co już jest na koncie.</p><p>Po ilu miesiącach uzbierasz potrzebną kwotę i ile wtedy będzie na koncie?</p><p><b>Dane:</b> zmienne <code>wplata</code>, <code>proc</code> (procent miesięcznie) i <code>cel</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> liczba miesięcy i kwota końcowa z groszami + jedno zdanie wniosku.</p>",
  "starter": "wplata = 350\nproc = 1\ncel = 5000\n\nkwota = 0\nmiesiace = 0\n# TODO: dopóki kwota jest mniejsza od celu: dolicz odsetki, dodaj wpłatę, policz miesiąc\nwhile ___:\n    ___\n\n# TODO: wypisz liczbę miesięcy i kwotę z groszami\n",
  "solution": "wplata = 350\nproc = 1\ncel = 5000\n\nkwota = 0\nmiesiace = 0\nwhile kwota < cel:\n    kwota *= 1 + proc / 100     # odsetki od tego, co już jest\n    kwota += wplata\n    miesiace += 1\nprint(\"Miesięcy:\", miesiace)\nprint(f\"Kwota: {kwota:.2f} zł\")\n",
  "wynik": "Miesięcy: 14\nKwota: 5231.60 zł\n",
  "kompendium": [
   "petla-while"
  ],
  "wykres": false,
  "sytuacja": "<p>Odkładasz <b>350 zł</b> miesięcznie na rower za <b>5000 zł</b>. Bank co miesiąc dolicza <b>1%</b> od tego, co już jest na koncie.</p><p>Po ilu miesiącach uzbierasz potrzebną kwotę i ile wtedy będzie na koncie?</p>",
  "dane": "zmienne <code>wplata</code>, <code>proc</code> (procent miesięcznie) i <code>cel</code> w kodzie startowym.",
  "odpowiedz": "liczba miesięcy i kwota końcowa z groszami + jedno zdanie wniosku.",
  "wniosek": "Na rower uzbieram po 14 miesiącach — będę miał wtedy 5231.60 zł, czyli trochę ponad cel.",
  "stopnie": {
   "1": "wplata = 350\nproc = 1\ncel = 5000\n\n",
   "2": "wplata = 350\nproc = 1\ncel = 5000\n\nkwota = 0\nmiesiace = 0\n# TODO: dopóki kwota jest mniejsza od celu: dolicz odsetki, dodaj wpłatę, policz miesiąc\nwhile ___:\n    ___\n\n# TODO: wypisz liczbę miesięcy i kwotę z groszami\n",
   "3": "wplata = 350\nproc = 1\ncel = 5000\n\nkwota = 0\nmiesiace = 0\nwhile kwota < cel:\n    kwota *= 1 + proc / 100\n    kwota += ___\n    miesiace += ___\nprint(\"Miesięcy:\", miesiace)\nprint(f\"Kwota: {kwota:.2f} zł\")\n",
   "4": "wplata = 350\nproc = 1\ncel = 5000\n\nkwota = 0\nmiesiace = 0\n# while = powtarzaj, DOPÓKI warunek jest prawdziwy\nwhile kwota < ___:\n    # odsetki: kwota razy (1 + 1/100)\n    kwota *= 1 + proc / ___\n    kwota += wplata\n    miesiace += 1\nprint(\"Miesięcy:\", ___)\nprint(f\"Kwota: {kwota:___} zł\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-petle-07",
  "temat": "petle",
  "title": "Kiedy konto zeszło pod kreskę?",
  "difficulty": "medium",
  "html": "<p>Bank przysłał saldo konta z kolejnych dni. Interesuje Cię tylko jedno: <b>którego dnia po raz pierwszy</b> saldo spadło poniżej zera (wtedy bank pobrał opłatę za debet). Dalszych dni nie trzeba już sprawdzać.</p><p><b>Dane:</b> lista <code>saldo</code> (zł, dzień po dniu) w kodzie startowym.</p><p><b>Odpowiedz:</b> numer dnia z pierwszym ujemnym saldem i to saldo, potem „Koniec sprawdzania” + jedno zdanie wniosku.</p>",
  "starter": "saldo = [520, 340, 115, -40, 60, -10]\n\n# TODO: przejdź po saldach z numerem dnia (od 1); przy pierwszym ujemnym saldzie\n#   wypisz dzień i saldo, a potem przerwij pętlę\nfor dzien, s in enumerate(saldo, start=1):\n    ___\n\nprint(\"Koniec sprawdzania\")\n",
  "solution": "saldo = [520, 340, 115, -40, 60, -10]\n\nfor dzien, s in enumerate(saldo, start=1):\n    if s < 0:\n        print(f\"Debet w dniu {dzien}: {s} zł\")\n        break\nprint(\"Koniec sprawdzania\")\n",
  "wynik": "Debet w dniu 4: -40 zł\nKoniec sprawdzania\n",
  "kompendium": [
   "slowa-sterujace-petla"
  ],
  "wykres": false,
  "sytuacja": "<p>Bank przysłał saldo konta z kolejnych dni. Interesuje Cię tylko jedno: <b>którego dnia po raz pierwszy</b> saldo spadło poniżej zera (wtedy bank pobrał opłatę za debet). Dalszych dni nie trzeba już sprawdzać.</p>",
  "dane": "lista <code>saldo</code> (zł, dzień po dniu) w kodzie startowym.",
  "odpowiedz": "numer dnia z pierwszym ujemnym saldem i to saldo, potem „Koniec sprawdzania” + jedno zdanie wniosku.",
  "wniosek": "Konto pierwszy raz zeszło pod kreskę w dniu 4 (saldo -40 zł) — tego dnia bank naliczył opłatę.",
  "stopnie": {
   "1": "saldo = [520, 340, 115, -40, 60, -10]\n\n",
   "2": "saldo = [520, 340, 115, -40, 60, -10]\n\n# TODO: przejdź po saldach z numerem dnia (od 1); przy pierwszym ujemnym saldzie\n#   wypisz dzień i saldo, a potem przerwij pętlę\nfor dzien, s in enumerate(saldo, start=1):\n    ___\n\nprint(\"Koniec sprawdzania\")\n",
   "3": "saldo = [520, 340, 115, -40, 60, -10]\n\nfor dzien, s in enumerate(saldo, start=1):\n    if s < ___:\n        print(f\"Debet w dniu {dzien}: {s} zł\")\n        ___\nprint(\"Koniec sprawdzania\")\n",
   "4": "saldo = [520, 340, 115, -40, 60, -10]\n\nfor dzien, s in enumerate(saldo, start=___):\n    # ujemne saldo = mniejsze od zera\n    if s < 0:\n        print(f\"Debet w dniu {___}: {s} zł\")\n        # słowo, które natychmiast kończy całą pętlę\n        ___\nprint(\"Koniec sprawdzania\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-petle-08",
  "temat": "petle",
  "title": "Czujnik, który czasem milczy",
  "difficulty": "medium",
  "html": "<p>Czujnik temperatury w serwerowni czasem nie wysyła odczytu — wtedy w danych pojawia się <code>None</code>. Administrator chce znać średnią temperaturę z odczytów, które naprawdę przyszły, i wiedzieć, ile ich było.</p><p><b>Dane:</b> lista <code>odczyty</code> (°C, braki jako <code>None</code>) w kodzie startowym.</p><p><b>Odpowiedz:</b> liczba poprawnych odczytów i ich średnia (2 miejsca po przecinku) + jedno zdanie wniosku.</p>",
  "starter": "odczyty = [21.5, None, 22.1, 23.0, None, 22.4]\n\nsuma, ile = 0, 0\n# TODO: pomiń braki (None); pozostałe odczyty dodawaj do sumy i policz\nfor x in odczyty:\n    ___\n\n# TODO: wypisz liczbę poprawnych odczytów i średnią\n",
  "solution": "odczyty = [21.5, None, 22.1, 23.0, None, 22.4]\n\nsuma, ile = 0, 0\nfor x in odczyty:\n    if x is None:\n        continue          # przejdź od razu do następnego odczytu\n    suma += x\n    ile += 1\nprint(\"Poprawnych:\", ile)\nprint(f\"Średnia: {suma / ile:.2f}\")\n",
  "wynik": "Poprawnych: 4\nŚrednia: 22.25\n",
  "kompendium": [
   "slowa-sterujace-petla"
  ],
  "wykres": false,
  "sytuacja": "<p>Czujnik temperatury w serwerowni czasem nie wysyła odczytu — wtedy w danych pojawia się <code>None</code>. Administrator chce znać średnią temperaturę z odczytów, które naprawdę przyszły, i wiedzieć, ile ich było.</p>",
  "dane": "lista <code>odczyty</code> (°C, braki jako <code>None</code>) w kodzie startowym.",
  "odpowiedz": "liczba poprawnych odczytów i ich średnia (2 miejsca po przecinku) + jedno zdanie wniosku.",
  "wniosek": "Przyszły 4 poprawne odczyty, średnio 22.25°C — temperatura w serwerowni jest w normie.",
  "stopnie": {
   "1": "odczyty = [21.5, None, 22.1, 23.0, None, 22.4]\n\n",
   "2": "odczyty = [21.5, None, 22.1, 23.0, None, 22.4]\n\nsuma, ile = 0, 0\n# TODO: pomiń braki (None); pozostałe odczyty dodawaj do sumy i policz\nfor x in odczyty:\n    ___\n\n# TODO: wypisz liczbę poprawnych odczytów i średnią\n",
   "3": "odczyty = [21.5, None, 22.1, 23.0, None, 22.4]\n\nsuma, ile = 0, 0\nfor x in odczyty:\n    if x is None:\n        ___\n    suma += x\n    ile += ___\nprint(\"Poprawnych:\", ile)\nprint(f\"Średnia: {___:.2f}\")\n",
   "4": "odczyty = [21.5, None, 22.1, 23.0, None, 22.4]\n\nsuma, ile = 0, 0\nfor x in odczyty:\n    # brak sprawdza się słowami „is None”\n    if x is ___:\n        # continue = pomiń resztę i weź następny odczyt\n        ___\n    suma += x\n    ile += 1\nprint(\"Poprawnych:\", ___)\nprint(f\"Średnia: {suma / ___:.2f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-petle-09",
  "temat": "petle",
  "title": "Tabliczka mnożenia dla siostry",
  "difficulty": "medium",
  "html": "<p>Młodsza siostra uczy się mnożenia i prosi o ściągawkę: tabliczkę mnożenia <b>od 1 do 5</b>, równo ułożoną w kolumny, żeby łatwo odczytać np. 4 × 3.</p><p><b>Dane:</b> brak — liczby od 1 do 5 tworzy sam kod.</p><p><b>Odpowiedz:</b> 5 wierszy po 5 liczb, wyrównanych do 3 znaków + jedno zdanie wniosku.</p>",
  "starter": "# TODO: dla każdego wiersza i od 1 do 5: zbierz iloczyny i * j (j od 1 do 5)\n#   wyrównane do 3 znaków, a potem wypisz wiersz jako jeden napis\nfor i in range(1, 6):\n    wiersz = []\n    ___\n",
  "solution": "for i in range(1, 6):\n    wiersz = []\n    for j in range(1, 6):\n        wiersz.append(f\"{i * j:3}\")\n    print(\"\".join(wiersz))\n",
  "wynik": "  1  2  3  4  5\n  2  4  6  8 10\n  3  6  9 12 15\n  4  8 12 16 20\n  5 10 15 20 25\n",
  "kompendium": [
   "zagniezdzone-petle"
  ],
  "wykres": false,
  "sytuacja": "<p>Młodsza siostra uczy się mnożenia i prosi o ściągawkę: tabliczkę mnożenia <b>od 1 do 5</b>, równo ułożoną w kolumny, żeby łatwo odczytać np. 4 × 3.</p>",
  "dane": "brak — liczby od 1 do 5 tworzy sam kod.",
  "odpowiedz": "5 wierszy po 5 liczb, wyrównanych do 3 znaków + jedno zdanie wniosku.",
  "wniosek": "W 4. wierszu i 3. kolumnie jest 12, czyli 4 × 3 = 12; największa liczba w tabliczce to 25.",
  "stopnie": {
   "1": "",
   "2": "# TODO: dla każdego wiersza i od 1 do 5: zbierz iloczyny i * j (j od 1 do 5)\n#   wyrównane do 3 znaków, a potem wypisz wiersz jako jeden napis\nfor i in range(1, 6):\n    wiersz = []\n    ___\n",
   "3": "for i in range(1, 6):\n    wiersz = []\n    for j in range(___, ___):\n        wiersz.append(f\"{___:3}\")\n    print(\"\".join(wiersz))\n",
   "4": "for i in range(1, ___):\n    # nowy wiersz = nowa, pusta lista\n    wiersz = []\n    # pętla w pętli: dla każdego i przechodzimy całe j\n    for j in range(1, 6):\n        # :3 = zajmij 3 znaki (liczby ładnie w kolumnach)\n        wiersz.append(f\"{i * ___:3}\")\n    # \"\".join sklei elementy listy w jeden napis\n    print(\"\".___(wiersz))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-petle-10",
  "temat": "petle",
  "title": "Czy w tym tygodniu da się suszyć pranie?",
  "difficulty": "medium",
  "html": "<p>Masz prognozę na 6 dni: opady (mm) i wiatr (km/h). Pranie suszysz na balkonie tylko w dni suche. Dzień jest <b>burzowy</b>, gdy opad przekracza 5 mm albo wiatr 40 km/h; <b>deszczowy</b>, gdy jest jakikolwiek opad; w pozostałych przypadkach — <b>suchy</b>.</p><p>Jaki będzie każdy dzień i ile dni nadaje się na pranie?</p><p><b>Dane:</b> listy <code>opad</code> i <code>wiatr</code> (6 dni) w kodzie startowym.</p><p><b>Odpowiedz:</b> numer dnia i kategoria dla każdego dnia, na końcu liczba dni suchych + jedno zdanie wniosku.</p>",
  "starter": "opad = [0, 2.5, 0, 12, 0.4, 0]\nwiatr = [10, 35, 8, 22, 41, 15]\n\nsuche = 0\n# TODO: przejdź po obu listach naraz (z numerem dnia od 1) i ustal kategorię dnia;\n#   suche dni policz\nfor nr, (o, w) in enumerate(zip(opad, wiatr), start=1):\n    ___\n\n# TODO: wypisz liczbę suchych dni\n",
  "solution": "opad = [0, 2.5, 0, 12, 0.4, 0]\nwiatr = [10, 35, 8, 22, 41, 15]\n\nsuche = 0\nfor nr, (o, w) in enumerate(zip(opad, wiatr), start=1):\n    if o > 5 or w > 40:\n        kat = \"burzowy\"\n    elif o > 0:\n        kat = \"deszczowy\"\n    else:\n        kat = \"suchy\"\n        suche += 1\n    print(nr, kat)\nprint(\"Suchych dni:\", suche)\n",
  "wynik": "1 suchy\n2 deszczowy\n3 suchy\n4 burzowy\n5 burzowy\n6 suchy\nSuchych dni: 3\n",
  "kompendium": [
   "instrukcje-warunkowe-if-elif-else",
   "petla-for-i-iteracja-po-kolekcjach"
  ],
  "wykres": false,
  "sytuacja": "<p>Masz prognozę na 6 dni: opady (mm) i wiatr (km/h). Pranie suszysz na balkonie tylko w dni suche. Dzień jest <b>burzowy</b>, gdy opad przekracza 5 mm albo wiatr 40 km/h; <b>deszczowy</b>, gdy jest jakikolwiek opad; w pozostałych przypadkach — <b>suchy</b>.</p><p>Jaki będzie każdy dzień i ile dni nadaje się na pranie?</p>",
  "dane": "listy <code>opad</code> i <code>wiatr</code> (6 dni) w kodzie startowym.",
  "odpowiedz": "numer dnia i kategoria dla każdego dnia, na końcu liczba dni suchych + jedno zdanie wniosku.",
  "wniosek": "Suche są 3 dni (1, 3 i 6) — pranie najlepiej zrobić pierwszego dnia; dni 4 i 5 są burzowe.",
  "stopnie": {
   "1": "opad = [0, 2.5, 0, 12, 0.4, 0]\nwiatr = [10, 35, 8, 22, 41, 15]\n\n",
   "2": "opad = [0, 2.5, 0, 12, 0.4, 0]\nwiatr = [10, 35, 8, 22, 41, 15]\n\nsuche = 0\n# TODO: przejdź po obu listach naraz (z numerem dnia od 1) i ustal kategorię dnia;\n#   suche dni policz\nfor nr, (o, w) in enumerate(zip(opad, wiatr), start=1):\n    ___\n\n# TODO: wypisz liczbę suchych dni\n",
   "3": "opad = [0, 2.5, 0, 12, 0.4, 0]\nwiatr = [10, 35, 8, 22, 41, 15]\n\nsuche = 0\nfor nr, (o, w) in enumerate(zip(opad, wiatr), start=1):\n    if o > 5 ___ w > 40:\n        kat = \"burzowy\"\n    elif ___:\n        kat = \"deszczowy\"\n    else:\n        kat = \"suchy\"\n        suche += ___\n    print(nr, kat)\nprint(\"Suchych dni:\", suche)\n",
   "4": "opad = [0, 2.5, 0, 12, 0.4, 0]\nwiatr = [10, 35, 8, 22, 41, 15]\n\nsuche = 0\n# zip łączy opad i wiatr tego samego dnia w parę (o, w)\nfor nr, (o, w) in enumerate(___(opad, wiatr), start=1):\n    # or = „albo” — wystarczy jeden warunek\n    if o > ___ or w > 40:\n        kat = \"burzowy\"\n    elif o > ___:\n        kat = \"deszczowy\"\n    else:\n        kat = \"suchy\"\n        suche += 1\n    print(nr, ___)\nprint(\"Suchych dni:\", suche)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-petle-11",
  "temat": "petle",
  "title": "Najdłuższa passa wzrostów akcji",
  "difficulty": "hard",
  "html": "<p>Wujek kupił akcje i chwali się, że „rosły tydzień bez przerwy”. Masz ceny z kolejnych 9 dni.</p><p>Ile dni z rzędu (najwięcej) cena rosła względem dnia poprzedniego? Czy wujek ma rację?</p><p><b>Dane:</b> lista <code>cena</code> (cena z kolejnych dni) w kodzie startowym.</p><p><b>Odpowiedz:</b> długość najdłuższej serii wzrostów + jedno zdanie wniosku.</p>",
  "starter": "cena = [10, 11, 12, 11, 12, 13, 14, 15, 13]\n\nbiezaca = najdluzsza = 0\n# TODO: od drugiego dnia: jeśli cena wzrosła — zwiększ bieżącą serię\n#   i zapamiętaj najdłuższą; jeśli nie — wyzeruj bieżącą serię\nfor i in range(1, len(cena)):\n    ___\n\nprint(\"Najdłuższa seria wzrostów:\", najdluzsza)\n",
  "solution": "cena = [10, 11, 12, 11, 12, 13, 14, 15, 13]\n\nbiezaca = najdluzsza = 0\nfor i in range(1, len(cena)):\n    if cena[i] > cena[i - 1]:\n        biezaca += 1\n        najdluzsza = max(najdluzsza, biezaca)\n    else:\n        biezaca = 0\nprint(\"Najdłuższa seria wzrostów:\", najdluzsza)\n",
  "wynik": "Najdłuższa seria wzrostów: 4\n",
  "kompendium": [
   "petla-for-i-iteracja-po-kolekcjach"
  ],
  "wykres": false,
  "sytuacja": "<p>Wujek kupił akcje i chwali się, że „rosły tydzień bez przerwy”. Masz ceny z kolejnych 9 dni.</p><p>Ile dni z rzędu (najwięcej) cena rosła względem dnia poprzedniego? Czy wujek ma rację?</p>",
  "dane": "lista <code>cena</code> (cena z kolejnych dni) w kodzie startowym.",
  "odpowiedz": "długość najdłuższej serii wzrostów + jedno zdanie wniosku.",
  "wniosek": "Najdłuższa seria wzrostów to 4 dni z rzędu — wujek przesadza, to nie był cały tydzień.",
  "stopnie": {
   "1": "cena = [10, 11, 12, 11, 12, 13, 14, 15, 13]\n\n",
   "2": "cena = [10, 11, 12, 11, 12, 13, 14, 15, 13]\n\nbiezaca = najdluzsza = 0\n# TODO: od drugiego dnia: jeśli cena wzrosła — zwiększ bieżącą serię\n#   i zapamiętaj najdłuższą; jeśli nie — wyzeruj bieżącą serię\nfor i in range(1, len(cena)):\n    ___\n\nprint(\"Najdłuższa seria wzrostów:\", najdluzsza)\n",
   "3": "cena = [10, 11, 12, 11, 12, 13, 14, 15, 13]\n\nbiezaca = najdluzsza = 0\nfor i in range(1, len(cena)):\n    if cena[i] > ___:\n        biezaca += 1\n        najdluzsza = max(___, biezaca)\n    else:\n        biezaca = ___\nprint(\"Najdłuższa seria wzrostów:\", najdluzsza)\n",
   "4": "cena = [10, 11, 12, 11, 12, 13, 14, 15, 13]\n\nbiezaca = najdluzsza = 0\nfor i in range(1, len(cena)):\n    # wzrost = dziś więcej niż wczoraj (cena[i - 1])\n    if cena[i] > cena[i - ___]:\n        biezaca += 1\n        # zapamiętaj większą z dwóch: dotychczasowy rekord albo bieżąca seria\n        najdluzsza = ___(najdluzsza, biezaca)\n    else:\n        # spadek przerywa serię\n        biezaca = ___\nprint(\"Najdłuższa seria wzrostów:\", najdluzsza)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-petle-12",
  "temat": "petle",
  "title": "Liczby pierwsze do 50",
  "difficulty": "hard",
  "html": "<p>Bratanek ma w zadaniu domowym wypisać wszystkie liczby pierwsze do <b>50</b> (dzielą się tylko przez 1 i przez siebie). Chcesz sprawdzić jego odpowiedź.</p><p>Które to liczby i ile ich jest?</p><p><b>Dane:</b> brak — sprawdzasz liczby od 2 do 50.</p><p><b>Odpowiedz:</b> lista liczb pierwszych i ich liczba + jedno zdanie wniosku.</p>",
  "starter": "pierwsze = []\n# TODO: dla każdej liczby od 2 do 50 sprawdź dzielniki od 2 do jej pierwiastka;\n#   gdy któryś dzieli bez reszty — przerwij; gdy żaden — dopisz liczbę do listy\n#   (pomoże blok else pod pętlą for)\nfor kandydat in range(2, 51):\n    ___\n\nprint(pierwsze)\nprint(len(pierwsze))\n",
  "solution": "pierwsze = []\nfor kandydat in range(2, 51):\n    granica = int(kandydat ** 0.5)          # dzielników wystarczy szukać do pierwiastka\n    for dzielnik in range(2, granica + 1):\n        if kandydat % dzielnik == 0:\n            break                            # ma dzielnik → nie jest pierwsza\n    else:\n        pierwsze.append(kandydat)            # pętla bez break → brak dzielników\nprint(pierwsze)\nprint(len(pierwsze))\n",
  "wynik": "[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]\n15\n",
  "kompendium": [
   "slowa-sterujace-petla",
   "zagniezdzone-petle"
  ],
  "wykres": false,
  "sytuacja": "<p>Bratanek ma w zadaniu domowym wypisać wszystkie liczby pierwsze do <b>50</b> (dzielą się tylko przez 1 i przez siebie). Chcesz sprawdzić jego odpowiedź.</p><p>Które to liczby i ile ich jest?</p>",
  "dane": "brak — sprawdzasz liczby od 2 do 50.",
  "odpowiedz": "lista liczb pierwszych i ich liczba + jedno zdanie wniosku.",
  "wniosek": "Do 50 jest 15 liczb pierwszych — od 2 do 47; jeśli bratanek ma ich mniej albo więcej, coś pominął.",
  "stopnie": {
   "1": "",
   "2": "pierwsze = []\n# TODO: dla każdej liczby od 2 do 50 sprawdź dzielniki od 2 do jej pierwiastka;\n#   gdy któryś dzieli bez reszty — przerwij; gdy żaden — dopisz liczbę do listy\n#   (pomoże blok else pod pętlą for)\nfor kandydat in range(2, 51):\n    ___\n\nprint(pierwsze)\nprint(len(pierwsze))\n",
   "3": "pierwsze = []\nfor kandydat in range(2, 51):\n    granica = int(kandydat ** 0.5)\n    for dzielnik in range(2, granica + 1):\n        if kandydat % dzielnik == ___:\n            ___\n    else:\n        pierwsze.append(___)\nprint(pierwsze)\nprint(len(pierwsze))\n",
   "4": "pierwsze = []\nfor kandydat in range(2, 51):\n    # ** 0.5 = pierwiastek; int() obcina do liczby całkowitej\n    granica = int(kandydat ** ___)\n    for dzielnik in range(2, granica + 1):\n        # reszta 0 = dzieli się bez reszty → nie jest pierwsza\n        if kandydat % dzielnik == 0:\n            ___\n    # else pod for: wykona się tylko, gdy pętla NIE została przerwana\n    else:\n        pierwsze.___(kandydat)\nprint(pierwsze)\nprint(___(pierwsze))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-petle-13",
  "temat": "petle",
  "title": "Czy kasjer nadąża?",
  "difficulty": "hard",
  "html": "<p>Kierowniczka sklepu zastanawia się, czy otworzyć drugą kasę. Spisała, ilu klientów podchodziło do kasy w kolejnych minutach, a wie, że kasjer obsługuje <b>2 osoby na minutę</b>.</p><p>Ile osób stoi w kolejce po każdej minucie i jaka była najdłuższa kolejka?</p><p><b>Dane:</b> lista <code>przyjscia</code> (klienci w kolejnych minutach) i <code>tempo = 2</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> lista długości kolejki po każdej minucie i największa długość + jedno zdanie wniosku dla kierowniczki.</p>",
  "starter": "przyjscia = [3, 1, 4, 0, 2, 5, 1]\ntempo = 2\n\nkolejka = 0\nhistoria = []\n# TODO: co minutę: dodaj przychodzących, odejmij obsłużonych (najwyżej tempo,\n#   ale nie więcej, niż stoi w kolejce) i zapisz długość kolejki w historii\nfor p in przyjscia:\n    ___\n\n# TODO: wypisz historię i najdłuższą kolejkę\n",
  "solution": "przyjscia = [3, 1, 4, 0, 2, 5, 1]\ntempo = 2\n\nkolejka = 0\nhistoria = []\nfor p in przyjscia:\n    kolejka += p\n    kolejka -= min(tempo, kolejka)\n    historia.append(kolejka)\nprint(historia)\nprint(\"Najdłuższa kolejka:\", max(historia))\n",
  "wynik": "[1, 0, 2, 0, 0, 3, 2]\nNajdłuższa kolejka: 3\n",
  "kompendium": [
   "petla-for-i-iteracja-po-kolekcjach"
  ],
  "wykres": false,
  "sytuacja": "<p>Kierowniczka sklepu zastanawia się, czy otworzyć drugą kasę. Spisała, ilu klientów podchodziło do kasy w kolejnych minutach, a wie, że kasjer obsługuje <b>2 osoby na minutę</b>.</p><p>Ile osób stoi w kolejce po każdej minucie i jaka była najdłuższa kolejka?</p>",
  "dane": "lista <code>przyjscia</code> (klienci w kolejnych minutach) i <code>tempo = 2</code> w kodzie startowym.",
  "odpowiedz": "lista długości kolejki po każdej minucie i największa długość + jedno zdanie wniosku dla kierowniczki.",
  "wniosek": "Kolejka nigdy nie przekroczyła 3 osób i szybko znika — jeden kasjer nadąża, druga kasa nie jest potrzebna.",
  "stopnie": {
   "1": "przyjscia = [3, 1, 4, 0, 2, 5, 1]\ntempo = 2\n\n",
   "2": "przyjscia = [3, 1, 4, 0, 2, 5, 1]\ntempo = 2\n\nkolejka = 0\nhistoria = []\n# TODO: co minutę: dodaj przychodzących, odejmij obsłużonych (najwyżej tempo,\n#   ale nie więcej, niż stoi w kolejce) i zapisz długość kolejki w historii\nfor p in przyjscia:\n    ___\n\n# TODO: wypisz historię i najdłuższą kolejkę\n",
   "3": "przyjscia = [3, 1, 4, 0, 2, 5, 1]\ntempo = 2\n\nkolejka = 0\nhistoria = []\nfor p in przyjscia:\n    kolejka += p\n    kolejka -= min(___, kolejka)\n    historia.append(___)\nprint(historia)\nprint(\"Najdłuższa kolejka:\", ___)\n",
   "4": "przyjscia = [3, 1, 4, 0, 2, 5, 1]\ntempo = 2\n\nkolejka = 0\nhistoria = []\nfor p in przyjscia:\n    # nowi klienci dochodzą do kolejki\n    kolejka += ___\n    # kasjer obsłuży 2 osoby, ale nie więcej, niż stoi — stąd min\n    kolejka -= ___(tempo, kolejka)\n    historia.append(kolejka)\nprint(historia)\nprint(\"Najdłuższa kolejka:\", ___(historia))\n"
  }
 }
]);
