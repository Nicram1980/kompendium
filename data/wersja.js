// Wersja strony: false = pełna (Marcin), true = wersja dla innych (ustawia zbuduj_paczke.py w paczce).
// Podgląd wersji dla innych bez budowania paczki: dopisz do adresu ?dla-innych (np. http://localhost:8000/?dla-innych).
window.DLA_INNYCH = true;
try { if (/[?&]dla-innych\b/.test(location.search)) window.DLA_INNYCH = true; } catch (e) {}

// Adresy projektu — JEDNO miejsce (link do pobrania, okno opinii). README i LICENSE mają je wpisane tekstem.
window.KOMPENDIUM = {
  repo: 'https://github.com/Nicram1980/kompendium',
  opinie: 'Nicram1980/kompendium-opinie',
  mail: 'marcin.bem1@gmail.com',
  // plik tekstowy z folderu: w internecie przez GitHub (GitHub Pages kazałby go pobrać zamiast pokazać), na komputerze wprost
  plik: function (nazwa) { return this.pobierz() ? this.repo + '/blob/main/' + nazwa : nazwa; },
  // na stronie z internetu: link do ZIP przy tekstach „START-Kompendium”; na komputerze (localhost, plik) pusty — folder już jest
  pobierz: function () {
    if (!/^https?:$/.test(location.protocol) || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) return '';
    const en = window.JEZYK && window.JEZYK.en;
    return ' <a class="kmp-pobierz" href="' + this.repo + '/archive/refs/heads/main.zip">' + (en ? '⬇ Download the compendium (ZIP)' : '⬇ Pobierz kompendium (ZIP)') + '</a>';
  }
};

// Tylko w wersji Marcina (w wersji dla innych ukryte — js/dla-innych.js; zbuduj_paczke.py usuwa też pliki z paczki).
// pliki = całe części drzewa; id = pojedyncze hasła w innych plikach. Linki do nich stają się zwykłym tekstem.
window.UKRYTE_DLA_INNYCH = {
  pliki: [],
  // 18.12 (Marcin): Git krok po kroku, Od modelu do użytkownika i Środowisko pracy — dla wszystkich (razem z pojęciem Kontrola wersji i nazwami gałęzi)
  id: []
};
