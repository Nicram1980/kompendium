// EN — nakładka na data/kompendium/dzial-00-fundamenty-pythona/01-czesc-I-fundamenty-programowania-w-jezyku-python.js
// Tylko pola po angielsku; null = zostaw polskie (np. kod na przycisku). Kontrola: _dev/narzedzia/en/spojnosc.py
Object.assign(window.EN_NAKLADKI = window.EN_NAKLADKI || {}, {
 "lex-py-podstawy": {
  "title": "Basics"
 },
 "lex-py-wbudowane": {
  "title": "Built-in functions"
 },
 "lex-py-typy": {
  "title": "Creating and converting types"
 },
 "lex-py-warunki": {
  "title": "Conditions"
 },
 "lex-py-petle": {
  "title": "Loops"
 },
 "lex-py-sekwencje": {
  "title": "Sequence operations"
 },
 "lex-py-tekst": {
  "title": "Text (str) — methods"
 },
 "lex-py-fstringi": {
  "title": "Text — f-strings (formatting)"
 },
 "lex-py-lista": {
  "title": "List (list)"
 },
 "lex-py-krotka": {
  "title": "Tuple (tuple)"
 },
 "lex-py-zbior": {
  "title": "Set (set)"
 },
 "lex-py-slownik": {
  "title": "Dictionary (dict)"
 },
 "podstawowe-typy-danych": {
  "title": "Basic data types",
  "intro": "<p>In data analysis we most often meet four basic types. You check the type of any value with the <code>type(...)</code> function.</p>"
 },
 "metoda-podstawowe-typy-danych-1": {
  "regula": "int is a whole number — no decimal point: pieces, age, year, number of customers.",
  "dalej": [
   null,
   null,
   null,
   null
  ],
  "_nazwy": {
   "wartosc": "value"
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "value"
    }
   ],
   "dane": "_t = '''{X}'''\n_nz = {'int': 'int (whole number)', 'float': 'float (number with a dot)', 'str': 'str (text)', 'bool': 'bool (yes/no)', 'NoneType': 'NoneType (no value)'}\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('<code>' + _t.split('(')[0] + '()</code> will not turn this text into a number: ' + ('int() does not accept a dot — first float().' if _t.startswith('int(') else 'Python knows only the dot, replace the comma: <code>.replace(\",\", \".\")</code>.') if _t.startswith(('int(', 'float(')) else 'text and a number cannot be added — change the type: <code>int(\"150\") + 1</code> or <code>\"150\" + str(1)</code>.')\nelse:\n    _ty = type(wartosc).__name__\n    _o = f'<code>{_t}</code> → <b>{wartosc!r}</b>, type <b>{_nz.get(_ty, _ty)}</b>. '\n    if _t.startswith('int('):\n        _o += 'int() <b>cuts off</b> the part after the dot (it does not round) — round() rounds.'\n    elif _t.startswith('bool('):\n        _o += 'Every NON-EMPTY text is true — also \"False\" and \"0\". Only the empty text <code>\"\"</code> is false.'\n    elif 'True' in _t and _ty == 'int':\n        _o += 'True counts as 1, False as 0 — that is why <code>sum()</code> of comparisons tells you how many are true.'\n    elif '/' in _t:\n        _o += 'Division <code>/</code> always gives a float — even when it divides evenly.'\n    elif _t.startswith('\"'):\n        _o += 'Quotes = text, even when there is a number or True inside. ' + ('<code>*</code> on text <b>repeats</b> it, it does not multiply.' if '*' in _t else 'To calculate, first <code>int()</code> / <code>float()</code>.')\n    elif 'e' in _t and _ty == 'float':\n        _o += 'The notation <code>1.5e3</code> = 1.5 · 10³ — scientific notation always gives a float.'\n    elif _ty == 'float' and len(repr(wartosc)) > 8:\n        _o += 'A computer stores fractions approximately — hence the \"tail\" at the end. Round for printing: <code>round(x, 2)</code>.'\n    elif _ty == 'float':\n        _o += 'A dot (not a comma!) makes a number a float — even 150.0.'\n    elif _ty == 'bool':\n        _o += 'You write True / False with a capital letter and without quotes — it is the result of every comparison.'\n    elif _ty == 'int':\n        _o += 'No dot = int: pieces, years, counters.'\n    else:\n        _o += 'None is \"nothing\" — e.g. no result from a function or an empty field.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "int(3.9) → 3",
     "uwaga": "int() <b>cuts off</b>, it does not round: int(3.9) = 3. Rounding is round(3.9) = 4."
    },
    {
     "etykieta": "7 / 2 → float",
     "uwaga": "Division <code>/</code> of two ints gives the float 3.5. How many whole times? <code>7 // 2</code> = 3 (int)."
    },
    {
     "etykieta": "int(\"3.5\")",
     "uwaga": "Text with a dot will not go through int() → ValueError. First <code>float(\"3.5\")</code>, only then <code>int()</code>."
    }
   ]
  },
  "sens": "Use it wherever you count whole things or number them: orders, a year, a row number. When a value can have a part after the decimal point (a price, a mean), the right type is <code>float</code>."
 },
 "metoda-podstawowe-typy-danych-2": {
  "regula": "float is a number with a part after the decimal point, written with a DOT (price 4.99) — Python stores it approximately.",
  "sens": "Float is the type of everything that is measured or divided: prices, means, temperatures, model scores. A small approximation rarely hurts calculations — you round the number only when showing the result.",
  "_nazwy": {
   "wartosc": "value"
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "value"
    }
   ],
   "dane": "_t = '''{X}'''\n_nz = {'int': 'int (whole number)', 'float': 'float (number with a dot)', 'str': 'str (text)', 'bool': 'bool (yes/no)', 'NoneType': 'NoneType (no value)'}\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('<code>' + _t.split('(')[0] + '()</code> will not turn this text into a number: ' + ('int() does not accept a dot — first float().' if _t.startswith('int(') else 'Python knows only the dot, replace the comma: <code>.replace(\",\", \".\")</code>.') if _t.startswith(('int(', 'float(')) else 'text and a number cannot be added — change the type: <code>int(\"150\") + 1</code> or <code>\"150\" + str(1)</code>.')\nelse:\n    _ty = type(wartosc).__name__\n    _o = f'<code>{_t}</code> → <b>{wartosc!r}</b>, type <b>{_nz.get(_ty, _ty)}</b>. '\n    if _t.startswith('int('):\n        _o += 'int() <b>cuts off</b> the part after the dot (it does not round) — round() rounds.'\n    elif _t.startswith('bool('):\n        _o += 'Every NON-EMPTY text is true — also \"False\" and \"0\". Only the empty text <code>\"\"</code> is false.'\n    elif 'True' in _t and _ty == 'int':\n        _o += 'True counts as 1, False as 0 — that is why <code>sum()</code> of comparisons tells you how many are true.'\n    elif '/' in _t:\n        _o += 'Division <code>/</code> always gives a float — even when it divides evenly.'\n    elif _t.startswith('\"'):\n        _o += 'Quotes = text, even when there is a number or True inside. ' + ('<code>*</code> on text <b>repeats</b> it, it does not multiply.' if '*' in _t else 'To calculate, first <code>int()</code> / <code>float()</code>.')\n    elif 'e' in _t and _ty == 'float':\n        _o += 'The notation <code>1.5e3</code> = 1.5 · 10³ — scientific notation always gives a float.'\n    elif _ty == 'float' and len(repr(wartosc)) > 8:\n        _o += 'A computer stores fractions approximately — hence the \"tail\" at the end. Round for printing: <code>round(x, 2)</code>.'\n    elif _ty == 'float':\n        _o += 'A dot (not a comma!) makes a number a float — even 150.0.'\n    elif _ty == 'bool':\n        _o += 'You write True / False with a capital letter and without quotes — it is the result of every comparison.'\n    elif _ty == 'int':\n        _o += 'No dot = int: pieces, years, counters.'\n    else:\n        _o += 'None is \"nothing\" — e.g. no result from a function or an empty field.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "0.1 + 0.2",
     "uwaga": "The result 0.30000000000000004 is not a Python bug — this is how a computer stores fractions. For printing <code>round(x, 2)</code>, for comparisons <code>math.isclose</code>."
    },
    {
     "etykieta": "float(\"3,5\")",
     "uwaga": "A decimal comma → ValueError. Replace it: <code>float(\"3,5\".replace(\",\", \".\"))</code> = 3.5."
    },
    {
     "etykieta": "10 / 5 → 2.0",
     "uwaga": "Every division <code>/</code> gives a float — even the \"even\" 10 / 5 = 2.0."
    }
   ]
  }
 },
 "metoda-podstawowe-typy-danych-3": {
  "regula": "str is text in quotes — names, cities, categories; even \"150\" in quotes is text, not a number.",
  "sens": "In data, text is usually a label — a name, a category, a code — that you group and filter by, but do not add up.",
  "dalej": [
   null,
   [
    null,
    "text[i]"
   ],
   null,
   null
  ],
  "_nazwy": {
   "wartosc": "value"
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "value"
    }
   ],
   "dane": "_t = '''{X}'''\n_nz = {'int': 'int (whole number)', 'float': 'float (number with a dot)', 'str': 'str (text)', 'bool': 'bool (yes/no)', 'NoneType': 'NoneType (no value)'}\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('<code>' + _t.split('(')[0] + '()</code> will not turn this text into a number: ' + ('int() does not accept a dot — first float().' if _t.startswith('int(') else 'Python knows only the dot, replace the comma: <code>.replace(\",\", \".\")</code>.') if _t.startswith(('int(', 'float(')) else 'text and a number cannot be added — change the type: <code>int(\"150\") + 1</code> or <code>\"150\" + str(1)</code>.')\nelse:\n    _ty = type(wartosc).__name__\n    _o = f'<code>{_t}</code> → <b>{wartosc!r}</b>, type <b>{_nz.get(_ty, _ty)}</b>. '\n    if _t.startswith('int('):\n        _o += 'int() <b>cuts off</b> the part after the dot (it does not round) — round() rounds.'\n    elif _t.startswith('bool('):\n        _o += 'Every NON-EMPTY text is true — also \"False\" and \"0\". Only the empty text <code>\"\"</code> is false.'\n    elif 'True' in _t and _ty == 'int':\n        _o += 'True counts as 1, False as 0 — that is why <code>sum()</code> of comparisons tells you how many are true.'\n    elif '/' in _t:\n        _o += 'Division <code>/</code> always gives a float — even when it divides evenly.'\n    elif _t.startswith('\"'):\n        _o += 'Quotes = text, even when there is a number or True inside. ' + ('<code>*</code> on text <b>repeats</b> it, it does not multiply.' if '*' in _t else 'To calculate, first <code>int()</code> / <code>float()</code>.')\n    elif 'e' in _t and _ty == 'float':\n        _o += 'The notation <code>1.5e3</code> = 1.5 · 10³ — scientific notation always gives a float.'\n    elif _ty == 'float' and len(repr(wartosc)) > 8:\n        _o += 'A computer stores fractions approximately — hence the \"tail\" at the end. Round for printing: <code>round(x, 2)</code>.'\n    elif _ty == 'float':\n        _o += 'A dot (not a comma!) makes a number a float — even 150.0.'\n    elif _ty == 'bool':\n        _o += 'You write True / False with a capital letter and without quotes — it is the result of every comparison.'\n    elif _ty == 'int':\n        _o += 'No dot = int: pieces, years, counters.'\n    else:\n        _o += 'None is \"nothing\" — e.g. no result from a function or an empty field.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "\"150\" * 2",
     "uwaga": "Text times a number is a <b>repetition</b>: \"150150\", not 300. First <code>int(\"150\")</code>."
    },
    {
     "etykieta": "\"150\" + 1",
     "uwaga": "Text and a number cannot be added → TypeError. Typical with data from a file or from <code>input()</code>."
    },
    {
     "etykieta": "\"True\" in quotes",
     "uwaga": "In quotes it is already the text \"True\", not a bool — in the same way \"150\" is not a number."
    }
   ]
  }
 },
 "metoda-podstawowe-typy-danych-4": {
  "regula": "bool is a \"yes/no\" answer: True or False — the result of every comparison.",
  "sens": "Every data filter is a series of such answers inside: for each row True (it stays) or False (it goes). That is why bool appears everywhere you select data or count how many meet a condition.",
  "dalej": [
   [
    null,
    "comparisons"
   ],
   null,
   null,
   null
  ],
  "_nazwy": {
   "wartosc": "value"
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "value"
    }
   ],
   "dane": "_t = '''{X}'''\n_nz = {'int': 'int (whole number)', 'float': 'float (number with a dot)', 'str': 'str (text)', 'bool': 'bool (yes/no)', 'NoneType': 'NoneType (no value)'}\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('<code>' + _t.split('(')[0] + '()</code> will not turn this text into a number: ' + ('int() does not accept a dot — first float().' if _t.startswith('int(') else 'Python knows only the dot, replace the comma: <code>.replace(\",\", \".\")</code>.') if _t.startswith(('int(', 'float(')) else 'text and a number cannot be added — change the type: <code>int(\"150\") + 1</code> or <code>\"150\" + str(1)</code>.')\nelse:\n    _ty = type(wartosc).__name__\n    _o = f'<code>{_t}</code> → <b>{wartosc!r}</b>, type <b>{_nz.get(_ty, _ty)}</b>. '\n    if _t.startswith('int('):\n        _o += 'int() <b>cuts off</b> the part after the dot (it does not round) — round() rounds.'\n    elif _t.startswith('bool('):\n        _o += 'Every NON-EMPTY text is true — also \"False\" and \"0\". Only the empty text <code>\"\"</code> is false.'\n    elif 'True' in _t and _ty == 'int':\n        _o += 'True counts as 1, False as 0 — that is why <code>sum()</code> of comparisons tells you how many are true.'\n    elif '/' in _t:\n        _o += 'Division <code>/</code> always gives a float — even when it divides evenly.'\n    elif _t.startswith('\"'):\n        _o += 'Quotes = text, even when there is a number or True inside. ' + ('<code>*</code> on text <b>repeats</b> it, it does not multiply.' if '*' in _t else 'To calculate, first <code>int()</code> / <code>float()</code>.')\n    elif 'e' in _t and _ty == 'float':\n        _o += 'The notation <code>1.5e3</code> = 1.5 · 10³ — scientific notation always gives a float.'\n    elif _ty == 'float' and len(repr(wartosc)) > 8:\n        _o += 'A computer stores fractions approximately — hence the \"tail\" at the end. Round for printing: <code>round(x, 2)</code>.'\n    elif _ty == 'float':\n        _o += 'A dot (not a comma!) makes a number a float — even 150.0.'\n    elif _ty == 'bool':\n        _o += 'You write True / False with a capital letter and without quotes — it is the result of every comparison.'\n    elif _ty == 'int':\n        _o += 'No dot = int: pieces, years, counters.'\n    else:\n        _o += 'None is \"nothing\" — e.g. no result from a function or an empty field.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "True + True → 2",
     "uwaga": "True counts as 1, False as 0 — that is why <code>sum(c > 100 for c in prices)</code> tells you HOW MANY prices meet the condition."
    },
    {
     "etykieta": "bool(\"False\") → True",
     "uwaga": "Every non-empty text is true — also \"False\" and \"0\". Compare \"yes\"/\"no\" text from a file directly: <code>x == \"yes\"</code>."
    },
    {
     "etykieta": "\"True\" in quotes",
     "uwaga": "\"True\" is text, not a bool — <code>if \"False\":</code> will run too."
    }
   ]
  }
 },
 "operatory-arytmetyczne": {
  "title": "Arithmetic operators",
  "intro": "<p>Standard maths operations. Two nuances worth remembering: <code>/</code> always gives a <code>float</code>, and <code>//</code> and <code>%</code> are handy when splitting data into batches.</p>"
 },
 "metoda-operatory-arytmetyczne-1": {
  "regula": "+, - and * calculate like a calculator; on texts and lists + joins and * repeats.",
  "sterowanie": {
   "dane": "_op = '{OP}'\nif _blad:\n    _opis = '<span class=\"zle\">TypeError</span> — ' + ('<code>+</code> joins only text with text or a list with a list; it will not add text and a number.' if _op == '+' else 'there is no subtraction of texts and lists.' if _op == '-' else 'text/a list can be multiplied only by a whole number.')\nelif isinstance(a, (str, list)) and _op == '*':\n    _opis = f'<code>*</code> with a whole number = <b>repetition</b> {b} times (not multiplying the elements).'\nelif isinstance(a, (str, list)):\n    _opis = '<code>+</code> on texts/lists <b>joins</b> them into one — nothing is added.'\nelse:\n    _w = eval(f'a {_op} b')\n    _opis = f'Plain arithmetic: <code>{a} {_op} {b}</code> = <b>{_w!r}</b>' + (' (int with float gives float).' if isinstance(_w, float) and not (isinstance(a, float) and isinstance(b, float)) else '.') + (' A float does not store every fraction exactly — round for printing: <code>round(x, 2)</code>.' if isinstance(_w, float) and len(repr(_w)) > 8 else '')\n_rys = {'opis': _opis}",
   "pulapki": [
    {
     "uwaga": "Text + text is joining: the result is \"55\", not 10. Turn data from a file/form into numbers first (<code>int()</code>)."
    },
    {
     "uwaga": "Text and a number cannot be added → TypeError. Convert one of them: <code>str(5)</code> or <code>int(\"5\")</code>."
    },
    {
     "uwaga": "A list * a number repeats the list — it does not multiply the elements (only NumPy does that)."
    },
    {
     "uwaga": "Fractions are stored approximately in a computer: 0.1 + 0.2 = 0.30000000000000004. Round for printing."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "operations on NumPy arrays"
   ]
  ],
  "sens": "They are the base of every calculation: revenue is price * quantity, profit is revenue - cost. The same signs later work on whole pandas columns and NumPy arrays."
 },
 "metoda-operatory-arytmetyczne-2": {
  "regula": "a / b divides \"normally\", with a decimal part — the result is ALWAYS a float (even 10 / 5 = 2.0).",
  "sens": "A long tail of digits in the result (33.333333333333336) is a normal approximation — to show it you round it with <code>round()</code> or an f-string.",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "b (0 = division by zero)"
    }
   ],
   "dane": "_op = '{OP}'\n_odm = lambda n, a1, a2, a5: a1 if n == 1 else (a2 if n % 10 in (2, 3, 4) and n % 100 not in (12, 13, 14) else a5)\n_f = lambda x: repr(x) if len(repr(x)) <= 8 else f'{x:.4g}'\nif b == 0:\n    _opis = '<b>b = 0</b> — there is no division by zero: <code>/</code>, <code>//</code> and <code>%</code> raise <code>ZeroDivisionError</code>. In data check the divisor before dividing: <code>x / n if n else 0</code>.'\nelif _op == '/':\n    _opis = f'<code>{a} / {b}</code> → <b>{_f(a / b)}</b>: {a} divided into {b} {_odm(b, \"equal part\", \"equal parts\", \"equal parts\")}. The result of <code>/</code> is always a float — even when it divides \"evenly\".'\nelif a < 0 and _op == '//':\n    _opis = f'<code>{a} // {b}</code> → <b>{a // b}</b>: <code>//</code> rounds <b>down</b> (to the smaller number), it does not \"cut off\": {a} / {b} = {a / b:g}, down → {a // b}. Cutting towards zero would give <code>int({a} / {b})</code> = {int(a / b)}.'\nelif a < 0:\n    _opis = f'<code>{a} % {b}</code> → <b>{a % b}</b>: with a positive b the remainder is always from 0 to {b - 1}, because {a} = ({a // b}) · {b} + {a % b}.'\nelif _op == '//':\n    _opis = f'<code>{a} // {b}</code> → <b>{a // b}</b>: this many FULL groups of {b} can be made from {a} {_odm(a, \"element\", \"elements\", \"elements\")}' + (f' ({a % b} is left — that is <code>%</code>).' if a % b else ' (nothing is left).')\nelse:\n    _opis = f'<code>{a} % {b}</code> → <b>{a % b}</b>: this much is left after making {a // b} {_odm(a // b, \"full group\", \"full groups\", \"full groups\")} of {b}.' + (' Remainder 0 = it divides with no remainder.' if a % b == 0 else '')\n_rys = {'a': a, 'b': b, 'op': _op, 'opis': _opis}",
   "pulapki": [
    {
     "uwaga": "Even an \"even\" division gives a float: 2.0, not 2. Need an int (e.g. for an index)? Use <code>//</code>."
    },
    {
     "etykieta": "division by 0",
     "uwaga": "ZeroDivisionError stops the program — e.g. the mean of an empty list (len = 0). Check the divisor: <code>x / n if n else 0</code>."
    },
    {
     "etykieta": "7 / 2 vs 7 // 2",
     "uwaga": "These are two different operations: <code>/</code> gives 3.5, <code>//</code> — how many whole ones: 3."
    }
   ]
  }
 },
 "metoda-operatory-arytmetyczne-3": {
  "regula": "a // b tells you how many TIMES b fits into a completely — the result rounded down (135 minutes // 60 = 2 full hours).",
  "sens": "Together with <code>%</code> it splits a number into \"full parts and the rest\": hours and minutes, full boxes and loose pieces — e.g. 135 minutes are 2 h and 15 min (<code>135 // 60</code> and <code>135 % 60</code>).",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "b (0 = division by zero)"
    }
   ],
   "dane": "_op = '{OP}'\n_odm = lambda n, a1, a2, a5: a1 if n == 1 else (a2 if n % 10 in (2, 3, 4) and n % 100 not in (12, 13, 14) else a5)\n_f = lambda x: repr(x) if len(repr(x)) <= 8 else f'{x:.4g}'\nif b == 0:\n    _opis = '<b>b = 0</b> — there is no division by zero: <code>/</code>, <code>//</code> and <code>%</code> raise <code>ZeroDivisionError</code>. In data check the divisor before dividing: <code>x / n if n else 0</code>.'\nelif _op == '/':\n    _opis = f'<code>{a} / {b}</code> → <b>{_f(a / b)}</b>: {a} divided into {b} {_odm(b, \"equal part\", \"equal parts\", \"equal parts\")}. The result of <code>/</code> is always a float — even when it divides \"evenly\".'\nelif a < 0 and _op == '//':\n    _opis = f'<code>{a} // {b}</code> → <b>{a // b}</b>: <code>//</code> rounds <b>down</b> (to the smaller number), it does not \"cut off\": {a} / {b} = {a / b:g}, down → {a // b}. Cutting towards zero would give <code>int({a} / {b})</code> = {int(a / b)}.'\nelif a < 0:\n    _opis = f'<code>{a} % {b}</code> → <b>{a % b}</b>: with a positive b the remainder is always from 0 to {b - 1}, because {a} = ({a // b}) · {b} + {a % b}.'\nelif _op == '//':\n    _opis = f'<code>{a} // {b}</code> → <b>{a // b}</b>: this many FULL groups of {b} can be made from {a} {_odm(a, \"element\", \"elements\", \"elements\")}' + (f' ({a % b} is left — that is <code>%</code>).' if a % b else ' (nothing is left).')\nelse:\n    _opis = f'<code>{a} % {b}</code> → <b>{a % b}</b>: this much is left after making {a // b} {_odm(a // b, \"full group\", \"full groups\", \"full groups\")} of {b}.' + (' Remainder 0 = it divides with no remainder.' if a % b == 0 else '')\n_rys = {'a': a, 'b': b, 'op': _op, 'opis': _opis}",
   "pulapki": [
    {
     "uwaga": "For negative numbers <code>//</code> goes DOWN: −7 // 2 = −4, not −3 (−3 would be <code>int(-7 / 2)</code>)."
    },
    {
     "uwaga": "When a < b, there is not a single full group — the result is 0 (the whole a is left as the remainder)."
    },
    {
     "etykieta": "division by 0",
     "uwaga": "<code>//</code> by zero also raises ZeroDivisionError."
    }
   ]
  }
 },
 "metoda-operatory-arytmetyczne-4": {
  "regula": "a % b is the remainder of a division — \"how much is left\"; x % 2 == 0 checks whether a number is even.",
  "sens": "A result of 0 means \"divides with no remainder\". Typical uses: evenness, every n-th element (<code>i % 10 == 0</code> — every tenth), the day of the week from the day number (<code>day % 7</code>).",
  "dalej": [
   null,
   null,
   [
    null,
    "f\"{x:.1%}\" (not a remainder!)"
   ]
  ],
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "b (0 = division by zero)"
    }
   ],
   "dane": "_op = '{OP}'\n_odm = lambda n, a1, a2, a5: a1 if n == 1 else (a2 if n % 10 in (2, 3, 4) and n % 100 not in (12, 13, 14) else a5)\n_f = lambda x: repr(x) if len(repr(x)) <= 8 else f'{x:.4g}'\nif b == 0:\n    _opis = '<b>b = 0</b> — there is no division by zero: <code>/</code>, <code>//</code> and <code>%</code> raise <code>ZeroDivisionError</code>. In data check the divisor before dividing: <code>x / n if n else 0</code>.'\nelif _op == '/':\n    _opis = f'<code>{a} / {b}</code> → <b>{_f(a / b)}</b>: {a} divided into {b} {_odm(b, \"equal part\", \"equal parts\", \"equal parts\")}. The result of <code>/</code> is always a float — even when it divides \"evenly\".'\nelif a < 0 and _op == '//':\n    _opis = f'<code>{a} // {b}</code> → <b>{a // b}</b>: <code>//</code> rounds <b>down</b> (to the smaller number), it does not \"cut off\": {a} / {b} = {a / b:g}, down → {a // b}. Cutting towards zero would give <code>int({a} / {b})</code> = {int(a / b)}.'\nelif a < 0:\n    _opis = f'<code>{a} % {b}</code> → <b>{a % b}</b>: with a positive b the remainder is always from 0 to {b - 1}, because {a} = ({a // b}) · {b} + {a % b}.'\nelif _op == '//':\n    _opis = f'<code>{a} // {b}</code> → <b>{a // b}</b>: this many FULL groups of {b} can be made from {a} {_odm(a, \"element\", \"elements\", \"elements\")}' + (f' ({a % b} is left — that is <code>%</code>).' if a % b else ' (nothing is left).')\nelse:\n    _opis = f'<code>{a} % {b}</code> → <b>{a % b}</b>: this much is left after making {a // b} {_odm(a // b, \"full group\", \"full groups\", \"full groups\")} of {b}.' + (' Remainder 0 = it divides with no remainder.' if a % b == 0 else '')\n_rys = {'a': a, 'b': b, 'op': _op, 'opis': _opis}",
   "pulapki": [
    {
     "uwaga": "With a positive b the remainder is always from 0 to b − 1: −7 % 3 = 2 (not −1)."
    },
    {
     "uwaga": "When a < b, nothing fits — the remainder is the whole a."
    },
    {
     "etykieta": "division by 0",
     "uwaga": "<code>x % 0</code> → ZeroDivisionError."
    }
   ]
  }
 },
 "metoda-operatory-arytmetyczne-5": {
  "regula": "a ** b is a power: a multiplied by itself b times (2 ** 3 = 2·2·2 = 8); ** 0.5 is the square root.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "base"
    },
    {
     "etykieta": "exponent"
    }
   ],
   "dane": "_t, _a, _b = '{A}', {A}, {B}\nif _t.startswith('-'):\n    _o = f'Without parentheses the minus is applied <b>last</b>: <code>{_t} ** {_b}</code> = −({_t[1:]}<sup>{_b}</sup>) = <b>{-(abs(_a) ** _b)}</b>. The square of a negative number is <code>({_t}) ** {_b}</code> = {_a ** _b}.'\nelif _b != int(_b):\n    _o = f'exponent {_b} = a root' + (' (square root)' if _b == 0.5 else '') + f': <b>{_a ** _b:.6g}</b> (a float result)' + (f', because {_a ** _b:g} · {_a ** _b:g} = {_a}.' if _b == 0.5 and (_a ** 0.5) == int(_a ** 0.5) else '.')\nelif _b > 0:\n    _o = ' · '.join([str(_a)] * int(_b)) + f' = <b>{_a ** _b}</b>'\nelif _b == 0:\n    _o = 'exponent 0 → always <b>1</b>'\nelse:\n    _o = f'negative exponent → <b>1 / {_a}<sup>{-_b}</sup></b> = {_a ** _b:.6g} (a float result)'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "uwaga": "<code>**</code> is calculated before the minus: −2 ** 2 = −4. When writing the square of a difference, always use parentheses: <code>(y - p) ** 2</code>."
    },
    {
     "uwaga": "The power 0.5 is the square root — the result is always a float (3.0)."
    },
    {
     "uwaga": "A negative exponent is the reciprocal: 2 ** −1 = 1/2 = 0.5."
    }
   ]
  },
  "sens": "It is useful for compound interest, areas and squared errors. In data analysis you meet it most often in metrics such as MSE, where the difference is squared."
 },
 "operatory-porownania-i-logiczne": {
  "title": "Comparison and logical operators",
  "intro": "<p>Comparison operators return a logical value (<code>True</code>/<code>False</code>), and logical operators combine such conditions.</p>"
 },
 "metoda-operatory-porownania-i-logiczne-1": {
  "_nazwy": {
   "prog": "threshold"
  },
  "regula": "Comparisons (==, !=, <, >, <=, >=) ask a yes/no question and always answer True or False.",
  "sens": "Do not mix up the signs: <code>=</code> puts a value into a variable, and <code>==</code> asks whether two values are equal. You can store the True/False answer in a variable, use it in <code>if</code> or count it.",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "threshold"
    },
    {
     "etykieta": "comparison"
    }
   ],
   "dane": "_op = '{OP}'\n_oph = _op.replace('<', '&lt;').replace('>', '&gt;')\n_br = {'bez_rysunku': True, 'min': 0, 'max': 1, 'punkty': []}\nif _blad:\n    _rys = dict(_br, opis='<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'text cannot be compared with a number using &lt; &gt;. First convert the text: <code>int(\"5\")</code>.')\nelif isinstance(x, str) or isinstance(prog, str):\n    _w = eval('x ' + _op + ' prog')\n    _rys = dict(_br, opis=f'<code>{x!r} {_oph} {prog!r}</code> → <b>{_w}</b>: ' + ('texts are compared <b>character by character</b> — \"1\" &lt; \"9\", so \"10\" &lt; \"9\". Numbers from text: first <code>int()</code>.' if isinstance(x, str) and isinstance(prog, str) else 'a number and a text are never equal: 5 == \"5\" is False (with no error!).'))\nelse:\n    _x = round(x, 10)\n    _w = eval('x ' + _op + ' prog')\n    _o = f'<code>{x!r} {_oph} {prog!r}</code> → <b>{_w}</b>'\n    if _x != x and _op in ('==', '!='):\n        _o += f'. On fractions <code>==</code> fails: {x!r} is not exactly {_x}. Compare with a tolerance: <code>math.isclose(x, {prog})</code>.'\n    elif _x == prog and _op in ('<', '>'):\n        _o += ': equal numbers — a strict sign (&lt;, &gt;) does NOT catch them; only &lt;= / &gt;= include the boundary.'\n    else:\n        _o += '.'\n    _rys = {'min': 3, 'max': 6, 'punkty': [{'x': prog, 'et': 'threshold', 'kolor': '#6b6558'}, {'x': _x, 'et': 'x', 'kolor': '#4f7a5c' if _w else '#a8442f'}], 'opis': _o}",
   "pulapki": [
    {
     "uwaga": "Fractions are stored approximately: 0.1 + 0.2 is 0.30000000000000004, so <code>==</code> gives False. For fractions: <code>math.isclose(a, b)</code>."
    },
    {
     "uwaga": "Texts are compared character by character: \"1\" &lt; \"9\", so \"10\" &gt; \"9\" is False. Convert numbers read as text first: <code>int()</code>."
    },
    {
     "uwaga": "A number and a text are never equal — the result is False, with no error at all. Common with data from a file."
    },
    {
     "uwaga": "A strict sign does not catch an equal value: 4.5 &gt; 4.5 is False. <code>&gt;=</code> includes the boundary."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   null,
   [
    null,
    "array > threshold"
   ]
  ]
 },
 "metoda-instrukcje-warunkowe-if-elif-else-4": {
  "_nazwy": {
   "temperatura": "temperature",
   "w": "is",
   "normie": "normal",
   "poza": "not",
   "normą": "normal"
  },
  "nazwa": "chained comparison a <= x <= b",
  "regula": "a <= x <= b checks \"whether x lies in the range\" in one expression — as in maths.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "temperature"
    },
    {
     "etykieta": "from"
    },
    {
     "etykieta": "to"
    }
   ],
   "dane": "_od, _do = {OD}, {DO}\n_ok = _od <= temperatura <= _do\nif _od > _do:\n    _o = f'The bounds are reversed: a number would have to be ≥ {_od} and ≤ {_do} at the same time — that is impossible, so the result is <b>always False</b> (with no error!).'\nelif temperatura in (_od, _do):\n    _o = f'{temperatura} lies exactly <b>on the boundary</b> — <code>&lt;=</code> includes it → True. With <code>&lt;</code> it would be False.'\nelse:\n    _o = f'<code>{_od} &lt;= {temperatura} &lt;= {_do}</code> is short for <code>{_od} &lt;= {temperatura} and {temperatura} &lt;= {_do}</code> → <b>{_ok}</b>.'\n_rys = {'min': 35, 'max': 40, 'przedzial': [min(_od, _do), max(_od, _do)], 'punkty': [{'x': temperatura, 'et': str(temperatura), 'kolor': '#4f7a5c' if _ok else '#a8442f'}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "on the boundary 36.5",
     "uwaga": "The boundary is inside the range, because <code>&lt;=</code> includes an equal value. If it should be excluded, write <code>&lt;</code>."
    },
    {
     "etykieta": "reversed bounds",
     "uwaga": "The smaller number first! <code>37.5 &lt;= t &lt;= 36.5</code> is never true — Python will not raise an error, it will just always come out \"not normal\"."
    }
   ]
  },
  "dalej": [
   [
    null,
    "comparisons"
   ],
   null,
   null,
   null
  ],
  "sens": "Use it to check ranges: whether an age is realistic, a measurement is within the norm, or which bracket an amount falls into. It replaces the longer version with <code>and</code>."
 },
 "metoda-operatory-porownania-i-logiczne-2": {
  "regula": "A and B is true only when BOTH conditions are true — like \"I have a ticket and an ID\".",
  "dalej": [
   null,
   null,
   null,
   null,
   [
    null,
    "& in NumPy/pandas"
   ]
  ],
  "_nazwy": {
   "tak": "yes"
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "left"
    },
    {
     "etykieta": "right"
    }
   ],
   "dane": "_A, _B, _op = '''{A}''', '''{B}''', '{OP}'\n_a = eval(_A)\ntry:\n    _b = eval(_B); _bz = None\nexcept Exception as _e:\n    _b = None; _bz = type(_e).__name__\n_k = [(True, True), (True, False), (False, True), (False, False)]\n_f = (lambda x, y: x and y) if _op == 'and' else (lambda x, y: x or y)\n_kr = (_op == 'and' and not _a) or (_op == 'or' and bool(_a))\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + f'the left side ({_A}) does not decide the result, so Python evaluates the right one — and the error is there. Put the safe condition ON THE LEFT: <code>n != 0 and s / n &gt; 1</code>.'\n    _ak = []\nelif _bz:\n    _o = f'The left side <code>{_A}</code> already decides the result, so the right one (<code>{_B}</code>) <b>does not run at all</b> — there is no error.'\n    _ak = [i for i, (x, y) in enumerate(_k) if x == bool(_a)]\nelif not (isinstance(_a, bool) and isinstance(_b, bool)):\n    _w = _a if _kr else _b\n    _o = f'The result is <b>{_w!r}</b>, not True/False: <code>{_op}</code> returns one of the sides — ' + ('the first \"false\" one or the last.' if _op == 'and' else 'the first \"true\" one or the last.')\n    _ak = [_k.index((bool(_a), bool(_b)))]\nelse:\n    _o = ('<code>and</code> → True only when <b>both</b> are True.' if _op == 'and' else '<code>or</code> → True when <b>at least one</b> is True.') + (' The left side already decides the result — Python does not check the right one.' if _kr else '')\n    _ak = [_k.index((_a, _b))]\n_rys = {'galezie': [f'{x} {_op} {y}  →  {_f(x, y)}' for x, y in _k], 'aktywne': _ak, 'opis': _o}",
   "pulapki": [
    {
     "uwaga": "When the left side is False, <code>and</code> does not check the right one — the division by zero never runs. That is why <code>n != 0 and total / n &gt; 5</code> is safe."
    },
    {
     "uwaga": "When the left side is True, the right one MUST be evaluated → ZeroDivisionError. The order of conditions matters: the safeguard always goes on the left."
    },
    {
     "etykieta": "5 and \"yes\"",
     "uwaga": "<code>and</code> does not turn the result into True/False — it returns the last side, here \"yes\". In <code>if</code> this works fine, but in print you will see \"yes\", not True."
    }
   ]
  },
  "sens": "Reach for it when a decision depends on several things at once, e.g. the customer is an adult and has an account. In pandas and NumPy filters you write <code>&amp;</code> instead of <code>and</code>."
 },
 "metoda-operatory-porownania-i-logiczne-3": {
  "regula": "A or B is true when AT LEAST ONE condition is true — like \"I will pay by card or in cash\".",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "left"
    },
    {
     "etykieta": "right"
    }
   ],
   "dane": "_A, _B, _op = '''{A}''', '''{B}''', '{OP}'\n_a = eval(_A)\ntry:\n    _b = eval(_B); _bz = None\nexcept Exception as _e:\n    _b = None; _bz = type(_e).__name__\n_k = [(True, True), (True, False), (False, True), (False, False)]\n_f = (lambda x, y: x and y) if _op == 'and' else (lambda x, y: x or y)\n_kr = (_op == 'and' and not _a) or (_op == 'or' and bool(_a))\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + f'the left side ({_A}) does not decide the result, so Python evaluates the right one — and the error is there. Put the safe condition ON THE LEFT: <code>n != 0 and s / n &gt; 1</code>.'\n    _ak = []\nelif _bz:\n    _o = f'The left side <code>{_A}</code> already decides the result, so the right one (<code>{_B}</code>) <b>does not run at all</b> — there is no error.'\n    _ak = [i for i, (x, y) in enumerate(_k) if x == bool(_a)]\nelif not (isinstance(_a, bool) and isinstance(_b, bool)):\n    _w = _a if _kr else _b\n    _o = f'The result is <b>{_w!r}</b>, not True/False: <code>{_op}</code> returns one of the sides — ' + ('the first \"false\" one or the last.' if _op == 'and' else 'the first \"true\" one or the last.')\n    _ak = [_k.index((bool(_a), bool(_b)))]\nelse:\n    _o = ('<code>and</code> → True only when <b>both</b> are True.' if _op == 'and' else '<code>or</code> → True when <b>at least one</b> is True.') + (' The left side already decides the result — Python does not check the right one.' if _kr else '')\n    _ak = [_k.index((_a, _b))]\n_rys = {'galezie': [f'{x} {_op} {y}  →  {_f(x, y)}' for x, y in _k], 'aktywne': _ak, 'opis': _o}",
   "pulapki": [
    {
     "uwaga": "A common mistake: <code>colour == \"red\" or \"blue\"</code> does NOT mean \"red or blue\" — the right side is just a non-empty text, so always true. Write: <code>colour in (\"red\", \"blue\")</code>."
    },
    {
     "uwaga": "<code>or</code> returns the first \"true\" side. Writing <code>x or 10</code> (a fallback value) also turns a real zero into 10 — for numbers <code>10 if x is None else x</code> is better."
    },
    {
     "uwaga": "When the left side is True, <code>or</code> does not evaluate the right one any more — there is no error."
    }
   ]
  },
  "sens": "Use it when one of several reasons is enough, e.g. a discount for a student or a senior. In pandas and NumPy filters you write <code>|</code> instead of <code>or</code>."
 },
 "metoda-operatory-porownania-i-logiczne-4": {
  "_nazwy": {
   "tak": "yes"
  },
  "regula": "not reverses the answer: True → False, False → True (\"when NOT…\").",
  "sterowanie": {
   "dane": "_t = '''{X}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'Python will not run this expression.'\nelif x:\n    _o = f'<code>{_t}</code> is \"truthy\", so <code>not</code> gives <b>False</b>.' + (' Every non-empty text is true — also \"False\".' if isinstance(x, str) else ' A list with anything inside (even a zero) is true.' if isinstance(x, list) else '')\nelse:\n    _o = f'<code>{_t}</code> is \"empty\" / falsy, so <code>not</code> gives <b>True</b>. Falsy values are: False, 0, 0.0, <code>\"\"</code>, <code>[]</code>, <code>{{}}</code>, None.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "uwaga": "The text \"False\" is not empty, so it is true → <code>not</code> gives False. Compare \"yes/no\" strings directly."
    },
    {
     "uwaga": "Zero is \"falsy\" too: <code>if not qty:</code> catches both a missing value (None) and zero pieces. When you mean only a missing value — <code>if qty is None:</code>."
    },
    {
     "uwaga": "A list with one zero is NOT empty → true → not gives False. What counts is whether the list has elements, not what is in them."
    }
   ]
  },
  "sens": "It helps when it is easier to describe what you do not want: the user is not logged in, the file was not found. A typical line is <code>if not items:</code>, meaning \"if the list is empty\"."
 },
 "lex-py-k-nic": {
  "title": "\"Nothing\": pass and None",
  "intro": "<p>Python has two ways of saying \"nothing\": <code>pass</code> is a <strong>statement</strong> that does nothing (a placeholder in an empty block), and <code>None</code> is a <strong>value</strong> meaning \"no value\".</p>"
 },
 "metoda-kw-pass": {
  "regula": "pass does nothing — it is a \"placeholder\" where Python requires an indented block and you do not know yet what to write in it.",
  "inne_kody": [
   {
    "nazwa": "🛠 Your own function",
    "opis": "another example — adds: def, oczysc_dane"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "in the if block"
    }
   ],
   "dane": "_c = '''{CIALO}'''\nif _blad:\n    _o = '<span class=\"zle\">IndentationError</span> — after a colon Python requires an indented block; ' + ('a comment alone does not count' if _c.startswith('#') else 'an empty line is not enough') + '. Insert <code>pass</code>.'\nelif _c == 'pass':\n    _o = '<code>pass</code> does nothing — −2 is printed anyway, because the loop simply carries on.'\nelif _c == 'continue':\n    _o = '<code>continue</code> skips the rest of the iteration → −2 is not printed, the loop moves to the next number.'\nelse:\n    _o = '<code>break</code> ends the whole loop → after 1 nothing more is printed.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "empty block",
     "uwaga": "There is no such thing as an empty block → IndentationError. That is why <code>pass</code> exists."
    },
    {
     "etykieta": "a comment alone",
     "uwaga": "The comment <code># TODO</code> is not a statement — the block is still empty → error. Add <code>pass</code> under the comment."
    },
    {
     "etykieta": "pass is not continue",
     "uwaga": "<code>pass</code> does not skip the iteration — only <code>continue</code> makes −2 not printed."
    }
   ]
  },
  "sens": "Put it in when you write the outline of a program first and leave the details for later. You also meet it in empty classes for custom errors and in <code>except</code> when you skip an error on purpose."
 },
 "metoda-py-none": {
  "regula": "None means \"no value\" (an unfilled field, no result); you check it with x is None.",
  "sens": "In data this is an important difference: None means \"nobody entered anything\", and an empty text — \"something empty was entered\"; in the example <code>phone == ''</code> gives False. In pandas such gaps show up as NaN / None and you check them with <code>isna()</code>.",
  "sterowanie": {
   "dane": "_t = '''{X}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'None is not zero — you cannot calculate with it. Replace the missing value first: <code>x if x is not None else 0</code>.'\nelif x is None and _t.endswith('.sort()'):\n    _o = '<code>.sort()</code> sorts the list in place and <b>returns None</b> — the assigned result is \"nothing\". A sorted copy comes from <code>sorted(lista)</code>.'\nelif x is None:\n    _o = '<code>x is None</code> → True: this is a missing value. <code>not x</code> also gives True — but it would also catch 0 and an empty text.'\nelif not x:\n    _o = f'<code>{_t}</code> is NOT None (<code>is None</code> → False), but <code>not x</code> → True, because empty/zero is \"falsy\". When you look for missing values, write <code>is None</code>.'\nelse:\n    _o = f'<code>{_t}</code> is an ordinary value: <code>is None</code> → False, <code>not x</code> → False.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "0 is not None",
     "uwaga": "Zero is a real value (0 pieces), not a missing one: <code>is None</code> → False. But <code>if not x</code> will treat it as missing."
    },
    {
     "uwaga": "\"In place\" methods (sort, append, reverse) return None — after assigning you are left with nothing."
    },
    {
     "uwaga": "None is not zero → TypeError. In pandas missing values are NaN and they count differently."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "isna() in pandas"
   ]
  ]
 },
 "funkcje-wbudowane-podstawowe": {
  "title": "Input and output",
  "intro": "<p>Built-in functions work right away, without <code>import</code>. To start, two for talking to the program: <code>print</code> shows a result, <code>input</code> asks the user.</p>"
 },
 "metoda-funkcje-wbudowane-podstawowe-1": {
  "_nazwy": {
   "Wynik": "Result"
  },
  "regula": "print shows values on the screen — several arguments separated by commas are joined with a space.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "arguments"
    }
   ],
   "dane": "_t = '''{A}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>+</code> joins only text with text. Put the number after a comma or convert it: <code>str(42)</code>.'\nelif _t.startswith('print('):\n    _o = 'The inner print printed \"x\" and itself returned <b>None</b> — and the outer one showed that None. print only SHOWS; <code>return</code> gives back a value.'\nelif _t.startswith('f\"'):\n    _o = 'an f-string puts values into the braces — most readable and without <code>str()</code>.'\nelif '+ str(' in _t:\n    _o = '<code>str()</code> turns the number into text — then <code>+</code> joins. It will not add a space by itself: you have to add it.'\nelif '\" \"' in _t:\n    _o = 'Python joins two texts next to each other WITHOUT a comma into one — no space and no error. A lost comma is easy to miss.'\nelse:\n    _o = 'Comma → print inserts the space itself and accepts any type (a number, a list…).'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "\"Result:\" + 42",
     "uwaga": "Text + a number → TypeError. A comma or an f-string solves the problem."
    },
    {
     "etykieta": "lost comma",
     "uwaga": "<code>print(\"Wynik:\" \"42\")</code> prints \"Result:42\" — texts without a comma are silently joined."
    },
    {
     "etykieta": "print returns None",
     "uwaga": "print gives nothing back (None). <code>x = print(...)</code> or <code>return print(...)</code> is a mistake — return the result with return."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "return vs print"
   ]
  ],
  "sens": "It is the simplest way to look inside a program: show a result or check what a variable holds at some point. When hunting a bug, print the value just before the line that fails."
 },
 "metoda-funkcje-wbudowane-podstawowe-9": {
  "_nazwy": {
   "gotowe": "done"
  },
  "regula": "sep= says what to separate the print arguments with, and end= — what to end the line with.",
  "opis": "<p><code>sep</code> — the text between arguments (a space by default); <code>end</code> — the text at the end (by default <code>\"\\n\"</code>, a new line).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "what we print"
    }
   ],
   "dane": "_a, _s, _e = '''{ARGS}''', '''{SEP}''', '''{END}'''\nif _a.startswith('['):\n    _o = 'A list is <b>one</b> argument — sep has nothing to separate, so print shows the whole list with brackets. Unpack it with a star: <code>print(*lista, sep=\", \")</code>.'\nelse:\n    _o = f'<b>sep</b>={_s!r} goes BETWEEN the arguments' + (' (empty sep → everything joined).' if _s == '' else '.')\nif '\\n' not in _e:\n    _o += f' <b>end</b>={_e!r} instead of a new line → the next print (\"gotowe\") is added on the same line.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "sep on a list",
     "uwaga": "A list given without a star is one argument — sep will not appear. The star <code>*lista</code> spreads it into separate arguments."
    },
    {
     "uwaga": "Without a new line at the end the next print is added alongside: \"a...b...cdone\". For a progress bar this is intended, for printing results — a mistake."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "*unpacking"
   ],
   null
  ]
 },
 "metoda-funkcje-wbudowane-podstawowe-10": {
  "_nazwy": {
   "wpisane": "typed",
   "dwadzieścia": "twenty",
   "tak": "as",
   "oddałby": "from"
  },
  "regula": "input asks the user and gives back what they typed — ALWAYS as text (str).",
  "sens": "In the example the answer is hard-coded so the code does not wait for the keyboard. In data analysis you will rarely meet input — data come from files, not from the keyboard.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "typed"
    },
    {
     "etykieta": "operation"
    }
   ],
   "dane": "_w, _op = '''{W}''', '''{OP}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('text and a number cannot be added — input() gave back text. Convert it: <code>int(wpisane) + 1</code>.' if 'TypeError' in _blad else f'<code>{_op.split(\"(\")[0]}()</code> will not turn the text {_w!r} into a number. Check first (<code>isdigit()</code>) or catch the error with <code>try/except</code>.')\nelif _op.startswith('wpisane'):\n    _o = 'input() ALWAYS gives back text — <code>+</code> on texts joins: you get \"251\", not 26.'\nelse:\n    _o = f'After <code>{_op.split(\"(\")[0]}()</code> the text {_w!r} is a number and you can calculate.' + (' int() skips the spaces at the edges by itself.' if _w != _w.strip() else '')\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "uwaga": "Without converting to a number <code>+</code> joins the texts. Always: <code>int(input(...))</code> or <code>float(input(...))</code>."
    },
    {
     "etykieta": "typed + 1",
     "uwaga": "Text + a number → TypeError — input() does not give a number even when you type digits."
    },
    {
     "uwaga": "int() does not accept a dot → ValueError. Fractions: <code>float()</code>."
    }
   ]
  }
 },
 "lex-py-k-typ-rozmiar": {
  "title": "Type and size",
  "intro": "<p>Two quick questions about any value: <strong>what it is</strong> (<code>type</code>) and <strong>how many elements it has</strong> (<code>len</code>).</p>"
 },
 "metoda-funkcje-wbudowane-podstawowe-5": {
  "regula": "type(x) tells you what a value is: a whole number, a decimal number, text, a list…",
  "sterowanie": {
   "dane": "_t = '''{X}'''\n_v = eval(_t)\n_n = type(_v).__name__\n_h = {'list': 'square brackets = list', 'tuple': 'the comma makes a tuple: <code>(1,)</code>', 'set': 'curly braces with values only = set',\n      'dict': 'curly braces with <code>key: value</code> pairs = dictionary; bare <code>{}</code> is an EMPTY DICTIONARY, not a set (an empty set: <code>set()</code>)',\n      'int': 'a number without a dot' + (' — parentheses without a comma are just parentheses, (5) is the plain number 5' if _t.startswith('(') else ''),\n      'float': 'a number with a dot — even 3.0', 'str': 'quotes = text, even \"3\"', 'NoneType': 'None — no value', 'bool': 'True/False'}\n_rys = {'opis': f'<code>type({_t})</code> → <b>{_n}</b>: {_h.get(_n, \"\")}.'}",
   "pulapki": [
    {
     "etykieta": "{} is a dictionary",
     "uwaga": "Empty curly braces are an empty DICTIONARY. An empty set is made only with <code>set()</code>."
    },
    {
     "etykieta": "(5) is not a tuple",
     "uwaga": "Parentheses without a comma change nothing — (5) is a number. A one-element tuple: <code>(5,)</code>."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    ".dtypes in pandas"
   ],
   [
    null,
    ".dtype in NumPy"
   ]
  ],
  "sens": "Use it to check data when code behaves oddly: is <code>\"150\"</code> a number or text, did a function return a list or a single value. It is the first step when you see a <code>TypeError</code>."
 },
 "metoda-funkcje-wbudowane-podstawowe-2": {
  "regula": "len(x) tells you \"how many there are\": list elements, characters in a text, keys in a dictionary.",
  "sterowanie": {
   "dane": "_odm = lambda n, a1, a2, a5: a1 if n == 1 else (a2 if n % 10 in (2, 3, 4) and n % 100 not in (12, 13, 14) else a5)\n_t = '''{X}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'a number has no length. How many digits? <code>len(str(x))</code>.'\nelse:\n    _v = eval(_t); _n = len(_v)\n    if isinstance(_v, str):\n        _o = f'{_n} {_odm(_n, \"character\", \"characters\", \"characters\")} — spaces count too' + (' (here at the edges: <code>len(x.strip())</code> gives ' + str(len(_v.strip())) + ').' if _v != _v.strip() else '.') if _v else 'An empty text has length 0 — <code>if not text:</code> checks the same.'\n    elif isinstance(_v, dict):\n        _o = f'In a dictionary <code>len</code> counts the <b>keys</b> — here {_n}.'\n    elif any(isinstance(e, list) for e in _v):\n        _o = f'A list of lists: <code>len</code> counts only the <b>top level</b> → {_n} {_odm(_n, \"row\", \"rows\", \"rows\")}, not all the numbers (there are {sum(len(e) for e in _v)} of those).'\n    else:\n        _o = f'{_n} {_odm(_n, \"element\", \"elements\", \"elements\")} — positions go from 0 to {_n - 1}, so the last one is <code>x[{_n - 1}]</code> or <code>x[-1]</code>.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a list of lists",
     "uwaga": "len counts the rows, not all the numbers. All the elements: <code>sum(len(w) for w in x)</code>."
    },
    {
     "etykieta": "spaces are characters too",
     "uwaga": "\" Ala \" has 5 characters, not 3 — data from a file often has spaces at the edges."
    },
    {
     "etykieta": "len(5)",
     "uwaga": "A number is not a collection → TypeError."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   null
  ],
  "sens": "Use it to check that data loaded at all, to compute a mean (<code>sum(x) / len(x)</code>) or to check the length of a code or password. In pandas <code>len(df)</code> gives the number of rows."
 },
 "lex-py-k-liczby": {
  "title": "Numbers",
  "intro": "<p>Built-in number functions — no <code>import math</code> needed. More advanced ones (square root, logarithm) are in the group <strong>Modules and files → The math module</strong>.</p>"
 },
 "metoda-modul-math-i-funkcje-wbudowane-1": {
  "regula": "abs(x) returns the distance from zero — it removes the minus: abs(-3) = 3.",
  "sterowanie": {
   "dane": "_x = {X}\nif isinstance(_x, str):\n    _rys = {'bez_rysunku': True, 'min': -5, 'max': 5, 'punkty': [], 'opis': '<span class=\"zle\">TypeError</span> — abs() works only on numbers. Convert text first: <code>abs(float(\"-5\"))</code> → 5.0.'}\nelif isinstance(_x, list):\n    _rys = {'bez_rysunku': True, 'min': -5, 'max': 5, 'punkty': [], 'opis': '<span class=\"zle\">TypeError</span> — abs() takes one number, not a list. For a list: <code>[abs(v) for v in x]</code>, for an array: <code>np.abs(x)</code>.'}\nelse:\n    _rys = {'min': -5, 'max': 5, 'przedzial': [0, abs(_x)], 'punkty': [{'x': _x, 'et': 'x', 'kolor': '#a8442f'}, {'x': abs(_x), 'et': 'abs', 'kolor': '#4f7a5c'}], 'opis': f'<code>abs({_x})</code> → <b>{abs(_x)}</b>: the distance from zero — the sign disappears, the value stays.'}",
   "pulapki": [
    {
     "uwaga": "Text is not a number → TypeError (common with data from a file)."
    },
    {
     "uwaga": "abs() does not work on a list → TypeError; <code>np.abs</code> works on a whole array."
    }
   ]
  },
  "sens": "Use it when the size of a difference matters, not its direction: how far a forecast missed the result, how far a point lies from the mean. This is how the mean absolute error (MAE) is built."
 },
 "metoda-modul-math-i-funkcje-wbudowane-3": {
  "regula": "round(x, n) rounds a number to n decimal places (4.5714… → 4.57); an exact \".5\" goes to the EVEN number.",
  "sens": "You round at the end, to show the result (a report, a chart). During calculations you work on full numbers, so that rounding errors do not add up.",
  "opis": "<p><code>ndigits</code> (the second argument) — how many digits after the dot; omitted → an <code>int</code> result; given (even 0) → <code>float</code>; negative → to tens/hundreds.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "number"
    },
    {
     "opcje": [
      [
       "none"
      ]
     ]
    }
   ],
   "dane": "from decimal import Decimal as _D\n_x, _ns = {X}, '{N}'.replace(',', '').strip()\n_w = round(_x) if _ns == '' else round(_x, int(_ns))\nif _ns == '':\n    _o = f'no ndigits → an <b>int</b> result: <code>{_w!r}</code>.'\nelse:\n    _n = int(_ns)\n    _o = (f'ndigits = {_n} → {_n} ' + ('digit' if _n == 1 else 'digits') + ' after the dot stay' if _n > 0 else 'ndigits = 0 → to a whole number, but the result is still a <b>float</b>' if _n == 0 else f'ndigits = {_n} → to ' + ('tens' if _n == -1 else 'hundreds' if _n == -2 else 'thousands')) + f': <code>{_w!r}</code>.'\n_k = 0 if _ns == '' else int(_ns)\nif abs(_D(str(_x)) * _D(10) ** _k * 2) % 2 == 1:\n    if _D(_x) == _D(str(_x)):\n        _o += f'<br><span class=\"zle\">A \"5\" tie</span> → to the <b>even</b> number (banker\\'s rounding): the result is {_w!r}.'\n    else:\n        _o += f'<br><span class=\"zle\">Note:</span> in memory {_x} is really {_D(_x):.20f}… — that is why the result is {_w!r}.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "uwaga": "A \".5\" tie goes to the even number: round(2.5) = 2, round(3.5) = 4. \"School-style\" (always up): <code>math.floor(x + 0.5)</code>."
    },
    {
     "uwaga": "A float does not store 2.675 exactly (it is 2.67499999…), so you get 2.67. Count money in cents (int)."
    },
    {
     "uwaga": "Giving ndigits — even 0 — gives a float. Need an int? Just <code>round(x)</code>."
    }
   ]
  },
  "dalej": [
   [
    null,
    "int() — truncates"
   ],
   null,
   null,
   null
  ]
 },
 "metoda-modul-math-i-funkcje-wbudowane-2": {
  "_nazwy": {
   "pomiary": "readings"
  },
  "regula": "min() and max() return the smallest and largest value; with key= they compare by a chosen feature.",
  "opis": "<p><code>key=</code> — what to compare by (e.g. <code>abs</code>, <code>len</code>); the original element is returned. <code>default=</code> — the result for an empty list instead of an error.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "list"
    },
    {
     "etykieta": "function"
    },
    {
     "etykieta": "extra",
     "opcje": [
      [
       "(none)"
      ]
     ]
    }
   ],
   "dane": "_k = '{K}'\nif _blad:\n    _rys = {'bez_rysunku': True, 'slupki': [], 'opis': '<span class=\"zle\">ValueError</span> — an empty list has no smallest or largest element. Add <code>default=0</code> or check first <code>if pomiary:</code>.'}\nelse:\n    _w = {F}(pomiary{K})\n    _sl = [[repr(v) if isinstance(v, str) else str(v), float(v), '#4f7a5c' if v == _w else '#d9cfbb'] for v in pomiary]\n    if not pomiary:\n        _o = f'An empty list, but with <code>default</code> → <b>{_w!r}</b> instead of an error.'\n    elif all(isinstance(v, str) for v in pomiary):\n        _o = f'Texts are compared <b>character by character</b> like in a dictionary (\"9\" > \"1\"), so the result is <b>{_w!r}</b>. Convert to numbers first: <code>{F}(pomiary, key=int)</code> or <code>[int(x) for x in pomiary]</code>.'\n    elif 'key' in _k:\n        _o = f'<code>key=abs</code> compares the <b>distance from zero</b>, but returns the <b>original</b> element: {_w} (not {abs(_w)}).'\n    else:\n        _o = f'<code>{F}</code> → <b>{_w}</b> (green bar).'\n    _rys = {'slupki': _sl, 'opis': _o, 'bez_rysunku': not pomiary}",
   "pulapki": [
    {
     "etykieta": "empty list",
     "uwaga": "min/max of an empty list → ValueError. The fix: <code>default=</code>."
    },
    {
     "etykieta": "empty + default=0",
     "uwaga": "<code>default=0</code> — instead of an error you get 0."
    },
    {
     "etykieta": "numbers as text",
     "uwaga": "max([\"10\", \"9\", \"100\"]) → '9': texts are compared alphabetically, not as numbers."
    },
    {
     "uwaga": "With <code>key</code> the original element is returned: min(..., key=abs) → -2.3, not 2.3."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "max(dict, key=dict.get)"
   ],
   null,
   null
  ]
 },
 "metoda-tworzenie-i-laczenie-slownikow-5": {
  "_nazwy": {
   "wyniki": "scores",
   "najlepszy": "best"
  },
  "nazwa": "max(dict, key=dict.get)",
  "regula": "max(dict, key=dict.get) returns the KEY with the largest value — e.g. the name of the best model.",
  "sens": "Typical use: picking the best model, product or month from a dictionary of results. You get the winner's NAME right away, and you read its score with <code>scores[name]</code>.",
  "opis": "<p><code>key</code> — what to compare by (here: the value under the key); <code>default</code> — what to return when the dictionary is empty.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "function"
    },
    {
     "etykieta": "arguments"
    }
   ],
   "dane": "_a, _f = '''{ARG}''', '{F}'\n_k = None if _blad else najlepszy\n_sl = [[k[:8], v, '#4f7a5c' if k == _k else '#d9cfbb'] for k, v in wyniki.items()]\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + f'an empty dictionary has no {\"largest\" if _f == \"max\" else \"smallest\"} value. Add <code>default=None</code>.'\nelif _a.startswith('{}'):\n    _o = 'An empty dictionary, but <code>default=None</code> → you get None instead of an error.'\nelif _a == 'wyniki':\n    _o = f'Without key {_f} compares only the KEYS — alphabetically → {_k!r} wins, because ' + ('\"R\" is furthest in the alphabet' if _f == 'max' else '\"D\" is closest to the start of the alphabet') + '. This has nothing to do with the model score!'\nelif 'values' in _a:\n    _o = f'<code>{_f}(wyniki.values())</code> gives only the NUMBER ({_k}) — you do not know which model had it.'\nelse:\n    _o = f'<code>key=wyniki.get</code> compares the values and returns the winner\\'s KEY: <b>{_k}</b> ({wyniki[_k]}).'\n_rys = {'slupki': _sl, 'opis': _o}\nif _blad or _a.startswith('{}'): _rys['bez_rysunku'] = True",
   "pulapki": [
    {
     "etykieta": "without key",
     "uwaga": "Without key max picks the key furthest in the ALPHABET — \"RandomForest\", although LogReg is the best. An error with no message at all."
    },
    {
     "etykieta": "max(scores.values())",
     "uwaga": "You get only the number 0.9667 — the model name is lost. <code>max(wyniki, key=wyniki.get)</code> gives the name."
    },
    {
     "etykieta": "empty dictionary",
     "uwaga": "<code>max({})</code> → ValueError. When the dictionary can be empty, add <code>default=None</code>."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "idxmax() in pandas"
   ]
  ]
 },
 "metoda-funkcje-wbudowane-podstawowe-3": {
  "regula": "sum(collection) adds up all the numbers — a bill total in one command; with a condition it also counts \"how many there are\".",
  "opis": "<p><code>start</code> — what to start counting from (0 by default).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "list"
    }
   ],
   "dane": "_t = '''{L}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('sum adds numbers, not lists. Sum row by row: <code>sum(sum(w) for w in lista)</code>.' if '[[' in _t else 'sum adds only numbers. Convert texts from a file: <code>sum(int(x) for x in lista)</code>.')\nelse:\n    _v = eval(_t)\n    if not _v:\n        _o = 'An empty list → sum returns just the start ({S}). Careful with a mean: <code>sum([]) / len([])</code> → ZeroDivisionError.'\n    elif all(isinstance(x, bool) for x in _v):\n        _o = f'True counts as 1 → the sum = <b>the number of true values</b> ({wynik - {S}}).'\n    elif isinstance(wynik, float) and len(repr(wynik)) > 8:\n        _o = f'Decimals are stored approximately — the sum has a \"tail\": {wynik!r}. For printing: <code>round(sum(x), 2)</code>.'\n    else:\n        _o = ' + '.join(str(x) for x in _v) + f' + start {S} = <b>{wynik}</b>.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "numbers as text",
     "uwaga": "Data from a file/CSV is often text → TypeError. Convert first: <code>sum(float(x) for x in lista)</code>."
    },
    {
     "etykieta": "a list of lists",
     "uwaga": "sum starts from 0, and it cannot add a list to a number → TypeError. Row sums: <code>[sum(w) for w in tabela]</code>, everything: <code>sum(sum(w) for w in tabela)</code>."
    },
    {
     "etykieta": "empty list",
     "uwaga": "sum([]) is 0 — no error. The error appears only with a mean (dividing by len = 0)."
    }
   ]
  },
  "_nazwy": {
   "wynik": "result"
  }
 },
 "lex-py-k-ciagi": {
  "title": "Sequences for loops",
  "intro": "<p>Functions that feed a <code>for</code> loop with successive values: numbers (<code>range</code>), \"number + element\" pairs (<code>enumerate</code>), pairs from two lists (<code>zip</code>) or elements from the end (<code>reversed</code>).</p>"
 },
 "metoda-funkcje-wbudowane-podstawowe-4": {
  "regula": "range(start, stop, step) gives successive whole numbers from start to stop (WITHOUT stop), every step — a \"counter\" for a for loop.",
  "sens": "Excluding stop is handy: <code>range(len(list))</code> gives exactly all the positions of a list, from 0 to the last one.",
  "opis": "<p><code>start</code> — the first number (0 by default); <code>stop</code> — the boundary that is NOT in the result; <code>step</code> — how big a step (1 by default, a negative one counts down).</p>",
  "sterowanie": {
   "dane": "_odm = lambda n, a1, a2, a5: a1 if n == 1 else (a2 if n % 10 in (2, 3, 4) and n % 100 not in (12, 13, 14) else a5)\nif _blad:\n    _rys = {'bez_rysunku': True, 'rzedy': [], 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('the step cannot be zero — range would count forever.' if {STEP} == 0 else 'range takes only whole numbers. Decimals: <code>np.arange(0, 1, 0.25)</code> or <code>np.linspace</code>.')}\nelse:\n    _w = list(range({START}, {STOP}, {STEP}))\n    _o = f'From <b>{START}</b> (inclusive) to <b>{STOP}</b> (<b>without</b> it), every <b>{STEP}</b> → {len(_w)} {_odm(len(_w), \"number\", \"numbers\", \"numbers\")}.'\n    if not _w:\n        _o += ' Empty: ' + ('a positive step, but start ≥ stop.' if {STEP} > 0 else 'a negative step, but start ≤ stop.')\n    elif {STEP} < 0:\n        _o += ' A negative step counts down — start must be greater than stop.'\n    _rys = {'rzedy': [{'etykieta': 'result', 'komorki': _w}], 'opis': _o}\n    if not _w: _rys['bez_rysunku'] = True",
   "pulapki": [
    {
     "etykieta": "stop without stop",
     "uwaga": "range(1, 5) is 1, 2, 3, 4 — without 5. Want up to 5 inclusive? Write <code>range(1, 6)</code>."
    },
    {
     "etykieta": "counting down",
     "uwaga": "range(10, 0) is EMPTY — it counts up. To go down you need a negative step: <code>range(10, 0, -1)</code>."
    },
    {
     "etykieta": "step 0.5",
     "uwaga": "range does not know decimals → TypeError. Every 0.5: <code>np.arange(0, 3, 0.5)</code>."
    },
    {
     "etykieta": "step 0",
     "uwaga": "step = 0 → ValueError."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "[start:stop:step]"
   ],
   null
  ]
 },
 "metoda-petla-for-i-iteracja-po-kolekcjach-2": {
  "_nazwy": {
   "indeks": "index",
   "temperatury": "temperature",
   "para": "pair"
  },
  "regula": "enumerate(collection) gives (number, element) pairs in a loop — you count without a manual counter.",
  "opis": "<p><code>start</code> — what number to count from (0 by default).</p><p>A 2D NumPy array: <code>for (i, j), v in np.ndenumerate(A):</code> — gives a pair of indices (row, column) and the value, e.g. for writing numbers into <code>imshow</code> cells.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "loop variables"
    }
   ],
   "dane": "_z, _s = '''{ZM}''', {S}\nif _z == 'para':\n    _o = 'Without unpacking every turn gets a TUPLE (number, value). Unpack right away: <code>for i, temperatury in enumerate(...)</code>.'\nelif _s == 0:\n    _o = 'By default the numbers start at 0 — like list indices. In a report for people you usually want <code>start=1</code>.'\nelse:\n    _o = f'Numbers from {_s}. start changes ONLY the number given — the list still has indices 0–2 (<code>temp_max[{_s}]</code> is not the first element).'\n_rys = {'rzedy': [{'etykieta': 'number', 'komorki': [_s + i for i in range(3)]}, {'etykieta': 'temp_max', 'komorki': temp_max, 'indeksy': True}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without unpacking",
     "uwaga": "One loop variable gets the whole pair (a tuple). Two variables separated by a comma unpack it."
    },
    {
     "etykieta": "start is 0 by default",
     "uwaga": "Without <code>start=1</code> the first day has number 0."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "x, y = tuple"
   ],
   [
    null,
    "iterrows() in pandas"
   ]
  ]
 },
 "metoda-petla-for-i-iteracja-po-kolekcjach-3": {
  "_nazwy": {
   "nazwy": "names",
   "ceny": "prices",
   "nazwa": "name",
   "cena": "price",
   "myszka": "mouse",
   "klawiatura": "keyboard"
  },
  "regula": "zip(a, b) joins several lists \"like a zipper\": first with first, second with second — into pairs (tuples).",
  "sens": "Why: you loop over two related lists at once (names and prices, dates and values) — in every turn you have a pair that belongs together.",
  "opis": "<p><code>strict=True</code> — an error instead of a silent cut when the lists have different lengths.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "names"
    }
   ],
   "dane": "_k = min(len(nazwy), len(ceny))\n_rz = [{'etykieta': 'nazwy', 'komorki': nazwy, 'podswietl': list(range(_k)), 'zle': list(range(_k, len(nazwy)))},\n       {'etykieta': 'ceny', 'komorki': ceny, 'podswietl': list(range(_k)), 'zle': list(range(_k, len(ceny)))}]\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>strict=True</code> raises an error when the lists have different lengths — you will not lose data silently.'\nelif len(nazwy) != len(ceny):\n    _o = f'zip pairs up only to the end of the SHORTER list → {_k} ' + ('pair' if _k == 1 else 'pairs') + '. The extra (red) is lost <b>without a warning</b>.'\nelse:\n    _o = f'Equal lengths → {_k} pairs: first with first, second with second.'\n_rys = {'rzedy': _rz, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "3 names, 2 prices",
     "uwaga": "The monitor disappears without any message — zip stops at the shorter list. When joining columns from different files, check the lengths."
    },
    {
     "uwaga": "With <code>strict=True</code> different lengths give ValueError — an error right away instead of a silent data loss."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "unpacking"
   ],
   null
  ]
 },
 "metoda-py-reversed": {
  "_nazwy": {
   "kolejka": "queue",
   "wynik": "result"
  },
  "regula": "reversed(x) gives the elements from the end, without touching the original.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "method"
    }
   ],
   "dane": "_w = '''{W}'''\nif ':=' in _w:\n    _o = 'reversed() can be gone through only <b>once</b>: the first list() took everything, the second one is empty.'\nelif _w.endswith('.reverse()'):\n    _o = '<code>.reverse()</code> reverses the list <b>in place</b> and returns <b>None</b> — the result is None, and the queue is already reversed.'\nelif _w.startswith('reversed'):\n    _o = '<code>reversed()</code> alone is a lazy \"player\" — print shows the object, not the elements. Use <code>list(reversed(...))</code>.'\nelif '[::-1]' in _w:\n    _o = '<code>[::-1]</code> → a new list (a slice with step −1), the original is unchanged.'\nelse:\n    _o = '<code>list(reversed(...))</code> → a new list from the end, the original is unchanged.'\n_lst = isinstance(wynik, list)\n_rys = {'rzedy': [{'etykieta': 'wynik', 'komorki': [str(x) for x in wynik] if _lst else [str(wynik)[:14]], 'zle': [] if _lst else [0]}, {'etykieta': 'kolejka', 'komorki': kolejka}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without list()",
     "uwaga": "reversed() does not give a list, only an object to go through (e.g. in a for loop). For printing: <code>list(...)</code>."
    },
    {
     "etykieta": "empty the second time",
     "uwaga": "The object from reversed() \"wears out\" — a second pass gives nothing. Need it several times? Store <code>list(reversed(x))</code>."
    },
    {
     "uwaga": "The list method <code>.reverse()</code> is something else: it changes the original and returns None."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "np.diff (changes over time)"
   ]
  ],
  "sens": "It is useful when you want to go through data from newest to oldest or from the last page to the first. In a <code>for</code> loop it makes no copy of the list, so it takes no extra memory."
 },
 "agregaty-logiczne-any-all": {
  "title": "A whole collection at once: any() and all()",
  "intro": "<p><code>any</code> and <code>all</code> turn a whole collection into one yes/no answer. Watch the edge cases: <code>all([])</code> is <code>True</code> (there is no false element), and <code>any([])</code> is <code>False</code>.</p>"
 },
 "metoda-agregaty-logiczne-any-all-1": {
  "_nazwy": {
   "flagi": "flags"
  },
  "nazwa": "any(collection)",
  "regula": "any(collection) answers the question \"is there AT LEAST ONE true?\" — one True is enough.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "function"
    },
    {
     "etykieta": "list"
    }
   ],
   "dane": "_f, _l = '{F}', flagi\n_w = any(_l) if _f == 'any' else all(_l)\nif not _l:\n    _o = 'any([]) → False: there is not a single true one.' if _f == 'any' else 'all([]) → <b>True</b>: nobody breaks the rule, so \"all\" meet it. Check separately whether the list is empty.'\n    _rys = {'bez_rysunku': True, 'rzedy': [], 'opis': _o}\nelse:\n    _b = [bool(x) for x in _l]\n    _o = (f'<code>any</code> → True, because {_b.count(True)} of {len(_l)} are true.' if _w else '<code>any</code> → False: none is true.') if _f == 'any' else ('<code>all</code> → True: all are true.' if _w else f'<code>all</code> → False: {_b.count(False)} of {len(_l)} are false.')\n    if isinstance(_l, str):\n        _o += ' On a text any/all go through the LETTERS, and every letter is \"true\".'\n    elif not all(isinstance(x, bool) for x in _l):\n        _o += ' \"Truthiness\" counts: 0, \"\" and None are false, and [0] (a non-empty list) is true.'\n    _rys = {'rzedy': [{'etykieta': 'flagi', 'komorki': [repr(x) for x in _l], 'podswietl': [i for i, x in enumerate(_b) if x], 'zle': [i for i, x in enumerate(_b) if not x]}], 'opis': _o}",
   "pulapki": [
    {
     "uwaga": "An empty list has not a single true element → False."
    },
    {
     "uwaga": "All three are \"false\" → any gives False, although the list is not empty."
    },
    {
     "uwaga": "any on a text goes through the LETTERS — every letter is true → True. Make a list of conditions first."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "x in collection"
   ],
   [
    null,
    "df.any() in pandas"
   ]
  ],
  "sens": "Use it for a quick data check: is there at least one gap, one negative price, one late customer. Usually with a condition inside: <code>any(p &lt; 0 for p in prices)</code>."
 },
 "metoda-agregaty-logiczne-any-all-2": {
  "_nazwy": {
   "flagi": "flags"
  },
  "nazwa": "all(collection)",
  "regula": "all(collection) answers the question \"are ALL of them true?\" — one False is enough to give False.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "function"
    },
    {
     "etykieta": "list"
    }
   ],
   "dane": "_f, _l = '{F}', flagi\n_w = any(_l) if _f == 'any' else all(_l)\nif not _l:\n    _o = 'any([]) → False: there is not a single true one.' if _f == 'any' else 'all([]) → <b>True</b>: nobody breaks the rule, so \"all\" meet it. Check separately whether the list is empty.'\n    _rys = {'bez_rysunku': True, 'rzedy': [], 'opis': _o}\nelse:\n    _b = [bool(x) for x in _l]\n    _o = (f'<code>any</code> → True, because {_b.count(True)} of {len(_l)} are true.' if _w else '<code>any</code> → False: none is true.') if _f == 'any' else ('<code>all</code> → True: all are true.' if _w else f'<code>all</code> → False: {_b.count(False)} of {len(_l)} are false.')\n    if isinstance(_l, str):\n        _o += ' On a text any/all go through the LETTERS, and every letter is \"true\".'\n    elif not all(isinstance(x, bool) for x in _l):\n        _o += ' \"Truthiness\" counts: 0, \"\" and None are false, and [0] (a non-empty list) is true.'\n    _rys = {'rzedy': [{'etykieta': 'flagi', 'komorki': [repr(x) for x in _l], 'podswietl': [i for i, x in enumerate(_b) if x], 'zle': [i for i, x in enumerate(_b) if not x]}], 'opis': _o}",
   "pulapki": [
    {
     "uwaga": "An empty list \"meets everything\": all([]) = True. Before concluding \"all OK\", check whether there is any data at all."
    },
    {
     "uwaga": "[0] is a non-empty list → true, so all gives True, although there is a zero inside."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "sum(condition)"
   ],
   [
    null,
    "df.all() in pandas"
   ]
  ],
  "sens": "Use it when something is allowed only after every condition is met, e.g. all form fields are filled in. Usually with a condition inside: <code>all(p &gt; 0 for p in prices)</code>."
 },
 "przetwarzanie-serii-danych-map-oraz-filter": {
  "title": "Processing collections: sorted, map, filter",
  "intro": "<p>Three functions that take a collection and give back a new one: <strong>sorted</strong> (<code>sorted</code>), <strong>transformed</strong> (<code>map</code>) or <strong>filtered</strong> (<code>filter</code>). The original does not change. <code>map</code> and <code>filter</code> return an iterator — you will see the result after wrapping it in <code>list()</code>.</p>"
 },
 "metoda-funkcje-wbudowane-podstawowe-6": {
  "_nazwy": {
   "ceny": "prices",
   "banan": "banana",
   "Cytryna": "Lemon",
   "arbuz": "apple"
  },
  "regula": "sorted(collection) returns a NEW, sorted list (ascending, or descending with reverse=True) — the original stays unchanged.",
  "opis": "<p><code>key</code> — what to compare by (e.g. <code>str.lower</code>, <code>len</code>, a lambda); <code>reverse=True</code> — descending.</p>",
  "inne_kody": [
   {
    "nazwa": "✂ Slice",
    "opis": "another example — adds: slice [a:b]"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "list"
    }
   ],
   "dane": "_k, _r = '''{K}''', {R}\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('<code>key=str.lower</code> works only on texts.' if 'lower' in _k else '<code>key=float</code> converts to a number — a word cannot be converted.')\n    _rys = {'bez_rysunku': True, 'rzedy': [], 'opis': _o}\nelse:\n    _s = eval('sorted(ceny' + _k + ', reverse=_r)')\n    _tekst = all(isinstance(x, str) for x in ceny)\n    if _tekst and not _k and any(x[:1].isupper() for x in ceny):\n        _o = 'Capital letters go BEFORE lowercase (\"L\" &lt; \"a\") — this is character-code order, not dictionary order. <code>key=str.lower</code> sorts regardless of letter case.'\n    elif _tekst and not _k and all(x.isdigit() for x in ceny):\n        _o = 'Numbers written as text sort character by character: \"100\" &lt; \"9\". <code>key=float</code> compares them as numbers (the elements stay text).'\n    else:\n        _o = '<code>sorted</code> returns a NEW list' + (' in descending order' if _r else ' in ascending order') + (f' by <code>{_k[6:]}</code>' if _k else '') + ' — the original <code>ceny</code> is unchanged.'\n    _rys = {'rzedy': [{'etykieta': 'sorted(...)', 'komorki': _s, 'podswietl': list(range(len(_s)))}, {'etykieta': 'ceny', 'komorki': ceny}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "capital letters",
     "uwaga": "\"Lemon\" lands before \"apple\", because capital letters have smaller codes. Sort with <code>key=str.lower</code>."
    },
    {
     "etykieta": "numbers as text",
     "uwaga": "\"10\", \"100\", \"9\" — text is compared character by character. <code>key=float</code> or converting to numbers helps."
    },
    {
     "etykieta": "sorted does not change the list",
     "uwaga": "<code>sorted(ceny)</code> alone without assignment changes nothing — the result must be stored: <code>ceny = sorted(ceny)</code>."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "sort_values() in pandas"
   ]
  ]
 },
 "metoda-przetwarzanie-serii-danych-map-oraz-filter-1": {
  "_nazwy": {
   "ceny_netto": "net_prices",
   "brutto": "gross"
  },
  "regula": "map(function, collection) applies the same function to EVERY element — e.g. turns all net prices into gross prices.",
  "inne_kody": [
   {
    "opis": "another example — adds: split"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "function"
    },
    {
     "etykieta": "wrapper",
     "opcje": [
      null,
      [
       "— (no list)"
      ]
     ]
    }
   ],
   "dane": "_fn, _op = '''{FN}''', '{OP}'\nif not _op:\n    _o = 'Without <code>list()</code> you get a lazy &lt;map …&gt; object — the values are computed only when you go through it (and only ONCE).'\nelif _fn == 'int':\n    _o = '<code>int</code> cuts off the part after the dot: 250.5 → 250, 49.99 → 49 — it does not round! Rounding: <code>map(round, …)</code>.'\nelif _fn == 'str':\n    _o = '<code>map(str, …)</code> turns every number into text — e.g. before <code>\";\".join(...)</code>.'\nelse:\n    _o = 'The same function for EVERY element. The same, more readable: <code>[round(c * 1.23, 2) for c in ceny_netto]</code>.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without list()",
     "uwaga": "print shows <code>&lt;map object …&gt;</code> instead of numbers — map is lazy. Wrap it in <code>list()</code>."
    },
    {
     "etykieta": "map(int, …) truncates",
     "uwaga": "int(49.99) = 49 — the part after the dot disappears without rounding."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "[expr for x in coll]"
   ],
   null,
   [
    null,
    "Series.map in pandas"
   ]
  ],
  "sens": "Handiest when the function already exists, e.g. turning a whole list of strings into numbers: <code>list(map(int, texts))</code>. With your own formula a list comprehension is often easier to read."
 },
 "metoda-przetwarzanie-serii-danych-map-oraz-filter-2": {
  "_nazwy": {
   "pomiary": "readings",
   "poprawne": "valid"
  },
  "nazwa": "filter()",
  "regula": "filter(condition, collection) keeps only the elements for which the condition gives True — e.g. it drops the faulty −999 readings.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "threshold (t > threshold)"
    },
    {
     "etykieta": "wrapper",
     "opcje": [
      null,
      [
       "— (no list)"
      ]
     ]
    }
   ],
   "dane": "_l = [t for t in pomiary if t > {PROG}]\n_rz = [{'etykieta': 'pomiary', 'komorki': pomiary, 'podswietl': [i for i, t in enumerate(pomiary) if t > {PROG}], 'zle': [i for i, t in enumerate(pomiary) if not t > {PROG}]}]\nif not '{OP}':\n    _o = 'Without <code>list()</code> filter is lazy — print shows the object, not the numbers.'\nelif not _l:\n    _o = 'The condition is too strict — nothing passed, the list is empty. Its mean → ZeroDivisionError.'\nelif len(_l) == len(pomiary):\n    _o = 'The condition lets everything through — also the faulty −999. filter KEEPS the elements with True, it does not \"clean\" anything by itself.'\nelse:\n    _o = f'The elements for which the condition gives True stay ({len(_l)} of {len(pomiary)}); the red ones drop out.'\n_rys = {'rzedy': _rz, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without list()",
     "uwaga": "filter, like map, is lazy — you need <code>list(...)</code>."
    },
    {
     "etykieta": "condition too strict",
     "uwaga": "With a threshold of 25 nothing passes → an empty list. A mean computed from it raises ZeroDivisionError — check <code>if poprawne:</code>."
    },
    {
     "etykieta": "threshold too low",
     "uwaga": "t &gt; −1000 also lets through the faulty −999 — filter keeps what meets the condition, nothing more."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "[x for x in coll if …]"
   ],
   [
    null,
    "array[condition]"
   ],
   [
    null,
    "df[mask]"
   ]
  ],
  "sens": "Use it to sift out bad data before calculating: empty fields, wrong measurements, zero prices. A list comprehension with <code>if</code> does the same, and in pandas a filter with a condition."
 },
 "rzutowanie-typow-casting": {
  "title": "Type casting",
  "intro": "<p>An explicit change of type. The most important pitfall: <code>int()</code> <strong>truncates</strong> the fractional part, it does not round. And <code>bool()</code> gives <code>False</code> for \"empty\" values (0, \"\", []) and <code>True</code> for non-empty ones.</p>"
 },
 "metoda-rzutowanie-typow-casting-1": {
  "regula": "int(x) converts to a whole number: the text \"42\" → 42, and from a float it CUTS OFF the part after the dot (3.9 → 3, without rounding).",
  "opis": "<p><code>base</code> (the second argument) — the number system of the string: <code>int(\"ff\", 16)</code> → 255.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "value"
    }
   ],
   "dane": "_v = {X}\nif _blad and isinstance(_v, str):\n    _o = '<span class=\"zle\">ValueError</span> — from text int() accepts only a whole number. ' + ('An empty text (e.g. an empty field in a CSV) is not a number — check <code>if x.strip():</code>.' if not _v.strip() else 'Text with a dot: first <code>float(...)</code>, then <code>int(...)</code>.')\nelif _blad:\n    _o = '<span class=\"zle\">TypeError</span> — None is \"no value\", not a number. Check <code>if x is None:</code> before converting.'\nelif isinstance(_v, bool):\n    _o = f'<code>int({_v})</code> → <b>{int(_v)}</b>: True is 1, False is 0.'\nelif isinstance(_v, float):\n    _o = f'<code>int({_v})</code> → <b>{int(_v)}</b>: the part after the dot is <b>cut off towards zero</b>, without rounding (<code>round({_v})</code> would give {round(_v)}).'\nelse:\n    _o = f'the text <code>{_v!r}</code> → the number <b>{int(_v)}</b>' + (' (spaces at the edges are OK).' if _v != _v.strip() else '.')\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "uwaga": "Text with a dot → ValueError. First float, then int: <code>int(float(\"3.9\"))</code> → 3."
    },
    {
     "uwaga": "int truncates towards zero: −3.9 → −3 (down would be −4: <code>math.floor</code>)."
    },
    {
     "uwaga": "An empty text — a typical empty field in data → ValueError."
    },
    {
     "uwaga": "None is no value → TypeError."
    }
   ]
  }
 },
 "metoda-rzutowanie-typow-casting-2": {
  "regula": "float(x) converts to a number with a dot: the text \"4.99\" → 4.99, the number 7 → 7.0.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "value"
    }
   ],
   "dane": "_v = {X}\nif _blad:\n    _o = '<span class=\"zle\">ValueError</span> — ' + ('an empty text is not a number (an empty field in the data).' if not _v.strip() else 'a decimal comma does not work — Python knows only the dot: <code>x.replace(\",\", \".\")</code>.' if ',' in _v else 'this is not how a number is written.')\nelif isinstance(_v, str) and _v.strip().lower() in ('inf', 'nan'):\n    _o = f'<code>{_v!r}</code> → <b>{float(_v)}</b>: a special value ' + ('\"infinity\".' if 'inf' in _v.lower() else '\"not a number\" (missing data); note: nan is not equal even to itself.')\nelif isinstance(_v, str):\n    _o = f'the text <code>{_v!r}</code> → <b>{float(_v)}</b>' + (' (spaces at the edges are OK).' if _v != _v.strip() else ' (scientific notation: 1e3 = 1000).' if 'e' in _v else '.')\nelse:\n    _o = f'the whole number {_v} → <b>{float(_v)}</b> (\".0\" is added).'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "uwaga": "A decimal comma → ValueError. First <code>.replace(\",\", \".\")</code>."
    },
    {
     "uwaga": "An empty text → ValueError."
    },
    {
     "uwaga": "float(\"nan\") raises no error — it gives nan (missing data), which later \"spoils\" sums and means."
    }
   ]
  },
  "sens": "You need it when numbers arrived as text: from a file, a form or a web page. As long as a price is a string, you cannot compute a sum or a mean from it."
 },
 "metoda-rzutowanie-typow-casting-3": {
  "_nazwy": {
   "punktów": "points"
  },
  "regula": "str(x) turns any value into text — needed when you attach a number to a string with +.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "value"
    },
    {
     "etykieta": "conversion",
     "opcje": [
      null,
      [
       "(no str)"
      ]
     ]
    }
   ],
   "dane": "_v = {X}\nif _blad:\n    _o = '<span class=\"zle\">TypeError</span> — <code>+</code> joins only text with text. Convert the value: <code>str(x)</code> or use an f-string: <code>f\"{x} punktów\"</code>.'\nelif _v is None:\n    _o = 'No value (None) turns into the string <b>\"None\"</b> — no error, but it looks bad in a report. Check <code>if x is None</code> earlier.'\nelif isinstance(_v, float) and len(repr(_v)) > 8:\n    _o = f'str() shows <b>all</b> the digits of a float: {str(_v)!r}. For nice text: <code>f\"{{x:.2f}}\"</code> → {_v:.2f}.'\nelse:\n    _o = f'<code>str({_v!r})</code> → <b>{str(_v)!r}</b> — now it is text and joins with <code>+</code>.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without str()",
     "uwaga": "\"…\" + a number → TypeError: text and numbers do not join with +."
    },
    {
     "uwaga": "You get '0.30000000000000004' — format it for text: <code>f\"{x:.2f}\"</code>."
    },
    {
     "uwaga": "None becomes the string \"None\" — no error, so missing data is easy to overlook."
    }
   ]
  },
  "sens": "Use it when building file names, messages and codes from numbers. For ordinary sentences an f-string is handier, because it turns values into text by itself."
 },
 "metoda-rzutowanie-typow-casting-4": {
  "_nazwy": {
   "tak": "yes"
  },
  "regula": "bool(x) tells you whether a value counts as \"true\": empty and zero things (0, \"\", [], None) are False, everything else is True.",
  "sens": "Thanks to this rule <code>if basket:</code> means \"if the basket is not empty\", and <code>if not text:</code> — \"if the text is empty\". It is a short, very common form.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "value"
    }
   ],
   "dane": "_v = {X}\nif not _v:\n    _o = f'<code>{_v!r}</code> is \"nothing\" (zero, an empty text, an empty list or None) → <b>False</b>.'\nelif isinstance(_v, str):\n    _o = f'Every <b>non-empty</b> text is True — no matter what is in it: <code>{_v!r}</code> → <b>True</b>.' + (' Convert text from a file deliberately: <code>x == \"True\"</code> or <code>int(x)</code>.' if _v.strip() in ('0', 'False') else '')\nelif isinstance(_v, (list, tuple, dict, set)):\n    _o = f'A non-empty collection → <b>True</b> — what counts is that something is in it, not what (here: {len(_v)} el.).'\nelse:\n    _o = f'Every non-zero number (also a negative one) → <b>True</b>.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "uwaga": "The string \"0\" is not empty → True (common with data from a CSV)."
    },
    {
     "uwaga": "The string \"False\" is True too! Compare text: <code>x == \"True\"</code>."
    },
    {
     "uwaga": "A list with one element (even a zero) is not empty → True."
    },
    {
     "etykieta": "\" \" (a space)",
     "uwaga": "A space is a character — a non-empty text → True. First <code>.strip()</code>."
    }
   ]
  }
 },
 "lex-py-k-tworzenie-kolekcji": {
  "title": "Creating collections",
  "intro": "<p>Collection constructors: they turn any collection into a list, a tuple or a dictionary. A set is made by <code>set()</code> — it is in the <strong>Set</strong> group.</p>"
 },
 "metoda-funkcje-wbudowane-podstawowe-7": {
  "_nazwy": {
   "wynik": "result"
  },
  "regula": "list(x) makes a NEW list from any collection — also a separate copy of an existing list, which you can change without breaking the original.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "function"
    },
    {
     "etykieta": "from what"
    }
   ],
   "dane": "_f, _t = '{F}', '''{X}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'a number is not a collection — there is nothing to go through. A collection with one number: <code>[5]</code> or <code>(5,)</code>.'\nelse:\n    _v = eval(_t)\n    if isinstance(_v, str):\n        _o = 'Text falls apart into single LETTERS. The whole text as one element: <code>' + ('[' if _f == 'list' else '(' if _f == 'tuple' else '{') + _t + (',)' if _f == 'tuple' else ']' if _f == 'list' else '}') + '</code>.'\n    elif isinstance(_v, dict):\n        _o = 'Only the KEYS are left from a dictionary. Values: <code>.values()</code>, pairs: <code>.items()</code>.'\n    elif _f == 'set':\n        _o = 'set keeps each value once and does not keep the order.'\n    elif isinstance(_v, range):\n        _o = 'range unfolds into concrete numbers.'\n    else:\n        _o = f'<code>{_f}()</code> goes through the elements and builds a new collection from them ({\"mutable — a list\" if _f == \"list\" else \"immutable — a tuple\"}).'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "uwaga": "Text is a collection of letters → ['a', 'b', 'c'], not ['abc']. One element: <code>[\"abc\"]</code>."
    },
    {
     "etykieta": "list(dict)",
     "uwaga": "From a dictionary list() takes only the keys — the values are lost."
    },
    {
     "uwaga": "A number is not a collection → TypeError. A list with a number: <code>[5]</code>."
    }
   ]
  },
  "dalej": [
   [
    null,
    "copy vs alias"
   ],
   null,
   null,
   [
    null,
    "np.array(list)"
   ]
  ],
  "sens": "Use it when you have something \"to go through\" (<code>range</code>, <code>map</code>, dictionary keys) but need an ordinary list: to print it, sort it or pick by number."
 },
 "metoda-krotki-tuples-struktury-niezmienne-4": {
  "_nazwy": {
   "wynik": "result"
  },
  "regula": "tuple() makes a tuple from any collection — a list, a text, a range, a dictionary.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "function"
    },
    {
     "etykieta": "from what"
    }
   ],
   "dane": "_f, _t = '{F}', '''{X}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'a number is not a collection — there is nothing to go through. A collection with one number: <code>[5]</code> or <code>(5,)</code>.'\nelse:\n    _v = eval(_t)\n    if isinstance(_v, str):\n        _o = 'Text falls apart into single LETTERS. The whole text as one element: <code>' + ('[' if _f == 'list' else '(' if _f == 'tuple' else '{') + _t + (',)' if _f == 'tuple' else ']' if _f == 'list' else '}') + '</code>.'\n    elif isinstance(_v, dict):\n        _o = 'Only the KEYS are left from a dictionary. Values: <code>.values()</code>, pairs: <code>.items()</code>.'\n    elif _f == 'set':\n        _o = 'set keeps each value once and does not keep the order.'\n    elif isinstance(_v, range):\n        _o = 'range unfolds into concrete numbers.'\n    else:\n        _o = f'<code>{_f}()</code> goes through the elements and builds a new collection from them ({\"mutable — a list\" if _f == \"list\" else \"immutable — a tuple\"}).'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "uwaga": "Text falls apart into letters: ('a', 'b', 'c'). A tuple with the whole text: <code>(\"abc\",)</code>."
    },
    {
     "uwaga": "A number is not a collection → TypeError. A tuple with one number: <code>(5,)</code>."
    },
    {
     "etykieta": "tuple(dict)",
     "uwaga": "Only the keys are left. Key–value pairs: <code>tuple(d.items())</code>."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "a tuple as a key"
   ]
  ],
  "sens": "Use it when a set of values should no longer change, or should be a dictionary key, and you have it in a list. A tuple protects data from an accidental change."
 },
 "metoda-tworzenie-i-laczenie-slownikow-1": {
  "_nazwy": {
   "imie": "name",
   "wiek": "age"
  },
  "regula": "dict() creates a dictionary — from a list of (key, value) pairs, from two lists via zip, or from keyword arguments.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "from what"
    }
   ],
   "dane": "_t = '''{X}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'every element must be a PAIR (key, value) — three elements are too many.'\nelif 'zip' in _t and len(d) < 3 and '\"c\"' in _t:\n    _o = 'zip pairs up to the end of the shorter list — the key \"c\" got no value and disappeared without a warning.'\nelif '(\"a\", 1), (\"a\", 2)' in _t:\n    _o = 'A key can appear only once — the repeated \"a\" <b>overwrote</b> the previous value (the last one wins), with no error.'\nelif '=' in _t:\n    _o = 'Keyword arguments: the name becomes a text key. It works only for names that are valid words (not \"1\", not \"has space\").'\nelif 'zip' in _t:\n    _o = '<code>dict(zip(keys, values))</code> — two lists into a dictionary: the first gives the keys, the second the values.'\nelse:\n    _o = 'A list of (key, value) pairs → a dictionary.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "repeated key",
     "uwaga": "\"a\" twice → only the last value stays. Counting occurrences? Use <code>Counter</code> or <code>.get(k, 0) + 1</code>."
    },
    {
     "etykieta": "zip of unequal lists",
     "uwaga": "3 keys, 2 values → the dictionary has only 2 pairs. No warning — check the lengths."
    },
    {
     "etykieta": "triples instead of pairs",
     "uwaga": "Every element must have exactly 2 parts → ValueError."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "d[key] = value"
   ]
  ],
  "sens": "Most often it joins two lists into a lookup: <code>dict(zip(names, prices))</code> then lets you get a price by name. When you know the pairs up front, it is simpler to type them in curly braces."
 },
 "instrukcje-warunkowe-if-elif-else": {
  "title": "Conditional statements (if / elif / else)",
  "intro": "<p>Making decisions — running a block of code depending on a condition. In Python non-zero values and non-empty collections are <code>True</code>, while <code>0</code>, <code>None</code> and empty collections are <code>False</code>.</p>"
 },
 "metoda-instrukcje-warunkowe-if-elif-else-1": {
  "_nazwy": {
   "temperatura": "temperature",
   "mróz": "frost",
   "uwaga": "watch",
   "na": "the",
   "drogi": "roads"
  },
  "regula": "if condition: runs the indented block only when the condition is true — otherwise it skips it.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "temperature"
    },
    {
     "etykieta": "condition"
    },
    {
     "etykieta": "second line",
     "opcje": [
      [
       "indented (in if)"
      ],
      [
       "not indented"
      ]
     ]
    }
   ],
   "dane": "_wc, _op = '''{WC}''', '''{OP}'''\n_oph = _op.replace('<', '&lt;')\nif _blad:\n    _rys = {'bez_rysunku': True, 'galezie': [], 'aktywne': [], 'opis': '<span class=\"zle\">SyntaxError</span> — in a condition the comparison is <code>==</code>; a single <code>=</code> is assignment and is an error in an if.'}\nelse:\n    _w = eval('temperatura ' + _op + ' 0')\n    _ak = ([0] if _w else []) + ([1] if (_w or not _wc) else [])\n    _o = f'<code>{temperatura} {_oph} 0</code> → <b>{_w}</b>: ' + ('the indented block under if runs.' if _w else 'the indented block under if is skipped.')\n    if not _wc:\n        _o += ' The second line is NOT indented — it does not belong to the if and ALWAYS runs.'\n    elif temperatura == 0 and _op == '<':\n        _o += ' Zero is not less than zero — the boundary needs <code>&lt;=</code>.'\n    _rys = {'galezie': [f'if temperatura {_op} 0:  → frost', 'watch roads  → ' + ('only when the condition is True' if _wc else 'ALWAYS (not indented)')], 'aktywne': _ak, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "missing indentation",
     "uwaga": "The indentation (4 spaces), not the order of lines, tells Python what belongs to the if. Without it \"watch the roads\" is printed at +5°C too."
    },
    {
     "etykieta": "= instead of ==",
     "uwaga": "<code>if x = 0:</code> → SyntaxError. A comparison is two equals signs."
    },
    {
     "etykieta": "0 < 0",
     "uwaga": "Zero is not less than zero — at 0°C the condition is False. When the boundary should count: <code>&lt;=</code>."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "comparisons"
   ],
   [
    null,
    "np.where (if on a whole array)"
   ]
  ],
  "sens": "It is the basic way to make a program react to data: warn about frost, skip an empty field, apply a discount above some amount."
 },
 "metoda-instrukcje-warunkowe-if-elif-else-2": {
  "_nazwy": {
   "temperatura": "temperature",
   "poniżej": "below",
   "lub": "or",
   "więcej": "more"
  },
  "regula": "elif (\"else if\") checks the next condition only when all earlier ones were false — the FIRST matching block runs.",
  "sens": "An if / elif / else chain is a way to split values into categories: each value lands in exactly one drawer (in the example 15 °C → \"below 20\").",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "temperature"
    },
    {
     "etykieta": "first threshold"
    },
    {
     "etykieta": "second threshold"
    },
    {
     "etykieta": "keyword"
    }
   ],
   "dane": "_a, _b, _kw, t = {A}, {B}, '{KW}', temperatura\nif _kw == 'elif':\n    _ak = [0] if t < _a else ([1] if t < _b else [2])\nelse:\n    _ak = ([0] if t < _a else []) + ([1] if t < _b else [2])\nif _kw == 'if':\n    _o = 'Two separate <code>if</code>s are checked INDEPENDENTLY — ' + ('here TWO blocks ran at once.' if len(_ak) == 2 else 'here only one did, but at another temperature two will run.') + ' <code>elif</code> means \"otherwise, if…\".'\nelif _a > _b:\n    _o = f'The wider condition \"&lt; {_a}\" is checked first — it also catches frost, so the \"&lt; {_b}\" branch NEVER runs. Order conditions from the narrowest.'\nelse:\n    _o = 'Python checks conditions from the top and runs only the FIRST matching branch.' + (f' At {t} \"&lt; {_b}\" would match too, but it never gets there.' if _ak == [0] else '')\n_rys = {'galezie': [f'if temperatura < {_a}:', f'{_kw} temperatura < {_b}:', 'else:'], 'aktywne': _ak, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "wrong order",
     "uwaga": "A wider condition at the top \"eats\" the narrower one: −5 &lt; 20 is true, so \"below 0\" never shows. From the narrowest!"
    },
    {
     "etykieta": "if instead of elif",
     "uwaga": "At −5 TWO blocks ran: \"below 0\" and \"below 20\". Only elif guarantees one branch."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "np.select (many thresholds)"
   ],
   null
  ]
 },
 "metoda-instrukcje-warunkowe-if-elif-else-3": {
  "_nazwy": {
   "lista_bledow": "error_list",
   "są": "errors",
   "błędy": "found",
   "brak": "no",
   "błędów": "errors"
  },
  "regula": "else: runs a block \"in every other case\" — when no earlier if/elif was true.",
  "sterowanie": {
   "dane": "_t = '''{L}'''\n_p = bool(lista_bledow)\n_o = f'<code>if {_t}:</code> → ' + ('\"truthy\" → the if block.' if _p else '\"empty\" (an empty list, 0, \"\", None) → the else block.')\nif _t == '[0]':\n    _o += ' A list with a zero is NOT empty — it has one element.'\nelif _t == '\"0\"':\n    _o += ' The text \"0\" is not empty — it has one character.'\nelif _t == '0':\n    _o += ' Zero also goes to else — when you count problems, \"0 problems\" and \"no list\" look the same.'\n_rys = {'galezie': ['if lista_bledow: → errors found', 'else: → no errors'], 'aktywne': [0] if _p else [1], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "[0] is not empty",
     "uwaga": "<code>if lista:</code> asks whether the list has elements — [0] has one, so \"errors found\"."
    },
    {
     "etykieta": "\"0\" is not empty",
     "uwaga": "The text \"0\" has one character → true. Turn numbers from a file into int first."
    },
    {
     "etykieta": "None goes to else too",
     "uwaga": "No list (None) and an empty list give the same result. When that matters, check <code>is None</code> separately."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "else in try"
   ]
  ],
  "sens": "Add it when the program should also do something if the condition did not hold, e.g. print \"no errors\". Without <code>else</code> simply nothing happens then."
 },
 "metoda-instrukcje-warunkowe-if-elif-else-5": {
  "_nazwy": {
   "punkty": "points",
   "zdał": "passed",
   "nie": "not"
  },
  "nazwa": "conditional expression  X if C else Y",
  "regula": "X if condition else Y picks one of two values in one line — e.g. status = \"passed\" if points >= 50 else \"not passed\".",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "points"
    },
    {
     "opcje": [
      null,
      [
       "— (no else)"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'min': 0, 'max': 100, 'punkty': [], 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('a conditional expression MUST have <code>else</code> — without it there is no value to put in.' if 'Syntax' in _blad else 'the points are text — you cannot compare text with a number. First <code>int()</code>.')}\nelse:\n    _ok = punkty >= 50\n    _o = f'<code>X if condition else Y</code> — the condition <code>{punkty} &gt;= 50</code> is <b>{_ok}</b>, so the result = <b>{status!r}</b>.' + (' Exactly 50 passes too, because of <code>&gt;=</code>.' if punkty == 50 else '')\n    _rys = {'min': 0, 'max': 100, 'przedzial': [50, 100], 'punkty': [{'x': punkty, 'et': status, 'kolor': '#4f7a5c' if _ok else '#a8442f'}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without else",
     "uwaga": "The one-line version always needs <code>else</code> → without it SyntaxError."
    },
    {
     "etykieta": "points as text",
     "uwaga": "\"60\" &gt;= 50 → TypeError. Data from a file or form: <code>int()</code> first."
    },
    {
     "etykieta": "exactly 50",
     "uwaga": "<code>&gt;=</code> includes the boundary — 50 passes. With <code>&gt;</code> it would not."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "comparisons"
   ]
  ],
  "sens": "Use it for a simple choice of one of two values, e.g. a label for a report. With more than two variants an ordinary if / elif / else is easier to read."
 },
 "petla-for-i-iteracja-po-kolekcjach": {
  "title": "The for loop",
  "intro": "<p>A <code>for</code> loop goes through the elements of a collection one by one. <strong>Used here</strong> (from Built-in functions): <a class=\"analiza-xlink\" data-id=\"metoda-funkcje-wbudowane-podstawowe-4\"><code>range()</code></a> — numbers to go through, <a class=\"analiza-xlink\" data-id=\"metoda-petla-for-i-iteracja-po-kolekcjach-2\"><code>enumerate()</code></a> — the number and the element, <a class=\"analiza-xlink\" data-id=\"metoda-petla-for-i-iteracja-po-kolekcjach-3\"><code>zip()</code></a> — two lists together.</p>"
 },
 "metoda-petla-for-i-iteracja-po-kolekcjach-1": {
  "regula": "for element in collection: repeats the block for EVERY element in turn — element takes the successive values.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "collection"
    }
   ],
   "dane": "_odm = lambda n, a1, a2, a5: a1 if n == 1 else (a2 if n % 10 in (2, 3, 4) and n % 100 not in (12, 13, 14) else a5)\n_t = '''{K}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'you cannot loop over a number — <code>len(x)</code> is one number. By position: <code>for i in range(len(x))</code>, by element: <code>for e in x</code>.'\nelse:\n    _v = list(eval(_t)); _n = len(_v)\n    _src = eval(_t)\n    _co = 'letters' if isinstance(_src, str) else 'keys' if isinstance(_src, dict) else 'numbers' if isinstance(_src, range) else 'elements'\n    _o = f'{_n} {_odm(_n, \"iteration\", \"iterations\", \"iterations\")} — element takes the {_co} in turn.' if _n else 'An empty collection → 0 iterations, the block never runs (no error).'\n    if isinstance(_src, dict):\n        _o += ' Values: <code>for k, v in d.items()</code>.'\n    elif isinstance(_src, str):\n        _o += ' Text is a collection of characters.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "for i in len(x)",
     "uwaga": "len() gives one number, and you cannot loop over a number → TypeError. <code>range(...)</code> is missing."
    },
    {
     "etykieta": "over a dictionary",
     "uwaga": "A loop over a dictionary gives only the keys. Pairs: <code>for k, v in d.items()</code>."
    },
    {
     "etykieta": "over text",
     "uwaga": "A loop over text goes letter by letter — word by word only with <code>for s in tekst.split()</code>."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "in pandas: no loop"
   ]
  ],
  "sens": "Use it when the same action must be repeated for many things: every file, customer or column. You do not need to know in advance how many there will be."
 },
 "metoda-py-porownanie-z-poprzednim": {
  "_nazwy": {
   "klienci": "customers",
   "zmiana": "change",
   "Dzień": "Day",
   "o": "by"
  },
  "nazwa": "comparing with the previous element",
  "regula": "A loop over positions from 1 (range(1, len(x))) compares each element with the previous one: x[i] − x[i − 1] = the \"day to day\" change.",
  "sens": "You read the result as a change: −21 is a drop of 21 customers compared with the day before, 17 — a rise. The loop starts at 1, because the first day has no \"previous\"; in NumPy <code>np.diff</code> does the same, in pandas <code>.diff()</code>.",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "end"
    }
   ],
   "dane": "_s, _e = {S}, '''{E}'''\n_z = [0] if _s == 0 else []\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + f'the last position is {len(klienci) - 1}; <code>range(..., len(x) + 1)</code> goes one too far.'\nelif _s == 0:\n    _o = '<span class=\"zle\">Start at 0: klienci[0 − 1] = klienci[−1] is the LAST element</span> — day 1 was compared with day 4. No error, a wrong result.'\nelse:\n    _o = 'Start at <b>1</b>, because the first day has no predecessor; <code>klienci[i − 1]</code> is the day before.'\n_rys = {'rzedy': [{'etykieta': 'klienci', 'komorki': klienci, 'indeksy': True, 'zle': _z}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "start at 0",
     "uwaga": "Index −1 gives no error — it is the last element. The result \"day 1 vs day 4\" makes no sense, and Python says nothing."
    },
    {
     "etykieta": "len + 1",
     "uwaga": "The last index is len − 1. A loop up to len + 1 tries customers[4] → IndexError."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    ".shift() in pandas"
   ]
  ]
 },
 "petla-while": {
  "title": "The while loop",
  "intro": "<p>A <code>while</code> loop repeats a block as long as a condition is true — used when we do not know the number of iterations in advance (convergence algorithms, validation). Always guard against an infinite loop (a counter + a hard limit).</p>"
 },
 "metoda-petla-while-1": {
  "_nazwy": {
   "saldo": "balance",
   "miesiace": "n_months",
   "po": "after",
   "miesiącach": "months",
   "zł": "PLN"
  },
  "regula": "while condition: repeats the block AS LONG AS the condition is true — when you do not know in advance how many repetitions there will be.",
  "sens": "In the example 1000 at 2% a month exceeds 1200 after 10 months — you did not know that in advance, which is why while and not for. The condition must become false at some point, otherwise the loop spins forever.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "goal"
    },
    {
     "etykieta": "interest rate"
    }
   ],
   "dane": "_s, _p = 1000, []\nfor _m in range(miesiace + 1):\n    _p.append([_m, round(_s, 2)]); _s *= {R}\nif miesiace == 0:\n    _o = f'The condition <code>saldo &lt; {CEL}</code> is false right at the start → <b>0 iterations</b>. while checks first, then loops.'\nelse:\n    _o = f'The condition is checked <b>before</b> every iteration → {miesiace} iter. The loop stops only when the balance EXCEEDS the goal — that is why it ends at {saldo:.2f}, not exactly at {CEL}.'\n_rys = {'punkty': _p, 'linie': [{'xy': [[0, {CEL}], [max(miesiace, 1), {CEL}]], 'kolor': '#a8442f', 'etykieta': 'goal'}], 'opis': _o}\nif miesiace == 0: _rys['bez_rysunku'] = True",
   "pulapki": [
    {
     "etykieta": "goal ≤ start",
     "uwaga": "A balance of 1000 is not less than 1000 → the condition is False at once, the loop never runs."
    },
    {
     "etykieta": "overshot goal",
     "uwaga": "while will not stop \"exactly at the goal\": at 5% it ends at 1215.51 (4 months). When you compute a cost or time, take the last step into account."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "comparisons"
   ]
  ]
 },
 "metoda-petla-while-2": {
  "_nazwy": {
   "saldo": "balance",
   "miesiac": "month",
   "miesiąc": "month"
  },
  "regula": "while True: spins forever — you leave it with break when a condition occurs inside the loop.",
  "sens": "You choose this form when the exit condition is easier to check inside the loop, e.g. \"repeat attempts until it works\".",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "goal"
    },
    {
     "etykieta": "interest rate"
    },
    {
     "etykieta": "month limit"
    }
   ],
   "dane": "_lim = miesiac == {LIM} and saldo < {CEL}\nif {CEL} <= 1000:\n    _o = f'A goal ≤ 1000 is met at once, yet <b>1 iteration</b> ran — in <code>while True</code> you check the exit condition only inside (a plain while would do 0 iterations).'\nelif _lim:\n    _o = f'The goal was not reached — the <b>{LIM}-month limit</b> stopped the loop. Without a limit (e.g. at a rate of 1.0) it would spin forever.'\nelse:\n    _o = f'The goal was reached in month {miesiac} → break ends the loop. The limit {LIM} is a safeguard in case the goal is unreachable.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "unreachable goal",
     "uwaga": "At a rate of 1.0 the balance never grows. Only the limit <code>miesiac == 24</code> saves you from an infinite loop — always give while True a second exit."
    },
    {
     "etykieta": "always ≥ 1 iteration",
     "uwaga": "A goal of 900 is met from the start, and the loop still did one iteration — the condition is checked only inside."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "try / except (retrying)"
   ]
  ]
 },
 "slowa-sterujace-petla": {
  "title": "break and continue",
  "intro": "<p>Two words change the course of a loop: <code>break</code> ends it at once, <code>continue</code> jumps to the next iteration. (A third, <code>pass</code>, does nothing — it is in <strong>Basics</strong>.)</p>"
 },
 "metoda-kw-break": {
  "_nazwy": {
   "suma": "total",
   "liczba": "number"
  },
  "regula": "break ends the WHOLE loop at once — you use it when you have already found what you were looking for.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "statement"
    },
    {
     "etykieta": "at number"
    }
   ],
   "dane": "_i, _x = '{I}', {X}\n_l = [1, 2, 3, 4, 5]\nif _i == 'break':\n    _wyp = [n for n in _l if n < _x]\n    _o = f'<code>break</code> at {_x} ends the WHOLE loop — ' + ('nothing was printed, total 0.' if _x == 1 else f'the later numbers are not visited, the total only from {_wyp}.')\nelif _i == 'continue':\n    _wyp = [n for n in _l if n != _x]\n    _o = f'<code>continue</code> at {_x} skips the rest of THIS pass — including <code>suma += liczba</code> (total {suma}, not 15). The loop goes on.'\nelse:\n    _wyp = _l\n    _o = '<code>pass</code> does nothing — all numbers printed, total 15.'\n_rys = {'rzedy': [{'etykieta': 'list', 'komorki': _l, 'podswietl': [n - 1 for n in _wyp], 'zle': [n - 1 for n in _l if n not in _wyp]}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "break → incomplete total",
     "uwaga": "After break the loop counts no further — the total only from 1 and 2. break is for searching (\"found it — done\"), not for skipping."
    },
    {
     "etykieta": "break on the 1st element",
     "uwaga": "The condition is met at once → the loop ends before the first print."
    },
    {
     "etykieta": "break vs continue",
     "uwaga": "<code>continue</code> skips only one iteration, <code>break</code> — the whole rest of the loop."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "break after finding"
   ],
   [
    null,
    "any() (instead of a loop with break)"
   ]
  ],
  "sens": "It saves time when searching: once the first bad row is found, there is no point checking the rest. It also ends a <code>while True</code> loop when the job is done."
 },
 "metoda-kw-continue": {
  "_nazwy": {
   "suma": "total",
   "liczba": "number"
  },
  "regula": "continue interrupts only the CURRENT iteration and moves straight on to the next element.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "statement"
    },
    {
     "etykieta": "at number"
    }
   ],
   "dane": "_i, _x = '{I}', {X}\n_l = [1, 2, 3, 4, 5]\nif _i == 'break':\n    _wyp = [n for n in _l if n < _x]\n    _o = f'<code>break</code> at {_x} ends the WHOLE loop — ' + ('nothing was printed, total 0.' if _x == 1 else f'the later numbers are not visited, the total only from {_wyp}.')\nelif _i == 'continue':\n    _wyp = [n for n in _l if n != _x]\n    _o = f'<code>continue</code> at {_x} skips the rest of THIS pass — including <code>suma += liczba</code> (total {suma}, not 15). The loop goes on.'\nelse:\n    _wyp = _l\n    _o = '<code>pass</code> does nothing — all numbers printed, total 15.'\n_rys = {'rzedy': [{'etykieta': 'list', 'komorki': _l, 'podswietl': [n - 1 for n in _wyp], 'zle': [n - 1 for n in _l if n not in _wyp]}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "continue skips the WHOLE rest",
     "uwaga": "Everything below continue in this iteration is skipped — including <code>suma += liczba</code>. Put code that must always run BEFORE the if with continue."
    },
    {
     "etykieta": "continue vs pass",
     "uwaga": "<code>pass</code> skips nothing — the loop runs in full."
    }
   ]
  },
  "sens": "Use it to skip data you do not want to count: empty lines in a file, missing values, wrong measurements. The other elements go through the loop as usual."
 },
 "zagniezdzone-petle": {
  "title": "Nested loops",
  "intro": "<p>A loop inside a loop gives multi-dimensional iteration (matrices, pairs of objects, grid search). The cost is quadratic (n²), so for large data we reach for NumPy/pandas vectorisation. When comparing unique pairs, start the inner loop at <code>i+1</code>.</p>"
 },
 "metoda-zagniezdzone-petle-1": {
  "_nazwy": {
   "druzyny": "teams",
   "para": "pair",
   "Lwy": "Lions",
   "Orły": "Eagles",
   "Rysie": "Lynxes"
  },
  "nazwa": "nested loops (pairs i+1)",
  "regula": "A loop inside a loop goes through all combinations — e.g. all pairs of elements (j from i + 1, so that each pair appears once).",
  "sens": "With n elements there are n·(n−1)/2 pairs — for 3 teams 3 matches, and for 10 features already 45 pairs to compare (e.g. correlations).",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "j from"
    }
   ],
   "dane": "_odm = lambda n, a1, a2, a5: a1 if n == 1 else (a2 if n % 10 in (2, 3, 4) and n % 100 not in (12, 13, 14) else a5)\n_j = '''{J}'''\n_pary = [(i, j) for i in range(3) for j in range(eval(_j, {'i': i}), 3)]\n_ile = len(_pary)\n_o = f'j from <code>{_j}</code> → <b>{_ile} {_odm(_ile, \"pair\", \"pairs\", \"pairs\")}</b>. ' + {'i + 1': 'Each pair once, with no \"self\" pairs — this is how e.g. round-robin matches are counted.', 'i': '\"Self\" pairs are added (Lwy – Lwy).', '0': 'Each pair TWICE (Lwy – Orły and Orły – Lwy) + \"self\" pairs.'}[_j]\n_rys = {'dane': [['●' if (i, j) in _pary else '' for j in range(3)] for i in range(3)], 'podswietl': [list(p) for p in _pary], 'etw': ['Lwy', 'Orły', 'Rysie'], 'etk': ['Lwy', 'Orły', 'Rysie'], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "j from i",
     "uwaga": "Pairs of a team with itself appear — for 3 teams 6 pairs instead of 3."
    },
    {
     "etykieta": "j from 0",
     "uwaga": "Each pair appears twice (both ways) plus the pairs with itself: 9 instead of 3. With n elements that is n·n iterations — for 10 000 rows already 100 million."
    }
   ]
  },
  "dalej": [
   [
    null,
    "matrix[i][j]"
   ],
   null,
   [
    null,
    "nested comprehension"
   ],
   [
    null,
    "NumPy instead of loops"
   ]
  ]
 },
 "indeksowanie-i-wycinanie-slicing": {
  "title": "Indexing and slicing",
  "intro": "<p>Access to a single element and to a fragment. It works <strong>the same way</strong> on text, a list and a tuple. Numbering starts at 0, negative indices count from the end.</p>"
 },
 "metoda-indeksowanie-i-wycinanie-slicing-1": {
  "_nazwy": {
   "tekst": "text"
  },
  "nazwa": "text[i]",
  "regula": "text[i] takes one element at position i — we number from 0, and negative numbers count from the end ([-1] = the last one).",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "index"
    }
   ],
   "dane": "_i = {I}\n_n = len(tekst)\n_ok = -_n <= _i < _n\nif _ok:\n    _o = f'<code>tekst[{_i}]</code> → <b>{tekst[_i]!r}</b>' + (f' — counted from the end, the same as <code>tekst[{_i % _n}]</code>.' if _i < 0 else (' — the first character has number 0.' if _i == 0 else f' — it is character no. {_i + 1}, because we count from 0.'))\nelse:\n    _o = f'<span class=\"zle\">IndexError</span> — the text has {_n} characters, so the positions are 0…{_n - 1} or −1…−{_n}. The last one is <code>tekst[{_n - 1}]</code> = <code>tekst[-1]</code>.'\n_rys = {'rzedy': [{'etykieta': 'tekst', 'komorki': list(tekst), 'podswietl': [_i % _n] if _ok else [], 'indeksy': True, 'ujemne': True}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "text[1] is the second",
     "uwaga": "Numbering from 0: the second character is [1], not [2]."
    },
    {
     "etykieta": "text[len] — too far",
     "uwaga": "The text has 9 characters, the last position is 8 → [9] gives IndexError. Take the last one with [-1]."
    },
    {
     "etykieta": "text[-1] the last",
     "uwaga": "−1 is always the last element, with no length counting."
    }
   ]
  },
  "sens": "It is useful when the important position is always the same: the first letter of a code, the last digit of a number. You reach for an element of a list or tuple the same way."
 },
 "metoda-indeksowanie-i-wycinanie-slicing-2": {
  "_nazwy": {
   "tekst": "text",
   "wycinek": "chunk"
  },
  "regula": "text[start:stop] cuts out a piece: from start (inclusive) to stop (WITHOUT it) — like \"pages 2 to 5, without the fifth\".",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "(empty)"
      ]
     ]
    },
    {
     "opcje": [
      [
       "(empty)"
      ]
     ]
    }
   ],
   "dane": "_a, _b, _k = '{A}', '{B}', ''\n_s = slice(int(_a) if _a else None, int(_b) if _b else None, int(_k) if _k else None)\ntry:\n    _idx = list(range(*_s.indices(len(tekst))))\nexcept ValueError:\n    _idx = []\n_kw = int(_k) if _k else 1\nif _blad:\n    _o = '<span class=\"zle\">ValueError</span> — a step of 0 makes no sense (you would stand still). The step must be non-zero.'\nelif not _idx:\n    _o = ('An empty result, <b>with no error</b>: with a negative step you go left, so start must be <b>to the right</b> of stop.' if _kw < 0 else 'An empty result, <b>with no error</b>: start is to the right of stop (or past the end). Swap them.')\nelse:\n    _o = f'Selected positions: {_idx} → {len(_idx)} ' + ('character' if len(_idx) == 1 else 'characters' if len(_idx) % 10 in (2, 3, 4) and len(_idx) % 100 not in (12, 13, 14) else 'characters') + '. Start is <b>included</b>, stop is <b>not</b>.'\n    if _b and int(_b) > len(tekst):\n        _o += f' Stop {_b} is past the end (the text has {len(tekst)} characters) — Python silently trims it, with no error.'\n    if _kw != 1:\n        _o += f' Step {_kw}: ' + (f'every {_kw}th element.' if _kw > 0 else 'from right to left' + (f', every {-_kw}th.' if _kw < -1 else '.'))\n_rys = {'rzedy': [{'etykieta': 'tekst', 'komorki': list(tekst), 'podswietl': _idx, 'indeksy': True, 'ujemne': True}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "[0:3] — no 4th character",
     "uwaga": "Stop is not included: [0:3] is positions 0, 1, 2 → '202'. The year is [0:4]."
    },
    {
     "etykieta": "[5:100] — past the end",
     "uwaga": "A stop past the end does NOT give an error — the result is simply shorter. No error ≠ a good slice."
    },
    {
     "etykieta": "[7:5] — empty",
     "uwaga": "Start to the right of stop → the empty text '' (no error)."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "[start:stop:step]"
   ],
   null,
   null,
   null
  ],
  "sens": "Use it to cut out fixed fragments, e.g. the year from a date or the area code from a phone number. It works the same on lists: <code>items[:3]</code> is the first three elements."
 },
 "metoda-indeksowanie-i-wycinanie-slicing-3": {
  "_nazwy": {
   "tekst": "text",
   "wycinek": "chunk"
  },
  "nazwa": "[start:stop:step]",
  "regula": "The third number in a slice is the step: [::2] takes every second element, and [::-1] reads everything backwards.",
  "opis": "<p>A slice can also be written as an object: <code>slice(start, stop, step)</code> — <code>every_second = slice(None, None, 2)</code>, then <code>temp[every_second]</code> = <code>temp[::2]</code>. Useful when you apply the same slice to several lists.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "(empty)"
      ]
     ]
    },
    {
     "opcje": [
      [
       "(empty)"
      ]
     ]
    },
    {
     "etykieta": "step"
    }
   ],
   "dane": "_a, _b, _k = '{A}', '{B}', '{K}'\n_s = slice(int(_a) if _a else None, int(_b) if _b else None, int(_k) if _k else None)\ntry:\n    _idx = list(range(*_s.indices(len(tekst))))\nexcept ValueError:\n    _idx = []\n_kw = int(_k) if _k else 1\nif _blad:\n    _o = '<span class=\"zle\">ValueError</span> — a step of 0 makes no sense (you would stand still). The step must be non-zero.'\nelif not _idx:\n    _o = ('An empty result, <b>with no error</b>: with a negative step you go left, so start must be <b>to the right</b> of stop.' if _kw < 0 else 'An empty result, <b>with no error</b>: start is to the right of stop (or past the end). Swap them.')\nelse:\n    _o = f'Selected positions: {_idx} → {len(_idx)} ' + ('character' if len(_idx) == 1 else 'characters' if len(_idx) % 10 in (2, 3, 4) and len(_idx) % 100 not in (12, 13, 14) else 'characters') + '. Start is <b>included</b>, stop is <b>not</b>.'\n    if _b and int(_b) > len(tekst):\n        _o += f' Stop {_b} is past the end (the text has {len(tekst)} characters) — Python silently trims it, with no error.'\n    if _kw != 1:\n        _o += f' Step {_kw}: ' + (f'every {_kw}th element.' if _kw > 0 else 'from right to left' + (f', every {-_kw}th.' if _kw < -1 else '.'))\n_rys = {'rzedy': [{'etykieta': 'tekst', 'komorki': list(tekst), 'podswietl': _idx, 'indeksy': True, 'ujemne': True}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "[1:5:-1] — empty",
     "uwaga": "A negative step goes left, so start must be to the right of stop: [5:1:-1] → 'FEDC'."
    },
    {
     "etykieta": "step 0",
     "uwaga": "Step 0 → ValueError: slice step cannot be zero."
    },
    {
     "etykieta": "[::-1] backwards",
     "uwaga": "An empty start and stop with a negative step mean \"from the last to the first\" — the whole text backwards."
    }
   ]
  }
 },
 "podstawowe-operacje-i-dlugosc": {
  "title": "Joining, repeating, searching",
  "intro": "<p>Operations shared by text, lists and tuples: joining (<code>+</code>), repeating (<code>*</code>), checking membership (<code>in</code>), counting (<code>count</code>) and finding a position (<code>index</code>).</p>"
 },
 "metoda-podstawowe-operacje-i-dlugosc-2": {
  "_nazwy": {
   "Analiza": "Data",
   "danych": "analysis",
   "wiek": "age"
  },
  "regula": "a + b joins two sequences of THE SAME type into a new one: a string with a string, a list with a list, a tuple with a tuple.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "expression"
    }
   ],
   "dane": "_t = '''{X}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('text joins only with text: <code>\"wiek: \" + str(5)</code> or an f-string.' if _t.startswith('\"') else 'to a list you append a list: <code>[1, 2] + [3]</code> (or <code>.append(3)</code>).' if _t.endswith('+ 3') else 'a list and a tuple are different types — convert one: <code>[1, 2] + list((3,))</code>.')\nelse:\n    _w = eval(_t)\n    _o = f'<code>+</code> joins two sequences of the same type into a NEW one ({type(_w).__name__}, {len(_w)} el.) — the originals do not change.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "\"age: \" + 5",
     "uwaga": "Text + number → TypeError. An f-string is the easiest: <code>f\"wiek: {wiek}\"</code>."
    },
    {
     "etykieta": "[1, 2] + 3",
     "uwaga": "You cannot add a number to a list — only another list: <code>[1, 2] + [3]</code>."
    },
    {
     "etykieta": "list + tuple",
     "uwaga": "The types must match — list + tuple → TypeError."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "+ and += on lists"
   ],
   null,
   null
  ],
  "sens": "Use it when joining two ready parts, e.g. a first and last name or data from two months into one list. For many pieces of text <code>join</code> or an f-string is better."
 },
 "metoda-podstawowe-operacje-i-dlugosc-3": {
  "regula": "sequence * n repeats it n times: \"-\" * 20 draws a line, [0] * 5 makes a list of five zeros.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "what"
    },
    null,
    {
     "etykieta": "then"
    }
   ],
   "dane": "_co, _zm = '''{CO}''', '''{ZM}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('the multiplier must be a WHOLE number: <code>\"-\" * int(width / 2)</code> or <code>width // 2</code>.' if 'float' in _blad else 'with n ≤ 0 the list is empty — there is no element x[0].' if 'IndexError' in _blad else '<code>x[0][0]</code> works only on a list of lists — there is no second level here.')\nelif _zm != 'pass':\n    _o = 'All rows are THE SAME object (a repeated reference) — changing one changed them all. Separate rows: <code>[[0, 0] for _ in range(3)]</code>.'\nelif {N} <= 0:\n    _o = 'n ≤ 0 → empty, no error.'\nelse:\n    _o = f'{_co} repeated {N} times — a new sequence is created (this is NOT multiplying the elements).'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "list of lists * 3",
     "uwaga": "<code>[[0, 0]] * 3</code> does NOT make three separate rows — it is three references to one. A change of x[0][0] shows in every row."
    },
    {
     "etykieta": "multiplier 2.5",
     "uwaga": "You cannot repeat a sequence \"half a time\" → TypeError. Typical with <code>\"-\" * (width / 2)</code> — divide with <code>//</code>."
    },
    {
     "etykieta": "negative n",
     "uwaga": "A negative multiplier gives no error — just an empty result."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "matrix[i][j]"
   ],
   null,
   [
    null,
    "* in NumPy multiplies"
   ]
  ],
  "sens": "It is useful for lines that separate parts of a printout and for starting lists, e.g. five counters set to zero."
 },
 "metoda-testowanie-zawartosci-napisu-1": {
  "_nazwy": {
   "wynik": "result",
   "dane": "sci",
   "danych": "science",
   "Danych": "Science",
   "analiza": "data"
  },
  "nazwa": "x in sequence",
  "regula": "x in collection asks \"is x here?\" — in a list it looks for an element, in a string for a piece of text, in a dictionary for a key; it answers True/False.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "searched"
    },
    {
     "etykieta": "where"
    }
   ],
   "dane": "_x, _c = '''{X}''', '''{C}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'in text you can only search for text: <code>str(5) in \"12345\"</code>.'\nelif _c.startswith('['):\n    _o = f'In a list <code>in</code> checks WHOLE elements (==) → <b>{wynik}</b>. ' + ('A piece of an element does not count in a list.' if not wynik else '')\nelse:\n    _o = f'In text <code>in</code> looks for a PIECE → <b>{wynik}</b>. ' + ('Letter case matters. Without it: <code>x.lower() in text.lower()</code>.' if _x != _x.lower() else 'The empty text is \"in\" every text.' if _x == '\"\"' else '')\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "\"Science\"",
     "uwaga": "A capital letter is a different character → False. Compare after <code>.lower()</code>."
    },
    {
     "etykieta": "a piece in a list",
     "uwaga": "\"sci\" is a piece of the text \"science\", but in a LIST whole elements are searched → False."
    },
    {
     "etykieta": "a number in text",
     "uwaga": "<code>5 in \"12345\"</code> → TypeError: in text you search for text."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "x in set (fast)"
   ],
   [
    null,
    "key in dictionary"
   ],
   [
    null,
    ".isin() in pandas"
   ]
  ],
  "sens": "Use it for quick questions about data: does an address contain <code>@</code>, is a column in the table (<code>\"price\" in df.columns</code>). It usually stands in an <code>if</code> or in a comprehension filter."
 },
 "metoda-porzadkowanie-i-wyszukiwanie-w-liscie-3": {
  "_nazwy": {
   "oceny": "grades"
  },
  "nazwa": "count(value)",
  "regula": "collection.count(x) counts how many times x occurs — in a list, a tuple or a string (there it counts a piece).",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "searched"
    }
   ],
   "dane": "_x = {X}\n_p = [i for i, v in enumerate(oceny) if v == _x]\n_o = f'<code>count({_x!r})</code> → <b>{len(_p)}</b>: counts the elements EQUAL (==) to the searched one. '\nif isinstance(_x, str):\n    _o += 'The text \"3\" is not the number 3 → 0 (no error).'\nelif isinstance(_x, float):\n    _o += '3.0 == 3, so the number with a decimal point counts too.'\nelif not _p:\n    _o += 'None found → 0, no error.'\n_rys = {'rzedy': [{'etykieta': 'oceny', 'komorki': oceny, 'podswietl': _p}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "\"3\" instead of 3",
     "uwaga": "Grades read as text will not be counted with the number 3 — the result is 0, not an error. Check the data type."
    },
    {
     "etykieta": "none → 0",
     "uwaga": "count raises no error for a value that does not exist — it returns 0."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "Counter (everything at once)"
   ],
   null,
   [
    null,
    "sum(condition)"
   ]
  ],
  "sens": "It is enough when you ask about one value, e.g. how many fives there were. To count all values at once use <code>Counter</code>, and in pandas <code>value_counts()</code>."
 },
 "metoda-porzadkowanie-i-wyszukiwanie-w-liscie-4": {
  "_nazwy": {
   "zwierzeta": "animals",
   "pies": "dog",
   "kot": "cat",
   "ryba": "fish",
   "koń": "horse"
  },
  "nazwa": "index(value)",
  "regula": "list.index(x) returns the position number of the FIRST occurrence of x (counted from 0).",
  "opis": "<p><code>start</code>, <code>stop</code> (optional) — search only within this range of positions.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "searched"
    },
    {
     "opcje": [
      null,
      [
       "from 2"
      ]
     ]
    }
   ],
   "dane": "_x, _s = {X}, '''{S}'''\n_od = 2 if _s else 0\n_p = [i for i, v in enumerate(zwierzeta) if v == _x and i >= _od]\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + f'{_x!r} is not on the list' + (' (letter case matters)' if _x.lower() in zwierzeta else '') + '. First <code>if x in lista:</code>.'\nelse:\n    _o = f'Position of the <b>first</b> hit' + (f' from index {_od}' if _od else '') + f': <b>{_p[0]}</b> (counted from 0).' + (' The second \"kot\" was skipped.' if len(_p) > 1 else '')\n_rys = {'rzedy': [{'etykieta': 'zwierzeta', 'komorki': zwierzeta, 'podswietl': _p[:1], 'indeksy': True}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "missing element",
     "uwaga": "index does not return −1 — it raises ValueError. Check with <code>in</code> first."
    },
    {
     "etykieta": "\"Cat\" with a capital",
     "uwaga": "\"Cat\" ≠ \"cat\" → ValueError."
    },
    {
     "etykieta": "only the first",
     "uwaga": "index always returns the FIRST hit (1). For later ones pass a start, e.g. <code>index(\"kot\", 2)</code> → 3."
    }
   ]
  },
  "dalej": [
   [
    null,
    "find() (−1 instead of an error)"
   ],
   [
    null,
    "x in list"
   ],
   null,
   null
  ]
 },
 "lex-py-k-rozpakowanie": {
  "title": "Unpacking",
  "intro": "<p>Unpacking assigns the elements of a sequence to several variables at once: <code>x, y = (3, 4)</code>. It works on a tuple, a list and any other sequence.</p>"
 },
 "metoda-krotki-tuples-struktury-niezmienne-2": {
  "_nazwy": {
   "punkt": "point",
   "reszta": "rest"
  },
  "nazwa": "x, y = tuple",
  "regula": "x, y = tuple splits the elements into separate variables in one line — the number of names must match the number of elements.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "point"
    }
   ],
   "dane": "_t = '''{P}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('there are MORE elements on the right than names on the left.' if 'too many' in _blad else 'there are FEWER elements on the right than names on the left.') + ' The number of names must match — or collect the rest with a star: <code>x, *reszta = punkt</code>.'\nelse:\n    _o = f'2 names = 2 elements → x gets {x!r}, y gets {y!r}.' + (' It works with any collection — also with text (letters).' if isinstance(punkt, str) else '')\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "too many elements",
     "uwaga": "3 elements, 2 names → ValueError: too many values to unpack."
    },
    {
     "etykieta": "too few elements",
     "uwaga": "1 element, 2 names → ValueError: not enough values."
    }
   ]
  },
  "dalej": [
   [
    null,
    "*rest"
   ],
   null,
   [
    null,
    "returning several values"
   ],
   null
  ],
  "sens": "Use it when a function returns several results at once or a loop gives pairs, e.g. <code>for name, price in pairs</code>. Names say more than <code>point[0]</code> and <code>point[1]</code>."
 },
 "metoda-krotki-w-praktyce-1": {
  "nazwa": "swapping  a, b = b, a",
  "regula": "a, b = b, a swaps the values of two variables in one line — without a helper variable.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "swap"
    }
   ],
   "dane": "_op = '''{OP}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'there must be as many values on the right as names on the left: <code>a, b = b, a</code>.'\nelif _op.startswith('a = b;'):\n    _o = 'After <code>a = b</code> the old value of a (50) is lost — <code>b = a</code> already copies 10. Result: two tens.'\nelif _op.startswith('tmp'):\n    _o = 'The version with a helper variable works, but takes 3 lines. In Python it is one: <code>a, b = b, a</code>.'\nelse:\n    _o = 'The right side is evaluated FIRST (the pair (10, 50) is created), only then it goes into a and b — that is why nothing is lost.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a = b; b = a",
     "uwaga": "Two assignments in a row lose a value: you get 10 10."
    },
    {
     "etykieta": "a, b = b",
     "uwaga": "One value on the right, two names on the left → TypeError (a number cannot be unpacked)."
    }
   ]
  },
  "dalej": [
   [
    null,
    "x, y = tuple"
   ],
   [
    null,
    "*rest"
   ],
   null
  ],
  "sens": "It is useful when values landed in the wrong variables, e.g. the lower limit is greater than the upper one. You also meet it in sorting algorithms."
 },
 "metoda-krotki-w-praktyce-2": {
  "_nazwy": {
   "liczby": "numbers",
   "pierwszy": "first",
   "srodek": "middle",
   "ostatni": "last"
  },
  "nazwa": "star unpacking  *rest",
  "regula": "first, *rest = sequence — the star collects into a LIST all elements that did not go to the other names.",
  "sens": "Useful when a row has a fixed start (a date, a name) followed by a varying number of values — the star collects them all, however many there are.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "how many numbers"
    },
    {
     "etykieta": "pattern"
    }
   ],
   "dane": "_w, _n = '''{WZ}''', {N}\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('there can be only ONE star — otherwise it is unclear how to split the rest.' if 'Syntax' in _blad else (f'without a star the number of names (3) must equal the number of elements ({_n}).' if '*' not in _w else f'first and last need at least 2 elements, and there are {_n}.'))\n    _rys = {'bez_rysunku': True, 'rzedy': [], 'opis': _o}\nelse:\n    _o = '<code>*srodek</code> collects <b>everything that is left</b> — always as a LIST' + (' (here an empty one — with 2 elements nothing is left).' if _n == 2 else '.') if '*' in _w else '3 names = 3 elements — it happens to fit here, but with another length there will be an error.'\n    _rys = {'rzedy': [{'etykieta': 'liczby', 'komorki': list(range(1, _n + 1)), 'grupy': [0] + [1] * (_n - 2) + [2]}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "too few elements",
     "uwaga": "1 element is not enough for \"first\" and \"last\" → ValueError."
    },
    {
     "etykieta": "two stars",
     "uwaga": "<code>*a, *b = …</code> → SyntaxError: there can be only one star."
    },
    {
     "etykieta": "2 elements → []",
     "uwaga": "The middle gets an empty LIST (not None) — the code still runs, but <code>srodek[0]</code> gives IndexError."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "[1:-1] (slice)"
   ]
  ]
 },
 "metody-czyszczenia-i-transformacji-tekstu": {
  "title": "Text cleaning and transformation methods",
  "intro": "<p>The string methods used most often when preparing data (data cleaning). Each one RETURNS a new string (strings are immutable).</p>"
 },
 "metoda-metody-czyszczenia-i-transformacji-tekstu-1": {
  "_nazwy": {
   "surowy": "raw",
   "cena": "price",
   "raport_v": "report_v"
  },
  "regula": "text.strip() removes \"junk\" from the edges of a string — spaces, tabs and newlines — the middle stays unchanged.",
  "sens": "Invisible spaces are a common reason why \"Warsaw \" and \"Warsaw\" count as two different cities. That is why you strip before comparing, grouping and converting to a number.",
  "opis": "<p><code>chars</code> (optional) — a SET of characters to remove from the edges (whitespace by default).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "text",
     "opcje": [
      null,
      null,
      [
       "\"..price.,\""
      ],
      [
       "\"report_v.csv\""
      ],
      null
     ]
    },
    {
     "etykieta": "method"
    },
    null
   ],
   "dane": "_s, _m = \"{S}\", '{M}'\n_z = [{Z}]\n_zz = _z[0] if _z else None\n_w = getattr(_s, _m)(_zz)\n_gdzie = {'strip': 'from both edges', 'lstrip': 'only from the left', 'rstrip': 'only from the right'}[_m]\nif _zz is None:\n    _o = f'<code>{_m}()</code> removes whitespace (spaces, \\\\t, \\\\n) {_gdzie}. It does not touch the middle' + (' — the double spaces stayed; remove them with <code>\" \".join(s.split())</code>.' if '  ' in _w.strip() else '.') + ' It returns a NEW text — save it: <code>s = s.' + _m + '()</code>.'\nelse:\n    _o = f'The argument {_zz!r} is a SET of characters, not a fragment: {_m} removes {_gdzie} each of the characters ' + ', '.join(repr(c) for c in sorted(set(_zz))) + ', as long as it hits them.'\n    _ok = _s.removesuffix(_zz) if _m == 'rstrip' else _s.removeprefix(_zz) if _m == 'lstrip' else None\n    if _ok is not None and _ok != _w and _zz in _s:\n        _o += f' It also ate letters of the name! To cut off exactly the ending/beginning: <code>.remove{\"suffix\" if _m == \"rstrip\" else \"prefix\"}({_zz!r})</code> → {_ok!r}.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "the middle stays",
     "uwaga": "strip cleans only the edges — spaces in the middle stay. All the extra ones: <code>\" \".join(s.split())</code>."
    },
    {
     "etykieta": "strip(\".,\") is a set",
     "uwaga": "The argument is a set of single characters: all dots and commas disappear from the edges, in any order."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    ".str.strip() in pandas"
   ]
  ]
 },
 "metoda-metody-czyszczenia-i-transformacji-tekstu-5": {
  "_nazwy": {
   "surowy": "raw",
   "cena": "price",
   "raport_v": "report_v"
  },
  "regula": "lstrip() cleans text only on the left side, rstrip() only on the right.",
  "opis": "<p><code>chars</code> (optional) — a SET of characters to remove from that side (whitespace by default).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "text",
     "opcje": [
      null,
      null,
      [
       "\"..price.,\""
      ],
      [
       "\"report_v.csv\""
      ],
      null
     ]
    },
    {
     "etykieta": "method"
    },
    null
   ],
   "dane": "_s, _m = \"{S}\", '{M}'\n_z = [{Z}]\n_zz = _z[0] if _z else None\n_w = getattr(_s, _m)(_zz)\n_gdzie = {'strip': 'from both edges', 'lstrip': 'only from the left', 'rstrip': 'only from the right'}[_m]\nif _zz is None:\n    _o = f'<code>{_m}()</code> removes whitespace (spaces, \\\\t, \\\\n) {_gdzie}. It does not touch the middle' + (' — the double spaces stayed; remove them with <code>\" \".join(s.split())</code>.' if '  ' in _w.strip() else '.') + ' It returns a NEW text — save it: <code>s = s.' + _m + '()</code>.'\nelse:\n    _o = f'The argument {_zz!r} is a SET of characters, not a fragment: {_m} removes {_gdzie} each of the characters ' + ', '.join(repr(c) for c in sorted(set(_zz))) + ', as long as it hits them.'\n    _ok = _s.removesuffix(_zz) if _m == 'rstrip' else _s.removeprefix(_zz) if _m == 'lstrip' else None\n    if _ok is not None and _ok != _w and _zz in _s:\n        _o += f' It also ate letters of the name! To cut off exactly the ending/beginning: <code>.remove{\"suffix\" if _m == \"rstrip\" else \"prefix\"}({_zz!r})</code> → {_ok!r}.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "rstrip(\".csv\") eats letters",
     "uwaga": "\"report_v.csv\".rstrip(\".csv\") → 'report_' — \"v\" is also in the character set. <code>.removesuffix(\".csv\")</code> cuts off the ending."
    },
    {
     "etykieta": "lstrip(\"www.\") eats letters",
     "uwaga": "\"www.wawel.pl\".lstrip(\"www.\") → 'awel.pl' — the \"w\" of \"wawel\" went too. <code>.removeprefix(\"www.\")</code> cuts off the beginning."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    ".str.strip() in pandas"
   ]
  ]
 },
 "metoda-metody-czyszczenia-i-transformacji-tekstu-2": {
  "_nazwy": {
   "tekst": "text",
   "jan": "john",
   "KOWALSKI": "SMITH",
   "Jan": "John",
   "Kowalski": "Smith"
  },
  "regula": "lower() / upper() / title() change the letter case: all lowercase, all uppercase, Every Word Capitalised — most often to unify text before comparing.",
  "sens": "E.g. \"Iris\", \"IRIS\" and \"iris\" become one species after <code>lower()</code> — without it every statistic would split into 3 separate groups.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "text"
    },
    {
     "etykieta": "method"
    }
   ],
   "dane": "_s, _m = \"{S}\", '''{M}'''\nif not _m.endswith('()'):\n    _o = 'Without parentheses the method is NOT executed — print shows the function itself (&lt;built-in method …&gt;). Add <code>()</code>.'\nelse:\n    _w = eval(repr(_s) + '.' + _m)\n    _op = {'lower()': 'all lowercase', 'upper()': 'all UPPERCASE', 'title()': 'Every Word Capitalised', 'capitalize()': 'only the first letter of the whole text capital, THE REST LOWERCASE', 'swapcase()': 'every letter the other way round'}[_m]\n    _o = f'<code>{_m}</code> — {_op} → {_w!r}. It returns a NEW text; the original is unchanged.'\n    if _m == 'title()' and \"'\" in _s:\n        _o += ' After an apostrophe title() also gives a capital letter (\"It\\'S\") — it is not suited to texts with apostrophes.'\n    elif _m == 'capitalize()' and _s != _s.lower():\n        _o += ' Capitals in the middle (surnames, abbreviations, iPhone) were lowered.'\n    elif _m == 'swapcase()' and _s[:1].isupper():\n        _o += ' A correctly written text became \"reversed\" — swapcase fixes nothing, it only swaps.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without parentheses",
     "uwaga": "<code>tekst.lower</code> is the method itself, not the result. Only <code>tekst.lower()</code> executes it."
    },
    {
     "etykieta": "title() and an apostrophe",
     "uwaga": "\"it's ok\".title() → \"It'S Ok\" — title treats an apostrophe as the end of a word."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "set() (unique)"
   ],
   [
    null,
    ".str.lower() in pandas"
   ]
  ]
 },
 "metoda-metody-czyszczenia-i-transformacji-tekstu-6": {
  "_nazwy": {
   "tekst": "text",
   "jan": "john",
   "KOWALSKI": "SMITH",
   "Jan": "John",
   "Kowalski": "Smith"
  },
  "regula": "capitalize() makes the first letter of the whole text capital and turns all the others lowercase.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "text"
    },
    {
     "etykieta": "method"
    }
   ],
   "dane": "_s, _m = \"{S}\", '''{M}'''\nif not _m.endswith('()'):\n    _o = 'Without parentheses the method is NOT executed — print shows the function itself (&lt;built-in method …&gt;). Add <code>()</code>.'\nelse:\n    _w = eval(repr(_s) + '.' + _m)\n    _op = {'lower()': 'all lowercase', 'upper()': 'all UPPERCASE', 'title()': 'Every Word Capitalised', 'capitalize()': 'only the first letter of the whole text capital, THE REST LOWERCASE', 'swapcase()': 'every letter the other way round'}[_m]\n    _o = f'<code>{_m}</code> — {_op} → {_w!r}. It returns a NEW text; the original is unchanged.'\n    if _m == 'title()' and \"'\" in _s:\n        _o += ' After an apostrophe title() also gives a capital letter (\"It\\'S\") — it is not suited to texts with apostrophes.'\n    elif _m == 'capitalize()' and _s != _s.lower():\n        _o += ' Capitals in the middle (surnames, abbreviations, iPhone) were lowered.'\n    elif _m == 'swapcase()' and _s[:1].isupper():\n        _o += ' A correctly written text became \"reversed\" — swapcase fixes nothing, it only swaps.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "the rest lowercase",
     "uwaga": "\"john SMITH\" → \"John smith\": capitalize lowers everything except the first letter. First name and surname: <code>title()</code>."
    },
    {
     "etykieta": "iPhone → Iphone",
     "uwaga": "Names with a capital in the middle break. When you want to touch ONLY the first letter: <code>s[:1].upper() + s[1:]</code>."
    }
   ]
  },
  "sens": "Use it for single words and sentences typed carelessly, e.g. \"lONDON\" → \"London\". Thanks to it one category does not appear in the data in several spellings."
 },
 "metoda-metody-czyszczenia-i-transformacji-tekstu-7": {
  "_nazwy": {
   "tekst": "text",
   "jan": "john",
   "KOWALSKI": "SMITH",
   "Jan": "John",
   "Kowalski": "Smith"
  },
  "regula": "swapcase() turns the letter case the other way round: lowercase to uppercase, uppercase to lowercase.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "text"
    },
    {
     "etykieta": "method"
    }
   ],
   "dane": "_s, _m = \"{S}\", '''{M}'''\nif not _m.endswith('()'):\n    _o = 'Without parentheses the method is NOT executed — print shows the function itself (&lt;built-in method …&gt;). Add <code>()</code>.'\nelse:\n    _w = eval(repr(_s) + '.' + _m)\n    _op = {'lower()': 'all lowercase', 'upper()': 'all UPPERCASE', 'title()': 'Every Word Capitalised', 'capitalize()': 'only the first letter of the whole text capital, THE REST LOWERCASE', 'swapcase()': 'every letter the other way round'}[_m]\n    _o = f'<code>{_m}</code> — {_op} → {_w!r}. It returns a NEW text; the original is unchanged.'\n    if _m == 'title()' and \"'\" in _s:\n        _o += ' After an apostrophe title() also gives a capital letter (\"It\\'S\") — it is not suited to texts with apostrophes.'\n    elif _m == 'capitalize()' and _s != _s.lower():\n        _o += ' Capitals in the middle (surnames, abbreviations, iPhone) were lowered.'\n    elif _m == 'swapcase()' and _s[:1].isupper():\n        _o += ' A correctly written text became \"reversed\" — swapcase fixes nothing, it only swaps.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "breaks correct text",
     "uwaga": "\"John Smith\" → \"jOHN sMITH\". swapcase does not \"fix\" letter case — use lower() / title() to unify it."
    },
    {
     "etykieta": "without parentheses",
     "uwaga": "Without <code>()</code> the method is not executed."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    ".str.lower() in pandas"
   ]
  ],
  "sens": "Rarely needed in data analysis. It mostly helps with text typed with Caps Lock on, when the case of every letter is reversed."
 },
 "metoda-metody-czyszczenia-i-transformacji-tekstu-3": {
  "_nazwy": {
   "tekst": "text",
   "Raport": "Report"
  },
  "nazwa": "replace(old, new)",
  "regula": "text.replace(old, new) swaps ALL occurrences of a fragment for a new one (optionally only the first n).",
  "sens": "Typical in Polish (and other European) data: the decimal comma has to become a dot before <code>float()</code> understands the number.",
  "opis": "<p><code>count</code> (third, optional) — at most this many replacements, counting from the left (default −1 = all).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "old"
    },
    null
   ],
   "dane": "_old, _n = {OLD}, {N}\n_ile = tekst.count(_old)\n_zm = _ile if _n < 0 else min(_n, _ile)\nif _ile == 0:\n    _o = f'{_old!r} does not occur in the text → the text is unchanged, no error. Check the character (a hyphen \"-\" and an en dash \"–\" are different characters).'\nelif _n == 0:\n    _o = 'count = 0 → zero replacements.'\nelse:\n    _o = f'Replaced {_zm} of {_ile} occurrences of {_old!r}' + (' (count limits replacements from the LEFT).' if _zm < _ile else ' (all of them).')\n    if _old.islower() and _old.upper() in tekst:\n        _o += f' Letter case matters: {_old.upper()!r} stayed — and the replacement also hits the middle of words.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "\"r\" — letter case",
     "uwaga": "It replaces only the lowercase \"r\", also in the middle of a word: \"Repo_t\". replace knows neither words nor letter case."
    },
    {
     "etykieta": "a different character (–)",
     "uwaga": "An en dash \"–\" looks like a hyphen, but it is a different character — nothing was replaced, no error."
    },
    {
     "etykieta": "count = 1",
     "uwaga": "The third argument limits the number of replacements from the left: only the first hyphen."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    ".str.replace() in pandas"
   ]
  ]
 },
 "metoda-metody-czyszczenia-i-transformacji-tekstu-4": {
  "_nazwy": {
   "wynik": "result"
  },
  "regula": "startswith(x) / endswith(x) check whether a string starts / ends with a given phrase — the answer is True/False.",
  "inne_kody": [
   {
    "opis": "another example — adds: lower"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "method"
    },
    {
     "etykieta": "phrase"
    }
   ],
   "dane": "_m, _x = '{M}', '''{X}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'several options are given as a TUPLE (in round brackets), not a list.'\nelse:\n    _o = f'<code>{_m}({_x})</code> → <b>{wynik}</b>. ' + ('Tuple = \"any of them\". ' if _x.startswith('(') else '') + ('Letter case matters — compare after <code>.lower()</code>.' if not wynik and isinstance(eval(_x), str) and getattr('iris-setosa', _m)(eval(_x).lower()) else '')\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "\"iris\" lowercase",
     "uwaga": "\"Iris-Setosa\".startswith(\"iris\") → False. Files .CSV / .csv: <code>name.lower().endswith(\".csv\")</code>."
    },
    {
     "etykieta": "a list instead of a tuple",
     "uwaga": "Several endings at once only as a tuple: <code>endswith((\".csv\", \".txt\"))</code>; a list → TypeError."
    }
   ]
  },
  "dalej": [
   [
    null,
    "x in text"
   ],
   null,
   null,
   [
    null,
    ".str.contains() in pandas"
   ]
  ],
  "sens": "Use them to choose by the beginning or end of a name: only <code>.csv</code> files, only codes starting with \"PL-\". They are easier to read than slicing characters and comparing."
 },
 "dzielenie-i-laczenie-split-join": {
  "title": "Splitting and joining (split & join)",
  "intro": "<p>Two opposite operations: <code>split</code> turns a string into a list, <code>join</code> a list into a string.</p>"
 },
 "metoda-dzielenie-i-laczenie-split-join-1": {
  "_nazwy": {
   "tekst": "text",
   "wynik": "result",
   "dane": "data",
   "raport": "report",
   "ala": "the",
   "ma": "big",
   "kota": "cat",
   "Kraków": "Leeds"
  },
  "regula": "text.split(sep) cuts a string where the separator is and gives a LIST of pieces — e.g. a CSV line \"Anna;30;Leeds\" into three fields.",
  "opis": "<p><code>sep</code> — where to cut (none = on any whitespace); <code>maxsplit</code> — at most this many cuts, from the left.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "text"
    },
    {
     "opcje": [
      null,
      null,
      null,
      [
       "— (whitespace)"
      ]
     ]
    },
    null
   ],
   "dane": "_t, _sep = tekst, {SEP}\nif _blad:\n    _rys = {'bez_rysunku': True, 'rzedy': [], 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'the separator cannot be an empty text.'}\nelse:\n    _c = wynik\n    if _sep is not None and '' in _c:\n        _o = f'Between neighbouring separators {_sep!r} EMPTY pieces appear (\\'\\'). ' + ('With spaces <code>split()</code> without an argument helps — it treats several spaces as one.' if _sep == ' ' else 'In real data this is usually a missing field.')\n    elif len(_c) == 1:\n        _o = f'The separator {_sep!r} is not in the text → a list with ONE element (the whole text), no error.'\n    else:\n        _o = f'{len(_c)} pieces — the separator disappears from the result.' + (' maxsplit=1 → at most one cut, the rest stays together.' if '{MS}' else '') + (' Without an argument split cuts on any number of whitespace characters.' if _sep is None else '')\n    _rys = {'rzedy': [{'etykieta': f'{len(_c)} parts', 'komorki': [repr(x) for x in _c], 'grupy': list(range(len(_c))), 'zle': [i for i, x in enumerate(_c) if x == '']}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "split(\" \") and several spaces",
     "uwaga": "With double spaces split(\" \") makes empty pieces. <code>split()</code> without an argument skips them."
    },
    {
     "etykieta": "an empty field ;;",
     "uwaga": "Two semicolons next to each other → an empty text in the middle of the list. int() on that field gives ValueError."
    },
    {
     "etykieta": "no separator",
     "uwaga": "You cut a path on \";\" — it is not there, so you get a list with one element and unpacking <code>a, b = …</code> crashes."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    ".str.split() in pandas"
   ],
   null
  ]
 },
 "metoda-py-rsplit": {
  "_nazwy": {
   "tekst": "text",
   "wynik": "result",
   "raport": "report",
   "dane": "data"
  },
  "nazwa": "text.rsplit(sep, maxsplit)  /  partition",
  "regula": "text.rsplit(sep, maxsplit=1) cuts a string from the RIGHT side.",
  "sens": "It is most often used to separate the extension from a file name — it works even when the name itself has dots. The same method as <code>split</code>, it just counts the cuts from the end — the difference shows only with <code>maxsplit</code>. When you always want exactly 3 parts (before, separator, after), use <code>rpartition</code>.",
  "opis": "<p><code>maxsplit</code> — how many cuts, counting from the right (without it rsplit = split); <code>partition(sep)</code> / <code>rpartition(sep)</code> — always a tuple of 3 parts: before, separator, after.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "text"
    },
    {
     "etykieta": "method"
    }
   ],
   "dane": "_c = list(wynik)\n_m = '''{M}'''\nif _m.startswith('rpartition'): _o = f'rpartition always gives 3 parts (before, separator, after): {tuple(_c)!r}.' + (' No dot → two empty texts at the start.' if _c[0] == '' else '')\nelif len(_c) == 1: _o = '<span class=\"zle\">1 piece</span> — there is no separator, you get the whole text in a list. Unpacking into 2 variables gives ValueError.'\nelif len(_c) == 2: _o = f'2 pieces: name {_c[0]!r} and extension {_c[1]!r}.' + (' <span class=\"zle\">Cut at the first dot</span> — the extension is wrong.' if '.' in _c[1] else '')\nelse: _o = f'<span class=\"zle\">{len(_c)} pieces</span> — without maxsplit it cuts at every dot.'\n_rys = {'rzedy': [{'etykieta': f'{len(_c)} parts', 'komorki': [repr(x) for x in _c], 'grupy': list(range(len(_c))), 'zle': [i for i, x in enumerate(_c) if x == '']}], 'opis': _o, 'porownaj': {'pieces': len(_c), 'characters in piece 1': len(_c[0])}}",
   "pulapki": [
    {
     "etykieta": "split instead of rsplit",
     "uwaga": "<code>split(\".\", maxsplit=1)</code> cuts at the FIRST dot: the name is only 'report', and the \"extension\" is 'final.v2.csv'."
    },
    {
     "etykieta": "rsplit without maxsplit",
     "uwaga": "Without <code>maxsplit</code> rsplit cuts at EVERY dot — the result is the same as split, 4 pieces instead of 2."
    },
    {
     "etykieta": "a file without a dot",
     "uwaga": "'README' has no dot → a list with 1 element; <code>name, ext = …</code> ends with ValueError. <code>rpartition</code> always gives 3 parts: ('', '', 'README')."
    }
   ]
  }
 },
 "metoda-dzielenie-i-laczenie-split-join-2": {
  "_nazwy": {
   "czesci": "parts",
   "dane": "data",
   "raport": "report"
  },
  "nazwa": "join(list)",
  "regula": "\"sep\".join(list) glues a list of STRINGS into one text, putting the separator BETWEEN the elements — the reverse of split.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "parts"
    },
    null
   ],
   "dane": "_t, _s = '''{L}''', '''{SEP}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'join glues only TEXTS. Convert numbers first: <code>\";\".join(str(x) for x in row)</code>.'\nelif _t.startswith('\"'):\n    _o = 'A text is a collection of letters — the separator went between EVERY letter.'\nelse:\n    _o = f'The separator {_s!r} goes only BETWEEN elements — not at the start and not at the end.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "numbers in the list",
     "uwaga": "join does not turn numbers into text → TypeError. Fix: <code>\";\".join(map(str, row))</code>."
    },
    {
     "etykieta": "join on a text",
     "uwaga": "A text on its own falls apart into letters: \"a | b | c\". join wants a LIST of strings."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "+ (gluing)"
   ]
  ],
  "sens": "Use it when a list should become one string: a line of a CSV file, a list of cities separated by commas, a sentence made of words."
 },
 "testowanie-zawartosci-napisu": {
  "title": "Comparing and checking text",
  "intro": "<p>Checking what a string contains and how it compares with another one — without changing it. The <code>is...()</code> methods return <code>True</code> / <code>False</code> about the kind of characters (useful for data validation). The plain test for a fragment (<code>in</code>) is in <strong>Operations on sequences</strong>.</p>"
 },
 "metoda-podstawowe-operacje-i-dlugosc-4": {
  "_nazwy": {
   "kot": "cat",
   "kotek": "cats",
   "Łódź": "Zürich"
  },
  "regula": "< and > compare strings \"dictionary style\", character by character by Unicode codes — capital letters are \"smaller\" than lowercase ones.",
  "sens": "In practice it helps when sorting names and comparing dates written as text: <code>'2024-03-15' &lt; '2024-04-01'</code> works correctly, because the year-month-day notation has a fixed length.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "comparison"
    }
   ],
   "dane": "_t = '''{X}'''\n_w = eval(_t)\n_a, _b = [eval(x) for x in _t.split(' < ')]\nif isinstance(_a, int):\n    _o = f'Numbers compare by value: {_t} → <b>{_w}</b>.'\nelse:\n    _i = next((i for i, (p, q) in enumerate(zip(_a, _b)) if p != q), None)\n    if _i is None:\n        _o = f'One text is the start of the other — the shorter one is \"smaller\" → <b>{_w}</b>.'\n    else:\n        _o = f'The first DIFFERENT character decides: {_a[_i]!r} (code {ord(_a[_i])}) vs {_b[_i]!r} (code {ord(_b[_i])}) → <b>{_w}</b>.'\n        if _a[_i].isupper() != _b[_i].isupper():\n            _o += ' Capital letters have smaller codes than lowercase ones.'\n        elif _a[_i].isdigit():\n            _o += ' Numbers in text compare digit by digit — first <code>int()</code>.'\n        elif ord(_a[_i]) > 127 or ord(_b[_i]) > 127:\n            _o += ' Non-English letters have codes larger than \"z\" — plain sorting puts <code>Łódź</code> after <code>Zabrze</code>.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "\"Zebra\" < \"apple\"",
     "uwaga": "A capital Z has a smaller code than a lowercase a → True. When sorting names, unify the letters: <code>key=str.lower</code>."
    },
    {
     "etykieta": "\"10\" < \"9\"",
     "uwaga": "Texts with numbers compare character by character: \"1\" &lt; \"9\". Numbers from a file first need <code>int()</code>."
    },
    {
     "etykieta": "accented letters",
     "uwaga": "<code>\"Łódź\" &lt; \"Zabrze\"</code> → False: \"ü\" has code 252, \"a\" — 97, so it lands after the whole basic alphabet. Plain comparison knows no national alphabet."
    }
   ]
  },
  "dalej": [
   [
    null,
    "comparing numbers"
   ],
   null,
   null,
   null
  ]
 },
 "metoda-testowanie-zawartosci-napisu-2": {
  "_nazwy": {
   "Łódź": "Zürich",
   "jan_k": "john_k"
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "method"
    },
    {
     "etykieta": "text"
    }
   ],
   "dane": "_m, _x = '{M}', {X}\n_w = getattr(_x, _m)()\n_co = {'isdigit': 'digits only', 'isalpha': 'letters only', 'isalnum': 'letters and/or digits only', 'isspace': 'whitespace only'}[_m]\nif _x == '':\n    _o = f'An empty text → always <b>False</b> (there is nothing in it to be \"only\" anything). Check for empty with <code>if not s</code>.'\nelse:\n    _o = f'{_x!r}.{_m}() → <b>{_w}</b>: it asks whether these are {_co}. '\n    if not _w:\n        _zly = next(c for c in _x if not getattr(c, _m)())\n        _o += f'The character {_zly!r} spoils it.' + (' A minus and a dot are not digits — \"-5\" and \"3.14\" will not pass isdigit, although float() accepts them.' if _m == 'isdigit' and _zly in '-.' else '')\n    elif _m == 'isalpha' and any(ord(c) > 127 for c in _x):\n        _o += 'Non-English letters count too.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "\"-5\"",
     "uwaga": "A minus is not a digit → False, although <code>int(\"-5\")</code> works. Check negative numbers / fractions with <code>try: float(x)</code>."
    },
    {
     "etykieta": "\"3.14\"",
     "uwaga": "A dot is not a digit → False."
    },
    {
     "etykieta": "empty text",
     "uwaga": "\"\".isdigit() → False — an empty field from a file will not pass the test (and that is good: int(\"\") would raise an error)."
    }
   ]
  },
  "regula": "text.isdigit() tells you whether a string consists ONLY of digits — a check before int().",
  "sens": "Use it to check fields that should contain digits only, e.g. a customer number or a quantity typed into a form. A bad value then does not stop the program at <code>int()</code>."
 },
 "metoda-testowanie-zawartosci-napisu-3": {
  "_nazwy": {
   "Łódź": "Zürich",
   "jan_k": "john_k"
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "method"
    },
    {
     "etykieta": "text"
    }
   ],
   "dane": "_m, _x = '{M}', {X}\n_w = getattr(_x, _m)()\n_co = {'isdigit': 'digits only', 'isalpha': 'letters only', 'isalnum': 'letters and/or digits only', 'isspace': 'whitespace only'}[_m]\nif _x == '':\n    _o = f'An empty text → always <b>False</b> (there is nothing in it to be \"only\" anything). Check for empty with <code>if not s</code>.'\nelse:\n    _o = f'{_x!r}.{_m}() → <b>{_w}</b>: it asks whether these are {_co}. '\n    if not _w:\n        _zly = next(c for c in _x if not getattr(c, _m)())\n        _o += f'The character {_zly!r} spoils it.' + (' A minus and a dot are not digits — \"-5\" and \"3.14\" will not pass isdigit, although float() accepts them.' if _m == 'isdigit' and _zly in '-.' else '')\n    elif _m == 'isalpha' and any(ord(c) > 127 for c in _x):\n        _o += 'Non-English letters count too.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a space spoils it",
     "uwaga": "\"Anna Maria\" has a space → False. Two-part names cannot be checked like this — remove the space: <code>s.replace(\" \", \"\").isalpha()</code>."
    },
    {
     "etykieta": "empty text",
     "uwaga": "\"\".isalpha() → False."
    }
   ]
  },
  "regula": "isalpha() answers True when the text consists only of letters.",
  "sens": "Use it to catch digits and symbols where there should be only a word, e.g. in a city or country code column. Letters with accents count too."
 },
 "metoda-testowanie-zawartosci-napisu-4": {
  "_nazwy": {
   "Łódź": "Zürich",
   "jan_k": "john_k"
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "method"
    },
    {
     "etykieta": "text"
    }
   ],
   "dane": "_m, _x = '{M}', {X}\n_w = getattr(_x, _m)()\n_co = {'isdigit': 'digits only', 'isalpha': 'letters only', 'isalnum': 'letters and/or digits only', 'isspace': 'whitespace only'}[_m]\nif _x == '':\n    _o = f'An empty text → always <b>False</b> (there is nothing in it to be \"only\" anything). Check for empty with <code>if not s</code>.'\nelse:\n    _o = f'{_x!r}.{_m}() → <b>{_w}</b>: it asks whether these are {_co}. '\n    if not _w:\n        _zly = next(c for c in _x if not getattr(c, _m)())\n        _o += f'The character {_zly!r} spoils it.' + (' A minus and a dot are not digits — \"-5\" and \"3.14\" will not pass isdigit, although float() accepts them.' if _m == 'isdigit' and _zly in '-.' else '')\n    elif _m == 'isalpha' and any(ord(c) > 127 for c in _x):\n        _o += 'Non-English letters count too.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "underscore",
     "uwaga": "\"john_k\" → False: _ is a special character, although it is allowed in variable names."
    },
    {
     "etykieta": "a fraction",
     "uwaga": "\"3.14\" → False because of the dot."
    }
   ]
  },
  "regula": "isalnum() answers True when the text has only letters and/or digits — no spaces or special characters.",
  "sens": "Use it to check logins, product codes and serial numbers that must not contain spaces or special characters."
 },
 "metoda-testowanie-zawartosci-napisu-5": {
  "_nazwy": {
   "Łódź": "Zürich",
   "jan_k": "john_k"
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "method"
    },
    {
     "etykieta": "text"
    }
   ],
   "dane": "_m, _x = '{M}', {X}\n_w = getattr(_x, _m)()\n_co = {'isdigit': 'digits only', 'isalpha': 'letters only', 'isalnum': 'letters and/or digits only', 'isspace': 'whitespace only'}[_m]\nif _x == '':\n    _o = f'An empty text → always <b>False</b> (there is nothing in it to be \"only\" anything). Check for empty with <code>if not s</code>.'\nelse:\n    _o = f'{_x!r}.{_m}() → <b>{_w}</b>: it asks whether these are {_co}. '\n    if not _w:\n        _zly = next(c for c in _x if not getattr(c, _m)())\n        _o += f'The character {_zly!r} spoils it.' + (' A minus and a dot are not digits — \"-5\" and \"3.14\" will not pass isdigit, although float() accepts them.' if _m == 'isdigit' and _zly in '-.' else '')\n    elif _m == 'isalpha' and any(ord(c) > 127 for c in _x):\n        _o += 'Non-English letters count too.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "empty text → False",
     "uwaga": "\"\".isspace() → False, although the field is empty. Empty OR only spaces: <code>s.strip() == \"\"</code>."
    },
    {
     "etykieta": "\\t and \\n too",
     "uwaga": "A tab and a newline are whitespace too → True."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "isna() in pandas"
   ]
  ],
  "regula": "isspace() answers True when the text is only \"empty\" characters: spaces, tabs, newlines.",
  "inne_kody": [
   {
    "opis": "another example — adds: repr"
   }
  ],
  "sens": "Use it to find fields that look filled in but hold only spaces. Such values are not counted as missing, so they are easy to overlook."
 },
 "metoda-testowanie-zawartosci-napisu-6": {
  "_nazwy": {
   "poz": "pos"
  },
  "nazwa": "find(substring)",
  "regula": "text.find(x) returns the position number of the first occurrence of the fragment x, and −1 when it is not there.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "method"
    },
    {
     "etykieta": "searched for"
    }
   ],
   "dane": "_m, _x = '{M}', {X}\n_p = email.find(_x)\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + f'<code>index</code> raises an error when {_x!r} is missing. <code>find</code> would return −1.'\nelif _p == -1:\n    _o = f'No {_x!r} → find returns <b>−1</b>, and −1 is also a valid index (the last character)! <code>email[:-1]</code> cut off \"m\" with no error at all. Check <code>if poz != -1</code>.'\nelse:\n    _o = f'{_x!r} is at position <b>{_p}</b> (counted from 0); <code>email[:{_p}]</code> is everything before it.'\n_rys = {'rzedy': [{'etykieta': 'email', 'komorki': list(email), 'podswietl': [_p] if _p >= 0 else [], 'zle': [len(email) - 1] if _p == -1 and not _blad else [], 'indeksy': True}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "−1 as an index",
     "uwaga": "There is no \"!\" → pos = −1, and <code>email[:-1]</code> silently cuts off the last character. A common, invisible bug."
    },
    {
     "etykieta": "index instead of find",
     "uwaga": "index raises ValueError when the fragment is missing — sometimes an error is better than −1."
    }
   ]
  },
  "dalej": [
   [
    null,
    "x in text"
   ],
   null,
   null,
   null,
   [
    null,
    "re — patterns (regex)"
   ]
  ],
  "sens": "Use it when you want to cut text at some character, e.g. take the user name before <code>@</code>. When you only ask \"is it there?\", <code>in</code> is enough."
 },
 "metoda-py-re": {
  "_nazwy": {
   "tekst": "text",
   "wzor": "pattern",
   "wynik": "result",
   "Zamówienie": "Order",
   "szt": "pcs",
   "po": "at",
   "zł": "PLN",
   "kod": "ref"
  },
  "nazwa": "re.search / re.findall / re.sub (patterns)",
  "regula": "The re module searches text for a PATTERN instead of a specific string — e.g. \"any digits\" (\\d+) or \"one or more spaces\" (\\s+).",
  "sens": "It can find, extract or replace such places. A pattern is written as a raw string <code>r\"…\"</code> (then <code>\\d</code> is not treated as a Python special character). The most common building blocks: <code>\\d</code> a digit, <code>\\s</code> whitespace, <code>\\w</code> a letter, digit or <code>_</code>, <code>+</code> \"one or more\", <code>?</code> \"optional\", <code>.</code> any character (a dot is written <code>\\.</code>). In pandas the same patterns are accepted by <code>.str.contains</code>, <code>.str.extract</code> and <code>.str.replace(…, regex=True)</code>.",
  "opis": "<p><code>re.findall(pattern, text)</code> — a list of all matches; <code>re.search</code> — the first match or None; <code>re.fullmatch</code> — whether the whole text matches (validation); <code>re.sub(pattern, new, text)</code> — replacing; <code>flags=re.IGNORECASE</code> — ignore letter case.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "text"
    },
    {
     "etykieta": "pattern"
    },
    {
     "etykieta": "function"
    }
   ],
   "dane": "_f = '''{F}'''\nif _f.startswith('re.findall'):\n    _o = f'findall: {len(wynik)} matches {wynik!r}.' + (' <span class=\"zle\">Empty texts</span> — the pattern has a group ( ), so findall returns only its content.' if '(' in wzor and '(?:' not in wzor else '') + (' Nothing matches → an empty list, no error.' if not wynik else '')\nelif _f.startswith('re.sub'): _o = f'sub: every match replaced with #: {wynik!r}.'\nelif wynik is None: _o = ('<span class=\"zle\">None</span> — ' + ('fullmatch: the pattern does not cover the WHOLE text.' if 'fullmatch' in _f else 'no match.') + ' Before .group() check <code>if wynik:</code>, otherwise AttributeError.')\nelse: _o = f'Match: the first match {wynik.group()!r} at positions {wynik.start()}–{wynik.end()}.' + (' The whole text matches — good for validating fields.' if 'fullmatch' in _f else ' Further matches skipped.')\n_rys = {'bez_rysunku': True, 'opis': _o, 'porownaj': {'matches': (wynik.count('#') if isinstance(wynik, str) else len(wynik) if isinstance(wynik, list) else int(wynik is not None))}}",
   "pulapki": [
    {
     "etykieta": "a group ( ) in findall",
     "uwaga": "A pattern with the parenthesis <code>(\\.\\d+)?</code> is a GROUP — findall then returns the group alone, not the whole match: ['', '', '.50']. Whole numbers: a non-capturing group <code>(?:\\.\\d+)?</code>."
    },
    {
     "etykieta": "search = only the first",
     "uwaga": "search returns a Match object with the FIRST match (17) and skips the rest. The match text: <code>.group()</code>; all matches: findall."
    },
    {
     "etykieta": "fullmatch on a sentence",
     "uwaga": "fullmatch requires the pattern to match the WHOLE text — on a sentence it gives None. It is a tool for validating fields (e.g. whether a code is digits only)."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "replace (no pattern)"
   ],
   null
  ]
 },
 "nowoczesne-formatowanie-f-stringi": {
  "title": "F-strings: formatting",
  "intro": "<p>An f-string is a string with the letter <code>f</code> before the quote: <code>f\"...\"</code>. In the braces <code>{}</code> you put variables and calculations straight into the text, and after a colon you add a format. The handiest way to build readable reports.</p>"
 },
 "metoda-nowoczesne-formatowanie-f-stringi-1": {
  "_nazwy": {
   "nazwa": "name",
   "liczba": "count",
   "Gatunek": "Species",
   "próbek": "samples",
   "Połowa": "Half"
  },
  "regula": "f\"…{x}…\" puts the value of a variable (or the result of a calculation) straight into the text — the letter f before the quote, values in braces.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "text"
    }
   ],
   "dane": "_f = '''{F}'''\nif not _f.startswith('f'):\n    _o = 'Without the letter <b>f</b> before the quote the braces are plain text — Python inserts nothing and raises no error.'\nelif '{{' in _f:\n    _o = 'Double braces <code>{{ }}</code> are the way to get LITERAL braces in an f-string — nothing inside is computed.'\nelif '=}' in _f:\n    _o = '<code>{liczba=}</code> prints the name and the value — handy for checking what is in a variable.'\nelif '/' in _f:\n    _o = 'Braces can hold a whole expression — it is computed before inserting (75.0, because <code>/</code> gives a float).'\nelse:\n    _o = 'Values from braces are inserted into the text — the type does not matter, <code>str()</code> is not needed.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "no letter f",
     "uwaga": "Without f you literally get \"Species: {name}\" — easy to miss, because there is no error."
    },
    {
     "etykieta": "literal braces",
     "uwaga": "Want to print the braces themselves? Double them: <code>f\"{{nazwa}}\"</code> → {name}."
    }
   ]
  },
  "sens": "It is the handiest way to make messages, chart titles and file names with numbers inside. You do not have to turn numbers into text or glue pieces with a plus."
 },
 "metoda-nowoczesne-formatowanie-f-stringi-2": {
  "regula": "{x!r} inserts the value \"as in code\" — with quotes, so you can see spaces and that it is text.",
  "sterowanie": {
   "dane": "_t = '''{X}'''\nif isinstance(x, str) and x != x.strip():\n    _o = 'A plain <code>{x}</code> hides the space at the end — <code>{x!r}</code> shows it in quotes. Hence \"Iris \" ≠ \"Iris\" in a comparison.'\nelif isinstance(x, str) and x.replace('.', '', 1).isdigit():\n    _o = 'Without !r the text \"42\" and the number 42 look identical. <code>!r</code> adds quotes → you can see right away that it is text.'\nelif x is None:\n    _o = 'None in an f-string is the string \"None\" — !r changes nothing here, but you will not confuse it with the text \"None\" (it would be in quotes).'\nelse:\n    _o = '<code>!r</code> shows the value the way you would write it in code: text in quotes, a number without.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a space at the end",
     "uwaga": "\"Iris \" looks like \"Iris\", but it has a space — !r reveals it. Clean with <code>strip()</code>."
    },
    {
     "etykieta": "\"42\" vs 42",
     "uwaga": "A text and a number print the same; !r shows the difference."
    }
   ]
  },
  "sens": "Use it when hunting errors in data: when two strings look the same but are not equal, <code>!r</code> shows a hidden space or that a \"number\" is text."
 },
 "metoda-nowoczesne-formatowanie-f-stringi-3": {
  "_nazwy": {
   "wartosc": "value"
  },
  "regula": "{x:.2f} shows a number with exactly 2 decimal places (it rounds only for display, the value stays unchanged).",
  "opis": "<p>Pattern: <code>{value:.<i>N</i>f}</code> — <i>N</i> = the number of decimal places; <code>.0f</code> = no fractional part.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "value"
    },
    {
     "etykieta": "digits"
    },
    {
     "etykieta": "type"
    }
   ],
   "dane": "_odm = lambda n, a1, a2, a5: a1 if n == 1 else (a2 if n % 10 in (2, 3, 4) and n % 100 not in (12, 13, 14) else a5)\n_x, _n, _t = {X}, {N}, '{T}'\n_mc = str(_n) + ' ' + _odm(_n, 'place', 'places', 'places')\n_baza = {'f': f'.{_n}f — exactly {_mc} after the decimal point', '%': f'.{_n}% — multiplies by 100, {_mc} after the decimal point and adds %', 'e': f'.{_n}e — scientific notation, {_mc} after the decimal point', 'g': f'.{_n}g — {_n} {_odm(_n, \"significant digit\", \"significant digits\", \"significant digits\")}, picks the notation itself'}[_t]\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'number formatting works only on numbers — the text \"0.92\" first needs <code>float()</code>.'\nelse:\n    _w = format(_x, '.' + str(_n) + _t)\n    _o = f'<code>{_baza}</code> → {_w!r}. '\n    if _t == 'f' and _x == 2.675 and _n == 2:\n        _o += 'It came out 2.67, not 2.68: 2.675 is stored in memory as 2.67499999… For money: <code>decimal</code> or cents in an int.'\n    elif _t == 'f' and _n == 0 and _x == 0.5:\n        _o += 'An exact half goes to the EVEN number: 0.5 → 0 (just like round).'\n    elif _t == '%' and _x > 1:\n        _o += f'The number was already in percent — % multiplied it by 100 once more. Give % a FRACTION ({_x / 100:g}).'\n    elif _t == 'e':\n        _m, _p = _w.split('e')\n        _o += f'Read: {_m} × 10^{int(_p)} — \"e{_p}\" means {\"moving the decimal point left\" if int(_p) < 0 else \"moving the decimal point right\"} by {abs(int(_p))}.'\n    elif _t == 'g' and 'e' in _w:\n        _o += f'Too few digits for the integer part of {_x} → g switches to scientific notation.'\n    elif _t == 'g' and _w != format(_x, '#.' + str(_n) + 'g'):\n        _o += 'g does not add trailing zeros — in a table with an equal number of places <code>.f</code> is better.'\n    _o = _o.rstrip() + ' Only the LOOK changes — the number in the variable stays the same.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "2.675 → 2.67",
     "uwaga": "Rounding \"up\" does not always work: 2.675 is stored in memory slightly below. With money, count in cents (int) or use the <code>decimal</code> module."
    },
    {
     "etykieta": "the text \"0.92\"",
     "uwaga": "<code>:.2f</code> on a text → ValueError. A value from a file first needs <code>float()</code>."
    },
    {
     "etykieta": "0.5 with .0f → 0",
     "uwaga": "Halves go to the even number: <code>f\"{0.5:.0f}\"</code> = \"0\", <code>f\"{1.5:.0f}\"</code> = \"2\"."
    }
   ]
  }
 },
 "metoda-nowoczesne-formatowanie-f-stringi-4": {
  "_nazwy": {
   "wartosc": "value"
  },
  "regula": "{x:.1%} shows a fraction as a percentage: multiplies by 100, rounds to the given number of places and adds \"%\".",
  "opis": "<p>Pattern: <code>{fraction:.<i>N</i>%}</code> — <i>N</i> = decimal places, already in percent.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "value"
    },
    {
     "etykieta": "digits"
    },
    {
     "etykieta": "type"
    }
   ],
   "dane": "_odm = lambda n, a1, a2, a5: a1 if n == 1 else (a2 if n % 10 in (2, 3, 4) and n % 100 not in (12, 13, 14) else a5)\n_x, _n, _t = {X}, {N}, '{T}'\n_mc = str(_n) + ' ' + _odm(_n, 'place', 'places', 'places')\n_baza = {'f': f'.{_n}f — exactly {_mc} after the decimal point', '%': f'.{_n}% — multiplies by 100, {_mc} after the decimal point and adds %', 'e': f'.{_n}e — scientific notation, {_mc} after the decimal point', 'g': f'.{_n}g — {_n} {_odm(_n, \"significant digit\", \"significant digits\", \"significant digits\")}, picks the notation itself'}[_t]\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'number formatting works only on numbers — the text \"0.92\" first needs <code>float()</code>.'\nelse:\n    _w = format(_x, '.' + str(_n) + _t)\n    _o = f'<code>{_baza}</code> → {_w!r}. '\n    if _t == 'f' and _x == 2.675 and _n == 2:\n        _o += 'It came out 2.67, not 2.68: 2.675 is stored in memory as 2.67499999… For money: <code>decimal</code> or cents in an int.'\n    elif _t == 'f' and _n == 0 and _x == 0.5:\n        _o += 'An exact half goes to the EVEN number: 0.5 → 0 (just like round).'\n    elif _t == '%' and _x > 1:\n        _o += f'The number was already in percent — % multiplied it by 100 once more. Give % a FRACTION ({_x / 100:g}).'\n    elif _t == 'e':\n        _m, _p = _w.split('e')\n        _o += f'Read: {_m} × 10^{int(_p)} — \"e{_p}\" means {\"moving the decimal point left\" if int(_p) < 0 else \"moving the decimal point right\"} by {abs(int(_p))}.'\n    elif _t == 'g' and 'e' in _w:\n        _o += f'Too few digits for the integer part of {_x} → g switches to scientific notation.'\n    elif _t == 'g' and _w != format(_x, '#.' + str(_n) + 'g'):\n        _o += 'g does not add trailing zeros — in a table with an equal number of places <code>.f</code> is better.'\n    _o = _o.rstrip() + ' Only the LOOK changes — the number in the variable stays the same.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "75 → 7500%",
     "uwaga": "% expects a fraction (0.75). A number already multiplied by 100 comes out 100 times too big."
    },
    {
     "etykieta": "% vs .f",
     "uwaga": "<code>{x:.1f}%</code> does NOT multiply by 100 — it only adds the sign. For a fraction use <code>:.1%</code>."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "% (remainder — something else!)"
   ],
   null
  ]
 },
 "metoda-nowoczesne-formatowanie-f-stringi-5": {
  "_nazwy": {
   "liczba": "number"
  },
  "regula": "{x:,} inserts a thousands separator (a comma every 3 digits) so that big numbers are readable: 1500000 → 1,500,000.",
  "inne_kody": [
   {
    "opis": "another example — adds: replace"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "number"
    },
    null
   ],
   "dane": "_t, _f = '''{X}''', '''{F}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'the thousands separator works only on numbers — text from a file first needs <code>int()</code> / <code>float()</code>.'\nelse:\n    _w = format(liczba, _f)\n    _o = f'<code>:{_f}</code> → {_w!r}. '\n    if ',' in _f and '.' in _w:\n        _o += 'Note: the comma here is the THOUSANDS separator, and the dot is the decimal one (English notation). For e.g. Polish readers: <code>.replace(\",\", \" \")</code> and then the dot to a comma.'\n    elif _f == '_':\n        _o += 'An underscore instead of a comma — the same way you write long numbers in code: <code>1_500_000</code>.'\n    else:\n        _o += 'A comma every 3 digits from the right. Notation with a space (e.g. Polish): <code>f\"{x:,}\".replace(\",\", \" \")</code>.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "1,234.57 — a comma?",
     "uwaga": "In English notation \"1,234.57\" is one thousand two hundred… — a reader used to the decimal comma may take the comma for a decimal one. For such readers swap the separators."
    },
    {
     "etykieta": "the text \"1500000\"",
     "uwaga": "Number formatting does not work on text → ValueError."
    },
    {
     "etykieta": "float without .2f",
     "uwaga": "<code>{1234.5678:,}</code> → '1,234.5678' — all the digits after the dot stay. Combine with <code>,.2f</code>."
    }
   ]
  },
  "sens": "Use it in reports with large amounts and counts. It changes only how the number looks in print; the number in the variable stays the same."
 },
 "metoda-nowoczesne-formatowanie-f-stringi-9": {
  "_nazwy": {
   "odchylenie": "deviation"
  },
  "regula": "{x:+.2f} always shows the sign (+ or -) and 2 decimal places — for changes and deviations.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "deviation"
    },
    {
     "etykieta": "sign"
    }
   ],
   "dane": "_x, _s = {X}, '''{S}'''\n_w = format(_x, _s + '.2f')\n_o = {'+': 'the sign ALWAYS (+ or −)', '-': 'only the minus (default)', ' ': 'a space instead of the plus — columns of positive and negative numbers line up'}[_s]\n_o = f'<code>:{_s}.2f</code> — {_o} → {_w!r}.'\nif _x < 0 and _w.strip('+- ') == '0.00':\n    _o += ' A small negative number gives \"−0.00\" after rounding — the minus stays. If it bothers you: <code>round(x, 2) + 0.0</code>.'\nelif _x == 0 and _s == '+':\n    _o += ' Zero gets a plus too: \"+0.00\".'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "−0.001 → \"-0.00\"",
     "uwaga": "After rounding to 2 places zero is left, but with a minus sign. In a report \"−0.00 PLN\" looks like an error."
    },
    {
     "etykieta": "zero with a plus",
     "uwaga": "With <code>+</code> zero shows as \"+0.00\"."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "day-to-day change"
   ]
  ],
  "sens": "Use it where the sign is the key information: a price change, a difference from the plan, a correlation. You see at once whether something went up or down."
 },
 "metoda-nowoczesne-formatowanie-f-stringi-8": {
  "_nazwy": {
   "numer": "num"
  },
  "regula": "{n:02d} adds leading zeros up to 2 digits: 3 → 03 — for numbers, months, hours.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "number"
    },
    {
     "etykieta": "width"
    }
   ],
   "dane": "_n, _w = {NR}, {W}\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>d</code> accepts only WHOLE numbers — convert a fraction with <code>int()</code> first, and text too.'\nelse:\n    _s = format(_n, '0' + str(_w) + 'd')\n    _o = f'<code>0{_w}d</code> — an integer padded with zeros on the left to {_w} characters → {_s!r}.' + (' A longer number is not cut — the field widens.' if len(str(_n)) > _w else ' Thanks to this fold_03 sorts before fold_10.')\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "123 with 02d",
     "uwaga": "A too long number is not cut: 123 stays \"123\"."
    },
    {
     "etykieta": "the fraction 3.5",
     "uwaga": "<code>d</code> is a whole number → ValueError for 3.5 (even for 3.0!)."
    },
    {
     "etykieta": "the text \"7\"",
     "uwaga": "A number read as text → ValueError. For text: <code>\"7\".zfill(2)</code>."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "strftime (dates)"
   ],
   null
  ],
  "sens": "Thanks to the zeros, file names and months sort in the right order: <code>02</code> comes before <code>10</code>, while without the zero the text \"10\" goes ahead of \"2\"."
 },
 "metoda-nowoczesne-formatowanie-f-stringi-7": {
  "_nazwy": {
   "wartosc": "value"
  },
  "regula": "{x:.2e} writes a number \"scientifically\": 0.00346 → 3.46e-03, i.e. 3.46 × 10⁻³ — for very small and very large numbers.",
  "opis": "<p>Pattern: <code>{x:.<i>N</i>e}</code> — <i>N</i> = digits after the decimal point in the part before \"e\".</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "value"
    },
    {
     "etykieta": "digits"
    },
    {
     "etykieta": "type"
    }
   ],
   "dane": "_odm = lambda n, a1, a2, a5: a1 if n == 1 else (a2 if n % 10 in (2, 3, 4) and n % 100 not in (12, 13, 14) else a5)\n_x, _n, _t = {X}, {N}, '{T}'\n_mc = str(_n) + ' ' + _odm(_n, 'place', 'places', 'places')\n_baza = {'f': f'.{_n}f — exactly {_mc} after the decimal point', '%': f'.{_n}% — multiplies by 100, {_mc} after the decimal point and adds %', 'e': f'.{_n}e — scientific notation, {_mc} after the decimal point', 'g': f'.{_n}g — {_n} {_odm(_n, \"significant digit\", \"significant digits\", \"significant digits\")}, picks the notation itself'}[_t]\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'number formatting works only on numbers — the text \"0.92\" first needs <code>float()</code>.'\nelse:\n    _w = format(_x, '.' + str(_n) + _t)\n    _o = f'<code>{_baza}</code> → {_w!r}. '\n    if _t == 'f' and _x == 2.675 and _n == 2:\n        _o += 'It came out 2.67, not 2.68: 2.675 is stored in memory as 2.67499999… For money: <code>decimal</code> or cents in an int.'\n    elif _t == 'f' and _n == 0 and _x == 0.5:\n        _o += 'An exact half goes to the EVEN number: 0.5 → 0 (just like round).'\n    elif _t == '%' and _x > 1:\n        _o += f'The number was already in percent — % multiplied it by 100 once more. Give % a FRACTION ({_x / 100:g}).'\n    elif _t == 'e':\n        _m, _p = _w.split('e')\n        _o += f'Read: {_m} × 10^{int(_p)} — \"e{_p}\" means {\"moving the decimal point left\" if int(_p) < 0 else \"moving the decimal point right\"} by {abs(int(_p))}.'\n    elif _t == 'g' and 'e' in _w:\n        _o += f'Too few digits for the integer part of {_x} → g switches to scientific notation.'\n    elif _t == 'g' and _w != format(_x, '#.' + str(_n) + 'g'):\n        _o += 'g does not add trailing zeros — in a table with an equal number of places <code>.f</code> is better.'\n    _o = _o.rstrip() + ' Only the LOOK changes — the number in the variable stays the same.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "e-03 is not subtraction",
     "uwaga": "3.46e-03 = 3.46 × 10⁻³ = 0.00346 (the decimal point moves 3 places to the left). Small model losses are printed this way too."
    },
    {
     "etykieta": "too few digits",
     "uwaga": "With .0e, 1234.5678 leaves only \"1e+03\" — information is lost."
    }
   ]
  }
 },
 "metoda-nowoczesne-formatowanie-f-stringi-10": {
  "_nazwy": {
   "wartosc": "value"
  },
  "regula": "{x:.4g} shows a number with 4 \"significant\" digits and picks the notation itself: plain for normal numbers, scientific for extreme ones.",
  "opis": "<p>Pattern: <code>{x:.<i>N</i>g}</code> — <i>N</i> = the number of significant digits (counted from the first non-zero one).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "value"
    },
    {
     "etykieta": "digits"
    },
    {
     "etykieta": "type"
    }
   ],
   "dane": "_odm = lambda n, a1, a2, a5: a1 if n == 1 else (a2 if n % 10 in (2, 3, 4) and n % 100 not in (12, 13, 14) else a5)\n_x, _n, _t = {X}, {N}, '{T}'\n_mc = str(_n) + ' ' + _odm(_n, 'place', 'places', 'places')\n_baza = {'f': f'.{_n}f — exactly {_mc} after the decimal point', '%': f'.{_n}% — multiplies by 100, {_mc} after the decimal point and adds %', 'e': f'.{_n}e — scientific notation, {_mc} after the decimal point', 'g': f'.{_n}g — {_n} {_odm(_n, \"significant digit\", \"significant digits\", \"significant digits\")}, picks the notation itself'}[_t]\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'number formatting works only on numbers — the text \"0.92\" first needs <code>float()</code>.'\nelse:\n    _w = format(_x, '.' + str(_n) + _t)\n    _o = f'<code>{_baza}</code> → {_w!r}. '\n    if _t == 'f' and _x == 2.675 and _n == 2:\n        _o += 'It came out 2.67, not 2.68: 2.675 is stored in memory as 2.67499999… For money: <code>decimal</code> or cents in an int.'\n    elif _t == 'f' and _n == 0 and _x == 0.5:\n        _o += 'An exact half goes to the EVEN number: 0.5 → 0 (just like round).'\n    elif _t == '%' and _x > 1:\n        _o += f'The number was already in percent — % multiplied it by 100 once more. Give % a FRACTION ({_x / 100:g}).'\n    elif _t == 'e':\n        _m, _p = _w.split('e')\n        _o += f'Read: {_m} × 10^{int(_p)} — \"e{_p}\" means {\"moving the decimal point left\" if int(_p) < 0 else \"moving the decimal point right\"} by {abs(int(_p))}.'\n    elif _t == 'g' and 'e' in _w:\n        _o += f'Too few digits for the integer part of {_x} → g switches to scientific notation.'\n    elif _t == 'g' and _w != format(_x, '#.' + str(_n) + 'g'):\n        _o += 'g does not add trailing zeros — in a table with an equal number of places <code>.f</code> is better.'\n    _o = _o.rstrip() + ' Only the LOOK changes — the number in the variable stays the same.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "suddenly scientific notation",
     "uwaga": "1234.5678 with .2g → \"1.2e+03\": two significant digits do not fit the integer part."
    },
    {
     "etykieta": "trailing zeros cut",
     "uwaga": "2.5 with .4g → \"2.5\", not \"2.500\" — a column of numbers will not line up. For tables: .f."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "{x:>8} (alignment)"
   ]
  ]
 },
 "metoda-nowoczesne-formatowanie-f-stringi-6": {
  "regula": "{x:<12} / {x:>8} / {x:^10} place a value in a field of fixed width: to the left, to the right, centred — columns in a text table.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "alignment",
     "opcje": [
      null,
      null,
      null,
      [
       "— (default)"
      ]
     ]
    },
    {
     "etykieta": "width"
    }
   ],
   "dane": "_a, _w = '''{A}''', {W}\n_o = {'<': 'to the left', '>': 'to the right', '^': 'centred', '': 'default: text to the LEFT, a number to the RIGHT'}[_a]\n_o = f'A field of width {_w}, aligned {_o}.'\nif _w < 8:\n    _o += ' \"Accuracy\" has 8 characters — a too narrow field is NOT cut, it just pushes the column wider.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "default alignment",
     "uwaga": "Without a sign text goes to the left and a number to the right — mixed columns look crooked. State the alignment explicitly."
    },
    {
     "etykieta": "a too narrow field",
     "uwaga": "Width 4 with an 8-character text — nothing is cut, the column gets out of line."
    }
   ]
  },
  "sens": "Use them when you print several rows of results one under another, e.g. a model name and its accuracy. Even columns are easier to compare at a glance."
 },
 "dodawanie-danych-do-listy": {
  "title": "Adding data to a list",
  "intro": "<p>A <strong>list</strong> is an ordered and mutable collection: the elements have an order (index from 0), and the list can be changed in place — add, remove, sort. You create it with square brackets: <code>[1, \"coffee\", 45.0]</code>.</p><p>The choice of method depends on whether you add <em>one</em> object or <em>a whole collection</em>.</p>"
 },
 "metoda-dodawanie-danych-do-listy-1": {
  "_nazwy": {
   "owoce": "fruits",
   "jabłko": "apple",
   "banan": "banana",
   "wiśnia": "cherry",
   "śliwka": "plum"
  },
  "regula": "list.append(x) adds ONE element at the end of the list — it changes this list (and returns nothing).",
  "sens": "The pattern \"empty list → loop → append\" is the simplest way to collect results. A list comprehension writes the same thing shorter.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "operation"
    }
   ],
   "dane": "_op = '''{OP}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('append takes ONE element. Several at once: <code>extend([...])</code>.' if 'append(' in _op else 'extend needs a COLLECTION — add a single number with <code>append</code>.')\n    _rys = {'bez_rysunku': True, 'rzedy': [], 'opis': _o}\nelif owoce is None:\n    _rys = {'bez_rysunku': True, 'rzedy': [], 'opis': '<code>append</code> changes the list in place and returns <b>None</b> — after <code>owoce = owoce.append(...)</code> only None is left, the list is gone.'}\nelse:\n    _k = 'append' if 'append' in _op else 'extend' if 'extend' in _op else '+='\n    _o = {'append': 'adds <b>one</b> element at the end — even a whole list as ONE element (a list in a list).', 'extend': 'adds <b>each element</b> of the collection separately.', '+=': 'on a list works like <code>extend</code> — adds the elements one by one.'}[_k]\n    if 'extend(\"' in _op:\n        _o += ' <span class=\"zle\">A text is a collection of letters</span> — <code>\"wiśnia\"</code> fell apart into characters.'\n    _rys = {'rzedy': [{'etykieta': 'owoce', 'komorki': [str(x) for x in owoce], 'podswietl': list(range(2, len(owoce))), 'indeksy': True}], 'opis': f'<code>{_k}</code> {_o} Length: {len(owoce)}.'}",
   "pulapki": [
    {
     "etykieta": "append(list)",
     "uwaga": "A list added with append becomes ONE element — you get a list in a list (length 3, not 4)."
    },
    {
     "etykieta": "fruits = fruits.append(…)",
     "uwaga": "append returns None. Assigning the result wipes out the list — write just <code>owoce.append(x)</code>."
    },
    {
     "etykieta": "append(a, b)",
     "uwaga": "Two arguments → TypeError. append takes exactly one."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "methods working in place return None"
   ]
  ]
 },
 "metoda-dodawanie-danych-do-listy-2": {
  "_nazwy": {
   "owoce": "fruits",
   "jabłko": "apple",
   "banan": "banana",
   "wiśnia": "cherry",
   "śliwka": "plum"
  },
  "nazwa": "extend(collection)",
  "regula": "list.extend(collection) adds ALL elements of another collection at the end, one by one — it changes the list in place.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "operation"
    }
   ],
   "dane": "_op = '''{OP}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('append takes ONE element. Several at once: <code>extend([...])</code>.' if 'append(' in _op else 'extend needs a COLLECTION — add a single number with <code>append</code>.')\n    _rys = {'bez_rysunku': True, 'rzedy': [], 'opis': _o}\nelif owoce is None:\n    _rys = {'bez_rysunku': True, 'rzedy': [], 'opis': '<code>append</code> changes the list in place and returns <b>None</b> — after <code>owoce = owoce.append(...)</code> only None is left, the list is gone.'}\nelse:\n    _k = 'append' if 'append' in _op else 'extend' if 'extend' in _op else '+='\n    _o = {'append': 'adds <b>one</b> element at the end — even a whole list as ONE element (a list in a list).', 'extend': 'adds <b>each element</b> of the collection separately.', '+=': 'on a list works like <code>extend</code> — adds the elements one by one.'}[_k]\n    if 'extend(\"' in _op:\n        _o += ' <span class=\"zle\">A text is a collection of letters</span> — <code>\"wiśnia\"</code> fell apart into characters.'\n    _rys = {'rzedy': [{'etykieta': 'owoce', 'komorki': [str(x) for x in owoce], 'podswietl': list(range(2, len(owoce))), 'indeksy': True}], 'opis': f'<code>{_k}</code> {_o} Length: {len(owoce)}.'}",
   "pulapki": [
    {
     "etykieta": "extend(\"cherry\")",
     "uwaga": "A text is a collection of letters → 6 separate characters go into the list. A single text is added with <code>append</code>."
    },
    {
     "etykieta": "extend(5)",
     "uwaga": "A number is not a collection → TypeError. A single element: <code>append(5)</code>."
    },
    {
     "etykieta": "+= is the same",
     "uwaga": "<code>owoce += [...]</code> on a list works like extend (it changes the same list)."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "+ and +="
   ],
   [
    null,
    "pd.concat (joining tables)"
   ]
  ],
  "sens": "Use it when data comes in batches, e.g. from successive files, and you want one flat list. <code>append</code> would put the whole batch in as a single element."
 },
 "metoda-dodawanie-danych-do-listy-4": {
  "_nazwy": {
   "kolumny": "columns",
   "metraz": "area",
   "pokoje": "rooms",
   "cena": "price",
   "pietro": "floor"
  },
  "nazwa": "insert(index, value)",
  "regula": "list.insert(i, x) inserts x BEFORE position i — the remaining elements shift to the right.",
  "opis": "<p><code>insert(index, value)</code> — <code>index</code>: before which position to insert (a negative one counts from the end).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "index"
    }
   ],
   "dane": "_i = {I}\n_p = kolumny.index('pietro')\n_o = f'<code>insert({_i}, …)</code> inserts BEFORE the element with index {_i} → <code>pietro</code> lands at position {_p}. '\nif _i >= 3:\n    _o += 'An index outside the list gives no error — the element lands at the END.'\nelif _i == -1:\n    _o += 'A negative one counts from the end, but \"before −1\" is the second-to-last place — NOT the end. To the end: <code>append</code>.'\nelif _i <= -3:\n    _o += 'Too small an index → to the START, with no error.'\nelse:\n    _o += 'The remaining elements shift to the right.'\n_rys = {'rzedy': [{'etykieta': 'kolumny', 'komorki': kolumny, 'podswietl': [_p], 'indeksy': True}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "insert(-1, …)",
     "uwaga": "−1 means \"before the last one\" — the element does not go to the end. <code>append</code> adds at the end."
    },
    {
     "etykieta": "index 10",
     "uwaga": "Too large an index raises no error — the element silently goes to the end."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "negative indices"
   ]
  ]
 },
 "metoda-dodawanie-danych-do-listy-3": {
  "regula": "a + b creates a NEW list by gluing; a += b adds the elements of b to the EXISTING list a (like extend) — the difference shows when the list has a second name.",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "operation"
    }
   ],
   "dane": "_alias, _op = '{KOP}' == 'a', '''{OP}'''\n_mut = _op != 'a = a + [3]'\nif _alias and _mut:\n    _o = f'<code>b = a</code> is THE SAME list under two names — <code>{_op}</code> changes it in place, so b also has 3.'\nelif _alias:\n    _o = '<code>a = a + [3]</code> builds a NEW list and attaches the name a to it — b still points to the old [1, 2].'\nelse:\n    _o = '<code>{KOP}</code> made a separate copy — b does not change, whatever you do with a.'\n_rys = {'rzedy': [{'etykieta': 'a', 'komorki': a, 'podswietl': [len(a) - 1]}, {'etykieta': 'b', 'komorki': b, 'podswietl': [len(b) - 1] if len(b) == 3 else []}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "b = a and +=",
     "uwaga": "b is not a copy — it is a second name for the same list. A change through a shows in b. A copy: <code>a.copy()</code>."
    },
    {
     "etykieta": "a = a + [3]",
     "uwaga": "It looks like +=, but works differently: a new list is created, b stays [1, 2]."
    },
    {
     "etykieta": "copy with .copy()",
     "uwaga": "With <code>b = a.copy()</code> the lists are independent — b stays [1, 2]."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "list() (a copy)"
   ],
   null,
   [
    null,
    "arr.copy() in NumPy"
   ]
  ],
  "sens": "Choose <code>+</code> when the old list must stay untouched, and <code>+=</code> when you keep adding to the same list, e.g. in a loop."
 },
 "usuwanie-danych-z-listy": {
  "title": "Removing data from a list",
  "intro": "<p>Different methods remove <em>by position</em>, <em>by value</em> or everything — note that <code>remove</code> works on a value, not on an index.</p>"
 },
 "metoda-usuwanie-danych-z-listy-1": {
  "_nazwy": {
   "owoce": "fruits",
   "jabłko": "apple",
   "banan": "banana",
   "zwrocone": "returned"
  },
  "regula": "list.pop(i) takes out the element at position i (the last one by default) and RETURNS it — you can use it right away.",
  "opis": "<p><code>pop(i)</code> — <code>i</code>: the position to take out (−1 by default, i.e. the last one).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "operation"
    }
   ],
   "dane": "_op = '''{OP}'''\nif _blad:\n    if 'IndexError' in _blad:\n        _o = 'there is no such position — the list has 3 elements (indices 0–2).'\n    elif 'TypeError' in _blad:\n        _o = 'pop takes a POSITION (a number), not a value. <code>remove(\"banan\")</code> removes by value.'\n    elif 'remove(0)' in _op:\n        _o = 'remove looks for a VALUE, not a position — there is no zero in the list. <code>pop(0)</code> or <code>del owoce[0]</code> removes by position.'\n    else:\n        _o = 'remove did not find this value. Check first: <code>if x in owoce:</code>.'\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _o\nelse:\n    _k = 'remove' if 'remove' in _op else 'pop()' if _op.endswith('pop()') else 'pop(i)'\n    _o = {'pop()': 'removes the <b>last</b> element and <b>returns</b> it.', 'pop(i)': 'removes the element at a <b>position</b> and returns it.', 'remove': 'removes the <b>first</b> occurrence of the <b>value</b> (the second <code>jabłko</code> stayed) and returns None.'}[_k]\n    _o = f'<code>{_op.split(\".\", 1)[1]}</code> {_o}'\n_rys = {'rzedy': [{'etykieta': 'owoce after', 'komorki': owoce, 'indeksy': True}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "pop(5)",
     "uwaga": "A position outside the list → IndexError."
    },
    {
     "etykieta": "pop(\"banana\")",
     "uwaga": "pop does not look for a value — it wants a position number → TypeError. By value: <code>remove</code>."
    },
    {
     "etykieta": "pop(0) — from the start",
     "uwaga": "pop(0) takes the first element. On long lists it is slow (everything shifts) — for queues use <code>collections.deque</code>."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    ".pop() in a dictionary"
   ]
  ]
 },
 "metoda-usuwanie-danych-z-listy-2": {
  "_nazwy": {
   "owoce": "fruits",
   "jabłko": "apple",
   "banan": "banana",
   "zwrocone": "returned"
  },
  "nazwa": "remove(value)",
  "regula": "list.remove(x) removes the FIRST occurrence of the value x (it searches by value, not by number).",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "operation"
    }
   ],
   "dane": "_op = '''{OP}'''\nif _blad:\n    if 'IndexError' in _blad:\n        _o = 'there is no such position — the list has 3 elements (indices 0–2).'\n    elif 'TypeError' in _blad:\n        _o = 'pop takes a POSITION (a number), not a value. <code>remove(\"banan\")</code> removes by value.'\n    elif 'remove(0)' in _op:\n        _o = 'remove looks for a VALUE, not a position — there is no zero in the list. <code>pop(0)</code> or <code>del owoce[0]</code> removes by position.'\n    else:\n        _o = 'remove did not find this value. Check first: <code>if x in owoce:</code>.'\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _o\nelse:\n    _k = 'remove' if 'remove' in _op else 'pop()' if _op.endswith('pop()') else 'pop(i)'\n    _o = {'pop()': 'removes the <b>last</b> element and <b>returns</b> it.', 'pop(i)': 'removes the element at a <b>position</b> and returns it.', 'remove': 'removes the <b>first</b> occurrence of the <b>value</b> (the second <code>jabłko</code> stayed) and returns None.'}[_k]\n    _o = f'<code>{_op.split(\".\", 1)[1]}</code> {_o}'\n_rys = {'rzedy': [{'etykieta': 'owoce after', 'komorki': owoce, 'indeksy': True}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "missing value",
     "uwaga": "\"kiwi\" is not in the list → ValueError."
    },
    {
     "etykieta": "remove(0) is not a position",
     "uwaga": "remove(0) looks for the VALUE 0, not the first element → ValueError."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "discard() in a set"
   ]
  ],
  "sens": "Use it when you know what to remove but not at which position, e.g. crossing a product off a shopping list. When you know the number, use <code>pop(i)</code> or <code>del</code>."
 },
 "metoda-usuwanie-danych-z-listy-3": {
  "_nazwy": {
   "owoce": "fruits",
   "jabłko": "apple",
   "banan": "banana",
   "kopia": "alias"
  },
  "regula": "list.clear() removes all elements — the same list stays, now empty.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "operation"
    }
   ],
   "dane": "_op = '''{OP}'''\nif _op == 'owoce.clear()':\n    _o = '<code>clear()</code> empties THIS list — both names (owoce and kopia) point to it, so both are empty.'\nelif _op == 'owoce = []':\n    _o = '<code>owoce = []</code> only moves the name to a NEW empty list — the old one (under the name kopia) stays full.'\nelse:\n    _o = 'Without parentheses the method does not run — the list stays untouched, and Python reports no error.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "fruits = [] instead of clear()",
     "uwaga": "Assigning a new list does not empty the old one — the second name still sees the elements."
    },
    {
     "etykieta": "clear without ()",
     "uwaga": "<code>owoce.clear</code> without parentheses only \"points at\" the method — nothing happens."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "alias vs copy"
   ],
   [
    null,
    "methods working in place"
   ]
  ],
  "sens": "Use it when you want to fill the same list again, e.g. a basket after an order. Every place in the program that uses this list will also see it empty."
 },
 "metoda-usuwanie-danych-z-listy-4": {
  "_nazwy": {
   "owoce": "fruits",
   "jabłko": "apple",
   "banan": "banana",
   "wiśnia": "cherry"
  },
  "regula": "del list[i] removes the element at number i (or a whole slice, del list[a:b]) — it returns nothing.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "what to remove"
    }
   ],
   "dane": "_x = '''{X}'''\nif _blad and 'NameError' in _blad:\n    _rys = {'bez_rysunku': True, 'rzedy': [], 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>del owoce</code> removes the whole NAME — afterwards print has nothing to show. Emptying a list is <code>owoce.clear()</code>.'}\nelif _blad:\n    _rys = {'rzedy': [{'etykieta': 'owoce', 'komorki': owoce, 'indeksy': True}], 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'there is no position 5 — the list has indices 0–2.'}\nelse:\n    _o = 'A whole <b>slice</b> removed — without the end (2), as always with slices.' if ':' in _x else f'<code>del {_x}</code> removes the element at the index and returns nothing (pop would give it back).'\n    _rys = {'rzedy': [{'etykieta': 'owoce after', 'komorki': owoce, 'indeksy': True}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "del fruits[5]",
     "uwaga": "An index outside the list → IndexError."
    },
    {
     "etykieta": "del fruits",
     "uwaga": "Without square brackets del deletes the whole variable — the next line gives NameError."
    },
    {
     "etykieta": "slice 0:2",
     "uwaga": "It removes positions 0 and 1 — the end of the slice (2) stays."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "del d[key]"
   ]
  ],
  "sens": "Use it when you know the position and no longer need the removed value. When the value will still be useful, use <code>pop(i)</code>, because it returns it."
 },
 "porzadkowanie-i-wyszukiwanie-w-liscie": {
  "title": "Ordering a list",
  "intro": "<p>Methods working in place (<code>sort</code>, <code>reverse</code>) change the list and return <code>None</code> — unlike the functions <code>sorted()</code> and <code>reversed()</code>, which give back a new result.</p>"
 },
 "metoda-porzadkowanie-i-wyszukiwanie-w-liscie-1": {
  "_nazwy": {
   "liczby": "numbers",
   "wynik": "result"
  },
  "regula": "list.sort() sorts THIS list in place (ascending, with reverse=True descending) and returns None — the old order is lost.",
  "opis": "<p><code>key</code> — what to compare by; <code>reverse=True</code> — descending.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "list"
    },
    {
     "etykieta": "operation"
    }
   ],
   "dane": "_w = '''{W}'''\n_s = _w.startswith('liczby.sort')\nif _blad:\n    _rys = {'bez_rysunku': True, 'rzedy': [], 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'numbers and text cannot be compared with each other, so they cannot be sorted. Make the type uniform first.'}\nelse:\n    _o = ('<code>.sort()</code> sorts <b>in place</b> (it changes <code>liczby</code>) and returns <b>None</b> — that is why <code>wynik = liczby.sort()</code> is a pitfall.' if _s else '<code>sorted()</code> returns a <b>new</b> list, <code>liczby</code> unchanged.')\n    _rys = {'rzedy': [{'etykieta': 'wynik', 'komorki': wynik if wynik is not None else ['None'], 'zle': [0] if wynik is None else []}, {'etykieta': 'liczby', 'komorki': liczby, 'podswietl': list(range(len(liczby))) if _s else []}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "result = numbers.sort()",
     "uwaga": "sort() returns None — there is no list in the variable result. It is <code>liczby</code> itself that is sorted."
    },
    {
     "etykieta": "numbers and text",
     "uwaga": "Mixed types → TypeError (\"1\" &lt; 5 makes no sense). Convert data from a file to numbers first."
    },
    {
     "etykieta": "sorted instead of sort",
     "uwaga": "Do you need both the old order and the sorted one? <code>sorted()</code> gives a copy."
    }
   ]
  }
 },
 "metoda-porzadkowanie-i-wyszukiwanie-w-liscie-2": {
  "_nazwy": {
   "kolejka": "queue",
   "wynik": "result"
  },
  "regula": "list.reverse() reverses the order of the elements of THIS list (in place, returns None) — without sorting.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "method"
    }
   ],
   "dane": "_w = '''{W}'''\nif _w.endswith('.reverse()'):\n    _o = '<code>.reverse()</code> reverses the list <b>in place</b> and returns <b>None</b> — the result is None, and the queue is already reversed.'\nelif _w.startswith('reversed'):\n    _o = '<code>reversed()</code> alone is a lazy object — print shows the object, not the elements. Use <code>list(reversed(...))</code>.'\nelif _w.startswith('sorted'):\n    _o = '<code>sorted(..., reverse=True)</code> SORTS descending (a new list) — that is not the same as reversing the order.'\nelif '[::-1]' in _w:\n    _o = '<code>[::-1]</code> → a new list from the end, the original unchanged.'\nelse:\n    _o = '<code>list(reversed(...))</code> → a new list from the end, the original unchanged.'\n_lst = isinstance(wynik, list)\n_rys = {'rzedy': [{'etykieta': 'wynik', 'komorki': [str(x) for x in wynik] if _lst else [str(wynik)[:14]], 'zle': [] if _lst else [0]}, {'etykieta': 'kolejka', 'komorki': kolejka}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "reverse ≠ descending",
     "uwaga": "reverse only flips the current order — it does not sort. Descending (Cyryl, Bob, Ala) comes only from <code>sorted(..., reverse=True)</code>."
    },
    {
     "etykieta": "reversed() without list()",
     "uwaga": "The function reversed() is something else — it gives a lazy object, not a list."
    }
   ]
  },
  "sens": "Use it when data is already ordered, only the wrong way round, e.g. oldest first and you want newest first. When the original must stay unchanged, take <code>items[::-1]</code>."
 },
 "listy-list-macierz-2d": {
  "title": "Lists of lists — a 2D matrix",
  "intro": "<p>A list whose elements are lists forms a two-dimensional structure (a matrix). We point to an element with <strong>double indexing</strong> <code>matrix[row][column]</code>. For efficient matrix computations you will later use NumPy — here you see the mechanism itself.</p>"
 },
 "metoda-listy-list-macierz-2d-1": {
  "_nazwy": {
   "macierz": "matrix"
  },
  "nazwa": "matrix[i][j]",
  "regula": "matrix[i][j] is the element from row i and column j — first you pick the row (a list), then the element in it.",
  "sens": "This is what a table looks like in pure Python: a list of rows. In the example <code>macierz[0]</code> is the first row, and <code>[2]</code> — its third number (3).",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "i (row)"
    },
    {
     "etykieta": "j (column)"
    },
    {
     "etykieta": "notation"
    }
   ],
   "dane": "_z = '''{ZAP}'''\n_i, _j = {I}, {J}\n_pk = [[_j, _i]] if _z == '[j][i]' else [[_i, _j]]\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('the notation <code>[i, j]</code> works in NumPy, but not on a list of lists — here two separate brackets <code>[i][j]</code>.' if 'tuple' in _blad else 'the matrix has rows and columns 0–2; index 3 goes outside it.')\n    _pk = []\nelif _z == '[j][i]':\n    _o = f'Reversed order: <code>[j][i]</code> reads row {_j}, column {_i} → a different number, with no error. Always the ROW first, then the column.'\nelse:\n    _o = f'The first bracket picks <b>row</b> {_i} (the whole list), the second — element {_j} in that row.'\n_rys = {'dane': macierz, 'podswietl': _pk, 'etw': ['[0]', '[1]', '[2]'], 'etk': ['[0]', '[1]', '[2]'], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "[i, j] as in NumPy",
     "uwaga": "A list of lists does not understand a comma in the brackets → TypeError. This notation works only on a NumPy array."
    },
    {
     "etykieta": "[j][i] — swapped",
     "uwaga": "The order matters: [0][2] = 3, but [2][0] = 7. Python will not warn you."
    },
    {
     "etykieta": "index 3",
     "uwaga": "Three rows are indices 0, 1, 2 → matrix[3] gives IndexError."
    }
   ]
  },
  "dalej": [
   [
    null,
    "diagonal"
   ],
   [
    null,
    "loop in a loop"
   ],
   [
    null,
    "NumPy [row, column]"
   ],
   null
  ]
 },
 "metoda-listy-list-macierz-2d-2": {
  "_nazwy": {
   "macierz": "matrix"
  },
  "nazwa": "matrix diagonal",
  "regula": "The main diagonal of a square matrix is the elements m[i][i] — the row and the column have the same number.",
  "sens": "Why: in a correlation matrix the diagonal is all ones (a feature compared with itself), so it is skipped when looking for the strongest pairs.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "matrix"
    },
    {
     "etykieta": "column"
    }
   ],
   "dane": "_j = '''{J}'''\nif _blad:\n    _rys = {'dane': macierz, 'podswietl': [], 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'the column <code>n − i</code> at i = 0 is n = 3 — one too far. The last index is n − 1.'}\nelse:\n    _pk = [[i, eval(_j, {'i': i, 'n': n})] for i in range(n)]\n    if len(macierz) != len(macierz[0]):\n        _o = f'The matrix has {len(macierz)} rows and {len(macierz[0])} columns — a diagonal makes sense only for a SQUARE one. <code>len(macierz)</code> counts only the rows, so the result is incomplete, and Python says nothing.'\n    else:\n        _o = 'Main: row = column (<code>[i][i]</code>).' if _j == 'i' else 'Anti-diagonal: the column counted from the end (<code>[i][n − 1 − i]</code>).'\n    _rys = {'dane': macierz, 'podswietl': _pk, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "2×3 matrix",
     "uwaga": "It is not square: the result [1, 5] looks correct, but there is no \"diagonal\" here. Check <code>len(m) == len(m[0])</code>."
    },
    {
     "etykieta": "n − i instead of n − 1 − i",
     "uwaga": "An off-by-one mistake → IndexError (column 3 does not exist)."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null
  ]
 },
 "krotki-tuples-struktury-niezmienne": {
  "title": "Tuples: immutable structures",
  "intro": "<p>Tuples resemble lists, but they are <strong>immutable</strong> — once created, a tuple cannot be changed. We define them in round parentheses.</p>"
 },
 "metoda-krotki-tuples-struktury-niezmienne-1": {
  "_nazwy": {
   "punkt": "point"
  },
  "regula": "A tuple is a \"closed package\" of several values in round parentheses — once created, it cannot be changed.",
  "sens": "You use it for values that form a whole and should not drift apart: coordinates (x, y), a pair (year, quarter). A function returning several results also gives back a tuple.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "notation"
    }
   ],
   "dane": "_t = '''{X}'''\nif isinstance(punkt, list):\n    _o = 'Square brackets → a LIST (mutable). Round ones make a tuple — or just a comma.'\nelif punkt == ():\n    _o = '() → an empty tuple. A one-element tuple needs a comma: (5,).'\nelif not _t.startswith('('):\n    _o = 'A <b>comma</b> makes a tuple, not the parentheses — \"6, 8\" without parentheses is a tuple too.'\nelse:\n    _o = f'A tuple with {len(punkt)} elements: <code>punkt[0]</code> = {punkt[0]}. Once created, it cannot be changed.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without parentheses",
     "uwaga": "\"6, 8\" is a tuple too — the comma is what counts. This is how e.g. <code>return a, b</code> works."
    },
    {
     "etykieta": "square brackets",
     "uwaga": "[6, 8] is a list — it can be changed, a tuple cannot."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "immutability"
   ],
   [
    null,
    "x, y = tuple"
   ],
   null
  ]
 },
 "metoda-krotki-tuples-struktury-niezmienne-3": {
  "regula": "A one-element tuple needs a comma: (5,) is a tuple, while (5) is an ordinary number in parentheses.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "notation"
    }
   ],
   "dane": "_t = '''{X}'''\nif isinstance(x, tuple):\n    _o = f'A tuple of length {len(x)}' + (' — created by just the comma at the end. An accidental comma after a value (<code>x = 5,</code>) makes a tuple instead of a number!' if not _t.startswith(('(', 'tuple')) else '.')\nelse:\n    _o = '<code>(5)</code> is just a number in parentheses (as in maths). A one-element tuple needs a comma: <code>(5,)</code>.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "(5) is a number",
     "uwaga": "Parentheses without a comma do nothing — <code>(5) * 2</code> = 10, but <code>(5,) * 2</code> = (5, 5)."
    },
    {
     "etykieta": "accidental comma",
     "uwaga": "<code>x = 5,</code> — a comma at the end of the line makes the tuple (5,). Then x + 1 gives TypeError."
    }
   ]
  },
  "sens": "It is needed where a function wants a tuple and you have one value: the array shape <code>(5,)</code> in NumPy or a single parameter of an SQL query."
 },
 "metoda-krotki-tuples-struktury-niezmienne-5": {
  "_nazwy": {
   "punkt": "point"
  },
  "nazwa": "immutability (TypeError)",
  "regula": "A tuple cannot be changed — trying to replace an element ends with a TypeError.",
  "sens": "That is an advantage: values that should stay together (coordinates, a dictionary key) cannot be swapped by accident.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "point"
    },
    {
     "etykieta": "operation"
    }
   ],
   "dane": "_op = '''{OP}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('a tuple cannot be changed — neither replace an element nor add one. A new tuple: <code>punkt + (9,)</code>.' if isinstance(punkt, tuple) else 'a number has no append method.')\nelif isinstance(punkt, list):\n    _o = 'A list can be changed — the operation went through with no error.'\nelif _op.startswith('punkt = punkt +'):\n    _o = 'This is not a change of the tuple: a NEW tuple was created and the name punkt now points to it.'\nelse:\n    _o = 'The tuple is immutable, but the list INSIDE is not — its contents changed. Such a tuple cannot be a dictionary key.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a list in a tuple",
     "uwaga": "A tuple holds a \"reference\" to the list — that does not freeze the list itself. (1, [2, 3]) changed into (1, [2, 3, 9])."
    },
    {
     "etykieta": "append on a tuple",
     "uwaga": "A tuple has no append → AttributeError."
    },
    {
     "etykieta": "+ makes a new tuple",
     "uwaga": "<code>punkt + (9,)</code> does not change the old tuple, it only creates a new one."
    }
   ]
  },
  "dalej": [
   [
    null,
    "tuple as a key"
   ],
   null,
   [
    null,
    "alias and copy"
   ]
  ]
 },
 "metoda-krotki-w-praktyce-3": {
  "_nazwy": {
   "sprzedaz": "sales"
  },
  "nazwa": "tuple as a dictionary key",
  "regula": "A tuple can be a dictionary key — this is how you describe a key made of several parts, e.g. (year, quarter).",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "key"
    }
   ],
   "dane": "_k = '''{K}'''\nif _blad and 'KeyError' in _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'the key is the text \"2024-Q1\", but you look for the tuple (2024, \"Q1\") — these are two different keys.'\nelif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'a key must be immutable (\"hashable\"): a list — also a list hidden in a tuple — is out.'\nelse:\n    _o = 'A tuple is immutable → it can be a key. Read it by giving the same tuple: <code>sprzedaz[(2024, \"Q1\")]</code>.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a list as a key",
     "uwaga": "A list can change, so it cannot be a key → TypeError: unhashable type: 'list'."
    },
    {
     "etykieta": "a list in a tuple",
     "uwaga": "(2024, [\"Q1\"]) is out too — there is a list inside."
    },
    {
     "etykieta": "text instead of a tuple",
     "uwaga": "Stored as \"2024-Q1\", looked up as (2024, \"Q1\") → KeyError. Stick to one key format."
    }
   ]
  },
  "dalej": [
   [
    null,
    "d[key] = value"
   ],
   [
    null,
    "immutability"
   ],
   [
    null,
    "groupby on 2 columns"
   ]
  ],
  "sens": "Use it when one value is not enough to point to the data, e.g. sales depend on year and quarter. Grouping by two columns in pandas works in a similar way."
 },
 "zbiory-sets-unikalnosc-danych": {
  "title": "Sets: unique data",
  "intro": "<p>A set is an <strong>unordered collection of unique elements</strong>. <code>set()</code> plays two roles: it creates a set AND — when you pass a list through it — removes duplicates. It also lets you compute the intersection, union and difference of collections in no time.</p>"
 },
 "metoda-zbiory-sets-unikalnosc-danych-1": {
  "_nazwy": {
   "gatunki": "species",
   "unikalne": "distinct"
  },
  "regula": "set(x) keeps each value only once — the fastest way to answer \"what are the unique values and how many are there\".",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "species"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'rzedy': [], 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'a set can hold only immutable values — lists are out. Turn them into tuples: <code>set(map(tuple, lst))</code>.'}\nelse:\n    _g = list(gatunki); _wid = set(); _dup = []\n    for _i, _x in enumerate(_g):\n        if _x in _wid: _dup.append(_i)\n        _wid.add(_x)\n    if isinstance(gatunki, str):\n        _o = 'A text is a collection of LETTERS → <code>set(\"setosa\")</code> gives a set of letters. A set with one text: <code>{\"setosa\"}</code>.'\n    elif len({x.lower() for x in _g}) < len(unikalne):\n        _o = f'{len(unikalne)} are left, although it is one species — letter case matters. Make it uniform first: <code>set(g.lower() for g in gatunki)</code>.'\n    else:\n        _o = f'Of {len(_g)} elements <b>{len(unikalne)}</b> remain — the repeats (red) drop out. The order in a set is not guaranteed — for printing use <code>sorted()</code>.'\n    _rys = {'rzedy': [{'etykieta': 'gatunki', 'komorki': _g, 'zle': _dup}, {'etykieta': 'set', 'komorki': sorted(unikalne)}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "capital letters",
     "uwaga": "\"setosa\", \"Setosa\", \"SETOSA\" are 3 different texts for Python → 3 \"unique\" ones. First <code>.lower()</code>."
    },
    {
     "etykieta": "set(\"setosa\")",
     "uwaga": "The text falls apart into letters: {'a', 'e', 'o', 's', 't'}."
    },
    {
     "etykieta": "a list of lists",
     "uwaga": "Lists cannot be in a set → TypeError: unhashable type."
    }
   ]
  },
  "dalej": [
   [
    null,
    "x in set"
   ],
   null,
   null,
   null
  ],
  "sens": "Use it at the start of work with a category column: typos and the number of distinct values show at once. It also quickly checks whether something already appeared. The order of elements is not kept."
 },
 "metoda-zbiory-sets-unikalnosc-danych-2": {
  "_nazwy": {
   "zbior": "species_set"
  },
  "regula": "add() puts one element into a set; if it is already there — nothing happens.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "method"
    },
    {
     "etykieta": "what"
    }
   ],
   "dane": "_m, _x = '{M}', {X}\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('a list cannot be put into a set (it is mutable). Several elements at once: <code>update([...])</code>.' if _m == 'add' else 'update needs a COLLECTION — add a single number with <code>add</code>.')\nelif _m == 'add':\n    _o = '<code>add</code> puts in <b>one</b> element.' + (' \"setosa\" was already there → nothing changes, no error.' if _x == 'setosa' else ' A tuple goes in as ONE element (the whole thing).' if isinstance(_x, tuple) else '')\nelse:\n    _o = '<code>update</code> adds <b>each element</b> of the collection separately; it skips repeats.' + (' <span class=\"zle\">A text is a collection of letters</span> — update broke it into characters.' if isinstance(_x, str) else '')\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "add(list)",
     "uwaga": "A list cannot be added to a set → TypeError: unhashable type. Several elements: <code>update</code>."
    },
    {
     "etykieta": "the element is already there",
     "uwaga": "A second \"setosa\" changes nothing — and raises no error. A set does not count repeats (that is what Counter is for)."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "append() in a list"
   ],
   [
    null,
    "Counter (with counting)"
   ]
  ],
  "sens": "A typical use is remembering in a loop what has already appeared, e.g. customer numbers, to catch repeats."
 },
 "metoda-zbiory-sets-unikalnosc-danych-3": {
  "_nazwy": {
   "zbior": "species_set"
  },
  "regula": "update() adds all elements of the given collection to the set at once (it skips duplicates).",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "method"
    },
    {
     "etykieta": "what"
    }
   ],
   "dane": "_m, _x = '{M}', {X}\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('a list cannot be put into a set (it is mutable). Several elements at once: <code>update([...])</code>.' if _m == 'add' else 'update needs a COLLECTION — add a single number with <code>add</code>.')\nelif _m == 'add':\n    _o = '<code>add</code> puts in <b>one</b> element.' + (' \"setosa\" was already there → nothing changes, no error.' if _x == 'setosa' else ' A tuple goes in as ONE element (the whole thing).' if isinstance(_x, tuple) else '')\nelse:\n    _o = '<code>update</code> adds <b>each element</b> of the collection separately; it skips repeats.' + (' <span class=\"zle\">A text is a collection of letters</span> — update broke it into characters.' if isinstance(_x, str) else '')\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "update(\"versicolor\")",
     "uwaga": "The text falls apart into letters — \"v\", \"e\", \"r\"… go into the set. One text: <code>add</code> or <code>update([\"versicolor\"])</code>."
    },
    {
     "etykieta": "update(5)",
     "uwaga": "A number is not a collection → TypeError. A single element: <code>add(5)</code>."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "extend() in a list"
   ]
  ],
  "sens": "Use it when you collect unique values from several sources, e.g. a list of all cities from three files."
 },
 "metoda-zbiory-sets-unikalnosc-danych-4": {
  "_nazwy": {
   "jezyki": "languages"
  },
  "regula": "discard() removes an element from a set, and when it is not there — silently does nothing.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "method"
    },
    {
     "etykieta": "what"
    }
   ],
   "dane": "_m, _x = '{M}', {X}\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + f'<code>remove</code> raises an error when {_x!r} is not in the set. When a missing element is fine — <code>discard</code>.'\nelif _x in ('python', 'r', 'sql'):\n    _o = f'{_x!r} was in the set — removed (both methods work the same).'\nelse:\n    _o = f'{_x!r} was not there — <code>discard</code> silently did nothing.' + (' Note: \"Python\" ≠ \"python\" — a typo also passes without a word.' if _x.lower() in ('python', 'r', 'sql') else '')\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a typo — silence",
     "uwaga": "discard(\"Python\") will not remove \"python\" and says nothing. When a missing element means an error in the data — use remove."
    },
    {
     "etykieta": "remove → KeyError",
     "uwaga": "The same missing element with remove ends in KeyError."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null
  ],
  "sens": "Choose it when a missing element is nothing bad, e.g. you take a word off an exceptions list although it may not be there."
 },
 "metoda-zbiory-sets-unikalnosc-danych-6": {
  "_nazwy": {
   "jezyki": "languages"
  },
  "regula": "remove() removes an element from a set, but when it is not there — raises a KeyError (discard does not).",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "method"
    },
    {
     "etykieta": "what"
    }
   ],
   "dane": "_m, _x = '{M}', {X}\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + f'<code>remove</code> raises an error when {_x!r} is not in the set. When a missing element is fine — <code>discard</code>.'\nelif _x in ('python', 'r', 'sql'):\n    _o = f'{_x!r} was in the set — removed (both methods work the same).'\nelse:\n    _o = f'{_x!r} was not there — <code>discard</code> silently did nothing.' + (' Note: \"Python\" ≠ \"python\" — a typo also passes without a word.' if _x.lower() in ('python', 'r', 'sql') else '')\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "missing → KeyError",
     "uwaga": "remove(\"cobol\") → KeyError — the program stops. When a missing element is acceptable: discard or <code>if x in s</code>."
    },
    {
     "etykieta": "discard does not warn",
     "uwaga": "discard does nothing when the element is missing — handy, but a mistake in a name goes unnoticed."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "remove() in a list"
   ],
   null
  ],
  "sens": "Choose <code>remove</code> when the element should surely be in the set and its absence means a mistake you want to know about. When absence is fine, choose <code>discard</code>."
 },
 "metoda-zbiory-sets-unikalnosc-danych-7": {
  "nazwa": "x in set",
  "regula": "x in set answers True/False: whether this element is in the set — instantly, even with a million elements.",
  "sens": "A list checks element after element, while a set looks straight into the \"slot\" of that element. With long lists (VIP customers, banned words) turning the list into a set speeds up checking many times over.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "searched"
    }
   ],
   "dane": "_x = {X}\nif _blad:\n    _rys = {'bez_rysunku': True, 'rzedy': [], 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'a list cannot be looked up in a set (unhashable). Each element separately: <code>all(x in premium for x in lst)</code>.'}\nelse:\n    _s = sorted(premium)\n    _o = f'<code>{_x!r} in premium</code> → <b>{_x in premium}</b>. A set checks the WHOLE element exactly (letter case too) — it does not look for a piece like <code>in</code> on a text.' + (' It works instantly even for millions of elements — a list would have to go through everything in turn.' if _x in premium else '')\n    _rys = {'rzedy': [{'etykieta': 'premium', 'komorki': _s, 'podswietl': [i for i, x in enumerate(_s) if x == _x]}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "\"USER_45\"",
     "uwaga": "Letter case counts → False."
    },
    {
     "etykieta": "the piece \"45\"",
     "uwaga": "There is no searching for a fragment in a set — \"45\" is not \"user_45\"."
    },
    {
     "etykieta": "a list in a set?",
     "uwaga": "<code>[\"user_45\"] in premium</code> → TypeError: a list cannot be hashed."
    }
   ]
  },
  "dalej": [
   [
    null,
    "x in list / text"
   ],
   null,
   [
    null,
    "key in dictionary"
   ],
   [
    null,
    ".isin() in pandas"
   ]
  ]
 },
 "operacje-mnogosciowe-na-zbiorach": {
  "title": "Set operations",
  "intro": "<ul><li>Sets support four classic operations: union (<code>|</code>), intersection (<code>&amp;</code>), difference (<code>-</code>) and symmetric difference (<code>^</code>) — each has an operator version and a method version</li><li>The relations <code>issubset</code>/<code>issuperset</code>/<code>isdisjoint</code> return a <code>bool</code></li></ul>"
 },
 "metoda-operacje-mnogosciowe-na-zbiorach-1": {
  "nazwa": "union:  a | b  /  a.union(b)",
  "regula": "a | b (union) joins two sets into one — each element once, even if it was in both.",
  "opis": "<p><code>a.union(b, c, …)</code> — the same as <code>a | b | c</code>, but it also accepts lists and tuples.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "operation"
    }
   ],
   "dane": "_op = '''{OP}'''\n_n = {'a | b': 'union — everything from a and from b (each once)', 'a & b': 'intersection — only the shared ones', 'a - b': 'difference — what a has and b does not', 'b - a': 'difference — what b has and a does not (the order matters!)', 'a ^ b': 'symmetric difference — everything EXCEPT the shared ones', 'a.union([\"r\"])': 'the union method also accepts a list'}\nif _blad:\n    _rys = {'bez_rysunku': True, 'a': [], 'b': [], 'wynik': [], 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('sets have no <code>+</code> — the union is <code>a | b</code>.' if '+' in _op else 'the <code>|</code> operator needs a set on BOTH sides; with a list use the method <code>a.union(lst)</code>.')}\nelse:\n    _w = eval(_op)\n    if _op == 'a and b':\n        _o = '<code>and</code> is NOT the intersection — it simply gives back b (because a is not empty). The intersection of sets: <code>a &amp; b</code>.'\n    else:\n        _o = f'<code>{_op}</code> — {_n.get(_op, \"\")} → {sorted(_w)}.'\n    _rys = {'a': sorted(a), 'b': sorted(b), 'wynik': sorted(_w), 'eta': 'a', 'etb': 'b', 'opis': _o + ' Bold = the result.'}",
   "pulapki": [
    {
     "etykieta": "a + b",
     "uwaga": "Sets are not added with a plus → TypeError. The union is <code>|</code>."
    },
    {
     "etykieta": "a | list",
     "uwaga": "The | operator wants a set on both sides → TypeError. The method <code>a.union([\"r\"])</code> accepts a list."
    },
    {
     "etykieta": "a.union(list)",
     "uwaga": "The union method works with any collection — here with a list."
    }
   ]
  }
 },
 "metoda-operacje-mnogosciowe-na-zbiorach-2": {
  "nazwa": "intersection:  a & b  /  a.intersection(b)",
  "regula": "a & b (intersection) keeps only what is in BOTH sets at once — the shared part.",
  "opis": "<p><code>a.intersection(b)</code> — the same as <code>a &amp; b</code>, it also accepts a list.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "operation"
    }
   ],
   "dane": "_op = '''{OP}'''\n_n = {'a | b': 'union — everything from a and from b (each once)', 'a & b': 'intersection — only the shared ones', 'a - b': 'difference — what a has and b does not', 'b - a': 'difference — what b has and a does not (the order matters!)', 'a ^ b': 'symmetric difference — everything EXCEPT the shared ones', 'a.union([\"r\"])': 'the union method also accepts a list'}\nif _blad:\n    _rys = {'bez_rysunku': True, 'a': [], 'b': [], 'wynik': [], 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('sets have no <code>+</code> — the union is <code>a | b</code>.' if '+' in _op else 'the <code>|</code> operator needs a set on BOTH sides; with a list use the method <code>a.union(lst)</code>.')}\nelse:\n    _w = eval(_op)\n    if _op == 'a and b':\n        _o = '<code>and</code> is NOT the intersection — it simply gives back b (because a is not empty). The intersection of sets: <code>a &amp; b</code>.'\n    else:\n        _o = f'<code>{_op}</code> — {_n.get(_op, \"\")} → {sorted(_w)}.'\n    _rys = {'a': sorted(a), 'b': sorted(b), 'wynik': sorted(_w), 'eta': 'a', 'etb': 'b', 'opis': _o + ' Bold = the result.'}",
   "pulapki": [
    {
     "etykieta": "and instead of &",
     "uwaga": "<code>a and b</code> does not compute the intersection — it is the logical \"and\", which gives back b. The result looks sensible, but it is wrong."
    },
    {
     "etykieta": "| instead of &",
     "uwaga": "<code>|</code> is everything, <code>&amp;</code> — only the shared ones. The signs are easy to mix up."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "and (logical)"
   ]
  ]
 },
 "metoda-operacje-mnogosciowe-na-zbiorach-3": {
  "nazwa": "difference:  a - b  /  a.difference(b)",
  "regula": "a - b (difference) is the elements of A that are NOT in B — \"what I have and you do not\".",
  "opis": "<p><code>a.difference(b)</code> — the same as <code>a - b</code>, it also accepts a list.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "operation"
    }
   ],
   "dane": "_op = '''{OP}'''\n_n = {'a | b': 'union — everything from a and from b (each once)', 'a & b': 'intersection — only the shared ones', 'a - b': 'difference — what a has and b does not', 'b - a': 'difference — what b has and a does not (the order matters!)', 'a ^ b': 'symmetric difference — everything EXCEPT the shared ones', 'a.union([\"r\"])': 'the union method also accepts a list'}\nif _blad:\n    _rys = {'bez_rysunku': True, 'a': [], 'b': [], 'wynik': [], 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('sets have no <code>+</code> — the union is <code>a | b</code>.' if '+' in _op else 'the <code>|</code> operator needs a set on BOTH sides; with a list use the method <code>a.union(lst)</code>.')}\nelse:\n    _w = eval(_op)\n    if _op == 'a and b':\n        _o = '<code>and</code> is NOT the intersection — it simply gives back b (because a is not empty). The intersection of sets: <code>a &amp; b</code>.'\n    else:\n        _o = f'<code>{_op}</code> — {_n.get(_op, \"\")} → {sorted(_w)}.'\n    _rys = {'a': sorted(a), 'b': sorted(b), 'wynik': sorted(_w), 'eta': 'a', 'etb': 'b', 'opis': _o + ' Bold = the result.'}",
   "pulapki": [
    {
     "etykieta": "b - a",
     "uwaga": "The order matters: a − b is {numpy, pandas}, b − a is {dplyr, r}."
    },
    {
     "etykieta": "a - b vs a ^ b",
     "uwaga": "The difference is one-sided; both sides at once give <code>a ^ b</code>."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "~ .isin() in pandas"
   ]
  ]
 },
 "metoda-operacje-mnogosciowe-na-zbiorach-4": {
  "nazwa": "symmetric diff.:  a ^ b",
  "regula": "a ^ b is the elements that are in only ONE of the sets — \"how they differ\" both ways.",
  "opis": "<p>The same as a method: <code>a.symmetric_difference(b)</code> — it also accepts a list or a tuple (the <code>^</code> operator only a set); <code>a ^= b</code> / <code>a.symmetric_difference_update(b)</code> changes <code>a</code> in place.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "operation"
    }
   ],
   "dane": "_op = '''{OP}'''\n_n = {'a | b': 'union — everything from a and from b (each once)', 'a & b': 'intersection — only the shared ones', 'a - b': 'difference — what a has and b does not', 'b - a': 'difference — what b has and a does not (the order matters!)', 'a ^ b': 'symmetric difference — everything EXCEPT the shared ones', 'a.union([\"r\"])': 'the union method also accepts a list'}\nif _blad:\n    _rys = {'bez_rysunku': True, 'a': [], 'b': [], 'wynik': [], 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('sets have no <code>+</code> — the union is <code>a | b</code>.' if '+' in _op else 'the <code>|</code> operator needs a set on BOTH sides; with a list use the method <code>a.union(lst)</code>.')}\nelse:\n    _w = eval(_op)\n    if _op == 'a and b':\n        _o = '<code>and</code> is NOT the intersection — it simply gives back b (because a is not empty). The intersection of sets: <code>a &amp; b</code>.'\n    else:\n        _o = f'<code>{_op}</code> — {_n.get(_op, \"\")} → {sorted(_w)}.'\n    _rys = {'a': sorted(a), 'b': sorted(b), 'wynik': sorted(_w), 'eta': 'a', 'etb': 'b', 'opis': _o + ' Bold = the result.'}",
   "pulapki": [
    {
     "etykieta": "a | b — too much",
     "uwaga": "The union also contains the shared \"sql\". The symmetric difference is the union without the shared part: <code>(a | b) - (a &amp; b)</code> = <code>a ^ b</code>. Note: on numbers ^ is not a power (power: <code>**</code>)."
    },
    {
     "etykieta": "a - b is only half",
     "uwaga": "<code>a - b</code> shows the differences from one side — you lose \"dplyr\" and \"r\"."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "** (power)"
   ]
  ]
 },
 "metoda-operacje-mnogosciowe-na-zbiorach-5": {
  "_nazwy": {
   "wszystkie": "all_cols",
   "wybrane": "chosen"
  },
  "nazwa": "relations: issubset / issuperset / isdisjoint",
  "regula": "issubset / issuperset / isdisjoint answer True/False: whether A fits inside B, whether A contains B, whether they have nothing in common.",
  "sens": "A typical test before an analysis: does the file have all the required columns. True — you can compute; False — something is missing and it is better to stop with a clear message.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "chosen"
    }
   ],
   "dane": "_t = '''{W}'''\n_sub, _dis = wybrane.issubset(wszystkie), wybrane.isdisjoint(wszystkie)\n_o = f'<code>issubset</code> → <b>{_sub}</b>, <code>isdisjoint</code> → <b>{_dis}</b>. '\nif not wybrane:\n    _o += 'The empty set is a subset of EVERY set and has nothing in common with anyone — both tests \"pass\". Check separately whether anything was chosen.'\nelif wybrane == wszystkie:\n    _o += 'Equal sets are also subsets of each other (issubset is \"≤\"). Strictly smaller: <code>wybrane &lt; wszystkie</code>.'\nelif not _sub and all(x.lower() in wszystkie for x in wybrane):\n    _o += 'The same names, but in CAPITAL letters — for Python these are different texts, so nothing matches.'\nelif not _sub and wybrane & wszystkie:\n    _o += 'Some elements match, some do not (' + ', '.join(sorted(wybrane - wszystkie)) + ') — this is not a subset. Letter case also counts.'\nelse:\n    _o += 'issubset = the whole left circle inside the right one; isdisjoint = no shared part.'\n_rys = {'a': sorted(wybrane), 'b': sorted(wszystkie), 'wynik': sorted(wybrane & wszystkie), 'eta': 'wybrane', 'etb': 'wszystkie', 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "the empty set",
     "uwaga": "set() is a subset of everything → True. A check \"are the required columns in the file\" will pass when the list of required ones is empty."
    },
    {
     "etykieta": "capital letters",
     "uwaga": "{\"PL\", \"PW\"} is not a subset of {\"pl\", \"pw\", …} — the texts must be identical."
    },
    {
     "etykieta": "equal sets",
     "uwaga": "A set is a subset of itself — issubset works like \"≤\", not \"&lt;\"."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "a - b (what is missing)"
   ],
   null
  ]
 },
 "slowniki-dictionaries-mapowanie-klucz-wartosc": {
  "title": "Dictionaries (dict): key→value mapping",
  "intro": "<p>Dictionaries store data in <code>key: value</code> pairs. Keys must be unique and immutable (strings, numbers, tuples).</p>"
 },
 "metoda-slowniki-dictionaries-mapowanie-klucz-wartosc-5": {
  "_nazwy": {
   "nazwa": "name",
   "licznik": "counter"
  },
  "nazwa": "dictionary[key] = value  /  del",
  "regula": "d[key] = value adds a new pair or replaces the old one; d[key] reads; del d[key] removes.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "operation"
    }
   ],
   "dane": "_op = '''{OP}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('there is no key <code>\"recall\"</code> — <code>del</code> has nothing to remove. Safely: <code>model.pop(\"recall\", None)</code>.' if _op.startswith('del') else 'the key <code>\"licznik\"</code> does not exist yet, so there is nothing to add 1 to. A starting value first: <code>model.get(\"licznik\", 0) + 1</code>.')\nelif _op.startswith('del'):\n    _o = '<code>del</code> removed the key together with its value.'\nelif '\"accuracy\"' in _op:\n    _o = 'The key <code>\"accuracy\"</code> was already there — the assignment <b>overwrote</b> it (no warning, the old value is gone).'\nelse:\n    _o = 'A new key → the assignment <b>added</b> the pair at the end of the dictionary.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "overwriting",
     "uwaga": "The same key a second time = the old value is replaced, without any warning."
    },
    {
     "etykieta": "del of a missing key",
     "uwaga": "Deleting a key that does not exist → KeyError."
    },
    {
     "etykieta": "+= on a new key",
     "uwaga": "<code>d[k] += 1</code> first READS d[k] — when the key is missing → KeyError. A counter: <code>d[k] = d.get(k, 0) + 1</code>."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "key in dictionary"
   ],
   null
  ],
  "sens": "This is everyday work with a dictionary: you add the score of the next model, correct a price, remove an outdated setting."
 },
 "metoda-slowniki-dictionaries-mapowanie-klucz-wartosc-4": {
  "_nazwy": {
   "metryki": "metrics",
   "brak": "missing",
   "danych": "data"
  },
  "nazwa": ".get(key, default)",
  "regula": "d.get(key, fallback) reads the value, and when the key is missing — gives back the fallback instead of crashing the program.",
  "sens": "Typical use: counting and summing when not every key has to exist — <code>d.get(k, 0)</code> treats a missing key as zero.",
  "opis": "<p><code>get(key, default)</code> — <code>default</code>: what to give back when the key is missing (None by default).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "read"
    }
   ],
   "dane": "_d = '''{D}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('<code>[key]</code> stops the program when the key is missing. Safely: <code>.get(key, fallback)</code>.' if 'KeyError' in _blad else '<code>.get()</code> without a fallback gave back None — and you cannot calculate with None. Give a fallback: <code>.get(\"f1_score\", 0)</code>.')\nelif '\"Accuracy\"' in _d:\n    _o = 'The key <code>\"Accuracy\"</code> (capital letter) does not exist → you get the fallback 0, although accuracy IS in the dictionary. get hides typos — the result looks correct.'\nelif '\"accuracy\"' in _d:\n    _o = 'The key exists — both ways give the value.'\nelif ',' in _d:\n    _o = 'The key is missing → <code>.get(key, fallback)</code> gives back the fallback.'\nelse:\n    _o = 'The key is missing → <code>.get(key)</code> gives back None (no error).'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "[key] when missing",
     "uwaga": "Square brackets with a missing key → KeyError."
    },
    {
     "etykieta": "get without a fallback × 100",
     "uwaga": "get without the second argument gives None, and None * 100 → TypeError. The problem shows up one line later, not at get."
    },
    {
     "etykieta": "typo in the key",
     "uwaga": "get(\"Accuracy\", 0) → 0 with no error — the typo turned into a \"zero\". Sometimes it is better for the program to crash."
    }
   ]
  },
  "dalej": [
   [
    null,
    "d[key]"
   ],
   null,
   null,
   null
  ]
 },
 "metoda-slowniki-dictionaries-mapowanie-klucz-wartosc-1": {
  "_nazwy": {
   "metryki": "metrics"
  },
  "regula": "keys() gives only the keys of the dictionary (only the \"labels\", without values).",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "what"
    }
   ],
   "dane": "_w = '''{W}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'keys() / values() / items() are \"views\", not lists — they have no numbers. First <code>list(...)</code>: <code>list(metryki.' + _w.split('.')[1].split('(')[0] + '())[0]</code>.'\nelif _w.startswith('max('):\n    _o = '<code>max(metryki)</code> compares the KEYS (alphabetically) → <code>\"precision\"</code>. The largest value: <code>max(metryki.values())</code>.'\nelif _w.endswith('.items'):\n    _o = 'Without parentheses the method does not run — print shows the method itself.'\nelif _w.startswith('[p for'):\n    _o = 'One variable gets the whole PAIR (a tuple). Unpack it: <code>for k, v in metryki.items()</code>.'\nelif not _w.startswith('list('):\n    _o = 'Without <code>list()</code> you get a \"view\" <code>dict_keys([...])</code> — it follows changes of the dictionary, but has no indices.'\nelse:\n    _o = {'keys': 'only the keys', 'values': 'only the values (ready for sum, max, mean)', 'items': 'pairs (key, value) — for <code>for k, v in …</code>'}[_w.split('.')[1].split('(')[0]] + '.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "uwaga": "A view of the keys has no indices → TypeError. First <code>list()</code>."
    },
    {
     "etykieta": "without list()",
     "uwaga": "print shows <code>dict_keys([...])</code> instead of a plain list."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "key in dictionary"
   ]
  ],
  "sens": "Use it to see what is in a dictionary at all, e.g. which fields an API response has. A plain <code>for k in d</code> loop also goes over the keys."
 },
 "metoda-slowniki-dictionaries-mapowanie-klucz-wartosc-2": {
  "_nazwy": {
   "metryki": "metrics"
  },
  "regula": "values() gives only the values of the dictionary — ready for sum(), max(), the mean.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "what"
    }
   ],
   "dane": "_w = '''{W}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'keys() / values() / items() are \"views\", not lists — they have no numbers. First <code>list(...)</code>: <code>list(metryki.' + _w.split('.')[1].split('(')[0] + '())[0]</code>.'\nelif _w.startswith('max('):\n    _o = '<code>max(metryki)</code> compares the KEYS (alphabetically) → <code>\"precision\"</code>. The largest value: <code>max(metryki.values())</code>.'\nelif _w.endswith('.items'):\n    _o = 'Without parentheses the method does not run — print shows the method itself.'\nelif _w.startswith('[p for'):\n    _o = 'One variable gets the whole PAIR (a tuple). Unpack it: <code>for k, v in metryki.items()</code>.'\nelif not _w.startswith('list('):\n    _o = 'Without <code>list()</code> you get a \"view\" <code>dict_keys([...])</code> — it follows changes of the dictionary, but has no indices.'\nelse:\n    _o = {'keys': 'only the keys', 'values': 'only the values (ready for sum, max, mean)', 'items': 'pairs (key, value) — for <code>for k, v in …</code>'}[_w.split('.')[1].split('(')[0]] + '.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "max(dictionary)",
     "uwaga": "A dictionary alone in max() means the KEYS → you get \"precision\" (alphabetically last), not 0.92."
    },
    {
     "uwaga": "A view of the values has no indices → TypeError."
    }
   ]
  },
  "sens": "Use it when only the numbers matter, e.g. total sales from a \"city → amount\" dictionary. When you also want to know whose number it is, take <code>items()</code>."
 },
 "metoda-slowniki-dictionaries-mapowanie-klucz-wartosc-3": {
  "_nazwy": {
   "metryki": "metrics"
  },
  "regula": "items() gives (key, value) pairs — in a loop you have both the label and the number at once.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "what"
    }
   ],
   "dane": "_w = '''{W}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'keys() / values() / items() are \"views\", not lists — they have no numbers. First <code>list(...)</code>: <code>list(metryki.' + _w.split('.')[1].split('(')[0] + '())[0]</code>.'\nelif _w.startswith('max('):\n    _o = '<code>max(metryki)</code> compares the KEYS (alphabetically) → <code>\"precision\"</code>. The largest value: <code>max(metryki.values())</code>.'\nelif _w.endswith('.items'):\n    _o = 'Without parentheses the method does not run — print shows the method itself.'\nelif _w.startswith('[p for'):\n    _o = 'One variable gets the whole PAIR (a tuple). Unpack it: <code>for k, v in metryki.items()</code>.'\nelif not _w.startswith('list('):\n    _o = 'Without <code>list()</code> you get a \"view\" <code>dict_keys([...])</code> — it follows changes of the dictionary, but has no indices.'\nelse:\n    _o = {'keys': 'only the keys', 'values': 'only the values (ready for sum, max, mean)', 'items': 'pairs (key, value) — for <code>for k, v in …</code>'}[_w.split('.')[1].split('(')[0]] + '.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "one variable",
     "uwaga": "Without unpacking each element is a tuple (key, value)."
    },
    {
     "etykieta": "items without ()",
     "uwaga": "<code>metryki.items</code> without parentheses is just the method — it returns nothing."
    }
   ]
  },
  "dalej": [
   [
    null,
    "x, y = tuple"
   ],
   null,
   null
  ],
  "sens": "It is the most common way to go through a dictionary: <code>for k, v in d.items()</code>. It is useful for printing results, choosing pairs and building a new dictionary."
 },
 "metoda-slowniki-dictionaries-mapowanie-klucz-wartosc-9": {
  "_nazwy": {
   "parametry": "params"
  },
  "nazwa": "key in dictionary",
  "regula": "key in dictionary checks whether there is such a KEY (it does not look through the values).",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "searched"
    },
    {
     "etykieta": "where",
     "opcje": [
      [
       "dictionary"
      ],
      null,
      null
     ]
    }
   ],
   "dane": "_x, _g = {X}, '''{G}'''\n_w = eval(repr(_x) + ' in parametry' + _g)\n_gdzie = {'': 'in the KEYS', '.keys()': 'in the keys', '.values()': 'in the VALUES'}[_g]\n_o = f'<code>{_x!r} in parametry{_g}</code> searches {_gdzie} → <b>{_w}</b>.'\nif not _w and _g == '' and _x in parametry.values():\n    _o += ' 0.01 is a VALUE, not a key — <code>in dictionary</code> alone does not look through the values.'\nelif not _w and isinstance(_x, str) and _x.lower() in parametry:\n    _o += ' Letter case matters.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "value in the dictionary",
     "uwaga": "<code>0.01 in parametry</code> → False: in checks only the keys. By values: <code>in parametry.values()</code>."
    },
    {
     "uwaga": "Keys are texts — \"LR\" ≠ \"lr\"."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "x in list / text"
   ],
   [
    null,
    "x in set"
   ]
  ],
  "sens": "Use it before <code>d[key]</code> when you are not sure the key exists. This way you avoid a <code>KeyError</code>."
 },
 "metoda-slowniki-dictionaries-mapowanie-klucz-wartosc-6": {
  "_nazwy": {
   "zwrocone": "returned"
  },
  "nazwa": ".pop(key, default)",
  "regula": ".pop(key) takes a pair out of the dictionary and gives back its value; with a second argument it will not blow up when the key is missing.",
  "opis": "<p><code>pop(key, default)</code> — <code>default</code>: what to give back when the key is missing (without it → KeyError).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "key"
    },
    {
     "etykieta": "default"
    }
   ],
   "dane": "_k, _d = {K}, '''{D}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'the key is missing and no default value was given. With an uncertain key: <code>pop(key, None)</code>.'\nelif _k in ('accuracy', 'precision'):\n    _o = f'The key was there → <b>removed</b> from the dictionary, and its value ({zwrocone}) returned.'\nelse:\n    _o = f'The key is missing, but there is a default → you get <b>{zwrocone!r}</b>, the dictionary is unchanged.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "missing key",
     "uwaga": "pop without a default on a missing key → KeyError."
    },
    {
     "etykieta": "pop with None",
     "uwaga": "With the default None there is no error — this is how you safely remove \"if it is there\"."
    }
   ]
  },
  "dalej": [
   [
    null,
    "del d[key]"
   ],
   [
    null,
    ".get() (without removing)"
   ],
   [
    null,
    "pop() in a list"
   ]
  ]
 },
 "metoda-slowniki-dictionaries-mapowanie-klucz-wartosc-7": {
  "_nazwy": {
   "konfig": "config",
   "nowe": "new",
   "wynik": "result"
  },
  "nazwa": ".update(other)",
  "regula": "a.update(b) adds all pairs from b to the dictionary a — shared keys get the values from b.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "method"
    }
   ],
   "dane": "_o = '''{OP}'''\nif _blad:\n    _t = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'dictionaries are not added with a plus — joining is <code>a | b</code> or <code>{**a, **b}</code>.'\nelif wynik is None:\n    _t = '<code>update</code> changes <code>konfig</code> <b>IN PLACE</b> and returns None — that is why <code>wynik</code> is None.'\nelif isinstance(wynik, set):\n    _t = 'One star unpacks only the KEYS → you got a SET of keys, the values are gone. A dictionary is unpacked by two: <code>{**konfig}</code>.'\nelse:\n    _t = f'A NEW dictionary was created, the original is unchanged. With the shared key lr the dictionary <b>on the right / later</b> wins → lr = {wynik[\"lr\"]}.'\nif not _blad and wynik is None:\n    _t += f' With a shared key the new one wins → lr = {konfig[\"lr\"]}.'\n_rys = {'opis': _t}",
   "pulapki": [
    {
     "etykieta": "update changes the original",
     "uwaga": "After update the old settings are gone. When the original has to stay: <code>konfig | nowe</code> (a new dictionary)."
    },
    {
     "etykieta": "config + new",
     "uwaga": "Dictionaries are not added with a plus → TypeError."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "methods working in place → None"
   ]
  ],
  "sens": "A typical use: you have default settings and put your own on top. Only what you give changes, the rest stays."
 },
 "metoda-slowniki-dictionaries-mapowanie-klucz-wartosc-8": {
  "_nazwy": {
   "konfig": "config"
  },
  "nazwa": ".setdefault(key, value)",
  "regula": ".setdefault(key, value) gives back the value of the key; when the key is missing — it first inserts it with the given value.",
  "sens": "This is the grouping pattern: \"if there is no list for this class yet — create an empty one, then add to it\". <code>defaultdict(list)</code> does it shorter, and on tables — <code>groupby</code> in pandas.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "method"
    },
    {
     "etykieta": "key"
    }
   ],
   "dane": "_m, _k = '{M}', {K}\n_bylo = _k == 'lr'\nif _bylo:\n    _o = f'The key lr exists → both methods give back its value (0.01). <code>setdefault</code> does NOT overwrite an existing value.'\nelif _m == 'setdefault':\n    _o = 'momentum was not there → setdefault gave back 0.9 and <b>wrote</b> it into the dictionary.'\nelse:\n    _o = 'momentum was not there → get gave back 0.9, but <b>did not change</b> the dictionary.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "does not overwrite",
     "uwaga": "setdefault(\"lr\", 0.9) leaves 0.01. To change the value — a plain assignment <code>d[k] = v</code>."
    },
    {
     "etykieta": "get does not write",
     "uwaga": "get gives back the fallback, but nothing goes into the dictionary — when grouping, the list would \"disappear\"."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "groupby in pandas"
   ]
  ]
 },
 "tworzenie-i-laczenie-slownikow": {
  "title": "Creating and joining dictionaries",
  "intro": "<p>Besides the literal <code>{}</code> and the constructor <code>dict()</code>, you can build a dictionary with <code>dict.fromkeys()</code>. You merge two dictionaries with the <code>|</code> operator (a new dictionary) or <code>.update()</code> (in place).</p>"
 },
 "metoda-tworzenie-i-laczenie-slownikow-2": {
  "_nazwy": {
   "klucze": "metric_names",
   "wyniki": "scores"
  },
  "nazwa": "dict.fromkeys(keys, value)",
  "regula": "dict.fromkeys(keys, value) makes a dictionary in which every key gets the same starting value.",
  "sens": "Why: a quick start for a counter or a results table for a list of names known in advance — each one starts from the same value (in the example 0 points).",
  "opis": "<p><code>dict.fromkeys(keys, value)</code> — <code>value</code>: one shared starting value (None by default).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "start"
    },
    {
     "etykieta": "operation"
    }
   ],
   "dane": "_w, _op = '''{W}''', '''{OP}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'None has no append method — the starting value is not a list.'\nelif _op.startswith('.append') and _w == '[]':\n    _o = '<span class=\"zle\">All keys got THE SAME list</span> — an append to one key shows in all of them. Separate lists: <code>{k: [] for k in klucze}</code>.'\nelse:\n    _o = 'Every key gets the same starting value. An assignment (=) replaces the value under one key only.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "shared list",
     "uwaga": "fromkeys with [] gives every key THE SAME list — an append in one changes all of them."
    },
    {
     "uwaga": "A start of None is not a list → AttributeError."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "[[0]] * 3 (the same pitfall)"
   ],
   null
  ]
 },
 "metoda-tworzenie-i-laczenie-slownikow-3": {
  "_nazwy": {
   "konfig": "config",
   "nowe": "new",
   "wynik": "result"
  },
  "nazwa": "dict1 | dict2",
  "regula": "a | b makes a NEW dictionary from the pairs of both; with a shared key the right one (b) wins.",
  "sens": "The originals stay.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "method"
    }
   ],
   "dane": "_o = '''{OP}'''\nif _blad:\n    _t = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'dictionaries are not added with a plus — joining is <code>a | b</code> or <code>{**a, **b}</code>.'\nelif wynik is None:\n    _t = '<code>update</code> changes <code>konfig</code> <b>IN PLACE</b> and returns None — that is why <code>wynik</code> is None.'\nelif isinstance(wynik, set):\n    _t = 'One star unpacks only the KEYS → you got a SET of keys, the values are gone. A dictionary is unpacked by two: <code>{**konfig}</code>.'\nelse:\n    _t = f'A NEW dictionary was created, the original is unchanged. With the shared key lr the dictionary <b>on the right / later</b> wins → lr = {wynik[\"lr\"]}.'\nif not _blad and wynik is None:\n    _t += f' With a shared key the new one wins → lr = {konfig[\"lr\"]}.'\n_rys = {'opis': _t}",
   "pulapki": [
    {
     "etykieta": "reversed order",
     "uwaga": "<code>nowe | konfig</code> — now konfig wins (lr = 0.01). Put your settings ON THE RIGHT."
    },
    {
     "etykieta": "config + new",
     "uwaga": "Dictionaries are not added with a plus → TypeError."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "| in sets"
   ]
  ]
 },
 "metoda-tworzenie-i-laczenie-slownikow-6": {
  "_nazwy": {
   "konfig": "config",
   "nowe": "new",
   "wynik": "result"
  },
  "nazwa": "{**dictionary, ...} unpacking in a literal",
  "regula": "{**dictionary, key: value} makes a NEW dictionary: a copy of the old one plus added or overwritten pairs.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "method"
    }
   ],
   "dane": "_o = '''{OP}'''\nif _blad:\n    _t = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'dictionaries are not added with a plus — joining is <code>a | b</code> or <code>{**a, **b}</code>.'\nelif wynik is None:\n    _t = '<code>update</code> changes <code>konfig</code> <b>IN PLACE</b> and returns None — that is why <code>wynik</code> is None.'\nelif isinstance(wynik, set):\n    _t = 'One star unpacks only the KEYS → you got a SET of keys, the values are gone. A dictionary is unpacked by two: <code>{**konfig}</code>.'\nelse:\n    _t = f'A NEW dictionary was created, the original is unchanged. With the shared key lr the dictionary <b>on the right / later</b> wins → lr = {wynik[\"lr\"]}.'\nif not _blad and wynik is None:\n    _t += f' With a shared key the new one wins → lr = {konfig[\"lr\"]}.'\n_rys = {'opis': _t}",
   "pulapki": [
    {
     "etykieta": "order of unpacking",
     "uwaga": "<code>{**nowe, **konfig}</code> — the later one wins, so lr goes back to 0.01."
    },
    {
     "etykieta": "one star",
     "uwaga": "<code>{*konfig, *nowe}</code> is a set of KEYS, not a dictionary."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "*rest"
   ]
  ],
  "sens": "Use it when you want a variant of settings without spoiling the original, e.g. the same set of parameters with a different learning rate."
 },
 "metoda-tworzenie-i-laczenie-slownikow-4": {
  "_nazwy": {
   "nazwa": "name",
   "zrodlo": "source",
   "autor": "author",
   "rok": "year",
   "wydawca": "publisher",
   "wydawnictwo": "press",
   "brak": "missing"
  },
  "nazwa": "nested access d['a']['b']",
  "regula": "d['a']['b'] goes one level down: first you take the dictionary under 'a', then the value under 'b' from it.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "read"
    }
   ],
   "dane": "_d = '''{D}'''\nif _blad and 'AttributeError' in _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'the first <code>.get(\"wydawnictwo\")</code> gave back None, and None has no .get. Give an empty dictionary as the fallback: <code>.get(\"wydawnictwo\", {})</code>.'\nelif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('<code>\"autor\"</code> sits one level lower — in <code>info[\"zrodlo\"]</code>, not in info itself.' if '[\"autor\"]' in _d and 'zrodlo' not in _d else 'there is no key <code>\"wydawca\"</code> on the second level.') + ' Each bracket goes down exactly one level.'\nelif '.get(' in _d:\n    _o = 'The chain <code>.get(…, {})</code> passes through missing levels with no error and gives back the fallback.'\nelse:\n    _o = 'The first bracket gives the dictionary under <code>\"zrodlo\"</code>, the second — the value from it.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "wrong level",
     "uwaga": "<code>info[\"autor\"]</code> → KeyError: the author is in <code>info[\"zrodlo\"]</code>."
    },
    {
     "etykieta": "missing inside",
     "uwaga": "A missing key on any level → KeyError."
    },
    {
     "etykieta": ".get() without {}",
     "uwaga": "<code>info.get(\"wydawnictwo\").get(\"rok\")</code> → AttributeError: the first get gave back None."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "matrix[i][j]"
   ],
   [
    null,
    "json (nested data)"
   ]
  ],
  "sens": "This is how you read JSON data, e.g. an API response, where one dictionary holds others inside. Each pair of brackets is one level deeper."
 }
});
