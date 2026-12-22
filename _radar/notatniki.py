#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
NOTATNIKI (3K czat 3, 19.11.2026) — każdy ciemny blok <pre class="kod-statyczny uruchamialny"> (Keras / PyTorch / TF)
dostaje notatnik .ipynb w folderze notatniki/ (do Google Colab / Jupytera) + spis data/notatniki.js.

Strona (js/uruchom-u-mnie.js) rozpoznaje blok po odcisku kodu (FNV-1a z tekstu bloku, ten sam w JS i tu):
  window.NOTATNIKI = { colab: "właściciel/repo" albo "", galaz: "main", bloki: { "<odcisk>": "notatniki/x.ipynb" } }
Przycisk „☁ Otwórz w Colab” z bezpośrednim adresem działa dopiero, gdy COLAB_REPO wskazuje PUBLICZNE repo
(Colab nie otworzy pliku z prywatnego). Do tego czasu strona daje „📋 Kopiuj kod i otwórz Colab” + „⬇ notatnik .ipynb”.

Uruchamiane z generuj_manifest.py (przy każdej zmianie treści) — notatniki zawsze zgodne z blokami.
Samodzielnie:  python _radar/notatniki.py            (zapis)
               python _radar/notatniki.py --sprawdz  (bez zapisu; kod 1, gdy coś nieaktualne — dla testy_ci.py)
"""
import glob, html, json, os, re, sys

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
COLAB_REPO = ""          # ← przy wydaniu wersji publicznej, np. "Nicram1980/kompendium" (repo PUBLICZNE)
COLAB_GALAZ = "main"
FOLDER = "notatniki"
SPIS = os.path.join("data", "notatniki.js")

PRE = re.compile(r'<pre class="kod-statyczny uruchamialny">(.*?)</pre>', re.S)


def odcisk(kod):
    """FNV-1a 32 bit po jednostkach UTF-16 — identycznie jak odcisk() w js/uruchom-u-mnie.js."""
    h = 0x811C9DC5
    b = kod.encode("utf-16-le")
    for i in range(0, len(b), 2):
        h ^= b[i] | (b[i + 1] << 8)
        h = (h * 0x01000193) & 0xFFFFFFFF
    return format(h, "08x")


def tekst_bloku(wnetrze):
    """To, co przeglądarka da jako pre.textContent (bez znaczników, encje rozkodowane), z obciętymi brzegami."""
    return html.unescape(re.sub(r"<[^>]+>", "", wnetrze)).replace("\r", "").strip()


def wczytaj_komorki(plik):
    t = open(plik, encoding="utf-8").read()
    try:
        a = t.index("...[") + 3
        b = t.rindex("]") + 1
        return json.loads(t[a:b])
    except Exception:
        return []


def czysty(s):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", s or ""))).strip()


def bloki():
    """[(id hasła, tytuł hasła, opis bloku, kod)] — w kolejności plików i haseł."""
    wyn = []
    for plik in sorted(glob.glob(os.path.join(SITE, "data", "kompendium", "**", "*.js"), recursive=True)):
        if "uruchamialny" not in open(plik, encoding="utf-8").read():
            continue
        for c in wczytaj_komorki(plik):
            tytul = czysty(c.get("nazwa") or c.get("title") or c.get("id"))
            for pole, v in c.items():
                if not isinstance(v, str) or "kod-statyczny uruchamialny" not in v:
                    continue
                for m in PRE.finditer(v):
                    przed = v[max(0, m.start() - 600):m.start()]
                    op = re.findall(r'<p class="lok-opis">(.*?)</p>\s*$', przed, re.S)
                    wyn.append((c.get("id"), tytul, czysty(op[0]) if op else "", tekst_bloku(m.group(1))))
            # 20.11 „jeden kod”: blok Keras / PyTorch pod własnym przyciskiem obok 🎛 Pokrętła (inne_kody z lokalny: true)
            for k in c.get("inne_kody") or []:
                if k.get("lokalny") and k.get("uruchamialny") and k.get("kod"):
                    wyn.append((c.get("id"), tytul, czysty((k.get("opis") or "") + ". " + (k.get("znaczy") or k.get("opis_pod") or "")).strip(" ."), k["kod"].replace("\r", "").strip()))
                pe = k.get("pelny") or {}   # 20.11 naprawa: „Pełny przykład (cały program)” pod tym samym przyciskiem
                if k.get("lokalny") and pe.get("uruchamialny") and pe.get("kod"):
                    wyn.append((c.get("id"), tytul, czysty((pe.get("opis_html") or "") + ". " + (pe.get("znaczy") or pe.get("opis_pod") or "")).strip(" ."), pe["kod"].replace("\r", "").strip()))
    return wyn


# 17.12: jak dlaColab w js/uruchom-u-mnie.js — bibliotek, których nie ma w Colabie (ani często w Jupyterze), doinstaluje pierwsza linijka
COLAB_PIP = [("gensim", "gensim"), ("catboost", "catboost"), ("prophet", "prophet"), ("mlflow", "mlflow"),
             ("ultralytics", "ultralytics"), ("skimage", "scikit-image")]


def dla_colab(kod):
    import re
    pip = [p for m, p in COLAB_PIP if re.search(r"^\s*(?:from|import)\s+" + m + r"\b", kod, re.M)]
    if not pip or re.search(r"^\s*!pip install", kod, re.M):
        return kod
    return "!pip install -q " + " ".join(pip) + "\n\n" + kod


def notatnik(tytul, opis, kod):
    md = ["# " + tytul + "\n"]
    if opis:
        md.append("\n" + opis + "\n")
    md.append("\nPrzykład z kompendium Python · Analiza danych · ML. W Google Colab Keras, TensorFlow i PyTorch są już "
              "zainstalowane — kliknij ▶ przy komórce z kodem (albo Środowisko wykonawcze → Uruchom wszystko).\n")
    linie = dla_colab(kod).split("\n")
    zrodlo = [l + "\n" for l in linie[:-1]] + [linie[-1]]
    return {
        "cells": [
            {"cell_type": "markdown", "metadata": {}, "source": md},
            {"cell_type": "code", "execution_count": None, "metadata": {}, "outputs": [], "source": zrodlo},
        ],
        "metadata": {"colab": {"provenance": []}, "kernelspec": {"display_name": "Python 3", "name": "python3"},
                     "language_info": {"name": "python"}},
        "nbformat": 4, "nbformat_minor": 0,
    }


def zbuduj():
    """{ścieżka względna: treść} + treść spisu."""
    pliki, mapa, uzyte = {}, {}, {}
    for cid, tytul, opis, kod in bloki():
        h = odcisk(kod)
        if h in mapa:
            continue                                  # ten sam kod w dwóch miejscach → jeden notatnik
        nr = uzyte[cid] = uzyte.get(cid, 0) + 1
        nazwa = re.sub(r"[^a-z0-9-]+", "-", (cid or "blok").lower()).strip("-") + ("" if nr == 1 else "-" + str(nr))
        rel = FOLDER + "/" + nazwa + ".ipynb"
        pliki[rel] = json.dumps(notatnik(tytul, opis, kod), ensure_ascii=False, indent=1) + "\n"
        mapa[h] = rel
    spis = ("// GENEROWANY przez _radar/notatniki.py — nie edytować ręcznie. Notatniki .ipynb ciemnych bloków Keras / PyTorch (3K).\n"
            "window.NOTATNIKI = " + json.dumps({"colab": COLAB_REPO, "galaz": COLAB_GALAZ, "bloki": mapa}, ensure_ascii=False, indent=1) + ";\n")
    return pliki, spis


def main():
    sprawdz = "--sprawdz" in sys.argv
    pliki, spis = zbuduj()
    folder = os.path.join(SITE, FOLDER)
    stare = {FOLDER + "/" + os.path.basename(p) for p in glob.glob(os.path.join(folder, "*.ipynb"))}
    zle = []
    for rel, tresc in pliki.items():
        p = os.path.join(SITE, rel)
        if not os.path.exists(p) or open(p, encoding="utf-8").read() != tresc:
            zle.append(rel)
    zbedne = sorted(stare - set(pliki))
    p_spis = os.path.join(SITE, SPIS)
    spis_zly = not os.path.exists(p_spis) or open(p_spis, encoding="utf-8").read() != spis
    if sprawdz:
        if zle or zbedne or spis_zly:
            print(f"notatniki: NIEAKTUALNE — do zapisu {len(zle)}, zbędne {len(zbedne)}, spis {'zły' if spis_zly else 'ok'} "
                  "(uruchom: python _radar/notatniki.py)")
            return 1
        print(f"notatniki: OK ({len(pliki)} notatników)")
        return 0
    os.makedirs(folder, exist_ok=True)
    for rel in zle:
        with open(os.path.join(SITE, rel), "w", encoding="utf-8", newline="\n") as f:
            f.write(pliki[rel])
    for rel in zbedne:
        try:
            os.remove(os.path.join(SITE, rel))
        except OSError:
            pass                                       # bez prawa usuwania — zostaje, nikt go nie wskazuje
    if spis_zly:
        with open(p_spis, "w", encoding="utf-8", newline="\n") as f:
            f.write(spis)
    print(f"notatniki: {len(pliki)} (zapisane {len(zle)}, usunięte {len(zbedne)})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
