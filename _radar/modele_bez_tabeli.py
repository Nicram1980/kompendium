#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# 3W2 czat 8 (14.11.2026, Marcin): kontrola NA STAŁE — model ML (sklearn / Keras / PyTorch / statsmodels) w TYTULE hasła Leksykonu,
# który nie ma tabeli parametrów (nowy widok, data/modele-widok.js) w żadnym haśle = błąd (także dla nowych haseł).
# Informacyjnie: modele wywołane w treści haseł (Nazwa( … ) bez tabeli i bez hasła w tytule.
# Bez bibliotek: lista nazw z _radar/modele_nazwy.json (zapisuje ją _radar/modele_widok.py).
# Uruchomienie: python _radar/modele_bez_tabeli.py [-v]
import glob, json, os, re, sys

R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
WYJATKI = {   # nazwa: powód — nie są modelami z parametrami do opisania
    'nn.Module': 'klasa bazowa — z niej budujesz własną sieć (hasło o pętli treningowej)',
}
U = json.load(open(os.path.join(R, '_radar', 'modele_nazwy.json'), encoding='utf-8'))
mw = open(os.path.join(R, 'data', 'modele-widok.js'), encoding='utf-8').read()
MW = json.loads(re.search(r'window\.MODELE_WIDOK = (\{.*?\});\n', mw, re.S).group(1))
# tabela „pokrywa” nazwę: ta sama nazwa albo ta sama krótka nazwa z TEJ SAMEJ biblioteki
# (cz. 4, 15.11: nn.Sequential nie pokrywa keras.Sequential, layers.Dense nie pokrywa sklearn)
jest, krotkie = set(MW), {}
for k, w in MW.items():
    krotkie.setdefault(k.split('(')[0].split('.')[-1], set()).add(w.get('modul', 'sklearn').split('.')[0])


def pokryta(n, bibl):
    return n in jest or bibl in krotkie.get(n.split('.')[-1], set())


OBCE = {'keras': r'(?<!nn\.)', 'torch': r'(?<!layers\.)(?<!keras\.)'}   # cz. 4: „Sequential(” po „nn.” to PyTorch, nie Keras


def wzor(pelna, bibl):
    krotka = pelna.split('.')[-1]
    if bibl == 'sklearn': return r'(?<![\w.])' + re.escape(krotka) + r'\b'
    if bibl == 'statsmodels': return r'(?<![\w])' + re.escape(pelna) + r'\b'
    return r'(?<![\w])(?:' + re.escape(pelna) + r'\b|' + OBCE.get(bibl, '') + re.escape(krotka) + r'\()'


def wzor_tresc(pelna, bibl):
    # wywołanie w treści (cz. 4, 15.11): sklearn, XGBoost, LightGBM, CatBoost, YOLO — sama nazwa (from … import X);
    # Keras, PyTorch, torchvision, statsmodels — z przedrostkiem (layers.Add(, keras.Sequential(, models.resnet18(, smf.ols()
    if bibl in ('keras', 'torch', 'torchvision', 'statsmodels'): return r'(?<![\w])' + re.escape(pelna) + r'\('
    return r'(?<![\w.])' + re.escape(pelna.split('.')[-1]) + r'\('


WZ = {n: re.compile(wzor(n, b)) for n, b in U.items() if n not in WYJATKI and not pokryta(n, b)}
WT = {n: re.compile(wzor_tresc(n, U[n])) for n in WZ}
tytul, tresc = [], {}
for f in glob.glob(os.path.join(R, 'data', 'kompendium', '*', '*.js')):
    if 'slownik-parametrow' in f: continue
    t = open(f, encoding='utf-8').read()
    for m in re.finditer(r'\{"tab": "[^"]*", "type": "[^"]*", "id": "(metoda-[^"]+)"(.*?)\}(?=,\n|\n)', t):
        hid, reszta = m.group(1), m.group(2)
        n = re.search(r'"nazwa": "((?:[^"\\]|\\.)*)"', reszta)
        naz = n.group(1) if n else ''
        for nazwa, w in WZ.items():
            if w.search(naz): tytul.append((hid, nazwa))
            elif WT[nazwa].search(reszta): tresc.setdefault(nazwa, set()).add(hid)
w_tytule = {n for _, n in tytul}
tresc = {n: h for n, h in tresc.items() if n not in w_tytule}
print(f'modele w tytule hasła bez tabeli: {len(tytul)} | modele tylko w treści bez tabeli: {len(tresc)}')
for h, n in tytul: print('  ✗', n, '—', h)
if '-v' in sys.argv:
    for n, h in sorted(tresc.items()): print('  ·', n, '—', ', '.join(sorted(h))[:120])
sys.exit(1 if tytul else 0)
