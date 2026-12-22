// EN — nakładka puli zadań (AUTOGENEROWANE: _dev/narzedzia/en/partie/pula.py zbuduj z partie/pula-*.txt). Nie edytować ręcznie.
Object.assign(window.EN_PULA = window.EN_PULA || {}, {
 "pz-napisy-01": {
  "title": "Gdansk typed in carelessly",
  "sytuacja": "<p>In a survey a customer typed the city as <code>\"   gDAnSK  \"</code> — with spaces and strange capital letters. Because of entries like this, the summary shows \"Gdansk\" several times, as different cities.</p><p>Clean up this entry. What does it look like after cleaning?</p>",
  "dane": "variable <code>city</code> in the starter code.",
  "odpowiedz": "the cleaned name in square brackets, e.g. <code>[…]</code> (the brackets show whether any spaces are left) + a one-sentence conclusion.",
  "wniosek": "After removing the spaces at the edges and fixing the letter case, [Gdansk] is left — the same as in the other entries, so it will be counted together with them.",
  "html": "<p>In a survey a customer typed the city as <code>\"   gDAnSK  \"</code> — with spaces and strange capital letters. Because of entries like this, the summary shows \"Gdansk\" several times, as different cities.</p><p>Clean up this entry. What does it look like after cleaning?</p><p><b>Data:</b> variable <code>city</code> in the starter code.</p><p><b>Answer:</b> the cleaned name in square brackets, e.g. <code>[…]</code> (the brackets show whether any spaces are left) + a one-sentence conclusion.</p>",
  "starter": "city = \"   gDAnSK  \"\n\n# TODO: remove spaces at the edges and change to \"First capital, the rest lowercase\"\nclean = ___\n\n# TODO: print the result in square brackets\n",
  "solution": "city = \"   gDAnSK  \"\n\nclean = city.strip().title()   # first the spaces, then the letter case\nprint(f\"[{clean}]\")\n",
  "stopnie": {
   "1": "city = \"   gDAnSK  \"\n\n",
   "2": "city = \"   gDAnSK  \"\n\n# TODO: remove spaces at the edges and change to \"First capital, the rest lowercase\"\nclean = ___\n\n# TODO: print the result in square brackets\n",
   "3": "city = \"   gDAnSK  \"\n\nclean = city.___().title()\nprint(f\"[{___}]\")\n",
   "4": "city = \"   gDAnSK  \"\n\n# .strip() = remove spaces at the edges; .title() = first letter capital\n#   ___ : the method that keeps the first letter capital and the rest lowercase\nclean = city.strip().___()\nprint(f\"[{clean}]\")\n"
  },
  "wynik": "[Gdansk]\n"
 },
 "pz-napisy-02": {
  "title": "How long is the slogan for the poster?",
  "sytuacja": "<p>You are designing a poster with the slogan <i>\"Data analysis always begins with aims\"</i>. The print shop asks how many characters it has (with spaces), and the designer asks how many words will fit in one line. You are curious how many times the letter \"a\" appears.</p><p>How many characters, how many letters \"a\" and how many words does this slogan have?</p>",
  "dane": "variable <code>sentence</code> in the starter code.",
  "odpowiedz": "three lines with a description (characters, letters a, words) + a one-sentence conclusion.",
  "wniosek": "The slogan has 37 characters including spaces and 6 words; the letter a appears in it 7 times.",
  "html": "<p>You are designing a poster with the slogan <i>\"Data analysis always begins with aims\"</i>. The print shop asks how many characters it has (with spaces), and the designer asks how many words will fit in one line. You are curious how many times the letter \"a\" appears.</p><p>How many characters, how many letters \"a\" and how many words does this slogan have?</p><p><b>Data:</b> variable <code>sentence</code> in the starter code.</p><p><b>Answer:</b> three lines with a description (characters, letters a, words) + a one-sentence conclusion.</p>",
  "starter": "sentence = \"Data analysis always begins with aims\"\n\n# TODO: how many characters does the sentence have (including spaces)?\nprint(\"Characters:\", ___)\n\n# TODO: how many times does the letter \"a\" appear?\n\n# TODO: split the sentence into words and count them\n",
  "solution": "sentence = \"Data analysis always begins with aims\"\n\nprint(\"Characters:\", len(sentence))\nprint(\"Letters a:\", sentence.count(\"a\"))\nwords = sentence.split()          # splits on spaces\nprint(\"Words:\", len(words))\n",
  "stopnie": {
   "1": "sentence = \"Data analysis always begins with aims\"\n\n",
   "2": "sentence = \"Data analysis always begins with aims\"\n\n# TODO: how many characters does the sentence have (including spaces)?\nprint(\"Characters:\", ___)\n\n# TODO: how many times does the letter \"a\" appear?\n\n# TODO: split the sentence into words and count them\n",
   "3": "sentence = \"Data analysis always begins with aims\"\n\nprint(\"Characters:\", len(sentence))\nprint(\"Letters a:\", sentence.___(\"a\"))\nwords = ___\nprint(\"Words:\", ___)\n",
   "4": "sentence = \"Data analysis always begins with aims\"\n\n# len() = length\nprint(\"Characters:\", ___(sentence))\n# the method that counts occurrences\nprint(\"Letters a:\", sentence.___(\"a\"))\n# .split() with nothing inside splits on spaces and gives a list of words\nwords = sentence.___()\nprint(\"Words:\", len(___))\n"
  },
  "wynik": "Characters: 37\nLetters a: 7\nWords: 6\n"
 },
 "pz-napisy-03": {
  "title": "What does the product code say?",
  "sytuacja": "<p>In the warehouse every product has a code like <code>PL-2026-WAW-0042</code>: country, year, city and number. The manager asks: \"get the country, year and number out of the code — and tell me what number the next product will get\".</p>",
  "dane": "variable <code>code</code> in the starter code.",
  "odpowiedz": "four lines with a description: country, year, number, next number + a one-sentence conclusion.",
  "wniosek": "The product comes from PL, from the year 2026, and has number 0042 — the next one will get number 43.",
  "html": "<p>In the warehouse every product has a code like <code>PL-2026-WAW-0042</code>: country, year, city and number. The manager asks: \"get the country, year and number out of the code — and tell me what number the next product will get\".</p><p><b>Data:</b> variable <code>code</code> in the starter code.</p><p><b>Answer:</b> four lines with a description: country, year, number, next number + a one-sentence conclusion.</p>",
  "starter": "code = \"PL-2026-WAW-0042\"\n\n# TODO: country = the first 2 characters\nprint(\"Country:\", ___)\n\n# TODO: year = the 4 characters right after the first dash\n\n# TODO: number = the last 4 characters\n\n# TODO: next number = the number as a number + 1\n",
  "solution": "code = \"PL-2026-WAW-0042\"\n\nprint(\"Country:\", code[:2])\nprint(\"Year:\", code[3:7])        # indexes 3, 4, 5, 6\nnumber = code[-4:]               # the last 4 characters\nprint(\"Number:\", number)\nprint(\"Next number:\", int(number) + 1)\n",
  "stopnie": {
   "1": "code = \"PL-2026-WAW-0042\"\n\n",
   "2": "code = \"PL-2026-WAW-0042\"\n\n# TODO: country = the first 2 characters\nprint(\"Country:\", ___)\n\n# TODO: year = the 4 characters right after the first dash\n\n# TODO: number = the last 4 characters\n\n# TODO: next number = the number as a number + 1\n",
   "3": "code = \"PL-2026-WAW-0042\"\n\nprint(\"Country:\", code[:2])\nprint(\"Year:\", code[___:___])\nnumber = code[___:]\nprint(\"Number:\", number)\nprint(\"Next number:\", ___)\n",
   "4": "code = \"PL-2026-WAW-0042\"\n\n# [:2] = from the start up to character no. 2 (without it)\nprint(\"Country:\", code[:___])\n# we count from 0: \"P\"=0, \"L\"=1, \"-\"=2, the year starts at 3 and ends before 7\nprint(\"Year:\", code[3:___])\n# negative numbers count from the end: -4 = the last 4 characters\nnumber = code[___:]\nprint(\"Number:\", number)\n# int() converts text to a number — then you can add 1\nprint(\"Next number:\", ___(number) + 1)\n"
  },
  "wynik": "Country: PL\nYear: 2026\nNumber: 0042\nNext number: 43\n"
 },
 "pz-napisy-04": {
  "title": "An ID badge for the new employee",
  "sytuacja": "<p><b>Mary Kent</b> is joining the company. On the ID badge the surname should be in capital letters, and on the locker door — only the initials with dots.</p><p>What will you print on the badge, and what on the locker?</p>",
  "dane": "variable <code>person</code> (first name and surname in one string) in the starter code.",
  "odpowiedz": "two lines: the surname in capital letters and the initials + a one-sentence conclusion.",
  "wniosek": "The badge will say KENT, and the locker M.K.",
  "html": "<p><b>Mary Kent</b> is joining the company. On the ID badge the surname should be in capital letters, and on the locker door — only the initials with dots.</p><p>What will you print on the badge, and what on the locker?</p><p><b>Data:</b> variable <code>person</code> (first name and surname in one string) in the starter code.</p><p><b>Answer:</b> two lines: the surname in capital letters and the initials + a one-sentence conclusion.</p>",
  "starter": "person = \"Mary Kent\"\n\n# TODO: split the string into first name and surname (two variables at once)\nfirst_name, surname = ___\n\n# TODO: build the initials: first letter of the first name + \".\" + first letter of the surname + \".\"\n\n# TODO: print the surname in capital letters and the initials\n",
  "solution": "person = \"Mary Kent\"\n\nfirst_name, surname = person.split()    # unpacking two parts\ninitials = first_name[0] + \".\" + surname[0] + \".\"\nprint(surname.upper())\nprint(initials)\n",
  "stopnie": {
   "1": "person = \"Mary Kent\"\n\n",
   "2": "person = \"Mary Kent\"\n\n# TODO: split the string into first name and surname (two variables at once)\nfirst_name, surname = ___\n\n# TODO: build the initials: first letter of the first name + \".\" + first letter of the surname + \".\"\n\n# TODO: print the surname in capital letters and the initials\n",
   "3": "person = \"Mary Kent\"\n\nfirst_name, surname = person.split()\ninitials = first_name[___] + \".\" + ___ + \".\"\nprint(surname.___())\nprint(initials)\n",
   "4": "person = \"Mary Kent\"\n\n# .split() splits on the space; the two parts go into two variables\nfirst_name, surname = person.___()\n# [0] = the first character of the string\ninitials = first_name[0] + \".\" + surname[___] + \".\"\n# the \"capital letters\" method\nprint(surname.___())\nprint(___)\n"
  },
  "wynik": "KENT\nM.K.\n"
 },
 "pz-napisy-05": {
  "title": "Is it a complaint about damage?",
  "sytuacja": "<p>The complaints department gets hundreds of reviews and wants to quickly catch the ones about damaged goods. First in line: <i>\"Delivery fast, but product damaged\"</i>.</p><p>Is this review about damage (the fragment \"damag\", regardless of letter case)? And does it start with the word \"delivery\"?</p>",
  "dane": "variable <code>review</code> in the starter code.",
  "odpowiedz": "two lines with True/False and a description + a one-sentence conclusion: which basket the review goes to.",
  "wniosek": "The review contains \"damag\", so it goes to the damage complaints — even though it starts with praise for the delivery.",
  "html": "<p>The complaints department gets hundreds of reviews and wants to quickly catch the ones about damaged goods. First in line: <i>\"Delivery fast, but product damaged\"</i>.</p><p>Is this review about damage (the fragment \"damag\", regardless of letter case)? And does it start with the word \"delivery\"?</p><p><b>Data:</b> variable <code>review</code> in the starter code.</p><p><b>Answer:</b> two lines with True/False and a description + a one-sentence conclusion: which basket the review goes to.</p>",
  "starter": "review = \"Delivery fast, but product damaged\"\n\n# TODO: change the review to lowercase (so that \"Damag\" and \"damag\" count the same)\nlower_text = ___\n\n# TODO: is the fragment \"damag\" in the review?\n\n# TODO: does the review start with \"delivery\"?\n",
  "solution": "review = \"Delivery fast, but product damaged\"\n\nlower_text = review.lower()\nprint(\"Damage complaint:\", \"damag\" in lower_text)\nprint(\"Starts with 'delivery':\", lower_text.startswith(\"delivery\"))\n",
  "stopnie": {
   "1": "review = \"Delivery fast, but product damaged\"\n\n",
   "2": "review = \"Delivery fast, but product damaged\"\n\n# TODO: change the review to lowercase (so that \"Damag\" and \"damag\" count the same)\nlower_text = ___\n\n# TODO: is the fragment \"damag\" in the review?\n\n# TODO: does the review start with \"delivery\"?\n",
   "3": "review = \"Delivery fast, but product damaged\"\n\nlower_text = review.lower()\nprint(\"Damage complaint:\", \"damag\" ___ lower_text)\nprint(\"Starts with 'delivery':\", lower_text.___(\"delivery\"))\n",
   "4": "review = \"Delivery fast, but product damaged\"\n\n# the \"lowercase\" method\nlower_text = review.___()\n# the word in checks whether a fragment is in the text\nprint(\"Damage complaint:\", \"___\" in lower_text)\n# the \"starts with\" method\nprint(\"Starts with 'delivery':\", lower_text.___(\"delivery\"))\n"
  },
  "wynik": "Damage complaint: True\nStarts with 'delivery': True\n"
 },
 "pz-napisy-06": {
  "title": "Column names from the boss's spreadsheet",
  "sytuacja": "<p>The boss sent a spreadsheet with the columns <code>\"Purchase Date\"</code>, <code>\" Gross Amount \"</code> and <code>\"Client ID\"</code>. In pandas such names (with spaces and capital letters) are inconvenient — it is easy to make a typo.</p><p>What will these names look like after changing them to lowercase with an underscore instead of spaces?</p>",
  "dane": "list <code>names</code> in the starter code.",
  "odpowiedz": "a list of the new names + a one-sentence conclusion.",
  "wniosek": "After cleaning, the columns are called purchase_date, gross_amount and client_id — no spaces or capital letters, so they are easy to type in code.",
  "html": "<p>The boss sent a spreadsheet with the columns <code>\"Purchase Date\"</code>, <code>\" Gross Amount \"</code> and <code>\"Client ID\"</code>. In pandas such names (with spaces and capital letters) are inconvenient — it is easy to make a typo.</p><p>What will these names look like after changing them to lowercase with an underscore instead of spaces?</p><p><b>Data:</b> list <code>names</code> in the starter code.</p><p><b>Answer:</b> a list of the new names + a one-sentence conclusion.</p>",
  "starter": "names = [\"Purchase Date\", \" Gross Amount \", \"Client ID\"]\n\nnew_names = []\n# TODO: for each name in the list: remove spaces at the edges, change to lowercase,\n#   change the spaces inside to \"_\" — and append it to the list new_names\nfor n in names:\n    ___\n\n# TODO: print the list new_names\n",
  "solution": "names = [\"Purchase Date\", \" Gross Amount \", \"Client ID\"]\n\nnew_names = []\nfor n in names:\n    n = n.strip().lower().replace(\" \", \"_\")\n    new_names.append(n)\nprint(new_names)\n",
  "stopnie": {
   "1": "names = [\"Purchase Date\", \" Gross Amount \", \"Client ID\"]\n\n",
   "2": "names = [\"Purchase Date\", \" Gross Amount \", \"Client ID\"]\n\nnew_names = []\n# TODO: for each name in the list: remove spaces at the edges, change to lowercase,\n#   change the spaces inside to \"_\" — and append it to the list new_names\nfor n in names:\n    ___\n\n# TODO: print the list new_names\n",
   "3": "names = [\"Purchase Date\", \" Gross Amount \", \"Client ID\"]\n\nnew_names = []\nfor n in names:\n    n = n.strip().___().replace(___, ___)\n    new_names.append(n)\nprint(___)\n",
   "4": "names = [\"Purchase Date\", \" Gross Amount \", \"Client ID\"]\n\nnew_names = []\nfor n in names:\n    # order: first strip (edges), then lower, at the end replace(what, with what)\n    n = n.___().lower().replace(\" \", ___)\n    # append the cleaned name to the end of the list\n    new_names.___(n)\nprint(new_names)\n"
  },
  "wynik": "['purchase_date', 'gross_amount', 'client_id']\n"
 },
 "pz-napisy-07": {
  "title": "An order from one line of a file",
  "sytuacja": "<p>An online shop saves orders in a text file, each in one line: date, customer, number of pieces and price, separated by semicolons. The first line is <code>\"2026-03-06;Kate;3;49.90\"</code>.</p><p>How many PLN is this order worth?</p>",
  "dane": "variable <code>line</code> in the starter code (in order: date;customer;pieces;price).",
  "odpowiedz": "one line like <code>Kate (2026-03-06): … PLN</code> + a one-sentence conclusion.",
  "wniosek": "Kate ordered goods for 149.70 PLN (3 pieces at 49.90 PLN).",
  "html": "<p>An online shop saves orders in a text file, each in one line: date, customer, number of pieces and price, separated by semicolons. The first line is <code>\"2026-03-06;Kate;3;49.90\"</code>.</p><p>How many PLN is this order worth?</p><p><b>Data:</b> variable <code>line</code> in the starter code (in order: date;customer;pieces;price).</p><p><b>Answer:</b> one line like <code>Kate (2026-03-06): … PLN</code> + a one-sentence conclusion.</p>",
  "starter": "line = \"2026-03-06;Kate;3;49.90\"\n\n# TODO: split the line on the semicolon into four variables\ndate, customer, pieces, price = ___\n\n# TODO: order value = pieces × price (convert the text to numbers first!)\n\n# TODO: print like \"Kate (2026-03-06): 149.70 PLN\"\n",
  "solution": "line = \"2026-03-06;Kate;3;49.90\"\n\ndate, customer, pieces, price = line.split(\";\")\nvalue = int(pieces) * float(price)\nprint(f\"{customer} ({date}): {value:.2f} PLN\")\n",
  "stopnie": {
   "1": "line = \"2026-03-06;Kate;3;49.90\"\n\n",
   "2": "line = \"2026-03-06;Kate;3;49.90\"\n\n# TODO: split the line on the semicolon into four variables\ndate, customer, pieces, price = ___\n\n# TODO: order value = pieces × price (convert the text to numbers first!)\n\n# TODO: print like \"Kate (2026-03-06): 149.70 PLN\"\n",
   "3": "line = \"2026-03-06;Kate;3;49.90\"\n\ndate, customer, pieces, price = line.split(___)\nvalue = ___(pieces) * ___(price)\nprint(f\"{customer} ({date}): {value:.2f} PLN\")\n",
   "4": "line = \"2026-03-06;Kate;3;49.90\"\n\n# .split(\";\") = split on the semicolon\ndate, customer, pieces, price = line.split(___)\n# pieces are a whole number (int), the price has cents (float)\nvalue = int(___) * float(___)\nprint(f\"{customer} ({date}): {value:___} PLN\")\n"
  },
  "wynik": "Kate (2026-03-06): 149.70 PLN\n"
 },
 "pz-napisy-08": {
  "title": "Which week is in this file?",
  "sytuacja": "<p>Every week you get a sales file, e.g. <code>data/2026/march/sales_week_10.csv</code>. Before you load it, you want to know: what the file itself is called, whether it is really a CSV, and which week it covers.</p>",
  "dane": "variable <code>path</code> in the starter code.",
  "odpowiedz": "three lines: file name, extension with True/False \"is it a CSV\", week number + a one-sentence conclusion.",
  "wniosek": "It is the file sales_week_10.csv — really a CSV (True), with sales from week 10.",
  "html": "<p>Every week you get a sales file, e.g. <code>data/2026/march/sales_week_10.csv</code>. Before you load it, you want to know: what the file itself is called, whether it is really a CSV, and which week it covers.</p><p><b>Data:</b> variable <code>path</code> in the starter code.</p><p><b>Answer:</b> three lines: file name, extension with True/False \"is it a CSV\", week number + a one-sentence conclusion.</p>",
  "starter": "path = \"data/2026/march/sales_week_10.csv\"\n\n# TODO: file name = the last piece of the path after \"/\"\nfile_name = ___\n\n# TODO: split the name and the extension at the LAST dot\n\n# TODO: week number = the text after the last \"_\", as a number\n\n# TODO: print the file name; the extension and whether the path ends with \".csv\"; the week number\n",
  "solution": "path = \"data/2026/march/sales_week_10.csv\"\n\nfile_name = path.split(\"/\")[-1]            # the last piece of the path\nname, extension = file_name.rsplit(\".\", 1)   # splits only at the LAST dot\nweek = int(name.split(\"_\")[-1])\nprint(file_name)\nprint(extension, path.endswith(\".csv\"))\nprint(\"Week:\", week)\n",
  "stopnie": {
   "1": "path = \"data/2026/march/sales_week_10.csv\"\n\n",
   "2": "path = \"data/2026/march/sales_week_10.csv\"\n\n# TODO: file name = the last piece of the path after \"/\"\nfile_name = ___\n\n# TODO: split the name and the extension at the LAST dot\n\n# TODO: week number = the text after the last \"_\", as a number\n\n# TODO: print the file name; the extension and whether the path ends with \".csv\"; the week number\n",
   "3": "path = \"data/2026/march/sales_week_10.csv\"\n\nfile_name = path.split(\"/\")[-1]\nname, extension = file_name.rsplit(\".\", 1)\nweek = ___(name.split(___)[-1])\nprint(file_name)\nprint(extension, path.___(\".csv\"))\nprint(\"Week:\", week)\n",
   "4": "path = \"data/2026/march/sales_week_10.csv\"\n\n# [-1] = the last element of the list\nfile_name = path.split(\"/\")[___]\n# rsplit(\".\", 1) splits only once, from the right — at the last dot\nname, extension = file_name.___(\".\", 1)\nweek = int(name.split(\"_\")[___])\nprint(file_name)\n# the \"ends with\" method\nprint(extension, path.___(\".csv\"))\nprint(\"Week:\", ___)\n"
  },
  "wynik": "sales_week_10.csv\ncsv True\nWeek: 10\n"
 },
 "pz-napisy-09": {
  "title": "Tags under a blog post",
  "sytuacja": "<p>You are writing a blog post about data analysis and have a list of tags: python, pandas, sql, dataviz. On the page they should appear separated by commas, and on social media — as hashtags.</p><p>What do both strings look like, and how many characters does the comma version take?</p>",
  "dane": "list <code>tags</code> in the starter code.",
  "odpowiedz": "three lines: tags separated by commas, tags as hashtags, length of the first string + a one-sentence conclusion.",
  "wniosek": "The comma version has 28 characters, and the hashtags look like this: #python #pandas #sql #dataviz.",
  "html": "<p>You are writing a blog post about data analysis and have a list of tags: python, pandas, sql, dataviz. On the page they should appear separated by commas, and on social media — as hashtags.</p><p>What do both strings look like, and how many characters does the comma version take?</p><p><b>Data:</b> list <code>tags</code> in the starter code.</p><p><b>Answer:</b> three lines: tags separated by commas, tags as hashtags, length of the first string + a one-sentence conclusion.</p>",
  "starter": "tags = [\"python\", \"pandas\", \"sql\", \"dataviz\"]\n\n# TODO: join the tags into one string: a comma and a space between them\njoined = ___\n\n# TODO: join them once more, with a # sign before each word (a space between them)\n\n# TODO: print both strings and the length of the first one\n",
  "solution": "tags = [\"python\", \"pandas\", \"sql\", \"dataviz\"]\n\njoined = \", \".join(tags)\nprint(joined)\nwith_hashtags = \" \".join(\"#\" + t for t in tags)\nprint(with_hashtags)\nprint(len(joined))\n",
  "stopnie": {
   "1": "tags = [\"python\", \"pandas\", \"sql\", \"dataviz\"]\n\n",
   "2": "tags = [\"python\", \"pandas\", \"sql\", \"dataviz\"]\n\n# TODO: join the tags into one string: a comma and a space between them\njoined = ___\n\n# TODO: join them once more, with a # sign before each word (a space between them)\n\n# TODO: print both strings and the length of the first one\n",
   "3": "tags = [\"python\", \"pandas\", \"sql\", \"dataviz\"]\n\njoined = \", \".join(tags)\nprint(joined)\nwith_hashtags = \" \".join(___ for t in tags)\nprint(with_hashtags)\nprint(___)\n",
   "4": "tags = [\"python\", \"pandas\", \"sql\", \"dataviz\"]\n\n# separator.join(list) — the method is called on the separator\njoined = ___.join(tags)\nprint(joined)\n# \"#\" + t for each tag t, glued with a space\nwith_hashtags = \" \".join(\"#\" + ___ for t in tags)\nprint(with_hashtags)\nprint(___(joined))\n"
  },
  "wynik": "python, pandas, sql, dataviz\n#python #pandas #sql #dataviz\n28\n"
 },
 "pz-napisy-10": {
  "title": "What do customers praise in the café?",
  "sytuacja": "<p>The café owner got a review: <i>\"Good coffee, good service. Coffee a bit pricey, but good!\"</i>. She wants to know which word appears in it most often (letter case and punctuation do not matter).</p><p>Which word is it and how many times does it appear?</p>",
  "dane": "variable <code>text</code> in the starter code.",
  "odpowiedz": "the word and the number of occurrences in one line + a one-sentence conclusion for the owner.",
  "wniosek": "The most frequent word is \"good\" — 3 times, so there is a lot of praise; but a word counter alone does not know the context (the review also says the coffee is pricey).",
  "html": "<p>The café owner got a review: <i>\"Good coffee, good service. Coffee a bit pricey, but good!\"</i>. She wants to know which word appears in it most often (letter case and punctuation do not matter).</p><p>Which word is it and how many times does it appear?</p><p><b>Data:</b> variable <code>text</code> in the starter code.</p><p><b>Answer:</b> the word and the number of occurrences in one line + a one-sentence conclusion for the owner.</p>",
  "starter": "text = \"Good coffee, good service. Coffee a bit pricey, but good!\"\n\n# TODO: lowercase, without commas, dots and exclamation marks\nclean = text.lower()\nfor char in \",.!\":\n    clean = ___\n\n# TODO: count each word in a dictionary {word: how many times}\n\n# TODO: find the most frequent word and print it with its count\n",
  "solution": "text = \"Good coffee, good service. Coffee a bit pricey, but good!\"\n\nclean = text.lower()\nfor char in \",.!\":\n    clean = clean.replace(char, \"\")\ncounter = {}\nfor s in clean.split():\n    counter[s] = counter.get(s, 0) + 1      # get(s, 0): 0 when the word is not there yet\ntop = max(counter, key=counter.get)\nprint(top, counter[top])\n",
  "stopnie": {
   "1": "text = \"Good coffee, good service. Coffee a bit pricey, but good!\"\n\n",
   "2": "text = \"Good coffee, good service. Coffee a bit pricey, but good!\"\n\n# TODO: lowercase, without commas, dots and exclamation marks\nclean = text.lower()\nfor char in \",.!\":\n    clean = ___\n\n# TODO: count each word in a dictionary {word: how many times}\n\n# TODO: find the most frequent word and print it with its count\n",
   "3": "text = \"Good coffee, good service. Coffee a bit pricey, but good!\"\n\nclean = text.lower()\nfor char in \",.!\":\n    clean = clean.replace(char, \"\")\ncounter = {}\nfor s in clean.split():\n    counter[s] = ___\ntop = max(counter, key=___)\nprint(top, counter[top])\n",
   "4": "text = \"Good coffee, good service. Coffee a bit pricey, but good!\"\n\nclean = text.lower()\nfor char in \",.!\":\n    # replace the character with an empty string = remove it\n    clean = clean.replace(___, \"\")\ncounter = {}\nfor s in clean.split():\n    # .get(s, 0) = the count so far (0 when the word was not there yet) + 1\n    counter[s] = counter.get(s, ___) + 1\n# max with key=counter.get = the key with the largest value\ntop = max(counter, key=counter.___)\nprint(top, counter[___])\n"
  },
  "wynik": "good 3\n"
 },
 "pz-napisy-11": {
  "title": "Which postal codes are valid?",
  "sytuacja": "<p>Five postal codes came from the order form. The courier rejects parcels with a wrong code, so you want to check them before shipping. A valid code has the form <b>XX-XXX</b>: two digits, a dash and three digits (spaces at the edges can be removed).</p><p>Which codes are valid and how many are there?</p>",
  "dane": "list <code>codes</code> in the starter code.",
  "odpowiedz": "each code (after removing spaces) with the word OK or error, and at the end the number of valid ones + a one-sentence conclusion.",
  "wniosek": "3 codes out of five are valid; \"8018O\" has the letter O instead of a zero and no dash, and \"12-34\" is too short — these orders must be fixed before shipping.",
  "html": "<p>Five postal codes came from the order form. The courier rejects parcels with a wrong code, so you want to check them before shipping. A valid code has the form <b>XX-XXX</b>: two digits, a dash and three digits (spaces at the edges can be removed).</p><p>Which codes are valid and how many are there?</p><p><b>Data:</b> list <code>codes</code> in the starter code.</p><p><b>Answer:</b> each code (after removing spaces) with the word OK or error, and at the end the number of valid ones + a one-sentence conclusion.</p>",
  "starter": "codes = [\"80-180\", \"8018O\", \"00-950\", \"12-34\", \" 31-155 \"]\n\nvalid_count = 0\nfor k in codes:\n    k = k.strip()\n    # TODO: a code is valid when: 6 characters, \"-\" at position 2, the rest are digits\n    ok = ___\n    # TODO: print the code and OK or error; count the valid ones\n\n# TODO: print the number of valid codes\n",
  "solution": "codes = [\"80-180\", \"8018O\", \"00-950\", \"12-34\", \" 31-155 \"]\n\nvalid_count = 0\nfor k in codes:\n    k = k.strip()\n    ok = len(k) == 6 and k[2] == \"-\" and (k[:2] + k[3:]).isdigit()\n    print(k, \"OK\" if ok else \"error\")\n    if ok:\n        valid_count += 1\nprint(\"Valid:\", valid_count)\n",
  "stopnie": {
   "1": "codes = [\"80-180\", \"8018O\", \"00-950\", \"12-34\", \" 31-155 \"]\n\n",
   "2": "codes = [\"80-180\", \"8018O\", \"00-950\", \"12-34\", \" 31-155 \"]\n\nvalid_count = 0\nfor k in codes:\n    k = k.strip()\n    # TODO: a code is valid when: 6 characters, \"-\" at position 2, the rest are digits\n    ok = ___\n    # TODO: print the code and OK or error; count the valid ones\n\n# TODO: print the number of valid codes\n",
   "3": "codes = [\"80-180\", \"8018O\", \"00-950\", \"12-34\", \" 31-155 \"]\n\nvalid_count = 0\nfor k in codes:\n    k = k.strip()\n    ok = len(k) == 6 and k[2] == \"-\" and (k[:2] + k[3:]).___()\n    print(k, \"OK\" if ok else ___)\n    if ok:\n        valid_count ___ 1\nprint(\"Valid:\", valid_count)\n",
   "4": "codes = [\"80-180\", \"8018O\", \"00-950\", \"12-34\", \" 31-155 \"]\n\nvalid_count = 0\nfor k in codes:\n    k = k.strip()\n    # length 6, a dash at position 2, and the parts before and after the dash are only digits\n    #   ___ : the method \"is it only digits\" (is digit)\n    ok = len(k) == ___ and k[2] == \"-\" and (k[:2] + k[3:]).___()\n    print(k, \"OK\" if ok else \"error\")\n    if ok:\n        # += 1 = increase the counter by one\n        valid_count ___ 1\nprint(\"Valid:\", ___)\n"
  },
  "wynik": "80-180 OK\n8018O error\n00-950 OK\n12-34 error\n31-155 OK\nValid: 3\n"
 },
 "pz-napisy-12": {
  "title": "The training result from a log file",
  "sytuacja": "<p>A program that trains a model saves its progress in a log file. The last line is <code>\"epoch=12 | loss=0.4381 | accuracy=0.912\"</code>. A colleague wants these numbers on a chart, so you need to get them out of the text.</p><p>What numbers are in this line, and what is the accuracy in percent?</p>",
  "dane": "variable <code>log</code> in the starter code.",
  "odpowiedz": "a dictionary <code>{name: number}</code> and the accuracy in percent with 1 decimal place + a one-sentence conclusion.",
  "wniosek": "After 12 epochs the loss is 0.4381, and the accuracy is 91.2%.",
  "html": "<p>A program that trains a model saves its progress in a log file. The last line is <code>\"epoch=12 | loss=0.4381 | accuracy=0.912\"</code>. A colleague wants these numbers on a chart, so you need to get them out of the text.</p><p>What numbers are in this line, and what is the accuracy in percent?</p><p><b>Data:</b> variable <code>log</code> in the starter code.</p><p><b>Answer:</b> a dictionary <code>{name: number}</code> and the accuracy in percent with 1 decimal place + a one-sentence conclusion.</p>",
  "starter": "log = \"epoch=12 | loss=0.4381 | accuracy=0.912\"\n\nresults = {}\n# TODO: split the line on \"|\"; clean each piece of spaces and split it on \"=\"\n#   into a name and a value; save the value in the dictionary as a number (float)\nfor piece in log.split(\"|\"):\n    ___\n\n# TODO: print the dictionary and the accuracy in percent (1 decimal place)\n",
  "solution": "log = \"epoch=12 | loss=0.4381 | accuracy=0.912\"\n\nresults = {}\nfor piece in log.split(\"|\"):\n    name, value = piece.strip().split(\"=\")\n    results[name] = float(value)\nprint(results)\nprint(f\"Accuracy: {results['accuracy'] * 100:.1f}%\")\n",
  "stopnie": {
   "1": "log = \"epoch=12 | loss=0.4381 | accuracy=0.912\"\n\n",
   "2": "log = \"epoch=12 | loss=0.4381 | accuracy=0.912\"\n\nresults = {}\n# TODO: split the line on \"|\"; clean each piece of spaces and split it on \"=\"\n#   into a name and a value; save the value in the dictionary as a number (float)\nfor piece in log.split(\"|\"):\n    ___\n\n# TODO: print the dictionary and the accuracy in percent (1 decimal place)\n",
   "3": "log = \"epoch=12 | loss=0.4381 | accuracy=0.912\"\n\nresults = {}\nfor piece in log.split(\"|\"):\n    name, value = piece.strip().split(___)\n    results[name] = ___\nprint(results)\nprint(f\"Accuracy: {results['accuracy'] * ___:.1f}%\")\n",
   "4": "log = \"epoch=12 | loss=0.4381 | accuracy=0.912\"\n\nresults = {}\nfor piece in log.split(\"|\"):\n    # strip = no spaces at the edges, split(\"=\") = name and value\n    name, value = piece.___().split(\"=\")\n    # float() converts text to a decimal number\n    results[name] = ___(value)\nprint(results)\n# fraction times 100 = percent\nprint(f\"Accuracy: {results['___'] * 100:.1f}%\")\n"
  },
  "wynik": "{'epoch': 12.0, 'loss': 0.4381, 'accuracy': 0.912}\nAccuracy: 91.2%\n"
 }
});
