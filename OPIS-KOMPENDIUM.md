# Kompendium — Python · Analiza danych · Machine Learning

Opis projektu: czym jest, co potrafi, jak powstało i dokąd zmierza.
Stan: grudzień 2026.

## 1. Czym jest i od czego zacząć

Kompendium to interaktywna strona do nauki analizy danych i uczenia maszynowego w Pythonie.
Powstało z moich notatek z nauki DA/ML, przebudowanych w stronę, na której każdy przykład da się uruchomić i zmienić.

Strona odpowiada na trzy pytania:
- **Chcę zrozumieć** — zakładka Kompendium: teoria, Słownik pojęć, karty modeli, przewodniki.
- **Szukam narzędzia** — zakładka Leksykon: funkcja, metoda albo model z działającym kodem.
- **Chcę poćwiczyć** — Pracownia (zadania) i Laboratorium (Żywe wzory, Klockarnia, piaskownica).

**Od czego zacząć:** po pierwszym uruchomieniu otwiera się ekran **„Zacznij tutaj”**.
Prowadzi w 9 krokach od pytania do decyzji, z odsyłaczami do haseł i zadań.
Osoba, która dopiero zaczyna, ma osobną drogę: instalacja → pierwsze kroki w Klockarni.

Cała strona działa w dwóch językach — przełącznik **PL | EN** w prawym górnym rogu.

### W liczbach
| co | ile |
|---|---|
| hasła w Leksykonie (każde z panelem „Co jeśli…”) | 997 |
| wszystkie wpisy (hasła, pojęcia, teoria, przewodniki) | 2369 |
| pojęcia w Słowniku pojęć | 330 |
| parametry i atrybuty w Słowniku parametrów | 732 + 171 |
| karty modeli | 30 |
| Żywe wzory | 43 |
| zadania w puli (bez AI) | 311 |
| hasła po angielsku | 2750 |
| odnośniki między wpisami (0 martwych) | 12 118 |

## 2. Co jest w środku i jak działa

### Hasło — jeden standard dla wszystkich
Każde hasło jest zbudowane tak samo:
1. **Sens prostymi słowami** — co to robi i po co, na małych danych.
2. **Jeden krótki kod**, który można od razu zmienić i uruchomić.
3. **Panel „Co jeśli…”** — pokrętła i 2–3 pułapki. Każda pułapka jest sprawdzona uruchomieniem, a jej przyczynę widać w kodzie.
4. **„Pod spodem”** — wzór, wersja w NumPy albo w czystym Pythonie.
5. **„Dalej”** — co robi się zaraz potem.

Na wierzchu widać tylko wizytówkę hasła i pokrętła. Opis, kod i tabele są zwinięte, a strona pamięta, co rozwinięto.

### Modele ML
- Każdy model ma własne hasło z **tabelą wszystkich parametrów i atrybutów** (★ ważne / czasem / rzadkie).
- Tabele są **odczytane z zainstalowanych bibliotek**, z wersją biblioteki przy tabeli — nie przepisane ręcznie.
- Przycisk **➕** w tabeli dopisuje parametr do kodu z wartością domyślną.
- **Wspólne wykresy** liczone z kodu użytkownika: granica decyzji (klasyfikacja), punkty z linią i R² (regresja), kolory grup (klasteryzacja), wynik „było → jest”.
- **Słownik parametrów** działa w obie strony: z parametru do wszystkich haseł, które go używają.
- **Karty modeli** odpowiadają na pytanie „czy to model dla mnie i jak myśli”. Hasło odpowiada na „jak go ustawić w kodzie”.
- Ścieżka nauki: pojęcie → karta → hasło → Żywy wzór → zadanie.

### Biblioteki
scikit-learn, pandas, NumPy, SciPy, statsmodels, matplotlib / seaborn, SQL (SQLite), XGBoost, LightGBM, CatBoost, Keras, PyTorch, torchvision, YOLO / SAM, Hugging Face, Prophet, MLflow, stable-baselines3.

### Python w przeglądarce i poza nią
- Przykłady liczy **Python w przeglądarce** (Pyodide). Ładuje się dopiero przy pierwszym uruchomieniu kodu, więc samo czytanie jest szybkie.
- Biblioteki, które nie działają w przeglądarce (Keras, PyTorch, XGBoost…), mają w panelach **prawdziwe wyniki policzone wcześniej** tą biblioteką.
- Własny kod z takich bibliotek liczy się przez **„▶ Uruchom u mnie”** (Python na komputerze) albo **„Otwórz w Colab”** / notatnik `.ipynb`.
- Strona sama sprawdza komputer. Gdy brakuje biblioteki, proponuje instalację jednym kliknięciem albo Colab.
- Błędy są tłumaczone na prosty język: numer linijki, „Literówka? Miało być `wynik`”, najbliższa nazwa kolumny albo parametru.

### Pracownia — zadania
- **Pula bez AI** — 311 zadań z własnymi danymi, także ML, sieci i dłuższe zadania „od brudnego eksportu do wniosku dla szefa”.
- Dwa osobne wybory: **poziom trudności** i **stopień pomocy** (4 stopnie, przełącznik w edytorze).
- Ocena **po efekcie** — liczy się wynik, a nie identyczny kod.
- **Generator zadań z Claude** (dla osób z własnym Claude Code): każde nowe zadanie jest sprawdzane jak pula — wzorcowe rozwiązanie uruchomione, stopnie pomocy zgodne z rozwiązaniem.

### Laboratorium
- **Żywe wzory** (43) — statystyka, regresja, klasyfikacja, sieci, teksty. Suwak zmienia dane, a rysunek i wynik zmieniają się na żywo. Obok kod biblioteki i czysty Python.
- **Klockarnia** — `def` i `class` składane z klocków, kod na żywo i wykonanie krok po kroku (pamięć funkcji, obiekty), z wyzwaniami.
- Kreator wykresów i piaskownica.

### Warsztat
Przewodniki krok po kroku, jeden temat na ekranie:
- **Git** — od pierwszego commitu do Pull Requestu.
- **Od modelu do użytkownika** — zapis modelu → FastAPI → testy → kontener Docker → chmura → monitoring i drift.

Wyniki komend pochodzą z prawdziwego uruchomienia, a typowe wpadki są w ramkach.

### Wyszukiwarka
- Słowa, literówki, synonimy PL / EN.
- **Szukanie po znaczeniu** — wektory tekstów (model multilingual-e5-small) policzone raz skryptem. Model działa tylko dla zapytania, bez bazy wektorowej.
- Tryb „wszystkie sposoby” i para „hasło + pojęcie ze Słownika”.

### Opinie
Przycisk **💬 Opinia** wysyła uwagę o całej stronie albo o haśle jako zgłoszenie na GitHubie. Bez klucza w stronie i bez danych osobowych.

## 3. Zaplecze — jak to zbudowano

Uczciwie o podziale pracy: **treść (opisy, przykłady, panele) pisze AI (Claude) na moje polecenie**.
Ja ustalam standard, decyduję i akceptuję każdy krok.
Żmudną część robią skrypty: szukają braków, składają, łączą i sprawdzają.

- **Repozytorium GitHub zamiast paczek.** Zmiany idą małymi krokami, każda z historią w gicie. Przy większej zmianie najpierw próbka na jednym haśle, potem całość.
- **Testy po każdym zapisie (GitHub Actions).** Składnia JS, duble, martwe linki, Słownik, „każdy model ma tabelę”, wyszukiwarka na zestawie zapytań testowych, ściany tekstu, znaczniki HTML.
- **Radar kodu.** Przegląda cały kod w Kompendium (AST) i wyciąga nazwy z bibliotek: funkcje, metody, parametry, atrybuty, modele. Sprawdza, czy każda ma opis, a braki trafiają na listę.
- **Tabele parametrów prosto z bibliotek** — sklearn, Keras, PyTorch, statsmodels, XGBoost, LightGBM, CatBoost, torchvision, ultralytics.
- **Generowane części.** Słownik parametrów, indeks wyszukiwarki (PL i EN), „Zobacz też”, spis treści, notatniki Colab, wektory wyszukiwarki.
- **Każdy przykład jest uruchamiany.** Wynik pod kodem pochodzi z prawdziwego uruchomienia. Panele „Co jeśli…” są testowane we wszystkich kombinacjach przełączników oraz w przeglądarce (Playwright: zrzuty, błędy JS i Pythona).
- **Kontrole przejrzystości.** Nazwy mówiące w kodzie, zdania do 30 słów, test ekranu przy dwóch szerokościach okna — wszystko liczone skryptem.
- **Strona bez serwera.** HTML / JS + Python w przeglądarce. Funkcje z AI idą przez lokalny most do Claude Code użytkownika.
- **Wersja angielska w osobnych plikach** obok polskiej, z automatyczną kontrolą (kod zgodny z polskim, brak polskich liter, liczby z kropką).

### Decyzje i dlaczego
- **Repozytorium i testy po każdej zmianie** — przy ponad 2000 wpisów ręczne sprawdzanie nie wystarcza.
- **Parametry z bibliotek, a nie przepisywane** — tabela nie zestarzeje się po cichu przy nowej wersji.
- **Pułapki tylko sprawdzone uruchomieniem** — liczby w opisach pochodzą z wydruku, nie z pamięci.
- **Najpierw sens, wzory na końcu** — strona ma być zrozumiała także dla osoby, która dopiero zaczyna.
- **Najpierw jeden standard, potem automat** — auto-autor ma naśladować gotowy standard, więc czeka, aż całość będzie w nim napisana.
- **Bramka akceptacji** — nic nie trafia na stronę bez decyzji człowieka.
- **Nie trenujemy własnego modelu językowego** — korzystamy z gotowego (Claude) i z małych modeli tam, gdzie wystarczą.

## 4. Plany (cel, jeszcze nie stan)

- **Auto-autor** — wyszukuje brakującą informację (tylko oficjalna dokumentacja bibliotek), przekształca ją w standard Kompendium i dodaje we właściwe miejsce. Dla modelu ML od razu całość: tabela, przykład, panel z pułapkami, Słownik, „Dalej”.
  Bramka: wpis czeka w poczekalni na akceptację, a wyszukiwarka po znaczeniu sprawdza, czy pojęcia naprawdę brak. Prototyp istnieje.
- **Model powtórek** — mały model przewiduje, które pojęcie dana osoba zapomni najszybciej, i podsuwa je do powtórki. Ruszy, gdy będzie wystarczająco danych.
- **Zbieranie danych — tylko lokalnie.** Wyniki zadań, czas, otwarte hasła, wyszukania, bez danych osobowych. Nic nie wysyła się samo. W Pracowni → „Twoja nauka” użytkownik widzi zapisy, może je wyczyścić albo wyłączyć, i sam decyduje, czy coś przekazać.
- Kolejne treści po opiniach: nowe pomysły w Klockarni („Znajdź błąd”), więcej wyników z chmury, warianty modeli, które dziś mają tylko wzmiankę.

## 5. Co zainstalować i co dzięki temu działa

| masz | działa |
|---|---|
| sama przeglądarka + internet | czytanie, wyszukiwarka, wszystkie panele „Co jeśli…”, uruchamianie przykładów (Python w przeglądarce), zadania z puli, Laboratorium |
| + Python 3 | start przez `START-Kompendium` (lokalny serwer), „▶ Uruchom u mnie” dla zwykłego Pythona |
| + Keras / TensorFlow / PyTorch (instalacja z poziomu strony) | własny kod sieci neuronowych na swoim komputerze; bez nich — Colab za darmo |
| + Node.js i własny Claude Code (konto Claude) | generator zadań z AI, pomoc z kodem, ocena rozwiązań |

Co jest zainstalowane, a czego brakuje, strona pokazuje w **Pracownia → 🔧 Ten komputer**.
Szczegóły: `WYMAGANIA.txt`.

## Licencja
[CC BY-NC-SA 4.0](LICENSE) — za darmo do nauki własnej i na zajęciach bezpłatnych dla uczestników.
Płatne kursy, szkolenia i inne użycie komercyjne — po kontakcie z autorem (adres w pliku `LICENSE`).

Autor: Marcin Bętkowski (GitHub: Nicram1980).
