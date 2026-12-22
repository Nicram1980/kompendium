// EN — nakładka na data/kompendium/dzial-parametry/parametry.js
// Tylko pola po angielsku; null = zostaw polskie (np. kod na przycisku). Kontrola: _dev/narzedzia/en/spojnosc.py
Object.assign(window.EN_NAKLADKI = window.EN_NAKLADKI || {}, {
 "lex-parametry": {
  "title": "Parameters and attributes"
 },
 "metoda-par-keepdims": {
  "regula": "keepdims=True makes the result keep its number of dimensions after aggregation — the squashed axis stays, with length 1.",
  "sens": "The row means of a 2×3 matrix are then a column (2, 1), not a vector (2,), so they fit straight away for subtracting from each row (\"each student minus their own mean\").",
  "opis": "<code>keepdims=True</code> — the squashed axis stays with length 1: (2, 3) with <code>axis=1</code> → (2, 1); by default <code>False</code> → (2,). Works in <code>np.sum</code>, <code>np.mean</code>, <code>np.max</code>, <code>np.std</code>…",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "matrix"
    }
   ],
   "pulapki": [
    {
     "etykieta": "broadcasting error",
     "uwaga": "Without keepdims the row means have shape (2,) — they do not fit (2, 3) and the subtraction ends with ValueError. With axis=0 it would happen to work (a (3,) vector fits the rows), which is why this error is surprising."
    },
    {
     "etykieta": "silent mistake",
     "uwaga": "Square 3×3 matrix: the (3,) vector \"fits\" and there is no error. But column j gets the mean of ROW j subtracted — the first row gives [−1, −18, −197] instead of [−1, 0, 1]. Setting keepdims=True protects you from this without thinking about shapes."
    }
   ],
   "dane": "_kw = len(m) == 3\nif _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — the vector (2,) does not fit the matrix (2, 3).'}\nelif {kd}:\n    _rys = {'bez_rysunku': True, 'opis': 'The column ' + str(srednie.shape) + ' fits the matrix — each row minus ITS OWN mean (first: [−1, 0, 1]).'}\nelse:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">No error, but a wrong result</span> — column j had the mean of row j subtracted.'}\n# 3a-porownaj\ntry:\n    _rr = m - srednie\n    _rys['porownaj'] = {'shape of the means': str(srednie.shape), 'rows centred (mean 0)': 'yes' if np.allclose(_rr.mean(axis=1), 0) else 'no'}\nexcept Exception:\n    pass"
  },
  "_nazwy": {
   "srednie": "row_means"
  }
 },
 "metoda-par-key": {
  "regula": "key is a function that says WHAT to compare elements by when sorting or looking for the minimum / maximum.",
  "sens": "The elements stay the same — only the \"comparison key\" changes: you sort students by height, not by name. The result is still the original element, not the value from key.",
  "opis": "<ul><li><b>Python</b> (<code>sorted</code>, <code>list.sort</code>, <code>min</code>, <code>max</code>): the function gets ONE element, e.g. <code>key=len</code>, <code>key=abs</code>, <code>key=str.lower</code>, <code>key=lambda p: p[1]</code></li><li><b>pandas</b> <code>sort_values(key=…)</code>: the function gets the whole column and returns a column</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "none"
      ]
     ],
     "etykieta": "key in sorted"
    },
    {
     "etykieta": "second line"
    }
   ],
   "pulapki": [
    {
     "etykieta": "capital letters first",
     "uwaga": "Without key Python compares character codes, and capital letters are \"smaller\" than lowercase ones: Pineapple and Kiwi come before banana. key=str.lower compares ignoring case."
    },
    {
     "etykieta": "key in pandas",
     "uwaga": "In pandas sort_values(key=…) the function gets the WHOLE column (Series), not one string: key=str.lower → TypeError. Correct: key=lambda s: s.str.lower()."
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _rys = {'bez_rysunku': True, 'opis': ('Without key: <span class=\"zle\">capital letters first</span> (K, P before b, f).' if not '''{K}''' else 'key=' + '''{K}'''.split('=')[-1] + ' — the key values are compared, but the result is still the original words.') + (' max(…, key=len) returns the WORD, not the number 9.' if 'len' in '''{M}''' else '')}\n# 3a-porownaj\ntry:\n    _rys['porownaj'] = {'sorted': ', '.join(sorted(slowa{K})), 'second print': str({M})}\nexcept Exception:\n    pass"
  },
  "_nazwy": {
   "slowa": "words",
   "banan": "banana",
   "Ananas": "Pineapple"
  }
 },
 "metoda-par-loc-scale": {
  "regula": "loc shifts the distribution (where the centre or the start is), and scale stretches it (how wide the spread is).",
  "sens": "Commute time: usually 50 minutes (loc), sometimes about 10 more, sometimes 10 less (scale). The shape of the curve stays the same — only shifted and stretched; the area under it is always 1.",
  "opis": "<p>normal: <code>loc</code> = mean μ, <code>scale</code> = standard deviation σ; uniform <code>stats.uniform</code>: the interval <code>loc</code>…<code>loc + scale</code> (not up to <code>scale</code>!); exponential: <code>scale</code> = mean time between events (1/λ). Always pass them by name — positionally it is easy to swap the order.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "loc (centre)"
    },
    {
     "etykieta": "scale (spread)"
    }
   ],
   "pulapki": [
    {
     "etykieta": "centre at the threshold",
     "uwaga": "When loc = 60, the chance of a commute ≤ 60 min is exactly 50% — half of the curve lies on each side of the centre, whatever the scale."
    },
    {
     "etykieta": "large spread",
     "uwaga": "scale=30 with the centre at 50: the curve is low and wide, the chance of ≤ 60 min drops to 63% — the same mean, but planning is much harder. A mean without the spread does not tell the whole story."
    }
   ],
   "dane": "_x = np.linspace(0, 120, 121)\n_rys = {'linie': [{'xy': np.column_stack([_x, stats.norm.pdf(_x, loc=50, scale=10)]).tolist(), 'etykieta': 'loc=50, scale=10', 'kolor': '#b9ae97'},\n                  {'xy': np.column_stack([_x, stats.norm.pdf(_x, loc={L}, scale={S})]).tolist(), 'etykieta': 'loc={L}, scale={S}'}],\n        'znacznik': [60, float(stats.norm.pdf(60, loc={L}, scale={S}))], 'zakres_y': [0, 0.082],\n        'opis': f'Peak at <b>{L}</b> min; 60 min (red dot) lies <b>{(60 - {L}) / {S}:+.1f}</b> standard deviations from the centre → chance of a commute ≤ 60 min = <b>{float(szansa):.0%}</b>. ' + ('Small spread — a tall, narrow curve: commutes are predictable.' if {S} <= 8 else ('Large spread — a low, wide curve: sometimes 30, sometimes 90 minutes.' if {S} >= 20 else 'Grey background: the starting distribution (50, 10) for comparison.'))}"
  },
  "dalej": [
   null,
   null,
   null,
   null,
   [
    null,
    "normal distribution"
   ]
  ],
  "_nazwy": {
   "szansa": "chance",
   "czas": "commute",
   "dojazdu": "time",
   "dojazd": "commute",
   "środek": "centre",
   "rozrzut": "spread"
  }
 },
 "metoda-par-low-high": {
  "regula": "low and high are the lower and upper limits of the draw.",
  "sens": "A die roll gives numbers 1…6 — but in rng.integers you pass an upper limit one bigger, because high is NOT included in the result (just like in range). Always check whether the upper limit can come up.",
  "opis": "<code>rng.integers(low, high)</code> — integers from low to high <b>without</b> high (<code>endpoint=True</code> — with high); <code>rng.uniform(low, high)</code> — fractions from [low, high). Exception: <code>random.randint(a, b)</code> from the random module — <b>with</b> b.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "draw"
    }
   ],
   "pulapki": [
    {
     "etykieta": "never a six",
     "uwaga": "rng.integers(low=1, high=6) draws 1…5 — not a single six in 1000 rolls. A die is high=7 or endpoint=True."
    },
    {
     "etykieta": "randint vs randint",
     "uwaga": "np.random.randint(1, 6) in NumPy also skips 6 — but random.randint(1, 6) from the Python standard library INCLUDES the six. Same name, different rule; in NumPy high is always left out."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\nif _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _ok = int(kostka.max()) == 6\n    _rys = {'slupki': [[str(v), int((kostka == v).sum()), ZI if v <= 6 else RD] for v in range(1, 7)], 'opis': ('Numbers 1…6 come up — a real die.' if _ok else '<span class=\"zle\">No sixes</span> — high is not included in the result, the maximum is ' + str(int(kostka.max())) + '.')}"
  },
  "_nazwy": {
   "kostka": "dice"
  }
 },
 "metoda-par-max-iter": {
  "regula": "max_iter is the step limit for a model that learns step by step (logistic regression, Lasso, MLP network, SGD).",
  "sens": "The model is like someone walking down a mountain in fog: takes a step, checks if it is lower, takes the next one. If the limit runs out before reaching the bottom, the model is \"undertrained\" and sklearn warns with ConvergenceWarning. More steps than needed change nothing — the model stops on its own.",
  "opis": "<code>max_iter</code> — step limit (by default e.g. 100 in LogisticRegression, 200 in MLPClassifier, 1000 in Lasso); the number of steps taken is in <code>n_iter_</code> after fit; in neural networks it is the number of epochs. The warning usually disappears after scaling the features — only then raise the limit.",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "opcje": [
      [
       "×1 (after scaling)"
      ]
     ],
     "etykieta": "feature scale"
    }
   ],
   "pulapki": [
    {
     "etykieta": "limit too small",
     "uwaga": "max_iter=5: the model stopped after 5 steps, before reaching the solution — ConvergenceWarning. There is still a result, but not the one the model would have found."
    },
    {
     "etykieta": "scales to blame, not the limit",
     "uwaga": "Features ×1000: the model needs many steps and warns at max_iter=20. Raising the limit treats the symptom — after scaling (StandardScaler) a few steps are enough."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\nif _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _z = 'ConvergenceWarning' in ostrzezenia\n    _rys = {'slupki': [['steps', int(model.n_iter_[0]), RD if _z else ZI], ['limit', {M}, SZ]], 'opis': ('<span class=\"zle\">The limit ran out</span> — the model is undertrained (ConvergenceWarning).' if _z else f'The model reached the goal in {int(model.n_iter_[0])} steps, before the limit of {M}.') + (' Features in thousands — that is why so many steps.' if {SK} > 1 else '')}\n# 3a-porownaj\ntry:\n    _rys['porownaj'] = {'steps': int(model.n_iter_[0]), 'warning': 'ConvergenceWarning' if _z else 'none', 'accuracy': round(float(model.score(X, y)), 3)}\nexcept Exception:\n    pass"
  },
  "dalej": [
   null,
   null,
   null,
   null,
   [
    null,
    "LogisticRegression (3+ classes)"
   ]
  ],
  "_nazwy": {
   "ostrzezenia": "caught",
   "kroków": "steps",
   "zrobionych": "done",
   "ostrzeżenia": "alerts",
   "trafność": "accuracy"
  }
 },
 "metoda-par-scoring": {
  "regula": "scoring chooses the metric used to rate the model in cross_val_score, GridSearchCV and learning_curve.",
  "sens": "It decides which model or which set of parameters wins. By default it is accuracy (classification) or R² (regression). Errors have the neg_ prefix and are negative, because sklearn always picks the LARGEST score.",
  "opis": "<ul><li><b>strings:</b> <code>\"accuracy\"</code>, <code>\"f1\"</code>, <code>\"recall\"</code>, <code>\"precision\"</code>, <code>\"roc_auc\"</code>, <code>\"r2\"</code>, <code>\"neg_mean_absolute_error\"</code>, <code>\"neg_root_mean_squared_error\"</code></li><li>several at once — a list in <code>cross_validate</code></li><li>your own metric — <code>make_scorer</code></li><li>With <code>neg_…</code> a score of −5 is \"better\" than −8; when reading it, drop the minus</li></ul>",
  "sterowanie": {
   "pulapki": [
    {
     "etykieta": "accuracy with a rare class",
     "uwaga": "A dummy that always says \"healthy\" has accuracy 0.965 — almost like the real model (0.975). With a rare class accuracy cannot tell the model from guessing; choose recall, f1 or roc_auc."
    },
    {
     "etykieta": "dummy recall = 0",
     "uwaga": "scoring=\"recall\": the dummy does not find a SINGLE sick person (0.0), the model finds every third one (0.33). This metric shows the difference right away, which accuracy did not see."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\nif _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _a = cross_val_score(DummyClassifier(), X, y, cv=5, scoring='{S}').mean(); _m = cross_val_score(LogisticRegression(), X, y, cv=5, scoring='{S}').mean()\n    _rys = {'slupki': [['dummy', round(float(_a), 3), SZ], ['model', round(float(_m), 3), ZI]], 'opis': f'Sick in the data: <b>{y.mean():.0%}</b>. ' + ('<span class=\"zle\">The dummy is almost like the model</span> — accuracy rewards saying \"healthy\" to everyone.' if '{S}' == 'accuracy' else 'The dummy gets ' + format(float(_a), '.2f') + ' — this metric tells the model apart from guessing.')}"
  },
  "dalej": [
   null,
   null,
   null,
   null,
   [
    null,
    "metric"
   ]
  ],
  "inne_kody": [
   {
    "opis": "another example — adds: LinearRegression"
   }
  ],
  "_nazwy": {
   "zdrowych": "healthy",
   "chorych": "sick",
   "nazwa": "name",
   "wynik": "scores",
   "atrapa": "dummy"
  }
 },
 "metoda-par-seed": {
  "regula": "seed (in pandas and scikit-learn: random_state) is the seed for random drawing.",
  "sens": "With the same seed the \"random\" numbers come out identical every time — you, a colleague and the reviewer all see the same result. Like a shuffled deck saved in a photo. All that matters is that the number is THE SAME on every run — its value does not matter.",
  "opis": "<ul><li>any integer, e.g. <code>seed=42</code></li><li><code>None</code> — different every time</li><li><b>The name depends on the library:</b> <code>seed</code> in <code>np.random.default_rng</code>, <code>random_state</code> in <code>df.sample</code>, <code>train_test_split</code>, forests, KMeans, <code>RandomizedSearchCV</code> (a separate seed — for drawing combinations)</li></ul>",
  "sterowanie": {
   "pulapki": [
    {
     "etykieta": "no seed",
     "uwaga": "seed=None: every run (and every attempt in the loop) gives different numbers — the result cannot be reproduced or compared with a colleague."
    },
    {
     "etykieta": "picking the seed",
     "uwaga": "A different seed (7 instead of 42) gives different numbers — and a different data split, so a slightly different model score. Hunting for a seed that \"looks nice\" is fooling yourself; report cross-validation, not one lucky split."
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _rys = {'bez_rysunku': True, 'opis': ('<span class=\"zle\">No seed</span> — three attempts, three different results.' if '{S}' == 'None' else 'Seed {S}: three attempts, three IDENTICAL results.' + (' A different seed → different numbers, but still repeatable.' if '{S}' != '42' else ''))}"
  },
  "dalej": [
   null,
   null,
   null,
   null,
   [
    null,
    "reproducible random draws"
   ]
  ],
  "_nazwy": {
   "proba": "attempt"
  }
 },
 "metoda-par-size": {
  "regula": "size in random functions says how many numbers to draw or what shape the result should have.",
  "sens": "A number — that many values in a 1D array; a tuple (2, 3) — an array with 2 rows × 3 columns; no size — a single number instead of an array. One die or ten rolls at once?",
  "opis": "<code>size=10</code> — 10 numbers in a 1D array; <code>size=(2, 3)</code> — a 2 × 3 array; no <code>size</code> — a single number. The same parameter in <code>rng.integers</code>, <code>rng.uniform</code>, <code>rng.normal</code>, <code>rng.choice</code>, <code>np.random.binomial</code>… Do not confuse it with the <code>.size</code> attribute (number of elements in an array).",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "none"
      ]
     ]
    }
   ],
   "pulapki": [
    {
     "etykieta": "no size",
     "uwaga": "Without size the result is a single number (np.int64), not an array — shape () and no .mean() over many rolls, len() ends with an error."
    },
    {
     "uwaga": "A tuple gives a 2D array: 2 rows × 3 columns — e.g. 2 players with 3 rolls each. The order is (rows, columns), as in .shape."
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _rys = {'bez_rysunku': True, 'opis': {'': 'A single number (shape <b>()</b>) — not an array.', ', size=5': 'A 1D array with 5 rolls.', ', size=(2, 3)': 'A 2 × 3 array: rows = players, columns = rolls.'}['''{S}''']}\n# 3a-porownaj\ntry:\n    _rys['porownaj'] = {'shape': str(np.shape(rzuty)), 'numbers': int(np.size(rzuty))}\nexcept Exception:\n    pass"
  },
  "dalej": [
   null,
   null,
   null,
   null,
   [
    null,
    ".size (attribute)"
   ]
  ],
  "_nazwy": {
   "rzuty": "rolls",
   "typ": "kind",
   "kształt": "shape"
  }
 },
 "metoda-par-start-stop-step": {
  "regula": "start, stop and step describe a range: where to begin, where to end and how big each step is.",
  "sens": "Like stairs: you begin on step start, go up by step, and you do NOT step onto stop. The same rule in range, slices [start:stop:step] and np.arange — the exception is np.linspace.",
  "opis": "<code>start</code> — the first value (0 by default); <code>stop</code> — the limit, which is NOT included; <code>step</code> — the step (negative goes backwards, <code>[::-1]</code> reverses). Exception: <code>np.linspace(start, stop, num)</code> — stop is included (<code>endpoint=False</code> turns it off), and the third parameter is the number of points.",
  "sterowanie": {
   "pulapki": [
    {
     "etykieta": "linspace is different",
     "uwaga": "In np.linspace stop IS included in the result, and the third number is the NUMBER of points, not the step: linspace(0, 10, 2) → [0, 10], while arange(0, 10, 2) → [0, 2, 4, 6, 8]."
    },
    {
     "etykieta": "stop is not included",
     "uwaga": "range(0, 10, 5) → [0, 5] — there is no ten. To get it, stop must be bigger: range(0, 11, 5)."
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _r = list(range({A}, {B}, {K}))\n    _rys = {'rzedy': [{'etykieta': 'range / arange', 'komorki': _r}, {'etykieta': 'linspace', 'komorki': [round(float(v), 2) for v in np.linspace({A}, {B}, {K})]}], 'opis': f'range: {B} {\"is not included\" if {B} not in _r else \"is included\"} (last: {_r[-1] if _r else \"—\"}); linspace: <b>{K}</b> points, from {A} to {B} inclusive.'}\n# 3a-porownaj\ntry:\n    _rys['porownaj'] = {'range': str(list(range({A}, {B}, {K}))), 'linspace': str([round(float(v), 2) for v in np.linspace({A}, {B}, {K})])}\nexcept Exception:\n    pass"
  }
 },
 "lex-par-k-atrybuty": {
  "title": "Attributes (no brackets)",
  "intro": "<p>You pass a <b>parameter</b> INSIDE the brackets of a call (<code>sort_values(ascending=False)</code>). You read an <b>attribute</b> from an object WITHOUT brackets (<code>df.shape</code>) — it is ready-made information, not an action. <code>df.shape()</code> with brackets gives the error \"object is not callable\".</p>"
 },
 "metoda-atr-dane": {
  "regula": "The attributes of NumPy arrays and pandas DataFrames are the \"ID card\" of the data: how many rows and columns there are, what type the values are, what the columns are called.",
  "sens": "You check them before computing anything — it is ready-made information, so you read it WITHOUT brackets.",
  "opis": "<code>.shape</code> — (rows, columns); <code>.ndim</code> — number of dimensions; <code>.size</code> — number of elements; <code>.dtype</code> (array, column) / <code>.dtypes</code> (DataFrame); <code>.columns</code>, <code>.index</code>; <code>.T</code> — transpose; <code>.values</code> (better <code>.to_numpy()</code>). An integer in the browser and on Windows with numpy 1.x is <code>int32</code>, on Linux/Mac — <code>int64</code>.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "attribute"
    }
   ],
   "pulapki": [
    {
     "etykieta": "shape with brackets",
     "uwaga": "frame.shape() → TypeError: 'tuple' object is not callable. shape is a ready-made tuple, not a function — no brackets."
    },
    {
     "etykieta": "dtype in a DataFrame",
     "uwaga": "A DataFrame does not have a single type — frame.dtype → AttributeError. The type of each column is .dtypes (with an \"s\"); .dtype exists for an array and a single column."
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _rys = {'bez_rysunku': True, 'opis': {'.shape': '(rows, columns) — 3 cities, 2 columns.', '.dtypes': 'The type of each column: text is object, fractions are float64.', '.columns': 'Column names (Index).', '.T': 'Transpose: columns become rows.', '.size': 'Number of all cells: 3 × 2 = 6.'}.get('''{A}''', '')}\n# 3a-porownaj\ntry:\n    _wy = ramka{A}\n    _rys['porownaj'] = {'what you get': type(_wy).__name__, 'value / shape': str(_wy) if not hasattr(_wy, 'to_string') else str(getattr(_wy, 'shape', ''))}\nexcept Exception:\n    pass"
  },
  "dalej": [
   null,
   null,
   null,
   null,
   [
    null,
    "model attributes"
   ]
  ],
  "_nazwy": {
   "ramka": "frame",
   "miasto": "city",
   "sprzedaz": "sales"
  }
 },
 "metoda-atr-model": {
  "regula": "Model attributes are what the model has LEARNED — available only after fit, and their names end with an underscore _.",
  "sens": "Parameters in brackets (max_depth=3) are your settings BEFORE training; \"each square metre raises the price by 2 thousand\" is already coef_. You read them without brackets.",
  "opis": "<ul><li><b>regression:</b> <code>coef_</code> (weight of each feature), <code>intercept_</code> (the result for features = 0)</li><li><b>trees and forests:</b> <code>feature_importances_</code> (sum 1)</li><li><b>classifiers:</b> <code>classes_</code> (order of the <code>predict_proba</code> columns)</li><li><b>KMeans:</b> <code>labels_</code>, <code>cluster_centers_</code>, <code>inertia_</code></li><li><b>PCA:</b> <code>explained_variance_ratio_</code></li><li><b>scalers:</b> <code>mean_</code>, <code>scale_</code></li><li><b>tuning:</b> <code>best_params_</code>, <code>best_score_</code></li><li><b>all models:</b> <code>n_features_in_</code>, <code>feature_names_in_</code></li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      null,
      [
       "fit in cm²"
      ],
      [
       "no fit"
      ]
     ],
     "etykieta": "training"
    }
   ],
   "pulapki": [
    {
     "etykieta": "before fit",
     "uwaga": "Without fit the model has no coef_ — AttributeError: 'LinearRegression' object has no attribute 'coef_'. The underscore at the end means \"computed from the data\"."
    },
    {
     "etykieta": "scale changes the weight",
     "uwaga": "Area in cm² instead of m² (×10,000): the model predicts the same, but coef_ shrinks 10,000 times (from 8 to 0.0008). The size of a weight says nothing about how important a feature is until the features are on the same scale."
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + 'the model was not trained — there is nothing to read.'}\nelse:\n    _rys = {'bez_rysunku': True, 'opis': f'The model learned: price ≈ <b>{model.coef_[0]:.4g}</b> × area + <b>{model.intercept_:.1f}</b>. ' + ('<span class=\"zle\">Area in cm²</span> — the same relationship, a weight 10,000× smaller.' if '10000' in '''{FIT}''' else 'Each m² raises the price by about 8 thousand PLN.')}"
  },
  "dalej": [
   null,
   null,
   null,
   null,
   [
    null,
    "array and DataFrame attributes"
   ]
  ],
  "_nazwy": {
   "metraż": "area",
   "cena": "price",
   "tys": "thousands",
   "zł": "PLN"
  }
 },
 "lex-par-k-wspolne": {
  "title": "Parameters with a shared meaning (A–Z)",
  "intro": "<p>The same parameter names come back in many functions and always mean the same thing. Each entry says what the parameter does and links to the functions that use it.</p>"
 },
 "metoda-par-ascending": {
  "regula": "ascending chooses the sort direction: True — ascending (smallest first), False — descending (largest first).",
  "sens": "It works the same in sort_values, sort_index and rank; in value_counts the default is the other way round (most frequent at the top). In plain Python the same choice is called reverse — and it works the opposite way.",
  "opis": "<code>ascending=True</code> (default) — ascending; <code>False</code> — descending; with several columns a list, e.g. <code>ascending=[True, False]</code>. Exceptions: <code>value_counts</code> is descending by default, Python <code>reverse=True</code> = descending, SQL <code>ASC</code> / <code>DESC</code>.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "function"
    }
   ],
   "pulapki": [
    {
     "etykieta": "reverse in Python",
     "uwaga": "The same \"True\" gives the opposite direction: in pandas ascending=True = ascending, but in Python sorted(…, reverse=True) = descending → [900, 60, 60, 15]."
    },
    {
     "etykieta": "tie in rank",
     "uwaga": "The mouse and the pad both cost 60, so both get rank 2.5 (the mean of ranks 2 and 3), not 2 and 3. If you want \"joint 2nd\", add method=\"min\"."
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _F = '''{F}'''\n    if _F.startswith('sorted'):\n        _o = ('<span class=\"zle\">reverse=True in Python means DESCENDING</span> — the opposite of ascending=True in pandas.' if {A} else 'reverse=False: ascending (default).')\n    elif 'rank' in _F:\n        _r = ceny.rank(ascending={A})\n        _o = 'Rank 1 goes to ' + ('the cheapest (kabel)' if {A} else 'the most expensive (monitor)') + '. The mouse and the pad (60 each) both get <b>' + str(_r['mysz']) + '</b> — a tie splits the ranks in half.'\n    else:\n        _o = ('Ascending: the cheapest at the top.' if {A} else 'Descending: the most expensive at the top — this is how you build a \"top\" ranking.')\n    _rys = {'bez_rysunku': True, 'opis': _o}\n# 3a-porownaj\ntry:\n    _wy = {F}\n    _rys['porownaj'] = {'at the top': str(_wy[0]) if isinstance(_wy, list) else str(_wy.index[0]) + ' (' + format(_wy.iloc[0], 'g') + ')', 'at the bottom': str(_wy[-1]) if isinstance(_wy, list) else str(_wy.index[-1]) + ' (' + format(_wy.iloc[-1], 'g') + ')'}\nexcept Exception:\n    pass"
  },
  "_nazwy": {
   "ceny": "prices",
   "mysz": "mouse",
   "kabel": "cable"
  }
 },
 "metoda-agregacje-statystyczne-i-parametr-axis-2": {
  "regula": "axis says along which axis to compute: axis=0 — down the columns (one result per column), axis=1 — across the rows (one result per row).",
  "sens": "Memory rule: the axis given in axis DISAPPEARS from the result's shape — an array (2, 3) with axis=0 gives (3,).",
  "opis": "<code>axis=0</code> — down (a result per column); <code>axis=1</code> — across (a result per row); without <code>axis</code> — NumPy computes the whole thing, pandas works like <code>axis=0</code>. In <code>drop</code> / <code>concat</code>, <code>axis=1</code> means \"columns\" — <code>drop(columns=…)</code> is easier to read.",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "none"
      ]
     ]
    },
    {
     "etykieta": "function"
    }
   ],
   "pulapki": [
    {
     "etykieta": "wrong axis",
     "uwaga": "The question \"how much did each shop sell?\" is a sum ACROSS (axis=1) → [310, 285]. With axis=0 you get the sums per day [180, 215, 200] — the numbers look reasonable, so the mistake is easy to miss."
    },
    {
     "etykieta": "no axis",
     "uwaga": "Without axis NumPy sums the WHOLE array → one number, 595. In pandas, df.sum() without axis computes per column (like axis=0) — same function name, different default axis."
    }
   ],
   "dane": "_rys = {'dane': sprzedaz.tolist(), 'etw': ['shop A', 'shop B'], 'etk': ['Mon', 'Tue', 'Wed'], 'wynik': np.atleast_1d(np.round(wynik, 1)).tolist(),\n        'pasma': {'None': 'calosc', '0': 'kolumny', '1': 'wiersze'}[\"{axis}\"],\n        'opis': {'None': \"Whole array → one number, shape <b>()</b>.\", '0': \"Down: one result per column, shape <b>(3,)</b>.\", '1': \"Across: one result per row, shape <b>(2,)</b>.\"}[\"{axis}\"] + \" The axis given in axis <b>disappears</b> from the shape (2, 3).\"}\n# 3a-porownaj\ntry:\n    _rys['porownaj'] = {'result shape': str(np.shape(wynik)), 'numbers in the result': int(np.size(wynik))}\nexcept Exception:\n    pass"
  },
  "_nazwy": {
   "sprzedaz": "sales",
   "sklepy": "shops",
   "dni": "days",
   "wynik": "result"
  }
 },
 "metoda-par-bins": {
  "regula": "bins says how many \"buckets\" to split the data into in a histogram or when making categories.",
  "sens": "A number — that many equal intervals from min to max; a list — your own edges (e.g. age groups). Too few buckets — the shape blurs; too many — the chart gets jagged and shows chance instead of shape.",
  "opis": "<code>bins=10</code> — that many equal intervals; <code>bins=[0, 18, 65, 100]</code> — your own edges; <code>bins=\"auto\"</code> / <code>\"fd\"</code> — a rule picks the width. In <code>pd.cut</code> the intervals are closed on the right: 18 goes into (0, 18], and a value equal to the FIRST edge (0) falls outside all of them (NaN).",
  "sterowanie": {
   "pulapki": [
    {
     "etykieta": "too few buckets",
     "uwaga": "With bins=3 you only see \"a lot in the middle\" — you cannot tell where exactly the peak is or whether the distribution is symmetric."
    },
    {
     "etykieta": "too many buckets",
     "uwaga": "With bins=40 and 200 people, each bucket holds only a few people — \"teeth\" and holes appear that are chance, not a feature of the data. The same data looks different with another bins value: do not draw conclusions from one setting."
    }
   ],
   "dane": "_b = {B}\n_rys = {'l': licznosci.tolist(), 'g': granice.tolist(),\n        'opis': (f'<b>bins = {B}</b>: ' + ('too few buckets — the shape blurs, you cannot even see where the peak is.' if _b <= 4 else ('reasonable — you see one peak near 170 cm and \"slopes\" falling on both sides.' if _b <= 12 else 'many narrow buckets — a few people in each, the chart gets jagged and shows chance, not shape.')) + f' Fullest bucket: <b>{int(licznosci.max())}</b> people.')}\n# 3a-porownaj\ntry:\n    _rys['porownaj'] = {'bucket width (cm)': round(float(granice[1] - granice[0]), 1), 'tallest bar': int(licznosci.max()), 'empty buckets': int((licznosci == 0).sum())}\nexcept Exception:\n    pass"
  },
  "_nazwy": {
   "wzrost": "height",
   "licznosci": "counts",
   "granice": "edges",
   "osób": "people",
   "szerokość": "bin",
   "kubełka": "width"
  }
 },
 "metoda-par-styl": {
  "regula": "Look parameters are shared by almost all matplotlib charts (seaborn passes them on).",
  "sens": "The most common: color — colour, lw — line width, ls — line style, marker and ms — point shape and size. Also alpha — transparency, label — name in the legend, edgecolor — outline, zorder — what lies on top. They do not change the data, only how a series looks — so you can tell the plan from the actual result, and the mean from the measurements.",
  "opis": "<ul><li><code>color</code> (<code>\"tab:blue\"</code>, <code>\"#c9a15a\"</code>);</li><li><code>lw</code> = <code>linewidth</code>; <code>ls</code> = <code>linestyle</code> (<code>\"-\"</code>, <code>\"--\"</code>, <code>\":\"</code>);</li><li><code>marker</code> (<code>\"o\"</code>, <code>\"s\"</code>), <code>ms</code> = <code>markersize</code> (in <code>scatter</code> the size is <code>s</code>);</li><li><code>alpha</code> 0…1; <code>label</code> — name for the legend;</li><li><code>edgecolor</code>; <code>zorder</code> — larger = higher.</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "lw (width)"
    },
    null,
    null,
    null,
    {
     "opcje": [
      [
       "\"mean\""
      ],
      [
       "none"
      ]
     ]
    }
   ],
   "pulapki": [
    {
     "etykieta": "line under the points",
     "uwaga": "zorder=1 draws the line UNDER the points (points also have 1 by default and are drawn later) — the mean disappears under the dots. zorder=3 puts it on top."
    },
    {
     "etykieta": "legend without label",
     "uwaga": "Without label the series has no name — the legend shows only \"measurements\", and the red line stays unlabelled (matplotlib raises no error)."
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _o = []\n    _o.append('Line on top (zorder={Z} > 1).' if {Z} > 1 else '<span class=\"zle\">Line hidden under the points</span> (zorder={Z}).')\n    _o.append('In the legend: \"średnia\".' if '''{LAB}''' else '<span class=\"zle\">Line without a name in the legend</span> — no label.')\n    _o.append('Transparency alpha={AL}' + (' — the line is barely visible.' if {AL} < 0.4 else '.'))\n    _rys = {'bez_rysunku': True, 'opis': ' '.join(_o)}\n# 3a-porownaj\ntry:\n    _rys['porownaj'] = {'line on top': 'yes' if {Z} > 1 else 'no', 'in the legend': 'yes' if '''{LAB}''' else 'no', 'look': 'width {LW}, dash \"{LS}\", alpha {AL}'}\nexcept Exception:\n    pass"
  },
  "inne_kody": [
   {
    "opis": "another example — adds: marker="
   }
  ],
  "_nazwy": {
   "pomiary": "measurements",
   "średnia": "mean"
  }
 },
 "metoda-par-ddof": {
  "regula": "ddof says how much to reduce the divisor n in variance and standard deviation.",
  "sens": "ddof=0 divides by n (the data is the whole population), ddof=1 — by n − 1 (the data is a sample and you estimate the whole). A small sample usually underestimates the spread, because it rarely hits the extremes — the divisor n − 1 corrects that.",
  "opis": "<code>ddof=0</code> — divisor n (default in NumPy: <code>np.std</code>, <code>np.var</code>, and in <code>StandardScaler</code>); <code>ddof=1</code> — divisor n − 1 (default in pandas: <code>Series.std</code>, <code>df.var</code>). The more data, the smaller the difference (n = 100: 0.5%).",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "number of measurements"
    }
   ],
   "pulapki": [
    {
     "etykieta": "very small sample",
     "uwaga": "With n = 2 the difference is as much as 41% (divisor 1 instead of 2). The same numbers give a different \"deviation\" depending on ddof — state it explicitly when you compare."
    },
    {
     "etykieta": "NumPy vs pandas",
     "uwaga": "For 3 measurements np.std (ddof=0 by default) and pd.Series.std (ddof=1 by default) differ by 22% — two libraries, two different results from the same \"std\" function."
    }
   ],
   "dane": "_m = np.arange(2, 61)\n_rys = {'linie': [{'xy': np.column_stack([_m, np.sqrt(_m / (_m - 1))]).tolist(), 'etykieta': 'ddof=1 / ddof=0'}], 'znacznik': [{n}, float(np.sqrt({n} / ({n} - 1)))],\n        'opis': f\"With <b>n = {n}</b> the standard deviation with ddof=1 is larger by <b>{(np.sqrt({n}/({n}-1))-1)*100:.1f}%</b>. The divisor n − 1 corrects a small sample; with a large one the difference disappears.\"}"
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "degrees of freedom (df)"
   ],
   [
    null,
    "standard deviation"
   ]
  ],
  "_nazwy": {
   "wzrost": "height",
   "osób": "people"
  }
 },
 "metoda-par-df": {
  "nazwa": "df  (degrees of freedom)",
  "regula": "Degrees of freedom (df) tell you how many values in the data are really \"free\" after computing what has already been estimated.",
  "sens": "You know the mean of 5 numbers — you can make up four freely, the fifth is forced, so df = 4. Fewer df → a less certain conclusion: the t distribution has heavier tails and you must pass a higher threshold.",
  "opis": "<p>t-test / interval for the mean: <code>df = n − 1</code>; chi-square for a table: <code>df = (rows − 1) × (columns − 1)</code>. Do not confuse it with a DataFrame named <code>df</code> — in <code>stats.t.ppf(0.975, df=df)</code> the DataFrame would overwrite the number.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "number of people n"
    }
   ],
   "pulapki": [
    {
     "etykieta": "small sample",
     "uwaga": "With n = 3 (df = 2) the 95% threshold is 4.30 instead of 1.96 — the difference must be over 2× larger to count as significant."
    },
    {
     "etykieta": "large sample",
     "uwaga": "With n = 60 the threshold is 2.00 — almost as in the normal distribution (1.96). From about 30 observations, choosing t or z changes little."
    }
   ],
   "dane": "_x = np.linspace(-5, 5, 101)\n_k = float(stats.t.ppf(0.975, df=df))\n_rys = {'linie': [{'xy': np.column_stack([_x, stats.norm.pdf(_x)]).tolist(), 'etykieta': 'normal', 'kolor': '#b9ae97'},\n                  {'xy': np.column_stack([_x, stats.t.pdf(_x, df=df)]).tolist(), 'etykieta': f't, df={df}'}],\n        'znacznik': [_k, float(stats.t.pdf(_k, df=df))], 'zakres_y': [0, 0.42],\n        'opis': f'df = <b>{df}</b>: the 95% threshold is <b>{_k:.2f}</b> (red dot; for the normal distribution 1.96). ' + ('Little data — heavy tails, you need a much stronger effect.' if df < 10 else ('The t curve almost overlaps the normal one.' if df >= 30 else 'The tails get thinner — the threshold approaches 1.96.'))}"
  },
  "dalej": [
   null,
   null,
   null,
   null,
   [
    null,
    "t-test"
   ]
  ],
  "_nazwy": {
   "próba": "sample",
   "osób": "people",
   "próg": "threshold"
  }
 },
 "metoda-par-dtype": {
  "regula": "dtype sets the type of the elements of the new array: whole numbers (int), decimals (float), logical values (bool), text (str).",
  "sens": "Without dtype NumPy picks the type from the data itself. A specific size (np.int8, np.float32) saves memory, but has a smaller range or precision.",
  "opis": "<code>int</code> / <code>float</code> / <code>bool</code> / <code>str</code> — general types; <code>np.int8</code>, <code>np.int32</code>, <code>np.float32</code>… — a specific size (<code>np.int8</code> holds only −128…127). The same parameter in <code>np.zeros</code>, <code>np.ones</code>, <code>np.arange</code>, <code>pd.read_csv(dtype={…})</code>, <code>pd.get_dummies(dtype=int)</code>.",
  "sterowanie": {
   "pulapki": [
    {
     "etykieta": "decimals cut off",
     "uwaga": "dtype=int cuts off decimals, it does not round: [1.7, 2.9, 250.5] → [1, 2, 250], total 253 instead of 255.1. To round, use np.round first."
    },
    {
     "etykieta": "numbers as text",
     "uwaga": "dtype=str turns numbers into strings ('1.7', '2.9', …) — they look the same, but the sum ends with an error. The same happens after reading a column with errors (type object) — check .dtype."
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + 'an array of strings — you cannot calculate with it, although it looks like numbers.'}\nelse:\n    _o = {'float': 'Decimals unchanged, sum 255.1.', 'int': '<span class=\"zle\">Decimals cut off</span> — 1.7 → 1, 2.9 → 2, not rounded.', 'np.float32': 'float32: half the memory (4 bytes per number), about 7 digits of precision — enough for most data.'}.get('{T}', '')\n    _rys = {'bez_rysunku': True, 'opis': _o}"
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "numeric types"
   ]
  ],
  "_nazwy": {
   "ceny": "prices",
   "suma": "total"
  }
 },
 "metoda-par-errors": {
  "regula": "errors decides what to do with a value that cannot be processed.",
  "sens": "\"raise\" (default) — stop with an error; \"coerce\" — turn it into a missing value (NaN / NaT) and carry on; \"ignore\" (in drop) — do not complain that something is missing. Typical when cleaning survey columns: to_numeric, to_datetime.",
  "opis": "<code>errors=\"raise\"</code> (default) — error; <code>\"coerce\"</code> — bad value → NaN / NaT; <code>\"ignore\"</code> — in <code>drop</code> a missing label is not an error (in <code>to_numeric</code> it is being deprecated: pandas 2.2 gives a FutureWarning).",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "function"
    },
    {
     "etykieta": "fourth value"
    }
   ],
   "pulapki": [
    {
     "etykieta": "coerce eats numbers",
     "uwaga": "\"3,5\" with a comma is a valid price, but errors=\"coerce\" also turns it into NaN — there are 2 missing values, not 1. After coerce always check isna().sum(); replace commas first with .str.replace(\",\", \".\")."
    },
    {
     "etykieta": "raise stops",
     "uwaga": "The default errors=\"raise\" ends with an error on the first bad value (<code>\"brak\"</code>). It is safe — nothing gets lost silently — but you have to decide what to do with it."
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + 'the first bad value stops everything: ' + _blad.split(': ', 1)[-1]}\nelse:\n    _n = int(wynik.isna().sum())\n    _rys = {'bez_rysunku': True, 'opis': f'Missing values after conversion: <b>{_n}</b>.' + (' <span class=\"zle\">\"3,5\" disappeared too</span> — a comma is not a dot.' if '3,5' in '''{X}''' else ' Only \"brak\" became NaN.')}"
  },
  "_nazwy": {
   "ceny": "prices",
   "brak": "missing",
   "wynik": "result"
  }
 },
 "metoda-par-fill-value": {
  "regula": "fill_value says what to fill places that come out empty with: a missing combination in a pivot table, a new label after reindex, a new array in np.full.",
  "sens": "Shop B sold nothing in February, so there is no such row in the data — the \"shop × month\" table gets a gap (NaN), and fill_value=0 puts a zero there.",
  "opis": "<ul><li><code>pivot_table(fill_value=0)</code>, <code>unstack(fill_value=0)</code> — missing combination → 0 (and the columns stay integers). Only where missing really means 0 units (a missing temperature reading is not 0 °C);</li><li><code>reindex(…, fill_value=0)</code> — new labels;</li><li><code>np.full(shape, fill_value)</code> — a new array filled with this value.</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      null,
      [
       "none (NaN)"
      ]
     ]
    },
    {
     "opcje": [
      [
       "units sold"
      ],
      [
       "temperature"
      ]
     ],
     "etykieta": "what the numbers are"
    }
   ],
   "pulapki": [
    {
     "etykieta": "NaN changes the mean",
     "uwaga": "Without fill_value the B-feb cell is NaN and the mean is computed from 3 cells (3.33). With fill_value=0 — from 4 cells (2.5). Which one is true depends on whether missing means \"0 units\"."
    },
    {
     "etykieta": "zero where it is \"unknown\"",
     "uwaga": "The same numbers, but this is temperature, and nobody measured it in B in February: fill_value=0 writes 0 °C and the mean drops from 3.33 to 2.5. A missing reading means \"unknown\", not zero — leave NaN here."
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _n = int(tabela.isna().sum().sum())\n    _rys = {'bez_rysunku': True, 'opis': (('<span class=\"zle\">' + str(_n) + ' × NaN</span> — the mean skips the gap, ' + ('but B really sold 0 units in February.' if 'sztuki' in '''{D}''' else 'and rightly so: there was no reading.')) if _n else ('Gap filled with zero — the mean of 4 cells, the columns stay integers.' if 'sztuki' in '''{D}''' else '<span class=\"zle\">0 °C written in, though nobody measured it</span> — the mean is too low.'))}"
  },
  "inne_kody": [
   {
    "opis": "another example — adds: unstack"
   }
  ],
  "_nazwy": {
   "dane": "data",
   "punkt": "shop",
   "miesiac": "month",
   "wartosc": "value",
   "sty": "jan",
   "lut": "feb",
   "tabela": "table",
   "średnia": "mean",
   "na": "per",
   "komórkę": "cell",
   "sprzedane": "units",
   "sztuki": "sold",
   "nic": "nothing",
   "nie": "was",
   "sprzedał": "sold",
   "w": "during",
   "lutym": "February",
   "temperatura": "temperature",
   "nikt": "nobody",
   "mierzył": "measuring",
   "sprzedaz": "sales"
  }
 },
 "metoda-par-fontsize": {
  "regula": "fontsize sets the text size, and fontweight its thickness — in titles, axis labels, the legend, labels and annotations.",
  "sens": "A chart in a report is read from a distance: the title should be bigger, and the number on a bar bold. Both work the same in every function that writes text.",
  "opis": "<code>fontsize=12</code> or in words <code>\"small\"</code> / <code>\"large\"</code> / <code>\"x-large\"</code>; <code>fontweight=\"bold\"</code> — bold. Works in <code>set_title</code>, <code>set_xlabel</code>, <code>legend</code>, <code>text</code>, <code>annotate</code>, <code>tick_params(labelsize=…)</code>. Globally: <code>plt.rcParams[\"font.size\"] = 11</code> or <code>sns.set_theme(font_scale=1.2)</code>.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "title fontsize"
    },
    null,
    {
     "etykieta": "text fontsize"
    }
   ],
   "pulapki": [
    {
     "etykieta": "text too big",
     "uwaga": "fontsize=30 for the \"record\" text — it sticks out beyond the bar and overlaps the title. Match the size to the figure size (figsize): at (4, 3) inches, text 8–14 pt."
    },
    {
     "etykieta": "size in words",
     "uwaga": "fontsize=\"xx-small\" also works — word sizes are relative to the default (10 pt). The title becomes smaller than the text on the chart, so the hierarchy is reversed."
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _t = ax.title.get_fontsize()\n    _rys = {'bez_rysunku': True, 'opis': f'Title: <b>{_t:g} pt</b>, text: <b>{X} pt</b>. ' + ('<span class=\"zle\">Text larger than the title</span> — hierarchy reversed.' if {X} > _t else 'Title larger than the text — the eye hits the title first.')}"
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "chart style"
   ]
  ],
  "_nazwy": {
   "Sprzedaż": "Sales",
   "rekord": "record"
  }
 },
 "metoda-par-how": {
  "nazwa": "how  (and on)",
  "regula": "how chooses a variant of the operation — but it means different things in different functions.",
  "sens": "In merge it is the join type (like JOIN in SQL): whether only matching keys stay in the result, or all keys from one or both sides (gaps as NaN). In dropna it is a threshold: drop a row on any missing value, or only when the whole row is empty.",
  "opis": "<p><code>merge(how=…)</code>:</p><ul><li><code>\"inner\"</code> (default) — only matching;</li><li><code>\"left\"</code> / <code>\"right\"</code> — all from the left / right;</li><li><code>\"outer\"</code> — all;</li><li>key: <code>on=\"key\"</code> (or <code>left_on</code> / <code>right_on</code>).</li></ul><p><code>dropna(how=…)</code>: <code>\"any\"</code> (default) / <code>\"all\"</code>.</p>",
  "sterowanie": {
   "pulapki": [
    {
     "etykieta": "rows multiply",
     "uwaga": "Alice has 2 orders, so she appears twice in the result — a key repeated on one side MULTIPLIES rows. The sum of \"amount per customer\" after such a join is fine, but e.g. the sum of customers' ages is not."
    },
    {
     "etykieta": "outer and NaN",
     "uwaga": "how=\"outer\" keeps everyone: Bob and Cyril without orders, order 4 without a customer — NaN in the empty places, and the amount column turns into float (120 → 120.0)."
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _o = {'inner': 'Only customers with orders', 'left': 'All customers (no orders → NaN)', 'right': 'All orders (no customer → NaN)', 'outer': 'Everyone from both sides'}['{H}']\n    _rys = {'bez_rysunku': True, 'opis': f'{_o} — rows in the result: <b>{len(wynik)}</b>. Ala appears <b>{int((wynik.imie == \"Ala\").sum())}</b> times (2 orders).'}\n# 3a-porownaj\ntry:\n    _rys['porownaj'] = {'rows': len(wynik), 'missing (NaN)': int(wynik.isna().sum().sum())}\nexcept Exception:\n    pass"
  },
  "_nazwy": {
   "klienci": "customers",
   "zamowienia": "orders",
   "imie": "name",
   "kwota": "amount",
   "wynik": "result",
   "Ala": "Alice",
   "Cyryl": "Cyril"
  }
 },
 "metoda-par-index-columns": {
  "regula": "In pandas, index is the row labels, and columns — the column names.",
  "sens": "In different functions the same parameter says \"what goes into rows and what into columns\": when creating a DataFrame, in a pivot table, when dropping and renaming. When saving, index=False means \"do not save the row labels\".",
  "opis": "<code>pd.DataFrame(…, index=[…], columns=[…])</code> — your own labels; <code>pivot(index=…, columns=…)</code> — what goes into rows, what into headers; <code>drop(columns=[…])</code>, <code>rename(columns={…})</code> — easier to read than <code>axis=1</code>; <code>to_csv(…, index=False)</code> — without row labels.",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "default"
      ]
     ]
    }
   ],
   "pulapki": [
    {
     "uwaga": "Saving with the default index=True and reading again with read_csv gives an \"Unnamed: 0\" column — that is how an index that was only numbering comes back. With plain numbering 0, 1, 2, save with index=False."
    },
    {
     "etykieta": "index=False loses names",
     "uwaga": "Here the index holds the product NAMES — with index=False they disappear and only the prices remain. Before you switch the index off, check that it does not carry data (or call reset_index() first)."
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _w = pd.read_csv(io.StringIO(tekst))\n    _rys = {'bez_rysunku': True, 'opis': ('Columns after reading: ' + ', '.join(_w.columns) + '. ' + ('<span class=\"zle\">Product names are gone</span>.' if 'index=False' in '''{I}''' else 'The index came back as an ordinary column \"Unnamed: 0\".' if not '''{I}''' else 'The index column is named \"produkt\".'))}\n# 3a-porownaj\ntry:\n    _rys['porownaj'] = {'columns after reading': ', '.join(map(str, _w.columns)), 'product names': 'kept' if 'mysz' in _w.to_string() else 'lost'}\nexcept Exception:\n    pass"
  },
  "dalej": [
   null,
   null,
   null,
   null,
   [
    null,
    "index"
   ]
  ],
  "_nazwy": {
   "ramka": "frame",
   "cena": "price",
   "mysz": "mouse",
   "kabel": "cable",
   "tekst": "text",
   "produkt": "product"
  }
 }
});
