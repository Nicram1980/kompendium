@echo off
setlocal
cd /d "%~dp0"
title Kompendium Python DA ML

call :szukaj_pythona
if not defined PYCMD goto brak_pythona

rem --- Python jest. Czy sa dodatki do funkcji z Claude (Node.js + Claude Code)? ---
set "BRAKI="
where node >nul 2>nul || set "BRAKI=%BRAKI% Node.js"
where claude >nul 2>nul || set "BRAKI=%BRAKI% Claude-Code"
if defined BRAKI if not exist "logi\nie-pytaj-o-dodatki.txt" call :proponuj_dodatki

%PYCMD% start_kompendium.py
if errorlevel 1 (
  echo.
  echo Cos poszlo nie tak - opis bledu jest powyzej. Zrob zrzut tego okna i dolacz go do zgloszenia (przycisk Opinia na stronie).
  pause
)
exit /b

rem =====================================================================
:szukaj_pythona
set "PYCMD="
python -c "import sys; sys.exit(0 if sys.version_info >= (3, 8) else 1)" >nul 2>nul && set "PYCMD=python"
if not defined PYCMD py -3 -c "import sys" >nul 2>nul && set "PYCMD=py -3"
exit /b

:odswiez_path
rem po instalacji: wczytaj nowy PATH z rejestru (bez restartu okna)
for /f "usebackq delims=" %%P in (`powershell -NoProfile -Command "[Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')"`) do set "PATH=%%P"
exit /b

:proponuj_dodatki
echo.
echo  Brakuje dodatkow do funkcji z Claude:%BRAKI%
echo  (Generuj zadanie z AI, Pomoz z kodem, ocena rozwiazan). Reszta strony dziala bez nich.
echo  Uwaga: Claude Code wymaga WLASNEGO platnego konta Claude (np. plan Pro).
where winget >nul 2>nul || (echo  Instrukcja recznej instalacji: plik WYMAGANIA.txt & echo. & exit /b)
choice /c TNX /m "Zainstalowac je teraz automatycznie? (T = tak, N = nie teraz, X = nie pytaj wiecej)"
if errorlevel 3 (
  if not exist logi mkdir logi
  echo nie pytaj> "logi\nie-pytaj-o-dodatki.txt"
  exit /b
)
if errorlevel 2 exit /b
call :instaluj_dodatki
exit /b

:instaluj_dodatki
where node >nul 2>nul || winget install -e --id OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements
where claude >nul 2>nul || winget install -e --id Anthropic.ClaudeCode --accept-source-agreements --accept-package-agreements
call :odswiez_path
where claude >nul 2>nul && (
  echo.
  echo  Claude Code zainstalowany. Otwieram osobne okno: nie wpisuj tam nic, tylko zaloguj sie kontem Claude.
  echo  Po zalogowaniu zamknij tamto okno - strona i tak startuje dalej.
  start "Logowanie do Claude" cmd /k claude
)
exit /b

rem =====================================================================
:brak_pythona
echo ======================================================================
echo   NA TYM KOMPUTERZE NIE MA PYTHONA
echo   (albo jest tylko skrot ze Sklepu Microsoft, ktory udaje Pythona)
echo ======================================================================
echo.
echo  Bez niego strona dziala tylko w trybie ograniczonym (czytanie, "Uruchom", suwaki).
echo.
where winget >nul 2>nul || goto bez_wingeta
choice /c TN /m "Zainstalowac teraz automatycznie Pythona, Node.js i Claude Code (ok. 5 min, internet)? (T/N)"
if errorlevel 2 goto tryb_ograniczony
winget install -e --id Python.Python.3.12 --scope user --accept-source-agreements --accept-package-agreements
call :instaluj_dodatki
call :odswiez_path
call :szukaj_pythona
if not defined PYCMD (
  echo.
  echo  Python zainstalowany, ale to okno go jeszcze nie widzi. Zamknij je i uruchom START-Kompendium ponownie.
  pause
  exit /b
)
echo.
echo  Gotowe - startuje strone w pelnym trybie.
%PYCMD% start_kompendium.py
exit /b

:bez_wingeta
echo  JAK TO NAPRAWIC (ok. 5 minut):
echo    1. Wejdz na  https://www.python.org/downloads/  i pobierz Pythona 3.12
echo    2. W instalatorze ZAZNACZ na dole: "Add python.exe to PATH", potem "Install Now"
echo    3. Uruchom ten plik (START-Kompendium) jeszcze raz
echo  Dla funkcji z Claude: patrz plik WYMAGANIA.txt
echo.

:tryb_ograniczony
choice /c TN /m "Otworzyc strone teraz w trybie ograniczonym (T = tak, N = nie)"
if errorlevel 2 exit /b
start "" "%~dp0index.html"
echo.
echo Strona otwarta. To okno mozesz zamknac.
pause
