// WYSZUKIWARKA — globalny indeks (Kompendium+Ćwiczenia+Zmienne), logika szukania,
// gswSzukaj dla Pracowni / auto-autora (pasek u góry: wyszukiwarka-semantyczna.js).
// Zależy od: globalnej tablicy CELLS (app.js), utils.js (escapeHtml), app.js (switchTab, activeTab).
function foldPL(s) {
  const mapa = { "ą":"a","ć":"c","ę":"e","ł":"l","ń":"n","ó":"o","ś":"s","ź":"z","ż":"z" };
  return (s || "").toLowerCase().replace(/[ąćęłńóśźż]/g, ch => mapa[ch]);
}

// Indeks trzyma treść z encjami HTML (&lt; &gt; &amp; ...). Dekodujemy je RAZ przy budowie
// indeksu — dzięki temu dopasowanie działa na czystym tekście, a render może bezpiecznie
// przepuścić wynik przez escapeHtml bez podwójnego uciekania. &amp; dekodujemy na końcu.
function gswOdkoduj(s) {
  return (s || "")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");
}

// Po przejściu na leniwe ładowanie indeks NIE jest już budowany z CELLS (które na
// starcie zawiera tylko szkielety, bez treści). Używamy PREBUDOWANEGO indeksu
// window.INDEKS_WYSZUKIWARKI (data/index-wyszukiwarki.js) — dzięki temu wyszukiwanie
// obejmuje CAŁOŚĆ materiału od razu, bez wczytania wszystkich plików danych.
function przygotujIndeksWyszukiwarki() {
  const zrodlo = window.INDEKS_WYSZUKIWARKI || [];
  return zrodlo.map(poz => {
    const tytul = gswOdkoduj(poz.tytul || "");
    const tresc = gswOdkoduj(poz.tresc || "");
    return {
      tab: poz.tab,
      id: poz.id,
      tytul: tytul,
      tresc: tresc,
      kategoria: poz.kategoria || "",
      synonimyFold: foldPL(gswOdkoduj(poz.synonimy || "")),
      tytulFold: foldPL(tytul),
      trescFold: foldPL(tresc),
    };
  });
}
const GSW_INDEKS = przygotujIndeksWyszukiwarki();
// silnik budujemy w wolnej chwili (ok. 0,3 s), żeby pierwsze wpisane słowo nie czekało
if (window.SzukajSilnik) (window.requestIdleCallback || setTimeout)(() => { try { SzukajSilnik.dlaStrony(); } catch (e) {} });

// ZAPYTANIA BEZ KLIKNIĘCIA (14.11) — zapis TYLKO lokalnie (localStorage, ten komputer, ta przeglądarka).
// Zapytanie, po którym nie kliknięto żadnego wyniku, trafia na listę (Pracownia → 🔍 Szukaj → „📋 Zapytania bez kliknięcia”)
// — z niej dopisujemy synonimy. Pisanie litera po literze („ś”, „śr”, „śre”…) liczy się jako jedno zapytanie.
window.SzukajLog = (function () {
  const KLUCZ = 'kompendium-szukaj-bez-klikniecia';
  // 15.11: PEŁNY log wyszukań (zapytanie, pokazane wyniki, klik + miejsce, „✗ nie to”) — do cotygodniowego przeglądu
  // śmieci w wynikach. Przy START-Kompendium (serwer na localhost:8000) idzie do pliku _dev/log-wyszukiwan/wyszukania.jsonl
  // (prywatne repo, WYSLIJ-NA-GITHUB); zawsze też lokalnie (localStorage) — bez serwera: Pracownia → 🔍 Szukaj → „Pobierz log”.
  const KLUCZ_LOG = 'kompendium-szukaj-log-v1', MAX_LOG = 3000;
  let biez = null;   // {q, klik, gdzie, wyniki, tryb, ts}
  function czytaj() { try { return JSON.parse(localStorage.getItem(KLUCZ) || '[]'); } catch (e) { return []; } }
  function zapisz(L) { try { localStorage.setItem(KLUCZ, JSON.stringify(L.slice(0, 300))); } catch (e) {} }
  function czytajLog() { try { return JSON.parse(localStorage.getItem(KLUCZ_LOG) || '[]'); } catch (e) { return []; } }
  const wolno = () => !window.NaukaLog || NaukaLog.wlaczone();   // 22.12: wyłącznik w Pracowni → „Twoja nauka”
  function doLogu(z) {
    if (!wolno()) return;
    try { const L = czytajLog(); L.push(z); localStorage.setItem(KLUCZ_LOG, JSON.stringify(L.slice(-MAX_LOG))); } catch (e) {}
    // tylko u Marcina na START-Kompendium (localhost) — wersja publiczna niczego nie wysyła
    if (!window.DLA_INNYCH && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) {
      try {
        fetch('/log-wyszukiwan', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Kompendium': '1' }, body: JSON.stringify({ zdarzenia: [z] }), keepalive: true }).catch(() => {});
      } catch (e) {}
    }
  }
  function zamknij() {
    if (!biez) return;
    const z = biez; biez = null;
    if (z.q.length >= 2) doLogu({ ts: z.ts, typ: 'szukaj', q: z.q, gdzie: z.gdzie, tryb: z.tryb || '', wyniki: z.wyniki || [], klik: z.klik || null });
    if (z.klik || z.q.length < 3 || !wolno()) return;
    const L = czytaj(), f = foldPL(z.q);
    const i = L.findIndex(x => foldPL(x.q) === f);
    if (i >= 0) { const x = L.splice(i, 1)[0]; x.n = (x.n || 1) + 1; x.ostatnio = new Date().toISOString().slice(0, 10); L.unshift(x); }
    else L.unshift({ q: z.q, n: 1, ostatnio: new Date().toISOString().slice(0, 10), gdzie: z.gdzie });
    zapisz(L);
  }
  function zapytanie(q, gdzie) {
    q = (q || '').trim();
    if (biez) {
      const a = foldPL(biez.q), b = foldPL(q);
      if (b && (b.startsWith(a) || a.startsWith(b))) { if (q.length >= biez.q.length) biez.q = q; return; }   // dalej to samo zapytanie
      zamknij();
    }
    if (q) biez = { q, klik: null, gdzie, wyniki: [], tryb: '', ts: new Date().toISOString().slice(0, 19) };
  }
  // pokazane wyniki (id, w kolejności) — nadpisywane przy każdym przerysowaniu
  function wyniki(q, ids, tryb) { if (biez && foldPL(biez.q) === foldPL((q || '').trim())) { biez.wyniki = ids.slice(0, 12); biez.tryb = tryb || ''; } }
  function klik(id, poz) { if (biez) biez.klik = id ? { id, poz: poz || 0 } : (biez.klik || { id: '', poz: 0 }); }
  function nieTo(q, id, poz) {
    doLogu({ ts: new Date().toISOString().slice(0, 19), typ: 'nie-to', q: (q || '').trim(), id, poz: poz || 0 });
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') zamknij(); });
  window.addEventListener('pagehide', zamknij);
  function pobierzLog() {
    zamknij();
    const blob = new Blob([czytajLog().map(x => JSON.stringify(x)).join('\n') + '\n'], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = 'wyszukania-' + new Date().toISOString().slice(0, 10) + '.jsonl'; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  return { zapytanie, wyniki, klik, nieTo, zamknij, pobierzLog, ileLog: () => czytajLog().length,
    lista: () => { zamknij(); return czytaj(); }, wyczysc: () => zapisz([]) };
})();


const GSW_NAZWY_ZAKLADEK = { kompendium: "Kompendium", leksykon: "Leksykon", analiza: "Analiza", zmienne: "Zmienne" };

// 14.11: jeden silnik dla wszystkich miejsc (js/szukaj-silnik.js) — polskie znaki, odmiana, ucięte słowa,
// literówki, rzadkość słów (IDF), słowa „od rozmowy”, tryby „jak…” / „wszystkie sposoby” / kod / błąd.
// Zwraca pozycje GSW_INDEKS (zgodnie z dawnym gswSzukaj) — pracownia.js używa .tab/.id/.tytul.
const GSW_PO_KLUCZU = new Map(GSW_INDEKS.map(p => [p.tab + "|" + p.id, p]));
let gswOstatni = null;   // pełny wynik silnika dla ostatniego zapytania (poprawka „Czy chodziło Ci o…”, rodzaj)
function gswSzukaj(fraza, n) {
  const q = (fraza || "").trim();
  if (!q) { gswOstatni = null; return []; }
  if (!window.SzukajSilnik) {   // awaryjnie: stare dopasowanie po fragmencie
    const qf = foldPL(q);
    return GSW_INDEKS.filter(p => p.tytulFold.includes(qf) || p.trescFold.includes(qf)).slice(0, 20);
  }
  const r = SzukajSilnik.szukaj(SzukajSilnik.dlaStrony(), q, { n: n || 20 });
  gswOstatni = r;
  return r.wyniki.map(w => Object.assign({}, GSW_PO_KLUCZU.get(w.tab + "|" + w.id) || { tab: w.tab, id: w.id, tytul: w.tytul }, { rodzaj: w.rodzaj, trafione: w.trafione }));
}

// 14.11 (czat 3): dawny pływający widget w prawym dolnym rogu USUNIĘTY — zastąpił go pasek „🔍” w górnym pasku
// (js/wyszukiwarka-semantyczna.js → PasekSzukaj). gswSzukaj zostaje: używają go Pracownia, auto-autor, „Zobacz też”.
