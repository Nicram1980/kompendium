#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# Porządki lewego panelu cz. 5 (19.11.2026, Marcin): kontrola NA STAŁE — hasło z tabelą modelu (data/modele-widok.js)
# ma stać we właściwej szufladzie Leksykonu → Uczenie maszynowe:
#   modele (sklearn, XGBoost, LightGBM, CatBoost, statsmodels)  → Modele
#   warstwy / klasy Keras i PyTorch                              → Sieci neuronowe (Dropout, normalizacja → Trening i ocena)
#   przekształcenia danych (skalery, kodery, dobór cech…)       → Dane do modelu
#   Pipeline / ColumnTransformer                                 → Wspólne narzędzia
#   GridSearchCV / RandomizedSearchCV                            → Trening i ocena
#   gotowe sieci do obrazów (keras.applications, torchvision…)   → Obrazy (gotowe sieci)
# Hasło gdzie indziej albo biblioteka spoza listy = BŁĄD (nowy model → dopisać bibliotekę do MIEJSCE albo nazwę do WYJATKI).
# Uruchomienie: python _radar/modele_miejsce.py [-v]
import json, os, re, sys

R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
MODELE, SIECI, DANE, WSP, TREN, OBRAZY = ('lex-ml-modele', 'lex-ml-sieci', 'lex-ml-dane', 'lex-ml-workflow',
                                          'lex-ml-trening', 'lex-ml-obrazy')
RL = 'lex-ml-rl'   # 18.12 dział RL (uczenie przez wzmocnienie)
MIEJSCE = {   # przedrostek biblioteki (pole `modul`) → dozwolone szuflady
    'sklearn.linear_model': {MODELE}, 'sklearn.ensemble': {MODELE}, 'sklearn.tree': {MODELE}, 'sklearn.neighbors': {MODELE},
    'sklearn.svm': {MODELE}, 'sklearn.naive_bayes': {MODELE}, 'sklearn.neural_network': {MODELE}, 'sklearn.cluster': {MODELE},
    'sklearn.dummy': {MODELE}, 'sklearn.gaussian_process': {MODELE}, 'sklearn.covariance': {MODELE},
    'sklearn.calibration': {MODELE}, 'sklearn.multiclass': {MODELE}, 'sklearn.multioutput': {MODELE},
    'sklearn.decomposition': {MODELE}, 'sklearn.manifold': {MODELE}, 'xgboost': {MODELE}, 'lightgbm': {MODELE},
    'catboost': {MODELE}, 'statsmodels': {MODELE}, 'gensim': {DANE},   # 15.12: Word2Vec — tekst → liczby
    'prophet': {MODELE}, 'mlflow': {WSP, TREN, MODELE},   # 16.12 blok D: szeregi czasowe, śledzenie eksperymentów
    'umap': {MODELE},   # 16.12: UMAP — redukcja wymiarów obok t-SNE
    'transformers': {SIECI}, 'datasets': {SIECI},   # 16.12 blok B: BERT (Hugging Face) — obok transfer learningu w sieciach
    'sklearn.preprocessing': {DANE}, 'sklearn.impute': {DANE}, 'sklearn.feature_extraction': {DANE},
    'sklearn.feature_selection': {DANE}, 'sklearn.datasets': {DANE},   # 16.12 blok B: fetch_20newsgroups
    'sklearn.pipeline': {WSP}, 'sklearn.compose': {WSP}, 'sklearn.model_selection': {TREN},
    'keras.layers': {SIECI, TREN}, 'torch.nn': {SIECI, TREN}, 'keras': {SIECI}, 'torch': {SIECI},
    'keras.applications': {OBRAZY}, 'torchvision': {OBRAZY}, 'ultralytics': {OBRAZY}, 'deepface': {OBRAZY},
    'facenet_pytorch': {OBRAZY}, 'retinaface': {OBRAZY}, 'cv2': {OBRAZY}, 'mediapipe': {OBRAZY},
    'realesrgan': {OBRAZY}, 'stylegan3': {OBRAZY},
    'stable_baselines3': {RL},   # 20.12 lista do wydania pkt 5: PPO, DQN (hasło metoda-ml-rl-sb3)
}
WYJATKI = {   # nazwa tabeli: szuflada — gdy biblioteka mówi co innego niż zadanie modelu
    'FunctionTransformer': WSP,           # własny krok Pipeline (sklearn.preprocessing)
    'unet': OBRAZY, 'lenet5': OBRAZY, 'gan': OBRAZY,   # całe sieci do obrazów zbudowane w Keras / PyTorch
    'autoencoder': MODELE,               # 16.12: sieć Keras, ale zadanie = wykrywanie anomalii (obok IsolationForest i LOF)
}


def czytaj(plik, znacznik):
    t = open(os.path.join(R, plik), encoding='utf-8').read()
    i = t.index(znacznik) + len(znacznik)
    return json.JSONDecoder().raw_decode(t[i:])[0]


MAN = czytaj('data/manifest.js', 'window.MANIFEST = ')
HASLA = czytaj('data/modele-widok.js', 'window.MODELE_WIDOK_HASLA = ')
MW = czytaj('data/modele-widok.js', 'window.MODELE_WIDOK = ')
szuf, kon_szuf = {}, {}
for p in MAN['pliki']:
    s = None
    for c in p['komorki']:
        if c['type'] == 'subsection': s = c['id']
        elif c['type'] == 'koncept': kon_szuf[c['id']] = s
        elif c['type'] == 'metoda': szuf[c['id']] = c.get('koncept')
bledy = []
for h, ms in HASLA.items():
    gdzie = kon_szuf.get(szuf.get(h))
    for m in ms:
        if m in WYJATKI: dozw = {WYJATKI[m]}
        else:
            mod = MW.get(m, {}).get('modul', 'sklearn')
            klucz = max((k for k in MIEJSCE if mod == k or mod.startswith(k + '.')), key=len, default=None)
            if klucz is None:
                bledy.append(f'{m} — {h}: biblioteka „{mod}” spoza listy MIEJSCE (_radar/modele_miejsce.py)'); continue
            dozw = MIEJSCE[klucz]
        if gdzie not in dozw:
            bledy.append(f'{m} — {h}: stoi w „{gdzie}”, powinno w {" / ".join(sorted(dozw))}')
print(f'miejsce modeli: {"OK" if not bledy else "BŁĘDY: " + str(len(bledy))} ({len(HASLA)} haseł z tabelą)')
for b in bledy: print('  ✗', b)
sys.exit(1 if bledy else 0)
