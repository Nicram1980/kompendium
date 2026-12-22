// EN — nakładka puli zadań (AUTOGENEROWANE: _dev/narzedzia/en/partie/pula.py zbuduj z partie/pula-*.txt). Nie edytować ręcznie.
Object.assign(window.EN_PULA = window.EN_PULA || {}, {
 "pz-comprehensions-01": {
  "title": "Areas of square plots",
  "sytuacja": "<p>The town sells square plots with sides of <b>1, 2, 3, 4, 5 and 6</b> (in tens of metres). A clerk needs a list of the areas of all the plots. A colleague claims that a short one-line form gives the same as an ordinary loop — check it.</p><p>What are the areas, and do both ways give the same result?</p>",
  "dane": "list <code>numbers</code> (sides of the plots) in the starter code.",
  "odpowiedz": "the list of areas (side squared) and True/False \"did the ordinary loop give the same\" + a one-sentence conclusion.",
  "wniosek": "The areas are [1, 4, 9, 16, 25, 36]; the ordinary loop gives exactly the same (True), only in four lines instead of one.",
  "html": "<p>The town sells square plots with sides of <b>1, 2, 3, 4, 5 and 6</b> (in tens of metres). A clerk needs a list of the areas of all the plots. A colleague claims that a short one-line form gives the same as an ordinary loop — check it.</p><p>What are the areas, and do both ways give the same result?</p><p><b>Data:</b> list <code>numbers</code> (sides of the plots) in the starter code.</p><p><b>Answer:</b> the list of areas (side squared) and True/False \"did the ordinary loop give the same\" + a one-sentence conclusion.</p>",
  "starter": "numbers = [1, 2, 3, 4, 5, 6]\n\n# TODO: list of squares in one line (square brackets, for inside)\nsquares = ___\nprint(squares)\n\n# TODO: the same with an ordinary loop and append — and compare both lists\n",
  "solution": "numbers = [1, 2, 3, 4, 5, 6]\n\nsquares = [x ** 2 for x in numbers]\nprint(squares)\n# the same with an ordinary loop:\nresult = []\nfor x in numbers:\n    result.append(x ** 2)\nprint(result == squares)\n",
  "stopnie": {
   "1": "numbers = [1, 2, 3, 4, 5, 6]\n\n",
   "2": "numbers = [1, 2, 3, 4, 5, 6]\n\n# TODO: list of squares in one line (square brackets, for inside)\nsquares = ___\nprint(squares)\n\n# TODO: the same with an ordinary loop and append — and compare both lists\n",
   "3": "numbers = [1, 2, 3, 4, 5, 6]\n\nsquares = [x ** 2 for x in ___]\nprint(squares)\nresult = []\nfor x in numbers:\n    result.append(___)\nprint(result == ___)\n",
   "4": "numbers = [1, 2, 3, 4, 5, 6]\n\n# [what_to_do for element in list]; ** 2 = squared\nsquares = [x ** ___ for x in numbers]\nprint(squares)\nresult = []\nfor x in numbers:\n    # add the square of x at the end of the list\n    result.___(x ** 2)\nprint(result == squares)\n"
  },
  "wynik": "[1, 4, 9, 16, 25, 36]\nTrue\n"
 },
 "pz-comprehensions-02": {
  "title": "Gross prices for the price tags",
  "sytuacja": "<p>The wholesaler gave <b>net</b> prices, but the price tags in the shop must show <b>gross</b> prices (with 23% VAT), rounded to the grosz (0.01 PLN).</p><p>What prices will you print on the tags?</p>",
  "dane": "list <code>net</code> (PLN) in the starter code; gross = net × 1.23.",
  "odpowiedz": "a list of gross prices with two decimals + a one-sentence conclusion.",
  "wniosek": "The tags will show the prices [12.3, 31.36, 5.17, 121.77] PLN — with VAT the most expensive product costs 121.77 PLN.",
  "html": "<p>The wholesaler gave <b>net</b> prices, but the price tags in the shop must show <b>gross</b> prices (with 23% VAT), rounded to the grosz (0.01 PLN).</p><p>What prices will you print on the tags?</p><p><b>Data:</b> list <code>net</code> (PLN) in the starter code; gross = net × 1.23.</p><p><b>Answer:</b> a list of gross prices with two decimals + a one-sentence conclusion.</p>",
  "starter": "net = [10.0, 25.5, 4.2, 99.0]\n\n# TODO: list of gross prices (net times 1.23, rounded to 2 places) in one line\ngross = ___\n\nprint(gross)\n",
  "solution": "net = [10.0, 25.5, 4.2, 99.0]\n\ngross = [round(c * 1.23, 2) for c in net]\nprint(gross)\n",
  "stopnie": {
   "1": "net = [10.0, 25.5, 4.2, 99.0]\n\n",
   "2": "net = [10.0, 25.5, 4.2, 99.0]\n\n# TODO: list of gross prices (net times 1.23, rounded to 2 places) in one line\ngross = ___\n\nprint(gross)\n",
   "3": "net = [10.0, 25.5, 4.2, 99.0]\n\ngross = [round(___, 2) for c in net]\nprint(___)\n",
   "4": "net = [10.0, 25.5, 4.2, 99.0]\n\n# round(number, 2) = to two decimals; c is the next price from the net list\ngross = [round(c * ___, 2) for c in ___]\nprint(gross)\n"
  },
  "wynik": "[12.3, 31.36, 5.17, 121.77]\n"
 },
 "pz-comprehensions-03": {
  "title": "Big orders for the boss",
  "sytuacja": "<p>The boss wants to personally call the customers who placed an order worth <b>more than 100 PLN</b>. You have the values of today's orders.</p><p>Which orders are they, how many are there and what is their total value?</p>",
  "dane": "list <code>orders</code> (order values in PLN) in the starter code.",
  "odpowiedz": "the list of big orders, their number and their sum in one line + a one-sentence conclusion for the boss.",
  "wniosek": "The boss has 3 calls to make — the big orders are worth 1100 PLN together.",
  "html": "<p>The boss wants to personally call the customers who placed an order worth <b>more than 100 PLN</b>. You have the values of today's orders.</p><p>Which orders are they, how many are there and what is their total value?</p><p><b>Data:</b> list <code>orders</code> (order values in PLN) in the starter code.</p><p><b>Answer:</b> the list of big orders, their number and their sum in one line + a one-sentence conclusion for the boss.</p>",
  "starter": "orders = [45, 230, 12, 560, 99, 310, 78]\n\n# TODO: keep only orders bigger than 100 PLN (for and if in one line)\nbig = ___\n\n# TODO: print the list, the number of orders and their sum\n",
  "solution": "orders = [45, 230, 12, 560, 99, 310, 78]\n\nbig = [order for order in orders if order > 100]\nprint(big, len(big), sum(big))\n",
  "stopnie": {
   "1": "orders = [45, 230, 12, 560, 99, 310, 78]\n\n",
   "2": "orders = [45, 230, 12, 560, 99, 310, 78]\n\n# TODO: keep only orders bigger than 100 PLN (for and if in one line)\nbig = ___\n\n# TODO: print the list, the number of orders and their sum\n",
   "3": "orders = [45, 230, 12, 560, 99, 310, 78]\n\nbig = [order for order in orders if ___]\nprint(big, len(big), ___)\n",
   "4": "orders = [45, 230, 12, 560, 99, 310, 78]\n\n# [element for element in list if condition] — only the matching ones stay\nbig = [order for order in orders ___ order > 100]\nprint(big, ___(big), sum(big))\n"
  },
  "wynik": "[230, 560, 310] 3 1100\n"
 },
 "pz-comprehensions-04": {
  "title": "Words on game tiles",
  "sytuacja": "<p>You are making a word game with tiles and you have the words: data, model, charts, tables, sql. You need to know how many tiles each word takes, and for a harder version of the game a list of words longer than 4 letters, written in capital letters.</p>",
  "dane": "list <code>words</code> in the starter code.",
  "odpowiedz": "a list of word lengths and a list of long words in capital letters + a one-sentence conclusion.",
  "wniosek": "\"charts\" and \"tables\" take the most tiles (6); MODEL, CHARTS and TABLES go into the hard version.",
  "html": "<p>You are making a word game with tiles and you have the words: data, model, charts, tables, sql. You need to know how many tiles each word takes, and for a harder version of the game a list of words longer than 4 letters, written in capital letters.</p><p><b>Data:</b> list <code>words</code> in the starter code.</p><p><b>Answer:</b> a list of word lengths and a list of long words in capital letters + a one-sentence conclusion.</p>",
  "starter": "words = [\"data\", \"model\", \"charts\", \"tables\", \"sql\"]\n\n# TODO: list of word lengths\nlengths = ___\n\n# TODO: list of words longer than 4 letters, written in capital letters\n\n# TODO: print both lists\n",
  "solution": "words = [\"data\", \"model\", \"charts\", \"tables\", \"sql\"]\n\nlengths = [len(s) for s in words]\nlong_words = [s.upper() for s in words if len(s) > 4]\nprint(lengths)\nprint(long_words)\n",
  "stopnie": {
   "1": "words = [\"data\", \"model\", \"charts\", \"tables\", \"sql\"]\n\n",
   "2": "words = [\"data\", \"model\", \"charts\", \"tables\", \"sql\"]\n\n# TODO: list of word lengths\nlengths = ___\n\n# TODO: list of words longer than 4 letters, written in capital letters\n\n# TODO: print both lists\n",
   "3": "words = [\"data\", \"model\", \"charts\", \"tables\", \"sql\"]\n\nlengths = [len(s) for s in words]\nlong_words = [s.___() for s in words if ___]\nprint(lengths)\nprint(long_words)\n",
   "4": "words = [\"data\", \"model\", \"charts\", \"tables\", \"sql\"]\n\n# len(s) = the number of letters in the word s\nlengths = [___(s) for s in words]\n# .upper() = capital letters; if at the end = only words longer than 4\nlong_words = [s.upper() for s in words if len(s) > ___]\nprint(lengths)\nprint(___)\n"
  },
  "wynik": "[4, 5, 6, 6, 3]\n['MODEL', 'CHARTS', 'TABLES']\n"
 },
 "pz-comprehensions-05": {
  "title": "Fruit for preserves",
  "sytuacja": "<p>Grandma makes preserves and buys <b>2.5 kg</b> of each fruit. You have the prices per kilogram on a note. Grandma asks: how much will she pay for each fruit? And which fruits are cheaper than <b>7 PLN/kg</b>, because she will make a double batch from those?</p>",
  "dane": "lists <code>products</code> and <code>prices</code> (PLN/kg) in the starter code.",
  "odpowiedz": "a dictionary \"fruit → cost of 2.5 kg\" and a dictionary of cheap fruits with the price per kg + a one-sentence conclusion.",
  "wniosek": "For 2.5 kg grandma will pay 11.25 PLN for apples, 15.0 PLN for pears and 18.0 PLN for plums; she will make a double batch of apples and pears.",
  "html": "<p>Grandma makes preserves and buys <b>2.5 kg</b> of each fruit. You have the prices per kilogram on a note. Grandma asks: how much will she pay for each fruit? And which fruits are cheaper than <b>7 PLN/kg</b>, because she will make a double batch from those?</p><p><b>Data:</b> lists <code>products</code> and <code>prices</code> (PLN/kg) in the starter code.</p><p><b>Answer:</b> a dictionary \"fruit → cost of 2.5 kg\" and a dictionary of cheap fruits with the price per kg + a one-sentence conclusion.</p>",
  "starter": "products = [\"apple\", \"pear\", \"plum\"]\nprices = [4.5, 6.0, 7.2]\n\n# TODO: dictionary fruit → cost of 2.5 kg (join the lists into pairs; curly braces, colon)\nfor_25kg = ___\nprint(for_25kg)\n\n# TODO: dictionary only of fruits cheaper than 7 PLN/kg (fruit → price per kg)\n",
  "solution": "products = [\"apple\", \"pear\", \"plum\"]\nprices = [4.5, 6.0, 7.2]\n\nfor_25kg = {p: c * 2.5 for p, c in zip(products, prices)}\nprint(for_25kg)\ncheap = {p: c for p, c in zip(products, prices) if c < 7}\nprint(cheap)\n",
  "stopnie": {
   "1": "products = [\"apple\", \"pear\", \"plum\"]\nprices = [4.5, 6.0, 7.2]\n\n",
   "2": "products = [\"apple\", \"pear\", \"plum\"]\nprices = [4.5, 6.0, 7.2]\n\n# TODO: dictionary fruit → cost of 2.5 kg (join the lists into pairs; curly braces, colon)\nfor_25kg = ___\nprint(for_25kg)\n\n# TODO: dictionary only of fruits cheaper than 7 PLN/kg (fruit → price per kg)\n",
   "3": "products = [\"apple\", \"pear\", \"plum\"]\nprices = [4.5, 6.0, 7.2]\n\nfor_25kg = {p: c * 2.5 for p, c in zip(products, prices)}\nprint(for_25kg)\ncheap = {p: ___ for p, c in zip(products, prices) if ___}\nprint(cheap)\n",
   "4": "products = [\"apple\", \"pear\", \"plum\"]\nprices = [4.5, 6.0, 7.2]\n\n# {key: value for ... in ...}; zip joins a fruit with its price\nfor_25kg = {p: c * ___ for p, c in zip(products, prices)}\nprint(for_25kg)\n# if at the end keeps only fruits cheaper than 7\ncheap = {p: c for p, c in ___(products, prices) if c < ___}\nprint(cheap)\n"
  },
  "wynik": "{'apple': 11.25, 'pear': 15.0, 'plum': 18.0}\n{'apple': 4.5, 'pear': 6.0}\n"
 },
 "pz-comprehensions-06": {
  "title": "Warm or cool?",
  "sytuacja": "<p>A weather app should show a simple label instead of a number for each day: <b>\"warm\"</b> from 20°C up, and <b>\"cool\"</b> on the other days. You have the temperatures from 6 days.</p><p>What labels will the app show, and how many warm days will there be?</p>",
  "dane": "list <code>temp</code> (°C) in the starter code.",
  "odpowiedz": "the list of labels and the number of \"warm\" labels + a one-sentence conclusion.",
  "wniosek": "It will be warm on 3 days out of six — every other day, taking turns with the cool ones.",
  "html": "<p>A weather app should show a simple label instead of a number for each day: <b>\"warm\"</b> from 20°C up, and <b>\"cool\"</b> on the other days. You have the temperatures from 6 days.</p><p>What labels will the app show, and how many warm days will there be?</p><p><b>Data:</b> list <code>temp</code> (°C) in the starter code.</p><p><b>Answer:</b> the list of labels and the number of \"warm\" labels + a one-sentence conclusion.</p>",
  "starter": "temp = [12, 25, 18, 30, 8, 21]\n\n# TODO: list of labels: \"warm\" for a temperature from 20 up, otherwise \"cool\"\nlabels = ___\nprint(labels)\n\n# TODO: how many \"warm\" labels are there?\n",
  "solution": "temp = [12, 25, 18, 30, 8, 21]\n\nlabels = [\"warm\" if t >= 20 else \"cool\" for t in temp]\nprint(labels)\nprint(labels.count(\"warm\"))\n",
  "stopnie": {
   "1": "temp = [12, 25, 18, 30, 8, 21]\n\n",
   "2": "temp = [12, 25, 18, 30, 8, 21]\n\n# TODO: list of labels: \"warm\" for a temperature from 20 up, otherwise \"cool\"\nlabels = ___\nprint(labels)\n\n# TODO: how many \"warm\" labels are there?\n",
   "3": "temp = [12, 25, 18, 30, 8, 21]\n\nlabels = [\"warm\" if t >= ___ else ___ for t in temp]\nprint(labels)\nprint(labels.___(\"warm\"))\n",
   "4": "temp = [12, 25, 18, 30, 8, 21]\n\n# [A if condition else B for t in list] — choosing a label for each temperature\nlabels = [\"warm\" ___ t >= 20 ___ \"cool\" for t in temp]\nprint(labels)\n# .count(x) = how many times x is in the list\nprint(labels.count(___))\n"
  },
  "wynik": "['cool', 'warm', 'cool', 'warm', 'cool', 'warm']\n3\n"
 },
 "pz-comprehensions-07": {
  "title": "How many companies are the customers from?",
  "sytuacja": "<p>You have the email addresses of five customers. The sales team wants to know how many <b>different companies and schools</b> they come from — you can tell by the part of the address after the @ sign.</p>",
  "dane": "list <code>emails</code> in the starter code.",
  "odpowiedz": "a sorted list of different domains and their number + a one-sentence conclusion.",
  "wniosek": "The customers come from 3 different domains: company.com, mail.pl and school.edu.pl.",
  "html": "<p>You have the email addresses of five customers. The sales team wants to know how many <b>different companies and schools</b> they come from — you can tell by the part of the address after the @ sign.</p><p><b>Data:</b> list <code>emails</code> in the starter code.</p><p><b>Answer:</b> a sorted list of different domains and their number + a one-sentence conclusion.</p>",
  "starter": "emails = [\"olivia@mail.pl\", \"john@company.com\", \"eve@mail.pl\", \"isabel@school.edu.pl\", \"adam@company.com\"]\n\n# TODO: set of domains (the part of the address after @), no repeats — curly braces, for inside\ndomains = ___\n\n# TODO: print the domains alphabetically and their number\n",
  "solution": "emails = [\"olivia@mail.pl\", \"john@company.com\", \"eve@mail.pl\", \"isabel@school.edu.pl\", \"adam@company.com\"]\n\ndomains = {m.split(\"@\")[1] for m in emails}\nprint(sorted(domains), len(domains))\n",
  "stopnie": {
   "1": "emails = [\"olivia@mail.pl\", \"john@company.com\", \"eve@mail.pl\", \"isabel@school.edu.pl\", \"adam@company.com\"]\n\n",
   "2": "emails = [\"olivia@mail.pl\", \"john@company.com\", \"eve@mail.pl\", \"isabel@school.edu.pl\", \"adam@company.com\"]\n\n# TODO: set of domains (the part of the address after @), no repeats — curly braces, for inside\ndomains = ___\n\n# TODO: print the domains alphabetically and their number\n",
   "3": "emails = [\"olivia@mail.pl\", \"john@company.com\", \"eve@mail.pl\", \"isabel@school.edu.pl\", \"adam@company.com\"]\n\ndomains = {m.split(___)[1] for m in emails}\nprint(sorted(domains), ___)\n",
   "4": "emails = [\"olivia@mail.pl\", \"john@company.com\", \"eve@mail.pl\", \"isabel@school.edu.pl\", \"adam@company.com\"]\n\n# m.split(\"@\") gives [name, domain]; [1] = domain; curly braces = a set (no repeats)\ndomains = {m.split(\"@\")[___] for m in emails}\nprint(___(domains), len(domains))\n"
  },
  "wynik": "['company.com', 'mail.pl', 'school.edu.pl'] 3\n"
 },
 "pz-comprehensions-08": {
  "title": "Everything from the parcels in one list",
  "sytuacja": "<p>A courier brought four parcels; each has a few orders (number of pieces), and one parcel is empty. The warehouse worker wants one list of all orders, not split into parcels, and the total number of pieces.</p>",
  "dane": "list of lists <code>parcels</code> in the starter code.",
  "odpowiedz": "one \"flat\" list and the sum of pieces in one line + a one-sentence conclusion.",
  "wniosek": "There are six orders in the parcels, 26 pieces in total; the empty parcel added nothing.",
  "html": "<p>A courier brought four parcels; each has a few orders (number of pieces), and one parcel is empty. The warehouse worker wants one list of all orders, not split into parcels, and the total number of pieces.</p><p><b>Data:</b> list of lists <code>parcels</code> in the starter code.</p><p><b>Answer:</b> one \"flat\" list and the sum of pieces in one line + a one-sentence conclusion.</p>",
  "starter": "parcels = [[2, 5], [7], [1, 3, 8], []]\n\n# TODO: flatten the list of lists into one list (two for in one line)\nflat = ___\n\n# TODO: print the list and the sum\n",
  "solution": "parcels = [[2, 5], [7], [1, 3, 8], []]\n\nflat = [x for p in parcels for x in p]\nprint(flat, sum(flat))\n",
  "stopnie": {
   "1": "parcels = [[2, 5], [7], [1, 3, 8], []]\n\n",
   "2": "parcels = [[2, 5], [7], [1, 3, 8], []]\n\n# TODO: flatten the list of lists into one list (two for in one line)\nflat = ___\n\n# TODO: print the list and the sum\n",
   "3": "parcels = [[2, 5], [7], [1, 3, 8], []]\n\nflat = [x for p in parcels for x in ___]\nprint(flat, ___)\n",
   "4": "parcels = [[2, 5], [7], [1, 3, 8], []]\n\n# first \"for each parcel p\", then \"for each x in this parcel\"\nflat = [x for p in ___ for x in p]\nprint(flat, ___(flat))\n"
  },
  "wynik": "[2, 5, 7, 1, 3, 8] 26\n"
 },
 "pz-comprehensions-09": {
  "title": "Sales by quarter, not by shop",
  "sytuacja": "<p>You have a sales table of three shops: each row is a shop, each column is a quarter. The finance director wants it the other way round: row = quarter, plus the total sales in each quarter.</p><p>Which quarter was the best?</p>",
  "dane": "list of lists <code>t</code> (3 shops × 4 quarters) in the starter code.",
  "odpowiedz": "the \"flipped\" table row by row and the list of quarter sums + a one-sentence conclusion.",
  "wniosek": "The last quarter was the best (25); the second and third came out the same (19 each).",
  "html": "<p>You have a sales table of three shops: each row is a shop, each column is a quarter. The finance director wants it the other way round: row = quarter, plus the total sales in each quarter.</p><p>Which quarter was the best?</p><p><b>Data:</b> list of lists <code>t</code> (3 shops × 4 quarters) in the starter code.</p><p><b>Answer:</b> the \"flipped\" table row by row and the list of quarter sums + a one-sentence conclusion.</p>",
  "starter": "t = [[5, 7, 6, 9], [3, 4, 4, 6], [8, 8, 9, 10]]\n\n# TODO: swap rows and columns: for each quarter k take the k-th element of each row\ntr = ___\n\n# TODO: print the new table row by row\n\n# TODO: print the list of sums for each quarter\n",
  "solution": "t = [[5, 7, 6, 9], [3, 4, 4, 6], [8, 8, 9, 10]]\n\ntr = [[w[k] for w in t] for k in range(4)]\nfor row in tr:\n    print(row)\nprint([sum(w) for w in tr])\n",
  "stopnie": {
   "1": "t = [[5, 7, 6, 9], [3, 4, 4, 6], [8, 8, 9, 10]]\n\n",
   "2": "t = [[5, 7, 6, 9], [3, 4, 4, 6], [8, 8, 9, 10]]\n\n# TODO: swap rows and columns: for each quarter k take the k-th element of each row\ntr = ___\n\n# TODO: print the new table row by row\n\n# TODO: print the list of sums for each quarter\n",
   "3": "t = [[5, 7, 6, 9], [3, 4, 4, 6], [8, 8, 9, 10]]\n\ntr = [[w[k] for w in t] for k in range(___)]\nfor row in tr:\n    print(row)\nprint([___ for w in tr])\n",
   "4": "t = [[5, 7, 6, 9], [3, 4, 4, 6], [8, 8, 9, 10]]\n\n# inside: the k-th element of each row w; outside: k = 0, 1, 2, 3\ntr = [[w[___] for w in t] for k in range(4)]\nfor row in tr:\n    print(___)\n# the sum of each row of the new table = the sum of the quarter\nprint([___(w) for w in tr])\n"
  },
  "wynik": "[5, 3, 8]\n[7, 4, 8]\n[6, 4, 9]\n[9, 6, 10]\n[16, 19, 19, 25]\n"
 },
 "pz-comprehensions-10": {
  "title": "A million numbers, little memory",
  "sytuacja": "<p>The office computer has little memory, and you must work out the sum of the squares of all numbers from <b>1 to 1 000 000</b>. A colleague says: \"make a list of all the squares and add them up\". You suspect it can be done without keeping a million numbers at once.</p><p>What is the sum, and does the list really take much more memory than \"handing out the numbers one by one\"?</p>",
  "dane": "none — the code itself creates the numbers from 1 to 1 000 000.",
  "odpowiedz": "the sum of squares and True/False \"does the list take more than 1000 times more bytes than the generator\" + a one-sentence conclusion.",
  "wniosek": "The sum is 333333833333500000; the list takes more than a thousand times more memory than the generator (True), so for the sum alone the list is not needed.",
  "html": "<p>The office computer has little memory, and you must work out the sum of the squares of all numbers from <b>1 to 1 000 000</b>. A colleague says: \"make a list of all the squares and add them up\". You suspect it can be done without keeping a million numbers at once.</p><p>What is the sum, and does the list really take much more memory than \"handing out the numbers one by one\"?</p><p><b>Data:</b> none — the code itself creates the numbers from 1 to 1 000 000.</p><p><b>Answer:</b> the sum of squares and True/False \"does the list take more than 1000 times more bytes than the generator\" + a one-sentence conclusion.</p>",
  "starter": "import sys\n# TODO: sum of squares of the numbers from 1 to 1 000 000 — without building a list (round brackets)\ntotal = ___\n\n# TODO: build a list of squares and a generator of squares; compare their size in bytes\n#   (sys.getsizeof) — is the list more than 1000 times bigger?\n",
  "solution": "import sys\ntotal = sum(x * x for x in range(1, 1_000_001))\nsquares = [x * x for x in range(1, 1_000_001)]\ngen = (x * x for x in range(1, 1_000_001))\nprint(total)\nprint(sys.getsizeof(squares) > 1000 * sys.getsizeof(gen))\n",
  "stopnie": {
   "1": "",
   "2": "import sys\n# TODO: sum of squares of the numbers from 1 to 1 000 000 — without building a list (round brackets)\ntotal = ___\n\n# TODO: build a list of squares and a generator of squares; compare their size in bytes\n#   (sys.getsizeof) — is the list more than 1000 times bigger?\n",
   "3": "import sys\ntotal = sum(x * x for x in range(1, 1_000_001))\nsquares = [x * x for x in range(1, 1_000_001)]\ngen = (___ for x in range(1, 1_000_001))\nprint(total)\nprint(sys.getsizeof(squares) > 1000 * sys.getsizeof(___))\n",
   "4": "import sys\n# round brackets in sum(...) = a generator: numbers handed out one by one\ntotal = ___(x * x for x in range(1, 1_000_001))\n# square brackets = a list (everything in memory at once)\nsquares = [x * x for x in range(1, ___)]\ngen = (x * x for x in range(1, 1_000_001))\nprint(total)\n# sys.getsizeof(object) = how many bytes it takes\nprint(sys.getsizeof(squares) > 1000 * sys.___(gen))\n"
  },
  "wynik": "333333833333500000\nTrue\n"
 }
});
