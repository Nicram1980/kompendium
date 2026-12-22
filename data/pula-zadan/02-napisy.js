// PULA ZADAŃ (tryb „Bez AI” generatora w Pracowni) — temat: Napisy (tekst).
// AUTOGENEROWANE ze specyfikacji; „Ma wyjść” = prawdziwy wydruk rozwiązania wzorcowego. Każde zadanie samodzielne.
window.PULA_ZADAN = (window.PULA_ZADAN || []).concat([
 {
  "type": "exercise",
  "id": "pz-napisy-01",
  "temat": "napisy",
  "title": "Gdańsk wpisany byle jak",
  "difficulty": "easy",
  "html": "<p>W ankiecie klient wpisał miasto jako <code>\"   gDAńSK  \"</code> — ze spacjami i dziwnymi wielkimi literami. Przez takie wpisy zestawienie pokazuje „Gdańsk” kilka razy, jako różne miasta.</p><p>Doprowadź ten wpis do porządku. Jak wygląda po czyszczeniu?</p><p><b>Dane:</b> zmienna <code>miasto</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> oczyszczona nazwa w nawiasach kwadratowych, np. <code>[…]</code> (nawiasy pokażą, czy zostały spacje) + jedno zdanie wniosku.</p>",
  "starter": "miasto = \"   gDAńSK  \"\n\n# TODO: usuń spacje z brzegów i zamień na zapis „Pierwsza wielka, reszta małe”\nczyste = ___\n\n# TODO: wypisz wynik w nawiasach kwadratowych\n",
  "solution": "miasto = \"   gDAńSK  \"\n\nczyste = miasto.strip().title()   # najpierw spacje, potem wielkość liter\nprint(f\"[{czyste}]\")\n",
  "wynik": "[Gdańsk]\n",
  "kompendium": [
   "metody-czyszczenia-i-transformacji-tekstu"
  ],
  "wykres": false,
  "sytuacja": "<p>W ankiecie klient wpisał miasto jako <code>\"   gDAńSK  \"</code> — ze spacjami i dziwnymi wielkimi literami. Przez takie wpisy zestawienie pokazuje „Gdańsk” kilka razy, jako różne miasta.</p><p>Doprowadź ten wpis do porządku. Jak wygląda po czyszczeniu?</p>",
  "dane": "zmienna <code>miasto</code> w kodzie startowym.",
  "odpowiedz": "oczyszczona nazwa w nawiasach kwadratowych, np. <code>[…]</code> (nawiasy pokażą, czy zostały spacje) + jedno zdanie wniosku.",
  "wniosek": "Po usunięciu spacji z brzegów i poprawieniu wielkości liter zostaje [Gdańsk] — tak samo jak w pozostałych wpisach, więc zliczy się razem z nimi.",
  "stopnie": {
   "1": "miasto = \"   gDAńSK  \"\n\n",
   "2": "miasto = \"   gDAńSK  \"\n\n# TODO: usuń spacje z brzegów i zamień na zapis „Pierwsza wielka, reszta małe”\nczyste = ___\n\n# TODO: wypisz wynik w nawiasach kwadratowych\n",
   "3": "miasto = \"   gDAńSK  \"\n\nczyste = miasto.___().title()\nprint(f\"[{___}]\")\n",
   "4": "miasto = \"   gDAńSK  \"\n\n# .strip() = usuń spacje z brzegów; .title() = pierwsza litera wielka\n#   ___ : metoda, która zostawia pierwszą literę wielką, a resztę małą\nczyste = miasto.strip().___()\nprint(f\"[{czyste}]\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-napisy-02",
  "temat": "napisy",
  "title": "Jak długie jest hasło na plakat?",
  "difficulty": "easy",
  "html": "<p>Projektujesz plakat z hasłem <i>„Analiza danych zaczyna się od pytania”</i>. Drukarnia pyta, ile to znaków (ze spacjami), a grafik — ile słów zmieści w jednej linii. Ty jesteś ciekaw, ile razy pada litera „a”.</p><p>Ile znaków, ile liter „a” i ile słów ma to hasło?</p><p><b>Dane:</b> zmienna <code>zdanie</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> trzy linijki z opisem (znaki, litery a, słowa) + jedno zdanie wniosku.</p>",
  "starter": "zdanie = \"Analiza danych zaczyna się od pytania\"\n\n# TODO: ile znaków ma zdanie (razem ze spacjami)?\nprint(\"Znaków:\", ___)\n\n# TODO: ile razy występuje litera \"a\"?\n\n# TODO: podziel zdanie na słowa i policz, ile ich jest\n",
  "solution": "zdanie = \"Analiza danych zaczyna się od pytania\"\n\nprint(\"Znaków:\", len(zdanie))\nprint(\"Liter a:\", zdanie.count(\"a\"))\nslowa = zdanie.split()          # dzieli po spacjach\nprint(\"Słów:\", len(slowa))\n",
  "wynik": "Znaków: 37\nLiter a: 7\nSłów: 6\n",
  "kompendium": [
   "metody-czyszczenia-i-transformacji-tekstu",
   "dzielenie-i-laczenie-split-join"
  ],
  "wykres": false,
  "sytuacja": "<p>Projektujesz plakat z hasłem <i>„Analiza danych zaczyna się od pytania”</i>. Drukarnia pyta, ile to znaków (ze spacjami), a grafik — ile słów zmieści w jednej linii. Ty jesteś ciekaw, ile razy pada litera „a”.</p><p>Ile znaków, ile liter „a” i ile słów ma to hasło?</p>",
  "dane": "zmienna <code>zdanie</code> w kodzie startowym.",
  "odpowiedz": "trzy linijki z opisem (znaki, litery a, słowa) + jedno zdanie wniosku.",
  "wniosek": "Hasło ma 37 znaków razem ze spacjami i 6 słów; litera a pada w nim 7 razy.",
  "stopnie": {
   "1": "zdanie = \"Analiza danych zaczyna się od pytania\"\n\n",
   "2": "zdanie = \"Analiza danych zaczyna się od pytania\"\n\n# TODO: ile znaków ma zdanie (razem ze spacjami)?\nprint(\"Znaków:\", ___)\n\n# TODO: ile razy występuje litera \"a\"?\n\n# TODO: podziel zdanie na słowa i policz, ile ich jest\n",
   "3": "zdanie = \"Analiza danych zaczyna się od pytania\"\n\nprint(\"Znaków:\", len(zdanie))\nprint(\"Liter a:\", zdanie.___(\"a\"))\nslowa = ___\nprint(\"Słów:\", ___)\n",
   "4": "zdanie = \"Analiza danych zaczyna się od pytania\"\n\n# len() = długość\nprint(\"Znaków:\", ___(zdanie))\n# metoda, która liczy wystąpienia (po angielsku „policz”)\nprint(\"Liter a:\", zdanie.___(\"a\"))\n# .split() bez niczego dzieli po spacjach i daje listę słów\nslowa = zdanie.___()\nprint(\"Słów:\", len(___))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-napisy-03",
  "temat": "napisy",
  "title": "Co mówi kod produktu?",
  "difficulty": "easy",
  "html": "<p>W magazynie każdy produkt ma kod w stylu <code>PL-2026-WAW-0042</code>: kraj, rok, miasto i numer. Kierownik prosi: „wyciągnij z kodu kraj, rok i numer — i powiedz, jaki numer dostanie następny produkt”.</p><p><b>Dane:</b> zmienna <code>kod</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> cztery linijki z opisem: kraj, rok, numer, następny numer + jedno zdanie wniosku.</p>",
  "starter": "kod = \"PL-2026-WAW-0042\"\n\n# TODO: kraj = pierwsze 2 znaki\nprint(\"Kraj:\", ___)\n\n# TODO: rok = 4 znaki zaraz po pierwszym myślniku\n\n# TODO: numer = 4 ostatnie znaki\n\n# TODO: następny numer = numer jako liczba + 1\n",
  "solution": "kod = \"PL-2026-WAW-0042\"\n\nprint(\"Kraj:\", kod[:2])\nprint(\"Rok:\", kod[3:7])        # indeksy 3, 4, 5, 6\nnumer = kod[-4:]               # 4 ostatnie znaki\nprint(\"Numer:\", numer)\nprint(\"Następny numer:\", int(numer) + 1)\n",
  "wynik": "Kraj: PL\nRok: 2026\nNumer: 0042\nNastępny numer: 43\n",
  "kompendium": [
   "indeksowanie-i-wycinanie-slicing"
  ],
  "wykres": false,
  "sytuacja": "<p>W magazynie każdy produkt ma kod w stylu <code>PL-2026-WAW-0042</code>: kraj, rok, miasto i numer. Kierownik prosi: „wyciągnij z kodu kraj, rok i numer — i powiedz, jaki numer dostanie następny produkt”.</p>",
  "dane": "zmienna <code>kod</code> w kodzie startowym.",
  "odpowiedz": "cztery linijki z opisem: kraj, rok, numer, następny numer + jedno zdanie wniosku.",
  "wniosek": "Produkt pochodzi z PL, z roku 2026, ma numer 0042 — następny dostanie numer 43.",
  "stopnie": {
   "1": "kod = \"PL-2026-WAW-0042\"\n\n",
   "2": "kod = \"PL-2026-WAW-0042\"\n\n# TODO: kraj = pierwsze 2 znaki\nprint(\"Kraj:\", ___)\n\n# TODO: rok = 4 znaki zaraz po pierwszym myślniku\n\n# TODO: numer = 4 ostatnie znaki\n\n# TODO: następny numer = numer jako liczba + 1\n",
   "3": "kod = \"PL-2026-WAW-0042\"\n\nprint(\"Kraj:\", kod[:2])\nprint(\"Rok:\", kod[___:___])\nnumer = kod[___:]\nprint(\"Numer:\", numer)\nprint(\"Następny numer:\", ___)\n",
   "4": "kod = \"PL-2026-WAW-0042\"\n\n# [:2] = od początku do znaku nr 2 (bez niego)\nprint(\"Kraj:\", kod[:___])\n# liczymy od 0: \"P\"=0, \"L\"=1, \"-\"=2, rok zaczyna się na 3 i kończy przed 7\nprint(\"Rok:\", kod[3:___])\n# ujemne liczby liczą od końca: -4 = 4 ostatnie znaki\nnumer = kod[___:]\nprint(\"Numer:\", numer)\n# int() zamienia tekst na liczbę — wtedy można dodać 1\nprint(\"Następny numer:\", ___(numer) + 1)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-napisy-04",
  "temat": "napisy",
  "title": "Identyfikator dla nowej pracownicy",
  "difficulty": "easy",
  "html": "<p>Do firmy przychodzi <b>Maria Kowalczyk</b>. Na identyfikatorze nazwisko ma być wielkimi literami, a na drzwiach szafki — same inicjały z kropkami.</p><p>Co wydrukujesz na identyfikatorze, a co na szafce?</p><p><b>Dane:</b> zmienna <code>osoba</code> (imię i nazwisko w jednym napisie) w kodzie startowym.</p><p><b>Odpowiedz:</b> dwie linijki: nazwisko wielkimi literami i inicjały + jedno zdanie wniosku.</p>",
  "starter": "osoba = \"Maria Kowalczyk\"\n\n# TODO: rozdziel napis na imię i nazwisko (dwie zmienne naraz)\nimie, nazwisko = ___\n\n# TODO: zbuduj inicjały: pierwsza litera imienia + \".\" + pierwsza litera nazwiska + \".\"\n\n# TODO: wypisz nazwisko wielkimi literami i inicjały\n",
  "solution": "osoba = \"Maria Kowalczyk\"\n\nimie, nazwisko = osoba.split()    # rozpakowanie dwóch części\ninicjaly = imie[0] + \".\" + nazwisko[0] + \".\"\nprint(nazwisko.upper())\nprint(inicjaly)\n",
  "wynik": "KOWALCZYK\nM.K.\n",
  "kompendium": [
   "dzielenie-i-laczenie-split-join"
  ],
  "wykres": false,
  "sytuacja": "<p>Do firmy przychodzi <b>Maria Kowalczyk</b>. Na identyfikatorze nazwisko ma być wielkimi literami, a na drzwiach szafki — same inicjały z kropkami.</p><p>Co wydrukujesz na identyfikatorze, a co na szafce?</p>",
  "dane": "zmienna <code>osoba</code> (imię i nazwisko w jednym napisie) w kodzie startowym.",
  "odpowiedz": "dwie linijki: nazwisko wielkimi literami i inicjały + jedno zdanie wniosku.",
  "wniosek": "Na identyfikatorze będzie KOWALCZYK, a na szafce M.K.",
  "stopnie": {
   "1": "osoba = \"Maria Kowalczyk\"\n\n",
   "2": "osoba = \"Maria Kowalczyk\"\n\n# TODO: rozdziel napis na imię i nazwisko (dwie zmienne naraz)\nimie, nazwisko = ___\n\n# TODO: zbuduj inicjały: pierwsza litera imienia + \".\" + pierwsza litera nazwiska + \".\"\n\n# TODO: wypisz nazwisko wielkimi literami i inicjały\n",
   "3": "osoba = \"Maria Kowalczyk\"\n\nimie, nazwisko = osoba.split()\ninicjaly = imie[___] + \".\" + ___ + \".\"\nprint(nazwisko.___())\nprint(inicjaly)\n",
   "4": "osoba = \"Maria Kowalczyk\"\n\n# .split() dzieli po spacji; dwie części trafiają do dwóch zmiennych\nimie, nazwisko = osoba.___()\n# [0] = pierwszy znak napisu\ninicjaly = imie[0] + \".\" + nazwisko[___] + \".\"\n# metoda „wielkie litery” (po angielsku upper)\nprint(nazwisko.___())\nprint(___)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-napisy-05",
  "temat": "napisy",
  "title": "Czy to skarga na uszkodzenie?",
  "difficulty": "easy",
  "html": "<p>Dział reklamacji dostaje setki opinii i chce szybko wyłapać te o uszkodzonym towarze. Pierwsza w kolejce: <i>„Dostawa szybka, ale produkt uszkodzony”</i>.</p><p>Czy ta opinia jest o uszkodzeniu (fragment „uszkodz”, bez względu na wielkość liter)? I czy zaczyna się od słowa „dostawa”?</p><p><b>Dane:</b> zmienna <code>opinia</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> dwie linijki z True/False i opisem + jedno zdanie wniosku: do którego koszyka trafia opinia.</p>",
  "starter": "opinia = \"Dostawa szybka, ale produkt uszkodzony\"\n\n# TODO: zamień opinię na małe litery (żeby „Uszkodz” i „uszkodz” liczyły się tak samo)\nmale = ___\n\n# TODO: czy w opinii jest fragment \"uszkodz\"?\n\n# TODO: czy opinia zaczyna się od \"dostawa\"?\n",
  "solution": "opinia = \"Dostawa szybka, ale produkt uszkodzony\"\n\nmale = opinia.lower()\nprint(\"Skarga na uszkodzenie:\", \"uszkodz\" in male)\nprint(\"Zaczyna się od 'dostawa':\", male.startswith(\"dostawa\"))\n",
  "wynik": "Skarga na uszkodzenie: True\nZaczyna się od 'dostawa': True\n",
  "kompendium": [
   "testowanie-zawartosci-napisu"
  ],
  "wykres": false,
  "sytuacja": "<p>Dział reklamacji dostaje setki opinii i chce szybko wyłapać te o uszkodzonym towarze. Pierwsza w kolejce: <i>„Dostawa szybka, ale produkt uszkodzony”</i>.</p><p>Czy ta opinia jest o uszkodzeniu (fragment „uszkodz”, bez względu na wielkość liter)? I czy zaczyna się od słowa „dostawa”?</p>",
  "dane": "zmienna <code>opinia</code> w kodzie startowym.",
  "odpowiedz": "dwie linijki z True/False i opisem + jedno zdanie wniosku: do którego koszyka trafia opinia.",
  "wniosek": "Opinia zawiera „uszkodz”, więc trafia do skarg na uszkodzenie — mimo że zaczyna się od pochwały dostawy.",
  "stopnie": {
   "1": "opinia = \"Dostawa szybka, ale produkt uszkodzony\"\n\n",
   "2": "opinia = \"Dostawa szybka, ale produkt uszkodzony\"\n\n# TODO: zamień opinię na małe litery (żeby „Uszkodz” i „uszkodz” liczyły się tak samo)\nmale = ___\n\n# TODO: czy w opinii jest fragment \"uszkodz\"?\n\n# TODO: czy opinia zaczyna się od \"dostawa\"?\n",
   "3": "opinia = \"Dostawa szybka, ale produkt uszkodzony\"\n\nmale = opinia.lower()\nprint(\"Skarga na uszkodzenie:\", \"uszkodz\" ___ male)\nprint(\"Zaczyna się od 'dostawa':\", male.___(\"dostawa\"))\n",
   "4": "opinia = \"Dostawa szybka, ale produkt uszkodzony\"\n\n# metoda „małe litery” (po angielsku lower)\nmale = opinia.___()\n# słowo in sprawdza, czy fragment jest w tekście\nprint(\"Skarga na uszkodzenie:\", \"___\" in male)\n# metoda „zaczyna się od” (po angielsku starts with)\nprint(\"Zaczyna się od 'dostawa':\", male.___(\"dostawa\"))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-napisy-06",
  "temat": "napisy",
  "title": "Nazwy kolumn z arkusza szefa",
  "difficulty": "medium",
  "html": "<p>Szef przysłał arkusz z kolumnami <code>\"Data Zakupu\"</code>, <code>\" Kwota Brutto \"</code> i <code>\"ID Klienta\"</code>. W pandas takie nazwy (ze spacjami i wielkimi literami) są niewygodne — łatwo o literówkę.</p><p>Jak będą wyglądały te nazwy po zamianie na małe litery z podkreślnikiem zamiast spacji?</p><p><b>Dane:</b> lista <code>nazwy</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> lista nowych nazw + jedno zdanie wniosku.</p>",
  "starter": "nazwy = [\"Data Zakupu\", \" Kwota Brutto \", \"ID Klienta\"]\n\nnowe = []\n# TODO: dla każdej nazwy z listy: usuń spacje z brzegów, zamień na małe litery,\n#   spacje w środku zamień na \"_\" — i dopisz do listy nowe\nfor n in nazwy:\n    ___\n\n# TODO: wypisz listę nowe\n",
  "solution": "nazwy = [\"Data Zakupu\", \" Kwota Brutto \", \"ID Klienta\"]\n\nnowe = []\nfor n in nazwy:\n    n = n.strip().lower().replace(\" \", \"_\")\n    nowe.append(n)\nprint(nowe)\n",
  "wynik": "['data_zakupu', 'kwota_brutto', 'id_klienta']\n",
  "kompendium": [
   "metody-czyszczenia-i-transformacji-tekstu",
   "pojecie-snake-case"
  ],
  "wykres": false,
  "sytuacja": "<p>Szef przysłał arkusz z kolumnami <code>\"Data Zakupu\"</code>, <code>\" Kwota Brutto \"</code> i <code>\"ID Klienta\"</code>. W pandas takie nazwy (ze spacjami i wielkimi literami) są niewygodne — łatwo o literówkę.</p><p>Jak będą wyglądały te nazwy po zamianie na małe litery z podkreślnikiem zamiast spacji?</p>",
  "dane": "lista <code>nazwy</code> w kodzie startowym.",
  "odpowiedz": "lista nowych nazw + jedno zdanie wniosku.",
  "wniosek": "Po czyszczeniu kolumny nazywają się data_zakupu, kwota_brutto i id_klienta — bez spacji i wielkich liter, więc łatwo je wpisać w kodzie.",
  "stopnie": {
   "1": "nazwy = [\"Data Zakupu\", \" Kwota Brutto \", \"ID Klienta\"]\n\n",
   "2": "nazwy = [\"Data Zakupu\", \" Kwota Brutto \", \"ID Klienta\"]\n\nnowe = []\n# TODO: dla każdej nazwy z listy: usuń spacje z brzegów, zamień na małe litery,\n#   spacje w środku zamień na \"_\" — i dopisz do listy nowe\nfor n in nazwy:\n    ___\n\n# TODO: wypisz listę nowe\n",
   "3": "nazwy = [\"Data Zakupu\", \" Kwota Brutto \", \"ID Klienta\"]\n\nnowe = []\nfor n in nazwy:\n    n = n.strip().___().replace(___, ___)\n    nowe.append(n)\nprint(___)\n",
   "4": "nazwy = [\"Data Zakupu\", \" Kwota Brutto \", \"ID Klienta\"]\n\nnowe = []\nfor n in nazwy:\n    # kolejność: najpierw strip (brzegi), potem lower, na końcu replace(co, na co)\n    n = n.___().lower().replace(\" \", ___)\n    # dopisz oczyszczoną nazwę na koniec listy\n    nowe.___(n)\nprint(nowe)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-napisy-07",
  "temat": "napisy",
  "title": "Zamówienie z jednej linijki pliku",
  "difficulty": "medium",
  "html": "<p>Sklep internetowy zapisuje zamówienia w pliku tekstowym, każde w jednej linijce: data, klient, liczba sztuk i cena, rozdzielone średnikami. Pierwsza linijka to <code>\"2026-03-06;Kasia;3;49.90\"</code>.</p><p>Na ile złotych jest to zamówienie?</p><p><b>Dane:</b> zmienna <code>linia</code> w kodzie startowym (kolejno: data;klient;sztuki;cena).</p><p><b>Odpowiedz:</b> jedna linijka w stylu <code>Kasia (2026-03-06): … zł</code> + jedno zdanie wniosku.</p>",
  "starter": "linia = \"2026-03-06;Kasia;3;49.90\"\n\n# TODO: rozdziel linię po średniku na cztery zmienne\ndata, klient, sztuki, cena = ___\n\n# TODO: wartość zamówienia = sztuki × cena (najpierw zamień tekst na liczby!)\n\n# TODO: wypisz w stylu „Kasia (2026-03-06): 149.70 zł”\n",
  "solution": "linia = \"2026-03-06;Kasia;3;49.90\"\n\ndata, klient, sztuki, cena = linia.split(\";\")\nwartosc = int(sztuki) * float(cena)\nprint(f\"{klient} ({data}): {wartosc:.2f} zł\")\n",
  "wynik": "Kasia (2026-03-06): 149.70 zł\n",
  "kompendium": [
   "dzielenie-i-laczenie-split-join",
   "rzutowanie-typow-casting"
  ],
  "wykres": false,
  "sytuacja": "<p>Sklep internetowy zapisuje zamówienia w pliku tekstowym, każde w jednej linijce: data, klient, liczba sztuk i cena, rozdzielone średnikami. Pierwsza linijka to <code>\"2026-03-06;Kasia;3;49.90\"</code>.</p><p>Na ile złotych jest to zamówienie?</p>",
  "dane": "zmienna <code>linia</code> w kodzie startowym (kolejno: data;klient;sztuki;cena).",
  "odpowiedz": "jedna linijka w stylu <code>Kasia (2026-03-06): … zł</code> + jedno zdanie wniosku.",
  "wniosek": "Kasia zamówiła towar za 149.70 zł (3 sztuki po 49.90 zł).",
  "stopnie": {
   "1": "linia = \"2026-03-06;Kasia;3;49.90\"\n\n",
   "2": "linia = \"2026-03-06;Kasia;3;49.90\"\n\n# TODO: rozdziel linię po średniku na cztery zmienne\ndata, klient, sztuki, cena = ___\n\n# TODO: wartość zamówienia = sztuki × cena (najpierw zamień tekst na liczby!)\n\n# TODO: wypisz w stylu „Kasia (2026-03-06): 149.70 zł”\n",
   "3": "linia = \"2026-03-06;Kasia;3;49.90\"\n\ndata, klient, sztuki, cena = linia.split(___)\nwartosc = ___(sztuki) * ___(cena)\nprint(f\"{klient} ({data}): {wartosc:.2f} zł\")\n",
   "4": "linia = \"2026-03-06;Kasia;3;49.90\"\n\n# .split(\";\") = podziel po średniku\ndata, klient, sztuki, cena = linia.split(___)\n# sztuki to liczba całkowita (int), cena ma grosze (float)\nwartosc = int(___) * float(___)\nprint(f\"{klient} ({data}): {wartosc:___} zł\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-napisy-08",
  "temat": "napisy",
  "title": "Który tydzień jest w tym pliku?",
  "difficulty": "medium",
  "html": "<p>Co tydzień dostajesz plik ze sprzedażą, np. <code>dane/2026/marzec/sprzedaz_tydzien_10.csv</code>. Zanim go wczytasz, chcesz wiedzieć: jak nazywa się sam plik, czy to na pewno CSV i którego tygodnia dotyczy.</p><p><b>Dane:</b> zmienna <code>sciezka</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> trzy linijki: nazwa pliku, rozszerzenie z True/False „czy to CSV”, numer tygodnia + jedno zdanie wniosku.</p>",
  "starter": "sciezka = \"dane/2026/marzec/sprzedaz_tydzien_10.csv\"\n\n# TODO: nazwa pliku = ostatni kawałek ścieżki po \"/\"\nplik = ___\n\n# TODO: rozdziel nazwę i rozszerzenie przy OSTATNIEJ kropce\n\n# TODO: numer tygodnia = tekst po ostatnim \"_\", jako liczba\n\n# TODO: wypisz nazwę pliku; rozszerzenie i czy ścieżka kończy się na \".csv\"; numer tygodnia\n",
  "solution": "sciezka = \"dane/2026/marzec/sprzedaz_tydzien_10.csv\"\n\nplik = sciezka.split(\"/\")[-1]            # ostatni kawałek ścieżki\nnazwa, rozszerzenie = plik.rsplit(\".\", 1)   # dzieli tylko przy OSTATNIEJ kropce\ntydzien = int(nazwa.split(\"_\")[-1])\nprint(plik)\nprint(rozszerzenie, sciezka.endswith(\".csv\"))\nprint(\"Tydzień:\", tydzien)\n",
  "wynik": "sprzedaz_tydzien_10.csv\ncsv True\nTydzień: 10\n",
  "kompendium": [
   "dzielenie-i-laczenie-split-join",
   "testowanie-zawartosci-napisu"
  ],
  "wykres": false,
  "sytuacja": "<p>Co tydzień dostajesz plik ze sprzedażą, np. <code>dane/2026/marzec/sprzedaz_tydzien_10.csv</code>. Zanim go wczytasz, chcesz wiedzieć: jak nazywa się sam plik, czy to na pewno CSV i którego tygodnia dotyczy.</p>",
  "dane": "zmienna <code>sciezka</code> w kodzie startowym.",
  "odpowiedz": "trzy linijki: nazwa pliku, rozszerzenie z True/False „czy to CSV”, numer tygodnia + jedno zdanie wniosku.",
  "wniosek": "To plik sprzedaz_tydzien_10.csv — rzeczywiście CSV (True), ze sprzedażą z tygodnia 10.",
  "stopnie": {
   "1": "sciezka = \"dane/2026/marzec/sprzedaz_tydzien_10.csv\"\n\n",
   "2": "sciezka = \"dane/2026/marzec/sprzedaz_tydzien_10.csv\"\n\n# TODO: nazwa pliku = ostatni kawałek ścieżki po \"/\"\nplik = ___\n\n# TODO: rozdziel nazwę i rozszerzenie przy OSTATNIEJ kropce\n\n# TODO: numer tygodnia = tekst po ostatnim \"_\", jako liczba\n\n# TODO: wypisz nazwę pliku; rozszerzenie i czy ścieżka kończy się na \".csv\"; numer tygodnia\n",
   "3": "sciezka = \"dane/2026/marzec/sprzedaz_tydzien_10.csv\"\n\nplik = sciezka.split(\"/\")[-1]\nnazwa, rozszerzenie = plik.rsplit(\".\", 1)\ntydzien = ___(nazwa.split(___)[-1])\nprint(plik)\nprint(rozszerzenie, sciezka.___(\".csv\"))\nprint(\"Tydzień:\", tydzien)\n",
   "4": "sciezka = \"dane/2026/marzec/sprzedaz_tydzien_10.csv\"\n\n# [-1] = ostatni element listy\nplik = sciezka.split(\"/\")[___]\n# rsplit(\".\", 1) dzieli tylko raz, od prawej — przy ostatniej kropce\nnazwa, rozszerzenie = plik.___(\".\", 1)\ntydzien = int(nazwa.split(\"_\")[___])\nprint(plik)\n# metoda „kończy się na” (po angielsku ends with)\nprint(rozszerzenie, sciezka.___(\".csv\"))\nprint(\"Tydzień:\", ___)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-napisy-09",
  "temat": "napisy",
  "title": "Tagi pod wpisem na blogu",
  "difficulty": "medium",
  "html": "<p>Piszesz wpis na bloga o analizie danych i masz listę tagów: python, pandas, sql, wykresy. Na stronie mają się pojawić po przecinku, a w mediach społecznościowych — jako hasztagi.</p><p>Jak wyglądają oba napisy i ile znaków zajmie wersja z przecinkami?</p><p><b>Dane:</b> lista <code>tagi</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> trzy linijki: tagi po przecinku, tagi jako hasztagi, długość pierwszego napisu + jedno zdanie wniosku.</p>",
  "starter": "tagi = [\"python\", \"pandas\", \"sql\", \"wykresy\"]\n\n# TODO: połącz tagi w jeden napis: przecinek i spacja między nimi\nrazem = ___\n\n# TODO: połącz je jeszcze raz, ze znakiem # przed każdym słowem (spacja między nimi)\n\n# TODO: wypisz oba napisy i długość pierwszego\n",
  "solution": "tagi = [\"python\", \"pandas\", \"sql\", \"wykresy\"]\n\nrazem = \", \".join(tagi)\nprint(razem)\nz_hasztagami = \" \".join(\"#\" + t for t in tagi)\nprint(z_hasztagami)\nprint(len(razem))\n",
  "wynik": "python, pandas, sql, wykresy\n#python #pandas #sql #wykresy\n28\n",
  "kompendium": [
   "dzielenie-i-laczenie-split-join"
  ],
  "wykres": false,
  "sytuacja": "<p>Piszesz wpis na bloga o analizie danych i masz listę tagów: python, pandas, sql, wykresy. Na stronie mają się pojawić po przecinku, a w mediach społecznościowych — jako hasztagi.</p><p>Jak wyglądają oba napisy i ile znaków zajmie wersja z przecinkami?</p>",
  "dane": "lista <code>tagi</code> w kodzie startowym.",
  "odpowiedz": "trzy linijki: tagi po przecinku, tagi jako hasztagi, długość pierwszego napisu + jedno zdanie wniosku.",
  "wniosek": "Wersja z przecinkami ma 28 znaków, a hasztagi wyglądają tak: #python #pandas #sql #wykresy.",
  "stopnie": {
   "1": "tagi = [\"python\", \"pandas\", \"sql\", \"wykresy\"]\n\n",
   "2": "tagi = [\"python\", \"pandas\", \"sql\", \"wykresy\"]\n\n# TODO: połącz tagi w jeden napis: przecinek i spacja między nimi\nrazem = ___\n\n# TODO: połącz je jeszcze raz, ze znakiem # przed każdym słowem (spacja między nimi)\n\n# TODO: wypisz oba napisy i długość pierwszego\n",
   "3": "tagi = [\"python\", \"pandas\", \"sql\", \"wykresy\"]\n\nrazem = \", \".join(tagi)\nprint(razem)\nz_hasztagami = \" \".join(___ for t in tagi)\nprint(z_hasztagami)\nprint(___)\n",
   "4": "tagi = [\"python\", \"pandas\", \"sql\", \"wykresy\"]\n\n# separator.join(lista) — metodę wywołuje się na separatorze\nrazem = ___.join(tagi)\nprint(razem)\n# \"#\" + t dla każdego tagu t, sklejone spacją\nz_hasztagami = \" \".join(\"#\" + ___ for t in tagi)\nprint(z_hasztagami)\nprint(___(razem))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-napisy-10",
  "temat": "napisy",
  "title": "Co klienci chwalą w kawiarni?",
  "difficulty": "hard",
  "html": "<p>Właścicielka kawiarni dostała opinię: <i>„Dobra kawa, dobra obsługa. Kawa trochę droga, ale dobra!”</i>. Chce wiedzieć, które słowo pada w niej najczęściej (wielkość liter i znaki interpunkcyjne bez znaczenia).</p><p>Jakie to słowo i ile razy występuje?</p><p><b>Dane:</b> zmienna <code>tekst</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> słowo i liczba wystąpień w jednej linijce + jedno zdanie wniosku dla właścicielki.</p>",
  "starter": "tekst = \"Dobra kawa, dobra obsługa. Kawa trochę droga, ale dobra!\"\n\n# TODO: małe litery, bez przecinków, kropek i wykrzykników\nczysty = tekst.lower()\nfor znak in \",.!\":\n    czysty = ___\n\n# TODO: policz każde słowo w słowniku {słowo: ile razy}\n\n# TODO: znajdź najczęstsze słowo i wypisz je z liczbą\n",
  "solution": "tekst = \"Dobra kawa, dobra obsługa. Kawa trochę droga, ale dobra!\"\n\nczysty = tekst.lower()\nfor znak in \",.!\":\n    czysty = czysty.replace(znak, \"\")\nlicznik = {}\nfor s in czysty.split():\n    licznik[s] = licznik.get(s, 0) + 1      # get(s, 0): 0, gdy słowa jeszcze nie ma\nnaj = max(licznik, key=licznik.get)\nprint(naj, licznik[naj])\n",
  "wynik": "dobra 3\n",
  "kompendium": [
   "metody-czyszczenia-i-transformacji-tekstu",
   "slowniki-dictionaries-mapowanie-klucz-wartosc"
  ],
  "wykres": false,
  "sytuacja": "<p>Właścicielka kawiarni dostała opinię: <i>„Dobra kawa, dobra obsługa. Kawa trochę droga, ale dobra!”</i>. Chce wiedzieć, które słowo pada w niej najczęściej (wielkość liter i znaki interpunkcyjne bez znaczenia).</p><p>Jakie to słowo i ile razy występuje?</p>",
  "dane": "zmienna <code>tekst</code> w kodzie startowym.",
  "odpowiedz": "słowo i liczba wystąpień w jednej linijce + jedno zdanie wniosku dla właścicielki.",
  "wniosek": "Najczęściej pada słowo „dobra” — 3 razy, więc pochwał jest sporo; sam licznik słów nie zna jednak kontekstu (w opinii jest też uwaga, że kawa jest droga).",
  "stopnie": {
   "1": "tekst = \"Dobra kawa, dobra obsługa. Kawa trochę droga, ale dobra!\"\n\n",
   "2": "tekst = \"Dobra kawa, dobra obsługa. Kawa trochę droga, ale dobra!\"\n\n# TODO: małe litery, bez przecinków, kropek i wykrzykników\nczysty = tekst.lower()\nfor znak in \",.!\":\n    czysty = ___\n\n# TODO: policz każde słowo w słowniku {słowo: ile razy}\n\n# TODO: znajdź najczęstsze słowo i wypisz je z liczbą\n",
   "3": "tekst = \"Dobra kawa, dobra obsługa. Kawa trochę droga, ale dobra!\"\n\nczysty = tekst.lower()\nfor znak in \",.!\":\n    czysty = czysty.replace(znak, \"\")\nlicznik = {}\nfor s in czysty.split():\n    licznik[s] = ___\nnaj = max(licznik, key=___)\nprint(naj, licznik[naj])\n",
   "4": "tekst = \"Dobra kawa, dobra obsługa. Kawa trochę droga, ale dobra!\"\n\nczysty = tekst.lower()\nfor znak in \",.!\":\n    # zamień znak na pusty napis = usuń go\n    czysty = czysty.replace(___, \"\")\nlicznik = {}\nfor s in czysty.split():\n    # .get(s, 0) = dotychczasowa liczba (0, gdy słowa jeszcze nie było) + 1\n    licznik[s] = licznik.get(s, ___) + 1\n# max z key=licznik.get = klucz z największą wartością\nnaj = max(licznik, key=licznik.___)\nprint(naj, licznik[___])\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-napisy-11",
  "temat": "napisy",
  "title": "Które kody pocztowe są dobre?",
  "difficulty": "hard",
  "html": "<p>Z formularza zamówień przyszło pięć kodów pocztowych. Kurier odrzuca przesyłki z błędnym kodem, więc chcesz je sprawdzić przed wysyłką. Dobry kod ma postać <b>XX-XXX</b>: dwie cyfry, myślnik i trzy cyfry (spacje na brzegach można usunąć).</p><p>Które kody są poprawne i ile ich jest?</p><p><b>Dane:</b> lista <code>kody</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> każdy kod (po usunięciu spacji) z napisem OK albo błąd, na końcu liczba poprawnych + jedno zdanie wniosku.</p>",
  "starter": "kody = [\"80-180\", \"8018O\", \"00-950\", \"12-34\", \" 31-155 \"]\n\npoprawne = 0\nfor k in kody:\n    k = k.strip()\n    # TODO: kod jest dobry, gdy: 6 znaków, na pozycji 2 jest \"-\", reszta to cyfry\n    ok = ___\n    # TODO: wypisz kod i OK albo błąd; policz poprawne\n\n# TODO: wypisz liczbę poprawnych\n",
  "solution": "kody = [\"80-180\", \"8018O\", \"00-950\", \"12-34\", \" 31-155 \"]\n\npoprawne = 0\nfor k in kody:\n    k = k.strip()\n    ok = len(k) == 6 and k[2] == \"-\" and (k[:2] + k[3:]).isdigit()\n    print(k, \"OK\" if ok else \"błąd\")\n    if ok:\n        poprawne += 1\nprint(\"Poprawnych:\", poprawne)\n",
  "wynik": "80-180 OK\n8018O błąd\n00-950 OK\n12-34 błąd\n31-155 OK\nPoprawnych: 3\n",
  "kompendium": [
   "testowanie-zawartosci-napisu",
   "indeksowanie-i-wycinanie-slicing"
  ],
  "wykres": false,
  "sytuacja": "<p>Z formularza zamówień przyszło pięć kodów pocztowych. Kurier odrzuca przesyłki z błędnym kodem, więc chcesz je sprawdzić przed wysyłką. Dobry kod ma postać <b>XX-XXX</b>: dwie cyfry, myślnik i trzy cyfry (spacje na brzegach można usunąć).</p><p>Które kody są poprawne i ile ich jest?</p>",
  "dane": "lista <code>kody</code> w kodzie startowym.",
  "odpowiedz": "każdy kod (po usunięciu spacji) z napisem OK albo błąd, na końcu liczba poprawnych + jedno zdanie wniosku.",
  "wniosek": "Poprawne są 3 kody z pięciu; „8018O” ma literę O zamiast zera i brak myślnika, a „12-34” jest za krótki — te zamówienia trzeba poprawić przed wysyłką.",
  "stopnie": {
   "1": "kody = [\"80-180\", \"8018O\", \"00-950\", \"12-34\", \" 31-155 \"]\n\n",
   "2": "kody = [\"80-180\", \"8018O\", \"00-950\", \"12-34\", \" 31-155 \"]\n\npoprawne = 0\nfor k in kody:\n    k = k.strip()\n    # TODO: kod jest dobry, gdy: 6 znaków, na pozycji 2 jest \"-\", reszta to cyfry\n    ok = ___\n    # TODO: wypisz kod i OK albo błąd; policz poprawne\n\n# TODO: wypisz liczbę poprawnych\n",
   "3": "kody = [\"80-180\", \"8018O\", \"00-950\", \"12-34\", \" 31-155 \"]\n\npoprawne = 0\nfor k in kody:\n    k = k.strip()\n    ok = len(k) == 6 and k[2] == \"-\" and (k[:2] + k[3:]).___()\n    print(k, \"OK\" if ok else ___)\n    if ok:\n        poprawne ___ 1\nprint(\"Poprawnych:\", poprawne)\n",
   "4": "kody = [\"80-180\", \"8018O\", \"00-950\", \"12-34\", \" 31-155 \"]\n\npoprawne = 0\nfor k in kody:\n    k = k.strip()\n    # długość 6, myślnik na pozycji 2, a części przed i po myślniku to same cyfry\n    #   ___ : metoda „czy to same cyfry” (po angielsku is digit)\n    ok = len(k) == ___ and k[2] == \"-\" and (k[:2] + k[3:]).___()\n    print(k, \"OK\" if ok else \"błąd\")\n    if ok:\n        # += 1 = zwiększ licznik o jeden\n        poprawne ___ 1\nprint(\"Poprawnych:\", ___)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-napisy-12",
  "temat": "napisy",
  "title": "Wynik treningu z pliku logu",
  "difficulty": "hard",
  "html": "<p>Program trenujący model zapisuje postęp w pliku logu. Ostatnia linijka to <code>\"epoka=12 | strata=0.4381 | dokladnosc=0.912\"</code>. Kolega chce te liczby na wykresie, więc musisz je wyjąć z tekstu.</p><p>Jakie liczby siedzą w tej linijce i jaka jest dokładność w procentach?</p><p><b>Dane:</b> zmienna <code>log</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> słownik <code>{nazwa: liczba}</code> i dokładność w procentach z 1 miejscem po przecinku + jedno zdanie wniosku.</p>",
  "starter": "log = \"epoka=12 | strata=0.4381 | dokladnosc=0.912\"\n\nwyniki = {}\n# TODO: podziel linię po \"|\"; każdy kawałek oczyść ze spacji i podziel po \"=\"\n#   na nazwę i wartość; wartość zapisz w słowniku jako liczbę (float)\nfor kawalek in log.split(\"|\"):\n    ___\n\n# TODO: wypisz słownik i dokładność w procentach (1 miejsce po przecinku)\n",
  "solution": "log = \"epoka=12 | strata=0.4381 | dokladnosc=0.912\"\n\nwyniki = {}\nfor kawalek in log.split(\"|\"):\n    nazwa, wartosc = kawalek.strip().split(\"=\")\n    wyniki[nazwa] = float(wartosc)\nprint(wyniki)\nprint(f\"Dokładność: {wyniki['dokladnosc'] * 100:.1f}%\")\n",
  "wynik": "{'epoka': 12.0, 'strata': 0.4381, 'dokladnosc': 0.912}\nDokładność: 91.2%\n",
  "kompendium": [
   "dzielenie-i-laczenie-split-join",
   "rzutowanie-typow-casting"
  ],
  "wykres": false,
  "sytuacja": "<p>Program trenujący model zapisuje postęp w pliku logu. Ostatnia linijka to <code>\"epoka=12 | strata=0.4381 | dokladnosc=0.912\"</code>. Kolega chce te liczby na wykresie, więc musisz je wyjąć z tekstu.</p><p>Jakie liczby siedzą w tej linijce i jaka jest dokładność w procentach?</p>",
  "dane": "zmienna <code>log</code> w kodzie startowym.",
  "odpowiedz": "słownik <code>{nazwa: liczba}</code> i dokładność w procentach z 1 miejscem po przecinku + jedno zdanie wniosku.",
  "wniosek": "Po 12 epokach strata wynosi 0.4381, a dokładność 91.2%.",
  "stopnie": {
   "1": "log = \"epoka=12 | strata=0.4381 | dokladnosc=0.912\"\n\n",
   "2": "log = \"epoka=12 | strata=0.4381 | dokladnosc=0.912\"\n\nwyniki = {}\n# TODO: podziel linię po \"|\"; każdy kawałek oczyść ze spacji i podziel po \"=\"\n#   na nazwę i wartość; wartość zapisz w słowniku jako liczbę (float)\nfor kawalek in log.split(\"|\"):\n    ___\n\n# TODO: wypisz słownik i dokładność w procentach (1 miejsce po przecinku)\n",
   "3": "log = \"epoka=12 | strata=0.4381 | dokladnosc=0.912\"\n\nwyniki = {}\nfor kawalek in log.split(\"|\"):\n    nazwa, wartosc = kawalek.strip().split(___)\n    wyniki[nazwa] = ___\nprint(wyniki)\nprint(f\"Dokładność: {wyniki['dokladnosc'] * ___:.1f}%\")\n",
   "4": "log = \"epoka=12 | strata=0.4381 | dokladnosc=0.912\"\n\nwyniki = {}\nfor kawalek in log.split(\"|\"):\n    # strip = bez spacji z brzegów, split(\"=\") = nazwa i wartość\n    nazwa, wartosc = kawalek.___().split(\"=\")\n    # float() zamienia tekst na liczbę z przecinkiem\n    wyniki[nazwa] = ___(wartosc)\nprint(wyniki)\n# ułamek razy 100 = procent\nprint(f\"Dokładność: {wyniki['___'] * 100:.1f}%\")\n"
  }
 }
]);
