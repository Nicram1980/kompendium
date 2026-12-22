@echo off
rem Pobiera najnowsza wersje Kompendium z GitHuba.
rem Pliki przeliczane przez strone przy starcie sa zastepowane wersja z GitHuba (to normalne).
cd /d "%~dp0"
where git >nul 2>nul || (echo BLAD: nie znaleziono programu git. & pause & exit /b 1)
echo Jesli strona Kompendium jest uruchomiona - zamknij jej okno przed pobraniem.
git fetch origin
if errorlevel 1 (echo. & echo BLAD: nie udalo sie polaczyc z GitHubem. & pause & exit /b 1)
git reset --hard origin/main
if errorlevel 1 (echo. & echo BLAD: pobranie sie nie udalo. & pause & exit /b 1)
echo.
echo GOTOWE. Uruchom START-Kompendium, w przegladarce nacisnij Ctrl+F5.
pause
