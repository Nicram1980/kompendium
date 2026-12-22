#!/usr/bin/env python3
# SPIS PARAMETRÓW (30.09): funkcja → parametry użyte w kodzie strony → gdzie opisane.
# Tylko AST kodu strony (bez importu bibliotek) — działa wszędzie, przeliczany przez generuj_manifest.py.
# Wynik: data/spis-parametrow.js (window.SPIS_PARAMETROW) + raport _radar/SPIS-PARAMETROW.md.
import json, ast, glob, os, re, collections

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
MODULY = {'np', 'pd', 'stats', 'plt', 'sns', 'sqlite3', 'math', 'random', 'json', 'datetime', 'sklearn', 'ndimage'}
WARSTWA = [('01-czesc-I', 'Python'), ('02-czesc-II', 'Python'), ('03-czesc-III', 'Python'), ('04-czesc-IV', 'NumPy'),
           ('05-czesc-V', 'pandas'), ('06-czesc-VI', 'SQL'), ('09-czesc-X', 'Statystyka'), ('07-czesc-VII', 'Wizualizacja'), ('dzial-parametry', 'Parametry'),
           ('wizualizacja', 'Wizualizacja'), ('10-czesc-XI', 'Wizualizacja'), ('12-czesc-XII', 'ML'), ('fundamenty-ml', 'ML')]
W_PORZADKACH = {'Python', 'NumPy', 'pandas', 'SQL', 'Statystyka', 'Parametry', 'Wizualizacja', 'ML'}
MOD_WARSTWA = {'np': 'NumPy', 'pd': 'pandas', 'plt': 'Wizualizacja', 'sns': 'Wizualizacja', 'stats': 'Statystyka', 'math': 'Python', 'random': 'Python', 'json': 'Python', 'datetime': 'Python', 'sqlite3': 'SQL'}
POMIN = {'print', 'sprawdz', 'range', 'len', 'dict', 'zip', 'enumerate', 'lambda'}


import sys as _s, os as _o; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__)))
from kody_hasla import uzupelnij as _uzupelnij_kody   # 19.11 „jeden kod” krok 4

def komorki(sciezka):
    return _uzupelnij_kody(_komorki0(sciezka))


def _komorki0(sciezka):
    t = open(sciezka, encoding='utf-8').read()
    try:
        i = t.index('push('); return json.loads(t[t.index('[', i):t.rindex(']') + 1])
    except Exception:
        return []


def warstwa(plik):
    for klucz, w in WARSTWA:
        if klucz in plik: return w
    return 'inne'


def nazwa_funkcji(f):
    if isinstance(f, ast.Name): return f.id
    if isinstance(f, ast.Attribute):
        czesci = [f.attr]; v = f.value
        while isinstance(v, ast.Attribute): czesci.append(v.attr); v = v.value
        if isinstance(v, ast.Name): czesci.append(v.id)
        czesci.reverse()
        if czesci[0] in MODULY: return '.'.join(czesci[-2:]) if len(czesci) > 2 else '.'.join(czesci)
        return '.' + czesci[-1]
    return None


def zbuduj():
    wszystkie = []
    for f in sorted(glob.glob(os.path.join(ROOT, 'data', '**', '*.js'), recursive=True)):   # 29.10: sorted — ta sama kolejność na Windows i Linux
        if '/bazy/' in f or f.endswith(('manifest.js', 'index-wyszukiwarki.js', 'przekroje.js', 'embeddingi.js', 'zmienne.js', 'spis-parametrow.js', 'przekierowania.js', 'dopiski-auto.js', 'modele-widok.js', 'zobacz-tez.js', 'czytanie.js')): continue
        for c in komorki(f): wszystkie.append((os.path.relpath(f, ROOT), c))

    # wpisy Leksykonu: tokeny nazwy → wpisy; tekst wpisu (gdzie szukamy opisu parametru)
    IDENT = re.compile(r'[A-Za-z_][A-Za-z0-9_]*')
    dom = collections.defaultdict(list); tekst = {}; plik_wpisu = {}; przekrojowe = {}; przyk = {}; nazwy = {}
    TABELE = {}
    try:
        _t = open(os.path.join(ROOT, 'data', 'modele-widok.js'), encoding='utf-8').read()
        for _v in json.JSONDecoder().raw_decode(_t[_t.index('{'):])[0].values():
            if isinstance(_v, dict) and _v.get('haslo'):
                TABELE[_v['haslo']] = TABELE.get(_v['haslo'], '') + ' ' + ' '.join(_p['n'] + ' ' + _p.get('co', '') for _s in ('parametry', 'atrybuty') for _p in _v.get(_s, []))
    except (OSError, ValueError):
        pass
    for f, c in wszystkie:
        if c.get('tab') != 'leksykon' or c.get('type') != 'metoda': continue
        t = ' '.join(str(c.get(k) or '') for k in ('nazwa', 'regula', 'opis')) + ' ' + json.dumps(c.get('czytanie') or '', ensure_ascii=False)
        t += ' ' + TABELE.get(c['id'], '')   # P1 przejrzystości (12.12): tabela „Parametry i atrybuty” stoi w haśle — parametr z niej jest opisany
        tekst[c['id']] = t; plik_wpisu[c['id']] = f; przyk[c['id']] = c.get('przyklad') or ''; nazwy[c['id']] = c.get('nazwa') or ''
        for tok in IDENT.findall(c.get('nazwa') or ''): dom[tok].append(c['id'])
        if 'dzial-parametry' in f:
            for tok in IDENT.findall(c.get('nazwa') or ''): przekrojowe[tok] = c['id']

    # 30.09: kod łańcucha pojęć (js/lancuch.js, pola kod:"…") też jest kodem strony
    try:
        lt = open(os.path.join(ROOT, 'js', 'lancuch.js'), encoding='utf-8').read()
        for m in re.finditer(r'kod:"((?:[^"\\]|\\.)*)"', lt):
            try: wszystkie.append(('js/lancuch.js', {'tab': 'lancuch', 'kod': json.loads('"' + m.group(1) + '"')}))
            except Exception: pass
    except OSError:
        pass
    uzycia = collections.defaultdict(lambda: collections.defaultdict(int))
    for f, c in wszystkie:
        kody = [c.get(k) for k in ('przyklad', 'starter', 'solution', 'code', 'kod')]
        if isinstance(c.get('pod_spodem'), dict): kody.append(c['pod_spodem'].get('kod'))
        for kod in kody:
            if not kod or not isinstance(kod, str): continue
            try: drzewo = ast.parse(kod)
            except SyntaxError: continue
            wlasne = {w.name for w in ast.walk(drzewo) if isinstance(w, (ast.ClassDef, ast.FunctionDef))}
            for w in ast.walk(drzewo):
                if isinstance(w, ast.Call) and w.keywords:
                    fn = nazwa_funkcji(w.func)
                    if not fn or fn.split('.')[-1] in POMIN or fn in wlasne: continue
                    for kw in w.keywords:
                        # named aggregation: .agg(nowa_kolumna=("kol", "funkcja")) — to nazwy wyniku, nie parametry
                        if kw.arg and not (fn.endswith('agg') and isinstance(kw.value, ast.Tuple)) and not fn.endswith('filter_by'): uzycia[fn][kw.arg] += 1   # filter_by(kolumna=…) — nazwy kolumn, nie parametry

    def slowo(p, t): return re.search(r'(?<![A-Za-z0-9_])' + re.escape(p) + r'(?![A-Za-z0-9_])', t) is not None
    spis = {}
    for fn, par in uzycia.items():
        ost = fn.split('.')[-1]
        kandydaci = dom.get(ost, [])
        # dom funkcji: najpierw wpis, którego nazwa zaczyna się od tej funkcji, w warstwach porządkowanych
        # 29.10: pewniejszy wybór domu — najpierw wpis, którego NAZWA zawiera to samo wywołanie (np.round → „np.round(…)”,
        # .replace → „.replace(…)”, sum → „sum(…)” bez kropki), potem warstwa zgodna z modułem (np. → NumPy, pd. → pandas)
        mod = fn.split('.')[0] if '.' in fn.lstrip('.') and not fn.startswith('.') else None
        if fn.startswith('.'):   # metoda obiektu: „.sort(” / „sort(” / „lista.sort(”, ale nie funkcja modułu „np.sort(”
            wz_wyw = re.compile(r'(?:(?<![\w.])|(?<![\w.])(?!(?:' + '|'.join(MODULY) + r')\.)\w+\.|(?<![\w])\.)' + re.escape(ost) + r'\s*\(')
        elif mod: wz_wyw = re.compile(r'(?<![\w.])' + re.escape(fn) + r'(?!\w)')
        else: wz_wyw = re.compile(r'(?<![\w.])' + re.escape(fn) + r'\s*\(')
        def ranga(i):
            w = warstwa(plik_wpisu[i])
            return (w not in W_PORZADKACH, bool(mod) and not wz_wyw.search(nazwy[i]), -sum(slowo(p, tekst[i]) for p in par), not wz_wyw.search(nazwy[i]), not (mod in MOD_WARSTWA and w == MOD_WARSTWA[mod]),
                    not re.search(r'(?<![\w])' + re.escape(ost) + r'\s*\(', nazwy[i]),
                    not re.match(r'\W*' + re.escape(ost), re.sub(r'^[\w.]*\.', '', i)), i)
        kandydaci = sorted(kandydaci, key=ranga)
        if not kandydaci:   # 2.10: klasa bez wpisu o tej nazwie (np. DecisionTreeClassifier) → wpis, którego PRZYKŁAD ją wywołuje
            wz = re.compile(r'(?<![A-Za-z0-9_])' + re.escape(ost) + r'\(')
            kandydaci = sorted([i for i, k in przyk.items() if wz.search(k)], key=lambda i: warstwa(plik_wpisu[i]) not in W_PORZADKACH)[:5]
        d = kandydaci[0] if kandydaci else None
        spis[fn] = {'dom': d, 'warstwa': warstwa(plik_wpisu[d]) if d else 'brak wpisu', 'parametry': {}}
        for p, n in par.items():
            gdzie = next((i for i in kandydaci if slowo(p, tekst[i])), None)
            if not gdzie:   # opis parametru w innym wpisie, który wymienia tę funkcję (np. Many-to-Many przy relationship)
                gdzie = next((i for i, t in tekst.items() if slowo(ost, t) and slowo(p, t)), None)
            spis[fn]['parametry'][p] = {'uzycia': n, 'opisany_w': gdzie, 'przekrojowy': przekrojowe.get(p)}

    with open(os.path.join(ROOT, 'data', 'spis-parametrow.js'), 'w', encoding='utf-8') as f:
        f.write('// AUTOGENEROWANE przez _radar/spis_parametrow.py (wołane z generuj_manifest.py) — NIE edytować.\n')
        f.write('// funkcja → {dom: id wpisu, warstwa, parametry: {nazwa: {uzycia, opisany_w, przekrojowy}}}\n')
        f.write('window.SPIS_PARAMETROW = ' + json.dumps(spis, ensure_ascii=False) + ';\n')

    # raport
    wiersze = []; stat = collections.Counter()
    for fn, s in spis.items():
        for p, d in s['parametry'].items():
            ok = d['opisany_w'] or d['przekrojowy']
            stat[(s['warstwa'] in W_PORZADKACH, bool(ok))] += 1
            if not ok: wiersze.append((s['warstwa'] in W_PORZADKACH, -d['uzycia'], s['warstwa'], fn, p, d['uzycia'], s['dom']))
    wiersze.sort()
    r = ['# Spis parametrów — braki (generowane)', '',
         f"W warstwach po porządkach: opisane {stat[(True, True)]}, BRAK {stat[(True, False)]}. Poza (wizualizacja, ML, inne): opisane {stat[(False, True)]}, brak {stat[(False, False)]}.", '',
         '| warstwa | funkcja | parametr | użyć | dom (wpis) |', '|---|---|---|---|---|']
    for w in sorted(wiersze, key=lambda x: (not x[0], x[1])):
        r.append(f'| {w[2]} | `{w[3]}` | `{w[4]}` | {w[5]} | {w[6] or "— (brak wpisu funkcji)"} |')
    open(os.path.join(ROOT, '_radar', 'SPIS-PARAMETROW.md'), 'w', encoding='utf-8').write('\n'.join(r) + '\n')
    print(f"spis parametrów: {len(spis)} funkcji | w porządkach: opisane {stat[(True, True)]}, brak {stat[(True, False)]} | poza: brak {stat[(False, False)]}")
    return spis


if __name__ == '__main__':
    zbuduj()
