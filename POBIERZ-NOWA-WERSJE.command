#!/bin/bash
# Pobiera najnowsza wersje Kompendium z GitHuba (Mac / Linux).
cd "$(dirname "$0")" || exit 1
echo "Jesli strona Kompendium jest uruchomiona - zamknij jej okno przed pobraniem."
if git fetch origin && git reset --hard origin/main; then
  echo ""
  echo "GOTOWE. Uruchom START-Kompendium, w przegladarce Cmd+Shift+R."
else
  echo ""
  echo "BLAD: pobranie sie nie udalo (szczegoly wyzej)."
fi
read -r -p "Nacisnij Enter, aby zamknac..." _
