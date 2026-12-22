// PANEL LEWY — drzewo nawigacji (spis treści), budowa struktury Dział→Część→sekcja
// (Kompendium, Leksykon, Analiza), zwijanie/rozwijanie gałęzi. Renderuje zawartość #toc-panel / #toc-list.
// Zależy od: utils.js (escapeHtml), globalnej tablicy CELLS (app.js).

// 19.11 wygląd drzewa A+B+D+G (linie-prowadnice, różne poziomy, przyklejone nagłówki, liczba haseł)
// + scalanie pojedynczych poziomów, podgrupy przynależności, autoprzesuwanie, cień pod nagłówkiem —
// na CAŁYM drzewie (Kompendium, Leksykon, Analiza; każdy dział ma klasę .toc-nowy).
function liczHasla(w) {
  if (!w.children || !w.children.length) return w.id && !w.wkrotce && !w.odsylacz ? 1 : 0;
  return w.children.reduce((s, d) => s + liczHasla(d), 0);
}
const licznikHtml = (n) => n ? '<span class="toc-lic">(' + n + ')</span>' : '';

// Węzeł z JEDNYM dzieckiem-grupą (np. „Uczenie maszynowe” → „Uczenie maszynowe (scikit-learn)”,
// „Modele klasyfikacji” → „Przewidywanie klasy”) = zbędny poziom → dzieci wnuka wprost pod węzłem.
function scalPojedyncze(w) {
  if (!w.children) return w;
  while (w.children.length === 1 && w.children[0].children && w.children[0].children.length && !w.children[0].wirtualny) {
    w.children = w.children[0].children;
  }
  w.children.forEach(scalPojedyncze);
  return w;
}
// Przynależność (pole `podgrupa` hasła): hasła tej samej podgrupy → wspólny węzeł bez linku (tylko rozwija).
function grupujPodgrupy(w) {
  if (!w.children || !w.children.length) return w;
  w.children.forEach(grupujPodgrupy);
  if (!w.children.some(d => d.podgrupa)) return w;
  const nowe = [], mapa = new Map();
  for (const d of w.children) {
    if (!d.podgrupa) { nowe.push(d); continue; }
    let g = mapa.get(d.podgrupa);
    if (!g) { g = { label: d.podgrupa, wirtualny: true, children: [] }; mapa.set(d.podgrupa, g); nowe.push(g); }
    g.children.push(d);
  }
  w.children = nowe;
  return w;
}

function zbudujDrzewoHtml(dzialy) {
  let html = '';
  dzialy.forEach((d, idx) => {
    const otwarta = '';  // wszystkie działy zwinięte na starcie (bug: pierwszy był rozwinięty)
    const nowy = ' toc-nowy';
    html += '<div class="toc-dzial' + otwarta + nowy + '">'
          + '<button class="toc-dzial-header" data-toc-toggle>'
          + '<span class="toc-arrow">▶</span> ' + escapeHtml(d.label) + licznikHtml(liczHasla(d))
          + '</button>'
          + '<div class="toc-dzial-body">' + renderDzieciDrzewa(d.children, 0) + '</div>'
          + '</div>';
  });
  return html;
}

function renderDzieciDrzewa(dzieci, glebokosc) {
  let html = '';
  for (const w of dzieci) {
    const maDzieci = w.children && w.children.length > 0;
    const klasaLink = w.syntax ? 'toc-syntax' : 'toc-h1';
    const ikonaLink = w.syntax ? '📖 ' : '';
    const pod = w.pod ? '<small class="toc-pod">' + escapeHtml(w.pod) + '</small>' : '';   // podpis pozycji (przewodnik ML)
    if (maDzieci) {
      // podgrupa przynależności (wirtualna): bez linku — klik w nazwę tylko rozwija/zwija
      const etyk = w.wirtualny
        ? '<a class="toc-h1 toc-grupa" data-toc-toggle>' + escapeHtml(w.label) + licznikHtml(liczHasla(w)) + '</a>'
        : '<a href="#' + w.id + '" class="' + klasaLink + '">' + ikonaLink + escapeHtml(w.label) + licznikHtml(liczHasla(w)) + pod + '</a>';
      html += '<div class="toc-node" style="margin-left:' + (glebokosc * 10) + 'px">'
            + '<div class="toc-node-row">'
            + '<button class="toc-node-toggle" data-toc-toggle><span class="toc-arrow">▶</span></button>'
            + etyk
            + '</div>'
            + '<div class="toc-node-body">' + renderDzieciDrzewa(w.children, glebokosc + 1) + '</div>'
            + '</div>';
    } else if (w.odsylacz) {
      // odsyłacz „↗”: hasło stoi w innej szufladzie, tu tylko link (bez href — nie myli podświetlania i filtra)
      html += '<a class="toc-h1 toc-krotka toc-odsylacz" data-odsylacz="' + w.id + '" data-pelna="' + escapeHtml(w.label) + '" data-dym="' + escapeHtml(w.dym || '') + '" style="margin-left:' + (glebokosc * 10) + 'px;">↗ ' + escapeHtml(w.krotka) + '</a>';
    } else if (w.wkrotce) {
      // pozycja zapowiedziana (np. karta modelu z etapu B) — bez linku
      html += '<span class="toc-wkrotce" style="margin-left:' + (glebokosc * 10) + 'px;">' + escapeHtml(w.label) + ' <small>· wkrótce</small></span>';
    } else if (w.krotka) {
      // 19.11 porządki lewego panelu: krótka etykieta w jednej linijce, pełny tytuł w dymku
      html += '<a href="#' + w.id + '" class="' + klasaLink + ' toc-krotka" data-pelna="' + escapeHtml(w.label) + '" data-dym="' + escapeHtml(w.dym || '') + '" style="margin-left:' + (glebokosc * 10) + 'px;">' + ikonaLink + escapeHtml(w.krotka) + '</a>';
    } else {
      html += '<a href="#' + w.id + '" class="' + klasaLink + '" style="margin-left:' + (glebokosc * 10) + 'px; display:block;">' + ikonaLink + escapeHtml(w.label) + pod + '</a>';
    }
  }
  return html;
}

function dowiazPrzelaczanieDrzewa(kontener) {
  kontener.querySelectorAll('[data-toc-toggle]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const rodzic = btn.closest('.toc-dzial, .toc-node');
      if (!rodzic) return;
      rodzic.classList.toggle('open');
      ustawLepkie();
      if (rodzic.classList.contains('open') && rodzic.closest('.toc-nowy')) przewinGrupeDoGory(rodzic);
    });
  });
  // próbka: klik w NAZWĘ zamkniętej podlisty też ją otwiera (i przewija środek jak dotąd)
  kontener.querySelectorAll('.toc-nowy .toc-node-row > a[href]').forEach(a => {
    a.addEventListener('click', () => {
      const w = a.closest('.toc-node');
      if (w && !w.classList.contains('open')) { w.classList.add('open'); ustawLepkie(); przewinGrupeDoGory(w); }
    });
  });
}

// ── 19.11 cz. 3: autoprzesuwanie panelu ──
// Suma wysokości przyklejonych nagłówków NAD elementem (przodkowie w drzewie).
function wysokoscLepkichNad(el) {
  let s = 0, p = el.parentElement && el.parentElement.closest('.toc-dzial, .toc-node');
  while (p) {
    const g = p.querySelector(':scope > .toc-dzial-header, :scope > .toc-node-row');
    if (g) s += g.offsetHeight;
    p = p.parentElement && p.parentElement.closest('.toc-dzial, .toc-node');
  }
  return s;
}
function przewinPanelDo(el, odstep) {
  const pn = document.getElementById('toc-panel');
  if (!pn || !el || el.offsetParent === null) return;
  const delta = el.getBoundingClientRect().top - (pn.getBoundingClientRect().top + odstep);
  if (Math.abs(delta) > 2) pn.scrollTo({ top: pn.scrollTop + delta, behavior: 'smooth' });
}
// Otwarta grupa: jej nagłówek staje tuż pod przyklejonymi nagłówkami przodków → hasła na widoku.
function przewinGrupeDoGory(wezel) {
  const g = wezel.querySelector(':scope > .toc-dzial-header, :scope > .toc-node-row');
  if (g) requestAnimationFrame(() => przewinPanelDo(g, wysokoscLepkichNad(wezel)));
}
// Przejście do hasła (link #h/…, wyszukiwarka, odnośnik w treści): otwórz drogę w drzewie,
// podświetl hasło i ustaw je wysoko — pod przyklejonymi nagłówkami, z małym zapasem.
function pokazHasloWPanelu(id) {
  const a = document.querySelector('#toc-list a[href="#' + (window.CSS && CSS.escape ? CSS.escape(id) : id) + '"]');
  if (!a) return;
  let n = a.closest('.toc-node, .toc-dzial');
  while (n) { n.classList.add('open'); n = n.parentElement && n.parentElement.closest('.toc-node, .toc-dzial'); }
  document.querySelectorAll('#toc-list .aktywne-haslo').forEach(x => x.classList.remove('aktywne-haslo'));
  a.classList.add('aktywne-haslo');
  ustawLepkie();
  requestAnimationFrame(() => {
    // 21.12 (test na sucho): gdy cała grupa do hasła mieści się w panelu — jej nagłówek u góry, żadne hasło nie chowa się pod przyklejonym
    const wezel = a.closest('.toc-node, .toc-dzial'), pn = document.getElementById('toc-panel');
    const g = wezel && wezel.querySelector(':scope > .toc-dzial-header, :scope > .toc-node-row');
    if (g && pn && a.getBoundingClientRect().bottom - g.getBoundingClientRect().top < pn.clientHeight * 0.7) { przewinPanelDo(g, wysokoscLepkichNad(wezel)); return; }
    const nad = wysokoscLepkichNad(a);
    przewinPanelDo(a, nad + 28);
  });
}
window.pokazHasloWPanelu = pokazHasloWPanelu;
// Klik w hasło w samym drzewie też je podświetla (bez przewijania panelu — klik jest już na widoku).
document.addEventListener('click', (e) => {
  const a = e.target.closest && e.target.closest('.toc-nowy a.toc-krotka[href]');
  if (!a) return;
  document.querySelectorAll('#toc-list .aktywne-haslo').forEach(x => x.classList.remove('aktywne-haslo'));
  a.classList.add('aktywne-haslo');
});

// 11a (Marcin 20.12): klik w hasło w lewym panelu działa jak link #h/<id> — hasło od razu się rozwija,
// a hasło, z którego wychodzimy (otwarte z panelu albo linkiem #h/<id>), się zwija; otwarte ręcznie w treści zostają.
let _hasloZPanelu = null;
function zwinHasloZPanelu(el) {
  if (!el || !el.isConnected) return;
  const nag = el.querySelector('.metoda-naglowek[aria-expanded="true"]');
  if (nag) { nag.click(); return; }
  const h = el.closest('.haslo-zwin');
  if (h && !h.classList.contains('zwiniete')) { h.classList.add('zwiniete'); (h._dodatki || []).forEach(d => d.classList.add('haslo-dodatek-ukryty')); }
}
document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const a = e.target.closest && e.target.closest('#toc-list a[href^="#"]');
  if (!a || a.classList.contains('toc-odsylacz') || a.closest('.toc-node-row, .toc-dzial-header')) return;
  const id = dekodujHash(a.getAttribute('href').slice(1));
  if (!id || typeof window.otworzZLinku !== 'function') return;
  const el = document.getElementById(id);
  const haslo = el && (el.closest('.haslo-zwin') || (el.classList.contains('cell') && el.querySelector('.metoda-naglowek')));
  if (!haslo) return;   // teoria, kod, grupa — jak dotąd (zwykłe przewinięcie)
  e.preventDefault();
  const zHasha = (location.hash || '').startsWith('#h/') ? document.getElementById(dekodujHash(location.hash.slice(3))) : null;
  const stare = _hasloZPanelu || zHasha;   // pierwszy klik: zwiń też hasło otwarte linkiem #h/<id>
  _hasloZPanelu = el;
  if (stare && stare !== el) zwinHasloZPanelu(stare);
  try { history.replaceState(null, '', '#h/' + encodeURIComponent(id)); } catch (_) {}
  window.otworzZLinku('h/' + id);
}, true);

// D: przyklejone nagłówki otwartych grup przy przewijaniu (dział → podlista → podlista…).
// W próbce tylko grupa .toc-nowy i jej przodkowie; po akceptacji wszystkie otwarte.
function ustawLepkie() {
  const toc = document.getElementById('toc-list');
  if (!toc) return;
  const calosc = toc.classList.contains('toc-nowy');
  const wezly = toc.querySelectorAll('.toc-dzial, .toc-node');
  wezly.forEach(n => {
    const g = n.querySelector(':scope > .toc-dzial-header, :scope > .toc-node-row');
    if (g) { g.classList.remove('toc-lepki'); g.style.top = ''; g.style.zIndex = ''; }
  });
  const BAZA = -20;  // = górny padding #toc-panel → nagłówek przy samej krawędzi
  wezly.forEach(n => {
    if (!n.classList.contains('open') || n.offsetParent === null) return;
    if (!calosc && !n.closest('.toc-nowy')) return;
    const g = n.querySelector(':scope > .toc-dzial-header, :scope > .toc-node-row');
    let top = BAZA, gl = 0, p = n.parentElement && n.parentElement.closest('.toc-dzial, .toc-node');
    while (p) {
      const pg = p.querySelector(':scope > .toc-dzial-header, :scope > .toc-node-row');
      if (pg) top += pg.offsetHeight;
      gl++; p = p.parentElement && p.parentElement.closest('.toc-dzial, .toc-node');
    }
    g.classList.add('toc-lepki'); g.style.top = top + 'px'; g.style.zIndex = String(9 - gl);
  });
  oznaczCien();
}
// Cień tylko pod NAJNIŻSZYM przyklejonym nagłówkiem (zasłania ucięte napisy przewijane pod spodem).
function oznaczCien() {
  const toc = document.getElementById('toc-list');
  if (!toc) return;
  let ost = null, ostTop = -Infinity;
  toc.querySelectorAll('.toc-lepki').forEach(g => {
    g.classList.remove('toc-cien');
    const w = g.parentElement, rg = g.getBoundingClientRect(), rw = w.getBoundingClientRect();
    if (rw.top < rg.top - 0.5 && rg.top >= ostTop) { ost = g; ostTop = rg.top; }   // nagłówek odsunięty od swojej grupy = przyklejony
  });
  if (ost) ost.classList.add('toc-cien');
}
let _cienRaf = 0;
document.addEventListener('DOMContentLoaded', () => {
  const pn = document.getElementById('toc-panel');
  if (pn) pn.addEventListener('scroll', () => {
    if (_cienRaf) return;
    _cienRaf = requestAnimationFrame(() => { _cienRaf = 0; oznaczCien(); });
  }, { passive: true });
});
if (typeof ResizeObserver === 'function') {
  document.addEventListener('DOMContentLoaded', () => {
    const pn = document.getElementById('toc-panel');
    if (pn) new ResizeObserver(() => ustawLepkie()).observe(pn);
  });
}

// ---- Drzewo Kompendium: Grupa tematyczna -> Część -> sekcja ----
// Grupy (Python / NumPy,Pandas,SQL / Matematyka / Wizualizacja / ML / Warsztat)
// i ich kolejność pochodzą z JAWNYCH pól manifestu (grupa/grupaEtykieta/
// grupaKolejnosc/czescKolejnosc) ostemplowanych na sekcji poziomu 1. Ściąga jest
// przekrojowa — przypięta jako osobny węzeł PONAD grupami.
function zbudujDrzewoKompendium(tab) {
  tab = tab || 'kompendium';
  const grupyMap = new Map();   // klucz grupy -> { label, kolejnosc, czesci: Map(id sekcji -> {node, czescKol}) }
  let sciagaNode = null;
  let biezacaCzescNode = null;  // do której Części dopinać subsection/theory
  let stosWCzesci = [];

  for (const c of CELLS) {
    if (c.tab !== tab) continue;

    // Ściąga: osobny węzeł nad grupami; jej podsekcje dopinamy do niego.
    if (c.sciaga) {
      if (c.type === 'section' && c.level === 1) {
        sciagaNode = { label: c.title, id: c.id, children: [] };
        biezacaCzescNode = sciagaNode;
        stosWCzesci = [{ level: 1, node: sciagaNode }];
        continue;
      }
    }

    // Nowa Część (sekcja poziomu 1 z przypisaną grupą) otwiera węzeł Części w grupie.
    if (c.type === 'section' && c.level === 1 && c.grupa) {
      let g = grupyMap.get(c.grupa);
      if (!g) {
        g = { klucz: c.grupa, label: c.grupaEtykieta || c.grupa, kolejnosc: c.grupaKolejnosc || 999, czesci: [] };
        grupyMap.set(c.grupa, g);
      }
      biezacaCzescNode = { label: c.title, id: c.id, children: [] };
      g.czesci.push({ node: biezacaCzescNode, czescKol: c.czescKolejnosc || 999 });
      stosWCzesci = [{ level: 1, node: biezacaCzescNode }];
      continue;
    }

    // Wewnątrz Części (lub Ściągi): subsection/theory/koncept/metoda jako poziomy.
    if (!biezacaCzescNode) continue;
    let level = null;
    if (c.type === 'subsection') level = 2;
    else if (c.type === 'theory') level = 3;
    else if (c.type === 'koncept') level = c.level || 3;   // pojęcie — węzeł o jawnym poziomie (zagnieżdżalne)
    else if (c.type === 'metoda') level = 90;              // liść — zawsze pod najbliższym konceptem
    else if (c.type === 'sciaga-category') level = 2;
    else continue;

    const etykieta = c.type === 'metoda' ? (c.nazwa || c.title || '') : c.title;
    const node = { label: etykieta, id: c.id, syntax: c.type === 'sciaga-category', children: [] };
    if (c.type === 'metoda') { node.krotka = krotkaEtykieta(etykieta, c.id); node.dym = c.dym || ''; if (c.podgrupa) node.podgrupa = c.podgrupa; }
    else if (c.type === 'koncept' && c.podgrupa) node.podgrupa = c.podgrupa;   // cz. 6: podgrupy Słownika parametrów
    while (stosWCzesci.length && stosWCzesci[stosWCzesci.length - 1].level >= level) stosWCzesci.pop();
    const rodzic = stosWCzesci.length ? stosWCzesci[stosWCzesci.length - 1].node : biezacaCzescNode;
    // pojęcie o tym samym tytule co podlista nad nim = zbędny drugi poziom → hasła wprost pod podlistą
    if (c.type === 'koncept' && rodzic.label === etykieta) {
      stosWCzesci.push({ level, node: rodzic });
      continue;
    }
    rodzic.children.push(node);
    stosWCzesci.push({ level, node });
    if (c.type === 'koncept' && c.tez) node.tez = c.tez;
  }
  // odsyłacze „↗ używany też w…” (pole `tez` konceptu: [id, etykieta, podgrupa?]) — na końcu rodzaju
  const dolaczOdsylacze = (w) => {
    (w.children || []).forEach(dolaczOdsylacze);
    if (w.tez) for (const [id, etyk, pg] of w.tez) {
      const cel = CELLS.find(x => x.id === id);
      const dom = cel && CELLS.find(x => x.id === cel.koncept);
      const n = { label: etyk + (dom ? ' — stoi w: ' + dom.title : ''), id, krotka: etyk, odsylacz: true, dym: (cel && cel.dym) || '', children: [] };
      if (pg) n.podgrupa = pg;
      w.children.push(n);
    }
  };
  for (const g of grupyMap.values()) g.czesci.forEach(x => dolaczOdsylacze(x.node));

  // Złóż wynik: [Przekroje] + [Ściąga (jeśli jest)] + grupy wg grupaKolejnosc.
  const wynik = [];
  // PRZEKROJE — widoki poprzeczne, na samej GÓRZE panelu (następca funkcji przekrojowej
  // Ściągi). Każdy przekrój = węzeł; jego dzieci to pojęcia (referencje do id z CELLS),
  // linkujące do prefiksowanego id widoku px-{przekroj}-{cell}.
  if (tab === 'kompendium' && typeof PRZEKROJE !== 'undefined' && PRZEKROJE && PRZEKROJE.length) {
    const etykietaEl = cid => {
      const c = (typeof CELLS !== 'undefined') ? CELLS.find(x => x.id === cid) : null;
      return (c && (c.nazwa || c.title)) || cid;
    };
    const przekrojeNodes = PRZEKROJE.map(px => {
      let dzieci;
      if (px.sekcje && px.sekcje.length) {
        // Dwa poziomy w drzewie: przekrój -> sekcja -> pojęcia.
        dzieci = px.sekcje.map((sek, i) => ({
          label: sek.tytul,
          id: 'px-' + px.id + '-sek-' + i,
          children: (sek.elementy || []).map(cid => ({ label: etykietaEl(cid), id: 'px-' + px.id + '-' + cid, children: [] })),
        }));
      } else {
        dzieci = (px.elementy || []).map(cid => ({ label: etykietaEl(cid), id: 'px-' + px.id + '-' + cid, children: [] }));
      }
      return { label: px.tytul, id: 'px-' + px.id, children: dzieci };
    });
    wynik.push({ label: 'Na skróty', dzial: true, children: przekrojeNodes });
  }
  if (sciagaNode) wynik.push({ label: sciagaNode.label, dzial: true, children: sciagaNode.children, _id: sciagaNode.id });
  const grupyPosort = [...grupyMap.values()].sort((a, b) => a.kolejnosc - b.kolejnosc);
  for (const g of grupyPosort) {
    let czesci = g.czesci.sort((a, b) => a.czescKol - b.czescKol).map(x => x.node);
    // Przewodnik ML (js/ml-przewodnik.js): widoki #ml/… na górze działu „Uczenie maszynowe”, nad dotychczasowymi wpisami.
    if (tab === 'kompendium' && g.klucz === 'ml' && window.MLPrzewodnik && window.MLPrzewodnik.wezlyToc) czesci = window.MLPrzewodnik.wezlyToc().concat(czesci);
    const dz = { label: g.label, dzial: true, children: czesci };
    wynik.push(dz);
  }
  wynik.forEach(dz => { grupujPodgrupy(dz); scalPojedyncze(dz); });
  return wynik;
}

// ── Porządki lewego panelu (19.11): krótka etykieta w liściu, pełny tytuł + jedno zdanie w dymku ──
// Reguła: część tytułu przed „ — ”; gdy dłuższa niż 24 znaki i ma „(” — bez argumentów; ręczne wyjątki niżej.
const TOC_KROTKIE_WYJATKI = {
  'metoda-instrukcje-warunkowe-if-elif-else-5': 'X if C else Y',
  'metoda-py-porownanie-z-poprzednim': 'porównanie z poprzednim',
  'metoda-krotki-w-praktyce-2': 'rozpakowanie *reszta',
  'metoda-py-re': 're.search / findall / sub',
  'metoda-operacje-mnogosciowe-na-zbiorach-2': 'iloczyn  a & b',
  'metoda-operacje-mnogosciowe-na-zbiorach-3': 'różnica  a - b',
  'metoda-operacje-mnogosciowe-na-zbiorach-5': 'issubset / issuperset',
  'metoda-slowniki-dictionaries-mapowanie-klucz-wartosc-5': 'słownik[klucz] = / del',
  'metoda-tworzenie-i-laczenie-slownikow-6': '{**słownik} rozpakowanie',
  'metoda-tworzenie-i-laczenie-slownikow-4': "d['a']['b'] zagnieżdżony",
  'metoda-list-comprehensions-skladnia-i-transformacja-4': 'comprehension zagnieżdżone',
  'metoda-py-statistics': 'statistics.mean / median',
  'metoda-numpy-dodatkowe-funkcje-4': 'np.zeros_like / ones_like',
  'metoda-np-typy-liczbowe': 'np.int8 … np.float64',
  'metoda-np-datetime64': 'np.datetime64 / timedelta64',
  'metoda-indeksowanie-i-slicing-tablic-1': 'indeksowanie 2D [w, k]',
  'metoda-np-nanmean': 'np.nanmean / nansum',
  'metoda-par-styl': 'styl: color, lw, marker…',
  'metoda-atr-model': 'atrybuty modelu: coef_ …',
  'metoda-ml-zapis-sieci': 'zapis i wczytanie sieci',
  'metoda-ml-n-halving': 'HalvingGridSearchCV',
  'metoda-ml-n-szablon-strojenia': 'szablon: RandomizedSearchCV',
  'metoda-ml-wlasny-transformer': 'własny transformer',
  'metoda-ml-zbiory-obrazow': 'zbiory obrazów (mnist…)',
  'metoda-ml-przeglad-algorytmow-3': 'drzewo: max_depth',
  'metoda-ml-xgboost-lightgbm': 'eval_set i early_stopping',
  'metoda-ml-decision-boundary': 'DecisionBoundaryDisplay',
  'metoda-ml-cm-display': 'ConfusionMatrixDisplay',
  'metoda-ml-klasyfikacja-poglebienie-4': 'precision_recall_curve',
  'metoda-ml-klasyfikacja-poglebienie-5': 'niezbalansowane klasy',
  'metoda-ml-akt-gdzie': 'gdzie wpisać aktywację',
  'metoda-ml-sieci-neuronowe-2': 'porównanie aktywacji',
  'metoda-ml-opt-gdzie': 'gdzie wpisać optymalizator',
  'metoda-ml-uczenie-sieci-5': 'solver w MLPClassifier',
  'metoda-ml-uczenie-sieci-4': 'SGD, momentum, Adam',
  'metoda-ml-funkcja-bledu-gradient-2': 'batch / mini-batch / SGD',
  'metoda-ml-lr-schedule': 'harmonogram kroku',
  'metoda-ml-przeucz-gdzie': 'gdzie walczyć z przeuczeniem',
  'metoda-ml-stabilne-trenowanie-1': 'krzywe błędu trening/test',
  'metoda-ml-odst-gdzie': 'gdzie szukać odstających',
  'metoda-ml-warstwy-gdzie': 'gdzie wpisać warstwy',
  'metoda-ml-cnn-wprowadzenie-2': 'stride, padding, wyjście',
  'metoda-ml-conv-parametry': 'Conv2D vs 1×1 vs Separable',
  'metoda-ml-cnn-wprowadzenie-3': 'MaxPooling / AveragePooling',
  'metoda-ml-gap-flatten': 'GlobalAvgPooling vs Flatten',
  'metoda-32-analiza-macierzy-korelacji-2': 'pary multikolinearne',
  'metoda-ml-sieci-neuronowe-4': 'granice a liczba neuronów',
  'metoda-ml-architektury-transfer-1': 'od MLP do ResNet',
  'metoda-ml-architektury-transfer-4': 'transfer learning',
  'metoda-ml-zamrazanie': 'zamrażanie warstw',
  'metoda-ml-keras-pytorch-praktyka-1': 'dane tabelaryczne dla sieci',
  'metoda-ml-obrazy-pod-model': 'obrazy dla sieci',
  'metoda-ml-keras-pytorch-praktyka-2': 'workflow Keras',
  'metoda-ml-keras-pytorch-praktyka-3': 'workflow PyTorch',
  'metoda-ml-keras-pytorch-praktyka-4': 'sieć vs algorytmy klasyczne',
  'metoda-ml-cnn-wprowadzenie-4': 'CNN i forward pass',
  'metoda-ml-efficientnetb0': 'EfficientNetB0',
  'metoda-ml-mobilenet-v2-torch': 'mobilenet_v2 (torch)',
};
function krotkaEtykieta(nazwa, id) {
  if (id && TOC_KROTKIE_WYJATKI[id]) return TOC_KROTKIE_WYJATKI[id];
  const i = nazwa.indexOf(' — ');
  let k = (i > 0 ? nazwa.slice(0, i) : nazwa).replace(/\s+/g, ' ').trim();
  if (k.length > 24 && k.indexOf('(') > 0) k = k.slice(0, k.indexOf('(')).trim();
  return k;
}
function rozbierzTytul(nazwa) {
  // „Nazwa — wywołanie(…): opis” → { nazwa, kod, opis }
  const i = nazwa.indexOf(' — ');
  if (i < 0) return { nazwa, kod: '', opis: '' };
  const reszta = nazwa.slice(i + 3);
  const j = reszta.indexOf(': ');
  return j < 0 ? { nazwa: nazwa.slice(0, i), kod: '', opis: reszta }
               : { nazwa: nazwa.slice(0, i), kod: reszta.slice(0, j), opis: reszta.slice(j + 2) };
}
(function dymekTocu() {
  let dymek = null;
  const pokaz = (a) => {
    if (!dymek) { dymek = document.createElement('div'); dymek.id = 'toc-dymek'; document.body.appendChild(dymek); }
    const t = rozbierzTytul(a.getAttribute('data-pelna') || '');
    const dym = a.getAttribute('data-dym') || '';
    if (!t.opis && dym) t.opis = dym;
    dymek.innerHTML = '<b>' + escapeHtml(t.nazwa) + '</b>'
      + (t.kod ? '<code>' + escapeHtml(t.kod) + '</code>' : '')
      + (t.opis ? '<span>' + escapeHtml(t.opis) + '</span>' : '');
    const r = a.getBoundingClientRect(), panel = document.getElementById('toc-panel').getBoundingClientRect();
    dymek.style.left = (panel.right + 8) + 'px';
    dymek.style.top = Math.max(96, Math.min(r.top - 6, window.innerHeight - 140)) + 'px';
    dymek.classList.add('widoczny');
  };
  const ukryj = () => { if (dymek) dymek.classList.remove('widoczny'); };
  document.addEventListener('mouseover', (e) => {
    const a = e.target.closest && e.target.closest('#toc-list a.toc-krotka');
    if (a) pokaz(a); else ukryj();
  });
  document.addEventListener('scroll', ukryj, true);
  // odsyłacz „↗” → hasło w jego właściwej szufladzie
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('#toc-list a.toc-odsylacz');
    if (!a) return;
    e.preventDefault(); ukryj();
    if (typeof window.nawigujDoKomorki === 'function') window.nawigujDoKomorki(a.getAttribute('data-odsylacz'));
  });
})();

// ── Szerokość lewego panelu: przeciągnij prawą krawędź (zapamiętane w tej przeglądarce) ──
(function uchwytPanelu() {
  const MIN = 200, MAX = 560;
  const ustaw = (w) => document.documentElement.style.setProperty('--toc-w', Math.max(MIN, Math.min(MAX, w)) + 'px');
  try { const z = parseInt(localStorage.getItem('toc-szerokosc'), 10); if (z) ustaw(z); } catch (e) {}
  const start = () => {
    const panel = document.getElementById('toc-panel');
    if (!panel || document.getElementById('toc-uchwyt')) return;
    const u = document.createElement('div');
    u.id = 'toc-uchwyt'; u.title = 'Przeciągnij, aby zmienić szerokość panelu (dwuklik = domyślna)';
    document.body.appendChild(u);
    let ciagnie = false;
    u.addEventListener('mousedown', (e) => { ciagnie = true; document.body.classList.add('toc-ciagnie'); e.preventDefault(); });
    document.addEventListener('mousemove', (e) => { if (ciagnie) ustaw(e.clientX); });
    document.addEventListener('mouseup', () => {
      if (!ciagnie) return;
      ciagnie = false; document.body.classList.remove('toc-ciagnie');
      try { localStorage.setItem('toc-szerokosc', parseInt(getComputedStyle(document.documentElement).getPropertyValue('--toc-w'), 10)); } catch (e) {}
    });
    u.addEventListener('dblclick', () => { document.documentElement.style.removeProperty('--toc-w'); try { localStorage.removeItem('toc-szerokosc'); } catch (e) {} });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

function dowiazFiltrDrzewa(kontener, inputEl) {
  const pusto = document.createElement('div'); pusto.className = 'toc-pusto'; pusto.hidden = true;
  pusto.textContent = (window.JEZYK && window.JEZYK.en) ? 'Nothing found in the contents — try the search box at the top.' : 'W spisie nic nie znaleziono — spróbuj wyszukiwarki na górze.';
  if (inputEl && inputEl.parentElement) inputEl.parentElement.after(pusto);
  inputEl.addEventListener('input', () => {
    const foldFn = (typeof foldPL === 'function') ? foldPL : (s) => (s || '').toLowerCase();
    const q = foldFn(inputEl.value);
    const linki = kontener.querySelectorAll('a[href^="#"]');

    pusto.hidden = true;
    if (!q) {
      // reset: pokaz wszystko, wroc do stanu domyslnego (tylko pierwsza grupa otwarta)
      kontener.querySelectorAll('.toc-dzial, .toc-node').forEach(el => { el.style.display = ''; });
      linki.forEach(a => { a.style.display = ''; });
      kontener.querySelectorAll('.toc-dzial').forEach((el, i) => el.classList.toggle('open', i === 0));
      kontener.querySelectorAll('.toc-node').forEach(el => el.classList.remove('open'));
      ustawLepkie();
      return;
    }

    linki.forEach(a => {
      a.style.display = foldFn(a.textContent + ' ' + (a.getAttribute('data-pelna') || '')).includes(q) ? '' : 'none';
    });
    kontener.querySelectorAll('.toc-node').forEach(node => {
      const maWidoczne = !!node.querySelector('a[href]:not([style*="display: none"])');
      node.style.display = maWidoczne ? '' : 'none';
      if (maWidoczne) node.classList.add('open');
    });
    kontener.querySelectorAll('.toc-dzial').forEach(dzial => {
      const maWidoczne = !!dzial.querySelector('a[href]:not([style*="display: none"])');
      dzial.style.display = maWidoczne ? '' : 'none';
      if (maWidoczne) dzial.classList.add('open');
    });
    pusto.hidden = [...linki].some(a => a.style.display !== 'none');
    ustawLepkie();
  });
}

// ── Scrollspy: podświetla w drzewie sekcję/pojęcie aktualnie widoczne w panelu środkowym ──
let _spyLinki = [];
function inicjujScrollspy(kontener) {
  // pomijamy liście-metody gdziekolwiek (#metoda-… oraz #px-…-metoda-…) — zbyt gęste;
  // śledzimy nagłówki strukturalne: Części, koncepty, podsekcje i przekroje (#px-…)
  _spyLinki = Array.from(kontener.querySelectorAll('a[href^="#"]'))
    .filter((a) => !a.getAttribute('href').includes('metoda-'))
    .map((a) => ({ a, id: decodeURIComponent(a.getAttribute('href').slice(1)) }));
  aktualizujAktywny();
}
function ustawSciezke(cel) {
  // Rozwiń TYLKO ścieżkę do węzła `cel`, zwiń wszystko inne (tryb single-open-path).
  const toc = document.getElementById('toc-list');
  if (!toc) return;
  const naSciezce = new Set();
  let node = cel.closest('.toc-node, .toc-dzial');
  while (node) {
    naSciezce.add(node);
    node = node.parentElement && node.parentElement.closest('.toc-node, .toc-dzial');
  }
  toc.querySelectorAll('.toc-node, .toc-dzial').forEach((n) => {
    if (naSciezce.has(n)) n.classList.add('open'); else n.classList.remove('open');
  });
}
function aktualizujAktywny() {
  if (!_spyLinki.length) return;
  const prog = 130;
  let wybor = null, najlepszyTop = -Infinity, pierwszy = null;
  for (const { a, id } of _spyLinki) {
    const el = document.getElementById(id);
    if (!el) continue;
    if (el.classList.contains('pw-ukryty')) continue;   // 18.12: schowany temat przewodnika (js/przewodnik.js) ma top 0 — pomijamy
    if (!pierwszy) pierwszy = a;
    const top = el.getBoundingClientRect().top;
    let progEl = prog;   // 18.12: temat przewodnika zaczyna się pod przypiętym spisem tematów — próg niżej
    if (el.classList.contains('pw-komorka')) { const nav = document.querySelector('.pw-nav[data-pw="' + el.dataset.pw + '"]'); if (nav && nav.getBoundingClientRect().top < 260) progEl = Math.max(prog, nav.getBoundingClientRect().bottom + 60); }   // tylko gdy spis jest u góry ekranu
    if (top <= progEl && top > najlepszyTop) { najlepszyTop = top; wybor = a; }
  }
  wybor = wybor || pierwszy;
  if (!wybor) return;
  const poprz = document.querySelector('#toc-list .aktywny');
  if (poprz === wybor) return;
  document.querySelectorAll('#toc-list .aktywny').forEach((x) => x.classList.remove('aktywny'));
  // Podczas filtrowania stan rozwinięcia rządzi wyszukiwarka — nie ruszamy go.
  const filtr = document.querySelector('#toc-list input[id^="toc-filter"]');
  const filtrowanie = filtr && filtr.value.trim() !== '';
  // NIE auto-rozwijamy ścieżki: user chce wszystkie działy ZAMKNIĘTE na starcie i po
  // przełączeniu — otwiera je ręcznie klikiem. Zostawiamy tylko podświetlenie aktywnego.
  // (poprzednio: if (!filtrowanie) ustawSciezke(wybor) — to re-otwierało panele)
  wybor.classList.add('aktywny');
  // 21.12 runda 3: przewinięto do innej pozycji — stare podświetlenie „otwarte hasło” nie zostaje obok (dwie podświetlone pozycje)
  document.querySelectorAll('#toc-list .aktywne-haslo').forEach((x) => { if (x !== wybor) x.classList.remove('aktywne-haslo'); });
  const panel = document.getElementById('toc-panel');
  if (panel && wybor.offsetParent !== null) {
    const r = wybor.getBoundingClientRect(), pr = panel.getBoundingClientRect();
    if (r.top < pr.top + 8 || r.bottom > pr.bottom - 8) wybor.scrollIntoView({ block: 'nearest' });
  }
}
window.aktualizujAktywny = aktualizujAktywny;
let _spyRaf = 0;
window.addEventListener('scroll', () => {
  if (_spyRaf) return;
  _spyRaf = requestAnimationFrame(() => { _spyRaf = 0; aktualizujAktywny(); });
}, { passive: true });
// Klik (nawigacja kotwicą, rozwinięcie metody przesuwające layout) i zmiana #hash też
// muszą przeliczyć aktywny węzeł — nie tylko przewijanie. Dwa odczyty: tuż po i po dosunięciu.
window.addEventListener('hashchange', () => requestAnimationFrame(aktualizujAktywny));
document.addEventListener('click', (e) => {
  // Klik w drzewie (rozwijanie/peek albo link) NIE reorganizuje — linki i tak przewiną,
  // a ręczne rozwinięcie gałęzi ma przetrwać do czasu nawigacji.
  if (e.target.closest && e.target.closest('#toc-list')) return;
  setTimeout(aktualizujAktywny, 60);
  setTimeout(aktualizujAktywny, 360);
}, true);

function zbudujDrzewoAnaliza() {
  // Zakładka Analiza (tab='analiza'): subsekcje (narzędzie+zbiór) jako działy,
  // pod nimi koncepty (cel) i metody (liście). Bez grup — to osobna zakładka.
  const dzialy = [];
  let biezacy = null;
  let stos = [];
  for (const c of CELLS) {
    if (c.tab !== 'analiza') continue;
    if (c.type === 'section' && c.level === 1) continue;
    if (c.type === 'subsection') {
      biezacy = { label: c.title, dzial: true, id: c.id, children: [], _narzedzie: c.narzedzie || null };
      dzialy.push(biezacy);
      stos = [{ level: 2, node: biezacy }];
      continue;
    }
    if (!biezacy) continue;
    let level = null;
    if (c.type === 'koncept') level = c.level || 3;
    else if (c.type === 'metoda') level = 90;
    else continue;
    if (c.type === 'metoda' && c.narzedzie && biezacy && !biezacy._narzedzie) biezacy._narzedzie = c.narzedzie;
    const etykieta = c.type === 'metoda' ? (c.nazwa || c.title || '') : c.title;
    const node = { label: etykieta, id: c.id, children: [] };
    while (stos.length && stos[stos.length - 1].level >= level) stos.pop();
    const rodzic = stos.length ? stos[stos.length - 1].node : biezacy;
    rodzic.children.push(node);
    stos.push({ level, node });
  }
  // Grupuj subsekcje-tematy pod ich BIBLIOTEKĄ (narzędzie) — jeden węzeł na bibliotekę.
  const LIB_LABEL = { pandas: 'pandas', sql: 'SQL', numpy: 'NumPy', wizualizacja: 'Wizualizacja', ml: 'ML', rosetta: 'Rosetta' };
  const LIB_ORDER = ['numpy', 'pandas', 'sql', 'wizualizacja', 'ml', 'rosetta'];
  const grupy = new Map();
  for (const d of dzialy) {
    const lib = d._narzedzie || 'inne';
    if (!grupy.has(lib)) grupy.set(lib, []);
    grupy.get(lib).push(d);
  }
  const klucze = [...LIB_ORDER.filter(k => grupy.has(k)), ...[...grupy.keys()].filter(k => !LIB_ORDER.includes(k))];
  const wynik = [];
  for (const lib of klucze) {
    const dzieci = grupy.get(lib);
    // jeśli tylko jedna biblioteka-'inne' bez sensownej nazwy, i tak pokaż jako węzeł
    wynik.push({ label: LIB_LABEL[lib] || (lib === 'inne' ? 'Inne' : lib), dzial: true, children: dzieci });
  }
  return wynik;
}

function renderToc() {
  const tocList = document.getElementById('toc-list');

  if (activeTab === 'kompendium') {
    tocList.innerHTML = '<div class="toc-filter-wrap"><input type="text" id="toc-filter-kompendium" placeholder="🔍 Filtruj spis treści…" /></div>'
      + zbudujDrzewoHtml(zbudujDrzewoKompendium());
    dowiazPrzelaczanieDrzewa(tocList);
    dowiazFiltrDrzewa(tocList, document.getElementById('toc-filter-kompendium'));
    inicjujScrollspy(tocList);
    return;
  }

  if (activeTab === 'leksykon') {
    tocList.innerHTML = '<div class="toc-filter-wrap"><input type="text" id="toc-filter-leksykon" placeholder="🔍 Filtruj spis treści…" /></div>'
      + zbudujDrzewoHtml(zbudujDrzewoKompendium('leksykon'));
    dowiazPrzelaczanieDrzewa(tocList);
    dowiazFiltrDrzewa(tocList, document.getElementById('toc-filter-leksykon'));
    inicjujScrollspy(tocList);
    return;
  }

  if (activeTab === 'analiza') {
    tocList.innerHTML = '<div class="toc-filter-wrap"><input type="text" id="toc-filter-analiza" placeholder="🔍 Filtruj spis treści…" /></div>'
      + zbudujDrzewoHtml(zbudujDrzewoAnaliza());
    dowiazPrzelaczanieDrzewa(tocList);
    dowiazFiltrDrzewa(tocList, document.getElementById('toc-filter-analiza'));
    inicjujScrollspy(tocList);
    return;
  }

  if (activeTab === 'start') {
    if (typeof window.renderZacznijTutajLewy === 'function') window.renderZacznijTutajLewy(tocList);
    else tocList.innerHTML = '';
    return;
  }

  if (activeTab === 'pracownia') {
    if (typeof window.renderPracowniaLewy === 'function') window.renderPracowniaLewy(tocList);
    return;
  }

  if (activeTab === 'laboratorium') {
    if (typeof window.renderLaboratoriumLewy === 'function') window.renderLaboratoriumLewy(tocList);
    else tocList.innerHTML = '';
    return;
  }

  // Fallback dla ewentualnych innych/nierozpoznanych zakladek.
  // Uzywa tego samego mechanizmu drzewa + filtra co Kompendium - gotowe do uzycia,
  // gdy tylko powstanie tresc dla tej zakladki (grupowanie po type:'section', level:1).
  let dzialy = [];
  let biezacy = null;
  for (const c of CELLS) {
    if (c.tab !== activeTab) continue;
    if (c.type === 'section' && c.level === 1) {
      biezacy = { label: c.title, children: [] };
      dzialy.push(biezacy);
      continue;
    }
    if (!biezacy) continue;
    if (c.type === 'subsection' || c.type === 'theory' || c.type === 'sciaga-category') {
      biezacy.children.push({ label: c.title, id: c.id, syntax: c.type === 'sciaga-category', children: [] });
    }
  }
  tocList.innerHTML = '<div class="toc-filter-wrap"><input type="text" id="toc-filter-' + activeTab + '" placeholder="🔍 Filtruj spis treści…" /></div>'
    + zbudujDrzewoHtml(dzialy);
  dowiazPrzelaczanieDrzewa(tocList);
  dowiazFiltrDrzewa(tocList, document.getElementById('toc-filter-' + activeTab));
  inicjujScrollspy(tocList);
}

// 21.12 (test na sucho, runda 2): wąski ekran — wysokość górnego paska (2 rzędy) do --nav-h i lewy panel pod przyciskiem ☰
(function waskiEkran() {
  const nav = document.getElementById('tab-nav'), btn = document.getElementById('toc-menu');
  if (nav) {
    const ustawH = () => document.documentElement.style.setProperty('--nav-h', nav.offsetHeight + 'px');
    ustawH();
    if (window.ResizeObserver) new ResizeObserver(ustawH).observe(nav); else window.addEventListener('resize', ustawH);
  }
  if (!btn) return;
  const ustaw = otw => { document.body.classList.toggle('toc-otwarty', otw); btn.setAttribute('aria-expanded', otw); };
  btn.addEventListener('click', () => ustaw(!document.body.classList.contains('toc-otwarty')));
  document.addEventListener('click', e => {
    if (!document.body.classList.contains('toc-otwarty') || e.target === btn) return;
    const panel = document.getElementById('toc-panel');
    if (panel && panel.contains(e.target)) {   // wybór pozycji (hasło, funkcja Pracowni) zamyka menu; rozwinięcie grupy — nie
      if (e.target.closest('a[href]:not(.toc-grupa), .pr-funkcja')) setTimeout(() => ustaw(false), 50);
      return;
    }
    ustaw(false);   // klik poza panelem
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') ustaw(false); });
})();
