// EN — nakładka puli zadań (AUTOGENEROWANE: _dev/narzedzia/en/partie/pula.py zbuduj z partie/pula-*.txt). Nie edytować ręcznie.
Object.assign(window.EN_PULA = window.EN_PULA || {}, {
 "pz-funkcje-01": {
  "title": "Greeting in an app",
  "sytuacja": "<p>You are building a simple app: after login it should show a greeting with the user's name, e.g. \"Hi, Ola!\". The same piece of code should work for every name, without copying lines.</p><p>What will Ola and Tom see?</p>",
  "dane": "none — you pass the names \"Ola\" and \"Tom\" when you call the function.",
  "odpowiedz": "two greetings, each on a separate line + a one-sentence conclusion.",
  "wniosek": "One function handled both names: \"Hi, Ola!\" and \"Hi, Tom!\" — for the next person you just call it again.",
  "html": "<p>You are building a simple app: after login it should show a greeting with the user's name, e.g. \"Hi, Ola!\". The same piece of code should work for every name, without copying lines.</p><p>What will Ola and Tom see?</p><p><b>Data:</b> none — you pass the names \"Ola\" and \"Tom\" when you call the function.</p><p><b>Answer:</b> two greetings, each on a separate line + a one-sentence conclusion.</p>",
  "starter": "# TODO: a function greeting(name) that RETURNS the text \"Hi, <name>!\"\ndef greeting(name):\n    ___\n\n# TODO: call it for \"Ola\" and \"Tom\" and print the results\n",
  "solution": "def greeting(name):\n    # name is a parameter — a \"slot\" for the value given in the call\n    return \"Hi, \" + name + \"!\"\n\nprint(greeting(\"Ola\"))\nprint(greeting(\"Tom\"))\n",
  "stopnie": {
   "1": "",
   "2": "# TODO: a function greeting(name) that RETURNS the text \"Hi, <name>!\"\ndef greeting(name):\n    ___\n\n# TODO: call it for \"Ola\" and \"Tom\" and print the results\n",
   "3": "def greeting(name):\n    return \"Hi, \" + ___ + \"!\"\n\nprint(greeting(___))\nprint(___)\n",
   "4": "def greeting(name):\n    # return gives the result back to where the function was called\n    ___ \"Hi, \" + name + \"!\"\n\n# call: function name and the value in brackets\nprint(greeting(\"___\"))\nprint(greeting(\"Tom\"))\n"
  },
  "wynik": "Hi, Ola!\nHi, Tom!\n"
 },
 "pz-funkcje-02": {
  "title": "How many floor panels?",
  "sytuacja": "<p>You are renovating two rooms and buying floor panels. The first room is <b>4 × 3.5 m</b>, the second <b>5.2 × 4 m</b>. The shop asks for the total area.</p><p>How many square metres of panels do you need?</p>",
  "dane": "none — you pass the room sizes when you call the function.",
  "odpowiedz": "the area of each room and the sum, with 1 decimal place + a one-sentence conclusion.",
  "wniosek": "The rooms have 14.0 and 20.8 m², 34.8 m² in total — that is how many panels to buy (plus a margin for cutting).",
  "html": "<p>You are renovating two rooms and buying floor panels. The first room is <b>4 × 3.5 m</b>, the second <b>5.2 × 4 m</b>. The shop asks for the total area.</p><p>How many square metres of panels do you need?</p><p><b>Data:</b> none — you pass the room sizes when you call the function.</p><p><b>Answer:</b> the area of each room and the sum, with 1 decimal place + a one-sentence conclusion.</p>",
  "starter": "# TODO: a function area(a, b) that returns the area of a rectangle\ndef area(a, b):\n    ___\n\n# TODO: compute the area of both rooms and print them and the sum (1 decimal place)\n",
  "solution": "def area(a, b):\n    return a * b\n\np1 = area(4, 3.5)\np2 = area(5.2, 4)\nprint(f\"Room 1: {p1:.1f} m²\")\nprint(f\"Room 2: {p2:.1f} m²\")\nprint(f\"Total: {p1 + p2:.1f} m²\")\n",
  "stopnie": {
   "1": "",
   "2": "# TODO: a function area(a, b) that returns the area of a rectangle\ndef area(a, b):\n    ___\n\n# TODO: compute the area of both rooms and print them and the sum (1 decimal place)\n",
   "3": "def area(a, b):\n    return ___\n\np1 = area(4, 3.5)\np2 = area(___, ___)\nprint(f\"Room 1: {p1:.1f} m²\")\nprint(f\"Room 2: {p2:.1f} m²\")\nprint(f\"Total: {___:.1f} m²\")\n",
   "4": "def area(a, b):\n    # area of a rectangle = side times side\n    return a ___ b\n\np1 = area(4, ___)\np2 = area(5.2, 4)\nprint(f\"Room 1: {p1:.1f} m²\")\nprint(f\"Room 2: {___:.1f} m²\")\nprint(f\"Total: {p1 + p2:.1f} m²\")\n"
  },
  "wynik": "Room 1: 14.0 m²\nRoom 2: 20.8 m²\nTotal: 34.8 m²\n"
 },
 "pz-funkcje-03": {
  "title": "Why did it give None?",
  "sytuacja": "<p>A friend wrote a function that doubles a number — the screen shows the correct 42. But when he wants to add 1 to the result, the program crashes, and the variable with the result holds a strange <code>None</code>.</p><p>Show him the difference between a function that only <b>prints</b> and one that <b>returns</b> the result.</p>",
  "dane": "none — you call both functions for the number 21.",
  "odpowiedz": "the print from inside the first function, the values of <code>a</code> and <code>b</code> and <code>b + 1</code> + a one-sentence conclusion.",
  "wniosek": "The function without return only shows 42 on the screen and gives back None; the function with return gives back 42, so b + 1 gives 43.",
  "html": "<p>A friend wrote a function that doubles a number — the screen shows the correct 42. But when he wants to add 1 to the result, the program crashes, and the variable with the result holds a strange <code>None</code>.</p><p>Show him the difference between a function that only <b>prints</b> and one that <b>returns</b> the result.</p><p><b>Data:</b> none — you call both functions for the number 21.</p><p><b>Answer:</b> the print from inside the first function, the values of <code>a</code> and <code>b</code> and <code>b + 1</code> + a one-sentence conclusion.</p>",
  "starter": "# TODO: a function that only PRINTS x * 2\ndef double_print(x):\n    ___\n\n# TODO: a function that RETURNS x * 2\ndef double(x):\n    ___\n\n# TODO: a = double_print(21), b = double(21); print a, b and b + 1\n",
  "solution": "def double_print(x):\n    print(\"inside:\", x * 2)   # only a print on the screen\n\ndef double(x):\n    return x * 2                # the result goes back to where it was called\n\na = double_print(21)\nb = double(21)\nprint(\"a =\", a)\nprint(\"b =\", b)\nprint(b + 1)\n",
  "stopnie": {
   "1": "",
   "2": "# TODO: a function that only PRINTS x * 2\ndef double_print(x):\n    ___\n\n# TODO: a function that RETURNS x * 2\ndef double(x):\n    ___\n\n# TODO: a = double_print(21), b = double(21); print a, b and b + 1\n",
   "3": "def double_print(x):\n    print(\"inside:\", x * 2)\n\ndef double(x):\n    return ___\n\na = double_print(21)\nb = double(21)\nprint(\"a =\", ___)\nprint(\"b =\", b)\nprint(___)\n",
   "4": "def double_print(x):\n    # print only shows on the screen\n    ___(\"inside:\", x * 2)\n\ndef double(x):\n    # return gives the result back to where it was called\n    ___ x * 2\n\na = double_print(21)\nb = double(___)\nprint(\"a =\", a)\nprint(\"b =\", b)\nprint(b + ___)\n"
  },
  "wynik": "inside: 42\na = None\nb = 42\n43\n"
 },
 "pz-funkcje-04": {
  "title": "Normal and holiday discount",
  "sytuacja": "<p>In a game shop regular customers usually get <b>10% off</b>, but at holiday time the discount grows to <b>25%</b>. The cashier wants one function where the discount is given only when it differs from the usual one.</p><p>How much will a regular customer pay for a game costing <b>80 PLN</b> on a normal day, and how much at holiday time?</p>",
  "dane": "none — you pass the price and (sometimes) the discount when you call the function.",
  "odpowiedz": "two amounts with two decimal places: normal discount and holiday discount + a one-sentence conclusion.",
  "wniosek": "On a normal day the game costs 72.00 PLN, and at holiday time 60.00 PLN — I give the discount only when it differs from 10%.",
  "html": "<p>In a game shop regular customers usually get <b>10% off</b>, but at holiday time the discount grows to <b>25%</b>. The cashier wants one function where the discount is given only when it differs from the usual one.</p><p>How much will a regular customer pay for a game costing <b>80 PLN</b> on a normal day, and how much at holiday time?</p><p><b>Data:</b> none — you pass the price and (sometimes) the discount when you call the function.</p><p><b>Answer:</b> two amounts with two decimal places: normal discount and holiday discount + a one-sentence conclusion.</p>",
  "starter": "# TODO: a function price_after_discount(price, discount=0.1) — discount 10% by default (as a fraction)\ndef price_after_discount(price, discount=0.1):\n    ___\n\n# TODO: print the price after the normal discount and after a 25% discount (with two decimals)\n",
  "solution": "def price_after_discount(price, discount=0.1):\n    return price * (1 - discount)\n\nprint(f\"{price_after_discount(80):.2f}\")             # default discount 10%\nprint(f\"{price_after_discount(80, discount=0.25):.2f}\")  # discount given explicitly\n",
  "stopnie": {
   "1": "",
   "2": "# TODO: a function price_after_discount(price, discount=0.1) — discount 10% by default (as a fraction)\ndef price_after_discount(price, discount=0.1):\n    ___\n\n# TODO: print the price after the normal discount and after a 25% discount (with two decimals)\n",
   "3": "def price_after_discount(price, discount=0.1):\n    return price * (1 - ___)\n\nprint(f\"{price_after_discount(80):.2f}\")\nprint(f\"{price_after_discount(80, discount=___):.2f}\")\n",
   "4": "# discount=0.1 = default value (when you do not give a discount)\ndef price_after_discount(price, discount=___):\n    # price reduced by the discount: times (1 - discount)\n    return price * (1 - discount)\n\nprint(f\"{price_after_discount(___):.2f}\")\n# discount given explicitly by name\nprint(f\"{price_after_discount(80, ___=0.25):.2f}\")\n"
  },
  "wynik": "72.00\n60.00\n"
 },
 "pz-funkcje-05": {
  "title": "Summary of game scores",
  "sytuacja": "<p>You play a logic game and record the scores of your last five games. You want one function that gives the worst score, the best one and the mean at once — it will also be useful next week for new games.</p>",
  "dane": "the list <code>scores</code> in the starter code.",
  "odpowiedz": "minimum, maximum and mean (1 decimal place) + a one-sentence conclusion.",
  "wniosek": "My scores range from 4 to 19 points, 11.4 on average — there is room to improve.",
  "html": "<p>You play a logic game and record the scores of your last five games. You want one function that gives the worst score, the best one and the mean at once — it will also be useful next week for new games.</p><p><b>Data:</b> the list <code>scores</code> in the starter code.</p><p><b>Answer:</b> minimum, maximum and mean (1 decimal place) + a one-sentence conclusion.</p>",
  "starter": "scores = [12, 7, 19, 4, 15]\n\n# TODO: a function summarize(values) that returns the minimum, maximum and mean at once\ndef summarize(values):\n    ___\n\n# TODO: call it, unpack the result into three variables and print them\n",
  "solution": "scores = [12, 7, 19, 4, 15]\n\ndef summarize(values):\n    return min(values), max(values), sum(values) / len(values)\n\nmn, mx, avg = summarize(scores)\nprint(\"Min:\", mn, \"Max:\", mx)\nprint(f\"Mean: {avg:.1f}\")\n",
  "stopnie": {
   "1": "scores = [12, 7, 19, 4, 15]\n\n",
   "2": "scores = [12, 7, 19, 4, 15]\n\n# TODO: a function summarize(values) that returns the minimum, maximum and mean at once\ndef summarize(values):\n    ___\n\n# TODO: call it, unpack the result into three variables and print them\n",
   "3": "scores = [12, 7, 19, 4, 15]\n\ndef summarize(values):\n    return min(values), max(values), ___\n\nmn, mx, avg = summarize(___)\nprint(\"Min:\", mn, \"Max:\", mx)\nprint(f\"Mean: {avg:.1f}\")\n",
   "4": "scores = [12, 7, 19, 4, 15]\n\ndef summarize(values):\n    # several values after commas = the function returns them together\n    return ___(values), max(values), sum(values) / len(values)\n\n# three variables on the left = three returned values\nmn, mx, avg = summarize(scores)\nprint(\"Min:\", ___, \"Max:\", mx)\nprint(f\"Mean: {avg:___}\")\n"
  },
  "wynik": "Min: 4 Max: 19\nMean: 11.4\n"
 },
 "pz-funkcje-06": {
  "title": "Reduced or normal ticket?",
  "sytuacja": "<p>At the swimming pool a reduced ticket is for people <b>under 18</b>. People aged <b>15, 18 and 42</b> come to the ticket desk one after another. The cashier wants a function that says for an age: \"minor\" or \"adult\".</p><p>Who gets a reduced ticket?</p>",
  "dane": "none — you pass the age when you call the function.",
  "odpowiedz": "three lines: age and category + a one-sentence conclusion.",
  "wniosek": "Only the 15-year-old gets a reduced ticket; the person aged 18 is already an adult and pays the normal price.",
  "html": "<p>At the swimming pool a reduced ticket is for people <b>under 18</b>. People aged <b>15, 18 and 42</b> come to the ticket desk one after another. The cashier wants a function that says for an age: \"minor\" or \"adult\".</p><p>Who gets a reduced ticket?</p><p><b>Data:</b> none — you pass the age when you call the function.</p><p><b>Answer:</b> three lines: age and category + a one-sentence conclusion.</p>",
  "starter": "# TODO: a function age_category(age): under 18 → \"minor\", otherwise → \"adult\"\ndef age_category(age):\n    ___\n\n# TODO: print the age and category for 15, 18 and 42\n",
  "solution": "def age_category(age):\n    if age < 18:\n        return \"minor\"\n    return \"adult\"\n\nfor w in [15, 18, 42]:\n    print(w, age_category(w))\n",
  "stopnie": {
   "1": "",
   "2": "# TODO: a function age_category(age): under 18 → \"minor\", otherwise → \"adult\"\ndef age_category(age):\n    ___\n\n# TODO: print the age and category for 15, 18 and 42\n",
   "3": "def age_category(age):\n    if age < ___:\n        return \"minor\"\n    return ___\n\nfor w in [15, 18, 42]:\n    print(w, ___)\n",
   "4": "def age_category(age):\n    # return ends the function — the following lines will not run\n    if age < 18:\n        ___ \"minor\"\n    return \"adult\"\n\nfor w in [15, 18, ___]:\n    print(w, age_category(___))\n"
  },
  "wynik": "15 minor\n18 adult\n42 adult\n"
 },
 "pz-funkcje-07": {
  "title": "TV screen in centimetres",
  "sytuacja": "<p>You are choosing a TV and a laptop, but shops give the diagonal in inches: <b>10, 15.6 and 27</b> inches. You think in centimetres (1 inch = 2.54 cm). A short one-line function for converting is enough.</p><p>How many centimetres is that?</p>",
  "dane": "none — you pass the lengths in inches when you call the function.",
  "odpowiedz": "three lines like <code>10 inches = 25.4 cm</code> (1 decimal place) + a one-sentence conclusion.",
  "wniosek": "A 15.6-inch screen has a 39.6 cm diagonal, and 27 inches is already 68.6 cm.",
  "html": "<p>You are choosing a TV and a laptop, but shops give the diagonal in inches: <b>10, 15.6 and 27</b> inches. You think in centimetres (1 inch = 2.54 cm). A short one-line function for converting is enough.</p><p>How many centimetres is that?</p><p><b>Data:</b> none — you pass the lengths in inches when you call the function.</p><p><b>Answer:</b> three lines like <code>10 inches = 25.4 cm</code> (1 decimal place) + a one-sentence conclusion.</p>",
  "starter": "# TODO: a one-line function (lambda) converting inches to centimetres\ninch_to_cm = ___\n\n# TODO: print the conversion for 10, 15.6 and 27 inches\n",
  "solution": "inch_to_cm = lambda x: x * 2.54\nfor c in [10, 15.6, 27]:\n    print(f\"{c} inches = {inch_to_cm(c):.1f} cm\")\n",
  "stopnie": {
   "1": "",
   "2": "# TODO: a one-line function (lambda) converting inches to centimetres\ninch_to_cm = ___\n\n# TODO: print the conversion for 10, 15.6 and 27 inches\n",
   "3": "inch_to_cm = lambda x: ___\nfor c in [10, 15.6, 27]:\n    print(f\"{c} inches = {___:.1f} cm\")\n",
   "4": "# lambda argument: result\ninch_to_cm = ___ x: x * 2.54\nfor c in [10, 15.6, ___]:\n    print(f\"{c} inches = {inch_to_cm(___):.1f} cm\")\n"
  },
  "wynik": "10 inches = 25.4 cm\n15.6 inches = 39.6 cm\n27 inches = 68.6 cm\n"
 },
 "pz-funkcje-08": {
  "title": "What is cheapest, what pays off most?",
  "sytuacja": "<p>You run a small shop with computer accessories. For each product you know the price and the number of units sold. The boss asks two questions: what do the products look like from the cheapest, and which one brought the most money (price × units)?</p>",
  "dane": "the list of tuples <code>products</code> (name, price, units sold) in the starter code.",
  "odpowiedz": "names from the cheapest, then products from the highest revenue with the amount + a one-sentence conclusion for the boss.",
  "wniosek": "The most expensive monitor sold least often and still brought the most — 10788 PLN; the cheapest cable gave the least (5700 PLN).",
  "html": "<p>You run a small shop with computer accessories. For each product you know the price and the number of units sold. The boss asks two questions: what do the products look like from the cheapest, and which one brought the most money (price × units)?</p><p><b>Data:</b> the list of tuples <code>products</code> (name, price, units sold) in the starter code.</p><p><b>Answer:</b> names from the cheapest, then products from the highest revenue with the amount + a one-sentence conclusion for the boss.</p>",
  "starter": "products = [(\"mouse\", 59, 120), (\"keyboard\", 149, 45), (\"monitor\", 899, 12), (\"cable\", 19, 300)]\n\n# TODO: sort by price (second element of the tuple) and print only the names\nby_price = ___\n\n# TODO: sort by revenue (price × units) from the highest and print the name with the revenue\n",
  "solution": "products = [(\"mouse\", 59, 120), (\"keyboard\", 149, 45), (\"monitor\", 899, 12), (\"cable\", 19, 300)]\n\nby_price = sorted(products, key=lambda p: p[1])\nprint([p[0] for p in by_price])\nby_revenue = sorted(products, key=lambda p: p[1] * p[2], reverse=True)\nfor name, price, units in by_revenue:\n    print(name, price * units)\n",
  "stopnie": {
   "1": "products = [(\"mouse\", 59, 120), (\"keyboard\", 149, 45), (\"monitor\", 899, 12), (\"cable\", 19, 300)]\n\n",
   "2": "products = [(\"mouse\", 59, 120), (\"keyboard\", 149, 45), (\"monitor\", 899, 12), (\"cable\", 19, 300)]\n\n# TODO: sort by price (second element of the tuple) and print only the names\nby_price = ___\n\n# TODO: sort by revenue (price × units) from the highest and print the name with the revenue\n",
   "3": "products = [(\"mouse\", 59, 120), (\"keyboard\", 149, 45), (\"monitor\", 899, 12), (\"cable\", 19, 300)]\n\nby_price = sorted(products, key=lambda p: ___)\nprint([p[0] for p in by_price])\nby_revenue = sorted(products, key=lambda p: ___, reverse=True)\nfor name, price, units in by_revenue:\n    print(name, ___)\n",
   "4": "products = [(\"mouse\", 59, 120), (\"keyboard\", 149, 45), (\"monitor\", 899, 12), (\"cable\", 19, 300)]\n\n# key=lambda p: p[1] — sort by price (position 1 in the tuple)\nby_price = sorted(products, key=lambda p: p[___])\n# p[0] = product name\nprint([p[___] for p in by_price])\n# revenue = price × units; reverse=True = from the highest\nby_revenue = sorted(products, key=lambda p: p[1] * p[___], reverse=True)\nfor name, price, units in by_revenue:\n    print(name, price * ___)\n"
  },
  "wynik": "['cable', 'mouse', 'keyboard', 'monitor']\nmonitor 10788\nmouse 7080\nkeyboard 6705\ncable 5700\n"
 },
 "pz-funkcje-09": {
  "title": "Grade outside the scale",
  "sytuacja": "<p>Someone entered the grades <b>4, 7, 2.5 and 1</b> into the electronic school register. The school uses a scale from 1 to 6, and a grade of 2 or higher is a pass. A seven simply does not exist on this scale.</p><p>How do you describe each of these grades so that the program does not let a wrong entry through?</p>",
  "dane": "none — you pass the grades when you call the function.",
  "odpowiedz": "each grade with a description (pass / fail / outside the scale) + a one-sentence conclusion.",
  "wniosek": "Grade 7 is outside the scale and must be corrected in the register; 4 and 2.5 are a pass, and 1 is a fail.",
  "html": "<p>Someone entered the grades <b>4, 7, 2.5 and 1</b> into the electronic school register. The school uses a scale from 1 to 6, and a grade of 2 or higher is a pass. A seven simply does not exist on this scale.</p><p>How do you describe each of these grades so that the program does not let a wrong entry through?</p><p><b>Data:</b> none — you pass the grades when you call the function.</p><p><b>Answer:</b> each grade with a description (pass / fail / outside the scale) + a one-sentence conclusion.</p>",
  "starter": "# TODO: a function describe_grade(o): outside 1–6 → \"grade outside the scale\",\n#   2 or higher → \"pass\", otherwise → \"fail\"\ndef describe_grade(o):\n    ___\n\n# TODO: print the description for 4, 7, 2.5 and 1\n",
  "solution": "def describe_grade(o):\n    if not 1 <= o <= 6:            # \"from 1 to 6\" written in one comparison\n        return \"grade outside the scale\"\n    return \"pass\" if o >= 2 else \"fail\"\n\nfor o in [4, 7, 2.5, 1]:\n    print(o, describe_grade(o))\n",
  "stopnie": {
   "1": "",
   "2": "# TODO: a function describe_grade(o): outside 1–6 → \"grade outside the scale\",\n#   2 or higher → \"pass\", otherwise → \"fail\"\ndef describe_grade(o):\n    ___\n\n# TODO: print the description for 4, 7, 2.5 and 1\n",
   "3": "def describe_grade(o):\n    if not 1 <= o <= ___:\n        return \"grade outside the scale\"\n    return \"pass\" if ___ else \"fail\"\n\nfor o in [4, 7, 2.5, 1]:\n    print(o, describe_grade(o))\n",
   "4": "def describe_grade(o):\n    # 1 <= o <= 6 = \"from 1 to 6\"; not = negation (so outside the scale)\n    if ___ 1 <= o <= 6:\n        return \"grade outside the scale\"\n    # A if condition else B\n    return \"pass\" if o >= ___ else \"fail\"\n\nfor o in [4, 7, 2.5, 1]:\n    print(o, ___(o))\n"
  },
  "wynik": "4 pass\n7 grade outside the scale\n2.5 pass\n1 fail\n"
 },
 "pz-funkcje-10": {
  "title": "Route description in an app",
  "sytuacja": "<p>A commuting app shows routes like \"Gdansk → Sopot: 12 km (bus)\". People travel by bus most often, so this mode should be the default. The second route — from Wrzeszcz to Oliwa, 4.5 km by bike — comes from a form with the fields in a different order.</p><p>What will both descriptions look like?</p>",
  "dane": "none — you pass the route data when you call the function.",
  "odpowiedz": "two route descriptions, each on a separate line + a one-sentence conclusion.",
  "wniosek": "The first route is 12 km by bus (the default), the second 4.5 km by bike — thanks to argument names, the order of the form fields does not matter.",
  "html": "<p>A commuting app shows routes like \"Gdansk → Sopot: 12 km (bus)\". People travel by bus most often, so this mode should be the default. The second route — from Wrzeszcz to Oliwa, 4.5 km by bike — comes from a form with the fields in a different order.</p><p>What will both descriptions look like?</p><p><b>Data:</b> none — you pass the route data when you call the function.</p><p><b>Answer:</b> two route descriptions, each on a separate line + a one-sentence conclusion.</p>",
  "starter": "# TODO: a function describe(start, end, km, mode=\"bus\") returning e.g.\n#   \"Gdansk → Sopot: 12 km (bus)\"\ndef describe(start, end, km, mode=\"bus\"):\n    ___\n\n# TODO: call it in order for Gdansk, Sopot, 12\n\n# TODO: call it with argument names in a different order:\n#   km=4.5, mode=\"bike\", end=\"Oliwa\", start=\"Wrzeszcz\"\n",
  "solution": "def describe(start, end, km, mode=\"bus\"):\n    return f\"{start} → {end}: {km} km ({mode})\"\n\nprint(describe(\"Gdansk\", \"Sopot\", 12))\nprint(describe(km=4.5, mode=\"bike\", end=\"Oliwa\", start=\"Wrzeszcz\"))\n",
  "stopnie": {
   "1": "",
   "2": "# TODO: a function describe(start, end, km, mode=\"bus\") returning e.g.\n#   \"Gdansk → Sopot: 12 km (bus)\"\ndef describe(start, end, km, mode=\"bus\"):\n    ___\n\n# TODO: call it in order for Gdansk, Sopot, 12\n\n# TODO: call it with argument names in a different order:\n#   km=4.5, mode=\"bike\", end=\"Oliwa\", start=\"Wrzeszcz\"\n",
   "3": "def describe(start, end, km, mode=\"bus\"):\n    return f\"{start} → {end}: {km} km ({___})\"\n\nprint(describe(\"Gdansk\", \"Sopot\", ___))\nprint(describe(km=4.5, mode=___, end=\"Oliwa\", start=\"Wrzeszcz\"))\n",
   "4": "def describe(start, end, km, mode=\"bus\"):\n    # f-string: values in curly braces\n    return f\"{start} → {___}: {km} km ({mode})\"\n\n# in order: start, end, km (default mode)\nprint(describe(\"Gdansk\", \"___\", 12))\n# name=value — any order\nprint(describe(km=4.5, mode=\"bike\", ___=\"Oliwa\", start=\"Wrzeszcz\"))\n"
  },
  "wynik": "Gdansk → Sopot: 12 km (bus)\nWrzeszcz → Oliwa: 4.5 km (bike)\n"
 },
 "pz-funkcje-11": {
  "title": "Mean of any number of grades",
  "sytuacja": "<p>Sometimes you have two grades in a subject, sometimes four, and sometimes none yet. You want one function for the mean, where you give the grades separated by commas — however many there are. When there are no grades, the function should return <code>None</code> instead of crashing.</p><p>What is the mean of (4, 5), of (3, 4, 5, 6) and of nothing?</p>",
  "dane": "none — you pass the grades when you call the function.",
  "odpowiedz": "three lines: two means and None + a one-sentence conclusion.",
  "wniosek": "Both means are 4.5, even though there were two and four grades; with no grades the function politely returns None instead of a division by zero error.",
  "html": "<p>Sometimes you have two grades in a subject, sometimes four, and sometimes none yet. You want one function for the mean, where you give the grades separated by commas — however many there are. When there are no grades, the function should return <code>None</code> instead of crashing.</p><p>What is the mean of (4, 5), of (3, 4, 5, 6) and of nothing?</p><p><b>Data:</b> none — you pass the grades when you call the function.</p><p><b>Answer:</b> three lines: two means and None + a one-sentence conclusion.</p>",
  "starter": "# TODO: a function mean(*grades) — the asterisk collects all given numbers;\n#   with no grades it returns None, otherwise the mean\ndef mean(*grades):\n    ___\n\n# TODO: print mean(4, 5), mean(3, 4, 5, 6) and mean()\n",
  "solution": "def mean(*grades):\n    if len(grades) == 0:\n        return None\n    return sum(grades) / len(grades)\n\nprint(mean(4, 5))\nprint(mean(3, 4, 5, 6))\nprint(mean())\n",
  "stopnie": {
   "1": "",
   "2": "# TODO: a function mean(*grades) — the asterisk collects all given numbers;\n#   with no grades it returns None, otherwise the mean\ndef mean(*grades):\n    ___\n\n# TODO: print mean(4, 5), mean(3, 4, 5, 6) and mean()\n",
   "3": "def mean(*grades):\n    if len(grades) == ___:\n        return None\n    return ___\n\nprint(mean(4, 5))\nprint(mean(3, 4, 5, 6))\nprint(mean())\n",
   "4": "# *grades = all given numbers go into one tuple\ndef mean(*___):\n    if len(grades) == 0:\n        # None = \"no result\"\n        return ___\n    return sum(grades) / ___(grades)\n\nprint(mean(4, 5))\nprint(mean(3, 4, 5, 6))\nprint(___())\n"
  },
  "wynik": "4.5\n4.5\nNone\n"
 },
 "pz-funkcje-12": {
  "title": "Prices in grosz for the till",
  "sytuacja": "<p>The new cash register accepts prices only in <b>grosz</b> (whole numbers; 1 PLN = 100 grosz). On top of that, the manager wants a separate list of products more expensive than <b>10 PLN</b> — for the shelf with security tags.</p><p>What do both lists look like?</p>",
  "dane": "the list <code>prices</code> (PLN) in the starter code.",
  "odpowiedz": "a list of prices in grosz and a list of prices above 10 PLN + a one-sentence conclusion.",
  "wniosek": "The till will get [1299, 450, 3000, 725, 5500] grosz, and three products go to the protected shelf: for 12.99, 30.0 and 55.0 PLN.",
  "html": "<p>The new cash register accepts prices only in <b>grosz</b> (whole numbers; 1 PLN = 100 grosz). On top of that, the manager wants a separate list of products more expensive than <b>10 PLN</b> — for the shelf with security tags.</p><p>What do both lists look like?</p><p><b>Data:</b> the list <code>prices</code> (PLN) in the starter code.</p><p><b>Answer:</b> a list of prices in grosz and a list of prices above 10 PLN + a one-sentence conclusion.</p>",
  "starter": "prices = [12.99, 4.5, 30.0, 7.25, 55.0]\n\n# TODO: turn each price into grosz (× 100, rounded) — map with a lambda, result as a list\nin_grosz = ___\n\n# TODO: keep only prices above 10 PLN — filter with a lambda, result as a list\n\n# TODO: print both lists\n",
  "solution": "prices = [12.99, 4.5, 30.0, 7.25, 55.0]\n\nin_grosz = list(map(lambda c: round(c * 100), prices))\nexpensive = list(filter(lambda c: c > 10, prices))\nprint(in_grosz)\nprint(expensive)\n",
  "stopnie": {
   "1": "prices = [12.99, 4.5, 30.0, 7.25, 55.0]\n\n",
   "2": "prices = [12.99, 4.5, 30.0, 7.25, 55.0]\n\n# TODO: turn each price into grosz (× 100, rounded) — map with a lambda, result as a list\nin_grosz = ___\n\n# TODO: keep only prices above 10 PLN — filter with a lambda, result as a list\n\n# TODO: print both lists\n",
   "3": "prices = [12.99, 4.5, 30.0, 7.25, 55.0]\n\nin_grosz = list(map(lambda c: ___, prices))\nexpensive = list(filter(lambda c: ___, prices))\nprint(in_grosz)\nprint(expensive)\n",
   "4": "prices = [12.99, 4.5, 30.0, 7.25, 55.0]\n\n# map(function, list) = apply the function to every element\nin_grosz = list(___(lambda c: round(c * 100), prices))\n# filter(condition, list) = keep the elements for which the condition is true\nexpensive = list(filter(lambda c: c > ___, prices))\nprint(in_grosz)\nprint(___)\n"
  },
  "wynik": "[1299, 450, 3000, 725, 5500]\n[12.99, 30.0, 55.0]\n"
 },
 "pz-funkcje-13": {
  "title": "One function, different summaries",
  "sytuacja": "<p>The boss sometimes asks for the sum of the measurements, sometimes for the largest one, and sometimes for the range (largest minus smallest). Instead of three separate functions you write one, to which you pass the data and the \"way of counting\".</p><p>What are these three summaries for today's measurements?</p>",
  "dane": "the list <code>data</code> (measurements) in the starter code.",
  "odpowiedz": "three numbers: sum, maximum and range + a one-sentence conclusion.",
  "wniosek": "The sum of the measurements is 108, the largest is 42, and the range is 38 — one function computed all three.",
  "html": "<p>The boss sometimes asks for the sum of the measurements, sometimes for the largest one, and sometimes for the range (largest minus smallest). Instead of three separate functions you write one, to which you pass the data and the \"way of counting\".</p><p>What are these three summaries for today's measurements?</p><p><b>Data:</b> the list <code>data</code> (measurements) in the starter code.</p><p><b>Answer:</b> three numbers: sum, maximum and range + a one-sentence conclusion.</p>",
  "starter": "data = [4, 8, 15, 16, 23, 42]\n\n# TODO: a function summarize(values, measure) that returns measure(values)\ndef summarize(values, measure):\n    ___\n\n# TODO: print the result for sum, for max and for a lambda computing max - min\n",
  "solution": "data = [4, 8, 15, 16, 23, 42]\n\ndef summarize(values, measure):\n    return measure(values)\n\nprint(summarize(data, sum))\nprint(summarize(data, max))\nprint(summarize(data, lambda x: max(x) - min(x)))\n",
  "stopnie": {
   "1": "data = [4, 8, 15, 16, 23, 42]\n\n",
   "2": "data = [4, 8, 15, 16, 23, 42]\n\n# TODO: a function summarize(values, measure) that returns measure(values)\ndef summarize(values, measure):\n    ___\n\n# TODO: print the result for sum, for max and for a lambda computing max - min\n",
   "3": "data = [4, 8, 15, 16, 23, 42]\n\ndef summarize(values, measure):\n    return ___\n\nprint(summarize(data, sum))\nprint(summarize(data, ___))\nprint(summarize(data, lambda x: ___))\n",
   "4": "data = [4, 8, 15, 16, 23, 42]\n\ndef summarize(values, measure):\n    # measure is a function — we call it like any other\n    return ___(values)\n\n# we pass a function WITHOUT brackets (just the name)\nprint(summarize(data, ___))\nprint(summarize(data, max))\nprint(summarize(data, lambda x: max(x) - ___(x)))\n"
  },
  "wynik": "108\n42\n38\n"
 },
 "pz-funkcje-14": {
  "title": "Which server response time is suspicious?",
  "sytuacja": "<p>An administrator measures server response times (ms). They are usually similar, but sometimes one jumps out. He wants two functions: one that says for each time how many standard deviations it is from the mean (z-score), and another that returns suspicious times — where |z| is greater than <b>2</b>.</p><p>Which times are suspicious?</p>",
  "dane": "the list <code>times</code> (ms) in the starter code; formula: z = (x − mean) / deviation, deviation = √(Σ(x − mean)² / n).",
  "odpowiedz": "a list of z-scores rounded to 2 places and a list of suspicious times + a one-sentence conclusion.",
  "wniosek": "Only the time 410 ms is suspicious (z = 2.23); the others lie close to the mean (z from -0.52 to -0.38).",
  "html": "<p>An administrator measures server response times (ms). They are usually similar, but sometimes one jumps out. He wants two functions: one that says for each time how many standard deviations it is from the mean (z-score), and another that returns suspicious times — where |z| is greater than <b>2</b>.</p><p>Which times are suspicious?</p><p><b>Data:</b> the list <code>times</code> (ms) in the starter code; formula: z = (x − mean) / deviation, deviation = √(Σ(x − mean)² / n).</p><p><b>Answer:</b> a list of z-scores rounded to 2 places and a list of suspicious times + a one-sentence conclusion.</p>",
  "starter": "times = [120, 135, 128, 410, 131, 126]\n\n# TODO: a function zscore(values): mean, standard deviation (formula in the task) and a list of z-scores\ndef zscore(values):\n    ___\n\n# TODO: a function anomalies(values, threshold=2): values for which |z| > threshold\ndef anomalies(values, threshold=2):\n    ___\n\n# TODO: print the z-scores rounded to 2 places and the list of anomalies\n",
  "solution": "times = [120, 135, 128, 410, 131, 126]\n\ndef zscore(values):\n    n = len(values)\n    avg = sum(values) / n\n    std = (sum((x - avg) ** 2 for x in values) / n) ** 0.5\n    return [(x - avg) / std for x in values]\n\ndef anomalies(values, threshold=2):\n    return [x for x, z in zip(values, zscore(values)) if abs(z) > threshold]\n\nprint([round(z, 2) for z in zscore(times)])\nprint(anomalies(times))\n",
  "stopnie": {
   "1": "times = [120, 135, 128, 410, 131, 126]\n\n",
   "2": "times = [120, 135, 128, 410, 131, 126]\n\n# TODO: a function zscore(values): mean, standard deviation (formula in the task) and a list of z-scores\ndef zscore(values):\n    ___\n\n# TODO: a function anomalies(values, threshold=2): values for which |z| > threshold\ndef anomalies(values, threshold=2):\n    ___\n\n# TODO: print the z-scores rounded to 2 places and the list of anomalies\n",
   "3": "times = [120, 135, 128, 410, 131, 126]\n\ndef zscore(values):\n    n = len(values)\n    avg = sum(values) / n\n    std = (sum((x - avg) ** 2 for x in values) / n) ** 0.5\n    return [___ for x in values]\n\ndef anomalies(values, threshold=2):\n    return [x for x, z in zip(values, zscore(values)) if ___]\n\nprint([round(z, 2) for z in zscore(times)])\nprint(anomalies(times))\n",
   "4": "times = [120, 135, 128, 410, 131, 126]\n\ndef zscore(values):\n    n = len(values)\n    avg = sum(values) / ___\n    # square root of the mean of squared deviations: ** 0.5 = square root\n    std = (sum((x - avg) ** 2 for x in values) / n) ** ___\n    # z = (x - mean) / deviation\n    return [(x - avg) / ___ for x in values]\n\ndef anomalies(values, threshold=2):\n    # abs(z) = the value without the minus\n    return [x for x, z in zip(values, zscore(values)) if ___(z) > threshold]\n\nprint([round(z, ___) for z in zscore(times)])\nprint(anomalies(times))\n"
  },
  "wynik": "[-0.52, -0.38, -0.45, 2.23, -0.42, -0.47]\n[410]\n"
 },
 "pz-funkcje-15": {
  "title": "In how many ways can you line up 5 people?",
  "sytuacja": "<p>A photographer lines up 5 people in a row for a photo and wonders in how many ways it can be done — that is <b>5!</b> (5 · 4 · 3 · 2 · 1). By the way: how many different codes do 10 on/off switches give, i.e. <b>2 to the power of 10</b>?</p><p>Compute both results with functions that call themselves for a smaller number, and check the factorial with a ready-made function.</p>",
  "dane": "none — you pass the numbers 5, 2 and 10 when you call the functions.",
  "odpowiedz": "one line: 5!, 2¹⁰ and True/False \"does the factorial match math.factorial\" + a one-sentence conclusion.",
  "wniosek": "5 people can be lined up in 120 ways, and 10 switches give 1024 codes; the factorial matches the ready-made function (True).",
  "html": "<p>A photographer lines up 5 people in a row for a photo and wonders in how many ways it can be done — that is <b>5!</b> (5 · 4 · 3 · 2 · 1). By the way: how many different codes do 10 on/off switches give, i.e. <b>2 to the power of 10</b>?</p><p>Compute both results with functions that call themselves for a smaller number, and check the factorial with a ready-made function.</p><p><b>Data:</b> none — you pass the numbers 5, 2 and 10 when you call the functions.</p><p><b>Answer:</b> one line: 5!, 2¹⁰ and True/False \"does the factorial match math.factorial\" + a one-sentence conclusion.</p>",
  "starter": "import math\n\n# TODO: fact(n): for n < 2 returns 1, otherwise n * fact(n - 1)\ndef fact(n):\n    ___\n\n# TODO: power(a, n): for n == 0 returns 1, otherwise a * power(a, n - 1)\ndef power(a, n):\n    ___\n\n# TODO: print fact(5), power(2, 10) and the comparison with math.factorial(5)\n",
  "solution": "import math\n\ndef fact(n):\n    # stop condition: 0! = 1! = 1\n    if n < 2:\n        return 1\n    # n! = n · (n - 1)!\n    result = n * fact(n - 1)\n    return result\n\ndef power(a, n):\n    if n == 0:\n        return 1\n    return a * power(a, n - 1)\n\nprint(fact(5), power(2, 10), fact(5) == math.factorial(5))\n",
  "stopnie": {
   "1": "",
   "2": "import math\n\n# TODO: fact(n): for n < 2 returns 1, otherwise n * fact(n - 1)\ndef fact(n):\n    ___\n\n# TODO: power(a, n): for n == 0 returns 1, otherwise a * power(a, n - 1)\ndef power(a, n):\n    ___\n\n# TODO: print fact(5), power(2, 10) and the comparison with math.factorial(5)\n",
   "3": "import math\n\ndef fact(n):\n    if n < 2:\n        return 1\n    result = n * fact(___)\n    return result\n\ndef power(a, n):\n    if n == ___:\n        return 1\n    return a * ___\n\nprint(fact(5), power(2, 10), fact(5) == math.factorial(5))\n",
   "4": "import math\n\ndef fact(n):\n    # stop condition: 0! = 1! = 1\n    if n < ___:\n        return 1\n    # n! = n · (n - 1)! — the function calls itself for a smaller number\n    result = n * ___(n - 1)\n    return result\n\ndef power(a, n):\n    if n == 0:\n        return ___\n    return a * power(a, n - ___)\n\nprint(fact(5), power(2, 10), fact(5) == math.___(5))\n"
  },
  "wynik": "120 1024 True\n"
 },
 "pz-funkcje-16": {
  "title": "Fibonacci with and without memory",
  "sytuacja": "<p>A friend computes the 20th term of the Fibonacci sequence (each term is the sum of the two previous ones) with a function that calls itself — and wonders why it takes so long. You suspect the function keeps computing the same things over and over.</p><p>How many times is the function called without memory, and how many times when it remembers results already computed?</p>",
  "dane": "none — you compute term number 20.",
  "odpowiedz": "two lines: the result and the number of calls without memory, the result and the number of calls with memory + a one-sentence conclusion.",
  "wniosek": "Both ways give 6765, but without memory the function is called 21891 times, and with memory only 39.",
  "html": "<p>A friend computes the 20th term of the Fibonacci sequence (each term is the sum of the two previous ones) with a function that calls itself — and wonders why it takes so long. You suspect the function keeps computing the same things over and over.</p><p>How many times is the function called without memory, and how many times when it remembers results already computed?</p><p><b>Data:</b> none — you compute term number 20.</p><p><b>Answer:</b> two lines: the result and the number of calls without memory, the result and the number of calls with memory + a one-sentence conclusion.</p>",
  "starter": "counter = 0\n# TODO: fib(n) without memory: increase the global counter; n < 2 → n, otherwise fib(n-1) + fib(n-2)\ndef fib(n):\n    global counter\n    ___\n\nprint(fib(20), counter)\n\ncounter = 0\n# TODO: fib_memo(n, memo): as above, but first check the dictionary memo,\n#   and save the new result in it\ndef fib_memo(n, memo):\n    global counter\n    ___\n\nprint(fib_memo(20, {}), counter)\n",
  "solution": "counter = 0\ndef fib(n):\n    global counter\n    counter += 1\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\n\nprint(fib(20), counter)\n\ncounter = 0\ndef fib_memo(n, memo):\n    global counter\n    counter += 1\n    if n in memo:\n        return memo[n]\n    result = n if n < 2 else fib_memo(n - 1, memo) + fib_memo(n - 2, memo)\n    memo[n] = result\n    return result\n\nprint(fib_memo(20, {}), counter)\n",
  "stopnie": {
   "1": "",
   "2": "counter = 0\n# TODO: fib(n) without memory: increase the global counter; n < 2 → n, otherwise fib(n-1) + fib(n-2)\ndef fib(n):\n    global counter\n    ___\n\nprint(fib(20), counter)\n\ncounter = 0\n# TODO: fib_memo(n, memo): as above, but first check the dictionary memo,\n#   and save the new result in it\ndef fib_memo(n, memo):\n    global counter\n    ___\n\nprint(fib_memo(20, {}), counter)\n",
   "3": "counter = 0\ndef fib(n):\n    global counter\n    counter += 1\n    return n if n < 2 else ___\n\nprint(fib(20), counter)\n\ncounter = 0\ndef fib_memo(n, memo):\n    global counter\n    counter += 1\n    if n in memo:\n        return ___\n    result = n if n < 2 else fib_memo(n - 1, memo) + fib_memo(n - 2, memo)\n    memo[n] = ___\n    return result\n\nprint(fib_memo(20, {}), counter)\n",
   "4": "counter = 0\ndef fib(n):\n    # global = we change the counter from outside the function\n    global counter\n    counter += 1\n    return n if n < 2 else fib(n - 1) + fib(n - ___)\n\nprint(fib(20), counter)\n\ncounter = 0\ndef fib_memo(n, memo):\n    global counter\n    counter += 1\n    # if we already computed it — return the result from memory\n    if n ___ memo:\n        return memo[n]\n    result = n if n < 2 else fib_memo(n - 1, memo) + fib_memo(n - 2, ___)\n    # save the new result in the dictionary\n    memo[___] = result\n    return result\n\nprint(fib_memo(20, {}), counter)\n"
  },
  "wynik": "6765 21891\n6765 39\n"
 }
});
