// PULA ZADAŃ (tryb „Bez AI” generatora w Pracowni) — temat: Słowniki, zbiory, krotki.
// AUTOGENEROWANE ze specyfikacji; „Ma wyjść” = prawdziwy wydruk rozwiązania wzorcowego. Każde zadanie samodzielne.
window.PULA_ZADAN = (window.PULA_ZADAN || []).concat([
 {
  "type": "exercise",
  "id": "pz-kolekcje-01",
  "temat": "kolekcje",
  "title": "Rachunek w kawiarni",
  "difficulty": "easy",
  "html": "<p>Pracujesz za barem w kawiarni. Klient zamawia <b>2 kawy i 1 ciastko</b> i pyta najpierw, ile kosztuje sama kawa, a potem — ile zapłaci za całość.</p><p>Odczytaj ceny z cennika i policz rachunek.</p><p><b>Dane:</b> słownik <code>cennik</code> (produkt → cena w zł) w kodzie startowym.</p><p><b>Odpowiedz:</b> cena kawy i koszt zamówienia, obie z groszami + jedno zdanie wniosku.</p>",
  "starter": "cennik = {\"kawa\": 12.0, \"herbata\": 8.5, \"ciastko\": 6.0, \"kanapka\": 14.5}\n\n# TODO: cena kawy z cennika (po nazwie, nie po numerze)\ncena_kawy = ___\n\n# TODO: koszt zamówienia: 2 kawy + 1 ciastko\n\n# TODO: wypisz cenę kawy i koszt zamówienia z groszami\n",
  "solution": "cennik = {\"kawa\": 12.0, \"herbata\": 8.5, \"ciastko\": 6.0, \"kanapka\": 14.5}\n\ncena_kawy = cennik[\"kawa\"]\nkoszt = 2 * cennik[\"kawa\"] + 1 * cennik[\"ciastko\"]\nprint(f\"Kawa: {cena_kawy:.2f} zł\")\nprint(f\"Zamówienie: {koszt:.2f} zł\")\n",
  "wynik": "Kawa: 12.00 zł\nZamówienie: 30.00 zł\n",
  "kompendium": [
   "slowniki-dictionaries-mapowanie-klucz-wartosc"
  ],
  "wykres": false,
  "sytuacja": "<p>Pracujesz za barem w kawiarni. Klient zamawia <b>2 kawy i 1 ciastko</b> i pyta najpierw, ile kosztuje sama kawa, a potem — ile zapłaci za całość.</p><p>Odczytaj ceny z cennika i policz rachunek.</p>",
  "dane": "słownik <code>cennik</code> (produkt → cena w zł) w kodzie startowym.",
  "odpowiedz": "cena kawy i koszt zamówienia, obie z groszami + jedno zdanie wniosku.",
  "wniosek": "Kawa kosztuje 12.00 zł, a całe zamówienie (2 kawy i 1 ciastko) — 30.00 zł.",
  "stopnie": {
   "1": "cennik = {\"kawa\": 12.0, \"herbata\": 8.5, \"ciastko\": 6.0, \"kanapka\": 14.5}\n\n",
   "2": "cennik = {\"kawa\": 12.0, \"herbata\": 8.5, \"ciastko\": 6.0, \"kanapka\": 14.5}\n\n# TODO: cena kawy z cennika (po nazwie, nie po numerze)\ncena_kawy = ___\n\n# TODO: koszt zamówienia: 2 kawy + 1 ciastko\n\n# TODO: wypisz cenę kawy i koszt zamówienia z groszami\n",
   "3": "cennik = {\"kawa\": 12.0, \"herbata\": 8.5, \"ciastko\": 6.0, \"kanapka\": 14.5}\n\ncena_kawy = cennik[\"kawa\"]\nkoszt = 2 * cennik[___] + 1 * cennik[___]\nprint(f\"Kawa: {cena_kawy:.2f} zł\")\nprint(f\"Zamówienie: {___:.2f} zł\")\n",
   "4": "cennik = {\"kawa\": 12.0, \"herbata\": 8.5, \"ciastko\": 6.0, \"kanapka\": 14.5}\n\n# słownik[nazwa] = wartość dla tej nazwy\ncena_kawy = cennik[___]\n# 2 kawy + 1 ciastko\nkoszt = ___ * cennik[\"kawa\"] + 1 * cennik[\"ciastko\"]\nprint(f\"Kawa: {cena_kawy:.2f} zł\")\nprint(f\"Zamówienie: {koszt:___} zł\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-kolekcje-02",
  "temat": "kolekcje",
  "title": "Nowy cennik od poniedziałku",
  "difficulty": "easy",
  "html": "<p>Szefowa kawiarni zostawiła kartkę: „od poniedziałku wprowadzamy <b>sok za 9 zł</b>, herbata drożeje do <b>9,50 zł</b>, a kanapki wycofujemy”.</p><p>Popraw cennik. Jak wygląda po zmianach i ile ma teraz pozycji?</p><p><b>Dane:</b> słownik <code>cennik</code> (produkt → cena w zł) w kodzie startowym.</p><p><b>Odpowiedz:</b> cały cennik po zmianach i liczba produktów + jedno zdanie wniosku.</p>",
  "starter": "cennik = {\"kawa\": 12.0, \"herbata\": 8.5, \"ciastko\": 6.0, \"kanapka\": 14.5}\n\n# TODO: dodaj sok za 9.0\ncennik[___] = ___\n\n# TODO: herbata kosztuje teraz 9.5\n\n# TODO: usuń kanapkę z cennika\n\n# TODO: wypisz cennik i liczbę produktów\n",
  "solution": "cennik = {\"kawa\": 12.0, \"herbata\": 8.5, \"ciastko\": 6.0, \"kanapka\": 14.5}\n\ncennik[\"sok\"] = 9.0          # nowy klucz\ncennik[\"herbata\"] = 9.5      # nadpisanie\ndel cennik[\"kanapka\"]        # usunięcie\nprint(cennik)\nprint(\"Produktów:\", len(cennik))\n",
  "wynik": "{'kawa': 12.0, 'herbata': 9.5, 'ciastko': 6.0, 'sok': 9.0}\nProduktów: 4\n",
  "kompendium": [
   "slowniki-dictionaries-mapowanie-klucz-wartosc"
  ],
  "wykres": false,
  "sytuacja": "<p>Szefowa kawiarni zostawiła kartkę: „od poniedziałku wprowadzamy <b>sok za 9 zł</b>, herbata drożeje do <b>9,50 zł</b>, a kanapki wycofujemy”.</p><p>Popraw cennik. Jak wygląda po zmianach i ile ma teraz pozycji?</p>",
  "dane": "słownik <code>cennik</code> (produkt → cena w zł) w kodzie startowym.",
  "odpowiedz": "cały cennik po zmianach i liczba produktów + jedno zdanie wniosku.",
  "wniosek": "Po zmianach cennik ma 4 produkty: herbata kosztuje 9.5 zł, doszedł sok za 9.0 zł, a kanapki już nie ma.",
  "stopnie": {
   "1": "cennik = {\"kawa\": 12.0, \"herbata\": 8.5, \"ciastko\": 6.0, \"kanapka\": 14.5}\n\n",
   "2": "cennik = {\"kawa\": 12.0, \"herbata\": 8.5, \"ciastko\": 6.0, \"kanapka\": 14.5}\n\n# TODO: dodaj sok za 9.0\ncennik[___] = ___\n\n# TODO: herbata kosztuje teraz 9.5\n\n# TODO: usuń kanapkę z cennika\n\n# TODO: wypisz cennik i liczbę produktów\n",
   "3": "cennik = {\"kawa\": 12.0, \"herbata\": 8.5, \"ciastko\": 6.0, \"kanapka\": 14.5}\n\ncennik[\"sok\"] = 9.0\ncennik[\"herbata\"] = ___\n___ cennik[\"kanapka\"]\nprint(cennik)\nprint(\"Produktów:\", ___)\n",
   "4": "cennik = {\"kawa\": 12.0, \"herbata\": 8.5, \"ciastko\": 6.0, \"kanapka\": 14.5}\n\n# słownik[nowy klucz] = wartość — dodaje pozycję\ncennik[\"sok\"] = ___\n# ten sam zapis dla istniejącego klucza — nadpisuje wartość\ncennik[___] = 9.5\n# del słownik[klucz] — usuwa pozycję\ndel cennik[___]\nprint(cennik)\nprint(\"Produktów:\", ___(cennik))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-kolekcje-03",
  "temat": "kolekcje",
  "title": "Cennik na tablicę kredową",
  "difficulty": "easy",
  "html": "<p>Przepisujesz cennik kawiarni na tablicę przy wejściu: każda pozycja w osobnej linijce, z ceną i groszami. Na dole tablicy ma być dopisek, co jest najtańsze — dla klientów „na szybko”.</p><p><b>Dane:</b> słownik <code>cennik</code> (produkt → cena w zł) w kodzie startowym.</p><p><b>Odpowiedz:</b> każda pozycja w stylu <code>kawa: 12.00 zł</code>, na końcu najtańszy produkt + jedno zdanie wniosku.</p>",
  "starter": "cennik = {\"kawa\": 12.0, \"herbata\": 8.5, \"ciastko\": 6.0, \"kanapka\": 14.5}\n\n# TODO: dla każdej pary (nazwa, cena) z cennika wypisz „nazwa: cena zł” z groszami\nfor nazwa, cena in ___:\n    ___\n\n# TODO: wypisz najtańszy produkt\n",
  "solution": "cennik = {\"kawa\": 12.0, \"herbata\": 8.5, \"ciastko\": 6.0, \"kanapka\": 14.5}\n\nfor nazwa, cena in cennik.items():\n    print(f\"{nazwa}: {cena:.2f} zł\")\nprint(\"Najtańszy:\", min(cennik, key=cennik.get))\n",
  "wynik": "kawa: 12.00 zł\nherbata: 8.50 zł\nciastko: 6.00 zł\nkanapka: 14.50 zł\nNajtańszy: ciastko\n",
  "kompendium": [
   "slowniki-dictionaries-mapowanie-klucz-wartosc"
  ],
  "wykres": false,
  "sytuacja": "<p>Przepisujesz cennik kawiarni na tablicę przy wejściu: każda pozycja w osobnej linijce, z ceną i groszami. Na dole tablicy ma być dopisek, co jest najtańsze — dla klientów „na szybko”.</p>",
  "dane": "słownik <code>cennik</code> (produkt → cena w zł) w kodzie startowym.",
  "odpowiedz": "każda pozycja w stylu <code>kawa: 12.00 zł</code>, na końcu najtańszy produkt + jedno zdanie wniosku.",
  "wniosek": "Na tablicy są cztery pozycje; najtańsze jest ciastko (6.00 zł), najdroższa kanapka (14.50 zł).",
  "stopnie": {
   "1": "cennik = {\"kawa\": 12.0, \"herbata\": 8.5, \"ciastko\": 6.0, \"kanapka\": 14.5}\n\n",
   "2": "cennik = {\"kawa\": 12.0, \"herbata\": 8.5, \"ciastko\": 6.0, \"kanapka\": 14.5}\n\n# TODO: dla każdej pary (nazwa, cena) z cennika wypisz „nazwa: cena zł” z groszami\nfor nazwa, cena in ___:\n    ___\n\n# TODO: wypisz najtańszy produkt\n",
   "3": "cennik = {\"kawa\": 12.0, \"herbata\": 8.5, \"ciastko\": 6.0, \"kanapka\": 14.5}\n\nfor nazwa, cena in cennik.items():\n    print(f\"{nazwa}: {___:.2f} zł\")\nprint(\"Najtańszy:\", min(cennik, key=___))\n",
   "4": "cennik = {\"kawa\": 12.0, \"herbata\": 8.5, \"ciastko\": 6.0, \"kanapka\": 14.5}\n\n# .items() daje pary (klucz, wartość) — od razu do dwóch zmiennych\nfor nazwa, cena in cennik.___():\n    print(f\"{nazwa}: {cena:.2f} zł\")\n# min(słownik, key=słownik.get) = klucz z najmniejszą wartością\nprint(\"Najtańszy:\", ___(cennik, key=cennik.get))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-kolekcje-04",
  "temat": "kolekcje",
  "title": "A pizza jest?",
  "difficulty": "easy",
  "html": "<p>Klient pyta o cenę herbaty, a potem o pizzę. Program kasowy na pytanie o produkt spoza cennika wyłącza się z błędem — a przecież wystarczyłoby odpowiedzieć „0 zł, nie ma”.</p><p>Odczytaj obie ceny tak, żeby program się nie wyłożył, i sprawdź, czy pizza w ogóle jest w cenniku.</p><p><b>Dane:</b> słownik <code>cennik</code> (produkt → cena w zł) w kodzie startowym.</p><p><b>Odpowiedz:</b> trzy linijki: cena herbaty, „cena” pizzy (0, gdy brak), True/False „czy pizza jest w cenniku” + jedno zdanie wniosku.</p>",
  "starter": "cennik = {\"kawa\": 12.0, \"herbata\": 8.5, \"ciastko\": 6.0, \"kanapka\": 14.5}\n\n# TODO: cena herbaty — bezpiecznie, metodą słownika\nprint(___)\n\n# TODO: cena pizzy, a gdy jej nie ma — 0\n\n# TODO: czy \"pizza\" jest w cenniku? (True/False)\n",
  "solution": "cennik = {\"kawa\": 12.0, \"herbata\": 8.5, \"ciastko\": 6.0, \"kanapka\": 14.5}\n\nprint(cennik.get(\"herbata\"))\nprint(cennik.get(\"pizza\", 0))     # brak klucza → 0 zamiast błędu\nprint(\"pizza\" in cennik)\n",
  "wynik": "8.5\n0\nFalse\n",
  "kompendium": [
   "slowniki-dictionaries-mapowanie-klucz-wartosc"
  ],
  "wykres": false,
  "sytuacja": "<p>Klient pyta o cenę herbaty, a potem o pizzę. Program kasowy na pytanie o produkt spoza cennika wyłącza się z błędem — a przecież wystarczyłoby odpowiedzieć „0 zł, nie ma”.</p><p>Odczytaj obie ceny tak, żeby program się nie wyłożył, i sprawdź, czy pizza w ogóle jest w cenniku.</p>",
  "dane": "słownik <code>cennik</code> (produkt → cena w zł) w kodzie startowym.",
  "odpowiedz": "trzy linijki: cena herbaty, „cena” pizzy (0, gdy brak), True/False „czy pizza jest w cenniku” + jedno zdanie wniosku.",
  "wniosek": "Herbata kosztuje 8.5 zł, a pizzy nie ma w cenniku (False) — program zamiast błędu podaje 0.",
  "stopnie": {
   "1": "cennik = {\"kawa\": 12.0, \"herbata\": 8.5, \"ciastko\": 6.0, \"kanapka\": 14.5}\n\n",
   "2": "cennik = {\"kawa\": 12.0, \"herbata\": 8.5, \"ciastko\": 6.0, \"kanapka\": 14.5}\n\n# TODO: cena herbaty — bezpiecznie, metodą słownika\nprint(___)\n\n# TODO: cena pizzy, a gdy jej nie ma — 0\n\n# TODO: czy \"pizza\" jest w cenniku? (True/False)\n",
   "3": "cennik = {\"kawa\": 12.0, \"herbata\": 8.5, \"ciastko\": 6.0, \"kanapka\": 14.5}\n\nprint(cennik.get(\"herbata\"))\nprint(cennik.get(\"pizza\", ___))\nprint(\"pizza\" ___ cennik)\n",
   "4": "cennik = {\"kawa\": 12.0, \"herbata\": 8.5, \"ciastko\": 6.0, \"kanapka\": 14.5}\n\n# .get(klucz) nie wywala programu, gdy klucza brak\nprint(cennik.___(\"herbata\"))\n# drugi argument = co oddać, gdy klucza nie ma\nprint(cennik.get(\"pizza\", ___))\n# słowo in sprawdza, czy klucz jest w słowniku\nprint(\"___\" in cennik)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-kolekcje-05",
  "temat": "kolekcje",
  "title": "Z ilu miast są klienci?",
  "difficulty": "easy",
  "html": "<p>Sklep internetowy wysyła paczki do klientów z różnych miast. Kierownik logistyki pyta: „do ilu różnych miast w ogóle wysyłamy?” — bo od tego zależy umowa z kurierem. Na liście z zamówień miasta się powtarzają.</p><p><b>Dane:</b> lista <code>miasta</code> (miasto z każdego zamówienia) w kodzie startowym.</p><p><b>Odpowiedz:</b> różne miasta alfabetycznie i ich liczba + jedno zdanie wniosku dla kierownika.</p>",
  "starter": "miasta = [\"Toruń\", \"Opole\", \"Toruń\", \"Lublin\", \"Opole\", \"Toruń\", \"Kielce\"]\n\n# TODO: zostaw każde miasto tylko raz (bez powtórzeń)\nunikalne = ___\n\n# TODO: wypisz miasta alfabetycznie i ich liczbę\n",
  "solution": "miasta = [\"Toruń\", \"Opole\", \"Toruń\", \"Lublin\", \"Opole\", \"Toruń\", \"Kielce\"]\n\nunikalne = set(miasta)\nprint(sorted(unikalne))\nprint(\"Różnych miast:\", len(unikalne))\n",
  "wynik": "['Kielce', 'Lublin', 'Opole', 'Toruń']\nRóżnych miast: 4\n",
  "kompendium": [
   "zbiory-sets-unikalnosc-danych"
  ],
  "wykres": false,
  "sytuacja": "<p>Sklep internetowy wysyła paczki do klientów z różnych miast. Kierownik logistyki pyta: „do ilu różnych miast w ogóle wysyłamy?” — bo od tego zależy umowa z kurierem. Na liście z zamówień miasta się powtarzają.</p>",
  "dane": "lista <code>miasta</code> (miasto z każdego zamówienia) w kodzie startowym.",
  "odpowiedz": "różne miasta alfabetycznie i ich liczba + jedno zdanie wniosku dla kierownika.",
  "wniosek": "Wysyłamy do 4 różnych miast: Kielc, Lublina, Opola i Torunia.",
  "stopnie": {
   "1": "miasta = [\"Toruń\", \"Opole\", \"Toruń\", \"Lublin\", \"Opole\", \"Toruń\", \"Kielce\"]\n\n",
   "2": "miasta = [\"Toruń\", \"Opole\", \"Toruń\", \"Lublin\", \"Opole\", \"Toruń\", \"Kielce\"]\n\n# TODO: zostaw każde miasto tylko raz (bez powtórzeń)\nunikalne = ___\n\n# TODO: wypisz miasta alfabetycznie i ich liczbę\n",
   "3": "miasta = [\"Toruń\", \"Opole\", \"Toruń\", \"Lublin\", \"Opole\", \"Toruń\", \"Kielce\"]\n\nunikalne = set(miasta)\nprint(___(unikalne))\nprint(\"Różnych miast:\", ___)\n",
   "4": "miasta = [\"Toruń\", \"Opole\", \"Toruń\", \"Lublin\", \"Opole\", \"Toruń\", \"Kielce\"]\n\n# set() = zbiór: każda wartość tylko raz\nunikalne = ___(miasta)\n# sorted() = alfabetycznie (zbiór sam nie pamięta kolejności)\nprint(___(unikalne))\nprint(\"Różnych miast:\", len(___))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-kolekcje-06",
  "temat": "kolekcje",
  "title": "Współrzędne, których nie wolno zmienić",
  "difficulty": "easy",
  "html": "<p>Stacja pogodowa na Helu ma zapisane współrzędne jako stały rekord: nazwa, szerokość i długość geograficzna. Nowy pracownik próbuje „poprawić” nazwę na Gdynię.</p><p>Wypisz współrzędne stacji i pokaż, co się stanie przy próbie zmiany.</p><p><b>Dane:</b> krotka <code>stacja</code> (nazwa, szerokość, długość) w kodzie startowym.</p><p><b>Odpowiedz:</b> linijka w stylu <code>Hel: 54.6°N, 18.8°E</code> i komunikat błędu z próby zmiany + jedno zdanie wniosku.</p>",
  "starter": "stacja = (\"Hel\", 54.6, 18.8)\n\n# TODO: rozpakuj krotkę do trzech zmiennych\nnazwa, szer, dl = ___\n\n# TODO: wypisz w stylu „Hel: 54.6°N, 18.8°E”\n\n# TODO: spróbuj zmienić pierwszy element na \"Gdynia\" w try / except TypeError\n#   i wypisz komunikat błędu\n",
  "solution": "stacja = (\"Hel\", 54.6, 18.8)\n\nnazwa, szer, dl = stacja\nprint(f\"{nazwa}: {szer}°N, {dl}°E\")\ntry:\n    stacja[0] = \"Gdynia\"\nexcept TypeError as e:\n    print(\"Błąd:\", e)\n",
  "wynik": "Hel: 54.6°N, 18.8°E\nBłąd: 'tuple' object does not support item assignment\n",
  "kompendium": [
   "krotki-tuples-struktury-niezmienne"
  ],
  "wykres": false,
  "sytuacja": "<p>Stacja pogodowa na Helu ma zapisane współrzędne jako stały rekord: nazwa, szerokość i długość geograficzna. Nowy pracownik próbuje „poprawić” nazwę na Gdynię.</p><p>Wypisz współrzędne stacji i pokaż, co się stanie przy próbie zmiany.</p>",
  "dane": "krotka <code>stacja</code> (nazwa, szerokość, długość) w kodzie startowym.",
  "odpowiedz": "linijka w stylu <code>Hel: 54.6°N, 18.8°E</code> i komunikat błędu z próby zmiany + jedno zdanie wniosku.",
  "wniosek": "Hel leży na 54.6°N i 18.8°E; krotki nie da się zmienić (TypeError), więc nikt przypadkiem nie popsuje współrzędnych.",
  "stopnie": {
   "1": "stacja = (\"Hel\", 54.6, 18.8)\n\n",
   "2": "stacja = (\"Hel\", 54.6, 18.8)\n\n# TODO: rozpakuj krotkę do trzech zmiennych\nnazwa, szer, dl = ___\n\n# TODO: wypisz w stylu „Hel: 54.6°N, 18.8°E”\n\n# TODO: spróbuj zmienić pierwszy element na \"Gdynia\" w try / except TypeError\n#   i wypisz komunikat błędu\n",
   "3": "stacja = (\"Hel\", 54.6, 18.8)\n\nnazwa, szer, dl = stacja\nprint(f\"{nazwa}: {szer}°N, {___}°E\")\ntry:\n    stacja[0] = ___\nexcept ___ as e:\n    print(\"Błąd:\", e)\n",
   "4": "stacja = (\"Hel\", 54.6, 18.8)\n\n# trzy zmienne po lewej = trzy elementy krotki\nnazwa, szer, dl = ___\nprint(f\"{nazwa}: {___}°N, {dl}°E\")\ntry:\n    stacja[___] = \"Gdynia\"\n# rodzaj błędu przy zmianie krotki\nexcept ___ as e:\n    print(\"Błąd:\", e)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-kolekcje-07",
  "temat": "kolekcje",
  "title": "Klienci dwóch sklepów",
  "difficulty": "medium",
  "html": "<p>Sieć ma dwa sklepy i zna numery klientów każdego z nich. Dział marketingu pyta: którzy klienci kupują w obu sklepach (dostaną kartę stałego klienta), którzy tylko w sklepie A i ilu jest klientów razem.</p><p><b>Dane:</b> zbiory <code>sklep_a</code> i <code>sklep_b</code> (numery klientów) w kodzie startowym.</p><p><b>Odpowiedz:</b> trzy posortowane listy: w obu, tylko A, wszyscy (z liczbą) + jedno zdanie wniosku dla marketingu.</p>",
  "starter": "sklep_a = {101, 102, 105, 107, 110}\nsklep_b = {102, 103, 107, 111}\n\n# TODO: klienci obu sklepów naraz\nprint(\"W obu:\", ___)\n\n# TODO: klienci tylko sklepu A\n\n# TODO: wszyscy klienci razem i ich liczba\n",
  "solution": "sklep_a = {101, 102, 105, 107, 110}\nsklep_b = {102, 103, 107, 111}\n\nprint(\"W obu:\", sorted(sklep_a & sklep_b))\nprint(\"Tylko A:\", sorted(sklep_a - sklep_b))\nwszyscy = sklep_a | sklep_b\nprint(\"Wszyscy:\", sorted(wszyscy), len(wszyscy))\n",
  "wynik": "W obu: [102, 107]\nTylko A: [101, 105, 110]\nWszyscy: [101, 102, 103, 105, 107, 110, 111] 7\n",
  "kompendium": [
   "operacje-mnogosciowe-na-zbiorach"
  ],
  "wykres": false,
  "sytuacja": "<p>Sieć ma dwa sklepy i zna numery klientów każdego z nich. Dział marketingu pyta: którzy klienci kupują w obu sklepach (dostaną kartę stałego klienta), którzy tylko w sklepie A i ilu jest klientów razem.</p>",
  "dane": "zbiory <code>sklep_a</code> i <code>sklep_b</code> (numery klientów) w kodzie startowym.",
  "odpowiedz": "trzy posortowane listy: w obu, tylko A, wszyscy (z liczbą) + jedno zdanie wniosku dla marketingu.",
  "wniosek": "Kartę dostaną klienci 102 i 107 — tylko oni kupują w obu sklepach; razem sieć ma 7 klientów.",
  "stopnie": {
   "1": "sklep_a = {101, 102, 105, 107, 110}\nsklep_b = {102, 103, 107, 111}\n\n",
   "2": "sklep_a = {101, 102, 105, 107, 110}\nsklep_b = {102, 103, 107, 111}\n\n# TODO: klienci obu sklepów naraz\nprint(\"W obu:\", ___)\n\n# TODO: klienci tylko sklepu A\n\n# TODO: wszyscy klienci razem i ich liczba\n",
   "3": "sklep_a = {101, 102, 105, 107, 110}\nsklep_b = {102, 103, 107, 111}\n\nprint(\"W obu:\", sorted(sklep_a & sklep_b))\nprint(\"Tylko A:\", sorted(sklep_a ___ sklep_b))\nwszyscy = ___\nprint(\"Wszyscy:\", sorted(wszyscy), len(wszyscy))\n",
   "4": "sklep_a = {101, 102, 105, 107, 110}\nsklep_b = {102, 103, 107, 111}\n\n# & = „i tu, i tu”\nprint(\"W obu:\", sorted(sklep_a ___ sklep_b))\n# - = „w A, ale nie w B”\nprint(\"Tylko A:\", sorted(sklep_a - ___))\n# | = „tu lub tu” (wszyscy, bez powtórzeń)\nwszyscy = sklep_a ___ sklep_b\nprint(\"Wszyscy:\", sorted(wszyscy), ___(wszyscy))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-kolekcje-08",
  "temat": "kolekcje",
  "title": "Co schodzi najlepiej?",
  "difficulty": "medium",
  "html": "<p>Właściciel osiedlowego sklepu zapisał kategorie sześciu ostatnich sprzedaży. Zastanawia się, czy dołożyć półkę na napoje.</p><p>Ile razy sprzedano coś z każdej kategorii i która była najczęstsza?</p><p><b>Dane:</b> lista <code>kategorie</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> słownik „kategoria → ile razy” i kategorie od najczęstszej + jedno zdanie wniosku dla właściciela.</p>",
  "starter": "kategorie = [\"napoje\", \"pieczywo\", \"napoje\", \"nabiał\", \"napoje\", \"pieczywo\"]\n\nlicznik = {}\n# TODO: dla każdej kategorii zwiększ jej licznik o 1 (0, gdy kategorii jeszcze nie było)\nfor k in kategorie:\n    licznik[k] = ___\n\n# TODO: wypisz słownik, a potem kategorie od najczęstszej\n",
  "solution": "kategorie = [\"napoje\", \"pieczywo\", \"napoje\", \"nabiał\", \"napoje\", \"pieczywo\"]\n\nlicznik = {}\nfor k in kategorie:\n    licznik[k] = licznik.get(k, 0) + 1\nprint(licznik)\nfor k, ile in sorted(licznik.items(), key=lambda p: p[1], reverse=True):\n    print(k, ile)\n",
  "wynik": "{'napoje': 3, 'pieczywo': 2, 'nabiał': 1}\nnapoje 3\npieczywo 2\nnabiał 1\n",
  "kompendium": [
   "slowniki-dictionaries-mapowanie-klucz-wartosc"
  ],
  "wykres": false,
  "sytuacja": "<p>Właściciel osiedlowego sklepu zapisał kategorie sześciu ostatnich sprzedaży. Zastanawia się, czy dołożyć półkę na napoje.</p><p>Ile razy sprzedano coś z każdej kategorii i która była najczęstsza?</p>",
  "dane": "lista <code>kategorie</code> w kodzie startowym.",
  "odpowiedz": "słownik „kategoria → ile razy” i kategorie od najczęstszej + jedno zdanie wniosku dla właściciela.",
  "wniosek": "Napoje sprzedały się 3 razy — najczęściej ze wszystkich kategorii; ale to tylko sześć sprzedaży, za mało, żeby od razu dokładać półkę — warto policzyć sprzedaż z kilku tygodni.",
  "stopnie": {
   "1": "kategorie = [\"napoje\", \"pieczywo\", \"napoje\", \"nabiał\", \"napoje\", \"pieczywo\"]\n\n",
   "2": "kategorie = [\"napoje\", \"pieczywo\", \"napoje\", \"nabiał\", \"napoje\", \"pieczywo\"]\n\nlicznik = {}\n# TODO: dla każdej kategorii zwiększ jej licznik o 1 (0, gdy kategorii jeszcze nie było)\nfor k in kategorie:\n    licznik[k] = ___\n\n# TODO: wypisz słownik, a potem kategorie od najczęstszej\n",
   "3": "kategorie = [\"napoje\", \"pieczywo\", \"napoje\", \"nabiał\", \"napoje\", \"pieczywo\"]\n\nlicznik = {}\nfor k in kategorie:\n    licznik[k] = licznik.get(k, 0) + 1\nprint(licznik)\nfor k, ile in sorted(licznik.items(), key=lambda p: ___, reverse=___):\n    print(k, ile)\n",
   "4": "kategorie = [\"napoje\", \"pieczywo\", \"napoje\", \"nabiał\", \"napoje\", \"pieczywo\"]\n\nlicznik = {}\nfor k in kategorie:\n    # .get(k, 0) = dotychczasowa liczba albo 0\n    licznik[k] = licznik.get(k, ___) + 1\nprint(licznik)\n# p to para (kategoria, liczba); p[1] = liczba; reverse=True = od największej\nfor k, ile in sorted(licznik.items(), key=lambda p: p[___], reverse=True):\n    print(k, ___)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-kolekcje-09",
  "temat": "kolekcje",
  "title": "Kto zdał próbny egzamin?",
  "difficulty": "medium",
  "html": "<p>Nauczyciel ma dwie osobne listy: imiona uczniów i ich punkty z próbnego egzaminu, w tej samej kolejności. Chce mieć to w jednym miejscu (imię → punkty) i wiedzieć, kto zdał — próg to <b>70 punktów</b>.</p><p><b>Dane:</b> listy <code>uczniowie</code> i <code>punkty</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> słownik „imię → punkty” i imiona osób, które zdały + jedno zdanie wniosku.</p>",
  "starter": "uczniowie = [\"Ala\", \"Bob\", \"Cyryl\"]\npunkty = [78, 91, 64]\n\n# TODO: połącz dwie listy w słownik imię → punkty\nwyniki = ___\n\n# TODO: wypisz słownik\n\n# TODO: wypisz imiona osób z co najmniej 70 punktami\n",
  "solution": "uczniowie = [\"Ala\", \"Bob\", \"Cyryl\"]\npunkty = [78, 91, 64]\n\nwyniki = dict(zip(uczniowie, punkty))\nprint(wyniki)\nfor imie, p in wyniki.items():\n    if p >= 70:\n        print(imie)\n",
  "wynik": "{'Ala': 78, 'Bob': 91, 'Cyryl': 64}\nAla\nBob\n",
  "kompendium": [
   "tworzenie-i-laczenie-slownikow"
  ],
  "wykres": false,
  "sytuacja": "<p>Nauczyciel ma dwie osobne listy: imiona uczniów i ich punkty z próbnego egzaminu, w tej samej kolejności. Chce mieć to w jednym miejscu (imię → punkty) i wiedzieć, kto zdał — próg to <b>70 punktów</b>.</p>",
  "dane": "listy <code>uczniowie</code> i <code>punkty</code> w kodzie startowym.",
  "odpowiedz": "słownik „imię → punkty” i imiona osób, które zdały + jedno zdanie wniosku.",
  "wniosek": "Zdali Ala (78) i Bob (91); Cyryl ma 64 punkty i nie przekroczył progu 70.",
  "stopnie": {
   "1": "uczniowie = [\"Ala\", \"Bob\", \"Cyryl\"]\npunkty = [78, 91, 64]\n\n",
   "2": "uczniowie = [\"Ala\", \"Bob\", \"Cyryl\"]\npunkty = [78, 91, 64]\n\n# TODO: połącz dwie listy w słownik imię → punkty\nwyniki = ___\n\n# TODO: wypisz słownik\n\n# TODO: wypisz imiona osób z co najmniej 70 punktami\n",
   "3": "uczniowie = [\"Ala\", \"Bob\", \"Cyryl\"]\npunkty = [78, 91, 64]\n\nwyniki = dict(zip(uczniowie, punkty))\nprint(wyniki)\nfor imie, p in wyniki.___():\n    if p >= ___:\n        print(imie)\n",
   "4": "uczniowie = [\"Ala\", \"Bob\", \"Cyryl\"]\npunkty = [78, 91, 64]\n\n# zip łączy listy w pary, dict robi z par słownik\nwyniki = dict(___(uczniowie, punkty))\nprint(wyniki)\nfor imie, p in wyniki.items():\n    # próg z treści zadania\n    if p >= ___:\n        print(___)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-kolekcje-10",
  "temat": "kolekcje",
  "title": "Najszybszy dojazd do pracy",
  "difficulty": "medium",
  "html": "<p>Zapisujesz w aplikacji, jak dojeżdżasz do pracy i ile to trwa. Po tygodniu masz pięć przejazdów: rowerem, autobusem i pieszo. Zastanawiasz się, czym jeździć na co dzień.</p><p>Ile średnio trwa dojazd każdym sposobem?</p><p><b>Dane:</b> lista słowników <code>przejazdy</code> (<code>srodek</code>, <code>min</code>) w kodzie startowym.</p><p><b>Odpowiedz:</b> każdy środek transportu ze średnim czasem (1 miejsce po przecinku) + jedno zdanie wniosku.</p>",
  "starter": "przejazdy = [{\"srodek\": \"rower\", \"min\": 15}, {\"srodek\": \"autobus\", \"min\": 29}, {\"srodek\": \"rower\", \"min\": 11},\n             {\"srodek\": \"autobus\", \"min\": 35}, {\"srodek\": \"pieszo\", \"min\": 18}]\n\nczasy = {}\n# TODO: zbierz czasy w słowniku: środek → lista czasów\nfor p in przejazdy:\n    ___\n\n# TODO: dla każdego środka wypisz średni czas (1 miejsce po przecinku)\n",
  "solution": "przejazdy = [{\"srodek\": \"rower\", \"min\": 15}, {\"srodek\": \"autobus\", \"min\": 29}, {\"srodek\": \"rower\", \"min\": 11},\n             {\"srodek\": \"autobus\", \"min\": 35}, {\"srodek\": \"pieszo\", \"min\": 18}]\n\nczasy = {}\nfor p in przejazdy:\n    czasy.setdefault(p[\"srodek\"], []).append(p[\"min\"])\nfor srodek, lista in czasy.items():\n    print(f\"{srodek}: {sum(lista) / len(lista):.1f} min\")\n",
  "wynik": "rower: 13.0 min\nautobus: 32.0 min\npieszo: 18.0 min\n",
  "kompendium": [
   "slowniki-dictionaries-mapowanie-klucz-wartosc"
  ],
  "wykres": false,
  "sytuacja": "<p>Zapisujesz w aplikacji, jak dojeżdżasz do pracy i ile to trwa. Po tygodniu masz pięć przejazdów: rowerem, autobusem i pieszo. Zastanawiasz się, czym jeździć na co dzień.</p><p>Ile średnio trwa dojazd każdym sposobem?</p>",
  "dane": "lista słowników <code>przejazdy</code> (<code>srodek</code>, <code>min</code>) w kodzie startowym.",
  "odpowiedz": "każdy środek transportu ze średnim czasem (1 miejsce po przecinku) + jedno zdanie wniosku.",
  "wniosek": "Rowerem jadę średnio 13.0 min, pieszo 18.0 min, a autobusem aż 32.0 min — na co dzień wybieram rower.",
  "stopnie": {
   "1": "przejazdy = [{\"srodek\": \"rower\", \"min\": 15}, {\"srodek\": \"autobus\", \"min\": 29}, {\"srodek\": \"rower\", \"min\": 11},\n             {\"srodek\": \"autobus\", \"min\": 35}, {\"srodek\": \"pieszo\", \"min\": 18}]\n\n",
   "2": "przejazdy = [{\"srodek\": \"rower\", \"min\": 15}, {\"srodek\": \"autobus\", \"min\": 29}, {\"srodek\": \"rower\", \"min\": 11},\n             {\"srodek\": \"autobus\", \"min\": 35}, {\"srodek\": \"pieszo\", \"min\": 18}]\n\nczasy = {}\n# TODO: zbierz czasy w słowniku: środek → lista czasów\nfor p in przejazdy:\n    ___\n\n# TODO: dla każdego środka wypisz średni czas (1 miejsce po przecinku)\n",
   "3": "przejazdy = [{\"srodek\": \"rower\", \"min\": 15}, {\"srodek\": \"autobus\", \"min\": 29}, {\"srodek\": \"rower\", \"min\": 11},\n             {\"srodek\": \"autobus\", \"min\": 35}, {\"srodek\": \"pieszo\", \"min\": 18}]\n\nczasy = {}\nfor p in przejazdy:\n    czasy.setdefault(p[\"srodek\"], []).append(___)\nfor srodek, lista in czasy.items():\n    print(f\"{srodek}: {___:.1f} min\")\n",
   "4": "przejazdy = [{\"srodek\": \"rower\", \"min\": 15}, {\"srodek\": \"autobus\", \"min\": 29}, {\"srodek\": \"rower\", \"min\": 11},\n             {\"srodek\": \"autobus\", \"min\": 35}, {\"srodek\": \"pieszo\", \"min\": 18}]\n\nczasy = {}\nfor p in przejazdy:\n    # setdefault(klucz, []) = pusta lista, gdy klucza jeszcze nie ma\n    czasy.setdefault(p[___], []).append(p[\"min\"])\nfor srodek, lista in czasy.items():\n    # średnia = suma / liczba elementów\n    print(f\"{srodek}: {sum(lista) / ___(lista):.1f} min\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-kolekcje-11",
  "temat": "kolekcje",
  "title": "Kto pracuje w którym dziale?",
  "difficulty": "hard",
  "html": "<p>Kadry mają listę: przy każdym pracowniku jego dział. Nowa szefowa pyta odwrotnie: „kto jest w każdym dziale i ile osób liczy każdy dział?”.</p><p><b>Dane:</b> słownik <code>dzialy</code> (pracownik → dział) w kodzie startowym.</p><p><b>Odpowiedz:</b> działy alfabetycznie: nazwa, liczba osób i posortowane imiona + jedno zdanie wniosku.</p>",
  "starter": "dzialy = {\"Ola\": \"IT\", \"Jan\": \"HR\", \"Ewa\": \"IT\", \"Piotr\": \"Sprzedaż\", \"Iza\": \"HR\"}\n\nsklad = {}\n# TODO: dla każdej pary (osoba, dział) dopisz osobę do listy jej działu\nfor osoba, dzial in dzialy.items():\n    ___\n\n# TODO: wypisz działy alfabetycznie: nazwa, liczba osób, posortowane imiona\n",
  "solution": "dzialy = {\"Ola\": \"IT\", \"Jan\": \"HR\", \"Ewa\": \"IT\", \"Piotr\": \"Sprzedaż\", \"Iza\": \"HR\"}\n\nsklad = {}\nfor osoba, dzial in dzialy.items():\n    sklad.setdefault(dzial, []).append(osoba)\nfor dzial in sorted(sklad):\n    print(dzial, len(sklad[dzial]), sorted(sklad[dzial]))\n",
  "wynik": "HR 2 ['Iza', 'Jan']\nIT 2 ['Ewa', 'Ola']\nSprzedaż 1 ['Piotr']\n",
  "kompendium": [
   "tworzenie-i-laczenie-slownikow"
  ],
  "wykres": false,
  "sytuacja": "<p>Kadry mają listę: przy każdym pracowniku jego dział. Nowa szefowa pyta odwrotnie: „kto jest w każdym dziale i ile osób liczy każdy dział?”.</p>",
  "dane": "słownik <code>dzialy</code> (pracownik → dział) w kodzie startowym.",
  "odpowiedz": "działy alfabetycznie: nazwa, liczba osób i posortowane imiona + jedno zdanie wniosku.",
  "wniosek": "HR i IT liczą po 2 osoby, a w Sprzedaży pracuje tylko Piotr (1 osoba).",
  "stopnie": {
   "1": "dzialy = {\"Ola\": \"IT\", \"Jan\": \"HR\", \"Ewa\": \"IT\", \"Piotr\": \"Sprzedaż\", \"Iza\": \"HR\"}\n\n",
   "2": "dzialy = {\"Ola\": \"IT\", \"Jan\": \"HR\", \"Ewa\": \"IT\", \"Piotr\": \"Sprzedaż\", \"Iza\": \"HR\"}\n\nsklad = {}\n# TODO: dla każdej pary (osoba, dział) dopisz osobę do listy jej działu\nfor osoba, dzial in dzialy.items():\n    ___\n\n# TODO: wypisz działy alfabetycznie: nazwa, liczba osób, posortowane imiona\n",
   "3": "dzialy = {\"Ola\": \"IT\", \"Jan\": \"HR\", \"Ewa\": \"IT\", \"Piotr\": \"Sprzedaż\", \"Iza\": \"HR\"}\n\nsklad = {}\nfor osoba, dzial in dzialy.items():\n    sklad.setdefault(___, []).append(___)\nfor dzial in sorted(sklad):\n    print(dzial, len(sklad[dzial]), ___)\n",
   "4": "dzialy = {\"Ola\": \"IT\", \"Jan\": \"HR\", \"Ewa\": \"IT\", \"Piotr\": \"Sprzedaż\", \"Iza\": \"HR\"}\n\nsklad = {}\nfor osoba, dzial in dzialy.items():\n    # dział to klucz; osoba trafia na listę tego działu\n    sklad.setdefault(dzial, []).___(osoba)\nfor dzial in ___(sklad):\n    print(dzial, len(sklad[___]), sorted(sklad[dzial]))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-kolekcje-12",
  "temat": "kolekcje",
  "title": "Dwa magazyny w jednym spisie",
  "difficulty": "hard",
  "html": "<p>Hurtownia ma dwa magazyny i każdy prowadzi własny spis. Szef chce jeden wspólny spis: ile czego jest razem i ile sztuk w sumie. Kolega proponuje „po prostu połączyć słowniki” — sprawdź przy okazji, co by z tego wyszło.</p><p><b>Dane:</b> słowniki <code>mag1</code> i <code>mag2</code> (towar → sztuki) w kodzie startowym.</p><p><b>Odpowiedz:</b> towary alfabetycznie z ilością, suma sztuk i dla porównania „połączenie kolegi” + jedno zdanie wniosku.</p>",
  "starter": "mag1 = {\"śruby\": 120, \"nakrętki\": 80, \"podkładki\": 50}\nmag2 = {\"nakrętki\": 40, \"kołki\": 25, \"śruby\": 30}\n\n# TODO: zacznij od kopii pierwszego magazynu\nrazem = ___\n\n# TODO: dodaj ilości z drugiego magazynu (0, gdy towaru jeszcze nie było)\n\n# TODO: wypisz towary alfabetycznie z ilością i sumę wszystkich sztuk\n\n# TODO: dla porównania wypisz {**mag1, **mag2}\n",
  "solution": "mag1 = {\"śruby\": 120, \"nakrętki\": 80, \"podkładki\": 50}\nmag2 = {\"nakrętki\": 40, \"kołki\": 25, \"śruby\": 30}\n\nrazem = dict(mag1)\nfor nazwa, ilosc in mag2.items():\n    razem[nazwa] = razem.get(nazwa, 0) + ilosc\nfor nazwa in sorted(razem):\n    print(nazwa, razem[nazwa])\nprint(\"Razem sztuk:\", sum(razem.values()))\nprint({**mag1, **mag2})     # nadpisanie, nie suma!\n",
  "wynik": "kołki 25\nnakrętki 120\npodkładki 50\nśruby 150\nRazem sztuk: 345\n{'śruby': 30, 'nakrętki': 40, 'podkładki': 50, 'kołki': 25}\n",
  "kompendium": [
   "tworzenie-i-laczenie-slownikow"
  ],
  "wykres": false,
  "sytuacja": "<p>Hurtownia ma dwa magazyny i każdy prowadzi własny spis. Szef chce jeden wspólny spis: ile czego jest razem i ile sztuk w sumie. Kolega proponuje „po prostu połączyć słowniki” — sprawdź przy okazji, co by z tego wyszło.</p>",
  "dane": "słowniki <code>mag1</code> i <code>mag2</code> (towar → sztuki) w kodzie startowym.",
  "odpowiedz": "towary alfabetycznie z ilością, suma sztuk i dla porównania „połączenie kolegi” + jedno zdanie wniosku.",
  "wniosek": "Razem jest 345 sztuk (np. śrub 150); połączenie kolegi pokazałoby tylko 30 śrub, bo nadpisuje wartości zamiast je sumować.",
  "stopnie": {
   "1": "mag1 = {\"śruby\": 120, \"nakrętki\": 80, \"podkładki\": 50}\nmag2 = {\"nakrętki\": 40, \"kołki\": 25, \"śruby\": 30}\n\n",
   "2": "mag1 = {\"śruby\": 120, \"nakrętki\": 80, \"podkładki\": 50}\nmag2 = {\"nakrętki\": 40, \"kołki\": 25, \"śruby\": 30}\n\n# TODO: zacznij od kopii pierwszego magazynu\nrazem = ___\n\n# TODO: dodaj ilości z drugiego magazynu (0, gdy towaru jeszcze nie było)\n\n# TODO: wypisz towary alfabetycznie z ilością i sumę wszystkich sztuk\n\n# TODO: dla porównania wypisz {**mag1, **mag2}\n",
   "3": "mag1 = {\"śruby\": 120, \"nakrętki\": 80, \"podkładki\": 50}\nmag2 = {\"nakrętki\": 40, \"kołki\": 25, \"śruby\": 30}\n\nrazem = dict(mag1)\nfor nazwa, ilosc in mag2.items():\n    razem[nazwa] = ___\nfor nazwa in sorted(razem):\n    print(nazwa, razem[nazwa])\nprint(\"Razem sztuk:\", sum(razem.___()))\nprint({**mag1, **mag2})\n",
   "4": "mag1 = {\"śruby\": 120, \"nakrętki\": 80, \"podkładki\": 50}\nmag2 = {\"nakrętki\": 40, \"kołki\": 25, \"śruby\": 30}\n\n# dict(...) = kopia, żeby nie zmieniać mag1\nrazem = ___(mag1)\nfor nazwa, ilosc in mag2.items():\n    # dotychczasowa ilość (albo 0) + ilość z drugiego magazynu\n    razem[nazwa] = razem.get(nazwa, ___) + ilosc\nfor nazwa in sorted(razem):\n    print(nazwa, razem[___])\n# .values() = same ilości\nprint(\"Razem sztuk:\", ___(razem.values()))\nprint({**mag1, **mag2})\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-kolekcje-13",
  "temat": "kolekcje",
  "title": "Zamówienia wysłane po kilka razy",
  "difficulty": "hard",
  "html": "<p>System eksportu się zaciął i niektóre numery zamówień trafiły do pliku kilka razy. Księgowość chce listę bez powtórzeń — ale w tej samej kolejności, w jakiej przyszły zamówienia — oraz informację, które numery się powtarzały i ile wpisów trzeba usunąć.</p><p><b>Dane:</b> lista <code>zam</code> (numery zamówień) w kodzie startowym.</p><p><b>Odpowiedz:</b> lista bez powtórzeń (w kolejności pierwszego wystąpienia), posortowane powtórzone numery i liczba usuniętych wpisów + jedno zdanie wniosku.</p>",
  "starter": "zam = [5, 3, 5, 8, 3, 9, 5, 1]\n\nwidziane, powtorzone, unikalne = set(), set(), []\n# TODO: dla każdego numeru: jeśli już był — dopisz go do powtorzone,\n#   a jeśli nie — zapamiętaj w widziane i dopisz do listy unikalne\nfor z in zam:\n    ___\n\n# TODO: wypisz unikalne, posortowane powtórzone i liczbę usuniętych wpisów\n",
  "solution": "zam = [5, 3, 5, 8, 3, 9, 5, 1]\n\nwidziane, powtorzone, unikalne = set(), set(), []\nfor z in zam:\n    if z in widziane:\n        powtorzone.add(z)\n    else:\n        widziane.add(z)\n        unikalne.append(z)\nprint(unikalne)\nprint(sorted(powtorzone), len(zam) - len(unikalne))\n",
  "wynik": "[5, 3, 8, 9, 1]\n[3, 5] 3\n",
  "kompendium": [
   "zbiory-sets-unikalnosc-danych"
  ],
  "wykres": false,
  "sytuacja": "<p>System eksportu się zaciął i niektóre numery zamówień trafiły do pliku kilka razy. Księgowość chce listę bez powtórzeń — ale w tej samej kolejności, w jakiej przyszły zamówienia — oraz informację, które numery się powtarzały i ile wpisów trzeba usunąć.</p>",
  "dane": "lista <code>zam</code> (numery zamówień) w kodzie startowym.",
  "odpowiedz": "lista bez powtórzeń (w kolejności pierwszego wystąpienia), posortowane powtórzone numery i liczba usuniętych wpisów + jedno zdanie wniosku.",
  "wniosek": "Powtarzały się zamówienia 3 i 5; po usunięciu 3 zbędnych wpisów zostaje 5 zamówień w oryginalnej kolejności.",
  "stopnie": {
   "1": "zam = [5, 3, 5, 8, 3, 9, 5, 1]\n\n",
   "2": "zam = [5, 3, 5, 8, 3, 9, 5, 1]\n\nwidziane, powtorzone, unikalne = set(), set(), []\n# TODO: dla każdego numeru: jeśli już był — dopisz go do powtorzone,\n#   a jeśli nie — zapamiętaj w widziane i dopisz do listy unikalne\nfor z in zam:\n    ___\n\n# TODO: wypisz unikalne, posortowane powtórzone i liczbę usuniętych wpisów\n",
   "3": "zam = [5, 3, 5, 8, 3, 9, 5, 1]\n\nwidziane, powtorzone, unikalne = set(), set(), []\nfor z in zam:\n    if z in widziane:\n        powtorzone.add(z)\n    else:\n        widziane.___(z)\n        unikalne.___(z)\nprint(unikalne)\nprint(sorted(powtorzone), ___)\n",
   "4": "zam = [5, 3, 5, 8, 3, 9, 5, 1]\n\nwidziane, powtorzone, unikalne = set(), set(), []\nfor z in zam:\n    # czy ten numer już widzieliśmy?\n    if z ___ widziane:\n        powtorzone.add(z)\n    else:\n        # do zbioru dodaje się .add, do listy .append\n        widziane.add(z)\n        unikalne.append(___)\nprint(unikalne)\n# usunięte wpisy = długość całej listy minus liczba unikalnych\nprint(sorted(powtorzone), len(zam) - ___(unikalne))\n"
  }
 }
]);
