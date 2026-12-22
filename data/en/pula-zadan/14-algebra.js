// EN — nakładka puli zadań (AUTOGENEROWANE: _dev/narzedzia/en/partie/pula.py zbuduj z partie/pula-*.txt). Nie edytować ręcznie.
Object.assign(window.EN_PULA = window.EN_PULA || {}, {
 "pz-algebra-01": {
  "title": "Two baskets in one",
  "sytuacja": "<p>On Monday you bought 2 loaves of bread, 0 yogurts and 1 cheese, and on Tuesday 1 bread, 3 yogurts and 2 cheeses. Such a basket is a vector — three numbers in a fixed order (bread, yogurt, cheese).</p><p>How much of each product did you buy over the two days? And what if you bought three times as much on Tuesday?</p>",
  "dane": "vectors <code>a</code> (Monday) and <code>b</code> (Tuesday) in the starter code.",
  "odpowiedz": "the combined basket from two days and the basket \"Tuesday × 3\" + a one-sentence conclusion.",
  "wniosek": "Over two days I bought 3 units of each product; a tripled Tuesday is 3 breads, 9 yogurts and 6 cheeses.",
  "html": "<p>On Monday you bought 2 loaves of bread, 0 yogurts and 1 cheese, and on Tuesday 1 bread, 3 yogurts and 2 cheeses. Such a basket is a vector — three numbers in a fixed order (bread, yogurt, cheese).</p><p>How much of each product did you buy over the two days? And what if you bought three times as much on Tuesday?</p><p><b>Data:</b> vectors <code>a</code> (Monday) and <code>b</code> (Tuesday) in the starter code.</p><p><b>Answer:</b> the combined basket from two days and the basket \"Tuesday × 3\" + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\na = np.array([2, 0, 1])\nb = np.array([1, 3, 2])\n\n# TODO: the combined basket from two days (adding vectors: position by position)\nprint(___)\n\n# TODO: Tuesday's basket times 3\n",
  "solution": "import numpy as np\na = np.array([2, 0, 1])\nb = np.array([1, 3, 2])\n\nprint(a + b)    # [2+1, 0+3, 1+2]\nprint(3 * b)    # each element times 3\n",
  "stopnie": {
   "1": "import numpy as np\na = np.array([2, 0, 1])\nb = np.array([1, 3, 2])\n\n",
   "2": "import numpy as np\na = np.array([2, 0, 1])\nb = np.array([1, 3, 2])\n\n# TODO: the combined basket from two days (adding vectors: position by position)\nprint(___)\n\n# TODO: Tuesday's basket times 3\n",
   "3": "import numpy as np\na = np.array([2, 0, 1])\nb = np.array([1, 3, 2])\n\nprint(a ___ b)\nprint(___ * b)\n",
   "4": "import numpy as np\na = np.array([2, 0, 1])\nb = np.array([1, 3, 2])\n\n# a + b adds the numbers at the same positions: [2+1, 0+3, 1+2]\nprint(a + ___)\n# number × vector multiplies every position\nprint(3 ___ b)\n"
  },
  "wynik": "[3 3 3]\n[3 9 6]\n"
 },
 "pz-algebra-02": {
  "title": "The bill in three versions",
  "sytuacja": "<p>You buy 2 loaves of bread at 4.50 PLN, 1 cheese for 12 PLN and 3 yogurts at 2.50 PLN. The quantities are one vector, the prices another. The bill is \"multiply in pairs and add up\" — in algebra this is called the dot product (this is how a linear model computes its result in ML).</p><p>Compute the bill in three ways. Do they all give the same?</p>",
  "dane": "vectors <code>qty</code> and <code>price</code> in the starter code.",
  "odpowiedz": "three results (2 places): by hand, with a function and with an operator + a one-sentence conclusion.",
  "wniosek": "Each way gives 28.50 PLN — the dot product is exactly \"multiply in pairs and add up\".",
  "html": "<p>You buy 2 loaves of bread at 4.50 PLN, 1 cheese for 12 PLN and 3 yogurts at 2.50 PLN. The quantities are one vector, the prices another. The bill is \"multiply in pairs and add up\" — in algebra this is called the dot product (this is how a linear model computes its result in ML).</p><p>Compute the bill in three ways. Do they all give the same?</p><p><b>Data:</b> vectors <code>qty</code> and <code>price</code> in the starter code.</p><p><b>Answer:</b> three results (2 places): by hand, with a function and with an operator + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nqty = np.array([2, 1, 3])\nprice = np.array([4.5, 12.0, 2.5])\n\n# TODO: by hand — multiply in pairs and add up (2 places)\nprint(f\"{___:.2f}\")\n\n# TODO: the same with the function np.dot and the operator @\n#   formula: a · b = a₁b₁ + a₂b₂ + … + aₙbₙ\n",
  "solution": "import numpy as np\nqty = np.array([2, 1, 3])\nprice = np.array([4.5, 12.0, 2.5])\n\nprint(f\"{(qty * price).sum():.2f}\")\nprint(f\"{np.dot(qty, price):.2f}\")\nprint(f\"{qty @ price:.2f}\")\n",
  "stopnie": {
   "1": "import numpy as np\nqty = np.array([2, 1, 3])\nprice = np.array([4.5, 12.0, 2.5])\n\n",
   "2": "import numpy as np\nqty = np.array([2, 1, 3])\nprice = np.array([4.5, 12.0, 2.5])\n\n# TODO: by hand — multiply in pairs and add up (2 places)\nprint(f\"{___:.2f}\")\n\n# TODO: the same with the function np.dot and the operator @\n#   formula: a · b = a₁b₁ + a₂b₂ + … + aₙbₙ\n",
   "3": "import numpy as np\nqty = np.array([2, 1, 3])\nprice = np.array([4.5, 12.0, 2.5])\n\nprint(f\"{(qty * price).___():.2f}\")\nprint(f\"{np.dot(___, ___):.2f}\")\nprint(f\"{qty ___ price:.2f}\")\n",
   "4": "import numpy as np\nqty = np.array([2, 1, 3])\nprice = np.array([4.5, 12.0, 2.5])\n\n# qty * price = multiplying in pairs → [2·4.5, 1·12, 3·2.5]; then the sum\nprint(f\"{(qty * price).sum():.2f}\")\n# np.dot(a, b) and a @ b do the same in one command\nprint(f\"{np.___(qty, price):.2f}\")\nprint(f\"{qty @ ___:.2f}\")\n"
  },
  "wynik": "28.50\n28.50\n28.50\n"
 },
 "pz-algebra-03": {
  "title": "How far in a straight line?",
  "sytuacja": "<p>You leave home, walk 3 km east, and then 4 km north. Your displacement is the vector (3, 4).</p><p>How far are you from home in a straight line? Compute it \"on foot\" with the Pythagorean theorem and with a ready-made function.</p>",
  "dane": "the vector <code>v</code> in the starter code.",
  "odpowiedz": "the length of the vector computed twice + a one-sentence conclusion.",
  "wniosek": "Both ways give 5.0 — I am 5.0 km from home in a straight line, although I walked seven.",
  "html": "<p>You leave home, walk 3 km east, and then 4 km north. Your displacement is the vector (3, 4).</p><p>How far are you from home in a straight line? Compute it \"on foot\" with the Pythagorean theorem and with a ready-made function.</p><p><b>Data:</b> the vector <code>v</code> in the starter code.</p><p><b>Answer:</b> the length of the vector computed twice + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nv = np.array([3, 4])\n\n# TODO: length by hand: square root of the sum of squares\n#   formula: ‖v‖ = √(v₁² + v₂² + …)\nprint(___)\n\n# TODO: the same with the function np.linalg.norm\n",
  "solution": "import numpy as np\nv = np.array([3, 4])\n\nprint(np.sqrt((v ** 2).sum()))\nprint(np.linalg.norm(v))\n",
  "stopnie": {
   "1": "import numpy as np\nv = np.array([3, 4])\n\n",
   "2": "import numpy as np\nv = np.array([3, 4])\n\n# TODO: length by hand: square root of the sum of squares\n#   formula: ‖v‖ = √(v₁² + v₂² + …)\nprint(___)\n\n# TODO: the same with the function np.linalg.norm\n",
   "3": "import numpy as np\nv = np.array([3, 4])\n\nprint(np.sqrt((v ** ___).sum()))\nprint(np.linalg.___(v))\n",
   "4": "import numpy as np\nv = np.array([3, 4])\n\n# v ** 2 = square of each position → sum → square root\nprint(np.___((v ** 2).sum()))\n# norm = length of the vector (L2 norm)\nprint(np.linalg.norm(___))\n"
  },
  "wynik": "5.0\n5.0\n"
 },
 "pz-algebra-04": {
  "title": "A sales table turned on its side",
  "sytuacja": "<p>You have a sales matrix: 2 shops (rows) × 3 products (columns). A colleague prefers to look at it the other way: products in rows, shops in columns — that is the transpose.</p><p>What shape does the matrix have before and after the swap? How many units of the third product did the second shop sell?</p>",
  "dane": "the 2 × 3 matrix <code>A</code> in the starter code (in Python, numbering starts at 0).",
  "odpowiedz": "the shape of A, the matrix after transposing and its shape, and one element + a one-sentence conclusion.",
  "wniosek": "A 2 × 3 matrix after transposing has the shape 3 × 2 — rows became columns; the second shop sold 1 unit of the third product.",
  "html": "<p>You have a sales matrix: 2 shops (rows) × 3 products (columns). A colleague prefers to look at it the other way: products in rows, shops in columns — that is the transpose.</p><p>What shape does the matrix have before and after the swap? How many units of the third product did the second shop sell?</p><p><b>Data:</b> the 2 × 3 matrix <code>A</code> in the starter code (in Python, numbering starts at 0).</p><p><b>Answer:</b> the shape of A, the matrix after transposing and its shape, and one element + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nA = np.array([[5, 2, 7], [3, 8, 1]])\n\n# TODO: the shape of the matrix\nprint(___)\n\n# TODO: the transpose and its shape\n# TODO: the element from the second row and third column (indexes from 0)\n",
  "solution": "import numpy as np\nA = np.array([[5, 2, 7], [3, 8, 1]])\n\nprint(A.shape)\nprint(A.T)\nprint(A.T.shape)\nprint(A[1, 2])\n",
  "stopnie": {
   "1": "import numpy as np\nA = np.array([[5, 2, 7], [3, 8, 1]])\n\n",
   "2": "import numpy as np\nA = np.array([[5, 2, 7], [3, 8, 1]])\n\n# TODO: the shape of the matrix\nprint(___)\n\n# TODO: the transpose and its shape\n# TODO: the element from the second row and third column (indexes from 0)\n",
   "3": "import numpy as np\nA = np.array([[5, 2, 7], [3, 8, 1]])\n\nprint(A.___)\nprint(A.___)\nprint(A.T.shape)\nprint(A[___, ___])\n",
   "4": "import numpy as np\nA = np.array([[5, 2, 7], [3, 8, 1]])\n\nprint(A.shape)\n# .T = transpose (rows ↔ columns)\nprint(A.___)\nprint(A.T.___)\n# [row, column], counted from 0: second row = 1, third column = 2\nprint(A[1, ___])\n"
  },
  "wynik": "(2, 3)\n[[5 3]\n [2 8]\n [7 1]]\n(3, 2)\n1\n"
 },
 "pz-algebra-05": {
  "title": "Revenue of two shops in one operation",
  "sytuacja": "<p>Two shops sold different quantities of three products (a 2 × 3 matrix), and the products cost 10, 25 and 4 PLN (a price vector). A shop's revenue is \"units × prices, added up\" — for each shop separately.</p><p>How much did each shop earn? Check the first result by hand.</p>",
  "dane": "the matrix <code>S</code> (shops × products) and the vector <code>c</code> (prices) in the starter code.",
  "odpowiedz": "the revenue of both shops, a check of the first one by hand and the shape of the result + a one-sentence conclusion.",
  "wniosek": "The first shop earned 128 PLN, the second 234 PLN — the check by hand confirms 128; the result is a vector with 2 numbers, one per shop.",
  "html": "<p>Two shops sold different quantities of three products (a 2 × 3 matrix), and the products cost 10, 25 and 4 PLN (a price vector). A shop's revenue is \"units × prices, added up\" — for each shop separately.</p><p>How much did each shop earn? Check the first result by hand.</p><p><b>Data:</b> the matrix <code>S</code> (shops × products) and the vector <code>c</code> (prices) in the starter code.</p><p><b>Answer:</b> the revenue of both shops, a check of the first one by hand and the shape of the result + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nS = np.array([[5, 2, 7], [3, 8, 1]])\nc = np.array([10, 25, 4])\n\n# TODO: revenue of each shop: matrix times the price vector\nrevenue = ___\n\n# TODO: print the revenues, the check of the first shop by hand (5·10 + 2·25 + 7·4) and the shape of the result\n",
  "solution": "import numpy as np\nS = np.array([[5, 2, 7], [3, 8, 1]])\nc = np.array([10, 25, 4])\n\nrevenue = S @ c\nprint(revenue)\nprint(5*10 + 2*25 + 7*4)\nprint(revenue.shape)\n",
  "stopnie": {
   "1": "import numpy as np\nS = np.array([[5, 2, 7], [3, 8, 1]])\nc = np.array([10, 25, 4])\n\n",
   "2": "import numpy as np\nS = np.array([[5, 2, 7], [3, 8, 1]])\nc = np.array([10, 25, 4])\n\n# TODO: revenue of each shop: matrix times the price vector\nrevenue = ___\n\n# TODO: print the revenues, the check of the first shop by hand (5·10 + 2·25 + 7·4) and the shape of the result\n",
   "3": "import numpy as np\nS = np.array([[5, 2, 7], [3, 8, 1]])\nc = np.array([10, 25, 4])\n\nrevenue = S ___ c\nprint(revenue)\nprint(5*10 + ___ + 7*4)\nprint(revenue.___)\n",
   "4": "import numpy as np\nS = np.array([[5, 2, 7], [3, 8, 1]])\nc = np.array([10, 25, 4])\n\n# S @ c = for each row of S: multiply in pairs with c and add up\nrevenue = S @ ___\nprint(revenue)\n# first row by hand: 5·10 + 2·25 + 7·4\nprint(5*10 + 2*25 + ___)\nprint(revenue.shape)\n"
  },
  "wynik": "[128 234]\n128\n(2,)\n"
 },
 "pz-algebra-06": {
  "title": "How big were the forecast errors?",
  "sytuacja": "<p>A sales forecast was off over 4 days by: +2, −3, +1 and −6 units. The boss asks \"how wrong were we?\". There are three answers, depending on how you measure: the sum of all errors without sign (L1), the \"length\" of the error vector (L2) or the largest single error (L∞).</p><p>What is each of these measures?</p>",
  "dane": "the error vector <code>e</code> in the starter code.",
  "odpowiedz": "the L1 norm (by hand and with a function), L2 (3 places) and L∞ + a one-sentence conclusion.",
  "wniosek": "In total we were off by 12 units (L1), the \"length\" of the errors is 7.071 (L2), and the largest single error is 6 units (L∞).",
  "html": "<p>A sales forecast was off over 4 days by: +2, −3, +1 and −6 units. The boss asks \"how wrong were we?\". There are three answers, depending on how you measure: the sum of all errors without sign (L1), the \"length\" of the error vector (L2) or the largest single error (L∞).</p><p>What is each of these measures?</p><p><b>Data:</b> the error vector <code>e</code> in the starter code.</p><p><b>Answer:</b> the L1 norm (by hand and with a function), L2 (3 places) and L∞ + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\ne = np.array([2, -3, 1, -6])\n\n# TODO: L1 = sum of absolute values — by hand and with the function np.linalg.norm(e, 1)\nprint(\"L1:\", ___, ___)\n\n# TODO: L2 (3 places) — formula: √(e₁² + e₂² + …)\n# TODO: L∞ = the largest absolute value — np.linalg.norm(e, np.inf)\n",
  "solution": "import numpy as np\ne = np.array([2, -3, 1, -6])\n\nprint(\"L1:\", np.abs(e).sum(), np.linalg.norm(e, 1))\nprint(f\"L2: {np.linalg.norm(e):.3f}\")\nprint(\"Linf:\", np.linalg.norm(e, np.inf))\n",
  "stopnie": {
   "1": "import numpy as np\ne = np.array([2, -3, 1, -6])\n\n",
   "2": "import numpy as np\ne = np.array([2, -3, 1, -6])\n\n# TODO: L1 = sum of absolute values — by hand and with the function np.linalg.norm(e, 1)\nprint(\"L1:\", ___, ___)\n\n# TODO: L2 (3 places) — formula: √(e₁² + e₂² + …)\n# TODO: L∞ = the largest absolute value — np.linalg.norm(e, np.inf)\n",
   "3": "import numpy as np\ne = np.array([2, -3, 1, -6])\n\nprint(\"L1:\", np.___(e).sum(), np.linalg.norm(e, ___))\nprint(f\"L2: {np.linalg.___(e):.3f}\")\nprint(\"Linf:\", np.linalg.norm(e, ___))\n",
   "4": "import numpy as np\ne = np.array([2, -3, 1, -6])\n\n# np.abs = absolute value (without the minus); the second argument of norm says which norm to compute\nprint(\"L1:\", np.abs(e).___(), np.linalg.norm(e, 1))\n# without the second argument = L2\nprint(f\"L2: {np.linalg.norm(___):.3f}\")\n# np.inf = \"infinity\" → the largest absolute value\nprint(\"Linf:\", np.linalg.norm(e, np.___))\n"
  },
  "wynik": "L1: 12 12.0\nL2: 7.071\nLinf: 6.0\n"
 },
 "pz-algebra-07": {
  "title": "How similar are two customers?",
  "sytuacja": "<p>Each shop customer is described by three numbers: age, number of purchases and mean basket (in hundreds of PLN). A recommendation algorithm treats customers as similar when their vectors lie close to each other.</p><p>What is the distance between two customers in a straight line (Euclidean), and \"along the grid\", i.e. the sum of differences without sign (Manhattan)?</p>",
  "dane": "vectors <code>c1</code> and <code>c2</code> in the starter code.",
  "odpowiedz": "the Euclidean and Manhattan distance (3 places) + a one-sentence conclusion.",
  "wniosek": "The Euclidean distance is 5.916, and the Manhattan one 9.000 — \"along the grid\" always comes out at least as much as in a straight line; the customers differ most in age.",
  "html": "<p>Each shop customer is described by three numbers: age, number of purchases and mean basket (in hundreds of PLN). A recommendation algorithm treats customers as similar when their vectors lie close to each other.</p><p>What is the distance between two customers in a straight line (Euclidean), and \"along the grid\", i.e. the sum of differences without sign (Manhattan)?</p><p><b>Data:</b> vectors <code>c1</code> and <code>c2</code> in the starter code.</p><p><b>Answer:</b> the Euclidean and Manhattan distance (3 places) + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nc1 = np.array([34, 12, 2.5])\nc2 = np.array([29, 15, 1.5])\n\n# TODO: the difference of the vectors\nd = ___\n\n# TODO: Euclidean distance = L2 norm of the difference (3 places)\n# TODO: Manhattan distance = sum of absolute values of the difference (3 places)\n",
  "solution": "import numpy as np\nc1 = np.array([34, 12, 2.5])\nc2 = np.array([29, 15, 1.5])\n\nd = c1 - c2\nprint(f\"Euclidean: {np.linalg.norm(d):.3f}\")\nprint(f\"Manhattan: {np.abs(d).sum():.3f}\")\n",
  "stopnie": {
   "1": "import numpy as np\nc1 = np.array([34, 12, 2.5])\nc2 = np.array([29, 15, 1.5])\n\n",
   "2": "import numpy as np\nc1 = np.array([34, 12, 2.5])\nc2 = np.array([29, 15, 1.5])\n\n# TODO: the difference of the vectors\nd = ___\n\n# TODO: Euclidean distance = L2 norm of the difference (3 places)\n# TODO: Manhattan distance = sum of absolute values of the difference (3 places)\n",
   "3": "import numpy as np\nc1 = np.array([34, 12, 2.5])\nc2 = np.array([29, 15, 1.5])\n\nd = c1 ___ c2\nprint(f\"Euclidean: {np.linalg.___(d):.3f}\")\nprint(f\"Manhattan: {np.abs(___).sum():.3f}\")\n",
   "4": "import numpy as np\nc1 = np.array([34, 12, 2.5])\nc2 = np.array([29, 15, 1.5])\n\nd = c1 - c2\n# the length of the difference vector = distance in a straight line\nprint(f\"Euclidean: {np.linalg.norm(___):.3f}\")\n# sum of differences without sign = distance \"along the grid\"\nprint(f\"Manhattan: {np.___(d).sum():.3f}\")\n"
  },
  "wynik": "Euclidean: 5.916\nManhattan: 9.000\n"
 },
 "pz-algebra-08": {
  "title": "Are two texts about the same thing?",
  "sytuacja": "<p>A search engine compares texts by counting how many times the words \"data\", \"model\" and \"coffee\" appear in them. A short note and a long article can be about the same thing, even though the numbers in the second are bigger — what matters is the <b>direction</b> of the vector, not its length. Cosine similarity measures this: 1 = the same direction, 0 = nothing in common.</p><p>How similar are these two texts?</p>",
  "dane": "vectors <code>t1</code> and <code>t2</code> (word counts) in the starter code.",
  "odpowiedz": "the cosine similarity (3 places) + a one-sentence conclusion.",
  "wniosek": "The similarity is 0.986 — almost 1, so both texts are about the same thing, even though the second one is longer.",
  "html": "<p>A search engine compares texts by counting how many times the words \"data\", \"model\" and \"coffee\" appear in them. A short note and a long article can be about the same thing, even though the numbers in the second are bigger — what matters is the <b>direction</b> of the vector, not its length. Cosine similarity measures this: 1 = the same direction, 0 = nothing in common.</p><p>How similar are these two texts?</p><p><b>Data:</b> vectors <code>t1</code> and <code>t2</code> (word counts) in the starter code.</p><p><b>Answer:</b> the cosine similarity (3 places) + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nt1 = np.array([3, 2, 0])\nt2 = np.array([6, 5, 1])\n\n# TODO: the dot product divided by the product of the lengths of both vectors\n#   formula: cos = (a · b) / (‖a‖ · ‖b‖)\ncos = ___\n\nprint(f\"{cos:.3f}\")\n",
  "solution": "import numpy as np\nt1 = np.array([3, 2, 0])\nt2 = np.array([6, 5, 1])\n\ncos = (t1 @ t2) / (np.linalg.norm(t1) * np.linalg.norm(t2))\nprint(f\"{cos:.3f}\")\n",
  "stopnie": {
   "1": "import numpy as np\nt1 = np.array([3, 2, 0])\nt2 = np.array([6, 5, 1])\n\n",
   "2": "import numpy as np\nt1 = np.array([3, 2, 0])\nt2 = np.array([6, 5, 1])\n\n# TODO: the dot product divided by the product of the lengths of both vectors\n#   formula: cos = (a · b) / (‖a‖ · ‖b‖)\ncos = ___\n\nprint(f\"{cos:.3f}\")\n",
   "3": "import numpy as np\nt1 = np.array([3, 2, 0])\nt2 = np.array([6, 5, 1])\n\ncos = (t1 ___ t2) / (np.linalg.norm(___) * np.linalg.norm(t2))\nprint(f\"{cos:.3f}\")\n",
   "4": "import numpy as np\nt1 = np.array([3, 2, 0])\nt2 = np.array([6, 5, 1])\n\n# numerator: dot product (@); denominator: length of t1 times length of t2\ncos = (t1 @ t2) / (np.linalg.___(t1) * np.linalg.norm(___))\nprint(f\"{cos:.3f}\")\n"
  },
  "wynik": "0.986\n"
 },
 "pz-algebra-09": {
  "title": "The family of norms: what happens when p grows?",
  "sytuacja": "<p>The L1 and L2 norms are two members of one family, Lp. The bigger p is, the more the norm \"listens\" to the largest number in the vector. You want to see it with your own eyes: write your own Lp norm function and compare it with the ready-made one from NumPy for p = 1, 2, 3 and 10.</p><p>What number does the norm approach for a large p?</p>",
  "dane": "the vector <code>x</code> in the starter code.",
  "odpowiedz": "for each p: p, the result of your function and the NumPy result (4 places), and the L∞ norm + a one-sentence conclusion.",
  "wniosek": "My function gives the same as NumPy; at p = 10 the norm is already 4.0004 — almost exactly the largest absolute value, i.e. L∞ = 4.0.",
  "html": "<p>The L1 and L2 norms are two members of one family, Lp. The bigger p is, the more the norm \"listens\" to the largest number in the vector. You want to see it with your own eyes: write your own Lp norm function and compare it with the ready-made one from NumPy for p = 1, 2, 3 and 10.</p><p>What number does the norm approach for a large p?</p><p><b>Data:</b> the vector <code>x</code> in the starter code.</p><p><b>Answer:</b> for each p: p, the result of your function and the NumPy result (4 places), and the L∞ norm + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nx = np.array([1, -2, 4, -1])\n\n# TODO: an Lp norm function — formula: (|x₁|ᵖ + |x₂|ᵖ + …) to the power of 1/p\ndef norm_p(x, p):\n    return ___\n\n# TODO: for p = 1, 2, 3, 10 print p, your result and np.linalg.norm(x, p) (4 places); at the end L∞\n",
  "solution": "import numpy as np\nx = np.array([1, -2, 4, -1])\n\ndef norm_p(x, p):\n    return (np.abs(x) ** p).sum() ** (1 / p)\n\nfor p in [1, 2, 3, 10]:\n    print(p, f\"{norm_p(x, p):.4f}\", f\"{np.linalg.norm(x, p):.4f}\")\nprint(\"inf\", np.linalg.norm(x, np.inf))\n",
  "stopnie": {
   "1": "import numpy as np\nx = np.array([1, -2, 4, -1])\n\n",
   "2": "import numpy as np\nx = np.array([1, -2, 4, -1])\n\n# TODO: an Lp norm function — formula: (|x₁|ᵖ + |x₂|ᵖ + …) to the power of 1/p\ndef norm_p(x, p):\n    return ___\n\n# TODO: for p = 1, 2, 3, 10 print p, your result and np.linalg.norm(x, p) (4 places); at the end L∞\n",
   "3": "import numpy as np\nx = np.array([1, -2, 4, -1])\n\ndef norm_p(x, p):\n    return (np.abs(x) ** ___).sum() ** (___)\n\nfor p in [1, 2, 3, 10]:\n    print(p, f\"{norm_p(x, p):.4f}\", f\"{np.linalg.norm(___, p):.4f}\")\nprint(\"inf\", np.linalg.norm(x, ___))\n",
   "4": "import numpy as np\nx = np.array([1, -2, 4, -1])\n\ndef norm_p(x, p):\n    # values without sign → to the power p → sum → to the power 1/p\n    return (np.abs(x) ** p).sum() ** (1 / ___)\n\nfor p in [1, 2, 3, ___]:\n    print(p, f\"{norm_p(x, p):.4f}\", f\"{np.linalg.norm(x, p):.4f}\")\nprint(\"inf\", np.linalg.norm(x, np.___))\n"
  },
  "wynik": "1 8.0000 8.0000\n2 4.6904 4.6904\n3 4.1983 4.1983\n10 4.0004 4.0004\ninf 4.0\n"
 },
 "pz-algebra-10": {
  "title": "How much is a coffee, and how much a cake?",
  "sytuacja": "<p>You found two old receipts from a café: 2 coffees and 1 cake cost 31 PLN, and 1 coffee and 3 cakes — 33 PLN. The prices are not written anywhere. This is a system of two equations: the quantity matrix times the price vector = the vector of bills.</p><p>How much is a coffee, and how much a cake? Check whether the prices really give these bills.</p>",
  "dane": "the matrix <code>A</code> (quantities) and the vector <code>b</code> (bills) in the starter code.",
  "odpowiedz": "the price of the coffee and the cake (2 places) and the result of the check (True / False) + a one-sentence conclusion.",
  "wniosek": "A coffee costs 12.00 PLN, and a cake 7.00 PLN; the check gives True — these prices reproduce both receipts.",
  "html": "<p>You found two old receipts from a café: 2 coffees and 1 cake cost 31 PLN, and 1 coffee and 3 cakes — 33 PLN. The prices are not written anywhere. This is a system of two equations: the quantity matrix times the price vector = the vector of bills.</p><p>How much is a coffee, and how much a cake? Check whether the prices really give these bills.</p><p><b>Data:</b> the matrix <code>A</code> (quantities) and the vector <code>b</code> (bills) in the starter code.</p><p><b>Answer:</b> the price of the coffee and the cake (2 places) and the result of the check (True / False) + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nA = np.array([[2, 1], [1, 3]])\nb = np.array([31, 33])\n\n# TODO: solve the system A · x = b (x = prices)\nx = ___\n\n# TODO: print the prices (2 places) and check whether A @ x gives b\n",
  "solution": "import numpy as np\nA = np.array([[2, 1], [1, 3]])\nb = np.array([31, 33])\n\nx = np.linalg.solve(A, b)\nprint(f\"coffee: {x[0]:.2f} PLN, cake: {x[1]:.2f} PLN\")\nprint(np.allclose(A @ x, b))\n",
  "stopnie": {
   "1": "import numpy as np\nA = np.array([[2, 1], [1, 3]])\nb = np.array([31, 33])\n\n",
   "2": "import numpy as np\nA = np.array([[2, 1], [1, 3]])\nb = np.array([31, 33])\n\n# TODO: solve the system A · x = b (x = prices)\nx = ___\n\n# TODO: print the prices (2 places) and check whether A @ x gives b\n",
   "3": "import numpy as np\nA = np.array([[2, 1], [1, 3]])\nb = np.array([31, 33])\n\nx = np.linalg.___(A, b)\nprint(f\"coffee: {x[___]:.2f} PLN, cake: {x[___]:.2f} PLN\")\nprint(np.allclose(A @ ___, b))\n",
   "4": "import numpy as np\nA = np.array([[2, 1], [1, 3]])\nb = np.array([31, 33])\n\n# solve(A, b) finds x for which A @ x = b\nx = np.linalg.solve(___, b)\nprint(f\"coffee: {x[0]:.2f} PLN, cake: {x[1]:.2f} PLN\")\n# allclose = are two arrays equal (up to small rounding errors)\nprint(np.___(A @ x, b))\n"
  },
  "wynik": "coffee: 12.00 PLN, cake: 7.00 PLN\nTrue\n"
 },
 "pz-algebra-11": {
  "title": "An operation that can be undone",
  "sytuacja": "<p>A matrix \"transforms\" vectors, and the inverse matrix undoes this transformation — just like division undoes multiplication. The inverse exists only when the determinant of the matrix is not zero. A matrix times its inverse gives the identity matrix (the equivalent of the number 1).</p><p>Does this matrix have an inverse? What does it look like, and does the product really give the identity matrix?</p>",
  "dane": "the 2 × 2 matrix <code>M</code> in the starter code.",
  "odpowiedz": "the determinant (2 places), the inverse (2 places) and the check M · inverse = identity (True / False) + a one-sentence conclusion.",
  "wniosek": "The determinant is 10.00 (not zero), so the inverse exists; M times the inverse gives the identity matrix — the check returns True.",
  "html": "<p>A matrix \"transforms\" vectors, and the inverse matrix undoes this transformation — just like division undoes multiplication. The inverse exists only when the determinant of the matrix is not zero. A matrix times its inverse gives the identity matrix (the equivalent of the number 1).</p><p>Does this matrix have an inverse? What does it look like, and does the product really give the identity matrix?</p><p><b>Data:</b> the 2 × 2 matrix <code>M</code> in the starter code.</p><p><b>Answer:</b> the determinant (2 places), the inverse (2 places) and the check M · inverse = identity (True / False) + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nM = np.array([[4, 7], [2, 6]])\n\n# TODO: determinant (2 places)\nprint(f\"{___:.2f}\")\n\n# TODO: the inverse of M (print it rounded to 2 places)\n# TODO: is M @ inverse (rounded to 10 places) the identity matrix np.eye(2)?\n",
  "solution": "import numpy as np\nM = np.array([[4, 7], [2, 6]])\n\nprint(f\"{np.linalg.det(M):.2f}\")\ninv = np.linalg.inv(M)\nprint(np.round(inv, 2))\nprint(np.array_equal(np.round(M @ inv, 10), np.eye(2)))\n",
  "stopnie": {
   "1": "import numpy as np\nM = np.array([[4, 7], [2, 6]])\n\n",
   "2": "import numpy as np\nM = np.array([[4, 7], [2, 6]])\n\n# TODO: determinant (2 places)\nprint(f\"{___:.2f}\")\n\n# TODO: the inverse of M (print it rounded to 2 places)\n# TODO: is M @ inverse (rounded to 10 places) the identity matrix np.eye(2)?\n",
   "3": "import numpy as np\nM = np.array([[4, 7], [2, 6]])\n\nprint(f\"{np.linalg.___(M):.2f}\")\ninv = np.linalg.___(M)\nprint(np.round(inv, 2))\nprint(np.array_equal(np.round(M @ ___, 10), np.eye(___)))\n",
   "4": "import numpy as np\nM = np.array([[4, 7], [2, 6]])\n\n# det = determinant; when 0 — there is no inverse\nprint(f\"{np.linalg.det(M):.2f}\")\n# inv = inverse matrix\ninv = np.linalg.___(M)\nprint(np.round(inv, 2))\n# eye(2) = 2 × 2 identity matrix; round removes small rounding errors\nprint(np.array_equal(np.round(M @ inv, 10), np.___(2)))\n"
  },
  "wynik": "10.00\n[[ 0.6 -0.7]\n [-0.2  0.4]]\nTrue\n"
 },
 "pz-algebra-12": {
  "title": "A flat's price from a straight line — with algebra only",
  "sytuacja": "<p>You have the size and price of 5 flats. You want to fit a line \"price = intercept + slope × size\" — this is what linear regression does. Under the hood it is algebra: one matrix equation gives both coefficients at once.</p><p>What are the coefficients? Check them with a ready-made function and predict the price of a 50 m² flat.</p>",
  "dane": "vectors <code>x</code> (size, m²) and <code>y</code> (price, thousand PLN) in the starter code.",
  "odpowiedz": "the intercept and slope (2 places) in two ways and the prediction for 50 m² (1 place) + a one-sentence conclusion.",
  "wniosek": "Each extra metre raises the price by about 8.67 thousand PLN (intercept 29.85); both methods give the same, and a 50 m² flat should cost about 463.2 thousand PLN.",
  "html": "<p>You have the size and price of 5 flats. You want to fit a line \"price = intercept + slope × size\" — this is what linear regression does. Under the hood it is algebra: one matrix equation gives both coefficients at once.</p><p>What are the coefficients? Check them with a ready-made function and predict the price of a 50 m² flat.</p><p><b>Data:</b> vectors <code>x</code> (size, m²) and <code>y</code> (price, thousand PLN) in the starter code.</p><p><b>Answer:</b> the intercept and slope (2 places) in two ways and the prediction for 50 m² (1 place) + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nx = np.array([30, 45, 52, 60, 75])\ny = np.array([300, 410, 480, 540, 690])\n\n# TODO: matrix X: a column of ones + a column of sizes\nX = ___\n\n# TODO: solve the equation (Xᵀ·X) · w = Xᵀ·y → w = [intercept, slope]\n# TODO: print both coefficients (2 places) and compare with np.polyfit(x, y, 1)\n# TODO: prediction for 50 m² (1 place)\n",
  "solution": "import numpy as np\nx = np.array([30, 45, 52, 60, 75])\ny = np.array([300, 410, 480, 540, 690])\n\nX = np.column_stack([np.ones(len(x)), x])\nw = np.linalg.solve(X.T @ X, X.T @ y)\nprint(f\"intercept: {w[0]:.2f}, slope: {w[1]:.2f}\")\nslope, intercept = np.polyfit(x, y, 1)\nprint(f\"polyfit:   {intercept:.2f}, {slope:.2f}\")\nprint(f\"50 m²: {w[0] + w[1] * 50:.1f} thousand PLN\")\n",
  "stopnie": {
   "1": "import numpy as np\nx = np.array([30, 45, 52, 60, 75])\ny = np.array([300, 410, 480, 540, 690])\n\n",
   "2": "import numpy as np\nx = np.array([30, 45, 52, 60, 75])\ny = np.array([300, 410, 480, 540, 690])\n\n# TODO: matrix X: a column of ones + a column of sizes\nX = ___\n\n# TODO: solve the equation (Xᵀ·X) · w = Xᵀ·y → w = [intercept, slope]\n# TODO: print both coefficients (2 places) and compare with np.polyfit(x, y, 1)\n# TODO: prediction for 50 m² (1 place)\n",
   "3": "import numpy as np\nx = np.array([30, 45, 52, 60, 75])\ny = np.array([300, 410, 480, 540, 690])\n\nX = np.column_stack([np.ones(len(x)), ___])\nw = np.linalg.solve(X.T @ X, X.T @ ___)\nprint(f\"intercept: {w[0]:.2f}, slope: {w[1]:.2f}\")\nslope, intercept = np.polyfit(x, y, ___)\nprint(f\"polyfit:   {intercept:.2f}, {slope:.2f}\")\nprint(f\"50 m²: {w[0] + w[1] * ___:.1f} thousand PLN\")\n",
   "4": "import numpy as np\nx = np.array([30, 45, 52, 60, 75])\ny = np.array([300, 410, 480, 540, 690])\n\n# column_stack puts columns side by side; the ones \"carry\" the intercept\nX = np.column_stack([np.ones(len(x)), x])\n# .T = transpose; solve solves the system of equations\nw = np.linalg.solve(X.___ @ X, X.T @ y)\nprint(f\"intercept: {w[0]:.2f}, slope: {w[1]:.2f}\")\n# polyfit(x, y, 1) = a line (degree 1); it returns the slope first, then the intercept\nslope, intercept = np.___(x, y, 1)\nprint(f\"polyfit:   {intercept:.2f}, {slope:.2f}\")\n# price = intercept + slope × size\nprint(f\"50 m²: {w[0] + w[___] * 50:.1f} thousand PLN\")\n"
  },
  "wynik": "intercept: 29.85, slope: 8.67\npolyfit:   29.85, 8.67\n50 m²: 463.2 thousand PLN\n"
 }
});
