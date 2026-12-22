// PULA ZADAŃ (tryb „Bez AI” generatora w Pracowni) — temat: Wyjątki (try / except).
// AUTOGENEROWANE ze specyfikacji; „Ma wyjść” = prawdziwy wydruk rozwiązania wzorcowego. Każde zadanie samodzielne.
window.PULA_ZADAN = (window.PULA_ZADAN || []).concat([
 {
  "type": "exercise",
  "id": "pz-wyjatki-01",
  "temat": "wyjatki",
  "title": "Konwersja ze sklepu bez odwiedzin",
  "difficulty": "easy",
  "html": "<p>Co rano skrypt liczy konwersję sklepu internetowego: zakupy podzielone przez odwiedziny. Dziś w nocy strona nie działała, więc odwiedzin było <b>0</b> — i skrypt się wyłożył, a za nim cały poranny raport.</p><p>Spraw, żeby skrypt w takiej sytuacji wypisał zrozumiały komunikat i działał dalej.</p><p><b>Dane:</b> zmienne <code>wizyty</code> i <code>zakupy</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> komunikat o braku wizyt i linijka „Skrypt działa dalej” + jedno zdanie wniosku.</p>",
  "starter": "wizyty = 0\nzakupy = 5\n\n# TODO: spróbuj (try) policzyć zakupy / wizyty i wypisać wynik;\n#   przy dzieleniu przez zero (except) wypisz komunikat zamiast awarii\nkonwersja = ___\n\nprint(\"Skrypt działa dalej\")\n",
  "solution": "wizyty = 0\nzakupy = 5\n\ntry:\n    konwersja = zakupy / wizyty\n    print(konwersja)\nexcept ZeroDivisionError:\n    print(\"Brak wizyt — nie da się policzyć konwersji\")\nprint(\"Skrypt działa dalej\")\n",
  "wynik": "Brak wizyt — nie da się policzyć konwersji\nSkrypt działa dalej\n",
  "kompendium": [
   "lex-py-k-wyjatki",
   "pojecie-wyjatek"
  ],
  "wykres": false,
  "sytuacja": "<p>Co rano skrypt liczy konwersję sklepu internetowego: zakupy podzielone przez odwiedziny. Dziś w nocy strona nie działała, więc odwiedzin było <b>0</b> — i skrypt się wyłożył, a za nim cały poranny raport.</p><p>Spraw, żeby skrypt w takiej sytuacji wypisał zrozumiały komunikat i działał dalej.</p>",
  "dane": "zmienne <code>wizyty</code> i <code>zakupy</code> w kodzie startowym.",
  "odpowiedz": "komunikat o braku wizyt i linijka „Skrypt działa dalej” + jedno zdanie wniosku.",
  "wniosek": "Przy zerze odwiedzin konwersji nie da się policzyć, ale dzięki obsłudze błędu skrypt wypisał komunikat i poranny raport poszedł dalej.",
  "stopnie": {
   "1": "wizyty = 0\nzakupy = 5\n\n",
   "2": "wizyty = 0\nzakupy = 5\n\n# TODO: spróbuj (try) policzyć zakupy / wizyty i wypisać wynik;\n#   przy dzieleniu przez zero (except) wypisz komunikat zamiast awarii\nkonwersja = ___\n\nprint(\"Skrypt działa dalej\")\n",
   "3": "wizyty = 0\nzakupy = 5\n\ntry:\n    konwersja = zakupy / wizyty\n    print(konwersja)\nexcept ___:\n    print(___)\nprint(\"Skrypt działa dalej\")\n",
   "4": "wizyty = 0\nzakupy = 5\n\n# try = „spróbuj”; jeśli coś pójdzie źle, Python skacze do except\ntry:\n    konwersja = zakupy / ___\n    print(konwersja)\n# nazwa błędu dzielenia przez zero (Zero Division Error)\nexcept ___:\n    print(\"Brak wizyt — nie da się policzyć konwersji\")\nprint(\"Skrypt działa dalej\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-wyjatki-02",
  "temat": "wyjatki",
  "title": "„Dużo” to nie liczba",
  "difficulty": "easy",
  "html": "<p>W ankiecie pytasz, ile książek ktoś przeczytał w tym roku. Większość wpisała liczby, ale jedna osoba wpisała <b>„dużo”</b>. Chcesz zsumować wszystkie poprawne odpowiedzi, a złe pominąć — z informacją, co pominięto.</p><p>Ile książek przeczytali razem ankietowani (licząc tylko liczby)?</p><p><b>Dane:</b> lista <code>wpisy</code> (odpowiedzi jako tekst) w kodzie startowym.</p><p><b>Odpowiedz:</b> informacja o pominiętym wpisie i suma poprawnych liczb + jedno zdanie wniosku.</p>",
  "starter": "wpisy = [\"12\", \"7\", \"dużo\", \"3\"]\n\nsuma = 0\n# TODO: dla każdego wpisu spróbuj zamienić go na liczbę i dodać do sumy;\n#   gdy się nie da — wypisz „Pomijam: …”\nfor w in wpisy:\n    ___\n\nprint(\"Suma:\", suma)\n",
  "solution": "wpisy = [\"12\", \"7\", \"dużo\", \"3\"]\n\nsuma = 0\nfor w in wpisy:\n    try:\n        suma += int(w)\n    except ValueError:\n        print(\"Pomijam:\", w)\nprint(\"Suma:\", suma)\n",
  "wynik": "Pomijam: dużo\nSuma: 22\n",
  "kompendium": [
   "lex-py-k-wyjatki",
   "pojecie-wyjatek"
  ],
  "wykres": false,
  "sytuacja": "<p>W ankiecie pytasz, ile książek ktoś przeczytał w tym roku. Większość wpisała liczby, ale jedna osoba wpisała <b>„dużo”</b>. Chcesz zsumować wszystkie poprawne odpowiedzi, a złe pominąć — z informacją, co pominięto.</p><p>Ile książek przeczytali razem ankietowani (licząc tylko liczby)?</p>",
  "dane": "lista <code>wpisy</code> (odpowiedzi jako tekst) w kodzie startowym.",
  "odpowiedz": "informacja o pominiętym wpisie i suma poprawnych liczb + jedno zdanie wniosku.",
  "wniosek": "Pominąłem wpis „dużo”; pozostałe odpowiedzi dają razem 22 książki.",
  "stopnie": {
   "1": "wpisy = [\"12\", \"7\", \"dużo\", \"3\"]\n\n",
   "2": "wpisy = [\"12\", \"7\", \"dużo\", \"3\"]\n\nsuma = 0\n# TODO: dla każdego wpisu spróbuj zamienić go na liczbę i dodać do sumy;\n#   gdy się nie da — wypisz „Pomijam: …”\nfor w in wpisy:\n    ___\n\nprint(\"Suma:\", suma)\n",
   "3": "wpisy = [\"12\", \"7\", \"dużo\", \"3\"]\n\nsuma = 0\nfor w in wpisy:\n    try:\n        suma += ___\n    except ___:\n        print(\"Pomijam:\", w)\nprint(\"Suma:\", suma)\n",
   "4": "wpisy = [\"12\", \"7\", \"dużo\", \"3\"]\n\nsuma = 0\nfor w in wpisy:\n    try:\n        # int() zamienia tekst na liczbę — dla „dużo” rzuci błąd\n        suma += ___(w)\n    # błąd złej wartości (Value Error)\n    except ___:\n        print(\"Pomijam:\", ___)\nprint(\"Suma:\", suma)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-wyjatki-03",
  "temat": "wyjatki",
  "title": "Masła nie ma w systemie",
  "difficulty": "easy",
  "html": "<p>Klientka pyta w sklepie o chleb i o masło. Sprzedawca sprawdza w programie magazynowym, ale masła nikt tam nigdy nie wpisał — i program przy takim pytaniu się zamyka.</p><p>Spraw, żeby dla każdego produktu pokazał stan, a dla nieznanego — „brak w systemie”.</p><p><b>Dane:</b> słownik <code>stan</code> (produkt → sztuki) i lista <code>pytania</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> dla każdego produktu z pytania: stan albo „brak w systemie” + jedno zdanie wniosku.</p>",
  "starter": "stan = {\"mleko\": 14, \"chleb\": 30}\npytania = [\"chleb\", \"masło\"]\n\n# TODO: dla każdego produktu spróbuj wypisać jego stan;\n#   gdy produktu nie ma w słowniku — wypisz „… : brak w systemie”\nfor p in pytania:\n    ___\n",
  "solution": "stan = {\"mleko\": 14, \"chleb\": 30}\npytania = [\"chleb\", \"masło\"]\n\nfor p in pytania:\n    try:\n        print(p + \":\", stan[p])\n    except KeyError:\n        print(p + \": brak w systemie\")\n",
  "wynik": "chleb: 30\nmasło: brak w systemie\n",
  "kompendium": [
   "lex-py-k-wyjatki",
   "pojecie-wyjatek"
  ],
  "wykres": false,
  "sytuacja": "<p>Klientka pyta w sklepie o chleb i o masło. Sprzedawca sprawdza w programie magazynowym, ale masła nikt tam nigdy nie wpisał — i program przy takim pytaniu się zamyka.</p><p>Spraw, żeby dla każdego produktu pokazał stan, a dla nieznanego — „brak w systemie”.</p>",
  "dane": "słownik <code>stan</code> (produkt → sztuki) i lista <code>pytania</code> w kodzie startowym.",
  "odpowiedz": "dla każdego produktu z pytania: stan albo „brak w systemie” + jedno zdanie wniosku.",
  "wniosek": "Chleba jest 30 sztuk, a masła nie ma w systemie — trzeba je dopisać, zanim zacznie się sprzedawać.",
  "stopnie": {
   "1": "stan = {\"mleko\": 14, \"chleb\": 30}\npytania = [\"chleb\", \"masło\"]\n\n",
   "2": "stan = {\"mleko\": 14, \"chleb\": 30}\npytania = [\"chleb\", \"masło\"]\n\n# TODO: dla każdego produktu spróbuj wypisać jego stan;\n#   gdy produktu nie ma w słowniku — wypisz „… : brak w systemie”\nfor p in pytania:\n    ___\n",
   "3": "stan = {\"mleko\": 14, \"chleb\": 30}\npytania = [\"chleb\", \"masło\"]\n\nfor p in pytania:\n    try:\n        print(p + \":\", stan[___])\n    except ___:\n        print(p + \": brak w systemie\")\n",
   "4": "stan = {\"mleko\": 14, \"chleb\": 30}\npytania = [\"chleb\", \"masło\"]\n\nfor p in pytania:\n    try:\n        # stan[p] — dla nieznanego p rzuci błąd\n        print(p + \":\", ___[p])\n    # błąd brakującego klucza (Key Error)\n    except ___:\n        print(p + \": brak w systemie\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-wyjatki-04",
  "temat": "wyjatki",
  "title": "Co wykona się zawsze?",
  "difficulty": "medium",
  "html": "<p>Kolega nie rozumie, kiedy wykonują się poszczególne części bloku <code>try</code>. Pokażesz mu to na przykładzie: liczba <b>20</b> dzielona raz przez <b>4</b>, a raz przez <b>0</b>. Przy sukcesie ma się wypisać wynik, przy błędzie komunikat, a na końcu każdej próby — zawsze — linijka „koniec próby”.</p><p>W jakiej kolejności pojawią się komunikaty?</p><p><b>Dane:</b> lista <code>dzielniki</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> dla każdego dzielnika: wynik albo błąd, potem „koniec próby dla d=…” + jedno zdanie wniosku.</p>",
  "starter": "dzielniki = [4, 0]\n\n# TODO: dla każdego dzielnika: spróbuj policzyć 20 / d;\n#   przy dzieleniu przez zero — komunikat; gdy się udało — wynik;\n#   zawsze na końcu — „koniec próby dla d=…”\nfor d in dzielniki:\n    wynik = ___\n",
  "solution": "dzielniki = [4, 0]\n\nfor d in dzielniki:\n    try:\n        wynik = 20 / d\n    except ZeroDivisionError:\n        print(\"błąd: dzielenie przez zero\")\n    else:\n        print(\"wynik:\", wynik)\n    finally:\n        print(f\"koniec próby dla d={d}\")\n",
  "wynik": "wynik: 5.0\nkoniec próby dla d=4\nbłąd: dzielenie przez zero\nkoniec próby dla d=0\n",
  "kompendium": [
   "lex-py-k-wyjatki",
   "pojecie-wyjatek"
  ],
  "wykres": false,
  "sytuacja": "<p>Kolega nie rozumie, kiedy wykonują się poszczególne części bloku <code>try</code>. Pokażesz mu to na przykładzie: liczba <b>20</b> dzielona raz przez <b>4</b>, a raz przez <b>0</b>. Przy sukcesie ma się wypisać wynik, przy błędzie komunikat, a na końcu każdej próby — zawsze — linijka „koniec próby”.</p><p>W jakiej kolejności pojawią się komunikaty?</p>",
  "dane": "lista <code>dzielniki</code> w kodzie startowym.",
  "odpowiedz": "dla każdego dzielnika: wynik albo błąd, potem „koniec próby dla d=…” + jedno zdanie wniosku.",
  "wniosek": "Dla d=4 wypisał się wynik 5.0, dla d=0 komunikat o błędzie, a „koniec próby” pojawił się w obu przypadkach — finally wykonuje się zawsze.",
  "stopnie": {
   "1": "dzielniki = [4, 0]\n\n",
   "2": "dzielniki = [4, 0]\n\n# TODO: dla każdego dzielnika: spróbuj policzyć 20 / d;\n#   przy dzieleniu przez zero — komunikat; gdy się udało — wynik;\n#   zawsze na końcu — „koniec próby dla d=…”\nfor d in dzielniki:\n    wynik = ___\n",
   "3": "dzielniki = [4, 0]\n\nfor d in dzielniki:\n    try:\n        wynik = 20 / d\n    except ZeroDivisionError:\n        print(\"błąd: dzielenie przez zero\")\n    ___:\n        print(\"wynik:\", wynik)\n    ___:\n        print(f\"koniec próby dla d={d}\")\n",
   "4": "dzielniki = [4, 0]\n\nfor d in dzielniki:\n    try:\n        wynik = 20 / ___\n    except ZeroDivisionError:\n        print(\"błąd: dzielenie przez zero\")\n    # else = tylko gdy w try NIE było błędu\n    else:\n        print(\"wynik:\", ___)\n    # finally = ZAWSZE na końcu, z błędem czy bez\n    ___:\n        print(f\"koniec próby dla d={d}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-wyjatki-05",
  "temat": "wyjatki",
  "title": "Wiek minus trzy lata",
  "difficulty": "medium",
  "html": "<p>W formularzu rejestracji ktoś wpisał wiek <b>-3</b>, a ktoś inny <b>140</b>. Program liczył dalej, jakby nic się nie stało, i statystyki wyszły bez sensu. Chcesz, żeby funkcja zapisująca wiek głośno zgłaszała błąd dla wieku poniżej 0 albo powyżej 130 — z jasnym opisem.</p><p>Co program powie dla wieków 25, -3 i 140?</p><p><b>Dane:</b> brak — wiek podajesz przy wywołaniu funkcji.</p><p><b>Odpowiedz:</b> dla każdego wieku: „OK: …” albo komunikat błędu + jedno zdanie wniosku.</p>",
  "starter": "# TODO: funkcja ustaw_wiek(w): dla w < 0 albo w > 130 zgłoś ValueError z opisem,\n#   w innym razie zwróć w\ndef ustaw_wiek(w):\n    ___\n\n# TODO: dla 25, -3 i 140 spróbuj ustawić wiek; przy błędzie wypisz jego opis\n",
  "solution": "def ustaw_wiek(w):\n    if w < 0 or w > 130:\n        raise ValueError(f\"niemożliwy wiek: {w}\")\n    return w\n\nfor w in [25, -3, 140]:\n    try:\n        print(\"OK:\", ustaw_wiek(w))\n    except ValueError as e:\n        print(\"Błąd:\", e)\n",
  "wynik": "OK: 25\nBłąd: niemożliwy wiek: -3\nBłąd: niemożliwy wiek: 140\n",
  "kompendium": [
   "lex-py-k-wyjatki",
   "pojecie-wyjatek"
  ],
  "wykres": false,
  "sytuacja": "<p>W formularzu rejestracji ktoś wpisał wiek <b>-3</b>, a ktoś inny <b>140</b>. Program liczył dalej, jakby nic się nie stało, i statystyki wyszły bez sensu. Chcesz, żeby funkcja zapisująca wiek głośno zgłaszała błąd dla wieku poniżej 0 albo powyżej 130 — z jasnym opisem.</p><p>Co program powie dla wieków 25, -3 i 140?</p>",
  "dane": "brak — wiek podajesz przy wywołaniu funkcji.",
  "odpowiedz": "dla każdego wieku: „OK: …” albo komunikat błędu + jedno zdanie wniosku.",
  "wniosek": "Tylko wiek 25 przeszedł; -3 i 140 zostały odrzucone z komunikatem „niemożliwy wiek”, więc nie zepsują statystyk.",
  "stopnie": {
   "1": "",
   "2": "# TODO: funkcja ustaw_wiek(w): dla w < 0 albo w > 130 zgłoś ValueError z opisem,\n#   w innym razie zwróć w\ndef ustaw_wiek(w):\n    ___\n\n# TODO: dla 25, -3 i 140 spróbuj ustawić wiek; przy błędzie wypisz jego opis\n",
   "3": "def ustaw_wiek(w):\n    if w < 0 or w > 130:\n        ___ ValueError(f\"niemożliwy wiek: {w}\")\n    return w\n\nfor w in [25, -3, 140]:\n    try:\n        print(\"OK:\", ustaw_wiek(w))\n    except ValueError as ___:\n        print(\"Błąd:\", e)\n",
   "4": "def ustaw_wiek(w):\n    # or = „albo”: za mały ALBO za duży\n    if w < 0 ___ w > 130:\n        # raise = zgłoś błąd\n        raise ___(f\"niemożliwy wiek: {w}\")\n    return w\n\nfor w in [25, -3, 140]:\n    try:\n        print(\"OK:\", ustaw_wiek(w))\n    # as e = zapamiętaj błąd w e (e to jego opis)\n    except ValueError as e:\n        print(\"Błąd:\", ___)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-wyjatki-06",
  "temat": "wyjatki",
  "title": "Dwa różne kłopoty w danych",
  "difficulty": "medium",
  "html": "<p>Z arkusza przyszły pary liczb do podzielenia (zapisane jako tekst). W jednej parze mianownik to <b>0</b>, w innej zamiast liczby jest <b>„abc”</b>. Kierowniczka chce wiedzieć, co dokładnie jest nie tak w każdej złej parze — żeby poprawić dane u źródła — i ile jest takich par.</p><p><b>Dane:</b> lista <code>pary</code> (licznik, mianownik — jako tekst) w kodzie startowym.</p><p><b>Odpowiedz:</b> dla każdej pary: wynik (2 miejsca po przecinku) albo opis kłopotu; na końcu liczba błędów + jedno zdanie wniosku.</p>",
  "starter": "pary = [(\"10\", \"2\"), (\"7\", \"0\"), (\"abc\", \"3\"), (\"9\", \"4\")]\n\nbledy = 0\n# TODO: dla każdej pary: zamień oba teksty na liczby i podziel;\n#   zły tekst i dzielenie przez zero obsłuż osobno, z innym komunikatem; policz błędy\nfor a, b in pary:\n    ___\n\nprint(\"Błędów:\", bledy)\n",
  "solution": "pary = [(\"10\", \"2\"), (\"7\", \"0\"), (\"abc\", \"3\"), (\"9\", \"4\")]\n\nbledy = 0\nfor a, b in pary:\n    try:\n        print(f\"{a}/{b} = {float(a) / float(b):.2f}\")\n    except ValueError:\n        print(f\"{a}/{b}: to nie jest liczba\"); bledy += 1\n    except ZeroDivisionError:\n        print(f\"{a}/{b}: dzielenie przez zero\"); bledy += 1\nprint(\"Błędów:\", bledy)\n",
  "wynik": "10/2 = 5.00\n7/0: dzielenie przez zero\nabc/3: to nie jest liczba\n9/4 = 2.25\nBłędów: 2\n",
  "kompendium": [
   "lex-py-k-wyjatki",
   "pojecie-wyjatek"
  ],
  "wykres": false,
  "sytuacja": "<p>Z arkusza przyszły pary liczb do podzielenia (zapisane jako tekst). W jednej parze mianownik to <b>0</b>, w innej zamiast liczby jest <b>„abc”</b>. Kierowniczka chce wiedzieć, co dokładnie jest nie tak w każdej złej parze — żeby poprawić dane u źródła — i ile jest takich par.</p>",
  "dane": "lista <code>pary</code> (licznik, mianownik — jako tekst) w kodzie startowym.",
  "odpowiedz": "dla każdej pary: wynik (2 miejsca po przecinku) albo opis kłopotu; na końcu liczba błędów + jedno zdanie wniosku.",
  "wniosek": "Dwie pary dały wynik (5.00 i 2.25), a 2 są złe: w 7/0 jest dzielenie przez zero, w abc/3 — tekst zamiast liczby.",
  "stopnie": {
   "1": "pary = [(\"10\", \"2\"), (\"7\", \"0\"), (\"abc\", \"3\"), (\"9\", \"4\")]\n\n",
   "2": "pary = [(\"10\", \"2\"), (\"7\", \"0\"), (\"abc\", \"3\"), (\"9\", \"4\")]\n\nbledy = 0\n# TODO: dla każdej pary: zamień oba teksty na liczby i podziel;\n#   zły tekst i dzielenie przez zero obsłuż osobno, z innym komunikatem; policz błędy\nfor a, b in pary:\n    ___\n\nprint(\"Błędów:\", bledy)\n",
   "3": "pary = [(\"10\", \"2\"), (\"7\", \"0\"), (\"abc\", \"3\"), (\"9\", \"4\")]\n\nbledy = 0\nfor a, b in pary:\n    try:\n        print(f\"{a}/{b} = {float(a) / float(b):.2f}\")\n    except ___:\n        print(f\"{a}/{b}: to nie jest liczba\"); bledy += 1\n    except ___:\n        print(f\"{a}/{b}: dzielenie przez zero\"); bledy += 1\nprint(\"Błędów:\", bledy)\n",
   "4": "pary = [(\"10\", \"2\"), (\"7\", \"0\"), (\"abc\", \"3\"), (\"9\", \"4\")]\n\nbledy = 0\nfor a, b in pary:\n    try:\n        # float() zamienia tekst na liczbę z przecinkiem\n        print(f\"{a}/{b} = {___(a) / float(b):.2f}\")\n    # zły tekst\n    except ValueError:\n        print(f\"{a}/{b}: to nie jest liczba\"); bledy += ___\n    # zero w mianowniku\n    except ___:\n        print(f\"{a}/{b}: dzielenie przez zero\"); bledy += 1\nprint(\"Błędów:\", bledy)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-wyjatki-07",
  "temat": "wyjatki",
  "title": "Dzień, którego nie ma w danych",
  "difficulty": "medium",
  "html": "<p>Masz wyniki sprzedaży tylko z <b>5 dni</b> (pozycje 0–4). Szef prosi o dni na pozycjach 0, 4 i 6 — nie wie, że szóstego jeszcze nie ma. Program nie może się przez to wyłożyć; ma grzecznie powiedzieć, że danych brak.</p><p><b>Dane:</b> listy <code>tydzien</code> (wyniki z 5 dni) i <code>sprawdz</code> (pozycje do sprawdzenia) w kodzie startowym.</p><p><b>Odpowiedz:</b> dla każdej pozycji: wynik albo „brak danych (lista ma … elementów)” + jedno zdanie wniosku.</p>",
  "starter": "tydzien = [5, 8, 6, 9, 7]\nsprawdz = [0, 4, 6]\n\n# TODO: dla każdej pozycji spróbuj wypisać wynik z tego dnia;\n#   gdy pozycji nie ma — wypisz „brak danych (lista ma … elementów)”\nfor i in sprawdz:\n    ___\n",
  "solution": "tydzien = [5, 8, 6, 9, 7]\nsprawdz = [0, 4, 6]\n\nfor i in sprawdz:\n    try:\n        print(f\"dzień {i}: {tydzien[i]}\")\n    except IndexError:\n        print(f\"dzień {i}: brak danych (lista ma {len(tydzien)} elementów)\")\n",
  "wynik": "dzień 0: 5\ndzień 4: 7\ndzień 6: brak danych (lista ma 5 elementów)\n",
  "kompendium": [
   "lex-py-k-wyjatki",
   "pojecie-wyjatek"
  ],
  "wykres": false,
  "sytuacja": "<p>Masz wyniki sprzedaży tylko z <b>5 dni</b> (pozycje 0–4). Szef prosi o dni na pozycjach 0, 4 i 6 — nie wie, że szóstego jeszcze nie ma. Program nie może się przez to wyłożyć; ma grzecznie powiedzieć, że danych brak.</p>",
  "dane": "listy <code>tydzien</code> (wyniki z 5 dni) i <code>sprawdz</code> (pozycje do sprawdzenia) w kodzie startowym.",
  "odpowiedz": "dla każdej pozycji: wynik albo „brak danych (lista ma … elementów)” + jedno zdanie wniosku.",
  "wniosek": "Dzień 0 miał wynik 5, dzień 4 — 7, a dnia 6 nie ma w danych (lista ma tylko 5 elementów).",
  "stopnie": {
   "1": "tydzien = [5, 8, 6, 9, 7]\nsprawdz = [0, 4, 6]\n\n",
   "2": "tydzien = [5, 8, 6, 9, 7]\nsprawdz = [0, 4, 6]\n\n# TODO: dla każdej pozycji spróbuj wypisać wynik z tego dnia;\n#   gdy pozycji nie ma — wypisz „brak danych (lista ma … elementów)”\nfor i in sprawdz:\n    ___\n",
   "3": "tydzien = [5, 8, 6, 9, 7]\nsprawdz = [0, 4, 6]\n\nfor i in sprawdz:\n    try:\n        print(f\"dzień {i}: {tydzien[___]}\")\n    except ___:\n        print(f\"dzień {i}: brak danych (lista ma {___} elementów)\")\n",
   "4": "tydzien = [5, 8, 6, 9, 7]\nsprawdz = [0, 4, 6]\n\nfor i in sprawdz:\n    try:\n        print(f\"dzień {i}: {tydzien[i]}\")\n    # błąd pozycji poza listą (Index Error)\n    except ___:\n        # len() = ile elementów ma lista\n        print(f\"dzień {i}: brak danych (lista ma {___(tydzien)} elementów)\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-wyjatki-08",
  "temat": "wyjatki",
  "title": "Dobre i złe rekordy z importu",
  "difficulty": "hard",
  "html": "<p>Importujesz dane pracowników z pliku tekstowego: imię, wiek i pensja, rozdzielone średnikami. Część linijek jest zepsuta — w jednej zamiast wieku jest „x”, w innej brakuje pensji. Dobre rekordy mają trafić do analizy, a złe do raportu błędów (z numerem linii i opisem).</p><p>Ile rekordów jest dobrych i jaka jest ich średnia pensja?</p><p><b>Dane:</b> lista <code>linie</code> (imię;wiek;pensja) w kodzie startowym.</p><p><b>Odpowiedz:</b> liczba dobrych rekordów, średnia pensja, a pod spodem złe linie (numer, opis błędu) + jedno zdanie wniosku.</p>",
  "starter": "linie = [\"Ola;34;5200\", \"Jan;x;4100\", \"Ewa;29\", \"Piotr;41;6100\"]\n\ndobre, zle = [], []\n# TODO: dla każdej linii (z numerem od 1): podziel po \";\" na 3 części,\n#   zamień wiek i pensję na liczby i dopisz słownik do dobre;\n#   przy błędzie dopisz do zle parę (numer linii, opis błędu)\nfor nr, linia in enumerate(linie, start=1):\n    ___\n\n# TODO: wypisz liczbę dobrych, średnią pensję i złe linie\n",
  "solution": "linie = [\"Ola;34;5200\", \"Jan;x;4100\", \"Ewa;29\", \"Piotr;41;6100\"]\n\ndobre, zle = [], []\nfor nr, linia in enumerate(linie, start=1):\n    try:\n        imie, wiek, pensja = linia.split(\";\")\n        dobre.append({\"imie\": imie, \"wiek\": int(wiek), \"pensja\": int(pensja)})\n    except ValueError as e:\n        zle.append((nr, str(e)))\nprint(\"Dobrych:\", len(dobre))\nprint(\"Średnia pensja:\", sum(d[\"pensja\"] for d in dobre) / len(dobre))\nfor z in zle:\n    print(z)\n",
  "wynik": "Dobrych: 2\nŚrednia pensja: 5650.0\n(2, \"invalid literal for int() with base 10: 'x'\")\n(3, 'not enough values to unpack (expected 3, got 2)')\n",
  "kompendium": [
   "lex-py-k-wyjatki",
   "pojecie-wyjatek"
  ],
  "wykres": false,
  "sytuacja": "<p>Importujesz dane pracowników z pliku tekstowego: imię, wiek i pensja, rozdzielone średnikami. Część linijek jest zepsuta — w jednej zamiast wieku jest „x”, w innej brakuje pensji. Dobre rekordy mają trafić do analizy, a złe do raportu błędów (z numerem linii i opisem).</p><p>Ile rekordów jest dobrych i jaka jest ich średnia pensja?</p>",
  "dane": "lista <code>linie</code> (imię;wiek;pensja) w kodzie startowym.",
  "odpowiedz": "liczba dobrych rekordów, średnia pensja, a pod spodem złe linie (numer, opis błędu) + jedno zdanie wniosku.",
  "wniosek": "Dobre są 2 rekordy ze średnią pensją 5650.0 zł; linie 2 i 3 trafiają do raportu błędów (zły wiek i brak pensji).",
  "stopnie": {
   "1": "linie = [\"Ola;34;5200\", \"Jan;x;4100\", \"Ewa;29\", \"Piotr;41;6100\"]\n\n",
   "2": "linie = [\"Ola;34;5200\", \"Jan;x;4100\", \"Ewa;29\", \"Piotr;41;6100\"]\n\ndobre, zle = [], []\n# TODO: dla każdej linii (z numerem od 1): podziel po \";\" na 3 części,\n#   zamień wiek i pensję na liczby i dopisz słownik do dobre;\n#   przy błędzie dopisz do zle parę (numer linii, opis błędu)\nfor nr, linia in enumerate(linie, start=1):\n    ___\n\n# TODO: wypisz liczbę dobrych, średnią pensję i złe linie\n",
   "3": "linie = [\"Ola;34;5200\", \"Jan;x;4100\", \"Ewa;29\", \"Piotr;41;6100\"]\n\ndobre, zle = [], []\nfor nr, linia in enumerate(linie, start=1):\n    try:\n        imie, wiek, pensja = linia.split(\";\")\n        dobre.append({\"imie\": imie, \"wiek\": int(wiek), \"pensja\": int(pensja)})\n    except ValueError as e:\n        zle.append((nr, ___))\nprint(\"Dobrych:\", len(dobre))\nprint(\"Średnia pensja:\", sum(___ for d in dobre) / len(dobre))\nfor z in zle:\n    print(z)\n",
   "4": "linie = [\"Ola;34;5200\", \"Jan;x;4100\", \"Ewa;29\", \"Piotr;41;6100\"]\n\ndobre, zle = [], []\nfor nr, linia in enumerate(linie, start=1):\n    try:\n        # za mało części albo zły tekst = ValueError\n        imie, wiek, pensja = linia.split(___)\n        dobre.append({\"imie\": imie, \"wiek\": int(wiek), \"pensja\": ___(pensja)})\n    except ValueError as e:\n        # str(e) = opis błędu jako tekst\n        zle.append((nr, ___(e)))\nprint(\"Dobrych:\", len(dobre))\nprint(\"Średnia pensja:\", sum(d[\"pensja\"] for d in dobre) / ___(dobre))\nfor z in zle:\n    print(z)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-wyjatki-09",
  "temat": "wyjatki",
  "title": "Za mało towaru czy złe zamówienie?",
  "difficulty": "hard",
  "html": "<p>W hurtowni przyszły trzy zamówienia. Program ma rozróżniać dwa kłopoty: <b>za mało towaru</b> (to sprawa dla działu zakupów) i <b>bezsensowne zamówienie</b> na 0 sztuk (to błąd klienta). Dlatego za mało towaru dostaje własny rodzaj błędu.</p><p>Co program powie przy każdym zamówieniu?</p><p><b>Dane:</b> lista <code>zamowienia</code> (ilość, stan magazynu) w kodzie startowym.</p><p><b>Odpowiedz:</b> dla każdego zamówienia: ile zostaje albo opis kłopotu + jedno zdanie wniosku.</p>",
  "starter": "zamowienia = [(3, 10), (12, 10), (0, 5)]\n\n# TODO: własny rodzaj błędu BrakTowaru (pusta klasa dziedzicząca po Exception)\nclass BrakTowaru(Exception):\n    pass\n\n# TODO: wydaj(ilosc, stan): ilość <= 0 → ValueError; ilość > stan → BrakTowaru\n#   (z opisem, ilu sztuk brakuje); w innym razie zwróć nowy stan\ndef wydaj(ilosc, stan):\n    ___\n\n# TODO: dla każdego zamówienia wywołaj wydaj i obsłuż oba błędy osobno\n",
  "solution": "zamowienia = [(3, 10), (12, 10), (0, 5)]\n\nclass BrakTowaru(Exception):\n    pass\n\ndef wydaj(ilosc, stan):\n    if ilosc <= 0:\n        raise ValueError(\"ilość musi być dodatnia\")\n    if ilosc > stan:\n        raise BrakTowaru(f\"brakuje {ilosc - stan} szt.\")\n    return stan - ilosc\n\nfor ilosc, stan in zamowienia:\n    try:\n        print(\"Zostaje:\", wydaj(ilosc, stan))\n    except BrakTowaru as e:\n        print(\"Brak towaru:\", e)\n    except ValueError as e:\n        print(\"Złe zamówienie:\", e)\n",
  "wynik": "Zostaje: 7\nBrak towaru: brakuje 2 szt.\nZłe zamówienie: ilość musi być dodatnia\n",
  "kompendium": [
   "lex-py-k-wyjatki",
   "pojecie-wyjatek",
   "lex-py-klasy"
  ],
  "wykres": false,
  "sytuacja": "<p>W hurtowni przyszły trzy zamówienia. Program ma rozróżniać dwa kłopoty: <b>za mało towaru</b> (to sprawa dla działu zakupów) i <b>bezsensowne zamówienie</b> na 0 sztuk (to błąd klienta). Dlatego za mało towaru dostaje własny rodzaj błędu.</p><p>Co program powie przy każdym zamówieniu?</p>",
  "dane": "lista <code>zamowienia</code> (ilość, stan magazynu) w kodzie startowym.",
  "odpowiedz": "dla każdego zamówienia: ile zostaje albo opis kłopotu + jedno zdanie wniosku.",
  "wniosek": "Pierwsze zamówienie przeszło (zostaje 7), w drugim brakuje 2 sztuk — sprawa dla zakupów, a trzecie jest złe, bo ilość musi być dodatnia.",
  "stopnie": {
   "1": "zamowienia = [(3, 10), (12, 10), (0, 5)]\n\n",
   "2": "zamowienia = [(3, 10), (12, 10), (0, 5)]\n\n# TODO: własny rodzaj błędu BrakTowaru (pusta klasa dziedzicząca po Exception)\nclass BrakTowaru(Exception):\n    pass\n\n# TODO: wydaj(ilosc, stan): ilość <= 0 → ValueError; ilość > stan → BrakTowaru\n#   (z opisem, ilu sztuk brakuje); w innym razie zwróć nowy stan\ndef wydaj(ilosc, stan):\n    ___\n\n# TODO: dla każdego zamówienia wywołaj wydaj i obsłuż oba błędy osobno\n",
   "3": "zamowienia = [(3, 10), (12, 10), (0, 5)]\n\nclass BrakTowaru(Exception):\n    pass\n\ndef wydaj(ilosc, stan):\n    if ilosc <= 0:\n        raise ValueError(\"ilość musi być dodatnia\")\n    if ilosc > stan:\n        raise ___(f\"brakuje {ilosc - stan} szt.\")\n    return ___\n\nfor ilosc, stan in zamowienia:\n    try:\n        print(\"Zostaje:\", wydaj(ilosc, stan))\n    except BrakTowaru as e:\n        print(\"Brak towaru:\", e)\n    except ___ as e:\n        print(\"Złe zamówienie:\", e)\n",
   "4": "zamowienia = [(3, 10), (12, 10), (0, 5)]\n\n# własny błąd = klasa dziedzicząca po Exception\nclass BrakTowaru(___):\n    pass\n\ndef wydaj(ilosc, stan):\n    if ilosc <= ___:\n        raise ValueError(\"ilość musi być dodatnia\")\n    if ilosc > stan:\n        # ilu sztuk brakuje = zamówione minus stan\n        raise BrakTowaru(f\"brakuje {ilosc - ___} szt.\")\n    return stan - ilosc\n\nfor ilosc, stan in zamowienia:\n    try:\n        print(\"Zostaje:\", wydaj(ilosc, stan))\n    except ___ as e:\n        print(\"Brak towaru:\", e)\n    except ValueError as e:\n        print(\"Złe zamówienie:\", e)\n"
  }
 }
]);
