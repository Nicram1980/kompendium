#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Tworzy szkielet projektu Data Science na DYSKU (potem możesz go wysłać na GitHub).

Użycie (w konsoli, w folderze, gdzie ma powstać projekt):
    python nowy_projekt.py moj_projekt
albo dwuklik — zapyta o nazwę.
"""
import os, sys, subprocess

STRUKTURA = {
    "data/raw": "surowe dane — NIGDY ich nie zmieniaj (tylko czytaj)",
    "data/processed": "dane po czyszczeniu (tworzone przez kod)",
    "notebooks": "notatniki Jupyter — eksploracja, eksperymenty (01_eda.ipynb, 02_model.ipynb…)",
    "src": "kod wielokrotnego użytku (funkcje: wczytanie, czyszczenie, cechy)",
    "models": "zapisane modele (.joblib)",
    "reports/figures": "wykresy i raporty do pokazania",
}
GITIGNORE = """# dane i modele nie trafiają do Git (duże, czasem poufne)
data/
models/
# środowisko i śmieci
.venv/
venv/
__pycache__/
.ipynb_checkpoints/
.env
.DS_Store
"""


def main():
    nazwa = sys.argv[1] if len(sys.argv) > 1 else input("Nazwa projektu (bez spacji): ").strip()
    if not nazwa:
        print("Brak nazwy."); return
    if os.path.exists(nazwa):
        print("Folder", nazwa, "już istnieje — nic nie zmieniam."); return
    for folder, opis in STRUKTURA.items():
        os.makedirs(os.path.join(nazwa, folder))
        with open(os.path.join(nazwa, folder, ".gitkeep"), "w") as f:
            f.write("")   # pusty plik, żeby Git zapamiętał pusty folder
    with open(os.path.join(nazwa, ".gitignore"), "w", encoding="utf-8") as f:
        f.write(GITIGNORE)
    with open(os.path.join(nazwa, "requirements.txt"), "w", encoding="utf-8") as f:
        f.write("numpy\npandas\nmatplotlib\nseaborn\nscikit-learn\nscipy\njupyter\n")
    with open(os.path.join(nazwa, "README.md"), "w", encoding="utf-8") as f:
        f.write(f"# {nazwa}\n\n**Pytanie:** (co chcę sprawdzić / przewidzieć)\n\n**Dane:** (skąd, co znaczy jeden wiersz)\n\n## Struktura\n"
                + "".join(f"- `{k}/` — {v}\n" for k, v in STRUKTURA.items())
                + "\n## Uruchomienie\n```\npython -m venv .venv\n.venv\\Scripts\\activate        (Windows)\npip install -r requirements.txt\njupyter notebook\n```\n")
    print("✓ Utworzono", os.path.abspath(nazwa))
    try:
        subprocess.run(["git", "init"], cwd=nazwa, check=True, capture_output=True)
        print("✓ git init — repozytorium gotowe (dodaj zdalne na GitHub: git remote add origin <adres>)")
    except Exception:
        print("○ Git nie jest zainstalowany — pomiń albo zainstaluj Git i wpisz: git init")


if __name__ == "__main__":
    main()
    if len(sys.argv) <= 1:
        input("\nEnter — zamknij")
