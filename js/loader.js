// LOADER — leniwe (on-demand) doładowywanie plików data/*.js.
//
// Kontekst: strona działa z file:// (podwójne kliknięcie, bez serwera). Test w
// przeglądarce usera (Opera/Chromium na file://) potwierdził, że dynamiczne
// wstrzykiwanie <script src> DZIAŁA (kod się wykonuje, onload/onerror odpalają,
// zagnieżdżone podfoldery i UTF-8 OK). JEDYNE zastrzeżenie z testu: powtórne
// wstrzyknięcie tego samego src wykonuje plik PONOWNIE (podwaja CELLS) — dlatego
// loader SAM pilnuje zbioru już wczytanych plików (Set) i cache'uje obietnice.
//
// Ten plik jest samodzielny i INERTNY: samo dołączenie go do strony niczego nie
// zmienia, dopóki app.js/wyszukiwarka nie zaczną wołać LOADER.wczytajPlik(...).

(function () {
  "use strict";

  // Ścieżki plików, których wczytywanie zaczęto (klucz = sciezka względna z manifestu).
  // Wartość = Promise rozwiązywana po onload (albo odrzucana po onerror).
  const wStarcie = new Map();
  // Ścieżki plików, które ZAKOŃCZYŁY ładowanie pomyślnie (dane w window.CELLS_*).
  const wczytane = new Set();

  // Indeks (tab,id) -> sciezka pliku. Budowany z manifestu przez zbudujIndeksPlikow().
  // KLUCZ to para tab||id, NIE samo id — w danych istnieje cross-tab duplikat
  // ("2-praca-z-danymi-tekstowymi-strings" jest i w Kompendium, i w Ćwiczeniach),
  // więc rozstrzyganie po samym id trafiłoby czasem w niewłaściwą zakładkę.
  const indeksPlikow = new Map();

  function kluczTabId(tab, id) {
    return (tab || "") + "||" + id;
  }

  // Zbuduj indeks (tab,id)->plik ze szkieletów manifestu. Wołane raz, po wczytaniu manifest.js.
  function zbudujIndeksPlikow() {
    indeksPlikow.clear();
    const M = window.MANIFEST;
    if (!M || !Array.isArray(M.pliki)) return;
    for (const wpis of M.pliki) {
      const sciezka = wpis.plik; // manifest trzyma pełną ścieżkę względną w polu `plik`
      for (const k of wpis.komorki || []) {
        if (k && k.id) {
          const klucz = kluczTabId(k.tab, k.id);
          // Pierwsze wystąpienie wygrywa (zgodne z kolejnością ładowania).
          if (!indeksPlikow.has(klucz)) indeksPlikow.set(klucz, sciezka);
        }
      }
    }
  }

  // Wstrzyknij pojedynczy <script src> i zwróć Promise{sciezka} / reject{błąd}.
  function wstrzyknij(sciezka) {
    return new Promise(function (resolve, reject) {
      const s = document.createElement("script");
      s.src = sciezka + (window.BUILD_V ? (sciezka.indexOf('?') < 0 ? '?' : '&') + 'v=' + window.BUILD_V : '');
      s.async = false; // zachowaj kolejność, gdyby wstrzykiwano kilka naraz
      s.onload = function () {
        wczytane.add(sciezka);
        resolve(sciezka);
      };
      s.onerror = function () {
        // onerror z testu 6 jest wykrywalny — dajemy czytelny błąd, nie cichą pustkę.
        wStarcie.delete(sciezka); // pozwól ponowić próbę po błędzie
        reject(new Error("Nie udało się wczytać pliku danych: " + sciezka));
      };
      document.head.appendChild(s);
    });
  }

  // Wczytaj plik danych po ścieżce względnej (z manifestu). Idempotentne:
  // ten sam plik nigdy nie jest wstrzykiwany dwa razy (chroni przed podwojeniem CELLS).
  function wczytajPlik(sciezka) {
    if (wczytane.has(sciezka)) return Promise.resolve(sciezka);
    if (wStarcie.has(sciezka)) return wStarcie.get(sciezka);
    // EN (13.12): po polskim pliku jego nakładka z data/en/ (jeśli jest), potem angielski na komórki
    const en = window.JEZYK && window.JEZYK.plikEn(sciezka);
    const p = wstrzyknij(sciezka).then(function (s) {
      if (!window.JEZYK || !window.JEZYK.en) return s;
      return (en ? wstrzyknij(en).catch(function () { return null; }) : Promise.resolve(null))
        .then(function () { window.JEZYK.nalozNaKomorki(); return s; });
    });
    wStarcie.set(sciezka, p);
    return p;
  }

  // Wczytaj plik, który ZAWIERA daną komórkę (tab,id). Zwraca Promise{sciezka|null}.
  // null gdy id nieznane w manifeście (nie rzucamy — wołający decyduje).
  function wczytajPlikDlaKomorki(tab, id) {
    const sciezka = indeksPlikow.get(kluczTabId(tab, id));
    if (!sciezka) return Promise.resolve(null);
    return wczytajPlik(sciezka).then(function () {
      return sciezka;
    });
  }

  // Wczytaj wszystkie pliki danej zakładki (np. przy wejściu w tab, gdy chcemy
  // mieć całą zawartość zakładki naraz). Zwraca Promise po wszystkich.
  function wczytajTab(tab) {
    const M = window.MANIFEST;
    if (!M || !Array.isArray(M.pliki)) return Promise.resolve([]);
    const doWczytania = M.pliki
      .filter(function (w) {
        // plik należy do zakładki, jeśli którakolwiek jego komórka ma ten tab;
        // pliki-zasoby (vgsales) nie mają komórek i są pomijane tutaj.
        return (w.komorki || []).some(function (k) { return k.tab === tab; });
      })
      .map(function (w) { return w.plik; });
    return Promise.all(doWczytania.map(wczytajPlik));
  }

  function czyWczytany(sciezka) {
    return wczytane.has(sciezka);
  }

  window.LOADER = {
    zbudujIndeksPlikow: zbudujIndeksPlikow,
    wczytajPlik: wczytajPlik,
    wczytajPlikDlaKomorki: wczytajPlikDlaKomorki,
    wczytajTab: wczytajTab,
    czyWczytany: czyWczytany,
    _indeksPlikow: indeksPlikow, // do inspekcji/testów
  };
})();
