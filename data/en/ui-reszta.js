// EN — napisy: reszta poza hasłami (20.12, wątek „Przetłumacz napisy EN poza hasłami”): stopka wyszukiwarki, rysunki
// „Co jeśli…” (aria-label, legenda), krótkie etykiety i podgrupy lewego panelu (js/panel-lewy.js, manifest `podgrupa`), drobne komunikaty.
// Format jak data/en/ui.js: teksty = dokładny napis PL (bez spacji na brzegach) → EN; wzorce = [wyrażenie regularne, zamiana].
// Dokłada się do window.EN_UI (ładowany po data/en/ui.js, przed js/jezyk.js). Kontrola: _dev/narzedzia/en/spojnosc.py
(function (d) { var U = window.EN_UI = window.EN_UI || { teksty: {}, wzorce: [] }; Object.assign(U.teksty, d.teksty); U.wzorce = (U.wzorce || []).concat(d.wzorce); })({
 "teksty": {
  "pytanie „jak…”": "a “how…” question",
  "wklejony kod": "pasted code",
  "⏳ doliczam znaczenie…": "⏳ adding meaning…",
  "taśma elementów": "strip of items",
  "ścieżka wykonania": "execution path",
  "drzewo wywołań": "call tree",
  "oś liczbowa": "number line",
  "słupki": "bars",
  "rysunek": "picture",
  "wartości": "values",
  "wyjście": "start",
  "rozpakowanie *reszta": "unpacking *rest",
  "iloczyn  a & b": "intersection  a & b",
  "różnica  a - b": "difference  a - b",
  "styl: color, lw, marker…": "style: color, lw, marker…",
  "atrybuty modelu: coef_ …": "model attributes: coef_ …",
  "szablon: RandomizedSearchCV": "template: RandomizedSearchCV",
  "drzewo: max_depth": "tree: max_depth",
  "niezbalansowane klasy": "imbalanced classes",
  "harmonogram kroku": "learning rate schedule",
  "pary multikolinearne": "multicollinear pairs",
  "obrazy dla sieci": "images for a network",
  "Wektory słów (Word2Vec, FastText)": "Word vectors (Word2Vec, FastText)",
  "Zapis i odczyt plików": "Saving and reading files"
 },
 "wzorce": [
  ["^dzielenie (-?\\d+) (\\S+) (-?\\d+)$", "division $1 $2 $3"],
  ["^wyjście: ", "start: "],
  ["Nie udało się wczytać pliku danych: ", "Could not load the data file: "]
 ]
});
