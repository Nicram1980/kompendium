// PULA ZADAŃ (tryb „Bez AI” generatora w Pracowni) — temat: Listy i wycinanie (slicing).
// AUTOGENEROWANE ze specyfikacji; „Ma wyjść” = prawdziwy wydruk rozwiązania wzorcowego. Każde zadanie samodzielne.
window.PULA_ZADAN = (window.PULA_ZADAN || []).concat([
 {
  "type": "exercise",
  "id": "pz-listy-01",
  "temat": "listy",
  "title": "Pogoda w poniedziałek, środę i niedzielę",
  "difficulty": "easy",
  "html": "<p>Masz temperatury z całego tygodnia, od poniedziałku do niedzieli. Mama pyta: „jaka była pogoda w poniedziałek, w środę i w niedzielę?”.</p><p>Odczytaj te trzy dni z listy.</p><p><b>Dane:</b> lista <code>temp</code> w kodzie startowym — temperatury (°C) z 7 dni, od poniedziałku do niedzieli.</p><p><b>Odpowiedz:</b> trzy linijki z nazwą dnia i temperaturą + jedno zdanie wniosku.</p>",
  "starter": "temp = [3, 5, 9, 12, 15, 14, 8]\n\n# TODO: poniedziałek = pierwszy element listy (liczymy od 0!)\nprint(\"Poniedziałek:\", ___)\n\n# TODO: środa = trzeci element\n\n# TODO: niedziela = ostatni element (liczba ujemna liczy od końca)\n",
  "solution": "temp = [3, 5, 9, 12, 15, 14, 8]\n\nprint(\"Poniedziałek:\", temp[0])\nprint(\"Środa:\", temp[2])      # trzeci element = indeks 2\nprint(\"Niedziela:\", temp[-1]) # -1 = ostatni\n",
  "wynik": "Poniedziałek: 3\nŚroda: 9\nNiedziela: 8\n",
  "kompendium": [
   "indeksowanie-i-wycinanie-slicing"
  ],
  "wykres": false,
  "sytuacja": "<p>Masz temperatury z całego tygodnia, od poniedziałku do niedzieli. Mama pyta: „jaka była pogoda w poniedziałek, w środę i w niedzielę?”.</p><p>Odczytaj te trzy dni z listy.</p>",
  "dane": "lista <code>temp</code> w kodzie startowym — temperatury (°C) z 7 dni, od poniedziałku do niedzieli.",
  "odpowiedz": "trzy linijki z nazwą dnia i temperaturą + jedno zdanie wniosku.",
  "wniosek": "W poniedziałek było 3°C, w środę 9°C, a w niedzielę 8°C — środek tygodnia był cieplejszy niż jego początek.",
  "stopnie": {
   "1": "temp = [3, 5, 9, 12, 15, 14, 8]\n\n",
   "2": "temp = [3, 5, 9, 12, 15, 14, 8]\n\n# TODO: poniedziałek = pierwszy element listy (liczymy od 0!)\nprint(\"Poniedziałek:\", ___)\n\n# TODO: środa = trzeci element\n\n# TODO: niedziela = ostatni element (liczba ujemna liczy od końca)\n",
   "3": "temp = [3, 5, 9, 12, 15, 14, 8]\n\nprint(\"Poniedziałek:\", temp[0])\nprint(\"Środa:\", temp[___])\nprint(\"Niedziela:\", ___)\n",
   "4": "temp = [3, 5, 9, 12, 15, 14, 8]\n\n# pozycje: pon=0, wt=1, śr=2 …\nprint(\"Poniedziałek:\", temp[___])\nprint(\"Środa:\", temp[___])\n# -1 = ostatni element\nprint(\"Niedziela:\", temp[___])\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-listy-02",
  "temat": "listy",
  "title": "Tydzień pracy kontra weekend",
  "difficulty": "easy",
  "html": "<p>Planujesz grilla i patrzysz na temperatury z zeszłego tygodnia. Chcesz zobaczyć osobno: pierwsze 3 dni, cały tydzień pracy (pon–pt) i weekend.</p><p>Czy w weekend było cieplej niż na początku tygodnia?</p><p><b>Dane:</b> lista <code>temp</code> w kodzie startowym — temperatury (°C) z 7 dni, od poniedziałku do niedzieli.</p><p><b>Odpowiedz:</b> trzy linijki z fragmentami listy: pierwsze 3 dni, weekend, dni robocze + jedno zdanie wniosku.</p>",
  "starter": "temp = [3, 5, 9, 12, 15, 14, 8]\n\n# TODO: pierwsze 3 dni (fragment listy od początku)\nprint(\"Pierwsze 3 dni:\", ___)\n\n# TODO: weekend = ostatnie 2 dni\n\n# TODO: dni robocze = pierwsze 5 dni\n",
  "solution": "temp = [3, 5, 9, 12, 15, 14, 8]\n\nprint(\"Pierwsze 3 dni:\", temp[:3])\nprint(\"Weekend:\", temp[-2:])\nprint(\"Dni robocze:\", temp[:5])\n",
  "wynik": "Pierwsze 3 dni: [3, 5, 9]\nWeekend: [14, 8]\nDni robocze: [3, 5, 9, 12, 15]\n",
  "kompendium": [
   "indeksowanie-i-wycinanie-slicing"
  ],
  "wykres": false,
  "sytuacja": "<p>Planujesz grilla i patrzysz na temperatury z zeszłego tygodnia. Chcesz zobaczyć osobno: pierwsze 3 dni, cały tydzień pracy (pon–pt) i weekend.</p><p>Czy w weekend było cieplej niż na początku tygodnia?</p>",
  "dane": "lista <code>temp</code> w kodzie startowym — temperatury (°C) z 7 dni, od poniedziałku do niedzieli.",
  "odpowiedz": "trzy linijki z fragmentami listy: pierwsze 3 dni, weekend, dni robocze + jedno zdanie wniosku.",
  "wniosek": "Weekend (14 i 8°C) był wyraźnie cieplejszy niż pierwsze 3 dni (3, 5 i 9°C).",
  "stopnie": {
   "1": "temp = [3, 5, 9, 12, 15, 14, 8]\n\n",
   "2": "temp = [3, 5, 9, 12, 15, 14, 8]\n\n# TODO: pierwsze 3 dni (fragment listy od początku)\nprint(\"Pierwsze 3 dni:\", ___)\n\n# TODO: weekend = ostatnie 2 dni\n\n# TODO: dni robocze = pierwsze 5 dni\n",
   "3": "temp = [3, 5, 9, 12, 15, 14, 8]\n\nprint(\"Pierwsze 3 dni:\", temp[:3])\nprint(\"Weekend:\", temp[___:])\nprint(\"Dni robocze:\", temp[:___])\n",
   "4": "temp = [3, 5, 9, 12, 15, 14, 8]\n\n# [:3] = od początku do pozycji 3 (bez niej) → pozycje 0, 1, 2\nprint(\"Pierwsze 3 dni:\", temp[:___])\n# [-2:] = od drugiego od końca do końca\nprint(\"Weekend:\", temp[___:])\nprint(\"Dni robocze:\", temp[___])\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-listy-03",
  "temat": "listy",
  "title": "Co drugi dzień i tydzień od tyłu",
  "difficulty": "easy",
  "html": "<p>Stacja pogodowa ma awarię i od przyszłego tygodnia będzie mierzyć co drugi dzień. Chcesz sprawdzić na danych z tego tygodnia, jak by to wyglądało: pomiary z dni nieparzystych (pon, śr, pt, nd) i parzystych (wt, czw, sob). Na koniec pokaż tydzień od niedzieli do poniedziałku.</p><p>Czy z samych dni nieparzystych też widać, kiedy było najcieplej?</p><p><b>Dane:</b> lista <code>temp</code> w kodzie startowym — temperatury (°C) z 7 dni, od poniedziałku do niedzieli.</p><p><b>Odpowiedz:</b> trzy listy: co drugi od pierwszego, co drugi od drugiego, cały tydzień od końca + jedno zdanie wniosku.</p>",
  "starter": "temp = [3, 5, 9, 12, 15, 14, 8]\n\n# TODO: co drugi pomiar, zaczynając od pierwszego\nprint(___)\n\n# TODO: co drugi pomiar, zaczynając od drugiego\n\n# TODO: cały tydzień od końca\n",
  "solution": "temp = [3, 5, 9, 12, 15, 14, 8]\n\nprint(temp[::2])    # indeksy 0, 2, 4, 6\nprint(temp[1::2])   # indeksy 1, 3, 5\nprint(temp[::-1])   # od końca\n",
  "wynik": "[3, 9, 15, 8]\n[5, 12, 14]\n[8, 14, 15, 12, 9, 5, 3]\n",
  "kompendium": [
   "indeksowanie-i-wycinanie-slicing"
  ],
  "wykres": false,
  "sytuacja": "<p>Stacja pogodowa ma awarię i od przyszłego tygodnia będzie mierzyć co drugi dzień. Chcesz sprawdzić na danych z tego tygodnia, jak by to wyglądało: pomiary z dni nieparzystych (pon, śr, pt, nd) i parzystych (wt, czw, sob). Na koniec pokaż tydzień od niedzieli do poniedziałku.</p><p>Czy z samych dni nieparzystych też widać, kiedy było najcieplej?</p>",
  "dane": "lista <code>temp</code> w kodzie startowym — temperatury (°C) z 7 dni, od poniedziałku do niedzieli.",
  "odpowiedz": "trzy listy: co drugi od pierwszego, co drugi od drugiego, cały tydzień od końca + jedno zdanie wniosku.",
  "wniosek": "Same dni nieparzyste [3, 9, 15, 8] też pokazują szczyt w piątek (15°C), więc pomiar co drugi dzień wystarczy, żeby zobaczyć ogólny trend.",
  "stopnie": {
   "1": "temp = [3, 5, 9, 12, 15, 14, 8]\n\n",
   "2": "temp = [3, 5, 9, 12, 15, 14, 8]\n\n# TODO: co drugi pomiar, zaczynając od pierwszego\nprint(___)\n\n# TODO: co drugi pomiar, zaczynając od drugiego\n\n# TODO: cały tydzień od końca\n",
   "3": "temp = [3, 5, 9, 12, 15, 14, 8]\n\nprint(temp[::2])\nprint(temp[___::2])\nprint(temp[___])\n",
   "4": "temp = [3, 5, 9, 12, 15, 14, 8]\n\n# [start:stop:krok] — krok 2 = co drugi\nprint(temp[::___])\n# start 1 = zacznij od drugiego elementu\nprint(temp[___::2])\n# krok -1 = idź od końca\nprint(temp[::___])\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-listy-04",
  "temat": "listy",
  "title": "Pomiary dopisywane na bieżąco",
  "difficulty": "easy",
  "html": "<p>Zbierasz pomiary temperatury w szklarni. Rano lista jest pusta, w ciągu dnia przychodzą kolejno <b>21</b>, <b>19</b> i <b>24</b>°C. Wieczorem okazuje się, że zapomniałeś o porannym pomiarze <b>18</b>°C — ma trafić na sam początek listy.</p><p>Jak wygląda lista na koniec dnia i ile ma pomiarów?</p><p><b>Dane:</b> brak — zaczynasz od pustej listy <code>pomiary = []</code>.</p><p><b>Odpowiedz:</b> lista pomiarów i ich liczba w jednej linijce + jedno zdanie wniosku.</p>",
  "starter": "pomiary = []\n# TODO: dopisz na koniec listy kolejno 21, 19 i 24\npomiary.___\n\n# TODO: wstaw 18 na sam początek listy\n\n# TODO: wypisz listę i jej długość\n",
  "solution": "pomiary = []\npomiary.append(21)\npomiary.append(19)\npomiary.append(24)\npomiary.insert(0, 18)    # na pozycję 0, reszta przesuwa się w prawo\nprint(pomiary, len(pomiary))\n",
  "wynik": "[18, 21, 19, 24] 4\n",
  "kompendium": [
   "dodawanie-danych-do-listy"
  ],
  "wykres": false,
  "sytuacja": "<p>Zbierasz pomiary temperatury w szklarni. Rano lista jest pusta, w ciągu dnia przychodzą kolejno <b>21</b>, <b>19</b> i <b>24</b>°C. Wieczorem okazuje się, że zapomniałeś o porannym pomiarze <b>18</b>°C — ma trafić na sam początek listy.</p><p>Jak wygląda lista na koniec dnia i ile ma pomiarów?</p>",
  "dane": "brak — zaczynasz od pustej listy <code>pomiary = []</code>.",
  "odpowiedz": "lista pomiarów i ich liczba w jednej linijce + jedno zdanie wniosku.",
  "wniosek": "Na koniec dnia lista to [18, 21, 19, 24] — 4 pomiary, ten poranny jest pierwszy.",
  "stopnie": {
   "1": "",
   "2": "pomiary = []\n# TODO: dopisz na koniec listy kolejno 21, 19 i 24\npomiary.___\n\n# TODO: wstaw 18 na sam początek listy\n\n# TODO: wypisz listę i jej długość\n",
   "3": "pomiary = []\npomiary.append(21)\npomiary.append(___)\npomiary.append(___)\npomiary.insert(___, ___)\nprint(pomiary, len(pomiary))\n",
   "4": "pomiary = []\n# .append(x) = dopisz x na koniec\npomiary.append(21)\npomiary.___(19)\npomiary.append(___)\n# .insert(pozycja, wartość) — pozycja 0 = początek\npomiary.insert(___, 18)\nprint(pomiary, ___(pomiary))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-listy-05",
  "temat": "listy",
  "title": "Ile wydałem w tym tygodniu?",
  "difficulty": "easy",
  "html": "<p>Zapisujesz wydatki z ostatnich 6 dni: <b>42, 18, 75, 30, 12 i 63 zł</b>. Chcesz wiedzieć, ile wydałeś razem, ile średnio dziennie oraz jaki był najmniejszy i największy wydatek.</p><p>Czy średnio zmieściłeś się w budżecie <b>50 zł</b> dziennie?</p><p><b>Dane:</b> lista <code>wydatki</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> suma, średnia (2 miejsca po przecinku), minimum i maksimum + jedno zdanie wniosku.</p>",
  "starter": "wydatki = [42, 18, 75, 30, 12, 63]\n\n# TODO: suma wydatków\nsuma = ___\n\n# TODO: średnia = suma podzielona przez liczbę dni\n\n# TODO: wypisz sumę, średnią (2 miejsca po przecinku), najmniejszy i największy wydatek\n",
  "solution": "wydatki = [42, 18, 75, 30, 12, 63]\n\nsuma = sum(wydatki)\nsrednia = suma / len(wydatki)\nprint(\"Suma:\", suma)\nprint(f\"Średnia: {srednia:.2f}\")\nprint(\"Min:\", min(wydatki), \"Max:\", max(wydatki))\n",
  "wynik": "Suma: 240\nŚrednia: 40.00\nMin: 12 Max: 75\n",
  "kompendium": [
   "lex-py-wbudowane"
  ],
  "wykres": false,
  "sytuacja": "<p>Zapisujesz wydatki z ostatnich 6 dni: <b>42, 18, 75, 30, 12 i 63 zł</b>. Chcesz wiedzieć, ile wydałeś razem, ile średnio dziennie oraz jaki był najmniejszy i największy wydatek.</p><p>Czy średnio zmieściłeś się w budżecie <b>50 zł</b> dziennie?</p>",
  "dane": "lista <code>wydatki</code> w kodzie startowym.",
  "odpowiedz": "suma, średnia (2 miejsca po przecinku), minimum i maksimum + jedno zdanie wniosku.",
  "wniosek": "Wydałem razem 240 zł, średnio 40.00 zł dziennie — mieszczę się w budżecie 50 zł, choć jednego dnia poszło aż 75 zł.",
  "stopnie": {
   "1": "wydatki = [42, 18, 75, 30, 12, 63]\n\n",
   "2": "wydatki = [42, 18, 75, 30, 12, 63]\n\n# TODO: suma wydatków\nsuma = ___\n\n# TODO: średnia = suma podzielona przez liczbę dni\n\n# TODO: wypisz sumę, średnią (2 miejsca po przecinku), najmniejszy i największy wydatek\n",
   "3": "wydatki = [42, 18, 75, 30, 12, 63]\n\nsuma = sum(wydatki)\nsrednia = suma / ___\nprint(\"Suma:\", suma)\nprint(f\"Średnia: {srednia:.2f}\")\nprint(\"Min:\", ___, \"Max:\", ___)\n",
   "4": "wydatki = [42, 18, 75, 30, 12, 63]\n\n# sum() dodaje wszystkie liczby z listy\nsuma = ___(wydatki)\n# len() = ile jest elementów (dni)\nsrednia = suma / ___(wydatki)\nprint(\"Suma:\", suma)\nprint(f\"Średnia: {srednia:___}\")\n# min() i max() = najmniejszy i największy element\nprint(\"Min:\", ___(wydatki), \"Max:\", ___(wydatki))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-listy-06",
  "temat": "listy",
  "title": "Mleko na liście zakupów",
  "difficulty": "easy",
  "html": "<p>Na liście zakupów masz: chleb, mleko, jajka, masło i… znowu mleko. Okazuje się, że mleko jest jeszcze w lodówce, więc jedno skreślasz. Potem przypominasz sobie, że ostatnią pozycję już kupił współlokator — też ją zdejmujesz.</p><p>Co zdjąłeś jako ostatnie i co zostało do kupienia?</p><p><b>Dane:</b> lista <code>zakupy</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> usunięty element i lista, która została + jedno zdanie wniosku.</p>",
  "starter": "zakupy = [\"chleb\", \"mleko\", \"jajka\", \"masło\", \"mleko\"]\n\n# TODO: skreśl pierwsze \"mleko\" (usuń po wartości)\nzakupy.___\n\n# TODO: zdejmij ostatnią pozycję i zapamiętaj ją w zmiennej usuniety\n\n# TODO: wypisz, co usunięto, i listę, która została\n",
  "solution": "zakupy = [\"chleb\", \"mleko\", \"jajka\", \"masło\", \"mleko\"]\n\nzakupy.remove(\"mleko\")     # usuwa tylko pierwsze \"mleko\"\nusuniety = zakupy.pop()    # zdejmuje ostatni element i go zwraca\nprint(\"Usunięto:\", usuniety)\nprint(zakupy)\n",
  "wynik": "Usunięto: mleko\n['chleb', 'jajka', 'masło']\n",
  "kompendium": [
   "usuwanie-danych-z-listy"
  ],
  "wykres": false,
  "sytuacja": "<p>Na liście zakupów masz: chleb, mleko, jajka, masło i… znowu mleko. Okazuje się, że mleko jest jeszcze w lodówce, więc jedno skreślasz. Potem przypominasz sobie, że ostatnią pozycję już kupił współlokator — też ją zdejmujesz.</p><p>Co zdjąłeś jako ostatnie i co zostało do kupienia?</p>",
  "dane": "lista <code>zakupy</code> w kodzie startowym.",
  "odpowiedz": "usunięty element i lista, która została + jedno zdanie wniosku.",
  "wniosek": "Na końcu zdjąłem drugie „mleko”, więc mleka nie kupuję wcale — zostały chleb, jajka i masło.",
  "stopnie": {
   "1": "zakupy = [\"chleb\", \"mleko\", \"jajka\", \"masło\", \"mleko\"]\n\n",
   "2": "zakupy = [\"chleb\", \"mleko\", \"jajka\", \"masło\", \"mleko\"]\n\n# TODO: skreśl pierwsze \"mleko\" (usuń po wartości)\nzakupy.___\n\n# TODO: zdejmij ostatnią pozycję i zapamiętaj ją w zmiennej usuniety\n\n# TODO: wypisz, co usunięto, i listę, która została\n",
   "3": "zakupy = [\"chleb\", \"mleko\", \"jajka\", \"masło\", \"mleko\"]\n\nzakupy.remove(\"mleko\")\nusuniety = zakupy.___()\nprint(\"Usunięto:\", ___)\nprint(zakupy)\n",
   "4": "zakupy = [\"chleb\", \"mleko\", \"jajka\", \"masło\", \"mleko\"]\n\n# .remove(x) usuwa PIERWSZE wystąpienie x\nzakupy.___(\"mleko\")\n# .pop() zdejmuje ostatni element i go oddaje\nusuniety = zakupy.___()\nprint(\"Usunięto:\", usuniety)\nprint(___)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-listy-07",
  "temat": "listy",
  "title": "Podium turnieju",
  "difficulty": "easy",
  "html": "<p>Organizujesz turniej gier planszowych. Siedmiu graczy zdobyło: <b>56, 91, 73, 88, 64, 99 i 70</b> punktów. Trzeba ogłosić podium, ale lista wyników ma zostać w kolejności zapisu — sędzia jeszcze ją sprawdza.</p><p>Jakie wyniki stanęły na podium? I czy oryginalna lista się nie zmieniła?</p><p><b>Dane:</b> lista <code>punkty</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> top 3 i oryginalna lista + jedno zdanie wniosku.</p>",
  "starter": "punkty = [56, 91, 73, 88, 64, 99, 70]\n\n# TODO: nowa lista posortowana od największego (oryginał ma się nie zmienić!)\nposortowane = ___\n\n# TODO: top 3 = pierwsze 3 elementy posortowanej listy\n\n# TODO: wypisz top 3 i oryginalną listę\n",
  "solution": "punkty = [56, 91, 73, 88, 64, 99, 70]\n\nposortowane = sorted(punkty, reverse=True)\ntop3 = posortowane[:3]\nprint(\"Top 3:\", top3)\nprint(\"Oryginał:\", punkty)\n",
  "wynik": "Top 3: [99, 91, 88]\nOryginał: [56, 91, 73, 88, 64, 99, 70]\n",
  "kompendium": [
   "porzadkowanie-i-wyszukiwanie-w-liscie",
   "indeksowanie-i-wycinanie-slicing"
  ],
  "wykres": false,
  "sytuacja": "<p>Organizujesz turniej gier planszowych. Siedmiu graczy zdobyło: <b>56, 91, 73, 88, 64, 99 i 70</b> punktów. Trzeba ogłosić podium, ale lista wyników ma zostać w kolejności zapisu — sędzia jeszcze ją sprawdza.</p><p>Jakie wyniki stanęły na podium? I czy oryginalna lista się nie zmieniła?</p>",
  "dane": "lista <code>punkty</code> w kodzie startowym.",
  "odpowiedz": "top 3 i oryginalna lista + jedno zdanie wniosku.",
  "wniosek": "Na podium są wyniki 99, 91 i 88 punktów, a lista dla sędziego została w pierwotnej kolejności.",
  "stopnie": {
   "1": "punkty = [56, 91, 73, 88, 64, 99, 70]\n\n",
   "2": "punkty = [56, 91, 73, 88, 64, 99, 70]\n\n# TODO: nowa lista posortowana od największego (oryginał ma się nie zmienić!)\nposortowane = ___\n\n# TODO: top 3 = pierwsze 3 elementy posortowanej listy\n\n# TODO: wypisz top 3 i oryginalną listę\n",
   "3": "punkty = [56, 91, 73, 88, 64, 99, 70]\n\nposortowane = sorted(punkty, reverse=___)\ntop3 = posortowane[___]\nprint(\"Top 3:\", top3)\nprint(\"Oryginał:\", ___)\n",
   "4": "punkty = [56, 91, 73, 88, 64, 99, 70]\n\n# sorted() daje NOWĄ listę; reverse=True = od największego\nposortowane = ___(punkty, reverse=True)\n# [:3] = pierwsze trzy\ntop3 = posortowane[:___]\nprint(\"Top 3:\", ___)\nprint(\"Oryginał:\", punkty)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-listy-08",
  "temat": "listy",
  "title": "Najlepszy miesiąc sprzedaży",
  "difficulty": "medium",
  "html": "<p>Szef patrzy na sprzedaż z pierwszego półrocza i pyta: „który miesiąc był najlepszy i ile wtedy sprzedaliśmy?”. Masz dwie listy: sprzedaż w sztukach i skróty nazw miesięcy, w tej samej kolejności.</p><p><b>Dane:</b> listy <code>sprzedaz</code> (sztuki) i <code>miesiace</code> (sty … cze) w kodzie startowym.</p><p><b>Odpowiedz:</b> jedna linijka w stylu <code>Najlepszy miesiąc: … (… szt.)</code> + jedno zdanie wniosku dla szefa.</p>",
  "starter": "sprzedaz = [120, 135, 128, 160, 155, 149]\nmiesiace = [\"sty\", \"lut\", \"mar\", \"kwi\", \"maj\", \"cze\"]\n\n# TODO: największa sprzedaż\nnaj = ___\n\n# TODO: na której pozycji listy stoi ta największa sprzedaż?\n\n# TODO: odczytaj miesiąc z tej samej pozycji i wypisz wynik\n",
  "solution": "sprzedaz = [120, 135, 128, 160, 155, 149]\nmiesiace = [\"sty\", \"lut\", \"mar\", \"kwi\", \"maj\", \"cze\"]\n\nnaj = max(sprzedaz)\npoz = sprzedaz.index(naj)          # na którym miejscu stoi maksimum\nprint(f\"Najlepszy miesiąc: {miesiace[poz]} ({naj} szt.)\")\n",
  "wynik": "Najlepszy miesiąc: kwi (160 szt.)\n",
  "kompendium": [
   "porzadkowanie-i-wyszukiwanie-w-liscie"
  ],
  "wykres": false,
  "sytuacja": "<p>Szef patrzy na sprzedaż z pierwszego półrocza i pyta: „który miesiąc był najlepszy i ile wtedy sprzedaliśmy?”. Masz dwie listy: sprzedaż w sztukach i skróty nazw miesięcy, w tej samej kolejności.</p>",
  "dane": "listy <code>sprzedaz</code> (sztuki) i <code>miesiace</code> (sty … cze) w kodzie startowym.",
  "odpowiedz": "jedna linijka w stylu <code>Najlepszy miesiąc: … (… szt.)</code> + jedno zdanie wniosku dla szefa.",
  "wniosek": "Najlepszy był kwiecień — 160 sztuk; po nim sprzedaż lekko spadła.",
  "stopnie": {
   "1": "sprzedaz = [120, 135, 128, 160, 155, 149]\nmiesiace = [\"sty\", \"lut\", \"mar\", \"kwi\", \"maj\", \"cze\"]\n\n",
   "2": "sprzedaz = [120, 135, 128, 160, 155, 149]\nmiesiace = [\"sty\", \"lut\", \"mar\", \"kwi\", \"maj\", \"cze\"]\n\n# TODO: największa sprzedaż\nnaj = ___\n\n# TODO: na której pozycji listy stoi ta największa sprzedaż?\n\n# TODO: odczytaj miesiąc z tej samej pozycji i wypisz wynik\n",
   "3": "sprzedaz = [120, 135, 128, 160, 155, 149]\nmiesiace = [\"sty\", \"lut\", \"mar\", \"kwi\", \"maj\", \"cze\"]\n\nnaj = max(sprzedaz)\npoz = sprzedaz.___(naj)\nprint(f\"Najlepszy miesiąc: {miesiace[___]} ({naj} szt.)\")\n",
   "4": "sprzedaz = [120, 135, 128, 160, 155, 149]\nmiesiace = [\"sty\", \"lut\", \"mar\", \"kwi\", \"maj\", \"cze\"]\n\nnaj = ___(sprzedaz)\n# .index(x) = na której pozycji stoi x\npoz = sprzedaz.___(naj)\n# ta sama pozycja w drugiej liście = nazwa tego miesiąca\nprint(f\"Najlepszy miesiąc: {miesiace[___]} ({___} szt.)\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-listy-09",
  "temat": "listy",
  "title": "Ruch na stronie dzień po dniu",
  "difficulty": "medium",
  "html": "<p>Prowadzisz sklep internetowy. Liczba odwiedzin w kolejnych 5 dniach to <b>200, 230, 210, 260 i 300</b>. Szefowa pyta, o ile zmieniał się ruch z dnia na dzień i kiedy był największy skok w górę.</p><p><b>Dane:</b> lista <code>wizyty</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> lista zmian „dziś minus wczoraj” i największy wzrost + jedno zdanie wniosku.</p>",
  "starter": "wizyty = [200, 230, 210, 260, 300]\n\nzmiany = []\n# TODO: dla każdego dnia od drugiego: różnica „dziś minus wczoraj” dopisana do listy zmiany\nfor i in range(1, len(wizyty)):\n    ___\n\n# TODO: wypisz listę zmian i największy wzrost\n",
  "solution": "wizyty = [200, 230, 210, 260, 300]\n\nzmiany = []\nfor i in range(1, len(wizyty)):\n    zmiany.append(wizyty[i] - wizyty[i - 1])\nprint(\"Zmiany:\", zmiany)\nprint(\"Największy wzrost:\", max(zmiany))\n",
  "wynik": "Zmiany: [30, -20, 50, 40]\nNajwiększy wzrost: 50\n",
  "kompendium": [
   "indeksowanie-i-wycinanie-slicing",
   "petla-for-i-iteracja-po-kolekcjach"
  ],
  "wykres": false,
  "sytuacja": "<p>Prowadzisz sklep internetowy. Liczba odwiedzin w kolejnych 5 dniach to <b>200, 230, 210, 260 i 300</b>. Szefowa pyta, o ile zmieniał się ruch z dnia na dzień i kiedy był największy skok w górę.</p>",
  "dane": "lista <code>wizyty</code> w kodzie startowym.",
  "odpowiedz": "lista zmian „dziś minus wczoraj” i największy wzrost + jedno zdanie wniosku.",
  "wniosek": "Ruch tylko raz spadł (-20), ale ogólnie rośnie; największy skok to 50 odwiedzin w górę.",
  "stopnie": {
   "1": "wizyty = [200, 230, 210, 260, 300]\n\n",
   "2": "wizyty = [200, 230, 210, 260, 300]\n\nzmiany = []\n# TODO: dla każdego dnia od drugiego: różnica „dziś minus wczoraj” dopisana do listy zmiany\nfor i in range(1, len(wizyty)):\n    ___\n\n# TODO: wypisz listę zmian i największy wzrost\n",
   "3": "wizyty = [200, 230, 210, 260, 300]\n\nzmiany = []\nfor i in range(1, len(wizyty)):\n    zmiany.append(wizyty[i] - ___)\nprint(\"Zmiany:\", zmiany)\nprint(\"Największy wzrost:\", ___)\n",
   "4": "wizyty = [200, 230, 210, 260, 300]\n\nzmiany = []\n# zaczynamy od 1 — pierwszy dzień nie ma „wczoraj”\nfor i in range(___, len(wizyty)):\n    # wizyty[i] = dziś, wizyty[i - 1] = wczoraj\n    zmiany.append(wizyty[i] - wizyty[i - ___])\nprint(\"Zmiany:\", ___)\nprint(\"Największy wzrost:\", ___(zmiany))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-listy-10",
  "temat": "listy",
  "title": "Klienci do nauki i do sprawdzenia",
  "difficulty": "medium",
  "html": "<p>Budujesz pierwszy model, który ma przewidywać, czy klient wróci do sklepu. Masz 10 klientów. Zasada: <b>80%</b> klientów służy do nauki modelu, a reszta — do sprawdzenia, jak model sobie radzi.</p><p>Którzy klienci trafią do której części i ilu ich będzie?</p><p><b>Dane:</b> lista <code>klienci</code> (10 numerów) w kodzie startowym.</p><p><b>Odpowiedz:</b> dwie linijki: część treningowa i testowa, każda z długością + jedno zdanie wniosku.</p>",
  "starter": "klienci = [101, 102, 103, 104, 105, 106, 107, 108, 109, 110]\n\n# TODO: punkt podziału = 80% długości listy, jako liczba całkowita\npunkt = ___\n\n# TODO: trening = elementy przed punktem, test = od punktu do końca\n\n# TODO: wypisz obie części i ich długości\n",
  "solution": "klienci = [101, 102, 103, 104, 105, 106, 107, 108, 109, 110]\n\npunkt = int(len(klienci) * 0.8)\ntrening = klienci[:punkt]\ntest = klienci[punkt:]\nprint(\"Trening:\", trening, len(trening))\nprint(\"Test:\", test, len(test))\n",
  "wynik": "Trening: [101, 102, 103, 104, 105, 106, 107, 108] 8\nTest: [109, 110] 2\n",
  "kompendium": [
   "indeksowanie-i-wycinanie-slicing"
  ],
  "wykres": false,
  "sytuacja": "<p>Budujesz pierwszy model, który ma przewidywać, czy klient wróci do sklepu. Masz 10 klientów. Zasada: <b>80%</b> klientów służy do nauki modelu, a reszta — do sprawdzenia, jak model sobie radzi.</p><p>Którzy klienci trafią do której części i ilu ich będzie?</p>",
  "dane": "lista <code>klienci</code> (10 numerów) w kodzie startowym.",
  "odpowiedz": "dwie linijki: część treningowa i testowa, każda z długością + jedno zdanie wniosku.",
  "wniosek": "Do nauki trafia 8 klientów (101–108), a do sprawdzenia 2 (109 i 110).",
  "stopnie": {
   "1": "klienci = [101, 102, 103, 104, 105, 106, 107, 108, 109, 110]\n\n",
   "2": "klienci = [101, 102, 103, 104, 105, 106, 107, 108, 109, 110]\n\n# TODO: punkt podziału = 80% długości listy, jako liczba całkowita\npunkt = ___\n\n# TODO: trening = elementy przed punktem, test = od punktu do końca\n\n# TODO: wypisz obie części i ich długości\n",
   "3": "klienci = [101, 102, 103, 104, 105, 106, 107, 108, 109, 110]\n\npunkt = int(len(klienci) * 0.8)\ntrening = klienci[___]\ntest = klienci[___]\nprint(\"Trening:\", trening, len(trening))\nprint(\"Test:\", test, len(test))\n",
   "4": "klienci = [101, 102, 103, 104, 105, 106, 107, 108, 109, 110]\n\n# int() obcina część po przecinku: 10 * 0.8 = 8.0 → 8\npunkt = int(len(klienci) * ___)\n# [:punkt] = przed punktem, [punkt:] = od punktu do końca\ntrening = klienci[:___]\ntest = klienci[___:]\nprint(\"Trening:\", trening, len(trening))\nprint(\"Test:\", test, ___(test))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-listy-11",
  "temat": "listy",
  "title": "Skąd się wzięła ta czwórka?",
  "difficulty": "medium",
  "html": "<p>Kolega chciał zrobić kopię listy <code>[1, 2, 3]</code>, żeby na niej poeksperymentować, i napisał <code>b = oryginal</code>. Dopisał do <code>b</code> liczbę 4 — i ze zdziwieniem zobaczył czwórkę także w oryginale.</p><p>Pokaż mu, co się stało, i jak zrobić kopię, która naprawdę jest osobna.</p><p><b>Dane:</b> lista <code>oryginal</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> oryginał po zmianie <code>b</code>, a potem oryginał i prawdziwa kopia <code>c</code> po dopisaniu 5 + jedno zdanie wniosku.</p>",
  "starter": "oryginal = [1, 2, 3]\n\nb = oryginal\nb.append(4)\n# TODO: wypisz oryginal — czy się zmienił?\nprint(\"Po zmianie b:\", ___)\n\n# TODO: zrób prawdziwą kopię c, dopisz do niej 5 i wypisz oryginal oraz c\n",
  "solution": "oryginal = [1, 2, 3]\n\nb = oryginal          # ta sama lista pod drugą nazwą\nb.append(4)\nprint(\"Po zmianie b:\", oryginal)\nc = oryginal.copy()   # nowa, niezależna lista\nc.append(5)\nprint(\"oryginal:\", oryginal)\nprint(\"c:\", c)\n",
  "wynik": "Po zmianie b: [1, 2, 3, 4]\noryginal: [1, 2, 3, 4]\nc: [1, 2, 3, 4, 5]\n",
  "kompendium": [
   "dodawanie-danych-do-listy",
   "indeksowanie-i-wycinanie-slicing"
  ],
  "wykres": false,
  "sytuacja": "<p>Kolega chciał zrobić kopię listy <code>[1, 2, 3]</code>, żeby na niej poeksperymentować, i napisał <code>b = oryginal</code>. Dopisał do <code>b</code> liczbę 4 — i ze zdziwieniem zobaczył czwórkę także w oryginale.</p><p>Pokaż mu, co się stało, i jak zrobić kopię, która naprawdę jest osobna.</p>",
  "dane": "lista <code>oryginal</code> w kodzie startowym.",
  "odpowiedz": "oryginał po zmianie <code>b</code>, a potem oryginał i prawdziwa kopia <code>c</code> po dopisaniu 5 + jedno zdanie wniosku.",
  "wniosek": "Znak = nie kopiuje — b to ta sama lista, więc 4 pojawiła się w oryginale; prawdziwa kopia c dostała 5, a oryginał został [1, 2, 3, 4].",
  "stopnie": {
   "1": "oryginal = [1, 2, 3]\n\n",
   "2": "oryginal = [1, 2, 3]\n\nb = oryginal\nb.append(4)\n# TODO: wypisz oryginal — czy się zmienił?\nprint(\"Po zmianie b:\", ___)\n\n# TODO: zrób prawdziwą kopię c, dopisz do niej 5 i wypisz oryginal oraz c\n",
   "3": "oryginal = [1, 2, 3]\n\nb = oryginal\nb.append(4)\nprint(\"Po zmianie b:\", oryginal)\nc = oryginal.___()\nc.append(___)\nprint(\"oryginal:\", oryginal)\nprint(\"c:\", ___)\n",
   "4": "oryginal = [1, 2, 3]\n\n# = daje DRUGĄ NAZWĘ tej samej listy\nb = ___\nb.append(4)\nprint(\"Po zmianie b:\", oryginal)\n# .copy() = nowa, osobna lista\nc = oryginal.___()\nc.append(5)\nprint(\"oryginal:\", ___)\nprint(\"c:\", c)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-listy-12",
  "temat": "listy",
  "title": "Oceny w dzienniku nauczycielki",
  "difficulty": "medium",
  "html": "<p>Nauczycielka trzyma oceny w prostej tabeli: każdy wiersz to uczeń, kolumny to 3 sprawdziany. Pyta Cię: jakie oceny ma drugi uczeń, co dostał trzeci uczeń z pierwszego sprawdzianu i jaka jest średnia każdego ucznia.</p><p>Kto ma najsłabszą średnią?</p><p><b>Dane:</b> lista list <code>tabela</code> (3 uczniów × 3 sprawdziany) w kodzie startowym.</p><p><b>Odpowiedz:</b> oceny ucznia 2, ocena ucznia 3 ze sprawdzianu 1, średnie wszystkich uczniów (2 miejsca po przecinku) + jedno zdanie wniosku.</p>",
  "starter": "tabela = [[4, 5, 3], [5, 5, 4], [2, 3, 4]]\n\n# TODO: oceny drugiego ucznia (cały wiersz)\nprint(\"Uczeń 2:\", ___)\n\n# TODO: ocena trzeciego ucznia z pierwszego sprawdzianu\n\n# TODO: średnia każdego ucznia (pętla po wierszach, numeracja od 1)\n",
  "solution": "tabela = [[4, 5, 3], [5, 5, 4], [2, 3, 4]]\n\nprint(\"Uczeń 2:\", tabela[1])\nprint(\"Uczeń 3, sprawdzian 1:\", tabela[2][0])\nfor i, wiersz in enumerate(tabela, start=1):\n    print(f\"Średnia ucznia {i}: {sum(wiersz) / len(wiersz):.2f}\")\n",
  "wynik": "Uczeń 2: [5, 5, 4]\nUczeń 3, sprawdzian 1: 2\nŚrednia ucznia 1: 4.00\nŚrednia ucznia 2: 4.67\nŚrednia ucznia 3: 3.00\n",
  "kompendium": [
   "listy-list-macierz-2d"
  ],
  "wykres": false,
  "sytuacja": "<p>Nauczycielka trzyma oceny w prostej tabeli: każdy wiersz to uczeń, kolumny to 3 sprawdziany. Pyta Cię: jakie oceny ma drugi uczeń, co dostał trzeci uczeń z pierwszego sprawdzianu i jaka jest średnia każdego ucznia.</p><p>Kto ma najsłabszą średnią?</p>",
  "dane": "lista list <code>tabela</code> (3 uczniów × 3 sprawdziany) w kodzie startowym.",
  "odpowiedz": "oceny ucznia 2, ocena ucznia 3 ze sprawdzianu 1, średnie wszystkich uczniów (2 miejsca po przecinku) + jedno zdanie wniosku.",
  "wniosek": "Najsłabszą średnią ma uczeń 3 (3.00) — z pierwszego sprawdzianu dostał 2; najlepszy jest uczeń 2 (4.67).",
  "stopnie": {
   "1": "tabela = [[4, 5, 3], [5, 5, 4], [2, 3, 4]]\n\n",
   "2": "tabela = [[4, 5, 3], [5, 5, 4], [2, 3, 4]]\n\n# TODO: oceny drugiego ucznia (cały wiersz)\nprint(\"Uczeń 2:\", ___)\n\n# TODO: ocena trzeciego ucznia z pierwszego sprawdzianu\n\n# TODO: średnia każdego ucznia (pętla po wierszach, numeracja od 1)\n",
   "3": "tabela = [[4, 5, 3], [5, 5, 4], [2, 3, 4]]\n\nprint(\"Uczeń 2:\", tabela[1])\nprint(\"Uczeń 3, sprawdzian 1:\", tabela[___][___])\nfor i, wiersz in enumerate(tabela, start=1):\n    print(f\"Średnia ucznia {i}: {___:.2f}\")\n",
   "4": "tabela = [[4, 5, 3], [5, 5, 4], [2, 3, 4]]\n\n# pierwszy nawias = wiersz (uczeń), liczymy od 0\nprint(\"Uczeń 2:\", tabela[___])\n# drugi nawias = kolumna (sprawdzian) w tym wierszu\nprint(\"Uczeń 3, sprawdzian 1:\", tabela[2][___])\n# enumerate(..., start=1) daje numer ucznia od 1 i jego wiersz\nfor i, wiersz in enumerate(tabela, start=___):\n    print(f\"Średnia ucznia {i}: {sum(wiersz) / ___(wiersz):.2f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-listy-13",
  "temat": "listy",
  "title": "Czy zamówień naprawdę przybywa?",
  "difficulty": "hard",
  "html": "<p>Liczba zamówień w pizzerii skacze z dnia na dzień: <b>10, 14, 9, 15, 20, 18, 25</b>. Właściciel nie wie, czy to przypadek, czy klientów naprawdę przybywa. Średnia z 3 ostatnich dni wygładza takie skoki.</p><p>Jak wygląda średnia z 3 dni dla każdego dnia, który ma pełne okno? Czy trend rośnie?</p><p><b>Dane:</b> lista <code>zam</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> lista średnich (2 miejsca po przecinku) i jej długość + jedno zdanie wniosku dla właściciela.</p>",
  "starter": "zam = [10, 14, 9, 15, 20, 18, 25]\n\nsrednie = []\n# TODO: dla każdego dnia od trzeciego: weź 3 dni kończące się na nim,\n#   policz ich średnią (2 miejsca po przecinku) i dopisz do listy srednie\nfor i in range(2, len(zam)):\n    okno = ___\n\n# TODO: wypisz listę średnich i jej długość\n",
  "solution": "zam = [10, 14, 9, 15, 20, 18, 25]\n\nsrednie = []\nfor i in range(2, len(zam)):\n    okno = zam[i - 2:i + 1]          # 3 kolejne dni kończące się na i\n    srednie.append(round(sum(okno) / len(okno), 2))\nprint(srednie, len(srednie))\n",
  "wynik": "[11.0, 12.67, 14.67, 17.67, 21.0] 5\n",
  "kompendium": [
   "indeksowanie-i-wycinanie-slicing",
   "pojecie-srednia-ruchoma"
  ],
  "wykres": false,
  "sytuacja": "<p>Liczba zamówień w pizzerii skacze z dnia na dzień: <b>10, 14, 9, 15, 20, 18, 25</b>. Właściciel nie wie, czy to przypadek, czy klientów naprawdę przybywa. Średnia z 3 ostatnich dni wygładza takie skoki.</p><p>Jak wygląda średnia z 3 dni dla każdego dnia, który ma pełne okno? Czy trend rośnie?</p>",
  "dane": "lista <code>zam</code> w kodzie startowym.",
  "odpowiedz": "lista średnich (2 miejsca po przecinku) i jej długość + jedno zdanie wniosku dla właściciela.",
  "wniosek": "Średnia z 3 dni rośnie bez przerwy, od 11.0 do 21.0 — klientów naprawdę przybywa, a skoki to tylko szum.",
  "stopnie": {
   "1": "zam = [10, 14, 9, 15, 20, 18, 25]\n\n",
   "2": "zam = [10, 14, 9, 15, 20, 18, 25]\n\nsrednie = []\n# TODO: dla każdego dnia od trzeciego: weź 3 dni kończące się na nim,\n#   policz ich średnią (2 miejsca po przecinku) i dopisz do listy srednie\nfor i in range(2, len(zam)):\n    okno = ___\n\n# TODO: wypisz listę średnich i jej długość\n",
   "3": "zam = [10, 14, 9, 15, 20, 18, 25]\n\nsrednie = []\nfor i in range(2, len(zam)):\n    okno = zam[i - 2:___]\n    srednie.append(round(___, 2))\nprint(srednie, len(srednie))\n",
   "4": "zam = [10, 14, 9, 15, 20, 18, 25]\n\nsrednie = []\nfor i in range(___, len(zam)):\n    # 3 dni: i-2, i-1, i → wycinek do i+1 (koniec nie wchodzi)\n    okno = zam[i - 2:i + ___]\n    # średnia = suma / liczba; round(x, 2) = 2 miejsca po przecinku\n    srednie.append(round(sum(okno) / ___(okno), 2))\nprint(srednie, len(___))\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-listy-14",
  "temat": "listy",
  "title": "Zdjęcia wysyłane paczkami",
  "difficulty": "hard",
  "html": "<p>Program do obróbki zdjęć przyjmuje naraz najwyżej <b>4 zdjęcia</b>. Masz ich 10 do wysłania.</p><p>Ile paczek trzeba wysłać i co znajdzie się w każdej z nich?</p><p><b>Dane:</b> lista <code>zdjecia</code> (10 nazw) i <code>paczka = 4</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> numer każdej paczki (od 1) i jej zawartość + jedno zdanie wniosku.</p>",
  "starter": "zdjecia = [\"z1\", \"z2\", \"z3\", \"z4\", \"z5\", \"z6\", \"z7\", \"z8\", \"z9\", \"z10\"]\npaczka = 4\n\n# TODO: początki paczek to 0, 4, 8 … — przejdź po nich pętlą (numer paczki od 1)\n#   i dla każdego początku wypisz numer paczki i 4 kolejne zdjęcia\nfor nr, start in enumerate(range(0, len(zdjecia), paczka), start=1):\n    czesc = ___\n",
  "solution": "zdjecia = [\"z1\", \"z2\", \"z3\", \"z4\", \"z5\", \"z6\", \"z7\", \"z8\", \"z9\", \"z10\"]\npaczka = 4\n\nfor nr, start in enumerate(range(0, len(zdjecia), paczka), start=1):\n    czesc = zdjecia[start:start + paczka]\n    print(nr, czesc)\n",
  "wynik": "1 ['z1', 'z2', 'z3', 'z4']\n2 ['z5', 'z6', 'z7', 'z8']\n3 ['z9', 'z10']\n",
  "kompendium": [
   "indeksowanie-i-wycinanie-slicing"
  ],
  "wykres": false,
  "sytuacja": "<p>Program do obróbki zdjęć przyjmuje naraz najwyżej <b>4 zdjęcia</b>. Masz ich 10 do wysłania.</p><p>Ile paczek trzeba wysłać i co znajdzie się w każdej z nich?</p>",
  "dane": "lista <code>zdjecia</code> (10 nazw) i <code>paczka = 4</code> w kodzie startowym.",
  "odpowiedz": "numer każdej paczki (od 1) i jej zawartość + jedno zdanie wniosku.",
  "wniosek": "Trzeba wysłać 3 paczki: dwie pełne po 4 zdjęcia i ostatnią z 2 zdjęciami (z9, z10).",
  "stopnie": {
   "1": "zdjecia = [\"z1\", \"z2\", \"z3\", \"z4\", \"z5\", \"z6\", \"z7\", \"z8\", \"z9\", \"z10\"]\npaczka = 4\n\n",
   "2": "zdjecia = [\"z1\", \"z2\", \"z3\", \"z4\", \"z5\", \"z6\", \"z7\", \"z8\", \"z9\", \"z10\"]\npaczka = 4\n\n# TODO: początki paczek to 0, 4, 8 … — przejdź po nich pętlą (numer paczki od 1)\n#   i dla każdego początku wypisz numer paczki i 4 kolejne zdjęcia\nfor nr, start in enumerate(range(0, len(zdjecia), paczka), start=1):\n    czesc = ___\n",
   "3": "zdjecia = [\"z1\", \"z2\", \"z3\", \"z4\", \"z5\", \"z6\", \"z7\", \"z8\", \"z9\", \"z10\"]\npaczka = 4\n\nfor nr, start in enumerate(range(0, len(zdjecia), paczka), start=1):\n    czesc = zdjecia[start:___]\n    print(nr, ___)\n",
   "4": "zdjecia = [\"z1\", \"z2\", \"z3\", \"z4\", \"z5\", \"z6\", \"z7\", \"z8\", \"z9\", \"z10\"]\npaczka = 4\n\n# range(0, 10, 4) daje 0, 4, 8 — początki paczek; enumerate numeruje je od 1\nfor nr, start in enumerate(range(0, len(zdjecia), ___), start=1):\n    # od początku paczki, 4 elementy dalej (koniec listy nie robi błędu)\n    czesc = zdjecia[start:start + ___]\n    print(___, czesc)\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-listy-15",
  "temat": "listy",
  "title": "Jedna kolejka z dwóch kas",
  "difficulty": "hard",
  "html": "<p>W sklepie są dwie kasy. Każda zapisuje, w której minucie obsłużyła klienta — kasa A: <b>3, 8, 12, 20</b>, kasa B: <b>1, 9, 10, 25, 30</b> (obie listy już rosną). Kierownik chce jedną listę wszystkich obsług w kolejności czasu — bez sortowania od nowa, tylko „zszywając” obie listy.</p><p>Jak wygląda połączona lista i czy zgadza się z wynikiem zwykłego sortowania?</p><p><b>Dane:</b> listy <code>a</code> i <code>b</code> w kodzie startowym.</p><p><b>Odpowiedz:</b> połączona lista i True/False „czy zgadza się z sortowaniem” + jedno zdanie wniosku.</p>",
  "starter": "a = [3, 8, 12, 20]\nb = [1, 9, 10, 25, 30]\n\ni = j = 0\nwynik = []\n# TODO: dopóki obie listy mają jeszcze elementy: dopisz mniejszy z a[i] i b[j]\n#   i przesuń wskaźnik tej listy, z której wziąłeś\nwhile i < len(a) and j < len(b):\n    ___\n\n# TODO: dopisz resztę z listy, która się nie skończyła\n\n# TODO: wypisz wynik i porównaj z sorted(a + b)\n",
  "solution": "a = [3, 8, 12, 20]\nb = [1, 9, 10, 25, 30]\n\ni = j = 0\nwynik = []\nwhile i < len(a) and j < len(b):\n    if a[i] <= b[j]:\n        wynik.append(a[i]); i += 1\n    else:\n        wynik.append(b[j]); j += 1\nwynik += a[i:] + b[j:]     # reszta z listy, która się nie skończyła\nprint(wynik)\nprint(wynik == sorted(a + b))\n",
  "wynik": "[1, 3, 8, 9, 10, 12, 20, 25, 30]\nTrue\n",
  "kompendium": [
   "indeksowanie-i-wycinanie-slicing",
   "petla-while"
  ],
  "wykres": false,
  "sytuacja": "<p>W sklepie są dwie kasy. Każda zapisuje, w której minucie obsłużyła klienta — kasa A: <b>3, 8, 12, 20</b>, kasa B: <b>1, 9, 10, 25, 30</b> (obie listy już rosną). Kierownik chce jedną listę wszystkich obsług w kolejności czasu — bez sortowania od nowa, tylko „zszywając” obie listy.</p><p>Jak wygląda połączona lista i czy zgadza się z wynikiem zwykłego sortowania?</p>",
  "dane": "listy <code>a</code> i <code>b</code> w kodzie startowym.",
  "odpowiedz": "połączona lista i True/False „czy zgadza się z sortowaniem” + jedno zdanie wniosku.",
  "wniosek": "Zszyte listy dają [1, 3, 8, 9, 10, 12, 20, 25, 30] — to samo co sortowanie (True), choć każdą liczbę obejrzeliśmy tylko raz.",
  "stopnie": {
   "1": "a = [3, 8, 12, 20]\nb = [1, 9, 10, 25, 30]\n\n",
   "2": "a = [3, 8, 12, 20]\nb = [1, 9, 10, 25, 30]\n\ni = j = 0\nwynik = []\n# TODO: dopóki obie listy mają jeszcze elementy: dopisz mniejszy z a[i] i b[j]\n#   i przesuń wskaźnik tej listy, z której wziąłeś\nwhile i < len(a) and j < len(b):\n    ___\n\n# TODO: dopisz resztę z listy, która się nie skończyła\n\n# TODO: wypisz wynik i porównaj z sorted(a + b)\n",
   "3": "a = [3, 8, 12, 20]\nb = [1, 9, 10, 25, 30]\n\ni = j = 0\nwynik = []\nwhile i < len(a) and j < len(b):\n    if a[i] <= b[j]:\n        wynik.append(a[i]); i += 1\n    else:\n        wynik.append(___); j += 1\nwynik += a[i:] + ___\nprint(wynik)\nprint(wynik == ___)\n",
   "4": "a = [3, 8, 12, 20]\nb = [1, 9, 10, 25, 30]\n\ni = j = 0\nwynik = []\n# pętla działa, dopóki OBA wskaźniki są w swoich listach\nwhile i < len(a) and j < len(___):\n    if a[i] <= b[j]:\n        # weź z a i przesuń wskaźnik i\n        wynik.append(a[i]); i += 1\n    else:\n        wynik.append(b[j]); ___ += 1\n# reszty: a[i:] i b[j:] — jedna z nich jest pusta\nwynik += a[___:] + b[j:]\nprint(wynik)\nprint(wynik == sorted(a + ___))\n"
  }
 }
]);
