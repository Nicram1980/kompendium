// EN — nakładka puli zadań (AUTOGENEROWANE: _dev/narzedzia/en/partie/pula.py zbuduj z partie/pula-*.txt). Nie edytować ręcznie.
Object.assign(window.EN_PULA = window.EN_PULA || {}, {
 "pz-py-podstawy-01": {
  "title": "Coffee for the team with a discount",
  "sytuacja": "<p>You buy <b>4 coffees</b> for the team, each for <b>12.50 PLN</b>. Today the café gives <b>10% off</b>.</p><p>How much will you pay and how much will you save thanks to the discount?</p>",
  "dane": "variables <code>price</code>, <code>quantity</code> and <code>discount_pct</code> (percent) in the starter code.",
  "odpowiedz": "three amounts with two decimal places: without discount, savings and amount to pay + a one-sentence conclusion.",
  "wniosek": "For 4 coffees I will pay 45.00 PLN instead of 50.00 PLN — the discount saves 5.00 PLN.",
  "html": "<p>You buy <b>4 coffees</b> for the team, each for <b>12.50 PLN</b>. Today the café gives <b>10% off</b>.</p><p>How much will you pay and how much will you save thanks to the discount?</p><p><b>Data:</b> variables <code>price</code>, <code>quantity</code> and <code>discount_pct</code> (percent) in the starter code.</p><p><b>Answer:</b> three amounts with two decimal places: without discount, savings and amount to pay + a one-sentence conclusion.</p>",
  "starter": "price = 12.5\nquantity = 4\ndiscount_pct = 10\n\n# TODO: how much do the coffees cost without the discount?\ngross = ___\n\n# TODO: how many PLN is the discount? (percent = \"per hundred\")\n\n# TODO: how much is left to pay?\n\n# TODO: print three amounts with two decimal places\n",
  "solution": "price = 12.5\nquantity = 4\ndiscount_pct = 10\n\n# 1. amount without the discount\ngross = price * quantity\n# 2. how many PLN the discount gives\ndiscount_amount = gross * discount_pct / 100\n# 3. how much we really pay\nto_pay = gross - discount_amount\n# 4. print with two decimal places\nprint(f\"Without discount: {gross:.2f} PLN\")\nprint(f\"You save: {discount_amount:.2f} PLN\")\nprint(f\"To pay: {to_pay:.2f} PLN\")\n",
  "stopnie": {
   "1": "price = 12.5\nquantity = 4\ndiscount_pct = 10\n\n",
   "2": "price = 12.5\nquantity = 4\ndiscount_pct = 10\n\n# TODO: how much do the coffees cost without the discount?\ngross = ___\n\n# TODO: how many PLN is the discount? (percent = \"per hundred\")\n\n# TODO: how much is left to pay?\n\n# TODO: print three amounts with two decimal places\n",
   "3": "price = 12.5\nquantity = 4\ndiscount_pct = 10\n\ngross = price * quantity\ndiscount_amount = gross * ___ / 100\nto_pay = ___\n\nprint(f\"Without discount: {gross:.2f} PLN\")\n# TODO: print the savings and the amount to pay the same way as the line above\n",
   "4": "price = 12.5\nquantity = 4\ndiscount_pct = 10\n\n# 1) price of one coffee times the number of coffees\ngross = price * ___\n# 2) ___ : discount percent (variable from the data code)\ndiscount_amount = gross * ___ / 100\n# 3) subtract the discount from the amount without discount\nto_pay = gross - ___\n# 4) :.2f = 2 decimal places\nprint(f\"Without discount: {gross:.2f} PLN\")\nprint(f\"You save: {___:.2f} PLN\")\nprint(f\"To pay: {to_pay:___} PLN\")\n"
  },
  "wynik": "Without discount: 50.00 PLN\nYou save: 5.00 PLN\nTo pay: 45.00 PLN\n"
 },
 "pz-py-podstawy-02": {
  "title": "Which \"seven\" refuses to be added?",
  "sytuacja": "<p>A colleague loaded data from a form and has four \"sevens\" in the code: <code>a</code>, <code>b</code>, <code>c</code> and <code>d</code>. One of them refuses to be added to the others and the program throws an error.</p><p>What kind of value is each of them, and which one cannot be used for calculations?</p>",
  "dane": "variables <code>a</code>, <code>b</code>, <code>c</code>, <code>d</code> in the starter code.",
  "odpowiedz": "four lines like <code>a: int</code> + a one-sentence conclusion: which value is \"guilty\" and why.",
  "wniosek": "The guilty one is c — it is a str, text in quotes; a is an int, b a float, and d a bool (true/false).",
  "html": "<p>A colleague loaded data from a form and has four \"sevens\" in the code: <code>a</code>, <code>b</code>, <code>c</code> and <code>d</code>. One of them refuses to be added to the others and the program throws an error.</p><p>What kind of value is each of them, and which one cannot be used for calculations?</p><p><b>Data:</b> variables <code>a</code>, <code>b</code>, <code>c</code>, <code>d</code> in the starter code.</p><p><b>Answer:</b> four lines like <code>a: int</code> + a one-sentence conclusion: which value is \"guilty\" and why.</p>",
  "starter": "a = 7\nb = 7.0\nc = \"7\"\nd = 7 > 3\n\n# TODO: print the type name of variable a, like \"a: int\"\nprint(\"a:\", ___)\n\n# TODO: the same for b, c and d\n",
  "solution": "a = 7\nb = 7.0\nc = \"7\"\nd = 7 > 3\n\n# type(x).__name__ returns just the type name, e.g. \"int\"\nprint(\"a:\", type(a).__name__)\nprint(\"b:\", type(b).__name__)\nprint(\"c:\", type(c).__name__)\nprint(\"d:\", type(d).__name__)\n",
  "stopnie": {
   "1": "a = 7\nb = 7.0\nc = \"7\"\nd = 7 > 3\n\n",
   "2": "a = 7\nb = 7.0\nc = \"7\"\nd = 7 > 3\n\n# TODO: print the type name of variable a, like \"a: int\"\nprint(\"a:\", ___)\n\n# TODO: the same for b, c and d\n",
   "3": "a = 7\nb = 7.0\nc = \"7\"\nd = 7 > 3\n\nprint(\"a:\", type(a).__name__)\nprint(\"b:\", type(___).__name__)\nprint(\"c:\", ___)\n# TODO: the same for d\n",
   "4": "a = 7\nb = 7.0\nc = \"7\"\nd = 7 > 3\n\n# type(x) tells what kind of value it is; .__name__ gives just the name, e.g. int\nprint(\"a:\", type(a).__name__)\nprint(\"b:\", type(b).___)\n# ___ : type the variable name\nprint(\"c:\", type(___).__name__)\nprint(\"d:\", ___(d).__name__)\n"
  },
  "wynik": "a: int\nb: float\nc: str\nd: bool\n"
 },
 "pz-py-podstawy-03": {
  "title": "Why is 15 + 27 equal to 1527?",
  "sytuacja": "<p>An order form returns numbers as text: <b>15</b> and <b>27</b> pieces. The boss asks for the total number of pieces, and a colleague added them directly and got <b>1527</b>.</p><p>What happened, and how many pieces are there really?</p>",
  "dane": "variables <code>x = \"15\"</code> and <code>y = \"27\"</code> (text!) in the starter code.",
  "odpowiedz": "two lines: the \"glued\" result and the real sum + a one-sentence conclusion.",
  "wniosek": "Adding two texts glues them into 1527; only after converting them to numbers is the sum 42 pieces.",
  "html": "<p>An order form returns numbers as text: <b>15</b> and <b>27</b> pieces. The boss asks for the total number of pieces, and a colleague added them directly and got <b>1527</b>.</p><p>What happened, and how many pieces are there really?</p><p><b>Data:</b> variables <code>x = \"15\"</code> and <code>y = \"27\"</code> (text!) in the starter code.</p><p><b>Answer:</b> two lines: the \"glued\" result and the real sum + a one-sentence conclusion.</p>",
  "starter": "x = \"15\"\ny = \"27\"\n\n# TODO: show what \"adding\" two texts gives\nprint(\"Glued:\", ___)\n\n# TODO: convert both texts to whole numbers and add them\n\n# TODO: print the real sum\n",
  "solution": "x = \"15\"\ny = \"27\"\n\n# text + text = gluing\nprint(\"Glued:\", x + y)\n# int() converts text to a whole number\ntotal = int(x) + int(y)\nprint(\"Sum:\", total)\n",
  "stopnie": {
   "1": "x = \"15\"\ny = \"27\"\n\n",
   "2": "x = \"15\"\ny = \"27\"\n\n# TODO: show what \"adding\" two texts gives\nprint(\"Glued:\", ___)\n\n# TODO: convert both texts to whole numbers and add them\n\n# TODO: print the real sum\n",
   "3": "x = \"15\"\ny = \"27\"\n\nprint(\"Glued:\", x + y)\ntotal = ___(x) + ___(y)\nprint(\"Sum:\", ___)\n",
   "4": "x = \"15\"\ny = \"27\"\n\n# text + text = gluing\nprint(\"Glued:\", x + ___)\n# ___ : the function that converts text to a whole number (short for integer)\ntotal = ___(x) + ___(y)\nprint(\"Sum:\", total)\n"
  },
  "wynik": "Glued: 1527\nSum: 42\n"
 },
 "pz-py-podstawy-04": {
  "title": "Candies at a birthday party",
  "sytuacja": "<p>There are <b>6 children</b> at the birthday party, and you have a pack of <b>47 candies</b>. Each child should get the same number, and we do not break candies.</p><p>How many will each child get, and how many candies will be left for you? For comparison, also show the result \"on paper\" (with decimals).</p>",
  "dane": "variables <code>candies</code> and <code>children</code> in the starter code.",
  "odpowiedz": "three lines: division with decimals (2 places), how many per child and how many are left + a one-sentence conclusion.",
  "wniosek": "Each child gets 7 candies, and 5 are left; 7.83 is the result \"on paper\", which cannot be handed out.",
  "html": "<p>There are <b>6 children</b> at the birthday party, and you have a pack of <b>47 candies</b>. Each child should get the same number, and we do not break candies.</p><p>How many will each child get, and how many candies will be left for you? For comparison, also show the result \"on paper\" (with decimals).</p><p><b>Data:</b> variables <code>candies</code> and <code>children</code> in the starter code.</p><p><b>Answer:</b> three lines: division with decimals (2 places), how many per child and how many are left + a one-sentence conclusion.</p>",
  "starter": "candies = 47\nchildren = 6\n\n# TODO: normal division, 2 decimal places\nprint(f\"Normal division: {___:.2f}\")\n\n# TODO: how many candies for each child (without breaking)\n\n# TODO: how many candies are left\n",
  "solution": "candies = 47\nchildren = 6\n\nprint(f\"Normal division: {candies / children:.2f}\")\n# how many for each child (without breaking candies)\nprint(\"Each child gets:\", candies // children)\n# how many are left in the pack\nprint(\"Left over:\", candies % children)\n",
  "stopnie": {
   "1": "candies = 47\nchildren = 6\n\n",
   "2": "candies = 47\nchildren = 6\n\n# TODO: normal division, 2 decimal places\nprint(f\"Normal division: {___:.2f}\")\n\n# TODO: how many candies for each child (without breaking)\n\n# TODO: how many candies are left\n",
   "3": "candies = 47\nchildren = 6\n\nprint(f\"Normal division: {candies / children:.2f}\")\nprint(\"Each child gets:\", candies ___ children)\nprint(\"Left over:\", ___)\n",
   "4": "candies = 47\nchildren = 6\n\nprint(f\"Normal division: {candies / children:.2f}\")\n# ___ : two slashes = division without the decimal part\nprint(\"Each child gets:\", candies ___ children)\n# ___ : percent sign = remainder of the division\nprint(\"Left over:\", candies ___ children)\n"
  },
  "wynik": "Normal division: 7.83\nEach child gets: 7\nLeft over: 5\n"
 },
 "pz-py-podstawy-05": {
  "title": "Weather for a friend from the USA",
  "sytuacja": "<p>A friend from the USA asks what the weather is like in Poland. The thermometer shows <b>23°C</b>, but he only knows degrees Fahrenheit.</p><p>What will you write back?</p>",
  "dane": "variable <code>c = 23</code> in the starter code; formula: F = C · 9/5 + 32.",
  "odpowiedz": "one line like <code>23°C = …°F</code> (1 decimal place) + a one-sentence conclusion.",
  "wniosek": "It is 23°C, which is 73.4°F — for him a pleasantly warm day.",
  "html": "<p>A friend from the USA asks what the weather is like in Poland. The thermometer shows <b>23°C</b>, but he only knows degrees Fahrenheit.</p><p>What will you write back?</p><p><b>Data:</b> variable <code>c = 23</code> in the starter code; formula: F = C · 9/5 + 32.</p><p><b>Answer:</b> one line like <code>23°C = …°F</code> (1 decimal place) + a one-sentence conclusion.</p>",
  "starter": "c = 23\n\n# TODO: convert degrees Celsius to Fahrenheit (formula in the task)\nf = ___\n\n# TODO: print the result like \"23°C = 73.4°F\" (1 decimal place)\n",
  "solution": "c = 23\n\n# formula: F = C * 9/5 + 32\nf = c * 9 / 5 + 32\nprint(f\"{c}°C = {f:.1f}°F\")\n",
  "stopnie": {
   "1": "c = 23\n\n",
   "2": "c = 23\n\n# TODO: convert degrees Celsius to Fahrenheit (formula in the task)\nf = ___\n\n# TODO: print the result like \"23°C = 73.4°F\" (1 decimal place)\n",
   "3": "c = 23\n\nf = c * 9 / 5 + ___\nprint(f\"{c}°C = {___}°F\")\n",
   "4": "c = 23\n\n# formula: F = C · 9/5 + 32 — Python does multiplication and division before addition\nf = c * ___ / ___ + 32\n# :.1f = 1 decimal place\nprint(f\"{c}°C = {f:___}°F\")\n"
  },
  "wynik": "23°C = 73.4°F\n"
 },
 "pz-py-podstawy-06": {
  "title": "Can he go into the cinema alone?",
  "sytuacja": "<p>A <b>17-year-old</b> comes to an 18+ film with <b>45 PLN</b> in his wallet; the ticket costs <b>40 PLN</b>. The usher checks two things at once: age and money.</p><p>Can the boy go in alone? Show the result of each check separately.</p>",
  "dane": "variables <code>age</code>, <code>cash</code> and <code>ticket</code> in the starter code.",
  "odpowiedz": "three lines with True/False (adult, can afford the ticket, can go in alone) + a one-sentence conclusion.",
  "wniosek": "He can afford the ticket, but he is not an adult, so he cannot go in alone — both conditions must be met at once.",
  "html": "<p>A <b>17-year-old</b> comes to an 18+ film with <b>45 PLN</b> in his wallet; the ticket costs <b>40 PLN</b>. The usher checks two things at once: age and money.</p><p>Can the boy go in alone? Show the result of each check separately.</p><p><b>Data:</b> variables <code>age</code>, <code>cash</code> and <code>ticket</code> in the starter code.</p><p><b>Answer:</b> three lines with True/False (adult, can afford the ticket, can go in alone) + a one-sentence conclusion.</p>",
  "starter": "age = 17\ncash = 45\nticket = 40\n\n# TODO: is he an adult? (save the result in a variable)\nis_adult = ___\n\n# TODO: can he afford the ticket?\n\n# TODO: can he go in alone — both conditions at once\n\n# TODO: print the three results with a description\n",
  "solution": "age = 17\ncash = 45\nticket = 40\n\nis_adult = age >= 18\ncan_afford = cash >= ticket\n# and: both conditions at once\ncan_enter = is_adult and can_afford\nprint(\"Adult:\", is_adult)\nprint(\"Can afford the ticket:\", can_afford)\nprint(\"Can go in alone:\", can_enter)\n",
  "stopnie": {
   "1": "age = 17\ncash = 45\nticket = 40\n\n",
   "2": "age = 17\ncash = 45\nticket = 40\n\n# TODO: is he an adult? (save the result in a variable)\nis_adult = ___\n\n# TODO: can he afford the ticket?\n\n# TODO: can he go in alone — both conditions at once\n\n# TODO: print the three results with a description\n",
   "3": "age = 17\ncash = 45\nticket = 40\n\nis_adult = age >= 18\ncan_afford = ___\ncan_enter = is_adult ___ can_afford\nprint(\"Adult:\", is_adult)\nprint(\"Can afford the ticket:\", ___)\nprint(\"Can go in alone:\", can_enter)\n",
   "4": "age = 17\ncash = 45\nticket = 40\n\n# a comparison gives True or False\nis_adult = age >= ___\n# ___ : is there at least as much money as the ticket costs\ncan_afford = cash >= ___\n# ___ : the word that means \"both conditions at once\"\ncan_enter = is_adult ___ can_afford\nprint(\"Adult:\", is_adult)\nprint(\"Can afford the ticket:\", can_afford)\nprint(\"Can go in alone:\", ___)\n"
  },
  "wynik": "Adult: False\nCan afford the ticket: True\nCan go in alone: False\n"
 },
 "pz-py-podstawy-07": {
  "title": "A test report in one line",
  "sytuacja": "<p>The boss asks for a short test report: <b>model A</b> got <b>183</b> cases right out of <b>200</b>. It should be one line, with the numbers and the hit rate in percent.</p><p>How well did the model do?</p>",
  "dane": "variables <code>name</code>, <code>hits</code> and <code>total</code> in the starter code.",
  "odpowiedz": "one line like <code>model A: 183 of 200 hits (…%)</code>, percent with 1 decimal place + a one-sentence conclusion.",
  "wniosek": "Model A is right in 91.5% of cases (183 of 200), so it is wrong roughly every tenth time.",
  "html": "<p>The boss asks for a short test report: <b>model A</b> got <b>183</b> cases right out of <b>200</b>. It should be one line, with the numbers and the hit rate in percent.</p><p>How well did the model do?</p><p><b>Data:</b> variables <code>name</code>, <code>hits</code> and <code>total</code> in the starter code.</p><p><b>Answer:</b> one line like <code>model A: 183 of 200 hits (…%)</code>, percent with 1 decimal place + a one-sentence conclusion.</p>",
  "starter": "name = \"model A\"\nhits = 183\ntotal = 200\n\n# TODO: what fraction of cases did the model get right?\nrate = ___\n\n# TODO: print one line: name, hits out of all and the rate in percent\n",
  "solution": "name = \"model A\"\nhits = 183\ntotal = 200\n\nrate = hits / total\n# :.1% — multiplies by 100, 1 decimal place and adds %\nprint(f\"{name}: {hits} of {total} hits ({rate:.1%})\")\n",
  "stopnie": {
   "1": "name = \"model A\"\nhits = 183\ntotal = 200\n\n",
   "2": "name = \"model A\"\nhits = 183\ntotal = 200\n\n# TODO: what fraction of cases did the model get right?\nrate = ___\n\n# TODO: print one line: name, hits out of all and the rate in percent\n",
   "3": "name = \"model A\"\nhits = 183\ntotal = 200\n\nrate = hits / ___\nprint(f\"{name}: {hits} of {___} hits ({rate:___})\")\n",
   "4": "name = \"model A\"\nhits = 183\ntotal = 200\n\n# hits divided by all\nrate = ___ / total\n# :.1% = times 100, 1 decimal place and the % sign\n# ___ : put the name of the variable with the rate\nprint(f\"{name}: {hits} of {total} hits ({___:.1%})\")\n"
  },
  "wynik": "model A: 183 of 200 hits (91.5%)\n"
 },
 "pz-py-podstawy-08": {
  "title": "How much fuel does my car use?",
  "sytuacja": "<p>You are back from a trip: you drove <b>640 km</b> and filled up <b>41.6 l</b> of fuel. You want to know how much the car uses per 100 km.</p><p>Is this consumption economical (below 5 l), typical (from 5 to 8 l) or fuel-hungry (8 l or more)?</p>",
  "dane": "variables <code>trip_km</code> and <code>fuel_l</code> in the starter code; formula: consumption = fuel / km · 100.",
  "odpowiedz": "one line: consumption with 1 decimal place and the rating in brackets + a one-sentence conclusion.",
  "wniosek": "The car used 6.5 l per 100 km — that is typical consumption.",
  "html": "<p>You are back from a trip: you drove <b>640 km</b> and filled up <b>41.6 l</b> of fuel. You want to know how much the car uses per 100 km.</p><p>Is this consumption economical (below 5 l), typical (from 5 to 8 l) or fuel-hungry (8 l or more)?</p><p><b>Data:</b> variables <code>trip_km</code> and <code>fuel_l</code> in the starter code; formula: consumption = fuel / km · 100.</p><p><b>Answer:</b> one line: consumption with 1 decimal place and the rating in brackets + a one-sentence conclusion.</p>",
  "starter": "trip_km = 640\nfuel_l = 41.6\n\n# TODO: compute consumption per 100 km (formula in the task)\nper_100 = ___\n\n# TODO: set the rating: below 5 — economical, below 8 — typical, otherwise — fuel-hungry\n\n# TODO: print the consumption (1 decimal place) and the rating\n",
  "solution": "trip_km = 640\nfuel_l = 41.6\n\n# liters per every 100 km\nper_100 = fuel_l / trip_km * 100\nif per_100 < 5:\n    rating = \"economical\"\nelif per_100 < 8:\n    rating = \"typical\"\nelse:\n    rating = \"fuel-hungry\"\nprint(f\"Consumption: {per_100:.1f} l/100 km ({rating})\")\n",
  "stopnie": {
   "1": "trip_km = 640\nfuel_l = 41.6\n\n",
   "2": "trip_km = 640\nfuel_l = 41.6\n\n# TODO: compute consumption per 100 km (formula in the task)\nper_100 = ___\n\n# TODO: set the rating: below 5 — economical, below 8 — typical, otherwise — fuel-hungry\n\n# TODO: print the consumption (1 decimal place) and the rating\n",
   "3": "trip_km = 640\nfuel_l = 41.6\n\nper_100 = fuel_l / trip_km * 100\nif per_100 < 5:\n    rating = \"economical\"\nelif ___:\n    rating = \"typical\"\nelse:\n    rating = ___\nprint(f\"Consumption: {per_100:.1f} l/100 km ({rating})\")\n",
   "4": "trip_km = 640\nfuel_l = 41.6\n\n# liters divided by kilometers, times 100\nper_100 = fuel_l / ___ * 100\n# we check the thresholds from the smallest — the first match wins\nif per_100 < ___:\n    rating = \"economical\"\nelif per_100 < ___:\n    rating = \"typical\"\nelse:\n    rating = ___\nprint(f\"Consumption: {per_100:.1f} l/100 km ({___})\")\n"
  },
  "wynik": "Consumption: 6.5 l/100 km (typical)\n"
 },
 "pz-py-podstawy-09": {
  "title": "How long is the meeting recording?",
  "sytuacja": "<p>The meeting recording file shows its length: <b>7385 seconds</b>. A colleague asks: \"how many hours is that?\".</p><p>Give him the time in hours, minutes and seconds.</p>",
  "dane": "variable <code>seconds</code> in the starter code.",
  "odpowiedz": "one line like <code>2 h 3 min 5 s</code> + a one-sentence conclusion.",
  "wniosek": "The recording lasts 2 h 3 min 5 s, a little over two hours.",
  "html": "<p>The meeting recording file shows its length: <b>7385 seconds</b>. A colleague asks: \"how many hours is that?\".</p><p>Give him the time in hours, minutes and seconds.</p><p><b>Data:</b> variable <code>seconds</code> in the starter code.</p><p><b>Answer:</b> one line like <code>2 h 3 min 5 s</code> + a one-sentence conclusion.</p>",
  "starter": "seconds = 7385\n\n# TODO: how many full hours? (an hour = 3600 seconds)\nhours = ___\n\n# TODO: how many seconds are left over the full hours?\n\n# TODO: from this remainder: how many full minutes and how many seconds\n\n# TODO: print like \"2 h 3 min 5 s\"\n",
  "solution": "seconds = 7385\n\nhours = seconds // 3600\nremainder = seconds % 3600        # seconds over the full hours\nminutes = remainder // 60\nsecs = remainder % 60\nprint(f\"{hours} h {minutes} min {secs} s\")\n",
  "stopnie": {
   "1": "seconds = 7385\n\n",
   "2": "seconds = 7385\n\n# TODO: how many full hours? (an hour = 3600 seconds)\nhours = ___\n\n# TODO: how many seconds are left over the full hours?\n\n# TODO: from this remainder: how many full minutes and how many seconds\n\n# TODO: print like \"2 h 3 min 5 s\"\n",
   "3": "seconds = 7385\n\nhours = seconds // 3600\nremainder = seconds ___ 3600\nminutes = remainder // ___\nsecs = ___\nprint(f\"{hours} h {minutes} min {secs} s\")\n",
   "4": "seconds = 7385\n\n# // = how many times it fits in whole (without the decimal part)\nhours = seconds // ___\n# % = remainder of the division: seconds over the full hours\nremainder = seconds % ___\n# a minute = 60 seconds\nminutes = remainder // ___\nsecs = remainder % ___\nprint(f\"{hours} h {minutes} min {___} s\")\n"
  },
  "wynik": "2 h 3 min 5 s\n"
 },
 "pz-py-podstawy-10": {
  "title": "Why is 0.1 + 0.2 not 0.3?",
  "sytuacja": "<p>An accountant checks in Python whether 0.1 + 0.2 is 0.3 — and gets \"False\". On top of that, 2.675 rounded to cents gives her 2.67, not 2.68.</p><p>Show what is going on, how to compare such numbers safely, and how to print the amount 1234567.891 so that it is readable (thousands separator, cents).</p>",
  "dane": "variables <code>a = 0.1 + 0.2</code>, <code>b = 2.675</code>, <code>c = 1234567.891</code> in the starter code.",
  "odpowiedz": "four lines: <code>a</code> and the result of a normal comparison with 0.3, a comparison \"with tolerance\", rounded <code>b</code>, nicely printed <code>c</code> + a one-sentence conclusion.",
  "wniosek": "0.1 + 0.2 in a computer is 0.30000000000000004, so a normal comparison gives False — I compare decimal numbers with a tolerance and print the amount as 1,234,567.89.",
  "html": "<p>An accountant checks in Python whether 0.1 + 0.2 is 0.3 — and gets \"False\". On top of that, 2.675 rounded to cents gives her 2.67, not 2.68.</p><p>Show what is going on, how to compare such numbers safely, and how to print the amount 1234567.891 so that it is readable (thousands separator, cents).</p><p><b>Data:</b> variables <code>a = 0.1 + 0.2</code>, <code>b = 2.675</code>, <code>c = 1234567.891</code> in the starter code.</p><p><b>Answer:</b> four lines: <code>a</code> and the result of a normal comparison with 0.3, a comparison \"with tolerance\", rounded <code>b</code>, nicely printed <code>c</code> + a one-sentence conclusion.</p>",
  "starter": "a = 0.1 + 0.2\nb = 2.675\nc = 1234567.891\n\nimport math\n# TODO: print a and the result of the comparison a == 0.3\nprint(a, ___)\n\n# TODO: compare a with 0.3 \"with tolerance\" (a function from the math module)\n\n# TODO: round b to 2 places\n\n# TODO: print c with a thousands separator and 2 decimal places\n",
  "solution": "a = 0.1 + 0.2\nb = 2.675\nc = 1234567.891\n\nimport math\nprint(a, a == 0.3)              # 0.30000000000000004 False — \"almost\" 0.3\nprint(math.isclose(a, 0.3))     # comparison with tolerance\nprint(round(b, 2))              # 2.675 is stored as 2.67499… → 2.67\nprint(f\"{c:,.2f}\")              # thousands separator\n",
  "stopnie": {
   "1": "a = 0.1 + 0.2\nb = 2.675\nc = 1234567.891\n\n",
   "2": "a = 0.1 + 0.2\nb = 2.675\nc = 1234567.891\n\nimport math\n# TODO: print a and the result of the comparison a == 0.3\nprint(a, ___)\n\n# TODO: compare a with 0.3 \"with tolerance\" (a function from the math module)\n\n# TODO: round b to 2 places\n\n# TODO: print c with a thousands separator and 2 decimal places\n",
   "3": "a = 0.1 + 0.2\nb = 2.675\nc = 1234567.891\n\nimport math\nprint(a, a == 0.3)\nprint(math.___(a, 0.3))\nprint(round(b, ___))\nprint(f\"{c:___}\")\n",
   "4": "a = 0.1 + 0.2\nb = 2.675\nc = 1234567.891\n\nimport math\nprint(a, a == ___)\n# a function from math whose name means \"is close\"\nprint(math.___(a, 0.3))\n# round(number, how many decimal places)\nprint(___(b, 2))\n# , = thousands separator, .2f = 2 decimal places\nprint(f\"{c:___}\")\n"
  },
  "wynik": "0.30000000000000004 False\nTrue\n2.67\n1,234,567.89\n"
 },
 "pz-py-podstawy-11": {
  "title": "Prices on a scale from 0 to 1",
  "sytuacja": "<p>In a shop the cheapest product costs <b>4 PLN</b>, and the most expensive <b>36 PLN</b>. You want to compare prices with other features (e.g. weight), so you show them on a common scale from 0 to 1.</p><p>Where on this scale do the prices <b>4</b>, <b>20</b> and <b>30 PLN</b> fall?</p>",
  "dane": "variables <code>lowest</code>, <code>highest</code>, <code>p1</code>, <code>p2</code>, <code>p3</code> in the starter code; formula: x′ = (x − min) / (max − min).",
  "odpowiedz": "three numbers with 3 decimal places in one line, separated by commas + a one-sentence conclusion.",
  "wniosek": "A price of 4 PLN is 0.000 (the cheapest), 20 PLN falls exactly in the middle of the scale (0.500), and 30 PLN is close to the top (0.812).",
  "html": "<p>In a shop the cheapest product costs <b>4 PLN</b>, and the most expensive <b>36 PLN</b>. You want to compare prices with other features (e.g. weight), so you show them on a common scale from 0 to 1.</p><p>Where on this scale do the prices <b>4</b>, <b>20</b> and <b>30 PLN</b> fall?</p><p><b>Data:</b> variables <code>lowest</code>, <code>highest</code>, <code>p1</code>, <code>p2</code>, <code>p3</code> in the starter code; formula: x′ = (x − min) / (max − min).</p><p><b>Answer:</b> three numbers with 3 decimal places in one line, separated by commas + a one-sentence conclusion.</p>",
  "starter": "lowest = 4\nhighest = 36\np1 = 4\np2 = 20\np3 = 30\n\n# TODO: price range: the largest minus the smallest\nprice_range = ___\n\n# TODO: rescale each of the three prices with the formula from the task\n\n# TODO: print the three results in one line (3 decimal places)\n",
  "solution": "lowest = 4\nhighest = 36\np1 = 4\np2 = 20\np3 = 30\n\nprice_range = highest - lowest\ns1 = (p1 - lowest) / price_range\ns2 = (p2 - lowest) / price_range\ns3 = (p3 - lowest) / price_range\nprint(f\"{s1:.3f}, {s2:.3f}, {s3:.3f}\")\n",
  "stopnie": {
   "1": "lowest = 4\nhighest = 36\np1 = 4\np2 = 20\np3 = 30\n\n",
   "2": "lowest = 4\nhighest = 36\np1 = 4\np2 = 20\np3 = 30\n\n# TODO: price range: the largest minus the smallest\nprice_range = ___\n\n# TODO: rescale each of the three prices with the formula from the task\n\n# TODO: print the three results in one line (3 decimal places)\n",
   "3": "lowest = 4\nhighest = 36\np1 = 4\np2 = 20\np3 = 30\n\nprice_range = highest - lowest\ns1 = (p1 - lowest) / price_range\ns2 = (___ - lowest) / price_range\ns3 = ___\nprint(f\"{s1:.3f}, {s2:.3f}, {___:.3f}\")\n",
   "4": "lowest = 4\nhighest = 36\np1 = 4\np2 = 20\np3 = 30\n\nprice_range = highest - ___\n# (price − smallest) / range\ns1 = (p1 - lowest) / ___\ns2 = (p2 - ___) / price_range\ns3 = (___ - lowest) / price_range\n# :.3f = 3 decimal places\nprint(f\"{s1:.3f}, {s2:.3f}, {s3:___}\")\n"
  },
  "wynik": "0.000, 0.500, 0.812\n"
 },
 "pz-py-podstawy-12": {
  "title": "The neighbour's loan installment",
  "sytuacja": "<p>The neighbour takes a loan of <b>12,000 PLN</b> for <b>24 monthly installments</b>, at an interest rate of <b>9% per year</b>.</p><p>He asks you: how big will the installment be, and how much will he pay the bank in total on top of the borrowed amount?</p>",
  "dane": "variables <code>amount</code>, <code>annual_pct</code> and <code>n</code> in the starter code; installment formula: K · r · (1 + r)ⁿ / ((1 + r)ⁿ − 1), where r = monthly interest rate as a fraction.",
  "odpowiedz": "three amounts with two decimal places: installment, total repayment and interest + a one-sentence conclusion for the neighbour.",
  "wniosek": "The installment will be 548.22 PLN; over 24 months the neighbour will repay 13157.21 PLN, which is 1157.21 PLN more than the borrowed amount.",
  "html": "<p>The neighbour takes a loan of <b>12,000 PLN</b> for <b>24 monthly installments</b>, at an interest rate of <b>9% per year</b>.</p><p>He asks you: how big will the installment be, and how much will he pay the bank in total on top of the borrowed amount?</p><p><b>Data:</b> variables <code>amount</code>, <code>annual_pct</code> and <code>n</code> in the starter code; installment formula: K · r · (1 + r)ⁿ / ((1 + r)ⁿ − 1), where r = monthly interest rate as a fraction.</p><p><b>Answer:</b> three amounts with two decimal places: installment, total repayment and interest + a one-sentence conclusion for the neighbour.</p>",
  "starter": "amount = 12000\nannual_pct = 9\nn = 24\n\n# TODO: monthly interest rate as a fraction (9% per year → per month)\nr = ___\n\n# TODO: installment from the formula in the task (power in Python is **)\n\n# TODO: total repayment and interest (repayment minus amount)\n\n# TODO: print the installment, total repayment and interest with two decimal places\n",
  "solution": "amount = 12000\nannual_pct = 9\nn = 24\n\nr = annual_pct / 100 / 12                       # monthly interest rate as a fraction\ninstallment = amount * r * (1 + r) ** n / ((1 + r) ** n - 1)\nrepayment = installment * n\ninterest = repayment - amount\nprint(f\"Installment: {installment:.2f} PLN\")\nprint(f\"Total: {repayment:.2f} PLN\")\nprint(f\"Interest: {interest:.2f} PLN\")\n",
  "stopnie": {
   "1": "amount = 12000\nannual_pct = 9\nn = 24\n\n",
   "2": "amount = 12000\nannual_pct = 9\nn = 24\n\n# TODO: monthly interest rate as a fraction (9% per year → per month)\nr = ___\n\n# TODO: installment from the formula in the task (power in Python is **)\n\n# TODO: total repayment and interest (repayment minus amount)\n\n# TODO: print the installment, total repayment and interest with two decimal places\n",
   "3": "amount = 12000\nannual_pct = 9\nn = 24\n\nr = annual_pct / 100 / 12\ninstallment = amount * r * (1 + r) ** n / ((1 + r) ** n - 1)\nrepayment = ___\ninterest = ___\nprint(f\"Installment: {installment:.2f} PLN\")\nprint(f\"Total: {___:.2f} PLN\")\nprint(f\"Interest: {interest:.2f} PLN\")\n",
   "4": "amount = 12000\nannual_pct = 9\nn = 24\n\n# percent → fraction (/ 100), year → month (/ 12)\nr = annual_pct / ___ / ___\n# ** = power; the brackets around (1 + r) are necessary\ninstallment = amount * r * (1 + r) ** ___ / ((1 + r) ** n - 1)\n# installment times the number of installments\nrepayment = installment * ___\ninterest = repayment - ___\nprint(f\"Installment: {installment:.2f} PLN\")\nprint(f\"Total: {repayment:.2f} PLN\")\nprint(f\"Interest: {___:.2f} PLN\")\n"
  },
  "wynik": "Installment: 548.22 PLN\nTotal: 13157.21 PLN\nInterest: 1157.21 PLN\n"
 }
});
