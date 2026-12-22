# -*- coding: utf-8 -*-
"""
GŁÓWNE HASŁO POJĘCIA (19.11.2026, wyszukiwarka — para „hasło + pojęcie”).
Pojęcie Słownika linkuje do wielu haseł (pole `pow`, kolejność = kolejność linków w tekście). Para w wyszukiwarce
ma brać hasło GŁÓWNE („Średnia” → .mean(), nie np.nanmean), więc każde pojęcie dostaje pole `gl`:
  1) RECZNIE (niżej) — gdy automat wybiera źle; None = pojęcie bez jednego głównego hasła (para bierze najlepiej pasujące);
  2) automat — wspólne słowa tytułu i synonimów pojęcia z tytułem / synonimami hasła, premia za krótki tytuł-kod
     (`.mean()`, `np.std(x, ddof)`) i podstawowe hasła pd / np / st / py, kara za idiomy Słownika.
Wołane z generuj_manifest.py tuż przed zapisem data/index-wyszukiwarki.js.
"""
import re
import unicodedata

RECZNIE = {
    "pojecie-odchylenie-standardowe": "metoda-pd-std",
    "pojecie-macierz": "metoda-metody-tworzenia-tablic-1",
    "pojecie-agregacja": "metoda-pd-sum",
    "pojecie-sortowanie": "metoda-pandas-leksykon-dodatkowe-10",
    "pojecie-regresja": "metoda-ml-regresja-liniowa-baseline-api-1",
    "pojecie-precyzja-czulosc": "metoda-ml-confusion-matrix-metryki-3",
    "pojecie-overfitting": "metoda-ml-generalizacja-cv-leakage-4",
    "pojecie-metryka": None,
    "pojecie-autoenkoder": None,
    "pojecie-few-shot": None,
    "pojecie-liczba-zespolona": None,
}


def _fold(s):
    s = unicodedata.normalize("NFD", (s or "").lower())
    return "".join(c for c in s if unicodedata.category(c) != "Mn").replace("ł", "l")


def _toks(s):
    return [w[:5] for w in re.findall(r"[a-z0-9_]+", _fold(s)) if len(w) >= 3]


def _ocena(P, H):
    pt = set(_toks((P.get("tytul") or "") + " " + (P.get("synonimy") or "").replace("|", " ")))
    ht = set(_toks((H.get("tytul") or "") + " " + (H.get("synonimy") or "").replace("|", " ")))
    s = 2 * len(pt & ht)
    if re.search(r"[.(]", H.get("tytul") or "") and len(re.findall(r"[A-Za-z_]+", H.get("tytul") or "")) <= 4:
        s += 1.5
    if re.match(r"metoda-(pd|np|st|py)-", H["id"]):
        s += 0.7
    if "idiomy" in H["id"] or "slownik" in H["id"]:
        s -= 2
    return s


def dodaj_gl(indeks):
    """Dopisuje `gl` (id głównego hasła) pojęciom z polem `pow`; zwraca liczbę pojęć z `gl`."""
    by = {w["id"]: w for w in indeks}
    n = 0
    for w in indeks:
        pw = [x for x in (w.get("pow") or []) if x in by]
        if not pw:
            continue
        if w["id"] in RECZNIE:
            gl = RECZNIE[w["id"]]
            if gl is not None and gl not in pw:
                gl = None
        else:
            gl = max(pw, key=lambda x: (_ocena(w, by[x]), -pw.index(x)))
        if gl:
            w["gl"] = gl
            n += 1
    return n
