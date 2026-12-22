# Test CI (20.11): niezamknięte / nadmiarowe znaczniki HTML w treści haseł (sens, opis, intro, regula, panele…).
# Jeden niezamknięty <code> w haśle wkłada WSZYSTKIE kolejne hasła do środka → psuje układ i selektory CSS
# (tak zniknął przycisk „⤢ Otwórz szeroko”). Wyjście: „ZNACZNIKI OK 0” albo „ZNACZNIKI BŁĄD n” + lista (max 10).
import glob, json, os, re, sys
from html.parser import HTMLParser

R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
os.chdir(R)
PUSTE = {'br', 'hr', 'img', 'input', 'meta', 'link', 'wbr', 'col', 'area', 'source', 'param', 'track', 'embed'}
SAMOZAMYKALNE = {'p', 'li', 'td', 'th', 'tr', 'option', 'dt', 'dd'}   # HTML pozwala nie zamykać — nie psują układu
KOD = {'przyklad', 'wynik', 'starter', 'solution', 'checkerCode', 'rozwiazanie', 'kod', 'zwraca', 'id', 'tab', 'type', 'koncept', 'plik'}


class P(HTMLParser):
    def __init__(s):
        super().__init__(convert_charrefs=True); s.st = []; s.zle = []

    def handle_starttag(s, t, a):
        if t not in PUSTE: s.st.append(t)

    def handle_endtag(s, t):
        if t in PUSTE: return
        if t not in s.st:
            s.zle.append('nadmiarowe </' + t + '>'); return
        while s.st:
            x = s.st.pop()
            if x == t: break
            if x not in SAMOZAMYKALNE: s.zle.append('niezamknięte <' + x + '>')


def sprawdz(v):
    if '<' not in v: return []
    p = P()
    try:
        p.feed(v); p.close()
    except Exception as e:
        return ['błąd: ' + str(e)]
    return p.zle + ['niezamknięte <' + x + '>' for x in p.st if x not in SAMOZAMYKALNE]


bledy = []


def chodz(o, sc, cid, f):
    if isinstance(o, str):
        z = sprawdz(o)
        if z: bledy.append(f'{os.path.basename(f)} {cid}{sc}: {", ".join(z)}')
    elif isinstance(o, dict):
        for k, v in o.items():
            if not (k in KOD and isinstance(v, str)): chodz(v, sc + '.' + k, cid, f)
    elif isinstance(o, list):
        for i, v in enumerate(o): chodz(v, sc, cid, f)


for f in glob.glob('data/**/*.js', recursive=True):
    if '/bazy/' in f or f.endswith(('manifest.js', 'index-wyszukiwarki.js', 'embeddingi.js')): continue
    t = open(f, encoding='utf-8').read()
    if 'push(' in t:
        try:
            i = t.index('push('); o = json.loads(t[t.index('[', i):t.rindex(']') + 1])
        except Exception:
            continue
        for c in o:
            if isinstance(c, dict): chodz(c, '', c.get('id'), f)
        continue
    m = re.search(r'=\s*([\[{])', t)
    if not m: continue
    try:
        o = json.loads(t[m.start(1):t.rfind(']' if m.group(1) == '[' else '}') + 1])
    except Exception:
        continue
    chodz(o, '', '-', f)

print(f'ZNACZNIKI {"OK" if not bledy else "BŁĄD"} {len(bledy)}')
for b in bledy[:10]: print(' ', b)
sys.exit(1 if bledy else 0)
