# Audyt (Pracownia) → bridge → ten skrypt: zmienia/usuwa pole `wynik` wskazanych wpisów, zachowując format plików.
# Wejście: ścieżka do JSON [{"tab":..., "id":..., "wynik": "tekst" | null}]. Wyjście: JSON {"zmieniono": n, "brak": [id…]}.
import json, os, sys, glob

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
zmiany = json.load(open(sys.argv[1], encoding="utf-8"))
po_id = {(z["tab"], z["id"]): z for z in zmiany}
zrobione = set()

def popraw(c):
    z = po_id.get((c.get("tab"), c.get("id")))
    if not z or c.get("type") != "metoda":
        return False
    if z.get("wynik") is None:
        c.pop("wynik", None)
    else:
        c["wynik"] = z["wynik"]
    zrobione.add((c["tab"], c["id"]))
    return True

for f in glob.glob(os.path.join(SITE, "data", "kompendium", "**", "*.js"), recursive=True):
    tekst = open(f, encoding="utf-8").read()
    if not any('"id": "%s"' % k[1] in tekst for k in po_id):
        continue
    linie = tekst.split("\n")
    jednoliniowy = any(l.startswith('  {"tab"') and l.rstrip().rstrip(",").endswith("}") for l in linie)
    zmieniony = False
    if jednoliniowy:
        for i, l in enumerate(linie):
            s = l.strip()
            if not s.startswith('{"tab"'):
                continue
            przecinek = s.endswith(",")
            try:
                c = json.loads(s.rstrip(","))
            except Exception:
                continue
            if popraw(c):
                linie[i] = "  " + json.dumps(c, ensure_ascii=False) + ("," if przecinek else "")
                zmieniony = True
        if zmieniony:
            open(f, "w", encoding="utf-8").write("\n".join(linie))
    else:
        a = tekst.index("...[") + 3
        b = tekst.rindex("]")
        tab = json.loads(tekst[a:b + 1])
        for c in tab:
            zmieniony = popraw(c) or zmieniony
        if zmieniony:
            open(f, "w", encoding="utf-8").write(tekst[:a] + json.dumps(tab, ensure_ascii=False, indent=2) + tekst[b + 1:])

print(json.dumps({"zmieniono": len(zrobione), "brak": [k[1] for k in po_id if k not in zrobione]}, ensure_ascii=False))
