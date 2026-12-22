// EN — napisy: Laboratorium → 📐 Matematyka (js/lab-matematyka.js). AUTOGENEROWANE: _dev/narzedzia/en/partie/lab_matematyka.py
// Format jak data/en/ui.js: teksty = dokładny napis PL (bez spacji na brzegach) → EN; wzorce = [wyrażenie regularne, zamiana].
// Dokłada się do window.EN_UI (ładowany po data/en/ui.js, przed js/jezyk.js). Kontrola: _dev/narzedzia/en/spojnosc.py
(function (d) { var U = window.EN_UI = window.EN_UI || { teksty: {}, wzorce: [] }; Object.assign(U.teksty, d.teksty); U.wzorce = (U.wzorce || []).concat(d.wzorce); })({
 "teksty": {
 "Matematyka, która naprawdę wraca w analizie danych i ML — na obrazku, z suwakami i tymi samymi liczbami w NumPy. Wybierz pojęcie z rozwijanych list; pod spodem przycisk przenosi przykład do Piaskownicy.": "Maths that really keeps coming back in data analysis and ML — as a picture, with sliders and the same numbers in NumPy. Pick a concept from the drop-down lists; the button below moves the example to the Sandbox.",
 "Matematyka, która naprawdę wraca w analizie danych i ML — na obrazku, z suwakami i tymi samymi liczbami w NumPy. Wybierz pojęcie z rozwijanych list; pod spodem przycisk przenosi przykład do Piaskownicy. Teraz otwarte:": "Maths that really keeps coming back in data analysis and ML — as a picture, with sliders and the same numbers in NumPy. Pick a concept from the drop-down lists; the button below moves the example to the Sandbox. Open now:",
 "GOTOWE POJĘCIA": "READY CONCEPTS",
 "Wyszarzone pozycje list dojdą w kolejnych partiach.": "Greyed-out items will be added in later batches.",
 "🧰 Ćwicz w Piaskownicy (NumPy)": "🧰 Practice in the Sandbox (NumPy)",
 "te same liczby, co teraz na obrazku — dalej możesz dokładać własne kroki": "the same numbers as in the picture now — then you can add your own steps",
 "otwórz w Piaskownicy →": "open in the Sandbox →",
 "wkrótce": "coming soon",
 "Algebra liniowa": "Linear algebra",
 "Wektor i długość (norma)": "Vector and length (norm)",
 "Normy Lp i odległość Minkowskiego (L1, L2, L3, L∞)": "Lp norms and the Minkowski distance (L1, L2, L3, L∞)",
 "Iloczyn skalarny": "Dot product",
 "Macierz × wektor = przekształcenie": "Matrix × vector = transformation",
 "Mnożenie macierzy (kształty)": "Matrix multiplication (shapes)",
 "Odwrotność i układ równań": "Inverse and systems of equations",
 "Wartości własne → PCA": "Eigenvalues → PCA",
 "Funkcje": "Functions",
 "Liniowa · kwadratowa · wykładnicza · logarytm · sigmoid": "Linear · quadratic · exponential · logarithm · sigmoid",
 "Pochodna i gradient": "Derivative and gradient",
 "Pochodna: styczna i nachylenie": "Derivative: tangent and slope",
 "Gradient w 2D": "Gradient in 2D",
 "Σ i notacja": "Σ and notation",
 "Σ, Π i indeksy": "Σ, Π and indices",
 "Notacja wektorowa w ML (Xw + b)": "Vector notation in ML (Xw + b)",
 "strzałki przesuwają": "arrow keys move it",
 "odległość": "distance",
 "kąt ostry (< 90°): wektory „zgodne”": "acute angle (< 90°): the vectors “agree”",
 "kąt rozwarty (> 90°): wektory „przeciwne”": "obtuse angle (> 90°): the vectors are “opposed”",
 "kąt prosty (90°): wektory „niezależne”": "right angle (90°): the vectors are “independent”",
 "pole znika — płaszczyzna spłaszcza się do prostej (albo punktu)": "the area vanishes — the plane flattens into a line (or a point)",
 "pole ×{0} i odbicie lustrzane (minus)": "area ×{0} and a mirror reflection (minus)",
 "pole ×{0}": "area ×{0}",
 "— (błąd)": "— (error)",
 "{0} komórek": "{0} cells",
 "nie powstaje": "not created",
 "brak — kształty nie pasują": "none — the shapes do not match",
 "Komórka C[{0}, {1}] = wiersz {0} macierzy A · kolumna {1} macierzy B = {2} = <b>{3}</b>. (Numeracja od 0, jak w NumPy.)": "Cell C[{0}, {1}] = row {0} of matrix A · column {1} of matrix B = {2} = <b>{3}</b>. (Counting from 0, as in NumPy.)",
 "Każda komórka wyniku to wiersz A · kolumna B — ale wiersz A ma {0} liczb(y), a kolumna B {1}, więc nie ma czego sparować i wynik w ogóle nie powstaje.": "Each cell of the result is a row of A · a column of B — but a row of A has {0} number(s), and a column of B has {1}, so there is nothing to pair up and the result is not created at all.",
 "wynik:": "result:",
 "błąd:": "error:",
 "kształty nie pasują:": "shapes do not match:",
 "komórka wyniku": "result cell",
 "✗ {0} kolumn(y) A ≠ {1} wiersz(e) B": "✗ {0} column(s) of A ≠ {1} row(s) of B",
 "kolumn:": "columns:",
 "wierszy:": "rows:",
 "liniowa": "linear",
 "kwadratowa": "quadratic",
 "wykładnicza": "exponential",
 "logarytm": "logarithm",
 "płasko — tu jest dołek albo górka (pochodna 0)": "flat — this is a valley or a hill (derivative 0)",
 "funkcja rośnie → żeby zejść w dół, idź w LEWO (zmniejsz x)": "the function rises → to go down, go LEFT (decrease x)",
 "funkcja maleje → żeby zejść w dół, idź w PRAWO (zwiększ x)": "the function falls → to go down, go RIGHT (increase x)",
 "punkt x0 =": "point x0 =",
 "nachylenie stycznej": "slope of the tangent",
 "sieczna": "secant"
},
 "wzorce": []
});
// Treść pojęć Matematyki (nakładka jak data/en/kompendium: tablice po indeksie, null = polskie) — nakłada lab-matematyka.js (dodaj).
window.EN_LAB_MAT = {
 "mat-wektor": {
  "zajawka": "an arrow on a grid: coordinates, length from Pythagoras, distance between two points (kNN, k-means)",
  "lead": "A vector is an arrow: “go 3 squares right and 4 up”. In ML every row of data is such a vector — a customer = (age, spending, number of visits). The length of the arrow (the norm) and the distance between two arrows are the basis of kNN, k-means and regularization.",
  "przewidz": {
   "pytanie": "The arrow goes 3 right and 4 up. How long is it?",
   "wyjasnienie": "The length is the hypotenuse of a triangle with sides 3 and 4: √(3² + 4²) = √25 = <b>5</b>. 7 is the sum of steps “along the grid” (the L1 norm) — useful too, but it is not the length of the arrow."
  },
  "obraz_tytul": "drag the end of vector v (and of the second vector u)",
  "obraz_opis": "Vector v on a grid with its x and y components, plus a second vector u and the distance between their ends",
  "podpis": "<b class=\"k-czarny\">Black arrow</b> = v (with a black circle at the end). <b class=\"k-niebieski\">Blue</b> and <b class=\"k-zielony\">green</b> dashed = how far right and how far up (the components) — together with v they form a right triangle. <b class=\"k-fioletowy\">Purple arrow</b> = the second vector u, <b class=\"k-czerwony\">red dashed line</b> = the distance between the ends of v and u. <b>Drag the circles at the ends of the arrows with the mouse</b> (or use the arrow keys).",
  "kontrolki": [
   {
    "etykieta": "show the second vector u and the distance"
   }
  ],
  "liczby": [
   {
    "pod": "angle with the x axis: {{kat|1}}°"
   },
   {
    "et": "length |v| (L2)"
   },
   {
    "et": "sum of steps |x| + |y| (L1)",
    "pod": "always ≥ the length"
   },
   {
    "et": "distance v ↔ u"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>v lies on an axis</b> — the length and the sum of steps are equal ({{n1}}): you go in one direction only, there is no “diagonal shortcut”."
    },
    {
     "tekst": "<b>The diagonal shortcut is shorter:</b> the arrow is {{n2|2}}, and the path “along the grid” is {{n1}} ({{l1_minus|2}} more)."
    }
   ],
   "akapity": [
    "<b>The idea.</b> v = ({{x}}, {{y}}) is a recipe for a path: {{x}} horizontally, {{y}} vertically. We measure the length like the diagonal of a rectangle — with the Pythagorean theorem: √({{x}}² + {{y}}²) = {{n2|3}}.",
    "<b>The distance between two points</b> is the length of the difference vector: v − u = ({{dx}}, {{dy}}), so the distance = {{d|3}}. This is how kNN finds the “nearest neighbors”, and k-means the nearest group center. With many features it works the same way, there are just more squares.",
    "<b>Two measures of length.</b> L2 (the arrow, “as the crow flies”) and L1 (along the grid, “as a taxi drives through the streets”). Ridge penalizes weights by L2, Lasso by L1 — that is why Lasso can set a weight to zero.",
    "<b>Watch the scales.</b> If one feature is age (20–70) and another is income (2000–20000), the distance is almost only income. That is why features are scaled before kNN and k-means (StandardScaler)."
   ]
  },
  "biblioteka": {
   "tytul": "The same in NumPy",
   "intro": "In NumPy a vector is a 1D array, and <code>np.linalg.norm</code> computes the length:",
   "kod": "import numpy as np\n\nv = np.array([{{x}}, {{y}}])  #@x y\nprint(f\"length |v| = {np.linalg.norm(v):.3f}\")  #@n2\n#> length |v| = {{n2|3}}\nprint(f\"sum of steps (L1) = {np.linalg.norm(v, 1):.3f}\")  #@n1\n#> sum of steps (L1) = {{n1|3}}\nprint(\"unit vector:\", (v / np.linalg.norm(v)).round(3).tolist())\n#> unit vector: {{jedn}}\nu = np.array([{{ux}}, {{uy}}])  #@u\nprint(f\"distance |v − u| = {np.linalg.norm(v - u):.3f}\")  #@d\n#> distance |v − u| = {{d|3}}",
   "opis": "A unit vector (v divided by its length) has length 1 and the same direction — this is how <code>sklearn.preprocessing.normalize</code> normalizes. Distances between many points at once: <code>from sklearn.metrics import pairwise_distances</code> or <code>scipy.spatial.distance.cdist</code>."
  },
  "wzor": {
   "legenda": [
    [
     null,
     null,
     "how far horizontally (blue dashed)"
    ],
    [
     null,
     null,
     "how far vertically (green dashed)"
    ],
    [
     null,
     null,
     "length of the arrow (L2 norm)"
    ],
    [
     null,
     null,
     "path along the grid (L1 norm)"
    ],
    [
     null,
     null,
     "second vector (purple)"
    ],
    [
     null,
     null,
     "distance between the ends (red line)"
    ]
   ],
   "python": "import math\n\nv = [{{x}}, {{y}}]  #@x y\nlength = math.sqrt(v[0] ** 2 + v[1] ** 2)     # Pythagoras  #@n2\nu = [{{ux}}, {{uy}}]  #@u\ndist = math.sqrt(sum((a - b) ** 2 for a, b in zip(v, u)))  #@d\nprint(f\"{length:.3f} {dist:.3f}\")\n#> {{n2|3}} {{d|3}}"
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>Distance</b> = similarity: small = similar rows (kNN, k-means, “customers similar to you” recommendations)."
    },
    {
     "html": "<b>The length of the weights</b> = the “strength” of the model: Ridge penalizes Σw² (L2), Lasso Σ|w| (L1)."
    },
    {
     "html": "<b>Without scaling</b> the distance is driven almost only by the feature with the largest numbers."
    }
   ],
   "praktyka": "<b>In ML practice:</b> <code>KNeighborsClassifier</code> and <code>KMeans</code> compute exactly the L2 distance (the <code>metric</code> parameter / <code>p=1</code> switches to L1); that is why they always go in a Pipeline with <code>StandardScaler</code>. The length of the weight vector appears in regularization (<code>Ridge(alpha)</code>, <code>Lasso(alpha)</code>), and the unit vector in text similarity (cosine). <i>Next:</i> the dot product and the angle between vectors."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Set v with a length of EXACTLY 5, with both coordinates non-zero — but different from (3, 4).",
    "ok": "Same length, different direction.",
    "podpowiedz": "Swap 3 and 4, or change a sign."
   },
   {
    "tresc": "<b>B.</b> Set v so that the path along the grid (L1) is longer than the arrow (L2) by at least 2.",
    "ok": "The biggest difference is “diagonal” (at 45°).",
    "podpowiedz": "Try (4, 4) or (−5, 5)."
   },
   {
    "tresc": "<b>C.</b> What is the length of the vector (6, 8)?",
    "wyjasnienie": "√(36 + 64) = √100 = 10 — it is (3, 4) twice as long.",
    "podpowiedz": "Pythagoras: the square root of the sum of squares."
   }
  ]
 },
 "mat-norma-lp": {
  "zajawka": "one arrow, different “lengths”: L1 (along the grid), L2 (straight), L3, L∞ — and the p parameter in kNN",
  "lead": "The length of an arrow can be measured in several ways. All of them fit into one recipe — the Lp norm: raise each coordinate to the power p, add them up, take the p-th root. p = 1 is the path “along the grid”, p = 2 is the ordinary length, p = 3 and higher “listen” more and more to the largest difference, and p = ∞ takes only that one. kNN has the same p parameter (the Minkowski distance).",
  "przewidz": {
   "pytanie": "v = (4, 3). Which “length” is the smallest: L1, L2, L3 or L∞?",
   "wyjasnienie": "The larger p, the smaller the norm: L1 = 7, L2 = 5, L3 = {{n3|3}}, and L∞ = <b>4</b> — just the largest coordinate. For every vector: L∞ ≤ … ≤ L3 ≤ L2 ≤ L1."
  },
  "obraz_tytul": "drag the end of vector v, change p",
  "obraz_opis": "Vector v on a grid and the sets of points with the same length in the L1, L2, Lp and L∞ norms",
  "podpis": "<b class=\"k-czarny\">Black arrow</b> = v. <b>Gold shape</b> = all points that, in the chosen norm, are JUST AS far from (0, 0) as v. Dashed: <b class=\"k-niebieski\">diamond</b> = L1, <b class=\"k-zielony\">circle</b> = L2, <b class=\"k-fioletowy\">square</b> = L∞ (with the same “radius”, to compare the shapes).",
  "liczby": [
   {
    "et": "L{{p_txt}} (chosen)"
   },
   {
    "pod": "along the grid · straight"
   },
   {
    "pod": "p = 3 (Minkowski)"
   },
   {
    "pod": "largest |coordinate|"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>v = (0, 0)</b> — every norm gives 0: a zero arrow has no length in any sense."
    },
    {
     "tekst": "<b>v lies on an axis</b> — all norms are equal ({{n|3}}): there is only one non-zero coordinate, so there is nothing to “weigh”."
    },
    {
     "tekst": "<b>p = ∞:</b> only the largest difference counts ({{ninf}}) — the smaller coordinate adds nothing. The shape of the “ball” is a square."
    },
    {
     "tekst": "<b>p = 1:</b> the sum of steps along the grid = {{n1}}. Every coordinate counts equally — the shape of the “ball” is a diamond."
    },
    {
     "tekst": "<b>p = {{p_txt}}:</b> length {{n|3}}. The largest coordinate ({{mx}}) already gives {{udz_max|2}} of the result — the larger p, the closer the norm gets to the largest difference alone (L∞ = {{ninf}})."
    }
   ],
   "akapity": [
    "<b>The idea.</b> The Lp norm is a recipe: take |x| and |y|, raise them to the power p, add them up and take the p-th root. For v = ({{x}}, {{y}}) and p = {{p_txt}} you get {{n|3}}. The power p decides how much a large difference “drowns out” small ones: with p = 1 every square counts the same, with p = 3 a large coordinate weighs much more, with p = ∞ only that one counts.",
    "<b>The order.</b> For every vector: L∞ ≤ L3 ≤ L2 ≤ L1 (here: {{ninf|2}} ≤ {{n3|2}} ≤ {{n2|2}} ≤ {{n1|2}}). The gap between L1 and L∞ is largest when both coordinates are similar — for a “diagonal” vector.",
    "<b>The Minkowski distance</b> is the same norm computed for the difference between two points: d(a, b) = ‖a − b‖p. This is the <code>p</code> parameter in <code>KNeighborsClassifier(p=…)</code>: p = 1 Manhattan, p = 2 Euclidean (the default), p = 3 — “L3”. A larger p makes a neighbor that differs a lot in ONE feature seem farther away than a neighbor that differs a little in all of them.",
    "<b>The shape of the “ball”.</b> The gold shape shows all points equally far from (0, 0): a diamond (p = 1), a circle (p = 2), a rounded square (p = 3, 4) and a square (p = ∞). kNN looks for neighbors in exactly such a shape around a new point."
   ]
  },
  "biblioteka": {
   "tytul": "The same in NumPy / SciPy",
   "intro": "In NumPy the Lp norm is computed by <code>np.linalg.norm(v, ord=p)</code>, and the Minkowski distance by <code>scipy.spatial.distance.minkowski</code>:",
   "kod": "import numpy as np\nfrom scipy.spatial.distance import minkowski\n\nv = np.array([{{x}}, {{y}}])  #@x y\nprint(f\"L{{p_txt|txt}}: {np.linalg.norm(v, ord={{p_py}}):.3f}\")  #@n\n#> L{{p_txt|txt}}: {{n|3|py}}\nprint(f\"Minkowski from (0, 0): {minkowski(v, [0, 0], p={{p_py}}):.3f}\")  #@n\n#> Minkowski from (0, 0): {{n|3|py}}\nfor p in [1, 2, 3, np.inf]:\n    print(p, f\"{np.linalg.norm(v, ord=p):.3f}\")  #@n1 ninf\n#> 1 {{n1|3|py}}\n#> 2 {{n2|3|py}}\n#> 3 {{n3|3|py}}\n#> inf {{ninf|3|py}}",
   "opis": "In kNN: <code>KNeighborsClassifier(n_neighbors=5, p=3)</code> (default p=2, <code>metric=\"minkowski\"</code>). Distances between many points at once: <code>scipy.spatial.distance.cdist(A, B, metric=\"minkowski\", p=3)</code>. Lasso and Ridge compute the norm of the weights as L1 and L2."
  },
  "wzor": {
   "legenda": [
    [
     null,
     null,
     "horizontal coordinate (blue dashed)"
    ],
    [
     null,
     null,
     "vertical coordinate (green dashed)"
    ],
    [
     null,
     null,
     "Lp norm — the gold shape"
    ],
    [
     null,
     null,
     "L1 — diamond"
    ],
    [
     null,
     null,
     "L∞ — square"
    ]
   ],
   "python": "v = [{{x}}, {{y}}]  #@x y\np = {{p_pyc}}\nif p == float(\"inf\"):\n    norm = max(abs(a) for a in v)          # L∞: the largest difference  #@ninf\nelse:\n    norm = sum(abs(a) ** p for a in v) ** (1 / p)  #@n\nprint(f\"{norm:.3f}\")\n#> {{n|3|py}}"
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>p = 2</b> (the default): the ordinary distance — a good start for kNN and k-means after <code>StandardScaler</code>."
    },
    {
     "html": "<b>p = 1</b>: more robust to a single extreme feature (differences are added, not squared); often better with many features."
    },
    {
     "html": "<b>p = 3 and higher</b>: the distance is decided mainly by the feature in which the points differ the most; p = ∞ — by that feature alone."
    }
   ],
   "praktyka": "<b>In ML practice:</b> the <code>p</code> parameter in kNN is chosen with cross-validation, just like <code>n_neighbors</code> (e.g. <code>GridSearchCV</code> with <code>{\"n_neighbors\": [3, 5, 11], \"p\": [1, 2, 3]}</code>). Scale the features before any distance computation — otherwise every norm “listens” mainly to the feature with the largest numbers."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Set v so that L1 is exactly 2 times larger than L∞ (both coordinates non-zero).",
    "ok": "That happens when |x| = |y| — then L1 = 2·L∞.",
    "podpowiedz": "Try a “diagonal” vector: (3, 3) or (−2, 2)."
   },
   {
    "tresc": "<b>B.</b> With p = 3, set v so that all norms are equal.",
    "ok": "On an axis there is only one coordinate — every norm gives the same number.",
    "podpowiedz": "One coordinate = 0."
   },
   {
    "tresc": "<b>C.</b> What is L∞ for the vector (−5, 2)?",
    "wyjasnienie": "L∞ = the largest absolute value of a coordinate: max(5, 2) = 5.",
    "podpowiedz": "Take the absolute values and pick the largest."
   }
  ]
 },
 "mat-skalarny": {
  "zajawka": "two arrows: a · b = “how much of b goes in the direction of a” × the length of a; cosine similarity",
  "lead": "The dot product answers the question: <i>how much do two arrows point the same way?</i> Multiply the pairs of coordinates and add them up. A large positive result = matching directions, zero = perpendicular (“nothing in common”), negative = opposite. In ML it is the heart of every prediction: the output of a linear model is the dot product of the features and the weights.",
  "przewidz": {
   "pytanie": "a = (4, 1), b = (−1, 4). What is a · b?",
   "wyjasnienie": "4·(−1) + 1·4 = −4 + 4 = <b>{{dot}}</b>. The arrows are perpendicular (angle {{kat|0}}°): b has no “part” in the direction of a."
  },
  "obraz_tytul": "drag the ends of vectors a and b",
  "obraz_opis": "Two vectors a and b with the angle marked and the projection of vector b onto the direction of a",
  "podpis": "<b class=\"k-niebieski\">a</b> and <b class=\"k-pomaranczowy\">b</b> — two vectors. <b class=\"k-zielony\">Thick bar</b> along the direction of a = the projection of b onto a (the “shadow” of b when light falls perpendicular to a); red when the shadow points the opposite way. a · b = length of the shadow × length of a.",
  "liczby": [
   null,
   {
    "et": "cos of the angle",
    "pod": "angle {{kat|1}}°"
   },
   {
    "et": "projection of b onto a",
    "pod": "length of the “shadow”"
   },
   {
    "et": "lengths |a|, |b|"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>a · b = 0 — the vectors are perpendicular.</b> Zero “shared direction”; in ML: features that tell nothing about each other (no correlation after centering)."
    },
    {
     "tekst": "<b>Almost the same direction</b> (cos = {{cos|3}}, angle {{kat|0}}°). If these were descriptions of two texts or two customers — very similar."
    },
    {
     "tekst": "<b>Almost opposite directions</b> (cos = {{cos|3}}): b “pulls” the other way than a."
    }
   ],
   "akapity": [
    "<b>The idea.</b> Multiply “right” by “right” ({{ax}}·{{bx}} = {{p1}}) and “up” by “up” ({{ay}}·{{by}} = {{p2}}), add them: a · b = {{dot}}. This single number tells you about both the lengths and the angle.",
    "<b>Projection (the “shadow”).</b> Divide a · b by the length of a and you get how much of b goes in the direction of a: {{dot}} ÷ {{na|2}} = {{rzut|2}}. A negative shadow = b goes the opposite way.",
    "<b>Cosine</b> = a · b ÷ (|a|·|b|) = {{cos|3}} — the same as the dot product, but without the effect of the lengths: direction only. 1 = the same direction, 0 = perpendicular, −1 = opposite. This is how texts and recommendations are compared (cosine similarity).",
    "<b>In a linear model</b> the prediction is x · w + b: each feature times its weight, all added up. A feature “in line” with its weight raises the result, an opposite one lowers it."
   ]
  },
  "biblioteka": {
   "tytul": "The same in NumPy",
   "intro": "In NumPy the dot product is the <code>@</code> operator (or <code>np.dot</code>):",
   "kod": "import numpy as np\n\na = np.array([{{ax}}, {{ay}}])  #@a\nb = np.array([{{bx}}, {{by}}])  #@b\nprint(\"a @ b =\", a @ b)  #@dot\n#> a @ b = {{dot}}\ncos = (a @ b) / (np.linalg.norm(a) * np.linalg.norm(b))  #@kat\nprint(f\"cos = {cos:.3f}, angle = {np.degrees(np.arccos(np.clip(cos, -1, 1))):.1f}°\")\n#> cos = {{cos|3}}, angle = {{kat|1}}°\nprint(f\"projection of b onto a = {(a @ b) / np.linalg.norm(a):.3f}\")  #@rzut\n#> projection of b onto a = {{rzut|3}}",
   "opis": "<code>np.clip(cos, -1, 1)</code> protects against rounding to 1.0000000000000002 (arccos would then give nan). A ready-made cosine for many rows: <code>sklearn.metrics.pairwise.cosine_similarity</code>. The prediction of a linear model is exactly <code>X @ model.coef_ + model.intercept_</code>."
  },
  "wzor": {
   "tex": [
    "\\cz{dot}{a\\cdot b} = \\cz{a}{a_1}\\cz{b}{b_1} + \\cz{a}{a_2}\\cz{b}{b_2} = \\lVert a\\rVert\\,\\lVert b\\rVert \\cos\\cz{kat}{\\theta} \\qquad \\cz{rzut}{\\text{proj}_a b} = \\frac{a\\cdot b}{\\lVert a\\rVert}"
   ],
   "legenda": [
    [
     null,
     null,
     "first vector (blue)"
    ],
    [
     null,
     null,
     "second vector (orange)"
    ],
    [
     null,
     null,
     "dot product: pairs multiplied, then summed"
    ],
    [
     null,
     null,
     "angle between the vectors (gold arc)"
    ],
    [
     null,
     "\\text{proj}",
     "length of the shadow of b along the direction of a (thick bar)"
    ]
   ],
   "python": "import math\n\na = [{{ax}}, {{ay}}]  #@a\nb = [{{bx}}, {{by}}]  #@b\ndot = sum(x * y for x, y in zip(a, b))       # pairs multiplied, then summed  #@dot\nlen_a = math.sqrt(sum(x * x for x in a))\nlen_b = math.sqrt(sum(y * y for y in b))\ncos = dot / (len_a * len_b)  #@kat\nprint(dot, f\"{cos:.3f} {dot / len_a:.3f}\")  #@rzut\n#> {{dot}} {{cos|3}} {{rzut|3}}"
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>cos close to 1</b>: similar directions — similar texts, similar customers, features carrying the same information."
    },
    {
     "html": "<b>cos close to 0</b>: “independent” directions — the vectors tell almost nothing about each other."
    },
    {
     "html": "<b>cos close to −1</b>: opposite directions — e.g. a negative weight on a feature that lowers the result."
    }
   ],
   "praktyka": "<b>In ML practice:</b> every prediction of a linear model and every neuron is a dot product <code>x @ w + b</code>; the whole table at once is <code>X @ w</code>. Cosine similarity compares texts (TF-IDF, embeddings) and products in recommendations. Pearson correlation is the cosine of the angle between <i>centered</i> columns. <i>Next:</i> a matrix times a vector — many dot products at once."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> With a = (4, 1), set b so that a · b = 0 (b cannot be zero).",
    "ok": "Perpendicular! E.g. b = (−1, 4) or (1, −4).",
    "podpowiedz": "Swap the coordinates of a and change one sign."
   },
   {
    "tresc": "<b>B.</b> Set the vectors almost opposite: cos &lt; −0.9.",
    "ok": "The angle is over 154°.",
    "podpowiedz": "Pull b to the other side of the center, opposite a."
   },
   {
    "tresc": "<b>C.</b> Work it out in your head: (1, 2) · (3, −1).",
    "podpowiedz": "First times first plus second times second."
   }
  ]
 },
 "mat-macierz": {
  "zajawka": "a 2×2 matrix transforms the whole grid: columns = where the basis vectors land, determinant = change of area",
  "lead": "A matrix is a recipe for transforming the whole plane: rotate, stretch, shear, reflect. It is enough to know where the two basis arrows e₁ = (1, 0) and e₂ = (0, 1) land — these are the columns of the matrix. Every other point “follows” them. In ML this is how every network layer and every X @ w works.",
  "przewidz": {
   "pytanie": "The matrix [[1, 2], [0.5, 1]] has the determinant 1·1 − 2·0.5. What will it do to the unit square?",
   "opcje": [
    "flatten it into a segment (area 0)",
    "rotate it",
    "make it 2 times bigger"
   ],
   "wyjasnienie": "Determinant = {{det|2}}: both columns (1; 0.5) and (2; 1) lie on one line, so the whole plane “flattens” into a line. Such a matrix cannot be inverted — information is lost."
  },
  "obraz_tytul": "sliders for the matrix entries, ready-made transformations, drag the vector x",
  "obraz_opis": "The grid of the plane after a 2 by 2 matrix transformation, the image of the unit square, the matrix columns, and the vector x and A times x",
  "podpis": "<b class=\"k-niebieski\">Blue</b> and <b class=\"k-pomaranczowy\">orange</b> lines = the grid after the transformation; arrows Ae₁ and Ae₂ = the columns of the matrix. <b class=\"k-zloty-ciemny\">Gold parallelogram</b> = the image of the 1×1 square — its area is |determinant| (red = reflection). Grey dashed = x, black = A·x.",
  "kontrolki": [
   {
    "etykieta": "a (top left)"
   },
   {
    "etykieta": "b (top right)"
   },
   {
    "etykieta": "c (bottom left)"
   },
   {
    "etykieta": "d (bottom right)"
   },
   {
    "etykieta": "identity"
   },
   {
    "etykieta": "rotate 90°"
   },
   {
    "etykieta": "stretch"
   },
   {
    "etykieta": "shear"
   },
   {
    "etykieta": "reflect"
   },
   {
    "etykieta": "flatten (det 0)"
   }
  ],
  "liczby": [
   {
    "pod": "columns: {{k1}} and {{k2}}"
   },
   {
    "pod": "drag the grey arrow"
   },
   null,
   {
    "et": "determinant det A"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>det = 0: the plane is flattened.</b> Different points land in the same place, so the transformation cannot be undone (no inverse matrix). In data: two columns say the same thing (perfect collinearity)."
    },
    {
     "tekst": "<b>det = {{det|2}} &lt; 0: mirror reflection</b> — the order e₁ → e₂ changes from “counterclockwise” to “clockwise”. Area ×{{det_abs|2}}."
    },
    {
     "tekst": "<b>det = {{det|2}}:</b> every piece of the plane changes its area {{det|2}} times, without reflection."
    }
   ],
   "akapity": [
    "<b>The idea.</b> A · x = {{x1}} × (first column) + {{x2}} × (second column) = {{x1}}·{{k1}} + {{x2}}·{{k2}} = ({{y1}}, {{y2}}). In other words: go {{x1}} times along the “new e₁” and {{x2}} times along the “new e₂”.",
    "<b>The same by rows:</b> each coordinate of the result is the dot product of a matrix row and x: {{a}}·{{x1}} + {{b}}·{{x2}} = {{y1}} and {{c}}·{{x1}} + {{d}}·{{x2}} = {{y2}}. This is how a computer calculates it.",
    "<b>The determinant</b> ad − bc = {{a}}·{{d}} − {{b}}·{{c}} = {{det|2}} tells you how many times the area changes (gold parallelogram vs the 1×1 square). Zero = flattening, minus = reflection.",
    "<b>Try the buttons:</b> rotate 90° ([[0, −1], [1, 0]]) rotates without changing the area (det 1), “stretch” changes the area by 2 · 0.5 = 1, “shear” pushes the top sideways, and “flatten” gives det 0."
   ]
  },
  "biblioteka": {
   "tytul": "The same in NumPy",
   "intro": "In NumPy a matrix is a 2D array, and multiplying by a vector is the <code>@</code> operator:",
   "kod": "import numpy as np\n\nA = np.array([[{{a}}, {{b}}], [{{c}}, {{d}}]])  #@k1 k2\nx = np.array([{{x1}}, {{x2}}])  #@x\ny = A @ x + 0.0              # + 0.0 only so that it does not print \"-0.0\"\nprint(\"A @ x =\", y.tolist())  #@y\n#> A @ x = {{y_txt}}\ndet = round(float(np.linalg.det(A)), 6) + 0.0  #@det\nprint(f\"determinant = {det:.2f}\")\n#> determinant = {{det|2}}\nprint(\"columns:\", A[:, 0].tolist(), A[:, 1].tolist())  #@k1 k2\n#> columns: {{k1}} {{k2}}",
   "opis": "<code>np.linalg.det</code> computes the determinant approximately, so instead of 0 it can give −1e-16 — hence <code>round</code>. The whole data table at once: <code>X @ W</code> (every row of X times the matrix). The inverse: <code>np.linalg.inv(A)</code> — for det = 0 it raises <code>LinAlgError: Singular matrix</code>."
  },
  "wzor": {
   "legenda": [
    [
     null,
     null,
     "first column = where e₁ lands (blue arrow)"
    ],
    [
     null,
     null,
     "second column = where e₂ lands (orange)"
    ],
    [
     null,
     null,
     "input vector (grey)"
    ],
    [
     null,
     null,
     "result (black)"
    ],
    [
     null,
     null,
     "change of area (gold parallelogram)"
    ]
   ],
   "python": "A = [[{{a}}, {{b}}], [{{c}}, {{d}}]]  #@k1 k2\nx = [{{x1}}, {{x2}}]  #@x\ny = [A[0][0] * x[0] + A[0][1] * x[1],     # row 1 · x  #@y\n     A[1][0] * x[0] + A[1][1] * x[1]]     # row 2 · x  #@y\ndet = A[0][0] * A[1][1] - A[0][1] * A[1][0]  #@det\nprint(f\"{y[0]:.2f} {y[1]:.2f} {det:.2f}\")\n#> {{y1|2}} {{y2|2}} {{det|2}}"
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>det = 0</b>: the matrix is not invertible. In regression: linearly dependent columns of X → <code>XᵀX</code> has no inverse, the coefficients are undetermined (hence Ridge, which “fixes” det)."
    },
    {
     "html": "<b>Small |det|</b>: almost flattened — the inverse exists but is unstable (small changes in the data → large changes in the result)."
    },
    {
     "html": "<b>|det| clearly different from 0</b>: the transformation is invertible and stable."
    }
   ],
   "praktyka": "<b>In ML practice:</b> the prediction for the whole table is <code>X @ w + b</code> (rows = observations); a neural network layer is <code>X @ W + b</code>, followed by an activation function. PCA looks for the directions that the covariance matrix only stretches (eigenvalues). A determinant close to zero in <code>XᵀX</code> = collinear features (VIF). <i>Next:</i> matrix multiplication and matching shapes."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Set a matrix (not all zeros) that flattens the plane: det = 0.",
    "ok": "The columns lie on one line.",
    "podpowiedz": "Second column = the first one times a number, e.g. a = 1, c = 1, b = 2, d = 2."
   },
   {
    "tresc": "<b>B.</b> Using only the sliders, set a 90° counterclockwise rotation (e₁ → (0, 1), e₂ → (−1, 0)).",
    "stan": "columns {{k1}} {{k2}}",
    "ok": "A rotation: det = 1, the area does not change.",
    "podpowiedz": "First column (a, c) = (0, 1), second (b, d) = (−1, 0)."
   },
   {
    "tresc": "<b>C.</b> What is the determinant of the matrix [[2, 1], [1, 3]]?",
    "wyjasnienie": "ad − bc = 2·3 − 1·1 = 5: the 1×1 square becomes a parallelogram with an area of 5.",
    "podpowiedz": "The diagonal minus the other diagonal."
   }
  ]
 },
 "mat-mnozenie": {
  "zajawka": "(m, k) @ (k, n) → (m, n): the inner dimensions must be equal; each cell = row · column",
  "lead": "Matrix multiplication is many dot products at once: each cell of the result = a row of the left matrix · a column of the right one. For this to make sense, a row of the left matrix must have as many numbers as a column of the right one. Hence the golden rule of shapes: <b>(m, k) @ (k, n) → (m, n)</b> — the middle numbers must be equal and they “disappear”.",
  "przewidz": {
   "pytanie": "A has the shape (2, 3), B has (2, 2). Will A @ B work?",
   "opcje": [
    "yes, the result is (2, 2)",
    "no — a shape error",
    "yes, the result is (3, 2)"
   ],
   "wyjasnienie": "A has 3 columns, and B only 2 rows — a row of A (3 numbers) has nothing to pair with. NumPy will raise ValueError: “…size 2 is different from 3”."
  },
  "obraz_tytul": "change the shapes; click a cell of the result",
  "obraz_opis": "Matrix A on the left, B on top and the result C where they cross; the highlighted row of A and column of B give the selected cell",
  "podpis": "<b class=\"k-niebieski\">A</b> on the left, <b class=\"k-pomaranczowy\">B</b> on top, <b class=\"k-zloty-ciemny\">C</b> where they cross (like a multiplication table). The selected cell of C = the highlighted <b>row of A</b> · the highlighted <b>column of B</b>. Click another cell.",
  "kontrolki": [
   {
    "etykieta": "A: rows m"
   },
   {
    "etykieta": "A: columns k"
   },
   {
    "etykieta": "B: rows"
   },
   {
    "etykieta": "B: columns n"
   }
  ],
  "liczby": [
   {
    "et": "shapes",
    "pod": "inner: {{k}} and {{k2}}"
   },
   {
    "et": "result C"
   },
   null,
   {
    "et": "multiplications in total"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>Does not fit: {{ka}} @ {{kb}}.</b> A has {{k}} column(s), and B has {{k2}} row(s) — a row of A and a column of B have different lengths, so they cannot be multiplied in pairs. Fix one shape or transpose (.T)."
    },
    {
     "tekst": "<b>A @ B works ({{kc}}), but B @ A does not</b> — the order matters! B has {{n}} column(s), and A has {{m}} row(s)."
    },
    {
     "tekst": "<b>Fits: {{ka}} @ {{kb}} → {{kc}}.</b> Here B @ A would also work (a result of a different shape and with different numbers)."
    }
   ],
   "akapity": [
    "<b>The idea.</b> {{sens_txt}}",
    "<b>The shape rule.</b> (m, k) @ (k, n) → (m, n). The middle (k) must match, because that is how many pairs there are to multiply; the edges remain: as many rows as A had, and as many columns as B had.",
    "<b>In ML:</b> X has the shape (rows, features), the weights w — (features,). X @ w gives one prediction per row: (rows,). When there are too few or too many features, you get exactly this shape error — then first <code>print(X.shape, w.shape)</code>."
   ]
  },
  "biblioteka": {
   "tytul": "The same in NumPy",
   "intro": "You set the shapes with <code>reshape</code> and multiply with <code>@</code>; with wrong shapes NumPy raises ValueError:",
   "kod": "import numpy as np\n\nA = np.arange(1, {{mk1}}).reshape({{m}}, {{k}})  #@A\nB = np.arange(1, {{kn1}}).reshape({{k2}}, {{n}})  #@B\nprint(A.shape, \"@\", B.shape)  #@kk\n#> {{ka}} @ {{kb}}\ntry:\n    C = A @ B  #@C\n    print(\"result:\", C.shape)\n    print(f\"C[{{i}}, {{j}}] =\", C[{{i}}, {{j}}])  #@cij\nexcept ValueError as e:\n    print(\"error:\", e)\n#> {{wynik_txt}}",
   "opis": "The transpose <code>B.T</code> swaps rows and columns — a common rescue when the shapes are wrong. <code>A * B</code> (the asterisk) is something else: element-wise multiplication, which needs identical (or broadcastable) shapes."
  },
  "wzor": {
   "legenda": [
    [
     null,
     null,
     "left matrix (blue), m rows"
    ],
    [
     null,
     null,
     "right matrix (orange), n columns"
    ],
    [
     null,
     null,
     "inner dimension — must be equal in both"
    ],
    [
     null,
     null,
     "result (gold), shape (m, n)"
    ],
    [
     null,
     null,
     "one cell = row · column"
    ]
   ],
   "python": "A = {{A_txt}}  #@A\nB = {{B_txt}}  #@B\nif len(A[0]) != len(B):  #@kk\n    print(\"shapes do not match:\", len(A[0]), \"≠\", len(B))\nelse:\n    C = [[sum(A[r][t] * B[t][c] for t in range(len(B))) for c in range(len(B[0]))] for r in range(len(A))]  #@C\n    print(C[{{i}}][{{j}}])  #@cij\n#> {{wynik_py}}"
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>ValueError (matmul … mismatch)</b>: check the <code>.shape</code> of both sides; usually a <code>.T</code> or <code>reshape(-1, 1)</code> is missing."
    },
    {
     "html": "<b>Fits</b>: the result has the rows of the left and the columns of the right. The order of the factors matters (A @ B ≠ B @ A)."
    }
   ],
   "praktyka": "<b>In ML practice:</b> <code>X @ w</code> (n, p) @ (p,) → (n,) are the predictions of linear regression; <code>X @ W</code> (n, p) @ (p, h) → (n, h) is a network layer with h neurons; <code>X.T @ X</code> (p, n) @ (n, p) → (p, p) is the matrix from which OLS and the covariance are computed. The most common beginner mistake: one column as (n,) instead of (n, 1) — <code>reshape(-1, 1)</code>. <i>Next:</i> the inverse and systems of equations (OLS by formula), eigenvalues → PCA."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Set the shapes so that the result has the shape (3, 1) — “one prediction for each of the 3 rows”.",
    "ok": "This is what X @ w looks like with the weights as a column.",
    "podpowiedz": "m = 3, n = 1, and k and the rows of B — equal."
   },
   {
    "tresc": "<b>B.</b> Set it up so that A @ B works, but B @ A does NOT.",
    "ok": "The order matters.",
    "podpowiedz": "B @ A needs B to have as many columns as A has rows."
   },
   {
    "tresc": "<b>C.</b> (2, 3) @ (3, 5) — how many numbers does the result have?",
    "wyjasnienie": "The result is (2, 5): 2 · 5 = 10 cells; each is a sum of 3 products.",
    "podpowiedz": "The outer dimensions remain."
   }
  ]
 },
 "mat-funkcje": {
  "zajawka": "five shapes that keep coming back in ML: a line, the error parabola, exponential growth, a logarithm and the sigmoid",
  "lead": "Almost every ML model is made of a few simple functions. A line — linear regression. A parabola — the shape of the error (MSE). Exponential — “compound interest” growth and softmax. Logarithm — “squeezing” large numbers and log-loss. Sigmoid — turning any number into a probability in logistic regression. Two knobs, a and b, change each of them.",
  "przewidz": {
   "pytanie": "Sigmoid: what happens when you increase a (steepness) from 1 to 3?",
   "opcje": [
    "the curve gets steeper — almost a step",
    "it moves to the right",
    "it goes above 1"
   ],
   "wyjasnienie": "With a = 3 the curve goes from ~0 to ~1 over a short stretch: f(1) = {{y0|3}}. It never leaves (0, 1) — that is why it works as a probability. b is what moves it."
  },
  "obraz_tytul": "choose a function, turn a and b, move the point x",
  "obraz_opis": "Plot of the chosen function with the table points and the value at point x marked",
  "podpis": "<b>Black curve</b> = the function. <b class=\"k-niebieski\">Blue dots</b> = the table of values (the same as in NumPy). <b class=\"k-zloty-ciemny\">Gold point</b> = the value at the chosen x. For the sigmoid, the green lines 0 and 1 are the limits the curve never crosses.",
  "kontrolki": [
   {
    "etykieta": "function:",
    "opcje": [
     [
      "linear"
     ],
     [
      "quadratic"
     ],
     [
      "exponential"
     ],
     [
      "logarithm"
     ]
    ]
   },
   {
    "etykieta": "a (slope / steepness / rate)"
   },
   {
    "etykieta": "b (shift)"
   },
   {
    "etykieta": "point x"
   }
  ],
  "liczby": [
   {
    "et": "function"
   },
   null,
   {
    "et": "table: x"
   },
   {
    "et": "table: y (≈ 3 decimals)"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>A line: y = a·x + b.</b> a = {{a}} is the slope (how much y grows when x grows by 1), b = {{b}} is the value at x = 0. <b>In ML:</b> linear regression — “price = a · floor area + b”; with many features x · w + b."
    },
    {
     "tekst": "<b>A parabola: y = a·(x − b)².</b> A valley (a &gt; 0) or a hill (a &lt; 0) at x = b. <b>In ML:</b> this is what the MSE error looks like as a function of one weight — gradient descent slides down to the bottom of such a bowl. The square penalizes big mistakes much more than small ones."
    },
    {
     "tekst": "<b>Exponential: y = e^(a·x) + b.</b> With a &gt; 0 every step to the right MULTIPLIES the value (compound interest), with a &lt; 0 it fades out quickly. <b>In ML:</b> softmax (e^score), the function inside the sigmoid, user growth."
    },
    {
     "tekst": "<b>Logarithm: y = a·ln(x) + b.</b> Works only for x &gt; 0; every doubling of x adds the same amount (a · 0.69). <b>In ML:</b> <code>np.log1p</code> on skewed amounts (prices, sales), log-loss in classification (−ln p penalizes confident mistakes), logarithmic scales on plots."
    },
    {
     "tekst": "<b>Sigmoid: y = 1 / (1 + e^(−a·(x − b))).</b> It turns any number into a value between 0 and 1; at x = b it gives exactly 0.5. <b>In ML:</b> logistic regression (score → probability of class 1) and the 0.5 threshold; a = steepness (confidence), b = where it “switches”."
    }
   ],
   "akapity": [
    "<b>How to read it.</b> A function is a little machine: you put x in, y comes out. Right now f({{x0}}) = {{y0|3}}. The knob a changes how “sharp” the shape is, b shifts it horizontally or vertically.",
    "<b>The table.</b> For x = {{xs_txt}} you get y ≈ {{ys_txt}}. NumPy computes the whole table at once (vectorized), as in the next step.",
    "<b>Takeaway.</b> Learn to recognize the shapes: a line (constant growth), a parabola (a valley), exponential (multiplying), logarithm (slowing down), sigmoid (a step with a soft transition). Each of them has its place in models."
   ]
  },
  "biblioteka": {
   "tytul": "The same in NumPy",
   "intro": "NumPy computes the function for the whole array x at once — no loop:",
   "opis": "Ready-made functions: <code>np.exp</code>, <code>np.log</code>, <code>np.log1p</code> (= ln(1 + x), safe for 0), the sigmoid in scipy: <code>scipy.special.expit(x)</code>. Logistic regression in sklearn returns the sigmoid of the score: <code>model.predict_proba(X)[:, 1]</code>."
  },
  "wzor": {
   "legenda": [
    [
     null,
     null,
     "first knob: slope / steepness / rate"
    ],
    [
     null,
     null,
     "second knob: shift"
    ],
    [
     null,
     null,
     "black curve"
    ],
    [
     null,
     null,
     "gold point"
    ],
    [
     null,
     null,
     "table points (blue)"
    ]
   ]
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>Linear</b> → <code>LinearRegression</code>, a trend over time, converting units."
    },
    {
     "html": "<b>Quadratic</b> → MSE, variance (the mean squared deviation), <code>PolynomialFeatures</code>."
    },
    {
     "html": "<b>Exponential</b> → softmax in networks, compound interest, the exponential distribution of waiting times."
    },
    {
     "html": "<b>Logarithm</b> → <code>np.log1p</code> of a skewed target, log-loss, a log scale on plots."
    },
    {
     "html": "<b>Sigmoid</b> → logistic regression, the output of a network in binary classification, the decision threshold."
    }
   ],
   "praktyka": "<b>In DA/ML practice:</b> a skewed column (prices, incomes) is log-transformed before the model: <code>y_log = np.log1p(y)</code>, and the prediction is reversed with <code>np.expm1</code>. The logistic model is a sigmoid of a line: p = sigmoid(x · w + b). The MSE loss function is a sum of parabolas. <i>Next:</i> the derivative — in which direction and how fast a function changes."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> Sigmoid: set it up so that f(0) = 0.5 and f(1) is greater than 0.9.",
    "ok": "Centered at 0, and the curve is steep.",
    "podpowiedz": "b = 0 (the center), point x = 1, and increase the steepness a."
   },
   {
    "tresc": "<b>B.</b> Linear: set a line that passes through the points (0, 1) and (2, 0).",
    "ok": "Slope −0.5: two steps right = one step down.",
    "podpowiedz": "b = the value at x = 0; a = change in y ÷ change in x."
   },
   {
    "tresc": "<b>C.</b> What is sigmoid(0), i.e. 1 / (1 + e⁰)?",
    "wyjasnienie": "e⁰ = 1, so 1 / (1 + 1) = 0.5 — the middle, “fifty-fifty”.",
    "podpowiedz": "Any number to the power of 0 is 1."
   }
  ]
 },
 "mat-pochodna": {
  "zajawka": "tangent = the slope at a point; a secant with a small h → the derivative; the sign tells you which way is “down”",
  "lead": "The derivative tells you how steeply the graph goes at a given place: how much f changes when x moves a tiny bit. Put a ruler against the curve so that it only touches it — that is the tangent; its slope is the derivative. In ML the function is the model's error, x is a weight, and the derivative tells you which way to move the weight so that the error goes down.",
  "przewidz": {
   "pytanie": "Error f(x) = (x − 3)² + 1, weight x = 5. The derivative is 2·(5 − 3) = 4 (positive). Which way should you move x so that the error goes down?",
   "opcje": [
    "to the left (decrease x)",
    "to the right (increase x)",
    "it does not matter"
   ],
   "wyjasnienie": "A positive derivative = the function rises to the right, so down is to the left. A gradient descent step: x − 0.1 · {{d}} = <b>{{nowe|2}}</b>, the error drops from {{f0|2}} to {{f_nowe|2}}."
  },
  "obraz_tytul": "drag the point along the curve, decrease h",
  "obraz_opis": "Plot of a function with the tangent at the chosen point, the secant for step h and one gradient descent step",
  "podpis": "<b class=\"k-czerwony\">Red line</b> = the tangent, slope = the derivative. <b class=\"k-pomaranczowy\">Orange dashed</b> = the secant through the point and a second point h away — the smaller h, the closer it is to the tangent. <b class=\"k-zielony\">Green segment</b> at the bottom = one gradient descent step (x − 0.1·f′(x)).",
  "kontrolki": [
   {
    "etykieta": "function:",
    "opcje": [
     [
      "(x − 3)² + 1 — the error bowl"
     ],
     [
      "x³/3 − 2x + 3 — with a hill and a valley"
     ]
    ]
   },
   {
    "etykieta": "point x"
   },
   {
    "etykieta": "secant step h"
   }
  ],
  "liczby": [
   null,
   {
    "et": "derivative f′(x)",
    "pod": "slope of the tangent"
   },
   {
    "et": "secant (h = {{h}})",
    "pod": "differs by {{blad|4}}"
   },
   {
    "et": "step down (lr = 0.1)"
   }
  ],
  "slowa": {
   "ocena": [
    {
     "tekst": "<b>Derivative = 0 — flat.</b> The tangent is horizontal: this is the bottom of a valley (or the top of a hill). Gradient descent stops here."
    },
    {
     "tekst": "<b>f′ = {{d|2}} &gt; 0:</b> {{kier}}. Step −0.1·f′ = {{krok|2}}."
    },
    {
     "tekst": "<b>f′ = {{d|2}} &lt; 0:</b> {{kier}}. Step −0.1·f′ = +{{krok|2}}."
    }
   ],
   "akapity": [
    "<b>The idea.</b> A secant connects two points: (x, f(x)) and (x + h, f(x + h)). Its slope is “change in f ÷ change in x” = ({{f1|3}} − {{f0|3}}) ÷ {{h}} = {{siecz|4}}. As h shrinks to zero, the secant turns into the tangent, and this slope approaches the derivative {{d|4}}.",
    "<b>The sign tells the direction, the value tells the steepness.</b> A positive derivative = uphill to the right, negative = downhill to the right, zero = flat. A large |f′| = steep (a big step), a small one = gentle (a small step).",
    "<b>Gradient descent</b> does exactly this: x_new = x − lr · f′(x). Here: {{x0}} − 0.1 · {{d|3}} = {{nowe|3}}, and the error drops by {{spadek|3}}. The gradient is the same derivative, just for many weights at once (a vector of derivatives)."
   ]
  },
  "biblioteka": {
   "tytul": "The same in NumPy",
   "intro": "The derivative can be approximated by a secant for smaller and smaller h — NumPy computes several h at once:",
   "kod": "import numpy as np\n\ndef f(x):\n    return {{f_np}}  #@f\nx0 = {{x0}}  #@x0\nh = np.array([1, 0.1, 0.01, 0.001])  #@h\nprint(((f(x0 + h) - f(x0)) / h).round(4).tolist())   # secants → closer and closer to the derivative  #@siecz\n#> {{sieczne}}\nprint(\"derivative from the formula:\", {{df_np}})  #@df\n#> derivative from the formula: {{d_txt}}",
   "opis": "The formula of a derivative (e.g. (x − 3)² → 2(x − 3)) is derived with rules or computed symbolically (<code>sympy.diff</code>). Machine learning libraries (PyTorch, TensorFlow) compute derivatives automatically (<i>autograd</i>) — for millions of weights at once. The derivative from data (an array): <code>np.gradient(y, x)</code>."
  },
  "wzor": {
   "tex": [
    "\\cz{df}{f'(x)} = \\lim_{\\cz{h}{h}\\to 0} \\cz{siecz}{\\frac{f(x+h) - f(x)}{h}} \\qquad \\cz{krok}{x_{\\text{new}} = x - \\eta\\, f'(x)}"
   ],
   "legenda": [
    [
     null,
     null,
     "slope of the secant (orange dashed)"
    ],
    [
     null,
     null,
     "distance to the second point (slider)"
    ],
    [
     null,
     null,
     "derivative = slope of the tangent (red)"
    ],
    [
     null,
     null,
     "gradient descent step, η = lr = 0.1 (green)"
    ],
    [
     null,
     null,
     "point on the curve (gold)"
    ],
    [
     null,
     null,
     "function (black)"
    ]
   ],
   "python": "def f(x):\n    return {{f_np}}  #@f\nx0, h = {{x0}}, {{h}}  #@x0 h\nsecant = (f(x0 + h) - f(x0)) / h  #@siecz\nderiv = {{df_np}}                 # from the formula  #@df\nx_new = x0 - 0.1 * deriv         # gradient descent step (lr = 0.1)  #@krok\nprint(f\"{secant:.4f} {deriv:.4f} {x_new:.4f} {f(x_new):.4f}\")\n#> {{siecz|4}} {{d|4}} {{nowe|4}} {{f_nowe|4}}"
  },
  "wynika": {
   "strefy": [
    {
     "html": "<b>f′ = 0</b>: a minimum (or a maximum) — here the model stops learning; with the “wave”, be careful: it is also flat at the top of a hill."
    },
    {
     "html": "<b>Small |f′|</b>: a gentle slope — gradient descent steps are small, learning slows down near the bottom."
    },
    {
     "html": "<b>Large |f′|</b>: steep — with too large an lr the step can jump over the valley (see the live formula “Gradient descent”)."
    }
   ],
   "praktyka": "<b>In ML practice:</b> every model trained “in steps” (logistic regression, <code>SGDRegressor</code>, neural networks) computes the derivatives of the error with respect to the weights and moves the weights opposite to the gradient. <code>learning_rate</code> (lr, η) is the step multiplier. Libraries compute exact derivatives themselves (autograd). <i>Next:</i> <button type=\"button\" class=\"lab-otworz-zw\" data-zw=\"metoda-ml-funkcja-bledu-gradient-1\">🔬 Live formula: Gradient descent →</button> — many steps in a row and the effect of lr."
  },
  "zadania": [
   {
    "tresc": "<b>A.</b> The error bowl: drag the point to the very bottom — where the derivative = 0.",
    "ok": "The bottom is at x = 3: the tangent is horizontal.",
    "podpowiedz": "f′ = 2·(x − 3) = 0 when x = …"
   },
   {
    "tresc": "<b>B.</b> The “wave” function: decrease h until the secant differs from the derivative by less than 0.01.",
    "stan": "h = {{h}} · difference {{blad|4}}",
    "ok": "For a small h, secant ≈ tangent.",
    "podpowiedz": "Move the h slider to the right (0.1 → 0.01)."
   },
   {
    "tresc": "<b>C.</b> The derivative of f(x) = x² is 2x. What is the slope at x = 4?",
    "wyjasnienie": "2 · 4 = 8: at x = 4 the parabola grows 8 times faster than x.",
    "podpowiedz": "Plug 4 into 2x."
   }
  ]
 }
};
