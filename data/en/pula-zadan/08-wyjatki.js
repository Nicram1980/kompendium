// EN — nakładka puli zadań (AUTOGENEROWANE: _dev/narzedzia/en/partie/pula.py zbuduj z partie/pula-*.txt). Nie edytować ręcznie.
Object.assign(window.EN_PULA = window.EN_PULA || {}, {
 "pz-wyjatki-01": {
  "title": "Conversion rate of a shop with no visits",
  "sytuacja": "<p>Every morning a script works out the conversion rate of an online shop: purchases divided by visits. Last night the website was down, so there were <b>0</b> visits — and the script crashed, and the whole morning report with it.</p><p>Make the script print a clear message in such a case and keep running.</p>",
  "dane": "variables <code>visits</code> and <code>purchases</code> in the starter code.",
  "odpowiedz": "a message about no visits and the line \"The script keeps running\" + a one-sentence conclusion.",
  "wniosek": "With zero visits the conversion rate cannot be worked out, but thanks to error handling the script printed a message and the morning report went on.",
  "html": "<p>Every morning a script works out the conversion rate of an online shop: purchases divided by visits. Last night the website was down, so there were <b>0</b> visits — and the script crashed, and the whole morning report with it.</p><p>Make the script print a clear message in such a case and keep running.</p><p><b>Data:</b> variables <code>visits</code> and <code>purchases</code> in the starter code.</p><p><b>Answer:</b> a message about no visits and the line \"The script keeps running\" + a one-sentence conclusion.</p>",
  "starter": "visits = 0\npurchases = 5\n\n# TODO: try to compute purchases / visits and print the result;\n#   when dividing by zero (except) print a message instead of crashing\nconversion = ___\n\nprint(\"The script keeps running\")\n",
  "solution": "visits = 0\npurchases = 5\n\ntry:\n    conversion = purchases / visits\n    print(conversion)\nexcept ZeroDivisionError:\n    print(\"No visits — the conversion rate cannot be computed\")\nprint(\"The script keeps running\")\n",
  "stopnie": {
   "1": "visits = 0\npurchases = 5\n\n",
   "2": "visits = 0\npurchases = 5\n\n# TODO: try to compute purchases / visits and print the result;\n#   when dividing by zero (except) print a message instead of crashing\nconversion = ___\n\nprint(\"The script keeps running\")\n",
   "3": "visits = 0\npurchases = 5\n\ntry:\n    conversion = purchases / visits\n    print(conversion)\nexcept ___:\n    print(___)\nprint(\"The script keeps running\")\n",
   "4": "visits = 0\npurchases = 5\n\n# try = \"try it\"; if something goes wrong, Python jumps to except\ntry:\n    conversion = purchases / ___\n    print(conversion)\n# the name of the division-by-zero error (Zero Division Error)\nexcept ___:\n    print(\"No visits — the conversion rate cannot be computed\")\nprint(\"The script keeps running\")\n"
  },
  "wynik": "No visits — the conversion rate cannot be computed\nThe script keeps running\n"
 },
 "pz-wyjatki-02": {
  "title": "\"Lots\" is not a number",
  "sytuacja": "<p>In a survey you ask how many books someone read this year. Most people typed numbers, but one person typed <b>\"lots\"</b>. You want to add up all the valid answers and skip the bad ones — with a note about what was skipped.</p><p>How many books did the respondents read together (counting only the numbers)?</p>",
  "dane": "list <code>entries</code> (answers as text) in the starter code.",
  "odpowiedz": "a note about the skipped entry and the sum of the valid numbers + a one-sentence conclusion.",
  "wniosek": "I skipped the entry \"lots\"; the other answers give 22 books together.",
  "html": "<p>In a survey you ask how many books someone read this year. Most people typed numbers, but one person typed <b>\"lots\"</b>. You want to add up all the valid answers and skip the bad ones — with a note about what was skipped.</p><p>How many books did the respondents read together (counting only the numbers)?</p><p><b>Data:</b> list <code>entries</code> (answers as text) in the starter code.</p><p><b>Answer:</b> a note about the skipped entry and the sum of the valid numbers + a one-sentence conclusion.</p>",
  "starter": "entries = [\"12\", \"7\", \"lots\", \"3\"]\n\ntotal = 0\n# TODO: for each entry try to turn it into a number and add it to the sum;\n#   when that is not possible — print \"Skipping: …\"\nfor w in entries:\n    ___\n\nprint(\"Sum:\", total)\n",
  "solution": "entries = [\"12\", \"7\", \"lots\", \"3\"]\n\ntotal = 0\nfor w in entries:\n    try:\n        total += int(w)\n    except ValueError:\n        print(\"Skipping:\", w)\nprint(\"Sum:\", total)\n",
  "stopnie": {
   "1": "entries = [\"12\", \"7\", \"lots\", \"3\"]\n\n",
   "2": "entries = [\"12\", \"7\", \"lots\", \"3\"]\n\ntotal = 0\n# TODO: for each entry try to turn it into a number and add it to the sum;\n#   when that is not possible — print \"Skipping: …\"\nfor w in entries:\n    ___\n\nprint(\"Sum:\", total)\n",
   "3": "entries = [\"12\", \"7\", \"lots\", \"3\"]\n\ntotal = 0\nfor w in entries:\n    try:\n        total += ___\n    except ___:\n        print(\"Skipping:\", w)\nprint(\"Sum:\", total)\n",
   "4": "entries = [\"12\", \"7\", \"lots\", \"3\"]\n\ntotal = 0\nfor w in entries:\n    try:\n        # int() turns text into a number — for \"lots\" it raises an error\n        total += ___(w)\n    # the wrong-value error (Value Error)\n    except ___:\n        print(\"Skipping:\", ___)\nprint(\"Sum:\", total)\n"
  },
  "wynik": "Skipping: lots\nSum: 22\n"
 },
 "pz-wyjatki-03": {
  "title": "Butter is not in the system",
  "sytuacja": "<p>A customer asks in the shop about bread and butter. The shop assistant checks in the stock program, but nobody has ever entered butter there — and the program closes when asked about it.</p><p>Make it show the stock for each product, and \"not in the system\" for an unknown one.</p>",
  "dane": "dictionary <code>stock</code> (product → pieces) and list <code>questions</code> in the starter code.",
  "odpowiedz": "for each product asked about: the stock or \"not in the system\" + a one-sentence conclusion.",
  "wniosek": "There are 30 loaves of bread, and butter is not in the system — it must be added before it can be sold.",
  "html": "<p>A customer asks in the shop about bread and butter. The shop assistant checks in the stock program, but nobody has ever entered butter there — and the program closes when asked about it.</p><p>Make it show the stock for each product, and \"not in the system\" for an unknown one.</p><p><b>Data:</b> dictionary <code>stock</code> (product → pieces) and list <code>questions</code> in the starter code.</p><p><b>Answer:</b> for each product asked about: the stock or \"not in the system\" + a one-sentence conclusion.</p>",
  "starter": "stock = {\"milk\": 14, \"bread\": 30}\nquestions = [\"bread\", \"butter\"]\n\n# TODO: for each product try to print its stock;\n#   when the product is not in the dictionary — print \"… : not in the system\"\nfor p in questions:\n    ___\n",
  "solution": "stock = {\"milk\": 14, \"bread\": 30}\nquestions = [\"bread\", \"butter\"]\n\nfor p in questions:\n    try:\n        print(p + \":\", stock[p])\n    except KeyError:\n        print(p + \": not in the system\")\n",
  "stopnie": {
   "1": "stock = {\"milk\": 14, \"bread\": 30}\nquestions = [\"bread\", \"butter\"]\n\n",
   "2": "stock = {\"milk\": 14, \"bread\": 30}\nquestions = [\"bread\", \"butter\"]\n\n# TODO: for each product try to print its stock;\n#   when the product is not in the dictionary — print \"… : not in the system\"\nfor p in questions:\n    ___\n",
   "3": "stock = {\"milk\": 14, \"bread\": 30}\nquestions = [\"bread\", \"butter\"]\n\nfor p in questions:\n    try:\n        print(p + \":\", stock[___])\n    except ___:\n        print(p + \": not in the system\")\n",
   "4": "stock = {\"milk\": 14, \"bread\": 30}\nquestions = [\"bread\", \"butter\"]\n\nfor p in questions:\n    try:\n        # stock[p] — for an unknown p it raises an error\n        print(p + \":\", ___[p])\n    # the missing-key error (Key Error)\n    except ___:\n        print(p + \": not in the system\")\n"
  },
  "wynik": "bread: 30\nbutter: not in the system\n"
 },
 "pz-wyjatki-04": {
  "title": "What always runs?",
  "sytuacja": "<p>A colleague does not understand when the different parts of a <code>try</code> block run. You will show it with an example: the number <b>20</b> divided once by <b>4</b> and once by <b>0</b>. On success the result should be printed, on an error a message, and at the end of each attempt — always — the line \"end of attempt\".</p><p>In what order will the messages appear?</p>",
  "dane": "list <code>divisors</code> in the starter code.",
  "odpowiedz": "for each divisor: the result or the error, then \"end of attempt for d=…\" + a one-sentence conclusion.",
  "wniosek": "For d=4 the result 5.0 was printed, for d=0 the error message, and \"end of attempt\" appeared in both cases — finally always runs.",
  "html": "<p>A colleague does not understand when the different parts of a <code>try</code> block run. You will show it with an example: the number <b>20</b> divided once by <b>4</b> and once by <b>0</b>. On success the result should be printed, on an error a message, and at the end of each attempt — always — the line \"end of attempt\".</p><p>In what order will the messages appear?</p><p><b>Data:</b> list <code>divisors</code> in the starter code.</p><p><b>Answer:</b> for each divisor: the result or the error, then \"end of attempt for d=…\" + a one-sentence conclusion.</p>",
  "starter": "divisors = [4, 0]\n\n# TODO: for each divisor: try to compute 20 / d;\n#   when dividing by zero — a message; when it worked — the result;\n#   always at the end — \"end of attempt for d=…\"\nfor d in divisors:\n    result = ___\n",
  "solution": "divisors = [4, 0]\n\nfor d in divisors:\n    try:\n        result = 20 / d\n    except ZeroDivisionError:\n        print(\"error: division by zero\")\n    else:\n        print(\"result:\", result)\n    finally:\n        print(f\"end of attempt for d={d}\")\n",
  "stopnie": {
   "1": "divisors = [4, 0]\n\n",
   "2": "divisors = [4, 0]\n\n# TODO: for each divisor: try to compute 20 / d;\n#   when dividing by zero — a message; when it worked — the result;\n#   always at the end — \"end of attempt for d=…\"\nfor d in divisors:\n    result = ___\n",
   "3": "divisors = [4, 0]\n\nfor d in divisors:\n    try:\n        result = 20 / d\n    except ZeroDivisionError:\n        print(\"error: division by zero\")\n    ___:\n        print(\"result:\", result)\n    ___:\n        print(f\"end of attempt for d={d}\")\n",
   "4": "divisors = [4, 0]\n\nfor d in divisors:\n    try:\n        result = 20 / ___\n    except ZeroDivisionError:\n        print(\"error: division by zero\")\n    # else = only when there was NO error in try\n    else:\n        print(\"result:\", ___)\n    # finally = ALWAYS at the end, with or without an error\n    ___:\n        print(f\"end of attempt for d={d}\")\n"
  },
  "wynik": "result: 5.0\nend of attempt for d=4\nerror: division by zero\nend of attempt for d=0\n"
 },
 "pz-wyjatki-05": {
  "title": "Age minus three years",
  "sytuacja": "<p>In a sign-up form someone typed the age <b>-3</b>, and someone else <b>140</b>. The program went on counting as if nothing happened, and the statistics made no sense. You want the function that saves the age to loudly report an error for an age below 0 or above 130 — with a clear description.</p><p>What will the program say for the ages 25, -3 and 140?</p>",
  "dane": "none — you give the age when you call the function.",
  "odpowiedz": "for each age: \"OK: …\" or an error message + a one-sentence conclusion.",
  "wniosek": "Only the age 25 passed; -3 and 140 were rejected with the message \"impossible age\", so they will not spoil the statistics.",
  "html": "<p>In a sign-up form someone typed the age <b>-3</b>, and someone else <b>140</b>. The program went on counting as if nothing happened, and the statistics made no sense. You want the function that saves the age to loudly report an error for an age below 0 or above 130 — with a clear description.</p><p>What will the program say for the ages 25, -3 and 140?</p><p><b>Data:</b> none — you give the age when you call the function.</p><p><b>Answer:</b> for each age: \"OK: …\" or an error message + a one-sentence conclusion.</p>",
  "starter": "# TODO: function set_age(w): for w < 0 or w > 130 raise ValueError with a description,\n#   otherwise return w\ndef set_age(w):\n    ___\n\n# TODO: for 25, -3 and 140 try to set the age; on an error print its description\n",
  "solution": "def set_age(w):\n    if w < 0 or w > 130:\n        raise ValueError(f\"impossible age: {w}\")\n    return w\n\nfor w in [25, -3, 140]:\n    try:\n        print(\"OK:\", set_age(w))\n    except ValueError as e:\n        print(\"Error:\", e)\n",
  "stopnie": {
   "1": "",
   "2": "# TODO: function set_age(w): for w < 0 or w > 130 raise ValueError with a description,\n#   otherwise return w\ndef set_age(w):\n    ___\n\n# TODO: for 25, -3 and 140 try to set the age; on an error print its description\n",
   "3": "def set_age(w):\n    if w < 0 or w > 130:\n        ___ ValueError(f\"impossible age: {w}\")\n    return w\n\nfor w in [25, -3, 140]:\n    try:\n        print(\"OK:\", set_age(w))\n    except ValueError as ___:\n        print(\"Error:\", e)\n",
   "4": "def set_age(w):\n    # or = \"either\": too small OR too big\n    if w < 0 ___ w > 130:\n        # raise = report an error\n        raise ___(f\"impossible age: {w}\")\n    return w\n\nfor w in [25, -3, 140]:\n    try:\n        print(\"OK:\", set_age(w))\n    # as e = keep the error in e (e is its description)\n    except ValueError as e:\n        print(\"Error:\", ___)\n"
  },
  "wynik": "OK: 25\nError: impossible age: -3\nError: impossible age: 140\n"
 },
 "pz-wyjatki-06": {
  "title": "Two different problems in the data",
  "sytuacja": "<p>Pairs of numbers to divide came from a spreadsheet (written as text). In one pair the denominator is <b>0</b>, in another there is <b>\"abc\"</b> instead of a number. The manager wants to know what exactly is wrong in each bad pair — to fix the data at the source — and how many such pairs there are.</p>",
  "dane": "list <code>pairs</code> (numerator, denominator — as text) in the starter code.",
  "odpowiedz": "for each pair: the result (2 decimal places) or a description of the problem; at the end the number of errors + a one-sentence conclusion.",
  "wniosek": "Two pairs gave a result (5.00 and 2.25), and 2 are bad: 7/0 is a division by zero, abc/3 has text instead of a number.",
  "html": "<p>Pairs of numbers to divide came from a spreadsheet (written as text). In one pair the denominator is <b>0</b>, in another there is <b>\"abc\"</b> instead of a number. The manager wants to know what exactly is wrong in each bad pair — to fix the data at the source — and how many such pairs there are.</p><p><b>Data:</b> list <code>pairs</code> (numerator, denominator — as text) in the starter code.</p><p><b>Answer:</b> for each pair: the result (2 decimal places) or a description of the problem; at the end the number of errors + a one-sentence conclusion.</p>",
  "starter": "pairs = [(\"10\", \"2\"), (\"7\", \"0\"), (\"abc\", \"3\"), (\"9\", \"4\")]\n\nerrors = 0\n# TODO: for each pair: turn both texts into numbers and divide;\n#   handle bad text and division by zero separately, with a different message; count the errors\nfor a, b in pairs:\n    ___\n\nprint(\"Errors:\", errors)\n",
  "solution": "pairs = [(\"10\", \"2\"), (\"7\", \"0\"), (\"abc\", \"3\"), (\"9\", \"4\")]\n\nerrors = 0\nfor a, b in pairs:\n    try:\n        print(f\"{a}/{b} = {float(a) / float(b):.2f}\")\n    except ValueError:\n        print(f\"{a}/{b}: this is not a number\"); errors += 1\n    except ZeroDivisionError:\n        print(f\"{a}/{b}: division by zero\"); errors += 1\nprint(\"Errors:\", errors)\n",
  "stopnie": {
   "1": "pairs = [(\"10\", \"2\"), (\"7\", \"0\"), (\"abc\", \"3\"), (\"9\", \"4\")]\n\n",
   "2": "pairs = [(\"10\", \"2\"), (\"7\", \"0\"), (\"abc\", \"3\"), (\"9\", \"4\")]\n\nerrors = 0\n# TODO: for each pair: turn both texts into numbers and divide;\n#   handle bad text and division by zero separately, with a different message; count the errors\nfor a, b in pairs:\n    ___\n\nprint(\"Errors:\", errors)\n",
   "3": "pairs = [(\"10\", \"2\"), (\"7\", \"0\"), (\"abc\", \"3\"), (\"9\", \"4\")]\n\nerrors = 0\nfor a, b in pairs:\n    try:\n        print(f\"{a}/{b} = {float(a) / float(b):.2f}\")\n    except ___:\n        print(f\"{a}/{b}: this is not a number\"); errors += 1\n    except ___:\n        print(f\"{a}/{b}: division by zero\"); errors += 1\nprint(\"Errors:\", errors)\n",
   "4": "pairs = [(\"10\", \"2\"), (\"7\", \"0\"), (\"abc\", \"3\"), (\"9\", \"4\")]\n\nerrors = 0\nfor a, b in pairs:\n    try:\n        # float() turns text into a decimal number\n        print(f\"{a}/{b} = {___(a) / float(b):.2f}\")\n    # bad text\n    except ValueError:\n        print(f\"{a}/{b}: this is not a number\"); errors += ___\n    # zero in the denominator\n    except ___:\n        print(f\"{a}/{b}: division by zero\"); errors += 1\nprint(\"Errors:\", errors)\n"
  },
  "wynik": "10/2 = 5.00\n7/0: division by zero\nabc/3: this is not a number\n9/4 = 2.25\nErrors: 2\n"
 },
 "pz-wyjatki-07": {
  "title": "A day that is not in the data",
  "sytuacja": "<p>You have sales results from only <b>5 days</b> (positions 0–4). The boss asks for the days at positions 0, 4 and 6 — not knowing that the sixth is not there yet. The program must not crash because of it; it should politely say that the data is missing.</p>",
  "dane": "lists <code>week</code> (results from 5 days) and <code>sprawdz</code> (positions to check) in the starter code.",
  "odpowiedz": "for each position: the result or \"no data (the list has … elements)\" + a one-sentence conclusion.",
  "wniosek": "Day 0 had the result 5, day 4 had 7, and day 6 is not in the data (the list has only 5 elements).",
  "html": "<p>You have sales results from only <b>5 days</b> (positions 0–4). The boss asks for the days at positions 0, 4 and 6 — not knowing that the sixth is not there yet. The program must not crash because of it; it should politely say that the data is missing.</p><p><b>Data:</b> lists <code>week</code> (results from 5 days) and <code>sprawdz</code> (positions to check) in the starter code.</p><p><b>Answer:</b> for each position: the result or \"no data (the list has … elements)\" + a one-sentence conclusion.</p>",
  "starter": "week = [5, 8, 6, 9, 7]\nsprawdz = [0, 4, 6]\n\n# TODO: for each position try to print the result from that day;\n#   when the position does not exist — print \"no data (the list has … elements)\"\nfor i in sprawdz:\n    ___\n",
  "solution": "week = [5, 8, 6, 9, 7]\nsprawdz = [0, 4, 6]\n\nfor i in sprawdz:\n    try:\n        print(f\"day {i}: {week[i]}\")\n    except IndexError:\n        print(f\"day {i}: no data (the list has {len(week)} elements)\")\n",
  "stopnie": {
   "1": "week = [5, 8, 6, 9, 7]\nsprawdz = [0, 4, 6]\n\n",
   "2": "week = [5, 8, 6, 9, 7]\nsprawdz = [0, 4, 6]\n\n# TODO: for each position try to print the result from that day;\n#   when the position does not exist — print \"no data (the list has … elements)\"\nfor i in sprawdz:\n    ___\n",
   "3": "week = [5, 8, 6, 9, 7]\nsprawdz = [0, 4, 6]\n\nfor i in sprawdz:\n    try:\n        print(f\"day {i}: {week[___]}\")\n    except ___:\n        print(f\"day {i}: no data (the list has {___} elements)\")\n",
   "4": "week = [5, 8, 6, 9, 7]\nsprawdz = [0, 4, 6]\n\nfor i in sprawdz:\n    try:\n        print(f\"day {i}: {week[i]}\")\n    # the error of a position outside the list (Index Error)\n    except ___:\n        # len() = how many elements the list has\n        print(f\"day {i}: no data (the list has {___(week)} elements)\")\n"
  },
  "wynik": "day 0: 5\nday 4: 7\nday 6: no data (the list has 5 elements)\n"
 },
 "pz-wyjatki-08": {
  "title": "Good and bad records from an import",
  "sytuacja": "<p>You are importing employee data from a text file: name, age and salary, separated by semicolons. Some lines are broken — in one there is \"x\" instead of the age, in another the salary is missing. Good records should go to the analysis, and bad ones to an error report (with the line number and a description).</p><p>How many records are good and what is their mean salary?</p>",
  "dane": "list <code>lines</code> (name;age;salary) in the starter code.",
  "odpowiedz": "the number of good records, the mean salary, and below it the bad lines (number, error description) + a one-sentence conclusion.",
  "wniosek": "2 records are good, with a mean salary of 5650.0 PLN; lines 2 and 3 go to the error report (bad age and missing salary).",
  "html": "<p>You are importing employee data from a text file: name, age and salary, separated by semicolons. Some lines are broken — in one there is \"x\" instead of the age, in another the salary is missing. Good records should go to the analysis, and bad ones to an error report (with the line number and a description).</p><p>How many records are good and what is their mean salary?</p><p><b>Data:</b> list <code>lines</code> (name;age;salary) in the starter code.</p><p><b>Answer:</b> the number of good records, the mean salary, and below it the bad lines (number, error description) + a one-sentence conclusion.</p>",
  "starter": "lines = [\"Olivia;34;5200\", \"John;x;4100\", \"Eve;29\", \"Peter;41;6100\"]\n\ngood, bad = [], []\n# TODO: for each line (with a number from 1): split by \";\" into 3 parts,\n#   turn the age and salary into numbers and add the dictionary to good;\n#   on an error add to bad the pair (line number, error description)\nfor num, line in enumerate(lines, start=1):\n    ___\n\n# TODO: print the number of good ones, the mean salary and the bad lines\n",
  "solution": "lines = [\"Olivia;34;5200\", \"John;x;4100\", \"Eve;29\", \"Peter;41;6100\"]\n\ngood, bad = [], []\nfor num, line in enumerate(lines, start=1):\n    try:\n        name, age, salary = line.split(\";\")\n        good.append({\"name\": name, \"age\": int(age), \"salary\": int(salary)})\n    except ValueError as e:\n        bad.append((num, str(e)))\nprint(\"Good:\", len(good))\nprint(\"Mean salary:\", sum(d[\"salary\"] for d in good) / len(good))\nfor z in bad:\n    print(z)\n",
  "stopnie": {
   "1": "lines = [\"Olivia;34;5200\", \"John;x;4100\", \"Eve;29\", \"Peter;41;6100\"]\n\n",
   "2": "lines = [\"Olivia;34;5200\", \"John;x;4100\", \"Eve;29\", \"Peter;41;6100\"]\n\ngood, bad = [], []\n# TODO: for each line (with a number from 1): split by \";\" into 3 parts,\n#   turn the age and salary into numbers and add the dictionary to good;\n#   on an error add to bad the pair (line number, error description)\nfor num, line in enumerate(lines, start=1):\n    ___\n\n# TODO: print the number of good ones, the mean salary and the bad lines\n",
   "3": "lines = [\"Olivia;34;5200\", \"John;x;4100\", \"Eve;29\", \"Peter;41;6100\"]\n\ngood, bad = [], []\nfor num, line in enumerate(lines, start=1):\n    try:\n        name, age, salary = line.split(\";\")\n        good.append({\"name\": name, \"age\": int(age), \"salary\": int(salary)})\n    except ValueError as e:\n        bad.append((num, ___))\nprint(\"Good:\", len(good))\nprint(\"Mean salary:\", sum(___ for d in good) / len(good))\nfor z in bad:\n    print(z)\n",
   "4": "lines = [\"Olivia;34;5200\", \"John;x;4100\", \"Eve;29\", \"Peter;41;6100\"]\n\ngood, bad = [], []\nfor num, line in enumerate(lines, start=1):\n    try:\n        # too few parts or bad text = ValueError\n        name, age, salary = line.split(___)\n        good.append({\"name\": name, \"age\": int(age), \"salary\": ___(salary)})\n    except ValueError as e:\n        # str(e) = the error description as text\n        bad.append((num, ___(e)))\nprint(\"Good:\", len(good))\nprint(\"Mean salary:\", sum(d[\"salary\"] for d in good) / ___(good))\nfor z in bad:\n    print(z)\n"
  },
  "wynik": "Good: 2\nMean salary: 5650.0\n(2, \"invalid literal for int() with base 10: 'x'\")\n(3, 'not enough values to unpack (expected 3, got 2)')\n"
 },
 "pz-wyjatki-09": {
  "title": "Not enough stock or a bad order?",
  "sytuacja": "<p>Three orders came to the wholesaler. The program must tell two problems apart: <b>not enough stock</b> (a job for the purchasing team) and a <b>pointless order</b> for 0 pieces (the customer's mistake). That is why not enough stock gets its own kind of error.</p><p>What will the program say for each order?</p>",
  "dane": "list <code>orders</code> (quantity, stock in the warehouse) in the starter code.",
  "odpowiedz": "for each order: how much is left or a description of the problem + a one-sentence conclusion.",
  "wniosek": "The first order went through (7 left), the second is 2 pieces short — a job for purchasing, and the third is bad, because the quantity must be positive.",
  "html": "<p>Three orders came to the wholesaler. The program must tell two problems apart: <b>not enough stock</b> (a job for the purchasing team) and a <b>pointless order</b> for 0 pieces (the customer's mistake). That is why not enough stock gets its own kind of error.</p><p>What will the program say for each order?</p><p><b>Data:</b> list <code>orders</code> (quantity, stock in the warehouse) in the starter code.</p><p><b>Answer:</b> for each order: how much is left or a description of the problem + a one-sentence conclusion.</p>",
  "starter": "orders = [(3, 10), (12, 10), (0, 5)]\n\n# TODO: your own kind of error OutOfStock (an empty class that inherits from Exception)\nclass OutOfStock(Exception):\n    pass\n\n# TODO: issue(qty, stock): qty <= 0 → ValueError; qty > stock → OutOfStock\n#   (with a description of how many pieces are missing); otherwise return the new stock\ndef issue(qty, stock):\n    ___\n\n# TODO: for each order call issue and handle both errors separately\n",
  "solution": "orders = [(3, 10), (12, 10), (0, 5)]\n\nclass OutOfStock(Exception):\n    pass\n\ndef issue(qty, stock):\n    if qty <= 0:\n        raise ValueError(\"the quantity must be positive\")\n    if qty > stock:\n        raise OutOfStock(f\"{qty - stock} pcs. missing\")\n    return stock - qty\n\nfor qty, stock in orders:\n    try:\n        print(\"Left:\", issue(qty, stock))\n    except OutOfStock as e:\n        print(\"Out of stock:\", e)\n    except ValueError as e:\n        print(\"Bad order:\", e)\n",
  "stopnie": {
   "1": "orders = [(3, 10), (12, 10), (0, 5)]\n\n",
   "2": "orders = [(3, 10), (12, 10), (0, 5)]\n\n# TODO: your own kind of error OutOfStock (an empty class that inherits from Exception)\nclass OutOfStock(Exception):\n    pass\n\n# TODO: issue(qty, stock): qty <= 0 → ValueError; qty > stock → OutOfStock\n#   (with a description of how many pieces are missing); otherwise return the new stock\ndef issue(qty, stock):\n    ___\n\n# TODO: for each order call issue and handle both errors separately\n",
   "3": "orders = [(3, 10), (12, 10), (0, 5)]\n\nclass OutOfStock(Exception):\n    pass\n\ndef issue(qty, stock):\n    if qty <= 0:\n        raise ValueError(\"the quantity must be positive\")\n    if qty > stock:\n        raise ___(f\"{qty - stock} pcs. missing\")\n    return ___\n\nfor qty, stock in orders:\n    try:\n        print(\"Left:\", issue(qty, stock))\n    except OutOfStock as e:\n        print(\"Out of stock:\", e)\n    except ___ as e:\n        print(\"Bad order:\", e)\n",
   "4": "orders = [(3, 10), (12, 10), (0, 5)]\n\n# your own error = a class that inherits from Exception\nclass OutOfStock(___):\n    pass\n\ndef issue(qty, stock):\n    if qty <= ___:\n        raise ValueError(\"the quantity must be positive\")\n    if qty > stock:\n        # how many pieces are missing = ordered minus stock\n        raise OutOfStock(f\"{qty - ___} pcs. missing\")\n    return stock - qty\n\nfor qty, stock in orders:\n    try:\n        print(\"Left:\", issue(qty, stock))\n    except ___ as e:\n        print(\"Out of stock:\", e)\n    except ValueError as e:\n        print(\"Bad order:\", e)\n"
  },
  "wynik": "Left: 7\nOut of stock: 2 pcs. missing\nBad order: the quantity must be positive\n"
 }
});
