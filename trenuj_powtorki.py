#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
trenuj_powtorki.py — ML#2. Buduje Twój model powtórek (spaced repetition)
z historii nauki zebranej przez stronę (Pracownia → Historia nauki → Eksportuj).

WEJŚCIE:  historia_nauki.json  (eksport z przeglądarki: {zdarzenia:[{ts,typ,id,tab,...}]})
WYJŚCIE:  data/model_powtorek.json  (per pojęcie: retencja + priorytet powtórki)
          + data/model_powtorek.js  (to samo, do wczytania w przeglądarce przez <script>)

JAK UŻYWAĆ (u siebie, jak przy embeddingach):
    1) W stronie: Pracownia → 📊 Historia nauki → „Eksportuj historię (JSON)".
    2) Wrzuć historia_nauki.json do folderu strony (obok index.html).
    3) python trenuj_powtorki.py
Odpalasz co jakiś czas — model douczy się z nowej historii (przyrostowo, na nowym pliku).

MODEL (etap teraz): reguła krzywej zapominania — retencja ≈ exp(-Δt / stabilność),
stabilność rośnie z liczbą ekspozycji (im częściej widziane, tym wolniej zapominane).
Priorytet powtórki = 1 - retencja (im wyżej, tym pilniej powtórzyć).
GDY dojdą wyniki recall (poprawnie/błędnie z trybu powtórek — przyszły krok), skrypt
przełączy się na wyuczony model sklearn (funkcja trenuj_model_sklearn niżej) — TWÓJ własny,
uczony na tym, jak Ty zapominasz.

TEST BEZ DANYCH:  python trenuj_powtorki.py --demo   (generuje sztuczną historię do sprawdzenia pipeline'u)
"""
import os, re, json, math, argparse, datetime, random

HIST_PATH = "historia_nauki.json"
INDEKS_PATH = "data/index-wyszukiwarki.js"
WY_JSON = "data/model_powtorek.json"
WY_JS = "data/model_powtorek.js"

# Typy zdarzeń traktowane jako „kontakt z pojęciem" (ekspozycja).
TYPY_EKSPOZYCJI = {"uruchom", "sprawdz", "rozwiazanie", "podglad-metoda", "szukaj-rozwin"}
# Waga rodzaju kontaktu (aktywne > bierne) — mocniejszy kontakt = lepsze utrwalenie.
WAGA_TYPU = {"sprawdz": 1.5, "rozwiazanie": 1.3, "uruchom": 1.2, "podglad-metoda": 1.0, "szukaj-rozwin": 0.7}

STABILNOSC_BAZA_DNI = 2.0   # po 1 kontakcie pojęcie „trzyma się" ~2 dni zanim retencja spadnie do 1/e


def wczytaj_indeks(path):
    """id -> {tytul, tab} z index-wyszukiwarki.js (do wyświetlania nazw powtórek)."""
    mapa = {}
    if not os.path.exists(path):
        return mapa
    tekst = open(path, encoding="utf-8").read()
    try:
        arr = json.loads(tekst[tekst.index("["): tekst.rindex("]") + 1])
        for w in arr:
            mapa[w.get("id")] = {"tytul": w.get("tytul", ""), "tab": w.get("tab", "")}
    except Exception:
        pass
    return mapa


def normalizuj_id(raw):
    """Sprowadź id zdarzenia do bazowego id komórki (usuwa prefiksy edytorów/wyjść)."""
    if not raw:
        return ""
    x = raw
    x = re.sub(r"^ws-code-", "", x)
    x = re.sub(r"^metoda-code-", "metoda-", x)
    x = re.sub(r"^out-", "", x)
    x = re.sub(r"-solution$", "", x)
    return x


def agreguj(zdarzenia, teraz_ms):
    """Per pojęcie: lista czasów kontaktu + ważona liczba ekspozycji + ostatni kontakt."""
    poz = {}
    for e in zdarzenia:
        if e.get("typ") not in TYPY_EKSPOZYCJI:
            continue
        pid = normalizuj_id(e.get("id"))
        if not pid:
            continue
        d = poz.setdefault(pid, {"czasy": [], "waga": 0.0, "tab": e.get("tab", ""), "typy": {}})
        ts = e.get("ts", teraz_ms)
        d["czasy"].append(ts)
        d["waga"] += WAGA_TYPU.get(e.get("typ"), 1.0)
        d["typy"][e.get("typ")] = d["typy"].get(e.get("typ"), 0) + 1
    return poz


def model_regula(poz, teraz_ms, indeks):
    """Krzywa zapominania: retencja ≈ exp(-Δt/stabilność); priorytet = 1 - retencja."""
    pozycje = []
    for pid, d in poz.items():
        czasy = sorted(d["czasy"])
        n_kontaktow = len(czasy)
        dni_od_ostatniej = max(0.0, (teraz_ms - czasy[-1]) / 86_400_000.0)
        # stabilność rośnie z ważoną liczbą kontaktów (log — malejący zysk kolejnych powtórek)
        stabilnosc = STABILNOSC_BAZA_DNI * (1.0 + math.log1p(d["waga"]))
        retencja = math.exp(-dni_od_ostatniej / stabilnosc)
        priorytet = round(1.0 - retencja, 4)
        meta = indeks.get(pid, {})
        pozycje.append({
            "id": pid,
            "tytul": meta.get("tytul", "") or pid,
            "tab": meta.get("tab", "") or d["tab"],
            "kontakty": n_kontaktow,
            "dni_od_ostatniej": round(dni_od_ostatniej, 2),
            "stabilnosc_dni": round(stabilnosc, 2),
            "retencja": round(retencja, 4),
            "priorytet": priorytet,
        })
    pozycje.sort(key=lambda p: p["priorytet"], reverse=True)
    return pozycje


def trenuj_model_sklearn(poz, zdarzenia):
    """PRZYSZŁOŚĆ: gdy w historii pojawią się WYNIKI recall (poprawnie/błędnie z trybu powtórek),
    tu trenujemy LogisticRegression: cechy (dni_od_ostatniej, liczba_kontaktów, śr. odstęp) → P(zapomnę).
    Teraz brak etykiet recall → zwracamy None i używamy reguły. Sygnatura gotowa do wpięcia."""
    etykiety = [e for e in zdarzenia if e.get("typ") == "recall" and "poprawnie" in e]
    if len(etykiety) < 30:
        return None
    # (Gdy dane będą: from sklearn.linear_model import LogisticRegression; zbuduj X,y z cech i dopasuj.)
    return None


def generuj_demo():
    """Sztuczna historia do testu pipeline'u (bez prawdziwych danych)."""
    teraz = int(datetime.datetime.now().timestamp() * 1000)
    dzien = 86_400_000
    pojecia = ["metoda-numpy-mnozenie-macierzy-1", "pojecie-mediana", "trik-stat-z-t-chi2",
               "metoda-sql-16-5", "pojecie-korelacja", "metoda-ml-regularyzacja-1"]
    typy = ["podglad-metoda", "uruchom", "sprawdz", "szukaj-rozwin"]
    zd = []
    random.seed(0)
    for p in pojecia:
        # różna liczba kontaktów i różna świeżość → różne priorytety
        for _ in range(random.randint(1, 6)):
            ts = teraz - random.randint(0, 20) * dzien
            zd.append({"ts": ts, "typ": random.choice(typy), "id": p, "tab": "kompendium"})
    return {"wersja": 1, "wygenerowano": datetime.datetime.now().isoformat(), "zdarzenia": zd}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--demo", action="store_true", help="użyj sztucznej historii (test pipeline'u)")
    args = ap.parse_args()

    if args.demo:
        dane = generuj_demo()
        print("[DEMO] sztuczna historia:", len(dane["zdarzenia"]), "zdarzeń")
    elif os.path.exists(HIST_PATH):
        dane = json.load(open(HIST_PATH, encoding="utf-8"))
    else:
        print(f"Brak {HIST_PATH}. W stronie: Pracownia → Historia nauki → Eksportuj, wrzuć plik tutaj i uruchom ponownie.")
        return

    zdarzenia = dane.get("zdarzenia", [])
    teraz_ms = int(datetime.datetime.now().timestamp() * 1000)
    indeks = wczytaj_indeks(INDEKS_PATH)

    poz = agreguj(zdarzenia, teraz_ms)
    wyuczony = trenuj_model_sklearn(poz, zdarzenia)
    metoda = "sklearn-logistic" if wyuczony else "regula-krzywa-zapominania"
    pozycje = wyuczony if wyuczony else model_regula(poz, teraz_ms, indeks)

    out = {
        "wersja": 1,
        "wygenerowano": datetime.datetime.now().isoformat(timespec="seconds"),
        "metoda": metoda,
        "liczba_pojec": len(pozycje),
        "zdarzen_uzytych": sum(1 for e in zdarzenia if e.get("typ") in TYPY_EKSPOZYCJI),
        "pozycje": pozycje,
    }
    os.makedirs("data", exist_ok=True)
    json.dump(out, open(WY_JSON, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    with open(WY_JS, "w", encoding="utf-8") as f:
        f.write("// AUTOGENEROWANE przez trenuj_powtorki.py — model powtorek (spaced repetition).\nwindow.MODEL_POWTOREK = ")
        json.dump(out, f, ensure_ascii=False)
        f.write(";\n")

    print(f"Model: {metoda} | pojęć: {len(pozycje)} | zdarzeń użytych: {out['zdarzen_uzytych']}")
    print(f"Zapisano {WY_JSON} + {WY_JS}")
    if pozycje:
        print("TOP do powtórki (priorytet):")
        for p in pozycje[:5]:
            print(f"  {p['priorytet']:.2f}  {p['tytul'][:44]:44}  (kontaktów={p['kontakty']}, ostatnio {p['dni_od_ostatniej']}d)")


if __name__ == "__main__":
    main()
