#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
generuj_embeddingi.py — liczy embeddingi (wektory znaczeniowe) wpisów strony
i zapisuje je do data/embeddingi.json. To "mózg" wyszukiwarki semantycznej.

JAK UŻYWAĆ (raz u siebie, np. w notatniku Jupyter lub w terminalu):
    pip install sentence-transformers
    python generuj_embeddingi.py

Skrypt jest PRZYROSTOWY: liczy tylko wpisy nowe lub zmienione (po odcisku
palca treści = hash). Reszta jest przepisywana z poprzedniego embeddingi.json,
więc kolejne uruchomienia trwają sekundy. Usuwa też embeddingi wpisów, których
już nie ma w indeksie.

MODEL (15.11.2026): intfloat/multilingual-e5-small (384 wymiary; test: sam model top 5 26 → 39/51
       względem poprzedniego paraphrase-multilingual-MiniLM-L12-v2). e5 wymaga przedrostków:
       tekst wpisu „passage: …”, zapytanie „query: …” (serwer_wektorow.py, przeglądarka, testy).
       W przeglądarce port ONNX tego samego modelu (Xenova/multilingual-e5-small), pooling='mean' + normalize.
       Model zapisany w pliku (pole "model"); odcisk tekstu zawiera nazwę modelu i przedrostek,
       więc po zmianie modelu wszystko przelicza się raz samo. Strona i serwer czytają pole "model"
       i nie mieszają wektorów dwóch modeli (dopóki plik ma stary model — działa stary).

TEST BEZ MODELU: uruchom z EMBED_FAKE=1, żeby sprawdzić sam pipeline
    (fałszywe, deterministyczne wektory — do weryfikacji formatu, nie do użytku).

FORMAT (14.11.2026): wektor zapisany jako 384 liczby całkowite -127…127 (base64, pole "v")
    + skala (pole "s"): liczba = v · s. Plik ok. 5× mniejszy, a cosinus różni się o ≤ 0,005
    (test: 10 najbliższych wpisów te same w 99,75%). Stary format (pole "vec") też jest czytany.

KONTROLA:  python generuj_embeddingi.py --kontrola  → ile wpisów nie ma aktualnego wektora
    (brak wektora albo zmieniony tekst wpisu = inny odcisk). Nic nie liczy i nie zapisuje.
"""
import os, re, json, hashlib, datetime, sys, base64, math

# Znane modele: nazwa (sentence-transformers) → port do przeglądarki + przedrostki tekstu.
# Ta sama tabela jest w js/wyszukiwarka-semantyczna.js (MODELE) — zmieniać w obu miejscach.
MODELE = {
    "intfloat/multilingual-e5-small": {"xenova": "Xenova/multilingual-e5-small", "wpis": "passage: ", "zapytanie": "query: "},
    "paraphrase-multilingual-MiniLM-L12-v2": {"xenova": "Xenova/paraphrase-multilingual-MiniLM-L12-v2", "wpis": "", "zapytanie": ""},
}
MODEL_NAME = os.environ.get("EMBED_MODEL", "intfloat/multilingual-e5-small")
PRZEDROSTEK_WPISU = MODELE[MODEL_NAME]["wpis"]
PRZEDROSTEK_ZAPYTANIA = MODELE[MODEL_NAME]["zapytanie"]
DIM = 384
TABY_W_ZAKRESIE = {"kompendium", "leksykon"}   # Triki są w 'kompendium'; dodaj 'analiza' jeśli zechcesz
INDEKS_PATH = "data/index-wyszukiwarki.js"
WY_PATH = "data/embeddingi.json"


def wczytaj_indeks(path):
    """Wyciąga tablicę JSON z pliku window.INDEKS_WYSZUKIWARKI = [ ... ];
    Plik to jedno przypisanie tablicy JSON, więc bierzemy od pierwszego '['
    do ostatniego ']' (nawiasy w treści nie przeszkadzają — nic nie ma po tablicy)."""
    tekst = open(path, encoding="utf-8").read()
    start = tekst.index("[")
    end = tekst.rindex("]")
    return json.loads(tekst[start:end + 1])


SEM = {}
try:
    SEM = json.load(open(os.path.join("data", "sem-teksty.json"), encoding="utf-8"))
except Exception:
    pass


def tekst_wpisu(w):
    """Tekst do zakodowania. 30.09: dla wpisów Leksykonu / haseł — tekst semantyczny z generuj_manifest.py
    (ścieżka działu + nazwa + reguła + opis BEZ kodu + synonimy); inaczej jak dawniej: tytuł + treść."""
    s = SEM.get(w["tab"] + "|" + w["id"])
    if s:
        return s
    t = (w.get("tytul") or "").strip()
    tr = (w.get("tresc") or "").strip()
    return (t + ". " + tr).strip() if tr else t


def odcisk(tekst):
    """Odcisk = model + przedrostek + tekst → zmiana modelu unieważnia wszystkie stare wektory."""
    return hashlib.sha1((MODEL_NAME + "\n" + PRZEDROSTEK_WPISU + tekst).encode("utf-8")).hexdigest()[:16]


# Doklejane na końcu data/embeddingi.js: zamienia "v"+"s" z powrotem na it.vec (Float32Array),
# więc każdy, kto czyta window.EMBEDDINGI (Szukaj, Zobacz też), widzi zwykłe wektory.
DEKODER_JS = ("(function(E){if(!E||!E.items)return;for(const it of E.items){if(it.vec||!it.v)continue;"
              "const b=atob(it.v),v=new Float32Array(b.length);for(let i=0;i<b.length;i++){let x=b.charCodeAt(i);"
              "if(x>127)x-=256;v[i]=x*it.s;}it.vec=v;delete it.v;}})(window.EMBEDDINGI);\n")


def zakoduj_q8(vec):
    """[float] (znormalizowany) → {"s": skala, "v": base64 z int8}."""
    m = max(abs(x) for x in vec) or 1.0
    s = m / 127.0
    b = bytes(((int(round(x / s)) + 256) % 256) for x in vec)
    return {"s": float("%.8g" % s), "v": base64.b64encode(b).decode("ascii")}


def odkoduj(it):
    """Wpis z pliku → lista float (stary format "vec" albo nowy "v"+"s")."""
    if "vec" in it:
        return it["vec"]
    if "v" in it:
        s = it.get("s", 1.0)
        return [(b - 256 if b > 127 else b) * s for b in base64.b64decode(it["v"])]
    return []


def fake_encode(teksty):
    """Deterministyczny 'embedder' do testu pipeline'u (EMBED_FAKE=1)."""
    import math
    out = []
    for t in teksty:
        h = hashlib.sha256(t.encode("utf-8")).digest()
        v = [((h[i % len(h)] * (i + 1)) % 251) / 251.0 - 0.5 for i in range(DIM)]
        norma = math.sqrt(sum(x * x for x in v)) or 1.0
        out.append([round(x / norma, 6) for x in v])
    return out


def real_encoder():
    """Prawdziwy model (sentence-transformers). Zwraca funkcję encode(list)->list[vec]."""
    from sentence_transformers import SentenceTransformer
    model = SentenceTransformer(MODEL_NAME)
    def encode(teksty):
        wek = model.encode([PRZEDROSTEK_WPISU + t for t in teksty], normalize_embeddings=True,
                           show_progress_bar=True, batch_size=16)
        return [[round(float(x), 6) for x in row] for row in wek]
    return encode


def kontrola():
    """Ile wpisów w zakresie nie ma aktualnego wektora (brak albo inny odcisk tekstu)."""
    indeks = wczytaj_indeks(INDEKS_PATH)
    wpisy = [w for w in indeks if w.get("tab") in TABY_W_ZAKRESIE and tekst_wpisu(w)]
    stare = {}
    if os.path.exists(WY_PATH):
        for it in json.load(open(WY_PATH, encoding="utf-8")).get("items", []):
            stare[it["tab"] + "|" + it["id"]] = it.get("hash")
    brak = [w for w in wpisy if (w["tab"] + "|" + w["id"]) not in stare]
    nieakt = [w for w in wpisy if (w["tab"] + "|" + w["id"]) in stare and stare[w["tab"] + "|" + w["id"]] != odcisk(tekst_wpisu(w))]
    return len(wpisy), brak, nieakt


def main():
    if "--kontrola" in sys.argv:
        n, brak, nieakt = kontrola()
        mp = None
        if os.path.exists(WY_PATH):
            mp = json.load(open(WY_PATH, encoding="utf-8")).get("model")
        print(f"Wektory: wpisów {n} | bez wektora {len(brak)} | nieaktualnych {len(nieakt)}"
              + ("" if mp == MODEL_NAME else f" | model w pliku: {mp}, potrzebny: {MODEL_NAME} → _dev/PRZELICZ-WEKTORY.bat"))
        for w in (brak + nieakt)[:10]:
            print("   ", w["tab"] + "|" + w["id"])
        return
    fake = os.environ.get("EMBED_FAKE") == "1"
    if fake:
        print("[TRYB TESTOWY] fałszywe wektory — tylko weryfikacja pipeline'u.")

    indeks = wczytaj_indeks(INDEKS_PATH)
    wpisy = [w for w in indeks if w.get("tab") in TABY_W_ZAKRESIE]
    print(f"Wpisów w indeksie: {len(indeks)} | w zakresie {sorted(TABY_W_ZAKRESIE)}: {len(wpisy)}")

    # poprzednie embeddingi (do przyrostowości)
    stare = {}
    if os.path.exists(WY_PATH):
        try:
            prev = json.load(open(WY_PATH, encoding="utf-8"))
            for it in prev.get("items", []):
                stare[it["tab"] + "|" + it["id"]] = it
        except Exception as e:
            print("Ostrzeżenie: nie wczytano starego embeddingi.json:", e)

    items, do_policzenia, teksty = [], [], []
    ponownie = 0
    for w in wpisy:
        klucz = w["tab"] + "|" + w["id"]
        tekst = tekst_wpisu(w)
        if not tekst:
            continue
        h = odcisk(tekst)
        prev = stare.get(klucz)
        if prev and prev.get("hash") == h and len(odkoduj(prev)) == DIM:
            nowy = {"tab": prev["tab"], "id": prev["id"], "tytul": w.get("tytul", ""), "hash": prev["hash"]}
            nowy.update(zakoduj_q8(prev["vec"]) if "vec" in prev else {"s": prev["s"], "v": prev["v"]})
            items.append(nowy)
            ponownie += 1           # bez zmian → przepisz stary wektor (tytuł świeży)
        else:
            do_policzenia.append({"tab": w["tab"], "id": w["id"], "tytul": w.get("tytul", ""), "hash": h})
            teksty.append(tekst)

    print(f"Przepisane bez zmian: {ponownie} | do policzenia (nowe/zmienione): {len(do_policzenia)}")
    if teksty:
        encode = fake_encode if fake else real_encoder()   # model ładuje się DOPIERO gdy jest co liczyć
        wektory = encode(teksty)
        for meta, vec in zip(do_policzenia, wektory):
            meta.update(zakoduj_q8(vec))
            items.append(meta)
    else:
        print("Nic nowego — embeddingi aktualne (model nie był ładowany).")

    # zachowaj kolejność indeksu
    poz = {w["tab"] + "|" + w["id"]: i for i, w in enumerate(wpisy)}
    items.sort(key=lambda it: poz.get(it["tab"] + "|" + it["id"], 1e9))

    out = {
        "model": MODEL_NAME,
        "dim": DIM,
        "format": "q8",
        "wygenerowano": datetime.datetime.now().isoformat(timespec="seconds"),
        "liczba": len(items),
        "items": items,
    }
    json.dump(out, open(WY_PATH, "w", encoding="utf-8"), ensure_ascii=False)
    # Druga forma — do wczytania w przeglądarce przez <script> (działa też z file://):
    with open("data/embeddingi.js", "w", encoding="utf-8") as f:
        f.write("// AUTOGENEROWANE przez generuj_embeddingi.py — mózg wyszukiwarki semantycznej.\nwindow.EMBEDDINGI = ")
        json.dump(out, f, ensure_ascii=False)
        f.write(";\n" + DEKODER_JS)
    rozmiar = os.path.getsize(WY_PATH) / 1024
    print(f"Zapisano {WY_PATH} oraz data/embeddingi.js: {len(items)} wektorów, {rozmiar:.0f} KB")
    if fake:
        print("PAMIĘTAJ: to były FAŁSZYWE wektory. Uruchom bez EMBED_FAKE z prawdziwym modelem.")


if __name__ == "__main__":
    main()
