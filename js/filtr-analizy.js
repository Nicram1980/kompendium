// Filtr 4-fasetowy działu Analiza: narzędzie × cel × zbiór × trudność.
// Framework-free, wzorem window.LOADER / window.PRZEKROJE. Czyta tagi z MANIFEST
// (szkielety metod niosą narzedzie/zbior/cel/trudnosc — patrz generuj_manifest.py),
// więc filtruje bez ładowania pełnych plików. Integracja: renderPasek() rysuje
// pasek, a zastosujWidocznosc() pokazuje/ukrywa węzły metod po id (callback znajdzEl
// oddaje stronie decyzję, jak znaleźć DOM metody — bez zaszywania struktury panelu).
window.FILTR_ANALIZY = (function () {
  const FASETY = ["narzedzie", "cel", "zbior", "trudnosc"];
  const ETYKIETY = { narzedzie: "Narzędzie", cel: "Cel", zbior: "Zbiór", trudnosc: "Trudność" };
  // Trudność ma naturalny porządek; reszta alfabetycznie.
  const PORZADEK = { trudnosc: ["podstawowa", "srednia", "zaawansowana"] };

  function sortWartosci(key, wartosci) {
    const p = PORZADEK[key];
    if (p) return [...wartosci].sort((a, b) => p.indexOf(a) - p.indexOf(b));
    return [...wartosci].sort();
  }

  // Unikalne wartości każdej fasety z listy metod (szkielety z MANIFEST lub pełne CELLS).
  function zbudujFasety(metody) {
    const f = {};
    for (const key of FASETY) {
      const zbior = new Set();
      for (const m of metody) if (m && m[key]) zbior.add(m[key]);
      f[key] = sortWartosci(key, zbior);
    }
    return f;
  }

  // Pusty stan: żadna wartość nie wybrana (= wszystko przechodzi).
  function pustyStan() {
    const s = {};
    for (const key of FASETY) s[key] = new Set();
    return s;
  }

  // Czy metoda pasuje: w obrębie fasety OR (dowolna wybrana), między fasetami AND.
  function pasuje(m, stan) {
    for (const key of FASETY) {
      const wybrane = stan[key];
      if (wybrane && wybrane.size && !wybrane.has(m[key])) return false;
    }
    return true;
  }

  // Metody działu Analiza z MANIFEST (grupa 'analiza', type 'metoda').
  function metodyAnalizy(manifest) {
    const out = [];
    for (const plik of (manifest && manifest.pliki ? manifest.pliki : [])) {
      if (plik.grupa !== "analiza") continue;
      for (const c of (plik.komorki || [])) if (c.type === "metoda") out.push(c);
    }
    return out;
  }

  // Render paska fasetowego. onZmiana(stan) wołane po każdej zmianie.
  function renderPasek(kontener, fasety, stan, onZmiana) {
    kontener.innerHTML = "";
    kontener.classList.add("filtr-analizy", "zwiniety");
    const _hdr = document.createElement("button");
    _hdr.type = "button"; _hdr.className = "fa-toggle";
    _hdr.innerHTML = '<span class="fa-arrow">\u25B6</span> Filtr metod <span class="fa-toggle-hint">\u2014 narz\u0119dzie \u00B7 cel \u00B7 zbi\u00F3r \u00B7 trudno\u015B\u0107</span>';
    _hdr.addEventListener("click", () => kontener.classList.toggle("zwiniety"));
    kontener.appendChild(_hdr);
    const _body = document.createElement("div");
    _body.className = "fa-body";
    for (const key of FASETY) {
      if (!fasety[key] || !fasety[key].length) continue;
      const grupa = document.createElement("div");
      grupa.className = "fa-grupa";
      const label = document.createElement("span");
      label.className = "fa-label";
      label.textContent = ETYKIETY[key];
      grupa.appendChild(label);
      for (const wart of fasety[key]) {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "fa-chip";
        chip.textContent = wart;
        chip.setAttribute("aria-pressed", stan[key].has(wart) ? "true" : "false");
        if (stan[key].has(wart)) chip.classList.add("wybrany");
        chip.addEventListener("click", () => {
          if (stan[key].has(wart)) { stan[key].delete(wart); chip.classList.remove("wybrany"); chip.setAttribute("aria-pressed", "false"); }
          else { stan[key].add(wart); chip.classList.add("wybrany"); chip.setAttribute("aria-pressed", "true"); }
          onZmiana(stan);
        });
        grupa.appendChild(chip);
      }
      _body.appendChild(grupa);
    }
    const reset = document.createElement("button");
    reset.type = "button";
    reset.className = "fa-reset";
    reset.textContent = "Wyczyść";
    reset.addEventListener("click", () => {
      for (const key of FASETY) stan[key].clear();
      kontener.querySelectorAll(".fa-chip.wybrany").forEach((c) => { c.classList.remove("wybrany"); c.setAttribute("aria-pressed", "false"); });
      onZmiana(stan);
    });
    _body.appendChild(reset);
    kontener.appendChild(_body);
  }

  // Pokaż/ukryj węzły metod po id. znajdzEl(id) -> element lub null.
  // Zwraca liczbę widocznych. Ukrywa też pusty koncept (bez widocznych metod), jeśli
  // podano znajdzKoncept(konceptId) -> element.
  function zastosujWidocznosc(metody, stan, znajdzEl, znajdzKoncept) {
    let widoczne = 0;
    const licznikKonceptu = {};
    for (const m of metody) {
      const el = znajdzEl(m.id);
      const ok = pasuje(m, stan);
      if (el) el.style.display = ok ? "" : "none";
      if (m.koncept != null) licznikKonceptu[m.koncept] = (licznikKonceptu[m.koncept] || 0) + (ok ? 1 : 0);
      if (ok) widoczne++;
    }
    if (typeof znajdzKoncept === "function") {
      for (const kid in licznikKonceptu) {
        const kel = znajdzKoncept(kid);
        if (kel) kel.style.display = licznikKonceptu[kid] > 0 ? "" : "none";
      }
    }
    return widoczne;
  }

  // Montuje pasek fasetowy na górze działu Analiza (wywoływane po renderCellsForTab
  // dla zakładki kompendium). Metody Analizy bierze z window.CELLS po obecności tagów
  // (tylko dział Analiza je ma). Idempotentne: jeśli pasek już jest, nic nie robi.
  const ID_WRAPPERA = "czesc-wrapper-analiza-metryki-na-zbiorze";
  function zamontuj(container) {
    const zrodlo = container || document;
    const wrapper = zrodlo.querySelector("#" + ID_WRAPPERA);
    if (!wrapper) return;                                   // działu nie ma w tym renderze
    if (wrapper.querySelector(".filtr-analizy")) return;    // już zamontowany
    // Strona trzyma CELLS jako globalną zmienną skryptu (const CELLS w app.js), NIE na window.
    const zrodloCELLS = (typeof CELLS !== "undefined" && Array.isArray(CELLS))
      ? CELLS
      : ((typeof window !== "undefined" && Array.isArray(window.CELLS)) ? window.CELLS : []);
    const metody = zrodloCELLS.filter((c) => c.type === "metoda" && c.narzedzie && c.cel);
    if (!metody.length) return;

    const stan = pustyStan();
    const fasety = zbudujFasety(metody);
    const pasek = document.createElement("div");
    const licznik = document.createElement("div");
    licznik.className = "fa-licznik";
    // wstaw pasek + licznik zaraz po nagłówku sekcji (pierwsze dziecko wrappera)
    const naglowek = wrapper.firstElementChild;
    if (naglowek && naglowek.nextSibling) {
      wrapper.insertBefore(pasek, naglowek.nextSibling);
      wrapper.insertBefore(licznik, pasek.nextSibling);
    } else {
      wrapper.appendChild(pasek);
      wrapper.appendChild(licznik);
    }
    const znajdz = (id) => document.getElementById(id);
    function odswiez() {
      const n = zastosujWidocznosc(metody, stan, znajdz, znajdz);
      licznik.textContent = "Widoczne metody: " + n + " / " + metody.length;
    }
    renderPasek(pasek, fasety, stan, odswiez);
    odswiez();
  }

  return { FASETY, ETYKIETY, zbudujFasety, pustyStan, pasuje, metodyAnalizy, renderPasek, zastosujWidocznosc, zamontuj };
})();

// Eksport dla testów w node (bez wpływu na przeglądarkę).
if (typeof module !== "undefined" && module.exports) module.exports = window.FILTR_ANALIZY;

// ── Samowystarczalność: wstrzyknięcie CSS + samodzielny montaż ──────────────
// Dzięki temu wystarczy dołączyć TEN plik w index.html — bez edycji panel-srodkowy.js
// i bez osobnego pliku .css. Kolory ze zmiennych motywu strony (jasny panel treści).
(function () {
  if (typeof document === "undefined") return;
  const CSS = `
.filtr-analizy{position:sticky;top:92px;z-index:5;display:flex;flex-direction:column;gap:8px;
  padding:12px 14px;margin:0 0 18px;background:var(--paper-2);border:1px solid rgba(201,161,90,.28);border-radius:8px}
.filtr-analizy.zwiniety{gap:0;padding:8px 14px}
.fa-toggle{align-self:flex-start;font-family:'JetBrains Mono',monospace;font-size:12px;font-weight:600;letter-spacing:.03em;
  background:transparent;border:0;color:var(--ink);cursor:pointer;padding:0;display:flex;align-items:center;gap:7px}
.fa-toggle-hint{color:var(--text-muted);font-weight:400}
.fa-arrow{display:inline-block;transition:transform .15s;color:var(--brass)}
.filtr-analizy:not(.zwiniety) .fa-arrow{transform:rotate(90deg)}
.filtr-analizy:not(.zwiniety) .fa-toggle{margin-bottom:8px}
.fa-body{display:flex;flex-direction:column;gap:8px}
.filtr-analizy.zwiniety .fa-body{display:none}
.fa-grupa{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.fa-label{font-family:'JetBrains Mono',monospace;font-size:11px;text-transform:uppercase;letter-spacing:.06em;
  color:var(--text-muted);min-width:92px;flex:0 0 92px}
.fa-chip{font-family:'JetBrains Mono',monospace;font-size:12px;padding:3px 11px;border-radius:20px;
  border:1px solid rgba(201,161,90,.35);background:transparent;color:var(--ink);cursor:pointer;transition:.12s}
.fa-chip:hover{border-color:var(--brass);color:var(--brass)}
.fa-chip.wybrany{background:var(--brass);color:var(--ink);border-color:var(--brass);font-weight:600}
.fa-reset{align-self:flex-end;font-family:'JetBrains Mono',monospace;font-size:12px;padding:3px 12px;border-radius:20px;
  border:1px solid rgba(201,161,90,.35);background:transparent;color:var(--text-muted);cursor:pointer}
.fa-reset:hover{color:var(--brass);border-color:var(--brass)}
.fa-licznik{font-family:'JetBrains Mono',monospace;font-size:12px;color:var(--text-muted);margin:0 0 14px}
.metoda-zwraca{color:var(--text-muted);font-size:.92em}
.metoda-zwraca b{color:var(--ink)}
.analiza-xlinki{margin:8px 0 2px;font-size:12px;color:var(--text-muted)}
.analiza-xlink{display:inline-flex;align-items:center;gap:4px;font-family:'JetBrains Mono',monospace;font-size:11.5px;padding:2px 9px;margin:3px 5px 0 0;border-radius:14px;border:1px dashed var(--brass);color:#8a6d2f;background:rgba(201,161,90,.10);cursor:pointer;text-decoration:none}
.analiza-xlink:hover{background:rgba(201,161,90,.20)}
.podswietl-xlink{outline:2px solid var(--brass);outline-offset:3px;border-radius:6px;transition:outline .2s}
`;
  function wstrzyknijCss() {
    if (document.getElementById("filtr-analizy-style")) return;
    const st = document.createElement("style");
    st.id = "filtr-analizy-style";
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }
  function sprobujMontaz() {
    try { window.FILTR_ANALIZY.zamontuj(document); } catch (e) { /* dział jeszcze nie w DOM */ }
  }
  wstrzyknijCss();
  if (document.readyState !== "loading") sprobujMontaz();
  document.addEventListener("DOMContentLoaded", sprobujMontaz);
  // Panel treści renderuje się przez innerHTML przy wejściu w zakładkę — obserwujemy DOM
  // i montujemy pasek, gdy tylko pojawi się wrapper działu Analiza (zamontuj jest idempotentne).
  const obs = new MutationObserver(sprobujMontaz);
  obs.observe(document.documentElement, { childList: true, subtree: true });

  // Cross-link (Analiza -> klauzula w Części VI/Kompendium): przełącz zakładkę i przewiń do komórki.
  document.addEventListener("click", function (e) {
    const a = e.target && e.target.closest ? e.target.closest(".analiza-xlink") : null;
    if (!a) return;
    e.preventDefault();
    const id = a.getAttribute("data-id");
    if (!id) return;
    if (window.Nakladka) { window.Nakladka.otworz(id); }
    else if (typeof nawigujDoKomorki === "function") { nawigujDoKomorki(id); }
    else if (typeof switchTab === "function") { switchTab("kompendium"); }
  });
})();
