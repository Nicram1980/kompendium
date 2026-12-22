#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# SŁOWNIK PARAMETRÓW I ATRYBUTÓW (2.10) — generowany automatycznie ze spisu parametrów + opisów ręcznych (parametry_opisy.py).
# Dla każdego parametru: co robi, (tabela wartości), gdzie występuje (linki), 🎛 suwak (gdy któryś panel nim steruje), pułapka.
# Wynik: data/kompendium/dzial-slownik-parametrow/slownik-parametrow.js (Kompendium → obok Słownika pojęć).
import os, re, json, glob, html, collections, sys, ast

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from parametry_opisy import P as OPISY, A as ATRYBUTY, U as UZYCIE, R as ROZKLADY
from lab_parametry_dane import LAB as LAB_PAR, LAB_A   # 19.10: hasła z „🔬 Porównaj na żywo” (Laboratorium → 🎚 Parametry)
LAB_ATR = {n: k for k, lista in LAB_A.items() for n in lista}


# 13.11 (krok 3W): poziom 2 nowego widoku modeli ML — „Gdy nie ustawisz”, „Używany też w”, własny panel jednego parametru.
# Plik liczy _radar/modele_widok.py (z biblioteki, sklearn 1.4.2); tu tylko czytamy — Słownik nie potrzebuje sklearn.
# 3W2 czat 3 (14.11): które panele naprawdę zmieniają wartość atrybutu — liczy _radar/atrybuty_suwak.py (sklearn), tu tylko czytamy
try:
    WER_SUWAK = json.load(open(os.path.join(ROOT, '_radar', 'atrybuty_suwak.json'), encoding='utf-8'))
except (OSError, ValueError):
    WER_SUWAK = {}
BEZ_KODU = []
try:
    POZIOM2 = json.load(open(os.path.join(ROOT, '_radar', 'modele_widok.json'), encoding='utf-8'))
except (OSError, ValueError):
    POZIOM2 = {}


# 13.11 (3W czat 3): w opisach ręcznych [[tekst|id]] = link do hasła (np. [[liścia|pojecie-drzewo-czesci]]) — po html.escape
def esc(s):
    return re.sub(r'\[\[([^|\]]+)\|([a-z0-9-]+)\]\]', r'<a class="analiza-xlink" data-id="\2">\1</a>', html.escape(s or ''))


def poziom2_html(n):
    d = POZIOM2.get(n)
    if not d: return ''
    h = ''
    if d.get('gdy_nie'):
        h += '<div class="sp-gdy-nie"><b>Gdy nie ustawisz:</b><ul>' + ''.join(f'<li><code>{html.escape(m)}</code>: {esc(t)}</li>' for m, t in d['gdy_nie'].items()) + '</ul></div>'
    if d.get('tez_w'):
        h += '<div class="sp-tez-w"><b>Używany też w:</b><ul>' + ''.join(
            f'<li><code>{html.escape(t["model"])}</code> — {esc(t["tekst"])}' + (f' (domyślnie <code>{html.escape(t["dom"])}</code>)' if t.get('dom') else '') + '</li>'
            for t in d['tez_w']) + '</ul></div>'
    if d.get('inne_znaczenie') and d.get('sterowanie'):   # 14.11: przełącznik niżej jest z innego modelu, w którym parametr znaczy co innego
        h += '<div class="sp-inne"><p>⚠️ <b>Przełącznik niżej pokazuje ' + html.escape(n) + ' w ' + html.escape(d['panel_model']) + '.</b> Gdzie indziej ta nazwa znaczy co innego:</p><ul>' + ''.join(
            f'<li><code>{html.escape(t["model"])}</code> — {esc(t["tekst"])}</li>' for t in d['inne_znaczenie']) + '</ul></div>'
    return h


def poziom2_dodaj(kom, n):
    d = POZIOM2.get(n)
    if d and d.get('sterowanie'):
        kom['sterowanie'] = {'bloki': True, **d['sterowanie']}   # 29.11: bloki „Co jeśli…” we wszystkich panelach
        if d.get('sterowanie_tytul'): kom['sterowanie_tytul'] = d['sterowanie_tytul']
        kom['sterowanie_otwarte'] = True


def lab_przycisk(klucz):
    return f'<p class="sp-lab"><button type="button" class="lab-otworz-par" data-par="{klucz}">🔬 Porównaj na żywo — wszystkie wartości obok siebie (Laboratorium)</button></p>'
# 3.10: hasła dopisane przez auto-autora (zapisuje bridge do data/auto/slownik-auto.json)
try:
    _auto = json.load(open(os.path.join(ROOT, 'data', 'auto', 'slownik-auto.json'), encoding='utf-8'))
    for _n, _d in (_auto.get('parametry') or {}).items():
        OPISY.setdefault(_n, {k: _d.get(k) for k in ('co', 'tabela', 'pulapka', 'podobne')})
        if _d.get('uzycie'): UZYCIE.setdefault(_n, _d['uzycie'])
    for _n, _d in (_auto.get('atrybuty') or {}).items():
        ATRYBUTY.setdefault(_n, _d)
except (OSError, ValueError):
    _auto = {}
# 9.10: „⇧ podnieś” hasła z opisem ręcznym — nadpisania trzymane w data/auto/nadpisania-opisow.json
# (data/auto nie jest w paczkach zip, więc nowa paczka ich nie skasuje); mają pierwszeństwo przed opisami ręcznymi.
try:
    _nad = json.load(open(os.path.join(ROOT, 'data', 'auto', 'nadpisania-opisow.json'), encoding='utf-8'))
    for _n, _d in (_nad.get('P') or {}).items(): OPISY[_n] = {**OPISY.get(_n, {}), **_d}
    for _n, _d in (_nad.get('A') or {}).items(): ATRYBUTY[_n] = {**ATRYBUTY.get(_n, {}), **_d}
    for _n, _d in (_nad.get('U') or {}).items(): UZYCIE[_n] = _d
except (OSError, ValueError):
    pass
# dopiski auto-autora we wpisach funkcji: odtwarzane z data/auto/slownik-auto.json przy każdym generowaniu,
# żeby nowa paczka (z pustym data/dopiski-auto.js) ich nie gubiła
try:
    with open(os.path.join(ROOT, 'data', 'dopiski-auto.js'), 'w', encoding='utf-8') as _f:
        _f.write('// AUTOGENEROWANE przez auto-autora (bridge) — dopiski parametrów we wpisach funkcji.\nwindow.DOPISKI_AUTO = ' + json.dumps((_auto or {}).get('dopiski') or {}, ensure_ascii=False) + ';\n')
except OSError:
    pass

WARSTWA = [('01-czesc-I', 'Python'), ('02-czesc-II', 'Python'), ('03-czesc-III', 'Python'), ('04-czesc-IV', 'NumPy'), ('05-czesc-V', 'pandas'), ('06-czesc-VI', 'SQL'),
           ('09-czesc-X', 'Statystyka'), ('07-czesc-VII', 'Wizualizacja'), ('12-czesc-XII', 'ML'), ('fundamenty-ml', 'ML')]
W_PORZADKACH = {'Python', 'NumPy', 'pandas', 'SQL', 'Statystyka', 'Parametry', 'Wizualizacja', 'ML'}
POMIN = {'x', 'y', 'data', 'df', 'n', 'p', 'k', 'a', 'b', 'c', 'func', 'args', 'kwargs', 'self', 'ax2', 'back_populates'}


# 31.10 (3N cz. 2): POGRUPOWANIE Słownika parametrów — widok „Tematy” (grupy = podsekcje), widok A–Z bez zmian. Id haseł bez zmian.
G_WSPOLNE = {'random_state', 'n_jobs', 'verbose', 'class_weight', 'sample_weight', 'max_iter', 'tol', 'warm_start', 'transform'}
G_PODZIAL = {'cv', 'n_splits', 'shuffle', 'stratify', 'test_size', 'train_size', 'groups', 'n_repeats', 'train_sizes', 'gap', 'max_train_size', 'test_fold'}
G_STROJENIE = {'param_grid', 'param_distributions', 'n_iter', 'scoring', 'refit', 'return_train_score', 'error_score', 'n_candidates', 'factor',
               'min_resources', 'max_resources', 'aggressive_elimination', 'resource', 'beta', 'greater_is_better', 'needs_proba', 'response_method', 'param_name', 'param_range'}
GRUPY_P = [('sp-g-parametry', 'Wspólne dla każdego modelu ML'), ('sp-g-podzial', 'Podział danych i walidacja'), ('sp-g-strojenie', 'Strojenie (siatka, losowanie, ocena)'),
           ('sp-g-przekrojowe', '⭐ Wspólne dla wielu bibliotek'), ('sp-g-sieci', 'Sieci neuronowe (Keras, PyTorch)'), ('sp-g-ml', 'Modele i przygotowanie danych (sklearn)'), ('sp-g-statystyka', 'Statystyka (scipy.stats)'),
           ('sp-g-wizualizacja', 'Wykresy (matplotlib, seaborn)'), ('sp-g-pandas', 'pandas'), ('sp-g-numpy', 'NumPy'), ('sp-g-python', 'Python'), ('sp-g-sql', 'SQL'), ('sp-g-inne', 'Pozostałe')]
WARSTWA_GRUPA = {'ML': 'sp-g-ml', 'Statystyka': 'sp-g-statystyka', 'Wizualizacja': 'sp-g-wizualizacja', 'pandas': 'sp-g-pandas', 'NumPy': 'sp-g-numpy', 'Python': 'sp-g-python', 'SQL': 'sp-g-sql'}
G_SIECI = {'epochs', 'validation_split', 'validation_data', 'patience', 'monitor', 'restore_best_weights', 'min_lr', 'loss', 'from_logits', 'metrics',
           'filters', 'kernel_size', 'strides', 'pool_size', 'rate', 'include_top', 'trainable', 'save_best_only', 'loss_weights', 'max_norm', 'min_delta'}   # 01.11 przegląd cz. 4; 06.11 min_delta
G_ATR_STROJENIE = {'n_splits_', 'best_params_', 'best_score_', 'best_estimator_', 'cv_results_ / best_index_', 'n_candidates_ / n_resources_', 'alpha_ / alphas_', 'l1_ratio_', 'best_validation_score_ / validation_scores_', 'mse_path_', 'best_iteration'}
G_ATR_STATSMODELS = {'params / bse / tvalues / pvalues', 'rsquared / rsquared_adj / fvalue / f_pvalue', 'resid / fittedvalues', 'exog / df_resid', 'aic / bic', 'nobs', 'prsquared / llr_pvalue', 'trend / seasonal / resid'}   # 3W2 czat 7; 16.12 nowe treści: seasonal_decompose: + aic / bic, nobs, prsquared / llr_pvalue
G_ATR_SIECI = {'embeddings', 'weight_ih_l0', 'weight_hh_l0', 'kernel', 'bias', 'weights', 'trainable', 'weight', 'moving_mean', 'moving_variance', 'running_mean', 'running_var', 'history', 'requires_grad', 'depthwise_kernel / pointwise_kernel', 'training'}   # 3W2 czat 6
from parametry_opisy_nlp import HF_ATR as _HF_ATR; G_ATR_SIECI |= set(_HF_ATR)   # 16.12 nowe treści, blok B: wynik modeli Hugging Face
GRUPY_A = [('sp-g-atrybuty', 'Atrybuty: wyniki strojenia i walidacji'), ('sp-g-atr-model', 'Atrybuty: model po nauce (sklearn)'), ('sp-g-atr-sieci', 'Atrybuty: warstwy sieci (Keras, PyTorch)'), ('sp-g-atr-dane', 'Atrybuty: dane (NumPy, pandas, Python)'), ('sp-g-atr-statsmodels', 'Atrybuty: wynik modelu statsmodels')]


# 09.11 głęboki skan partia 5: nowe parametry z ręczną grupą
G_RECZNIE = {'xerr': 'sp-g-wizualizacja', 'xlim': 'sp-g-wizualizacja', 'xticks': 'sp-g-wizualizacja', 'yticks': 'sp-g-wizualizacja', 'adjustable': 'sp-g-wizualizacja', 'labelcolor': 'sp-g-wizualizacja', 'origin': 'sp-g-wizualizacja', 'rect': 'sp-g-wizualizacja', 'final_estimator': 'sp-g-ml', 'y_pred': 'sp-g-ml', 'power_t': 'sp-g-ml', 'n_alphas': 'sp-g-ml', 'eval_metric': 'sp-g-ml', 'early_stopping_rounds': 'sp-g-ml', 'subsample': 'sp-g-ml', 'colsample_bytree': 'sp-g-ml', 'min_child_weight': 'sp-g-ml', 'num_leaves': 'sp-g-ml', 'reg_lambda': 'sp-g-ml', 'reg_alpha': 'sp-g-ml', 'projection': 'sp-g-wizualizacja', 'subplot_kw': 'sp-g-wizualizacja', 'sharey': 'sp-g-wizualizacja', 'patch_artist': 'sp-g-wizualizacja', 'tick_labels': 'sp-g-wizualizacja', 'which': 'sp-g-wizualizacja', 'step': 'sp-g-wizualizacja', 'drawstyle': 'sp-g-wizualizacja', 'bbox_to_anchor': 'sp-g-wizualizacja', 'frameon': 'sp-g-wizualizacja', 'fancybox': 'sp-g-wizualizacja', 'shadow': 'sp-g-wizualizacja', 'markersize': 'sp-g-wizualizacja', 'markerfacecolor': 'sp-g-wizualizacja', 'markeredgewidth': 'sp-g-wizualizacja', 'pad': 'sp-g-wizualizacja', 'verticalalignment': 'sp-g-wizualizacja', 'labelrotation': 'sp-g-wizualizacja', 'wedgeprops': 'sp-g-wizualizacja', 'facecolor': 'sp-g-wizualizacja', 'aspect': 'sp-g-wizualizacja', 'row': 'sp-g-wizualizacja', 'margin_titles': 'sp-g-wizualizacja', 'col_template': 'sp-g-wizualizacja', 'row_template': 'sp-g-wizualizacja', 'vars': 'sp-g-wizualizacja', 'cbar_kws': 'sp-g-wizualizacja', 'dodge': 'sp-g-wizualizacja', 'lower': 'sp-g-pandas', 'header': 'sp-g-pandas', 'dist': 'sp-g-statystyka', 'echo': 'sp-g-sql', 'out': 'sp-g-numpy', 'where': 'sp-g-numpy', 'lam': 'sp-g-numpy', 'formatters': 'sp-g-pandas', 'count': 'sp-g-statystyka', 'nobs': 'sp-g-statystyka', 'divide': 'sp-g-numpy', 'usecols': 'sp-g-pandas', 'window': 'sp-g-pandas', 'record': 'sp-g-python', 'cellLoc': 'sp-g-wizualizacja', 'colWidths': 'sp-g-wizualizacja', 'xlabel': 'sp-g-wizualizacja', 'ylabel': 'sp-g-wizualizacja', 'confusion_matrix': 'sp-g-ml', 'robust': 'sp-g-statystyka', 'maxiter': 'sp-g-statystyka', 'has_constant': 'sp-g-statystyka', 'line': 'sp-g-statystyka', 'fit': 'sp-g-statystyka', 'plot': 'sp-g-statystyka', 'optimize': 'sp-g-numpy'}

G_RECZNIE.update({'optimizer': 'sp-g-sieci', 'callbacks': 'sp-g-sieci', 'steps_per_epoch': 'sp-g-sieci', 'inputs': 'sp-g-sieci', 'outputs': 'sp-g-sieci', 'input_shape': 'sp-g-sieci', 'top': 'sp-g-sieci', 'use_bias': 'sp-g-sieci', 'lr': 'sp-g-sieci', 'generator': 'sp-g-sieci', 'return_dict': 'sp-g-sieci', 'height_factor': 'sp-g-sieci', 'width_factor': 'sp-g-sieci', 'rotation_range': 'sp-g-sieci', 'width_shift_range': 'sp-g-sieci', 'height_shift_range': 'sp-g-sieci', 'horizontal_flip': 'sp-g-sieci', 'dynamic_axes': 'sp-g-sieci', 'input_names': 'sp-g-sieci', 'output_names': 'sp-g-sieci', 'polar': 'sp-g-wizualizacja', 'squeeze': 'sp-g-wizualizacja', 'xticks_rotation': 'sp-g-wizualizacja', 'boxstyle': 'sp-g-wizualizacja', 'ec': 'sp-g-wizualizacja', 'class_sep': 'sp-g-ml', 'category': 'sp-g-python'})   # 09.11 głęboki skan partia 6
G_RECZNIE.update({'units': 'sp-g-sieci', 'drop_last': 'sp-g-sieci'})   # 09.11 krok R — dodatki
G_RECZNIE.update({n: 'sp-g-sieci' for n in ('kernel_initializer', 'kernel_regularizer', 'in_features', 'out_features', 'in_channels', 'out_channels', 'stride', 'num_features', 'bias')})   # 3W2 czat 6
G_RECZNIE.update({n: 'sp-g-ml' for n in ('with_mean', 'with_std', 'feature_range', 'clip', 'categories', 'min_frequency', 'max_categories', 'missing_values', 'add_indicator', 'verbose_feature_names_out', 'missing', 'endog / exog', 'steps', 'transformers')})   # 3W2 czat 7 (+ czat 7b: endog / exog, steps, transformers)
G_RECZNIE.update({n: 'sp-g-sieci' for n in ('offset', 'target_shape', 'crop_to_aspect_ratio', 'fill_mode', 'value_range', 'depth_multiplier', 'dilation_rate', 'output_padding', 'start_dim', 'scale_factor')}); G_RECZNIE['reshape'] = 'sp-g-numpy'; G_RECZNIE['allow_pickle'] = 'sp-g-numpy'   # 15.11 krok „Warstwy CNN” cz. 1
G_RECZNIE.update({n: 'sp-g-sieci' for n in ('return_sequences', 'layer', 'merge_mode', 'backward_layer', 'input_dim', 'output_dim', 'mask_zero', 'maxlen', 'input_size', 'hidden_size', 'batch_first', 'num_heads', 'key_dim', 'dropout', 'recurrent_dropout', 'return_state', 'truncating', 'value', 'num_words', 'num_layers', 'bidirectional', 'transpose_b', 'compile')})   # 15.12 nowe treści (próbka LSTM)
G_RECZNIE.update({n: 'sp-g-sieci' for n in ('iou_threshold', 'score_threshold', 'target_size', 'label_mode', 'dim', 'num_classes', 'target_class_ids', 'reduction')})   # 15.11 krok „Warstwy CNN” cz. 2
G_RECZNIE.update({'conf': 'sp-g-sieci', 'max_output_size': 'sp-g-sieci', 'scaleFactor': 'sp-g-inne', 'minNeighbors': 'sp-g-inne', 'data_range': 'sp-g-inne'})   # 15.11 krok „Warstwy CNN” cz. 2
from parametry_opisy import G_RECZNIE_CZ3 as _G3; G_RECZNIE.update(_G3)   # 15.11 krok „Warstwy CNN” cz. 3


G_RECZNIE.update({n: 'sp-g-ml' for n in ('depth', 'scale_pos_weight', 'min_child_samples')})   # 16.11 krok „Gotowe modele” cz. 4c
G_RECZNIE.update({n: 'sp-g-ml' for n in ('sentences', 'vector_size', 'sg', 'workers', 'topn', 'negative', 'min_n', 'max_n')}); G_RECZNIE['input_length'] = 'sp-g-sieci'; G_RECZNIE['rtol'] = 'sp-g-numpy'; G_RECZNIE.update({n: 'sp-g-ml' for n in ('reassignment_ratio', 'max_no_improvement', 'coef0', 'fit_inverse_transform', 'beta_loss', 'alpha_W', 'alpha_H', 'min_dist', 'n_epochs', 'spread', 'densmap', 'target_weight')}); G_RECZNIE.update({n: 'sp-g-sieci' for n in ('bottleneck', 'hidden')}); G_RECZNIE.update({n: 'sp-g-wizualizacja' for n in ('ticks', 'leaf_rotation', 'leaf_font_size', 'above_threshold_color', 'link_color_func', 'color_threshold', 'handles')})   # 16.12 blok C; 15.12 nowe treści, blok B: gensim Word2Vec


def grupa_parametru(p, d):
    if p in G_RECZNIE: return G_RECZNIE[p]
    if p in G_WSPOLNE: return 'sp-g-parametry'
    if p in G_PODZIAL: return 'sp-g-podzial'
    if p in G_STROJENIE: return 'sp-g-strojenie'
    if p in G_SIECI: return 'sp-g-sieci'
    if d['przekr']: return 'sp-g-przekrojowe'
    w = sorted(((n, -[x for x, _ in WARSTWA_GRUPA.items()].index(k)) , k) for k, n in d['wl'].items() if k in WARSTWA_GRUPA)
    if w: return WARSTWA_GRUPA[w[-1][1]]
    for k in ('ML', 'Statystyka', 'Wizualizacja', 'pandas', 'NumPy', 'Python', 'SQL'):
        if k in d['warstwy']: return WARSTWA_GRUPA[k]
    return 'sp-g-inne'


# 09.11 (krok R — dodatki): „Należy też do” — parametr ma jedno miejsce w widoku „Tematy”, a tu lista pozostałych grup,
# do których pasuje (inne biblioteki, w których występuje; Keras / PyTorch z opisu; podział / strojenie / wspólne).
# 15.12 (nowe treści): parametr sieci (Keras / PyTorch) dostawał „Należy też do: …(sklearn)” tylko dlatego, że jego hasła
# leżą w dziale ML. Grupę sklearn zostawiamy tylko, gdy parametr naprawdę występuje w modelu / funkcji klasycznego ML.
_KLASYCZNE_ML = re.compile(r'(Classifier|Regressor|Regression|Encoder|Scaler|Imputer|SearchCV|KFold|Split|PCA|KMeans|DBSCAN|'
                           r'Pipeline|Transformer|^train_test_split$|_score$|_error$|^XGB|^LGBM|^CatBoost)')


def tez_grupy(p, d, o, glowna):
    g = []
    for k in WARSTWA_GRUPA:
        if k in d['warstwy'] or d['wl'].get(k): g.append(WARSTWA_GRUPA[k])
    if glowna == 'sp-g-sieci' and not any(_KLASYCZNE_ML.search(f) for f in d['fun']):
        g = [x for x in g if x != 'sp-g-ml']
    tekst = ' '.join([(o or {}).get('co', '')] + [' '.join(map(str, r)) for r in (o or {}).get('tabela', [])])
    if re.search(r'\b(Keras|PyTorch|torch|keras)\b', tekst): g.append('sp-g-sieci')
    for zb, gid in ((G_WSPOLNE, 'sp-g-parametry'), (G_PODZIAL, 'sp-g-podzial'), (G_STROJENIE, 'sp-g-strojenie'), (G_SIECI, 'sp-g-sieci')):
        if p in zb: g.append(gid)
    nazwy = dict(GRUPY_P)
    out = []
    for x in g:
        if x != glowna and x not in out and x in nazwy: out.append(x)
    return [(x, nazwy[x]) for x in out]


def grupa_atrybutu(a, o):
    if a in G_ATR_STROJENIE: return 'sp-g-atrybuty'
    if a.startswith('.') or a == 'eps': return 'sp-g-atr-dane'
    if a in G_ATR_STATSMODELS: return 'sp-g-atr-statsmodels'   # 12.11 krok „Własne wpisy ML”
    if a in G_ATR_SIECI: return 'sp-g-atr-sieci'   # 3W2 czat 6
    return 'sp-g-atr-model'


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


def czysty(h):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', h or ''))).strip()


def link(i, t):
    return f'<a class="analiza-xlink" data-id="{i}"><code>{html.escape(t)}</code></a>'


def wartosci_z_tabeli(p, o):
    """Teksty-wybory z pierwszej kolumny tabeli wartości: '"coerce"' → 'errors="coerce"' (synonim wpisu)."""
    out = []
    for w in (o or {}).get('tabela') or []:
        for v in re.findall(r'"([A-Za-z_][\w\-]*)"', str(w[0]) if w else ''):
            s = f'{p}="{v}"'
            if s not in out:
                out.append(s)
    return out


def wynik_df(d):
    # 3W2 czat 7c: wynik kodu „Przykład / Gdzie go widać” jako tabela pandas (kod kończy się gołym DataFrame) — dane:
    # {'columns': [...], 'index': [...], 'data': [[...], ...]} z uruchomienia (sklearn 1.4.2 / pandas 2.2.3).
    # 7c cz. 2: także lista części — napis (wydruk print, jak dotąd w <pre>) albo słownik (tabela), w kolejności wydruku.
    czesci = d if isinstance(d, list) else [d]
    h = '<div class="metoda-wynik"><span class="metoda-wynik-label">Wynik:</span>'
    for c in czesci:
        if isinstance(c, str):
            h += '<pre class="metoda-wynik-pre">' + html.escape(c) + '</pre>'
            continue
        th = '<tr><th></th>' + ''.join(f'<th>{html.escape(str(k))}</th>' for k in c['columns']) + '</tr>'
        tr = ''.join('<tr><th>' + html.escape(str(i)) + '</th>' + ''.join(f'<td>{html.escape(str(x))}</td>' for x in w) + '</tr>' for i, w in zip(c['index'], c['data']))
        h += f'<div class="sp-df"><table class="dataframe"><thead>{th}</thead><tbody>{tr}</tbody></table></div>'
    return h + '</div>'


def tabela(wiersze, naglowek):
    return ('<div class="mc-wrap"><table class="mc-tab"><tr>' + ''.join(f'<th>{h}</th>' for h in naglowek) + '</tr>'
            + ''.join('<tr>' + ''.join(f'<td>{esc(x)}</td>' for x in w) + '</tr>' for w in wiersze) + '</table></div>')


# 3W2 (13.11, próbka bootstrap przyjęta przez Marcina): we WSZYSTKICH tabelach wartości — zdanie nad tabelą, gdzie się wpisuje,
# pierwsza kolumna jako pełny zapis „param=wartość”, nagłówki „wpisujesz | co się dzieje | kiedy użyć”. Dane w parametry_opisy.py bez zmian.
RE_LIT = re.compile(r'(None|True|False|-?\d[\d_.]*(?:e-?\d+)?|-?\d[\d.]*\s*[–-]\s*-?\d[\d.]*|"[^"]*"|\'[^\']*\'|\(.*\)|\[.*\]|\{.*\}|np\.\w+\(.*\)|(?:range|randint|uniform|loguniform|KFold|StratifiedKFold|TimeSeriesSplit|GroupKFold|ShuffleSplit|slice|pd\.\w+|scipy\.stats\.\w+|stats\.\w+)\(.*\))')
WIELO = re.compile(r'znaczeni|zależnie od funkcji|różne znaczenia', re.I)


def pelny_zapis(p, c):
    """'None (domyślnie)' → 'p=None (domyślnie)'; 'mała (0.1)' → 'p=0.1 (mała)'; 'brak' → 'nie wpisujesz p'; reszta bez zmian."""
    c = str(c)
    if re.match(re.escape(p) + r'\s*=', c) or re.search(r'\w\(.*\b' + re.escape(p) + r'\s*=', c): return c
    m = re.fullmatch(r'brak(\s*/\s*None)?(\s*\((.*)\))?', c.strip())
    if m: return f'nie wpisujesz {p}' + (f' ({m.group(3)})' if m.group(3) else '')
    m = re.fullmatch(r'(.*?)(\s+\((.*)\))?', c.strip())
    rdzen, dop = m.group(1), m.group(3)
    if RE_LIT.fullmatch(rdzen): return f'{p}={rdzen}' + (f' ({dop})' if dop else '')
    m2 = re.fullmatch(r'([^\W\d][\w ]*?)\s*\((.+)\)', c.strip())   # 'mała (0.1)', 'średni (5, 10)'
    if m2 and RE_LIT.fullmatch(m2.group(2).strip()): return f'{p}={m2.group(2).strip()} ({m2.group(1)})'
    if m2 and re.fullmatch(r'[\d.]+\s*[–-]\s*[\d.]+', m2.group(2).strip()): return f'{p}={m2.group(2).strip()} ({m2.group(1)})'
    if c.strip() == 'domyślnie': return f'nie wpisujesz {p} (domyślnie)'
    alt = [x.strip() for x in rdzen.split(' / ')]
    if len(alt) > 1 and all(RE_LIT.fullmatch(x) for x in alt): return ' / '.join(f'{p}={x}' for x in alt) + (f' ({dop})' if dop else '')   # '"entropy" / "log_loss"'
    m4 = re.fullmatch(r'([A-Z][\w.]*(?: / [A-Z][\w.]*)?):\s*(\S+?)(\s+\((.*)\))?', c.strip())   # 'KNeighborsClassifier: 1' → KNeighborsClassifier(n_neighbors=1)
    if m4 and RE_LIT.fullmatch(m4.group(2)): return ' / '.join(f'{f}({p}={m4.group(2)})' for f in m4.group(1).split(' / ')) + (f' ({m4.group(4)})' if m4.group(4) else '')
    m3 = re.fullmatch(r'(.+?),\s*np\.?\s*(\S+)', c.strip())   # 'liczba, np. 5'
    if m3 and RE_LIT.fullmatch(m3.group(2)): return f'{p}={m3.group(2)} ({m3.group(1)})'
    return c


def tabela_wartosci(p, o, fun):
    wiersze = o['tabela']
    wielo = bool(WIELO.search(o.get('co') or '')) or sum(1 for w in wiersze if re.search(r'\w\(', str(w[0]))) >= 2
    if o.get('tabela_tytul'): tyt = o['tabela_tytul']
    elif wielo: tyt = f'Wartości parametru {p} — ta sama nazwa w różnych funkcjach; pierwsza kolumna mówi, gdzie i co wpisujesz'
    else:
        f = next((n for n, _ in fun if re.fullmatch(r'[A-Za-z_][\w.]*', n)), None)
        tyt = f'Wartości parametru {p} — wpisujesz np. w {f}({p}=…)' if f else f'Wartości parametru {p} — wpisujesz jako {p}=…'
    kol = o.get('tabela_kol') or [('gdzie i co wpisujesz' if wielo else 'wpisujesz'), 'co się dzieje', 'kiedy użyć / na co uważać']
    wier = wiersze if wielo else [[pelny_zapis(p, w[0])] + list(w[1:]) for w in wiersze]
    h = f'<p class="sp-tab-tyt"><b>{esc(tyt)}</b></p>' + tabela(wier, kol)
    # 3W2 czat 7c (Marcin 14.11, wariant A; cz. 2 — wszystkie): tabela wartości zwinięta na start — nie zasłania „Występuje w”, suwaków, pułapki
    h = (f'<details class="sp-tab-zwin"><summary><b>Wartości parametru {esc(p)}</b> ({len(wier)}) — '
         '<span class="sp-tab-pokaz">pokaż</span></summary>' + h + '</details>')
    return h


# 3W2 czat 7c (próbka przyjęta, cz. 2 — wszystkie): zwijana tabela wartości + komentarz „# w przykładzie też …” NAD linijką „Jak użyć”.
KOM_PETLI = '   # w przykładzie też '


def linia_uzycia(p, l):
    if KOM_PETLI in l:
        kod, kom = l.split(KOM_PETLI, 1)
        return f'<span class="sp-uzycie-kom"># w przykładzie też {html.escape(kom)}</span><br><code>{html.escape(kod)}</code>'
    return f'<code>{html.escape(l)}</code>'


# 3W2 czat 7b (uwaga Marcina 14.11): „Jak użyć” z gołą zmienną z pętli (SimpleImputer(strategy=s), for s in ["mean", "median"])
# myli — w linijce stoi prawdziwa wartość + komentarz z pozostałymi wartościami z pętli. Wartość: pierwsza różna od domyślnej.
# 7b cz. 2 (po akceptacji próbki): WSZYSTKIE parametry w linijce (nie tylko opisywany), pętle for i wyrażenia [… for s in …],
# po liście / krotce stałych, po range(…) i po kolumnach ramki zbudowanej w przykładzie (for cecha in df.columns).
# Wyjątki: parametry-dane (zmienna z danymi to normalny zapis) — ta sama lista w kontroli Słownika (_radar/kontrola_slownika.py, pkt 9).
PARAMETRY_DANE = {'data', 'handles', 'sentences', 'x', 'y', 'X', 'labels', 'ax', 'plot', 'cellText', 'colLabels', 'confusion_matrix', 'y_true', 'y_pred',
                  'y_score', 'y_prob', 'inputs', 'outputs', 'regressor', 'estimator', 'bind', 'secondary', 'weights', 'groups',
                  'stratify', 'c', 'yerr', 'xerr', 'endog', 'exog', 'sample_weight', 'eval_set', 'validation_data', 'callbacks',
                  'param_grid', 'param_distributions', 'steps', 'transformers', 'hue_order', 'estimators'}
PARAMETRY_DANE |= {'model', 'args', 'train_dataset', 'eval_dataset', 'compute_metrics'}   # 16.12 nowe treści, blok B: Trainer — obiekty z kodu, nie wartości-wybory
PARAMETRY_DANE |= {'holidays', 'skops_trusted_types', 'step'}   # 16.12 nowe treści, blok D: ramka świąt, lista typów, licznik pętli


def _stale(n):
    try: return list(ast.literal_eval(n))
    except Exception: return None


def _zapis(v):
    return json.dumps(v, ensure_ascii=False) if isinstance(v, str) else repr(v)


def petle_wartosci(drz):
    # nazwa zmiennej pętli → lista wartości (kod źródłowy): for s in ["mean", "median"] / range(5) / df.columns (df z pd.DataFrame({...}))
    ramki = {}
    for n in ast.walk(drz):
        if isinstance(n, ast.Assign) and len(n.targets) == 1 and isinstance(n.targets[0], ast.Name) and isinstance(n.value, ast.Call) \
                and isinstance(n.value.func, ast.Attribute) and n.value.func.attr == 'DataFrame' and n.value.args and isinstance(n.value.args[0], ast.Dict) \
                and all(isinstance(k, ast.Constant) for k in n.value.args[0].keys):
            ramki[n.targets[0].id] = [k.value for k in n.value.args[0].keys]
    w = {}
    for n in ast.walk(drz):
        if not (isinstance(n, (ast.For, ast.comprehension)) and isinstance(n.target, ast.Name)): continue
        it, wart = n.iter, None
        if isinstance(it, (ast.List, ast.Tuple)) and it.elts: wart = _stale(it)
        elif isinstance(it, ast.Call) and isinstance(it.func, ast.Name) and it.func.id == 'range' and it.args:
            a = [_stale(ast.List(elts=[x])) for x in it.args]
            if all(x is not None for x in a): wart = list(range(*[x[0] for x in a]))
        elif isinstance(it, ast.Attribute) and it.attr == 'columns' and isinstance(it.value, ast.Name): wart = ramki.get(it.value.id)
        if wart: w[n.target.id] = [_zapis(x) for x in wart]
    return w


def domyslna_z_tabeli(p):
    for wiersz in (OPISY.get(p) or {}).get('tabela') or []:
        if '(domyślnie)' in str(wiersz[0]): return str(wiersz[0]).split('(domyślnie)')[0].strip().split('=')[-1].strip()
    return None


def podstaw_petle(t, call, petle):
    # w linijce t (tekst wywołania call) każda goła zmienna pętli przy parametrze-wyborze → prawdziwa wartość + komentarz
    kom = []
    for k in call.keywords:
        if not k.arg or k.arg in PARAMETRY_DANE or not isinstance(k.value, ast.Name) or k.value.id not in petle: continue
        wart = petle[k.value.id]; dom = domyslna_z_tabeli(k.arg)
        gl = next((x for x in wart if x != dom), wart[0])
        reszta = [x for x in wart if x != gl]
        t2 = re.sub(r'(?<![A-Za-z0-9_])' + re.escape(k.arg) + r'\s*=\s*' + re.escape(k.value.id) + r'(?![A-Za-z0-9_])', f'{k.arg}={gl}', t, count=1)
        if t2 != t and reszta: kom.append((k.arg, reszta))
        t = t2
    if kom: t += '   # w przykładzie też ' + '; '.join(a + '=' + ' / '.join(r) for a, r in kom)   # np. alpha=0.9; n_estimators=10 / 100
    return t


ALIASY_PANELI = {'va': 'verticalalignment', 'ha': 'horizontalalignment', 'lw': 'linewidth', 'ms': 'markersize', 'mfc': 'markerfacecolor', 'mew': 'markeredgewidth', 'ec': 'edgecolor', 'fc': 'facecolor', 'ls': 'linestyle'}


def zbuduj():
    s = open(os.path.join(ROOT, 'data', 'spis-parametrow.js'), encoding='utf-8').read()
    spis = json.loads(s[s.index('=') + 1:].rstrip().rstrip(';'))
    wpisy, panele, przyklady = {}, collections.defaultdict(set), []
    plik_wpisu = {}
    for f in sorted(glob.glob(os.path.join(ROOT, 'data', 'kompendium', '**', '*.js'), recursive=True)):   # 29.10: sorted — ta sama kolejność na każdym systemie
        if 'slownik-parametrow' in f: continue
        for c in komorki(f):
            wpisy[c.get('id')] = c; plik_wpisu[c.get('id')] = f.replace(os.sep, '/')
            st = c.get('sterowanie')
            if st:
                # suwak/przełącznik steruje parametrem, gdy: w szablonie stoi nazwa={X} / nazwa="{X}", albo nazwa= jest w wartościach przełącznika
                for m in re.finditer(r'([A-Za-z_][A-Za-z0-9_]*)=["\']?\{[A-Z0-9_]+\}', st.get('szablon', '')): panele[m.group(1)].add(c['id'])
                for k in st.get('kontrolki', []):   # etykieta kontrolki = nazwa parametru (np. „num”, „a_min”, „n_neighbors (k)”)
                    for tok in re.findall(r'[A-Za-z_][A-Za-z0-9_]*', k.get('etykieta', '')): panele[tok].add(c['id'])
                for t in [str(o[1]) for k in st.get('kontrolki', []) if k.get('typ') == 'przelacznik' for o in k.get('opcje', [])]:
                    for m in re.finditer(r'([A-Za-z_][A-Za-z0-9_]*)=', t): panele[m.group(1)].add(c['id'])
            if c.get('tab') == 'leksykon' and c.get('type') == 'metoda' and c.get('przyklad'):
                przyklady.append(c)

    # 3.10: indeks „parametr → wywołania” budowany RAZ (wcześniej AST parsowane osobno dla każdego parametru — 20+ s)
    # 12.12 (kontrola końcowa pkt 2): skrót w kodzie panelu = ten sam parametr (va="top" steruje verticalalignment)
    for skr, pelna in ALIASY_PANELI.items():
        panele[pelna] |= panele.get(skr, set())
    WYW = collections.defaultdict(list); WYW_PANEL = collections.defaultdict(list)
    for c in przyklady:
        try: drz = ast.parse(c['przyklad'])
        except SyntaxError: continue
        petle = petle_wartosci(drz)
        for w in ast.walk(drz):
            if isinstance(w, ast.Call):
                t = None
                for k in w.keywords:
                    if k.arg:
                        if t is None:
                            t = re.sub(r'\s+', ' ', ast.get_source_segment(c['przyklad'], w) or '').replace('( ', '(').replace(' )', ')')
                            t = re.sub(r',\s*\)$', ')', t)   # 7b cz. 2: przecinek na końcu listy argumentów („random_state=0,)”) — z kodu pisanego pionowo
                            if t and len(t) <= 130: t = podstaw_petle(t, w, petle)   # 7b cz. 2: wszystkie parametry linijki naraz
                        if t and len(t.split('   # ')[0]) <= 130:
                            WYW[k.arg].append((len(t), t, c['id']))
    for c in wpisy.values():
        st = c.get('sterowanie') if c.get('tab') == 'leksykon' else None
        if not st: continue
        kod = st.get('szablon', '')
        for k in st.get('kontrolki', []): kod = kod.replace('{' + k['param'] + '}', str(k.get('wartosc', '')))
        try: drz = ast.parse(kod)
        except SyntaxError: continue
        for w in ast.walk(drz):
            if isinstance(w, ast.Call):
                for k in w.keywords:
                    if k.arg:
                        t = re.sub(r'\s+', ' ', ast.get_source_segment(kod, w) or '')
                        if t and len(t) <= 130: WYW_PANEL[k.arg].append((len(t), t, c['id']))

    par = collections.defaultdict(lambda: {'fun': {}, 'uz': 0, 'warstwy': set(), 'wl': collections.Counter(), 'opis_w': None, 'przekr': None})
    for fn, v in spis.items():
        if v['warstwa'] not in W_PORZADKACH: continue
        for p, x in v['parametry'].items():
            if p in POMIN or p.startswith('_'): continue
            if fn.lstrip('.') in ('agg', 'aggregate', 'assign', 'Series', 'DataFrame', 'dict') and p not in OPISY: continue   # nazwy wynikowe (named agg / nowe kolumny), nie parametry
            d = par[p]; d['uz'] += x['uzycia']; d['warstwy'].add(v['warstwa']); d['wl'][v['warstwa']] += x['uzycia']
            if v['dom']: d['fun'].setdefault(fn.lstrip('.'), v['dom'])
            d['opis_w'] = d['opis_w'] or x['opisany_w']; d['przekr'] = d['przekr'] or x['przekrojowy']

    def funkcja_z_kodu(tekst, p):   # 29.10: nazwa funkcji, w której wywołaniu stoi p=… (np. „IsolationForest” z „IsolationForest(contamination=0.05)”)
        for m in re.finditer(r'([A-Za-z_][\w.]*)\s*\((?:[^()]|\([^()]*\))*?(?<![A-Za-z0-9_])' + re.escape(p) + r'\s*=', html.unescape(re.sub(r'<[^>]+>', '', tekst or ''))):
            if m.group(1).split('.')[-1] not in ('dict', 'list', 'print', 'tuple'): return m.group(1).split('.')[-1]
        return None

    def warstwa_wpisu(i):
        return next((w for k, w in WARSTWA if k in plik_wpisu.get(i, '')), None)

    metody = {i: c for i, c in wpisy.items() if c.get('tab') == 'leksykon' and c.get('type') == 'metoda'}
    TABELE_PAR = collections.defaultdict(list)   # parametr → [(wywołanie, hasło)] z data/modele-widok.js
    try:
        _t = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'modele-widok.js'), encoding='utf-8').read()
        for _v in json.JSONDecoder().raw_decode(_t[_t.index('{'):])[0].values():
            if isinstance(_v, dict) and _v.get('haslo'):
                for _p in _v.get('parametry', []):
                    TABELE_PAR[_p['n']].append(((_v.get('wywolanie') or _v.get('klasa') or '').split('(')[0], _v['haslo']))
    except (OSError, ValueError):
        pass
    for p in OPISY:   # parametry opisane ręcznie, ale nieużyte jako nazwany argument w przykładach (np. stat= tylko w panelu)
        if p not in par:
            d = par[p]; d['warstwy'].add('—')
            for nazwa, i in TABELE_PAR.get(p, []):   # P1 przejrzystości (12.12): parametr z tabeli „Parametry i atrybuty” hasła modelu
                if i in metody:
                    d['fun'].setdefault(nazwa, i)
                    if warstwa_wpisu(i): d['warstwy'].add(warstwa_wpisu(i))
            for i, c in metody.items():
                if any(i == j for _, j in TABELE_PAR.get(p, [])): continue
                tekst = (c.get('opis') or '') + ' ' + (c.get('przyklad') or '')
                if re.search(r'(?<![A-Za-z0-9_])' + re.escape(p) + r'=', tekst):
                    nazwa = funkcja_z_kodu(tekst, p) or (c.get('nazwa') or i).split('(')[0].strip()[:30]
                    d['fun'].setdefault(nazwa, i)
                    w = warstwa_wpisu(i)   # 29.10: biblioteka z pliku hasła zamiast „opis ręczny”
                    if w: d['warstwy'].add(w)
            # 29.10: brak wzmianki p= w hasłach → hasło funkcji z linijki „Jak użyć” (U) albo z panelu
            for linia in ([UZYCIE[p]] if p in UZYCIE else []) + [l for _, l, _ in sorted(WYW_PANEL.get(p, []))]:
                if d['fun']: break
                fn = funkcja_z_kodu(linia, re.sub(r'\s+\([^)]*\)$', '', p))   # C10 (20.12): wpis „nrows (read_csv)” — w kodzie stoi samo nrows=
                if not fn: continue
                wz = re.compile(r'(?<![A-Za-z0-9_])' + re.escape(fn) + r'\s*\(')
                traf = sorted((i for i, c in metody.items() if wz.search(c.get('nazwa') or '')), key=lambda i: (warstwa_wpisu(i) is None, i))
                traf = traf or sorted((i for i, c in metody.items() if wz.search(c.get('przyklad') or '')), key=lambda i: (warstwa_wpisu(i) is None, i))
                if traf:
                    d['fun'].setdefault(fn, traf[0])
                    if warstwa_wpisu(traf[0]): d['warstwy'].add(warstwa_wpisu(traf[0]))

    def auto_opis(p, d):
        w = wpisy.get(d['opis_w'])
        if not w: return ''
        for li in re.findall(r'<li>(.*?)</li>', w.get('opis') or '', flags=re.S):
            if re.search(r'(?<![A-Za-z0-9_])' + re.escape(p) + r'(?![A-Za-z0-9_])', li):
                t = czysty(li).rstrip(';. ')
                return t[:260] + ('…' if len(t) > 260 else '')
        return ''

    cells = [dict(tab='kompendium', type='section', level=1, id='slownik-parametrow', title='Słownik parametrów i atrybutów')]
    w_grupie = collections.defaultdict(list)
    staty = collections.Counter()
    for p in sorted(par, key=lambda x: x.lower()):
        d = par[p]; o = OPISY.get(p)
        biblioteki = ', '.join(sorted(x for x in d['warstwy'] if x != '—')) or 'opis ręczny'
        przekr = ' · ⭐ przekrojowy' if d['przekr'] else ''
        h = f'<p class="sp-meta">parametr · {biblioteki}{przekr}</p>'
        tez = tez_grupy(p, d, o, grupa_parametru(p, d))
        if tez:
            h += '<p class="sp-tez">Należy też do: ' + ', '.join(link(x, t.replace('⭐ ', '')) for x, t in tez) + '</p>'
            staty['należy też do'] += 1
        co = o['co'] if o else auto_opis(p, d)
        if co: h += f'<p>{esc(co)}</p>'
        h += poziom2_html(p)
        fun = sorted(d['fun'].items())
        # 21.12 (ocena zewn.): opis „Func(…, p)” zawęża „Występuje w” do tej funkcji — sama nazwa p bywa też w innej (value: pad_sequences ≠ RandomErasing)
        m_co = re.match(r'([A-Za-z_][\w.]*)\((?:…|\.\.\.)', (o or {}).get('co') or '')
        fco = m_co.group(1).split('.')[-1] if m_co else None
        if fco:
            fun = [(n, i) for n, i in fun if n.split('.')[-1].lower() == fco.lower()]
        # 3.10: „Jak użyć” — prawdziwe linijki z przykładów Leksykonu, w których parametr stoi w wywołaniu (widać funkcję i parametry „do pary”)
        uz = list(WYW.get(p, []))
        if not uz: uz = list(WYW_PANEL.get(p, []))
        if not uz:   # zapas 2: fragment kodu z opisu wpisu, np. <code>dropna(thresh=2)</code>
            for i, c in wpisy.items():
                if c.get('tab') != 'leksykon' or c.get('type') != 'metoda': continue
                for kod in re.findall(r'<code>([^<]{3,120})</code>', c.get('opis') or ''):
                    kod = html.unescape(kod)
                    if re.search(r'[A-Za-z_][\w.]*\s*\([^()]*(?<![A-Za-z0-9_])' + re.escape(p) + r'\s*=', kod): uz.append((len(kod), kod, i))   # 29.10: tylko z nazwą funkcji przed parametrem
        if not uz and p in UZYCIE:   # zapas 0: linijka wpisana ręcznie
            uz.append((0, UZYCIE[p], fun[0][1] if fun else None))
        if not uz and fun and re.fullmatch(r'\.?[A-Za-z_][\w.]*', fun[0][0]):   # zapas 3: „p=wartość” z opisu wpisu + nazwa funkcji (29.10: tylko prawdziwa nazwa, nie tytuł hasła)
            dom_i = fun[0][1]; opis_dom = (wpisy.get(dom_i) or {}).get('opis') or ''
            m = re.search(r'<code>(' + re.escape(p) + r'\s*=[^<]{1,40})</code>', opis_dom)
            if m and re.fullmatch(r'\s*[A-Za-z_]\w*\s*', html.unescape(m.group(1)).split('=', 1)[1]):   # 7b cz. 2: „thresh=n” w opisie → wartość z tabeli
                pierwszy = next((str(w[0]) for w in (o or {}).get('tabela') or [] if re.search(r'[\w.]+\(.*' + re.escape(p) + r'\s*=', str(w[0]))), None)
                if pierwszy: uz.append((0, pierwszy.split('(domyślnie)')[0].strip(), dom_i))
            elif m: uz.append((0, f"{fun[0][0]}(…, {html.unescape(m.group(1))})", dom_i))
        if fco:
            uz = [(k, l, i if i and fco + '(' in json.dumps(wpisy.get(i) or {}, ensure_ascii=False) else None) for k, l, i in uz if fco + '(' in l or l == UZYCIE.get(p)]
        widz, wyb = set(), []
        for _, l, i in sorted(uz):
            f = l.split('(')[0]
            if f not in widz: widz.add(f); wyb.append((l, i))
            if len(wyb) == 3: break
        if wyb:
            h += '<p><b>Jak użyć</b> (z przykładów):</p><ul class="sp-uzycie">' + ''.join(f'<li>{linia_uzycia(p, l)}' + (f' — {link(i, "wpis")}' if i else '') + '</li>' for l, i in wyb) + '</ul>'
            staty['użycie'] += 1
        if o and o.get('tabela'):   # 3W2: zdanie nad tabelą + pełny zapis „param=wartość” + nagłówki wpisujesz / co się dzieje / kiedy — we wszystkich
            h += tabela_wartosci(p, o, fun or ([(m_co.group(1), None)] if m_co else []))
        if o and o.get('kod'):   # 3W2 czat 7b: parametr bez panelu z krótkim przykładem (endog / exog) — jak „Gdzie go widać” przy atrybutach
            h += '<p class="sp-gdzie-kod">🔎 <b>Przykład:</b></p><pre class="kod-statyczny sp-kod">' + html.escape(o['kod']) + '</pre>'
            if o.get('kod_wynik_df'): h += wynik_df(o['kod_wynik_df'])
            elif o.get('kod_wynik'): h += '<div class="metoda-wynik"><span class="metoda-wynik-label">Wynik:</span><pre class="metoda-wynik-pre">' + html.escape(o['kod_wynik']) + '</pre></div>'
            if o.get('kod_opis'): h += '<p><b>Co znaczą te liczby:</b></p><ul class="sp-kod-opis">' + ''.join(f'<li><code>{html.escape(k)}</code> — {esc(v)}</li>' for k, v in o['kod_opis']) + '</ul>'
        if fun:
            h += '<p><b>Występuje w:</b> ' + ', '.join(link(i, f) for f, i in fun[:14]) + (f' <i>(+{len(fun) - 14})</i>' if len(fun) > 14 else '') + '.</p>'
        pan = sorted(panele.get(p, set()))
        if fco: pan = [i for i in pan if fco + '(' in json.dumps((wpisy.get(i) or {}).get('sterowanie') or {}, ensure_ascii=False)]
        if pan:
            h += '<p class="sp-suwak">🎛 <b>Pokaż na suwaku:</b> ' + ', '.join(link(i, (wpisy[i].get('nazwa') or wpisy[i].get('title') or i)[:40]).replace('class="analiza-xlink"', 'class="analiza-xlink" data-do-panelu="1"') for i in pan[:6]) + '</p>'
            staty['suwak'] += 1
        elif not (POZIOM2.get(p) or {}).get('sterowanie'):   # 3W2 czat 6: panel jest niżej we wpisie (poziom 2) — „brak suwaka” myliłby
            h += '<p class="sp-brak">○ brak suwaka</p>'
        if p in LAB_PAR: h += lab_przycisk(p)
        if o and o.get('pulapka'): h += f'<p>⚠️ <b>Pułapka:</b> {esc(o["pulapka"])}</p>'
        if o and o.get('podobne'): h += '<p><b>Podobne:</b> ' + ', '.join(f'<code>{html.escape(x)}</code>' for x in o['podobne']) + '</p>'
        if d['przekr']: h += '<p>⭐ ' + link(d['przekr'], 'pełny opis w Leksykonie') + '</p>'
        staty['ręczny' if o else ('auto' if co else 'bez opisu')] += 1
        kom = dict(tab='kompendium', type='koncept', level=3, id='sp-' + re.sub(r'[^a-z0-9]+', '-', p.lower()).strip('-'), title=p, intro=h)
        poziom2_dodaj(kom, p)
        syn = wartosci_z_tabeli(p, o)
        if syn:
            kom['synonimy'] = syn   # 07.11: wartości z tabeli do znalezienia w wyszukiwarce (errors="coerce" → ten wpis)
        w_grupie[grupa_parametru(p, d)].append(kom)

    # 31.10: rozkłady scipy.stats do param_distributions — w grupie „Strojenie”
    for r, o in ROZKLADY.items():
        fn = r.split('(')[0]
        h = '<p class="sp-meta">rozkład · scipy.stats · wartość w param_distributions</p>' + f'<p>{html.escape(o["co"])}</p>'
        wz = re.compile(r'(?<![A-Za-z0-9_.])' + fn + r'\(')
        gdzie = [c for c in przyklady if wz.search(c['przyklad'])]
        linie = []
        for c in gdzie:
            for l in c['przyklad'].split('\n'):
                if wz.search(l) and 'import' not in l and len(l.strip()) <= 110: linie.append((l.strip().rstrip(','), c['id'])); break
        if linie: h += '<p><b>Jak użyć</b> (z przykładów):</p><ul class="sp-uzycie">' + ''.join(f'<li><code>{html.escape(l)}</code> — {link(i, "wpis")}</li>' for l, i in linie[:3]) + '</ul>'
        if o.get('tabela'): h += tabela(o['tabela'], ['wartość', 'efekt', 'przykład / co robisz'])
        h += '<p><b>Występuje w:</b> ' + link('metoda-ml-randomized-search', 'RandomizedSearchCV') + ', ' + link('metoda-ml-n-szablon-strojenia', 'szablon strojenia') + ' — jako wartość w ' + link('sp-param-distributions', 'param_distributions') + '.</p>'
        if o.get('pulapka'): h += f'<p>⚠️ <b>Pułapka:</b> {html.escape(o["pulapka"])}</p>'
        w_grupie['sp-g-strojenie'].append(dict(tab='kompendium', type='koncept', level=3, id='sp-r-' + fn, title=r, intro=h))
    from podgrupy_parametrow import zastosuj as _podgrupy   # porządki lewego panelu cz. 6 (19.11): podgrupy w długich listach
    for gid, gt in GRUPY_P:
        if w_grupie.get(gid):
            cells.append(dict(tab='kompendium', type='subsection', level=2, id=gid, title='Parametry: ' + gt if not gt.startswith('⭐') else 'Parametry ' + gt))
            cells.extend(_podgrupy(gid, w_grupie[gid]))
    atr_grupy = collections.defaultdict(list)
    for a in sorted(ATRYBUTY, key=lambda x: x.lstrip('.').lower()):
        o = ATRYBUTY[a]
        tokeny = [t.strip().lstrip('.').replace('()', '') for t in a.split('/')]
        gdzie = [c for c in przyklady if any(re.search(r'\.' + re.escape(t) + r'(?![A-Za-z0-9_])', c['przyklad']) for t in tokeny)]
        h = f'<p class="sp-meta">atrybut · dostępny: {html.escape(o["kiedy"])}</p><p>{html.escape(o["co"])}</p><p><b>Ma go:</b> {html.escape(o["ma"])}</p>'
        h += poziom2_html(a)
        if gdzie:
            h += '<p><b>W przykładach:</b> ' + ', '.join(link(c['id'], c['nazwa'][:40]) for c in gdzie[:10]) + (f' <i>(+{len(gdzie) - 10})</i>' if len(gdzie) > 10 else '') + '.</p>'
        # 02.11 (3a-rozszerzenie): 🎛 także przy atrybutach — panele, których kod (szablon albo dane) odczytuje atrybut,
        # (albo opcja przełącznika), więc jego wartość zmienia się razem z suwakami; najpierw hasła, które mają atrybut w nazwie
        pan_a = [i for i, c in wpisy.items() if c.get('tab') == 'leksykon' and c.get('sterowanie')
                 and any(re.search(r'\.' + re.escape(t) + r'(?![A-Za-z0-9_])', (c['sterowanie'].get('szablon') or '') + '\n' + (c['sterowanie'].get('dane') or '') + '\n' + '\n'.join(str(o[1]) for k in c['sterowanie'].get('kontrolki', []) for o in k.get('opcje', []))) for t in tokeny)]
        pan_a.sort(key=lambda i: (not any(t in (wpisy[i].get('nazwa') or '') for t in tokeny), i))
        # 3W2 czat 3 (14.11, reguła Marcina na wszystkie atrybuty): 🎛 tylko przy panelach, w których atrybut stoi w WIDOCZNYM kodzie
        # (szablon / opcje przełącznika) i przełączniki naprawdę zmieniają jego wartość (_radar/atrybuty_suwak.json; BRAK_OBIEKTU =
        # atrybut na wyrażeniu, np. df["x"].dt — nie da się sprawdzić, zostaje). Atrybut tylko w ukrytym kodzie → „Gdzie go widać w kodzie”.
        wer = WER_SUWAK.get(a, {})
        pan_ok = []
        for i in pan_a:
            st_ = wpisy[i]['sterowanie']
            wid = (st_.get('szablon') or '') + '\n' + '\n'.join(str(o_[1]) for k in st_.get('kontrolki', []) for o_ in k.get('opcje', []))
            if not any(re.search(r'\.' + re.escape(t) + r'(?![A-Za-z0-9_])', wid) for t in tokeny): continue
            if i not in wer: staty['niesprawdzone'] += 1
            if wer.get(i, 'ZMIENIA') in ('ZMIENIA', 'BRAK_OBIEKTU'): pan_ok.append(i)
        wlasny = bool((POZIOM2.get(a) or {}).get('sterowanie'))   # atrybut ma WŁASNY panel (poziom 2, np. classes_) — ten panel go zmienia
        if wlasny and not pan_ok and o.get('suwak') is not False: pan_a = []   # bez „Gdzie go widać” i bez 🎛 — panel jest w tym wpisie
        if pan_a and (o.get('suwak') is False or not pan_ok) and not o.get('kod'):
            staty['gdzie_bez_kodu'] += 1; BEZ_KODU.append(a)
        if o.get('suwak') is False or (pan_a and not pan_ok) or (o.get('kod') and not pan_ok):   # 3W2 czat 5: własny wpis atrybutu z kodem, bez panelu, który go zmienia
            # 3W2 czat 3 (próbka n_outputs_): atrybutu nie da się zmienić suwakiem → zamiast „🎛” krótki kod, w którym go widać
            h += '<p class="sp-gdzie-kod">🔎 <b>Gdzie go widać w kodzie:</b></p>'
            if o.get('kod'):
                h += '<pre class="kod-statyczny sp-kod">' + html.escape(o['kod']) + '</pre>'
                if o.get('kod_wynik_df'): h += wynik_df(o['kod_wynik_df'])
                elif o.get('kod_wynik'): h += '<div class="metoda-wynik"><span class="metoda-wynik-label">Wynik:</span><pre class="metoda-wynik-pre">' + html.escape(o['kod_wynik']) + '</pre></div>'
                if o.get('kod_opis'):   # 14.11 (uwaga Marcina, próbka tree_): co znaczy każda wypisana liczba
                    h += '<p><b>Co znaczą te liczby:</b></p><ul class="sp-kod-opis">' + ''.join(f'<li><code>{html.escape(k)}</code> — {esc(v)}</li>' for k, v in o['kod_opis']) + '</ul>'
            if pan_a:
                h += '<p class="sp-gdzie-tez">Spotkasz go też w haśle: ' + ', '.join(link(i, (wpisy[i].get('nazwa') or i)[:40]) for i in pan_a[:6]) + '.</p>'
            staty['gdzie_kod'] += 1
        elif pan_ok:
            h += '<p class="sp-suwak">🎛 <b>Pokaż na suwaku:</b> ' + ', '.join(link(i, (wpisy[i].get('nazwa') or i)[:40]).replace('class="analiza-xlink"', 'class="analiza-xlink" data-do-panelu="1"') for i in pan_ok[:6]) + '</p>'
            staty['suwak_a'] += 1
        elif not wlasny:
            h += '<p class="sp-brak">○ brak suwaka</p>'
        if a in LAB_ATR: h += lab_przycisk(LAB_ATR[a])
        if o.get('pulapka'): h += f'<p>⚠️ <b>Pułapka:</b> {html.escape(o["pulapka"])}</p>'
        kom = dict(tab='kompendium', type='koncept', level=3, id='sa-' + re.sub(r'[^a-z0-9]+', '-', a.lower()).strip('-'), title=a, intro=h)
        poziom2_dodaj(kom, a)
        atr_grupy[grupa_atrybutu(a, o)].append(kom)
    for gid, gt in GRUPY_A:
        if atr_grupy.get(gid):
            cells.append(dict(tab='kompendium', type='subsection', level=2, id=gid, title=gt))
            cells.extend(_podgrupy(gid, atr_grupy[gid]))   # cz. 7 (20.11): podgrupy też w atrybutach

    # 14.11 (wyszukiwarka, czat 4): synonimy PL + EN z partii (_dev/narzedzia/testy/wyszukiwarka/synonimy/partie/*.txt)
    try:
        sys.path.insert(0, os.path.join(ROOT, '_dev', 'narzedzia', 'testy', 'wyszukiwarka', 'synonimy'))
        import dopisz as _syn
        _syn.zastosuj(cells)
    except Exception as e:
        print('  ⚠ synonimy Słownika parametrów nie dopisane:', e)
    katalog = os.path.join(ROOT, 'data', 'kompendium', 'dzial-slownik-parametrow')
    os.makedirs(katalog, exist_ok=True)
    with open(os.path.join(katalog, 'slownik-parametrow.js'), 'w', encoding='utf-8') as f:
        f.write('// AUTOGENEROWANE przez _radar/slownik_parametrow.py (z data/spis-parametrow.js + _radar/parametry_opisy.py) — NIE edytować ręcznie.\n')
        f.write('(window.CELLS_KOMPENDIUM = window.CELLS_KOMPENDIUM || []).push(\n  ...[\n')
        f.write(',\n'.join('  ' + json.dumps(c, ensure_ascii=False) for c in cells))
        f.write('\n]\n);\n')
    print('grupy:', ', '.join(f"{c['title']} ({sum(1 for x in cells[cells.index(c)+1:] if x['type'] == 'koncept' and cells.index(x) < next((cells.index(y) for y in cells[cells.index(c)+1:] if y['type'] == 'subsection'), len(cells)))})" for c in cells if c['type'] == 'subsection'))
    print(f"słownik parametrów: {sum(1 for c in cells if c['id'].startswith('sp-') and c['type']=='koncept')} parametrów "
          f"(opis ręczny {staty['ręczny']}, z wpisów {staty['auto']}, bez opisu {staty['bez opisu']}; z suwakiem {staty['suwak']}; z „Jak użyć” {staty['użycie']}; z „Należy też do” {staty['należy też do']}) + {len(ATRYBUTY)} atrybutów (z suwakiem {staty['suwak_a']}, „Gdzie go widać w kodzie” {staty['gdzie_kod']})")
    if BEZ_KODU: print('  ✗ atrybut bez suwaka i bez kodu „Gdzie go widać” (dopisz kod/kod_wynik w parametry_opisy.py):', ', '.join(BEZ_KODU))
    if staty['niesprawdzone']: print(f"  ⚠ {staty['niesprawdzone']} paneli z atrybutem nie ma w _radar/atrybuty_suwak.json — uruchom /tmp/sk14/bin/python _radar/atrybuty_suwak.py")


if __name__ == '__main__':
    zbuduj()
