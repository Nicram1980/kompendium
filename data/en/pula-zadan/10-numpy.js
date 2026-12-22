// EN — nakładka puli zadań (AUTOGENEROWANE: _dev/narzedzia/en/partie/pula.py zbuduj z partie/pula-*.txt). Nie edytować ręcznie.
Object.assign(window.EN_PULA = window.EN_PULA || {}, {
 "pz-numpy-01": {
  "title": "Temperatures from five days",
  "sytuacja": "<p>For 5 spring days you write down the morning temperature outside the window. You want to move these numbers to NumPy so you can later compute on them fast and without loops.</p><p>How many measurements does your array have, what is its shape, and are the numbers whole or with a fraction?</p>",
  "dane": "the list <code>values</code> with 5 temperatures in the starter code.",
  "odpowiedz": "the array, its shape, number of elements and number type + a one-sentence conclusion.",
  "wniosek": "The array has 5 measurements in one dimension (shape (5,)); the float type means numbers with a fraction — the warmest was 12.5 degrees.",
  "html": "<p>For 5 spring days you write down the morning temperature outside the window. You want to move these numbers to NumPy so you can later compute on them fast and without loops.</p><p>How many measurements does your array have, what is its shape, and are the numbers whole or with a fraction?</p><p><b>Data:</b> the list <code>values</code> with 5 temperatures in the starter code.</p><p><b>Answer:</b> the array, its shape, number of elements and number type + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nvalues = [3.5, 7.0, 12.5, 9.0, 4.5]\n\n# TODO: turn the list into a NumPy array\ntemps = ___\n\n# TODO: print the array\n# TODO: print the shape, number of elements and number type\n",
  "solution": "import numpy as np\nvalues = [3.5, 7.0, 12.5, 9.0, 4.5]\n\ntemps = np.array(values)\nprint(temps)\nprint(temps.shape, temps.size, temps.dtype)\n",
  "stopnie": {
   "1": "import numpy as np\nvalues = [3.5, 7.0, 12.5, 9.0, 4.5]\n\n",
   "2": "import numpy as np\nvalues = [3.5, 7.0, 12.5, 9.0, 4.5]\n\n# TODO: turn the list into a NumPy array\ntemps = ___\n\n# TODO: print the array\n# TODO: print the shape, number of elements and number type\n",
   "3": "import numpy as np\nvalues = [3.5, 7.0, 12.5, 9.0, 4.5]\n\ntemps = np.___(values)\nprint(temps)\nprint(temps.___, temps.size, temps.___)\n",
   "4": "import numpy as np\nvalues = [3.5, 7.0, 12.5, 9.0, 4.5]\n\n# list to array: np.array(…)\ntemps = np.array(___)\nprint(temps)\n# shape = shape, number of elements = size, type = dtype (no brackets — these are features of the array)\nprint(temps.shape, temps.___, temps.dtype)\n"
  },
  "wynik": "[ 3.5  7.  12.5  9.   4.5]\n(5,) 5 float64\n"
 },
 "pz-numpy-02": {
  "title": "Ready number sequences for a spreadsheet",
  "sytuacja": "<p>You are preparing a price list template. You need discount thresholds from 0 to 20 PLN <b>every 5 PLN</b>, five evenly spread shares <b>from 0 to 1</b>, an empty 2 × 3 table (all zeros) to fill in, and three weights equal to 1.</p><p>How do you make each of them with one command, without typing the numbers by hand?</p>",
  "dane": "no data — you create the arrays yourself.",
  "odpowiedz": "four arrays (thresholds, shares, zeros, ones) + a one-sentence conclusion.",
  "wniosek": "The thresholds are 0, 5, 10, 15, 20 — with step 5 I give an end a bit larger than 20, because the end is not included; the shares go every 0.25 and end exactly at 1.",
  "html": "<p>You are preparing a price list template. You need discount thresholds from 0 to 20 PLN <b>every 5 PLN</b>, five evenly spread shares <b>from 0 to 1</b>, an empty 2 × 3 table (all zeros) to fill in, and three weights equal to 1.</p><p>How do you make each of them with one command, without typing the numbers by hand?</p><p><b>Data:</b> no data — you create the arrays yourself.</p><p><b>Answer:</b> four arrays (thresholds, shares, zeros, ones) + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\n\n# TODO: thresholds from 0 to 20 every 5 (the end is not included — give a bit more than 20)\nprint(np.arange( ___ ))\n\n# TODO: 5 evenly spread numbers from 0 to 1\n# TODO: a 2 × 3 table of zeros and 3 ones\n",
  "solution": "import numpy as np\n\nprint(np.arange(0, 21, 5))\nprint(np.linspace(0, 1, 5))\nprint(np.zeros((2, 3)))\nprint(np.ones(3))\n",
  "stopnie": {
   "1": "import numpy as np\n\n",
   "2": "import numpy as np\n\n# TODO: thresholds from 0 to 20 every 5 (the end is not included — give a bit more than 20)\nprint(np.arange( ___ ))\n\n# TODO: 5 evenly spread numbers from 0 to 1\n# TODO: a 2 × 3 table of zeros and 3 ones\n",
   "3": "import numpy as np\n\nprint(np.arange(0, 21, ___))\nprint(np.___(0, 1, 5))\nprint(np.zeros(( ___ )))\nprint(np.___(3))\n",
   "4": "import numpy as np\n\n# arange(start, end, step) — the end is NOT included\nprint(np.arange(0, ___, 5))\n# linspace(start, end, how_many) — the end IS included\nprint(np.linspace(0, 1, ___))\n# zeros gets the shape in brackets: (rows, columns)\nprint(np.zeros((2, ___)))\nprint(np.ones(___))\n"
  },
  "wynik": "[ 0  5 10 15 20]\n[0.   0.25 0.5  0.75 1.  ]\n[[0. 0. 0.]\n [0. 0. 0.]]\n[1. 1. 1.]\n"
 },
 "pz-numpy-03": {
  "title": "Price increase and prices in euro",
  "sytuacja": "<p>A shop raises all prices by <b>10%</b>. Also, a tourist from abroad asks for the current prices in euro at the rate of <b>4.30 PLN</b>.</p><p>What will the new prices be and how much do the products cost in euro today?</p>",
  "dane": "the array <code>prices</code> (4 prices in PLN) in the starter code.",
  "odpowiedz": "prices after the increase and prices in euro (2 decimal places) + a one-sentence conclusion.",
  "wniosek": "After the increase the most expensive product costs 52.8 PLN; today the prices in euro range from 2.79 to 11.16.",
  "html": "<p>A shop raises all prices by <b>10%</b>. Also, a tourist from abroad asks for the current prices in euro at the rate of <b>4.30 PLN</b>.</p><p>What will the new prices be and how much do the products cost in euro today?</p><p><b>Data:</b> the array <code>prices</code> (4 prices in PLN) in the starter code.</p><p><b>Answer:</b> prices after the increase and prices in euro (2 decimal places) + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nprices = np.array([20.0, 35.5, 12.0, 48.0])\n\n# TODO: prices after a 10% increase (one operation on the whole array)\nraised = ___\n\n# TODO: prices in euro (rate 4.30)\n# TODO: print both arrays rounded to 2 places\n",
  "solution": "import numpy as np\nprices = np.array([20.0, 35.5, 12.0, 48.0])\n\nraised = prices * 1.1\neuro = prices / 4.30\nprint(np.round(raised, 2))\nprint(np.round(euro, 2))\n",
  "stopnie": {
   "1": "import numpy as np\nprices = np.array([20.0, 35.5, 12.0, 48.0])\n\n",
   "2": "import numpy as np\nprices = np.array([20.0, 35.5, 12.0, 48.0])\n\n# TODO: prices after a 10% increase (one operation on the whole array)\nraised = ___\n\n# TODO: prices in euro (rate 4.30)\n# TODO: print both arrays rounded to 2 places\n",
   "3": "import numpy as np\nprices = np.array([20.0, 35.5, 12.0, 48.0])\n\nraised = prices * ___\neuro = ___\nprint(np.round(raised, ___))\nprint(np.round(euro, 2))\n",
   "4": "import numpy as np\nprices = np.array([20.0, 35.5, 12.0, 48.0])\n\n# +10% = multiply by 1.1 (works on every number in the array)\nraised = prices * ___\n# PLN → euro: divide by the rate\neuro = prices / ___\n# np.round(array, how_many_places)\nprint(np.round(___, 2))\nprint(np.round(euro, ___))\n"
  },
  "wynik": "[22.   39.05 13.2  52.8 ]\n[ 4.65  8.26  2.79 11.16]\n"
 },
 "pz-numpy-04": {
  "title": "Sales table: row, column, slice",
  "sytuacja": "<p>You have a sales table: 4 products (rows) over 5 days (columns). The boss asks: how many units of product no. 3 were sold on the first day? What did all sales of product no. 1 look like, and what about the last day for all products?</p><p>At the end he wants to see a small slice: products 1–2 on days 2–4.</p>",
  "dane": "the 4 × 5 array <code>sales</code> in the starter code (Python counts from 0).",
  "odpowiedz": "one number, one row, one column and a 2 × 3 slice + a one-sentence conclusion.",
  "wniosek": "Product no. 3 sold 30 units on the first day; on the last day it also leads (31), while product no. 4 sold only 2.",
  "html": "<p>You have a sales table: 4 products (rows) over 5 days (columns). The boss asks: how many units of product no. 3 were sold on the first day? What did all sales of product no. 1 look like, and what about the last day for all products?</p><p>At the end he wants to see a small slice: products 1–2 on days 2–4.</p><p><b>Data:</b> the 4 × 5 array <code>sales</code> in the starter code (Python counts from 0).</p><p><b>Answer:</b> one number, one row, one column and a 2 × 3 slice + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\n# sales (units) of 4 products (rows) over 5 days (columns)\nsales = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\n# TODO: product no. 3 (index 2), day 1 (index 0) — written as [row, column]\nprint(sales[ ___ ])\n\n# TODO: the whole first row, the whole last column\n# TODO: slice: products 1–2, days 2–4\n",
  "solution": "import numpy as np\n# sales (units) of 4 products (rows) over 5 days (columns)\nsales = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\nprint(sales[2, 0])\nprint(sales[0])        # row 0 = product 1\nprint(sales[:, -1])    # last column = last day\nprint(sales[:2, 1:4])\n",
  "stopnie": {
   "1": "import numpy as np\n# sales (units) of 4 products (rows) over 5 days (columns)\nsales = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\n",
   "2": "import numpy as np\n# sales (units) of 4 products (rows) over 5 days (columns)\nsales = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\n# TODO: product no. 3 (index 2), day 1 (index 0) — written as [row, column]\nprint(sales[ ___ ])\n\n# TODO: the whole first row, the whole last column\n# TODO: slice: products 1–2, days 2–4\n",
   "3": "import numpy as np\n# sales (units) of 4 products (rows) over 5 days (columns)\nsales = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\nprint(sales[2, ___])\nprint(sales[___])\nprint(sales[:, ___])\nprint(sales[:2, ___])\n",
   "4": "import numpy as np\n# sales (units) of 4 products (rows) over 5 days (columns)\nsales = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\n# [row, column], counted from 0\nprint(sales[___, 0])\n# just the row number = the whole row\nprint(sales[0])\n# : = \"all rows\", -1 = last column\nprint(sales[:, ___])\n# :2 = rows 0 and 1; 1:4 = columns 1, 2, 3 (not 4)\nprint(sales[:2, ___])\n"
  },
  "wynik": "30\n[12 15 11 18 20]\n[20  9 31  2]\n[[15 11 18]\n [ 7  6  4]]\n"
 },
 "pz-numpy-05": {
  "title": "Days with a bonus for the team",
  "sytuacja": "<p>In a local shop the team gets a bonus for every day when the takings exceed <b>4500 PLN</b>. You have the takings from the last 7 days.</p><p>Which days were they and how many times is the bonus due?</p>",
  "dane": "the array <code>s</code> (daily takings in PLN, 7 days) in the starter code.",
  "odpowiedz": "the True/False mask, the takings from those days and their count + a one-sentence conclusion.",
  "wniosek": "Takings above 4500 PLN happened on 3 days out of 7 (4555, 5020 and 5480 PLN) — the bonus is due three times.",
  "html": "<p>In a local shop the team gets a bonus for every day when the takings exceed <b>4500 PLN</b>. You have the takings from the last 7 days.</p><p>Which days were they and how many times is the bonus due?</p><p><b>Data:</b> the array <code>s</code> (daily takings in PLN, 7 days) in the starter code.</p><p><b>Answer:</b> the True/False mask, the takings from those days and their count + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\ns = np.array([3850, 3810, 4555, 4440, 5020, 5480, 2640])\n\n# TODO: mask — True for each day when takings > 4500\nmask = ___\n\n# TODO: print the mask, the takings from those days and their count\n",
  "solution": "import numpy as np\ns = np.array([3850, 3810, 4555, 4440, 5020, 5480, 2640])\n\nmask = s > 4500\nprint(mask)\nprint(s[mask])\nprint(mask.sum())\n",
  "stopnie": {
   "1": "import numpy as np\ns = np.array([3850, 3810, 4555, 4440, 5020, 5480, 2640])\n\n",
   "2": "import numpy as np\ns = np.array([3850, 3810, 4555, 4440, 5020, 5480, 2640])\n\n# TODO: mask — True for each day when takings > 4500\nmask = ___\n\n# TODO: print the mask, the takings from those days and their count\n",
   "3": "import numpy as np\ns = np.array([3850, 3810, 4555, 4440, 5020, 5480, 2640])\n\nmask = s > ___\nprint(mask)\nprint(s[___])\nprint(mask.___())\n",
   "4": "import numpy as np\ns = np.array([3850, 3810, 4555, 4440, 5020, 5480, 2640])\n\n# a comparison on the whole array gives an array of True/False\nmask = s ___ 4500\nprint(mask)\n# array[mask] keeps only the elements with True\nprint(s[mask])\n# True counts as 1 → sum of the mask = how many days meet the condition\nprint(mask.___())\n"
  },
  "wynik": "[False False  True False  True  True False]\n[4555 5020 5480]\n3\n"
 },
 "pz-numpy-06": {
  "title": "How long is my commute on average?",
  "sytuacja": "<p>For 8 days you measure your commute to work in minutes. You want to know the total, the mean and the \"typical\" value (the middle value), and also the shortest and the longest commute.</p><p>Does the mean describe your usual commute well?</p>",
  "dane": "the array <code>minutes</code> (8 commutes, minutes) in the starter code.",
  "odpowiedz": "sum, mean (2 places), median, minimum and maximum + a one-sentence conclusion.",
  "wniosek": "On average I travel 20.00 minutes, but the median is only 16.0 — a few long commutes (the longest 35 min) push the mean up, so the median describes a typical commute better.",
  "html": "<p>For 8 days you measure your commute to work in minutes. You want to know the total, the mean and the \"typical\" value (the middle value), and also the shortest and the longest commute.</p><p>Does the mean describe your usual commute well?</p><p><b>Data:</b> the array <code>minutes</code> (8 commutes, minutes) in the starter code.</p><p><b>Answer:</b> sum, mean (2 places), median, minimum and maximum + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nminutes = np.array([15, 29, 15, 24, 10, 16, 35, 16])\n\n# TODO: sum of all commutes\nprint(\"Sum:\", ___)\n\n# TODO: mean (2 places), median, minimum and maximum\n",
  "solution": "import numpy as np\nminutes = np.array([15, 29, 15, 24, 10, 16, 35, 16])\n\nprint(\"Sum:\", minutes.sum())\nprint(f\"Mean: {minutes.mean():.2f}\")\nprint(\"Median:\", np.median(minutes))\nprint(\"Min:\", minutes.min(), \"Max:\", minutes.max())\n",
  "stopnie": {
   "1": "import numpy as np\nminutes = np.array([15, 29, 15, 24, 10, 16, 35, 16])\n\n",
   "2": "import numpy as np\nminutes = np.array([15, 29, 15, 24, 10, 16, 35, 16])\n\n# TODO: sum of all commutes\nprint(\"Sum:\", ___)\n\n# TODO: mean (2 places), median, minimum and maximum\n",
   "3": "import numpy as np\nminutes = np.array([15, 29, 15, 24, 10, 16, 35, 16])\n\nprint(\"Sum:\", minutes.sum())\nprint(f\"Mean: {minutes.___():.2f}\")\nprint(\"Median:\", np.___(minutes))\nprint(\"Min:\", minutes.min(), \"Max:\", ___)\n",
   "4": "import numpy as np\nminutes = np.array([15, 29, 15, 24, 10, 16, 35, 16])\n\nprint(\"Sum:\", minutes.sum())\n# mean = mean; :.2f = 2 decimal places\nprint(f\"Mean: {minutes.___():.2f}\")\n# median is not a method of the array — it is a function in np\nprint(\"Median:\", np.median(___))\nprint(\"Min:\", minutes.___(), \"Max:\", minutes.max())\n"
  },
  "wynik": "Sum: 160\nMean: 20.00\nMedian: 16.0\nMin: 10 Max: 35\n"
 },
 "pz-numpy-07": {
  "title": "Which product and which day was best?",
  "sytuacja": "<p>The same sales table: 4 products (rows) over 5 days (columns). The manager wants two summaries: how much each product sold in the whole period and how much was sold in total on each day.</p><p>Which day was the best (counting days from 1)?</p>",
  "dane": "the 4 × 5 array <code>sales</code> in the starter code.",
  "odpowiedz": "sum per product, sum per day and the number of the best day + a one-sentence conclusion.",
  "wniosek": "The third product sells the most (157 units), the fourth the least (8 units); sales grew day by day, and the best was day 5 (62 units).",
  "html": "<p>The same sales table: 4 products (rows) over 5 days (columns). The manager wants two summaries: how much each product sold in the whole period and how much was sold in total on each day.</p><p>Which day was the best (counting days from 1)?</p><p><b>Data:</b> the 4 × 5 array <code>sales</code> in the starter code.</p><p><b>Answer:</b> sum per product, sum per day and the number of the best day + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\n# sales (units) of 4 products (rows) over 5 days (columns)\nsales = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\n# TODO: sum of each product (each row)\nper_product = ___\n\n# TODO: sum of each day (each column)\n# TODO: print both sums and the number of the best day (counting from 1)\n",
  "solution": "import numpy as np\n# sales (units) of 4 products (rows) over 5 days (columns)\nsales = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\nper_product = sales.sum(axis=1)\nper_day = sales.sum(axis=0)\nprint(\"Products:\", per_product)\nprint(\"Days:\", per_day)\nprint(\"Best day:\", per_day.argmax() + 1)\n",
  "stopnie": {
   "1": "import numpy as np\n# sales (units) of 4 products (rows) over 5 days (columns)\nsales = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\n",
   "2": "import numpy as np\n# sales (units) of 4 products (rows) over 5 days (columns)\nsales = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\n# TODO: sum of each product (each row)\nper_product = ___\n\n# TODO: sum of each day (each column)\n# TODO: print both sums and the number of the best day (counting from 1)\n",
   "3": "import numpy as np\n# sales (units) of 4 products (rows) over 5 days (columns)\nsales = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\nper_product = sales.sum(axis=___)\nper_day = sales.sum(axis=___)\nprint(\"Products:\", per_product)\nprint(\"Days:\", per_day)\nprint(\"Best day:\", ___)\n",
   "4": "import numpy as np\n# sales (units) of 4 products (rows) over 5 days (columns)\nsales = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\n# axis=1 = you sum \"sideways\" → one number per row (product)\nper_product = sales.sum(axis=1)\n# axis=0 = you sum \"downwards\" → one number per column (day)\nper_day = sales.sum(axis=___)\nprint(\"Products:\", per_product)\nprint(\"Days:\", ___)\n# argmax = POSITION of the largest number (from 0) → +1 to count days from 1\nprint(\"Best day:\", per_day.___() + 1)\n"
  },
  "wynik": "Products: [ 76  31 157   8]\nDays: [47 52 53 58 62]\nBest day: 5\n"
 },
 "pz-numpy-08": {
  "title": "What part of the week did each day make?",
  "sytuacja": "<p>For each of the 4 products you want to know what part of its weekly sales each day made — e.g. 0.25 = one quarter.</p><p>Does any product sell very unevenly during the week?</p>",
  "dane": "the 4 × 5 array <code>sales</code> (products × days) in the starter code.",
  "odpowiedz": "the 4 × 5 array of shares (2 places) and the row sums of the shares (they should be ones) + a one-sentence conclusion.",
  "wniosek": "Each row of shares sums to 1; the most uneven is product no. 4 — nothing on day 1 (0), and as much as 0.38 of the week on day 4.",
  "html": "<p>For each of the 4 products you want to know what part of its weekly sales each day made — e.g. 0.25 = one quarter.</p><p>Does any product sell very unevenly during the week?</p><p><b>Data:</b> the 4 × 5 array <code>sales</code> (products × days) in the starter code.</p><p><b>Answer:</b> the 4 × 5 array of shares (2 places) and the row sums of the shares (they should be ones) + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\n# sales (units) of 4 products (rows) over 5 days (columns)\nsales = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\n# TODO: sum of each row, but as a column (shape 4 × 1)\nsums = ___\n\n# TODO: divide the whole array by these sums\n# TODO: print the shares (2 places) and the row sums of the shares\n",
  "solution": "import numpy as np\n# sales (units) of 4 products (rows) over 5 days (columns)\nsales = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\nsums = sales.sum(axis=1, keepdims=True)    # shape (4, 1)\nshares = sales / sums                         # (4, 5) / (4, 1)\nprint(np.round(shares, 2))\nprint(shares.sum(axis=1))\n",
  "stopnie": {
   "1": "import numpy as np\n# sales (units) of 4 products (rows) over 5 days (columns)\nsales = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\n",
   "2": "import numpy as np\n# sales (units) of 4 products (rows) over 5 days (columns)\nsales = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\n# TODO: sum of each row, but as a column (shape 4 × 1)\nsums = ___\n\n# TODO: divide the whole array by these sums\n# TODO: print the shares (2 places) and the row sums of the shares\n",
   "3": "import numpy as np\n# sales (units) of 4 products (rows) over 5 days (columns)\nsales = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\nsums = sales.sum(axis=1, keepdims=___)\nshares = ___ / sums\nprint(np.round(shares, 2))\nprint(shares.sum(axis=___))\n",
   "4": "import numpy as np\n# sales (units) of 4 products (rows) over 5 days (columns)\nsales = np.array([[12, 15, 11, 18, 20],\n                     [ 5,  7,  6,  4,  9],\n                     [30, 28, 35, 33, 31],\n                     [ 0,  2,  1,  3,  2]])\n\n# keepdims=True keeps the result as a column (4, 1), not a flat list (4,)\nsums = sales.sum(axis=___, keepdims=True)\n# (4, 5) / (4, 1): each number in a row is divided by the sum of ITS OWN row\nshares = sales / ___\nprint(np.round(shares, 2))\n# check: shares in a row sum to 1\nprint(shares.sum(axis=1))\n"
  },
  "wynik": "[[0.16 0.2  0.14 0.24 0.26]\n [0.16 0.23 0.19 0.13 0.29]\n [0.19 0.18 0.22 0.21 0.2 ]\n [0.   0.25 0.12 0.38 0.25]]\n[1. 1. 1. 1.]\n"
 },
 "pz-numpy-09": {
  "title": "Pass and points with a bonus",
  "sytuacja": "<p>Six people wrote a test; from <b>50 points</b> the test is passed. The teacher is thinking about a bonus: everyone with <b>below 50</b> gets 5 extra points.</p><p>Who passed now and whom would the bonus help?</p>",
  "dane": "the array <code>points</code> (results of 6 people) in the starter code.",
  "odpowiedz": "labels \"passed / failed\" and points after the bonus + a one-sentence conclusion.",
  "wniosek": "Without the bonus four people passed; the bonus would help one — after adding points they have exactly 50, while the other with 43 still fails.",
  "html": "<p>Six people wrote a test; from <b>50 points</b> the test is passed. The teacher is thinking about a bonus: everyone with <b>below 50</b> gets 5 extra points.</p><p>Who passed now and whom would the bonus help?</p><p><b>Data:</b> the array <code>points</code> (results of 6 people) in the starter code.</p><p><b>Answer:</b> labels \"passed / failed\" and points after the bonus + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\npoints = np.array([45, 78, 52, 91, 38, 66])\n\n# TODO: label \"passed\" for a result ≥ 50, otherwise \"failed\"\nlabels = ___\n\n# TODO: add 5 to results below 50, the rest unchanged\n# TODO: print both arrays\n",
  "solution": "import numpy as np\npoints = np.array([45, 78, 52, 91, 38, 66])\n\nlabels = np.where(points >= 50, \"passed\", \"failed\")\nwith_bonus = np.where(points < 50, points + 5, points)\nprint(labels)\nprint(with_bonus)\n",
  "stopnie": {
   "1": "import numpy as np\npoints = np.array([45, 78, 52, 91, 38, 66])\n\n",
   "2": "import numpy as np\npoints = np.array([45, 78, 52, 91, 38, 66])\n\n# TODO: label \"passed\" for a result ≥ 50, otherwise \"failed\"\nlabels = ___\n\n# TODO: add 5 to results below 50, the rest unchanged\n# TODO: print both arrays\n",
   "3": "import numpy as np\npoints = np.array([45, 78, 52, 91, 38, 66])\n\nlabels = np.where(points >= ___, \"passed\", \"failed\")\nwith_bonus = np.where(___, points + 5, points)\nprint(labels)\nprint(___)\n",
   "4": "import numpy as np\npoints = np.array([45, 78, 52, 91, 38, 66])\n\n# np.where(condition, value_if_yes, value_if_no) — an \"if\" for the whole array\nlabels = np.where(points >= 50, \"___\", \"failed\")\n# when result < 50 → points + 5, otherwise keep points\nwith_bonus = np.where(points < ___, points + 5, ___)\nprint(labels)\nprint(with_bonus)\n"
  },
  "wynik": "['failed' 'passed' 'passed' 'passed' 'failed' 'passed']\n[50 78 52 91 43 66]\n"
 },
 "pz-numpy-10": {
  "title": "Bills of the year into quarters",
  "sytuacja": "<p>You have 12 monthly bills (for simplicity the numbers 1–12, in hundreds of PLN) written in one row. The accountant wants to see them as a table: 4 quarters × 3 months.</p><p>How much came out in each quarter? At the end you want to turn the table back into one row.</p>",
  "dane": "the array <code>m</code> (12 numbers) in the starter code.",
  "odpowiedz": "the 4 × 3 table, quarter sums and the shape after flattening + a one-sentence conclusion.",
  "wniosek": "The quarters cost 6, 15, 24 and 33 (hundreds of PLN) — the last was the most expensive; after flattening it is one row of 12 numbers again.",
  "html": "<p>You have 12 monthly bills (for simplicity the numbers 1–12, in hundreds of PLN) written in one row. The accountant wants to see them as a table: 4 quarters × 3 months.</p><p>How much came out in each quarter? At the end you want to turn the table back into one row.</p><p><b>Data:</b> the array <code>m</code> (12 numbers) in the starter code.</p><p><b>Answer:</b> the 4 × 3 table, quarter sums and the shape after flattening + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nm = np.arange(1, 13)\n\n# TODO: rearrange 12 numbers into a table of 4 rows × 3 columns\nquarters = ___\n\n# TODO: print the table and the sum of each quarter (row)\n# TODO: flatten the table and print its shape\n",
  "solution": "import numpy as np\nm = np.arange(1, 13)\n\nquarters = m.reshape(4, 3)\nprint(quarters)\nprint(quarters.sum(axis=1))\nprint(quarters.ravel().shape)\n",
  "stopnie": {
   "1": "import numpy as np\nm = np.arange(1, 13)\n\n",
   "2": "import numpy as np\nm = np.arange(1, 13)\n\n# TODO: rearrange 12 numbers into a table of 4 rows × 3 columns\nquarters = ___\n\n# TODO: print the table and the sum of each quarter (row)\n# TODO: flatten the table and print its shape\n",
   "3": "import numpy as np\nm = np.arange(1, 13)\n\nquarters = m.reshape(___, ___)\nprint(quarters)\nprint(quarters.sum(axis=___))\nprint(quarters.___().shape)\n",
   "4": "import numpy as np\nm = np.arange(1, 13)\n\n# reshape(rows, columns) — the number of elements must match: 4 · 3 = 12\nquarters = m.___(4, 3)\nprint(quarters)\n# quarter = row → you sum \"sideways\"\nprint(quarters.sum(axis=___))\n# ravel() flattens back into one row\nprint(quarters.ravel().___)\n"
  },
  "wynik": "[[ 1  2  3]\n [ 4  5  6]\n [ 7  8  9]\n [10 11 12]]\n[ 6 15 24 33]\n(12,)\n"
 },
 "pz-numpy-11": {
  "title": "Dice and height — random draws that repeat",
  "sytuacja": "<p>You are making a simulation for a presentation: 5 dice rolls and the height of 1000 adults (mean 170 cm, standard deviation 8 cm). You want a colleague who runs the code to get <b>exactly the same</b> numbers — so the generator has a fixed seed 42.</p><p>Do the drawn heights have a mean and standard deviation close to the given ones?</p>",
  "dane": "the generator <code>rng</code> (seed 42) in the starter code.",
  "odpowiedz": "5 rolls and the mean and standard deviation of 1000 heights (1 place) + a one-sentence conclusion.",
  "wniosek": "The drawn heights have mean 169.8 and standard deviation 7.9 — almost exactly the given 170 and 8; thanks to the seed the colleague will see the same rolls 1, 5, 4, 3, 3.",
  "html": "<p>You are making a simulation for a presentation: 5 dice rolls and the height of 1000 adults (mean 170 cm, standard deviation 8 cm). You want a colleague who runs the code to get <b>exactly the same</b> numbers — so the generator has a fixed seed 42.</p><p>Do the drawn heights have a mean and standard deviation close to the given ones?</p><p><b>Data:</b> the generator <code>rng</code> (seed 42) in the starter code.</p><p><b>Answer:</b> 5 rolls and the mean and standard deviation of 1000 heights (1 place) + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nrng = np.random.default_rng(42)\n\n# TODO: 5 dice rolls (whole numbers 1–6)\nrolls = ___\n\n# TODO: 1000 heights from a normal distribution (mean 170, standard deviation 8)\n# TODO: print the rolls and the mean and standard deviation of the heights (1 place)\n",
  "solution": "import numpy as np\nrng = np.random.default_rng(42)\n\nrolls = rng.integers(1, 7, size=5)\nheights = rng.normal(170, 8, size=1000)\nprint(rolls)\nprint(f\"{heights.mean():.1f} {heights.std():.1f}\")\n",
  "stopnie": {
   "1": "import numpy as np\nrng = np.random.default_rng(42)\n\n",
   "2": "import numpy as np\nrng = np.random.default_rng(42)\n\n# TODO: 5 dice rolls (whole numbers 1–6)\nrolls = ___\n\n# TODO: 1000 heights from a normal distribution (mean 170, standard deviation 8)\n# TODO: print the rolls and the mean and standard deviation of the heights (1 place)\n",
   "3": "import numpy as np\nrng = np.random.default_rng(42)\n\nrolls = rng.integers(1, ___, size=5)\nheights = rng.normal(___, ___, size=1000)\nprint(rolls)\nprint(f\"{heights.___():.1f} {heights.std():.1f}\")\n",
   "4": "import numpy as np\nrng = np.random.default_rng(42)\n\n# integers(from, to) — the upper bound is NOT drawn, so for a die use 7\nrolls = rng.integers(1, 7, size=___)\n# normal(mean, standard_deviation, size=how_many)\nheights = rng.normal(170, 8, size=___)\nprint(rolls)\nprint(f\"{heights.mean():.1f} {heights.___():.1f}\")\n"
  },
  "wynik": "[1 5 4 3 3]\n169.8 7.9\n"
 },
 "pz-numpy-12": {
  "title": "A sensor that is sometimes silent",
  "sytuacja": "<p>The temperature sensor in the office sometimes does not send a reading — then a missing value (NaN) appears in the data. The boss asks for the mean temperature, and the ordinary mean comes out strange.</p><p>How many missing values are there, what is the mean without them, and how do you fill the gaps?</p>",
  "dane": "the array <code>x</code> (6 readings, some are <code>np.nan</code>) in the starter code.",
  "odpowiedz": "the ordinary mean, the number of missing values, the mean without them (2 places) and the array with the gaps filled + a one-sentence conclusion.",
  "wniosek": "The ordinary mean gives nan, because 2 readings are missing; without them the mean is 22.25 degrees and I fill the gaps with this value.",
  "html": "<p>The temperature sensor in the office sometimes does not send a reading — then a missing value (NaN) appears in the data. The boss asks for the mean temperature, and the ordinary mean comes out strange.</p><p>How many missing values are there, what is the mean without them, and how do you fill the gaps?</p><p><b>Data:</b> the array <code>x</code> (6 readings, some are <code>np.nan</code>) in the starter code.</p><p><b>Answer:</b> the ordinary mean, the number of missing values, the mean without them (2 places) and the array with the gaps filled + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nx = np.array([21.5, np.nan, 22.1, 23.0, np.nan, 22.4])\n\n# TODO: print the ordinary mean (see what comes out)\nprint(___)\n\n# TODO: count the missing values, the mean without them (2 places) and replace the gaps with this mean\n",
  "solution": "import numpy as np\nx = np.array([21.5, np.nan, 22.1, 23.0, np.nan, 22.4])\n\nprint(x.mean())\nprint(np.isnan(x).sum())\navg = np.nanmean(x)\nprint(f\"{avg:.2f}\")\nprint(np.where(np.isnan(x), avg, x))\n",
  "stopnie": {
   "1": "import numpy as np\nx = np.array([21.5, np.nan, 22.1, 23.0, np.nan, 22.4])\n\n",
   "2": "import numpy as np\nx = np.array([21.5, np.nan, 22.1, 23.0, np.nan, 22.4])\n\n# TODO: print the ordinary mean (see what comes out)\nprint(___)\n\n# TODO: count the missing values, the mean without them (2 places) and replace the gaps with this mean\n",
   "3": "import numpy as np\nx = np.array([21.5, np.nan, 22.1, 23.0, np.nan, 22.4])\n\nprint(x.mean())\nprint(np.isnan(x).___())\navg = np.___(x)\nprint(f\"{avg:.2f}\")\nprint(np.where(np.isnan(x), ___, x))\n",
   "4": "import numpy as np\nx = np.array([21.5, np.nan, 22.1, 23.0, np.nan, 22.4])\n\nprint(x.mean())\n# isnan gives True where a value is missing; the sum of True = number of missing values\nprint(np.___(x).sum())\n# nanmean = mean that skips missing values\navg = np.nanmean(___)\nprint(f\"{avg:.2f}\")\n# where missing → put avg, where not → keep x\nprint(np.where(np.isnan(x), avg, ___))\n"
  },
  "wynik": "nan\n2\n22.25\n[21.5  22.25 22.1  23.   22.25 22.4 ]\n"
 },
 "pz-numpy-13": {
  "title": "Floor area and price on one scale",
  "sytuacja": "<p>You have 5 flats described by two numbers: floor area (several dozen m²) and price (several hundred thousand PLN). Before comparing flats, an ML model needs both features on one scale — otherwise the price will \"drown out\" the area.</p><p>Convert each column so that it has mean 0 and standard deviation 1. Which flat stands out the most upwards?</p>",
  "dane": "the 5 × 2 array <code>M</code> (floor area, price in thousand PLN) in the starter code.",
  "odpowiedz": "the converted array (2 places) and the means and standard deviations of the new columns + a one-sentence conclusion.",
  "wniosek": "After the conversion both columns have mean 0 and standard deviation 1; the second flat stands out the most upwards (1.4 for floor area and 1.62 for price).",
  "html": "<p>You have 5 flats described by two numbers: floor area (several dozen m²) and price (several hundred thousand PLN). Before comparing flats, an ML model needs both features on one scale — otherwise the price will \"drown out\" the area.</p><p>Convert each column so that it has mean 0 and standard deviation 1. Which flat stands out the most upwards?</p><p><b>Data:</b> the 5 × 2 array <code>M</code> (floor area, price in thousand PLN) in the starter code.</p><p><b>Answer:</b> the converted array (2 places) and the means and standard deviations of the new columns + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nM = np.array([[27, 332], [84, 816], [32, 285], [68, 447], [58, 615]])\n\n# TODO: mean and standard deviation of each column\nmeans = ___\nstds = ___\n\n# TODO: subtract the means, divide by the standard deviations\n# TODO: print the result (2 places) and the means and standard deviations of the new columns\n",
  "solution": "import numpy as np\nM = np.array([[27, 332], [84, 816], [32, 285], [68, 447], [58, 615]])\n\nmeans = M.mean(axis=0)\nstds = M.std(axis=0)\nZ = (M - means) / stds\nprint(np.round(Z, 2))\nprint(np.round(Z.mean(axis=0), 2) + 0.0, np.round(Z.std(axis=0), 2))\n",
  "stopnie": {
   "1": "import numpy as np\nM = np.array([[27, 332], [84, 816], [32, 285], [68, 447], [58, 615]])\n\n",
   "2": "import numpy as np\nM = np.array([[27, 332], [84, 816], [32, 285], [68, 447], [58, 615]])\n\n# TODO: mean and standard deviation of each column\nmeans = ___\nstds = ___\n\n# TODO: subtract the means, divide by the standard deviations\n# TODO: print the result (2 places) and the means and standard deviations of the new columns\n",
   "3": "import numpy as np\nM = np.array([[27, 332], [84, 816], [32, 285], [68, 447], [58, 615]])\n\nmeans = M.mean(axis=___)\nstds = M.std(axis=0)\nZ = (M - ___) / ___\nprint(np.round(Z, 2))\nprint(np.round(Z.mean(axis=0), 2) + 0.0, np.round(Z.___(axis=0), 2))\n",
   "4": "import numpy as np\nM = np.array([[27, 332], [84, 816], [32, 285], [68, 447], [58, 615]])\n\n# axis=0 = by columns → one number per column (shape (2,))\nmeans = M.mean(axis=0)\nstds = M.___(axis=0)\n# (5, 2) - (2,): the mean of each column is subtracted from every row\nZ = (M - means) / ___\nprint(np.round(Z, 2))\n# + 0.0 removes \"−0.0\"\nprint(np.round(Z.mean(axis=___), 2) + 0.0, np.round(Z.std(axis=0), 2))\n"
  },
  "wynik": "[[-1.24 -0.86]\n [ 1.4   1.62]\n [-1.01 -1.1 ]\n [ 0.66 -0.27]\n [ 0.19  0.59]]\n[0. 0.] [1. 1.]\n"
 },
 "pz-numpy-14": {
  "title": "Which shops are closest to each other?",
  "sytuacja": "<p>A chain has 4 shops; you know their position on the map in kilometres (x, y). The logistics manager wants an \"each with each\" distance table to plan moving goods between shops.</p><p>Which shops are closest to each other (numbered from 0)? If several pairs have the same smallest distance — give all of them.</p>",
  "dane": "the 4 × 2 array <code>P</code> (shop coordinates in km) in the starter code.",
  "odpowiedz": "the 4 × 4 distance matrix (1 place) and all pairs of the closest shops with the distance + a one-sentence conclusion.",
  "wniosek": "As many as four pairs are closest, all at 5.0 km: 0–1, 0–3, 1–2 and 2–3 (the shops stand in the corners of a rhombus); shops 1 and 3 are the farthest apart — 8 km. argmin alone would show only the first pair and lose the tie.",
  "html": "<p>A chain has 4 shops; you know their position on the map in kilometres (x, y). The logistics manager wants an \"each with each\" distance table to plan moving goods between shops.</p><p>Which shops are closest to each other (numbered from 0)? If several pairs have the same smallest distance — give all of them.</p><p><b>Data:</b> the 4 × 2 array <code>P</code> (shop coordinates in km) in the starter code.</p><p><b>Answer:</b> the 4 × 4 distance matrix (1 place) and all pairs of the closest shops with the distance + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nP = np.array([[0, 0], [3, 4], [6, 0], [3, -4]])\n\n# TODO: coordinate differences for all pairs (shape 4 × 4 × 2)\ndiffs = ___\n\n# TODO: distance = square root of the sum of squared differences → 4 × 4 matrix\n# TODO: print the matrix and ALL pairs of the closest different shops\n",
  "solution": "import numpy as np\nP = np.array([[0, 0], [3, 4], [6, 0], [3, -4]])\n\ndiffs = P[:, None, :] - P[None, :, :]       # (4, 4, 2)\nD = np.sqrt((diffs ** 2).sum(axis=-1))      # (4, 4)\nprint(np.round(D, 1))\nD2 = D + np.eye(4) * 1e9                       # \"cover\" the diagonal\nsmallest = D2.min()\npairs = np.argwhere(np.isclose(D2, smallest))       # ALL pairs with the smallest distance (a tie!)\npairs = pairs[pairs[:, 0] < pairs[:, 1]]           # each pair once: (0, 1), without (1, 0)\nprint(\"Closest:\", smallest, \"km\")\nprint(pairs)\n",
  "stopnie": {
   "1": "import numpy as np\nP = np.array([[0, 0], [3, 4], [6, 0], [3, -4]])\n\n",
   "2": "import numpy as np\nP = np.array([[0, 0], [3, 4], [6, 0], [3, -4]])\n\n# TODO: coordinate differences for all pairs (shape 4 × 4 × 2)\ndiffs = ___\n\n# TODO: distance = square root of the sum of squared differences → 4 × 4 matrix\n# TODO: print the matrix and ALL pairs of the closest different shops\n",
   "3": "import numpy as np\nP = np.array([[0, 0], [3, 4], [6, 0], [3, -4]])\n\ndiffs = P[:, None, :] - P[None, :, :]\nD = np.sqrt((diffs ** 2).sum(axis=___))\nprint(np.round(D, ___))\nD2 = D + np.eye(4) * 1e9\nsmallest = D2.___()\npairs = np.argwhere(np.isclose(D2, ___))\npairs = pairs[pairs[:, 0] < pairs[:, 1]]\nprint(\"Closest:\", smallest, \"km\")\nprint(___)\n",
   "4": "import numpy as np\nP = np.array([[0, 0], [3, 4], [6, 0], [3, -4]])\n\n# None adds a dimension of length 1 → broadcasting creates all pairs\ndiffs = P[:, None, :] - P[None, :, :]\n# square → sum over the last axis (x and y) → square root\nD = np.sqrt((diffs ** ___).sum(axis=-1))\nprint(np.round(D, 1))\n# the diagonal is zeros (a shop with itself) — we \"cover\" it with a huge number\nD2 = D + np.eye(___) * 1e9\nsmallest = D2.min()\n# argwhere = (row, column) of EVERY place with the smallest distance — argmin would give only the first\npairs = np.argwhere(np.isclose(D2, ___))\n# pair (1, 0) is the same as (0, 1) — keep only those where the first number < the second\npairs = pairs[pairs[:, 0] ___ pairs[:, 1]]\nprint(\"Closest:\", smallest, \"km\")\nprint(pairs)\n"
  },
  "wynik": "[[0. 5. 6. 5.]\n [5. 0. 5. 8.]\n [6. 5. 0. 5.]\n [5. 8. 5. 0.]]\nClosest: 5.0 km\n[[0 1]\n [0 3]\n [1 2]\n [2 3]]\n"
 },
 "pz-numpy-15": {
  "title": "Board game: how often does 7 come up?",
  "sytuacja": "<p>In a board game you roll two dice, and a sum of <b>7</b> activates the robber. A friend claims that \"a seven comes up every sixth roll\". You check it with an experiment: 100,000 rolls on the computer (seed 0).</p><p>How often does 7 come up in the simulation, and what does theory say (6 out of 36 possibilities)? Which sum comes up most often?</p>",
  "dane": "the generator <code>rng</code> (seed 0) in the starter code.",
  "odpowiedz": "the share of sums equal to 7 from the simulation and from theory (4 places) and the most common sum + a one-sentence conclusion.",
  "wniosek": "A seven came up in 0.1678 of the rolls, theory gives 0.1667 — the friend is right, it is almost exactly every sixth roll; 7 is also the most common sum.",
  "html": "<p>In a board game you roll two dice, and a sum of <b>7</b> activates the robber. A friend claims that \"a seven comes up every sixth roll\". You check it with an experiment: 100,000 rolls on the computer (seed 0).</p><p>How often does 7 come up in the simulation, and what does theory say (6 out of 36 possibilities)? Which sum comes up most often?</p><p><b>Data:</b> the generator <code>rng</code> (seed 0) in the starter code.</p><p><b>Answer:</b> the share of sums equal to 7 from the simulation and from theory (4 places) and the most common sum + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nrng = np.random.default_rng(0)\n\n# TODO: 100,000 rolls of two dice (array 100,000 × 2, numbers 1–6)\nrolls = ___\n\n# TODO: sum of dots in each roll\n# TODO: share of sums equal to 7, theory 6/36 and the most common sum\n",
  "solution": "import numpy as np\nrng = np.random.default_rng(0)\n\nrolls = rng.integers(1, 7, size=(100_000, 2))\ntotal = rolls.sum(axis=1)\nprint(f\"Simulation: {(total == 7).mean():.4f}\")\nprint(f\"Theory:     {6 / 36:.4f}\")\nprint(\"Most common sum:\", np.bincount(total.astype(int)).argmax())\n",
  "stopnie": {
   "1": "import numpy as np\nrng = np.random.default_rng(0)\n\n",
   "2": "import numpy as np\nrng = np.random.default_rng(0)\n\n# TODO: 100,000 rolls of two dice (array 100,000 × 2, numbers 1–6)\nrolls = ___\n\n# TODO: sum of dots in each roll\n# TODO: share of sums equal to 7, theory 6/36 and the most common sum\n",
   "3": "import numpy as np\nrng = np.random.default_rng(0)\n\nrolls = rng.integers(1, 7, size=(100_000, ___))\ntotal = rolls.sum(axis=___)\nprint(f\"Simulation: {(total == 7).___():.4f}\")\nprint(f\"Theory:     {6 / 36:.4f}\")\nprint(\"Most common sum:\", np.bincount(total.astype(int)).___())\n",
   "4": "import numpy as np\nrng = np.random.default_rng(0)\n\n# size=(rows, columns): each row = one roll of two dice\nrolls = rng.integers(1, 7, size=(___, 2))\n# axis=1 → sum in each row\ntotal = rolls.sum(axis=1)\n# the mean of a True/False mask = share of True\nprint(f\"Simulation: {(total == ___).mean():.4f}\")\nprint(f\"Theory:     {6 / 36:.4f}\")\n# bincount counts how many times each sum came up; argmax = which one most often\nprint(\"Most common sum:\", np.___(total).argmax())\n"
  },
  "wynik": "Simulation: 0.1678\nTheory:     0.1667\nMost common sum: 7\n"
 }
});
