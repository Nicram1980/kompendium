// PULA ZADAŃ (tryb „Bez AI” generatora w Pracowni) — temat: ML: uczenie przez wzmocnienie (RL).
// PISANE RĘCZNIE: źródło _dev/narzedzia/testy/rl/a3/pula_rl.py (build.py tego pliku nie generuje); „Ma wyjść” = prawdziwy wydruk rozwiązania.
window.PULA_ZADAN = (window.PULA_ZADAN || []).concat([
 {
  "type": "exercise",
  "id": "pz-ml-rl-01",
  "temat": "ml-rl",
  "title": "Jedna poprawka tabeli Q",
  "difficulty": "easy",
  "html": "<p>Robot uczy się drogi po zamarzniętym jeziorze 4×4. Stał na polu 13, poszedł w prawo i trafił na pole 14. Nagrody za ten krok nie dostał (0), ale z pola 14 najlepszy ruch ma już wartość 0.8.</p><p>O ile Q-learning poprawi wartość ruchu „w prawo” z pola 13?</p><p><b>Dane:</b> tabela <code>Q</code> 16 × 4 z zer (ruchy: 0 lewo, 1 dół, 2 prawo, 3 góra); <code>Q[13, 2] = 0.5</code>, <code>Q[14] = [0.0, 0.0, 0.8, 0.3]</code>; nagroda 0; <code>alfa = 0.1</code>, <code>gamma = 0.9</code>.</p><p><b>Odpowiedz:</b> cel, błąd TD i nowe <code>Q[13, 2]</code> (3 miejsca) + jedno zdanie wniosku.</p>",
  "starter": "import numpy as np\n\nQ = np.zeros((16, 4))\nQ[13, 2] = 0.5\nQ[14] = [0.0, 0.0, 0.8, 0.3]\nstan, akcja, nagroda, nastepny = 13, 2, 0.0, 14\nalfa, gamma = 0.1, 0.9\n\n# TODO: cel = nagroda + gamma * najlepsze Q w polu nastepny\n# TODO: błąd TD = cel - stare Q; popraw Q[stan, akcja] o alfa * błąd TD; wypisz trzy liczby\n",
  "solution": "import numpy as np\n\nQ = np.zeros((16, 4))\nQ[13, 2] = 0.5\nQ[14] = [0.0, 0.0, 0.8, 0.3]\nstan, akcja, nagroda, nastepny = 13, 2, 0.0, 14\nalfa, gamma = 0.1, 0.9\n\ncel = nagroda + gamma * Q[nastepny].max()\nblad_td = cel - Q[stan, akcja]\nQ[stan, akcja] += alfa * blad_td\nprint(f\"cel: {cel:.3f}\")\nprint(f\"błąd TD: {blad_td:.3f}\")\nprint(f\"nowe Q[13, prawo]: {Q[stan, akcja]:.3f}\")\n",
  "wynik": "cel: 0.720\nbłąd TD: 0.220\nnowe Q[13, prawo]: 0.522\n",
  "kompendium": [
   "metoda-ml-rl-q-learning",
   "pojecie-blad-td",
   "pojecie-rownanie-bellmana"
  ],
  "wykres": false,
  "sytuacja": "<p>Robot uczy się drogi po zamarzniętym jeziorze 4×4. Stał na polu 13, poszedł w prawo i trafił na pole 14. Nagrody za ten krok nie dostał (0), ale z pola 14 najlepszy ruch ma już wartość 0.8.</p><p>O ile Q-learning poprawi wartość ruchu „w prawo” z pola 13?</p>",
  "dane": "tabela <code>Q</code> 16 × 4 z zer (ruchy: 0 lewo, 1 dół, 2 prawo, 3 góra); <code>Q[13, 2] = 0.5</code>, <code>Q[14] = [0.0, 0.0, 0.8, 0.3]</code>; nagroda 0; <code>alfa = 0.1</code>, <code>gamma = 0.9</code>.",
  "odpowiedz": "cel, błąd TD i nowe <code>Q[13, 2]</code> (3 miejsca) + jedno zdanie wniosku.",
  "wniosek": "Cel to 0.9 · 0.8 = 0.720, błąd TD 0.220, więc Q[13, prawo] rośnie z 0.500 do 0.522 — o 10% błędu, bo alfa = 0.1. Dobra wartość pola 14 „przecieka” krok wstecz, na pole 13.",
  "stopnie": {
   "1": "import numpy as np\n\n",
   "2": "import numpy as np\n\nQ = np.zeros((16, 4))\nQ[13, 2] = 0.5\nQ[14] = [0.0, 0.0, 0.8, 0.3]\nstan, akcja, nagroda, nastepny = 13, 2, 0.0, 14\nalfa, gamma = 0.1, 0.9\n\n# TODO: cel = nagroda + gamma * najlepsze Q w polu nastepny\n# TODO: błąd TD = cel - stare Q; popraw Q[stan, akcja] o alfa * błąd TD; wypisz trzy liczby\n",
   "3": "import numpy as np\n\nQ = np.zeros((16, 4))\nQ[13, 2] = 0.5\nQ[14] = [0.0, 0.0, 0.8, 0.3]\nstan, akcja, nagroda, nastepny = 13, 2, 0.0, 14\nalfa, gamma = 0.1, 0.9\n\ncel = nagroda + gamma * Q[nastepny].___()\nblad_td = cel - Q[___, akcja]\nQ[stan, akcja] += ___ * blad_td\nprint(f\"cel: {cel:.3f}\")\nprint(f\"błąd TD: {blad_td:.3f}\")\nprint(f\"nowe Q[13, prawo]: {Q[stan, akcja]:.3f}\")\n",
   "4": "import numpy as np\n\nQ = np.zeros((16, 4))\nQ[13, 2] = 0.5\nQ[14] = [0.0, 0.0, 0.8, 0.3]\nstan, akcja, nagroda, nastepny = 13, 2, 0.0, 14\nalfa, gamma = 0.1, 0.9\n\n# Q[nastepny].max() = wartość najlepszego ruchu z nowego pola\ncel = nagroda + gamma * Q[nastepny].max()\nblad_td = cel - Q[stan, akcja]\n# poprawka o ułamek alfa błędu, nie o cały błąd\nQ[stan, akcja] += ___ * blad_td\nprint(f\"cel: {cel:.3f}\")\nprint(f\"błąd TD: {blad_td:.3f}\")\nprint(f\"nowe Q[13, prawo]: {Q[stan, akcja]:.3f}\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-rl-02",
  "temat": "ml-rl",
  "title": "Jak daleko patrzy agent: wybór gamma",
  "difficulty": "easy",
  "html": "<p>Skarb leży kilka kroków od startu, a nagroda 1 przychodzi dopiero za skarb. Dyskonto gamma mówi, ile ta nagroda jest warta z daleka. Za małe gamma — agent „nie widzi” skarbu.</p><p>Ile jest warta nagroda za 5 kroków przy trzech wartościach gamma? Po ilu krokach spada poniżej 10% i jaki jest zgrubny horyzont 1 / (1 − gamma)?</p><p><b>Dane:</b> <code>gammy = np.array([0.5, 0.9, 0.99])</code>; nagroda 1 za 5 kroków; próg 10% (0.1).</p><p><b>Odpowiedz:</b> dla każdej gamma: wartość nagrody (3 miejsca), horyzont i liczba kroków do spadku poniżej 10% + jedno zdanie, które gamma wybrać dla skarbu 20 kroków od startu.</p>",
  "starter": "import numpy as np\n\ngammy = np.array([0.5, 0.9, 0.99])\nkroki = 5\n\n# TODO: wartość nagrody 1 za 5 kroków = gamma ** kroki\n# TODO: horyzont = 1 / (1 - gamma); kroki do spadku poniżej 0.1 = log(0.1) / log(gamma), w górę do całości\n# TODO: wypisz jedną linijkę dla każdej gamma\n",
  "solution": "import numpy as np\n\ngammy = np.array([0.5, 0.9, 0.99])\nkroki = 5\n\nwartosc = gammy ** kroki\nhoryzont = 1 / (1 - gammy)\nponizej_10proc = np.ceil(np.log(0.1) / np.log(gammy)).astype(int)\nfor gamma, w, h, n in zip(gammy, wartosc, horyzont, ponizej_10proc):\n    print(f\"gamma {gamma}: nagroda za 5 kroków warta {w:.3f}, horyzont ok. {h:.0f} kroków, poniżej 10% po {n} krokach\")\n",
  "wynik": "gamma 0.5: nagroda za 5 kroków warta 0.031, horyzont ok. 2 kroków, poniżej 10% po 4 krokach\ngamma 0.9: nagroda za 5 kroków warta 0.590, horyzont ok. 10 kroków, poniżej 10% po 22 krokach\ngamma 0.99: nagroda za 5 kroków warta 0.951, horyzont ok. 100 kroków, poniżej 10% po 230 krokach\n",
  "kompendium": [
   "pojecie-dyskonto",
   "metoda-ml-rl-q-learning",
   "sp-gamma"
  ],
  "wykres": false,
  "sytuacja": "<p>Skarb leży kilka kroków od startu, a nagroda 1 przychodzi dopiero za skarb. Dyskonto gamma mówi, ile ta nagroda jest warta z daleka. Za małe gamma — agent „nie widzi” skarbu.</p><p>Ile jest warta nagroda za 5 kroków przy trzech wartościach gamma? Po ilu krokach spada poniżej 10% i jaki jest zgrubny horyzont 1 / (1 − gamma)?</p>",
  "dane": "<code>gammy = np.array([0.5, 0.9, 0.99])</code>; nagroda 1 za 5 kroków; próg 10% (0.1).",
  "odpowiedz": "dla każdej gamma: wartość nagrody (3 miejsca), horyzont i liczba kroków do spadku poniżej 10% + jedno zdanie, które gamma wybrać dla skarbu 20 kroków od startu.",
  "wniosek": "Przy gamma 0.5 nagroda za 5 kroków jest warta już tylko 0.031, a po 4 krokach spada poniżej 10% — agent widzi na 2 kroki. Gamma 0.9 daje 0.590 i horyzont 10 kroków, gamma 0.99 — 0.951 i 100 kroków. Dla skarbu 20 kroków od startu gamma 0.9 jest na granicy (poniżej 10% po 22 krokach), bezpieczniej 0.99.",
  "stopnie": {
   "1": "import numpy as np\n\n",
   "2": "import numpy as np\n\ngammy = np.array([0.5, 0.9, 0.99])\nkroki = 5\n\n# TODO: wartość nagrody 1 za 5 kroków = gamma ** kroki\n# TODO: horyzont = 1 / (1 - gamma); kroki do spadku poniżej 0.1 = log(0.1) / log(gamma), w górę do całości\n# TODO: wypisz jedną linijkę dla każdej gamma\n",
   "3": "import numpy as np\n\ngammy = np.array([0.5, 0.9, 0.99])\nkroki = 5\n\nwartosc = gammy ** ___\nhoryzont = 1 / (1 - ___)\nponizej_10proc = np.ceil(np.log(0.1) / np.___(gammy)).astype(int)\nfor gamma, w, h, n in zip(gammy, wartosc, horyzont, ponizej_10proc):\n    print(f\"gamma {gamma}: nagroda za 5 kroków warta {w:.3f}, horyzont ok. {h:.0f} kroków, poniżej 10% po {n} krokach\")\n",
   "4": "import numpy as np\n\ngammy = np.array([0.5, 0.9, 0.99])\nkroki = 5\n\n# potęga działa na całej tablicy naraz: trzy gammy, trzy wyniki\nwartosc = gammy ** kroki\nhoryzont = 1 / (1 - gammy)\n# gamma ** n < 0.1  <=>  n > log(0.1) / log(gamma); np.ceil zaokrągla w górę\nponizej_10proc = np.___(np.log(0.1) / np.log(gammy)).astype(int)\nfor gamma, w, h, n in zip(gammy, wartosc, horyzont, ponizej_10proc):\n    print(f\"gamma {gamma}: nagroda za 5 kroków warta {w:.3f}, horyzont ok. {h:.0f} kroków, poniżej 10% po {n} krokach\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-rl-03",
  "temat": "ml-rl",
  "title": "ε-greedy na trzech automatach: kiedy warto próbować",
  "difficulty": "medium",
  "html": "<p>Trzy automaty płacą 1 z różnymi szansami: 30%, 50% i 70%. Agent tego nie wie — zna tylko średnią wygraną z tego, co już zagrał. Ze strategią ε-greedy w części prób losuje automat, a w pozostałych gra na ten z najlepszą średnią.</p><p>Jaka jest średnia wygrana i jak często agent gra na najlepszy automat przy trzech wartościach ε?</p><p><b>Dane:</b> szanse <code>[0.3, 0.5, 0.7]</code>; 1000 prób; <code>epsilon</code> 0.0, 0.1 i 0.3; <code>rng = np.random.default_rng(0)</code> od nowa dla każdego epsilon; średnie startują od zera, remis — <code>np.argmax</code> (pierwszy).</p><p><b>Odpowiedz:</b> dla każdego epsilon: średnia wygrana (3 miejsca) i odsetek prób na najlepszym automacie + jedno zdanie, co się dzieje przy ε = 0.</p>",
  "starter": "import numpy as np\n\nszanse = np.array([0.3, 0.5, 0.7])   # prawdziwe szanse wygranej automatów (agent ich nie zna)\nproby = 1000\n\ndef graj(epsilon):\n    rng = np.random.default_rng(0)\n    srednie = np.zeros(3)\n    ile = np.zeros(3)\n    suma = 0.0\n    # TODO: pętla po próbach: z szansą epsilon losowy automat, inaczej np.argmax(srednie)\n    # TODO: wygrana z szansą szanse[automat]; popraw średnią automatu; dodaj do sumy\n    return suma / proby, ile[2] / proby\n\n# TODO: dla epsilon 0.0, 0.1, 0.3 wypisz średnią wygraną i odsetek prób na automacie 2\n",
  "solution": "import numpy as np\n\nszanse = np.array([0.3, 0.5, 0.7])   # prawdziwe szanse wygranej automatów (agent ich nie zna)\nproby = 1000\n\ndef graj(epsilon):\n    rng = np.random.default_rng(0)\n    srednie = np.zeros(3)   # oszacowana wypłata każdego automatu\n    ile = np.zeros(3)\n    suma = 0.0\n    for _ in range(proby):\n        if rng.random() < epsilon:\n            automat = int(rng.integers(3))\n        else:\n            automat = int(np.argmax(srednie))\n        wygrana = float(rng.random() < szanse[automat])\n        ile[automat] += 1\n        srednie[automat] += (wygrana - srednie[automat]) / ile[automat]\n        suma += wygrana\n    return suma / proby, ile[2] / proby\n\nfor epsilon in [0.0, 0.1, 0.3]:\n    srednia, najlepszy = graj(epsilon)\n    print(f\"epsilon {epsilon}: średnia wygrana {srednia:.3f}, najlepszy automat w {najlepszy:.0%} prób\")\n",
  "wynik": "epsilon 0.0: średnia wygrana 0.304, najlepszy automat w 0% prób\nepsilon 0.1: średnia wygrana 0.677, najlepszy automat w 93% prób\nepsilon 0.3: średnia wygrana 0.638, najlepszy automat w 78% prób\n",
  "kompendium": [
   "metoda-ml-rl-bandyta",
   "pojecie-eksploracja-eksploatacja",
   "sp-epsilon"
  ],
  "wykres": false,
  "sytuacja": "<p>Trzy automaty płacą 1 z różnymi szansami: 30%, 50% i 70%. Agent tego nie wie — zna tylko średnią wygraną z tego, co już zagrał. Ze strategią ε-greedy w części prób losuje automat, a w pozostałych gra na ten z najlepszą średnią.</p><p>Jaka jest średnia wygrana i jak często agent gra na najlepszy automat przy trzech wartościach ε?</p>",
  "dane": "szanse <code>[0.3, 0.5, 0.7]</code>; 1000 prób; <code>epsilon</code> 0.0, 0.1 i 0.3; <code>rng = np.random.default_rng(0)</code> od nowa dla każdego epsilon; średnie startują od zera, remis — <code>np.argmax</code> (pierwszy).",
  "odpowiedz": "dla każdego epsilon: średnia wygrana (3 miejsca) i odsetek prób na najlepszym automacie + jedno zdanie, co się dzieje przy ε = 0.",
  "wniosek": "Przy ε = 0 agent utknął na pierwszym automacie, który coś wypłacił (30%): średnia 0.304, najlepszy automat ani razu. ε = 0.1 znajduje automat 70% i gra na nim w 93% prób (średnia 0.677). ε = 0.3 też go znajduje, ale za często losuje i średnia spada do 0.638.",
  "stopnie": {
   "1": "import numpy as np\n\n",
   "2": "import numpy as np\n\nszanse = np.array([0.3, 0.5, 0.7])   # prawdziwe szanse wygranej automatów (agent ich nie zna)\nproby = 1000\n\ndef graj(epsilon):\n    rng = np.random.default_rng(0)\n    srednie = np.zeros(3)\n    ile = np.zeros(3)\n    suma = 0.0\n    # TODO: pętla po próbach: z szansą epsilon losowy automat, inaczej np.argmax(srednie)\n    # TODO: wygrana z szansą szanse[automat]; popraw średnią automatu; dodaj do sumy\n    return suma / proby, ile[2] / proby\n\n# TODO: dla epsilon 0.0, 0.1, 0.3 wypisz średnią wygraną i odsetek prób na automacie 2\n",
   "3": "import numpy as np\n\nszanse = np.array([0.3, 0.5, 0.7])   # prawdziwe szanse wygranej automatów (agent ich nie zna)\nproby = 1000\n\ndef graj(epsilon):\n    rng = np.random.default_rng(0)\n    srednie = np.zeros(3)   # oszacowana wypłata każdego automatu\n    ile = np.zeros(3)\n    suma = 0.0\n    for _ in range(proby):\n        if rng.random() < ___:\n            automat = int(rng.integers(3))\n        else:\n            automat = int(np.___(srednie))\n        wygrana = float(rng.random() < szanse[automat])\n        ile[automat] += 1\n        srednie[automat] += (wygrana - srednie[automat]) / ___[automat]\n        suma += wygrana\n    return suma / proby, ile[2] / proby\n\nfor epsilon in [0.0, 0.1, 0.3]:\n    srednia, najlepszy = graj(epsilon)\n    print(f\"epsilon {epsilon}: średnia wygrana {srednia:.3f}, najlepszy automat w {najlepszy:.0%} prób\")\n",
   "4": "import numpy as np\n\nszanse = np.array([0.3, 0.5, 0.7])   # prawdziwe szanse wygranej automatów (agent ich nie zna)\nproby = 1000\n\ndef graj(epsilon):\n    rng = np.random.default_rng(0)\n    srednie = np.zeros(3)   # oszacowana wypłata każdego automatu\n    ile = np.zeros(3)\n    suma = 0.0\n    for _ in range(proby):\n        if rng.random() < epsilon:\n            automat = int(rng.integers(3))\n        else:\n            automat = int(np.___(srednie))\n        # średnia krocząca: nowa = stara + (wygrana - stara) / liczba prób\n        wygrana = float(rng.random() < szanse[automat])\n        ile[automat] += 1\n        srednie[automat] += (wygrana - srednie[automat]) / ile[automat]\n        suma += wygrana\n    return suma / proby, ile[2] / proby\n\nfor epsilon in [0.0, 0.1, 0.3]:\n    srednia, najlepszy = graj(epsilon)\n    print(f\"epsilon {epsilon}: średnia wygrana {srednia:.3f}, najlepszy automat w {najlepszy:.0%} prób\")\n"
  }
 },
 {
  "type": "exercise",
  "id": "pz-ml-rl-04",
  "temat": "ml-rl",
  "title": "SARSA a Q-learning: ten sam krok, inny cel",
  "difficulty": "medium",
  "html": "<p>Agent stoi tuż przy przepaści. Z nowego pola najlepszy ruch jest wart 0.9, ale ruch w prawo (do przepaści) ma wartość −1.0. Agent gra z ε-greedy i tym razem wylosował właśnie ruch w prawo jako następny.</p><p>Jak ten sam krok poprawi Q-learning, a jak SARSA? Która metoda „boi się” krawędzi?</p><p><b>Dane:</b> <code>Q_stare = 0.3</code>; nagroda 0; <code>gamma = 0.9</code>, <code>alfa = 0.5</code>; Q nowego pola <code>[0.2, 0.9, -1.0, 0.4]</code> (lewo, dół, prawo, góra); wylosowany następny ruch: 2 (prawo).</p><p><b>Odpowiedz:</b> cel i nowe Q dla Q-learningu i dla SARSA (3 miejsca) + jedno zdanie, skąd różnica.</p>",
  "starter": "import numpy as np\n\nQ_stare = 0.3\nnagroda, gamma, alfa = 0.0, 0.9, 0.5\nQ_nowego_pola = np.array([0.2, 0.9, -1.0, 0.4])   # lewo, dół, prawo, góra\nnastepny_ruch = 2   # wylosowany przez ε-greedy\n\n# TODO: Q-learning — cel z najlepszego ruchu w nowym polu\n# TODO: SARSA — cel z ruchu nastepny_ruch\n# TODO: dla obu: nowe Q = Q_stare + alfa * (cel - Q_stare); wypisz cel i nowe Q\n",
  "solution": "import numpy as np\n\nQ_stare = 0.3\nnagroda, gamma, alfa = 0.0, 0.9, 0.5\nQ_nowego_pola = np.array([0.2, 0.9, -1.0, 0.4])   # lewo, dół, prawo, góra\nnastepny_ruch = 2   # wylosowany przez ε-greedy\n\ncele = {\n    \"Q-learning\": nagroda + gamma * Q_nowego_pola.max(),\n    \"SARSA\": nagroda + gamma * Q_nowego_pola[nastepny_ruch],\n}\nfor metoda, cel in cele.items():\n    nowe_Q = Q_stare + alfa * (cel - Q_stare)\n    print(f\"{metoda}: cel {cel:.3f}, nowe Q {nowe_Q:.3f}\")\n",
  "wynik": "Q-learning: cel 0.810, nowe Q 0.555\nSARSA: cel -0.900, nowe Q -0.300\n",
  "kompendium": [
   "metoda-ml-rl-sarsa",
   "metoda-ml-rl-q-learning",
   "pojecie-on-off-policy"
  ],
  "wykres": false,
  "sytuacja": "<p>Agent stoi tuż przy przepaści. Z nowego pola najlepszy ruch jest wart 0.9, ale ruch w prawo (do przepaści) ma wartość −1.0. Agent gra z ε-greedy i tym razem wylosował właśnie ruch w prawo jako następny.</p><p>Jak ten sam krok poprawi Q-learning, a jak SARSA? Która metoda „boi się” krawędzi?</p>",
  "dane": "<code>Q_stare = 0.3</code>; nagroda 0; <code>gamma = 0.9</code>, <code>alfa = 0.5</code>; Q nowego pola <code>[0.2, 0.9, -1.0, 0.4]</code> (lewo, dół, prawo, góra); wylosowany następny ruch: 2 (prawo).",
  "odpowiedz": "cel i nowe Q dla Q-learningu i dla SARSA (3 miejsca) + jedno zdanie, skąd różnica.",
  "wniosek": "Q-learning bierze najlepszy ruch: cel 0.810, nowe Q 0.555. SARSA bierze ruch, który naprawdę wylosowała: cel −0.900, nowe Q −0.300. SARSA (on-policy) wlicza własne losowe ruchy, więc pola przy przepaści mają u niej niższą wartość — agent uczy się trzymać od nich z daleka.",
  "stopnie": {
   "1": "import numpy as np\n\n",
   "2": "import numpy as np\n\nQ_stare = 0.3\nnagroda, gamma, alfa = 0.0, 0.9, 0.5\nQ_nowego_pola = np.array([0.2, 0.9, -1.0, 0.4])   # lewo, dół, prawo, góra\nnastepny_ruch = 2   # wylosowany przez ε-greedy\n\n# TODO: Q-learning — cel z najlepszego ruchu w nowym polu\n# TODO: SARSA — cel z ruchu nastepny_ruch\n# TODO: dla obu: nowe Q = Q_stare + alfa * (cel - Q_stare); wypisz cel i nowe Q\n",
   "3": "import numpy as np\n\nQ_stare = 0.3\nnagroda, gamma, alfa = 0.0, 0.9, 0.5\nQ_nowego_pola = np.array([0.2, 0.9, -1.0, 0.4])   # lewo, dół, prawo, góra\nnastepny_ruch = 2   # wylosowany przez ε-greedy\n\ncele = {\n    \"Q-learning\": nagroda + gamma * Q_nowego_pola.___(),\n    \"SARSA\": nagroda + gamma * Q_nowego_pola[___],\n}\nfor metoda, cel in cele.items():\n    nowe_Q = Q_stare + ___ * (cel - Q_stare)\n    print(f\"{metoda}: cel {cel:.3f}, nowe Q {nowe_Q:.3f}\")\n",
   "4": "import numpy as np\n\nQ_stare = 0.3\nnagroda, gamma, alfa = 0.0, 0.9, 0.5\nQ_nowego_pola = np.array([0.2, 0.9, -1.0, 0.4])   # lewo, dół, prawo, góra\nnastepny_ruch = 2   # wylosowany przez ε-greedy\n\n# Q-learning: najlepszy możliwy ruch (off-policy); SARSA: ruch naprawdę wylosowany (on-policy)\ncele = {\n    \"Q-learning\": nagroda + gamma * Q_nowego_pola.max(),\n    \"SARSA\": nagroda + gamma * Q_nowego_pola[___],\n}\nfor metoda, cel in cele.items():\n    nowe_Q = Q_stare + alfa * (cel - Q_stare)\n    print(f\"{metoda}: cel {cel:.3f}, nowe Q {nowe_Q:.3f}\")\n"
  }
 }
]);
