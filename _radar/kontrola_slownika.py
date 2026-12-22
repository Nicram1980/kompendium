#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# KONTROLA SŁOWNIKA PARAMETRÓW I ATRYBUTÓW (29.10.2026, krok 3S).
# Porównuje kod strony z Słownikiem parametrów i wypisuje zaległości — bez niczego nie zmienia w treści.
# Wołane z generuj_manifest.py (po spis_parametrow.py i slownik_parametrow.py); można też samodzielnie:
#     python _radar/kontrola_slownika.py
# Wynik: _radar/KONTROLA-SLOWNIKA.md (lista do zrobienia) + jedna linijka podsumowania na ekranie.
import os, re, json, glob, ast, collections, sys, html

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from parametry_opisy import P as OPISY, A as ATRYBUTY, R as ROZKLADY

W_PORZADKACH = {'Python', 'NumPy', 'pandas', 'SQL', 'Statystyka', 'Parametry', 'Wizualizacja', 'ML'}
# parametry, które celowo nie mają osobnego hasła w Słowniku (zwykłe nazwy danych / argumenty pozycyjne pisane z nazwą)
CELOWO_POMINIETE = {'x', 'y', 'data', 'df', 'n', 'p', 'k', 'a', 'b', 'c', 'func', 'args', 'kwargs', 'self', 'ax2', 'back_populates'}
# funkcje, w których „parametry” to nazwy wyniku (nazwane agregaty, nowe kolumny) — nie parametry biblioteki
NAZWY_WYNIKU = ('agg', 'aggregate', 'assign', 'Series', 'DataFrame', 'dict')
# metody bez wpisu w Leksykonie, ale opisane celowo gdzie indziej (pomocnicze funkcje z przykładów, moduły systemowe)
BEZ_HASLA_OK = {'zejdz', '.forward', '.filterwarnings', '.makedirs'}

# Lista kontrolna: ważne w praktyce DA parametry pandas → hasło, w którym muszą być wspomniane.
# (Uzupełniaj, gdy w pracy z danymi pojawi się parametr używany „na co dzień”.)
WAZNE_PANDAS = {
    'metoda-wczytywanie-plikow-csv-z-optymalizacja-1': ['sep', 'decimal', 'header', 'names', 'usecols', 'nrows', 'dtype', 'parse_dates', 'encoding', 'index_col', 'na_values', 'skiprows', 'thousands'],
    'metoda-wczytywanie-plikow-csv-z-optymalizacja-7': ['index', 'sep', 'decimal', 'encoding', 'float_format'],
    'metoda-tworzenie-ramek-danych-dataframe-1': ['index', 'columns'],
    'metoda-pandas-leksykon-dodatkowe-1': ['start', 'end', 'periods', 'freq'],
    'metoda-eksploracja-struktury-danych-2': ['n', 'frac', 'random_state', 'replace'],
    'metoda-podstawowe-statystyki-i-opisy-1': ['percentiles', 'include'],
    'metoda-pandas-leksykon-dodatkowe-11': ['columns', 'index', 'axis', 'errors', 'inplace'],
    'metoda-obsluga-brakow-danych-1': ['subset', 'how', 'thresh', 'axis', 'inplace'],
    'metoda-obsluga-brakow-danych-2': ['inplace'],
    'metoda-obsluga-brakow-danych-5': ['limit'],
    'metoda-obsluga-brakow-danych-6': ['method', 'limit'],
    'metoda-audyt-jakosci-danych-2': ['subset', 'keep'],
    'metoda-laczenie-i-tabele-przestawne-3': ['subset', 'keep', 'ignore_index'],
    'metoda-podstawowe-statystyki-i-opisy-3': ['dropna'],
    'metoda-pandas-leksykon-dodatkowe-18': ['errors', 'downcast'],
    'metoda-pandas-leksykon-dodatkowe-15': ['format', 'dayfirst', 'errors'],
    'metoda-pd-map': ['na_action'],
    'metoda-tworzenie-nowych-cech-feature-engineering-3': ['axis'],
    'metoda-tworzenie-nowych-cech-feature-engineering-4': ['bins', 'labels', 'right', 'include_lowest'],
    'metoda-tworzenie-nowych-cech-feature-engineering-5': ['q', 'labels', 'duplicates', 'retbins'],
    'metoda-pandas-leksykon-dodatkowe-17': ['columns', 'dtype', 'drop_first', 'prefix'],
    'metoda-pd-str-contains': ['case', 'na', 'regex'],
    'metoda-pd-str-replace': ['regex'],
    'metoda-pandas-leksykon-dodatkowe-3': ['expand', 'n'],
    'metoda-pandas-leksykon-dodatkowe-10': ['by', 'ascending', 'na_position', 'key'],
    'metoda-pandas-leksykon-dodatkowe-25': ['keep'],
    'metoda-pd-rank': ['ascending', 'method', 'pct'],
    'metoda-pd-mean': ['skipna', 'numeric_only'],
    'metoda-pd-sum': ['min_count'],
    'metoda-pd-std': ['ddof'],
    'metoda-pandas-leksykon-dodatkowe-13': ['q', 'interpolation'],
    'metoda-podstawowe-statystyki-i-opisy-2': ['normalize', 'dropna', 'sort', 'bins'],
    'metoda-pandas-leksykon-dodatkowe-16': ['normalize', 'margins', 'values', 'aggfunc'],
    'metoda-pd-corr': ['method', 'numeric_only'],
    'metoda-grupowanie-wielopoziomowe-groupby-1': ['as_index', 'dropna', 'observed', 'sort'],
    'metoda-pandas-indeks-nazwy-laczenie-4': ['axis', 'ignore_index', 'keys', 'join'],
    'metoda-laczenie-i-tabele-przestawne-2': ['on', 'left_on', 'right_on', 'how', 'indicator', 'validate', 'suffixes'],
    'metoda-laczenie-i-tabele-przestawne-1': ['index', 'columns', 'values', 'aggfunc', 'fill_value', 'margins'],
    'metoda-grupowanie-wielopoziomowe-groupby-7': ['level', 'fill_value'],
    'metoda-pd-melt': ['id_vars', 'value_vars', 'var_name', 'value_name'],
    'metoda-pd-explode': ['ignore_index'],
    'metoda-pandas-indeks-nazwy-laczenie-1': ['drop'],
    'metoda-pandas-indeks-nazwy-laczenie-2': ['drop', 'name'],
    'metoda-pandas-indeks-nazwy-laczenie-3': ['columns', 'index'],
    'metoda-pd-shift': ['periods', 'fill_value'],
    'metoda-pandas-leksykon-dodatkowe-24': ['periods'],
    'metoda-pandas-leksykon-dodatkowe-20': ['window', 'min_periods', 'center'],
    'metoda-pandas-leksykon-dodatkowe-22': ['orient'],
    'metoda-pandas-leksykon-dodatkowe-6': ['include', 'exclude'],
    'metoda-indeksowanie-i-selekcja-danych-loc-vs-iloc-6': ['like', 'regex', 'items', 'axis'],
    'metoda-eksploracja-struktury-danych-4': ['memory_usage'],
}

# Atrybuty pandas / NumPy (bez nawiasów), których szukamy w kodzie obok atrybutów modeli z końcówką „_”
ATR_DANYCH = {'shape', 'ndim', 'size', 'dtype', 'dtypes', 'T', 'columns', 'index', 'values', 'name', 'nbytes', 'itemsize',
              'empty', 'is_unique', 'hasnans', 'categories', 'codes', 'year', 'month', 'day', 'hour', 'minute', 'dayofweek', 'quarter'}
# zaległości celowo odłożone do kolejnych kroków (ustalenie z 26.10: parametry wykresów → 3e, ML i statystyka → 3f)
KROK = {'Wizualizacja': '3e', 'ML': '3f', 'Statystyka': '3f', 'proportions_ztest': '3f'}
MODULY = ('np', 'pd', 'plt', 'sns', 'math', 'stats', 'random', 'json', 'os', 'sys', 'sqlite3', 'datetime', 'tf', 'torch', 'nn', 'keras', 'layers', 'ndimage')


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


def wczytaj_js(sciezka):
    s = open(sciezka, encoding='utf-8').read()
    return json.loads(s[s.index('=') + 1:].strip().rstrip(';'))


def slowo(p, t):
    return re.search(r'(?<![A-Za-z0-9_])' + re.escape(p) + r'(?![A-Za-z0-9_])', t) is not None


_TABELE = None
def _tabele_modeli():
    """hasło → tekst tabeli „Parametry i atrybuty” (data/modele-widok.js) — tabela stoi w haśle, więc parametr z niej jest „wspomniany”
    (P1 przejrzystości 12.12: z opisów usunięto punkty dublujące tabelę)."""
    global _TABELE
    if _TABELE is None:
        _TABELE = {}
        try:
            t = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'modele-widok.js'), encoding='utf-8').read()
            D = json.JSONDecoder().raw_decode(t[t.index('{'):])[0]
            for v in D.values():
                if isinstance(v, dict) and v.get('haslo'):
                    _TABELE[v['haslo']] = _TABELE.get(v['haslo'], '') + ' ' + ' '.join(p['n'] + ' ' + p.get('co', '') for sek in ('parametry', 'atrybuty') for p in v.get(sek, []))
        except (OSError, ValueError):
            pass
    return _TABELE


def tekst_hasla(c):
    """Cały tekst hasła, w którym może paść nazwa parametru (sens, linijka parametrów, przykład, panel, pułapki, tabela parametrów)."""
    t = ' '.join(str(c.get(k) or '') for k in ('nazwa', 'regula', 'sens', 'opis', 'przyklad'))
    t += _tabele_modeli().get(c.get('id'), '')
    st = c.get('sterowanie')
    if isinstance(st, dict):
        t += ' ' + (st.get('szablon') or '') + ' ' + json.dumps(st.get('kontrolki') or [], ensure_ascii=False)
        t += ' ' + ' '.join((p.get('uwaga') or '') for p in st.get('pulapki') or [])
    return t


def kody_komorki(c):
    kody = [c.get(k) for k in ('przyklad', 'starter', 'solution', 'code', 'kod')]
    if isinstance(c.get('pod_spodem'), dict): kody.append(c['pod_spodem'].get('kod'))
    st = c.get('sterowanie')
    if isinstance(st, dict) and st.get('szablon'):
        szab = st['szablon']
        for k in st.get('kontrolki') or []: szab = szab.replace('{' + k.get('param', '') + '}', str(k.get('wartosc', '')))
        kody.append(szab)
    return [k for k in kody if isinstance(k, str) and k.strip()]


def zbuduj():
    # wszystkie komórki treści Kompendium (bez generowanego Słownika)
    wpisy = {}
    for f in sorted(glob.glob(os.path.join(ROOT, 'data', 'kompendium', '**', '*.js'), recursive=True)):
        if 'slownik-parametrow' in f or '/dzial-auto/' in f.replace(os.sep, '/'): continue
        for c in komorki(f):
            if isinstance(c, dict) and c.get('id'): wpisy[c['id']] = c
    slownik = {c['id']: c for c in komorki(os.path.join(ROOT, 'data', 'kompendium', 'dzial-slownik-parametrow', 'slownik-parametrow.js'))}
    spis = wczytaj_js(os.path.join(ROOT, 'data', 'spis-parametrow.js'))
    sp_ids = {i for i in slownik if i.startswith('sp-')}
    sa_tytuly = {}
    for i, c in slownik.items():
        if i.startswith('sa-'):
            for t in c['title'].split('/'):
                t = t.strip().lstrip('.').replace('()', '')
                t = re.sub(r'\s+\([^)]*\)$', '', t)   # „kernel_ (GP)” → „kernel_”
                sa_tytuly[t] = i; sa_tytuly[t.split('.')[-1]] = i   # „.dt.month” → też „month”
    id_param = lambda p: 'sp-' + re.sub(r'[^a-z0-9]+', '-', p.lower()).strip('-')
    r = ['# Kontrola Słownika parametrów i atrybutów (generowane — `python _radar/kontrola_slownika.py`)', '',
         'Lista zaległości: co jest w kodzie strony, a czego brakuje w Słowniku albo w haśle. Pusta sekcja = wszystko w porządku.', '']
    licz = collections.Counter()

    # 1. parametry z kodu (warstwy po porządkach) bez hasła w Słowniku
    brak_hasla = []
    for fn, v in spis.items():
        for p, x in v['parametry'].items():
            if p in CELOWO_POMINIETE or p.startswith('_'): continue
            if fn.lstrip('.') in NAZWY_WYNIKU and p not in OPISY: continue
            if fn in BEZ_HASLA_OK: continue
            if id_param(p) not in sp_ids:
                brak_hasla.append((v['warstwa'], fn, p, x['uzycia'], v['dom']))
    r += ['## 1. Parametry użyte w kodzie, których NIE MA w Słowniku', '',
          '(„brak wpisu” = funkcja nie ma hasła w Leksykonie — wtedy parametr nie trafia do Słownika automatycznie; dopisz opis do `_radar/parametry_opisy.py` albo hasło funkcji.)', '']
    if brak_hasla:
        r += ['| warstwa | funkcja | parametr | użyć | dom | krok |', '|---|---|---|---|---|---|']
        r += [f'| {w} | `{fn}` | `{p}` | {n} | {d or "—"} | {KROK.get(fn, KROK.get(w, ""))} |' for w, fn, p, n, d in sorted(brak_hasla, key=lambda z: (-z[3], z[1]))]
    licz['1'] = len(brak_hasla); r.append('')

    # 2. hasła Słownika bez opisu ręcznego (opis wzięty automatycznie z wpisu albo brak opisu)
    bez_opisu = [c['title'] for i, c in sorted(slownik.items()) if i.startswith('sp-') and c.get('type') == 'koncept' and c['title'] not in OPISY and c['title'] not in ROZKLADY]
    r += ['## 2. Hasła Słownika bez opisu ręcznego (co robi + tabela wartości + pułapka)', '']
    r += [', '.join(f'`{p}`' for p in bez_opisu) or '—']
    licz['2'] = len(bez_opisu); r.append('')

    # 3. parametr opisany w Słowniku, ale nie wspomniany w haśle funkcji, w której go używamy
    nieopisane = []
    for fn, v in spis.items():
        if v['warstwa'] not in W_PORZADKACH or fn in BEZ_HASLA_OK: continue
        for p, x in v['parametry'].items():
            if p in CELOWO_POMINIETE or (fn.lstrip('.') in NAZWY_WYNIKU and p not in OPISY): continue
            if not x['opisany_w'] and not x['przekrojowy']: nieopisane.append((v['warstwa'], fn, p, x['uzycia'], v['dom']))
    r += ['## 3. Parametr użyty w kodzie, ale niewspomniany w haśle swojej funkcji', '',
          '(Dopisz go do linijki parametrów hasła — albo, gdy to rzadki parametr z jednego przykładu, wystarczy opis w Słowniku.)', '']
    if nieopisane:
        r += ['| warstwa | funkcja | parametr | użyć | hasło funkcji | krok |', '|---|---|---|---|---|---|']
        r += [f'| {w} | `{fn}` | `{p}` | {n} | {d or "—"} | {KROK.get(w, "")} |' for w, fn, p, n, d in sorted(nieopisane, key=lambda z: (z[0], -z[3]))]
    licz['3'] = len(nieopisane); r.append('')

    # 4. atrybuty w kodzie bez hasła w Słowniku
    atr = collections.Counter(); gdzie = collections.defaultdict(set)
    for i, c in wpisy.items():
        for kod in kody_komorki(c):
            kod = re.sub(r'\{[A-Z0-9_]+\}', '0', kod)
            try: drz = ast.parse(kod)
            except SyntaxError: continue
            wywolania = {id(n.func) for n in ast.walk(drz) if isinstance(n, ast.Call)}
            # 07.11: atrybut nadany w tym samym kodzie (self.gora_ = … we własnej klasie) to nazwa-rusztowanie, nie API
            wlasne = {n.attr for n in ast.walk(drz) if isinstance(n, ast.Attribute) and isinstance(n.ctx, ast.Store)}
            for n in ast.walk(drz):
                if not isinstance(n, ast.Attribute) or id(n) in wywolania or n.attr in wlasne: continue
                if isinstance(n.value, ast.Name) and n.value.id in MODULY: continue
                a = n.attr
                if (re.fullmatch(r'[a-z][a-z0-9_]*[a-z0-9]_', a)) or a in ATR_DANYCH:
                    atr[a] += 1; gdzie[a].add(i)
    znane = set(sa_tytuly)
    brak_atr = [(a, n) for a, n in atr.most_common() if a not in znane and a.rstrip('_') not in znane]   # 29.11: best_iteration_ (LightGBM / CatBoost) = wpis best_iteration (XGBoost)
    r += ['## 4. Atrybuty (bez nawiasów) użyte w kodzie, których NIE MA w Słowniku', '']
    if brak_atr:
        r += ['| atrybut | użyć | przykładowe hasła |', '|---|---|---|']
        r += [f'| `.{a}` | {n} | {", ".join(sorted(gdzie[a])[:3])} |' for a, n in brak_atr]
    else: r.append('—')
    licz['4'] = len(brak_atr); r.append('')

    # 5. martwe odnośniki w Słowniku (hasło, do którego prowadzi link, nie istnieje)
    martwe = []
    for i, c in slownik.items():
        for d in re.findall(r'data-id="([^"]+)"', c.get('intro') or ''):
            if d not in wpisy and d not in slownik: martwe.append((c['title'], d))
    r += ['## 5. Martwe odnośniki w Słowniku', '']
    r += [f'- `{t}` → {d}' for t, d in martwe] or ['—']
    licz['5'] = len(martwe); r.append('')

    # 6. opisy ręczne, których nic na stronie nie używa (hasło bez „Jak użyć” i bez „Występuje w”)
    sieroty = []
    for p in sorted(OPISY):
        c = slownik.get(id_param(p))
        if not c: sieroty.append((p, 'brak hasła')); continue
        h = c.get('intro') or ''
        if 'Występuje w' not in h and 'Jak użyć' not in h: sieroty.append((p, 'bez przykładu i bez funkcji'))
    r += ['## 6. Opisy ręczne bez żadnego użycia na stronie', '', '(Parametr opisany, ale żaden przykład ani hasło go nie pokazuje — dopisz linijkę „Jak użyć” w `U` albo wzmiankę w haśle.)', '']
    r += [f'- `{p}` — {w}' for p, w in sieroty] or ['—']
    licz['6'] = len(sieroty); r.append('')

    # 7. lista kontrolna ważnych parametrów pandas
    braki_pd = []
    for i, lista in WAZNE_PANDAS.items():
        c = wpisy.get(i)
        if not c: braki_pd.append((i, '(hasło nie istnieje)', [])); continue
        t = tekst_hasla(c)
        brak = [p for p in lista if not slowo(p, t)]
        if brak: braki_pd.append((i, c.get('nazwa'), brak))
    r += ['## 7. Ważne parametry pandas, których brakuje w hasłach (lista kontrolna `WAZNE_PANDAS`)', '']
    r += [f'- {n} (`{i}`): ' + ', '.join(f'`{p}`' for p in b) for i, n, b in braki_pd] or ['—']
    licz['7'] = sum(len(b) for _, _, b in braki_pd); r.append('')

    # 8. dom funkcji z modułem w innej warstwie (np. np.cos przypisane do hasła Pythona) — do przejrzenia
    MOD_W = {'np': 'NumPy', 'pd': 'pandas', 'plt': 'Wizualizacja', 'sns': 'Wizualizacja', 'stats': 'Statystyka'}
    DOM_OK = {'pd.read_sql', 'pd.read_sql_query', 'np.histogram_bin_edges', 'np.roll', 'stats.median_abs_deviation'}   # przejrzane 29.10: dom w innej warstwie jest właściwy; 07.11: MAD — dom w podliście ML „Wartości odstające”
    zly_dom = [(fn, v['dom'], v['warstwa']) for fn, v in sorted(spis.items()) if fn not in DOM_OK
               and '.' in fn and not fn.startswith('.') and fn.split('.')[0] in MOD_W and v['warstwa'] in W_PORZADKACH and v['warstwa'] != MOD_W[fn.split('.')[0]] and v['warstwa'] != 'Parametry']
    r += ['## 8. Funkcje przypisane do hasła z innej warstwy (do przejrzenia)', '']
    r += [f'- `{fn}` → {d} ({w})' for fn, d, w in zly_dom] or ['—']
    licz['8'] = len(zly_dom); r.append('')

    # 9. (3W2 czat 7b, Marcin 14.11) „Jak użyć” z gołą zmienną zamiast wartości przy parametrze-wyborze, np. SimpleImputer(strategy=s)
    #    — parametr-wybór = ma w Słowniku tabelę wartości; wyjątki: parametry-dane (PARAMETRY_DANE w slownik_parametrow.py),
    #    typy i klasy (dtype=int, category=ConvergenceWarning). Generator sam podstawia wartości z pętli — tu tylko pilnujemy, że nic nie uciekło.
    import builtins
    sys.path.insert(0, os.path.join(ROOT, '_radar'))
    from slownik_parametrow import PARAMETRY_DANE
    GOLE_OK = {('link_color_func', 'link_color'), ('categories', 'tematy'), ('remove', 'usun'),   # 16.12 blok B: fetch_20newsgroups — wartości z pokręteł w zmiennych (trening i test muszą mieć te same)
               ('columns', 'do_usuniecia'), ('score_func', 'f_regression'), ('score_func', 'f_classif'), ('score_func', 'chi2')}   # 3W2 czat 8: funkcja testu (bez nawiasów) — tak się ją podaje   # lista kolumn LICZONA z danych (korelacja) — zmienna jest tu właściwa
    gole = []
    for i, c in sorted(slownik.items()):
        for m in re.finditer(r'<ul class="sp-uzycie">(.*?)</ul>', c.get('intro') or '', re.S):
            for li in re.findall(r'<li><code>(.*?)</code>', m.group(1)):
                kod = html.unescape(li).split('   # ')[0]
                try: drz = ast.parse(kod)
                except SyntaxError: continue
                for w in ast.walk(drz):
                    if not isinstance(w, ast.Call): continue
                    for k in w.keywords:
                        if k.arg and isinstance(k.value, ast.Name) and k.arg not in PARAMETRY_DANE and (OPISY.get(k.arg) or {}).get('tabela') \
                                and not hasattr(builtins, k.value.id) and not k.value.id[:1].isupper() and (k.arg, k.value.id) not in GOLE_OK:
                            gole.append((i, k.arg, k.value.id, kod))
    r += ['## 9. „Jak użyć”: parametr-wybór z gołą zmienną zamiast wartości (np. strategy=s)', '',
          '(Wpisz prawdziwą wartość — generator robi to sam dla zmiennych z pętli; gdy to parametr z danymi, dopisz go do PARAMETRY_DANE w `_radar/slownik_parametrow.py`.)', '']
    r += [f'- {i}: `{a}={n}` w `{kd}`' for i, a, n, kd in gole] or ['—']
    licz['9'] = len(gole); r.append('')

    open(os.path.join(ROOT, '_radar', 'KONTROLA-SLOWNIKA.md'), 'w', encoding='utf-8').write('\n'.join(r) + '\n')
    print('kontrola Słownika: ' + ' | '.join(f'{k}: {v}' for k, v in sorted(licz.items())) + ' (szczegóły: _radar/KONTROLA-SLOWNIKA.md)')
    return licz


if __name__ == '__main__':
    zbuduj()
