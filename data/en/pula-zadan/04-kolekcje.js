// EN — nakładka puli zadań (AUTOGENEROWANE: _dev/narzedzia/en/partie/pula.py zbuduj z partie/pula-*.txt). Nie edytować ręcznie.
Object.assign(window.EN_PULA = window.EN_PULA || {}, {
 "pz-kolekcje-01": {
  "title": "The bill at a café",
  "sytuacja": "<p>You work behind the counter of a café. A customer orders <b>2 coffees and 1 cookie</b>. First they ask how much the coffee alone costs, and then how much they will pay for everything.</p><p>Read the prices from the price list and work out the bill.</p>",
  "dane": "dictionary <code>price_list</code> (product → price in PLN) in the starter code.",
  "odpowiedz": "the price of coffee and the cost of the order, both with two decimals + a one-sentence conclusion.",
  "wniosek": "A coffee costs 12.00 PLN, and the whole order (2 coffees and 1 cookie) costs 30.00 PLN.",
  "html": "<p>You work behind the counter of a café. A customer orders <b>2 coffees and 1 cookie</b>. First they ask how much the coffee alone costs, and then how much they will pay for everything.</p><p>Read the prices from the price list and work out the bill.</p><p><b>Data:</b> dictionary <code>price_list</code> (product → price in PLN) in the starter code.</p><p><b>Answer:</b> the price of coffee and the cost of the order, both with two decimals + a one-sentence conclusion.</p>",
  "starter": "price_list = {\"coffee\": 12.0, \"tea\": 8.5, \"cookie\": 6.0, \"sandwich\": 14.5}\n\n# TODO: price of coffee from the price list (by name, not by number)\ncoffee_price = ___\n\n# TODO: cost of the order: 2 coffees + 1 cookie\n\n# TODO: print the price of coffee and the cost of the order with two decimals\n",
  "solution": "price_list = {\"coffee\": 12.0, \"tea\": 8.5, \"cookie\": 6.0, \"sandwich\": 14.5}\n\ncoffee_price = price_list[\"coffee\"]\ncost = 2 * price_list[\"coffee\"] + 1 * price_list[\"cookie\"]\nprint(f\"Coffee: {coffee_price:.2f} PLN\")\nprint(f\"Order: {cost:.2f} PLN\")\n",
  "stopnie": {
   "1": "price_list = {\"coffee\": 12.0, \"tea\": 8.5, \"cookie\": 6.0, \"sandwich\": 14.5}\n\n",
   "2": "price_list = {\"coffee\": 12.0, \"tea\": 8.5, \"cookie\": 6.0, \"sandwich\": 14.5}\n\n# TODO: price of coffee from the price list (by name, not by number)\ncoffee_price = ___\n\n# TODO: cost of the order: 2 coffees + 1 cookie\n\n# TODO: print the price of coffee and the cost of the order with two decimals\n",
   "3": "price_list = {\"coffee\": 12.0, \"tea\": 8.5, \"cookie\": 6.0, \"sandwich\": 14.5}\n\ncoffee_price = price_list[\"coffee\"]\ncost = 2 * price_list[___] + 1 * price_list[___]\nprint(f\"Coffee: {coffee_price:.2f} PLN\")\nprint(f\"Order: {___:.2f} PLN\")\n",
   "4": "price_list = {\"coffee\": 12.0, \"tea\": 8.5, \"cookie\": 6.0, \"sandwich\": 14.5}\n\n# dictionary[name] = the value for that name\ncoffee_price = price_list[___]\n# 2 coffees + 1 cookie\ncost = ___ * price_list[\"coffee\"] + 1 * price_list[\"cookie\"]\nprint(f\"Coffee: {coffee_price:.2f} PLN\")\nprint(f\"Order: {cost:___} PLN\")\n"
  },
  "wynik": "Coffee: 12.00 PLN\nOrder: 30.00 PLN\n"
 },
 "pz-kolekcje-02": {
  "title": "New price list from Monday",
  "sytuacja": "<p>The café manager left a note: \"from Monday we add <b>juice for 9 PLN</b>, tea goes up to <b>9.50 PLN</b>, and we drop sandwiches\".</p><p>Update the price list. What does it look like after the changes and how many items does it have now?</p>",
  "dane": "dictionary <code>price_list</code> (product → price in PLN) in the starter code.",
  "odpowiedz": "the whole price list after the changes and the number of products + a one-sentence conclusion.",
  "wniosek": "After the changes the price list has 4 products: tea costs 9.5 PLN, juice for 9.0 PLN is new, and sandwiches are gone.",
  "html": "<p>The café manager left a note: \"from Monday we add <b>juice for 9 PLN</b>, tea goes up to <b>9.50 PLN</b>, and we drop sandwiches\".</p><p>Update the price list. What does it look like after the changes and how many items does it have now?</p><p><b>Data:</b> dictionary <code>price_list</code> (product → price in PLN) in the starter code.</p><p><b>Answer:</b> the whole price list after the changes and the number of products + a one-sentence conclusion.</p>",
  "starter": "price_list = {\"coffee\": 12.0, \"tea\": 8.5, \"cookie\": 6.0, \"sandwich\": 14.5}\n\n# TODO: add juice for 9.0\nprice_list[___] = ___\n\n# TODO: tea now costs 9.5\n\n# TODO: remove the sandwich from the price list\n\n# TODO: print the price list and the number of products\n",
  "solution": "price_list = {\"coffee\": 12.0, \"tea\": 8.5, \"cookie\": 6.0, \"sandwich\": 14.5}\n\nprice_list[\"juice\"] = 9.0          # new key\nprice_list[\"tea\"] = 9.5      # overwrite\ndel price_list[\"sandwich\"]        # removal\nprint(price_list)\nprint(\"Products:\", len(price_list))\n",
  "stopnie": {
   "1": "price_list = {\"coffee\": 12.0, \"tea\": 8.5, \"cookie\": 6.0, \"sandwich\": 14.5}\n\n",
   "2": "price_list = {\"coffee\": 12.0, \"tea\": 8.5, \"cookie\": 6.0, \"sandwich\": 14.5}\n\n# TODO: add juice for 9.0\nprice_list[___] = ___\n\n# TODO: tea now costs 9.5\n\n# TODO: remove the sandwich from the price list\n\n# TODO: print the price list and the number of products\n",
   "3": "price_list = {\"coffee\": 12.0, \"tea\": 8.5, \"cookie\": 6.0, \"sandwich\": 14.5}\n\nprice_list[\"juice\"] = 9.0\nprice_list[\"tea\"] = ___\n___ price_list[\"sandwich\"]\nprint(price_list)\nprint(\"Products:\", ___)\n",
   "4": "price_list = {\"coffee\": 12.0, \"tea\": 8.5, \"cookie\": 6.0, \"sandwich\": 14.5}\n\n# dictionary[new key] = value — adds an item\nprice_list[\"juice\"] = ___\n# the same syntax for an existing key — overwrites the value\nprice_list[___] = 9.5\n# del dictionary[key] — removes an item\ndel price_list[___]\nprint(price_list)\nprint(\"Products:\", ___(price_list))\n"
  },
  "wynik": "{'coffee': 12.0, 'tea': 9.5, 'cookie': 6.0, 'juice': 9.0}\nProducts: 4\n"
 },
 "pz-kolekcje-03": {
  "title": "Price list for the chalkboard",
  "sytuacja": "<p>You are copying the café price list onto the board at the entrance: each item on its own line, with the price and two decimals. At the bottom of the board there should be a note saying what is cheapest, for customers \"in a hurry\".</p>",
  "dane": "dictionary <code>price_list</code> (product → price in PLN) in the starter code.",
  "odpowiedz": "each item in the style <code>coffee: 12.00 PLN</code>, the cheapest product at the end + a one-sentence conclusion.",
  "wniosek": "There are four items on the board; the cheapest is the cookie (6.00 PLN), the most expensive is the sandwich (14.50 PLN).",
  "html": "<p>You are copying the café price list onto the board at the entrance: each item on its own line, with the price and two decimals. At the bottom of the board there should be a note saying what is cheapest, for customers \"in a hurry\".</p><p><b>Data:</b> dictionary <code>price_list</code> (product → price in PLN) in the starter code.</p><p><b>Answer:</b> each item in the style <code>coffee: 12.00 PLN</code>, the cheapest product at the end + a one-sentence conclusion.</p>",
  "starter": "price_list = {\"coffee\": 12.0, \"tea\": 8.5, \"cookie\": 6.0, \"sandwich\": 14.5}\n\n# TODO: for each (name, price) pair in the price list print \"name: price PLN\" with two decimals\nfor name, price in ___:\n    ___\n\n# TODO: print the cheapest product\n",
  "solution": "price_list = {\"coffee\": 12.0, \"tea\": 8.5, \"cookie\": 6.0, \"sandwich\": 14.5}\n\nfor name, price in price_list.items():\n    print(f\"{name}: {price:.2f} PLN\")\nprint(\"Cheapest:\", min(price_list, key=price_list.get))\n",
  "stopnie": {
   "1": "price_list = {\"coffee\": 12.0, \"tea\": 8.5, \"cookie\": 6.0, \"sandwich\": 14.5}\n\n",
   "2": "price_list = {\"coffee\": 12.0, \"tea\": 8.5, \"cookie\": 6.0, \"sandwich\": 14.5}\n\n# TODO: for each (name, price) pair in the price list print \"name: price PLN\" with two decimals\nfor name, price in ___:\n    ___\n\n# TODO: print the cheapest product\n",
   "3": "price_list = {\"coffee\": 12.0, \"tea\": 8.5, \"cookie\": 6.0, \"sandwich\": 14.5}\n\nfor name, price in price_list.items():\n    print(f\"{name}: {___:.2f} PLN\")\nprint(\"Cheapest:\", min(price_list, key=___))\n",
   "4": "price_list = {\"coffee\": 12.0, \"tea\": 8.5, \"cookie\": 6.0, \"sandwich\": 14.5}\n\n# .items() gives (key, value) pairs — straight into two variables\nfor name, price in price_list.___():\n    print(f\"{name}: {price:.2f} PLN\")\n# min(dictionary, key=dictionary.get) = the key with the smallest value\nprint(\"Cheapest:\", ___(price_list, key=price_list.get))\n"
  },
  "wynik": "coffee: 12.00 PLN\ntea: 8.50 PLN\ncookie: 6.00 PLN\nsandwich: 14.50 PLN\nCheapest: cookie\n"
 },
 "pz-kolekcje-04": {
  "title": "Is there pizza?",
  "sytuacja": "<p>A customer asks for the price of tea, and then for pizza. The till program crashes with an error when asked about a product that is not on the price list. Yet it would be enough to answer \"0 PLN, we don't have it\".</p><p>Read both prices so that the program does not crash, and check whether pizza is on the price list at all.</p>",
  "dane": "dictionary <code>price_list</code> (product → price in PLN) in the starter code.",
  "odpowiedz": "three lines: the price of tea, the \"price\" of pizza (0 if missing), True/False \"is pizza on the price list\" + a one-sentence conclusion.",
  "wniosek": "Tea costs 8.5 PLN, and pizza is not on the price list (False) — instead of an error the program gives 0.",
  "html": "<p>A customer asks for the price of tea, and then for pizza. The till program crashes with an error when asked about a product that is not on the price list. Yet it would be enough to answer \"0 PLN, we don't have it\".</p><p>Read both prices so that the program does not crash, and check whether pizza is on the price list at all.</p><p><b>Data:</b> dictionary <code>price_list</code> (product → price in PLN) in the starter code.</p><p><b>Answer:</b> three lines: the price of tea, the \"price\" of pizza (0 if missing), True/False \"is pizza on the price list\" + a one-sentence conclusion.</p>",
  "starter": "price_list = {\"coffee\": 12.0, \"tea\": 8.5, \"cookie\": 6.0, \"sandwich\": 14.5}\n\n# TODO: price of tea — safely, with a dictionary method\nprint(___)\n\n# TODO: price of pizza, and 0 if there is none\n\n# TODO: is \"pizza\" on the price list? (True/False)\n",
  "solution": "price_list = {\"coffee\": 12.0, \"tea\": 8.5, \"cookie\": 6.0, \"sandwich\": 14.5}\n\nprint(price_list.get(\"tea\"))\nprint(price_list.get(\"pizza\", 0))     # missing key → 0 instead of an error\nprint(\"pizza\" in price_list)\n",
  "stopnie": {
   "1": "price_list = {\"coffee\": 12.0, \"tea\": 8.5, \"cookie\": 6.0, \"sandwich\": 14.5}\n\n",
   "2": "price_list = {\"coffee\": 12.0, \"tea\": 8.5, \"cookie\": 6.0, \"sandwich\": 14.5}\n\n# TODO: price of tea — safely, with a dictionary method\nprint(___)\n\n# TODO: price of pizza, and 0 if there is none\n\n# TODO: is \"pizza\" on the price list? (True/False)\n",
   "3": "price_list = {\"coffee\": 12.0, \"tea\": 8.5, \"cookie\": 6.0, \"sandwich\": 14.5}\n\nprint(price_list.get(\"tea\"))\nprint(price_list.get(\"pizza\", ___))\nprint(\"pizza\" ___ price_list)\n",
   "4": "price_list = {\"coffee\": 12.0, \"tea\": 8.5, \"cookie\": 6.0, \"sandwich\": 14.5}\n\n# .get(key) does not crash the program when the key is missing\nprint(price_list.___(\"tea\"))\n# second argument = what to return when the key is missing\nprint(price_list.get(\"pizza\", ___))\n# the word in checks whether the key is in the dictionary\nprint(\"___\" in price_list)\n"
  },
  "wynik": "8.5\n0\nFalse\n"
 },
 "pz-kolekcje-05": {
  "title": "How many cities are the customers from?",
  "sytuacja": "<p>An online shop sends parcels to customers in different cities. The logistics manager asks: \"how many different cities do we ship to at all?\", because the contract with the courier depends on it. The cities repeat in the list of orders.</p>",
  "dane": "list <code>cities</code> (the city of each order) in the starter code.",
  "odpowiedz": "the different cities in alphabetical order and their number + a one-sentence conclusion for the manager.",
  "wniosek": "We ship to 4 different cities: Kielce, Lublin, Opole and Torun.",
  "html": "<p>An online shop sends parcels to customers in different cities. The logistics manager asks: \"how many different cities do we ship to at all?\", because the contract with the courier depends on it. The cities repeat in the list of orders.</p><p><b>Data:</b> list <code>cities</code> (the city of each order) in the starter code.</p><p><b>Answer:</b> the different cities in alphabetical order and their number + a one-sentence conclusion for the manager.</p>",
  "starter": "cities = [\"Torun\", \"Opole\", \"Torun\", \"Lublin\", \"Opole\", \"Torun\", \"Kielce\"]\n\n# TODO: keep each city only once (no repeats)\nunique = ___\n\n# TODO: print the cities in alphabetical order and their number\n",
  "solution": "cities = [\"Torun\", \"Opole\", \"Torun\", \"Lublin\", \"Opole\", \"Torun\", \"Kielce\"]\n\nunique = set(cities)\nprint(sorted(unique))\nprint(\"Different cities:\", len(unique))\n",
  "stopnie": {
   "1": "cities = [\"Torun\", \"Opole\", \"Torun\", \"Lublin\", \"Opole\", \"Torun\", \"Kielce\"]\n\n",
   "2": "cities = [\"Torun\", \"Opole\", \"Torun\", \"Lublin\", \"Opole\", \"Torun\", \"Kielce\"]\n\n# TODO: keep each city only once (no repeats)\nunique = ___\n\n# TODO: print the cities in alphabetical order and their number\n",
   "3": "cities = [\"Torun\", \"Opole\", \"Torun\", \"Lublin\", \"Opole\", \"Torun\", \"Kielce\"]\n\nunique = set(cities)\nprint(___(unique))\nprint(\"Different cities:\", ___)\n",
   "4": "cities = [\"Torun\", \"Opole\", \"Torun\", \"Lublin\", \"Opole\", \"Torun\", \"Kielce\"]\n\n# set() = a set: each value only once\nunique = ___(cities)\n# sorted() = alphabetical order (a set does not remember the order itself)\nprint(___(unique))\nprint(\"Different cities:\", len(___))\n"
  },
  "wynik": "['Kielce', 'Lublin', 'Opole', 'Torun']\nDifferent cities: 4\n"
 },
 "pz-kolekcje-06": {
  "title": "Coordinates that must not change",
  "sytuacja": "<p>The weather station on the Hel peninsula keeps its coordinates as a fixed record: name, latitude and longitude. A new employee tries to \"fix\" the name to Gdynia.</p><p>Print the station coordinates and show what happens when you try to change it.</p>",
  "dane": "tuple <code>station</code> (name, latitude, longitude) in the starter code.",
  "odpowiedz": "a line in the style <code>Hel: 54.6°N, 18.8°E</code> and the error message from the attempt to change it + a one-sentence conclusion.",
  "wniosek": "Hel lies at 54.6°N and 18.8°E; a tuple cannot be changed (TypeError), so nobody will spoil the coordinates by accident.",
  "html": "<p>The weather station on the Hel peninsula keeps its coordinates as a fixed record: name, latitude and longitude. A new employee tries to \"fix\" the name to Gdynia.</p><p>Print the station coordinates and show what happens when you try to change it.</p><p><b>Data:</b> tuple <code>station</code> (name, latitude, longitude) in the starter code.</p><p><b>Answer:</b> a line in the style <code>Hel: 54.6°N, 18.8°E</code> and the error message from the attempt to change it + a one-sentence conclusion.</p>",
  "starter": "station = (\"Hel\", 54.6, 18.8)\n\n# TODO: unpack the tuple into three variables\nname, lat, lon = ___\n\n# TODO: print in the style \"Hel: 54.6°N, 18.8°E\"\n\n# TODO: try to change the first element to \"Gdynia\" in try / except TypeError\n#   and print the error message\n",
  "solution": "station = (\"Hel\", 54.6, 18.8)\n\nname, lat, lon = station\nprint(f\"{name}: {lat}°N, {lon}°E\")\ntry:\n    station[0] = \"Gdynia\"\nexcept TypeError as e:\n    print(\"Error:\", e)\n",
  "stopnie": {
   "1": "station = (\"Hel\", 54.6, 18.8)\n\n",
   "2": "station = (\"Hel\", 54.6, 18.8)\n\n# TODO: unpack the tuple into three variables\nname, lat, lon = ___\n\n# TODO: print in the style \"Hel: 54.6°N, 18.8°E\"\n\n# TODO: try to change the first element to \"Gdynia\" in try / except TypeError\n#   and print the error message\n",
   "3": "station = (\"Hel\", 54.6, 18.8)\n\nname, lat, lon = station\nprint(f\"{name}: {lat}°N, {___}°E\")\ntry:\n    station[0] = ___\nexcept ___ as e:\n    print(\"Error:\", e)\n",
   "4": "station = (\"Hel\", 54.6, 18.8)\n\n# three variables on the left = three elements of the tuple\nname, lat, lon = ___\nprint(f\"{name}: {___}°N, {lon}°E\")\ntry:\n    station[___] = \"Gdynia\"\n# the kind of error when changing a tuple\nexcept ___ as e:\n    print(\"Error:\", e)\n"
  },
  "wynik": "Hel: 54.6°N, 18.8°E\nError: 'tuple' object does not support item assignment\n"
 },
 "pz-kolekcje-07": {
  "title": "Customers of two shops",
  "sytuacja": "<p>A chain has two shops and knows the customer numbers of each. The marketing team asks: which customers buy in both shops (they will get a loyalty card), which only in shop A, and how many customers there are in total.</p>",
  "dane": "sets <code>shop_a</code> and <code>shop_b</code> (customer numbers) in the starter code.",
  "odpowiedz": "three sorted lists: in both, only A, everyone (with the count) + a one-sentence conclusion for marketing.",
  "wniosek": "Customers 102 and 107 get the card — only they buy in both shops; in total the chain has 7 customers.",
  "html": "<p>A chain has two shops and knows the customer numbers of each. The marketing team asks: which customers buy in both shops (they will get a loyalty card), which only in shop A, and how many customers there are in total.</p><p><b>Data:</b> sets <code>shop_a</code> and <code>shop_b</code> (customer numbers) in the starter code.</p><p><b>Answer:</b> three sorted lists: in both, only A, everyone (with the count) + a one-sentence conclusion for marketing.</p>",
  "starter": "shop_a = {101, 102, 105, 107, 110}\nshop_b = {102, 103, 107, 111}\n\n# TODO: customers of both shops at once\nprint(\"In both:\", ___)\n\n# TODO: customers of shop A only\n\n# TODO: all customers together and their count\n",
  "solution": "shop_a = {101, 102, 105, 107, 110}\nshop_b = {102, 103, 107, 111}\n\nprint(\"In both:\", sorted(shop_a & shop_b))\nprint(\"Only A:\", sorted(shop_a - shop_b))\neveryone = shop_a | shop_b\nprint(\"Everyone:\", sorted(everyone), len(everyone))\n",
  "stopnie": {
   "1": "shop_a = {101, 102, 105, 107, 110}\nshop_b = {102, 103, 107, 111}\n\n",
   "2": "shop_a = {101, 102, 105, 107, 110}\nshop_b = {102, 103, 107, 111}\n\n# TODO: customers of both shops at once\nprint(\"In both:\", ___)\n\n# TODO: customers of shop A only\n\n# TODO: all customers together and their count\n",
   "3": "shop_a = {101, 102, 105, 107, 110}\nshop_b = {102, 103, 107, 111}\n\nprint(\"In both:\", sorted(shop_a & shop_b))\nprint(\"Only A:\", sorted(shop_a ___ shop_b))\neveryone = ___\nprint(\"Everyone:\", sorted(everyone), len(everyone))\n",
   "4": "shop_a = {101, 102, 105, 107, 110}\nshop_b = {102, 103, 107, 111}\n\n# & = \"here and here\"\nprint(\"In both:\", sorted(shop_a ___ shop_b))\n# - = \"in A, but not in B\"\nprint(\"Only A:\", sorted(shop_a - ___))\n# | = \"here or here\" (everyone, no repeats)\neveryone = shop_a ___ shop_b\nprint(\"Everyone:\", sorted(everyone), ___(everyone))\n"
  },
  "wynik": "In both: [102, 107]\nOnly A: [101, 105, 110]\nEveryone: [101, 102, 103, 105, 107, 110, 111] 7\n"
 },
 "pz-kolekcje-08": {
  "title": "What sells best?",
  "sytuacja": "<p>The owner of a local shop wrote down the categories of the last six sales. They wonder whether to add a shelf for drinks.</p><p>How many times was something from each category sold, and which one was the most frequent?</p>",
  "dane": "list <code>categories</code> in the starter code.",
  "odpowiedz": "a dictionary \"category → how many times\" and the categories from the most frequent + a one-sentence conclusion for the owner.",
  "wniosek": "Drinks sold 3 times — the most of all categories; but this is only six sales, too few to add a shelf right away — it is worth counting sales from several weeks.",
  "html": "<p>The owner of a local shop wrote down the categories of the last six sales. They wonder whether to add a shelf for drinks.</p><p>How many times was something from each category sold, and which one was the most frequent?</p><p><b>Data:</b> list <code>categories</code> in the starter code.</p><p><b>Answer:</b> a dictionary \"category → how many times\" and the categories from the most frequent + a one-sentence conclusion for the owner.</p>",
  "starter": "categories = [\"drinks\", \"bread\", \"drinks\", \"dairy\", \"drinks\", \"bread\"]\n\ncounter = {}\n# TODO: for each category increase its counter by 1 (0 if the category was not there yet)\nfor k in categories:\n    counter[k] = ___\n\n# TODO: print the dictionary, and then the categories from the most frequent\n",
  "solution": "categories = [\"drinks\", \"bread\", \"drinks\", \"dairy\", \"drinks\", \"bread\"]\n\ncounter = {}\nfor k in categories:\n    counter[k] = counter.get(k, 0) + 1\nprint(counter)\nfor k, count in sorted(counter.items(), key=lambda p: p[1], reverse=True):\n    print(k, count)\n",
  "stopnie": {
   "1": "categories = [\"drinks\", \"bread\", \"drinks\", \"dairy\", \"drinks\", \"bread\"]\n\n",
   "2": "categories = [\"drinks\", \"bread\", \"drinks\", \"dairy\", \"drinks\", \"bread\"]\n\ncounter = {}\n# TODO: for each category increase its counter by 1 (0 if the category was not there yet)\nfor k in categories:\n    counter[k] = ___\n\n# TODO: print the dictionary, and then the categories from the most frequent\n",
   "3": "categories = [\"drinks\", \"bread\", \"drinks\", \"dairy\", \"drinks\", \"bread\"]\n\ncounter = {}\nfor k in categories:\n    counter[k] = counter.get(k, 0) + 1\nprint(counter)\nfor k, count in sorted(counter.items(), key=lambda p: ___, reverse=___):\n    print(k, count)\n",
   "4": "categories = [\"drinks\", \"bread\", \"drinks\", \"dairy\", \"drinks\", \"bread\"]\n\ncounter = {}\nfor k in categories:\n    # .get(k, 0) = the count so far or 0\n    counter[k] = counter.get(k, ___) + 1\nprint(counter)\n# p is a pair (category, count); p[1] = count; reverse=True = from the largest\nfor k, count in sorted(counter.items(), key=lambda p: p[___], reverse=True):\n    print(k, ___)\n"
  },
  "wynik": "{'drinks': 3, 'bread': 2, 'dairy': 1}\ndrinks 3\nbread 2\ndairy 1\n"
 },
 "pz-kolekcje-09": {
  "title": "Who passed the mock exam?",
  "sytuacja": "<p>A teacher has two separate lists: student names and their points from the mock exam, in the same order. They want it in one place (name → points) and to know who passed — the threshold is <b>70 points</b>.</p>",
  "dane": "lists <code>students</code> and <code>points</code> in the starter code.",
  "odpowiedz": "a dictionary \"name → points\" and the names of the people who passed + a one-sentence conclusion.",
  "wniosek": "Alice (78) and Bob (91) passed; Cyril has 64 points and did not reach the threshold of 70.",
  "html": "<p>A teacher has two separate lists: student names and their points from the mock exam, in the same order. They want it in one place (name → points) and to know who passed — the threshold is <b>70 points</b>.</p><p><b>Data:</b> lists <code>students</code> and <code>points</code> in the starter code.</p><p><b>Answer:</b> a dictionary \"name → points\" and the names of the people who passed + a one-sentence conclusion.</p>",
  "starter": "students = [\"Alice\", \"Bob\", \"Cyril\"]\npoints = [78, 91, 64]\n\n# TODO: combine the two lists into a dictionary name → points\nresults = ___\n\n# TODO: print the dictionary\n\n# TODO: print the names of people with at least 70 points\n",
  "solution": "students = [\"Alice\", \"Bob\", \"Cyril\"]\npoints = [78, 91, 64]\n\nresults = dict(zip(students, points))\nprint(results)\nfor name, p in results.items():\n    if p >= 70:\n        print(name)\n",
  "stopnie": {
   "1": "students = [\"Alice\", \"Bob\", \"Cyril\"]\npoints = [78, 91, 64]\n\n",
   "2": "students = [\"Alice\", \"Bob\", \"Cyril\"]\npoints = [78, 91, 64]\n\n# TODO: combine the two lists into a dictionary name → points\nresults = ___\n\n# TODO: print the dictionary\n\n# TODO: print the names of people with at least 70 points\n",
   "3": "students = [\"Alice\", \"Bob\", \"Cyril\"]\npoints = [78, 91, 64]\n\nresults = dict(zip(students, points))\nprint(results)\nfor name, p in results.___():\n    if p >= ___:\n        print(name)\n",
   "4": "students = [\"Alice\", \"Bob\", \"Cyril\"]\npoints = [78, 91, 64]\n\n# zip joins lists into pairs, dict makes a dictionary from the pairs\nresults = dict(___(students, points))\nprint(results)\nfor name, p in results.items():\n    # threshold from the task text\n    if p >= ___:\n        print(___)\n"
  },
  "wynik": "{'Alice': 78, 'Bob': 91, 'Cyril': 64}\nAlice\nBob\n"
 },
 "pz-kolekcje-10": {
  "title": "The fastest commute to work",
  "sytuacja": "<p>You record in an app how you get to work and how long it takes. After a week you have five trips: by bike, by bus and on foot. You wonder what to use every day.</p><p>How long does the commute take on average with each mode?</p>",
  "dane": "list of dictionaries <code>trips</code> (<code>mode</code>, <code>min</code>) in the starter code.",
  "odpowiedz": "each mode of transport with its mean time (1 decimal place) + a one-sentence conclusion.",
  "wniosek": "By bike I need 13.0 min on average, on foot 18.0 min, and by bus as much as 32.0 min — every day I choose the bike.",
  "html": "<p>You record in an app how you get to work and how long it takes. After a week you have five trips: by bike, by bus and on foot. You wonder what to use every day.</p><p>How long does the commute take on average with each mode?</p><p><b>Data:</b> list of dictionaries <code>trips</code> (<code>mode</code>, <code>min</code>) in the starter code.</p><p><b>Answer:</b> each mode of transport with its mean time (1 decimal place) + a one-sentence conclusion.</p>",
  "starter": "trips = [{\"mode\": \"bike\", \"min\": 15}, {\"mode\": \"bus\", \"min\": 29}, {\"mode\": \"bike\", \"min\": 11},\n             {\"mode\": \"bus\", \"min\": 35}, {\"mode\": \"walk\", \"min\": 18}]\n\ntimes = {}\n# TODO: collect the times in a dictionary: mode → list of times\nfor p in trips:\n    ___\n\n# TODO: for each mode print the mean time (1 decimal place)\n",
  "solution": "trips = [{\"mode\": \"bike\", \"min\": 15}, {\"mode\": \"bus\", \"min\": 29}, {\"mode\": \"bike\", \"min\": 11},\n             {\"mode\": \"bus\", \"min\": 35}, {\"mode\": \"walk\", \"min\": 18}]\n\ntimes = {}\nfor p in trips:\n    times.setdefault(p[\"mode\"], []).append(p[\"min\"])\nfor mode, values in times.items():\n    print(f\"{mode}: {sum(values) / len(values):.1f} min\")\n",
  "stopnie": {
   "1": "trips = [{\"mode\": \"bike\", \"min\": 15}, {\"mode\": \"bus\", \"min\": 29}, {\"mode\": \"bike\", \"min\": 11},\n             {\"mode\": \"bus\", \"min\": 35}, {\"mode\": \"walk\", \"min\": 18}]\n\n",
   "2": "trips = [{\"mode\": \"bike\", \"min\": 15}, {\"mode\": \"bus\", \"min\": 29}, {\"mode\": \"bike\", \"min\": 11},\n             {\"mode\": \"bus\", \"min\": 35}, {\"mode\": \"walk\", \"min\": 18}]\n\ntimes = {}\n# TODO: collect the times in a dictionary: mode → list of times\nfor p in trips:\n    ___\n\n# TODO: for each mode print the mean time (1 decimal place)\n",
   "3": "trips = [{\"mode\": \"bike\", \"min\": 15}, {\"mode\": \"bus\", \"min\": 29}, {\"mode\": \"bike\", \"min\": 11},\n             {\"mode\": \"bus\", \"min\": 35}, {\"mode\": \"walk\", \"min\": 18}]\n\ntimes = {}\nfor p in trips:\n    times.setdefault(p[\"mode\"], []).append(___)\nfor mode, values in times.items():\n    print(f\"{mode}: {___:.1f} min\")\n",
   "4": "trips = [{\"mode\": \"bike\", \"min\": 15}, {\"mode\": \"bus\", \"min\": 29}, {\"mode\": \"bike\", \"min\": 11},\n             {\"mode\": \"bus\", \"min\": 35}, {\"mode\": \"walk\", \"min\": 18}]\n\ntimes = {}\nfor p in trips:\n    # setdefault(key, []) = an empty list when the key is not there yet\n    times.setdefault(p[___], []).append(p[\"min\"])\nfor mode, values in times.items():\n    # mean = sum / number of elements\n    print(f\"{mode}: {sum(values) / ___(values):.1f} min\")\n"
  },
  "wynik": "bike: 13.0 min\nbus: 32.0 min\nwalk: 18.0 min\n"
 },
 "pz-kolekcje-11": {
  "title": "Who works in which department?",
  "sytuacja": "<p>HR has a list with each employee's department. The new manager asks the other way round: \"who is in each department and how many people does each department have?\".</p>",
  "dane": "dictionary <code>departments</code> (employee → department) in the starter code.",
  "odpowiedz": "departments in alphabetical order: name, number of people and sorted names + a one-sentence conclusion.",
  "wniosek": "HR and IT have 2 people each, and only Peter works in Sales (1 person).",
  "html": "<p>HR has a list with each employee's department. The new manager asks the other way round: \"who is in each department and how many people does each department have?\".</p><p><b>Data:</b> dictionary <code>departments</code> (employee → department) in the starter code.</p><p><b>Answer:</b> departments in alphabetical order: name, number of people and sorted names + a one-sentence conclusion.</p>",
  "starter": "departments = {\"Olivia\": \"IT\", \"John\": \"HR\", \"Eve\": \"IT\", \"Peter\": \"Sales\", \"Isabel\": \"HR\"}\n\nmembers = {}\n# TODO: for each (person, department) pair add the person to the list of their department\nfor person, dept in departments.items():\n    ___\n\n# TODO: print the departments alphabetically: name, number of people, sorted names\n",
  "solution": "departments = {\"Olivia\": \"IT\", \"John\": \"HR\", \"Eve\": \"IT\", \"Peter\": \"Sales\", \"Isabel\": \"HR\"}\n\nmembers = {}\nfor person, dept in departments.items():\n    members.setdefault(dept, []).append(person)\nfor dept in sorted(members):\n    print(dept, len(members[dept]), sorted(members[dept]))\n",
  "stopnie": {
   "1": "departments = {\"Olivia\": \"IT\", \"John\": \"HR\", \"Eve\": \"IT\", \"Peter\": \"Sales\", \"Isabel\": \"HR\"}\n\n",
   "2": "departments = {\"Olivia\": \"IT\", \"John\": \"HR\", \"Eve\": \"IT\", \"Peter\": \"Sales\", \"Isabel\": \"HR\"}\n\nmembers = {}\n# TODO: for each (person, department) pair add the person to the list of their department\nfor person, dept in departments.items():\n    ___\n\n# TODO: print the departments alphabetically: name, number of people, sorted names\n",
   "3": "departments = {\"Olivia\": \"IT\", \"John\": \"HR\", \"Eve\": \"IT\", \"Peter\": \"Sales\", \"Isabel\": \"HR\"}\n\nmembers = {}\nfor person, dept in departments.items():\n    members.setdefault(___, []).append(___)\nfor dept in sorted(members):\n    print(dept, len(members[dept]), ___)\n",
   "4": "departments = {\"Olivia\": \"IT\", \"John\": \"HR\", \"Eve\": \"IT\", \"Peter\": \"Sales\", \"Isabel\": \"HR\"}\n\nmembers = {}\nfor person, dept in departments.items():\n    # the department is the key; the person goes onto that department's list\n    members.setdefault(dept, []).___(person)\nfor dept in ___(members):\n    print(dept, len(members[___]), sorted(members[dept]))\n"
  },
  "wynik": "HR 2 ['Isabel', 'John']\nIT 2 ['Eve', 'Olivia']\nSales 1 ['Peter']\n"
 },
 "pz-kolekcje-12": {
  "title": "Two warehouses in one inventory",
  "sytuacja": "<p>A wholesaler has two warehouses and each keeps its own inventory. The boss wants one shared inventory: how much of each item there is in total and how many pieces altogether. A colleague suggests \"just merging the dictionaries\" — check what that would give, too.</p>",
  "dane": "dictionaries <code>store1</code> and <code>store2</code> (item → pieces) in the starter code.",
  "odpowiedz": "items in alphabetical order with the quantity, the total number of pieces and, for comparison, the \"colleague's merge\" + a one-sentence conclusion.",
  "wniosek": "There are 345 pieces in total (e.g. 150 wood screws); the colleague's merge would show only 30 wood screws, because it overwrites the values instead of adding them up.",
  "html": "<p>A wholesaler has two warehouses and each keeps its own inventory. The boss wants one shared inventory: how much of each item there is in total and how many pieces altogether. A colleague suggests \"just merging the dictionaries\" — check what that would give, too.</p><p><b>Data:</b> dictionaries <code>store1</code> and <code>store2</code> (item → pieces) in the starter code.</p><p><b>Answer:</b> items in alphabetical order with the quantity, the total number of pieces and, for comparison, the \"colleague's merge\" + a one-sentence conclusion.</p>",
  "starter": "store1 = {\"wood screws\": 120, \"nuts\": 80, \"washers\": 50}\nstore2 = {\"nuts\": 40, \"anchors\": 25, \"wood screws\": 30}\n\n# TODO: start with a copy of the first warehouse\ntotal = ___\n\n# TODO: add the quantities from the second warehouse (0 if the item was not there yet)\n\n# TODO: print the items alphabetically with the quantity and the sum of all pieces\n\n# TODO: for comparison print {**store1, **store2}\n",
  "solution": "store1 = {\"wood screws\": 120, \"nuts\": 80, \"washers\": 50}\nstore2 = {\"nuts\": 40, \"anchors\": 25, \"wood screws\": 30}\n\ntotal = dict(store1)\nfor item, qty in store2.items():\n    total[item] = total.get(item, 0) + qty\nfor item in sorted(total):\n    print(item, total[item])\nprint(\"Total pieces:\", sum(total.values()))\nprint({**store1, **store2})     # overwrite, not a sum!\n",
  "stopnie": {
   "1": "store1 = {\"wood screws\": 120, \"nuts\": 80, \"washers\": 50}\nstore2 = {\"nuts\": 40, \"anchors\": 25, \"wood screws\": 30}\n\n",
   "2": "store1 = {\"wood screws\": 120, \"nuts\": 80, \"washers\": 50}\nstore2 = {\"nuts\": 40, \"anchors\": 25, \"wood screws\": 30}\n\n# TODO: start with a copy of the first warehouse\ntotal = ___\n\n# TODO: add the quantities from the second warehouse (0 if the item was not there yet)\n\n# TODO: print the items alphabetically with the quantity and the sum of all pieces\n\n# TODO: for comparison print {**store1, **store2}\n",
   "3": "store1 = {\"wood screws\": 120, \"nuts\": 80, \"washers\": 50}\nstore2 = {\"nuts\": 40, \"anchors\": 25, \"wood screws\": 30}\n\ntotal = dict(store1)\nfor item, qty in store2.items():\n    total[item] = ___\nfor item in sorted(total):\n    print(item, total[item])\nprint(\"Total pieces:\", sum(total.___()))\nprint({**store1, **store2})\n",
   "4": "store1 = {\"wood screws\": 120, \"nuts\": 80, \"washers\": 50}\nstore2 = {\"nuts\": 40, \"anchors\": 25, \"wood screws\": 30}\n\n# dict(...) = a copy, so that store1 does not change\ntotal = ___(store1)\nfor item, qty in store2.items():\n    # quantity so far (or 0) + quantity from the second warehouse\n    total[item] = total.get(item, ___) + qty\nfor item in sorted(total):\n    print(item, total[___])\n# .values() = the quantities only\nprint(\"Total pieces:\", ___(total.values()))\nprint({**store1, **store2})\n"
  },
  "wynik": "anchors 25\nnuts 120\nwashers 50\nwood screws 150\nTotal pieces: 345\n{'wood screws': 30, 'nuts': 40, 'washers': 50, 'anchors': 25}\n"
 },
 "pz-kolekcje-13": {
  "title": "Orders sent several times",
  "sytuacja": "<p>The export system got stuck and some order numbers went into the file several times. Accounting wants a list without repeats — but in the same order in which the orders came in — and to know which numbers repeated and how many entries must be removed.</p>",
  "dane": "list <code>orders</code> (order numbers) in the starter code.",
  "odpowiedz": "the list without repeats (in the order of first appearance), the sorted repeated numbers and the number of removed entries + a one-sentence conclusion.",
  "wniosek": "Orders 3 and 5 were repeated; after removing 3 extra entries, 5 orders remain in the original order.",
  "html": "<p>The export system got stuck and some order numbers went into the file several times. Accounting wants a list without repeats — but in the same order in which the orders came in — and to know which numbers repeated and how many entries must be removed.</p><p><b>Data:</b> list <code>orders</code> (order numbers) in the starter code.</p><p><b>Answer:</b> the list without repeats (in the order of first appearance), the sorted repeated numbers and the number of removed entries + a one-sentence conclusion.</p>",
  "starter": "orders = [5, 3, 5, 8, 3, 9, 5, 1]\n\nseen, repeated, unique = set(), set(), []\n# TODO: for each number: if it was already seen — add it to repeated,\n#   and if not — remember it in seen and add it to the list unique\nfor order in orders:\n    ___\n\n# TODO: print unique, the sorted repeated numbers and the number of removed entries\n",
  "solution": "orders = [5, 3, 5, 8, 3, 9, 5, 1]\n\nseen, repeated, unique = set(), set(), []\nfor order in orders:\n    if order in seen:\n        repeated.add(order)\n    else:\n        seen.add(order)\n        unique.append(order)\nprint(unique)\nprint(sorted(repeated), len(orders) - len(unique))\n",
  "stopnie": {
   "1": "orders = [5, 3, 5, 8, 3, 9, 5, 1]\n\n",
   "2": "orders = [5, 3, 5, 8, 3, 9, 5, 1]\n\nseen, repeated, unique = set(), set(), []\n# TODO: for each number: if it was already seen — add it to repeated,\n#   and if not — remember it in seen and add it to the list unique\nfor order in orders:\n    ___\n\n# TODO: print unique, the sorted repeated numbers and the number of removed entries\n",
   "3": "orders = [5, 3, 5, 8, 3, 9, 5, 1]\n\nseen, repeated, unique = set(), set(), []\nfor order in orders:\n    if order in seen:\n        repeated.add(order)\n    else:\n        seen.___(order)\n        unique.___(order)\nprint(unique)\nprint(sorted(repeated), ___)\n",
   "4": "orders = [5, 3, 5, 8, 3, 9, 5, 1]\n\nseen, repeated, unique = set(), set(), []\nfor order in orders:\n    # have we already seen this number?\n    if order ___ seen:\n        repeated.add(order)\n    else:\n        # you add to a set with .add, to a list with .append\n        seen.add(order)\n        unique.append(___)\nprint(unique)\n# removed entries = length of the whole list minus the number of unique ones\nprint(sorted(repeated), len(orders) - ___(unique))\n"
  },
  "wynik": "[5, 3, 8, 9, 1]\n[3, 5] 3\n"
 }
});
