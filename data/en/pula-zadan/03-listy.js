// EN — nakładka puli zadań (AUTOGENEROWANE: _dev/narzedzia/en/partie/pula.py zbuduj z partie/pula-*.txt). Nie edytować ręcznie.
Object.assign(window.EN_PULA = window.EN_PULA || {}, {
 "pz-listy-01": {
  "title": "Weather on Monday, Wednesday and Sunday",
  "sytuacja": "<p>You have the temperatures for the whole week, from Monday to Sunday. Mum asks: \"what was the weather like on Monday, on Wednesday and on Sunday?\".</p><p>Read these three days from the list.</p>",
  "dane": "list <code>temp</code> in the starter code — temperatures (°C) for 7 days, from Monday to Sunday.",
  "odpowiedz": "three lines with the name of the day and the temperature + a one-sentence conclusion.",
  "wniosek": "On Monday it was 3°C, on Wednesday 9°C, and on Sunday 8°C — the middle of the week was warmer than its start.",
  "html": "<p>You have the temperatures for the whole week, from Monday to Sunday. Mum asks: \"what was the weather like on Monday, on Wednesday and on Sunday?\".</p><p>Read these three days from the list.</p><p><b>Data:</b> list <code>temp</code> in the starter code — temperatures (°C) for 7 days, from Monday to Sunday.</p><p><b>Answer:</b> three lines with the name of the day and the temperature + a one-sentence conclusion.</p>",
  "starter": "temp = [3, 5, 9, 12, 15, 14, 8]\n\n# TODO: Monday = the first element of the list (we count from 0!)\nprint(\"Monday:\", ___)\n\n# TODO: Wednesday = the third element\n\n# TODO: Sunday = the last element (a negative number counts from the end)\n",
  "solution": "temp = [3, 5, 9, 12, 15, 14, 8]\n\nprint(\"Monday:\", temp[0])\nprint(\"Wednesday:\", temp[2])      # third element = index 2\nprint(\"Sunday:\", temp[-1]) # -1 = the last one\n",
  "stopnie": {
   "1": "temp = [3, 5, 9, 12, 15, 14, 8]\n\n",
   "2": "temp = [3, 5, 9, 12, 15, 14, 8]\n\n# TODO: Monday = the first element of the list (we count from 0!)\nprint(\"Monday:\", ___)\n\n# TODO: Wednesday = the third element\n\n# TODO: Sunday = the last element (a negative number counts from the end)\n",
   "3": "temp = [3, 5, 9, 12, 15, 14, 8]\n\nprint(\"Monday:\", temp[0])\nprint(\"Wednesday:\", temp[___])\nprint(\"Sunday:\", ___)\n",
   "4": "temp = [3, 5, 9, 12, 15, 14, 8]\n\n# positions: Mon=0, Tue=1, Wed=2 …\nprint(\"Monday:\", temp[___])\nprint(\"Wednesday:\", temp[___])\n# -1 = the last element\nprint(\"Sunday:\", temp[___])\n"
  },
  "wynik": "Monday: 3\nWednesday: 9\nSunday: 8\n"
 },
 "pz-listy-02": {
  "title": "Work week versus weekend",
  "sytuacja": "<p>You are planning a barbecue and looking at last week's temperatures. You want to see separately: the first 3 days, the whole work week (Mon–Fri) and the weekend.</p><p>Was it warmer at the weekend than at the start of the week?</p>",
  "dane": "list <code>temp</code> in the starter code — temperatures (°C) for 7 days, from Monday to Sunday.",
  "odpowiedz": "three lines with parts of the list: first 3 days, weekend, working days + a one-sentence conclusion.",
  "wniosek": "The weekend (14 and 8°C) was clearly warmer than the first 3 days (3, 5 and 9°C).",
  "html": "<p>You are planning a barbecue and looking at last week's temperatures. You want to see separately: the first 3 days, the whole work week (Mon–Fri) and the weekend.</p><p>Was it warmer at the weekend than at the start of the week?</p><p><b>Data:</b> list <code>temp</code> in the starter code — temperatures (°C) for 7 days, from Monday to Sunday.</p><p><b>Answer:</b> three lines with parts of the list: first 3 days, weekend, working days + a one-sentence conclusion.</p>",
  "starter": "temp = [3, 5, 9, 12, 15, 14, 8]\n\n# TODO: the first 3 days (a part of the list from the start)\nprint(\"First 3 days:\", ___)\n\n# TODO: weekend = the last 2 days\n\n# TODO: working days = the first 5 days\n",
  "solution": "temp = [3, 5, 9, 12, 15, 14, 8]\n\nprint(\"First 3 days:\", temp[:3])\nprint(\"Weekend:\", temp[-2:])\nprint(\"Working days:\", temp[:5])\n",
  "stopnie": {
   "1": "temp = [3, 5, 9, 12, 15, 14, 8]\n\n",
   "2": "temp = [3, 5, 9, 12, 15, 14, 8]\n\n# TODO: the first 3 days (a part of the list from the start)\nprint(\"First 3 days:\", ___)\n\n# TODO: weekend = the last 2 days\n\n# TODO: working days = the first 5 days\n",
   "3": "temp = [3, 5, 9, 12, 15, 14, 8]\n\nprint(\"First 3 days:\", temp[:3])\nprint(\"Weekend:\", temp[___:])\nprint(\"Working days:\", temp[:___])\n",
   "4": "temp = [3, 5, 9, 12, 15, 14, 8]\n\n# [:3] = from the start up to position 3 (without it) → positions 0, 1, 2\nprint(\"First 3 days:\", temp[:___])\n# [-2:] = from the second to last to the end\nprint(\"Weekend:\", temp[___:])\nprint(\"Working days:\", temp[___])\n"
  },
  "wynik": "First 3 days: [3, 5, 9]\nWeekend: [14, 8]\nWorking days: [3, 5, 9, 12, 15]\n"
 },
 "pz-listy-03": {
  "title": "Every other day and the week backwards",
  "sytuacja": "<p>The weather station is broken, and from next week it will measure only every other day. You want to check on this week's data how that would look: readings from the odd days (Mon, Wed, Fri, Sun) and the even days (Tue, Thu, Sat). At the end, show the week from Sunday to Monday.</p><p>Can you still see from the odd days alone when it was warmest?</p>",
  "dane": "list <code>temp</code> in the starter code — temperatures (°C) for 7 days, from Monday to Sunday.",
  "odpowiedz": "three lists: every other one from the first, every other one from the second, the whole week from the end + a one-sentence conclusion.",
  "wniosek": "The odd days alone [3, 9, 15, 8] also show the peak on Friday (15°C), so measuring every other day is enough to see the general trend.",
  "html": "<p>The weather station is broken, and from next week it will measure only every other day. You want to check on this week's data how that would look: readings from the odd days (Mon, Wed, Fri, Sun) and the even days (Tue, Thu, Sat). At the end, show the week from Sunday to Monday.</p><p>Can you still see from the odd days alone when it was warmest?</p><p><b>Data:</b> list <code>temp</code> in the starter code — temperatures (°C) for 7 days, from Monday to Sunday.</p><p><b>Answer:</b> three lists: every other one from the first, every other one from the second, the whole week from the end + a one-sentence conclusion.</p>",
  "starter": "temp = [3, 5, 9, 12, 15, 14, 8]\n\n# TODO: every other reading, starting from the first\nprint(___)\n\n# TODO: every other reading, starting from the second\n\n# TODO: the whole week from the end\n",
  "solution": "temp = [3, 5, 9, 12, 15, 14, 8]\n\nprint(temp[::2])    # indexes 0, 2, 4, 6\nprint(temp[1::2])   # indexes 1, 3, 5\nprint(temp[::-1])   # from the end\n",
  "stopnie": {
   "1": "temp = [3, 5, 9, 12, 15, 14, 8]\n\n",
   "2": "temp = [3, 5, 9, 12, 15, 14, 8]\n\n# TODO: every other reading, starting from the first\nprint(___)\n\n# TODO: every other reading, starting from the second\n\n# TODO: the whole week from the end\n",
   "3": "temp = [3, 5, 9, 12, 15, 14, 8]\n\nprint(temp[::2])\nprint(temp[___::2])\nprint(temp[___])\n",
   "4": "temp = [3, 5, 9, 12, 15, 14, 8]\n\n# [start:stop:step] — step 2 = every other one\nprint(temp[::___])\n# start 1 = start from the second element\nprint(temp[___::2])\n# step -1 = go from the end\nprint(temp[::___])\n"
  },
  "wynik": "[3, 9, 15, 8]\n[5, 12, 14]\n[8, 14, 15, 12, 9, 5, 3]\n"
 },
 "pz-listy-04": {
  "title": "Readings added as they come",
  "sytuacja": "<p>You collect temperature readings in a greenhouse. In the morning the list is empty; during the day <b>21</b>, <b>19</b> and <b>24</b>°C come in, one after another. In the evening it turns out you forgot the morning reading of <b>18</b>°C — it must go at the very start of the list.</p><p>What does the list look like at the end of the day, and how many readings does it have?</p>",
  "dane": "none — you start from an empty list <code>readings = []</code>.",
  "odpowiedz": "the list of readings and their number in one line + a one-sentence conclusion.",
  "wniosek": "At the end of the day the list is [18, 21, 19, 24] — 4 readings, and the morning one is first.",
  "html": "<p>You collect temperature readings in a greenhouse. In the morning the list is empty; during the day <b>21</b>, <b>19</b> and <b>24</b>°C come in, one after another. In the evening it turns out you forgot the morning reading of <b>18</b>°C — it must go at the very start of the list.</p><p>What does the list look like at the end of the day, and how many readings does it have?</p><p><b>Data:</b> none — you start from an empty list <code>readings = []</code>.</p><p><b>Answer:</b> the list of readings and their number in one line + a one-sentence conclusion.</p>",
  "starter": "readings = []\n# TODO: append 21, 19 and 24 to the end of the list, one after another\nreadings.___\n\n# TODO: insert 18 at the very start of the list\n\n# TODO: print the list and its length\n",
  "solution": "readings = []\nreadings.append(21)\nreadings.append(19)\nreadings.append(24)\nreadings.insert(0, 18)    # at position 0, the rest moves to the right\nprint(readings, len(readings))\n",
  "stopnie": {
   "1": "",
   "2": "readings = []\n# TODO: append 21, 19 and 24 to the end of the list, one after another\nreadings.___\n\n# TODO: insert 18 at the very start of the list\n\n# TODO: print the list and its length\n",
   "3": "readings = []\nreadings.append(21)\nreadings.append(___)\nreadings.append(___)\nreadings.insert(___, ___)\nprint(readings, len(readings))\n",
   "4": "readings = []\n# .append(x) = add x at the end\nreadings.append(21)\nreadings.___(19)\nreadings.append(___)\n# .insert(position, value) — position 0 = the start\nreadings.insert(___, 18)\nprint(readings, ___(readings))\n"
  },
  "wynik": "[18, 21, 19, 24] 4\n"
 },
 "pz-listy-05": {
  "title": "How much did I spend this week?",
  "sytuacja": "<p>You write down your expenses for the last 6 days: <b>42, 18, 75, 30, 12 and 63 PLN</b>. You want to know how much you spent in total, how much on average per day, and what the smallest and largest expense was.</p><p>Did you stay within the budget of <b>50 PLN</b> a day on average?</p>",
  "dane": "list <code>expenses</code> in the starter code.",
  "odpowiedz": "sum, mean (2 decimal places), minimum and maximum + a one-sentence conclusion.",
  "wniosek": "I spent 240 PLN in total, 40.00 PLN per day on average — I stay within the 50 PLN budget, although on one day I spent as much as 75 PLN.",
  "html": "<p>You write down your expenses for the last 6 days: <b>42, 18, 75, 30, 12 and 63 PLN</b>. You want to know how much you spent in total, how much on average per day, and what the smallest and largest expense was.</p><p>Did you stay within the budget of <b>50 PLN</b> a day on average?</p><p><b>Data:</b> list <code>expenses</code> in the starter code.</p><p><b>Answer:</b> sum, mean (2 decimal places), minimum and maximum + a one-sentence conclusion.</p>",
  "starter": "expenses = [42, 18, 75, 30, 12, 63]\n\n# TODO: sum of the expenses\ntotal = ___\n\n# TODO: mean = sum divided by the number of days\n\n# TODO: print the sum, the mean (2 decimal places), the smallest and the largest expense\n",
  "solution": "expenses = [42, 18, 75, 30, 12, 63]\n\ntotal = sum(expenses)\nmean = total / len(expenses)\nprint(\"Sum:\", total)\nprint(f\"Mean: {mean:.2f}\")\nprint(\"Min:\", min(expenses), \"Max:\", max(expenses))\n",
  "stopnie": {
   "1": "expenses = [42, 18, 75, 30, 12, 63]\n\n",
   "2": "expenses = [42, 18, 75, 30, 12, 63]\n\n# TODO: sum of the expenses\ntotal = ___\n\n# TODO: mean = sum divided by the number of days\n\n# TODO: print the sum, the mean (2 decimal places), the smallest and the largest expense\n",
   "3": "expenses = [42, 18, 75, 30, 12, 63]\n\ntotal = sum(expenses)\nmean = total / ___\nprint(\"Sum:\", total)\nprint(f\"Mean: {mean:.2f}\")\nprint(\"Min:\", ___, \"Max:\", ___)\n",
   "4": "expenses = [42, 18, 75, 30, 12, 63]\n\n# sum() adds all numbers in the list\ntotal = ___(expenses)\n# len() = how many elements (days) there are\nmean = total / ___(expenses)\nprint(\"Sum:\", total)\nprint(f\"Mean: {mean:___}\")\n# min() and max() = the smallest and the largest element\nprint(\"Min:\", ___(expenses), \"Max:\", ___(expenses))\n"
  },
  "wynik": "Sum: 240\nMean: 40.00\nMin: 12 Max: 75\n"
 },
 "pz-listy-06": {
  "title": "Milk on the shopping list",
  "sytuacja": "<p>Your shopping list says: bread, milk, eggs, butter and… milk again. It turns out there is still milk in the fridge, so you cross one out. Then you remember that your flatmate already bought the last item — you take it off too.</p><p>What did you take off last, and what is left to buy?</p>",
  "dane": "list <code>shopping</code> in the starter code.",
  "odpowiedz": "the removed element and the list that is left + a one-sentence conclusion.",
  "wniosek": "At the end I took off the second \"milk\", so I do not buy milk at all — bread, eggs and butter are left.",
  "html": "<p>Your shopping list says: bread, milk, eggs, butter and… milk again. It turns out there is still milk in the fridge, so you cross one out. Then you remember that your flatmate already bought the last item — you take it off too.</p><p>What did you take off last, and what is left to buy?</p><p><b>Data:</b> list <code>shopping</code> in the starter code.</p><p><b>Answer:</b> the removed element and the list that is left + a one-sentence conclusion.</p>",
  "starter": "shopping = [\"bread\", \"milk\", \"eggs\", \"butter\", \"milk\"]\n\n# TODO: cross out the first \"milk\" (remove by value)\nshopping.___\n\n# TODO: take off the last item and keep it in the variable removed\n\n# TODO: print what was removed and the list that is left\n",
  "solution": "shopping = [\"bread\", \"milk\", \"eggs\", \"butter\", \"milk\"]\n\nshopping.remove(\"milk\")     # removes only the first \"milk\"\nremoved = shopping.pop()    # takes off the last element and returns it\nprint(\"Removed:\", removed)\nprint(shopping)\n",
  "stopnie": {
   "1": "shopping = [\"bread\", \"milk\", \"eggs\", \"butter\", \"milk\"]\n\n",
   "2": "shopping = [\"bread\", \"milk\", \"eggs\", \"butter\", \"milk\"]\n\n# TODO: cross out the first \"milk\" (remove by value)\nshopping.___\n\n# TODO: take off the last item and keep it in the variable removed\n\n# TODO: print what was removed and the list that is left\n",
   "3": "shopping = [\"bread\", \"milk\", \"eggs\", \"butter\", \"milk\"]\n\nshopping.remove(\"milk\")\nremoved = shopping.___()\nprint(\"Removed:\", ___)\nprint(shopping)\n",
   "4": "shopping = [\"bread\", \"milk\", \"eggs\", \"butter\", \"milk\"]\n\n# .remove(x) removes the FIRST occurrence of x\nshopping.___(\"milk\")\n# .pop() takes off the last element and gives it back\nremoved = shopping.___()\nprint(\"Removed:\", removed)\nprint(___)\n"
  },
  "wynik": "Removed: milk\n['bread', 'eggs', 'butter']\n"
 },
 "pz-listy-07": {
  "title": "The tournament podium",
  "sytuacja": "<p>You are organising a board game tournament. Seven players scored <b>56, 91, 73, 88, 64, 99 and 70</b> points. You need to announce the podium, but the list of scores must stay in the order it was written — the referee is still checking it.</p><p>Which scores made the podium? And did the original list stay unchanged?</p>",
  "dane": "list <code>points</code> in the starter code.",
  "odpowiedz": "top 3 and the original list + a one-sentence conclusion.",
  "wniosek": "The podium scores are 99, 91 and 88 points, and the referee's list stayed in its original order.",
  "html": "<p>You are organising a board game tournament. Seven players scored <b>56, 91, 73, 88, 64, 99 and 70</b> points. You need to announce the podium, but the list of scores must stay in the order it was written — the referee is still checking it.</p><p>Which scores made the podium? And did the original list stay unchanged?</p><p><b>Data:</b> list <code>points</code> in the starter code.</p><p><b>Answer:</b> top 3 and the original list + a one-sentence conclusion.</p>",
  "starter": "points = [56, 91, 73, 88, 64, 99, 70]\n\n# TODO: a new list sorted from the largest (the original must not change!)\nsorted_points = ___\n\n# TODO: top 3 = the first 3 elements of the sorted list\n\n# TODO: print top 3 and the original list\n",
  "solution": "points = [56, 91, 73, 88, 64, 99, 70]\n\nsorted_points = sorted(points, reverse=True)\ntop3 = sorted_points[:3]\nprint(\"Top 3:\", top3)\nprint(\"Original:\", points)\n",
  "stopnie": {
   "1": "points = [56, 91, 73, 88, 64, 99, 70]\n\n",
   "2": "points = [56, 91, 73, 88, 64, 99, 70]\n\n# TODO: a new list sorted from the largest (the original must not change!)\nsorted_points = ___\n\n# TODO: top 3 = the first 3 elements of the sorted list\n\n# TODO: print top 3 and the original list\n",
   "3": "points = [56, 91, 73, 88, 64, 99, 70]\n\nsorted_points = sorted(points, reverse=___)\ntop3 = sorted_points[___]\nprint(\"Top 3:\", top3)\nprint(\"Original:\", ___)\n",
   "4": "points = [56, 91, 73, 88, 64, 99, 70]\n\n# sorted() gives a NEW list; reverse=True = from the largest\nsorted_points = ___(points, reverse=True)\n# [:3] = the first three\ntop3 = sorted_points[:___]\nprint(\"Top 3:\", ___)\nprint(\"Original:\", points)\n"
  },
  "wynik": "Top 3: [99, 91, 88]\nOriginal: [56, 91, 73, 88, 64, 99, 70]\n"
 },
 "pz-listy-08": {
  "title": "The best sales month",
  "sytuacja": "<p>The boss looks at the sales from the first half of the year and asks: \"which month was the best and how much did we sell then?\". You have two lists: sales in pieces and short month names, in the same order.</p>",
  "dane": "lists <code>sales</code> (pieces) and <code>months</code> (jan … jun) in the starter code.",
  "odpowiedz": "one line like <code>Best month: … (… pcs)</code> + a one-sentence conclusion for the boss.",
  "wniosek": "April was the best — 160 pieces; after it sales dropped slightly.",
  "html": "<p>The boss looks at the sales from the first half of the year and asks: \"which month was the best and how much did we sell then?\". You have two lists: sales in pieces and short month names, in the same order.</p><p><b>Data:</b> lists <code>sales</code> (pieces) and <code>months</code> (jan … jun) in the starter code.</p><p><b>Answer:</b> one line like <code>Best month: … (… pcs)</code> + a one-sentence conclusion for the boss.</p>",
  "starter": "sales = [120, 135, 128, 160, 155, 149]\nmonths = [\"jan\", \"feb\", \"mar\", \"apr\", \"may\", \"jun\"]\n\n# TODO: the largest sales\nbest = ___\n\n# TODO: at which position of the list are these largest sales?\n\n# TODO: read the month from the same position and print the result\n",
  "solution": "sales = [120, 135, 128, 160, 155, 149]\nmonths = [\"jan\", \"feb\", \"mar\", \"apr\", \"may\", \"jun\"]\n\nbest = max(sales)\npos = sales.index(best)          # at which place the maximum is\nprint(f\"Best month: {months[pos]} ({best} pcs)\")\n",
  "stopnie": {
   "1": "sales = [120, 135, 128, 160, 155, 149]\nmonths = [\"jan\", \"feb\", \"mar\", \"apr\", \"may\", \"jun\"]\n\n",
   "2": "sales = [120, 135, 128, 160, 155, 149]\nmonths = [\"jan\", \"feb\", \"mar\", \"apr\", \"may\", \"jun\"]\n\n# TODO: the largest sales\nbest = ___\n\n# TODO: at which position of the list are these largest sales?\n\n# TODO: read the month from the same position and print the result\n",
   "3": "sales = [120, 135, 128, 160, 155, 149]\nmonths = [\"jan\", \"feb\", \"mar\", \"apr\", \"may\", \"jun\"]\n\nbest = max(sales)\npos = sales.___(best)\nprint(f\"Best month: {months[___]} ({best} pcs)\")\n",
   "4": "sales = [120, 135, 128, 160, 155, 149]\nmonths = [\"jan\", \"feb\", \"mar\", \"apr\", \"may\", \"jun\"]\n\nbest = ___(sales)\n# .index(x) = at which position x is\npos = sales.___(best)\n# the same position in the second list = the name of that month\nprint(f\"Best month: {months[___]} ({___} pcs)\")\n"
  },
  "wynik": "Best month: apr (160 pcs)\n"
 },
 "pz-listy-09": {
  "title": "Website traffic day by day",
  "sytuacja": "<p>You run an online shop. The number of visits over the next 5 days is <b>200, 230, 210, 260 and 300</b>. The boss asks how much the traffic changed from day to day and when the biggest jump up was.</p>",
  "dane": "list <code>visits</code> in the starter code.",
  "odpowiedz": "a list of changes \"today minus yesterday\" and the largest increase + a one-sentence conclusion.",
  "wniosek": "Traffic dropped only once (-20), but overall it grows; the biggest jump is 50 visits up.",
  "html": "<p>You run an online shop. The number of visits over the next 5 days is <b>200, 230, 210, 260 and 300</b>. The boss asks how much the traffic changed from day to day and when the biggest jump up was.</p><p><b>Data:</b> list <code>visits</code> in the starter code.</p><p><b>Answer:</b> a list of changes \"today minus yesterday\" and the largest increase + a one-sentence conclusion.</p>",
  "starter": "visits = [200, 230, 210, 260, 300]\n\nchanges = []\n# TODO: for each day from the second: the difference \"today minus yesterday\" appended to the list changes\nfor i in range(1, len(visits)):\n    ___\n\n# TODO: print the list of changes and the largest increase\n",
  "solution": "visits = [200, 230, 210, 260, 300]\n\nchanges = []\nfor i in range(1, len(visits)):\n    changes.append(visits[i] - visits[i - 1])\nprint(\"Changes:\", changes)\nprint(\"Largest increase:\", max(changes))\n",
  "stopnie": {
   "1": "visits = [200, 230, 210, 260, 300]\n\n",
   "2": "visits = [200, 230, 210, 260, 300]\n\nchanges = []\n# TODO: for each day from the second: the difference \"today minus yesterday\" appended to the list changes\nfor i in range(1, len(visits)):\n    ___\n\n# TODO: print the list of changes and the largest increase\n",
   "3": "visits = [200, 230, 210, 260, 300]\n\nchanges = []\nfor i in range(1, len(visits)):\n    changes.append(visits[i] - ___)\nprint(\"Changes:\", changes)\nprint(\"Largest increase:\", ___)\n",
   "4": "visits = [200, 230, 210, 260, 300]\n\nchanges = []\n# we start from 1 — the first day has no \"yesterday\"\nfor i in range(___, len(visits)):\n    # visits[i] = today, visits[i - 1] = yesterday\n    changes.append(visits[i] - visits[i - ___])\nprint(\"Changes:\", ___)\nprint(\"Largest increase:\", ___(changes))\n"
  },
  "wynik": "Changes: [30, -20, 50, 40]\nLargest increase: 50\n"
 },
 "pz-listy-10": {
  "title": "Customers for learning and for checking",
  "sytuacja": "<p>You are building your first model, which should predict whether a customer will come back to the shop. You have 10 customers. The rule: <b>80%</b> of the customers are used to teach the model, and the rest — to check how well the model does.</p><p>Which customers go to which part, and how many will there be?</p>",
  "dane": "list <code>customers</code> (10 numbers) in the starter code.",
  "odpowiedz": "two lines: the training part and the test part, each with its length + a one-sentence conclusion.",
  "wniosek": "8 customers go to learning (101–108), and 2 to checking (109 and 110).",
  "html": "<p>You are building your first model, which should predict whether a customer will come back to the shop. You have 10 customers. The rule: <b>80%</b> of the customers are used to teach the model, and the rest — to check how well the model does.</p><p>Which customers go to which part, and how many will there be?</p><p><b>Data:</b> list <code>customers</code> (10 numbers) in the starter code.</p><p><b>Answer:</b> two lines: the training part and the test part, each with its length + a one-sentence conclusion.</p>",
  "starter": "customers = [101, 102, 103, 104, 105, 106, 107, 108, 109, 110]\n\n# TODO: split point = 80% of the list length, as a whole number\nsplit_point = ___\n\n# TODO: train = elements before the point, test = from the point to the end\n\n# TODO: print both parts and their lengths\n",
  "solution": "customers = [101, 102, 103, 104, 105, 106, 107, 108, 109, 110]\n\nsplit_point = int(len(customers) * 0.8)\ntrain = customers[:split_point]\ntest = customers[split_point:]\nprint(\"Train:\", train, len(train))\nprint(\"Test:\", test, len(test))\n",
  "stopnie": {
   "1": "customers = [101, 102, 103, 104, 105, 106, 107, 108, 109, 110]\n\n",
   "2": "customers = [101, 102, 103, 104, 105, 106, 107, 108, 109, 110]\n\n# TODO: split point = 80% of the list length, as a whole number\nsplit_point = ___\n\n# TODO: train = elements before the point, test = from the point to the end\n\n# TODO: print both parts and their lengths\n",
   "3": "customers = [101, 102, 103, 104, 105, 106, 107, 108, 109, 110]\n\nsplit_point = int(len(customers) * 0.8)\ntrain = customers[___]\ntest = customers[___]\nprint(\"Train:\", train, len(train))\nprint(\"Test:\", test, len(test))\n",
   "4": "customers = [101, 102, 103, 104, 105, 106, 107, 108, 109, 110]\n\n# int() cuts off the decimal part: 10 * 0.8 = 8.0 → 8\nsplit_point = int(len(customers) * ___)\n# [:split_point] = before the point, [split_point:] = from the point to the end\ntrain = customers[:___]\ntest = customers[___:]\nprint(\"Train:\", train, len(train))\nprint(\"Test:\", test, ___(test))\n"
  },
  "wynik": "Train: [101, 102, 103, 104, 105, 106, 107, 108] 8\nTest: [109, 110] 2\n"
 },
 "pz-listy-11": {
  "title": "Where did this four come from?",
  "sytuacja": "<p>A colleague wanted to make a copy of the list <code>[1, 2, 3]</code> to experiment on it, and wrote <code>b = original</code>. He appended the number 4 to <code>b</code> — and to his surprise saw the four in the original too.</p><p>Show him what happened, and how to make a copy that is really separate.</p>",
  "dane": "list <code>original</code> in the starter code.",
  "odpowiedz": "the original after changing <code>b</code>, then the original and the real copy <code>c</code> after appending 5 + a one-sentence conclusion.",
  "wniosek": "The = sign does not copy — b is the same list, so 4 appeared in the original; the real copy c got 5, and the original stayed [1, 2, 3, 4].",
  "html": "<p>A colleague wanted to make a copy of the list <code>[1, 2, 3]</code> to experiment on it, and wrote <code>b = original</code>. He appended the number 4 to <code>b</code> — and to his surprise saw the four in the original too.</p><p>Show him what happened, and how to make a copy that is really separate.</p><p><b>Data:</b> list <code>original</code> in the starter code.</p><p><b>Answer:</b> the original after changing <code>b</code>, then the original and the real copy <code>c</code> after appending 5 + a one-sentence conclusion.</p>",
  "starter": "original = [1, 2, 3]\n\nb = original\nb.append(4)\n# TODO: print original — did it change?\nprint(\"After changing b:\", ___)\n\n# TODO: make a real copy c, append 5 to it and print original and c\n",
  "solution": "original = [1, 2, 3]\n\nb = original          # the same list under a second name\nb.append(4)\nprint(\"After changing b:\", original)\nc = original.copy()   # a new, independent list\nc.append(5)\nprint(\"original:\", original)\nprint(\"c:\", c)\n",
  "stopnie": {
   "1": "original = [1, 2, 3]\n\n",
   "2": "original = [1, 2, 3]\n\nb = original\nb.append(4)\n# TODO: print original — did it change?\nprint(\"After changing b:\", ___)\n\n# TODO: make a real copy c, append 5 to it and print original and c\n",
   "3": "original = [1, 2, 3]\n\nb = original\nb.append(4)\nprint(\"After changing b:\", original)\nc = original.___()\nc.append(___)\nprint(\"original:\", original)\nprint(\"c:\", ___)\n",
   "4": "original = [1, 2, 3]\n\n# = gives a SECOND NAME to the same list\nb = ___\nb.append(4)\nprint(\"After changing b:\", original)\n# .copy() = a new, separate list\nc = original.___()\nc.append(5)\nprint(\"original:\", ___)\nprint(\"c:\", c)\n"
  },
  "wynik": "After changing b: [1, 2, 3, 4]\noriginal: [1, 2, 3, 4]\nc: [1, 2, 3, 4, 5]\n"
 },
 "pz-listy-12": {
  "title": "Grades in the teacher's register",
  "sytuacja": "<p>A teacher keeps grades in a simple table: each row is a student, the columns are 3 tests. She asks you: what grades does the second student have, what did the third student get in the first test, and what is the mean of each student.</p><p>Who has the weakest mean?</p>",
  "dane": "list of lists <code>grades</code> (3 students × 3 tests) in the starter code.",
  "odpowiedz": "grades of student 2, the grade of student 3 in test 1, the means of all students (2 decimal places) + a one-sentence conclusion.",
  "wniosek": "Student 3 has the weakest mean (3.00) — he got 2 in the first test; student 2 is the best (4.67).",
  "html": "<p>A teacher keeps grades in a simple table: each row is a student, the columns are 3 tests. She asks you: what grades does the second student have, what did the third student get in the first test, and what is the mean of each student.</p><p>Who has the weakest mean?</p><p><b>Data:</b> list of lists <code>grades</code> (3 students × 3 tests) in the starter code.</p><p><b>Answer:</b> grades of student 2, the grade of student 3 in test 1, the means of all students (2 decimal places) + a one-sentence conclusion.</p>",
  "starter": "grades = [[4, 5, 3], [5, 5, 4], [2, 3, 4]]\n\n# TODO: grades of the second student (the whole row)\nprint(\"Student 2:\", ___)\n\n# TODO: the grade of the third student in the first test\n\n# TODO: the mean of each student (a loop over the rows, numbering from 1)\n",
  "solution": "grades = [[4, 5, 3], [5, 5, 4], [2, 3, 4]]\n\nprint(\"Student 2:\", grades[1])\nprint(\"Student 3, test 1:\", grades[2][0])\nfor i, row in enumerate(grades, start=1):\n    print(f\"Mean of student {i}: {sum(row) / len(row):.2f}\")\n",
  "stopnie": {
   "1": "grades = [[4, 5, 3], [5, 5, 4], [2, 3, 4]]\n\n",
   "2": "grades = [[4, 5, 3], [5, 5, 4], [2, 3, 4]]\n\n# TODO: grades of the second student (the whole row)\nprint(\"Student 2:\", ___)\n\n# TODO: the grade of the third student in the first test\n\n# TODO: the mean of each student (a loop over the rows, numbering from 1)\n",
   "3": "grades = [[4, 5, 3], [5, 5, 4], [2, 3, 4]]\n\nprint(\"Student 2:\", grades[1])\nprint(\"Student 3, test 1:\", grades[___][___])\nfor i, row in enumerate(grades, start=1):\n    print(f\"Mean of student {i}: {___:.2f}\")\n",
   "4": "grades = [[4, 5, 3], [5, 5, 4], [2, 3, 4]]\n\n# first bracket = row (student), we count from 0\nprint(\"Student 2:\", grades[___])\n# second bracket = column (test) in this row\nprint(\"Student 3, test 1:\", grades[2][___])\n# enumerate(..., start=1) gives the student number from 1 and their row\nfor i, row in enumerate(grades, start=___):\n    print(f\"Mean of student {i}: {sum(row) / ___(row):.2f}\")\n"
  },
  "wynik": "Student 2: [5, 5, 4]\nStudent 3, test 1: 2\nMean of student 1: 4.00\nMean of student 2: 4.67\nMean of student 3: 3.00\n"
 },
 "pz-listy-13": {
  "title": "Are orders really growing?",
  "sytuacja": "<p>The number of orders in a pizzeria jumps from day to day: <b>10, 14, 9, 15, 20, 18, 25</b>. The owner does not know whether it is chance or customers are really growing. The mean of the last 3 days smooths out such jumps.</p><p>What is the 3-day mean for each day that has a full window? Is the trend rising?</p>",
  "dane": "list <code>orders</code> in the starter code.",
  "odpowiedz": "a list of means (2 decimal places) and its length + a one-sentence conclusion for the owner.",
  "wniosek": "The 3-day mean grows all the time, from 11.0 to 21.0 — customers really are growing, and the jumps are just noise.",
  "html": "<p>The number of orders in a pizzeria jumps from day to day: <b>10, 14, 9, 15, 20, 18, 25</b>. The owner does not know whether it is chance or customers are really growing. The mean of the last 3 days smooths out such jumps.</p><p>What is the 3-day mean for each day that has a full window? Is the trend rising?</p><p><b>Data:</b> list <code>orders</code> in the starter code.</p><p><b>Answer:</b> a list of means (2 decimal places) and its length + a one-sentence conclusion for the owner.</p>",
  "starter": "orders = [10, 14, 9, 15, 20, 18, 25]\n\nmeans = []\n# TODO: for each day from the third: take the 3 days ending on it,\n#   compute their mean (2 decimal places) and append it to the list means\nfor i in range(2, len(orders)):\n    window = ___\n\n# TODO: print the list of means and its length\n",
  "solution": "orders = [10, 14, 9, 15, 20, 18, 25]\n\nmeans = []\nfor i in range(2, len(orders)):\n    window = orders[i - 2:i + 1]          # 3 consecutive days ending on i\n    means.append(round(sum(window) / len(window), 2))\nprint(means, len(means))\n",
  "stopnie": {
   "1": "orders = [10, 14, 9, 15, 20, 18, 25]\n\n",
   "2": "orders = [10, 14, 9, 15, 20, 18, 25]\n\nmeans = []\n# TODO: for each day from the third: take the 3 days ending on it,\n#   compute their mean (2 decimal places) and append it to the list means\nfor i in range(2, len(orders)):\n    window = ___\n\n# TODO: print the list of means and its length\n",
   "3": "orders = [10, 14, 9, 15, 20, 18, 25]\n\nmeans = []\nfor i in range(2, len(orders)):\n    window = orders[i - 2:___]\n    means.append(round(___, 2))\nprint(means, len(means))\n",
   "4": "orders = [10, 14, 9, 15, 20, 18, 25]\n\nmeans = []\nfor i in range(___, len(orders)):\n    # 3 days: i-2, i-1, i → slice up to i+1 (the end is not included)\n    window = orders[i - 2:i + ___]\n    # mean = sum / count; round(x, 2) = 2 decimal places\n    means.append(round(sum(window) / ___(window), 2))\nprint(means, len(___))\n"
  },
  "wynik": "[11.0, 12.67, 14.67, 17.67, 21.0] 5\n"
 },
 "pz-listy-14": {
  "title": "Photos sent in batches",
  "sytuacja": "<p>A photo editing program accepts at most <b>4 photos</b> at once. You have 10 of them to send.</p><p>How many batches do you need to send, and what will be in each of them?</p>",
  "dane": "list <code>photos</code> (10 names) and <code>batch_size = 4</code> in the starter code.",
  "odpowiedz": "the number of each batch (from 1) and its contents + a one-sentence conclusion.",
  "wniosek": "You need to send 3 batches: two full ones with 4 photos each and the last one with 2 photos (z9, z10).",
  "html": "<p>A photo editing program accepts at most <b>4 photos</b> at once. You have 10 of them to send.</p><p>How many batches do you need to send, and what will be in each of them?</p><p><b>Data:</b> list <code>photos</code> (10 names) and <code>batch_size = 4</code> in the starter code.</p><p><b>Answer:</b> the number of each batch (from 1) and its contents + a one-sentence conclusion.</p>",
  "starter": "photos = [\"z1\", \"z2\", \"z3\", \"z4\", \"z5\", \"z6\", \"z7\", \"z8\", \"z9\", \"z10\"]\nbatch_size = 4\n\n# TODO: the batch starts are 0, 4, 8 … — loop over them (batch number from 1)\n#   and for each start print the batch number and the next 4 photos\nfor num, start in enumerate(range(0, len(photos), batch_size), start=1):\n    batch = ___\n",
  "solution": "photos = [\"z1\", \"z2\", \"z3\", \"z4\", \"z5\", \"z6\", \"z7\", \"z8\", \"z9\", \"z10\"]\nbatch_size = 4\n\nfor num, start in enumerate(range(0, len(photos), batch_size), start=1):\n    batch = photos[start:start + batch_size]\n    print(num, batch)\n",
  "stopnie": {
   "1": "photos = [\"z1\", \"z2\", \"z3\", \"z4\", \"z5\", \"z6\", \"z7\", \"z8\", \"z9\", \"z10\"]\nbatch_size = 4\n\n",
   "2": "photos = [\"z1\", \"z2\", \"z3\", \"z4\", \"z5\", \"z6\", \"z7\", \"z8\", \"z9\", \"z10\"]\nbatch_size = 4\n\n# TODO: the batch starts are 0, 4, 8 … — loop over them (batch number from 1)\n#   and for each start print the batch number and the next 4 photos\nfor num, start in enumerate(range(0, len(photos), batch_size), start=1):\n    batch = ___\n",
   "3": "photos = [\"z1\", \"z2\", \"z3\", \"z4\", \"z5\", \"z6\", \"z7\", \"z8\", \"z9\", \"z10\"]\nbatch_size = 4\n\nfor num, start in enumerate(range(0, len(photos), batch_size), start=1):\n    batch = photos[start:___]\n    print(num, ___)\n",
   "4": "photos = [\"z1\", \"z2\", \"z3\", \"z4\", \"z5\", \"z6\", \"z7\", \"z8\", \"z9\", \"z10\"]\nbatch_size = 4\n\n# range(0, 10, 4) gives 0, 4, 8 — the batch starts; enumerate numbers them from 1\nfor num, start in enumerate(range(0, len(photos), ___), start=1):\n    # from the batch start, 4 elements further (the end of the list causes no error)\n    batch = photos[start:start + ___]\n    print(___, batch)\n"
  },
  "wynik": "1 ['z1', 'z2', 'z3', 'z4']\n2 ['z5', 'z6', 'z7', 'z8']\n3 ['z9', 'z10']\n"
 },
 "pz-listy-15": {
  "title": "One queue from two checkouts",
  "sytuacja": "<p>There are two checkouts in a shop. Each one records in which minute it served a customer — checkout A: <b>3, 8, 12, 20</b>, checkout B: <b>1, 9, 10, 25, 30</b> (both lists already grow). The manager wants one list of all services in time order — without sorting from scratch, only by \"stitching\" both lists together.</p><p>What does the merged list look like, and does it match the result of normal sorting?</p>",
  "dane": "lists <code>a</code> and <code>b</code> in the starter code.",
  "odpowiedz": "the merged list and True/False \"does it match sorting\" + a one-sentence conclusion.",
  "wniosek": "The stitched lists give [1, 3, 8, 9, 10, 12, 20, 25, 30] — the same as sorting (True), although we looked at each number only once.",
  "html": "<p>There are two checkouts in a shop. Each one records in which minute it served a customer — checkout A: <b>3, 8, 12, 20</b>, checkout B: <b>1, 9, 10, 25, 30</b> (both lists already grow). The manager wants one list of all services in time order — without sorting from scratch, only by \"stitching\" both lists together.</p><p>What does the merged list look like, and does it match the result of normal sorting?</p><p><b>Data:</b> lists <code>a</code> and <code>b</code> in the starter code.</p><p><b>Answer:</b> the merged list and True/False \"does it match sorting\" + a one-sentence conclusion.</p>",
  "starter": "a = [3, 8, 12, 20]\nb = [1, 9, 10, 25, 30]\n\ni = j = 0\nmerged = []\n# TODO: while both lists still have elements: append the smaller of a[i] and b[j]\n#   and move the pointer of the list you took it from\nwhile i < len(a) and j < len(b):\n    ___\n\n# TODO: append the rest of the list that has not ended\n\n# TODO: print the result and compare it with sorted(a + b)\n",
  "solution": "a = [3, 8, 12, 20]\nb = [1, 9, 10, 25, 30]\n\ni = j = 0\nmerged = []\nwhile i < len(a) and j < len(b):\n    if a[i] <= b[j]:\n        merged.append(a[i]); i += 1\n    else:\n        merged.append(b[j]); j += 1\nmerged += a[i:] + b[j:]     # the rest of the list that has not ended\nprint(merged)\nprint(merged == sorted(a + b))\n",
  "stopnie": {
   "1": "a = [3, 8, 12, 20]\nb = [1, 9, 10, 25, 30]\n\n",
   "2": "a = [3, 8, 12, 20]\nb = [1, 9, 10, 25, 30]\n\ni = j = 0\nmerged = []\n# TODO: while both lists still have elements: append the smaller of a[i] and b[j]\n#   and move the pointer of the list you took it from\nwhile i < len(a) and j < len(b):\n    ___\n\n# TODO: append the rest of the list that has not ended\n\n# TODO: print the result and compare it with sorted(a + b)\n",
   "3": "a = [3, 8, 12, 20]\nb = [1, 9, 10, 25, 30]\n\ni = j = 0\nmerged = []\nwhile i < len(a) and j < len(b):\n    if a[i] <= b[j]:\n        merged.append(a[i]); i += 1\n    else:\n        merged.append(___); j += 1\nmerged += a[i:] + ___\nprint(merged)\nprint(merged == ___)\n",
   "4": "a = [3, 8, 12, 20]\nb = [1, 9, 10, 25, 30]\n\ni = j = 0\nmerged = []\n# the loop runs while BOTH pointers are inside their lists\nwhile i < len(a) and j < len(___):\n    if a[i] <= b[j]:\n        # take from a and move pointer i\n        merged.append(a[i]); i += 1\n    else:\n        merged.append(b[j]); ___ += 1\n# the rests: a[i:] and b[j:] — one of them is empty\nmerged += a[___:] + b[j:]\nprint(merged)\nprint(merged == sorted(a + ___))\n"
  },
  "wynik": "[1, 3, 8, 9, 10, 12, 20, 25, 30]\nTrue\n"
 }
});
