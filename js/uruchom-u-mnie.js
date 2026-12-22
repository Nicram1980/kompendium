// Ciemne bloki kodu <pre class="kod-statyczny"> (Keras / PyTorch / TF i inne fragmenty Pythona spoza przeglądarki):
// 1) WYGLĄD — zawsze (też z dysku, bez START): blok z kodem Pythona dostaje ten sam edytor co zwykłe bloki strony
//    (CodeMirror monokai, numery linii, kolory, zawijanie długich linii, tylko do odczytu). Bloki terminala / git zostają.
// 2) „▶ Uruchom u mnie” (krok 3K) — tylko gdy stronę podaje START-Kompendium (start_kompendium.py):
//    GET /lokalny-python/stan zwraca wersje bibliotek, POST /lokalny-python/uruchom liczy kod Pythonem na tym komputerze.
//    Przycisk dostają tylko bloki <pre class="kod-statyczny uruchamialny"> (samodzielne przykłady z importami i danymi);
//    fragmenty wycinkowe zostają do czytania. Wynik pod blokiem — jak przy zwykłym „Uruchom”.
(function () {
  'use strict';
  const NAGLOWKI = { 'X-Kompendium': '1' };
  let stan = null;          // odpowiedź /stan (null, gdy usługi nie ma)
  // API dla innych plików (pracownia.js — zadania z puli z polem `lokalny`, krok 4b)
  window.UruchomUMnie = {
    get stan() { return stan; },
    biblioteki: kod => biblioteki(kod),
    uruchomKod: kod => uruchomKod(kod),
    zainstaluj: co => zainstaluj(co),          // 3K czat 3: pip w Pythonie START (Pracownia → 🔧 Ten komputer też tego używa)
    odswiez: () => odswiez(),
    przyZmianie: fn => { if (typeof fn === 'function') sluchacze.push(fn); },
    // 29.11 (XGBoost / LightGBM / CatBoost w uproszczonym haśle): pasek „Zainstaluj / Colab” pod wynikiem, gdy kodu nie da się policzyć
    brakuje: kod => brakuje(biblioteki(kod), kod),
    tylkoColab: kod => tylkoColab(kod),   // 16.12: [] = kod da się policzyć na tym komputerze (są biblioteki w działających wersjach)
    pasekInne: (el, kod) => { el._uumKod = kod; const bib = biblioteki(kod), brak = stan ? brakuje(bib, kod) : bib; el.innerHTML = paskiInne(bib, brak, kod); podepnijInne(el, () => kod); },
    // 16.12: kod padł na komputerze przez bibliotekę (brak accelerate, stary gensim…) → sam pasek Colab, bez instalowania
    // dwie drogi naraz: ⬇ zainstaluj / zaktualizuj zestaw (gdy jest START) albo Colab
    pasekColab: (el, kod) => {
      const zest = stan ? zestawy(biblioteki(kod)).filter(co => !(co === 'nlp' && tylkoColab(kod))) : [];
      el.innerHTML = '<span class="uum-info">🖥️ Dwie drogi: ' + (zest.length ? 'zainstaluj / zaktualizuj biblioteki jednym kliknięciem' : 'otwórz stronę przez <b>START-Kompendium</b> i doinstaluj biblioteki' + (window.KOMPENDIUM ? KOMPENDIUM.pobierz() : '')) + ' albo — bez instalowania — uruchom kod w <b>Google Colab</b> (za darmo, konto Google, brakujące biblioteki doinstaluje pierwsza linijka).</span>'
        + zest.map(co => '<button type="button" class="uum-btn uum-inst" data-co="' + co + '">⬇ Zainstaluj ' + nazwaZestawu(co) + '</button>').join('')
        + przyciskiColab(kod) + '<div class="uum-inst-stan" hidden></div>';
      podepnijInne(el, () => kod);
    }
  };
  const sluchacze = [];

  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }   // " — trafia też do data-rel

  // ── 1) wygląd ──────────────────────────────────────────────────────────────────────────────────────────────
  function toPython(kod) {
    const pierwsza = (kod.split('\n').find(l => l.trim()) || '').trim();
    if (/^(git |REM\b|mkdir |cd |pip |conda |python -m |source |<<<<|[$>] )/.test(pierwsza)) return false;
    return /^\s*(import |from \S+ import )|\b(keras|torch|nn|layers|np|pd|plt|tf|model|df)\.|\w+\s*=\s*\S|\bdef |print\(/m.test(kod);
  }

  const widok = typeof IntersectionObserver === 'function'
    ? new IntersectionObserver(wpisy => wpisy.forEach(w => {
        if (w.isIntersecting) { widok.unobserve(w.target); pokoloruj(w.target); }
      }), { rootMargin: '200px' })
    : null;

  function pokoloruj(pre) {
    if (pre.dataset.pokolorowane || typeof CodeMirror !== 'function') return;
    pre.dataset.pokolorowane = '1';
    const kod = pre.textContent.replace(/\s+$/, '');
    const wrap = document.createElement('div');
    wrap.className = 'code-wrap kod-statyczny-cm';
    pre.insertAdjacentElement('beforebegin', wrap);
    pre.hidden = true;
    CodeMirror(wrap, {
      value: kod, mode: 'python', theme: 'monokai', lineNumbers: true, lineWrapping: true,
      readOnly: true, indentUnit: 4, viewportMargin: Infinity
    });
  }

  function przygotujWyglad(pre) {
    if (pre.dataset.wygladGotowy) return;
    pre.dataset.wygladGotowy = '1';
    if (!toPython(pre.textContent)) return;
    // edytor tworzymy dopiero, gdy blok pojawi się na ekranie (w zwiniętym haśle CodeMirror źle liczy wymiary)
    if (widok) widok.observe(pre); else pokoloruj(pre);
  }

  // ── 2) „▶ Uruchom u mnie” ──────────────────────────────────────────────────────────────────────────────────
  // jakich bibliotek potrzebuje kod (wszystkie muszą być na komputerze)
  function biblioteki(kod) {
    const b = [];
    if (/^\s*import tensorflow|^\s*from tensorflow\b/m.test(kod)) b.push('tensorflow');
    if (/^\s*import keras|^\s*from keras\b/m.test(kod)) b.push('keras');
    if (/^\s*import torch|^\s*from torch\b/m.test(kod)) b.push('torch');
    // 17.12 (YOLO / torchvision): torchvision to osobna paczka obok torch; ultralytics + skimage (zdjęcie data.coffee) — zestaw Ultralytics
    for (const n of ['torchvision', 'ultralytics', 'skimage', 'xgboost', 'lightgbm', 'catboost', 'gensim', 'transformers', 'datasets', 'umap', 'prophet', 'mlflow', 'gymnasium', 'stable_baselines3']) if (new RegExp('^\\s*(import|from) ' + n + '\\b', 'm').test(kod)) b.push(n);   // 29.11: boosting spoza sklearn
    // zestaw PyTorch też instaluje scikit-image (zdjęcia data.coffee / chelsea w przykładach torchvision); Ultralytics — swój
    if (b.includes('skimage') && b.includes('ultralytics')) b.splice(b.indexOf('skimage'), 1);
    // skimage sam w sobie działa w przeglądarce — liczy się tylko obok sieci (inaczej zwykły blok dostałby „Uruchom u mnie”)
    if (b.length === 1 && b[0] === 'skimage') b.length = 0;
    return b;
  }
  const NAZWA = { keras: 'Keras', torch: 'PyTorch', tensorflow: 'TensorFlow', xgboost: 'XGBoost', lightgbm: 'LightGBM', catboost: 'CatBoost', gensim: 'gensim', transformers: 'Transformers', datasets: 'datasets', umap: 'umap-learn', prophet: 'Prophet', mlflow: 'MLflow', gymnasium: 'Gymnasium', stable_baselines3: 'Stable-Baselines3', accelerate: 'accelerate', torchvision: 'torchvision', ultralytics: 'Ultralytics', skimage: 'scikit-image' };

  // 16.12 (Marcin: „kod u mnie nie ma padać”): sprawdzamy PRZED uruchomieniem, nie tylko „czy jest biblioteka”:
  // gensim < 4.3.3 nie działa z SciPy ≥ 1.13 (brak triu), Trainer potrzebuje accelerate, gensim nie ma paczek dla Pythona 3.14+
  function wersja(v) { return String(v || '0').split(/[^\d]+/).filter(Boolean).slice(0, 3).map(Number); }
  function starsza(v, w) { const a = wersja(v), b = wersja(w); for (let i = 0; i < 3; i++) { if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) < (b[i] || 0); } return false; }
  function brakuje(bib, kod) {
    if (!stan) return bib.slice();
    const b = bib.filter(n => !stan[n] || (n === 'gensim' && starsza(stan[n], '4.3.3')));
    if (bib.includes('transformers') && /\bTrainer\b/.test(kod || '') && !stan.accelerate) b.push('accelerate');
    return b;
  }
  // gensim brak / za stary, a Python 3.14+ → zainstalować się nie da (brak gotowych paczek) — zostaje Colab
  function tylkoColab(kod) {
    return !!stan && !starsza(stan.python, '3.14') && brakuje(biblioteki(kod), kod).includes('gensim');
  }

  function opisWersji(bib) {
    return bib.map(n => NAZWA[n] + ' ' + stan[n] + (n === 'keras' && stan.backend ? ' · ' + stan.backend : '')).join(', ');
  }

  // kod → Python na tym komputerze; zwraca odpowiedź usługi { wyjscie, bledy, obrazy, kod_wyjscia, przerwane, czas } (rzuca przy braku połączenia)
  async function uruchomKod(kod) {
    const r = await fetch('/lokalny-python/uruchom', {
      method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json' }, NAGLOWKI),
      body: JSON.stringify({ kod: kod })
    });
    const d = await r.json();
    if (!r.ok) throw Object.assign(new Error(d.blad || ('błąd ' + r.status)), { odpowiedz: true });
    return d;
  }
  // wydruk + wykresy + błędy jak pod zwykłym „Uruchom”
  // 17.12: pasek pobierania (tqdm) — tylko ostatni stan; działa też ze starszym oknem START (bez restartu)
  function czysc(t) {
    const l = String(t || '').replace(/\r\n/g, '\n').replace(/\x1b\[[0-9;?]*[A-Za-z]/g, '').split('\n')
      .map(x => x.split('\r').pop());
    const pasek = /^\s*\d{1,3}%\|/;
    return l.filter((x, i) => !(pasek.test(x) && i + 1 < l.length && pasek.test(l[i + 1]))).join('\n');
  }
  function wynikHtml(d) {
    d = Object.assign({}, d, { wyjscie: czysc(d.wyjscie), bledy: czysc(d.bledy) });
    const tekst = (d.wyjscie || '').replace(/\s+$/, '');
    let h = '';
    if (tekst) h += esc(tekst);
    (d.obrazy || []).forEach(b => { h += '<img alt="wykres z przykładu" src="data:image/png;base64,' + b + '">'; });
    if (d.bledy && d.bledy.trim()) h += '<span class="uum-err">' + (h ? '\n' : '') + esc(d.bledy.replace(/\s+$/, '')) + '</span>';
    if (!h) h = '<i>(przykład nic nie wypisał)</i>';
    if (d.przerwane) h += '<span class="uum-err">\n⚠ ' + esc(d.przerwane) + '</span>';
    return h;
  }

  function udekoruj(pre) {
    if (pre.dataset.uruchomGotowe) return;
    pre.dataset.uruchomGotowe = '1';
    const bib = biblioteki(pre.textContent);
    if (!bib.length) return;
    const brak = stan ? brakuje(bib, pre.textContent) : bib;
    const pasek = document.createElement('div');
    pasek.className = 'uum-pasek';
    if (!stan || brak.length) {            // 3K czat 3: brak START albo brak bibliotek → instalacja / Colab / notatnik
      pasek.classList.add('uum-pasek-inne');
      pasek.innerHTML = paskiInne(bib, brak, pre.textContent);
      pre.insertAdjacentElement('afterend', pasek);
      podepnijInne(pasek, () => pre.textContent);
      return;
    }
    pasek.innerHTML = '<button type="button" class="uum-start">▶ Uruchom u mnie</button><button type="button" class="uum-stop" hidden>■ Zatrzymaj</button>'
        + '<span class="uum-info">' + esc(opisWersji(bib)) + ' — liczy Python na Twoim komputerze</span>';
    pre.insertAdjacentElement('afterend', pasek);
    const wynik = document.createElement('div');
    wynik.className = 'output uum-wynik';
    pasek.insertAdjacentElement('afterend', wynik);
    const bStart = pasek.querySelector('.uum-start'), bStop = pasek.querySelector('.uum-stop');
    const status = document.createElement('span');
    status.className = 'uum-info uum-licznik';
    pasek.appendChild(status);
    bStop.onclick = () => fetch('/lokalny-python/zatrzymaj', { method: 'POST', headers: NAGLOWKI });
    bStart.onclick = async () => {
      bStart.disabled = true; bStop.hidden = false;
      wynik.classList.add('show'); wynik.classList.remove('has-error');
      wynik.innerHTML = '<i>Liczy się… (pierwsze uruchomienie dłużej — biblioteka się ładuje)</i>';
      const t0 = Date.now();
      status.textContent = '0 s';
      const zegar = setInterval(() => { status.textContent = Math.round((Date.now() - t0) / 1000) + ' s'; }, 1000);
      try {
        let d;
        try { d = await uruchomKod(pre.textContent); }
        catch (e) { if (!e.odpowiedz) throw e; wynik.classList.add('has-error'); wynik.textContent = e.message; status.textContent = ''; return; }
        const ok = d.kod_wyjscia === 0 && !d.przerwane;
        const tekst = (d.wyjscie || '').replace(/\s+$/, '');
        wynik.innerHTML = wynikHtml(d);
        if (!ok && !tekst) wynik.classList.add('has-error');
        status.textContent = (d.przerwane ? '⚠ przerwane' : (ok ? '✓ gotowe' : '✗ błąd')) + ' · ' + d.czas + ' s';
        if (window.NaukaLog && NaukaLog.zapisz) try { NaukaLog.zapisz({ typ: 'uruchom-u-mnie', bib: bib.join('+'), ok: ok }); } catch (e) { }
      } catch (e) {
        wynik.classList.add('has-error');
        wynik.textContent = 'Brak połączenia z Pythonem na komputerze — czy okno START-Kompendium jest otwarte?';
        status.textContent = '';
      } finally {
        clearInterval(zegar); bStart.disabled = false; bStop.hidden = true;
      }
    };
  }

  function skanuj(korzen) {
    if (!korzen) return;
    const k = korzen.querySelectorAll ? korzen : document;
    k.querySelectorAll('pre.kod-statyczny').forEach(przygotujWyglad);
    if (gotowy) k.querySelectorAll('pre.kod-statyczny.uruchamialny').forEach(udekoruj);
  }

  // ── 2b) 3K czat 3: nie da się policzyć tu i teraz → „Zainstaluj” (jest START) / „Colab” / notatnik .ipynb ──────
  let gotowy = false;                       // true, gdy wiadomo już, czy START odpowiada (inaczej przyciski by mrugały)
  const ZESTAW = { accelerate: 'nlp', keras: 'keras', tensorflow: 'keras', torch: 'torch', xgboost: 'boosting', lightgbm: 'boosting', catboost: 'boosting', gensim: 'nlp', transformers: 'nlp', datasets: 'nlp', umap: 'umap', prophet: 'prophet', mlflow: 'mlflow', gymnasium: 'gymnasium', stable_baselines3: 'sb3', torchvision: 'torch', ultralytics: 'ultralytics', skimage: 'torch' };   // 17.12: torchvision w zestawie PyTorch   // 15.12: NLP; 16.12: UMAP, Prophet, MLflow
  const ZESTAW_NAZWA = { keras: 'Keras + TensorFlow', torch: 'PyTorch + torchvision', boosting: 'XGBoost + LightGBM + CatBoost', nlp: 'gensim + Transformers + datasets', umap: 'umap-learn (UMAP)', prophet: 'Prophet', mlflow: 'MLflow', ultralytics: 'Ultralytics (YOLO, SAM)', gymnasium: 'Gymnasium', sb3: 'Stable-Baselines3 + Gymnasium' }   // 18.12: RL;

  function odcisk(kod) {                    // FNV-1a 32 bit — ten sam w _radar/notatniki.py
    let h = 0x811c9dc5;
    for (let i = 0; i < kod.length; i++) { h ^= kod.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return ('0000000' + h.toString(16)).slice(-8);
  }
  function notatnik(kod) {
    const N = window.NOTATNIKI;
    return N && N.bloki ? N.bloki[odcisk(kod.replace(/\r/g, '').trim())] || null : null;
  }
  function adresColab(rel) {
    const N = window.NOTATNIKI;
    return N && N.colab && rel ? 'https://colab.research.google.com/github/' + N.colab + '/blob/' + (N.galaz || 'main') + '/' + rel : null;
  }
  // 16.12: w Colabie nie ma gensim ani catboost — kopiowany kod / notatnik dostaje na początku !pip install
  const COLAB_PIP = [[/^\s*(?:from|import)\s+gensim\b/m, 'gensim'], [/^\s*(?:from|import)\s+catboost\b/m, 'catboost'],
                     [/^\s*(?:from|import)\s+prophet\b/m, 'prophet'], [/^\s*(?:from|import)\s+mlflow\b/m, 'mlflow'], [/^\s*(?:from|import)\s+gymnasium\b/m, 'gymnasium'], [/^\s*(?:from|import)\s+stable_baselines3\b/m, 'stable-baselines3'], [/^\s*(?:from|import)\s+ultralytics\b/m, 'ultralytics'], [/^\s*(?:from|import)\s+skimage\b/m, 'scikit-image'],
                     [/LogisticRegression\s*\(/, '"scikit-learn>=1.10"']];   // 20.12: kod pisze alpha / l1_ratio — Colab może mieć starszy sklearn   // 17.12: + Ultralytics (w Colabie go nie ma)   // 16.12: + Prophet, MLflow
  function dlaColab(kod) {
    const pip = COLAB_PIP.filter(([re]) => re.test(kod)).map(([, n]) => n);
    return pip.length && !/^\s*!pip install/m.test(kod) ? '!pip install -q ' + pip.join(' ') + '\n\n' + kod : kod;
  }
  function nazwaZestawu(co) {   // 16.12: na Pythonie 3.14+ zestaw NLP bez gensim (START go pomija)
    return co === 'nlp' && stan && !starsza(stan.python, '3.14') ? 'Transformers + datasets + accelerate' : ZESTAW_NAZWA[co];
  }
  function zestawy(brak) { return [...new Set(brak.map(n => ZESTAW[n]))]; }

  function przyciskiColab(kod) {
    const rel = notatnik(kod), url = adresColab(rel);
    return (url
      ? '<a class="uum-btn uum-colab" href="' + url + '" target="_blank" rel="noopener">☁ Otwórz w Colab</a>'
      : '<button type="button" class="uum-btn uum-colab-kopiuj" title="Kopiuje kod i otwiera nowy, pusty notatnik Google Colab — tam wklejasz (Ctrl+V) i klikasz ▶">📋 Kopiuj kod i otwórz Colab</button>')
      + (rel ? '<button type="button" class="uum-btn uum-btn-cichy uum-nb" data-rel="' + esc(rel) + '" title="Notatnik do Jupytera albo do wgrania w Colab (Plik → Prześlij notatnik)">⬇ Notatnik .ipynb</button>' : '');
  }
  function paskiInne(bib, brak, kod) {
    const nazwy = bib.filter(n => n !== 'skimage').map(n => NAZWA[n]).join(' i ');   // 17.12: scikit-image to tylko zdjęcie do przykładu — nie wymieniamy go obok YOLO
    let h;
    if (!stan) {
      h = '<span class="uum-info">🖥️ ' + esc(nazwy) + ' nie działa w przeglądarce. Ten przykład uruchomisz w <b>Google Colab</b> (za darmo, konto Google, biblioteki już są)'
        + (/^https?:$/.test(location.protocol) ? '' : ' albo u siebie — otwórz stronę przez <b>START-Kompendium</b>') + '.</span>';
    } else {
      h = tylkoColab(kod)
        ? '<span class="uum-info">🖥️ Python na tym komputerze (' + esc(stan.python) + ') jest za nowy dla gensim — gensim nie ma jeszcze paczek dla Pythona 3.14. Ten kod uruchomisz w <b>Google Colab</b> (za darmo, konto Google, nic nie instalujesz).</span>'
        : '<span class="uum-info">🖥️ Python na tym komputerze (' + esc(stan.python) + ') nie ma: <b>' + esc(brak.map(n => NAZWA[n] + (stan[n] ? ' (wersja ' + stan[n] + ' za stara)' : '')).join(' i ')) + '</b>. '
        + 'Zainstaluj jednym kliknięciem albo uruchom w Google Colab.</span>';
      if (!tylkoColab(kod)) h += zestawy(brak).map(co => '<button type="button" class="uum-btn uum-inst" data-co="' + co + '">⬇ Zainstaluj ' + nazwaZestawu(co) + '</button>').join('');
    }
    return h + przyciskiColab(kod) + '<div class="uum-inst-stan" hidden></div>';
  }

  // 19.11 poprawka C: kopiowanie NAJPIERW (w tym samym kliknięciu, zanim nowe okno zabierze fokus), potem Colab
  function kopiujSync(tekst) {
    const ta = document.createElement('textarea');
    ta.value = tekst; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.top = '0'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (e) { }
    ta.remove(); return ok;
  }
  async function kopiuj(tekst) {
    if (kopiujSync(tekst)) return true;
    try { await navigator.clipboard.writeText(tekst); return true; } catch (e) { return false; }
  }
  function recznie(el, kod) {                // kopiowanie się nie udało → kod zaznaczony do Ctrl+C
    el.innerHTML = _L('✗ Przeglądarka nie pozwoliła skopiować. Kod jest zaznaczony poniżej — naciśnij <b>Ctrl+C</b>, potem w Colabie Ctrl+V.', '✗ The browser did not allow copying. The code is selected below — press <b>Ctrl+C</b>, then Ctrl+V in Colab.')
      + '<textarea class="uum-recznie" readonly spellcheck="false"></textarea>';
    const ta = el.querySelector('textarea');
    ta.value = kod; ta.rows = Math.min(14, kod.split('\n').length + 1);
    ta.focus(); ta.select();
    ta.addEventListener('focus', () => ta.select());
  }
  async function kopiujIColab(kod, el) {
    if (!String(kod || '').trim()) { if (el) { el.hidden = false; el.textContent = _L('✗ Brak kodu do skopiowania.', '✗ No code to copy.'); } return; }
    kod = dlaColab(String(kod));
    const ok = await kopiuj(kod);
    const okno = window.open('https://colab.research.google.com/#create=true', '_blank');
    try { if (okno) okno.opener = null; } catch (e) { }
    if (!el) return;
    el.hidden = false;
    if (!ok) { recznie(el, kod); return; }
    el.innerHTML = _L('✓ Kod skopiowany. W Colabie kliknij w pustą komórkę, wklej <b>Ctrl+V</b> i kliknij ▶. Pierwsze uruchomienie ok. 10–30 s.', '✓ Code copied. In Colab click an empty cell, paste with <b>Ctrl+V</b> and click ▶. The first run takes about 10–30 s.')
      + (okno ? '' : _L(' (Przeglądarka zablokowała nowe okno — otwórz ', ' (The browser blocked the new window — open ') + '<a href="https://colab.research.google.com/#create=true" target="_blank" rel="noopener">colab.research.google.com</a>.)');
  }
  // 19.11 poprawka C: notatnik budowany w przeglądarce (ten sam układ co _radar/notatniki.py) → pobranie pliku, też z file://
  function tytulHasla(kontener) {
    const c = kontener.closest('.cell, .metoda, [data-id]');
    const h = c && c.querySelector('.metoda-nazwa, .koncept-title, h1, h2, h3, h4');
    return (h ? h.textContent : '').replace(/\s+/g, ' ').trim();
  }
  function opisBloku(kontener) {             // <p class="lok-opis"> tuż nad blokiem (między nim a blokiem tylko edytor/pre)
    let p = kontener.previousElementSibling, pre = 0;
    for (let k = 0; p && k < 4; k++, p = p.previousElementSibling) {
      if (p.matches('p.lok-opis')) return p.textContent.replace(/\s+/g, ' ').trim();
      if (p.tagName === 'PRE' && ++pre > 1) break;
    }
    return '';
  }
  function pobierzNotatnik(kod, rel, kontener) {
    const nazwa = (rel || 'notatnik.ipynb').split('/').pop();
    const tytul = tytulHasla(kontener) || nazwa.replace(/\.ipynb$/, '');
    const opis = opisBloku(kontener);
    const md = ['# ' + tytul + '\n'];
    if (opis) md.push('\n' + opis + '\n');
    md.push((window.JEZYK && window.JEZYK.en)   // 20.12: EN
      ? '\nAn example from the Python · Data analysis · ML compendium. In Google Colab Keras, TensorFlow and PyTorch are already '
        + 'installed — click ▶ next to the code cell (or Runtime → Run all).\n'
      : '\nPrzykład z kompendium Python · Analiza danych · ML. W Google Colab Keras, TensorFlow i PyTorch są już '
        + 'zainstalowane — kliknij ▶ przy komórce z kodem (albo Środowisko wykonawcze → Uruchom wszystko).\n');
    const linie = dlaColab(String(kod).replace(/\r/g, '').trim()).split('\n');
    const zrodlo = linie.map((l, i) => i < linie.length - 1 ? l + '\n' : l);
    const nb = {
      cells: [
        { cell_type: 'markdown', metadata: {}, source: md },
        { cell_type: 'code', execution_count: null, metadata: {}, outputs: [], source: zrodlo }
      ],
      metadata: { colab: { provenance: [] }, kernelspec: { display_name: 'Python 3', name: 'python3' }, language_info: { name: 'python' } },
      nbformat: 4, nbformat_minor: 0
    };
    const blob = new Blob([JSON.stringify(nb, null, 1) + '\n'], { type: 'application/x-ipynb+json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = nazwa;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }

  // potwierdzenie bez okienek przeglądarki: drugi przycisk w pasku
  function pytajOInstalacje(co, el) {
    const opis = (stan && stan.instalacja && stan.instalacja.opis && stan.instalacja.opis[co]) || nazwaZestawu(co);
    el.hidden = false;
    el.innerHTML = 'Pobierze <b>' + esc(opis) + '</b> z internetu do Pythona, który uruchamia START (' + esc(stan.python) + '). '
      + 'Trwa kilka minut; stronę możesz w tym czasie normalnie używać. '
      + '<button type="button" class="uum-btn uum-inst-tak" data-co="' + co + '">Tak, instaluj</button> '
      + '<button type="button" class="uum-btn uum-btn-cichy uum-inst-nie">Nie teraz</button>';
  }
  function podepnijInne(kontener, kodFn) {
    kontener.addEventListener('click', e => {
      const t = e.target.closest('button'); if (!t) return;
      const el = kontener.querySelector('.uum-inst-stan');
      if (t.classList.contains('uum-colab-kopiuj')) kopiujIColab(kodFn(), el);
      else if (t.classList.contains('uum-nb')) pobierzNotatnik(kodFn(), t.dataset.rel, kontener);
      else if (t.classList.contains('uum-inst')) pytajOInstalacje(t.dataset.co, el);
      else if (t.classList.contains('uum-inst-nie')) el.hidden = true;
      else if (t.classList.contains('uum-inst-tak')) zainstaluj(t.dataset.co);
    });
  }

  let sledzenie = null;
  async function zainstaluj(co) {
    try {
      const r = await fetch('/lokalny-python/zainstaluj', {
        method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json' }, NAGLOWKI), body: JSON.stringify({ co: co })
      });
      const d = await r.json();
      // 17.12: START uruchomiony przed pobraniem nowej wersji nie zna nowego zestawu (np. Ultralytics) — trzeba go uruchomić od nowa
      if (!r.ok && d.blad === 'nieznany zestaw') { pokazInstalacje({ trwa: false, ok: false, stary: true, co: co }); return; }
      if (!r.ok) { pokazInstalacje({ trwa: false, ok: false, linie: [d.blad || ('błąd ' + r.status)], co: co }); if (r.status !== 409) return; }
    } catch (e) { pokazInstalacje({ trwa: false, ok: false, linie: ['Brak połączenia ze START-Kompendium — czy okno jest otwarte?'], co: co }); return; }
    sledz();
  }
  function sledz() {
    if (sledzenie) return;
    const krok = async () => {
      let d = null;
      try { d = await (await fetch('/lokalny-python/stan', { headers: NAGLOWKI })).json(); } catch (e) { }
      if (!d) return;
      stan = d;
      pokazInstalacje(d.instalacja);
      if (!d.instalacja || !d.instalacja.trwa) {
        clearInterval(sledzenie); sledzenie = null;
        if (d.instalacja && d.instalacja.ok) setTimeout(odswiez, 2500);   // chwila na przeczytanie „✓ zainstalowane”
      }
    };
    sledzenie = setInterval(krok, 2000); krok();
  }
  const PIP_RECZNIE = { torch: 'torch torchvision scikit-image', boosting: 'xgboost lightgbm catboost', nlp: 'gensim transformers datasets accelerate', umap: 'umap-learn', prophet: 'prophet', mlflow: 'mlflow', gymnasium: 'gymnasium', sb3: 'stable-baselines3 gymnasium', ultralytics: 'ultralytics scikit-image', keras: 'tensorflow keras' };
  function pokazInstalacje(i) {
    if (!i || !i.co) return;
    const ostatnia = (i.linie || []).slice(-1)[0] || '';
    const h = i.trwa
      ? '⏳ Instaluję ' + esc(ZESTAW_NAZWA[i.co]) + '… ' + (i.czas || 0) + ' s (duży plik pobiera się kilka minut — ostatni wiersz może długo stać w miejscu)<div class="uum-inst-linia">' + esc(ostatnia.slice(0, 160)) + '</div>'
      : i.ok ? '✓ Zainstalowane: ' + esc(ZESTAW_NAZWA[i.co]) + ' — odświeżam przyciski…'
        : i.stary ? ((window.JEZYK && window.JEZYK.en)
          ? '✗ The START-Kompendium window still runs the old version (from before the download) and does not know the set "' + esc(ZESTAW_NAZWA[i.co] || i.co) + '". Close that window, start START-Kompendium again and click ⬇ Install once more.'
          : '✗ Okno START-Kompendium działa jeszcze w starej wersji (sprzed pobrania) i nie zna zestawu „' + esc(ZESTAW_NAZWA[i.co] || i.co) + '”. Zamknij to okno, uruchom START-Kompendium ponownie i kliknij ⬇ Zainstaluj jeszcze raz.')
        : '✗ Instalacja się nie udała.<div class="uum-inst-linia">' + esc((i.linie || []).slice(-3).join('\n')) + '</div>'
          + 'Pełny opis błędu: plik <b>logi/instalacja-' + esc(i.co) + '.log</b> w folderze strony. Ręcznie (w terminalu): <code>' + esc(stan ? stan.python_polecenie || 'python' : 'python') + ' -m pip install '
          + (PIP_RECZNIE[i.co] || 'tensorflow keras') + '</code>';
    document.querySelectorAll('.uum-inst-stan').forEach(el => { el.hidden = false; el.innerHTML = h; });
    sluchacze.forEach(fn => { try { fn(stan); } catch (e) { } });
  }
  function odswiez() {
    return fetch('/lokalny-python/stan', { headers: NAGLOWKI }).then(r => r.ok ? r.json() : null).catch(() => null).then(d => {
      if (d && d.python) stan = d;
      document.querySelectorAll('.uum-pasek, .uum-wynik').forEach(el => {
        // 17.12: pasek pod wynikiem panelu (biblioteki brak) zostaje — po instalacji mówi, że teraz policzy ▶ Uruchom
        if (el._uumKod === undefined) return el.remove();
        const kod = el._uumKod, bib = biblioteki(kod);
        if (stan && !brakuje(bib, kod).length && !tylkoColab(kod)) {
          el.innerHTML = (window.JEZYK && window.JEZYK.en)   // 20.12: EN
            ? '<span class="uum-info">✓ ' + esc(bib.map(n => NAZWA[n]).join(' and ')) + ' ' + (bib.length > 1 ? 'are' : 'is') + ' already on this computer (Python ' + esc(stan.python) + '). Click <b>▶ Run</b> again — Python on your computer will compute the code.</span>'
            : '<span class="uum-info">✓ ' + esc(bib.map(n => NAZWA[n]).join(' i ')) + ' ' + (bib.length > 1 ? 'są' : 'jest') + ' już na tym komputerze (Python ' + esc(stan.python) + '). Kliknij <b>▶ Uruchom</b> jeszcze raz — kod policzy Python na Twoim komputerze.</span>';
        } else UruchomUMnie.pasekInne(el, kod);
      });
      document.querySelectorAll('pre.kod-statyczny.uruchamialny').forEach(p => { delete p.dataset.uruchomGotowe; });
      skanuj(document);
      sluchacze.forEach(fn => { try { fn(stan); } catch (e) { } });
      return stan;
    });
  }

  // ── 3) Zadania z puli liczone na komputerze (krok 4b): przycisk .uum-zad-btn[data-cell][data-out] pod edytorem zadania ──
  // Kod bierzemy z edytora zadania (CodeMirror z app.js), wynik do zwykłego pola .output zadania.
  function kodKomorki(cell) {
    try {
      if (typeof editors !== 'undefined') {
        if (!editors[cell] && typeof initEditorIfNeeded === 'function') initEditorIfNeeded(cell);
        if (editors[cell]) return editors[cell].getValue();
      }
    } catch (e) { }
    const ph = document.querySelector('[data-editor-for="' + CSS.escape(cell) + '"] .cm-placeholder');
    return ph ? ph.textContent : '';
  }
  const _L = (pl, en) => (window.JEZYK && JEZYK.en) ? en : pl;   // całe zdania PL / EN (składane z kawałków tłumaczyły się w połowie)
  function komunikatBrak(bib, kod) {
    const kopiujBtn = '<button type="button" class="uum-btn uum-colab-kopiuj">' + _L('📋 Kopiuj mój kod i otwórz Colab', '📋 Copy my code and open Colab') + '</button>';
    const nazwy = l => l.map(n => NAZWA[n]).join(_L(' i ', ' and '));
    if (!stan) {
      const n = nazwy(bib) || 'Keras / PyTorch', p = window.KOMPENDIUM ? KOMPENDIUM.pobierz() : '';
      return _L('🖥️ To zadanie liczy <b>' + n + '</b> Pythonem na Twoim komputerze — w przeglądarce tych bibliotek nie ma. Otwórz stronę przez <b>START-Kompendium</b> (wtedy ten przycisk liczy kod)' + p + ' albo policz kod w Google Colab (za darmo, konto Google). ',
        '🖥️ This task runs <b>' + n + '</b> in Python on your computer — these libraries do not work in the browser. Open the page with <b>START-Kompendium</b> (then this button runs the code)' + p + ' or run the code in Google Colab (free, Google account). ') + kopiujBtn;
    }
    const brak = brakuje(bib, kod);
    if (brak.length && tylkoColab(kod)) return _L('🖥️ Python na tym komputerze (' + esc(stan.python) + ') jest za nowy dla gensim — gensim nie ma jeszcze paczek dla Pythona 3.14. Policz kod w Google Colab (za darmo, konto Google). ', '🖥️ Python on this computer (' + esc(stan.python) + ') is too new for gensim — there are no gensim packages for Python 3.14 yet. Run the code in Google Colab (free, Google account). ') + kopiujBtn;
    if (brak.length) return _L('🖥️ Python, który uruchamia START (' + esc(stan.python) + '), nie ma: <b>', '🖥️ Python used by START (' + esc(stan.python) + ') does not have: <b>') + nazwy(brak) + '</b>. '
      + zestawy(brak).map(co => '<button type="button" class="uum-btn uum-inst" data-co="' + co + '">' + _L('⬇ Zainstaluj ', '⬇ Install ') + nazwaZestawu(co) + '</button>').join(' ') + ' ' + kopiujBtn;
    return '';
  }
  document.addEventListener('click', async function (e) {
    const stop = e.target.closest ? e.target.closest('.uum-zad-stop') : null;
    if (stop) { e.preventDefault(); fetch('/lokalny-python/zatrzymaj', { method: 'POST', headers: NAGLOWKI }); return; }
    const b = e.target.closest ? e.target.closest('.uum-zad-btn') : null;
    if (!b || b.disabled) return;
    e.preventDefault();
    const cell = b.dataset.cell, out = document.getElementById(b.dataset.out);
    if (!out) return;
    const kod = kodKomorki(cell);
    out.classList.add('show'); out.classList.remove('has-error');
    const bib = biblioteki(kod), brak = komunikatBrak(bib, kod);
    if (brak) {
      out.innerHTML = '<span class="uum-zad-info">' + brak + '</span><div class="uum-inst-stan" hidden></div>';
      if (!out.dataset.inneGotowe) { out.dataset.inneGotowe = '1'; podepnijInne(out, () => kodKomorki(cell)); }
      return;
    }
    const pasek = b.parentNode, bStop = pasek.querySelector('.uum-zad-stop'), czas = pasek.querySelector('.uum-zad-czas');
    b.disabled = true; if (bStop) bStop.hidden = false;
    out.innerHTML = '<i>Liczy Python na Twoim komputerze… (pierwsze uruchomienie dłużej — biblioteka się ładuje)</i>';
    const t0 = Date.now();
    const zegar = setInterval(() => { if (czas) czas.textContent = Math.round((Date.now() - t0) / 1000) + ' s'; }, 1000);
    try {
      const d = await uruchomKod(kod);
      const ok = d.kod_wyjscia === 0 && !d.przerwane;
      out.innerHTML = wynikHtml(d);
      if (!ok && !(d.wyjscie || '').trim()) out.classList.add('has-error');
      if (czas) czas.textContent = (d.przerwane ? '⚠ przerwane' : (ok ? '✓ gotowe' : '✗ błąd')) + ' · ' + d.czas + ' s';
      if (window.NaukaLog && NaukaLog.zapisz) try { NaukaLog.zapisz({ typ: 'uruchom-u-mnie', id: cell, bib: bib.join('+'), ok: ok }); } catch (er) { }
    } catch (er) {
      out.classList.add('has-error');
      out.textContent = er.odpowiedz ? er.message : 'Brak połączenia z Pythonem na komputerze — czy okno START-Kompendium jest otwarte?';
      if (czas) czas.textContent = '';
    } finally {
      clearInterval(zegar); b.disabled = false; if (bStop) bStop.hidden = true;
    }
  });

  function start() {
    skanuj(document);
    new MutationObserver(zm => zm.forEach(m => m.addedNodes.forEach(n => {
      if (n.nodeType === 1) skanuj(n.matches && n.matches('pre') ? (n.parentNode || n) : n);
    }))).observe(document.body, { childList: true, subtree: true });
    const gotowe = () => { gotowy = true; skanuj(document); if (stan && stan.instalacja && stan.instalacja.trwa) sledz(); };
    if (!/^https?:$/.test(location.protocol)) return gotowe();
    if (!/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) return gotowe();   // 21.12: START-Kompendium jest tylko na tym komputerze — na stronie z internetu bez zapytań o /lokalny-python   // strona z dysku (file://) — uruchamiania nie ma: Colab / notatnik
    fetch('/lokalny-python/stan', { headers: NAGLOWKI })
      .then(r => r.ok ? r.json() : null)
      .then(d => { if (d && d.python) stan = d; })
      .catch(() => { })
      .then(gotowe);
    // 17.12: biblioteka doinstalowana w innej karcie — po powrocie do tej karty świeży /stan (bez F5)
    const klucz = d => d ? Object.keys(d).filter(k => k !== 'instalacja').map(k => k + '=' + d[k]).join(';') : '';
    document.addEventListener('visibilitychange', () => {
      if (document.hidden || !stan) return;
      fetch('/lokalny-python/stan', { headers: NAGLOWKI }).then(r => r.ok ? r.json() : null).catch(() => null)
        .then(d => { if (d && d.python && klucz(d) !== klucz(stan)) odswiez(); });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
