"""
Generator MANIFESTU i INDEKSU WYSZUKIWARKI dla strony kompendium.

Cel: fundament pod leniwe ładowanie (lazy loading) treści per plik.
Zamiast wczytywać wszystkie ~24 pliki data/*.js na starcie, strona wczyta
najpierw sam manifest (lekki: same metadane komórek — id/typ/tytuł/poziom,
BEZ ciężkich pól html/code/solution), zbuduje z niego spis treści i wyszukiwarkę,
a pełną treść każdego pliku dociągnie dopiero gdy będzie potrzebna
(wejście w Część / trafienie wyszukiwarki / inline-expand).

Ten skrypt CZYTA gotowe pliki data/*.js (nie notatniki) — dzięki temu manifest
zawsze odzwierciedla realnie wysłaną treść (także ręczne poprawki ze Smart Merge),
a nie stan notatników. Można go uruchamiać samodzielnie albo jako ostatni krok
master_rebuild.py.

WYNIK:
  data/manifest.js            — window.MANIFEST (pliki + szkielety komórek + kolejność)
  data/index-wyszukiwarki.js  — window.INDEKS_WYSZUKIWARKI (prebudowany indeks)

KOLEJNOŚĆ (spis treści): pole `kolejnosc` per plik jest JAWNE i odpięte od
prefiksu nazwy pliku — seedowane z bieżącej kolejności <script> w index.html,
ale od teraz to manifest jest źródłem prawdy. Przeniesienie działu w spisie =
zmiana jednej liczby, bez przenumerowania plików.
"""
import json
import os
import re
import sys

# Katalog strony (working dir). Domyślnie bieżący; master_rebuild może podać SITE.
SITE = os.environ.get("SITE_DIR", ".")

# Typy komórek widoczne w drzewie nawigacji / indeksowane w wyszukiwarce.
TYPY_NAWIGACYJNE = {"section", "subsection", "theory", "exercise", "sciaga-category"}
# Typy indeksowane przez wyszukiwarkę (zgodnie z obecnym zbudujIndeksWyszukiwarki).
TYPY_SZUKANE = {"theory", "section", "subsection", "exercise", "variable", "sciaga-category", "koncept", "metoda", "drzewko"}

# ─────────────────────────────────────────────────────────────────────────────
# SPIS TREŚCI — grupy tematyczne (zastępują chronologiczne "Dział 0 / Dział A").
# JEDYNE źródło prawdy dla struktury lewego panelu. Aby przenieść Część do innej
# grupy albo zmienić kolejność grup/Części — edytuj TYLKO tę sekcję (kolejność
# jest jawna, odpięta od prefiksów nazw plików, więc nic nie trzeba przenumerowywać).
#
# GRUPY: (kolejnosc, etykieta). "Warsztat i narzędzia" celowo na końcu (kolejnosc 60)
# — mieści roadmapę (Część VIII) i przyszły dział GitHub; przeniesienie na górę to
# zmiana jednej liczby tutaj.
GRUPY = {
    "python":      (10, "Python"),
    "biblioteki":  (20, "NumPy, Pandas i SQL"),
    "parametry":   (22, "Parametry przekrojowe"),
    "matematyka":  (30, "Matematyka w analizie danych"),
    "wizualizacja":(40, "Wizualizacja danych"),
    "ml":          (50, "Uczenie maszynowe"),
    "slownik":     (3,  "Słowniki"),  # 19.11: było „Słownik pojęć” (dublowało się z częścią „Słownik pojęć” pod spodem)
    "podstawy":    (5,  "Podstawy DS i ML"),
    "triki":       (58, "Triki i wzorce"),  # 3g-T: dział rozwiązany 30.10 (triki.js usunięty); zostaje pusty magazyn auto-autora
    "konwencje":   (59, "Konwencje i idiomy"),  # 12.12 (Marcin): Słownik konwencji wydzielony z „Warsztatu” — w wersji dla innych to jedyna treść tego działu
    "warsztat":    (60, "Warsztat i narzędzia"),
    "pytanie":     (64, "Od pytania do wniosku"),  # 3g-T: 23 wpisy z dawnej Analizy; 13.11: UKRYTY (plik zostaje, poza spisem — decyzja Marcina po pokazie; przywrócenie: usuń warunek „dzial-od-pytania” w liście pomijanych plików niżej)
    "porownania":  (28, "Porównania warstw"),
    "dopisane":    (62, "Dopisane (auto-autor)"),
}

# Ściąga jest przekrojowa — na czas redesignu panelu przypięta PONAD grupami jako
# osobny wpis (jej docelowe rozpuszczenie w grupach to faza treści, nie teraz).
SCIAGA_PLIK_FRAGMENT = "00-sciaga"

# Część (wg fragmentu ścieżki pliku) -> (klucz_grupy, kolejnosc_w_grupie).
MAPA_CZESCI_DO_GRUP = {
    "dzial-slownik/slownik-auto": ("slownik", 11),  # hasła dopisane przez auto-autora (po Słowniku pojęć)
    "dzial-triki/triki-auto": ("triki", 11),  # triki dopisane przez auto-autora
    "dzial-slownik-parametrow": ("slownik", 20),  # Słownik parametrów i atrybutów (generowany: _radar/slownik_parametrow.py)
    "01-czesc-I":    ("python",       10),
    "02-czesc-II":   ("python",       20),
    "03-czesc-III":  ("python",       30),
    "04-czesc-IV":   ("biblioteki",   10),  # NumPy
    "05-czesc-V":    ("biblioteki",   20),  # Pandas
    "06-czesc-VI":   ("biblioteki",   30),  # SQL
    "08-czesc-IX":   ("matematyka",   10),  # Algebra liniowa
    "09-czesc-X":    ("matematyka",   20),  # Statystyka
    "07-czesc-VII":  ("wizualizacja", 10),  # Wizualizacja trendów
    "10-czesc-XI":   ("wizualizacja", 20),  # Zaawansowana wizualizacja
    "12-czesc-XII":  ("ml",           10),  # Wprowadzenie do ML
    "13-slownik":    ("konwencje",    5),   # Słownik konwencji DA/ML (rozpuszczona zakładka Zmienne)
    "dzial-warsztat-git": ("warsztat", 8),  # Git i GitHub — przed roadmapą (end-cap)
    "11-czesc-VIII": ("warsztat",     10),  # Zakończenie i roadmapa
    "dzial-podstawy-ds-ml": ("podstawy",      10),  # Podstawy DS i ML (teoria dziedziny, góra spisu)
    "dzial-od-pytania": ("pytanie",    10),  # 3g-T: Od pytania do wniosku — dawna Analiza (23 wpisy do oceny)
    "dzial-porownania": ("porownania", 10),  # Dział Porównania: to samo pojęcie w warstwach (pilot)
    "dzial-triki": ("triki", 10),  # Dział Triki — rozwiązany w 3g-T (30.10): treść w hasłach Leksykonu i w Słowniku pojęć
    "dzial-slownik": ("slownik", 10),  # Słownik pojęć: definicje terminów
    "dzial-parametry": ("parametry", 10),  # Parametry przekrojowe (axis, dtype, size…) — wspólne hasła
    "dzial-auto": ("dopisane", 10),  # Wpisy dopisane przez auto-autora (bramka akceptacji)
}


def grupa_dla_pliku(rel):
    """Zwraca (klucz_grupy, etykieta, grupaKolejnosc, czescKolejnosc) dla pliku
    Kompendium, albo None gdy plik nie jest Częścią objętą mapą (np. Ściąga)."""
    for fragment, (klucz, czesc_kol) in MAPA_CZESCI_DO_GRUP.items():
        if fragment.lower() in rel.lower():
            grupa_kol, etykieta = GRUPY[klucz]
            return klucz, etykieta, grupa_kol, czesc_kol
    return None


def wytnij_tablice_json(tekst):
    """Wycina pierwszą tablicę [...] najwyższego poziomu z pliku danych,
    świadomy stringów (nie zlicza nawiasów wewnątrz cudzysłowów).
    Obsługuje oba formaty: `.push(\\n  ...[...])` oraz `window.X = [...];`.
    Kluczowe: w formacie .push() pierwszy `[` w pliku to gardа `|| []`, NIE dane —
    dlatego tablicy szukamy dopiero za `.push(` lub za przypisaniem `window.X =`."""
    push_pos = tekst.find(".push(")
    if push_pos != -1:
        anchor = push_pos + len(".push(")
    else:
        m = re.search(r"window\.\w+\s*=", tekst)
        anchor = m.end() if m else 0
    start = tekst.find("[", anchor)
    if start == -1:
        raise ValueError("brak tablicy [ ]")
    glebokosc = 0
    w_stringu = False
    znak_str = ""
    ucieczka = False
    for i in range(start, len(tekst)):
        ch = tekst[i]
        if w_stringu:
            if ucieczka:
                ucieczka = False
            elif ch == "\\":
                ucieczka = True
            elif ch == znak_str:
                w_stringu = False
            continue
        if ch in ('"', "'"):
            w_stringu = True
            znak_str = ch
        elif ch == "[":
            glebokosc += 1
        elif ch == "]":
            glebokosc -= 1
            if glebokosc == 0:
                return json.loads(tekst[start:i + 1])
    raise ValueError("niezbalansowane nawiasy tablicy")


def wczytaj_komorki(sciezka):
    tekst = open(sciezka, encoding="utf-8").read()
    return wytnij_tablice_json(tekst)


def kolejnosc_z_index_html():
    """Zwraca listę ścieżek data/*.js w kolejności <script src> z index.html —
    seed dla pola `kolejnosc`. Pomija vgsales.js (dane, nie treść nawigowalna)."""
    idx = os.path.join(SITE, "index.html")
    porzadek = []
    if os.path.exists(idx):
        html = open(idx, encoding="utf-8").read()
        for m in re.finditer(r'<script src="(data/[^"]+\.js)"></script>', html):
            p = m.group(1)
            if "vgsales" in p or "titanic" in p or "/bazy/" in p or p.endswith("przekroje.js") or p.endswith("przekierowania.js") or p.endswith("spis-parametrow.js") or p.endswith("czytanie.js") or p.endswith("zobacz-tez.js") or p.endswith("dopiski-auto.js") or p.endswith("modele-widok.js") or p.endswith("notatniki.js") or "00-sciaga" in p:
                continue
            porzadek.append(p)
    return porzadek


def szkielet_komorki(c):
    """Minimalny szkielet komórki: zawsze id+type; pola nawigacyjne tylko gdy są.
    Ciężkie pola (html/code/solution/starter/checkerCode/example) POMIJANE."""
    s = {"id": c["id"], "type": c["type"]}
    if "tab" in c:            # KLUCZOWE dla loadera: klucz (tab,id) rozstrzyga cross-tab duplikaty
        s["tab"] = c["tab"]
    if "title" in c:
        s["title"] = c["title"]
    if "name" in c:            # variable
        s["name"] = c["name"]
    if "level" in c:
        s["level"] = c["level"]
    if "difficulty" in c:
        s["difficulty"] = c["difficulty"]
    if "category" in c:        # variable — kategoria potrzebna drzewu/wyszukiwarce
        s["category"] = c["category"]
    if "nazwa" in c:           # metoda — sygnatura pokazywana jako liść drzewa
        s["nazwa"] = c["nazwa"]
    if "koncept" in c:         # metoda — powiązanie z konceptem nadrzędnym
        s["koncept"] = c["koncept"]
    if "podgrupa" in c:        # metoda — przynależność w lewym panelu (np. „Drzewo decyzyjne”), 19.11
        s["podgrupa"] = c["podgrupa"]
    if "tez" in c:             # koncept — odsyłacze „↗ używany też w…” w lewym panelu, 19.11
        s["tez"] = c["tez"]
    if c.get("type") == "metoda" and c.get("tab") == "leksykon" and c.get("regula"):
        # dymek w lewym panelu: jedno zdanie opisu (porządki lewego panelu 19.11)
        _d = strip_html(c["regula"])
        s["dym"] = _d if len(_d) <= 160 else _d[:157].rsplit(" ", 1)[0] + "…"
    for _f in ("narzedzie", "zbior", "cel", "trudnosc"):  # fasety działu Analiza
        if _f in c:
            s[_f] = c[_f]
    if c["type"] == "section" and "dzial" in c:
        s["dzial"] = c["dzial"]
        if "dzialKolejnosc" in c:
            s["dzialKolejnosc"] = c["dzialKolejnosc"]
    return s


def strip_html(h):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", h or "")).strip()


# ─────────────────────────────────────────────────────────────────────────────
# WPISY AUTO-AUTORA „W CUDZYM MIEJSCU” (9.10)
# Magazyn auto-autora zostaje w osobnych plikach (nie ma ich w paczce zip, więc paczka ich nie nadpisze):
#   pojęcia → dzial-slownik/slownik-auto.js, triki → dzial-triki/triki-auto.js, funkcje → dzial-auto/auto-wpisy.js.
# Komórka z polem `miejsce` jest jednak POKAZYWANA tam, gdzie jej miejsce:
#   miejsce = {"po": "<id istniejącej komórki>"}   → za tą komórką (za całym jej blokiem: koncept + jego metody),
#   miejsce = {"w":  "<id sekcji / podsekcji>"}     → na końcu tej (pod)sekcji.
#   opcjonalnie "tab" (np. "leksykon") — gdy to samo id jest w dwóch zakładkach.
# Manifest dostaje na szkielecie: `po` (id poprzednika w docelowej kolejności), efektywne `tab` i `koncept`
# (+ `tabPliku`, gdy plik niesie inną zakładkę). app.js wstawia takie szkielety za `po`, a pełne komórki wtapia
# w to samo miejsce — wyszukiwarka, linki data-id, „Zobacz też”, łańcuchy działają jak dla zwykłych wpisów.
# Wpisy bez `miejsce` (stare) zostają w rezerwie „Dopisane”, chyba że heurystyka jest PEWNA (zgadnij_miejsce).
# Pusta rezerwa → nagłówki „Dopisane” znikają (manifest.ukryte; app.js ich nie wtapia).
AUTO_PLIKI = {
    "dzial-slownik/slownik-auto.js": "pojecie",
    "dzial-triki/triki-auto.js": "trik",
    "dzial-auto/auto-wpisy.js": "metoda",
}
AUTO_NAGLOWKI = {"slownik-g-dopisane", "triki-dopisane", "dopisane-auto", "auto-dopisane"}


def rodzaj_auto(rel):
    for frag, rodzaj in AUTO_PLIKI.items():
        if rel.endswith(frag):
            return rodzaj
    return None


def jest_naglowkiem_auto(c):
    return c.get("id") in AUTO_NAGLOWKI or c.get("type") in ("section", "subsection")


_STOP_MIEJSCE = set("oraz albo jest się nie dla przy który która które jako tak jak też lub czyli tego tej tym ten "
                    "to te na do od po za ze w i a o u że czy gdy już jeszcze bez nad pod przez między więc tylko "
                    "także można np itd kiedy gdzie jaki jaka jakie każdy każda każde jeden jedna dwie dwa trzy "
                    "wartości wartość dane danych kolumna kolumny liczba liczby wynik print zwraca problem reguła "
                    "przykład sens pułapka".split())


def _tokeny_miejsca(t):
    t = strip_html(t).lower()
    import unicodedata
    t = "".join(ch for ch in unicodedata.normalize("NFD", t.replace("ł", "l")) if unicodedata.category(ch) != "Mn")
    stop = {"".join(ch for ch in unicodedata.normalize("NFD", s.replace("ł", "l")) if unicodedata.category(ch) != "Mn") for s in _STOP_MIEJSCE}
    return [w[:6] for w in re.findall(r"[a-z_][a-z0-9_]{3,}", t) if w not in stop]


def _grupy_kandydatow(rodzaj, baza):
    """Grupy, do których heurystyka migracji może przypisać stary wpis: (miejsce, tekst grupy).
    pojęcie → podsekcje Słownika pojęć; trik → podsekcje Trików; funkcja → koncepty Leksykonu (wstaw za ich ostatnią metodą)."""
    grupy = []
    if rodzaj in ("pojecie", "trik"):
        plik_cel = "dzial-slownik/slownik.js" if rodzaj == "pojecie" else "dzial-triki/triki.js"
        akt = None
        for rel, c in baza:
            if not rel.endswith(plik_cel):
                continue
            if c.get("type") == "subsection":
                akt = {"miejsce": {"w": c["id"], "tab": c.get("tab")}, "tekst": (c.get("title", "") + " ") * 2, "etyk": c.get("title", "")}
                grupy.append(akt)
            elif akt and c.get("type") == "koncept":
                akt["tekst"] += " " + (c.get("title", "") + " ") * 2 + strip_html(c.get("intro"))[:300]
        if rodzaj == "trik":
            grupy = [g for g in grupy if g["miejsce"]["w"] != "triki-drzewka"]
    else:
        akt = None
        for rel, c in baza:
            if c.get("tab") != "leksykon":
                akt = None
                continue
            if c.get("type") == "koncept":
                akt = {"miejsce": None, "koncept": c["id"], "tekst": (c.get("title", "") + " ") * 2 + strip_html(c.get("intro"))[:300], "etyk": c.get("title", "")}
                grupy.append(akt)
            elif c.get("type") == "metoda" and akt and c.get("koncept") == akt["koncept"]:
                akt["miejsce"] = {"po": c["id"], "tab": "leksykon"}
                akt["tekst"] += " " + (c.get("nazwa", "") + " ") * 2 + c.get("regula", "")
            elif c.get("type") in ("section", "subsection"):
                akt = None
        grupy = [g for g in grupy if g["miejsce"]]
    return grupy


def zgadnij_miejsce(c, rodzaj, baza, _pamiec={}):
    """Heurystyka MIGRACJI starych wpisów bez `miejsce`: TF-IDF słów wpisu vs. grupy kandydatów.
    Zwraca miejsce tylko gdy dopasowanie jest PEWNE (wyraźnie najlepsza grupa), inaczej None (wpis zostaje w rezerwie).
    Nic nie zapisuje w plikach magazynu — przypisanie żyje tylko w manifeście."""
    import math
    import collections
    if rodzaj not in _pamiec:
        grupy = _grupy_kandydatow(rodzaj, baza)
        tfs = [collections.Counter(_tokeny_miejsca(g["tekst"])) for g in grupy]
        df = collections.Counter()
        for tf in tfs:
            df.update(tf.keys())
        n = len(grupy) + 1
        idf = {w: math.log(n / (1 + k)) + 1 for w, k in df.items()}

        def wektor(tf):
            v = {w: (1 + math.log(k)) * idf.get(w, math.log(n) + 1) for w, k in tf.items()}
            d = math.sqrt(sum(x * x for x in v.values())) or 1
            return {w: x / d for w, x in v.items()}
        _pamiec[rodzaj] = (grupy, [wektor(tf) for tf in tfs], wektor, idf)
    grupy, wektory, wektor, idf = _pamiec[rodzaj]
    if not grupy:
        return None
    tytul = c.get("nazwa") or c.get("title") or ""
    tekst = (tytul + " ") * 3 + " ".join(strip_html(c.get(k)) for k in ("regula", "intro", "opis"))
    q = wektor(collections.Counter(_tokeny_miejsca(tekst)))
    if not q:
        return None
    tyt = set(_tokeny_miejsca(tytul))
    oceny = []
    for g, v in zip(grupy, wektory):
        s = sum(x * v.get(w, 0) for w, x in q.items())
        oceny.append((s, bool(tyt & set(v.keys())), g))
    oceny.sort(key=lambda x: -x[0])
    best = oceny[0]
    drugi = oceny[1][0] if len(oceny) > 1 else 0.0
    # PEWNE = słowo z tytułu wpisu występuje w grupie, wynik wyraźny i co najmniej 1,6× lepszy od drugiej grupy
    if best[1] and best[0] >= 0.2 and best[0] >= 1.6 * max(drugi, 1e-9):
        m = dict(best[2]["miejsce"])
        if rodzaj == "metoda":
            m["koncept"] = best[2]["koncept"]
        m["_zgadniete"] = best[2]["etyk"]
        return m
    return None


def _koniec_bloku(lista, i):
    """Indeks OSTATNIEJ komórki bloku zaczynającego się na lista[i] (koncept + jego metody / zagnieżdżone koncepty;
    (pod)sekcja + wszystko do następnej (pod)sekcji tego samego lub wyższego poziomu)."""
    rel0, c0 = lista[i][0], lista[i][1]
    t0 = c0.get("type")
    j = i
    if t0 in ("section", "subsection"):
        poz0 = c0.get("level", 1 if t0 == "section" else 2)
        while j + 1 < len(lista):
            c = lista[j + 1][1]
            if c.get("tab") != c0.get("tab"):
                break
            if c.get("type") == "section" and c.get("level", 1) <= poz0:
                break
            if c.get("type") == "subsection" and c.get("level", 2) <= poz0:
                break
            j += 1
        return j
    if t0 == "koncept":
        poz0 = c0.get("level", 3)
        while j + 1 < len(lista):
            c = lista[j + 1][1]
            if c.get("tab") != c0.get("tab"):
                break
            if c.get("type") == "metoda" or (c.get("type") == "koncept" and c.get("level", 3) > poz0):
                j += 1
                continue
            break
    return j


def relokuj_auto(pliki):
    """pliki: lista (rel, komorki) w kolejności manifestu.
    Zwraca (kolejnosc, wstawki, ukryte):
      kolejnosc — globalna lista (rel, komorka) w kolejności wyświetlania (wstawki już w docelowych miejscach,
                  ukryte nagłówki pominięte),
      wstawki   — {(rel, id): {"po": id poprzednika, "tab": efektywna zakładka, "koncept": …, "gdzie": opis}},
      ukryte    — zbiór (rel, id) nagłówków „Dopisane”, gdy rezerwa w danym pliku pusta."""
    baza = []
    do_wstawienia = []          # (rel, komorka, rodzaj, miejsce)
    rezerwa = {}                # rel -> liczba wpisów bez miejsca
    for rel, kom in pliki:
        rodzaj = rodzaj_auto(rel)
        for c in kom:
            if rodzaj and not jest_naglowkiem_auto(c):
                do_wstawienia.append((rel, c, rodzaj))
            else:
                baza.append((rel, c))
    wstawki, ukryte = {}, set()
    lista = list(baza)

    def znajdz(id_, tab=None):
        hit = [k for k, (r, c) in enumerate(lista) if c.get("id") == id_ and (tab is None or c.get("tab") == tab)]
        if not hit:
            return None
        if tab is None and len(hit) > 1:   # to samo id w dwóch zakładkach → preferuj Leksykon, potem Kompendium
            for pref in ("leksykon", "kompendium"):
                for k in hit:
                    if lista[k][1].get("tab") == pref:
                        return k
        return hit[0]

    kotwica_wstawki = {}        # (rel, id wstawki) -> klucz jej kotwicy
    for rel, c, rodzaj in do_wstawienia:
        m = c.get("miejsce") if isinstance(c.get("miejsce"), dict) else None
        zgadniete = False
        if not m:
            m = zgadnij_miejsce(c, rodzaj, baza)
            zgadniete = bool(m)
        k = None
        if m and (m.get("po") or m.get("w")):
            k = znajdz(m.get("po") or m.get("w"), m.get("tab"))
            if k is not None and m.get("w") and not m.get("po") and lista[k][1].get("type") not in ("section", "subsection"):
                k = None    # „w” musi wskazywać (pod)sekcję
        if k is None:
            if m:
                print("UWAGA: wpis auto-autora", c.get("id"), "— nie ma miejsca", m, "→ zostaje w „Dopisane”")
            rezerwa[rel] = rezerwa.get(rel, 0) + 1
            continue
        kotwica = lista[k][1]
        koniec = _koniec_bloku(lista, k)
        klucz_k = (kotwica.get("tab"), kotwica.get("id"))
        while koniec + 1 < len(lista) and kotwica_wstawki.get((lista[koniec + 1][0], lista[koniec + 1][1].get("id"))) == klucz_k:
            koniec += 1     # kolejne wstawki za tą samą kotwicą idą za poprzednimi (kolejność zapisu)
        tab_ef = kotwica.get("tab") or c.get("tab")
        koncept = None
        if c.get("type") == "metoda":
            if m.get("koncept"):
                koncept = m["koncept"]
            elif kotwica.get("type") == "koncept":
                koncept = kotwica["id"]
            elif kotwica.get("type") == "metoda":
                koncept = kotwica.get("koncept")
            else:   # „w” podsekcję: ostatni koncept w bloku
                for r2, c2 in reversed(lista[k:koniec + 1]):
                    if c2.get("type") == "koncept":
                        koncept = c2["id"]
                        break
        poprzednik = lista[koniec][1]
        wstawki[(rel, c["id"])] = {"po": poprzednik["id"], "tab": tab_ef, "koncept": koncept,
                                   "zgadniete": m.get("_zgadniete") if zgadniete else None}
        nowa = dict(c)
        nowa["tab"] = tab_ef
        if koncept:
            nowa["koncept"] = koncept
        lista.insert(koniec + 1, (rel, nowa))
        kotwica_wstawki[(rel, c["id"])] = klucz_k
        if zgadniete:
            print("   migracja: wpis auto-autora", c.get("id"), "→", m.get("_zgadniete"), "(heurystyka, tylko w manifeście)")
    # nagłówki „Dopisane” — tylko gdy rezerwa w pliku niepusta
    for rel, kom in pliki:
        if rodzaj_auto(rel) and not rezerwa.get(rel):
            for c in kom:
                if jest_naglowkiem_auto(c):
                    ukryte.add((rel, c["id"]))
    kolejnosc = [(r, c) for r, c in lista if (r, c.get("id")) not in ukryte]
    return kolejnosc, wstawki, ukryte


def zbuduj():
    porzadek = kolejnosc_z_index_html()

    # zbierz wszystkie pliki danych obecne na dysku
    pliki_na_dysku = []
    for root, _dirs, files in os.walk(os.path.join(SITE, "data")):
        for f in sorted(files):
            if not f.endswith(".js"):
                continue
            rel = os.path.relpath(os.path.join(root, f), SITE).replace(os.sep, "/")
            if "/bazy/" in rel or "vgsales" in rel or "titanic" in rel or "supermarket" in rel or "zbiory-offline" in rel or rel.endswith("manifest.js") or rel.endswith("index-wyszukiwarki.js") or rel.endswith("przekroje.js") or rel.endswith("przekierowania.js") or "00-sciaga" in rel or rel.endswith("zmienne.js") or rel.endswith("spis-parametrow.js") or rel.endswith("czytanie.js") or rel.endswith("zobacz-tez.js") or rel.endswith("dopiski-auto.js") or rel.endswith("modele-widok.js") or rel.endswith("notatniki.js") or rel.endswith("wersja.js") or rel.endswith("stan-standardu.js") or rel.endswith("nasze-dane.js") or "/pula-zadan/" in rel or "dzial-pod-maska" in rel or rel.endswith("embeddingi.js") or rel.startswith(("data/cwiczenia/", "data/zadania", "data/kompendium/dzial-auto/")) or rel.endswith("triki-auto.js") or "dzial-od-pytania" in rel or rel.startswith(("data/gotowe/", "data/en/")):  # 13.12: data/en = nakładki tłumaczeń EN (js/jezyk.js), nie osobna treść; 29.11: data/gotowe = zapisane wyniki XGBoost / LightGBM / CatBoost (js/co-jesli.js), nie treść; 29.10: embeddingi = wektory wyszukiwarki (nie treść); stare katalogi zadań i ćwiczeń (data/cwiczenia, data/zadania…) = usunięte w v91 (stare pliki mogą zostać na dysku); wpisy auto-autora (dzial-auto, triki-auto) poza spisem, dopóki auto-autor zamrożony — jak w dotychczasowym manifeście  # pula-zadan: osobna pula generatora (nie treść działów); Pod maską usunięty (27.09) — stary folder na dysku ignorowany
                continue
            pliki_na_dysku.append(rel)

    # kolejność: najpierw wg index.html (seed), pliki spoza listy na koniec (alfabetycznie), z ostrzeżeniem
    uszeregowane = [p for p in porzadek if p in pliki_na_dysku]
    def _klucz(p):   # 2.10: pliki spoza seeda — wg grupy i kolejności Części z MAPA_CZESCI_DO_GRUP, potem alfabetycznie
        g = grupa_dla_pliku(p)
        return (g[2], g[3], p) if g else (999, 999, p)
    spoza = sorted((p for p in pliki_na_dysku if p not in porzadek), key=_klucz)
    if spoza:
        print("UWAGA: pliki danych spoza kolejności index.html (dopięte na koniec):")
        for p in spoza:
            print("   +", p)
    uszeregowane += spoza

    pliki_manifest = []
    indeks = []
    SEM = {}
    licznik_komorek = 0

    # 1. przebieg: wczytaj wszystkie pliki; 2.: wpisy auto-autora w docelowe miejsca (relokuj_auto)
    wczytane = []
    for i, rel in enumerate(uszeregowane):
        komorki = wczytaj_komorki(os.path.join(SITE, rel))
        if komorki:
            wczytane.append((i, rel, komorki))
    kolejnosc_glob, wstawki, ukryte = relokuj_auto([(r, k) for _i, r, k in wczytane])
    if wstawki:
        print(f"Wpisy auto-autora w docelowych miejscach: {len(wstawki)}"
              + (f" | ukryte nagłówki „Dopisane” (rezerwa pusta): {len(ukryte)}" if ukryte else ""))

    for i, rel, komorki in wczytane:
        tab = komorki[0].get("tab", "?")
        dzial = next((c["dzial"] for c in komorki if c.get("type") == "section" and "dzial" in c), None)
        dzial_kol = next((c["dzialKolejnosc"] for c in komorki
                          if c.get("type") == "section" and "dzialKolejnosc" in c), None)

        # Grupa tematyczna (tylko Kompendium). Ściąga -> brak grupy (przypięta osobno).
        grupa_info = grupa_dla_pliku(rel) if tab in ("kompendium", "leksykon") else None
        jest_sciaga = SCIAGA_PLIK_FRAGMENT in rel

        szkielety = []
        for c in komorki:
            if not isinstance(c, dict) or "id" not in c or "type" not in c:   # 29.10: nie-komórka (np. wiersz innego formatu) — pomiń zamiast przerywać cały manifest
                continue
            if (rel, c["id"]) in ukryte:
                continue
            s = szkielet_komorki(c)
            w = wstawki.get((rel, c["id"]))
            if w:   # wpis auto-autora pokazywany w cudzym miejscu (app.js wstawia go za `po`)
                s["po"] = w["po"]
                if w["tab"] and w["tab"] != c.get("tab"):
                    s["tabPliku"] = c.get("tab")
                    s["tab"] = w["tab"]
                if w["koncept"]:
                    s["koncept"] = w["koncept"]
            szkielety.append(s)
        if not szkielety:
            continue
        # Ostempluj pola grupy na szkielecie sekcji poziomu 1 (drzewo czyta je z CELLS).
        if grupa_info:
            klucz_g, etykieta_g, grupa_kol, czesc_kol = grupa_info
            for s in szkielety:
                if s.get("type") == "section" and s.get("level") == 1:
                    s["grupa"] = klucz_g
                    s["grupaEtykieta"] = etykieta_g
                    s["grupaKolejnosc"] = grupa_kol
                    s["czescKolejnosc"] = czesc_kol
        elif jest_sciaga:
            for s in szkielety:
                if s.get("type") in ("section", "subsection") and s.get("level") == 1:
                    s["sciaga"] = True

        wpis = {
            "plik": rel,
            "tab": tab,
            "dzial": dzial,
            "dzialKolejnosc": dzial_kol,
            "kolejnosc": (i + 1) * 10,   # jawna, seedowana z pozycji; edytowalna później
            "komorki": szkielety,
        }
        if grupa_info:
            wpis["grupa"] = grupa_info[0]
            wpis["grupaEtykieta"] = grupa_info[1]
            wpis["grupaKolejnosc"] = grupa_info[2]
            wpis["czescKolejnosc"] = grupa_info[3]
        elif jest_sciaga:
            wpis["sciaga"] = True
        pliki_manifest.append(wpis)
        licznik_komorek += len(komorki)

    # 14.11: synonimy w dwóch listach — "synonimy" (PL) i "synonimy_en" (EN); wyszukiwarka i wektory biorą obie
    def _syn(c):
        return list(c.get("synonimy") or []) + list(c.get("synonimy_en") or [])

    # indeks wyszukiwarki — zgodny z obecnym zbudujIndeksWyszukiwarki(); w KOLEJNOŚCI WYŚWIETLANIA,
    # z efektywną zakładką/konceptem wpisów auto-autora (ścieżka „sekcja › podsekcja” = ich docelowe miejsce)
    tyt_konceptu, tyt_w_pliku = {}, {}
    for _i, rel, komorki in wczytane:
        for c in komorki:
            if c.get("type") == "koncept":
                tyt_konceptu.setdefault(c["id"], c.get("title", ""))
                tyt_w_pliku.setdefault(rel, {})[c["id"]] = c.get("title", "")
    sciezka = {}   # tab -> [sekcja, podsekcja]
    biezacy_plik = None
    for rel, c in kolejnosc_glob:
        if (rel, c["id"]) not in wstawki and rel != biezacy_plik:
            sciezka, biezacy_plik = {}, rel     # jak dawniej: ścieżka liczona od początku każdego pliku
        sc = sciezka.setdefault(c.get("tab"), ["", ""])
        if c.get("type") == "section": sc[0], sc[1] = c.get("title", ""), ""
        elif c.get("type") == "subsection": sc[1] = c.get("title", "")
        if c.get("type") in ("metoda", "koncept") and c.get("tab") in ("leksykon", "kompendium"):
            opis = strip_html(re.split(r"<p><strong>(?:⟳|Parametry przekrojowe|Używane w)", c.get("opis") or c.get("intro") or "")[0])
            sem = " › ".join(x for x in [sc[0], sc[1], tyt_w_pliku.get(rel, {}).get(c.get("koncept"), tyt_konceptu.get(c.get("koncept"), ""))] if x)
            _pod = c.get("pod_spodem") or {}
            _wz = "; ".join(k[1] for k in _pod.get("kroki", []) if len(k) > 1)
            tekst = ". ".join(x.strip().rstrip(".") for x in [sem, c.get("nazwa") or c.get("title", ""), c.get("regula", ""), ", ".join(_syn(c)), ("wzór: " + _wz) if _wz else "", opis] if x)
            SEM[c["tab"] + "|" + c["id"]] = tekst[:700]

        t = c.get("type")
        if t not in TYPY_SZUKANE:
            continue
        if t == "variable":
            tresc = ((c.get("category", "") + ". ") if c.get("category") else "") + strip_html(c.get("html"))
            indeks.append({"tab": c["tab"], "id": c["id"], "tytul": c.get("name", ""),
                           "tresc": tresc, "kategoria": c.get("category", "")})
        elif t == "sciaga-category":
            indeks.append({"tab": c["tab"], "id": c["id"], "tytul": c.get("title", ""), "tresc": ""})
        elif t == "koncept":
            wpis_ix = {"tab": c["tab"], "id": c["id"], "tytul": c.get("title", ""),
                       "tresc": strip_html(c.get("intro"))}
            if _syn(c):
                wpis_ix["synonimy"] = " | ".join(_syn(c))   # 07.11: wartości parametru (errors="coerce") — waga 8
            if c["id"].startswith("pojecie-"):
                # 19.11 (pkt 5): hasła Leksykonu, do których linkuje pojęcie — wyszukiwarka stawia parę „hasło + 📖 pojęcie”
                _pw = list(dict.fromkeys(re.findall(r'data-id="(metoda-[^"]+)"', json.dumps(c, ensure_ascii=False).replace('\\"', '"'))))
                if _pw:
                    wpis_ix["pow"] = _pw
            indeks.append(wpis_ix)
        elif t == "metoda":
            # metoda jest wyszukiwalna po nazwie (append), regule i treści przykładu
            # opis = lista PARAMETRÓW (np. ascending w sort_values) — bez niego parametrów nie da się znaleźć
            _pod = c.get("pod_spodem") or {}
            _wzory = " ".join(k[1] for k in _pod.get("kroki", []) if len(k) > 1)   # 2.10: wzory „pod spodem” (np. t = (x.mean() - 500) / se) — szukajka rozpozna wklejony wzór
            tresc = " ".join(filter(None, [c.get("cel", ""), c.get("narzedzie", ""), c.get("zbior", ""), c.get("regula", ""), strip_html(c.get("opis")), strip_html(c.get("przyklad")), _wzory, " ".join(_syn(c))]))
            wpis_ix = {"tab": c["tab"], "id": c["id"], "tytul": c.get("nazwa", "") or c.get("title", ""), "tresc": tresc}
            if _syn(c):
                wpis_ix["synonimy"] = " | ".join(_syn(c))   # 07.11: synonim = do znalezienia (waga 8, nie 1 jak treść)
            if c.get("fraza"):
                wpis_ix["fraza"] = c["fraza"]   # auto-autor: zgłoszenie, z którego powstał wpis (łańcuch zamienia chip BRAKI w link)
            indeks.append(wpis_ix)
        else:
            kat = c.get("category", "")
            tresc = ((kat + ". ") if kat else "") + strip_html(c.get("html"))
            wpis_ix = {"tab": c["tab"], "id": c["id"], "tytul": c.get("title", ""),
                       "tresc": tresc, "kategoria": kat}
            if _syn(c):
                wpis_ix["synonimy"] = " | ".join(_syn(c))   # 14.11: nagłówki działów też mają synonimy („Uczenie nienadzorowane” ← klasteryzacja)
            indeks.append(wpis_ix)

    manifest = {"wersja": "2026-08-01a", "pliki": pliki_manifest}
    # Pula zadań generatora „Bez AI” (data/pula-zadan/*.js, doładowywane przez pracownia.js przy 1. wejściu w Generuj zadanie): spis plików i liczby per temat/poziom.
    _pula_dir = os.path.join(SITE, "data", "pula-zadan")
    if os.path.isdir(_pula_dir):
        _pp, _licz = [], {}
        for _f in sorted(os.listdir(_pula_dir)):
            if not _f.endswith(".js"):
                continue
            _pp.append("data/pula-zadan/" + _f)
            _t = open(os.path.join(_pula_dir, _f), encoding="utf-8").read()
            _m = re.search(r"concat\((\[.*\])\);\s*$", _t, re.S)
            if _m:
                for _z in json.loads(_m.group(1)):
                    _d = _licz.setdefault(_z.get("temat", "?"), {"easy": 0, "medium": 0, "hard": 0})
                    _d[_z.get("difficulty", "easy")] = _d.get(_z.get("difficulty", "easy"), 0) + 1
        manifest["pula_zadan"] = {"pliki": _pp, "liczba": sum(sum(v.values()) for v in _licz.values()), "tematy": _licz}
    if ukryte:   # nagłówki „Dopisane” z pustą rezerwą — app.js nie wtapia ich pełnych komórek
        tab_kom = {(rel, c["id"]): c.get("tab", "") for _i, rel, kom in wczytane for c in kom}
        manifest["ukryte"] = sorted(tab_kom[k] + "||" + k[1] for k in ukryte)
    # teksty do wektorów (bez kodu, ze ścieżką działu i synonimami) — czyta generuj_embeddingi.py; przeglądarka ich nie ładuje
    with open(os.path.join(SITE, "data", "sem-teksty.json"), "w", encoding="utf-8") as f:
        json.dump(SEM, f, ensure_ascii=False)

    out_manifest = os.path.join(SITE, "data", "manifest.js")
    with open(out_manifest, "w", encoding="utf-8") as f:
        f.write("// AUTOGENEROWANE przez generuj_manifest.py — NIE edytować ręcznie.\n")
        f.write("// Lekki spis wszystkich plików danych + szkielety komórek (bez ciężkiej treści).\n")
        f.write("// Pole `kolejnosc` jest jawne i odpięte od nazw plików — źródło prawdy dla spisu treści.\n")
        f.write("window.MANIFEST = " + json.dumps(manifest, ensure_ascii=False, indent=2) + ";\n")

    # 19.11: główne hasło pojęcia (para „hasło + pojęcie” w wyszukiwarce bierze hasło główne)
    sys.path.insert(0, os.path.join(SITE, "_radar"))
    from glowne_hasla import dodaj_gl
    dodaj_gl(indeks)

    out_indeks = os.path.join(SITE, "data", "index-wyszukiwarki.js")
    with open(out_indeks, "w", encoding="utf-8") as f:
        f.write("// AUTOGENEROWANE przez generuj_manifest.py — NIE edytować ręcznie.\n")
        f.write("// Prebudowany indeks wyszukiwarki (tytuł + odchudzona treść, bez kodu/HTML).\n")
        f.write("window.INDEKS_WYSZUKIWARKI = " + json.dumps(indeks, ensure_ascii=False) + ";\n")

    print(f"\nOK. Plików w manifeście: {len(pliki_manifest)} | komórek (szkielety): {licznik_komorek}"
          f" | pozycji w indeksie: {len(indeks)}")
    print(f"   -> {out_manifest}")
    print(f"   -> {out_indeks}")
    rozmiar_m = os.path.getsize(out_manifest) / 1024
    rozmiar_i = os.path.getsize(out_indeks) / 1024
    print(f"   rozmiary: manifest {rozmiar_m:.0f} KB, indeks {rozmiar_i:.0f} KB")


if __name__ == "__main__":
    # najpierw spis parametrów i generowany z niego Słownik parametrów (to plik danych Kompendium), potem manifest
    import runpy
    for skrypt in ("spis_parametrow.py", "slownik_parametrow.py", "kontrola_slownika.py", "zobacz_tez.py"):   # 29.10: kontrola = raport zaległości _radar/KONTROLA-SLOWNIKA.md
        try:
            runpy.run_path(os.path.join(SITE, "_radar", skrypt), run_name="__main__")
        except Exception as e:
            print(skrypt, "pominięty —", e)
    zbuduj()
    # 19.11 (3K czat 3): notatniki .ipynb ciemnych bloków Keras / PyTorch (Colab / Jupyter) + spis data/notatniki.js
    try:
        runpy.run_path(os.path.join(SITE, "_radar", "notatniki.py"), run_name="notatniki")["main"]()
    except Exception as e:
        print("notatniki.py pominięty —", e)
    # stan „złotego standardu” (widok Pracowni „📈 Stan standardu”) — po manifeście, bo bierze z niego grupy i Części
    try:
        runpy.run_path(os.path.join(SITE, "_radar", "stan_standardu.py"), run_name="__main__")
    except Exception as e:
        print("stan_standardu.py pominięty —", e)
    # nowa wersja danych → nowy BUILD_V w index.html (loader dokleja ?v=…), żeby przeglądarka nie brała starych plików z pamięci
    try:
        import re as _re, time as _time
        _ip = os.path.join(SITE, "index.html")
        _h = open(_ip, encoding="utf-8").read()
        # 20.11: wersja = odcisk TREŚCI plików data/ (nie godzina) — to samo przeliczenie daje ten sam index.html,
        # więc po pierwszym START na świeżym klonie git nie widzi zmian (git pull na świeżym klonie działa)
        import hashlib as _hl
        _md = _hl.md5()
        for _dp, _dn, _fn in sorted(os.walk(os.path.join(SITE, "data"))):
            _dn.sort()
            for _f in sorted(_fn):
                if _f.endswith(".js") and not _f.startswith("embeddingi"):
                    _md.update(_f.encode()); _md.update(open(os.path.join(_dp, _f), "rb").read())
        _bv = _md.hexdigest()[:14]
        _h2 = _re.sub(r'window\.BUILD_V="[^"]*"', 'window.BUILD_V="' + _bv + '"', _h)
        # 9.10: generowane pliki data/*.js w <script> (manifest, indeks, dopiski-auto…) też z nową wersją — wcześniej miały stałe ?v=,
        # więc przeglądarka mogła wziąć STARY manifest przy ŚWIEŻYM pliku Słownika parametrów (hasło auto-autora lądowało na dole Kompendium)
        _h2 = _re.sub(r'(<script src="data/[^"?]+\.js)\?v=[^"]*"', lambda m: m.group(1) + '?v=' + _bv + '"', _h2)
        # 21.12 (Marcin widział stare pliki mimo F5): js/ i css/ z ?v= = odcisk treści pliku — zmiana kodu → nowy adres
        def _odcisk(m):
            _pp = os.path.join(SITE, m.group(2))
            if not os.path.isfile(_pp): return m.group(0)
            return m.group(1) + m.group(2) + '?v=' + _hl.md5(open(_pp, "rb").read().replace(b"\r\n", b"\n")).hexdigest()[:10] + '"'
        _h2 = _re.sub(r'((?:src|href)=")((?:js|css)/[^"?]+\.(?:js|css))\?v=[^"]*"', _odcisk, _h2)
        if _h2 != _h:
            open(_ip, "w", encoding="utf-8").write(_h2)
            print("   -> BUILD_V podbity (świeże pliki danych w przeglądarce)")
    except Exception as e:
        print("BUILD_V nie podbity —", e)
