// UPROSZCZONE HASŁO MODELU (Marcin 28.11, PRÓBKA na RandomForestClassifier) — hasło z polem `uproszczony: true`:
//   • jeden krótki główny kod + pokrętła i pułapki (panel „Co jeśli…”, sterowanie.wykres = 'klasyfikacja');
//   • tabela parametrów / atrybutów pod kodem: ➕ wstawia parametr z wartością domyślną (atrybut → print) do kodu i przełącza na ✏ Edycja;
//   • WSPÓLNY wykres liczony z kodu (tego z pokręteł albo Twojego): granica decyzji 2D + accuracy trening / test, „było → jest”
//     (było = poprzednie liczenie w tym haśle); ▶ Uruchom pod kodem liczy Twój kod i rysuje ten sam wykres pod nim;
//   • błędy biblioteki przetłumaczone na polski (oryginał pod spodem, mniejszy).
// Cała matematyka w Pythonie (_mp_wykres), JS tylko rysuje.
(function () {
  'use strict';
  const LK = window.LAB_KOLORY;
  const NS = 'http://www.w3.org/2000/svg';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- 29.11: sieć Keras (keras.Sequential / keras.Model) → ten sam wykres co sklearn ----------
  // owijka z classes_ / predict / predict_proba / score (klasyfikacja: sigmoid → próg 0.5, softmax → argmax; regresja: predict jak leci);
  // „zmienione w modelu” = warstwy, wag, epochs, optimizer, loss. Liczy to prawdziwy Keras (gotowe wyniki albo Python przez START).
  const PY_KERAS = `
def _mp_keras(ns):
    import numpy as _np
    def _k(v): return not isinstance(v, type) and type(v).__module__.split('.')[0] in ('keras', 'tf_keras') and hasattr(v, 'count_params') and hasattr(v, 'layers')
    m = ns.get('model') if _k(ns.get('model')) else next((v for v in reversed(list(ns.values())) if _k(v)), None)
    if m is None: return
    def wez(*nazwy):
        for n in nazwy:
            if ns.get(n) is not None: return ns[n]
    ytr = wez('y_train', 'y_tr', 'y')
    strata = str(getattr(m, 'loss', '') or '')
    if not isinstance(getattr(m, 'loss', None), str): strata = type(getattr(m, 'loss', None)).__name__
    klas = 'crossentropy' in strata.lower() or 'CrossEntropy' in strata
    maska = klas and ytr is not None and _np.asarray(ytr).ndim >= 3   # 29.11 (partia 3): y = obrazki-maski (U-Net, dekoder) → piksel 0/1, ocena IoU
    class _Siec:
        def __init__(s):
            s.siec = m; s.fitted_ = True; s.maska = maska
            if maska: s.classes_ = _np.array([0, 1])
            elif klas:
                s.classes_ = _np.unique(_np.asarray(ytr)) if ytr is not None and _np.asarray(ytr).ndim == 1 else _np.arange(int(m.output_shape[-1]))
            else: s._estimator_type = 'regressor'
        def fit(s, *a, **k): return s
        def _wyj(s, X): return _np.asarray(m.predict(_np.asarray(X, dtype='float32'), verbose=0), dtype=float)
        def predict_proba(s, X):
            o = s._wyj(X)
            if o.shape[-1] == 1: p1 = _np.clip(o[:, 0], 0, 1); return _np.column_stack([1 - p1, p1])
            return o
        def predict(s, X):
            if maska: return (s._wyj(X).reshape((len(X),) + _np.asarray(ytr).shape[1:]) > 0.5).astype(int)
            if not klas: return s._wyj(X).ravel()
            o = s._wyj(X)
            i = (o[:, 0] > 0.5).astype(int) if o.shape[-1] == 1 else o.argmax(1)
            return s.classes_[i] if len(s.classes_) > int(i.max(initial=0)) else i
        def score(s, X, y):
            y = _np.asarray(y)
            if maska:   # IoU kreski: wspólne piksele 1 / piksele 1 w sieci albo w prawdzie
                p, y = s.predict(X).astype(bool), y.astype(bool); return float((p & y).sum() / max(1, (p | y).sum()))
            if klas: return float((s.predict(X) == (y.argmax(1) if y.ndim == 2 else y)).mean())
            from sklearn.metrics import r2_score as _r2; return float(_r2(y.ravel(), s.predict(X)))
        def get_params(s, deep=False):
            u = {}
            for nr, w in enumerate(m.layers, 1):
                if hasattr(w, 'layers') and hasattr(w, 'count_params'):   # 29.11 (partia 5): gotowa baza (keras.applications) w modelu — nazwa + zamrożona / uczy się
                    u['warstwa ' + str(nr)] = w.name + (' (uczy się)' if w.trainable else ' (zamrożona)')
                    u['wag uczonych'] = sum(int(_np.prod(v.shape)) for v in m.trainable_weights)
                    continue
                c = w.get_config(); a = c.get('activation')
                # 29.11 (partia 4): augmentacja — factor / height_factor / mode, np. RandomRotation(0.08)
                ks = c.get('kernel_size', c.get('pool_size'))   # obrazy: rozmiar filtra / okna, np. Conv2D(8, 3×3, relu)
                ks = '×'.join(str(v) for v in ks) if isinstance(ks, (list, tuple)) else ks
                u['warstwa ' + str(nr)] = type(w).__name__ + '(' + ', '.join(str(x) for x in [c.get('units', c.get('filters', c.get('rate', c.get('factor', c.get('height_factor', c.get('mode')))))), ks] + ([a] if a and a != 'linear' else []) if x is not None) + ')'
            u['wag'] = m.count_params()
            h = getattr(m, 'history', None)
            if h is not None and getattr(h, 'params', None): u['epochs'] = h.params.get('epochs')
            try: u['optimizer'] = type(m.optimizer).__name__
            except Exception: pass
            u['loss'] = strata
            return u
    o = _Siec(); o.__class__.__name__ = type(m).__name__
    ns['model'] = o
_mp_keras(globals())
# 03.12: sieć PyTorch (nn.Module, np. nn.Sequential) → ta sama owijka; wyjście bez nn.Sigmoid / nn.Softmax na końcu = logity (sigmoid / softmax tutaj)
def _mp_torch(ns):
    import sys
    if 'torch' not in sys.modules: return
    import torch, numpy as _np
    def _t(v): return isinstance(v, torch.nn.Module) and not isinstance(v, torch.nn.modules.loss._Loss)
    m = ns.get('model') if _t(ns.get('model')) else next((v for v in reversed(list(ns.values())) if _t(v)), None)
    if m is None: return
    for n in ('X_train', 'X_test', 'y_train', 'y_test', 'X', 'y'):   # tensory → NumPy (wykres liczy na NumPy)
        if isinstance(ns.get(n), torch.Tensor): ns[n] = ns[n].detach().cpu().numpy()
    ytr = next((ns[n] for n in ('y_train', 'y_tr', 'y') if ns.get(n) is not None), None)
    strata = next((v for v in reversed(list(ns.values())) if isinstance(v, torch.nn.modules.loss._Loss)), None)
    sn = type(strata).__name__ if strata is not None else ''
    klas = any(s in sn for s in ('BCE', 'CrossEntropy', 'NLL', 'Margin')) or (not sn and ytr is not None and _np.asarray(ytr).dtype.kind in 'iub')
    mods = [w for w in m.modules() if not list(w.children())]
    ost = type(mods[-1]).__name__ if mods else ''
    opt = next((v for v in reversed(list(ns.values())) if isinstance(v, torch.optim.Optimizer)), None)
    maska = 'BCE' in sn and ytr is not None and _np.asarray(ytr).ndim >= 3   # 04.12 (partia 3): y = obrazki-maski (dekoder) → piksel 0/1, ocena IoU
    class _Siec:
        def __init__(s):
            s.siec = m; s.fitted_ = True; s.maska = maska
            if maska: s.classes_ = _np.array([0, 1])
            elif klas:
                y1 = _np.asarray(ytr).ravel() if ytr is not None else None
                s.classes_ = _np.unique(y1) if y1 is not None and _np.asarray(ytr).ndim <= 2 and _np.asarray(ytr).size == len(y1) else _np.arange(2)
            else: s._estimator_type = 'regressor'
        def fit(s, *a, **k): return s
        def _wyj(s, X):   # bez m.eval() — tryb zostaje taki, jak w kodzie (zapomniane eval() widać na wykresie)
            with torch.no_grad(): o = m(torch.as_tensor(_np.asarray(X, dtype='float32')))
            o = o.detach().cpu().numpy().astype(float)
            if maska and ost != 'Sigmoid': o = 1 / (1 + _np.exp(-_np.clip(o, -50, 50)))   # maska: logity → szansa „tu jest kreska”
            return o.reshape(len(o), -1)
        def predict_proba(s, X, o=None):
            o = s._wyj(X) if o is None else o
            if o.shape[1] == 1:
                p1 = _np.clip(o[:, 0], 0, 1) if ost == 'Sigmoid' else 1 / (1 + _np.exp(-_np.clip(o[:, 0], -50, 50)))
                return _np.column_stack([1 - p1, p1])
            if ost in ('Softmax', 'LogSoftmax'): return _np.exp(o) if ost == 'LogSoftmax' else o
            e = _np.exp(o - o.max(1, keepdims=True)); return e / e.sum(1, keepdims=True)
        def predict(s, X):
            if maska: return (s._wyj(X).reshape((len(X),) + _np.asarray(ytr).shape[1:]) > 0.5).astype(int)
            if not klas: return s._wyj(X).ravel()
            o = s._wyj(X); p = s.predict_proba(X, o)
            i = (p[:, 1] > 0.5).astype(int) if o.shape[1] == 1 else p.argmax(1)
            return s.classes_[i] if len(s.classes_) > int(i.max(initial=0)) else i
        def score(s, X, y):
            y = _np.asarray(y)
            if maska:   # IoU kreski
                p, y = s.predict(X).astype(bool), y.astype(bool); return float((p & y).sum() / max(1, (p | y).sum()))
            if klas: return float((s.predict(X) == (y.argmax(1) if y.ndim == 2 and y.shape[1] > 1 else y.ravel())).mean())
            from sklearn.metrics import r2_score as _r2; return float(_r2(y.ravel(), s.predict(X)))
        def get_params(s, deep=False):
            u = {}
            for nr, w in enumerate(mods, 1):
                a = [getattr(w, k) for k in ('in_features', 'out_features', 'in_channels', 'out_channels', 'num_features', 'kernel_size', 'output_size', 'scale_factor', 'upscale_factor', 'p', 'negative_slope', 'alpha', 'approximate', 'dim', 'unflattened_size') if getattr(w, k, None) is not None]
                for k in ('stride', 'padding'):   # 04.12 (partia 3, obrazy): stride / padding tylko gdy inne niż domyślne
                    v = getattr(w, k, None)
                    if v is None: continue
                    d0 = (0, (0, 0)) if k == 'padding' else (1, (1, 1), getattr(w, 'kernel_size', None))
                    if isinstance(w, torch.nn.ZeroPad2d): a.append(str(v))
                    elif v not in d0: a.append(k + '=' + ('×'.join(map(str, v)) if isinstance(v, tuple) else str(v)))
                if type(w).__name__ == 'Upsample' and getattr(w, 'mode', 'nearest') != 'nearest': a.append(repr(w.mode))
                u['warstwa ' + str(nr)] = type(w).__name__ + '(' + ', '.join('×'.join(map(str, x)) if isinstance(x, tuple) else str(x) for x in a) + ')'
            u['wag'] = sum(p.numel() for p in m.parameters())
            if isinstance(ns.get('epochs'), int): u['epochs'] = ns['epochs']
            if opt is not None: u['optimizer'] = type(opt).__name__ + ' lr=' + str(opt.param_groups[0].get('lr'))
            if sn:   # 04.12 (partia 2, straty): parametry straty inne niż domyślne, np. HuberLoss(delta=0.1)
                dod = []
                try:
                    d0 = type(strata)()
                    def _w(v): return str([round(x, 3) for x in v.flatten().tolist()]) if isinstance(v, torch.Tensor) else repr(v)
                    for k in ('reduction', 'delta', 'beta', 'margin', 'p', 'label_smoothing', 'pos_weight', 'weight', 'ignore_index'):
                        if hasattr(strata, k) and _w(getattr(strata, k)) != _w(getattr(d0, k, None)): dod.append(k + '=' + _w(getattr(strata, k)))
                except Exception: pass
                u['loss'] = sn + ('(' + ', '.join(dod) + ')' if dod else '')
            return u
    o = _Siec(); o.__class__.__name__ = type(m).__name__
    ns['model'] = o
_mp_torch(globals())
`;
  // ---------- Python: wykres z przestrzeni nazw po kodzie (model + X_train / y_train / X_test / y_test, albo X / y) ----------
  const PY_KLASYFIKACJA = `
def _mp_kanal_przod(sh):   # 04.12 (PyTorch): obraz (kanały, wys, szer) — kanały na początku, np. (1, 8, 8)
    return len(sh) == 3 and sh[0] in (1, 3) and sh[-1] not in (1, 3)
def _mp_plaski_obraz(m, Xtr):   # 29.11 (partia 3, Reshape): X = wiersze po k·k pikseli, a sieć Keras robi z nich obraz (warstwa z wyjściem 4D) → też siatka obrazków
    import numpy as _np
    A = _np.asarray(Xtr)
    if A.ndim != 2 or A.shape[1] < 16 or int(round(A.shape[1] ** 0.5)) ** 2 != A.shape[1] or getattr(m, 'siec', None) is None: return False
    if hasattr(m.siec, 'modules'): return any(type(w).__name__ == 'Unflatten' for w in m.siec.modules())   # 04.12: PyTorch nn.Unflatten
    try: return any(len(w.output.shape) == 4 for w in m.siec.layers)
    except Exception: return False
def _mp_obrazki(m, Xtr, ytr, Xte, yte):   # 29.11 (Keras, warstwy obrazowe): X = obrazki (wiersze × wys × szer [× kanały]) → siatka obrazków testu z przewidzianą klasą
    import numpy as _np
    Xs, ys = (Xte, yte) if Xte is not None and yte is not None else (Xtr, ytr)
    Xs = _np.asarray(Xs, dtype=float); ys = _np.asarray(ys)
    if ys.ndim == 2: ys = ys.argmax(1)
    P = _np.asarray(m.predict(Xs))
    kl = list(m.classes_)
    zle_wsz = [int(r) for r in _np.flatnonzero(P != ys)]   # pomyłki na całym teście — do 8 z nich zawsze na siatce, reszta losowo
    los = [int(r) for r in _np.random.default_rng(0).permutation(len(ys)) if P[r] == ys[r]]
    idx = sorted(zle_wsz[:8] + los[:24 - min(8, len(zle_wsz))])
    B36 = '0123456789abcdefghijklmnopqrstuvwxyz'
    obr = []
    for r in idx:
        o = Xs[r]
        if o.ndim == 1: k = int(round(len(o) ** 0.5)); o = o.reshape(k, k)   # płaski wiersz pikseli (Reshape w sieci) → kwadrat do pokazania
        if o.ndim == 3: o = o.mean(0) if _mp_kanal_przod(o.shape) else o.mean(-1)   # kanały → jasność
        lo, hi = float(o.min()), float(o.max()); o = (o - lo) / ((hi - lo) or 1)
        obr.append([''.join(B36[int(round(v * 35))] for v in o.ravel()), str(P[r]), str(ys[r])])
    h, w = (Xs.shape[-2], Xs.shape[-1]) if Xs.ndim == 4 and _mp_kanal_przod(Xs.shape[1:]) else (Xs.shape[1], Xs.shape[2]) if Xs.ndim >= 3 else (int(round(Xs.shape[1] ** 0.5)),) * 2
    acc = {'trening': round(float(m.score(Xtr, ytr)), 3)}
    if Xte is not None and yte is not None: acc['test'] = round(float(m.score(Xte, yte)), 3)
    ust = {}
    try: ust = {k2: repr(v) for k2, v in m.get_params(deep=False).items()}
    except Exception: pass
    zle = sum(1 for o in obr if o[1] != o[2])
    zb = 'testu' if Xte is not None else 'treningu'
    opis = ('<p>' + str(len(obr)) + ' obrazków ' + zb + ' (' + str(h) + ' × ' + str(w) + ' pikseli); nad każdym — klasa, którą wskazała sieć. '
            'Czerwona ramka = pomyłka (pod spodem „to …” — prawdziwa klasa). Pomyłek w całym zbiorze ' + zb + ': ' + str(len(zle_wsz)) + ' z ' + str(len(ys))
            + (' — na siatce wszystkie.' if len(zle_wsz) <= 8 else ' — na siatce ' + str(zle) + ' z nich, reszta obrazków losowo.') + '</p>')
    return {'obrazki': obr, 'wym': [int(h), int(w)], 'klasy': [str(c) for c in kl], 'acc': acc, 'osie': ['obrazki', str(h) + '×' + str(w)], 'model': type(m).__name__, 'ust': ust, 'opis': opis}
def _mp_maski(m, Xtr, ytr, Xte, yte):   # 29.11 (partia 3, dekoder / U-Net): y = maska obrazka → 8 obrazków testu: wejście, odpowiedź sieci, prawda
    import numpy as _np
    Xs, ys = (Xte, yte) if Xte is not None and yte is not None else (Xtr, ytr)
    Xs = _np.asarray(Xs, dtype=float); ys = _np.asarray(ys, dtype=float)
    idx = sorted(int(r) for r in _np.random.default_rng(0).permutation(len(ys))[:8])
    Q = _np.asarray(m._wyj(Xs[idx]), dtype=float).reshape((len(idx),) + ys.shape[1:])
    B36 = '0123456789abcdefghijklmnopqrstuvwxyz'
    def zn(o, skala=True):
        o = _np.asarray(o, dtype=float)
        if _mp_kanal_przod(o.shape): o = o.mean(0)
        while o.ndim > 2: o = o.mean(-1)
        if skala: lo, hi = float(o.min()), float(o.max()); o = (o - lo) / ((hi - lo) or 1)
        return ''.join(B36[int(round(v * 35))] for v in _np.clip(_np.nan_to_num(o, nan=0.5), 0, 1).ravel())
    obr = [[zn(Xs[r]), zn(Q[k], False), zn(ys[r], False)] for k, r in enumerate(idx)]
    acc = {'trening': round(float(m.score(Xtr, ytr)), 3)}
    if Xte is not None and yte is not None: acc['test'] = round(float(m.score(Xte, yte)), 3)
    ust = {}
    try: ust = {k2: repr(v) for k2, v in m.get_params(deep=False).items()}
    except Exception: pass
    h, w = (ys.shape[2], ys.shape[3]) if ys.ndim == 4 and _mp_kanal_przod(ys.shape[1:]) else (ys.shape[1], ys.shape[2])
    opis = ('<p>8 obrazków testu (' + str(h) + ' × ' + str(w) + ' pikseli): u góry to, co dostała sieć, w środku jej odpowiedź (ciemniej = pewniej „tu jest kreska”), na dole prawdziwa maska. '
            'IoU = wspólne piksele kreski ÷ piksele kreski u sieci albo w prawdzie (1 = idealnie, 0 = nic wspólnego).</p>')
    return {'maski': obr, 'wym': [int(h), int(w)], 'acc': acc, 'miara': 'IoU kreski', 'osie': ['maski', str(h) + '×' + str(w)], 'model': type(m).__name__, 'ust': ust, 'opis': opis}
def _mp_ciag(Xtr):   # 15.12 (nowe treści, RNN): X = ciągi (wiersze × kroki × cechy, cech mało) → wykres ciągów, nie obrazków
    import numpy as _np
    sh = _np.asarray(Xtr).shape
    return len(sh) == 3 and sh[2] <= 4 and sh[1] >= 2 * sh[2] and sh[1] >= 6
def _mp_sekwencje(m, Xtr, ytr, Xte, yte):   # 15.12 (LSTM / GRU / SimpleRNN): 12 ciągów testu jako małe wykresy, nad każdym klasa wskazana przez sieć
    import numpy as _np
    Xs, ys = (Xte, yte) if Xte is not None and yte is not None else (Xtr, ytr)
    Xs = _np.asarray(Xs, dtype=float); ys = _np.asarray(ys)
    if ys.ndim == 2: ys = ys.argmax(1)
    P = _np.asarray(m.predict(Xs))
    zle_wsz = [int(r) for r in _np.flatnonzero(P != ys)]
    los = [int(r) for r in _np.random.default_rng(0).permutation(len(ys)) if P[r] == ys[r]]
    idx = sorted(zle_wsz[:4] + los[:12 - min(4, len(zle_wsz))])
    B36 = '0123456789abcdefghijklmnopqrstuvwxyz'
    lo, hi = float(Xs[..., 0].min()), float(Xs[..., 0].max())
    ciagi = [[''.join(B36[int(round((v - lo) / ((hi - lo) or 1) * 35))] for v in Xs[r, :, 0]), str(P[r]), str(ys[r])] for r in idx]
    acc = {'trening': round(float(m.score(Xtr, ytr)), 3)}
    if Xte is not None and yte is not None: acc['test'] = round(float(m.score(Xte, yte)), 3)
    ust = {}
    try: ust = {k2: repr(v) for k2, v in m.get_params(deep=False).items()}
    except Exception: pass
    zb = 'testu' if Xte is not None else 'treningu'
    zle = sum(1 for c in ciagi if c[1] != c[2])
    opis = ('<p>' + str(len(ciagi)) + ' ciągów ' + zb + ' (po ' + str(Xs.shape[1]) + ' kroków); nad każdym — klasa, którą wskazała sieć. '
            'Czerwona ramka = pomyłka (pod spodem „to …” — prawdziwa klasa). Pomyłek w całym zbiorze ' + zb + ': ' + str(len(zle_wsz)) + ' z ' + str(len(ys))
            + ('.' if not zle_wsz else ' — na wykresie wszystkie.' if len(zle_wsz) <= 4 else ' — na wykresie ' + str(zle) + ' z nich, reszta losowo.') + '</p>')
    return {'ciagi': ciagi, 'kroki': int(Xs.shape[1]), 'klasy': [str(c) for c in m.classes_], 'acc': acc, 'osie': ['ciągi', str(Xs.shape[1])], 'model': type(m).__name__, 'ust': ust, 'opis': opis}
def _mp_tekst(ns, Xtr):   # 15.12 (Embedding): X = numery słów (wiersze × słowa, liczby całkowite) + w kodzie słownik {słowo: numer} → zwraca odwrócony słownik
    import numpy as _np
    A = _np.asarray(Xtr)
    if A.ndim != 2 or A.dtype.kind not in 'iu' or A.shape[1] < 3: return None
    for v in ns.values():
        if isinstance(v, dict) and len(v) >= 3 and all(isinstance(k, str) for k in v) and all(isinstance(n, (int, _np.integer)) for n in v.values()):
            return {int(n): k for k, n in v.items()}
    return None
def _mp_teksty(m, Xtr, ytr, Xte, yte, odw):   # 15.12: 8 tekstów testu (numery → słowa), przy każdym klasa wskazana przez sieć, pomyłki najpierw
    import numpy as _np
    Xs, ys = (Xte, yte) if Xte is not None and yte is not None else (Xtr, ytr)
    Xs = _np.asarray(Xs); ys = _np.asarray(ys)
    if ys.ndim == 2: ys = ys.argmax(1)
    P = _np.asarray(m.predict(Xs))
    zle_wsz = [int(r) for r in _np.flatnonzero(P != ys)]
    los = [int(r) for r in _np.random.default_rng(0).permutation(len(ys)) if P[r] == ys[r]]
    idx = sorted(zle_wsz[:3] + los[:8 - min(3, len(zle_wsz))])
    teksty = [[' '.join(odw.get(int(n), '?') for n in Xs[r] if int(n) != 0), str(P[r]), str(ys[r])] for r in idx]
    # 15.12 (MultiHeadAttention): w kodzie druga sieć Keras z wyjściem 4D (ciągi, głowy, słowa, słowa) = wagi uwagi → przy każdym słowie tekstu
    # część uwagi, którą dostaje (średnio od słów tego zdania, średnia z głów; dopełnienie pominięte, suma = 1) — w JS podświetlenie słów
    _siec = getattr(m, 'siec', None)
    _uw = next((v for v in _mp_ns.values() if v is not _siec and type(v).__module__.split('.')[0] == 'keras' and hasattr(v, 'count_params') and hasattr(v, 'layers')
                and len(getattr(getattr(v, 'output', None), 'shape', ()) or ()) == 4), None) if _siec is not None else None
    if _uw is not None:
        S = _np.asarray(_uw.predict(Xs[idx], verbose=0)).mean(1)
        for t, r, Sr in zip(teksty, idx, S):
            poz = [j for j in range(Xs.shape[1]) if int(Xs[r, j]) != 0]
            w = Sr[_np.ix_(poz, poz)].mean(0); w = w / max(float(w.sum()), 1e-9)
            t.append([round(float(v), 2) for v in w])
    acc = {'trening': round(float(m.score(Xtr, ytr)), 3)}
    if Xte is not None and yte is not None: acc['test'] = round(float(m.score(Xte, yte)), 3)
    ust = {}
    try: ust = {k2: repr(v) for k2, v in m.get_params(deep=False).items()}
    except Exception: pass
    zb = 'testu' if Xte is not None else 'treningu'
    zle = sum(1 for t in teksty if t[1] != t[2])
    opis = ('<p>' + str(len(teksty)) + ' tekstów ' + zb + ' (z powrotem ze słów; dopełnienie 0 pominięte); przy każdym — klasa, którą wskazała sieć. '
            'Czerwona ramka = pomyłka („to …” — prawdziwa klasa). Pomyłek w całym zbiorze ' + zb + ': ' + str(len(zle_wsz)) + ' z ' + str(len(ys))
            + ('.' if not zle_wsz else ' — na liście wszystkie.' if len(zle_wsz) <= 3 else ' — na liście ' + str(zle) + ' z nich, reszta losowo.') + '</p>'
            + ('<p>Podświetlenie = wagi uwagi: im mocniejsze tło słowa, tym więcej uwagi dostaje ono od innych słów zdania ponad równy podział (średnia z głów; liczba po najechaniu myszą).</p>' if _uw is not None else ''))
    return {'teksty': teksty, 'klasy': [str(c) for c in m.classes_], 'acc': acc, 'model': type(m).__name__, 'ust': ust, 'opis': opis}
def _mp_wykres(ns):
    import numpy as _np, pandas as _pd
    def _ok(v):
        return hasattr(v, 'predict') and hasattr(v, 'classes_') and not isinstance(v, type) and getattr(v, '_estimator_type', None) != 'regressor'   # CatBoostRegressor ma puste classes_
    m = ns.get('model') if _ok(ns.get('model')) else None
    if m is None:
        for _v in reversed(list(ns.values())):
            if _ok(_v):
                m = _v; break
    if m is None:
        return {'bez_rysunku': True, 'brak': 'model'}
    def wez(*nazwy):
        for n in nazwy:
            if ns.get(n) is not None: return ns[n]
    Xtr, ytr, Xte, yte = wez('X_train', 'X_tr'), wez('y_train', 'y_tr'), wez('X_test', 'X_te'), wez('y_test', 'y_te')
    if Xtr is None or ytr is None:
        Xtr, ytr, Xte, yte = wez('X'), wez('y'), None, None
    if Xtr is None or ytr is None:
        return {'bez_rysunku': True, 'brak': 'dane'}
    if getattr(m, 'maska', False): return _mp_maski(m, Xtr, ytr, Xte, yte)
    if _mp_ciag(Xtr): return _mp_sekwencje(m, Xtr, ytr, Xte, yte)
    _odw = _mp_tekst(ns, Xtr)
    if _odw:
        global _mp_ns; _mp_ns = ns
        return _mp_teksty(m, Xtr, ytr, Xte, yte, _odw)
    if _np.asarray(Xtr).ndim >= 3 or _mp_plaski_obraz(m, Xtr): return _mp_obrazki(m, Xtr, ytr, Xte, yte)
    nazwy = [str(c) for c in Xtr.columns] if hasattr(Xtr, 'columns') else None
    A = _np.asarray(Xtr, dtype=float); yA = _np.asarray(ytr)
    p = A.shape[1]
    # kilka etykiet naraz (MultiOutputClassifier, ClassifierChain; Y = tabela 0/1): „klasa” = zestaw etykiet, np. „hit + nagroda”
    wiele = yA.ndim == 2 and yA.shape[1] > 1
    en = [str(c) for c in ytr.columns] if wiele and hasattr(ytr, 'columns') else ['etykieta ' + str(q) for q in range(yA.shape[1] if yA.ndim == 2 else 0)]
    def etyk(R):
        if not wiele: return list(_np.asarray(R))
        return [' + '.join(e for e, v in zip(en, r) if v) or 'żadna' for r in _np.asarray(R).astype(int)]
    def klasy(*zb):
        if not wiele: return list(m.classes_)
        return sorted(set().union(*zb), key=lambda z: (z != 'żadna', z.count('+'), z))
    if p >= 2:
        if p == 2: osie = [0, 1]
        else:
            e = m.steps[-1][1] if hasattr(m, 'steps') else m   # Pipeline → ostatni krok (model)
            w = getattr(e, 'feature_importances_', None)
            if w is None and hasattr(e, 'coef_'): w = _np.abs(_np.atleast_2d(e.coef_)).sum(0)
            if w is None:   # model bez ważności cech (HistGB, Bagging, Voting, Stacking…) → |korelacja kolumny z y|
                yk = _pd.Series(yA.sum(1) if wiele else yA).astype('category').cat.codes.astype(float)
                w = _np.nan_to_num(_pd.DataFrame(A).corrwith(yk).abs().to_numpy())
            osie = list(_np.argsort(w)[::-1][:2]) if w is not None and len(w) == p else [0, 1]
        i, j = int(osie[0]), int(osie[1])
        sr = _np.nanmean(A, 0); n = 50   # nan… — dane z brakami (HistGradientBoosting)
        def zakres(k):
            lo, hi = _np.nanmin(A[:, k]), _np.nanmax(A[:, k]); d = (hi - lo) * 0.08 or 1
            return float(lo - d), float(hi + d)
        x0, x1 = zakres(i); y0, y1 = zakres(j)
        gx, gy = _np.meshgrid(_np.linspace(x0, x1, n), _np.linspace(y1, y0, n))
        S = _np.tile(sr, (n * n, 1)); S[:, i] = gx.ravel(); S[:, j] = gy.ravel()
        Sw = _pd.DataFrame(S, columns=nazwy) if nazwy else S
        pr = etyk(m.predict(Sw))
        kl = klasy(etyk(yA), pr)
        k = [kl.index(v) for v in pr]
        try:
            if wiele:   # pewność zestawu = iloczyn pewności każdej etykiety (predict_proba: lista tabel albo tabela szans „1”)
                q = m.predict_proba(Sw)
                q = _np.column_stack([a[:, -1] for a in q]) if isinstance(q, list) else _np.asarray(q, dtype=float)
                pp = _np.round(_np.prod(_np.maximum(q, 1 - q), 1), 2).tolist()
            else: pp = _np.round(m.predict_proba(Sw).max(1), 2).tolist()
        except Exception: pp = None
        def pkt(X, Y, zb, lim):
            X = _np.asarray(X, dtype=float); Y = etyk(Y)
            Xw = _pd.DataFrame(X, columns=nazwy) if nazwy else X
            P = etyk(m.predict(Xw))
            idx = [r for r in _np.random.default_rng(0).permutation(len(Y)) if not (_np.isnan(X[r, i]) or _np.isnan(X[r, j]))][:lim]
            return [[round(float(X[r, i]), 3), round(float(X[r, j]), 3), kl.index(Y[r]) if Y[r] in kl else -1, zb, int(P[r] == Y[r])] for r in sorted(idx)]
        pk = pkt(A, yA, 0, 160) + (pkt(Xte, yte, 1, 120) if Xte is not None else [])
        mapa = {'n': n, 'x': [x0, x1], 'y': [y0, y1], 'k': k, 'p': pp}
        ox = [nazwy[i], nazwy[j]] if nazwy else ['cecha ' + str(i), 'cecha ' + str(j)]
    else:
        mapa, pk, ox, kl = None, [], [], klasy(etyk(yA))
    acc = {'trening': round(float(m.score(Xtr, ytr)), 3)}
    if Xte is not None and yte is not None: acc['test'] = round(float(m.score(Xte, yte)), 3)
    ust = {}
    try:
        # płytko: model w środku (estimator=…, estimators=[…], final_estimator=…) jako jeden krótki zapis, np. DecisionTreeClassifier(max_depth=1)
        teraz = m.get_params(deep=False)   # bez type(m)() — VotingClassifier / StackingClassifier wymagają estimators
        ust = {k2: repr(v) for k2, v in teraz.items()}
        if hasattr(m, 'steps'): ust = {n: repr(k) for n, k in m.steps}   # potok: każdy krok jednym krótkim zapisem zamiast całej listy steps
    except Exception: pass
    opis = '<p>Tło = odpowiedź modelu w każdym miejscu (mocniejszy kolor = model pewniejszy). Kropki = trening, kółka z obwódką = test, ✕ = pomyłka na teście.'
    if wiele: opis = '<p>Każdy wiersz ma ' + str(yA.shape[1]) + ' etykiety 0/1 naraz — kolor = ZESTAW etykiet (np. „' + ' + '.join(en[:2]) + '”). Tło = zestaw, który model przewiduje w każdym miejscu (mocniejszy kolor = pewniejszy). Kropki = trening, kółka z obwódką = test, ✕ = choć jedna etykieta źle. accuracy liczy tylko wiersze ze WSZYSTKIMI etykietami dobrze.'
    if p > 2: opis += ' Danych jest ' + str(p) + ' kolumn — na osiach 2 najważniejsze, pozostałe ustawione na średnią.'
    opis += '</p>'
    return {'mapa': mapa, 'pkt': pk, 'klasy': [str(c) for c in kl], 'acc': acc, 'osie': ox, 'model': type(m).__name__, 'ust': ust, 'opis': opis, 'wiele': wiele}
_rys = _mp_wykres(globals())
`;
  // ---------- regresja (Marcin 28.11, PRÓBKA na DecisionTreeRegressor): punkty trening / test + linia modelu + R² i MAE trening / test ----------
  // 1 cecha → oś X = cecha, linia = odpowiedź modelu w każdym miejscu (też trochę poza danymi);
  // więcej cech → „prawdziwa vs przewidziana” (kropki na przekątnej = trafione); było → jest: poprzednia linia przerywana.
  const PY_REGRESJA = `
def _mp_regresja(ns):
    import numpy as _np, pandas as _pd
    from sklearn.metrics import r2_score as _r2, mean_absolute_error as _mae
    def _ok(v):
        if isinstance(v, type) or not hasattr(v, 'predict') or (hasattr(v, 'classes_') and getattr(v, '_estimator_type', None) != 'regressor') or hasattr(v, 'fit_predict') and not hasattr(v, 'score'): return False
        if getattr(v, 'fitted_', None) is True and hasattr(v, 'siec'): return True   # owijka sieci Keras / PyTorch (nowy sklearn: check_is_fitted chce __sklearn_tags__)
        try:
            from sklearn.utils.validation import check_is_fitted as _cf; _cf(v); return True
        except Exception: return False
    m = ns.get('model') if _ok(ns.get('model')) else None
    if m is None:
        for _v in reversed(list(ns.values())):
            if _ok(_v):
                m = _v; break
    if m is None:
        return {'bez_rysunku': True, 'brak': 'model'}
    def wez(*nazwy):
        for n in nazwy:
            if ns.get(n) is not None: return ns[n]
    Xtr, ytr, Xte, yte = wez('X_train', 'X_tr'), wez('y_train', 'y_tr'), wez('X_test', 'X_te'), wez('y_test', 'y_te')
    if Xtr is None or ytr is None:
        Xtr, ytr, Xte, yte = wez('X'), wez('y'), None, None
    if Xtr is None or ytr is None:
        return {'bez_rysunku': True, 'brak': 'dane'}
    nazwy = [str(c) for c in Xtr.columns] if hasattr(Xtr, 'columns') else None
    A = _np.asarray(Xtr, dtype=float)
    if A.ndim == 1: A = A.reshape(-1, 1)
    p = A.shape[1]
    ramka = lambda X: _pd.DataFrame(X, columns=nazwy) if nazwy else X
    def miary(X, Y):
        P = _np.asarray(m.predict(X), dtype=float).ravel(); Y = _np.asarray(Y, dtype=float).ravel()
        return P, round(float(_r2(Y, P)), 3), float(_mae(Y, P))
    Ptr, r2tr, maetr = miary(Xtr, ytr)
    r2 = {'trening': r2tr}; mae = {'trening': maetr}
    if Xte is not None and yte is not None:
        Pte, r2te, maete = miary(Xte, yte); r2['test'] = r2te; mae['test'] = maete
    else: Pte = None
    los = lambda n, lim: sorted(_np.random.default_rng(0).permutation(n)[:lim])
    pk = []
    if p == 1:
        x = A[:, 0]; lo, hi = float(_np.nanmin(x)), float(_np.nanmax(x)); d = (hi - lo) * 0.08 or 1
        xs = _np.linspace(lo - d, hi + d, 160)
        ys = _np.asarray(m.predict(ramka(xs.reshape(-1, 1))), dtype=float).ravel()
        linia = [[round(float(a), 4), round(float(b), 4)] for a, b in zip(xs, ys)]
        Ytr = _np.asarray(ytr, dtype=float).ravel()
        pk = [[round(float(x[r]), 4), round(float(Ytr[r]), 4), 0] for r in los(len(x), 200)]
        if Pte is not None:
            Bte = _np.asarray(Xte, dtype=float).reshape(len(Pte), -1)[:, 0]; Yte = _np.asarray(yte, dtype=float).ravel()
            pk += [[round(float(Bte[r]), 4), round(float(Yte[r]), 4), 1] for r in los(len(Bte), 150)]
        rodzaj, ox = 'linia', [nazwy[0] if nazwy else 'X (cecha)', 'y (wynik)']
        zakres = [lo, hi]
    else:
        Ytr = _np.asarray(ytr, dtype=float).ravel()
        pk = [[round(float(Ytr[r]), 4), round(float(Ptr[r]), 4), 0] for r in los(len(Ytr), 200)]
        if Pte is not None:
            Yte = _np.asarray(yte, dtype=float).ravel()
            pk += [[round(float(Yte[r]), 4), round(float(Pte[r]), 4), 1] for r in los(len(Yte), 150)]
        v = [q[0] for q in pk] + [q[1] for q in pk]; lo, hi = min(v), max(v)
        linia = [[lo, lo], [hi, hi]]
        rodzaj, ox = 'prawda', ['prawdziwa wartość y', 'przewidziana przez model']
        zakres = None
    ust = {}
    try: ust = {n: repr(k) for n, k in m.steps} if hasattr(m, 'steps') else {k2: repr(v) for k2, v in m.get_params(deep=False).items()}
    except Exception: pass
    if p == 1:
        opis = '<p>Kropki = trening, kółka z obwódką = test, linia = odpowiedź modelu dla każdego X (także trochę poza danymi, w szarym pasie). Im bliżej linii leżą kółka testu, tym lepiej.</p>'
    else:
        opis = '<p>Danych jest ' + str(p) + ' kolumn, więc zamiast linii: każdy punkt to jeden wiersz — w poziomie prawdziwa wartość, w pionie przewidziana. Idealny model = wszystkie kropki na przekątnej.</p>'
    return {'rodzaj': rodzaj, 'linia': linia, 'pkt': pk, 'zakres': zakres, 'osie': ox, 'r2': r2, 'mae': mae, 'acc': r2, 'model': type(m).__name__, 'ust': ust, 'opis': opis, 'regresja': True}
`;
  // ---------- klasteryzacja (Marcin 29.11, PRÓBKA na KMeans): punkty w kolorach grup (+ szum −1, środki, tło dla modeli z predict) ----------
  // 2 kolumny → osie = kolumny (w jednostkach danych, także gdy model w potoku ze skalowaniem); więcej → PCA na 2 osie.
  // Liczby: grup, szum, silhouette (na tym, co widział model), zgodność z prawdziwymi grupami (ARI, gdy w kodzie jest y), inertia (KMeans).
  const PY_KLASTRY = `
def _mp_klastry(ns):
    import numpy as _np, pandas as _pd
    def _ost(v): return v.steps[-1][1] if hasattr(v, 'steps') else v
    def _ok(v):
        return not isinstance(v, type) and hasattr(v, 'fit') and getattr(_ost(v), 'labels_', None) is not None and not hasattr(_ost(v), 'classes_')
    m = ns.get('model') if _ok(ns.get('model')) else None
    if m is None:
        for _v in reversed(list(ns.values())):
            if _ok(_v):
                m = _v; break
    if m is None:
        return {'bez_rysunku': True, 'brak': 'model'}
    e = _ost(m); lab = _np.asarray(e.labels_).ravel(); n = len(lab)
    def _pasuje(v): return v is not None and not isinstance(v, (str, bytes, type)) and hasattr(v, '__len__') and _np.ndim(v) == 2 and len(v) == n
    X = ns.get('X') if _pasuje(ns.get('X')) else None
    if X is None:
        for _v in reversed(list(ns.values())):
            if _pasuje(_v):
                try: _np.asarray(_v, dtype=float); X = _v; break
                except Exception: pass
    if X is None:
        return {'bez_rysunku': True, 'brak': 'dane'}
    nazwy = [str(c) for c in X.columns] if hasattr(X, 'columns') else None
    A = _np.asarray(X, dtype=float); p = A.shape[1]
    Xm = A
    if hasattr(m, 'steps') and len(m.steps) > 1:
        try: Xm = _np.asarray(m[:-1].transform(X), dtype=float)
        except Exception: pass
    grupy = sorted(set(lab.tolist()) - {-1}); k = len(grupy); szum = int((lab == -1).sum())
    if p == 2:
        P = A; ox = nazwy or ['cecha 0', 'cecha 1']; rzut = lambda Z: _np.asarray(Z, dtype=float)
    else:
        sr, od = A.mean(0), A.std(0); od[od == 0] = 1
        _u, _s, Vt = _np.linalg.svd((A - sr) / od, full_matrices=False)
        rzut = lambda Z: ((_np.asarray(Z, dtype=float) - sr) / od) @ Vt[:2].T
        P = rzut(A); ox = ['PCA 1 (z ' + str(p) + ' kolumn)', 'PCA 2']
    # numery grup są przypadkowe → kolory w stałej kolejności: od lewej (średnia na osi poziomej)
    kol = {g: i for i, g in enumerate(sorted(grupy, key=lambda g: P[lab == g, 0].mean()))}
    kk = _np.array([kol.get(v, -1) for v in lab.tolist()])
    sil = None
    if 2 <= k and (lab != -1).sum() > k:
        try:
            from sklearn.metrics import silhouette_score as _sil
            w = lab != -1; sil = round(float(_sil(Xm[w], lab[w])), 3)
        except Exception: pass
    ari = None
    for _nz in ('y', 'y_true', 'typ', 'prawdziwe'):
        yv = ns.get(_nz)
        if yv is not None and not isinstance(yv, (str, type)) and _np.ndim(yv) == 1 and len(yv) == n:
            from sklearn.metrics import adjusted_rand_score as _ari
            ari = round(float(_ari(_np.asarray(yv), lab)), 3); break
    inercja = float(e.inertia_) if getattr(e, 'inertia_', None) is not None else None
    mapa = None
    if p == 2 and hasattr(m, 'predict') and k >= 1:
        lo, hi = A.min(0), A.max(0); d = (hi - lo) * 0.08; d[d == 0] = 1; q = 50
        gx, gy = _np.meshgrid(_np.linspace(lo[0] - d[0], hi[0] + d[0], q), _np.linspace(hi[1] + d[1], lo[1] - d[1], q))
        S = _np.c_[gx.ravel(), gy.ravel()]
        try:
            pr = _np.asarray(m.predict(_pd.DataFrame(S, columns=nazwy) if nazwy else S)).ravel()
            mapa = {'n': q, 'x': [float(lo[0] - d[0]), float(hi[0] + d[0])], 'y': [float(lo[1] - d[1]), float(hi[1] + d[1])], 'k': [kol.get(v, -1) for v in pr.tolist()]}
        except Exception: mapa = None
    sr_ = None
    C = getattr(e, 'cluster_centers_', None)
    if C is not None:
        try:
            C = _np.asarray(C, dtype=float)
            if hasattr(m, 'steps') and len(m.steps) > 1: C = _np.asarray(m[:-1].inverse_transform(C), dtype=float)
            if C.shape[1] == p: sr_ = [[round(float(a), 4), round(float(b), 4), kol.get(i, -1)] for i, (a, b) in enumerate(rzut(C)[:, :2])]
        except Exception: sr_ = None
    idx = sorted(_np.random.default_rng(0).permutation(n)[:400])
    pk = [[round(float(P[r, 0]), 4), round(float(P[r, 1]), 4), int(kk[r])] for r in idx]
    ile = [int((lab == g).sum()) for g in sorted(grupy, key=lambda g: kol[g])]
    nr = [int(g) for g in sorted(grupy, key=lambda g: kol[g])]   # numer grupy z labels_ (taki jak w wydruku)
    ust = {}
    try: ust = {nm: repr(st) for nm, st in m.steps} if hasattr(m, 'steps') else {k2: repr(v) for k2, v in m.get_params(deep=False).items()}
    except Exception: pass
    opis = '<p>Każda kropka to jeden wiersz danych, kolor = grupa, którą przydzielił model' + (' (✕ = szum, etykieta −1)' if szum else '') + '.' + (' Tło = grupa, do której model wrzuciłby nowy punkt w tym miejscu.' if mapa else '') + (' ✚ = środek grupy.' if sr_ else '') + ' Numer grupy (jak w labels_) nic nie znaczy — kolory są ułożone od lewej, żeby po zmianie ustawień ta sama grupa miała zwykle ten sam kolor.'
    if p > 2: opis += ' Danych jest ' + str(p) + ' kolumn — na osiach 2 kierunki PCA (największy rozrzut), żeby dało się je narysować.'
    elif hasattr(m, 'steps') and len(m.steps) > 1: opis += ' Osie w jednostkach danych, a model liczył odległości na danych po ' + ', '.join(type(st).__name__ for _, st in m.steps[:-1]) + '.'
    opis += '</p>'
    return {'rodzaj': 'klastry', 'klastry': True, 'pkt': pk, 'mapa': mapa, 'srodki': sr_, 'osie': ox, 'grup': k, 'szum': szum, 'n': n, 'ile': ile, 'nr': nr,
            'sil': sil, 'ari': ari, 'inercja': inercja, 'acc': {'silhouette': sil}, 'model': type(e).__name__, 'ust': ust, 'opis': opis}
`;
  const DANE = { klasyfikacja: PY_KERAS + PY_KLASYFIKACJA, regresja: PY_KERAS + PY_REGRESJA.replace(/\n$/, '') + '\n_rys = _mp_regresja(globals())\n', klastry: PY_KLASTRY.replace(/\n$/, '') + '\n_rys = _mp_klastry(globals())\n' };
  // ▶ Uruchom pod kodem: klasyfikator → granica decyzji, regresor → punkty + linia (rozpoznaje sam, też w „📊 Na danych: <zbiór>”)
  // kolejność: klasyfikator → grupowanie (labels_; KMeans ma też predict i score, więc PRZED regresją) → regresor
  const PY_OBA = PY_KERAS + PY_KLASYFIKACJA + PY_REGRESJA + PY_KLASTRY + `
if _rys.get('brak') == 'model': _rys = _mp_klastry(globals())
if _rys.get('brak') == 'model': _rys = _mp_regresja(globals())
`;

  // EN (runda 15): napisy wyniku po angielsku tylko w trybie EN (_L(pl, en)); napisy z Pythona (opis, osie) — EN_WYNIKI w co-jesli.js enWynik
  const EN = !!(window.JEZYK && window.JEZYK.en);
  const _L = (pl, en) => EN ? en : pl;
  // ---------- „było → jest”: ostatni poprawny wykres w każdym haśle ----------
  const ost = {};
  function zPoprzednim(eid, rys) {
    let bylo = ost[eid];
    if (rys && rys.acc && !rys.bez_rysunku) ost[eid] = rys;
    // inne dane (inne osie / klasy) albo inny model → nie ma czego porównywać
    if (bylo && (bylo === rys || JSON.stringify(bylo.osie) !== JSON.stringify(rys.osie) || JSON.stringify(bylo.klasy) !== JSON.stringify(rys.klasy) || bylo.model !== rys.model || bylo.rodzaj !== rys.rodzaj)) bylo = null;
    return Object.assign({}, rys, { bylo: bylo || null });
  }

  // ---------- rysunek ----------
  const el = (t, a = {}, tx) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (tx !== undefined) e.textContent = tx; return e; };
  const kolor = i => (LK.serie || [LK.niebieski, LK.pomaranczowy])[i % 8];
  const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')'; };
  function mapaSvg(g, d, x, y, w, tyt) {
    const m = d.mapa, n = m.n, c = w / n;
    g.appendChild(el('text', { x: x + w / 2, y: y - 6, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: LK.czarny }, tyt));
    // tło jako jeden obrazek (canvas n×n) — bez szczelin między kwadracikami
    const cv = document.createElement('canvas'); cv.width = n; cv.height = n;
    const cx = cv.getContext('2d');
    for (let r = 0; r < n; r++) for (let q = 0; q < n; q++) {
      const i = r * n + q, pew = m.p ? m.p[i] : 1;
      cx.fillStyle = rgba(kolor(m.k[i]), (0.1 + 0.38 * Math.max(0, (pew - 0.5) * 2)).toFixed(2)); cx.fillRect(q, r, 1, 1);
    }
    const im = el('image', { x, y, width: w, height: w, preserveAspectRatio: 'none', style: 'image-rendering: pixelated' });
    im.setAttribute('href', cv.toDataURL()); g.appendChild(im);
    g.appendChild(el('rect', { x, y, width: w, height: w, fill: 'none', stroke: LK.siatka || '#ccc' }));
    const px = v => x + (v - m.x[0]) / (m.x[1] - m.x[0]) * w, py = v => y + (m.y[1] - v) / (m.y[1] - m.y[0]) * w;
    d.pkt.forEach(([a, b, k, zb, ok]) => {
      const X = px(a), Y = py(b), f = k < 0 ? LK.szary : kolor(k);
      if (zb === 0) g.appendChild(el('circle', { cx: X.toFixed(1), cy: Y.toFixed(1), r: 2.2, fill: f, 'fill-opacity': 0.55 }));
      else if (ok) g.appendChild(el('circle', { cx: X.toFixed(1), cy: Y.toFixed(1), r: 3.4, fill: f, stroke: LK.czarny, 'stroke-width': 0.9 }));
      else { const s = 3.6; g.appendChild(el('path', { d: `M${X - s},${Y - s}L${X + s},${Y + s}M${X - s},${Y + s}L${X + s},${Y - s}`, stroke: LK.czerwony, 'stroke-width': 2.2 })); }
    });
    g.appendChild(el('text', { x: x + w / 2, y: y + w + 13, 'text-anchor': 'middle', 'font-size': 10, fill: LK.szary }, d.osie[0] || ''));
    g.appendChild(el('text', { x: x - 5, y: y + w / 2, 'text-anchor': 'middle', 'font-size': 10, fill: LK.szary, transform: `rotate(-90 ${x - 5} ${y + w / 2})` }, d.osie[1] || ''));
  }
  const f3 = v => (v == null ? '–' : Number(v).toFixed(3));
  // „zmienione w modelu” (było → jest). Sieci Keras: klucze „warstwa 1, 2…” — przy INNEJ liczbie warstw porównanie po numerze dawało przesuniętą listę
  // (29.11, partia 3) → wtedy lista warstw porównana jak diff (najdłuższy wspólny podciąg): tylko dodane i usunięte warstwy, z numerem miejsca.
  function zmienione(a, b) {
    const W = /^warstwa (\d+)$/, nr = x => +x.match(W)[1];
    const lw = u => Object.keys(u).filter(x => W.test(x)).sort((p, q) => nr(p) - nr(q)).map(x => u[x]);
    const la = lw(a), lb = lw(b), cz = [];
    const nazwaUst = x => !EN ? x : x.replace(/^warstwa (\d+)$/, 'layer $1').replace(/^wag uczonych$/, 'trainable weights').replace(/^wag$/, 'weights');   // klucze zostają polskie (porównania wyżej)
    const wUst = v => !EN || !v ? v : String(v).replace(/ \(uczy się\)$/, ' (trainable)').replace(/ \(zamrożona\)$/, ' (frozen)');
    const poz = (x, v1, v2) => '<code>' + esc(nazwaUst(x)) + '</code> ' + esc(wUst(v1) || '–') + ' → <b>' + esc(wUst(v2) || '–') + '</b>';
    if (la.length !== lb.length && la.length && lb.length) {
      const L = Array.from({ length: la.length + 1 }, () => new Array(lb.length + 1).fill(0));
      for (let i = la.length - 1; i >= 0; i--) for (let j = lb.length - 1; j >= 0; j--) L[i][j] = la[i] === lb[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
      const dod = [], us = [];
      let i = 0, j = 0;
      while (i < la.length || j < lb.length) {
        if (i < la.length && j < lb.length && la[i] === lb[j]) { i++; j++; }
        else if (j < lb.length && (i >= la.length || L[i][j + 1] >= L[i + 1][j])) { dod.push((j + 1) + '. ' + wUst(lb[j])); j++; }
        else { us.push((i + 1) + '. ' + wUst(la[i])); i++; }
      }
      let t = '<code>' + _L('warstw', 'layers') + '</code> ' + la.length + ' → <b>' + lb.length + '</b>';
      if (dod.length) t += ' (' + _L('dodane', 'added') + ': ' + dod.map(x => '<b>' + esc(x) + '</b>').join(', ') + ')';
      if (us.length) t += ' (' + _L('usunięte', 'removed') + ': ' + us.map(x => '<s>' + esc(x) + '</s>').join(', ') + ')';
      cz.push(t);
    } else Object.keys(b).concat(Object.keys(a)).filter((x, i, t) => W.test(x) && t.indexOf(x) === i && a[x] !== b[x]).sort((p, q) => nr(p) - nr(q)).forEach(x => cz.push(poz(x, a[x], b[x])));
    Array.from(new Set(Object.keys(b).concat(Object.keys(a)))).filter(x => !W.test(x) && a[x] !== b[x]).forEach(x => cz.push(poz(x, a[x], b[x])));
    return cz.length ? '<div class="mp-zm">' + _L('zmienione w modelu: ', 'changed in the model: ') + cz.join(', ') + '</div>' : '';
  }
  function obrazkiSvg(s, d, top, W) {   // siatka obrazków (np. cyfry 8×8): jasność z 1 znaku base-36 na piksel, nad obrazkiem przewidziana klasa
    const [h, w] = d.wym, ko = 8, kom = (W - 8) / ko, bok = kom - 10, n = d.obrazki.length;
    d.obrazki.forEach(([pix, pr, pw], i) => {
      const x = 4 + (i % ko) * kom + 5, y = top + Math.floor(i / ko) * (bok + 30) + 13, ok = pr === pw;
      const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const cx = cv.getContext('2d');
      for (let r = 0; r < h; r++) for (let q = 0; q < w; q++) { const v = Math.round(255 - parseInt(pix[r * w + q], 36) / 35 * 255); cx.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')'; cx.fillRect(q, r, 1, 1); }
      const im = el('image', { x, y, width: bok, height: bok, preserveAspectRatio: 'none', style: 'image-rendering: pixelated' }); im.setAttribute('href', cv.toDataURL()); s.appendChild(im);
      s.appendChild(el('rect', { x, y, width: bok, height: bok, fill: 'none', stroke: ok ? (LK.siatka || '#ccc') : LK.czerwony, 'stroke-width': ok ? 1 : 2.4 }));
      s.appendChild(el('text', { x: x + bok / 2, y: y - 3, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700, fill: ok ? LK.czarny : LK.czerwony }, pr));
      if (!ok) s.appendChild(el('text', { x: x + bok / 2, y: y + bok + 11, 'text-anchor': 'middle', 'font-size': 9, fill: LK.szary }, _L('to ', 'true ') + pw));
    });
    return top + Math.ceil(n / ko) * (bok + 30) + 4;
  }
  function maskiSvg(s, d, top, W) {   // 3 rzędy × 8 obrazków: wejście / sieć / prawda (1 znak base-36 na piksel)
    const [h, w] = d.wym, ko = d.maski.length, L = 52, kom = (W - L - 4) / ko, bok = kom - 6;
    _L(['wejście', 'sieć', 'prawda'], ['input', 'network', 'truth']).forEach((n, rz) => {
      const y = top + rz * (bok + 8);
      s.appendChild(el('text', { x: L - 6, y: y + bok / 2 + 4, 'text-anchor': 'end', 'font-size': 11, 'font-weight': rz === 1 ? 700 : 400, fill: LK.czarny }, n));
      d.maski.forEach((o, i) => {
        const pix = o[rz], x = L + i * kom + 3;
        const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const cx = cv.getContext('2d');
        for (let r = 0; r < h; r++) for (let q = 0; q < w; q++) { const v = Math.round(255 - parseInt(pix[r * w + q], 36) / 35 * 255); cx.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')'; cx.fillRect(q, r, 1, 1); }
        const im = el('image', { x, y, width: bok, height: bok, preserveAspectRatio: 'none', style: 'image-rendering: pixelated' }); im.setAttribute('href', cv.toDataURL()); s.appendChild(im);
        s.appendChild(el('rect', { x, y, width: bok, height: bok, fill: 'none', stroke: LK.siatka || '#ccc', 'stroke-width': 1 }));
      });
    });
    return top + 3 * (bok + 8);
  }
  function ciagiSvg(s, d, top, W) {   // 15.12: małe wykresy ciągów (1 znak base-36 na krok), nad każdym klasa wskazana przez sieć, czerwona ramka = pomyłka
    const ko = 4, kom = (W - 8) / ko, bw = kom - 12, bh = 46, n = d.ciagi.length;
    d.ciagi.forEach(([zn, pr, pw], i) => {
      const x = 4 + (i % ko) * kom + 6, y = top + Math.floor(i / ko) * (bh + 30) + 13, ok = pr === pw;
      const pts = Array.from(zn).map((c, k) => (x + 2 + k / Math.max(1, zn.length - 1) * (bw - 4)).toFixed(1) + ',' + (y + bh - 3 - parseInt(c, 36) / 35 * (bh - 6)).toFixed(1)).join(' ');
      s.appendChild(el('rect', { x, y, width: bw, height: bh, fill: '#fff', stroke: ok ? (LK.siatka || '#ccc') : LK.czerwony, 'stroke-width': ok ? 1 : 2.4 }));
      s.appendChild(el('polyline', { points: pts, fill: 'none', stroke: LK.czarny, 'stroke-width': 1.2 }));
      s.appendChild(el('text', { x: x + bw / 2, y: y - 3, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700, fill: ok ? LK.czarny : LK.czerwony }, pr));
      if (!ok) s.appendChild(el('text', { x: x + bw / 2, y: y + bh + 11, 'text-anchor': 'middle', 'font-size': 9, fill: LK.szary }, _L('to ', 'true ') + pw));
    });
    return top + Math.ceil(n / ko) * (bh + 30) + 4;
  }
  function granica(d) {
    const box = document.createElement('div'); box.className = 'mp-wykres';
    if (d.maski) {
      const W = 380, s = el('svg', { width: '100%', role: 'img', 'aria-label': _L('maski testu: wejście, odpowiedź sieci, prawda', 'test masks: input, network answer, truth') });
      s.appendChild(el('text', { x: W / 2, y: 12, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: LK.czarny }, _L('co sieć zaznacza na obrazkach testu', 'what the network marks in the test images')));
      const H = maskiSvg(s, d, 20, W); s.setAttribute('viewBox', `0 0 ${W} ${H}`); box.appendChild(s);
    }
    if (d.ciagi) {
      const W = 380, s = el('svg', { width: '100%', role: 'img', 'aria-label': _L('ciągi testu z odpowiedzią sieci', 'test sequences with the network answer') });
      s.appendChild(el('text', { x: W / 2, y: 12, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: LK.czarny }, _L('co sieć mówi o ciągach testu', 'what the network says about the test sequences')));
      const H = ciagiSvg(s, d, 18, W); s.setAttribute('viewBox', `0 0 ${W} ${H}`); box.appendChild(s);
    }
    if (d.teksty) {   // 15.12 (Embedding): teksty testu z klasą wskazaną przez sieć
      const t = document.createElement('div'); t.className = 'mp-teksty';
      const h = document.createElement('div'); h.className = 'mp-teksty-tyt'; h.textContent = _L('co sieć mówi o tekstach testu', 'what the network says about the test texts'); t.appendChild(h);
      d.teksty.forEach(([zd, pr, pw, uw]) => {
        const w = document.createElement('div'); w.className = 'mp-tekst' + (pr === pw ? '' : ' mp-tekst-zle');
        const k = document.createElement('b'); k.textContent = pr; w.appendChild(k);
        const sl = zd.split(' ');
        if (Array.isArray(uw) && uw.length === sl.length) {   // 15.12 (MultiHeadAttention): słowa podświetlone wagą uwagi, którą dostają
          const r0 = 1 / sl.length, zakres = Math.max(0.5 - r0, 0.1);   // tło = uwaga PONAD równy podział (1 / liczba słów); równe wagi → bez tła
          sl.forEach((z, i) => { w.appendChild(document.createTextNode(' ')); const sp = document.createElement('span'); sp.className = 'mp-uwaga-slowo';
            sp.style.background = 'rgba(230, 160, 0, ' + (0.85 * Math.min(1, Math.max(0, (uw[i] - r0) / zakres))).toFixed(2) + ')'; sp.title = _L('uwaga ', 'attention ') + uw[i].toFixed(2); sp.textContent = z; w.appendChild(sp); });
        } else w.appendChild(document.createTextNode(' ' + zd));
        if (pr !== pw) { const p2 = document.createElement('span'); p2.className = 'mp-tekst-prawda'; p2.textContent = ' — ' + _L('to ', 'true ') + pw; w.appendChild(p2); }
        t.appendChild(w);
      });
      box.appendChild(t);
    }
    if (d.obrazki) {
      const W = 380, s = el('svg', { width: '100%', role: 'img', 'aria-label': _L('obrazki testu z odpowiedzią sieci', 'test images with the network answer') });
      s.appendChild(el('text', { x: W / 2, y: 12, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: LK.czarny }, _L('co sieć widzi na obrazkach testu', 'what the network sees in the test images')));
      const H = obrazkiSvg(s, d, 18, W); s.setAttribute('viewBox', `0 0 ${W} ${H}`); box.appendChild(s);
    }
    const bylo = d.bylo && d.bylo.mapa && d.mapa ? d.bylo : null;
    const W = 380, mw = bylo ? 165 : 250, gap = 22, top = 22;
    const H = d.mapa ? top + mw + 22 : 10;
    const s = el('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', role: 'img', 'aria-label': _L('granica decyzji modelu', 'model decision boundary') });
    if (d.mapa) {
      if (bylo) { mapaSvg(s, bylo, (W - 2 * mw - gap) / 2 + 4, top, mw, _L('było', 'before')); mapaSvg(s, d, (W - 2 * mw - gap) / 2 + mw + gap + 4, top, mw, _L('jest', 'now')); }
      else mapaSvg(s, d, (W - mw) / 2 + 4, top, mw, _L('granica decyzji', 'decision boundary'));
      box.appendChild(s);
    }
    // accuracy: trening / test, „było → jest”
    const t = document.createElement('div'); t.className = 'mp-acc';
    const wiersz = (nazwa, a, b) => {
      const zm = b == null || a == null ? 0 : Math.round((a - b) * 1000);
      const kl = zm > 0 ? 'mp-up' : zm < 0 ? 'mp-down' : '';
      return '<div class="mp-acc-w"><span class="mp-acc-n">' + (d.miara ? _L(d.miara, d.miara === 'IoU kreski' ? 'stroke IoU' : d.miara) : (d.wiele ? _L('wszystkie etykiety', 'all labels') : 'accuracy')) + ' — ' + nazwa + '</span><span class="mp-bar"><span style="width:' + Math.round((a || 0) * 100) + '%"></span>'
        + (b != null ? '<i style="left:' + Math.round(b * 100) + '%" title="' + _L('było', 'before') + '"></i>' : '') + '</span>'
        + '<span class="mp-acc-v">' + (b != null && zm ? '<s>' + f3(b) + '</s> → ' : '') + '<b class="' + kl + '">' + f3(a) + '</b>' + (b != null && !zm ? ' <small>(' + _L('bez zmian', 'no change') + ')</small>' : '') + '</span></div>';
    };
    const pb = d.bylo && d.bylo.acc;
    t.innerHTML = wiersz(_L('trening', 'training'), d.acc.trening, pb ? pb.trening : null) + (d.acc.test != null ? wiersz('test', d.acc.test, pb ? pb.test : null) : '');
    if (d.acc.test != null && d.acc.trening >= 0.95 && d.acc.trening - d.acc.test > 0.08) t.innerHTML += '<div class="mp-uwaga">' + _L('Trening dużo wyżej niż test (' + f3(d.acc.trening) + ' vs ' + f3(d.acc.test) + ') — model zapamiętał trening; liczy się wynik na teście.', 'Training much higher than test (' + f3(d.acc.trening) + ' vs ' + f3(d.acc.test) + ') — the model memorised the training set; the test score is what counts.') + '</div>';
    // co się zmieniło w ustawieniach modelu względem poprzedniego liczenia
    if (d.bylo && d.bylo.ust && d.ust) t.innerHTML += zmienione(d.bylo.ust, d.ust);
    box.appendChild(t);
    if (d.klasy && d.klasy.length && d.mapa) {
      const l = document.createElement('div'); l.className = 'mp-leg';
      l.innerHTML = d.klasy.map((k, i) => '<span><i style="background:' + kolor(i) + '"></i>' + (d.wiele ? '' : _L('klasa ', 'class ')) + esc(EN && k === 'żadna' ? 'none' : k) + '</span>').join('');
      box.appendChild(l);
    }
    return box;
  }
  if (window.CoJesli) window.CoJesli.RYSUNKI.granica = granica;

  // ---------- rysunek regresji: punkty + linia modelu (było — przerywana), R² i MAE trening / test ----------
  const fl = v => { if (v == null || !isFinite(v)) return '–'; const a = Math.abs(v); return a >= 1000 ? Math.round(v).toLocaleString(EN ? 'en-GB' : 'pl-PL') : a >= 100 ? v.toFixed(1) : a >= 1 ? v.toFixed(2) : v.toFixed(3); };
  function podzialka(lo, hi, n) {
    const k = Math.pow(10, Math.floor(Math.log10((hi - lo) / n || 1))), e = [1, 2, 5, 10].find(x => (hi - lo) / (x * k) <= n) * k;
    const dz = Math.max(0, -Math.floor(Math.log10(e) + 1e-9)), t = [];
    for (let v = Math.ceil(lo / e) * e; v <= hi + 1e-9; v += e) t.push([+v.toFixed(10), v.toFixed(dz)]); return t;   // [wartość, napis z tyloma miejscami po przecinku, ile ma krok]
  }
  function regresja(d) {
    const box = document.createElement('div'); box.className = 'mp-wykres';
    const bylo = d.bylo && d.bylo.linia && d.bylo.rodzaj === d.rodzaj ? d.bylo : null;
    const W = 380, H = 270, L = 46, R = 10, T = 12, B = 34, w = W - L - R, h = H - T - B;
    const xs = d.pkt.map(q => q[0]).concat(d.linia.map(q => q[0])), ys = d.pkt.map(q => q[1]).concat(d.linia.map(q => q[1])).concat(bylo ? bylo.linia.map(q => q[1]) : []);
    let x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    if (d.rodzaj === 'prawda') { x0 = y0 = Math.min(x0, y0); x1 = y1 = Math.max(x1, y1); }
    // linia, która ucieka daleko poza kropki (np. wielomian bez hamulca), nie może spłaszczyć kropek: oś y najwyżej o pół rozpiętości kropek dalej, linia ucięta
    let uciete = false;
    if (d.rodzaj !== 'prawda' && d.pkt.length) {
      const yp = d.pkt.map(q => q[1]), p0 = Math.min(...yp), p1 = Math.max(...yp), mg = (p1 - p0) * 0.5 || 1;
      if (y0 < p0 - mg) { y0 = p0 - mg; uciete = true; }
      if (y1 > p1 + mg) { y1 = p1 + mg; uciete = true; }
    }
    const dy = (y1 - y0) * 0.06 || 1; y0 -= dy; y1 += dy;
    const px = v => L + (v - x0) / ((x1 - x0) || 1) * w, py = v => T + (y1 - v) / ((y1 - y0) || 1) * h;
    const s = el('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', role: 'img', 'aria-label': _L('wykres regresji: punkty i odpowiedź modelu', 'regression chart: points and the model answer') });
    // poza danymi treningu (1 cecha): szary pas — tu drzewo / las nie przedłuża trendu
    if (d.zakres) [[x0, d.zakres[0]], [d.zakres[1], x1]].forEach(([a, b]) => { if (b > a) s.appendChild(el('rect', { x: px(a), y: T, width: px(b) - px(a), height: h, fill: LK.siatka, 'fill-opacity': 0.35 })); });
    podzialka(y0, y1, 5).forEach(([v, n]) => { s.appendChild(el('line', { x1: L, x2: L + w, y1: py(v), y2: py(v), stroke: LK.siatka, 'stroke-width': 0.6 })); s.appendChild(el('text', { x: L - 4, y: py(v) + 3, 'text-anchor': 'end', 'font-size': 9.5, fill: LK.szary }, n)); });
    podzialka(x0, x1, 6).forEach(([v, n]) => s.appendChild(el('text', { x: px(v), y: T + h + 12, 'text-anchor': 'middle', 'font-size': 9.5, fill: LK.szary }, n)));
    s.appendChild(el('rect', { x: L, y: T, width: w, height: h, fill: 'none', stroke: LK.siatka }));
    d.pkt.forEach(([a, b, zb]) => {
      if (zb === 0) s.appendChild(el('circle', { cx: px(a).toFixed(1), cy: py(b).toFixed(1), r: 2.2, fill: LK.niebieski, 'fill-opacity': 0.5 }));
      else s.appendChild(el('circle', { cx: px(a).toFixed(1), cy: py(b).toFixed(1), r: 3.2, fill: LK.pomaranczowy, 'fill-opacity': 0.85, stroke: LK.czarny, 'stroke-width': 0.8 }));
    });
    const cid = 'mp-clip-' + (++regresja.n), cp = el('clipPath', { id: cid }); cp.appendChild(el('rect', { x: L, y: T, width: w, height: h })); s.appendChild(cp);
    const sciezka = (lin, a) => s.appendChild(el('path', Object.assign({ d: lin.map((q, i) => (i ? 'L' : 'M') + px(Math.max(-1e6, Math.min(1e6, q[0]))).toFixed(1) + ',' + py(Math.max(y0 - (y1 - y0) * 5, Math.min(y1 + (y1 - y0) * 5, q[1]))).toFixed(1)).join(''), fill: 'none', 'clip-path': `url(#${cid})` }, a)));
    if (uciete) s.appendChild(el('text', { x: L + w - 4, y: T + 11, 'text-anchor': 'end', 'font-size': 9.5, fill: LK.czerwony }, _L('linia wychodzi poza wykres ↕', 'the line goes off the chart ↕')));
    if (d.rodzaj === 'prawda') sciezka(d.linia, { stroke: LK.czerwony, 'stroke-width': 1.6, 'stroke-dasharray': '5 3' });
    else {
      if (bylo) sciezka(bylo.linia, { stroke: LK.szary, 'stroke-width': 1.8, 'stroke-dasharray': '5 3' });
      sciezka(d.linia, { stroke: LK.czerwony, 'stroke-width': 2.2 });
    }
    s.appendChild(el('text', { x: L + w / 2, y: H - 6, 'text-anchor': 'middle', 'font-size': 10.5, fill: LK.szary }, d.osie[0] || ''));
    s.appendChild(el('text', { x: 11, y: T + h / 2, 'text-anchor': 'middle', 'font-size': 10.5, fill: LK.szary, transform: `rotate(-90 11 ${T + h / 2})` }, d.osie[1] || ''));
    box.appendChild(s);
    // R² (pasek: 1 = idealnie, 0 = jak zgadywanie średniej) i MAE (średni błąd w jednostkach y; mniej = lepiej), było → jest
    const t = document.createElement('div'); t.className = 'mp-acc';
    const pb = d.bylo && d.bylo.r2 ? d.bylo : null;
    const wiersz = (nazwa, a, b, mniej, pasek) => {
      const zm = b == null || a == null ? 0 : (Math.abs(a - b) < (pasek ? 0.0005 : Math.max(Math.abs(b) * 0.0005, 1e-9)) ? 0 : (a > b) !== mniej ? 1 : -1);
      const kl = zm > 0 ? 'mp-up' : zm < 0 ? 'mp-down' : '', f = pasek ? f3 : fl;
      const br = pasek ? '<span class="mp-bar"><span style="width:' + Math.round(Math.max(0, Math.min(1, a || 0)) * 100) + '%"></span>' + (b != null ? '<i style="left:' + Math.round(Math.max(0, Math.min(1, b)) * 100) + '%" title="' + _L('było', 'before') + '"></i>' : '') + '</span>' : '<span></span>';
      return '<div class="mp-acc-w"><span class="mp-acc-n">' + nazwa + '</span>' + br
        + '<span class="mp-acc-v">' + (b != null && zm ? '<s>' + f(b) + '</s> → ' : '') + '<b class="' + kl + '">' + f(a) + '</b>' + (b != null && !zm ? ' <small>(' + _L('bez zmian', 'no change') + ')</small>' : '') + '</span></div>';
    };
    t.innerHTML = wiersz(_L('R² — trening', 'R² — training'), d.r2.trening, pb ? pb.r2.trening : null, false, true) + (d.r2.test != null ? wiersz('R² — test', d.r2.test, pb ? pb.r2.test : null, false, true) : '')
      + wiersz(_L('MAE — trening', 'MAE — training'), d.mae.trening, pb ? pb.mae.trening : null, true) + (d.mae.test != null ? wiersz('MAE — test', d.mae.test, pb ? pb.mae.test : null, true) : '');
    if (d.r2.test != null && d.r2.trening >= 0.9 && d.r2.trening - d.r2.test > 0.15) t.innerHTML += '<div class="mp-uwaga">' + _L('Trening dużo lepszy niż test (R² ' + f3(d.r2.trening) + ' vs ' + f3(d.r2.test) + ') — model zapamiętał szum treningu; liczy się wynik na teście.', 'Training much better than test (R² ' + f3(d.r2.trening) + ' vs ' + f3(d.r2.test) + ') — the model memorised the training noise; the test score is what counts.') + '</div>';
    if (d.r2.test != null && d.r2.test < 0) t.innerHTML += '<div class="mp-uwaga">' + _L('R² na teście poniżej 0 — model przewiduje gorzej niż zwykła średnia y.', 'R² on the test set below 0 — the model predicts worse than the plain mean of y.') + '</div>';
    if (d.bylo && d.bylo.ust && d.ust) t.innerHTML += zmienione(d.bylo.ust, d.ust);
    box.appendChild(t);
    const l = document.createElement('div'); l.className = 'mp-leg';
    l.innerHTML = '<span><i style="background:' + LK.niebieski + ';opacity:.6"></i>' + _L('trening', 'training') + '</span><span><i style="background:' + LK.pomaranczowy + ';box-shadow:0 0 0 1px ' + LK.czarny + '"></i>test</span>'
      + (d.rodzaj === 'prawda' ? '<span><i class="mp-leg-l" style="border-color:' + LK.czerwony + ';border-top-style:dashed"></i>' + _L('idealnie (przewidziane = prawdziwe)', 'perfect (predicted = true)') + '</span>'
        : '<span><i class="mp-leg-l" style="border-color:' + LK.czerwony + '"></i>' + (bylo ? _L('jest', 'now') : 'model') + '</span>' + (bylo ? '<span><i class="mp-leg-l" style="border-color:' + LK.szary + ';border-top-style:dashed"></i>' + _L('było', 'before') + '</span>' : ''));
    box.appendChild(l);
    return box;
  }
  if (window.CoJesli) window.CoJesli.RYSUNKI.regresja = regresja;

  // ---------- rysunek klasteryzacji: kropki w kolorach grup, ✕ szum (−1), ✚ środki, tło (model z predict); było → jest obok siebie ----------
  function klastrySvg(g, d, x, y, w, tyt) {
    const xs = d.pkt.map(q => q[0]).concat(d.srodki ? d.srodki.map(q => q[0]) : []), ys = d.pkt.map(q => q[1]).concat(d.srodki ? d.srodki.map(q => q[1]) : []);
    let x0, x1, y0, y1;
    if (d.mapa) { [x0, x1] = d.mapa.x; [y0, y1] = d.mapa.y; }
    else { x0 = Math.min(...xs); x1 = Math.max(...xs); y0 = Math.min(...ys); y1 = Math.max(...ys); const dx = (x1 - x0) * 0.06 || 1, dy = (y1 - y0) * 0.06 || 1; x0 -= dx; x1 += dx; y0 -= dy; y1 += dy; }
    g.appendChild(el('text', { x: x + w / 2, y: y - 6, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: LK.czarny }, tyt));
    if (d.mapa) {
      const m = d.mapa, n = m.n, cv = document.createElement('canvas'); cv.width = n; cv.height = n;
      const cx = cv.getContext('2d');
      for (let r = 0; r < n; r++) for (let q = 0; q < n; q++) { const k = m.k[r * n + q]; cx.fillStyle = k < 0 ? 'rgba(0,0,0,0)' : rgba(kolor(k), 0.16); cx.fillRect(q, r, 1, 1); }
      const im = el('image', { x, y, width: w, height: w, preserveAspectRatio: 'none', style: 'image-rendering: pixelated' });
      im.setAttribute('href', cv.toDataURL()); g.appendChild(im);
    }
    g.appendChild(el('rect', { x, y, width: w, height: w, fill: 'none', stroke: LK.siatka || '#ccc' }));
    const px = v => x + (v - x0) / ((x1 - x0) || 1) * w, py = v => y + (y1 - v) / ((y1 - y0) || 1) * w;
    const mn = w < 200;
    d.pkt.forEach(([a, b, k]) => {
      const X = px(a), Y = py(b);
      if (k < 0) { const s = mn ? 2.2 : 2.8; g.appendChild(el('path', { d: `M${X - s},${Y - s}L${X + s},${Y + s}M${X - s},${Y + s}L${X + s},${Y - s}`, stroke: LK.szary, 'stroke-width': 1.3 })); }
      else g.appendChild(el('circle', { cx: X.toFixed(1), cy: Y.toFixed(1), r: mn ? 2 : 2.6, fill: kolor(k), 'fill-opacity': 0.8 }));
    });
    (d.srodki || []).forEach(([a, b]) => {
      const X = px(a), Y = py(b), s = mn ? 5 : 6.5, dr = `M${X - s},${Y}L${X + s},${Y}M${X},${Y - s}L${X},${Y + s}`;
      g.appendChild(el('path', { d: dr, stroke: '#fff', 'stroke-width': 4.5 })); g.appendChild(el('path', { d: dr, stroke: LK.czarny, 'stroke-width': 2 }));
    });
    g.appendChild(el('text', { x: x + w / 2, y: y + w + 13, 'text-anchor': 'middle', 'font-size': 10, fill: LK.szary }, d.osie[0] || ''));
    g.appendChild(el('text', { x: x - 5, y: y + w / 2, 'text-anchor': 'middle', 'font-size': 10, fill: LK.szary, transform: `rotate(-90 ${x - 5} ${y + w / 2})` }, d.osie[1] || ''));
  }
  function klastry(d) {
    const box = document.createElement('div'); box.className = 'mp-wykres';
    const bylo = d.bylo && d.bylo.rodzaj === 'klastry' ? d.bylo : null;
    const W = 380, mw = bylo ? 165 : 250, gap = 22, top = 22, H = top + mw + 22;
    const s = el('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', role: 'img', 'aria-label': _L('grupy znalezione przez model', 'groups found by the model') });
    if (bylo) { klastrySvg(s, bylo, (W - 2 * mw - gap) / 2 + 4, top, mw, _L('było', 'before')); klastrySvg(s, d, (W - 2 * mw - gap) / 2 + mw + gap + 4, top, mw, _L('jest', 'now')); }
    else klastrySvg(s, d, (W - mw) / 2 + 4, top, mw, _L('grupy', 'groups'));
    box.appendChild(s);
    const t = document.createElement('div'); t.className = 'mp-acc';
    const pb = bylo;
    // kier: 1 = więcej lepiej (zielone), 0 = bez oceny (sama zmiana)
    const wiersz = (nazwa, a, b, kier, pasek, f) => {
      const zm = b == null || a == null ? 0 : (Math.abs(a - b) < (pasek ? 0.0005 : Math.max(Math.abs(b) * 0.0005, 1e-9)) ? 0 : (a > b ? 1 : -1));
      const kl = kier && zm ? (zm > 0 ? 'mp-up' : 'mp-down') : '';
      const br = pasek ? '<span class="mp-bar"><span style="width:' + Math.round(Math.max(0, Math.min(1, a || 0)) * 100) + '%"></span>' + (b != null ? '<i style="left:' + Math.round(Math.max(0, Math.min(1, b)) * 100) + '%" title="' + _L('było', 'before') + '"></i>' : '') + '</span>' : '<span></span>';
      return '<div class="mp-acc-w"><span class="mp-acc-n">' + nazwa + '</span>' + br
        + '<span class="mp-acc-v">' + (b != null && zm ? '<s>' + f(b) + '</s> → ' : '') + '<b class="' + kl + '">' + f(a) + '</b>' + (b != null && !zm ? ' <small>(' + _L('bez zmian', 'no change') + ')</small>' : '') + '</span></div>';
    };
    const cal = v => (v == null ? '–' : String(v));
    let h = wiersz(_L('grup', 'groups'), d.grup, pb ? pb.grup : null, 0, false, cal);
    if (d.szum || (pb && pb.szum)) h += wiersz(_L('szum (−1)', 'noise (−1)'), d.szum, pb ? pb.szum : null, 0, false, v => cal(v) + (v != null ? _L(' z ', ' of ') + d.n : ''));
    h += d.sil != null ? wiersz('silhouette (−1…1)', d.sil, pb ? pb.sil : null, 1, true, f3) : '<div class="mp-acc-w"><span class="mp-acc-n">silhouette</span><span></span><span class="mp-acc-v">– <small>(' + _L('min. 2 grupy', 'min. 2 groups') + ')</small></span></div>';
    if (d.ari != null) h += wiersz(_L('zgodność z prawdą (ARI)', 'agreement with truth (ARI)'), d.ari, pb ? pb.ari : null, 1, true, f3);
    if (d.inercja != null) h += wiersz('inertia <small>(' + _L('mniej = ciaśniej', 'less = tighter') + ')</small>', d.inercja, pb && pb.inercja != null ? pb.inercja : null, 0, false, fl);
    t.innerHTML = h;
    if (d.sil != null && d.ari != null && d.sil >= 0.5 && d.ari < 0.6) t.innerHTML += '<div class="mp-uwaga">' + _L('silhouette wysokie (' + f3(d.sil) + '), a zgodność z prawdą niska (' + f3(d.ari) + ') — silhouette ocenia tylko, czy grupy są zwarte i oddalone, nie czy mają sens. Sprawdź skalę cech.', 'silhouette high (' + f3(d.sil) + '), but agreement with truth low (' + f3(d.ari) + ') — silhouette only checks whether groups are compact and far apart, not whether they make sense. Check the feature scale.') + '</div>';
    if (d.grup <= 1) t.innerHTML += '<div class="mp-uwaga">' + _L('Model znalazł ' + (d.grup ? 'tylko jedną grupę' : 'same punkty szumu') + ' — wszystko wylądowało w jednym worku.', 'The model found ' + (d.grup ? 'only one group' : 'only noise points') + ' — everything landed in one bag.') + '</div>';
    if (d.szum > d.n / 2) t.innerHTML += '<div class="mp-uwaga">' + _L('Ponad połowa punktów to szum (' + d.szum + ' z ' + d.n + ').', 'More than half of the points are noise (' + d.szum + ' of ' + d.n + ').') + '</div>';
    if (bylo && bylo.ust && d.ust) t.innerHTML += zmienione(bylo.ust, d.ust);
    box.appendChild(t);
    const l = document.createElement('div'); l.className = 'mp-leg';
    l.innerHTML = (d.ile || []).slice(0, 10).map((c, i) => '<span><i style="background:' + kolor(i) + '"></i>' + _L('grupa ', 'group ') + (d.nr ? d.nr[i] : i) + ' (' + c + ')</span>').join('') + ((d.ile || []).length > 10 ? '<span>… ' + _L('i ' + (d.ile.length - 10) + ' więcej', 'and ' + (d.ile.length - 10) + ' more') + '</span>' : '')
      + (d.szum ? '<span><b style="color:' + LK.szary + '">✕</b> ' + _L('szum', 'noise') + ' (' + d.szum + ')</span>' : '') + (d.srodki ? '<span><b>✚</b> ' + _L('środek grupy', 'group centre') + '</span>' : '');
    box.appendChild(l);
    return box;
  }
  if (window.CoJesli) window.CoJesli.RYSUNKI.klastry = klastry;

  // ---------- błędy po polsku ----------
  // 12.12 (pkt 11b-2): k = r.podp z harnessu (js/co-jesli.js, tylko ▶ Uruchom pod kodem): linia, literówka z „Did you mean”
  // (NameError / AttributeError), klucz (KeyError → najbliższa kolumna), param (najbliższy parametr modelu), wart (najbliższy napis).
  // Bez k (panel z pokrętłami) — jak dotąd.
  function poPolsku(b, k) {
    if (!b || !k) return poPolskuOgolny(b);
    const lin = k.linia ? _L(' (linijka ', ' (line ') + k.linia + ')' : '';
    let m;
    if ((m = b.match(/^NameError: name '(\w+)' is not defined\. Did you mean: '(\w+)'\?/)))
      return _L('Literówka? Miało być ' + m[2] + ' zamiast ' + m[1] + lin + '.', 'Typo? It should be ' + m[2] + ' instead of ' + m[1] + lin + '.');
    if ((m = b.match(/^NameError: name '(\w+)' is not defined\. Did you forget to import '(\w+)'/)))
      return _L('Brakuje importu: dopisz na górze import ' + m[2] + lin + '.', 'Missing import: add import ' + m[2] + ' at the top' + lin + '.');
    // atrybut z „_” bez parametru (oob_score_ → oob_score) to nie literówka — zostaje rada „powstaje po fit / przy parametrze”
    if ((m = b.match(/^AttributeError: .*? has no attribute '(\w+)'\. Did you mean: '(\w+)'\?/)) && /_$/.test(m[1]) === /_$/.test(m[2]))
      return _L('Literówka? Miało być ' + m[2] + ' zamiast ' + m[1] + lin + '.', 'Typo? It should be ' + m[2] + ' instead of ' + m[1] + lin + '.');
    if (/^KeyError: "Key '[^']+' not present/.test(b)) return poPolskuOgolny(b) + lin;   // 15.12: gensim OOV — nie kolumna
    if (k.klucz && /^KeyError/.test(b)) {
      const dlaczego = EN ? ({ poczatek: 'the full name is longer', spacje: 'the only difference is spaces (a double space or a space at the start / end)', litery: 'the only difference is upper / lower case', 'spacje i litery': 'the difference is spaces and upper / lower case' }[k.klucz.r] || 'probably a typo')
        : ({ poczatek: 'pełna nazwa jest dłuższa', spacje: 'różnica tylko w spacjach (podwójna spacja albo spacja na początku / końcu)', litery: 'różnica tylko w wielkości liter', 'spacje i litery': 'różnica w spacjach i wielkości liter' }[k.klucz.r] || 'prawdopodobnie literówka');
      return _L('Nie ma kolumny / klucza "' + k.klucz.szukany + '"' + lin + '. Najbliższa nazwa: "' + k.klucz.n + '" — ' + dlaczego + '.', 'There is no column / key "' + k.klucz.szukany + '"' + lin + '. Closest name: "' + k.klucz.n + '" — ' + dlaczego + '.');
    }
    if (k.param && (m = b.match(/^TypeError: (\w+)(?:\.__init__)?\(\) got an unexpected keyword argument '(\w+)'/)))
      return _L('Literówka? ' + m[1] + ' nie ma parametru ' + m[2] + ' — miało być ' + k.param + lin + '.', 'Typo? ' + m[1] + ' has no parameter ' + m[2] + ' — it should be ' + k.param + lin + '.');
    let t = poPolskuOgolny(b);
    if (k.wart && t) t += _L(' Najbliższy napis: "' + k.wart + '" — literówka?', ' Closest string: "' + k.wart + '" — a typo?');
    if (!k.linia || /^(SyntaxError|IndentationError|BrakWPrzegladarce)/.test(b)) return t;
    return _L('Linijka ' + k.linia + '. ' + (t || 'Tu Python zatrzymał się z błędem — komunikat niżej.'), 'Line ' + k.linia + '. ' + (t || 'Python stopped here with an error — the message is below.'));
  }
  function poPolskuOgolny(b) {
    if (!b) return '';
    let m;
    if ((m = b.match(/^BrakWPrzegladarce: ([\s\S]*)/))) return m[1];   // 29.11: XGBoost / LightGBM / CatBoost — kod spoza pokręteł (js/co-jesli.js)
    if ((m = b.match(/^ValueError: Invalid classes inferred from unique values of `y`\.\s+Expected: (\[[^\]]*\]), got (\[[^\]]*\])/)))
      return _L('XGBoost przyjmuje tylko klasy z numerami 0, 1, 2… ' + m[1] + ', a w y jest ' + m[2] + ' — najpierw y = LabelEncoder().fit_transform(y) (LightGBM i CatBoost przyjmują też napisy).', 'XGBoost accepts only classes numbered 0, 1, 2… ' + m[1] + ', but y contains ' + m[2] + ' — first y = LabelEncoder().fit_transform(y) (LightGBM and CatBoost also accept strings).');
    const zakres = t => EN ? t : t.replace(/an int in the range \[([^,]+), inf\)/g, 'liczbą całkowitą od $1 w górę').replace(/an int in the range \[([^,]+), ([^\]]+)\]/g, 'liczbą całkowitą od $1 do $2')
      .replace(/a float in the range \(([^,]+), inf\)/g, 'liczbą większą od $1').replace(/a float in the range \[([^,]+), inf\)/g, 'liczbą od $1 w górę')
      .replace(/a float in the range [\[(]([^,]+), ([^\])]+)[\])]/g, 'ułamkiem między $1 a $2').replace(/a str among \{([^}]*)\}/g, 'jednym z napisów: $1').replace(/an instance of '(\w+)'/g, 'typu $1')
      .replace(/an int/g, 'liczbą całkowitą').replace(/a float/g, 'liczbą').replace(/\bor\b/g, 'albo').replace(/, albo /g, ' albo ');
    if ((m = b.match(/^InvalidParameterError: The '(\w+)' parameter of (\w+) must be (.*)\. Got (.*) instead\.?$/s)))
      return _L('Parametr ' + m[1] + ' w ' + m[2] + ' musi być ' + zakres(m[3]) + '. Wpisane: ' + m[4] + '.', 'The parameter ' + m[1] + ' in ' + m[2] + ' must be ' + zakres(m[3]) + '. Given: ' + m[4] + '.');
    if ((m = b.match(/^TypeError: (\w+)\.__init__\(\) got an unexpected keyword argument '(\w+)'/)) || (m = b.match(/^TypeError: (\w+)\(\) got an unexpected keyword argument '(\w+)'/)))
      return _L(m[1] + ' nie ma parametru ' + m[2] + ' — literówka? Pełna lista w tabeli pod kodem.', m[1] + ' has no parameter ' + m[2] + ' — a typo? The full list is in the table under the code.');
    if ((m = b.match(/^TypeError: [\w.]*?(fit|predict|score|predict_proba|transform)\(\) got an unexpected keyword argument '(\w+)'/)))
      return _L('Parametr ' + m[2] + ' trafił do ' + m[1] + '(…), a ' + m[1] + ' przyjmuje tylko dane (X, y). Wpisz ' + m[2] + '=… w nawias modelu, np. Model(' + m[2] + '=…).fit(X, y).', 'The parameter ' + m[2] + ' went into ' + m[1] + '(…), but ' + m[1] + ' takes only data (X, y). Put ' + m[2] + '=… in the model brackets, e.g. Model(' + m[2] + '=…).fit(X, y).');
    if ((m = b.match(/^TypeError: ([\w.]+)\(\) got an unexpected keyword argument '(\w+)'/)))
      return _L(m[1].replace(/\.__init__$/, '') + ' nie ma parametru ' + m[2] + ' — literówka albo parametr z innego modelu? Pełna lista w tabeli pod kodem.', m[1].replace(/\.__init__$/, '') + ' has no parameter ' + m[2] + ' — a typo or a parameter of another model? The full list is in the table under the code.');
    if ((m = b.match(/^TypeError: ([\w.]+)\(\) takes (\d+) positional arguments? but (\d+) (?:were|was) given/)))
      return _L(m[1].replace(/\.__init__$/, '') + ': za dużo wartości bez nazwy. Parametry modelu wpisuj z nazwą, np. n_estimators=100 zamiast samego 100.', m[1].replace(/\.__init__$/, '') + ': too many values without a name. Write model parameters with their name, e.g. n_estimators=100 instead of just 100.');
    if ((m = b.match(/^TypeError: ([\w.]+)\(\) got multiple values for (?:keyword )?argument '(\w+)'/)))
      return _L('Parametr ' + m[2] + ' wpisany dwa razy w ' + m[1].replace(/\.__init__$/, '') + '(…) — zostaw jeden (➕ / ➖ w tabeli pilnuje tego sam).', 'The parameter ' + m[2] + ' is given twice in ' + m[1].replace(/\.__init__$/, '') + '(…) — keep one (➕ / ➖ in the table takes care of that).');
    if ((m = b.match(/^TypeError: ([\w.]+)\(\) missing (\d+) required positional arguments?: (.*)/)))
      return _L(m[1] + '(…) czegoś brakuje: ' + m[3].replace(/ and /g, ' i ') + ' — zwykle dane, np. fit(X_train, y_train).', m[1] + '(…) is missing something: ' + m[3] + ' — usually data, e.g. fit(X_train, y_train).');
    if ((m = b.match(/^SyntaxError: keyword argument repeated: (\w+)/))) return _L('Parametr ' + m[1] + ' wpisany dwa razy w tym samym nawiasie — zostaw jeden.', 'The parameter ' + m[1] + ' is given twice in the same brackets — keep one.');
    if ((m = b.match(/^ValueError: Found input variables with inconsistent numbers of samples: (.*)/))) return _L('X i y mają różną liczbę wierszy (' + m[1] + ') — pewnie X_train z y_test albo odwrotnie.', 'X and y have a different number of rows (' + m[1] + ') — probably X_train with y_test or the other way round.');
    if ((m = b.match(/^ValueError: Expected 2D array, got 1D array/))) return _L('Model chce tabeli (2D), a dostał jedną listę liczb — dla jednej cechy: X.reshape(-1, 1) albo [[wartość]].', 'The model wants a table (2D) but got one list of numbers — for one feature: X.reshape(-1, 1) or [[value]].');
    if ((m = b.match(/^ValueError: X has (\d+) features, but (\w+) is expecting (\d+) features/))) return _L('Model uczył się na ' + m[3] + ' kolumnach, a dostał ' + m[1] + ' — do predict / score podawaj te same kolumny co do fit.', 'The model learned on ' + m[3] + ' columns but got ' + m[1] + ' — give predict / score the same columns as fit.');
    if ((m = b.match(/^AttributeError: '(\w+)' object has no attribute '(\w+)'/)))
      return _L(m[1] + ' nie ma atrybutu ' + m[2] + (/_$/.test(m[2]) ? ' — atrybuty z „_” na końcu powstają dopiero po fit, a niektóre tylko przy konkretnym parametrze (np. oob_score_ gdy oob_score=True).' : ' — literówka?'), m[1] + ' has no attribute ' + m[2] + (/_$/.test(m[2]) ? ' — attributes ending in "_" appear only after fit, and some only with a specific parameter (e.g. oob_score_ when oob_score=True).' : ' — a typo?'));
    if ((m = b.match(/^NameError: name '(\w+)' is not defined/))) return _L('Nie ma zmiennej ani funkcji ' + m[1] + ' — literówka albo brak importu / linijki, która ją tworzy.', 'There is no variable or function ' + m[1] + ' — a typo, or a missing import / line that creates it.');
    if (/^NotFittedError/.test(b)) return _L('Model nie jest jeszcze nauczony — najpierw model.fit(X_train, y_train).', 'The model is not trained yet — first model.fit(X_train, y_train).');
    if ((m = b.match(/^(SyntaxError|IndentationError): (.*)/))) return _L('Błąd w zapisie kodu (' + (m[1] === 'IndentationError' ? 'wcięcia' : 'składnia') + ') — sprawdź przecinki, nawiasy i cudzysłowy przy ostatniej zmianie.', 'A mistake in how the code is written (' + (m[1] === 'IndentationError' ? 'indentation' : 'syntax') + ') — check commas, brackets and quotes near your last change.');
    if ((m = b.match(/^ValueError: Negative values in data passed to (\w+)/))) return _L(m[1] + ' przyjmuje tylko liczby ≥ 0 (ile razy padło słowo), a w X są minusy — nie skaluj i nie odejmuj średniej; do danych z minusami GaussianNB.', m[1] + ' accepts only numbers ≥ 0 (how many times a word appeared), but X has negative values — do not scale or subtract the mean; for data with negatives use GaussianNB.');
    if ((m = b.match(/^ValueError: y must have at least two dimensions/))) return _L('MultiOutputClassifier / ClassifierChain potrzebuje tabeli Y z co najmniej 2 kolumnami etykiet, a dostał jedną kolumnę — przy jednej etykiecie wystarczy sam model, bez opakowania.', 'MultiOutputClassifier / ClassifierChain needs a table Y with at least 2 label columns but got one column — for a single label the model alone is enough, without the wrapper.');
    if ((m = b.match(/^ValueError: y should be a 1d array/))) return _L('Ten model przewiduje jedną kolumnę y, a dostał tabelę z kilkoma etykietami — opakuj go w MultiOutputClassifier (albo ClassifierChain / OneVsRestClassifier).', 'This model predicts one column y but got a table with several labels — wrap it in MultiOutputClassifier (or ClassifierChain / OneVsRestClassifier).');
    if ((m = b.match(/^ValueError: Input X contains NaN/))) return _L('W danych X są puste wartości (NaN) — ten model ich nie przyjmuje; najpierw uzupełnij albo usuń braki.', 'X contains empty values (NaN) — this model does not accept them; fill in or drop the missing values first.');
    // 29.11 (Keras, partia 3): kształty obrazów
    if ((m = b.match(/^ValueError: Input 0 .*? of layer '(\w+?)(?:_\d+)?' is incompatible with the layer: expected min_ndim=4, found ndim=3\. Full shape received: \(None, ([^)]*)\)/)))
      return _L('Warstwa obrazowa (' + m[1] + ') chce danych 4D: (porcja, wysokość, szerokość, kanały), a dostała (ciągi, ' + m[2] + ') — brakuje osi kanału: Reshape((8, 8, 1)) albo X.reshape(-1, 8, 8, 1).', 'The image layer (' + m[1] + ') wants 4D data: (batch, height, width, channels), but got (sequences, ' + m[2] + ') — the channel axis is missing: Reshape((8, 8, 1)) or X.reshape(-1, 8, 8, 1).');
    if ((m = b.match(/^ValueError: Arguments `target` and `output` must have the same shape\. Received: target\.shape=\(None, ([^)]*)\), output\.shape=\(None, ([^)]*)\)/)))
      return _L('Sieć oddaje obraz (' + m[2] + '), a odpowiedź y ma (' + m[1] + ') — rozmiary muszą być równe. Zwykle winny padding="valid" w Conv2DTranspose (z padding="same" wynik jest dokładnie strides razy większy) albo inna liczba zmniejszeń i powiększeń.', 'The network returns an image (' + m[2] + '), but the answer y has (' + m[1] + ') — the sizes must be equal. Usually padding="valid" in Conv2DTranspose is to blame (with padding="same" the result is exactly strides times bigger), or a different number of downsamplings and upsamplings.');
    // 15.12 (nowe treści): warstwy rekurencyjne (LSTM / GRU / SimpleRNN)
    if ((m = b.match(/^ValueError: Input 0 .*? of layer '(\w+?)(?:_\d+)?' is incompatible with the layer: expected ndim=3, found ndim=2\. Full shape received: \(None, ([^)]*)\)/)))
      return _L('Warstwa rekurencyjna (' + m[1] + ') chce danych 3D: (ciągi, kroki, cechy), a dostała (ciągi, ' + m[2] + ') — brakuje osi cech: X[:, :, None] (jedna cecha na krok); tekst najpierw przez Embedding.', 'The recurrent layer (' + m[1] + ') wants 3D data: (sequences, steps, features), but got (sequences, ' + m[2] + ') — the feature axis is missing: X[:, :, None] (one feature per step); text goes through Embedding first.');
    if ((m = b.match(/^ValueError: Input 0 .*? of layer '(conv1d|max_pooling1d|average_pooling1d)(?:_\d+)?' is incompatible with the layer: expected min_ndim=3, found ndim=2\. Full shape received: \(None, ([^)]*)\)/)))
      return _L('Warstwa ' + m[1] + ' chce danych 3D: (ciągi, kroki, cechy), a dostała (ciągi, ' + m[2] + ') — brakuje osi cech: X[:, :, None] (jedna cecha na krok).', 'The ' + m[1] + ' layer wants 3D data: (sequences, steps, features), but got (sequences, ' + m[2] + ') — the feature axis is missing: X[:, :, None] (one feature per step).');
    if ((m = b.match(/^ValueError: Arguments `target` and `output` must have the same rank \(ndim\)\. Received: target\.shape=\(None,\), output\.shape=\(None, (\d+), (\d+)\)/)))
      return _L('Sieć oddaje wynik dla KAŻDEGO z ' + m[1] + ' kroków (None, ' + m[1] + ', ' + m[2] + '), a y ma jedną odpowiedź na ciąg — return_sequences=True tylko wtedy, gdy dalej stoi następna warstwa rekurencyjna; przed Dense zostaw False.', 'The network returns a result for EACH of the ' + m[1] + ' steps (None, ' + m[1] + ', ' + m[2] + '), but y has one answer per sequence — return_sequences=True only when another recurrent layer comes next; before Dense keep False.');
    if (/could not be deserialized properly[\s\S]*Unrecognized keyword arguments passed to (\w+): \{'go_backwards'/.test(b))
      return _L('Bidirectional przyjmuje tylko warstwę rekurencyjną (LSTM, GRU, SimpleRNN) — ' + b.match(/passed to (\w+):/)[1] + ' nie czyta ciągu krok po kroku, więc nie da się jej puścić „od końca”.', 'Bidirectional accepts only a recurrent layer (LSTM, GRU, SimpleRNN) — ' + b.match(/passed to (\w+):/)[1] + ' does not read a sequence step by step, so it cannot run "backwards".');
    if ((m = b.match(/indices\[[\d,]+\] = (\d+) is not in \[0, (\d+)\)/)))   // 15.12: Embedding — numer słowa poza tabelą
      return _L('Numer ' + m[1] + ' nie mieści się w tabeli Embedding (wiersze 0–' + (m[2] - 1) + ') — input_dim musi być większe niż największy numer słowa: zwykle len(slownik) + 1 (0 = dopełnienie).', 'Number ' + m[1] + ' does not fit in the Embedding table (rows 0–' + (m[2] - 1) + ') — input_dim must be greater than the largest word number: usually len(vocab) + 1 (0 = padding).');
    if (/cannot import name 'triu' from 'scipy\.linalg'/.test(b))   // 16.12: stary gensim (< 4.3.3) z nowym SciPy (>= 1.13)
      return _L('To nie błąd kodu, tylko stary gensim na Twoim komputerze: wersje przed 4.3.3 nie działają z SciPy 1.13 i nowszym (SciPy usunął funkcję triu). Pomaga pip install --upgrade gensim — ale gensim 4.4 ma gotowe paczki tylko do Pythona 3.13; przy Pythonie 3.14 uruchom kod w Pythonie 3.13 albo bez instalowania w Google Colab (przycisk niżej).', 'This is not a code error, but an old gensim on your computer: versions before 4.3.3 do not work with SciPy 1.13 and newer (SciPy removed the triu function). pip install --upgrade gensim helps — but gensim 4.4 has ready packages only up to Python 3.13; with Python 3.14 run the code in Python 3.13 or, without installing anything, in Google Colab (button below).');
    if (/requires `accelerate>=[\d.]+`|pip install transformers\[torch\]/.test(b))   // 16.12: Trainer bez biblioteki accelerate
      return _L('Trainer potrzebuje dodatkowej biblioteki accelerate, której nie masz na komputerze — kod jest dobry. Doinstaluj: pip install --upgrade accelerate (albo przycisk „⬇ Zainstaluj” zestawu gensim + Transformers + datasets) i uruchom ponownie. Bez instalowania: Google Colab (przycisk niżej).', 'Trainer needs the extra accelerate library, which is not on your computer — the code is fine. Install it: pip install --upgrade accelerate (or the "⬇ Install" button of the gensim + Transformers + datasets set) and run again. Without installing: Google Colab (button below).');
    if ((m = b.match(/^KeyError: "Key '([^']+)' not present/)))   // 15.12: gensim — słowo spoza słownika (OOV)
      return _L('Słowa „' + m[1] + '” nie ma w słowniku modelu: nie wystąpiło w zdaniach do nauki (albo rzadziej niż min_count). Sprawdzisz to przed pytaniem: "' + m[1] + '" in model.wv.', 'The word "' + m[1] + '" is not in the model vocabulary: it did not appear in the training sentences (or less often than min_count). Check first: "' + m[1] + '" in model.wv.');
    if (/Found no NVIDIA driver|Torch not compiled with CUDA enabled|No CUDA GPUs are available/.test(b))   // 15.12: torch.device("cuda") bez karty GPU
      return _L('Na tym komputerze nie ma karty GPU z CUDA (albo PyTorch jest w wersji tylko na CPU), więc "cuda" nie działa. Pisz torch.device("cuda" if torch.cuda.is_available() else "cpu") — ten sam kod ruszy z GPU i bez.', 'This computer has no GPU with CUDA (or PyTorch is the CPU-only version), so "cuda" does not work. Write torch.device("cuda" if torch.cuda.is_available() else "cpu") — the same code runs with and without a GPU.');
    if ((m = b.match(/Matrix size-incompatible: In\[0\]: \[([\d,]+)\], In\[1\]: \[([\d,]+)\]/)))   // 15.12: tf.matmul — złe osie (uwaga krok po kroku)
      return _L('tf.matmul mnoży (…, n, k) przez (…, k, m): ostatnia oś pierwszej macierzy [' + m[1] + '] musi równać się przedostatniej osi drugiej [' + m[2] + ']. Przy pytaniu i słowach (q · hᵀ) dodaj transpose_b=True.', 'tf.matmul multiplies (…, n, k) by (…, k, m): the last axis of the first matrix [' + m[1] + '] must equal the second-to-last axis of the second [' + m[2] + ']. For a query and words (q · hᵀ) add transpose_b=True.');
    // 29.11 (Keras, partia 4): MixUp / CutMix z numerami klas zamiast one-hot
    if (/^ValueError: Arguments `target` and `output` must have the same rank \(ndim\)\. Received: target\.shape=\(None,\), output\.shape=\(None, \d+\)/.test(b) ||
        /logits and labels must be broadcastable/.test(b))
      return _L('Strata categorical_crossentropy chce etykiet one-hot (10 liczb na obrazek), a dostała numery klas — zamień: keras.utils.to_categorical(y_train, 10); MixUp i CutMix mieszają etykiety, więc też potrzebują one-hot.', 'The categorical_crossentropy loss wants one-hot labels (10 numbers per image) but got class numbers — convert: keras.utils.to_categorical(y_train, 10); MixUp and CutMix mix the labels, so they need one-hot too.');
    // 03.12 (PyTorch): typowe błędy pętli uczenia
    if (/^RuntimeError: all elements of input should be between 0 and 1/.test(b))
      return _L('nn.BCELoss chce szans 0–1, a sieć oddaje dowolne liczby (logity) — dodaj nn.Sigmoid() na końcu sieci albo (lepiej) użyj nn.BCEWithLogitsLoss(), która robi sigmoid sama.', 'nn.BCELoss wants probabilities 0–1, but the network returns any numbers (logits) — add nn.Sigmoid() at the end of the network or (better) use nn.BCEWithLogitsLoss(), which applies the sigmoid itself.');
    if ((m = b.match(/^RuntimeError: (?:\w+: )?mat1 and mat2 shapes cannot be multiplied \((\d+)x(\d+) and (\d+)x(\d+)\)/)))
      return _L('Warstwy nie pasują do siebie: do nn.Linear wchodzi ' + m[2] + ' liczb na wiersz, a ona czeka na ' + m[3] + ' — in_features każdej nn.Linear = out_features poprzedniej (albo liczba kolumn X).', 'The layers do not fit together: ' + m[2] + ' numbers per row go into nn.Linear, but it expects ' + m[3] + ' — in_features of each nn.Linear = out_features of the previous one (or the number of columns of X).');
    if ((m = b.match(/^ValueError: Using a target size \(torch\.Size\(\[([^\]]*)\]\)\) that is different to the input size \(torch\.Size\(\[([^\]]*)\]\)\)/)))
      return _L('Sieć oddaje kształt (' + m[2] + '), a y ma (' + m[1] + ') — przy jednym wyjściu zrób y.reshape(-1, 1) (albo wynik sieci .squeeze(1)).', 'The network returns the shape (' + m[2] + '), but y has (' + m[1] + ') — with one output do y.reshape(-1, 1) (or the network output .squeeze(1)).');
    if (/^ValueError: Expected more than 1 value per channel when training/.test(b))
      return _L('BatchNorm w trybie uczenia liczy średnią z porcji, a dostał porcję z JEDNYM wierszem — większy batch_size (albo drop_last=True w DataLoader), a przed przewidywaniem model.eval().', 'BatchNorm in training mode computes the mean of the batch, but got a batch with ONE row — a bigger batch_size (or drop_last=True in DataLoader), and model.eval() before predicting.');
    // 04.12 (PyTorch, partia 3): obrazy
    if ((m = b.match(/^RuntimeError: Given groups=1, weight of size \[(\d+), (\d+), [^\]]*\], expected input\[([^\]]*)\] to have (\d+) channels, but got (\d+) channels/)))
      return _L('nn.Conv2d czeka na ' + m[4] + ' kanał(y), a dostała ' + m[5] + ' (wejście [' + m[3] + ']). W PyTorch kanały stoją NA POCZĄTKU: (obrazki, kanały, wys, szer) — X.reshape(-1, 1, 8, 8) albo X.permute(0, 3, 1, 2); obraz bez osi porcji (3 osie) PyTorch bierze za jeden obrazek. in_channels każdej Conv2d = out_channels poprzedniej.', 'nn.Conv2d expects ' + m[4] + ' channel(s) but got ' + m[5] + ' (input [' + m[3] + ']). In PyTorch the channels come FIRST: (images, channels, height, width) — X.reshape(-1, 1, 8, 8) or X.permute(0, 3, 1, 2); PyTorch takes an image without the batch axis (3 axes) as a single image. in_channels of each Conv2d = out_channels of the previous one.');
    if ((m = b.match(/^RuntimeError: Given input size: \(([^)]*)\)\. Calculated output size: \(([^)]*)\)\. Output size is too small/)))
      return _L('Okno poolingu jest większe niż mapa (' + m[1] + ' → ' + m[2] + ') — zmniejsz kernel_size albo pooling stawiaj na większej mapie.', 'The pooling window is bigger than the map (' + m[1] + ' → ' + m[2] + ') — reduce kernel_size or put pooling on a bigger map.');
    if (/Kernel size can't be greater than actual input size/.test(b))
      return _L('Filtr (kernel_size) jest większy niż obraz — zmniejsz kernel_size albo dołóż ramkę (padding / nn.ZeroPad2d).', 'The filter (kernel_size) is bigger than the image — reduce kernel_size or add a border (padding / nn.ZeroPad2d).');
    if ((m = b.match(/^RuntimeError: pixel_shuffle expects .*?input\.size\(-3\)=(\d+) is not divisible by (\d+)/)))
      return _L('nn.PixelShuffle(r) układa r² map w jedną, więc liczba kanałów musi dzielić się przez r² = ' + m[2] + ', a jest ' + m[1] + ' — out_channels poprzedniej Conv2d = kanały wyniku · r².', 'nn.PixelShuffle(r) arranges r² maps into one, so the number of channels must be divisible by r² = ' + m[2] + ', but it is ' + m[1] + ' — out_channels of the previous Conv2d = output channels · r².');
    if ((m = b.match(/^RuntimeError: unflatten: Provided sizes \[([^\]]*)\] don't multiply up to the size of dim (\d+) \((\d+)\)/)))
      return _L('nn.Unflatten: iloczyn nowego kształtu (' + m[1].replace(/, /g, ' · ') + ') musi równać się długości osi ' + m[2] + ' = ' + m[3] + '.', 'nn.Unflatten: the product of the new shape (' + m[1].replace(/, /g, ' · ') + ') must equal the length of axis ' + m[2] + ' = ' + m[3] + '.');
    if ((m = b.match(/^RuntimeError: running_mean should contain (\d+) elements not (\d+)/)))
      return _L('nn.BatchNorm2d(' + m[2] + ') dostała ' + m[1] + ' kanałów — num_features = out_channels poprzedniej nn.Conv2d.', 'nn.BatchNorm2d(' + m[2] + ') got ' + m[1] + ' channels — num_features = out_channels of the previous nn.Conv2d.');
    if ((m = b.match(/^ValueError: Target size \(torch\.Size\(\[([^\]]*)\]\)\) must be the same as input size \(torch\.Size\(\[([^\]]*)\]\)\)/)))
      return _L('Sieć oddaje [' + m[2] + '], a odpowiedź y ma [' + m[1] + '] — kształty muszą być równe. Policz rozmiar po każdym zmniejszeniu i powiększeniu (ConvTranspose2d: (wejście − 1) · stride − 2 · padding + kernel_size) i liczbę kanałów na końcu.', 'The network returns [' + m[2] + '], but the answer y has [' + m[1] + '] — the shapes must be equal. Work out the size after each downsampling and upsampling (ConvTranspose2d: (input − 1) · stride − 2 · padding + kernel_size) and the number of channels at the end.');
    if ((m = b.match(/^RuntimeError: Expected target size \[([^\]]*)\], got \[([^\]]*)\]/)))
      return _L('nn.CrossEntropyLoss dostała wynik sieci w kształcie [' + m[1] + ', …], a nie (obrazki, klasy) — przed nn.Linear brakuje spłaszczenia: nn.Flatten() (start_dim=1).', 'nn.CrossEntropyLoss got the network output in the shape [' + m[1] + ', …], not (images, classes) — flattening is missing before nn.Linear: nn.Flatten() (start_dim=1).');
    // 04.12 (PyTorch, partia 2): straty
    if (/^RuntimeError: grad can be implicitly created only for scalar outputs/.test(b))
      return _L('loss.backward() potrzebuje JEDNEJ liczby, a strata oddała osobny błąd dla każdego wiersza (reduction="none") — zostaw reduction="mean" albo złóż błędy sam: loss.mean().backward().', 'loss.backward() needs ONE number, but the loss returned a separate error for each row (reduction="none") — keep reduction="mean" or combine the errors yourself: loss.mean().backward().');
    if (/^RuntimeError: Found dtype Long but expected Float/.test(b))
      return _L('nn.BCELoss / nn.BCEWithLogitsLoss chce odpowiedzi y jako liczb z przecinkiem (0.0 / 1.0) — torch.tensor(y, dtype=torch.float32) albo yt.float().', 'nn.BCELoss / nn.BCEWithLogitsLoss wants the answers y as decimal numbers (0.0 / 1.0) — torch.tensor(y, dtype=torch.float32) or yt.float().');
    if (/^RuntimeError: expected (?:scalar type Long but found Float|target dtype to be Long or Byte, but got Float)/.test(b) || /^RuntimeError: .*?not implemented for 'Float'/.test(b))
      return _L('nn.CrossEntropyLoss / nn.MultiMarginLoss chce NUMERÓW klas (0, 1, 2…) typu long, a dostała liczby z przecinkiem — torch.tensor(y, dtype=torch.long) albo yt.long().', 'nn.CrossEntropyLoss / nn.MultiMarginLoss wants class NUMBERS (0, 1, 2…) of type long but got decimal numbers — torch.tensor(y, dtype=torch.long) or yt.long().');
    if ((m = b.match(/^IndexError: Target (\d+) is out of bounds/)))
      return _L('W y jest klasa ' + m[1] + ', a ostatnia nn.Linear ma za mało wyjść — liczba wyjść ostatniej warstwy = liczba klas (klasy 0, 1, 2 → nn.Linear(…, 3)).', 'y contains class ' + m[1] + ', but the last nn.Linear has too few outputs — the number of outputs of the last layer = the number of classes (classes 0, 1, 2 → nn.Linear(…, 3)).');
    if (/cannot assign '(float|int)' object to buffer 'pos_weight'/.test(b))
      return _L('pos_weight musi być tensorem, nie zwykłą liczbą — nn.BCEWithLogitsLoss(pos_weight=torch.tensor([9.0])); dobra wartość na start: liczba zer / liczba jedynek w y_train.', 'pos_weight must be a tensor, not a plain number — nn.BCEWithLogitsLoss(pos_weight=torch.tensor([9.0])); a good starting value: number of zeros / number of ones in y_train.');
    if (/^RuntimeError: expected scalar type (Float|Double) but found (Double|Float)/.test(b) || /^RuntimeError: (?:\w+: )?mat1 and mat2 must have the same dtype/.test(b))
      return _L('Tensor z NumPy ma typ float64, a wagi sieci float32 — zamieniaj dane przez torch.tensor(X, dtype=torch.float32).', 'A tensor from NumPy is float64, but the network weights are float32 — convert the data with torch.tensor(X, dtype=torch.float32).');
    if ((m = b.match(/^ValueError: could not convert string to float: (.*)/))) return _L('W X jest tekst (' + m[1] + ') — model liczy tylko na liczbach; zamień tekst na liczby (np. get_dummies).', 'X contains text (' + m[1] + ') — the model works only with numbers; turn the text into numbers (e.g. get_dummies).');
    return '';
  }

  // ---------- „widać, że ▶ Uruchom przeliczył kod” (Marcin 28.11; próbka RF zaakceptowana → wszystkie uproszczone hasła) ----------
  // pasek nad wynikiem: „✓ Uruchomiono (N. raz, godzina) — w kodzie: + … / − …” (różnica względem poprzedniego ▶),
  // przy identycznym wyniku — dlaczego; mignięcie ramki wyniku; przycisk „⏳ liczę…” w trakcie
  const potwWlaczone = eid => !!eid;   // .jk[data-mp] = każde uproszczone hasło
  const potw = {};   // eid → { n, kod, podpis, ust }
  const baza = {};   // eid → kod przed pierwszą zmianą (do różnicy przy 1. uruchomieniu)
  function zapamietajBaze(jk) {
    const eid = jk.dataset.eid; if (baza[eid] != null) return;
    const ed = edDla(jk); if (ed) baza[eid] = ed.getValue();
  }
  // różnica linijek (LCS — kody są krótkie)
  function roznica(a, b) {
    const A = a.split('\n').map(x => x.trim()).filter(Boolean), B = b.split('\n').map(x => x.trim()).filter(Boolean);
    const n = A.length, m = B.length, L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const plus = [], minus = []; let i = 0, j = 0;
    while (i < n && j < m) { if (A[i] === B[j]) { i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) minus.push(A[i++]); else plus.push(B[j++]); }
    while (i < n) minus.push(A[i++]); while (j < m) plus.push(B[j++]);
    return { plus, minus };
  }
  const godz = () => new Date().toLocaleTimeString(EN ? 'en-GB' : 'pl-PL', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  function pasekPotw(eid, kod, r) {
    const st = potw[eid] || (potw[eid] = { n: 0 });
    const poprz = st.n ? st.kod : baza[eid];
    const podpis = JSON.stringify([r.out || '', r.html || '', r.blad || '', r.rys && r.rys.acc || null, r.rys && r.rys.pkt || null]);
    const ust = r.rys && r.rys.ust ? JSON.stringify(r.rys.ust) : null;
    st.n++;
    const zm = poprz != null ? roznica(poprz, kod) : { plus: [], minus: [] };
    const krotko = (l, z) => l.slice(0, 3).map(x => '<code>' + z + ' ' + esc(x.replace(/,\s*$/, '')) + '</code>').join(' ') + (l.length > 3 ? ' <i>… ' + _L('i ' + (l.length - 3) + ' więcej', 'and ' + (l.length - 3) + ' more') + '</i>' : '');
    let co;
    if (zm.plus.length || zm.minus.length) co = _L('w kodzie: ', 'in the code: ') + [krotko(zm.plus, '+'), krotko(zm.minus, '−')].filter(Boolean).join(' ');
    // 21.12: przy 1. ▶ nie „kod startowy” — pokrętło mogło już zmienić kod
    else co = st.n === 1 ? _L('pierwsze uruchomienie', 'first run') : _L('kod bez zmian od poprzedniego ▶', 'code unchanged since the previous ▶');
    let uw = '';
    if (st.n > 1 && st.podpis === podpis && !r.blad) {
      if (!zm.plus.length && !zm.minus.length) uw = _L('Wynik ten sam, bo kod się nie zmienił. Kliknij ✏ Edycja, zmień coś w kodzie (np. liczbę przy parametrze) i ▶ jeszcze raz.', 'Same result, because the code did not change. Click ✏ Edit, change something in the code (e.g. a number in a parameter) and ▶ again.');
      else if (ust && st.ust === ust) uw = _L('Wynik bez zmian — dopisałeś wartość domyślną (model ma te same ustawienia co poprzednio). Zmień wartość (np. liczbę) i ▶ jeszcze raz.', 'Result unchanged — you added the default value (the model has the same settings as before). Change the value (e.g. a number) and ▶ again.');
      else uw = _L('Wynik bez zmian — kod się zmienił, ale na tych danych ta zmiana nie ruszyła wyniku.', 'Result unchanged — the code changed, but on this data the change did not move the result.');
    }
    st.kod = kod; st.podpis = podpis; st.ust = ust;
    return '<div class="mp-potw' + (r.blad ? ' mp-potw-bl' : '') + '"><b>' + (r.blad ? (r.obce ? _L('⚠ Uruchomiono — tego kodu przeglądarka nie policzy', '⚠ Run — the browser cannot compute this code') : _L('⚠ Uruchomiono — błąd', '⚠ Run — error')) : _L('✓ Uruchomiono', '✓ Run')) + '</b> <span class="mp-potw-n">(' + _L(st.n + '. raz, ', 'run ' + st.n + ', ') + godz() + ')</span> — ' + co
      + (uw ? '<div class="mp-potw-uw">ℹ ' + uw + '</div>' : '') + '</div>';
  }
  function mignij(out) { out.classList.remove('mp-mig'); void out.offsetWidth; out.classList.add('mp-mig'); setTimeout(() => out.classList.remove('mp-mig'), 1000); }
  document.addEventListener('focusin', e => { const jk = e.target.closest && e.target.closest('.jk'); if (jk && (jk.dataset.mp ? potwWlaczone(jk.dataset.eid) : zwyklyWlaczony(jk))) zapamietajBaze(jk); }, true);

  // ---------- ten sam pasek pod ▶ w zwykłych hasłach (Python, pandas, NumPy, SQL…; Marcin 03.12 — PRÓBKA na fillna) ----------
  // ▶ liczy tu python-runtime.js (uruchomKomorke) — on woła PasekPotw.zwykly(jk, btn, () => uruchomKomorke(…))
  const zwyklyWlaczony = jk => !!(jk && !jk.dataset.mp);   // próbka fillna zaakceptowana 03.12 („wszystko działa”) → wszystkie hasła
  async function zwykly(jk, btn, licz) {
    const eid = jk.dataset.eid, out = document.getElementById('out-metoda-' + eid);
    const ed = edDla(jk), kod = ed ? ed.getValue() : ((jk.querySelector('.cm-placeholder') || {}).textContent || '');
    if (baza[eid] == null) baza[eid] = kod;
    const napis = btn.textContent; btn.textContent = _L('⏳ liczę…', '⏳ computing…'); btn.classList.add('mp-liczy');
    if (out) out.classList.add('mp-stare');
    const t0 = Date.now();
    try { await licz(); } finally {
      const d = 450 - (Date.now() - t0); if (d > 0) await new Promise(ok => setTimeout(ok, d));   // „⏳ liczę…” widoczne choć chwilę
      btn.textContent = napis; btn.classList.remove('mp-liczy');
      if (out && out.classList.contains('py-brak')) out.classList.remove('mp-stare');   // Python się nie wczytał — bez „✓ Uruchomiono”, komunikat jest w wyniku
      else if (out) {
        out.classList.remove('mp-stare');
        const bl = out.classList.contains('has-error');
        out.insertAdjacentHTML('afterbegin', pasekPotw(eid, kod, { out: bl ? '' : out.innerHTML, blad: bl ? out.textContent : '' }));
        mignij(out);
      }
    }
  }
  window.PasekPotw = { wlaczony: zwyklyWlaczony, zwykly };

  // ---------- ▶ Uruchom pod kodem (hasło uproszczone): Twój kod + ten sam wykres ----------
  async function uruchomBlok(jk, btn) {
    const eid = jk.dataset.eid, cid = jk.dataset.cid;
    const ed = (typeof editors !== 'undefined') ? editors[cid] : null;
    const kod = ed ? ed.getValue() : ((jk.querySelector('.cm-placeholder') || {}).textContent || '');
    const out = document.getElementById('out-metoda-' + eid);
    const pw = potwWlaczone(eid);
    out.hidden = false; out.classList.add('show'); out.classList.remove('has-error'); out.classList.add('mp-out');
    if (pw) { out.classList.add('mp-stare'); } else out.innerHTML = '<i>' + _L('⏳ liczę Twój kod…', '⏳ computing your code…') + '</i>';
    btn.disabled = true;
    const napis = btn.textContent; if (pw) { btn.textContent = _L('⏳ liczę…', '⏳ computing…'); btn.classList.add('mp-liczy'); }
    const t0 = Date.now();
    try {
      const r = await window.CoJesli.uruchom(kod, PY_OBA);
      if (pw) { const d = 450 - (Date.now() - t0); if (d > 0) await new Promise(ok => setTimeout(ok, d)); }   // „⏳ liczę…” widoczne choć chwilę
      let h = pw ? pasekPotw(eid, kod, r) : '';
      if (r.out) h += '<pre class="mp-druk">' + esc(r.out) + '</pre>';
      if (r.html) h += '<div class="mp-html">' + r.html + '</div>';
      if (r.blad) {
        const pl = poPolsku(r.blad, r.podp);
        if (/^BrakWPrzegladarce/.test(r.blad)) h += '<div class="mp-gotowe">🖥️ ' + esc(pl || r.blad) + '</div>';   // 16.12: to nie błąd — informacja + przyciski Colab / instalacja niżej
        else h += '<div class="mp-blad">' + (pl ? '<b>⚠ ' + esc(pl) + '</b>' + (/^BrakWPrzegladarce/.test(r.blad) ? '' : '<small>' + esc(r.blad) + '</small>') : '<b>⚠ ' + esc(r.blad) + '</b>') + '</div>';
      }
      const pusto = !r.out && !r.html && !r.blad && !(r.rys && !r.rys.bez_rysunku);
      out.innerHTML = (r.gotowe ? '<div class="mp-gotowe">' + _L('📦 wynik zapisany — policzony wcześniej prawdziwą biblioteką (kod bez zmian względem pokręteł)', '📦 saved result — computed earlier with the real library (code unchanged from the controls)') + '</div>' : r.u_mnie ? '<div class="mp-gotowe">' + _L('🖥️ policzył Python na Twoim komputerze', '🖥️ computed by Python on your computer') + '</div>' : '')
        + h + (pusto ? '<i>' + _L('(kod nic nie wypisał)', '(the code printed nothing)') + '</i>' : '');
      if (r.u_mnie && r.blad && /ImportError|ModuleNotFoundError/.test(r.blad) && window.UruchomUMnie && UruchomUMnie.pasekColab) { const p = document.createElement('div'); p.className = 'uum-pasek uum-pasek-inne mp-obce'; out.appendChild(p); UruchomUMnie.pasekColab(p, kod); }
      else if (r.obce && window.UruchomUMnie && UruchomUMnie.pasekInne) { const p = document.createElement('div'); p.className = 'uum-pasek uum-pasek-inne mp-obce'; out.appendChild(p); UruchomUMnie.pasekInne(p, kod); }
      if (r.rys && !r.rys.bez_rysunku && !r.blad) (() => {
        const w = document.createElement('div'); w.className = 'mp-pod';
        // 20.12: hasło bez modelu sklearn (np. RL: plansza / krzywa nagrody) — rysunek z `sterowanie.rysunek` zamiast wykresu modelu
        const wl = r.rys.klastry || r.rys.regresja || r.rys.acc;
        const st = wl ? null : (() => { const l = (window.CELLS || []).concat(typeof CELLS !== 'undefined' ? CELLS : []); const c = l.find(x => x.id === eid) || l.find(x => x.id === cid); return c && window.CoJesli && window.CoJesli.sterowanieDla(c); })();
        const fr = st && st.rysunek && window.CoJesli.RYSUNKI[st.rysunek];
        if (!wl && !fr) return;
        w.appendChild(wl ? (r.rys.klastry ? klastry : r.rys.regresja ? regresja : granica)(zPoprzednim(eid, r.rys)) : fr(r.rys));
        if (r.rys.opis) { const o = document.createElement('div'); o.className = 'mp-opis'; o.innerHTML = r.rys.opis; w.appendChild(o); }
        out.appendChild(w);
        if (window.LAB_RAMKA) { const sv = w.querySelector('svg'); if (sv) window.LAB_RAMKA(sv); }
      })();
      if (r.blad && !/^BrakWPrzegladarce/.test(r.blad)) out.classList.add('has-error');
    } catch (e) {
      out.classList.add('has-error'); out.textContent = _L('Python nie wystartował: ', 'Python did not start: ') + (e && e.message || e);
    } finally {
      btn.disabled = false;
      if (pw) { btn.textContent = napis; btn.classList.remove('mp-liczy'); out.classList.remove('mp-stare'); mignij(out); }
      const cl = jk.closest('.metoda'); if (cl) navWroc(cl);
    }
  }
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.jk[data-mp] .jk-toolbar .run-btn');
    if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation();
    uruchomBlok(b.closest('.jk'), b);
  }, true);

  // ---------- ➕ z tabeli do kodu ----------
  const ATR_WYRAZ = { estimators_: m => 'len(' + m + '.estimators_), "modeli"', named_estimators_: m => 'list(' + m + '.named_estimators_)',
    final_estimator_: m => m + '.final_estimator_, getattr(' + m + '.final_estimator_, "coef_", "")', estimator_weights_: m => m + '.estimator_weights_[:10].round(2)', oob_decision_function_: m => m + '.oob_decision_function_[:5].round(2)',
    feature_importances_: m => m + '.feature_importances_.round(3)', oob_score_: m => 'round(' + m + '.oob_score_, 3)', coef_: m => m + '.coef_.round(3)', support_vectors_: m => m + '.support_vectors_[:5].round(2)', support_: m => m + '.support_[:10]', intercept_: m => m + '.intercept_.round(3)',
    cluster_centers_: m => m + '.cluster_centers_.round(2)', labels_: m => m + '.labels_[:20]', inertia_: m => 'round(' + m + '.inertia_, 1)',
    // 16.12 (blok B): atrybuty WYNIKU modelu Hugging Face — model wywołany na krótkim tekście; GloVe / 20 Newsgroups / Trainer — krótki podgląd zamiast całości
    last_hidden_state: m => m + '(**tokenizer("bank", return_tensors="pt")).last_hidden_state.shape',
    pooler_output: m => m + '(**tokenizer("bank", return_tensors="pt")).pooler_output.shape',
    logits: m => m + '(**tokenizer("bank", return_tensors="pt")).logits.shape',
    'hidden_states / attentions': m => '(lambda o: (len(o.hidden_states), len(o.attentions)))(' + m + '(**tokenizer("bank", return_tensors="pt"), output_hidden_states=True, output_attentions=True))',
    num_parameters: m => '(lambda a: a() if callable(a) else a)(' + m + '.num_parameters)',
    vectors: m => m + '.vectors.shape', index_to_key: m => m + '.index_to_key[:10]', key_to_index: m => 'len(' + m + '.key_to_index)',
    most_similar: m => m + '.most_similar("king", topn=3)', similarity: m => m + '.similarity("cat", "dog")', norms: m => m + '.norms[:5]',
    data: m => 'len(' + m + '.data)', target: m => m + '.target[:10]', filenames: m => m + '.filenames[:2]', DESCR: m => m + '.DESCR[:300]',
    log_history: () => 'trainer.state.log_history[-2]' };
  const edDla = jk => (typeof editors !== 'undefined') ? editors[jk.dataset.cid] : null;
  // zakres wywołania modelu w kodzie: { iw / oc — linia i kolumna zaraz za „Klasa(”, kon / zc — linia i kolumna nawiasu, który zamyka SAM model,
  //   zmienna (do print atrybutu; w potoku make_pipeline → „model[-1]”) }. Model może stać w środku linii: „Klasa(…).fit(…)”, „make_pipeline(…, Klasa())”.
  function wywolanie(linie, klasa) {
    const reK = new RegExp('(^|[^\\w.])(?:\\w+\\.)*' + klasa + '\\(');
    const kand = [];
    linie.forEach((l, i) => { if (!/^\s*(from|import)\s/.test(l) && !/^\s*#/.test(l) && reK.test(l)) kand.push(i); });
    if (!kand.length) return { iw: -1, kon: -1, zmienna: 'model' };
    const iw = kand.find(i => /^\s*model\s*=/.test(linie[i])) ?? kand.find(i => /^\s*\w+\s*=/.test(linie[i])) ?? kand[0];
    const mm = linie[iw].match(reK), oc = mm.index + mm[0].length;
    let gl = 1, kon = iw, zc = -1;
    for (let i = iw; i < linie.length && zc < 0; i++) {
      const l = linie[i]; let q = null;
      for (let j = i === iw ? oc : 0; j < l.length; j++) {
        const z = l[j];
        if (q) { if (z === q) q = null; continue; }
        if (z === '"' || z === "'") q = z; else if (z === '#') break; else if (z === '(') gl++; else if (z === ')') { if (--gl === 0) { kon = i; zc = j; break; } }
      }
    }
    if (zc < 0) return { iw: -1, kon: -1, zmienna: 'model' };
    let zm = (linie[iw].match(/^\s*(\w+)\s*=/) || [, 'model'])[1];
    let potok = /(make_pipeline|Pipeline)\(/.test(linie[iw].slice(0, mm.index + 1));
    // potok rozpisany na kilka linii: „model = make_pipeline(…,\n    Ridge(alpha=1))” — model w linii bez „=”, potok otwarty wyżej
    if (!potok && !/^\s*\w+\s*=/.test(linie[iw])) for (let k = iw - 1; k >= Math.max(0, iw - 6); k--) {
      if (!/(make_pipeline|Pipeline)\(/.test(linie[k])) continue;
      const t = linie.slice(k, iw).join('\n') + linie[iw].slice(0, mm.index);
      if ((t.match(/\(/g) || []).length > (t.match(/\)/g) || []).length) { potok = true; zm = (linie[k].match(/^\s*(\w+)\s*=/) || [, 'model'])[1]; }
      break;
    }
    return { iw, kon, oc, zc, zmienna: potok ? zm + '[-1]' : zm };
  }
  // tekst parametrów modelu w linii i (tylko część między nawiasami modelu)
  const wnetrze = (linie, w, i) => linie[i].slice(i === w.iw ? w.oc : 0, i === w.kon ? w.zc : undefined);
  const reParam = n => new RegExp('(^|[(,\\s])' + n + '\\s*=');
  // 03.12 (Marcin): atrybut WARSTWY w sieci (weight, running_mean, kernel…) należy do tej warstwy, nie do całej sieci —
  // nn.Sequential(…) → model[i]; keras.Sequential([…]) → model.layers[i] (bez keras.Input); warstwa w Functional API („layers.Dense(…)(x)”)
  // albo po „*[… for …]” (liczba warstw nieznana) → pierwsza warstwa tej klasy w modelu
  function zmiennaAtrybutu(linie, w, klasa) {
    if (w.iw < 0) return w.zmienna;
    const mm = linie[w.iw].match(new RegExp('(^|[^\\w.])(?:\\w+\\.)*' + klasa + '\\('));
    let poz = 0; for (let i = 0; i < w.iw; i++) poz += linie[i].length + 1;
    poz += mm.index + mm[1].length;
    const t = linie.join('\n');
    const st = []; let q = null, kom = false, lin = 0;
    for (let j = 0; j < poz; j++) {
      const z = t[j];
      if (z === '\n') { lin++; kom = false; }
      if (kom) continue;
      if (q) { if (z === q) q = null; if (st.length) st[st.length - 1].cur += z; continue; }
      if (z === '#') { kom = true; continue; }
      if (z === '"' || z === "'") { q = z; if (st.length) st[st.length - 1].cur += z; continue; }
      if (z === '(' || z === '[') {
        const prz = t.slice(Math.max(0, j - 40), j).match(/([\w.]*)$/)[1];
        if (st.length) st[st.length - 1].cur += z;
        st.push({ ch: z, nazwa: prz, nr: 0, gw: false, wej: 0, cur: '', lin }); continue;
      }
      if (z === ')' || z === ']') { const s0 = st.pop(); if (st.length) st[st.length - 1].cur += (s0 ? s0.cur : '') + z; continue; }
      if (!st.length) continue;
      const g = st[st.length - 1];
      if (z === ',') {
        const c = g.cur.trim();
        if (c) { g.nr++; if (/^\*/.test(c)) g.gw = true; if (/^(keras\.|layers\.)?Input\(/.test(c)) g.wej++; }
        g.cur = '';
      } else g.cur += z;
    }
    const zmL = n => ((linie[n] || '').match(/^\s*(\w+)\s*=/) || [, 'model'])[1];
    const top = st[st.length - 1], pod = st[st.length - 2];
    // za zamknięciem wywołania warstwy stoi „(” → Functional API (warstwa nie ma swojej zmiennej)
    const zaWyw = (linie[w.kon] || '').slice(w.zc + 1).trim().startsWith('(');
    const kl = klasa.split('.').pop();
    if (top && top.ch === '(' && /^(torch\.)?(nn\.)?Sequential$/.test(top.nazwa)) {
      const zm = zmL(top.lin);
      return top.gw ? 'next(m for m in ' + zm + '.modules() if type(m).__name__ == "' + kl + '")' : zm + '[' + top.nr + ']';
    }
    if (top && top.ch === '[' && pod && pod.ch === '(' && /(^|\.)Sequential$/.test(pod.nazwa)) {
      const zm = zmL(pod.lin);
      return top.gw ? 'next(w for w in ' + zm + '.layers if type(w).__name__ == "' + kl + '")' : zm + '.layers[' + (top.nr - top.wej) + ']';
    }
    if (zaWyw || st.some(e => /(^|\.)(Sequential|Model)$/.test(e.nazwa))) {   // np. „*[layers.Conv2D(…) for _ in range(2)]” w środku Sequential
      const keras = /(^|\n)\s*(import keras|from keras|from tensorflow)/.test(t);
      return keras ? 'next(w for w in model.layers if type(w).__name__ == "' + kl + '")' : 'next(m for m in model.modules() if type(m).__name__ == "' + kl + '")';
    }
    return w.zmienna;
  }
  // 03.12 (test „każdy ➕”): atrybuty, które istnieją tylko przy konkretnym ustawieniu —
  //  ATR_PARAM: ➕ dopisuje też parametr, bez którego atrybutu nie ma (oob_score=True; GradientBoosting: subsample=0.8);
  //  ATR_BRAK: dane w kodzie hasła nie pozwalają go utworzyć → getattr z wyjaśnieniem zamiast błędu
  const OOB = k => /GradientBoosting/.test(k) ? ['subsample', '0.8'] : ['oob_score', 'True'];
  const ATR_PARAM = { oob_score_: OOB, oob_decision_function_: OOB, oob_prediction_: OOB, oob_improvement_: () => ['subsample', '0.8'], oob_scores_: () => ['subsample', '0.8'] };
  const ATR_BRAK = EN ? { feature_names_in_: 'none — fit got a NumPy array without column names; with a DataFrame the column names will be here',
    evals_result_: 'none — created only when fit gets eval_set=[(X_test, y_test)]',
    best_iteration: 'none — only with early_stopping_rounds and eval_set in fit', best_score: 'none — only with early_stopping_rounds and eval_set in fit' }
    : { feature_names_in_: 'brak — fit dostał tablicę NumPy bez nazw kolumn; z tabelą DataFrame będą tu nazwy kolumn',
    evals_result_: 'brak — powstaje tylko, gdy fit dostanie eval_set=[(X_test, y_test)]',
    best_iteration: 'brak — tylko przy early_stopping_rounds i eval_set w fit', best_score: 'brak — tylko przy early_stopping_rounds i eval_set w fit' };
  const liniaAtr = (nazwa, zmienna) => 'print("' + nazwa + ':", ' + (ATR_BRAK[nazwa] ? 'getattr(' + zmienna + ', "' + nazwa + '", "' + ATR_BRAK[nazwa] + '")' : ATR_WYRAZ[nazwa] ? ATR_WYRAZ[nazwa](zmienna) : zmienna + '.' + nazwa) + ')';
  // 03.12 (PyTorch): argumenty bez nazwy, np. nn.Linear(2, 16) — ile ich stoi na początku wywołania (przed pierwszym „nazwa=”)
  function pozycyjne(linie, w) {
    let t = ''; for (let i = w.iw; i <= w.kon; i++) t += wnetrze(linie, w, i) + ' ';
    const cz = []; let gl = 0, q = null, a = '';
    for (const z of t) {
      if (q) { a += z; if (z === q) q = null; continue; }
      if (z === '"' || z === "'") q = z; else if ('([{'.includes(z)) gl++; else if (')]}'.includes(z)) gl--;
      if (z === ',' && gl === 0) { cz.push(a); a = ''; } else a += z;
    }
    cz.push(a);
    let n = 0; for (const c of cz) { if (!c.trim()) continue; if (/^\s*\*{0,2}\w+\s*=(?!=)/.test(c) || /^\s*\*/.test(c)) break; n++; }
    return n;
  }
  // numer parametru wymaganego wśród wymaganych w tabeli (0, 1, …) — wymagane stoją w sygnaturze na początku, w tej samej kolejności
  function nrWymaganego(btn) {
    const t = btn.closest('table'); if (!t || !/^\(?\s*wymagan/i.test(btn.dataset.dom || '')) return -1;
    return [...t.querySelectorAll('.mp-plus[data-r="p"]')].filter(b => /^\(?\s*wymagan/i.test(b.dataset.dom || '')).indexOf(btn);
  }
  function jestWKodzie(linie, btn) {
    const w = wywolanie(linie, btn.dataset.klasa);
    if (btn.dataset.r === 'p') {
      if (w.iw < 0) return -1;
      for (let i = w.iw; i <= w.kon; i++) if (reParam(btn.dataset.n).test(wnetrze(linie, w, i))) return i;
      const k = nrWymaganego(btn); if (k >= 0 && k < pozycyjne(linie, w)) { btn.dataset.poz = '1'; return w.iw; }
      return -1;
    }
    return linie.findIndex(x => x.trim().startsWith('print("' + btn.dataset.n + ':"'));
  }
  // ➕ / ➖ w tabeli zgodnie z tym, co jest w kodzie
  function odswiezPlusy(cell, jk) {
    const ed = edDla(jk); if (!ed) return;
    const linie = ed.getValue().split('\n');
    cell.querySelectorAll('.mp-plus').forEach(b => {
      const jest = jestWKodzie(linie, b) >= 0;
      b.classList.toggle('mp-jest', jest); b.textContent = jest ? '➖' : '➕';
      b.title = jest ? _L('usuń z kodu: ', 'remove from the code: ') + b.dataset.n : (b.dataset.r === 'p' ? _L('dopisz do kodu: ', 'add to the code: ') + b.dataset.n + '=' + b.dataset.dom : _L('dopisz na końcu kodu: print(… .', 'add at the end of the code: print(… .') + b.dataset.n + ')');
    });
  }
  function podepnij(cell, jk) {
    const ed = edDla(jk); if (!ed || ed._mp) return; ed._mp = 1;
    let t; ed.on('change', () => { clearTimeout(t); t = setTimeout(() => odswiezPlusy(cell, jk), 150); });
    odswiezPlusy(cell, jk);
  }
  function zaznacz(ed, nr) {
    const h = ed.getLineHandle(nr); ed.addLineClass(h, 'background', 'jk-l-add');
    setTimeout(() => ed.removeLineClass(h, 'background', 'jk-l-add'), 4000);
  }
  // 28.11 (Marcin): po ➕ / ➖ strona NIE przeskakuje do kodu — zostaje przy tabeli; informacja obok przycisku
  function zachowajPrzewiniecie(el) {   // przycisk zostaje w tym samym miejscu ekranu, choć kod nad tabelą urósł / zmalał
    const y0 = el.getBoundingClientRect().top;
    let sc = el.parentElement; while (sc && !(sc.scrollHeight > sc.clientHeight && /(auto|scroll)/.test(getComputedStyle(sc).overflowY))) sc = sc.parentElement;
    return () => { const wroc = () => { const d = el.getBoundingClientRect().top - y0; if (Math.abs(d) < 1) return; if (sc) sc.scrollTop += d; else window.scrollBy(0, d); }; wroc(); requestAnimationFrame(wroc); setTimeout(wroc, 80); };
  }
  function dymek(btn, t) {
    (btn.closest('.metoda') || document).querySelectorAll('.mp-info').forEach(x => x.remove());
    const d = document.createElement('span'); d.className = 'mp-info'; d.textContent = t;
    btn.after(d); setTimeout(() => d.remove(), 3500);
  }
  // 12.12 (jeden format kodu): argumenty bywają w jednej linijce pod nawiasem „f( / a, b / )” — przed dopisaniem nowej linijki przecinek na końcu poprzedniej
  function przecinek(linie, i) { if (i >= 0 && !/[,(\[{]\s*$/.test(linie[i])) linie[i] = linie[i].replace(/\s*$/, ','); }
  function wstaw(btn) {
    const cell = btn.closest('.metoda'); if (!cell) return;
    const jk = cell.querySelector('.jk[data-mp]'); if (!jk || !window.JedenKod) return;
    const wroc = zachowajPrzewiniecie(btn);
    const sek = jk.closest('details.mp-sek'); if (sek && !sek.open) sek.open = true;   // kod zwinięty → ➕ go rozwija
    if (jk.dataset.tryb !== 'edycja') window.JedenKod.ustawTryb(jk, 'edycja');
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    const ed = edDla(jk); if (!ed) return;
    if (potwWlaczone(jk.dataset.eid)) zapamietajBaze(jk);
    podepnij(cell, jk);
    const nazwa = btn.dataset.n, linie = ed.getValue().split('\n'), w = wywolanie(linie, btn.dataset.klasa);
    const juz = jestWKodzie(linie, btn);
    const wymagany = /^\(?\s*wymagan/i.test(btn.dataset.dom || '');
    if (juz >= 0 && btn.dataset.r === 'p' && btn.dataset.poz && !reParam(nazwa).test(linie.slice(w.iw, w.kon + 1).join('\n'))) {   // podany bez nazwy — tego ➖ nie usuwa
      komunikat(jk, _L(nazwa + ' jest w kodzie bez nazwy (kolejny argument w ' + btn.dataset.klasa + '(…)) — to parametr wymagany: zmień liczbę w kodzie, nie usuwaj jej.', nazwa + ' is in the code without a name (a positional argument of ' + btn.dataset.klasa + '(…)) — it is a required parameter: change the number in the code, do not remove it.'));
      dymek(btn, _L('podany bez nazwy w linijce ', 'given without a name in line ') + (juz + 1)); return;
    }
    if (juz >= 0) {   // ➖ — wycofanie: parametr znika z wywołania, atrybut — linijka print
      if (btn.dataset.r === 'p') {   // 29.11: zapamiętaj usuniętą wartość — ➕ wstawi ją z powrotem (parametr wymagany nie ma wartości domyślnej)
        const m = linie[juz].match(new RegExp('(?:^|[(,\\s])' + nazwa + '\\s*=\\s*("[^"]*"|\'[^\']*\'|\\([^()]*\\)|[^,()]+)'));
        if (m) (cell._mpUsun = cell._mpUsun || {})[nazwa] = m[1].trim();
      }
      if (btn.dataset.r === 'p' && w.kon > w.iw && juz > w.iw && juz < w.kon && new RegExp('^\\s*' + nazwa + '\\s*=.*,\\s*$').test(linie[juz])) linie.splice(juz, 1);
      else if (btn.dataset.r === 'p') {   // tylko wewnątrz nawiasu modelu (nie w fit(…) obok)
        const l = linie[juz], od = juz === w.iw ? w.oc : 0, do_ = juz === w.kon ? w.zc : l.length;
        const sr = l.slice(od, do_).replace(new RegExp(',\\s*' + nazwa + '\\s*=\\s*("[^"]*"|\'[^\']*\'|\\([^()]*\\)|[^,()]+)'), '').replace(new RegExp(nazwa + '\\s*=\\s*("[^"]*"|\'[^\']*\'|\\([^()]*\\)|[^,()]+)\\s*,?\\s*'), '');
        linie[juz] = l.slice(0, od) + sr + l.slice(do_);
      }
      else linie.splice(juz, 1);
      ed.setValue(linie.join('\n'));
      komunikat(jk, _L('➖ ' + nazwa + ' usunięty z kodu' + (btn.dataset.r === 'p' ? (wymagany ? ' — to parametr wymagany: bez niego będzie błąd; ➕ wstawi poprzednią wartość' : ' — model wraca do wartości domyślnej') : '') + '. ▶ Uruchom pokaże wynik.',
        '➖ ' + nazwa + ' removed from the code' + (btn.dataset.r === 'p' ? (wymagany ? ' — it is a required parameter: without it there will be an error; ➕ puts back the previous value' : ' — the model goes back to the default value') : '') + '. ▶ Run will show the result.'));
      odswiezPlusy(cell, jk); wroc(); dymek(btn, _L('➖ usunięte z kodu (linijka ', '➖ removed from the code (line ') + (juz + 1) + ')'); return;
    }
    let nr = -1;
    if (btn.dataset.r === 'p') {
      if (w.iw < 0) { komunikat(jk, _L('Nie widzę w kodzie ' + btn.dataset.klasa + '(…) — wpisz parametr ręcznie.', 'I cannot see ' + btn.dataset.klasa + '(…) in the code — type the parameter by hand.')); return; }
      const pop = (cell._mpUsun || {})[nazwa];
      const wart = nazwa + '=' + (pop != null ? pop : wymagany ? 'None' : btn.dataset.dom === 'nan' ? 'float("nan")' : btn.dataset.dom);
      if (w.kon > w.iw && /^\s*\)/.test(linie[w.kon])) { przecinek(linie, w.kon - 1); const wc = (linie[w.kon - 1].match(/^\s*/) || [''])[0] || '    '; linie.splice(w.kon, 0, wc + wart + ','); nr = w.kon; }
      else { const l = linie[w.kon]; const z = w.zc; const przed = l.slice(0, z).replace(/,\s*$/, ''); const pusty = /\(\s*$/.test(przed); linie[w.kon] = przed + (pusty ? '' : ', ') + wart + l.slice(z); nr = w.kon; }   // „f(a=1,)” → bez podwójnego przecinka
      komunikat(jk, _L('➕ ' + wart + (pop != null ? ' — wartość sprzed usunięcia.' : wymagany ? ' — parametr wymagany: wpisz w miejsce None swoją wartość.' : ' — to wartość domyślna (wynik się nie zmieni).') + ' Zmień ją i naciśnij ▶ Uruchom. Wycofanie: ➖ w tabeli.',
        '➕ ' + wart + (pop != null ? ' — the value from before removal.' : wymagany ? ' — required parameter: replace None with your value.' : ' — this is the default value (the result will not change).') + ' Change it and press ▶ Run. Undo: ➖ in the table.'));
    } else {
      while (linie.length && !linie[linie.length - 1].trim()) linie.pop();
      let dop = '';
      const wp = ATR_PARAM[nazwa] && w.iw >= 0 ? ATR_PARAM[nazwa](btn.dataset.klasa) : null;
      if (wp && !linie.slice(w.iw, w.kon + 1).some((_, k) => reParam(wp[0]).test(wnetrze(linie, w, w.iw + k)))) {   // bez tego parametru atrybutu nie ma
        const l = linie[w.kon], przed = l.slice(0, w.zc).replace(/,\s*$/, '');
        if (w.kon > w.iw && /^\s*\)/.test(l)) przecinek(linie, w.kon - 1), linie.splice(w.kon, 0, ((linie[w.kon - 1].match(/^\s*/) || [''])[0] || '    ') + wp[0] + '=' + wp[1] + ',');
        else linie[w.kon] = przed + (/\(\s*$/.test(przed) ? '' : ', ') + wp[0] + '=' + wp[1] + l.slice(w.zc);
        dop = _L(' Dopisałem też ' + wp[0] + '=' + wp[1] + ' w modelu — bez tego ' + nazwa + ' nie powstaje.', ' I also added ' + wp[0] + '=' + wp[1] + ' to the model — without it ' + nazwa + ' is not created.');
      }
      linie.push(liniaAtr(nazwa, zmiennaAtrybutu(linie, wywolanie(linie, btn.dataset.klasa), btn.dataset.klasa))); nr = linie.length - 1;
      komunikat(jk, _L('➕ wypisanie ' + nazwa + ' na końcu kodu — naciśnij ▶ Uruchom.' + dop + ' Wycofanie: ➖ w tabeli.', '➕ printing ' + nazwa + ' at the end of the code — press ▶ Run.' + dop + ' Undo: ➖ in the table.'));
    }
    ed.setValue(linie.join('\n'));
    odswiezPlusy(cell, jk);
    if (nr >= 0) zaznacz(ed, nr);
    wroc();
    if (nr >= 0) dymek(btn, _L('➕ dopisane w linijce ', '➕ added in line ') + (nr + 1));
  }
  function komunikat(jk, t) { const leg = jk.querySelector('.jk-leg'); if (leg) leg.textContent = t; }
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.mp-plus');
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    wstaw(b);
  });
  // 20.12 (Marcin „ok 2”): hasło z kilkoma tabelami (np. PPO / DQN za przełącznikiem) — widać tylko tabele, których klasa
  // jest w kodzie; gdy żadna nie pasuje, widać wszystkie. Tabela bez dopasowania przy jednej tabeli w haśle — bez zmian.
  function tabeleWgKodu(cell, kod) {
    const t = [...cell.querySelectorAll('details.mp-tabela[data-klasa]')]; if (t.length < 2) return;
    const jest = t.map(d => new RegExp('\\b' + d.dataset.klasa.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*\\(').test(kod));
    const ktoras = jest.some(x => x);
    t.forEach((d, i) => { d.hidden = ktoras && !jest[i]; });
  }
  document.addEventListener('jk-kod', e => {
    const jk = e.target, cell = jk.closest && jk.closest('.metoda'); if (!cell || !jk.matches('.jk[data-mp]')) return;
    tabeleWgKodu(cell, e.detail.kod || '');
    const ed = edDla(jk);
    if (ed && !ed._mpKl) { ed._mpKl = 1; let t; ed.on('change', () => { clearTimeout(t); t = setTimeout(() => tabeleWgKodu(cell, ed.getValue()), 150); }); }
  });
  // tabela rozwinięta → przyciski od razu pokazują, co już jest w kodzie (➖)
  document.addEventListener('toggle', e => {
    const d = e.target; if (!d.classList || !d.classList.contains('mp-tabela') || !d.open) return;
    const cell = d.closest('.metoda'), jk = cell && cell.querySelector('.jk[data-mp]');
    if (jk) setTimeout(() => { if (typeof initEditorIfNeeded === 'function') initEditorIfNeeded(jk.dataset.cid); podepnij(cell, jk); odswiezPlusy(cell, jk); }, 50);
  }, true);

  // ---------- tabela ↔ kod (Marcin 28.11; wszystkie uproszczone hasła, jak pasek „Uruchomiono”) ----------
  // W rozwiniętej tabeli ➕ przyklejony pasek: „▶ Uruchom” (liczy bez przewijania, krótki wynik obok) i „↑ do kodu”;
  // pod wynikiem kodu „↓ wróć do tabeli” — wraca do ostatnio klikniętego ➕ / ➖ (albo na początek tabeli).
  const wynikKrotko = out => {
    if (out.classList.contains('has-error')) { const b = out.querySelector('.mp-blad b'); return '⚠ ' + (b ? b.textContent.replace(/^⚠\s*/, '') : _L('błąd', 'error')); }
    const d = out.querySelector('.mp-druk'); const t = d ? d.textContent.trim().split('\n').slice(0, 2).join('  ·  ') : '';
    const n = out.querySelector('.mp-potw-n'), uw = out.querySelector('.mp-potw-uw');
    return _L('✓ policzone', '✓ computed') + (n ? ' ' + n.textContent : '') + (t ? ' — ' + t : '') + (uw ? '\n' + uw.textContent : '');
  };
  function navWroc(cell) {
    const jk = cell.querySelector('.jk[data-mp]'); if (!jk || !potwWlaczone(jk.dataset.eid)) return;
    const out = document.getElementById('out-metoda-' + jk.dataset.eid); if (!out) return;
    let w = cell.querySelector('.mp-wroc');
    if (!w) {
      w = document.createElement('button'); w.type = 'button'; w.className = 'mp-wroc'; w.textContent = _L('↓ wróć do tabeli', '↓ back to the table');
      w.title = _L('wraca do miejsca w tabeli, w którym ostatnio dopisałeś / usunąłeś parametr', 'goes back to the place in the table where you last added / removed a parameter');
      out.after(w);
    }
    w.hidden = !cell.querySelector('details.mp-tabela[open]');
  }
  function navPasek(d) {
    const cell = d.closest('.metoda'), jk = cell && cell.querySelector('.jk[data-mp]');
    if (!jk || !potwWlaczone(jk.dataset.eid) || d.querySelector(':scope > .mp-nav')) return;
    const n = document.createElement('div'); n.className = 'mp-nav';
    n.innerHTML = '<button type="button" class="mp-nav-run" hidden>' + _L('▶ Uruchom', '▶ Run') + '</button><button type="button" class="mp-nav-kod">' + _L('↑ do kodu', '↑ to the code') + '</button><span class="mp-nav-info">' + _L('dopisz ➕ / usuń ➖, potem ▶ Uruchom — bez przewijania', 'add ➕ / remove ➖, then ▶ Run — no scrolling') + '</span>';
    d.appendChild(n);   // 28.11 (Marcin): pasek POD listą, przyklejony do dołu ekranu — nie zasłania wierszy
    // drugi „▶ Uruchom” tylko wtedy, gdy przycisku pod kodem nie widać (kod zwinięty albo poza ekranem)
    const run = jk.querySelector('.jk-toolbar .run-btn'), nr = n.querySelector('.mp-nav-run');
    if (run && 'IntersectionObserver' in window) new IntersectionObserver(w => { nr.hidden = w[w.length - 1].isIntersecting; }).observe(run);
    else nr.hidden = false;
  }
  document.addEventListener('click', async e => {
    const t = e.target.closest && e.target.closest('.mp-nav-run, .mp-nav-kod, .mp-wroc');
    if (!t) return;
    e.preventDefault(); e.stopPropagation();
    const cell = t.closest('.metoda'), jk = cell && cell.querySelector('.jk[data-mp]'); if (!jk) return;
    if (t.classList.contains('mp-nav-kod')) {
      const sek = jk.closest('details.mp-sek'); if (sek && !sek.open) sek.open = true;
      jk.scrollIntoView({ behavior: 'smooth', block: 'start' }); navWroc(cell); return;
    }
    if (t.classList.contains('mp-wroc')) {
      const cel = (cell._mpOst && cell.contains(cell._mpOst)) ? cell._mpOst : cell.querySelector('details.mp-tabela > summary');
      if (cel) { cel.scrollIntoView({ behavior: 'smooth', block: 'center' }); if (cel.classList.contains('mp-plus')) { cel.classList.add('mp-tu'); setTimeout(() => cel.classList.remove('mp-tu'), 1600); } }
      return;
    }
    // ▶ Uruchom z paska tabeli — liczy kod z bloku, krótki wynik w pasku, strona się nie przesuwa
    const run = jk.querySelector('.jk-toolbar .run-btn'), info = t.parentElement.querySelector('.mp-nav-info');
    if (!run || run.disabled) return;
    t.disabled = true; t.textContent = _L('⏳ liczę…', '⏳ computing…'); info.textContent = '';
    const wroc = zachowajPrzewiniecie(t);   // wynik nad tabelą rośnie — pasek zostaje w tym samym miejscu ekranu
    try { await uruchomBlok(jk, run); } finally { t.disabled = false; t.textContent = _L('▶ Uruchom', '▶ Run'); wroc(); }
    const out = document.getElementById('out-metoda-' + jk.dataset.eid);
    if (out) { info.textContent = wynikKrotko(out); info.classList.toggle('mp-nav-zle', out.classList.contains('has-error')); }
    navWroc(cell);
  });
  // zapamiętaj ostatni ➕ / ➖ (cel „↓ wróć do tabeli”)
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.mp-plus'); if (b) { const c = b.closest('.metoda'); if (c) c._mpOst = b; } }, true);
  document.addEventListener('toggle', e => {
    const d = e.target; if (!d.classList || !d.classList.contains('mp-tabela')) return;
    if (d.open) navPasek(d);
    const cell = d.closest('.metoda'); if (cell) navWroc(cell);
  }, true);

  // zwijane części hasła: po rozwinięciu — start panelu, odświeżenie edytora (13.12: stanu nie zapamiętujemy, stare klucze sprzątamy)
  try { Object.keys(localStorage).forEach(k => { if (k.indexOf('mp-sek3-') === 0) localStorage.removeItem(k); }); } catch (x) { }
  document.addEventListener('toggle', e => {
    const d = e.target; if (!d.classList || !d.classList.contains('mp-sek')) return;
    if (!d.open) return;
    setTimeout(() => {
      if (window.CoJesli) window.CoJesli.skanuj();
      d.querySelectorAll('.jk').forEach(jk => { const ed = (typeof editors !== 'undefined') ? editors[jk.dataset.cid] : null; if (ed) ed.refresh(); });
    }, 30);
  }, true);

  regresja.n = 0;
  window.ModelProsty = { dane: r => DANE[r] || '', zPoprzednim, granica, regresja, klastry, poPolsku, PY_KLASYFIKACJA, PY_REGRESJA, PY_KLASTRY };
})();
