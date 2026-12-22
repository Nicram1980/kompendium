// „JEDEN KOD” w haśle (Marcin 19.11, próbka) — blok kodu pod panelem „Co jeśli…” (HTML: htmlJedenKod w panel-srodkowy.js).
// Tryby (rząd przełączników nad blokiem):
//   🎛 Pokrętła (domyślny, gdy hasło ma panel) — kod tylko do czytania; zmiany z pokręteł nałożone kolorem na ten sam edytor
//      (zmieniona linia / doszła — zielone tło, nowa wartość pogrubiona, stara przekreślona; linia, która zniknęła — czerwona, przekreślona);
//   ✏ Edycja — kod do pisania, pokrętła wyszarzone; powrót do Pokręteł = kod wraca do ustawienia pokręteł (najpierw „Na pewno?”, gdy coś zmieniłeś);
//   📊 inne kody (pole inne_kody hasła, 19.11) — przycisk podmienia kod w tym samym bloku (tylko do czytania, pokrętła wyszarzone,
//      opis kodu w legendzie); Edycja zaczyna od kodu, który akurat widać;
//   👣 Krok po kroku — przewijanie wykonania (krok-po-kroku.js), tylko gdy kod ma pętlę / funkcję.
// ▶ Uruchom liczy to, co jest w bloku (w obu trybach). 📋 Kopiuj — dokładnie kod z bloku (bez znaczników zmian).
(function () {
  'use strict';
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const panelDla = jk => document.querySelector('.cj[data-eid="' + jk.dataset.eid + '"]');
  function edytor(jk) {
    const cid = jk.dataset.cid;
    if (typeof initEditorIfNeeded === 'function') initEditorIfNeeded(cid);
    const ed = (typeof editors !== 'undefined') ? editors[cid] : null;
    if (ed && !ed._jk) {
      ed._jk = { znaczniki: [], linie: [], widzety: [] };
      ed.setOption('lineWrapping', true);
      ed.setOption('readOnly', jk.dataset.tryb === 'pokretla');
      jk.classList.toggle('jk-czyta', jk.dataset.tryb === 'pokretla');
    }
    return ed;
  }
  function wyczysc(ed) {
    const z = ed._jk;
    z.znaczniki.forEach(m => m.clear()); z.widzety.forEach(w => w.clear());
    z.linie.forEach(([h, k]) => ed.removeLineClass(h, 'background', k));
    z.znaczniki = []; z.widzety = []; z.linie = [];
  }
  // te same granice co liniaZmiany w co-jesli.js (całe słowa / liczby)
  function zakresZmiany(st, nw) {
    let p = 0; while (p < st.length && p < nw.length && st[p] === nw[p]) p++;
    let k = 0; while (k < st.length - p && k < nw.length - p && st[st.length - 1 - k] === nw[nw.length - 1 - k]) k++;
    const tok = c => /[\w.\-]/.test(c || '');
    while (p > 0 && (tok(st[p - 1]) && (tok(st[p]) || tok(nw[p])))) p--;
    while (k > 0 && (tok(st[st.length - k]) && (tok(st[st.length - k - 1]) || tok(nw[nw.length - k - 1])))) k--;
    return { p, stare: st.slice(p, st.length - k), konNw: nw.length - k };
  }
  function nakladka(ed, ops) {
    wyczysc(ed);
    const z = ed._jk; let n = 0, usuniete = [];
    const dodajUsuniete = () => {
      if (!usuniete.length) return;
      const d = document.createElement('div'); d.className = 'jk-usun';
      d.innerHTML = usuniete.map(l => '<div>' + (esc(l) || '&nbsp;') + '</div>').join('');
      const naKoncu = n >= ed.lineCount();
      z.widzety.push(ed.addLineWidget(naKoncu ? ed.lineCount() - 1 : n, d, { above: !naKoncu }));
      usuniete = [];
    };
    for (const o of ops) {
      if (o.t === '-') { usuniete.push(o.l); continue; }
      dodajUsuniete();
      if (o.t === 'zm') {
        const h = ed.getLineHandle(n); ed.addLineClass(h, 'background', 'jk-l-zm'); z.linie.push([h, 'jk-l-zm']);
        const r = zakresZmiany(o.st, o.nw);
        if (r.konNw > r.p) z.znaczniki.push(ed.markText({ line: n, ch: r.p }, { line: n, ch: r.konNw }, { className: 'jk-ins' }));
        if (r.stare) { const s = document.createElement('span'); s.className = 'jk-del'; s.textContent = r.stare; z.znaczniki.push(ed.setBookmark({ line: n, ch: r.p }, { widget: s })); }
      } else if (o.t === '+') {
        const h = ed.getLineHandle(n); ed.addLineClass(h, 'background', 'jk-l-add'); z.linie.push([h, 'jk-l-add']);
      }
      n++;
    }
    dodajUsuniete();
  }
  const innyKod = (jk, tryb) => jk.querySelector('.jk-inny-kod[data-i="' + tryb.slice(4) + '"], .jk-lokalny[data-i="' + tryb.slice(4) + '"]');
  // 20.11: inny kod spoza przeglądarki (Keras / PyTorch) — własny ciemny blok z „▶ Uruchom u mnie”, zwykły blok i „▶ Uruchom” schowane
  const lokalny = (jk, tryb) => { const k = /^inny/.test(tryb || '') ? innyKod(jk, tryb) : null; return k && k.classList.contains('jk-lokalny') ? k : null; };
  const tekstKodu = k => (k ? (k.classList.contains('jk-lokalny') ? (k.querySelector('pre.kod-statyczny') || {}).textContent : k.textContent) : '') || '';
  function widokBloku(jk, lok, edLok) {
    jk.querySelectorAll('.jk-lokalny').forEach(x => { x.hidden = x !== lok; });
    const out = document.getElementById('out-metoda-' + jk.dataset.eid);
    [jk.querySelector('.jk-kod'), jk.querySelector('.jk-toolbar'), out].forEach(x => { if (x) x.hidden = !!lok; });
    if (out && lok) out.classList.remove('show');
    const run = jk.querySelector('.jk-toolbar .run-btn'), uum = jk.querySelector('.jk-uum');
    if (run) run.hidden = !!edLok;
    if (uum) uum.hidden = !edLok;
    const krok = jk.querySelector('.jk-krok'); if (krok) krok.hidden = !!lok;   // krok po kroku dotyczy kodu panelu
  }
  function legenda(jk, zmian) {
    const leg = jk.querySelector('.jk-leg');
    if (/^inny/.test(jk.dataset.tryb)) { const k = innyKod(jk, jk.dataset.tryb); if (k && k.dataset.opisHtml) leg.innerHTML = k.dataset.opisHtml; else leg.textContent = k ? k.dataset.opis : ''; }
    else if (jk.dataset.tryb === 'edycja') leg.textContent = jk.dataset.edLok ? 'piszesz sam — liczy ▶ Uruchom u mnie (Python na Twoim komputerze)' : (jk.dataset.panel ? 'piszesz sam — pokrętła wyłączone' : '');
    else leg.innerHTML = zmian ? '<span class="jk-leg-add">zmienione pokrętłem</span> <span class="jk-leg-del">było</span>' : 'ustawienie wyjściowe — przekręć pokrętło, a zmiany zobaczysz w kodzie';
  }
  // co-jesli.js woła przy każdej zmianie pokrętła: d = { kod, ops, zmian }
  function pokaz(jk, d) {
    d = Object.assign({}, d, { kod: d.kod.replace(/\n+$/, '') });   // bez pustej linijki na końcu bloku
    jk._ost = d;
    if (jk.dataset.tryb !== 'pokretla') return;
    zglosKod(jk, d.kod);
    const ed = edytor(jk);
    if (!ed) { const ph = jk.querySelector('.cm-placeholder'); if (ph) ph.textContent = d.kod; legenda(jk, d.zmian); return; }
    if (ed.getValue() !== d.kod) ed.setValue(d.kod);
    nakladka(ed, d.ops);
    legenda(jk, d.zmian);
    ed.refresh();
  }
  // 20.12: kod, który akurat widać → zdarzenie „jk-kod” (model-prosty.js: przy kilku tabelach pokazuje tę od klasy w kodzie, np. PPO / DQN)
  function zglosKod(jk, kod) { jk.dispatchEvent(new CustomEvent('jk-kod', { bubbles: true, detail: { kod: kod } })); }
  function wlaczPanel(jk, wl) {
    const box = panelDla(jk); if (!box) return;
    const ster = box.querySelector('.cj-ster'); if (!ster) return;
    ster.classList.toggle('cj-wylaczony', !wl);
    ster.querySelectorAll('button, input').forEach(x => { x.disabled = !wl; });
    ster.title = wl ? '' : 'Pokrętła wyłączone — edytujesz kod. Wróć przyciskiem 🎛 Pokrętła nad kodem.';
  }
  function ustawTryb(jk, tryb) {
    const lokPoprz = lokalny(jk, jk.dataset.tryb);
    jk.dataset.tryb = tryb;
    const lok = lokalny(jk, tryb);
    // kod z pandas / sklearn / NumPy (data-wp) liczy dalej przeglądarka — „▶ Uruchom”; Keras / PyTorch… — „▶ Uruchom u mnie”
    if (tryb === 'edycja' && lokPoprz && !lokPoprz.dataset.wp) jk.dataset.edLok = '1'; else if (tryb !== 'edycja' || lokPoprz) delete jk.dataset.edLok;
    widokBloku(jk, lok, tryb === 'edycja' && !!jk.dataset.edLok);
    jk.querySelectorAll('.jk-tryb').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tryb === tryb)));
    const inne = jk.querySelector('.jk-inne-btn');   // „Inne ▾”: wciśnięty, gdy wybrany kod z listy; napis = jego nazwa
    if (inne) {
      const wyb = /^inny/.test(tryb) ? jk.querySelector('.jk-inne-poz[data-tryb="' + tryb + '"]') : null;
      inne.setAttribute('aria-pressed', String(!!wyb));
      inne.textContent = (wyb ? wyb.textContent : 'Inne') + ' ▾';
      zamknijInne(jk);
    }
    jk.querySelector('.jk-potw').hidden = true;
    const ed = edytor(jk);
    jk.classList.toggle('jk-czyta', tryb !== 'edycja');
    if (tryb === 'edycja') {
      if (ed) {
        wyczysc(ed); ed.setOption('readOnly', false);
        if (lokPoprz) ed.setValue(tekstKodu(lokPoprz).replace(/\s+$/, ''));   // Edycja zaczyna od kodu, który akurat widać
        ed.refresh(); ed.focus(); jk._baza = ed.getValue();
      }
      else if (lokPoprz) { const ph = jk.querySelector('.cm-placeholder'); if (ph) ph.textContent = tekstKodu(lokPoprz).replace(/\s+$/, ''); }
      wlaczPanel(jk, false);
      legenda(jk, 0);
    } else if (lok) {
      wlaczPanel(jk, false);
      legenda(jk, 0);
    } else if (/^inny/.test(tryb)) {
      const kod = tekstKodu(innyKod(jk, tryb));
      if (ed) { wyczysc(ed); ed.setOption('readOnly', true); ed.setValue(kod); ed.refresh(); }
      else { const ph = jk.querySelector('.cm-placeholder'); if (ph) ph.textContent = kod; }
      wlaczPanel(jk, false);
      legenda(jk, 0);
    } else {
      if (ed) ed.setOption('readOnly', true);
      wlaczPanel(jk, true);
      if (jk._ost) { if (ed) ed.setValue(''); pokaz(jk, jk._ost); }
    }
    zglosKod(jk, lok ? tekstKodu(lok) : ed ? ed.getValue() : ((jk.querySelector('.cm-placeholder') || {}).textContent || ''));
  }
  function zmienione(jk) {
    const ed = edytor(jk);
    return !!(ed && jk.dataset.tryb === 'edycja' && jk._baza != null && ed.getValue().replace(/\s+$/, '') !== jk._baza.replace(/\s+$/, ''));
  }
  function zamknijInne(jk) {
    (jk ? [jk] : document.querySelectorAll('.jk')).forEach(j => {
      const l = j.querySelector('.jk-inne-lista'), b = j.querySelector('.jk-inne-btn');
      if (l) l.hidden = true; if (b) b.setAttribute('aria-expanded', 'false');
    });
  }
  document.addEventListener('click', e => {
    const ib = e.target.closest && e.target.closest('.jk-inne-btn');
    if (ib) {   // „Inne ▾” — rozwija / zwija listę kodów
      const l = ib.parentNode.querySelector('.jk-inne-lista'), otw = l.hidden;
      zamknijInne(); l.hidden = !otw; ib.setAttribute('aria-expanded', String(otw));
      return;
    }
    if (!(e.target.closest && e.target.closest('.jk-inne-lista'))) zamknijInne();
    const t = e.target.closest && e.target.closest('.jk-tryb, .jk-kopiuj, .jk-uum, .jk-potw button, .jk .krok-btn');
    if (!t) return;
    const jk = t.closest('.jk');
    if (t.classList.contains('krok-btn')) {   // stan przycisku = czy przewijanie jest otwarte (otwiera / zamyka krok-po-kroku.js)
      setTimeout(() => { const p = document.getElementById('krok-' + jk.dataset.cid); t.setAttribute('aria-pressed', String(!!p && p.dataset.otwarty === '1')); }, 30);
      return;
    }
    if (t.classList.contains('jk-tryb')) {
      const nowy = t.dataset.tryb;
      if (nowy === jk.dataset.tryb || !jk.dataset.panel) return;
      if (nowy !== 'edycja' && zmienione(jk)) {
        const p = jk.querySelector('.jk-potw');
        p.dataset.cel = nowy;
        p.innerHTML = '<b>Na pewno?</b> Kod wróci do ' + (nowy === 'pokretla' ? 'ustawienia pokręteł' : 'wybranego przykładu') + ' — Twoje zmiany w kodzie znikną. '
          + '<button type="button" data-odp="tak">Tak, przełącz</button> <button type="button" data-odp="nie">Nie, zostaję w edycji</button>';
        p.hidden = false;
        return;
      }
      ustawTryb(jk, nowy);
      return;
    }
    if (t.dataset.odp) {
      if (t.dataset.odp === 'tak') ustawTryb(jk, jk.querySelector('.jk-potw').dataset.cel || 'pokretla'); else jk.querySelector('.jk-potw').hidden = true;
      return;
    }
    if (t.classList.contains('jk-uum')) { uruchomUMnie(jk, t); return; }
    if (t.classList.contains('jk-kopiuj')) {
      const ed = edytor(jk), lok = lokalny(jk, jk.dataset.tryb);
      const kod = lok ? tekstKodu(lok).replace(/\s+$/, '') : ed ? ed.getValue() : (jk.querySelector('.cm-placeholder') || {}).textContent || '';
      const ok = () => { t.textContent = '✓ skopiowane'; setTimeout(() => { t.textContent = '📋 Kopiuj'; }, 1500); };
      const ta = document.createElement('textarea'); ta.value = kod; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); let w = false; try { w = document.execCommand('copy'); } catch (x) { } ta.remove();
      if (w) ok(); else if (navigator.clipboard) navigator.clipboard.writeText(kod).then(ok, () => {});
    }
  });
  // 20.11: ✏ Edycja kodu Keras / PyTorch → „▶ Uruchom u mnie” liczy Twoją wersję Pythonem na komputerze (uruchom-u-mnie.js)
  async function uruchomUMnie(jk, btn) {
    const ed = edytor(jk), out = document.getElementById('out-metoda-' + jk.dataset.eid);
    if (!ed || !out) return;
    out.hidden = false; out.classList.add('show'); out.classList.remove('has-error');
    const U = window.UruchomUMnie;
    if (!U || !U.stan) {
      out.classList.add('has-error');
      out.innerHTML = 'Ten kod liczy Python na Twoim komputerze — otwórz stronę przez START-Kompendium (i miej zainstalowane Keras / PyTorch). Bez tego: przycisk z nazwą biblioteki nad kodem → Colab albo notatnik .ipynb.' + (window.KOMPENDIUM ? KOMPENDIUM.pobierz() : '');
      return;
    }
    btn.disabled = true; out.innerHTML = '<i>Liczy się na Twoim komputerze…</i>';
    try {
      const d = await U.uruchomKod(ed.getValue());
      const tekst = (d.wyjscie || '').replace(/\s+$/, '');
      let h = tekst ? esc(tekst) : '';
      (d.obrazy || []).forEach(b => { h += '<img alt="wykres z przykładu" src="data:image/png;base64,' + b + '">'; });
      if (d.bledy && d.bledy.trim()) h += '<span class="uum-err">' + (h ? '\n' : '') + esc(d.bledy.replace(/\s+$/, '')) + '</span>';
      out.innerHTML = h || '<i>(kod nic nie wypisał)</i>';
      if (d.kod_wyjscia !== 0 && !tekst) out.classList.add('has-error');
    } catch (e) {
      out.classList.add('has-error');
      out.textContent = e && e.odpowiedz ? e.message : 'Brak połączenia z Pythonem na komputerze — czy okno START-Kompendium jest otwarte?';
    } finally { btn.disabled = false; }
  }
  // edytor powstaje przy rozwinięciu hasła — wtedy nałożyć ostatni stan pokręteł (panel mógł policzyć się wcześniej)
  document.addEventListener('click', e => {
    const n = e.target.closest && e.target.closest('.metoda-naglowek[data-toggle-metoda]');
    if (!n) return;
    setTimeout(() => {
      const jk = document.querySelector('.jk[data-eid="' + n.dataset.toggleMetoda + '"]');
      if (jk && jk._ost && jk.dataset.tryb === 'pokretla') pokaz(jk, jk._ost);
      else if (jk) edytor(jk);
    }, 80);
  });
  window.JedenKod = { pokaz, ustawTryb };
})();
