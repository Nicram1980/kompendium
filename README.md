# Kompendium — Python · Analiza danych · Machine Learning

Interaktywna strona do nauki: hasła z działającymi przykładami (Python w przeglądarce), suwaki „co jeśli”, zadania i Laboratorium z wzorami do przeciągania.

🌐 **Bez instalowania:** https://nicram1980.github.io/kompendium/ — czytanie, przykłady, suwaki i zadania działają od razu w przeglądarce (komputer lub tablet).

👉 **Na początek:** po pierwszym uruchomieniu strona otworzy ekran **„Zacznij tutaj”** — 9 kroków od pytania do decyzji, z odsyłaczami do haseł i zadań. Później jest pod zakładką „Zacznij tutaj”.

## Jak pobrać kompendium na komputer

Wybierz jeden sposób.

**1. ZIP (najprościej)**
1. Na tej stronie zielony przycisk **Code** → **Download ZIP**.
2. Rozpakuj plik.
3. W rozpakowanym folderze dwuklik `START-Kompendium.bat` (Mac: `START-Kompendium.command`).

Minus: nową wersję trzeba pobrać od nowa (znowu Download ZIP).

**2. GitHub Desktop (bez wpisywania poleceń)**
1. Zainstaluj [GitHub Desktop](https://desktop.github.com/) i zaloguj się na swoje konto GitHub.
2. **File** → **Clone repository** → wybierz `kompendium` (zakładka URL: `Nicram1980/kompendium`) → **Clone**.
3. W pobranym folderze dwuklik `START-Kompendium.bat` (Mac: `START-Kompendium.command`).

Nowa wersja: dwuklik `POBIERZ-NOWA-WERSJE.bat` (Mac: `POBIERZ-NOWA-WERSJE.command`) w pobranym folderze. **Pull origin** w GitHub Desktop nie zadziała, bo repo trzyma zawsze tylko ostatnią wersję.

**3. Terminal**

    git clone https://github.com/Nicram1980/kompendium
    cd kompendium
    START-Kompendium.bat     (Mac: ./START-Kompendium.command)

Nowa wersja: dwuklik `POBIERZ-NOWA-WERSJE.bat` (Mac: `POBIERZ-NOWA-WERSJE.command`) albo w terminalu `git fetch origin` i `git reset --hard origin/main`. Repo trzyma zawsze tylko ostatnią wersję (bez historii), więc samo `git pull` nie zadziała.

Po pobraniu nowej wersji: zamknij i otwórz START-Kompendium, w przeglądarce Ctrl+F5.

## Jak uruchomić
- Windows: dwuklik `START-Kompendium.bat`; macOS: `START-Kompendium.command`; Linux: `./START-Kompendium.sh`.
- Potrzebny jest Python 3 (szczegóły w `WYMAGANIA.txt`). Strona otwiera się sama pod adresem http://localhost:8000.
- Co jest zainstalowane, a czego brakuje, strona pokazuje w: Pracownia → Ten komputer.

## Co wymaga Claude
Trzy funkcje w Pracowni mają oznaczenie „wymaga Claude”: generowanie nowych zadań, „Pomóż z kodem” i ocena rozwiązania. Reszta strony działa bez tego, także losowanie gotowych zadań i „✅ Sprawdź wynik”.

1. Potrzebne jest **własne** płatne konto Claude (np. plan Pro).
2. Otwórz kompendium przez **START-Kompendium**. W Windows sam zaproponuje instalację Node.js i Claude Code; Mac / Linux: kroki w `WYMAGANIA.txt`.
3. W terminalu wpisz `claude`, zaloguj się i uruchom START-Kompendium ponownie.

## Dane
Źródła i licencje wszystkich zbiorów: [ZBIORY-DANYCH.md](ZBIORY-DANYCH.md).

## Licencja
[CC BY-NC-SA 4.0](LICENSE): za darmo do nauki własnej, dla uczniów, studentów, nauczycieli oraz szkół i uczelni na zajęciach bezpłatnych dla uczestników. Płatne kursy, szkolenia i inne użycie komercyjne — po kontakcie: marcin.bem1@gmail.com. Gotowych zmian w kodzie (pull request) nie przyjmuję; pomysły i błędy zgłaszaj przyciskiem **💬 Opinia** (przez GitHub albo e-mailem, bez konta).
