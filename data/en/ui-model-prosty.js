// EN — hasło uproszczonego modelu (js/model-prosty.js) i gotowe wyniki (data/gotowe; js/co-jesli.js enWynik) — runda 15.
//   EN_UI.teksty / wzorce — napisy w DOM (jak data/en/ui.js). Napisy składane w JS są w js/model-prosty.js (_L).
//   EN_WYNIKI — napisy z Pythona w wyniku modelu (rys.opis, rys.osie, rys.miara; też każda linijka wydruku):
//   teksty = dokładny napis, wzorce = [wyrażenie JS, zamiana] stosowane po kolei (kawałki zdań — opis składa się z kilku).
(function () {
  var U = window.EN_UI = window.EN_UI || { teksty: {}, wzorce: [] };
  U.teksty = U.teksty || {}; U.wzorce = U.wzorce || [];
  Object.assign(U.teksty, {
  });
  window.EN_WYNIKI = {
    teksty: {
      "obrazki": "images",
      "maski": "masks",
      "X (cecha)": "X (feature)",
      "y (wynik)": "y (target)",
      "prawdziwa wartość y": "true value of y",
      "przewidziana przez model": "predicted by the model",
      "IoU kreski": "stroke IoU"
    },
    wzorce: [
      ["^cecha (\\d+)$", "feature $1"],
      ["^PCA 1 \\(z (\\d+) kolumn\\)$", "PCA 1 (from $1 columns)"],
      // klasyfikacja (granica decyzji)
      ["Tło = odpowiedź modelu w każdym miejscu \\(mocniejszy kolor = model pewniejszy\\)\\. Kropki = trening, kółka z obwódką = test, ✕ = pomyłka na teście\\.",
        "Background = the model's answer at each point (stronger colour = more confident model). Dots = training, outlined circles = test, ✕ = mistake on the test set."],
      ["Każdy wiersz ma (\\d+) etykiety 0/1 naraz — kolor = ZESTAW etykiet \\(np\\. „([^”]*)”\\)\\. Tło = zestaw, który model przewiduje w każdym miejscu \\(mocniejszy kolor = pewniejszy\\)\\. Kropki = trening, kółka z obwódką = test, ✕ = choć jedna etykieta źle\\. accuracy liczy tylko wiersze ze WSZYSTKIMI etykietami dobrze\\.",
        "Each row has $1 labels 0/1 at once — colour = SET of labels (e.g. \"$2\"). Background = the set the model predicts at each point (stronger colour = more confident). Dots = training, outlined circles = test, ✕ = at least one label wrong. accuracy counts only rows with ALL labels right."],
      [" Danych jest (\\d+) kolumn — na osiach 2 najważniejsze, pozostałe ustawione na średnią\\.", " The data has $1 columns — the axes show the 2 most important ones, the rest are set to their mean."],
      // obrazki (sieci na cyfrach)
      ["(\\d+) obrazków testu \\((\\d+) × (\\d+) pikseli\\); nad każdym — klasa, którą wskazała sieć\\. ", "$1 test images ($2 × $3 pixels); above each — the class the network chose. "],
      ["(\\d+) obrazków treningu \\((\\d+) × (\\d+) pikseli\\); nad każdym — klasa, którą wskazała sieć\\. ", "$1 training images ($2 × $3 pixels); above each — the class the network chose. "],
      ["Czerwona ramka = pomyłka \\(pod spodem „to …” — prawdziwa klasa\\)\\. Pomyłek w całym zbiorze testu: (\\d+) z (\\d+)", "Red frame = mistake (below it \"true …\" — the real class). Mistakes in the whole test set: $1 of $2"],
      ["Czerwona ramka = pomyłka \\(pod spodem „to …” — prawdziwa klasa\\)\\. Pomyłek w całym zbiorze treningu: (\\d+) z (\\d+)", "Red frame = mistake (below it \"true …\" — the real class). Mistakes in the whole training set: $1 of $2"],
      [" — na siatce wszystkie\\.", " — all of them are in the grid."],
      [" — na siatce (\\d+) z nich, reszta obrazków losowo\\.", " — $1 of them in the grid, the other images at random."],
      // ciągi (LSTM / GRU / SimpleRNN, 15.12)
      ["(\\d+) ciągów testu \\(po (\\d+) kroków\\); nad każdym — klasa, którą wskazała sieć\\. ", "$1 test sequences ($2 steps each); above each — the class the network chose. "],
      ["(\\d+) tekstów testu \\(z powrotem ze słów; dopełnienie 0 pominięte\\); przy każdym — klasa, którą wskazała sieć\\. ", "$1 test texts (back from the words; padding 0 skipped); next to each — the class the network chose. "],
      ["(\\d+) tekstów treningu \\(z powrotem ze słów; dopełnienie 0 pominięte\\); przy każdym — klasa, którą wskazała sieć\\. ", "$1 training texts (back from the words; padding 0 skipped); next to each — the class the network chose. "],
      ["Czerwona ramka = pomyłka \\(„to …” — prawdziwa klasa\\)\\. Pomyłek w całym zbiorze testu: (\\d+) z (\\d+)", "Red frame = mistake (\"true …\" — the real class). Mistakes in the whole test set: $1 of $2"],
      ["Czerwona ramka = pomyłka \\(„to …” — prawdziwa klasa\\)\\. Pomyłek w całym zbiorze treningu: (\\d+) z (\\d+)", "Red frame = mistake (\"true …\" — the real class). Mistakes in the whole training set: $1 of $2"],
      [" — na liście wszystkie\\.", " — all of them are in the list."],
      ["Podświetlenie = wagi uwagi: im mocniejsze tło słowa, tym więcej uwagi dostaje ono od innych słów zdania ponad równy podział \\(średnia z głów; liczba po najechaniu myszą\\)\\.", "Highlighting = attention weights: the stronger the background of a word, the more attention it gets from the other words of the sentence above an equal share (mean over heads; the number on mouse hover)."],
      [" — na liście (\\d+) z nich, reszta losowo\\.", " — $1 of them in the list, the rest at random."],
      ["(\\d+) ciągów treningu \\(po (\\d+) kroków\\); nad każdym — klasa, którą wskazała sieć\\. ", "$1 training sequences ($2 steps each); above each — the class the network chose. "],
      [" — na wykresie wszystkie\\.", " — all of them are in the plot."],
      [" — na wykresie (\\d+) z nich, reszta losowo\\.", " — $1 of them in the plot, the rest at random."],
      // maski (U-Net)
      ["(\\d+) obrazków testu \\((\\d+) × (\\d+) pikseli\\): u góry to, co dostała sieć, w środku jej odpowiedź \\(ciemniej = pewniej „tu jest kreska”\\), na dole prawdziwa maska\\. ",
        "$1 test images ($2 × $3 pixels): at the top what the network got, in the middle its answer (darker = more sure \"there is a stroke here\"), at the bottom the true mask. "],
      ["IoU = wspólne piksele kreski ÷ piksele kreski u sieci albo w prawdzie \\(1 = idealnie, 0 = nic wspólnego\\)\\.",
        "IoU = shared stroke pixels ÷ stroke pixels in the network answer or in the truth (1 = perfect, 0 = nothing in common)."],
      // regresja
      ["Kropki = trening, kółka z obwódką = test, linia = odpowiedź modelu dla każdego X \\(także trochę poza danymi, w szarym pasie\\)\\. Im bliżej linii leżą kółka testu, tym lepiej\\.",
        "Dots = training, outlined circles = test, line = the model's answer for every X (also a bit beyond the data, in the grey band). The closer the test circles lie to the line, the better."],
      ["Danych jest (\\d+) kolumn, więc zamiast linii: każdy punkt to jeden wiersz — w poziomie prawdziwa wartość, w pionie przewidziana\\. Idealny model = wszystkie kropki na przekątnej\\.",
        "The data has $1 columns, so instead of a line: each point is one row — true value across, predicted value up. A perfect model = all dots on the diagonal."],
      // klasteryzacja
      ["Każda kropka to jeden wiersz danych, kolor = grupa, którą przydzielił model", "Each dot is one row of data, colour = the group the model assigned"],
      [" \\(✕ = szum, etykieta −1\\)", " (✕ = noise, label −1)"],
      [" Tło = grupa, do której model wrzuciłby nowy punkt w tym miejscu\\.", " Background = the group the model would put a new point at that place into."],
      [" ✚ = środek grupy\\.", " ✚ = group centre."],
      [" Numer grupy \\(jak w labels_\\) nic nie znaczy — kolory są ułożone od lewej, żeby po zmianie ustawień ta sama grupa miała zwykle ten sam kolor\\.",
        " The group number (as in labels_) means nothing — the colours are ordered from the left, so that after a change of settings the same group usually keeps its colour."],
      [" Danych jest (\\d+) kolumn — na osiach 2 kierunki PCA \\(największy rozrzut\\), żeby dało się je narysować\\.", " The data has $1 columns — the axes show 2 PCA directions (the largest spread), so that it can be drawn."],
      [" Osie w jednostkach danych, a model liczył odległości na danych po ", " Axes are in data units, but the model measured distances on the data after "],
      // gotowe wyniki (data/gotowe)
      ["📦 Policzone wcześniej prawdziwym (.+?) — ta biblioteka nie działa w przeglądarce\\.", "📦 Computed earlier with the real $1 — this library does not run in the browser."]
    ]
  };
})();
