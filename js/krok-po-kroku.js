// KROK PO KROKU — przewijanie dowolnego przykładu linijka po linijce, z wartościami zmiennych.
// Jeden mechanizm dla wszystkich wpisów: Python sam „podgląda” wykonanie (sys.settrace)
// i oddaje listę kroków; tu tylko je pokazujemy. Kod działa na KOPII przestrzeni nazw —
// nie zmienia zmiennych kernela (inne komórki nie widzą skutków).
(function () {
  const PY = [
    'import sys as _kk_sys, io as _kk_io, json as _kk_json, types as _kk_types, __main__ as _kk_main',
    'def _krok_po_kroku(kod, limit=500):',
    '    kroki = []',
    '    bufor = _kk_io.StringIO()',
    '    obiekt = compile(kod, "<krok>", "exec")',
    '    glob = dict(_kk_main.__dict__)',
    '    baza = {k: id(v) for k, v in glob.items()}',
    '    def pokaz(v):',
    '        try:',
    '            r = repr(v)',
    '        except Exception:',
    '            r = "?"',
    '        return r if len(r) <= 70 else r[:67] + "..."',
    '    def zmienne(ramka):',
    '        wynik = {}',
    '        modul = ramka.f_code.co_name == "<module>"',
    '        for k, v in ramka.f_locals.items():',
    '            if k.startswith("_") or isinstance(v, (_kk_types.ModuleType, _kk_types.FunctionType, _kk_types.BuiltinFunctionType, type)):',
    '                continue',
    '            if modul and k in baza and baza[k] == id(v):',
    '                continue',
    '            wynik[k] = pokaz(v)',
    '        return wynik',
    '    def tracer(ramka, zdarzenie, arg):',
    '        if ramka.f_code.co_filename != "<krok>":',
    '            return None',
    '        if zdarzenie == "line" or (zdarzenie == "return" and ramka.f_code.co_name != "<module>"):',
    '            if len(kroki) >= limit:',
    '                raise RuntimeError("_KK_LIMIT")',
    '            kroki.append({"l": ramka.f_lineno, "ev": zdarzenie, "fn": ramka.f_code.co_name,',
    '                          "zm": zmienne(ramka), "out": bufor.getvalue(),',
    '                          "ret": pokaz(arg) if zdarzenie == "return" and ramka.f_code.co_name != "<module>" else None})',
    '        return tracer',
    '    stary = _kk_sys.stdout',
    '    blad = None',
    '    _kk_sys.stdout = bufor',
    '    import warnings as _kk_w',
    '    _kk_filtr = _kk_w.catch_warnings()',
    '    _kk_filtr.__enter__()',
    '    _kk_w.simplefilter("ignore", RuntimeWarning)',
    '    _kk_sys.settrace(tracer)',
    '    try:',
    '        exec(obiekt, glob)',
    '    except RuntimeError as e:',
    '        blad = "LIMIT" if str(e) == "_KK_LIMIT" else "RuntimeError: " + str(e)',
    '    except Exception as e:',
    '        blad = type(e).__name__ + ": " + str(e)',
    '    finally:',
    '        _kk_sys.settrace(None)',
    '        _kk_filtr.__exit__(None, None, None)',
    '        _kk_sys.stdout = stary',
    '    ost = [k for k in kroki if k["fn"] == "<module>"]',
    '    kroki.append({"l": None, "ev": "koniec", "fn": "<module>", "zm": ost[-1]["zm"] if ost else {}, "out": bufor.getvalue(), "ret": None})',
    '    return _kk_json.dumps({"kroki": kroki, "blad": blad}, ensure_ascii=False)',
  ].join('\n');

  let gotowe = null;
  const stan = {};   // cellId -> { kroki, blad, i, kod }

  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

  // Czy warto pokazywać „krok po kroku”: pętla, funkcja albo kilka instrukcji z przypisaniem.
  window.warto_krok = function (kod) { return /\b(for|while|def)\b/.test(kod || ''); };
  window.przyciskKrok = function (cellId, kod) {
    return window.warto_krok(kod) ? ' <button class="krok-btn" data-krok="' + esc(cellId) + '" title="przewiń wykonanie linijka po linijce">👣 Krok po kroku</button>' : '';
  };

  async function przygotuj() {
    if (gotowe) return gotowe;
    gotowe = (async () => {
      const py = await pyodideReadyPromise;
      if (!py) throw new Error('Python się nie załadował');
      await py.runPythonAsync(PY);
      return py;
    })();
    return gotowe;
  }

  function panelDla(btn, cellId) {
    const pasek = btn.closest('.cell-toolbar') || btn.parentElement;
    let p = document.getElementById('krok-' + cellId);
    if (!p) {
      p = document.createElement('div');
      p.className = 'krok-panel';
      p.id = 'krok-' + cellId;
      p.tabIndex = 0;
      const jk = btn.closest('.jk');   // 19.11 „jeden kod”: przycisk w rzędzie przełączników — przewijanie pod wynikiem bloku
      const out = jk ? jk.querySelector('.output') : (pasek && pasek.nextElementSibling && pasek.nextElementSibling.classList.contains('output') ? pasek.nextElementSibling : pasek);
      out.insertAdjacentElement('afterend', p);
    }
    return p;
  }

  async function start(btn) {
    const cellId = btn.getAttribute('data-krok');
    const p = panelDla(btn, cellId);
    if (p.dataset.otwarty === '1') { p.dataset.otwarty = '0'; p.innerHTML = ''; p.style.display = 'none'; return; }
    p.dataset.otwarty = '1'; p.style.display = '';
    p.innerHTML = '<div class="krok-info">Przygotowuję przewijanie…</div>';
    const kod = (typeof editors !== 'undefined' && editors[cellId]) ? editors[cellId].getValue() : '';
    if (!kod.trim()) { p.innerHTML = '<div class="krok-info">Brak kodu do przewinięcia.</div>'; return; }
    try {
      const py = await przygotuj();
      if (typeof komorkaWymagaSQL === 'function' && komorkaWymagaSQL(kod)) await zapewnijSQL(py);
      if (typeof zapewnijBazyDlaKodu === 'function') await zapewnijBazyDlaKodu(py, kod);
      if (typeof komorkaWymagaML === 'function' && komorkaWymagaML(kod)) await zapewnijML(py);
      if (typeof komorkaWymagaSklearn === 'function' && komorkaWymagaSklearn(kod)) await zapewnijSklearn(py);
      py.globals.set('_kod_krok', kod);
      const wynik = JSON.parse(await py.runPythonAsync('_krok_po_kroku(_kod_krok)'));
      stan[cellId] = { kroki: wynik.kroki, blad: wynik.blad, i: 0, kod: kod.split('\n') };
      rysuj(cellId);
      p.focus();
    } catch (e) {
      p.innerHTML = '<div class="krok-info krok-blad">Nie udało się przewinąć: ' + esc(e.message || e) + '</div>';
    }
  }

  function rysuj(cellId) {
    const s = stan[cellId], p = document.getElementById('krok-' + cellId);
    if (!s || !p) return;
    const n = s.kroki.length, k = s.kroki[s.i], pop = s.i > 0 ? s.kroki[s.i - 1] : null;
    const w = k.fn !== '<module>' ? '<b>w funkcji ' + esc(k.fn) + '()</b> — ' : '';
    let opis;
    if (k.ev === 'koniec') opis = s.blad === 'LIMIT' ? 'Pokazuję pierwsze ' + (n - 1) + ' kroków — dalej pętla kręci się tak samo.' : (s.blad ? 'Program zatrzymał się na błędzie: <b>' + esc(s.blad) + '</b>' : 'Koniec programu. Tak wyglądają zmienne na samym końcu.');
    else if (k.ev === 'return') opis = w + 'funkcja kończy się i ODDAJE: <b>' + esc(k.ret) + '</b>';
    else opis = w + 'za chwilę wykona się linia <b>' + k.l + '</b>: <code>' + esc((s.kod[k.l - 1] || '').trim()) + '</code>';
    const kodHtml = s.kod.map((t, j) => {
      const nr = j + 1, teraz = k.l === nr && k.ev !== 'koniec', bylo = pop && pop.l === nr && !teraz;
      return '<div class="krok-ln' + (teraz ? ' teraz' : '') + (bylo ? ' bylo' : '') + '"><span class="krok-nr">' + nr + '</span>' + (esc(t) || ' ') + (teraz ? '<span class="krok-strz">◀ ' + (k.ev === 'return' ? 'oddaje' : 'teraz') + '</span>' : '') + '</div>';
    }).join('');
    const zm = Object.keys(k.zm || {});
    const tab = zm.length ? '<table class="krok-zm"><tr><th>zmienna</th><th>wartość</th></tr>' + zm.map(z => {
      const zmiana = !pop || !pop.zm || pop.zm[z] !== k.zm[z] || pop.fn !== k.fn;
      return '<tr' + (zmiana && s.i > 0 ? ' class="zmiana"' : '') + '><td>' + esc(z) + '</td><td>' + esc(k.zm[z]) + '</td></tr>';
    }).join('') + '</table>' : '<div class="krok-info">Jeszcze żadnej zmiennej.</div>';
    p.innerHTML =
      '<div class="krok-ster">'
      + '<button data-kk="0" title="początek">⏮</button><button data-kk="-1" title="krok wstecz (←)">◀</button>'
      + '<input type="range" min="0" max="' + (n - 1) + '" value="' + s.i + '" aria-label="krok">'
      + '<button data-kk="1" title="krok naprzód (→)">▶</button><button data-kk="' + (n - 1) + '" data-kk-abs="1" title="koniec">⏭</button>'
      + '<span class="krok-licz">krok ' + (s.i + 1) + ' z ' + n + '</span></div>'
      + '<div class="krok-opis">' + opis + '</div>'
      + '<div class="krok-siatka"><div class="krok-kod">' + kodHtml + '</div><div><div class="krok-tyt">Zmienne' + (k.fn !== '<module>' ? ' (w funkcji)' : '') + '</div>' + tab + '</div>'
      + '<div><div class="krok-tyt">Wypisane dotąd</div><pre class="krok-out">' + (esc(k.out) || '<span class="krok-pusto">(nic)</span>') + '</pre></div></div>'
      + '<div class="krok-info">Zielone tło = linia wykonana przed chwilą, fioletowe = ta, która wykona się teraz. Podświetlona zmienna właśnie się zmieniła. Strzałki ← → też działają.</div>';
    p.querySelector('input[type=range]').addEventListener('input', e => { s.i = +e.target.value; rysuj(cellId); });
    p.querySelectorAll('button[data-kk]').forEach(b => b.addEventListener('click', () => {
      const v = +b.getAttribute('data-kk');
      s.i = (b.hasAttribute('data-kk-abs') || v === 0 && b.title === 'początek') ? v : Math.max(0, Math.min(n - 1, s.i + v));
      rysuj(cellId);
    }));
  }

  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.krok-btn');
    if (b) { e.preventDefault(); start(b); }
  });
  document.addEventListener('keydown', e => {
    const p = e.target.closest && e.target.closest('.krok-panel');
    if (!p || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
    const cellId = p.id.slice(5), s = stan[cellId];
    if (!s) return;
    s.i = Math.max(0, Math.min(s.kroki.length - 1, s.i + (e.key === 'ArrowRight' ? 1 : -1)));
    e.preventDefault(); rysuj(cellId); p.focus();
  });
  window.KrokPoKroku = { _py: PY };
})();
