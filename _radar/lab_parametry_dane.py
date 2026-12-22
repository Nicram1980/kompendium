#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# 19.10: treść dla Laboratorium → 🎚 Parametry i atrybuty (js/lab-parametry.js) — z TEGO SAMEGO źródła co Słownik parametrów
# (_radar/parametry_opisy.py + nadpisania z data/auto/nadpisania-opisow.json). Nie pisz opisów od nowa — popraw je w parametry_opisy.py
# i uruchom: python3 _radar/lab_parametry_dane.py  (oraz python3 _radar/slownik_parametrow.py — Słownik dostaje przyciski „🔬 Porównaj na żywo”).
import re, os, sys, json
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from parametry_opisy import P, A

# parametry i atrybuty, które Laboratorium porównuje na żywo (klucz w js/lab-parametry.js → nazwa w parametry_opisy)
LAB = {'axis': 'axis', 'how': 'how', 'subset': 'subset', 'keep': 'keep', 'inplace': 'inplace', 'ascending': 'ascending',
       'ddof': 'ddof', 'bins': 'bins', 'q': 'q', 'random_state': 'random_state',
       'max_depth': 'max_depth', 'alpha': 'alpha', 'C': 'C', 'n_neighbors': 'n_neighbors', 'learning_rate': 'learning_rate', 'stratify': 'stratify'}
LAB_A = {'atrybuty_tabeli': ['.shape', '.dtype / .dtypes', '.columns / .index'], 'coef_': ['coef_'], 'intercept_': ['intercept_'],
         'classes_': ['classes_'], 'feature_importances_': ['feature_importances_']}


def wczytaj():
    try:
        nad = json.load(open(os.path.join(ROOT, 'data', 'auto', 'nadpisania-opisow.json'), encoding='utf-8'))
        for n, d in (nad.get('P') or {}).items(): P[n] = {**P.get(n, {}), **d}
        for n, d in (nad.get('A') or {}).items(): A[n] = {**A.get(n, {}), **d}
    except (OSError, ValueError):
        pass


def main():
    wczytaj()
    out = {}
    for k, n in LAB.items():
        o = P[n]; bez = lambda s: re.sub(r'\[\[([^|\]]+)\|[^\]]+\]\]', r'\1', s or '')   # 13.11: [[tekst|id]] (link w Słowniku) → sam tekst
        out[k] = {'co': bez(o.get('co', '')), 'tabela': [[bez(x) for x in w] for w in (o.get('tabela') or [])], 'pulapka': bez(o.get('pulapka', '')), 'podobne': o.get('podobne') or []}
    for k, lista in LAB_A.items():
        out[k] = {'atrybuty': [{'n': n, **{x: A[n].get(x, '') for x in ('co', 'kiedy', 'ma', 'pulapka')}} for n in lista]}
    with open(os.path.join(ROOT, 'js', 'lab-parametry-dane.js'), 'w', encoding='utf-8') as f:
        f.write('// AUTOGENEROWANE przez _radar/lab_parametry_dane.py z _radar/parametry_opisy.py (to samo źródło co Słownik parametrów) — NIE edytować ręcznie.\n')
        f.write('window.LAB_PARAMETRY_OPISY = ' + json.dumps(out, ensure_ascii=False, indent=1) + ';\n')
    print('lab-parametry-dane.js:', len(LAB), 'parametrów +', len(LAB_A), 'pozycji atrybutów')


if __name__ == '__main__':
    main()
