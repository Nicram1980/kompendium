// EN — Żywe wzory (js/zywe-wzory*.js). AUTOGENEROWANE: _dev/narzedzia/en/partie/js_tresc.py zw zbuduj (z partie/zw-*.txt)
// teksty = napisy _T/_F i stałe napisy widoku (dokładny napis PL → EN), dokładają się do window.EN_UI (ładowany przed js/jezyk.js).
// EN_ZYWE_WZORY = nakładka treści (tablice po indeksie, null = polskie) — nakłada js/zywe-wzory.js (REJ). Kontrola: spojnosc.py
(function (d) { var U = window.EN_UI = window.EN_UI || { teksty: {}, wzorce: [] }; Object.assign(U.teksty, d.teksty); U.wzorce = (U.wzorce || []).concat(d.wzorce); })({
 "teksty": {
 "Brak modelu": "Missing model",
 "Słowami": "In words",
 "Biblioteka": "Library",
 "Wzór i czysty Python": "Formula and pure Python",
 "Co z tego wynika": "What follows",
 "Zadanie": "Task",
 "Najpierw zgadnij": "Guess first",
 "Obraz": "Picture",
 "zmieniaj i patrz": "change it and watch",
 "rysunek": "drawing",
 "Najedź na część wzoru (na telefonie: stuknij) — podświetli się na rysunku, w liczbach i w kodzie. Stuknięcie przypina podświetlenie.": "Hover over a part of the formula (on a phone: tap it) — it lights up in the drawing, in the numbers and in the code. A tap pins the highlight.",
 "Ten sam rachunek w czystym Pythonie": "The same calculation in pure Python",
 "odpowiedź": "answer",
 "np. 2,5": "e.g. 2.5",
 "Sprawdź": "Check",
 "Podpowiedź": "Hint",
 "▶ Uruchom w Pythonie": "▶ Run in Python",
 "Udało się!": "You did it!",
 "teraz:": "now:",
 "Dobrze.": "Correct.",
 "Nie tym razem.": "Not this time.",
 "Wpisz liczbę (przecinek albo kropka).": "Type a number (comma or dot).",
 "Dobrze!": "Correct!",
 "Jeszcze nie.": "Not yet.",
 "Uruchamiam Pythona… (pierwszy raz może potrwać)": "Starting Python… (the first time may take a while)",
 "błąd Pythona": "Python error",
 "Python wypisał dokładnie to samo, co policzyła strona": "Python printed exactly what the page calculated",
 "wydruk różni się od podglądu (porównaj linie)": "the output differs from the preview (compare the lines)",
 "Python niedostępny:": "Python unavailable:",
 "Python nie wystartował": "Python did not start",
 "🔬 Otwórz w Laboratorium": "🔬 Open in the Lab",
 "Matematyka": "Maths",
 "Żywy wzór": "Live formula",
 "obraz → słowa → biblioteka → wzór → wniosek → zadanie": "picture → words → library → formula → conclusion → task",
 "wszystkie dni równe — suma 0": "all days equal — sum 0",
 "pola kwadratów jedno za drugim": "the areas of the squares one after another",
 "Suma pól {0} ÷ {1} = <b>{2}</b> min² (przeciętne pole). Największy kawałek paska ma dzień najdalej od średniej.": "Sum of the areas {0} ÷ {1} = <b>{2}</b> min² (the average area). The biggest piece of the bar belongs to the day farthest from the mean.",
 "dzień": "day",
 "razem": "total",
 "0 (zawsze)": "0 (always)",
 "bok σ =": "side σ =",
 "średnia =": "mean =",
 "cechy mówią prawie to samo, współczynniki są niewiarygodne": "the features say almost the same thing, the coefficients are unreliable",
 "przedział obu cech obejmuje 0": "the interval of both features includes 0",
 "przedział metrażu obejmuje 0": "the floor-area interval includes 0",
 "przedział pokoi obejmuje 0": "the rooms interval includes 0",
 "wąsy wyraźnie puchną — ostrożnie z czytaniem współczynników.": "the whiskers clearly swell — be careful reading the coefficients.",
 "każda cecha wnosi coś swojego, przedziały prawie jak przy samym metrażu.": "each feature brings something of its own, the intervals are almost as with floor area alone.",
 "metraż (m²)": "floor area (m²)",
 "cena (tys. zł)": "price (thousand PLN)",
 "mieszkanie {0} m², {1} tys. zł; strzałki przesuwają": "flat {0} m², {1} thousand PLN; arrow keys move it",
 "metraż (sam)": "floor area (alone)",
 "metraż (+ pokoje)": "floor area (+ rooms)",
 "pokoje (+ metraż)": "rooms (+ floor area)",
 "tys. zł na typową zmianę cechy": "thousand PLN per typical change of the feature",
 "obejmuje 0": "includes 0",
 "dodatni (rosną razem)": "positive (they rise together)",
 "ujemny (jedno rośnie, drugie maleje)": "negative (one rises, the other falls)",
 "Σ iloczynów = zielone {0} − czerwone {1} =": "Σ of products = green {0} − red {1} =",
 "reklama (tys. zł)": "advertising (thousand PLN)",
 "sprzedaż (tys. zł)": "sales (thousand PLN)",
 "średnia x =": "mean x =",
 "średnia y =": "mean y =",
 "punkt odstający": "outlier",
 "tydzień {0}": "week {0}",
 "sprzedaż {0}; strzałki góra/dół przesuwają": "sales {0}; up/down arrow keys move it",
 "< 1 → zbiega": "< 1 → converges",
 "= 1 → nie schodzi niżej": "= 1 → does not go any lower",
 "> 1 → rozbiega się": "> 1 → diverges",
 "nie dochodzi w {0} krokach": "does not get there in {0} steps",
 "x (waga modelu)": "x (model weight)",
 "f(x) = x² (błąd)": "f(x) = x² (error)",
 "od kroku {0} kulka wylatuje poza wykres": "from step {0} the ball flies off the chart",
 "błąd f(x) po kolejnych krokach (0…{0})": "error f(x) after successive steps (0…{0})",
 "alpha (skala logarytmiczna)": "alpha (log scale)",
 "strata = błąd + kara =": "loss = error + penalty =",
 "ponad 20": "over 20",
 "ruch": "move",
 "Pole {0} kończy grę (przerębel albo skarb) — jego wartość to zawsze 0. Kliknij pole z lodem.": "Cell {0} ends the game (a hole or the treasure) — its value is always 0. Click an ice cell.",
 "Najlepszy ruch z pola {0}: <b>{1}</b>. Kolejny przebieg wpisze tu max = {2}.": "The best move from cell {0}: <b>{1}</b>. The next sweep will write max = {2} here.",
 "kliknij pole: rozkład na 4 ruchy": "click a cell: split into 4 moves",
 "jezioro 4×4: V(s) i najlepszy ruch (kliknij pole)": "4×4 lake: V(s) and the best move (click a cell)",
 "przerębel": "hole",
 "skarb +1": "treasure +1",
 "wybrane pole {0}; strzałki zmieniają pole": "chosen cell {0}; the arrow keys change the cell",
 "V(start) po przebiegach": "V(start) after sweeps",
 "wartość startu V(start) po kolejnych przebiegach": "start value V(start) after the following sweeps",
 "przebiegi": "sweeps",
 "przebieg {0}: {1}": "sweep {0}: {1}",
 "Uczenie przez wzmocnienie": "Reinforcement learning",
 "Równanie Bellmana: wartość pola": "Bellman equation: the value of a cell",
 "środkowa ({0}. z {1})": "the middle one (no. {0} of {1})",
 "średnia dwóch środkowych ({0}. i {1}. z {2})": "the mean of the two middle ones (no. {0} and {1} of {2})",
 "posortowane:": "sorted:",
 "Mediana = {0} = <b>{1}</b>. Średnia = suma {2} ÷ {3} = <b>{4}</b>.": "Median = {0} = <b>{1}</b>. Mean = sum {2} ÷ {3} = <b>{4}</b>.",
 "pensja (tys. zł)": "salary (thousand PLN)",
 "mediana {0}": "median {0}",
 "średnia {0} (punkt równowagi)": "mean {0} (balance point)",
 "prezes": "CEO",
 "pracownik {0}": "employee {0}",
 "{0} tys. zł": "{0} thousand PLN",
 "brak": "none",
 "prawa połowa pudełka dłuższa — dane rozciągnięte w górę": "the right half of the box is longer — the data stretch upwards",
 "lewa połowa pudełka dłuższa — dane rozciągnięte w dół": "the left half of the box is longer — the data stretch downwards",
 "mediana mniej więcej w środku pudełka — rozkład w miarę symetryczny": "the median is roughly in the middle of the box — a fairly symmetric distribution",
 "Q1 leży na pozycji {0} (¼ drogi), mediana na {1}, Q3 na {2} (¾ drogi); „pół pozycji” = średnia dwóch sąsiadów. Czerwone = poza granicami {3} … {4}.": "Q1 is at position {0} (¼ of the way), the median at {1}, Q3 at {2} (¾ of the way); \"half a position\" = the mean of two neighbours. Red = beyond the limits {3} … {4}.",
 "czas dostawy (dni)": "delivery time (days)",
 "paczka {0}: {1} dni": "parcel {0}: {1} days",
 "{0} σ poniżej średniej": "{0} σ below the mean",
 "{0} σ powyżej średniej": "{0} σ above the mean",
 "dokładnie na średniej": "exactly at the mean",
 "waga paczki (g)": "pack weight (g)",
 "granica {0}: {1} g": "limit {0}: {1} g",
 "rzut kostką": "rolling a die",
 "czas czekania (min)": "waiting time (min)",
 "oceny „1 albo 6”": "ratings \"1 or 6\"",
 "populacja: {0} — μ = {1}, σ = {2}": "population: {0} — μ = {1}, σ = {2}",
 "{0} średnich z prób po n = {1} — ich rozrzut {2}": "{0} means of samples of n = {1} — their spread {2}",
 "czas dostawy (min)": "delivery time (min)",
 "średnia = {0}": "mean = {0}",
 "dostawa {0}: {1} min": "delivery {0}: {1} min",
 "odrzucamy H0": "we reject H0",
 "brak podstaw do odrzucenia H0": "no grounds to reject H0",
 "mniej niż 1": "fewer than 1",
 "lżejsze": "lighter",
 "cięższe": "heavier",
 "waga batoników (g) — przerywana: deklarowane μ₀ = {0}, trójkąt: średnia": "bar weight (g) — dashed: declared μ₀ = {0}, triangle: the mean",
 "batonik {0}: {1} g": "bar {0}: {1} g",
 "gdyby H0 była prawdą: rozkład t (df = {0}) — gdzie wypada nasze t?": "if H0 were true: the t distribution (df = {0}) — where does our t fall?",
 "granica α = {0}: ±{1}": "α limit = {0}: ±{1}",
 "statystyka t": "t statistic",
 "prawda ↓ / model →": "truth ↓ / model →",
 "0 (zwykły)": "0 (normal)",
 "TN — dobrze przepuszczony": "TN — correctly let through",
 "FP — fałszywy alarm": "FP — false alarm",
 "FN — przegapiony spam": "FN — missed spam",
 "TP — złapany spam": "TP — caught spam",
 "Tak samo układa liczby <code>confusion_matrix(y, y_pred)</code>: wiersz = prawda, kolumna = odpowiedź modelu.": "<code>confusion_matrix(y, y_pred)</code> arranges the numbers the same way: row = truth, column = the model's answer.",
 "model mówi: SPAM →": "model says: SPAM →",
 "← model mówi: zwykły": "← model says: normal",
 "zwykły (0)": "normal (0)",
 "prawdopodobieństwo spamu wg modelu (predict_proba)": "spam probability according to the model (predict_proba)",
 "zwykły mail": "normal email",
 "próg {0}": "threshold {0}",
 "precision (niebieska) i recall (zielona) przy każdym progu": "precision (blue) and recall (green) at every threshold",
 "{0} razy": "{0} times",
 "wielokrotnie": "many times",
 "niedouczenie (za prosty)": "underfitting (too simple)",
 "przeuczenie (wykuł na pamięć)": "overfitting (learned by heart)",
 "w sam raz": "just right",
 "MSE: trening (niebieski) i test (pomarańczowy) dla stopni 1…9": "MSE: train (blue) and test (orange) for degrees 1…9",
 "rośnie": "goes up",
 "spada": "goes down",
 "stoi": "stays flat",
 "tydzień (tys. zł na reklamę)": "week (thousand PLN on advertising)",
 "sprzedaż (tys. szt.)": "sales (thousand units)",
 "tydzień {0}: sprzedaż {1}": "week {0}: sales {1}",
 "model stopnia {0} na {1} punktach": "degree {0} model on {1} points",
 "krzywa uczenia: MSE vs liczba danych": "learning curve: MSE vs amount of data",
 "dokładnie {0}": "exactly {0}",
 "najwyżej {0}": "at most {0}",
 "co najmniej {0}": "at least {0}",
 "X = ilu klientów kupi": "X = how many customers buy",
 "średnio n·p =": "mean n·p =",
 "różnica istotna": "significant difference",
 "brak podstaw (może być przypadek)": "no grounds (it may be chance)",
 "oczek.": "exp.",
 "wersja": "version",
 "kupił": "bought",
 "nie kupił": "did not buy",
 "„Oczekiwane” = ile byłoby w każdej kratce, gdyby wersja NIE miała wpływu (ta sama konwersja w A i B). χ² mierzy, jak daleko obserwacje są od oczekiwanych.": "\"Expected\" = how many there would be in each cell if the version had NO effect (the same conversion in A and B). χ² measures how far the observations are from the expected ones.",
 "konwersja (%) z 95% przedziałem": "conversion (%) with a 95% interval",
 "<b>⚠ Teraz jakiś punkt leży dokładnie w tej samej odległości od dwóch środków (remis).</b> Strona wybiera wtedy pierwszy środek, a sklearn (liczy na danych przesuniętych o średnią, z innymi zaokrągleniami) może wybrać drugi — wtedy wydruk z Pythona różni się od podglądu. Przesuń punkt o kratkę.": "<b>⚠ Right now some point lies at exactly the same distance from two centres (a tie).</b> The page then picks the first centre, while sklearn (it computes on data shifted by the mean, with different rounding) may pick the second — then the Python output differs from the preview. Move the point by one square.",
 "klient {0}: ({1}, {2}) — grupa {3}; strzałki przesuwają o 0,1": "customer {0}: ({1}, {2}) — group {3}; arrow keys move it by 0.1",
 "inertia dla k = 1…4 („łokieć”)": "inertia for k = 1…4 (\"elbow\")",
 "KFold — potasowane": "KFold — shuffled",
 "KFold — bez tasowania": "KFold — no shuffling",
 "miesiąc": "month",
 "sprzedaż — część {0} z {1}": "sales — fold {0} of {1}",
 "pokaż część {0}": "show fold {0}",
 "niebieskie = trening · pomarańczowe = test · szare = nieużywane (kliknij wiersz)": "blue = training · orange = test · grey = unused (click a row)",
 "punkt {0} ({1}, {2}), klasa {3}": "point {0} ({1}, {2}), class {3}",
 ", wektor nośny": ", support vector",
 "● klasa 0": "● class 0",
 "● klasa 1": "● class 1",
 "◯ gruba obwódka = wektor nośny": "◯ thick outline = support vector",
 "— granica f(x) = 0": "— boundary f(x) = 0",
 "- - brzegi pasa f(x) = ±1": "- - margin edges f(x) = ±1",
 "+ punkt (5, 5)": "+ point (5, 5)",
 "brak (w ≤ 0)": "none (w ≤ 0)",
 "godziny nauki": "hours of study",
 "● zdał (1)": "● passed (1)",
 "● nie zdał (0)": "● failed (0)",
 "— Twoja krzywa": "— your curve",
 "kara = −ln(szansa prawdy)": "penalty = −ln(chance of the truth)",
 "kara każdego ucznia = −ln(szansa jego prawdziwego wyniku)": "penalty of each student = −ln(chance of their true result)",
 "- - średnia = log-loss {0}": "- - mean = log-loss {0}",
 "szansa „chory” z modelu →": "chance of “sick” from the model →",
 "szansa „chory”, którą model dał pacjentowi (predict_proba) →": "chance of “sick” the model gave the patient (predict_proba) →",
 "→ model mówi „chory”": "→ the model says “sick”",
 "● chory (1)": "● sick (1)",
 "● zdrowy (0)": "● healthy (0)",
 "FPR — fałszywe alarmy →": "FPR — false alarms →",
 "TPR — złapani chorzy ↑": "TPR — sick people caught ↑",
 "zgadywanie ({0})": "guessing ({0})",
 "brak (wszyscy tak samo)": "none (everyone the same)",
 "decyzja drzewa sklearn (max_depth = {0})": "sklearn tree decision (max_depth = {0})",
 "pasek = decyzja drzewa sklearn przy max_depth = {0} (pomarańczowy = „zda”, niebieski = „nie zda”)": "bar = sklearn tree decision at max_depth = {0} (orange = “passes”, blue = “fails”)",
 "godziny snu przed egzaminem →": "hours of sleep before the exam →",
 "gini (0 = czysto, 0,5 = pół na pół)": "gini (0 = pure, 0.5 = half and half)",
 "gini = jak bardzo wymieszana grupa (0 = sami zdali albo sami nie, 0,5 = pół na pół)": "gini = how mixed a group is (0 = all passed or all failed, 0.5 = half and half)",
 "po StandardScaler: obie osie w „odchyleniach” (z)": "after StandardScaler: both axes in “standard deviations” (z)",
 "bez skalowania, ta sama skala na obu osiach (wiek w latach, dochód w {0})": "no scaling, the same scale on both axes (age in years, income in {0})",
 "★ nowy klient → {0} (sąsiedzi {1})": "★ new customer → {0} (neighbours {1})",
 "czas obsługi (min) →": "service time (min) →",
 "czas obsługi klienta (min) — każda kropka = 1 pomiar": "customer service time (min) — each dot = 1 measurement",
 "rozkład t: gdyby różnicy nie było": "t-distribution: if there were no difference",
 "rozkład t: jakie t wychodzą z samego przypadku (gdyby systemy były tak samo szybkie)": "t-distribution: what t values come from chance alone (if the systems were equally fast)",
 "czas dojazdu (min) →": "delivery time (min) →",
 "czas dojazdu 10 kurierów (min) — przeciągnij kropkę": "delivery time of 10 couriers (min) — drag a dot",
 "kurier {0}: {1} min (strzałki w lewo / w prawo)": "courier {0}: {1} min (left / right arrows)",
 "posortowane: miejsce w kolejce → czas": "sorted: place in the queue → time",
 "posortowane czasy: miejsce w kolejce (0–100%) → czas; kreska = jak NumPy łączy sąsiadów": "sorted times: place in the queue (0–100%) → time; the line = how NumPy joins neighbours",
 "Średnia ruchoma a EWMA": "Moving average vs EWMA",
 "Rozkład Poissona": "Poisson distribution",
 "Twierdzenie Bayesa": "Bayes' theorem",
 "Moc testu": "Statistical power",
 "Lasso (L1) a Ridge (L2)": "Lasso (L1) vs Ridge (L2)",
 "PCA: rzut i wariancja wyjaśniona": "PCA: projection and explained variance",
 "Norma Lp i odległość w kNN": "Lp norm and distance in kNN",
 "Entropia i Gini: zysk informacji": "Entropy vs Gini: information gain",
 "Softmax z temperaturą i entropia krzyżowa": "Softmax with temperature and cross-entropy",
 "Optymalizatory: SGD, momentum, Adam": "Optimizers: SGD, momentum, Adam",
 "Sieci neuronowe i teksty": "Neural networks and texts",
 "Konwolucja: filtr i rozmiar wyjścia": "Convolution: filter and output size",
 "Uwaga (attention): softmax(QKᵀ/√d_k)·V": "Attention: softmax(QKᵀ/√d_k)·V",
 "IoU i NMS: jedna ramka na obiekt": "IoU and NMS: one box per object",
 "TF-IDF i podobieństwo cosinusowe": "TF-IDF and cosine similarity",
 "dojazd do pracy (min) →": "commute (min) →",
 "dojazd do pracy w 10 dni (min) — przeciągnij kropkę": "commute on 10 days (min) — drag a dot",
 "średnia {0}": "mean {0}",
 "dzień {0}: {1} min (strzałki w lewo / w prawo)": "day {0}: {1} min (left / right arrows)",
 "z³ każdego dnia": "z³ of each day",
 "wkład dnia do skośności: z³ (z = odległość od średniej w σ)": "day's contribution to skewness: z³ (z = distance from the mean in σ)",
 "średnia z³ = {0}": "mean z³ = {0}",
 "z⁴ każdego dnia": "z⁴ of each day",
 "wkład dnia do kurtozy: z⁴ (przerywana kreska 3 = dzwon)": "day's contribution to kurtosis: z⁴ (dashed line 3 = bell)",
 "średnia z⁴ − 3 = {0}": "mean z⁴ − 3 = {0}",
 "k = ilu klientów w godzinie": "k = customers in an hour",
 "szansa na dokładnie k": "chance of exactly k",
 "słupek = szansa, że w godzinie przyjdzie dokładnie k klientów": "bar = the chance that exactly k customers come in an hour",
 "±√mu = {0}": "±√mu = {0}",
 "średnia {0}, ±√mu = {1}": "mean {0}, ±√mu = {1}",
 "1000 osób, kratka = 1 osoba": "1000 people, square = 1 person",
 "1000 badanych osób: jedna kratka = jedna osoba": "1000 tested people: one square = one person",
 "chorzy: {0} (z dodatnim wynikiem {1})": "sick: {0} (with a positive result {1})",
 "zdrowi z dodatnim wynikiem: {0}": "healthy with a positive result: {0}",
 "ilu chorych jest w grupie:": "how many in the group are sick:",
 "przed testem": "before the test",
 "po 1. dodatnim teście": "after the 1st positive test",
 "po 2. dodatnim teście": "after the 2nd positive test",
 "statystyka z: H₀ (brak różnicy) i H₁": "statistic z: H₀ (no difference) and H₁",
 "wynik testu z: szary = gdy różnicy NIE ma (H₀), zielony = gdy JEST (H₁)": "test result z: grey = when there is NO difference (H₀), green = when there IS (H₁)",
 "zielony dzwon dalej: δ = {0} →": "green bell further on: δ = {0} →",
 "próg ±{0}": "threshold ±{0}",
 "n = {0} w grupie (strzałki w lewo / w prawo)": "n = {0} per group (left / right arrows)",
 "α = {0}": "α = {0}",
 "β = {0}": "β = {0}",
 "moc = {0}": "power = {0}",
 "moc a liczba osób w grupie": "power vs. people per group",
 "moc a liczba osób w grupie n (ta sama różnica i α)": "power vs. people per group n (same difference and α)",
 "80% od n = {0}": "80% from n = {0}",
 "metraż (m²) → pokoje · przeciągnij kropkę": "floor area (m²) → rooms · drag a dot",
 "metraż → pokoje (przeciągnij)": "area → rooms (drag)",
 "mieszkanie {0} m²: {1} pok. (strzałki w górę / w dół)": "flat {0} m²: {1} rooms (up / down arrows)",
 "VIF każdej cechy": "VIF of each feature",
 "wagi bez jednego mieszkania (8 razy)": "weights without one flat (8 times)",
 "wagi regresji ceny, liczone 8 razy — za każdym razem bez jednego mieszkania": "price regression weights, fitted 8 times — each time without one flat",
 "ścieżka wag (oś alpha: log)": "weight path (alpha axis: log)",
 "ścieżka wag: każda linia to waga jednej cechy dla rosnącego alpha (skala log)": "weight path: each line = one feature's weight as alpha grows (log)",
 "alpha = {0} (przeciągnij albo strzałki)": "alpha = {0} (drag or use the arrows)",
 "wagi teraz: L1 | L2": "weights now: L1 | L2",
 "wagi teraz: L1 (Lasso)": "weights now: L1 (Lasso)",
 "nigdy": "never",
 "w dniu skoku": "on the day of the jump",
 "dzień po skoku": "the day after the jump",
 "{0} dni po skoku": "{0} days after the jump",
 "sprzedaż (przeciągnij kropki)": "sales (drag the dots)",
 "sprzedaż lemoniady przez 12 dni — przeciągnij kropkę w górę / w dół": "lemonade sales over 12 days — drag a dot up / down",
 "połowa skoku: {0}": "half of the jump: {0}",
 "dzień {0}: {1} szt. (strzałki w górę / w dół)": "day {0}: {1} glasses (up / down arrows)",
 "waga dnia w wyniku (dziś po prawej)": "weight of each day (today at right)",
 "ile waży każdy dzień w wyniku z ostatniego dnia (dziś po prawej, starsze w lewo)": "how much each day weighs in the last result (today right, older left)",
 "dziś": "today",
 "wzrost → rozpiętość ramion (cm)": "height → arm span (cm)",
 "wzrost (→) i rozpiętość ramion (↑), cm — przeciągnij kropkę": "height (→) and arm span (↑), cm — drag a dot",
 "osoba {0}: wzrost {1} cm, ramiona {2} cm (strzałki)": "person {0}: height {1} cm, arm span {2} cm (arrows)",
 "udział wariancji wzdłuż osi": "variance share along the axis",
 "Pogrubione = najbliższy punkt w danej normie. Tło = k sąsiadów przy wybranym p.": "Bold = the nearest point in a given norm. Background = the k neighbours for the chosen p.",
 "Szare jednoliterowe słowa TfidfVectorizer pomija (token_pattern bierze słowa z 2+ znaków). Przekreślone = stop_words.": "TfidfVectorizer skips the grey one-letter words (token_pattern takes words of 2+ characters). Crossed out = stop_words.",
 "TF-IDF: kliknij słowo = stop word": "TF-IDF: click a word = stop word",
 "W zdaniu {0} największe idf ma „{1}” ({2}), a najmniejsze „{3}” ({4}).": "In sentence {0} the biggest idf belongs to “{1}” ({2}), and the smallest to “{3}” ({4}).",
 "W zdaniu {0} zostało tylko słowo „{1}” (idf {2}).": "Only the word “{1}” is left in sentence {0} (idf {2}).",
 "cos ze zdaniem {0}": "cos with sentence {0}",
 "entropia": "entropy",
 "kara = −ln p(prawdziwej klasy)": "penalty = −ln p(true class)",
 "logit klasy {0}: {1} (strzałki w górę / w dół)": "logit of class {0}: {1} (up / down arrows)",
 "logity z (przeciągnij)": "logits z (drag)",
 "logity z — surowe punkty modelu (przeciągnij słupek)": "logits z — the model's raw points (drag a bar)",
 "najbliższy · klasa (k = {0})": "nearest · class (k = {0})",
 "nie": "no",
 "nie (bez wiatru)": "no (no wind)",
 "nieczystość grupy (↑) w zależności od udziału dni z grą (→)": "impurity of a group (↑) against the share of days with a game (→)",
 "nieczystość ↑ · udział dni z grą →": "impurity ↑ · share of days with a game →",
 "nowy zawodnik ({0}, {1}); strzałki przesuwają": "new athlete ({0}, {1}); arrows move it",
 "nowy → {0}": "new → {0}",
 "p = softmax(z / {0})": "p = softmax(z / {0})",
 "p = {0} → kara {1}": "p = {0} → penalty {1}",
 "p prawdziwej klasy →": "p of the true class →",
 "punkt": "point",
 "pytanie: czy wieje wiatr?": "question: is it windy?",
 "szanse p = softmax(z / T), T = {0}": "chances p = softmax(z / T), T = {0}",
 "słowo „{0}”: {1} (strzałka przełącza)": "word “{0}”: {1} (an arrow toggles it)",
 "tak": "yes",
 "tak (wiatr)": "yes (windy)",
 "usunięte": "removed",
 "w słowniku": "in the vocabulary",
 "wagi TF-IDF (wiersz = zdanie, kolumna = słowo); kliknij słowo, żeby je usunąć (stop_words)": "TF-IDF weights (row = sentence, column = word); click a word to remove it (stop_words)",
 "wytrzymałość →": "stamina →",
 "zdanie {0}": "sentence {0}",
 "zysk = {0}": "gain = {0}",
 "{0} dni · gra: {1} tak / {2} nie": "{0} days · game: {1} yes / {2} no",
 "{0}: {1} dni (strzałki w górę / w dół)": "{0}: {1} days (up / down arrows)",
 "„koło” o promieniu 1": "“circle” of radius 1",
 "↑ szybkość": "↑ speed",
 "★ prawda": "★ truth",
 "↕ SGD wylatuje z doliny": "↕ SGD flies out of the valley",
 "↕ momentum wylatuje": "↕ momentum flies out",
 "start": "start",
 "start ({0}, {1}) — przeciągnij albo strzałki": "start ({0}, {1}) — drag or use the arrows",
 "strata po krokach (skala log)": "loss after steps (log scale)",
 "strata po każdym kroku (skala logarytmiczna: 1 kreska = ×100)": "loss after each step (logarithmic scale: 1 line = ×100)",
 "krok {0}": "step {0}",
 "obraz {0}×{0} + padding {1} = {2}×{2}": "image {0}×{0} + padding {1} = {2}×{2}",
 "obraz {0}×{0} — maluj myszką": "image {0}×{0} — paint with the mouse",
 "obraz: przeciągnij, żeby malować; strzałki przesuwają okno filtra": "image: drag to paint; the arrows move the filter window",
 "filtr {0}×{0}": "filter {0}×{0}",
 "mapa cech {0}×{0}": "feature map {0}×{0}",
 "mapa cech: wybrana komórka ({0}, {1}) = {2}; kliknij inną komórkę": "feature map: chosen cell ({0}, {1}) = {2}; click another cell",
 "ostatnie pola poza oknami: {0} (z prawej i z dołu)": "last cells outside the windows: {0} (on the right and at the bottom)",
 "kucharz": "chef",
 "kroi": "cuts",
 "chleb": "bread",
 "nożem": "knife",
 "wektory słów — przeciągnij grot": "word vectors — drag an arrowhead",
 "wektory słów (Q = K = V) — przeciągnij grot strzałki": "word vectors (Q = K = V) — drag an arrowhead",
 "nowy „{0}” = ({1}; {2})": "new “{0}” = ({1}; {2})",
 "słowo {0}: wektor ({1}, {2}) — przeciągnij albo strzałki": "word {0}: vector ({1}, {2}) — drag or use the arrows",
 "wagi uwagi": "attention weights",
 "wiersz = kto pyta, kolumna = na kogo patrzy": "row = who asks, column = whom it looks at",
 "każdy wiersz sumuje się do 1": "every row sums to 1",
 "kot": "cat",
 "kubek": "mug",
 "zdjęcie 100×70 — przeciągaj ramki": "photo 100×70 — drag the boxes",
 "zdjęcie 100×70: przeciągaj ramkę za środek, róg zmienia rozmiar": "photo 100×70: drag a box by its middle, the corner changes its size",
 "ramka {0} ({1}): przeciągnij albo strzałki": "box {0} ({1}): drag or use the arrows",
 "#{0} (IoU z #{1} = {2})": "#{0} (IoU with #{1} = {2})",
 "zostaje {0} z 5 ramek": "{0} of 5 boxes stay"
},
 "wzorce": []
});
window.EN_ZYWE_WZORY = {
 "metoda-26-statystyki-opisowe-i-zmiennosc-5": {
  "zajawka": "drag the days and watch the squares grow (variance, standard deviation, n or n − 1)",
  "lead": "Five days of commuting to work: 20, 22, 25, 28 and 30 minutes. 25 minutes on average — but how much do these times jump around? Variance answers that question, and its square root is the standard deviation.",
  "przewidz": {
   "pytanie": "One day there was a traffic jam and the Friday commute took 40 minutes instead of 30. How many times will the variance grow?",
   "opcje": [
    "about 1.5 times",
    "about 3.5 times",
    "about 10 times"
   ],
   "wyjasnienie": "I set Friday to 40 minutes: the variance (÷ n) grew from 13.6 to {{war0|1}}, that is <b>{{razy_start|1}} times</b>. The Friday square alone now has an area of {{kw_ost|0}} — see it in the drawing."
  },
  "obraz_tytul": "drag the dots (or select a dot and use the arrow keys ← →)",
  "obraz_opis": "Commute times on an axis, the mean and the squares of the distances from the mean",
  "podpis": "Each coloured square has a side equal to the day's distance from the mean. The dashed square is the “average square”: its area is the variance, and its side is the standard deviation.",
  "kontrolki": [
   {
    "etykieta": "Divide by:"
   },
   {
    "etykieta": "↺ back to 20, 22, 25, 28, 30"
   }
  ],
  "liczby": [
   {
    "et": "mean x̄"
   },
   {
    "et": "sum of the square areas"
   },
   {
    "et": "variance σ² (÷ {{dziel}})"
   },
   {
    "et": "standard deviation σ"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>All days equal.</b> Every distance from the mean is 0, so the variance and the standard deviation are 0. The mean describes every day perfectly."
    },
    {
     "tekst": "<b>One day rules the variance.</b> {{dzien_max}} lies {{roz_max|1}} min from the mean and alone gives {{udzial_max_proc|0}}% of the sum of squares. Check whether it is an outlier (a traffic jam or an error in the data)."
    },
    {
     "tekst": "<b>Small spread.</b> A standard deviation of {{std|1}} min is only {{cv_proc|0}}% of the mean — the days are similar, and the mean describes a typical day well."
    },
    {
     "tekst": "<b>Moderate spread.</b> A typical day differs from the mean by about {{std|1}} min ({{cv_proc|0}}% of the mean). When planning a trip, add some margin."
    },
    {
     "tekst": "<b>Large spread.</b> A standard deviation of {{std|1}} min is as much as {{cv_proc|0}}% of the mean — the days differ a lot, and the mean alone describes a “typical” day poorly."
    }
   ],
   "akapity": [
    "<b>The idea.</b> Variance tells you how far the days lie from the mean. We square each distance (those are the squares in the drawing), add them up and take the average. Squaring does two things: a distance to the left and to the right counts the same, and a far-away day weighs much more than a close one — a day 2 min from the mean gives an area of 4, and a day 15 min away already 225.",
    "<b>The standard deviation</b> is the side of the average square, that is the square root of the variance. It brings us back to ordinary units: variance is in “minutes squared” (now {{war|2}} min²), and the standard deviation is in minutes ({{std|2}} min). That is why reports give the standard deviation.",
    "<b>How to read it.</b> A standard deviation of {{std|1}} min with a mean of {{sr|1}} min: a typical day differs from the mean by roughly {{std|0}} min. Most days usually fall within the mean ± 2 standard deviations, here about {{lo2|0}}–{{hi2|0}} min.",
    "<b>n or n − 1?</b> Now you divide by {{dziel}} ({{biblioteka}}). NumPy divides by n by default — a description of these particular 5 days. pandas divides by n − 1 — an estimate for <i>all</i> days, when the 5 are only a sample. With n − 1 the result is a bit larger: {{war1|2}} instead of {{war0|2}}. The more data, the smaller the difference.",
    "<b>Conclusion.</b> A single outlier can push the variance up many times, because its square is huge. Drag the last dot to 40 and watch its square grow."
   ]
  },
  "biblioteka": {
   "intro": "This is how you compute it in practice — the numbers in the code and the result change together with the dots:",
   "kod": "import numpy as np\nimport pandas as pd\n\ntimes = [{{x}}]  #@xi\nprint(f\"{np.var(times):.2f}\")            # divides by n  #@n\n#> {{war0|2}}\nprint(f\"{np.std(times):.2f}\")            # side of the average square  #@pierw\n#> {{std0|2}}\nprint(f\"{pd.Series(times).var():.2f}\")   # pandas: divides by n − 1\n#> {{war1|2}}\nprint(f\"{np.var(times, ddof=1):.2f}\")    # NumPy like pandas\n#> {{war1|2}}",
   "opis": "NumPy divides by n by default, and pandas by n − 1 — that is why you get two different numbers for the same data. <code>ddof=1</code> in NumPy gives the same result as pandas (<code>df.describe()</code> also computes std with n − 1)."
  },
  "wzor": {
   "legenda": [
    [
     null,
     null,
     "the time of one day (a dot)"
    ],
    [
     null,
     null,
     "the mean (vertical line)"
    ],
    [
     null,
     null,
     "the day's distance from the mean (dashed line); minus to the left, plus to the right"
    ],
    [
     null,
     null,
     "the square of this distance = the area of the coloured square"
    ],
    [
     null,
     null,
     "the sum of all areas (the bar under the numbers)"
    ],
    [
     null,
     null,
     "we divide by the number of days (or n − 1) → the average area (dashed square)"
    ],
    [
     null,
     null,
     "the side of the average square = the standard deviation, back in minutes"
    ]
   ],
   "python": "times = [{{x}}]  #@xi\nn = len(times)  #@n\nmean = sum(times) / n                     # x̄  #@sr\ntotal = 0  #@suma\nfor x in times:  #@xi\n    difference = x - mean                 # xᵢ − x̄  #@roz\n    total += difference ** 2              # add the area of the square  #@kw suma\nvariance = total / {{dziel_kod}}  # the average area  #@n\nstd_dev = variance ** 0.5                 # the side of that area  #@pierw\nprint(f\"{variance:.2f} {std_dev:.2f}\")\n#> {{war|2}} {{std|2}}"
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>Standard deviation small compared with the mean</b> (e.g. 2 min at 25): the days are similar, you can plan by the mean."
    },
    {
     "html": "<b>Standard deviation fairly large</b> (e.g. 6–8 min at 25): the days differ a lot. Plan with a margin, e.g. the mean + 2 standard deviations."
    },
    {
     "html": "<b>Variance suddenly huge because of one day</b>: check for outliers (box plot, z-score). An error in the data — fix it; a real traffic jam — consider the median and the IQR instead of the mean and the standard deviation."
    }
   ],
   "praktyka": "<b>In DA practice:</b> you give the standard deviation with every mean (<code>df.describe()</code> → the <code>std</code> row), and the z-score <code>(x − mean) / std</code> catches outliers. <b>In ML</b> the same idea comes back several times: <code>StandardScaler</code> divides each feature by its standard deviation (so that the features have a similar scale), a feature with variance 0 adds nothing (<code>VarianceThreshold</code>), PCA looks for the directions with the largest variance, and MSE is the “average area of the square” of the model's errors. <i>Next:</i> the normal distribution (±1σ ≈ 68% of the data, ±2σ ≈ 95%), statistical tests and regression — they all stand on variance."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Drag the dots so that the mean is 25 min (±0.5), and the standard deviation when dividing by n is 6 min (±0.3).",
    "stan": "mean {{sr|1}} · standard deviation (÷ n) {{std0|2}}",
    "ok": "You did it!",
    "podpowiedz": "Spread the days symmetrically around 25 — the mean will not move, and the squares will grow. Try e.g. 17, 20, 25, 30, 33."
   },
   {
    "tresc": "<b>B.</b> Set the days so that the variance is exactly 0.",
    "stan": "variance {{war|2}}",
    "ok": "Variance 0 = all days are the same.",
    "podpowiedz": "When are all the distances from the mean zero?"
   },
   {
    "tresc": "<b>C.</b> Work it out in your head: times 2, 4 and 6 min. What is the variance when dividing by n? (two decimal places)",
    "wyjasnienie": "Mean 4; distances −2, 0, +2; squares 4, 0, 4; sum 8; 8 ÷ 3 = 2.67. With n − 1 it would be 8 ÷ 2 = 4.",
    "podpowiedz": "First the mean, then the distances, the squares, the sum and ÷ 3."
   }
  ]
 },
 "metoda-ml-regresja-statystyka-1": {
  "zajawka": "drag the flats: a fan of lines, 95% bands and “from one feature to many”",
  "lead": "Eight flats: floor area and price. The model says “each m² is about 3 thousand PLN”. But eight other flats would give a slightly different line. The confidence interval tells you how much it could differ.",
  "przewidz": {
   "pytanie": "We will draw a band around the line: that is most likely where the true mean price lies. Where will the band be narrowest?",
   "opcje": [
    "at the left edge (small flats)",
    "in the middle of the data",
    "the same everywhere"
   ],
   "wyjasnienie": "It is narrowest in the middle of the data, at the mean floor area of {{xb|1}} m² (±{{pol_sr|1}} thousand PLN). At 20 m² it is already ±{{pol_20|1}}, and at 100 m² ±{{pol_100|1}}. Move the “new flat” slider and watch the gold bar."
  },
  "obraz_tytul": "drag the flats (dots), add new ones",
  "obraz_opis": "A floor area–price chart with the regression line, a fan of possible lines and two interval bands",
  "podpis": "The thin gold lines are lines from “other possible samples” (the model's errors drawn again at random). <b>Gold band</b>: where the <i>mean</i> price for a given floor area lies. <b>Blue, wider</b>: where <i>one</i> new flat will land. The red bars are the model's errors (residuals), the green bar under the axis is the spread of floor areas.",
  "kontrolki": [
   {
    "etykieta": "new flat"
   },
   {
    "etykieta": "fan of lines"
   },
   {
    "etykieta": "band of the mean"
   },
   {
    "etykieta": "band of one flat"
   },
   {
    "etykieta": "+ flat"
   },
   {
    "etykieta": "− remove the last one"
   },
   {
    "etykieta": "↺ 8 flats"
   }
  ],
  "liczby": [
   {
    "et": "slope b₁ (thousand PLN per m²)"
   },
   {
    "et": "mean price {{x0}} m² (gold band)",
    "w": "{{yh|1}} thousand PLN"
   },
   {
    "et": "one flat {{x0}} m² (blue)",
    "w": "{{yh|1}} thousand PLN"
   },
   {
    "et": "flats n · multiplier t",
    "pod": "typical error s = {{s|1}} thousand PLN"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>The slope interval includes 0</b> ({{lo|2}} – {{hi|2}}): on this data you cannot say that floor area affects the price at all. A p-value &gt; 0.05 in the <code>model.summary()</code> table will say the same."
    },
    {
     "tekst": "<b>The new flat ({{x0}} m²) lies outside the data</b> ({{x_min}}–{{x_max}} m²). The bands spread apart at the edges — predicting outside the data is guessing."
    },
    {
     "tekst": "<b>The interval is narrow and far from zero</b>: floor area surely raises the price, and the size of the effect is well known (±{{pol|2}} at {{b1|2}}, that is ±{{szer_proc|0}}%)."
    },
    {
     "tekst": "<b>The interval is wide</b> (±{{pol|2}} at {{b1|2}}): the direction is certain, but the size of the effect is not very precise. What helps: more flats, a wider spread of floor areas or smaller model errors."
    }
   ],
   "akapity": [
    "<b>The idea.</b> You have only {{n}} flats, not all the flats in the city. The line from this sample is an <i>estimate</i>. A 95% confidence interval is the range that, with such data, very likely contains the true value.",
    "<b>The slope interval.</b> You read “{{b1|2}} thousand PLN/m², 95%: {{lo|2}}–{{hi|2}}” like this: each extra metre most likely raises the price by about {{b1|1}} thousand PLN, but honestly speaking — by {{lo|1}}–{{hi|1}} thousand. These are exactly the <code>[0.025  0.975]</code> columns of the <code>model.summary()</code> table.",
    "<b>Two different bands.</b> The gold one says how much an <i>average</i> {{x0}} m² flat costs ({{mlo|1}}–{{mhi|1}}). The blue one — how much <i>this one particular</i> flat may cost ({{olo|1}}–{{ohi|1}}). It is always wider, because the ordinary spread of prices between flats is added to the uncertainty of the line.",
    "<b>Conclusion.</b> The band is narrowest in the middle of the data ({{xb|0}} m²: ±{{pol_sr|1}}), and widens at the edges and beyond them (100 m²: ±{{pol_100|1}}). The fan of lines swings around the middle like a pendulum, so at the ends the lines spread apart the most."
   ]
  },
  "biblioteka": {
   "intro": "The intervals are computed by <code>statsmodels</code> (regression “the statistical way”). The numbers in the code are your current flats:",
   "kod": "import numpy as np\nimport statsmodels.api as sm\n\narea = np.array([{{metraz}}])  #@n sxx\nprice = np.array([{{cena}}])  #@n\nX = sm.add_constant(area)                   # column of ones = intercept\nmodel = sm.OLS(price, X).fit()\nb0, b1 = model.params  #@b1\nlo, hi = model.conf_int(0.05)[1]            # row 1 = slope  #@se t\nprint(f\"slope: {b1:.2f}  95%: {lo:.2f} – {hi:.2f}\")\n#> slope: {{b1|2}}  95%: {{lo|2}} – {{hi|2}}\np = model.get_prediction(np.array([[1, {{x0}}]])).summary_frame(alpha=0.05).iloc[0]\nprint(f\"mean price {{x0}} m²: {p['mean']:.1f} ({p['mean_ci_lower']:.1f}–{p['mean_ci_upper']:.1f})\")  #@pas1\n#> mean price {{x0}} m²: {{yh|1}} ({{mlo|1}}–{{mhi|1}})\nprint(f\"one flat {{x0}} m²: ({p['obs_ci_lower']:.1f}–{p['obs_ci_upper']:.1f})\")  #@pas2\n#> one flat {{x0}} m²: ({{olo|1}}–{{ohi|1}})",
   "opis": "Scikit-learn does not compute intervals. If you train in sklearn, you can do a bootstrap: draw flats with replacement (<code>sklearn.utils.resample</code>), fit the model e.g. 2000 times and take the 2.5 and 97.5 percentiles — a similar result, but a random one."
  },
  "wzor": {
   "intro": "The width of the interval depends on three things: how large the errors are (s), how spread out the floor areas are (Σ(x − x̄)²) and how many flats there are (n).",
   "legenda": [
    [
     null,
     null,
     "the slope of the line, that is how many thousand PLN one m² adds (black line)"
    ],
    [
     null,
     null,
     "the model's typical error (red bars): large errors → a wider interval"
    ],
    [
     null,
     null,
     "the spread of floor areas (green bar): a wider spread → a narrower interval, because the line is easier to “prop up” on distant points"
    ],
    [
     null,
     null,
     "the number of flats (dots): more flats → a narrower interval and a smaller t"
    ],
    [
     null,
     null,
     "the standard error of the slope: how much lines from other samples would typically differ (the width of the fan, the gold band)"
    ],
    [
     null,
     null,
     "the multiplier from the t distribution for 95% and n − 2 degrees of freedom: with 8 flats 2.447, with hundreds about 1.96"
    ]
   ],
   "python": "from scipy import stats\n\narea = [{{metraz}}]  #@n\nprice = [{{cena}}]\nn = len(area)  #@n\nxs, ys = sum(area) / n, sum(price) / n\nsxx = sum((x - xs) ** 2 for x in area)              # spread of floor areas  #@sxx\nsxy = sum((x - xs) * (y - ys) for x, y in zip(area, price))\nb1 = sxy / sxx                                      # slope  #@b1\nb0 = ys - b1 * xs\nsse = sum((y - (b0 + b1 * x)) ** 2 for x, y in zip(area, price))  #@s\ns = (sse / (n - 2)) ** 0.5                          # typical error  #@s n\nse = s / sxx ** 0.5                                 # standard error  #@se\nt = stats.t.ppf(0.975, df=n - 2)                    # multiplier  #@t n\nprint(f\"s = {s:.2f}, SE = {se:.3f}, t = {t:.3f}\")\n#> s = {{s_py|2}}, SE = {{se_py|3}}, t = {{t_py|3}}\nprint(f\"{b1 - t * se:.2f} – {b1 + t * se:.2f}\")  #@b1 t se\n#> {{lo_py|2}} – {{hi_py|2}}"
  },
  "kroki_dodatkowe": [
   {
    "tytul": "From one feature to many",
    "tytul_krotki": "Many features",
    "intro": "<b>The idea.</b> We add a second feature: the <b>number of rooms</b>. A large flat usually has more rooms, so both features say almost the same thing. The model has to split the “credit” for the price between floor area and rooms — and when the features go hand in hand, there is nothing to split it by. The slider sets how strongly the rooms are linked to the floor area (the prices are the same 8 flats as at the top, without your changes).",
    "kontrolki": [
     {
      "etykieta": "link between rooms and floor area r"
     }
    ],
    "podpis": "Bar = coefficient, whiskers = 95% interval (you draw them with <code>plt.errorbar</code>). Green: coefficient &gt; 0, red: &lt; 0; vertical line = zero. To make floor area and rooms comparable, both are in thousand PLN per “typical change” of the feature (one standard deviation). The top bar is the model with floor area alone — a reference point. The rooms are generated (fixed seed) so that the correlation with floor area is r — hence the fractions.",
    "liczby": [
     {
      "pod": "r in the data: {{wr|2}} · √VIF = {{pvif|2}}"
     },
     {
      "et": "floor-area whisker: alone → with rooms",
      "pod": "whisker {{razy_wiele|1}}× longer"
     },
     {
      "et": "what you see"
     }
    ],
    "kod": "import pandas as pd\nimport statsmodels.api as sm\n\nX = pd.DataFrame({\"area\": [30, 38, 45, 52, 60, 68, 75, 85],\n                  \"rooms\": [{{pokoje}}]})\nprice = [148, 147, 192, 200, 246, 248, 285, 303]\nmodel = sm.OLS(price, sm.add_constant(X)).fit()\nfor name, (low, high) in model.conf_int().iterrows():   # 95% intervals  #@wasy\n    print(f\"{name:7s} {low:8.2f} {high:8.2f}\")\n#> {{ci_const}}\n#> {{ci_metraz}}\n#> {{ci_pokoje}}\nr = X[\"area\"].corr(X[\"rooms\"])\nprint(f\"VIF = {1 / (1 - r ** 2):.2f}\")  #@vif\n#> VIF = {{vif|2}}",
    "po": "<b>Conclusion.</b> The predictions hardly change (both models hit the prices well), but the <i>coefficients</i> lose their meaning: the intervals swell roughly √VIF times. Now VIF = {{vif|1}}, and the floor-area whisker is {{razy_wiele|1}}× longer than in the model with floor area alone. That is why you check VIF before reading coefficients and keep one feature of the pair (or combine them, e.g. “m² per room”). <b>Under the hood:</b> <code>b = (XᵀX)⁻¹ Xᵀy</code>, <code>SE_j = s · √[(XᵀX)⁻¹]_jj</code>; when the floor-area and rooms columns are almost the same, XᵀX is “almost non-invertible” and the diagonal of (XᵀX)⁻¹ grows — that is exactly VIF."
   }
  ],
  "wynika": {
   "strefy": [
    {
     "html": "<b>The interval is narrow and far from zero</b> (e.g. 2.5–3.6): floor area surely affects the price, and the size of the effect is well known. You can report it."
    },
    {
     "html": "<b>The interval is wide</b> (e.g. 0.5–5.5): the direction is certain, but the size is not. Collect more data or data with a wider spread of floor areas."
    },
    {
     "html": "<b>The interval includes 0</b> (e.g. −0.8–2.1): on this data you cannot say that the feature affects the price at all. It is the same information as a p-value above 0.05 in the statsmodels table."
    }
   ],
   "praktyka": "<b>Right after this in practice:</b> the p-value in <code>model.summary()</code> (the interval includes 0 ⇔ p &gt; 0.05), VIF with many features (<code>statsmodels.stats.outliers_influence.variance_inflation_factor</code>) and a forecast with a margin (<code>get_prediction().summary_frame()</code>, e.g. “price 200–260 thousand” instead of “231 thousand”). In machine learning you more often look at the error on the test set than at intervals; intervals come back when you need to <i>explain</i> the model to someone."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Drag the flats so that the slope interval includes 0, that is, so that the data “stops proving” that floor area affects the price.",
    "stan": "interval {{lo|2}} – {{hi|2}}",
    "ok": "The interval includes 0 — the data does not prove that floor area has an effect.",
    "podpowiedz": "Drag the large flats down and the small ones up — the line will flatten and the errors will grow."
   },
   {
    "tresc": "<b>B.</b> Go back to 8 flats and add new ones (+ flat) until the slope interval is narrower than ±0.30 thousand PLN/m².",
    "stan": "flats: {{n}} · width ±{{pol|2}}",
    "ok": "You did it!",
    "podpowiedz": "More flats = a larger Σ(x − x̄)² and a smaller t."
   },
   {
    "tresc": "<b>C.</b> The model gave b₁ = 3, SE = 0.5, and the multiplier t = 2. What is the lower end of the 95% interval?",
    "wyjasnienie": "b₁ − t · SE = 3 − 2 · 0.5 = 2 (upper: 3 + 1 = 4)."
   }
  ]
 },
 "metoda-29-korelacja-i-korelacje-rangowe-1": {
  "zajawka": "a cloud of points, +/− quadrants and one point that spoils everything",
  "lead": "Ten weeks: how much a shop spent on advertising (1–10 thousand PLN) and how much it sold. Does more advertising go hand in hand with more sales? The Pearson correlation r answers with a single number from −1 to 1.",
  "przewidz": {
   "pytanie": "The relationship is strong (r ≈ 0.80). We add ONE week: advertising 11 thousand PLN, but sales of only 10 thousand PLN (the till broke down). What will happen to r?",
   "opcje": [
    "almost nothing — it is only 1 point out of 11",
    "it will drop from 0.80 to about 0.25",
    "it will turn negative"
   ],
   "wyjasnienie": "I set the 11th week with sales of 10. Without it r = {{r_bez|2}}, with it r = {{r|2}}. A point far from the rest has a huge red rectangle — on its own it eats up most of the green area. That is why you should always look at the chart first."
  },
  "obraz_tytul": "a relationship-strength slider, an outlier; you can also drag the dots",
  "obraz_opis": "An advertising–sales scatter plot with quadrants relative to the means and rectangles of the products of deviations",
  "podpis": "The dashed lines are the means x̄ and ȳ — they split the chart into 4 quadrants. Each point has a rectangle from the crossing of the means to itself: <b class=\"k-zielony\">green</b> (“+” quadrants: both above or both below the mean) adds to r, <b class=\"k-czerwony\">red</b> (“−” quadrants) subtracts. The area of the rectangle = (xᵢ − x̄)(yᵢ − ȳ).",
  "kontrolki": [
   {
    "etykieta": "strength of the relationship (without the outlier)"
   },
   {
    "etykieta": "add an 11th week (outlier)"
   },
   {
    "etykieta": "its sales"
   },
   {
    "etykieta": "↺ start over"
   }
  ],
  "liczby": [
   null,
   {
    "pod": "n = {{n}} points"
   },
   {
    "et": "numerator: Σ of products",
    "pod": "green {{plus|1}} − red {{minus_abs|1}}"
   },
   {
    "et": "denominator"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>One point changes everything.</b> Without the 11th week r = {{r_bez|2}}, with it {{r|2}}. The Pearson correlation is sensitive to outliers — look at the chart, consider Spearman (<code>stats.spearmanr</code>), which looks at the order rather than the distances."
    },
    {
     "tekst": "<b>Strong positive relationship</b> (r = {{r|2}}): almost all rectangles are green — the points lie in the quadrants “both above the mean” or “both below”. More advertising goes hand in hand with more sales."
    },
    {
     "tekst": "<b>Strong negative relationship</b> (r = {{r|2}}): red rectangles dominate — when advertising rises, sales fall."
    },
    {
     "tekst": "<b>Moderate relationship</b> (r = {{r|2}}): one colour dominates, but quite a few points contradict it. You can see the trend, but predictions from it will not be very precise."
    },
    {
     "tekst": "<b>Weak or no linear relationship</b> (r = {{r|2}}): the green and red areas almost cancel out. Note: r ≈ 0 does not mean “no relationship” — there may be a non-linear one (e.g. an arc)."
    }
   ],
   "akapity": [
    "<b>The idea.</b> For each week we check: was advertising above the mean, and were sales above the mean? Both “yes” or both “no” — the point votes for a positive relationship (green rectangle). One above, the other below — it votes against (red). The area of the rectangle is the strength of the vote: points far from the means weigh more.",
    "<b>How to read r.</b> Now r = {{r|2}}. The sign tells the direction, the size — how close the points lie to a line: |r| &gt; 0.7 strong, 0.3–0.7 moderate, &lt; 0.3 weak. r² = {{r2|2}}: this much ({{r2_proc|0}}%) of the variation in sales is “explained” linearly by advertising.",
    "<b>p-value</b> = {{p|4}}: such a strong (or stronger) relationship with {{n}} points would come out by pure chance with this probability. Below 0.05 we say “significant”. Note: with thousands of points even r = 0.1 is often “significant”, although it is weak — look at r, not only at p.",
    "<b>Conclusion.</b> Correlation is not causation: advertising and sales can rise together because, e.g., both rise before the holidays. Only an experiment (an A/B test) shows the cause."
   ]
  },
  "biblioteka": {
   "intro": "The data in the code are exactly the points from the drawing (sales rounded to 0.1):",
   "kod": "import numpy as np\nfrom scipy import stats\n\nadvertising = np.array([{{x}}])  #@xy\nsales = np.array([{{y_txt}}])  #@xy\nresult = stats.pearsonr(advertising, sales)\nprint(f\"r = {result.statistic:.3f}   p = {result.pvalue:.4f}\")\n#> r = {{r|3}}   p = {{p|4}}\nprint(f\"{np.corrcoef(advertising, sales)[0, 1]:.3f}\")   # the same r from NumPy\n#> {{r|3}}",
   "opis": "The same in pandas: <code>df[\"advertising\"].corr(df[\"sales\"])</code>, and for the whole table <code>df.corr()</code> (without a p-value). <code>stats.spearmanr</code> — rank correlation, resistant to outliers."
  },
  "wzor": {
   "legenda": [
    [
     null,
     null,
     "the week's distance from the mean advertising (the horizontal side of the rectangle)"
    ],
    [
     null,
     null,
     "the distance from the mean sales (the vertical side of the rectangle)"
    ],
    [
     null,
     null,
     "the signed area of the rectangle: + when the point is in a “+” quadrant (green), − in a “−” quadrant (red)"
    ],
    [
     null,
     null,
     "the sum of the areas: green minus red (the bar under the drawing)"
    ],
    [
     null,
     null,
     "the denominator “normalizes” the result to −1…1 — thanks to it r does not depend on the units (thousand PLN or PLN)"
    ],
    [
     null,
     null,
     "the means (the dashed lines that split the chart into quadrants)"
    ],
    [
     null,
     null,
     "quadrants: a green background adds, a red one subtracts"
    ]
   ],
   "python": "advertising = [{{x}}]  #@xy\nsales = [{{y_txt}}]  #@xy\nn = len(advertising)\nxs, ys = sum(advertising) / n, sum(sales) / n  #@sr\nnumerator = 0  #@suma\nfor x, y in zip(advertising, sales):\n    numerator += (x - xs) * (y - ys)      # signed area of the rectangle  #@iloczyn dx dy\nsxx = sum((x - xs) ** 2 for x in advertising)  #@mian\nsyy = sum((y - ys) ** 2 for y in sales)  #@mian\nr = numerator / (sxx * syy) ** 0.5  #@mian\nprint(f\"numerator = {numerator:.1f}, r = {r:.3f}\")\n#> numerator = {{sxy_py|1}}, r = {{r_py|3}}"
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>|r| &gt; 0.7</b> and a chart with no odd points: a strong linear relationship. You can build a simple model on it (linear regression) and expect good predictions."
    },
    {
     "html": "<b>|r| 0.3–0.7</b>: there is a relationship, but a lot of noise. Look for other features that explain the rest."
    },
    {
     "html": "<b>|r| &lt; 0.3 or r jumps because of one point</b>: do not draw conclusions from the number alone — look at the chart (an outlier? an arc?), compute Spearman."
    }
   ],
   "praktyka": "<b>In DA:</b> a correlation matrix <code>df.corr()</code> + a heatmap (<code>sns.heatmap</code>) is the standard first step of EDA — you look for features related to the target. <b>In ML:</b> features strongly correlated with each other (|r| &gt; 0.9) are multicollinearity — you remove one of the pair or use regularization (Ridge). <i>Next:</i> linear regression (slope b₁ = r · s<sub>y</sub> / s<sub>x</sub>), R² = r² with one feature, Spearman for rank data and outliers."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Set the data so that the relationship is strong and negative (r &lt; −0.7).",
    "ok": "Strong negative relationship.",
    "podpowiedz": "Move the relationship-strength slider to the left."
   },
   {
    "tresc": "<b>B.</b> Set the relationship strength to at least 0.9, and then knock r below 0.3 with ONE outlier.",
    "stan": "strength {{s|2}} · outlier: {{out_txt}} · r = {{r|3}}",
    "ok": "One point was enough!",
    "podpowiedz": "Turn on the 11th week and set its sales as low as possible."
   },
   {
    "tresc": "<b>C.</b> Work it out in your head: x = 1, 2, 3 and y = 6, 4, 2. What is r?",
    "wyjasnienie": "The points lie perfectly on a falling line. Products: (−1)·(+2) = −2, 0·0 = 0, (+1)·(−2) = −2 → numerator −4; denominator √(2 · 8) = 4; r = −4 ÷ 4 = −1."
   }
  ]
 },
 "metoda-ml-funkcja-bledu-gradient-1": {
  "zajawka": "a ball in an x² bowl: learning rate, number of steps, convergence and divergence",
  "lead": "A ball on the side of the bowl f(x) = x². The bottom (the smallest error) is at x = 0. The ball cannot see the whole bowl — it only feels the slope beneath it (the gradient) and takes a step down. This is how every model trained in steps “learns”.",
  "przewidz": {
   "pytanie": "Learning rate η = 0.9 — almost twice as much as 0.5. What will a ball starting from x = 5 do?",
   "opcje": [
    "roll down smoothly, just faster than with 0.1",
    "jump from side to side, but reach the bottom",
    "fly out of the bowl"
   ],
   "wyjasnienie": "Each step multiplies x by (1 − 2 · 0.9) = −0.8: the sign changes (a jump to the other side), but |x| shrinks by 20% per step. After 20 steps x = {{xN|4}}. It would fly out only with η &gt; 1."
  },
  "obraz_tytul": "change the learning rate, the number of steps and the start",
  "obraz_opis": "The parabola f(x)=x² with successive gradient descent steps and a bar of the error after each step",
  "podpis": "<b class=\"k-czerwony\">Red dot</b> = start, <b class=\"k-czerwony\">red line</b> = tangent (slope = gradient), gold arrows = steps, <b class=\"k-zielony\">green dot</b> = where the ball ended up. The bottom bar: the error f(x) after each step — this is what a “learning curve” looks like.",
  "kontrolki": [
   null,
   {
    "etykieta": "number of steps"
   }
  ],
  "liczby": [
   {
    "et": "x after {{N}} steps",
    "pod": "error f(x) = {{fN|4}}"
   },
   {
    "et": "step multiplier 1 − 2η",
    "pod": "|multiplier| {{m_ocena}}"
   },
   {
    "et": "first step",
    "pod": "gradient at the start f′(x₀) = {{grad0|1}}"
   },
   {
    "et": "until |x| &lt; 0.01"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>Learning rate too large — divergence.</b> Multiplier 1 − 2η = {{m|2}}: each step jumps over the bottom and lands <i>higher</i> than before. After {{N}} steps |x| = {{xN_abs|1}}. In a real model the error (loss) grows all the way to <code>nan</code>."
    },
    {
     "tekst": "<b>η = 1: bouncing forever.</b> Multiplier −1: the ball jumps between {{x0}} and {{x0_neg}} and never goes any lower."
    },
    {
     "tekst": "<b>Zigzag.</b> η &gt; 0.5 jumps over the bottom (the multiplier {{m|2}} is negative), but |multiplier| &lt; 1, so the jumps shrink. Until |x| &lt; 0.01: {{k01}}."
    },
    {
     "tekst": "<b>η = 0.5 — a hit in one step.</b> For f(x) = x² the multiplier 1 − 2 · 0.5 = 0: the first step lands exactly at the bottom. In real models such an “ideal” η is not known — you search for it by trying several values."
    },
    {
     "tekst": "<b>A well-chosen step.</b> The ball rolls down calmly and is near the bottom (until |x| &lt; 0.01: {{k01}}). Each step reduces x by {{zmniejsza_proc|0}}%."
    },
    {
     "tekst": "<b>Too few steps or too small η.</b> The direction is right, but after {{N}} steps the ball is still at x = {{xN|3}} (error {{fN|3}}). Increase the number of steps or η."
    }
   ],
   "akapity": [
    "<b>The idea.</b> The gradient f′(x) = 2x tells how steeply and in which direction the error rises. At the start x₀ = {{x0}} the slope is {{grad0|1}} (the red tangent). We go the <i>opposite</i> way (hence the minus in the formula), and the length of the step is η × slope = {{eta}} × {{grad0|1}} → a shift of {{krok1_abs|2}}. First step: {{x0}} → {{x1|2}}.",
    "<b>Why do the steps shrink by themselves?</b> Closer to the bottom the slope is gentler, so the gradient is smaller — and so is the step. Nothing needs to “brake”: for x² each step multiplies x by the same number: 1 − 2η = {{m|2}}.",
    "<b>The learning rate η</b> is the main knob: too small — getting there takes ages; 0 &lt; η &lt; 0.5 — calmly; 0.5–1 — in a zigzag; above 1 — it flies out. In real models the limit is not known in advance — that is why you try several values (0.001, 0.01, 0.1) and look at the chart of the error after each epoch (the bottom bar).",
    "<b>Conclusion.</b> A falling bottom bar = the model is learning. A rising bar = η too large. A bar almost flat from the start = η too small or you are already at the bottom."
   ]
  },
  "biblioteka": {
   "intro": "You usually do not write the gradient descent loop yourself — the model does it (<code>SGDRegressor</code>, neural networks). For f(x) = x² NumPy computes the whole history in one line, because each step is a multiplication by (1 − 2η):",
   "kod": "import numpy as np\n\nx0, eta, N = {{x0}}, {{eta}}, {{N}}  #@start lr\nhistory = x0 * (1 - 2 * eta) ** np.arange(N + 1)   # x after 0, 1, …, N steps  #@mnoz\nprint(f\"x after {N} steps: {history[-1]:.4f}\")  #@x\n#> x after {{N}} steps: {{xN|4}}\nprint(f\"error f(x) = {history[-1] ** 2:.4f}\")  #@f\n#> error f(x) = {{fN|4}}",
   "opis": "In scikit-learn the same knob is called <code>eta0</code>: <code>SGDRegressor(learning_rate=\"constant\", eta0={{eta}}, max_iter={{N}})</code>. In neural networks (Keras, PyTorch) — <code>learning_rate</code> / <code>lr</code> in the optimizer."
  },
  "wzor": {
   "tex": [
    "\\cz{x}{x_{\\text{new}}} = \\cz{x}{x} \\cz{krok}{- \\cz{lr}{\\eta}\\cdot\\cz{grad}{f'(x)}}",
    "\\cz{f}{f(x) = x^2} \\;\\Rightarrow\\; \\cz{grad}{f'(x) = 2x} \\;\\Rightarrow\\; x_{\\text{new}} = \\cz{mnoz}{(1-2\\eta)}\\cdot x"
   ],
   "legenda": [
    [
     null,
     null,
     "the position of the ball = the model's weight (dots on the parabola)"
    ],
    [
     null,
     null,
     "gradient = the slope of the side (red tangent); for x² it is 2x"
    ],
    [
     null,
     null,
     "learning rate — the fraction of the slope by which we move (the length of the arrows)"
    ],
    [
     null,
     null,
     "the whole step; minus = down the slope, against the gradient (gold arrows)"
    ],
    [
     null,
     null,
     "multiplier: |…| &lt; 1 → converges, &gt; 1 → diverges"
    ],
    [
     null,
     null,
     "the error — the parabola and the bottom bar"
    ]
   ],
   "python": "def f(x): return x ** 2  #@f\ndef gradient(x): return 2 * x  #@grad\nx = {{x0}}  #@start\neta = {{eta}}  #@lr\nfor step in range({{N}}):\n    x = x - eta * gradient(x)   # a step DOWN the slope  #@krok x\nprint(f\"x = {x:.4f}, f(x) = {f(x):.4f}\")\n#> x = {{xN_petla|4}}, f(x) = {{fN_petla|4}}"
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>η ≤ 0.5</b>: calm rolling down — safe, but with a very small η you need many steps (epochs)."
    },
    {
     "html": "<b>0.5 &lt; η &lt; 1</b>: a zigzag across the bottom; it gets there, but nervously. In real models this is a signal to reduce η."
    },
    {
     "html": "<b>η ≥ 1</b>: bouncing or diverging — the error does not fall, in network training you will see <code>nan</code>. Reduce η (usually 10×)."
    }
   ],
   "praktyka": "<b>In DA/ML practice:</b> <code>SGDRegressor</code>/<code>SGDClassifier</code> (the <code>eta0</code> parameter), <code>MLPClassifier(learning_rate_init=…)</code>, in Keras <code>optimizers.Adam(learning_rate=…)</code>. <b>Right after this concept:</b> feature scaling (<code>StandardScaler</code>) — without it the “bowl” is stretched and the steps zigzag; the learning curve (error after each epoch, like the bottom bar); mini-batch / SGD (the gradient computed from part of the data). <i>Next:</i> neural networks — there are thousands of weights, but the rule is the same: w ← w − η · gradient."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Set η so that the ball hits the bottom in one step.",
    "stan": "η = {{eta}} · after the 1st step x = {{x1|3}}",
    "ok": "One step and the bottom!",
    "podpowiedz": "The multiplier 1 − 2η must be 0."
   },
   {
    "tresc": "<b>B.</b> Set the start x₀ = 5 and η = 0.05, and then pick the <i>smallest</i> number of steps at which |x| &lt; 0.5.",
    "stan": "x₀ = {{x0}} · η = {{eta}} · steps {{N}} · |x| = {{xN_abs|3}}",
    "ok": "Exactly that many steps are needed.",
    "podpowiedz": "Each step multiplies x by 0.9. How many times do you have to multiply 5 by 0.9 to get below 0.5?"
   },
   {
    "tresc": "<b>C.</b> Start x = 4, η = 0.25, f(x) = x². What is x after one step?",
    "wyjasnienie": "Gradient 2 · 4 = 8; step η · 8 = 2; x = 4 − 2 = 2 (that is, the multiplier 1 − 2 · 0.25 = 0.5)."
   }
  ]
 },
 "metoda-ml-regularyzacja-1": {
  "zajawka": "the alpha slider: the weights shrink, loss = error + penalty",
  "lead": "Six flats and two features that say almost the same thing: the measured floor area (x₁) and the floor area from the listing (x₂). Ordinary regression gives strange weights: +2.61 and −0.61. Ridge adds a “bill for large weights” — the alpha slider says how expensive that bill is.",
  "przewidz": {
   "pytanie": "We set a huge alpha = 1000. What will happen to the weights?",
   "opcje": [
    "nothing — the data is the same",
    "both weights will drop almost to zero",
    "one weight will drop to zero, the other will grow"
   ],
   "wyjasnienie": "With alpha = 1000 the weights are {{w1|3}} and {{w2|3}}: the penalty for large weights is so expensive that it “pays off” for the model to know almost nothing (R² = {{r2|2}}). Single weights are pulled to zero by Lasso (L1), not by Ridge."
  },
  "obraz_tytul": "move alpha",
  "obraz_opis": "The regularization path: the weights as a function of alpha, and the loss bar = error + penalty",
  "podpis": "On the left, the <b>regularization path</b>: <b class=\"k-niebieski\">w₁</b> and <b class=\"k-pomaranczowy\">w₂</b> for each alpha (axis on a log scale; “0” = ordinary regression), the dashed line = your alpha. On the right (on a phone, below) the loss bar: <b class=\"k-niebieski\">error</b> + <b class=\"k-zloty-ciemny\">penalty</b>.",
  "kontrolki": [
   {
    "etykieta": "alpha (strength of the penalty)"
   }
  ],
  "liczby": [
   {
    "et": "weights w₁ · w₂"
   },
   {
    "et": "error Σ(y − ŷ)²",
    "pod": "training R² {{r2|3}}"
   },
   {
    "et": "penalty alpha · Σw²"
   },
   {
    "et": "loss = error + penalty",
    "pod": "the penalty is {{udzial_kary|0}}% of the loss"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>alpha = 0 → ordinary LinearRegression.</b> Weights {{w1|2}} and {{w2|2}}: the model “believes” small differences between the copies of floor area — one weight large, the other negative. The training error is the smallest ({{sse|3}}), but on new data such weights are unstable (overfitting)."
    },
    {
     "tekst": "<b>A weak brake.</b> The weights {{w1|2}} and {{w2|2}} are already getting closer, the error is almost unchanged ({{sse|3}})."
    },
    {
     "tekst": "<b>A sensible compromise.</b> The weights {{w1|2}} and {{w2|2}} are similar — the model splits the “credit” equally between the copies of floor area. Training R² is still {{r2|3}}."
    },
    {
     "tekst": "<b>The brake starts to hurt.</b> The weights have shrunk to {{w1|2}} and {{w2|2}}, training R² has dropped to {{r2|2}} — the model hits even the data it knows worse."
    },
    {
     "tekst": "<b>Too strong a brake — underfitting.</b> Weights {{w1|3}} and {{w2|3}}, training R² only {{r2|2}}. The model knows almost nothing: it predicts nearly just the mean."
    }
   ],
   "akapity": [
    "<b>The idea.</b> Ordinary regression looks for the weights that give the smallest error — at any cost. Ridge looks for the smallest <b>loss</b> = error + alpha · (w₁² + w₂²). Large weights cost something, so the model picks smaller, more sensible ones — even if the training error grows a little.",
    "<b>What you see.</b> Now alpha = {{alpha}}: weights {{w1|2}} and {{w2|2}}, error {{sse|3}}, penalty {{kara|3}}. On the regularization path: the further right, the closer both lines are to zero. First the “war” between the copies disappears (+2.61 and −0.61 → equal shares), then both weights shrink together.",
    "<b>Important.</b> Ridge shrinks the weights <i>towards</i> zero, but (almost) never to zero — both features stay in the model. Lasso can zero out a feature (penalty |w| instead of w²).",
    "<b>Conclusion.</b> alpha is the knob between overfitting (alpha ≈ 0, the weights go wild) and underfitting (huge alpha, weights ≈ 0). The best alpha is chosen with cross-validation (<code>RidgeCV</code>), and the features must be standardized first — otherwise the penalty punishes features for their units, not for their importance."
   ]
  },
  "biblioteka": {
   "intro": "The same in scikit-learn — the alpha from the slider goes into <code>Ridge(alpha=…)</code>:",
   "kod": "import numpy as np\nfrom sklearn.linear_model import Ridge\n\nX = np.array([[1, 1.2], [2, 1.8], [3, 3.1], [4, 4.2], [5, 4.8], [6, 6.1]])\ny = np.array([1.9, 4.2, 6.1, 7.8, 10.1, 12.1])\nmodel = Ridge(alpha={{alpha}}).fit(X, y)  #@alpha\nw1, w2 = model.coef_  #@w\nprint(f\"weights: {w1:.2f}  {w2:.2f}\")  #@w\n#> weights: {{w1|2}}  {{w2|2}}\nerror = ((y - model.predict(X)) ** 2).sum()  #@mse\npenalty = {{alpha}} * (w1 ** 2 + w2 ** 2)  #@kara alpha\nprint(f\"error {error:.3f} + penalty {penalty:.3f} = loss {error + penalty:.3f}\")\n#> error {{sse|3}} + penalty {{kara|3}} = loss {{strata|3}}\nprint(f\"R² = {model.score(X, y):.3f}\")\n#> R² = {{r2|3}}",
   "opis": "The intercept (<code>model.intercept_</code>) is not penalized. In <code>LogisticRegression</code> since sklearn 1.10 the same knob is also called <code>alpha</code>. In older code it is <code>C</code> = 1 / alpha there, so a smaller C = a stronger penalty."
  },
  "wzor": {
   "intro": "Note: in sklearn the error is the <b>sum</b> of the squared errors, not the mean. Textbooks often write MSE + α·Σw² — it is the same idea, only the scale of alpha differs.",
   "tex": [
    "\\text{loss} = \\cz{mse}{\\sum_i (y_i-\\hat{y}_i)^2} + \\cz{alpha}{\\alpha}\\cdot\\cz{kara}{\\sum_j w_j^2}"
   ],
   "legenda": [
    [
     null,
     null,
     "the training error (the blue part of the bar)"
    ],
    [
     null,
     null,
     "the strength of the penalty — the slider (the dashed line on the path)"
    ],
    [
     null,
     null,
     "the sum of squared weights; together with alpha = the gold part of the bar"
    ],
    [
     null,
     null,
     "the weights — the lines and dots on the regularization path"
    ]
   ],
   "python": "X = [[1, 1.2], [2, 1.8], [3, 3.1], [4, 4.2], [5, 4.8], [6, 6.1]]\ny = [1.9, 4.2, 6.1, 7.8, 10.1, 12.1]\nalpha = {{alpha}}  #@alpha\nn = len(y)\nm1, m2, my = sum(r[0] for r in X) / n, sum(r[1] for r in X) / n, sum(y) / n\nu = [r[0] - m1 for r in X]; v = [r[1] - m2 for r in X]; z = [t - my for t in y]   # centre the data\ns11 = sum(a * a for a in u); s12 = sum(a * b for a, b in zip(u, v)); s22 = sum(b * b for b in v)\ns1y = sum(a * c for a, c in zip(u, z)); s2y = sum(b * c for b, c in zip(v, z))\nA, D = s11 + alpha, s22 + alpha        # (XᵀX + alpha·I) — alpha added to the diagonal  #@alpha\ndet = A * D - s12 * s12\nw1 = (D * s1y - s12 * s2y) / det  #@w\nw2 = (A * s2y - s12 * s1y) / det  #@w\nprint(f\"weights: {w1:.2f}  {w2:.2f}\")\n#> weights: {{w1_py|2}}  {{w2_py|2}}",
   "po": "Without alpha (alpha = 0) this is the ordinary regression equation. Adding alpha to the diagonal does two things: it shrinks the weights and “repairs” the system when the features are almost the same (det stops being close to zero)."
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>alpha ≈ 0</b>: ordinary regression; with similar features the weights go wild (overfitting, instability)."
    },
    {
     "html": "<b>Moderate alpha</b>: the weights are sensible and stable, the training error almost unchanged — usually the best results on new data."
    },
    {
     "html": "<b>Too large alpha</b>: the weights are squeezed to zero, the model does not hit even the training data (underfitting)."
    }
   ],
   "praktyka": "<b>In practice:</b> <code>Ridge(alpha=…)</code>, in networks <code>MLPClassifier(alpha=…)</code>, in logistic regression since sklearn 1.10 also <code>alpha</code> (formerly <code>C</code>). <b>Right after:</b> standardizing the features before the penalty (<code>make_pipeline(StandardScaler(), Ridge())</code>), choosing alpha with validation (<code>RidgeCV(alphas=[0.1, 1, 10, 100])</code> or <code>GridSearchCV</code>), comparison with <code>Lasso</code> (zeroes out features) and <code>ElasticNet</code>. <i>Next:</i> the bias–variance trade-off and validation curves."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Find an alpha at which the two weights differ by less than 0.1, and the training R² is still at least 0.95.",
    "ok": "This is what a good compromise looks like.",
    "podpowiedz": "Too small an alpha — the weights differ; too large — R² falls. Look in the middle."
   },
   {
    "tresc": "<b>B.</b> Set the smallest alpha at which the training R² falls below 0.5 (underfitting).",
    "ok": "From this alpha on the model stops knowing anything at all.",
    "podpowiedz": "Look at the “training R²” number under the error."
   },
   {
    "tresc": "<b>C.</b> Weights w = [3, 4], alpha = 2. What is the penalty alpha · Σw²?",
    "wyjasnienie": "Σw² = 3² + 4² = 9 + 16 = 25; penalty = 2 · 25 = 50."
   }
  ]
 },
 "pojecie-rownanie-bellmana": {
  "zajawka": "a 4×4 lake: the value of a cell V(s) = max over moves [reward + γ·V(next cell)], computed sweep after sweep (value iteration)",
  "lead": "A robot stands on a frozen lake. There is a treasure in the corner and holes in the ice on the way. How much is each cell worth? As much as the robot will collect if it plays best from here. The Bellman equation computes this from the end: the cell next to the treasure is worth almost as much as the treasure, the cell further away a bit less. It is enough to look one move ahead.",
  "przewidz": {
   "pytanie": "You set γ = 0 (only the reward for this one move counts). What will the value of the start be?",
   "opcje": [
    null,
    "0.59"
   ],
   "wyjasnienie": "The start has {{v_start|2}}. With γ = 0 only the cell right next to the treasure gets a value (cell 14: 1.00). The rest see only the reward for one move, and it is 0 — the robot does not know where to go."
  },
  "obraz_tytul": "change γ and the penalty per step, click a cell",
  "obraz_opis": "A lake of 4 by 4 cells: in every cell its value and an arrow of the best move, a gold path from the start to the treasure; next to it a chart of the start value after the following sweeps",
  "podpis": "The number in a cell = its value V(s); the more <b class=\"k-zielony\">green</b>, the more it is worth, <b class=\"k-czerwony\">red</b> = negative. The arrow = the best move. <b>Gold path</b> = the robot without randomness from the start (dashed when it does not reach the treasure). Gold frame = the chosen cell, at its edges the four candidates r + γ·V(s′). Next to it: the <b class=\"k-niebieski\">start value</b> after the following sweeps.",
  "kontrolki": [
   {
    "etykieta": "γ (discount)"
   },
   {
    "etykieta": "reward per step"
   },
   {
    "etykieta": "sweeps"
   },
   {
    "etykieta": "↺ back to the start"
   }
  ],
  "liczby": [
   {
    "pod": "after {{k}} sweeps; the numbers stop changing from sweep {{k_zb_txt}}"
   },
   {
    "et": "cell {{pole}}: V = max",
    "pod": "best move: {{ruch_naj}}"
   },
   {
    "et": "the best move written out",
    "pod": "r + γ·V(s′), s′ = cell {{s_naj}}"
   },
   {
    "et": "robot without randomness",
    "pod": "cells from the start"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>This is not the end yet.</b> After {{k}} sweeps the value of the treasure has not reached all cells. The numbers stop changing only after {{k_zb_txt}} sweeps."
    },
    {
     "tekst": "<b>γ = 0: the robot sees only one move ahead.</b> Only the cell next to the treasure has a value. Everywhere else all moves are equal, so the robot stands by the wall."
    },
    {
     "tekst": "<b>A penalty of {{krok}} per step is too big.</b> The long way to the treasure costs more than the treasure gives. The robot prefers to end the game quickly in a hole — it does exactly what you pay for."
    },
    {
     "tekst": "<b>Every cell has 1.</b> With γ = 1 and no penalty per step, a treasure in 2 moves and in 200 moves is worth the same. The robot is in no hurry — it may even stand still."
    },
    {
     "tekst": "<b>The robot reaches the treasure in {{ruchy}} moves.</b> The start value {{v_start|2}} is the treasure reward reduced by γ at every step of the way (and by the penalty per step)."
    },
    {
     "tekst": "<b>The robot without randomness does not reach the treasure.</b> On some cell several moves have the same value, and the first of them leads into a wall."
    }
   ],
   "akapity": [
    "<b>Meaning.</b> The value of a cell V(s) says how much reward the robot will collect if it starts here and then plays best. Here the start has {{v_start|2}}, and cell {{pole}} has {{v_pole|2}}.",
    "<b>One move ahead.</b> For each move you calculate: the reward now plus γ times the value of the cell you land on. The value of the cell is the best of the four results. Cell {{pole}}: {{kandydaci_txt}}.",
    "<b>Value iteration.</b> At the start all cells have 0. Every sweep recalculates all cells from the numbers of the previous sweep. The value of the treasure moves back by one cell per sweep — here the numbers stop after {{k_zb_txt}} sweeps.",
    "<b>Knobs.</b> γ = {{gamma}} says how much a reward that comes later counts. The reward per step ({{krok}}) is added to every move: a negative one hurries the robot, but a too big one spoils the goal."
   ]
  },
  "biblioteka": {
   "intro": "The whole board at once in NumPy: a transition table <code>next_cell</code> (cell × move), a reward table and one line per sweep — <code>Q = rewards + gamma * V[next_cell]</code>, then the maximum over moves:",
   "kod": "import numpy as np\n\nlake = \"SFFFFHFHFFFHHFFG\"   # 4×4 row by row: S start, H hole, G treasure\nmoves = [(0, -1), (1, 0), (0, 1), (-1, 0)]   # left, down, right, up\ngamma, step = {{gamma_py}}, {{krok_py}}  #@gamma r\n\nnext_cell = np.zeros((16, 4), dtype=int)\nrewards = np.zeros((16, 4))\nfor cell in range(16):\n    row, column = divmod(cell, 4)\n    for move, (dr, dc) in enumerate(moves):\n        new_row = min(max(row + dr, 0), 3)\n        new_column = min(max(column + dc, 0), 3)\n        next_cell[cell, move] = new_row * 4 + new_column  #@vs\n        rewards[cell, move] = 1.0 if lake[next_cell[cell, move]] == \"G\" else step  #@r\nterminal = np.array([letter in \"HG\" for letter in lake])\n\nV = np.zeros(16)\nfor sweep in range({{k}}):  #@iter\n    Q = rewards + gamma * V[next_cell]  #@q gamma vs r\n    V = np.where(terminal, 0.0, Q.max(axis=1))  #@max V\nfor grid_row in V.reshape(4, 4):  #@V\n    print(\" \".join(f\"{v:6.2f}\" for v in grid_row))  #@V\n#> {{v0}}\n#> {{v1}}\n#> {{v2}}\n#> {{v3}}\nQ = rewards + gamma * V[next_cell]  #@q\nprint(f\"Q[{{pole}}] =\", \" \".join(f\"{q:.2f}\" for q in Q[{{pole}}]))  #@q\n#> Q[{{pole}}] = {{q_txt}}\ncell, path = 0, [0]\nwhile not terminal[cell] and len(path) <= 16:  #@max\n    cell = int(next_cell[cell, Q[cell].argmax()])  #@max\n    path.append(cell)\nprint(\"path:\", path)  #@max\n#> path: {{droga_txt}}",
   "opis": "<code>V[next_cell]</code> is fancy indexing: a 16 × 4 array with the values of the cells each move leads to. <code>Q.max(axis=1)</code> picks the best move in every row, and <code>np.where(terminal, 0.0, …)</code> sets the holes and the treasure to zero. In the Gymnasium library the same board has its transition table in <code>env.unwrapped.P</code>."
  },
  "wzor": {
   "intro": "The value of a cell is the best of the moves: the reward now plus γ times the value of the cell you land on. Value iteration repeats this for all cells until the numbers stop changing:",
   "legenda": [
    [
     null,
     null,
     "the value of a cell: how much reward you will collect from here, playing best"
    ],
    [
     null,
     null,
     "the best of the four moves (the arrow in the picture)"
    ],
    [
     null,
     null,
     "the reward for a move: 1 for stepping onto the treasure, otherwise the reward per step"
    ],
    [
     null,
     null,
     "the discount: how much a reward one move later counts"
    ],
    [
     null,
     null,
     "the value of the cell you land on (hole and treasure: 0 — the game ends)"
    ],
    [
     null,
     null,
     "the result of one move: r + γ·V(s′) — the same thing Q-learning computes"
    ],
    [
     null,
     null,
     "the values after k sweeps (all zeros at the start)"
    ]
   ],
   "python": "lake = \"SFFFFHFHFFFHHFFG\"\ngamma, step = {{gamma_py}}, {{krok_py}}  #@gamma r\n\n\ndef go(cell, move):\n    dr, dc = [(0, -1), (1, 0), (0, 1), (-1, 0)][move]\n    new_row = min(max(cell // 4 + dr, 0), 3)\n    new_column = min(max(cell % 4 + dc, 0), 3)\n    new_cell = new_row * 4 + new_column  #@vs\n    reward = 1.0 if lake[new_cell] == \"G\" else step  #@r\n    return new_cell, reward\n\n\nV = [0.0] * 16\nfor sweep in range({{k}}):  #@iter\n    old = V[:]\n    for cell in range(16):\n        if lake[cell] in \"HG\":\n            continue\n        candidates = []\n        for move in range(4):\n            new_cell, reward = go(cell, move)\n            candidates.append(reward + gamma * old[new_cell])  #@q r gamma vs\n        V[cell] = max(candidates)  #@max V\ncell = {{pole}}\nfor move, name in enumerate([\"left\", \"down\", \"right\", \"up\"]):\n    new_cell, reward = go(cell, move)\n    result = reward + gamma * V[new_cell]  #@q\n    print(f\"{name:5} -> {new_cell:2}: {reward:.2f} + {gamma} * {V[new_cell]:.2f} = {result:.2f}\")  #@q\n#> {{k0}}\n#> {{k1}}\n#> {{k2}}\n#> {{k3}}\nprint(f\"V(start) = {V[0]:.2f}\")  #@V\n#> V(start) = {{v_start_py}}",
   "po": "When the numbers stop changing, the left and the right side of the equation are equal — this is the \"solution\" of the Bellman equation. Q-learning does the same without knowing the board: instead of computing all moves at once, it corrects one number after every real move of the robot."
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>Small γ (below 0.5):</b> the robot is \"short-sighted\". A reward 5 moves away is worth less than 0.06 of a reward now, so a distant treasure means almost nothing."
    },
    {
     "html": "<b>γ from 0.5 to 0.99 (most often 0.9–0.99):</b> the typical setting. The whole way counts, and a shorter way still wins, because every step reduces the reward by γ."
    },
    {
     "html": "<b>γ = 1:</b> a reward 200 moves away is worth as much as now. It works only when the game surely ends, and a penalty per step forces the hurry."
    }
   ],
   "praktyka": "<b>In RL practice:</b> value iteration needs to know the board (where each move leads and what the reward is). When you do not know it, the same formula is computed from trials: Q-learning and SARSA correct the table after every move, and DQN replaces the table with a neural network. All of them have the same target inside: r + γ·V(s′)."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> With γ = 0.9 find the strongest penalty per step at which the robot still goes to the treasure (and not into a hole).",
    "stan": "γ {{gamma}} · penalty {{krok}} · {{droga_txt}}",
    "ok": "With a penalty of −0.2 the robot still goes to the treasure (start {{v_start|2}}). With −0.3 it prefers a hole: 6 steps cost more than the treasure gives after γ⁵.",
    "podpowiedz": "Lower the reward per step from 0 downwards and watch the gold path."
   },
   {
    "tresc": "<b>B.</b> Set γ and the reward per step so that every ice cell has a value of exactly 1.",
    "stan": "smallest value {{v_min|2}}, largest {{v_max|2}}",
    "ok": "γ = 1 and a reward per step of 0: the treasure is worth 1 whatever the distance. The arrows no longer show a path — every one is equally good.",
    "podpowiedz": "Neither the discount nor the penalty may reduce the reward."
   },
   {
    "tresc": "<b>C.</b> γ = 0.5, reward per step 0. The cell next to the treasure has a value of 1. The start is 6 moves from the treasure. What is V(start)?",
    "wyjasnienie": "Every move further from the treasure multiplies the value by γ: 1 → 0.5 → 0.25 → … The start is 5 moves further than the cell next to the treasure, so V = 0.5⁵ = 0.03125.",
    "podpowiedz": "Count from the cell next to the treasure: every cell further is times γ."
   }
  ]
 },
 "metoda-pd-median": {
  "zajawka": "salaries in a small company and the CEO: the mean is the balance point, the median is the middle of the queue",
  "lead": "Seven employees of a small company earn from 3 to 7 thousand PLN. \"The typical salary\" — but which number should describe it? The mean is the point where a seesaw with the people on it would balance. The median is the person standing in the middle of a queue lined up from the lowest paid to the highest paid.",
  "przewidz": {
   "pytanie": "A CEO with a salary of 60 thousand PLN joins the company. What changes more?",
   "opcje": [
    "the mean",
    "the median",
    "both the same"
   ],
   "wyjasnienie": "The mean jumped from 4.86 to <b>{{sr|2}}</b> thousand PLN, while the median barely moves: 5 → <b>{{med|1}}</b>. Now {{ponizej}} of {{n}} people earn less than \"the mean\"."
  },
  "obraz_tytul": "drag the salaries (dots), add the CEO",
  "obraz_opis": "Salaries on an axis, the median as a dashed line and the mean as a triangle — the balance point",
  "podpis": "<b class=\"k-czarny\">Black dots</b> = employees' salaries (you drag them with the mouse), <b class=\"k-czerwony\">red</b> (after ticking \"add the CEO\") = the CEO. <b class=\"k-zloty-ciemny\">Gold triangle</b> = the mean, the pivot of the seesaw: a far-away dot \"outweighs\" the others like a heavy person at the end of the plank. <b class=\"k-niebieski\">Blue line</b> = the median: as many dots on the left as on the right, no matter how far away they are.",
  "kontrolki": [
   {
    "etykieta": "add the CEO"
   },
   {
    "etykieta": "CEO's salary",
    "jednostka": " k"
   }
  ],
  "liczby": [
   {
    "et": "mean x̄",
    "pod": "thousand PLN"
   },
   {
    "et": "median",
    "pod": "thousand PLN"
   },
   {
    "et": "mean − median",
    "pod": "{{rel_proc|0}}% of the median"
   },
   {
    "et": "earn less than the mean",
    "w": "{{ponizej}} of {{n}}",
    "pod": "{{ponizej_proc|0}}% of people"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>Mean ≈ median</b> ({{sr|2}} and {{med|2}}). The salaries are roughly symmetric — both numbers say the same thing, you can report the mean."
    },
    {
     "tekst": "<b>The mean is misleading.</b> It is {{diff|2}} thousand PLN ({{rel_proc|0}}%) higher than the median, because a few large values pull it up. {{ponizej}} of {{n}} people earn less than \"the mean\" — the median {{med|2}} describes a typical salary better."
    },
    {
     "tekst": "<b>The mean is too low.</b> It is {{diff_abs|2}} thousand PLN lower than the median, because a few very small values pull it down. The median {{med|2}} describes a typical case better."
    },
    {
     "tekst": "<b>Slight right skew.</b> The mean ({{sr|2}}) is higher than the median ({{med|2}}) — a few larger salaries pull it up."
    },
    {
     "tekst": "<b>Left skew.</b> The mean ({{sr|2}}) is lower than the median ({{med|2}}) — a few very small values pull it down."
    }
   ],
   "akapity": [
    "<b>The idea.</b> The mean splits the <i>sum</i> equally: if everyone put their salary into a common pot and split it among {{n}} people, each would get {{sr|2}} thousand PLN. The median is the salary of the person in the middle of the queue ({{srodek_txt}}): half earn that much or less, half earn that much or more.",
    "<b>Why does one large value mess up the mean so much?</b> Because its whole size goes into the sum. For the median only the <i>place in the queue</i> counts: a CEO with 25 thousand and with 60 thousand stands at the end all the same — the median does not move. We say the median is <b>robust</b> to outliers.",
    "<b>How to read it.</b> A mean clearly above the median = a distribution \"with a long right tail\" (salaries, flat prices, game sales, time on a website). Then the \"typical\" person earns the median rather than the mean. Right now the difference is {{diff|2}} thousand PLN.",
    "<b>Conclusion.</b> Always look at both numbers. When they are close — the data are symmetric. When the mean runs away — report the median (and check who is pulling it)."
   ]
  },
  "biblioteka": {
   "intro": "In NumPy and pandas these are two short functions — the numbers change together with the dots:",
   "kod": "import numpy as np\n\nsalaries = [{{dane}}]  #@xi\nprint(f\"mean: {np.mean(salaries):.2f}\")  #@sr\n#> mean: {{sr|2}}\nprint(f\"median: {np.median(salaries):.2f}\")  #@med\n#> median: {{med|2}}\nprint(\"below the mean:\", sum(p < np.mean(salaries) for p in salaries), \"of\", len(salaries))\n#> below the mean: {{ponizej}} of {{n}}",
   "opis": "In pandas it is the same: <code>df[\"salary\"].mean()</code> and <code>df[\"salary\"].median()</code>; in <code>df.describe()</code> the median is the <code>50%</code> row — compare it with <code>mean</code>."
  },
  "wzor": {
   "tex": [
    "\\cz{sr}{\\bar{x}} = \\frac{1}{\\cz{n}{n}}\\sum_{i=1}^{n} \\cz{xi}{x_i} \\qquad \\cz{med}{\\text{median}} = \\begin{cases} \\cz{sort}{x_{((n+1)/2)}} & n \\text{ odd} \\\\ \\tfrac{1}{2}\\left(\\cz{sort}{x_{(n/2)} + x_{(n/2+1)}}\\right) & n \\text{ even} \\end{cases}",
    "\\bar{x} = \\frac{ {{sumtxt}} }{ {{n}} } = {{sr|2}} \\qquad \\text{median} = {{med|2}}"
   ],
   "legenda": [
    [
     null,
     null,
     "one person's salary (a dot)"
    ],
    [
     null,
     null,
     "number of people"
    ],
    [
     null,
     null,
     "the mean — the balance point (triangle)"
    ],
    [
     null,
     null,
     "the k-th value AFTER SORTING (the \"sorted\" strip)"
    ],
    [
     null,
     "\\text{median}",
     "the value from the middle of the queue (blue line)"
    ]
   ],
   "python": "salaries = [{{dane}}]  #@xi\nn = len(salaries)  #@n\nmean = sum(salaries) / n  #@sr\ns = sorted(salaries)                      # queue from the smallest  #@sort\nif n % 2 == 1:\n    median = s[n // 2]                    # exactly the middle one  #@med\nelse:\n    median = (s[n // 2 - 1] + s[n // 2]) / 2   # mean of the two middle ones  #@med\nprint(f\"{mean:.2f} {median:.2f}\")\n#> {{sr|2}} {{med|2}}"
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>Mean ≈ median</b>: symmetric data. Report the mean with the standard deviation."
    },
    {
     "html": "<b>Difference 5–25%</b>: a clear skew. Report both numbers and look at a histogram or a boxplot."
    },
    {
     "html": "<b>Difference &gt; 25%</b>: the mean does not describe a typical case. Report the median and the interquartile range (IQR), look for outliers."
    }
   ],
   "praktyka": "<b>In DA practice:</b> the first glance at a column is <code>df.describe()</code> — compare <code>mean</code> with <code>50%</code>. Missing values in a skewed column are usually filled with the median (<code>fillna(df[k].median())</code>, <code>SimpleImputer(strategy=\"median\")</code>), because the mean would be too high. <b>In ML</b> a skewed target (prices, sales) is often log-transformed before training (<code>np.log1p</code>), so that a few huge values do not rule the model. A fun fact for later: the mean is the number with the smallest squared error (MSE), and the median — the smallest absolute error (MAE). <i>Next:</i> boxplot and IQR, standard deviation, the normal distribution."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Add the CEO and set the CEO's salary so that the mean is at least 5 thousand PLN higher than the median.",
    "stan": "mean {{sr|2}} · median {{med|2}} · difference {{diff|2}}",
    "ok": "One person moved the mean!",
    "podpowiedz": "Tick \"add the CEO\" and move the CEO's salary slider to the right."
   },
   {
    "tresc": "<b>B.</b> Without the CEO, set the salaries so that the mean is EXACTLY equal to the median, but not all salaries are the same.",
    "stan": "mean {{sr|2}} · median {{med|2}}",
    "ok": "Symmetry = mean and median together.",
    "podpowiedz": "Place the dots symmetrically around the middle one, e.g. 3, 4, 5, 5, 5, 6, 7."
   },
   {
    "tresc": "<b>C.</b> Work out in your head the median of the numbers 2, 9, 4, 7.",
    "wyjasnienie": "After sorting: 2, 4, 7, 9. There are 4 numbers (an even count), so the median is the mean of the two middle ones: (4 + 7) ÷ 2 = 5.5. The mean here is 22 ÷ 4 = 5.5 — the same by coincidence.",
    "podpowiedz": "Sort first. With an even count, take the two middle ones."
   }
  ]
 },
 "metoda-viz-plt-boxplot": {
  "zajawka": "11 parcels: quartiles, box, whiskers and the 1.5·IQR rule — drag the late parcel",
  "lead": "Eleven parcels took from 2 to 18 days. A boxplot sums them up in one picture: the box is the \"middle half\" of the parcels, the line inside is the median, and the whiskers reach the farthest parcels that are not yet \"suspicious\". Everything beyond that — the outlier dots.",
  "przewidz": {
   "pytanie": "One parcel took 18 days, typically 3–7. Where will it be on the boxplot?",
   "opcje": [
    "at the end of the whisker",
    "as a separate dot beyond the whisker",
    "inside the box"
   ],
   "wyjasnienie": "The whisker limit is Q3 + 1.5 · IQR = {{q3|2}} + 1.5 · {{iqr|2}} = {{gora|2}} days. The parcel with 18 days is farther away, so the whisker ends at {{hi_w}}, and the parcel itself is an outlier dot."
  },
  "obraz_tytul": "drag the parcels (dots at the bottom), change the whisker length",
  "obraz_opis": "A boxplot of delivery times with quartiles, whiskers, 1.5·IQR limits and the data dots below",
  "podpis": "<b>The box</b> from Q1 to Q3 = the middle 50% of parcels (its width is the IQR). <b class=\"k-niebieski\">Blue line</b> = the median. <b>Whiskers</b> — up to the last parcel within the limits (red dashed lines). <b class=\"k-czerwony\">Red circles</b> = outliers. At the bottom the same parcels as dots.",
  "kontrolki": [
   {
    "etykieta": "whisker length (× IQR)"
   },
   {
    "etykieta": "↺ back to 11 parcels"
   }
  ],
  "liczby": [
   {
    "et": "Q1 · median · Q3",
    "pod": "days"
   },
   {
    "pod": "the middle half of the parcels"
   },
   {
    "et": "limits ({{whis}} · IQR)",
    "pod": "whiskers: {{lo_w}} … {{hi_w}} days"
   },
   {
    "et": "outliers"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>No outliers.</b> All parcels fit within the limits {{dol|1}} … {{gora|1}} days — the whiskers reach the extreme parcels ({{lo_w}} and {{hi_w}})."
    },
    {
     "tekst": "<b>Many outliers ({{n_out}}): {{out_pl}}.</b> With so many \"suspicious\" ones it is more likely a second group of data than single errors (e.g. another carrier) — split the data into groups."
    },
    {
     "tekst": "<b>Outliers: {{out_pl}}.</b> They lie beyond the limit of {{gora|1}} (or below {{dol|1}}) days. Check what happened to them: a data error or a real delay?"
    }
   ],
   "akapity": [
    "<b>The idea.</b> Quartiles split the sorted parcels into four equal parts: ¼ took no longer than Q1 = {{q1|1}} days, half — no longer than the median {{med|1}}, ¾ — no longer than Q3 = {{q3|1}}. The box is the middle half: <b>IQR = {{iqr|2}}</b> days. The narrower the box, the more predictable the delivery.",
    "<b>Where does the limit come from?</b> From the edge of the box we measure {{whis}} × IQR = {{ramie|2}} days in both directions: {{q1|1}} − {{ramie|2}} = {{dol|2}} and {{q3|1}} + {{ramie|2}} = {{gora|2}}. The whisker does not end at the limit, but at the <i>last parcel</i> that fits within it ({{lo_w}} and {{hi_w}} days).",
    "<b>Why quartiles and not the standard deviation?</b> The parcel with 18 days pushes up the mean and the deviation, but barely moves the quartiles — only its place in the queue counts. That is why the IQR rule catches outliers well even when the outliers themselves \"spoil\" the mean.",
    "<b>Shape.</b> Now: {{skos}}."
   ]
  },
  "biblioteka": {
   "intro": "Quartiles are computed by <code>np.percentile</code> (or <code>df[k].quantile</code> in pandas — the same method):",
   "kod": "import numpy as np\n\ndays = np.array([{{dane}}])  #@xi\nq1, median, q3 = np.percentile(days, [25, 50, 75])  #@q med\niqr = q3 - q1  #@iqr\nlow, high = q1 - {{whis}} * iqr, q3 + {{whis}} * iqr  #@gr\nprint(f\"Q1={q1:.2f} median={median:.2f} Q3={q3:.2f} IQR={iqr:.2f}\")\n#> Q1={{q1|2}} median={{med|2}} Q3={{q3|2}} IQR={{iqr|2}}\nprint(f\"limits: {low:.2f} … {high:.2f}\")  #@gr\n#> limits: {{dol|2}} … {{gora|2}}\nprint(\"outliers:\", days[(days < low) | (days > high)].tolist())  #@out\n#> outliers: {{out_txt}}",
   "opis": "The chart itself: <code>plt.boxplot(days, whis={{whis}})</code> or <code>sns.boxplot(x=days, whis={{whis}})</code> — <code>whis</code> is exactly the \"whisker length\" slider (1.5 by default). In pandas: <code>q1, q3 = df[\"days\"].quantile([0.25, 0.75])</code>."
  },
  "wzor": {
   "tex": [
    "\\cz{iqr}{\\mathrm{IQR}} = \\cz{q}{Q_3 - Q_1}\\qquad \\cz{gr}{\\text{limits}} = \\left[\\,Q_1 - \\cz{k}{ {{whis}} }\\cdot\\mathrm{IQR},\\;\\; Q_3 + \\cz{k}{ {{whis}} }\\cdot\\mathrm{IQR}\\,\\right]"
   ],
   "legenda": [
    [
     null,
     null,
     "quartiles: ¼ and ¾ of the way along the sorted list (edges of the box)"
    ],
    [
     null,
     null,
     "interquartile range = width of the box"
    ],
    [
     null,
     null,
     "whisker multiplier (slider); 1.5 is Tukey's convention, 3 = only \"extreme\" outliers"
    ],
    [
     null,
     null,
     "limits (red lines); beyond them = an outlier"
    ],
    [
     null,
     "\\text{median}",
     "the line inside the box"
    ]
   ],
   "python": "days = [{{dane}}]  #@xi\ns = sorted(days)\ndef percentile(s, q):\n    pos = (len(s) - 1) * q / 100          # place on the sorted list  #@q\n    i = int(pos)\n    if i + 1 == len(s):\n        return s[i]\n    return s[i] + (s[i + 1] - s[i]) * (pos - i)   # between two neighbours  #@q\nq1, q3 = percentile(s, 25), percentile(s, 75)  #@q\niqr = q3 - q1  #@iqr\nlow, high = q1 - {{whis}} * iqr, q3 + {{whis}} * iqr  #@gr\nprint(f\"{q1:.2f} {q3:.2f} {iqr:.2f} {low:.2f} {high:.2f}\")\n#> {{q1|2}} {{q3|2}} {{iqr|2}} {{dol|2}} {{gora|2}}\nprint([x for x in days if x < low or x > high])  #@out\n#> {{out_txt}}"
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>No outliers</b>: \"well-behaved\" data — you can describe them with the median and IQR or with the mean and standard deviation."
    },
    {
     "html": "<b>1–2 outliers</b>: check each one. A typing error (e.g. 180 instead of 18) — fix it or remove it; a real case — keep it, but report the median instead of the mean."
    },
    {
     "html": "<b>Many outliers</b>: more likely a separate group (another carrier, another region) — split the data into groups (<code>sns.boxplot(x=\"carrier\", y=\"days\")</code>) or use a log scale."
    }
   ],
   "praktyka": "<b>In DA practice:</b> boxplots by category (<code>sns.boxplot(data=df, x=\"category\", y=\"value\")</code>) are the quickest way to compare many groups at once, and the IQR rule (<code>df[(df.x &lt; low) | (df.x &gt; high)]</code>) is the standard outlier filter in EDA. <b>In ML:</b> outliers can skew linear regression and scaling — then use <code>RobustScaler</code> (it scales with the median and IQR instead of the mean and deviation) or clipping <code>np.clip(x, low, high)</code>. <i>Next:</i> percentiles and quantiles (<code>pd.qcut</code>), the z-score as a second outlier rule."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> With a 1.5 · IQR whisker, set the parcels so that there are EXACTLY 2 outliers.",
    "stan": "outliers: {{n_out}} ({{out_pl}})",
    "ok": "Two dots beyond the whisker!",
    "podpowiedz": "Drag one more parcel far to the right (e.g. to 25 days) or to the left."
   },
   {
    "tresc": "<b>B.</b> Without moving the parcels (↺), find the shortest whisker at which the parcel with 18 days stops being an outlier.",
    "stan": "whisker {{whis}} · IQR, limit {{gora|1}}, outliers: {{n_out}}",
    "ok": "Only at 4 · IQR: the limit 6.5 + 4 · 3 = 18.5 days reaches past the parcel with 18 days. At 3 · IQR (limit 15.5) it is still an outlier — it really is a far-away parcel.",
    "podpowiedz": "Move the \"whisker length\" slider to the right and watch when the red line passes the dot at 18."
   },
   {
    "tresc": "<b>C.</b> Work it out in your head: the numbers 1, 2, 3, 4, 5, 6, 7, 8, 9. What is the IQR?",
    "wyjasnienie": "9 numbers: Q1 at position (9 − 1) · ¼ + 1 = 3 → value 3; Q3 at position 7 → value 7. IQR = 7 − 3 = 4. Limits: 3 − 6 = −3 and 7 + 6 = 13 — nothing is an outlier.",
    "podpowiedz": "Q1 = ¼ of the way along the sorted list, Q3 = ¾ of the way."
   }
  ]
 },
 "metoda-28-rozklad-normalny-i-ciaglosc-1": {
  "zajawka": "coffee pack weights: the bell, μ and σ, area under the curve = share of packs (cdf), z-score",
  "lead": "A machine packs coffee: 250 g on average, but every pack weighs a bit differently — once 247, once 253. When it weighs thousands of them, a \"bell\" appears: most packs near the mean, fewer and fewer farther away. This shape is the normal distribution. It has only two controls: μ (where the centre is) and σ (how wide the bell is).",
  "przewidz": {
   "pytanie": "Mean 250 g, σ = 5 g. What share of packs weighs less than 245 g (that is, one σ less)?",
   "opcje": [
    "about 5%",
    "about 16%",
    "about 32%"
   ],
   "wyjasnienie": "The area of the red tail is <b>{{p_lo_proc|1}}%</b>. Between μ − σ and μ + σ lie about 68% of packs, so 32% is left for the two tails — 16% for each."
  },
  "obraz_tytul": "drag the limits a and b, change μ and σ",
  "obraz_opis": "A bell curve of pack weights with the area shaded below a, between a and b, and above b",
  "podpis": "Area under the curve = <b>share of packs</b> (the whole area = 100%). <b class=\"k-czerwony\">Red</b> — lighter than a, <b class=\"k-niebieski\">blue</b> — between a and b, <b class=\"k-zloty-ciemny\">gold</b> — heavier than b. <b class=\"k-zielony\">Green segment</b> = σ: at this point the curve changes its bend.",
  "kontrolki": [
   {
    "etykieta": "mean μ"
   },
   {
    "etykieta": "deviation σ"
   },
   {
    "etykieta": "show the 68–95–99.7 rule"
   }
  ],
  "liczby": [
   {
    "et": "lighter than a = {{a}} g",
    "pod": "≈ {{na1000_lo}} per 1000 packs"
   },
   {
    "et": "between a and b",
    "pod": "from {{a}} to {{b}} g"
   },
   {
    "et": "heavier than b = {{b}} g",
    "pod": "≈ {{na1000_hi}} per 1000 packs"
   },
   {
    "et": "z-score of the limits",
    "pod": "how many σ from the mean"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>Too many packs are too light: {{p_lo_proc|1}}%.</b> The limit a = {{a}} g lies only {{za_abs|2}} σ from the mean. To \"cheat\" the customer less often, you must raise the mean μ or reduce the spread σ (a better machine)."
    },
    {
     "tekst": "<b>{{p_lo_proc|2}}% are lighter than {{a}} g</b> — one in a hundred or a few in a hundred packs. Acceptable or not: it depends on what a complaint costs."
    },
    {
     "tekst": "<b>Almost no packs are too light: {{p_lo_proc|2}}%</b> (≈ {{na1000_lo}} per 1000). The limit a is {{za_abs|2}} σ below the mean — almost nothing lies that far in the tail of the bell."
    }
   ],
   "akapity": [
    "<b>The idea.</b> The bell tells you <i>how often</i> each weight occurs. The height of the curve is the \"density\" — not a share! The share of packs in some range is only the <b>area under the curve</b> above that range. Right now {{p_mid_proc|1}}% of packs fit between {{a}} and {{b}} g.",
    "<b>μ shifts, σ stretches.</b> Changing μ shifts the whole bell right or left, the shape stays. A larger σ = a wider and lower bell (the area must stay 100%), so more packs escape into the tails.",
    "<b>The z-score — a common ruler.</b> z = (x − μ) ÷ σ tells you how many standard deviations a given weight lies from the mean. Limit a: {{za_txt}}; limit b: {{zb_txt}}. For every normal distribution the same z give the same areas: |z| = 1 → 68% in the middle, |z| = 2 → 95%, |z| = 3 → 99.7%.",
    "<b>Conclusion.</b> Knowing only μ and σ, you can compute the share of anything: how many packs are too light, how many customers wait longer than 10 minutes. Provided the data really have a bell shape — check it with a histogram."
   ]
  },
  "biblioteka": {
   "intro": "The area under the curve is computed by <code>stats.norm.cdf</code> (cdf = \"how much is to the left of x\"). The numbers change with the sliders:",
   "kod": "from scipy import stats\n\nmu, sigma = {{mu}}, {{sigma}}  #@mu sigma\na, b = {{a}}, {{b}}  #@za zb\np_less = stats.norm.cdf(a, loc=mu, scale=sigma)  #@plo cdf\np_between = stats.norm.cdf(b, mu, sigma) - stats.norm.cdf(a, mu, sigma)  #@pmid cdf\np_more = stats.norm.sf(b, mu, sigma)      # sf = 1 − cdf (right tail)  #@phi\nprint(f\"P(X < a) = {p_less:.4f}\")\n#> P(X < a) = {{p_lo|4}}\nprint(f\"P(a < X < b) = {p_between:.4f}\")\n#> P(a < X < b) = {{p_mid|4}}\nprint(f\"P(X > b) = {p_more:.4f}\")\n#> P(X > b) = {{p_hi|4}}\nprint(f\"5% of packs weigh less than {stats.norm.ppf(0.05, mu, sigma):.2f} g\")\n#> 5% of packs weigh less than {{q05|2}} g",
   "opis": "<code>stats.norm.ppf</code> works the other way round from cdf: you give a share, you get a weight. <code>stats.norm.pdf(x, mu, sigma)</code> is the height of the curve (density), and <code>np.random.default_rng(0).normal(mu, sigma, 1000)</code> draws 1000 such packs."
  },
  "wzor": {
   "legenda": [
    [
     null,
     null,
     "mean — the centre of the bell (dashed line)"
    ],
    [
     null,
     null,
     "standard deviation — the width of the bell (green segment)"
    ],
    [
     null,
     null,
     "z-score: how many σ from the mean"
    ],
    [
     null,
     null,
     "height of the curve (density), not a share"
    ],
    [
     null,
     null,
     "area to the left of z — this is what norm.cdf computes"
    ],
    [
     null,
     null,
     "z-score of limit a (red)"
    ],
    [
     null,
     null,
     "z-score of limit b (gold)"
    ]
   ],
   "python": "from math import erf, sqrt\n\nmu, sigma, a, b = {{mu}}, {{sigma}}, {{a}}, {{b}}  #@mu sigma\ndef Phi(z):                       # area to the left of z (formula via the erf function)  #@cdf\n    return 0.5 * (1 + erf(z / sqrt(2)))\nza = (a - mu) / sigma  #@za z\nzb = (b - mu) / sigma  #@zb z\nprint(f\"{za:.2f} {zb:.2f}\")\n#> {{za|2}} {{zb|2}}\nprint(f\"{Phi(za):.4f} {Phi(zb) - Phi(za):.4f}\")  #@plo pmid\n#> {{p_lo|4}} {{p_mid|4}}"
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>|z| ≥ 2.5</b>: less than 1% is left beyond the limit — in practice \"almost never\"."
    },
    {
     "html": "<b>|z| from 1.5 to 2.5</b>: a few percent beyond the limit. Rule of thumb: |z| &gt; 2 is an \"unusual\" value (about 2.3% in one tail)."
    },
    {
     "html": "<b>|z| &lt; 1.5</b>: the limit is close to the centre — at least a dozen or so percent of cases land beyond it."
    }
   ],
   "praktyka": "<b>In DA practice:</b> the z-score is the standard way to catch outliers (<code>z = (df.x - df.x.mean()) / df.x.std()</code>, suspicious |z| &gt; 3) and to compare columns in different units. Before you use the normal distribution, check the shape: a histogram, a Q–Q plot (<code>stats.probplot</code>) or the <code>stats.shapiro</code> test. <b>In ML:</b> <code>StandardScaler</code> turns every feature into exactly this z-score (mean 0, σ = 1); many tests and confidence intervals assume normality — often thanks to the central limit theorem. <i>Next:</i> the central limit theorem, the confidence interval for the mean, the p-value."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> With μ = 250 and a = 245 g, reduce σ so that fewer than 2.5% of packs are too light.",
    "stan": "σ = {{sigma}} · too light {{p_lo_proc|2}}%",
    "ok": "A narrower bell = fewer packs in the tail.",
    "podpowiedz": "The limit must lie at least about 2 σ below the mean: 5 g ÷ 2 = 2.5 g."
   },
   {
    "tresc": "<b>B.</b> The machine has σ = 5 g. Set the mean μ so that at most 1% of packs are lighter than 245 g.",
    "stan": "μ = {{mu}} · too light {{p_lo_proc|2}}%",
    "ok": "This is how producers \"add extra\" coffee: better to give more than to pay for complaints.",
    "podpowiedz": "1% in the left tail is z ≈ −2.33, so μ ≈ 245 + 2.33 · 5."
   },
   {
    "tresc": "<b>C.</b> Adult height: μ = 170 cm, σ = 10 cm. From the 68–95–99.7 rule: what percentage of people are taller than 190 cm?",
    "wyjasnienie": "190 cm is μ + 2σ. Between μ − 2σ and μ + 2σ there is about 95%, 5% is left for the two tails, about 2.5% for the right one. (Exactly <code>stats.norm.sf(190, 170, 10)</code> = 0.0228, i.e. 2.3%.)",
    "podpowiedz": "How many σ from the mean does 190 cm lie?"
   }
  ]
 },
 "pojecie-clt": {
  "zajawka": "sample means line up into a bell — even when the data are not a bell at all; spread of the means = σ/√n",
  "lead": "Waiting time on a helpline is very skewed: usually a minute or two, sometimes 10. But when you take 20 calls and compute their <i>mean</i>, and then repeat this 300 times — these 300 means will form a nice, symmetric bell. This is the central limit theorem (CLT).",
  "przewidz": {
   "pytanie": "We take samples of n = 30 calls from the skewed waiting time. What shape will the histogram of the means have?",
   "opcje": [
    "as skewed as the data",
    "an almost symmetric bell",
    "flat"
   ],
   "wyjasnienie": "Means of samples of 30 are almost a bell (skewness {{sk|2}}, the data had {{sk_pop|2}}). They are also much tighter: spread {{sd|3}} instead of {{sigma|2}} — about √30 ≈ 5.5 times less."
  },
  "obraz_tytul": "choose the population and the sample size n",
  "obraz_opis": "At the top the population distribution, at the bottom a histogram of 300 sample means with a normal curve on top",
  "podpis": "<b>At the top</b> — the data (population). <b class=\"k-niebieski\">At the bottom</b> — a histogram of 300 means, each of n random values. <b class=\"k-czerwony\">Red curve</b> (from n = 2) = what the CLT predicts: a bell with centre μ and width σ/√n. <b class=\"k-zielony\">Green bar</b> = μ ± 2·σ/√n (about 95% of the means should lie in it).",
  "kontrolki": [
   {
    "etykieta": "population:",
    "opcje": [
     [
      "waiting time (skewed)"
     ],
     [
      "die (flat)"
     ],
     [
      "\"1 or 6\" (two humps)"
     ]
    ]
   },
   {
    "etykieta": "sample size n"
   }
  ],
  "liczby": [
   {
    "et": "mean of the means",
    "pod": "population μ = {{mu|3}}"
   },
   {
    "et": "spread of the means (sim.)",
    "pod": "theory σ/√n = {{se|3}}"
   },
   {
    "et": "in the band μ ± 2·σ/√n",
    "pod": "theory: about 95%"
   },
   {
    "et": "skewness of the means",
    "pod": "data: {{sk_pop|2}} (0 = symmetry)"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>n = 1: the \"mean\" of one value is that value.</b> The histogram of the means looks like the population itself (skewness {{sk|2}}). Increase n and watch what happens."
    },
    {
     "tekst": "<b>The means are still a bit skewed ({{sk|2}}).</b> For strongly skewed data n = {{n}} is still small — the bell usually appears from a few dozen."
    },
    {
     "tekst": "<b>The means form a bell</b> (skewness {{sk|2}}), even though the data have skewness {{sk_pop|2}}. Spread of the means {{sd|3}} ≈ σ/√n = {{se|3}} — {{razy|1}} times less than the spread of single values."
    }
   ],
   "akapity": [
    "<b>The idea.</b> One value can be unusual. But in a mean of {{n}} values the large and small ones cancel each other out — that is why means are \"calmer\" than single data points and cluster around the true mean μ = {{mu|2}}.",
    "<b>Two things at once.</b> (1) <i>Shape</i>: with a large n the histogram of the means becomes a bell, regardless of the shape of the data. (2) <i>Width</i>: the spread of the means shrinks like σ/√n — a 4 times larger sample gives a 2 times narrower bell. Now: σ = {{sigma|2}}, √n = {{n_kw|2}}, σ/√n = {{se|3}}.",
    "<b>How to read it.</b> The green band μ ± 2·σ/√n should contain about 95% of the means — here {{w2_proc|1}}%. This is the basis of the confidence interval: \"the mean of my sample almost certainly lies no farther than 2 σ/√n from the true one\".",
    "<b>Conclusion.</b> Thanks to the CLT you can use the normal distribution (t-tests, confidence intervals) for means — even when the data themselves are not normal. Condition: a sample that is not too small and independent values."
   ]
  },
  "biblioteka": {
   "intro": "In NumPy you build the population with <code>np.repeat</code>, and the CLT theory is one line:",
   "kod": "import numpy as np\n\nvalues = np.array([{{wart}}])\ncounts = np.array([{{ile}}])         # how many times each value occurs\npopulation = np.repeat(values, counts)\nmu, sigma = population.mean(), population.std()  #@mu\nprint(f\"μ = {mu:.3f}, σ = {sigma:.3f}\")\n#> μ = {{mu|3}}, σ = {{sigma|3}}\nn = {{n}}  #@n\nprint(f\"means of samples of {n}: spread σ/√n = {sigma / np.sqrt(n):.3f}\")  #@se\n#> means of samples of {{n}}: spread σ/√n = {{se|3}}\nrng = np.random.default_rng(0)\nmeans = rng.choice(population, size=({{M}}, n)).mean(axis=1)   # {{M}} samples of n at once  #@xbar\nprint(len(means), \"means, each of\", n, \"values\")\n#> {{M}} means, each of {{n}} values",
   "opis": "<code>rng.choice(…, size=(300, n)).mean(axis=1)</code> draws 300 samples and computes the mean of each row. NumPy draws differently from the page, so the actual means will come out a bit different — but their spread will also be close to σ/√n. The standard error of the mean from one sample: <code>stats.sem(sample)</code> = s/√n."
  },
  "wzor": {
   "tex": [
    "\\cz{xbar}{\\bar{X}_n} \\;\\approx\\; \\mathcal{N}\\!\\left(\\cz{mu}{\\mu},\\; \\cz{se}{\\frac{\\sigma}{\\sqrt{\\cz{n}{n}}}}\\right) \\quad\\text{for large } n",
    "\\frac{\\sigma}{\\sqrt{n}} = \\frac{ {{sigma|3}} }{ \\sqrt{ {{n}} } } = {{se|3}} \\qquad \\text{from simulation: } {{sd|3}}"
   ],
   "legenda": [
    [
     null,
     null,
     "mean of a sample of n values (one bar of the histogram at the bottom)"
    ],
    [
     null,
     null,
     "true population mean (dashed line)"
    ],
    [
     null,
     null,
     "standard error — the width of the bell of means"
    ],
    [
     null,
     null,
     "size of one sample (slider)"
    ],
    [
     null,
     null,
     "normal distribution — the red curve"
    ]
   ],
   "python": "import math\n\nvalues, counts = [{{wart}}], [{{ile}}]\npopulation = [v for v, k in zip(values, counts) for _ in range(k)]\nn = {{n}}  #@n\nz = 2026\ndef rand():                   # a simple random generator — the same as on the page\n    global z\n    z = z * 48271 % 2147483647\n    return z / 2147483647\nmeans = []\nfor _ in range({{M}}):\n    sample = [population[int(rand() * len(population))] for _ in range(n)]\n    means.append(sum(sample) / n)           # mean of one sample  #@xbar\nm = sum(means) / len(means)  #@mu\nsd = math.sqrt(sum((s - m) ** 2 for s in means) / len(means))  #@se\nprint(f\"{m:.3f} {sd:.3f}\")\n#> {{m|3}} {{sd|3}}"
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>Very small samples (n &lt; 5)</b>: the means still have the shape of the data — tests based on the normal distribution can be wrong."
    },
    {
     "html": "<b>n from 5 to 30</b>: enough for roughly symmetric data; for strongly skewed data (times, amounts) still be careful — use a t-test or the bootstrap."
    },
    {
     "html": "<b>n ≥ 30</b> (rule of thumb): the means are approximately normal, confidence intervals and t-tests work well."
    }
   ],
   "praktyka": "<b>In DA practice:</b> the CLT stands behind every \"±\" next to a mean: the standard error <code>stats.sem(x)</code> = s/√n, the confidence interval, the t-test and A/B tests on means (e.g. the mean basket value). That is why a larger sample gives a more precise result — but 4 times more data gives only a 2 times narrower interval. <b>In ML:</b> the cross-validation score is the mean of several folds; its uncertainty also shrinks like 1/√k, and <code>scores.std()</code> tells you how much to trust the difference between models. <i>Next:</i> the confidence interval for the mean, the p-value and the t-test, the bootstrap (<code>stats.bootstrap</code>) — when the data are odd."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> For the skewed waiting time, choose n so that the skewness of the means drops below 0.3.",
    "stan": "n = {{n}} · skewness of the means {{sk|2}}",
    "ok": "A bell out of skewed data!",
    "podpowiedz": "Skewness shrinks roughly like 1/√n — you need a few dozen."
   },
   {
    "tresc": "<b>B.</b> Rolling a die: choose the smallest n at which 95% of the means fit within μ ± 1 pip (that is, 2·σ/√n ≤ 1).",
    "ok": "At n = 20: 2 · 1.708 / √20 = 0.76 — it fits.",
    "podpowiedz": "σ of a die = 1.708. You are looking for √n ≥ 3.42, i.e. n ≥ 12 — the nearest slider value is 20."
   },
   {
    "tresc": "<b>C.</b> A single order has σ = 12 PLN. What is the spread (σ/√n) of the mean of 36 orders?",
    "wyjasnienie": "√36 = 6, so 12 ÷ 6 = 2 PLN. The mean of 36 orders \"jumps\" 6 times less than a single order.",
    "podpowiedz": "Divide σ by the square root of n."
   }
  ]
 },
 "metoda-st-t-interval": {
  "zajawka": "pizza delivery time: mean ± margin; how n and the confidence level change the width (t, SE = s/√n)",
  "lead": "You ordered pizza 10 times and waited about 32 minutes on average. But if you ordered another 10 times, the mean would come out a bit different. A confidence interval tells you in what range the true mean of the pizzeria <i>probably</i> lies — not just of your 10 orders.",
  "przewidz": {
   "pytanie": "Instead of 10 orders you have 30 (3 times more). How many times narrower will the 95% interval be?",
   "opcje": [
    "3 times",
    "about 1.7 times (√3)",
    "just as wide"
   ],
   "wyjasnienie": "Now the margin is ±{{m|2}} min. The width shrinks like 1/√n, so 3 times more data gives an interval about √3 ≈ 1.7 times narrower (a bit more, because with a larger n the t is smaller too)."
  },
  "obraz_tytul": "change n and the confidence level, drag the dots",
  "obraz_opis": "Delivery times as dots on an axis, the mean and the confidence intervals for 80, 90, 95 and 99 percent",
  "podpis": "<b>Dots</b> = your orders (the first n of 30). <b class=\"k-zloty-ciemny\">Thick bar</b> = the interval for the chosen level, grey ones — for the others (99% is the widest). <b class=\"k-zielony\">Green bar</b> = ±1 standard error SE = s/√n.",
  "kontrolki": [
   {
    "etykieta": "number of orders n"
   },
   {
    "etykieta": "confidence level:"
   },
   {
    "etykieta": "↺ back to the data"
   }
  ],
  "liczby": [
   {
    "et": "mean x̄",
    "pod": "min, from n = {{n}}"
   },
   {
    "et": "standard error SE"
   },
   {
    "et": "t multiplier (df = {{df}})",
    "pod": "z would give {{z|3}}"
   },
   {
    "et": "{{poz}}% interval"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>A very small sample (n = {{n}}).</b> The interval is wide (±{{m|1}} min), and the multiplier t = {{t|2}} is much larger than 1.96 — with such a small n a chance mean is easy."
    },
    {
     "tekst": "<b>A narrow interval: ±{{m|2}} min.</b> The true mean of the pizzeria is very likely {{lo|1}}–{{hi|1}} min."
    },
    {
     "tekst": "<b>Mean {{sr|1}} min, but with a margin of ±{{m|1}} min.</b> The true mean can be anywhere from {{lo|1}} to {{hi|1}} min. A larger sample gives a narrower interval (4 times more orders → roughly 2 times narrower)."
    }
   ],
   "akapity": [
    "<b>The idea.</b> Interval = mean ± margin. Margin = t × SE. SE (the standard error) tells you how much the mean of {{n}} orders \"jumps\" from sample to sample: SE = s/√n = {{s|2}} ÷ √{{n}} = {{se|3}} min.",
    "<b>How to read \"{{poz}}%\".</b> If you collected new {{n}} orders many times and computed such an interval each time, roughly {{poz}} out of 100 of these intervals would catch the true mean. It does NOT mean that {{poz}}% of orders fit in the interval — single deliveries spread much wider (s = {{s|1}} min).",
    "<b>Why t and not 1.96?</b> We do not know the true σ, only s from the sample — with a small n it is uncertain, so t is larger than z: now t = {{t|3}}, z = {{z|3}} ({{t_z_proc|0}}% more). With n ≥ 30 the difference is already small.",
    "<b>Conclusion.</b> A higher confidence level = a wider interval (more certainty costs precision). More data = narrower. With 30 orders the margin would be ±{{m30|2}} min."
   ]
  },
  "biblioteka": {
   "intro": "In scipy it is one line: <code>stats.t.interval</code>, with the standard error from <code>stats.sem</code>:",
   "kod": "import numpy as np\nfrom scipy import stats\n\ntimes = np.array([{{dane}}])  #@xi\nmean = times.mean()  #@sr\nse = stats.sem(times)              # s / √n (s with ddof=1)  #@se\nlo, hi = stats.t.interval({{ufn}}, df=len(times) - 1, loc=mean, scale=se)  #@t m\nprint(f\"mean {mean:.2f}, SE {se:.3f}\")\n#> mean {{sr|2}}, SE {{se|3}}\nprint(f\"{{poz}}% interval: {lo:.2f} … {hi:.2f}\")\n#> {{poz}}% interval: {{lo|2}} … {{hi|2}}",
   "opis": "The t multiplier on its own: <code>stats.t.ppf({{ufn}} + (1 - {{ufn}}) / 2, df={{df}})</code> = {{t|4}}. The version with the normal distribution (when you know σ or n is large): <code>stats.norm.interval({{ufn}}, loc=mean, scale=se)</code>. Bootstrap (no assumptions about the shape): <code>stats.bootstrap((times,), np.mean)</code>."
  },
  "wzor": {
   "legenda": [
    [
     null,
     null,
     "sample mean (dashed line)"
    ],
    [
     null,
     null,
     "sample standard deviation (ddof = 1)"
    ],
    [
     null,
     null,
     "standard error SE — the green bar"
    ],
    [
     null,
     null,
     "multiplier from Student's t distribution: depends on the confidence level and n − 1"
    ],
    [
     null,
     null,
     "margin of error — half the width of the bar"
    ]
   ],
   "python": "import math\n\ntimes = [{{dane}}]  #@xi\nn = len(times)\nmean = sum(times) / n  #@sr\ns = math.sqrt(sum((x - mean) ** 2 for x in times) / (n - 1))   # ddof = 1  #@s\nse = s / math.sqrt(n)  #@se\nt = {{t4}}            # from Student's t table: {{poz}}%, df = {{df}}  #@t\nprint(f\"{mean - t * se:.2f} … {mean + t * se:.2f}\")  #@m\n#> {{lo4|2}} … {{hi4|2}}"
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>n &lt; 6</b>: a very wide interval, sensitive to every dot — conclusions only rough."
    },
    {
     "html": "<b>n from 6 to 30</b>: use <b>t</b>, not 1.96; check that there are no strong outlier dots (they shift the mean and s)."
    },
    {
     "html": "<b>n ≥ 30</b>: t ≈ z, a stable interval. To make it 2 times narrower, you need 4 times more data."
    }
   ],
   "praktyka": "<b>In DA practice:</b> report the mean with an interval (\"31.2 min, 95% CI 28.6–33.8\") instead of a bare number — you can see at once whether the difference between two groups may be chance. When the intervals of two groups overlap a lot, the difference is probably not significant (the t-test checks this exactly). On charts: error bars (<code>sns.barplot</code> draws a 95% CI by default, <code>errorbar=(\"ci\", 95)</code>). <b>In ML:</b> report the cross-validation score with its spread too (<code>scores.mean() ± scores.std()</code>). Planning a sample: how much data to collect so that the margin is ≤ E → n ≈ (z·σ/E)². <i>Next:</i> the p-value and the t-test, the interval for a proportion (A/B test), the bootstrap."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> At 95%, get a margin smaller than 2.5 minutes.",
    "ok": "More orders = a more precise mean.",
    "podpowiedz": "Increase n."
   },
   {
    "tresc": "<b>B.</b> With only n = 5 orders, choose a confidence level at which the margin is smaller than 4 minutes. What price do you pay for it?",
    "ok": "A narrower interval, but it is wrong on average in {{nie_poz}} samples out of 100.",
    "podpowiedz": "A lower confidence level = a narrower bar."
   },
   {
    "tresc": "<b>C.</b> s = 10 min, n = 25. What is the standard error SE?",
    "wyjasnienie": "SE = s/√n = 10 ÷ 5 = 2 min. The 95% interval is roughly the mean ± 2·SE = ± 4 min (exactly t = 2.064 at df = 24, so ± 4.13).",
    "podpowiedz": "Divide s by the square root of n."
   }
  ]
 },
 "metoda-30-testowanie-hipotez-testy-ab-6": {
  "zajawka": "does a chocolate bar weigh the declared 50 g? the t-test, the p-value as the area of the tails, α and the decision",
  "lead": "On the wrapper: \"50 g\". You weigh 10 bars — on average 49.36 g. Is the producer cheating or is it chance (every bar weighs a bit differently)? The t-test answers with the reverse question: <i>if</i> it really were 50 g on average, how often would you get such a large difference by pure chance? This frequency is the <b>p-value</b>.",
  "przewidz": {
   "pytanie": "You weigh not 10 but 30 bars — the mean is similar (about 49.35 g). What happens to the p-value?",
   "opcje": [
    "it goes up",
    "it goes down",
    "it does not change"
   ],
   "wyjasnienie": "p = {{p|4}} (earlier, at n = 10, it was about 0.09). The same difference in a larger sample is much less likely \"by chance\", because SE = s/√n shrinks and t = difference ÷ SE grows (now {{t|2}})."
  },
  "obraz_tytul": "change n, the declared weight μ₀ and the threshold α; drag the bars",
  "obraz_opis": "At the top the bar weights with the declared weight and the mean, at the bottom the t distribution with the tails shaded equal to the p-value",
  "podpis": "<b>At the top</b> — your bars, <b class=\"k-czerwony\">dashed line</b> = declared μ₀, <b class=\"k-zloty-ciemny\">triangle</b> = the mean, the bar below it = the confidence interval. <b>At the bottom</b> — how t would be distributed if H0 were true. <b class=\"k-czerwony\">Red tails</b> = the p-value (the area of results \"as extreme or more extreme\"). Dashed vertical lines = the limits for α.",
  "kontrolki": [
   {
    "etykieta": "number of bars n"
   },
   {
    "etykieta": "declared μ₀"
   },
   {
    "etykieta": "threshold α:"
   },
   {
    "etykieta": "↺ back to the data"
   }
  ],
  "liczby": [
   {
    "et": "mean − μ₀"
   },
   {
    "et": "standard error SE"
   },
   {
    "et": "t = difference ÷ SE"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>p = {{p|4}} &lt; α = {{alfa}} → we reject H0.</b> If the bars really weighed {{mu0}} g on average, you would get such a large difference ({{roz_abs|2}} g) by chance on average in {{na1000_txt}} out of 1000 tries. That is too rare to believe in chance — the bars are {{kier}} than declared."
    },
    {
     "tekst": "<b>p = {{p|4}} ≥ α = {{alfa}} → no grounds to reject H0.</b> A difference of {{roz_abs|2}} g at n = {{n}} is easy to get by chance (about {{na1000_txt}} times in 1000). This does NOT prove that it is exactly {{mu0}} g — maybe you simply weighed too few."
    }
   ],
   "akapity": [
    "<b>The idea.</b> We start from the \"boring\" hypothesis H0: <i>mean = {{mu0}} g, the difference is chance</i>. We compute how far our result is from it in units of uncertainty: t = (x̄ − μ₀) ÷ SE = {{roz|3}} ÷ {{se|3}} = <b>{{t|2}}</b>. The farther from zero, the worse it fits H0.",
    "<b>The p-value</b> = the area of the red tails: what share of the results \"if H0 were true\" is as extreme or more extreme than our t. Now {{p_proc|2}}%. A small p = our result would be very strange under H0.",
    "<b>α is an agreement made in advance</b> (most often 0.05): if p &lt; α, we reject H0. Note: at α = 0.05 every 20th test \"finds\" a difference that is not there (a type I error). A smaller α = fewer false alarms, but it is easier to miss a real difference.",
    "<b>Conclusion.</b> The p-value is NOT \"the chance that H0 is true\" nor a measure of how large the difference is. Always report the difference itself with a confidence interval too: here {{ci_lo|2}} … {{ci_hi|2}} g."
   ]
  },
  "biblioteka": {
   "intro": "The one-sample t-test is <code>stats.ttest_1samp</code> — it returns t and p at once:",
   "kod": "import numpy as np\nfrom scipy import stats\n\nweight = np.array([{{dane}}])  #@xi\nresult = stats.ttest_1samp(weight, popmean={{mu0}})  #@mu0 t p\nprint(f\"t = {result.statistic:.3f}, p = {result.pvalue:.4f}\")\n#> t = {{t|3}}, p = {{p|4}}\nprint(\"we reject H0\" if result.pvalue < {{alfa}} else \"no grounds to reject H0\")  #@alfa\n#> {{decyzja}}",
   "opis": "A one-sided test (\"LIGHTER than 50 g?\"): <code>alternative=\"less\"</code> — p then counts only one tail. Two groups (A/B): <code>stats.ttest_ind(a, b, equal_var=False)</code>. The confidence interval for the mean: <code>result.confidence_interval(0.95)</code>."
  },
  "wzor": {
   "tex": [
    "\\cz{t}{t} = \\frac{\\cz{sr}{\\bar{x}} - \\cz{mu0}{\\mu_0}}{\\cz{se}{s/\\sqrt{n}}} \\qquad \\cz{p}{p} = P\\big(|T_{n-1}| \\ge |t|\\big) \\qquad \\text{reject } H_0 \\iff p < \\cz{alfa}{\\alpha}"
   ],
   "legenda": [
    [
     null,
     null,
     "sample mean (triangle)"
    ],
    [
     null,
     null,
     "the value from the null hypothesis — the producer's declaration"
    ],
    [
     null,
     null,
     "standard error of the mean"
    ],
    [
     null,
     null,
     "test statistic — the red line at the bottom"
    ],
    [
     null,
     null,
     "p-value: the area of both tails beyond ±|t|"
    ],
    [
     null,
     null,
     "significance threshold (dashed limits)"
    ]
   ],
   "python": "import math\n\nweight = [{{dane}}]  #@xi\nn = len(weight)\nmean = sum(weight) / n  #@sr\ns = math.sqrt(sum((x - mean) ** 2 for x in weight) / (n - 1))\nt = (mean - {{mu0}}) / (s / math.sqrt(n))  #@t se mu0\ndf = n - 1\ndef density(x):                   # curve of the t distribution (df degrees of freedom)\n    c = math.gamma((df + 1) / 2) / (math.sqrt(df * math.pi) * math.gamma(df / 2))\n    return c * (1 + x * x / df) ** (-(df + 1) / 2)\nk = 2000; h = abs(t) / k          # area from 0 to |t| by Simpson's rule (thin strips)\narea = h / 3 * sum((1 if i in (0, k) else 4 if i % 2 else 2) * density(i * h) for i in range(k + 1))\np = 1 - 2 * area                  # both tails beyond ±|t|  #@p\nprint(f\"{t:.3f} {p:.4f}\")\n#> {{t|3}} {{p|4}}"
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>p &lt; 0.01</b>: a very strong signal against H0. Also check whether the difference is <i>large in practice</i> (0.3 g on a bar may be nothing)."
    },
    {
     "html": "<b>p from 0.01 to 0.1</b>: a grey zone — the result depends on the chosen α. Do not announce success at p = 0.049 and failure at 0.051; collect more data."
    },
    {
     "html": "<b>p ≥ 0.1</b>: the data fit H0 well. \"No evidence of a difference\" is not \"evidence of no difference\" — with a small n the test has low power."
    }
   ],
   "praktyka": "<b>In DA practice:</b> the p-value appears in A/B tests (<code>ttest_ind</code>, chi-square), in regression tables (the <code>P&gt;|t|</code> column in statsmodels) and with correlation (<code>stats.pearsonr</code>). Three pitfalls: (1) many tests at once → false discoveries (Bonferroni correction: α ÷ number of tests), (2) a huge n → even a tiny difference comes out \"significant\", (3) peeking at the result every day and stopping the test when p drops below 0.05. <b>In ML:</b> when comparing two models on the same folds, you can use the paired t-test (<code>stats.ttest_rel</code>) on the CV scores. <i>Next:</i> the t-test for two groups, the A/B test (chi-square), test power and sample size."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> At n = 30 and α = 0.05, set the declaration μ₀ so that the test does NOT reject H0.",
    "ok": "Such μ₀ lies in the 95% confidence interval ({{ci_lo|2}} … {{ci_hi|2}}) — the test and the interval say the same thing.",
    "podpowiedz": "Set μ₀ close to the mean of the 30 bars."
   },
   {
    "tresc": "<b>B.</b> At μ₀ = 50 and α = 0.05, find the smallest n at which the test rejects H0.",
    "ok": "The same small difference becomes \"significant\" when you have enough data.",
    "podpowiedz": "Increase n one step at a time and watch p."
   },
   {
    "tresc": "<b>C.</b> x̄ = 48 g, μ₀ = 50 g, SE = 0.5 g. What is t?",
    "wyjasnienie": "t = (48 − 50) ÷ 0.5 = −4. Four standard errors from H0 — p will come out very small.",
    "podpowiedz": "The difference divided by SE (mind the sign)."
   }
  ]
 },
 "metoda-ml-klasyfikacja-poglebienie-2": {
  "zajawka": "a spam filter: you move the threshold and watch TP, FP, FN, TN and precision and recall shift",
  "lead": "A model does not say \"spam\" or \"not spam\" — it says \"this is spam at 0.62\". You make the decision by choosing a <b>threshold</b>: everything from the threshold up goes to the spam folder. A low threshold catches more spam, but also throws important emails in there. A high one — the opposite. The confusion matrix shows exactly how many of each were confused.",
  "przewidz": {
   "pytanie": "You lower the threshold from 0.5 to 0.3. What happens?",
   "opcje": [
    "you catch more spam, but there are more false alarms",
    "fewer false alarms",
    "nothing changes"
   ],
   "wyjasnienie": "At threshold 0.3: caught spam (TP) {{tp}} of {{n_spam}}, recall {{rec|3}}; but there are already {{fp}} false alarms (FP), and precision dropped to {{prec|3}}. The two measures pull in opposite directions."
  },
  "obraz_tytul": "move the threshold (slider), drag the emails along the axis",
  "obraz_opis": "Emails on a spam probability axis, in two rows by true class, with a threshold line and a chart of precision and recall",
  "podpis": "<b>Top row</b> — real spam, <b>bottom row</b> — normal emails. Everything to the right of the line goes to spam. <b class=\"k-zielony\">Green</b> = caught spam (TP), <b class=\"k-czerwony\">red \"!\"</b> = missed spam (FN), <b class=\"k-pomaranczowy\">orange \"!\"</b> = a normal email in spam (FP), grey = correctly let through (TN). At the bottom: precision and recall for every threshold.",
  "kontrolki": [
   {
    "etykieta": "decision threshold"
   },
   {
    "etykieta": "↺ threshold 0.5 and the original emails"
   }
  ],
  "liczby": [
   {
    "pod": "of {{zgl}} in spam — {{tp}} are spam"
   },
   {
    "pod": "caught {{tp}} of {{n_spam}} spam emails"
   },
   {
    "pod": "best F1 at threshold {{naj_prog}}"
   },
   {
    "pod": "{{acc_proc|0}}% of emails correct"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>Too much missed spam: {{fn}} of {{n_spam}}</b> (recall {{rec|2}}). Threshold {{prog}} is high — the model puts into spam only emails it is very sure about."
    },
    {
     "tekst": "<b>Normal emails in spam: {{fp}}</b> (precision {{prec|2}}). Threshold {{prog}} is low: you catch {{tp}} of {{n_spam}} spam emails, but at the cost of important messages."
    },
    {
     "tekst": "<b>A sensible compromise:</b> {{tp}} of {{n_spam}} spam emails caught, {{fp}} false alarms, F1 = {{f1|3}}."
    }
   ],
   "akapity": [
    "<b>The idea.</b> The four cells of the matrix are the four possible stories of an email: caught spam (TP = {{tp}}), missed spam (FN = {{fn}}), a normal email in spam (FP = {{fp}}) and a normal email in the inbox (TN = {{tn}}). Almost every measure is computed from these numbers.",
    "<b>Precision</b> = TP ÷ (TP + FP) = \"of what landed in spam, how much is spam\" = {{tp}} ÷ {{zgl}} = {{prec|3}}. <b>Recall</b> = TP ÷ (TP + FN) = \"of all the spam, how much we caught\" = {{tp}} ÷ {{n_spam}} = {{rec|3}}. By moving the threshold, you trade one for the other.",
    "<b>Accuracy misleads with imbalanced classes.</b> A model that marks nothing as spam has accuracy {{n_ok}}/20 = 0.6 here — and it caught nothing. That is why you look at precision, recall and F1 (the harmonic mean of both).",
    "<b>Conclusion.</b> The 0.5 threshold is only a default convention. Choose it according to the costs: in a spam filter an FP is worse (a lost important email) → a higher threshold; in a medical screening an FN is worse → a lower threshold."
   ]
  },
  "biblioteka": {
   "intro": "In sklearn you apply the threshold yourself to <code>predict_proba</code> (plain <code>predict</code> always uses 0.5):",
   "kod": "import numpy as np\nfrom sklearn.metrics import confusion_matrix, precision_score, recall_score, f1_score\n\ny = np.array([{{y}}])               # truth: 1 = spam\nproba = np.array([{{proba}}])        # model.predict_proba(X)[:, 1]  #@prog\ny_pred = (proba >= {{prog}}).astype(int)  #@prog\nprint(confusion_matrix(y, y_pred))  #@tp fp fn tn\n#> {{cm_txt}}\nprint(f\"precision {precision_score(y, y_pred, zero_division=0):.3f}\")  #@prec\n#> precision {{prec|3}}\nprint(f\"recall {recall_score(y, y_pred):.3f}\")  #@rec\n#> recall {{rec|3}}\nprint(f\"F1 {f1_score(y, y_pred, zero_division=0):.3f}\")\n#> F1 {{f1|3}}",
   "opis": "All measures at once: <code>classification_report(y, y_pred)</code>. A plot of the matrix: <code>ConfusionMatrixDisplay.from_predictions(y, y_pred)</code>. The threshold for many values at once: <code>precision_recall_curve(y, proba)</code> — that is the bottom chart."
  },
  "wzor": {
   "tex": [
    "\\cz{prec}{\\text{precision}} = \\frac{\\cz{tp}{TP}}{\\cz{tp}{TP} + \\cz{fp}{FP}} \\qquad \\cz{rec}{\\text{recall}} = \\frac{\\cz{tp}{TP}}{\\cz{tp}{TP} + \\cz{fn}{FN}} \\qquad F_1 = \\frac{2\\cdot P\\cdot R}{P + R} \\qquad \\hat{y} = [\\,p \\ge \\cz{prog}{\\text{threshold}}\\,]"
   ],
   "legenda": [
    [
     null,
     null,
     "caught spam (green dots)"
    ],
    [
     null,
     null,
     "false alarm — a normal email in spam"
    ],
    [
     null,
     null,
     "missed spam"
    ],
    [
     null,
     null,
     "a normal email correctly let through"
    ],
    [
     null,
     "\\text{threshold}",
     "from this predict_proba value the model says \"1\""
    ],
    [
     null,
     null,
     "precision — how clean the spam folder is"
    ],
    [
     null,
     null,
     "recall — completeness: how much spam was caught"
    ]
   ],
   "python": "y = [{{y}}]\nproba = [{{proba}}]\nthreshold = {{prog}}  #@prog\ntp = fp = fn = tn = 0\nfor truth, p in zip(y, proba):\n    decision = 1 if p >= threshold else 0\n    if truth == 1 and decision == 1: tp += 1  #@tp\n    elif truth == 0 and decision == 1: fp += 1  #@fp\n    elif truth == 1: fn += 1  #@fn\n    else: tn += 1  #@tn\nprecision = tp / (tp + fp) if tp + fp else 0  #@prec\nrecall = tp / (tp + fn)  #@rec\nprint(tp, fp, fn, tn, f\"{precision:.3f} {recall:.3f}\")\n#> {{tp}} {{fp}} {{fn}} {{tn}} {{prec|3}} {{rec|3}}"
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>Low threshold</b>: high recall, low precision — good when missing something is costly (a disease, card fraud, a breakdown)."
    },
    {
     "html": "<b>Threshold around 0.5</b>: a compromise. Pick a specific value by maximising F1 or by counting the cost of errors."
    },
    {
     "html": "<b>High threshold</b>: high precision, low recall — good when a false alarm is costly (a spam filter, blocking an account, an expensive call to a customer)."
    }
   ],
   "praktyka": "<b>In ML practice:</b> the threshold is chosen on the validation set (not the test set!) — e.g. <code>precision_recall_curve</code> and picking the threshold with the best F1 or with recall ≥ 0.9. Then: <code>y_pred = (model.predict_proba(X_test)[:, 1] &gt;= threshold).astype(int)</code>. For a threshold-independent measure: ROC AUC (<code>roc_auc_score(y, proba)</code>) and average precision. With imbalanced classes <code>class_weight=\"balanced\"</code> and <code>stratify=y</code> in the split also help. <i>Next:</i> ROC and PR curves, probability calibration, the matrix for many classes."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Set the threshold so that you catch ALL the spam (recall = 1) with as few false alarms as possible.",
    "stan": "threshold {{prog}} · recall {{rec|3}} · FP = {{fp}}",
    "ok": "All the spam caught — but there are also normal emails in spam: {{fp}}.",
    "podpowiedz": "The lowest-rated spam has 0.33 — the threshold must not be higher."
   },
   {
    "tresc": "<b>B.</b> Find a threshold at which there is NOT A SINGLE normal email in spam (precision = 1), and as much spam as possible is caught.",
    "stan": "threshold {{prog}} · precision {{prec|3}} · caught {{tp}} of {{n_spam}}",
    "ok": "A clean spam folder, but some of the spam got through.",
    "podpowiedz": "The highest-rated normal email has 0.88."
   },
   {
    "tresc": "<b>C.</b> TP = 6, FP = 2, FN = 4. What is precision?",
    "wyjasnienie": "precision = TP ÷ (TP + FP) = 6 ÷ 8 = 0.75. Recall = 6 ÷ (6 + 4) = 0.6.",
    "podpowiedz": "Of what the model called \"1\", how much was really \"1\"."
   }
  ]
 },
 "metoda-ml-generalizacja-cv-leakage-4": {
  "zajawka": "a polynomial of degree 1…9 on 10 points: underfitting, \"just right\" and learning by heart (train vs test)",
  "lead": "A pupil who memorised the answers to 10 problems from the workbook gets 100% on those problems — and fails a test with new ones. A model does the same: one that is too flexible passes through every training point (error ≈ 0), but makes big mistakes on new data. This is overfitting. A model that is too rigid is wrong everywhere — this is underfitting.",
  "przewidz": {
   "pytanie": "A polynomial of degree 9 has 10 coefficients, and there are 10 training points. What will the training error be?",
   "opcje": [
    "almost zero",
    "the same as on the test",
    "the largest of all degrees"
   ],
   "wyjasnienie": "Train: MSE = {{tr|4}} — the curve passes EXACTLY through every blue point. But the test: MSE = {{te|4}}, the worst result of all degrees. The model \"memorised\" the noise instead of learning the shape."
  },
  "obraz_tytul": "change the degree of the polynomial, compare two training samples",
  "obraz_opis": "Training and test points, the model curve for the chosen degree and a chart of the training and test error for degrees 1 to 9",
  "podpis": "<b class=\"k-niebieski\">Blue</b> = 10 training points, <b class=\"k-pomaranczowy\">orange circles</b> = 15 new ones (test), dashed lines = the test error. <b>Black curve</b> = the model. <b class=\"k-zielony\">Green dashed</b> = the true shape (a sine). <b class=\"k-fioletowy\">Purple</b> = the same model trained on a DIFFERENT sample from the same source — how much they differ is the \"variance\".",
  "kontrolki": [
   {
    "etykieta": "polynomial degree"
   },
   {
    "etykieta": "training sample:"
   },
   {
    "etykieta": "show the model from the second sample"
   }
  ],
  "liczby": [
   {
    "et": "MSE train",
    "pod": "on {{n_tr}} points the model has seen"
   },
   {
    "pod": "on 15 new points"
   },
   {
    "et": "test − train",
    "pod": "diagnosis: {{stan_txt}}"
   },
   {
    "et": "gap between models A and B",
    "pod": "mean square of the difference between the curves"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>Underfitting.</b> Degree {{d}} is a curve that is too rigid: it is wrong both on the training set ({{tr|3}}) and on the test ({{te|3}}). Both errors are large and similar — the model did not catch the shape of the data (high <i>bias</i>)."
    },
    {
     "tekst": "<b>Overfitting.</b> Training almost without error ({{tr|4}}), but the test {{te|3}} — {{iloraz_txt}} worse. The curve bends to hit the noise of every point, and the models from the two samples look completely different (gap {{rozjazd|2}}) — high <i>variance</i>."
    },
    {
     "tekst": "<b>Just right.</b> Degree {{d}}: train {{tr|3}}, test {{te|3}} — the model caught the shape, not the noise. The models from both samples are similar (gap {{rozjazd|3}})."
    }
   ],
   "akapity": [
    "<b>The idea.</b> The training error always goes down when the model is more flexible — more coefficients ({{n_w}} at degree {{d}}) = easier to fit the points. But what we care about is the error on <i>new</i> data (the test).",
    "<b>Bias and variance.</b> A model that is too simple is wrong \"systematically\" — always the same way, whatever the sample (bias). A model that is too flexible is wrong \"randomly\" — every sample gives a different curve (variance). Turn on the second sample: at degrees 1–3 the curves almost overlap, at 9 they drift apart.",
    "<b>How to read the lower chart.</b> The blue line (train) keeps going down. The orange one (test) first goes down, then stays flat, and at the end shoots up. For sample {{proba}} the lowest test error is at degree {{naj_k}} ({{naj_te|3}}), but degrees 3–7 are very close — then you pick the <b>simpler</b> model.",
    "<b>Conclusion.</b> Never judge a model on the data it learned from. A big test − train difference = overfitting; both errors large = underfitting."
   ]
  },
  "biblioteka": {
   "intro": "In sklearn a polynomial is <code>PolynomialFeatures</code> + <code>LinearRegression</code> in one <code>Pipeline</code>:",
   "kod": "import numpy as np\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import PolynomialFeatures\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error\n\nx_tr = np.array([{{x_tr}}]).reshape(-1, 1)  #@tr\ny_tr = np.array([{{y_tr}}])\nx_te = np.array([{{x_te}}]).reshape(-1, 1)  #@te\ny_te = np.array([{{y_te}}])\nmodel = make_pipeline(PolynomialFeatures(degree={{d}}), LinearRegression())  #@d\nmodel.fit(x_tr, y_tr)\nprint(f\"MSE train: {mean_squared_error(y_tr, model.predict(x_tr)):.4f}\")  #@tr\n#> MSE train: {{tr|4}}\nprint(f\"MSE test:  {mean_squared_error(y_te, model.predict(x_te)):.4f}\")  #@te\n#> MSE test:  {{te|4}}",
   "opis": "Instead of one split it is better to use cross-validation: <code>cross_val_score(model, X, y, cv=5, scoring=\"neg_mean_squared_error\")</code>, and the whole \"error vs degree\" chart is drawn by <code>validation_curve(model, X, y, param_name=\"polynomialfeatures__degree\", param_range=range(1, 10))</code>."
  },
  "wzor": {
   "tex": [
    "\\cz{f}{\\hat{y}(x)} = w_0 + w_1 x + w_2 x^2 + \\dots + w_{\\cz{d}{d}}\\, x^{\\cz{d}{d}} \\qquad \\cz{tr}{\\text{MSE}_{\\text{tr}}} = \\frac{1}{n}\\sum_{\\text{train}} (\\hat{y}_i - y_i)^2 \\qquad \\cz{te}{\\text{MSE}_{\\text{test}}} = \\frac{1}{m}\\sum_{\\text{test}} (\\hat{y}_j - y_j)^2"
   ],
   "legenda": [
    [
     null,
     null,
     "polynomial degree — the flexibility of the model (slider)"
    ],
    [
     null,
     null,
     "the model curve (black); d + 1 coefficients"
    ],
    [
     null,
     null,
     "the error on the points the model has seen (blue)"
    ],
    [
     null,
     null,
     "the error on new points (orange dashes)"
    ],
    [
     null,
     "\\text{variance}",
     "how much the model changes with the sample (purple curve)"
    ]
   ],
   "intro": "In pure Python: we turn x into \"features\" 1, t, t², …, set up the least squares equations (XᵀX · w = Xᵀy) and solve them with Gaussian elimination. LinearRegression does the same (in another, more stable way — the result is the same).",
   "python": "x_tr = [{{x_tr}}]\ny_tr = [{{y_tr}}]\nx_te = [{{x_te}}]\ny_te = [{{y_te}}]\ndeg = {{d}}  #@d\ndef features(x):                    # 1, t, t², … (t = 2x − 1: the powers do not blow up)\n    t, r, p = 2 * x - 1, [], 1.0\n    for _ in range(deg + 1):\n        r.append(p); p *= t\n    return r\nX = [features(x) for x in x_tr]\nk = deg + 1\nA = [[sum(r[i] * r[j] for r in X) for j in range(k)] + [sum(r[i] * y for r, y in zip(X, y_tr))] for i in range(k)]\nfor c in range(k):                  # Gaussian elimination\n    m = max(range(c, k), key=lambda i: abs(A[i][c]))\n    A[c], A[m] = A[m], A[c]\n    for i in range(c + 1, k):\n        f = A[i][c] / A[c][c]\n        A[i] = [a - f * b for a, b in zip(A[i], A[c])]\nw = [0.0] * k\nfor i in reversed(range(k)):\n    w[i] = (A[i][k] - sum(A[i][j] * w[j] for j in range(i + 1, k))) / A[i][i]\ndef model(x):  #@f\n    return sum(a * b for a, b in zip(w, features(x)))\nmse_tr = sum((model(x) - y) ** 2 for x, y in zip(x_tr, y_tr)) / len(x_tr)  #@tr\nmse_te = sum((model(x) - y) ** 2 for x, y in zip(x_te, y_te)) / len(x_te)  #@te\nprint(f\"{mse_tr:.4f} {mse_te:.4f}\")\n#> {{tr|4}} {{te|4}}"
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>Both errors large</b> → underfitting: a more flexible model, more / better features, weaker regularization."
    },
    {
     "html": "<b>Both small and close</b> → just right. With a similar result, pick the simpler model."
    },
    {
     "html": "<b>Train ≪ test</b> → overfitting: a simpler model, regularization (Ridge/Lasso, <code>max_depth</code>, <code>min_samples_leaf</code>), more data, fewer features."
    }
   ],
   "praktyka": "<b>In ML practice:</b> always compare the training result with validation/test (<code>model.score(X_train, y_train)</code> vs <code>model.score(X_test, y_test)</code>). Every model has the same \"flexibility ↔ error\" pattern: tree <code>max_depth</code>, <code>n_neighbors</code> in kNN (small k = overfitting), <code>C</code> in SVM and logistic regression, the number of epochs in a network. A hyperparameter is chosen with cross-validation (<code>GridSearchCV</code>), and the test is kept for the very end. <i>Next:</i> learning curve (will more data help?), Ridge regularization, cross-validation."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Find the SMALLEST degree at which the model stops underfitting (test error below 0.15).",
    "stan": "degree {{d}} · test {{te|3}}",
    "ok": "Degree 3 is enough to catch the \"wave\".",
    "podpowiedz": "A line (1) and a parabola (2) cannot make a \"hill and a valley\"."
   },
   {
    "tresc": "<b>B.</b> On sample A set the degree at which the training error is below 0.01 and the test error above 0.5 — classic overfitting.",
    "stan": "degree {{d}} · train {{tr|4}} · test {{te|3}}",
    "ok": "The model knows the training set by heart and cannot do anything outside it.",
    "podpowiedz": "Look at the end of the lower chart."
   },
   {
    "tresc": "<b>C.</b> How many coefficients (including the intercept) does a polynomial of degree 4 have?",
    "wyjasnienie": "w₀ + w₁x + w₂x² + w₃x³ + w₄x⁴ — five numbers to learn. With 5 training points such a polynomial passes exactly through each of them (training error 0).",
    "podpowiedz": "The degree + 1."
   }
  ]
 },
 "pojecie-ols": {
  "zajawka": "a line through 6 points: the squared errors in the picture — the best line has the smallest sum of them",
  "lead": "You can draw infinitely many lines through a cloud of points. Which one is \"the best\"? The one for which the sum of <b>squares</b> of the vertical errors is the smallest — hence the name: the method of least squares (OLS). This is how <code>LinearRegression</code> and <code>np.polyfit</code> learn.",
  "przewidz": {
   "pytanie": "I am showing the best line (green). Can any other line have an even smaller sum of squared errors?",
   "opcje": [
    "yes, you can always do better",
    "no — the best line has the smallest possible sum",
    "it depends on the colour"
   ],
   "wyjasnienie": "The best line (green) has SSE = {{sse|3}} — no line has a smaller one. Yours has {{sseU|3}} ({{ile_wiecej|1}}% more). Click \"fit\" and you will get close to the minimum."
  },
  "obraz_tytul": "turn the slope and the intercept, drag the points",
  "obraz_opis": "Sales points, your line with the squared errors and the best least squares line",
  "podpis": "<b>Black line</b> = yours (sliders). <b class=\"k-czerwony\">Red dashes</b> = the errors (residuals), <b class=\"k-czerwony\">red squares</b> = their squares — the sum of their areas is the SSE. <b class=\"k-zielony\">Green dashed</b> (after ticking \"show the best line\") = the best line (the smallest possible sum of areas).",
  "kontrolki": [
   {
    "etykieta": "slope a"
   },
   {
    "etykieta": "intercept b"
   },
   {
    "etykieta": "show the best line"
   },
   {
    "etykieta": "✓ fit (OLS)"
   },
   {
    "etykieta": "↺ points and line"
   }
  ],
  "liczby": [
   {
    "et": "your line: SSE"
   },
   {
    "et": "best: SSE"
   },
   {
    "et": "yours is worse by"
   },
   {
    "et": "R² of the best",
    "pod": "share of the variability explained"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>Almost optimal!</b> Your sum of squares ({{sseU|2}}) is only {{ile_wiecej|1}}% larger than the smallest possible ({{sse|2}})."
    },
    {
     "tekst": "<b>Close, but not the best:</b> SSE {{sseU|2}} instead of {{sse|2}} (+{{ile_wiecej|0}}%). Try changing a and b in turn — watch whether the areas of the squares shrink."
    },
    {
     "tekst": "<b>The line is far from the points:</b> SSE {{sseU|1}} — {{ile_wiecej|0}}% more than the best ({{sse|2}}). The largest square belongs to week {{i_max}} (area {{kw_max|2}})."
    }
   ],
   "akapity": [
    "<b>The idea.</b> The error (residual) in each week = the real sales − what the line says. We square it (so that a minus does not cancel a plus and big mistakes hurt more) and add them up: SSE = {{sseU|3}} for your line.",
    "<b>The best line has a formula.</b> Slope b₁ = Σ(x − x̄)(y − ȳ) ÷ Σ(x − x̄)² = {{sxy|3}} ÷ {{sxx|3}} = {{b1|3}}; intercept b₀ = ȳ − b₁·x̄ = {{yb|3}} − {{b1|3}}·{{xb|1}} = {{b0|3}}. The best line always passes through the point of means (x̄, ȳ).",
    "<b>How to read it.</b> b₁ = {{b1|2}}: every extra thousand PLN spent on advertising gives on average {{b1|2}} thousand more units sold. R² = {{r2|3}}: this much of the variability of sales is \"explained\" by the line. Forecast for a week with advertising 7: {{pred7|2}}.",
    "<b>Watch out for outliers.</b> Drag one point up high — the square of its error is huge, so the whole line tilts towards it. OLS is sensitive to outliers."
   ]
  },
  "biblioteka": {
   "intro": "The best line is computed by <code>np.polyfit</code> or <code>LinearRegression</code> — it is the same result:",
   "kod": "import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\nx = np.array([{{x}}])  #@xy\ny = np.array([{{y}}])\nb1, b0 = np.polyfit(x, y, 1)  #@b1 b0\nprint(f\"polyfit: b1 = {b1:.3f}, b0 = {b0:.3f}\")\n#> polyfit: b1 = {{b1|3}}, b0 = {{b0|3}}\nmodel = LinearRegression().fit(x.reshape(-1, 1), y)\nprint(f\"sklearn: b1 = {model.coef_[0]:.3f}, b0 = {model.intercept_:.3f}, R² = {model.score(x.reshape(-1, 1), y):.3f}\")\n#> sklearn: b1 = {{b1|3}}, b0 = {{b0|3}}, R² = {{r2|3}}\nsse = np.sum((y - (b0 + b1 * x)) ** 2)  #@kw\nprint(f\"smallest sum of squares = {sse:.3f}\")\n#> smallest sum of squares = {{sse|3}}",
   "opis": "sklearn wants X as a 2D table (hence <code>reshape(-1, 1)</code>), and y as 1D. The full table of statistics (standard errors, p-value): <code>statsmodels.api.OLS(y, sm.add_constant(x)).fit().summary()</code>."
  },
  "wzor": {
   "legenda": [
    [
     null,
     null,
     "points (weeks)"
    ],
    [
     null,
     null,
     "the sum of squared errors — the areas of the red squares"
    ],
    [
     null,
     null,
     "the slope of the best line"
    ],
    [
     null,
     null,
     "the intercept (the value at x = 0)"
    ],
    [
     null,
     null,
     "your line from the sliders"
    ]
   ],
   "python": "x = [{{x}}]  #@xy\ny = [{{y}}]\nn = len(x)\nxs, ys = sum(x) / n, sum(y) / n\nsxy = sum((a - xs) * (b - ys) for a, b in zip(x, y))\nsxx = sum((a - xs) * (a - xs) for a in x)\nb1 = sxy / sxx  #@b1\nb0 = ys - b1 * xs  #@b0\nsse = sum((b - (b0 + b1 * a)) ** 2 for a, b in zip(x, y))  #@kw\nmine = sum((b - ({{a}} * a + {{b}})) ** 2 for a, b in zip(x, y))  #@linia\nprint(f\"{b1:.3f} {b0:.3f} {sse:.3f} {mine:.3f}\")\n#> {{b1|3}} {{b0|3}} {{sse|3}} {{sseU|3}}"
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>R² ≥ 0.7</b>: the line describes the points well — you can forecast (within the range of the data!)."
    },
    {
     "html": "<b>R² 0.3–0.7</b>: there is a trend, but a lot stays unexplained — look for extra features."
    },
    {
     "html": "<b>R² &lt; 0.3</b>: the line fits poorly — the relationship may be curved or not exist at all. Look at the residual plot."
    }
   ],
   "praktyka": "<b>In DA/ML practice:</b> <code>LinearRegression</code> is the starting point (baseline) of every regression; <code>sns.regplot</code> draws the same line with a confidence band. After fitting, check the residuals: no pattern = good, an arc = a missing curve (<code>PolynomialFeatures</code>), a funnel = growing spread (the logarithm of the target). Outliers tilt the line — consider <code>HuberRegressor</code> or removing them. Many features at once: the same formula in matrix form β = (XᵀX)⁻¹Xᵀy. <i>Next:</i> confidence intervals in regression, Ridge, overfitting."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Using only the sliders (without \"fit\") set a line with an SSE at most 10% larger than the best one.",
    "stan": "your SSE {{sseU|3}} · best {{sse|3}} · +{{ile_wiecej|1}}%",
    "ok": "Almost least squares!",
    "podpowiedz": "Turn on \"show the best line\" and lay the black one over it."
   },
   {
    "tresc": "<b>B.</b> Drag the points so that the best line GOES DOWN (b₁ &lt; 0).",
    "ok": "Sales fall week by week — b₁ is negative.",
    "podpowiedz": "Raise the first weeks, lower the last ones."
   },
   {
    "tresc": "<b>C.</b> Points (1, 2), (2, 4), (3, 6). What is the slope b₁ of the best line?",
    "wyjasnienie": "The points lie perfectly on the line y = 2x: b₁ = 2, b₀ = 0, SSE = 0.",
    "podpowiedz": "How much does y grow when x grows by 1?"
   }
  ]
 },
 "metoda-sklearn-narzedzia-leksykon-4": {
  "zajawka": "the same model on 12…40 points: does the validation error go down, and will more data help at all",
  "lead": "You have a weak model and you wonder: collect more data or change the model? The learning curve answers: you train the same model on a bigger and bigger part of the data and watch two errors — on the training data and on validation. Their shape tells you what the problem is.",
  "przewidz": {
   "pytanie": "A very flexible model (degree 9) on 12 points overfitted. What will happen to the validation error when you give it 40 points?",
   "opcje": [
    "it will go down clearly",
    "it will go up",
    "it will not change"
   ],
   "wyjasnienie": "With 12 points validation had a huge error (the curve went wild between the points), with 40 only {{va|3}}. More data helps a flexible model a lot — \"memorising\" the noise stops paying off."
  },
  "obraz_tytul": "change the flexibility of the model and the amount of training data",
  "obraz_opis": "The model fitted to the first m points and the training and validation error curves depending on the amount of data",
  "podpis": "<b>Left:</b> <b class=\"k-niebieski\">blue</b> = points used for learning (the first m), grey = not used yet, <b class=\"k-pomaranczowy\">orange circles</b> = validation. <b>Right:</b> the training error (blue) and validation error (orange) for m = 12…40; the gold bar = the gap between them at the chosen m.",
  "kontrolki": [
   {
    "opcje": [
     [
      "simple (degree 1)"
     ],
     [
      "medium (degree 3)"
     ],
     [
      "flexible (degree 9)"
     ]
    ]
   },
   {
    "etykieta": "training data m"
   }
  ],
  "liczby": [
   {
    "et": "MSE train",
    "pod": "on {{m}} learning points"
   },
   {
    "et": "MSE validation",
    "pod": "on 25 new points"
   },
   {
    "et": "gap validation − train",
    "pod": "at m = 40: {{luka_ost|4}}"
   },
   {
    "et": "validation at 12 → 40 points",
    "pod": "does more data help?"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>High bias (underfitting).</b> Both curves met high up (validation at 40 points: {{va_ost|3}}, train {{tr_ost|3}}). More data will NOT help — the model is too simple. Change the model or add features."
    },
    {
     "tekst": "<b>High variance (overfitting).</b> At {{m}} points train {{tr|3}}, validation {{va|3}} — a big gap. The validation curve goes down with m, so <b>more data will help</b> (or regularization / a simpler model)."
    },
    {
     "tekst": "<b>A well-chosen model.</b> Validation {{va|3}} is close to train {{tr|3}} and both are low — with this model adding data will give little now."
    }
   ],
   "akapity": [
    "<b>The idea.</b> On small data it is easy to learn \"by heart\" — training is good, validation is bad. With every new point it is harder to fit the noise: the training error goes up, the validation error goes down, and the curves move closer together.",
    "<b>Two typical shapes.</b> (1) Both curves meet quickly and stay high → the model is too simple (bias): more data will not help. (2) There is a big gap between the curves and validation still goes down → the model is too flexible (variance): more data or regularization will help.",
    "<b>How to read this example.</b> Degree 1: an error of about 0.29 regardless of the amount of data (a line cannot make a wave). Degree 3: good already from 12 points. Degree 9: a disaster at 12, and at 40 almost as good as degree 3."
   ]
  },
  "biblioteka": {
   "intro": "A loop over training sizes (this is exactly what <code>learning_curve</code> does, only with cross-validation):",
   "opis": "A ready-made function: <code>sizes, tr, va = learning_curve(model, X, y, train_sizes=np.linspace(0.1, 1, 6), cv=5, scoring=\"neg_mean_squared_error\")</code> — it returns results for every size and every fold (average them: <code>-tr.mean(axis=1)</code>, <code>-va.mean(axis=1)</code>)."
  },
  "wzor": {
   "tex": [
    "\\cz{tr}{E_{tr}(m)} = \\frac{1}{m}\\sum_{i \\le m} (\\hat{y}_m(x_i) - y_i)^2 \\qquad \\cz{va}{E_{val}(m)} = \\frac{1}{n_{val}}\\sum_{j} (\\hat{y}_m(x_j) - y_j)^2 \\qquad \\cz{luka}{\\text{gap}} = E_{val} - E_{tr}"
   ],
   "legenda": [
    [
     null,
     null,
     "the amount of training data (slider)"
    ],
    [
     null,
     null,
     "the model trained on the first m points"
    ],
    [
     null,
     null,
     "the training error (blue curve)"
    ],
    [
     null,
     null,
     "the validation error (orange)"
    ],
    [
     null,
     "\\text{gap}",
     "the distance between the curves (gold bar)"
    ]
   ],
   "intro": "Pure Python: the same polynomial as in the Live formula \"Overfitting\" (features 1, t, t², …; normal equations; Gaussian elimination) — only for the chosen m.",
   "python": "x = [{{x_tr}}]  #@m\ny = [{{y_tr}}]\nx_val = [{{xv}}]  #@va\ny_val = [{{yv}}]\ndeg = {{d}}  #@d\ndef features(x):\n    t, r, p = 2 * x - 1, [], 1.0\n    for _ in range(deg + 1):\n        r.append(p); p *= t\n    return r\nX = [features(v) for v in x]\nk = deg + 1\nA = [[sum(r[i] * r[j] for r in X) for j in range(k)] + [sum(r[i] * t for r, t in zip(X, y))] for i in range(k)]\nfor c in range(k):\n    m = max(range(c, k), key=lambda i: abs(A[i][c]))\n    A[c], A[m] = A[m], A[c]\n    for i in range(c + 1, k):\n        f = A[i][c] / A[c][c]\n        A[i] = [a - f * b for a, b in zip(A[i], A[c])]\nw = [0.0] * k\nfor i in reversed(range(k)):\n    w[i] = (A[i][k] - sum(A[i][j] * w[j] for j in range(i + 1, k))) / A[i][i]\nmodel = lambda v: sum(a * b for a, b in zip(w, features(v)))\ntr = sum((model(a) - b) ** 2 for a, b in zip(x, y)) / len(x)  #@tr\nva = sum((model(a) - b) ** 2 for a, b in zip(x_val, y_val)) / len(x_val)  #@va\nprint(f\"{tr:.4f} {va:.4f}\")\n#> {{tr|4}} {{va|4}}"
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>The curves met high up</b> → bias: a better model, more / better features, weaker regularization. Collecting data is a waste of time."
    },
    {
     "html": "<b>A big gap, validation goes down</b> → variance: more data, regularization (Ridge, <code>max_depth</code>), a simpler model, fewer features."
    },
    {
     "html": "<b>Both low and close</b> → the model fits; more data will give little."
    }
   ],
   "praktyka": "<b>In ML practice:</b> <code>learning_curve</code> (sklearn) or <code>LearningCurveDisplay.from_estimator(model, X, y)</code> draws it in one line; always with cross-validation and <code>shuffle=True</code> when the data is ordered. It is one of the first diagnostic tools, before you start tuning hyperparameters — it tells you whether the problem lies in the data or in the model. A related one is <code>validation_curve</code> (error vs parameter value) — see the Live formula \"Overfitting\". <i>Next:</i> cross-validation, regularization, GridSearchCV."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Find a model that more data does NOT help (validation at 12 and at 40 points almost the same, but high).",
    "stan": "degree {{d}} · validation at 40: {{va_ost|3}} · gap {{luka_ost|3}}",
    "ok": "Bias: a line will not make a wave, however much data you give it.",
    "podpowiedz": "The simplest model."
   },
   {
    "tresc": "<b>B.</b> For the flexible model (degree 9) find the smallest m at which validation drops below 0.2.",
    "stan": "m = {{m}} · validation {{va|3}}",
    "ok": "20 points were already enough for the polynomial to stop going wild.",
    "podpowiedz": "Move m from the left and watch the orange number."
   },
   {
    "tresc": "<b>C.</b> Training has MSE 0.05, validation 0.45, and validation still clearly goes down with the amount of data. What to do: (1) collect more data, (2) take a simpler model with fewer features… Type the number of the answer that will NOT help: (3) shrink the training set.",
    "wyjasnienie": "A big gap + falling validation = variance. More data (1) and a simpler model / regularization (2) help. Less data (3) will only make things worse.",
    "podpowiedz": "Which of the three things increases overfitting?"
   }
  ]
 },
 "metoda-27-rozklady-zmiennych-dyskretnych-1": {
  "zajawka": "how many of n customers will buy when each buys with chance p: bars P(X = k), the sum of the bars = P(X ≤ k)",
  "lead": "20 customers enter a shop, each buys with a 30% chance — independently of the others. How many will buy? Once 4, once 8, most often about 6. The binomial distribution tells how often each number happens: two numbers are enough — n (how many trials) and p (the chance of success in one).",
  "przewidz": {
   "pytanie": "20 customers, each buys with p = 0.3. Which number of buyers is the MOST likely?",
   "wyjasnienie": "The highest bar is k = {{moda}}: P(X = 6) = {{pmf_k|4}} — about {{na100}}%. This is close to the mean n·p = {{mu|1}}. But still, in over 80% of cases you will get a number other than 6!"
  },
  "obraz_tytul": "change n and p, move k (the triangle under the axis)",
  "obraz_opis": "Probability bars of the binomial distribution with the chosen range and the mean marked",
  "podpis": "<b>The bar above k</b> = P(X = k): the chance that exactly k people buy. <b class=\"k-zloty-ciemny\">Gold bars</b> = the chosen range; their sum is the result at the top. Dashed = the mean n·p. <b class=\"k-czerwony\">Red curve</b> (after ticking \"show the normal approximation\") = the approximation by the normal distribution.",
  "kontrolki": [
   {
    "etykieta": "how many customers n"
   },
   {
    "etykieta": "chance of buying p"
   },
   null,
   {
    "etykieta": "compute:"
   },
   {
    "etykieta": "show the normal approximation"
   }
  ],
  "liczby": [
   {
    "pod": "≈ {{na100}} days out of 100"
   },
   {
    "pod": "one bar"
   },
   {
    "et": "mean n·p · deviation"
   },
   {
    "et": "normal approximation",
    "pod": "difference {{roznica_n|4}}"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>{{zapis}} = {{P|3}} — almost certain.</b> On about {{na100}} days out of 100, {{pojed}} people will buy."
    },
    {
     "tekst": "<b>{{zapis}} = {{P|4}} — a rarity.</b> If this happened, it is worth checking whether p really is {{p}} (this is already thinking like in a statistical test)."
    },
    {
     "tekst": "<b>{{zapis}} = {{P|3}}</b> — on roughly {{na100}} days out of 100, {{pojed}} people will buy."
    }
   ],
   "akapity": [
    "<b>The idea.</b> Every customer is a \"coin toss\" with a chance p = {{p}} of success. X counts the successes in n = {{n}} tosses. Most often you get around the mean n·p = {{mu|1}}, and the typical spread is √(n·p·(1 − p)) = {{sd|2}}.",
    "<b>Where does a bar come from?</b> P(X = k) = (the number of ways to choose k buyers out of n) × p^k × (1 − p)^(n − k). E.g. for k = {{k}}: C({{n}}, {{k}}) · {{p}}^{{k}} · {{q}}^(n − k) = {{pmf_k|4}}.",
    "<b>\"At most\" and \"at least\"</b> are sums of bars. P(X ≤ k) is computed by <code>cdf</code>, and P(X ≥ k) = 1 − P(X ≤ k − 1) — in scipy <code>sf(k − 1)</code>. Watch out for the \"− 1\": it is the most common mistake.",
    "<b>The normal approximation</b> (with the ±0.5 correction) works when n·p and n·(1 − p) are larger than about 5. The difference now is {{roznica_n|4}}."
   ]
  },
  "biblioteka": {
   "intro": "In scipy the whole distribution lives in <code>stats.binom</code>:",
   "kod": "from scipy import stats\n\nn, p = {{n}}, {{p}}  #@n p\nprint(f\"P(X = {{k}}) = {stats.binom.pmf({{k}}, n, p):.4f}\")  #@pmf\n#> P(X = {{k}}) = {{pmf_k|4}}\nprint(f\"{{zapis}} = {{{scipy}}:.4f}\")  #@P\n#> {{zapis}} = {{P|4}}\nprint(f\"mean {stats.binom.mean(n, p):.2f}, deviation {stats.binom.std(n, p):.2f}\")  #@mu\n#> mean {{mu|2}}, deviation {{sd|2}}",
   "opis": "Sampling: <code>np.random.default_rng(0).binomial(n, p, size=1000)</code> — 1000 simulated days; their histogram looks like these bars. The distribution of the number of trials until the first success is <code>stats.geom</code>, and of events in time — <code>stats.poisson</code>."
  },
  "wzor": {
   "legenda": [
    [
     null,
     null,
     "the number of trials (customers)"
    ],
    [
     null,
     null,
     "the chance of success in one trial"
    ],
    [
     null,
     null,
     "one bar"
    ],
    [
     null,
     null,
     "the sum of the gold bars"
    ],
    [
     null,
     null,
     "the mean (dashed)"
    ],
    [
     null,
     null,
     "the normal approximation (red)"
    ]
   ],
   "python": "import math\n\nn, p = {{n}}, {{p}}  #@n p\ndef pmf(k):  #@pmf\n    return math.comb(n, k) * p ** k * (1 - p) ** (n - k)\nresult = sum(pmf(i) for i in {{rng}})  #@P\nprint(f\"{pmf({{k}}):.4f} {result:.4f}\")\n#> {{pmf_k|4}} {{P|4}}"
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>P ≥ 0.95</b>: it will be like this almost always — you can plan (e.g. stock for \"at most k\")."
    },
    {
     "html": "<b>P from 0.05 to 0.95</b>: ordinary uncertainty — give the result as a chance, not a certainty."
    },
    {
     "html": "<b>P &lt; 0.05</b>: a rare event. If it does happen, suspect that p is different — this is the logic of the binomial test (<code>stats.binomtest</code>)."
    }
   ],
   "praktyka": "<b>In DA practice:</b> the binomial describes every number of \"successes out of n\": conversions in an A/B test, defective items in a batch, \"yes\" answers in a survey. The share of successes k/n has the standard error √(p(1 − p)/n) — hence confidence intervals for percentages and the A/B test. <b>In ML:</b> accuracy on a test of n examples is also \"successes out of n\" — with 100 examples a difference of 0.85 vs 0.88 can easily be chance. <i>Next:</i> A/B test (chi-square), the Poisson distribution, the normal approximation."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> With n = 20 set p so that exactly 10 buyers is the most likely.",
    "stan": "p = {{p}} · highest bar: {{moda}}",
    "ok": "p = 0.5 — symmetric bars around 10.",
    "podpowiedz": "The mean n·p should be 10."
   },
   {
    "tresc": "<b>B.</b> The chance of buying is p = 0.1. How many customers n are needed so that with a chance of at least 90% at least one buys? (set P(X ≥ 1))",
    "podpowiedz": "P(X ≥ 1) = 1 − P(nobody) = 1 − 0.9ⁿ. Increase n."
   },
   {
    "tresc": "<b>C.</b> 50 customers, each buys with p = 0.2. How many will buy on average?",
    "wyjasnienie": "n·p = 50 · 0.2 = 10. The spread: √(50 · 0.2 · 0.8) = √8 ≈ 2.83.",
    "podpowiedz": "The mean of the binomial is n·p."
   }
  ]
 },
 "metoda-33-test-chi-kwadrat-1": {
  "zajawka": "two versions of a page, conversion 5% vs 6.5%: a 2×2 table, expected counts, χ², p-value — and how many people you need",
  "lead": "Version A of the page sells to 5% of visitors, version B — to 6.5%. Is B really better, or is it luck? The chi-square test compares what we see in the \"bought / did not buy\" table with what we would expect if the version did not matter at all.",
  "przewidz": {
   "pytanie": "The same difference of 5% vs 6.5%, but with only 200 people per version. Will the test find it significant?",
   "opcje": [
    "yes",
    "no — with 200 people it can be chance"
   ],
   "wyjasnienie": "With n = 200: {{kA}} vs {{kB}} buyers, p = {{p|3}} — far from significance. The same difference with 1000 people per version gives p of about 0.18, and with 5000 — clearly below 0.05. Small differences need large samples."
  },
  "obraz_tytul": "change the number of visitors and the conversions of both versions",
  "obraz_opis": "Conversion bars of versions A and B with 95% confidence intervals",
  "podpis": "<b>Bars</b> = the conversion of each version, <b>whiskers</b> = the 95% confidence interval (p ± 1.96·√(p(1 − p)/n)). When the whiskers overlap a lot, the difference can easily be chance. Below: the table of observed and expected counts.",
  "kontrolki": [
   {
    "etykieta": "people per version n"
   },
   {
    "etykieta": "conversion A"
   },
   {
    "etykieta": "conversion B"
   },
   {
    "etykieta": "Yates correction (the default in scipy)"
   }
  ],
  "liczby": [
   {
    "et": "bought A · B",
    "pod": "out of {{n}} per version"
   },
   {
    "et": "difference",
    "pod": "B relative to A: {{lift|1}}%"
   },
   {
    "pod": "correction: {{kor_txt}}"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>p = {{p|4}} &lt; {{alfa}}: the difference is significant.</b> If the version did not matter, we would see such a big difference ({{roz_abs_pp|2}} pp) with {{n}} people per version in about {{na1000}} tests out of 1000. We roll out the better version — but check whether {{roz_abs_pp|2}} pp is worth the change."
    },
    {
     "tekst": "<b>p = {{p|4}} ≥ {{alfa}}: we cannot claim a difference.</b> {{roz_abs_pp|2}} pp with {{n}} people per version is a result that chance gives in about {{na1000}} tests out of 1000. Maybe there is a difference, but the sample is too small — collect more data (plan n in advance)."
    }
   ],
   "akapity": [
    "<b>The idea.</b> If both versions sold equally well, we would expect {{E11|1}} buyers in each (the average of both). We see {{kA}} and {{kB}}. χ² adds up \"(observed − expected)² ÷ expected\" over the four cells of the table: {{chi|3}}.",
    "<b>p-value</b> = how often chance would give a χ² of at least {{chi|2}} if the versions were the same: {{p|4}}. With the Yates correction (scipy applies it by default for 2×2) p = {{p_z|4}}, without it {{p_bez|4}} — the correction is more cautious.",
    "<b>Sample size.</b> With the same difference the p-value goes down as n grows: the whiskers shrink like 1/√n. Small differences (1–2 pp at a 5% conversion) need thousands of people per version.",
    "<b>Conclusion.</b> Significance ≠ importance: with a million people even 0.1 pp will be \"significant\". Always give the difference with a confidence interval, and set n and α BEFORE the test starts (no peeking along the way)."
   ]
  },
  "biblioteka": {
   "intro": "In scipy: <code>stats.chi2_contingency</code> on a 2×2 table (rows = versions, columns = bought / did not):",
   "kod": "from scipy import stats\n\ntable = [[{{kA}}, {{nieA}}],      # A: bought, did not buy  #@O\n         [{{kB}}, {{nieB}}]]      # B\nchi2, p, dof, expected = stats.chi2_contingency(table, correction={{kor_txt}})  #@chi p E\nprint(f\"chi2 = {chi2:.3f}, p = {p:.4f}, df = {dof}\")\n#> chi2 = {{chi|3}}, p = {{p|4}}, df = 1\nprint(\"expected:\", expected.round(1).tolist())  #@E\n#> expected: {{E_txt}}\nprint(\"significant difference\" if p < {{alfa}} else \"no grounds (it may be chance)\")\n#> {{decyzja}}",
   "opis": "The same with a test for proportions: <code>statsmodels.stats.proportion.proportions_ztest([{{kA}}, {{kB}}], [{{n}}, {{n}}])</code> (without the correction it gives the same p as chi2 with <code>correction=False</code>). How many people you need: <code>statsmodels.stats.power.NormalIndPower().solve_power(…)</code>."
  },
  "wzor": {
   "tex": [
    "\\cz{chi}{\\chi^2} = \\sum_{\\text{4 cells}} \\frac{(\\cz{O}{O} - \\cz{E}{E})^2}{\\cz{E}{E}} \\qquad \\cz{E}{E_{ij}} = \\frac{\\text{row sum}_i \\cdot \\text{column sum}_j}{N} \\qquad \\cz{p}{p} = P(\\chi^2_1 \\ge \\chi^2)",
    "E_{A,\\text{bought}} = \\frac{ {{n}} \\cdot ({{kA}} + {{kB}}) }{ 2\\cdot{{n}} } = {{E11|1}} \\qquad \\chi^2 = {{chi|3}},\\; p = {{p|4}}"
   ],
   "legenda": [
    [
     null,
     null,
     "observed counts (the table)"
    ],
    [
     null,
     null,
     "expected, if the version had no effect"
    ],
    [
     null,
     null,
     "the statistic: the sum of the \"distances\" of the observations from the expectations"
    ],
    [
     null,
     null,
     "p-value from the χ² distribution with 1 degree of freedom"
    ],
    [
     null,
     "\\pm 1.96\\,SE",
     "the whiskers in the picture"
    ]
   ],
   "python": "import math\n\nO = [[{{kA}}, {{nieA}}], [{{kB}}, {{nieB}}]]  #@O\nN = sum(map(sum, O))\nrows = [sum(w) for w in O]\ncols = [O[0][j] + O[1][j] for j in range(2)]\nchi2 = 0\nfor i in range(2):\n    for j in range(2):\n        E = rows[i] * cols[j] / N  #@E\n        o = O[i][j]\n        if {{kor_txt}}:                     # Yates correction: the observation 0.5 closer to the expected one\n            o += min(0.5, abs(E - o)) * (1 if E > o else -1 if E < o else 0)\n        chi2 += (o - E) ** 2 / E  #@chi\np = math.erfc(math.sqrt(chi2 / 2))       # the χ² tail with 1 degree of freedom  #@p\nprint(f\"{chi2:.3f} {p:.4f}\")\n#> {{chi|3}} {{p|4}}"
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>Significant</b>: the difference is probably not chance. Also judge whether it pays off (the confidence interval of the difference, the cost of rolling it out)."
    },
    {
     "html": "<b>Not significant, but a sizeable difference</b>: probably the sample is too small — the test has low power. Plan a bigger n."
    },
    {
     "html": "<b>Not significant and a small difference</b>: the versions are practically equal — pick the one that is cheaper to maintain."
    }
   ],
   "praktyka": "<b>In DA practice:</b> A/B tests on conversions, clicks, cancellations — a 2×2 table and <code>chi2_contingency</code> or a test for proportions. With many variants at once (A/B/C/D) the risk of a false discovery grows → the Bonferroni correction. The same test checks the dependence of two categorical features (sex × survival on the Titanic: <code>pd.crosstab</code> → <code>chi2_contingency</code>). Condition: expected counts ≥ 5 in every cell (otherwise <code>stats.fisher_exact</code>). <i>Next:</i> test power and planning n, the t-test for means (e.g. basket value), the confidence interval of a difference of proportions."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Conversions 5% vs 6% (a difference of 1 pp). Find the smallest n on the list at which the test (with the correction, α = 0.05) finds the difference significant.",
    "ok": "Only a few thousand people per version detect a difference of 1 pp.",
    "podpowiedz": "Set A = 5%, B = 6% and increase n."
   },
   {
    "tresc": "<b>B.</b> Set a big difference (at least 3 pp) that still comes out NOT SIGNIFICANT.",
    "stan": "difference {{roz_abs_pp|2}} pp · n = {{n}} · p = {{p|4}}",
    "ok": "A small sample = big uncertainty, even with a big difference.",
    "podpowiedz": "Lower n to 100."
   },
   {
    "tresc": "<b>C.</b> 100 people per version: 10 bought A, 20 bought B. How many buyers do we EXPECT in version A if the version had no effect?",
    "wyjasnienie": "In total 30 out of 200 bought (15%). With no difference we expect 15% · 100 = 15 buyers in each version.",
    "podpowiedz": "The common conversion times the number of people in the version."
   }
  ]
 },
 "metoda-ml-kmeans-klaster-nie-jest-klasa-api-1": {
  "zajawka": "12 customers on a map: assign to the nearest centre → move the centre to the mean → repeat; inertia and the \"elbow\"",
  "lead": "k-means splits points into k groups without any labels. The recipe is simple: place k \"centres\", assign every point to the nearest centre, move every centre to the mean of its points — and repeat until nothing changes. See it step by step.",
  "przewidz": {
   "pytanie": "You start with three centres, two of which stand in the same group (bottom left). Will k-means always find the 3 \"natural\" groups?",
   "opcje": [
    "yes, always",
    "no — the result depends on the start"
   ],
   "wyjasnienie": "From the \"first 3 points\" start the algorithm gets stuck: inertia {{inertia|1}}, groups {{rozm_txt}} — two centres share the bottom-left group, and the two others got one common centre. From the \"spread out\" start you get 12.7. That is why sklearn picks the start more cleverly (\"k-means++\"), and with <code>n_init=10</code> it starts 10 times and takes the best result."
  },
  "obraz_tytul": "change k and the step of the algorithm, drag the customers",
  "obraz_opis": "Points on a plane coloured by group, group centres with the trace of their movement and an inertia chart for k from 1 to 4",
  "podpis": "<b>Dots</b> = customers (colour = the group in this step; with a black outline = the starting points of the centres). <b>×</b> = group centres, dashed traces = how they moved. Thin lines = \"which centre am I closest to\". <b>Right:</b> inertia (the sum of squared distances to the centres) for k = 1…4.",
  "kontrolki": [
   {
    "etykieta": "number of groups k"
   },
   {
    "etykieta": "algorithm step"
   },
   {
    "etykieta": "start of the centres:",
    "opcje": [
     [
      "two side by side"
     ],
     [
      "spread out"
     ],
     [
      "first k points"
     ]
    ]
   },
   {
    "etykieta": "↺ customers"
   }
  ],
  "liczby": [
   {
    "et": "inertia at step {{it}}",
    "pod": "at the end: {{inertia|2}}"
   },
   {
    "et": "steps to the end",
    "pod": "after that nothing changes"
   },
   {
    "et": "group sizes",
    "pod": "after finishing"
   },
   {
    "pod": "look for the \"elbow\""
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>Step {{it}} of {{n_krokow}}:</b> the centres are still moving, inertia {{inH|2}} (at the end it will be {{inertia|2}}). Move the \"step\" slider further."
    },
    {
     "tekst": "<b>The algorithm got stuck in a worse solution:</b> inertia {{inertia|2}}, while from another start you can get down to {{najl|2}}. Every step only improves what is there — it will not \"jump\" to a better grouping. Change the start."
    },
    {
     "tekst": "<b>k = 1:</b> one centre = the mean of all points; inertia {{inertia|1}} is simply the total spread of the data."
    },
    {
     "tekst": "<b>Done after {{n_krokow}} steps:</b> groups {{rozm_txt}}, inertia {{inertia|2}}. The next step changes nothing any more — the algorithm stops."
    }
   ],
   "akapity": [
    "<b>The idea.</b> Two moves in turn: (1) <i>assign</i> — every point goes to the nearest ×; (2) <i>move</i> — every × stands at the mean of its points. Every step reduces (or keeps) the inertia, so the algorithm always ends.",
    "<b>Inertia</b> = the sum of squared distances of the points from their centres: the smaller, the tighter the groups. But as the number of groups grows → the inertia always goes down (at k = 12 it would be 0). That is why you look for the \"elbow\": the k after which the gain drops clearly. Here: {{lok_txt}}.",
    "<b>The start matters.</b> A bad position of the starting centres can leave two × in one group — the algorithm gets stuck in a worse solution. Compare the three starts: \"two side by side\" untangles itself in a few steps, \"spread out\" ends almost at once, and \"first k points\" at k = 3 gets stuck.",
    "<b>Group ≠ class.</b> The group numbers (0, 1, 2) mean nothing — they are only the order of the centres. What a group means you have to read yourself (e.g. \"customers from the centre who buy a lot\")."
   ]
  },
  "biblioteka": {
   "intro": "In sklearn the same algorithm (Lloyd) with the given start of the centres:",
   "kod": "import numpy as np\nfrom sklearn.cluster import KMeans\n\nX = np.array({{X_txt}})  #@x\nstart = X[{{start_txt}}]                  # starting points of the centres  #@c\nkm = KMeans(n_clusters={{k}}, init=start, n_init=1).fit(X)\nprint(\"centres:\", km.cluster_centers_.round(4).tolist())  #@c\n#> centres: {{C_txt}}\nprint(\"groups:\", km.labels_.tolist())  #@x\n#> groups: {{sk_et_txt}}\nprint(f\"inertia = {km.inertia_:.2f}, steps: {km.n_iter_}\")  #@in\n#> inertia = {{sk_inertia|2}}, steps: {{sk_iter}}",
   "opis": "{{remis_txt}}By default <code>KMeans(n_clusters=k, n_init=\"auto\", random_state=0)</code> picks the start with the k-means++ method and runs once. For several starts: <code>n_init=10</code>. Before k-means scale the features (<code>StandardScaler</code>) — the algorithm computes distances. The elbow: a loop over k and <code>km.inertia_</code>; a better quality measure: <code>silhouette_score(X, km.labels_)</code>."
  },
  "wzor": {
   "tex": [
    "\\cz{x}{\\text{group}(x_i)} = \\arg\\min_j \\lVert x_i - \\cz{c}{c_j} \\rVert^2 \\qquad \\cz{c}{c_j} = \\frac{1}{|G_j|}\\sum_{x_i \\in G_j} x_i \\qquad \\cz{in}{\\text{inertia}} = \\sum_i \\lVert x_i - c_{\\text{group}(x_i)} \\rVert^2",
    "k = {{k}}:\\quad \\text{inertia} = {{inertia|2}}\\quad\\text{after } {{n_krokow}} \\text{ steps}"
   ],
   "legenda": [
    [
     null,
     null,
     "a point (customer) — colour = group"
    ],
    [
     null,
     null,
     "the group centre (×) = the mean of its points"
    ],
    [
     null,
     null,
     "the distance to the centre (thin lines)"
    ],
    [
     null,
     null,
     "the sum of squared distances (elbow chart)"
    ]
   ],
   "python": "X = {{X_txt}}  #@x\nk, start = {{k}}, {{start_txt}}\nC = [[float(v) for v in X[i]] for i in start]  #@c\nlabels = None\nfor step in range(1, 101):\n    # 1) assign: the nearest centre  #@d\n    new = [min(range(k), key=lambda j: (x[0] - C[j][0]) ** 2 + (x[1] - C[j][1]) ** 2) for x in X]\n    if new == labels:                # nothing changed → the end\n        break\n    labels = new\n    # 2) move: centre = the mean of the group's points  #@c\n    C = [[sum(x[d] for x, e in zip(X, labels) if e == j) / labels.count(j) if labels.count(j) else C[j][d]   # empty group: the centre stays\n          for d in range(2)] for j in range(k)]\ninertia = sum((x[0] - C[e][0]) ** 2 + (x[1] - C[e][1]) ** 2 for x, e in zip(X, labels))  #@in\nprint(labels, f\"{inertia:.2f}\", step)\n#> {{et_txt}} {{inertia|2}} {{krok}}"
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>Too few groups</b> (when the elbow is further on): different types of customers thrown together."
    },
    {
     "html": "<b>At the elbow</b>: one more group reduces the inertia only a little — a sensible choice (check silhouette too)."
    },
    {
     "html": "<b>Too many groups</b>: natural groups cut into pieces — hard to describe and not stable."
    }
   ],
   "praktyka": "<b>In DA/ML practice:</b> customer segmentation (RFM: recency, frequency, monetary value), grouping products, compressing the colours of an image. The scheme: <code>StandardScaler</code> → <code>KMeans(n_clusters=k, n_init=\"auto\", random_state=0)</code> → choosing k (elbow + <code>silhouette_score</code>) → describing the groups (<code>df.groupby(km.labels_).mean()</code>). k-means likes round groups of similar size; for odd shapes — DBSCAN. <i>Next:</i> silhouette, PCA to visualize many features."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> At k = 3 compare the three starts (step to the end). Keep the one that gives the smallest inertia but needs at least 3 steps.",
    "ok": "A good start = better groups. Hence k-means++ and n_init.",
    "podpowiedz": "\"Two side by side\" — the algorithm moves the centres apart by itself."
   },
   {
    "tresc": "<b>B.</b> Drag the customers so that at k = 2 both groups have 6 people each.",
    "stan": "group sizes: {{rozm_txt}}",
    "ok": "Equal groups.",
    "podpowiedz": "Move two dots from the lower part closer to the upper group."
   },
   {
    "tresc": "<b>C.</b> A group has the points (1, 2), (3, 2), (2, 5). Where will its centre stand? Give the y coordinate.",
    "wyjasnienie": "Centre = the mean: x = (1 + 3 + 2) ÷ 3 = 2, y = (2 + 2 + 5) ÷ 3 = 3. Centre (2, 3).",
    "podpowiedz": "The mean of the y values."
   }
  ]
 },
 "metoda-ml-time-series-split": {
  "zajawka": "24 months of sales: shuffled KFold vs TimeSeriesSplit — why with time data the test must come LATER",
  "lead": "Sales grow month after month. You want to check how well a model predicts sales — with cross-validation. But there is a catch: if the test months are mixed with the training months, the model peeks into the future and the result is too good to be true. See how different splits rate the same model (k nearest neighbours, k = 2).",
  "przewidz": {
   "pytanie": "The same model, the same data. With which split will the mean error come out LARGER?",
   "opcje": [
    "shuffled KFold",
    null,
    "the same"
   ],
   "wyjasnienie": "TimeSeriesSplit gives {{mae_tss|2}}, while the shuffled KFold only {{mae_tas|2}} — {{razy|1}} times less. With shuffling every test month has neighbours on both sides, so the model just “fits in” between known points. TimeSeriesSplit makes it predict the months AFTER training — just like in a real forecast."
  },
  "obraz_tytul": "change the split and the trend; click a row in the table of folds",
  "obraz_opis": "Chart of sales over 24 months with the training and the test of the selected fold marked, and a table of all validation folds",
  "podpis": "<b class=\"k-niebieski\">Blue</b> dots = training months, <b class=\"k-pomaranczowy\">orange</b> = test, grey = unused. Empty red circles = the model's forecast (the mean of the 2 nearest training months), red lines = the error. Below the chart: all validation folds.",
  "kontrolki": [
   {
    "etykieta": "split:",
    "opcje": [
     [
      "KFold — shuffled"
     ],
     [
      "KFold — no shuffling"
     ]
    ]
   },
   null,
   {
    "etykieta": "gap (TimeSeriesSplit only):"
   },
   {
    "etykieta": "trend (growth per month)"
   },
   {
    "etykieta": "show fold"
   }
  ],
  "liczby": [
   {
    "et": "mean error (MAE)"
   },
   {
    "et": "fold {{cz}}: error",
    "pod": "test: months {{f_te_txt}}"
   },
   {
    "pod": "the same model, n_splits = {{k}}"
   },
   {
    "et": "shuffled KFold",
    "pod": "too optimistic"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>No trend</b> (sales only fluctuate around 100): the past and the future look alike — the splits give similar errors ({{mae_tas|2}} vs {{mae_tss|2}}). The trouble with shuffling appears when the data change over time."
    },
    {
     "tekst": "<b>Too good to be true:</b> mean error {{mae|2}}. The test months are mixed with the training ones, so the model knows the month before and after — in a real forecast it won't. The honest result (TimeSeriesSplit): {{mae_tss|2}}."
    },
    {
     "tekst": "<b>It learns from the future:</b> KFold without shuffling tests the OLDEST months in fold 1 and learns from later ones. The mean error {{mae|2}} rates “predicting backwards”, which nobody needs."
    },
    {
     "tekst": "<b>TimeSeriesSplit with a gap:</b> {{gap}} months skipped between training and test — like a forecast made in advance. Error {{mae|2}} (without the gap {{mae_tss|2}}): the further into the future, the harder."
    },
    {
     "tekst": "<b>Honest:</b> every test comes AFTER training, as in a real forecast. Mean error {{mae|2}} — higher than with shuffling ({{mae_tas|2}}), but this is the true picture."
    }
   ],
   "akapity": [
    "<b>The idea.</b> Cross-validation splits the data into folds: the model learns on some of them and is checked on the rest. In an ordinary table the order of rows does not matter. With time data it does: a model that has seen March and May will easily “guess” April — but in real life you forecast months that have not happened yet.",
    "<b>TimeSeriesSplit</b> does it the way real work looks: fold 1 learns on the first months and checks the next ones, fold 2 has a training set longer by one piece, and so on. Training always ends BEFORE the test. The shortest training here has {{k_tr_pl}}.",
    "<b>The model</b> is k nearest neighbours (k = 2): forecast = the mean sales of the 2 nearest training months. Such a model (like trees and forests) cannot extend a trend — so with TimeSeriesSplit it errs more and more in later folds, while with shuffling you don't see it.",
    "<b>gap</b> skips a few rows between training and test — when you forecast in advance (e.g. data from the last month are not ready yet). KFold has no such parameter."
   ]
  },
  "biblioteka": {
   "intro": "In scikit-learn you pass the split to <code>cross_val_score</code> via <code>cv=</code>:",
   "kod": "import numpy as np\nfrom sklearn.model_selection import {{klasa}}, cross_val_score\nfrom sklearn.neighbors import KNeighborsRegressor\n\nmonth = np.arange(24).reshape(-1, 1)\nsales = 100 + {{T}} * month.ravel() + np.array({{szum_txt}})  #@tr\nsplit = {{pod}}  #@te\nerrors = -cross_val_score(KNeighborsRegressor(n_neighbors=2), month, sales,\n                          cv=split, scoring=\"neg_mean_absolute_error\")  #@knn\nprint([f\"{b:.2f}\" for b in errors])  #@mae\n#> {{bledy_txt}}\nprint(f\"mean {errors.mean():.2f}\")  #@mae\n#> mean {{mae|2}}",
   "opis": "The rows must be sorted by time (<code>df.sort_values(\"date\")</code>). The same splits work in <code>GridSearchCV(…, cv=TimeSeriesSplit(5))</code>. For a train/test split: <code>train_test_split(X, y, shuffle=False)</code> — the test is the last rows. The minus before <code>cross_val_score</code>: sklearn returns errors with a “−” sign (larger = better)."
  },
  "wzor": {
   "intro": "TimeSeriesSplit with n rows and k folds: the test has t = n // (k + 1) rows, and successive tests start at n − k·t, n − (k − 1)·t, …; training is everything before the test (minus the gap).",
   "tex": [
    "t = \\left\\lfloor \\frac{n}{k+1} \\right\\rfloor \\qquad \\cz{te}{\\text{test}_j} = [\\,s_j,\\; s_j + t\\,) \\qquad \\cz{tr}{\\text{train}_j} = [\\,0,\\; s_j - \\text{gap}\\,) \\qquad \\cz{mae}{\\text{MAE}} = \\frac{1}{m}\\sum_{i=1}^{m} |y_i - \\cz{knn}{\\hat y_i}|"
   ],
   "legenda": [
    [
     null,
     "\\text{train}",
     "the months the model learns on (blue)"
    ],
    [
     null,
     null,
     "the months to check (orange)"
    ],
    [
     null,
     null,
     "forecast: the mean of the 2 nearest training months"
    ],
    [
     null,
     null,
     "mean absolute error"
    ]
   ],
   "python": "n, k, gap = 24, {{k}}, {{gap}}\nnoise = {{szum_txt}}\ny = [100 + {{T}} * m + noise[m] for m in range(n)]  #@tr\n{{kod_podzial}}\nerrors = []\nfor train, test in splits:\n    total = 0\n    for m in test:\n        neighbours = sorted(train, key=lambda i: (abs(i - m), i))[:2]   # 2 nearest months  #@knn\n        forecast = (y[neighbours[0]] + y[neighbours[1]]) / 2\n        total += abs(y[m] - forecast)  #@mae\n    errors.append(total / len(test))\nprint([f\"{b:.2f}\" for b in errors], f\"{sum(errors) / len(errors):.2f}\")\n#> {{bledy_txt}} {{mae|2}}"
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>Shuffling time data</b> inflates the result — the model “knows” the neighbouring days. Such a result will not survive deployment."
    },
    {
     "html": "<b>KFold without shuffling</b> or data without a trend — less misleading, but some tests still lie BEFORE training."
    },
    {
     "html": "<b>TimeSeriesSplit</b> — the test always after training: a result close to what you will see in a real forecast."
    }
   ],
   "praktyka": "<b>In DA/ML practice:</b> forecasting sales, demand, website traffic, prices — wherever the rows are consecutive days or months: <code>cv=TimeSeriesSplit(n_splits=5)</code> in <code>cross_val_score</code> and <code>GridSearchCV</code>, and the final test on the NEWEST data (<code>shuffle=False</code>). Compute features from the past (e.g. sales a week ago, <code>df[\"y\"].shift(7)</code>) so that they do not reach into the future — that is leakage too."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Set a split in which NO fold learns on months later than its test, and the test lies at least 2 months after training.",
    "ok": "TimeSeriesSplit with gap = 2: a forecast made in advance, without peeking into the future.",
    "podpowiedz": "Choose TimeSeriesSplit and gap = 2."
   },
   {
    "tresc": "<b>B.</b> Find a trend at which the shuffled KFold and TimeSeriesSplit (n_splits = 4) give almost the same error (a difference smaller than 1).",
    "ok": "Without a trend the past and the future are alike — shuffling does not cheat.",
    "podpowiedz": "Reduce the trend to zero."
   },
   {
    "tresc": "<b>C.</b> 24 months, TimeSeriesSplit(n_splits=5). How many months does each test fold have?",
    "wyjasnienie": "t = 24 // (5 + 1) = 4. Tests: 4–7, 8–11, 12–15, 16–19, 20–23."
   }
  ]
 },
 "metoda-ml-przeglad-algorytmow-2": {
  "zajawka": "14 points on a grid: the boundary with the widest margin, support vectors, the penalty C and the rbf kernel (gamma)",
  "lead": "SVM looks for a boundary between classes that leaves AS WIDE a safety margin as possible on both sides. The boundary is set by only a few points lying on the edge of the margin — these are the support vectors. You can move the other points as much as you like: as long as they do not enter the margin, the boundary will not move.",
  "przewidz": {
   "pytanie": "You move a point that lies FAR from the boundary (it is not a support vector). What happens to the boundary?",
   "opcje": [
    "it moves",
    "nothing — the boundary stays",
    "the margin disappears"
   ],
   "wyjasnienie": "Nothing — the boundary is set only by the support vectors (here {{nsv_pl}} — the points with a thick outline). Try dragging the point (1, 2) or (9, 8): the boundary stays put until the point enters the margin."
  },
  "obraz_tytul": "drag the points; change C, the kernel and gamma; add an outlier",
  "obraz_opis": "Points of two classes on a grid, the SVM decision boundary, the edges of the margin and the highlighted support vectors",
  "podpis": "Background colour = the class the model predicts; the lighter area = inside the margin (|f(x)| &lt; 1). <b>Solid line</b> = the boundary f(x) = 0, <b>dashed</b> = the edges of the margin f(x) = ±1. Points with a <b>thick black outline</b> = support vectors; a white cross = a point on the wrong side of the boundary.",
  "kontrolki": [
   null,
   {
    "opcje": [
     [
      "0.01"
     ],
     [
      "0.1"
     ]
    ]
   },
   {
    "opcje": [
     [
      "0.05"
     ],
     [
      "0.2"
     ]
    ]
   },
   {
    "etykieta": "add an outlier of class 0 at (8, 7)"
   },
   {
    "etykieta": "↺ points"
   }
  ],
  "liczby": [
   {
    "et": "support vectors",
    "pod": "class 0: {{nsv0}} · class 1: {{nsv1}}"
   },
   {
    "et": "margin width",
    "pod": "2 / ‖w‖ (linear kernel)"
   },
   {
    "et": "points in the margin / on the wrong side",
    "pod": "tolerated thanks to C"
   },
   {
    "pod": "→ class {{kl55}}"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>Large C + rbf:</b> the model fits the outlier at all costs — the boundary wraps around it like an island. On new data this is usually a mistake (overfitting)."
    },
    {
     "tekst": "<b>Huge gamma:</b> each point has a tiny reach — the boundary is “bubbles” around the training points. The model assigns everything outside them more or less at random (overfitting)."
    },
    {
     "tekst": "<b>Very small C:</b> errors cost almost nothing, so the margin is very wide and {{nwpasie_pl}} fall into it — as many as {{nsv_pl}}. A “cautious” model, sometimes too simple."
    },
    {
     "tekst": "<b>Soft margin:</b> on the wrong side of the boundary: {{nzle_pl}} — with C = {{C}} it is cheaper to ignore them than to narrow the margin. Increase C and the model will try to fit them."
    },
    {
     "tekst": "<b>A boundary with a wide margin:</b> it is set by {{nsv_pl}} (thick outline). Move any other point outside the margin — the boundary will not move."
    }
   ],
   "akapity": [
    "<b>The idea.</b> Many boundaries can be drawn between two groups of points. SVM picks the one from which the nearest points of both classes are as far away as possible — the boundary with the widest “safety margin”. Thanks to this, new points, slightly different from the training ones, still land on the right side.",
    "<b>Support vectors</b> are the points on the edge of the margin (and inside it, when the margin is “soft”). Only they affect the boundary — they are exactly what the model remembers (<code>support_vectors_</code>). Right now there are {{nsv_all}} of {{n}}.",
    "<b>C</b> is the penalty for points in the margin or on the wrong side. Small C: “the margin must be wide, a few errors are fine” (a smooth boundary). Large C: “no errors at all” (a narrow margin, the boundary bends to single points). Tick the outlier and compare C = 0.1 with C = 1000.",
    "<b>The rbf kernel</b> lets the boundary bend: each point “radiates” influence on its surroundings, and <b>gamma</b> says how far this influence reaches. Small gamma — wide influence, a smooth boundary; large gamma — influence only right next to the point, the boundary wraps around single points."
   ]
  },
  "biblioteka": {
   "intro": "In scikit-learn this is <code>SVC</code>; you read the support vectors and the value f(x) from the model:",
   "kod": "import numpy as np\nfrom sklearn.svm import SVC\n\nX = np.array({{X_txt}})  #@x\ny = np.array({{y_txt}})\nmodel = SVC(kernel=\"{{kern_txt}}\", C={{C_py}}{{g_arg}}).fit(X, y)  #@pas\nprint(\"support vectors (indices):\", model.support_.tolist())  #@sv\n#> support vectors (indices): {{sv_txt}}\nprint(\"how many in each class:\", model.n_support_.tolist())  #@sv\n#> how many in each class: {{nsv_txt}}\nprint(f\"f(5, 5) = {model.decision_function([[5, 5]])[0]:.2f} → class {model.predict([[5, 5]])[0]}\")  #@f\n#> f(5, 5) = {{f55|2|py}} → class {{kl55}}{{lin_kod}}",
   "opis": "SVC computes with a precision of <code>tol=0.001</code> — with strongly mixed points or points lying exactly on the edge of the margin, the last digit (and even the list of support vectors) may come out slightly differently than in the drawing, which computes more precisely. Scale the features before SVM (<code>make_pipeline(StandardScaler(), SVC())</code>) — the boundary depends on distances. The class probability comes from <code>SVC(probability=True)</code> (slower, computed additionally), in new sklearn from <code>CalibratedClassifierCV(SVC(), ensemble=False)</code> — probability is removed in 1.11. C and gamma are tuned together in <code>GridSearchCV</code> (e.g. C: 0.1…100, gamma: 0.01…1). With very large data: <code>LinearSVC</code>."
  },
  "wzor": {
   "intro": "SVM looks for weights such that the margin is the widest and the penalty for points in the margin (C · ξ) — the smallest. The decision is the sign of the function f(x), computed only from the support vectors.",
   "tex": [
    "\\min_{w, b}\\ \\tfrac12 \\lVert w\\rVert^2 + \\cz{pas}{C}\\sum_i \\xi_i \\quad\\text{when}\\quad y_i\\,f(x_i) \\ge 1 - \\xi_i \\qquad \\cz{f}{f(x)} = \\sum_{i \\in \\cz{sv}{SV}} \\alpha_i\\, y_i\\, K(x_i, x) + b",
    "{{gtex}}\\qquad \\text{margin width} = \\frac{2}{\\lVert w\\rVert}"
   ],
   "legenda": [
    [
     null,
     null,
     "support vectors (thick outline)"
    ],
    [
     null,
     null,
     "penalty for points in the margin / on the wrong side"
    ],
    [
     null,
     null,
     "f > 0 → class 1, f < 0 → class 0; |f| < 1 — inside the margin"
    ],
    [
     null,
     null,
     "training points"
    ]
   ],
   "python": "X = {{X_txt}}  #@x\ny = {{y_txt}}\n# f(x) needs only the support vectors: indices, the α·y coefficients and b — taken from the model\nfrom sklearn.svm import SVC\nimport math\nm = SVC(kernel=\"{{kern_txt}}\", C={{C_py}}{{g_arg}}).fit(X, y)\ncoefs, b = m.dual_coef_[0], m.intercept_[0]  #@sv\ndef K(a, c):\n    {{k_py}}\ndef f(x):\n    return sum(w * K(X[i], x) for w, i in zip(coefs, m.support_)) + b  #@f\nprint(f\"{f([5, 5]):.2f}\", 1 if f([5, 5]) > 0 else 0)\n#> {{f55|2|py}} {{kl55}}"
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>Small C</b>: a wide margin, many support vectors — a simple model, robust to single points; sometimes too simple."
    },
    {
     "html": "<b>Medium C</b>: a wide margin, single outliers ignored — usually the best on new data."
    },
    {
     "html": "<b>Large C</b>: “no errors on training” — a narrow margin, the boundary bends to the noise."
    }
   ],
   "praktyka": "<b>In ML practice:</b> <code>make_pipeline(StandardScaler(), SVC(kernel=\"rbf\"))</code> + <code>GridSearchCV</code> over <code>C</code> and <code>gamma</code>. SVM works well with medium-sized data (hundreds to tens of thousands of rows) and many features (e.g. text). With millions of rows it is slow — then <code>LinearSVC</code> or tree models."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Linear kernel, C = 1: drag the points so that there are exactly 2 support vectors.",
    "stan": "support vectors: {{nsv_all}}",
    "ok": "Two points (one from each class) are enough to set the boundary with the widest margin.",
    "podpowiedz": "Move away from the boundary the points that lie in the margin or on its edge, leaving the single nearest one from each class."
   },
   {
    "tresc": "<b>B.</b> Tick the outlier. Set the kernel and C so that the model fits it (the outlier on the right side).",
    "stan": "on the wrong side: {{nzle}} · kernel {{kern_txt}} · C = {{C}}",
    "ok": "You did it — but look how twisted the boundary is: on new data this rather does harm.",
    "podpowiedz": "The rbf kernel and a large C."
   },
   {
    "tresc": "<b>C.</b> The margin width of a linear SVM is 2 / ‖w‖. What is it when w = (0.6, 0.8)?",
    "wyjasnienie": "‖w‖ = √(0.36 + 0.64) = 1, so the width = 2 / 1 = 2.",
    "podpowiedz": "First the length of w (Pythagoras)."
   }
  ]
 },
 "metoda-ml-breast-cancer-klasyfikacja-api-1": {
  "zajawka": "hours of study → passed / failed: the sigmoid, the weight and the intercept, the log-loss penalty for each student and alpha in sklearn",
  "lead": "Eight people studied for an exam from 1 to 8 hours; some passed, some did not. Logistic regression draws an S-shaped curve: for each number of hours it gives the chance of passing (from 0 to 1). Set the curve with the sliders and watch how much “penalty” it gets for each student — this is exactly how the model learns: it looks for the curve with the smallest mean penalty.",
  "przewidz": {
   "pytanie": "A student who studied for 8 hours did NOT pass after all. The curve gives them a 98% chance of passing. What will happen to the log-loss (the mean penalty)?",
   "opcje": [
    "it will rise a little — it is only 1 student of 8",
    "it will rise a lot — the penalty for a confident mistake is huge",
    "it will not change"
   ],
   "wyjasnienie": "I set the 8 h student to “failed”. The curve gave {{p_max_txt}} chance to what really happened, so their penalty is −ln = {{kara_max|2}} — more than the penalties of the other seven people together ({{reszta|2}}). The log-loss jumped from {{ll0|3}} to {{ll|3}}. Log-loss punishes CONFIDENT mistakes the hardest."
  },
  "obraz_tytul": "move the w and b sliders; drag a dot up (passed) or down (failed)",
  "obraz_opis": "The S curve of the chance of passing depending on hours of study, the points of eight students, the 50% boundary and the log-loss penalty bars for each student",
  "podpis": "Dots at the top (<b class=\"k-pomaranczowy\">orange</b>) = passed, at the bottom (<b class=\"k-niebieski\">blue</b>) = failed. <b>Thick curve</b> = your w and b, dashed grey = what sklearn found. <b class=\"k-czerwony\">Red line</b> = the distance of the curve from the truth. At the bottom: the penalty for each student and their mean — this is the log-loss.",
  "kontrolki": [
   {
    "etykieta": "w — weight (steepness of the curve)"
   },
   {
    "etykieta": "b — intercept (shift)"
   },
   {
    "etykieta": "alpha in sklearn:",
    "opcje": [
     [
      "0.1"
     ]
    ]
   },
   {
    "etykieta": "⤓ set the sliders like sklearn"
   },
   {
    "etykieta": "↺ back to the start"
   }
  ],
  "liczby": [
   {
    "et": "log-loss of your curve",
    "pod": "mean penalty of 8 students"
   },
   {
    "et": "sklearn log-loss (alpha = {{A}})"
   },
   {
    "et": "50% boundary"
   },
   {
    "et": "P(pass) after 5 h",
    "pod": "correct: {{traf}} of 8 (threshold 0.5)"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>Weight w ≤ 0:</b> the curve does not rise with the hours — the model claims that studying does not help or even harms. The data say otherwise, so the penalty is large (log-loss {{ll|3}}). You will see a negative weight in practice for a feature that really lowers the chance (e.g. the number of absences)."
    },
    {
     "tekst": "<b>A confident mistake:</b> the student with {{x_max}} h {{wynik_max}}, and the curve gave that only {{p_max_txt}} chance. Their penalty −ln = {{kara_max|2}} — one such dot pushes the mean up the most. Log-loss does not forgive overconfidence."
    },
    {
     "tekst": "<b>Better than sklearn?</b> Your log-loss {{ll|3}}, the model's {{sll|3}}. This is not a bug: with alpha = {{A}} sklearn adds a penalty for a large weight (regularization) and deliberately does not fit all the way. Set alpha = 0.1 and the difference will almost vanish."
    },
    {
     "tekst": "<b>Just like sklearn:</b> log-loss {{ll|3}}. This is exactly what <code>model.fit</code> does: it looks for the w and b with the smallest mean penalty (plus a small penalty for a large weight)."
    },
    {
     "tekst": "<b>Worse than a coin toss:</b> log-loss {{ll|3}}, while a model that gives everyone 50% has 0.693. Move b so that the 50% boundary falls between the students who failed and those who passed."
    },
    {
     "tekst": "<b>It can be better:</b> log-loss {{ll|3}}, sklearn has {{sll|3}}. Try a larger w (a steeper curve) and pick b so that the boundary is at about 4.5 h — or click “set the sliders like sklearn”."
    }
   ],
   "akapity": [
    "<b>The idea.</b> Logistic regression answers a “yes or no?” question (pass / fail, buy / not buy, spam / not spam). First it computes an ordinary number z = w · hours + b — like linear regression. Then the sigmoid “squeezes” it into the range 0–1 and that gives the chance. Here after 5 h the chance is {{p5|2}}.",
    "<b>The sliders.</b> <b>w</b> says how fast the chance grows with each hour: large w = a steep curve (a confident model), small = a gentle one. <b>b</b> shifts the curve left or right. The 50% chance falls where z = 0, i.e. at hours = −b / w (now: {{gr_txt}}). From this boundary on, <code>predict</code> says “passes”.",
    "<b>The penalty (log-loss).</b> For each student the model gets the penalty −ln(the chance it gave to what really happened): chance 0.9 → penalty 0.11; 0.5 → 0.69; 0.1 → 2.30; 0.01 → 4.61. The mean of the penalties is the log-loss. “Training” the model = looking for the w and b with the smallest log-loss (in steps, as in gradient descent).",
    "<b>alpha in sklearn.</b> <code>LogisticRegression</code> also adds a penalty for a large weight (regularization, as in Ridge). Large alpha = a cautious model, a gentle curve (at alpha = 10 the weight is only {{sw_c01|2}}); small alpha = the model trusts the data (alpha = 0.1: weight {{sw_c10|2}}). Without this penalty, with perfectly separated data the weight would grow forever. In sklearn older than 1.10 the same strength is set by <code>C</code> = 1 / alpha."
   ]
  },
  "biblioteka": {
   "intro": "The same in scikit-learn — the model finds w and b itself, and <code>log_loss</code> computes the mean penalty (also for your sliders):",
   "kod": "import numpy as np\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import log_loss\n\nhours = np.array([[1], [2], [3], [4], [5], [6], [7], [8]])\npassed = np.array({{y_txt}})  #@y\n\nmodel = LogisticRegression(alpha={{A_py}}, tol=1e-8)   # tol: search more precisely than the default\nmodel.fit(hours, passed)\nprint(f\"w = {model.coef_[0][0]:.2f}, b = {model.intercept_[0]:.2f}\")  #@z\n#> w = {{sw|2}}, b = {{sb|2}}\np_model = model.predict_proba(hours)[:, 1]  #@p\nprint(f\"model log-loss: {log_loss(passed, p_model):.3f}\")  #@ll\n#> model log-loss: {{sll|3}}\n\nw, b = {{w_py}}, {{b_py}}\np_mine = 1 / (1 + np.exp(-(w * hours.ravel() + b)))  #@p\nprint(f\"log-loss of your curve: {log_loss(passed, p_mine):.3f}\")  #@ll\n#> log-loss of your curve: {{ll|3}}",
   "opis": "<code>predict_proba(X)[:, 1]</code> = the chance of class 1 (the curve), <code>predict(X)</code> = the decision with the threshold 0.5 (the boundary). <code>coef_</code> is w (one number per column), <code>intercept_</code> is b. With many columns there are many w, but the rule is the same: z = w₁·x₁ + w₂·x₂ + … + b. Columns with different scales are worth standardizing first (<code>StandardScaler</code>) — then alpha acts on all weights equally."
  },
  "wzor": {
   "intro": "First the number z, then the sigmoid gives the chance p, then the penalty for each student and the mean:",
   "tex": [
    "\\cz{z}{z = w \\cdot x + b} \\qquad \\cz{p}{p = \\frac{1}{1 + e^{-z}}} \\qquad \\cz{kara}{\\text{penalty} = -\\left[\\,\\cz{y}{y}\\ln p + (1 - y)\\ln(1 - p)\\,\\right]} \\qquad \\cz{ll}{\\text{log-loss} = \\frac{1}{n}\\sum_{i=1}^{n} \\text{penalty}_i}",
    "w = {{w_py}},\\; b = {{b_py}}:\\quad \\text{log-loss} = {{ll|3}} \\qquad \\cz{gr}{p = 0.5 \\iff x = -b / w}"
   ],
   "legenda": [
    [
     null,
     null,
     "an ordinary number from the weight and the intercept (as in linear regression)"
    ],
    [
     null,
     null,
     "the chance of “passes” — the sigmoid squeezes z into the range 0–1"
    ],
    [
     null,
     null,
     "the true result: 1 = passed, 0 = failed"
    ],
    [
     null,
     "\\text{penalty}",
     "if passed: −ln p; if failed: −ln(1 − p)"
    ],
    [
     null,
     null,
     "the mean penalty — this is what fit minimizes"
    ],
    [
     null,
     null,
     "boundary: here the chance = 0.5"
    ]
   ],
   "python": "import math\n\nhours = [1, 2, 3, 4, 5, 6, 7, 8]\npassed = {{y_txt}}  #@y\nw, b = {{w_py}}, {{b_py}}\npenalties = []\nfor x, y in zip(hours, passed):\n    z = w * x + b  #@z\n    p = 1 / (1 + math.exp(-z))  #@p\n    penalty = -math.log(p) if y == 1 else -math.log(1 - p)  #@kara\n    penalties.append(penalty)\nprint(\" \".join(f\"{k:.2f}\" for k in penalties))  #@kara\n#> {{kary_txt}}\nprint(f\"log-loss = {sum(penalties) / len(penalties):.3f}\")  #@ll\n#> log-loss = {{ll|3}}",
   "po": "sklearn does not guess w and b with sliders: it starts from w = 0, b = 0 and takes steps “downhill” on the log-loss (plus the penalty alpha / 2 · w²) until it reaches the bottom — just like the ball in the live formula of gradient descent."
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>A good fit</b> (log-loss below 0.4): the curve gives high chances to those who passed and low ones to those who failed."
    },
    {
     "html": "<b>Better than a coin, but weak:</b> the curve is too gentle or shifted."
    },
    {
     "html": "<b>Worse than 50% for everyone</b> (0.693): the model is confidently wrong — such a model does harm."
    }
   ],
   "praktyka": "<b>In DA/ML practice:</b> the first model for every “yes/no” question — customer churn, spam, loan repayment, a click on an ad. Fast, and the weights can be explained to your boss: a positive weight = the feature increases the chance. You assess the result with <code>log_loss</code> or <code>roc_auc_score</code> on <code>predict_proba</code>, and you move the 0.5 threshold when mistakes cost differently (the live formula “Confusion matrix and threshold”). With a rare class: <code>class_weight=\"balanced\"</code>."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> On the starting data set the sliders so that the log-loss of your curve drops below 0.35 (without the “set like sklearn” button).",
    "ok": "A steep curve, the boundary at about 4.5 h — where the “failed” end and the “passed” begin.",
    "podpowiedz": "w about 1.2–1.3; b such that −b / w ≈ 4.5 (e.g. b ≈ −5.7)."
   },
   {
    "tresc": "<b>B.</b> Drag the students so that all the “failed” are to the left of all the “passed” (perfectly separated data), and choose alpha = 0.1. What is the sklearn weight?",
    "stan": "separated · alpha = {{A}} · sklearn weight {{sw|2}}",
    "ok": "With separated data every steeper curve has a smaller log-loss — the weight grows and only the penalty from alpha holds it back. Without the penalty (alpha = 0) it would grow forever.",
    "podpowiedz": "Drag the 5 h student up (passed)."
   },
   {
    "tresc": "<b>C.</b> The model gave a student who passed the chance p = 0.5. What is their penalty −ln p? (3 decimal places)",
    "wyjasnienie": "−ln 0.5 = ln 2 ≈ 0.693. That is why 0.693 is the log-loss of a “coin toss” — every model must get below it."
   }
  ]
 },
 "metoda-ml-klasyfikacja-poglebienie-3": {
  "zajawka": "8 patients and the chance of “sick” from a model: move the threshold → the point travels along the ROC curve; AUC = how often a sick person gets a higher number than a healthy one",
  "lead": "A model does not say “sick / healthy” right away — it gives a number from 0 to 1 (a chance). You choose the threshold: from what number on you consider someone sick. Each threshold gives a different result, and the ROC curve shows all thresholds at once. AUC is a single number that says how well the model RANKS people — without choosing a threshold.",
  "przewidz": {
   "pytanie": "The model changes so that it gives every patient a number TWICE smaller (0.8 → 0.4, 0.1 → 0.05…). The order of people stays the same. What will happen to the AUC?",
   "opcje": [
    "it will drop by about half",
    "it will not change",
    "it will rise"
   ],
   "wyjasnienie": "I set the numbers to half. AUC is still = {{auc|3}}: it only counts how many (sick, healthy) pairs are in the right order ({{pary}} of 16), and halving does not change the order. Only the thresholds changed — the same point on the curve now lies at a threshold half as large."
  },
  "obraz_tytul": "move the threshold; drag a patient's dot left or right",
  "obraz_opis": "A chance bar with eight patients and the threshold, below it a square with the ROC curve, the AUC area and the green point of the current threshold",
  "podpis": "On the bar: <b class=\"k-pomaranczowy\">orange</b> dots = sick, <b class=\"k-niebieski\">blue</b> = healthy; the further right, the larger the chance of “sick” the model gave. To the right of the <b class=\"k-zielony\">green threshold line</b> the model says “sick” (green outline). Below, the ROC curve: each threshold is one point; <b class=\"k-zielony\">green</b> = your threshold. The golden area under the curve = AUC.",
  "kontrolki": [
   {
    "etykieta": "threshold (from what “sick”)"
   },
   {
    "etykieta": "★ perfect model"
   },
   {
    "etykieta": "🪙 the model guesses (0.5 for everyone)"
   },
   {
    "etykieta": "↺ back to the start"
   }
  ],
  "liczby": [
   {
    "et": "TPR — sick people caught",
    "w": "{{tp}} of 4 = {{tpr|2}}",
    "pod": "this many sick people the model detected"
   },
   {
    "et": "FPR — false alarms",
    "w": "{{fp}} of 4 = {{fpr|2}}",
    "pod": "this many healthy people it considered sick"
   },
   {
    "pod": "area under the ROC curve"
   },
   {
    "et": "pairs in the right order",
    "w": "{{pary}} of 16",
    "pod": "the sick person got more than the healthy one"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>A perfect model (AUC = 1):</b> every sick person got a higher number than every healthy one. There is a threshold at which you catch all the sick without a single false alarm — the curve goes straight up, then right. In real data this almost never happens; if you see AUC = 1, check for data leakage."
    },
    {
     "tekst": "<b>Like a coin toss (AUC = 0.5):</b> the model does not tell the sick from the healthy — the curve lies on the diagonal. No threshold will help: as many sick people as you catch, that many false alarms you get."
    },
    {
     "tekst": "<b>Worse than guessing (AUC = {{auc|3}}):</b> the model more often gives a higher number to the HEALTHY. The curve is below the diagonal. Usually this is a bug in the code (e.g. the column <code>predict_proba[:, 0]</code> taken instead of <code>[:, 1]</code>) — reversing the numbers would give AUC {{auc|3}} → 1 − AUC."
    },
    {
     "tekst": "<b>Threshold above everyone:</b> nobody is “sick” — zero false alarms, but also zero sick people caught. This is the point (0, 0) in the bottom left corner."
    },
    {
     "tekst": "<b>Threshold below everyone:</b> everyone is “sick” — all the sick are caught (TPR = 1), but all the healthy got an alarm too (FPR = 1). This is the point (1, 1) in the top right corner."
    },
    {
     "tekst": "<b>Threshold {{prog}}:</b> you catch {{tp}} of 4 sick people and raise {{fp}} false alarms among 4 healthy ones. Move the threshold left — you will catch more sick people, but more healthy ones will get an alarm too. The AUC ({{auc|3}}) does not change, because it covers all thresholds at once."
    }
   ],
   "akapity": [
    "<b>The idea.</b> The model gives each patient a number 0–1. You set the threshold: number ≥ threshold → “sick”. A low threshold = you catch almost all the sick, but you scare many healthy people. A high threshold = few false alarms, but some sick people slip through. There is no “free” threshold — it is always a trade-off.",
    "<b>Two numbers at a threshold.</b> <b>TPR</b> (sensitivity, recall) = what share of the sick got an alarm: now {{tp}} of 4. <b>FPR</b> = what share of the healthy got a (false) alarm: now {{fp}} of 4. A good model has a high TPR and a low FPR at the same time.",
    "<b>The ROC curve.</b> Move the threshold down from 1 and write down (FPR, TPR) — each threshold gives one point. When the threshold passes a sick person, the curve jumps up (good); when it passes a healthy one — right (bad). That is why a curve near the top left corner = a good model, a curve on the diagonal = guessing.",
    "<b>AUC simply.</b> Pick one sick and one healthy person at random. AUC = the chance that the model gave the sick person a HIGHER number. Here there are 4 · 4 = 16 pairs, {{pary}} in the right order → AUC = {{pary}} / 16 = {{auc|3}}. A tie counts as half a pair. 1 = always right, 0.5 = like a coin."
   ]
  },
  "biblioteka": {
   "intro": "The same in scikit-learn: <code>roc_auc_score</code> computes the AUC, <code>roc_curve</code> gives all the points of the curve, and you take TPR and FPR at one threshold from the confusion matrix:",
   "kod": "from sklearn.metrics import roc_auc_score, roc_curve, confusion_matrix\n\ny_true = [0, 0, 1, 0, 1, 0, 1, 1]          # 1 = sick\nproba = {{p_txt}}  #@p\n\nprint(f\"AUC = {roc_auc_score(y_true, proba):.3f}\")  #@auc\n#> AUC = {{auc|3}}\nfpr, tpr, thresholds = roc_curve(y_true, proba, drop_intermediate=False)\nprint(\"FPR:\", \" \".join(f\"{v:.2f}\" for v in fpr))  #@fpr\n#> FPR: {{fpr_txt}}\nprint(\"TPR:\", \" \".join(f\"{v:.2f}\" for v in tpr))  #@tpr\n#> TPR: {{tpr_txt}}\n\nthreshold = {{prog_py}}  #@prog\npred = [1 if p >= threshold else 0 for p in proba]\ntn, fp, fn, tp = confusion_matrix(y_true, pred).ravel()\nprint(f\"TPR = {tp / (tp + fn):.2f}, FPR = {fp / (fp + tn):.2f}\")  #@tpr fpr\n#> TPR = {{tpr|2}}, FPR = {{fpr|2}}",
   "opis": "<code>proba</code> is always <code>model.predict_proba(X_test)[:, 1]</code> (the chance of class 1), not <code>predict</code> — from zeros and ones alone the curve would have only one point. <code>roc_curve</code> also returns <code>thresholds</code> (the first is <code>inf</code> = “nobody sick”); by default <code>drop_intermediate=True</code> drops points lying on a straight line, so the list is sometimes shorter. Drawing: <code>RocCurveDisplay.from_predictions(y_true, proba)</code>."
  },
  "wzor": {
   "intro": "At one threshold two proportions; the AUC computed through (sick, healthy) pairs:",
   "tex": [
    "\\cz{tpr}{\\text{TPR} = \\frac{TP}{TP + FN}} \\qquad \\cz{fpr}{\\text{FPR} = \\frac{FP}{FP + TN}} \\qquad \\cz{prog}{\\hat{y} = 1 \\iff p \\ge \\text{threshold}}",
    "\\cz{auc}{\\text{AUC} = \\frac{\\#(p_{\\text{sick}} > p_{\\text{healthy}}) + \\tfrac12\\,\\#(\\text{ties})}{n_{\\text{sick}} \\cdot n_{\\text{healthy}}} = \\frac{ {{pary}} }{16} = {{auc|3}}}"
   ],
   "legenda": [
    [
     null,
     null,
     "the share of the sick who got an alarm (sensitivity, recall)"
    ],
    [
     null,
     null,
     "the share of the healthy who got a (false) alarm"
    ],
    [
     null,
     "\\text{threshold}",
     "from this number on the model says “sick”"
    ],
    [
     null,
     null,
     "the area under the curve = the chance that a sick person got a higher number than a healthy one"
    ],
    [
     null,
     null,
     "the number from the model for a patient (predict_proba)"
    ]
   ],
   "python": "y_true = [0, 0, 1, 0, 1, 0, 1, 1]\nproba = {{p_txt}}  #@p\nsick = [p for p, y in zip(proba, y_true) if y == 1]\nhealthy = [p for p, y in zip(proba, y_true) if y == 0]\n\npairs = 0\nfor c in sick:\n    for z in healthy:\n        if c > z:\n            pairs += 1  #@auc\n        elif c == z:\n            pairs += 0.5\nprint(f\"pairs in the right order: {pairs:g} of {len(sick) * len(healthy)}\")  #@auc\n#> pairs in the right order: {{pary}} of 16\nprint(f\"AUC = {pairs / (len(sick) * len(healthy)):.3f}\")  #@auc\n#> AUC = {{auc|3}}\n\nthreshold = {{prog_py}}  #@prog\ntp = sum(1 for p in sick if p >= threshold)  #@tpr\nfp = sum(1 for p in healthy if p >= threshold)  #@fpr\nprint(f\"TPR = {tp / len(sick):.2f}, FPR = {fp / len(healthy):.2f}\")  #@tpr fpr\n#> TPR = {{tpr|2}}, FPR = {{fpr|2}}",
   "po": "The area under the curve counted “in squares” (as <code>roc_auc_score</code> does) and counting pairs always give the same result — that is why AUC can be explained without integrals: it is the share of pairs the model put in the right order."
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>AUC 0.8 and more:</b> the model tells the classes apart well; now choose the threshold for the cost of mistakes (the live formula “Confusion matrix and threshold”)."
    },
    {
     "html": "<b>AUC 0.6–0.8:</b> the model sees something, but often gets the order wrong — worth looking for better features."
    },
    {
     "html": "<b>AUC below 0.6:</b> almost guessing (0.5) or reversed numbers (below 0.5)."
    }
   ],
   "praktyka": "<b>In DA/ML practice:</b> AUC is the basic assessment of a classifier when the threshold has not been chosen yet (credit scoring, churn, fraud detection) — in <code>cross_val_score(model, X, y, scoring=\"roc_auc\")</code> and in <code>GridSearchCV</code>. With a very rare class (1 fraud in 1000) AUC can be too optimistic — then also look at the precision–recall curve (<code>average_precision_score</code>). You choose the threshold separately, for the cost of mistakes."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> On the starting data find the HIGHEST threshold at which you catch all 4 sick people (TPR = 1). How many false alarms does this certainty cost?",
    "stan": "threshold {{prog}} · TPR {{tpr|2}} · FPR {{fpr|2}}",
    "ok": "Threshold 0.35: the last sick person has 0.35, so any higher and you lose them. The price: 2 of 4 healthy people get an alarm (FPR = 0.5).",
    "podpowiedz": "The smallest number among the sick (orange) is 0.35."
   },
   {
    "tresc": "<b>B.</b> Drag the dots so that AUC = 1 (without the “perfect model” button).",
    "stan": "AUC {{auc|3}} · pairs {{pary}} of 16",
    "ok": "Every sick person has more than every healthy one — the curve touches the top left corner.",
    "podpowiedz": "It is enough to move the sick person from 0.35 to the right (e.g. to 0.75) and the healthy one from 0.7 to the left (e.g. to 0.3)."
   },
   {
    "tresc": "<b>C.</b> The model gave two sick people 0.9 and 0.8, and two healthy people 0.7 and 0.85. What is the AUC?",
    "wyjasnienie": "Pairs: (0.9 &gt; 0.7 ✓), (0.9 &gt; 0.85 ✓), (0.8 &gt; 0.7 ✓), (0.8 &lt; 0.85 ✗) → 3 of 4 = 0.75.",
    "podpowiedz": "There are 2 · 2 = 4 pairs; count in how many the sick person has more."
   }
  ]
 },
 "metoda-ml-drzewo-1": {
  "zajawka": "hours of sleep → passed: the tree looks for the question “sleep ≤ ?” that best separates the groups (gini), and max_depth says how many questions it may ask",
  "lead": "Ten people slept from 3 to 12 hours before an exam. Too little sleep — bad, too much (overslept?) — bad too. A simple curve does not fit here, but a decision tree copes easily: it asks yes / no questions (“did they sleep ≤ 5.5 h?”) and splits people into ever purer groups. You choose the first question, sklearn shows its own tree.",
  "przewidz": {
   "pytanie": "We let the tree ask 3 questions instead of 1 (max_depth = 3). It now gets all 10 people right on the data it learned from. Does this mean it will predict NEW students better?",
   "opcje": [
    "yes — 10 of 10 is the best possible model",
    "not necessarily — it may have memorized an exception",
    "no — a tree is always wrong"
   ],
   "wyjasnienie": "I set max_depth = 3: {{traf}} of 10 correct. But the third question carved out a separate “leaf” for one person (12 h of sleep, passed) — more likely chance than a rule. A new student with 12 h of sleep does not have to pass at all. This is what overfitting looks like: a deeper tree memorizes exceptions. That is why max_depth is tuned on validation, not on the training data."
  },
  "obraz_tytul": "move your split; drag a dot up (passed) or down (failed)",
  "obraz_opis": "Ten people on the axis of hours of sleep in two rows (passed / failed), the green split line, the dashed sklearn splits, the tree's decision bar and the gini bars",
  "podpis": "Dots at the top (<b class=\"k-pomaranczowy\">orange</b>) = passed, at the bottom (<b class=\"k-niebieski\">blue</b>) = failed; <b class=\"k-czerwony\">red outline ✗</b> = the sklearn tree is wrong about this person. <b class=\"k-zielony\">Green line</b> = your question “sleep ≤ ?”. Dashed lines = the sklearn questions (number = level), the bar under the axis = the tree's decision. At the bottom: the gini of the groups.",
  "kontrolki": [
   {
    "etykieta": "Your question: sleep ≤"
   },
   null,
   {
    "etykieta": "⤓ set like sklearn (1st question)"
   },
   {
    "etykieta": "↺ back to the start"
   }
  ],
  "liczby": [
   {
    "et": "gini after your split",
    "pod": "was {{g0|3}} → gain {{zysk|3}}"
   },
   {
    "et": "left / right group",
    "pod": "passed {{zL}} of {{nL}} · {{zP}} of {{nP}}"
   },
   {
    "et": "1st sklearn question",
    "w": "sleep ≤ {{t1_txt}}",
    "pod": "gini {{najW|3}} — the smallest possible"
   },
   {
    "et": "correct (max_depth = {{d}})",
    "w": "{{traf}} of 10",
    "pod": "leaves: {{lisci}}"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>The best first question:</b> sleep ≤ {{s}} h gives gini {{gW|3}} — the least of all possible splits. This is exactly the question <code>DecisionTreeClassifier</code> picks: it checks every threshold in turn and takes the one after which the groups are the purest."
    },
    {
     "tekst": "<b>The question gives almost nothing:</b> gini dropped only from {{g0|3}} to {{gW|3}}. Both groups are as mixed as before the split — such a question does not help guessing."
    },
    {
     "tekst": "<b>10 of 10 on training:</b> the tree with max_depth = {{d}} has {{lisci}} leaves and is never wrong. Careful: small leaves with 1 person are often exceptions learned by heart (overfitting). Check the model on new data."
    },
    {
     "tekst": "<b>It can be better:</b> your question reduces gini from {{g0|3}} to {{gW|3}}, and the best one (sleep ≤ {{t1_txt}}) to {{najW|3}}. Look for a place where almost only “passed” remain on one side and almost only “failed” on the other."
    }
   ],
   "akapity": [
    "<b>The idea.</b> A decision tree is a game of “20 questions”: “sleep ≤ 5.5 h?” → yes / no → the next question → … → at the end (in a leaf) a decision. In each leaf the majority wins: if more people passed, the leaf says “passes”. The model comes up with the questions itself from the data.",
    "<b>Gini — how mixed a group is.</b> Draw two people from the group (with replacement): gini = the chance that they have DIFFERENT results. Only “passed” → 0 (pure). Half and half → 0.5 (the worst). Now the left group has gini {{gL|3}}, the right {{gP|3}}.",
    "<b>How the tree picks a question.</b> It checks every possible threshold (3.5 · 4.5 · … · 11.5) and computes the mean gini of both groups, weighted by the number of people: a larger group counts more. It picks the threshold with the smallest mean — here sleep ≤ {{t1_txt}} (gini {{najW|3}}). Then it does the same separately in each group.",
    "<b>max_depth — how many questions in a row.</b> 1 = one question (2 leaves), 2 = up to two questions (up to 4 leaves), 3 = up to three. With max_depth = 1 {{traf_d1}} of 10 correct, with 3 — {{traf_d3}} of 10. A deeper tree always fits the training data better, but may learn exceptions — this is the main “brake” on a tree's overfitting."
   ]
  },
  "biblioteka": {
   "intro": "The same in scikit-learn — <code>export_text</code> prints the tree's questions, and we compute the gini of your split from the two groups:",
   "kod": "import numpy as np\nfrom sklearn.tree import DecisionTreeClassifier, export_text\n\nsleep = np.array([[3], [4], [5], [6], [7], [8], [9], [10], [11], [12]])\npassed = np.array({{y_txt}})  #@y\n\nmodel = DecisionTreeClassifier(max_depth={{d_py}}, random_state=0)  #@lisc\nmodel.fit(sleep, passed)\nprint(export_text(model, feature_names=[\"sleep\"]))  #@lisc\n#> {{drzewo_txt}}\n#>\nprint(\"predicts:\", model.predict(sleep).tolist())  #@lisc\n#> predicts: {{pred_txt}}\nprint(f\"correct: {(model.predict(sleep) == passed).sum()} of 10\")  #@lisc\n#> correct: {{traf}} of 10",
   "opis": "<code>criterion=\"gini\"</code> is the default measure (the second popular one: <code>\"entropy\"</code> — it almost always picks the same questions). You brake the tree with: <code>max_depth</code> (how many questions), <code>min_samples_leaf</code> (the minimum number of people in a leaf — e.g. 2 would forbid a leaf with one person), <code>max_leaf_nodes</code>. Drawing the tree: <code>plot_tree(model, feature_names=[\"sleep\"], filled=True)</code>. Feature importance: <code>model.feature_importances_</code>."
  },
  "wzor": {
   "intro": "The gini of one group, then the weighted mean of the two groups after the split:",
   "tex": [
    "\\cz{gl gp}{\\text{gini} = 1 - p_{\\text{passed}}^2 - p_{\\text{failed}}^2} \\qquad \\cz{gw}{\\text{gini}_{\\text{after}} = \\frac{n_L}{n}\\,\\text{gini}_L + \\frac{n_R}{n}\\,\\text{gini}_R}",
    "\\cz{podzial}{\\text{sleep} \\le {{s_py}}}:\\quad \\frac{ {{nL}} }{10}\\cdot {{gL|3}} + \\frac{ {{nP}} }{10}\\cdot {{gP|3}} = {{gW|3}} \\qquad \\cz{g0}{\\text{before: } {{g0|3}}}"
   ],
   "legenda": [
    [
     null,
     null,
     "how mixed the left group is (sleep ≤ threshold)"
    ],
    [
     null,
     "\\text{gini}_R",
     "how mixed the right group is"
    ],
    [
     null,
     "\\text{gini}_{\\text{after}}",
     "the mean weighted by the number of people — the tree looks for the smallest"
    ],
    [
     null,
     "\\text{sleep} \\le s",
     "the question in a tree node"
    ],
    [
     null,
     "\\text{before}",
     "the gini of the whole group before the question"
    ],
    [
     null,
     "\\text{leaf}",
     "the end of the path: decision = the majority in the group"
    ]
   ],
   "python": "passed = {{y_txt}}  #@y\nsleep = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12]\nthreshold = {{s_py}}  #@podzial\n\ndef gini(group):\n    if not group:\n        return 0.0\n    p1 = sum(group) / len(group)\n    return 1 - p1 ** 2 - (1 - p1) ** 2\n\nleft = [z for s, z in zip(sleep, passed) if s <= threshold]  #@podzial\nright = [z for s, z in zip(sleep, passed) if s > threshold]  #@podzial\nprint(\"left:\", left, \"right:\", right)\n#> left: {{lewa_txt}} right: {{prawa_txt}}\nprint(f\"gini: before {gini(passed):.3f}, left {gini(left):.3f}, right {gini(right):.3f}\")  #@g0 gl gp\n#> gini: before {{g0|3}}, left {{gL|3}}, right {{gP|3}}\nafter = (len(left) * gini(left) + len(right) * gini(right)) / len(passed)  #@gw\nprint(f\"gini after the split: {after:.3f}\")  #@gw\n#> gini after the split: {{gW|3}}",
   "po": "sklearn does exactly this, only for every threshold in turn, and then repeats it in each group (recursion) until the group is pure or max_depth runs out. The numbers do not depend on the scale of the feature — that is why trees do NOT need standardization."
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>A good question</b> (gini drops by 0.15 or more): the groups after the split are clearly purer."
    },
    {
     "html": "<b>A weak question:</b> it separates something, but the groups are still strongly mixed."
    },
    {
     "html": "<b>A useless question:</b> after the split the groups are as mixed as before."
    }
   ],
   "praktyka": "<b>In DA/ML practice:</b> a single tree is a model that is easy to explain to your boss (“customers with a contract &lt; 3 months and no discount leave”) — good for showing rules. For prediction one more often uses a random forest (<code>RandomForestClassifier</code>) or boosting — many trees at once, less sensitive to exceptions. You tune <code>max_depth</code> and <code>min_samples_leaf</code> in <code>GridSearchCV</code>."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> On the starting data find your question “sleep ≤ ?” that gives the SMALLEST gini after the split (without the button).",
    "stan": "sleep ≤ {{s}} h · gini after the split {{gW|3}}",
    "ok": "sleep ≤ 6.5 h leaves 4 people on the left (1 passed), 6 on the right (4 passed) — gini 0.417.",
    "podpowiedz": "Run the slider through all the thresholds and watch the black “weighted mean” bar."
   },
   {
    "tresc": "<b>B.</b> On the starting data set the smallest max_depth at which the tree gets all 10 people right.",
    "stan": "max_depth {{d}} · correct {{traf}} of 10",
    "ok": "Three questions. But the third exists only for one person (12 h of sleep) — on new data it probably would not help.",
    "podpowiedz": "Switch max_depth and watch the “correct” number."
   },
   {
    "tresc": "<b>C.</b> A group has 4 people: 3 passed, 1 did not. What is the gini? (3 decimal places)",
    "podpowiedz": "p_passed = 0.75; p_failed = 0.25."
   }
  ]
 },
 "metoda-ml-generalizacja-cv-leakage-api-2": {
  "zajawka": "age in years and income in PLN: without scaling kNN looks at only one feature; StandardScaler brings both to “how many standard deviations from the mean”",
  "lead": "A shop knows 6 customers: age, income and whether they bought. A new customer comes in — kNN looks for the nearest known customer and guesses the same as them. The trouble: age is counted in years (differences of about 30), and income in thousands or in single zloty (differences of about 7 or 7000). Without scaling the “distance” counts almost only one feature. See how changing the unit changes the decision — and how StandardScaler fixes it.",
  "przewidz": {
   "pytanie": "Without scaling we change only the UNIT of income: from k PLN to PLN (the same money, numbers 1000 times larger). Can kNN change its decision about the new customer?",
   "opcje": [
    "no — it is the same money",
    "yes — which feature counts in the distance will change",
    "only when the income is negative"
   ],
   "wyjasnienie": "I set income in PLN. Without scaling, in k PLN the model says: {{dec_bezT}}, in PLN: {{dec_bezZ}}. In PLN the income differences (thousands) drown out the age differences (tens of years) — the drawing became narrow and tall. The model should not depend on the unit you count money in; after StandardScaler it does not."
  },
  "obraz_tytul": "set the new customer (★) with the sliders; switch the unit and the scaling",
  "obraz_opis": "Six customers in a square with the same scale on both axes, the star of the new customer, green lines to the nearest neighbours and the reach circle",
  "podpis": "Numbered dots = known customers: <b class=\"k-pomaranczowy\">orange</b> bought, <b class=\"k-niebieski\">blue</b> did not. ★ = the new customer. <b class=\"k-zielony\">Green lines</b> = the nearest neighbours, the circle = their reach. The drawing has THE SAME scale on both axes — this is how kNN sees distances. Without scaling one axis gets “flattened”.",
  "kontrolki": [
   {
    "etykieta": "age of the new customer",
    "jednostka": " years"
   },
   {
    "etykieta": "income of the new customer",
    "jednostka": " k PLN"
   },
   {
    "etykieta": "income recorded in:",
    "opcje": [
     [
      "k PLN"
     ],
     [
      "PLN"
     ]
    ]
   },
   {
    "etykieta": "the model sees:",
    "opcje": [
     [
      "no scaling"
     ],
     [
      "after StandardScaler"
     ]
    ]
   },
   {
    "etykieta": "k (neighbours):"
   },
   {
    "etykieta": "↺ back to the start"
   }
  ],
  "liczby": [
   {
    "et": "no scaling ({{jedn_txt}})",
    "pod": "neighbours: {{sas_bez}}"
   },
   {
    "et": "after StandardScaler",
    "pod": "neighbours: {{sas_std}}"
   },
   {
    "et": "new customer in z",
    "pod": "age / income (how many standard deviations from the mean)"
   },
   {
    "et": "mean ± standard deviation",
    "w": "{{srW|1}} ± {{sdW|1}} years",
    "pod": "income {{srD|2}} ± {{sdD|2}} {{jedn_txt}}"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>Scaling changes the decision:</b> without scaling the model says “{{dec_bez}}” (neighbours {{sas_bez}}), after StandardScaler — “{{dec_std}}” (neighbours {{sas_std}}). Without scaling one feature drowns out the other, so the decision depends on the units, not on the customer."
    },
    {
     "tekst": "<b>The unit changes the decision:</b> without scaling, in k PLN the model says “{{dec_bezT}}”, in PLN — “{{dec_bezZ}}”. It is the same customer and the same money! After StandardScaler the result is always “{{dec_std}}”, regardless of the unit."
    },
    {
     "tekst": "<b>Here all versions agree</b> (“{{dec_std}}”). But that is chance, not a rule — move the new customer (e.g. age 50, income 9 k) and see how without scaling the decision depends on the units."
    }
   ],
   "akapity": [
    "<b>The idea.</b> kNN measures distance with a ruler: √(age difference² + income difference²). Numbers have no units — 10 years and 10 PLN are the same to it. In k PLN the age differences (tens) drown out the income; in PLN the income differences (thousands) drown out the age. In the drawing you see it as a “flattened” cloud.",
    "<b>StandardScaler.</b> For each feature separately: subtract the mean and divide by the standard deviation. The result z = “how many standard deviations from the mean”: 0 = average, 1 = clearly more, −1 = clearly less. The new customer: age z = {{nzW|2}}, income z = {{nzD|2}}. Both features now have the same “weight” in the distance.",
    "<b>The unit stops mattering.</b> Income in PLN has a 1000 times larger mean and a 1000 times larger standard deviation — after dividing, z comes out identical. That is why after StandardScaler the decision is “{{dec_std}}” both in k PLN and in PLN.",
    "<b>When to scale.</b> Always when the model computes distances or steps: kNN, SVM, k-means, PCA, regression with a penalty (Ridge, Lasso, LogisticRegression with alpha or C), neural networks. NOT needed with trees and forests — they only compare “is age ≤ 40?”, and that question works on any scale."
   ]
  },
  "biblioteka": {
   "intro": "The same in scikit-learn — the same kNN without scaling and after <code>StandardScaler</code>:",
   "kod": "import numpy as np\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\n\nX = np.array([{{X_txt}}])   # age, income ({{jedn_txt}})\nbought = np.array({{y_txt}})\nnew = np.array([{{nowy_txt}}])\n\nknn = KNeighborsClassifier(n_neighbors={{k}}).fit(X, bought)  #@odl\nneighbours = sorted((knn.kneighbors(new, return_distance=False)[0] + 1).tolist())\nprint(\"without scaling:\", neighbours, \"→\", knn.predict(new)[0])  #@odl\n#> without scaling: {{sas_bez}} → {{dbez}}\n\nscaler = StandardScaler()\nX_std = scaler.fit_transform(X)  #@z\nprint(f\"means: {scaler.mean_[0]:.2f}, {scaler.mean_[1]:.2f}\")  #@sr\n#> means: {{srW|2}}, {{srD|2}}\nprint(f\"std devs: {scaler.scale_[0]:.2f}, {scaler.scale_[1]:.2f}\")  #@sd\n#> std devs: {{sdW|2}}, {{sdD|2}}\nnew_std = scaler.transform(new)  #@z\nprint(f\"new in z: {new_std[0][0]:.2f}, {new_std[0][1]:.2f}\")  #@z\n#> new in z: {{nzW|2}}, {{nzD|2}}\nknn_std = KNeighborsClassifier(n_neighbors={{k}}).fit(X_std, bought)\nneighbours = sorted((knn_std.kneighbors(new_std, return_distance=False)[0] + 1).tolist())\nprint(\"after StandardScaler:\", neighbours, \"→\", knn_std.predict(new_std)[0])  #@odl\n#> after StandardScaler: {{sas_std}} → {{dstd}}",
   "opis": "<code>fit_transform</code> on the training data (it learns the means and standard deviations: <code>mean_</code>, <code>scale_</code>), and new data only <code>transform</code> — with the same numbers. Never <code>fit</code> on the test set (data leakage). Most convenient in <code>make_pipeline(StandardScaler(), KNeighborsClassifier())</code> — the pipeline takes care of it itself, also in <code>cross_val_score</code>. With outliers <code>RobustScaler</code> (median and IQR) is often better."
  },
  "wzor": {
   "intro": "For each feature separately: the mean, the standard deviation (divided by n, as in StandardScaler), then z:",
   "tex": [
    null,
    "\\cz{odl}{d = \\sqrt{(z_{\\text{age}} - z'_{\\text{age}})^2 + (z_{\\text{inc}} - z'_{\\text{inc}})^2}} \\qquad z_{\\text{age}}^{\\text{new}} = \\frac{ {{wiek_py}} - {{srW|2}} }{ {{sdW|2}} } = {{nzW|2}}"
   ],
   "legenda": [
    [
     null,
     null,
     "the mean of a feature (e.g. age)"
    ],
    [
     null,
     null,
     "standard deviation: the typical distance from the mean"
    ],
    [
     null,
     null,
     "how many standard deviations from the mean — without units"
    ],
    [
     null,
     null,
     "the distance kNN uses"
    ]
   ],
   "python": "import math\n\nage = [22, 27, 34, 41, 52, 58]\nincome = {{D_txt}}\nnew_age, new_income = {{wiek_py}}, {{nd_py}}\n\ndef mean_std(values):\n    m = sum(values) / len(values)  #@sr\n    s = math.sqrt(sum((v - m) ** 2 for v in values) / len(values))  #@sd\n    return m, s\n\nm_age, s_age = mean_std(age)\nm_inc, s_inc = mean_std(income)\nz_age = [(v - m_age) / s_age for v in age]  #@z\nz_inc = [(v - m_inc) / s_inc for v in income]  #@z\nnz_age, nz_inc = (new_age - m_age) / s_age, (new_income - m_inc) / s_inc  #@z\nprint(f\"new in z: {nz_age:.2f}, {nz_inc:.2f}\")  #@z\n#> new in z: {{nzW|2}}, {{nzD|2}}\ndist = [math.sqrt((a - nz_age) ** 2 + (b - nz_inc) ** 2) for a, b in zip(z_age, z_inc)]  #@odl\nprint(\"distances:\", \" \".join(f\"{d:.2f}\" for d in dist))  #@odl\n#> distances: {{dyst_txt}}",
   "po": "The smallest distance = the nearest neighbour. When you compute the same on raw numbers (without z), the distance comes almost entirely from the feature with larger numbers — exactly what you see in the “no scaling” drawing."
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>The decision depends on scaling:</b> without StandardScaler the model listens to only one feature. This is what “strange” kNN / SVM results on raw data look like."
    },
    {
     "html": "<b>The same decision:</b> this time both versions agree — but for another customer or in another unit it may differ. Always scale with distance-based models."
    }
   ],
   "praktyka": "<b>In DA/ML practice:</b> scaling is a standard data preparation step: <code>make_pipeline(StandardScaler(), model)</code> for kNN, SVM, k-means, PCA, regularized regression and networks. For columns with outliers — <code>RobustScaler</code>, for values 0–1 — <code>MinMaxScaler</code>. With trees, forests and boosting scaling changes nothing."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Find a new customer (sliders) for whom the model without scaling and the model after StandardScaler make DIFFERENT decisions, with income in k PLN.",
    "stan": "without: {{dec_bez}} · after StandardScaler: {{dec_std}}",
    "ok": "Without scaling the neighbour of similar age won, after scaling — the one of similar income. Here income predicts the purchase better, so the version after StandardScaler is right.",
    "podpowiedz": "The start (50 years, 9 k) already works; also try e.g. 30 years and 10 k."
   },
   {
    "tresc": "<b>B.</b> Set the view “after StandardScaler” and switch income to PLN. Did the neighbours change?",
    "stan": "after StandardScaler, income in {{jedn_txt}} · neighbours {{sas_std}}",
    "ok": "The same neighbours and the same decision — z does not depend on the unit (the mean and the standard deviation also grew 1000 times).",
    "podpowiedz": "Two switches: “the model sees” and “income recorded in”."
   },
   {
    "tresc": "<b>C.</b> The mean age of customers is 40 years, the standard deviation 8 years. What is z for a customer who is 50?",
    "wyjasnienie": "z = (50 − 40) / 8 = 1.25 — the customer is 1.25 standard deviations above the mean.",
    "podpowiedz": "(x − mean) / standard deviation."
   }
  ]
 },
 "metoda-30-testowanie-hipotez-testy-ab-1": {
  "zajawka": "two groups of measurements: difference of means ÷ noise (the standard error of the difference) = t; the larger t, the smaller p",
  "lead": "A shop checks whether the new system (B) serves customers faster than the old one (A). 8 customers were measured in each. The means differ — but is it a real difference or chance? The t-test compares two things: how far apart the means are and how much individual measurements “jump around”. A large difference with a small spread = an unlikely coincidence.",
  "przewidz": {
   "pytanie": "The new system is faster by 0.34 min, but p = 0.19 (it may be chance). We collect 4 times more measurements — the means and the spread stay the same. What will happen to p?",
   "opcje": [
    "nothing — the means are the same",
    "it will drop below 0.05",
    "it will rise"
   ],
   "wyjasnienie": "I set B 0.6 min slower and 4 times more measurements. With 8 + 8 people p = {{p1|4}}, with 32 + 32 — p = {{p4|4}}. The means did not change, but the standard error of the difference halved (√4 = 2), so t grew to {{t|2}}. More data = less noise in the means = easier to detect even a small difference."
  },
  "obraz_tytul": "shift group B, change the spread and the number of measurements; drag a single measurement",
  "obraz_opis": "Two rows of dots (the old and the new system) with the means and spread bands, and below the t-distribution curve with t marked and the red p-value tails",
  "podpis": "Dots = measurements: <b class=\"k-niebieski\">blue</b> the old system A, <b class=\"k-pomaranczowy\">orange</b> the new B. Thick line = the mean, light band = ± standard deviation. Below: the curve shows what t chance alone would give. <b class=\"k-zielony\">Green line</b> = your t, <b class=\"k-czerwony\">red areas</b> = the p-value (the chance of such a t or further from chance alone).",
  "kontrolki": [
   {
    "etykieta": "shift B by"
   },
   {
    "etykieta": "spread of measurements:",
    "opcje": [
     [
      "× 0.5"
     ]
    ]
   },
   {
    "etykieta": "measurements per group:"
   },
   {
    "etykieta": "↺ back to the start"
   }
  ],
  "liczby": [
   {
    "et": "difference of means"
   },
   {
    "et": "standard error of the difference (noise)",
    "pod": "from the spread and the number of measurements ({{n_txt}})"
   },
   {
    "et": "t = difference ÷ error"
   },
   {
    "pod": "threshold 0.05 → {{istotna_txt}}"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>A significant difference (p = {{p|4}} &lt; 0.05):</b> the new system is faster by {{roznica|2}} min, and such a result from chance alone would happen less often than once in 20. Conclusion: “the new system shortens service by {{roznica|2}} min on average”."
    },
    {
     "tekst": "<b>A significant difference, but in the wrong direction (p = {{p|4}}):</b> the new system is SLOWER by {{roznica_abs|2}} min. The t-test checks any difference — the sign tells which group won."
    },
    {
     "tekst": "<b>Borderline (p = {{p|4}}):</b> the difference of {{roznica|2}} min may be real, but with this spread and {{n_txt}} measurements it cannot be told apart from chance. Collect more data (switch to 32) — see what happens to p."
    },
    {
     "tekst": "<b>No evidence of a difference (p = {{p|4}}):</b> t = {{t|2}} — such a difference of means often happens by chance. This does NOT mean the systems are equally fast, only that these data do not settle it."
    }
   ],
   "akapity": [
    "<b>The idea.</b> Even if both systems were identical, the means of {{nA}} customers would differ a little — because customers differ. The t-test checks whether our difference ({{roznica|2}} min) is large COMPARED with this natural “drift” of the means.",
    "<b>The standard error of the difference (noise).</b> We compute it from the spread in both groups and from the number of measurements: √(variance A / nA + variance B / nB) = {{se|3}} min. Larger spread → more noise. More measurements → less noise (4 times more data = 2 times less noise).",
    "<b>t = difference ÷ noise</b> = {{roznica|2}} / {{se|3}} = {{t|3}}. This is “how many noises fit into the difference”. At t around 2 or more (exactly ±{{kryt|2}} for these data) the difference stops looking like chance.",
    "<b>p-value.</b> The curve at the bottom shows what t values come from chance alone. p = the area of the tails beyond your t (on both sides) = {{p|4}}: this is the chance of such a large difference if the systems were equally fast. Below 0.05 we say “the difference is statistically significant”."
   ]
  },
  "biblioteka": {
   "intro": "The same in SciPy — <code>stats.ttest_ind</code> with <code>equal_var=False</code> (Welch's test, it does not assume equal spreads):",
   "kod": "import numpy as np\nfrom scipy import stats\n\nA = np.array({{A_txt}})  #@x\nB = np.array({{B_txt}})  #@x\n{{prep}}result = stats.ttest_ind(A, B, equal_var=False)  #@t\nprint(f\"t = {result.statistic:.3f}, p = {result.pvalue:.4f}\")  #@t p\n#> t = {{t|3}}, p = {{p|4}}\nprint(f\"df = {result.df:.2f}, difference of means = {A.mean() - B.mean():.4f}\")  #@roz\n#> df = {{df|2}}, difference of means = {{roznica|4}}",
   "opis": "<code>equal_var=False</code> (Welch) is a safe default choice — the classic t-test (<code>equal_var=True</code>) assumes the same spread in both groups. <code>alternative=\"greater\"</code> checks only one side (“A slower than B”) — p is then half as large, but the direction must be chosen BEFORE seeing the data. The same people measured twice (before / after) → <code>stats.ttest_rel</code>. One group vs a number → <code>stats.ttest_1samp</code>. Confidence interval of the difference: <code>result.confidence_interval()</code>."
  },
  "wzor": {
   "intro": "The difference of means divided by the standard error of the difference; then the t-distribution says how rare such a t is:",
   "tex": [
    null,
    "\\cz{p}{p = P(|T_{df}| \\ge |t|)} = {{p|4}} \\qquad \\cz{kryt}{\\text{significant when } |t| > {{kryt|2}}}"
   ],
   "legenda": [
    [
     null,
     null,
     "the difference of means — what you see"
    ],
    [
     null,
     null,
     "the standard error of the difference — the noise with which the means “drift”"
    ],
    [
     null,
     null,
     "the variance of a group (with n − 1)"
    ],
    [
     null,
     null,
     "how many noises fit into the difference"
    ],
    [
     null,
     null,
     "the chance of such a t from chance alone"
    ],
    [
     null,
     "t_{0.975}",
     "the boundary for p = 0.05"
    ],
    [
     null,
     null,
     "a single measurement"
    ]
   ],
   "python": "import math\nfrom scipy import stats\n\nA = {{A_txt}}  #@x\nB = {{B_txt}}  #@x\n{{prepPy}}mA, mB = sum(A) / len(A), sum(B) / len(B)\nvarA = sum((x - mA) ** 2 for x in A) / (len(A) - 1)  #@sd\nvarB = sum((x - mB) ** 2 for x in B) / (len(B) - 1)  #@sd\nerr = math.sqrt(varA / len(A) + varB / len(B))  #@se\nt = (mA - mB) / err  #@t roz\ndf = (varA / len(A) + varB / len(B)) ** 2 / ((varA / len(A)) ** 2 / (len(A) - 1) + (varB / len(B)) ** 2 / (len(B) - 1))\np = 2 * stats.t.sf(abs(t), df)  #@p\nprint(f\"difference {mA - mB:.4f}, error {err:.3f}, t = {t:.3f}, p = {p:.4f}\")  #@roz se t p\n#> difference {{roznica|4}}, error {{se|3}}, t = {{t|3}}, p = {{p|4}}",
   "po": "The last step (p from t) is the “t-distribution table” — <code>stats.t.sf</code> gives the area of the tail. df (degrees of freedom, Welch's formula) says how “thick” the tail is: with small groups the tails are thicker and a larger t is needed."
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>p &lt; 0.05:</b> a significant difference — you report it with its direction and size (“B faster by … min”)."
    },
    {
     "html": "<b>p 0.05–0.2:</b> there is a signal, but too weak — more data may settle it."
    },
    {
     "html": "<b>p ≥ 0.2:</b> the difference cannot be told apart from chance with these data."
    }
   ],
   "praktyka": "<b>In DA/ML practice:</b> the t-test is everyday business in A/B tests on numbers (time on page, basket value, service time) and in comparisons of two customer groups. Always report the size of the difference, not just p: with millions of measurements even 0.01 s comes out “significant”, although nobody cares. For proportions (clicked / did not) — the chi-square test or a proportion test; with very skewed data — <code>stats.mannwhitneyu</code>."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> On the starting data shift group B so that the difference STOPS being significant (p ≥ 0.05), with the smallest possible shift.",
    "stan": "shift {{delta}} min · p {{p|4}}",
    "ok": "At +0.5 min the difference drops to about 0.44 min and p = 0.09. Half a minute is enough for “significant” to turn into “we don't know”.",
    "podpowiedz": "Move the slider right in steps of 0.1 and watch p."
   },
   {
    "tresc": "<b>B.</b> Set the spread × 2 (measurements twice as spread out). How can you “rescue” significance?",
    "stan": "spread × {{k}} · {{n_txt}} measurements · p {{p|4}}",
    "ok": "A larger spread = more noise, but 4 times more measurements halve the noise — and the difference is visible again.",
    "podpowiedz": "The “measurements per group” switch."
   },
   {
    "tresc": "<b>C.</b> The difference of means is 2 min, and the standard error of the difference 0.5 min. What is t?",
    "wyjasnienie": "t = 2 / 0.5 = 4 — 4 “noises” fit into the difference. That is a lot: p will be very small.",
    "podpowiedz": "difference ÷ error."
   }
  ]
 },
 "metoda-agregacje-statystyczne-i-parametr-axis-3": {
  "zajawka": "10 couriers: p90 = the time within which 90% of deliveries fit; place in the queue h = (n − 1)·q/100 and interpolation between neighbours",
  "lead": "A courier company promises its customers: “we deliver 90% of parcels within X minutes”. Where does X come from? From a percentile: you line the times up from the shortest and check which time sits 90% of the way along the queue. The mean will not help here — one courier stuck in a traffic jam for an hour pushes it up a lot, while the percentiles barely move.",
  "przewidz": {
   "pytanie": "The slowest courier took 60 min. Someone fixes an error in the data: it was 120 min, not 60. What happens to the median (p50)?",
   "opcje": [
    "it doubles",
    "it does not change",
    "it goes up a little"
   ],
   "wyjasnienie": "The median is still {{wyn|2}} min. Only the PLACE in the queue counts: the middle lies between the 5th and the 6th courier, and the last courier stands at the end of the queue just the same at 60 and at 120 min. The mean, however, jumped to {{sr|2}} min."
  },
  "obraz_tytul": "change q and the method; drag a courier's dot",
  "obraz_opis": "At the top the times of 10 couriers on a minutes axis with the green line of the percentile; below the same times sorted, placed by their position in the queue from 0 to 100%, with the line joining neighbours and the path from q to the result",
  "podpis": "At the top: a dot = one courier. <b class=\"k-niebieski\">Blue</b> ones fit within the percentile, <b class=\"k-pomaranczowy\">orange</b> ones are slower. Below, the same times after sorting: the 1st courier stands at 0%, the last at 100%. <b class=\"k-zielony\">Green path</b>: from q up to the line, then left — that is the result. <b>Gold dots</b> = the two neighbours between which NumPy computes the result.",
  "kontrolki": [
   {
    "etykieta": "percentile q"
   },
   null,
   {
    "etykieta": "↺ back to the start"
   }
  ],
  "liczby": [
   {
    "pod": "{{pod}} of {{n}} couriers fit within this time"
   },
   {
    "et": "place in the queue h"
   },
   {
    "et": "neighbours",
    "w": "{{lo}} and {{hi}} min",
    "pod": "{{poz_lo}}th and {{poz_hi}}th in the queue, fraction {{ul|2}}"
   },
   {
    "et": "mean",
    "pod": "for comparison: p50 = {{p50|2}}"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>You hit courier no. {{poz_lo}} exactly:</b> h = {{h|2}} is a whole number, so p{{q}} = {{wyn|2}} min is a real time from the data — every method gives the same."
    },
    {
     "tekst": "<b>The result lies between two couriers:</b> h = {{h|2}}, i.e. {{ul|2}} of the way from {{lo}} to {{hi}} min. The default method <code>linear</code> takes a point on the segment: {{lo}} + {{ul|2}} · ({{hi}} − {{lo}}) = {{wyn|2}} min. There is no such time in the data — and that is fine."
    },
    {
     "tekst": "<b>The method <code>{{met}}</code> gives {{wyn|2}} min, and the default <code>linear</code> {{lin|2}} min.</b> With 10 numbers the methods differ by as much as {{rozpietosc|2}} min. When you report a percentile, stick to one method (usually the default)."
    }
   ],
   "akapity": [
    "<b>Meaning.</b> Percentile q is the time within which q% of deliveries fit. p{{q}} = {{wyn|2}} min: that is what you would write in the promise “{{q}}% of parcels within X minutes”. Here {{pod}} of {{n}} couriers fit within it.",
    "<b>Place in the queue.</b> First you sort the times. The first courier stands at 0%, the last at 100%, and between them there are n − 1 = 9 steps. q% of the way is step h = 9 · {{q}} / 100 = {{h|2}}.",
    "<b>Interpolation.</b> When h is not a whole number, the result lies between the {{poz_lo}}th and the {{poz_hi}}th courier ({{lo}} and {{hi}} min). The parameter <code>method=</code> says what to do then. All methods for q = {{q}}: {{wszystkie_txt}}.",
    "<b>Robustness.</b> Percentiles look at the place in the queue, not at the distance. That is why one very slow courier raises the mean ({{sr|2}} min), while p50 = {{p50|2}} min barely moves. On the other hand p95 = {{p95|2}} min sits close to the longest time: high percentiles depend on a few worst cases."
   ]
  },
  "biblioteka": {
   "intro": "The same in NumPy — <code>np.percentile</code> (q from 0 to 100) and in pandas — <code>series.quantile</code> (q as a fraction 0–1):",
   "kod": "import numpy as np\nimport pandas as pd\n\ntimes = np.array({{x_txt}})  #@x\nresult = np.percentile(times, {{q}}, method=\"{{met}}\")  #@wyn met\nprint(f\"p{{q}} = {result:.2f}\")  #@wyn\n#> p{{q}} = {{wyn|2}}\nseries = pd.Series(times)\nprint(f\"{series.quantile({{qf|py}}, interpolation='{{met}}'):.2f}\")  #@wyn\n#> {{wyn|2}}\np5, p50, p95 = np.percentile(times, [5, 50, 95])\nprint(f\"p5 = {p5:.2f}, median = {p50:.2f}, p95 = {p95:.2f}\")  #@sr\n#> p5 = {{p5|2}}, median = {{p50|2}}, p95 = {{p95|2}}",
   "opis": "<code>np.quantile(times, 0.9)</code> is the same as <code>np.percentile(times, 90)</code> — only the scale of q differs. The default is <code>method=\"linear\"</code>; pandas calls this parameter <code>interpolation=</code>. Missing values (nan) spoil the result — <code>np.nanpercentile</code> skips them. The other way round (“which percentile is 20 min?”) works <code>stats.percentileofscore(times, 20)</code> from SciPy."
  },
  "wzor": {
   "intro": "First the place in the sorted queue, then a point on the segment between two neighbours (method <code>linear</code>):",
   "legenda": [
    [
     null,
     null,
     "the k-th time AFTER SORTING (counted from 0)"
    ],
    [
     null,
     null,
     "place in the queue: 0 = first, n − 1 = last"
    ],
    [
     null,
     null,
     "the two neighbours around h (gold dots)"
    ],
    [
     null,
     null,
     "the fraction of the way from the left neighbour to the right one"
    ],
    [
     null,
     null,
     "percentile q (method linear)"
    ],
    [
     null,
     null,
     "a single courier's time"
    ],
    [
     null,
     null,
     "what to do between the neighbours"
    ]
   ],
   "python": "times = {{x_txt}}  #@x\ns = sorted(times)  #@sort\nh = (len(s) - 1) * {{q}} / 100  #@h\ni = int(h)  #@sasiad\nfraction = h - i  #@ul\nnext_value = s[min(i + 1, len(s) - 1)]  #@sasiad\nresult = s[i] + fraction * (next_value - s[i])  #@wyn\nprint(f\"h = {h:.2f}, between {s[i]} and {next_value}, p{{q}} = {result:.2f}\")  #@h sasiad wyn\n#> h = {{h|2}}, between {{lo}} and {{hi}}, p{{q}} = {{lin|2}}",
   "po": "This is the <code>linear</code> method (the default in NumPy, pandas and Excel PERCENTILE.INC). <code>lower</code> takes the left neighbour, <code>higher</code> the right one, <code>nearest</code> the closer one, and <code>midpoint</code> the mean of both."
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>Low q (p5, p10, p25):</b> the fastest deliveries, the lower edge of a “typical” time. Clipping the lower tail: <code>np.clip(x, p1, p99)</code>."
    },
    {
     "html": "<b>The middle (p25–p75):</b> a typical delivery. p50 is the median, and p25 and p75 are the quartiles — they make the box of a boxplot."
    },
    {
     "html": "<b>High q (p90, p95, p99):</b> promises to customers and time limits (“95% of requests within 200 ms”). With small data they depend on the 1–2 worst cases, so compute them on a large sample."
    }
   ],
   "praktyka": "<b>In DA/ML practice:</b> <code>df.describe()</code> shows 25%, 50% and 75%; <code>pd.qcut</code> splits data into equal-sized groups by quantiles; <code>RobustScaler</code> scales with the median and IQR; the IQR rule removes outliers; and <code>QuantileRegressor</code> predicts a percentile instead of the mean (e.g. “the delivery time you will meet 90% of the time”)."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> On the starting data with the <code>linear</code> method find the SMALLEST q at which the percentile exceeds 20 min.",
    "ok": "At q = 65 you get 19.7 min, and at q = 70 already 20.6 min. 20 min is the 7th courier, who stands 6/9 of the way along, i.e. about 66.7%.",
    "podpowiedz": "Move q up from 50 and watch the result."
   },
   {
    "tresc": "<b>B.</b> Set q = 50 (the median) and drag ONE courier so that the median rises to at least 18 min.",
    "stan": "couriers changed {{zmienione}} · median {{wyn|2}} min",
    "ok": "Only a courier from the left half of the queue moved to the right side of the middle helps (e.g. 16 → 30 gives a median of 19). The slowest courier changes nothing — the median looks only at the middle of the queue.",
    "podpowiedz": "The median is the mean of the 5th and the 6th courier in the queue. Who has to change places?"
   },
   {
    "tresc": "<b>C.</b> Sorted data: 2, 4, 6, 8, 10. What is the 30th percentile in NumPy (method linear)?",
    "wyjasnienie": "h = (5 − 1) · 30 / 100 = 1.2. The neighbours are x₍₁₎ = 4 and x₍₂₎ = 6 (counted from 0). Result = 4 + 0.2 · (6 − 4) = 4.4.",
    "podpowiedz": "First h = (n − 1) · q / 100, then a point on the segment."
   }
  ]
 },
 "metoda-st-skew": {
  "zajawka": "10 days of commuting and one traffic jam: skewness = mean of z³ (which way the tail goes), kurtosis = mean of z⁴ − 3 (how heavy the tails are)",
  "lead": "On nine normal days your commute takes 5–8 minutes, and once you sit in a traffic jam for 30 minutes. The mean and the standard deviation will not tell you that the problem is one long tail on the right. Skewness tells you that. Kurtosis tells you how often such extreme days happen.",
  "przewidz": {
   "pytanie": "The day with the jam took 60 min instead of 30. What happens to the skewness (now about 2.6)?",
   "opcje": [
    "it roughly doubles",
    "it barely changes",
    "it drops to zero"
   ],
   "wyjasnienie": "The skewness is now {{skos|2}}, so almost the same. With 10 numbers, one outlying day gives at most (n − 2)/√(n − 1) = {{granica|2}}. The mean, however, jumped to {{sr|2}} min, while the median stays at {{med|2}}."
  },
  "obraz_tytul": "drag the dots of the days; switch bias=",
  "obraz_opis": "At the top the commute times of 10 days on a minutes axis with the mean and the median; below two bar charts: each day's contribution to skewness (z to the power of 3) and to kurtosis (z to the power of 4)",
  "podpis": "At the top: a dot = one day. <b class=\"k-czerwony\">Red line</b> = mean, <b class=\"k-zielony\">green dashed</b> = median. Below, the same days in order from the shortest. A bar = the day's contribution: z says how many standard deviations the day lies from the mean. <b class=\"k-pomaranczowy\">Orange</b> ones are above the mean, <b class=\"k-niebieski\">blue</b> ones below it.",
  "kontrolki": [
   {
    "opcje": [
     [
      "True (scipy, default)"
     ],
     [
      "False (like pandas)"
     ]
    ]
   },
   {
    "etykieta": "jam → normal day 8.5 min"
   },
   {
    "etykieta": "↺ back to the start"
   }
  ],
  "liczby": [
   {
    "et": "skewness (bias={{bias}})"
   },
   {
    "et": "kurtosis (bias={{bias}})"
   },
   {
    "et": "mean and median",
    "w": "{{sr|2}} and {{med|2}}",
    "pod": "difference {{roznica|2}} min"
   },
   {
    "et": "largest contribution",
    "pod": "z = {{max_z|2}}, {{udzial_proc|0}}% of the sum of |z³|"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>Almost symmetric:</b> skewness {{skos|2}}, so |S| &lt; 0.5. No tail dominates. The mean ({{sr|2}}) and the median ({{med|2}}) are then usually close to each other."
    },
    {
     "tekst": "<b>Strong tail to the right:</b> skewness {{skos|2}}, so S ≥ 1. A few very long days stand out from the rest. The mean ({{sr|2}} min) reacts to them strongly, the median ({{med|2}}) hardly at all. A “typical day” is better described by the median."
    },
    {
     "tekst": "<b>Strong tail to the left:</b> skewness {{skos|2}}, so S ≤ −1. A few very short days stand out from the rest. The mean ({{sr|2}} min) reacts to them strongly, the median ({{med|2}}) hardly at all."
    },
    {
     "tekst": "<b>Moderate skewness:</b> {{skos|2}}, so |S| between 0.5 and 1. The tail is already visible — report the median ({{med|2}}) next to the mean ({{sr|2}})."
    }
   ],
   "akapity": [
    "<b>Skewness.</b> You turn each day into z: how many standard deviations it lies from the mean. Then you cube z and take the mean. The cube keeps the sign, so a tail to the right gives a plus and a tail to the left a minus. Right now it comes out as {{g1|2}}.",
    "<b>Who drives the result?</b> The largest bar belongs to the day with {{max_x}} min: z = {{max_z|2}}, and z³ = {{max_z3|2}}. That is {{udzial_proc|0}}% of the sum of all |z³|. The cube greatly enlarges distant points and almost zeroes the close ones.",
    "<b>Kurtosis.</b> The same, but with the fourth power: the mean of z⁴ = {{sr_z4|2}}. For the normal distribution (the bell) it equals 3, which is why scipy subtracts 3. A result above 0 means: extreme days happen more often than in the bell. A result below 0 means: the data are flat, without extremes. Here it comes out as {{g2|2}}.",
    "<b>bias=True or False?</b> The scipy library by default computes the formula “raw” (bias=True): {{g1|2}} and {{g2|2}}. The pandas library corrects the result for a small sample: {{G1|2}} and {{G2|2}}. With 10 numbers the difference is large, with thousands it disappears."
   ]
  },
  "biblioteka": {
   "intro": "In scipy — <code>stats.skew</code> and <code>stats.kurtosis</code>, in pandas — <code>.skew()</code> and <code>.kurt()</code>:",
   "kod": "import numpy as np\nimport pandas as pd\nfrom scipy import stats\n\ntimes = np.array({{x_txt}})  #@x\nskewness = stats.skew(times, bias={{bias}})  #@skos\nkurtosis = stats.kurtosis(times, bias={{bias}})  #@kurt\nprint(f\"skewness {skewness:.4f}, kurtosis {kurtosis:.4f}\")  #@skos kurt\n#> skewness {{skos|4}}, kurtosis {{kurt|4}}\nseries = pd.Series(times)\nprint(f\"pandas: {series.skew():.4f}, {series.kurt():.4f}\")  #@skos kurt\n#> pandas: {{G1|4}}, {{G2|4}}\nprint(f\"mean {times.mean():.2f}, median {np.median(times):.2f}\")  #@sr med\n#> mean {{sr|2}}, median {{med|2}}",
   "opis": "Kurtosis in scipy is “excess” kurtosis: the bell = 0 (<code>fisher=True</code>). With <code>fisher=False</code> the bell = 3 — that is how some textbooks compute it. The pandas library always applies the small-sample correction, i.e. like <code>bias=False</code>. Whether data look like a bell is also checked by the <code>stats.jarque_bera</code> test, built exactly from skewness and kurtosis."
  },
  "wzor": {
   "intro": "First z = the distance from the mean in standard deviations, then the mean of z³ and of z⁴ (the bias=True version):",
   "legenda": [
    [
     null,
     null,
     "the time of one day (a dot)"
    ],
    [
     null,
     null,
     "mean (red line)"
    ],
    [
     null,
     null,
     "mean squared deviation = variance σ²"
    ],
    [
     null,
     null,
     "mean cubed deviation (with sign)"
    ],
    [
     null,
     null,
     "mean fourth power of the deviation"
    ],
    [
     null,
     null,
     "skewness = mean height of the z³ bars"
    ],
    [
     null,
     null,
     "kurtosis = mean of the z⁴ bars minus 3"
    ],
    [
     null,
     null,
     "median (green dashed)"
    ]
   ],
   "python": "times = {{x_txt}}  #@x\nn = len(times)\nmean = sum(times) / n  #@sr\ndeviations = [x - mean for x in times]\nm2 = sum(d ** 2 for d in deviations) / n  #@m2\nm3 = sum(d ** 3 for d in deviations) / n  #@m3\nm4 = sum(d ** 4 for d in deviations) / n  #@m4\nskewness = m3 / m2 ** 1.5  #@z3\nkurtosis = m4 / m2 ** 2 - 3  #@z4\nprint(f\"S = {skewness:.4f}, K = {kurtosis:.4f}\")  #@z3 z4\n#> S = {{g1|4}}, K = {{g2|4}}",
   "po": "This is how scipy computes it with <code>bias=True</code>. The corrected version (<code>bias=False</code>, pandas) multiplies S by √(n(n − 1))/(n − 2). For K the correction formula is longer, but the idea is the same: with a small n the raw formula underestimates the result."
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>|S| &lt; 0.5:</b> almost symmetric. The mean and the median say the same, and methods that assume a bell (t-test, linear regression) usually work."
    },
    {
     "html": "<b>0.5 ≤ |S| &lt; 1:</b> a moderate tail. Report the median next to the mean and look at the histogram."
    },
    {
     "html": "<b>|S| ≥ 1:</b> a strong tail (prices, salaries, times). Report the median, consider <code>np.log1p(x)</code> before regression, and for comparing groups use the Mann-Whitney test."
    }
   ],
   "praktyka": "<b>In DA/ML practice:</b> <code>df.skew()</code> on all columns shows which features have a long tail. Such features are often log-transformed (<code>np.log1p</code>) or transformed with <code>PowerTransformer</code> before a linear model. High kurtosis of returns or times is a warning: extreme values happen more often than the bell predicts. With a small sample both measures jump a lot, so always look at the histogram too."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Drag the dots so that the skewness is below −1 (a long tail to the LEFT).",
    "stan": "skewness {{skos|2}} · mean {{sr|2}} · median {{med|2}}",
    "ok": "One very short day is enough: move the jam to the left side, close to 0 min. The mean then usually drops below the median.",
    "podpowiedz": "A tail to the left comes from one day much shorter than the rest."
   },
   {
    "tresc": "<b>B.</b> Arrange the data symmetrically (|skewness| &lt; 0.2), but with heavy tails: kurtosis above 1.",
    "stan": "skewness {{skos|2}} · kurtosis {{kurt|2}}",
    "ok": "Two extreme days on both sides (e.g. 0 and 13 min) cancel out in z³, but in z⁴ both give large pluses.",
    "podpowiedz": "Put one extreme day on the left and one equally far on the right of the middle."
   },
   {
    "tresc": "<b>C.</b> Five days were turned into z: −0.5, −0.5, −0.5, −0.5 and 2. What is the skewness (the mean of z³)?",
    "wyjasnienie": "z³: four times −0.125 and once 8. Sum = 7.5, and the mean = 7.5 / 5 = 1.5. One distant day outweighs four close ones.",
    "podpowiedz": "Cube each z, add them up and divide by 5."
   }
  ]
 },
 "metoda-27-rozklady-zmiennych-dyskretnych-2": {
  "zajawka": "how many customers come in an hour when on average there are mu: bars P(X = k) = mu^k · e^(−mu) / k!, sums cdf and sf",
  "lead": "On average 3 customers come into a shop per hour. Customers come independently of each other, sometimes more, sometimes fewer. How many people will come in the next hour? The Poisson distribution gives the chance for every number: 0, 1, 2, … The distribution needs only one number: the mean mu.",
  "przewidz": {
   "pytanie": "On average 3 customers per hour. What is the chance that EXACTLY 3 come in a given hour?",
   "opcje": [
    "about 22%",
    "about 50%",
    "almost 100% — the average is 3, after all"
   ],
   "wyjasnienie": "P(X = 3) = {{pmf_k|4}}, so about {{na100}}%. That is the highest bar (together with k = 2), and still in more than 3 hours out of 4 a different number of customers will come."
  },
  "obraz_tytul": "change mu, move k (the triangle under the axis), pick a question",
  "obraz_opis": "Bars of Poisson probabilities from 0 to over a dozen customers, with the selected bars, the mean and the spread marked",
  "podpis": "<b>The bar above k</b> = the chance that exactly k customers come in an hour. <b class=\"k-zloty-ciemny\">Gold bars</b> = the chosen question; their sum is the result in the top right corner. Dashed line = the mean mu, <b class=\"k-fioletowy\">purple segment</b> = the typical spread ±√mu.",
  "kontrolki": [
   {
    "etykieta": "average per hour mu"
   },
   {
    "etykieta": "k customers"
   },
   {
    "etykieta": "compute:"
   }
  ],
  "liczby": [
   {
    "pod": "about {{P_proc|1}}% of hours"
   },
   {
    "pod": "one bar"
   },
   {
    "pod": "an hour without customers = e^(−mu)"
   },
   {
    "et": "mean = variance",
    "pod": "standard deviation √mu = {{sd|2}}"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>{{zapis}} = {{P|3}} — almost certain.</b> It will happen in about {{na100}} hours out of 100."
    },
    {
     "tekst": "<b>{{zapis}} = {{P|4}} — a rarity.</b> It will happen in fewer than 5 hours out of 100. If it happens more often in the data, mu is different or customers come in groups."
    },
    {
     "tekst": "<b>{{zapis}} = {{P|3}}</b> — roughly in {{na100}} hours out of 100."
    }
   ],
   "akapity": [
    "<b>The idea.</b> You count how many events fall into a fixed time window: here customers in an hour. The events are independent and the average rate is constant: mu = {{mu}} per hour. The result is 0, 1, 2, … with no upper limit.",
    "<b>Where does a bar come from?</b> P(X = k) = mu^k · e^(−mu) / k!. For k = {{k}}: {{mu}}^{{k}} · e^(−{{mu}}) / {{k}}! = {{pmf_k|4}}. An hour without customers is simply e^(−mu) = {{p0|4}}.",
    "<b>“At most” and “more than”.</b> P(X ≤ k) is the sum of the bars from 0 to k — in scipy <code>cdf(k)</code>. P(X &gt; k) is the rest: 1 − cdf(k), in scipy <code>sf(k)</code>. Note: “at least {{k1}}” is also <code>sf({{k}})</code>, not <code>sf({{k1}})</code>.",
    "<b>The Poisson signature:</b> mean = variance = mu, so the typical spread is √mu = {{sd|2}}. The window must be fixed: {{mu}} per hour means {{mu8}} per 8-hour shift."
   ]
  },
  "biblioteka": {
   "intro": "In scipy the whole distribution lives in <code>stats.poisson</code> (the parameter is called <code>mu</code>):",
   "kod": "from scipy import stats\n\nmu = {{mu|py}}  #@mu\nprint(f\"P(X = {{k}}) = {stats.poisson.pmf({{k}}, mu):.4f}\")  #@pmf\n#> P(X = {{k}}) = {{pmf_k|4}}\nprint(f\"{{zapis}} = {{{scipy}}:.4f}\")  #@P\n#> {{zapis}} = {{P|4}}\nmean = stats.poisson.mean(mu)  #@mu\nvariance = stats.poisson.var(mu)  #@sd\nprint(f\"mean {mean:.2f}, variance {variance:.2f}\")  #@mu sd\n#> mean {{mu|2}}, variance {{mu|2}}",
   "opis": "Three functions: <code>pmf(k)</code> — exactly k, <code>cdf(k)</code> — at most k, <code>sf(k)</code> — more than k. Sampling: <code>np.random.default_rng(0).poisson(3, size=1000)</code> — 1000 simulated hours. The time BETWEEN customers has the exponential distribution: <code>stats.expon(scale=1/mu)</code>."
  },
  "wzor": {
   "intro": "One formula per bar; sums of bars give cdf and sf:",
   "legenda": [
    [
     null,
     null,
     "mean number of customers per hour (dashed)"
    ],
    [
     null,
     null,
     "the number of customers you ask about (triangle)"
    ],
    [
     null,
     null,
     "one bar"
    ],
    [
     null,
     null,
     "sum of the gold bars"
    ],
    [
     null,
     null,
     "typical spread (purple segment)"
    ]
   ],
   "python": "import math\n\nmu = {{mu|py}}  #@mu\ndef pmf(k):  #@pmf\n    return mu ** k * math.exp(-mu) / math.factorial(k)\nresult = {{py_suma}}  #@P\nprint(f\"P(X = {{k}}) = {pmf({{k}}):.4f}, {{zapis}} = {result:.4f}\")  #@pmf P\n#> P(X = {{k}}) = {{pmf_k|4}}, {{zapis}} = {{P|4}}",
   "po": "You compute P(X &gt; k) as 1 − the sum from 0 to k, because there are infinitely many bars to the right. For a rare event in many trials (n trials, a small chance p), Poisson with mu = n·p gives almost the same as the binomial distribution."
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>P ≥ 0.95:</b> almost certain. With P(X ≤ k) this is how a reserve is planned: “staff for k customers will be enough in 95% of hours”."
    },
    {
     "html": "<b>P from 0.05 to 0.95:</b> ordinary uncertainty — give the chance, not a certainty."
    },
    {
     "html": "<b>P &lt; 0.05:</b> rare. If it happens often, check the model: whether mu changes during the day and whether the variance in the data is much larger than the mean."
    }
   ],
   "praktyka": "<b>In DA/ML practice:</b> counts of events in a time window (orders per hour, failures per month, tickets per day) are described by Poisson. A quick test: compare the mean with the variance in the data — a ratio close to 1 fits. To predict the number of events from features, use Poisson regression, e.g. <code>sm.GLM(y, X, family=sm.families.Poisson())</code> in statsmodels."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> With mu = 3 find the SMALLEST k for which P(X ≤ k) ≥ 0.95. That many customers you can serve without a queue in 95% of hours.",
    "ok": "k = 6: P(X ≤ 5) = 0.916 is too little, and P(X ≤ 6) = 0.966 is already enough.",
    "podpowiedz": "Set “P(X ≤ k)” and move the triangle from 3 to the right."
   },
   {
    "tresc": "<b>B.</b> Find the SMALLEST mu for which the chance of an hour without customers drops below 1%.",
    "ok": "mu = 5: e⁻⁵ = 0.0067. At mu = 4.5 it is still 0.0111.",
    "podpowiedz": "Set k = 0 and “P(X = k)”, then increase mu."
   },
   {
    "tresc": "<b>C.</b> On average 2 people per hour call a helpline. What is the chance that nobody calls for an hour? (to 4 decimal places)",
    "wyjasnienie": "P(X = 0) = e⁻² = 0.1353, so about 13.5% of hours.",
    "podpowiedz": "For k = 0 the formula shortens to e^(−mu)."
   }
  ]
 },
 "pojecie-bayes": {
  "zajawka": "a test detects 90% of the sick, and 1 in 100 is sick: after a positive result the chance of disease is only about 15% — 1000 people in squares",
  "lead": "A test for a rare disease detects 90% of sick people and is wrong for only 5% of healthy ones. The result came out positive. Does that mean “a 90% chance that I am sick”? No. Bayes' theorem combines the accuracy of the test with how rare the disease is.",
  "przewidz": {
   "pytanie": "1 person in 100 is sick. The test detects 90% of the sick and gives a false alarm for 5% of the healthy. The result is positive — what is the chance that the person is sick?",
   "opcje": [
    "about 90%",
    "about 50%",
    "about 15%"
   ],
   "wyjasnienie": "Only {{post_proc|1}}%. Out of 1000 people {{chorzy}} are sick, and the test catches {{tp}} of them. But {{zdrowi}} are healthy, and 5% of them, i.e. {{fpn}}, also get a “+”. There are more false alarms than sick people!"
  },
  "obraz_tytul": "change how common the disease is and the quality of the test",
  "obraz_opis": "1000 squares, one per person: sick people with a positive and a negative result, healthy people with a false alarm and the rest of the healthy; next to them three bars with the share of sick people before the test, after one and after two positive tests",
  "podpis": "<b class=\"k-czerwony\">Red squares</b> = sick people with a positive result, pale red = sick people the test missed. <b class=\"k-pomaranczowy\">Orange</b> = healthy people with a false alarm. Grey = healthy people with a negative result. Bars: what part of the group is really sick — before the test, after one and after two positive results.",
  "kontrolki": [
   {
    "etykieta": "how many are sick P(sick)"
   },
   {
    "etykieta": "sensitivity P(+ | sick)"
   },
   {
    "etykieta": "false alarms P(+ | healthy)"
   },
   {
    "etykieta": "↺ back to 1%, 90%, 5%"
   }
  ],
  "liczby": [
   {
    "et": "P(sick | +)",
    "pod": "about {{post_proc|1}}% of people with a positive result"
   },
   {
    "pod": "{{pos}} people per 1000 get a “+”"
   },
   {
    "et": "after a second “+”",
    "pod": "new starting point = {{post|4}}"
   },
   {
    "et": "P(sick | −)",
    "pod": "chance of disease despite a “−” result"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>A positive result is more often a false alarm:</b> P(sick | +) = {{post|3}}. For each sick person with a “+” there are {{na_jednego|1}} healthy people with a “+”. There are many more healthy than sick people, so their false alarms dominate."
    },
    {
     "tekst": "<b>A positive result means something, but does not settle it:</b> P(sick | +) = {{post|3}}. A second independent test raises it to {{post2|3}}."
    },
    {
     "tekst": "<b>A positive result is reliable:</b> P(sick | +) = {{post|3}}. The disease is fairly common or the test gives almost no false alarms."
    }
   ],
   "akapity": [
    "<b>Count it on people.</b> Take 1000 people. {{chorzy}} are sick, and the test catches {{tp}} of them. {{zdrowi}} are healthy, and {{fpn}} get a false alarm. In total {{pos}} people have a “+”. The sick are {{tp}} of {{pos}}, i.e. {{post|4}}.",
    "<b>The same with a formula.</b> P(+) = sensitivity · P(sick) + false alarms · P(healthy) = {{plus|4}}. Then P(sick | +) = sensitivity · P(sick) / P(+) = {{post|4}}. Bayes “flips” the condition: from P(+ | sick) it makes P(sick | +).",
    "<b>Prior and posterior.</b> Before the test the chance of disease is {{prior}}% (prior). After a positive result — {{post_proc|1}}% (posterior), i.e. {{krotnosc|1}} times more. A second positive test already starts from {{post_proc|1}}% and ends at {{post2_proc|1}}%.",
    "<b>A negative result</b> works the other way: P(sick | −) = {{neg|4}}. For a rare disease and a good test a negative result almost rules it out. A positive one is then rather a reason for another examination."
   ]
  },
  "biblioteka": {
   "intro": "Bayes on NumPy vectors — the naive Bayes classifier computes it the same way (prior × likelihood, then division by the sum):",
   "kod": "import numpy as np\n\nprior = np.array([{{p|py}}, 1 - {{p|py}}])  # [sick, healthy]  #@prior\nlikelihood = np.array([{{s|py}}, {{f|py}}])  # P(+ | sick), P(+ | healthy)  #@czul fp\nnumerator = prior * likelihood  #@licznik\nposterior = numerator / numerator.sum()  #@post plus\nprint(f\"P(sick | +) = {posterior[0]:.4f}\")  #@post\n#> P(sick | +) = {{np_post|4}}\nnumerator2 = posterior * likelihood  #@licznik\nposterior2 = numerator2 / numerator2.sum()  #@post2\nprint(f\"after the second test: {posterior2[0]:.4f}\")  #@post2\n#> after the second test: {{np_post2|4}}",
   "opis": "The sum <code>numerator.sum()</code> is P(+) — dividing by it makes the posterior add up to 1. Second test: yesterday's posterior becomes today's prior. This is how <code>GaussianNB</code> and <code>MultinomialNB</code> work in sklearn: <code>priors=</code> is the prior, and the features give the likelihood."
  },
  "wzor": {
   "intro": "First the chance of a positive result (all roads to “+”), then the share of sick people in that group:",
   "tex": [
    "\\cz{plus}{P(+)} = \\cz{czul}{P(+\\mid S)}\\cdot\\cz{prior}{P(S)} + \\cz{fp}{P(+\\mid H)}\\cdot P(H) = {{s|py}} \\cdot {{p|py}} + {{f|py}} \\cdot (1 - {{p|py}}) = {{plus|4}}",
    "\\cz{post}{P(S\\mid +)} = \\frac{ \\cz{licznik}{P(+\\mid S)\\, P(S)} }{ P(+) } = {{post|4}}"
   ],
   "legenda": [
    [
     null,
     "P(S)",
     "prior: share of sick people (S) before the test"
    ],
    [
     null,
     "P(+\\mid S)",
     "sensitivity: sick people the test catches"
    ],
    [
     null,
     "P(+\\mid H)",
     "false alarms among the healthy (H)"
    ],
    [
     null,
     "P(+\\mid S)P(S)",
     "sick people with a positive result (red squares)"
    ],
    [
     null,
     null,
     "everyone with a positive result"
    ],
    [
     null,
     "P(S\\mid +)",
     "posterior: sick people among the “+”"
    ],
    [
     null,
     "P(S\\mid ++)",
     "after the second positive test"
    ]
   ],
   "python": "p_sick = {{p|py}}  #@prior\nsensitivity = {{s|py}}  #@czul\nfalse_alarm = {{f|py}}  #@fp\np_plus = sensitivity * p_sick + false_alarm * (1 - p_sick)  #@plus\nafter_test = sensitivity * p_sick / p_plus  #@post\nprint(f\"P(+) = {p_plus:.4f}, P(sick | +) = {after_test:.4f}\")  #@plus post\n#> P(+) = {{plus|4}}, P(sick | +) = {{post|4}}\np_plus2 = sensitivity * after_test + false_alarm * (1 - after_test)\nafter_two = sensitivity * after_test / p_plus2  #@post2\nprint(f\"after the second test: {after_two:.4f}\")  #@post2\n#> after the second test: {{post2|4}}",
   "po": "The denominator holds all roads to “+”: sick people caught by the test and healthy people with a false alarm. When the disease is rare, the second term wins — even with a good test."
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>P(S | +) &lt; 0.5:</b> most “+” are false alarms. This happens in screening and in detecting rare events. A positive result = a reason for a second examination, not a diagnosis."
    },
    {
     "html": "<b>0.5–0.9:</b> the result means something, but for a costly decision confirm it with a second independent test."
    },
    {
     "html": "<b>≥ 0.9:</b> a positive result is reliable — the disease is common or there are almost no false alarms."
    }
   ],
   "praktyka": "<b>In DA/ML practice:</b> the same effect appears when classifying a rare class (fraud, failures, defects). A model with good sensitivity and few false alarms can have low precision, because the class is rare. Precision is exactly P(class | “+”). That is why with imbalanced data you look at precision and recall, not at accuracy. Naive Bayes (<code>GaussianNB</code>, <code>MultinomialNB</code>) uses this formula to compute the chance of each class."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Keep sensitivity at 90% and false alarms at 5%. At what SMALLEST disease frequency does P(sick | +) exceed 0.5?",
    "stan": "P(sick) = {{prior}}% · P(sick | +) = {{post|4}}",
    "ok": "At 5.5%: 0.512. At 5% it is still 0.486 — only then do sick people with a “+” outnumber the false alarms.",
    "podpowiedz": "Move “how many are sick” to the right and watch P(sick | +)."
   },
   {
    "tresc": "<b>B.</b> Frequency 1% and sensitivity 90%. Lower the false alarms so that at least half of the people with a “+” are really sick.",
    "stan": "false alarms {{fp}}% · P(sick | +) = {{post|4}}",
    "ok": "Only 0.5% false alarms gives 0.645. At 1% it is 0.476. With a rare disease every fraction of a percent counts.",
    "podpowiedz": "How many of the 990 healthy people can get a “+” so that there are fewer of them than the 9 caught sick people?"
   },
   {
    "tresc": "<b>C.</b> Out of 1000 people (1% sick, sensitivity 90%, false alarms 5%): how many people get a positive result?",
    "wyjasnienie": "Sick with a “+”: 10 · 0.9 = 9. Healthy with a “+”: 990 · 0.05 = 49.5. Together 58.5, i.e. P(+) = 0.0585.",
    "podpowiedz": "Add the sick people caught by the test and the healthy people with a false alarm."
   }
  ]
 },
 "metoda-34-ab-testing-i-przedzialy-ufnosci-3": {
  "zajawka": "A/B test 10% vs 12%: α = false alarm, β = a miss, power = 1 − β; how many people per group for 80% power",
  "lead": "Page A sells to 10% of visitors. The new version B is supposed to sell to 12%. You run an A/B test on 1000 people in each group. The test can be wrong in two ways: announce a difference that does not exist, or miss a real one. The power of the test is the chance that it notices a real difference.",
  "przewidz": {
   "pytanie": "B really sells to 12% instead of 10%. 1000 people per group, α = 0.05. What is the chance that the test detects the difference?",
   "opcje": [
    "about 95%",
    "about 30%",
    "about 80%"
   ],
   "wyjasnienie": "Power = {{moc|3}}, so about {{moc_proc|0}}%. In {{przegapi10}} tests out of 10 the difference goes unnoticed, although it exists. To get 80%, you need about {{n80}} people in each group."
  },
  "obraz_tytul": "change n, the difference and α; drag the green dot",
  "obraz_opis": "Two bell curves of the test result: grey when there is no difference, and green when there is one; the areas of the type I error, the type II error and the power are marked; below, the power curve depending on the number of people per group",
  "podpis": "<b>Grey bell</b> = how the result z comes out when there is NO difference. <b class=\"k-zielony\">Green</b> = when there IS a difference. Beyond the <b class=\"k-czerwony\">red lines</b> the test shouts “there is a difference”. <b class=\"k-czerwony\">Red area</b> = α (false alarm), <b class=\"k-pomaranczowy\">orange</b> = β (a miss), <b class=\"k-zielony\">green</b> = power. Below: how power grows with n.",
  "kontrolki": [
   {
    "etykieta": "people per group n"
   },
   {
    "etykieta": "conversion of B (A = 10%)"
   },
   {
    "opcje": [
     [
      "0.01"
     ],
     [
      "0.05"
     ],
     [
      "0.10"
     ]
    ]
   }
  ],
  "liczby": [
   {
    "et": "power = 1 − β",
    "pod": "chance of detecting a difference of {{roz_pp|1}} p.p."
   },
   {
    "et": "β (a miss)",
    "pod": "α (false alarm) = {{alfa|2}}"
   },
   {
    "et": "effect h"
   },
   {
    "et": "n for 80% power",
    "pod": "people in EACH group"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>Sample too small:</b> power {{moc|2}}. The test will miss the difference more often than detect it. “No significant difference” would only mean “too little data” here."
    },
    {
     "tekst": "<b>Power {{moc|2}} — below the usual target of 0.8.</b> For 80% power you need about {{n80}} people per group, and there are {{n}}."
    },
    {
     "tekst": "<b>Power {{moc|2}} ≥ 0.8:</b> if the difference of {{roz_pp|1}} p.p. really exists, the test will detect it in about {{moc_proc|0}} cases out of 100."
    }
   ],
   "akapity": [
    "<b>Two errors.</b> Type I error: there is no difference, but the test “sees” one (red area, chance α = {{alfa|2}}). Type II error: there is a difference, but the test does not see it (orange area, β = {{beta|3}}). Power = 1 − β = {{moc|3}}.",
    "<b>Where does the green bell come from?</b> The difference of proportions is measured by the effect h = 2·arcsin√p₂ − 2·arcsin√p₁ = {{h|4}}. With n people per group the green bell stands at δ = h·√(n/2) = {{delta|2}}. More people move it further away from the grey one.",
    "<b>The threshold.</b> A two-sided test shouts “there is a difference” when |z| &gt; {{zk|2}}. A stricter α moves the thresholds outwards: fewer false alarms, but more misses.",
    "<b>How many people?</b> For 80% power you need about {{n80}} people in each group. A difference half as large needs roughly four times as many people, because n grows with the square of 1/h."
   ]
  },
  "biblioteka": {
   "intro": "In statsmodels: <code>proportion_effectsize</code> (the effect h for proportions) and <code>NormalIndPower</code> (power and the required n):",
   "kod": "import math\nfrom statsmodels.stats.power import NormalIndPower\nfrom statsmodels.stats.proportion import proportion_effectsize\n\nh = proportion_effectsize({{p2|py}}, 0.10)  #@h\nanalysis = NormalIndPower()\npower = analysis.power(effect_size=h, nobs1={{n}}, alpha={{alfa_txt}})  #@moc\nprint(f\"h = {h:.4f}, power = {power:.4f}\")  #@h moc\n#> h = {{h|4}}, power = {{moc|4}}\nn_80 = analysis.solve_power(effect_size=h, power=0.8, alpha={{alfa_txt}})  #@n80\nprint(f\"for 80% power: {math.ceil(n_80)} people per group\")  #@n80\n#> for 80% power: {{n80}} people per group",
   "opis": "The method <code>solve_power</code> computes the parameter you leave empty: n, power, α or the effect. For means (t-test) there is <code>TTestIndPower</code> with Cohen's d effect. By default the test is two-sided (<code>alternative=\"two-sided\"</code>)."
  },
  "wzor": {
   "intro": "The effect h, the shift of the green bell δ and the area beyond the thresholds:",
   "legenda": [
    [
     null,
     null,
     "grey bell: there is no difference"
    ],
    [
     null,
     null,
     "type I error: false alarm (red area)"
    ],
    [
     null,
     null,
     "type II error: a miss (orange area)"
    ],
    [
     null,
     null,
     "power: chance of detection (green area)"
    ],
    [
     null,
     null,
     "the test threshold (red lines)"
    ],
    [
     null,
     null,
     "effect: difference of proportions on the arcsin scale"
    ],
    [
     null,
     null,
     "where the green bell stands"
    ],
    [
     null,
     null,
     "people in each group"
    ],
    [
     null,
     null,
     "n needed for 80% power"
    ]
   ],
   "python": "from math import asin, sqrt, ceil\nfrom statistics import NormalDist\n\nbell = NormalDist()  # the bell N(0, 1)\nn, alpha = {{n}}, {{alfa_txt}}  #@n alfa\nh = 2 * asin(sqrt({{p2|py}})) - 2 * asin(sqrt(0.10))  #@h\nz_crit = bell.inv_cdf(1 - alpha / 2)  #@zk\ndelta = h * sqrt(n / 2)  #@delta\npower = bell.cdf(delta - z_crit) + bell.cdf(-delta - z_crit)  #@moc\nn_80 = 2 * ((z_crit + bell.inv_cdf(0.8)) / h) ** 2  #@n80\nprint(f\"threshold {z_crit:.4f}, delta {delta:.4f}, power {power:.4f}\")  #@zk delta moc\n#> threshold {{zk|4}}, delta {{delta|4}}, power {{moc|4}}\nprint(f\"for 80% power: {ceil(n_80)} people per group\")  #@n80\n#> for 80% power: {{n80_wz}} people per group",
   "po": "The second term of power (a result far on the wrong side) is usually tiny. The formula for n<sub>80%</sub> ignores it, while <code>solve_power</code> searches for n numerically including it. That is why the two results sometimes differ by 1–3 people, most often at α = 0.10 and a small difference."
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>Power &lt; 0.5:</b> a “blind” test. A non-significant result proves nothing. Collect more data or test a bigger change."
    },
    {
     "html": "<b>0.5–0.8:</b> a sizeable chance of a miss. Compute n for 80% BEFORE starting the test and do not stop the test early."
    },
    {
     "html": "<b>≥ 0.8:</b> the usual standard. When a mistake is expensive, aim for 0.9 — that costs about 1/3 more data."
    }
   ],
   "praktyka": "<b>In DA practice:</b> power analysis is done BEFORE an A/B test: you set the smallest difference that matters for the business, α and the power, and <code>solve_power</code> tells you how many people to collect. Peeking at the results and stopping the test “when it turns significant” breaks α. With many tests at once (many metrics, many versions) false alarms add up — hence the Bonferroni and Holm corrections."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> With 10% vs 12% and α = 0.05 find the SMALLEST n (in steps of 100) for which the power is at least 0.8.",
    "stan": "n = {{n}} · power {{moc|3}}",
    "ok": "n = 3900: power 0.807. At 3800 it is 0.796. Almost 4 times more than the 1000 people at the start.",
    "podpowiedz": "Move n or the green dot to the right and watch the power."
   },
   {
    "tresc": "<b>B.</b> Keep n = 1000 and α = 0.05. What SMALLEST conversion of B will the test detect with power of at least 0.8?",
    "stan": "B = {{p2_proc|1}}% · power {{moc|3}}",
    "ok": "14.5%: power 0.869. At 14% it is 0.789. With 1000 people you reliably detect only a difference of about 4.5 p.p.",
    "podpowiedz": "Increase the conversion of B from 12%."
   },
   {
    "tresc": "<b>C.</b> You run 20 tests with α = 0.05, and none of them has a real difference. How many false alarms come out on average?",
    "wyjasnienie": "20 · 0.05 = 1. On average one test will “detect” a difference that does not exist — that is a type I error.",
    "podpowiedz": "Each test has a chance α of a false alarm."
   }
  ]
 },
 "metoda-ml-regresja-poglebienie-4": {
  "zajawka": "rooms go hand in hand with floor area: VIF = 1 / (1 − R²) grows, and the regression weights jump when one flat drops out of the data",
  "lead": "You want to know how much floor area adds to a flat's price, and how much the number of rooms adds. The catch: big flats have more rooms. Both features say almost the same thing, so the model cannot tell which one deserves the credit. VIF measures how much a feature repeats the others.",
  "przewidz": {
   "pytanie": "Rooms grow together with floor area. We remove one flat from the data and fit the regression again. What happens to the weight of rooms?",
   "opcje": [
    "almost nothing",
    "it can change a lot",
    "it drops to exactly zero"
   ],
   "wyjasnienie": "The VIF of rooms is {{vif1|1}}. Depending on which flat drops out, the weight of rooms jumps from {{lo1|1}} to {{hi1|1}} thousand per room. Distance from the centre has a VIF of {{vif2|1}}, and its weight barely moves."
  },
  "obraz_tytul": "drag the room dots; watch the VIF and the weights",
  "obraz_opis": "On the left, floor area and number of rooms of 8 flats with a line fitted to the dots. Next to it, VIF bars of the three features with thresholds 5 and 10. At the bottom, the weights of a price regression fitted 8 times, each time without one flat",
  "podpis": "<b class=\"k-niebieski\">Blue dot</b> = one flat; drag it to change the number of rooms. The dashed line shows how well floor area guesses the rooms. Bars: <b class=\"k-zielony\">VIF below 5</b>, <b class=\"k-zloty-ciemny\">5–10</b>, <b class=\"k-czerwony\">above 10</b>. At the bottom, dots = weights from 8 versions of the data (without one flat), black tick = weight from all flats.",
  "kontrolki": [
   {
    "etykieta": "rooms unrelated to floor area"
   },
   {
    "etykieta": "rooms almost like floor area"
   },
   {
    "etykieta": "↺ back to the start"
   }
  ],
  "liczby": [
   {
    "et": "VIF of rooms",
    "pod": "R² of rooms from the other features = {{r2_1|3}}"
   },
   {
    "et": "VIF of area · distance",
    "pod": "largest: {{nazwa_max}}"
   },
   {
    "et": "weight of rooms without one flat",
    "pod": "from all flats: {{w1|1}} thousand per room"
   },
   {
    "et": "weight of distance without one flat",
    "pod": "from all flats: {{w2|1}} thousand per km"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>Strong collinearity: the largest VIF belongs to {{nazwa_max}} ({{vmax|1}}).</b> The other features guess rooms in {{r2_proc1|0}}%. The regression weights are shaky: the weight of rooms jumps from {{lo1|1}} to {{hi1|1}} when one flat drops out."
    },
    {
     "tekst": "<b>Careful: the largest VIF belongs to {{nazwa_max}} ({{vmax|1}}).</b> This is not an alarm yet, but the features clearly repeat each other. The weight of rooms varies from {{lo1|1}} to {{hi1|1}}."
    },
    {
     "tekst": "<b>Each feature says something different: the largest VIF is {{vmax|1}}.</b> The weights are stable. Without one flat, the weight of distance stays between {{lo2|1}} and {{hi2|1}}."
    }
   ],
   "akapity": [
    "<b>Meaning.</b> VIF asks: how well can I guess this feature from the OTHER features? For rooms R² = {{r2_1|3}}, so {{r2_proc1|0}}% of the differences in rooms come from floor area and distance. Only {{nowe_proc1|0}}% is new information.",
    "<b>The number.</b> VIF = 1 / (1 − R²) = 1 / {{nowe_proc1|0}}% = {{vif1|2}}. VIF 1 means “an independent feature”. VIF 10 means that 90% of the feature repeats the others.",
    "<b>What it breaks.</b> VIF tells you how many times the variance of a weight grows. So the spread of the weight grows about √VIF times, here about {{pierw1|1}} times. That is why the weight of rooms varies from {{lo1|1}} to {{hi1|1}} thousand, although the data changed by just one flat.",
    "<b>What collinearity does not break.</b> Price predictions stay good. The model hits the prices; it just cannot split the credit between twin features. The trouble starts when you want to READ the weights."
   ]
  },
  "biblioteka": {
   "intro": "VIF in statsmodels: <code>variance_inflation_factor</code> for each column (with a <code>const</code> column). Then 8 regressions, each time without one flat:",
   "kod": "import pandas as pd\nimport statsmodels.api as sm\nfrom statsmodels.stats.outliers_influence import variance_inflation_factor\nfrom sklearn.linear_model import LinearRegression\n\nX = pd.DataFrame({\n    \"area\": [32, 40, 45, 51, 58, 66, 74, 85],\n    \"rooms\": {{p_txt}},  #@p\n    \"distance\": [6, 2, 9, 4, 7, 3, 8, 5],\n})\nprice = pd.Series([310, 420, 350, 440, 450, 560, 500, 640])\nX_const = sm.add_constant(X)  # VIF is computed with a const column\nfor i, feature in enumerate(X.columns, start=1):\n    vif = variance_inflation_factor(X_const.values, i)  #@vif\n    print(f\"{feature}: VIF = {vif:.2f}\")  #@vif\n#> area: VIF = {{vif0|2}}\n#> rooms: VIF = {{vif1|2}}\n#> distance: VIF = {{vif2|2}}\nweights = []\nfor k in X.index:  # 8 times: data without flat number k\n    model = LinearRegression().fit(X.drop(index=k), price.drop(index=k))\n    weights.append(model.coef_)  #@waga\nweights = pd.DataFrame(weights, columns=X.columns)\nfor feature in X.columns:\n    lowest, highest = weights[feature].min(), weights[feature].max()\n    print(f\"{feature}: weight from {lowest:.1f} to {highest:.1f}\")  #@waga\n#> area: weight from {{lo0|1}} to {{hi0|1}}\n#> rooms: weight from {{lo1|1}} to {{hi1|1}}\n#> distance: weight from {{lo2|1}} to {{hi2|1}}",
   "opis": "The <code>const</code> column is the intercept, not a feature — we skip its VIF (hence <code>start=1</code>). Typical thresholds: VIF &gt; 5 — careful, VIF &gt; 10 — serious collinearity. What to do: drop one of the twin features, merge them into one (e.g. area per room), or use <code>Ridge</code>, which shares the weight between similar features."
  },
  "wzor": {
   "intro": "For each feature j you run a separate regression: feature j from the other features. You put its R² into the formula:",
   "tex": [
    null,
    "\\cz{vif}{\\mathrm{VIF}_{\\text{rooms}}} = \\frac{1}{1 - {{r2_1|3}}} = {{vif1|2}}"
   ],
   "legenda": [
    [
     null,
     null,
     "number of rooms of flat i (blue dot)"
    ],
    [
     null,
     null,
     "how well the other features guess feature j (dashed line)"
    ],
    [
     null,
     null,
     "how many times the variance of feature j's weight grows (bars)"
    ],
    [
     null,
     null,
     "weight of the feature in the price regression (dots at the bottom)"
    ]
   ],
   "python": "area = [32, 40, 45, 51, 58, 66, 74, 85]\nrooms = {{p_txt}}  #@p\ndistance = [6, 2, 9, 4, 7, 3, 8, 5]\n\n\ndef centre(column):\n    mean = sum(column) / len(column)\n    return [v - mean for v in column]\n\n\ndef dot(a, b):\n    return sum(x * y for x, y in zip(a, b))\n\n\ndef vif(target, other1, other2):\n    t, a, b = centre(target), centre(other1), centre(other2)\n    aa, bb, ab = dot(a, a), dot(b, b), dot(a, b)\n    determinant = aa * bb - ab * ab\n    weight1 = (dot(a, t) * bb - dot(b, t) * ab) / determinant\n    weight2 = (dot(b, t) * aa - dot(a, t) * ab) / determinant\n    misses = [ti - weight1 * ai - weight2 * bi for ti, ai, bi in zip(t, a, b)]\n    r2 = 1 - dot(misses, misses) / dot(t, t)  #@r2\n    return 1 / (1 - r2)  #@vif\n\n\nprint(f\"area: {vif(area, rooms, distance):.2f}\")  #@vif\nprint(f\"rooms: {vif(rooms, area, distance):.2f}\")  #@vif\nprint(f\"distance: {vif(distance, area, rooms):.2f}\")  #@vif\n#> area: {{vif0|2}}\n#> rooms: {{vif1|2}}\n#> distance: {{vif2|2}}",
   "po": "The <code>vif</code> function is an ordinary regression with two features: weight1 and weight2 are the weights, misses are the residuals. With two features in the model R² = r², so VIF = 1 / (1 − r²). Statsmodels does the same for any number of columns."
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>VIF below 5:</b> each feature brings something of its own. You can read and compare the weights."
    },
    {
     "html": "<b>VIF 5–10:</b> the features clearly repeat each other. Read the weights with care and check their confidence intervals."
    },
    {
     "html": "<b>VIF above 10:</b> the weights jump and can even have the wrong sign. Drop or merge the twin features, or use Ridge."
    }
   ],
   "praktyka": "<b>In DA/ML practice:</b> you check VIF before reading regression weights (<code>statsmodels</code> OLS, “what drives the price” reports). For prediction alone, collinearity does little harm. <code>df.corr()</code> gives a quick look at pairs, but VIF also catches a feature built from several others at once. <a class=\"analiza-xlink\" data-id=\"metoda-ml-regularyzacja-1\">Ridge</a> helps, and <a class=\"analiza-xlink\" data-id=\"metoda-ml-regularyzacja-2\">Lasso</a> usually keeps one of two twin features."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Change the number of rooms in at most 3 flats (without the buttons) so that the VIF of rooms drops below 2.",
    "stan": "flats changed {{zmienione}} · VIF of rooms {{vif1|2}}",
    "ok": "Rooms no longer move in step with floor area. See how the spread of the weights at the bottom got narrower.",
    "podpowiedz": "Give a small flat many rooms and a big flat few."
   },
   {
    "tresc": "<b>B.</b> Push the VIF of floor area above 30. How wide is the spread of the weight of rooms now?",
    "stan": "VIF of area {{vif0|1}} · weight of rooms from {{lo1|1}} to {{hi1|1}}",
    "ok": "With such a VIF, the weight of rooms can even have the wrong sign — you cannot read it.",
    "podpowiedz": "Set the rooms so that they grow evenly with floor area: 1, 1, 2, 2, 3, 3, 4, 4."
   },
   {
    "tresc": "<b>C.</b> You guess the feature “rooms” from the other features with R² = 0.8. What is its VIF?",
    "wyjasnienie": "VIF = 1 / (1 − 0.8) = 1 / 0.2 = 5. Only 20% of this feature is new information."
   }
  ]
 },
 "metoda-ml-regularyzacja-2": {
  "zajawka": "an ice-cream stand: Lasso (penalty α·Σ|w|) sets weak weights to zero one by one, Ridge (α·Σw²) only shrinks them",
  "lead": "An ice-cream stand records the temperature, hours of sun and wind for 8 days. Which of them really affect sales? Lasso answers on its own: it sets the weights of unneeded features to exactly 0. Ridge squeezes the weights too, but it zeroes none of them.",
  "przewidz": {
   "pytanie": "You increase alpha in Lasso. Which weight is the first to drop to exactly zero?",
   "opcje": [
    "temperature — it has the biggest weight",
    "wind — it adds almost nothing",
    "all at once"
   ],
   "wyjasnienie": "At alpha = 1 wind already has weight 0, while temperature {{w0|2}} and sun {{w1|2}} remain. Wind drops out at alpha ≈ 0.63, sun at ≈ 4.58, temperature only at ≈ 11.87. The feature that helps least disappears first."
  },
  "obraz_tytul": "move alpha (the slider or the gold line)",
  "obraz_opis": "The Lasso and Ridge weight paths for growing alpha (log axis), with marks where Lasso sets a weight to zero. Next to it, bars of the current Lasso and Ridge weights for three features",
  "podpis": "Solid lines = <b>Lasso (L1)</b> weights, dashed = <b>Ridge (L2)</b> with the same penalty scale. A circle on zero = the place where Lasso switches a feature off. <b class=\"k-zloty-ciemny\">Gold line</b> = your alpha; you can drag it. On the right (below on a phone) the current weights: solid bars Lasso, light bars Ridge.",
  "kontrolki": [
   {
    "etykieta": "alpha (penalty strength)"
   },
   {
    "etykieta": "show Ridge (L2) for comparison"
   },
   {
    "etykieta": "↺ back to the start"
   }
  ],
  "liczby": [
   {
    "et": "Lasso weights",
    "pod": "temperature · sun · wind; zeros: {{zera}} of 3"
   },
   {
    "et": "Ridge weights",
    "pod": "Ridge(alpha = {{ridge_alpha|2}}); zeros: {{zera_r}}"
   },
   {
    "et": "Lasso loss",
    "pod": "error {{blad|3}} + penalty {{kara|3}}"
   },
   {
    "et": "Lasso R²"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>The penalty has not switched anything off yet.</b> All three weights are alive, even wind ({{w2|2}}). With such a small alpha, Lasso is almost an ordinary regression."
    },
    {
     "tekst": "<b>Lasso threw out wind — its weight is exactly 0.</b> Temperature ({{w0|2}}) and sun ({{w1|2}}) remain, and R² is still {{r2|3}}. Ridge with the same penalty keeps wind at {{wr2|2}}."
    },
    {
     "tekst": "<b>One feature is left: {{zostaly}}.</b> The model is very simple, but R² fell to {{r2|3}}. Sun helped too, just less than temperature."
    },
    {
     "tekst": "<b>All weights = 0.</b> The penalty is so large that the model predicts just the mean sales (R² = 0). This is underfitting."
    }
   ],
   "akapity": [
    "<b>Meaning.</b> Lasso looks for the weights with the smallest loss = error + α · (|w₁| + |w₂| + |w₃|). Every non-zero weight costs something. If a feature improves the error by less than it costs, Lasso sets its weight to 0.",
    "<b>Why exactly 0.</b> The penalty |w| is just as steep right at zero as far from it. A weak feature cannot “pay” even for a tiny weight. The penalty w² is almost flat near zero, so Ridge keeps a small weight instead of zero.",
    "<b>What you see.</b> Now alpha = {{alpha}}: Lasso gives {{w0|2}}, {{w1|2}} and {{w2|2}} (zeros: {{zera}}). Ridge gives {{wr0|2}}, {{wr1|2}} and {{wr2|2}}. On the path, the Lasso lines reach zero and stay there, while the Ridge lines only get closer to it.",
    "<b>Note.</b> The features are standardised, because the penalty depends on the scale. A weight of 0 means “not worth it at this penalty”, not “has no effect”. Out of two similar features, Lasso often keeps one, almost at random."
   ]
  },
  "biblioteka": {
   "intro": "In scikit-learn: <code>StandardScaler</code>, then <code>Lasso</code>. Ridge gets alpha × 2n, so that its penalty has the same scale as in Lasso:",
   "kod": "import numpy as np\nfrom sklearn.linear_model import Lasso, Ridge\nfrom sklearn.preprocessing import StandardScaler\n\ntemperature = [18, 22, 25, 20, 28, 30, 24, 27]\nsun = [6, 5, 9, 4, 8, 11, 10, 7]\nwind = [12, 8, 15, 10, 9, 14, 11, 7]\nice_creams = np.array([53, 64, 73, 54, 81, 89, 75, 79])\nfeatures = np.column_stack([temperature, sun, wind])\nX = StandardScaler().fit_transform(features)\nalpha = {{alpha|py}}  #@alpha\nlasso = Lasso(alpha=alpha, tol=1e-10, max_iter=100_000).fit(X, ice_creams)  #@w\nprint(\"Lasso:\", \", \".join(f\"{w:.2f}\" for w in lasso.coef_))  #@w\n#> Lasso: {{w0|2}}, {{w1|2}}, {{w2|2}}\nprint(\"weights equal to 0:\", (lasso.coef_ == 0).sum())  #@kara\n#> weights equal to 0: {{zera}}\nridge = Ridge(alpha=2 * len(ice_creams) * alpha).fit(X, ice_creams)  #@l2\nprint(\"Ridge:\", \", \".join(f\"{w:.2f}\" for w in ridge.coef_))  #@l2\n#> Ridge: {{wr0|2}}, {{wr1|2}}, {{wr2|2}}\nerror = ((ice_creams - lasso.predict(X)) ** 2).mean() / 2  #@mse\npenalty = alpha * np.abs(lasso.coef_).sum()  #@kara\nloss = error + penalty\nprint(f\"error {error:.3f} + penalty {penalty:.3f} = loss {loss:.3f}\")\n#> error {{blad|3}} + penalty {{kara|3}} = loss {{strata|3}}",
   "opis": "<code>tol=1e-10</code> and a large <code>max_iter</code> make it compute more precisely than the default, so that the result matches to the hundredths. With default settings and difficult data, Lasso raises a <code>ConvergenceWarning</code> — then increase <code>max_iter</code>. <code>LassoCV</code> picks alpha, and <code>ElasticNet</code> gives a mix of L1 and L2."
  },
  "wzor": {
   "intro": "The Lasso loss in scikit-learn. The error is half of the mean squared miss, the penalty is the sum of the absolute values of the weights:",
   "tex": [
    "\\text{loss} = \\cz{mse}{\\frac{1}{2n}\\sum_i (y_i - \\hat{y}_i)^2} + \\cz{alpha}{\\alpha}\\cdot\\cz{kara}{\\sum_j |w_j|} = {{blad|3}} + {{alpha}}\\cdot {{suma_abs|3}} = {{strata|3}}",
    "\\cz{w}{w_j} = \\operatorname{sign}(\\rho_j)\\cdot\\max\\left(|\\rho_j| - \\cz{alpha}{\\alpha},\\ 0\\right)"
   ],
   "legenda": [
    [
     null,
     null,
     "error: how much the model misses the sales"
    ],
    [
     null,
     null,
     "penalty strength — the slider and the gold line"
    ],
    [
     null,
     null,
     "sum of the weights without sign; circles = places where a weight drops to 0"
    ],
    [
     null,
     null,
     "weight of feature j (solid lines and solid bars)"
    ],
    [
     null,
     null,
     "Ridge penalty (dashed lines, light bars)"
    ]
   ],
   "python": "temperature = [18, 22, 25, 20, 28, 30, 24, 27]\nsun = [6, 5, 9, 4, 8, 11, 10, 7]\nwind = [12, 8, 15, 10, 9, 14, 11, 7]\nice_creams = [53, 64, 73, 54, 81, 89, 75, 79]\nalpha = {{alpha|py}}  #@alpha\nn = len(ice_creams)\n\n\ndef standardise(column):\n    mean = sum(column) / n\n    std = (sum((v - mean) ** 2 for v in column) / n) ** 0.5\n    return [(v - mean) / std for v in column]\n\n\nX = [standardise(k) for k in (temperature, sun, wind)]\nmean_y = sum(ice_creams) / n\nresiduals = [v - mean_y for v in ice_creams]  # with all weights at 0\nw = [0.0, 0.0, 0.0]\nfor sweep in range(1000):\n    for j in range(3):\n        x = X[j]\n        rho = sum(x[i] * (residuals[i] + w[j] * x[i]) for i in range(n)) / n\n        sign = 1 if rho > 0 else -1\n        new = max(abs(rho) - alpha, 0) * sign  #@w alpha\n        residuals = [residuals[i] - (new - w[j]) * x[i] for i in range(n)]\n        w[j] = new\nprint(\"weights:\", \", \".join(f\"{v:.2f}\" for v in w))  #@w\n#> weights: {{w0|2}}, {{w1|2}}, {{w2|2}}",
   "po": "This is coordinate descent, as in scikit-learn: you improve one weight at a time and hold the rest. ρ is “how much feature j wants to add”. When |ρ| ≤ α, the weight becomes exactly 0 (soft thresholding). In Ridge the same step divides ρ by (1 + 2α), so it only shrinks the weight."
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>Small alpha:</b> all features in the model, weak ones too. With many features there is a risk of overfitting."
    },
    {
     "html": "<b>Moderate alpha:</b> weak features switched off, R² still high — a simpler model, easy to explain."
    },
    {
     "html": "<b>Large alpha:</b> one feature is left. The model is simple, but it loses part of the information."
    },
    {
     "html": "<b>Too large alpha:</b> all weights = 0, the model guesses the mean (underfitting)."
    }
   ],
   "praktyka": "<b>In DA/ML practice:</b> Lasso is regression and feature selection at once, e.g. with hundreds of columns. Always put <code>StandardScaler</code> first (in <code>make_pipeline</code>), choose alpha by validation (<code>LassoCV</code>), and draw the weight path with <code>lasso_path</code>. With groups of similar features, <code>ElasticNet</code> is often better. How the L2 penalty shrinks weights is shown in the live formula <a class=\"analiza-xlink\" data-id=\"metoda-ml-regularyzacja-1\">Ridge</a>."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Find the SMALLEST alpha on the slider at which Lasso sets exactly one weight to zero.",
    "stan": "alpha = {{alpha}} · zeros {{zera}} · R² {{r2|3}}",
    "ok": "At alpha = 0.5 wind still has a small weight, at alpha = 1 it is already 0. The boundary lies at alpha ≈ 0.63.",
    "podpowiedz": "Move alpha up and watch the number of zeros."
   },
   {
    "tresc": "<b>B.</b> Set alpha so that only temperature stays in the model. How many weights are zero in Ridge then?",
    "stan": "alpha = {{alpha}} · Lasso zeros {{zera}} · Ridge zeros {{zera_r}}",
    "ok": "Lasso keeps one feature, while Ridge with the same penalty zeroes none — it only squeezes them.",
    "podpowiedz": "Sun drops out at alpha ≈ 4.6, temperature at ≈ 11.9."
   },
   {
    "tresc": "<b>C.</b> The model's weights are w = [3, −2, 0] and alpha = 0.5. What is the Lasso penalty α · Σ|w|?",
    "wyjasnienie": "Σ|w| = 3 + 2 + 0 = 5, so the penalty = 0.5 · 5 = 2.5. A minus sign on a weight does not reduce the penalty.",
    "podpowiedz": "Absolute value: |−2| = 2."
   }
  ]
 },
 "metoda-pd-ewm": {
  "zajawka": "sales jump from 10 to 30: rolling(N) waits until old days drop out of the window, ewm(span=N) reacts at once — weights α(1 − α)ᵏ",
  "lead": "A lemonade stand: for 6 days it sells about 10 glasses, from day 7 about 30. A smoothed line should show the trend. The moving average (rolling) counts the last N days equally. The exponential average (EWMA) gives the most weight to today, so it notices the jump sooner.",
  "przewidz": {
   "pytanie": "The window is 5 days (rolling(5) and ewm(span=5)). Which line is the first to cross half of the jump, i.e. about 20?",
   "opcje": [
    "rolling — it fairly counts 5 days",
    "ewm — today weighs the most",
    "both on the same day"
   ],
   "wyjasnienie": "EWMA crosses the threshold {{op_e_txt}}, rolling only {{op_r_txt}}. In ewm(span=5) today weighs {{waga_dzis|0}}%, while in rolling(5) only 20%."
  },
  "obraz_tytul": "change the window N; drag the day dots",
  "obraz_opis": "At the top, sales over 12 days as dots and two smoothed lines: the moving average and the exponential average. The red line is the half-jump threshold. At the bottom, bars show how much each earlier day weighs in both averages",
  "podpis": "White dots = sales; drag them up or down. <b class=\"k-niebieski\">Blue line</b> = <code>rolling(N).mean()</code>, <b class=\"k-pomaranczowy\">orange</b> = <code>ewm(span=N).mean()</code>. Circle = the day on which a line crosses <b class=\"k-czerwony\">half of the jump</b>. At the bottom: how much each day weighs in the result for the last day.",
  "kontrolki": [
   {
    "etykieta": "window / span N"
   },
   {
    "etykieta": "one record day instead of a jump"
   },
   {
    "etykieta": "↺ back to the jump"
   }
  ],
  "liczby": [
   {
    "pod": "weight of today in EWMA: {{waga_dzis|0}}%"
   },
   {
    "et": "half-jump threshold",
    "pod": "on average {{przed|1}} before and {{po|1}} after the jump"
   },
   {
    "et": "rolling crosses the threshold",
    "pod": "day 9: {{r8|1}} (data: {{x8}})"
   },
   {
    "et": "ewm crosses the threshold",
    "pod": "day 9: {{e8|1}}"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>EWMA reacts faster.</b> It crosses half of the jump {{op_e_txt}}, and rolling({{N}}) {{op_r_txt}}. Rolling has to wait until the old, low days drop out of the window."
    },
    {
     "tekst": "<b>Neither line reaches half of the jump ({{prog|1}}).</b> The days after the jump are arranged so that both averages never reach the threshold. Look at the shape of the data."
    },
    {
     "tekst": "<b>Both lines cross the threshold on the same day</b> ({{op_e_txt}}). Here EWMA has no advantage. Change N or the data and compare again."
    },
    {
     "tekst": "<b>Rolling crosses the threshold {{op_r_txt}}, and EWMA {{op_e_txt}}.</b> With this data the window average is faster — it depends on the shape of the data."
    },
    {
     "tekst": "<b>No clear jump.</b> Look at the peak: rolling({{N}}) reaches {{max_r|1}}, and EWMA {{max_e|1}}, with data up to {{max_x}}. Rolling holds one record day for the whole window, EWMA fades it out gradually."
    }
   ],
   "akapity": [
    "<b>Meaning.</b> Both averages smooth jumpy data so that the trend is visible. <code>rolling(N)</code> takes the last N days, each with weight 1/N = {{wag_r|2}}. <code>ewm(span=N)</code> takes all days, but each older day weighs less.",
    "<b>EWMA weights.</b> alpha = 2 / (N + 1) = {{alpha|3}}. Today weighs about {{waga_dzis|0}}%, yesterday {{alpha|3}} · (1 − {{alpha|3}}) and so on — each next one times (1 − alpha). A day from a week ago weighs only {{waga_7|1}}%.",
    "<b>Delay.</b> After the jump, rolling has to “push” the old days out of the window, so it climbs in equal steps for N days. EWMA gives today a big weight at once. On the other hand, it never forgets completely — old days weigh less and less, but not zero.",
    "<b>Start of the series.</b> The first full average from rolling({{N}}) comes only on day {{N}}. Before that, pandas puts nan (here {{nan_n}} of them). <code>ewm</code>, on the other hand, starts on day one: the default <code>adjust=True</code> divides by the sum of the weights that already exist."
   ]
  },
  "biblioteka": {
   "intro": "In pandas each average is one line. <code>span=N</code> and <code>alpha=2/(N+1)</code> are the same setting:",
   "kod": "import pandas as pd\n\nsales = pd.Series({{x_txt}})  #@x\nrolling_mean = sales.rolling({{N}}).mean()  #@okno\newm_mean = sales.ewm(span={{N}}).mean()  #@waga\nprint(\"rolling:\", \", \".join(f\"{v:.1f}\" for v in rolling_mean))  #@okno\n#> rolling: {{r_txt}}\nprint(\"ewm:\", \", \".join(f\"{v:.1f}\" for v in ewm_mean))  #@waga\n#> ewm: {{e_txt}}\nalpha = 2 / ({{N}} + 1)  #@alpha\nother_way = sales.ewm(alpha=alpha).mean()\ndifference = (other_way - ewm_mean).abs().max()\nprint(f\"alpha = {alpha:.3f}, the same: {difference < 1e-9}\")\n#> alpha = {{alpha|3}}, the same: True\nprint(f\"day 9: rolling {rolling_mean[8]:.1f}, ewm {ewm_mean[8]:.1f}\")\n#> day 9: rolling {{r8|1}}, ewm {{e8|1}}",
   "opis": "Instead of <code>span</code> you can give <code>alpha</code> (the weight of today) or <code>halflife</code> (after how many days the weight halves). There is also <code>com</code> = (span − 1) / 2 = {{com|1}}. <code>rolling(N, min_periods=1)</code> also computes with an incomplete window, and <code>center=True</code> takes a window around the day (with the future — only for describing history, not for forecasts)."
  },
  "wzor": {
   "intro": "The moving average is a plain average over the window. EWMA is a weighted average: the weight of a day from k days ago is (1 − α)ᵏ:",
   "legenda": [
    [
     null,
     null,
     "sales on day t (white dots)"
    ],
    [
     null,
     null,
     "moving average: N days equally (blue)"
    ],
    [
     null,
     null,
     "exponential average (orange)"
    ],
    [
     null,
     null,
     "weight of the newest day; the larger N, the smaller it is"
    ],
    [
     null,
     "\\tfrac{1}{2}(\\text{before} + \\text{after})",
     "half-jump threshold (red line)"
    ]
   ],
   "python": "sales = {{x_txt}}  #@x\nwindow = {{N}}\nalpha = 2 / (window + 1)  #@alpha\nrolling_mean = []\nfor i in range(len(sales)):\n    if i + 1 < window:\n        rolling_mean.append(float(\"nan\"))  # window not full yet\n    else:\n        rolling_mean.append(sum(sales[i + 1 - window:i + 1]) / window)  #@okno\newm_mean = []\nnumerator = 0.0\ndenominator = 0.0\nfor x in sales:\n    numerator = x + (1 - alpha) * numerator  #@waga\n    denominator = 1 + (1 - alpha) * denominator  #@waga\n    ewm_mean.append(numerator / denominator)  #@waga\nprint(\"rolling:\", \", \".join(f\"{v:.1f}\" for v in rolling_mean))  #@okno\n#> rolling: {{r_txt}}\nprint(\"ewm:\", \", \".join(f\"{v:.1f}\" for v in ewm_mean))  #@waga\n#> ewm: {{e_txt}}",
   "po": "The numerator and denominator are the sums from the formula, computed step by step: every day you multiply the old weights by (1 − alpha) and add today with weight 1. With <code>adjust=False</code> pandas computes it more simply: ewm = alpha · x + (1 − alpha) · previous ewm."
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>Small N (2–3):</b> the line reacts fast, but keeps a lot of noise. Good when every change matters."
    },
    {
     "html": "<b>Medium N (4–6):</b> a sensible compromise between a fast reaction and a smooth line."
    },
    {
     "html": "<b>Large N (7+):</b> a smooth line, but late. After a jump, rolling climbs for the whole window, EWMA for a shorter time. With daily data, N = 7 (a week) also smooths out the weekend rhythm."
    }
   ],
   "praktyka": "<b>In DA/ML practice:</b> rolling for reports (“7-day average”), EWMA where a fast reaction matters: sales trends, stock prices, indicators over time. In ML both serve as features from the past (<code>shift(1).rolling(7).mean()</code> — shift first, so you do not peek at today's result). Volatility over time: <code>rolling(N).std()</code> and <code>ewm(span=N).std()</code>."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> On the data with the jump, find the SMALLEST window N at which EWMA crosses the threshold earlier than rolling.",
    "ok": "At N = 2 both lines cross the threshold on the day of the jump. At N = 3 rolling is a day late. At N = 4 it is a tie again, but from N = 5 EWMA always wins, and at N = 8 even by 2 days.",
    "podpowiedz": "Start at N = 2 and move to the right."
   },
   {
    "tresc": "<b>B.</b> Click “one record day” and set N = 5. How much higher is the EWMA peak than the rolling peak?",
    "stan": "rolling peak {{max_r|1}} · ewm peak {{max_e|1}}",
    "ok": "EWMA jumps higher (the record day weighs {{waga_dzis|0}}%), but falls quickly. Rolling holds the record at a lower level for 5 days and then drops suddenly.",
    "podpowiedz": "The button is next to the slider."
   },
   {
    "tresc": "<b>C.</b> What is alpha for <code>ewm(span=9)</code>? (3 decimal places)",
    "wyjasnienie": "alpha = 2 / (9 + 1) = 0.2. Today weighs 20%, yesterday 0.2 · 0.8 = 16%, the day before 12.8%…"
   }
  ]
 },
 "metoda-ml-kmeans-klaster-nie-jest-klasa-api-2": {
  "zajawka": "you rotate an axis through a cloud of 8 people: PC1 is the angle at which the projection carries the most variance and the reconstruction error is the smallest",
  "lead": "Height and arm span say almost the same thing: a tall person has long arms. Can two numbers be replaced by one? PCA looks for the axis along which the points are stretched the most. The projection onto this axis is a new feature, “overall size”.",
  "przewidz": {
   "pytanie": "At what angle does the first component (PC1) of this cloud of points lie?",
   "opcje": [
    "about 0° — horizontal, along height",
    "about 45° — diagonal",
    "about 90° — vertical, along arm span"
   ],
   "wyjasnienie": "PC1 lies at an angle of {{kat_pc1|1}}° and carries {{ratio1_proc|1}}% of the variance. Both features grow together and have a similar spread, so the longest direction of the cloud runs diagonally."
  },
  "obraz_tytul": "rotate the axis with the slider; drag the dots",
  "obraz_opis": "On the left, a cloud of 8 people (height and arm span) with a gold axis at the chosen angle, projections of the points onto the axis and the green dashed PC1 axis. On the right, a curve: how much variance the axis carries at each angle",
  "podpis": "<b class=\"k-niebieski\">Blue dot</b> = a person; you can drag it. <b class=\"k-zloty-ciemny\">Gold axis</b> = your direction, gold points = projections onto it. <b class=\"k-czerwony\">Red segments</b> = what the projection loses (reconstruction error). <b class=\"k-zielony\">Green dashed</b> = PC1. On the right: the share of variance for each angle; the peak falls on PC1.",
  "kontrolki": [
   {
    "etykieta": "axis angle"
   },
   {
    "etykieta": "show segments to the axis"
   },
   {
    "etykieta": "↺ back to the start"
   }
  ],
  "liczby": [
   {
    "et": "variance share of your axis",
    "pod": "angle {{kat}}°, projection variance {{war|1}} cm²"
   },
   {
    "et": "PC1: angle and share"
   },
   {
    "et": "reconstruction error",
    "pod": "at PC1: {{blad_pc1|2}} cm²"
   },
   {
    "et": "total variance",
    "pod": "height {{sxx|1}} + arm span {{syy|1}}"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>All dots lie on one straight line.</b> PC1 runs along it and carries 100% of the variance, and nothing is left for PC2. Your axis ({{kat}}°) carries {{udzial_proc|1}}%."
    },
    {
     "tekst": "<b>The axis hits PC1.</b> Your axis ({{kat}}°) almost coincides with PC1 ({{kat_pc1|1}}°). It carries {{udzial_proc|1}}% of the variance, and the red segments are the shortest: error {{blad|2}} cm²."
    },
    {
     "tekst": "<b>An axis perpendicular to PC1 — this is PC2.</b> It carries only {{udzial_proc|1}}% of the variance, and the reconstruction error is the largest: {{blad|2}} cm². This axis keeps only what PC1 does not catch."
    },
    {
     "tekst": "<b>Your axis ({{kat}}°) carries {{udzial_proc|1}}% of the variance.</b> PC1 at an angle of {{kat_pc1|1}}° carries {{ratio1_proc|1}}%. Reconstruction error: {{blad|2}} cm² instead of {{blad_pc1|2}} cm² — {{wiecej_razy|1}} times more."
    }
   ],
   "akapity": [
    "<b>Meaning.</b> A projection is the shadow of a dot on the axis: from two numbers (height, arm span) you make one — the position on the axis. PCA picks the axis so that the shadows are as stretched as possible, i.e. so that they carry as much variance as possible.",
    "<b>Explained variance.</b> In total the cloud has a variance of {{tot|1}} cm². The projection onto your axis keeps {{war|1}} cm², i.e. {{udzial_proc|1}}%. PC1 gives the most: {{ratio1_proc|1}}%. {{ratio2_proc|1}}% is left for PC2.",
    "<b>Two sides of the coin.</b> Each dot is a projection onto the axis plus a red segment. The more variance the projection carries, the shorter the segments. That is why PC1 is at the same time the longest direction of the cloud and the smallest reconstruction error.",
    "<b>Scale matters.</b> Here both features are in centimetres. If height were in millimetres, its variance would grow 100 times and PC1 would lie along height. That is why features in different units are standardised first."
   ]
  },
  "biblioteka": {
   "intro": "In scikit-learn: <code>PCA(n_components=1)</code>. You read the angle of PC1 from <code>components_</code>, and the error from <code>inverse_transform</code>:",
   "kod": "import numpy as np\nfrom sklearn.decomposition import PCA\n\nheight = {{wz_txt}}  #@x\narm_span = {{ra_txt}}  #@x\nX = np.column_stack([height, arm_span])\npca = PCA(n_components=1).fit(X)\nshare = pca.explained_variance_ratio_[0]  #@pc1\nprint(f\"PC1 variance share: {share:.3f}\")  #@pc1\n#> PC1 variance share: {{ratio1|3}}\ndirection = pca.components_[0]  #@pc1\nangle = np.degrees(np.arctan2(direction[1], direction[0])) % 180\nprint(f\"PC1 angle: {angle:.1f}°\")  #@pc1\n#> PC1 angle: {{kat_pc1|1}}°\nprojection = pca.transform(X)  # one column instead of two  #@rzut\nX_back = pca.inverse_transform(projection)  #@rzut\nerror = ((X - X_back) ** 2).sum(axis=1).mean()  #@blad\nprint(f\"reconstruction error: {error:.2f}\")  #@blad\n#> reconstruction error: {{blad_pc1|2}}",
   "opis": "The sign in <code>components_</code> is sometimes flipped (an axis pointing the other way is the same axis), so we take the angle modulo 180°. <code>PCA(n_components=0.95)</code> picks as many components as needed to keep 95% of the variance. Pass features in different units through <code>StandardScaler</code> first."
  },
  "wzor": {
   "intro": "The variance of the projection onto an axis at angle θ, and the angle of PC1 (for two features there is a direct formula):",
   "tex": [
    "\\cz{war}{\\mathrm{Var}(\\text{proj})} = \\frac{1}{n-1}\\sum_i \\big(\\cz{x}{\\Delta x_i}\\cos\\cz{kat}{\\theta} + \\cz{x}{\\Delta y_i}\\sin\\cz{kat}{\\theta}\\big)^2 = {{war|1}}, \\qquad \\text{share} = \\frac{ {{war|1}} }{ {{tot|1}} } = {{udzial|3}}",
    "\\cz{pc1}{\\theta_{PC1}} = \\tfrac{1}{2}\\operatorname{atan2}\\left(2 s_{xy},\\ s_{xx} - s_{yy}\\right) = {{kat_pc1|1}}^\\circ, \\qquad \\cz{blad}{\\text{error}} = \\frac{1}{n}\\sum_i d_i^2 = {{blad|2}}"
   ],
   "legenda": [
    [
     null,
     null,
     "distance of a person from the mean (blue dot)"
    ],
    [
     null,
     null,
     "angle of your axis — the slider (gold axis)"
    ],
    [
     null,
     "\\text{proj}_i",
     "shadow of a dot on the axis (gold point)"
    ],
    [
     null,
     "\\mathrm{Var}(\\text{proj})",
     "variance of the shadows — the curve on the right"
    ],
    [
     null,
     null,
     "angle of the best axis (green dashed)"
    ],
    [
     null,
     null,
     "distance of a dot from the axis (red segment)"
    ]
   ],
   "python": "import math\n\nheight = {{wz_txt}}  #@x\narm_span = {{ra_txt}}  #@x\nangle = {{kat}}  #@kat\nn = len(height)\nmean_x = sum(height) / n\nmean_y = sum(arm_span) / n\ndx = [x - mean_x for x in height]  #@x\ndy = [y - mean_y for y in arm_span]  #@x\nsxx = sum(a * a for a in dx) / (n - 1)\nsyy = sum(b * b for b in dy) / (n - 1)\nsxy = sum(a * b for a, b in zip(dx, dy)) / (n - 1)\ncos_angle = math.cos(math.radians(angle))\nsin_angle = math.sin(math.radians(angle))\nprojection = [a * cos_angle + b * sin_angle for a, b in zip(dx, dy)]  #@rzut\nvariance = sum(r * r for r in projection) / (n - 1)  #@war\ndistance = [-a * sin_angle + b * cos_angle for a, b in zip(dx, dy)]  #@blad\nerror = sum(d * d for d in distance) / n  #@blad\nprint(f\"axis {angle}°: share {variance / (sxx + syy):.3f}, error {error:.2f}\")\n#> axis {{kat}}°: share {{udzial|3}}, error {{blad|2}}\nangle_pc1 = math.degrees(math.atan2(2 * sxy, sxx - syy) / 2) % 180  #@pc1\nprint(f\"PC1: {angle_pc1:.1f}°\")  #@pc1\n#> PC1: {{kat_pc1|1}}°",
   "po": "s<sub>xx</sub>, s<sub>yy</sub> and s<sub>xy</sub> are the variances and the covariance — together the covariance matrix. PC1 is its eigenvector with the largest eigenvalue, and that value is the variance of the projection onto PC1. With many features this is computed with <code>np.linalg.eigh</code> or SVD, as in scikit-learn."
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>PC1 carries over 90%:</b> the features say almost the same thing. One component is enough, e.g. for a plot or as a single “size” feature."
    },
    {
     "html": "<b>PC1 carries 70–90%:</b> one axis catches the main direction, but part of the information stays in PC2."
    },
    {
     "html": "<b>PC1 below 70%:</b> the features say different things. One axis loses a lot — keep both features."
    }
   ],
   "praktyka": "<b>In DA/ML practice:</b> PCA reduces the number of columns before a model (<code>make_pipeline(StandardScaler(), PCA(0.95), model)</code>), makes a 2D plot from many features and removes collinearity — the components are uncorrelated. The number of components is chosen from a plot of the shares (scree plot) and from <code>np.cumsum(pca.explained_variance_ratio_)</code>."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> On the starting data, rotate the axis so that it carries at least 99% of the variance.",
    "stan": "angle {{kat}}° · share {{udzial_proc|1}}%",
    "ok": "Only an axis close to PC1 ({{kat_pc1|1}}°) goes above 99%. See how the red segments got shorter.",
    "podpowiedz": "Look for the peak of the curve on the right."
   },
   {
    "tresc": "<b>B.</b> Drag the dots so that PC1 carries less than 70% of the variance.",
    "stan": "PC1 share {{ratio1_proc|1}}%",
    "ok": "The cloud is rounder now: height no longer says the same as arm span, and one axis is not enough.",
    "podpowiedz": "Scatter the dots in all directions — the cloud should stop being elongated."
   },
   {
    "tresc": "<b>C.</b> Two features have variances 30 and 10, and PC1 has a variance of 36. What percentage of the variance does PC1 carry?",
    "wyjasnienie": "Total variance = 30 + 10 = 40 (rotating the axis does not change it). PC1 share = 36 / 40 = 0.9, i.e. 90%.",
    "podpowiedz": "The total variance is the sum of the variances of the features."
   }
  ]
 },
 "metoda-ml-przeglad-algorytmow-1": {
  "zajawka": "8 athletes and a new point: Minkowski distance for p = 1, 2, 3, ∞ — the “circle” in each norm and the neighbour who wins depending on p",
  "lead": "A kNN model gives a new point the class of its nearest neighbours. But what does “nearest” mean? The parameter <code>p</code> chooses how distance is measured. With p = 1 we count steps along the grid, with p = 2 we use a ruler, and with p = ∞ we look only at the biggest difference. With a different p, a different neighbour may win — and then the model changes its mind.",
  "przewidz": {
   "pytanie": "A new athlete stands at (5, 5). With p = 2 the nearest one is E. Who will be nearest with p = ∞, when only the biggest difference counts?",
   "opcje": [
    "still E",
    null,
    "A — the one “on the diagonal”"
   ],
   "wyjasnienie": "The nearest one is {{n_inf}}. A differs by 2.99 in one feature and 2.64 in the other — both differences are medium, so the biggest is only 2.99. E has differences 3.54 and 0.59, and B 0.11 and 3.66. With p = 1 the same points line up differently: {{n_1}} wins."
  },
  "obraz_tytul": "drag the new athlete (black diamond); change p and k",
  "obraz_opis": "Eight points of two classes on a 0–10 grid and a new point. The gold shape covers the places as far away as the k-th neighbour, and lines lead to the neighbours. On the side, the shapes of a “circle” of radius 1 in the norms L1, L2, L3 and L∞.",
  "podpis": "<b class=\"k-pomaranczowy\">Orange</b> = sprinters, <b class=\"k-niebieski\">blue</b> = marathoners, <b>black diamond</b> = the new athlete. Black outlines and lines = the k nearest neighbours. <b class=\"k-zloty\">Gold shape</b> = all places as far away as the k-th neighbour. With p = 1 it is a diamond, with p = 2 a circle, with p = ∞ a square. In the inset: these shapes with radius 1 and the winners for each p.",
  "kontrolki": [
   null,
   null,
   {
    "etykieta": "↺ back to the start"
   }
  ],
  "liczby": [
   {
    "et": "class (k = {{k}}, p = {{p_txt}})",
    "pod": "sprinters among the neighbours: {{glosy}} of {{k}}"
   },
   {
    "et": "neighbours",
    "pod": "distances: {{odl_k|2}}"
   },
   {
    "et": "nearest for p = 1, 2, 3, ∞",
    "pod": "new athlete: ({{qx}}, {{qy}})"
   },
   {
    "et": "radius of the gold shape",
    "pod": "distance to neighbour no. {{k}}"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>Here p changes the model's decision:</b> with k = {{k}} you get p = 1 → {{kl_1}}, p = 2 → {{kl_2}}, p = 3 → {{kl_3}}, p = ∞ → {{kl_inf}}. The choice of distance is part of the model — you tune it with validation, like k."
    },
    {
     "tekst": "<b>The nearest neighbour depends on p:</b> p = 1 → {{n_1}}, p = 2 → {{n_2}}, p = 3 → {{n_3}}, p = ∞ → {{n_inf}}. The class with k = {{k}} does not change yet, but the neighbours already do."
    },
    {
     "tekst": "<b>Here every p agrees:</b> the nearest one is {{n_1}}, and the class is {{klasa_txt}}. Different distances give different numbers, but the same winner. Move the diamond near (5, 5) — there p starts to matter."
    }
   ],
   "akapity": [
    "<b>The idea.</b> Minkowski distance joins several measures in one recipe. Take the difference in each feature, raise it to the power p, add them up and take the p-th root. Now p = {{p_txt}}, and the nearest neighbour is {{n1}}.",
    "<b>Different p, different penalty.</b> The nearest neighbour differs by {{dx1|2}} in stamina and by {{dy1|2}} in speed. Along the grid (p = 1) that is {{d1_l1|2}}, with a ruler (p = 2) {{d1_l2|2}}, and with p = ∞ only the bigger difference: {{d1_inf|2}}. The bigger p is, the less the smaller difference counts.",
    "<b>Who gains?</b> With p = 1 the winner is a neighbour who differs a lot in ONE feature and hardly at all in the other. With p = ∞ the winner is a neighbour “on the diagonal”: both differences medium, but none big. That is why at (5, 5) B wins with p = 1, and A with p = ∞.",
    "<b>In kNN.</b> <code>KNeighborsClassifier(p=…)</code> has <code>metric=\"minkowski\"</code> and p = 2 by default. The model takes the k = {{k}} nearest and they vote: here {{glosy}} of {{k}} are sprinters, so the result is {{klasa_txt}}."
   ]
  },
  "biblioteka": {
   "intro": "The same in scikit-learn — <code>kneighbors</code> shows the neighbours and their distances, <code>predict</code> gives the class from the vote:",
   "kod": "import numpy as np\nfrom sklearn.neighbors import KNeighborsClassifier\n\nX = np.array([[7.99, 7.64], [5.11, 1.34], [3.45, 9.02], [3.8, 9.27],\n              [1.46, 4.41], [9.23, 3.08], [8.37, 0.53], [3.89, 0.69]])  #@x\ny = np.array([1, 0, 1, 1, 1, 0, 0, 0])   # 1 = sprinter, 0 = marathoner\nnew_point = np.array([[{{qx}}, {{qy}}]])  #@q\nmodel = KNeighborsClassifier(n_neighbors={{k}}, p={{p_py}})  #@p\nmodel.fit(X, y)\ndistances, indices = model.kneighbors(new_point)  #@d\nprint(\"neighbours:\", \" \".join(\"ABCDEFGH\"[i] for i in indices[0]))  #@sasiad\n#> neighbours: {{sasiedzi}}\nprint(\"distances:\", \" \".join(f\"{d:.2f}\" for d in distances[0]))  #@d\n#> distances: {{odl_txt}}\nlabel = model.predict(new_point)[0]  #@klasa\nprint(\"class:\", [\"marathoner\", \"sprinter\"][label])  #@klasa\n#> class: {{klasa_txt}}",
   "opis": "Instead of p you can give a name: <code>metric=\"manhattan\"</code> (p = 1), <code>\"euclidean\"</code> (p = 2), <code>\"chebyshev\"</code> (p = ∞). The distances alone come from <code>scipy.spatial.distance.minkowski(a, b, p=3)</code> or <code>cdist(A, B, metric=\"minkowski\", p=3)</code>. Standardise features in different scales first — every distance “listens” to the feature with the biggest numbers."
  },
  "wzor": {
   "intro": "The distance between the new point q and a data point x, for features j = 1 … d (here d = 2):",
   "tex": [
    null,
    "\\cz{klasa}{\\hat y} = \\text{majority class among the } \\cz{sasiad}{k = {{k}}} \\text{ nearest}, \\qquad p = {{p_tex}}"
   ],
   "legenda": [
    [
     null,
     null,
     "a data point (athlete A … H)"
    ],
    [
     null,
     null,
     "the new athlete (black diamond)"
    ],
    [
     null,
     null,
     "kind of distance: 1 = along the grid, 2 = with a ruler, ∞ = the biggest difference"
    ],
    [
     null,
     null,
     "distance (lines in the picture)"
    ],
    [
     null,
     null,
     "p = ∞: only the biggest difference"
    ],
    [
     null,
     null,
     "this many nearest ones vote"
    ],
    [
     null,
     null,
     "radius of the gold shape = distance to the k-th neighbour"
    ],
    [
     null,
     null,
     "the predicted class"
    ]
   ],
   "python": "X = [[7.99, 7.64], [5.11, 1.34], [3.45, 9.02], [3.8, 9.27],\n     [1.46, 4.41], [9.23, 3.08], [8.37, 0.53], [3.89, 0.69]]  #@x\ny = [1, 0, 1, 1, 1, 0, 0, 0]\nnew_point = [{{qx}}, {{qy}}]  #@q\np = {{p_pyc}}  #@p\nk = {{k}}  #@sasiad\n\n\ndef distance(a, b, p):\n    differences = [abs(u - v) for u, v in zip(a, b)]  #@d\n    if p == float(\"inf\"):\n        return max(differences)  #@inf\n    return sum(r ** p for r in differences) ** (1 / p)  #@d\n\n\ndistances = [distance(x, new_point, p) for x in X]  #@d\norder = sorted(range(len(X)), key=lambda i: distances[i])  #@sasiad\nneighbours = order[:k]  #@sasiad\nvotes = sum(y[i] for i in neighbours)  #@klasa\nprint(\"neighbours:\", \" \".join(\"ABCDEFGH\"[i] for i in neighbours))  #@sasiad\n#> neighbours: {{sasiedzi}}\nprint(\"distances:\", \" \".join(f\"{distances[i]:.2f}\" for i in neighbours))  #@d\n#> distances: {{odl_txt}}\nprint(\"class:\", \"sprinter\" if votes > k / 2 else \"marathoner\")  #@klasa\n#> class: {{klasa_txt}}",
   "po": "<code>sorted(…, key=…)</code> lines the points up from the nearest, and <code>[:k]</code> takes the first k. Scikit-learn does the same, only faster: with big data it searches for neighbours in a tree (<code>algorithm=\"kd_tree\"</code> or <code>\"ball_tree\"</code>) instead of computing every distance."
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>p = 1 (Manhattan):</b> the differences are added up. One big difference does not “explode” from squaring, so this distance copes better with a single odd feature. It is often better with many features."
    },
    {
     "html": "<b>p = 2 (Euclidean, the default):</b> the ordinary “ruler” distance. A good start for kNN, k-means and DBSCAN — after <code>StandardScaler</code>."
    },
    {
     "html": "<b>p = 3 and more, p = ∞ (Chebyshev):</b> mostly the feature in which the points differ most decides. It helps when the “worst” difference counts, e.g. size tolerances in production."
    }
   ],
   "praktyka": "<b>In DA/ML practice:</b> p is tuned with cross-validation together with k: <code>GridSearchCV(KNeighborsClassifier(), {\"n_neighbors\": [3, 5, 11], \"p\": [1, 2]})</code>. The same distance works in <code>NearestNeighbors</code> (“similar customers” recommendations), <code>DBSCAN</code> and <code>KNeighborsRegressor</code>. For texts and embeddings <code>metric=\"cosine\"</code> is usually better."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Set k = 1 and find a place OTHER than (5, 5) where the nearest neighbour with p = 1 differs from the one with p = ∞.",
    "stan": "new ({{qx}}, {{qy}}) · p = 1 → {{n_1}}, p = ∞ → {{n_inf}}",
    "ok": "There are quite a few such places, usually between two points: one lies almost on the same horizontal or vertical line, the other “on the diagonal”.",
    "podpowiedz": "Try (4, 6), (7, 3) or (2, 2) and watch the inset with the “circle” shapes."
   },
   {
    "tresc": "<b>B.</b> Set k = 3 and find a place other than (5, 5) where p = 1 and p = 2 give DIFFERENT classes.",
    "stan": "new ({{qx}}, {{qy}}) · p = 1 → {{kl_1}}, p = 2 → {{kl_2}}",
    "ok": "Here the third neighbour changes with p, and the result of the vote changes with it. Such points lie close to the border between classes — there the choice of distance matters most.",
    "podpowiedz": "There are only 4 such places on the grid: one right next to (5, 5), the rest to the right and higher up."
   },
   {
    "tresc": "<b>C.</b> What is the Minkowski distance for p = 3 between the points (0, 0) and (3, 3)? (2 decimal places)",
    "wyjasnienie": "(3³ + 3³)^(1/3) = 54^(1/3) ≈ 3.78. For comparison: p = 1 gives 6, p = 2 gives 4.24, and p = ∞ gives 3.",
    "podpowiedz": "Cube both differences, add them and take the cube root."
   }
  ]
 },
 "sp-criterion": {
  "zajawka": "one question in a tree splits 20 days into two groups: gini and entropy measure the “mess”, and information gain says how much the question reduced it",
  "lead": "In every node a decision tree picks the question after which the groups are the most “pure”, i.e. one class dominates. The mess is measured by <code>criterion</code>: <code>\"gini\"</code> or <code>\"entropy\"</code>. Information gain = the mess before the question minus the average mess after it.",
  "przewidz": {
   "pytanie": "No wind: 6 days with a game and 4 without. Windy: 3 with a game and 2 without. How much information does the question “is it windy?” give?",
   "opcje": [
    "0 — it explains nothing",
    "a little",
    "a lot, because the groups differ in size"
   ],
   "wyjasnienie": "Gain = {{zysk|3}}. In both groups there is a game on 60% of days — the same as before the question. The average mess after the split ({{Iw|3}}) equals the parent's mess ({{I0|3}}). What counts is a change in the PROPORTIONS of classes, not the size of the groups."
  },
  "obraz_tytul": "drag the bars up and down; change the criterion",
  "obraz_opis": "At the top a node with 20 days and two groups after the question about wind, each with bars of days with and without a game. Below, the gini and entropy curves against the share of days with a game, the group points, the chord between them and the green gain segment.",
  "podpis": "<b class=\"k-zielony\">Green bars</b> = days with a game, <b class=\"k-pomaranczowy\">orange</b> = without; drag them. At the bottom <b class=\"k-niebieski\">gini</b> and <b class=\"k-czerwony\">entropy</b> for every share of days with a game. Points L and R are the groups, the gold point is the parent. The black dot on the chord = the average mess after the split. <b class=\"k-zielony\">Green segment</b> = the gain.",
  "kontrolki": [
   null,
   {
    "etykieta": "✓ perfect split"
   },
   {
    "etykieta": "= split with no gain"
   },
   {
    "etykieta": "↺ back to the start"
   }
  ],
  "liczby": [
   {
    "et": "information gain ({{kryt}})",
    "pod": "parent {{I0|3}} − average after the split {{Iw|3}}"
   },
   {
    "et": "parent: {{n}} days",
    "w": "{{T}} yes / {{N}} no",
    "pod": "gini {{g0|3}} · entropy {{e0|3}}"
   },
   {
    "et": "no wind (left)",
    "w": "{{lt}} yes / {{ln}} no",
    "pod": "gini {{gl|3}} · entropy {{el|3}}"
   },
   {
    "et": "windy (right)",
    "w": "{{rt}} yes / {{rn}} no",
    "pod": "gini {{gr|3}} · entropy {{er|3}}"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>A perfect split:</b> each group has only one class, so its mess is 0. Gain = the whole mess of the parent ({{zysk|3}}). There is no better question."
    },
    {
     "tekst": "<b>Zero gain:</b> in both groups there is a game on {{prl_proc|0}}% of days — the same as before the question. The question says nothing about the game, so the tree will not pick it if it has a better one."
    },
    {
     "tekst": "<b>Almost zero gain:</b> the mess ({{miara}}) fell only from {{I0|3}} to {{Iw|3}}. In the groups there is a game on {{prl_proc|0}}% and {{prr_proc|0}}% of days, almost as often as before the question ({{pr0_proc|0}}%)."
    },
    {
     "tekst": "<b>The question helps:</b> with no wind there is a game on {{prl_proc|0}}% of days, when windy on {{prr_proc|0}}%, and before the question on {{pr0_proc|0}}%. The mess ({{miara}}) fell from {{I0|3}} to {{Iw|3}}, i.e. by {{udz_zysk|0}}%."
    }
   ],
   "akapity": [
    "<b>The mess in a group.</b> A group is “pure” when it has one class (only days with a game or only without). Then gini and entropy are 0. The most mess is at half and half: gini 0.5, entropy 1.",
    "<b>Gini</b> = 1 − (share of “yes”)² − (share of “no”)². It is the chance that two random days from the group have different classes. <b>Entropy</b> = −Σ p · log₂ p, i.e. how many bits you need to say which class came up. For the parent: gini {{g0|3}}, entropy {{e0|3}}.",
    "<b>Information gain.</b> After the question we compute the average mess of the groups, weighted by their size: {{nl}}/{{n}} · left + {{nr}}/{{n}} · right = {{Iw|3}} ({{miara}}). Gain = {{I0|3}} − {{Iw|3}} = {{zysk|3}}. The tree checks all questions and takes the one with the biggest gain.",
    "<b>Gini or entropy?</b> The curves have almost the same shape and differ in scale. Gini gain = {{zg|3}}, entropy gain = {{ze|3}}. Usually both criteria pick the same question. Gini is faster to compute (no logarithm), which is why it is the default."
   ]
  },
  "biblioteka": {
   "intro": "The same in scikit-learn — a tree with one question; <code>tree_.impurity</code> is the mess of the nodes: parent, left, right:",
   "kod": "import numpy as np\nfrom sklearn.tree import DecisionTreeClassifier\n\nwindy = np.array([[0]] * {{nl}} + [[1]] * {{nr}})  #@x\nplayed = np.array([1] * {{lt}} + [0] * {{ln}} + [1] * {{rt}} + [0] * {{rn}})  #@lewa prawa\ntree = DecisionTreeClassifier(criterion=\"{{kryt}}\", max_depth=1)  #@I\ntree.fit(windy, played)\nimpurity = tree.tree_.impurity  #@I\nn_days = tree.tree_.n_node_samples\nprint(\" \".join(f\"{v:.3f}\" for v in impurity))  #@rodzic lewa prawa\n#> {{s_txt}}\nleft, right = impurity[1], impurity[2]\nmean_after = (n_days[1] * left + n_days[2] * right) / n_days[0]  #@wazona\nprint(f\"gain = {impurity[0] - mean_after:.3f}\")  #@zysk\n#> gain = {{szysk|3}}",
   "opis": "Node 1 is the left group (<code>windy &lt;= 0.5</code>), node 2 the right one. Scikit-learn computes entropy with a base-2 logarithm. The name <code>\"log_loss\"</code> gives the same as <code>\"entropy\"</code>. The gains from all questions about a feature, weighted by the number of days and summed, give <code>feature_importances_</code> (after rescaling to a sum of 1)."
  },
  "wzor": {
   "intro": "The share of class k in a group is p_k. The impurity of a group and the gain of a question:",
   "tex": [
    null,
    "\\cz{zysk}{\\text{gain}} = \\cz{rodzic}{I_{\\text{parent}}} - \\cz{wazona}{\\Big(\\tfrac{n_L}{n} \\cz{lewa}{I_L} + \\tfrac{n_R}{n} \\cz{prawa}{I_R}\\Big)} = {{I0|3}} - \\Big(\\tfrac{ {{nl}} }{ {{n}} } \\cdot {{Il|3}} + \\tfrac{ {{nr}} }{ {{n}} } \\cdot {{Ir|3}}\\Big) = {{zysk|3}}"
   ],
   "legenda": [
    [
     null,
     null,
     "gini: 0 = a pure group, 0.5 = half and half"
    ],
    [
     null,
     null,
     "entropy: 0 = a pure group, 1 bit = half and half"
    ],
    [
     null,
     "I_{\\text{parent}}",
     "the mess before the question (gold point)"
    ],
    [
     null,
     null,
     "the mess of the group with no wind (point L)"
    ],
    [
     null,
     "I_R",
     "the mess of the windy group (point R)"
    ],
    [
     null,
     "\\tfrac{n_L}{n} I_L + \\tfrac{n_R}{n} I_R",
     "the average mess after the question (black dot on the chord)"
    ],
    [
     null,
     "\\text{gain}",
     "how much the question reduced the mess (green segment)"
    ],
    [
     null,
     null,
     "the chosen measure: criterion"
    ]
   ],
   "python": "import math\n\n\ndef gini(yes, no):\n    n = yes + no\n    return 1 - (yes / n) * (yes / n) - (no / n) * (no / n)  #@gini\n\n\ndef entropy(yes, no):\n    n = yes + no\n    return sum(-c / n * math.log2(c / n) for c in (yes, no) if c > 0)  #@ent\n\n\nfor name, measure in [(\"gini\", gini), (\"entropy\", entropy)]:\n    parent = measure({{T}}, {{N}})  #@rodzic\n    left = measure({{lt}}, {{ln}})  #@lewa\n    right = measure({{rt}}, {{rn}})  #@prawa\n    mean_after = {{nl}} / {{n}} * left + {{nr}} / {{n}} * right  #@wazona\n    gain = parent - mean_after  #@zysk\n    print(f\"{name}: {parent:.3f} → {mean_after:.3f}, gain {gain:.3f}\")  #@zysk\n#> gini: {{g0|3}} → {{gw|3}}, gain {{zg|3}}\n#> entropy: {{e0|3}} → {{ew|3}}, gain {{ze|3}}",
   "po": "The condition <code>if c &gt; 0</code> skips an empty class: log₂ 0 does not exist, and in the limit p · log₂ p = 0. The gain is never negative — the curves bend downwards (they are concave), so the chord lies below the curve."
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>Gain close to 0 (below 5% of the parent's mess):</b> the question hardly separates the classes. The tree will pick it only when there is no better one. When no question gives any gain, the node stays a leaf."
    },
    {
     "html": "<b>Medium gain (5–35% of the parent's mess):</b> the groups are a bit purer. The tree will ask further questions deeper down — <code>max_depth</code> and <code>min_samples_leaf</code> say when to stop."
    },
    {
     "html": "<b>Big gain (over 35% of the parent's mess):</b> after the question the groups are almost pure. Such a feature ranks high in <code>feature_importances_</code>."
    }
   ],
   "praktyka": "<b>In DA/ML practice:</b> keep the default <code>criterion=\"gini\"</code> and spend your time on <code>max_depth</code>, <code>min_samples_leaf</code> and <code>class_weight</code>. You will also meet entropy outside trees: log-loss and cross-entropy are the same idea, only with the natural logarithm. The parameter <code>min_impurity_decrease</code> tells the tree to skip questions with too small a gain."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Drag the bars so that the gain equals 0 and the groups have a DIFFERENT number of days.",
    "stan": "left {{nl}} days ({{prl_proc|0}}% with a game), right {{nr}} days ({{prr_proc|0}}% with a game) · gain {{zg|3}}",
    "ok": "The gain is 0 whenever both groups have the same proportions of classes — whatever their size.",
    "podpowiedz": "E.g. left 4 yes / 2 no, right 2 yes / 1 no."
   },
   {
    "tresc": "<b>B.</b> Choose <code>criterion=\"entropy\"</code> and set a split with a gain of at least 0.5.",
    "stan": "criterion {{kryt}} · entropy gain {{ze|3}}",
    "ok": "The groups are now almost pure. The same split has a gini gain of {{zg|3}} — the numbers are smaller, but the order of questions is usually the same.",
    "podpowiedz": "E.g. 9 yes / 1 no with no wind and 1 yes / 9 no when windy."
   },
   {
    "tresc": "<b>C.</b> A group has 3 days with a game and 1 day without. What is its gini?",
    "wyjasnienie": "Shares 0.75 and 0.25. Gini = 1 − 0.75² − 0.25² = 1 − 0.5625 − 0.0625 = 0.375.",
    "podpowiedz": "1 minus the sum of the squared shares."
   }
  ]
 },
 "metoda-ml-akt-softmax": {
  "zajawka": "a weather forecast with 4 classes: logits → softmax(z / T) → chances, and the cross-entropy penalty = −ln p of the true class",
  "lead": "A model that picks one of several classes first gives each class “raw points” — logits. Softmax turns them into chances that add up to 100%. The temperature T says how decisive these chances should be. Cross-entropy penalises the model for a small chance given to the class that really came up.",
  "przewidz": {
   "pytanie": "Logits [2, 1, 0.5, −1], and tomorrow it really rains (logit 0.5). What happens to the penalty when you lower T from 1 to 0.25 to make the model “more sure”?",
   "opcje": [
    "it goes down",
    "it goes up",
    "it does not change"
   ],
   "wyjasnienie": "The penalty rose from {{kara_t1|3}} to {{kara|3}}. A small T sharpens the chances: {{klasa_max}} gets {{p_max_proc|1}}%, and rain only {{p_y_proc|1}}%. Being sure helps only when the model is right."
  },
  "obraz_tytul": "drag the logit bars; change T and the true class",
  "obraz_opis": "At the top four logit bars (sun, clouds, rain, snow), below them the chances after softmax with temperature T and the shadow of the chances at T = 1. On the side the penalty curve −ln p and the point of the true class.",
  "podpis": "At the top the logits — drag a bar. Below them the chances after softmax; <b>black frame and ★</b> = the class that really came up. <b>Grey shadow</b> = the chances at T = 1. The curve <b class=\"k-czerwony\">−ln p</b>: the smaller the chance of the true class, the faster the penalty grows.",
  "kontrolki": [
   {
    "etykieta": "temperature T"
   },
   {
    "etykieta": "what really happened:",
    "opcje": [
     [
      "sun"
     ],
     [
      "clouds"
     ],
     [
      "rain"
     ],
     [
      "snow"
     ]
    ]
   },
   {
    "etykieta": "= equal logits"
   },
   {
    "etykieta": "↺ back to the start"
   }
  ],
  "liczby": [
   {
    "et": "penalty −ln p({{klasa_y}})",
    "pod": "at T = 1 it would be {{kara_t1|3}}"
   },
   {
    "pod": "chance of the true class"
   },
   {
    "et": "predicted class",
    "pod": "chance {{p_max_proc|1}}% (argmax does not depend on T)"
   },
   {
    "et": "uncertainty (entropy)",
    "pod": "{{H_proc|0}}% of the maximum ln 4"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>Equal logits:</b> every class gets 25% at any T, and the penalty is ln 4 = {{kara|3}}. This is what a model that knows nothing looks like — the starting point of training."
    },
    {
     "tekst": "<b>A tie at the top:</b> {{klasa_y}} has the biggest logit together with another class, so they share the chance. The chance of {{klasa_y}} is {{p_y_proc|1}}%, the penalty {{kara|3}}. In a tie <code>argmax</code> takes the first class on the list: {{klasa_max}}."
    },
    {
     "tekst": "<b>The model is right:</b> {{klasa_y}} has the biggest logit, and its chance is {{p_y_proc|1}}%. The penalty is small ({{kara|3}}). A smaller T will lower it even more, but a model that is too sure will pay a lot for rare mistakes."
    },
    {
     "tekst": "<b>Right, but unsure:</b> {{klasa_y}} wins with a chance of only {{p_y_proc|1}}%. Penalty {{kara|3}}. A bigger lead of its logit or a smaller T will raise the chance."
    },
    {
     "tekst": "<b>A mistake:</b> the model bets on {{klasa_max}} ({{p_max_proc|1}}%), but {{klasa_y}} came up with a chance of {{p_y_proc|1}}%. Penalty {{kara|3}}. As T goes down to zero, the chance of the true class falls to 0, and the penalty grows without limit."
    }
   ],
   "akapity": [
    "<b>Softmax.</b> We divide each logit by T and raise e to that power: a bigger logit gives a much bigger number. Then we divide by the sum so that everything adds up to 1. For {{klasa_y}}: e^({{z_y|1}} / {{T}}) = {{ezy|3}}, and after dividing the chance = {{p_y|3}}.",
    "<b>Temperature.</b> T &lt; 1 makes the differences between logits bigger — the winning class gets almost everything. T &gt; 1 flattens them — the chances get closer to 25%. The order of classes does not change, so <code>argmax</code> (the predicted class) stays the same: {{klasa_max}}.",
    "<b>Cross-entropy.</b> The penalty for one example is −ln(chance of the true class): p = 1 → 0, p = 0.5 → 0.69, p = 0.1 → 2.3. Now p = {{p_y|3}}, so the penalty = {{kara|3}}. With many examples you take the mean — that is <code>log_loss</code> and <code>CrossEntropyLoss</code>.",
    "<b>Uncertainty.</b> The entropy of the chances says how much the model hesitates: 0 = sure of one class, ln 4 ≈ 1.386 with equal chances. Now {{H|3}}. With two classes softmax is exactly the sigmoid, and cross-entropy is the ordinary log-loss."
   ]
  },
  "biblioteka": {
   "intro": "The same in SciPy and scikit-learn — <code>softmax</code> gives the chances, <code>log_loss</code> the penalty (here for a single example):",
   "kod": "import numpy as np\nfrom scipy.special import softmax\nfrom sklearn.metrics import log_loss\n\nclasses = {{klasy_py}}  #@p\nlogits = np.array({{z_py}})  #@z\nT = {{T_py}}  #@T\np = softmax(logits / T)  #@p\nprint(\" \".join(f\"{v:.3f}\" for v in p))  #@p\n#> {{p_txt}}\ntruth = {{y}}  # {{klasa_y}}  #@y\nprint(f\"penalty = {-np.log(p[truth]):.3f}\")  #@kara\n#> penalty = {{kara_np|3}}\nprint(f\"{log_loss([truth], [p], labels=[0, 1, 2, 3]):.3f}\")  #@kara\n#> {{kara_ll|3}}\nprint(\"predicted class:\", classes[np.argmax(p)])  #@p\n#> predicted class: {{klasa_max}}",
   "opis": "<code>labels=[0, 1, 2, 3]</code> says how many classes there are when <code>y_true</code> holds only one. In neural networks: PyTorch <code>nn.CrossEntropyLoss()</code> takes logits and computes softmax itself; Keras — <code>SparseCategoricalCrossentropy(from_logits=True)</code>. Temperature is used in knowledge distillation and in text generation (<code>temperature</code> in language models)."
  },
  "wzor": {
   "intro": "For classes k = 1 … K (here K = 4), logits z_k and temperature T:",
   "tex": [
    "\\cz{p}{p_k} = \\frac{e^{\\cz{z}{z_k} / \\cz{T}{T}}}{\\sum_{j=1}^{K} e^{z_j / T}} \\qquad \\cz{kara}{\\text{penalty} = -\\ln p_{\\cz{y}{y}}}"
   ],
   "legenda": [
    [
     null,
     null,
     "logit of class k (height of the bar at the top)"
    ],
    [
     null,
     null,
     "temperature: < 1 sharpens, > 1 flattens"
    ],
    [
     null,
     null,
     "chance of class k after softmax"
    ],
    [
     null,
     null,
     "the class that really came up (★)"
    ],
    [
     null,
     null,
     "chance of the true class"
    ],
    [
     null,
     null,
     "cross-entropy of one example"
    ]
   ],
   "python": "import math\n\nlogits = {{z_py}}  #@z\nT = {{T_py}}  #@T\ntruth = {{y}}  #@y\nscaled = [z / T for z in logits]  #@T\nbiggest = max(scaled)\npowers = [math.exp(z - biggest) for z in scaled]   # no overflow  #@z\ntotal = sum(powers)\np = [e / total for e in powers]  #@p\nprint(\" \".join(f\"{v:.3f}\" for v in p))  #@p\n#> {{pp_txt}}\nprint(f\"penalty = -ln({p[truth]:.3f}) = {-math.log(p[truth]):.3f}\")  #@kara\n#> penalty = -ln({{p_y|3}}) = {{kara|3}}",
   "po": "Subtracting the biggest logit does not change the result (the numerator and the denominator are divided by the same number). But it protects against overflow: <code>math.exp(1000)</code> is an error, and <code>math.exp(0)</code> = 1. SciPy does the same."
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>T &lt; 1 (sharpening):</b> chances closer to 0 and 1. This is how “safe” text is generated in language models. In classification: a small penalty for hits, a huge one for mistakes."
    },
    {
     "html": "<b>T = 1:</b> the ordinary softmax — this is how <code>predict_proba</code>, <code>nn.Softmax</code> and <code>Dense(…, activation=\"softmax\")</code> compute it."
    },
    {
     "html": "<b>T &gt; 1 (flattening):</b> chances closer to equal. In knowledge distillation a small network learns from these “soft” chances of a big network. Temperature scaling (a calibration method) uses the same idea: an overconfident model gets T &gt; 1."
    }
   ],
   "praktyka": "<b>In DA/ML practice:</b> classification with 3+ classes (species, product category, a digit in a picture) ends with softmax and is trained on cross-entropy. In PyTorch do NOT add <code>nn.Softmax</code> before <code>nn.CrossEntropyLoss</code> — the loss computes it itself. Evaluation: <code>log_loss(y, model.predict_proba(X))</code>; the lower, the better, and ln K is the score of a “blind” model."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> The truth = rain. Drag the logits so that the penalty drops below 0.1 at T = 1.",
    "stan": "T = {{T}} · p(rain) = {{p_y|3}} · penalty {{kara|3}}",
    "ok": "A penalty below 0.1 means a chance above 90%. The rain logit has to be clearly ahead of the others, usually by 3 or more.",
    "podpowiedz": "Raise the rain bar to 4–5 and lower the sun."
   },
   {
    "tresc": "<b>B.</b> On the starting logits with the truth = rain, find the T at which the penalty is the SMALLEST.",
    "stan": "T = {{T}} · penalty {{kara|3}}",
    "ok": "The model is wrong (it bets on sun), so it is best when it is as unsure as possible: a big T flattens the chances and rain gets more.",
    "podpowiedz": "Move the T slider and watch the penalty."
   },
   {
    "tresc": "<b>C.</b> All 4 logits are equal. What is the penalty −ln p for the true class? (3 decimal places)",
    "wyjasnienie": "Every class has p = 1/4, so the penalty = −ln 0.25 = ln 4 ≈ 1.386. This is the log-loss of a “blind” model with 4 classes.",
    "podpowiedz": "Equal logits → equal chances."
   }
  ]
 },
 "metoda-ml-tfidf-vectorizer": {
  "zajawka": "4 short sentences about sport and cooking: TF × IDF (with smooth_idf), length 1 (norm=\"l2\") and cosine similarity — a clicked word becomes a stop word",
  "lead": "A computer does not understand sentences, so we turn them into numbers: every word gets a weight. TF-IDF gives a big weight to words frequent in a sentence but rare in the whole set. A word present almost everywhere says little about the topic. Then cosine similarity tells which sentences talk about the same thing.",
  "przewidz": {
   "pytanie": "The word “saturday” is in 3 of the 4 sentences, “training” only in sentence 4. Which of them gets the bigger weight in sentence 4?",
   "opcje": [
    "saturday",
    "training",
    "the same — each appears once"
   ],
   "wyjasnienie": "“{{s_rzadkie}}” has the weight {{w_rzadkie|2}}, and “{{s_czeste}}” only {{w_czeste|2}}. Both words appear in the sentence once (TF = 1), but the idf of the rare word is {{idf_rzadkie|2}}, and of the common one {{idf_czeste|2}}. A word present almost everywhere says little about the topic of a sentence."
  },
  "obraz_tytul": "choose a sentence; click a word above the table to remove it",
  "obraz_opis": "A table of TF-IDF weights: four sentences in rows, words in columns, the idf row below it. Next to it, bars of the cosine similarity of the chosen sentence with each sentence.",
  "podpis": "Cell colour = the weight of a word in a sentence (after TF-IDF and evening out the length). <b class=\"k-zloty\">The gold idf row</b> = how rare a word is. Bars = the cosine similarity of the chosen sentence with each one; <b class=\"k-zielony\">green</b> = the most similar. A clicked word goes into <code>stop_words</code> and drops out of the calculation.",
  "kontrolki": [
   {
    "etykieta": "compare sentence"
   },
   null,
   null,
   {
    "etykieta": "↺ back to the start"
   }
  ],
  "liczby": [
   {
    "et": "most similar to sentence {{nr}}",
    "w": "sentence {{best}}"
   },
   {
    "et": "rarest word of sentence {{nr}}",
    "w": "“{{s_rzadkie}}” {{w_rzadkie|2}}"
   },
   {
    "et": "most common word of sentence {{nr}}",
    "w": "“{{s_czeste}}” {{w_czeste|2}}",
    "pod": "idf {{idf_czeste|2}}, in {{df_czeste}} of {{n}} sentences"
   },
   {
    "et": "vocabulary",
    "w": "{{ile_slow}} words",
    "pod": "removed (stop_words): {{ile_stop}}"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>Sentence {{nr}} no longer shares any word with the others:</b> all similarities are 0. Removed words do not count at all."
    },
    {
     "tekst": "<b>Without IDF</b> every word of a sentence weighs the same. Then shared “boring” words raise the similarity as much as words about the topic. Now sentence {{nr}} is most like sentence {{best}} (cos {{cos_best|2}})."
    },
    {
     "tekst": "<b>Sentence {{nr}} is most like sentence {{best}}</b> (cos {{cos_best|2}}). All words of sentence {{nr}} have the same idf ({{idf_czeste|2}}), so they weigh the same."
    },
    {
     "tekst": "<b>Sentence {{nr}} is most like sentence {{best}}</b> (cos {{cos_best|2}}). The heaviest word in it is “{{s_rzadkie}}” ({{w_rzadkie|2}}), and the lightest “{{s_czeste}}” ({{w_czeste|2}}), which is in {{df_czeste}} of {{n}} sentences."
    }
   ],
   "akapity": [
    "<b>TF (term frequency)</b> = how many times a word is in a sentence. Here every word appears once. TfidfVectorizer uses lower case and words of at least 2 characters, so “I” drops out.",
    "<b>IDF</b> = how rare a word is in the whole set. With <code>smooth_idf=True</code>: idf = ln((n + 1) / (df + 1)) + 1, where n = {{n}} is the number of sentences, and df = in how many sentences the word is. {{idf_zd}} The “+1” at the end makes even a word present everywhere weigh more than 0.",
    "<b>Length 1.</b> Weight = TF · IDF, and then the whole row is divided by its length (<code>norm=\"l2\"</code>). Thanks to this, long and short sentences can be compared. The sum of squared weights in every row is 1.",
    "<b>Cosine similarity</b> = the sum of products of the weights of the same words, when the rows have length 1. 1 = the same words in the same proportions, 0 = not a single shared word. Sentence {{nr}} is most like sentence {{best}}: cos = {{cos_best|2}}."
   ]
  },
  "biblioteka": {
   "intro": "The same in scikit-learn — <code>TfidfVectorizer</code> gives the weight matrix, and <code>cosine_similarity</code> the similarity of every sentence with every other:",
   "kod": "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\n\nsentences = [\n    \"{{z0}}\",\n    \"{{z1}}\",\n    \"{{z2}}\",\n    \"{{z3}}\",\n]\nstop = {{stop_py}}\nvectorizer = TfidfVectorizer(use_idf={{idf_py}}, smooth_idf={{smooth_py}},\n                             stop_words=stop)  #@idf\nX = vectorizer.fit_transform(sentences)  #@tf\nwords = vectorizer.get_feature_names_out()\nrow = X[{{i}}].toarray()[0]  #@tf\nprint(\" \".join(f\"{s}={v:.2f}\" for s, v in zip(words, row) if v > 0))  #@tf\n#> {{wagi_txt}}\nsimilarity = cosine_similarity(X)  #@cos\nprint(\" \".join(f\"{v:.2f}\" for v in similarity[{{i}}]))  #@cos\n#> {{cos_txt}}",
   "opis": "By default <code>norm=\"l2\"</code>, <code>use_idf=True</code>, <code>smooth_idf=True</code>, <code>sublinear_tf=False</code>. The attribute <code>vectorizer.idf_</code> is the idf row, and <code>vocabulary_</code> holds the column numbers. On new texts use only <code>transform</code> — the vocabulary and idf stay from training. Different forms of a word (“soup”, “soups”) are different words for TF-IDF."
  },
  "wzor": {
   "intro": "For a word t in a sentence d (n sentences in the set, df(t) = in how many sentences t is):",
   "tex": [
    null,
    "\\cz{cos}{\\cos(a, b) = \\sum_t \\hat w_{t,a}\\, \\hat w_{t,b}} \\qquad \\cos(\\text{sentence } {{nr}}, \\text{sentence } {{best}}) = {{cos_best|2}}"
   ],
   "legenda": [
    [
     null,
     null,
     "how many times the word is in the sentence"
    ],
    [
     null,
     null,
     "in how many sentences the word is"
    ],
    [
     null,
     null,
     "how rare the word is (gold row)"
    ],
    [
     null,
     null,
     "the weight after evening out the row length to 1 (cell colour)"
    ],
    [
     null,
     null,
     "similarity of two sentences (bars)"
    ],
    [
     null,
     null,
     "a sentence split into words"
    ]
   ],
   "python": "import math\nimport re\n\nsentences = [\n    \"{{z0}}\",\n    \"{{z1}}\",\n    \"{{z2}}\",\n    \"{{z3}}\",\n]\nstop = {{stop_lista}}\ndocuments = []\nfor sentence in sentences:\n    tokens = re.findall(r\"\\b\\w\\w+\\b\", sentence.lower())  #@zd\n    documents.append([s for s in tokens if s not in stop])  #@zd\nwords = sorted({s for d in documents for s in d})\nn = len(documents)\nidf = {}\nfor s in words:\n    df = sum(s in d for d in documents)  #@df\n    idf[s] = {{idf_wzor}}  #@idf\nprint(\" \".join(f\"{s}={idf[s]:.2f}\" for s in words))  #@idf\n#> {{idf_txt}}\nvectors = []\nfor d in documents:\n    weights = [d.count(s) * idf[s] for s in words]  #@tf\n    length = math.sqrt(sum(x * x for x in weights))  #@l2\n    vectors.append([x / length for x in weights])  #@l2\nchosen = vectors[{{i}}]\ncos = [sum(x * y for x, y in zip(chosen, other)) for other in vectors]  #@cos\nprint(\" \".join(f\"{c:.2f}\" for c in cos))  #@cos\n#> {{cospy_txt}}",
   "po": "Without <code>smooth_idf</code> the formula is ln(n / df) + 1. “Smoothing” pretends there is one more sentence containing every word — so we never divide by 0. Without <code>use_idf</code> the weight is just TF."
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>High similarity (above 0.5):</b> the sentences share many important words. This is how a “similar documents” search and duplicate detection work."
    },
    {
     "html": "<b>Medium similarity:</b> the sentences share a few words, but each also has its own. When only general words are shared (e.g. days of the week), remove them with <code>stop_words</code>."
    },
    {
     "html": "<b>Zero:</b> no shared words. TF-IDF knows no synonyms — “football” and “soccer” are different words for it. Only embeddings capture meaning."
    }
   ],
   "praktyka": "<b>In DA/ML practice:</b> <code>TfidfVectorizer</code> + <code>LogisticRegression</code> or <code>LinearSVC</code> is a strong, fast start in text classification (review categories, ticket topics). Parameters worth checking: <code>ngram_range=(1, 2)</code>, <code>min_df</code>, <code>max_df</code>, <code>sublinear_tf=True</code>. The function <code>cosine_similarity</code> on these vectors gives a simple search engine and text recommendations."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Click words above the table so that sentence 1 and sentence 2 have a similarity of 0, while sentence 1 is still like sentence 4.",
    "stan": "cos(1, 2) = {{cos01|2}} · cos(1, 4) = {{cos03|2}} · removed: {{ile_stop}}",
    "ok": "Sentences 1 and 2 were linked only by words about time, not about the topic. After removing them, what matters is left: sport in 1 and 4, cooking in 2.",
    "podpowiedz": "Which words are in both sentence 1 and sentence 2?"
   },
   {
    "tresc": "<b>B.</b> Switch off <code>use_idf</code> (without removing words). Will the similarity of sentences 2 and 3 go up or down?",
    "ok": "It went up: with IDF it was about 0.45, now {{cos12|2}}. The shared words of sentences 2 and 3 are in two sentences, and their own words in only one. IDF boosted those own words. Without IDF the shared ones weigh the same, and the similarity grows.",
    "podpowiedz": "Choose sentence 2 and watch the bar of sentence 3."
   },
   {
    "tresc": "<b>C.</b> A set has 4 sentences, and a word is in only one of them. What is its idf with <code>smooth_idf=True</code>? (3 decimal places)",
    "wyjasnienie": "idf = ln((4 + 1) / (1 + 1)) + 1 = ln 2.5 + 1 ≈ 0.916 + 1 = 1.916."
   }
  ]
 },
 "metoda-ml-uczenie-sieci-4": {
  "zajawka": "the same narrow loss valley and three optimizers: SGD bounces between the slopes, momentum picks up speed, Adam takes even steps ≈ lr",
  "lead": "A model learns by walking down a valley of error (loss). This valley is narrow and long: steep up and down, almost flat left and right. Plain SGD then bounces between the slopes and crawls slowly along the bottom. Momentum and Adam are two ways to get down faster.",
  "przewidz": {
   "pytanie": "You set lr = 0.12 and SGD flies out of the valley. What will momentum (μ = 0.9) do with the same lr?",
   "opcje": [
    "it flies out too",
    "it gets close to the bottom",
    "it stays in place"
   ],
   "wyjasnienie": "Momentum ended with a loss of {{mom_f|2}}, while SGD reached as much as {{sgd_f_txt}}. The speed is a sum of past gradients: jumps up and down cancel out. Thanks to that, momentum can handle a larger lr than plain SGD (here up to lr ≈ {{mom_granica|2}})."
  },
  "obraz_tytul": "change lr, μ and the number of steps; drag the start",
  "obraz_opis": "A narrow loss valley drawn with contour lines, with three paths: SGD, momentum and Adam, and below it the loss after every step on a logarithmic scale",
  "podpis": "The ellipses are contour lines of the loss f = x² + 10·y², the <b class=\"k-zielony\">green cross</b> is the bottom. The <b class=\"k-niebieski\">blue</b> path = SGD, <b class=\"k-pomaranczowy\">orange</b> = momentum, <b class=\"k-fioletowy\">purple</b> = Adam. The black dot is the start — drag it. Below, the loss after every step: the lower the line, the better.",
  "kontrolki": [
   {
    "etykieta": "lr (SGD and momentum)"
   },
   null,
   {
    "etykieta": "Adam's lr"
   },
   {
    "etykieta": "number of steps"
   },
   {
    "etykieta": "↺ back to the start"
   }
  ],
  "liczby": [
   {
    "et": "loss after {{N}} steps: SGD"
   },
   null,
   null,
   {
    "et": "Adam's first step",
    "w": "{{a1_dx|3}} and {{a1_dy|3}}",
    "pod": "left–right and up–down; gradient: {{g0x|0}} and {{g0y|0}}"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>The start lies at the bottom of the valley.</b> The gradient is 0 here, so no optimizer moves. Drag the black dot somewhere else."
    },
    {
     "tekst": "<b>SGD flies out of the valley.</b> Up and down, every step multiplies y by 1 − 20 · lr = {{mnoz_y|2}}. Its size is more than 1, so the jumps grow. Momentum ended with a loss of {{mom_f_txt}}, Adam with {{adam_f|4}}."
    },
    {
     "tekst": "<b>lr = 0.1: SGD bounces forever.</b> The up–down multiplier is 1 − 20 · 0.1 = −1, so y jumps between {{y0_abs}} and −{{y0_abs}}. The SGD loss will not go below 10 · y² = {{sgd_podloga|2}}."
    },
    {
     "tekst": "<b>μ = 0: momentum is plain SGD.</b> Without speed, the orange path lies exactly on the blue one. Both end with a loss of {{sgd_f|4}}."
    },
    {
     "tekst": "<b>Adam got the lowest:</b> loss {{adam_f|4}}. Adam divides the step by the typical size of the gradient, so it moves about as fast in the flat direction as in the steep one."
    },
    {
     "tekst": "<b>{{najlepszy}} got the lowest:</b> loss {{best_f|4}} after {{N}} steps. SGD: {{sgd_f_txt}}, momentum: {{mom_f_txt}}, Adam: {{adam_f|4}}."
    }
   ],
   "akapity": [
    "<b>SGD.</b> It takes a step down the slope: w = w − lr · gradient. Up and down, the slope is 10 times steeper than left and right. One lr has to fit both directions. A large lr gives a zigzag up and down, and a small lr — crawling left and right.",
    "<b>Momentum.</b> It remembers earlier steps: v = μ · v + gradient, and then w = w − lr · v. When the gradient keeps pointing the same way, v grows. With μ = {{mu}} it can grow up to {{przyspieszenie|1}} times the gradient, because 1/(1 − μ) = {{przyspieszenie|1}}. When the gradient changes sign, the jumps cancel out.",
    "<b>Adam.</b> It keeps an average of the gradient (m) and an average of its square (s). The step is lr · m / √s, so the size of the gradient cancels out. The first step has length {{a1_dx|3}} left–right and {{a1_dy|3}} up–down, although the gradients are {{g0x|0}} and {{g0y|0}}.",
    "<b>Conclusion.</b> No optimizer always wins. Each one has its own lr: Adam usually handles a larger one than SGD. Compare them on the plot of the loss after each step, as at the bottom of the picture."
   ]
  },
  "biblioteka": {
   "intro": "In PyTorch and Keras an optimizer is a ready-made class. Those libraries are not available in the browser, so here NumPy computes the same formulas — just like <code>torch.optim</code>:",
   "kod": "import numpy as np\n\ndef gradient(w):  #@grad\n    return np.array([2 * w[0], 20 * w[1]])\n\ndef loss(w):  #@f\n    return w[0] ** 2 + 10 * w[1] ** 2\n\nstart = np.array([{{x0|py}}, {{y0|py}}], dtype=float)  #@start\nlr, mu, lr_adam, N = {{lr}}, {{mu}}, {{lra}}, {{N}}  #@lr mu\n\nw = start.copy()  # SGD  #@sgd\nfor t in range(N):\n    w = w - lr * gradient(w)  #@sgd\nprint(f\"SGD:      {loss(w):.4f}\")  #@sgd\n#> SGD:      {{sgd_f|4}}\n\nw, v = start.copy(), np.zeros(2)  # momentum  #@mom\nfor t in range(N):\n    v = mu * v + gradient(w)  #@mom mu\n    w = w - lr * v  #@mom\nprint(f\"momentum: {loss(w):.4f}\")  #@mom\n#> momentum: {{mom_f|4}}\n\nb1, b2, eps = 0.9, 0.999, 1e-8  #@b\nw, m, s = start.copy(), np.zeros(2), np.zeros(2)  # Adam  #@adam\nfor t in range(1, N + 1):\n    g = gradient(w)  #@grad\n    m = b1 * m + (1 - b1) * g  #@m\n    s = b2 * s + (1 - b2) * g * g  #@s\n    m_hat = m / (1 - b1 ** t)  #@hat\n    s_hat = s / (1 - b2 ** t)  #@hat\n    w = w - lr_adam * m_hat / (np.sqrt(s_hat) + eps)  #@adam\nprint(f\"Adam:     {loss(w):.4f}\")  #@adam\n#> Adam:     {{adam_f|4}}",
   "opis": "In PyTorch it is one line: <code>torch.optim.SGD(model.parameters(), lr={{lr}}, momentum={{mu}})</code> or <code>torch.optim.Adam(model.parameters(), lr={{lra}})</code>. Then in the loop: <code>opt.zero_grad()</code>, <code>loss.backward()</code>, <code>opt.step()</code>. In Keras: <code>keras.optimizers.SGD(learning_rate={{lr}}, momentum={{mu}})</code> or <code>keras.optimizers.Adam(learning_rate={{lra}})</code>. Keras writes momentum a bit differently (v = μ·v − lr·g, w = w + v), but with a constant lr the result is the same. Default eps: 1e-8 in PyTorch, 1e-7 in Keras."
  },
  "wzor": {
   "intro": "Three recipes for one step. The letter g is the gradient of the loss at the current point, t is the step number (from 1):",
   "legenda": [
    [
     null,
     null,
     "gradient: which way and how steeply the loss grows"
    ],
    [
     null,
     null,
     "lr, the step length (separate for SGD and for Adam)"
    ],
    [
     null,
     null,
     "SGD step (blue path)"
    ],
    [
     null,
     null,
     "momentum: how much of the old speed is kept (0 = none)"
    ],
    [
     null,
     null,
     "speed: a sum of past gradients (orange path)"
    ],
    [
     null,
     null,
     "average of the gradient in Adam (β₁ = 0.9)"
    ],
    [
     null,
     null,
     "average of the squared gradient (β₂ = 0.999)"
    ],
    [
     null,
     null,
     "correction for starting from zero (matters in the first steps)"
    ],
    [
     null,
     null,
     "Adam's step: the size of the gradient cancels out (purple path)"
    ],
    [
     null,
     null,
     "starting point (black dot)"
    ],
    [
     null,
     null,
     "loss f = x² + 10·y² (contour lines)"
    ]
   ],
   "python": "import math\n\nlr, b1, b2, eps = {{lra}}, 0.9, 0.999, 1e-8  #@lr\nw = [{{x0|py}}, {{y0|py}}]  #@start\nm = [0.0, 0.0]  #@m\ns = [0.0, 0.0]  #@s\nfor t in range(1, 4):\n    g = [2 * w[0], 20 * w[1]]  #@grad\n    for i in range(2):\n        m[i] = b1 * m[i] + (1 - b1) * g[i]  #@m\n        s[i] = b2 * s[i] + (1 - b2) * g[i] * g[i]  #@s\n        m_hat = m[i] / (1 - b1 ** t)  #@hat\n        s_hat = s[i] / (1 - b2 ** t)  #@hat\n        w[i] = w[i] - lr * m_hat / (math.sqrt(s_hat) + eps)  #@adam\n    print(f\"step {t}: w = ({w[0]:.4f}, {w[1]:.4f})\")  #@adam\n#> step 1: w = ({{a1x|4}}, {{a1y|4}})\n#> step 2: w = ({{a2x|4}}, {{a2y|4}})\n#> step 3: w = ({{a3x|4}}, {{a3y|4}})",
   "po": "These are Adam's first three steps. In the first step m̂ = g and ŝ = g², so the step is almost exactly lr in every direction where the gradient is not 0. SGD and momentum in pure Python take two lines each — they are in the “Library”."
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>Small lr (below 0.05):</b> SGD is safe, but it crawls along the flat bottom. This is where momentum helps most: the speed multiplies the step by up to 1/(1 − μ)."
    },
    {
     "html": "<b>Medium lr (0.05–0.09):</b> SGD goes down faster. Above 0.05 it already bounces between the slopes (zigzag). Momentum with a large μ may “overshoot” and loop around the bottom."
    },
    {
     "html": "<b>Too large an lr for SGD (from 0.1):</b> the up–down multiplier 1 − 20 · lr drops to −1 or lower. SGD then bounces between the slopes or flies out of the valley. Lower the lr or add momentum — it handles a larger lr."
    }
   ],
   "praktyka": "<b>In ML practice:</b> for a neural network start with <code>Adam(lr=0.001)</code> — it usually works without tuning. <code>SGD(momentum=0.9)</code> with an lr schedule often gives a slightly better result on images, but needs a well-chosen lr. <code>AdamW</code> is Adam with correct weight decay (<code>weight_decay</code>). In <code>MLPClassifier</code> you choose the same with the parameter <code>solver=\"adam\"</code> or <code>\"sgd\"</code>."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Find the SMALLEST lr at which SGD stops going down to the bottom.",
    "stan": "lr {{lr}} · SGD loss {{sgd_f_txt}}",
    "ok": "At lr = 0.1 the up–down multiplier is 1 − 20 · 0.1 = −1. SGD bounces forever, and at 0.11 it already flies out.",
    "podpowiedz": "Move lr to the right and watch the blue line at the bottom."
   },
   {
    "tresc": "<b>B.</b> Set lr = 0.12 (SGD flies out). Choose μ so that momentum, after 40 steps from the start (−4; 1.5), has a loss below 0.01.",
    "stan": "lr {{lr}} · μ {{mu}} · momentum loss {{mom_f_txt}}",
    "ok": "The speed averages the up–down jumps, so the same lr no longer throws the ball out of the valley.",
    "podpowiedz": "Try μ between 0.5 and 0.8. Too large a μ spins the ball around the bottom."
   },
   {
    "tresc": "<b>C.</b> The gradient is always 2, μ = 0.9, and v starts at 0. What is v after 3 steps (v = μ · v + g)?",
    "wyjasnienie": "Step 1: v = 0.9 · 0 + 2 = 2. Step 2: v = 0.9 · 2 + 2 = 3.8. Step 3: v = 0.9 · 3.8 + 2 = 5.42. The speed grows towards 2 / (1 − 0.9) = 20.",
    "podpowiedz": "Compute v = 0.9 · v + 2 three times."
   }
  ]
 },
 "metoda-ml-cnn-wprowadzenie-2": {
  "zajawka": "a k×k filter sliding over a 6×6 image: the feature map computed live and the output size ⌊(H + 2·padding − kernel)/stride⌋ + 1",
  "lead": "To a computer, a photo is a table of numbers: 0 = dark, 9 = bright. A convolutional layer places a small filter on every piece of the photo. It multiplies the numbers under the filter by the filter's weights and adds them up. This gives a feature map: large numbers where the filter “found” its pattern, e.g. an edge.",
  "przewidz": {
   "pytanie": "The image has 6×6 pixels, the filter is 3×3, the step (stride) is 1, with no padding. What size is the feature map?",
   "wyjasnienie": "The map is {{Hout}}×{{Hout}}. A 3×3 filter fits into 6 cells in only 4 ways: it starts in column 0, 1, 2 or 3. Formula: (6 + 2·0 − 3) / 1 + 1 = 4. To keep 6×6, you have to add padding 1."
  },
  "obraz_tytul": "change the filter, kernel, stride and padding; paint on the image",
  "obraz_opis": "A 6 by 6 image of numbers with a frame of zeros (padding), the gold filter window, the filter itself and the feature map with coloured numbers",
  "podpis": "On the left, the image: the brighter, the larger the number. Dashed cells are padding (zeros around). The <b class=\"k-zloty\">gold window</b> is where the filter sits for the chosen map cell, and the gold dots are the starts of all windows (every stride cells). On the right, the feature map: <b class=\"k-pomaranczowy\">orange</b> = positive result, <b class=\"k-niebieski\">blue</b> = negative. Click a map cell or paint on the image.",
  "kontrolki": [
   {
    "etykieta": "filter",
    "opcje": [
     [
      "edge |"
     ],
     [
      "edge —"
     ],
     [
      "sum (blur)"
     ]
    ]
   },
   null,
   null,
   null,
   {
    "etykieta": "◐ invert brightness"
   },
   {
    "etykieta": "↺ back to the start"
   }
  ],
  "liczby": [
   {
    "et": "output size"
   },
   {
    "et": "cell ({{oi}}, {{oj}})",
    "pod": "sum of products under the gold window"
   },
   {
    "et": "weights in the filter",
    "pod": "{{k}}·{{k}} — the same weights for the whole image"
   },
   {
    "et": "window in the padding",
    "w": "{{zPadu}} of {{wag}} cells",
    "pod": "this many window cells are added zeros"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>Stride {{s}} does not fit evenly:</b> ({{H}} + 2·{{p}} − {{k}}) = {{licznik}} is not divisible by {{s}}. That is why the formula rounds down (⌊ ⌋). The last cells ({{reszta}} on the right and {{reszta}} at the bottom, counting the padding) do not fall into any window."
    },
    {
     "tekst": "<b>The map has as many cells as the image ({{Hout}}×{{Hout}}).</b> This is how <code>padding=\"same\"</code> works in Keras: with stride 1 and an odd k you add (k − 1)/2 zeros on each side."
    },
    {
     "tekst": "<b>Stride {{s}} shrinks the map.</b> The filter jumps every {{s}} cells, so the map has only {{Hout}}×{{Hout}} = {{ilosc}} cells instead of {{wejscie}}. This is how a network shrinks the image without a separate pooling layer."
    },
    {
     "tekst": "<b>Without padding the map shrinks:</b> {{H}}×{{H}} becomes {{Hout}}×{{Hout}}. A {{k}}×{{k}} filter cannot go outside the image, so the side of the map loses {{k1}} cells."
    },
    {
     "tekst": "<b>The map is larger than the image:</b> {{Hout}}×{{Hout}} instead of {{H}}×{{H}}. Padding {{p}} adds 2·{{p}} cells to each side length, while a {{k}}×{{k}} filter takes away only {{k1}}. The edges of the map are then computed mostly from zeros."
    },
    {
     "tekst": "<b>Padding {{p}} is too little:</b> the map is {{Hout}}×{{Hout}} instead of {{H}}×{{H}}. Padding adds 2·{{p}} cells to each side length, and a {{k}}×{{k}} filter takes away {{k1}}."
    }
   ],
   "akapity": [
    "<b>One map cell.</b> You put the filter on a piece of the image, multiply the pairs of numbers and add them up. For cell ({{oi}}, {{oj}}) the non-zero products are: {{rach}}. Total {{wyn}}.",
    "<b>What the filter finds.</b> The “edge |” filter has −1 on the left and +1 on the right. On an even colour the pluses and minuses cancel out and the result is 0. A large positive number comes out where it is dark on the left and bright on the right — that is, on an edge. On the opposite edge the result is negative.",
    "<b>Output size.</b> The filter starts every {{s}} cells and must fit inside the padded image ({{Hp}} cells). Hence ⌊({{H}} + 2·{{p}} − {{k}}) / {{s}}⌋ + 1 = {{Hout}}. Padding adds zeros around, and the stride skips cells.",
    "<b>Weight sharing.</b> The same filter has only {{wag}} weights, yet it works at every place in the image. That is why a CNN has few parameters and finds an edge in a corner just as well as in the middle of the photo."
   ]
  },
  "biblioteka": {
   "intro": "In SciPy the filter is applied by <code>correlate2d</code> (a <code>Conv2D</code> layer computes it the same way). Padding is <code>np.pad</code>, and the stride means taking every s-th result:",
   "kod": "import numpy as np\nfrom scipy.signal import correlate2d\n\nimage = np.array({{obraz_txt}})  #@x\nkernel = np.array({{filtr_txt}})  #@k\nk, s, p = {{k}}, {{s}}, {{p}}  #@k s p\npadded = np.pad(image, p)  # a frame of zeros around  #@p\nfmap = correlate2d(padded, kernel, mode=\"valid\")[::s, ::s]  #@s hout\nprint(\"size:\", fmap.shape)  #@hout\n#> size: ({{Hout}}, {{Hout}})\nfor row in fmap:\n    print(row.tolist())  #@hout\n#> {{mapa_txt}}",
   "opis": "In PyTorch the same is done by <code>torch.nn.functional.conv2d(x, w, stride={{s}}, padding={{p}})</code> (x and w have the shape [batch, channels, height, width]), and the layer is <code>nn.Conv2d(1, 1, kernel_size={{k}}, stride={{s}}, padding={{p}})</code>. In Keras: <code>layers.Conv2D(1, {{k}}, strides={{s}}, padding=\"valid\")</code> or <code>padding=\"same\"</code>. Networks compute correlation (the filter is not flipped) and still call it convolution. The network sets the filter weights itself during training."
  },
  "wzor": {
   "intro": "The output size and one cell of the feature map (correlation — this is how networks compute it):",
   "legenda": [
    [
     null,
     null,
     "the image (pixel numbers); outside the image = 0"
    ],
    [
     null,
     null,
     "padding: how many cells of zeros to add on each side"
    ],
    [
     null,
     null,
     "the k×k filter and its weights"
    ],
    [
     null,
     null,
     "stride: by how many cells the filter moves (gold dots)"
    ],
    [
     null,
     null,
     "size of the feature map"
    ],
    [
     null,
     null,
     "one cell of the map (gold frame)"
    ],
    [
     null,
     null,
     "position in the filter window (gold window)"
    ]
   ],
   "python": "image = {{obraz_txt}}  #@x\nkernel = {{filtr_txt}}  #@k\nH, k, s, p = {{H}}, {{k}}, {{s}}, {{p}}  #@k s p\nH_out = (H + 2 * p - k) // s + 1  #@hout\ni, j = {{oi}}, {{oj}}  # a cell of the feature map  #@y\ntotal = 0\nfor a in range(k):\n    for b in range(k):\n        r = i * s - p + a  # row in the image  #@okno\n        c = j * s - p + b  # column in the image  #@okno\n        if 0 <= r < H and 0 <= c < H:  # outside the image = 0  #@p\n            total += image[r][c] * kernel[a][b]  #@y\nprint(f\"H_out = {H_out}, cell ({i}, {j}) = {total}\")  #@hout y\n#> H_out = {{Hout}}, cell ({{oi}}, {{oj}}) = {{wyn}}",
   "po": "The <code>//</code> operator is division rounded down, that is ⌊ ⌋ from the formula. A real layer has many filters at once, and each gives a separate feature map (channel)."
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>Stride 1:</b> the filter visits every place. With <code>padding=\"same\"</code> (p = (k − 1)/2) the map has the size of the image — most layers are built this way."
    },
    {
     "html": "<b>Stride 2:</b> the map is about 2 times smaller in each dimension. This is a common way to shrink the image instead of <code>MaxPooling2D</code>."
    },
    {
     "html": "<b>Stride 3:</b> the filter makes big jumps, so the map is small. When the stride is larger than k, some pixels do not fall into any window. The network may then miss small details."
    }
   ],
   "praktyka": "<b>In CNN practice:</b> 3×3 filters, <code>padding=\"same\"</code> and stride 1, and shrinking with <code>MaxPooling2D</code> or stride 2. In later layers the maps get smaller and the number of filters (channels) grows. You can check the output size in <code>model.summary()</code>. The number of weights in one layer is k·k·input_channels·filters + filters (bias)."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Set a 5×5 filter and stride 1. Choose the padding so that the feature map has the size of the image (6×6).",
    "ok": "(6 + 2·2 − 5) / 1 + 1 = 6. For an odd k, “same” padding is (k − 1)/2.",
    "podpowiedz": "From the formula: 6 + 2p − 5 + 1 = 6."
   },
   {
    "tresc": "<b>B.</b> On the starting image, with the 3×3 “edge |” filter, stride 1 and no padding, find the map cell with the LARGEST number.",
    "stan": "cell ({{oi}}, {{oj}}) = {{wyn}}",
    "ok": "The left edge of the bright square: 0 on the left, 9 on the right, three rows → 3 · 9 = 27.",
    "podpowiedz": "Look on the left border of the bright square, away from the corners."
   },
   {
    "tresc": "<b>C.</b> A 28×28 image, a 3×3 filter, stride 2, padding 1. How many cells long is a side of the feature map?",
    "podpowiedz": "Formula: ⌊(H + 2p − k) / s⌋ + 1."
   }
  ]
 },
 "metoda-ml-uwaga-recznie": {
  "zajawka": "four words and their vectors: similarity Q·Kᵀ, softmax into weights, the new vector as an average of V; why divide by √d_k",
  "lead": "Take four words: “chef”, “cuts”, “bread”, “knife”. The word “cuts” wants to know who cuts, what and with what. Attention lets it “look” at the other words. First it checks which words are similar to it, and then it takes the most information from them.",
  "przewidz": {
   "pytanie": "The vectors now have d_k = 64 numbers, and dividing by √d_k is turned off. What happens to the weights of the word “cuts”?",
   "opcje": [
    "they spread evenly, 0.25 each",
    "almost all the weight goes to one word",
    "nothing changes"
   ],
   "wyjasnienie": "The largest weight is {{maks|2}} (the word “{{cel_slowo}}”). With 64 numbers the dot products are huge: {{wyniki_txt}}. Softmax of such large numbers gives almost 0 or 1. With division by √d_k the largest weight would be {{maks_inne|2}}."
  },
  "obraz_tytul": "drag the vectors, change the word, d_k and division by √d_k",
  "obraz_opis": "A plane with four word arrows and a gold arrow of the new vector, next to it a 4 by 4 heat map of attention weights",
  "podpis": "On the left, the word vectors: the thicker the arrow, the more weight it gets from the word that asks (Q). The <b class=\"k-zloty\">gold dashed arrow</b> is the new vector of the asking word: the average of all vectors weighted by the weights. On the right, the heat map: darker = larger weight. The gold frame = the row of the asking word.",
  "kontrolki": [
   {
    "etykieta": "who asks (Q)",
    "opcje": [
     [
      "chef"
     ],
     [
      "cuts"
     ],
     [
      "bread"
     ],
     [
      "knife"
     ]
    ]
   },
   {
    "etykieta": "d_k (numbers in a vector)"
   },
   {
    "etykieta": "divide by √d_k"
   },
   {
    "etykieta": "↺ back to the start"
   }
  ],
  "liczby": [
   {
    "et": "weights of the word “{{slowo}}”",
    "pod": "softmax of the scores; sum = 1"
   },
   {
    "et": "scores Q·Kᵀ{{dziel_tekst}}",
    "pod": "before softmax"
   },
   {
    "et": "largest weight",
    "pod": "on the word “{{cel_slowo}}”"
   },
   {
    "et": "new vector",
    "pod": "average of the V vectors weighted by the weights"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>Softmax is saturated:</b> the word “{{slowo}}” looks almost only at “{{cel_slowo}}” (weight {{maks|2}}). The other weights are close to 0, so the model can hardly learn them — the gradient through them almost vanishes."
    },
    {
     "tekst": "<b>Attention is focused, but not blind:</b> “{{slowo}}” looks mainly at “{{cel_slowo}}” ({{maks|2}}), and the other weights still matter. This is what well-working attention usually looks like."
    },
    {
     "tekst": "<b>Attention is spread out:</b> the largest weight is only {{maks|2}}. The new vector of the word “{{slowo}}” is a mix of several words in almost equal parts."
    }
   ],
   "akapity": [
    "<b>Similarity.</b> The word that asks (Q) multiplies its vector by the vector of each word (K): the dot product. A large score = the arrows point in a similar direction and are long. Scores for “{{slowo}}”: {{wyniki_txt}}.",
    "<b>Softmax.</b> It turns the scores into weights from 0 to 1 that add up to 1. A larger score gives a larger weight, and the differences grow exponentially. Weights: {{wiersz_txt}}.",
    "<b>New vector.</b> Every word gets a new vector: the average of the V vectors weighted by the weights. For “{{slowo}}” it is ({{ox|2}}; {{oy|2}}) — the gold arrow. This way a word “takes” meaning from the words it looks at.",
    "<b>Why √d_k.</b> We fake longer vectors: the same 2 numbers are repeated {{powt}} times, so d_k = {{dk}}. The dot products grow together with d_k, and softmax of large numbers becomes almost 0/1. Dividing by √d_k = {{sqrt_dk|2}} makes the scores smaller, and the weights stay gentler."
   ]
  },
  "biblioteka": {
   "intro": "In NumPy the whole attention is three lines: a matrix product, <code>softmax</code> from SciPy and a product again. We compute the weights for all words at once:",
   "kod": "import numpy as np\nfrom scipy.special import softmax\n\n# 4 words, each a vector of 2 numbers\nX = np.array({{X_txt}})  #@x\nd_k = {{dk}}  #@dk\nQ = K = V = np.tile(X, d_k // 2)  # each word: d_k numbers  #@q\nscores = Q @ K.T  # similarity of every pair of words  #@s\ndivide = {{dziel_py}}  #@sk\nif divide:\n    scores = scores / np.sqrt(d_k)  #@sk\nweights = softmax(scores, axis=1)  # every row sums to 1  #@w\nnew = weights @ V  # new word vectors  #@o\nfor row in weights:\n    print(\" \".join(f\"{a:.2f}\" for a in row))  #@w\n#> {{macierz_py}}\nprint(f\"{new[{{kto}}, 0]:.2f} {new[{{kto}}, 1]:.2f}\")  #@o\n#> {{ox|2}} {{oy|2}}",
   "opis": "In a real Transformer, Q, K and V are three DIFFERENT projections of the same words: <code>Q = X @ W_Q</code>, <code>K = X @ W_K</code>, <code>V = X @ W_V</code>, and the network sets the W matrices during training. Thanks to that, a word does not have to look mainly at itself. In Keras this is done by the layer <code>layers.MultiHeadAttention(num_heads=2, key_dim=64)</code>, in PyTorch by <code>torch.nn.functional.scaled_dot_product_attention(Q, K, V)</code> — both divide by √d_k themselves."
  },
  "wzor": {
   "intro": "Attention in one line (scaled dot-product attention):",
   "tex": [
    null,
    "\\cz{w}{a_j} = \\frac{e^{\\cz{s}{s_j}}}{\\sum_{m} e^{s_m}}, \\qquad \\cz{s}{s_j} = \\frac{\\cz{q}{q}\\cdot k_j}{\\cz{sk}{\\sqrt{ {{dk}} }}}, \\qquad \\cz{o}{\\text{new}} = \\sum_j a_j\\, v_j = ({{ox|2}},\\ {{oy|2}})"
   ],
   "legenda": [
    [
     null,
     null,
     "word vectors (arrowhead)"
    ],
    [
     null,
     null,
     "query: the vector of the word that asks (gold frame)"
    ],
    [
     null,
     null,
     "dot products: similarity of pairs of words"
    ],
    [
     null,
     null,
     "a divisor that does not let the scores grow"
    ],
    [
     null,
     null,
     "attention weights from 0 to 1 (heat map)"
    ],
    [
     null,
     null,
     "values: the new vector is made of them (gold arrow)"
    ],
    [
     null,
     null,
     "how many numbers a vector has"
    ]
   ],
   "python": "import math\n\nX = {{X_txt}}  #@x\nd_k = {{dk}}  #@dk\nQ = K = V = [x * (d_k // 2) for x in X]  # list repeated  #@q\nq = Q[{{kto}}]  # the word that asks  #@q\ndivide = {{dziel_py}}  #@sk\nscale = math.sqrt(d_k) if divide else 1.0  #@sk\nscores = [sum(a * b for a, b in zip(q, k)) / scale for k in K]  #@s\nlargest = max(scores)\ne = [math.exp(s - largest) for s in scores]  #@w\nsum_e = sum(e)\nweights = [a / sum_e for a in e]  #@w\nnew = [sum(a * v[d] for a, v in zip(weights, V)) for d in range(2)]  #@o\nprint(\" \".join(f\"{a:.2f}\" for a in weights))  #@w\n#> {{wiersz_py}}\nprint(f\"{new[0]:.2f} {new[1]:.2f}\")  #@o\n#> {{ox|2}} {{oy|2}}",
   "po": "Subtracting the largest score before <code>exp</code> does not change the weights, but it protects against numbers that are too large. <code>scipy.special.softmax</code> does the same."
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>Weights spread out:</b> the word takes a little from everyone. This happens at the start of training, and the new vector is then “blurred”."
    },
    {
     "html": "<b>Weights focused:</b> one or two words dominate, and the rest still count. The model can learn whom to look at."
    },
    {
     "html": "<b>Softmax saturated:</b> almost all the weight is on one word. The gradient through the other words almost vanishes — that is why the Transformer divides by √d_k."
    }
   ],
   "praktyka": "<b>In NLP practice:</b> a Transformer has many attention “heads” at once (<code>num_heads</code>), each with its own W_Q, W_K, W_V, usually with d_k = 64. In models that write text (GPT) a mask is added: a word cannot look at words that come later in the sentence. You can see the attention weights of a ready model with <code>output_attentions=True</code> in the transformers library."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> With d_k = 2 and division on, drag the vectors so that the word “cuts” gives the word “knife” a weight above 0.5.",
    "stan": "“cuts” → “knife”: {{wiersz_txt}}",
    "ok": "The easiest way is when the “knife” vector points in a similar direction to “cuts” and is longer. Then it wins even against “cuts” itself.",
    "podpowiedz": "Pull the “knife” arrowhead far up, towards the “cuts” arrow."
   },
   {
    "tresc": "<b>B.</b> Set d_k = 64 without division (weights almost 0/1). Drag one vector so that “cuts” again looks at TWO words, each with a weight above 0.3.",
    "stan": "weights of “cuts”: {{wiersz_txt}}",
    "ok": "With a saturated softmax, the weight is shared only by words with an almost IDENTICAL score. A small difference is enough and one word takes everything again.",
    "podpowiedz": "Put the “knife” arrowhead exactly on the “cuts” arrowhead."
   },
   {
    "tresc": "<b>C.</b> Two words have scores 0 and ln 3 ≈ 1.0986. What is the weight of the second word after softmax?",
    "wyjasnienie": "e⁰ = 1 and e^(ln 3) = 3. Weight = 3 / (1 + 3) = 0.75.",
    "podpowiedz": "Softmax: e^s for each word, then divide by the sum."
   }
  ]
 },
 "metoda-ml-nms": {
  "zajawka": "boxes from a detector: IoU = overlap / union area, and NMS, which keeps one box per object (the iou_threshold)",
  "lead": "An object detector (e.g. YOLO) draws several similar boxes around one cat, each with a confidence from 0 to 1. We want one box per object. NMS keeps the most confident box and removes those that overlap it too much. IoU measures what “too much” means.",
  "przewidz": {
   "pytanie": "Boxes #0 and #1 overlap by about 60% (IoU ≈ 0.59). At which iou_threshold will NMS keep BOTH?",
   "opcje": [
    "at the threshold 0.5",
    "at the threshold 0.6",
    "at none"
   ],
   "wyjasnienie": "IoU(#0, #1) = {{iou|3}}. NMS removes a box when the IoU is LARGER than the threshold. At the threshold 0.6 box #1 stays, and at 0.5 it disappears. A higher threshold = more boxes stay."
  },
  "obraz_tytul": "change the threshold and the pair of boxes; drag the boxes",
  "obraz_opis": "A photo with a cat and a mug, five boxes from a detector: solid ones stay after NMS, dashed ones are removed; the gold rectangle is the overlap of the chosen pair",
  "podpis": "<b class=\"k-niebieski\">Blue</b> boxes are the cat, <b class=\"k-pomaranczowy\">orange</b> ones the mug. A solid line = the box stays after NMS, grey dashed = NMS removed it. The <b class=\"k-zloty\">gold area</b> is the overlap of the chosen pair, and the light blue background is their union. Drag a box by its middle, and change its size with the small square in the corner.",
  "kontrolki": [
   null,
   {
    "etykieta": "IoU of the pair",
    "opcje": [
     [
      "#0 and #1"
     ],
     [
      "#0 and #2"
     ],
     [
      "#3 and #4"
     ],
     [
      "#0 and #3"
     ]
    ]
   },
   {
    "etykieta": "↺ back to the start"
   }
  ],
  "liczby": [
   {
    "pod": "{{wsp}} / {{suma}} (overlap / union area)"
   },
   {
    "et": "box areas",
    "w": "{{pa}} and {{pb}}",
    "pod": "overlap {{wsp}}"
   },
   {
    "et": "kept after NMS",
    "w": "{{n_zost}} of 5"
   },
   {
    "et": "removed"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>One box per object:</b> kept {{zost_opis}}. At the threshold {{prog}} NMS removed all the copies."
    },
    {
     "tekst": "<b>Copies are left:</b> {{zost_opis}}. Boxes of the same object overlap less than {{prog}}, so NMS did not remove them."
    },
    {
     "tekst": "<b>A whole object disappeared:</b> only {{zost_opis}} are left. Boxes of different objects overlap more than the threshold {{prog}}, so NMS took them for copies."
    }
   ],
   "akapity": [
    "<b>IoU.</b> You take the area of the overlap of two boxes and divide it by the area of their union (everything they cover together). For #{{a}} and #{{b}}: {{wsp}} / {{suma}} = {{iou|3}}. 1 = identical boxes, 0 = no common area.",
    "<b>Union area.</b> The box areas are {{pa}} and {{pb}}. The overlap would be counted twice in them, so you subtract it once: {{pa}} + {{pb}} − {{wsp}} = {{suma}}.",
    "<b>NMS step by step.</b> You order the boxes from the most confident: {{kolejka_txt}}. You take the first one and remove those whose IoU with it is larger than {{prog}}. Then the next of the remaining ones, and so on. Removed: {{usun_opis}}.",
    "<b>Threshold.</b> A low threshold removes more, even the boxes of two objects standing close together. A high threshold leaves double boxes. Typically 0.45–0.7 is used."
   ]
  },
  "biblioteka": {
   "intro": "In PyTorch NMS is one function, <code>torchvision.ops.nms</code>. There is no torch in the browser, so here is the same algorithm in NumPy — the IoU of one box with many at once:",
   "kod": "import numpy as np\n\nboxes = np.array({{ramki_txt}})  # x1, y1, x2, y2  #@x\nscores = np.array({{wyniki_txt}})  # detector confidence\nthreshold = {{prog_py}}  #@prog\n\ndef area(r):\n    return (r[..., 2] - r[..., 0]) * (r[..., 3] - r[..., 1])\n\ndef iou(a, rest):  #@iou\n    width = np.minimum(a[2], rest[:, 2]) - np.maximum(a[0], rest[:, 0])\n    height = np.minimum(a[3], rest[:, 3]) - np.maximum(a[1], rest[:, 1])\n    common = np.clip(width, 0, None) * np.clip(height, 0, None)  #@wsp\n    return common / (area(a) + area(rest) - common)  #@suma iou\n\nqueue = np.argsort(-scores)  # most confident first  #@kol\nkept = []\nwhile queue.size > 0:\n    best = queue[0]  #@zost\n    kept.append(int(best))  #@zost\n    rest = queue[1:]\n    queue = rest[iou(boxes[best], boxes[rest]) <= threshold]  #@usun prog\nprint(\"kept:\", kept)  #@zost\n#> kept: {{zost_txt}}\nprint(f\"IoU({{a}}, {{b}}) = {iou(boxes[{{a}}], boxes[[{{b}}]])[0]:.3f}\")  #@iou\n#> IoU({{a}}, {{b}}) = {{iou|3}}",
   "opis": "In PyTorch: <code>torchvision.ops.nms(torch.tensor(boxes, dtype=torch.float), torch.tensor(scores), iou_threshold={{prog_py}})</code> returns the numbers of the boxes that stay, most confident first. The function <code>torchvision.ops.box_iou(A, B)</code> gives the whole IoU table at once. For several classes (cat separately, mug separately) there is <code>batched_nms</code>. In YOLO from Ultralytics the same threshold is <code>model.predict(photo, iou=0.7)</code>."
  },
  "wzor": {
   "intro": "IoU of two boxes (x1, y1) – (x2, y2) and the NMS rule:",
   "tex": [
    null,
    null,
    "\\cz{usun}{\\text{remove } B}\\ \\text{ if }\\ \\mathrm{IoU}(A, B) > \\cz{prog}{\\text{threshold}} = {{prog}}\\ \\text{ and } A \\text{ is more confident}"
   ],
   "legenda": [
    [
     null,
     null,
     "box: top left and bottom right corner"
    ],
    [
     null,
     null,
     "area of the overlap (gold)"
    ],
    [
     null,
     null,
     "union area: everything they cover together (light blue)"
    ],
    [
     null,
     null,
     "from 0 (apart) to 1 (the same boxes)"
    ],
    [
     null,
     "threshold"
    ],
    [
     null,
     null,
     "a box that stays (solid line)"
    ],
    [
     null,
     null,
     "a removed box (dashed)"
    ],
    [
     null,
     null,
     "order: from the highest confidence"
    ]
   ],
   "python": "def iou(a, b):  #@iou\n    width = min(a[2], b[2]) - max(a[0], b[0])  #@wsp\n    height = min(a[3], b[3]) - max(a[1], b[1])  #@wsp\n    common = max(0, width) * max(0, height)  #@wsp\n    area_a = (a[2] - a[0]) * (a[3] - a[1])\n    area_b = (b[2] - b[0]) * (b[3] - b[1])\n    union = area_a + area_b - common  #@suma\n    return common / union  #@iou\n\nboxes = {{ramki_txt}}  #@x\nscores = {{wyniki_txt}}\nthreshold = {{prog_py}}  #@prog\nqueue = sorted(range(len(boxes)), key=lambda i: -scores[i])  #@kol\nkept = []\nfor i in queue:\n    if all(iou(boxes[i], boxes[j]) <= threshold for j in kept):  #@usun prog\n        kept.append(i)  #@zost\nprint(f\"IoU({{a}}, {{b}}) = {iou(boxes[{{a}}], boxes[{{b}}]):.3f}\")  #@iou\n#> IoU({{a}}, {{b}}) = {{iou|3}}\nprint(\"kept:\", kept)  #@zost\n#> kept: {{zost_txt}}",
   "po": "A box stays when its IoU with EVERY already kept box is not larger than the threshold. Removed boxes do not remove anyone. This is the same rule as in <code>torchvision.ops.nms</code>."
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>Low threshold (below 0.3):</b> NMS removes even boxes that overlap only a little. Two people standing next to each other may end up with one box."
    },
    {
     "html": "<b>Medium threshold (0.3–0.7):</b> usually copies of the same object disappear, and neighbouring objects stay. Most often 0.45–0.7 is used. Defaults: 0.5 in Faster R-CNN (<code>box_nms_thresh</code>), 0.7 in YOLO from Ultralytics."
    },
    {
     "html": "<b>High threshold (from 0.75):</b> NMS removes only almost identical boxes. The result shows double boxes around one object."
    }
   ],
   "praktyka": "<b>In detection practice:</b> IoU is also used to evaluate a model: a box is a hit when its IoU with the true box is ≥ 0.5 (mAP@0.5). The same formula works for masks in segmentation (common pixels / union pixels). Before NMS, boxes with low confidence are dropped (<code>conf</code> or <code>box_score_thresh</code>)."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> On the starting boxes, find the LARGEST threshold at which exactly one box per cat and one per mug stay.",
    "stan": "threshold {{prog}} · kept: {{zost_opis}}",
    "ok": "At 0.5 all copies have an IoU above the threshold (the smallest: #0 and #2 = 0.510). At 0.55 box #2 already comes back.",
    "podpowiedz": "Move the threshold up from 0.3 and watch when the first copy comes back."
   },
   {
    "tresc": "<b>B.</b> At the threshold 0.5, choose the pair “#3 and #4” and drag the mug box #4 so that NMS does NOT remove it, but it still overlaps box #3.",
    "stan": "IoU(#3, #4) = {{iou|3}} · kept: {{zost_opis}}",
    "ok": "A box survives when its IoU with every kept box is at most 0.5 — it may overlap, just not too much.",
    "podpowiedz": "Move #4 to the right or down and watch the IoU."
   },
   {
    "tresc": "<b>C.</b> Two 10×10 boxes overlap in a 5×10 strip. What is the IoU?",
    "wyjasnienie": "Overlap 5 · 10 = 50. Union area 100 + 100 − 50 = 150. IoU = 50 / 150 ≈ 0.333 — even though the boxes cover half of each other!",
    "podpowiedz": "First the overlap, then area1 + area2 − overlap."
   }
  ]
 }
};
