// PRZEKROJE — widoki poprzeczne (następca funkcji przekrojowej Ściągi).
// Każdy przekrój zbiera pojęcia z RÓŻNYCH działów pod jednym mianownikiem i POKAZUJE je
// jako te same rozwijane pojęcia (koncept/metoda) — przez REFERENCJĘ do id z CELLS
// (jedno źródło danych, dwa widoki: dział + przekrój). NIE kopiujemy treści.
//
// STRUKTURA (dwa poziomy): przekrój -> sekcje (nagłówki) -> metody (rozwijane).
// Przekrój ma pole `sekcje: [{ tytul, elementy:[id...] }, ...]`. Kolejność sekcji i
// elementów = kolejność wyświetlania. (Silnik akceptuje też prostszy wariant: przekrój
// z płaskim `elementy:[...]` bez sekcji — wtedy renderuje listę bez podnagłówków.)
// Trzeci poziom (rozwijane podgrupy) dodamy dopiero, jeśli dwa poziomy okażą się za płytkie.
//
// Wariant A: skład to JAWNE listy id. Dodanie/zmiana przekroju = edycja tylko tego pliku.
// Render: budujPrzekrojeHtml() (panel-srodkowy.js). Nawigacja: grupa "Przekroje" na górze
// panelu (panel-lewy.js). Kotwice: #px-{id} (przekrój), #px-{id}-sek-{i} (sekcja),
// #px-{id}-{cellId} (pojęcie).

// 28.09: przekroje Pythona i NumPy zdjęte; 29.09: pandas i SQL też; 30.09: statystyka i algebra — Leksykon Pythona sam ma ich układ (grupy wg tego, czym jest wpis).
window.PRZEKROJE = [
];
