# Kontrola „regula = jedno krótkie zdanie” (3W2 czat 7c cz. 3, Marcin 14.11.2026).
# regula stoi pod nazwą hasła (pogrubiona w karcie wyszukiwarki) — ma być JEDNYM zdaniem; reszta idzie do `sens`.
# Użycie: python _radar/regula_zdania.py          → „regula > 1 zdanie: N” (+ do 10 id)
#         from regula_zdania import podziel, dlugie  (testy_ci.py pkt 6e)
import glob, html, json, os, re, sys

R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SKR = r'(?:np|tzn|itp|itd|m\.in|wg|ok|dot|tj|por|zob|maks|min|nr|tys|mln|zł|pkt|szt|vs|e\.g|i\.e|Mr|Mrs|Dr|ang|r)'


def podziel(tekst):
    """Dzieli tekst na zdania; chroni kod w `…`, cudzysłowy, nawiasy, skróty (np., itp.) i obiekt.metoda."""
    prot = {}

    def p(m):
        k = '\x00%d\x00' % len(prot); prot[k] = m.group(0); return k
    t = html.unescape(tekst or '')
    t = re.sub(r'`[^`]*`', p, t)
    t = re.sub(r'„[^”]*”', p, t)
    t = re.sub(r'"[^"]*"', p, t)
    for _ in range(3):
        t = re.sub(r'\([^()]*\)', p, t)
    t = re.sub(r'\b' + SKR + r'\.', p, t)
    t = re.sub(r'\w\.\w', p, t)
    cz = re.split(r'(?<=[.!?])\s+(?=[A-ZŁŚŻŹĆŃÓĄĘ„"\x00\d]|[a-z_]\w*(?:[.(\x00:]|_\w|\s=\s))', t.strip())

    def odk(x):
        while '\x00' in x:
            for k, v in prot.items():
                x = x.replace(k, v)
        return x
    return [odk(c).strip() for c in cz if c.strip()]


def dlugie():
    """id haseł Leksykonu (type metoda), których regula ma więcej niż 1 zdanie."""
    out = []
    for f in sorted(glob.glob(os.path.join(R, 'data/**/*.js'), recursive=True)):
        if '/bazy/' in f or f.endswith(('manifest.js', 'index-wyszukiwarki.js', 'embeddingi.js')):
            continue
        t = open(f, encoding='utf-8').read()
        if '"leksykon"' not in t:
            continue
        try:
            i = t.index('push('); cells = json.loads(t[t.index('[', i):t.rindex(']') + 1])
        except Exception:
            continue
        out += [c['id'] for c in cells if c.get('tab') == 'leksykon' and c.get('type') == 'metoda'
                and len(podziel(c.get('regula', ''))) > 1]
    return out


if __name__ == '__main__':
    d = dlugie()
    print(f'regula > 1 zdanie: {len(d)}' + (' (' + ', '.join(d[:10]) + ')' if d else ''))
