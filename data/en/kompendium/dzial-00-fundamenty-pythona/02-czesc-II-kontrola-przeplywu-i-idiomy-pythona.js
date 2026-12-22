// EN — nakładka na data/kompendium/dzial-00-fundamenty-pythona/02-czesc-II-kontrola-przeplywu-i-idiomy-pythona.js
// Tylko pola po angielsku; null = zostaw polskie (np. kod na przycisku). Kontrola: _dev/narzedzia/en/spojnosc.py
Object.assign(window.EN_NAKLADKI = window.EN_NAKLADKI || {}, {
 "lex-py-funkcje": {
  "title": "Functions (def)"
 },
 "lex-py-comprehensions": {
  "title": "Comprehensions"
 },
 "lex-py-wyjatki": {
  "title": "Exceptions"
 },
 "lex-py-moduly": {
  "title": "Modules and files"
 },
 "definiowanie-funkcji-i-parametry-domyslne": {
  "title": "Functions (def, return)",
  "intro": "<p>Functions group logic and automate repetitive calculations. We define them with the word <code>def</code>; a description in triple quotes (a docstring) is the internal documentation.</p>"
 },
 "metoda-definiowanie-funkcji-i-parametry-domyslne-1": {
  "_nazwy": {
   "powitanie": "greet",
   "imie": "name",
   "Cześć": "Hello"
  },
  "regula": "def saves a \"recipe\" under a name — then you call it with one word on different data, instead of rewriting the same lines.",
  "sens": "The gain: you make a fix in one place, not in every copied line. The function name also says WHAT a piece of code does — it is easier to read later.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "call"
    },
    {
     "etykieta": "line above def"
    }
   ],
   "dane": "_w, _k = '''{W}''', '''{KOL}'''\nif _blad:\n    if 'NameError' in _blad:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'Python reads code from the top: at the moment of this call the function does not exist yet. <code>def</code> must stand HIGHER than the first use.'\n    elif 'missing' in _blad:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'the function has the parameter <code>imie</code> — you have to give a value when calling it: <code>powitanie(\"Ala\")</code>.'\n    else:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'one parameter = one argument. Two names need two calls (or two parameters in def).'\nelif _w == 'powitanie':\n    _o = 'Without parentheses the function does NOT run — print shows the \"recipe\" itself (&lt;function …&gt;). A call = the name + <code>()</code>.'\nelse:\n    _o = '<code>def</code> only saves the recipe; only <code>' + _w + '</code> runs it — the given name goes in place of the parameter <code>imie</code>.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "call before def",
     "uwaga": "A function has to be defined BEFORE you call it — a line above <code>def</code> ends with NameError."
    },
    {
     "etykieta": "without parentheses",
     "uwaga": "<code>print(powitanie)</code> does not call the function — it only shows &lt;function greet at 0x…&gt;."
    },
    {
     "etykieta": "missing argument",
     "uwaga": "A parameter without a default value is required: <code>powitanie()</code> → TypeError … missing 1 required positional argument."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "default parameter"
   ],
   null,
   [
    null,
    "method (a function in a class)"
   ],
   [
    null,
    ".apply(function) in pandas"
   ]
  ]
 },
 "metoda-definiowanie-funkcji-i-parametry-domyslne-3": {
  "_nazwy": {
   "suma": "add_up",
   "liczby": "numbers",
   "wynik": "result"
  },
  "regula": "return hands the result of a function \"outside\" (to a variable) and at the same moment ends the function.",
  "sens": "Thanks to return you can save, add or compare the result of a function — like any other number (in the ➕ <code>kwadrat()</code> example: <code>kwadrat(5) + 1</code> = 26).",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "after the loop"
      ],
      [
       "in the loop (too deep)"
      ],
      [
       "— (none)"
      ]
     ]
    },
    {
     "etykieta": "numbers"
    }
   ],
   "dane": "_odm = lambda n, a1, a2, a5: a1 if n == 1 else (a2 if n % 10 in (2, 3, 4) and n % 100 not in (12, 13, 14) else a5)\n_r, _l = '''{R}''', {L}\n_n = len(_l)\nif _r == '        return s':\n    _uz = [0] if _n else []\n    _o = 'return indented IN the loop ends the function already at the first element' + (f' — result {wynik} instead of {sum(_l)}.' if _n > 1 else '.') if _n else 'An empty list: the loop does not run even once, so the return in the loop NEVER happens — the function gives back None.'\nelif _r == '':\n    _uz = list(range(_n))\n    _o = 'The function calculated the sum, but did not HAND IT BACK — without <code>return</code> the result is <code>None</code>.'\nelse:\n    _uz = list(range(_n))\n    _o = f'The loop went through {_n} {_odm(_n, \"element\", \"elements\", \"elements\")}, then <code>return s</code> handed {wynik} to the variable <code>wynik</code>' + (' (empty list → 0).' if not _n else '.')\n_rys = {'rzedy': [{'etykieta': 'liczby', 'komorki': _l, 'podswietl': _uz, 'indeksy': True}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "return in the loop",
     "uwaga": "One indent too many: return runs in the first turn of the loop — <code>suma([3, 5, 8])</code> returns 3 instead of 16."
    },
    {
     "etykieta": "no return",
     "uwaga": "A function without <code>return</code> gives back <code>None</code> — even if it calculated everything inside."
    },
    {
     "etykieta": "empty list",
     "uwaga": "With an empty list the loop does not run even once, so the return hidden in the loop never happens — the result is <code>None</code> instead of 0."
    }
   ]
  },
  "dalej": [
   [
    null,
    "return vs print"
   ],
   null,
   null,
   null
  ],
  "inne_kody": [
   {
    "opis": "another example — adds: kwadrat"
   }
  ]
 },
 "metoda-py-return-vs-print": {
  "_nazwy": {
   "podwoj": "double"
  },
  "nazwa": "return  vs  print",
  "regula": "return HANDS BACK the result from a function for further calculation, while print only SHOWS it on the screen — nothing comes back from print.",
  "sens": "Conclusion: end calculating functions with return, and leave print for showing results.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "in the function"
    },
    {
     "etykieta": "next",
     "opcje": [
      null,
      null,
      [
       "— (nothing)"
      ]
     ]
    }
   ],
   "dane": "_c, _d = '''{CIALO}''', '''{DALEJ}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>x</code> holds <code>None</code> (the function only printed 10, it handed nothing back) — None + 1 cannot be calculated.'\nelif _c.startswith('print'):\n    _o = 'The function PRINTED 10 on the screen, but handed nothing back — <code>x</code> holds <code>None</code>. On the screen it looks similar, in the variable — empty.'\nelif not _d:\n    _o = '<code>return</code> prints nothing: 10 sits in <code>x</code> and waits. To see it, you need <code>print(x)</code>.'\nelse:\n    _o = '<code>return</code> handed 10 to <code>x</code> — you can keep calculating with it.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "print instead of return",
     "uwaga": "You see 10 on the screen, but <code>x</code> is <code>None</code> — print only shows, it hands nothing back."
    },
    {
     "etykieta": "calculating with the result of print",
     "uwaga": "<code>x + 1</code> → TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'. The classic symptom: \"the function returns None\"."
    },
    {
     "etykieta": "return shows nothing",
     "uwaga": "<code>return</code> alone does not print the result — in a script without <code>print</code> nothing appears."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "Series.map (needs return)"
   ]
  ],
  "inne_kody": [
   {
    "opis": "another example — adds: oddaj, pokaz"
   }
  ]
 },
 "metoda-definiowanie-funkcji-i-parametry-domyslne-2": {
  "_nazwy": {
   "dodaj": "add_item",
   "koszyk": "basket",
   "chleb": "bread",
   "mleko": "milk",
   "ser": "cheese",
   "masło": "butter"
  },
  "nazwa": "default parameter",
  "regula": "A default parameter has a ready value \"just in case\" — if you do not give one in the call, the function uses the one from def.",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "None check",
     "opcje": [
      [
       "yes"
      ],
      [
       "no"
      ]
     ]
    }
   ],
   "dane": "_d, _n = '''{D}''', '''{NONE}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>koszyk=None</code> without a check: None has no <code>.append</code>. You need to add <code>if koszyk is None: koszyk = []</code>.'\n    _rys = {'bez_rysunku': True, 'rzedy': [], 'opis': _o}\nelse:\n    if a is b:\n        _o = 'Calls without a basket share ONE list — the default <code>[]</code> is created once, at <code>def</code>. <code>\"mleko\"</code> was added to the basket with <code>\"chleb\"</code>.'\n    else:\n        _o = 'Without the argument the function takes the default value (everyone gets a new, empty basket); a given basket <code>[\"masło\"]</code> replaces it.'\n    _rys = {'rzedy': [{'etykieta': 'a', 'komorki': a}, {'etykieta': 'b', 'komorki': b, 'zle': list(range(len(b))) if a is b else []}, {'etykieta': 'c', 'komorki': c}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a list as the default",
     "uwaga": "<code>koszyk=[]</code> is created ONCE and is shared — the second call sees <code>\"chleb\"</code> from the first. Use <code>None</code> as the default."
    },
    {
     "etykieta": "None without a check",
     "uwaga": "<code>None.append</code> → AttributeError. None is only a marker for \"not given\" — you create the list inside."
    }
   ]
  },
  "dalej": [
   [
    null,
    "keyword arguments"
   ],
   null,
   null,
   [
    null,
    "a shared list in a class"
   ]
  ],
  "inne_kody": [
   {
    "opis": "another example — adds: brutto"
   }
  ],
  "sens": "Use it when one setting is usually enough and you change it only sometimes. Library functions work this way: <code>pd.read_csv</code> has dozens of parameters and you give one or two."
 },
 "metoda-py-argumenty-nazwane": {
  "_nazwy": {
   "imie": "name",
   "wiek": "age",
   "miasto": "city",
   "lat": "years"
  },
  "nazwa": "keyword arguments  f(x, name=value)",
  "regula": "An argument can be given by the parameter name (name=value) — then it is clear what each number means, and the order stops mattering.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "call"
    }
   ],
   "dane": "_w = '''{W}'''\nif _blad:\n    if 'Syntax' in _blad:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'positional arguments first, then keyword ones — never the other way round.'\n    elif 'missing' in _blad:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>miasto</code> is missing — every parameter without a default value has to be given (in order or by name).'\n    else:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>wiek</code> got a value twice: by position (30) and by name.'\nelif _w.startswith('opis(\"Pozna\\u0144\"'):\n    _o = 'No error, but a senseless result: by position ONLY the order counts — <code>\"Poznań\"</code> went into <code>imie</code>.'\nelif '=' in _w:\n    _o = 'By name the order does not matter — and you see at once which value is which.'\nelse:\n    _o = 'By position: the values go into the parameters in order (<code>imie, wiek, miasto</code>).'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "wrong order",
     "uwaga": "Positional arguments in the wrong order give NO error, only a wrong result: <code>\"Poznań, 30 lat, Ala\"</code>."
    },
    {
     "etykieta": "keyword before positional",
     "uwaga": "<code>opis(imie=\"Ala\", 30, …)</code> → SyntaxError: positional argument follows keyword argument."
    },
    {
     "etykieta": "missing argument",
     "uwaga": "A skipped parameter without a default value → TypeError … missing 1 required positional argument: <code>'miasto'</code>."
    }
   ]
  },
  "dalej": [
   [
    null,
    "default parameter"
   ],
   null,
   null,
   null
  ],
  "sens": "Use them whenever the bare value says nothing: <code>train_test_split(X, y, test_size=0.2)</code> can be read without opening the documentation."
 },
 "metoda-definiowanie-funkcji-i-parametry-domyslne-4": {
  "_nazwy": {
   "statystyki": "summary",
   "dane": "nums",
   "najm": "smallest",
   "najw": "largest",
   "srednia": "mean",
   "wynik": "result"
  },
  "nazwa": "returning several values",
  "regula": "return a, b, c hands back several results at once (as a tuple), which you unpack right away into several variables.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "receiving"
    }
   ],
   "dane": "_odb = '''{ODB}'''\n_naz = [x.strip() for x in _odb.split(',')]\n_wart = [-1, 8, 3.75]\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + (f'the function hands back 3 values, but there are {len(_naz)} names — the number of names must match.')\n    _rys = {'rzedy': [{'etykieta': 'return', 'komorki': _wart}, {'etykieta': 'names', 'komorki': _naz, 'zle': list(range(len(_naz)))}], 'opis': _o}\nelse:\n    _o = 'One name gets the WHOLE tuple <code>(-1, 8, 3.75)</code> — you reach the elements with <code>wynik[0]</code>, <code>wynik[1]</code>…' if len(_naz) == 1 else 'Three values → three names, in order: <code>najm</code> = −1, <code>najw</code> = 8, <code>srednia</code> = 3.75.'\n    _rys = {'rzedy': [{'etykieta': 'return', 'komorki': _wart, 'podswietl': [0, 1, 2]}, {'etykieta': 'names', 'komorki': _naz}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "too few names",
     "uwaga": "Two names for three values → ValueError: too many values to unpack (expected 2)."
    },
    {
     "etykieta": "too many names",
     "uwaga": "Four names for three values → ValueError: not enough values to unpack (expected 4, got 3)."
    },
    {
     "etykieta": "one name = a tuple",
     "uwaga": "No error, but <code>wynik</code> holds a tuple, not a number — <code>wynik + 1</code> would not work."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "unpacking x, y = tuple"
   ],
   [
    null,
    "*rest"
   ],
   [
    null,
    "train_test_split (4 results)"
   ]
  ],
  "sens": "Use it when results are made together and needed together, e.g. the minimum, maximum and mean of the same data. In the same way <code>train_test_split</code> returns four sets at once."
 },
 "metoda-definiowanie-funkcji-i-parametry-domyslne-5": {
  "_nazwy": {
   "srednia": "mean_of",
   "liczby": "numbers",
   "wynik": "result",
   "Zwraca": "Returns",
   "średnią": "average",
   "listy": "value"
  },
  "regula": "A docstring is the description of a function in triple quotes, in the first line of its body — help() shows it.",
  "sens": "Why: in a month (or someone else) knows at once what the function does and what it returns — without reading its code.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "description",
     "opcje": [
      null,
      [
       "comment #"
      ],
      [
       "text below code"
      ],
      [
       "— (none)"
      ]
     ]
    }
   ],
   "dane": "_d = '''{DOC}'''\nif '#' in _d:\n    _o = 'A <code>#</code> comment disappears when the code runs — <code>__doc__</code> is <code>None</code>. The description for <code>help()</code> must be text in quotes.'\nelif 'wynik' in _d:\n    _o = 'Text in triple quotes, but NOT in the first line of the body — it is an ordinary string that does nothing; <code>__doc__</code> = <code>None</code>.'\nelif not _d:\n    _o = 'Without a description <code>__doc__</code> is <code>None</code> — <code>help(srednia)</code> shows only the name and the parameters.'\nelse:\n    _o = 'The first line of the body in quotes = a docstring. It stays in the function: <code>srednia.__doc__</code>, <code>help(srednia)</code>, Shift+Tab in Jupyter.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "comment instead of a docstring",
     "uwaga": "<code># description</code> is a note for the person reading the code — Python skips it, <code>__doc__</code> gives None."
    },
    {
     "etykieta": "not in the first line",
     "uwaga": "A docstring must be the FIRST statement in the function. Below another line it is an ordinary string — <code>__doc__</code> gives None."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "class (has a docstring too)"
   ],
   null
  ]
 },
 "metoda-py-args-kwargs": {
  "_nazwy": {
   "raport": "report",
   "miasto": "city",
   "rok": "year"
  },
  "nazwa": "*args  and  **kwargs",
  "regula": "*args collects any number of \"positional\" arguments into a tuple, and **kwargs — any number of \"named\" arguments into a dictionary.",
  "sens": "You meet them mainly in other people's functions — e.g. plotting functions accept any parameters and pass them on. The stars are what matters; the names args / kwargs are just a habit.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "arguments",
     "opcje": [
      null,
      null,
      null,
      null,
      [
       "— (nothing)"
      ],
      null
     ]
    }
   ],
   "dane": "_w = '''{W}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'keyword arguments (<code>miasto=…</code>) must stand AFTER the positional ones.'\n    _rys = {'bez_rysunku': True, 'rzedy': [], 'opis': _o}\nelse:\n    _a, _k = eval('(lambda *a, **k: (a, k))(' + _w + ')')\n    if _w == '[3, 5, 8]':\n        _o = 'The whole list is ONE argument — <code>args</code> = a tuple with one list inside. A star in the call (<code>*[3, 5, 8]</code>) spreads it into 3 numbers.'\n    elif _w.startswith('*['):\n        _o = '<code>*list</code> in a call spreads the list into separate arguments — <code>args</code> gets 3 numbers.'\n    elif _w.startswith('**'):\n        _o = '<code>**dictionary</code> spreads the dictionary into keyword arguments — they go into <code>kwargs</code>.'\n    elif not _w:\n        _o = 'Without arguments: <code>args</code> = an empty tuple, <code>kwargs</code> = an empty dictionary — no error.'\n    else:\n        _o = 'Without a name → into the tuple <code>args</code>; with a name → into the dictionary <code>kwargs</code>.'\n    _rys = {'rzedy': [{'etykieta': 'args', 'komorki': [str(x) for x in _a], 'podswietl': list(range(len(_a)))}, {'etykieta': 'kwargs', 'komorki': [k + '=' + str(v) for k, v in _k.items()]}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a list instead of numbers",
     "uwaga": "A function like <code>suma(*liczby)</code> would get a list instead of numbers (TypeError when adding). <code>raport([3, 5, 8])</code> → args = ([3, 5, 8],). Spread it: <code>*[3, 5, 8]</code>."
    },
    {
     "etykieta": "keyword before positional",
     "uwaga": "<code>raport(miasto=\"Poznań\", 3)</code> → SyntaxError: positional argument follows keyword argument."
    }
   ]
  },
  "dalej": [
   [
    null,
    "keyword arguments"
   ],
   [
    null,
    "first, *rest"
   ],
   [
    null,
    "{**dictionary}"
   ],
   [
    null,
    "default parameter"
   ]
  ]
 },
 "metoda-definiowanie-funkcji-i-parametry-domyslne-6": {
  "_nazwy": {
   "silnia": "factorial"
  },
  "nazwa": "recursive function",
  "regula": "A recursive function solves a task by calling itself for a smaller piece — until it reaches a case so simple that it knows the answer right away.",
  "sens": "In the example factorial(5) = 5 · factorial(4) = … = 5·4·3·2·1 = 120. In data analysis recursion is rare — you meet it mainly with \"tree-like\" structures (folders, decision trees).",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "stop condition",
     "opcje": [
      null,
      null,
      [
       "— (none)"
      ]
     ]
    }
   ],
   "dane": "_st, _n = '''{STOP}''', {N}\nif _blad:\n    if not _st:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'without a stop condition the function calls itself endlessly (5, 4, 3, …, −995) — Python stops after about 1000 calls.'\n    elif '==' in _st:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + f'the condition <code>n == 1</code> does not catch {_n}: n falls 0, −1, −2… and never hits 1. Safer: <code>n &lt;= 1</code>.'\n    else:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + f'{_n} calls \"deep down\" exceed the Python limit (about 1000). Such calculations are done with a loop or <code>math.factorial</code>.'\n    _rys = {'bez_rysunku': True, 'galezie': [], 'opis': _o}\nelse:\n    _w = []\n    _ch = list(range(_n, 0, -1)) if _n >= 1 else [_n]\n    _f = 1\n    _val = {}\n    for _x in reversed(_ch):\n        _f = 1 if _x <= 1 else _x * _f\n        _val[_x] = _f\n    for _i, _x in enumerate(_ch):\n        _w.append('  ' * _i + (f'silnia({_x}) = {_x} · silnia({_x - 1}) = {_val[_x]}' if _x > 1 else f'silnia({_x}) = 1   ← stop condition'))\n    _o = (f'Each call waits for a smaller one: silnia({_n}) → silnia({_n - 1}) → … → silnia(1) = 1 (stop). Then the results come back up.' if _n > 1\n          else f'silnia({_n}) hits the stop condition <code>n &lt;= 1</code> at once → 1 (0! = 1 by convention).')\n    _rys = {'galezie': _w, 'aktywne': list(range(len(_w))), 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "no stop condition",
     "uwaga": "Without a \"stop\" case the function calls itself forever → RecursionError: maximum recursion depth exceeded."
    },
    {
     "etykieta": "== 1 and n = 0",
     "uwaga": "<code>silnia(0)</code> with the condition <code>n == 1</code> skips the one and runs into negatives → RecursionError. The stop condition must catch ALL the smallest cases."
    },
    {
     "etykieta": "too deep: n = 5000",
     "uwaga": "Even correct recursion has a limit of about 1000 levels — <code>silnia(5000)</code> → RecursionError. A loop does not have this problem."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "the same with a for loop"
   ],
   null,
   [
    null,
    "if (stop condition)"
   ]
  ]
 },
 "funkcje-anonimowe-lambda-i-sortowanie": {
  "title": "Anonymous functions (lambda)",
  "intro": "<p>A lambda is a concise, nameless function in one line. You meet it most often as the <code>key</code> argument in <code>sorted()</code>, where it defines a custom ordering criterion.</p>"
 },
 "metoda-funkcje-anonimowe-lambda-i-sortowanie-1": {
  "regula": "lambda is a mini-function without a name in one line — \"take x, give back the result of the expression\" — usually passed straight to another function.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "expression"
    },
    null
   ],
   "dane": "_c, _x = '''{C}''', {X}\nif _blad:\n    if 'Syntax' in _blad:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'in a lambda you do NOT write <code>return</code> — the result of the expression is returned by itself.'\n    else:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'lambda does not check types: number + text does not work. First <code>str(x)</code>.'\n    _rys = {'bez_rysunku': True, 'linie': [], 'opis': _o}\nelse:\n    _v = f(_x)\n    if isinstance(_v, str):\n        _rys = {'bez_rysunku': True, 'linie': [], 'opis': f'\"take x, give back {_c}\" — for x = {_x} the result is the text {_v!r}.'}\n    else:\n        _xs = list(range(-3, 22))\n        _rys = {'linie': [{'xy': [[t, float(f(t))] for t in _xs], 'etykieta': _c}], 'znacznik': [_x, float(_v)],\n                'opis': f'\"take x, give back {_c}\" — for x = {_x} the lambda returns <b>{_v}</b>' + (' (True/False — 1/0 on the chart).' if isinstance(_v, bool) else '.')}",
   "pulapki": [
    {
     "etykieta": "return in a lambda",
     "uwaga": "<code>lambda x: return x * 2</code> → SyntaxError. A lambda is just an expression, without the word return."
    },
    {
     "etykieta": "number + text",
     "uwaga": "<code>x + \"!\"</code> for a number → TypeError: unsupported operand type(s) for +: 'int' and 'str'. Convert: <code>str(x) + \"!\"</code>."
    }
   ]
  },
  "inne_kody": [
   {
    "opis": "another example — adds: map, podwoj"
   }
  ],
  "sens": "Use it where a function is needed once: <code>sorted(people, key=lambda p: p[\"age\"])</code> or <code>df.apply(lambda r: …)</code>. Write longer logic with an ordinary <code>def</code>."
 },
 "metoda-funkcje-anonimowe-lambda-i-sortowanie-2": {
  "_nazwy": {
   "produkty": "products",
   "posort": "ranked",
   "nazwa": "item",
   "wart": "value",
   "mysz": "mouse",
   "klawiatura": "keyboard"
  },
  "regula": "sorted(..., key=function) sorts by what the function calculates from each element — e.g. by price, by length, by number instead of by text.",
  "opis": "<p><code>key</code> — a function calculated for each element (its results are compared); <code>reverse=True</code> — descending.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "products",
     "opcje": [
      [
       "numeric values"
      ],
      [
       "values as text"
      ]
     ]
    },
    null,
    null
   ],
   "dane": "_k, _r, _l = '''{K}''', {R}, '''{L}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>key=</code> needs a FUNCTION (e.g. <code>lambda p: p[\"wart\"]</code>). Python tries to calculate <code>p[\"wart\"]</code> alone right away — and <code>p</code> does not exist yet.'\n    _rys = {'bez_rysunku': True, 'rzedy': [], 'opis': _o}\nelse:\n    _naz = [p['nazwa'] for p in posort]; _w = [p['wart'] for p in posort]\n    if isinstance(produkty[0]['wart'], str) and 'wart' in _k:\n        _o = 'The values are TEXT — the comparison goes character by character: \"600\" &gt; \"387\" &gt; \"1800\". A numeric key: <code>lambda p: int(p[\"wart\"])</code>.'\n    elif 'len' in _k:\n        _o = 'Key = the length of the name: the numbers (lengths) are compared — the elements stay whole.'\n    elif 'nazwa' in _k:\n        _o = 'Key = the name → alphabetical order' + (' from the end (reverse=True).' if _r else '.')\n    else:\n        _o = 'For each dictionary the lambda calculates <code>p[\"wart\"]</code>; these numbers are sorted' + (', descending.' if _r else ', ascending.')\n    _rys = {'rzedy': [{'etykieta': 'nazwa', 'komorki': _naz}, {'etykieta': 'key', 'komorki': [eval(_k[10:], {'p': p}) for p in posort] if _k.startswith('lambda') else _w, 'podswietl': list(range(len(_w)))}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "numbers as text",
     "uwaga": "Values read from a file are often text: \"600\" &gt; \"387\" &gt; \"1800\" (character by character). The key <code>int(p[\"wart\"])</code> fixes the order."
    },
    {
     "etykieta": "key without lambda",
     "uwaga": "<code>key=p[\"wart\"]</code> → NameError: name 'p' is not defined. key takes a function that sorted calls for each element."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   null
  ]
 },
 "list-comprehensions-skladnia-i-transformacja": {
  "title": "List comprehensions",
  "intro": "<p>A concise way to create a list from another collection: <code>[expression for element in collection]</code>. You can add a filtering condition.</p>"
 },
 "metoda-list-comprehensions-skladnia-i-transformacja-1": {
  "nazwa": "[expr for x in coll]",
  "regula": "A list comprehension makes a new list by transforming each element of the old one with one pattern — in one line instead of a loop with append.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "expression"
    }
   ],
   "dane": "_w = '''{W}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'in the expression use THE name that stands after <code>for</code> — here it is <code>f</code>, not <code>x</code>.'\n    _rys = {'rzedy': [{'etykieta': 'temp_f', 'komorki': temp_f}], 'opis': _o}\nelse:\n    if _w.startswith('print'):\n        _o = 'print printed each value, but what went into the list is what print RETURNS — <code>None</code>. For printing alone use a plain for loop.'\n    elif _w == 'f > 50':\n        _o = 'The expression can also be a condition — you get a list of True/False (of the same length).'\n    else:\n        _o = f'Each element went through the same pattern <code>{_w}</code> — the new list has the same number of elements (3), the old one is unchanged.'\n    _rys = {'rzedy': [{'etykieta': 'temp_f', 'komorki': temp_f}, {'etykieta': 'temp_c', 'komorki': [str(x) for x in temp_c], 'podswietl': [0, 1, 2], 'zle': [0, 1, 2] if _w.startswith('print') else []}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "print inside",
     "uwaga": "<code>[print(f) for f in …]</code> prints the numbers, but builds a useless list <code>[None, None, None]</code>."
    },
    {
     "etykieta": "a different variable name",
     "uwaga": "<code>[x * 2 for f in temp_f]</code> → NameError: name 'x' is not defined. The name in the expression = the name after <code>for</code>."
    }
   ]
  },
  "dalej": [
   [
    null,
    "[… if condition]"
   ],
   null,
   null,
   [
    null,
    "(… for …) generator"
   ]
  ],
  "sens": "Use it for simple conversions of a whole list: temperatures, prices with tax, names to lower case. When it gets crowded inside, go back to an ordinary loop."
 },
 "metoda-list-comprehensions-skladnia-i-transformacja-2": {
  "_nazwy": {
   "transakcje": "transactions",
   "duze": "large"
  },
  "nazwa": "[expr for x in coll if condition]",
  "regula": "An if at the END of a comprehension is a sieve: only the elements meeting the condition go into the new list (you can transform them on the way).",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "threshold"
    },
    {
     "etykieta": "comparison"
    },
    null
   ],
   "dane": "_odm = lambda n, a1, a2, a5: a1 if n == 1 else (a2 if n % 10 in (2, 3, 4) and n % 100 not in (12, 13, 14) else a5)\n_op, _p = '''{OP}''', {PROG}\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>if</code> at the end is a SIEVE — it has no <code>else</code>. When you want to PUT something in instead of dropping it: <code>[t if t &gt; 100 else 0 for t in …]</code> (if…else at the front).'\n    _rys = {'rzedy': [{'etykieta': 'transakcje', 'komorki': [120, 45, 980, 15, 500]}], 'opis': _o}\nelse:\n    _ok = [i for i, t in enumerate(transakcje) if eval(f't {_op} {_p}', {'t': t})]\n    _n = len(duze)\n    if not _n:\n        _o = f'No element meets <code>t {_op} {_p}</code> → an empty list <code>[]</code> (no error). A later <code>max(duze)</code> would crash with ValueError.'\n    elif _op == '>' and _p in transakcje:\n        _o = f'<code>&gt;</code> skips the boundary itself: {_p} drops out. If {_p} should count — <code>&gt;=</code>.'\n    else:\n        _o = f'{_n} of 5 passed — the rest (crossed out) fell out in the sieve <code>t {_op} {_p}</code>.'\n    _rys = {'rzedy': [{'etykieta': 'transakcje', 'komorki': transakcje, 'podswietl': _ok, 'zle': [i for i in range(5) if i not in _ok]}, {'etykieta': 'duze', 'komorki': duze}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "else at the end",
     "uwaga": "<code>[t for t in x if t &gt; 100 else 0]</code> → SyntaxError. An if at the end only filters; \"put in instead\" is <code>X if C else Y</code> at the front."
    },
    {
     "etykieta": "boundary 120",
     "uwaga": "<code>t &gt; 120</code> drops 120 itself — with thresholds decide consciously: <code>&gt;</code> or <code>&gt;=</code>."
    },
    {
     "etykieta": "nobody passed",
     "uwaga": "With the threshold 1000 the list is empty — no error. The trouble comes later: <code>max([])</code> → ValueError."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "[expr for x in coll]"
   ],
   [
    null,
    "comparisons"
   ]
  ],
  "sens": "Use it to choose data from a list: only large transactions, only non-empty fields, only files with a given ending."
 },
 "metoda-list-comprehensions-skladnia-i-transformacja-3": {
  "_nazwy": {
   "temperatury": "temperatures",
   "ciepło": "warm",
   "chłodno": "cool"
  },
  "nazwa": "[X if C else Y for x in coll]",
  "regula": "X if condition else Y at the START of a comprehension chooses a value for each element — nothing disappears, each one gets X or Y.",
  "sens": "Remember where the if goes: at the END — a sieve (elements can drop out), at the START together with else — a choice of value (the number of elements stays the same).",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "threshold"
    },
    {
     "etykieta": "comparison"
    },
    {
     "opcje": [
      null,
      [
       "— (without else)"
      ]
     ]
    }
   ],
   "dane": "_op, _p = '''{OP}''', {P}\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'an if AT THE FRONT chooses a value for each element, so <code>else</code> is required — each one has to get something.'\n    _rys = {'rzedy': [{'etykieta': 'temperatury', 'komorki': [18, 25, 31, 12]}], 'opis': _o}\nelse:\n    _g = [0 if k == 'ciepło' else 1 for k in opis]\n    if _op == '>' and _p in temperatury:\n        _o = f'<code>t &gt; {_p}</code> — {_p} itself goes to <code>\"chłodno\"</code>. The boundary belongs to <code>\"ciepło\"</code> only with <code>&gt;=</code>.'\n    else:\n        _o = f'Nobody disappears: each of the 4 readings got <code>\"ciepło\"</code> or <code>\"chłodno\"</code> (threshold {_p}).'\n    _rys = {'rzedy': [{'etykieta': 'temperatury', 'komorki': temperatury, 'grupy': _g}, {'etykieta': 'opis', 'komorki': opis, 'grupy': _g}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without else",
     "uwaga": "<code>[\"ciepło\" if t &gt;= 25 for t in temperatury]</code> → SyntaxError: expected 'else' after 'if' expression."
    },
    {
     "etykieta": "boundary: > instead of >=",
     "uwaga": "25 degrees with <code>t &gt; 25</code> is <code>\"chłodno\"</code> — the boundary moved to the other side."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "[… if condition] (sieve)"
   ],
   null,
   [
    null,
    "pd.cut (thresholds into categories)"
   ]
  ]
 },
 "metoda-list-comprehensions-skladnia-i-transformacja-4": {
  "_nazwy": {
   "macierz": "matrix",
   "wiersz": "row",
   "wynik": "result"
  },
  "nazwa": "nested and flattening comprehensions",
  "regula": "Two for clauses in one comprehension go \"row by row, element by element\" — this is how you flatten a list of lists or build a 2D table.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "matrix"
    },
    null
   ],
   "dane": "_w = '''{W}'''\n_rz = [{'etykieta': f'wiersz {i}', 'komorki': [str(x) for x in r]} for i, r in enumerate(macierz)]\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'the loops stand in the wrong order. Write them like two plain loops one under the other: first <code>for wiersz in macierz</code>, then <code>for x in wiersz</code>.'\n    _rys = {'rzedy': _rz, 'opis': _o}\nelse:\n    _lst = [x for x in wynik if isinstance(x, list)]\n    if _w.startswith('[[') or _w.startswith('[wiersz'):\n        _o = 'One loop goes only over the ROWS — the result stays a list of lists.' if _w.startswith('[wiersz') else 'A comprehension in a comprehension: the 2D structure stays, each element changes.'\n    elif _lst:\n        _o = 'It flattens only ONE level: <code>[4, 5]</code> was an element of a row, so it stays a list. Deeper nesting — another loop or recursion.'\n    else:\n        _o = f'First the outer loop (rows), inside it the inner one (elements) — {len(wynik)} elements in one list.'\n    _rys = {'rzedy': _rz + [{'etykieta': 'wynik', 'komorki': [str(x) for x in wynik], 'podswietl': list(range(len(wynik))), 'zle': [i for i, x in enumerate(wynik) if isinstance(x, list)]}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "reversed order of for",
     "uwaga": "<code>[x for x in wiersz for wiersz in macierz]</code> → NameError: name 'wiersz' is not defined. The outer loop comes first."
    },
    {
     "etykieta": "deeper nesting",
     "uwaga": "Two for clauses flatten one level — <code>[4, 5]</code> stays a list inside the result."
    },
    {
     "etykieta": "one loop does not flatten",
     "uwaga": "<code>[wiersz for wiersz in macierz]</code> is a copy of the list of lists — flattening needs two for clauses."
    }
   ]
  },
  "dalej": [
   [
    null,
    "nested loops"
   ],
   null,
   [
    null,
    "[expr for x in coll]"
   ],
   [
    null,
    "pd.DataFrame (a table from a list)"
   ]
  ],
  "sens": "Flattening is useful when each file or page gave a separate list and you want one common list. With three or more <code>for</code> parts an ordinary loop is easier to read."
 },
 "zbiory-i-slowniki-set-dictionary-comprehensions": {
  "title": "Set and dict comprehensions",
  "intro": "<p>The same mechanism for sets (curly braces <code>{}</code>) and dictionaries (<code>{key: value ...}</code>).</p>"
 },
 "metoda-zbiory-i-slowniki-set-dictionary-comprehensions-1": {
  "_nazwy": {
   "kody": "codes",
   "unikalne": "distinct"
  },
  "nazwa": "{x for x in coll}",
  "regula": "A set comprehension (in curly braces) builds a set — duplicates disappear by themselves.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "expression"
    }
   ],
   "dane": "_odm = lambda n, a1, a2, a5: a1 if n == 1 else (a2 if n % 10 in (2, 3, 4) and n % 100 not in (12, 13, 14) else a5)\n_w = '''{W}'''\n_t = type(unikalne).__name__\n_n = len(unikalne)\nif _t == 'dict':\n    _o = 'Empty curly braces <code>{}</code> are a DICTIONARY, not a set. Only <code>set()</code> creates an empty set.'\nelif _t == 'list':\n    _o = f'Square brackets = a list: duplicates stay ({_n} {_odm(_n, \"element\", \"elements\", \"elements\")}).'\nelif _w.startswith('{k for'):\n    _o = f'A set removes only IDENTICAL values — \"de\" and \"DE\" are two different strings for Python, hence {_n}.'\nelif _t == 'set' and not _n:\n    _o = '<code>set()</code> — an empty set (not a dictionary).'\nelse:\n    _o = f'Curly braces without a colon = a set: of 5 codes {_n} unique ones are left (<code>.upper()</code> evened out the letter case first).'\n_rys = {'rzedy': [{'etykieta': 'kody', 'komorki': kody}, {'etykieta': _t, 'komorki': sorted(unikalne) if _t != 'list' else unikalne, 'podswietl': list(range(_n))}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "letter case",
     "uwaga": "\"de\" and \"DE\" are different strings — a set will not merge them. Make them uniform first: <code>k.upper()</code> or <code>k.lower()</code>."
    },
    {
     "etykieta": "{} is a dictionary",
     "uwaga": "<code>type({})</code> → dict. An empty set is <code>set()</code>."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "[… for …] (with duplicates)"
   ],
   [
    null,
    "unique() / nunique() in pandas"
   ]
  ],
  "sens": "Use it when values must be cleaned up and repeats removed at the same time, e.g. to unify the letter case in country codes."
 },
 "metoda-zbiory-i-slowniki-set-dictionary-comprehensions-2": {
  "_nazwy": {
   "surowe": "raw",
   "znorm": "normalized"
  },
  "regula": "A dict comprehension builds a dictionary in one line — for each element you set the key and the value (key: value).",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "key"
    },
    {
     "etykieta": "value",
     "opcje": [
      null,
      [
       "— (none)"
      ]
     ]
    },
    {
     "etykieta": "loop over"
    }
   ],
   "dane": "_k, _v, _it = '''{K}''', '''{V}''', '''{IT}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'without <code>.items()</code> a loop over a dictionary gives only the KEYS (strings) — <code>k, v</code> tries to split a string into two letters. Key–value pairs come from <code>.items()</code>.'\n    _rys = {'bez_rysunku': True, 'rzedy': [], 'opis': _o}\nelse:\n    _t = type(znorm).__name__\n    if _t == 'set':\n        _o = 'Without <code>: v</code> it is a set (only keys) — a dictionary needs a pair <code>key: value</code>.'\n        _po = sorted(znorm)\n    elif len(znorm) < len(surowe):\n        _o = f'Two keys gave the same new key — the LAST value stays, the earlier one disappears without a warning ({len(surowe)} → {len(znorm)}).'\n        _po = [f'{k}: {v}' for k, v in znorm.items()]\n    else:\n        _o = 'For each pair (k, v) a pair <code>' + _k + ': v</code> is created — keys changed, values the same.'\n        _po = [f'{k}: {v}' for k, v in znorm.items()]\n    _rys = {'rzedy': [{'etykieta': 'surowe', 'komorki': list(surowe)}, {'etykieta': _t, 'komorki': _po, 'podswietl': list(range(len(_po)))}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "keys merge",
     "uwaga": "<code>k[:6].lower()</code> turns <code>\"MIASTO\"</code> and <code>\"Miasto_rej\"</code> into the same key <code>\"miasto\"</code> — only <code>\"Gniezno\"</code> is left, <code>\"Poznań\"</code> disappears."
    },
    {
     "etykieta": "without : v",
     "uwaga": "<code>{k.lower() for …}</code> without a colon is a SET of keys, not a dictionary."
    },
    {
     "etykieta": "without .items()",
     "uwaga": "<code>for k, v in surowe</code> → ValueError: too many values to unpack — a loop over a dictionary gives only the keys."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "Series.map(dictionary)"
   ]
  ],
  "sens": "Use it to rework dictionaries: fix key names, convert values, keep selected pairs. This is also how you build a \"name → number\" map."
 },
 "generatory-i-pomiar-wydajnosci": {
  "title": "Generator expression",
  "intro": "<p>A generator expression <code>(x for x in ...)</code> is the lazy sister of a list comprehension — it does not create a list in memory, it gives values on demand (it saves memory with large collections).</p>"
 },
 "metoda-generatory-i-pomiar-wydajnosci-1": {
  "_nazwy": {
   "dane": "squares"
  },
  "nazwa": "generator expression (x for x in ...)",
  "regula": "A generator expression (in round parentheses) does not build a list — it gives the next values only on demand and can be gone through only once.",
  "sens": "It pays off with large data: the sum of a million squares does not have to keep a million numbers in memory at once.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data",
     "opcje": [
      [
       "generator ( )"
      ],
      [
       "list [ ]"
      ]
     ]
    },
    {
     "etykieta": "second use",
     "opcje": [
      [
       "— (nothing)"
      ],
      null,
      null,
      null
     ]
    }
   ],
   "dane": "_g, _d = '''{G}''', '''{DRUGI}'''\n_gen = _g.startswith('(')\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'a generator does not know how many elements it has — it counts them only while going through. <code>len()</code> works on a list.'\nelif _d and _gen:\n    _o = 'The generator is already USED UP after the first <code>sum</code> — the second pass has nothing to count (0 / an empty list). Need the result several times → make a list.'\nelif _gen:\n    _o = 'Round parentheses = a generator: the values 0, 1, 4, 9, 16 are created on the fly, without a list in memory. It is enough for one pass.'\nelse:\n    _o = 'A list keeps all values in memory — you can go through it many times and ask for <code>len</code>.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "second sum",
     "uwaga": "A second <code>sum(dane)</code> on a generator gives 0 — no error, silently. A generator can be gone through only once."
    },
    {
     "etykieta": "list after use",
     "uwaga": "<code>list(dane)</code> after the first pass → <code>[]</code>."
    },
    {
     "etykieta": "len(generator)",
     "uwaga": "<code>len(dane)</code> → TypeError: object of type 'generator' has no len()."
    }
   ]
  },
  "dalej": [
   [
    null,
    "[… for …] list"
   ],
   [
    null,
    "time.perf_counter (measuring)"
   ],
   [
    null,
    "a generator for a one-time pass"
   ],
   null
  ]
 },
 "lex-py-k-wyjatki": {
  "title": "try / except — error handling",
  "intro": "<p>An exception is an error raised while the program is running. <code>try</code> / <code>except</code> lets you catch it and handle it instead of stopping the whole script; <code>raise</code> raises an error yourself.</p>"
 },
 "metoda-obsluga-bledow-1": {
  "_nazwy": {
   "licznik": "numerator",
   "licznk": "numeratr",
   "wynik": "result",
   "Nie": "Do",
   "można": "not",
   "dzielić": "divide",
   "przez": "by",
   "pomijam": "skipping",
   "dalej": "next"
  },
  "regula": "try/except is a safety net: if the code in try crashes, plan B from except runs instead of stopping the program.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "numerator"
    },
    {
     "etykieta": "divisor",
     "opcje": [
      null,
      [
       "numeratr (typo)"
      ]
     ]
    },
    {
     "opcje": [
      null,
      [
       "— (bare except)"
      ]
     ]
    }
   ],
   "dane": "_z, _e, _d = '''{ZM}''', '''{E}''', {D}\n_gal = ['try:  wynik = 10 / ' + _z, 'print(\"wynik:\", …)', 'except' + _e + ':  plan B', 'print(\"dalej…\")']\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'a typo (<code>licznk</code>) is a NameError, and except catches only ZeroDivisionError — the error comes to the surface and you see it at once. That is how it should be.'\n    _ak = [0]\nelif _z != 'licznik':\n    _o = 'A bare <code>except:</code> caught the typo (NameError) and printed the \"division by zero\" message — the message lies, and the real error is hidden.'\n    _ak = [0, 2, 3]\nelif _d == 0:\n    _o = 'An error in the FIRST line of try → the rest of the block (printing the result) is skipped, a jump to except, then the program goes on.'\n    _ak = [0, 2, 3]\nelse:\n    _o = f'10 / {_d} worked → the whole try ran, except skipped.'\n    _ak = [0, 1, 3]\n_rys = {'galezie': _gal, 'aktywne': _ak, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "bare except",
     "uwaga": "<code>except:</code> without a type catches EVERYTHING, also a typo — you get a misleading message instead of NameError."
    },
    {
     "etykieta": "division by 0",
     "uwaga": "The error stops try at that point — <code>print(\"wynik:\")</code> does not run, but the program does not stop."
    }
   ]
  },
  "dalej": [
   [
    null,
    "except SpecificError"
   ]
  ],
  "sens": "Use it where an error can come from outside: a missing file, a bad number format, a broken connection. Keep in <code>try</code> only the line that may fail."
 },
 "metoda-obsluga-bledow-2": {
  "_nazwy": {
   "liczba": "number",
   "To": "Not",
   "nie": "an",
   "jest": "acceptable",
   "poprawna": "whole",
   "sto": "hundred"
  },
  "nazwa": "except SpecificError",
  "regula": "except with an error name catches only that one kind of problem — other errors still stop the program (and that is good, because you see them).",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "text"
    },
    null
   ],
   "dane": "_x, _e = '''{X}''', '''{E}'''\n_gal = ['try:  liczba = int(' + _x + ')', 'except ' + _e + ':  plan B', '(the error flies on — the program stops)']\nif _blad:\n    _t = _blad.split(':')[0]\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + f'<code>except {_e}</code> does not catch {_t} — ' + ('int(None) is a wrong TYPE (TypeError), not a wrong value.' if _x == 'None' else 'the type in except must match the error.')\n    _ak = [0, 2]\nelse:\n    _ak = [0] if _x == '\"42\"' else [0, 1]\n    if _x == '\"42\"':\n        _o = 'No error → except skipped.'\n    elif _x == '\"4.2\"':\n        _o = '<code>int(\"4.2\")</code> is a ValueError too — int does not read a dot. First <code>float()</code>, then <code>int()</code> if needed.'\n    elif _e == 'Exception':\n        _o = '<code>Exception</code> catches almost every error — handy, but it also hides mistakes you did not expect.'\n    else:\n        _o = f'The ValueError matches <code>except {_e}</code> → plan B.'\n_rys = {'galezie': _gal, 'aktywne': _ak, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "wrong type in except",
     "uwaga": "<code>except ZeroDivisionError</code> does not protect against ValueError — <code>int(\"sto\")</code> stops the program anyway."
    },
    {
     "etykieta": "\"4.2\" is an error too",
     "uwaga": "<code>int(\"4.2\")</code> → ValueError: invalid literal for int() with base 10: '4.2'. First <code>float</code>."
    },
    {
     "etykieta": "None is a TypeError",
     "uwaga": "<code>int(None)</code> → TypeError, not ValueError — <code>except ValueError</code> will not catch it."
    }
   ]
  },
  "sens": "Use it whenever you know what can go wrong, e.g. <code>ValueError</code> when turning text into a number. For different errors you can add several <code>except</code> blocks."
 },
 "metoda-obsluga-bledow-3": {
  "regula": "except … as e stores the caught error in the variable e — you can print its message and its kind.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "code"
    },
    {
     "etykieta": "after the block"
    }
   ],
   "dane": "_k, _po = '''{K}''', '''{PO}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'the variable <code>e</code> exists only inside the except block — after it Python deletes it. Need it later? <code>err = str(e)</code> inside.'\nelif _k.startswith('{'):\n    _o = 'The KeyError message is just the missing key: <code>\\'b\\'</code> — without the word \"missing\". For a log, better <code>type(e).__name__</code> + e.'\nelse:\n    _o = '<code>e</code> is the error object: <code>type(e).__name__</code> — the kind, <code>e</code> (print) — the message text.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "e after the except block",
     "uwaga": "<code>print(e)</code> below the block → NameError: name 'e' is not defined. Python deletes <code>e</code> when it leaves except."
    },
    {
     "etykieta": "KeyError: just the key",
     "uwaga": "The KeyError text is only <code>'b'</code> — the message alone can be unclear; add the kind of error."
    }
   ]
  },
  "dalej": [
   [
    null,
    "except SpecificError"
   ],
   [
    null,
    "raise Error(\"…\")"
   ]
  ],
  "sens": "Use it when the program should go on but you want to know what happened, e.g. log which file did not load and why."
 },
 "metoda-obsluga-bledow-4": {
  "_nazwy": {
   "wczytaj": "read_number",
   "tekst": "text",
   "liczba": "number",
   "błąd": "conversion",
   "konwersji": "error",
   "sukces": "success",
   "zawsze": "always",
   "wynik": "result",
   "sto": "hundred"
  },
  "regula": "else runs only when there was NO error in try; finally — always, error or not (for cleaning up).",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "text"
    }
   ],
   "dane": "_x = '''{X}'''\n_gal = ['try:  liczba = int(tekst)', 'except ValueError:  print + return None', 'else:  sukces + return liczba', 'finally:  zawsze']\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>int(None)</code> is a TypeError — except ValueError does not catch it. Still, finally RAN before the error stopped the program.'\n    _ak = [0, 3]\nelif _x == '\"42\"':\n    _o = 'No error → else (sukces). finally printed BEFORE \"wynik:\", because it runs even after <code>return</code>.'\n    _ak = [0, 2, 3]\nelse:\n    _o = 'A ValueError → except (else skipped), and finally runs at the end anyway.' + (' <code>int(\"4.2\")</code> — int does not read a dot.' if '.' in _x else '')\n    _ak = [0, 1, 3]\n_rys = {'galezie': _gal, 'aktywne': _ak, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "uncaught error",
     "uwaga": "<code>None</code> gives a TypeError that except does not catch — finally still runs, and only then the error stops the program."
    },
    {
     "etykieta": "\"4.2\" → except",
     "uwaga": "int does not read a dot: except + finally, result None."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "with open (closes by itself)"
   ],
   [
    null,
    "except SpecificError"
   ]
  ],
  "sens": "In <code>finally</code> you put cleaning up: closing a database connection, deleting a temporary file. In <code>else</code> goes what makes sense only after a successful attempt."
 },
 "metoda-obsluga-bledow-5": {
  "_nazwy": {
   "wiek": "age",
   "Wiek": "Age",
   "nie": "cannot",
   "może": "be",
   "być": "below",
   "ujemny": "zero",
   "Złapano": "Caught"
  },
  "regula": "raise raises an error itself when the data break a rule — the program stops with a clear message instead of computing nonsense further.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "age"
    },
    {
     "opcje": [
      null,
      [
       "\"text\""
      ]
     ]
    },
    null
   ],
   "dane": "_r, _e, _w = '''{R}''', '''{E}''', {W}\nif _blad:\n    if 'BaseException' in _blad:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'raise raises an error OBJECT, not a text: <code>raise ValueError(\"…\")</code>.'\n    else:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + f'the raised ValueError does not match <code>except {_e}</code> — it flies on and stops the program.'\n    _rys = {'galezie': ['if wiek &lt; 0: raise …', 'except ' + _e + ': caught', '(the error stops the program)'], 'aktywne': [0, 2], 'opis': _o}\nelif _w < 0:\n    _rys = {'galezie': ['if wiek &lt; 0: raise …', 'except ' + _e + ': caught', 'print(\"OK…\")'], 'aktywne': [0, 1], 'opis': 'A negative age → raise interrupts try, the message from the parentheses goes into <code>e</code>.'}\nelse:\n    _rys = {'galezie': ['if wiek &lt; 0: raise …', 'except ' + _e + ': caught', 'print(\"OK…\")'], 'aktywne': [2], 'opis': 'Correct data → raise does not run, except skipped.'}",
   "pulapki": [
    {
     "etykieta": "raising a text",
     "uwaga": "<code>raise \"…\"</code> → TypeError: exceptions must derive from BaseException."
    },
    {
     "etykieta": "except of another type",
     "uwaga": "You raise ValueError but catch TypeError — the error flies through and stops the program."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "fillna (when sklearn reports NaN)"
   ]
  ],
  "sens": "Use it at the start of a function to check the data it received. The error then appears at once in the right place, not a few steps later as a strange result."
 },
 "moduly-i-importy": {
  "title": "Modules and imports",
  "intro": "<p>A module is a file with ready-made code (functions, classes) that we load with the <code>import</code> statement. A package/library is a collection of modules (NumPy, Pandas, scikit-learn). An <strong>alias</strong> (<code>import numpy as np</code>) gives a module a shorter working name — it is only a convenience of writing, local to the given file.</p>"
 },
 "metoda-moduly-i-importy-1": {
  "nazwa": "import module",
  "regula": "import loads the whole module (a ready \"toolbox\"); you reach a tool through the module name and a dot.",
  "opis": "<p><code>importlib.util.find_spec(\"tensorflow\") is not None</code> — checks whether a library is installed, without importing it (e.g. code that works with Keras or without it).</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "usage"
    }
   ],
   "dane": "_i, _w = '''{IMP}''', '''{W}'''\nif _blad:\n    if 'ModuleNotFound' in _blad:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'module names are case-sensitive: <code>math</code>, not <code>Math</code>.'\n    elif 'not callable' in _blad:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'the line <code>sqrt = 5</code> overwrote the imported function with a number — now <code>sqrt(16)</code> is \"5(16)\". Do not name variables like functions.'\n    else:\n        _n = _blad.split(\"'\")[1] if \"'\" in _blad else '?'\n        if _n in ('sqrt', 'pi'):\n            _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + f'after <code>import math</code> functions have a prefix: <code>math.{_n}</code>. Without a prefix — only after <code>from math import {_n}</code>.'\n        elif _n == 'm':\n            _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'alias <code>m</code> is created only by <code>import math as m</code>.'\n        elif ' as ' in _i:\n            _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'after giving an alias the module is available ONLY under the alias (<code>m</code>), not under its full name.'\n        else:\n            _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>from math import sqrt, pi</code> takes out only these two names — the module <code>math</code> itself is not loaded under its name.'\nelse:\n    _o = {'import': 'The whole module under its name — you reach a tool with a prefix: <code>math.sqrt</code>.', 'as': 'An alias is just a shorter name — it works the same, you write less. In DA the aliases are conventional: <code>np</code>, <code>pd</code>, <code>plt</code>, <code>sns</code>.', 'from': 'A taken-out tool works without a prefix — but only the one you listed in the import.'}['import']\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "no prefix",
     "uwaga": "After <code>import math</code> a bare <code>sqrt(16)</code> → NameError: name 'sqrt' is not defined. You need <code>math.</code> or <code>from math import sqrt</code>."
    },
    {
     "etykieta": "capital letter",
     "uwaga": "<code>import Math</code> → ModuleNotFoundError: No module named 'Math'."
    }
   ]
  }
 },
 "metoda-moduly-i-importy-2": {
  "nazwa": "import module as alias",
  "regula": "import … as gives the module a shorter nickname (an alias) — e.g. you call numpy as np.",
  "sens": "np, pd, plt, sns are conventional shortcuts used all over the world — stick to them, and you will read other people's code without translating.",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "usage"
    }
   ],
   "dane": "_i, _w = '''{IMP}''', '''{W}'''\nif _blad:\n    if 'ModuleNotFound' in _blad:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'module names are case-sensitive: <code>math</code>, not <code>Math</code>.'\n    elif 'not callable' in _blad:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'the line <code>sqrt = 5</code> overwrote the imported function with a number — now <code>sqrt(16)</code> is \"5(16)\". Do not name variables like functions.'\n    else:\n        _n = _blad.split(\"'\")[1] if \"'\" in _blad else '?'\n        if _n in ('sqrt', 'pi'):\n            _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + f'after <code>import math</code> functions have a prefix: <code>math.{_n}</code>. Without a prefix — only after <code>from math import {_n}</code>.'\n        elif _n == 'm':\n            _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'alias <code>m</code> is created only by <code>import math as m</code>.'\n        elif ' as ' in _i:\n            _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'after giving an alias the module is available ONLY under the alias (<code>m</code>), not under its full name.'\n        else:\n            _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>from math import sqrt, pi</code> takes out only these two names — the module <code>math</code> itself is not loaded under its name.'\nelse:\n    _o = {'import': 'The whole module under its name — you reach a tool with a prefix: <code>math.sqrt</code>.', 'as': 'An alias is just a shorter name — it works the same, you write less. In DA the aliases are conventional: <code>np</code>, <code>pd</code>, <code>plt</code>, <code>sns</code>.', 'from': 'A taken-out tool works without a prefix — but only the one you listed in the import.'}['as']\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "full name after an alias",
     "uwaga": "After <code>import math as m</code> the name <code>math</code> does not exist → NameError. Likewise, after <code>import numpy as np</code>, <code>numpy.array</code> will not work."
    },
    {
     "etykieta": "alias without as",
     "uwaga": "A bare <code>import math</code> does not create <code>m</code> → NameError: name 'm' is not defined. An alias is created only with <code>as</code>."
    }
   ]
  }
 },
 "metoda-moduly-i-importy-3": {
  "nazwa": "from module import name",
  "regula": "from module import name takes only the chosen tool out of the box — you use it without a prefix.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "usage"
    },
    {
     "etykieta": "line above"
    }
   ],
   "dane": "_i, _w = '', '''{W}'''\nif _blad:\n    if 'ModuleNotFound' in _blad:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'module names are case-sensitive: <code>math</code>, not <code>Math</code>.'\n    elif 'not callable' in _blad:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'the line <code>sqrt = 5</code> overwrote the imported function with a number — now <code>sqrt(16)</code> is \"5(16)\". Do not name variables like functions.'\n    else:\n        _n = _blad.split(\"'\")[1] if \"'\" in _blad else '?'\n        if _n in ('sqrt', 'pi'):\n            _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + f'after <code>import math</code> functions have a prefix: <code>math.{_n}</code>. Without a prefix — only after <code>from math import {_n}</code>.'\n        elif _n == 'm':\n            _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'alias <code>m</code> is created only by <code>import math as m</code>.'\n        elif ' as ' in _i:\n            _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'after giving an alias the module is available ONLY under the alias (<code>m</code>), not under its full name.'\n        else:\n            _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>from math import sqrt, pi</code> takes out only these two names — the module <code>math</code> itself is not loaded under its name.'\nelse:\n    _o = {'import': 'The whole module under its name — you reach a tool with a prefix: <code>math.sqrt</code>.', 'as': 'An alias is just a shorter name — it works the same, you write less. In DA the aliases are conventional: <code>np</code>, <code>pd</code>, <code>plt</code>, <code>sns</code>.', 'from': 'A taken-out tool works without a prefix — but only the one you listed in the import.'}['from']\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "overwritten name",
     "uwaga": "After <code>sqrt = 5</code> the call <code>sqrt(16)</code> → TypeError: 'int' object is not callable. Your own variable covered the function."
    },
    {
     "etykieta": "prefix without the module",
     "uwaga": "<code>from math import sqrt</code> does not load the name <code>math</code> → <code>math.sqrt</code> gives NameError."
    }
   ]
  },
  "sens": "Use it when you need one or two things from a large library. Imports from sklearn are written this way: <code>from sklearn.model_selection import train_test_split</code>."
 },
 "metoda-py-version": {
  "_nazwy": {
   "wersja": "version"
  },
  "nazwa": "library.__version__ (version)",
  "regula": "Every big library has the __version__ attribute — a text with the version number, e.g. pandas.__version__.",
  "sens": "You check it when code behaves differently for you than for someone else, because a new version can change a result or a parameter name. The version is written down next to the results (in a report, in <code>requirements.txt</code>), so that they can be repeated. Other ways: <code>import sys; sys.version</code> (Python), <code>importlib.metadata.version(\"pandas\")</code> (without importing the library), in the terminal <code>pip show pandas</code>.",
  "opis": "<p><code>module.__version__</code> — a text \"major.minor.patch\"; to compare: turn it into numbers (<code>tuple(int(c) for c in v.split(\".\")[:2])</code>).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "library"
    },
    {
     "etykieta": "version"
    }
   ],
   "dane": "_T = {'invalid literal for int': 'the version number has letters (a test version) — int() will not convert them.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _t = wersja >= '1.20'\n    _k = tuple(int(c) for c in wersja.split('.')[:2]) >= (1, 20)\n    _o = f'{wersja}: as text ≥ 1.20 → {_t}, as numbers → {_k}.'\n    if _t != _k: _o = f'<span class=\"zle\">Text says {_t}, numbers {_k}</span> — \"{wersja}\" compared character by character comes out wrong. Compare tuples of numbers.'\n    elif '{V}' == 'lib.__version__': _o = f'Real version of {lib.__name__}: {wersja}. ' + _o\n    _rys = {'bez_rysunku': True, 'opis': _o, 'porownaj': {'as text': str(_t), 'as numbers': str(_k)}}",
   "pulapki": [
    {
     "etykieta": "comparing as text",
     "uwaga": "\"1.9.3\" >= \"1.20\" gives True, because text is compared character by character (9 > 2). Compare versions as numbers: the tuple (1, 9) < (1, 20)."
    },
    {
     "etykieta": "test version",
     "uwaga": "Test versions have letters (2.0rc1, 1.5.0.dev0) — <code>int(\"0rc1\")</code> → ValueError. For comparing versions there is the ready-made <code>packaging.version.Version</code>."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "reproducibility"
   ]
  ]
 },
 "modul-math-i-funkcje-wbudowane": {
  "title": "The math module",
  "intro": "<p>Mathematical functions that need <code>import math</code>. The simple ones (<code>abs</code>, <code>round</code>, <code>min</code>, <code>max</code>) are built in — in the group <strong>Built-in functions → Numbers</strong>.</p>"
 },
 "metoda-modul-math-i-funkcje-wbudowane-4": {
  "regula": "math.sqrt(x) computes the square root — the number that multiplied by itself gives x.",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "method"
    }
   ],
   "dane": "_f, _x = '''{F}''', '''{X}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('the square root of a negative number does not exist among ordinary numbers (math domain error).' if 'domain' in _blad else '<code>math</code> computes ONE number — for a whole list/array: <code>np.sqrt</code>.')\n    _rys = {'bez_rysunku': True, 'linie': [], 'opis': _o}\nelse:\n    _v = eval(_f, {'math': math, 'x': x})\n    if isinstance(_v, complex):\n        _rys = {'bez_rysunku': True, 'linie': [], 'opis': f'<code>x ** 0.5</code> for a negative x gives NO error — you get a complex number <code>{_v}</code> (j = \"imaginary\"). <code>math.sqrt</code> raises ValueError in this situation.'}\n    else:\n        _rys = {'linie': [{'xy': [[t, t ** 0.5] for t in range(0, 26)], 'etykieta': '√x'}], 'znacznik': [x, _v], 'opis': f'√{x} = {_v} — because {_v} × {_v} = {round(_v * _v, 6)}. The result is always a float.'}",
   "pulapki": [
    {
     "etykieta": "negative number",
     "uwaga": "<code>math.sqrt(-4)</code> → ValueError: math domain error."
    },
    {
     "etykieta": "negative with ** 0.5",
     "uwaga": "<code>(-4) ** 0.5</code> raises no error, it gives a complex number (…+2j) — the error shows up only later."
    },
    {
     "etykieta": "a list instead of a number",
     "uwaga": "<code>math.sqrt([4, 9])</code> → TypeError: must be real number, not list. For arrays: <code>np.sqrt</code>."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "np.sqrt (arrays)"
   ],
   null,
   [
    null,
    "standard deviation"
   ]
  ],
  "sens": "It is useful for the distance between points, the standard deviation and going from MSE to RMSE. For one number <code>math.sqrt</code> is enough; for a whole column use <code>np.sqrt</code>."
 },
 "metoda-modul-math-i-funkcje-wbudowane-5": {
  "regula": "math.ceil always rounds UP to a whole number, and math.floor — always DOWN.",
  "sterowanie": {
   "dane": "_x = {X}\n_c, _f, _i, _r = math.ceil(_x), math.floor(_x), int(_x), round(_x)\n_pk = [{'x': _x, 'et': f'x = {_x}', 'kolor': '#2d3345'}, {'x': _c, 'et': f'ceil {_c}', 'kolor': '#4f7a5c'}, {'x': _f, 'et': f'floor {_f}', 'kolor': '#a8442f'}]\nif _i not in (_c, _f) or (_i != _f):\n    _pk.append({'x': _i, 'et': f'int {_i}', 'kolor': '#3a6ea5'})\nif _x < 0 and _x != int(_x):\n    _o = f'For negatives \"down\" means FURTHER from zero: floor({_x}) = {_f}, while int({_x}) = {_i} (int only cuts off).'\nelif _x % 1 == 0.5:\n    _o = f'round({_x}) = {_r} — at an exact \".5\" Python rounds to the EVEN number (2.5 → 2, 3.5 → 4).'\nelif _x == int(_x):\n    _o = 'A whole number: ceil = floor = int.'\nelse:\n    _o = f'ceil always up ({_c}), floor always down ({_f}); both return int.'\n_rys = {'min': -4, 'max': 4, 'punkty': _pk, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "negative numbers",
     "uwaga": "<code>math.floor(-2.4)</code> = −3, but <code>int(-2.4)</code> = −2 — for negatives these are different results."
    },
    {
     "etykieta": "round(2.5) = 2",
     "uwaga": "<code>round</code> at \".5\" picks the even number: 2.5 → 2. When it must always go up — <code>math.ceil</code> or <code>math.floor(x + 0.5)</code>."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "// (down)"
   ]
  ],
  "sens": "Take <code>ceil</code> when there must be enough: how many boxes for 25 items, 10 per box (3). Take <code>floor</code> when only full ones count: how many full boxes (2)."
 },
 "metoda-modul-math-i-funkcje-wbudowane-6": {
  "regula": "math.log answers the question \"to what power do you raise the base to get x?\" — log10(1000) = 3, because 10³ = 1000.",
  "sens": "In analysis a logarithm \"squeezes\" big numbers: 1000 and 1 000 000 are only 3 and 6 after <code>log10</code>. A bare <code>math.log(x)</code> computes the natural logarithm (base e ≈ 2.718).",
  "opis": "<p><code>base</code> — the base of the logarithm (the second argument; e ≈ 2.718 by default); for 10 and 2 the more exact <code>math.log10</code> and <code>math.log2</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "function"
    }
   ],
   "dane": "_f, _x = '''{F}''', {X}\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'a logarithm exists only for x &gt; 0. Data with zeros: <code>np.log1p(x)</code> = log(1 + x).'\n    _rys = {'bez_rysunku': True, 'linie': [], 'opis': _o}\nelse:\n    _v = eval(_f, {'math': math, 'x': _x})\n    _b = 10 if '10' in _f else 2 if '2' in _f else math.e\n    if _f == 'math.log(x, 10)' and _v != math.log10(_x):\n        _o = f'<code>math.log(x, 10)</code> = {_v} — computed as ln(x)/ln(10), hence the rounding error. <code>math.log10</code> gives the exact {math.log10(_x)}.'\n    else:\n        _o = f'{_f} = {round(_v, 4)} — that is how many times you multiply the base {\"e ≈ 2.718\" if _b == math.e else _b} to get {_x}.' + (' log(1) = 0 for every base.' if _x == 1 else '')\n    _xs = [t / 2 for t in range(1, 2 * max(100, _x) + 1, max(1, max(100, _x) // 50))]\n    _rys = {'linie': [{'xy': [[t, math.log(t, _b)] for t in _xs], 'etykieta': _f.replace('(x)', '').replace('(x, 10)', '')}], 'znacznik': [_x, _v], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "log(0)",
     "uwaga": "<code>math.log(0)</code> → ValueError: math domain error. With data that has zeros: <code>np.log1p</code>."
    },
    {
     "etykieta": "log(x, 10) is inexact",
     "uwaga": "<code>math.log(1000, 10)</code> = 2.9999999999999996, while <code>math.log10(1000)</code> = 3.0. For 10 and 2 use log10 / log2."
    }
   ]
  },
  "inne_kody": [
   {
    "opis": "another example — adds: e"
   }
  ],
  "dalej": [
   [
    null,
    "math.exp (inverse)"
   ],
   [
    null,
    "np.log (arrays)"
   ],
   null,
   [
    null,
    "skewness"
   ]
  ]
 },
 "metoda-modul-math-i-funkcje-wbudowane-7": {
  "regula": "math.exp(x) computes e to the power x (e ≈ 2.718) — the inverse of the natural logarithm.",
  "sens": "It appears wherever something grows by a percentage (interest, growth), and in ML models: sigmoid and softmax start with exp.",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "notation"
    }
   ],
   "dane": "_w, _x = '''{W}''', '''{X}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('e to the power of 1000 is a number with over 400 digits — it does not fit in a float.' if 'Overflow' in _blad else '<code>math.exp</code> computes one number — for arrays <code>np.exp</code>.')\n    _rys = {'bez_rysunku': True, 'linie': [], 'opis': _o}\nelse:\n    _x = float(_x)\n    _v = math.exp(_x)\n    _rys = {'linie': [{'xy': [[t / 4, math.exp(t / 4)] for t in range(-12, 13)], 'etykieta': 'eˣ'}], 'znacznik': [_x, _v],\n            'opis': f'e^{_x:g} = {_v:.4f}' + (' — for negative x the result is between 0 and 1 (never negative).' if _x < 0 else ' — it grows faster and faster.' if _x > 0 else ' — e⁰ = 1.')}",
   "pulapki": [
    {
     "etykieta": "x = 1000",
     "uwaga": "<code>math.exp(1000)</code> → OverflowError: math range error — the result is too large for a float."
    },
    {
     "etykieta": "a list instead of a number",
     "uwaga": "<code>math.exp([1, 2])</code> → TypeError: must be real number, not list. For arrays: <code>np.exp</code>."
    }
   ]
  },
  "dalej": [
   [
    null,
    "math.log (inverse)"
   ],
   null,
   [
    null,
    "sigmoid (exp in ML)"
   ]
  ]
 },
 "metoda-modul-math-i-funkcje-wbudowane-8": {
  "regula": "math.isclose checks whether two decimal numbers are \"practically equal\" — with a tolerance for tiny rounding errors.",
  "opis": "<p><code>rel_tol</code> — the relative tolerance (1e-09 by default, i.e. a fraction of the larger number); <code>abs_tol</code> — the absolute tolerance (needed when comparing with 0).</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "compare with"
    },
    null,
    null
   ],
   "dane": "_a, _b, _t, _at = '''{A}''', {B}, '''{T}''', '''{AT}'''\n_r = math.isclose(a, _b, rel_tol=float(_t), abs_tol=1e-9 if _at else 0.0)\nif _b == 0 and not _at:\n    _o = 'When comparing with ZERO a relative tolerance does not help (a percentage of zero is zero) — <code>isclose(1e-12, 0.0)</code> → False. You need <code>abs_tol</code>.'\nelif _r and a != _b and abs(a - _b) > 1e-6:\n    _o = f'A tolerance of {_t} is {float(_t) * 100:g}% — at such a threshold {a} \"equals\" {_b}. Too large a tolerance hides real differences.'\nelif _r and a != _b:\n    _o = f'== says False ({a!r} ≠ {_b}), because fractions are stored in memory approximately; isclose treats them as equal.'\nelse:\n    _o = f'Difference {abs(a - _b):.3g} — ' + ('fits within the tolerance.' if _r else 'too large for the tolerance, so False.')\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "comparing with zero",
     "uwaga": "<code>math.isclose(1e-12, 0.0)</code> → False despite a tiny difference. With zero add <code>abs_tol=1e-9</code>."
    },
    {
     "etykieta": "too large a tolerance",
     "uwaga": "<code>rel_tol=0.1</code> (10%) treats 0.31 as \"equal\" to 0.3 — choose the tolerance to fit the meaning of the data."
    }
   ]
  },
  "dalej": [
   [
    null,
    "== (comparison)"
   ]
  ]
 },
 "metoda-27-rozklady-zmiennych-dyskretnych-3": {
  "regula": "comb(n, k) tells in how many different ways you can choose k things out of n, when the order of choosing does not matter.",
  "sens": "In the example: 6 ways to choose 2 things out of 4. In a 6-of-49 lottery <code>comb(49, 6)</code> = 13 983 816 — that is how many different tickets there are, so the chance of hitting all six is 1 in almost 14 million.",
  "opis": "<p><code>n</code> — how many you choose from, <code>k</code> — how many you choose; both must be whole numbers (when the order counts: <code>math.perm(n, k)</code>).</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    null,
    {
     "etykieta": "n from a division",
     "opcje": [
      [
       "no"
      ],
      null
     ]
    }
   ],
   "dane": "_n, _k, _dz = {N}, {K}, '''{DZ}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>n</code> after the division <code>/</code> is a float (8.0) — comb accepts only int. Use <code>//</code> or <code>int()</code>.'\n    _rys = {'bez_rysunku': True, 'slupki': [], 'opis': _o}\nelse:\n    _sl = [[str(j), comb(_n, j), '#a8442f' if j == _k else None] for j in range(0, _n + 1)]\n    if _k > _n:\n        _o = f'k = {_k} &gt; n = {_n}: you cannot choose more than there are — comb returns 0 (no error).'\n    else:\n        _o = f'There are {comb(_n, _k)} ways to choose {_k} of {_n}. The most options at k ≈ n/2, 1 each at k = 0 and k = n.'\n    _rys = {'slupki': _sl, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "k > n",
     "uwaga": "<code>comb(3, 5)</code> → 0, no error — you cannot choose 5 out of 3."
    },
    {
     "etykieta": "n as a float",
     "uwaga": "<code>n = 8 / 1</code> is 8.0 → TypeError: 'float' object cannot be interpreted as an integer."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "probability"
   ]
  ]
 },
 "metoda-27-rozklady-zmiennych-dyskretnych-4": {
  "regula": "factorial(n) is the factorial n! — the product 1 · 2 · … · n; it tells in how many ways you can line up n things in a queue.",
  "sterowanie": {
   "dane": "_n = '''{N}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('the factorial of negative numbers does not exist.' if '-' in _n else 'the factorial is only for whole numbers — 2.5! cannot be computed with this function.')\nelif _n == '0':\n    _o = '0! = 1 — by convention (one way to arrange zero things: do nothing). Thanks to this the formulas for combinations work without exceptions.'\nelse:\n    _v = int(_n)\n    _o = (' · '.join(str(i) for i in range(1, _v + 1)) + f' = {factorial(_v)}') if _v <= 8 else f'{_v}! already has {len(str(factorial(_v)))} digits — the factorial grows like an avalanche.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "0! = 1",
     "uwaga": "The factorial of zero is 1, not 0 — agreed this way so that formulas (e.g. comb) work for k = 0 too."
    },
    {
     "etykieta": "negative number",
     "uwaga": "<code>factorial(-1)</code> → ValueError: factorial() not defined for negative values."
    },
    {
     "etykieta": "a fraction",
     "uwaga": "<code>factorial(2.5)</code> → TypeError — whole numbers only."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "factorial recursively"
   ]
  ],
  "sens": "In data analysis you meet it in probability: when counting arrangements, in the binomial and Poisson formulas. For combinations alone <code>math.comb</code> is simpler."
 },
 "wczytywanie-csv-bez-pandas": {
  "title": "Files: open and csv",
  "intro": "<p>Reading and writing files without libraries: <code>with open(...)</code> opens any text file, and the built-in <code>csv</code> module reads CSV more conveniently. With files from Excel <code>encoding=\"utf-8-sig\"</code> comes in handy (it removes the invisible BOM character at the start).</p>"
 },
 "metoda-py-with-open": {
  "_nazwy": {
   "notatka": "note"
  },
  "nazwa": "with open(file, mode)",
  "regula": "with open(file, mode) opens a file for reading or writing and closes it by itself when the indented block ends.",
  "sens": "Without with you must remember <code>f.close()</code>, and when an error happens inside, with still closes the file — that is why it is the standard way of working with files.",
  "opis": "<ul><li><code>mode</code> — <code>\"r\"</code> reading (default), <code>\"w\"</code> writing from scratch, <code>\"a\"</code> appending</li><li><code>encoding=\"utf-8\"</code> — non-English letters (e.g. Polish ones)</li><li><code>newline=\"\"</code> — with CSV files and the csv module (without it, on Windows empty lines appear between rows)</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "mode",
     "opcje": [
      [
       "\"a\" (append)"
      ],
      [
       "\"w\" (from scratch)"
      ],
      [
       "\"r\" (read)"
      ]
     ]
    },
    {
     "etykieta": "text"
    }
   ],
   "dane": "_t, _x = '''{T}''', r'''{TXT}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'a file opened in mode <code>\"r\"</code> (reading) does not accept writing. Appending: <code>\"a\"</code>, writing from scratch: <code>\"w\"</code>.'\nelif _t == 'w':\n    _o = 'Mode <code>\"w\"</code> ERASES the file on opening — nothing is left of \"a, b\", there is only the new text.'\nelif not _x.startswith('\\\\'):\n    _o = '<code>write</code> does not add a line end by itself — \"c\" got glued to \"b\" in the same line. You need <code>\"\\\\n\"</code>.'\nelse:\n    _o = 'Mode <code>\"a\"</code> appends at the end; after leaving the <code>with</code> block the file is closed and saved by itself.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "\"w\" erases the file",
     "uwaga": "Opening in mode <code>\"w\"</code> clears the file at once — the previous contents are lost. For appending there is <code>\"a\"</code>."
    },
    {
     "etykieta": "write without \\n",
     "uwaga": "<code>f.write(\"c\")</code> glues the text right after the last character — you get \"bc\". You must add the line end yourself."
    },
    {
     "etykieta": "writing in mode \"r\"",
     "uwaga": "<code>open(…, \"r\")</code> + <code>write</code> → UnsupportedOperation: not writable."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "finally (closing)"
   ]
  ]
 },
 "metoda-wczytywanie-csv-bez-pandas-1": {
  "_nazwy": {
   "wiersze": "rows",
   "produkt": "product",
   "cena": "price"
  },
  "nazwa": "csv.reader(file)",
  "regula": "csv.reader reads a CSV file row by row — you get each row as a list of strings.",
  "sens": "In practice a CSV is usually read with <code>pd.read_csv</code>, which recognises numbers by itself; csv.reader is handy when pandas is not at hand.",
  "opis": "<p><code>delimiter</code> — the character separating the columns (<code>\",\"</code> by default; from Excel in many European languages often <code>\";\"</code>).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "file",
     "opcje": [
      [
       "commas"
      ],
      [
       "semicolons"
      ]
     ]
    },
    null,
    {
     "etykieta": "sum of prices"
    }
   ],
   "dane": "_tr, _d, _w = '''{TRESC}''', '''{DEL}''', '''{W}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'the file has semicolons, but reader splits at commas — each row is ONE column (<code>[\\'Laptop;3200\\']</code>), so <code>[1]</code> does not exist. What helps: <code>delimiter=\";\"</code>.'\n    _rys = {'tabele': [_tab(pd.DataFrame(wiersze), tytul='wiersze (lists of strings)')] if 'wiersze' in dir() else [], 'opis': _o}\nelse:\n    if not _w.startswith('int'):\n        _o = 'From a CSV everything comes as TEXT: \\'3200\\' + \\'120\\' = \\'3200120\\' (gluing). Convert numbers with <code>int()</code> / <code>float()</code>.'\n    else:\n        _o = 'Each row is a list of strings; the columns are split by ' + ('a comma.' if not _d else 'a semicolon (<code>delimiter=\";\"</code>).') + ' The first row is the header.'\n    _rys = {'tabele': [_tab(pd.DataFrame(wiersze), tytul='wiersze (lists of strings)')], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "text + text",
     "uwaga": "<code>'3200' + '120'</code> = <code>'3200120'</code> — csv.reader does not convert numbers. Without <code>int()</code> adding glues the strings."
    },
    {
     "etykieta": "semicolons from Excel",
     "uwaga": "Excel in many European languages saves CSV with semicolons. Without <code>delimiter=\";\"</code> the whole row is one string → IndexError at <code>[1]</code>."
    }
   ]
  }
 },
 "metoda-wczytywanie-csv-bez-pandas-2": {
  "_nazwy": {
   "wiersze": "rows",
   "produkt": "product",
   "cena": "price"
  },
  "nazwa": "csv.DictReader(file)",
  "regula": "csv.DictReader reads a CSV as dictionaries — you reach a value by the column name, e.g. row[\"price\"].",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "reading encoding"
    },
    {
     "etykieta": "usage"
    }
   ],
   "dane": "_od, _w = '''{ODCZ}''', '''{W}'''\n_t = [_tab(pd.DataFrame(wiersze), tytul='wiersze (dictionaries)', indeks=False)] if 'wiersze' in dir() else []\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'a file from Excel starts with an invisible BOM character. Read as <code>\"utf-8\"</code> it breaks the first key: <code>\\'\\\\ufeffproduct\\'</code> instead of <code>\\'produkt\\'</code>. The cure: <code>encoding=\"utf-8-sig\"</code>.'\nelif 'int' not in _w and 'cena' in _w:\n    _o = 'Values from DictReader are TEXT: <code>\"3200\" * 2</code> = <code>\"32003200\"</code>. First <code>int()</code>.'\nelse:\n    _o = 'The keys come from the header — you reach a value by the column name, e.g. <code>wiersze[0][\"cena\"]</code>.'\n_rys = {'tabele': _t, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "BOM from Excel",
     "uwaga": "A file saved as in Excel (<code>utf-8-sig</code>) and read as <code>utf-8</code>: the first key is <code>'\\ufeffproduct'</code> → <code>wiersze[0][\"produkt\"]</code> gives KeyError."
    },
    {
     "etykieta": "price is text",
     "uwaga": "<code>\"3200\" * 2</code> → <code>\"32003200\"</code>. DictReader converts nothing to numbers."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "pd.DataFrame(list_of_dicts)"
   ]
  ],
  "sens": "Use it for small files when you do not want to load pandas, e.g. in a simple script. The code does not break when the column order changes, because you use names, not numbers."
 },
 "lex-py-k-moduly-std": {
  "title": "Useful standard modules",
  "intro": "<p>Modules that come with Python and show up in data work right after collections: measuring time, counting and grouping (<code>collections</code>), data from an API (<code>json</code>) and dates (<code>datetime</code>).</p>"
 },
 "metoda-generatory-i-pomiar-wydajnosci-2": {
  "_nazwy": {
   "wynik": "result",
   "czas": "elapsed"
  },
  "regula": "time.perf_counter() is a stopwatch: you note the time before and after a piece of code, and the difference tells how many seconds it took.",
  "sens": "A single measurement jumps around, because the computer does other things in the background — when comparing two ways, measure each a few times.",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "measured code",
     "opcje": [
      null,
      [
       "list + sum"
      ],
      [
       "for loop"
      ]
     ]
    },
    {
     "etykieta": "start after the code",
     "opcje": [
      null,
      [
       "start = … (second time)"
      ]
     ]
    }
   ],
   "dane": "_k, _p = '''{KOD}''', '''{RE}'''\n_ms = czas * 1000\nif _p:\n    _o = f'The stopwatch started AFTER the code — it measured just nothing ({_ms:.3f} ms). <code>start</code> must stand right BEFORE the measured fragment.'\nelif n <= 1000:\n    _o = f'With {n} elements the code takes a fraction of a millisecond ({_ms:.3f} ms) — the result is mostly noise. Measure on bigger data or repeat the measurement a few times.'\nelse:\n    _o = f'Measured {_ms:.2f} ms. A single measurement varies (other programs, memory) — when comparing versions of code, measure several times and take the shortest.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "start after the code",
     "uwaga": "<code>start</code> set (once more) AFTER the measured code — the stopwatch measures an empty moment, you get ~0 ms."
    },
    {
     "etykieta": "too little data",
     "uwaga": "With n = 1000 the time is a fraction of a millisecond — the differences between versions get lost in the noise."
    }
   ]
  },
  "dalej": [
   [
    null,
    "generator vs list"
   ],
   [
    null,
    "vectorization instead of loops"
   ],
   [
    null,
    "for loop"
   ]
  ]
 },
 "metoda-py-counter": {
  "_nazwy": {
   "zakupy": "shopping",
   "licznik": "counts",
   "jabłko": "apple",
   "Jabłko": "Apple",
   "gruszka": "pear",
   "śliwka": "plum",
   "banan": "banana"
  },
  "regula": "Counter counts how many times each value occurs in a collection — you get a dictionary \"value → number of occurrences\".",
  "sens": "<code>most_common(n)</code> gives a ranking at once: in the example apple 3 times, pear twice, plum once. On tables the same is done by <code>value_counts()</code> in pandas.",
  "opis": "<p><code>most_common(n)</code> — the n most frequent pairs (value, count), from the largest; without n — all of them.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "what to count",
     "opcje": [
      null,
      [
       "string"
      ],
      [
       "string.split()"
      ]
     ]
    },
    null,
    {
     "etykieta": "look up"
    }
   ],
   "dane": "_z, _s = '''{Z}''', '''{SZUK}'''\n_mc = licznik.most_common()\nif _z.startswith('\"') and not _z.endswith('split()'):\n    _o = 'A string is a collection too — Counter counted LETTERS, not words. Split it first: <code>text.split()</code>.'\nelif _s != _s.lower():\n    _o = f'There is no key \"{_s}\" — Counter returns 0 instead of an error. Handy, but a typo (a capital letter) passes without a warning.'\nelse:\n    _o = f'most_common makes a ranking: the most frequent first. <code>licznik[\"{_s}\"]</code> = {licznik[_s]}' + (' (missing → 0, not KeyError).' if licznik[_s] == 0 else '.')\n_rys = {'slupki': [[str(k), v, '#a8442f' if i < {N} else None] for i, (k, v) in enumerate(_mc[:8])], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "string = letters",
     "uwaga": "<code>Counter(\"jabłko gruszka\")</code> counts single characters (spaces too). Words: <code>Counter(text.split())</code>."
    },
    {
     "etykieta": "typo → 0",
     "uwaga": "<code>licznik[\"Jabłko\"]</code> → 0, no error — a capital letter is a different key. A plain dictionary would give KeyError."
    }
   ]
  },
  "dalej": [
   [
    null,
    "count (one value)"
   ],
   null,
   [
    null,
    "value_counts() in pandas"
   ],
   [
    null,
    "statistics — mean, median, deviation"
   ]
  ]
 },
 "metoda-py-statistics": {
  "_nazwy": {
   "dane": "values",
   "wynik": "result"
  },
  "regula": "The statistics module computes the mean, median, mode and standard deviation on a plain list — without NumPy and pandas.",
  "sens": "You read the result the same way as in pandas: the mean and the median are the \"typical\" value, the deviation — how much the numbers spread. It is handy in pure Python (a script, a function without libraries). Mind the names: <code>stdev</code> is the sample deviation (just like <code>.std()</code> in pandas), and <code>pstdev</code> — the population one (just like <code>np.std</code> by default).",
  "opis": "<ul><li><code>mean</code>, <code>median</code> — mean, median</li><li><code>mode</code> — the most frequent value</li><li><code>stdev</code> / <code>variance</code> — the deviation and variance of a sample (n − 1)</li><li><code>pstdev</code> / <code>pvariance</code> — the same for a population (n)</li><li><code>quantiles(dane, n=4)</code> — quartiles</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data"
    },
    {
     "etykieta": "function"
    }
   ],
   "dane": "_T = {'at least two': 'the sample deviation (n − 1) needs at least 2 numbers.', 'at least one': 'you cannot compute a mean from an empty list.', 'empty data': 'you cannot compute it from an empty list.', 'no median': 'an empty list has no median.', 'no mode': 'an empty list has no mode.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _f = '''{F}'''\n    _o = f'{_f.split(\"(\")[0]} = {round(wynik, 2)}.'\n    if 75 in dane and ('mean' in _f): _o += ' <span class=\"zle\">One outlier (75) pulls the mean up</span> — the median is 31.'\n    elif 'mode' in _f: _o += ' The mode = the most frequent value; when each occurs once, mode returns the first one in the list.'\n    elif 'pstdev' in _f and len(dane) > 1: _o += f' Population (÷n). stdev (÷(n − 1)) = {round(st.stdev(dane), 2)}.'\n    elif 'stdev' in _f: _o += f' Sample (÷(n − 1)) — just like pandas .std(). pstdev = {round(st.pstdev(dane), 2)}.'\n    elif len(dane) == 1: _o += ' From one number the mean and the median are that number.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "one measurement",
     "uwaga": "stdev of 1 number is a StatisticsError — the sample deviation (dividing by n − 1) needs at least 2 values. pstdev gives 0.0."
    },
    {
     "etykieta": "stdev vs pstdev",
     "uwaga": "stdev divides by n − 1 (a sample, like pandas .std()), pstdev by n (a population, like np.std by default). On these 5 numbers the difference is about 12% (20.38 and 18.23)."
    },
    {
     "etykieta": "mean with an outlier",
     "uwaga": "One day of 75 min raises the mean to 38.8, while the median stays 31 — with outliers the \"typical\" value is the median."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    ".std() in pandas"
   ],
   null,
   [
    null,
    "standard deviation"
   ]
  ]
 },
 "metoda-py-defaultdict": {
  "_nazwy": {
   "oceny": "grades",
   "wg_ucznia": "by_student",
   "imie": "name",
   "ocena": "grade",
   "Ala": "Alice",
   "Ola": "Olivia"
  },
  "regula": "defaultdict is a dictionary that inserts a starting value (0, an empty list…) for a new key by itself — without KeyError.",
  "opis": "<p>the argument — a \"factory\" of the starting value: <code>int</code> → 0, <code>list</code> → [], <code>set</code> → an empty set (just the name, no parentheses).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "dictionary"
    },
    {
     "etykieta": "reading \"Olivia\"",
     "opcje": [
      null,
      [
       "print(by_student[\"Olivia\"])"
      ]
     ]
    }
   ],
   "dane": "_d, _s = '''{D}''', '''{SPR}'''\nif _blad:\n    if 'KeyError' in _blad:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'a plain dictionary does not have the key \"Ala\" yet, so <code>wg_ucznia[\"Ala\"].append</code> has nothing to append to.'\n    elif 'callable' in _blad:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'defaultdict needs a \"factory\" — just the name <code>list</code> (no parentheses). <code>list()</code> is already a ready empty list, not a recipe for new ones.'\n    else:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>defaultdict(int)</code> gives 0 at the start — for counting (<code>+= 1</code>). For grouping into lists: <code>defaultdict(list)</code>.'\nelif _s:\n    _o = 'Just READING the missing key \"Ola\" created it with an empty list — the dictionary grew. Check with <code>\"Ola\" in wg_ucznia</code>.'\nelse:\n    _o = 'For a new key defaultdict inserts an empty list by itself (the factory <code>list</code>) — <code>append</code> works from the very first time.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "plain dictionary",
     "uwaga": "<code>{}</code> instead of defaultdict → KeyError: 'Alice' at the first append."
    },
    {
     "etykieta": "reading creates a key",
     "uwaga": "<code>wg_ucznia[\"Ola\"]</code> raises no error, it ADDS \"Olivia\": [] to the dictionary."
    },
    {
     "etykieta": "list() with parentheses",
     "uwaga": "<code>defaultdict(list())</code> → TypeError: first argument must be callable or None. Give just the name: <code>list</code>."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "groupby in pandas"
   ]
  ]
 },
 "metoda-py-json": {
  "_nazwy": {
   "tekst": "text",
   "dane": "data",
   "miasto": "city"
  },
  "regula": "json.loads turns JSON text (e.g. a response from the internet) into Python dictionaries and lists, and json.dumps — back into text.",
  "opis": "<p><code>ensure_ascii=False</code> — keeps non-ASCII letters (e.g. the Polish <code>ń</code>) instead of codes like <code>\\u0144</code>; <code>indent=2</code> — readable indentation; with a file: <code>json.load(f)</code> / <code>json.dump(obj, f)</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "text",
     "opcje": [
      [
       "valid JSON"
      ],
      [
       "single quotes"
      ],
      [
       "True instead of true"
      ]
     ]
    },
    null
   ],
   "dane": "_t, _a = tekst, {A}\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('JSON needs DOUBLE quotes — <code>{\\'miasto\\': …}</code> is a printout of a Python dictionary, not JSON.' if \"'miasto'\" in _t else 'in JSON truth is <code>true</code> (lowercase), missing — <code>null</code>. <code>True</code>/<code>None</code> is Python notation.')\nelif _a:\n    _o = '<code>ensure_ascii=True</code> (the default!) turns non-ASCII letters into codes: <code>Pozna\\\\u0144</code>. For a readable file: <code>ensure_ascii=False</code>.'\nelse:\n    _o = 'loads: text → dictionary (<code>true</code> became <code>True</code>); dumps: dictionary → JSON text (back to <code>true</code>).'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "single quotes",
     "uwaga": "<code>json.loads(\"{'miasto': …}\")</code> → JSONDecodeError: Expecting property name enclosed in double quotes."
    },
    {
     "etykieta": "True instead of true",
     "uwaga": "In JSON boolean values are written in lowercase: <code>true</code>, <code>false</code>, <code>null</code> → otherwise JSONDecodeError."
    },
    {
     "etykieta": "ensure_ascii=True",
     "uwaga": "The default <code>json.dumps</code> writes <code>ń</code> as <code>\\u0144</code> — correct, but unreadable. <code>ensure_ascii=False</code> keeps the letters."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "pd.DataFrame(list_of_dicts)"
   ]
  ]
 },
 "metoda-py-datetime": {
  "_nazwy": {
   "koniec": "end",
   "dni": "days"
  },
  "regula": "datetime turns text into a date (strptime), a date into text in any format (strftime), and lets you count how many days have passed.",
  "sens": "In the example 27 days passed from 1 to 28 September — subtracting dates gives a number of days, from which you compute e.g. the delivery time or how long someone has been a customer.",
  "opis": "<p><code>strptime(text, pattern)</code> / <code>date.strftime(pattern)</code>; pattern codes: <code>%Y</code> year, <code>%m</code> month, <code>%d</code> day, <code>%H</code> hour, <code>%M</code> minute.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "text"
    },
    {
     "etykieta": "pattern"
    }
   ],
   "dane": "_t, _wz = '''{T}''', '''{WZ}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'the pattern must match the text EXACTLY: for \"' + _t + '\" the match is ' + ('<code>\"%d.%m.%Y\"</code>.' if '.' in _t else '<code>\"%Y-%m-%d\"</code>.')\nelif '%M' in _wz:\n    _o = f'<code>%M</code> is MINUTES, not the month — \"09\" went into the minutes, and the month stayed the default (January). Without an error you got {(koniec - start).days} dni instead of 27. Month: <code>%m</code>.'\nelse:\n    _o = 'strptime: text → date (by the pattern); subtraction works on dates (<code>.days</code>), and strftime writes a date in any format.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "pattern does not match",
     "uwaga": "<code>strptime(\"01.09.2026\", \"%Y-%m-%d\")</code> → ValueError: time data '01.09.2026' does not match format '%Y-%m-%d'."
    },
    {
     "etykieta": "%M instead of %m",
     "uwaga": "<code>%M</code> (minutes) instead of <code>%m</code> (month) gives NO error — the date comes out as 1 January, 00:09, and the number of days is wrong."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    ".dt (date features)"
   ],
   [
    null,
    "date and time"
   ]
  ]
 },
 "metoda-py-datetime-now": {
  "_nazwy": {
   "wynik": "result"
  },
  "regula": "datetime.now() gives the current date and time, date.today() — just today's date. timedelta is a time interval (days, weeks, hours): you add it to a date, and the difference of two dates is an interval too — you read the number of days from .days.",
  "sens": "In the example the date is fixed, because <code>date.today()</code> gives a different result every day. In analysis this is how you compute e.g. \"how many days since the last purchase\" (recency) or a payment deadline.",
  "opis": "<p><code>timedelta(days=, weeks=, hours=, minutes=)</code> — no <code>months</code>/<code>years</code>; <code>(d2 - d1).days</code> — the number of days; <code>.total_seconds()</code> — seconds; <code>datetime.now().date()</code> — just the date.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "operation"
    }
   ],
   "dane": "_T = {'months': 'timedelta does not know months (they have different lengths) — use pd.DateOffset(months=1).', 'unsupported operand': 'datetime (with a time) and date (without) are different types — unify them with .date().'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    if isinstance(wynik, int): _o = f'{wynik} — a number of days, ready for calculations.'\n    elif isinstance(wynik, timedelta): _o = f'<span class=\"zle\">{wynik}</span> — this is an interval (timedelta), not a number. Days: .days = {wynik.days}.'\n    else: _o = f'New date: {wynik} (type {type(wynik).__name__}).'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "timedelta(months=1)",
     "uwaga": "timedelta knows neither months nor years (they have different lengths) → TypeError. A month later: <code>pd.DateOffset(months=1)</code> or changing the field <code>date.replace(month=…)</code>."
    },
    {
     "etykieta": "difference without .days",
     "uwaga": "date − date is a timedelta object: it prints as '47 days, 0:00:00'. The number of days for calculations: <code>.days</code>."
    },
    {
     "etykieta": "datetime − date",
     "uwaga": "You cannot subtract a plain date (date) from a date with a time (datetime) → TypeError. Unify: <code>datetime(...).date()</code>."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    ".dt (dates in a column)"
   ],
   [
    null,
    "date and time"
   ]
  ]
 },
 "metoda-py-itertools-accumulate": {
  "_nazwy": {
   "wplaty": "payments",
   "saldo": "balance"
  },
  "regula": "accumulate(list) from the itertools module gives results cumulatively: the sum from the start to each place, and with a function (e.g. max) — the record so far.",
  "sens": "This is pure Python, without NumPy: a list of payments → the balance after each payment. The result is lazy (an iterator), so to print it you wrap it in <code>list()</code>. When only the final result counts, <code>sum</code> or <code>functools.reduce</code> is enough.",
  "opis": "<p><code>accumulate(list, function, initial=…)</code>:</p><ul><li>function — addition by default; <code>max</code> / <code>min</code> — the record so far; <code>operator.mul</code> — a running product;</li><li><code>initial</code> — the starting value, added at the beginning of the result.</li></ul><p><code>functools.reduce(function, list)</code> computes the same, but returns only the last number.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "function"
    },
    {
     "etykieta": "printout"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _W = '''{W}'''\n    _l = list(accumulate(wplaty{OP}))\n    _rz = [{'etykieta': 'wplaty', 'komorki': wplaty}, {'etykieta': 'accumulate', 'komorki': _l}]\n    _o = f'The balance after each payment: {_l}; the last number = sum(wplaty) = {sum(wplaty)}.'\n    if 'max' in '{OP}':\n        _o = f'With the max function: the record so far {_l} — the same as np.maximum.accumulate.'\n    if 'initial' in '{OP}':\n        _o = f'initial=100 is the starting value: the result has {len(_l)} numbers, one more than the payments.'\n    if _W == 'saldo':\n        _o = '<span class=\"zle\">The printout is &lt;itertools.accumulate object…&gt;</span>, not numbers — accumulate is lazy. Wrap the result in <code>list()</code>.'\n    if _W.count('list') == 2:\n        _rz.append({'etykieta': '2nd list', 'komorki': []})\n        _o = '<span class=\"zle\">The second list is empty</span> — the iterator is used up on the first pass. Store the result once: <code>saldo = list(accumulate(wplaty))</code>.'\n    _rys = {'rzedy': _rz, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without list()",
     "uwaga": "<code>print(saldo)</code> shows &lt;itertools.accumulate object at 0x…&gt; — the numbers appear only when you go through it, e.g. in <code>list()</code>."
    },
    {
     "etykieta": "list() twice",
     "uwaga": "The second <code>list(saldo)</code> is empty: an iterator can be gone through only once. Result needed several times → right away <code>list(accumulate(…))</code>."
    }
   ]
  },
  "dalej": [
   [
    null,
    "sum() — only the final result"
   ],
   [
    null,
    "np.cumsum — the same in NumPy"
   ],
   [
    null,
    "np.maximum.accumulate — the record so far"
   ],
   [
    null,
    "accumulator variable (loop)"
   ]
  ],
  "nazwa": "itertools.accumulate(list)"
 }
});
