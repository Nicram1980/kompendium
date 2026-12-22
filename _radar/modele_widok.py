#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# NOWY WIDOK MODELI ML (krok 3W, 13.11.2026) — generator.
# Czyta _radar/modele_widok_dane.py (ręczne opisy) + bibliotekę (podpis modelu, wartości domyślne, atrybuty po fit) i zapisuje:
#   data/modele-widok.js        → window.MODELE_WIDOK  (poziom 1: tabela w haśle modelu, rysuje js/panel-srodkowy.js)
#   _radar/modele_widok.json    → poziom 2 dla slownik_parametrow.py („Gdy nie ustawisz”, „Używany też w” z domyślnymi z biblioteki)
# Kontrole (błąd = kod 1): każdy parametr i atrybut z biblioteki przypisany do grupy ★ / czasem / rzadkie, brak nazw spoza biblioteki,
# ★ ma opis i panel w POZIOM2, wartości „domyślnie N” w „Używany też w” zgodne z biblioteką.
# Uruchomienie (sklearn jak w Pyodide 0.26.4 = 1.4.2):  /tmp/sk14/bin/python _radar/modele_widok.py
#   (venv: python3.12 -m venv /tmp/sk14 && /tmp/sk14/bin/pip install scikit-learn==1.4.2 numpy==1.26.4 pandas==2.2.3)
# Potem: python generuj_manifest.py (przelicza Słownik parametrów z panelami).
import os, sys, re, json, inspect, importlib, warnings

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from modele_widok_dane import MODELE, POZIOM2
import sklearn, numpy as np, pandas as pd
os.environ.setdefault('KERAS_BACKEND', 'jax')
from sklearn.utils import all_estimators

WERSJA = sklearn.__version__
bledy = []
if WERSJA != '1.4.2':
    print(f'⚠ sklearn {WERSJA} — w przeglądarce (Pyodide) jest 1.4.2; wartości domyślne mogą się różnić')
KLASY = {n: k for n, k in all_estimators()}


def slug(n):
    return re.sub(r'[^a-z0-9]+', '-', n.lower()).strip('-')


def dom(v):
    if v is inspect.Parameter.empty: return '(wymagany)'
    if isinstance(v, str): return '"' + v + '"'
    if inspect.isclass(v): return v.__module__.split('.')[0].replace('numpy', 'np') + '.' + v.__name__   # 3W2 czat 7: dtype=np.float64
    if inspect.isfunction(v): return v.__name__   # 3W2 czat 9 cz. 2: score_func=f_classif (bez adresu w pamięci)
    return repr(v)


def podpis(klasa):
    return {n: p.default for n, p in inspect.signature(klasa).parameters.items() if n not in ('self', 'args', 'kwargs')}


def klasa_modelu(m):
    # 3W2 czat 6: Keras / PyTorch — klucz MODELE to nazwa wyświetlana (np. 'layers.Dense', 'nn.Linear', 'model.fit'),
    # prawdziwa klasa w polu 'klasa'; 'metoda' = tabela parametrów metody (compile / fit), nie konstruktora.
    k = getattr(importlib.import_module(m['modul']), m.get('klasa'))
    return getattr(k, m['metoda']) if m.get('metoda') else k


def wersja_biblioteki(m):
    if m.get('wersja'): return m['wersja']   # 19.11 (brakujące modele): podpis ręczny — wersja biblioteki, z której spisano podpis
    b = m.get('biblioteka', 'sklearn')
    return b + ' ' + importlib.import_module(b).__version__.split('+')[0]   # 20.12: bez +cpu / +cu132 (ta sama wersja niezależnie od kompilacji)


def klucz(m, n):
    # 3W2 czat 7: nazwa z tabeli → nazwa wpisu w Słowniku (wspólny wpis kilku atrybutów, np. 'params' → 'params / bse / tvalues / pvalues')
    return m.get('wpis', {}).get(n, n)


def atrybuty_obiektu(m):
    # Keras / PyTorch: obiekt zbudowany z m['obiekt'] (kod Pythona, zmienna `o`); sprawdzamy tylko, że WYMIENIONE atrybuty istnieją
    # (warstwa ma ich ok. 40 technicznych: dtype, path, input_spec… — tabela pokazuje te, które spotkasz w praktyce).
    if not m.get('obiekt'): return set()
    ns = {}
    with warnings.catch_warnings():
        warnings.simplefilter('ignore')
        exec(m['obiekt'], ns)
    o = ns['o']
    wymienione = {a for a in (list(m['atr_wazne']) + list(m['atr_czasem']) + list(m['atr_rzadkie'])) if hasattr(o, a)}
    if m.get('biblioteka', 'sklearn') == 'sklearn':   # 3W2 czat 7: sklearn (Pipeline, GridSearchCV…) — WSZYSTKIE atrybuty po fit + wymienione bez „_” (steps, named_steps)
        for a in dir(o):
            if a.endswith('_') and not a.startswith('_'):
                try: getattr(o, a); wymienione.add(a)
                except Exception: pass
    return wymienione


def atrybuty_po_fit(klasa):
    from sklearn.datasets import make_classification
    X, y = make_classification(n_samples=80, n_features=5, random_state=0)
    kw = {}
    for k, v in (('oob_score', True), ('n_estimators', 10), ('random_state', 0), ('subsample', 0.5)):   # subsample<1 → atrybuty oob_* w GradientBoosting
        if k in podpis(klasa): kw[k] = v
    with warnings.catch_warnings():
        warnings.simplefilter('ignore')
        m = klasa(**kw).fit(pd.DataFrame(X, columns=[f'c{i}' for i in range(5)]), y)
    nazwy = set()
    for a in dir(m):
        if a.endswith('_') and not a.startswith('_'):
            try: getattr(m, a); nazwy.add(a)
            except Exception: pass
    return nazwy


# istniejące hasła Słownika parametrów (żeby link prowadził tylko do istniejącego wpisu)
sp = open(os.path.join(ROOT, 'data', 'kompendium', 'dzial-slownik-parametrow', 'slownik-parametrow.js'), encoding='utf-8').read()
ID_SLOWNIKA = set(re.findall(r'"id": "((?:sp|sa)-[a-z0-9-]+)"', sp))

wynik = {}
for nazwa, m in MODELE.items():
    bibl = m.get('biblioteka', 'sklearn')
    reczny = m.get('podpis_reczny') is not None
    # 19.11 (brakujące modele): biblioteki spoza venv albo bez podpisu w Pythonie (deepface, retina-face, realesrgan, StyleGAN z repo NVIDIA,
    # OpenCV detectMultiScale — funkcja w C++) i własne funkcje z bloku (unet, lenet5, GAN) — podpis spisany ręcznie (nazwa → wartość domyślna,
    # inspect.Parameter.empty = wymagany), kontrola tylko kompletności grup; zgodność z biblioteką sprawdza _dev/narzedzia/testy/brakujace-modele/podpisy.py
    klasa = None if reczny else klasa_modelu(m) if bibl != 'sklearn' else getattr(importlib.import_module(m['modul']), m.get('klasa', nazwa))
    par = dict(m['podpis_reczny']) if reczny else podpis(klasa)
    if m.get('podpis_z') and not reczny:   # cz. 4c (16.11.2026): podpis z innej klasy — XGBClassifier ma tylko objective + **kwargs (reszta w XGBModel), keras.Sequential / Model — *args, **kwargs
        mod_, kl_, met_ = (list(m['podpis_z']) + [None])[:3]
        k_ = getattr(importlib.import_module(mod_), kl_)
        par = {**podpis(getattr(k_, met_) if met_ else k_), **par}
    for n_ in m.get('pomin', []): par.pop(n_, None)   # 19.11 (brakujące modele): parametr podawany przez samą funkcję (detektory torchvision: backbone)
    grupy = {n: 'd' for n in m.get('dane', {})} | {n: 'w' for n in m['wazne']} | {n: 'c' for n in m['czasem']} | {n: 'r' for n in m['rzadkie']}
    if m.get('reszta'):   # cz. 4c: model z setką parametrów (CatBoost) — pozostałe idą do „rzadkie” ze wspólnym opisem
        grupy |= {n: 'r' for n in par if n not in grupy}
    for n in par:
        if n not in grupy: bledy.append(f'{nazwa}: parametr {n} bez grupy (★ / czasem / rzadkie)')
    for n in grupy:
        if n not in par: bledy.append(f'{nazwa}: {n} nie ma w podpisie biblioteki')
    atr = set(m['atr_wazne']) | set(m['atr_czasem']) | set(m['atr_rzadkie']) if reczny or m.get('atr_reczne') else \
          atrybuty_obiektu(m) if m.get('obiekt') else atrybuty_po_fit(klasa) if bibl == 'sklearn' else set()
    agr = {n: 'w' for n in m['atr_wazne']} | {n: 'c' for n in m['atr_czasem']} | {n: 'r' for n in m['atr_rzadkie']}
    for n in atr:
        if n not in agr: bledy.append(f'{nazwa}: atrybut {n} bez grupy')
    for n in agr:
        if n not in atr: bledy.append(f'{nazwa}: atrybutu {n} nie ma po fit')

    def wiersz(n, g, rodzaj):
        d = POZIOM2.get(klucz(m, n), {})
        id2 = ('sp-' if rodzaj == 'p' else 'sa-') + slug(klucz(m, n))
        bez = n in m.get('bez_suwaka', [])   # 3W2 czat 3: wspólny panel pokazuje inne znaczenie parametru → wiersz bez 🎛
        if g == 'd':   # 3W2 czat 6: dane, które podajesz zawsze (x, y w fit, dataset w DataLoader) — bez wpisu
            r = {'n': n, 'g': 'd', 'co': m['dane'][n]}
            if rodzaj == 'p': r['dom'] = dom(par[n])
            if id2 in ID_SLOWNIKA: r['id'] = id2   # 3W2 czat 7: dane z własnym wpisem (param_grid, estimator…) — klikalne
            return r
        if g == 'w':
            if not (m.get('krotko', {}).get(n) or d.get('krotko')) or not (d.get('sterowanie') or bez): bledy.append(f'{nazwa}: ★ {n} bez opisu albo panelu w POZIOM2')
            if id2 not in ID_SLOWNIKA: bledy.append(f'{nazwa}: ★ {n} — brak hasła {id2} w Słowniku parametrów')
        co = (m.get('krotko', {}).get(n) or d.get('krotko')) if g == 'w' else (m['czasem'] if rodzaj == 'p' else m['atr_czasem']).get(n) if g == 'c' else (m['rzadkie'] if rodzaj == 'p' else m['atr_rzadkie']).get(n, m.get('reszta', '') if rodzaj == 'p' else '')
        r = {'n': n, 'g': g, 'co': co}
        if rodzaj == 'p': r['dom'] = dom(par[n])
        if id2 in ID_SLOWNIKA: r['id'] = id2
        if (g == 'w' or (g == 'c' and d.get('sterowanie'))) and not bez: r['suwak'] = 1   # 13.11 czat 3: „czasem” z własnym wpisem i panelem (próbka: bootstrap)
        if g == 'c' and id2 not in ID_SLOWNIKA: bledy.append(f'{nazwa}: „czasem” {"parametr" if rodzaj == "p" else "atrybut"} {n} bez własnego wpisu {id2} w Słowniku parametrów')   # 3W2 czat 5 (Marcin 14.11): każdy „czasem” — parametr I atrybut — ma wpis
        if g == 'c' and d.get('sterowanie') and id2 not in ID_SLOWNIKA: bledy.append(f'{nazwa}: {n} ma panel, ale brak hasła {id2} w Słowniku parametrów')
        return r

    porz = {'d': -1, 'w': 0, 'c': 1, 'r': 2}
    kolej = list(m.get('dane', {})) + m['wazne'] + list(m['czasem']) + list(m['rzadkie'])
    wynik[nazwa] = {
        'haslo': m['haslo'], 'modul': m['modul'], 'wersja': m.get('wersja') or ('sklearn ' + WERSJA if bibl == 'sklearn' else wersja_biblioteki(m)),   # C9 (20.12): podpis ręczny z nowszego sklearn (LogisticRegression 1.10)
        'wywolanie': m.get('wywolanie', nazwa + '(…)'), 'po': m.get('po', 'fit'), 'opis_tabeli': m.get('opis_tabeli', ''),
        'parametry': [wiersz(n, grupy.get(n, 'r'), 'p') for n in sorted(par, key=lambda x: (porz[grupy.get(x, 'r')], kolej.index(x) if x in kolej else 99))],
        'atrybuty': [wiersz(n, agr.get(n, 'r'), 'a') for n in sorted(atr, key=lambda x: (porz[agr.get(x, 'r')], (m['atr_wazne'] + list(m['atr_czasem']) + list(m['atr_rzadkie'])).index(x) if x in agr else 99))],
    }

def panel_modelu(n, d):
    # 14.11 (Marcin: wzór max_iter OK → na wszystkie): parametr z „bez_suwaka” w jakimś modelu, a z panelem we wpisie → model panelu
    # (pierwsza klasa z MODELE wywołana w szablonie panelu albo ręczne panel_model) → ostrzeżenie „Przełącznik niżej pokazuje … w …” nad panelem.
    if not d.get('sterowanie') or not any(n in m.get('bez_suwaka', []) for m in MODELE.values()): return d.get('panel_model')
    if d.get('panel_model'): return d['panel_model']
    szablon = d['sterowanie'].get('szablon', '')
    for mn, mm in MODELE.items():
        if mm.get('metoda'): continue   # 3W2 czat 7: tabela metody (fit, compile) nie jest „modelem panelu”
        if re.search(r'\b' + re.escape(mm.get('klasa', mn)) + r'\(', szablon): return mn
    bledy.append(f'{n}: ma panel i inne znaczenie w modelach (bez_suwaka), ale nie wiadomo, jaki model jest w panelu (dopisz panel_model)')


# poziom 2: „Używany też w” z wartością domyślną z biblioteki (dla klas sklearn) + kontrola „domyślnie N” w tekście
poziom2 = {}
for n, d in POZIOM2.items():
    tez = []
    for model, tekst in d.get('tez_w', []):
        k = KLASY.get(model)
        if k is None and model in MODELE and MODELE[model].get('biblioteka', 'sklearn') != 'sklearn' and MODELE[model].get('podpis_reczny') is None: k = klasa_modelu(MODELE[model])   # 3W2 czat 6
        if k is None and model in MODELE and MODELE[model].get('klasa') and MODELE[model].get('podpis_reczny') is None: k = getattr(importlib.import_module(MODELE[model]['modul']), MODELE[model]['klasa'])   # 3W2 czat 7
        domysl = None
        if model in MODELE and MODELE[model].get('podpis_reczny') is not None and MODELE[model].get('biblioteka', 'sklearn') == 'sklearn':
            k = KLASY.get(model)   # C9: tabela z podpisu ręcznego (nowszy sklearn) — wartości domyślne też z niego
        if k is not None:
            p = dict(MODELE[model]['podpis_reczny']) if model in MODELE and MODELE[model].get('podpis_reczny') is not None else podpis(k)
            if n in p: domysl = dom(p[n])
            m_ = re.search(r'domyślnie ([^ ;,)—]+)', tekst)
            if m_ and domysl is not None and m_.group(1).strip('"') not in (domysl.strip('"'), 'tylko') and not tekst.startswith('ta sama idea'):
                bledy.append(f'{n}: „{model}: {tekst}” — w bibliotece domyślnie {domysl}')
            if 'tylko' in tekst and domysl is not None and domysl not in tekst: bledy.append(f'{n}: {model} — w bibliotece domyślnie {domysl}')
        tez.append({'model': model, 'tekst': tekst, 'dom': domysl if (domysl is not None and 'domyślnie' not in tekst) else None})
    poziom2[n] = {'krotko': d.get('krotko'), 'gdy_nie': d.get('gdy_nie', {}), 'tez_w': tez,
                  'modele': [mn for mn, m in MODELE.items() if n in {klucz(m, x) for x in list(m['wazne']) + list(m['atr_wazne']) + list(m['czasem'])}],
                  'sterowanie': d.get('sterowanie'), 'sterowanie_tytul': d.get('sterowanie_tytul'),
                  # 14.11 (uwaga Marcina, próbka max_iter): modele, w których ten parametr znaczy co innego niż w panelu (bez_suwaka) → ostrzeżenie nad panelem
                  'panel_model': panel_modelu(n, d),
                  'inne_znaczenie': [{'model': mn, 'tekst': m.get('krotko', {}).get(n) or m['czasem'].get(n) or ''} for mn, m in MODELE.items() if n in m.get('bez_suwaka', [])] if panel_modelu(n, d) else []}

# 13.11 czat 3 (zasada Marcina): każda wartość z przełącznika parametru = wiersz w tabeli wartości jego wpisu w Słowniku.
# 3W2: twardo dla wszystkich (próbka przyjęta).
from parametry_opisy import P as _OPISY
braki_tabeli = []
for n, d in POZIOM2.items():
    st = d.get('sterowanie') or {}
    k = next((k for k in st.get('kontrolki', []) if k.get('etykieta') == n), None)
    if not k or n not in _OPISY: continue
    kolumna = ' | '.join(str(w[0]) for w in _OPISY[n].get('tabela') or [])
    for _, v in k.get('opcje', []):
        if not re.search(r'(?<![\w.])' + re.escape(v) + r'(?![\w.])', kolumna):   # cała wartość, nie fragment innej liczby
            bledy.append(f'{n}: wartości {v} z przełącznika nie ma w tabeli Słownika')

# krok „Grupowanie długich tabel parametrów” (16.11): temat przy parametrze (pole `t`) + kontrola — _radar/modele_tematy.py
import modele_tematy
modele_tematy.nadaj(wynik, bledy)
modele_tematy.kontrola_twarda(wynik, bledy)

import modele_widok_p1b   # przejrzystość P1b (13.12): szczegóły z opisów hasła dopisane do wierszy tabeli
modele_widok_p1b.nanies(wynik, bledy)

hasla = {}
for k, w in wynik.items(): hasla.setdefault(w['haslo'], []).append(k)   # 3W2 czat 6: kilka tabel w jednym haśle (Keras + PyTorch)
with open(os.path.join(ROOT, 'data', 'modele-widok.js'), 'w', encoding='utf-8') as f:
    f.write('// AUTOGENEROWANE przez _radar/modele_widok.py (krok 3W) — NIE edytować ręcznie; opisy: _radar/modele_widok_dane.py\n')
    f.write('window.MODELE_WIDOK = ' + json.dumps(wynik, ensure_ascii=False) + ';\n')
    f.write('window.MODELE_WIDOK_HASLA = ' + json.dumps(hasla, ensure_ascii=False) + ';\n')
    f.write(modele_tematy.wiersz_js())
with open(os.path.join(ROOT, '_radar', 'modele_widok.json'), 'w', encoding='utf-8') as f:
    json.dump(poziom2, f, ensure_ascii=False, indent=1)

# 3W2 czat 8 (14.11): lista nazw modeli z bibliotek (sklearn, Keras, PyTorch, statsmodels) dla kontroli „model w tytule hasła bez tabeli”
# (_radar/modele_bez_tabeli.py, testy_ci.py pkt 6f) — kontrola działa bez bibliotek, czyta tylko ten plik.
# Krok „Gotowe modele” (15.11.2026): radar widzi też keras.Sequential / keras.Model, keras.applications, torchvision.models,
# statsmodels.formula (smf.ols…), XGBoost / LightGBM / CatBoost i Ultralytics YOLO. Bibliotek spoza venv nie importujemy —
# lista stała DODATKI. Nazwy z poprzedniego pliku zostają (inna wersja biblioteki nie usuwa nazw → brak „szumu” w git).
DODATKI = {
    'keras.Sequential': 'keras', 'keras.Model': 'keras',
    'smf.ols': 'statsmodels', 'smf.logit': 'statsmodels', 'smf.glm': 'statsmodels', 'smf.poisson': 'statsmodels', 'smf.mixedlm': 'statsmodels', 'smf.quantreg': 'statsmodels',
    'xgboost.XGBClassifier': 'xgboost', 'xgboost.XGBRegressor': 'xgboost', 'xgboost.XGBRanker': 'xgboost',
    'lightgbm.LGBMClassifier': 'lightgbm', 'lightgbm.LGBMRegressor': 'lightgbm', 'lightgbm.LGBMRanker': 'lightgbm',
    'catboost.CatBoostClassifier': 'catboost', 'catboost.CatBoostRegressor': 'catboost',
    'ultralytics.YOLO': 'ultralytics',
}
APLIKACJE = ['ConvNeXtTiny', 'DenseNet121', 'DenseNet169', 'DenseNet201', 'EfficientNetB0', 'EfficientNetB1', 'EfficientNetB7', 'EfficientNetV2B0', 'EfficientNetV2S',
             'InceptionResNetV2', 'InceptionV3', 'MobileNet', 'MobileNetV2', 'MobileNetV3Large', 'MobileNetV3Small', 'NASNetMobile', 'ResNet50', 'ResNet50V2',
             'ResNet101', 'ResNet152', 'VGG16', 'VGG19', 'Xception']
TORCHVISION = ['alexnet', 'convnext_tiny', 'densenet121', 'efficientnet_b0', 'efficientnet_v2_s', 'googlenet', 'inception_v3', 'mobilenet_v2', 'mobilenet_v3_large',
               'mobilenet_v3_small', 'resnet18', 'resnet34', 'resnet50', 'resnet101', 'vgg16', 'vgg19', 'vit_b_16', 'fasterrcnn_resnet50_fpn', 'deeplabv3_resnet50']


def _uniwersum():
    plik = os.path.join(ROOT, '_radar', 'modele_nazwy.json')
    u = dict(json.load(open(plik, encoding='utf-8'))) if os.path.exists(plik) else {}
    u.update({n: 'sklearn' for n in KLASY})
    u['TSNE'] = 'sklearn'
    for nazwa_mod, przedrostek, bibl in (('keras.layers', 'layers.', 'keras'), ('torch.nn', 'nn.', 'torch'), ('statsmodels.api', 'sm.', 'statsmodels')):
        try: mod = importlib.import_module(nazwa_mod)
        except Exception: continue
        for n in dir(mod):
            o = getattr(mod, n)
            if n[:1].isupper() and inspect.isclass(o): u[przedrostek + n] = bibl
    u.update(DODATKI)
    u.update({'applications.' + n: 'keras' for n in APLIKACJE})
    try:
        import torchvision
        u.update({'models.' + n: 'torchvision' for n in torchvision.models.list_models(module=torchvision.models)})
    except Exception:
        u.update({'models.' + n: 'torchvision' for n in TORCHVISION})
    return dict(sorted(u.items()))
_U = _uniwersum()   # najpierw czyta stary plik, dopiero potem go nadpisuje
with open(os.path.join(ROOT, '_radar', 'modele_nazwy.json'), 'w', encoding='utf-8') as f:
    json.dump(_U, f, ensure_ascii=False, indent=0)

lp = sum(len(w['parametry']) for w in wynik.values()); la = sum(len(w['atrybuty']) for w in wynik.values())
print(('OK' if not bledy else f'BŁĘDY: {len(bledy)}') + f' — modeli {len(wynik)}, parametrów {lp}, atrybutów {la}, wpisów poziomu 2: {len(poziom2)} (sklearn {WERSJA})')
for b in bledy: print('  ✗', b)
sys.exit(1 if bledy else 0)
