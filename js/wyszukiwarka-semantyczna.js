// Wyszukiwarka semantyczna (ML#1). Dwie części spotykają się tutaj:
//   • embeddingi wpisów  — policzone offline (generuj_embeddingi.py) → data/embeddingi.js (window.EMBEDDINGI)
//   • embedding zapytania — liczony w przeglądarce przez transformers.js (ten sam model, ONNX)
// Podobieństwo = iloczyn skalarny (wektory są znormalizowane => = cosinus).
// 14.11: ranking liczy WSPÓLNY silnik js/szukaj-silnik.js (słowa + znaczenie); bez wektora zapytania
// (brak internetu / modelu) silnik szuka po samych słowach (z odmianą, literówkami, słownikiem PL↔EN) —
// z widoczną informacją, nigdy pustym wynikiem.
// Uwaga: transformers.js ładuje się z CDN i pobiera model przy 1. użyciu (potrzebny internet raz).
(function () {
  // Model zapytania = model, którym policzono wektory haseł (pole "model" w data/embeddingi.js).
  // Ta sama tabela jest w generuj_embeddingi.py (MODELE). e5 wymaga przedrostka „query: ” (hasła: „passage: ”).
  const MODELE = {
    'intfloat/multilingual-e5-small': { xenova: 'Xenova/multilingual-e5-small', zapytanie: 'query: ' },
    'paraphrase-multilingual-MiniLM-L12-v2': { xenova: 'Xenova/paraphrase-multilingual-MiniLM-L12-v2', zapytanie: '' },
  };
  const DOMYSLNY = 'intfloat/multilingual-e5-small';
  function modelWektorow() {
    const m = window.EMBEDDINGI && window.EMBEDDINGI.model;
    return MODELE[m] ? m : DOMYSLNY;
  }
  const CDN = 'https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2';
  // Model skwantowany (ok. 120 MB, domyślny) czy pełny (ok. 470 MB) — decyzja po teście „rozjazdu” (PRZELICZ-WEKTORY.bat).
  const KWANT = true;
  let pipePromise = null;   // obietnica pipeline (leniwie, raz)
  let embPromise = null;    // obietnica wczytania embeddingi.js (raz)

  function ladujEmbeddingi() {
    if (embPromise) return embPromise;
    embPromise = new Promise((resolve, reject) => {
      if (window.EMBEDDINGI && window.EMBEDDINGI.items) return resolve(window.EMBEDDINGI);
      const s = document.createElement('script');
      s.src = 'data/embeddingi.js' + (window.BUILD_V ? '?v=' + window.BUILD_V : '');
      s.onload = () => (window.EMBEDDINGI && window.EMBEDDINGI.items)
        ? resolve(window.EMBEDDINGI)
        : reject(new Error('embeddingi.js wczytany, ale pusty'));
      s.onerror = () => reject(new Error('BRAK'));
      document.head.appendChild(s);
    });
    return embPromise;
  }

  function ladujModel() {
    if (pipePromise) return pipePromise;
    pipePromise = (async () => {
      const mod = await import(/* @vite-ignore */ CDN);
      const { pipeline, env } = mod;
      if (env) { env.allowLocalModels = false; }   // model bierzemy z huba
      return pipeline('feature-extraction', MODELE[modelWektorow()].xenova, { quantized: KWANT });
    })();
    return pipePromise;
  }

  async function wektorZapytania(q) {
    // 1) Serwer wektorów (Python, sentence-transformers — TEN SAM model co wpisy → poprawny cosinus).
    if (!window.DLA_INNYCH && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) try {
      const r = await fetch('http://127.0.0.1:8765/wektor', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ q, model: modelWektorow() })
      });
      if (r.ok) { const j = await r.json(); if (j.vec && j.vec.length) return { vec: j.vec, skad: 'serwer' }; }
      // 409 = serwer ma inny model niż plik wektorów (np. tuż po zmianie modelu) → liczymy w przeglądarce
    } catch (e) { /* serwer nieuruchomiony → fallback poniżej */ }
    // 2) Fallback: transformers.js w przeglądarce (potrzebny internet przy 1. użyciu).
    const pipe = await ladujModel();
    const out = await pipe(MODELE[modelWektorow()].zapytanie + q, { pooling: 'mean', normalize: true });
    return { vec: Array.from(out.data), skad: 'przegladarka' };
  }

  function tag(it) {
    if (/^trik-/.test(it.id) || /^metoda-trik-/.test(it.id)) return 'Trik';
    if (it.tab === 'leksykon') return 'Leksykon';
    if (it.tab === 'analiza') return 'Analiza';
    return 'Kompendium';
  }
  // wektory haseł: klucz tab|id → Float32Array (z data/embeddingi.js; plik sam dekoduje format q8)
  let _wek = null, _wekDla = null;
  function mapaWektorow() {
    const E = window.EMBEDDINGI;
    if (_wek && _wekDla === E) return _wek;
    _wek = new Map(((E && E.items) || []).map(it => [it.tab + '|' + it.id, it.vec]));
    _wekDla = E;
    return _wek;
  }
  // Ile wpisów nie ma (aktualnego) wektora — szukane są wtedy tylko po słowach.
  function bezWektora() {
    const W = mapaWektorow();
    return (window.INDEKS_WYSZUKIWARKI || []).filter(w => (w.tab === 'kompendium' || w.tab === 'leksykon') && !W.has(w.tab + '|' + w.id)).length;
  }
  // Główne wywołanie: wektor (jeśli się da) + silnik. tryb: 'serwer' | 'przegladarka' | 'slowa'
  let ostatniTrybWektora = null;
  async function wektorLubNic(q) {
    try { await ladujEmbeddingi(); } catch (e) { return { vec: null, skad: 'slowa', powod: 'brak-wektorow' }; }
    try { const r = await wektorZapytania(q); return { vec: r.vec, skad: r.skad }; }
    catch (e) { return { vec: null, skad: 'slowa', powod: 'brak-modelu' }; }
  }
  function szukajSilnikiem(q, vec, n) {
    if (!window.SzukajSilnik) return { wyniki: [], tryb: 'zwykłe' };
    return SzukajSilnik.szukaj(SzukajSilnik.dlaStrony(), q, { n, wektor: vec, wektory: vec ? mapaWektorow() : null });
  }

  function esc(t) { return (t || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  // 14.11 (czat 3): przy tytule — po co ten wynik tu jest (sum/len przy średniej) albo „ludzka” nazwa z synonimów (≈ średnia wykładnicza)
  function dopisek(w) {
    if (w.uwaga) return esc(w.uwaga);
    const s = window.SzukajSilnik && SzukajSilnik.synonimPrzy ? SzukajSilnik.synonimPrzy(w) : '';
    return s ? '≈ ' + esc(s) : '';
  }

  // Wyrenderuj jedną komórkę wg typu (renderujKomorke umie tylko koncept/metoda).
  function jednaKomorka(c) {
    if (c.type === 'theory') return '<div class="cell"><div class="cell-body">' + (c.html || '') + '</div></div>';
    if (c.type === 'code') {
      const cid = 'ws-code-' + c.id;
      return '<div class="cell">'
        + '<div class="code-wrap" data-editor-for="' + cid + '"><div class="cm-placeholder">' + esc(c.code || '') + '</div></div>'
        + '<div class="cell-toolbar"><button class="run-btn" data-cell="' + cid + '" data-out="out-' + cid + '">▶ Uruchom</button></div>'
        + '<div class="output" id="out-' + cid + '"></div></div>';
    }
    return (typeof renderujKomorke === 'function') ? renderujKomorke(c, 'ws-' + c.id) : '';
  }

  // Próg „to już jest w kompendium” (podobieństwo w skali MiniLM — silnik przelicza e5 na tę skalę) — wspólny dla Szukaj i Auto-autora.
  const PROG_JEST = 0.72;
  // Publiczne: zbuduj UI wyszukiwarki w podanym kontenerze.
  window.WyszSemantyczna = {
    PROG: PROG_JEST,
    // Zwraca najbliższe wpisy dla zapytania (używa auto-autor do wykrywania luk).
    async dopasuj(q, n) {
      n = n || 5;
      const W = await wektorLubNic(q);
      const r = szukajSilnikiem(q, W.vec, n);
      // score = podobieństwo (gdy był wektor; skala jak MiniLM, niezależnie od modelu) — progi auto-autora (PROG) liczą się tylko od znaczenia; bez wektora null
      return r.wyniki.map(w => ({ id: w.id, tab: w.tab, tytul: w.tytul, score: w.podob, wynik: w.wynik, slowo: !!w.pelne }));
    },
    init(cont) {
      if (!cont || cont.querySelector('#ws-input')) return;   // już zbudowane
      cont.innerHTML =
        '<div class="pracownia-tytul">Szukaj</div>'
        + '<div class="ws-opis">Wpisz, co Cię interesuje, własnymi słowami — po polsku albo po angielsku, z literówką, ucięte. '
        + 'Możesz też wkleić kawałek kodu albo komunikat błędu. „Wszystkie sposoby na …” pokaże pogrupowane narzędzia.</div>'
        + '<div class="pracownia-pole"><input id="ws-input" type="text" placeholder="np. średnia ruchoma · wszystkie sposoby na średnią · KeyError: \'cena\'" /></div>'
        + '<div class="ws-sterowanie">Wyników: <input id="ws-ile" type="range" min="3" max="40" value="10"><span id="ws-ile-val">10</span></div>'
        + '<div id="ws-status" class="ws-status"></div>'
        + '<div id="ws-wyniki"></div>'
        + (window.DLA_INNYCH ? '' : '<details class="ws-log"><summary>📋 Zapytania bez kliknięcia (<span id="ws-log-n">0</span>) — do dopisania synonimów</summary><div id="ws-log-lista"></div></details>');   // 21.12: narzędzie autora — w wersji dla innych ukryte
      const input = cont.querySelector('#ws-input');
      const suwak = cont.querySelector('#ws-ile');
      const suwakVal = cont.querySelector('#ws-ile-val');
      const status = cont.querySelector('#ws-status');
      const box = cont.querySelector('#ws-wyniki');
      let timer = null, ostatnieVec = null, ostatnieQ = "", ostatnieSkad = 'slowa', ostatniPowod = '';

      suwak.addEventListener('input', () => {
        suwakVal.textContent = suwak.value;
        if (ostatnieQ) rysuj();
      });
      function rysujLog() {
        const L = window.SzukajLog ? SzukajLog.lista() : [];
        if (!cont.querySelector('#ws-log-n')) return;   // wersja dla innych — bez listy
        cont.querySelector('#ws-log-n').textContent = L.length;
        const el = cont.querySelector('#ws-log-lista');
        if (!L.length) { el.innerHTML = '<div class="pracownia-empty">Pusto — każde zapytanie skończyło się kliknięciem w wynik.</div>'; return; }
        el.innerHTML = '<div class="ws-log-opis">Zapisane na tym komputerze. Przy START-Kompendium wszystkie wyszukania (z kliknięciami i „✗ nie to”) idą też do pliku <code>_dev/log-wyszukiwan/wyszukania.jsonl</code> — Claude przegląda go raz w tygodniu. Bez START-Kompendium: „⬇ Pobierz log” i wrzuć plik do tego folderu.</div>'
          + '<ol>' + L.slice(0, 100).map(z => '<li>' + esc(z.q) + (z.n > 1 ? ' <span class="ws-log-ile">×' + z.n + '</span>' : '') + '</li>').join('') + '</ol>'
          + '<button type="button" class="ws-log-kopiuj">📋 Kopiuj listę</button> <button type="button" class="ws-log-pobierz">⬇ Pobierz log (' + (SzukajLog.ileLog ? SzukajLog.ileLog() : 0) + ')</button> <button type="button" class="ws-log-czysc">Wyczyść</button>';
        el.querySelector('.ws-log-kopiuj').addEventListener('click', () => { try { navigator.clipboard.writeText(L.map(z => z.q + (z.n > 1 ? ' (×' + z.n + ')' : '')).join('\n')); } catch (e) {} });
        el.querySelector('.ws-log-czysc').addEventListener('click', () => { SzukajLog.wyczysc(); rysujLog(); });
        el.querySelector('.ws-log-pobierz').addEventListener('click', () => SzukajLog.pobierzLog());
      }
      if (cont.querySelector('.ws-log')) cont.querySelector('.ws-log').addEventListener('toggle', rysujLog);
      rysujLog();

      async function rozwin(wrap, item) {
        const body = wrap.querySelector('.ws-body');
        const chev = wrap.querySelector('.ws-chev');
        if (wrap.dataset.open === '1') {                 // zwiń
          body.style.display = 'none'; wrap.dataset.open = '0'; chev.textContent = '▸';
          return;
        }
        wrap.dataset.open = '1'; chev.textContent = '▾'; body.style.display = 'block';
        if (window.NaukaLog) NaukaLog.zapisz({ typ: 'szukaj-rozwin', id: item.id, tab: item.tab });
        if (wrap.dataset.loaded === '1') return;          // treść już wczytana
        body.innerHTML = '<div class="pracownia-empty">Ładowanie…</div>';
        try {
          if (window.LOADER && LOADER.wczytajTab) await LOADER.wczytajTab(item.tab);
          if (typeof wtopPelneKomorki === 'function') wtopPelneKomorki();
        } catch (e) { /* mimo błędu spróbuj wyrenderować, co jest */ }
        const c = (typeof CELLS !== 'undefined') ? CELLS.find(x => x.tab === item.tab && x.id === item.id) : null;
        // nagłówek działu / grupy (np. „Modele regresji”) nie ma własnej treści → lista haseł w środku, każde klikalne
        if (item.dzieci && item.dzieci.length && (!c || c.type === 'section' || c.type === 'subsection')) {
          body.innerHTML = '<div class="ws-dzieci-opis">W środku ' + item.dzieci.length + ' — kliknij, żeby otworzyć:</div><ul class="ws-dzieci">'
            + item.dzieci.map(x => '<li' + (x.typ === 'koncept' ? ' class="ws-dz-grupa"' : '') + '><a href="#" data-id="' + esc(x.id) + '" data-tab="' + esc(x.tab) + '">' + esc((window.SzukajSilnik ? SzukajSilnik.odkoduj(x.tytul) : x.tytul)) + '</a></li>').join('')
            + '</ul>';
          body.querySelectorAll('.ws-dzieci a').forEach(a => a.addEventListener('click', (e) => {
            e.preventDefault(); e.stopPropagation();
            if (window.Nakladka) window.Nakladka.otworz(a.dataset.id, a.dataset.tab);
            else if (typeof nawigujDoKomorki === 'function') nawigujDoKomorki(a.dataset.id, a.dataset.tab);
          }));
          wrap.dataset.loaded = '1'; return;
        }
        if (!c || typeof renderujKomorke !== 'function') {
          body.innerHTML = '<div class="pracownia-empty">Treść dostępna w dziale — użyj ↗.</div>';
          wrap.dataset.loaded = '1'; return;
        }
        let html = jednaKomorka(c);                        // wariant (b): koncept + jego metody
        if (c.type === 'koncept') {
          CELLS.filter(x => x.tab === item.tab && x.type === 'metoda' && x.koncept === c.id)
            .forEach(m => { html += jednaKomorka(m); });
        }
        body.innerHTML = html;
        // 23.10: po rozwinięciu od razu PEŁNY opis na całą szerokość — bez powtórzonego tytułu (i drugiej strzałki)
        const pierwsza = body.firstElementChild;
        if (pierwsza && pierwsza.classList.contains('metoda')) {
          const nag = pierwsza.querySelector(':scope > .metoda-naglowek');
          const prz = pierwsza.querySelector(':scope > .metoda-przyklad');
          if (nag) {
            const reg = nag.querySelector('.metoda-regula');
            if (reg && prz) { const p = document.createElement('p'); p.className = 'ws-regula'; p.innerHTML = reg.innerHTML; prz.prepend(p); }
            nag.remove();
          }
          if (prz) { prz.classList.add('open'); if (typeof initEditorIfNeeded === 'function') initEditorIfNeeded('metoda-code-ws-' + c.id); }
          pierwsza.classList.add('ws-pierwsza');
        } else if (pierwsza && pierwsza.classList.contains('koncept')) {
          const nag = pierwsza.querySelector(':scope > .koncept-naglowek'); if (nag) nag.remove();
          pierwsza.classList.add('ws-pierwsza');
        }
        const pasekOtw = document.createElement('div');
        pasekOtw.className = 'ws-otworz-haslo';
        pasekOtw.innerHTML = '<button type="button">↪ Otwórz hasło</button>';
        pasekOtw.querySelector('button').addEventListener('click', (e) => { e.stopPropagation(); if (typeof nawigujDoKomorki === 'function') nawigujDoKomorki(item.id, item.tab); });
        body.prepend(pasekOtw);
        wrap.dataset.loaded = '1';
      }

      // 17.12: 🧪 klikalne — otwiera żywy wzór w Laboratorium
      function zwPrzycisk(id) {
        const n = window.LabZw && window.LabZw.nazwa(id), T = s => (window.JEZYK && window.JEZYK.en && window.JEZYK.T ? window.JEZYK.T(s) : s);
        return '<button type="button" class="ws-zw lab-otworz-zw" data-zw="' + esc(id) + '" title="' + esc(T('Żywy wzór') + (n ? ': ' + n : '')) + '">🧪 ' + esc(T('Żywy wzór')) + '</button>';
      }
      let ostProcWs = 100;
      function wiersz(w, maxWynik, poz) {
        const wrap = document.createElement('div');
        wrap.className = 'ws-wynik-wrap' + (w.para ? ' ws-para' : '');   // 19.11 (pkt 5): pojęcie w parze pod swoim hasłem
        wrap.dataset.open = '0';
        const R = window.SzukajSilnik;
        const frag = R ? R.fragment(w, 150) : '';
        // JEDNA liczba = wynik, po którym układamy (znaczenie + słowa), 0–100 względem najlepszego wyniku → maleje od góry
        const proc0 = (maxWynik > 0 && w.wynik > 0) ? Math.max(1, Math.min(100, Math.round(100 * w.wynik / maxWynik))) : null;
        const proc = proc0 === null || w.para ? proc0 : (ostProcWs = Math.min(proc0, ostProcWs));   // 21.12 runda 3: nie rośnie w dół listy
        const kropka = '<span class="ws-kropka">·</span>';
        wrap.innerHTML =
          '<div class="ws-glowa">'
          + '<div class="ws-linia1">'
          + '<span class="ws-chev">▸</span>'
          + (w.para ? '<span class="ws-para-etyk">📖 w Słowniku:</span>' : '<span class="ws-tag ws-tag-' + tag(w).toLowerCase() + '">' + tag(w) + '</span>')
          + '<span class="ws-tytul">' + (R ? R.podswietl(w.tytul || w.id, w.trafione) : esc(w.tytul || w.id)) + '</span>'
          + (dopisek(w) ? '<span class="ws-syn">' + dopisek(w) + '</span>' : '')
          + kropka + '<span class="ws-rodzaj">' + esc(w.rodzaj) + '</span>'
          + (w.zw ? kropka + zwPrzycisk(w.id) : '')
          + (proc !== null && !w.para ? '<span class="ws-score" title="dopasowanie (znaczenie + słowa) — 100 = najlepszy wynik tego wyszukiwania; wyniki ułożone od najwyższego">' + proc + '%</span>' : '<span class="ws-score"></span>')
          + '<a class="ws-nie" title="✗ nie to — ten wynik tu nie pasuje (zapisuje się do przeglądu śmieci)">✗</a>'
          + '<a class="ws-otworz" title="podgląd (← Wróć zostawia Cię tutaj)">↗</a>'
          + '</div>'
          + (frag ? '<div class="ws-frag">' + frag + '</div>' : '')
          + '</div>'
          + '<div class="ws-body" style="display:none;"></div>';
        wrap.querySelector('.ws-glowa').addEventListener('click', (e) => {
          if (e.target.closest('.lab-otworz-zw')) return;   // 17.12: 🧪 otwiera żywy wzór (js/laboratorium.js), nie rozwija wyniku
          if (e.target.closest('.ws-nie')) {
            e.stopPropagation();
            if (window.SzukajLog) SzukajLog.nieTo(ostatnieQ, w.id, poz);
            wrap.classList.add('ws-odrzucony');
            return;
          }
          if (window.SzukajLog) SzukajLog.klik(w.id, poz);
          if (e.target.closest('.ws-otworz')) {
            e.stopPropagation();
            if (window.Nakladka) window.Nakladka.otworz(w.id, w.tab);
            else if (typeof nawigujDoKomorki === 'function') nawigujDoKomorki(w.id);
            return;
          }
          rozwin(wrap, w);
        });
        return wrap;
      }

      function rysuj() {
        const ile = parseInt(suwak.value, 10);
        const wsz = window.SzukajSilnik && SzukajSilnik.analizuj(ostatnieQ).tryb === 'wszystkie';
        const r = szukajSilnikiem(ostatnieQ, ostatnieVec, wsz ? Math.max(ile, 30) : ile);
        const top = r.wyniki;
        // status: w jakim trybie szukaliśmy
        const nBez = ostatnieVec ? bezWektora() : 0;
        let st = '';
        if (ostatnieSkad === 'serwer') st = 'Szukam po znaczeniu i po słowach.';
        else if (ostatnieSkad === 'przegladarka') st = 'Szukam po znaczeniu (model w przeglądarce — mniej dokładny niż serwer Python z <code>START-Kompendium</code>) i po słowach.';
        else if (ostatnieSkad === 'ladowanie') st = 'Na razie po słowach — doliczam znaczenie… (pierwsze użycie bez serwera Python pobiera model, chwilę to trwa)';
        else if (window.DLA_INNYCH) st = '<span class="ws-tylko-slowa">' + ((window.JEZYK && window.JEZYK.en)   // 21.12: bez nazw plików i serwera
          ? 'ℹ Searching by words (with inflection, typos and a PL↔EN dictionary). Results are there, just less accurate for descriptions “in your own words”.'
          : 'ℹ Szukam po słowach (z odmianą, literówkami i słownikiem PL↔EN). Wyniki są, tylko mniej trafne przy opisach „własnymi słowami”.') + '</span>';
        else st = '<span class="ws-tylko-slowa">ℹ Szukam tylko po słowach (z odmianą, literówkami i słownikiem PL↔EN) — '
          + (ostatniPowod === 'brak-wektorow' ? 'brak pliku <code>data/embeddingi.js</code>.' : 'model znaczeń niedostępny (brak internetu albo serwera Python z <code>START-Kompendium</code>).')
          + ' Wyniki są, tylko mniej trafne przy opisach „własnymi słowami”.</span>';
        if (r.tryb === 'jak') st += ' <span class="ws-tryb">Pytanie „jak…” — najpierw hasła i przepisy.</span>';
        if (r.tryb === 'kod') st += ' <span class="ws-tryb">Wklejony kod — hasła funkcji z kodu.</span>';
        if (r.tryb === 'błąd') st += ' <span class="ws-tryb">Komunikat błędu — najpierw hasła o przyczynie.</span>';
        if (r.tryb === 'wszystkie') st += ' <span class="ws-tryb">„Wszystkie sposoby” — pogrupowane wg narzędzia.</span>';
        if (nBez) st += '<span class="ws-oczekuje">⏳ ' + nBez + ' wpisów czeka na przeliczenie wektorów — do tego czasu szukam ich po słowach (przeliczy je <code>START-Kompendium</code>).</span>';
        if (r.poprawka) st += '<div class="ws-poprawka">Czy chodziło Ci o: <a href="#" class="ws-popr">' + esc(r.poprawka) + '</a>?</div>';
        status.innerHTML = st;
        const pop = status.querySelector('.ws-popr');
        if (pop) pop.addEventListener('click', (e) => { e.preventDefault(); input.value = r.poprawka; szukaj(r.poprawka); });

        const mostek = (slabe) => {
          if (typeof window.otworzAutoautora !== 'function' || window.DLA_INNYCH) return null;   // 21.12: w wersji dla innych Auto-autor jest „wkrótce”
          const d = document.createElement('div');
          d.className = 'ws-mostek' + (slabe ? ' slabe' : '');
          d.innerHTML = (slabe ? '<span>Słabe dopasowanie — możliwe, że tego jeszcze nie ma.</span> ' : '<span>Nie ma tego, czego szukasz?</span> ')
            + '<button class="ws-mostek-btn">➕ Dopisz przez auto-autora</button>';
          d.querySelector('button').addEventListener('click', () => window.otworzAutoautora(ostatnieQ));
          return d;
        };
        const slabe = !top.length || (top[0].podob != null && top[0].podob < PROG_JEST && !top.some(t => t.pelne)) || (top[0].cos === null && top[0].slowa < 0.25);
        box.innerHTML = '';
        if (!top.length) { box.innerHTML = '<div class="pracownia-empty">Brak dopasowań.</div>'; const m = mostek(true); if (m) box.appendChild(m); return; }
        if (slabe) { const m = mostek(true); if (m) box.appendChild(m); }
        const maxW = top.reduce((m, w) => Math.max(m, w.wynik || 0), 0);
        const pokazane = [];
        if (r.grupy) {
          r.grupy.forEach(g => {
            const h = document.createElement('div'); h.className = 'ws-grupa';
            h.textContent = g.narzedzie + ' (' + g.wyniki.length + ')';
            box.appendChild(h); ostProcWs = 100;
            g.wyniki.forEach(w => { pokazane.push(w.id); box.appendChild(wiersz(w, maxW, pokazane.length)); });
          });
        } else ostProcWs = 100, top.slice(0, ile).forEach(w => { pokazane.push(w.id); box.appendChild(wiersz(w, maxW, pokazane.length)); });
        if (window.SzukajLog && SzukajLog.wyniki) SzukajLog.wyniki(ostatnieQ, pokazane, r.tryb);
        if (!slabe) { const m = mostek(false); if (m) box.appendChild(m); }
      }

      async function szukaj(q) {
        q = (q || '').trim();
        if (q.length < 1) { box.innerHTML = ''; status.textContent = ''; return; }
        ostatnieQ = q; ostatnieVec = null; ostatnieSkad = q.length >= 3 ? 'ladowanie' : 'slowa';
        rysuj();                                   // od razu wynik po słowach — model doliczy znaczenie
        if (window.SzukajLog) SzukajLog.zapytanie(q, 'pracownia');
        if (window.NaukaLog) NaukaLog.zapisz({ typ: 'zapytanie', id: '', q: q });
        if (q.length < 3) return;
        const W = await wektorLubNic(q);
        if (q !== ostatnieQ) return;               // w międzyczasie wpisano coś innego
        ostatnieVec = W.vec; ostatnieSkad = W.skad; ostatniPowod = W.powod || '';
        rysuj();
      }

      input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => szukaj(input.value), 400); });
      input.addEventListener('keydown', e => { if (e.key === 'Enter') { clearTimeout(timer); szukaj(input.value); } });
      input.focus();
    }
  };

  // ===== PASEK U GÓRY (14.11, czat 3) — wyszukiwarka zawsze widoczna w górnym pasku =====
  // Ten sam silnik co Pracownia → 🔍 Szukaj: najpierw od razu po słowach, po chwili doliczone znaczenie (wektor).
  // Lista: 8 wyników po 2 linijki (jak wariant A); ↑ ↓ Enter, Esc, skrót „/” albo Ctrl+K.
  // Enter → wybrany albo pierwszy wynik (21.12); Shift + Enter (albo „Wszystkie wyniki”) → Pracownia → 🔍 Szukaj z tym zapytaniem.
  (function pasek() {
    const box = document.getElementById('pasek-szukaj');
    if (!box) return;
    const inp = box.querySelector('#ps-input'), lista = box.querySelector('#ps-wyniki');
    const ILE = 8;
    let timer = null, ostQ = '', ostVec = null, ostSkad = 'slowa', wybrany = -1, wyniki = [];

    function zamknij() { lista.hidden = true; box.classList.remove('otwarty'); wybrany = -1; }
    function otworz() { if (lista.innerHTML) { lista.hidden = false; box.classList.add('otwarty'); } }
    function idzDo(w) {
      if (window.SzukajLog) SzukajLog.klik(w.id, wyniki.indexOf(w) + 1);
      zamknij(); inp.blur();
      if (typeof nawigujDoKomorki === 'function') nawigujDoKomorki(w.id, w.tab);
    }
    function wszystkie() {
      const q = inp.value.replace(/^\s*\/+\s*/, '').trim(); if (!q) return;
      if (window.SzukajLog) SzukajLog.klik();
      zamknij(); inp.blur();
      if (window.otworzSzukajWPracowni) window.otworzSzukajWPracowni(q);
    }
    function zaznacz(i) {
      const el = lista.querySelectorAll('.ps-hit');
      if (!el.length) return;
      wybrany = (i + el.length) % el.length;
      el.forEach((e, k) => e.classList.toggle('wybrany', k === wybrany));
      el[wybrany].scrollIntoView({ block: 'nearest' });
    }

    function rysuj() {
      const R = window.SzukajSilnik;
      const r = szukajSilnikiem(ostQ, ostVec, 30);
      // „wszystkie sposoby”: po 2 najlepsze z każdej grupy (Python / NumPy / pandas / SQL…), z nagłówkiem grupy
      const naglowki = {};
      if (r.grupy) {
        wyniki = [];
        const naGrupe = Math.max(2, Math.floor(10 / r.grupy.length));   // jedna grupa („rodzaje wykresów”) → do 10 pod sobą
        r.grupy.forEach(g => { naglowki[wyniki.length] = g.narzedzie + (g.wyniki.length > naGrupe ? ' (' + g.wyniki.length + ')' : ''); wyniki.push(...g.wyniki.slice(0, naGrupe)); });
        wyniki = wyniki.slice(0, 12);
      } else { wyniki = r.wyniki.slice(0, ILE); if (r.wyniki[ILE] && r.wyniki[ILE].para) wyniki.push(r.wyniki[ILE]); }   // para nie rozcięta na końcu listy
      wybrany = -1;
      // 17.12: hasło z żywym wzorem → pod nim osobny wiersz „🧪 Żywy wzór: … · Laboratorium” (raz na wzór)
      const zwByly = new Set(), T = s => (window.JEZYK && window.JEZYK.en && window.JEZYK.T ? window.JEZYK.T(s) : s);
      const zwWiersz = w => {
        if (!w.zw || !window.LabZw) return '';
        const k = window.LabZw.klucz(w.id), n = k && window.LabZw.nazwa(k); if (!n || zwByly.has(k)) return ''; zwByly.add(k);
        return '<a href="#" class="ps-zwhit lab-otworz-zw" data-zw="' + esc(k) + '"><span class="ps-l1"><span class="ps-para-etyk">🧪 ' + esc(T('Żywy wzór')) + ':</span>'
          + '<span class="ps-tytul">' + esc(n) + '</span><span class="ps-kropka">·</span><span class="ps-rodzaj">' + esc(T('Laboratorium')) + '</span></span></a>';
      };
      const maxW = wyniki.reduce((m, w) => Math.max(m, w.wynik || 0), 0);
      let h = '';
      if (r.poprawka) h += '<div class="ps-popr">Czy chodziło Ci o: <a href="#" data-popr="' + esc(r.poprawka) + '">' + esc(r.poprawka) + '</a>?</div>';
      h += zadaniaWiersz(ostQ);
      if (!wyniki.length) h += '<div class="ps-pusto">Brak dopasowań — spróbuj innymi słowami albo otwórz pełne wyszukiwanie.</div>';
      let ostProc = 100;
      h += wyniki.map((w, i) => {
        // 21.12 runda 3: procent nie rośnie w dół listy (wyniki bywają przestawione, np. hasło przed pojęciem) — „100% pod 96%” myliło
        const proc0 = (maxW > 0 && w.wynik > 0) ? Math.max(1, Math.min(100, Math.round(100 * w.wynik / maxW))) : null;
        const proc = proc0 === null || w.para ? proc0 : (ostProc = Math.min(proc0, ostProc));
        const frag = R ? R.fragment(w, 120) : '';
        // 19.11 (pkt 5): para „hasło + pojęcie” — pojęcie lekko wcięte pod swoim hasłem, bez osobnego procentu
        return (naglowki[i] ? '<div class="ps-grupa">' + esc(naglowki[i]) + '</div>' : '') + '<a href="#" class="ps-hit' + (w.para ? ' ps-para' : '') + '" data-i="' + i + '">'
          + '<span class="ps-l1">'
          + (w.para ? '<span class="ps-para-etyk">📖 w Słowniku:</span>' : '<span class="ws-tag ws-tag-' + tag(w).toLowerCase() + '">' + tag(w) + '</span>')
          + '<span class="ps-tytul">' + (R ? R.podswietl(w.tytul || w.id, w.trafione) : esc(w.tytul || w.id)) + '</span>'
          + (dopisek(w) ? '<span class="ps-syn">' + dopisek(w) + '</span>' : '')
          + (w.rodzaj ? '<span class="ps-kropka">·</span><span class="ps-rodzaj">' + esc(w.rodzaj) + '</span>' : '')
          + (w.zw ? '<span class="ps-kropka">·</span><span title="ma żywy wzór w Laboratorium">🧪</span>' : '')
          + (proc !== null && !w.para ? '<span class="ps-proc">' + proc + '%</span>' : '')
          + '<span class="ps-nie" title="✗ nie to — ten wynik tu nie pasuje (zapisuje się do przeglądu śmieci)">✗</span>'
          + '</span>'
          + (frag ? '<span class="ps-frag">' + frag + '</span>' : '')
          + '</a>' + zwWiersz(w);
      }).join('');
      const tryby = { jak: 'pytanie „jak…”', kod: 'wklejony kod', 'błąd': 'komunikat błędu', wszystkie: '„wszystkie sposoby” — najlepsze z każdej grupy, reszta w Pracowni' };
      const skad = ostSkad === 'ladowanie' ? '⏳ doliczam znaczenie…' : (ostSkad === 'slowa' ? 'tylko po słowach' : 'znaczenie + słowa');
      const _Ts = x => (window.JEZYK && window.JEZYK.en && window.JEZYK.T ? window.JEZYK.T(x) : x);   // 20.12: EN — stopka
      h += '<div class="ps-stopka"><span class="ps-info">' + _Ts(skad) + (tryby[r.tryb] ? ' · ' + _Ts(tryby[r.tryb]) : '') + '</span>'
        + '<a href="#" class="ps-wszystkie">' + (window.matchMedia && matchMedia('(pointer: coarse)').matches ? 'Wszystkie wyniki, podgląd i rozwijanie → Pracownia' : 'Wszystkie wyniki, podgląd i rozwijanie → Pracownia (Shift + ↵)') + '</a></div>';   // 21.12 runda 6 (C6): bez skrótu klawiatury na dotyku
      lista.innerHTML = h;
      if (window.SzukajLog && SzukajLog.wyniki) SzukajLog.wyniki(ostQ, wyniki.map(w => w.id), r.tryb);
      otworz();
    }

    // 22.12 runda 8: „zadania pandas”, „ćwiczenia sql”, „exercises” → na górze listy odsyłacz do zadań w Pracowni
    const ZAD_TEMATY = [[/pandas|dataframe|ramk/, 'pandas1', 'pandas'], [/sql/, 'sql', 'SQL'], [/numpy/, 'numpy', 'NumPy'], [/statyst|statist/, 'statystyka', 'statystyka', 'statistics'],
      [/wykres|wizual|matplotlib|seaborn|chart|plot/, 'wizualizacja', 'wykresy', 'charts'], [/klasyfik|classif/, 'ml-klasyfikacja', 'klasyfikacja', 'classification'], [/regres/, 'ml-regresja', 'regresja', 'regression'],
      [/sieci|neuron|neural/, 'ml-sieci', 'sieci neuronowe', 'neural networks'], [/\bml\b|uczeni|machine|model/, 'ml-przygotowanie', 'uczenie maszynowe', 'machine learning'], [/petl|loop/, 'petle', 'pętle', 'loops'],
      [/funkcj|function/, 'funkcje', 'funkcje', 'functions'], [/\blist/, 'listy', 'listy', 'lists'], [/napis|tekst|string|text/, 'napisy', 'napisy', 'strings'], [/klas[ayę]?\b|obiekt|class/, 'klasy', 'klasy', 'classes'], [/./, 'py-podstawy', 'Python']];
    function zadaniaWiersz(q) {
      const f = typeof foldPL === 'function' ? foldPL(q) : String(q || '').toLowerCase();
      if (!/\b(zadani\w*|zadan|cwicz\w*|exercis\w*|practi[cs]e)\b/.test(f)) return '';
      const EN = !!(window.JEZYK && window.JEZYK.en), t = ZAD_TEMATY.find(x => x[0].test(f.replace(/\b(zadani\w*|zadan|cwicz\w*|exercis\w*|practi[cs]e)\b/g, ' ') || ' '));
      return '<a href="#zadania/' + t[1] + '/easy" class="ps-zadania"><span class="ps-l1"><span class="ps-tytul">✍️ ' + (EN ? 'Exercises: ' : 'Zadania: ') + esc(EN ? (t[3] || t[2]) : t[2]) + '</span><span class="ps-kropka">·</span><span class="ps-rodzaj">' + (EN ? 'Workshop' : 'Pracownia') + '</span></span></a>';
    }

    async function szukaj(q) {
      q = (q || '').replace(/^\s*\/+\s*/, '').trim();   // „/” ze skrótu wpisany przypadkiem — pomijamy
      if (!q) { lista.innerHTML = ''; zamknij(); return; }
      ostQ = q; ostVec = null; ostSkad = q.length >= 3 ? 'ladowanie' : 'slowa';
      rysuj();
      if (window.SzukajLog) SzukajLog.zapytanie(q, 'pasek');
      if (q.length < 3) return;
      const W = await wektorLubNic(q);
      if (q !== ostQ) return;
      ostVec = W.vec; ostSkad = W.skad;
      rysuj();
    }

    inp.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => szukaj(inp.value), 250); });
    inp.addEventListener('focus', () => { if (inp.value.trim()) otworz(); });
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); if (lista.hidden) otworz(); zaznacz(wybrany + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); zaznacz(wybrany - 1); }
      else if (e.key === 'Escape') { if (!lista.hidden) zamknij(); else { inp.value = ''; inp.blur(); } }
      else if (e.key === 'Enter') {
        e.preventDefault(); clearTimeout(timer);
        // 21.12 (test na sucho): Enter = wybrany albo PIERWSZY wynik; pełna lista w Pracowni — Shift + Enter
        if (!e.shiftKey && wybrany >= 0 && wyniki[wybrany]) idzDo(wyniki[wybrany]);
        else if (!e.shiftKey && wyniki[0]) idzDo(wyniki[0]);
        else wszystkie();
      }
    });
    lista.addEventListener('mousedown', (e) => e.preventDefault());   // klik w listę nie zabiera fokusu z pola
    lista.addEventListener('click', (e) => {
      const a = e.target.closest('a'); if (!a) return;
      if (a.classList.contains('ps-zadania')) { zamknij(); return; }   // zwykły link #zadania/…
      e.preventDefault();
      if (a.dataset.popr) { inp.value = a.dataset.popr; szukaj(a.dataset.popr); return; }
      if (a.classList.contains('ps-wszystkie')) { wszystkie(); return; }
      if (a.classList.contains('ps-zwhit')) { zamknij(); return; }   // otwiera js/laboratorium.js (.lab-otworz-zw)
      const w = wyniki[+a.dataset.i];
      if (w && e.target.closest('.ps-nie')) {   // 15.11: „✗ nie to” — zapis do przeglądu śmieci, bez przechodzenia do hasła
        if (window.SzukajLog) SzukajLog.nieTo(ostQ, w.id, +a.dataset.i + 1);
        a.classList.add('ps-odrzucony'); return;
      }
      if (w) idzDo(w);
    });
    document.addEventListener('mousedown', (e) => { if (!box.contains(e.target)) zamknij(); });
    // skrót: „/” (poza polami do pisania i edytorem kodu) albo Ctrl+K
    document.addEventListener('keydown', (e) => {
      const t = e.target, pisze = t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || (t.closest && t.closest('.CodeMirror')));
      if ((e.key === '/' && !pisze && !e.ctrlKey && !e.metaKey && !e.altKey) || ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K'))) {
        e.preventDefault(); inp.focus(); inp.select();
      }
    });
    // link do sprawdzenia: localhost:8000/#s/<zapytanie> — wpisuje zapytanie w pasek
    function zHasha() {
      const raw = location.hash.slice(1);
      if (!raw.startsWith('s/')) return;
      const q = dekodujHash(raw.slice(2));
      inp.value = q; inp.focus(); szukaj(q);
    }
    window.addEventListener('hashchange', zHasha);
    setTimeout(zHasha, 300);
    window.PasekSzukaj = { szukaj: (q) => { inp.value = q; inp.focus(); return szukaj(q); } };
  })();
})();
