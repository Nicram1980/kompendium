// EN — nakładka puli zadań (AUTOGENEROWANE: _dev/narzedzia/en/partie/pula.py zbuduj z partie/pula-*.txt). Nie edytować ręcznie.
Object.assign(window.EN_PULA = window.EN_PULA || {}, {
 "pz-petle-01": {
  "title": "Raffle at the fair",
  "sytuacja": "<p>There is a raffle at the school fair: <b>even</b> ticket numbers win a small gift. You drew ticket number <b>37</b>.</p><p>Did you win or not?</p>",
  "dane": "variable <code>n</code> (ticket number) in the starter code.",
  "odpowiedz": "one line: <code>37 is even</code> or <code>37 is odd</code> + a one-sentence conclusion.",
  "wniosek": "Ticket 37 is odd, so no gift this time.",
  "html": "<p>There is a raffle at the school fair: <b>even</b> ticket numbers win a small gift. You drew ticket number <b>37</b>.</p><p>Did you win or not?</p><p><b>Data:</b> variable <code>n</code> (ticket number) in the starter code.</p><p><b>Answer:</b> one line: <code>37 is even</code> or <code>37 is odd</code> + a one-sentence conclusion.</p>",
  "starter": "n = 37\n\n# TODO: if the number is even (the remainder of dividing by 2 is 0) — print \"… is even\",\n#   otherwise \"… is odd\"\nif ___:\n    print(n, \"is even\")\n",
  "solution": "n = 37\n\nif n % 2 == 0:\n    print(n, \"is even\")\nelse:\n    print(n, \"is odd\")\n",
  "stopnie": {
   "1": "n = 37\n\n",
   "2": "n = 37\n\n# TODO: if the number is even (the remainder of dividing by 2 is 0) — print \"… is even\",\n#   otherwise \"… is odd\"\nif ___:\n    print(n, \"is even\")\n",
   "3": "n = 37\n\nif n % 2 == ___:\n    print(n, \"is even\")\nelse:\n    print(n, \"is ___\")\n",
   "4": "n = 37\n\n# % = remainder of division; even → the remainder of dividing by 2 is 0\nif n % ___ == 0:\n    print(n, \"is even\")\nelse:\n    print(___, \"is odd\")\n"
  },
  "wynik": "37 is odd\n"
 },
 "pz-petle-02": {
  "title": "What grade for the test?",
  "sytuacja": "<p>Olivia got <b>74 points</b> out of 100 on the test. The scale: from 90 — very good, from 75 — good, from 50 — satisfactory, below 50 — fail.</p><p>What grade will she get? Was she far from a better one?</p>",
  "dane": "variable <code>points</code> in the starter code.",
  "odpowiedz": "one line: points → grade + a one-sentence conclusion.",
  "wniosek": "74 points is a satisfactory grade — she missed a good grade by just one point (threshold 75).",
  "html": "<p>Olivia got <b>74 points</b> out of 100 on the test. The scale: from 90 — very good, from 75 — good, from 50 — satisfactory, below 50 — fail.</p><p>What grade will she get? Was she far from a better one?</p><p><b>Data:</b> variable <code>points</code> in the starter code.</p><p><b>Answer:</b> one line: points → grade + a one-sentence conclusion.</p>",
  "starter": "points = 74\n\n# TODO: check the thresholds from the highest (90, 75, 50) and set the grade in words\nif ___:\n    grade = \"very good\"\n\n# TODO: print the points and the grade\n",
  "solution": "points = 74\n\nif points >= 90:\n    grade = \"very good\"\nelif points >= 75:\n    grade = \"good\"\nelif points >= 50:\n    grade = \"satisfactory\"\nelse:\n    grade = \"fail\"\nprint(points, \"→\", grade)\n",
  "stopnie": {
   "1": "points = 74\n\n",
   "2": "points = 74\n\n# TODO: check the thresholds from the highest (90, 75, 50) and set the grade in words\nif ___:\n    grade = \"very good\"\n\n# TODO: print the points and the grade\n",
   "3": "points = 74\n\nif points >= 90:\n    grade = \"very good\"\nelif points >= ___:\n    grade = \"good\"\nelif ___:\n    grade = \"satisfactory\"\nelse:\n    grade = ___\nprint(points, \"→\", grade)\n",
   "4": "points = 74\n\n# we check from the highest threshold — the first match wins\nif points >= ___:\n    grade = \"very good\"\nelif points >= 75:\n    grade = \"good\"\nelif points >= ___:\n    grade = \"satisfactory\"\n# else = when no threshold matches\nelse:\n    grade = \"___\"\nprint(points, \"→\", ___)\n"
  },
  "wynik": "74 → satisfactory\n"
 },
 "pz-petle-03": {
  "title": "To-do list for today",
  "sytuacja": "<p>In the morning you write down today's tasks: email, report, meeting and code. You want them numbered from 1, so that at the meeting you can say \"I did items 1 and 2\", and below them the number of all tasks.</p>",
  "dane": "list <code>tasks</code> in the starter code.",
  "odpowiedz": "a numbered list (<code>1. mail</code> …) and the number of tasks + a one-sentence conclusion.",
  "wniosek": "I have 4 tasks for today; the meeting is item 3.",
  "html": "<p>In the morning you write down today's tasks: email, report, meeting and code. You want them numbered from 1, so that at the meeting you can say \"I did items 1 and 2\", and below them the number of all tasks.</p><p><b>Data:</b> list <code>tasks</code> in the starter code.</p><p><b>Answer:</b> a numbered list (<code>1. mail</code> …) and the number of tasks + a one-sentence conclusion.</p>",
  "starter": "tasks = [\"mail\", \"report\", \"meeting\", \"code\"]\n\n# TODO: go through the tasks with a number from 1 and print \"1. mail\" and so on\nfor num, task in ___:\n    ___\n\n# TODO: print the number of tasks\n",
  "solution": "tasks = [\"mail\", \"report\", \"meeting\", \"code\"]\n\nfor num, task in enumerate(tasks, start=1):\n    print(f\"{num}. {task}\")\nprint(\"Tasks:\", len(tasks))\n",
  "stopnie": {
   "1": "tasks = [\"mail\", \"report\", \"meeting\", \"code\"]\n\n",
   "2": "tasks = [\"mail\", \"report\", \"meeting\", \"code\"]\n\n# TODO: go through the tasks with a number from 1 and print \"1. mail\" and so on\nfor num, task in ___:\n    ___\n\n# TODO: print the number of tasks\n",
   "3": "tasks = [\"mail\", \"report\", \"meeting\", \"code\"]\n\nfor num, task in enumerate(tasks, start=___):\n    print(f\"{num}. {___}\")\nprint(\"Tasks:\", ___)\n",
   "4": "tasks = [\"mail\", \"report\", \"meeting\", \"code\"]\n\n# enumerate gives the number and the element; start=1 = numbering from 1\nfor num, task in ___(tasks, start=1):\n    print(f\"{___}. {task}\")\nprint(\"Tasks:\", len(___))\n"
  },
  "wynik": "1. mail\n2. report\n3. meeting\n4. code\nTasks: 4\n"
 },
 "pz-petle-04": {
  "title": "A bet on the sum from 1 to 100",
  "sytuacja": "<p>A friend bet you a coffee that the sum of all numbers from <b>1 to 100</b> is exactly 5050. You want to check it by adding the numbers one by one, and then once more with a ready-made function, to be sure.</p><p>Who buys the coffee?</p>",
  "dane": "none — the code itself creates the numbers from 1 to 100.",
  "odpowiedz": "the sum and True/False \"does it match the ready-made function\" + a one-sentence conclusion.",
  "wniosek": "The sum really is 5050 (both ways agree: True) — I buy the coffee.",
  "html": "<p>A friend bet you a coffee that the sum of all numbers from <b>1 to 100</b> is exactly 5050. You want to check it by adding the numbers one by one, and then once more with a ready-made function, to be sure.</p><p>Who buys the coffee?</p><p><b>Data:</b> none — the code itself creates the numbers from 1 to 100.</p><p><b>Answer:</b> the sum and True/False \"does it match the ready-made function\" + a one-sentence conclusion.</p>",
  "starter": "total = 0\n# TODO: add the next numbers from 1 to 100 to the variable total\nfor i in ___:\n    ___\n\n# TODO: print the sum and compare it with sum(range(1, 101))\n",
  "solution": "total = 0\nfor i in range(1, 101):\n    total += i          # the same as total = total + i\nprint(total, total == sum(range(1, 101)))\n",
  "stopnie": {
   "1": "",
   "2": "total = 0\n# TODO: add the next numbers from 1 to 100 to the variable total\nfor i in ___:\n    ___\n\n# TODO: print the sum and compare it with sum(range(1, 101))\n",
   "3": "total = 0\nfor i in range(1, ___):\n    total ___ i\nprint(total, total == ___)\n",
   "4": "total = 0\n# range(1, 101) = from 1 to 100 (the upper limit is not included)\nfor i in range(___, 101):\n    # += = add to what is already there\n    total += ___\nprint(total, total == sum(range(1, ___)))\n"
  },
  "wynik": "5050 True\n"
 },
 "pz-petle-05": {
  "title": "How many warm days were there?",
  "sytuacja": "<p>You are planning to open an ice cream stand and you look at the maximum temperatures of the last 10 days. Ice cream sells well from <b>15°C</b> up.</p><p>How many \"ice cream\" days were there and what percent of all days is that?</p>",
  "dane": "list <code>tmax</code> (maximum temperatures from 10 days) in the starter code.",
  "odpowiedz": "the number of warm days and the percent (no decimal places) + a one-sentence conclusion.",
  "wniosek": "There were 5 warm days, that is 50% — selling ice cream would make sense every other day.",
  "html": "<p>You are planning to open an ice cream stand and you look at the maximum temperatures of the last 10 days. Ice cream sells well from <b>15°C</b> up.</p><p>How many \"ice cream\" days were there and what percent of all days is that?</p><p><b>Data:</b> list <code>tmax</code> (maximum temperatures from 10 days) in the starter code.</p><p><b>Answer:</b> the number of warm days and the percent (no decimal places) + a one-sentence conclusion.</p>",
  "starter": "tmax = [8, 12, 15, 11, 17, 19, 9, 14, 16, 21]\n\nwarm = 0\n# TODO: for each temperature: if it is at least 15 — increase the counter\nfor t in tmax:\n    ___\n\n# TODO: print the number of warm days and their percent\n",
  "solution": "tmax = [8, 12, 15, 11, 17, 19, 9, 14, 16, 21]\n\nwarm = 0\nfor t in tmax:\n    if t >= 15:\n        warm += 1\nprint(\"Warm days:\", warm)\nprint(f\"That is {warm / len(tmax):.0%} of days\")\n",
  "stopnie": {
   "1": "tmax = [8, 12, 15, 11, 17, 19, 9, 14, 16, 21]\n\n",
   "2": "tmax = [8, 12, 15, 11, 17, 19, 9, 14, 16, 21]\n\nwarm = 0\n# TODO: for each temperature: if it is at least 15 — increase the counter\nfor t in tmax:\n    ___\n\n# TODO: print the number of warm days and their percent\n",
   "3": "tmax = [8, 12, 15, 11, 17, 19, 9, 14, 16, 21]\n\nwarm = 0\nfor t in tmax:\n    if t >= ___:\n        warm += 1\nprint(\"Warm days:\", warm)\nprint(f\"That is {___:.0%} of days\")\n",
   "4": "tmax = [8, 12, 15, 11, 17, 19, 9, 14, 16, 21]\n\nwarm = 0\nfor t in tmax:\n    # threshold from the task text\n    if t >= ___:\n        # increase the counter by 1\n        warm ___ 1\nprint(\"Warm days:\", warm)\n# fraction = warm / all; :.0% = percent with no decimal places\nprint(f\"That is {warm / ___(tmax):.0%} of days\")\n"
  },
  "wynik": "Warm days: 5\nThat is 50% of days\n"
 },
 "pz-petle-06": {
  "title": "When will I have saved for a bike?",
  "sytuacja": "<p>You save <b>350 PLN</b> a month for a bike that costs <b>5000 PLN</b>. Every month the bank adds <b>1%</b> of what is already in the account.</p><p>After how many months will you have the amount you need, and how much will be in the account then?</p>",
  "dane": "variables <code>deposit</code>, <code>pct</code> (percent per month) and <code>goal</code> in the starter code.",
  "odpowiedz": "the number of months and the final amount with two decimals + a one-sentence conclusion.",
  "wniosek": "I will have enough for the bike after 14 months — I will then have 5231.60 PLN, a bit more than the goal.",
  "html": "<p>You save <b>350 PLN</b> a month for a bike that costs <b>5000 PLN</b>. Every month the bank adds <b>1%</b> of what is already in the account.</p><p>After how many months will you have the amount you need, and how much will be in the account then?</p><p><b>Data:</b> variables <code>deposit</code>, <code>pct</code> (percent per month) and <code>goal</code> in the starter code.</p><p><b>Answer:</b> the number of months and the final amount with two decimals + a one-sentence conclusion.</p>",
  "starter": "deposit = 350\npct = 1\ngoal = 5000\n\namount = 0\nmonths = 0\n# TODO: while the amount is smaller than the goal: add interest, add the deposit, count the month\nwhile ___:\n    ___\n\n# TODO: print the number of months and the amount with two decimals\n",
  "solution": "deposit = 350\npct = 1\ngoal = 5000\n\namount = 0\nmonths = 0\nwhile amount < goal:\n    amount *= 1 + pct / 100     # interest on what is already there\n    amount += deposit\n    months += 1\nprint(\"Months:\", months)\nprint(f\"Amount: {amount:.2f} PLN\")\n",
  "stopnie": {
   "1": "deposit = 350\npct = 1\ngoal = 5000\n\n",
   "2": "deposit = 350\npct = 1\ngoal = 5000\n\namount = 0\nmonths = 0\n# TODO: while the amount is smaller than the goal: add interest, add the deposit, count the month\nwhile ___:\n    ___\n\n# TODO: print the number of months and the amount with two decimals\n",
   "3": "deposit = 350\npct = 1\ngoal = 5000\n\namount = 0\nmonths = 0\nwhile amount < goal:\n    amount *= 1 + pct / 100\n    amount += ___\n    months += ___\nprint(\"Months:\", months)\nprint(f\"Amount: {amount:.2f} PLN\")\n",
   "4": "deposit = 350\npct = 1\ngoal = 5000\n\namount = 0\nmonths = 0\n# while = repeat AS LONG AS the condition is true\nwhile amount < ___:\n    # interest: amount times (1 + 1/100)\n    amount *= 1 + pct / ___\n    amount += deposit\n    months += 1\nprint(\"Months:\", ___)\nprint(f\"Amount: {amount:___} PLN\")\n"
  },
  "wynik": "Months: 14\nAmount: 5231.60 PLN\n"
 },
 "pz-petle-07": {
  "title": "When did the account go below zero?",
  "sytuacja": "<p>The bank sent the account balance for consecutive days. You care about one thing only: <b>on which day for the first time</b> the balance dropped below zero (then the bank charged an overdraft fee). There is no need to check the later days.</p>",
  "dane": "list <code>balance</code> (PLN, day by day) in the starter code.",
  "odpowiedz": "the number of the day with the first negative balance and that balance, then \"End of check\" + a one-sentence conclusion.",
  "wniosek": "The account went below zero for the first time on day 4 (balance -40 PLN) — on that day the bank charged a fee.",
  "html": "<p>The bank sent the account balance for consecutive days. You care about one thing only: <b>on which day for the first time</b> the balance dropped below zero (then the bank charged an overdraft fee). There is no need to check the later days.</p><p><b>Data:</b> list <code>balance</code> (PLN, day by day) in the starter code.</p><p><b>Answer:</b> the number of the day with the first negative balance and that balance, then \"End of check\" + a one-sentence conclusion.</p>",
  "starter": "balance = [520, 340, 115, -40, 60, -10]\n\n# TODO: go through the balances with the day number (from 1); at the first negative balance\n#   print the day and the balance, and then stop the loop\nfor day, s in enumerate(balance, start=1):\n    ___\n\nprint(\"End of check\")\n",
  "solution": "balance = [520, 340, 115, -40, 60, -10]\n\nfor day, s in enumerate(balance, start=1):\n    if s < 0:\n        print(f\"Overdraft on day {day}: {s} PLN\")\n        break\nprint(\"End of check\")\n",
  "stopnie": {
   "1": "balance = [520, 340, 115, -40, 60, -10]\n\n",
   "2": "balance = [520, 340, 115, -40, 60, -10]\n\n# TODO: go through the balances with the day number (from 1); at the first negative balance\n#   print the day and the balance, and then stop the loop\nfor day, s in enumerate(balance, start=1):\n    ___\n\nprint(\"End of check\")\n",
   "3": "balance = [520, 340, 115, -40, 60, -10]\n\nfor day, s in enumerate(balance, start=1):\n    if s < ___:\n        print(f\"Overdraft on day {day}: {s} PLN\")\n        ___\nprint(\"End of check\")\n",
   "4": "balance = [520, 340, 115, -40, 60, -10]\n\nfor day, s in enumerate(balance, start=___):\n    # negative balance = smaller than zero\n    if s < 0:\n        print(f\"Overdraft on day {___}: {s} PLN\")\n        # the word that ends the whole loop at once\n        ___\nprint(\"End of check\")\n"
  },
  "wynik": "Overdraft on day 4: -40 PLN\nEnd of check\n"
 },
 "pz-petle-08": {
  "title": "A sensor that is sometimes silent",
  "sytuacja": "<p>The temperature sensor in the server room sometimes does not send a reading — then <code>None</code> appears in the data. The administrator wants to know the mean temperature of the readings that really arrived, and how many there were.</p>",
  "dane": "list <code>readings</code> (°C, missing values as <code>None</code>) in the starter code.",
  "odpowiedz": "the number of valid readings and their mean (2 decimal places) + a one-sentence conclusion.",
  "wniosek": "4 valid readings arrived, 22.25°C on average — the temperature in the server room is normal.",
  "html": "<p>The temperature sensor in the server room sometimes does not send a reading — then <code>None</code> appears in the data. The administrator wants to know the mean temperature of the readings that really arrived, and how many there were.</p><p><b>Data:</b> list <code>readings</code> (°C, missing values as <code>None</code>) in the starter code.</p><p><b>Answer:</b> the number of valid readings and their mean (2 decimal places) + a one-sentence conclusion.</p>",
  "starter": "readings = [21.5, None, 22.1, 23.0, None, 22.4]\n\ntotal, count = 0, 0\n# TODO: skip the missing values (None); add the other readings to the sum and count them\nfor x in readings:\n    ___\n\n# TODO: print the number of valid readings and the mean\n",
  "solution": "readings = [21.5, None, 22.1, 23.0, None, 22.4]\n\ntotal, count = 0, 0\nfor x in readings:\n    if x is None:\n        continue          # go straight to the next reading\n    total += x\n    count += 1\nprint(\"Valid:\", count)\nprint(f\"Mean: {total / count:.2f}\")\n",
  "stopnie": {
   "1": "readings = [21.5, None, 22.1, 23.0, None, 22.4]\n\n",
   "2": "readings = [21.5, None, 22.1, 23.0, None, 22.4]\n\ntotal, count = 0, 0\n# TODO: skip the missing values (None); add the other readings to the sum and count them\nfor x in readings:\n    ___\n\n# TODO: print the number of valid readings and the mean\n",
   "3": "readings = [21.5, None, 22.1, 23.0, None, 22.4]\n\ntotal, count = 0, 0\nfor x in readings:\n    if x is None:\n        ___\n    total += x\n    count += ___\nprint(\"Valid:\", count)\nprint(f\"Mean: {___:.2f}\")\n",
   "4": "readings = [21.5, None, 22.1, 23.0, None, 22.4]\n\ntotal, count = 0, 0\nfor x in readings:\n    # you check for a missing value with the words \"is None\"\n    if x is ___:\n        # continue = skip the rest and take the next reading\n        ___\n    total += x\n    count += 1\nprint(\"Valid:\", ___)\nprint(f\"Mean: {total / ___:.2f}\")\n"
  },
  "wynik": "Valid: 4\nMean: 22.25\n"
 },
 "pz-petle-09": {
  "title": "Times table for a little sister",
  "sytuacja": "<p>Your younger sister is learning multiplication and asks for a cheat sheet: a times table <b>from 1 to 5</b>, neatly arranged in columns, so it is easy to read, for example, 4 × 3.</p>",
  "dane": "none — the code itself creates the numbers from 1 to 5.",
  "odpowiedz": "5 rows of 5 numbers, aligned to 3 characters + a one-sentence conclusion.",
  "wniosek": "In row 4 and column 3 there is 12, that is 4 × 3 = 12; the largest number in the table is 25.",
  "html": "<p>Your younger sister is learning multiplication and asks for a cheat sheet: a times table <b>from 1 to 5</b>, neatly arranged in columns, so it is easy to read, for example, 4 × 3.</p><p><b>Data:</b> none — the code itself creates the numbers from 1 to 5.</p><p><b>Answer:</b> 5 rows of 5 numbers, aligned to 3 characters + a one-sentence conclusion.</p>",
  "starter": "# TODO: for each row i from 1 to 5: collect the products i * j (j from 1 to 5)\n#   aligned to 3 characters, and then print the row as one string\nfor i in range(1, 6):\n    row = []\n    ___\n",
  "solution": "for i in range(1, 6):\n    row = []\n    for j in range(1, 6):\n        row.append(f\"{i * j:3}\")\n    print(\"\".join(row))\n",
  "stopnie": {
   "1": "",
   "2": "# TODO: for each row i from 1 to 5: collect the products i * j (j from 1 to 5)\n#   aligned to 3 characters, and then print the row as one string\nfor i in range(1, 6):\n    row = []\n    ___\n",
   "3": "for i in range(1, 6):\n    row = []\n    for j in range(___, ___):\n        row.append(f\"{___:3}\")\n    print(\"\".join(row))\n",
   "4": "for i in range(1, ___):\n    # new row = a new, empty list\n    row = []\n    # a loop in a loop: for each i we go through all j\n    for j in range(1, 6):\n        # :3 = take 3 characters (numbers neatly in columns)\n        row.append(f\"{i * ___:3}\")\n    # \"\".join glues the list elements into one string\n    print(\"\".___(row))\n"
  },
  "wynik": "  1  2  3  4  5\n  2  4  6  8 10\n  3  6  9 12 15\n  4  8 12 16 20\n  5 10 15 20 25\n"
 },
 "pz-petle-10": {
  "title": "Can I dry the laundry this week?",
  "sytuacja": "<p>You have a forecast for 6 days: rain (mm) and wind (km/h). You dry your laundry on the balcony only on dry days. A day is <b>stormy</b> when the rain is over 5 mm or the wind over 40 km/h; <b>rainy</b> when there is any rain at all; otherwise it is <b>dry</b>.</p><p>What will each day be like, and how many days are good for laundry?</p>",
  "dane": "lists <code>rain</code> and <code>wind</code> (6 days) in the starter code.",
  "odpowiedz": "the day number and the category for each day, and at the end the number of dry days + a one-sentence conclusion.",
  "wniosek": "There are 3 dry days (1, 3 and 6) — the laundry is best done on day 1; days 4 and 5 are stormy.",
  "html": "<p>You have a forecast for 6 days: rain (mm) and wind (km/h). You dry your laundry on the balcony only on dry days. A day is <b>stormy</b> when the rain is over 5 mm or the wind over 40 km/h; <b>rainy</b> when there is any rain at all; otherwise it is <b>dry</b>.</p><p>What will each day be like, and how many days are good for laundry?</p><p><b>Data:</b> lists <code>rain</code> and <code>wind</code> (6 days) in the starter code.</p><p><b>Answer:</b> the day number and the category for each day, and at the end the number of dry days + a one-sentence conclusion.</p>",
  "starter": "rain = [0, 2.5, 0, 12, 0.4, 0]\nwind = [10, 35, 8, 22, 41, 15]\n\ndry_days = 0\n# TODO: go through both lists at once (with the day number from 1) and set the category of the day;\n#   count the dry days\nfor day, (r, w) in enumerate(zip(rain, wind), start=1):\n    ___\n\n# TODO: print the number of dry days\n",
  "solution": "rain = [0, 2.5, 0, 12, 0.4, 0]\nwind = [10, 35, 8, 22, 41, 15]\n\ndry_days = 0\nfor day, (r, w) in enumerate(zip(rain, wind), start=1):\n    if r > 5 or w > 40:\n        cat = \"stormy\"\n    elif r > 0:\n        cat = \"rainy\"\n    else:\n        cat = \"dry\"\n        dry_days += 1\n    print(day, cat)\nprint(\"Dry days:\", dry_days)\n",
  "stopnie": {
   "1": "rain = [0, 2.5, 0, 12, 0.4, 0]\nwind = [10, 35, 8, 22, 41, 15]\n\n",
   "2": "rain = [0, 2.5, 0, 12, 0.4, 0]\nwind = [10, 35, 8, 22, 41, 15]\n\ndry_days = 0\n# TODO: go through both lists at once (with the day number from 1) and set the category of the day;\n#   count the dry days\nfor day, (r, w) in enumerate(zip(rain, wind), start=1):\n    ___\n\n# TODO: print the number of dry days\n",
   "3": "rain = [0, 2.5, 0, 12, 0.4, 0]\nwind = [10, 35, 8, 22, 41, 15]\n\ndry_days = 0\nfor day, (r, w) in enumerate(zip(rain, wind), start=1):\n    if r > 5 ___ w > 40:\n        cat = \"stormy\"\n    elif ___:\n        cat = \"rainy\"\n    else:\n        cat = \"dry\"\n        dry_days += ___\n    print(day, cat)\nprint(\"Dry days:\", dry_days)\n",
   "4": "rain = [0, 2.5, 0, 12, 0.4, 0]\nwind = [10, 35, 8, 22, 41, 15]\n\ndry_days = 0\n# zip joins the rain and wind of the same day into a pair (r, w)\nfor day, (r, w) in enumerate(___(rain, wind), start=1):\n    # or = \"either\" — one condition is enough\n    if r > ___ or w > 40:\n        cat = \"stormy\"\n    elif r > ___:\n        cat = \"rainy\"\n    else:\n        cat = \"dry\"\n        dry_days += 1\n    print(day, ___)\nprint(\"Dry days:\", dry_days)\n"
  },
  "wynik": "1 dry\n2 rainy\n3 dry\n4 stormy\n5 stormy\n6 dry\nDry days: 3\n"
 },
 "pz-petle-11": {
  "title": "The longest winning streak of a stock",
  "sytuacja": "<p>Your uncle bought shares and boasts that \"they rose for a week without a break\". You have the prices from 9 consecutive days.</p><p>For how many days in a row (at most) did the price rise compared with the day before? Is your uncle right?</p>",
  "dane": "list <code>price</code> (price on consecutive days) in the starter code.",
  "odpowiedz": "the length of the longest run of rises + a one-sentence conclusion.",
  "wniosek": "The longest run of rises is 4 days in a row — the uncle exaggerates, it was not a whole week.",
  "html": "<p>Your uncle bought shares and boasts that \"they rose for a week without a break\". You have the prices from 9 consecutive days.</p><p>For how many days in a row (at most) did the price rise compared with the day before? Is your uncle right?</p><p><b>Data:</b> list <code>price</code> (price on consecutive days) in the starter code.</p><p><b>Answer:</b> the length of the longest run of rises + a one-sentence conclusion.</p>",
  "starter": "price = [10, 11, 12, 11, 12, 13, 14, 15, 13]\n\ncurrent = longest = 0\n# TODO: from the second day: if the price rose — increase the current run\n#   and remember the longest; if not — reset the current run\nfor i in range(1, len(price)):\n    ___\n\nprint(\"Longest run of rises:\", longest)\n",
  "solution": "price = [10, 11, 12, 11, 12, 13, 14, 15, 13]\n\ncurrent = longest = 0\nfor i in range(1, len(price)):\n    if price[i] > price[i - 1]:\n        current += 1\n        longest = max(longest, current)\n    else:\n        current = 0\nprint(\"Longest run of rises:\", longest)\n",
  "stopnie": {
   "1": "price = [10, 11, 12, 11, 12, 13, 14, 15, 13]\n\n",
   "2": "price = [10, 11, 12, 11, 12, 13, 14, 15, 13]\n\ncurrent = longest = 0\n# TODO: from the second day: if the price rose — increase the current run\n#   and remember the longest; if not — reset the current run\nfor i in range(1, len(price)):\n    ___\n\nprint(\"Longest run of rises:\", longest)\n",
   "3": "price = [10, 11, 12, 11, 12, 13, 14, 15, 13]\n\ncurrent = longest = 0\nfor i in range(1, len(price)):\n    if price[i] > ___:\n        current += 1\n        longest = max(___, current)\n    else:\n        current = ___\nprint(\"Longest run of rises:\", longest)\n",
   "4": "price = [10, 11, 12, 11, 12, 13, 14, 15, 13]\n\ncurrent = longest = 0\nfor i in range(1, len(price)):\n    # rise = more today than yesterday (price[i - 1])\n    if price[i] > price[i - ___]:\n        current += 1\n        # remember the larger of the two: the record so far or the current run\n        longest = ___(longest, current)\n    else:\n        # a drop breaks the run\n        current = ___\nprint(\"Longest run of rises:\", longest)\n"
  },
  "wynik": "Longest run of rises: 4\n"
 },
 "pz-petle-12": {
  "title": "Prime numbers up to 50",
  "sytuacja": "<p>Your nephew has homework: list all prime numbers up to <b>50</b> (they divide only by 1 and by themselves). You want to check his answer.</p><p>Which numbers are they and how many are there?</p>",
  "dane": "none — you check the numbers from 2 to 50.",
  "odpowiedz": "the list of prime numbers and how many there are + a one-sentence conclusion.",
  "wniosek": "There are 15 prime numbers up to 50 — from 2 to 47; if the nephew has fewer or more, he missed something.",
  "html": "<p>Your nephew has homework: list all prime numbers up to <b>50</b> (they divide only by 1 and by themselves). You want to check his answer.</p><p>Which numbers are they and how many are there?</p><p><b>Data:</b> none — you check the numbers from 2 to 50.</p><p><b>Answer:</b> the list of prime numbers and how many there are + a one-sentence conclusion.</p>",
  "starter": "primes = []\n# TODO: for each number from 2 to 50 check the divisors from 2 to its square root;\n#   when one divides with no remainder — break; when none does — add the number to the list\n#   (the else block under the for loop will help)\nfor candidate in range(2, 51):\n    ___\n\nprint(primes)\nprint(len(primes))\n",
  "solution": "primes = []\nfor candidate in range(2, 51):\n    limit = int(candidate ** 0.5)          # it is enough to look for divisors up to the square root\n    for divisor in range(2, limit + 1):\n        if candidate % divisor == 0:\n            break                            # has a divisor → it is not prime\n    else:\n        primes.append(candidate)            # loop without break → no divisors\nprint(primes)\nprint(len(primes))\n",
  "stopnie": {
   "1": "",
   "2": "primes = []\n# TODO: for each number from 2 to 50 check the divisors from 2 to its square root;\n#   when one divides with no remainder — break; when none does — add the number to the list\n#   (the else block under the for loop will help)\nfor candidate in range(2, 51):\n    ___\n\nprint(primes)\nprint(len(primes))\n",
   "3": "primes = []\nfor candidate in range(2, 51):\n    limit = int(candidate ** 0.5)\n    for divisor in range(2, limit + 1):\n        if candidate % divisor == ___:\n            ___\n    else:\n        primes.append(___)\nprint(primes)\nprint(len(primes))\n",
   "4": "primes = []\nfor candidate in range(2, 51):\n    # ** 0.5 = square root; int() cuts it to a whole number\n    limit = int(candidate ** ___)\n    for divisor in range(2, limit + 1):\n        # remainder 0 = divides with no remainder → not prime\n        if candidate % divisor == 0:\n            ___\n    # else under for: runs only when the loop was NOT stopped\n    else:\n        primes.___(candidate)\nprint(primes)\nprint(___(primes))\n"
  },
  "wynik": "[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]\n15\n"
 },
 "pz-petle-13": {
  "title": "Can the cashier keep up?",
  "sytuacja": "<p>The shop manager is wondering whether to open a second till. She wrote down how many customers came to the till in each minute, and she knows that the cashier serves <b>2 people a minute</b>.</p><p>How many people are in the queue after each minute, and what was the longest queue?</p>",
  "dane": "list <code>arrivals</code> (customers in consecutive minutes) and <code>rate = 2</code> in the starter code.",
  "odpowiedz": "the list of queue lengths after each minute and the largest length + a one-sentence conclusion for the manager.",
  "wniosek": "The queue never went above 3 people and quickly disappears — one cashier keeps up, a second till is not needed.",
  "html": "<p>The shop manager is wondering whether to open a second till. She wrote down how many customers came to the till in each minute, and she knows that the cashier serves <b>2 people a minute</b>.</p><p>How many people are in the queue after each minute, and what was the longest queue?</p><p><b>Data:</b> list <code>arrivals</code> (customers in consecutive minutes) and <code>rate = 2</code> in the starter code.</p><p><b>Answer:</b> the list of queue lengths after each minute and the largest length + a one-sentence conclusion for the manager.</p>",
  "starter": "arrivals = [3, 1, 4, 0, 2, 5, 1]\nrate = 2\n\nqueue = 0\nhistory = []\n# TODO: every minute: add the arriving people, subtract the served ones (at most rate,\n#   but not more than are in the queue) and save the queue length in history\nfor p in arrivals:\n    ___\n\n# TODO: print the history and the longest queue\n",
  "solution": "arrivals = [3, 1, 4, 0, 2, 5, 1]\nrate = 2\n\nqueue = 0\nhistory = []\nfor p in arrivals:\n    queue += p\n    queue -= min(rate, queue)\n    history.append(queue)\nprint(history)\nprint(\"Longest queue:\", max(history))\n",
  "stopnie": {
   "1": "arrivals = [3, 1, 4, 0, 2, 5, 1]\nrate = 2\n\n",
   "2": "arrivals = [3, 1, 4, 0, 2, 5, 1]\nrate = 2\n\nqueue = 0\nhistory = []\n# TODO: every minute: add the arriving people, subtract the served ones (at most rate,\n#   but not more than are in the queue) and save the queue length in history\nfor p in arrivals:\n    ___\n\n# TODO: print the history and the longest queue\n",
   "3": "arrivals = [3, 1, 4, 0, 2, 5, 1]\nrate = 2\n\nqueue = 0\nhistory = []\nfor p in arrivals:\n    queue += p\n    queue -= min(___, queue)\n    history.append(___)\nprint(history)\nprint(\"Longest queue:\", ___)\n",
   "4": "arrivals = [3, 1, 4, 0, 2, 5, 1]\nrate = 2\n\nqueue = 0\nhistory = []\nfor p in arrivals:\n    # new customers join the queue\n    queue += ___\n    # the cashier serves 2 people, but not more than are standing there — hence min\n    queue -= ___(rate, queue)\n    history.append(queue)\nprint(history)\nprint(\"Longest queue:\", ___(history))\n"
  },
  "wynik": "[1, 0, 2, 0, 0, 3, 2]\nLongest queue: 3\n"
 }
});
