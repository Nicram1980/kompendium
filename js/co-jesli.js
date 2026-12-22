// CO JEŚLI… — suwaki i przełączniki we wpisach Leksykonu (porządki 28.09).
// Wpis dostaje pole `sterowanie`: { szablon, kontrolki:[…], rysunek, dane }.
//   szablon  — kod przykładu z polami {param}; widoczny dla ucznia, podświetla zmienianą wartość
//   kontrolki — {param, typ:'suwak', min, max, krok, wartosc, etykieta}
//               {param, typ:'przelacznik', opcje:[[etykieta, wartosc_w_kodzie], …], wartosc, etykieta}
//   pulapki  — (v92, nowy standard) [{etykieta, ustaw:{param: wartość}, uwaga}] — przyciski „⚠ Pułapki:” ustawiające kontrolki
//   rysunek  — nazwa rysunku (RYSUNKI poniżej) albo brak (sam wynik)
//   dane     — linie Pythona wykonywane PO kodzie (także po błędzie — wtedy _blad = tekst błędu), ustawiają słownik _rys
//              (dane rysunku + 'opis' HTML; 'bez_rysunku': True — pomiń rysunek). Cała matematyka po stronie Pythona, JS tylko rysuje.
(function () {
  const LK = window.LAB_KOLORY;   // wspólna paleta rysunków Laboratorium (js/lab-kolory.js)
  const NS = 'http://www.w3.org/2000/svg';
  const el = (t, a = {}, tx) => { const e = document.createElementNS(NS, t); for (const k in a) { const v = (k === 'fill' || k === 'stroke') ? LK.z(a[k]) : a[k]; e.setAttribute(k, t === 'text' && k === 'fill' ? LK.tekst(v) : v); } if (tx !== undefined) e.textContent = tx; return e; };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const K = { brass: LK.zloty, brassD: LK.zlotyCiemny, moss: LK.zielony, rust: LK.czerwony, blue: LK.niebieski, text: LK.czarny, muted: LK.szary, pas: LK.a('zloty', .35), siw: LK.siatka };

  // harness Pythona: kod + pole `dane` → {out, html, rys, blad} (ten sam tekst liczy też Python na komputerze — XGBoost / LightGBM / CatBoost)
  const PY_CJ = `
def _cj_uruchom(kod, pom):
    import io, contextlib, json, ast
    import numpy as np, pandas as pd
    ns = {'np': np, 'pd': pd}
    if 'plt' in kod or 'sns' in kod:
        try:
            import matplotlib.pyplot as _plt0; _plt0.close('all')
        except Exception:
            pass
    buf = io.StringIO(); blad = None; rys = None; html = None; podp = None
    # 12.12 (pkt 11b-2): kontekst podpowiedzi dla ramki błędu hasła modelu (model-prosty.js → poPolsku(blad, podp)):
    # linia (ostatnia ramka "<co-jesli>" = linijka w edytorze), „Did you mean” Pythona 3.12 w tekście błędu (NameError /
    # AttributeError), klucz (KeyError → najbliższa kolumna / klucz), param (nieznany parametr modelu → najbliższy z sygnatury),
    # wart (InvalidParameterError z listą napisów → najbliższy napis)
    def _cj_podpowiedz(e, ns, blad):
        import traceback, difflib, re, inspect
        k = {}
        tb = e.__traceback__
        while tb is not None:
            if tb.tb_frame.f_code.co_filename == '<co-jesli>': k['linia'] = tb.tb_lineno
            tb = tb.tb_next
        if isinstance(e, (NameError, AttributeError)):
            t = ''.join(traceback.TracebackException(type(e), e, e.__traceback__).format_exception_only()).strip()
            if t.startswith(type(e).__name__ + ':'): blad = t
        bliski = lambda s, kand: (difflib.get_close_matches(s, [c for c in dict.fromkeys(kand) if c != s], n=1, cutoff=0.6) or [None])[0]
        if isinstance(e, KeyError):
            m = re.match(r"KeyError: (?:'(?:Column not found: )?([^'\\n]*)'|\\"\\[(.*?)\\] not in index\\")\\s*$", blad)
            if m:
                szukane = [m.group(1)] if m.group(1) is not None else re.findall(r"'([^']*)'", m.group(2))
                kand = []
                for _n, _v in list(ns.items()):
                    if _n.startswith('_'): continue
                    try:
                        if isinstance(_v, pd.DataFrame): kand += [str(c) for c in _v.columns]
                        elif isinstance(_v, dict): kand += [str(c) for c in list(_v)[:500]]
                    except Exception: pass
                bez = lambda t: ' '.join(t.split())
                for s in szukane:
                    for r, f in (('spacje', bez), ('litery', str.lower), ('spacje i litery', lambda t: bez(t).lower())):
                        c = next((c for c in kand if c != s and f(c) == f(s)), None)
                        if c: k['klucz'] = {'szukany': s, 'n': c, 'r': r}; break
                    if 'klucz' not in k:
                        c = next((c for c in kand if len(s) >= 3 and re.split(r'[_\\s]', c.lower())[0] == s.lower() and c != s), None)   # cena → cena_tys
                        if c: k['klucz'] = {'szukany': s, 'n': c, 'r': 'poczatek'}; break
                        c = bliski(s, kand)
                        if c: k['klucz'] = {'szukany': s, 'n': c, 'r': 'literowka'}
                    if 'klucz' in k: break
        m = re.match(r"TypeError: (\\w+)(?:\\.__init__)?\\(\\) got an unexpected keyword argument '(\\w+)'", blad)
        if m:
            obj = ns.get(m.group(1))
            if inspect.isclass(obj):
                try:
                    c = bliski(m.group(2), [p for p in inspect.signature(obj).parameters if p not in ('self', 'args', 'kwargs')])
                    if c: k['param'] = c
                except Exception: pass
        # sklearn sprawdza parametry dopiero w fit — linijka błędu to fit, a winna jest linijka „param=” w nawiasie modelu
        m = re.match(r"InvalidParameterError: The '(\\w+)' parameter", blad)
        if m:
            for i, l in enumerate(kod.split('\\n'), 1):
                if re.search(r'\\b' + m.group(1) + r'\\s*=(?!=)', l): k['linia'] = i; break
        m = re.match(r"InvalidParameterError: The '\\w+' parameter of \\w+ must be .*?a str among \\{([^}]*)\\}.*Got '([^']*)' instead", blad, re.S)
        if m:
            c = bliski(m.group(2), re.findall(r"'([^']*)'", m.group(1)))
            if c: k['wart'] = c
        return blad, (k or None)
    try:
        with contextlib.redirect_stdout(buf):
            t = ast.parse(kod); last = None
            if t.body and isinstance(t.body[-1], ast.Expr):
                last = ast.Expression(t.body.pop().value); ast.fix_missing_locations(last)
            exec(compile(t, '<co-jesli>', 'exec'), ns)
            if last is not None:
                v = eval(compile(last, '<co-jesli>', 'eval'), ns)
                if isinstance(v, (pd.DataFrame, pd.Series)):
                    tab = v.to_frame(name=v.name if v.name is not None else 'wynik') if isinstance(v, pd.Series) else v
                    _fmt = lambda x: (f'{x:.4f}'.rstrip('0').rstrip('.') if abs(x) < 1e6 else f'{x:.4g}')
                    html = tab.to_html(max_rows=20, border=0, classes='dataframe', float_format=_fmt, na_rep='NaN')
                elif v is not None: print(repr(v))
    except Exception as e:
        blad = type(e).__name__ + ': ' + str(e)
        try:
            blad, podp = _cj_podpowiedz(e, ns, blad)
        except Exception:
            pass
    # 30.09: wykresy matplotlib/seaborn → obrazek PNG w panelu
    if 'plt' in kod or 'sns' in kod:
        try:
            import matplotlib.pyplot as _plt, base64 as _b64
            if _plt.get_fignums():
                _buf = io.BytesIO()
                _plt.gcf().savefig(_buf, format='png', dpi=80, bbox_inches='tight', facecolor='white')
                _plt.close('all')
                html = (html or '') + '<img class="cj-obraz" alt="wykres" src="data:image/png;base64,' + _b64.b64encode(_buf.getvalue()).decode() + '">'
        except Exception:
            pass
    ns['_blad'] = blad
    def _tab(df, tytul=None, skresl=None, grupy=None, wyroznij=None, indeks=True):
        d = df.to_frame() if isinstance(df, pd.Series) else df
        def kom(x):
            try:
                if pd.isna(x): return None
            except Exception: pass
            if hasattr(x, 'item'): x = x.item()
            return round(x, 3) if isinstance(x, float) else (x if isinstance(x, (int, str, bool)) else str(x))
        return {'tytul': tytul, 'kolumny': [str(k) for k in d.columns], 'wiersze': [[kom(x) for x in r] for r in d.itertuples(index=False)],
                'indeks': [str(i) for i in d.index] if indeks else None, 'skresl': list(skresl or []), 'grupy': list(grupy) if grupy is not None else None, 'wyroznij': list(wyroznij or [])}
    ns['_tab'] = _tab
    if pom:
        try:
            with contextlib.redirect_stdout(io.StringIO()):
                exec(pom, ns)
            rys = ns.get('_rys')
        except Exception:
            rys = None
    def _cz(o):   # 3a (02.11): inf / nan → tekst — JSON.parse w przeglądarce nie zna Infinity / NaN (panel by się wywrócił)
        if isinstance(o, dict): return {k: _cz(v) for k, v in o.items()}
        if isinstance(o, (list, tuple)): return [_cz(v) for v in o]
        if hasattr(o, 'tolist') and not isinstance(o, str): return _cz(o.tolist())
        if isinstance(o, float) and o != o: return 'nan'
        if isinstance(o, float) and o in (float('inf'), float('-inf')): return 'inf' if o > 0 else '-inf'
        return o
    rys = _cz(rys)
    def _d(o):
        if hasattr(o, 'tolist'): return o.tolist()
        if hasattr(o, 'item'): return o.item()
        return str(o)
    return json.dumps({'out': buf.getvalue().rstrip(), 'html': html, 'rys': rys, 'blad': blad, 'podp': podp}, default=_d)
`;
  let pyFn = null, kolejka = Promise.resolve();
  async function py() {
    if (pyFn) return pyFn;
    const p = await (typeof pyodideReadyPromise !== 'undefined' ? pyodideReadyPromise : window.pyodideReadyPromise);
    if (!p) throw new Error(window.JEZYK ? window.JEZYK.T('Python nie wystartował', true) : 'Python nie wystartował');
    await p.runPythonAsync(PY_CJ);
    pyFn = p.globals.get('_cj_uruchom');
    return pyFn;
  }
  // ---------- 29.11: XGBoost / LightGBM / CatBoost (nie ma ich w Pyodide) ----------
  // sterowanie.gotowe = [[wartości kontrolek w kolejności `kontrolki`], {out, html, rys, blad}] — wyniki policzone wcześniej prawdziwą
  // biblioteką (skrypt _dev/narzedzia/testy/model-prosty-boosting/). Kod z pokręteł = klucz; inny kod → Python na komputerze (START), inaczej komunikat.
  // 29.11: to samo dla Keras / TensorFlow / PyTorch (uproszczone hasła sieci — wyniki pokręteł policzone prawdziwym Keras)
  const RE_OBCE = /^\s*(?:import|from)\s+(xgboost|lightgbm|catboost|keras|tensorflow|torch|gensim|transformers|datasets|umap|prophet|mlflow|gymnasium|stable_baselines3)\b|\b(fetch_20newsgroups)\b/m;   // 18.12 (RL): + gymnasium, stable-baselines3; 15.12: + biblioteki NLP (nowe treści); 16.12: + umap-learn, prophet, mlflow
  const NAZWA_OBCE = { xgboost: 'XGBoost', lightgbm: 'LightGBM', catboost: 'CatBoost', keras: 'Keras', tensorflow: 'TensorFlow', torch: 'PyTorch', gensim: 'gensim', transformers: 'Transformers', datasets: 'Hugging Face datasets', umap: 'umap-learn', prophet: 'Prophet', mlflow: 'MLflow', gymnasium: 'Gymnasium', stable_baselines3: 'Stable-Baselines3', fetch_20newsgroups: 'fetch_20newsgroups (pobieranie zbioru)' };   // 16.12: zbiór z internetu — przeglądarka go nie pobierze, gotowe wyniki
  const normKod = k => String(k).replace(/\r/g, '').split('\n').map(l => l.replace(/\s+$/, '')).join('\n').trim();
  let gotoweIdx = null, gotoweIle = -1;
  const plikiGotowe = {};   // sterowanie.gotowe_plik (data/gotowe/<id>.js) → Promise wczytania
  function wczytajGotowe() {
    const pl = [];
    Object.keys(window).filter(k => /^CELLS/.test(k) && Array.isArray(window[k])).forEach(k => window[k].forEach(c => {
      const f = c && c.sterowanie && c.sterowanie.gotowe_plik;
      if (!f || plikiGotowe[f]) return;
      plikiGotowe[f] = new Promise(ok => { const s = document.createElement('script'); s.src = f + '?v=' + (window.BUILD_V || ''); s.onload = s.onerror = () => ok(); document.head.appendChild(s); });
      pl.push(plikiGotowe[f]);
    }));
    return Promise.all(Object.values(plikiGotowe)).then(() => { gotoweIdx = null; return pl.length; });
  }
  function gotoweDla(kod) {
    const wszystkie = Object.keys(window).filter(k => /^CELLS/.test(k) && Array.isArray(window[k]));
    const ile = wszystkie.reduce((a, k) => a + window[k].length, 0);
    if (!gotoweIdx || ile !== gotoweIle) {   // nowa zakładka dociągnięta → indeks od nowa
      gotoweIdx = {}; gotoweIle = ile;
      wszystkie.forEach(k => window[k].forEach(c => {
        const st = c && c.sterowanie, G = st && (st.gotowe ? st : st.gotowe_plik && (window.GOTOWE_WYNIKI || {})[c.id]); if (!G || !G.gotowe) return;
        // EN (runda 15): kod hasła po angielsku = polski z mapą _nazwy (szablon już zmieniony w komórce, wartości z przycisków i inne_kody — tutaj)
        const mapa = enMapa(c.id), zn = s => mapa ? window.JEZYK.zmienNazwy(String(s), mapa) : s;
        G.gotowe.forEach(([w, r]) => {
          const stan = {}; st.kontrolki.forEach((kt, i) => { stan[kt.param] = zn(w[i]); });
          const kod0 = czysty(st.szablon, stan), wpis = { r, id: c.id };
          gotoweIdx[normKod(kod0)] = wpis;
          // 15.12: edytor pokazuje kod po formatujKod (format 12.12 pakuje np. model.compile(...) w 1 linijkę) — ten sam wynik także pod kluczem kodu z edytora
          [undefined, st.k2_max].forEach(m => { try { const f = normKod(formatujKod(kod0, m).join('\n')); if (!gotoweIdx[f]) gotoweIdx[f] = wpis; } catch (e) { /* szablon nie do sformatowania — zostaje klucz surowy */ } });
        });
        (G.gotowe_inne || []).forEach(([k, r]) => { gotoweIdx[normKod(zn(k))] = { r, id: c.id }; });   // „📊 Na danych: …” (inne_kody) — też policzone wcześniej
      }));
    }
    return gotoweIdx[normKod(kod)] || null;
  }
  // EN (runda 15): mapa nazw hasła (_nazwy z nakładki) i tłumaczenie gotowego wyniku — wydruk tą samą mapą co kod (te same słowa
  // w print), napisy z rysunku (opis, osie, miara) i wydruku spoza mapy — słownik data/en/ui-model-prosty.js (EN_WYNIKI: teksty + wzorce)
  function enMapa(id) {
    if (!(window.JEZYK && window.JEZYK.en)) return null;
    const n = (window.EN_NAKLADKI || {})[id];
    return n && n._nazwy && Object.keys(n._nazwy).length ? n._nazwy : null;
  }
  function enTekst(s) {
    if (typeof s !== 'string' || !s) return s;
    const W = window.EN_WYNIKI || {}, tk = W.teksty || {};
    if (Object.prototype.hasOwnProperty.call(tk, s)) return tk[s];
    let w = s;
    (W.wzorce || []).forEach(p => { w = w.replace(new RegExp(p[0], 'g'), p[1]); });
    return w;
  }
  function enWynik(r, id) {
    if (r && typeof r.html_en === 'string') { if (window.JEZYK && window.JEZYK.en) r.html = r.html_en; delete r.html_en; }   // 16.12: gotowy wykres matplotlib w wersji EN
    if (r && r.rys_en) { if (window.JEZYK && window.JEZYK.en) r.rys = r.rys_en; delete r.rys_en; }   // 18.12 (RL, agent 1): gotowy rysunek z pola `dane` po angielsku (liczony kodem EN)
    if (!(window.JEZYK && window.JEZYK.en) || !r) return r;
    const mapa = id && enMapa(id);
    if (mapa && typeof r.blad === 'string') r.blad = r.blad.replace(/'([^'\n]*)'/g, (m, x) => "'" + window.JEZYK.zmienNazwy(x, mapa) + "'");   // błąd z gotowych: nazwy z kodu w cudzysłowie (['nie' 'tak'])
    if (typeof r.out === 'string') r.out = r.out.split('\n').map(l => enTekst(mapa ? window.JEZYK.zmienNazwy(l, mapa) : l)).join('\n');
    const y = r.rys;
    if (y && typeof y === 'object') {
      ['opis', 'miara'].forEach(k => { if (typeof y[k] === 'string') y[k] = enTekst(y[k]); });
      if (Array.isArray(y.teksty) && mapa) y.teksty = y.teksty.map(([z, p, q, u]) => [window.JEZYK.zmienNazwy(z, mapa), p, q].concat(Array.isArray(u) ? [u] : []));   // 15.12: słowa tekstów (Embedding) z _nazwy
      if (Array.isArray(y.osie)) y.osie = y.osie.map(enTekst);
      else if (y.osie && typeof y.osie === 'object') Object.keys(y.osie).forEach(k => { y.osie[k] = enTekst(y.osie[k]); });
    }
    return r;
  }
  const _cjL = (pl, en) => (window.JEZYK && window.JEZYK.en) ? en : pl;   // EN (runda 15): komunikaty bibliotek spoza przeglądarki
  async function uruchomObce(kod, pom, bib) {
    let g = gotoweDla(kod);
    if (!g && await wczytajGotowe()) g = gotoweDla(kod);   // pierwsze liczenie: dociągnij pliki data/gotowe/*.js haseł z tej zakładki
    if (g) {
      await new Promise(ok => setTimeout(ok, 60));
      const r = enWynik(JSON.parse(JSON.stringify(Object.assign({ gotowe: true }, g.r))), g.id);
      // mapa tła zapisana krótko: k = klasa, p = pewność (0–35 → 0–1), po jednym znaku base-36 na punkt siatki
      const m = r.rys && r.rys.mapa;
      if (m && typeof m.k === 'string') m.k = [...m.k].map(z => parseInt(z, 36));
      if (m && typeof m.p === 'string') m.p = [...m.p].map(z => Math.round(parseInt(z, 36) / 35 * 100) / 100);
      return r;
    }
    const U = window.UruchomUMnie, st = U && U.stan;
    if (st && st[bib === 'fetch_20newsgroups' ? 'sklearn' : bib] && !U.brakuje(kod).length) {   // 16.12: też wersje (stary gensim, Trainer bez accelerate) — inaczej od razu Colab, kod u siebie nie pada   // START-Kompendium + biblioteka na komputerze → ten sam harness co w przeglądarce, wynik po znaczniku
      const prog = PY_CJ + '\nprint("\\n@@CJ@@" + _cj_uruchom(' + JSON.stringify(kod) + ', ' + JSON.stringify(pom || '') + '))\n';
      let d;
      try { d = await U.uruchomKod(prog); }
      catch (e) { return { out: '', html: '', rys: { bez_rysunku: true }, blad: _cjL('Brak połączenia z Pythonem na komputerze — czy okno START-Kompendium jest otwarte?', 'No connection to Python on your computer — is the START-Kompendium window open?'), obce: bib }; }
      const i = (d.wyjscie || '').lastIndexOf('@@CJ@@');
      if (i >= 0) { const r = JSON.parse(d.wyjscie.slice(i + 6)); r.u_mnie = true; return r; }
      return { out: '', html: '', rys: { bez_rysunku: true }, blad: d.przerwane || (d.bledy || _cjL('Python na komputerze nic nie zwrócił', 'Python on your computer returned nothing')).trim().split('\n').slice(-1)[0], obce: bib };
    }
    if (st && U.tylkoColab && U.tylkoColab(kod)) return { out: '', html: '', rys: { bez_rysunku: true }, obce: bib,
      blad: 'BrakWPrzegladarce: ' + _cjL('Gotowe wyniki są tylko dla ustawień z pokręteł i pułapek. Zmieniony kod z gensim policzy Google Colab — na Pythonie ' + st.python + ' gensim się nie instaluje. Kliknij „📋 Kopiuj kod i otwórz Colab” niżej.',
        'Saved results exist only for the settings of the controls and pitfalls. Changed code with gensim runs in Google Colab — gensim does not install on Python ' + st.python + '. Click "📋 Copy code and open Colab" below.') };
    return { out: '', html: '', rys: { bez_rysunku: true }, obce: bib,
      blad: 'BrakWPrzegladarce: ' + _cjL(NAZWA_OBCE[bib] + ' nie działa w przeglądarce. Gotowe wyniki są tylko dla ustawień z pokręteł i pułapek — zmieniony kod policzy Python na Twoim komputerze: '
        + (st ? 'zainstaluj / zaktualizuj biblioteki przyciskiem pod wynikiem' : 'otwórz stronę przez START-Kompendium') + ' albo bez instalowania kliknij „📋 Kopiuj kod i otwórz Colab” niżej.',
        NAZWA_OBCE[bib] + ' does not run in the browser. Saved results exist only for the settings of the controls and pitfalls — changed code is computed by Python on your computer: '
        + (st ? 'install / update the libraries with the button under the result' : 'open the page through START-Kompendium') + ', or without installing click "📋 Copy code and open Colab" below.') };
  }
  function uruchom(kod, pom) {
    const ob = String(kod).match(RE_OBCE);
    if (ob) { const pr = kolejka.then(() => uruchomObce(kod, pom, ob[1] || ob[2])); kolejka = pr.catch(() => {}); return pr; }
    const pr = kolejka.then(async () => {
      if (typeof zapewnijPakietyDlaKodu === 'function') {   // scikit-learn / statsmodels / zbiory — raz, przy pierwszym panelu, który ich używa
        const p = await (typeof pyodideReadyPromise !== 'undefined' ? pyodideReadyPromise : window.pyodideReadyPromise);
        if (p) await zapewnijPakietyDlaKodu(p, kod + '\n' + (pom || ''));
      }
      return enWynik(JSON.parse(await (await py())(kod, pom || '')), null);
    });
    kolejka = pr.catch(() => {}); return pr;
  }

  // ---------- RYSUNKI ----------
  // Rozsuwanie etykiet (9.10): szacowana szerokość tekstu; piętra dla etykiet, które by na siebie weszły
  // (poziomo — kolejna idzie piętro wyżej); rozsuwanie w pionie z minimalnym odstępem (etykiety linii z prawej).
  const szerTxt = (t, fs) => String(t).length * fs * 0.56;
  function pietra(et, odst) {   // et: [{a, b, pomin}] (lewy/prawy brzeg) → numer piętra dla każdej etykiety
    const zaj = [], wyn = et.map(() => 0);
    et.map((e, i) => i).filter(i => !et[i].pomin).sort((i, j) => et[i].a - et[j].a).forEach(i => {
      const a = et[i].a - odst, b = et[i].b + odst; let p = 0;
      while ((zaj[p] || []).some(([c, d]) => a < d && b > c)) p++;
      (zaj[p] = zaj[p] || []).push([a, b]); wyn[i] = p;
    });
    return wyn;
  }
  function rozsunPion(ys, odst, lo, hi) {   // ys → nowe y (min. odstęp odst, w granicach lo..hi)
    const idx = ys.map((y, i) => i).sort((i, j) => ys[i] - ys[j]), out = ys.map(y => Math.max(lo, Math.min(hi, y)));
    for (let k = 1; k < idx.length; k++) if (out[idx[k]] - out[idx[k - 1]] < odst) out[idx[k]] = out[idx[k - 1]] + odst;
    if (idx.length && out[idx[idx.length - 1]] > hi) {
      out[idx[idx.length - 1]] = hi;
      for (let k = idx.length - 2; k >= 0; k--) if (out[idx[k + 1]] - out[idx[k]] < odst) out[idx[k]] = out[idx[k + 1]] - odst;
    }
    return out;
  }
  // 21.12 (telefon): ekran węższy niż 600 px → rysunki układane pod szerokość ekranu (cjSzerEkranu ≈ miejsce na rysunek w panelu)
  const cjWaski = () => window.innerWidth < 600;
  const cjSzerEkranu = () => Math.max(240, Math.min(600, window.innerWidth) - 135);   // 393 px ekranu → ~258 px na rysunek (zmierzone)
  // szeroki rysunek na telefonie: nie zmniejszać poniżej 80% (napisy nieczytelne) — wtedy przewijanie w bok
  function cjDopasujWaski(rys, sv) {
    if (!cjWaski() || !sv || sv.tagName !== 'svg') return;
    const W = +sv.getAttribute('width') || 0, dost = rys.clientWidth || cjSzerEkranu();
    if (W > dost / 0.8) { sv.style.maxWidth = 'none'; sv.style.width = Math.round(W * 0.8) + 'px'; rys.style.overflowX = 'auto'; rys.classList.add('cj-rys-przewin'); }
    else { sv.style.maxWidth = ''; sv.style.width = ''; rys.style.overflowX = ''; rys.classList.remove('cj-rys-przewin'); }
  }
  function svg(w, h, opis) { return el('svg', { width: w, height: h, viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': opis || 'rysunek' }); }
  // Rysunek „tabela” (pandas/SQL): kilka tabel obok siebie; wiersze skreślone, grupy w kolorach, wyróżnione kolumny, NaN/None na czerwono.
  const GRUPY = ['#f3e3bf', '#d8e6ee', '#dfeadf', '#f1d9d2', '#e6dff0', '#efe7c8'];
  function tabelaHtml(d) {
    const box = document.createElement('div'); box.className = 'cj-tabele';
    (d.tabele || []).forEach(t => {
      const skr = new Set(t.skresl || []), wyr = new Set(t.wyroznij || []);
      const pust = v => v === null || v === undefined || (typeof v === 'number' && isNaN(v)) || v === 'NaN' || v === 'None' || v === 'NaT';
      let h = '<div class="cj-tab">' + (t.tytul ? '<div class="cj-tab-t">' + t.tytul + '</div>' : '') + '<table><tr>' + (t.indeks ? '<th></th>' : '') + t.kolumny.map(k => '<th' + (wyr.has(k) ? ' class="wyr"' : '') + '>' + esc(k) + '</th>').join('') + '</tr>';
      t.wiersze.forEach((w, i) => {
        const g = t.grupy ? t.grupy[i] : null;
        h += '<tr class="' + (skr.has(i) ? 'skr' : '') + '"' + (g !== null && g !== undefined && g >= 0 ? ' style="background:' + GRUPY[g % GRUPY.length] + '"' : '') + '>' + (t.indeks ? '<th>' + esc(t.indeks[i]) + '</th>' : '')
          + w.map((v, j) => '<td class="' + (pust(v) ? 'nan' : '') + (wyr.has(t.kolumny[j]) ? ' wyr' : '') + '">' + (pust(v) ? 'NaN' : esc(v)) + '</td>').join('') + '</tr>';
      });
      box.insertAdjacentHTML('beforeend', h + '</table></div>');
    });
    return box;
  }

  const RYSUNKI = {
    tabela: tabelaHtml,
    // taśma: {rzedy:[{etykieta, komorki:[…], podswietl:[i], zle:[i], grupy:[g], indeksy:bool, ujemne:bool}]}
    tasma(d) {
      const rz = d.rzedy || [], szer = Math.max(...rz.map(r => r.komorki.length), 1);
      // 21.12 (telefon): etykieta rzędu NAD kratkami, kratki na całą szerokość ekranu — inaczej rysunek 520 px malał do ~60%
      const wask = cjWaski(), gora = wask ? 14 : 0, fs = wask ? 14 : 12, fi = wask ? 11 : 9.5;
      const w = wask ? Math.min(46, Math.max(28, (cjSzerEkranu() - 8) / szer)) : Math.min(46, Math.max(24, 460 / szer)), lx = wask ? 4 : 96, rowH = 62 + gora + (wask ? 4 : 0) + (rz.some(r => r.ujemne) ? 8 : 0);   // 21.12 runda 6 (C4): miejsce na drugi rząd indeksów
      const s = svg(lx + szer * w + (wask ? 4 : 10), rz.length * rowH + 6, 'taśma elementów');
      const GR = [LK.a('zloty', .45), LK.a('niebieski', .30), LK.a('zielony', .32), LK.a('czerwony', .25), LK.a('zlotyCiemny', .28)];
      rz.forEach((r, ri) => {
        const y = ri * rowH + 16 + gora;
        if (wask) s.appendChild(el('text', { x: lx + 1, y: y - 5, 'font-size': 12, fill: K.muted }, r.etykieta || ''));
        else s.appendChild(el('text', { x: lx - 8, y: y + 21, 'text-anchor': 'end', 'font-size': 11, fill: K.muted }, r.etykieta || ''));
        r.komorki.forEach((v, i) => {
          const x = lx + i * w, pod = (r.podswietl || []).includes(i), zle = (r.zle || []).includes(i);
          const g = r.grupy ? r.grupy[i] : null;
          s.appendChild(el('rect', { x: x + 1, y, width: w - 2, height: 30, rx: 3, fill: zle ? LK.a('czerwony', .22) : pod ? K.pas : (g !== null && g !== undefined ? GR[g % GR.length] : '#fbf8f0'), stroke: pod ? K.brassD : K.siw }));
          s.appendChild(el('text', { x: x + w / 2, y: y + 20, 'text-anchor': 'middle', 'font-size': fs, fill: zle ? K.rust : K.text, 'text-decoration': zle ? 'line-through' : '' }, String(v).slice(0, 6)));
          if (r.indeksy) s.appendChild(el('text', { x: x + w / 2, y: y + 44, 'text-anchor': 'middle', 'font-size': fi, fill: K.muted }, i));
          if (r.ujemne) s.appendChild(el('text', { x: x + w / 2, y: y + 44 + fi + 7, 'text-anchor': 'middle', 'font-size': fi, fill: '#a0977f' }, i - r.komorki.length));
        });
        if (!r.komorki.length) s.appendChild(el('text', { x: lx, y: y + 20, 'font-size': 12, fill: K.muted }, '(pusto)'));
      });
      return s;
    },
    // dzielenie (23.10): {a, b, op: '/'|'//'|'%'} — rysunek WYBRANEGO operatora:
    //   /  → pasek długości a podzielony na b równych części, każda z wartością a/b;
    //   // → pełne grupy po b (pokolorowane, z numerem) + podpis „N pełne”; reszta szara;
    //   %  → reszta wyróżniona złotym tłem i podpisem „reszta R” (pełne grupy wyblakłe, bez przekreśleń).
    dzielenie(d) {
      const a = d.a, b = d.b, op = d.op, pl = v => String(Math.round(v * 100) / 100).replace('.', ',');
      const n = Math.max(a, 1), w = Math.min(40, Math.max(20, 440 / n)), x0 = 14, W = x0 * 2 + n * w + 60;
      const s = svg(Math.max(W, 520), 132, 'dzielenie ' + a + ' ' + op + ' ' + b);
      const T = (x, y, t, o) => s.appendChild(el('text', Object.assign({ x, y, 'font-size': 12, fill: K.text }, o || {}), t));
      if (b === 0) { T(x0, 40, _cjL('b = 0 → dzielenie przez zero: Python zgłasza ZeroDivisionError', 'b = 0 → division by zero: Python raises ZeroDivisionError'), { fill: K.rust, 'font-weight': 600 }); T(x0, 62, _cjL('(dotyczy /, // i % — żaden z nich nie ma wyniku)', '(applies to /, // and % — none of them has a result)'), { fill: K.muted }); return s; }
      if (a < 0 && b > 0) {   // v92: ujemne a → oś liczbowa: a / b, w dół (//), ucięcie (int), a dla % — odcinek reszty
        const q = Math.floor(a / b), tr = Math.trunc(a / b), r0 = a - q * b, od = lo => 1 - 10 * Math.ceil((1 - lo) / 10);   // zakres o długości 10·k → okrągłe podziałki
        if (op === '%') return RYSUNKI.os({ min: od(q * b - 1), max: 1, przedzial: [q * b, a], punkty: [{ x: q * b, et: q + '·' + b + ' = ' + q * b, kolor: K.blue }, { x: a, et: 'a = ' + a + _cjL(' (reszta ', ' (remainder ') + r0 + ')', kolor: K.rust }] });
        const pk = [{ x: a / b, et: a + ' / ' + b + ' = ' + pl(a / b), kolor: K.muted }, { x: q, et: '// → ' + q, kolor: K.moss }];
        if (tr !== q) pk.push({ x: tr, et: 'int() → ' + tr, kolor: K.blue });
        return RYSUNKI.os({ min: od(q - 1), max: 1, punkty: pk });
      }
      if (a < 0 || a > 40) { T(x0, 40, a + ' ' + op + ' ' + b + _cjL(' — rysunek pokazuje tylko a od 0 do 40', ' — the picture shows only a from 0 to 40'), { fill: K.muted }); return s; }
      const pelne = Math.floor(a / b), r = a % b, y = 22, hh = 30;
      if (a === 0) T(x0, y + 20, _cjL('0 elementów', '0 items') + ' → 0 / b = 0, 0 // b = 0, 0 % b = 0', { fill: K.muted });
      const GR = [LK.a('niebieski', .30), LK.a('zielony', .32)];
      for (let i = 0; i < a; i++) {
        const g = Math.floor(i / b), wReszcie = g >= pelne, x = x0 + i * w;
        let fill = '#fbf8f0', stroke = K.siw;
        if (op === '//') fill = wReszcie ? '#efeadf' : GR[g % 2];
        if (op === '%') { fill = wReszcie ? K.pas : '#f4f0e6'; stroke = wReszcie ? K.brassD : K.siw; }
        if (op === '/') fill = '#f4f0e6';
        s.appendChild(el('rect', { x: x + 1, y, width: w - 2, height: hh, rx: 3, fill, stroke, 'stroke-width': (op === '%' && wReszcie) ? 1.6 : 1 }));
        T(x + w / 2, y + 20, String(i + 1), { 'text-anchor': 'middle', fill: (op === '%' && !wReszcie) ? K.muted : K.text });
      }
      const yb = y + hh + 10;
      if (op === '/') {
        const cz = a * w / b;
        for (let j = 0; j < b && a > 0; j++) {
          const x = x0 + j * cz;
          s.appendChild(el('rect', { x: x + 1, y: yb, width: cz - 2, height: 26, rx: 3, fill: j % 2 ? LK.a('zloty', .45) : LK.a('zloty', .25), stroke: K.brassD }));
          if (cz >= 26) T(x + cz / 2, yb + 17, pl(a / b), { 'text-anchor': 'middle', 'font-size': cz >= 34 ? 12 : 10 });
        }
        T(x0, yb + 50, a + ' / ' + b + ' = ' + pl(a / b) + ' — ' + b + _cjL((b === 1 ? ' równa część' : (b % 10 >= 2 && b % 10 <= 4 && (b % 100 < 12 || b % 100 > 14)) ? ' równe części' : ' równych części') + ' (wynik zawsze float)', (b === 1 ? ' equal part' : ' equal parts') + ' (the result is always a float)'), { 'font-weight': 600 });
      } else if (op === '//') {
        for (let g = 0; g < pelne; g++) {
          const xa = x0 + g * b * w + 2, xb = x0 + (g + 1) * b * w - 2;
          s.appendChild(el('path', { d: `M${xa} ${yb} v6 H${xb} v-6`, fill: 'none', stroke: K.blue, 'stroke-width': 1.5 }));
          T((xa + xb) / 2, yb + 20, _cjL('grupa ', 'group ') + (g + 1), { 'text-anchor': 'middle', 'font-size': 10.5, fill: K.blue });
        }
        T(x0, yb + 50, a + ' // ' + b + ' = ' + pelne + ' — ' + pelne + _cjL((pelne === 1 ? ' pełna grupa' : (pelne % 10 >= 2 && pelne % 10 <= 4 && (pelne % 100 < 12 || pelne % 100 > 14)) ? ' pełne grupy' : ' pełnych grup') + ' po ' + b + (r ? ' (szare nie tworzą pełnej grupy)' : ''), (pelne === 1 ? ' full group' : ' full groups') + ' of ' + b + (r ? ' (the grey ones do not make a full group)' : '')), { 'font-weight': 600 });
      } else {
        if (r > 0) {
          const xa = x0 + pelne * b * w + 2, xb = x0 + a * w - 2;
          s.appendChild(el('path', { d: `M${xa} ${yb} v6 H${xb} v-6`, fill: 'none', stroke: K.brassD, 'stroke-width': 1.8 }));
          T((xa + xb) / 2, yb + 20, _cjL('reszta ', 'remainder ') + r, { 'text-anchor': 'middle', 'font-size': 11, fill: K.brassD, 'font-weight': 600 });
        }
        T(x0, yb + 50, a + ' % ' + b + ' = ' + r + (r ? _cjL(' — tyle zostaje po ułożeniu pełnych grup po ', ' — this is what is left after making full groups of ') + b : _cjL(' — nic nie zostaje: ' + a + ' dzieli się przez ' + b + ' bez reszty', ' — nothing is left: ' + a + ' divides by ' + b + ' with no remainder')), { 'font-weight': 600 });
      }
      return s;
    },
    // siatka: {dane:[[…]], pasma:'kolumny'|'wiersze'|'calosc', podswietl:[[i,j]], wynik:[…], etw:[…], etk:[…]}
    siatka(d) {
      const D = d.dane || [[]], R = D.length, C = D[0].length, w = Math.min(56, 360 / Math.max(C, 1)), h = Math.min(36, 220 / Math.max(R, 1));
      const x0 = d.etw ? 70 : 12, y0 = d.etk ? 22 : 8;
      const s = svg(x0 + C * w + 90, y0 + R * h + (d.pasma === 'kolumny' ? 44 : 12), 'siatka tablicy');
      if (d.etk) d.etk.forEach((t, j) => s.appendChild(el('text', { x: x0 + j * w + w / 2, y: y0 - 8, 'text-anchor': 'middle', 'font-size': 10.5, fill: K.muted }, t)));
      if (d.etw) d.etw.forEach((t, i) => s.appendChild(el('text', { x: x0 - 8, y: y0 + i * h + h / 2 + 4, 'text-anchor': 'end', 'font-size': 10.5, fill: K.muted }, t)));
      const pas = (x, y, ww, hh) => s.appendChild(el('rect', { x: x + 3, y: y + 3, width: ww - 6, height: hh - 6, rx: 5, fill: K.pas, stroke: K.brassD }));
      if (d.pasma === 'kolumny') for (let j = 0; j < C; j++) pas(x0 + j * w, y0, w, R * h);
      if (d.pasma === 'wiersze') for (let i = 0; i < R; i++) pas(x0, y0 + i * h, C * w, h);
      if (d.pasma === 'calosc') pas(x0, y0, C * w, R * h);
      const pod = new Set((d.podswietl || []).map(p => p.join(',')));
      D.forEach((r, i) => r.forEach((v, j) => {
        s.appendChild(el('rect', { x: x0 + j * w, y: y0 + i * h, width: w, height: h, fill: pod.has(i + ',' + j) ? K.pas : 'none', stroke: K.siw }));
        s.appendChild(el('text', { x: x0 + j * w + w / 2, y: y0 + i * h + h / 2 + 4, 'text-anchor': 'middle', 'font-size': 12, fill: K.text }, String(v).slice(0, 7)));
      }));
      const wy = { fill: K.moss, 'font-size': 13, 'font-weight': 600, 'text-anchor': 'middle' };
      if (d.wynik && d.pasma === 'kolumny') d.wynik.forEach((v, j) => s.appendChild(el('text', { ...wy, x: x0 + j * w + w / 2, y: y0 + R * h + 28 }, '↓ ' + v)));
      if (d.wynik && d.pasma === 'wiersze') d.wynik.forEach((v, i) => s.appendChild(el('text', { ...wy, x: x0 + C * w + 40, y: y0 + i * h + h / 2 + 4 }, '→ ' + v)));
      if (d.wynik && d.pasma === 'calosc') s.appendChild(el('text', { ...wy, x: x0 + C * w + 40, y: y0 + R * h / 2 + 4 }, '→ ' + d.wynik[0]));
      return s;
    },
    // histogram: {l:[…], g:[…], linie:[{x, etykieta, kolor}], pasmo:[a,b], czerwone_ponizej}
    histogram(d) {
      const W = 460, H = 140, X0 = 20, g = d.g, gmin = g[0], gmax = g[g.length - 1];
      const px = v => X0 + (v - gmin) / (gmax - gmin) * W, maks = Math.max(...d.l, 1), bw = W / d.l.length;
      // etykiety linii: przy prawym brzegu przesunięte w lewo, nachodzące → piętro wyżej (cały wykres schodzi niżej)
      const ety = (d.linie || []).map(l => { const w = l.etykieta ? szerTxt(l.etykieta, 10) : 0; const a = Math.min(px(l.x) + 3, W + 38 - w); return { a, b: a + w, pomin: !l.etykieta }; });
      const pi = pietra(ety, 4), dod = 12 * Math.max(0, ...pi);
      const B = 170 + dod, s = svg(W + 40, 200 + dod, 'histogram');
      if (d.pasmo) s.appendChild(el('rect', { x: px(d.pasmo[0]), y: B - H - 8, width: Math.max(1, px(d.pasmo[1]) - px(d.pasmo[0])), height: H + 8, fill: LK.a('niebieski', .13) }));
      d.l.forEach((c, i) => { const hh = c / maks * H; s.appendChild(el('rect', { x: X0 + i * bw + 1, y: B - hh, width: Math.max(1, bw - 2), height: hh, fill: (d.czerwone_ponizej !== undefined && d.czerwone_ponizej !== null && g[i + 1] <= d.czerwone_ponizej) ? K.rust : K.brass })); });
      s.appendChild(el('line', { x1: X0, y1: B, x2: X0 + W, y2: B, stroke: '#8f8676' }));
      (d.linie || []).forEach((l, li) => { s.appendChild(el('line', { x1: px(l.x), y1: B + 2, x2: px(l.x), y2: B - H - 8, stroke: l.kolor || '#2d3345', 'stroke-width': 1.5, 'stroke-dasharray': l.kreski ? '3 3' : '' })); if (l.etykieta) s.appendChild(el('text', { x: ety[li].a, y: B - H - 10 - 12 * pi[li], 'font-size': 10, fill: l.kolor || K.text }, l.etykieta)); });
      const n = 5; for (let i = 0; i <= n; i++) { const v = gmin + (gmax - gmin) * i / n; s.appendChild(el('text', { x: px(v), y: B + 15, 'text-anchor': 'middle', 'font-size': 10, fill: K.muted }, +v.toFixed(Math.abs(gmax - gmin) < 10 ? 1 : 0))); }
      return s;
    },
    // venn: {a:[…], b:[…], wynik:[…], eta, etb}
    venn(d) {
      const s = svg(360, 190, 'diagram Venna'), A = new Set(d.a.map(String)), Bs = new Set(d.b.map(String)), W = new Set((d.wynik || []).map(String));
      const tylkoA = [...A].filter(x => !Bs.has(x)), oba = [...A].filter(x => Bs.has(x)), tylkoB = [...Bs].filter(x => !A.has(x));
      const obszar = (cx, xs) => xs.forEach((x, i) => s.appendChild(el('text', { x: cx, y: 70 + i * 18 - (xs.length - 1) * 6, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': W.has(x) ? 700 : 400, fill: W.has(x) ? K.moss : '#a0977f' }, x)));
      s.appendChild(el('circle', { cx: 135, cy: 95, r: 72, fill: LK.a('zloty', .14), stroke: K.brassD }));
      s.appendChild(el('circle', { cx: 225, cy: 95, r: 72, fill: LK.a('niebieski', .12), stroke: K.blue }));
      s.appendChild(el('text', { x: 90, y: 18, 'font-size': 12, fill: K.brassD }, d.eta || 'a'));
      s.appendChild(el('text', { x: 258, y: 18, 'font-size': 12, fill: K.blue }, d.etb || 'b'));
      obszar(100, tylkoA); obszar(180, oba); obszar(260, tylkoB);
      return s;
    },
    // galezie: {galezie:[…], aktywne:[i], pominiete:[i]}
    galezie(d) {
      const g = d.galezie || [], s = svg(420, g.length * 40 + 8, 'ścieżka wykonania');
      g.forEach((t, i) => {
        const akt = (d.aktywne || []).includes(i), y = i * 40 + 4;
        s.appendChild(el('rect', { x: 20, y, width: 380, height: 30, rx: 4, fill: akt ? K.pas : '#fbf8f0', stroke: akt ? K.brassD : K.siw }));
        s.appendChild(el('text', { x: 34, y: y + 20, 'font-size': 12.5, fill: akt ? K.text : '#a0977f', 'font-weight': akt ? 600 : 400 }, (akt ? '▶ ' : '   ') + t));
      });
      return s;
    },
    // drzewo: {wezly:[{id, et, rodzic, wynik}]}
    drzewo(d) {
      const W = d.wezly || [], dzieci = {}; W.forEach(n => { (dzieci[n.rodzic] = dzieci[n.rodzic] || []).push(n); });
      const pos = {}; let liscie = 0, glebMax = 0;
      const ukl = (n, gl) => { glebMax = Math.max(glebMax, gl); const dz = dzieci[n.id] || []; if (!dz.length) { pos[n.id] = [liscie++, gl]; return; } dz.forEach(c => ukl(c, gl + 1)); const xs = dz.map(c => pos[c.id][0]); pos[n.id] = [(Math.min(...xs) + Math.max(...xs)) / 2, gl]; };
      (dzieci[null] || dzieci['None'] || []).forEach(r => ukl(r, 0));
      const sx = Math.min(64, 480 / Math.max(liscie, 1)), sy = 44, s = svg(Math.max(liscie * sx + 20, 200), glebMax * sy + 40, 'drzewo wywołań');
      const P = id => [10 + pos[id][0] * sx + sx / 2, 18 + pos[id][1] * sy];
      W.forEach(n => { if (n.rodzic !== null && n.rodzic !== 'None' && pos[n.rodzic]) { const [x1, y1] = P(n.rodzic), [x2, y2] = P(n.id); s.appendChild(el('line', { x1, y1, x2, y2, stroke: K.siw })); } });
      W.forEach(n => { const [x, y] = P(n.id); s.appendChild(el('rect', { x: x - sx / 2 + 3, y: y - 11, width: sx - 6, height: 22, rx: 4, fill: '#fbf8f0', stroke: K.brassD })); s.appendChild(el('text', { x, y: y + 4, 'text-anchor': 'middle', 'font-size': 10.5, fill: K.text }, n.et)); });
      return s;
    },
    // krzywa: {punkty:[[x,y(,kolor)]], linie:[{xy:[[x,y]], kolor, etykieta}], znacznik:[x,y], osie:{x,y}}
    krzywa(d) {
      // 21.12 runda 5: dużo / długie etykiety linii (np. „wyjście: losowo (0.5)”) → legenda POD wykresem (wychodziła za prawą krawędź);
      // osie:{x, y} → podpisy osi (FPR / TPR)
      const zEt = (d.linie || []).filter(l => l.etykieta && l.xy.length);
      const legPod = zEt.length > 2 || zEt.some(l => String(l.etykieta).length > 11);
      const os = d.osie || {}, OX = os.y ? 14 : 0, OY = os.x ? 14 : 0, LEG = legPod ? Math.ceil(zEt.length / 2) * 15 + 6 : 0;
      const W = 420, H = 170, X0 = 34 + OX, Y0 = 10, s = svg(X0 + W + (legPod ? 14 : 76), H + 40 + OY + LEG, 'wykres');
      const all = [...(d.punkty || []), ...(d.linie || []).flatMap(l => l.xy), ...(d.znacznik ? [d.znacznik] : [])];
      let [x1, x2] = [Math.min(...all.map(p => p[0])), Math.max(...all.map(p => p[0]))], [y1, y2] = [Math.min(...all.map(p => p[1])), Math.max(...all.map(p => p[1]))];
      if (d.zakres_y) [y1, y2] = d.zakres_y; if (x2 === x1) x2 = x1 + 1; if (y2 === y1) y2 = y1 + 1;
      const px = v => X0 + (v - x1) / (x2 - x1) * W, pyy = v => Y0 + H - (Math.max(y1, Math.min(y2, v)) - y1) / (y2 - y1) * H;
      s.appendChild(el('line', { x1: X0, y1: Y0 + H, x2: X0 + W, y2: Y0 + H, stroke: '#b9ae97' }));
      s.appendChild(el('line', { x1: X0, y1: Y0, x2: X0, y2: Y0 + H, stroke: '#b9ae97' }));
      s.appendChild(el('text', { x: X0 - 4, y: Y0 + 8, 'text-anchor': 'end', 'font-size': 9.5, fill: K.muted }, +y2.toFixed(2)));
      s.appendChild(el('text', { x: X0 - 4, y: Y0 + H, 'text-anchor': 'end', 'font-size': 9.5, fill: K.muted }, +y1.toFixed(2)));
      s.appendChild(el('text', { x: X0, y: Y0 + H + 14, 'font-size': 9.5, fill: K.muted }, +x1.toFixed(2)));
      s.appendChild(el('text', { x: X0 + W, y: Y0 + H + 14, 'text-anchor': 'end', 'font-size': 9.5, fill: K.muted }, +x2.toFixed(2)));
      (d.linie || []).forEach(l => s.appendChild(el('path', Object.assign({ d: l.xy.map((p, k) => (k ? 'L' : 'M') + px(p[0]).toFixed(1) + ' ' + pyy(p[1]).toFixed(1)).join(' '), fill: 'none', stroke: l.kolor || K.brassD, 'stroke-width': l.kreska ? 1.5 : 2 }, l.kreska ? { 'stroke-dasharray': '5 4', opacity: 0.8 } : {}))));
      (d.punkty || []).forEach(p => s.appendChild(el('circle', { cx: px(p[0]), cy: pyy(p[1]), r: 3.5, fill: p[2] || K.blue })));   // [x, y, kolor?]
      if (d.znacznik) s.appendChild(el('circle', { cx: px(d.znacznik[0]), cy: pyy(d.znacznik[1]), r: 5, fill: K.rust }));
      if (os.x) s.appendChild(el('text', { x: X0 + W / 2, y: Y0 + H + 16 + OY, 'text-anchor': 'middle', 'font-size': 10, fill: K.muted }, os.x));
      if (os.y) s.appendChild(el('text', { x: 11, y: Y0 + H / 2, 'text-anchor': 'middle', 'font-size': 10, fill: K.muted, transform: 'rotate(-90 11 ' + (Y0 + H / 2) + ')' }, os.y));
      if (legPod) {   // dwie kolumny: kreska w kolorze linii + napis
        const yL = Y0 + H + 34 + OY;
        zEt.forEach((l, i) => {
          const x = X0 + (i % 2) * (W / 2), y = yL + Math.floor(i / 2) * 15;
          s.appendChild(el('line', Object.assign({ x1: x, y1: y - 4, x2: x + 18, y2: y - 4, stroke: l.kolor || K.brassD, 'stroke-width': 2 }, l.kreska ? { 'stroke-dasharray': '4 3' } : {})));
          s.appendChild(el('text', { x: x + 24, y, 'font-size': 10, fill: l.kolor || K.brassD }, l.etykieta));
        });
        return s;
      }
      // etykiety linii NA KOŃCU (nad kropkami), odsunięte od znaczników i rozsunięte w pionie (min. 12 px)
      const ys = rozsunPion(zEt.map(l => pyy(l.xy[l.xy.length - 1][1]) + 4), 12, Y0 + 8, Y0 + H + 26);
      zEt.forEach((l, i) => s.appendChild(el('text', { x: X0 + W + 9, y: ys[i], 'font-size': 10, fill: l.kolor || K.brassD }, l.etykieta)));
      return s;
    },
    // plansza (RL, 18.12): {plansza:['SFFF', …], wartosci:[V na pole], q:[[Q lewo, dół, prawo, góra] na pole] (opcja: pełna tabela Q), strzalki:[ruch 0–3 albo -1], droga:[pola], krzywa:{punkty:[[x, y]], x, y}}
    // pole: kolor = wartość (zielony), strzałka = najlepszy ruch, złota ramka = droga bez losowania; H = przerębel, G = cel (★), S = start
    // (RL, agent 2 — SARSA na klifie): C = klif (czerwone pole); wartości ujemne → kolor od najmniejszej do największej; krzywa.zakres = [y min, y max] (bez %)
    plansza(d) {
      // 20.12 (Marcin: liczby w polach nieczytelne): większe pola i czcionka 12; szeroka plansza → krzywa POD planszą (rysunek nie jest pomniejszany)
      const P = d.plansza || [], R = P.length, C = R ? P[0].length : 0, B = d.q ? 112 : Math.max(52, Math.min(64, Math.floor(650 / Math.max(1, C)))), X0 = 8, Y0 = 8, V = d.wartosci || [], FT = 12;
      const maks = Math.max(1e-9, ...V.map(v => Math.abs(v))), kr = d.krzywa, KW = kr ? 260 : 0, pod = kr && C * B > 300;
      const Vz = V.filter((v, i) => v && !'CGH'.includes((P[Math.floor(i / C)] || '')[i % C])), vMin = Math.min(0, ...Vz), vMax = Math.max(vMin + 1e-9, ...Vz), ujemne = vMin < 0;
      const s = svg(pod ? Math.max(X0 + C * B + 10, KW + 80) : X0 + C * B + (kr ? KW + 80 : 10), pod ? Y0 + R * B + 215 : Math.max(Y0 + R * B + 10, kr ? 215 : 0), 'plansza');
      const STR = ['←', '↓', '→', '↑'], droga = new Set(d.droga || []);
      for (let w = 0; w < R; w++) for (let k = 0; k < C; k++) {
        const i = w * C + k, lit = P[w][k], x = X0 + k * B, y = Y0 + w * B, v = V[i] || 0;
        const tlo = lit === 'H' ? LK.a('niebieski', .55) : lit === 'C' ? LK.a('czerwony', .45) : ujemne && v < 0 ? LK.a('zielony', .08 + .55 * (v - vMin) / (vMax - vMin)) : v > 0 ? LK.a('zielony', .08 + .55 * v / maks) : '#fbf8f0';
        s.appendChild(el('rect', { x: x + 1, y: y + 1, width: B - 2, height: B - 2, rx: 4, fill: tlo, stroke: droga.has(i) ? K.brassD : K.siw, 'stroke-width': droga.has(i) ? 3 : 1 }));
        if (lit === 'H') s.appendChild(el('ellipse', { cx: x + B / 2, cy: y + B / 2, rx: B * .3, ry: B * .18, fill: LK.a('niebieski', .9) }));
        if (lit === 'G') s.appendChild(el('text', { x: x + B / 2, y: y + B / 2 + 10, 'text-anchor': 'middle', 'font-size': 30, fill: K.brass }, '★'));
        else if (lit !== 'H' && lit !== 'C' && (d.strzalki || [])[i] >= 0) s.appendChild(el('text', { x: x + B / 2, y: y + (d.q ? B / 2 + 8 : B / 2 + 4), 'text-anchor': 'middle', 'font-size': d.q ? 22 : 24, fill: K.text }, STR[d.strzalki[i]]));
        if (lit === 'S') s.appendChild(el('text', { x: x + 5, y: y + 15, 'font-size': 13, 'font-weight': 'bold', fill: K.brassD }, 'S'));
        const fq = q => q > 0 && q < 0.01 ? q.toFixed(3) : Math.abs(q) >= 10 ? q.toFixed(1) : q.toFixed(2);
        if (d.q && lit !== 'H' && lit !== 'G') {   // pełna tabela Q: liczba każdego ruchu przy jego krawędzi (lewo, dół, prawo, góra), najlepsza pogrubiona
          const q = d.q[i] || [], naj = Math.max(...q), poz = [[x + 5, y + B / 2 + 4, 'start'], [x + B / 2, y + B - 7, 'middle'], [x + B - 5, y + B / 2 + 4, 'end'], [x + B / 2, y + 16, 'middle']];
          q.forEach((v, r) => s.appendChild(el('text', { x: poz[r][0], y: poz[r][1], 'text-anchor': poz[r][2], 'font-size': FT, 'font-weight': v === naj && v > 0 ? 'bold' : 'normal', fill: v === naj && v > 0 ? K.text : '#5f5647' }, fq(v))));
        } else if (lit !== 'H' && lit !== 'G' && lit !== 'C') s.appendChild(el('text', { x: x + B / 2, y: y + B - 8, 'text-anchor': 'middle', 'font-size': FT, fill: '#5f5647' }, fq(v)));
      }
      if (kr && (kr.punkty || []).length) {
        const L = pod ? X0 + 46 : X0 + C * B + 56, T = pod ? Y0 + R * B + 30 : 22, W = KW - 20, H = 150, pk = kr.punkty, xm = Math.max(...pk.map(p => p[0]), 1);
        const [ya, yb] = kr.zakres || [0, 100], px = v => L + v / xm * W, pyy = v => T + H - (Math.max(ya, Math.min(yb, v)) - ya) / (yb - ya) * H;
        s.appendChild(el('line', { x1: L, y1: T + H, x2: L + W, y2: T + H, stroke: '#b9ae97' }));
        s.appendChild(el('line', { x1: L, y1: T, x2: L, y2: T + H, stroke: '#b9ae97' }));
        (kr.zakres ? [ya, (ya + yb) / 2, yb] : [0, 50, 100]).forEach(p => s.appendChild(el('text', { x: L - 4, y: pyy(p) + 3, 'text-anchor': 'end', 'font-size': 11, fill: K.muted }, +p.toFixed(1) + (kr.zakres ? '' : '%'))));
        s.appendChild(el('text', { x: L + W, y: T + H + 14, 'text-anchor': 'end', 'font-size': 11, fill: K.muted }, xm));
        s.appendChild(el('text', { x: L, y: T + H + 14, 'font-size': 11, fill: K.muted }, kr.x || ''));
        s.appendChild(el('text', { x: L + 2, y: T - 3, 'font-size': 11.5, fill: K.text }, kr.y || ''));
        s.appendChild(el('path', { d: pk.map((p, j) => (j ? 'L' : 'M') + px(p[0]).toFixed(1) + ' ' + pyy(p[1]).toFixed(1)).join(' '), fill: 'none', stroke: K.moss, 'stroke-width': 2 }));
        pk.forEach(p => s.appendChild(el('circle', { cx: px(p[0]), cy: pyy(p[1]), r: 3, fill: K.moss })));
      }
      return s;
    },
    // bandyta (RL, agent 1, 18.12): {ramiona:[[etykieta, prawdziwa szansa, szacunek, ile razy]], najlepszy, et_prawda, et_szac, et_ile,
    // krzywa:{linie:[{xy:[[x, %]], et}], x, y}} — słupek = szacunek agenta, ciemna kreska = prawdziwa szansa, pod spodem: ile razy wybrana
    bandyta(d) {
      const R = d.ramiona || [], BW = 34, KR = 70, X0 = 30, T = 30, H = 130, kr = d.krzywa, KW = kr ? 250 : 0, XK = X0 + R.length * KR + 34;
      const s = svg(XK + (kr ? KW + 120 : 0), T + H + 62, 'bandyta');
      const py = v => T + H - Math.max(0, Math.min(1, v)) * H, KOL = [K.moss, K.blue];
      s.appendChild(el('line', { x1: X0, y1: T + H, x2: X0 + R.length * KR, y2: T + H, stroke: '#b9ae97' }));
      [0, 0.5, 1].forEach(v => s.appendChild(el('text', { x: X0 - 4, y: py(v) + 3, 'text-anchor': 'end', 'font-size': 9.5, fill: K.muted }, v)));
      s.appendChild(el('rect', { x: X0, y: 4, width: 10, height: 10, fill: K.brass, rx: 2 }));
      s.appendChild(el('text', { x: X0 + 14, y: 13, 'font-size': 10, fill: K.text }, d.et_szac || ''));
      s.appendChild(el('line', { x1: X0 + 130, y1: 9, x2: X0 + 146, y2: 9, stroke: K.text, 'stroke-width': 3 }));
      s.appendChild(el('text', { x: X0 + 150, y: 13, 'font-size': 10, fill: K.text }, d.et_prawda || ''));
      R.forEach(([et, prawda, szac, ile], i) => {
        const x = X0 + i * KR + (KR - BW) / 2, naj = i === d.najlepszy;
        s.appendChild(el('rect', { x, y: py(szac), width: BW, height: T + H - py(szac), fill: naj ? K.moss : K.brass, opacity: ile ? 0.85 : 0.25, rx: 2 }));
        s.appendChild(el('line', { x1: x - 5, y1: py(prawda), x2: x + BW + 5, y2: py(prawda), stroke: K.text, 'stroke-width': 3 }));
        s.appendChild(el('text', { x: x + BW / 2, y: py(Math.max(szac, prawda)) - 5, 'text-anchor': 'middle', 'font-size': 10, fill: K.text }, (+szac).toFixed(2)));
        s.appendChild(el('text', { x: x + BW / 2, y: T + H + 14, 'text-anchor': 'middle', 'font-size': 10.5, fill: naj ? K.moss : K.text, 'font-weight': naj ? 'bold' : 'normal' }, et));
        s.appendChild(el('text', { x: x + BW / 2, y: T + H + 28, 'text-anchor': 'middle', 'font-size': 10, fill: K.muted }, ile + '×'));
      });
      s.appendChild(el('text', { x: X0, y: T + H + 44, 'font-size': 9.5, fill: K.muted }, '× = ' + (d.et_ile || '')));
      if (kr && (kr.linie || []).length) {
        const W = KW, xm = Math.max(1, ...kr.linie.flatMap(l => l.xy.map(p => p[0]))), px = v => XK + v / xm * W, pp = v => T + H - v / 100 * H;
        s.appendChild(el('line', { x1: XK, y1: T + H, x2: XK + W, y2: T + H, stroke: '#b9ae97' }));
        s.appendChild(el('line', { x1: XK, y1: T, x2: XK, y2: T + H, stroke: '#b9ae97' }));
        [0, 50, 100].forEach(p => s.appendChild(el('text', { x: XK - 4, y: pp(p) + 3, 'text-anchor': 'end', 'font-size': 9.5, fill: K.muted }, p + '%')));
        s.appendChild(el('text', { x: XK + W, y: T + H + 14, 'text-anchor': 'end', 'font-size': 9.5, fill: K.muted }, xm));
        s.appendChild(el('text', { x: XK, y: T + H + 14, 'font-size': 9.5, fill: K.muted }, kr.x || ''));
        s.appendChild(el('text', { x: XK, y: T - 8, 'font-size': 10, fill: K.text }, kr.y || ''));
        const ys = rozsunPion(kr.linie.map(l => pp(l.xy[l.xy.length - 1][1]) + 4), 12, T + 6, T + H + 10);
        kr.linie.forEach((l, j) => {
          s.appendChild(el('path', { d: l.xy.map((p, k) => (k ? 'L' : 'M') + px(p[0]).toFixed(1) + ' ' + pp(p[1]).toFixed(1)).join(' '), fill: 'none', stroke: KOL[j % 2], 'stroke-width': 2 }));
          l.xy.forEach(p => s.appendChild(el('circle', { cx: px(p[0]), cy: pp(p[1]), r: 2.5, fill: KOL[j % 2] })));
          s.appendChild(el('text', { x: XK + W + 8, y: ys[j], 'font-size': 10, fill: KOL[j % 2] }, l.et || ''));
        });
      }
      return s;
    },
    // wektory: {wektory:[{x,y,kolor,et}], wielokat:[[x,y]], zakres}
    wektory(d) {
      const R = d.zakres || 5, S = 200, s = svg(S + 20, S + 20, 'wektory'), c = S / 2 + 10, sc = S / 2 / R;
      const P = (x, y) => [c + x * sc, c - y * sc];
      s.appendChild(el('line', { x1: 10, y1: c, x2: S + 10, y2: c, stroke: K.siw })); s.appendChild(el('line', { x1: c, y1: 10, x2: c, y2: S + 10, stroke: K.siw }));
      if (d.wielokat) s.appendChild(el('path', { d: d.wielokat.map((p, i) => (i ? 'L' : 'M') + P(p[0], p[1]).join(' ')).join(' ') + 'Z', fill: LK.a('niebieski', .12), stroke: K.blue }));
      (d.wektory || []).forEach(v => { const [x, y] = P(v.x, v.y); s.appendChild(el('line', { x1: c, y1: c, x2: x, y2: y, stroke: v.kolor || K.brassD, 'stroke-width': 2.5 })); s.appendChild(el('circle', { cx: x, cy: y, r: 3.5, fill: v.kolor || K.brassD })); if (v.et) s.appendChild(el('text', { x: x + 5, y: y - 5, 'font-size': 11, fill: v.kolor || K.brassD }, v.et)); });
      return s;
    },
    // os: {min, max, punkty:[{x, et, kolor}], przedzial:[a,b]}
    os(d) {
      const W = 440, X0 = 20, px = v => X0 + (v - d.min) / (d.max - d.min) * W;
      // etykiety punktów: środek przy brzegu dosunięty do środka, nachodzące → piętro wyżej (oś schodzi niżej, gdy pięter > 3)
      const pk = d.punkty || [], ety = pk.map(p => { const w = szerTxt(p.et || '', 10.5), c = Math.max(w / 2 + 2, Math.min(W + 38 - w / 2, px(p.x))); return { c, a: c - w / 2, b: c + w / 2, pomin: p.et === undefined || p.et === '' }; });
      const pi = pietra(ety, 6), y = Math.max(60, 32 + 12 * Math.max(0, ...pi)), s = svg(W + 40, y + 40, 'oś liczbowa');
      if (d.przedzial) s.appendChild(el('rect', { x: px(d.przedzial[0]), y: y - 10, width: Math.max(2, px(d.przedzial[1]) - px(d.przedzial[0])), height: 20, fill: K.pas, stroke: K.brassD, rx: 3 }));
      s.appendChild(el('line', { x1: X0, y1: y, x2: X0 + W, y2: y, stroke: '#8f8676' }));
      for (let i = 0; i <= 10; i++) { const v = d.min + (d.max - d.min) * i / 10; s.appendChild(el('line', { x1: px(v), y1: y - 4, x2: px(v), y2: y + 4, stroke: '#8f8676' })); s.appendChild(el('text', { x: px(v), y: y + 20, 'text-anchor': 'middle', 'font-size': 9.5, fill: K.muted }, +v.toFixed(2))); }
      pk.forEach(p => s.appendChild(el('circle', { cx: px(p.x), cy: y, r: 5, fill: p.kolor || K.rust })));
      pk.forEach((p, i) => { if (p.et !== undefined && p.et !== '') s.appendChild(el('text', { x: ety[i].c, y: y - 16 - 12 * pi[i], 'text-anchor': 'middle', 'font-size': 10.5, fill: p.kolor || K.rust }, p.et)); });
      return s;
    },
    // slupki: {slupki:[[et, v, kolor]]}
    slupki(d) {
      // 13.11: długie podpisy łamane na linijki (do ~11 znaków), odstęp słupków wg najdłuższej linijki — podpisy nie nachodzą na siebie
      const b = d.slupki || [], maks = Math.max(...b.map(x => Math.abs(x[1])), 1e-9) * 1.15;
      const lam = et => String(et).split(' ').reduce((a, w) => { const o = a[a.length - 1]; if (o && (o + ' ' + w).length <= 11) a[a.length - 1] = o + ' ' + w; else a.push(w); return a; }, []);
      const pod = b.map(x => lam(x[0])), nl = Math.max(1, ...pod.map(p => p.length)), szer = Math.max(...pod.flat().map(w => w.length), 1) * 6.6 + 10, krok = Math.max(62, szer);
      const s = svg(Math.max(160, b.length * krok + 20), 168 + nl * 13, 'słupki');
      b.forEach(([et, v, kol], i) => { const hh = Math.abs(v) / maks * 120, x = 16 + i * krok + (krok - 62) / 2; s.appendChild(el('rect', { x, y: 150 - hh, width: 44, height: hh, fill: kol || K.brass, rx: 3 })); s.appendChild(el('text', { x: x + 22, y: 144 - hh, 'text-anchor': 'middle', 'font-size': b.length > 6 ? 14 : 11.5, fill: K.text }, +(+v).toFixed(3)));   // 21.12 runda 4: przy wielu słupkach wykres się zmniejsza — większe liczby
        pod[i].forEach((w, j) => s.appendChild(el('text', { x: x + 22, y: 166 + j * 13, 'text-anchor': 'middle', 'font-size': 10.5, fill: K.muted }, w))); });
      return s;
    },
  };

  // ---------- PANEL ----------
  function czysty(szablon, stan) { let t = szablon; for (const k in stan) t = t.split('{' + k + '}').join(stan[k]); return t; }

  // ---------- PORÓWNANIE Z USTAWIENIEM WYJŚCIOWYM (krok 3a, 02.11.2026) ----------
  // Panel zapamiętuje wynik stanu domyślnego; przy każdej zmianie dopisuje „względem wyjścia: X → Y (±%)”.
  // Źródła liczb (w tej kolejności): _rys['porownaj'] = {'nazwa': liczba} z pola `dane`; inaczej wydruk (out) albo tabela (html)
  // — linie o tym samym kształcie (tekst bez liczb) są parowane i porównywane liczba po liczbie.
  const RE_LICZBA = /[-−]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?|\b(?:nan|inf|NaN)\b/g;
  function liniePorownania(r) {
    if (r.out) return r.out.split('\n');
    if (r.html) {   // tabela pandas → wiersze „komórka | komórka” (obrazek wykresu pomijany); regex — działa też poza przeglądarką (testy)
      const odEnc = t => t.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&').trim();
      const w = (r.html.match(/<tr[\s\S]*?<\/tr>/g) || []).map(tr => (tr.match(/<t[hd][^>]*>[\s\S]*?<\/t[hd]>/g) || []).map(odEnc).join(' | '));
      if (w.length) return w;
    }
    // sam wykres bez wydruku → liczby z opisu pod rysunkiem
    if (r.rys && r.rys.opis) return [String(r.rys.opis).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&[a-z]+;/g, '').trim()];
    return [];
  }
  const naLiczbe = s => parseFloat(s.replace('−', '-'));
  function fmtZmiana(a, b, bezProcentu) {
    const A = naLiczbe(a), B = naLiczbe(b);
    let t = esc(a) + ' → <b>' + esc(b) + '</b>';
    if (!bezProcentu && isFinite(A) && isFinite(B) && A !== 0 && A !== B) {
      const p = (B - A) / Math.abs(A) * 100, ap = Math.abs(p);
      const ile = B / A;   // duże zmiany czytelniej jako „× ile razy”
      t += Math.abs(ile) >= 10 ? ' (×' + (Math.abs(ile) >= 100 ? Math.round(ile) : ile.toFixed(1)).toString().replace('-', '−') + ')' : ' (' + (p > 0 ? '+' : '−') + (ap >= 10 ? ap.toFixed(0) : ap.toFixed(1)) + '%)';
    }
    return t;
  }
  function etykietaLiczby(przed) {   // tekst tuż przed liczbą (od poprzedniej liczby / przecinka / kreski)
    const t = przed.split(RE_LICZBA).pop().split(/[|,;]/).pop().replace(/[\[\](){}=:≈]+/g, ' ').replace(/\s+/g, ' ').trim();
    return t.length > 28 ? '…' + (t.slice(-26).replace(/^\S*\s+/, '') || t.slice(-26)) : t;   // 21.12 runda 7: od początku słowa (nie „…ia i odchylenie”)
  }
  // kontrola końcowa (12.12): te same liczby, inny tekst wyniku → pokaż, CO się zmieniło (pierwsza różna linijka),
  // zamiast „wynik taki sam / to nie błąd”. Wartości przestawionych kontrolek (echo w wydruku) nie liczą się jako zmiana.
  function zmianaTekstu(la, lb, domStan, stan, zOpisu) {
    const zm = [];
    if (domStan && stan) for (const k in stan) if (String(stan[k]) !== String(domStan[k]) && String(domStan[k]).length > 1 && String(stan[k]).length > 1) zm.push([String(domStan[k]).replace(/^"|"$/g, ''), String(stan[k]).replace(/^"|"$/g, '')]);
    const bezEcha = (l, i) => zm.reduce((s, z) => s.split(z[i]).join('\u0000'), l);
    const n = Math.max(la.length, lb.length);
    for (let i = 0; i < n; i++) {
      const a = la[i] || '', b = lb[i] || '';
      if (a === b || bezEcha(a, 0) === bezEcha(b, 1)) continue;
      if (zOpisu) return _cjL('zmienił się wykres i jego opis — przeczytaj go pod wykresem', 'the chart and its description changed — read it under the chart');   // 21.12 runda 7: cytat dwóch zdań nic nie mówił
      const skr = s => { s = s.trim(); return s.length > 70 ? s.slice(0, 68) + '…' : s; };
      // 22.12 runda 8: „te same liczby” tylko, gdy liczby w tej linijce naprawdę są te same
      const li = l => (l.match(RE_LICZBA) || []).join(' ');
      return (li(a) === li(b) ? _cjL('te same liczby, ale inny tekst: ', 'the same numbers, but a different text: ') : _cjL('zmienił się wydruk: ', 'the output changed: ')) + '<code>' + esc(skr(a)) + '</code> → <code>' + esc(skr(b)) + '</code>';
    }
    return '';
  }
  // zmiany: domStan/stan — liczby, które są tylko echem przestawionej kontrolki (lr: 0.01 → 0.03), pomijamy
  // obrazek matplotlib z wyniku (base64) — do rozpoznania „liczby te same, wykres inny”
  function obrazWyniku(r) { const m = /base64,([^"]+)/.exec((r && r.html) || ''); return m ? m[1] : ''; }
  const tabWyn = r => !!(r.html && !r.out && /<tr/i.test(r.html));   // wynik = tabela pandas
  // 21.12 runda 7: dwie tabele z innymi kolumnami albo indeksem — nazwać kolumny / indeks, zamiast „te same liczby, ale inny tekst” / „3 → 2”
  function innaTabela(baza, r) {
    if (!baza.html || !tabWyn(r)) return '';
    const la = baza.linie, lb = liniePorownania(r), kol0 = l => l.map(x => x.split(' | ')[0].trim()).join('|');
    return la.length && lb.length && (la[0] !== lb[0] || kol0(la) !== kol0(lb)) ? zmianaKsztaltu(la, lb, true, true) : '';
  }
  function porownanie(baza, r, domStan, stan) {
    if (!baza) return '';
    if (r.blad && !baza.blad) return 'względem wyjścia: ' + _cjL('zamiast wyniku jest <b>błąd</b>', 'instead of a result there is an <b>error</b>');
    if (!r.blad && baza.blad) return 'względem wyjścia: ' + _cjL('na starcie był błąd, teraz kod działa', 'there was an error at the start, now the code works');
    const pa = baza.por, pb = r.rys && r.rys.porownaj;
    if (pa && pb && typeof pa === 'object') {
      const cz = Object.keys(pb).filter(k => k in pa).map(k => {
        const a = String(pa[k]), b = String(pb[k]);
        return a === b ? esc(k) + ': ' + esc(b) + _cjL(' (bez zmian)', ' (no change)') : esc(k) + ': ' + fmtZmiana(a, b);
      });
      if (cz.length) {
        const tk = Object.keys(pb).every(k => !(k in pa) || String(pa[k]) === String(pb[k])) && (innaTabela(baza, r) || zmianaTekstu(baza.linie, liniePorownania(r), domStan, stan, baza.opis && !r.out && !tabWyn(r)));
        return 'względem wyjścia: ' + (tk || cz.join('; '));
      }
    }
    const echo = [];
    if (domStan && stan) for (const k in stan) if (String(stan[k]) !== String(domStan[k])) echo.push([naLiczbe(String(domStan[k])), naLiczbe(String(stan[k]))]);
    const la = baza.linie, lb = liniePorownania(r);
    if (!la.length && !lb.length) return '';
    const tabWy = tabWyn(r), innaTab = innaTabela(baza, r);
    if (innaTab) return 'względem wyjścia: ' + innaTab;
    const ksz = l => l.replace(RE_LICZBA, '#').replace(/\s+/g, '');
    const ile = l => (l.match(RE_LICZBA) || []).length;
    if (la.length === lb.length && la.every((l, i) => ksz(l) === ksz(lb[i]) || (ile(l) === ile(lb[i]) && ile(l) > 0))) {   // ten sam kształt albo tyle samo liczb (zmienił się tylko opis, np. SGD → Adam)
      const skal = [], tab = []; let roznic = 0, opisInny = false;
      la.forEach((l, i) => {
        const na = l.match(RE_LICZBA) || [], nb = lb[i].match(RE_LICZBA) || [];
        const zm = []; let poz = 0;
        const lt = lb[i];   // etykiety z bieżącej linii
        nb.forEach((b, j) => {
          const a = na[j], idx = lt.indexOf(b, poz), et = etykietaLiczby(lt.slice(0, idx)); poz = idx + b.length;
          const A = naLiczbe(a), B = naLiczbe(b);
          if (A === B || (isNaN(A) && isNaN(B) && a === b)) return;
          if (echo.some(e => e[0] === A && e[1] === B)) return;
          zm.push({ et, a, b, bp: !et || ksz(l) !== ksz(lt) || /(^|\W)p$|p.?value/i.test(et) });   // 21.12 runda 5: p-value bez „−100%”   // % tylko przy tej samej wielkości (ten sam kształt linii, liczba z nazwą)
        });
        roznic += zm.length;
        // 21.12 (test na sucho): zdanie z liczbami („najwyższy słupek: 51 osób …”) — liczby z nazwami, nie „3 z 5 liczb”
        const proza = (lt.replace(RE_LICZBA, ' ').match(/\p{L}{3,}/gu) || []).length >= 4;
        // 21.12 runda 2: w zdaniu zmieniły się też słowa (np. „w kolejności z listy” → „posortowane”) — etykieta liczby byłaby urwana i myląca
        if (proza && ksz(l) !== ksz(lt) && zm.length) { opisInny = true; return; }
        if (na.length > 4 && zm.length && !proza) tab.push({ et: etykietaLiczby(lt.slice(0, lt.search(RE_LICZBA))) || _cjL('wartości', 'values'), n: zm.length, z: na.length, p: zm[0] });
        else skal.push(...(proza && na.length > 4 ? zm.slice(0, 1) : zm));   // w zdaniu: tylko pierwsza zmieniona liczba (dalsze etykiety bywają mylące)
      });
      if (!roznic) return 'względem wyjścia: ' + (zmianaTekstu(la, lb, domStan, stan, baza.opis && !r.out && !tabWy) || 'wynik <b>taki sam</b>');
      const opis = z => (z.et ? esc(z.et) + ': ' : '') + fmtZmiana(z.a, z.b, z.bp);
      const cz = skal.slice(0, 4).map(opis);
      const EN = !!(window.JEZYK && window.JEZYK.en);   // 18.12: składany napis — bez tłumaczenia przez ui.js
      if (skal.length > 4) cz.push(EN ? 'and ' + (skal.length - 4) + ' more ' + (skal.length - 4 === 1 ? 'number' : 'numbers') : 'i jeszcze ' + (skal.length - 4) + ' ' + (skal.length - 4 === 1 ? 'liczba' : [2, 3, 4].includes((skal.length - 4) % 10) && ![12, 13, 14].includes((skal.length - 4) % 100) ? 'liczby' : 'liczb'));
      if (opisInny) cz.push(_cjL('zmienił się opis wyniku — przeczytaj go pod wykresem', 'the description of the result changed — read it under the chart'));
      tab.slice(0, 2).forEach(t => cz.push(esc(t.et) + (EN ? ': changed <b>' + t.n + '</b> of ' + t.z + ' numbers (e.g. ' : ': zmieniło się <b>' + t.n + '</b> z ' + t.z + ' liczb (np. ') + fmtZmiana(t.p.a, t.p.b, t.p.bp) + ')'));
      return 'względem wyjścia: ' + cz.join('; ');
    }
    const tabB = tabWy, opisB = !r.out && !tabB;   // opisB: liczby z opisu pod wykresem — nowy opis i tak widać pod rysunkiem
    const ks = (baza.opis || opisB || (KSZTALT_PROBKA.size && !KSZTALT_PROBKA.has(baza.eid))) ? '' : zmianaKsztaltu(la, lb, !!baza.html, tabB);
    if (ks) return 'względem wyjścia: ' + ks;
    const st = la.join(' ').replace(/\s+/g, ' ').trim();
    return st ? 'względem wyjścia: ' + _cjL('na starcie było', 'at the start:') + ' <code>' + esc(st.length > 110 ? st.slice(0, 108) + '…' : st) + '</code>' : '';
  }

  // 20.12 (kontrola końcowa — linijka porównania): wynik zmienił kształt (inna liczba linijek / wierszy / liczb) —
  // zamiast surowego „na starcie było …” krótko, CO się zmieniło: krótki wynik „A → B”; tabela: wiersze, kolumny, indeks,
  // pierwsza zmieniona wartość; dłuższy wydruk: liczba linijek, co doszło / zniknęło, pierwsza zmieniona linijka.
  // Zbiór haseł do próbek kolejnych zmian; pusty = wszystkie panele
  const KSZTALT_PROBKA = new Set();   // 20.12 próbka zaakceptowana („ok a więc idziemy dalej”) — wszystkie panele
  function zmianaKsztaltu(la, lb, tabA, tabB) {
    const skr = (s, n) => { s = String(s).replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
    const kod = (s, n) => '<code>' + esc(skr(s, n || 60)) + '</code>';
    const linijek = k => _cjL(' (+' + k + (k === 1 ? ' linijka)' : (k % 10 >= 2 && k % 10 <= 4 && (k % 100 < 12 || k % 100 > 14)) ? ' linijki)' : ' linijek)'), ' (+' + k + (k === 1 ? ' line)' : ' lines)'));
    const A = la.filter(l => l.trim()), B = lb.filter(l => l.trim());
    if (!A.length || !B.length) return '';
    const ja = A.join(' ').replace(/\s+/g, ' ').trim(), jb = B.join(' ').replace(/\s+/g, ' ').trim();
    if (ja === jb) return '';
    // 21.12 runda 2: wiersze tabel („a | b | c”) sklejone w linijkę są nieczytelne — przy tabeli, której nie da się porównać
    // komórka po komórce (np. dwie tabele po apply), tylko liczba wierszy i odesłanie do tabeli pod spodem
    const zTabeli = (tabA || tabB) && A.concat(B).some(l => l.includes(' | '));   // 22.12 runda 8: „ | ” w zwykłym print() to nie tabela
    if (zTabeli && !(tabA && tabB)) return (A.length !== B.length ? _cjL('wierszy tabeli: ', 'table rows: ') + A.length + ' → <b>' + B.length + '</b>; ' : '')
      + _cjL('tabela wyniku jest inna — porównaj ją z tabelą na starcie', 'the result table is different — compare it with the starting table');
    // 1) krótki wynik — całość: było → jest
    if (ja.length <= 60 && jb.length <= 60 && !zTabeli) return kod(ja) + ' → ' + kod(jb);
    const cz = [];
    if (tabA && tabB) {   // 2) tabela pandas: wiersz 0 = nagłówek, kolumna 0 = indeks
      const kom = l => l.split(' | ').map(x => x.trim());
      // nagłówek pandas bywa kilkuwierszowy: drugi poziom kolumn (pierwsza komórka pusta) i wiersz z nazwą indeksu (reszta pusta) —
      // ostatni wiersz kolumn zostaje nagłówkiem, wiersze nagłówka nie liczą się jako wiersze danych
      const naglowek = t => { let i = 1; while (i < t.length && (t[i][0] === '' || t[i].slice(1).every(x => x === ''))) i++; return [t[i - 1][0] === '' || i === 1 ? t[i - 1] : t[0], ...t.slice(i)].map((w, j) => j ? w : w.map((x, k) => k ? x : '')).map((w, j) => j ? w : (t.slice(0, i).reverse().find(r => r.slice(1).some(Boolean)) || w)); };
      const ta = naglowek(A.map(kom)), tb = naglowek(B.map(kom));
      // 21.12 runda 2: inna liczba komórek w wierszu (np. apply dokłada poziom indeksu) — komórek nie da się sparować
      if ((ta[1] || ta[0]).length !== (tb[1] || tb[0]).length) return (ta.length !== tb.length ? _cjL('wierszy tabeli: ', 'table rows: ') + (ta.length - 1) + ' → <b>' + (tb.length - 1) + '</b>; ' : '')
        + _cjL('tabela wyniku ma inny układ — porównaj ją z tabelą na starcie', 'the result table has a different layout — compare it with the starting table');
      const ka = ta[0].slice(1).filter(Boolean), kb = tb[0].slice(1).filter(Boolean);
      const wa = ta.length - 1, wb = tb.length - 1;
      if (wa !== wb) cz.push(_cjL('wierszy: ', 'rows: ') + wa + ' → <b>' + wb + '</b>');
      const doszly = kb.filter(k => !ka.includes(k)), zniknely = ka.filter(k => !kb.includes(k));
      if (doszly.length) cz.push(_cjL('nowe kolumny: ', 'new columns: ') + kod(doszly.join(', '), 50));
      if (zniknely.length) cz.push(_cjL('zniknęły kolumny: ', 'columns gone: ') + kod(zniknely.join(', '), 50));
      if (!doszly.length && !zniknely.length && ka.join('|') !== kb.join('|')) cz.push(_cjL('inna kolejność kolumn: ', 'different column order: ') + kod(kb.join(', '), 50));
      const ia = ta.slice(1).map(w => w[0]), ib = tb.slice(1).map(w => w[0]);
      const n = Math.min(wa, wb);
      const pokaz = (ix, w) => ix.slice(0, 3).join(', ') + (w > 3 ? ', …' : '');
      if (n && ia.slice(0, n).join('|') !== ib.slice(0, n).join('|') && pokaz(ia, wa) !== pokaz(ib, wb)) cz.push(_cjL('indeks: ', 'index: ') + kod(ia.slice(0, 3).join(', ') + (wa > 3 ? ', …' : ''), 30) + ' → ' + kod(ib.slice(0, 3).join(', ') + (wb > 3 ? ', …' : ''), 30));
      if (wa === wb && !cz.length) {   // ten sam kształt, inne wartości (np. NaN zamiast liczb) — pierwsza różna komórka
        for (let i = 1; i <= n && !cz.length; i++) for (let j = 1; j < Math.max(ta[i].length, tb[i].length); j++) {
          const a = ta[i][j] ?? '', b = tb[i][j] ?? '';
          if (a !== b) { cz.push(_cjL('wiersz ', 'row ') + kod(tb[i][0], 20) + ', ' + kod(tb[0][j] || ka[j - 1] || '', 20) + ': ' + kod(a, 25) + ' → ' + kod(b, 25)); break; }
        }
      }
      if (cz.length && wa === wb && !doszly.length && !zniknely.length && ia.join('|') === ib.join('|')) return cz.join('; ');
      if (cz.length) return cz.join('; ');
    }
    // 3) wydruk: linijki, które doszły / zniknęły (porównanie zbiorów), inaczej pierwsza różna linijka
    const doszlo = B.filter(l => !A.includes(l)), zniklo = A.filter(l => !B.includes(l));
    if (A.length !== B.length) cz.push(_cjL('linijek: ', 'lines: ') + A.length + ' → <b>' + B.length + '</b>');
    if (A.length === B.length && (doszlo.length || zniklo.length)) {   // tyle samo linijek — pary po kolei
      const rozne = A.map((l, i) => [l, B[i]]).filter(([x, y]) => x !== y);
      rozne.slice(0, 2).forEach(([x, y]) => cz.push(kod(x, 45) + ' → ' + kod(y, 45)));
      if (rozne.length > 2) cz.push(_cjL('i jeszcze ', 'and ') + linijek(rozne.length - 2).replace(/[ ()+]/g, ' ').replace(/\s+/g, ' ').trim());
    } else {
      if (doszlo.length) cz.push(_cjL('doszło: ', 'added: ') + kod(doszlo[0], 50) + (doszlo.length > 1 ? linijek(doszlo.length - 1) : ''));
      if (zniklo.length) cz.push(_cjL('zniknęło: ', 'gone: ') + kod(zniklo[0], 50) + (zniklo.length > 1 ? linijek(zniklo.length - 1) : ''));
    }
    if (!doszlo.length && !zniklo.length) cz.push(_cjL('te same linijki w innej kolejności', 'the same lines in a different order'));
    return cz.join('; ');
  }

  // 3a cz. 2: na krzywej przy innym ustawieniu — linia(e) ze stanu wyjściowego szarą kreską „wyjście”, żeby było widać, jak zmienił się kształt
  // (tylko krzywa z ≤ 2 liniami, te same osie; _rys['bez_wyjscia'] = True wyłącza)
  function zWyjsciem(rodzaj, d, w) {
    if (rodzaj !== 'krzywa' || !d || !w || d.bez_wyjscia || w.bez_rysunku || !(w.linie || []).length || w.linie.length > 2 || !(d.linie || []).length) return d;
    if (JSON.stringify(d.osie || null) !== JSON.stringify(w.osie || null)) return d;
    const sz = (window.LAB_KOLORY && window.LAB_KOLORY.szary) || '#8f8676';
    const stare = w.linie.map(l => ({ xy: l.xy, kreska: true, kolor: sz, etykieta: w.linie.length === 1 ? 'wyjście' : 'wyjście: ' + (l.etykieta || '') }));
    return Object.assign({}, d, { linie: [...stare, ...d.linie] });
  }

  // 15.11 „Kod panelu” (próbka v2 zaakceptowana przez Marcina; 16.11 — wszystkie panele): JEDEN blok kodu na dole panelu — cały kod, sformatowany (długie wywołanie po jednym
  // argumencie w linii — w nawiasach Python na to pozwala, kod dalej się uruchamia), zmiany względem startu nałożone kolorem:
  // doszło (zielone), zmieniona wartość (zielona w miejscu zmiany, stara przekreślona), zniknęło (czerwone, przekreślone).
  // Znaczniki i usunięte kawałki nie kopiują się (user-select: none) + przycisk „📋 Kopiuj” = dokładnie kod, który dał wynik.
  // Wykres najwyżej ~1/3 szerszy od prawej kolumny idzie do prawej kolumny (lekko pomniejszony).
  const K2_MAX = 79, K2_WIDOK = 25;   // dłuższe niż 79 znaków → rozbite (pkt 3, 12.12); dłuższy kod → przewijany blok + „pokaż cały”
  function skanPy(t, f, stan) {   // przejście po znakach poza napisami i komentarzem: f(znak, indeks, głębokość nawiasów przed znakiem)
    stan = stan || { gl: 0, nap: null }; stan.kom = false;   // stan.nap przechodzi między liniami (napis """…""" na kilka linii)
    for (let i = 0; i < t.length; i++) { const z = t[i];
      if (stan.nap) { if (z === '\\') i++; else if (t.startsWith(stan.nap, i)) { i += stan.nap.length - 1; stan.nap = null; } continue; }
      if (z === '#') { stan.kom = true; break; }
      if (z === '"' || z === "'") { stan.nap = t.startsWith(z.repeat(3), i) ? z.repeat(3) : z; i += stan.nap.length - 1; continue; }
      if (f(z, i, stan.gl) === false) return stan.gl;
      if ('([{'.includes(z)) stan.gl++; else if (')]}'.includes(z)) stan.gl--; }
    if (stan.nap && stan.nap.length === 1) stan.nap = null;   // zwykły napis nie przechodzi do następnej linii
    return stan.gl;
  }
  function bezPrzecinkaNaKoncu(s) {   // "[1, 2,]" → "[1, 2]" po złączeniu linii; "(a,)" (krotka 1-elementowa) zostaje
    const stos = [], usun = [];
    skanPy(s, (z, i) => {
      if ('([{'.includes(z)) stos.push({ z, przec: 0, ost: -1 });
      else if (')]}'.includes(z)) { const g = stos.pop(); if (g && g.ost >= 0 && !s.slice(g.ost + 1, i).trim() && (z !== ')' || g.przec > 1)) usun.push(g.ost); }
      else if (z === ',' && stos.length) { const g = stos[stos.length - 1]; g.przec++; g.ost = i; }
    });
    let w = s; for (const i of usun.sort((a, b) => b - a)) w = w.slice(0, i) + w.slice(i + 1).replace(/^\s+(?=[)\]}])/, '');
    return w;
  }
  function logiczneLinie(kod) {   // instrukcja rozpisana na kilka linii (w nawiasach) → jedna linia logiczna;
    // z komentarzem albo napisem na kilka linii w środku — zostaje tak, jak jest (bezpiecznie)
    const wyn = [], stan = { gl: 0, nap: null }; let bie = [], ryzyko = false;
    for (const l of kod.split('\n')) {
      const wNapisie = !!stan.nap;
      bie.push(l); skanPy(l, () => {}, stan);
      if (wNapisie || stan.nap || stan.kom) ryzyko = true;
      if (stan.gl <= 0 && !stan.nap) {
        if (bie.length === 1 || ryzyko) wyn.push(...bie.map((x, j) => ryzyko ? { l: x, napis: true } : x));
        else { const raz = bie.reduce((acc, x) => { const t = x.trim(); return acc + (/[([{]$/.test(acc) || /^[)\]}]/.test(t) ? '' : ' ') + t; });
          wyn.push({ l: bezPrzecinkaNaKoncu(raz), orig: bie.slice() }); }
        bie = []; ryzyko = false; stan.gl = 0;
      }
    }
    wyn.push(...bie);
    return wyn;
  }
  // 12.12 (kontrola końcowa pkt 3 — jeden format kodu): rozbijane TYLKO linijki dłuższe niż K2_MAX (79 znaków, jak PEP 8), jednakowo we wszystkich panelach
  // (dawne sterowanie.k2_max pomijane). Kolejność: 1) jedyny argument to lista / słownik → listy prostych wartości (liczby, krótkie napisy) zawijane ciasno,
  // po kilka w linijce; inne (warstwy, kolumny słownika) — po elemencie w linijce; 2) wszystkie argumenty mieszczą się w jednej linijce pod spodem → f( / a, b, c / );
  // 3) dopiero gdy i to za długie — po argumencie w linijce (za długi argument rozbijany tak samo, rekurencyjnie).
  function podziel(s) {   // przecinki na zerowym poziomie nawiasów → elementy (bez pustych)
    const el = []; let o = 0, wierzch = '';
    skanPy(s, (z, i, gl) => { if (gl === 0) wierzch += z; if (gl === 0 && z === ',') { el.push(s.slice(o, i).trim()); o = i + 1; } });
    if (/\b(for|lambda)\b/.test(wierzch)) return [s.trim()];   // wyrażenie z „for … in” / lambda — przecinki należą do niego, nie dzielić
    el.push(s.slice(o).trim());
    return el.filter(x => x);
  }
  const prosta = x => /^[-+]?(\d[\d_]*\.?\d*|\.\d+)(e[-+]?\d+)?j?$/i.test(x) || /^(None|True|False|np\.nan)$/.test(x) || /^(['"])[^'"]{0,24}\1$/.test(x);
  function zawin(el, wn, lim) {   // ciasno: "a, b, c," po tyle, ile się zmieści w linijce
    const out = []; let bie = '';
    for (const x of el) { const k = (bie ? bie + ' ' : wn) + x + ','; if (bie && k.length > lim) { out.push(bie); bie = wn + x + ','; } else bie = k; }
    if (bie) out.push(bie);
    return out;
  }
  function kolekcja(x, wn, lim, ogon) {   // "[a, b]" / "{k: v}" / "nazwa=[a, b]" za długie → linie (null, gdy to nie kolekcja z 2+ elementami); ogon — znaki za nawiasem
    const m = x.match(/^(\w+\s*=\s*)?([\[{(])([\s\S]*)([\]})])$/);
    if (!m || '[{('.indexOf(m[2]) !== ']})'.indexOf(m[4])) return null;
    let zle = false; const st = skanPy(m[3], (z, i, gl) => { if (gl < 0) zle = true; });
    const el = podziel(m[3]);
    if (zle || st !== 0 || el.length < 2) return null;
    const w2 = wn + '    ';
    const srodek = el.every(prosta) ? zawin(el, w2, lim) : [].concat(...el.map(y => rozbijLinie(w2 + y, lim, ',')));
    return [wn + (m[1] || '') + m[2], ...srodek, wn + m[4] + ogon];
  }
  function rozbijLinie(l, maxL, ogon) {   // ogon: ',' gdy linia jest argumentem wewnątrz większego wywołania
    ogon = ogon || ''; const lim = K2_MAX;
    if ((l + ogon).length <= lim) return [l + ogon];
    const wn = l.match(/^\s*/)[0];
    const st0 = { gl: 0, nap: null }, gr = []; let otw0 = -1;   // grupy nawiasów na zerowym poziomie; rozbijana najdłuższa (reszta linii — „ogon” za nawiasem)
    skanPy(l, (z, i, gl) => { if (gl === 0 && '([{'.includes(z)) otw0 = i; if (gl === 1 && ')]}'.includes(z) && otw0 >= 0) { gr.push([otw0, i]); otw0 = -1; } }, st0);
    if (st0.kom || st0.nap || st0.gl !== 0 || !gr.length) {   // komentarz w linii / nie da się bezpiecznie — może sama lista / słownik jako argument
      const k = ogon && !st0.kom && !st0.nap && kolekcja(l.trim(), wn, lim, ogon);
      return k || [l + ogon];
    }
    const [otw, zam] = gr.reduce((m, g) => g[1] - g[0] > m[1] - m[0] ? g : m);
    const zn = l[otw], zz = l[zam], glowa = l.slice(0, otw + 1), a2 = podziel(l.slice(otw + 1, zam)), wa = wn + '    ', reszta = l.slice(zam + 1) + ogon;
    if (!a2.length) return [l + ogon];
    if (zn !== '(') {   // [ … ] / { … } — lista, słownik, indeks
      const k = kolekcja(l.slice(otw, zam + 1), wn, lim, reszta);
      return k ? [l.slice(0, otw) + k[0].trim(), ...k.slice(1)] : [l + ogon];
    }
    if (a2.length === 1) {
      const m = a2[0].match(/^([\[{])[\s\S]*([\]}])$/);
      if (m) { const k = kolekcja(a2[0], wn, lim, ')' + reszta); if (k) return [glowa + k[0].trim(), ...k.slice(1)]; }
    }
    const grupa = !/[\w)\]]\s*$/.test(l.slice(0, otw));   // „( … )” bez nazwy funkcji — nawias grupujący: 1 element bez przecinka (inaczej powstałaby krotka)
    const raz = wa + a2.join(', ');
    if (raz.length <= lim || (grupa && a2.length === 1)) return [glowa, raz, wn + zz + reszta];
    return [glowa, ...[].concat(...a2.map(x => rozbijLinie(wa + x, lim, ','))), wn + zz + reszta];
  }
  function formatujKod(kod, maxL) {   // linie w napisie na kilka linii / z komentarzem — bez zmian; złączona instrukcja, której nie da się rozbić w 79 znakach — jak w szablonie
    return [].concat(...logiczneLinie(kod.replace(/\s+$/, '')).map(x => {
      if (typeof x === 'string') return rozbijLinie(x, maxL);
      if (x.napis) return [x.l];
      const r = rozbijLinie(x.l, maxL);
      return r.some(y => y.length > K2_MAX) && !x.orig.some(y => y.length > K2_MAX) ? x.orig : r;
    }));
  }
  function roznicaLinii(a, b) {   // LCS po liniach → [['=',l] | ['+',l] | ['-',l]]
    const n = a.length, m = b.length, d = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) d[i][j] = a[i] === b[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
    const w = []; let i = 0, j = 0;
    while (i < n && j < m) { if (a[i] === b[j]) { w.push(['=', a[i]]); i++; j++; } else if (d[i + 1][j] >= d[i][j + 1]) w.push(['-', a[i++]]); else w.push(['+', b[j++]]); }
    while (i < n) w.push(['-', a[i++]]); while (j < m) w.push(['+', b[j++]]);
    return w;
  }
  function liniaZmiany(st, nw) {   // ta sama linia z inną wartością → wspólny początek/koniec + stara (przekreślona) i nowa (zielona) wartość
    let p = 0; while (p < st.length && p < nw.length && st[p] === nw[p]) p++;
    let k = 0; while (k < st.length - p && k < nw.length - p && st[st.length - 1 - k] === nw[nw.length - 1 - k]) k++;
    const tok = c => /[\w.\-]/.test(c || '');   // granice całych słów / liczb: 0.1 → 0.05 pokazane w całości, nie „0.1̶05”
    while (p > 0 && (tok(st[p - 1]) && (tok(st[p]) || tok(nw[p])))) p--;
    while (k > 0 && (tok(st[st.length - k]) && (tok(st[st.length - k - 1]) || tok(nw[nw.length - k - 1])))) k--;
    return esc(nw.slice(0, p)) + (st.length - p - k > 0 ? '<del>' + esc(st.slice(p, st.length - k)) + '</del>' : '') + '<ins>' + esc(nw.slice(p, nw.length - k)) + '</ins>' + esc(nw.slice(nw.length - k));
  }
  function htmlKodu(szablon, domStan, stan) {   // → { html, kod (do kopiowania), zmian }
    const a = formatujKod(czysty(szablon, domStan)), b = formatujKod(czysty(szablon, stan)), w = roznicaLinii(a, b), out = [];
    let zmian = 0;
    for (let i = 0; i < w.length;) {
      if (w[i][0] === '=') { out.push('<span class="k2-l">' + esc(w[i][1]) + '</span>'); i++; continue; }
      const minus = [], plus = []; while (i < w.length && w[i][0] !== '=') (w[i][0] === '-' ? minus : plus).push(w[i++][1]);
      zmian++;
      if (minus.length === plus.length) plus.forEach((l, j) => out.push('<span class="k2-l k2-zm">' + liniaZmiany(minus[j], l) + '</span>'));
      else { minus.forEach(l => out.push('<span class="k2-l k2-del">' + esc(l) + '</span>')); plus.forEach(l => out.push('<span class="k2-l k2-add">' + esc(l) + '</span>')); }
    }
    return { html: out.join(''), kod: b.join('\n') + '\n', zmian, linii: b.length };
  }
  // 19.11 „jeden kod” (próbka): te same zmiany co htmlKodu, ale jako lista operacji — blok kodu hasła (js/jeden-kod.js) nakłada je na edytor
  function diffKodu(szablon, domStan, stan, maxL) {   // → { kod, ops: [{t:'='|'+'|'-', l} | {t:'zm', st, nw}], zmian }
    const a = formatujKod(czysty(szablon, domStan), maxL), b = formatujKod(czysty(szablon, stan), maxL), w = roznicaLinii(a, b), ops = [];
    let zmian = 0;
    for (let i = 0; i < w.length;) {
      if (w[i][0] === '=') { ops.push({ t: '=', l: w[i][1] }); i++; continue; }
      const minus = [], plus = []; while (i < w.length && w[i][0] !== '=') (w[i][0] === '-' ? minus : plus).push(w[i++][1]);
      zmian++;
      if (minus.length === plus.length) plus.forEach((l, j) => ops.push({ t: 'zm', st: minus[j], nw: l }));
      else { minus.forEach(l => ops.push({ t: '-', l })); plus.forEach(l => ops.push({ t: '+', l })); }
    }
    return { kod: b.join('\n') + '\n', ops, zmian };
  }
  window.CoJesliFormat = { formatujKod, htmlKodu, diffKodu };   // dla testów + jeden-kod.js

  // 15.11 (Marcin, wariant B — wszystkie panele): wynik (wydruk + tabela + obrazek) sam dopasowuje miejsce —
  // mieści się w prawej kolumnie → idzie pod opis (wypełnia puste miejsce); szerszy niż lewa kolumna → na całą szerokość bloku pod obiema kolumnami.
  // Szerokość „naturalna”: wydruk mierzony bez zawijania (white-space: pre), tabela bez ściskania, obrazek w swoim rozmiarze (naturalWidth).
  function szerNaturalna(out, th, wizW) {
    let w = 0;
    if (out.style.display !== 'none' && out.textContent) { const ws = out.style.whiteSpace; out.style.whiteSpace = 'pre'; w = out.scrollWidth; out.style.whiteSpace = ws; }
    [...th.children].forEach(e => {
      if (e.tagName === 'IMG') { const n = e.naturalWidth || 0; w = Math.max(w, n <= wizW * 1.35 ? Math.min(n, wizW - 28) : n); }
      else { e.querySelectorAll && e.querySelectorAll('img').forEach(i => { w = Math.max(w, i.naturalWidth || 0); }); w = Math.max(w, e.scrollWidth || e.offsetWidth || 0); }
    });
    return w;
  }
  function dopasujWynik(box) {
    const out = box.querySelector('.cj-out'), th = box.querySelector('.cj-html'), wiz = box.querySelector('.cj-wiz'), por = box.querySelector('.cj-por');
    if (!out || !th || !wiz || !por) return;
    box.classList.remove('cj-wynik-prawo', 'cj-wynik-szeroki', 'cj-wynik-zawin');
    if (out.parentNode !== box) { por.after(out); out.after(th); }   // powrót na miejsce wyjściowe przed pomiarem
    box._cjSzer = box.clientWidth;
    // obrazek jeszcze się nie wczytał → zmierzyć ponownie po wczytaniu
    th.querySelectorAll('img').forEach(i => { if (!i.complete) i.addEventListener('load', () => dopasujWynik(box), { once: true }); });
    if (getComputedStyle(box).display !== 'grid' || getComputedStyle(wiz).display === 'none') return;   // panel jednokolumnowy
    const szer = szerNaturalna(out, th, wiz.clientWidth);
    if (!szer) return;
    if (szer <= wiz.clientWidth - 28) { wiz.append(out, th); box.classList.add('cj-wynik-prawo'); }
    else if (szer > th.clientWidth + 1) {
      box.classList.add('cj-wynik-szeroki');
      // 16.11: tabela szersza niż cały blok → komórki się zawijają (bez przewijania w bok)
      if (th.scrollWidth > th.clientWidth + 1) box.classList.add('cj-wynik-zawin');
    }
  }
  // zmiana szerokości okna / panelu → ponowne dopasowanie (tylko gdy zmieniła się SZEROKOŚĆ bloku, nie wysokość)
  // 28.11 (Marcin, próbka RF — sterowanie.bloki): panel z OSOBNYCH bloków (pokrętła + pułapki | wynik | wykres | opis),
  // które same układają się w 2 kolumny wg zmierzonej wysokości; układ liczony przy pierwszym wyniku i zmianie szerokości, nie przy każdym przeliczeniu.
  function blokiBuduj(box) {
    const q = s => box.querySelector(s), blok = (kl, ...el) => { const d = document.createElement('div'); d.className = 'cj-b ' + kl; el.forEach(e => e && d.appendChild(e)); return d; };
    const b = { ster: q('.cj-ster'), wynik: blok('cj-b-wynik', q('.cj-stan'), q('.cj-por'), q('.cj-out'), q('.cj-html')), rys: blok('cj-b-rys', q('.cj-rys')), opis: blok('cj-b-opis', q('.cj-opis')) };
    const wiz = q('.cj-wiz'); if (wiz) wiz.remove();
    const kl = document.createElement('div'), kp = document.createElement('div'), dol = document.createElement('div');
    kl.className = 'cj-kol cj-kl'; kp.className = 'cj-kol cj-kp'; dol.className = 'cj-kol cj-dol';
    const rzad = document.createElement('div'); rzad.className = 'cj-kolumny'; rzad.append(kl, kp);
    box.prepend(rzad, dol);
    kl.append(b.rys, b.wynik, b.ster, b.opis);   // przed pierwszym wynikiem: jedna kolumna jak na wąskim ekranie (wynik nad pokrętłami — bez skoku przy pierwszym wyniku)
    box.classList.add('cj-bloki', 'cj-1kol');
    box._bloki = b; box._kol = { kl, kp, dol };
  }
  function blokiUloz(box) {
    const b = box._bloki, k = box._kol; if (!b) return;
    const W = box.clientWidth; box._cjSzer = W;
    // 21.12 test na telefonie: wąsko → wynik i wykres NAD pokrętłami (po ruszeniu suwakiem widać zmianę bez przewijania)
    if (W < 600) { k.kl.append(b.rys, b.wynik, b.ster, b.opis); box.classList.add('cj-1kol'); return; }
    box.classList.remove('cj-1kol');
    const kolW = (W - 14) / 2, sv = b.rys.querySelector('svg');
    const natSz = e => { const s = e.style.width; e.style.width = 'max-content'; const w = e.scrollWidth; e.style.width = s; return w; };
    k.kl.append(b.ster); b.wynik.remove(); b.opis.remove();   // 28.11 (Marcin): najpierw wyjąć wynik i opis, inaczej lewa kolumna mierzy się razem z nimi i wynik ląduje pod wykresem
    k.dol.append(b.rys);   // 29.11: rysunek-tabela (HTML) mierzony jak wynik — szerokość tabeli + odstęp bloku
    const natW = sv ? (parseFloat(sv.getAttribute('width')) || 0) : Math.max((b.rys.querySelector('img') || {}).naturalWidth || 0, ...[...b.rys.querySelectorAll('table, pre')].map(e => natSz(e) + 28));
    // 29.11 (bloki we wszystkich panelach): szeroki wydruk / tabela (pandas, SQL) → pełna szerokość pod kolumnami, przed wykresem
    const out = b.wynik.querySelector('.cj-out'), th = b.wynik.querySelector('.cj-html');
    k.dol.prepend(b.wynik);
    const wynW = Math.max(out && out.style.display !== 'none' && out.textContent ? natSz(out) : 0, ...(th ? [...th.querySelectorAll('table, pre')].map(natSz) : [0]));
    const wynSzeroki = wynW > kolW - 4; if (!wynSzeroki) b.wynik.remove();
    if (natW > kolW * 1.15) {   // szeroki wykres → pełna szerokość pod kolumnami
      // 21.12 runda 5 (tablet): długi opis obok pokręteł spychał wykres ~500 px pod suwaki → jedna kolumna: pokrętła, wynik, wykres, opis
      k.kp.append(b.opis); const opisH = b.opis.offsetHeight; b.opis.remove();
      if (opisH > k.kl.offsetHeight + 40) { k.kl.append(b.rys, b.wynik, b.opis); box.classList.add('cj-1kol'); return; }   // 21.12 runda 6 (C5): wykres zaraz pod pokrętłami
      k.dol.append(b.rys);
    } else k.kp.append(b.rys);
    (wynSzeroki ? [b.opis] : [b.wynik, b.opis]).forEach(e => { (k.kl.offsetHeight <= k.kp.offsetHeight ? k.kl : k.kp).append(e); });   // do krótszej kolumny
  }
  const obserwator = window.ResizeObserver ? new ResizeObserver(wpisy => wpisy.forEach(w => {
    const box = w.target; if (box._cjSzer !== undefined && Math.abs(box.clientWidth - box._cjSzer) > 2) { if (box._bloki) blokiUloz(box); else dopasujWynik(box); }
  })) : null;

  function zbuduj(box, st) {
    const stan = {}, domStan = {};
    let baza = null;
    let html = '<div class="cj-ster"><span class="cj-tytul">Co jeśli…</span>';
    // 21.12 (próbka po teście na sucho): st.widoczne = N → pierwsze N pokręteł na wierzchu, reszta pod „▸ więcej pokręteł”;
    // k.pl = [polski dopisek dla każdej opcji] — mały podpis na przycisku (tylko PL; kod na przycisku bez zmian)
    const ENp = !!(window.JEZYK && window.JEZYK.en), ukryjOd = st.widoczne && st.kontrolki.length > st.widoczne + 1 ? st.widoczne : Infinity;
    st.kontrolki.forEach((k, ki) => {
      stan[k.param] = String(k.wartosc); domStan[k.param] = String(k.wartosc);
      if (ki === ukryjOd) html += `<button type="button" class="cj-wiecej" aria-expanded="false">${ENp ? '▸ more knobs' : '▸ więcej pokręteł'} (${st.kontrolki.length - ukryjOd})</button><span class="cj-wiecej-box" hidden>`;
      if (k.typ === 'suwak') html += `<label class="cj-k"><span class="cj-k-et">${esc(k.etykieta || k.param)}</span> <input type="range" data-p="${k.param}" min="${k.min}" max="${k.max}" step="${k.krok || 1}" value="${k.wartosc}"><span class="cj-w">${esc(k.wartosc)}</span></label>`;
      else html += `<span class="cj-k">${esc(k.etykieta || k.param)} <span class="cj-seg" data-p="${k.param}">` + k.opcje.map((o, oi) => `<button type="button" data-v="${esc(o[1])}" aria-pressed="${String(o[1]) === String(k.wartosc)}">${esc(String(o[0]).replace(/^, (?=\w+=)/, ''))}${!ENp && k.pl && k.pl[oi] ? '<small class="cj-pl">' + esc(k.pl[oi]) + '</small>' : ''}</button>`).join('') + '</span></span>';
    });
    if (ukryjOd < st.kontrolki.length) html += '</span>';
    if (st.pulapki && st.pulapki.length) html += '<span class="cj-pul"><span class="cj-pul-t">⚠ Pułapki:</span>' + st.pulapki.map((p, i) => `<button type="button" data-i="${i}" aria-pressed="false">${esc(p.etykieta)}</button>`).join('') + '</span>';
    // 13.11 (układ paneli): wynik zaraz pod przełącznikami — „względem wyjścia” → wydruk / tabela → rysunek z opisem;
    // 16.11: pod spodem JEDEN blok „Kod panelu” (cały kod, sformatowany, zmiany w kolorze, „📋 Kopiuj”)
    const jk = box.dataset.jk ? document.querySelector('.jk[data-eid="' + box.dataset.eid + '"]') : null;   // 19.11 „jeden kod”: kod w bloku hasła pod panelem
    html += '</div><div class="cj-stan" hidden></div><div class="cj-por" hidden></div><pre class="cj-out"></pre><div class="cj-html"></div><div class="cj-wiz"><div class="cj-rys"></div><div class="cj-opis"></div></div>'
      + (jk ? '' : '<div class="cj-k2"><div class="cj-k2-pasek"><span class="cj-k2-t">Kod panelu</span><span class="cj-k2-leg"></span><button type="button" class="cj-k2-kopiuj">📋 Kopiuj</button></div><pre class="cj-k2-kod"></pre><button type="button" class="cj-k2-rozwin" hidden></button></div>');
    box.innerHTML = html;
    if (st.bloki) blokiBuduj(box);
    if (obserwator) obserwator.observe(box);
    const kb = box.querySelector('.cj-k2-kopiuj');
    if (kb) kb.addEventListener('click', () => { const t = box._k2kod || ''; const ok = () => { kb.textContent = '✓ skopiowane'; setTimeout(() => { kb.textContent = '📋 Kopiuj'; }, 1500); };
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, () => {}); });
    const rb = box.querySelector('.cj-k2-rozwin');
    if (rb) rb.addEventListener('click', () => { const pre = box.querySelector('.cj-k2-kod'); const otw = pre.classList.toggle('cj-k2-caly'); rb.textContent = otw ? '▴ zwiń kod' : '▾ pokaż cały kod (' + box._k2linii + ' linijek)'; });
    const pokazZm = () => {
      box._cjKod = czysty(st.szablon, stan);   // kod, który się uruchamia (testy)
      if (jk && window.JedenKod) { const d = diffKodu(st.szablon, domStan, stan, st.k2_max); box._k2kod = d.kod; window.JedenKod.pokaz(jk, d); return; }
      const k = htmlKodu(st.szablon, domStan, stan), pre = box.querySelector('.cj-k2-kod');
      pre.innerHTML = k.html; box._k2kod = k.kod; box._k2linii = k.linii;
      box.querySelector('.cj-k2-leg').innerHTML = k.zmian ? '<span class="k2-leg-add">doszło / zmienione</span> <span class="k2-leg-del">było</span>' : 'ustawienie wyjściowe — przełącz coś, a zmiany zobaczysz tu w kolorze';
      const rb = box.querySelector('.cj-k2-rozwin');
      if (k.linii > K2_WIDOK) { rb.hidden = false; if (!pre.classList.contains('cj-k2-caly')) { pre.classList.add('cj-k2-dlugi'); rb.textContent = '▾ pokaż cały kod (' + k.linii + ' linijek)'; } }
      const pierwsza = pre.querySelector('.k2-zm, .k2-add, .k2-del');   // zmiana poza widokiem → przewiń blok do niej
      if (pierwsza && pre.scrollHeight > pre.clientHeight + 2) pre.scrollTop = Math.max(0, pierwsza.offsetTop - pre.offsetTop - 3 * 18);
    };
    let licznik = 0, czasOst = 1e9;   // pierwsze liczenie (start Pyodide, pakiety) — zawsze z komunikatem
    // „co się uczy: nic (gotowa sieć) → wszystko (fine-tuning)” — kontrolki różne od stanu wyjściowego, etykiety z przycisków
    const etyk = (k, v) => { if (k.opcje) { const o = k.opcje.find(o => String(o[1]) === String(v)); if (o) return o[0]; } return String(v); };
    const coZmieniono = () => st.kontrolki.filter(k => String(stan[k.param]) !== domStan[k.param])
      .map(k => esc(k.etykieta || k.param) + ': ' + esc(etyk(k, domStan[k.param])) + ' → <b>' + esc(etyk(k, stan[k.param])) + '</b>').join('; ');
    const odswiez = async zm => {
      pokazZm();
      // 13.11: wolne panele (modele) — w trakcie liczenia stary wynik przygaszony + „⏳ liczę: co zmieniono”;
      // wynik starszego kliknięcia, gdy w międzyczasie ruszono kontrolkę, nie jest pokazywany (tylko ostatni)
      const nr = ++licznik, co = coZmieniono();
      const stanBox = box.querySelector('.cj-stan');
      // Pyodide liczy na głównym wątku (strona stoi) → komunikat trzeba pokazać PRZED liczeniem i oddać jedną klatkę na narysowanie;
      // tylko w panelach, które ostatnio liczyły się dłużej niż 0,3 s (szybkie nie migają)
      if (czasOst > 300) {
        box.classList.add('cj-liczy'); stanBox.innerHTML = '⏳ liczę' + (co ? ' — ' + co : ' ustawienie wyjściowe') + '…'; stanBox.hidden = false;
        await new Promise(ok => requestAnimationFrame(() => setTimeout(ok, 30)));
        if (nr !== licznik) return;
      }
      const t0 = performance.now();
      // 28.11 (próbka „uproszczone hasło modelu”): st.wykres = 'klasyfikacja' → wspólny wykres liczony z kodu (js/model-prosty.js)
      const dane = st.dane ? czysty(st.dane, stan) : (st.wykres && window.ModelProsty ? window.ModelProsty.dane(st.wykres) : '');
      const r = await uruchom(czysty(st.szablon, stan), dane);
      czasOst = performance.now() - t0;
      if (nr !== licznik) return;
      box.classList.remove('cj-liczy'); stanBox.hidden = true;
      // 3a: wynik stanu domyślnego = punkt odniesienia; przy innym ustawieniu linijka „względem wyjścia”
      const jestDomyslny = Object.keys(domStan).every(k => String(stan[k]) === domStan[k]);
      if (jestDomyslny) baza = { linie: liniePorownania(r), por: r.rys && r.rys.porownaj, blad: !!r.blad, rys: r.rys, html: !!(r.html && !r.out && /<tr/i.test(r.html)), opis: !r.out && !(r.html && /<tr/i.test(r.html)), eid: box.dataset.eid, img: obrazWyniku(r) };
      const por = box.querySelector('.cj-por'), tp = jestDomyslny ? '' : porownanie(baza, r, domStan, stan);
      // 13.11: nad „względem wyjścia” zawsze, CO jest przestawione względem wyjścia — wynik nie ucieka od przyczyny
      if (st.prosty_opis !== false && tp) {   // 3W2 (13.11): prostsze podpisy we WSZYSTKICH panelach + „to nie błąd”, gdy wynik identyczny (wyłączenie: prosty_opis=False)
        const pa = baza && baza.por, pb = r.rys && r.rys.porownaj;
        const wspolne = (pa && pb && typeof pa === 'object') ? Object.keys(pb).filter(k => k in pa) : [];
        const ident = !/błąd|inny tekst/.test(tp) && ((wspolne.length && wspolne.every(k => String(pa[k]) === String(pb[k])) && / \((bez zmian|no change)\)/.test(tp)) || /taki sam/.test(tp));
        // st.bez_zmian: tekst albo {'W={0: 1, 1: 1}': tekst} — wyjaśnienie dla konkretnego ustawienia
        let dlaczego = 'przy pozostałych ustawieniach ta zmiana po prostu nie wpływa na wynik.';
        if (typeof st.bez_zmian === 'string') dlaczego = st.bez_zmian;
        else if (st.bez_zmian) { const klucz = Object.keys(st.bez_zmian).find(x => { const i = x.indexOf('='); return String(stan[x.slice(0, i)]) === x.slice(i + 1); }); if (klucz) dlaczego = st.bez_zmian[klucz]; }
        const tresc = tp.replace(/^względem wyjścia: /, '');
        // 21.12 runda 2: liczby te same, ale wykres inny (kolor, pasek, obwódki) — to nie „taki sam”, tylko zmiana wyglądu
        const img = obrazWyniku(r), tylkoWyglad = ident && img && baza && baza.img && img !== baza.img;
        por.innerHTML = (co ? '<div class="cj-co"><span class="cj-por-t">Zmieniłeś:</span> ' + co + '</div>' : '')
          + '<span class="cj-por-t">Wynik w porównaniu z ustawieniem wyjściowym:</span> '
          + (tylkoWyglad ? _cjL('liczby te same — zmienił się tylko <b>wygląd wykresu</b>.', 'the numbers are the same — only <b>the look of the chart</b> changed.')
            : ident ? '<b>taki sam</b> (' + tresc.replace(/ \(bez zmian\)/g, '').replace(/^wynik <b>taki sam<\/b>$/, _cjL('wszystkie liczby jak na starcie', 'all numbers as at the start')) + ')<span class="cj-nieblad">To nie błąd: ' + dlaczego + '</span>' : tresc);
      } else por.innerHTML = tp ? (co ? '<div class="cj-co">zmienione: ' + co + '</div>' : '') + tp : '';
      por.hidden = !tp;
      if (tp && zm) { por.classList.remove('cj-nowy'); void por.offsetWidth; por.classList.add('cj-nowy'); }
      const out = box.querySelector('.cj-out'), bladPl = r.blad && st.wykres && window.ModelProsty ? window.ModelProsty.poPolsku(r.blad) : '';   // uproszczone hasło: błąd najpierw po polsku
      // 21.12 runda 6: znany błąd pandas 2.2 — groupby po kategorii z dropna=False (bez observed=True) → ValueError o długości
      const kodTeraz = czysty(st.szablon, stan);
      const bladPd = r.blad && /Length of values \(\d+\) does not match length of index/.test(r.blad) && /dropna\s*=\s*False/.test(kodTeraz) && /Categorical|category/.test(kodTeraz) && !/observed\s*=\s*True/.test(kodTeraz)
        ? '💡 ' + _cjL('Kod jest dobry — to znany błąd pandas 2.2: grupowanie po kolumnie kategorii z dropna=False i pustą kategorią. Ustaw „puste kategorie” na observed=True albo dropna=True.', 'The code is fine — this is a known pandas 2.2 bug: grouping by a category column with dropna=False and an empty category. Set “empty categories” to observed=True or dropna=True.') + '\n\n' : '';
      out.textContent = r.blad ? (r.out ? r.out + '\n' : '') + (bladPl ? '⚠ ' + bladPl + '\n\n' : '') + bladPd + r.blad : (r.out || (r.html ? '' : '(nic nie wypisano)')); out.classList.toggle('cj-blad', !!r.blad);
      const th = box.querySelector('.cj-html'); th.innerHTML = r.html || '';
      out.style.display = (r.html && !r.out && !r.blad) ? 'none' : '';
      const rys = box.querySelector('.cj-rys'); rys.innerHTML = '';
      if (r.rys && !r.rys.bez_rysunku && st.rysunek && RYSUNKI[st.rysunek]) {   // v92: bez_rysunku — przypadek, w którym nie ma czego rysować (błąd, pusta lista)
         // 28.11: wykres wspólny modeli — „było” = poprzednie liczenie (pokrętło, pułapka albo własny kod z bloku pod panelem)
         const arg = st.wykres && window.ModelProsty ? window.ModelProsty.zPoprzednim(box.dataset.eid, r.rys) : (jestDomyslny ? r.rys : zWyjsciem(st.rysunek, r.rys, baza && baza.rys));
         try { const sv = rys.appendChild(RYSUNKI[st.rysunek](arg)); cjDopasujWaski(rys, sv); if (window.LAB_RAMKA) window.LAB_RAMKA(sv.tagName === 'svg' ? sv : sv.querySelector && sv.querySelector('svg')); } catch (e) { console.warn('co-jesli rysunek', e); } }   // v90: napisy w ramce
      // 21.12 runda 2 (wąski ekran): ramka „Zmieniłeś… / Wynik w porównaniu…” nad wykresem spychała go w dół o ~220 px —
      // przy wykresie idzie POD wykres, przy samym wydruku zostaje nad nim
      if (obrazWyniku(r) || rys.childElementCount) { const wz = box.querySelector('.cj-wiz') || box.querySelector('.cj-html'); if (wz && wz.nextSibling !== por) wz.after(por); }   // panele z blokami: bez .cj-wiz → pod obrazkiem
      else { const o = box.querySelector('.cj-out'); if (o && o.previousSibling !== por) o.before(por); }
      // aktywna pułapka: zamiast ogólnego opisu — jej własne wyjaśnienie (bez powtarzania tego samego dwa razy)
      const uw = (pulAkt !== null && st.pulapki[pulAkt].uwaga) ? '<div class="cj-pul-uwaga"><b class="cj-pul-n">⚠ Pułapka:</b> ' + st.pulapki[pulAkt].uwaga + '</div>' : '';
      // 21.12 runda 4: opis_staly („Słupki = …”) widać zawsze — także przy pułapce, która zastępuje zwykły opis
      box.querySelector('.cj-opis').innerHTML = ((uw && r.rys && r.rys.opis_staly) ? '<div class="cj-opis-staly">' + r.rys.opis_staly + '</div>' : '') + (uw || ((r.rys && r.rys.opis) ? r.rys.opis : ''));
      // wykres wspólny modeli: paski accuracy (było → jest) to WYNIK — idą do bloku wyniku, obok wydruku
      if (box._bloki) { const ac = rys.querySelector('.mp-acc'); box._bloki.wynik.querySelectorAll(':scope > .mp-acc').forEach(x => x.remove()); if (ac) box._bloki.wynik.appendChild(ac); }
      // 29.11: po zmianie pokrętła tabela / wydruk wyszedł poza kolumnę → ułożyć jeszcze raz (tylko wtedy, bez skakania przy zwykłym przeliczeniu)
      const zaSzeroki = () => [box._bloki.wynik, box._bloki.rys].some(e => e.parentNode !== box._kol.dol && [...e.querySelectorAll('table, pre')].some(x => x.scrollWidth > x.clientWidth + 2 || x.getBoundingClientRect().right > e.getBoundingClientRect().right + 2));
      if (box._bloki) { if (!box._ulozone && !r.blad) { box._ulozone = true; blokiUloz(box); } else if (box._ulozone && !box.classList.contains('cj-1kol') && zaSzeroki()) blokiUloz(box); } else dopasujWynik(box);
    };
    // v92: przyciski pułapek — {etykieta, ustaw:{PARAM: wartość}, uwaga?}; ustawiają kontrolki (suwak poszerza zakres, gdy trzeba)
    let pulAkt = null;
    const zgasPul = () => { pulAkt = null; box.querySelectorAll('.cj-pul button').forEach(x => x.setAttribute('aria-pressed', 'false')); };
    // krok CJ (05.11): stan ustawiony ręcznie == stan pułapki (wyjście + jej `ustaw`) → ta pułapka sama się zapala (pierwsza pasująca)
    const rowne = (a, b) => { a = String(a); b = String(b); return a === b || (a.trim() !== '' && b.trim() !== '' && isFinite(+a) && isFinite(+b) && +a === +b); };
    const rozpoznajPul = () => {
      zgasPul();
      const i = (st.pulapki || []).findIndex(p => { const s = Object.assign({}, domStan, p.ustaw || {}); return Object.keys(s).every(k => rowne(stan[k], s[k])); });
      if (i < 0) return;
      pulAkt = i; box.querySelectorAll('.cj-pul button').forEach(x => x.setAttribute('aria-pressed', String(+x.dataset.i === i)));
    };
    const ustawKontrolke = (p, v) => {
      v = String(v); stan[p] = v;
      const r = box.querySelector('input[type=range][data-p="' + p + '"]');
      if (r) { if (v.trim() !== '' && isFinite(+v)) { if (+v < +r.min) r.min = v; if (+v > +r.max) r.max = v; r.value = v; } r.nextElementSibling.textContent = v; }
      const seg = box.querySelector('.cj-seg[data-p="' + p + '"]');
      if (seg) seg.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === v));
    };
    const wiecej = box.querySelector('.cj-wiecej'), wiecejBox = box.querySelector('.cj-wiecej-box');
    const pokazWiecej = otw => { if (!wiecej) return; wiecejBox.hidden = !otw; wiecej.setAttribute('aria-expanded', otw); wiecej.textContent = wiecej.textContent.replace(/^[▸▾]/, otw ? '▾' : '▸'); if (box._bloki) blokiUloz(box); };
    if (wiecej) wiecej.addEventListener('click', () => pokazWiecej(wiecejBox.hidden));
    const pulBox = box.querySelector('.cj-pul');
    if (pulBox) pulBox.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      const p = st.pulapki[+b.dataset.i], klucze = Object.keys(p.ustaw || {});
      if (wiecejBox && klucze.some(k => wiecejBox.querySelector('[data-p="' + k + '"]'))) pokazWiecej(true);   // pułapka na ukrytym pokrętle → pokaż je
      // 3c-2 (25.10): pułapka startuje od stanu domyślnego — inaczej poprzednia pułapka / ruszona kontrolka zostaje i uwaga nie pasuje do wyniku
      st.kontrolki.forEach(k => { if (!(k.param in (p.ustaw || {}))) ustawKontrolke(k.param, k.wartosc); });
      klucze.forEach(k => ustawKontrolke(k, p.ustaw[k]));
      pulBox.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); pulAkt = +b.dataset.i;
      odswiez(klucze[0]);
    });
    box.querySelectorAll('.cj-seg').forEach(seg => seg.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      seg.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); stan[seg.dataset.p] = b.dataset.v; rozpoznajPul(); odswiez(seg.dataset.p);
    }));
    box.querySelectorAll('input[type=range]').forEach(r => { let t; r.addEventListener('input', () => { r.nextElementSibling.textContent = r.value; stan[r.dataset.p] = r.value; rozpoznajPul(); clearTimeout(t); t = setTimeout(() => odswiez(r.dataset.p), 120); }); });
    pokazZm();
    box.querySelector('.cj-out').textContent = (window.JEZYK && window.JEZYK.en) ? 'Running…' : 'Uruchamiam…';
    odswiez();
  }

  // Leniwe uruchamianie: panel startuje dopiero, gdy stanie się widoczny (rozwinięty wpis).
  function skanuj() {
    document.querySelectorAll('.cj[data-cid]:not([data-gotowe])').forEach(box => {
      if (!box.offsetParent) return;
      const c = (window.CELLS || []).find(x => x.id === box.dataset.cid) || (typeof CELLS !== 'undefined' ? CELLS.find(x => x.id === box.dataset.cid) : null);
      const st = window.CoJesli.sterowanieDla(c);
      if (!st) return;
      box.dataset.gotowe = '1'; zbuduj(box, st);
    });
  }
  document.addEventListener('click', () => setTimeout(skanuj, 60), true);
  // 3W2 czat 9 (14.11): WSPÓLNY panel kilku modeli — zapisany RAZ (w haśle-przeglądzie), w hasłach modeli tylko odnośnik
  // `sterowanie_z: "<id hasła z panelem>"` + `sterowanie_start: {PARAM: wartość}` (panel startuje od modelu z danego hasła).
  function sterowanieDla(c) {
    if (!c) return null;
    if (c.sterowanie) return c.sterowanie;
    if (!c.sterowanie_z) return null;
    const lista = (window.CELLS || []).concat(typeof CELLS !== 'undefined' ? CELLS : []);
    const z = lista.find(x => x.id === c.sterowanie_z && x.sterowanie);
    if (!z) return null;
    const start = c.sterowanie_start || {};
    return Object.assign({}, z.sterowanie, { kontrolki: z.sterowanie.kontrolki.map(k => k.param in start ? Object.assign({}, k, { wartosc: start[k.param] }) : k) });
  }
  window.CoJesli = { skanuj, uruchom, RYSUNKI, porownanie, liniePorownania, sterowanieDla, html: (c, eid, jk) => (c.sterowanie || c.sterowanie_z) ? '<div class="cj" data-cid="' + c.id + '" data-eid="' + eid + '"' + (jk ? ' data-jk="1"' : '') + '></div>' : '' };
})();
