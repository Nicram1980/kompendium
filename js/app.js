// APP — spina wszystko. Po przejściu na LENIWE ŁADOWANIE (manifest + loader):
//
//   • CELLS startowo zawiera SZKIELETY komórek z manifestu (id/type/title/level/
//     difficulty/dzial/tab) — to wystarcza panelowi lewemu do zbudowania drzewa
//     nawigacji OD RAZU, bez wczytywania treści.
//   • Pełne komórki (html/code/przyklad…) dociągane per ZAKŁADKA dopiero
//     przy pierwszym wejściu w nią (LOADER.wczytajTab) i wtapiane w CELLS w miejsce
//     szkieletów (upsert po parze (tab,id)). Zakładka renderuje się dopiero po
//     dociągnięciu jej plików.
//
// Zbiory danych (data/bazy) dociąga python-runtime przez rejestr baz
//
// Ładowany PO: data/manifest.js, data/index-wyszukiwarki.js, js/loader.js oraz panelach.

const editors = {};
const TABS = ['start', 'kompendium', 'leksykon', 'analiza', 'pracownia', 'laboratorium'];
// #laboratorium/zywe/<id> → zakładka Laboratorium + narzędzie (reszta hasha trafia do laboratorium.js)
function _rozbierzHashLab(h) {
  if (h.indexOf('laboratorium/') !== 0) return h;
  if (typeof window.ustawStartLaboratorium === 'function') window.ustawStartLaboratorium(h.slice(13));
  return 'laboratorium';
}
let activeTab = 'kompendium';

// --- CELLS: startowo SZKIELETY z manifestu; upgradowane do pełnych komórek przy ładowaniu ---
const CELLS = [];
const _indeksCELLS = new Map();              // (tab||id) -> indeks w CELLS (do upsert)
function _kluczCELLS(tab, id) { return (tab || '') + '||' + id; }

// Wpisy auto-autora „w cudzym miejscu” (9.10): szkielet z polem `po` (id poprzednika — wyliczone w
// generuj_manifest.py z `miejsce` wpisu) jest wstawiany ZA poprzednikiem, nie w kolejności swojego pliku-magazynu.
// `tabPliku` = zakładka zapisana w pliku, gdy pokazujemy wpis w innej (np. stara funkcja z „Dopisanych” → Leksykon).
// manifest.ukryte = nagłówki „Dopisane” przy pustej rezerwie — ich pełnych komórek nie wtapiamy.
const _ukryteCELLS = new Set();
const _przeniesioneCELLS = new Map();      // (tabPliku||id) -> szkielet z efektywną zakładką
(function zbudujSzkieletyCELLS() {
  const M = window.MANIFEST;
  if (!M || !Array.isArray(M.pliki)) {
    console.error('Brak window.MANIFEST — strona nie zbuduje drzewa nawigacji.');
    // 29.11: widoczny komunikat — najczęstsza przyczyna u Marcina: Norton zrywa plik data/manifest.js
    document.addEventListener('DOMContentLoaded', () => {
      const d = document.createElement('div');
      d.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:99999;background:#b3261e;color:#fff;padding:10px 16px;font:15px sans-serif';
      d.textContent = 'Nie wczytał się plik data/manifest.js (lewy panel). Najczęściej blokuje go antywirus (Norton) — dodaj wyjątek dla localhost albo na chwilę wyłącz ochronę i naciśnij Ctrl+F5.';
      document.body.appendChild(d);
    });
    return;
  }
  (M.ukryte || []).forEach(k => _ukryteCELLS.add(k));
  const lista = [], wstawki = [];
  for (const wpis of M.pliki) {
    for (const k of (wpis.komorki || [])) {
      if (!k || !k.id) continue;
      if (window.JEZYK) window.JEZYK.nalozSzkielet(k);   // EN (13.12): tytuł po angielsku, jeśli jest
      if (k.po) wstawki.push(k); else lista.push(k);
      if (k.tabPliku) _przeniesioneCELLS.set(_kluczCELLS(k.tabPliku, k.id), k);
    }
  }
  // Wstaw za poprzednikiem (poprzednikiem bywa inna wstawka → powtarzaj, aż nic nie przybywa).
  let reszta = wstawki;
  while (reszta.length) {
    const dalej = [];
    for (const k of reszta) {
      let i = lista.findIndex(x => x.id === k.po && x.tab === k.tab);
      if (i < 0) i = lista.findIndex(x => x.id === k.po);
      if (i < 0) dalej.push(k); else lista.splice(i + 1, 0, k);
    }
    if (dalej.length === reszta.length) { dalej.forEach(k => lista.push(k)); break; }   // brak poprzednika → na koniec
    reszta = dalej;
  }
  for (const k of lista) {
    _indeksCELLS.set(_kluczCELLS(k.tab, k.id), CELLS.length);
    CELLS.push(k);
  }
})();

// Wtop pełne komórki z window.CELLS_<TAB> w CELLS (zastąp szkielety po parze (tab,id)).
// Wołane po każdym wczytaniu plików zakładki — window.CELLS_<TAB> zawiera wtedy pełne
// komórki wszystkich dotąd wczytanych plików tej zakładki (loader jest idempotentny,
// więc bez duplikatów). Upsert jest bezpieczny do wielokrotnego wywołania.
function wtopPelneKomorki() {
  const zrodla = [
    window.CELLS_KOMPENDIUM,
  ];
  // Komórki BEZ szkieletu w manifeście (manifest w pamięci starszy niż plik danych — np. auto-autor dopisał
  // parametr do Słownika parametrów, a strona nie była odświeżona / generator nie przeliczył manifestu):
  // dawniej lądowały na KOŃCU CELLS (= dół zakładki Kompendium, za Git/Warsztatem). Teraz stają ZA swoim
  // poprzednikiem z tego samego pliku (kolejność pliku = np. alfabet w Słowniku parametrów) i dziedziczą jego grupę.
  const sieroty = [];
  for (const arr of zrodla) {
    if (!Array.isArray(arr)) continue;
    let poprzedni = null;
    for (let c of arr) {
      if (!c || !c.id) continue;
      let klucz = _kluczCELLS(c.tab, c.id);
      if (_ukryteCELLS.has(klucz)) continue;            // nagłówek „Dopisane” przy pustej rezerwie
      const prz = _przeniesioneCELLS.get(klucz);
      if (prz) { c = Object.assign({}, c, { tab: prz.tab }); klucz = _kluczCELLS(prz.tab, c.id); }
      const i = _indeksCELLS.get(klucz);
      const pop = poprzedni; poprzedni = klucz;
      if (i === undefined) {
        if (sieroty.some(s => s.klucz === klucz)) continue;
        sieroty.push({ c, klucz, pop });
      }
      else {
        // szkielet -> pełna komórka. Pola grupy/spisu treści są tylko na szkielecie
        // (pliki danych ich nie niosą) — przenieś je na pełną komórkę, żeby drzewo
        // nawigacji (renderToc czyta CELLS) nie utraciło grupowania po wczytaniu.
        const stary = CELLS[i];
        for (const p of ['grupa', 'grupaEtykieta', 'grupaKolejnosc', 'czescKolejnosc', 'sciaga']) {
          if (stary[p] !== undefined && c[p] === undefined) c[p] = stary[p];
        }
        // wpis auto-autora w cudzym miejscu: koncept (rodzic w drzewie) i `po` z manifestu, nie z magazynu
        if (stary.po !== undefined) { c.po = stary.po; if (stary.koncept !== undefined) c.koncept = stary.koncept; }
        CELLS[i] = c;
      }
    }
  }
  if (!sieroty.length) return;
  for (const s of sieroty) {
    const ip = s.pop !== null ? _indeksCELLS.get(s.pop) : undefined;
    if (ip === undefined || (CELLS[ip] && CELLS[ip].tab !== s.c.tab)) { _indeksCELLS.set(s.klucz, CELLS.length); CELLS.push(s.c); continue; }
    const sas = CELLS[ip];
    for (const p of ['grupa', 'grupaEtykieta', 'grupaKolejnosc', 'czescKolejnosc', 'dzial', 'dzialKolejnosc']) {
      if (sas[p] !== undefined && s.c[p] === undefined) s.c[p] = sas[p];
    }
    CELLS.splice(ip + 1, 0, s.c);
    _indeksCELLS.clear();
    CELLS.forEach((k, j) => _indeksCELLS.set(_kluczCELLS(k.tab, k.id), j));
  }
}

LOADER.zbudujIndeksPlikow();

const _tabWyrenderowany = {};        // które zakładki mają już wyrenderowany środek

function _renderujMathWZakladce(tabName) {
  const strona = document.getElementById('page-' + tabName);
  if (strona && typeof renderMathInElement === 'function') {
    renderMathInElement(strona, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false },
      ],
      throwOnError: false,
    });
  }
}

// Dociągnij pliki zakładki i wyrenderuj jej środkowy panel (raz). Zwraca Promise.
async function zaladujIWyrenderujTab(tabName) {
  if (_tabWyrenderowany[tabName]) return;

  // M8 (12.12): „Zacznij tutaj” — ekran startowy bez plików danych (js/zacznij-tutaj.js).
  if (tabName === 'start') {
    if (typeof window.renderZacznijTutaj !== 'function') return;   // zacznij-tutaj.js ładuje się po app.js — dorenderuje się samo
    window.renderZacznijTutaj();
    _tabWyrenderowany[tabName] = true;
    return;
  }
  // Pracownia to dział funkcyjny (bez plików danych) — renderuje wybraną funkcję w centrum.
  if (tabName === 'pracownia') {
    if (typeof window.renderPracownia !== 'function') return;   // 21.12: pracownia.js ładuje się po app.js — dorenderuje się sama (wejście z #pracownia było puste)
    window.renderPracownia();
    _tabWyrenderowany[tabName] = true;
    return;
  }
  // Laboratorium (16.10) — narzędzia (Żywe wzory, Piaskownica, Kreator), też bez plików danych.
  if (tabName === 'laboratorium') {
    if (typeof window.renderLaboratorium !== 'function') return;   // laboratorium.js ładuje się po app.js — dorenderuje się samo
    window.renderLaboratorium();
    _tabWyrenderowany[tabName] = true;
    return;
  }

  const container = document.getElementById(
    'cells-' + tabName
  );
  if (container && !container.innerHTML.trim()) {
    container.innerHTML = '<div class="ladowanie-tresci">Ładowanie treści…</div>';
  }

  try {
    await LOADER.wczytajTab(tabName);
    // „Na skróty” (zakładka Kompendium) pokazuje wpisy LEKSYKONU — dociągnij ich pełną treść,
    // inaczej przekroje z plików tylko-leksykonowych (algebra, statystyka, wizualizacja) mają same nagłówki.
    if (tabName === 'kompendium' && typeof PRZEKROJE !== 'undefined' && PRZEKROJE && PRZEKROJE.length) {
      const ids = [];
      PRZEKROJE.forEach(px => { (px.elementy || []).forEach(i => ids.push(i)); (px.sekcje || []).forEach(s => (s.elementy || []).forEach(i => ids.push(i))); });
      await Promise.all([...new Set(ids)].map(i => LOADER.wczytajPlikDlaKomorki('leksykon', i)));
    }
  } catch (e) {
    console.error('Błąd ładowania zakładki', tabName, e);
    if (container) {
      container.innerHTML = '<div class="ladowanie-blad">Nie udało się wczytać treści tej zakładki. '
        + 'Odśwież stronę lub sprawdź konsolę (F12).<br><small>Gdy w konsoli jest ERR_CONNECTION_RESET, plik zatrzymał zwykle program antywirusowy — sprawdź jego historię albo dodaj wyjątek dla folderu Kompendium.</small></div>';
    }
    return;
  }

  wtopPelneKomorki();

  renderCellsForTab(tabName, 'cells-' + tabName);

  initLazyEditors();
  _renderujMathWZakladce(tabName);
  _tabWyrenderowany[tabName] = true;
  if (typeof window.podepnijLeniweWidgety === 'function') window.podepnijLeniweWidgety();   // podgląd tabeli games: Python rusza, gdy wjedzie na ekran
}

function switchTab(tabName, updateHash) {
  tabName = _rozbierzHashLab(String(tabName || ''));
  if (!TABS.includes(tabName)) tabName = 'kompendium';
  activeTab = tabName;
  document.body.dataset.tab = tabName;   // np. Laboratorium (środek na całą szerokość) zwija pływającą wyszukiwarkę
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabName));
  document.querySelectorAll('.tab-page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + tabName).classList.add('active');
  renderToc();                       // drzewo ze szkieletów CELLS — dostępne od startu
  if (updateHash !== false) window.location.hash = tabName;
  window.scrollTo(0, 0);
  zaladujIWyrenderujTab(tabName);     // leniwe: dociągnij i wyrenderuj środek (jeśli jeszcze nie)
}

document.querySelectorAll('.tab-btn[data-tab]').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});
// 14.11 (czat 3): ile miejsca zajmują paski u góry (zakładki + pasek „Gotowe…”) — przewijamy tak, by hasło stało TUŻ POD nimi
function odstepGorny() {
  const sb = document.getElementById('status-bar');
  const r = sb && sb.getBoundingClientRect();
  if (r && r.top > window.innerHeight / 2) return 12;   // telefon: pasek stoi na dole okna
  const dol = r ? r.bottom : 90;
  return Math.round((dol > 0 ? dol : 90) + 12);
}
// Link prosto do hasła (13.11): localhost:8000/#h/<id> → otwiera zakładkę, przewija i rozwija hasło.
async function otworzZLinku(raw) {
  const id = dekodujHash(raw.slice(2));
  await nawigujDoKomorki(id);
  for (let i = 0; i < 40; i++) {
    const el = document.getElementById(id);
    const h = el && el.querySelector('.metoda-naglowek');
    if (h) {
      if (h.getAttribute('aria-expanded') !== 'true') h.click();
      [400, 900, 1600, 2600, 4000].forEach(t => setTimeout(() => {
        const top = el.getBoundingClientRect().top;
        const o = odstepGorny(); if (Math.abs(top - o) > 20) window.scrollTo(0, window.scrollY + top - o);
      }, t));
      return;
    }
    if (el) {   // 3W (13.11): hasło Słownika (koncept) — rozwiń i uruchom jego panel
      if (window.rozwinHaslo) window.rozwinHaslo(el);
      setTimeout(() => { el.scrollIntoView({ block: 'start' }); if (window.CoJesli) window.CoJesli.skanuj(); }, 400);
      return;
    }
    await new Promise(r => setTimeout(r, 150));
  }
}
window.addEventListener('hashchange', () => {
  const raw = window.location.hash.replace('#', '');
  if (raw.startsWith('h/')) { otworzZLinku(raw); return; }
  if (raw.startsWith('zadania/')) { if (window.otworzZadaniaZPuli) { const z = raw.split('/'); window.otworzZadaniaZPuli(z[1], z[2]); } return; }
  const h = _rozbierzHashLab(raw);
  // 20.12 (paczka D): switchTab sam ustawia #zakładka — ten hashchange to echo kliknięcia; bez tego drzewo zakładki rysowało się 2 razy
  if (raw === h && h === activeTab && h !== 'laboratorium') return;
  if (TABS.includes(h)) {
    // już w Laboratorium: przerysuj tylko, gdy hash wskazuje narzędzie (#laboratorium/…), inaczej nic (switchTab sam ustawia #laboratorium)
    if (h === 'laboratorium' && activeTab === 'laboratorium') { if (raw !== h && typeof window.renderLaboratorium === 'function') { renderToc(); window.renderLaboratorium(); } return; }
    switchTab(h, false);
  } else if (/^(lex|czesc)-[\w-]+$/.test(raw)) {   // 21.12 runda 4: link do części / Leksykonu (np. ze strony startowej)
    nawigujDoKomorki(raw, raw.startsWith('lex-') ? 'leksykon' : 'kompendium');
  }
});

// Wspólna, solidna nawigacja do komórki po id (używana przez wyszukiwarkę, cross-linki
// analizy i kotwice w treści). Przełącza zakładkę, CZEKA na render (leniwy), potem
// przewija z ponawianiem, a po chwili robi korygujący re-scroll (edytory dokładają layout
// PO pierwszym przewinięciu — to była przyczyna „trzeba szukać 2 razy" i lądowania na górze).
async function nawigujDoKomorki(id, tab) {
  // Stary id (dubel / scalony wpis) → wpis, który go zastąpił (data/przekierowania.js).
  if (window.PRZEKIEROWANIA && window.PRZEKIEROWANIA[id]) { id = window.PRZEKIEROWANIA[id]; tab = undefined; }
  if (!id) return;
  let docelowa = tab;
  if (!docelowa) {
    const c = (typeof CELLS !== 'undefined') ? CELLS.find(x => x.id === id) : null;
    docelowa = c ? c.tab : activeTab;
  }
  if (docelowa && docelowa !== activeTab) switchTab(docelowa, false);
  try { await zaladujIWyrenderujTab(docelowa || activeTab); } catch (_) {}
  let prob = 0;
  const przewin = (behavior) => {
    const el = document.getElementById(id);
    if (!el) return false;
    if (window.rozwinHaslo) window.rozwinHaslo(el);   // zwinięte hasło Słownika → rozwiń docelowe
    // 13.11: scrollTo z policzoną pozycją zamiast scrollIntoView — na bardzo długiej stronie (Leksykon ~950 tys. px,
    // po starcie Pythona) scrollIntoView/smooth u Marcina zostawiał stronę na samym dole.
    const o = odstepGorny();
    const y = window.scrollY + el.getBoundingClientRect().top - o;
    if (Math.abs(el.getBoundingClientRect().top - o) > 20) window.scrollTo({ top: y, behavior: Math.abs(y - window.scrollY) > 4000 ? 'auto' : behavior });
    return true;
  };
  const go = () => {
    if (przewin('smooth')) {
      const el = document.getElementById(id);
      // 22.12: nowe hasło = nowy krok historii („Wstecz” wraca do poprzedniego miejsca); to samo hasło nie dokłada kroku.
      // Przed rozwinięciem hasła: kliknięcie nagłówka podmienia adres (panel-srodkowy.js) i skasowałoby poprzedni krok
      if (el) try {
        const h = '#h/' + encodeURIComponent(id);
        if (dekodujHash(location.hash) !== '#h/' + id) history.pushState(null, '', h);
      } catch (_) { }
      // 21.12 (test na sucho): hasło z wyszukiwarki / odnośnika od razu rozwinięte, a jego adres (#h/<id>) w pasku — do zakładki i linku
      const nag = el && el.querySelector('.metoda-naglowek[data-toggle-metoda]');
      if (nag && nag.getAttribute('aria-expanded') !== 'true') nag.click();
      // 21.12 runda 5: także pojęcie / grupa haseł (bez nagłówka hasła) — wcześniej w pasku zostawało „#leksykon”
      if (el) { el.classList.add('podswietl-xlink'); setTimeout(() => el.classList.remove('podswietl-xlink'), 1600); }
      if (window.pokazHasloWPanelu) window.pokazHasloWPanelu(id);   // 19.11: hasło podświetlone i wysoko w lewym panelu
      // Korekta po ułożeniu layoutu (edytory/KaTeX): jeszcze 2 dosunięcia bez animacji.
      [350, 800, 1500, 2500].forEach(t => setTimeout(() => przewin('auto'), t));
      return;
    }
    if (prob++ < 60) setTimeout(go, 100);
  };
  go();
}
window.nawigujDoKomorki = nawigujDoKomorki;

// Globalny handler kotwic w TREŚCI (a[href^="#"] poza panelem bocznym i wyszukiwarką).
// Cross-linki do komórek w INNEJ zakładce nie działają natywnie (cel ukryty/niewyrenderowany)
// — routujemy je przez nawigujDoKomorki.
document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
  const a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
  if (!a) return;
  if (a.closest('#toc-list') || a.closest('#pasek-szukaj')) return; // sidebar/szukajka mają swoje
  const raw = a.getAttribute('href').slice(1);
  const id = dekodujHash(raw);
  if (!id) return;
  const c = (typeof CELLS !== 'undefined') ? CELLS.find(x => x.id === id) : null;
  if (!c) return; // nie-komórkowa kotwica — zostaw natywne zachowanie
  e.preventDefault();
  nawigujDoKomorki(id, c.tab);
});

// --- Start ---
// M8 (Marcin 12.12): bez adresu → „Zacznij tutaj” tylko przy pierwszej wizycie; potem zakładką albo #start.
const startTab = window.location.hash.replace('#', '') || (() => {
  try { if (localStorage.getItem('kompendium-start-widziany')) return 'kompendium'; localStorage.setItem('kompendium-start-widziany', '1'); } catch (_) { }
  try { history.replaceState(null, '', '#start'); } catch (_) { }   // odświeżenie i zmiana języka zostają na „Zacznij tutaj”
  return 'start';
})();
if (startTab.startsWith('h/')) { switchTab('kompendium', false); otworzZLinku(startTab); }
else if (startTab.startsWith('zadania/')) {   // pracownia.js ładuje się później
  switchTab('pracownia', false);
  window.addEventListener('DOMContentLoaded', () => { const z = startTab.split('/'); if (window.otworzZadaniaZPuli) window.otworzZadaniaZPuli(z[1], z[2]); });
}
else if (!TABS.includes(_rozbierzHashLab(startTab)) && /^[\w-]+$/.test(startTab)) {
  // 21.12 runda 4 (nauczyciel): kotwica ze spisu (#lex-…, #czesc-…) otwarta z zewnątrz — właściwa zakładka i przewinięcie
  const tab = startTab.startsWith('lex-') ? 'leksykon' : 'kompendium';
  switchTab(tab, false);
  try { history.replaceState(null, '', '#' + startTab); } catch (_) { }
  nawigujDoKomorki(startTab, tab);
}
else switchTab(startTab, false);
