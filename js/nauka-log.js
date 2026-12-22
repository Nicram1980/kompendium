// Zbieranie danych o nauce — LOKALNIE (localStorage tej przeglądarki; przy działającym
// START-Kompendium także plik logi/aktywnosc.jsonl na tym komputerze). Nic nie jest wysyłane
// do internetu. Użytkownik widzi wszystko i sam robi raport: Pracownia → „📤 Raport i moje dane”.
//
// Zdarzenie: { ts, tab, typ, id, ... }
//   typ: 'zadanie' (otwarte zadanie) | 'uruchom' | 'sprawdz' (+werdykt) | 'rozwiazanie' (podgląd wzorca)
//        | 'blad' (+rodzaj, linia — sam TYP błędu, bez treści kodu) | 'opinia' (+ocena, komentarz)
//        | 'podglad-metoda' | 'zapytanie' (+q) | 'szukaj-rozwin' | 'recall' | 'blad-strony' (+msg)
// NIGDY nie zapisujemy: imienia, maila, nazwy komputera, ścieżek plików, treści kodu, haseł.
(function () {
  const KLUCZ = 'kompendium_nauka_log_v1';
  const KL_ON = 'kompendium_zbieranie_v1';      // '0' = wyłączone
  const KL_PSEUDO = 'kompendium_pseudonim_v1';
  const MAX = 8000;

  // JEDNORAZOWA migracja (22.10.2026): dziennik był wcześniej zapisywany pod starszym kluczem
  // z tym samym zakończeniem „_nauka_log_v1”. Odczyt starego → zapis pod nowym (scalenie, gdy nowy już coś ma,
  // posortowane po czasie) → usunięcie starego. Po migracji starego klucza nie ma, więc kod nic już nie robi.
  (function migrujStaryKlucz() {
    try {
      const stare = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k !== KLUCZ && /_nauka_log_v1$/.test(k)) stare.push(k);
      }
      if (!stare.length) return;
      let nowe = [];
      try { nowe = JSON.parse(localStorage.getItem(KLUCZ) || '[]'); } catch (e) { nowe = []; }
      if (!Array.isArray(nowe)) nowe = [];
      for (const k of stare) {
        let a = [];
        try { a = JSON.parse(localStorage.getItem(k) || '[]'); } catch (e) { a = []; }
        if (Array.isArray(a)) nowe = nowe.concat(a);
      }
      nowe.sort((x, y) => ((x && x.ts) || 0) - ((y && y.ts) || 0));
      localStorage.setItem(KLUCZ, JSON.stringify(nowe.slice(-MAX)));
      if (localStorage.getItem(KLUCZ) !== null) stare.forEach(k => localStorage.removeItem(k));
    } catch (e) { /* localStorage niedostępny — nic do przeniesienia */ }
  })();
  const BRIDGE = 'http://localhost:4319';
  const NAGL = { 'X-Kompendium': '1' };   // bridge przyjmuje tylko zapytania z tym nagłówkiem
  let bridgeOk = false;

  function wczytaj() {
    try { return JSON.parse(localStorage.getItem(KLUCZ) || '[]'); } catch (e) { return []; }
  }
  function zapiszCalosc(a) {
    try { localStorage.setItem(KLUCZ, JSON.stringify(a.slice(-MAX))); } catch (e) { /* quota/off — trudno */ }
  }
  function lsGet(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }

  // Usuwa z wolnego tekstu rzeczy, które mogą identyfikować osobę.
  function anonimizuj(t) {
    return String(t || '')
      .replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, '[ukryte]')                                   // e-mail
      .replace(/(?:\+?\d[\d\s-]{7,}\d)/g, '[ukryte]')                                      // telefon / długie numery
      .replace(/[A-Za-z]:\\[^\s"'<>]*/g, '[ścieżka]')                                      // C:\Users\...
      .replace(/(?:\/(?:home|Users|mnt|tmp)\/)[^\s"'<>]*/g, '[ścieżka]')                   // /home/…
      .replace(/(?:https?|file):\/\/[^\s"'<>]*/g, '[adres]');
  }

  // Do pliku na dysku (gdy działa START-Kompendium) — zbieramy po kilka i wysyłamy paczką.
  let bufor = [], tBuf = null;
  function doPliku(ev) {
    if (!bridgeOk) return;
    bufor.push(ev);
    clearTimeout(tBuf);
    tBuf = setTimeout(() => {
      const zd = bufor; bufor = [];
      fetch(BRIDGE + '/aktywnosc', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Kompendium': '1' }, body: JSON.stringify({ zdarzenia: zd }) }).catch(() => { });
    }, 1500);
  }
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
    fetch(BRIDGE + '/health', { headers: NAGL }).then(r => r.ok && r.json()).then(j => { bridgeOk = !!(j && j.ok); }).catch(() => { });
  }

  const NaukaLog = {
    wlaczone() { return lsGet(KL_ON, '1') !== '0'; },
    ustawWlaczone(b) { lsSet(KL_ON, b ? '1' : '0'); },
    pseudonim() { return lsGet(KL_PSEUDO, ''); },
    ustawPseudonim(p) { lsSet(KL_PSEUDO, anonimizuj(String(p || '').trim()).slice(0, 30)); },
    anonimizuj,
    zapisz(ev) {
      if (!NaukaLog.wlaczone()) return;
      const a = wczytaj();
      const z = Object.assign({ ts: Date.now(), tab: (window.activeTab || '') }, ev);
      if (z.q) z.q = anonimizuj(z.q).slice(0, 120);
      if (z.komentarz) z.komentarz = anonimizuj(z.komentarz).slice(0, 600);
      if (z.msg) z.msg = anonimizuj(z.msg).slice(0, 160);
      a.push(z);
      zapiszCalosc(a);
      doPliku(z);
    },
    // Z komunikatu błędu Pythona bierze TYLKO nazwę błędu i numer linii (bez treści, która może zawierać dane).
    zapiszBlad(id, tekst) {
      const t = String(tekst || '');
      const rodzaje = t.match(/\b([A-Z]\w*(?:Error|Exception|Exit|Interrupt))\b/g);
      const linie = [...t.matchAll(/File "<exec>", line (\d+)/g)];
      NaukaLog.zapisz({ typ: 'blad', id: id || '', rodzaj: rodzaje ? rodzaje[rodzaje.length - 1] : 'inny', linia: linie.length ? +linie[linie.length - 1][1] : null });
    },
    historia() { return wczytaj(); },
    liczba() { return wczytaj().length; },
    wyczysc() {
      try { localStorage.removeItem(KLUCZ); } catch (e) { }
      if (bridgeOk) fetch(BRIDGE + '/aktywnosc/wyczysc', { method: 'POST', headers: NAGL, body: '{}' }).catch(() => { });
    },
    bridgeOk() { return bridgeOk; },
    eksportuj() {
      const dane = { wersja: 1, wygenerowano: new Date().toISOString(), zdarzenia: wczytaj() };
      const blob = new Blob([JSON.stringify(dane)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'historia_nauki.json';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    }
  };
  window.NaukaLog = NaukaLog;

  // Delegacja na document (capture) — działa obok istniejących handlerów, nic nie nadpisuje.
  document.addEventListener('click', function (e) {
    const t = e.target;
    if (!t || !t.closest) return;
    let el;
    if ((el = t.closest('.run-btn'))) { NaukaLog.zapisz({ typ: 'uruchom', id: el.getAttribute('data-cell') || '' }); return; }
    if ((el = t.closest('.check-btn'))) { NaukaLog.zapisz({ typ: 'sprawdz', id: el.getAttribute('data-checker') || '' }); return; }
    if ((el = t.closest('.solution-toggle'))) { NaukaLog.zapisz({ typ: 'rozwiazanie', id: el.getAttribute('data-toggle-solution') || '' }); return; }
    if ((el = t.closest('.metoda-naglowek'))) { NaukaLog.zapisz({ typ: 'podglad-metoda', id: el.getAttribute('data-toggle-metoda') || '' }); return; }
  }, true);

  // Błędy samej strony (JS) — tylko krótki komunikat, bez adresów i ścieżek.
  window.addEventListener('error', function (e) {
    if (!e || !e.message) return;
    NaukaLog.zapisz({ typ: 'blad-strony', id: '', msg: e.message });
  });
})();
