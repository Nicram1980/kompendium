#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# STAN „ZŁOTEGO STANDARDU” (9.10) — licznik postępu dla widoku Pracowni „📈 Stan standardu” (js/stan.js).
# Przechodzi po wszystkich plikach data/kompendium/**/*.js (każda tablica CELLS_*), ocenia każdy wpis wg reguł
# z instrukcji podnoszenia haseł (stopnie A/B/C) i zapisuje data/stan-standardu.js (window.STAN_STANDARDU).
# Grupy i Części jak w lewym panelu — z data/manifest.js (dlatego generuj_manifest.py woła ten skrypt PO manifeście).
#
# Reguły:
#   metoda z polem `standard`:  A → regula, opis, przyklad, wynik (gdy przykład drukuje), na5, czytanie, sterowanie
#                               B → regula, opis, przyklad, na5
#                               C → regula, opis, przyklad
#     brak któregoś pola → „oznaczone, z brakami” (liczone jako do zrobienia, z listą braków)
#   metoda bez `standard`: na5 + czytanie + sterowanie → „prawie gotowe, brak oznaczenia”; inaczej „do zrobienia”
#   koncept: liczony w Słowniku pojęć i Trikach (oraz wszędzie, gdzie ma pole `standard`) — w standardzie, gdy ma pole
#     `standard` i treść (intro/html)
#   Słownik parametrów (plik generowany): parametr (sp-…) w standardzie, gdy ma opis + tabelę wartości + pułapkę;
#     atrybut (sa-…) — opis + pułapkę (atrybuty nie mają tabeli wartości).
import os, re, json, glob, subprocess, sys, time

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
sys.path.insert(0, ROOT)
try:
    from generuj_manifest import wytnij_tablice_json
except Exception:   # zapas: prosty wycinek
    def wytnij_tablice_json(t):
        i = t.find('.push(')
        i = t.find('[', i + 6 if i >= 0 else 0)
        return t[i:t.rindex(']') + 1]

WYMAGANE = {
    'A': ['regula', 'opis', 'przyklad', 'wynik', 'na5', 'czytanie', 'sterowanie'],
    'B': ['regula', 'opis', 'przyklad', 'na5'],
    'C': ['regula', 'opis', 'przyklad'],
}
# v92: NOWY (odchudzony) standard — wpis z polem `nowy_standard: true`: sens (regula) + jeden przykład + panel „Co jeśli…”
# z przyciskami pułapek + linijka „Dalej:”. Stopień A/B/C zostaje (liczy się jak dotąd), osobno licznik N.
WYMAGANE_NOWY = ['regula', 'przyklad', 'wynik', 'sterowanie', 'pulapki', 'dalej']
KONCEPTY_W = ('dzial-slownik/', 'dzial-triki/')   # tu koncepty to hasła (gdzie indziej — nagłówki grup metod)


def komorki(sciezka):
    """Wszystkie komórki pliku danych (każda tablica CELLS_*). JSON, a gdy się nie da — node."""
    t = open(sciezka, encoding='utf-8').read()
    try:
        w = json.loads(wytnij_tablice_json(t))
        if t.count('.push(') <= 1 and t.count('window.CELLS_') <= 2:
            return wspolne_panele(w)
    except Exception:
        pass
    kod = ('global.window={};eval(require("fs").readFileSync(process.argv[1],"utf8"));const o=[];'
           'for(const k of Object.keys(window))if(/^CELLS_/.test(k)&&Array.isArray(window[k]))o.push(...window[k]);'
           'process.stdout.write(JSON.stringify(o))')
    r = subprocess.run(['node', '-e', kod, sciezka], capture_output=True, text=True, encoding='utf-8')
    if r.returncode:
        raise ValueError((r.stderr or 'node: błąd').strip().splitlines()[-1][:200])
    return wspolne_panele(json.loads(r.stdout))


def wspolne_panele(w):
    """3W2 czat 9: hasło z `sterowanie_z` korzysta z panelu innego hasła (wspólny panel kilku modeli) — liczy się jak własny"""
    po_id = {c.get('id'): c for c in w if isinstance(c, dict)}
    for c in w:
        if isinstance(c, dict) and c.get('sterowanie_z') and not c.get('sterowanie'):
            z = po_id.get(c['sterowanie_z'])
            if z and z.get('sterowanie'): c['sterowanie'] = z['sterowanie']
    return w


def pelne(v):
    if v is None: return False
    if isinstance(v, str): return bool(v.strip())
    if isinstance(v, (list, dict)): return bool(v)
    return True


def drukuje(kod):
    return bool(re.search(r'(?<![A-Za-z0-9_.])print\s*\(', kod or ''))


def nazwa(c):
    return re.sub(r'\s+', ' ', str(c.get('nazwa') or c.get('title') or c.get('id')))[:90]


def ocen_metode(c):
    """→ (stan, stopień, braki). stan: 'standard' | 'braki' | 'prawie' | 'brak'"""
    st = c.get('standard')
    if c.get('nowy_standard'):
        braki = []
        for p in WYMAGANE_NOWY:
            # 19.11 „jeden kod”: kod i wynik hasła z panelem dają pokrętła (szablon panelu), osobny przyklad / wynik zbędny
            if c.get('jeden_kod') is not False and p in ('przyklad', 'wynik') and (c.get('sterowanie') or c.get('sterowanie_z')): continue
            if p == 'wynik' and not drukuje(c.get('przyklad')): continue
            v = (c.get('sterowanie') or {}).get('pulapki') if p == 'pulapki' else c.get(p)
            if not pelne(v): braki.append(p)
        return ('standard' if not braki else 'braki'), (st if st in WYMAGANE else 'C'), braki
    if st in WYMAGANE:
        braki = []
        for p in WYMAGANE[st]:
            if p == 'wynik' and not drukuje(c.get('przyklad')): continue
            if p == 'czytanie':
                if not (pelne(c.get('czytanie')) or pelne(c.get('czytanie_z'))): braki.append(p)
            elif not pelne(c.get(p)): braki.append(p)
        return ('standard' if not braki else 'braki'), st, braki
    ma = [p for p in ('na5', 'czytanie', 'sterowanie') if pelne(c.get(p)) or (p == 'czytanie' and pelne(c.get('czytanie_z')))]
    if len(ma) == 3: return 'prawie', None, ['oznaczenie standard']
    return 'brak', None, [p for p in ('regula', 'opis', 'przyklad', 'na5', 'czytanie', 'sterowanie') if not (pelne(c.get(p)) or (p == 'czytanie' and pelne(c.get('czytanie_z'))))]


def ocen_koncept(c):
    st = c.get('standard')
    tresc = pelne(c.get('intro')) or pelne(c.get('html'))
    if st in WYMAGANE:
        return ('standard', st, []) if tresc else ('braki', st, ['treść'])
    return 'brak', None, ['oznaczenie standard'] + ([] if tresc else ['treść'])


def ocen_slownik_param(c):
    h = c.get('intro') or ''
    po_meta = re.sub(r'^\s*<p class="sp-meta">.*?</p>(\s*<p class="sp-tez">.*?</p>)?', '', h, count=1, flags=re.S)   # 09.11: „Należy też do” pod metą
    m = re.match(r'\s*<p>(?!<b>)(.*?)</p>', po_meta, flags=re.S)
    braki = []
    if not (m and m.group(1).strip()): braki.append('opis')
    if c['id'].startswith('sp-') and 'class="mc-tab"' not in h: braki.append('tabela')
    if 'Pułapka:' not in h: braki.append('pułapka')
    return ('standard' if not braki else 'brak'), ('S' if not braki else None), braki


def manifest():
    p = os.path.join(ROOT, 'data', 'manifest.js')
    try:
        t = open(p, encoding='utf-8').read()
        return json.loads(t[t.index('=') + 1:].rstrip().rstrip(';'))
    except Exception:
        return {'pliki': []}


def nowa_czesc(rel, info, tytul):
    return {'plik': rel, 'tytul': tytul, 'kolejnosc': info.get('czescKolejnosc') or info.get('kolejnosc') or 999,
            'wpisow': 0, 'standard': 0, 'A': 0, 'B': 0, 'C': 0, 'S': 0, 'N': 0, 'prawie': 0, 'braki': 0, 'do_zrobienia': 0, 'lista': []}


def zbuduj():
    M = manifest()
    info_pliku = {w['plik']: w for w in M.get('pliki', [])}
    grupy, bledy = {}, []
    pliki = sorted(glob.glob(os.path.join(ROOT, 'data', 'kompendium', '**', '*.js'), recursive=True))
    # 20.12: `sterowanie_z` może wskazywać panel z INNEGO pliku (np. FaceNet → cosine_similarity w części NumPy) — najpierw zbiór wszystkich paneli
    wczytane = {}
    for f in pliki:
        try: wczytane[f] = komorki(f)
        except Exception as e: wczytane[f] = e
    panele = {c['id']: c['sterowanie'] for kom in wczytane.values() if isinstance(kom, list)
              for c in kom if isinstance(c, dict) and c.get('id') and c.get('sterowanie')}
    for kom in wczytane.values():
        if isinstance(kom, list):
            for c in kom:
                if isinstance(c, dict) and c.get('sterowanie_z') and not c.get('sterowanie') and panele.get(c['sterowanie_z']):
                    c['sterowanie'] = panele[c['sterowanie_z']]
    for f in pliki:
        rel = os.path.relpath(f, ROOT).replace(os.sep, '/')
        try:
            kom = wczytane[f]
            if isinstance(kom, Exception): raise kom
        except Exception as e:
            bledy.append({'plik': rel, 'blad': str(e)[:200]}); continue
        info = info_pliku.get(rel, {})
        slownik_par = 'dzial-slownik-parametrow/' in rel
        g_et = info.get('grupaEtykieta') or re.sub(r'^Dział\s+', '', info.get('dzial') or '') or 'Inne'
        g = grupy.setdefault(g_et, {'etykieta': g_et, 'kolejnosc': info.get('grupaKolejnosc') or 900 + (info.get('kolejnosc') or 0) / 1000, 'czesci': []})
        # Część = sekcja poziomu 1 (jak w lewym panelu: każda sekcja poziomu 1 to osobny węzeł Części), osobno per zakładka
        biezaca, nr = {}, 0
        def czesc_dla(tab, tytul=None):
            nonlocal nr
            if tab not in biezaca or tytul is not None:
                nr += 1
                t = 'Słownik parametrów' if slownik_par else (tytul or os.path.basename(rel)[:-3])
                cz = nowa_czesc(rel, info, t); cz['tab'] = tab; cz['nr'] = nr
                g['czesci'].append(cz); biezaca[tab] = cz
            return biezaca[tab]
        for c in kom:
            if not isinstance(c, dict) or not c.get('id'): continue
            typ = c.get('type')
            if typ == 'section' and c.get('level', 1) == 1:
                czesc_dla(c.get('tab', ''), c.get('title') or c['id']); continue
            if slownik_par:
                if typ != 'koncept': continue
                stan, st, braki = ocen_slownik_param(c)
            elif typ == 'metoda':
                stan, st, braki = ocen_metode(c)
            elif typ == 'koncept' and (any(k in rel for k in KONCEPTY_W) or c.get('standard')):
                stan, st, braki = ocen_koncept(c)
            else:
                continue
            cz = czesc_dla(c.get('tab', ''))
            cz['wpisow'] += 1
            if stan == 'standard':
                cz['standard'] += 1; cz[st] += 1
                if c.get('nowy_standard'): cz['N'] += 1
            else:
                cz['do_zrobienia'] += 1
                if stan in ('prawie', 'braki'): cz[stan] += 1
                cz['lista'].append({'id': c['id'], 'tab': c.get('tab', ''), 'nazwa': nazwa(c), 'stan': stan, 'stopien': c.get('standard'), 'braki': braki})
        g['czesci'] = [x for x in g['czesci'] if x['wpisow'] or x['plik'] != rel]

    lista_grup = []
    for g in sorted(grupy.values(), key=lambda g: (g['kolejnosc'], g['etykieta'])):
        if not g['czesci']: continue
        g['czesci'].sort(key=lambda c: (c['kolejnosc'], c['plik'], c['nr']))
        for k in ('wpisow', 'standard', 'A', 'B', 'C', 'S', 'N', 'prawie', 'braki', 'do_zrobienia'):
            g[k] = sum(c[k] for c in g['czesci'])
        lista_grup.append(g)
    suma = {k: sum(g[k] for g in lista_grup) for k in ('wpisow', 'standard', 'A', 'B', 'C', 'S', 'N', 'prawie', 'braki', 'do_zrobienia')}

    wynik = {'wygenerowano': time.strftime('%Y-%m-%d %H:%M'), 'suma': suma, 'grupy': lista_grup, 'bledy': bledy,
             'reguly': dict({k: v for k, v in WYMAGANE.items()}, N=WYMAGANE_NOWY)}
    # 20.11: bez zmian w liczbach zostaje stara data „wygenerowano” (plik bajt w bajt ten sam → git nie widzi zmian po START)
    _sciezka = os.path.join(ROOT, 'data', 'stan-standardu.js')
    try:
        _stary = json.loads(open(_sciezka, encoding='utf-8').read().split('window.STAN_STANDARDU = ', 1)[1].rstrip().rstrip(';'))
        if {k: v for k, v in _stary.items() if k != 'wygenerowano'} == json.loads(json.dumps({k: v for k, v in wynik.items() if k != 'wygenerowano'}, ensure_ascii=False)):
            wynik['wygenerowano'] = _stary.get('wygenerowano', wynik['wygenerowano'])
    except Exception:
        pass
    with open(_sciezka, 'w', encoding='utf-8') as f:
        f.write('// AUTOGENEROWANE przez _radar/stan_standardu.py (woła go generuj_manifest.py) — NIE edytować ręcznie.\n')
        f.write('window.STAN_STANDARDU = ' + json.dumps(wynik, ensure_ascii=False) + ';\n')
    print(f"stan standardu: {suma['standard']}/{suma['wpisow']} wpisów w standardzie (A {suma['A']}, B {suma['B']}, C {suma['C']}, "
          f"Słownik parametrów {suma['S']}; nowy standard {suma['N']}; prawie {suma['prawie']}, z brakami {suma['braki']})"
          + (f" · błędy plików: {len(bledy)}" if bledy else ''))
    return wynik


if __name__ == '__main__':
    zbuduj()
