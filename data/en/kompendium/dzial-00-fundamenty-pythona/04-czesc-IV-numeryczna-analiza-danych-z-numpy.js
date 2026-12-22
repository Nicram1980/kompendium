// EN — nakładka na data/kompendium/dzial-00-fundamenty-pythona/04-czesc-IV-numeryczna-analiza-danych-z-numpy.js
// Tylko pola po angielsku; null = zostaw polskie (np. kod na przycisku). Kontrola: _dev/narzedzia/en/spojnosc.py
Object.assign(window.EN_NAKLADKI = window.EN_NAKLADKI || {}, {
 "lex-czesc-iv-numeryczna-analiza-danych-z-numpy": {
  "title": "NumPy"
 },
 "lex-np-tworzenie": {
  "title": "Creating arrays"
 },
 "lex-np-atrybuty": {
  "title": "Array attributes"
 },
 "lex-np-typy": {
  "title": "Types and constants"
 },
 "lex-np-indeksowanie": {
  "title": "Indexing and slicing"
 },
 "lex-np-ksztalt": {
  "title": "Reshaping"
 },
 "lex-np-laczenie": {
  "title": "Joining and splitting"
 },
 "lex-np-operatory": {
  "title": "Array operators"
 },
 "lex-np-matematyczne": {
  "title": "Maths functions"
 },
 "lex-np-agregacje": {
  "title": "Aggregations and statistics"
 },
 "lex-np-wyszukiwanie": {
  "title": "Sorting, searching, conditions"
 },
 "lex-np-broadcasting": {
  "title": "Broadcasting"
 },
 "lex-np-losowe": {
  "title": "Random numbers"
 },
 "lex-np-linalg": {
  "title": "Linear algebra (np.linalg)"
 },
 "lex-np-wielomiany": {
  "title": "Polynomials and signals"
 },
 "lex-np-konwersja": {
  "title": "Conversion"
 },
 "lex-np-k-import": {
  "title": "Importing the library",
  "intro": "<p>NumPy is loaded once, at the start, under the conventional short name <code>np</code>.</p>"
 },
 "metoda-np-import": {
  "regula": "import numpy as np loads the NumPy library under the conventional name np — after that you call each of its functions as np.something.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "code",
     "opcje": [
      null,
      [
       "import numpy (no alias)"
      ],
      null,
      [
       "all(…) after importing np"
      ],
      null
     ]
    }
   ],
   "dane": "_k = r'''{KOD}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'letter case matters: the function is called <code>np.array</code>, not <code>np.Array</code>.'\nelif _k.startswith('from numpy'):\n    _o = '<span class=\"zle\">A wrong result with no error:</span> <code>from numpy import *</code> replaced the built-in <code>all</code> with <code>np.all</code>, which does not understand a generator — it returned it whole instead of False.'\nelif _k.startswith('import numpy\\n'):\n    _o = 'It works, but without an alias you write <code>numpy.</code> every time — the whole world (documentation, examples) uses the short name <code>np</code>.'\nelif 'all(' in _k:\n    _o = 'The built-in <code>all</code>: are all numbers &gt; 0? −1 is not → False. Correct.'\nelse:\n    _o = '<code>np</code> is a conventional short name — from now on every NumPy function is <code>np.something</code>, and an operation on an array applies to all numbers at once.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "uwaga": "Python is case-sensitive → AttributeError: module 'numpy' has no attribute 'Array'."
    },
    {
     "uwaga": "The star pulls in hundreds of names and silently overwrites the built-in <code>sum</code>, <code>any</code>, <code>all</code>… Here <code>all(…)</code> returns a generator (treated as True) instead of False. Always <code>import numpy as np</code>."
    },
    {
     "etykieta": "no alias",
     "uwaga": "<code>import numpy</code> works too, but then it is <code>numpy.array</code> everywhere. Code from the internet (with <code>np.</code>) without <code>as np</code> ends with a NameError."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "operations on arrays"
   ]
  ],
  "sens": "Almost every data analysis notebook starts with this line. Everyone knows the short name <code>np</code>, so other people's code is easy to read."
 },
 "metody-tworzenia-tablic": {
  "title": "From existing data",
  "intro": "<p>An array (<code>ndarray</code>) is most often made from a list. All its elements share one type — this is what makes the calculations fast.</p>"
 },
 "metoda-metody-tworzenia-tablic-1": {
  "_nazwy": {
   "dane": "data"
  },
  "nazwa": "np.array(list)",
  "regula": "np.array turns an ordinary list (or a list of lists) into a NumPy array, on which you compute on all elements at once.",
  "sens": "Why: one line computes on all elements at once, with no loop — pandas, sklearn and plots are built on this.",
  "na_tabeli": "a = np.array(price_list)",
  "opis": "<p><code>dtype</code> — forces the element type (e.g. <code>dtype=float</code>).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data"
    },
    {
     "opcje": [
      null,
      [
       "data (list)"
      ]
     ]
    }
   ],
   "dane": "_f = lambda a: np.array2string(np.asarray(a), separator=', ')\ndef _kom(a, n=20):\n    _l = [round(v, 3) if isinstance(v, float) else v for v in np.asarray(a).ravel().tolist()]\n    return _l[:n] + (['…'] if len(_l) > n else [])\n_l, _fn = r'''{L}''', r'''{F}'''\nif _blad:\n    if 'inhomogeneous' in _blad:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'the rows have different lengths (2 and 1) — an array must be a rectangle.'\n    else:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'the list had the string \"30\" — the whole array became strings, and strings cannot be multiplied by a number.'\n    _rys = {'opis': _o, 'bez_rysunku': True}\nelif _fn == 'dane':\n    _o = 'An ordinary list times 2 = the list <b>repeated</b> twice (' + str(len(x)) + ' elements). Only <code>np.array</code> computes on each element.'\n    _rys = {'rzedy': [{'etykieta': 'x * 2', 'komorki': [str(v) for v in x]}], 'opis': _o}\nelse:\n    _o = f'Each element times 2. Array type: <b>{x.dtype}</b>, shape {x.shape}.'\n    if x.dtype.kind == 'f' and '.' in _l:\n        _o = 'One decimal in the list → <b>all</b> numbers became decimals (10 → 10.0). An array has one shared type.'\n    if x.ndim == 2:\n        _o = f'A list of lists → a {x.shape[0]}×{x.shape[1]} table (each inner list is a row). Multiplication works on every cell.'\n    _rys = {'rzedy': [{'etykieta': 'x * 2', 'komorki': _kom(x * 2)}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "list * 2",
     "uwaga": "On an ordinary list <code>* 2</code> duplicates the elements: [10, 20, 30, 10, 20, 30]. First <code>np.array</code>."
    },
    {
     "etykieta": "one string",
     "uwaga": "One string \"30\" turns the whole array into strings (dtype &lt;U…) → multiplication ends with a TypeError (in older NumPy: UFuncTypeError)."
    },
    {
     "etykieta": "rows of different lengths",
     "uwaga": "[[1, 2], [3]] → ValueError (inhomogeneous shape): a 2D array must have equal rows."
    }
   ]
  },
  "dalej": [
   [
    null,
    ".tolist() (back to a list)"
   ],
   null,
   null,
   null,
   [
    null,
    "operations on arrays"
   ]
  ]
 },
 "metoda-numpy-dodatkowe-funkcje-22": {
  "nazwa": "np.asarray(data)",
  "regula": "np.asarray turns data (a list, a tuple) into a NumPy array, but if it already gets an array — it returns THE SAME one, without copying.",
  "sens": "You will meet it mainly in library code: \"turn into an array, but do not copy if it already is one\" saves memory with large data.",
  "na_tabeli": "a = np.asarray(df[\"price\"], dtype=float)",
  "opis": "<p><code>dtype</code> — forces the type (then a copy is made).</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "opcje": [
      null,
      null,
      null,
      [
       "a (assignment)"
      ]
     ]
    }
   ],
   "dane": "_f = lambda a: np.array2string(np.asarray(a), separator=', ')\ndef _kom(a, n=20):\n    _l = [round(v, 3) if isinstance(v, float) else v for v in np.asarray(a).ravel().tolist()]\n    return _l[:n] + (['…'] if len(_l) > n else [])\n_wej, _fn = r'''{A}''', r'''{F}'''\n_zm = np.asarray(a).ravel().tolist()[0] == 99\n_lista = isinstance(a, list)\nif _zm and _fn == 'a':\n    _o = '<code>b = a</code> is just a second <b>name</b> for the same array — changing b changes a.'\nelif _zm:\n    _o = '<code>np.asarray</code> got a ready array and returned <b>the same one</b> (no copy) — changing b[0] changed the original a.'\nelif _lista and _fn == 'np.asarray(a)':\n    _o = 'A list as input → asarray had to build a new array, so the list a is untouched.'\nelif 'dtype' in _fn:\n    _o = 'A type change (int → float) needs a new array — asarray made a copy, the original is unchanged.'\nelse:\n    _o = '<code>np.array</code> always makes a new array — the original is unchanged.'\n_rys = {'rzedy': [{'etykieta': 'a after the change', 'komorki': np.asarray(a).ravel().tolist(), 'zle': [0] if _zm else []}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a list as input",
     "uwaga": "From a list asarray has to build a new array — here the original does NOT change. The behaviour depends on what it gets."
    },
    {
     "uwaga": "A different type = a new array: <code>np.asarray(a, dtype=float)</code> makes a copy, even though a was an array."
    },
    {
     "uwaga": "Plain assignment does not copy either — it is the same array under a second name. A copy: <code>a.copy()</code>."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "a slice is a view"
   ],
   null
  ]
 },
 "lex-np-k-ciagi": {
  "title": "Number sequences",
  "intro": "<p>When you need numbers spread at regular intervals — every step, by a given number of points, or logarithmically.</p>"
 },
 "metoda-metody-tworzenia-tablic-2": {
  "regula": "np.arange makes an array of consecutive numbers from start to stop (without stop), every step — like range(), but an array right away, and the step can be a decimal.",
  "sens": "Typical use: consecutive years, day numbers, the x axis for a plot.",
  "na_tabeli": "days = np.arange(1, len(a) + 1)",
  "opis": "<p><code>start</code> — the first number (0 by default); <code>stop</code> — the limit, which is NOT included; <code>step</code> — the step (can be a decimal or negative); <code>dtype</code> — the type.</p>",
  "sterowanie": {
   "dane": "_f = lambda a: np.array2string(np.asarray(a), separator=', ')\ndef _kom(a, n=20):\n    _l = [round(v, 3) if isinstance(v, float) else v for v in np.asarray(a).ravel().tolist()]\n    return _l[:n] + (['…'] if len(_l) > n else [])\n_odm = lambda n, a1, a2, a5: a1 if n == 1 else (a2 if n % 10 in (2, 3, 4) and n % 100 not in (12, 13, 14) else a5)\nif _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'step 0 — the numbers would never reach stop.'}\nelse:\n    _w = np.arange({START}, {STOP}, {STEP}); _n = len(_w)\n    if not _n:\n        _o = 'Empty, <b>with no error</b>: ' + ('the step is positive, but start ≥ stop.' if {STEP} > 0 else 'the step is negative, but start ≤ stop.')\n    else:\n        _ost = _w[-1].item(); _ost = round(_ost, 6) if isinstance(_ost, float) else _ost\n        _o = f'<b>{_n}</b> {_odm(_n, \"number\", \"numbers\", \"numbers\")}, from {START} every {STEP}. Stop={STOP} is not included'\n        if abs(_w[-1] - {STOP}) < 1e-9:\n            _o = f'<b>{_n}</b> {_odm(_n, \"number\", \"numbers\", \"numbers\")} — and the last one is {_ost}, which is <b>stop</b>! With a decimal step rounding can \"let in\" stop.'\n        else:\n            _o += f' — the last one is {_ost}.'\n        if _n > 20: _o += ' (the picture shows the first 20)'\n    _rys = {'rzedy': [{'etykieta': 'result', 'komorki': _kom(_w), 'indeksy': True}], 'opis': _o}\n    if not _n: _rys['bez_rysunku'] = True",
   "pulapki": [
    {
     "etykieta": "step 0.1 — stop gets in",
     "uwaga": "<code>np.arange(1, 1.3, 0.1)</code> gives 4 numbers, including 1.3 — because of decimal rounding. When you know the number of points, use <code>np.linspace</code>."
    },
    {
     "etykieta": "down without a minus",
     "uwaga": "<code>np.arange(10, 0)</code> is empty (no error). Going down: a negative step <code>np.arange(10, 0, -1)</code>."
    },
    {
     "etykieta": "step 0",
     "uwaga": "step = 0 → ZeroDivisionError."
    }
   ]
  }
 },
 "metoda-metody-tworzenia-tablic-5": {
  "regula": "np.linspace makes the given number of evenly spaced values between start and stop (stop is included by default).",
  "sens": "Typical use: a dense grid of x to draw a smooth curve, or evenly spread parameter values to try.",
  "na_tabeli": "x = np.linspace(a.min(), a.max(), 50)",
  "opis": "<p><code>start, stop</code> — the beginning and the end; <code>num</code> — how many points (50 by default); <code>endpoint=False</code> — stop is not included.</p>",
  "sterowanie": {
   "dane": "_f = lambda a: np.array2string(np.asarray(a), separator=', ')\ndef _kom(a, n=20):\n    _l = [round(v, 3) if isinstance(v, float) else v for v in np.asarray(a).ravel().tolist()]\n    return _l[:n] + (['…'] if len(_l) > n else [])\n_w = np.linspace(0, 1, num={NUM}, endpoint={EP}); _n = len(_w)\n_kr = round(float(_w[1] - _w[0]), 4) if _n > 1 else None\nif _n == 1:\n    _o = 'num=1 → only one number: the start itself (0.0).'\nelif {EP}:\n    _o = f'{_n} points, step = (1 − 0) / ({_n} − 1) = <b>{_kr}</b>. Stop is included (endpoint=True).'\nelse:\n    _o = f'{_n} points, step = (1 − 0) / {_n} = <b>{_kr}</b>. endpoint=False: stop is <b>not</b> included — the last one is {round(float(_w[-1]), 4)}.'\n_rys = {'min': -0.05, 'max': 1.05, 'punkty': [{'x': float(v), 'et': (str(round(float(v), 3)) if _n <= 6 else '')} for v in _w], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "5 points → step 0.25",
     "uwaga": "The step is (stop − start) / (num − 1), not / num: 5 points from 0 to 1 are 0, 0.25, 0.5, 0.75, 1."
    },
    {
     "uwaga": "Stop drops out of the result, and the step changes: (stop − start) / num."
    },
    {
     "uwaga": "One point is just the start — <code>np.linspace(0, 1, num=1)</code> → [0.]."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "plt.plot (a smooth curve)"
   ]
  ]
 },
 "metoda-numpy-dodatkowe-funkcje-23": {
  "regula": "np.logspace makes numbers spaced \"in multiples\" (1, 10, 100, 1000…) — start and stop are the EXPONENTS of 10.",
  "sens": "This is how you try parameters whose order of magnitude you do not even know (e.g. the regularisation strength alpha: 0.001, 0.01, 0.1, 1) — instead of equal intervals.",
  "na_tabeli": "alphas = np.logspace(-3, 2, 6)  # 0.001 … 100",
  "opis": "<p><code>start, stop</code> — EXPONENTS (−3 → 0.001, 3 → 1000); <code>num</code> — how many numbers (50 by default); <code>base</code> — the base (10 by default).</p>",
  "sterowanie": {
   "dane": "_f = lambda a: np.array2string(np.asarray(a), separator=', ')\ndef _kom(a, n=20):\n    _l = [round(v, 3) if isinstance(v, float) else v for v in np.asarray(a).ravel().tolist()]\n    return _l[:n] + (['…'] if len(_l) > n else [])\n_w = np.logspace({A}, {B}, num={NUM})\n_o = 'Exponents from {A} to {B} → numbers from 10<sup>{A}</sup> to 10<sup>{B}</sup>: ' + ', '.join(f'{v:g}' for v in _w) + '.'\n_cale = ({B} - {A}) % 1 == 0 and ({B} - {A}) / max({NUM} - 1, 1) % 1 == 0\nif {A} == 0.001:\n    _o = f'Start is <b>not</b> 0.001 — it is an exponent: 10<sup>0.001</sup> ≈ {_w[0]:.4g}. Want to start at 0.001? Give start=−3.'\nelif not _cale:\n    _o += ' The steps are not \"round\" (10, 100…), because num ≠ (stop − start) + 1.'\n_rys = {'rzedy': [{'etykieta': 'result', 'komorki': [f'{v:.3g}' for v in _w]}], 'opis': _o}",
   "pulapki": [
    {
     "uwaga": "Start and stop are exponents: <code>np.logspace(0.001, 1)</code> starts at 10<sup>0.001</sup> ≈ 1.002, not at 0.001."
    },
    {
     "etykieta": "num does not fit",
     "uwaga": "From 10⁻³ to 10⁰ there are 4 round numbers. num=3 gives 0.001, 0.0316, 1 — the steps are equal \"in multiples\", but not round."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "validation_curve (range of C/alpha)"
   ],
   null
  ]
 },
 "metoda-numpy-dodatkowe-funkcje-10": {
  "regula": "np.meshgrid makes a grid of all points (x, y) from two axes (x and y) — two matrices: the x of every point and the y of every point.",
  "sens": "Why: to compute something at EVERY point of the plane at once — e.g. to colour a plot background by the model's answer (the decision boundary).",
  "na_tabeli": "XX, YY = np.meshgrid(np.linspace(0, 1, 50), np.linspace(0, 1, 50))",
  "opis": "<p><code>x, y</code> — values on the horizontal and vertical axis; <code>indexing</code> — \"xy\" (default, shape (len(y), len(x))) or \"ij\".</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    null,
    {
     "opcje": [
      [
       "xy (default)"
      ]
     ]
    }
   ],
   "dane": "_f = lambda a: np.array2string(np.asarray(a), separator=', ')\ndef _kom(a, n=20):\n    _l = [round(v, 3) if isinstance(v, float) else v for v in np.asarray(a).ravel().tolist()]\n    return _l[:n] + (['…'] if len(_l) > n else [])\n_ij = 'ij' in r'''{IJ}'''\n_z = (XX + YY).tolist()\n_ew = [str(v) for v in (x if _ij else y)]; _ek = [str(v) for v in (y if _ij else x)]\n_o = f'Shape <b>{XX.shape}</b> = ' + ('(number of x, number of y) — indexing=\"ij\": rows follow x.' if _ij else '(number of y, number of x) — rows follow y, columns follow x.') + f' Each cell is one grid point ({XX.size} points); inside is x + y.'\n_rys = {'dane': _z, 'etw': [('x=' if _ij else 'y=') + v for v in _ew], 'etk': [('y=' if _ij else 'x=') + v for v in _ek], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "shape (y, x)",
     "uwaga": "x has 2 values, y — 3, and the result has shape (3, 2): first the number of y (rows), then x. Easy to mix up."
    },
    {
     "uwaga": "With <code>indexing=\"ij\"</code> the order flips: shape (number of x, number of y). Plots (contourf, pcolormesh) want the default \"xy\"."
    }
   ]
  },
  "dalej": [
   [
    null,
    "np.linspace (axes)"
   ],
   [
    null,
    "np.newaxis (each with each)"
   ],
   [
    null,
    "broadcasting column × row"
   ],
   [
    null,
    "decision boundaries"
   ],
   [
    null,
    "contourf (contour map)"
   ]
  ]
 },
 "lex-np-k-wypelnione": {
  "title": "Filled arrays",
  "intro": "<p>Starting arrays of a given shape: of zeros, ones, a constant, or with ones on the diagonal.</p>"
 },
 "metoda-metody-tworzenia-tablic-3": {
  "regula": "np.zeros, np.ones and np.full make an array of a given shape, filled right away with zeros, ones or a chosen value.",
  "sens": "Usually this is an \"empty box\" for results, which you then fill in a loop or with a mask.",
  "na_tabeli": "result = np.zeros(len(a))",
  "opis": "<p>the first argument — the shape: a number or a tuple <code>(rows, columns)</code>; <code>fill_value</code> (full only) — the value; <code>dtype</code> — the type.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "function"
    },
    {
     "etykieta": "shape"
    },
    {
     "etykieta": "extra"
    }
   ],
   "dane": "_f = lambda a: np.array2string(np.asarray(a), separator=', ')\ndef _kom(a, n=20):\n    _l = [round(v, 3) if isinstance(v, float) else v for v in np.asarray(a).ravel().tolist()]\n    return _l[:n] + (['…'] if len(_l) > n else [])\n_fn, _sh, _v = '{F}', r'''{SH}''', r'''{V}'''\nif _blad:\n    if 'fill_value' in _blad:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>np.full</code> must know what to fill with: <code>np.full((2, 3), 7)</code>.'\n    else:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'the second argument is <b>dtype</b>, not another dimension — the shape is given as a tuple in parentheses: <code>(2, 3)</code>.'\n    _rys = {'bez_rysunku': True, 'opis': _o}\nelse:\n    _w = np.{F}({SH}{V})\n    _o = f'Shape <b>{_w.shape}</b>, type <b>{_w.dtype}</b>.'\n    if _w.dtype.kind == 'f': _o += ' Decimals by default (0.0, 1.0) — integers: <code>dtype=int</code>.'\n    if _w.ndim == 1: _o += ' One number = one dimension (a vector).'\n    _rys = {'dane': [_w.tolist()] if _w.ndim == 1 else _w.tolist(), 'opis': _o}",
   "pulapki": [
    {
     "uwaga": "Without the tuple parentheses 3 lands in the place of dtype → TypeError: Cannot interpret '3' as a data type. Write <code>np.zeros((2, 3))</code>."
    },
    {
     "etykieta": "full without a value",
     "uwaga": "<code>np.full((2, 3))</code> → TypeError: missing … 'fill_value'."
    },
    {
     "etykieta": "a number instead of a tuple",
     "uwaga": "<code>np.zeros(3)</code> is a 1D vector of 3 elements, not a 3×3 table."
    }
   ]
  }
 },
 "metoda-numpy-dodatkowe-funkcje-33": {
  "nazwa": "np.empty(shape)",
  "regula": "np.empty makes an array of a given shape WITHOUT filling it — inside are random leftovers from memory, which you must overwrite.",
  "na_tabeli": "result = np.empty(len(a))  # then fill in every element",
  "opis": "<p>argument — the shape (a number or a tuple), as in <code>np.zeros</code>; <code>dtype</code> — the type.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "filling",
     "opcje": [
      null,
      null,
      [
       "t[0] = 5 (row 0 only)"
      ],
      [
       "— (nothing)"
      ]
     ]
    }
   ],
   "dane": "_fi = r'''{FILL}'''\nif _fi == '':\n    _o = 'Nothing was written — inside are random memory leftovers (sometimes zeros, sometimes odd numbers like 4.6e-310). The result is unpredictable.'\nelif _fi.startswith('t[0]'):\n    _o = 'Only the first row is filled — the second is still \"garbage\" from memory. Every cell has to be overwritten.'\nelse:\n    _o = 'All cells overwritten — only now is the content certain. Faster than zeros only by the time it takes to write the zeros.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without filling",
     "uwaga": "The values are random — they may come out as all zeros and lull you. The mean of such an array is a lottery. When in doubt: <code>np.zeros</code>."
    },
    {
     "etykieta": "half filled",
     "uwaga": "Only row 0 is written — the rest is garbage from memory."
    }
   ]
  }
 },
 "metoda-metody-tworzenia-tablic-6": {
  "regula": "np.eye(n) makes an n×n identity matrix: ones on the diagonal, zeros everywhere else — in matrix multiplication it acts like the number 1.",
  "na_tabeli": "I = np.eye(X.shape[1])",
  "opis": "<p><code>N</code> — the number of rows (and columns); <code>k</code> — the diagonal offset (1 = above the main one, −1 = below it); <code>dtype</code> — the type.</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    null,
    {
     "opcje": [
      null,
      [
       "— (float)"
      ]
     ]
    }
   ],
   "dane": "_w = np.eye({N}, k={K}{DT})\n_ile = int(_w.sum())\n_o = f'{N}×{N}: ones on ' + ('the main diagonal' if {K} == 0 else f'the diagonal shifted by {K} ' + ('up' if {K} > 0 else 'down')) + f' ({_ile} of them).'\nif _ile == 0: _o = f'k={K} went outside the {N}×{N} matrix — all zeros, with no error.'\nif _w.dtype.kind == 'f': _o += ' Type float (1.0) — integers: <code>dtype=int</code>.'\n_rys = {'dane': _w.astype(int).tolist(), 'podswietl': [[i, j] for i in range({N}) for j in range({N}) if _w[i, j]], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without dtype",
     "uwaga": "By default <code>np.eye</code> gives decimals 1.0 and 0.0."
    },
    {
     "uwaga": "k shifts the diagonal: k=1 — ones just above the main one (n−1 of them)."
    },
    {
     "etykieta": "k outside the matrix",
     "uwaga": "<code>np.eye(3, k=3)</code> — the diagonal goes outside the matrix: all zeros, with no warning."
    }
   ]
  }
 },
 "metoda-linalg-1": {
  "regula": "np.diag works both ways: from a vector it makes a matrix with that vector on the diagonal, and from a matrix it pulls out its diagonal.",
  "sens": "In a covariance matrix the diagonal holds the variances of the features (4 and 9 in the \"matrix 2×2\" option) — from it you read the spread of each feature right away.",
  "na_tabeli": "np.diag(np.cov(X, rowvar=False))  # column variances",
  "opis": "<p><code>v</code> — a vector (→ matrix) or a matrix (→ diagonal); <code>k</code> — which diagonal (0 = main, 1 = above it).</p><p><code>np.fill_diagonal(matrix, 0)</code> — writes a value onto the diagonal IN PLACE (returns nothing), e.g. zeroes the diagonal of a correlation or distance matrix to look for the largest value off it.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data",
     "opcje": [
      [
       "vector [1, 2, 3]"
      ],
      [
       "matrix 2×2"
      ],
      [
       "matrix 2×3"
      ]
     ]
    }
   ],
   "dane": "_f = lambda a: np.array2string(np.asarray(a), separator=', ')\ndef _kom(a, n=20):\n    _l = [round(v, 3) if isinstance(v, float) else v for v in np.asarray(a).ravel().tolist()]\n    return _l[:n] + (['…'] if len(_l) > n else [])\n_odm = lambda n, a1, a2, a5: a1 if n == 1 else (a2 if n % 10 in (2, 3, 4) and n % 100 not in (12, 13, 14) else a5)\n_we = np.array({V}); _w = np.diag(_we, k={K})\nif _we.ndim == 1:\n    _o = f'Vector ({len(_we)} {_odm(len(_we), \"number\", \"numbers\", \"numbers\")}) → a {_w.shape[0]}×{_w.shape[1]} matrix with it on ' + ('the diagonal.' if {K} == 0 else f'the diagonal shifted by {K} (that is why the matrix is bigger).')\n    _rys = {'dane': _w.tolist(), 'podswietl': [[i, i + {K}] if {K} >= 0 else [i - {K}, i] for i in range(len(_we))], 'opis': _o}\nelse:\n    _o = f'A {_we.shape[0]}×{_we.shape[1]} matrix → a <b>vector</b> from the diagonal: {_f(_w)}. The same function, the opposite direction.'\n    if _we.shape[0] != _we.shape[1]: _o += ' A rectangle: the diagonal ends at the shorter side.'\n    _rys = {'dane': _we.tolist(), 'podswietl': [[i, i + {K}] if {K} >= 0 else [i - {K}, i] for i in range(len(_w))], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "matrix → vector",
     "uwaga": "You pass a matrix (e.g. a covariance matrix) — you get its diagonal (the variances). The same name does the opposite thing: check the <code>.ndim</code> of the argument."
    },
    {
     "etykieta": "k=1 with a vector",
     "uwaga": "A vector of 3 numbers with k=1 gives a 4×4 matrix (not 3×3) — the diagonal above the main one has to fit."
    },
    {
     "etykieta": "rectangle",
     "uwaga": "From a 2×3 matrix the diagonal has 2 elements [1, 5] — as many as the shorter side."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "np.cov (variances on the diagonal)"
   ],
   null,
   null,
   [
    null,
    "a diagonal matrix as scaling"
   ]
  ]
 },
 "metoda-numpy-dodatkowe-funkcje-4": {
  "_nazwy": {
   "wzor": "template"
  },
  "regula": "np.zeros_like, ones_like and full_like make a new array with the shape and TYPE copied from another array, filled with zeros, ones or a chosen value.",
  "na_tabeli": "counts = np.zeros_like(a)",
  "opis": "<p>the first argument — the template array (its shape and type count); <code>fill_value</code> (full_like) — the value; <code>dtype</code> — overrides the template type.</p><p><code>np.empty_like(a)</code> — the same shape, but WITHOUT filling: inside are random numbers from memory. Faster only when you are about to overwrite every cell; when in doubt, <code>zeros_like</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "template"
    },
    {
     "etykieta": "result"
    }
   ],
   "dane": "_f = lambda a: np.array2string(np.asarray(a), separator=', ')\ndef _kom(a, n=20):\n    _l = [round(v, 3) if isinstance(v, float) else v for v in np.asarray(a).ravel().tolist()]\n    return _l[:n] + (['…'] if len(_l) > n else [])\n_w = {F}\n_o = f'Shape {_w.shape} and type <b>{_w.dtype}</b> copied from the template (its values do not matter).'\nif 'full_like' in r'''{F}''' and wzor.dtype.kind == 'i' and 'dtype' not in r'''{F}''':\n    _o = 'The template is int, so 0.5 was <b>truncated</b> to 0 — the type comes from the template. Add <code>dtype=float</code>.'\nelif wzor.dtype.kind == 'b' and 'dtype' not in r'''{F}''':\n    _o = f'The template is bool, so every number ≠ 0 turns into True — the result is {_f(_w)}. Add <code>dtype=float</code> or <code>int</code>.'\n_rys = {'dane': [_w.tolist()] if _w.ndim == 1 else _w.tolist(), 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "0.5 on an int template",
     "uwaga": "The type is copied from the template: <code>np.full_like(np.array([1, 2, 3]), 0.5)</code> → [0, 0, 0]. <code>dtype=float</code> helps."
    },
    {
     "etykieta": "bool template",
     "uwaga": "On a True/False template every value ≠ 0 becomes True — you cannot store numbers there."
    }
   ]
  }
 },
 "struktura-i-atrybuty-danych": {
  "title": "Array attributes",
  "intro": "<p>Attributes describe an array without looking through its elements. They are written without parentheses.</p>"
 },
 "metoda-struktura-i-atrybuty-danych-1": {
  "regula": ".shape gives the shape of an array as a tuple: how many elements there are in each dimension (for a table — how many rows and how many columns).",
  "sens": "In ML the first number is the number of examples (rows), the second — the number of features (columns). sklearn models expect exactly this layout.",
  "na_tabeli": "rows, cols = X.shape",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data"
    },
    {
     "etykieta": "what",
     "opcje": [
      null,
      [
       "[0] (rows)"
      ],
      [
       "[1] (columns)"
      ],
      [
       "() — like a function"
      ]
     ]
    }
   ],
   "dane": "_s2 = lambda a: [list(map(str, a.tolist()))] if a.ndim == 1 else [list(map(str, r)) for r in a.tolist()] if a.ndim == 2 else [[str(a.tolist())]]\nif _blad:\n    if 'callable' in _blad:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>.shape</code> is an attribute (a ready tuple), not a function — no parentheses <code>()</code>.'\n    else:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + f'a 1D vector has the shape {m.shape} — only one number, so <code>shape[1]</code> does not exist.'\n    _rys = {'dane': _s2(m), 'opis': _o}\nelse:\n    _sh = m.shape\n    _o = f'Shape <b>{_sh}</b>: ' + ('a 1D vector — one axis, ' + str(_sh[0]) + ' elements. The comma in (3,) means a tuple with one number.' if m.ndim == 1 else f'{_sh[0]} {\"row\" if _sh[0] == 1 else \"rows\"} × {_sh[1]} {\"column\" if _sh[1] == 1 else \"columns\"}.')\n    if m.ndim == 2 and 1 in _sh: _o += ' The same 3 numbers, but this is a 2D table — unlike (3,).'\n    _rys = {'dane': _s2(m), 'opis': _o}",
   "pulapki": [
    {
     "uwaga": "<code>m.shape()</code> → TypeError: 'tuple' object is not callable. An attribute is read without parentheses."
    },
    {
     "etykieta": "(3,) vs (1, 3) vs (3, 1)",
     "uwaga": "[[1, 2, 3]] has the shape (1, 3) — a table with one row, not a vector (3,). sklearn and broadcasting treat them differently."
    },
    {
     "etykieta": "shape[1] of a vector",
     "uwaga": "A 1D vector has the shape (3,) — <code>shape[1]</code> → IndexError: tuple index out of range."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "df.shape in pandas"
   ]
  ]
 },
 "metoda-struktura-i-atrybuty-danych-2": {
  "regula": ".ndim gives how many dimensions (axes) an array has: 1 = a sequence of numbers, 2 = a table, 3 = e.g. a stack of tables.",
  "na_tabeli": "X.ndim  # 2 = table",
  "sterowanie": {
   "dane": "_o = f'ndim = <b>{x.ndim}</b> (shape {x.shape}). '\n_o += {0: 'Zero axes — a single number \"in an array\" (a scalar).', 1: 'One axis — an ordinary sequence of numbers.', 2: 'Two axes — a table (rows × columns).', 3: 'Three axes — e.g. an image: height × width × colours.'}[x.ndim]\nif x.ndim == 2 and 1 in x.shape: _o += ' It looks like one sequence, but a bracket inside a bracket makes it a table.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "uwaga": "One row in double brackets is already 2 dimensions (shape (1, 3)) — not a vector."
    },
    {
     "uwaga": "A single number can be an array too — 0 dimensions, shape (). <code>len()</code> on it → TypeError."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "np.newaxis (adds an axis)"
   ],
   [
    null,
    ".ravel (to 1D)"
   ]
  ],
  "sens": "Use it to check data when a function complains about the number of dimensions. sklearn models want a table <code>X</code> with <code>ndim</code> equal to 2, and <code>y</code> usually with 1."
 },
 "metoda-struktura-i-atrybuty-danych-3": {
  "_nazwy": {
   "udzial": "share"
  },
  "regula": ".size gives the total number of elements of an array — all cells, regardless of the shape.",
  "na_tabeli": "X.size  # how many numbers in total",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data"
    },
    {
     "etykieta": "denominator"
    }
   ],
   "dane": "if m.size == 0:\n    _o = 'An empty array: size 0 → the division 0 / 0 gives <b>nan</b> (only a warning, no error). Check <code>if m.size:</code> before computing shares.'\nelif r'''{MIAN}''' == 'len(m)' and m.ndim == 2:\n    _o = f'<span class=\"zle\">Share {udzial:.2f} = {udzial:.0%}?!</span> <code>len(m)</code> = {len(m)} is only the number of <b>rows</b>, but there are {m.size} cells. Denominator: <code>m.size</code>.'\nelse:\n    _o = f'{(m > 100).sum()} of {m.size} cells &gt; 100 → share <b>{udzial:.0%}</b>. size = {\" × \".join(map(str, m.shape))} = {m.size}' + (f', but len = {len(m)} (rows only).' if m.ndim == 2 else '.')\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "len instead of size",
     "uwaga": "In a 2×3 array <code>len</code> gives 2 (rows), while <code>size</code> gives 6. A share computed with len comes out as 150%."
    },
    {
     "etykieta": "empty array",
     "uwaga": "size = 0 → 0 / 0 = nan (NumPy only warns). A \"nan\" in a report usually means that the filter left nothing."
    }
   ]
  },
  "sens": "It is useful for computing a share of the whole array, e.g. what part of the cells is missing. It also shows at once whether anything is left after filtering."
 },
 "metoda-struktura-i-atrybuty-danych-4": {
  "regula": ".dtype tells you the type of the array elements (integers, decimals, True/False, strings) — in an array they all share the same type.",
  "sens": "dtype is a quick test of whether the data loaded correctly: numbers should be int64 or float64, not a text type (&lt;U…) or object.",
  "na_tabeli": "a.dtype",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data"
    }
   ],
   "dane": "_d = str(x.dtype).replace('<', '&lt;'); _kind = x.dtype.kind\n_opis = {'i': 'integers', 'f': 'decimals (float)', 'b': 'True/False', 'U': 'STRINGS', 'O': 'Python objects (a mix)'}.get(_kind, _d)\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + f'dtype <b>{_d}</b> = {_opis}. ' + ('Strings \"1\", \"2\" cannot be summed — first <code>x.astype(float)</code>.' if _kind == 'U' else 'None inside → dtype object and every calculation breaks. Write gaps as <code>np.nan</code>.')\nelse:\n    _o = f'dtype <b>{_d}</b> = {_opis}; sum = {x.sum()}.'\n    if _kind == 'f' and '.' in r'''{D}''' and r'''{D}'''.count('.') == 1 and ',' in r'''{D}''': _o += ' One decimal turned all numbers into float.'\n    if _kind == 'b': _o += ' True counts as 1 — sum = how many True.'\n    if _kind == 'i': _o += ' The default integer type depends on the platform: int64 (Linux/Mac), int32 (browser, Windows in NumPy 1.x).'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "numbers as strings",
     "uwaga": "Data from a file as \"1\", \"2\", \"3\" has dtype &lt;U1 — sum → a TypeError (in older NumPy: UFuncTypeError). First <code>.astype(float)</code>."
    },
    {
     "etykieta": "None inside",
     "uwaga": "One None makes the array dtype object (O): sum → TypeError. Gaps are <code>np.nan</code>."
    },
    {
     "etykieta": "one decimal",
     "uwaga": "One number 3.5 changes the type of the whole array to float64."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    ".dtypes in pandas"
   ]
  ]
 },
 "metoda-numpy-dodatkowe-funkcje-14": {
  "regula": "arr.nbytes tells you how many bytes of memory the array data takes (number of elements × bytes per element).",
  "sens": "In the example the same thousand numbers take 8000 bytes as int64 and 1000 as int8 — with millions of rows that is a difference of megabytes.",
  "na_tabeli": "X.nbytes / 1e6  # MB",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "type"
    },
    {
     "etykieta": "value"
    }
   ],
   "dane": "_zak = {'int8': '−128…127', 'int16': '−32 768…32 767', 'int32': '±2.1 bn', 'int64': '±9.2·10¹⁸', 'float32': '~7 digits', 'float64': '~16 digits'}['{T}']\n_o = f'{a.itemsize} B × {a.size} = <b>{a.nbytes} B</b>. Range of {T}: {_zak}.'\n_war = a[0].item()\nif '{T}'.startswith('int') and float(_war) != float({V}):\n    _o = f'<span class=\"zle\">{V} → {_war}!</span> ' + ('The decimal was truncated to an integer.' if _war == int({V}) else f'{V} does not fit in {T} ({_zak}) — the number \"wrapped around\" with no warning.') + f' Memory: {a.nbytes} B.'\n_rys = {'slupki': [[t, b * 1000] for t, b in [('int8', 1), ('int16', 2), ('int32', 4), ('int64', 8)]] if '{T}'.startswith('int') else [['float32', 4000], ['float64', 8000]], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "int8 and 200",
     "uwaga": "int8 holds −128…127: 200 turns into −56, with no error and no warning. Saving memory costs range."
    },
    {
     "etykieta": "int and 3.7",
     "uwaga": "An integer type truncates the decimal: 3.7 → 3."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "memory_usage in pandas"
   ]
  ]
 },
 "metoda-struktura-i-atrybuty-danych-5": {
  "regula": ".T flips a table: rows become columns and columns become rows (transposition).",
  "na_tabeli": "X.T",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "operation"
    }
   ],
   "dane": "_s2 = lambda a: [list(map(str, a.tolist()))] if a.ndim == 1 else [list(map(str, r)) for r in a.tolist()] if a.ndim == 2 else [[str(a.tolist())]]\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>.T</code> is an attribute — no parentheses. (The function is <code>m.transpose()</code>.)'\n    _rys = {'dane': _s2(m), 'opis': _o}\nelse:\n    _w = m{OP}\n    if m.ndim == 1 and r'''{OP}''' == '.T':\n        _o = f'A 1D vector has no \"vertical\" or \"horizontal\" — <code>.T</code> changes nothing: {m.shape} → {_w.shape}. A column: <code>m.reshape(-1, 1)</code>.'\n    else:\n        _o = f'{m.shape} → <b>{_w.shape}</b>: ' + ('rows became columns.' if r'''{OP}''' == '.T' else 'the vector turned into a column (n, 1).')\n    _rys = {'dane': _s2(_w), 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "1D vector",
     "uwaga": "For a vector (3,) <code>.T</code> returns the same (3,). A column comes from <code>reshape(-1, 1)</code> or <code>[:, np.newaxis]</code>."
    },
    {
     "uwaga": "<code>m.T()</code> → TypeError: 'numpy.ndarray' object is not callable."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "A @ B (shapes)"
   ],
   [
    null,
    "df.T in pandas"
   ]
  ],
  "sens": "Use it when data lies \"on its side\", e.g. features are in rows and the model wants them in columns. It is also needed in matrix multiplication, e.g. <code>X.T @ X</code>."
 },
 "lex-np-k-typy": {
  "title": "Element type",
  "intro": "<p>Every array has one element type. It decides how much memory the array takes and which numbers fit in it.</p>"
 },
 "metoda-np-astype": {
  "nazwa": "array.astype(type)",
  "regula": "astype returns a copy of the array with the elements converted to another type (strings → numbers, fractions → integers…).",
  "na_tabeli": "a = a.astype(float)",
  "opis": "<p>argument — the target type: <code>int</code>, <code>float</code>, <code>str</code>, <code>bool</code> or a NumPy type (<code>np.int8</code>…).</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "type"
    }
   ],
   "dane": "_d, _t = r'''{D}''', '{T}'\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('the string \"4.5\" is not an integer — first <code>.astype(float)</code>, then int if needed.' if 'int' in _blad else 'the string \"abc\" is not a number. Clean the data (or use <code>pd.to_numeric(…, errors=\"coerce\")</code>).')\nelse:\n    _w = x.astype({T})\n    if _t == 'int' and '.' in _d and '\"' not in _d:\n        _o = 'Fractions <b>truncated</b> towards zero: 2.9 → 2, −1.7 → −1. Rounding: first <code>np.round</code>, then astype(int).'\n    elif _t == 'bool':\n        _o = 'To bool: 0 (and an empty string) → False, everything else → True.'\n    elif _t == 'str':\n        _o = 'Numbers as strings — they look the same, but you can no longer compute with them.'\n    else:\n        _o = f'A new array of type <b>{_w.dtype}</b>. The original is unchanged — you have to assign the result: <code>x = x.astype(…)</code>.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "fractions → int",
     "uwaga": "astype(int) truncates, it does not round: 2.9 → 2, −1.7 → −1."
    },
    {
     "etykieta": "\"4.5\" → int",
     "uwaga": "A string with a dot will not go straight to int → ValueError. First float."
    },
    {
     "etykieta": "\"abc\"",
     "uwaga": "A string that is not a number → ValueError: could not convert string to float."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "astype in pandas"
   ]
  ]
 },
 "metoda-np-typy-liczbowe": {
  "regula": "NumPy number types (uint8, int16, int64, float32, float64…) say how many bits each number has — this decides the range, the precision and the memory used.",
  "sens": "Why: with millions of numbers (image pixels, big tables) a smaller type saves a lot of memory — at the cost of range and precision. Day to day you stay with the default int64 and float64.",
  "na_tabeli": "X = X.astype(np.float32)  # half the memory",
  "opis": "<p><code>dtype=np.uint8</code> — 0…255; <code>int8</code> — −128…127; <code>int64</code> — the default integer; <code>float32</code> — about 7 digits; <code>float64</code> — about 16 digits (the default).</p><p><code>np.uint8</code> — numbers 0–255 without a sign (this is how image pixels are stored; 250 + 10 \"wraps around\" to 4); <code>np.int16</code> — up to ±32 767.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "type"
    },
    {
     "etykieta": "operation"
    },
    {
     "etykieta": "number"
    }
   ],
   "dane": "_w = x {OP} {DOD}; _p = (np.array([250, 5]) {OP} {DOD}).tolist()\nif _w.tolist() != _p:\n    _o = f'<span class=\"zle\">{_p} → {_w.tolist()}</span>: {T} holds only 0…255 — the result \"wrapped around\" like an odometer, with no warning. Before computing: <code>x.astype(int)</code>.'\nelse:\n    _o = f'Result {_w.tolist()} — it fits in {T}. Type: {_w.dtype}, {_w.itemsize} B per number.'\n_rys = {'rzedy': [{'etykieta': 'x {OP} {DOD}', 'komorki': _w.tolist(), 'zle': [i for i in range(2) if _w.tolist()[i] != _p[i]]}, {'etykieta': 'actually', 'komorki': _p}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "250 + 10 in uint8",
     "uwaga": "uint8 (image pixels) holds 0…255: 250 + 10 = 4. No error and no warning."
    },
    {
     "etykieta": "5 − 10 in uint8",
     "uwaga": "Unsigned numbers have no minus: 5 − 10 = 251."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "choosing a dtype for memory"
   ],
   [
    null,
    "np.datetime64 — dates in NumPy"
   ]
  ]
 },
 "metoda-np-datetime64": {
  "_nazwy": {
   "daty": "dates",
   "odstep": "gap",
   "odstęp": "gap"
  },
  "regula": "np.datetime64 is a date in a NumPy array, and np.timedelta64 — a time span.",
  "sens": "Dates can then be subtracted (result: a number of days), compared and shifted by days or weeks just like ordinary numbers. The unit goes in brackets: <code>[D]</code> days, <code>[W]</code> weeks, <code>[M]</code> months, <code>[h]</code> hours, <code>[s]</code> seconds. The difference of two dates is a <code>timedelta64</code>; the number of days as a plain number: <code>gap / np.timedelta64(1, \"D\")</code> or <code>.astype(int)</code>. In pandas a date column has exactly the type <code>datetime64[ns]</code> — the same family.",
  "na_tabeli": "dates = np.array(date_list, dtype=\"datetime64[D]\")",
  "opis": "<p><code>np.array([...], dtype=\"datetime64[D]\")</code> — an array of dates; <code>np.datetime64(\"2024-03-01\")</code> — one date; <code>np.timedelta64(7, \"D\")</code> — 7 days; <code>np.busday_count(start, end)</code> — working days.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "type"
    },
    {
     "etykieta": "add 7 ×",
     "opcje": [
      [
       "days (D)"
      ],
      [
       "weeks (W)"
      ],
      [
       "months (M)"
      ]
     ]
    }
   ],
   "dane": "_T = {\"Cannot cast ufunc 'add'\": 'months and days do not mix (a month has 28–31 days) — NumPy will not add months to a daily date nor days to a monthly date. In pandas: pd.DateOffset(months=1).', 'nonlinear': 'months and days do not mix (a month has 28–31 days).', \"ufunc 'subtract'\": 'these are strings, not dates — add dtype=\"datetime64[D]\" or use pd.to_datetime.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _od = [int(x) for x in odstep.astype(int)]\n    _jedn = 'days' if 'D' in '''{T}''' else 'months'\n    _o = f'Gaps between the dates: {_od} {_jedn}. Dates after the shift: {[str(x) for x in daty + np.timedelta64(7, \"{K}\")]}.'\n    if '[M]' in '''{T}''': _o = f'<span class=\"zle\">The days are gone</span> — the dates are only months {[str(x) for x in daty]}, gap {_od} month(s).'\n    _rys = {'rzedy': [{'etykieta': 'date', 'komorki': [str(x) for x in daty]}, {'etykieta': 'odstęp', 'komorki': [''] + [str(x) for x in _od]}], 'opis': _o, 'porownaj': {'gap 1': _od[0], 'gap 2': _od[1]}}",
   "pulapki": [
    {
     "etykieta": "unit M (months)",
     "uwaga": "<code>datetime64[M]</code> stores only the year and month — the days are lost (31 January becomes \"2024-01\"), and the gap is counted in months. To work with days: <code>[D]</code>."
    },
    {
     "etykieta": "+1 month to a daily date",
     "uwaga": "A month has a varying length, so NumPy will not add <code>timedelta64(…, \"M\")</code> to a date with a day → TypeError. In pandas: <code>+ pd.DateOffset(months=1)</code>."
    },
    {
     "etykieta": "dates as text",
     "uwaga": "Without a type, dates are plain strings — subtracting strings ends in an error. Convert first: <code>dtype=\"datetime64[D]\"</code> or <code>pd.to_datetime</code>."
    }
   ]
  },
  "dalej": [
   [
    null,
    "pd.to_datetime (in pandas)"
   ],
   [
    null,
    ".dt — year, month, day of the week"
   ],
   [
    null,
    "datetime / timedelta (plain Python)"
   ],
   [
    null,
    "NumPy number types"
   ],
   [
    null,
    "date and time"
   ]
  ]
 },
 "lex-np-k-stale": {
  "title": "Special constants",
  "intro": "<p>Ready-made NumPy values: missing data, infinity and mathematical constants.</p>"
 },
 "metoda-np-nan": {
  "regula": "np.nan is the \"not a number\" marker — an empty cell in numeric data; every operation with nan gives nan.",
  "sens": "In data nan is a gap — a measurement that does not exist. Before you compute statistics, you decide: skip the missing values (<code>np.nanmean</code>) or fill them in.",
  "na_tabeli": "a[a < 0] = np.nan  # bad readings as missing",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "operation"
    }
   ],
   "dane": "_op = r'''{OP}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'nan is a float — you cannot put it into an array of integers. First <code>.astype(float)</code>.'\n    _rys = {'bez_rysunku': True, 'opis': _o}\nelse:\n    _o = {'np.nanmean(t)': 'nanmean skips the missing values: (21 + 23) / 2 = <b>22.0</b>.',\n          'np.mean(t)': 'The ordinary mean \"catches\" the gap: the result is <b>nan</b>. Skipping missing values: <code>np.nanmean</code>.',\n          't == np.nan': '<span class=\"zle\">All False</span> — nan is not equal to anything, not even itself. Look for missing values with <code>np.isnan(t)</code>.',\n          'np.isnan(t)': 'This is how you detect missing values: True where there is nan. <code>np.isnan(t).sum()</code> = how many are missing.',\n          't.max()': 'max with nan → <b>nan</b>. Safe: <code>np.nanmax(t)</code>.'}.get(_op, '')\n    _rys = {'rzedy': [{'etykieta': 't', 'komorki': ['nan' if v != v else v for v in t.tolist()], 'zle': [1]}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "ordinary mean",
     "uwaga": "<code>np.mean</code> with one nan gives nan — one gap \"infects\" the whole result."
    },
    {
     "etykieta": "== np.nan",
     "uwaga": "<code>np.nan == np.nan</code> is False, so <code>t == np.nan</code> finds no gap at all. Only <code>np.isnan</code>."
    },
    {
     "etykieta": "nan into an int array",
     "uwaga": "ValueError: cannot convert float NaN to integer — an array with gaps must be float."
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
 "metoda-np-inf": {
  "_nazwy": {
   "ceny": "prices",
   "sztuki": "units",
   "za_sztuke": "per_unit",
   "cena": "price"
  },
  "regula": "np.inf is infinity (−np.inf — minus infinity): larger (smaller) than any number; in NumPy it appears e.g. from division by zero.",
  "na_tabeli": "a[np.isinf(a)] = np.nan",
  "inne_kody": [
   {
    "opis": "another example — adds: inf"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "units"
    },
    {
     "etykieta": "then"
    }
   ],
   "dane": "_nf = int((~np.isfinite(za_sztuke)).sum()); _op = r'''{OP}'''\n_w = eval(_op)\nif not _nf:\n    _o = f'No zeros in the denominator: result = {round(float(_w), 2)}.'\nelif 'isfinite' in _op:\n    _o = f'Filtered out {_nf} × inf — the mean of the rest = <b>{round(float(_w), 2)}</b>.'\nelse:\n    _o = f'<span class=\"zle\">Division by 0 in NumPy does not stop the program</span> — it gives inf (with a warning in the console), and the {\"mean\" if \"mean\" in _op else \"max\"} with inf is <b>inf</b>. Filter it out: <code>za_sztuke[np.isfinite(za_sztuke)]</code>.'\n_rys = {'rzedy': [{'etykieta': 'za_sztuke', 'komorki': [str(round(v, 2)) for v in za_sztuke.tolist()], 'zle': [i for i, v in enumerate(za_sztuke.tolist()) if v != v or abs(v) == float('inf')]}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "zero in the denominator",
     "uwaga": "30 / 0 in NumPy → inf (only a warning), and the mean of the whole → inf. Plain Python would raise ZeroDivisionError at 30 / 0."
    },
    {
     "etykieta": "max with inf",
     "uwaga": "The largest value is inf — every ranking and chart breaks. Look for them: <code>np.isinf</code> / <code>np.isfinite</code>."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "dividing arrays"
   ]
  ],
  "sens": "It is useful as a starting value when searching for a minimum (<code>best = np.inf</code>), because any number beats it. In data you usually turn it into a missing value before computing a mean."
 },
 "metoda-np-pi": {
  "regula": "np.pi (≈ 3.14159) and np.e (≈ 2.71828) are ready-made mathematical constants — plain floats, without parentheses.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "expression"
    }
   ],
   "dane": "_op = r'''{OP}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('np.pi is a number, not a function — no parentheses.' if 'callable' in _blad else 'letter case: <code>np.pi</code>, not <code>np.PI</code>.')\nelse:\n    _w = eval(_op)\n    _o = {'2 * np.pi * 2': 'The circumference of a circle with radius 2: 2πr ≈ 12.57.', 'np.e': 'e ≈ 2.718 — the base of <code>np.exp</code> and <code>np.log</code>.',\n          'np.sin(np.pi)': f'<span class=\"zle\">Not 0, but {_w:.3g}</span> — π in a computer is rounded, so sin(π) comes out \"almost zero\". Compare with <code>np.isclose(x, 0)</code>.',\n          'np.isclose(np.sin(np.pi), 0)': 'isclose: \"equal up to tiny errors\" → True.'}.get(_op, '')\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "np.pi()",
     "uwaga": "The constant is a number: <code>np.pi()</code> → TypeError: 'float' object is not callable."
    },
    {
     "etykieta": "sin(π) ≠ 0",
     "uwaga": "<code>np.sin(np.pi)</code> = 1.22e-16, not 0. Fractions in a computer are approximate — <code>==</code> fails, <code>np.isclose</code> does not."
    },
    {
     "etykieta": "np.PI",
     "uwaga": "AttributeError — constant names are lowercase."
    }
   ]
  },
  "sens": "<code>np.pi</code> is useful for circles, angles and waves, e.g. when encoding the hour as a cycle with a sine. <code>np.e</code> is the base of the natural logarithm; for powers use <code>np.exp</code>."
 },
 "indeksowanie-i-slicing-tablic": {
  "title": "Selecting elements",
  "intro": "<p>An element, a range, a list of positions or a condition — four ways to select part of an array.</p>"
 },
 "metoda-indeksowanie-i-slicing-tablic-1": {
  "nazwa": "2D indexing  [row, column]",
  "regula": "array[row, column] selects one cell of a 2D array (like coordinates in a spreadsheet); a colon in place of a number means \"all\" — a whole row or a whole column.",
  "sens": "<p>In a data table a row is one observation (e.g. a student), a column — one feature for everyone (e.g. a subject): <code>X[0]</code> is the first row, <code>X[:, 0]</code> — the first column. Change a row → only that observation's prediction changes; change a column → everyone's predictions change (by the change × the weight of that feature). Make changes on a copy (<code>.copy()</code>), otherwise you change the original.</p>",
  "na_tabeli": "X[0, 2]  # row 0, column 2",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "row"
    },
    {
     "etykieta": "column"
    }
   ],
   "dane": "_w, _k = '{W}', '{K}'\n_M = np.arange(12).reshape(3, 4)\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'X has rows 0–2 and columns 0–3. The last row is 2 (or −1), the last column 3 (or −1).'\n    _rys = {'dane': X.tolist(), 'etw': ['r0 / −3', 'r1 / −2', 'r2 / −1'], 'etk': ['c0 / −4', 'c1 / −3', 'c2 / −2', 'c3 / −1'], 'opis': _o}\nelse:\n    _sel = np.asarray(_M[{W}, {K}]).ravel().tolist()\n    _w2 = X[{W}, {K}]\n    if np.ndim(_w2) == 0:\n        _o = f'Row {_w}, column {_k} → one number <b>{_w2}</b>. The row first, the column after the comma.'\n        if '-' in _w + _k: _o += ' Negative ones count from the end: −1 = the last.'\n    elif _k == '[2]':\n        _o = f'<code>X[:, [2]]</code> → shape <b>{_w2.shape}</b>: a 2D column (this is what sklearn wants as X). <code>X[:, 2]</code> would give a vector (3,).'\n    else:\n        _o = ('\":\" = all. ' if ':' in _w + _k else '') + f'Result: {_w2.tolist()}, shape <b>{_w2.shape}</b>' + (' — a 1D vector, even if it is a column.' if _w2.ndim == 1 and _w == ':' else '.')\n    _rys = {'dane': X.tolist(), 'podswietl': [[i // 4, i % 4] for i in _sel], 'etw': ['r0 / −3', 'r1 / −2', 'r2 / −1'], 'etk': ['c0 / −4', 'c1 / −3', 'c2 / −2', 'c3 / −1'], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "row 3",
     "uwaga": "There are only rows 0, 1, 2 → IndexError: index 3 is out of bounds for axis 0 with size 3."
    },
    {
     "etykieta": "X[:, 2] vs X[:, [2]]",
     "uwaga": "<code>X[:, 2]</code> is a vector (3,), and <code>X[:, [2]]</code> — a column (3, 1). sklearn wants the latter as X."
    },
    {
     "etykieta": "negative",
     "uwaga": "<code>X[-1, -1]</code> = the bottom right corner (120). No error — it is easy to miss that −1 is the last."
    }
   ]
  },
  "dalej": [
   [
    null,
    "2D slicing"
   ],
   [
    null,
    "array[condition]"
   ],
   [
    null,
    "list of lists m[r][c]"
   ],
   [
    null,
    "iloc in pandas"
   ]
  ]
 },
 "metoda-indeksowanie-i-slicing-tablic-2": {
  "nazwa": "2D slicing  [a:b, c:d]",
  "regula": "array[a:b, c:d] cuts out a rectangle: rows from a to b and columns from c to d — the ends b and d are NOT included.",
  "na_tabeli": "X[:100, 1:3]",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "a (row from)",
     "opcje": [
      [
       "(empty)"
      ]
     ]
    },
    {
     "etykieta": "b (row to)",
     "opcje": [
      [
       "(empty)"
      ]
     ]
    },
    {
     "etykieta": "c (column from)",
     "opcje": [
      [
       "(empty)"
      ]
     ]
    },
    {
     "etykieta": "d (column to)",
     "opcje": [
      [
       "(empty)"
      ]
     ]
    }
   ],
   "dane": "_M = np.arange(25).reshape(5, 5)\n_sel = _M[{A}:{B}, {C}:{E}].ravel().tolist()\n_w = d[{A}:{B}, {C}:{E}]\nif _w.size == 0:\n    _o = f'Empty (shape {_w.shape}), <b>no error</b>: the start is after the end. Rows a:b need a &lt; b.'\nelse:\n    _a, _b, _c, _e = '{A}' or '0', '{B}' or '5', '{C}' or '0', '{E}' or '5'\n    _o = f'A rectangle <b>{_w.shape[0]}×{_w.shape[1]}</b>: rows {_a}:{_b}, columns {_c}:{_e} — the start is included, the end is <b>not</b>.'\n    if '{B}' == '100': _o += ' The end 100 is beyond the array — NumPy silently trims it to 5.'\n_rys = {'dane': d.tolist(), 'podswietl': [[i // 5, i % 5] for i in _sel], 'etw': [str(i) for i in range(5)], 'etk': [str(j) for j in range(5)], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "the end is not included",
     "uwaga": "<code>d[1:3, …]</code> is rows 1 and 2 — without 3. The number of rows = b − a."
    },
    {
     "etykieta": "too far",
     "uwaga": "<code>d[1:100, …]</code> raises no error — the slice is trimmed to the end of the array."
    },
    {
     "etykieta": "a > b",
     "uwaga": "<code>d[4:1, …]</code> → an empty array (0 rows), no error."
    }
   ]
  },
  "dalej": [
   [
    null,
    "[row, column]"
   ],
   [
    null,
    "a slice is a view"
   ],
   [
    null,
    "[start:stop] on text"
   ],
   [
    null,
    "iloc in pandas"
   ]
  ],
  "sens": "Use it to preview and select part of the data: the first 100 rows, only two features, a piece of an image. A bare colon <code>:</code> means \"all\"."
 },
 "metoda-np-fancy": {
  "_nazwy": {
   "imiona": "names"
  },
  "regula": "A list of numbers in brackets (array[[3, 0, 3]]) selects the given elements in the given order, also with repeats — this is \"fancy indexing\".",
  "sens": "Why: you take elements in any computed order — e.g. the top 3 by the numbers from <code>np.argsort</code>.",
  "na_tabeli": "a[[0, 5, 9]]",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "in brackets"
    }
   ],
   "dane": "if _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('one bracket with a comma is [row, column] — but the array is 1D. A list of numbers needs TWO brackets: <code>imiona[[3, 0]]</code>.' if 'too many' in _blad else 'imiona has positions 0–3; 4 does not exist (−1 is the last).')\n    _rys = {'rzedy': [{'etykieta': 'imiona', 'komorki': imiona.tolist(), 'indeksy': True}], 'opis': _o}\nelse:\n    _i = np.atleast_1d(np.arange(4)[{IDX}]).tolist(); _w = imiona[{IDX}]\n    _o = f'Selected positions {_i} → {np.atleast_1d(_w).tolist()}. The order of the result = the order in the list' + (', repeats allowed.' if len(set(_i)) < len(_i) else '.')\n    _rys = {'rzedy': [{'etykieta': 'imiona', 'komorki': imiona.tolist(), 'indeksy': True, 'podswietl': _i}, {'etykieta': 'result', 'komorki': np.atleast_1d(_w).tolist()}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "one bracket",
     "uwaga": "<code>imiona[3, 0]</code> is NOT a list — it is [row, column] → IndexError: too many indices. A list: <code>imiona[[3, 0]]</code>."
    },
    {
     "etykieta": "number too far",
     "uwaga": "Position 4 does not exist → IndexError: index 4 is out of bounds."
    }
   ]
  },
  "dalej": [
   [
    null,
    "np.argsort (ranking)"
   ],
   [
    null,
    "A[i, j] in pairs"
   ],
   [
    null,
    "array[condition]"
   ],
   [
    null,
    "rng.choice (random numbers)"
   ]
  ]
 },
 "metoda-np-pary-ij": {
  "nazwa": "A[i, j]  (cells in pairs)",
  "regula": "Two lists of numbers in brackets (A[i, j]) select specific cells in PAIRS: (i[0], j[0]), (i[1], j[1])… — the result is a flat list of values, not a rectangle.",
  "sens": "In the example you get three numbers from a similarity matrix — each pair of features once. The numbers i, j usually come from <code>np.triu_indices</code>.",
  "na_tabeli": "X[np.arange(len(X)), k]  # in each row the column from k",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "selection"
    }
   ],
   "dane": "_ost = r'''{WYB}'''.split('\\n')[-1]\n_M = np.arange(16).reshape(4, 4)\n_sel = np.asarray(eval(_ost.replace('A[', '_M['))).ravel().tolist()\n_w = eval(_ost)\n_o = {'A[i, j]': f'triu_indices gave the pairs (i, j) above the diagonal — <b>{len(_sel)}</b> values as a flat list (each pair of features once).',\n      'A[[0, 1], [1, 3]]': '<b>Pairs</b>, not a rectangle: (0, 1) and (1, 3) → 2 numbers. A rectangle from the selected ones: <code>A[np.ix_([0, 1], [1, 3])]</code>.',\n      'A[0:2, 1:3]': 'A colon = a range → a 2×2 rectangle (4 cells).',\n      'A[[0, 1]]': 'One list → whole rows 0 and 1.',\n      'A[np.ix_([0, 1], [1, 3])]': 'np.ix_ makes a rectangle out of two lists: rows {0, 1} × columns {1, 3} → 2×2.'}[_ost]\n_rys = {'dane': A.tolist(), 'podswietl': [[v // 4, v % 4] for v in _sel], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "pairs, not a rectangle",
     "uwaga": "<code>A[[0, 1], [1, 3]]</code> gives 2 numbers (cells (0,1) and (1,3)), not 4. If you wanted a rectangle, you need <code>np.ix_</code>."
    },
    {
     "etykieta": "one list = rows",
     "uwaga": "<code>A[[0, 1]]</code> selects whole rows, not cells."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "2D slicing"
   ],
   [
    null,
    "pairs of correlated features"
   ]
  ]
 },
 "metoda-indeksowanie-i-slicing-tablic-4": {
  "_nazwy": {
   "ceny": "prices",
   "maska": "mask"
  },
  "nazwa": "array[condition]",
  "regula": "array[condition] keeps only the elements for which the condition is true — filtering with a True/False mask.",
  "na_tabeli": "a[a > 100]",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "mask"
    }
   ],
   "dane": "if _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('on arrays you write <code>&amp;</code> instead of <code>and</code>, with each condition in parentheses.' if 'ambiguous' in _blad else 'maska has 3 values, but ceny has 6 — they must be the same length.')\n    _rys = {'rzedy': [{'etykieta': 'ceny', 'komorki': ceny.tolist()}], 'opis': _o}\nelse:\n    _m = np.asarray(maska); _w = ceny[_m]\n    _o = f'The mask let through <b>{len(_w)}</b> of {len(ceny)}: {_w.tolist()}.' if len(_w) else 'No element meets the condition → <b>an empty array</b>, no error. Check the condition (== on fractions and exact amounts can be treacherous).'\n    _rys = {'rzedy': [{'etykieta': 'ceny', 'komorki': ceny.tolist(), 'podswietl': [i for i, v in enumerate(_m.tolist()) if v]}, {'etykieta': 'maska', 'komorki': ['T' if v else 'F' for v in _m.tolist()]}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "and instead of &",
     "uwaga": "<code>and</code> does not work on arrays → ValueError: The truth value of an array … is ambiguous. Write <code>(a) &amp; (b)</code>."
    },
    {
     "etykieta": "nothing matches",
     "uwaga": "<code>ceny == 100</code> → an empty array [] with no error. Its mean is nan."
    },
    {
     "etykieta": "a mask of another length",
     "uwaga": "The mask must have as many values as there are elements → IndexError: boolean index did not match."
    }
   ]
  },
  "dalej": [
   [
    null,
    "array > threshold (mask)"
   ],
   [
    null,
    "mask1 & mask2"
   ],
   null,
   [
    null,
    "df[mask] in pandas"
   ]
  ],
  "sens": "It is the basic way to select data without a loop: only large sales, only valid measurements. You can use a mask from one array on another, e.g. <code>X[y == 1]</code>."
 },
 "lex-np-k-widok-kopia": {
  "title": "View and copy",
  "intro": "<p>A slice of an array does not copy the data. It is worth knowing when a change \"leaks\" into the original.</p>"
 },
 "metoda-indeksowanie-i-slicing-tablic-3": {
  "_nazwy": {
   "czesc": "part"
  },
  "nazwa": "a slice is a view",
  "regula": "A slice of a NumPy array is a view — a \"window\" onto the same data; a change in the slice changes the original array.",
  "sens": "This saves memory with big arrays, but it can be treacherous: you \"fix\" a slice and break the source data. When you want to work separately — add <code>.copy()</code>.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "a",
     "opcje": [
      [
       "NumPy array"
      ],
      [
       "Python list"
      ]
     ]
    },
    {
     "etykieta": "part ="
    }
   ],
   "dane": "_lista = isinstance(a, list)\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'a plain Python list does not know selection by a list of numbers — only a NumPy array can do that.'\n    _rys = {'rzedy': [{'etykieta': 'a', 'komorki': list(a)}], 'opis': _o}\nelse:\n    _zm = list(a)[1] == 999\n    _wyb = r'''{WYB}'''\n    if _zm:\n        _o = '<span class=\"zle\">The original changed!</span> A slice of a NumPy array is a <b>view</b> — a window onto the same data. A copy: <code>.copy()</code>.'\n    elif _lista and _wyb == 'a[1:4]':\n        _o = 'Python list: a slice is a <b>copy</b> — the original is untouched. In NumPy it would be the other way round!'\n    elif _wyb.startswith('a[['):\n        _o = 'A list of numbers (fancy indexing) always makes a <b>copy</b> — the original is unchanged.'\n    else:\n        _o = '<code>.copy()</code> — an independent copy, the original is unchanged.'\n    _rys = {'rzedy': [{'etykieta': 'a after the change', 'komorki': list(a), 'zle': [1] if _zm else []}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "Python list",
     "uwaga": "In lists a slice is a COPY — the same code on a list does not change the original. The habit from lists fails in NumPy."
    },
    {
     "etykieta": "list of numbers = copy",
     "uwaga": "<code>a[[1, 2, 3]]</code> selects the same elements, but makes a copy — the change does not get back to a."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "2D slicing"
   ],
   null,
   [
    null,
    "copy vs modification"
   ]
  ]
 },
 "metoda-numpy-dodatkowe-funkcje-13": {
  "regula": ".copy() makes an independent copy of the array — changes in the copy do not touch the original (and vice versa).",
  "na_tabeli": "b = a.copy()",
  "sterowanie": {
   "dane": "_b = r'''{B}'''\nif a[0] == 100:\n    _o = {'a': '<code>b = a</code> is a second <b>name</b> for the same array — changing b changes a.', 'a[:]': '<span class=\"zle\">a[:] in NumPy is a view, not a copy</span> (in Python lists it would be a copy).'}.get(_b, '')\nelse:\n    _o = f'<code>{_b}</code> — a new, independent array. The original is unchanged.'\n_rys = {'rzedy': [{'etykieta': 'a after the change', 'komorki': a.tolist(), 'zle': [0] if a[0] == 100 else []}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "b = a",
     "uwaga": "Assignment does not copy — both names point to the same array."
    },
    {
     "etykieta": "a[:]",
     "uwaga": "In Python lists <code>a[:]</code> is a copy, in NumPy — a view: changing b changes a."
    }
   ]
  },
  "dalej": [
   [
    null,
    "a slice is a view"
   ],
   null,
   null,
   [
    null,
    "copy vs modification"
   ]
  ],
  "sens": "Use it when you want to change something as a trial and have something to go back to, e.g. before putting zeros in place of wrong measurements."
 },
 "zmiana-ksztaltu-tablicy": {
  "title": "Changing the shape",
  "intro": "<p>The same elements in a different layout: rows × columns, flattened to 1D or with an extra dimension.</p>"
 },
 "metoda-zmiana-ksztaltu-tablicy-1": {
  "_nazwy": {
   "liczby": "numbers"
  },
  "nazwa": ".reshape(rows, columns)",
  "regula": ".reshape lays out the same elements in a new shape (e.g. 12 numbers into 3 rows × 4 columns), filling them row by row; the number of elements must match.",
  "sens": "Why: data often comes as one long list, while the analysis wants a table — e.g. 12 monthly sales as 4 quarters × 3 months.",
  "na_tabeli": "X = a.reshape(-1, 1)",
  "opis": "<p>arguments — the new shape (rows, columns); <code>-1</code> in one place = \"work it out yourself\".</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "shape"
    }
   ],
   "dane": "_s2 = lambda a: [list(map(str, a.tolist()))] if a.ndim == 1 else [list(map(str, r)) for r in a.tolist()] if a.ndim == 2 else [[str(a.tolist())]]\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('only one dimension can be −1 (NumPy works out one, not two).' if 'one unknown' in _blad else '12 numbers cannot be laid out in the shape (' + '{SH}' + ') — the product of the dimensions must be 12.')\n    _rys = {'dane': _s2(liczby), 'opis': _o}\nelse:\n    _w = liczby.reshape({SH})\n    _o = f'Shape <b>{_w.shape}</b> — the same 12 numbers, filled row by row.'\n    if '-1' in '{SH}': _o += ' −1 = \"work it out\": 12 / ' + str([d for d in ({SH},) if d != -1][0]) + ' = ' + str([d for d, s in zip(_w.shape, ({SH},)) if s == -1][0]) + '.'\n    if _w.shape[1:] == (1,): _o += ' A column (n, 1) — this is how sklearn wants a single feature X.'\n    _rys = {'dane': _s2(_w), 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "5 × 3 ≠ 12",
     "uwaga": "The product of the dimensions must equal the number of elements → ValueError: cannot reshape array of size 12 into shape (5,3)."
    },
    {
     "etykieta": "-1, 1 → column",
     "uwaga": "<code>reshape(-1, 1)</code> turns a vector into a column (12, 1) — sklearn raises \"Expected 2D array\" if it is missing."
    },
    {
     "etykieta": "−1 twice",
     "uwaga": "NumPy works out only one missing dimension → ValueError: can only specify one unknown dimension."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "X / feature matrix"
   ],
   [
    null,
    "np.expand_dims — add an axis of length 1"
   ]
  ]
 },
 "metoda-zmiana-ksztaltu-tablicy-2": {
  "_nazwy": {
   "plaska": "flat"
  },
  "regula": ".flatten() and .ravel() flatten an array to one dimension (row by row); flatten always makes a copy, ravel — when it can — a view of the original.",
  "na_tabeli": "X.ravel()",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "from what"
    },
    {
     "etykieta": "method"
    }
   ],
   "dane": "_zm = 99 in m\n_z, _met = '{Z}', '{MET}'\nif _zm:\n    _o = '<span class=\"zle\">ravel gave a view</span> — changing the flat array changed the original m. flatten always makes a copy.'\nelif _z == 'm.T':\n    _o = 'The order after transposing: by columns (1, 4, 2, 5…). ' + ('Here ravel had to make a copy (the data are not laid out in order) — m unchanged.' if _met == 'ravel' else 'flatten — a copy, m unchanged.')\nelse:\n    _o = 'flatten — always a copy: row by row, the original m unchanged.'\n_rys = {'dane': m.tolist(), 'podswietl': [[i, j] for i in range(2) for j in range(3) if m[i, j] == 99], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "ravel changes the original",
     "uwaga": "<code>m.ravel()</code> is usually a view — writing 99 also changed m."
    },
    {
     "etykieta": "ravel after .T",
     "uwaga": "<code>m.T.ravel()</code> cannot give a view (a different order in memory) — it makes a copy, m unchanged. Whether ravel changes the original depends on the data layout."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "view vs copy"
   ],
   null,
   [
    null,
    "np.histogram (all values)"
   ]
  ],
  "sens": "Use them when a table or image should become one row of numbers, e.g. before a histogram of all pixels. Take <code>flatten</code> when you will change the result, and <code>ravel</code> for reading only."
 },
 "metoda-np-newaxis": {
  "nazwa": "array[:, np.newaxis]",
  "regula": "np.newaxis in brackets adds a new dimension of length 1 — it turns a vector (n,) into a column (n, 1) or a row (1, n).",
  "sens": "Why: sklearn wants features in a column (n, 1), and broadcasting needs a column so that a number reaches the whole row.",
  "na_tabeli": "X = a[:, np.newaxis]",
  "sterowanie": {
   "dane": "_s2 = lambda a: [list(map(str, a.tolist()))] if a.ndim == 1 else [list(map(str, r)) for r in a.tolist()] if a.ndim == 2 else [[str(a.tolist())]]\n_w = b - a\nif b.shape == (3, 1):\n    _o = f'<span class=\"zle\">Column (3, 1) − vector (3,) → a 3×3 table</span> (broadcasting: everything with everything). Sometimes that is the point (differences of all pairs), sometimes it is a bug.'\nelif b.shape == (1, 3):\n    _o = 'A row (1, 3) — for sklearn this is <b>1 observation with 3 features</b>, not 3 observations. One feature = a column (3, 1).'\nelse:\n    _o = 'The same shape (3,) → pairwise subtraction: all zeros.'\n_rys = {'dane': _s2(_w), 'opis': f'b has shape <b>{b.shape}</b>. ' + _o}",
   "pulapki": [
    {
     "etykieta": "column − vector",
     "uwaga": "(3, 1) − (3,) does not give 3 differences, but a 3×3 table — broadcasting stretches both shapes."
    },
    {
     "etykieta": "a row instead of a column",
     "uwaga": "<code>a[np.newaxis, :]</code> → (1, 3): one observation with three features. A model trained on one feature raises an error."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "column × matrix"
   ],
   null,
   null,
   null
  ]
 },
 "metoda-np-expand-dims": {
  "_nazwy": {
   "obrazek": "image",
   "wiersz": "feature",
   "cech": "row",
   "porcja": "batch",
   "wynik": "result",
   "czyta": "reads",
   "oś": "dim",
   "jako": "as_the",
   "liczbę": "count_of",
   "obrazków": "images",
   "widzi": "sees",
   "każdy": "each",
   "o": "of",
   "kształcie": "size"
  },
  "nazwa": "np.expand_dims(a, axis) / np.squeeze(a) — add or remove an axis of length 1",
  "regula": "np.expand_dims(a, axis=0) adds an axis of length 1 at the given place.",
  "sens": "<p>The shape (28, 28) becomes (1, 28, 28); np.squeeze(a) works the other way — it removes all axes of length 1. Most often: you turn one image or one row into a \"batch with one element\", because model.predict always wants a batch, and you squeeze the result for a one-element batch back into a plain array.</p><p>ML libraries always compute on batches: the first axis is the example number. One image (28, 28) or one feature row (4,) must therefore be \"wrapped\" into a batch with one element: <code>np.expand_dims(a, axis=0)</code> → (1, 28, 28) and (1, 4). The other way, <code>np.squeeze</code> removes axes of length 1: the <code>predict</code> result for one image (1, 10) → (10,), a batch (1, 28, 28, 1) → (28, 28) for <code>plt.imshow</code>.</p><p>Siblings:</p><ul><li><code>a[np.newaxis, ...]</code> / <code>a[None]</code> — the same as axis=0</li><li><code>a[..., np.newaxis]</code> — = axis=-1, the channel for a greyscale image</li><li><code>a.reshape(1, -1)</code> — one row for sklearn</li><li><code>np.squeeze(a, axis=0)</code> — only that axis (safer than all of them)</li><li>Keras / TensorFlow: <code>tf.expand_dims</code>, <code>keras.ops.expand_dims</code>; PyTorch: <code>x.unsqueeze(0)</code> and <code>x.squeeze(0)</code></li></ul>",
  "na_tabeli": "np.expand_dims(x, axis=0)  # a single sample for a model",
  "opis": "<p><code>np.expand_dims(a, axis)</code> — <code>axis</code> is the place of the new axis: 0 (at the start), -1 (at the end), a tuple (0, -1) — two at once: (28, 28) → (1, 28, 28, 1). The function <code>np.squeeze(a, axis=None)</code> without <code>axis</code> removes all axes of length 1. With <code>axis=0</code> it removes only that one (if it is not of length 1 — ValueError). Both return a view, not a copy (changing the result changes the original).</p>",
  "pod_spodem": {
   "kroki": [
    [
     "expand_dims = reshape with a 1 inserted at axis"
    ],
    [
     "squeeze = reshape without the axes of length 1"
    ]
   ]
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "input array"
    },
    {
     "etykieta": "operation"
    }
   ],
   "dane": "_T = {'Expected 2D array': 'sklearn wants a 2D table (rows × features) — turn the single row into a batch: a.reshape(1, -1) or np.expand_dims(a, axis=0).', 'Invalid shape': 'imshow draws a 2D array (or 3D with colours) — squeeze the axes of length 1: np.squeeze(a).'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = f'{A} → {O} → shape {wynik.shape}.'\n    if '{A}' == 'obrazek (28, 28)':\n        _o += f' The model sees {wynik.shape[0]} ' + ('image' if wynik.shape[0] == 1 else 'images') + f' with shape {wynik.shape[1:]}.'\n        if wynik.shape[0] != 1: _o += ' <span class=\"zle\">Wrong axis</span> — the batch is the first axis.'\n        elif wynik.ndim == 2: _o += ' Note: reshape(1, -1) flattens the image to 784 numbers — fine for Dense / sklearn, not for Conv2D.'\n    elif '{A}' == 'wiersz cech (4,)':\n        _o += ' sklearn accepted one row: prediction ' + str(model.predict(wynik)) + '.'\n    else:\n        _o += ' Image drawn.'\n    _rys = {'opis': _o, 'porownaj': {'shape': str(wynik.shape), 'axes': wynik.ndim}}",
   "pulapki": [
    {
     "etykieta": "axis=-1 instead of axis=0",
     "uwaga": "The axis is added AT THE END: (28, 28) → (28, 28, 1). The model reads the first axis as the number of examples, so it sees 28 \"images\" 28 × 1 instead of one 28 × 28. axis=-1 adds a channel (a greyscale image for Conv2D), axis=0 — a batch."
    },
    {
     "etykieta": "squeeze on one row",
     "uwaga": "np.squeeze adds nothing — (4,) stays (4,), and sklearn wants a 2D table: ValueError \"Expected 2D array\". You turn one feature row into a batch with a.reshape(1, -1) or np.expand_dims(a, axis=0)."
    },
    {
     "etykieta": "an axis added to a ready batch",
     "uwaga": "The batch (1, 28, 28, 1) already has a batch axis — expand_dims(axis=0) gives (1, 1, 28, 28, 1) and imshow raises a shape error. To plot one image you have to squeeze: np.squeeze(a) → (28, 28)."
    }
   ]
  },
  "dalej": [
   [
    null,
    "a[np.newaxis, :] — the same with brackets"
   ],
   [
    null,
    ".reshape — any new shape"
   ],
   [
    null,
    ".shape and .ndim"
   ],
   [
    null,
    "preparing images for a network (channel last)"
   ],
   [
    null,
    "an image as a tensor: batch × height × width × channels"
   ]
  ],
  "inne_kody": [
   {
    "nazwa": "① np.atleast_1d",
    "opis": "another example — adds: a number or a list always as a 1D array"
   }
  ]
 },
 "lex-np-k-laczenie": {
  "title": "Joining, repeating and splitting",
  "intro": "<p>Gluing arrays together, adding a border, repeating and splitting into parts.</p>"
 },
 "metoda-numpy-dodatkowe-funkcje-1": {
  "_nazwy": {
   "wynik": "result"
  },
  "regula": "np.concatenate glues several arrays into one along the chosen axis: axis=0 adds rows (below), axis=1 — columns (at the side).",
  "na_tabeli": "X = np.concatenate([X_1, X_2], axis=0)",
  "opis": "<p><code>[a, b, …]</code> — a list of arrays; <code>axis</code> — 0 adds rows, 1 columns, None flattens.</p><p>Shortcuts: <code>np.r_[a, b]</code> — glues like <code>concatenate</code> (along axis 0; also ranges: <code>np.r_[0:3, 10]</code> → [0 1 2 10]); <code>np.c_[a, b]</code> — vectors as columns (like <code>column_stack</code>).</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "arrays",
     "opcje": [
      null,
      [
       "a, b (no list)"
      ]
     ]
    }
   ],
   "dane": "_s2 = lambda a: [list(map(str, a.tolist()))] if a.ndim == 1 else [list(map(str, r)) for r in a.tolist()] if a.ndim == 2 else [[str(a.tolist())]]\nif _blad:\n    if 'scalar index' in _blad or 'multiple values' in _blad:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'the arrays must be given in a <b>list</b> <code>[a, b]</code> — without the bracket b lands in the place of axis.'\n    elif 'number of dimensions' in _blad:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'a is 2D, b is 1D — first <code>b.reshape(1, -1)</code> (a row).'\n    else:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'apart from the joining axis the shapes must match (with axis=0 — the same number of columns, with axis=1 — of rows).'\n    _rys = {'dane': _s2(a), 'opis': _o}\nelse:\n    _o = f'{a.shape} + {b.shape} → <b>{wynik.shape}</b>: ' + {'0': 'the rows of b glued below.', '1': 'the columns of b glued at the side.', 'None': 'axis=None flattens everything to 1D.'}['{AX}']\n    _rys = {'dane': _s2(wynik), 'podswietl': [[i, j] for i in range(wynik.shape[0]) for j in range(wynik.shape[1]) if ('{AX}' == '0' and i >= 2) or ('{AX}' == '1' and j >= 2)] if wynik.ndim == 2 else [], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "no list",
     "uwaga": "<code>np.concatenate(a, b)</code> → TypeError: the arrays must be in square brackets."
    },
    {
     "etykieta": "shapes do not match",
     "uwaga": "b has 1 column, a has 2 — with axis=0 → ValueError. With axis=1 the same arrays glue together."
    },
    {
     "etykieta": "1D to 2D",
     "uwaga": "<code>[5, 6]</code> has a different dimension than a (1D vs 2D) → ValueError. <code>np.vstack</code> or reshape helps."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "np.array_split (the reverse)"
   ],
   null
  ]
 },
 "metoda-numpy-dodatkowe-funkcje-2": {
  "regula": "np.vstack stacks arrays one under another (vertically, rows are added), np.hstack — side by side (horizontally, columns are added).",
  "na_tabeli": "X = np.vstack([X, new_row])",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "function"
    }
   ],
   "dane": "_s2 = lambda a: [list(map(str, a.tolist()))] if a.ndim == 1 else [list(map(str, r)) for r in a.tolist()] if a.ndim == 2 else [[str(a.tolist())]]\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'vstack stacks rows one under another — they must have the same length (3 and 2).'\n    _rys = {'bez_rysunku': True, 'opis': _o}\nelse:\n    _w = np.{F}([a, b])\n    _o = {'vstack': f'One under another → a table <b>{_w.shape}</b>.', 'hstack': f'Side by side → <b>one long vector</b> {_w.shape}, not a table with 2 columns.', 'column_stack': f'As columns → <b>{_w.shape}</b>.'}['{F}']\n    if '{F}' == 'hstack' and len(b) != len(a): _o += ' Different lengths do not get in the way — and that is why the mistake is easy to miss.'\n    _rys = {'dane': _s2(_w), 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "hstack of vectors",
     "uwaga": "<code>np.hstack</code> of two vectors is one long vector [1 2 3 4 5 6], not two columns — <code>np.column_stack</code> gives columns."
    },
    {
     "etykieta": "vstack — different lengths",
     "uwaga": "Rows of 3 and 2 elements → ValueError: all the input array dimensions … must match."
    },
    {
     "etykieta": "hstack — different lengths",
     "uwaga": "hstack glues without checking whether the lengths match — a result of 5 numbers without any warning."
    }
   ]
  },
  "sens": "Take <code>vstack</code> when new observations (rows) arrive, and <code>hstack</code> when new features (columns) arrive for the same observations."
 },
 "metoda-linalg-3": {
  "_nazwy": {
   "metraz": "area",
   "pokoje": "rooms"
  },
  "regula": "np.column_stack glues several vectors as COLUMNS of one table — each vector is one feature, each row is one object.",
  "sens": "This is how you build the X table for a model from several feature lists: row = flat, columns = floor area and rooms.",
  "na_tabeli": "X = np.column_stack([area, rooms])",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "function"
    },
    {
     "etykieta": "rooms"
    }
   ],
   "dane": "_s2 = lambda a: [list(map(str, a.tolist()))] if a.ndim == 1 else [list(map(str, r)) for r in a.tolist()] if a.ndim == 2 else [[str(a.tolist())]]\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'the vectors must have the same length (3 flats, but 2 room counts).'\n    _rys = {'bez_rysunku': True, 'opis': _o}\nelse:\n    _o = {'column_stack': f'Shape <b>{X.shape}</b>: row = flat, column = feature. A ready X for the model.',\n          'vstack': f'Shape <b>{X.shape}</b> — \"lying down\": row = feature. The model will take it as 2 observations with 3 features! You would still need <code>.T</code>.'}['{F}']\n    _rys = {'dane': _s2(X), 'etk': (['metraz', 'pokoje'] if '{F}' == 'column_stack' else None), 'opis': _o}\n    if _rys['etk'] is None: del _rys['etk']",
   "pulapki": [
    {
     "etykieta": "vstack instead",
     "uwaga": "<code>np.vstack</code> lays the vectors out as rows → (2, 3). For sklearn that is 2 objects with 3 features each — completely different data."
    },
    {
     "etykieta": "different lengths",
     "uwaga": "3 floor areas and 2 room counts → ValueError. Check that the vectors refer to the same objects."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "X / feature matrix"
   ],
   [
    null,
    "a column of ones"
   ],
   [
    null,
    "pd.DataFrame (with names)"
   ]
  ]
 },
 "metoda-numpy-dodatkowe-funkcje-3": {
  "regula": "np.repeat repeats EACH element separately (1, 1, 2, 2…), and np.tile repeats the WHOLE array like tiles (1, 2, 1, 2…).",
  "sens": "Useful when building labels in a \"long\" layout: each shop repeated as many times as it has months (repeat), and the months repeated for each shop (tile).",
  "na_tabeli": "np.repeat(shops, 12)  # each shop × 12 months",
  "opis": "<p><code>repeats</code> (repeat) — how many times each element; <code>reps</code> (tile) — how many times the whole array.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "function"
    },
    {
     "etykieta": "how many times"
    }
   ],
   "dane": "_w = np.{F}(a, {N})\nif not len(_w):\n    _o = 'Repeated 0 times → an empty array, no error.'\nelif '{F}' == 'repeat':\n    _o = f'repeat: EACH element {N}× in a row → {_w.tolist()}.'\nelse:\n    _o = f'tile: the WHOLE array {N}× like tiles → {_w.tolist()}.'\n_rys = {'rzedy': [{'etykieta': 'a', 'komorki': a.tolist()}, {'etykieta': '{F}', 'komorki': _w.tolist(), 'grupy': [(i // {N} if '{F}' == 'repeat' else i % 3) for i in range(len(_w))] if {N} else []}], 'opis': _o}\nif not len(_w): _rys['bez_rysunku'] = True",
   "pulapki": [
    {
     "etykieta": "tile instead of repeat",
     "uwaga": "The same count, a different order: tile → [1 2 3 1 2 3], repeat → [1 1 2 2 3 3]. The mistake mixes up shops and months."
    },
    {
     "etykieta": "0 times",
     "uwaga": "<code>np.repeat(a, 0)</code> → an empty array, with no warning."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "list * 2 vs array * 2"
   ]
  ]
 },
 "metoda-numpy-dodatkowe-funkcje-25": {
  "nazwa": "np.pad(array, pad_width)",
  "regula": "np.pad adds a \"frame\" around an array — the given number of elements on each side (zeros by default).",
  "sens": "It is used with images: a frame of zeros lets a convolution filter also go over the edges (padding in a CNN).",
  "na_tabeli": "np.pad(a, 1, mode=\"edge\")",
  "opis": "<p><code>pad_width</code> — the width of the frame (a number or separately before/after); <code>mode</code> — constant (zeros / <code>constant_values</code>), edge, reflect.</p>",
  "sterowanie": {
   "dane": "_s2 = lambda a: [list(map(str, a.tolist()))] if a.ndim == 1 else [list(map(str, r)) for r in a.tolist()] if a.ndim == 2 else [[str(a.tolist())]]\n_w = np.pad(a, pad_width={P}, mode=\"{MODE}\")\n_o = f'2×2 → <b>{_w.shape[0]}×{_w.shape[1]}</b>. '\n_o += {'constant': 'A frame of zeros.', 'edge': 'The frame repeats the edge values.', 'reflect': 'The frame is a mirror image (without repeating the edge).'}['{MODE}']\nif '{P}' == '2': _o += ' pad_width=2 adds 2 on EACH side — +4 in each dimension.'\nif '(' in '{P}': _o += ' A tuple: separately before and after (for each axis).'\n_pw = np.broadcast_to(np.array({P}), (2, 2)) if np.ndim({P}) < 2 else np.array({P})\n_r0, _c0 = int(_pw[0][0]), int(_pw[1][0])\n_rys = {'dane': _s2(_w), 'podswietl': [[_r0 + i, _c0 + j] for i in range(2) for j in range(2)], 'opis': _o}\nif _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">ValueError</span> — <code>constant_values</code> works only with <code>mode=\"constant\"</code>: with edge / reflect the frame values come from the edge of the array, so a constant makes no sense and NumPy raises an error.'}\nelif '{CV}' and '{MODE}' == 'constant':\n    _rys['opis'] = _rys['opis'].replace('A frame of zeros.', 'A frame of nines — <b>constant_values=9</b> instead of the default zeros.')",
   "pulapki": [
    {
     "etykieta": "a frame on both sides",
     "uwaga": "pad_width=2 on a 2×2 array gives 6×6, not 4×4 — the frame is added on each side."
    },
    {
     "etykieta": "one side only",
     "uwaga": "<code>pad_width=(0, 1)</code> — 0 before, 1 after (on each axis). This is how series lengths are evened out."
    },
    {
     "etykieta": "reflect ≠ edge",
     "uwaga": "reflect mirrors WITHOUT the edge value (2 1 2), edge repeats the edge (1 1 2)."
    }
   ]
  },
  "dalej": [
   [
    null,
    "padding in a CNN"
   ],
   null,
   null,
   null
  ]
 },
 "metoda-numpy-dodatkowe-funkcje-18": {
  "_nazwy": {
   "czesci": "parts",
   "nr": "num",
   "czesc": "part"
  },
  "regula": "np.array_split splits an array into n pieces — also when it cannot be done evenly (the first pieces are then 1 longer).",
  "sens": "This is how data is split into parts, e.g. into validation folds or processing batches.",
  "na_tabeli": "parts = np.array_split(a, 5)",
  "opis": "<p><code>arr</code> — the array; <code>n</code> — the number of parts; <code>axis</code> — along which axis (0 by default).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "function"
    }
   ],
   "dane": "_odm = lambda n, a1, a2, a5: a1 if n == 1 else (a2 if n % 10 in (2, 3, 4) and n % 100 not in (12, 13, 14) else a5)\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + f'<code>np.split</code> needs an even split — 10 does not divide into {N}. <code>np.array_split</code> splits unevenly.'\n    _rys = {'bez_rysunku': True, 'opis': _o}\nelse:\n    _cz = np.{F}(np.arange(10), {N}); _dl = [len(c) for c in _cz]\n    _o = f'{N} parts with lengths <b>{_dl}</b>' + (' — with an uneven split the first ones are 1 longer.' if len(set(_dl)) > 1 else '.')\n    if 0 in _dl: _o = f'More parts than elements → {_dl.count(0)} {_odm(_dl.count(0), \"empty array\", \"empty arrays\", \"empty arrays\")} at the end (no error).'\n    _rys = {'rzedy': [{'etykieta': 'parts', 'komorki': list(range(10)), 'grupy': [i for i, c in enumerate(_cz) for _ in c]}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "np.split unevenly",
     "uwaga": "<code>np.split(…, 3)</code> for 10 elements → ValueError: array split does not result in an equal division."
    },
    {
     "etykieta": "more parts than data",
     "uwaga": "<code>np.array_split(…, 12)</code> for 10 elements → the last parts are empty. A loop over them will compute e.g. the mean of an empty array (nan)."
    }
   ]
  },
  "dalej": [
   [
    null,
    "np.concatenate (the reverse)"
   ],
   [
    null,
    "KFold (splitting into parts)"
   ],
   null
  ]
 },
 "operacje-wektorowe": {
  "title": "Arithmetic",
  "intro": "<p>Operators work on whole arrays at once, element by element — no loops. The exception is <code>@</code>: matrix multiplication.</p>"
 },
 "metoda-operacje-wektorowe-1": {
  "_nazwy": {
   "ceny": "prices",
   "ilosci": "quantities"
  },
  "regula": "Arithmetic operators on arrays work element by element — one line computes the whole basket at once, with no loop.",
  "sens": "Why: you write the bill for the whole basket the same way as for one number — in the example the value of each item is simply <code>ceny * ilosci</code>.",
  "na_tabeli": "gross = a * 1.23",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "prices",
     "opcje": [
      [
       "array"
      ],
      [
       "list"
      ]
     ]
    },
    {
     "etykieta": "operation"
    },
    {
     "etykieta": "by"
    }
   ],
   "dane": "_f = lambda a: np.array2string(np.asarray(a), separator=', ')\ndef _kom(a, n=20):\n    _l = [round(v, 3) if isinstance(v, float) else v for v in np.asarray(a).ravel().tolist()]\n    return _l[:n] + (['…'] if len(_l) > n else [])\n_a, _op, _b = r'''{A}''', '{OP}', '{B}'\n_lista = _a.startswith('[')\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'a plain list cannot compute with a number (<code>' + _op + '</code>) — first <code>np.array(list)</code>.'\n    _rys = {'bez_rysunku': True, 'opis': _o}\nelse:\n    _w = ceny {OP} {B}\n    if isinstance(_w, list):\n        _o = f'<span class=\"zle\">List * {_b} = the list repeated {_b} times</span> ({len(_w)} elements), not every price × {_b}. First <code>np.array</code>.'\n        _rys = {'rzedy': [{'etykieta': 'result', 'komorki': list(_w)}], 'opis': _o}\n    else:\n        _w = np.asarray(_w)\n        _o = f'Element by element: first with first, second with second… → {_f(_w)}.' if _b == 'ilosci' else f'The number {_b} works with every element → {_f(_w)}.'\n        if _b == '0':\n            _o = {'/': '<span class=\"zle\">Division by 0 does not stop the program</span> — you get inf (only a warning in the console). Plain Python would raise ZeroDivisionError.',\n                  '//': '<span class=\"zle\">// 0 in NumPy gives 0</span> — no error, only a warning. The result looks real!', '%': '<span class=\"zle\">% 0 in NumPy gives 0</span> — no error.'}.get(_op, _o)\n        if _lista and _b == 'ilosci': _o += ' (A list with an array — NumPy turned the list into an array by itself.)'\n        _rys = {'rzedy': [{'etykieta': 'ceny', 'komorki': list(np.asarray(ceny).tolist())}, {'etykieta': _b, 'komorki': (ilosci.tolist() if _b == 'ilosci' else [int(_b)] * 3)}, {'etykieta': 'ceny ' + _op + ' ' + _b, 'komorki': _kom(_w), 'podswietl': [0, 1, 2]}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "list * 2",
     "uwaga": "On a plain list <code>* 2</code> duplicates the elements: [20, 45, 12, 20, 45, 12]."
    },
    {
     "etykieta": "/ 0",
     "uwaga": "In NumPy division by 0 gives inf (or nan for 0/0) with a warning — the program keeps computing with a wrong number."
    },
    {
     "etykieta": "// 0",
     "uwaga": "Integer division by 0 on integers silently gives 0 — the most dangerous case, because it looks like a result."
    }
   ]
  },
  "dalej": [
   [
    null,
    "A @ B (matrix)"
   ],
   null,
   null,
   [
    null,
    "vectorization instead of loops"
   ]
  ]
 },
 "metoda-operacje-wektorowe-5": {
  "regula": "A @ B multiplies matrices: it combines each row of A with each column of B by a dot product — this is how you compute the bills of many customers or a model's predictions at once.",
  "sens": "In the example the first row of A gives 19 and 22, the second 43 and 50. You can read it like bills: a row = a customer (how many of each item they buy), a column of B = a price list, and the result = how much the customer pays in each price list. A linear model computes the predictions for all rows at once the same way: <code>X @ weights</code>.<p>A linear model's prediction is \"features times weights, summed, plus a base\". For one observation that is <code>x @ w + b</code> (one number). For the whole table <code>X @ w + b</code> gives the vector of all predictions at once, with no loop. That is exactly what <code>model.predict</code> of linear regression does: <code>X @ model.coef_ + model.intercept_</code>. Shapes: X (observations × features) @ w (features,) → (observations,); the other way round, <code>w @ X</code> with X (4, 2) and w (2,) → ValueError.</p>",
  "na_tabeli": "forecast = X @ w",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "operation"
    }
   ],
   "dane": "_s2 = lambda a: [list(map(str, a.tolist()))] if a.ndim == 1 else [list(map(str, r)) for r in a.tolist()] if a.ndim == 2 else [[str(a.tolist())]]\n_e = r'''{EXPR}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + (f'@ requires: the number of columns on the left = the number of rows on the right. Here {A.shape} and {B.shape}.' if '@' in _e else f'* combines pairs of elements — the shapes {A.shape} and {B.shape} do not match.')\n    _rys = {'bez_rysunku': True, 'opis': _o}\nelse:\n    _w = eval(_e)\n    if '*' in _e:\n        _o = f'<code>*</code> multiplies <b>pairs</b> of cells from the same places (1·5, 2·6…) — this is NOT matrix multiplication.'\n    elif _e.startswith('B'):\n        _o = f'<code>B @ A</code> = {_w.tolist()} — a different result than A @ B. The order matters.'\n    else:\n        _o = f'{A.shape} @ {B.shape} → <b>{np.shape(_w)}</b>. Cell [0, 0] = 1·5 + 2·7 = 19: row of A \"times\" column of B.' if B.ndim == 2 else f'Matrix @ vector → vector {np.shape(_w)}: each row of A \"times\" the vector (1·10 + 2·1 = 12).'\n    _rys = {'dane': _s2(np.asarray(_w)), 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "* instead of @",
     "uwaga": "<code>A * B</code> multiplies cells in pairs — a different result than matrix multiplication."
    },
    {
     "etykieta": "B @ A",
     "uwaga": "Matrix multiplication is not commutative: B @ A ≠ A @ B."
    },
    {
     "etykieta": "shapes do not match",
     "uwaga": "(2, 2) @ (1, 3) → ValueError: matmul … mismatch. The columns on the left must equal the rows on the right."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "linear model: X @ w"
   ],
   null
  ]
 },
 "metoda-np-outer": {
  "regula": "np.outer(a, b) makes a multiplication table of two vectors: cell [i, j] = a[i] × b[j] — every element of a times every element of b.",
  "sens": "The shape of the result is (length of a, length of b) — a ready \"each with each\" table, e.g. the amount for every price and every number of units.",
  "na_tabeli": "np.outer(prices, discounts)",
  "sterowanie": {
   "kontrolki": [
    null,
    null,
    {
     "etykieta": "function"
    }
   ],
   "dane": "_s2 = lambda a: [list(map(str, a.tolist()))] if a.ndim == 1 else [list(map(str, r)) for r in a.tolist()] if a.ndim == 2 else [[str(a.tolist())]]\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>np.dot</code> is the dot product — it needs vectors of the same length (3 and 2).'\n    _rys = {'bez_rysunku': True, 'opis': _o}\nelse:\n    _w = np.{F}(a, b)\n    if '{F}' == 'dot':\n        _o = f'<code>np.dot</code> gives <b>one number</b> ({_w}) — the sum of products of pairs. The \"each with each\" table is made by <code>np.outer</code>.'\n        _rys = {'bez_rysunku': True, 'opis': _o}\n    else:\n        _o = f'Table {_w.shape}: cell [i, j] = a[i] × b[j].'\n        if np.ndim(b) == 2: _o = f'<span class=\"zle\">b was a 2×2 matrix — outer silently flattened it</span> to [1, 2, 3, 4] → result {_w.shape}, with no error.'\n        _rys = {'dane': _s2(_w), 'etw': ['a=' + str(v) for v in a.tolist()], 'etk': ['b=' + str(v) for v in np.ravel(b).tolist()], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "np.dot instead",
     "uwaga": "<code>np.dot(a, a)</code> is one number (the sum of products), not a table."
    },
    {
     "etykieta": "a matrix inside",
     "uwaga": "outer flattens 2D arrays with no warning: (3,) and (2, 2) → a (3, 4) table."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "broadcasting column × row"
   ],
   null,
   [
    null,
    "ufunc methods (reduce, reduceat, outer)"
   ]
  ]
 },
 "operatory-maski-i-arytmetyka": {
  "title": "Comparisons and boolean masks",
  "intro": "<p>Comparing an array gives a <code>True/False</code> mask. Masks are combined with the symbols <code>&amp; | ~</code>, not the words <code>and/or/not</code>.</p>"
 },
 "metoda-operacje-wektorowe-2": {
  "_nazwy": {
   "sprzedaz": "sales",
   "maska": "mask"
  },
  "nazwa": "array > threshold  (mask)",
  "regula": "Comparing an array with a value (e.g. sales > 100) checks every element and gives a True/False mask; the sum of the mask is the number of conditions met, and the mean — their share.",
  "na_tabeli": "(a > 100).sum()",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data"
    },
    {
     "etykieta": "comparison"
    },
    {
     "etykieta": "threshold"
    },
    {
     "etykieta": "then",
     "opcje": [
      [
       "sum (how many)"
      ],
      [
       "mean (share)"
      ]
     ]
    }
   ],
   "dane": "_nan = int(np.isnan(sprzedaz).sum())\n_o = f'Mask: {sum(maska.tolist())} × True of {len(maska)}. ' + ('Sum of the mask = <b>how many</b> days (True counts as 1).' if '{AGG}' == 'sum' else 'Mean of the mask = <b>what share</b> of days.')\nif _nan: _o = '<span class=\"zle\">A gap (nan) in a comparison always gives False</span> — a day with no value counts as \"did not exceed\", so the share is too low. Handle the missing values first.'\nelif '{OP}' == '>' and {PROG} in sprzedaz: _o += ' Note: <code>&gt;</code> skips a value equal to the threshold (' + str({PROG}) + ') — \"at least\" is <code>&gt;=</code>.'\n_rys = {'rzedy': [{'etykieta': 'sprzedaz', 'komorki': ['nan' if v != v else int(v) for v in sprzedaz.tolist()], 'podswietl': [i for i, v in enumerate(maska.tolist()) if v], 'zle': [i for i, v in enumerate(sprzedaz.tolist()) if v != v]}, {'etykieta': 'maska', 'komorki': ['T' if v else 'F' for v in maska.tolist()]}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "> vs >=",
     "uwaga": "With threshold 145 a day with exactly 145 drops out with <code>&gt;</code>, but gets in with <code>&gt;=</code>."
    },
    {
     "etykieta": "missing values",
     "uwaga": "nan &gt; 100 is False — a gap silently counts as \"no\". The share comes out too low."
    }
   ]
  },
  "dalej": [
   [
    null,
    "array[condition]"
   ],
   null,
   null,
   null
  ],
  "sens": "A mask is the starting point for filtering and counting: how many days were above plan, what percentage of customers spent over 100. You can store it in a variable and use it several times."
 },
 "metoda-operatory-maski-i-arytmetyka-1": {
  "_nazwy": {
   "wiek": "age",
   "zarobki": "income",
   "maska": "mask"
  },
  "nazwa": "mask1 & mask2",
  "regula": "The & operator combines two masks: True only where BOTH conditions are met (e.g. age > 30 and income > 5000).",
  "sens": "Why: filtering by several conditions at once — a mask with &amp; picks the rows where everything matches (3 people in the example: aged 34, 45 and 52).",
  "na_tabeli": "a[(a > 100) & (a < 500)]",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "mask"
    }
   ],
   "dane": "if _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('<code>and</code> does not work on arrays — only <code>&amp;</code>.' if 'and' in r'''{M}''' else 'without parentheses &amp; is computed BEFORE the comparisons: <code>30 &amp; zarobki</code>… Each condition in parentheses.')\n    _rys = {'rzedy': [{'etykieta': 'wiek', 'komorki': wiek.tolist()}], 'opis': _o}\nelse:\n    _o = f'Left: {wiek[maska].tolist()} — ' + ('both conditions at once.' if '&' in r'''{M}''' else 'at least one condition.' if '|' in r'''{M}''' else 'exactly one condition.')\n    _rys = {'rzedy': [{'etykieta': 'wiek', 'komorki': wiek.tolist(), 'podswietl': [i for i, v in enumerate(maska.tolist()) if v]}, {'etykieta': 'zarobki', 'komorki': zarobki.tolist(), 'podswietl': [i for i, v in enumerate(maska.tolist()) if v]}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without parentheses",
     "uwaga": "<code>wiek &gt; 30 &amp; zarobki &gt; 5000</code> — &amp; is computed first → ValueError: … ambiguous. Parentheses around each condition."
    },
    {
     "etykieta": "and",
     "uwaga": "The word <code>and</code> on arrays → ValueError: The truth value of an array … is ambiguous."
    }
   ]
  },
  "dalej": [
   [
    null,
    "mask1 | mask2"
   ],
   [
    null,
    "~mask"
   ],
   [
    null,
    "array[condition]"
   ],
   [
    null,
    "df[mask] in pandas"
   ]
  ]
 },
 "metoda-operatory-maski-i-arytmetyka-2": {
  "nazwa": "mask1 | mask2",
  "regula": "The | operator combines two masks: True where AT LEAST one condition is met (e.g. frost or heat).",
  "na_tabeli": "a[(a < 0) | (a > 1000)]",
  "sterowanie": {
   "dane": "if _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('<code>or</code> does not work on arrays — only <code>|</code>.' if ' or ' in r'''{M}''' else 'without parentheses | is computed before the comparisons. Each condition in parentheses.')\n    _rys = {'rzedy': [{'etykieta': 't', 'komorki': t.tolist()}], 'opis': _o}\nelse:\n    _w = t[alarm].tolist()\n    _o = f'Alarm on the days: {_w}.' if _w else '<span class=\"zle\">Empty</span> — with &amp; you would need frost and heat on the same day. \"Out of range\" is <code>|</code> (or).'\n    _rys = {'rzedy': [{'etykieta': 't', 'komorki': t.tolist(), 'podswietl': [i for i, v in enumerate(alarm.tolist()) if v]}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "& instead of |",
     "uwaga": "A day cannot have frost and heat at once — with &amp; the result is empty, with no error."
    },
    {
     "etykieta": "or",
     "uwaga": "<code>or</code> on arrays → ValueError: … ambiguous."
    },
    {
     "etykieta": "without parentheses",
     "uwaga": "<code>t &lt; 0 | t &gt; 30</code> → ValueError — | takes precedence over the comparison."
    }
   ]
  },
  "dalej": [
   [
    null,
    "mask1 & mask2"
   ],
   [
    null,
    "~mask"
   ],
   [
    null,
    "np.clip (clipping instead of a filter)"
   ],
   [
    null,
    ".isin in pandas"
   ]
  ],
  "sens": "Use it to catch values suspicious on either side at once, e.g. too small and too large. Put every condition in parentheses."
 },
 "metoda-operatory-maski-i-arytmetyka-3": {
  "_nazwy": {
   "kraj": "country",
   "pomiary": "readings"
  },
  "nazwa": "~mask",
  "regula": "The ~ operator reverses a mask: True becomes False, and False — True (\"everything except…\").",
  "na_tabeli": "a[~np.isnan(a)]",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "expression"
    }
   ],
   "dane": "_e = r'''{E}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>not</code> does not work on arrays — only <code>~</code>.'\nelse:\n    _w = eval(_e)\n    _o = {'kraj[~(kraj == \"PL\")]': 'Everything except PL — the mask reversed with a tilde.', 'kraj[kraj != \"PL\"]': 'The same, shorter: <code>!=</code> instead of <code>~(… == …)</code>.',\n          'pomiary[~np.isnan(pomiary)]': 'A classic: the data without gaps.', '~np.array([1, 0])': '<span class=\"zle\">[−2, −1] instead of [False, True]</span> — on integers ~ flips the BITS. Use the tilde only on True/False masks.'}[_e]\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "~ on numbers",
     "uwaga": "<code>~np.array([1, 0])</code> gives [−2, −1] — a bit operation, not a negation. When the mask is made of 0/1: <code>~mask.astype(bool)</code>."
    },
    {
     "etykieta": "not",
     "uwaga": "The word <code>not</code> on an array → ValueError: … ambiguous."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "mask1 & mask2"
   ],
   [
    null,
    "~ and .isin in pandas"
   ],
   [
    null,
    "array[condition]"
   ]
  ],
  "sens": "Use it when a condition is easier to write the other way round: instead of \"what is valid\" you write \"not missing\". It saves making a second mask."
 },
 "lex-np-k-ufunc": {
  "title": "Basics",
  "intro": "<p>NumPy math functions work on every element of an array separately.</p>"
 },
 "metoda-operacje-wektorowe-3": {
  "regula": "np.sqrt computes the square root of every element of an array at once.",
  "na_tabeli": "np.sqrt(a)",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "function"
    }
   ],
   "dane": "_f = lambda a: np.array2string(np.asarray(a), separator=', ')\ndef _kom(a, n=20):\n    _l = [round(v, 3) if isinstance(v, float) else v for v in np.asarray(a).ravel().tolist()]\n    return _l[:n] + (['…'] if len(_l) > n else [])\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>math.sqrt</code> computes only one number. On an array — <code>np.sqrt</code>.'\nelse:\n    _w = np.sqrt(x)\n    _o = f'The root of every element → {_f(np.round(_w, 3))}. The result is always float.'\n    if np.isnan(_w).any(): _o = '<span class=\"zle\">The root of a negative → nan</span> (only a warning in the console). Usually a sign of an earlier mistake, e.g. a negative \"variance\" from rounding.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a negative number",
     "uwaga": "√(−4) → nan with no error. A nan result then \"infects\" means and sums."
    },
    {
     "etykieta": "math.sqrt on an array",
     "uwaga": "<code>math.sqrt</code> knows only single numbers → TypeError: only length-1 arrays can be converted…"
    }
   ]
  },
  "sens": "Use it when going from variance to standard deviation and from MSE to RMSE. It also softens skewed data, e.g. counts, because it shrinks large values more than small ones."
 },
 "metoda-np-abs": {
  "_nazwy": {
   "bledy": "errors"
  },
  "regula": "np.abs turns every number into its absolute value — it removes the minus and keeps the \"size\".",
  "sens": "The absolute value says \"how far from zero\", without a direction: −3 and 3 are the same distance. In the example the errors −3, 5, −2, 1 turn into 3, 5, 2, 1 — only how much the model was wrong counts, not in which direction. The mean of these numbers (2.75) is the MAE: the model is wrong by 2.75 units on average.",
  "na_tabeli": "np.abs(a - a.mean())",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "errors"
    }
   ],
   "dane": "_m, _ma = bledy.mean(), np.abs(bledy).mean()\n_o = f'Mean of the errors = {round(float(_m), 2)}, and mean of |errors| (MAE) = <b>{round(float(_ma), 2)}</b>.'\nif abs(_m) < 1e-9 and _ma > 0: _o = f'<span class=\"zle\">Mean of the errors = 0, although the model is wrong by {round(float(_ma), 2)} on average!</span> Pluses and minuses cancel out — that is why you take abs (MAE) or the square.'\nif (np.abs(bledy) < 0).any(): _o = '<span class=\"zle\">abs(−128) = −128 in int8</span> — the number 128 does not fit in int8 (−128…127). Before computing: <code>.astype(int)</code>.'\n_rys = {'rzedy': [{'etykieta': 'bledy', 'komorki': bledy.tolist()}, {'etykieta': '|bledy|', 'komorki': np.abs(bledy).tolist(), 'zle': [i for i, v in enumerate(np.abs(bledy).tolist()) if v < 0]}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "errors cancel out",
     "uwaga": "The mean of [−3, 3] is 0, although the model is wrong by 3. Always the mean of abs (MAE) or of squares (MSE)."
    },
    {
     "etykieta": "int8: −128",
     "uwaga": "<code>np.abs</code> on int8 leaves −128 (128 does not fit). This also affects image data and memory-saving types."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "abs() for a number"
   ]
  ]
 },
 "metoda-np-exp-log": {
  "regula": "np.exp computes e to the power x (fast growth), and np.log — the natural logarithm, which \"squeezes\" large numbers; one function undoes the other.",
  "sens": "A logarithm turns multiplication into addition: salaries that differ 10 times differ after the logarithm by a constant of about 2.3. That is why skewed data (incomes, prices) are logged before a model.",
  "na_tabeli": "np.log(a)",
  "opis": "<p><code>np.log</code> — base e; <code>np.log10</code>, <code>np.log2</code> — other bases; <code>np.exp</code> — e to the power.</p><p><code>np.log10(x)</code> — the base-10 logarithm (1000 → 3: \"how many zeros\", handy for describing the order of magnitude), <code>np.log2(x)</code> — base 2 (how many doublings); <code>np.log</code> is the natural logarithm (base e).</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "function"
    }
   ],
   "dane": "_f = lambda a: np.array2string(np.asarray(a), separator=', ')\ndef _kom(a, n=20):\n    _l = [round(v, 3) if isinstance(v, float) else v for v in np.asarray(a).ravel().tolist()]\n    return _l[:n] + (['…'] if len(_l) > n else [])\n_w = np.{F}(x)\n_o = f'{_f(np.round(_w, 2))}.'\nif '{F}' == 'log' and r'''{X}''' == '[1, 10, 100, 1000]': _o = 'ln: every ×10 is the same step of +2.3 — large numbers \"squeezed\" into equal gaps. (log10 would give 0, 1, 2, 3.)'\nif '{F}' == 'log10' and r'''{X}''' == '[1, 10, 100, 1000]': _o = 'log10: \"how many zeros\" — 0, 1, 2, 3.'\nif np.isinf(_w).any() and '{F}' != 'exp': _o = '<span class=\"zle\">log(0) = −inf</span> (only a warning). Data with zeros: <code>np.log1p</code>.'\nif np.isnan(_w).any(): _o = '<span class=\"zle\">log of a negative number → nan</span> (only a warning). The logarithm only for x &gt; 0.'\nif '{F}' == 'exp' and np.isinf(_w).any(): _o = '<span class=\"zle\">exp(1000) = inf</span> — a result larger than the largest float (≈ 1.8·10³⁰⁸). Overflow, only a warning.'\nelif '{F}' == 'exp': _o = f'e to the power of every element → {_f(np.round(_w, 2))}. exp undoes log: <code>np.exp(np.log(x)) = x</code>.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "log(0)",
     "uwaga": "log(0) = −inf with a warning, with no error — the mean of such a column is −inf. Data with zeros: <code>np.log1p</code>."
    },
    {
     "etykieta": "log of a negative number",
     "uwaga": "log(−1) = nan. The logarithm makes sense only for positive numbers (prices, incomes, counts)."
    },
    {
     "etykieta": "exp(1000)",
     "uwaga": "Overflow: exp(1000) = inf. That is why softmax subtracts the maximum, and sigmoid clips x (e.g. np.clip)."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "sigmoid (exp)"
   ]
  ]
 },
 "metoda-numpy-dodatkowe-funkcje-15": {
  "_nazwy": {
   "bledy": "errors",
   "kw": "sq"
  },
  "regula": "np.square raises every element to the square (x²) — the same as x ** 2.",
  "sens": "The square turns every number positive and strongly enlarges large ones: 2 → 4, but 4 → 16. In the example the errors −1, 2, −3, 4 give 1, 4, 9, 16 — the biggest mistake weighs the most. The mean of these numbers (7.5) is the MSE: an error measure that punishes big mistakes harder.",
  "na_tabeli": "np.square(a - a.mean()).mean()",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "errors"
    },
    {
     "etykieta": "square"
    }
   ],
   "dane": "_f = lambda a: np.array2string(np.asarray(a), separator=', ')\ndef _kom(a, n=20):\n    _l = [round(v, 3) if isinstance(v, float) else v for v in np.asarray(a).ravel().tolist()]\n    return _l[:n] + (['…'] if len(_l) > n else [])\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '^ is NOT a power, but a bitwise XOR — it does not work on fractions at all. A power in Python is <code>**</code>.'\n    _rys = {'bez_rysunku': True, 'opis': _o}\nelif r'''{F}''' == 'bledy ^ 2':\n    _o = f'<span class=\"zle\">^ is NOT a power</span>, but a bitwise XOR → {_f(kw)}. In Python a power is <code>**</code>.'\nelse:\n    _o = f'Squares: {_f(kw)} → mean (MSE) = <b>{round(float(kw.mean()), 3)}</b>.'\n    _udz = kw.max() / kw.sum() if kw.sum() else 0\n    if _udz > 0.9: _o += f' One big error is {_udz:.0%} of the sum of squares — the square strongly \"punishes\" big mistakes.'\n    if (np.abs(bledy) < 1).all(): _o += ' Fractions get SMALLER when squared (0.5² = 0.25).'\nif not _blad: _rys = {'slupki': [[str(b), float(k)] for b, k in zip(bledy.tolist(), kw.tolist())], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "^ instead of **",
     "uwaga": "In many programs ^ is a power, in Python — a bitwise XOR: [−1, 2, −3, 4] ^ 2 = [−3, 0, −1, 6]. With no error!"
    },
    {
     "etykieta": "one big error",
     "uwaga": "An error of 10 gives 100, and three errors of 1 — 3 together. The MSE is almost entirely one case."
    }
   ]
  }
 },
 "metoda-numpy-dodatkowe-funkcje-17": {
  "regula": "np.log1p computes log(1 + x) — a logarithm that also works for zero; it is used to \"squeeze\" skewed data with zeros (prices, view counts).",
  "na_tabeli": "a_log = np.log1p(a)",
  "opis": "<p><code>x</code> — numbers &gt; −1 (typically ≥ 0); the inverse: <code>np.expm1</code>.</p><p><code>np.expm1(x)</code> = e<sup>x</sup> − 1 — the inverse of <code>np.log1p</code>: a model trained on <code>np.log1p(price)</code> returns a forecast in logarithms, and <code>np.expm1(forecast)</code> takes it back to money.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "squeezing"
    },
    {
     "etykieta": "way back"
    }
   ],
   "dane": "_f = lambda a: np.array2string(np.asarray(a), separator=', ')\ndef _kom(a, n=20):\n    _l = [round(v, 3) if isinstance(v, float) else v for v in np.asarray(a).ravel().tolist()]\n    return _l[:n] + (['…'] if len(_l) > n else [])\n_bk = np.round({BACK}(y)).astype(int)\nif np.isinf(y).any():\n    _o = '<span class=\"zle\">np.log(0) = −inf</span> — one zero spoils the column. log1p(x) = log(1 + x): a zero turns into 0.'\nelif '{BACK}' == 'np.exp':\n    _o = f'<span class=\"zle\">Going back through exp gives {_f(_bk)}</span> — 1 too much. The inverse of log1p is <code>np.expm1</code> (e^y − 1).'\nelse:\n    _o = f'log1p: 0 → 0, and 9999 → {round(float(y[-1]), 2)}. The scale is squeezed, and expm1 goes back exactly to {_f(_bk)}.'\n_rys = {'rzedy': [{'etykieta': 'x', 'komorki': x.tolist()}, {'etykieta': 'y', 'komorki': [str(round(v, 2)) for v in y.tolist()], 'zle': [i for i, v in enumerate(y.tolist()) if abs(v) == float('inf')]}, {'etykieta': 'back', 'komorki': [int(v) if v == v and abs(v) != float('inf') else str(v) for v in _bk.tolist()], 'zle': [i for i, (a, b) in enumerate(zip(x.tolist(), _bk.tolist())) if a != b]}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "np.log with a zero",
     "uwaga": "A plain log on data with a zero → −inf (only a warning)."
    },
    {
     "etykieta": "going back through exp",
     "uwaga": "exp(log1p(x)) = 1 + x — the result is shifted by 1. The inverse is <code>np.expm1</code>."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "StandardScaler (after log)"
   ],
   [
    null,
    "histogram before and after"
   ]
  ]
 },
 "metoda-numpy-dodatkowe-funkcje-6": {
  "_nazwy": {
   "kurs": "price",
   "kierunek": "direction"
  },
  "regula": "np.sign returns only the sign of every number: −1 for negatives, 0 for zero, 1 for positives.",
  "sens": "In the example 1 = the price rose, 0 = no change, −1 = it fell. By counting these numbers you know how many days it rose and how many it fell.",
  "na_tabeli": "np.sign(np.diff(a))  # up / down / no change",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "price"
    },
    {
     "etykieta": "I count"
    }
   ],
   "dane": "_w = eval(r'''{OP}'''); _k = kierunek.tolist()\n_wz, _sp, _bz = _k.count(1), _k.count(-1), _k.count(0)\n_o = f'Rises {_wz}, falls {_sp}, no change {_bz}. '\n_o += {'(kierunek == 1).sum()': f'== 1 counts only the rises → <b>{_w}</b>.', '(kierunek != -1).sum()': f'<span class=\"zle\">!= −1 means \"not falls\" = {_w}</span> — it also counts the days with no change (sign 0).', 'kierunek.sum()': f'<span class=\"zle\">The sum of signs = {_w}</span> is a balance (rises − falls), not the number of rises.'}[r'''{OP}''']\n_rys = {'rzedy': [{'etykieta': 'kurs', 'komorki': kurs.tolist()}, {'etykieta': 'sign of change', 'komorki': ['+1' if v > 0 else '−1' if v < 0 else '0' for v in _k], 'zle': [i for i, v in enumerate(_k) if v == 0]}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "!= −1",
     "uwaga": "\"Not a fall\" is not the same as \"a rise\" — days with no change have sign 0 and get through too."
    },
    {
     "etykieta": "sum of signs",
     "uwaga": "The sum of +1 and −1 is a balance: 2 rises and 1 fall give 1, not 2."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "mask (> 0)"
   ]
  ]
 },
 "lex-np-k-zaokraglanie": {
  "title": "Rounding and clipping",
  "intro": "<p>Rounding to decimal places or clipping values to bounds.</p>"
 },
 "metoda-operacje-wektorowe-4": {
  "regula": "np.round rounds every element of an array to the given number of decimal places; halves are rounded to the even number.",
  "na_tabeli": "np.round(a, 2)",
  "opis": "<p><code>decimals</code> — decimal places (0 by default); negative ones round to tens, hundreds…</p><p><code>np.rint(x)</code> — to the nearest integer (like <code>np.round(x)</code>; halves to even: 2.5 → 2, 3.5 → 4). Others: <code>np.floor</code> — always down, <code>np.ceil</code> — always up, <code>np.trunc</code> — cutting off the fractional part. The result is still float — integers: <code>.astype(int)</code>.</p>",
  "sterowanie": {
   "dane": "_w = np.round(v, decimals={D})\n_o = f'decimals={D} → {_w.tolist()}.'\nif {D} == 0: _o = '<span class=\"zle\">2.5 → 2.0, but 3.5 → 4.0</span> — halves go to the EVEN number (banker rounding), not always up as at school.'\nif {D} < 0: _o = f'Negative decimals rounds to ' + ('tens' if {D} == -1 else 'hundreds' if {D} == -2 else 'thousands') + f': 147 → {_w[-1]}, and small numbers → 0.'\n_o += ' The result is still float (2.0, not 2).' if {D} <= 0 else ''\n_rys = {'rzedy': [{'etykieta': 'v', 'komorki': v.tolist()}, {'etykieta': 'round', 'komorki': _w.tolist(), 'zle': [1] if {D} == 0 else []}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "2.5 → 2",
     "uwaga": "Rounding to even: 2.5 → 2.0, 3.5 → 4.0. The built-in <code>round</code> works the same way — on purpose, so as not to inflate sums."
    },
    {
     "etykieta": "negative decimals",
     "uwaga": "decimals=−1 rounds to tens: 147 → 150, and 1.234 → 0."
    }
   ]
  },
  "dalej": [
   [
    null,
    "np.printoptions (appearance only)"
   ],
   [
    null,
    ".astype(int) (truncation)"
   ],
   null,
   null
  ]
 },
 "metoda-np-printoptions": {
  "regula": "np.printoptions changes only HOW arrays are DISPLAYED (the number of decimal places, no 1e-05 notation) — the values inside stay untouched.",
  "na_tabeli": "with np.printoptions(precision=2, suppress=True): print(X)",
  "opis": "<p><code>precision</code> — decimal places in the printout; <code>suppress=True</code> — no scientific notation. Permanently: <code>np.set_printoptions(…)</code>.</p>",
  "sterowanie": {
   "dane": "if not {S}:\n    _o = 'suppress=False: small numbers next to large ones force NumPy into scientific notation (1.23e-05) — hard to read.'\nelif {P} == 0:\n    _o = '<span class=\"zle\">precision=0 — the numbers look rounded</span>, but the last line (True) shows that nothing changed inside.'\nelse:\n    _o = f'Inside the with block — {P} decimal places, no 1e-05 notation. After the block the printout goes back to normal, and the values are full all the time (True).'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "suppress=False",
     "uwaga": "Without suppress an array with a small number prints in scientific notation: 1.23456e+00 1.23e-05 2.505e+02."
    },
    {
     "etykieta": "it is only the look",
     "uwaga": "precision=0 prints \"1. 0. 250.\", but x[0] still equals 1.23456. <code>np.round</code> really rounds."
    }
   ]
  }
 },
 "metoda-np-clip": {
  "_nazwy": {
   "oceny": "grades"
  },
  "regula": "np.clip clips values to the range [a_min, a_max]: smaller ones become a_min, larger ones a_max, and the ones in between stay.",
  "sens": "Typical use: clipping unrealistic or outlying values — grades outside the 1–6 scale, probabilities outside 0–1.",
  "na_tabeli": "np.clip(a, 0, 100)",
  "opis": "<p><code>a_min</code> — the lower bound (None = none); <code>a_max</code> — the upper one (None = none). In pandas the same bounds have other names: <code>s.clip(lower=0, upper=10)</code>.</p>",
  "sterowanie": {
   "dane": "if _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'you have to give at least one bound (lower or upper).'\n    _rys = {'rzedy': [{'etykieta': 'oceny', 'komorki': oceny.tolist()}], 'opis': _o}\nelse:\n    _w = np.clip(oceny, a_min={LO}, a_max={HI}); _zm = [i for i, (a, b) in enumerate(zip(oceny.tolist(), _w.tolist())) if a != b]\n    _lo, _hi = {LO}, {HI}\n    _txt = ', '.join(t for t in [f'below {_lo} → {_lo}' if _lo is not None else '', f'above {_hi} → {_hi}' if _hi is not None else ''] if t)\n    _o = f'Changed <b>{len(_zm)}</b> of {len(oceny)}: {_txt}; the middle unchanged.'\n    if _lo is not None and _hi is not None and _lo > _hi: _o = f'<span class=\"zle\">a_min &gt; a_max</span> — everything became {_w[0]}, with no error. Check the order of the bounds.'\n    _rys = {'rzedy': [{'etykieta': 'oceny', 'komorki': oceny.tolist()}, {'etykieta': 'after clip', 'komorki': _w.tolist(), 'zle': _zm}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "bounds reversed",
     "uwaga": "<code>np.clip(x, 6, 4)</code> raises no error — everything turns into 4."
    },
    {
     "etykieta": "no bounds",
     "uwaga": "<code>a_min=None, a_max=None</code> → ValueError: One of max or min must be given. (In NumPy since 2.1 there is no error — the array stays unchanged)."
    },
    {
     "etykieta": "lower only",
     "uwaga": "<code>a_max=None</code> — clips only from below (e.g. age ≥ 0). The number 12 stays."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "np.percentile (bounds)"
   ],
   [
    null,
    "log loss (clipping probabilities)"
   ]
  ]
 },
 "metoda-numpy-dodatkowe-funkcje-5": {
  "regula": "np.maximum and np.minimum compare two arrays (or an array and a number) position by position and take the larger / smaller value at each position.",
  "sens": "Typical uses: \"no less than zero\" (<code>np.maximum(x, 0)</code> — that is ReLU from neural networks) and picking the larger of two values in every row, e.g. the higher of two prices.",
  "na_tabeli": "np.maximum(a, 0)  # negatives → 0",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "function"
    }
   ],
   "dane": "_f = lambda a: np.array2string(np.asarray(a), separator=', ')\ndef _kom(a, n=20):\n    _l = [round(v, 3) if isinstance(v, float) else v for v in np.asarray(a).ravel().tolist()]\n    return _l[:n] + (['…'] if len(_l) > n else [])\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('a and b must have the same length (or b is one number).' if 'broadcast' in _blad else '<code>np.max</code> is NOT np.maximum — the second argument is the axis, and the array has only axis 0.')\n    _rys = {'bez_rysunku': True, 'opis': _o}\nelse:\n    _w = np.{F}(a, b)\n    if '{F}' == 'max':\n        _o = f'<span class=\"zle\">np.max(a, 0) = {_w}</span> — one number (the largest in a; 0 is the axis), not \"no less than 0\" for every element. That is what <code>np.maximum</code> does.'\n        _rys = {'bez_rysunku': True, 'opis': _o}\n    else:\n        _o = f'Position by position: the {\"larger\" if \"{F}\" == \"maximum\" else \"smaller\"} of the two → {_f(_w)}.' + (' The number works as a \"floor\"/\"ceiling\" for every element.' if np.ndim(b) == 0 else '')\n        _rys = {'rzedy': [{'etykieta': 'a', 'komorki': a.tolist()}, {'etykieta': 'b', 'komorki': np.broadcast_to(b, a.shape).tolist()}, {'etykieta': '{F}', 'komorki': _w.tolist(), 'podswietl': [0, 1, 2, 3]}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "np.max instead of np.maximum",
     "uwaga": "<code>np.max(a, 0)</code> returns one number (8) — the second argument is the axis. \"ReLU\" is <code>np.maximum(a, 0)</code>."
    },
    {
     "etykieta": "different lengths",
     "uwaga": "Arrays of 4 and 2 elements → ValueError: operands could not be broadcast together."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "np.min / np.max (aggregation)"
   ],
   [
    null,
    "ReLU and other activations"
   ],
   null,
   [
    null,
    "np.maximum.accumulate (record so far)"
   ]
  ]
 },
 "lex-np-k-tryg": {
  "title": "Trigonometry",
  "intro": "<p>Angles in NumPy are given in radians.</p>"
 },
 "metoda-numpy-dodatkowe-funkcje-26": {
  "_nazwy": {
   "kat": "angle"
  },
  "regula": "np.sin and np.cos compute the sine and cosine for a whole array at once; angles are given in RADIANS.",
  "sens": "In the example an hour is turned into a point on a circle, so that 23:00 and 0:00 come out close to each other. This is how cyclic features are encoded for a model: the hour, the day of the week, the month.",
  "na_tabeli": "np.sin(2 * np.pi * hour / 24)",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "angle"
    },
    {
     "etykieta": "function"
    }
   ],
   "dane": "_f = lambda a: np.array2string(np.asarray(a), separator=', ')\ndef _kom(a, n=20):\n    _l = [round(v, 3) if isinstance(v, float) else v for v in np.asarray(a).ravel().tolist()]\n    return _l[:n] + (['…'] if len(_l) > n else [])\n_w = np.{F}(kat); _k = r'''{K}'''\nif _k == '90':\n    _o = f'<span class=\"zle\">{F}(90) = {round(float(_w), 3)}</span> — 90 is radians (over 14 turns), not degrees. Convert degrees: <code>np.radians(90)</code>.'\nelif _k == 'np.pi':\n    _o = f'{F}(π) = {_w:.3g} — ' + ('\"almost zero\": π in a computer is rounded. Compare with <code>np.isclose</code>.' if '{F}' == 'sin' else 'exactly −1.')\nelif _k.startswith('2 *'):\n    _o = f'The hours 0, 6, 12, 23 on a circle: {F} → {_f(np.round(_w, 2))}. 23 and 0 are neighbours (a cyclic feature).'\nelse:\n    _o = f'{F}({_k}) = {round(float(_w), 3)} — the angle in radians.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "degrees instead of radians",
     "uwaga": "<code>np.sin(90)</code> ≈ 0.894, not 1 — the function treats 90 as radians."
    },
    {
     "etykieta": "sin(π) ≠ 0",
     "uwaga": "<code>np.sin(np.pi)</code> = 1.2e-16 — fractions are approximate; == 0 gives False."
    }
   ]
  }
 },
 "metoda-numpy-dodatkowe-funkcje-19": {
  "regula": "np.arccos reverses the cosine — from a value between −1 and 1 it recovers the angle (in radians), and np.degrees turns radians into degrees.",
  "sens": "In ML this is how the angle between two vectors is computed: 0° = the same direction (very similar), 90° = nothing in common, 180° = opposite.",
  "na_tabeli": "np.degrees(np.arccos(np.clip(c, -1, 1)))",
  "opis": "<p><code>np.deg2rad(90)</code> → 1.5708 (degrees to radians — that is what <code>np.sin</code>, <code>np.cos</code> and a polar plot axis use); <code>np.rad2deg</code> = <code>np.degrees</code>, <code>np.radians</code> = <code>np.deg2rad</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "safeguard"
    },
    {
     "etykieta": "to degrees",
     "opcje": [
      null,
      [
       "— (radians)"
      ]
     ]
    }
   ],
   "dane": "_w = {D}(np.arccos({CL})); _c = {C}\nif _w != _w:\n    _o = '<span class=\"zle\">nan</span> — a cosine cannot exceed 1, and 1.0000001 is a typical rounding effect. A safeguard: <code>np.clip(c, -1, 1)</code>.'\nelif '{D}' == '':\n    _o = f'arccos returns <b>radians</b>: {round(float(_w), 3)}. To degrees — <code>np.degrees</code>.'\nelse:\n    _o = f'cos = {_c} → angle <b>{round(float(_w), 1)}°</b>. ' + ({0: 'The same direction.', 90: 'Perpendicular — \"nothing in common\".', 180: 'Opposite directions.'}.get(round(float(_w)), ''))\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "1.0000001",
     "uwaga": "A cosine similarity computed with rounding is sometimes 1.0000001 → arccos gives nan (with a warning). <code>np.clip</code> helps."
    },
    {
     "etykieta": "without degrees",
     "uwaga": "The arccos result is in radians: 0.5 → 1.047 (not 60)."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "np.linalg.norm (cosine similarity)"
   ],
   null,
   [
    null,
    "the angle between vectors"
   ]
  ]
 },
 "metoda-numpy-dodatkowe-funkcje-27": {
  "regula": "np.tanh \"squeezes\" every number into the range from −1 to 1: large positive → almost 1, large negative → almost −1, zero → 0.",
  "sens": "It is one of the activation functions in neural networks — it \"squeezes\" a neuron's signal into a safe range.",
  "na_tabeli": "np.tanh(a)",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "function",
     "opcje": [
      null,
      [
       "sigmoid"
      ]
     ]
    }
   ],
   "dane": "_f = lambda a: np.array2string(np.asarray(a), separator=', ')\ndef _kom(a, n=20):\n    _l = [round(v, 3) if isinstance(v, float) else v for v in np.asarray(a).ravel().tolist()]\n    return _l[:n] + (['…'] if len(_l) > n else [])\n_w = eval(r'''{F}''')\nif 'tanh' in r'''{F}''':\n    _o = f'tanh → {_f(np.round(_w, 3))}, always between −1 and 1, tanh(0) = 0.'\n    if (np.abs(x) >= 5).all(): _o = '<span class=\"zle\">5, 10 and 100 give almost the same (1.0)</span> — \"saturation\": for large |x| the function does not change, so the network hardly learns (vanishing gradient).'\nelse:\n    _o = f'Sigmoid → {_f(np.round(_w, 3))}: range 0…1, and σ(0) = 0.5 (tanh: −1…1, tanh(0) = 0).'\n_rys = {'krzywa': True, 'linie': [{'xy': [[t, float(np.tanh(t)) if 'tanh' in r'''{F}''' else float(1 / (1 + np.exp(-t)))] for t in np.linspace(-6, 6, 49).tolist()], 'etykieta': 'tanh' if 'tanh' in r'''{F}''' else 'σ'}], 'punkty': [[min(max(float(a), -6), 6), float(b)] for a, b in zip(x.tolist(), _w.tolist())], 'zakres_y': [-1.05, 1.05], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "saturation",
     "uwaga": "tanh(5) ≈ tanh(10) ≈ tanh(100) ≈ 1 — for large inputs the result stands still. That is why deep networks more often use ReLU."
    },
    {
     "etykieta": "sigmoid ≠ tanh",
     "uwaga": "A similar shape, a different range: sigmoid 0…1 (σ(0) = 0.5), tanh −1…1 (tanh(0) = 0)."
    }
   ]
  },
  "dalej": [
   [
    null,
    "activation functions"
   ],
   [
    null,
    "sigmoid"
   ],
   null,
   [
    null,
    "ReLU, not sigmoid"
   ]
  ]
 },
 "lex-np-k-wlasna": {
  "title": "Your own function on an array",
  "intro": "<p>When there is no ready function, you can \"teach\" your own one to work on a whole array.</p>"
 },
 "metoda-numpy-dodatkowe-funkcje-11": {
  "_nazwy": {
   "wysoki": "high",
   "niski": "low"
  },
  "regula": "np.vectorize wraps a function written for one value so that it can be called on a whole array — a convenience, not a speed-up (there is a loop under the hood).",
  "na_tabeli": "np.vectorize(f)(a)  # f = your function",
  "opis": "<p><code>pyfunc</code> — a function for one value; <code>otypes</code> — the result type (e.g. <code>[float]</code>), worth giving explicitly.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "function f"
    },
    {
     "etykieta": "call"
    }
   ],
   "dane": "_f = lambda a: np.array2string(np.asarray(a), separator=', ')\ndef _kom(a, n=20):\n    _l = [round(v, 3) if isinstance(v, float) else v for v in np.asarray(a).ravel().tolist()]\n    return _l[:n] + (['…'] if len(_l) > n else [])\n_wyw = r'''{WYW}'''\nif _blad:\n    if 'ambiguous' in _blad:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'a function with <code>if</code> on a whole array does not know whether \"x &gt; 50\" is yes or no (because it differs for each element). Hence vectorize or <code>np.where</code>.'\n    else:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'otypes=[float], but the function returns strings — the result type must match.'\nelse:\n    _w = eval(_wyw)\n    _o = f'f called in turn for every element → {_f(_w)}. It is a loop in disguise (convenience, not speed) — faster: <code>np.where</code>.'\n    if 'otypes' not in _wyw and _w.dtype.kind == 'i' and '/' in r'''{FUN}''':\n        _o = f'<span class=\"zle\">{_f(_w)} — fractions cut off!</span> Without otypes the FIRST call sets the result type: f(30) = 0 (int), so 70 / 4 = 17.5 → 17. Give <code>otypes=[float]</code>.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "f(x) on an array",
     "uwaga": "A function with if called on a whole array → ValueError: The truth value of an array … is ambiguous."
    },
    {
     "etykieta": "without otypes",
     "uwaga": "The first result f(30) = 0 is int, so the whole result array is int: 17.5 → 17. Give <code>otypes=[float]</code>."
    }
   ]
  },
  "dalej": [
   [
    null,
    "np.where (faster)"
   ],
   [
    null,
    "np.select (several conditions)"
   ],
   [
    null,
    ".apply in pandas"
   ],
   [
    null,
    "vectorization instead of loops"
   ]
  ]
 },
 "agregacje-statystyczne-i-parametr-axis": {
  "title": "Summaries",
  "intro": "<p>One number out of many: the sum, the mean, the extreme values, the spread. The <code>axis</code> parameter computes them separately for each column or row.</p>"
 },
 "metoda-agregacje-statystyczne-i-parametr-axis-1": {
  "_nazwy": {
   "sprzedaz": "sales",
   "wiersze": "rows",
   "sklep": "shop",
   "kolumny": "columns",
   "sty": "jan",
   "lut": "feb"
  },
  "regula": "np.sum adds the elements and np.mean computes their mean — of the whole array or separately for each column (axis=0) or each row (axis=1).",
  "sens": "In the example the sum over axis=0 is the result of each month, and the mean over axis=1 — of each shop. First ask \"what do I want a result for?\", then pick the axis.",
  "na_tabeli": "X.mean(axis=0)  # mean of each column",
  "opis": "<p><code>axis</code> — None: everything; 0: each column; 1: each row. <code>keepdims=True</code> — keeps the dimension (a (2, 1) result instead of (2,)).</p><p><code>np.mean(x, dtype=np.float64)</code> — the mean computed in a more precise type (with <code>float32</code> / <code>float16</code>, e.g. from a network, a sum of many numbers loses precision); for integers the result is a float anyway.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data",
     "opcje": [
      [
       "full"
      ],
      [
       "with a gap"
      ]
     ]
    },
    {
     "etykieta": "function",
     "opcje": [
      null,
      null,
      [
       "sum (Python)"
      ]
     ]
    },
    {
     "opcje": [
      [
       "none"
      ]
     ]
    }
   ],
   "dane": "_s2 = lambda a: [[('nan' if v != v else round(v, 1) if isinstance(v, float) else v) for v in (r if isinstance(r, list) else [r])] for r in (a.tolist() if np.ndim(a) == 2 else [a.tolist()])]\n_l1 = lambda a: [('nan' if v != v else round(v, 1) if isinstance(v, float) else v) for v in np.ravel(a).tolist()]\n_F, _A = '{F}', '{A}'\n_nan = bool(np.isnan(sprzedaz).any())\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'the built-in <code>sum()</code> is a Python function — it does not know <code>axis</code>. For arrays: <code>np.sum(x, axis=…)</code>.'\n    _rys = {'bez_rysunku': True, 'opis': _o}\nelse:\n    _w = {F}(sprzedaz{A})\n    _co = 'sum' if 'sum' in _F else 'mean'\n    if _F == 'sum':\n        _pas = 'kolumny'\n        _o = f'<span class=\"zle\">The built-in sum() adds the ROWS together</span> → one number per column {_l1(_w)}, not one sum of everything. For arrays: <code>np.sum</code>.'\n    elif _A == '':\n        _pas = 'calosc'; _o = f'Without axis: the {_co} of ALL cells → one number ({_l1(_w)[0]}).'\n    elif '0' in _A:\n        _pas = 'kolumny'; _o = f'axis=0 \"squashes\" the rows: the {_co} of each COLUMN (month) → {_l1(_w)}.'\n    else:\n        _pas = 'wiersze'; _o = f'axis=1 \"squashes\" the columns: the {_co} of each ROW (shop) → {_l1(_w)}.'\n    if _nan and _F != 'sum':\n        _o = '<span class=\"zle\">One gap (nan) → the result is nan</span> in the whole band it lies in. <code>np.nansum</code> / <code>np.nanmean</code> compute without gaps.'\n    _rys = {'dane': _s2(sprzedaz), 'pasma': _pas, 'wynik': _l1(_w), 'etw': ['shop A', 'shop B'], 'etk': ['jan', 'feb', 'mar'], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "axis=0 means columns",
     "uwaga": "axis=0 \"squashes\" the rows — you get one number per COLUMN (month), not per shop. Per shop: axis=1."
    },
    {
     "etykieta": "Python sum()",
     "uwaga": "The built-in <code>sum()</code> on a 2D array adds the rows together → [180, 215, 200], not one sum of 595."
    },
    {
     "etykieta": "missing data",
     "uwaga": "One nan → <code>np.mean</code> returns nan. <code>np.nanmean</code> / <code>np.nansum</code> skip gaps."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "np.average (weighted)"
   ],
   [
    null,
    "keepdims and shares"
   ],
   [
    null,
    ".sum() in pandas"
   ]
  ]
 },
 "metoda-np-min-max": {
  "_nazwy": {
   "temperatury": "temperatures",
   "tygodnie": "weeks",
   "dni": "days",
   "pon": "mon",
   "wt": "tue",
   "śr": "wed"
  },
  "regula": "np.min and np.max return the smallest and largest value of an array — with axis, separately for each column or each row.",
  "na_tabeli": "X.max(axis=0)",
  "opis": "<p><code>axis</code> — None: the whole array; 0: each column; 1: each row.</p><p><code>np.ptp(x)</code> (\"peak to peak\") — the range = max − min in one call (with <code>axis</code>, like min and max); in pandas: <code>s.max() - s.min()</code>.</p><p><code>keepdims=True</code> — the result keeps an axis of length 1 (shape (3, 1) instead of (3,)), so it subtracts from each row right away. Example: <code>z - z.max(axis=1, keepdims=True)</code> — this is how a safe softmax is computed (no overflow with large numbers).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data",
     "opcje": [
      [
       "full"
      ],
      [
       "with a gap"
      ],
      [
       "empty"
      ]
     ]
    },
    {
     "etykieta": "function",
     "opcje": [
      null,
      null,
      [
       "max (Python)"
      ]
     ]
    },
    {
     "opcje": [
      [
       "none"
      ]
     ]
    }
   ],
   "dane": "_s2 = lambda a: [[('nan' if v != v else round(v, 1) if isinstance(v, float) else v) for v in (r if isinstance(r, list) else [r])] for r in (a.tolist() if np.ndim(a) == 2 else [a.tolist()])]\n_l1 = lambda a: [('nan' if v != v else round(v, 1) if isinstance(v, float) else v) for v in np.ravel(a).tolist()]\n_F, _A = '{F}', '{A}'\nif _blad:\n    _b = _blad or ''\n    if 'zero-size' in _b or 'empty' in _b: _t = 'an empty array has no smallest or largest value — check <code>x.size</code> before computing.'\n    elif 'axis' in _b and _F == 'max': _t = 'the built-in <code>max()</code> does not know <code>axis</code>.'\n    elif 'ambiguous' in _b: _t = 'the built-in <code>max()</code> compares whole ROWS with each other — and comparing arrays gives an array of True/False, not one yes/no. For arrays: <code>np.max</code>.'\n    else: _t = 'an empty 1D array has no axis 1.'\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t\n    _rys = {'bez_rysunku': True, 'opis': _o}\nelse:\n    _w = {F}(temperatury{A})\n    _co = 'smallest' if 'min' in _F else 'largest'\n    _pas = 'calosc' if _A == '' else 'kolumny' if '0' in _A else 'wiersze'\n    _o = f'Without axis: the {_co} value of the whole array → {_l1(_w)[0]}.' if _A == '' else (f'axis=0: the {_co} in each column (day) → {_l1(_w)}.' if '0' in _A else f'axis=1: the {_co} in each row (week) → {_l1(_w)}.')\n    if np.isnan(temperatury).any(): _o = '<span class=\"zle\">nan \"wins\" every comparison</span> — np.max / np.min with a gap return nan. Without gaps: <code>np.nanmax</code> / <code>np.nanmin</code>.'\n    _rys = {'dane': _s2(temperatury), 'pasma': _pas, 'wynik': _l1(_w), 'etw': ['week 1', 'week 2'], 'etk': ['Mon', 'Tue', 'Wed'], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "Python max()",
     "uwaga": "The built-in <code>max()</code> on a 2D array → ValueError: The truth value of an array … is ambiguous."
    },
    {
     "etykieta": "missing data",
     "uwaga": "With one nan <code>np.max</code> returns nan. <code>np.nanmax</code> skips gaps."
    },
    {
     "etykieta": "empty array",
     "uwaga": "<code>np.max([])</code> → ValueError: zero-size array to reduction operation maximum which has no identity."
    }
   ]
  },
  "dalej": [
   [
    null,
    "np.argmax (where?)"
   ],
   [
    null,
    "np.maximum (pair by pair)"
   ],
   null,
   null
  ]
 },
 "metoda-np-std": {
  "_nazwy": {
   "czas": "commute",
   "minuty": "minutes",
   "dojazdu": "of_commute",
   "w": "over",
   "dni": "days",
   "ostatni": "last",
   "dzień": "day",
   "ustawiasz": "set",
   "suwakiem": "by_slider",
   "średnia": "Mean",
   "mediana": "Median"
  },
  "regula": "np.std computes the standard deviation — how much values typically differ from the mean; small = similar data, large = widely spread.",
  "sens": "In the example commutes take 24.4 min on average and std is 1.4 — the days are alike. Move the last day: std grows. The mean alone does not tell whether the days are even or very different.",
  "na_tabeli": "np.std(a, ddof=1)",
  "opis": "<p><code>ddof</code> — 0: divides by n (the NumPy default); 1: by n−1 (a sample, like pandas). <code>axis</code> — as in np.mean.</p>",
  "na5": {
   "kroki": [
    [
     null,
     null,
     "the centre of the data"
    ],
    [
     null,
     null,
     "how far each value is from the mean"
    ],
    [
     null,
     null,
     "squares (so minuses do not cancel pluses) and the sum: 9+1+1+1+0+0+4+16"
    ],
    [
     null,
     null,
     "variance: 32 / 8 (NumPy divides by n)"
    ],
    [
     null,
     null,
     "the square root of 4 → back in data units"
    ],
    [
     null,
     null,
     "the sample version: √(32 / 7) — this is how pandas computes"
    ]
   ],
   "wniosek": "std is \"the typical distance from the mean\" in data units. NumPy divides by n by default, pandas by n − 1 — with small samples the results differ."
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "last day"
    },
    null
   ],
   "dane": "_m, _s, _me = float(np.mean(czas)), float(np.std(czas, ddof={D})), float(np.median(czas))\n_o = f'On average {_m:.1f} min, typically ±{_s:.1f} min from the mean (ddof={D}). The bar = mean ± std.'\nif {X} >= 50: _o = f'<span class=\"zle\">One late day ({X} min) blew std up to {_s:.1f}</span> — the median is still {_me:g}. The deviation, like the mean, follows outliers.'\nif '{D}' == '1': _o += f' ddof=1 divides by n−1 = 4 (this is how pandas computes) → std larger than with ddof=0 ({np.std(czas):.1f}).'\n_rys = {'min': 10, 'max': max(95, {X} + 5), 'punkty': [{'x': int(v), 'et': ''} for v in czas.tolist()] + [{'x': _m, 'et': f'mean {_m:.1f}', 'kolor': '#2d6a8f'}], 'przedzial': [_m - _s, _m + _s], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "one outlier",
     "uwaga": "A 90-minute day pushes std from 1.4 to 26.3 — the median barely moves. With outliers look at the median too."
    },
    {
     "etykieta": "ddof as in pandas",
     "uwaga": "NumPy divides by n by default (ddof=0), pandas by n−1 (ddof=1) — the same data, a different std."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    ".std() in pandas"
   ],
   [
    null,
    "StandardScaler (divides by std)"
   ]
  ]
 },
 "metoda-26-statystyki-opisowe-i-zmiennosc-5": {
  "_nazwy": {
   "pomiarów": "measurements",
   "wzrostu": "of_height",
   "wokół": "around",
   "suwak": "slider",
   "rozsuwa": "spreads",
   "je": "them",
   "od": "from",
   "środka": "the_centre",
   "wariancja": "variance"
  },
  "regula": "np.var computes the variance — the mean SQUARE of the distance of values from the mean; the larger it is, the more spread out the data are.",
  "sens": "Variance comes out in squared units (cm²), so it is hard to read directly — that is why its square root, the standard deviation, is usually reported (2.83 cm; 8.16 cm in the ➕ <code>sqrt()</code> example).",
  "na_tabeli": "np.var(a, ddof=1)",
  "opis": "<p><code>ddof</code> — 0: divides by n (default); 1: by n−1 (a sample). <code>axis</code> — as in np.mean.</p><p><code>x.var(axis=0, keepdims=True)</code> — the result keeps the axis (shape (1, columns)), so it divides every row right away; this is how BatchNorm standardises: <code>(x - x.mean(axis=0, keepdims=True)) / np.sqrt(x.var(axis=0, keepdims=True) + 1e-5)</code>.</p>",
  "na5": {
   "kroki": [
    [
     null,
     null,
     "the centre"
    ],
    [
     null,
     null,
     "distances from the mean"
    ],
    [
     null,
     null,
     "squares: minuses disappear, large deviations grow"
    ],
    [
     null,
     null,
     "the mean of the squares: 10 / 5"
    ],
    [
     null,
     null,
     "the sample version: 10 / 4"
    ],
    [
     null,
     null,
     "spread 2× larger → variance 4× larger"
    ],
    [
     null,
     null,
     "std = √2 — readable, in data units"
    ]
   ],
   "wniosek": "Variance is the mean square of the deviation from the mean. It grows with the square of the spread, and its square root is std."
  },
  "inne_kody": [
   {
    "opis": "another example — adds: sqrt"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "spread k"
    },
    null,
    {
     "etykieta": "unit",
     "opcje": [
      null,
      [
       "metres (/ 100)"
      ]
     ]
    }
   ],
   "dane": "_v, _s = float(np.var(x, ddof={D})), float(np.std(x, ddof={D}))\n_j = 'm' if '/' in '{J}' else 'cm'\n_o = f'Variance = {_v:.4g} {_j}² (the mean SQUARE of the distance from the mean), std = √variance = {_s:.4g} {_j} — in data units.'\nif {K} == 0: _o = 'All measurements equal → zero spread: variance 0 and std 0.'\nif _j == 'm' and {K}: _o = f'<span class=\"zle\">Data in metres: the variance fell 10 000 times</span> ({_v:.4g} m²), and std only 100 times ({_s:.4g} m). Variance has squared units — that is why std is compared.'\nelif '{D}' == '1' and {K}: _o += ' ddof=1 divides the sum of squares by n−1 = 4, not by 5 → a larger result.'\n_rys = {'min': 1.6 if _j == 'm' else 160, 'max': 1.8 if _j == 'm' else 180, 'punkty': [{'x': float(v), 'et': ''} for v in x.tolist()], 'przedzial': [float(x.mean()) - _s, float(x.mean()) + _s], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "metres instead of cm",
     "uwaga": "The same people in metres: variance 8 cm² → 0.0008 m² (÷10 000), std 2.83 cm → 0.0283 m (÷100)."
    },
    {
     "etykieta": "ddof=1",
     "uwaga": "The sample variance (as in pandas) divides by n−1: 40 / 4 = 10 instead of 40 / 5 = 8."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "np.cov (the variance of two features)"
   ]
  ]
 },
 "metoda-np-average": {
  "_nazwy": {
   "oceny": "grades",
   "wagi": "weights_",
   "kolokwium": "midterm",
   "kartkówka": "quiz",
   "projekt": "project",
   "zwykła": "plain",
   "ważona": "weighted"
  },
  "regula": "np.average computes a weighted mean: each element can count differently (have a different weight) — without weights it is an ordinary mean.",
  "sens": "In the example the plain mean of the grades is 4.0 and the weighted one 4.33, because the 5 from the midterm weighs the most. The same with shops: one has an average basket of 50 (90 customers), the other 100 (10 customers). The plain mean is 75, weighted by the number of customers it is 55 — and that one tells how much one CUSTOMER spends on average.<p>You compute the mean the same way when you only have data in ranges (\"0–10: 2 people, 10–20: 5, 20–30: 3\"). You replace each class with its midpoint and weight it by the number of people: <code>np.average([5, 15, 25], weights=[2, 5, 3])</code> = 16. The plain mean of the midpoints (15) ignores how many people are in each class. It is an approximation: the true mean can differ by at most half the class width.</p>",
  "na_tabeli": "np.average(prices, weights=quantities)",
  "opis": "<p><code>weights</code> — the weights (they do not have to add up to 1, NumPy divides by their sum itself); <code>axis</code> — as in np.mean.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "midterm weight"
    },
    {
     "etykieta": "quiz weight"
    },
    {
     "etykieta": "project weight"
    },
    {
     "etykieta": "function"
    }
   ],
   "dane": "_wg = [{W1}, {W2}, {W3}]\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('all weights = 0 — there is nothing to divide by (the sum of weights is 0).' if 'Zero' in (_blad or '') else '<code>np.mean</code> has no <code>weights</code> parameter — <code>np.average</code> computes a weighted mean.')\n    _rys = {'min': 2, 'max': 6, 'punkty': [{'x': int(o), 'et': f'{o} (weight {w})'} for o, w in zip(oceny.tolist(), _wg)], 'opis': _o}\nelse:\n    _a = float(np.average(oceny, weights=_wg)); _m = float(np.mean(oceny))\n    _ud = ', '.join(f'{o} → {w}/{sum(_wg)}' for o, w in zip(oceny.tolist(), _wg))\n    _o = f'Each grade counts by its weight ({_ud}) → weighted {_a:.2f}, plain {_m:.2f}.'\n    if len(set(_wg)) == 1: _o = f'Equal weights = the plain mean ({_a:.2f}).'\n    elif 0 in _wg: _o += ' Weight 0 = this grade does not count at all.'\n    _rys = {'min': 2, 'max': 6, 'punkty': [{'x': int(o), 'et': f'{o} (weight {w})'} for o, w in zip(oceny.tolist(), _wg)] + [{'x': _a, 'et': f'weighted {_a:.2f}', 'kolor': '#2d6a8f'}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "all weights 0",
     "uwaga": "The sum of weights = 0 → ZeroDivisionError: Weights sum to zero, can't be normalized."
    },
    {
     "etykieta": "np.mean with weights",
     "uwaga": "<code>np.mean(x, weights=…)</code> → TypeError: mean() got an unexpected keyword argument 'weights'."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "np.bincount with weights"
   ],
   [
    null,
    "np.dot (sum of products)"
   ],
   [
    null,
    "pd.cut (data into classes)"
   ]
  ]
 },
 "metoda-numpy-dodatkowe-funkcje-29": {
  "regula": "np.prod multiplies all the elements of an array together (the product) — just as sum adds them.",
  "sens": "In the ➕ <code>axis=</code> example the price changes +5%, +10% and −5% together give ×1.0973, i.e. +9.73% — not +10%, as adding the percentages would suggest.",
  "na_tabeli": "np.prod(1 + rates) - 1  # total return",
  "opis": "<p><code>axis</code> — as in np.sum; <code>dtype</code> — the type to compute in (e.g. float when the product will be huge).</p>",
  "inne_kody": [
   {
    "opis": "another example — adds: axis="
   }
  ],
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "type"
    }
   ],
   "dane": "import math\n_w = np.prod(x); _p = math.factorial({N})\nif {N} == 0: _o = 'An empty array → <b>1</b>. The product of \"nothing\" is 1 (just as the sum of nothing is 0) — no error.'\nelif '{T}' == 'int64' and int(_w) != _p: _o = f'<span class=\"zle\">int64 overflow: {_w}</span> — the true {N}! = {_p}. NumPy raises no error, the number \"wraps around\". For large products: float or a sum of logarithms.'\nelif '{T}' == 'float64' and {N} > 18: _o = f'float64 → {float(_w):.6g}: the order of magnitude is right, but the last digits are approximate (true: {_p}).'\nelse: _o = f'1 · 2 · … · {N} = {N}! = <b>{_w:g}</b>.' if '{T}' == 'float64' else f'1 · 2 · … · {N} = {N}! = <b>{_w}</b>.'\n_rys = {'rzedy': [{'etykieta': 'x', 'komorki': [int(v) for v in x.tolist()][:20] + (['…'] if {N} > 20 else [])}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "overflow",
     "uwaga": "21! does not fit in int64 — <code>np.prod</code> silently gives a negative number (−4249290049419214848)."
    },
    {
     "etykieta": "empty array",
     "uwaga": "The product of an empty array = 1 — not 0 and not an error."
    }
   ]
  },
  "dalej": [
   [
    null,
    "np.cumprod (cumulative)"
   ],
   null,
   [
    null,
    "np.log (sum of logarithms)"
   ],
   [
    null,
    "int / float types"
   ]
  ]
 },
 "metoda-numpy-dodatkowe-funkcje-20": {
  "_nazwy": {
   "kwoty": "amounts"
  },
  "regula": "np.count_nonzero counts how many elements are different from zero — and on a boolean mask: how many times the condition was met (True).",
  "na_tabeli": "np.count_nonzero(a > 100)",
  "opis": "<p><code>axis</code> — counts separately for each column (0) or row (1).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data",
     "opcje": [
      [
       "full"
      ],
      [
       "with a gap"
      ]
     ]
    },
    {
     "etykieta": "expression"
    }
   ],
   "dane": "_E = r'''{E}'''\n_w = {E}\n_m = (kwoty > 100) if '>' in _E else (kwoty != 0)\n_o = {'np.count_nonzero(kwoty)': f'Counts the elements different from zero → {_w}.', 'np.count_nonzero(kwoty > 100)': f'On a mask True counts as 1 → {_w} amounts above 100.',\n      'len(kwoty > 100)': f'<span class=\"zle\">len(mask) = {_w}</span> — the length of the mask (how many elements AT ALL), not how many True. To count: <code>np.count_nonzero</code> or <code>.sum()</code>.',\n      '(kwoty > 100).sum()': f'The sum of the mask — the same as count_nonzero → {_w}.'}[_E]\nif np.isnan(kwoty).any() and _E == 'np.count_nonzero(kwoty)': _o = f'<span class=\"zle\">nan is not zero</span> — the gap was counted too ({_w}). Handle gaps first.'\n_rys = {'rzedy': [{'etykieta': 'kwoty', 'komorki': ['nan' if v != v else int(v) for v in kwoty.tolist()], 'podswietl': [i for i, v in enumerate(_m.tolist()) if v], 'zle': [i for i, v in enumerate(kwoty.tolist()) if v != v]}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "len instead of a counter",
     "uwaga": "<code>len(kwoty &gt; 100)</code> = 5 — the length of the mask, not the number of True (2)."
    },
    {
     "etykieta": "nan counts",
     "uwaga": "A gap (nan) is \"different from zero\" — <code>np.count_nonzero</code> will count it like an ordinary amount."
    }
   ]
  },
  "dalej": [
   [
    null,
    "mask > threshold"
   ],
   null,
   [
    null,
    "np.unique (how many of each)"
   ],
   null
  ]
 },
 "lex-np-k-polozenie": {
  "title": "Median and percentiles",
  "intro": "<p>Values located at a fixed place in the sorted data.</p>"
 },
 "metoda-agregacje-statystyczne-i-parametr-axis-3": {
  "_nazwy": {
   "czasy": "times",
   "minuty": "minutes",
   "obsługi": "of_service",
   "średnia": "Mean"
  },
  "regula": "np.median returns the middle value (half of the data smaller, half larger), and np.percentile(x, q) — the value below which q% of the data lie.",
  "sens": "In the ➕ <code>median()</code> example one salary of 50 000 pulls the mean up to 13 800, although a typical employee earns 5000 — the median is robust to such extremes. Percentiles 25 and 75 (4500 and 5500) show where the middle half of the salaries lies.<p>A percentile is a place in the field, not a distance: \"the 90th percentile of loading time = 4 s\" means that 90% of visits load within 4 s — not \"90% of the maximum\". The other way round: <code>stats.percentileofscore(dane, x, kind=\"weak\")</code> tells you which percentile the value x has (grade 5 in [2, 3, 3, 4, 4, 4, 5, 5, 6, 6] → 80). With skewed data (times, prices, incomes) percentiles describe the field more fairly than the mean.</p>",
  "na_tabeli": "np.percentile(a, 90)",
  "opis": "<p><code>q</code> — a percentile 0–100 (in <code>np.quantile</code>: a fraction 0–1), can be a list [25, 75]; <code>axis</code> — as in np.mean.</p>",
  "na5": {
   "kroki": [
    [
     null,
     null,
     "first a queue from the smallest"
    ],
    [
     null,
     null,
     "the middle of 5 numbers — the third"
    ],
    [
     null,
     null,
     "even count: the mean of the two middle ones (4 + 5) / 2"
    ],
    [
     null,
     null,
     "Q1 and Q3: a quarter of the data below 4, three quarters below 7"
    ],
    [
     null,
     null,
     "IQR — the width of the \"middle half\" of the data"
    ],
    [
     null,
     null,
     "add an extreme number 100: the mean jumps from 5.4 to 21.17"
    ],
    [
     null,
     null,
     "…and the median barely moves: from 5 to 6"
    ],
    [
     null,
     null,
     "pitfall: 0.25 is the 0.25th percentile, almost the minimum (Q1 is 25)"
    ]
   ],
   "wniosek": "The median and percentiles look at the ORDER, not at the size of the extreme values — that is why they are robust to outliers."
  },
  "inne_kody": [
   {
    "opis": "another example — adds: median"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data",
     "opcje": [
      [
       "ordinary"
      ],
      [
       "with a record"
      ],
      [
       "with a gap"
      ]
     ]
    },
    {
     "etykieta": "function"
    },
    null
   ],
   "dane": "_F, _Q = '{F}', {Q}\n_pk = [{'x': float(v), 'et': ''} for v in czasy.tolist() if v == v]\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>np.quantile</code> takes fractions 0–1 (0.5 = half). <code>np.percentile</code> takes numbers 0–100.'\n    _rys = {'min': 0, 'max': float(np.nanmax(czasy)) + 5, 'punkty': _pk, 'opis': _o}\nelse:\n    _w = float(np.{F}(czasy, {Q})); _sr = float(czasy.mean())\n    _proc = _Q if _F == 'percentile' else _Q * 100\n    _o = f'Below {_w:g} min lie about {_proc:g}% of the times.' + (' This is the median (the middle of the data).' if _proc == 50 else '')\n    if _F == 'percentile' and _Q < 1: _o = f'<span class=\"zle\">q={_Q} is {_Q}%, not half</span> → {_w:g}, almost the smallest value. The median: <code>np.percentile(x, 50)</code> or <code>np.quantile(x, 0.5)</code>.'\n    if np.isnan(czasy).any(): _o = '<span class=\"zle\">One gap (nan) → the result is nan.</span> <code>np.nanpercentile</code> / <code>np.nanmedian</code> skip gaps.'\n    elif czasy.max() > 100 and _proc == 50: _o = f'The 600-minute record pushed the mean up to {_sr:g}, and the median is still {_w:g} — the median is robust to outliers.'\n    _pk = _pk + ([{'x': _w, 'et': f'result {_w:g}', 'kolor': '#2d6a8f'}] if _w == _w else []) + [{'x': _sr, 'et': f'mean {_sr:g}', 'kolor': '#6b7d3a'}] if _sr == _sr else _pk\n    _rys = {'min': 0, 'max': float(np.nanmax(czasy)) + 5, 'punkty': _pk, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "q=0.5 in percentile",
     "uwaga": "<code>np.percentile(x, 0.5)</code> is half a percent (≈ 12.1), not the median (21)."
    },
    {
     "etykieta": "quantile(…, 50)",
     "uwaga": "<code>np.quantile</code> wants a fraction: q=50 → ValueError: Quantiles must be in the range [0, 1]."
    },
    {
     "etykieta": "a record in the data",
     "uwaga": "600 instead of 60: the mean jumps from 26.5 to 80.5, the median stays 21."
    },
    {
     "etykieta": "missing data",
     "uwaga": "One nan → the result is nan. <code>np.nanpercentile</code> skips gaps."
    }
   ]
  },
  "dalej": [
   [
    null,
    "median vs mean"
   ],
   [
    null,
    "np.clip (trimming the tail)"
   ],
   [
    null,
    "boxplot = quartiles"
   ]
  ]
 },
 "lex-np-k-kolejne": {
  "title": "Differences and running sums",
  "intro": "<p>Operations on consecutive elements: the change from step to step and the sum from the start.</p>"
 },
 "metoda-numpy-dodatkowe-funkcje-28": {
  "_nazwy": {
   "sprzedaz": "sales",
   "zmiana": "change"
  },
  "regula": "np.diff computes the differences between neighbours (the next minus the previous) — it shows how much something rose or fell from step to step.",
  "sens": "The result is 1 shorter than the data (6 numbers → 5 differences). In the example: 20, −5, 25, 40, −5.",
  "na_tabeli": "np.diff(a)",
  "opis": "<p><code>n</code> — how many times to take differences; <code>prepend</code> / <code>append</code> — attach a value at the front / back (a result of the same length); <code>axis</code> — the axis.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "type"
    },
    null,
    {
     "opcje": [
      [
       "none"
      ]
     ]
    }
   ],
   "dane": "_ok = np.diff(sprzedaz.astype(np.int64), n={N}{P}).tolist()\n_zm = zmiana.tolist()\n_zle = [i for i, (a, b) in enumerate(zip(_zm, _ok)) if a != b]\n_o = f'Each number = the next minus the previous: {_zm}. The result is shorter by {len(sprzedaz) - len(zmiana)}.' if {N} == 1 else f'n=2 is <b>the difference of differences</b> (whether the growth speeds up), not the change every 2 days → {_zm}. Shorter by 2.'\nif '{P}': _o += ' prepend attaches a value at the front → the first difference is 0, the length is that of the data.'\nif _zle: _o = f'<span class=\"zle\">uint8 knows no negative numbers</span>: the drop −5 \"wrapped around\" into {_zm[_zle[0]]}. Change the type before diff: <code>.astype(int)</code>.'\n_rys = {'rzedy': [{'etykieta': 'sprzedaz', 'komorki': sprzedaz.tolist()}, {'etykieta': 'diff', 'komorki': _zm, 'zle': _zle}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a type without minus",
     "uwaga": "On uint8 (e.g. pixels, small counters) the drop 120 → 115 gives 251 instead of −5 — with no error."
    },
    {
     "etykieta": "n=2",
     "uwaga": "<code>n=2</code> computes the difference of differences (acceleration), not the change every two steps."
    }
   ]
  },
  "dalej": [
   [
    null,
    "np.cumsum (the inverse)"
   ],
   [
    null,
    ".shift / .diff in pandas"
   ],
   [
    null,
    "np.argmax (the biggest jump)"
   ],
   [
    null,
    "int8 / uint8 types"
   ]
  ]
 },
 "metoda-np-cumsum": {
  "_nazwy": {
   "wplywy": "income"
  },
  "regula": "np.cumsum computes a running sum: each element of the result is the sum of all values from the start up to that place.",
  "sens": "The last number is the sum of everything, and a repeated value (150, 150) means a period with no income. On a chart a running sum never falls when the values are positive.",
  "na_tabeli": "np.cumsum(a)",
  "opis": "<p><code>axis</code> — the axis (without it a 2D array is flattened); <code>np.cumprod</code> — a running product; <code>np.nancumsum</code> — skips gaps.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data",
     "opcje": [
      null,
      [
       "with a gap"
      ],
      null
     ]
    },
    {
     "etykieta": "function"
    },
    {
     "opcje": [
      [
       "none"
      ]
     ]
    }
   ],
   "dane": "_F, _A = '{F}', '{A}'\n_w = np.{F}(wplywy{A})\n_we = ['nan' if v != v else int(v) for v in np.ravel(wplywy).tolist()]\n_wy = ['nan' if v != v else round(v) for v in np.ravel(_w).tolist()]\n_o = {'cumsum': 'Each number = the sum from the start up to this place (the balance).', 'nancumsum': 'nancumsum counts gaps as 0 — the balance goes on.', 'cumprod': 'cumprod multiplies cumulatively — with amounts (a zero in the middle) everything after it is 0; it is meant for multipliers, e.g. 1.05, 1.10…'}[_F]\nif np.ndim(wplywy) == 2 and not _A: _o = f'<span class=\"zle\">A 2D array without axis was flattened</span> → a 1D result with {np.size(_w)} elements. Cumulatively down the columns: <code>axis=0</code>.'\nelif np.ndim(wplywy) == 2: _o = 'axis=0: cumulatively down each column — the shape stays (2, 2).'\nelif np.isnan(wplywy).any() and _F != 'nancumsum': _o = '<span class=\"zle\">From the gap (nan) on, only nan</span> — every sum \"from the start\" contains the gap. <code>np.nancumsum</code> skips gaps.'\n_rys = {'rzedy': [{'etykieta': 'wplywy', 'komorki': _we, 'zle': [i for i, v in enumerate(_we) if v == 'nan']}, {'etykieta': _F, 'komorki': _wy, 'zle': [i for i, v in enumerate(_wy) if v == 'nan']}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "missing data",
     "uwaga": "One nan → all later sums are nan. <code>np.nancumsum</code> treats a gap as 0."
    },
    {
     "etykieta": "2D without axis",
     "uwaga": "On a 2D array without <code>axis</code> cumsum flattens the data: the result [100, 150, 150, 350] instead of a table."
    }
   ]
  },
  "dalej": [
   [
    null,
    "np.diff (the inverse)"
   ],
   null,
   null,
   [
    null,
    "np.searchsorted (a threshold on the sum)"
   ],
   [
    null,
    "np.maximum.accumulate (best so far)"
   ]
  ]
 },
 "lex-np-k-zaleznosci": {
  "title": "The relationship of two features",
  "intro": "<p>Whether two variables grow together or the opposite way.</p>"
 },
 "metoda-numpy-dodatkowe-funkcje-12": {
  "_nazwy": {
   "godziny": "hours",
   "nauki": "of_study",
   "punkty": "points",
   "ostatni": "the_last",
   "ustawiasz": "set",
   "suwakiem": "by_slider",
   "tabela": "table",
   "wierszy": "rows",
   "kolumny": "columns",
   "korelacje": "correlations"
  },
  "regula": "np.corrcoef tells you whether two features grow together (close to +1), the opposite way (close to −1) or independently (close to 0); np.cov says the same, but in data units, so it is hard to compare.",
  "sens": "In the example 0.995 means: the more hours of study, the almost always better the score. Note: a high correlation does not prove that one causes the other, and it catches only a \"straight-line\" relationship.",
  "na_tabeli": "np.corrcoef(X, rowvar=False)",
  "opis": "<p><code>rowvar</code> — True (default): variables in ROWS; False: in columns (as in a data table). <code>np.cov(…, ddof=)</code> — divides by n−1 by default.</p>",
  "na5": {
   "kroki": [
    [
     null,
     null,
     "deviations of x from the mean 3"
    ],
    [
     null,
     null,
     "deviations of y from the mean 4"
    ],
    [
     null,
     null,
     "products of pairs of deviations (the means are 3 and 4): positive = both on the same side of the mean"
    ],
    [
     null,
     null,
     "covariance: sum 6 / (5 − 1)"
    ],
    [
     null,
     null,
     "correlation: 1.5 / (std_x · std_y) — a strong positive relationship"
    ],
    [
     null,
     null,
     "flip y → the same strength, a minus sign"
    ],
    [
     null,
     null,
     "a parabola: a perfect relationship, yet correlation 0 — because it is not a line"
    ]
   ],
   "wniosek": "Correlation = the averaged product of deviations, rescaled to −1…1. It measures only a linear relationship."
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "last point y"
    },
    {
     "etykieta": "corrcoef of"
    },
    {
     "etykieta": "y scale",
     "opcje": [
      [
       "unchanged"
      ],
      null
     ]
    }
   ],
   "dane": "_r = float(korelacje[0, 1]); _c = float(np.cov(x, y)[0, 1])\n_ARG = '{ARG}'\n_sila = 'a very strong' if abs(_r) > 0.9 else 'a strong' if abs(_r) > 0.7 else 'a moderate' if abs(_r) > 0.3 else 'a weak'\n_o = f'r = {_r:.3f} — {_sila} ' + ('positive relationship (they grow together).' if _r > 0 else 'negative relationship (one grows, the other falls).') + f' The covariance {_c:.4g} has data units — it is hard to judge.'\nif _ARG == 'tabela': _o = f'<span class=\"zle\"><code>korelacje</code> has the shape {korelacje.shape}</span> — NumPy took the ROWS as variables (6 \"features\" of 2 numbers each). korelacje[0, 1] = {_r:.3f} says nothing. A table with features in columns: <code>rowvar=False</code>.'\nelif '{S}': _o = f'y × 100 → the covariance ×100 too ({_c:.4g}), and the correlation the same ({_r:.3f}). That is why r is compared, not cov.'\nelif {Y} < 5: _o = f'<span class=\"zle\">One point (6, {Y}) knocked the correlation down to {_r:.3f}</span> — r is sensitive to outliers. Always look at the chart.'\n_a, _b = np.polyfit(x, y, 1)\n_rys = {'punkty': [[int(a), float(b)] for a, b in zip(x.tolist(), y.tolist())], 'linie': [{'xy': [[1, float(_a + _b)], [6, float(6 * _a + _b)]], 'etykieta': f'r = {_r:.2f}'}], 'osie': {'x': 'x', 'y': 'y'}, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "an outlying point",
     "uwaga": "One point (6, −10) changes r from 0.99 to negative — correlation cannot stand outliers."
    },
    {
     "etykieta": "a table without rowvar",
     "uwaga": "<code>np.corrcoef(tabela)</code> treats ROWS as features → a 6×6 matrix, and korelacje[0, 1] = ±1 makes no sense."
    },
    {
     "etykieta": "a different scale",
     "uwaga": "Points × 100: the covariance grows 100 times, the correlation does not change."
    }
   ]
  },
  "dalej": [
   [
    null,
    ".corr() in pandas"
   ],
   null,
   [
    null,
    "pairs from a correlation matrix"
   ],
   [
    null,
    "np.polyfit (a line)"
   ],
   null
  ]
 },
 "lex-np-k-zliczanie": {
  "title": "Counting",
  "intro": "<p>How many values fall into ranges, or how many times each number occurs.</p>"
 },
 "metoda-numpy-dodatkowe-funkcje-24": {
  "_nazwy": {
   "wiek": "age",
   "liczby": "counts",
   "granice": "edges",
   "ile": "count",
   "razem": "total"
  },
  "nazwa": "np.histogram(data, bins, range)",
  "regula": "np.histogram divides the range of the data into intervals (bins) and counts how many values fell into each — these are the numbers a histogram is drawn from.",
  "sens": "In the example 4 bins from 18 to 58 years: 3, 2, 3 and 2 people. There is always one more edge than there are bins.",
  "na_tabeli": "counts, edges = np.histogram(a, bins=10)",
  "opis": "<p><code>bins</code> — the number of intervals or a list of edges; <code>range</code> — (from, to), values outside are not counted; <code>density=True</code> — density instead of counts.</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "opcje": [
      [
       "from the data"
      ]
     ]
    }
   ],
   "dane": "_n, _g = liczby.tolist(), granice.tolist()\n_sz = _g[1] - _g[0]\n_o = f'Intervals: {len(_n)}, each {_sz:g} (years) wide; the number of people in each: {_n}.'\nif sum(_n) < len(wiek): _o = f'<span class=\"zle\">range cut the data</span>: the intervals hold {sum(_n)} of {len(wiek)} people — values outside range silently drop out.'\nelif {bins} >= 10: _o = f'<code>bins={bins}</code> is the NUMBER of intervals, not their width → each is only {_sz:g} wide, some are empty. A width of 10 years: <code>bins=np.arange(10, 70, 10)</code>.'\n_rys = {'l': _n, 'g': _g, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "range cuts the data",
     "uwaga": "<code>range=(20, 50)</code>: the people aged 18, 52 and 58 do not fall into any interval — 7 of 10 in total, with no warning."
    },
    {
     "etykieta": "bins is a number",
     "uwaga": "<code>bins=10</code> means 10 intervals of 4 years, not intervals every 10 years."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "np.bincount (integers)"
   ],
   null,
   [
    null,
    "np.digitize — the interval number"
   ]
  ]
 },
 "metoda-np-digitize": {
  "_nazwy": {
   "wiek": "age",
   "granice": "edges",
   "grupa": "group",
   "nazwy": "names",
   "dziecko": "child",
   "dorosły": "adult"
  },
  "nazwa": "np.digitize(numbers, edges)",
  "regula": "np.digitize(numbers, edges) tells you which INTERVAL each number falls into — it returns the interval number: 0 = before the first edge, 1 = between the first and the second, and so on. It is the NumPy counterpart of pd.cut, only instead of labels you get numbers.",
  "sens": "Numbers smaller than the first edge get 0, and those larger than the last one — a number equal to the number of edges. The number serves right away as an index into a list of names (<code>names[group]</code>) or as a feature for a model. The sister function <code>np.histogram</code> counts HOW MANY numbers fell into each interval, and <code>np.histogram2d(x, y, bins)</code> — how many PAIRS (x, y) fell into each cell of a grid (a heatmap is made from that).",
  "na_tabeli": "np.digitize(a, [100, 500])",
  "opis": "<p><code>bins</code> — the edges in ascending order; <code>right=False</code> (default) — an edge belongs to the interval on the right; <code>np.histogram2d(x, y, bins=10)</code> → (counts, edges_x, edges_y); <code>np.searchsorted(edges, x, side=\"right\")</code> — the same for increasing edges.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "edges"
    },
    null
   ],
   "dane": "_w = wiek.tolist(); _g = grupa.tolist()\n_T = {'out of bounds': 'the interval number went beyond the list of names — there is one more interval than there are edges.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = f'Interval numbers: {_g}. 18 years → {_g[2]} ({nazwy[_g[2]]}), 65 years → {_g[4]} ({nazwy[_g[4]]}).'\n    if {R}: _o += ' <span class=\"zle\">right=True</span> — an edge counts towards the interval on the left.'\n    if granice[0] > granice[-1]: _o = f'<span class=\"zle\">Numbers reversed</span> — 5 years gets {_g[0]} (\"{nazwy[_g[0]]}\"), because the edges go in descending order.'\n    _rys = {'rzedy': [{'etykieta': 'wiek', 'komorki': _w, 'grupy': _g}, {'etykieta': 'number', 'komorki': _g, 'grupy': _g}], 'opis': _o, 'porownaj': {'number for 18 years': _g[2], 'number for 65 years': _g[4]}}\nif _blad: _rys['rzedy'] = [{'etykieta': 'wiek', 'komorki': _w, 'grupy': _g}, {'etykieta': 'number', 'komorki': _g, 'grupy': _g, 'zle': [i for i, x in enumerate(_g) if x >= 3]}]; _rys.pop('bez_rysunku', None)",
   "pulapki": [
    {
     "etykieta": "right=True",
     "uwaga": "With <code>right=True</code> an edge belongs to the interval on the LEFT: 18 years is still \"child\", and 65 — \"adult\". By default (<code>right=False</code>) 18 is \"adult\"."
    },
    {
     "etykieta": "edges in descending order",
     "uwaga": "Edges ordered from the largest: NumPy accepts them too, but the numbers go the other way — a 5-year-old gets 2 and becomes a \"senior\". Edges always in ascending order."
    },
    {
     "etykieta": "3 edges, 3 names",
     "uwaga": "3 edges make 4 intervals (numbers 0–3). There are only 3 names, so number 3 (65 and 70 years) goes beyond the list → IndexError. There must be one more name than there are edges."
    }
   ]
  },
  "dalej": [
   [
    null,
    "pd.cut (with labels)"
   ],
   [
    null,
    "np.histogram — how many in each interval"
   ],
   null,
   [
    null,
    "np.select — many conditions"
   ],
   [
    null,
    "categorisation (binning)"
   ]
  ]
 },
 "metoda-numpy-dodatkowe-funkcje-8": {
  "_nazwy": {
   "klasy": "classes"
  },
  "regula": "np.bincount counts how many times each integer 0, 1, 2, … occurs in an array; the position in the result is that number, and the value — how many times it occurred.",
  "na_tabeli": "np.bincount(a)  # a: whole numbers ≥ 0",
  "opis": "<p><code>minlength</code> — the minimum length of the result (pads with zeros); <code>weights</code> — instead of counting, sums the weights (e.g. the amounts in each class).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data",
     "opcje": [
      null,
      [
       "with −1"
      ],
      [
       "fractions"
      ],
      [
       "with a nine"
      ]
     ]
    },
    null
   ],
   "dane": "if _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('bincount counts only integers ≥ 0 — −1 has no \"drawer\" of its own.' if 'negative' in (_blad or '') else 'bincount takes only integers — 1.0 is a float. First <code>.astype(int)</code>.')\n    _rys = {'bez_rysunku': True, 'opis': _o}\nelse:\n    _w = np.bincount(klasy, minlength={m}).tolist()\n    _o = f'Position = the number, value = how many times it occurred: ' + ', '.join(f'{i}→{v}' for i, v in enumerate(_w)) + '.'\n    if klasy.max() >= 9: _o = f'<span class=\"zle\">One nine → a list of length {len(_w)}</span>, almost all zeros. For rare, large numbers it is better to use <code>np.unique(…, return_counts=True)</code>.'\n    elif {m} > klasy.max() + 1: _o += f' minlength={m} adds zeros for numbers that did not occur.'\n    _rys = {'slupki': [[str(i), v] for i, v in enumerate(_w)], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a negative number",
     "uwaga": "<code>np.bincount([0, 1, -1, 2])</code> → ValueError: … must have no negative elements."
    },
    {
     "etykieta": "fractions",
     "uwaga": "A float array (even 1.0, 2.0) → TypeError: Cannot cast array data from dtype('float64')…"
    },
    {
     "etykieta": "a large number",
     "uwaga": "One 9 → the result has 10 positions (0…9), almost all zeros."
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
    "np.add.at — with repeated indices"
   ]
  ]
 },
 "metoda-np-add-at": {
  "_nazwy": {
   "klasy": "classes",
   "kwoty": "amounts",
   "licznik": "counter"
  },
  "nazwa": "np.add.at(array, indices, values)",
  "regula": "np.add.at(array, indices, values) adds values at the places from a list of indices — and counts EVERY repetition of an index.",
  "sens": "<p>A plain array[indices] += 1 adds only once for a repeated index. This is the way to \"count or sum by group number\" without a loop: the number of a class, a shop or a pixel says which drawer to add the value to.</p><p>With two lists of indices you build a confusion matrix: <code>np.add.at(matrix, (y_true, y_pred), 1)</code> — the row is the truth, the column is the model's answer. The same trick works for other operations: <code>np.maximum.at</code> (the largest value in a group), <code>np.subtract.at</code>.</p><p>When you only count or sum, it is simpler and faster to use: <code>np.bincount(classes, weights=amounts, minlength=3)</code>.</p>",
  "na_tabeli": "np.add.at(sums, classes, a)",
  "opis": "<p><code>np.add.at(a, indices, values)</code> — changes <code>a</code> in place (returns nothing); indices: one list (1D) or a tuple of lists (rows, columns); values: one number or an array of the same length as the indices.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "method"
    },
    {
     "etykieta": "classes"
    }
   ],
   "dane": "_T = {'out of bounds': 'index 3 does not fit in a counter with 3 places (0, 1, 2).', 'Cannot cast': 'the counter holds integers, and you add 0.5 — make the counter float: np.zeros(3).'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _l = licznik.tolist(); _k = klasy.tolist()\n    _o = f'Counter: {_l} — class 2 appears {_k.count(2)} times and got {_l[2]}.'\n    if 'kwoty' in '''{S}''': _o = f'The sum of amounts in each class: {_l}. Class 2 = ' + ' + '.join(str(x) for x, k in zip(kwoty.tolist(), _k) if k == 2) + f' = {_l[2]}.'\n    if '0.5' in '''{S}''': _o = f'<span class=\"zle\">The fractions disappeared</span> — counter {_l}: 0.5 added to integers is cut down to 0, with no warning.'\n    if '+=' in '''{S}''' and _k.count(2) > 1: _o = f'<span class=\"zle\">Repetitions lost</span> — counter {_l}: class 2 occurred {_k.count(2)} times, but was counted once.'\n    _rys = {'rzedy': [{'etykieta': 'klasy', 'komorki': _k, 'grupy': _k}, {'etykieta': 'licznik[0..2]', 'komorki': _l, 'grupy': [0, 1, 2]}], 'opis': _o, 'porownaj': {'class 2 counter': _l[2], 'counter sum': sum(_l)}}",
   "pulapki": [
    {
     "etykieta": "array[indices] += 1",
     "uwaga": "Class 2 occurs 3 times, and the counter shows 1. A plain <code>+=</code> with indices first reads the old values, then writes — a repeated index is written several times with THE SAME number."
    },
    {
     "etykieta": "an index outside the array",
     "uwaga": "The counter has 3 places (0, 1, 2), and class 3 has none of its own → IndexError. The counter size = the number of classes (e.g. <code>klasy.max() + 1</code>)."
    },
    {
     "etykieta": "fractions into an int counter",
     "uwaga": "The counter has <code>dtype=int</code>, so each 0.5 is silently cut down to 0 — the result [0, 0, 0] with no warning at all. To sum amounts the counter must be float: <code>np.zeros(3)</code>."
    }
   ]
  },
  "dalej": [
   [
    null,
    "np.bincount — faster when you only count"
   ],
   null,
   [
    null,
    "groupby — the same in pandas"
   ],
   [
    null,
    "vectorisation instead of a loop"
   ]
  ]
 },
 "lex-np-k-sortowanie": {
  "title": "Sorting and positions",
  "intro": "<p>Sorted values or positions: of the smallest, of the largest, of the order.</p>"
 },
 "metoda-np-sort": {
  "_nazwy": {
   "wyniki": "scores"
  },
  "regula": "np.sort returns a new copy of the array sorted in ascending order — the original stays unchanged.",
  "na_tabeli": "np.sort(a)[::-1]",
  "opis": "<p><code>axis</code> — the axis (by default the last one, i.e. within rows; None = flatten and sort everything); <code>kind</code> — the algorithm (\"stable\" keeps the order of ties).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data",
     "opcje": [
      [
       "numbers"
      ],
      [
       "with a gap"
      ],
      null
     ]
    },
    {
     "etykieta": "expression"
    }
   ],
   "dane": "_l1 = lambda a: [('nan' if v != v else round(v, 2) if isinstance(v, float) else v) for v in np.ravel(np.asarray(a, dtype=object)).tolist()]\n_s2 = lambda a: [[('nan' if v != v else round(v, 1) if isinstance(v, float) else v) for v in r] for r in np.atleast_2d(a).tolist()]\n_E = r'''{E}'''\n_org = np.array({D})\nif _E == 'wyniki.sort()':\n    _w = wyniki\n    _o = '<span class=\"zle\">The .sort() method sorts IN PLACE and returns None</span> — nothing was printed, and the original is already changed. <code>x = x.sort()</code> would lose the data.'\nelse:\n    _w = {E}\n    _o = {'np.sort(wyniki)': 'A new copy sorted in ascending order — the original is unchanged.', 'np.sort(wyniki)[::-1]': 'Sorted and reversed = descending.', 'np.argsort(wyniki)': 'argsort returns the POSITIONS in order from the smallest, not the numbers themselves.'}[_E]\nif np.ndim(_org) == 2 and _E != 'wyniki.sort()':\n    _o = f'A 2D array: sort works in each ROW separately → {np.asarray(_w).tolist()}.' + (' <span class=\"zle\">[::-1] reversed the order of the rows</span>, not the sorting within a row.' if '[::-1]' in _E else '')\nelif np.isnan(_org).any() and '[::-1]' in _E:\n    _o = '<span class=\"zle\">nan lands at the end of the sort — after reversing it is FIRST</span>, before the largest number. Remove gaps first.'\nelif np.isnan(_org).any() and _E == 'np.sort(wyniki)':\n    _o += ' A gap (nan) always goes to the end.'\n_rys = {'rzedy': [{'etykieta': 'before', 'komorki': _l1(_org), 'indeksy': True}, {'etykieta': 'result', 'komorki': _l1(_w), 'zle': [i for i, v in enumerate(_l1(_w)) if v == 'nan']}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": ".sort() returns None",
     "uwaga": "<code>wyniki.sort()</code> sorts the original and returns None — <code>x = x.sort()</code> turns the data into None."
    },
    {
     "etykieta": "nan and descending",
     "uwaga": "When sorting in descending order with <code>[::-1]</code> a gap (nan) comes out in first place."
    },
    {
     "etykieta": "a 2D array",
     "uwaga": "On a 2D array np.sort orders each row separately (axis=-1), not the whole table."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "sort_values in pandas"
   ],
   null,
   [
    null,
    "np.isnan (remove gaps)"
   ]
  ]
 },
 "metoda-agregacje-statystyczne-i-parametr-axis-4": {
  "_nazwy": {
   "sprzedaz": "sales"
  },
  "regula": "np.argmax and np.argmin do not tell you HOW MUCH the largest/smallest value is, only WHERE it is — they return its position (index).",
  "na_tabeli": "np.argmax(a)",
  "opis": "<p><code>axis</code> — the position separately in each column (0) or row (1); without axis a 2D array is treated as one queue.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data",
     "opcje": [
      [
       "ordinary"
      ],
      [
       "tie"
      ],
      [
       "with a gap"
      ],
      null
     ]
    },
    {
     "etykieta": "function"
    }
   ],
   "dane": "_l1 = lambda a: [('nan' if v != v else round(v, 2) if isinstance(v, float) else v) for v in np.ravel(np.asarray(a, dtype=object)).tolist()]\n_s2 = lambda a: [[('nan' if v != v else round(v, 1) if isinstance(v, float) else v) for v in r] for r in np.atleast_2d(a).tolist()]\n_F = '{F}'\n_w = np.{F}(sprzedaz)\n_kom = _l1(sprzedaz)\nif _F in ('max', 'min'):\n    _o = f'{\"The largest\" if _F == \"max\" else \"The smallest\"} VALUE: {_l1(_w)[0]}. <code>np.arg{_F}</code> tells you where it lies.'\n    _pod = [i for i, v in enumerate(_kom) if v == _l1(_w)[0]][:1]\nelse:\n    _o = f'The POSITION of the {\"largest\" if _F == \"argmax\" else \"smallest\"} value: index {_w} (value {_kom[int(_w)]}).'\n    _pod = [int(_w)]\nif np.ndim(sprzedaz) == 2 and _F.startswith('arg'):\n    _o = f'<span class=\"zle\">On 2D without axis the result {_w} is a \"flat\" number</span> — counted as if the table were one queue. Into (row, column) it is turned by <code>np.unravel_index</code>.'\nelif np.isnan(sprzedaz).any():\n    _o = f'<span class=\"zle\">A gap (nan) \"wins\"</span> — {_F} returns {\"nan\" if not _F.startswith(\"arg\") else \"the position of the gap (1)\"}, for max and min alike. Gaps are skipped by <code>np.nan{_F}</code>.'\nelif len(set(_kom)) < len(_kom) and _F == 'argmax':\n    _o = f'A tie: 50 is at positions 1 and 2 — argmax returns <b>only the first</b> ({_w}). All of them: <code>np.flatnonzero(x == x.max())</code>.'\n_rys = {'rzedy': [{'etykieta': 'sprzedaz', 'komorki': _kom, 'indeksy': True, 'podswietl': _pod, 'zle': [i for i, v in enumerate(_kom) if v == 'nan']}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "tie",
     "uwaga": "Two equal largest values — argmax returns only the first position (1), the second is not visible."
    },
    {
     "etykieta": "missing data",
     "uwaga": "With nan, argmax and argmin return the position of the gap. <code>np.nanargmax</code> skips gaps."
    },
    {
     "etykieta": "a 2D array",
     "uwaga": "On a 2D array argmax returns one number — a flat number (2), not (row, column)."
    }
   ]
  },
  "dalej": [
   [
    null,
    "np.max (how much?)"
   ],
   null,
   [
    null,
    "np.argsort (the whole ranking)"
   ],
   null
  ]
 },
 "metoda-np-argsort": {
  "_nazwy": {
   "punkty": "points",
   "imiona": "names",
   "poz": "pos"
  },
  "regula": "np.argsort does not sort the numbers themselves, it gives their POSITIONS in order from the smallest to the largest — so you can put names, labels or whole rows in the same order.",
  "na_tabeli": "np.argsort(a)[::-1][:5]  # positions of the top 5",
  "opis": "<p><code>axis</code> — as in np.sort; <code>kind=\"stable\"</code> — keeps the order from the data for ties.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "after argsort",
     "opcje": [
      [
       "(ascending)"
      ]
     ]
    }
   ],
   "dane": "_W = '{W}'\n_p = poz.tolist()\n_o = {'': 'Positions from the smallest to the largest number of points.', '[::-1]': 'Reversed positions = from the best.',\n      '[::-1][:3]': 'From the best, the first three = TOP 3.', '[:3]': '<span class=\"zle\">[:3] without reversing gives the 3 WEAKEST</span>, not the top 3 — argsort goes in ascending order.',\n      '[::-1][-3:]': '<span class=\"zle\">After reversing, [-3:] takes the end of the list</span> = the 3 weakest (in descending order). Top 3: <code>[::-1][:3]</code>.',\n      '[-3:][::-1]': 'The last three of the ascending order, reversed — also TOP 3 (from the best).'}[_W]\n_o += ' Names: ' + ', '.join(imiona[poz].tolist()) + '.'\n_rys = {'rzedy': [{'etykieta': 'punkty', 'komorki': punkty.tolist(), 'indeksy': True, 'podswietl': _p}, {'etykieta': 'poz', 'komorki': _p}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "[:3] is not the top",
     "uwaga": "<code>np.argsort(x)[:3]</code> — the three WEAKEST (Bob, Daria, Ala)."
    },
    {
     "etykieta": "[::-1][-3:]",
     "uwaga": "First the reversal, then the end of the list → the weakest again. The order: first [::-1], then [:3]."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "array[[i, j, k]]"
   ],
   [
    null,
    "nlargest in pandas"
   ]
  ]
 },
 "metoda-numpy-dodatkowe-funkcje-30": {
  "_nazwy": {
   "progi": "thresholds",
   "granice": "interval",
   "przedziałów": "edges"
  },
  "nazwa": "np.searchsorted(sorted_array, value)",
  "regula": "np.searchsorted tells you at which position to insert a value into a SORTED array so that it stays sorted — i.e. \"which interval between the thresholds a number falls into\".",
  "na_tabeli": "np.searchsorted(thresholds, a)",
  "opis": "<p><code>side</code> — 'left' (default): before an equal value; 'right': after it. The value can be a list — you get a position for each one.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "value"
    },
    null,
    {
     "etykieta": "thresholds",
     "opcje": [
      [
       "sorted"
      ],
      [
       "shuffled"
      ]
     ]
    }
   ],
   "dane": "_i = int(np.searchsorted(progi, {v}, side='{S}')); _p = progi.tolist()\n_mi = ['below ' + str(_p[0])] + [f'{a}–{b}' for a, b in zip(_p, _p[1:])] + [str(_p[-1]) + ' and more']\n_o = f'{v} → position {_i}: the interval \"{_mi[_i]}\".' if _p == sorted(_p) else ''\nif {v} in _p and _p == sorted(_p): _o = f'{v} lies exactly on a threshold: side=\\'{S}\\' → position {_i} (' + ('insert BEFORE an equal value — the threshold belongs to the higher interval on the left side' if '{S}' == 'left' else 'insert AFTER an equal value — the threshold counts towards the interval starting at it') + ').'\nif _p != sorted(_p): _o = f'<span class=\"zle\">The thresholds are not sorted</span> — the result {_i} means nothing, and NumPy raises no error. First <code>np.sort(progi)</code>.'\n_rys = {'min': 0, 'max': 50, 'punkty': [{'x': int(p), 'et': f'[{k}] {p}', 'kolor': '#8a7a55'} for k, p in enumerate(_p)] + [{'x': {v}, 'et': f'{v} → {_i}'}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a value on a threshold",
     "uwaga": "For 20: <code>side='left'</code> → 1, <code>side='right'</code> → 2. On a boundary the result depends on side."
    },
    {
     "etykieta": "shuffled thresholds",
     "uwaga": "On unsorted thresholds searchsorted gives a random result — with no error."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "pd.cut (intervals in pandas)"
   ],
   [
    null,
    "np.cumsum (a threshold on the sum)"
   ],
   null
  ]
 },
 "metoda-numpy-dodatkowe-funkcje-32": {
  "_nazwy": {
   "plaska": "flat_pos",
   "wiersze": "rows",
   "sklepy": "shops",
   "kolumny": "columns",
   "miesiące": "months",
   "płaski": "flat",
   "numer": "number"
  },
  "nazwa": "np.unravel_index(position, shape)",
  "regula": "np.unravel_index turns a \"flat\" position number (counted as if the table were one queue) into coordinates (row, column).",
  "sens": "Needed after <code>argmax</code> on a table: argmax returns one \"flat\" number, and you want to know which shop (row) and which month (column) it is.",
  "na_tabeli": "np.unravel_index(np.argmax(X), X.shape)",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "looking for"
    },
    {
     "etykieta": "then"
    }
   ],
   "dane": "_E = r'''{E}'''\n_w0, _k0 = np.unravel_index(plaska, m.shape)\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + f'm[{plaska}] on a 2D array selects ROW no. {plaska}, and there are only 2. A flat number fits <code>m.ravel()</code>, or it has to be unpacked with unravel_index.'\n    _rys = {'dane': m.tolist(), 'podswietl': [[int(_w0), int(_k0)]], 'etw': ['shop A', 'shop B'], 'etk': ['Jan', 'Feb', 'Mar'], 'opis': _o}\nelse:\n    _w = {E}\n    if '(3, 2)' in _E: _o = f'<span class=\"zle\">Wrong shape (3, 2) → coordinates {tuple(int(v) for v in _w)}</span> — different from the true ({_w0}, {_k0}). Always pass <code>m.shape</code>.'\n    elif _E.startswith('m.ravel'): _o = f'm.ravel()[{plaska}] = {_w} — a flat number works on a flattened array (the value, but without coordinates).'\n    else: _o = f'Flat number {plaska} → (row {_w0}, column {_k0}): shop {\"AB\"[_w0]}, month {[\"Jan\", \"Feb\", \"Mar\"][_k0]}.'\n    _rys = {'dane': m.tolist(), 'podswietl': [[int(_w0), int(_k0)]], 'etw': ['shop A', 'shop B'], 'etk': ['Jan', 'Feb', 'Mar'], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "wrong shape",
     "uwaga": "With the shape (3, 2) instead of (2, 3) you get different coordinates — with no error."
    },
    {
     "etykieta": "m[plaska]",
     "uwaga": "<code>m[3]</code> on a 2×3 array → IndexError: index 3 is out of bounds for axis 0 with size 2."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "2D indexing"
   ]
  ]
 },
 "lex-np-k-warunki": {
  "title": "Choosing by a condition",
  "intro": "<p>A value that depends on a condition — for two or many variants.</p>"
 },
 "metoda-numpy-dodatkowe-funkcje-21": {
  "_nazwy": {
   "punkty": "points",
   "maska": "mask",
   "zdał": "passed",
   "oblał": "failed"
  },
  "nazwa": "np.where(condition, a, b)",
  "regula": "np.where(condition, a, b) is an \"if\" for the whole array at once: where the condition is true it puts a, and where it is false — b.",
  "na_tabeli": "np.where(a > 100, \"expensive\", \"cheap\")",
  "opis": "<p>One argument (the condition alone) — returns the True positions; three arguments — values from a or b.</p><p>With one argument <code>np.where(condition)</code> returns the numbers of the positions where the condition is True (a tuple of arrays); <code>np.flatnonzero(condition)</code> — the same as one flat array; <code>np.argwhere(condition)</code> — (row, column) pairs in 2D.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "threshold"
    },
    {
     "etykieta": "expression"
    }
   ],
   "dane": "_E = r'''{E}'''\n_w = {E}\n_pod = [i for i, v in enumerate(maska.tolist()) if v]\nif _E == 'np.where(maska)':\n    _o = f'<span class=\"zle\">With one argument where returns POSITIONS</span> (a tuple of arrays: {_w[0].tolist()}), not \"passed/failed\". The positions alone: <code>np.where(maska)[0]</code>.'\n    _kom = _w[0].tolist()\nelif 'punkty, \"oblał\"' in _E:\n    _o = f'<span class=\"zle\">Numbers and text in one array → everything became text</span>: {_w.tolist()}. The points \"80\" are now a string, they cannot be added.'\n    _kom = _w.tolist()\nelse:\n    _o = f'Where the mask is True → \"zdał\", where False → \"oblał\" (threshold {prog}).'\n    _kom = [v[:4] for v in _w.tolist()]\n_rys = {'rzedy': [{'etykieta': 'punkty', 'komorki': punkty.tolist(), 'indeksy': True, 'podswietl': _pod}, {'etykieta': 'result', 'komorki': _kom}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "numbers and text",
     "uwaga": "<code>np.where(maska, punkty, \"oblał\")</code> — one array has one type, so the points turn into the strings '80', '60'."
    },
    {
     "etykieta": "one argument",
     "uwaga": "<code>np.where(maska)</code> returns a tuple with positions (array([1, 2, 4]),), not values."
    }
   ]
  },
  "dalej": [
   [
    null,
    "np.select (several conditions)"
   ],
   [
    null,
    "mask > threshold"
   ],
   null,
   [
    null,
    "array[condition]"
   ]
  ]
 },
 "metoda-np-select": {
  "_nazwy": {
   "temperatury": "temps",
   "warunki": "conditions",
   "wartosci": "values",
   "mróz": "frost",
   "chłodno": "cool",
   "ciepło": "warm",
   "upał": "hot"
  },
  "nazwa": "np.select(conditions, values, default)",
  "regula": "np.select gives each element the label of the first matching condition from the list — like several \"ifs\" in a row, and when nothing matches, it puts default.",
  "na_tabeli": "np.select([a < 50, a < 200], [\"cheap\", \"medium\"], default=\"expensive\")",
  "opis": "<p><code>default</code> — the value when no condition matches (0 by default). The FIRST true condition from the list counts.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "temperature (day 3)"
    },
    {
     "etykieta": "order",
     "opcje": [
      [
       "from the narrowest"
      ],
      [
       "reversed"
      ]
     ]
    },
    {
     "opcje": [
      null,
      [
       "none"
      ]
     ]
    }
   ],
   "dane": "_t = {t}\n_odwr = 'temperatury < 25, temperatury < 15' in r'''{O}'''\n_gal = (['temperatury < 25 → ciepło', 'temperatury < 15 → chłodno', 'temperatury < 0 → mróz'] if _odwr else ['temperatury < 0 → mróz', 'temperatury < 15 → chłodno', 'temperatury < 25 → ciepło']) + ['default → ' + ('upał' if '{D}' else '0')]\n_gr = [25, 15, 0] if _odwr else [0, 15, 25]\n_akt = next((i for i, g in enumerate(_gr) if _t < g), 3)\n_w = np.select(warunki, wartosci{D}).tolist()\n_o = f'For {_t}°C the first matching condition: <b>{_gal[_akt].replace(\"<\", \"&lt;\")}</b>. The next conditions are not checked any more.'\nif _odwr: _o = f'<span class=\"zle\">The widest condition (temperatury &lt; 25) comes first</span> — it also catches frost and cool: {_w}. Order conditions from the narrowest.'\nelif not '{D}' and '0' in _w: _o = f'<span class=\"zle\">Without default NumPy puts 0</span> — here as the string \"0\": {_w}.'\n_rys = {'galezie': _gal, 'aktywne': [_akt], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "reversed order",
     "uwaga": "When the condition <code>temperatury &lt; 25</code> comes first, everything below 25° gets \"warm\" — frost and cool disappear."
    },
    {
     "etykieta": "without default",
     "uwaga": "Without <code>default</code> non-matching elements get 0 — here the string '0' instead of \"hot\". (In NumPy 2 text and 0 together give a TypeError)."
    }
   ]
  },
  "dalej": [
   [
    null,
    "np.where (one condition)"
   ],
   [
    null,
    "np.searchsorted (thresholds)"
   ],
   null,
   [
    null,
    "mask > threshold"
   ]
  ]
 },
 "lex-np-k-braki": {
  "title": "Missing data (NaN)",
  "intro": "<p>Detecting and replacing missing values.</p>"
 },
 "metoda-np-isnan": {
  "_nazwy": {
   "pomiary": "readings"
  },
  "regula": "np.isnan checks each element and returns a True/False mask: True where a value is missing (nan).",
  "sens": "The sum of the mask is the number of gaps, and <code>pomiary[~np.isnan(pomiary)]</code> keeps only the real readings.",
  "na_tabeli": "np.isnan(a).sum()",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data",
     "opcje": [
      [
       "with np.nan"
      ],
      [
       "with None"
      ]
     ]
    },
    {
     "etykieta": "expression"
    }
   ],
   "dane": "_E = r'''{E}'''\n_kom = ['None' if v is None else 'nan' if v != v else v for v in pomiary.tolist()]\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>None</code> in a list makes an array of type object (a mixture), and isnan works only on numbers. Write a gap as <code>np.nan</code> or add <code>dtype=float</code>.'\n    _rys = {'rzedy': [{'etykieta': 'pomiary', 'komorki': _kom}], 'opis': _o}\nelse:\n    _w = {E}\n    _m = [v is None or v != v for v in pomiary.tolist()]\n    if '==' in _E: _o = '<span class=\"zle\">nan is not equal to anything, not even itself</span> — the comparison <code>== np.nan</code> gives only False. Only <code>np.isnan</code> finds gaps.'\n    elif 'sum' in _E: _o = f'True counts as 1 → gaps: {_w}.'\n    elif '~' in _E: _o = f'~ reverses the mask → only the real readings are left: {_w.tolist()}.'\n    else: _o = 'True where there is a gap (nan).'\n    _rys = {'rzedy': [{'etykieta': 'pomiary', 'komorki': _kom, 'zle': [i for i, v in enumerate(_m) if v]}, {'etykieta': 'isnan', 'komorki': ['T' if v else 'F' for v in _m]}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "== np.nan",
     "uwaga": "<code>pomiary == np.nan</code> → only False, although there are two gaps."
    },
    {
     "etykieta": "None instead of nan",
     "uwaga": "A list with None gives an object array → np.isnan: TypeError: ufunc 'isnan' not supported for the input types."
    }
   ]
  },
  "dalej": [
   [
    null,
    "np.isfinite (also inf)"
   ],
   null,
   null,
   [
    null,
    "isna() in pandas"
   ]
  ]
 },
 "metoda-np-isfinite": {
  "_nazwy": {
   "przychod": "revenue",
   "sztuki": "units",
   "cena": "price"
  },
  "regula": "np.isfinite returns a mask with True where there is an ordinary number, and False for gaps (nan) and infinities (inf, −inf).",
  "na_tabeli": "a[np.isfinite(a)]",
  "inne_kody": [
   {
    "opis": "another example — adds: inf"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "expression"
    }
   ],
   "dane": "_E = r'''{E}'''\n_w = {E}\n_kom = ['nan' if v != v else 'inf' if v == float('inf') else v for v in cena.tolist()]\n_f = np.isfinite(cena).tolist()\nif 'isnan' in _E: _o = f'<span class=\"zle\">isnan does not catch inf</span> — 50 / 0 = inf stayed in the data and the mean = {_w}. Both problems at once are removed by <code>np.isfinite</code>.'\nelif _E == 'cena.mean()': _o = '<span class=\"zle\">One nan → the mean is nan</span> (and inf would give inf). First filter out the \"sick\" values.'\nelif _E == 'np.isfinite(cena)': _o = 'True only for ordinary numbers; nan and inf → False.'\nelse: _o = f'Only ordinary numbers are left → the mean is {_w}.'\n_rys = {'rzedy': [{'etykieta': 'cena', 'komorki': _kom, 'zle': [i for i, v in enumerate(_f) if not v]}, {'etykieta': 'isfinite', 'komorki': ['T' if v else 'F' for v in _f]}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "isnan only",
     "uwaga": "The filter <code>~np.isnan</code> leaves inf → the mean is inf."
    },
    {
     "etykieta": "no filter",
     "uwaga": "<code>cena.mean()</code> with nan in the data → nan."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "~mask"
   ]
  ],
  "sens": "Use it before computing a mean and before training a model, because most sklearn models accept neither missing values nor infinity. One test catches both problems."
 },
 "metoda-np-nanmean": {
  "_nazwy": {
   "pomiary": "readings"
  },
  "regula": "np.nanmean, np.nansum, np.nanmax etc. compute a statistic as if there were no gaps (nan) — the plain np.mean with one nan returns nan.",
  "na_tabeli": "np.nanmean(a)",
  "opis": "<p>The same family: <code>np.nanmean, nansum, nanmax, nanmin, nanstd, nanmedian, nanpercentile</code>; all of them take <code>axis</code>.</p><p><code>np.nanquantile(x, 0.9)</code> — a quantile skipping gaps (the same as <code>nanpercentile(x, 90)</code>).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data",
     "opcje": [
      [
       "one gap"
      ],
      [
       "only gaps"
      ]
     ]
    },
    {
     "etykieta": "function"
    }
   ],
   "dane": "_F = '{F}'\n_w = np.{F}(pomiary)\n_kom = ['nan' if v != v else v for v in pomiary.tolist()]\n_wsz = bool(np.isnan(pomiary).all())\nif _F == 'mean': _o = '<span class=\"zle\">The plain np.mean with a gap → nan</span>. The versions with \"nan\" in the name skip gaps.'\nelif _wsz and _F == 'nansum': _o = '<span class=\"zle\">Only gaps → nansum returns 0.0</span>, as if the sum really were zero. First check how much data there is (<code>np.isnan(x).all()</code>).'\nelif _wsz: _o = f'Only gaps → {_F} returns nan (and the warning \"empty / All-NaN slice\" in the console).'\nelse: _o = f'{_F} skips the gap and computes from {int((~np.isnan(pomiary)).sum())} values → {round(float(_w), 2)}.'\n_rys = {'rzedy': [{'etykieta': 'pomiary', 'komorki': _kom, 'zle': [i for i, v in enumerate(_kom) if v == 'nan']}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "plain mean",
     "uwaga": "<code>np.mean</code> with one nan → nan."
    },
    {
     "etykieta": "nansum of only gaps",
     "uwaga": "<code>np.nansum([nan, nan])</code> = 0.0 — it looks like a real sum."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "fillna in pandas"
   ]
  ]
 },
 "metoda-np-nan-to-num": {
  "_nazwy": {
   "średnia": "Mean"
  },
  "regula": "np.nan_to_num replaces gaps (nan) with a chosen number (0 by default), and infinities — with very large numbers or given values.",
  "sens": "Why: some functions and models do not accept gaps or infinities — nan_to_num \"patches\" them in one command. You do it deliberately, knowing what the inserted number means.",
  "na_tabeli": "np.nan_to_num(a, nan=0.0)",
  "opis": "<p><code>nan</code> — what to replace gaps with (0.0 by default); <code>posinf</code> / <code>neginf</code> — what to replace +inf / −inf with (by default the largest / smallest possible number).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "4th value"
    },
    {
     "etykieta": "parameters",
     "opcje": [
      null,
      [
       "(defaults)"
      ],
      null,
      null
     ]
    }
   ],
   "dane": "_O = r'''{O}'''\n_kom = ['nan' if v != v else 'inf' if v == float('inf') else v for v in x.tolist()]\n_ky = [('1.8e308' if v > 1e300 else round(v, 1)) for v in y.tolist()]\n_zm = [i for i, (a, b) in enumerate(zip(_kom, y.tolist())) if a != b]\n_sr = float(y.mean())\nif np.isinf(x).any() and 'posinf' not in _O: _o = f'<span class=\"zle\">inf replaced with 1.8e308</span> — the largest possible number. The mean = {_sr:.3g}, useless. Pass <code>posinf=</code>.'\nelif _O == '': _o = f'<span class=\"zle\">nan → 0 lowers the mean</span>: {_sr:g} instead of {float(np.nanmean(x)):g}. A gap is not zero.'\nelif 'nanmean' in _O: _o = f'The gap replaced with the mean of the rest → the mean is unchanged ({_sr:g}).'\nelse: _o = f'Replaced cells: {len(_zm)}; the mean is {_sr:g}.'\n_rys = {'rzedy': [{'etykieta': 'x', 'komorki': _kom, 'zle': [i for i, v in enumerate(_kom) if v in ('nan', 'inf')]}, {'etykieta': 'after', 'komorki': _ky, 'podswietl': _zm}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "nan → 0 by default",
     "uwaga": "Without parameters a gap becomes zero: the mean is 75 instead of 100."
    },
    {
     "etykieta": "inf without posinf",
     "uwaga": "inf turns into 1.797e+308 — a \"real\" number, but it spoils every mean."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "fillna in pandas"
   ],
   null,
   [
    null,
    "np.divide with where — no division by 0"
   ]
  ]
 },
 "metoda-np-divide-where": {
  "_nazwy": {
   "zysk": "profit",
   "sztuki": "units",
   "marza": "margin",
   "średnia": "Mean"
  },
  "regula": "np.divide(a, b, out=…, where=b != 0) divides only where the denominator is not zero; in the other places the value from out stays (e.g. 0 or nan).",
  "sens": "A plain a / b would give inf or nan and a warning there. This is a typical step when computing ratios: margin per unit, price per m², share of the total — when the denominator is sometimes zero. The <code>out</code> parameter says what to write where no division happened. It can be <code>np.zeros_like(a)</code> (0) or <code>np.full_like(a, np.nan)</code> (a gap — more honest when 0 would be misleading). Another way: compute the plain <code>a / b</code> inside a <code>with np.errstate(divide=\"ignore\", invalid=\"ignore\"):</code> block and then fix inf / nan.",
  "na_tabeli": "np.divide(a, b, out=np.zeros_like(a), where=b != 0)",
  "opis": "<ul><li><code>out</code> — the array for the result (the same shape, float type)</li><li><code>where</code> — a mask: True = divide, False = keep the value from out</li><li>other ufuncs have the same parameters: <code>np.log(x, out=…, where=x &gt; 0)</code>, <code>np.sqrt</code></li></ul>",
  "sterowanie": {
   "kontrolki": [
    null,
    null,
    {
     "etykieta": "profit"
    }
   ],
   "dane": "_T = {'Cannot cast': 'the result of the division has fractions, and out is an array of integers — make out of type float.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _m = marza.tolist(); _z = [i for i, x in enumerate(_m) if not np.isfinite(x)]\n    _o = f'Margin: {[round(x, 2) for x in _m]}. Where there were 0 units, the value from out was written.'\n    if 'nan' in '''{O}''': _o = 'Where there were 0 units, there is nan (a gap) — the mean with nan is nan; use np.nanmean.'\n    if '''{W}''' == 'True': _o = f'<span class=\"zle\">Division by 0</span>: {[str(x) for x in _m]} — inf and nan spoil the mean ({marza.mean()}).'\n    if 'None' in '''{O}''' and '''{W}''' != 'True': _o = '<span class=\"zle\">Without out</span> — in the places with 0 units there are random numbers from memory (positions 2 and 4), different every time.'; _z = [1, 3]\n    _rys = {'rzedy': [{'etykieta': 'zysk', 'komorki': zysk.tolist()}, {'etykieta': 'sztuki', 'komorki': sztuki.tolist()}, {'etykieta': 'margin', 'komorki': [round(x, 2) if np.isfinite(x) and abs(x) < 1e6 else str(x)[:8] for x in _m], 'zle': _z}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without out",
     "uwaga": "<code>where</code> without <code>out</code>: NumPy writes nothing in the skipped places — random numbers from memory stay there (different every time). With <code>where</code> always pass <code>out</code>."
    },
    {
     "etykieta": "where=True (divide everywhere)",
     "uwaga": "Division by 0 gives inf (50 / 0) or nan (0 / 0) — the mean of such a column is inf / nan too."
    },
    {
     "etykieta": "integers",
     "uwaga": "Profit as integers → <code>np.zeros_like(zysk)</code> is integer too, and the result of the division has fractions → TypeError (3.33 cannot be written into an int array). <code>np.zeros(len(zysk))</code> or profit as float helps."
    }
   ]
  },
  "dalej": [
   [
    null,
    "np.isfinite — find inf and nan"
   ],
   [
    null,
    "np.nan_to_num — replace after the fact"
   ],
   [
    null,
    "np.where(condition, a, b)"
   ],
   [
    null,
    "percentage share in pandas"
   ]
  ]
 },
 "lex-np-k-unikalne": {
  "title": "Unique values",
  "intro": "<p>Which values occur and how many times.</p>"
 },
 "metoda-numpy-dodatkowe-funkcje-34": {
  "_nazwy": {
   "kolor": "colour",
   "wynik": "result"
  },
  "regula": "np.unique returns the list of different values in an array (no repetitions, sorted); with return_counts=True it also tells you how many times each occurred.",
  "na_tabeli": "np.unique(a, return_counts=True)",
  "opis": "<p><code>return_counts</code> — add the counts; <code>return_inverse</code> — the number of each element in the result (encoding); <code>return_index</code> — the position of the first occurrence.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data",
     "opcje": [
      [
       "letters"
      ],
      [
       "dirty"
      ],
      [
       "numbers as text"
      ]
     ]
    },
    {
     "etykieta": "option",
     "opcje": [
      [
       "unique alone"
      ],
      null,
      null
     ]
    }
   ],
   "dane": "_O = '{O}'\n_u = wynik[0] if isinstance(wynik, tuple) else wynik\n_rz = [{'etykieta': 'kolor', 'komorki': kolor.tolist()}, {'etykieta': 'unique', 'komorki': _u.tolist()}]\nif 'counts' in _O: _rz.append({'etykieta': 'count', 'komorki': wynik[1].tolist()})\nif 'inverse' in _O: _rz.append({'etykieta': 'number', 'komorki': wynik[1].tolist()})\n_o = f'Different values without repetitions, SORTED: {_u.tolist()}.' + (' The second result: how many times each.' if 'counts' in _O else ' The second result: the number of each element in unique (encoding with numbers).' if 'inverse' in _O else '')\nif 'B' in kolor.tolist(): _o = f'<span class=\"zle\">\"b\", \"B\" and \"c \" (with a space) are different values for unique</span> → {len(_u)} instead of 3. First normalise: <code>np.char.lower(np.char.strip(x))</code>.'\nelif '100' in kolor.tolist(): _o = f'<span class=\"zle\">Numbers written as text sort \"like a dictionary\"</span>: {_u.tolist()} — \"100\" before \"9\". First <code>.astype(int)</code>.'\n_rys = {'rzedy': _rz, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "letter case and spaces",
     "uwaga": "\"B\" and \"c \" count separately from \"b\" and \"c\" — 5 \"different\" colours instead of 3."
    },
    {
     "etykieta": "numbers as text",
     "uwaga": "[\"10\", \"9\", \"100\"] → sorted '10', '100', '9' — like in a dictionary, not like numbers."
    }
   ]
  },
  "dalej": [
   [
    null,
    "unique() / nunique() in pandas"
   ],
   null,
   null,
   null
  ],
  "inne_kody": [
   {
    "nazwa": "▦ axis=0",
    "opis": "another example — adds: unique rows of a 2D array"
   }
  ]
 },
 "lex-np-k-porownanie": {
  "title": "Comparing arrays",
  "intro": "<p>Whether two arrays are the same — exactly or within a tolerance.</p>"
 },
 "metoda-numpy-dodatkowe-funkcje-7": {
  "regula": "np.array_equal checks whether two arrays are identical down to the last digit, and np.allclose — whether they are equal \"up to small errors\" (a tolerance for fractions).",
  "na_tabeli": "np.allclose(a, b)",
  "opis": "<p><code>rtol</code> — the relative tolerance (1e-05 of the value by default); <code>atol</code> — the absolute one (1e-08); <code>equal_nan</code> — whether two nans count as equal. The number <code>np.finfo(float).eps</code> ≈ 2.2e-16 is the smallest difference a float \"sees\" next to 1.0. That is why <code>0.1 + 0.2 == 0.3</code> → False, and <code>np.isclose</code> → True.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "numbers",
     "opcje": [
      [
       "0.1 + 0.2 and 0.3"
      ],
      [
       "1e9 and 1e9 + 100"
      ],
      [
       "1e-9 and 2e-9"
      ],
      [
       "nan and nan"
      ]
     ]
    },
    {
     "etykieta": "tolerance",
     "opcje": [
      [
       "default"
      ],
      null,
      null,
      null
     ]
    }
   ],
   "dane": "_T = '{T}'\n_w = bool(np.allclose(a, b{T})); _r = bool((a == b).all()); _d = float(abs(a - b)[0]) if a[0] == a[0] else float('nan')\n_o = f'== says {_r}, allclose says {_w}.'\nif a[0] != a[0]: _o = '<span class=\"zle\">nan ≠ nan</span> — == , array_equal and allclose give False, although \"both sides are a gap\".' + (' <code>equal_nan=True</code> treats two gaps as equal.' if 'equal_nan' in _T else '')\nelif a[0] > 1e8: _o = f'<span class=\"zle\">allclose = {_w} despite a difference of {_d:g}</span>' + (' — rtol=1e-05 is a RELATIVE tolerance: at a billion it allows ±10 000.' if _w else ' — with rtol=0 only atol counts, so 100 is already a difference.') if _w or 'rtol' in _T else ''\nelif a[0] < 1e-6: _o = (f'<span class=\"zle\">allclose = True, although one number is TWICE as large</span> — atol=1e-08 \"swallows\" everything smaller. With very small numbers set <code>atol=0</code>.' if _w else 'With atol=0 only the relative tolerance counts → 1e-9 and 2e-9 are different.')\nelif not _r and _w: _o = f'In a computer 0.1 + 0.2 is 0.30000000000000004 — == sees a difference of {_d:.0e}, allclose treats it as a rounding error.'\nif not _o: _o = f'allclose = {_w}.'\n_rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "large numbers",
     "uwaga": "<code>np.allclose(1e9, 1e9 + 100)</code> → True: the default rtol=1e-05 is 0.001% of the value."
    },
    {
     "etykieta": "very small numbers",
     "uwaga": "<code>np.allclose(1e-9, 2e-9)</code> → True: the default atol=1e-08 is larger than both numbers."
    },
    {
     "etykieta": "nan",
     "uwaga": "Two gaps are not equal to each other: all three comparisons → False (unless <code>equal_nan=True</code>)."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "checking np.linalg.solve"
   ]
  ]
 },
 "broadcasting": {
  "title": "Broadcasting",
  "intro": "<p>Operations on arrays of different shapes: the smaller array is \"stretched\" to the larger one without copying data.</p>"
 },
 "metoda-broadcasting-1": {
  "regula": "Broadcasting lets you compute on arrays of different shapes without loops: the smaller array is \"stretched\" (repeated in your head) to the shape of the larger one.",
  "sens": "The condition: shapes are compared from the end, and each pair of dimensions must be equal or one of them must be 1. Typical use: subtracting the mean of every column from the whole table in one operation.",
  "na_tabeli": "X - X.mean(axis=0)  # subtract each column's mean",
  "inne_kody": [
   {
    "opis": "another example — adds: axis="
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "matrix (2, 3)"
      ],
      [
       "vector (3,)"
      ]
     ]
    },
    {
     "opcje": [
      [
       "row (3,)"
      ],
      [
       "column (2, 1)"
      ],
      [
       "number"
      ],
      null,
      [
       "column (3, 1)"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + f'the shapes {X.shape} and {b.shape} do not fit. Dimensions are compared FROM THE RIGHT: they must be equal or one of them = 1.'\n    _rys = {'bez_rysunku': True, 'opis': _o}\nelse:\n    _w = X + b\n    _o = f'{X.shape} + {b.shape} → {_w.shape}. '\n    if b.ndim == 0: _o += 'The number goes into every cell.'\n    elif X.ndim == 1 and b.ndim == 2: _o = f'<span class=\"zle\">{X.shape} + {b.shape} → a table {_w.shape}</span> — the vector stretched downwards, the column sideways. No error! This is how a silent mistake with y − y_pred happens.'\n    elif b.ndim == 1: _o += 'Row b added to EVERY row of X (as if repeated downwards).'\n    else: _o += 'Column b added to EVERY column of X (as if repeated sideways).'\n    _rys = {'dane': np.atleast_2d(_w).tolist(), 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "(2,) to (2, 3)",
     "uwaga": "A vector of length 2 does not fit 3 columns → ValueError: operands could not be broadcast together."
    },
    {
     "etykieta": "vector + column",
     "uwaga": "(3,) + (3, 1) → a 3×3 table with no error at all — the classic mistake when subtracting predictions."
    }
   ]
  },
  "dalej": [
   [
    null,
    "column (n, 1) × matrix"
   ],
   null,
   null,
   null,
   [
    null,
    "standardising columns"
   ]
  ]
 },
 "metoda-broadcasting-2": {
  "_nazwy": {
   "mnoznik": "multiplier",
   "wiersze": "rows",
   "sklep": "shop"
  },
  "nazwa": "column (n, 1) × matrix",
  "regula": "A vector set up as a column of shape (n, 1) works on a matrix row by row: number i from the column goes to the whole row i.",
  "na_tabeli": "X / X.sum(axis=1, keepdims=True)  # shares within a row",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "second",
     "opcje": [
      [
       "(2, 1) column"
      ],
      [
       "(3,) row"
      ],
      null,
      null,
      [
       "row sum"
      ],
      [
       "sum, keepdims"
      ]
     ]
    },
    {
     "etykieta": "operation"
    }
   ],
   "dane": "if _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + f'{m.shape} and {mnoznik.shape} do not fit: from the right 3 ≠ 2. ' + ('The sum with axis=1 lost a dimension — add <code>keepdims=True</code>.' if 'sum' in r'''{W}''' else 'Turn the vector into a column: <code>.reshape(2, 1)</code>.')\n    _rys = {'bez_rysunku': True, 'opis': _o}\nelse:\n    _w = m {OP} mnoznik\n    _o = (f'Column {mnoznik.shape}: number i works on the whole row i.' if mnoznik.shape[-1] == 1 else f'Row {mnoznik.shape}: number j works on the whole column j.')\n    if 'keepdims' in r'''{W}''' and '{OP}' == '/': _o = 'Each cell / the sum of its row = the share of the month in the shop sales (rows sum to 1).'\n    _rys = {'dane': [[round(v, 2) for v in r] for r in np.asarray(_w, dtype=float).tolist()], 'etw': ['shop A', 'shop B'], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "(2,) without reshape",
     "uwaga": "A vector (2,) is treated as a ROW, and the matrix has 3 columns → ValueError."
    },
    {
     "etykieta": "sum without keepdims",
     "uwaga": "<code>m / m.sum(axis=1)</code> → ValueError: the sum has shape (2,). With <code>keepdims=True</code> it has (2, 1) and works."
    }
   ]
  },
  "dalej": [
   [
    null,
    "broadcasting 1D + 2D"
   ],
   null,
   [
    null,
    "sum with axis and keepdims"
   ],
   null,
   [
    null,
    "np.broadcast_to — stretching without copying"
   ]
  ],
  "sens": "Use it when every row has its own number: its own sum for computing shares, its own weight or a mean to subtract."
 },
 "metoda-np-broadcast-to": {
  "_nazwy": {
   "przypadki": "cases",
   "zrodlo": "source",
   "cel": "target",
   "wynik": "result",
   "zapis": "mode",
   "tylko": "just",
   "czytaj": "look",
   "zapisz": "write",
   "do": "into",
   "wyniku": "result",
   "kopii": "duplicate",
   "źródło": "source",
   "krok": "step",
   "w": "of",
   "bajtach": "bytes",
   "po": "after",
   "każdej": "each",
   "osi": "axis",
   "ta": "the",
   "sama": "same",
   "liczba": "number",
   "powtórzona": "repeated",
   "wspólna": "shares",
   "pamięć": "memory",
   "ze": "with",
   "źródłem": "source",
   "zapisie": "writing"
  },
  "nazwa": "np.broadcast_to(array, shape) — stretching without copying (a read-only view)",
  "regula": "np.broadcast_to stretches an array to a larger shape by the broadcasting rules, without copying the numbers in memory.",
  "sens": "<p>You have 4 numbers, one per image channel. You need them in every pixel of an 8 × 8 × 4 map (e.g. a \"this channel stays, this one drops out\" mask in SpatialDropout2D). The call <code>np.broadcast_to(mask, (8, 8, 4))</code> gives an array of that shape. But NumPy does not rewrite the numbers 64 times — it only remembers \"stand still along these axes\" (step 0). Usually you do not need it at all, because <code>maps * mask</code> stretches by itself; broadcast_to is useful when a function requires the full shape or you want to see it.</p>",
  "na_tabeli": "np.broadcast_to(w, X.shape)",
  "opis": "<ul><li><code>array</code> — what to stretch; <code>shape</code> — the target shape (a tuple)</li><li>the rule: compare shapes from the right; each pair must be equal or one of them = 1</li><li>the result is read-only (a view) — for changes <code>.copy()</code>; with a copy in memory right away: <code>np.tile</code>, <code>np.repeat</code></li><li>related: <code>np.broadcast_shapes((3, 1), (4,))</code> — the resulting shape alone; <code>np.broadcast_arrays(a, b)</code> — both stretched; PyTorch: <code>x.expand(8, 8, 4)</code>, <code>torch.broadcast_to</code></li></ul>",
  "pod_spodem": {
   "kroki": [
    [
     "put the shapes one under the other, aligned to the right",
     "(1, 1, 4) over (8, 8, 4)"
    ],
    [
     "each pair: equal or one = 1 (that one stretches)"
    ],
    [
     "a stretched axis gets step 0 — reading stands still",
     "result.strides → (0, 0, 8)"
    ],
    [
     "nothing is copied — it is a view of the source",
     "np.shares_memory(result, source) → True"
    ]
   ]
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "source shape → target"
    },
    {
     "etykieta": "what next with the result"
    }
   ],
   "dane": "_T = {'could not be broadcast': 'shapes are matched FROM THE RIGHT: (3,) faces the axis of length 4. For rows use the shape (3, 1) — zrodlo[:, None].', 'read-only': 'the broadcast_to result is a read-only view (one number repeated many times). For changes make a .copy().'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = f'{zrodlo.shape} → {wynik.shape}: {wynik.size} cells, but only {zrodlo.size} source numbers in memory. '\n    if zapis == 'zapisz do kopii (.copy())': _o += 'The copy has its own memory — the write changed only the result, the source stayed unchanged.'\n    else: _o += 'Step 0 in strides = this axis only \"repeats\" the number; nothing was copied.'\n    _rys = {'opis': _o, 'porownaj': {'cells in the result': int(wynik.size), 'numbers in memory': int(zrodlo.size)}}",
   "pulapki": [
    {
     "etykieta": "(3,) → (3, 4) — wrong axis",
     "uwaga": "Broadcasting matches shapes FROM THE RIGHT: (3,) faces the last axis of length 4 — 3 ≠ 4 and there is no 1, so an error. Numbers for rows must have the shape (3, 1): <code>zrodlo[:, None]</code> or <code>np.expand_dims(zrodlo, 1)</code>."
    },
    {
     "etykieta": "writing to the result",
     "uwaga": "The result is only a \"view\" of a few source numbers repeated many times (strides with zeros) — NumPy blocks writing, because changing one cell would change all its copies. When you want to change it, make a .copy()."
    }
   ]
  },
  "dalej": [
   [
    null,
    "broadcasting — the rules (from the right, 1 stretches)"
   ],
   [
    null,
    "column (n, 1) × matrix"
   ],
   [
    null,
    "np.expand_dims — add an axis of 1 so the shapes fit"
   ],
   [
    null,
    "SpatialDropout2D — a channel mask stretched over the whole map"
   ],
   [
    null,
    ".reshape — changing the shape"
   ]
  ]
 },
 "lex-np-k-rng": {
  "title": "The rng generator (recommended)",
  "intro": "<p>The modern way: you create an <code>rng</code> generator with a seed, then draw with its methods.</p>"
 },
 "metoda-metody-tworzenia-tablic-4": {
  "_nazwy": {
   "rzutów": "dice",
   "kostką": "rolls",
   "losuje": "keeps",
   "dalej": "drawing"
  },
  "regula": "np.random.default_rng(seed) creates a random number generator; the same seed always gives the same series of numbers, so results can be repeated.",
  "sens": "Thanks to the seed someone else (or you tomorrow) gets identical numbers, and so the same data split and the same model result. The same idea in sklearn is the <code>random_state</code> parameter.",
  "na_tabeli": "rng = np.random.default_rng(42)",
  "opis": "<p><code>seed</code> — any integer (the same = the same series) or None (random, different every time).</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "before b",
     "opcje": [
      [
       "the same rng"
      ],
      [
       "a new rng(42)"
      ]
     ]
    }
   ],
   "dane": "def _hist(x, bins=12, lo=None, hi=None):\n    _x = np.asarray(x, dtype=float).ravel()\n    _l, _g = np.histogram(_x, bins=bins, range=(lo if lo is not None else _x.min(), hi if hi is not None else _x.max()))\n    return _l.tolist(), [round(v, 3) for v in _g.tolist()]\ndef _zlicz(x, wart):\n    _x = np.asarray(x).ravel().tolist()\n    return [[str(w), _x.count(w)] for w in wart]\n_D = r'''{DRUGI}'''\n_s = '{SEED}'\n_o = f'Seed {_s}: the second five is a continuation of the same series — different numbers than the first. Run it again: you get exactly the same.'\nif _s == 'None': _o = '<span class=\"zle\">Without a seed every run gives different numbers</span> — the result (e.g. a data split) cannot be repeated or checked. Give a seed in analyses.'\nelif 'default_rng' in _D: _o = f'<span class=\"zle\">A new generator with the same seed starts the series again</span> → b = a ({a.tolist()}). This happens when you create rng in a loop: every \"draw\" is identical. Create rng ONCE.'\n_rys = {'slupki': _zlicz(np.concatenate([a, b]), [1, 2, 3, 4, 5, 6]), 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without a seed",
     "uwaga": "<code>default_rng(None)</code> — different rolls on every run. Click the panel again and compare."
    },
    {
     "etykieta": "a new rng with the same seed",
     "uwaga": "Creating the generator a second time with seed=42 rewinds the series to the start: b comes out the same as a."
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
    "old np.random.seed"
   ]
  ]
 },
 "metoda-np-rng-integers": {
  "_nazwy": {
   "rzuty": "rolls",
   "najmniejsza": "smallest",
   "największa": "largest"
  },
  "regula": "rng.integers draws integers from low to high — but high never comes up (the bound is excluded), unless you set endpoint=True.",
  "na_tabeli": "rng.integers(0, len(a), size=10)",
  "opis": "<p><code>low</code> — from (included); <code>high</code> — to (NOT included); <code>size</code> — how many numbers (or a shape, e.g. (2, 3)); <code>endpoint=True</code> — high is included too.</p>",
  "inne_kody": [
   {
    "opis": "another example — adds: high=, low="
   }
  ],
  "sterowanie": {
   "dane": "def _hist(x, bins=12, lo=None, hi=None):\n    _x = np.asarray(x, dtype=float).ravel()\n    _l, _g = np.histogram(_x, bins=bins, range=(lo if lo is not None else _x.min(), hi if hi is not None else _x.max()))\n    return _l.tolist(), [round(v, 3) for v in _g.tolist()]\ndef _zlicz(x, wart):\n    _x = np.asarray(x).ravel().tolist()\n    return [[str(w), _x.count(w)] for w in wart]\n_mx = int(rzuty.max())\n_o = f'Numbers from 1 to {_mx}: the upper bound high={HIGH} ' + ('IS included (endpoint=True).' if '{EP}' else 'is NOT included.')\nif {HIGH} == 6 and not '{EP}': _o = '<span class=\"zle\">A six did not come up even once</span> — high=6 is excluded, the die has only 1–5. A die: <code>integers(1, 7)</code> or <code>integers(1, 6, endpoint=True)</code>.'\nelif {HIGH} == 7 and '{EP}': _o = '<span class=\"zle\">A seven came up</span> — with endpoint=True the bound 7 is included too. endpoint changes the meaning of high.'\nif {SIZE} == 10: _o += ' With 10 rolls the bars are very uneven — that is ordinary chance.'\n_rys = {'slupki': _zlicz(rzuty, list(range(1, 8))), 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "high=6 for a die",
     "uwaga": "<code>integers(1, 6)</code> draws only 1–5: a six never comes up."
    },
    {
     "etykieta": "endpoint=True",
     "uwaga": "With <code>endpoint=True</code> high is included — <code>integers(1, 7, endpoint=True)</code> gives sevens too."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "old np.random.randint"
   ],
   null,
   [
    null,
    "np.bincount (counting)"
   ],
   [
    null,
    "recognising a distribution"
   ]
  ]
 },
 "metoda-np-rng-uniform": {
  "_nazwy": {
   "dojazd": "commute",
   "minuty": "minutes",
   "średnia": "Mean"
  },
  "regula": "rng.uniform draws numbers with a fraction from the interval [low, high), and every value in that interval is equally likely (the uniform distribution).",
  "na_tabeli": "rng.uniform(0, 1, size=len(a))",
  "opis": "<p><code>low</code> — from (included); <code>high</code> — to (not included); <code>size</code> — how many numbers.</p>",
  "sterowanie": {
   "dane": "def _hist(x, bins=12, lo=None, hi=None):\n    _x = np.asarray(x, dtype=float).ravel()\n    _l, _g = np.histogram(_x, bins=bins, range=(lo if lo is not None else _x.min(), hi if hi is not None else _x.max()))\n    return _l.tolist(), [round(v, 3) for v in _g.tolist()]\ndef _zlicz(x, wart):\n    _x = np.asarray(x).ravel().tolist()\n    return [[str(w), _x.count(w)] for w in wart]\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'low larger than high — the Generator does not draw from a \"reversed\" interval. Check the order of the bounds.'\n    _rys = {'bez_rysunku': True, 'opis': _o}\nelse:\n    _l, _g = _hist(dojazd, 10, {LOW}, {HIGH})\n    _o = f'Every value in [{LOW}, {HIGH}) equally possible — the bars roughly even, the mean ≈ the middle ({({LOW} + {HIGH}) / 2:g}).'\n    if {SIZE} == 10: _o = f'<span class=\"zle\">10 numbers are too few to see an \"even\" distribution</span> — the bars jump, the mean {dojazd.mean():.1f} instead of {({LOW} + {HIGH}) / 2:g}.'\n    _rys = {'l': _l, 'g': _g, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "low > high",
     "uwaga": "<code>rng.uniform(40, 30)</code> → ValueError: high - low &lt; 0."
    },
    {
     "etykieta": "small sample",
     "uwaga": "With 10 numbers the distribution does not look even at all — that is normal for a small sample."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "uniform vs exponential"
   ],
   [
    null,
    "old np.random.rand"
   ],
   [
    null,
    "rng.integers (integers)"
   ],
   null
  ]
 },
 "metoda-np-rng-normal": {
  "_nazwy": {
   "średnia": "Mean",
   "ujemnych": "negative"
  },
  "regula": "rng.normal draws numbers from the normal distribution (the \"bell\"): most fall close to the mean loc, and the further from it, the rarer — scale sets the width of the hill.",
  "sens": "Many draws give a mean ≈ loc and a standard deviation ≈ scale, and about 68% of the values lie no further than one standard deviation from the mean — that is what every \"bell\" looks like.",
  "na_tabeli": "a + rng.normal(0, 1, size=len(a))  # noise",
  "opis": "<p><code>loc</code> — the mean (the middle of the hill); <code>scale</code> — the standard deviation (the width); <code>size</code> — how many numbers.</p><ul><li>Siblings for \"real-life\" data: <code>rng.lognormal(mean, sigma, n)</code> — always positive, with a long right tail (prices, incomes, times; <code>mean</code>, <code>sigma</code> refer to the logarithm, not the numbers themselves)</li><li><code>rng.exponential(scale, n)</code> — time to an event</li><li><code>rng.binomial(n, p, size)</code> — the number of successes</li><li><code>rng.poisson(lam, size)</code> — the number of events; <code>rng.uniform(low, high, size)</code></li><li><code>rng.beta(a, b, size)</code> — fractions 0–1 (e.g. conversion)</li></ul>",
  "sterowanie": {
   "dane": "def _hist(x, bins=12, lo=None, hi=None):\n    _x = np.asarray(x, dtype=float).ravel()\n    _l, _g = np.histogram(_x, bins=bins, range=(lo if lo is not None else _x.min(), hi if hi is not None else _x.max()))\n    return _l.tolist(), [round(v, 3) for v in _g.tolist()]\ndef _zlicz(x, wart):\n    _x = np.asarray(x).ravel().tolist()\n    return [[str(w), _x.count(w)] for w in wart]\n_l, _g = _hist(x, 16)\n_w = float(np.mean(np.abs(x - {LOC}) < {SCALE})) * 100\n_neg = int((x < 0).sum())\n_o = f'A hill around {LOC}; within the band {LOC} ± {SCALE} (one standard deviation) are {_w:.0f}% of the numbers (theory: 68%).'\nif _neg: _o = f'<span class=\"zle\">{_neg} negative values</span> — the normal distribution has no lower bound. With the mean {LOC} and scale {SCALE} prices / heights below zero are possible; clip them (np.clip) or pick another distribution.'\nelif {SIZE} == 20: _o = f'<span class=\"zle\">With 20 numbers you cannot see the bell</span> — the mean {x.mean():.1f}, std {x.std():.1f} differ from {LOC} and {SCALE}.'\nelif {SCALE} == 25: _o = f'scale = STD DEVIATION, not variance: scale=25 → roughly ±25 from the mean (from {{LOC} - 25} to {{LOC} + 25}). The variance would be 625.'\n_rys = {'l': _l, 'g': _g, 'linie': [{'x': {LOC}, 'etykieta': 'loc'}, {'x': {LOC} - {SCALE}, 'kreski': True}, {'x': {LOC} + {SCALE}, 'kreski': True}], 'pasmo': [{LOC} - {SCALE}, {LOC} + {SCALE}], 'czerwone_ponizej': 0, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "negative values",
     "uwaga": "A price of 20 on average, scale 10 → a few percent of draws below zero."
    },
    {
     "etykieta": "small sample",
     "uwaga": "20 numbers from the normal distribution rarely look like a bell."
    },
    {
     "etykieta": "scale = std",
     "uwaga": "scale=25 is a standard deviation of 25 (variance 625) — a very wide hill."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "old np.random.randn"
   ],
   [
    null,
    "np.clip (clipping)"
   ],
   null
  ]
 },
 "metoda-np-multinomial": {
  "_nazwy": {
   "kasy": "tills",
   "razem": "total"
  },
  "regula": "rng.multinomial(n, pvals) shares n trials between several categories with known chances — e.g. 100 customers choose one of 3 tills with chances of 50%, 30% and 20%.",
  "sens": "The result is the number of hits in each category; together always n.",
  "na_tabeli": "rng.multinomial(100, [0.5, 0.3, 0.2])",
  "opis": "<p><code>n</code> — how many trials in total; <code>pvals</code> — the chances of the categories (fractions, sum = 1); <code>size</code> — how many such simulations (each in its own row). It is the binomial (<code>binomial</code>) for more than two outcomes. The old form: <code>np.random.multinomial(n, pvals)</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "n (customers)"
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_T = {'pvals': 'pvals are fractions summing to 1 (0.5, 0.3, 0.2), not percentages (50, 30, 20).'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _pv = {PV}; _n = {N}\n    _ocz = [round(_n * p, 1) for p in _pv[:-1]] + [round(_n * (1 - sum(_pv[:-1])), 1)]\n    if abs(sum(_pv) - 1) > 1e-9: _o = '<span class=\"zle\">The chances sum to ' + str(round(sum(_pv), 3)) + '</span> — NumPy silently computes the last one as the remainder: ' + str(round(1 - sum(_pv[:-1]), 3)) + ', not ' + str(_pv[-1]) + '. Expected: ' + str(_ocz) + '.'\n    elif _n <= 10: _o = 'Drawn ' + str(kasy.tolist()) + ', expected n·p = ' + str(_ocz) + ' — with a small n chance mixes up the proportions a lot.'\n    else: _o = 'Drawn ' + str(kasy.tolist()) + ', expected n·p = ' + str(_ocz) + ' — the more trials, the closer to the proportions.'\n    _rys = {'slupki': [['till ' + str(i + 1), int(k), RD if abs(sum(_pv) - 1) > 1e-9 and i == len(_pv) - 1 else NB] for i, k in enumerate(kasy)], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "chances do not sum to 1",
     "uwaga": "0.5 + 0.3 + 0.3 = 1.1, and there is no error: NumPy silently treats the LAST chance as the remainder (1 − 0.8 = 0.2). The result looks correct, but simulates different proportions than the ones entered."
    },
    {
     "etykieta": "percentages instead of fractions",
     "uwaga": "<code>pvals</code> are fractions (0.5, 0.3, 0.2), not percentages (50, 30, 20) — with percentages ValueError."
    }
   ]
  },
  "dalej": [
   [
    null,
    "binomial (2 outcomes)"
   ],
   [
    null,
    "choice with p= (single picks)"
   ],
   null,
   [
    null,
    "chi² (do the proportions fit)"
   ]
  ]
 },
 "metoda-np-rng-choice": {
  "_nazwy": {
   "kolory": "colours",
   "biały": "white",
   "czarny": "black",
   "żółty": "yellow"
  },
  "regula": "rng.choice draws elements from a given list: with repetition or without (replace=False), with equal chances or with your own probabilities p.",
  "na_tabeli": "rng.choice(a, size=10, replace=False)",
  "opis": "<p><code>size</code> — how many draws; <code>replace</code> — True: with repetition, False: without; <code>p</code> — the chance of each element (sum 1).</p>",
  "inne_kody": [
   {
    "opis": "another example — adds: return_counts=, unique"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    null,
    null,
    {
     "opcje": [
      [
       "equal"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _b = _blad or ''\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('without replacement you cannot draw 5 different ones from 3 colours.' if 'larger sample' in _b else 'the probabilities p must sum to 1 (here 0.5 + 0.3 + 0.1 = 0.9).')\n    _rys = {'bez_rysunku': True, 'opis': _o}\nelse:\n    _r = np.random.default_rng(4).choice(kolory, size={SIZE}, replace={R}, p={PR}).tolist()\n    _o = (f'With repetition (replace=True): the same colour can come up several times.' if {R} else 'Without repetition: each colour at most once — like drawing balls without putting them back.')\n    if {PR} is not None: _o += ' With p the colours have different chances: ' + ', '.join(f'{k} {int(v * 100)}%' for k, v in zip(kolory, {PR})) + '.'\n    _rys = {'rzedy': [{'etykieta': 'drawn', 'komorki': _r, 'grupy': [kolory.index(v) for v in _r]}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "more than there is",
     "uwaga": "<code>replace=False</code> and size=5 from 3 colours → ValueError: Cannot take a larger sample than population…"
    },
    {
     "etykieta": "p does not sum to 1",
     "uwaga": "<code>p=[0.5, 0.3, 0.1]</code> → ValueError: probabilities do not sum to 1."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "old np.random.choice"
   ],
   [
    null,
    "sample(n) in pandas"
   ],
   [
    null,
    "np.unique (counting)"
   ]
  ]
 },
 "metoda-np-rng-permutation": {
  "_nazwy": {
   "cechy": "features",
   "etykiety": "labels",
   "wynik": "result"
  },
  "regula": "rng.permutation returns a copy of the elements in a random order (it shuffles like a deck of cards), and leaves the original unchanged.",
  "na_tabeli": "X[rng.permutation(len(X))]",
  "opis": "<p>The argument: an array (you get a shuffled copy) or a number n (a random order of the numbers 0…n−1).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "shuffling",
     "opcje": [
      [
       "shared indices"
      ],
      [
       "X and y separately"
      ]
     ]
    }
   ],
   "dane": "_E = r'''{E}'''\nif 'shuffle' in _E:\n    _o = '<span class=\"zle\">rng.shuffle shuffles IN PLACE and returns None</span> — None was printed, and X is already mixed up (the original is lost). A copy is returned by <code>rng.permutation</code>.'\n    _rys = {'rzedy': [{'etykieta': 'X after', 'komorki': X.tolist()}], 'opis': _o}\nelse:\n    _pary = [f'{a}–{b}' for a, b in zip(Xp.tolist(), yp.tolist())]\n    _ok = all(('abcd'.index(b) + 1) * 10 == a for a, b in zip(Xp.tolist(), yp.tolist()))\n    _o = 'A shared permutation of indices → X and y shuffled the same way, pairs kept: ' + ', '.join(_pary) + '.' if _ok else '<span class=\"zle\">Two separate shuffles broke the pairs</span>: ' + ', '.join(_pary) + ' — the features no longer match the labels. Shuffle the INDICES once and use them for both.'\n    _rys = {'rzedy': [{'etykieta': 'X', 'komorki': Xp.tolist()}, {'etykieta': 'y', 'komorki': yp.tolist(), 'zle': [] if _ok else [i for i, (a, b) in enumerate(zip(Xp.tolist(), yp.tolist())) if ('abcd'.index(b) + 1) * 10 != a]}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "X and y separately",
     "uwaga": "Two permutation calls shuffle X and y INDEPENDENTLY — the feature–label pairs drift apart, with no error."
    },
    {
     "etykieta": "shuffle returns None",
     "uwaga": "<code>rng.shuffle(X)</code> changes X in place and returns None."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "train_test_split (shuffles for you)"
   ],
   null,
   null
  ]
 },
 "metoda-np-rng-exponential": {
  "_nazwy": {
   "czekanie": "wait",
   "minuty": "minutes",
   "do": "until",
   "klienta": "customer",
   "średnia": "Mean",
   "mediana": "Median"
  },
  "regula": "rng.exponential draws waiting times for a random event (a customer, a failure, a phone call): many short ones, fewer and fewer long ones; scale is the mean time.",
  "na_tabeli": "rng.exponential(a.mean(), size=1000)",
  "opis": "<p><code>scale</code> — the mean waiting time (= 1 / λ, where λ is the number of events per unit of time); <code>size</code> — how many numbers.</p>",
  "sterowanie": {
   "dane": "def _hist(x, bins=12, lo=None, hi=None):\n    _x = np.asarray(x, dtype=float).ravel()\n    _l, _g = np.histogram(_x, bins=bins, range=(lo if lo is not None else _x.min(), hi if hi is not None else _x.max()))\n    return _l.tolist(), [round(v, 3) for v in _g.tolist()]\ndef _zlicz(x, wart):\n    _x = np.asarray(x).ravel().tolist()\n    return [[str(w), _x.count(w)] for w in wart]\n_l, _g = _hist(czekanie, 14, 0, float(np.percentile(czekanie, 99)))\n_sr, _me = czekanie.mean(), np.median(czekanie)\n_o = f'Many short waits, fewer and fewer long ones. The mean ≈ scale ({_sr:.1f} ≈ {SCALE}); the median {_me:.1f} is smaller than the mean — a long right tail.'\nif {SCALE} < 1: _o = f'<span class=\"zle\">scale is the mean TIME, not the rate λ</span>: scale=0.25 → {_sr * 60:.0f} seconds on average. \"4 customers a minute\" is scale = 1/4 min, and \"every 4 minutes\" is scale = 4.'\nelif {SIZE} == 10: _o = f'<span class=\"zle\">10 times are too few</span> — the mean {_sr:.1f} can differ a lot from {SCALE}.'\n_rys = {'l': _l, 'g': _g, 'linie': [{'x': float(_sr), 'etykieta': 'mean'}, {'x': float(_me), 'etykieta': 'median', 'kreski': True}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "λ instead of scale",
     "uwaga": "Entering the rate (0.25) instead of the mean time (4) gives a wait of 15 seconds instead of 4 minutes."
    },
    {
     "etykieta": "small sample",
     "uwaga": "With 10 times the mean and the shape of the distribution are random."
    }
   ]
  },
  "dalej": [
   [
    null,
    "uniform vs exponential"
   ],
   null,
   null,
   [
    null,
    "Poisson (number of events)"
   ]
  ]
 },
 "metoda-np-rng-gamma": {
  "_nazwy": {
   "kwoty": "amounts",
   "średnia": "Mean",
   "mediana": "Median"
  },
  "regula": "rng.gamma draws positive values from a skewed distribution (a long right tail) — a good model of purchase amounts, service times, rainfall; mean = shape × scale.",
  "na_tabeli": "rng.gamma(2, a.mean() / 2, size=1000)",
  "opis": "<p><code>shape</code> — the shape (small: a strong skew, large: almost symmetric); <code>scale</code> — the scale; mean = shape × scale.</p>",
  "sterowanie": {
   "dane": "def _hist(x, bins=12, lo=None, hi=None):\n    _x = np.asarray(x, dtype=float).ravel()\n    _l, _g = np.histogram(_x, bins=bins, range=(lo if lo is not None else _x.min(), hi if hi is not None else _x.max()))\n    return _l.tolist(), [round(v, 3) for v in _g.tolist()]\ndef _zlicz(x, wart):\n    _x = np.asarray(x).ravel().tolist()\n    return [[str(w), _x.count(w)] for w in wart]\n_l, _g = _hist(kwoty, 14, 0, float(np.percentile(kwoty, 99)))\n_sr, _me = kwoty.mean(), np.median(kwoty)\n_o = f'Mean is ≈ shape × scale = {{SH}} × {SC} = {{SH} * {SC}:g} (it came out {_sr:.0f}); the median {_me:.0f} lower — a right tail of expensive purchases.'\nif {SH} >= 10: _o = f'<span class=\"zle\">scale is NOT the mean</span>: shape=10, scale={SC} → {_sr:.0f} on average, not {SC}. Mean = shape × scale. With a large shape the distribution becomes almost symmetric.'\nelif {SH} < 1: _o = f'<span class=\"zle\">shape &lt; 1: most amounts near zero</span>, and a few huge ones pull the mean ({_sr:.0f}) far from the median ({_me:.0f}). The median describes a typical purchase better.'\nelif {SH} == 1: _o += ' shape=1 is exactly the exponential distribution.'\n_rys = {'l': _l, 'g': _g, 'linie': [{'x': float(_sr), 'etykieta': 'mean'}, {'x': float(_me), 'etykieta': 'median', 'kreski': True}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "scale ≠ mean",
     "uwaga": "shape=10, scale=50 → about 500 on average, not 50."
    },
    {
     "etykieta": "shape < 1",
     "uwaga": "shape=0.5: lots of small amounts and a few very large ones — the mean is far from the median."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "median vs mean"
   ],
   [
    null,
    "heavy tails"
   ],
   [
    null,
    "np.log (reduces skew)"
   ]
  ]
 },
 "numpy-liczby-losowe": {
  "title": "The old np.random interface",
  "intro": "<p>You will meet the <code>np.random.*</code> functions in older code and materials. They work, but in new code the <code>rng</code> generator is recommended.</p>"
 },
 "metoda-numpy-liczby-losowe-1": {
  "_nazwy": {
   "bez": "no",
   "nowego": "new"
  },
  "nazwa": "np.random.seed(seed)",
  "regula": "np.random.seed sets the \"draw number\" for NumPy's old, global generator — after the same seed the following draws come out identical.",
  "na_tabeli": "np.random.seed(42)",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "draw"
    },
    {
     "etykieta": "before b",
     "opcje": [
      null,
      [
       "nothing"
      ]
     ]
    }
   ],
   "dane": "_G, _R = r'''{GEN}''', r'''{RESET}'''\n_rowne = a.tolist() == b.tolist()\nif 'default_rng' in _G: _o = '<span class=\"zle\">np.random.seed does not affect default_rng()</span> — the new generator has its own seed (none here), so a and b are random on every run. Give the seed in <code>default_rng(0)</code>.'\nelif _R.startswith('np.random.seed'): _o = f'The same seed before every draw → b = a ({a.tolist()}).'\nelse: _o = '<span class=\"zle\">seed sets the START of the series, not \"always the same numbers\"</span> — b is the continuation, so different from a. The whole script from the start is what repeats.'\n_rys = {'rzedy': [{'etykieta': 'a', 'komorki': a.tolist()}, {'etykieta': 'b', 'komorki': b.tolist(), 'podswietl': [i for i in range(5) if _rowne]}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "seed only once",
     "uwaga": "Without a new seed the second five is different — seed does not \"freeze\" every draw."
    },
    {
     "etykieta": "seed and default_rng",
     "uwaga": "<code>np.random.seed</code> does not affect <code>np.random.default_rng()</code> — there a and b change every time."
    }
   ]
  },
  "dalej": [
   [
    null,
    "default_rng(seed) — the new API"
   ],
   null,
   null,
   null
  ],
  "sens": "You will meet it in older code and tutorials. In new code it is better to make your own generator: <code>rng = np.random.default_rng(42)</code>, because another part of the program will not change its state."
 },
 "metoda-numpy-liczby-losowe-2": {
  "nazwa": "np.random.rand(n)",
  "regula": "np.random.rand draws numbers from the interval from 0 to 1 (1 not included), every value equally likely — the old API, in new code rng.random.",
  "na_tabeli": "np.random.rand(len(a))",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "function"
    },
    {
     "etykieta": "arguments"
    }
   ],
   "dane": "if _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'rand takes the dimensions as SEPARATE numbers: <code>rand(2, 3)</code>, not a tuple. The new <code>rng.random((2, 3))</code> takes a tuple.'\n    _rys = {'bez_rysunku': True, 'opis': _o}\nelse:\n    _k = [round(v, 2) for v in x.ravel().tolist()]\n    _o = f'Shape {x.shape}; all numbers in [0, 1).' if '{F}' == 'rand' else f'<span class=\"zle\">randn is the NORMAL distribution</span> (mean 0, standard deviation 1): there are negative numbers and numbers above 1 ({min(_k)} … {max(_k)}). rand draws from 0 to 1.'\n    _rys = {'rzedy': [{'etykieta': 'x', 'komorki': _k, 'zle': [i for i, v in enumerate(_k) if v < 0 or v >= 1]}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a tuple as the shape",
     "uwaga": "<code>np.random.rand((2, 3))</code> → TypeError: 'tuple' object cannot be interpreted as an integer."
    },
    {
     "etykieta": "randn instead of rand",
     "uwaga": "One letter of difference: randn gives the normal distribution with negative numbers."
    }
   ]
  },
  "dalej": [
   [
    null,
    "rng.uniform — the new API"
   ],
   null,
   null,
   [
    null,
    "x < 0.6 (a mask)"
   ]
  ],
  "sens": "It is useful for quick trial data and for a random split, e.g. rows with a number below 0.8 go to training."
 },
 "metoda-numpy-liczby-losowe-3": {
  "_nazwy": {
   "rzuty": "rolls",
   "wartosci": "values",
   "ile": "counts"
  },
  "regula": "np.random.randint draws integers from low to high, but without high (the upper bound is excluded) — the older counterpart of rng.integers.",
  "na_tabeli": "np.random.randint(0, len(a), size=10)",
  "opis": "<p><code>low</code> — from (included); <code>high</code> — to (NOT included); one number <code>randint(5)</code> = from 0 to 4; <code>size</code> — how many or a shape.</p>",
  "inne_kody": [
   {
    "opis": "another example — adds: high=, low="
   }
  ],
  "sterowanie": {
   "dane": "_wart, _ile = wartosci.tolist(), ile.tolist()\n_o = f'The numbers {_wart[0]}–{_wart[-1]} come up: low={LOW} is included, high={HIGH} is NOT. Each about {6000 // len(_wart)} times.'\nif {HIGH} == 6 and {LOW} == 1: _o = '<span class=\"zle\">There is no six</span> — randint(1, 6) is a 1–5 die. Unlike Python\\'s <code>random.randint</code>, which includes the upper bound.'\nelif {LOW} == 0: _o = f'<span class=\"zle\">0 comes up</span> — low=0 is part of the draw; a die starts at 1.'\n_rys = {'slupki': [[str(w), i] for w, i in zip(_wart, _ile)], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "high=6 for a die",
     "uwaga": "<code>np.random.randint(1, 6)</code> draws 1–5 — a six never comes up."
    },
    {
     "etykieta": "low=0",
     "uwaga": "With low=0 a zero appears in the results."
    }
   ]
  },
  "dalej": [
   [
    null,
    "rng.integers — the new API"
   ],
   null,
   null,
   [
    null,
    "range (also without the end)"
   ]
  ]
 },
 "metoda-numpy-liczby-losowe-4": {
  "_nazwy": {
   "wzrost": "height"
  },
  "nazwa": "np.random.randn(n)",
  "regula": "np.random.randn draws numbers from the standard normal distribution (mean 0, standard deviation 1) — the old API, in new code rng.standard_normal / rng.normal.",
  "na_tabeli": "a + np.random.randn(len(a))",
  "opis": "<p>In the new generator <code>rng.standard_normal(n)</code> does the same (<code>rng = np.random.default_rng(seed)</code>); another mean and standard deviation: <code>rng.normal(loc, scale, n)</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "expression"
    }
   ],
   "dane": "def _hist(x, bins=12, lo=None, hi=None):\n    _x = np.asarray(x, dtype=float).ravel()\n    _l, _g = np.histogram(_x, bins=bins, range=(lo if lo is not None else _x.min(), hi if hi is not None else _x.max()))\n    return _l.tolist(), [round(v, 3) for v in _g.tolist()]\ndef _zlicz(x, wart):\n    _x = np.asarray(x).ravel().tolist()\n    return [[str(w), _x.count(w)] for w in wart]\n_E = r'''{E}'''\n_l, _g = _hist(wzrost, 14)\n_o = f'Shape {wzrost.shape}: mean {wzrost.mean():.1f}, standard deviation {wzrost.std():.1f}.'\nif wzrost.ndim == 2: _o = f'<span class=\"zle\">randn(170, 5) is a SHAPE (170 rows × 5 columns)</span>, not a mean and a standard deviation — the numbers are still around 0. You get the mean and standard deviation by arithmetic: <code>170 + 5 * randn(n)</code>.'\nelif _E.startswith('5 +'): _o = f'<span class=\"zle\">Swapped</span>: mean 5, standard deviation 170 — \"heights\" from {wzrost.min():.0f} to {wzrost.max():.0f} cm.'\nelif _E == 'np.random.randn(1000)': _o = f'randn alone: mean ≈ 0, standard deviation ≈ 1 (it came out {wzrost.mean():.2f} and {wzrost.std():.2f}). To get heights: 170 + 5 · z.'\n_rys = {'l': _l, 'g': _g, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "randn(170, 5)",
     "uwaga": "The arguments of randn are the array dimensions — <code>randn(170, 5)</code> gives a 170×5 table of numbers around 0."
    },
    {
     "etykieta": "swapped",
     "uwaga": "<code>5 + 170 * randn</code> — a mean of 5 and a spread of ±170 instead of the other way round."
    }
   ]
  },
  "dalej": [
   [
    null,
    "rng.normal — the new API"
   ],
   null,
   null,
   null
  ]
 },
 "metoda-numpy-liczby-losowe-5": {
  "_nazwy": {
   "kolory": "colours",
   "biały": "white",
   "czarny": "black",
   "żółty": "yellow",
   "los": "draws",
   "wartosci": "values",
   "ile": "counts"
  },
  "nazwa": "np.random.choice(array, size, replace, p)",
  "regula": "np.random.choice draws elements from an array — with repetition (the default) or without (replace=False), with equal chances or with weights p; the older counterpart of rng.choice.",
  "na_tabeli": "np.random.choice(a, size=10, replace=False)",
  "opis": "<p><code>size</code> — how many draws; <code>replace</code> — with repetition (True, the default) or without; <code>p</code> — the chances of the elements (sum 1).</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    null,
    {
     "opcje": [
      [
       "equal"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _b = _blad or ''\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('without replacement (replace=False) you cannot draw more elements than there are in the array.' if 'larger sample' in _b else 'the probabilities p must sum to 1 (here 1.1).')\n    _rys = {'bez_rysunku': True, 'opis': _o}\nelse:\n    _o = f'{N} draws: ' + ', '.join(f'{w} {i}×' for w, i in zip(wartosci.tolist(), ile.tolist())) + '.'\n    if not {R}: _o += ' Without repetition — each colour once (a random order).'\n    elif {PR} is not None and {N} >= 100: _o += ' With many draws the shares get close to p (70/20/10%).'\n    _rys = {'slupki': [[w, i] for w, i in zip(wartosci.tolist(), ile.tolist())], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "too many without replacement",
     "uwaga": "<code>replace=False</code>, size=5 from 3 elements → ValueError: Cannot take a larger sample than population…"
    },
    {
     "etykieta": "p sums to 1.1",
     "uwaga": "<code>p=[0.7, 0.2, 0.2]</code> → ValueError: probabilities do not sum to 1."
    }
   ]
  },
  "dalej": [
   [
    null,
    "rng.choice — the new API"
   ],
   null,
   [
    null,
    "sample(n) in pandas"
   ],
   null
  ]
 },
 "metoda-numpy-liczby-losowe-6": {
  "_nazwy": {
   "pary": "pairs",
   "bez": "no"
  },
  "regula": "np.random.permutation returns a NEW, shuffled copy of an array (or a random order of the numbers 0…n−1); the original stays untouched.",
  "na_tabeli": "X[np.random.permutation(len(X))]",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      null,
      [
       "no seed"
      ]
     ]
    },
    {
     "etykieta": "shuffling",
     "opcje": [
      [
       "shared indices"
      ],
      [
       "X and y separately"
      ]
     ]
    }
   ],
   "dane": "_pary = [f'{a}–{b}' for a, b in zip(Xp.tolist(), yp.tolist())]\n_ok = all(('abcd'.index(b) + 1) * 10 == a for a, b in zip(Xp.tolist(), yp.tolist()))\n_o = 'One permutation of indices → pairs kept: ' + ', '.join(_pary) + '.' if _ok else '<span class=\"zle\">Separate permutations broke the pairs</span>: ' + ', '.join(_pary) + '.'\nif 'seed' not in r'''{SEED}''' or '#' in r'''{SEED}''': _o += ' <span class=\"zle\">Without a seed the order changes on every run</span> — the split cannot be reproduced.'\n_rys = {'rzedy': [{'etykieta': 'X', 'komorki': Xp.tolist()}, {'etykieta': 'y', 'komorki': yp.tolist(), 'zle': [] if _ok else [i for i, (a, b) in enumerate(zip(Xp.tolist(), yp.tolist())) if ('abcd'.index(b) + 1) * 10 != a]}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "X and y separately",
     "uwaga": "Two separate permutations shuffle X and y differently — the features stop matching the labels."
    },
    {
     "etykieta": "no seed",
     "uwaga": "Without <code>np.random.seed</code> every run gives a different order."
    }
   ]
  },
  "dalej": [
   [
    null,
    "rng.permutation — the new API"
   ],
   [
    null,
    "np.random.shuffle (in place)"
   ],
   null,
   null
  ],
  "sens": "Use it to shuffle rows before splitting data. You apply one saved order to both <code>X</code> and <code>y</code>, so the pairs stay together."
 },
 "metoda-numpy-liczby-losowe-7": {
  "_nazwy": {
   "dane": "data"
  },
  "regula": "np.random.shuffle shuffles an array IN PLACE (changes the original) and returns nothing (None).",
  "na_tabeli": "np.random.shuffle(a)  # changes a, returns None",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data",
     "opcje": [
      null,
      [
       "2D (pairs)"
      ]
     ]
    },
    {
     "etykieta": "call"
    }
   ],
   "dane": "if dane is None:\n    _o = '<span class=\"zle\">dane = np.random.shuffle(dane) → dane is now None</span> — shuffle shuffles in place and returns nothing; the assignment lost the whole array.'\n    _rys = {'bez_rysunku': True, 'opis': _o}\nelse:\n    _o = 'The original is shuffled in place (shuffle returns None, so do not assign it).'\n    if dane.ndim == 2: _o = f'On a 2D array shuffle moves WHOLE ROWS — the pairs in the rows stay: {dane.tolist()}.'\n    _rys = {'rzedy': [{'etykieta': 'row ' + str(i), 'komorki': r} for i, r in enumerate(dane.tolist())] if dane.ndim == 2 else [{'etykieta': 'dane', 'komorki': dane.tolist()}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "assigning the result",
     "uwaga": "<code>dane = np.random.shuffle(dane)</code> — the data becomes None."
    },
    {
     "etykieta": "2D array",
     "uwaga": "On 2D whole rows are shuffled, not single cells."
    }
   ]
  },
  "dalej": [
   [
    null,
    "np.random.permutation (a copy)"
   ],
   null,
   [
    null,
    ".sort() — also in place"
   ],
   null
  ],
  "sens": "Use it when the starting order is no longer needed, e.g. shuffling quiz questions. When the original must stay, take <code>permutation</code>."
 },
 "metoda-numpy-liczby-losowe-8": {
  "regula": "np.random.RandomState(seed) creates your own, independent random number generator with a fixed seed — the old API (in new code np.random.default_rng).",
  "na_tabeli": "rs = np.random.RandomState(42)",
  "inne_kody": [
   {
    "opis": "another example — adds: high=, low="
   }
  ],
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "method"
    }
   ],
   "dane": "if _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('the old RandomState has <code>randint</code>, not integers.' if 'RandomState' in '{G}' else 'the new Generator (default_rng) has <code>integers</code>, not randint.')\n    _rys = {'bez_rysunku': True, 'opis': _o}\nelse:\n    _w = np.random.{G}(42).{M}(0, 10, size=5).tolist()\n    _o = f'RandomState(42).randint → {_w} — exactly the same as after <code>np.random.seed(42)</code>.' if '{G}' == 'RandomState' else f'<span class=\"zle\">default_rng(42) gives DIFFERENT numbers</span> ({_w}) than RandomState(42) — it is a different algorithm. The same seed does not mean the same numbers across APIs.'\n    _rys = {'rzedy': [{'etykieta': '{M}', 'komorki': _w}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "default_rng.randint",
     "uwaga": "The new Generator has no randint → AttributeError: 'Generator' object has no attribute 'randint'."
    },
    {
     "etykieta": "same seed, different API",
     "uwaga": "default_rng(42).integers ≠ RandomState(42).randint — numbers from different generators do not match."
    }
   ]
  },
  "dalej": [
   [
    null,
    "default_rng — the new API"
   ],
   null,
   [
    null,
    "random_state in sklearn"
   ],
   null
  ],
  "sens": "You will meet it in older code and inside libraries such as sklearn. It is useful when you want to reproduce results computed earlier with this generator."
 },
 "metoda-numpy-liczby-losowe-9": {
  "_nazwy": {
   "orly": "heads",
   "średnio": "average",
   "ile": "successes",
   "sukcesów": "out",
   "w": "of",
   "próbach": "trials"
  },
  "regula": "np.random.binomial draws the NUMBER of successes in n trials (e.g. how many heads in 10 tosses), when each trial succeeds with probability p.",
  "sens": "The mean over many series comes out close to n · p (here 10 · 0.5 = 5 heads), but single series vary.",
  "na_tabeli": "np.random.binomial(100, 0.05, size=1000)",
  "opis": "<p><code>n</code> — the number of trials in a series; <code>p</code> — the chance of success in one trial (0–1); <code>size</code> — how many series.</p>",
  "sterowanie": {
   "dane": "if _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'p is a probability — it must be from 0 to 1 (1.5 is 150%).'\n    _rys = {'bez_rysunku': True, 'opis': _o}\nelse:\n    _l = np.bincount(orly, minlength={n} + 1).tolist()\n    _o = f'Each item: HOW MANY successes in {n} trials (no share); mean n·p = {{n} * {p}:g} (it came out {orly.mean():g}).'\n    if {n} == 1: _o = f'n=1 → only 0 or 1 (one trial: failure / success, the Bernoulli distribution). The share of ones ≈ p = {p}.'\n    _rys = {'l': _l, 'g': [v - 0.5 for v in range({n} + 2)], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "p > 1",
     "uwaga": "<code>p=1.5</code> → ValueError: p &lt; 0, p &gt; 1 or p is NaN."
    },
    {
     "etykieta": "n = 1",
     "uwaga": "With one trial the result is only 0 or 1."
    }
   ]
  },
  "dalej": [
   [
    null,
    "binom / geom / Poisson"
   ],
   [
    null,
    "binom → normal"
   ],
   null,
   [
    null,
    "rng (new API: rng.binomial)"
   ],
   [
    null,
    "multinomial (more than 2 outcomes)"
   ]
  ]
 },
 "macierze-i-iloczyny": {
  "title": "Dot product",
  "intro": "<p>The sum of products of pairs of elements — the basis of matrix multiplication and of vector similarity.</p>"
 },
 "metoda-linalg-2": {
  "_nazwy": {
   "ceny": "prices",
   "ilosci": "quantities",
   "zł": "PLN",
   "chleb": "bread",
   "ser": "cheese",
   "jogurt": "yogurt"
  },
  "regula": "np.dot computes the dot product: it multiplies the elements at the same positions and sums everything — you get one number, e.g. the receipt total from prices and quantities.",
  "na_tabeli": "np.dot(prices, quantities)",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "quantities",
     "opcje": [
      [
       "3 products"
      ],
      [
       "2 products"
      ]
     ]
    },
    {
     "etykieta": "expression"
    }
   ],
   "dane": "_E = r'''{E}'''\n_rz = [{'etykieta': 'ceny', 'komorki': ceny.tolist()}, {'etykieta': 'ilosci', 'komorki': ilosci.tolist()}]\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + f'the dot product joins PAIRS: {len(ceny)} prices and {len(ilosci)} quantities cannot be paired.'\n    _rys = {'rzedy': _rz, 'opis': _o}\nelse:\n    _w = {E}\n    _rz.append({'etykieta': 'price×quantity', 'komorki': (ceny * ilosci).tolist(), 'podswietl': [0, 1, 2]})\n    _o = f'Pairs multiplied and summed: 4·2 + 10·1 + 3·5 = <b>{_w}</b> PLN — one number.' if np.ndim(_w) == 0 else f'<span class=\"zle\">* gives {_w.tolist()} — the products separately, with no sum</span>. The receipt is only their sum: <code>np.dot</code> or <code>@</code>.'\n    if _E == 'ceny @ ilosci': _o = f'<code>@</code> on two vectors = np.dot → {_w}.'\n    _rys = {'rzedy': _rz, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "* instead of dot",
     "uwaga": "<code>ceny * ilosci</code> → [8, 10, 15]: the products of pairs, but not added up."
    },
    {
     "etykieta": "different lengths",
     "uwaga": "3 prices and 2 quantities → ValueError: shapes (3,) and (2,) not aligned."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "np.outer (each with each)"
   ],
   null,
   [
    null,
    "np.average (weighted mean)"
   ],
   [
    null,
    "linear model X @ w"
   ],
   [
    null,
    "dot product and angle"
   ],
   [
    null,
    "np.einsum — multiplications described with letters"
   ]
  ],
  "sens": "It is the most important operation in models: a linear prediction is the sum of \"feature times weight\". For arrays you can write the same more briefly with <code>@</code>."
 },
 "metoda-np-einsum": {
  "_nazwy": {
   "ceny": "prices",
   "ile": "qty",
   "wynik": "result",
   "kształt": "shape",
   "sklepy": "shops",
   "produkty": "products",
   "zł": "PLN"
  },
  "nazwa": "np.einsum(\"ij,j->i\", A, b) — multiplications described with letters",
  "regula": "np.einsum(\"ij,j->i\", A, b) describes a multiplication with letters: each axis gets a letter, and a letter that does NOT appear after the arrow is summed over.",
  "sens": "<p>\"ij,j-&gt;i\" is A @ b (a matrix times a vector), \"ij-&gt;j\" — the sum of the columns, \"ij-&gt;ji\" — the transpose. One notation instead of @, sum, T and multiplication with broadcasting.</p><p>How to read it: before the arrow — the axes of each array (prices: <b>i</b> = shop, <b>j</b> = product; qty: <b>j</b>), after the arrow — the axes of the result. The same letter in two arrays = multiplication along that axis; a letter missing after the arrow = a sum over it. It helps with 3D arrays, e.g. batches of data in neural networks: <code>\"bij,bjk->bik\"</code> = a separate matrix multiplication for each batch (like <code>A @ B</code> for 3D). It also helps with a row-by-row product without a loop (<code>\"ij,ij->i\"</code>).</p><p>Siblings:</p><ul><li><code>@</code> / <code>np.matmul</code>, <code>np.dot</code>, <code>np.tensordot</code></li><li><code>np.outer</code> — <code>\"i,j->ij\"</code></li><li><code>np.trace</code> — <code>\"ii->\"</code></li></ul><p>For ordinary 2D arrays <code>@</code> is easier to read — use einsum where @ would need transposes and sums.</p>",
  "na_tabeli": "np.einsum(\"ij,j->i\", X, w)",
  "opis": "<p><code>np.einsum(subscripts, *arrays, optimize=False)</code> — <code>optimize=True</code> looks for a faster order with 3+ arrays. A notation without an arrow (<code>\"ij,j\"</code>) — the result has the letters that appear once, in alphabetical order.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "subscripts"
    }
   ],
   "dane": "_T = {'could not be broadcast': 'the letter i means 3 shops, but the vector ile has 2 elements (products) — use the letter j for ile.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _z = '''{W}'''.split(',')[0] + ',' + '''{W}'''.split(',')[1] if '''{W}'''.count(',') > 1 else '''{W}'''.split(',')[0]\n    _w = np.asarray(wynik); _ks = np.shape(wynik)\n    _OP = {'ij,j->i': 'the bill in each shop (= ceny @ ile)', 'ij,j->ij': 'price × quantity in each cell, without summing (= ceny * ile)', 'ij,j->': 'one sum of everything', 'ij->j': 'the sum of each column (= ceny.sum(axis=0))', 'ij->ji': 'the transpose (= ceny.T)', 'ij,ij->i': 'the sum of squares in each row (a row times itself)'}\n    _k = next((v for k, v in _OP.items() if '\"' + k + '\"' in '''{W}'''), '')\n    _o = f'A result of shape {_ks}: {_k}.'\n    if _ks == (): _o = f'<span class=\"zle\">One number ({int(_w)})</span> — nothing after the arrow, so everything is summed.'\n    if _ks == (3, 2) and 'j->ij' in '''{W}''': _o = '<span class=\"zle\">Nothing summed</span> — j stayed after the arrow: ' + _k + '.'\n    _rz = [{'etykieta': 'result', 'komorki': _w.ravel().tolist()}]\n    _rys = {'rzedy': _rz, 'opis': _o, 'porownaj': {'numbers in the result': int(_w.size), 'sum of the result': int(_w.sum())}}",
   "pulapki": [
    {
     "etykieta": "no summing (j after the arrow)",
     "uwaga": "\"ij,j->ij\" leaves the letter j after the arrow, so NOTHING is summed: you get a price × quantity table for every shop and product (like <code>ceny * ile</code>), not a bill."
    },
    {
     "etykieta": "nothing after the arrow",
     "uwaga": "\"ij,j->\" sums over all letters — you get one number: 90 PLN for the basket in ALL shops together."
    },
    {
     "etykieta": "a letter on the wrong axis",
     "uwaga": "\"ij,i->i\" says that the vector <code>ile</code> has as many elements as rows (3 shops), but it has 2 (products) → ValueError. The letters must match the axis lengths."
    }
   ]
  },
  "dalej": [
   [
    null,
    "np.dot / @ — usually easier to read"
   ],
   [
    null,
    "matrix multiplication"
   ],
   [
    null,
    "dot product"
   ],
   null,
   null
  ]
 },
 "normy-i-odleglosci": {
  "title": "Norms and distances",
  "intro": "<p>The length of a vector, and from the difference of two vectors — the distance between points.</p>"
 },
 "metoda-linalg-5": {
  "regula": "np.linalg.norm computes the length of a vector; the norm of the DIFFERENCE of two points is the distance between them — the basis of the question \"who is similar to whom\".",
  "sens": "In the example the vector (3, −2) has length 3.61 in a straight line (ord=2) and 5 \"along the streets\" (ord=1). The kNN and k-means models rely on such distances. That is why features must first be brought to a similar scale.",
  "na_tabeli": "np.linalg.norm(X - x0, axis=1)  # distance from point x0",
  "opis": "<p><code>ord</code> — 2: in a straight line (default), 1: the sum of |x|, np.inf: the largest coordinate, p: Minkowski; <code>axis=1</code> — the length of each row separately.</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    null,
    {
     "etykieta": "of what",
     "opcje": [
      null,
      null,
      [
       "vectors (no axis)"
      ]
     ]
    },
    null
   ],
   "dane": "_C, _ord = '{CO}', '{ord}'\n_wek = [{'x': {x}, 'y': {y}, 'et': 'v', 'kolor': '#a0782a'}] + ([{'x': 2 * {x}, 'y': 2 * {y}, 'et': '2v', 'kolor': '#2d6a8f'}] if _C != 'v' else [])\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'without axis a 2D array is a MATRIX — there is no order-3 norm for a matrix. Row lengths: <code>axis=1</code>.'\n    _rys = {'wektory': _wek, 'zakres': 9, 'opis': _o}\nelse:\n    _w = np.linalg.norm({CO}, ord={ord})\n    _nazwa = {'1': 'L1 = |x| + |y| (the route \"along the streets\")', '2': 'L2 = √(x² + y²) (in a straight line)', '3': 'L3 = ∛(|x|³ + |y|³)', 'np.inf': 'L∞ = the largest coordinate'}[_ord]\n    if _C == 'v': _o = f'{_nazwa} = {_w:.3g}.'\n    elif 'axis' in _C: _o = f'axis=1 → the length of EACH row separately: {np.round(_w, 3).tolist()} (2v is twice as long).'\n    else: _o = f'<span class=\"zle\">Without axis on a 2D array: one number {_w:.3g}</span> — the norm of the whole MATRIX, not the lengths of the vectors. Row distances: <code>axis=1</code>.'\n    if {x} == 0 and {y} == 0: _o += ' The zero vector has length 0 — dividing by the norm would give nan.'\n    _rys = {'wektory': _wek, 'zakres': 9, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "2D without axis",
     "uwaga": "<code>np.linalg.norm(wektory)</code> on a 2D array gives ONE number (the matrix norm), not the length of each row."
    },
    {
     "etykieta": "L1 instead of L2",
     "uwaga": "ord=1 is the sum of absolute values (3 + 2 = 5), not the distance in a straight line (3.61)."
    }
   ]
  },
  "dalej": [
   [
    null,
    "a distance matrix without loops"
   ],
   [
    null,
    "kNN (distances)"
   ],
   null,
   [
    null,
    "standardisation before kNN"
   ],
   [
    null,
    "cosine_similarity — each with each"
   ]
  ]
 },
 "metoda-ml-cosine-similarity": {
  "_nazwy": {
   "koszyki": "baskets",
   "miara": "measure",
   "wynik": "result"
  },
  "regula": "cosine_similarity(X) computes the similarity of each row with each other row: 1 = the same proportions (the same \"taste\"), 0 = nothing in common.",
  "sens": "<p>It looks at the DIRECTION of a vector, not at its length — a big and a small customer with the same shopping proportions are identical. Each row is an object described by numbers: a shopping basket, a text as word counts, a user profile. The result is an n × n table: 1 on the diagonal (everyone is similar to themselves), and off it — how much two rows \"go the same way\". This is the basis of recommendations (\"customers similar to you\") and of searching for similar texts.</p><p>Siblings from the same module <code>sklearn.metrics.pairwise</code>: <code>euclidean_distances</code> (in a straight line), <code>manhattan_distances</code> (along the grid), <code>pairwise_distances(X, metric=\"cosine\")</code> — distance = 1 − similarity. By hand: normalise the rows (<code>X / np.linalg.norm(X, axis=1, keepdims=True)</code>) and multiply <code>Xn @ Xn.T</code>.</p>",
  "na_tabeli": "cosine_similarity(X)",
  "opis": "<p><code>cosine_similarity(X)</code> — each with each; <code>cosine_similarity(X, Y)</code> — the rows of X with the rows of Y (e.g. a new customer against the database). The result is from −1 to 1 (with only positive numbers from 0 to 1).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "measure",
     "opcje": [
      null,
      null,
      [
       "product A @ B (no lengths)"
      ]
     ]
    },
    {
     "etykieta": "customer B"
    }
   ],
   "dane": "_w = wynik.round(2).tolist(); _A = _w[0]\n_naj = (1 + int(np.argmin(_A[1:]))) if miara == 'euclidean_distances' else (1 + int(np.argmax(_A[1:])))\n_n = ['A', 'B', 'C'][_naj]\n_o = f'Customer A [1, 2, 0]: to B {_A[1]:g}, to C {_A[2]:g} → the most similar is {_n}.'\nif miara == 'cosine_similarity' and _A[1] == 1: _o += ' B buys the same things in the same proportions — similarity 1, although the basket is bigger.'\nif miara == 'euclidean_distances' and _n == 'C': _o = f'<span class=\"zle\">C came out closest</span> ({_A[2]:g}), although it buys something else — B is far away ({_A[1]:g}), because it has a bigger basket, but the same taste.'\nif miara == 'iloczyn' and _A[1] > 1: _o = f'<span class=\"zle\">The big basket wins</span> — A·B = {_A[1]:g}, A·C = {_A[2]:g}. Without dividing by the lengths, size counts, not taste.'\nif sum(koszyki[1]) == 0: _o = f'Empty basket B: similarity {_A[1]:g} — no purchases means no direction.' + (' (sklearn puts 0 instead of dividing by 0)' if miara == 'cosine_similarity' else '')\n_rys = {'rzedy': [{'etykieta': 'A [1, 2, 0] to A, B, C', 'komorki': _A, 'grupy': [0, 1, 2]}, {'etykieta': 'B ' + str(koszyki[1].tolist()), 'komorki': _w[1], 'grupy': [0, 1, 2]}], 'opis': _o, 'porownaj': {'A–B': _A[1], 'A–C': _A[2]}}",
   "pulapki": [
    {
     "etykieta": "Euclidean distance",
     "uwaga": "Euclid says that customer A is closest to C (5.2) and far from B (20.1) — because B buys 10 times MORE. The taste of A and B is the same; distance confuses the size of the basket with what is in it."
    },
    {
     "etykieta": "only the product @ (no dividing by lengths)",
     "uwaga": "Without dividing by the lengths the biggest basket wins: B is \"the most similar\" to everyone, because it has big numbers. That is exactly what the cosine does — it divides the product by the lengths."
    },
    {
     "etykieta": "empty basket",
     "uwaga": "A customer with no purchases [0, 0, 0] has no direction: sklearn gives them a similarity of 0 to everyone (the formula by hand would divide by 0 → nan)."
    }
   ]
  },
  "dalej": [
   [
    null,
    "np.linalg.norm — the length of a vector"
   ],
   [
    null,
    "kNN (the metric parameter)"
   ],
   [
    null,
    "StandardScaler — before distance"
   ],
   [
    null,
    "distance and similarity"
   ],
   [
    null,
    "dot product and angle"
   ],
   [
    null,
    "embedding — vectors that get compared"
   ],
   [
    null,
    "face recognition: similarity with a threshold"
   ],
   [
    null,
    "FaceNet — comparing face vectors"
   ]
  ]
 },
 "kowariancja-i-dekompozycje": {
  "title": "Inverse, equations, matrix decompositions",
  "intro": "<p>The <code>np.linalg</code> tools: inverting, solving systems of equations, fitting and matrix decompositions.</p>"
 },
 "metoda-linalg-9": {
  "regula": "np.linalg.inv \"inverts\" a square matrix (a matrix \"1/A\"), and np.linalg.det computes a single number — the determinant; when it is 0 there is no inverse, because the matrix has \"lost\" information.",
  "na_tabeli": "np.linalg.inv(X.T @ X)",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "invertible"
      ],
      [
       "row = 2 × row"
      ]
     ]
    },
    {
     "etykieta": "expression"
    }
   ],
   "dane": "_r2 = lambda a: [[round(float(v), 2) for v in r] for r in np.atleast_2d(a).tolist()]\n_E = r'''{E}'''\n_osob = abs(np.linalg.det(A)) < 1e-12\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'determinant = 0 (the second row is 2 × the first) — the matrix has \"lost\" information and has no inverse.'\n    _rys = {'dane': _r2(A), 'opis': _o}\nelse:\n    _w = {E}\n    if _E == 'A ** -1': _o = f'<span class=\"zle\">A ** -1 is 1/x for EACH cell separately</span> ({_r2(_w)}), not the inverse matrix. The inverse is computed by <code>np.linalg.inv(A)</code>.'\n    elif 'det' in _E: _o = f'Determinant = {float(_w):.3g}. ' + ('Zero → no inverse (dependent rows).' if _osob else 'Not zero → the inverse exists.')\n    elif '@' in _E: _o = 'A @ inv(A) = the identity matrix (1 on the diagonal) — this is how you check an inverse.'\n    else: _o = 'The inverse matrix: A @ inv(A) gives the identity matrix.'\n    _rys = {'dane': _r2(_w), 'opis': _o} if np.ndim(_w) == 2 else {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "singular matrix",
     "uwaga": "The second row = 2 × the first → np.linalg.inv: LinAlgError: Singular matrix."
    },
    {
     "etykieta": "A ** -1",
     "uwaga": "<code>A ** -1</code> inverts each number separately (1/4, 1/7…) — this is not the inverse matrix."
    }
   ]
  },
  "dalej": [
   [
    null,
    "np.linalg.solve (instead of inv)"
   ],
   [
    null,
    "np.eye (identity)"
   ],
   null,
   [
    null,
    "np.allclose (checking)"
   ],
   [
    null,
    "pinv instead of inv in regression"
   ]
  ],
  "sens": "You meet them in formulas, e.g. for regression coefficients. To solve a system of equations it is better to use <code>np.linalg.solve</code>: it is faster and more accurate than computing the inverse."
 },
 "metoda-linalg-10": {
  "_nazwy": {
   "wiersz": "row",
   "ile": "count",
   "kaw": "coffees",
   "ciastek": "cakes",
   "zapłacono": "paid"
  },
  "regula": "np.linalg.solve solves a system of linear equations A @ x = b — it finds the values of the unknowns x that satisfy all equations at once.",
  "sens": "In the example: coffee 1 PLN, cake 3 PLN — check: 2·1 + 3 = 5 and 1 + 3·3 = 10.",
  "na_tabeli": "np.linalg.solve(A, b)",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "system",
     "opcje": [
      [
       "2 equations"
      ],
      [
       "second = 2 × first"
      ],
      [
       "3 equations"
      ]
     ]
    },
    {
     "etykieta": "expression"
    }
   ],
   "dane": "_E = r'''{E}'''\n_xs = [0, 4]\n_lin = [{'xy': [[x0, (b[k] - A[k, 0] * x0) / A[k, 1]] for x0 in _xs], 'etykieta': f'equation {k + 1}'} for k in range(len(b))]\nif _blad:\n    _b = _blad or ''\n    if 'square' in _b: _t = '3 equations and 2 unknowns — solve wants a square matrix. The best approximation comes from <code>np.linalg.lstsq</code>.'\n    elif 'Singular' in _b: _t = 'the second equation is the first × 2 — the lines overlap, there is no single solution.'\n    else: _t = 'the shapes of A and b do not fit for cell-by-cell division.'\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t\n    _rys = {'linie': _lin, 'zakres_y': [-2, 8], 'opis': _o}\nelse:\n    _w = {E}\n    if '/' in _E:\n        _o = f'<span class=\"zle\">A / b divides cells</span> → {np.round(_w, 2).tolist()}. This is not the solution of the system — only solve (or lstsq).'\n        _rys = {'linie': _lin, 'zakres_y': [-2, 8], 'opis': _o}\n    else:\n        _o = f'coffee = {_w[0]:.2f} PLN, cake = {_w[1]:.2f} PLN — the point where the lines of the equations cross.'\n        if 'lstsq' in _E and len(b) == 3: _o = f'lstsq: the best compromise for 3 equations ({_w[0]:.2f}, {_w[1]:.2f}) — it satisfies none of them exactly.'\n        _rys = {'linie': _lin, 'znacznik': [float(_w[0]), float(_w[1])], 'zakres_y': [-2, 8], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "A / b",
     "uwaga": "Dividing a matrix by a vector does not solve the system — it is just division of cells."
    },
    {
     "etykieta": "dependent equations",
     "uwaga": "The second equation is the first × 2 → LinAlgError: Singular matrix."
    },
    {
     "etykieta": "more equations",
     "uwaga": "3 equations and 2 unknowns → LinAlgError: Last 2 dimensions of the array must be square."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "np.allclose (check A @ x)"
   ],
   null,
   [
    null,
    "matrix_rank (can it be solved)"
   ]
  ]
 },
 "metoda-linalg-rank": {
  "_nazwy": {
   "rząd": "rank",
   "z": "of",
   "kolumn": "cols"
  },
  "regula": "np.linalg.matrix_rank(X) tells you how many columns of a matrix carry REALLY different information.",
  "sens": "<p>When the rank is smaller than the number of columns, some column can be built from the others (e.g. total = a + b) — and the system cannot be solved uniquely.</p><p>In data analysis it is a quick test for duplicate features: a \"total\" column next to its parts, a gross price next to the net price, the same feature twice in different units. A rank equal to the number of columns — all fine; smaller — remove the column that adds nothing.</p>",
  "na_tabeli": "np.linalg.matrix_rank(X)",
  "opis": "<p>1st — the matrix (usually the features X: rows = observations, columns = features); <code>tol=</code> — from what size a number counts as zero (chosen automatically by default). The rank never exceeds the smaller of the numbers of rows and columns.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "column c",
     "opcje": [
      [
       "independent"
      ],
      null,
      [
       "a + b + noise 0.001"
      ],
      null
     ]
    }
   ],
   "dane": "_r = int(np.linalg.matrix_rank(X))\nif _r < X.shape[1]: _o = '<span class=\"zle\">Rank ' + str(_r) + ' with ' + str(X.shape[1]) + ' columns</span> — column c is made of the others; in a linear model the weights a, b, c cannot be separated.'\nelif np.linalg.cond(X) > 1000: _o = 'Rank ' + str(_r) + ' (full), but cond = ' + f'{np.linalg.cond(X):.0f}' + ' — <span class=\"zle\">the columns almost repeat each other</span>, and the rank does not show it.'\nelse: _o = 'Rank ' + str(_r) + ' = the number of columns — each column brings something new.'\n_rys = {'tabele': [_tab(pd.DataFrame(X, columns=['a', 'b', 'c']).round(3), 'X')], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "column = a + b",
     "uwaga": "The third column is the sum of the first two — rank 2 with 3 columns. A regression with such features cannot separate the weights: infinitely many sets of coefficients give the same result."
    },
    {
     "etykieta": "almost a + b",
     "uwaga": "A tiny noise (0.001) was added — the rank is 3 again, although the columns are practically a repeat. matrix_rank only answers \"yes/no\"; HOW CLOSE you are to the problem is measured by <code>np.linalg.cond</code>."
    }
   ]
  },
  "dalej": [
   [
    null,
    "np.linalg.cond (how close to it)"
   ],
   null,
   null,
   null
  ]
 },
 "metoda-linalg-cond": {
  "_nazwy": {
   "szum": "noise"
  },
  "regula": "np.linalg.cond(X) is the condition number: it tells you how strongly small changes in the data are amplified in the result of calculations.",
  "sens": "<p>Small (close to 1) — stable results; thousands and more — the features almost repeat each other or have very different scales, and the regression weights \"jump\".</p><p>matrix_rank only answers \"yes/no\" (is a column EXACTLY made of the others); cond tells you how close you are to that. Roughly: below 30 — good, 30–1000 — be careful, above 1000 — strong collinearity or different feature scales. What then: remove one of the repeating features (VIF will point to it), standardise the features or use Ridge.</p>",
  "na_tabeli": "np.linalg.cond(X)",
  "opis": "<p>1st — the matrix (e.g. the features X); <code>p=</code> — the kind of norm (default 2, you usually leave it); exactly collinear columns give a huge number (around 1e16) or <code>inf</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "noise in b"
    },
    {
     "etykieta": "scale of a"
    }
   ],
   "dane": "_c = float(np.linalg.cond(X))\nif _c > 1e10: _o = '<span class=\"zle\">cond ≈ ' + f'{_c:.1g}' + '</span> — b is exactly 2·a: the columns are fully collinear, the weights cannot be found.'\nelif '''{SK}''' and _c > 1000: _o = '<span class=\"zle\">cond = ' + f'{_c:.3g}' + '</span> — part of the blame lies with the DIFFERENT SCALES of the columns (a × 1000). After standardisation the number drops.'\nelif _c > 1000: _o = '<span class=\"zle\">cond = ' + f'{_c:.3g}' + '</span> — b almost repeats a; the regression weights would be very unstable.'\nelif _c > 30: _o = 'cond = ' + f'{_c:.3g}' + ' — be careful: the columns are strongly related.'\nelse: _o = 'cond = ' + f'{_c:.3g}' + ' — stable.'\n_rys = {'tabele': [_tab(pd.DataFrame(X, columns=['a', 'b']).round(4), 'X')], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "almost a duplicate",
     "uwaga": "b is almost exactly 2·a (noise 0.001) — cond grows to tens of thousands. The rank is still 2, so matrix_rank notices nothing."
    },
    {
     "etykieta": "different scales",
     "uwaga": "The same data, only a in different units (× 1000, e.g. PLN instead of thousands of PLN) — cond grows 200 times. That is why features are standardised before a linear model."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "VIF (which feature)"
   ],
   [
    null,
    "Ridge (a cure for collinearity)"
   ],
   null,
   [
    null,
    "pinv with a shaky matrix"
   ]
  ]
 },
 "metoda-linalg-11": {
  "_nazwy": {
   "zl": "fare",
   "ostatni": "last",
   "kurs": "ride",
   "ustawiasz": "set",
   "suwakiem": "by_slider",
   "współczynniki": "coefficients",
   "suma": "sum",
   "kwadratów": "squared",
   "reszt": "residuals"
  },
  "regula": "np.linalg.lstsq chooses the coefficients (e.g. a starting fee and a rate per km) for which the predictions differ least from the true y — this is linear regression \"from the inside\".",
  "sens": "In the example: a starting fee of 8.05 PLN and 2.90 PLN for each km, so a 3 km ride costs about 16.75 PLN. The line does not pass perfectly through all the points — it is closest to all of them at once.<p>The column of ones is the hidden intercept: X with the columns [1, km] and the weights [starting fee, rate] give the same predictions with one matrix multiplication as \"rate · km + fee\" done separately. The same in statsmodels: <code>sm.OLS(y, X)</code> does not add the ones. Without <code>sm.add_constant(X)</code> the line must pass through zero (for y = 5 + 2x you get only a slope of 3.36 instead of 5 and 2). In sklearn, it is the other way round: <code>fit_intercept=True</code> does it by itself, so do not add the ones a second time.</p>",
  "na_tabeli": "np.linalg.lstsq(X, y, rcond=None)[0]",
  "opis": "<p><code>rcond=None</code> — always write it (without it older NumPy warns); the result [0] is the coefficients, then: the sum of squared residuals, the rank, the singular values.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "5 km ride (PLN)"
    },
    {
     "opcje": [
      [
       "with a column of ones"
      ],
      [
       "without ones"
      ]
     ]
    }
   ],
   "dane": "_w = w.tolist(); _jed = X.shape[1] == 2\n_a, _b = (_w[0], _w[1]) if _jed else (0.0, _w[0])\n_sse = float(((zl - X @ w) ** 2).sum())\n_o = f'The best line: start {_a:.2f} PLN + {_b:.2f} PLN per km; the sum of squared residuals {_sse:.2f} — no other line gives a smaller one.'\nif not _jed: _o = f'<span class=\"zle\">Without a column of ones the line must pass through (0, 0)</span> — no starting fee, a rate of {_b:.2f} PLN/km and residuals {_sse:.1f} instead of about 0.7. The column of ones = the intercept.'\nelif {Y} >= 35: _o = f'<span class=\"zle\">One overpriced ride ({Y} PLN) tilts the whole line</span>: per km {_b:.2f} PLN, residuals {_sse:.1f}. Squared residuals punish large deviations heavily.'\n_rys = {'punkty': [[float(a), float(b)] for a, b in zip(km.tolist(), zl.tolist())], 'linie': [{'xy': [[0, _a], [6, _a + 6 * _b]], 'etykieta': 'line'}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without a column of ones",
     "uwaga": "Without ones the model has no intercept — the line passes through zero and fits worse."
    },
    {
     "etykieta": "one outlying ride",
     "uwaga": "A 5 km ride for 40 PLN instead of 23 tilts the line — both the rate and the error grow."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "OLS from scratch"
   ],
   null,
   null,
   [
    null,
    "cond (stability)"
   ],
   [
    null,
    "np.linalg.pinv — the same, robust to repeated columns"
   ]
  ],
  "na5": {
   "kroki": [
    [
     null,
     null,
     "a column of ones (the intercept) + the x column"
    ],
    [
     null,
     null,
     "the best line: y ≈ 0.8 + 2.3·x"
    ],
    [
     null,
     null,
     "the predictions of the line for x = 0, 1, 2, 3"
    ],
    [
     null,
     null,
     "residuals: sometimes plus, sometimes minus, sum 0"
    ],
    [
     null,
     null,
     "the sum of squared residuals — no line gives a smaller one"
    ],
    [
     null,
     null,
     "without ones the line must pass through (0, 0) → a different rate"
    ]
   ],
   "wniosek": "lstsq chooses the coefficients with the smallest sum of squared residuals. The column of ones in X is the intercept — without it the model is \"stuck\" to zero."
  }
 },
 "metoda-np-pinv": {
  "_nazwy": {
   "zl": "fare",
   "kolumny": "cols",
   "sposob": "method",
   "współczynniki": "coefficients",
   "przewidywania": "predictions",
   "prawda": "truth"
  },
  "nazwa": "np.linalg.pinv(X) — the pseudo-inverse and the normal equation",
  "regula": "np.linalg.pinv(X) @ y gives the regression coefficients (the same as lstsq) — even when the columns of X repeat each other.",
  "sens": "<p>The textbook OLS formula, the normal equation β = (XᵀX)⁻¹Xᵀy, falls over with repeated columns or silently gives nonsense; pinv and lstsq compute the same thing safely. The <b>pseudo-inverse</b> is \"an inverse for matrices that do not have one\" (rectangular or with repeated columns). For regression it gives the least squares solution, and when there are many solutions — the one with the smallest weights.</p><p>It is computed via SVD, without multiplying XᵀX, so it does not lose precision. The order of choice in practice:</p><ul><li><code>np.linalg.lstsq(X, y, rcond=None)</code> (recommended) or <code>pinv(X) @ y</code>;</li><li><code>np.linalg.solve(X.T @ X, X.T @ y)</code> — fast when the columns are surely independent;</li><li><code>inv(X.T @ X) @ X.T @ y</code> — only to see the formula \"from the inside\".</li></ul><p> A warning sign before regression: a huge <code>np.linalg.cond(X)</code> (e.g. 1e10) or <code>np.linalg.matrix_rank(X)</code> smaller than the number of columns.</p>",
  "na_tabeli": "np.linalg.pinv(X) @ y",
  "opis": "<p><code>np.linalg.pinv(a, rcond=1e-15)</code> — singular values smaller than rcond · the largest are treated as 0 (this \"cuts off\" repeated directions). The result has the shape of the transpose: X (n × p) → pinv (p × n).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "columns of X",
     "opcje": [
      null,
      [
       "[1, km, miles]"
      ],
      [
       "[1, km, km with a 1e−9 nudge]"
      ]
     ]
    },
    {
     "etykieta": "method",
     "opcje": [
      [
       "inv(XᵀX) @ Xᵀy (textbook formula)"
      ],
      null,
      null,
      null
     ]
    }
   ],
   "dane": "_T = {'Singular matrix': 'XᵀX has no inverse — two columns carry the same information (km and miles). Remove one or use pinv / lstsq.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _pr = (X @ w).round(2); _bl = float(np.abs(_pr - zl).max())\n    _o = f'Coefficients {w.round(2).tolist()}; the largest prediction error {_bl:.2f} PLN.'\n    if kolumny == 'mile': _o += ' The weight per km is split between km and miles — the predictions are the same.'\n    if float(np.abs(w).max()) > 1000: _o += ' <span class=\"zle\">Huge, opposite coefficients</span> — two almost identical columns are \"playing tug of war\".'\n    if _bl > 2: _o += ' <span class=\"zle\">Wrong predictions</span> — a rounding error in (XᵀX)⁻¹.'\n    _rys = {'opis': _o, 'porownaj': {'largest error PLN': round(_bl, 2), 'largest weight': round(float(np.abs(w).max()), 2)}}",
   "pulapki": [
    {
     "etykieta": "a column in miles next to km",
     "uwaga": "Miles are km × 0.62 — the same information twice. XᵀX has no inverse → LinAlgError: Singular matrix. The same in solve."
    },
    {
     "etykieta": "pinv with a column in miles",
     "uwaga": "pinv does not fall over: it splits the weight between km and miles (2.09 and 1.30 — together they give the same 2.90 PLN per km), and the predictions are identical. Do not interpret the coefficients separately when features repeat."
    },
    {
     "etykieta": "almost a copy + textbook formula",
     "uwaga": "The second km measurement differs by a hair (1e−9): inv no longer falls over, but it returns coefficients of ±63 thousand and WRONG predictions (22.0 instead of 11.0 for 1 km). A rounding error in (XᵀX)⁻¹ — silently."
    }
   ]
  },
  "dalej": [
   [
    null,
    "np.linalg.lstsq — the same, recommended"
   ],
   null,
   [
    null,
    "np.linalg.cond — is the matrix \"shaky\""
   ],
   [
    null,
    "LinearRegression (sklearn computes via lstsq)"
   ],
   [
    null,
    "VIF — detecting repeated features"
   ],
   [
    null,
    "the design matrix and the normal equation"
   ]
  ]
 },
 "metoda-linalg-12": {
  "_nazwy": {
   "wartosci": "values",
   "kierunki": "directions",
   "w": "by",
   "KOLUMNACH": "COLUMNS"
  },
  "regula": "np.linalg.eigh finds, for a symmetric matrix (e.g. a covariance matrix), the eigen-directions and their \"strength\": the eigenvalues tell you how strongly the data stretch in each direction.",
  "sens": "In the example the second direction holds about 81% of the whole spread — keeping only it, you lose about one fifth of the information. This is how PCA works: it keeps the directions with the largest eigenvalues.",
  "na_tabeli": "np.linalg.eigh(np.cov(X, rowvar=False))",
  "opis": "<p>Returns (the values in ascending order, the vectors in COLUMNS: <code>wektory[:, k]</code>); <code>UPLO='L'</code> — which triangle it reads (the lower one by default).</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    null,
    {
     "etykieta": "function"
    }
   ],
   "dane": "_sym = {c} == {d}\n_ok = np.linalg.eigvals(A)\nif np.iscomplexobj(wartosci):\n    _o = '<span class=\"zle\">Complex values</span> — a non-symmetric matrix \"rotates\" instead of stretching. eigh will not notice it; a covariance matrix is always symmetric.'\n    _rys = {'bez_rysunku': True, 'opis': _o}\nelse:\n    _wv = [float(v) for v in wartosci.tolist()]\n    _o = f'Eigenvalues {np.round(_wv, 2).tolist()} — ' + ('ascending: the LARGEST (the main direction) is the LAST one, <code>wartosci[-1]</code>.' if '{F}' == 'eigh' else '')\n    if '{F}' == 'eig': _o = f'eig returns the values in any order ({np.round(_wv, 2).tolist()}) — <span class=\"zle\">do not assume that [0] is the smallest</span>. For a symmetric matrix use eigh (it sorts in ascending order).'\n    if not _sym and '{F}' == 'eigh': _o = f'<span class=\"zle\">A non-symmetric matrix, but eigh reads only the lower triangle</span> → {np.round(_wv, 2).tolist()}, while the true values are {np.round(np.real(_ok), 2).tolist()}. No error!'\n    _sk = 3.0 / max(1e-9, max(abs(v) for v in _wv))\n    _rys = {'wektory': [{'x': float(wektory[0, k]) * abs(_wv[k]) * _sk, 'y': float(wektory[1, k]) * abs(_wv[k]) * _sk, 'et': f'λ={_wv[k]:.2f}', 'kolor': ['#2d6a8f', '#a0782a'][k]} for k in range(2)], 'zakres': 4, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "non-symmetric",
     "uwaga": "A[1, 0] ≠ A[0, 1]: eigh silently takes the lower triangle and returns wrong values. Check <code>np.allclose(A, A.T)</code>."
    },
    {
     "etykieta": "eig instead of eigh",
     "uwaga": "eig does not sort the results — here the largest value is first, while in eigh it is last."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "np.cov (where the matrix comes from)"
   ],
   null,
   [
    null,
    ".T (symmetry: A == A.T)"
   ]
  ]
 },
 "metoda-linalg-13": {
  "regula": "np.linalg.svd splits any matrix into three parts (U, S, Vt), of which S tells you how important each \"direction\" of the data is — small values can be thrown away, leaving a summary of the data.",
  "sens": "Large numbers in S are important directions, those close to zero — noise or repeated information. Image compression and PCA rely on this.",
  "na_tabeli": "U, S, Vt = np.linalg.svd(X, full_matrices=False)",
  "opis": "<p><code>full_matrices=False</code> — a \"thin\" U (as many columns as values in S); returns U, S (descending), Vt (already transposed).</p>",
  "inne_kody": [
   {
    "opis": "another example — adds: allclose"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      null,
      [
       "(default True)"
      ]
     ]
    },
    {
     "etykieta": "rebuild"
    }
   ],
   "dane": "_r2 = lambda a: [[round(float(v), 2) for v in r] for r in np.atleast_2d(a).tolist()]\n_E = r'''{E}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('with full_matrices=True U has the shape (3, 3), but S only 2 numbers — the multiplication does not fit. Add <code>full_matrices=False</code>.' if not '{FM}' else 'S is a vector (just numbers), not a matrix — for multiplication turn it into a matrix: <code>np.diag(S)</code>.')\n    _rys = {'dane': _r2(A), 'opis': _o}\nelse:\n    _w = {E}\n    if 'outer' in _E: _o = f'Only the first direction (S[0] = {S[0]:.2f} of {S.sum():.2f}) — an approximation of A with one \"layer\"; error {np.abs(_w - A).max():.2f}. This is how compression / PCA works.'\n    else: _o = f'U @ diag(S) @ Vt rebuilds A (S = {np.round(S, 2).tolist()} — the strength of the directions, descending).'\n    _rys = {'dane': _r2(_w), 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "full_matrices by default",
     "uwaga": "Without <code>full_matrices=False</code> U has the shape (3, 3) and U @ diag(S) @ Vt → ValueError."
    },
    {
     "etykieta": "S without np.diag",
     "uwaga": "S is a vector [3.0, …], so <code>U @ S @ Vt</code> will not rebuild A (ValueError: matmul … mismatch)."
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
    "SVD in plain words (compression)"
   ]
  ]
 },
 "metoda-numpy-dodatkowe-funkcje-31": {
  "regula": "np.triu keeps the upper triangle of a matrix (with the diagonal), and np.tril — the lower one; the rest is set to zero.",
  "sens": "Why: a correlation matrix is symmetric, so each pair appears in it twice. Keeping one triangle, you see each pair once.",
  "na_tabeli": "np.triu(np.corrcoef(X, rowvar=False), k=1)",
  "opis": "<p><code>k</code> — the shift of the diagonal: 0 — with the diagonal, 1 — from the first one above it, −1 — also the first one below it.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "4×4 matrix"
      ],
      [
       "vector"
      ]
     ]
    },
    {
     "etykieta": "function"
    },
    null
   ],
   "dane": "_w = np.{F}(M, k={K})\n_m2 = np.atleast_2d(M) if np.ndim(M) == 2 else np.tile(M, (len(M), 1))\n_pod = [[i, j] for i in range(_w.shape[0]) for j in range(_w.shape[1]) if _w[i, j] != 0]\n_gora = '{F}' == 'triu'\n_o = f'{\"Upper\" if _gora else \"Lower\"} triangle from the diagonal shifted by k={K}; the rest = 0.'\nif np.ndim(M) == 1: _o = f'<span class=\"zle\">The vector turned into a matrix {_w.shape}</span> — triu/tril repeats it into rows and only then cuts. No error.'\nelif {K} == 0 and _gora: _o = '<span class=\"zle\">k=0 keeps the diagonal</span> — in a correlation matrix it is all 1.0 (a feature with itself). Pairs of different features: <code>k=1</code>.'\nelif {K} == 1 and _gora: _o = 'k=1: only the cells ABOVE the diagonal — each pair of features exactly once, without the diagonal.'\n_rys = {'dane': _w.tolist(), 'podswietl': _pod, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "k=0",
     "uwaga": "The default k=0 keeps the diagonal — when looking for pairs of features in a correlation matrix you get only 1.0."
    },
    {
     "etykieta": "a vector instead of a matrix",
     "uwaga": "<code>np.triu([1, 2, 3, 4])</code> returns a 4×4 matrix — without a warning."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "pairs of correlated features"
   ],
   [
    null,
    "a heatmap with a mask"
   ],
   null
  ]
 },
 "metoda-np-triu-indices": {
  "regula": "np.triu_indices(n, k=1) returns the coordinates (row, column) of the cells above the diagonal of an n×n matrix — that is, each pair of features exactly once.",
  "na_tabeli": "np.corrcoef(X, rowvar=False)[np.triu_indices(X.shape[1], k=1)]",
  "opis": "<p><code>n</code> — the size of the matrix (the number of features); <code>k</code> — 0: with the diagonal, 1: only above it (pairs of different features).</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    null,
    {
     "etykieta": "selection"
    }
   ],
   "dane": "_E = r'''{E}'''\n_pary = list(zip(i.tolist(), j.tolist()))\n_o = f'{len(_pary)} pairs (row, column): ' + ', '.join(f'({a},{b})' for a, b in _pary[:8]) + (' …' if len(_pary) > 8 else '') + '.'\nif {K} == 0: _o = f'<span class=\"zle\">k=0 adds the pairs (0,0), (1,1)…</span> — a feature with itself. Pairs of different features: k=1 → {{N} * ({N} - 1) // 2}.'\nif _blad: _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — A[i][j] is two separate selections: A[i] takes whole ROWS, and then [j] looks for a row that is not in this slice. Cells in pairs: <code>A[i, j]</code>.'\nelif _E == 'A[i][j]': _o = f'<span class=\"zle\">A[i][j] is two separate selections</span>: A[i] takes whole ROWS, then [j] takes rows again → an array {np.shape(A[i][j])}, not {len(_pary)} cells. Cells in pairs: <code>A[i, j]</code>.'\nelif _E == 'A[i, j]': _o += f' A[i, j] → {A[i, j].tolist()[:8]}.'\n_rys = {'dane': A.tolist(), 'podswietl': [[a, b] for a, b in _pary], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "k=0",
     "uwaga": "With k=0 the diagonal joins the pairs: (0,0), (1,1)… — a feature with itself."
    },
    {
     "etykieta": "A[i][j]",
     "uwaga": "<code>A[i][j]</code> selects rows twice — you get a table instead of a list of cells."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "A[i, j] (cells in pairs)"
   ],
   [
    null,
    "multicollinear pairs"
   ],
   null
  ]
 },
 "lex-np-k-wielomiany": {
  "title": "Polynomials and convolution",
  "intro": "<p>Fitting a line or a curve to points, and smoothing a signal.</p>"
 },
 "metoda-numpy-dodatkowe-funkcje-9": {
  "regula": "np.polyfit fits a line (or a curve) to the points so that it passes as close to them as possible, and np.polyval uses that line to compute forecasts for new x.",
  "sens": "In the example the line is y ≈ 1.99·x + 1.07, so x = 10 gives about 20.9.",
  "na_tabeli": "p = np.polyfit(x, a, 1)",
  "opis": "<p><code>deg</code> — the degree (1 = a line, 2 = a parabola…); the result: coefficients from the highest power. <code>np.polyval(p, x)</code> — first p, then x.</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "forecast"
    }
   ],
   "dane": "_E = r'''{E}'''\n_xs = [v / 4 for v in range(0, 41)]\n_lin = [{'xy': [[x0, float(np.polyval(p, x0))] for x0 in _xs], 'etykieta': f'deg={deg}'}]\n_pk = [[int(a), float(b)] for a, b in zip(x.tolist(), y.tolist())]\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'the order: first the coefficients, then x — <code>np.polyval(p, 10)</code>.'\n    _rys = {'punkty': _pk, 'linie': _lin, 'zakres_y': [-5, 40], 'opis': _o}\nelse:\n    _pr = float(np.polyval(p, 10))\n    _o = f'deg={deg}: coefficients from the HIGHEST power; the forecast for x=10: {_pr:.1f}.'\n    if deg == 1: _o = f'A line: slope {p[0]:.2f} (p[0]), intercept {p[1]:.2f} (p[1]) — the reverse order compared with sklearn. The forecast for 10: {_pr:.1f}.'\n    elif deg == 0: _o = f'deg=0 → a horizontal line at the height of the mean ({p[0]:.2f}).'\n    elif deg >= 6: _o = f'<span class=\"zle\">deg={deg}: the curve passes (almost) through every point</span>, and outside the data it goes wild — the forecast for 10: {_pr:.1f} (a line would give about 21). This is overfitting.'\n    _rys = {'punkty': _pk, 'linie': _lin, 'znacznik': [10, max(-5, min(40, _pr))], 'zakres_y': [-5, 40], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "too high a degree",
     "uwaga": "deg=7 with 8 points — the curve hits every point, and the forecast for 10 runs far away from the trend."
    },
    {
     "etykieta": "polyval(x, p)",
     "uwaga": "The arguments reversed: <code>np.polyval(10, p)</code> → TypeError: iteration over a 0-d array."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "overfitting (PolynomialFeatures)"
   ],
   null,
   null
  ],
  "na5": {
   "kroki": [
    [
     null,
     null,
     "the line y = 2·x + 1: with each step of x by 1, y grows by 2"
    ],
    [
     null,
     null,
     "the forecast for x = 5: 2·5 + 1"
    ],
    [
     null,
     null,
     "the line hits every point exactly"
    ],
    [
     null,
     null,
     "point 6 instead of 5 → the line changes slightly, it no longer fits perfectly"
    ],
    [
     null,
     null,
     "deg=2 finds the parabola y = 1·x² + 0·x + 0 (+ 0.0 only removes the \"-0.0\" notation)"
    ]
   ],
   "wniosek": "polyfit = the \"best fitting\" line/curve; the first number is the slope (for deg=1), the last one — the value at x = 0. polyval turns it into a forecast."
  }
 },
 "metoda-np-poly1d": {
  "nazwa": "np.poly1d(coefficients)",
  "regula": "np.poly1d makes a polynomial from a list of coefficients that can be called like a function: p(x) — usually after np.polyfit, to predict new values.",
  "na_tabeli": "np.poly1d(np.polyfit(x, a, 2))(x)",
  "inne_kody": [
   {
    "opis": "another example — adds: polyfit"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "coefficients"
    },
    {
     "etykieta": "expression"
    }
   ],
   "dane": "_E = r'''{E}'''\n_w = {E}\n_a, _b = p.coeffs.tolist()\n_o = f'p = {_a}·x + {_b}; p(5) = {_a}·5 + {_b} = {p(5)}.'\nif _a == 3: _o = f'<span class=\"zle\">[3, 2] is 3x + 2</span>, not \"intercept 3, slope 2\" — poly1d reads from the HIGHEST power. p(5) = {p(5)}.'\nif _E == 'p[5]': _o = f'<span class=\"zle\">p[5] = {_w} — this is the coefficient of x⁵</span> (which does not exist), not the value at x = 5. The value: <code>p(5)</code> — round brackets.'\nelif _E == 'p[1]': _o = f'p[1] = {_w} — the coefficient of x¹ (square brackets count powers from 0 = the intercept).'\n_rys = {'linie': [{'xy': [[x0, float(p(x0))] for x0 in range(0, 7)], 'etykieta': 'p(x)'}], 'znacznik': [5, float(p(5))], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "reversed order",
     "uwaga": "<code>np.poly1d([3, 2])</code> is 3x + 2 — the first number goes with the highest power."
    },
    {
     "etykieta": "p[5] instead of p(5)",
     "uwaga": "<code>p[5]</code> returns 0 — the coefficient of x⁵, not the value of the polynomial at point 5."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "intercept"
   ]
  ],
  "sens": "Use it when you want to draw a trend line or compute its value for a new point. For new code NumPy recommends <code>np.polynomial</code>, but <code>poly1d</code> is still common."
 },
 "metoda-numpy-dodatkowe-funkcje-16": {
  "_nazwy": {
   "sygnal": "signal",
   "jadro": "kernel",
   "wynik": "result",
   "bez": "no",
   "dzielenia": "dividing",
   "przez": "by",
   "sumę": "sum"
  },
  "regula": "np.convolve \"slides\" a short array of weights (the kernel) along a signal and at each place computes the sum of products — this is how e.g. a moving average is made.",
  "sens": "In the example the mean of 3 neighbours smooths 3, 8, 2, 9, 4… to 4.3, 6.3, 5.0… In convolutional networks the same operation slides a filter over an image.",
  "na_tabeli": "np.convolve(a, np.ones(7) / 7, mode=\"valid\")",
  "opis": "<p><code>mode</code> — 'full' (default, a longer result), 'same' (the length of the signal), 'valid' (only full windows).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "window k"
    },
    null,
    {
     "etykieta": "kernel",
     "opcje": [
      [
       "/ sum (mean)"
      ],
      [
       "no dividing"
      ]
     ]
    }
   ],
   "dane": "_wy = wynik.tolist(); _k = {k}; _M = '{M}'\n_off = {'valid': (_k - 1) / 2, 'same': 0, 'full': -(_k - 1) / 2}[_M]\n_norm = abs(jadro.sum() - 1) < 1e-9\n_o = f'Each point = the mean of {_k} neighbouring values — the zigzag gets smoothed.' if _norm else ''\nif _M == 'valid': _o += f' mode=\"valid\": only full windows → {len(_wy)} of {len(sygnal)} points.'\nelif _M == 'same': _o += ' mode=\"same\": as many points as the signal, but the edges are computed with zeros (too low).'\nelse: _o = f'<span class=\"zle\">mode=\"full\" (the default!) gives {len(_wy)} points</span> — longer than the data, and at the edges the window \"sticks out\" beyond the signal and the mean drops (the first one: {_wy[0]:.1f}).'\nif not _norm: _o = f'<span class=\"zle\">A kernel without dividing by the sum</span> → SUMS of {_k} neighbours (about {_k}× larger), not means.'\nif _k == 1: _o = 'Window 1 = the signal unchanged.'\n_rys = {'punkty': [[i, float(v)] for i, v in enumerate(sygnal.tolist())], 'linie': [{'xy': [[i + _off, float(v)] for i, v in enumerate(_wy)], 'etykieta': 'result'}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "default mode (full)",
     "uwaga": "Without <code>mode</code> the result is LONGER than the data (12 → 14), and the edges are too low."
    },
    {
     "etykieta": "kernel without dividing",
     "uwaga": "<code>np.ones(3)</code> without dividing by 3 gives sums, not means."
    }
   ]
  },
  "dalej": [
   [
    null,
    "rolling(window) in pandas"
   ],
   [
    null,
    "np.dot (sum of products)"
   ],
   null
  ]
 },
 "lex-np-k-konwersja": {
  "title": "From an array to Python",
  "intro": "<p>Going back from a NumPy array to ordinary Python types.</p>"
 },
 "metoda-np-tolist": {
  "nazwa": "array.tolist()",
  "regula": "array.tolist() turns a NumPy array back into an ordinary Python list (2D → a list of lists) with ordinary int/float numbers.",
  "na_tabeli": "a.tolist()",
  "sterowanie": {
   "dane": "_E = r'''{E}'''\nif _blad:\n    _t = type(w[0]).__name__ if _E != 'a' else 'ndarray'\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + (f'<code>list(a)</code> gives a list, but NumPy numbers stay inside ({_t}) — json, databases and some libraries will not accept them. Ordinary int: <code>a.tolist()</code>.' if _E == 'list(a)' else 'a NumPy array is not a list — json will not save it. First <code>a.tolist()</code>.')\nelse:\n    _o = 'tolist() → an ordinary list with ordinary int — json, print and every library understand it.'\n_rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "list(a)",
     "uwaga": "<code>list(a)</code> is a list of NumPy numbers — <code>json.dumps</code> → TypeError: Object of type int… is not JSON serializable."
    },
    {
     "etykieta": "the array itself",
     "uwaga": "<code>json.dumps(a)</code> → TypeError: Object of type ndarray is not JSON serializable."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "printing an array / .tolist()"
   ],
   null,
   [
    null,
    "np.array(list)"
   ],
   [
    null,
    "item() (one number)"
   ]
  ],
  "sens": "Use it when a result has to leave NumPy: into a JSON file, an API response or a function that wants an ordinary list."
 },
 "metoda-np-item": {
  "_nazwy": {
   "wynik": "result"
  },
  "nazwa": "array.item()",
  "regula": "array.item() takes out the only element of an array as an ordinary Python number (int or float) — e.g. the result of a calculation in a 1×1 matrix, to put it into a text, save it to JSON or compare it with a number.",
  "na_tabeli": "a.sum().item()",
  "opis": "<ul><li>without an argument — the array must have exactly 1 element (any shape: <code>[5]</code>, <code>[[5]]</code>)</li><li><code>item(i)</code> — the element number i (counted as if the array were flattened)</li><li>the type changes to an ordinary one: <code>np.float64</code> → <code>float</code>, <code>np.int64</code> → <code>int</code></li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "array"
    },
    {
     "etykieta": "what"
    }
   ],
   "dane": "_T = {'can only convert an array of size 1': 'item() without an argument works only for an array with ONE element. Choose an element: item(0) or take a list: tolist().'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    if isinstance(x, np.ndarray): _o = '<span class=\"zle\">Still a NumPy array</span> (shape ' + str(x.shape) + ') — the bracket [0] selects a row, not a number.'\n    elif isinstance(x, list): _o = 'A Python list: ' + str(x) + ' — good when there are several elements.'\n    else: _o = 'An ordinary Python number of type <b>' + type(x).__name__ + '</b>: ' + str(x) + ' — fits an f-string, JSON and comparisons.'\n    _rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "two elements",
     "uwaga": "<code>item()</code> without an argument works only when the array has EXACTLY one element. With two: ValueError — say which one: <code>item(0)</code>, or take all of them: <code>tolist()</code>."
    },
    {
     "etykieta": "[0] instead of item()",
     "uwaga": "On a 1×1 matrix <code>wynik[0]</code> still gives an ARRAY (one row), not a number — only <code>item()</code> returns an ordinary float."
    }
   ]
  },
  "dalej": [
   [
    null,
    "tolist (the whole array)"
   ],
   [
    null,
    "astype (changing the type)"
   ],
   [
    null,
    "NumPy types"
   ],
   null
  ]
 },
 "metoda-np-maximum-accumulate": {
  "_nazwy": {
   "najlepsze": "best"
  },
  "regula": "np.maximum.accumulate(x) computes the \"best so far\": each element of the result is the largest value from the start up to that place.",
  "sens": "An example from training a network: val_accuracy jumps up and down over the epochs. The running maximum shows the record up to a given epoch, and the flat stretches are epochs without improvement. ModelCheckpoint(save_best_only=True) and EarlyStopping look at it the same way. For the loss you take <code>np.minimum.accumulate</code> — the lowest so far. The drop from the peak, e.g. of a share price: <code>x / np.maximum.accumulate(x) - 1</code>.",
  "na_tabeli": "np.maximum.accumulate(a)",
  "opis": "<p>Every NumPy operation on two numbers (ufunc) has <code>.accumulate</code>:</p><ul><li><code>np.maximum</code> / <code>np.minimum</code> — the record upwards / downwards;</li><li><code>np.fmax</code> / <code>np.fmin</code> — the same, but skipping gaps (nan);</li><li><code>np.add.accumulate</code> = <code>np.cumsum</code>, <code>np.multiply.accumulate</code> = <code>np.cumprod</code>.</li></ul><p><code>axis</code> — 0 by default: a 2D array is NOT flattened (unlike <code>np.cumsum</code>), it works down the columns.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data",
     "opcje": [
      [
       "6 epochs"
      ],
      [
       "with a gap"
      ],
      [
       "2 models"
      ]
     ]
    },
    {
     "etykieta": "function"
    },
    {
     "opcje": [
      [
       "none"
      ],
      null
     ]
    }
   ],
   "dane": "_z = lambda v: None if v != v else round(float(v), 2)\n_T = {'out of bounds': 'a 1D array has only axis 0 — axis=1 is for a 2D table (row = model, columns = epochs).'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _F, _A = '{F}', '{A}'\n    _we = np.atleast_2d(val_acc)\n    _wy = np.atleast_2d(najlepsze)\n    _kol = ['#2d6a8f', '#a8442f']\n    _pk, _ln = [], []\n    for _r in range(len(_we)):\n        _pk += [[_e + 1, _z(_v), _kol[_r]] for _e, _v in enumerate(_we[_r]) if _v == _v]\n        _ln.append({'xy': [[_e + 1, _z(_v)] for _e, _v in enumerate(_wy[_r]) if _v == _v], 'kolor': _kol[_r], 'etykieta': _F + (f' (row {_r})' if len(_we) > 1 else '')})\n    _naj = [_z(_v) for _v in _wy[0]]\n    _o = f'Record up to each epoch: {_naj}.'\n    if _F == 'maximum':\n        _nowe = [_e + 1 for _e in range(len(_naj)) if _naj[_e] is not None and (_e == 0 or _naj[_e] != _naj[_e - 1])]\n        _o += f' A new record in epochs {_nowe}; then no improvement — after epoch {_nowe[-1]} ModelCheckpoint would save the model for the last time.'\n    if _F == 'minimum':\n        _o = f'<span class=\"zle\">This is the worst result so far</span> — for accuracy it says nothing (it stays at {_naj[0]}). The lowest so far makes sense for the loss.'\n    if np.isnan(_we).any():\n        _o = 'fmax skips gaps: the record goes on through nan.' if _F == 'fmax' else '<span class=\"zle\">From the gap (nan) on, only nan</span> — every comparison with nan gives nan. <code>np.fmax.accumulate</code> skips gaps.'\n    if _we.shape[0] > 1 and not _A:\n        _o = '<span class=\"zle\">Without axis it works down the columns (axis=0)</span> — it compares the models in the same epoch, not the epochs of one model. Row 1 = the better of the two models. The record over epochs: <code>axis=1</code>.'\n    elif _we.shape[0] > 1:\n        _o = f'axis=1: the record along the epochs, separately in each row (model): {_wy.round(2).tolist()}.'\n    _rys = {'punkty': _pk, 'linie': _ln, 'osie': {'x': 'epoch', 'y': 'val_accuracy'}, 'opis': _o}\n    if _we.shape[0] > 1: _rys['bez_wyjscia'] = True",
   "pulapki": [
    {
     "etykieta": "missing data",
     "uwaga": "One nan → all later records are nan. <code>np.fmax.accumulate</code> skips the gap and keeps counting."
    },
    {
     "etykieta": "2D without axis",
     "uwaga": "Row = model, columns = epochs. Without <code>axis</code> accumulate works down the columns (axis=0) and compares models, not epochs. The record over epochs: <code>axis=1</code>."
    },
    {
     "etykieta": "minimum on accuracy",
     "uwaga": "minimum.accumulate gives the worst result so far — with accuracy it stays at the first epoch. The lowest so far makes sense for the loss."
    }
   ]
  },
  "dalej": [
   [
    null,
    "np.cumsum (= np.add.accumulate)"
   ],
   [
    null,
    "series.cummax() in pandas"
   ],
   [
    null,
    "np.maximum (two arrays)"
   ],
   [
    null,
    "EarlyStopping — stop when there is no record"
   ],
   [
    null,
    "reduce / reduceat — other ufunc methods"
   ]
  ]
 },
 "metoda-np-ufunc-reduceat": {
  "_nazwy": {
   "sprzedaz": "sales",
   "starty": "starts"
  },
  "regula": "Every NumPy operation on two numbers (ufunc) has methods: reduce folds the whole array into one number, and reduceat does it separately in segments starting at the given indices.",
  "sens": "Example: sales from 6 days and segments starting at days 0, 2 and 4 — reduceat gives the sum of each segment without a loop and without pandas. Shortcuts: <code>np.add.reduce</code> = <code>np.sum</code>, <code>np.maximum.reduce</code> = <code>np.max</code> (for a 1D array; in 2D reduce works along <code>axis=0</code> by default). With <code>np.maximum</code> reduceat gives the best day in each segment.",
  "na_tabeli": "np.add.reduceat(a, [0, 7, 14])  # weekly sums",
  "opis": "<p>Methods of every ufunc (<code>np.add</code>, <code>np.multiply</code>, <code>np.maximum</code>…):</p><ul><li><code>reduce(a)</code> — one number from the whole array (like <code>sum</code>, <code>prod</code>, <code>max</code>);</li><li><code>accumulate(a)</code> — the result cumulatively (<a class=\"analiza-xlink\" data-id=\"metoda-np-maximum-accumulate\">best so far</a>);</li><li><code>reduceat(a, starts)</code> — reduce in segments; the starts must grow;</li><li><code>outer(a, b)</code> — each with each (<a class=\"analiza-xlink\" data-id=\"metoda-np-outer\">np.outer</a>);</li><li><code>at(a, indices, values)</code> — in place, with repeats (<a class=\"analiza-xlink\" data-id=\"metoda-np-add-at\">np.add.at</a>).</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "operation"
    },
    {
     "etykieta": "2nd start"
    },
    {
     "etykieta": "3rd start"
    }
   ],
   "dane": "_T = {'out-of-bounds': 'the last start 6 does not fit in an array of 6 elements (indices 0–5).'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _u = getattr(np, '{F}')\n    _w = _u.reduceat(sprzedaz, starty).tolist()\n    _gr = [None] * len(sprzedaz)\n    _s = list(starty) + [len(sprzedaz)]\n    for _k in range(len(starty)):\n        for _i in range(_s[_k], _s[_k + 1]):\n            _gr[_i] = _k\n    _o = f'Whole: {_u.reduce(sprzedaz)}. Segments from days {list(starty)}: {_w}.'\n    if any(_s[_k] >= _s[_k + 1] for _k in range(len(starty))):\n        _o = f'<span class=\"zle\">The starts do not grow</span> — 4 comes after 5, so reduceat returns the element sprzedaz[5] = {sprzedaz[5]} alone, without an error. Result: {_w}.'\n    _rys = {'rzedy': [{'etykieta': 'sprzedaz', 'komorki': sprzedaz.tolist(), 'grupy': _gr, 'indeksy': True, 'podswietl': [starty[_k] for _k in range(len(starty)) if _s[_k] >= _s[_k + 1]]}, {'etykieta': 'reduceat', 'komorki': _w, 'grupy': list(range(len(_w)))}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "starts do not grow",
     "uwaga": "Starts [0, 5, 4]: at 5 ≥ 4 reduceat raises no error, it just returns the element sprzedaz[5] alone — the result [25, 4, 11] looks correct."
    },
    {
     "etykieta": "start outside the array",
     "uwaga": "Start 6 in an array of 6 elements (0–5) → IndexError. The last segment always reaches the end — you do not give its end."
    }
   ]
  },
  "dalej": [
   [
    null,
    "np.maximum.accumulate (cumulatively)"
   ],
   [
    null,
    "np.outer (= np.multiply.outer)"
   ],
   null,
   [
    null,
    "groupby — sums in groups in pandas"
   ]
  ],
  "nazwa": "np.add.reduce / np.add.reduceat (ufunc methods)"
 }
});
